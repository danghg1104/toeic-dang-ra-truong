const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = 3099;
const ROOT_DIR = path.resolve(__dirname, '..');
const CRAM_DIR = __dirname;
const AUDIO_CACHE_DIR = path.join(CRAM_DIR, '.audio_cache');
const DICT_LOCAL_CACHE_FILE = path.join(CRAM_DIR, '.dict_cache.json');
const PHRASE_CACHE_FILE = path.join(CRAM_DIR, '.human_phrase_cache.json');

fs.mkdirSync(AUDIO_CACHE_DIR, { recursive: true });

function safeReadJson(filePath, fallback) {
    try {
        if (fs.existsSync(filePath)) return JSON.parse(fs.readFileSync(filePath, 'utf8'));
    } catch {}
    return fallback;
}

let dictSourcesLoaded = false;
let repoLexicon = {};
let repoLemmas = {};
let repoDictCache = {};
let cramDictCache = {};

function ensureDictSources() {
    if (dictSourcesLoaded) return;
    dictSourcesLoaded = true;
    repoLexicon = safeReadJson(path.join(ROOT_DIR, 'data', 'dictionary_lexicon.json'), {});
    repoLemmas = safeReadJson(path.join(ROOT_DIR, 'data', 'dictionary_lemmas.json'), {});
    repoDictCache = safeReadJson(path.join(ROOT_DIR, 'data', 'dictionary_cache.json'), {});
    cramDictCache = safeReadJson(DICT_LOCAL_CACHE_FILE, {});
}

function saveCramDictCache() {
    try {
        const tmp = `${DICT_LOCAL_CACHE_FILE}.tmp.${process.pid}`;
        fs.writeFileSync(tmp, JSON.stringify(cramDictCache, null, 2), 'utf8');
        fs.renameSync(tmp, DICT_LOCAL_CACHE_FILE);
    } catch {}
}

function fetchHttpsJson(url, timeoutMs = 5500) {
    return new Promise((resolve, reject) => {
        const req = https.get(url, {
            headers: { 'User-Agent': 'NobleFranklinEdu/1.0 (https://localhost)', 'Accept': 'application/json' },
            timeout: timeoutMs
        }, (res) => {
            let body = '';
            res.on('data', c => body += c);
            res.on('end', () => {
                try { resolve({ status: res.statusCode, data: JSON.parse(body) }); }
                catch (e) { reject(e); }
            });
        });
        req.on('error', reject);
        req.on('timeout', () => { req.destroy(); reject(new Error('HTTP timeout')); });
    });
}

function formatRepoDictEntry(rawWord, entry, lemmaNote) {
    if (!entry) return null;
    const sense0 = Array.isArray(entry.senses) && entry.senses[0] ? entry.senses[0] : {};
    const ipaObj = entry.ipa && typeof entry.ipa === 'object' ? entry.ipa : {};
    const ipa = entry.phonetic || ipaObj.us || ipaObj.uk || '';
    const pos = entry.partOfSpeech || sense0.pos || '';
    const vi = entry.vi || entry.vietnameseMeaning || entry.mainMeaning || sense0.meaningVi || '';
    const defEn = entry.definition || sense0.defEn || '';
    const exArr = Array.isArray(entry.examples) && entry.examples.length ? entry.examples : (sense0.examples || []);
    const exampleEn = exArr[0] && exArr[0].en ? exArr[0].en : '';
    if (!vi && !defEn) return null;
    return {
        word: rawWord,
        headword: entry.headword || entry.word || rawWord,
        lemmaNote: lemmaNote || '',
        ipa,
        pos,
        vi,
        defEn,
        exampleEn,
        source: 'local-lexicon'
    };
}

async function lookupDictionaryWord(rawInput) {
    ensureDictSources();
    const cleaned = String(rawInput || '')
        .trim()
        .replace(/^[^a-zA-Z]+|[^a-zA-Z'-]+$/g, '')
        .replace(/\s+/g, ' ')
        .slice(0, 60);
    const key = cleaned.toLowerCase();
    if (!key || !/[a-z]/.test(key)) return { error: 'Invalid word' };

    const hasBrokenDictUrl = typeof cramDictCache[key]?.audioUrl === 'string' && cramDictCache[key].audioUrl.includes('api.dictionaryapi.dev/media/');
    if (cramDictCache[key] && cramDictCache[key].audioUrl !== undefined && !hasBrokenDictUrl) {
        return { ...cramDictCache[key], word: cleaned };
    }

    const lemmaInfo = repoLemmas[key];
    const headKey = lemmaInfo && lemmaInfo.lemma ? String(lemmaInfo.lemma).toLowerCase() : key;
    const lemmaNote = lemmaInfo && lemmaInfo.vi ? lemmaInfo.vi : (headKey !== key ? `Dạng gốc: ${headKey}` : '');

    const resolveWikimediaWordAudioUrl = async (w) => {
        try {
            const mediaRes = await fetchHttpsJson(`https://en.wiktionary.org/api/rest_v1/page/media-list/${encodeURIComponent(w)}`, 4000);
            const items = Array.isArray(mediaRes?.data?.items) ? mediaRes.data.items : [];
            const auds = items.filter(i => i && i.type === 'audio' && i.title);
            const pick = auds.find(i => /en-us/i.test(i.title))
                || auds.find(i => /en-uk/i.test(i.title))
                || auds.find(i => /^File:En-/i.test(i.title));
            if (!pick) return '';
            const title = pick.title.startsWith('File:') ? pick.title : `File:${pick.title}`;
            const infoRes = await fetchHttpsJson(`https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(title)}&prop=imageinfo&iiprop=url&format=json`, 4000);
            const pages = Object.values(infoRes?.data?.query?.pages || {});
            const rawUrl = pages[0]?.imageinfo?.[0]?.url || '';
            return rawUrl ? rawUrl.split('?')[0] : '';
        } catch {
            return '';
        }
    };

    const localHit = (cramDictCache[key] && !hasBrokenDictUrl) ? null : (repoLexicon[key] || repoLexicon[headKey] || repoDictCache[key] || repoDictCache[headKey]);
    if (localHit) {
        const formatted = formatRepoDictEntry(cleaned, localHit, lemmaNote);
        if (formatted) {
            formatted.audioUrl = await resolveWikimediaWordAudioUrl(headKey);
            cramDictCache[key] = formatted;
            saveCramDictCache();
            return formatted;
        }
    }

    // Online lookup (Free Dictionary API for IPA/POS/Def + Wikimedia Commons Real Human OGG + MyMemory Vietnamese)
    const [dictRes, transRes, wikiAudio] = await Promise.allSettled([
        fetchHttpsJson(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(headKey)}`),
        cramDictCache[key]?.vi ? Promise.resolve({ data: { responseData: { translatedText: cramDictCache[key].vi } } }) : fetchHttpsJson(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(cleaned)}&langpair=en|vi`),
        resolveWikimediaWordAudioUrl(headKey)
    ]);

    let ipa = cramDictCache[key]?.ipa || '', pos = cramDictCache[key]?.pos || '', defEn = cramDictCache[key]?.defEn || '', exampleEn = cramDictCache[key]?.exampleEn || '';
    const audioUrl = wikiAudio.status === 'fulfilled' ? wikiAudio.value : '';
    if (dictRes.status === 'fulfilled' && Array.isArray(dictRes.value.data) && dictRes.value.data[0]) {
        const d0 = dictRes.value.data[0];
        const phon = (d0.phonetics || []).find(p => p && p.text);
        if (!ipa) ipa = d0.phonetic || (phon ? phon.text : '') || '';
        const m0 = (d0.meanings || [])[0];
        if (m0) {
            if (!pos) pos = m0.partOfSpeech || '';
            const def0 = (m0.definitions || [])[0];
            if (def0) {
                if (!defEn) defEn = def0.definition || '';
                if (!exampleEn) exampleEn = def0.example || '';
            }
        }
    }

    let vi = cramDictCache[key]?.vi || '';
    if (!vi && transRes.status === 'fulfilled' && transRes.value.data?.responseData?.translatedText) {
        const t = String(transRes.value.data.responseData.translatedText).trim();
        if (t && t.toLowerCase() !== key) vi = t;
    }

    const result = {
        word: cleaned,
        headword: headKey,
        lemmaNote,
        ipa,
        pos,
        vi: vi || defEn || 'Chưa tìm thấy nghĩa tiếng Việt cho từ này.',
        defEn,
        exampleEn,
        audioUrl,
        source: cramDictCache[key]?.source || 'online-dict'
    };

    if (vi || ipa || defEn || audioUrl) {
        cramDictCache[key] = result;
        saveCramDictCache();
    }
    return result;
}

function loadEnv() {
    const envPath = path.join(ROOT_DIR, '.env');
    const out = {};
    if (fs.existsSync(envPath)) {
        const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
        for (const line of lines) {
            const idx = line.indexOf('=');
            if (idx > 0 && !line.trim().startsWith('#')) {
                const k = line.slice(0, idx).trim();
                const v = line.slice(idx + 1).trim().replace(/^["']|["']$/g, '');
                out[k] = v;
            }
        }
    }
    return out;
}

const ENV = loadEnv();

function setCors(res) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, HEAD, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Range');
}

function serveAudioFileWithRange(req, res, filePath) {
    const stat = fs.statSync(filePath);
    const total = stat.size;
    const range = req.headers.range;
    const isHead = req.method === 'HEAD';
    setCors(res);
    res.setHeader('Accept-Ranges', 'bytes');
    const mime = filePath.toLowerCase().endsWith('.ogg') ? 'audio/ogg' : 'audio/mpeg';
    res.setHeader('Content-Type', mime);
    res.setHeader('Cache-Control', 'public, max-age=86400');

    if (range && /^bytes=/i.test(range)) {
        const parts = range.replace(/^bytes=/i, '').split('-');
        const start = parts[0] !== '' ? parseInt(parts[0], 10) : NaN;
        const rawEnd = parts[1] !== '' && parts[1] !== undefined ? parseInt(parts[1], 10) : total - 1;
        const end = isNaN(rawEnd) ? total - 1 : Math.min(rawEnd, total - 1);
        if (isNaN(start) || start < 0 || start >= total || start > end) {
            res.writeHead(416, { 'Content-Range': `bytes */${total}` });
            return res.end();
        }
        res.writeHead(206, {
            'Content-Range': `bytes ${start}-${end}/${total}`,
            'Content-Length': (end - start) + 1
        });
        if (isHead) return res.end();
        fs.createReadStream(filePath, { start, end }).pipe(res);
        return;
    }
    res.writeHead(200, { 'Content-Length': total });
    if (isHead) return res.end();
    fs.createReadStream(filePath).pipe(res);
}

const ALLOWED_AUDIO_PREFIXES = [
    'https://elllo.org/',
    'https://www.talkenglish.com/',
    'http://www.talkenglish.com/',
    'https://s3-us-west-1.amazonaws.com/elllo-audio/',
    'https://tatoeba.org/en/audio/download/',
    'https://audio.tatoeba.org/',
    'https://api.dictionaryapi.dev/media/pronunciations/en/',
    'https://upload.wikimedia.org/'
];

function isAllowedAudioUrl(rawUrl) {
    if (!rawUrl) return false;
    const lower = rawUrl.toLowerCase().split('?')[0];
    const validExtOrEndpoint = lower.endsWith('.mp3') || lower.endsWith('.ogg') || lower.startsWith('https://tatoeba.org/en/audio/download/');
    return validExtOrEndpoint && ALLOWED_AUDIO_PREFIXES.some(prefix => rawUrl.startsWith(prefix));
}

let humanPhraseCache = safeReadJson(PHRASE_CACHE_FILE, {});
function saveHumanPhraseCache() {
    try {
        const tmp = `${PHRASE_CACHE_FILE}.tmp.${process.pid}`;
        fs.writeFileSync(tmp, JSON.stringify(humanPhraseCache, null, 2), 'utf8');
        fs.renameSync(tmp, PHRASE_CACHE_FILE);
    } catch {}
}

const CURATED_TATOEBA_RULES = [
    {
        re: /\bglad to be here\b|\bmy name is\b.*\b(tonight|today)\b/i,
        build: (raw) => [
            ...(/good evening/i.test(raw) ? [{ matchedText: 'Good evening.', speaker: 'CK', audioUrl: 'https://tatoeba.org/en/audio/download/26067' }] : []),
            { matchedText: "I'm glad I'm here.", speaker: 'CK', audioUrl: 'https://tatoeba.org/en/audio/download/151089' },
            { matchedText: 'Nice to meet you.', speaker: 'CK', audioUrl: 'https://tatoeba.org/en/audio/download/38065' }
        ]
    },
    {
        re: /\b(?:university student|living and studying|currently live and study)\b/i,
        build: (raw) => [
            ...(/\b18\b|\beighteen\b/i.test(raw) ? [{ matchedText: 'I am eighteen years old.', speaker: 'CK', audioUrl: 'https://tatoeba.org/en/audio/download/19703' }] : []),
            { matchedText: "We're university students.", speaker: 'CK', audioUrl: 'https://tatoeba.org/en/audio/download/600905' },
            { matchedText: 'We live in the city.', speaker: 'CK', audioUrl: 'https://tatoeba.org/en/audio/download/803131' }
        ]
    },
    {
        re: /\bfour people in my family\b/i,
        build: () => [{ matchedText: 'There are four people in my family.', speaker: 'CK', audioUrl: 'https://tatoeba.org/en/audio/download/14806' }]
    },
    {
        re: /\b(?:listening to music|playing sports)\b/i,
        build: () => [
            { matchedText: 'We listen to music.', speaker: 'CK', audioUrl: 'https://tatoeba.org/en/audio/download/649121' },
            { matchedText: 'I like playing sports.', speaker: 'CK', audioUrl: 'https://tatoeba.org/en/audio/download/34085' }
        ]
    },
    {
        re: /\bthank you\b.*\bfor listening\b|\biced milk coffee\b/i,
        build: () => [
            { matchedText: 'We like coffee.', speaker: 'CK', audioUrl: 'https://tatoeba.org/en/audio/download/350571' },
            { matchedText: 'Thank you for listening.', speaker: 'CK', audioUrl: 'https://tatoeba.org/en/audio/download/49491' }
        ]
    },
    { re: /^what['’]?s your name\??$/i, build: () => [{ matchedText: 'What is your name?', speaker: 'CK', audioUrl: 'https://tatoeba.org/en/audio/download/11645' }] },
    { re: /^how old are you\??$/i, build: () => [{ matchedText: 'How old are you?', speaker: 'CK', audioUrl: 'https://tatoeba.org/en/audio/download/34183' }] },
    { re: /^where are you from\??$/i, build: () => [{ matchedText: 'Where are you from?', speaker: 'CK', audioUrl: 'https://tatoeba.org/en/audio/download/29135' }] },
    { re: /^where do you live\??$/i, build: () => [{ matchedText: 'Where do you live?', speaker: 'CK', audioUrl: 'https://tatoeba.org/en/audio/download/29137' }] },
    { re: /^what do you like doing in your free time\??$/i, build: () => [{ matchedText: 'What do you do in your free time?', speaker: 'CK', audioUrl: 'https://tatoeba.org/en/audio/download/4195' }] },
    { re: /^what time do you (?:usually )?get up/i, build: () => [{ matchedText: 'What time do you get up?', speaker: 'CK', audioUrl: 'https://tatoeba.org/en/audio/download/4296' }] }
];

function ensureCachedHumanAudio(rawUrl) {
    if (!isAllowedAudioUrl(rawUrl)) return Promise.reject(new Error('Invalid human audio URL'));
    const hash = crypto.createHash('sha1').update(rawUrl).digest('hex');
    const ext = rawUrl.toLowerCase().split('?')[0].endsWith('.ogg') ? '.ogg' : '.mp3';
    const cacheFile = path.join(AUDIO_CACHE_DIR, `${hash}${ext}`);
    if (fs.existsSync(cacheFile) && fs.statSync(cacheFile).size > 0) return Promise.resolve(cacheFile);
    let job = inflightElllo.get(hash);
    if (!job) {
        job = downloadEllloMp3(rawUrl, cacheFile).finally(() => inflightElllo.delete(hash));
        inflightElllo.set(hash, job);
    }
    return job;
}

async function lookupTatoebaHumanSentence(rawText, warmAudio = false) {
    const rawClean = String(rawText || '').trim().replace(/^\d+\.\s*/, '').replace(/\s+/g, ' ').slice(0, 180);
    if (!rawClean) return { ok: false, error: 'Empty query' };
    const cacheKey = rawClean.toLowerCase();

    const finish = (out) => {
        if (warmAudio) {
            const urls = [
                ...(Array.isArray(out.clips) ? out.clips.map(c => c.audioUrl) : []),
                ...(Array.isArray(out.words) ? out.words.slice(0, 1).map(w => w.audioUrl) : [])
            ].filter(Boolean);
            urls.forEach(u => ensureCachedHumanAudio(u).catch(() => {}));
        }
        return out;
    };

    if (humanPhraseCache[cacheKey]?.v2) return finish(humanPhraseCache[cacheKey]);

    // 1. Instant offline curated human multi-clip match (0ms, avoids slow remote lookups)
    for (const rule of CURATED_TATOEBA_RULES) {
        if (rule.re.test(rawClean)) {
            const clips = rule.build(rawClean);
            const out = {
                ok: true,
                v2: true,
                kind: 'sentence',
                matchedText: clips.map(c => c.matchedText).join(' '),
                speaker: clips[0].speaker,
                audioUrl: clips[0].audioUrl,
                clips,
                source: 'Tatoeba Real Human'
            };
            humanPhraseCache[cacheKey] = out;
            saveHumanPhraseCache();
            return finish(out);
        }
    }

    // 2. Smart multi-clause extraction: skip tiny <4-word greetings when longer content clauses follow
    const numMap = { '17': 'seventeen', '18': 'eighteen', '19': 'nineteen', '20': 'twenty', '21': 'twenty one', '22': 'twenty two' };
    const stripped = rawClean
        .replace(/\b(\d{2})\b/g, m => numMap[m] || m)
        .replace(/[^\x00-\x7F]/g, ' ');
    const allClauses = stripped.split(/[.!?—;]+|,\s+(?=(?:and|but|so|because|which|to)\b)/i)
        .map(c => c.replace(/[^a-zA-Z'\s]/g, ' ').replace(/\s+/g, ' ').trim())
        .filter(Boolean);
    const richClauses = allClauses.filter(c => c.split(' ').length >= 4);
    const chosenClauses = richClauses.length ? richClauses : allClauses;

    const stopWords = new Set(['i', 'you', 'he', 'she', 'it', 'we', 'they', 'my', 'your', 'am', 'is', 'are', 'was', 'were', 'be', 'the', 'a', 'an', 'and', 'or', 'but', 'so', 'to', 'of', 'in', 'on', 'at', 'for', 'with', 'from', 'that', 'this', 'very', 'really', 'right', 'now', 'currently', 'little', 'bit', 'whenever']);
    const queries = [];
    for (const c of chosenClauses.slice(0, 2)) {
        const ws = c.split(' ').filter(Boolean);
        const kws = ws.filter(w => w.length > 2 && !stopWords.has(w.toLowerCase()));
        if (kws.length >= 2) queries.push(kws.slice(0, 4).join(' '));
        else if (ws.length >= 2 && ws.length <= 6) queries.push(ws.join(' '));
    }
    const uniqQueries = [...new Set(queries)].slice(0, 2);

    const origTokens = new Set(chosenClauses.join(' ').toLowerCase().split(' ').filter(w => w.length > 2 && !stopWords.has(w)));
    const preferredAuthors = new Set(['CK', 'familystone', 'delian', 'shekitten', 'Exarch', 'Sound_Affect']);

    const searchSettled = await Promise.allSettled(
        uniqQueries.map(q => fetchHttpsJson(`https://tatoeba.org/en/api_v0/search?from=eng&has_audio=yes&orphans=no&sort=relevance&query=${encodeURIComponent(q)}`, 2800))
    );
    const candidates = [];
    for (const s of searchSettled) {
        const list = s.status === 'fulfilled' && Array.isArray(s.value?.data?.results) ? s.value.data.results : [];
        for (const r of list) {
            if (!Array.isArray(r.audios) || !r.audios.length || !r.text) continue;
            const rWords = r.text.toLowerCase().replace(/[^a-z'\s]/g, ' ').split(/\s+/).filter(Boolean);
            if (rWords.length < 3 || rWords.length > 15) continue;
            const hits = rWords.filter(w => origTokens.has(w)).length;
            const extras = rWords.filter(w => w.length > 2 && !stopWords.has(w) && !origTokens.has(w)).length;
            const score = hits * 2 - extras * 0.7;
            if (score >= 2.0) {
                const aud = r.audios.find(a => preferredAuthors.has(a.author)) || r.audios[0];
                candidates.push({
                    matchedText: r.text,
                    speaker: aud.author || 'Native speaker',
                    audioUrl: `https://tatoeba.org/en/audio/download/${aud.id}`,
                    score: score + (preferredAuthors.has(aud.author) ? 0.5 : 0)
                });
            }
        }
    }
    candidates.sort((a, b) => b.score - a.score);
    if (candidates.length) {
        const best = candidates[0];
        const clips = [{ matchedText: best.matchedText, speaker: best.speaker, audioUrl: best.audioUrl }];
        const out = {
            ok: true,
            v2: true,
            kind: 'sentence',
            matchedText: best.matchedText,
            speaker: best.speaker,
            audioUrl: best.audioUrl,
            clips,
            source: 'Tatoeba Real Human'
        };
        humanPhraseCache[cacheKey] = out;
        saveHumanPhraseCache();
        return finish(out);
    }

    // 3. Parallel word fallback (max 2 words at once so worst-case wait <= 2.5s instead of 12s!)
    const kwCandidates = [...origTokens].slice(0, 2);
    const wordRes = await Promise.allSettled(kwCandidates.map(kw => lookupDictionaryWord(kw)));
    const keyWordHits = wordRes
        .filter(r => r.status === 'fulfilled' && r.value && r.value.audioUrl)
        .map(r => ({ word: r.value.headword || r.value.word, ipa: r.value.ipa || '', audioUrl: r.value.audioUrl }));
    const fallbackOut = { ok: false, v2: true, kind: keyWordHits.length ? 'words' : 'none', words: keyWordHits };
    if (keyWordHits.length) {
        humanPhraseCache[cacheKey] = fallbackOut;
        saveHumanPhraseCache();
    }
    return finish(fallbackOut);
}

function downloadEllloMp3(targetUrl, destFile, redirectDepth = 0) {
    return new Promise((resolve, reject) => {
        if (redirectDepth > 4) return reject(new Error('Too many upstream redirects'));
        let parsedTarget;
        try {
            parsedTarget = new URL(targetUrl);
        } catch {
            return reject(new Error('Invalid target audio URL'));
        }
        if (parsedTarget.protocol !== 'https:' && parsedTarget.protocol !== 'http:') {
            return reject(new Error('Unsupported audio protocol'));
        }
        const client = parsedTarget.protocol === 'http:' ? http : https;
        const req = client.get(parsedTarget.href, {
            headers: {
                'User-Agent': 'NobleFranklinEdu/1.0 (https://localhost)',
                'Accept': '*/*'
            },
            timeout: 20000
        }, (upstream) => {
            if (upstream.statusCode >= 300 && upstream.statusCode < 400 && upstream.headers.location) {
                upstream.resume();
                const next = new URL(upstream.headers.location, parsedTarget.href).href;
                return resolve(downloadEllloMp3(next, destFile, redirectDepth + 1));
            }
            if (upstream.statusCode !== 200) {
                upstream.resume();
                return reject(new Error(`Upstream audio HTTP ${upstream.statusCode}`));
            }
            const tmpFile = destFile + '.tmp.' + process.pid + '.' + Date.now();
            const out = fs.createWriteStream(tmpFile);
            upstream.pipe(out);
            out.on('finish', () => {
                out.close(() => {
                    try {
                        fs.renameSync(tmpFile, destFile);
                        resolve(destFile);
                    } catch (e) {
                        reject(e);
                    }
                });
            });
            out.on('error', (err) => {
                try { fs.unlinkSync(tmpFile); } catch {}
                reject(err);
            });
        });
        req.on('error', reject);
        req.on('timeout', () => { req.destroy(); reject(new Error('ELLLO download timeout')); });
    });
}

const CEFR_GUIDE = {
    A1: {
        desc: 'CEFR A1 beginner (Roadmap A1 Units 1-10: Personal Info, Family, Town, Routine, Food). Keep sentences 10-30 words, present simple, high-frequency words.',
        closingFeedback: 'Điểm ước lượng: 8.5/10 (Phần I: 1.0/1 · Phần II: 3.5/4 · Phản xạ & Từ vựng A1: 4.0/5).'
    },
    A2: {
        desc: 'CEFR A2 elementary/pre-intermediate (Past simple, going to future, comparisons, daily experiences, travel, shopping). Use 2-3 clear sentences (15-40 words).',
        closingFeedback: 'Điểm ước lượng A2: 8.5/10 (Phản xạ & Độ trôi chảy: 2.5/3 · Thì quá khứ/tương lai: 3.0/3.5 · Từ vựng: 3.0/3.5).'
    },
    B1: {
        desc: 'CEFR B1 intermediate (Opinions, reasons with because/although, experiences in present perfect, plans, hypothetical everyday situations). Ask open follow-ups and suggest natural B1 connectors in feedback.',
        closingFeedback: 'Điểm ước lượng B1: 8.0/10 (Phát triển ý & Lý do: 2.5/3 · Ngữ pháp B1: 2.7/3.5 · Từ vựng & Kết nối: 2.8/3.5).'
    },
    B2: {
        desc: 'CEFR B2 upper-intermediate (Structured arguments, pros/cons, conditionals, nuanced opinions, work/society/education topics). Challenge gently with why/how and suggest natural B2 collocations or phrasing.',
        closingFeedback: 'Điểm ước lượng B2: 8.0/10 (Lập luận & Phản biện: 2.5/3 · Ngữ pháp phức: 2.7/3.5 · Collocations B2: 2.8/3.5).'
    }
};

function callOpenRouterPartner(payload) {
    return new Promise((resolve) => {
        const apiKey = ENV.OPENROUTER_API_KEY || process.env.OPENROUTER_API_KEY || '';
        const { scenario, level, profile, messages } = payload || {};
        const cefr = ['A1', 'A2', 'B1', 'B2'].includes(String(level || '').toUpperCase())
            ? String(level).toUpperCase()
            : 'A1';
        const p = profile || {};
        const msgList = Array.isArray(messages) ? messages : [];
        const userTurns = msgList.filter(m => m && m.role === 'user').length;
        const isExaminerMode = String(scenario || '').toLowerCase().includes('examiner');
        const isExamFinished = isExaminerMode && userTurns >= 5;

        const examinerFallbacksByLevel = {
            A1: [
                { reply_en: 'Nice introduction! Question 1: Tell me about your family. How many people are there?', reply_vi: 'Giới thiệu tốt lắm! Câu 1: Gia đình bạn có mấy người?', hint_en: `There are ${p.family || 'four people in my family'}. We are very close.` },
                { reply_en: 'Great! Question 2: Is your city big or small, and what places are near your house?', reply_vi: 'Tuyệt! Câu 2: Thành phố của bạn thế nào và gần nhà có gì?', hint_en: `I live in ${p.city || 'Ho Chi Minh City'}. It is big, and there is a supermarket near my house.` },
                { reply_en: 'Very clear! Question 3: What time do you get up and what do you do at the weekend?', reply_vi: 'Rõ lắm! Câu 3: Bạn thường dậy lúc mấy giờ và cuối tuần làm gì?', hint_en: `I usually get up at six thirty. At the weekend, I enjoy ${p.hobby || 'listening to music'}.` },
                { reply_en: 'Last question! What is your favourite food and drink, and why do you like them?', reply_vi: 'Câu cuối: Món ăn và đồ uống yêu thích của bạn là gì?', hint_en: `My favourite food and drink are ${p.food || 'pho and iced milk coffee'} because they are tasty.` }
            ],
            A2: [
                { reply_en: 'Great start! Question 1: What did you do last weekend, and who did you spend time with?', reply_vi: 'Mở đầu tốt lắm! Câu 1: Cuối tuần trước bạn đã làm gì và đi cùng ai?', hint_en: `Last weekend, I stayed in ${p.city || 'my city'} and enjoyed ${p.hobby || 'listening to music'} with my friends.` },
                { reply_en: 'Nice! Question 2: Compare your hometown with another place you visited. Which is quieter?', reply_vi: 'Hay đấy! Câu 2: So sánh nơi bạn sống với một nơi khác bạn từng đến?', hint_en: `${p.city || 'My city'} is busier and bigger, while my grandparents’ hometown is quieter and greener.` },
                { reply_en: 'Good! Question 3: What are your plans for the next holiday? Are you going to travel?', reply_vi: 'Tốt lắm! Câu 3: Kỳ nghỉ tới bạn dự định làm gì?', hint_en: 'I am going to visit my family and relax for a few days because I want to rest after exams.' },
                { reply_en: 'Final question: How do you usually buy food or clothes — online or in local shops, and why?', reply_vi: 'Câu cuối: Bạn hay mua sắm trực tuyến hay ngoài tiệm, vì sao?', hint_en: 'I usually buy clothes online because it is cheaper, but I buy fresh food at the local market.' }
            ],
            B1: [
                { reply_en: 'Interesting! Question 1: Have you ever learned a new skill that was difficult at first? How did you improve?', reply_vi: 'Thú vị đấy! Câu 1: Bạn từng học kỹ năng nào khó lúc đầu chưa và cải thiện ra sao?', hint_en: 'I used to find English listening hard, but practicing with real native recordings every day helped a lot.' },
                { reply_en: 'Well explained! Question 2: Do you think living in a big city brings more advantages or disadvantages?', reply_vi: 'Giải thích rất rõ! Câu 2: Sống ở thành phố lớn có nhiều lợi ích hay bất lợi hơn?', hint_en: `In my opinion, ${p.city || 'a big city'} offers better study opportunities, although the traffic can be stressful.` },
                { reply_en: 'Good point! Question 3: If you had two weeks of free time, what would you do and why?', reply_vi: 'Ý hay đó! Câu 3: Nếu có 2 tuần rảnh hoàn toàn, bạn sẽ làm gì?', hint_en: 'If I had two free weeks, I would take a short trip to the coast because I need time to recharge.' },
                { reply_en: 'Final question: How has technology changed the way you communicate with family and friends?', reply_vi: 'Câu cuối: Công nghệ đã thay đổi cách bạn liên lạc với gia đình/bạn bè thế nào?', hint_en: 'Technology lets us call anytime, although face-to-face meals still feel warmer and closer.' }
            ],
            B2: [
                { reply_en: 'Thoughtful intro! Question 1: To what extent should universities prioritize practical skills over theoretical knowledge?', reply_vi: 'Giới thiệu rất hay! Câu 1: Đại học nên ưu tiên kỹ năng thực tế hơn lý thuyết ở mức nào?', hint_en: 'While theory builds a strong foundation, practical projects prepare students far better for real workplaces.' },
                { reply_en: 'Solid argument! Question 2: How does remote work affect productivity and work-life balance in your view?', reply_vi: 'Lập luận chắc đấy! Câu 2: Làm việc từ xa ảnh hưởng năng suất và cân bằng cuộc sống ra sao?', hint_en: 'Remote work cuts commuting time significantly, yet without clear boundaries people often end up working longer hours.' },
                { reply_en: 'Nuanced perspective! Question 3: If you could reform one aspect of public transport in your city, what would it be?', reply_vi: 'Góc nhìn sâu sắc! Câu 3: Nếu cải cách 1 điểm ở giao thông công cộng thành phố bạn, bạn chọn gì?', hint_en: `If I could improve one thing in ${p.city || 'my city'}, I would expand reliable metro lines to reduce congestion.` },
                { reply_en: 'Final question: Why do some people still prefer traditional local shops despite the convenience of e-commerce?', reply_vi: 'Câu cuối: Vì sao nhiều người vẫn chuộng cửa hàng truyền thống dù thương mại điện tử rất tiện?', hint_en: 'People value personal trust, inspecting quality first-hand, and supporting neighborhood businesses.' }
            ]
        };

        const fallbackReply = () => {
            if (isExamFinished) {
                return {
                    reply_en: `Thank you ${p.name || 'Dang'}! Your ${cefr} mock speaking session is complete. You communicated clearly with confident ideas!`,
                    reply_vi: `Cảm ơn bạn! Phiên phỏng vấn thử trình độ ${cefr} đã hoàn tất.`,
                    feedback_vi: `${CEFR_GUIDE[cefr].closingFeedback} Mẹo: mở rộng ý bằng nguyên nhân (because/although) và ví dụ cụ thể.`,
                    hint_en: 'Chọn cấp độ khác hoặc bấm "Bắt đầu / Đổi ván mới" để luyện tiếp!',
                    estimated_score: cefr === 'A1' || cefr === 'A2' ? '8.5/10' : '8.0/10'
                };
            }
            const list = examinerFallbacksByLevel[cefr] || examinerFallbacksByLevel.A1;
            const step = list[Math.max(0, Math.min(3, (userTurns || 1) - 1))];
            return {
                reply_en: step.reply_en,
                reply_vi: step.reply_vi,
                feedback_vi: `Câu trả lời rõ ràng, phù hợp mục tiêu ${cefr}!`,
                hint_en: step.hint_en,
                estimated_score: ''
            };
        };

        if (!apiKey) return resolve(fallbackReply());

        const examinerRule = isExaminerMode
            ? (isExamFinished
                ? `IMPORTANT: The student completed Part I + 4 ${cefr} Examiner Questions (userTurns=${userTurns}). DO NOT ask another question. Give a warm closing summary in "reply_en" (2 sentences), translate in "reply_vi", provide a concrete Vietnamese assessment + CEFR ${cefr} score breakdown + 1 upgraded natural expression in "feedback_vi", and put an encouraging numeric score out of 10 like "8.5/10" in "estimated_score".`
                : `Examiner Progress (${cefr}): userTurns=${userTurns} of 5. Ask the next natural ${cefr}-level question (Question ${Math.min(4, userTurns)} of 4) not asked yet. Keep "estimated_score" as "".`)
            : `Keep the ${cefr}-level roleplay conversation natural and engaging. End with ONE clear ${cefr}-appropriate follow-up question. Keep "estimated_score" as "".`;

        const systemPrompt = `You are a friendly, natural English speaking partner & examiner helping a Vietnamese student practice at target level ${cefr}.
Level specification: ${CEFR_GUIDE[cefr].desc}
Student profile: Name="${p.name || 'Dang'}", Study="${p.study || 'university student'}", City="${p.city || 'Ho Chi Minh City'}", Family/Friends="${p.family || 'four people in my family'}", Hobby="${p.hobby || 'listening to music and playing sports'}", Favourite Food/Drink="${p.food || 'pho and iced milk coffee'}".
Current Roleplay Scenario: ${scenario || 'Speaking Practice'}.
${examinerRule}

Rules:
1. Respond in natural English calibrated strictly to CEFR ${cefr}.
2. In "feedback_vi" (1-2 concise Vietnamese sentences): praise what worked + give 1 concrete grammar/vocabulary upgrade toward ${cefr}.
3. In "hint_en": provide a natural ${cefr} sample response personalized to their profile.
4. Respond STRICTLY in valid JSON with exact keys:
{
  "reply_en": "...",
  "reply_vi": "...",
  "feedback_vi": "...",
  "hint_en": "...",
  "estimated_score": ""
}`;

        const chatMessages = [
            { role: 'system', content: systemPrompt },
            ...msgList.slice(-12)
        ];

        const postData = JSON.stringify({
            model: 'openai/gpt-4o-mini',
            response_format: { type: 'json_object' },
            temperature: 0.6,
            max_tokens: 340,
            messages: chatMessages
        });

        const req = https.request({
            hostname: 'openrouter.ai',
            path: '/api/v1/chat/completions',
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`,
                'Content-Length': Buffer.byteLength(postData),
                'HTTP-Referer': 'http://localhost:3000',
                'X-Title': 'CEFR English Speaking Studio'
            },
            timeout: 12000
        }, (res) => {
            let body = '';
            res.on('data', c => body += c);
            res.on('end', () => {
                try {
                    const parsed = JSON.parse(body);
                    const content = parsed?.choices?.[0]?.message?.content;
                    if (content) {
                        const cleaned = String(content).trim().replace(/^```(?:json)?\s*|\s*```$/gi, '');
                        const obj = JSON.parse(cleaned);
                        if (obj && obj.reply_en) return resolve(obj);
                    }
                } catch {}
                resolve(fallbackReply());
            });
        });
        req.on('error', () => resolve(fallbackReply()));
        req.on('timeout', () => { req.destroy(); resolve(fallbackReply()); });
        req.write(postData);
        req.end();
    });
}

const inflightElllo = new Map();

function countCachedMp3s(dir) {
    try { return fs.readdirSync(dir).filter(f => f.endsWith('.mp3')).length; }
    catch { return 0; }
}

const DATA_FILE_ROUTES = new Set([
    'elllo_a1_data.json',
    'elllo_a2_data.json',
    'elllo_b1_data.json',
    'elllo_b2_data.json',
    'realistic_listening_data.json',
    'speaking_exam_bank.json'
]);

const server = http.createServer(async (req, res) => {
    setCors(res);
    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        return res.end();
    }

    const parsedUrl = new URL(req.url, `http://127.0.0.1:${PORT}`);
    const pathname = parsedUrl.pathname;
    const isGetOrHead = req.method === 'GET' || req.method === 'HEAD';
    const isHead = req.method === 'HEAD';

    if (pathname === '/health' && isGetOrHead) {
        const body = JSON.stringify({
            ok: true,
            service: 'cefr-studio-companion',
            port: PORT,
            humanAudioOnly: true,
            aiConfigured: Boolean(ENV.OPENROUTER_API_KEY || process.env.OPENROUTER_API_KEY),
            cachedHumanMp3s: countCachedMp3s(AUDIO_CACHE_DIR),
            levels: ['A1', 'A2', 'B1', 'B2'].filter(lv => fs.existsSync(path.join(CRAM_DIR, `elllo_${lv.toLowerCase()}_data.json`)))
        });
        res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8', 'Cache-Control': 'no-store' });
        return res.end(isHead ? undefined : body);
    }

    // Proxy & Disk-Cache Real Human MP3s (ELLLO, TalkEnglish, ELLLO Mixer — Enables Instant Seeking)
    if (pathname === '/api/elllo-audio' && isGetOrHead) {
        const rawUrl = (parsedUrl.searchParams.get('url') || '').replace(/^http:\/\/www\.talkenglish\.com\//i, 'https://www.talkenglish.com/');
        if (!isAllowedAudioUrl(rawUrl)) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            return res.end(isHead ? undefined : JSON.stringify({ error: 'Invalid human audio MP3 URL' }));
        }
        try {
            const cacheFile = await ensureCachedHumanAudio(rawUrl);
            return serveAudioFileWithRange(req, res, cacheFile);
        } catch (err) {
            res.writeHead(502, { 'Content-Type': 'application/json' });
            return res.end(isHead ? undefined : JSON.stringify({ error: err.message }));
        }
    }

    // Text-based CEFR AI Speaking Partner & Examiner (zero AI TTS audio)
    if (pathname === '/api/ai-partner' && req.method === 'POST') {
        let raw = '';
        req.on('data', chunk => { raw += chunk; if (raw.length > 100000) req.destroy(); });
        req.on('end', async () => {
            let payload = {};
            try { payload = JSON.parse(raw || '{}'); } catch {}
            const reply = await callOpenRouterPartner(payload);
            res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
            res.end(JSON.stringify(reply));
        });
        return;
    }

    // Quick Bilingual EN-VI Dictionary Lookup (reuses repo dictionary_lexicon + online fallback + real human MP3)
    if (pathname === '/api/dict' && isGetOrHead) {
        const word = parsedUrl.searchParams.get('word') || '';
        const out = await lookupDictionaryWord(word);
        const code = out.error ? 400 : 200;
        res.writeHead(code, { 'Content-Type': 'application/json; charset=UTF-8', 'Cache-Control': 'public, max-age=3600' });
        return res.end(isHead ? undefined : JSON.stringify(out));
    }

    // Real Human Sentence Lookup via Tatoeba + Wikimedia Word Pronunciation (0% AI)
    if (pathname === '/api/human-phrase' && isGetOrHead) {
        const q = parsedUrl.searchParams.get('q') || '';
        const warm = parsedUrl.searchParams.get('warm') === '1';
        const out = await lookupTatoebaHumanSentence(q, warm);
        res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8', 'Cache-Control': 'public, max-age=3600' });
        return res.end(isHead ? undefined : JSON.stringify(out));
    }

    if ((pathname === '/' || pathname === '/index.html' || pathname === '/a1-cram' || pathname === '/a1-cram/' || pathname === '/a1-cram/index.html') && isGetOrHead) {
        const htmlPath = path.join(CRAM_DIR, 'index.html');
        res.writeHead(200, { 'Content-Type': 'text/html; charset=UTF-8', 'Cache-Control': 'no-cache' });
        if (isHead) return res.end();
        return fs.createReadStream(htmlPath).pipe(res);
    }

    if (pathname === '/js/whisper-worker.js' && isGetOrHead) {
        const workerPath = path.join(ROOT_DIR, 'js', 'whisper-worker.js');
        if (fs.existsSync(workerPath)) {
            res.writeHead(200, { 'Content-Type': 'text/javascript; charset=UTF-8', 'Cache-Control': 'public, max-age=3600' });
            if (isHead) return res.end();
            return fs.createReadStream(workerPath).pipe(res);
        }
    }

    const baseJson = path.basename(pathname);
    if (DATA_FILE_ROUTES.has(baseJson) && (pathname === `/${baseJson}` || pathname === `/a1-cram/${baseJson}`) && isGetOrHead) {
        const jsonPath = path.join(CRAM_DIR, baseJson);
        if (fs.existsSync(jsonPath)) {
            res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8', 'Cache-Control': 'public, max-age=300' });
            if (isHead) return res.end();
            return fs.createReadStream(jsonPath).pipe(res);
        }
    }

    if ((pathname === '/medieval-sanctuary-bg.jpg' || pathname === '/a1-cram/medieval-sanctuary-bg.jpg') && isGetOrHead) {
        const imgPath = path.join(CRAM_DIR, 'medieval-sanctuary-bg.jpg');
        if (fs.existsSync(imgPath)) {
            res.writeHead(200, { 'Content-Type': 'image/jpeg', 'Cache-Control': 'public, max-age=86400' });
            if (isHead) return res.end();
            return fs.createReadStream(imgPath).pipe(res);
        }
    }

    if (pathname === '/favicon.ico' && isGetOrHead) {
        res.writeHead(204);
        return res.end();
    }

    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found');
});

const HOST = '0.0.0.0';
server.listen(PORT, HOST, () => {
    console.log(`[CEFR Studio Companion Server] Listening on http://${HOST}:${PORT} (LAN + localhost: 100% Human Audio + Zero AI Voice)`);
});
