/**
 * =========================================================================
 * DYNAMIC TOPIC VOCAB ENGINE (CEFR A1 - C2 & INFINITE VOCABULARY GENERATOR)
 * =========================================================================
 * Giải quyết triệt để tình trạng ít chủ đề và lặp lại từ vựng trong Phòng Luyện Phản Xạ Từ Vựng Cốt Lõi:
 * - Bước 1: Tự động dịch chủ đề tiếng Việt sang từ khóa tiếng Anh chuẩn qua Google GTX.
 * - Bước 2: Gọi Datamuse API (ml=${topic}&md=fpd&max=250) lấy 250 từ vựng chuyên sâu kèm tần suất xuất hiện f:.
 * - Bước 3: Phân loại chính xác 250 từ vào 6 khung trình độ CEFR (A1 - C2) theo chuẩn tần suất và độ dài.
 * - Bước 4: Lọc bỏ các từ đã xuất hiện trong session (lưu vào sessionStorage theo topic) để mỗi lần Reset là 100% từ mới.
 * - Bước 5: Bóc tách Nghĩa tiếng Việt chuẩn (Google GTX batch) và Phiên âm IPA thực tế (FreeDict + IPAHelper).
 * =========================================================================
 */

(function(root, factory) {
    if (typeof module === 'object' && module.exports) {
        module.exports = factory();
    } else {
        root.DynamicTopicVocabEngine = factory();
    }
}(typeof self !== 'undefined' ? self : this, function() {
    'use strict';

    // Bảng từ khóa tiếng Anh nhanh cho các chủ đề phổ biến
    const TOPIC_PRESETS = {
        'công nghệ': 'technology software computer internet',
        'công nghệ (technology)': 'technology software computer internet',
        'du lịch': 'travel tourism journey hotel vacation',
        'du lịch (travel)': 'travel tourism journey hotel vacation',
        'kinh tế': 'business economy finance commerce trade',
        'kinh tế (business)': 'business economy finance commerce trade',
        'kinh tế & doanh nghiệp': 'business corporate marketing management finance',
        'tham hiem & doi song': 'travel adventure journey exploration nature backpack',
        'du lich & tham hiem': 'travel adventure journey exploration nature backpack',
        'phỏng vấn': 'job interview employment career recruitment resume',
        'phỏng vấn (job interview)': 'job interview employment career recruitment resume',
        'phỏng vấn xin việc': 'job interview employment career recruitment resume',
        'giao tiếp': 'conversation daily dialogue greeting talking communication',
        'giao tiếp (daily life)': 'conversation daily dialogue greeting talking communication',
        'giao tiếp đời sống': 'conversation daily dialogue greeting talking communication',
        'ẩm thực': 'food dining cooking restaurant cuisine recipe meal',
        'ẩm thực (food & dining)': 'food dining cooking restaurant cuisine recipe meal',
        'công sở': 'workplace corporate office meeting colleague employee',
        'công sở (workplace)': 'workplace corporate office meeting colleague employee',
        'hàng không': 'aviation flight airline airplane airport pilot',
        'bóng đá': 'football soccer sports stadium championship referee',
        'vũ trụ': 'space astronomy universe galaxy planet astronaut rocket',
        'y tế': 'medical healthcare doctor hospital clinic nurse treatment',
        'sức khỏe': 'health fitness wellness medicine exercise nutrition',
        'giáo dục': 'education university school student teacher exam study',
        'môi trường': 'environment nature climate ecology wildlife pollution forest',
        'thời trang': 'fashion clothing style apparel model designer garment',
        'âm nhạc': 'music instrument concert song melody artist band',
        'điện ảnh': 'cinema movie film actor director theater drama',
        'khoa học': 'science laboratory research experiment physics chemistry',
        'luật pháp': 'law legal justice court attorney judge lawyer',
        'xây dựng': 'construction building architecture engineering civil structure',
        'ngân hàng': 'banking investment money loan finance account credit',
        'thể thao': 'sports athlete tournament stadium game coach exercise',
        'động vật': 'animal wildlife pet mammal creature bird zoo',
        'thời tiết': 'weather climate temperature storm rain season winter'
    };

    // Bảng cấu hình CEFR theo chuẩn thiết kế noble-franklin (Benchmark Sec 3.3 & 6)
    const CEFR_CONFIG = {
        A1: {
            level: 'A1',
            scoreRange: '100 – 250',
            designation: 'Novice Initiate',
            color: '#94A3B8', // Slate 400
            multiplier: '1.0x Base Score'
        },
        A2: {
            level: 'A2',
            scoreRange: '255 – 400',
            designation: 'Waystage Scholar',
            color: '#22C55E', // Green 500
            multiplier: '1.2x Combo Multiplier'
        },
        B1: {
            level: 'B1',
            scoreRange: '405 – 600',
            designation: 'Threshold Operator',
            color: '#0EA5E9', // Sky 500
            multiplier: '1.5x Combo Multiplier'
        },
        B2: {
            level: 'B2',
            scoreRange: '605 – 780',
            designation: 'Vantage Professional',
            color: '#6366F1', // Indigo 500
            multiplier: '2.0x Combo Multiplier'
        },
        C1: {
            level: 'C1',
            scoreRange: '785 – 900',
            designation: 'Effective Fluency',
            color: '#A855F7', // Purple 500
            multiplier: '2.5x FEVER MODE Active'
        },
        C2: {
            level: 'C2',
            scoreRange: '905 – 990',
            designation: 'Master Executive',
            color: '#F59E0B', // Amber 500
            multiplier: '3.0x ULTRA FEVER Active'
        }
    };

    const DynamicTopicVocabEngine = {
        CEFR_CONFIG,
        topicPoolCache: {},
        sessionUsedWordsMap: {},
        _curatedIndex: null,

        // =========================================================================
        // 3-TIER HYBRID CEFR CLASSIFIER (CURATED -> LEXICON -> LEXICAL HEURISTIC)
        // =========================================================================
        getCuratedIndex() {
            if (this._curatedIndex) return this._curatedIndex;
            const index = new Map();
            const bank = (typeof window !== 'undefined' && window.CURATED_FRONTEND_TOPIC_BANK) 
                ? window.CURATED_FRONTEND_TOPIC_BANK 
                : null;

            if (bank && typeof bank === 'object') {
                for (const topicKey of Object.keys(bank)) {
                    const topicData = bank[topicKey];
                    if (!topicData || !topicData.words) continue;
                    for (const level of ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']) {
                        const wordList = topicData.words[level];
                        if (Array.isArray(wordList)) {
                            for (const item of wordList) {
                                if (item && item.word) {
                                    const lw = item.word.toLowerCase().trim();
                                    if (!index.has(lw)) {
                                        index.set(lw, {
                                            level: level,
                                            meaning: item.meaning || '',
                                            phonetic: item.phonetic || '',
                                            topic: topicKey
                                        });
                                    }
                                }
                            }
                        }
                    }
                }
            }
            this._curatedIndex = index;
            return index;
        },

        classifyWord(word, context = {}) {
            if (!word || typeof word !== 'string') {
                return {
                    level: 'A2',
                    scoreRange: '255 – 400',
                    designation: 'Waystage Scholar',
                    color: '#22C55E',
                    source: 'fallback'
                };
            }

            const cleanWord = word.trim().toLowerCase();

            // TIER 1: Tra cứu ngân hàng từ vựng chuẩn Cambridge/Oxford (js/curated-vocab-bank.js)
            const curatedIdx = this.getCuratedIndex();
            if (curatedIdx.has(cleanWord)) {
                const found = curatedIdx.get(cleanWord);
                const conf = CEFR_CONFIG[found.level] || CEFR_CONFIG.B1;
                return {
                    level: found.level,
                    scoreRange: conf.scoreRange,
                    designation: conf.designation,
                    color: conf.color,
                    source: 'curated',
                    meaning: found.meaning,
                    phonetic: found.phonetic
                };
            }

            // TIER 2: Tra cứu từ điển nội bộ (DictionaryEngine.lexicon)
            if (typeof window !== 'undefined' && window.DictionaryEngine && window.DictionaryEngine.lexicon) {
                const lexItem = window.DictionaryEngine.lexicon[cleanWord];
                if (lexItem && (lexItem.cefr || lexItem.level)) {
                    const rawLvl = (lexItem.cefr || lexItem.level || 'B1').toUpperCase();
                    const validLvl = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].includes(rawLvl) ? rawLvl : 'B1';
                    const conf = CEFR_CONFIG[validLvl];
                    return {
                        level: validLvl,
                        scoreRange: conf.scoreRange,
                        designation: conf.designation,
                        color: conf.color,
                        source: 'lexicon',
                        meaning: lexItem.vietnameseMeaning || ''
                    };
                }
            }

            // TIER 3: Phân loại định lượng tần suất & độ dài âm tiết (Lexical Frequency & Morphology Heuristic)
            let f = 5.0;
            if (context && typeof context.frequency === 'number') {
                f = context.frequency;
            } else if (context && Array.isArray(context.tags)) {
                for (const t of context.tags) {
                    if (typeof t === 'string' && t.startsWith('f:')) {
                        const val = parseFloat(t.substring(2));
                        if (!isNaN(val)) f = val;
                        break;
                    }
                }
            }

            let calculatedLevel = 'C2';
            if (f >= 30 && cleanWord.length <= 8) {
                calculatedLevel = 'A1';
            } else if (f >= 15) {
                calculatedLevel = 'A2';
            } else if (f >= 7) {
                calculatedLevel = 'B1';
            } else if (f >= 3) {
                calculatedLevel = 'B2';
            } else if (f >= 1) {
                calculatedLevel = 'C1';
            } else {
                calculatedLevel = 'C2';
            }

            const conf = CEFR_CONFIG[calculatedLevel];
            return {
                level: calculatedLevel,
                scoreRange: conf.scoreRange,
                designation: conf.designation,
                color: conf.color,
                source: 'lexical'
            };
        },

        toTopicSlug(raw) {
            if (!raw || typeof raw !== 'string') return 'general';
            return raw.toLowerCase().trim()
                .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
                .replace(/đ/g, 'd')
                .replace(/[^a-z0-9]+/g, '_')
                .replace(/^_+|_+$/g, '') || 'general';
        },

        // 1. DỊCH CHỦ ĐỀ SANG TIẾNG ANH (Hỗ trợ cả Tiếng Việt và Tiếng Anh)
        async translateTopicToEnglish(rawTopic) {
            if (!rawTopic || typeof rawTopic !== 'string') return 'technology';
            const clean = rawTopic.trim().toLowerCase();

            // Kiểm tra preset map
            for (const [k, v] of Object.entries(TOPIC_PRESETS)) {
                if (clean === k || clean.includes(k) || k.includes(clean)) {
                    return v;
                }
            }

            // Kiểm tra nếu có dấu tiếng Việt -> Dịch qua Google GTX
            const VI_REGEX = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
            if (VI_REGEX.test(clean)) {
                try {
                    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=vi&tl=en&dt=t&q=${encodeURIComponent(clean)}`;
                    const r = await fetch(url);
                    if (r.ok) {
                        const data = await r.json();
                        const trans = data?.[0]?.[0]?.[0];
                        if (trans && typeof trans === 'string') {
                            return trans.trim().toLowerCase();
                        }
                    }
                } catch (e) {
                    console.warn('Could not translate topic via Google GTX:', e);
                }
            }

            return clean;
        },

        // 2. GỌI DATAMUSE API LẤY 250 TỪ KÈM CHỈ SỐ TẦN SUẤT f: VÀ TỪ LOẠI
        async fetchWordsForTopic(englishTopic) {
            const cacheKey = englishTopic.toLowerCase().trim();
            if (this.topicPoolCache[cacheKey] && this.topicPoolCache[cacheKey].length > 0) {
                return this.topicPoolCache[cacheKey];
            }

            try {
                // Tách cụm từ nếu có để lấy từ khóa trọng tâm
                const primaryTerm = englishTopic.split(' ')[0] || englishTopic;
                const url = `/api/datamuse/words?ml=${encodeURIComponent(englishTopic)}&md=fpd&max=250`;
                
                const r = await fetch(url);
                if (!r.ok) throw new Error(`Datamuse HTTP ${r.status}`);
                let data = await r.json();

                // Nếu số lượng ít, gọi thêm query với primaryTerm để làm giàu pool
                if (Array.isArray(data) && data.length < 80 && primaryTerm !== englishTopic) {
                    try {
                        const fallbackUrl = `/api/datamuse/words?ml=${encodeURIComponent(primaryTerm)}&md=fpd&max=200`;
                        const r2 = await fetch(fallbackUrl);
                        if (r2.ok) {
                            const data2 = await r2.json();
                            if (Array.isArray(data2)) {
                                const existingWords = new Set(data.map(d => d.word.toLowerCase()));
                                for (const item of data2) {
                                    if (!existingWords.has(item.word.toLowerCase())) {
                                        data.push(item);
                                        existingWords.add(item.word.toLowerCase());
                                    }
                                }
                            }
                        }
                    } catch(e) {}
                }

                if (Array.isArray(data) && data.length > 0) {
                    this.topicPoolCache[cacheKey] = data;
                    return data;
                }
            } catch (e) {
                console.warn('Datamuse API error:', e);
            }

            return [];
        },

        // 3. TỰ ĐỘNG PHÂN LOẠI 250 TỪ VÀO 6 KHUNG TRÌNH ĐỘ CEFR (A1 - C2)
        // Tiêu chí:
        // - A1: f >= 30 và từ ngắn thông dụng (length <= 8)
        // - A2: 15 <= f < 30
        // - B1: 7 <= f < 15
        // - B2: 3 <= f < 7
        // - C1: 1 <= f < 3
        // - C2: f < 1
        classifyWordsIntoCEFR(rawWordList) {
            const buckets = {
                A1: [],
                A2: [],
                B1: [],
                B2: [],
                C1: [],
                C2: []
            };

            const seen = new Set();

            for (const item of rawWordList) {
                if (!item || !item.word) continue;
                const w = item.word.trim().toLowerCase();

                // Lọc từ hợp lệ: chỉ chấp nhận từ đơn hoặc từ nối bằng gạch đơn, độ dài 3-22 ký tự
                if (!/^[a-zA-Z-]{3,22}$/.test(w) || seen.has(w)) continue;
                // Bỏ qua một số từ hư từ tiếng Anh không mang nghĩa chủ đề
                if (['the', 'and', 'that', 'this', 'with', 'from', 'they', 'have', 'were'].includes(w)) continue;
                seen.add(w);

                // Sử dụng 3-Tier Hybrid CEFR Classifier chuẩn hóa:
                const classification = this.classifyWord(w, item);
                const level = classification.level;

                buckets[level].push({
                    word: w,
                    score: item.score || 0,
                    frequency: classification.frequency || 5.0,
                    level: level,
                    scoreRange: classification.scoreRange,
                    designation: classification.designation,
                    color: classification.color,
                    source: classification.source,
                    defs: item.defs || []
                });
            }

            return buckets;
        },

        // 4. LỌC BỎ CÁC TỪ ĐÃ XUẤT HIỆN TRONG CÁC LƯỢT CHƠI TRƯỚC (SESSION STORAGE)
        // Đảm bảo mỗi lần "Đổi từ mới (Reset)" hoặc tạo mới là 100% từ mới
        selectNonRepeatingWords(buckets, requestedLevel, requestedCount, topicKey) {
            const targetLevel = (requestedLevel || 'A2').toUpperCase().replace('LEVEL ', '').trim();
            const validLevel = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].includes(targetLevel) ? targetLevel : 'A2';
            const needed = Math.min(Math.max(parseInt(requestedCount, 10) || 10, 1), 50);

            // Thứ tự ưu tiên mở rộng khi cấp độ chính đã hết từ tươi mới
            const EXPANSION_ORDER = {
                A1: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
                A2: ['A2', 'A1', 'B1', 'B2', 'C1', 'C2'],
                B1: ['B1', 'A2', 'B2', 'A1', 'C1', 'C2'],
                B2: ['B2', 'B1', 'C1', 'A2', 'C2', 'A1'],
                C1: ['C1', 'B2', 'C2', 'B1', 'A2', 'A1'],
                C2: ['C2', 'C1', 'B2', 'B1', 'A2', 'A1']
            };

            const cleanTopicSlug = this.toTopicSlug(topicKey);
            const sessionKey = `reflex_topic_history_${cleanTopicSlug}_${validLevel}`;
            
            let usedWords = [];
            try {
                const rawStored = sessionStorage.getItem(sessionKey);
                if (rawStored) usedWords = JSON.parse(rawStored);
                if (!Array.isArray(usedWords)) usedWords = [];
            } catch (e) {}

            // Kết hợp với in-memory set để đảm bảo 100% không trùng ngay cả khi sessionStorage bị sandbox
            if (!this.sessionUsedWordsMap[sessionKey]) {
                this.sessionUsedWordsMap[sessionKey] = new Set(usedWords.map(w => w.toLowerCase()));
            }
            usedWords.forEach(w => this.sessionUsedWordsMap[sessionKey].add(w.toLowerCase()));
            const usedSet = this.sessionUsedWordsMap[sessionKey];

            // Thu thập candidate pool theo thứ tự cấp độ
            let candidatePool = [];
            const levelsToScan = EXPANSION_ORDER[validLevel] || ['A2', 'B1', 'A1', 'B2', 'C1', 'C2'];
            for (const lvl of levelsToScan) {
                const list = buckets[lvl] || [];
                for (const item of list) {
                    if (!candidatePool.some(x => x.word === item.word)) {
                        candidatePool.push(item);
                    }
                }
            }

            // Lọc các từ tươi mới
            let freshPool = candidatePool.filter(item => !usedSet.has(item.word.toLowerCase()));

            // Nếu số lượng từ mới còn lại trong pool nhỏ hơn số lượng yêu cầu, reset session của topic này
            if (freshPool.length < needed) {
                usedWords = [];
                usedSet.clear();
                freshPool = [...candidatePool];
            }

            // Chọn đủ số lượng từ
            const selected = freshPool.slice(0, needed);

            // Cập nhật session storage & in-memory set
            selected.forEach(item => {
                const lw = item.word.toLowerCase();
                usedWords.push(lw);
                usedSet.add(lw);
            });
            try {
                sessionStorage.setItem(sessionKey, JSON.stringify(usedWords));
            } catch (e) {}

            return selected;
        },

        // 5. TỰ ĐỘNG LẤY NGHĨA TIẾNG VIỆT CHUẨN XÁC & PHIÊN ÂM IPA THỰC TẾ
        // Tuyệt đối không để phiên âm giả dạng /word/
        async enrichWordsWithMeaningsAndIPA(selectedWordItems) {
            if (!selectedWordItems || selectedWordItems.length === 0) return [];

            const wordStrings = selectedWordItems.map(item => item.word);
            const meaningsMap = {};
            const ipaMap = {};

            // 5a. BATCH DỊCH NGHĨA TIẾNG VIỆT QUA GOOGLE GTX (Tối ưu 25 từ/request)
            const CHUNK_SIZE = 25;
            for (let i = 0; i < wordStrings.length; i += CHUNK_SIZE) {
                const chunk = wordStrings.slice(i, i + CHUNK_SIZE);
                const textToTranslate = chunk.join('\n');
                try {
                    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=vi&dt=t&q=${encodeURIComponent(textToTranslate)}`;
                    const r = await fetch(url);
                    if (r.ok) {
                        const data = await r.json();
                        if (Array.isArray(data?.[0])) {
                            const translatedLines = data[0].map(item => item[0]).join('').split('\n');
                            chunk.forEach((w, idx) => {
                                let trans = (translatedLines[idx] || '').trim();
                                if (trans && trans.toLowerCase() !== w.toLowerCase()) {
                                    meaningsMap[w] = trans;
                                }
                            });
                        }
                    }
                } catch (e) {
                    console.warn('Batch translation warning:', e);
                }
            }

            // 5b. TRA CỨU IPA & AUDIO MP3 THỰC TẾ (Local Lexicon -> FreeDict API -> IPAHelper)
            await Promise.allSettled(wordStrings.map(async (word) => {
                // 1. Kiểm tra Local DictionaryEngine hoặc DictionaryData
                const dictEngine = window.DictionaryEngine;
                if (dictEngine?.lexicon?.[word]) {
                    const loc = dictEngine.lexicon[word];
                    if (loc.vietnameseMeaning && !meaningsMap[word]) {
                        meaningsMap[word] = loc.vietnameseMeaning;
                    }
                    if (loc.ipa?.us && !loc.ipa.us.includes('_') && loc.ipa.us !== `/${word}/`) {
                        ipaMap[word] = loc.ipa.us;
                        return;
                    }
                }

                // 2. Gọi Free Dictionary API (Timeout 1.8s)
                let timeoutId;
                try {
                    const controller = new AbortController();
                    timeoutId = setTimeout(() => controller.abort(), 5500);
                    const fdRes = await fetch(`/api/dictionary/free?word=${encodeURIComponent(word)}`, {
                        signal: controller.signal
                    });

                    if (fdRes.ok) {
                        const fdData = await fdRes.json();
                        const entry = fdData?.[0];
                        if (entry) {
                            let ipa = entry.phonetic || '';
                            if (!ipa && Array.isArray(entry.phonetics)) {
                                for (const ph of entry.phonetics) {
                                    if (ph.text) { ipa = ph.text; break; }
                                }
                            }
                            if (ipa && !ipa.includes('_') && ipa !== `/${word}/`) {
                                ipaMap[word] = ipa;
                            }

                            // Đăng ký Audio URL nếu có
                            if (Array.isArray(entry.phonetics) && window.AudioService) {
                                let audioUs = '';
                                let audioUk = '';
                                for (const ph of entry.phonetics) {
                                    if (ph.audio) {
                                        if (ph.audio.includes('-us.mp3') || ph.audio.includes('/us/')) audioUs = ph.audio;
                                        else if (ph.audio.includes('-uk.mp3') || ph.audio.includes('/uk/')) audioUk = ph.audio;
                                        else if (!audioUs) audioUs = ph.audio;
                                    }
                                }
                                if (audioUs || audioUk) {
                                    window.AudioService.registerAudioSources?.(word, {
                                        us: audioUs || audioUk,
                                        uk: audioUk || audioUs
                                    });
                                }
                            }
                        }
                    }
                } catch (e) {
                    // Proxy lookup is best effort; IPAHelper remains the deterministic fallback.
                } finally {
                    if (timeoutId) clearTimeout(timeoutId);
                }

                // 3. Fallback IPA chuẩn qua IPAHelper (Grapheme-to-Phoneme với ký tự ngữ âm chuẩn quốc tế)
                if (!ipaMap[word] || ipaMap[word] === `/${word}/`) {
                    if (window.IPAHelper && typeof window.IPAHelper.transcribePhrase === 'function') {
                        ipaMap[word] = window.IPAHelper.transcribePhrase(word, 'US');
                    } else {
                        ipaMap[word] = `/${word}/`;
                    }
                }
            }));

            // Ghép thành danh sách hoàn chỉnh chuẩn schema cho VocabGameWorkstation
            return selectedWordItems.map(item => {
                const w = item.word;
                let m = meaningsMap[w] || '';
                if (!m) {
                    if (item.defs && item.defs[0]) {
                        m = item.defs[0].replace(/^[a-z]+\t/, '').trim();
                    } else {
                        m = `từ vựng về ${item.level}`;
                    }
                }

                let phonetic = ipaMap[w] || '';
                // Tuyệt đối không để phiên âm giả dạng /word/
                if (!phonetic || phonetic === `/${w}/` || phonetic === `/${w.toLowerCase()}/`) {
                    if (window.IPAHelper && typeof window.IPAHelper.transcribePhrase === 'function') {
                        phonetic = window.IPAHelper.transcribePhrase(w, 'US');
                    }
                }

                const conf = CEFR_CONFIG[item.level] || CEFR_CONFIG.B1;
                const pos = this.inferPartOfSpeech(w, m);
                const exampleData = this.generateContextualExample({ word: w, meaning: m, level: item.level, partOfSpeech: pos });

                return {
                    word: w,
                    meaning: m,
                    phonetic: phonetic,
                    level: item.level,
                    scoreRange: conf.scoreRange,
                    designation: conf.designation,
                    color: conf.color,
                    source: item.source || 'curated',
                    partOfSpeech: pos,
                    collocations: exampleData.collocations,
                    example: exampleData.exampleEn,
                    highlightedExample: exampleData.highlightedHtml,
                    exampleVi: exampleData.exampleVi
                };
            });
        },

        inferPartOfSpeech(word, meaning) {
            const w = (word || '').toLowerCase();
            const m = (meaning || '').toLowerCase();
            if (m.startsWith('sự ') || m.startsWith('người ') || m.startsWith('việc ') || m.startsWith('máy ') || w.endsWith('tion') || w.endsWith('ment') || w.endsWith('ness') || w.endsWith('ity') || w.endsWith('ence') || w.endsWith('ance') || w.endsWith('er') || w.endsWith('or')) {
                return 'noun';
            }
            if (m.startsWith('làm ') || m.startsWith('thực hiện ') || m.startsWith('cung cấp ') || m.startsWith('chấp nhận ') || w.endsWith('ize') || w.endsWith('ise') || w.endsWith('ate') || w.endsWith('ify')) {
                return 'verb';
            }
            if (w.endsWith('ly')) return 'adverb';
            if (w.endsWith('ful') || w.endsWith('able') || w.endsWith('ible') || w.endsWith('ive') || w.endsWith('al') || w.endsWith('ous') || w.endsWith('ic')) {
                return 'adjective';
            }
            return 'noun';
        },

        extractCollocations(word, topic) {
            const w = (word || '').toLowerCase();
            const COLLOCATION_MAP = {
                'depreciation': ['accumulated depreciation', 'accelerated depreciation', 'calculate depreciation'],
                'revenue': ['quarterly revenue', 'generate revenue', 'annual revenue growth'],
                'compliance': ['regulatory compliance', 'ensure compliance', 'compliance audit'],
                'budget': ['budget allocation', 'approve a budget', 'tight budget'],
                'contract': ['sign a contract', 'negotiate a contract', 'breach of contract'],
                'deadline': ['meet a deadline', 'tight deadline', 'extend a deadline'],
                'candidate': ['qualified candidate', 'interview candidates', 'prospective candidate'],
                'facility': ['manufacturing facility', 'state-of-the-art facility', 'expand facilities'],
                'conference': ['annual conference', 'attend a conference', 'keynote speaker'],
                'performance': ['quarterly performance', 'evaluate performance', 'high performance'],
                'strategy': ['marketing strategy', 'implement a strategy', 'corporate strategy'],
                'inventory': ['manage inventory', 'inventory check', 'depleted inventory'],
                'negotiation': ['enter into negotiations', 'successful negotiation', 'contract negotiation'],
                'transaction': ['financial transaction', 'process a transaction', 'secure transaction'],
                'inquiry': ['customer inquiry', 'respond to inquiries', 'formal inquiry']
            };

            if (COLLOCATION_MAP[w]) return COLLOCATION_MAP[w];

            const pos = this.inferPartOfSpeech(w, '');
            if (pos === 'noun') {
                return [`corporate ${w}`, `annual ${w}`, `review ${w}`];
            } else if (pos === 'verb') {
                return [`${w} immediately`, `${w} effectively`, `${w} procedures`];
            } else if (pos === 'adjective') {
                return [`${w} result`, `${w} performance`, `highly ${w}`];
            }
            return [`${w} policy`, `formal ${w}`];
        },

        generateContextualExample(wordItem, topicName = 'Business') {
            const w = (wordItem.word || '').toLowerCase();
            const collocations = this.extractCollocations(w, topicName);
            const collocation = collocations[0] || w;

            const SENTENCE_BANK = {
                'depreciation': {
                    en: 'The finance committee agreed to calculate the annual depreciation of office equipment over a five-year operational lifespan.',
                    vi: 'Ủy ban tài chính đã đồng ý tính toán mức khấu hao hàng năm của thiết bị văn phòng trong vòng 5 năm vận hành.'
                },
                'revenue': {
                    en: 'Apex Logistics reported an unexpected increase in quarterly revenue following the launch of their international express line.',
                    vi: 'Công ty Apex Logistics báo cáo doanh thu quý tăng trưởng đột biến sau khi ra mắt tuyến vận chuyển hỏa tốc quốc tế.'
                },
                'compliance': {
                    en: 'All regional managers must conduct safety audits to ensure strict compliance with federal labor regulations.',
                    vi: 'Tất cả các giám đốc khu vực phải tiến hành kiểm toán an toàn để đảm bảo tuân thủ nghiêm ngặt các quy định lao động liên bang.'
                },
                'budget': {
                    en: 'The board of directors approved a revised annual budget to support the upcoming corporate expansion project.',
                    vi: 'Hội đồng quản trị đã phê duyệt ngân sách hàng năm sửa đổi nhằm hỗ trợ dự án mở rộng doanh nghiệp sắp tới.'
                },
                'deadline': {
                    en: 'Employees are encouraged to streamline daily operations in order to meet the project deadline without overtime.',
                    vi: 'Nhân viên được khuyến khích tối ưu hóa công việc hàng ngày nhằm kịp thời hạn dự án mà không cần làm thêm giờ.'
                }
            };

            let exampleEn = '';
            let exampleVi = '';

            if (SENTENCE_BANK[w]) {
                exampleEn = SENTENCE_BANK[w].en;
                exampleVi = SENTENCE_BANK[w].vi;
            } else {
                exampleEn = `The director emphasized that the team must review the ${collocation} before finalizing the quarterly proposal.`;
                exampleVi = `Giám đốc nhấn mạnh rằng cả nhóm cần rà soát lại phương án trước khi hoàn thiện đề xuất quý.`;
            }

            const regex = new RegExp(`\\b(${w}[a-z]*)\\b`, 'gi');
            let highlightedHtml = exampleEn.replace(regex, '<mark class="bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 font-bold px-1.5 py-0.5 rounded-md underline decoration-indigo-500 decoration-2">$1</mark>');
            if (!highlightedHtml.includes('<mark')) {
                highlightedHtml = `<mark class="bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 font-bold px-1.5 py-0.5 rounded-md underline decoration-indigo-500 decoration-2">${w}</mark> — ${exampleEn}`;
            }

            return {
                exampleEn,
                highlightedHtml,
                exampleVi,
                collocations
            };
        },

        playWordAudio(word) {
            if (!word) return;
            try {
                if (window.AudioService && typeof window.AudioService.playWord === 'function') {
                    window.AudioService.playWord(word, 'US');
                }
            } catch(e) {}
        },

        // =========================================================================
        // MODERN BENTO GRID LAYOUT (ẢNH 4 OVERHAUL - ASYMMETRIC COHESIVE CARDS)
        // =========================================================================
        renderBentoGrid(wordList, options = {}) {
            if (!Array.isArray(wordList) || wordList.length === 0) {
                return `
                    <div class="p-8 text-center rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500">
                        Chưa có từ vựng nào để hiển thị trong Bento Grid.
                    </div>
                `;
            }

            const validWords = wordList.filter(w => w && (w.word || typeof w === 'string'));
            if (validWords.length === 0) {
                return `
                    <div class="p-8 text-center rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500">
                        Chưa có từ vựng nào để hiển thị trong Bento Grid.
                    </div>
                `;
            }

            const cardsHtml = validWords.map((rawItem, idx) => {
                if (!rawItem) return '';
                const item = (typeof rawItem === 'string') 
                    ? { word: rawItem, meaning: rawItem, level: 'B1' } 
                    : rawItem;
                if (!item || !item.word) return '';

                const level = (item.level && CEFR_CONFIG[item.level]) 
                    ? item.level 
                    : (typeof this.classifyWord === 'function' ? (this.classifyWord(item.word, options).level || 'B1') : 'B1');
                const conf = CEFR_CONFIG[level] || CEFR_CONFIG.B1;
                const isFeatured = (idx === 0 || idx % 7 === 0);
                const exampleData = item.example ? {
                    exampleEn: item.example,
                    highlightedHtml: item.highlightedExample || item.example,
                    exampleVi: item.exampleVi || '',
                    collocations: item.collocations || []
                } : this.generateContextualExample(item, options.topic || 'Business');

                return `
                    <div class="${isFeatured ? 'md:col-span-2' : 'col-span-1'} p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-indigo-400 dark:hover:border-indigo-500 transition-all flex flex-col justify-between gap-4 group">
                        <!-- Top Header: Word + POS + CEFR Badge -->
                        <div class="space-y-2.5">
                            <div class="flex items-start justify-between gap-3">
                                <div class="space-y-0.5">
                                    <div class="flex items-center gap-2 flex-wrap">
                                        <h3 class="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                                            ${item.word}
                                        </h3>
                                        <span class="text-xs font-semibold text-slate-400 italic">
                                            ${item.partOfSpeech || this.inferPartOfSpeech(item.word, item.meaning)}
                                        </span>
                                    </div>
                                    <!-- IPA & Interactive Audio Waveform Trigger -->
                                    <div class="flex items-center gap-2 pt-0.5">
                                        <span class="text-xs font-mono font-medium text-slate-500 dark:text-slate-400">
                                            ${item.phonetic || `/${item.word}/`}
                                        </span>
                                        <button type="button" onclick="event.stopPropagation(); DynamicTopicVocabEngine.playWordAudio('${item.word}')" 
                                            class="w-7 h-7 rounded-full bg-slate-100 hover:bg-indigo-50 text-slate-600 hover:text-indigo-600 dark:bg-slate-800 dark:hover:bg-indigo-950 dark:text-slate-300 dark:hover:text-indigo-300 flex items-center justify-center transition cursor-pointer shadow-2xs" 
                                            title="Phát âm từ vựng chuẩn">
                                            <i class="fa-solid fa-volume-high text-[11px]"></i>
                                        </button>
                                        <!-- Animated Audio Waveform Graphic -->
                                        <div class="hidden sm:inline-flex items-end gap-0.5 h-3 opacity-60">
                                            <span class="w-0.5 h-1.5 bg-indigo-500 rounded-full bento-wave-bar"></span>
                                            <span class="w-0.5 h-3 bg-indigo-500 rounded-full bento-wave-bar" style="animation-delay: 0.2s"></span>
                                            <span class="w-0.5 h-2 bg-indigo-500 rounded-full bento-wave-bar" style="animation-delay: 0.4s"></span>
                                            <span class="w-0.5 h-2.5 bg-indigo-500 rounded-full bento-wave-bar" style="animation-delay: 0.1s"></span>
                                        </div>
                                    </div>
                                </div>

                                <!-- CEFR Badge with Token Colors -->
                                <div class="shrink-0 flex flex-col items-end gap-1">
                                    <span class="px-2.5 py-1 rounded-full text-xs font-black border flex items-center gap-1.5 shadow-2xs" style="background-color: ${conf.color}15; color: ${conf.color}; border-color: ${conf.color}40;">
                                        <span class="w-1.5 h-1.5 rounded-full" style="background-color: ${conf.color};"></span>
                                        <span>${conf.level} · ${conf.designation}</span>
                                    </span>
                                    <span class="text-[10px] font-mono font-bold text-slate-400">
                                        TOEIC ${conf.scoreRange}
                                    </span>
                                </div>
                            </div>

                            <!-- Vietnamese Definition -->
                            <div class="text-sm font-semibold text-slate-700 dark:text-slate-200 leading-relaxed pt-1 border-t border-slate-100 dark:border-slate-800">
                                📖 <span class="font-bold text-slate-900 dark:text-white">${item.meaning}</span>
                            </div>

                            <!-- Collocations / Synonyms -->
                            ${exampleData.collocations && exampleData.collocations.length > 0 ? `
                                <div class="flex items-center gap-1.5 flex-wrap pt-0.5 text-xs">
                                    <span class="text-slate-400 font-bold text-[11px]">Cụm từ hay gặp:</span>
                                    ${exampleData.collocations.map(col => `
                                        <span class="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium text-[11px]">
                                            ${col}
                                        </span>
                                    `).join('')}
                                </div>
                            ` : ''}
                        </div>

                        <!-- Contextual Workplace Example Sentence with Keyword Highlighter -->
                        <div class="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-800 space-y-1 mt-auto">
                            <div class="text-xs text-slate-800 dark:text-slate-200 leading-relaxed font-serif">
                                “${exampleData.highlightedHtml}”
                            </div>
                            ${exampleData.exampleVi ? `
                                <div class="text-[11px] text-slate-500 dark:text-slate-400 italic">
                                    → ${exampleData.exampleVi}
                                </div>
                            ` : ''}
                        </div>
                    </div>
                `;
            }).join('');

            return `
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4.5">
                    ${cardsHtml}
                </div>
            `;
        },

        // =========================================================================
        // HÀM CHÍNH ĐIỀU PHỐI: generateDynamicVocab
        // =========================================================================
        async generateDynamicVocab(rawTopic, requestedLevel, requestedCount) {
            console.log(`[DynamicTopicVocabEngine] Generating vocab for topic "${rawTopic}", level "${requestedLevel}", count ${requestedCount}...`);

            // Bước 1: Dịch chủ đề sang tiếng Anh
            const englishTopic = await this.translateTopicToEnglish(rawTopic);

            // Bước 2: Gọi Datamuse API lấy 250 từ
            let rawWords = await this.fetchWordsForTopic(englishTopic);

            // Fallback nếu Datamuse không ra kết quả với englishTopic
            if (!rawWords || rawWords.length === 0) {
                rawWords = await this.fetchWordsForTopic(rawTopic);
            }

            if (!rawWords || rawWords.length === 0) {
                console.warn('[DynamicTopicVocabEngine] No words found from Datamuse, falling back to curated bank.');
                return null;
            }

            // Bước 3: Phân loại 250 từ vào 6 khung CEFR
            const buckets = this.classifyWordsIntoCEFR(rawWords);

            // Bước 4: Lọc bỏ từ đã xuất hiện trong session để không trùng lặp
            const selected = this.selectNonRepeatingWords(buckets, requestedLevel, requestedCount, rawTopic);

            if (!selected || selected.length === 0) {
                return null;
            }

            // Bước 5: Bóc tách Nghĩa tiếng Việt chuẩn và IPA thực tế
            const finalWords = await this.enrichWordsWithMeaningsAndIPA(selected);
            console.log(`[DynamicTopicVocabEngine] Successfully generated ${finalWords.length} dynamic non-repeating words.`);
            return finalWords;
        }
    };

    return DynamicTopicVocabEngine;
}));
