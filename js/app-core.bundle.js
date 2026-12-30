
function formatAuthenticPassage(raw) {
    if (!raw || typeof raw !== 'string') return '';
    let text = raw.trim();

    // Preserve pre-formatted HTML reading passage cards untouched
    if (text.startsWith('<div') || text.includes('toeic-reading-passage-card')) {
        return text;
    }

    const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    // Render helper for a single authentic document chunk
    const renderSingleDoc = (docText) => {
        const chunk = (docText || '').trim();
        if (!chunk) return '';

        // 1. Text Message Chain (Chat): lines starting with Name (10:45 AM) / Name [10:45]:
        const chatLines = chunk.split(/\r?\n/).filter(l => l.trim().length > 0);
        const chatRegex = /^([A-Z][a-zA-Z\s.]{1,28})\s*[\(\[](\d{1,2}:\d{2}(?:\s*[AP]M)?)\]?\)?\s*:?\s*(.+)$/i;
        const chatMatches = chatLines.filter(l => chatRegex.test(l.trim()));
        if (chatLines.length >= 2 && chatMatches.length >= Math.max(2, Math.floor(chatLines.length * 0.6))) {
            const firstSender = (chatMatches[0].match(chatRegex)[1] || '').trim().toLowerCase();
            const bubblesHtml = chatLines.map(line => {
                const m = line.trim().match(chatRegex);
                if (!m) {
                    return `<div class="text-xs text-slate-600 dark:text-slate-300 px-2 py-1">${esc(line.trim())}</div>`;
                }
                const sender = m[1].trim();
                const time = m[2].trim();
                const msg = esc(m[3].trim());
                const isSelf = sender.toLowerCase() !== firstSender;
                return `
                    <div class="flex flex-col ${isSelf ? 'items-end' : 'items-start'}">
                        <div class="text-[10px] font-bold text-slate-400 mb-0.5 px-1">${esc(sender)} · ${esc(time)}</div>
                        <div class="max-w-[85%] px-3.5 py-2 rounded-2xl text-xs sm:text-[13px] leading-relaxed shadow-2xs ${isSelf ? 'bg-indigo-600 text-white rounded-br-sm' : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-bl-sm border border-slate-200 dark:border-slate-700'}">
                            ${msg}
                        </div>
                    </div>
                `;
            }).join('');
            return `
                <div class="doc-formatted-container p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 space-y-2.5 font-sans">
                    <div class="text-[10px] font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400 border-b border-slate-100 dark:border-slate-800 pb-1.5 flex items-center gap-1.5">
                        <i class="fa-solid fa-comments"></i> Text Message Chain
                    </div>
                    <div class="space-y-2.5">${bubblesHtml}</div>
                </div>
            `;
        }

        // 2. Workplace Email / Correspondence
        if (/^(From|To|Date|Subject)\s*:/im.test(chunk)) {
            const lines = chunk.split(/\r?\n/);
            const headerLines = [];
            const bodyLines = [];
            let inHeader = true;

            for (let i = 0; i < lines.length; i++) {
                const line = lines[i];
                if (inHeader && /^(From|To|Date|Subject|Cc|Bcc)\s*:/i.test(line.trim())) {
                    headerLines.push(line.trim());
                } else if (inHeader && line.trim() === '') {
                    inHeader = false;
                } else {
                    inHeader = false;
                    bodyLines.push(line);
                }
            }

            if (headerLines.length > 0) {
                const headersHtml = headerLines.map(h => {
                    const parts = h.split(/:(.*)/s);
                    const field = esc(parts[0].trim());
                    const val = esc((parts[1] || '').trim());
                    return `<div class="flex items-baseline text-xs py-0.5"><strong class="w-16 text-slate-500 uppercase tracking-wider font-mono text-[10px] shrink-0">${field}:</strong> <span class="text-slate-900 dark:text-white font-semibold">${val}</span></div>`;
                }).join('');

                const formattedBody = formatBodyAndTables(bodyLines.join('\n'));

                return `
                    <div class="doc-formatted-container space-y-3 font-sans">
                        <div class="doc-header-card border-b-2 border-indigo-200 dark:border-indigo-800">
                            <div class="text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-1 flex items-center gap-1.5">
                                <i class="fa-solid fa-envelope"></i> Workplace Email / Correspondence
                            </div>
                            ${headersHtml}
                        </div>
                        <div class="passage-body-content text-slate-800 dark:text-slate-200 text-xs sm:text-[13px] leading-relaxed select-text font-serif space-y-2">
                            ${formattedBody}
                        </div>
                    </div>
                `;
            }
        }

        // 3. Notice / Memo / Policy
        if (/^(NOTICE|MEMORANDUM|ANNOUNCEMENT|POLICY)\s*:/i.test(chunk)) {
            const parts = chunk.split(/:(.*)/s);
            const title = esc(parts[0].trim());
            const body = formatBodyAndTables((parts[1] || '').trim());
            return `
                <div class="doc-formatted-container space-y-3 font-sans">
                    <div class="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border-l-4 border-amber-500 text-amber-900 dark:text-amber-200">
                        <span class="font-black text-xs uppercase tracking-wider font-mono flex items-center gap-1.5">
                            <i class="fa-solid fa-bullhorn"></i> ${title}
                        </span>
                    </div>
                    <div class="passage-body-content text-slate-800 dark:text-slate-200 text-xs sm:text-[13px] leading-relaxed select-text font-serif space-y-2">
                        ${body}
                    </div>
                </div>
            `;
        }

        return `<div class="passage-body-content text-slate-800 dark:text-slate-200 text-xs sm:text-[13px] leading-relaxed select-text font-serif space-y-2">${formatBodyAndTables(chunk)}</div>`;
    };

    // Format text blocks plus pipe/tab Schedule & Invoice tables
    const formatBodyAndTables = (bodyStr) => {
        const rawLines = bodyStr.split(/\r?\n/);
        const blocks = [];
        let tableBuf = [];
        let paraBuf = [];

        const flushPara = () => {
            if (paraBuf.length > 0) {
                const textBlock = paraBuf.join('\n').trim();
                if (textBlock) {
                    blocks.push(`<p class="whitespace-pre-line">${esc(textBlock)}</p>`);
                }
                paraBuf = [];
            }
        };
        const flushTable = () => {
            if (tableBuf.length >= 2) {
                const splitRow = (row) => row.split(/\t|\s*\|\s*/).filter((_, ci, arr) => !(arr.length > 2 && row.trim().startsWith('|') && (ci === 0 || ci === arr.length - 1)));
                const headerCells = splitRow(tableBuf[0]).map(c => c.trim());
                const thCls = 'px-2.5 py-1.5 text-left font-bold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700';
                const tdCls = 'px-2.5 py-1.5 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300';
                const headHtml = `<thead><tr>${headerCells.map(c => `<th class="${thCls}">${esc(c)}</th>`).join('')}</tr></thead>`;
                const bodyRowsHtml = tableBuf.slice(1).map((row) => {
                    const cells = splitRow(row);
                    return `<tr>${cells.map((c, ci) => `<td${headerCells.length >= 3 ? ` data-label="${esc(headerCells[ci] || '')}"` : ''} class="${tdCls}">${esc(c.trim())}</td>`).join('')}</tr>`;
                }).join('');
                const tableCls = headerCells.length >= 3 ? 'gt-mlh-table w-full text-xs border-collapse font-sans' : 'w-full text-xs border-collapse font-sans';
                blocks.push(`<div class="overflow-x-auto my-2 rounded-xl border border-slate-200 dark:border-slate-700"><table class="${tableCls}" data-cols="${headerCells.length}">${headHtml}<tbody>${bodyRowsHtml}</tbody></table></div>`);
            } else if (tableBuf.length === 1) {
                blocks.push(`<p class="whitespace-pre-line">${esc(tableBuf[0])}</p>`);
            }
            tableBuf = [];
        };

        rawLines.forEach(line => {
            const isTableRow = (line.includes('|') && line.split('|').length >= 2 && !/^-{3,}/.test(line.trim())) || line.includes('\t');
            if (isTableRow) {
                flushPara();
                tableBuf.push(line);
            } else {
                flushTable();
                if (line.trim() === '') flushPara();
                else paraBuf.push(line);
            }
        });
        flushTable();
        flushPara();
        return blocks.join('');
    };

    // Multi-document Part 7 splitting (e.g., --- DOCUMENT 1: ... --- / --- DOCUMENT 2: ... ---)
    if (/^---\s*DOCUMENT\s+\d+/im.test(text)) {
        const parts = text.split(/(?=^---\s*DOCUMENT\s+\d+[^\n]*---)/im).filter(p => p.trim().length > 0);
        if (parts.length > 1) {
            return parts.map(part => {
                const headerMatch = part.match(/^---\s*(DOCUMENT\s+\d+[^\n]*?)\s*---\s*\r?\n?([\s\S]*)$/i);
                if (headerMatch) {
                    return `
                        <div class="mb-4 last:mb-0 rounded-2xl border border-slate-200 dark:border-slate-700 p-3.5 bg-slate-50/50 dark:bg-slate-900/40 space-y-2">
                            <div class="text-[10.5px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 font-mono">${esc(headerMatch[1])}</div>
                            ${renderSingleDoc(headerMatch[2])}
                        </div>
                    `;
                }
                return renderSingleDoc(part);
            }).join('');
        }
    }

    return renderSingleDoc(text);
}
if (typeof window !== 'undefined') window.formatAuthenticPassage = formatAuthenticPassage;
if (typeof module !== 'undefined' && module.exports) module.exports.formatAuthenticPassage = formatAuthenticPassage;


function normalizeDictation(str) {
    if (!str) return '';
    const contractions = {
        "i'm": "i am", "you're": "you are", "he's": "he is", "she's": "she is",
        "it's": "it is", "we're": "we are", "they're": "they are",
        "don't": "do not", "doesn't": "does not", "didn't": "did not",
        "can't": "cannot", "won't": "will not", "isn't": "is not", "aren't": "are not",
        "wasn't": "was not", "weren't": "were not", "haven't": "have not",
        "hasn't": "has not", "hadn't": "had not", "couldn't": "could not",
        "shouldn't": "should not", "wouldn't": "would not",
        "i've": "i have", "you've": "you have", "we've": "we have", "they've": "they have",
        "i'll": "i will", "you'll": "you will", "he'll": "he will", "she'll": "she will",
        "we'll": "we will", "they'll": "they will", "that's": "that is", "there's": "there is",
        "what's": "what is", "who's": "who is", "where's": "where is", "how's": "how is",
        "let's": "let us"
    };
    const numWords = {
        "0": "zero", "1": "one", "2": "two", "3": "three", "4": "four",
        "5": "five", "6": "six", "7": "seven", "8": "eight", "9": "nine",
        "10": "ten", "11": "eleven", "12": "twelve", "13": "thirteen", "14": "fourteen",
        "15": "fifteen", "16": "sixteen", "17": "seventeen", "18": "eighteen", "19": "nineteen",
        "20": "twenty", "30": "thirty", "40": "forty", "50": "fifty",
        "60": "sixty", "70": "seventy", "80": "eighty", "90": "ninety", "100": "hundred"
    };

    let cleaned = String(str).toLowerCase()
        .replace(/['’]/g, "'")
        .replace(/[.,?!;:—_\-"()\[\]{}]/g, " ")
        .trim();

    Object.keys(contractions).forEach(k => {
        const re = new RegExp(`\\b${k}\\b`, 'g');
        cleaned = cleaned.replace(re, contractions[k]);
    });
    Object.keys(numWords).forEach(k => {
        const re = new RegExp(`\\b${k}\\b`, 'g');
        cleaned = cleaned.replace(re, numWords[k]);
    });

    return cleaned.replace(/\s+/g, ' ').trim();
}
if (typeof window !== 'undefined') window.normalizeDictation = normalizeDictation;
if (typeof module !== 'undefined' && module.exports) module.exports.normalizeDictation = normalizeDictation;

        // Application State
        let currentUserAccount = null;
        const state = {
            currentTab: 'hom-nay',
            xp: 0,
            streak: 0,
            vocabLearned: 0,
            grammarDone: 0,
            listenDone: 0,
            readDone: 0,
            dictationDone: 0,
            studyMinutes: 0,
            correctAnswers: 0,
            totalAnswers: 0,
            listenTotalAnswers: 0,
            listenCorrectAnswers: 0,
            readTotalAnswers: 0,
            readCorrectAnswers: 0,
            grammarTotalAnswers: 0,
            grammarCorrectAnswers: 0,
            sidebarCollapsed: false
        };
        window.state = state;

        // Brand Logo Engine (no wolf mascot)
        function getOwlSVG(variant = 'wave') {
            if (variant === 'listening') {
                return `
                <div class="relative w-full h-full flex flex-col items-center justify-center select-none group">
                    <img src="/assets/vn/logo-vietnam-sm.webp?v=vn4" alt="TOEIC Việt Nam" class="max-w-full max-h-full object-contain p-1.5 filter drop-shadow hover:scale-105 transition-transform duration-300">
                    <span class="absolute -bottom-1 px-2.5 py-0.5 rounded-full bg-teal-900/90 text-teal-200 text-xs font-black tracking-wider uppercase shadow-xs ring-1 ring-teal-400/40">LISTENING</span>
                </div>`;
            } else if (variant === 'reading') {
                return `
                <div class="relative w-full h-full flex flex-col items-center justify-center select-none group">
                    <img src="/assets/vn/logo-vietnam-sm.webp?v=vn4" alt="TOEIC Việt Nam" class="max-w-full max-h-full object-contain p-1.5 filter drop-shadow hover:scale-105 transition-transform duration-300">
                    <span class="absolute -bottom-1 px-2.5 py-0.5 rounded-full bg-sky-900/90 text-sky-200 text-xs font-black tracking-wider uppercase shadow-xs ring-1 ring-sky-400/40">READING</span>
                </div>`;
            } else if (variant === 'mock') {
                return `
                <div class="relative w-full h-full flex flex-col items-center justify-center select-none group">
                    <img src="/assets/vn/logo-vietnam-sm.webp?v=vn4" alt="TOEIC Việt Nam" class="max-w-full max-h-full object-contain p-1.5 filter drop-shadow hover:scale-105 transition-transform duration-300">
                    <span class="absolute -bottom-1 px-2.5 py-0.5 rounded-full bg-lime-950/90 text-lime-300 text-xs font-black tracking-wider uppercase shadow-xs ring-1 ring-lime-400/40">MOCK</span>
                </div>`;
            }

            return `
            <div class="relative w-full h-full flex flex-col items-center justify-center select-none pointer-events-none group">
                <img src="/assets/vn/logo-vietnam-sm.webp?v=vn4" alt="TOEIC Việt Nam" class="max-w-full max-h-full object-contain p-1.5 filter drop-shadow hover:scale-105 transition-transform duration-300">
            </div>`;
        }

        // Initialize Mascots on Load (Null-safe for all views)
        function renderAllMascots() {
            if (window.LandingMascotEngine) {
                const heroEl = document.getElementById('landingHeroOwl');
                if (heroEl) heroEl.innerHTML = window.LandingMascotEngine.getOwlMascotSVG('hero');
                const trophyEl = document.getElementById('landingTrophyOwl');
                if (trophyEl) trophyEl.innerHTML = window.LandingMascotEngine.getOwlMascotSVG('trophy');
            }
            const mascotTargets = [
                { id: 'sidebarOwlContainer', variant: 'wave' },
                { id: 'dashboardCatMascotContainer', variant: 'wave' },
                { id: 'dashboardBigOwl', variant: 'book' },
                { id: 'grammarHeroOwl', variant: 'grammar' },
                { id: 'listeningHeroOwl', variant: 'listening' },
                { id: 'readingHeroOwl', variant: 'reading' },
                { id: 'mockHeroOwl', variant: 'mock' },
                { id: 'dictationHeroOwl', variant: 'listening' }
            ];
            mascotTargets.forEach(({ id, variant }) => {
                const el = document.getElementById(id);
                if (el) {
                    el.innerHTML = getOwlSVG(variant);
                }
            });
        }

        // Tab Navigation Config
        const tabConfig = {
            'hom-nay': {
                activeClass: 'nav-active-home',
                mascotText: 'Tôi Đi Đâu Đó chinh phục tiếng Anh mỗi ngày!',
                feedbackText: 'Mở nhanh Sổ Take Note',
                owlVariant: 'wave'
            },
            'lo-trinh': {
                activeClass: 'nav-active-roadmap',
                mascotText: 'Lộ trình cá nhân bám sát ngày thi & điểm số!',
                feedbackText: 'Ghi chú mục tiêu thi',
                owlVariant: 'wave'
            },
            'ngu-phap': {
                activeClass: 'nav-active-grammar',
                mascotText: 'Tôi Đi Đâu Đó chinh phục ngữ pháp TOEIC!',
                feedbackText: 'Ghi chú công thức ngay',
                owlVariant: 'grammar'
            },
            'grammar-theory': {
                activeClass: 'nav-active-grammar',
                mascotText: 'Nắm chắc bản chất & chiến thuật ngữ pháp!',
                feedbackText: 'Ghi chú công thức ngay',
                owlVariant: 'grammar',
                navTarget: 'ngu-phap'
            },
            'grammar-practice': {
                activeClass: 'nav-active-grammar',
                mascotText: 'Thực chiến 2 cột bóc tách tư duy 3 bước!',
                feedbackText: 'Ghi chú bẫy ngữ pháp',
                owlVariant: 'grammar',
                navTarget: 'ngu-phap'
            },
            'tu-vung': {
                activeClass: 'nav-active-vocab',
                mascotText: 'Tôi Đi Đâu Đó học từ mới mỗi ngày nhé!',
                feedbackText: 'Lưu từ vào Sổ Take Note',
                owlVariant: 'book'
            },
            'vocabulary-study': {
                activeClass: 'nav-active-vocab',
                mascotText: 'Học sâu 5 chế độ từ vựng chuẩn EdTech!',
                feedbackText: 'Lưu từ vào Sổ Take Note',
                owlVariant: 'book',
                navTarget: 'tu-vung'
            },
            'vocabulary-match': {
                activeClass: 'nav-active-vocab',
                mascotText: 'Đấu trường Ghép cụm từ & Collocation TOEIC!',
                feedbackText: 'Ghi chú cụm từ hay',
                owlVariant: 'book',
                navTarget: 'tu-vung'
            },
            'tu-dien': {
                activeClass: 'nav-active-dict',
                mascotText: 'Tra cứu từ điển, họ từ & collocations chuẩn TOEIC!',
                feedbackText: 'Lưu từ vào Sổ Take Note',
                owlVariant: 'book'
            },
            'nghe': {
                activeClass: 'nav-active-listen',
                mascotText: 'Tôi Đi Đâu Đó luyện nghe đều mỗi ngày!',
                feedbackText: 'Ghi chú mẹo nghe',
                owlVariant: 'listening'
            },
            'doc': {
                activeClass: 'nav-active-read',
                mascotText: 'Tôi Đi Đâu Đó đọc hiểu tốt hơn mỗi ngày!',
                feedbackText: 'Ghi chú từ vựng bài đọc',
                owlVariant: 'reading'
            },
            'thi-thu': {
                activeClass: 'nav-active-mock',
                mascotText: 'Tôi Đi Đâu Đó giữ phong độ trước ngày thi!',
                feedbackText: 'Ghi chú lỗi sai đề thi',
                owlVariant: 'mock'
            },
            'bay-de-thi': {
                activeClass: 'nav-active-traps',
                mascotText: 'Nắm chắc bẫy đề thi kinh điển 2023 - 2027!',
                feedbackText: 'Ghi chú bẫy hay sai',
                owlVariant: 'mock'
            },
            'hoc-tu-vung': {
                activeClass: 'nav-active-vocab-game',
                mascotText: 'Luyện gõ từ vựng & nghe phát âm cùng Sói Mây!',
                feedbackText: 'Mở Sổ Take Note',
                owlVariant: 'book'
            },
            'pvp-arena': {
                activeClass: 'nav-active-vocab-game',
                mascotText: 'Đấu trường từ vựng PvP 1v1 trực tiếp thời gian thực 60 giây!',
                feedbackText: 'Mở Sổ Take Note',
                owlVariant: 'book',
                navTarget: 'pvp'
            },
            'boc-bang-audio': {
                activeClass: 'nav-active-listen',
                mascotText: 'Bóc băng file nghe tự động, dịch song ngữ & phân tích đáp án TOEIC!',
                feedbackText: 'Mở Sổ Take Note',
                owlVariant: 'listening'
            },
            'nghe-chinh-ta': {
                activeClass: 'nav-active-dictation',
                mascotText: 'Luyện nghe chép chính tả theo cấp độ A1–C2.',
                feedbackText: 'Mở Sổ Take Note',
                owlVariant: 'listening'
            },
            'noi-viet': {
                activeClass: 'nav-active-read',
                mascotText: 'Xưởng Luyện Viết Rubric & Tự thu âm Micro (0% giọng AI)!',
                feedbackText: 'Mở Sổ Take Note',
                owlVariant: 'book'
            },
            'tu-vung-phim': {
                activeClass: 'nav-active-youglish',
                mascotText: 'Học phát âm & ngữ điệu qua cảnh phim thực tế!',
                feedbackText: 'Mở Sổ Take Note',
                owlVariant: 'wave'
            },
            'take-note': {
                activeClass: 'nav-active-note',
                mascotText: 'Ghi chép cẩn thận giúp nhớ lâu gấp 3 lần!',
                feedbackText: 'Đang mở Sổ Take Note',
                owlVariant: 'book'
            },
            'tai-khoan': {
                activeClass: 'nav-active-home',
                mascotText: 'Cập nhật hồ sơ & mục tiêu điểm số của bạn!',
                feedbackText: 'Mở nhanh Sổ Take Note',
                owlVariant: 'wave'
            },
            'cai-dat': {
                activeClass: 'nav-active-home',
                mascotText: 'Tùy chỉnh giao diện và bảo mật tài khoản!',
                feedbackText: 'Mở nhanh Sổ Take Note',
                owlVariant: 'wave'
            }
        };

        // Bộ nạp Partial HTML theo nhu cầu (Stage 27: giảm DOM khởi tạo)
        const _partialInflight = new Map();
        function fetchPartialCached(url) {
            if (_partialInflight.has(url)) return _partialInflight.get(url);
            const req = fetch(url, { credentials: 'same-origin' })
                .then((res) => {
                    if (!res.ok) throw new Error(`HTTP ${res.status} loading ${url}`);
                    return res.text();
                })
                .catch((err) => {
                    _partialInflight.delete(url);
                    throw err;
                });
            _partialInflight.set(url, req);
            return req;
        }
        window.ensureViewPartialLoaded = function (sectionEl) {
            if (!sectionEl || !sectionEl.dataset || !sectionEl.dataset.partial || sectionEl.dataset.partialLoaded === '1') {
                return null;
            }
            return fetchPartialCached(sectionEl.dataset.partial).then((html) => {
                if (sectionEl.dataset.partialLoaded !== '1') {
                    sectionEl.innerHTML = html;
                    sectionEl.dataset.partialLoaded = '1';
                }
                return sectionEl;
            });
        };
        window.ensureHostPartialLoaded = function (hostId, url, probeId) {
            if (probeId && document.getElementById(probeId)) return null;
            const host = document.getElementById(hostId);
            if (!host) return null;
            return fetchPartialCached(url).then((html) => {
                if (!probeId || !document.getElementById(probeId)) {
                    host.insertAdjacentHTML('beforeend', html);
                }
            });
        };
        window.ensureSecondaryModalsLoaded = function () {
            return window.ensureHostPartialLoaded(
                'lazySecondaryModalsHost',
                '/partials/modals-secondary.html?v=20261202_g27',
                'toeicAdaptiveTestModal'
            );
        };
        window.wrapLazyPartialOpener = function (target, key, probeId, loaderFn) {
            if (!target || typeof target[key] !== 'function' || target[key]._lazyWrapped) return;
            const orig = target[key];
            const wrapped = function (...args) {
                const isReady = typeof probeId === 'function' ? probeId() : (probeId && document.getElementById(probeId));
                if (isReady) {
                    return orig.apply(this, args);
                }
                const pending = typeof loaderFn === 'function' ? loaderFn() : null;
                if (pending && typeof pending.then === 'function') {
                    return pending.then(() => orig.apply(this, args));
                }
                return orig.apply(this, args);
            };
            wrapped._lazyWrapped = true;
            target[key] = wrapped;
        };

        window.wireLazyBundleWrappers = function () {
            window.wrapLazyPartialOpener(window, 'openIosPwaInstallModal', 'iosPwaInstallModal', window.ensureSecondaryModalsLoaded);
            if (!window.openEllloModal) {
                const ellloStub = function (...args) {
                    const loader = (window.DocumentToolkit && typeof window.DocumentToolkit.ensureBundle === 'function')
                        ? window.DocumentToolkit.ensureBundle('listening-roadmap')
                        : Promise.resolve();
                    return loader.then(() => (window.openEllloModal && window.openEllloModal !== ellloStub ? window.openEllloModal(...args) : null));
                };
                ellloStub._isLazyProxy = true;
                window.openEllloModal = ellloStub;
            }
            if (!window.openAITutorModal) {
                const aiStub = function (...args) {
                    const loader = (window.DocumentToolkit && typeof window.DocumentToolkit.ensureBundle === 'function')
                        ? window.DocumentToolkit.ensureBundle('listening-roadmap')
                        : Promise.resolve();
                    return loader.then(() => Promise.resolve(window.ensureSecondaryModalsLoaded ? window.ensureSecondaryModalsLoaded() : null))
                        .then(() => (window.openAITutorModal && window.openAITutorModal !== aiStub ? window.openAITutorModal(...args) : null));
                };
                aiStub._isLazyProxy = true;
                window.openAITutorModal = aiStub;
            } else if (!window.openAITutorModal._isLazyProxy) {
                window.wrapLazyPartialOpener(window, 'openAITutorModal', 'aiTutorModal', window.ensureSecondaryModalsLoaded);
            }
            if (!window.ToeicListeningWorkstation) {
                window.ToeicListeningWorkstation = {
                    _isLazyProxy: true,
                    open(...args) {
                        const loader = (window.DocumentToolkit && typeof window.DocumentToolkit.ensureBundle === 'function')
                            ? window.DocumentToolkit.ensureBundle('listening-roadmap')
                            : Promise.resolve();
                        return loader
                            .then(() => Promise.resolve(window.ensureHostPartialLoaded('lazyWorkstationsHost', '/partials/workstation-listening.html?v=20261202_g27', 'toeicListeningWorkstation')))
                            .then(() => (window.ToeicListeningWorkstation && !window.ToeicListeningWorkstation._isLazyProxy ? window.ToeicListeningWorkstation.open(...args) : null));
                    }
                };
            } else if (!window.ToeicListeningWorkstation._isLazyProxy) {
                window.wrapLazyPartialOpener(window.ToeicListeningWorkstation, 'open', 'toeicListeningWorkstation', () =>
                    window.ensureHostPartialLoaded('lazyWorkstationsHost', '/partials/workstation-listening.html?v=20261202_g27', 'toeicListeningWorkstation')
                );
            }
            if (!window.ToeicReadingWorkstation) {
                window.ToeicReadingWorkstation = {
                    _isLazyProxy: true,
                    open(...args) {
                        const loader = (window.DocumentToolkit && typeof window.DocumentToolkit.ensureBundle === 'function')
                            ? window.DocumentToolkit.ensureBundle('listening-roadmap')
                            : Promise.resolve();
                        return loader
                            .then(() => Promise.resolve(window.ensureHostPartialLoaded('lazyWorkstationsHost', '/partials/workstation-reading.html?v=20261202_g27', 'toeicReadingWorkstation')))
                            .then(() => (window.ToeicReadingWorkstation && !window.ToeicReadingWorkstation._isLazyProxy ? window.ToeicReadingWorkstation.open(...args) : null));
                    },
                    ensureReadingDatabase(silent = false) {
                        const loader = (window.DocumentToolkit && typeof window.DocumentToolkit.ensureBundle === 'function')
                            ? window.DocumentToolkit.ensureBundle('listening-roadmap')
                            : Promise.resolve();
                        return loader.then(() => (
                            window.ToeicReadingWorkstation && !window.ToeicReadingWorkstation._isLazyProxy && typeof window.ToeicReadingWorkstation.ensureReadingDatabase === 'function'
                                ? window.ToeicReadingWorkstation.ensureReadingDatabase(silent)
                                : Boolean(window.ReadingPracticeDatabase)
                        ));
                    }
                };
            } else if (!window.ToeicReadingWorkstation._isLazyProxy) {
                window.wrapLazyPartialOpener(window.ToeicReadingWorkstation, 'open', 'toeicReadingWorkstation', () =>
                    window.ensureHostPartialLoaded('lazyWorkstationsHost', '/partials/workstation-reading.html?v=20261202_g27', 'toeicReadingWorkstation')
                );
            }
            if (!window.ToeicDiagnosticWorkstation) {
                window.ToeicDiagnosticWorkstation = {
                    _isLazyProxy: true,
                    open(...args) {
                        const loader = (window.DocumentToolkit && typeof window.DocumentToolkit.ensureBundle === 'function')
                            ? window.DocumentToolkit.ensureBundle('listening-roadmap')
                            : Promise.resolve();
                        return loader.then(() => (window.ToeicDiagnosticWorkstation && !window.ToeicDiagnosticWorkstation._isLazyProxy ? window.ToeicDiagnosticWorkstation.open(...args) : null));
                    }
                };
            }
        };
        window.wireLazyBundleWrappers();

        // Điều khiển Mobile Quick Action Sheet (Khay luyện nhanh 1 chạm ngón cái)
        function openMobileQuickActionSheet() {
            const sheet = document.getElementById('mobileQuickActionSheet');
            if (!sheet) {
                if (typeof window.ensureSecondaryModalsLoaded === 'function') {
                    return Promise.resolve(window.ensureSecondaryModalsLoaded()).then(() => openMobileQuickActionSheet());
                }
                return;
            }
            sheet.classList.remove('hidden');
            sheet.classList.add('flex');
        }
        function closeMobileQuickActionSheet(e) {
            const sheet = document.getElementById('mobileQuickActionSheet');
            if (sheet) {
                sheet.classList.remove('flex');
                sheet.classList.add('hidden');
            }
        }
        window.openMobileQuickActionSheet = openMobileQuickActionSheet;
        window.closeMobileQuickActionSheet = closeMobileQuickActionSheet;

        function switchTab(tabId, skipHash = false) {
            if (!tabId) tabId = 'hom-nay';
            if (typeof tabConfig !== 'undefined' && !tabConfig[tabId]) tabId = 'hom-nay';

            // Đóng mọi workstation/modal toàn màn hình đang mở khi điều hướng từ dock hoặc tab
            if (typeof document !== 'undefined') {
                try {
                    if (window.ToeicReadingWorkstation && window.ToeicReadingWorkstation.isOpen && typeof window.ToeicReadingWorkstation.close === 'function') {
                        window.ToeicReadingWorkstation.close();
                    }
                    if (window.ToeicListeningWorkstation && window.ToeicListeningWorkstation.isOpen && typeof window.ToeicListeningWorkstation.close === 'function') {
                        window.ToeicListeningWorkstation.close();
                    }
                    if (window.ToeicDiagnosticWorkstation && window.ToeicDiagnosticWorkstation.isOpen && typeof window.ToeicDiagnosticWorkstation.close === 'function') {
                        window.ToeicDiagnosticWorkstation.close();
                        if (window.ToeicDiagnosticWorkstation.isOpen) return;
                    }
                    const diagRes = document.getElementById('diagResultModal');
                    if (diagRes) diagRes.remove();
                    const quizModalEl = document.getElementById('quizModal');
                    if (quizModalEl && !quizModalEl.classList.contains('hidden') && typeof closeQuizModal === 'function') {
                        closeQuizModal();
                    }
                    const fullPartModalEl = document.getElementById('fullPartPracticeModal');
                    if (fullPartModalEl) {
                        if (window.FullPartPracticeEngine && typeof window.FullPartPracticeEngine.closeModal === 'function') {
                            window.FullPartPracticeEngine.closeModal();
                        } else {
                            fullPartModalEl.remove();
                        }
                    }
                    document.body.classList.remove('in-workstation-mode', 'overflow-hidden');
                    document.body.style.overflow = '';
                } catch (e) {}
            }

            // Tự động đóng menu thanh bên trên mobile khi chuyển tab
            if (typeof window !== 'undefined' && window.innerWidth < 1024 && typeof toggleSidebar === 'function') {
                try { toggleSidebar(false); } catch(e) {}
            }
            // Dọn dẹp toàn bộ âm thanh ngầm (Ghost Audio) khi chuyển tab
            if (typeof window !== 'undefined' && window.AudioManager && typeof window.AudioManager.stopAll === 'function') {
                try { window.AudioManager.stopAll(); } catch(e) {}
            } else if (typeof window !== 'undefined' && window.AudioService && typeof window.AudioService.stop === 'function') {
                try { window.AudioService.stop(); } catch(e) {}
            }
            // Đảm bảo lấy tài khoản người dùng đang hoạt động nếu có phiên lưu trữ
            if (!currentUserAccount) {
                if (typeof window.getCurrentUser === 'function') {
                    currentUserAccount = window.getCurrentUser();
                } else if (window.currentUserAccount) {
                    currentUserAccount = window.currentUserAccount;
                }
            }
            if (!currentUserAccount) {
                try {
                    const saved = localStorage.getItem('cung_dang_session_user');
                    if (saved) currentUserAccount = JSON.parse(saved);
                } catch(e) {}
            }

            // Cho phép khách tự do trải nghiệm học tập, chỉ yêu cầu đăng nhập khi vào quản lý tài khoản cá nhân
            if (!currentUserAccount && tabId === 'tai-khoan') {
                openAuthModal('login');
                showToast('🔒 Vui lòng đăng nhập để xem và quản lý tài khoản!');
                return;
            }

            // Tách bạch hoàn toàn hệ Tiếng Trung HSK 0→9: bấm Nghe/Đọc/Ngữ pháp/Từ vựng/Viết/Thi thử đều mở đúng phòng HSK, không lẫn tiếng Anh
            const activeTrack = (window.PersonalizedRoadmapEngine && typeof window.PersonalizedRoadmapEngine.hasChosenTrack === 'function' && window.PersonalizedRoadmapEngine.hasChosenTrack())
                ? window.PersonalizedRoadmapEngine.getActiveTrack()
                : (document.body?.dataset?.activeTrack || (() => { try { return localStorage.getItem('roadmap_active_track_v1') || ''; } catch (e) { return ''; } })());
            const HSK_PAGE_ROUTES = {
                'nghe': { page: 'nghe', tab: 'exam', subMode: 'dialogue' },
                'nghe-chinh-ta': { page: 'nghe', tab: 'pinyin' },
                'boc-bang-audio': { page: 'nghe', tab: 'exam', subMode: 'dialogue' },
                'tu-vung-phim': { page: 'nghe', tab: 'exam', subMode: 'dialogue' },
                'doc': { page: 'doc', tab: 'exam', subMode: 'reading' },
                'ngu-phap': { page: 'ngu-phap', tab: 'grammar' },
                'tu-vung': { page: 'tu-vung', tab: 'vocab' },
                'tu-dien': { page: 'tu-vung', tab: 'vocab' },
                'noi-viet': { page: 'noi-viet', tab: 'strokes' },
                'thi-thu': { page: 'thi-thu', tab: 'exam', subMode: 'mock' },
                'bay-de-thi': { page: 'bay-de-thi', tab: 'placement' },
                'hoc-tu-vung': { page: 'tu-vung', tab: 'vocab' },
                'vocabulary-study': { page: 'tu-vung', tab: 'vocab' },
                'vocabulary-match': { page: 'tu-vung', tab: 'srs' }
            };
            if (activeTrack === 'hsk' && HSK_PAGE_ROUTES[tabId] && typeof window.renderHskRoomView === 'function') {
                const route = HSK_PAGE_ROUTES[tabId];
                const pageTab = route.page;
                state.currentTab = pageTab;
                if (!skipHash && typeof window !== 'undefined' && window.location) {
                    try {
                        const targetHash = '#' + pageTab;
                        const p = window.location.pathname || '/';
                        if (p !== '/' && !p.startsWith('/index')) window.history.pushState({ tab: pageTab }, '', '/' + targetHash);
                        else if (window.location.hash !== targetHash) window.location.hash = targetHash;
                    } catch (e) {}
                }
                Object.keys(tabConfig).forEach(id => {
                    const sec = document.getElementById(`view-${id}`);
                    if (sec) sec.classList.toggle('hidden', id !== pageTab);
                });
                ['view-grammar-theory', 'view-grammar-practice', 'view-vocabulary-study', 'view-vocabulary-match'].forEach(subId => {
                    const subEl = document.getElementById(subId);
                    if (subEl) subEl.classList.add('hidden');
                });
                if (typeof window.syncMacosDockActive === 'function') window.syncMacosDockActive(pageTab);
                window.scrollTo({ top: 0, behavior: 'auto' });
                const pendingStroke = (pageTab === 'noi-viet' && window._pendingHskStroke) ? window._pendingHskStroke : null;
                if (pendingStroke) window._pendingHskStroke = null;
                window.renderHskRoomView(pageTab, pendingStroke ? Object.assign({}, route, pendingStroke) : route);
                return;
            }

            state.currentTab = tabId;

            // Định tuyến URL Hash để hỗ trợ nút Back/Forward & F5 không văng về trang chủ
            if (!skipHash && typeof window !== 'undefined' && window.location) {
                try {
                    const targetHash = '#' + tabId;
                    const p = window.location.pathname || '/';
                    if (p !== '/' && !p.startsWith('/index')) {
                        window.history.pushState({ tab: tabId }, '', '/' + targetHash);
                    } else if (window.location.hash !== targetHash) {
                        window.location.hash = targetHash;
                    }
                } catch (e) {}
            }

            // Prefetch dữ liệu ngân hàng đề khi chuyển sang tab tương ứng
            if (tabId === 'doc' && window.ToeicReadingWorkstation && typeof window.ToeicReadingWorkstation.ensureReadingDatabase === 'function' && !window.ReadingPracticeDatabase) {
                window.ToeicReadingWorkstation.ensureReadingDatabase(true);
            }
            if (tabId === 'tu-vung' && window.DocumentToolkit && typeof window.DocumentToolkit.ensureVocabBank === 'function') {
                window.DocumentToolkit.ensureVocabBank('all').catch(() => {});
            }
            if ((tabId === 'thi-thu' || tabId === 'dau-truong') && window.DocumentToolkit && typeof window.DocumentToolkit.ensureEts2026Data === 'function') {
                window.DocumentToolkit.ensureEts2026Data().catch(() => {});
            }
            if (tabId === 'noi-viet') {
                if (window.SpeakingWritingWorkstation && typeof window.SpeakingWritingWorkstation.render === 'function') {
                    window.SpeakingWritingWorkstation.render();
                } else if (window.DocumentToolkit && typeof window.DocumentToolkit.ensureSpeakingWriting === 'function') {
                    window.DocumentToolkit.ensureSpeakingWriting().then(ws => {
                        const sec = document.getElementById('view-noi-viet');
                        if (ws && typeof ws.render === 'function' && sec && !sec.classList.contains('hidden')) {
                            ws.render();
                        }
                    }).catch(() => {});
                }
            }

            const allTabs = Object.keys(tabConfig);

            allTabs.forEach(id => {
                const sectionEl = document.getElementById(`view-${id}`);
                const navEl = document.getElementById(`nav-${id}`);
                const mobNavEl = document.getElementById(`mob-nav-${id}`);
                if (sectionEl) {
                    if (id === tabId) {
                        sectionEl.classList.remove('hidden');
                    } else {
                        sectionEl.classList.add('hidden');
                    }
                }
                if (navEl) {
                    navEl.classList.remove(
                        'nav-active-home',
                        'nav-active-roadmap',
                        'nav-active-grammar',
                        'nav-active-vocab',
                        'nav-active-dict',
                        'nav-active-listen',
                        'nav-active-read',
                        'nav-active-mock',
                        'nav-active-traps',
                        'nav-active-dictation',
                        'nav-active-vocab-game',
                        'nav-active-youglish',
                        'nav-active-note'
                    );
                    if (id === tabId) {
                        navEl.classList.add(tabConfig[id].activeClass);
                        navEl.setAttribute('aria-current', 'page');
                    } else {
                        navEl.removeAttribute('aria-current');
                    }
                }
                if (mobNavEl) {
                    if (id === tabId) mobNavEl.setAttribute('aria-current', 'page');
                    else mobNavEl.removeAttribute('aria-current');
                }
            });

            // Đảm bảo ẩn các sub-view Ngữ pháp / Từ vựng khi chuyển hoặc Back về tab chính
            ['view-grammar-theory', 'view-grammar-practice', 'view-vocabulary-study', 'view-vocabulary-match'].forEach(subId => {
                const subEl = document.getElementById(subId);
                if (subEl) subEl.classList.add('hidden');
            });
            if (window.GrammarEngine && typeof window.GrammarEngine.stopCbtTimer === 'function') {
                try { window.GrammarEngine.stopCbtTimer(); } catch (e) {}
            }

            // Đảm bảo highlight đúng nav item khi ở các trang con (như grammar-theory, grammar-practice)
            const targetNavId = (tabConfig[tabId] && tabConfig[tabId].navTarget) ? tabConfig[tabId].navTarget : tabId;
            const activeNavEl = document.getElementById(`nav-${targetNavId}`);
            if (activeNavEl && tabConfig[tabId]) {
                activeNavEl.classList.add(tabConfig[tabId].activeClass);
                activeNavEl.setAttribute('aria-current', 'page');
            }

            const TAB_REQUIRED_BUNDLES = {
                'ngu-phap': ['grammar'],
                'grammar-theory': ['grammar'],
                'grammar-practice': ['grammar'],
                'tu-vung': ['vocab-dict'],
                'vocabulary-study': ['vocab-dict'],
                'vocabulary-match': ['vocab-dict'],
                'tu-dien': ['vocab-dict'],
                'hoc-tu-vung': ['vocab-dict', 'listening-roadmap'],
                'lo-trinh': ['listening-roadmap'],
                'nghe': ['listening-roadmap'],
                'doc': ['listening-roadmap'],
                'thi-thu': ['listening-roadmap'],
                'bay-de-thi': ['listening-roadmap'],
                'nghe-chinh-ta': ['listening-roadmap'],
                'luyen-nghe-chinh-ta': ['listening-roadmap'],
                'dau-truong': ['listening-roadmap'],
                'take-note': ['listening-roadmap'],
                'tu-vung-phim': ['listening-roadmap']
            };

            function runTabInitializers(activeTabId) {
                if (activeTabId === 'grammar-theory' && window.GrammarEngine) {
                    GrammarEngine.showTheoryView(false);
                }
                if (activeTabId === 'grammar-practice' && window.GrammarEngine) {
                    GrammarEngine.showPracticeView(false);
                }
                if (activeTabId === 'vocabulary-study' && window.VocabularyEngine) {
                    VocabularyEngine.showStudyView(VocabularyEngine.currentTopicSlug || 'contracts', 0, false);
                }
                if (activeTabId === 'vocabulary-match' && window.VocabularyEngine) {
                    VocabularyEngine.showMatchView(false);
                }
                if (activeTabId === 'hom-nay') {
                    if (typeof window.updateDashboardStudioHero === 'function') window.updateDashboardStudioHero();
                    if (window.DailyTaskManager && typeof window.DailyTaskManager.render === 'function') window.DailyTaskManager.render();
                }
                if (activeTabId === 'tu-vung') {
                    const vSearch = document.getElementById('vocabSearchInput');
                    if (vSearch && vSearch.value && vSearch.dataset.userTyped !== '1') vSearch.value = '';
                    if (window.VocabInstantStudio && typeof window.VocabInstantStudio.init === 'function') window.VocabInstantStudio.init();
                    if (typeof renderAllVocabGroups === 'function') renderAllVocabGroups();
                    if (typeof renderLearnedVocabList === 'function') renderLearnedVocabList();
                    if (typeof renderSavedVocabList === 'function') renderSavedVocabList();
                }
                if (activeTabId === 'ngu-phap') {
                    const gSearch = document.getElementById('grammarSearchInput');
                    if (gSearch && gSearch.value && gSearch.dataset.userTyped !== '1') gSearch.value = '';
                    if (typeof renderAllGrammarGroups === 'function') renderAllGrammarGroups();
                }
                if (activeTabId === 'lo-trinh' && window.PersonalizedRoadmapEngine) {
                    PersonalizedRoadmapEngine.renderRoadmapView();
                }
                if (activeTabId === 'bay-de-thi' && window.TOEICTrapsEngine) {
                    TOEICTrapsEngine.init();
                    if (window._pendingTrapSlug && typeof TOEICTrapsEngine.selectTrap === 'function') {
                        TOEICTrapsEngine.selectTrap(window._pendingTrapSlug);
                        window._pendingTrapSlug = '';
                    }
                }
                if (activeTabId === 'thi-thu') {
                    if (typeof updateMockTestBannerStats === 'function') updateMockTestBannerStats();
                    if (window.PersonalizedRoadmapEngine && typeof window.PersonalizedRoadmapEngine.renderMockArena50Tests === 'function') {
                        PersonalizedRoadmapEngine.renderMockArena50Tests();
                    }
                }
                if (activeTabId === 'hoc-tu-vung') {
                    if (window.VocabGameWorkstation) {
                        window.VocabGameWorkstation.renderInto('view-hoc-tu-vung');
                    } else if (window.DocumentToolkit && typeof window.DocumentToolkit.ensureVocabGame === 'function') {
                        window.DocumentToolkit.ensureVocabGame().then(vg => {
                            const sec = document.getElementById('view-hoc-tu-vung');
                            if (vg && sec && !sec.classList.contains('hidden')) vg.renderInto('view-hoc-tu-vung');
                        }).catch(() => {});
                    }
                }
                if (activeTabId === 'pvp-arena') {
                    if (window.PvPArenaClient && typeof window.PvPArenaClient.renderInto === 'function') {
                        window.PvPArenaClient.renderInto('pvpArenaInlineContainer');
                    } else if (window.DocumentToolkit && typeof window.DocumentToolkit.ensurePvpArena === 'function') {
                        window.DocumentToolkit.ensurePvpArena().then(pvp => {
                            const sec = document.getElementById('view-pvp-arena');
                            if (pvp && typeof pvp.renderInto === 'function' && sec && !sec.classList.contains('hidden')) {
                                pvp.renderInto('pvpArenaInlineContainer');
                            }
                        }).catch(() => {});
                    }
                }
                if (activeTabId === 'nghe') {
                    if (window.ListeningDashboard) ListeningDashboard.renderStats();
                    if (typeof window.ensureHostPartialLoaded === 'function') {
                        Promise.resolve(window.ensureHostPartialLoaded('lazyWorkstationsHost', '/partials/workstation-listening.html?v=20261202_g27', 'toeicListeningWorkstation')).catch(() => {});
                    }
                }
                if (activeTabId === 'doc') {
                    if (typeof window.ensureHostPartialLoaded === 'function') {
                        Promise.resolve(window.ensureHostPartialLoaded('lazyWorkstationsHost', '/partials/workstation-reading.html?v=20261202_g27', 'toeicReadingWorkstation')).catch(() => {});
                    }
                }
                if (activeTabId === 'tu-vung-phim') {
                    if (typeof renderYouGlishScene === 'function') renderYouGlishScene();
                }
                if (activeTabId === 'boc-bang-audio') {
                    if (window.ToeicBocBangStation && window.ToeicBocBangStation.instance) {
                        window.ToeicBocBangStation.instance.renderInto('view-boc-bang-audio');
                    } else if (window.DocumentToolkit && typeof window.DocumentToolkit.ensureBocBang === 'function') {
                        window.DocumentToolkit.ensureBocBang().then(Station => {
                            const sec = document.getElementById('view-boc-bang-audio');
                            if (Station && Station.instance && sec && !sec.classList.contains('hidden')) {
                                Station.instance.renderInto('view-boc-bang-audio');
                            }
                        }).catch(() => {});
                    }
                }
                if (activeTabId === 'nghe-chinh-ta' || activeTabId === 'luyen-nghe-chinh-ta') {
                    if (window._currentDictationSubMode === 'youtube') {
                        window.switchDictationSubMode('youtube');
                    } else {
                        window.switchDictationSubMode('toeic');
                    }
                }
                if (activeTabId === 'take-note' || activeTabId === 'so-take-note') {
                    if (typeof initTakeNotes === 'function' && !window._takeNotesInitialized) {
                        window._takeNotesInitialized = true;
                        initTakeNotes();
                    }
                    if (typeof setupTakeNotePasteListener === 'function') setupTakeNotePasteListener();
                    if (typeof renderTakeNoteSidebarList === 'function') renderTakeNoteSidebarList();
                    if (typeof loadActiveTakeNoteIntoEditor === 'function') loadActiveTakeNoteIntoEditor();
                    if (window.TakeNoteHybridEditor) {
                        window.TakeNoteHybridEditor.init();
                        window.TakeNoteHybridEditor.updateBreadcrumbs();
                    }
                }
                if (activeTabId === 'tu-dien') {
                    if (typeof initDictionaryView === 'function') initDictionaryView();
                    const dictContainer = document.getElementById('dictResultContainer');
                    if (typeof renderDictionaryResult === 'function' && (!dictContainer || !dictContainer.children.length)) {
                        renderDictionaryResult('economic');
                    }
                }
                if (activeTabId === 'cai-dat') {
                    if (typeof initBocBangSettingsGlobalUI === 'function') initBocBangSettingsGlobalUI();
                }
                if (activeTabId === 'tai-khoan') {
                    if (typeof applyCurrentAccountToUI === 'function') applyCurrentAccountToUI();
                    if (window.RankAvatarFrames) window.RankAvatarFrames.renderShowcaseInProfile();
                    if (window.StreakReminderEngine) {
                        const c = document.getElementById('streakReminderContainer');
                        if (c) window.StreakReminderEngine.renderSettingsCard(c);
                    }
                }
            }

            // Trigger initialization for views on demand (loading lazy HTML partial + required lazy JS bundles in parallel)
            const targetSection = document.getElementById(`view-${tabId}`);
            const pendingTasks = [];
            if (targetSection && targetSection.dataset && targetSection.dataset.partial && targetSection.dataset.partialLoaded !== '1' && typeof window.ensureViewPartialLoaded === 'function') {
                targetSection.innerHTML = '<div class="py-12 text-center text-sm text-slate-400">Đang tải...</div>';
                const p = window.ensureViewPartialLoaded(targetSection);
                if (p && typeof p.then === 'function') pendingTasks.push(p);
            }
            const reqBundles = TAB_REQUIRED_BUNDLES[tabId] || [];
            if (reqBundles.length && window.DocumentToolkit && typeof window.DocumentToolkit.ensureBundle === 'function') {
                reqBundles.forEach(bName => {
                    const p = window.DocumentToolkit.ensureBundle(bName);
                    if (p && typeof p.then === 'function') pendingTasks.push(p);
                });
            }

            if (pendingTasks.length) {
                Promise.all(pendingTasks).then(() => {
                    if (state.currentTab === tabId) runTabInitializers(tabId);
                }).catch(() => {});
            } else {
                runTabInitializers(tabId);
            }

            // Đồng bộ trạng thái sáng đèn trên Thanh điều hướng đáy Điện thoại (Mobile Bottom Nav 2.0 Thumb Zone)
            document.querySelectorAll('.mob-nav-item').forEach(btn => {
                btn.className = 'mob-nav-item flex-1 flex flex-col items-center justify-center py-1 rounded-xl text-slate-500 dark:text-slate-400 font-medium transition active:scale-90';
            });
            let targetMobId = 'mob-nav-hom-nay';
            if (tabId === 'hom-nay') targetMobId = 'mob-nav-hom-nay';
            else if (tabId === 'lo-trinh') targetMobId = 'mob-nav-lo-trinh';
            else if (tabId === 'tu-vung' || tabId === 'hoc-tu-vung' || tabId === 'vocabulary-study' || tabId === 'vocabulary-match' || tabId === 'tu-dien') targetMobId = 'mob-nav-tu-vung';
            else if (tabId === 'tai-khoan' || tabId === 'cai-dat') targetMobId = 'mob-nav-tai-khoan';

            const activeMobBtn = document.getElementById(targetMobId);
            if (activeMobBtn) {
                activeMobBtn.className = 'mob-nav-item flex-1 flex flex-col items-center justify-center py-1 rounded-xl text-blue-600 dark:text-blue-400 bg-blue-50/80 dark:bg-slate-800 font-bold transition active:scale-90';
            }

            // Đồng bộ trạng thái chấm Active trên macOS Floating Dock
            if (typeof window.syncMacosDockActive === 'function') {
                window.syncMacosDockActive(tabId);
            }

            // Update sidebar companion card text & Image 4 cat mascot pose
            const cfg = tabConfig[tabId];
            if (cfg) {
                const mascotTextEl = document.getElementById('sidebarMascotText');
                const feedbackBtnTextEl = document.getElementById('sidebarFeedbackBtnText');
                const owlContainerEl = document.getElementById('sidebarOwlContainer');
                if (mascotTextEl) mascotTextEl.textContent = cfg.mascotText;
                if (feedbackBtnTextEl) feedbackBtnTextEl.textContent = cfg.feedbackText;
                if (owlContainerEl) owlContainerEl.innerHTML = getOwlSVG(cfg.owlVariant);
            }

            // Tự động điều khiển hiển thị Sảnh 1 vs Sảnh 2 và Thanh học tập
            updateSanhAndSidebarVisibility();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        window.switchTab = switchTab;

        // BỘ ĐIỀU HƯỚNG SUB-MODE CHO TRẠM LUYỆN NGHE CHÉP CHÍNH TẢ (TOEIC VS YOUTUBE VOCATYPE)
        window._currentDictationSubMode = 'toeic';
        window.switchDictationSubMode = function(mode = 'toeic') {
            window._currentDictationSubMode = mode;
            const btnToeic = document.getElementById('btnTabDictationToeic');
            const btnYt = document.getElementById('btnTabDictationYoutube');
            const viewToeic = document.getElementById('subViewDictationToeic');
            const viewYt = document.getElementById('subViewDictationYoutube');

            if (mode === 'youtube') {
                if (btnToeic) {
                    btnToeic.className = 'flex-1 py-2 px-3 rounded-xl font-extrabold text-xs transition flex items-center justify-center gap-2 text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-700 cursor-pointer';
                }
                if (btnYt) {
                    btnYt.className = 'flex-1 py-2 px-3 rounded-xl font-extrabold text-xs transition flex items-center justify-center gap-2 bg-gradient-to-r from-red-600 to-indigo-600 text-white shadow-xs cursor-pointer';
                }
                if (viewToeic) viewToeic.classList.add('hidden');
                if (viewYt) viewYt.classList.remove('hidden');

                if (window.YouTubeDictationWorkstation) {
                    window.YouTubeDictationWorkstation.renderInto('youtubeDictationContainer');
                } else if (window.DocumentToolkit && typeof window.DocumentToolkit.ensureYouTubeDictation === 'function') {
                    window.DocumentToolkit.ensureYouTubeDictation().then(yt => {
                        if (yt && window._currentDictationSubMode === 'youtube') {
                            yt.renderInto('youtubeDictationContainer');
                        }
                    }).catch(() => {});
                }
            } else {
                if (btnToeic) {
                    btnToeic.className = 'flex-1 py-2 px-3 rounded-xl font-extrabold text-xs transition flex items-center justify-center gap-2 bg-indigo-600 text-white shadow-xs cursor-pointer';
                }
                if (btnYt) {
                    btnYt.className = 'flex-1 py-2 px-3 rounded-xl font-extrabold text-xs transition flex items-center justify-center gap-2 text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-700 cursor-pointer';
                }
                if (viewToeic) viewToeic.classList.remove('hidden');
                if (viewYt) viewYt.classList.add('hidden');

                if (window.DailyDictationWorkstation) {
                    window.DailyDictationWorkstation.renderInto('dailyDictationContainer');
                } else if (window.DocumentToolkit && typeof window.DocumentToolkit.ensureDailyDictation === 'function') {
                    window.DocumentToolkit.ensureDailyDictation().then(dd => {
                        if (dd && window._currentDictationSubMode !== 'youtube') {
                            dd.renderInto('dailyDictationContainer');
                        } else if (window.InternalDictationWorkstation && window._currentDictationSubMode !== 'youtube') {
                            window.InternalDictationWorkstation.renderInto('dailyDictationContainer');
                        }
                    }).catch(() => {
                        if (window.InternalDictationWorkstation && window._currentDictationSubMode !== 'youtube') {
                            window.InternalDictationWorkstation.renderInto('dailyDictationContainer');
                        }
                    });
                } else if (window.InternalDictationWorkstation) {
                    window.InternalDictationWorkstation.renderInto('dailyDictationContainer');
                }
            }
        };

        if (typeof window.openExistingPdfInStudio !== 'function') {
            const lazyOpenPdfShim = async function(fileId, fileName, blockId) {
                if (window.DocumentToolkit && typeof window.DocumentToolkit.ensurePdfStudio === 'function') {
                    await window.DocumentToolkit.ensurePdfStudio();
                }
                if (typeof window.openExistingPdfInStudio === 'function' && window.openExistingPdfInStudio !== lazyOpenPdfShim) {
                    return window.openExistingPdfInStudio(fileId, fileName, blockId);
                }
            };
            window.openExistingPdfInStudio = lazyOpenPdfShim;
        }

        window.openYouTubeDictationSong = function(songId = 'heather-conan-gray') {
            switchTab('nghe-chinh-ta');
            window.switchDictationSubMode('youtube');
            if (window.YouTubeDictationWorkstation) {
                window.YouTubeDictationWorkstation.startSong(songId);
            } else if (window.DocumentToolkit && typeof window.DocumentToolkit.ensureYouTubeDictation === 'function') {
                window.DocumentToolkit.ensureYouTubeDictation().then(yt => {
                    if (yt) yt.startSong(songId);
                }).catch(() => {});
            }
        };

        // =========================================================================
        // PHÂN BIỆT 2 SẢNH VÀ ĐIỀU KHIỂN THANH HỌC TẬP (SIDEBAR)
        // Sảnh 1 (Trước đăng nhập): Thanh trên cùng hiện nút "Đăng nhập" thay avatar
        // Sảnh 2 (Khi đăng nhập): Hiện avatar và menu tài khoản thành viên
        // =========================================================================
        function updateSanhAndSidebarVisibility(forceIsMember) {
            const isMember = (typeof forceIsMember === 'boolean') ? forceIsMember : !!currentUserAccount;
            const sanhMember = document.getElementById('sanh-member');
            const sidebar = document.getElementById('sidebarContainer');
            const mobileBottomNav = document.getElementById('mobileBottomNav');
            const mobileTopAvatar = document.getElementById('mobileTopAvatar');
            const mobileUnauthBtn = document.getElementById('mobileUnauthLoginBtn');
            const sanhGuestLoginBtn = document.getElementById('sanhGuestLoginBtn');
            const sanhDropdownWrapper = document.getElementById('sanhMemberDropdownWrapper');

            if (sanhMember) sanhMember.classList.remove('hidden');
            if (sidebar) {
                sidebar.classList.remove('hidden');
                sidebar.style.display = '';
                if (window.innerWidth >= 1024) {
                    if (!sidebarOpen) {
                        sidebar.classList.add('sb-collapsed');
                    } else {
                        sidebar.classList.remove('sb-collapsed');
                    }
                }
            }
            if (mobileBottomNav) mobileBottomNav.classList.remove('hidden');

            if (isMember) {
                if (mobileTopAvatar) mobileTopAvatar.classList.remove('hidden');
                if (mobileUnauthBtn) mobileUnauthBtn.classList.add('hidden');
                if (sanhGuestLoginBtn) {
                    sanhGuestLoginBtn.classList.add('hidden');
                    sanhGuestLoginBtn.classList.remove('inline-flex');
                }
                if (sanhDropdownWrapper) sanhDropdownWrapper.classList.remove('hidden');
            } else {
                if (mobileTopAvatar) mobileTopAvatar.classList.add('hidden');
                if (mobileUnauthBtn) mobileUnauthBtn.classList.remove('hidden');
                if (sanhGuestLoginBtn) {
                    sanhGuestLoginBtn.classList.remove('hidden');
                    sanhGuestLoginBtn.classList.add('inline-flex');
                }
                if (sanhDropdownWrapper) sanhDropdownWrapper.classList.add('hidden');
            }

            const sanhLogoutBtn = document.getElementById('sanhMemberLogoutBtn');
            if (sanhLogoutBtn) sanhLogoutBtn.classList.toggle('hidden', !isMember);

            const mobLogoutBtn = document.getElementById('mobileLogoutBtn');
            const mobLoginBtn = document.getElementById('mobileLoginBtn');
            if (mobLogoutBtn) mobLogoutBtn.classList.toggle('hidden', !isMember);
            if (mobLoginBtn) mobLoginBtn.classList.toggle('hidden', isMember);

            if (window.VnPortfolio3D) {
                const curHash = (window.location.hash || '').replace('#', '');
                if (isMember) {
                    if (window.VnPortfolio3D.isOpen() && (window.VnPortfolio3D.getMode() === 'gate' || curHash !== 'portfolio-3d')) {
                        window.VnPortfolio3D.close();
                    }
                    if (typeof window.updateDashboardStudioHero === 'function') window.updateDashboardStudioHero();
                    if (window.DailyTaskManager && typeof window.DailyTaskManager.render === 'function') window.DailyTaskManager.render();
                } else if (forceIsMember === false) {
                    let hasSavedSession = false;
                    let guestDismissed = false;
                    try {
                        hasSavedSession = !!localStorage.getItem('cung_dang_session_user');
                        guestDismissed = sessionStorage.getItem('vn3d_guest_trial_dismissed') === '1';
                    } catch (e) {}
                    const isDirectLearningHash = curHash && curHash !== 'portfolio-3d' && curHash !== 'hom-nay';
                    if (!hasSavedSession && !guestDismissed && !isDirectLearningHash) {
                        window.requestAnimationFrame(() => {
                            if (window.VnPortfolio3D) window.VnPortfolio3D.open({ mode: 'gate' });
                        });
                    }
                }
            }
        }
        window.updateSanhAndSidebarVisibility = updateSanhAndSidebarVisibility;

        function loginAsDemoAccount() {
            openAuthModal('login');
        }
        window.loginAsDemoAccount = loginAsDemoAccount;

        // =========================================================================
        // THANH ĐIỀU HƯỚNG BÊN TRÁI (SIDEBAR TOGGLE & STATE MANAGEMENT)
        // =========================================================================
        let sidebarOpen = true;

        function applySidebarState(animate = true) {
            const aside = document.getElementById('sidebarContainer');
            const main = document.querySelector('main');
            const reopenBtn = document.getElementById('sidebarReopenBtn');
            const collapseBtn = document.getElementById('sidebarCollapseBtn');
            const backdrop = document.getElementById('mobileDrawerBackdrop');
            if (!aside) return;

            const isDesktop = window.innerWidth >= 1024;

            if (isDesktop) {
                // Đảm bảo không khóa cuộn hay giữ backdrop trên Desktop
                if (backdrop) backdrop.classList.add('hidden');
                document.body.classList.remove('overflow-hidden');

                if (sidebarOpen) {
                    aside.classList.remove('sb-collapsed');
                    aside.removeAttribute('inert');
                    if (main) main.classList.remove('sb-main-collapsed');
                    if (reopenBtn) {
                        reopenBtn.classList.add('hidden');
                        reopenBtn.style.display = 'none';
                    }
                    if (collapseBtn) {
                        collapseBtn.style.display = 'flex';
                        collapseBtn.setAttribute('aria-expanded', 'true');
                        collapseBtn.setAttribute('aria-label', 'Thu gọn thanh bên');
                    }
                } else {
                    aside.classList.add('sb-collapsed');
                    aside.setAttribute('inert', '');
                    if (main) main.classList.add('sb-main-collapsed');
                    if (reopenBtn) {
                        reopenBtn.classList.remove('hidden');
                        reopenBtn.style.display = 'flex';
                        reopenBtn.setAttribute('aria-expanded', 'false');
                        reopenBtn.setAttribute('aria-label', 'Mở thanh bên');
                    }
                    if (collapseBtn) {
                        collapseBtn.style.display = 'none';
                        collapseBtn.setAttribute('aria-expanded', 'false');
                        collapseBtn.setAttribute('aria-label', 'Thu gọn thanh bên');
                    }
                }

                // Phát sự kiện resize sau chuyển động (220ms) để biểu đồ/lưới tính lại kích thước
                if (animate) {
                    setTimeout(() => {
                        window.dispatchEvent(new Event('resize'));
                    }, 230);
                } else {
                    window.dispatchEvent(new Event('resize'));
                }
            } else {
                // Di động & Máy tính bảng (< 1024px)
                if (main) main.classList.remove('sb-main-collapsed');
                aside.classList.remove('sb-collapsed');

                if (sidebarOpen) {
                    aside.classList.remove('-translate-x-full');
                    aside.removeAttribute('inert');
                    if (backdrop) backdrop.classList.remove('hidden');
                    document.body.classList.add('overflow-hidden'); // Khóa cuộn nền CHỈ khi ngăn kéo đang mở
                    if (reopenBtn) {
                        reopenBtn.classList.add('hidden');
                        reopenBtn.style.display = 'none';
                    }
                    const floatingDock = document.getElementById('soiMayFloatingDock');
                    if (floatingDock) floatingDock.classList.add('hidden');
                    if (collapseBtn) collapseBtn.setAttribute('aria-expanded', 'true');
                } else {
                    aside.classList.add('-translate-x-full');
                    aside.setAttribute('inert', '');
                    if (backdrop) backdrop.classList.add('hidden');
                    document.body.classList.remove('overflow-hidden'); // Mở khóa cuộn nền khi đóng
                    if (reopenBtn) {
                        reopenBtn.classList.add('hidden');
                        reopenBtn.style.display = 'none';
                    }
                    const floatingDock = document.getElementById('soiMayFloatingDock');
                    if (floatingDock) floatingDock.classList.remove('hidden');
                    if (collapseBtn) collapseBtn.setAttribute('aria-expanded', 'false');
                }
            }
        }

        function toggleSidebar(forceState) {
            if (typeof forceState === 'boolean') {
                sidebarOpen = forceState;
            } else {
                sidebarOpen = !sidebarOpen;
            }

            const isDesktop = window.innerWidth >= 1024;
            if (isDesktop) {
                try {
                    localStorage.setItem('ui:sidebar', sidebarOpen ? 'open' : 'closed');
                } catch (e) {}
            }

            applySidebarState(true);
        }

        // Tương thích ngược với các lệnh gọi cũ
        function toggleSidebarCollapse() {
            toggleSidebar();
        }
        function toggleMobileSidebar(forceClose = false) {
            if (forceClose) {
                toggleSidebar(false);
            } else {
                toggleSidebar(!sidebarOpen);
            }
        }

        window.toggleSidebar = toggleSidebar;
        window.toggleSidebarCollapse = toggleSidebarCollapse;
        window.toggleMobileSidebar = toggleMobileSidebar;

        // Khởi tạo trạng thái thanh bên khi tải trang
        function initSidebarState() {
            try {
                const isDesktop = window.innerWidth >= 1024;
                if (isDesktop) {
                    // Dọn dẹp một lần giá trị 'closed' cũ bị lưu nhầm bởi bug tự động đóng
                    if (!localStorage.getItem('ui:sidebar_manual_v2')) {
                        localStorage.removeItem('ui:sidebar');
                        localStorage.setItem('ui:sidebar_manual_v2', 'true');
                    }
                    const saved = localStorage.getItem('ui:sidebar');
                    if (saved === 'closed') {
                        sidebarOpen = false;
                    } else {
                        sidebarOpen = true; // Mặc định luôn mở cố định trên desktop
                    }
                } else {
                    sidebarOpen = false; // Mặc định thu gọn trên điện thoại
                }
            } catch (e) {
                sidebarOpen = true;
            }
            document.documentElement.classList.remove('sb-preload-collapsed');
            applySidebarState(false);
        }

        // Lắng nghe phím Esc để đóng ngăn kéo trên điện thoại
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' || e.key === 'Esc') {
                if (window.innerWidth < 1024 && sidebarOpen) {
                    toggleSidebar(false);
                }
            }
        });

        // Tự động điều chỉnh khi thay đổi kích thước cửa sổ qua ngưỡng breakpoint
        let lastSidebarWasDesktop = window.innerWidth >= 1024;
        window.addEventListener('resize', function() {
            const isDesktop = window.innerWidth >= 1024;
            if (isDesktop !== lastSidebarWasDesktop) {
                lastSidebarWasDesktop = isDesktop;
                initSidebarState();
            }
        // [BUG-028] Đóng ngăn kéo sidebar trên mobile khi bấm ra ngoài khoảng trống (Backdrop click)
        document.addEventListener('click', function(e) {
            if (window.innerWidth < 1024 && sidebarOpen) {
                const sidebar = document.getElementById('mainSidebar') || document.querySelector('aside');
                const toggleBtns = document.querySelectorAll('[onclick*="toggleSidebar"], [onclick*="toggleMobileSidebar"]');
                const isClickInsideSidebar = sidebar && sidebar.contains(e.target);
                let isClickOnToggle = false;
                toggleBtns.forEach(btn => { if (btn && btn.contains(e.target)) isClickOnToggle = true; });
                if (!isClickInsideSidebar && !isClickOnToggle) {
                    toggleSidebar(false);
                }
            }
        });

        });

        // Dark / Light Theme Toggle
        function toggleDarkMode() {
            const htmlEl = document.documentElement;
            const willBeDark = !htmlEl.classList.contains('dark');
            if (willBeDark) {
                htmlEl.classList.remove('light', 'editorial');
                htmlEl.classList.add('dark');
            } else {
                htmlEl.classList.remove('dark');
                htmlEl.classList.add('light');
                try {
                    if (localStorage.getItem('study_editorial_theme') === 'true') {
                        htmlEl.classList.add('editorial');
                    }
                } catch (e) {}
            }
            const isDark = htmlEl.classList.contains('dark');
            try {
                localStorage.setItem('study_studio_theme', isDark ? 'dark' : 'light');
            } catch (e) {}

            const icon = document.getElementById('themeIcon');
            if (icon) {
                if (isDark) {
                    icon.className = 'fa-solid fa-moon text-[15px] text-amber-300';
                } else {
                    icon.className = 'fa-regular fa-sun text-[15px]';
                }
            }
            showToast(isDark ? 'Đã chuyển sang giao diện Tối 🌙' : 'Đã chuyển sang giao diện Sáng ☀️');
        }

        // Toast Helper
        let toastTimeout;
        function showToast(msg) {
            const box = document.getElementById('toastBox');
            document.getElementById('toastText').textContent = msg;
            box.classList.remove('opacity-0', 'translate-y-3');
            clearTimeout(toastTimeout);
            toastTimeout = setTimeout(() => {
                box.classList.add('opacity-0', 'translate-y-3');
            }, 3000);
        }

        // =========================================================================
        // 1. NGỮ PHÁP (8 CHUYÊN ĐỀ LỚN · 49 BÀI · SỔ TAY CÁ NHÂN)
        // =========================================================================
        var savedGrammarNotes = window.savedGrammarNotes = Array.isArray(window.savedGrammarNotes) ? window.savedGrammarNotes : [];
        let currentGrammarExamFilter = 'ALL';
        let currentGrammarSort = 'default';

        // Master Grammar Groups mapping
        const grammarIconMap = {
            'present-tenses': 'fa-book-open',
            'past-tenses': 'fa-clock',
            'future-tenses': 'fa-calendar-check',
            'perfect-tenses': 'fa-circle-check',
            'sequence-of-tenses': 'fa-arrows-left-right',
            'nouns-and-noun-phrases': 'fa-font',
            'pronouns-reflexive-possessive': 'fa-user-tag',
            'adjectives-ing-ed': 'fa-wand-magic-sparkles',
            'adverbs-and-positions': 'fa-bolt',
            'articles-and-quantifiers': 'fa-layer-group',
            'passive-voice': 'fa-shield-halved',
            'subject-verb-agreement': 'fa-scale-balanced',
            'to-infinitive-and-bare-v': 'fa-code-commit',
            'gerunds-v-ing': 'fa-repeat',
            'modal-verbs': 'fa-key',
            'prepositions-time-place': 'fa-location-dot',
            'advanced-toeic-prepositions': 'fa-compass',
            'coordinating-correlative-conjunctions': 'fa-link',
            'subordinating-conjunctions': 'fa-code-branch',
            'relative-clauses': 'fa-diagram-project',
            'reduced-relative-clauses': 'fa-compress',
            'noun-clauses': 'fa-cube',
            'adverbial-clauses': 'fa-sliders',
            'comparisons-equal-higher-superlative': 'fa-chart-simple',
            'double-comparisons-and-multiples': 'fa-angles-up',
            'conditional-sentences': 'fa-shuffle',
            'conditional-inversion': 'fa-rotate',
            'subjunctive-mood': 'fa-star',
            'causative-structures': 'fa-wrench',
            'inversion-and-parallelism': 'fa-bars-staggered',
            'cleft-sentences': 'fa-highlighter',
            'negative-inversion': 'fa-arrow-down-up-across-line',
            'concession-purpose-clauses': 'fa-handshake-simple',
            'reported-speech-variants': 'fa-comments',
            'linking-verbs': 'fa-bridge'
        };

        function getGrammarGroupsData() {
            if (typeof window.grammarGroupsMaster !== 'undefined' && window.grammarGroupsMaster.length > 0) {
                return window.grammarGroupsMaster;
            }
            return [];
        }

        window.grammarExpandAll = false;
        window.toggleAllGrammarGroups = function() {
            window.grammarExpandAll = !window.grammarExpandAll;
            const btn = document.getElementById('btnToggleAllGrammarGroups');
            if (btn) btn.textContent = window.grammarExpandAll ? 'Thu gọn bớt' : 'Mở tất cả 8 chuyên đề';
            renderAllGrammarGroups();
        };

        function _getTopicGrammarStats(slug, currentUId, fallbackTotal = 0) {
            const liveTotalQ = (window.GrammarEngine && typeof window.GrammarEngine.getTopicQuestionCount === 'function')
                ? window.GrammarEngine.getTopicQuestionCount(slug)
                : 0;
            const totalQ = liveTotalQ > 0 ? liveTotalQ : (fallbackTotal || 0);
            let answeredCount = 0;
            let correctCount = 0;
            let wrongCount = 0;
            try {
                const progressRaw = localStorage.getItem(`grammar_progress_${currentUId}_${slug}`);
                if (progressRaw) {
                    const p = JSON.parse(progressRaw);
                    if (p && p.questionStatusMap) {
                        const vals = Object.values(p.questionStatusMap);
                        answeredCount = vals.length;
                        correctCount = vals.filter(v => v === 'correct').length;
                        wrongCount = vals.filter(v => v !== 'correct').length;
                    }
                }
            } catch (e) {}
            const accuracyPct = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 100;
            const pct = totalQ > 0 ? Math.min(100, Math.round((correctCount / totalQ) * 100)) : 0;
            const isWeak = answeredCount > 0 && (wrongCount > 0 || accuracyPct < 75);
            const weakPriority = isWeak ? 0 : (answeredCount === 0 ? 1 : 2);
            return { totalQ, answeredCount, correctCount, wrongCount, accuracyPct, pct, isWeak, weakPriority };
        }

        function renderAllGrammarGroups() {
            const container = document.getElementById('grammarAllGroupsContainer');
            if (!container) return;
            const searchQ = (document.getElementById('grammarSearchInput')?.value || '').toLowerCase().trim();
            const selectedGroup = document.getElementById('grammarGroupSelect')?.value || 'ALL';
            const groups = getGrammarGroupsData();
            const currentUId = (window.ScopedStorage && typeof window.ScopedStorage.resolveUid === 'function')
                ? window.ScopedStorage.resolveUid()
                : ((window.currentUserAccount && window.currentUserAccount.id) ? String(window.currentUserAccount.id).replace(/[^a-zA-Z0-9_-]/g, '_') : 'guest');

            const chapterThemes = [
                { color: '#2B6770', dark: '#1D474E', motif: 'lotus' },
                { color: '#3B7A75', dark: '#275450', motif: 'brocade' },
                { color: '#2F6373', dark: '#1F4450', motif: 'cloud' },
                { color: '#2A6B62', dark: '#1C4A44', motif: 'chrys' },
                { color: '#255975', dark: '#193D51', motif: 'lotus' },
                { color: '#2E6E6B', dark: '#1E4C49', motif: 'brocade' },
                { color: '#21535F', dark: '#163A43', motif: 'cloud' },
                { color: '#274A66', dark: '#1A3348', motif: 'chrys' },
            ];

            let globalWeakCount = 0;
            let globalQuestionTotal = 0;
            groups.forEach(group => {
                (group.topics || []).forEach(t => {
                    const st = _getTopicGrammarStats(t.slug, currentUId, t.totalQuestions);
                    globalQuestionTotal += st.totalQ;
                    if (st.isWeak) globalWeakCount++;
                });
            });

            const renderedGroups = [];
            groups.forEach((group, gIdx) => {
                const groupIdMatches = selectedGroup === 'ALL' || group.id === selectedGroup || 
                    (selectedGroup === 'tenses' && group.id === 'verb-tenses') ||
                    (selectedGroup === 'pos' && group.id === 'parts-of-speech') ||
                    (selectedGroup === 'verbs' && group.id === 'verb-forms-and-passive') ||
                    (selectedGroup === 'prep' && group.id === 'prepositions-and-conjunctions') ||
                    (selectedGroup === 'comp' && group.id === 'comparisons-and-conditionals') ||
                    (selectedGroup === 'special' && group.id === 'special-structures');

                if (!groupIdMatches) return;

                const filteredEntries = (group.topics || [])
                    .filter(t => {
                        const titleText = (t.name || t.title || '').toLowerCase();
                        const groupTitleText = group.title.toLowerCase();
                        const matchSearch = !searchQ || titleText.includes(searchQ) || groupTitleText.includes(searchQ);
                        const topicTags = Array.isArray(t.tags) ? t.tags.join(' ') : (t.tag || '');
                        const matchExam = currentGrammarExamFilter === 'ALL' || topicTags.includes(currentGrammarExamFilter);
                        return matchSearch && matchExam;
                    })
                    .map((t, origIdx) => ({ t, origIdx, stats: _getTopicGrammarStats(t.slug, currentUId, t.totalQuestions) }));

                if (filteredEntries.length === 0) return;

                if (currentGrammarSort === 'weak') {
                    filteredEntries.sort((a, b) =>
                        (a.stats.weakPriority - b.stats.weakPriority) ||
                        (b.stats.wrongCount - a.stats.wrongCount) ||
                        (a.stats.accuracyPct - b.stats.accuracyPct) ||
                        (a.origIdx - b.origIdx)
                    );
                }

                const weakInGroup = filteredEntries.filter(e => e.stats.isWeak).length;
                renderedGroups.push({ group, gIdx, filteredEntries, weakInGroup });
            });

            if (currentGrammarSort === 'weak') {
                renderedGroups.sort((a, b) =>
                    ((b.weakInGroup > 0 ? 1 : 0) - (a.weakInGroup > 0 ? 1 : 0)) ||
                    (b.weakInGroup - a.weakInGroup) ||
                    (a.gIdx - b.gIdx)
                );
            }

            let html = '';
            renderedGroups.forEach(({ group, gIdx, filteredEntries, weakInGroup }, renderedGroupCount) => {
                const shouldOpen = Boolean(window.grammarExpandAll) || Boolean(searchQ) || selectedGroup !== 'ALL' || currentGrammarExamFilter !== 'ALL' || (currentGrammarSort === 'weak' && weakInGroup > 0) || renderedGroupCount === 0;

                const theme = chapterThemes[gIdx % chapterThemes.length];
                const toRoman = (n) => ['I','II','III','IV','V','VI','VII','VIII','IX','X'][n] || String(n + 1);
                const topicCardsHtml = filteredEntries.map(({ t, stats }, tIdx) => {
                    const title = t.name || t.title;
                    const slug = t.slug;
                    const totalQ = stats.totalQ;
                    const correctCount = stats.correctCount;
                    const pct = stats.pct;
                    const tagsText = Array.isArray(t.tags) ? t.tags.join(' · ') : (t.tag || 'TOEIC · VSTEP');

                    let levelBadge = '';
                    if (t.level === '0-500') {
                        levelBadge = '<span class="gram-hue-badge">0–500</span>';
                    } else if (t.level === '600+') {
                        levelBadge = '<span class="gram-hue-badge">600+</span>';
                    } else {
                        levelBadge = '<span class="gram-hue-badge gram-hue-badge--gold">800+</span>';
                    }

                    const progLabel = stats.wrongCount > 0 ? `Cần ôn (${stats.wrongCount} sai)` : 'Độ chính xác';

                    return `
                    <article class="gram-hue-card" data-slug="${slug}">
                        <div class="gram-hue-plaque" onclick="GrammarEngine.navigateToTheory('${slug}')">
                            <div class="gram-hue-plaque-meta">
                                <span class="gram-hue-num">Bài ${toRoman(tIdx)}</span>
                                <div class="flex items-center gap-1.5 shrink-0">
                                    <span class="gram-hue-exam">${tagsText}</span>
                                    ${levelBadge}
                                </div>
                            </div>
                            <h3 class="gram-hue-title">${title}</h3>
                            <div class="gram-hue-motif gram-hue-motif--${theme.motif}"></div>
                        </div>

                        <div class="gram-hue-prog">
                            <div class="gram-hue-prog-row">
                                <span class="${stats.wrongCount > 0 ? 'text-amber-700 dark:text-amber-400 font-bold' : ''}">${progLabel}</span>
                                <strong>${pct}% (${correctCount}/${totalQ})</strong>
                            </div>
                            <div class="gram-hue-bar-track">
                                <div class="gram-hue-bar-fill" style="width: ${pct}%"></div>
                            </div>
                        </div>

                        <div class="gram-hue-actions">
                            <button type="button" onclick="GrammarEngine.navigateToTheory('${slug}')" class="gram-hue-btn gram-hue-btn--ghost" title="Xem lý thuyết chuyên sâu">Lý thuyết</button>
                            <button type="button" onclick="GrammarEngine.navigateToPractice('${slug}')" class="gram-hue-btn gram-hue-btn--primary" title="Luyện ngay ${totalQ} câu">
                                <span>Luyện ngay</span>
                                <i class="fa-solid fa-arrow-right text-[10px]"></i>
                            </button>
                        </div>
                    </article>
                `;
                }).join('');

                html += `
                    <details class="os-accordion-group" ${shouldOpen ? 'open' : ''}>
                        <summary class="os-accordion-summary">
                            <div class="flex items-center gap-3 min-w-0 flex-1">
                                <span class="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-base shrink-0">${group.icon || '📚'}</span>
                                <div class="min-w-0 flex-1">
                                    <div class="flex flex-wrap items-center gap-2">
                                        <h2 class="text-[15.5px] font-extrabold text-slate-900 dark:text-white">${group.title}</h2>
                                        <span class="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px] font-bold">${filteredEntries.length} bài học</span>
                                    </div>
                                    <p class="text-xs text-slate-500 dark:text-slate-400 truncate">${group.description || ''}</p>
                                </div>
                            </div>
                            <div class="flex items-center gap-2 shrink-0">
                                <span class="hidden sm:inline-flex px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-xs font-bold">${group.badge || 'Trọng tâm'}</span>
                                <i class="fa-solid fa-chevron-down os-acc-chevron text-xs text-slate-400"></i>
                            </div>
                        </summary>
                        <div class="os-accordion-body pt-4">
                            <div class="gram-hue-grid" style="--ch-color:${theme.color}; --ch-dark:${theme.dark};">
                                ${topicCardsHtml}
                                <!-- Random Review Vertical Card -->
                                <article class="gram-hue-card">
                                    <div class="gram-hue-plaque" onclick="startQuickQuiz('grammar', 'Ôn tập 20 câu: ${group.title.replace(/'/g, "\\'")}', 20, { groupId: '${group.id}' })">
                                        <div class="gram-hue-plaque-meta">
                                            <span class="gram-hue-num">Ôn tập</span>
                                            <span class="gram-hue-badge">Ngẫu nhiên</span>
                                        </div>
                                        <h3 class="gram-hue-title">Ôn tập ngẫu nhiên</h3>
                                        <div class="gram-hue-sub">Trộn câu · ${group.title}</div>
                                        <div class="gram-hue-motif gram-hue-motif--${theme.motif}"></div>
                                    </div>
                                    <div class="gram-hue-actions gram-hue-actions--3">
                                        <button type="button" onclick="startQuickQuiz('grammar', 'Ôn tập 20 câu: ${group.title.replace(/'/g, "\\'")}', 20, { groupId: '${group.id}' })" class="gram-hue-btn gram-hue-btn--primary">▶ 20 câu</button>
                                        <button type="button" onclick="startQuickQuiz('grammar', 'Ôn tập 30 câu: ${group.title.replace(/'/g, "\\'")}', 30, { groupId: '${group.id}' })" class="gram-hue-btn gram-hue-btn--ghost">30 câu</button>
                                        <button type="button" onclick="startQuickQuiz('grammar', 'Ôn tập 50 câu: ${group.title.replace(/'/g, "\\'")}', 50, { groupId: '${group.id}' })" class="gram-hue-btn gram-hue-btn--ghost">50 câu</button>
                                    </div>
                                </article>
                                <!-- Mini Test Vertical Card -->
                                <article class="gram-hue-card gram-hue-card--test" onclick="startQuickQuiz('grammar', 'Mini Test: ${group.title.replace(/'/g, "\\'")}', 15, { groupId: '${group.id}' })">
                                    <div class="gram-hue-plaque">
                                        <div class="gram-hue-plaque-meta">
                                            <span class="gram-hue-num">Tổng kết</span>
                                            <span class="gram-hue-badge">30s/câu</span>
                                        </div>
                                        <h3 class="gram-hue-title">Mini Test 15 câu</h3>
                                        <div class="gram-hue-sub">Trường Thi · Chuẩn Part 5</div>
                                        <div class="gram-hue-motif gram-hue-motif--chrys"></div>
                                    </div>
                                    <div class="gram-hue-actions gram-hue-actions--1">
                                        <button type="button" class="gram-hue-btn gram-hue-btn--cinnabar">Bắt đầu kiểm tra →</button>
                                    </div>
                                </article>
                            </div>
                        </div>
                    </details>
                `;
            });

            container.innerHTML = html || `<div class="glass-panel rounded-2xl p-8 text-center text-sm text-slate-500">Không tìm thấy chủ đề ngữ pháp phù hợp.</div>`;

            const doneStatEl = document.getElementById('grammarDoneStat');
            if (doneStatEl) doneStatEl.textContent = state.grammarDone || 0;
            const weakStatEl = document.getElementById('grammarWeakStat');
            if (weakStatEl) weakStatEl.textContent = globalWeakCount;
            const bankStatEl = document.getElementById('grammarBankTotalStat');
            if (bankStatEl && globalQuestionTotal > 0) bankStatEl.textContent = String(globalQuestionTotal).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
            const noteCountEl = document.getElementById('grammarNotebookCount');
            if (noteCountEl) noteCountEl.textContent = Array.isArray(savedGrammarNotes) ? savedGrammarNotes.length : 0;
        }

        function switchGrammarSubTab(subTab) {
            const learnBtn = document.getElementById('grammarSubTabLearn');
            const noteBtn = document.getElementById('grammarSubTabNotebook');
            const learnPanel = document.getElementById('grammarMainLearnPanel');
            const notePanel = document.getElementById('grammarNotebookPanel');

            const inactiveClass = 'os-seg-btn px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 shrink-0 cursor-pointer';
            const activeClass = 'os-seg-btn is-active px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2 shrink-0 cursor-pointer';

            if (learnBtn) learnBtn.className = subTab === 'learn' ? activeClass : inactiveClass;
            if (noteBtn) noteBtn.className = subTab === 'notebook' ? activeClass : inactiveClass;
            if (learnPanel) learnPanel.classList.toggle('hidden', subTab !== 'learn');
            if (notePanel) notePanel.classList.toggle('hidden', subTab !== 'notebook');
            if (subTab === 'learn') renderAllGrammarGroups();
        }

        function setGrammarExamFilter(filter, btnEl) {
            currentGrammarExamFilter = filter;
            document.querySelectorAll('.gram-exam-btn').forEach(b => {
                b.className = 'gram-exam-btn os-seg-btn px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer';
            });
            if (btnEl) btnEl.className = 'gram-exam-btn os-seg-btn is-active px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer';
            renderAllGrammarGroups();
        }

        function setGrammarSort(sortMode, btnEl) {
            currentGrammarSort = sortMode;
            document.querySelectorAll('.gram-sort-btn').forEach(b => {
                b.className = 'gram-sort-btn os-seg-btn px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer';
            });
            if (btnEl) btnEl.className = 'gram-sort-btn os-seg-btn is-active px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer';
            renderAllGrammarGroups();
        }

        // =========================================================================
        // 2. TỪ VỰNG (6 NHÓM CHỦ ĐỀ · 48 BỘ TỪ · GHÉP CỤM TỪ COLLOCATION)
        // =========================================================================
        const vocabGroupsData = [
            {
                groupName: 'Business & Workplace',
                color: 'bg-fuchsia-600',
                decks: ['Contracts', 'Business Planning', 'Conferences', 'Office Technology', 'Office Procedures', 'Correspondence', 'Marketing', 'Warranties', 'Customer Service', 'Company Regulations']
            },
            {
                groupName: 'Personnel & HR',
                color: 'bg-purple-600',
                decks: ['Job Advertising & Recruiting', 'Applying & Interviewing', 'Hiring & Training', 'Salaries & Benefits', 'Promotions & Awards', 'Pensions & Retirement', 'Workplace Safety', 'Team Collaboration']
            },
            {
                groupName: 'Purchasing & Logistics',
                color: 'bg-teal-600',
                decks: ['Shopping & Ordering Supplies', 'Shipping & Receiving', 'Invoices & Billing', 'Inventory Management', 'Manufacturing', 'Quality Control', 'Product Development', 'Warehouse Operations']
            },
            {
                groupName: 'Finance & Accounting',
                color: 'bg-emerald-600',
                decks: ['Banking & Loans', 'Accounting', 'Investments', 'Financial Statements', 'Taxes & Auditing', 'Property & Real Estate', 'Board Meetings', 'Cost Reduction']
            },
            {
                groupName: 'Travel & Entertainment',
                color: 'bg-blue-600',
                decks: ['Airlines & Airports', 'Trains & Public Transit', 'Hotels & Accommodations', 'Car Rentals', 'Eating Out & Restaurants', 'Cinema & Theater', 'Museums & Art', 'Media & Press']
            },
            {
                groupName: 'Health & VSTEP Academic',
                color: 'bg-amber-600',
                decks: ['Doctor’s Office & Dentistry', 'Health Insurance', 'Hospitals & Pharmacy', 'VSTEP Environment & Climate', 'VSTEP Education & Technology', 'VSTEP Social & Culture']
            },
            {
                groupName: 'CEFR A1 · Từ Vựng Nền Tảng (12 bộ)',
                color: 'bg-sky-600',
                decks: ['Daily Routines & Home (A1)', 'A1 · Family, Friends & People', 'A1 · Numbers, Time & Calendar', 'A1 · School & Classroom Basics', 'A1 · Food, Drinks & Groceries', 'A1 · Clothes, Colors & Appearance', 'A1 · House, Rooms & Furniture', 'A1 · Hobbies, Sports & Free Time', 'A1 · City Places & Directions', 'A1 · Jobs & Occupations', 'A1 · Animals, Plants & Nature', 'A1 · Feelings & Everyday Adjectives', 'A1 · Essential Action Verbs']
            },
            {
                groupName: 'CEFR A2 · Giao Tiếp Đời Sống (20 bộ)',
                color: 'bg-indigo-600',
                decks: ['Weather, Health & Body (A2)', 'A2 · Phone Calls & Messaging', 'A2 · Banking, Cash & Payments', 'A2 · Post Office & Delivery', 'A2 · Cooking & Kitchen Tools', 'A2 · Fitness & Healthy Living', 'A2 · Holidays, Seasons & Events', 'A2 · Household Chores & Repairs', 'A2 · Community & Neighborhood', 'A2 · Study Skills & Examinations', 'A2 · Weekend Trips & Sightseeing', 'A2 · Internet, Apps & Online Safety', 'A2 · Complaints, Returns & Refunds', 'A2 · Workplace Meetings & Schedules', 'A2 · Fashion, Sizes & Materials', 'A2 · Music, Books & Media', 'A2 · Environment & Recycling Basics', 'A2 · Personality & Personal Skills', 'A2 · Connectors, Time & Frequency', 'A2 · Everyday Phrasal & Action Verbs']
            },
            {
                groupName: 'CEFR B1 · Công Việc & Xã Hội (28 bộ)',
                color: 'bg-emerald-700',
                decks: ['B1 · Academic & University Campus', 'B1 · Personal Finance & Consumer Decisions', 'B1 · Health, Nutrition & Medicine', 'B1 · Housing, Renting & Utilities', 'B1 · Travel Experiences & Culture', 'B1 · Technology, Gadgets & Digital Habits', 'B1 · Media, News & Opinion Writing', 'B1 · Society, Volunteer & Civic Life', 'B1 · Travel Problems & Emergency Prep', 'B1 · Workplace Productivity & Remote Tools', 'B1 · Hobbies, Sports Mastery & Outdoor Life', 'B1 · Consumer Rights, Quality & Services', 'B1 · Grammar & Writing Connectors (B1)', 'B1 · Hospitality, Events & Catering', 'B1 · Public Transit, Commutes & Roads', 'B1 · Urban Nature, Weather & Parks', 'B1 · Workplace Emails & Polite Requests', 'B1 · Learning Strategies & Critical Thinking', 'B1 · Arts, Theater & Museum Appreciation', 'B1 · Retail, Promotions & Store Displays', 'B1 · Banking, Cards & Budgeting', 'B1 · Phrasal Verbs & Prepositional Pairs II', 'B1 · Collocations: Make, Do & Take', 'B1 · Describing Cities, Architecture & Traffic', 'B1 · Home Safety, Electricity & Water Care', 'B1 · Career Growth, Skills & Networking', 'B1 · Science, Observation & Lab Basics', 'B1 · Food Culture, Markets & Cooking Science']
            },
            {
                groupName: 'CEFR B2 · Học Thuật & Chuyên Ngành (27 bộ)',
                color: 'bg-violet-700',
                decks: ['B2 · Project Management & Risk Control', 'B2 · Negotiations, Tenders & Bids', 'B2 · Supply Chain & Global Trade', 'B2 · Brand Strategy & Advertising', 'B2 · Corporate Law & Ethics', 'B2 · Remote Operations & Cybersecurity', 'B2 · Engineering, Specs & Testing', 'B2 · Urban Infrastructure & Transit Systems', 'B2 · Environmental Science & Policy', 'B2 · Education Research & Evaluation', 'B2 · Public Health & Hospital Systems', 'B2 · Media Analysis & Critical Reading', 'B2 · Workplace Leadership & Coaching', 'B2 · Customer Experience & Data Metrics', 'B2 · Real Estate, Leases & Valuation', 'B2 · Energy Transition & Grid Storage', 'B2 · Academic Argument & Logic Connectors', 'B2 · Phrasal Verbs & Multi-Word Idioms II', 'B2 · Verb-Noun Business Collocations', 'B2 · Adjective-Preposition Precision Pairs', 'B2 · Confusable Pairs & False Friends (B2)', 'B2 · Science Discovery & Space Observation', 'B2 · Architecture, Heritage & Design Ethics', 'B2 · Retail Analytics & Forecasting', 'B2 · Insurance, Claims & Risk Terms', 'B2 · International Events & Conferences', 'B2 · Academic Writing & Formal Nuance']
            },
            {
                groupName: 'CEFR C1 · Học Thuật & Điều Hành (11 bộ)',
                color: 'bg-amber-700',
                decks: ['C1 · Macroeconomics & Central Banking', 'C1 · Academic Research & Empirical Methods', 'C1 · Climate Science & Carbon Systems', 'C1 · Artificial Intelligence & Data Ethics', 'C1 · Corporate Governance & Compliance', 'C1 · Public Policy & Civic Debate', 'C1 · Urban Planning & Architecture Theory', 'C1 · Behavioral Psychology & Cognition', 'C1 · Biomedical Frontiers & Genetics', 'C1 · Precision Verbs & Formal Collocations I', 'C1 · Academic Hedging & Logical Transitions']
            },
            {
                groupName: 'CEFR C2 · Tu Từ & Pháp Lý Cao Cấp (11 bộ)',
                color: 'bg-rose-700',
                decks: ['C2 · Constitutional & Regulatory Law', 'C2 · Literary Style & Classical Allusions', 'C2 · Philosophy, Ethics & Epistemology', 'C2 · Geopolitics & Diplomatic Discourse', 'C2 · Financial Crisis & Systemic Risk', 'C2 · Sociolinguistics & Discourse Pragmatics', 'C2 · Advanced Medical & Epidemiological Terms', 'C2 · High-Level Judicial & Contract Nuance', 'C2 · Rare Verbs & Lexical Precision II', 'C2 · Persuasive Rhetoric & Debate Framing', 'C2 · Metaphor, Irony & Stylistic Registers']
            }
        ];

        // Phân tầng cấp độ từ vựng TOEIC & VSTEP (0 - 500, 600+, 800+)
        const vocabDeckTiers = {
            // Tier 0 - 500: Căn bản & CEFR A1-A2
            'Customer Service': 'tier_0_500', 'Office Technology': 'tier_0_500', 'Office Procedures': 'tier_0_500', 'Correspondence': 'tier_0_500',
            'Airlines & Airports': 'tier_0_500', 'Trains & Public Transit': 'tier_0_500', 'Hotels & Accommodations': 'tier_0_500', 'Car Rentals': 'tier_0_500',
            'Eating Out & Restaurants': 'tier_0_500', 'Cinema & Theater': 'tier_0_500', 'Museums & Art': 'tier_0_500', 'Shopping & Ordering Supplies': 'tier_0_500',
            'Shipping & Receiving': 'tier_0_500', 'Invoices & Billing': 'tier_0_500', 'Doctor’s Office & Dentistry': 'tier_0_500', 'Hospitals & Pharmacy': 'tier_0_500',
            'Daily Routines & Home (A1)': 'tier_0_500', 'A1 · Family, Friends & People': 'tier_0_500', 'A1 · Numbers, Time & Calendar': 'tier_0_500',
            'A1 · School & Classroom Basics': 'tier_0_500', 'A1 · Food, Drinks & Groceries': 'tier_0_500', 'A1 · Clothes, Colors & Appearance': 'tier_0_500',
            'A1 · House, Rooms & Furniture': 'tier_0_500', 'A1 · Hobbies, Sports & Free Time': 'tier_0_500', 'A1 · City Places & Directions': 'tier_0_500',
            'A1 · Jobs & Occupations': 'tier_0_500', 'A1 · Animals, Plants & Nature': 'tier_0_500', 'A1 · Feelings & Everyday Adjectives': 'tier_0_500',
            'A1 · Essential Action Verbs': 'tier_0_500',
            'Weather, Health & Body (A2)': 'tier_0_500', 'A2 · Phone Calls & Messaging': 'tier_0_500', 'A2 · Banking, Cash & Payments': 'tier_0_500',
            'A2 · Post Office & Delivery': 'tier_0_500', 'A2 · Cooking & Kitchen Tools': 'tier_0_500', 'A2 · Fitness & Healthy Living': 'tier_0_500',
            'A2 · Holidays, Seasons & Events': 'tier_0_500', 'A2 · Household Chores & Repairs': 'tier_0_500', 'A2 · Community & Neighborhood': 'tier_0_500',
            'A2 · Study Skills & Examinations': 'tier_0_500', 'A2 · Weekend Trips & Sightseeing': 'tier_0_500', 'A2 · Internet, Apps & Online Safety': 'tier_0_500',
            'A2 · Complaints, Returns & Refunds': 'tier_0_500', 'A2 · Workplace Meetings & Schedules': 'tier_0_500', 'A2 · Fashion, Sizes & Materials': 'tier_0_500',
            'A2 · Music, Books & Media': 'tier_0_500', 'A2 · Environment & Recycling Basics': 'tier_0_500', 'A2 · Personality & Personal Skills': 'tier_0_500',
            'A2 · Connectors, Time & Frequency': 'tier_0_500', 'A2 · Everyday Phrasal & Action Verbs': 'tier_0_500',

            // Tier 600+: Cốt lõi Ra trường, Doanh nghiệp & CEFR B1-B2
            'Contracts': 'tier_600', 'Business Planning': 'tier_600', 'Conferences': 'tier_600', 'Marketing': 'tier_600',
            'Warranties': 'tier_600', 'Company Regulations': 'tier_600', 'Job Advertising & Recruiting': 'tier_600', 'Applying & Interviewing': 'tier_600',
            'Hiring & Training': 'tier_600', 'Salaries & Benefits': 'tier_600', 'Promotions & Awards': 'tier_600', 'Team Collaboration': 'tier_600',
            'Workplace Safety': 'tier_600', 'Inventory Management': 'tier_600', 'Manufacturing': 'tier_600', 'Quality Control': 'tier_600',
            'Product Development': 'tier_600', 'Warehouse Operations': 'tier_600', 'Banking & Loans': 'tier_600', 'Accounting': 'tier_600',
            'B1 · Academic & University Campus': 'tier_600', 'B1 · Personal Finance & Consumer Decisions': 'tier_600', 'B1 · Health, Nutrition & Medicine': 'tier_600',
            'B1 · Housing, Renting & Utilities': 'tier_600', 'B1 · Travel Experiences & Culture': 'tier_600', 'B1 · Technology, Gadgets & Digital Habits': 'tier_600',
            'B1 · Media, News & Opinion Writing': 'tier_600', 'B1 · Society, Volunteer & Civic Life': 'tier_600', 'B1 · Travel Problems & Emergency Prep': 'tier_600',
            'B1 · Workplace Productivity & Remote Tools': 'tier_600', 'B1 · Hobbies, Sports Mastery & Outdoor Life': 'tier_600', 'B1 · Consumer Rights, Quality & Services': 'tier_600',
            'B1 · Grammar & Writing Connectors (B1)': 'tier_600', 'B1 · Hospitality, Events & Catering': 'tier_600', 'B1 · Public Transit, Commutes & Roads': 'tier_600',
            'B1 · Urban Nature, Weather & Parks': 'tier_600', 'B1 · Workplace Emails & Polite Requests': 'tier_600', 'B1 · Learning Strategies & Critical Thinking': 'tier_600',
            'B1 · Arts, Theater & Museum Appreciation': 'tier_600', 'B1 · Retail, Promotions & Store Displays': 'tier_600', 'B1 · Banking, Cards & Budgeting': 'tier_600',
            'B1 · Phrasal Verbs & Prepositional Pairs II': 'tier_600', 'B1 · Collocations: Make, Do & Take': 'tier_600', 'B1 · Describing Cities, Architecture & Traffic': 'tier_600',
            'B1 · Home Safety, Electricity & Water Care': 'tier_600', 'B1 · Career Growth, Skills & Networking': 'tier_600', 'B1 · Science, Observation & Lab Basics': 'tier_600',
            'B1 · Food Culture, Markets & Cooking Science': 'tier_600',
            'B2 · Project Management & Risk Control': 'tier_600', 'B2 · Negotiations, Tenders & Bids': 'tier_600', 'B2 · Supply Chain & Global Trade': 'tier_600',
            'B2 · Brand Strategy & Advertising': 'tier_600', 'B2 · Corporate Law & Ethics': 'tier_600', 'B2 · Remote Operations & Cybersecurity': 'tier_600',
            'B2 · Engineering, Specs & Testing': 'tier_600', 'B2 · Urban Infrastructure & Transit Systems': 'tier_600', 'B2 · Environmental Science & Policy': 'tier_600',
            'B2 · Education Research & Evaluation': 'tier_600', 'B2 · Public Health & Hospital Systems': 'tier_600', 'B2 · Media Analysis & Critical Reading': 'tier_600',
            'B2 · Workplace Leadership & Coaching': 'tier_600', 'B2 · Customer Experience & Data Metrics': 'tier_600', 'B2 · Real Estate, Leases & Valuation': 'tier_600',
            'B2 · Energy Transition & Grid Storage': 'tier_600', 'B2 · Academic Argument & Logic Connectors': 'tier_600', 'B2 · Phrasal Verbs & Multi-Word Idioms II': 'tier_600',
            'B2 · Verb-Noun Business Collocations': 'tier_600', 'B2 · Adjective-Preposition Precision Pairs': 'tier_600', 'B2 · Confusable Pairs & False Friends (B2)': 'tier_600',
            'B2 · Science Discovery & Space Observation': 'tier_600', 'B2 · Architecture, Heritage & Design Ethics': 'tier_600', 'B2 · Retail Analytics & Forecasting': 'tier_600',
            'B2 · Insurance, Claims & Risk Terms': 'tier_600', 'B2 · International Events & Conferences': 'tier_600', 'B2 · Academic Writing & Formal Nuance': 'tier_600',

            // Tier 800+: Điểm cao, Kiểm toán, Học thuật VSTEP & CEFR C1-C2
            'Investments': 'tier_800', 'Financial Statements': 'tier_800', 'Taxes & Auditing': 'tier_800', 'Property & Real Estate': 'tier_800',
            'Board Meetings': 'tier_800', 'Cost Reduction': 'tier_800', 'Pensions & Retirement': 'tier_800', 'Health Insurance': 'tier_800',
            'Media & Press': 'tier_800', 'VSTEP Environment & Climate': 'tier_800', 'VSTEP Education & Technology': 'tier_800', 'VSTEP Social & Culture': 'tier_800',
            'C1 · Macroeconomics & Central Banking': 'tier_800', 'C1 · Academic Research & Empirical Methods': 'tier_800', 'C1 · Climate Science & Carbon Systems': 'tier_800',
            'C1 · Artificial Intelligence & Data Ethics': 'tier_800', 'C1 · Corporate Governance & Compliance': 'tier_800', 'C1 · Public Policy & Civic Debate': 'tier_800',
            'C1 · Urban Planning & Architecture Theory': 'tier_800', 'C1 · Behavioral Psychology & Cognition': 'tier_800', 'C1 · Biomedical Frontiers & Genetics': 'tier_800',
            'C1 · Precision Verbs & Formal Collocations I': 'tier_800', 'C1 · Academic Hedging & Logical Transitions': 'tier_800',
            'C2 · Constitutional & Regulatory Law': 'tier_800', 'C2 · Literary Style & Classical Allusions': 'tier_800', 'C2 · Philosophy, Ethics & Epistemology': 'tier_800',
            'C2 · Geopolitics & Diplomatic Discourse': 'tier_800', 'C2 · Financial Crisis & Systemic Risk': 'tier_800', 'C2 · Sociolinguistics & Discourse Pragmatics': 'tier_800',
            'C2 · Advanced Medical & Epidemiological Terms': 'tier_800', 'C2 · High-Level Judicial & Contract Nuance': 'tier_800', 'C2 · Rare Verbs & Lexical Precision II': 'tier_800',
            'C2 · Persuasive Rhetoric & Debate Framing': 'tier_800', 'C2 · Metaphor, Irony & Stylistic Registers': 'tier_800'
        };

        let currentVocabTierFilter = 'ALL';
        window.vocabExpandAll = false;
        window._vocabOpenGroupsState = window._vocabOpenGroupsState || {};
        window._setVocabGroupOpen = function(groupName, isOpen) {
            if (!groupName) return;
            if (isOpen) window._vocabOpenGroupsState[groupName] = true;
            else delete window._vocabOpenGroupsState[groupName];
        };
        window.toggleAllVocabGroups = function() {
            window.vocabExpandAll = !window.vocabExpandAll;
            if (!window.vocabExpandAll) window._vocabOpenGroupsState = {};
            const btn = document.getElementById('btnToggleAllVocabGroups');
            if (btn) btn.textContent = window.vocabExpandAll ? 'Thu gọn bớt' : 'Mở tất cả 12 nhóm';
            renderAllVocabGroups();
        };

        function setVocabLevelFilter(tier, btnEl) {
            currentVocabTierFilter = tier;
            const selectEl = document.getElementById('vocabCourseFilter');
            if (selectEl) selectEl.value = tier;
            
            const map = {
                ALL: document.getElementById('btnTierALL'),
                tier_0_500: document.getElementById('btnTier0500'),
                tier_600: document.getElementById('btnTier600'),
                tier_800: document.getElementById('btnTier800')
            };
            Object.keys(map).forEach(k => {
                const el = map[k];
                if (!el) return;
                el.className = (k === tier)
                    ? 'vocab-tier-btn os-seg-btn is-active px-3.5 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer'
                    : 'vocab-tier-btn os-seg-btn px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer';
            });
            renderAllVocabGroups();
        }

        function handleVocabCourseDropdownChange(val) {
            setVocabLevelFilter(val, null);
        }

        function stripVietnameseAccents(str) {
            if (!str) return '';
            return String(str)
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '')
                .replace(/đ/g, 'd')
                .replace(/Đ/g, 'D')
                .toLowerCase();
        }
        function renderAllVocabGroups() {
            const container = document.getElementById('vocabModeCardsContainer');
            if (!container) return;
            const searchQ = (document.getElementById('vocabSearchInput')?.value || '').toLowerCase().trim();
            const examFilter = document.getElementById('vocabExamFilter')?.value || 'ALL';
            const groupFilter = document.getElementById('vocabGroupFilter')?.value || 'ALL';
            const tierFilter = currentVocabTierFilter || document.getElementById('vocabCourseFilter')?.value || 'ALL';

            const vocabThemes = [
                { color: '#2B6770', soft: '#EBF3F2' },
                { color: '#3B7A75', soft: '#EDF5F3' },
                { color: '#2F6373', soft: '#EAF2F4' },
                { color: '#2A6B62', soft: '#EAF4F0' },
                { color: '#255975', soft: '#EAF1F6' },
                { color: '#2E6E6B', soft: '#EBF4F3' },
                { color: '#21535F', soft: '#E9F1F3' },
                { color: '#274A66', soft: '#ECF0F5' },
            ];

            let html = '';
            let totalDecksRendered = 0;
            let renderedGroupCount = 0;

            vocabGroupsData.forEach((grp, gIdx) => {
                if (groupFilter !== 'ALL' && !grp.groupName.toLowerCase().includes(groupFilter.toLowerCase())) return;

                let filteredDecks = grp.decks.filter(deckName => {
                    const cleanSearch = stripVietnameseAccents(searchQ);
                    const matchSearch = !cleanSearch || 
                        stripVietnameseAccents(deckName).includes(cleanSearch) || 
                        stripVietnameseAccents(grp.groupName).includes(cleanSearch);
                    let matchExam = true;
                    if (examFilter === 'VSTEP') {
                        matchExam = deckName.toLowerCase().includes('vstep') || grp.groupName.toLowerCase().includes('vstep');
                    } else if (examFilter === 'TOEIC') {
                        matchExam = !deckName.toLowerCase().startsWith('vstep ');
                    }
                    
                    let matchTier = true;
                    if (tierFilter !== 'ALL') {
                        const dTier = vocabDeckTiers[deckName] || 'tier_600';
                        matchTier = (dTier === tierFilter);
                    }

                    return matchSearch && matchExam && matchTier;
                });

                if (filteredDecks.length === 0) return;
                totalDecksRendered += filteredDecks.length;

                const isFiltered = Boolean(searchQ) || groupFilter !== 'ALL' || tierFilter !== 'ALL' || examFilter !== 'ALL';
                const shouldOpen = Boolean(window.vocabExpandAll) || isFiltered || Boolean(window._vocabOpenGroupsState && window._vocabOpenGroupsState[grp.groupName]);
                renderedGroupCount++;
                const safeGrpAttr = String(grp.groupName || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;');
                const vTheme = vocabThemes[gIdx % vocabThemes.length];

                const deckCards = filteredDecks.map((deckName, dIdx) => {
                    const deckCardsList = (window.vocabDecksDatabase && window.vocabDecksDatabase[deckName]) || [];
                    const totalInDeck = deckCardsList.length || (/^(?:B2|C1|C2)\s*·|vstep/i.test(deckName) ? 25 : 12);
                    const learnedCount = Array.isArray(learnedVocabItems)
                        ? deckCardsList.filter(card => learnedVocabItems.some(lv => (lv.word || '').toLowerCase() === (card.word || '').toLowerCase())).length
                        : 0;
                    const deckPct = totalInDeck > 0 ? Math.round((learnedCount / totalInDeck) * 100) : 0;
                    const isMastered = deckPct === 100;

                    const dTier = vocabDeckTiers[deckName] || 'tier_600';
                    let tierBadge = '<span class="voc-hue-badge">600+ Cốt lõi</span>';
                    if (dTier === 'tier_0_500') {
                        tierBadge = '<span class="voc-hue-badge">0–500 Căn bản</span>';
                    } else if (dTier === 'tier_800') {
                        tierBadge = '<span class="voc-hue-badge voc-hue-badge--gold">800+ Điểm cao</span>';
                    }

                    const safeDeckName = deckName.replace(/'/g, "\\'");
                    const topicSlug = safeDeckName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
                    const deckNo = String(dIdx + 1).padStart(2, '0');

                    return `
                        <article onclick="if(window.VocabularyEngine){ VocabularyEngine.navigateToStudy('${topicSlug}'); } else { openVocabFlashcardModal('${safeDeckName}'); }" class="voc-hue-card">
                            <div class="voc-hue-top">
                                <span class="voc-hue-num">Bộ ${deckNo}${isMastered ? ' <span class="voc-hue-done">✓ Thuộc</span>' : ''}</span>
                                ${tierBadge}
                            </div>
                            <h3 class="voc-hue-title">${deckName}</h3>
                            <div class="voc-hue-prog">
                                <div class="voc-hue-prog-row">
                                    <span>Tiến độ</span>
                                    <strong>${deckPct}% (${learnedCount}/${totalInDeck} từ)</strong>
                                </div>
                                <div class="voc-hue-track">
                                    <div class="voc-hue-fill" style="width: ${deckPct}%"></div>
                                </div>
                            </div>
                            <button type="button" onclick="event.stopPropagation(); if(window.VocabularyEngine){ VocabularyEngine.navigateToStudy('${topicSlug}'); } else { openVocabFlashcardModal('${safeDeckName}'); }" class="voc-hue-btn">
                                <span>Học bài</span>
                                <i class="fa-solid fa-arrow-right text-[10px]"></i>
                            </button>
                        </article>
                    `;
                }).join('');

                html += `
                    <details class="os-accordion-group" data-vocab-group="${safeGrpAttr}" ${shouldOpen ? 'open' : ''}>
                        <summary class="os-accordion-summary" onclick="const d=this.parentElement; setTimeout(() => window._setVocabGroupOpen && window._setVocabGroupOpen(d.dataset.vocabGroup, d.open), 0);">
                            <div class="flex items-center gap-3 min-w-0 flex-1">
                                <span class="voc-hue-dot shrink-0" style="background:${vTheme.color}"></span>
                                <h2 class="text-[15.5px] font-extrabold text-slate-900 dark:text-white">${grp.groupName}</h2>
                                <span class="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-bold">${filteredDecks.length === grp.decks.length ? `${filteredDecks.length} bộ từ` : `${filteredDecks.length}/${grp.decks.length} bộ`}</span>
                            </div>
                            <div class="flex items-center gap-2 shrink-0">
                                <span class="hidden sm:inline text-xs font-semibold text-slate-500 dark:text-slate-400">${filteredDecks.length * 12} từ vựng</span>
                                <i class="fa-solid fa-chevron-down os-acc-chevron text-xs text-slate-400"></i>
                            </div>
                        </summary>
                        <div class="os-accordion-body pt-4">
                            <div class="voc-hue-grid" style="--v-color:${vTheme.color}; --v-soft:${vTheme.soft};">
                                ${deckCards}
                            </div>
                        </div>
                    </details>
                `;
            });

            container.innerHTML = html || `<div class="glass-panel rounded-2xl p-8 text-center text-sm text-slate-500">Không tìm thấy bộ từ vựng nào thuộc trình độ "${tierFilter === 'tier_0_500' ? '0 - 500' : tierFilter === 'tier_600' ? '600+' : tierFilter === 'tier_800' ? '800+' : 'đã chọn'}". Vui lòng chọn "Tất cả" hoặc thử từ khóa khác!</div>`;

            const totalLearned = Array.isArray(learnedVocabItems) ? learnedVocabItems.length : 0;
            const totalSaved = Array.isArray(savedVocabItems) ? savedVocabItems.length : 0;
            const learnedBadge = document.getElementById('learnedWordsBadge');
            if (learnedBadge) learnedBadge.textContent = totalLearned;
            const savedBadge = document.getElementById('savedWordsBadge');
            if (savedBadge) savedBadge.textContent = totalSaved;
            const vHeaderLearned = document.getElementById('vocabHeaderLearned');
            if (vHeaderLearned) vHeaderLearned.textContent = totalLearned;
            const vDueText = document.getElementById('vocabDueStatusText');
            if (vDueText) vDueText.textContent = totalLearned > 0 ? `${totalLearned} từ cần ôn tập định kỳ` : 'Không có từ đến hạn';
            const vSavedSub = document.getElementById('savedVocabSub');
            if (vSavedSub) vSavedSub.textContent = totalSaved > 0 ? `Đã lưu ${totalSaved} từ vào sổ tay` : 'Chưa lưu từ nào';
        }

        function switchVocabSubMode(mode) {
            const modes = ['cards', 'match', 'family', 'learned', 'saved'];
            modes.forEach(m => {
                const container = document.getElementById(`vocabMode${m.charAt(0).toUpperCase() + m.slice(1)}Container`);
                if (container) container.classList.toggle('hidden', m !== mode);
            });
            const filterBar = document.getElementById('vocabFilterBar');
            if (filterBar) filterBar.classList.toggle('hidden', mode !== 'cards');
            const tierBar = document.getElementById('vocabTierBarRow');
            if (tierBar) tierBar.classList.toggle('hidden', mode !== 'cards');

            const tabs = {
                cards: 'vocabTabCards',
                match: 'vocabTabMatch',
                family: 'vocabTabFamily',
                learned: 'vocabTabLearned',
                saved: 'vocabTabSaved'
            };
            for (let k in tabs) {
                const btn = document.getElementById(tabs[k]);
                if (btn) {
                    btn.classList.toggle('is-active', k === mode);
                }
            }

            if (mode === 'cards') renderAllVocabGroups();
            if (mode === 'match') initCollocationMatchGame();
            if (mode === 'family') renderVocabFamilySearch(document.getElementById('vocabFamilySearchInput')?.value || 'economic');
            if (mode === 'learned') renderLearnedVocabList();
            if (mode === 'saved') renderSavedVocabList();
        }

        const collocationPairs = [
            { id: 1, en: 'abide by the agreement', vi: 'tuân thủ thỏa thuận hợp đồng' },
            { id: 2, en: 'prior to the scheduled departure', vi: 'trước giờ khởi hành theo lịch' },
            { id: 3, en: 'eligible for a full refund', vi: 'đủ điều kiện được hoàn tiền 100%' },
            { id: 4, en: 'submit a travel expense report', vi: 'nộp báo cáo chi phí công tác' },
            { id: 5, en: 'comply with safety regulations', vi: 'chấp hành quy định an toàn' }
        ];
        let selectedEnId = null;

        function initCollocationMatchGame() {
            selectedEnId = null;
            const board = document.getElementById('collocationMatchBoard');
            if (!board) return;

            const leftHtml = collocationPairs.map(p => `
                <button id="match-en-${p.id}" onclick="selectCollocationLeft(${p.id})" class="w-full text-left p-3.5 rounded-2xl border border-cyan-200 bg-cyan-50/50 hover:bg-cyan-100/70 font-bold text-xs text-slate-800 transition flex items-center justify-between">
                    <span>🇬🇧 ${p.en}</span>
                    <i class="fa-solid fa-link text-cyan-600"></i>
                </button>
            `).join('');

            const shuffledVi = [...collocationPairs].sort(() => Math.random() - 0.5);
            const rightHtml = shuffledVi.map(p => `
                <button id="match-vi-${p.id}" onclick="selectCollocationRight(${p.id})" class="w-full text-left p-3.5 rounded-2xl border border-slate-200 bg-white hover:border-cyan-400 font-semibold text-xs text-slate-700 transition flex items-center justify-between">
                    <span>🇻🇳 ${p.vi}</span>
                </button>
            `).join('');

            board.innerHTML = `<div class="space-y-2.5">${leftHtml}</div><div class="space-y-2.5">${rightHtml}</div>`;
        }

        function selectCollocationLeft(id) {
            selectedEnId = id;
            collocationPairs.forEach(p => {
                const btn = document.getElementById(`match-en-${p.id}`);
                if (btn && !btn.disabled) {
                    btn.classList.toggle('ring-2', p.id === id);
                    btn.classList.toggle('ring-cyan-600', p.id === id);
                }
            });
        }

        function selectCollocationRight(id) {
            if (!selectedEnId) {
                showToast('Hãy chọn 1 cụm từ tiếng Anh ở cột bên trái trước nhé!');
                return;
            }
            const enBtn = document.getElementById(`match-en-${selectedEnId}`);
            const viBtn = document.getElementById(`match-vi-${id}`);
            if (selectedEnId === id) {
                enBtn.disabled = true;
                viBtn.disabled = true;
                enBtn.className = 'w-full text-left p-3.5 rounded-2xl border border-emerald-400 bg-emerald-100 font-bold text-xs text-emerald-900 flex items-center justify-between opacity-75';
                viBtn.className = 'w-full text-left p-3.5 rounded-2xl border border-emerald-400 bg-emerald-100 font-bold text-xs text-emerald-900 flex items-center justify-between opacity-75';
                state.xp += 5;
                state.vocabLearned++;
                updateDashboardMetrics();
                showToast('✨ Ghép chính xác!');
                selectedEnId = null;
            } else {
                showToast('Chưa khớp rồi, bạn thử lại nhé!');
            }
        }

        // =========================================================================
        // 3. NGÂN HÀNG CÂU HỎI TƯƠNG TÁC (QUIZ QUESTIONS BANK)
        // =========================================================================
        const quizQuestions = {
            grammar: [
                {
                    q: "Ms. Parker _______ the monthly financial report before the board meeting every Friday.",
                    options: ["A. review", "B. reviews", "C. reviewing", "D. reviewed"],
                    ans: 1,
                    steps: [
                        "1. Vị trí chỗ trống: Đứng sau chủ ngữ số ít 'Ms. Parker' và trước cụm danh từ tân ngữ 'the monthly financial report' → cần một động từ chia thì.",
                        "2. Xét ngữ pháp: Cuối câu có cụm trạng từ chỉ tần suất 'every Friday' (mỗi thứ Sáu) → dấu hiệu của thì Hiện tại đơn.",
                        "3. Kết luận: Chủ ngữ ngôi thứ 3 số ít nên động từ thêm '-s' → Chọn B (reviews)."
                    ]
                },
                {
                    q: "All new technicians _______ a mandatory safety orientation before entering the laboratory.",
                    options: ["A. must complete", "B. completing", "C. to complete", "D. completion"],
                    ans: 0,
                    steps: [
                        "1. Vị trí chỗ trống: Câu chưa có động từ chính sau chủ ngữ 'All new technicians'.",
                        "2. Xét ngữ pháp: B (V-ing), C (To-V) và D (Danh từ) đều không thể làm vị ngữ chính trong câu.",
                        "3. Kết luận: Chọn A (must complete) là cụm động từ khuyết thiếu hợp chuẩn ngữ pháp."
                    ]
                },
                {
                    q: "_______ the severe snowstorm, the annual shareholders conference started on schedule.",
                    options: ["A. Although", "B. Because", "C. Despite", "D. Unless"],
                    ans: 2,
                    steps: [
                        "1. Vị trí chỗ trống: Đứng trước cụm danh từ 'the severe snowstorm' (không có động từ chia thì).",
                        "2. Xét ngữ pháp: A, B, D là liên từ phụ thuộc (theo sau phải là mệnh đề S + V). Chỉ có 'Despite' là giới từ đi với cụm danh từ.",
                        "3. Kết luận: Chọn C (Despite = Mặc dù)."
                    ]
                }
            ],
            listening_part1: [
                {
                    id: "p1_q01",
                    topic: "Tranh tả người",
                    image: "assets/listening/part1/p1_sample_01_person.webp",
                    audioScript: "Number 1. Look at the picture marked number 1 in your test book. (A) She is hanging a picture frame on the wall. (B) A woman is examining a blueprint on a table. (C) She is rolling up a sheet of paper. (D) She is speaking into a telephone receiver.",
                    q: "Look at the picture and choose the statement that best describes what you see:",
                    options: [
                        "A. She is hanging a picture frame on the wall.",
                        "B. A woman is examining a blueprint on a table.",
                        "C. She is rolling up a sheet of paper.",
                        "D. She is speaking into a telephone receiver."
                    ],
                    ans: 1,
                    steps: [
                        "1. Phân tích tranh: Người phụ nữ đứng bên bàn làm việc và nhìn chăm chú vào bản vẽ kiến trúc trải phẳng.",
                        "2. Mô tả đúng: (B) 'A woman is examining a blueprint on a table' mô tả chính xác nhất.",
                        "3. Loại trừ bẫy: (A) sai vì không treo tranh. (C) sai vì bản vẽ đang mở phẳng. (D) sai vì không dùng điện thoại."
                    ]
                },
                {
                    id: "p1_q02",
                    topic: "Tranh tả vật",
                    image: "assets/listening/part1/p1_sample_02_object.webp",
                    audioScript: "Number 2. Look at the picture marked number 2 in your test book. (A) Some attendees are taking seats for a lecture. (B) The presentation screen has been turned on. (C) Chairs are arranged around a long table. (D) The conference table is being wiped down.",
                    q: "Look at the picture and choose the statement that best describes what you see:",
                    options: [
                        "A. Some attendees are taking seats for a lecture.",
                        "B. The presentation screen has been turned on.",
                        "C. Chairs are arranged around a long table.",
                        "D. The conference table is being wiped down."
                    ],
                    ans: 2,
                    steps: [
                        "1. Phân tích tranh tĩnh không người: (C) 'Chairs are arranged around a long table' mô tả chính xác trạng thái sắp đặt của bàn ghế.",
                        "2. Loại trừ bẫy: (A) sai vì không có người. (B) sai vì màn hình máy chiếu màu trắng đang tắt.",
                        "3. Bẫy bị động tiếp diễn: (D) dùng 'is being wiped down' chỉ hành động đang lau dọn có người thực hiện -> SAI với tranh tĩnh."
                    ]
                },
                {
                    id: "p1_q03",
                    topic: "Cảnh & bối cảnh",
                    image: "assets/listening/part1/p1_sample_03_scene.webp",
                    audioScript: "Number 3. Look at the picture marked number 3 in your test book. (A) Benches have been placed along a walkway. (B) Boats are passing beneath a bridge. (C) Leaves are being swept into a pile. (D) Pedestrians are jogging in a group along the path.",
                    q: "Look at the picture and choose the statement that best describes what you see:",
                    options: [
                        "A. Benches have been placed along a walkway.",
                        "B. Boats are passing beneath a bridge.",
                        "C. Leaves are being swept into a pile.",
                        "D. Pedestrians are jogging in a group along the path."
                    ],
                    ans: 0,
                    steps: [
                        "1. Phân tích tranh phong cảnh: (A) 'Benches have been placed along a walkway' chỉ trạng thái tĩnh sẵn có -> ĐÚNG.",
                        "2. Loại trừ bẫy: (B) sai vì trên sông không có thuyền. (C) sai vì không ai quét lá. (D) sai vì không có người chạy bộ."
                    ]
                },
                {
                    id: "p1_q04",
                    topic: "Người & vật tương tác",
                    image: "assets/listening/part1/p1_sample_04_interaction.webp",
                    audioScript: "Number 4. Look at the picture marked number 4 in your test book. (A) Groceries are being loaded into a vehicle. (B) A customer is entering a PIN code on a keypad. (C) Shelves are being restocked with canned goods. (D) A cashier is handing a bag to a customer.",
                    q: "Look at the picture and choose the statement that best describes what you see:",
                    options: [
                        "A. Groceries are being loaded into a vehicle.",
                        "B. A customer is entering a PIN code on a keypad.",
                        "C. Shelves are being restocked with canned goods.",
                        "D. A cashier is handing a bag to a customer."
                    ],
                    ans: 3,
                    steps: [
                        "1. Phân tích tranh tương tác hai người: (D) 'A cashier is handing a bag to a customer' miêu tả chuẩn xác tương tác trọng tâm.",
                        "2. Loại trừ bẫy: (A) sai vì tại quầy thu ngân trong siêu thị, không phải xe hơi. (B) sai vì đang đón túi giấy, không phải bấm mã PIN. (C) sai vì không xếp đồ hộp."
                    ]
                },
                {
                    image: "https://images.unsplash.com/photo-1580674285054-bed31e145f59?auto=format&fit=crop&w=800&q=80",
                    audioScript: "Look at the picture. A. A clerk is restocking grocery items on a shelf. B. A customer is paying at the cash register. C. Shopping carts are lined up by the entrance. D. Floor tiles are being mopped with soap.",
                    q: "🎧 [Part 1: Photographs] Chọn câu mô tả đúng hành động trong cửa hàng:",
                    options: [
                        "A. A clerk is restocking grocery items on a shelf.",
                        "B. A customer is paying at the cash register.",
                        "C. Shopping carts are lined up by the entrance.",
                        "D. Floor tiles are being mopped with soap."
                    ],
                    ans: 0,
                    steps: [
                        "1. Hành động nhân vật: Nhân viên đang xếp lại hàng hóa trên kệ.",
                        "2. Kết luận: Chọn A."
                    ]
                },
                {
                    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
                    audioScript: "Look at the picture. A. The dining table has been set with cutlery and glasses. B. Food is being served by the waitstaff. C. Customers are being seated at the booth. D. Dishes are being cleared from the surface.",
                    q: "🎧 [Part 1: Photographs] Chọn câu mô tả đúng bàn ăn trong nhà hàng:",
                    options: [
                        "A. The dining table has been set with cutlery and glasses.",
                        "B. Food is being served by the waitstaff.",
                        "C. Customers are being seated at the booth.",
                        "D. Dishes are being cleared from the surface."
                    ],
                    ans: 0,
                    steps: [
                        "1. Tranh bàn ăn chuẩn bị sẵn: (B), (C), (D) đều có bẫy 'being'.",
                        "2. Kết luận: Chọn A (The dining table has been set with cutlery and glasses)."
                    ]
                },
                {
                    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80",
                    audioScript: "Look at the picture. A. Workers are installing scaffolding on a building. B. Construction equipment is operating near a trench. C. Pedestrians are waiting at an intersection. D. An architect is reviewing blueprints at a desk.",
                    q: "🎧 [Part 1: Photographs] Chọn câu mô tả đúng công trường xây dựng:",
                    options: [
                        "A. Workers are installing scaffolding on a building.",
                        "B. Construction equipment is operating near a trench.",
                        "C. Pedestrians are waiting at an intersection.",
                        "D. An architect is reviewing blueprints at a desk."
                    ],
                    ans: 0,
                    steps: [
                        "1. Hành động và bối cảnh: Công nhân đang lắp giàn giáo trên tòa nhà đang xây dựng.",
                        "2. Loại trừ: B, C, D đều nhắc tới các hành động không diễn ra trong ảnh.",
                        "3. Kết luận: Chọn A (Workers are installing scaffolding on a building)."
                    ]
                }
            ],
            listening_part2: [
                {
                    audioScript: "When will the quarterly budget meeting take place? A. In Conference Room B. B. Next Tuesday at ten A.M. C. Yes, I met him yesterday.",
                    q: "🎧 [Part 2: Wh- Question] When will the quarterly budget meeting take place?",
                    options: [
                        "A. In Conference Room B.",
                        "B. Next Tuesday at 10:00 A.M.",
                        "C. Yes, I met him yesterday."
                    ],
                    ans: 1,
                    steps: [
                        "1. Từ để hỏi: 'When' (Khi nào) → Hỏi về mốc thời gian.",
                        "2. Loại trừ: A trả lời cho 'Where' (Ở đâu); C là câu trả lời Yes/No + bẫy đồng âm 'meeting / met'.",
                        "3. Kết luận: Chọn B (Next Tuesday at 10:00 A.M.)."
                    ]
                },
                {
                    audioScript: "Where did you put the revised employee handbooks? A. Yes, I revised them. B. On the shelf in the copy room. C. No later than Friday.",
                    q: "🎧 [Part 2: Wh- Question] Where did you put the revised employee handbooks?",
                    options: [
                        "A. Yes, I revised them.",
                        "B. On the shelf in the copy room.",
                        "C. No later than Friday."
                    ],
                    ans: 1,
                    steps: [
                        "1. Từ để hỏi: 'Where' (Ở đâu) → Hỏi về vị trí / địa điểm.",
                        "2. Loại trừ: A sai vì câu hỏi Wh- không trả lời Yes/No; C trả lời cho When.",
                        "3. Kết luận: Chọn B (On the shelf in the copy room)."
                    ]
                },
                {
                    audioScript: "Why was the client presentation postponed? A. At the main post office. B. Because the projector was being repaired. C. I bought a birthday present.",
                    q: "🎧 [Part 2: Wh- Question] Why was the client presentation postponed?",
                    options: [
                        "A. At the main post office.",
                        "B. Because the projector was being repaired.",
                        "C. I bought a birthday present."
                    ],
                    ans: 1,
                    steps: [
                        "1. Nhận diện câu hỏi: 'Why' (Tại sao buổi thuyết trình bị hoãn?).",
                        "2. Tránh bẫy đồng âm: Loại A (chứa từ 'post') và C (chứa từ 'present').",
                        "3. Kết luận: Chọn B (Vì máy chiếu đang được sửa chữa)."
                    ]
                },
                {
                    audioScript: "Would you like to review the sales figures before the conference? A. Sure, let's look over them now. B. The conference was last month. C. About twenty dollars.",
                    q: "🎧 [Part 2: Lựa chọn & Đề nghị] Would you like to review the sales figures before the conference?",
                    options: [
                        "A. Sure, let's look over them now.",
                        "B. The conference was last month.",
                        "C. About twenty dollars."
                    ],
                    ans: 0,
                    steps: [
                        "1. Lời đề nghị: 'Would you like to review...'.",
                        "2. Phản hồi phù hợp: Chọn A (Sure, let's look over them now - Chắc chắn rồi, cùng xem qua nhé)."
                    ]
                },
                {
                    audioScript: "The printer on the fourth floor seems to be jammed again. A. I already submitted my report. B. There is another one down the hall. C. Printing fifty copies.",
                    q: "🎧 [Part 2: Câu trần thuật] The printer on the fourth floor seems to be jammed again.",
                    options: [
                        "A. I already submitted my report.",
                        "B. There is another one down the hall.",
                        "C. Printing fifty copies."
                    ],
                    ans: 1,
                    steps: [
                        "1. Câu trần thuật thông báo máy in bị kẹt.",
                        "2. Hướng xử lý logic: B (Có một chiếc khác ở cuối hành lang) đưa ra giải pháp thay thế hợp lý nhất."
                    ]
                }
            ],
            listening: [],
            listening_part3: [
                {
                    audioScript: "Woman: Hi Daniel, did the supplier confirm the delivery date for the new office chairs? Man: Yes, they will arrive this Thursday morning, right before our client workshop.",
                    passage: "<strong>🎧 Transcript Part 3:</strong><br><strong>W:</strong> Hi Daniel, did the supplier confirm the delivery date for the new office chairs?<br><strong>M:</strong> Yes, they will arrive this Thursday morning, right before our client workshop.",
                    q: "When are the new office chairs scheduled to arrive?",
                    options: ["A. On Tuesday afternoon", "B. On Thursday morning", "C. Next Monday", "D. After the client workshop"],
                    ans: 1,
                    steps: [
                        "1. Từ khóa câu hỏi: 'When ... new office chairs scheduled to arrive'.",
                        "2. Nghe thông tin từ người đàn ông: 'they will arrive this Thursday morning'.",
                        "3. Kết luận: Chọn B."
                    ]
                }
            ],
            listening_part4: [
                {
                    audioScript: "Attention all passengers waiting at Gate 14. Due to a mechanical inspection, Flight 402 to Seattle will be delayed by thirty minutes.",
                    passage: "<strong>🎧 Transcript Part 4 (Airport Announcement):</strong><br>Attention all passengers waiting at Gate 14. Due to a mechanical inspection, Flight 402 to Seattle will be delayed by 30 minutes.",
                    q: "Why is Flight 402 delayed?",
                    options: ["A. Severe weather conditions", "B. A mechanical inspection", "C. Late arrival of the crew", "D. Gate reassignment"],
                    ans: 1,
                    steps: [
                        "1. Từ khóa câu hỏi: 'Why is Flight 402 delayed?'.",
                        "2. Bắt cụm chỉ nguyên nhân 'Due to a mechanical inspection' (Do kiểm tra kỹ thuật).",
                        "3. Kết luận: Chọn B."
                    ]
                }
            ],
            reading: [
                {
                    q: "[Part 5] Customers who purchase more than three items online are _______ for free express shipping.",
                    options: ["A. eligible", "B. eligibility", "C. eligibly", "D. eligibleness"],
                    ans: 0,
                    steps: [
                        "1. Vị trí chỗ trống: Đứng sau động từ to-be 'are' và trước giới từ 'for'.",
                        "2. Cấu trúc Collocation TOEIC: 'be eligible for + Noun/V-ing' (đủ điều kiện hưởng cái gì).",
                        "3. Kết luận: Chọn A (eligible)."
                    ]
                }
            ],
            reading_part6: [
                {
                    passage: "<strong>To:</strong> All Staff<br><strong>From:</strong> Human Resources<br><strong>Subject:</strong> Annual Health Checkup<br><br>Please be reminded that the annual medical examination will be held on November 12. All full-time employees are required to register for a time slot online. _______, please bring your employee ID card to the clinic on the 3rd floor.",
                    q: "Chọn từ/cụm từ nối phù hợp nhất điền vào chỗ trống trong email trên:",
                    options: ["A. However", "B. In addition", "C. Otherwise", "D. For instance"],
                    ans: 1,
                    steps: [
                        "1. Phân tích mạch văn: Câu trước yêu cầu đăng ký khung giờ online, câu sau nhắc mang theo thẻ nhân viên.",
                        "2. Xét nghĩa: Hai câu bổ sung thêm thông tin hướng dẫn cùng chiều.",
                        "3. Kết luận: Chọn B (In addition = Ngoài ra / Thêm vào đó)."
                    ]
                }
            ],
            reading_part7: [
                {
                    passage: "<strong>MEMORANDUM</strong><br><strong>To:</strong> Sales Department Staff<br><strong>From:</strong> Kevin Brooks, Facilities Manager<br><strong>Date:</strong> October 14<br>Starting this Saturday, the north parking garage will be closed for repainting and lighting upgrades. During this two-day period, employees may use the visitor parking lot on Elm Street at no cost.",
                    q: "According to the memo, where can employees park this weekend?",
                    options: [
                        "A. In the north parking garage",
                        "B. In the underground basement",
                        "C. In the visitor lot on Elm Street",
                        "D. Across from the train station"
                    ],
                    ans: 2,
                    steps: [
                        "1. Xác định từ khóa: 'where can employees park this weekend'.",
                        "2. Đối chiếu câu cuối bài đọc: 'During this two-day period, employees may use the visitor parking lot on Elm Street'.",
                        "3. Kết luận: Chọn C."
                    ]
                }
            ],
            mock: [
                {
                    q: "[Mock Test 2026 - Q101] The new accounting software has _______ reduced the time needed to process monthly payroll.",
                    options: ["A. significant", "B. significance", "C. significantly", "D. signify"],
                    ans: 2,
                    steps: [
                        "1. Vị trí chỗ trống: Nằm giữa trợ động từ 'has' và động từ chính 'reduced'.",
                        "2. Xét ngữ pháp: Cần một Trạng từ (Adverb) đuôi '-ly' bổ nghĩa cho động từ 'reduced'.",
                        "3. Kết luận: Chọn C (significantly)."
                    ]
                }
            ]
        };

        // 4. LUYỆN NGHE CHÉP NỘI BỘ - UNLIMITED LESSONS (CEFR A1 -> C2)
        // =========================================================================
        const dictationDatabase = {
            a1: {
                badge: 'Nghe chép · CEFR A1 (Sơ cấp)',
                lessons: [
                    {
                        title: 'Bài 1: Lời chào & Tự giới thiệu (A1 Starter)',
                        sentences: [
                            {
                                en: "Hello, my name is David and I am from California.",
                                ipa: "/həˈloʊ maɪ neɪm ɪz ˈdeɪvɪd ænd aɪ æm frʌm ˌkælɪˈfɔːrnjə/",
                                vi: "Xin chào, tôi tên là David và tôi đến từ California."
                            },
                            {
                                en: "Nice to meet you, welcome to our city.",
                                ipa: "/naɪs tuː miːt juː ˈwelkəm tuː ˈaʊər ˈsɪti/",
                                vi: "Rất vui được gặp bạn, chào mừng bạn đến với thành phố của chúng tôi."
                            },
                            {
                                en: "I have a small cat and she likes sleeping in the garden.",
                                ipa: "/aɪ hæv ə smɔːl kæt ænd ʃiː laɪks ˈsliːpɪŋ ɪn ðə ˈɡɑːrdn/",
                                vi: "Tôi có một chú mèo nhỏ và nó thích ngủ trong vườn."
                            },
                            {
                                en: "Where is the nearest bus station, please?",
                                ipa: "/wer ɪz ðə ˈnɪrɪst bʌs ˈsteɪʃn pliːz/",
                                vi: "Làm ơn cho tôi hỏi trạm xe buýt gần nhất ở đâu ạ?"
                            }
                        ]
                    },
                    {
                        title: 'Bài 2: Mua sắm & Thói quen hàng ngày (A1 Daily)',
                        sentences: [
                            {
                                en: "How much does a cup of green tea cost?",
                                ipa: "/haʊ mʌtʃ dʌz ə kʌp əv ɡriːn tiː kɔːst/",
                                vi: "Một tách trà xanh này giá bao nhiêu tiền vậy?"
                            },
                            {
                                en: "I usually wake up at six o'clock every morning.",
                                ipa: "/aɪ ˈjuːʒuəli weɪk ʌp æt sɪks əˈklɑːk ˈevri ˈmɔːrnɪŋ/",
                                vi: "Tôi thường thức dậy lúc sáu giờ mỗi buổi sáng."
                            },
                            {
                                en: "She drinks fresh milk and eats bread for breakfast.",
                                ipa: "/ʃiː drɪŋks freʃ mɪlk ænd iːts bred fɔːr ˈbrekfəst/",
                                vi: "Cô ấy uống sữa tươi và ăn bánh mì cho bữa sáng."
                            }
                        ]
                    }
                ]
            },
            a2: {
                badge: 'Nghe chép · CEFR A2 (Cơ bản)',
                lessons: [
                    {
                        title: 'Bài 1: Gọi món tại nhà hàng & Đi lại (A2 Routine)',
                        sentences: [
                            {
                                en: "Could we have a table for two near the window, please?",
                                ipa: "/kʊd wiː hæv ə ˈteɪbl fɔːr tuː nɪr ðə ˈwɪndoʊ pliːz/",
                                vi: "Làm ơn cho chúng tôi một bàn cho hai người gần cửa sổ được không?"
                            },
                            {
                                en: "The train to London departs from platform four in ten minutes.",
                                ipa: "/ðə treɪn tuː ˈlʌndən dɪˈpɑːrts frʌm ˈplætfɔːrm fɔːr ɪn ten ˈmɪnɪts/",
                                vi: "Chuyến tàu đi London sẽ khởi hành từ sân ga số bốn trong mười phút nữa."
                            },
                            {
                                en: "I forgot to bring my umbrella, so I got wet in the rain.",
                                ipa: "/aɪ fərˈɡɑːt tuː brɪŋ maɪ ʌmˈbrelə soʊ aɪ ɡɑːt wet ɪn ðə reɪn/",
                                vi: "Tôi quên mang theo ô nên đã bị ướt trong cơn mưa."
                            }
                        ]
                    },
                    {
                        title: 'Bài 2: Kế hoạch cuối tuần & Du lịch (A2 Travel)',
                        sentences: [
                            {
                                en: "We are planning to visit the history museum this Saturday afternoon.",
                                ipa: "/wiː ɑːr ˈplænɪŋ tuː ˈvɪzɪt ðə ˈhɪstri mjuˈziːəm ðɪs ˈsætərdeɪ ˌæftərˈnuːn/",
                                vi: "Chúng tôi đang lên kế hoạch đi tham quan bảo tàng lịch sử vào chiều thứ Bảy này."
                            },
                            {
                                en: "Can you recommend a quiet hotel near the city center?",
                                ipa: "/kæn juː ˌrekəˈmend ə ˈkwaɪət hoʊˈtel nɪr ðə ˈsɪti ˈsentər/",
                                vi: "Bạn có thể giới thiệu một khách sạn yên tĩnh gần trung tâm thành phố không?"
                            }
                        ]
                    }
                ]
            },
            b1: {
                badge: 'Nghe chép · CEFR B1 (Trung cấp TOEIC 500-650)',
                lessons: [
                    {
                        title: 'Bài 1: Lịch làm việc công sở & Đặt hẹn (B1 Workplace)',
                        sentences: [
                            {
                                en: "The marketing director would like to reschedule the presentation to next Tuesday.",
                                ipa: "/ðə ˈmɑːrkɪtɪŋ dəˈrektər wʊd laɪk tuː ˌriːˈskedʒuːl ðə ˌpreznˈteɪʃn tuː nekst ˈtuːzdeɪ/",
                                vi: "Giám đốc tiếp thị muốn dời lại buổi thuyết trình sang thứ Ba tuần sau."
                            },
                            {
                                en: "Please make sure that all invoices are submitted before the end of the month.",
                                ipa: "/pliːz meɪk ʃʊr ðæt ɔːl ˈɪnvɔɪsɪz ɑːr səbˈmɪtɪd bɪˈfɔːr ði end əv ðə mʌnθ/",
                                vi: "Vui lòng đảm bảo rằng tất cả hóa đơn được nộp trước khi hết tháng."
                            },
                            {
                                en: "Customer feedback indicates that the new software is very easy to navigate.",
                                ipa: "/ˈkʌstəmər ˈfiːdbæk ˈɪndɪkeɪts ðæt ðə nuː ˈsɔːftwer ɪz ˈveri ˈiːzi tuː ˈnævɪɡeɪt/",
                                vi: "Phản hồi từ khách hàng cho thấy phần mềm mới rất dễ điều hướng."
                            }
                        ]
                    }
                ]
            },
            b2: {
                badge: 'Nghe chép · CEFR B2 (Trung cao TOEIC 650-800)',
                lessons: [
                    {
                        title: 'Bài 1: Chiến lược kinh doanh & Đàm phán hợp đồng (B2 Professional)',
                        sentences: [
                            {
                                en: "Despite fluctuating market conditions, our quarterly revenue surpassed expectations by fifteen percent.",
                                ipa: "/dɪˈspaɪt ˈflʌktʃueɪtɪŋ ˈmɑːrkɪt kənˈdɪʃnz ˈaʊər ˈkwɔːrtərli ˈrevənuː sərˈpæst ˌekspekˈteɪʃnz baɪ ˌfɪfˈtiːn pərˈsent/",
                                vi: "Bất chấp điều kiện thị trường biến động, doanh thu hàng quý của chúng tôi đã vượt kỳ vọng 15%."
                            },
                            {
                                en: "Legal representatives from both firms are currently finalizing the non-disclosure agreement.",
                                ipa: "/ˈliːɡl ˌreprɪˈzentətɪvz frʌm boʊθ fɜːrmz ɑːr ˈkɜːrəntli ˈfaɪnəlaɪzɪŋ ðə nɑːn dɪˈskloʊʒər əˈɡriːmənt/",
                                vi: "Đại diện pháp lý của hai công ty hiện đang hoàn tất thỏa thuận không tiết lộ thông tin."
                            },
                            {
                                en: "Implementing eco-friendly packaging significantly reduced transportation costs and carbon emissions.",
                                ipa: "/ˈɪmplɪmentɪŋ ˌiːkoʊ ˈfrendli ˈpækɪdʒɪŋ sɪɡˈnɪfɪkəntli rɪˈduːst ˌtrænspərˈteɪʃn kɔːsts ænd ˈkɑːrbən ɪˈmɪʃnz/",
                                vi: "Việc áp dụng bao bì thân thiện với môi trường đã giúp giảm đáng kể chi phí vận chuyển và lượng phát thải carbon."
                            }
                        ]
                    }
                ]
            },
            c1: {
                badge: 'Nghe chép · CEFR C1 (Cao cấp TOEIC 800+)',
                lessons: [
                    {
                        title: 'Bài 1: Kinh tế vĩ mô & Điều hành cấp cao (C1 Advanced)',
                        sentences: [
                            {
                                en: "The monetary committee decided to raise benchmark interest rates to curb persistent inflationary pressures.",
                                ipa: "/ðə ˈmɑːnɪteri kəˈmɪti dɪˈsaɪdɪd tuː reɪz ˈbentʃmɑːrk ˈɪntrəst reɪts tuː kɜːrb pərˈsɪstənt ɪnˈfleɪʃəneri ˈpreʃərz/",
                                vi: "Ủy ban tiền tệ đã quyết định nâng lãi suất cơ bản nhằm kiềm chế áp lực lạm phát dai dẳng."
                            },
                            {
                                en: "Pioneering technological breakthroughs necessitates considerable venture capital alongside rigorous scientific validation.",
                                ipa: "/ˌpaɪəˈnɪrɪŋ ˌteknəˈlɑːdʒɪkl ˈbreɪkθruːz nəˈsesɪteɪts kənˈsɪdərəbl ˈventʃər ˈkæpɪtl əˈlɔːŋsaɪd ˈrɪɡərəs ˌsaɪənˈtɪfɪk ˌvælɪˈdeɪʃn/",
                                vi: "Những đột phá công nghệ tiên phong đòi hỏi nguồn vốn đầu tư mạo hiểm đáng kể cùng với quá trình thẩm định khoa học nghiêm ngặt."
                            }
                        ]
                    }
                ]
            },
            c2: {
                badge: 'Nghe chép · CEFR C2 (Thành thạo nâng cao)',
                lessons: [
                    {
                        title: 'Bài 1: Hùng biện, Triết luận & Diễn ngôn bản xứ (C2 Mastery)',
                        sentences: [
                            {
                                en: "The keynote speaker eloquently elucidated how paradoxical economic paradigms inadvertently exacerbate socioeconomic disparities.",
                                ipa: "/ðə ˈkiːnoʊt ˈspiːkər ˈeləkwəntli ɪˈluːsɪdeɪtɪd haʊ ˌpærəˈdɑːksɪkl ˌiːkəˈnɑːmɪk ˈpærədaɪmz ˌɪnədˈvɜːrtntli ɪɡˈzæsərbeɪt ˌsoʊsioʊˌekəˈnɑːmɪk dɪˈspærətiz/",
                                vi: "Diễn giả chính đã làm sáng tỏ một cách hùng hồn việc các mô hình kinh tế nghịch lý đã vô tình làm trầm trọng thêm sự bất bình đẳng kinh tế - xã hội."
                            },
                            {
                                en: "Far from being mere happenstance, their sustained preponderance stemmed from an unrelenting adherence to operational excellence.",
                                ipa: "/fɑːr frʌm ˈbiːɪŋ mɪr ˈhæpnhæns ðer səˈsteɪnd prɪˈpɑːndərəns stemd frʌm ən ˌʌnrɪˈlentɪŋ ədˈhɪrəns tuː ˌɑːpəˈreɪʃənl ˈeksələns/",
                                vi: "Hoàn toàn không phải sự may rủi ngẫu nhiên, ưu thế vượt trội bền vững của họ bắt nguồn từ sự tuân thủ không ngừng nghỉ đối với sự xuất sắc trong vận hành."
                            }
                        ]
                    }
                ]
            },
            toeic: {
                badge: 'TOEIC Listening Dictation',
                lessons: [
                    {
                        title: 'Bài 1: Đặt lịch họp & Thông báo công sở (TOEIC Part 2 & 3)',
                        sentences: [
                            {
                                en: "Could you please send me the updated sales report by Friday afternoon?",
                                ipa: "/kʊd juː pliːz send miː ði ʌpˈdeɪtɪd seɪlz rɪˈpɔːrt baɪ ˈfraɪdeɪ ˌæftərˈnuːn/",
                                vi: "Bạn có thể vui lòng gửi cho tôi báo cáo bán hàng đã cập nhật trước chiều thứ Sáu được không?"
                            },
                            {
                                en: "The quarterly board meeting has been postponed until next Wednesday.",
                                ipa: "/ðə ˈkwɔːrtərli bɔːrd ˈmiːtɪŋ hæz biːn poʊstˈpoʊnd ənˈtɪl nekst ˈwenzdeɪ/",
                                vi: "Cuộc họp hội đồng quản trị hàng quý đã bị hoãn lại cho đến thứ Tư tuần sau."
                            },
                            {
                                en: "All visitors must present a photo identification card at the security desk.",
                                ipa: "/ɔːl ˈvɪzɪtərz mʌst prɪˈzent ə ˈfoʊtoʊ aɪˌdentɪfɪˈkeɪʃn kɑːrd æt ðə sɪˈkjʊrəti desk/",
                                vi: "Tất cả khách tham quan phải xuất trình thẻ căn cước có ảnh tại bàn an ninh."
                            },
                            {
                                en: "We offer a ten percent discount on all bulk orders over fifty items.",
                                ipa: "/wiː ˈɔːfər ə ten pərˈsent ˈdɪskaʊnt ɑːn ɔːl bʌlk ˈɔːrdərz ˈoʊvər ˈfɪfti ˈaɪtəmz/",
                                vi: "Chúng tôi giảm giá 10% cho tất cả các đơn đặt hàng số lượng lớn trên 50 sản phẩm."
                            },
                            {
                                en: "Should you have any further questions, please contact our customer service department.",
                                ipa: "/ʃʊd juː hæv ˈeni ˈfɜːrðər ˈkwestʃənz pliːz ˈkɑːntækt ˈaʊər ˈkʌstəmər ˈsɜːrvɪs dɪˈpɑːrtmənt/",
                                vi: "Nếu bạn có bất kỳ câu hỏi nào thêm, vui lòng liên hệ bộ phận chăm sóc khách hàng của chúng tôi."
                            }
                        ]
                    },
                    {
                        title: 'Bài 2: Tuyển dụng Nhân sự & Phỏng vấn (TOEIC Part 3)',
                        sentences: [
                            {
                                en: "The human resources director will interview three candidates this afternoon.",
                                ipa: "/ðə ˈhjuːmən ˈriːsɔːrsɪz dəˈrektər wɪl ˈɪntərvjuː θriː ˈkændɪdeɪts ðɪs ˌæftərˈnuːn/",
                                vi: "Giám đốc nhân sự sẽ phỏng vấn ba ứng viên vào chiều nay."
                            },
                            {
                                en: "Applicants are required to submit two letters of recommendation with their resume.",
                                ipa: "/ˈæplɪkənts ɑːr rɪˈkwaɪərd tuː səbˈmɪt tuː ˈletərz əv ˌrekəmenˈdeɪʃn wɪð ðer ˈrezəmeɪ/",
                                vi: "Các ứng viên được yêu cầu nộp hai thư giới thiệu kèm theo sơ yếu lý lịch."
                            },
                            {
                                en: "New employees must attend the orientation session in Conference Room B.",
                                ipa: "/nuː ɪmˈplɔɪiːz mʌst əˈtend ði ˌɔːriənˈteɪʃn ˈseʃn ɪn ˈkɑːnfərəns ruːm biː/",
                                vi: "Nhân viên mới phải tham dự buổi định hướng tại Phòng Hội nghị B."
                            },
                            {
                                en: "Our company provides comprehensive health insurance and paid annual leave.",
                                ipa: "/ˈaʊər ˈkʌmpəni prəˈvaɪdz ˌkɑːmprɪˈhensɪv helθ ɪnˈʃʊrəns ænd peɪd ˈænjuəl liːv/",
                                vi: "Công ty chúng tôi cung cấp bảo hiểm y tế toàn diện và nghỉ phép năm có lương."
                            },
                            {
                                en: "Ms. Davis was promoted to regional sales manager after five years of dedicated service.",
                                ipa: "/mɪz ˈdeɪvɪs wəz prəˈmoʊtɪd tuː ˈriːdʒənl seɪlz ˈmænɪdʒər ˈæftər faɪv jɪrz əv ˈdedɪkeɪtɪd ˈsɜːrvɪs/",
                                vi: "Cô Davis đã được thăng chức lên quản lý bán hàng khu vực sau 5 năm cống hiến."
                            }
                        ]
                    },
                    {
                        title: 'Bài 3: Đặt vé máy bay, Khách sạn & Công tác (TOEIC Part 4)',
                        sentences: [
                            {
                                en: "Flight two zero four to Tokyo has been delayed due to severe weather conditions.",
                                ipa: "/flaɪt tuː ˈzɪroʊ fɔːr tuː ˈtoʊkioʊ hæz biːn dɪˈleɪd duː tuː sɪˈvɪr ˈweðər kənˈdɪʃnz/",
                                vi: "Chuyến bay 204 đi Tokyo đã bị hoãn do điều kiện thời tiết khắc nghiệt."
                            },
                            {
                                en: "Passengers with boarding passes in Group A may now proceed to Gate Twelve.",
                                ipa: "/ˈpæsɪndʒərz wɪð ˈbɔːrdɪŋ ˈpæsɪz ɪn ɡruːp eɪ meɪ naʊ prəˈsiːd tuː ɡeɪt twelv/",
                                vi: "Hành khách có thẻ lên máy bay thuộc Nhóm A hiện có thể di chuyển ra Cổng số 12."
                            },
                            {
                                en: "Complimentary shuttle buses run between the airport terminal and the hotel every twenty minutes.",
                                ipa: "/ˌkɑːmplɪˈmentri ˈʃʌtl ˈbʌsɪz rʌn bɪˈtwiːn ði ˈerpɔːrt ˈtɜːrmɪnl ænd ðə hoʊˈtel ˈevri ˈtwenti ˈmɪnɪts/",
                                vi: "Xe buýt đưa đón miễn phí chạy giữa nhà ga sân bay và khách sạn mỗi 20 phút."
                            },
                            {
                                en: "Please keep your receipt if you wish to claim travel expense reimbursement.",
                                ipa: "/pliːz kiːp jʊr rɪˈsiːt ɪf juː wɪʃ tuː kleɪm ˈtrævl ɪkˈspens ˌriːɪmˈbɜːrsmənt/",
                                vi: "Vui lòng giữ lại biên lai nếu bạn muốn yêu cầu hoàn trả chi phí đi công tác."
                            }
                        ]
                    },
                    {
                        title: 'Bài 4: Giao hàng, Kho bãi & Hóa đơn (TOEIC Logistics)',
                        sentences: [
                            {
                                en: "The replacement parts you ordered were shipped via express courier this morning.",
                                ipa: "/ðə rɪˈpleɪsmənt pɑːrts juː ˈɔːrdərd wɜːr ʃɪpt ˈvaɪə ɪkˈspres ˈkʊriər ðɪs ˈmɔːrnɪŋ/",
                                vi: "Các linh kiện thay thế bạn đặt đã được gửi qua chuyển phát nhanh vào sáng nay."
                            },
                            {
                                en: "We apologize for the billing error on your monthly statement.",
                                ipa: "/wiː əˈpɑːlədʒaɪz fɔːr ðə ˈbɪlɪŋ ˈerər ɑːn jʊr ˈmʌnθli ˈsteɪtmənt/",
                                vi: "Chúng tôi xin lỗi vì sai sót thanh toán trên bảng sao kê hàng tháng của bạn."
                            },
                            {
                                en: "All warehouse staff must wear protective helmets and safety vests at all times.",
                                ipa: "/ɔːl ˈwerhaʊs stæf mʌst wer prəˈtektɪv ˈhelmɪts ænd ˈseɪfti vests æt ɔːl taɪmz/",
                                vi: "Tất cả nhân viên kho phải đội mũ bảo hộ và mặc áo phản quang mọi lúc."
                            }
                        ]
                    }
                ]
            },
            stories: {
                badge: 'Nghe chép · Truyện ngắn',
                lessons: [
                    {
                        title: 'Bài 1: A Cup of Coffee at the Train Station',
                        sentences: [
                            {
                                en: "Every morning, David buys a hot cup of coffee before catching the seven thirty train.",
                                ipa: "/ˈevri ˈmɔːrnɪŋ ˈdeɪvɪd baɪz ə hɑːt kʌp əv ˈkɔːfi bɪˈfɔːr ˈkætʃɪŋ ðə ˈsevn ˈθɜːrti treɪn/",
                                vi: "Mỗi buổi sáng, David đều mua một ly cà phê nóng trước khi bắt chuyến tàu lúc 7 giờ 30."
                            },
                            {
                                en: "One rainy Tuesday, he realized that he had left his wallet on the kitchen table.",
                                ipa: "/wʌn ˈreɪni ˈtuːzdeɪ hiː ˈriːəlaɪzd ðæt hiː hæd left hɪz ˈwɑːlɪt ɑːn ðə ˈkɪtʃɪn ˈteɪbl/",
                                vi: "Vào một ngày thứ Ba mưa tầm tã, anh nhận ra mình đã để quên ví trên bàn bếp."
                            },
                            {
                                en: "A kind stranger standing behind him smiled and paid for his morning coffee.",
                                ipa: "/ə kaɪnd ˈstreɪndʒər ˈstændɪŋ bɪˈhaɪnd hɪm smaɪld ænd peɪd fɔːr hɪz ˈmɔːrnɪŋ ˈkɔːfi/",
                                vi: "Một người lạ tốt bụng đứng phía sau anh đã mỉm cười và trả tiền cho ly cà phê sáng của anh."
                            }
                        ]
                    },
                    {
                        title: 'Bài 2: The Lost Puppy in the Park',
                        sentences: [
                            {
                                en: "While walking through the city park on Sunday, Anna heard a soft sound near the bushes.",
                                ipa: "/waɪl ˈwɔːkɪŋ θruː ðə ˈsɪti pɑːrk ɑːn ˈsʌndeɪ ˈænə hɜːrd ə sɔːft saʊnd nɪr ðə ˈbʊʃɪz/",
                                vi: "Khi đang đi dạo qua công viên thành phố vào Chủ nhật, Anna nghe thấy một âm thanh nhỏ gần bụi cây."
                            },
                            {
                                en: "She found a little golden puppy wearing a blue collar with a phone number on it.",
                                ipa: "/ʃiː faʊnd ə ˈlɪtl ˈɡoʊldən ˈpʌpi ˈwerɪŋ ə bluː ˈkɑːlər wɪð ə foʊn ˈnʌmbər ɑːn ɪt/",
                                vi: "Cô tìm thấy một chú chó con màu vàng đeo vòng cổ màu xanh có ghi số điện thoại trên đó."
                            },
                            {
                                en: "Within thirty minutes, the grateful owner arrived and thanked Anna warmly.",
                                ipa: "/wɪˈðɪn ˈθɜːrti ˈmɪnɪts ðə ˈɡreɪtfl ˈoʊnər əˈraɪvd ænd θæŋkt ˈænə ˈwɔːrmli/",
                                vi: "Trong vòng 30 phút, người chủ biết ơn đã tới nơi và cảm ơn Anna nồng nhiệt."
                            }
                        ]
                    }
                ]
            },
            daily: {
                badge: 'Nghe chép · Hội thoại hằng ngày',
                lessons: [
                    {
                        title: 'Bài 1: Rescheduling an Appointment',
                        sentences: [
                            {
                                en: "I am calling to see if we could reschedule our dental appointment for tomorrow.",
                                ipa: "/aɪ æm ˈkɔːlɪŋ tuː siː ɪf wiː kʊd ˌriːˈskedʒuːl ˈaʊər ˈdentl əˈpɔɪntmənt fɔːr təˈmɔːroʊ/",
                                vi: "Tôi gọi để xem liệu chúng ta có thể dời lịch hẹn khám răng vào ngày mai được không."
                            },
                            {
                                en: "Dr. Miller has an opening at three o'clock on Thursday afternoon.",
                                ipa: "/ˈdɑːktər ˈmɪlər hæz ən ˈoʊpənɪŋ æt θriː əˈklɑːk ɑːn ˈθɜːrzdeɪ ˌæftərˈnuːn/",
                                vi: "Bác sĩ Miller có một khung giờ trống lúc 3 giờ chiều thứ Năm."
                            },
                            {
                                en: "That time works perfectly for me, so please put me down for Thursday.",
                                ipa: "/ðæt taɪm wɜːrks ˈpɜːrfɪktli fɔːr miː soʊ pliːz pʊt miː daʊn fɔːr ˈθɜːrzdeɪ/",
                                vi: "Thời gian đó hoàn toàn phù hợp với tôi, vì vậy vui lòng xếp lịch cho tôi vào thứ Năm nhé."
                            }
                        ]
                    },
                    {
                        title: 'Bài 2: Returning a Defective Jacket',
                        sentences: [
                            {
                                en: "Excuse me, I bought this winter jacket yesterday, but the zipper is broken.",
                                ipa: "/ɪkˈskjuːz miː aɪ bɔːt ðɪs ˈwɪntər ˈdʒækɪt ˈjestərdeɪ bʌt ðə ˈzɪpər ɪz ˈbroʊkən/",
                                vi: "Xin lỗi, tôi đã mua chiếc áo khoác mùa đông này hôm qua nhưng khóa kéo bị hỏng."
                            },
                            {
                                en: "Would you like a full refund or would you prefer to exchange it for a new one?",
                                ipa: "/wʊd juː laɪk ə fʊl ˈriːfʌnd ɔːr wʊd juː prɪˈfɜːr tuː ɪksˈtʃeɪndʒ ɪt fɔːr ə nuː wʌn/",
                                vi: "Bạn muốn được hoàn tiền toàn bộ hay muốn đổi sang một chiếc mới?"
                            }
                        ]
                    }
                ]
            },
            ielts: {
                badge: 'Nghe chép · IELTS Listening',
                lessons: [
                    {
                        title: 'Bài 1: University Library Orientation',
                        sentences: [
                            {
                                en: "Undergraduate students may borrow up to twelve books for a period of three weeks.",
                                ipa: "/ˌʌndərˈɡrædʒuət ˈstuːdnts meɪ ˈbɑːroʊ ʌp tuː twelv bʊks fɔːr ə ˈpɪriəd əv θriː wiːks/",
                                vi: "Sinh viên đại học có thể mượn tối đa 12 cuốn sách trong thời hạn 3 tuần."
                            },
                            {
                                en: "The digital archive is located on the third floor next to the computer lab.",
                                ipa: "/ðə ˈdɪdʒɪtl ˈɑːrkaɪv ɪz ˈloʊkeɪtɪd ɑːn ðə θɜːrd flɔːr nekst tuː ðə kəmˈpjuːtər læb/",
                                vi: "Kho lưu trữ kỹ thuật số nằm ở tầng ba cạnh phòng máy tính."
                            },
                            {
                                en: "Late returns will incur a fine of fifty cents per day for each overdue item.",
                                ipa: "/leɪt rɪˈtɜːrnz wɪl ɪnˈkɜːr ə faɪn əv ˈfɪfti sents pɜːr deɪ fɔːr iːtʃ ˌoʊvərˈduː ˈaɪtəm/",
                                vi: "Trả sách trễ sẽ chịu mức phạt 50 xu mỗi ngày cho từng cuốn quá hạn."
                            }
                        ]
                    }
                ]
            },
            ted: {
                badge: 'Nghe chép · Bài nói ngắn',
                lessons: [
                    {
                        title: 'Bài 1: The Power of Small Daily Habits',
                        sentences: [
                            {
                                en: "Improving by just one percent every day leads to remarkable long term results.",
                                ipa: "/ɪmˈpruːvɪŋ baɪ dʒʌst wʌn pərˈsent ˈevri deɪ liːdz tuː rɪˈmɑːrkəbl lɔːŋ tɜːrm rɪˈzʌlts/",
                                vi: "Chỉ cần tốt hơn 1% mỗi ngày sẽ dẫn đến những kết quả dài hạn đáng kinh ngạc."
                            },
                            {
                                en: "Consistency is far more important than intensity when learning a new language.",
                                ipa: "/kənˈsɪstənsi ɪz fɑːr mɔːr ɪmˈpɔːrtnt ðæn ɪnˈtensəti wen ˈlɜːrnɪŋ ə nuː ˈlæŋɡwɪdʒ/",
                                vi: "Sự kiên trì đều đặn quan trọng hơn rất nhiều so với cường độ cao nhất thời khi học một ngôn ngữ mới."
                            }
                        ]
                    }
                ]
            }
        };

        // Extra Infinite Sentence Bank to inject whenever user clicks "+ Nạp thêm 10 câu mới"
        const infiniteDictationPool = [
            { en: "Please review the attached contract and return a signed copy by tomorrow morning.", ipa: "/pliːz rɪˈvjuː ði əˈtætʃt ˈkɑːntrækt ænd rɪˈtɜːrn ə saɪnd ˈkɑːpi baɪ təˈmɔːroʊ ˈmɔːrnɪŋ/", vi: "Vui lòng xem lại hợp đồng đính kèm và gửi lại bản có chữ ký trước sáng mai." },
            { en: "The annual shareholders meeting will take place at the Grand Ballroom in December.", ipa: "/ði ˈænjuəl ˈʃerhoʊldərz ˈmiːtɪŋ wɪl teɪk pleɪs æt ðə ɡrænd ˈbɔːlruːm ɪn dɪˈsembər/", vi: "Cuộc họp cổ đông thường niên sẽ diễn ra tại phòng Khánh tiết Lớn vào tháng 12." },
            { en: "Due to road construction, commuters are advised to take an alternative route.", ipa: "/duː tuː roʊd kənˈstrʌkʃn kəˈmjuːtərz ɑːr ədˈvaɪzd tuː teɪk ən ɔːlˈtɜːrnətɪv ruːt/", vi: "Do công trình làm đường, người đi làm được khuyên nên đi tuyến đường thay thế." },
            { en: "All electronic devices must be switched to silent mode during the presentation.", ipa: "/ɔːl ɪˌlekˈtrɑːnɪk dɪˈvaɪsɪz mʌst biː swɪtʃt tuː ˈsaɪlənt moʊd ˈdʊrɪŋ ðə ˌpreznˈteɪʃn/", vi: "Tất cả thiết bị điện tử phải được chuyển sang chế độ im lặng trong suốt buổi thuyết trình." },
            { en: "Our customer support team is available twenty four hours a day, seven days a week.", ipa: "/ˈaʊər ˈkʌstəmər səˈpɔːrt tiːm ɪz əˈveɪləbl ˈtwenti fɔːr ˈaʊərz ə deɪ ˈsevn deɪz ə wiːk/", vi: "Đội ngũ hỗ trợ khách hàng của chúng tôi trực 24 giờ mỗi ngày, 7 ngày một tuần." },
            { en: "The new marketing campaign helped increase online sales by thirty five percent.", ipa: "/ðə nuː ˈmɑːrkɪtɪŋ kæmˈpeɪn helpt ɪnˈkriːs ˈɑːnlaɪn seɪlz baɪ ˈθɜːrti faɪv pərˈsent/", vi: "Chiến dịch tiếp thị mới đã giúp tăng doanh số trực tuyến thêm 35%." },
            { en: "Complimentary refreshments will be served in the lobby during the intermission.", ipa: "/ˌkɑːmplɪˈmentri rɪˈfreʃmənts wɪl biː sɜːrvd ɪn ðə ˈlɑːbi ˈdʊrɪŋ ði ˌɪntərˈmɪʃn/", vi: "Đồ ăn thức uống nhẹ miễn phí sẽ được phục vụ tại sảnh trong giờ nghỉ giải lao." },
            { en: "Employees who wish to work overtime must obtain prior approval from their supervisor.", ipa: "/ɪmˈplɔɪiːz huː wɪʃ tuː wɜːrk ˈoʊvərtaɪm mʌst əbˈteɪn ˈpraɪər əˈpruːvl frʌm ðer ˈsuːpərvaɪzər/", vi: "Nhân viên muốn làm thêm giờ phải có sự chấp thuận trước từ người giám sát." },
            { en: "The warranty covers any manufacturing defects for up to two years from the purchase date.", ipa: "/ðə ˈwɔːrənti ˈkʌvərz ˈeni ˌmænjuˈfæktʃərɪŋ ˈdiːfekts fɔːr ʌp tuː tuː jɪrz frʌm ðə ˈpɜːrtʃəs deɪt/", vi: "Chế độ bảo hành chi trả cho mọi lỗi sản xuất tối đa 2 năm kể từ ngày mua." },
            { en: "We would appreciate it if you could complete our short customer satisfaction survey.", ipa: "/wiː wʊd əˈpriːʃieɪt ɪt ɪf juː kʊd kəmˈpliːt ˈaʊər ʃɔːrt ˈkʌstəmər ˌsætɪsˈfækʃn ˈsɜːrveɪ/", vi: "Chúng tôi rất cảm kích nếu bạn có thể hoàn thành bản khảo sát ngắn về mức độ hài lòng của khách hàng." }
        ];

        let currentDictCat = 'a1';
        let currentDictLessonIdx = 0;
        let currentDictIdx = 0;
        let currentDictSpeed = 0.95;
        let revealedWordIndices = new Set();

        function getActiveDictationLesson() {
            const cat = dictationDatabase[currentDictCat] || dictationDatabase.a1;
            if (!cat || !cat.lessons || cat.lessons.length === 0) return null;
            if (currentDictLessonIdx >= cat.lessons.length) currentDictLessonIdx = 0;
            return cat.lessons[currentDictLessonIdx];
        }

        function selectDictationCategory(catKey, btnEl) {
            currentDictCat = catKey;
            currentDictLessonIdx = 0;
            currentDictIdx = 0;
            revealedWordIndices.clear();
            if (btnEl) {
                document.querySelectorAll('.dict-cat-btn').forEach(b => {
                    b.className = 'dict-cat-btn px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 text-xs font-bold hover:border-indigo-400 transition';
                });
                btnEl.className = 'dict-cat-btn px-3 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-bold shadow-sm transition';
            }
            renderDictationWorkspace();
        }

        function selectDictationLesson(lessonIdx) {
            currentDictLessonIdx = lessonIdx;
            currentDictIdx = 0;
            revealedWordIndices.clear();
            renderDictationWorkspace();
            playCurrentDictationAudio();
        }

        function renderDictationLessonPills() {
            const bar = document.getElementById('dictationLessonPillsBar');
            if (!bar) return;
            const cat = dictationDatabase[currentDictCat];
            if (!cat || !cat.lessons) return;

            bar.innerHTML = cat.lessons.map((les, idx) => {
                const active = idx === currentDictLessonIdx;
                return `<button onclick="selectDictationLesson(${idx})" class="px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${active ? 'bg-indigo-600 text-white shadow-sm' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-indigo-50'}">
                    Bài ${idx + 1} (${les.sentences.length} câu)
                </button>`;
            }).join('');
        }

        function generateMoreDictationSentences() {
            const lesson = getActiveDictationLesson();
            if (!lesson) return;
            infiniteDictationPool.forEach(item => {
                if (!lesson.sentences.some(s => s.en === item.en)) {
                    lesson.sentences.push({ ...item });
                }
            });
            // Also generate dynamic variations if already added
            if (lesson.sentences.length > 12) {
                const n = lesson.sentences.length + 1;
                lesson.sentences.push({
                    en: `All department managers are requested to submit their budget proposals before the end of week ${n}.`,
                    ipa: `/ɔːl dɪˈpɑːrtmənt ˈmænɪdʒərz ɑːr rɪˈkwestɪd tuː səbˈmɪt ðer ˈbʌdʒɪt prəˈpoʊzlz/`,
                    vi: `Tất cả các trưởng bộ phận được yêu cầu nộp đề xuất ngân sách trước cuối tuần thứ ${n}.`
                });
            }
            renderDictationWorkspace();
            showToast(`⚡ Đã nạp thêm câu mới! Bài hiện tại có ${lesson.sentences.length} câu (Không giới hạn trong ngày).`);
        }

        function toggleCustomDictationCreator() {
            const box = document.getElementById('customDictationCreatorBox');
            if (box) box.classList.toggle('hidden');
        }

        function addCustomDictationSentenceToCurrentLesson() {
            const en = (document.getElementById('customDictEnInput')?.value || '').trim();
            const vi = (document.getElementById('customDictViInput')?.value || '').trim() || 'Câu tiếng Anh tự thêm để luyện nghe chép chính tả.';
            if (!en) {
                showToast('Vui lòng nhập câu tiếng Anh bạn muốn luyện nghe!');
                return;
            }
            const lesson = getActiveDictationLesson();
            if (!lesson) return;
            lesson.sentences.push({
                en: en,
                ipa: '/🔊 Phát âm chuẩn Web Speech API/',
                vi: vi
            });
            currentDictIdx = lesson.sentences.length - 1;
            revealedWordIndices.clear();
            document.getElementById('customDictEnInput').value = '';
            document.getElementById('customDictViInput').value = '';
            document.getElementById('customDictationCreatorBox').classList.add('hidden');
            renderDictationWorkspace();
            playCurrentDictationAudio();
            showToast('✨ Đã thêm câu mới vào danh sách và phát âm ngay!');
        }

        function setDictationSpeed(spd, btnEl) {
            currentDictSpeed = spd;
            document.querySelectorAll('.dict-spd-btn').forEach(b => {
                b.className = 'dict-spd-btn px-2.5 py-1 rounded-lg bg-white text-slate-600 text-xs font-bold border';
            });
            btnEl.className = 'dict-spd-btn px-2.5 py-1 rounded-lg bg-indigo-600 text-white text-xs font-bold border border-indigo-600';
            playCurrentDictationAudio();
        }

        function cleanWord(w) {
            return w.toLowerCase().replace(/[^a-z0-9']/g, '');
        }

        function renderDictationWorkspace() {
            const cat = dictationDatabase[currentDictCat];
            const lesson = getActiveDictationLesson();
            if (!cat || !lesson || !lesson.sentences[currentDictIdx]) return;

            renderDictationLessonPills();

            const badgeEl = document.getElementById('dictationTopicBadge');
            const titleEl = document.getElementById('dictationLessonTitle');
            const counterEl = document.getElementById('dictationSentenceCounter');
            const inputEl = document.getElementById('dictationInput');
            const fbBoxEl = document.getElementById('dictationFeedbackBox');

            if (badgeEl) badgeEl.textContent = cat.badge;
            if (titleEl) titleEl.textContent = lesson.title;
            if (counterEl) counterEl.textContent = `Câu ${currentDictIdx + 1} / ${lesson.sentences.length}`;
            if (inputEl) inputEl.value = '';
            if (fbBoxEl) fbBoxEl.classList.add('hidden');

            renderDictationMaskedWords();
            renderDictationSidebarList();
        }

        function renderDictationMaskedWords() {
            const maskedContainer = document.getElementById('dictationMaskedWords');
            if (!maskedContainer) return;
            const lesson = getActiveDictationLesson();
            if (!lesson) return;
            const item = lesson.sentences[currentDictIdx];
            const words = item.en.split(' ');
            const inputEl = document.getElementById('dictationInput');
            const userTypedWords = (inputEl ? inputEl.value : '')
                .trim()
                .split(/\s+/)
                .map(w => cleanWord(w));

            const html = words.map((word, idx) => {
                const targetClean = cleanWord(word);
                const isMatched = userTypedWords.includes(targetClean) || revealedWordIndices.has(idx);
                if (isMatched) {
                    return `<span class="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-extrabold transition">${word}</span>`;
                } else {
                    const stars = '*'.repeat(Math.max(3, word.length));
                    return `<span class="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 text-slate-400 border border-slate-200 dark:border-slate-700 text-xs font-mono tracking-widest">${stars}</span>`;
                }
            }).join('');

            maskedContainer.innerHTML = html;
        }

        function renderDictationSidebarList() {
            const lesson = getActiveDictationLesson();
            const listEl = document.getElementById('dictationSentenceListSidebar');
            if (!listEl || !lesson) return;
            listEl.innerHTML = lesson.sentences.map((s, idx) => {
                const active = idx === currentDictIdx;
                return `
                    <button onclick="currentDictIdx=${idx}; revealedWordIndices.clear(); renderDictationWorkspace(); playCurrentDictationAudio();" class="w-full text-left p-3 rounded-2xl border text-xs transition flex items-center justify-between ${active ? 'bg-indigo-50 border-indigo-400 text-indigo-900 font-extrabold' : 'bg-white dark:bg-slate-800 border-slate-200/80 text-slate-600 dark:text-slate-300 hover:border-indigo-300'}">
                        <span class="truncate pr-2">Câu ${idx + 1}: ${s.vi}</span>
                        <i class="fa-solid ${active ? 'fa-volume-high text-indigo-600' : 'fa-play text-slate-300'} text-xs shrink-0"></i>
                    </button>
                `;
            }).join('');
        }

        function handleDictationLiveTyping() {
            renderDictationMaskedWords();
        }

        function revealNextDictationWord() {
            const lesson = getActiveDictationLesson();
            if (!lesson) return;
            const words = lesson.sentences[currentDictIdx].en.split(' ');
            for (let i = 0; i < words.length; i++) {
                if (!revealedWordIndices.has(i)) {
                    revealedWordIndices.add(i);
                    break;
                }
            }
            renderDictationMaskedWords();
        }

        function playCurrentDictationAudio() {
            const lesson = getActiveDictationLesson();
            if (!lesson) return;
            const item = lesson.sentences[currentDictIdx];
            if (item && item.audioUrl && window.AudioService) {
                window.AudioService.setSpeed(currentDictSpeed);
                window.AudioService.playWord(item.en, 'US', { rate: currentDictSpeed, explicitAudioUrl: item.audioUrl });
            } else if (window.AudioService) {
                window.AudioService.setSpeed(currentDictSpeed);
                window.AudioService.playWord(item.en, 'US', { rate: currentDictSpeed });
            } else {
                showToast('🔇 Chưa có file thu âm người thật cho câu này (0% giọng AI).');
            }
        }

        const completedDictationKeys = new Set(JSON.parse(localStorage.getItem('toeic_completed_dictation_keys') || '[]'));

        function checkDictationSubmission() {
            const lesson = getActiveDictationLesson();
            if (!lesson) return;
            const item = lesson.sentences[currentDictIdx];
            const words = item.en.split(' ');
            words.forEach((_, idx) => revealedWordIndices.add(idx));
            renderDictationMaskedWords();

            const userRaw = (document.getElementById('dictationInput').value || '').trim();
            const isExact = (typeof normalizeDictation === 'function') ? (normalizeDictation(userRaw) === normalizeDictation(item.en)) : (cleanWord(userRaw) === cleanWord(item.en));

            const sKey = `${currentDictCat || 'default'}_${currentDictLessonIdx || 0}_${currentDictIdx}`;
            const isFirstExactMatch = isExact && !completedDictationKeys.has(sKey);
            if (isFirstExactMatch) {
                completedDictationKeys.add(sKey);
                try {
                    localStorage.setItem('toeic_completed_dictation_keys', JSON.stringify([...completedDictationKeys]));
                } catch(e) {}
                state.dictationDone++;
                state.listenDone++;
                state.xp += 10;
                state.streak = Math.max(1, state.streak);
                const dcEl = document.getElementById('dictationDoneCount');
                if (dcEl) dcEl.textContent = `${state.dictationDone} câu`;
                updateDashboardMetrics();
            }

            const fbBox = document.getElementById('dictationFeedbackBox');
            const statusLabel = document.getElementById('dictationStatusLabel');
            if (statusLabel) {
                if (isExact) {
                    statusLabel.textContent = isFirstExactMatch
                        ? '🎉 Xuất sắc! Bạn đã nghe và gõ chính xác 100%!'
                        : '🎉 Chính xác 100%! (Câu này đã được ghi nhận trước đó)';
                } else {
                    statusLabel.textContent = '⚠️ Chưa chính xác hoàn toàn. Hãy đối chiếu phiên âm IPA và các từ bên dưới để gõ lại nhé:';
                }
            }
            document.getElementById('dictationFullEn').textContent = item.en;
            document.getElementById('dictationIpa').textContent = item.ipa;
            document.getElementById('dictationVi').textContent = `Dịch nghĩa: ${item.vi}`;
            fbBox.classList.remove('hidden');
            playCurrentDictationAudio();
            if (window.StudySync && isFirstCheck) {
                window.StudySync.broadcastLearning('DICTATION_PASSED', item.en.substring(0, 30) + '...', 10);
            }
        }

        function showFullDictationAnswer() {
            const lesson = getActiveDictationLesson();
            if (!lesson) return;
            const item = lesson.sentences[currentDictIdx];
            document.getElementById('dictationInput').value = item.en;
            checkDictationSubmission();
        }

        function nextDictationSentence() {
            const lesson = getActiveDictationLesson();
            if (!lesson) return;
            if (currentDictIdx < lesson.sentences.length - 1) {
                currentDictIdx++;
            } else {
                // Automatically advance to next lesson or generate more sentences so user is NEVER limited!
                const cat = dictationDatabase[currentDictCat];
                if (currentDictLessonIdx < cat.lessons.length - 1) {
                    currentDictLessonIdx++;
                    currentDictIdx = 0;
                    showToast(`🎧 Đã chuyển sang ${cat.lessons[currentDictLessonIdx].title}!`);
                } else {
                    generateMoreDictationSentences();
                    currentDictIdx++;
                }
            }
            revealedWordIndices.clear();
            renderDictationWorkspace();
            playCurrentDictationAudio();
        }

        function prevDictationSentence() {
            const lesson = getActiveDictationLesson();
            if (!lesson) return;
            currentDictIdx = (currentDictIdx - 1 + lesson.sentences.length) % lesson.sentences.length;
            revealedWordIndices.clear();
            renderDictationWorkspace();
            playCurrentDictationAudio();
        }

        function saveDictationToTakeNote() {
            const lesson = getActiveDictationLesson();
            if (!lesson) return;
            const item = lesson.sentences[currentDictIdx];
            appendSnippetToTakeNote(
                `[Nghe chính tả] ${lesson.title}`,
                'Ngữ pháp',
                `<p><strong>🎧 Câu nghe:</strong> ${item.en}</p><p><em>Phiên âm:</em> ${item.ipa}</p><p><em>Nghĩa:</em> ${item.vi}</p><hr>`
            );
        }

        // =========================================================================
        // 5. TỪ VỰNG TRONG PHIM (YOUGLISH.COM) ENGINE
        // =========================================================================
        const movieClipsDatabase = [
            {
                word: 'schedule',
                ipa: '🇺🇸 /ˈskedʒuːl/ · 🇬🇧 /ˈʃedjuːl/',
                meaning: '(n, v) Lịch trình, tiến độ, sắp xếp lịch hẹn',
                movie: 'SUITS (SEASON 2, EPISODE 4) · US ACCENT 🇺🇸',
                en: 'We are already behind <span class="px-2 py-0.5 rounded-lg bg-amber-400 text-slate-950">schedule</span>, so let\'s finalize the contract tonight.',
                rawEn: "We are already behind schedule, so let's finalize the contract tonight.",
                vi: 'Chúng ta đã bị trễ tiến độ rồi, vì vậy hãy chốt hợp đồng ngay tối nay nhé.',
                collocations: [
                    '• <strong>behind schedule:</strong> trễ tiến độ',
                    '• <strong>ahead of schedule:</strong> vượt trước tiến độ',
                    '• <strong>on a tight schedule:</strong> lịch trình dày đặc'
                ]
            },
            {
                word: 'negotiate',
                ipa: '🇺🇸 /nɪˈɡoʊʃieɪt/ · 🇬🇧 /nɪˈɡəʊʃieɪt/',
                meaning: '(v) Đàm phán, thương lượng (hợp đồng, mức lương)',
                movie: 'THE DEVIL WEARS PRADA · US ACCENT 🇺🇸',
                en: 'Our legal team is ready to <span class="px-2 py-0.5 rounded-lg bg-amber-400 text-slate-950">negotiate</span> better terms with the supplier.',
                rawEn: 'Our legal team is ready to negotiate better terms with the supplier.',
                vi: 'Đội ngũ pháp lý của chúng tôi đã sẵn sàng đàm phán các điều khoản tốt hơn với nhà cung cấp.',
                collocations: [
                    '• <strong>negotiate a contract:</strong> đàm phán hợp đồng',
                    '• <strong>negotiate with someone:</strong> thương lượng với ai',
                    '• <strong>open to negotiation:</strong> có thể thương lượng thêm'
                ]
            },
            {
                word: 'abide by',
                ipa: '🇺🇸 /əˈbaɪd baɪ/ · 🇬🇧 /əˈbaɪd baɪ/',
                meaning: '(phr.v) Tuân thủ nghiêm ngặt (luật lệ, thỏa thuận, quyết định)',
                movie: 'BILLIONS (SEASON 3) · BUSINESS DRAMA 🇺🇸',
                en: 'If you want to work here, you have to <span class="px-2 py-0.5 rounded-lg bg-amber-400 text-slate-950">abide by</span> the company\'s safety regulations.',
                rawEn: "If you want to work here, you have to abide by the company's safety regulations.",
                vi: 'Nếu bạn muốn làm việc ở đây, bạn phải tuân thủ các quy định an toàn của công ty.',
                collocations: [
                    '• <strong>abide by the rules:</strong> tuân thủ quy tắc',
                    '• <strong>abide by the agreement:</strong> tôn trọng thỏa thuận',
                    '• <strong>Đồng nghĩa TOEIC:</strong> comply with = adhere to'
                ]
            },
            {
                word: 'deadline',
                ipa: '🇺🇸 /ˈdedlaɪn/ · 🇬🇧 /ˈdedlaɪn/',
                meaning: '(n) Hạn chót hoàn thành công việc',
                movie: 'THE INTERN (2015) · ROBERT DE NIRO & ANNE HATHAWAY 🇺🇸',
                en: 'Can we extend the <span class="px-2 py-0.5 rounded-lg bg-amber-400 text-slate-950">deadline</span> for the marketing proposal until Monday?',
                rawEn: 'Can we extend the deadline for the marketing proposal until Monday?',
                vi: 'Chúng ta có thể gia hạn hạn chót cho bản đề xuất tiếp thị đến thứ Hai được không?',
                collocations: [
                    '• <strong>meet the deadline:</strong> kịp hạn chót',
                    '• <strong>miss the deadline:</strong> trễ hạn chót',
                    '• <strong>extend the deadline:</strong> gia hạn thêm'
                ]
            },
            {
                word: 'out of the blue',
                ipa: '🇺🇸 /aʊt əv ðə bluː/',
                meaning: '(idiom) Bất ngờ, đột ngột không báo trước',
                movie: 'FRIENDS (SEASON 5, EPISODE 12) · SITCOM 🇺🇸',
                en: 'She called me completely <span class="px-2 py-0.5 rounded-lg bg-amber-400 text-slate-950">out of the blue</span> and offered me the manager position!',
                rawEn: 'She called me completely out of the blue and offered me the manager position!',
                vi: 'Cô ấy bất ngờ gọi cho tôi không báo trước và đề nghị cho tôi vị trí quản lý!',
                collocations: [
                    '• <strong>appear out of the blue:</strong> xuất hiện hoàn toàn bất ngờ',
                    '• <strong>Đồng nghĩa:</strong> unexpectedly = all of a sudden'
                ]
            },
            {
                word: 'promotion',
                ipa: '🇺🇸 /prəˈmoʊʃn/ · 🇬🇧 /prəˈməʊʃn/',
                meaning: '(n) Sự thăng chức; chiến dịch khuyến mãi quảng bá',
                movie: 'THE OFFICE (SEASON 4) · US SITCOM 🇺🇸',
                en: 'Everyone congratulated Michael on his well-deserved <span class="px-2 py-0.5 rounded-lg bg-amber-400 text-slate-950">promotion</span> to Regional Director.',
                rawEn: 'Everyone congratulated Michael on his well-deserved promotion to Regional Director.',
                vi: 'Mọi người đều chúc mừng Michael vì sự thăng chức hoàn toàn xứng đáng lên Giám đốc Vùng.',
                collocations: [
                    '• <strong>get a promotion:</strong> được thăng chức',
                    '• <strong>sales promotion:</strong> chương trình khuyến mãi bán hàng'
                ]
            },
            {
                word: 'compromise',
                ipa: '🇺🇸 /ˈkɑːmprəmaɪz/ · 🇬🇧 /ˈkɒmprəmaɪz/',
                meaning: '(n, v) Sự thỏa hiệp, nhượng bộ lẫn nhau để đạt thỏa thuận',
                movie: 'TED TALKS · CHRIS VOSS ON NEGOTIATION 🎤',
                en: 'After three hours of discussion, both sides finally reached a <span class="px-2 py-0.5 rounded-lg bg-amber-400 text-slate-950">compromise</span>.',
                rawEn: 'After three hours of discussion, both sides finally reached a compromise.',
                vi: 'Sau ba giờ thảo luận, cả hai bên cuối cùng đã đạt được một sự thỏa hiệp.',
                collocations: [
                    '• <strong>reach a compromise:</strong> đạt được thỏa hiệp',
                    '• <strong>make a compromise:</strong> nhượng bộ'
                ]
            }
        ];

        let currentYgIdx = 0;
        let currentYgAccent = 'all';

        function renderYouGlishScene() {
            const clip = movieClipsDatabase[currentYgIdx];
            if (!clip) return;
            const setElText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
            const setElHtml = (id, val) => { const el = document.getElementById(id); if (el) el.innerHTML = val; };

            setElText('ygMovieTitle', clip.movie);
            setElText('ygClipCounter', `Cảnh phim ${currentYgIdx + 1} / ${movieClipsDatabase.length}`);
            setElHtml('ygSubtitleEn', `"${clip.en}"`);
            setElText('ygSubtitleVi', `"${clip.vi}"`);
            setElText('ygWordHeader', clip.word);
            setElText('ygWordIpa', clip.ipa);
            setElText('ygWordMeaning', clip.meaning);
            setElHtml('ygWordCollocations', clip.collocations.map(c => `<div>${c}</div>`).join(''));

            const extUrl = `#tu-vung-phim`;
            const linkEl = document.getElementById('youglishExternalLink');
            if (linkEl) linkEl.href = extUrl;
        }

        function quickSelectYouGlish(word) {
            document.getElementById('youglishSearchInput').value = word;
            searchYouGlishWord();
        }

        function searchYouGlishWord() {
            const q = (document.getElementById('youglishSearchInput').value || 'schedule').trim();
            const foundIdx = movieClipsDatabase.findIndex(c => c.word.toLowerCase() === q.toLowerCase());
            if (foundIdx !== -1) {
                currentYgIdx = foundIdx;
            } else {
                movieClipsDatabase.push({
                    word: q,
                    ipa: `🔊 Phát âm chuẩn bản xứ cho "${q}"`,
                    meaning: `Từ/cụm từ khóa tra cứu trực tiếp: "${q}"`,
                    movie: `CINEMA CONTEXT ARCHIVE · ${currentYgAccent.toUpperCase()} ACCENT`,
                    en: `In business meetings, knowing how to use <span class="px-2 py-0.5 rounded-lg bg-amber-400 text-slate-950">${q}</span> naturally makes a great impression.`,
                    rawEn: `In business meetings, knowing how to use ${q} naturally makes a great impression.`,
                    vi: `Trong các cuộc họp kinh doanh, biết cách sử dụng cụm "${q}" một cách tự nhiên sẽ tạo ấn tượng rất tốt.`,
                    collocations: [
                        `• Bấm <strong>"Nghe thoại US/UK"</strong> hoặc mở <strong>Phòng Audio Bản Xứ</strong> để nghe thêm ngữ cảnh chứa từ <strong>${q}</strong>.`
                    ]
                });
                currentYgIdx = movieClipsDatabase.length - 1;
            }
            renderYouGlishScene();
            speakCurrentMovieScene('en-US');
        }

        function setYouGlishAccent(acc, btnEl) {
            currentYgAccent = acc;
            document.querySelectorAll('.yg-acc-btn').forEach(b => {
                b.className = 'yg-acc-btn px-3 py-1.5 rounded-xl text-slate-700 dark:text-slate-300';
            });
            btnEl.className = 'yg-acc-btn px-3 py-1.5 rounded-xl bg-rose-600 text-white';
            renderYouGlishScene();
            speakCurrentMovieScene(acc === 'uk' ? 'en-GB' : 'en-US');
        }

        function speakCurrentMovieScene(lang = 'en-US') {
            const clip = movieClipsDatabase[currentYgIdx];
            if (!clip || !clip.rawEn) return;
            const accent = lang === 'en-GB' ? 'UK' : 'US';
            if (window.AudioService) {
                window.AudioService.playWord(clip.rawEn, accent, { lang, rate: 0.96, explicitAudioUrl: clip.audioUrl });
            } else if (window.UniversalAudioEngine) {
                window.UniversalAudioEngine.speak(clip.rawEn, { lang: lang, rate: 0.96 });
            }
        }

        function nextMovieClip() {
            currentYgIdx = (currentYgIdx + 1) % movieClipsDatabase.length;
            document.getElementById('youglishSearchInput').value = movieClipsDatabase[currentYgIdx].word;
            renderYouGlishScene();
            speakCurrentMovieScene('en-US');
        }

        function prevMovieClip() {
            currentYgIdx = (currentYgIdx - 1 + movieClipsDatabase.length) % movieClipsDatabase.length;
            document.getElementById('youglishSearchInput').value = movieClipsDatabase[currentYgIdx].word;
            renderYouGlishScene();
            speakCurrentMovieScene('en-US');
        }

        function loadEmbeddedYouGlishWidget() {
            speakCurrentMovieScene('en-US');
            if (typeof openEllloModal === 'function') openEllloModal('B1');
        }

        function saveMovieWordToTakeNote() {
            const clip = movieClipsDatabase[currentYgIdx];
            appendSnippetToTakeNote(
                `[Từ vựng Phim] ${clip.word}`,
                'Từ vựng',
                `<p><strong>🎬 Từ vựng:</strong> <span style="background:#fef08a;padding:2px 6px;border-radius:4px;">${clip.word}</span> (${clip.ipa}) — ${clip.meaning}</p><p><strong>Câu thoại phim (${clip.movie}):</strong> "${clip.rawEn}"</p><p><em>Dịch:</em> "${clip.vi}"</p><hr>`
            );
        }
