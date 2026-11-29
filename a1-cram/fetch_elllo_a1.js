const https = require('https');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

function fetchUrl(url) {
    return new Promise((resolve, reject) => {
        const req = https.get(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            },
            timeout: 15000
        }, (res) => {
            if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
                const next = new URL(res.headers.location, url).href;
                return resolve(fetchUrl(next));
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

function resolveUrl(href, baseUrl) {
    try {
        return new URL(href, baseUrl).href;
    } catch {
        return null;
    }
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

function extractTranscript(html) {
    // Grab the first <div class="transcript"...>...</div> block carefully by div balance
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
    const pMatches = [...inner.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)];
    const lines = [];
    for (const pm of pMatches) {
        // Split on <br> inside dialogue blocks
        const parts = pm[1].split(/<br\s*\/?>/gi).map(x => decodeHtml(x)).filter(Boolean);
        lines.push(...parts);
    }
    if (lines.length === 0) {
        const fallback = decodeHtml(inner);
        if (fallback) lines.push(fallback);
    }
    return lines;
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

(async () => {
    const indexUrls = [
        { url: 'https://elllo.org/video/A1BEG/index.htm', tag: 'A1 Video Stories' },
        { url: 'https://elllo.org/levels/A1-English-Lessons/index.html', tag: 'A1 Grammar & Core' }
    ];

    const urlMap = new Map();
    for (const src of indexUrls) {
        const html = await fetchUrl(src.url);
        const matches = [...html.matchAll(/href=["']([^"']+\.htm[l]?)["']/gi)];
        for (const m of matches) {
            const abs = resolveUrl(m[1], src.url);
            if (!abs) continue;
            if (
                abs.includes('index.htm') ||
                abs.includes('/how/') ||
                abs.includes('/about/') ||
                abs.includes('/guide/') ||
                abs.includes('/english/mixer/') ||
                abs.includes('/english/talks/') ||
                abs.includes('/video/A2') ||
                abs.includes('/video/B1') ||
                abs.includes('/video/B2') ||
                abs.includes('/video/C1') ||
                abs.includes('/levels/')
            ) continue;
            if (abs.includes('/video/A1BEG/') || abs.includes('/class/A1/') || abs.includes('/class/english/')) {
                if (!urlMap.has(abs)) {
                    urlMap.set(abs, { url: abs, category: abs.includes('/class/') ? 'A1 Grammar & Dialogues' : 'A1 Video & Audio (1–50)' });
                }
            }
        }
    }

    const targets = Array.from(urlMap.values());
    console.log(`Discovered ${targets.length} unique ELLLO A1 lessons. Fetching details...`);

    let okCount = 0;
    const lessons = await mapLimit(targets, 8, async (item, i) => {
        try {
            const html = await fetchUrl(item.url);
            const rawTitle = decodeHtml((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || html.match(/<title>([\s\S]*?)<\/title>/i) || ['', 'Lesson'])[1]);
            const blurbMatch = html.match(/<div[^>]*class=["'][^"']*lesson2blurb[^"']*["'][^>]*>([\s\S]*?)<\/div>/i);
            const blurb = blurbMatch ? decodeHtml(blurbMatch[1]) : '';

            // MP3 source
            const mp3Match = html.match(/(?:src|href)=["']([^"']+\.mp3)["']/i);
            const mp3Url = mp3Match ? resolveUrl(mp3Match[1], item.url) : null;

            // Vimeo iframe
            const vimeoMatch = html.match(/<iframe[^>]+src=["'](https:\/\/player\.vimeo\.com\/video\/[^"']+)["']/i);
            const vimeoUrl = vimeoMatch ? vimeoMatch[1].replace(/&amp;/g, '&') : null;

            // Quiz JS (ignore shared quiz_functions.js)
            const quizMatches = [...html.matchAll(/<script[^>]+src=["']([^"']+\.js)["']/gi)]
                .map(m => m[1])
                .filter(src => /quiz/i.test(src) && !/quiz_functions/i.test(src));
            let quiz = [];
            for (const qSrc of quizMatches) {
                const quizUrl = resolveUrl(qSrc, item.url);
                if (quizUrl) {
                    try {
                        const jsCode = await fetchUrl(quizUrl);
                        const parsed = parseQuizJs(jsCode);
                        if (parsed.length > 0) { quiz = parsed; break; }
                    } catch {}
                }
            }

            const transcript = extractTranscript(html);
            const numMatch = item.url.match(/A1-(\d+)/i);
            const sortNum = numMatch ? parseInt(numMatch[1], 10) : 999;

            okCount++;
            return {
                id: 'elllo_' + (i + 1),
                sortNum,
                category: item.category,
                title: rawTitle.replace(/^ELLLO\s*-\s*/i, '').trim(),
                blurb,
                sourceUrl: item.url,
                mp3Url,
                vimeoUrl,
                transcript,
                quiz
            };
        } catch (err) {
            console.warn(`Failed ${item.url}: ${err.message}`);
            return null;
        }
    });

    const cleanLessons = lessons
        .filter(Boolean)
        .filter(l => l.transcript.length > 0 || l.mp3Url)
        .sort((a, b) => {
            if (a.category !== b.category) return a.category.localeCompare(b.category);
            return a.sortNum - b.sortNum;
        });

    const outPath = path.join(__dirname, 'elllo_a1_data.json');
    fs.writeFileSync(outPath, JSON.stringify({
        fetchedAt: new Date().toISOString(),
        total: cleanLessons.length,
        lessons: cleanLessons
    }, null, 2), 'utf8');

    console.log(`Saved ${cleanLessons.length} complete ELLLO A1 lessons to ${outPath}`);
    console.log('With MP3:', cleanLessons.filter(l => l.mp3Url).length);
    console.log('With Quiz:', cleanLessons.filter(l => l.quiz.length > 0).length);
    console.log('With Vimeo:', cleanLessons.filter(l => l.vimeoUrl).length);
})();
