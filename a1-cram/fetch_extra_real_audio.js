const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

function fetchUrl(url) {
    const lib = url.startsWith('https') ? https : http;
    return new Promise((resolve, reject) => {
        const req = lib.get(url, {
            headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
            timeout: 18000
        }, (res) => {
            if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
                res.resume();
                return resolve(fetchUrl(new URL(res.headers.location, url).href));
            }
            if (res.statusCode !== 200) {
                res.resume();
                return reject(new Error(`HTTP ${res.statusCode} for ${url}`));
            }
            const chunks = [];
            res.on('data', c => chunks.push(c));
            res.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
        });
        req.on('error', reject);
        req.on('timeout', () => { req.destroy(); reject(new Error(`Timeout ${url}`)); });
    });
}

function decodeHtml(str) {
    return String(str || '')
        .replace(/<[^>]+>/g, ' ')
        .replace(/&nbsp;/gi, ' ')
        .replace(/&amp;/gi, '&')
        .replace(/&quot;/gi, '"')
        .replace(/&#39;|&apos;/gi, "'")
        .replace(/&lsquo;|&rsquo;/gi, "'")
        .replace(/&ldquo;|&rdquo;/gi, '"')
        .replace(/&ndash;/gi, '–')
        .replace(/&mdash;/gi, '—')
        .replace(/\s+/g, ' ')
        .trim();
}

async function mapLimit(items, limit, fn) {
    const results = new Array(items.length);
    let idx = 0;
    const workers = Array.from({ length: limit }, async () => {
        while (idx < items.length) {
            const cur = idx++;
            results[cur] = await fn(items[cur], cur);
        }
    });
    await Promise.all(workers);
    return results;
}

function parseTalkEnglishPage(html, sourceUrl, categoryLabel, prefix, idx) {
    const h1 = decodeHtml(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] || '');
    const mp3Match = html.match(/(?:https?:\/\/|\/)[^"'\s<>]+\.mp3/i);
    if (!mp3Match) return null;
    const mp3Url = new URL(mp3Match[0], sourceUrl).href.replace(/^http:/i, 'https:');

    // Parse CorrectAnswers hidden field (e.g., "cbac")
    const correctVal = (html.match(/name=["']CorrectAnswers["'][^>]*value=["']([a-d]+)["']/i) || [])[1] || '';

    // Parse Questions block (#div1)
    const div1Match = html.match(/id=["']?div1["']?[\s\S]*?<\/DIV>/i);
    const quiz = [];
    if (div1Match) {
        const block = div1Match[0];
        const qSplits = block.split(/<br\s*\/?>\s*(?=\d+\.\s)/i);
        qSplits.forEach((seg, qi) => {
            const mQ = seg.match(/^\d+\.\s*([\s\S]*?)(?=<br|<input)/i);
            if (!mQ) return;
            const qText = decodeHtml(mQ[1]);
            const opts = [...seg.matchAll(/<input[^>]*type=["']radio["'][^>]*value=["']([a-d])["'][^>]*>\s*([^<\r\n]+)/gi)];
            if (opts.length >= 2) {
                const options = opts.map(o => `${o[1]}) ${decodeHtml(o[2])}`);
                const ansChar = correctVal[quiz.length] || 'a';
                const ansIdx = Math.max(0, ['a', 'b', 'c', 'd'].indexOf(ansChar.toLowerCase()));
                quiz.push({
                    q: `${quiz.length + 1}) ${qText}`,
                    options,
                    answer: ansIdx < options.length ? ansIdx : 0
                });
            }
        });
    }

    // Parse Dialog (#div3)
    const div3Match = html.match(/id=["']?div3["']?[^>]*>([\s\S]*?)<\/DIV>/i);
    const transcript = [];
    if (div3Match) {
        const lines = div3Match[1].split(/<br\s*\/?>/gi).map(x => decodeHtml(x)).filter(Boolean);
        transcript.push(...lines);
    }

    if (!quiz.length || !transcript.length) return null;

    // Make a crisp topic title from first dialogue line or question if H1 is generic ("Basic Listening Lesson #01")
    const firstQ = quiz[0]?.q.replace(/^\d+\)\s*/, '').slice(0, 48) || '';
    const shortNum = h1.match(/#(\d+)/)?.[1] || String(idx + 1).padStart(2, '0');
    const niceTitle = `TalkEnglish #${shortNum} · ${firstQ.replace(/\?$/, '')}`;

    return {
        id: `${prefix}_${idx + 1}`,
        sortNum: parseInt(shortNum, 10) || (idx + 1),
        sourceBrand: 'TalkEnglish',
        category: categoryLabel,
        title: niceTitle,
        blurb: `Hội thoại giọng người thật tốc độ tự nhiên (${categoryLabel}) — ${quiz.length} câu hỏi chuẩn thi.`,
        sourceUrl,
        mp3Url,
        vimeoUrl: null,
        transcript,
        quiz
    };
}

function parseQuizJs(jsCode) {
    try {
        const sandbox = {};
        vm.createContext(sandbox);
        vm.runInContext(jsCode, sandbox, { timeout: 1000 });
        const questions = Array.isArray(sandbox.questions) ? sandbox.questions : [];
        const choices = Array.isArray(sandbox.choices) ? sandbox.choices : [];
        const answers = Array.isArray(sandbox.answers) ? sandbox.answers : [];
        const parsed = [];
        for (let i = 0; i < questions.length; i++) {
            if (!questions[i] || !Array.isArray(choices[i])) continue;
            parsed.push({
                q: decodeHtml(questions[i]),
                options: choices[i].map(c => decodeHtml(c)),
                answer: typeof answers[i] === 'number' ? answers[i] : 0
            });
        }
        return parsed;
    } catch {
        return [];
    }
}

function extractEllloTranscript(html) {
    const match = html.match(/<div[^>]*class=["'][^"']*transcript[^"']*["'][^>]*>/i);
    if (!match) return [];
    const startIdx = match.index + match[0].length;
    let depth = 1;
    let pos = startIdx;
    const tagRe = /<\/?div\b[^>]*>/gi;
    tagRe.lastIndex = startIdx;
    while (depth > 0) {
        const m = tagRe.exec(html);
        if (!m) break;
        if (m[0].startsWith('</')) depth--;
        else depth++;
        pos = m.index;
        if (depth === 0) break;
    }
    const inner = html.slice(startIdx, pos);
    const lines = [...inner.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)]
        .flatMap(pm => pm[1].split(/<br\s*\/?>/gi).map(x => decodeHtml(x)))
        .filter(Boolean);
    return lines.length ? lines : (decodeHtml(inner) ? [decodeHtml(inner)] : []);
}

async function fetchTalkEnglishGroup(indexUrl, categoryLabel, prefix) {
    const html = await fetchUrl(indexUrl);
    const urls = [...new Set([...html.matchAll(/href=["']([^"']*lessonlisten\.aspx\?ALID=\d+)["']/gi)]
        .map(m => new URL(m[1], indexUrl).href))];
    console.log(`[${prefix}] Found ${urls.length} TalkEnglish URLs...`);
    const items = await mapLimit(urls, 6, async (u, idx) => {
        try {
            const page = await fetchUrl(u);
            return parseTalkEnglishPage(page, u, categoryLabel, prefix, idx);
        } catch (err) {
            console.warn(`[${prefix}] Skip ${u}: ${err.message}`);
            return null;
        }
    });
    return items.filter(Boolean).sort((a, b) => a.sortNum - b.sortNum);
}

async function fetchEllloMixer(limitCount = 30) {
    const html = await fetchUrl('https://elllo.org/english/mixer/index.htm');
    const urls = [...new Set([...html.matchAll(/href=["']([^"']*Mixer[^"']+\.htm)["']/gi)]
        .map(m => new URL(m[1], 'https://elllo.org/english/mixer/').href))].slice(0, limitCount);
    console.log(`[mix] Fetching ${urls.length} ELLLO Mixer multi-accent lessons...`);
    const items = await mapLimit(urls, 6, async (u, idx) => {
        try {
            const page = await fetchUrl(u);
            const rawTitle = decodeHtml(page.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] || page.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || 'Mixer Lesson');
            const mp3Match = page.match(/https:\/\/s3-us-west-1\.amazonaws\.com\/elllo-audio\/[^"'\s<>]+\.mp3/i)
                || page.match(/[^"'\s<>]+\.mp3/i);
            const mp3Url = mp3Match ? new URL(mp3Match[0], u).href : null;
            const quizMatches = [...page.matchAll(/<script[^>]+src=["']([^"']+\.js)["']/gi)]
                .map(m => m[1])
                .filter(s => /quiz/i.test(s) && !/quiz_functions/i.test(s));
            let quiz = [];
            for (const qSrc of quizMatches) {
                try {
                    const js = await fetchUrl(new URL(qSrc, u).href);
                    const p = parseQuizJs(js);
                    if (p.length) { quiz = p; break; }
                } catch {}
            }
            const transcript = extractEllloTranscript(page);
            if (!mp3Url || !quiz.length || !transcript.length) return null;
            return {
                id: `mix_${idx + 1}`,
                sortNum: idx + 1,
                sourceBrand: 'ELLLO Mixer',
                category: 'Thực Chiến Đa Giọng · ELLLO Mixer',
                title: `Mixer #${idx + 1} · ${rawTitle.replace(/^ELLLO\s*-\s*/i, '').trim()}`,
                blurb: '6 người bản xứ từ nhiều quốc gia nói tự nhiên về cùng 1 chủ đề — luyện nghe đa giọng tốc độ thật.',
                sourceUrl: u,
                mp3Url,
                vimeoUrl: null,
                transcript,
                quiz
            };
        } catch {
            return null;
        }
    });
    return items.filter(Boolean);
}

(async () => {
    const teBasic = await fetchTalkEnglishGroup('https://www.talkenglish.com/listening/listenbasic.aspx', 'Thực Chiến Tốc Độ Thật (Basic)', 'teb');
    const teInter = await fetchTalkEnglishGroup('https://www.talkenglish.com/listening/listenintermediate.aspx', 'Thực Chiến Tốc Độ Thật (Inter)', 'tei');
    const mixer = await fetchEllloMixer(30);

    const outPath = path.join(__dirname, 'realistic_listening_data.json');
    fs.writeFileSync(outPath, JSON.stringify({
        fetchedAt: new Date().toISOString(),
        counts: { teBasic: teBasic.length, teInter: teInter.length, mixer: mixer.length },
        teBasic,
        teInter,
        mixer
    }, null, 2), 'utf8');

    console.log(`Saved realistic_listening_data.json -> teBasic=${teBasic.length}, teInter=${teInter.length}, mixer=${mixer.length}`);
})();
