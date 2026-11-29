/**
 * =========================================================================
 * LOCAL WRITING & SPEAKING GRADER ENGINE (STANDALONE · 0% API · 0% AI VOICE)
 * =========================================================================
 * Hệ thống chấm điểm tự động chạy 100% cục bộ (offline-first, không gọi API,
 * không dùng giọng AI), hoạt động độc lập trên cả Trình duyệt và Node.js.
 * - gradeWriting(text, prompt): Phân tích ngữ pháp, cấu trúc câu, mạo từ,
 *   chia động từ, bẫy lỗi Việt-Anh, độ đa dạng từ vựng, chống spam/lặp câu.
 * - gradeSpeaking(rawSpoken, prompt, opts): Chuẩn hóa số/giờ/viết tắt, căn
 *   dóng chuỗi DP toàn cục (Needleman-Wunsch), bắt rớt âm cuối (-s/-ed/-t/-d),
 *   nhầm cặp -teen/-ty và tính WPM theo độ đầy đủ thực tế.
 * =========================================================================
 */

(function (root, factory) {
    if (typeof module === 'object' && module.exports) {
        module.exports = factory();
    } else {
        root.LocalWritingSpeakingGrader = factory();
    }
}(typeof globalThis !== 'undefined' ? globalThis : this, function () {
    'use strict';

    const CONNECTORS = [
        'however', 'therefore', 'moreover', 'furthermore', 'consequently', 'nevertheless',
        'nonetheless', 'although', 'whereas', 'because', 'despite', 'thereby',
        'instead', 'conversely', 'albeit', 'notwithstanding', 'first', 'finally', 'thus',
        'meanwhile', 'otherwise', 'similarly', 'specifically', 'ultimately'
    ];

    const ENGLISH_ANCHOR_WORDS = new Set([
        'i', 'you', 'he', 'she', 'it', 'we', 'they', 'me', 'him', 'her', 'us', 'them',
        'my', 'your', 'his', 'its', 'our', 'their', 'this', 'that', 'these', 'those',
        'the', 'a', 'an', 'is', 'am', 'are', 'was', 'were', 'be', 'been', 'being',
        'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'can', 'could',
        'should', 'shall', 'may', 'might', 'must', 'in', 'on', 'at', 'to', 'for',
        'of', 'with', 'from', 'by', 'as', 'into', 'about', 'after', 'before', 'between',
        'and', 'or', 'but', 'so', 'if', 'when', 'while', 'because', 'although', 'whereas',
        'there', 'here', 'not', 'no', 'yes', 'all', 'every', 'some', 'any', 'many',
        'much', 'more', 'most', 'very', 'please', 'thanks', 'thank', 'work', 'study',
        'live', 'go', 'make', 'take', 'get', 'need', 'want', 'time', 'day', 'today'
    ]);

    const MISSPELLING_MAP = {
        recieve: 'receive',
        seperate: 'separate',
        definately: 'definitely',
        definitly: 'definitely',
        occured: 'occurred',
        occurence: 'occurrence',
        accomodate: 'accommodate',
        acommodate: 'accommodate',
        neccessary: 'necessary',
        necesary: 'necessary',
        enviroment: 'environment',
        goverment: 'government',
        managment: 'management',
        bussiness: 'business',
        successfull: 'successful',
        sucess: 'success',
        improvment: 'improvement',
        acheive: 'achieve',
        beleive: 'believe',
        thier: 'their',
        wich: 'which',
        becuase: 'because',
        becouse: 'because',
        untill: 'until',
        tommorow: 'tomorrow',
        tomorow: 'tomorrow',
        alot: 'a lot',
        experiance: 'experience',
        independant: 'independent',
        priviledge: 'privilege',
        recomend: 'recommend',
        writting: 'writing',
        begining: 'beginning',
        truely: 'truly',
        grammer: 'grammar',
        develope: 'develop'
    };

    const ABBREV_END_RE = /\b(?:e\.g|i\.e|etc|vs|mr|mrs|ms|dr|prof|st|no|fig|a\.m|p\.m)\.$/i;

    const NUMBER_ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine',
        'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
    const NUMBER_TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
    const ORDINAL_WORDS = {
        '1st': 'first', '2nd': 'second', '3rd': 'third', '4th': 'fourth', '5th': 'fifth',
        '6th': 'sixth', '7th': 'seventh', '8th': 'eighth', '9th': 'ninth', '10th': 'tenth',
        '11th': 'eleventh', '12th': 'twelfth', '13th': 'thirteenth', '14th': 'fourteenth',
        '15th': 'fifteenth', '16th': 'sixteenth', '17th': 'seventeenth', '18th': 'eighteenth',
        '19th': 'nineteenth', '20th': 'twentieth', '21st': 'twenty first', '22nd': 'twenty second',
        '23rd': 'twenty third', '24th': 'twenty fourth', '25th': 'twenty fifth',
        '30th': 'thirtieth', '31st': 'thirty first'
    };
    const TEEN_TY_SWAPS = {
        thirteen: 'thirty', thirty: 'thirteen',
        fourteen: 'forty', forty: 'fourteen',
        fifteen: 'fifty', fifty: 'fifteen',
        sixteen: 'sixty', sixty: 'sixteen',
        seventeen: 'seventy', seventy: 'seventeen',
        eighteen: 'eighty', eighty: 'eighteen',
        nineteen: 'ninety', ninety: 'nineteen'
    };
    const SPEECH_FILLERS = new Set(['um', 'uh', 'er', 'erm', 'hmm', 'mm']);

    function editDistance(a, b) {
        if (a === b) return 0;
        if (!a.length) return b.length;
        if (!b.length) return a.length;
        const dp = Array.from({ length: a.length + 1 }, (_, i) => [i]);
        for (let j = 1; j <= b.length; j++) dp[0][j] = j;
        for (let i = 1; i <= a.length; i++) {
            for (let j = 1; j <= b.length; j++) {
                const cost = a[i - 1] === b[j - 1] ? 0 : 1;
                dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
            }
        }
        return dp[a.length][b.length];
    }

    function numberToWords(n) {
        const num = parseInt(n, 10);
        if (!Number.isFinite(num) || num < 0 || num > 999999) return String(n);
        if (num < 20) return NUMBER_ONES[num];
        if (num < 100) {
            const ten = Math.floor(num / 10);
            const rem = num % 10;
            return rem ? `${NUMBER_TENS[ten]} ${NUMBER_ONES[rem]}` : NUMBER_TENS[ten];
        }
        if (num < 1000) {
            const hund = Math.floor(num / 100);
            const rem = num % 100;
            return rem ? `${NUMBER_ONES[hund]} hundred ${numberToWords(rem)}` : `${NUMBER_ONES[hund]} hundred`;
        }
        const thou = Math.floor(num / 1000);
        const rem = num % 1000;
        return rem ? `${numberToWords(thou)} thousand ${numberToWords(rem)}` : `${numberToWords(thou)} thousand`;
    }

    function yearToWords(yStr) {
        const y = parseInt(yStr, 10);
        if (y >= 2000 && y <= 2009) return `two thousand ${y === 2000 ? '' : NUMBER_ONES[y - 2000]}`.trim();
        if (y >= 1910 && y <= 2099) {
            const hi = Math.floor(y / 100);
            const lo = y % 100;
            return `${numberToWords(hi)} ${lo === 0 ? 'hundred' : (lo < 10 ? 'oh ' + NUMBER_ONES[lo] : numberToWords(lo))}`;
        }
        return numberToWords(y);
    }

    function matchesKeywordStem(lowerText, keyword) {
        const kw = String(keyword || '').trim().toLowerCase();
        if (!kw) return false;
        const escKw = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        if (new RegExp(`\\b${escKw}\\b`, 'i').test(lowerText)) return true;
        if (kw.length >= 4) {
            const stem = kw.replace(/(?:ing|ed|es|s|e|y)$/i, '');
            const prefix = stem.length >= 4 ? stem : kw.slice(0, 4);
            const escPref = prefix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            return new RegExp(`\\b${escPref}[a-z]{0,5}\\b`, 'i').test(lowerText);
        }
        return false;
    }

    // =========================================================================
    // 1. LOCAL WRITING DIAGNOSTICS & GRADER
    // =========================================================================
    function diagnoseWriting(raw) {
        const diagnostics = [];
        const seen = new Set();
        const add = (code, msg, fix, excerpt = '', severity = 'medium') => {
            const key = `${code}:${excerpt.toLowerCase()}`;
            if (seen.has(key)) return;
            seen.add(key);
            diagnostics.push({ code, msg, fix, excerpt, severity });
        };
        const scan = (re, onMatch) => {
            const flags = re.flags.includes('g') ? re.flags : re.flags + 'g';
            const rx = new RegExp(re.source, flags);
            let m;
            while ((m = rx.exec(raw)) !== null) {
                onMatch(m);
            }
        };

        // A. Pronoun "I" & sentence capitalization / punctuation
        if (/(?:^|[\s([{"'])i(?=$|[\s.,!?;:)'"\-])/.test(raw)) {
            add('pronoun_i', 'Đại từ ngôi thứ nhất "I" viết thường ("i")', 'Viết hoa thành "I"', 'i', 'medium');
        }

        scan(/\b([a-z]{2,})\s+\1\b/gi, m => {
            const w = m[1].toLowerCase();
            if (w !== 'had' && w !== 'that') {
                add('repeat_word', `Lặp từ liền kề "${m[0]}"`, m[1], m[0], 'medium');
            }
        });

        // Split into individual sentences for clause-local checks (including sentence 0)
        const sentenceMatches = raw.match(/[^.!?]+[.!?]*/g) || [raw];
        sentenceMatches.forEach((sentRaw, idx) => {
            const sent = sentRaw.trim();
            if (!sent) return;
            const prev = idx > 0 ? (sentenceMatches[idx - 1] || '').trim() : '';
            if ((idx === 0 || !ABBREV_END_RE.test(prev)) && /^[a-z]{2,}/.test(sent)) {
                const firstW = sent.match(/^[a-z]+/)?.[0] || sent.slice(0, 12);
                add('cap_sentence', `Đầu câu chưa viết hoa ("${firstW}")`, firstW.charAt(0).toUpperCase() + firstW.slice(1), firstW, 'low');
            }
            if (/\b(?:although|even though|though)\b.+\bbut\b/i.test(sent)) {
                add('double_although_but', 'Dùng thừa cặp liên từ "Although/Though ... but ..." trong cùng câu', 'Bỏ "but" khi đầu câu đã có "Although/Though"', sent.slice(0, 60), 'high');
            }
            if (/\b(?:because|since)\b.+\bso\b/i.test(sent)) {
                add('double_because_so', 'Dùng thừa cặp liên từ "Because/Since ... so ..." trong cùng câu', 'Bỏ "so" khi đã có "Because"', sent.slice(0, 60), 'high');
            }
            // Past/future time-marker vs verb tense conflict within same sentence
            const hasPastMarker = /\b(?:yesterday|last\s+(?:night|week|month|year|friday|monday|weekend)|(?:\d+|two|three|four|five|several|few)\s+(?:days?|weeks?|months?|years?)\s+ago)\b/i.test(sent);
            if (hasPastMarker) {
                const pastMiss = sent.match(/\b(I|we|they|you|he|she|it)\s+(go|come|buy|see|meet|send|write|visit|arrive|leave|take|make|eat|drink)\b/i);
                if (pastMiss) {
                    const before = sent.slice(0, pastMiss.index).trim().toLowerCase();
                    if (!/\b(?:did|didn't|did not|can|could|will|would|should|might|may|must|to)\s*$/.test(before)) {
                        add('past_marker_v1', `Câu có mốc quá khứ nhưng động từ "${pastMiss[0]}" chưa chia V2/ed`, `Chia quá khứ cho "${pastMiss[2]}"`, pastMiss[0], 'high');
                    }
                }
            }
            const hasFutureMarker = /\b(?:tomorrow|next\s+(?:week|month|year|monday|friday))\b/i.test(sent);
            if (hasFutureMarker) {
                const futBad = sent.match(/\b(I|we|they|you|he|she|it)\s+(went|came|bought|saw|met|sent|wrote|visited|arrived)\b/i);
                if (futBad) {
                    add('future_marker_v2', `Câu có mốc tương lai nhưng động từ "${futBad[0]}" đang chia quá khứ`, `Dùng "will + V0"`, futBad[0], 'high');
                }
            }
        });

        if (/[a-z],[a-z]/i.test(raw)) {
            add('comma_space', 'Thiếu dấu cách sau dấu phẩy (",")', 'Thêm 1 dấu cách sau dấu phẩy', raw.match(/[a-z],[a-z]/i)?.[0] || '', 'low');
        }
        if (/(?:\.\.|,,|!!|\?\?)/.test(raw.replace(/\.\.\./g, ''))) {
            add('double_punct', 'Dư dấu câu liên tiếp (.. / ,,)', 'Chỉ giữ 1 dấu câu chuẩn', raw.match(/\.\.|,,|!!|\?\?/)[0], 'low');
        }

        // B. Uncountable nouns & quantifier mismatches (global /g)
        scan(/\b(informations|advices|equipments|furnitures|knowledges|homeworks|researches|softwares|feedbacks|traffics|luggages|baggages|moneys|evidences|progresses|staffs)\b/gi, m => {
            add('uncountable_s', `Danh từ không đếm được thêm "s" (${m[1]})`, m[1].slice(0, -1), m[1], 'high');
        });
        scan(/\b(much)\s+(people|reasons|benefits|problems|issues|hours|days|weeks|months|years|employees|workers|students|items|things|companies|emails|meetings|boxes)\b/gi, m => {
            add('much_plural', `Dùng "much" sai trước danh từ đếm được số nhiều ("${m[0]}")`, `many ${m[2]}`, m[0], 'high');
        });
        scan(/\b(two|three|four|five|six|seven|eight|nine|ten|several|many|numerous|various|multiple)\s+(book|student|teacher|worker|employee|manager|client|customer|reason|benefit|advantage|problem|issue|question|mistake|error|idea|example|option|solution|meeting|email|message|letter|report|item|box|room|hour|day|week|month|year|dollar|ticket|product|service)\b(?![-\w]|['’]s|\s+(?:of\b|in\b|[a-z]*s\b|policy|policies|plan|plans|program|programs|system|systems|team|teams|department|departments|meeting|meetings|report|reports|training|schedule|support|service|services|management|fee|fees|cost|costs|list|lists|rate|rates|level|levels|time|times|experience|skill|skills|work|group|groups|data|process))/gi, m => {
            add('plural_noun_s', `Danh từ đếm được sau "${m[1]}" phải chia số nhiều ("${m[0]}")`, `${m[1]} ${m[2]}s`, m[0], 'high');
        });

        // C. Prepositions & collocations (global /g)
        scan(/\bdespite\s+of\b/gi, m => {
            add('despite_of', 'Sai cấu trúc "despite of"', 'despite + danh từ/V-ing (hoặc in spite of)', m[0], 'high');
        });
        scan(/\b(discuss|mention|emphasize|stress)\s+about\b/gi, m => {
            add('transitive_about', `Thừa giới từ "about" sau ngoại động từ "${m[1]}"`, `${m[1]} + tân ngữ trực tiếp`, m[0], 'high');
        });
        scan(/\b(return|reply|respond)\s+back\b/gi, m => {
            add('redundant_back', `Thừa chữ "back" trong "${m[0]}"`, m[1], m[0], 'medium');
        });
        scan(/\brepeat\s+again\b/gi, m => {
            add('repeat_again', 'Lặp nghĩa thừa "again" trong "repeat again"', 'repeat', m[0], 'medium');
        });
        scan(/\b(depend|depends|depended|rely|relies)\s+(?:of|with|to|in)\b/gi, m => {
            add('prep_depend', `Sai giới từ sau "${m[1]}"`, `${m[1]} on`, m[0], 'high');
        });
        scan(/\binterested\s+on\b/gi, m => {
            add('prep_interested', 'Sai giới từ "interested on"', 'interested in', m[0], 'medium');
        });
        scan(/\blisten\s+(?:the\s+|my\s+|some\s+)?(?:music|radio|podcast|audio|song|songs|news|teacher|lecture)\b/gi, m => {
            add('listen_to', `Thiếu giới từ "to" trong "${m[0]}"`, m[0].replace(/^listen\s+/i, 'listen to '), m[0], 'high');
        });
        scan(/\bgo\s+to\s+home\b/gi, m => {
            add('go_home', 'Thừa giới từ "to" trước "home" ("go to home")', 'go home', m[0], 'medium');
        });
        scan(/\barrive\s+to\s+(?:the\s+|my\s+|our\s+)?(?:office|airport|station|school|work|city|hotel|meeting)\b/gi, m => {
            add('arrive_to', `Dùng sai "arrive to ..." (${m[0]})`, 'arrive at (địa điểm) hoặc arrive in (thành phố/quốc gia)', m[0], 'high');
        });

        // D. Subject-verb agreement, missing to-be, passive V3/ed, modal/auxiliary verb forms
        scan(/\bI\s+is\b/g, m => add('sva_i_is', 'Sai chia động từ "I is"', 'I am', m[0], 'high'));
        scan(/(?:^|\b(?:every\s+(?:day|morning|week|year)|today|now|usually|often|always|and|but|so|because|that|when|if|since|while)\s+|[.!?,;]\s+)(we|they|you)\s+(is|was)\b/gi, m => {
            add('sva_plural', `Sai hòa hợp chủ–vị "${m[1]} ${m[2]}"`, `${m[1]} ${m[2].toLowerCase() === 'is' ? 'are' : 'were'}`, `${m[1]} ${m[2]}`, 'high');
        });
        scan(/\b(he|she|it)\s+(are|am)\b/gi, m => {
            add('sva_singular_be', `Sai chia động từ "${m[1]} ${m[2]}"`, `${m[1]} is`, `${m[1]} ${m[2]}`, 'high');
        });
        scan(/\b(he|she|it)\s+were\b/gi, m => {
            const before = raw.slice(Math.max(0, m.index - 18), m.index).toLowerCase();
            if (!/\b(?:if|wish|as though|as if)\s*$/.test(before)) {
                add('sva_singular_were', `Sai thì "${m[1]} were" ở câu trần thuật`, `${m[1]} was`, `${m[1]} were`, 'high');
            }
        });
        scan(/\b(I|we|they|you)\s+(am|is|are)\s+(agree|disagree|go|come|work|study|live|think|know|want|need|like|love|hate|prefer|belong|depend|seem|appear|understand|remember|forget|happen)\b/gi, m => {
            add('redundant_be', `Dư động từ to-be trước động từ thường ("${m[0]}")`, `${m[1]} ${m[3]}`, m[0], 'high');
        });
        scan(/\b(he|she|it)\s+is\s+(agree|disagree|go|come|work|study|live|think|know|want|need|like|love|hate|prefer|belong|depend|seem|appear|understand|remember|forget|happen)\b/gi, m => {
            add('redundant_be_sg', `Dư "is" trước động từ thường ("${m[0]}")`, `${m[1]} ${m[2]}s`, m[0], 'high');
        });
        scan(/\b(he|she|it)\s+(go|do|have|make|take|want|need|like|work|live|know|think|say|see|get|give|come|seem|feel|try|help)\b/gi, m => {
            const before = raw.slice(Math.max(0, m.index - 24), m.index).trim().toLowerCase();
            if (/\b(?:can|could|will|would|should|shall|may|might|must|did|does|do|make|makes|made|let|lets|help|helps|helped|watch|see|saw|hear|heard|have|had)\s*$/.test(before)) return;
            const v = m[2].toLowerCase();
            const fixedV = v === 'have' ? 'has' : (v === 'go' || v === 'do') ? v + 'es' : v === 'try' ? 'tries' : v + 's';
            add('missing_3rd_s', `Chủ ngữ "${m[1]}" thiếu chia thì hiện tại đơn ("${m[1]} ${v}")`, `${m[1]} ${fixedV}`, `${m[1]} ${v}`, 'high');
        });
        scan(/\b(can|could|will|would|should|shall|may|might|must)\s+(to\s+[a-z]+|goes|makes|takes|works|needs|wants|lives|comes|has|is|are|was|were|went|did|made|took|worked)\b/gi, m => {
            add('modal_bad_verb', `Sau động từ khuyết thiếu "${m[1]}" phải là V-nguyên mẫu ("${m[0]}")`, `${m[1]} + V-inf`, m[0], 'high');
        });
        scan(/\b(didn't|don't|doesn't|did not|do not|does not)\s+(went|did|made|took|gave|came|saw|worked|lived|wanted|needed|liked|goes|makes|takes|works|lives|wants|needs|has|is|are|was|were)\b/gi, m => {
            add('aux_bad_verb', `Sau trợ động từ "${m[1]}" phải dùng động từ nguyên mẫu ("${m[0]}")`, `Đưa "${m[2]}" về nguyên mẫu (V0)`, m[0], 'high');
        });
        scan(/(?:^|[.!?,;]\s+|\band\s+|\bbut\s+|\bbecause\s+|\bso\s+|\bwhen\s+|\bif\s+)(I|we|they|you|he|she|it)\s+((?:very|really|so|quite)\s+)?(happy|sad|tired|busy|late|early|ready|sorry|sure|angry|hungry|free|tall|short|good|bad|big|small|clean|dirty|quiet|noisy|expensive|cheap|important|easy|difficult|hard|slow|fast|helpful|useful)\b(?!\s+[a-z]{2,}\b)/gi, m => {
            const subj = m[1].toLowerCase();
            const beVerb = subj === 'i' ? 'am' : (subj === 'he' || subj === 'she' || subj === 'it') ? 'is' : 'are';
            add('missing_tobe_adj', `Thiếu động từ to-be trước tính từ ("${m[0].trim()}")`, `${m[1]} ${beVerb} ${(m[2] || '') + m[3]}`, m[0].trim(), 'high');
        });
        scan(/\b(was|were|been)\s+(build|write|send|give|take|make|break|speak|steal|choose|forget|drive|ride|hide|throw|tear|wear|know|show|grow|draw)\b|\b(is|are)\s+(build|write|send|give|take|make|break|speak|steal|choose)\s+(?:by\b|in\b|on\b|at\b|for\b|[.,!?])/gi, m => {
            const aux = m[1] || m[3];
            const vb = m[2] || m[4];
            add('passive_v3', `Câu bị động sau "${aux}" phải dùng phân từ 2 (V3/ed), không dùng "${vb}"`, `${aux} + V3/ed`, `${aux} ${vb}`, 'high');
        });
        scan(/\bthere\s+is\s+(?:many|several|two|three|four|five|six|seven|eight|nine|ten|numerous|various|some\s+(?:reasons|people|problems|benefits|ways|items|students|workers|companies))\b/gi, m => {
            add('there_is_plural', 'Sai hòa hợp số lượng "There is" đi với danh từ số nhiều', 'There are + danh từ số nhiều', m[0], 'high');
        });
        scan(/\bthere\s+are\s+(?:a|an)\s+[a-z]+\b/gi, m => {
            add('there_are_sg', 'Sai hòa hợp "There are" đi với danh từ số ít ("a/an")', 'There is a/an + danh từ số ít', m[0], 'high');
        });

        // E. Articles a / an (accurate consonant-sound exceptions & lowercase vowel initialisms)
        const consSoundURe = /^(?:uni(?:que|t|ted|form|verse|versity|on|versal|lateral)|us(?:e|ed|eful|eless|er|ual|ually)|ut(?:ensil|ility|opian?)|eu[a-z]+|uk[a-z]*|one(?:-|\b)|once\b)/i;
        const vowelInitialismRe = /^(?:sms|mba|msc|mph|hr|html|http|fbi|faq|lcd|led|mp3|mp4|ngo|nfl|nhs|rsvp|x-ray|xbox|xl|xs|sos)$/i;
        scan(/\ba\s+(hour|honest|honor|honour|heir|[aeiou][a-z]{1,})\b/gi, m => {
            const nextW = m[1];
            if (consSoundURe.test(nextW)) return;
            add('article_a_an', `Dùng sai mạo từ "a" trước âm nguyên âm ("${m[0]}")`, `an ${nextW}`, m[0], 'medium');
        });
        scan(/\ban\s+([bcdfghjklmnpqrstvwxyz][a-z\-]{1,})\b/g, m => {
            const nextW = m[1];
            if (/^(?:hour|honest|honor|honour|heir)/i.test(nextW) || vowelInitialismRe.test(nextW)) return;
            add('article_an_cons', `Dùng sai mạo từ "an" trước âm phụ âm ("${m[0]}")`, `a ${nextW}`, m[0], 'medium');
        });

        // F. Common spelling errors
        const cleanTokens = raw.split(/\s+/);
        for (const tok of cleanTokens) {
            const alpha = tok.replace(/[^a-zA-Z]/g, '').toLowerCase();
            if (alpha && MISSPELLING_MAP[alpha]) {
                add('spelling_' + alpha, `Sai chính tả "${alpha}"`, MISSPELLING_MAP[alpha], alpha, 'medium');
            }
        }

        return diagnostics;
    }

    function analyzeEnglishValidity(words) {
        if (!words.length) return { isValid: false, reason: 'Bài viết trống', nonAsciiRatio: 0, gibberishCount: 0 };
        let nonAscii = 0;
        let gibberish = 0;
        let anchorHits = 0;

        words.forEach(w => {
            if (/[^\x00-\x7F]/.test(w)) {
                const asciiOnly = w.replace(/[“”’—–.,!?;:'"()\-]/g, '');
                if (/[^\x00-\x7F]/.test(asciiOnly)) nonAscii++;
            }
            const clean = w.toLowerCase().replace(/[^a-z]/g, '');
            if (!clean) return;
            if (ENGLISH_ANCHOR_WORDS.has(clean)) anchorHits++;
            if (clean.length >= 5 && !/[aeiouy]/i.test(clean)) gibberish++;
            if (/(.)\1{3,}/i.test(clean)) gibberish++;
        });

        const nonAsciiRatio = nonAscii / words.length;
        const gibberishRatio = gibberish / words.length;
        const anchorRatio = anchorHits / words.length;

        if (nonAsciiRatio > 0.2) {
            return { isValid: false, reason: 'Đoạn văn chứa quá nhiều ký tự/từ không phải tiếng Anh', nonAsciiRatio, gibberish };
        }
        if (gibberish >= 2 || gibberishRatio > 0.15) {
            return { isValid: false, reason: 'Phát hiện chuỗi ký tự vô nghĩa hoặc gõ phím lặp bất thường', nonAsciiRatio, gibberish };
        }
        if (words.length >= 10 && anchorRatio < 0.1) {
            return { isValid: false, reason: 'Thiếu từ chức năng/cấu trúc tiếng Anh cơ bản (có dấu hiệu liệt kê từ rời rạc hoặc sai ngôn ngữ)', nonAsciiRatio, gibberish };
        }
        return { isValid: true, reason: '', nonAsciiRatio, gibberish };
    }

    function gradeWriting(text, prompt = {}) {
        const raw = String(text || '').trim();
        const words = raw ? raw.split(/\s+/).filter(Boolean) : [];
        const wordCount = words.length;
        const lower = raw.toLowerCase();
        const minWords = Number(prompt.minWords) || 25;
        const targetMaxWords = Number(prompt.targetMaxWords) || 80;
        const keywords = Array.isArray(prompt.keywords) ? prompt.keywords : [];
        const level = String(prompt.level || 'A1').toUpperCase();

        const validity = analyzeEnglishValidity(words);
        const rawSentences = raw.split(/[.!?]+/).map(s => s.trim()).filter(s => s.length >= 4);
        const normSentenceSet = new Set(rawSentences.map(s => s.toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, ' ').trim()));
        const duplicateSentences = Math.max(0, rawSentences.length - normSentenceSet.size);

        const normTokens = words.map(w => w.toLowerCase().replace(/[^a-z0-9']/g, '')).filter(Boolean);
        const uniqueRatio = normTokens.length ? Math.round((new Set(normTokens).size / normTokens.length) * 100) : 0;

        // Anti-copy check against prompt.sample or prompt.instruction (3-gram overlap)
        const trigramOverlap = (sourceText) => {
            const ref = String(sourceText || '').toLowerCase().split(/\s+/).map(w => w.replace(/[^a-z0-9']/g, '')).filter(Boolean);
            if (normTokens.length < 12 || ref.length < 12) return 0;
            const refSet = new Set();
            for (let i = 0; i <= ref.length - 3; i++) refSet.add(`${ref[i]} ${ref[i + 1]} ${ref[i + 2]}`);
            let hits = 0;
            const totalG = normTokens.length - 2;
            for (let i = 0; i <= normTokens.length - 3; i++) {
                if (refSet.has(`${normTokens[i]} ${normTokens[i + 1]} ${normTokens[i + 2]}`)) hits++;
            }
            return totalG > 0 ? hits / totalG : 0;
        };
        const sampleCopyRatio = prompt.sample ? trigramOverlap(prompt.sample) : 0;
        const instrCopyRatio = prompt.instruction ? trigramOverlap(prompt.instruction) : 0;
        const isCopied = sampleCopyRatio >= 0.78 || instrCopyRatio >= 0.7;

        // 1. Word count & repetition-adjusted length (max 30)
        const effectiveWordCount = rawSentences.length && duplicateSentences > 0
            ? Math.max(1, Math.round(wordCount * (normSentenceSet.size / rawSentences.length)))
            : wordCount;
        let lengthScore = 0;
        if (effectiveWordCount >= minWords && wordCount <= targetMaxWords + 40) {
            lengthScore = 30;
        } else if (effectiveWordCount >= Math.floor(minWords * 0.65)) {
            lengthScore = 20;
        } else if (effectiveWordCount > 0) {
            lengthScore = 8;
        }
        if (wordCount >= 18 && uniqueRatio < 35) {
            lengthScore = Math.min(lengthScore, 10);
        }

        // 2. Topic keywords coverage with inflection/stem match (max 30)
        const matchedKeywords = keywords.filter(kw => matchesKeywordStem(lower, kw));
        const missingKeywords = keywords.filter(kw => !matchedKeywords.includes(kw));
        const kwTarget = Math.max(2, Math.ceil(keywords.length * 0.5));
        const keywordScore = keywords.length
            ? Math.round(Math.min(1, matchedKeywords.length / kwTarget) * 30)
            : 25;

        // 3. Cohesion & sentence structure (max 25)
        const usedConnectors = CONNECTORS.filter(c => new RegExp(`\\b${c}\\b`, 'i').test(lower));
        const avgLen = rawSentences.length ? wordCount / rawSentences.length : 0;
        let cohesionScore = Math.min(15, usedConnectors.length * 5);
        if (rawSentences.length >= 3 && avgLen >= 7) cohesionScore += 10;
        else if (rawSentences.length >= 2) cohesionScore += 5;
        if (duplicateSentences > 0) cohesionScore = Math.max(0, cohesionScore - duplicateSentences * 6);
        if (uniqueRatio < 45 && wordCount >= 20) cohesionScore = Math.max(0, cohesionScore - 5);
        cohesionScore = Math.min(25, cohesionScore);

        // 4. Grammar & mechanics (max 15 minus severity-weighted penalties)
        const diagnostics = diagnoseWriting(raw);
        if (duplicateSentences > 0) {
            diagnostics.push({
                code: 'duplicate_sentence',
                msg: `Lặp nguyên câu giống nhau ${duplicateSentences} lần`,
                fix: 'Viết ý mới hoặc diễn đạt lại (paraphrase) thay vì chép lặp câu cũ',
                excerpt: '',
                severity: 'medium'
            });
        }
        const startsCap = /^[A-Z]/.test(raw);
        const endsPunct = /[.!?]$/.test(raw);
        const hasLowerWord = /[a-z]{2,}/.test(raw);
        const rawMechanics = (startsCap ? 5 : 0) + (endsPunct ? 5 : 0) + (hasLowerWord ? 5 : 0);
        const diagPenalty = diagnostics.reduce((sum, d) => sum + (d.severity === 'high' ? 4 : d.severity === 'medium' ? 2 : 1), 0);
        const mechanicsScore = Math.max(0, rawMechanics - Math.min(15, diagPenalty));

        let total = Math.min(100, lengthScore + keywordScore + cohesionScore + mechanicsScore);
        const highErrors = diagnostics.filter(d => d.severity === 'high').length;
        if (!validity.isValid || isCopied) {
            total = Math.min(total, isCopied ? 20 : 18);
        } else if (highErrors >= 4) {
            total = Math.min(total, 60);
        } else if (highErrors >= 2 && total >= 78) {
            total = 74;
        }

        const passed = validity.isValid && !isCopied && total >= 65 && effectiveWordCount >= Math.min(20, Math.floor(minWords * 0.65));

        // Build localized detailed critique directly at browser
        const strengths = [];
        const improvements = [];
        if (isCopied) {
            improvements.push('Bài làm trùng quá nhiều với bài mẫu hoặc đề bài (≥ 70%) — hãy tự diễn đạt lại bằng câu chữ của bạn.');
        } else if (!validity.isValid) {
            improvements.push(validity.reason);
        } else {
            if (lengthScore >= 25) strengths.push(`Độ dài ${wordCount} từ đạt chuẩn trình độ ${level}.`);
            if (matchedKeywords.length >= 3) strengths.push(`Dùng đúng ${matchedKeywords.length}/${keywords.length} từ khóa trọng tâm (${matchedKeywords.slice(0, 4).join(', ')}).`);
            if (usedConnectors.length >= 2) strengths.push(`Liên kết mạch lạc với từ nối: ${usedConnectors.slice(0, 4).join(', ')}.`);
            if (uniqueRatio >= 62 && wordCount >= 25) strengths.push(`Độ đa dạng từ vựng tốt (${uniqueRatio}%).`);
            if (diagnostics.length === 0 && startsCap && endsPunct) strengths.push('Không phát hiện lỗi ngữ pháp/chính tả cơ bản trong câu.');

            if (effectiveWordCount < minWords) {
                improvements.push(`Triển khai thêm chi tiết để đạt tối thiểu ${minWords} từ (hiện có ${effectiveWordCount} từ hữu ích).`);
            }
            if (missingKeywords.length) {
                improvements.push(`Bổ sung thêm từ vựng đúng chủ đề: ${missingKeywords.slice(0, 3).join(', ')}.`);
            }
            if (usedConnectors.length === 0 && wordCount >= 25) {
                improvements.push('Thêm ít nhất 1–2 từ nối (however, because, therefore, first, moreover) để nối ý tự nhiên.');
            }
            if (!startsCap || !endsPunct) {
                improvements.push('Kiểm tra viết hoa chữ cái đầu đoạn và kết thúc bằng dấu chấm/chấm hỏi chuẩn.');
            }
            if (diagnostics.length) {
                improvements.push(...diagnostics.slice(0, 4).map(d => `${d.msg} → Sửa: ${d.fix}`));
            }
        }

        const cefrEstimate = (!validity.isValid || isCopied)
            ? 'Chưa hợp lệ'
            : total >= 88 ? level : total >= 72 ? `${level} (Đạt chuẩn)` : total >= 55 ? 'Cần củng cố' : 'Dưới ngưỡng';

        const feedbackLines = [
            `Đánh giá tự động (Offline · ${level}): Đạt ${total}/100 điểm (${cefrEstimate}) · ${wordCount} từ · ${rawSentences.length} câu · Đa dạng từ vựng ${uniqueRatio}%.`,
            strengths.length ? `• Điểm mạnh:\n  - ${strengths.join('\n  - ')}` : '',
            improvements.length ? `• Cần chỉnh sửa / nâng band:\n  - ${improvements.join('\n  - ')}` : ''
        ].filter(Boolean);

        return {
            engine: 'Local Grammar & Rubric Engine (0% API)',
            total,
            passed,
            cefrEstimate,
            isValidEnglish: validity.isValid && !isCopied,
            isCopied,
            invalidReason: isCopied ? 'Sao chép bài mẫu/đề bài' : validity.reason,
            wordCount,
            effectiveWordCount,
            sentencesCount: rawSentences.length,
            duplicateSentences,
            lexicalDiversity: uniqueRatio,
            lengthScore,
            keywordScore,
            cohesionScore,
            mechanicsScore,
            diagnostics,
            matchedKeywords,
            missingKeywords: missingKeywords.slice(0, 4),
            usedConnectors,
            strengths,
            improvements,
            feedback: feedbackLines.join('\n')
        };
    }

    // =========================================================================
    // 2. LOCAL SPEAKING PRONUNCIATION, ENDING-SOUND & DP ALIGNMENT GRADER
    // =========================================================================
    function canonicalizeSpeechTokens(rawText, stripFillers = false) {
        let s = String(rawText || '')
            .replace(/(\d),(\d{3})/g, '$1$2')
            .replace(/[/↘↗“”",!?;:()\[\]—–]/g, ' ')
            .replace(/’/g, "'")
            .toLowerCase();

        // Normalize currency ($50 / $12.50 / £20 / €30) & decimals (12.5)
        s = s.replace(/\$\s*(\d+)\.(\d{2})\b/g, (_, d, c) => `${numberToWords(d)} dollars ${numberToWords(c)}`);
        s = s.replace(/\$\s*(\d+)\b/g, (_, d) => `${numberToWords(d)} dollars`);
        s = s.replace(/£\s*(\d+)\b/g, (_, d) => `${numberToWords(d)} pounds`);
        s = s.replace(/(\d+)\.(\d+)\s*%/g, (_, a, b) => `${numberToWords(a)} point ${b.split('').map(numberToWords).join(' ')} percent`);
        s = s.replace(/(\d+)\s*%/g, (_, n) => `${numberToWords(n)} percent`);
        s = s.replace(/\b(\d+)\.(\d+)\b/g, (_, a, b) => `${numberToWords(a)} point ${b.split('').map(numberToWords).join(' ')}`);
        s = s.replace(/\./g, ' ');

        // Normalize time forms e.g. 8:00 -> eight oclock, 7:15 -> seven fifteen
        s = s.replace(/\b(\d{1,2}):00\b/g, (_, h) => `${numberToWords(h)} oclock`);
        s = s.replace(/\b(\d{1,2}):(\d{2})\b/g, (_, h, m) => `${numberToWords(h)} ${numberToWords(m)}`);
        // Normalize o'clock / o clock -> oclock BEFORE splitting
        s = s.replace(/\bo['’]?\s*clock\b/g, 'oclock');
        // Expand common English contractions symmetrically so Web Speech API output matches target
        const contractions = [
            [/\blet's\b/g, 'let us'],
            [/\bi'm\b/g, 'i am'],
            [/\bi'll\b/g, 'i will'],
            [/\bwe'll\b/g, 'we will'],
            [/\bthey'll\b/g, 'they will'],
            [/\byou'll\b/g, 'you will'],
            [/\bit's\b/g, 'it is'],
            [/\bthat's\b/g, 'that is'],
            [/\bwhat's\b/g, 'what is'],
            [/\bdon't\b/g, 'do not'],
            [/\bdoesn't\b/g, 'does not'],
            [/\bdidn't\b/g, 'did not'],
            [/\bcan't\b/g, 'can not'],
            [/\bcannot\b/g, 'can not'],
            [/\bwon't\b/g, 'will not']
        ];
        contractions.forEach(([re, rep]) => { s = s.replace(re, rep); });
        // Ordinals, 4-digit years (1910-2099), & integers 0..999999
        s = s.replace(/\b(\d+(?:st|nd|rd|th))\b/g, m => ORDINAL_WORDS[m] || m);
        s = s.replace(/\b(19\d{2}|20\d{2})\b/g, (_, y) => yearToWords(y));
        s = s.replace(/\btwo thousand(?:\s+and)?\s+(ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty(?:\s+[a-z]+)?|thirty(?:\s+[a-z]+)?)\b/g, 'twenty $1');
        s = s.replace(/\b(\d{1,6})\b/g, (_, n) => numberToWords(n));

        const rawParts = s.replace(/-/g, ' ').split(/\s+/).map(w => w.replace(/[^a-z0-9']/g, '').trim()).filter(Boolean);
        return stripFillers ? rawParts.filter(w => !SPEECH_FILLERS.has(w)) : rawParts;
    }

    function tokenizeDisplayTarget(lines) {
        const joined = Array.isArray(lines) ? lines.join(' ') : String(lines || '');
        // Keep user-facing original tokens from prompt lines, aligning hyphen/o'clock nicely
        const chunks = joined
            .replace(/[/↘↗“”".,!?;:()\[\]—–]/g, ' ')
            .replace(/’/g, "'")
            .split(/\s+/)
            .map(w => w.trim())
            .filter(Boolean);

        const items = [];
        chunks.forEach(orig => {
            const normList = canonicalizeSpeechTokens(orig, false);
            if (normList.length === 0) return;
            if (normList.length === 1) {
                items.push({ orig, norm: normList[0] });
            } else {
                // Multi-word target token (e.g. "thirty-two" -> "thirty", "two"; "let's" -> "let", "us")
                const subOrig = orig.includes('-') ? orig.split('-').filter(Boolean) : [];
                normList.forEach((n, i) => {
                    items.push({ orig: subOrig[i] || (i === 0 ? orig : n), norm: n });
                });
            }
        });
        return items;
    }

    function classifyNearMatch(targetNorm, spokenNorm) {
        if (targetNorm === spokenNorm) return { status: 'hit', kind: '' };
        if (TEEN_TY_SWAPS[targetNorm] && TEEN_TY_SWAPS[targetNorm] === spokenNorm) {
            return { status: 'near', kind: 'teen_ty_swap' };
        }
        const strippedTarget = targetNorm.replace(/(?:es|s|ed|d)$/, '');
        if (strippedTarget && strippedTarget.length >= 2 && strippedTarget === spokenNorm) {
            return { status: 'near', kind: 'ending_drop' };
        }
        const strippedSpoken = spokenNorm.replace(/(?:es|s|ed|d)$/, '');
        if (strippedSpoken && strippedSpoken.length >= 2 && strippedSpoken === targetNorm) {
            return { status: 'near', kind: 'extra_ending' };
        }
        const dist = editDistance(targetNorm, spokenNorm);
        const maxDist = targetNorm.length >= 7 ? 2 : targetNorm.length >= 4 ? 1 : 0;
        if (maxDist > 0 && dist <= maxDist) {
            return { status: 'near', kind: 'phonetic_near' };
        }
        return { status: 'miss', kind: '' };
    }

    function alignSpeechTokens(targetItems, spokenNorm) {
        const n = targetItems.length;
        const m = spokenNorm.length;
        // Needleman-Wunsch DP table
        const score = Array.from({ length: n + 1 }, () => new Float32Array(m + 1));
        const trace = Array.from({ length: n + 1 }, () => new Uint8Array(m + 1)); // 1: diag, 2: up (skip target), 3: left (skip spoken filler)
        const GAP_T = -1.2;
        const GAP_S = -0.7;

        for (let i = 1; i <= n; i++) { score[i][0] = i * GAP_T; trace[i][0] = 2; }
        for (let j = 1; j <= m; j++) { score[0][j] = j * GAP_S; trace[0][j] = 3; }

        for (let i = 1; i <= n; i++) {
            const tNorm = targetItems[i - 1].norm;
            for (let j = 1; j <= m; j++) {
                const sNorm = spokenNorm[j - 1];
                const cls = classifyNearMatch(tNorm, sNorm);
                const pairScore = cls.status === 'hit' ? 3.0 : cls.status === 'near' ? 1.4 : -2.5;
                const dScore = score[i - 1][j - 1] + pairScore;
                const uScore = score[i - 1][j] + GAP_T;
                const lScore = score[i][j - 1] + GAP_S;
                if (dScore >= uScore && dScore >= lScore) {
                    score[i][j] = dScore; trace[i][j] = 1;
                } else if (uScore >= lScore) {
                    score[i][j] = uScore; trace[i][j] = 2;
                } else {
                    score[i][j] = lScore; trace[i][j] = 3;
                }
            }
        }

        const aligned = new Array(n);
        let i = n, j = m;
        while (i > 0) {
            if (j === 0 || trace[i][j] === 2) {
                aligned[i - 1] = { orig: targetItems[i - 1].orig, norm: targetItems[i - 1].norm, spoken: '', status: 'miss', kind: '' };
                i--;
            } else if (trace[i][j] === 3) {
                j--;
            } else {
                const cls = classifyNearMatch(targetItems[i - 1].norm, spokenNorm[j - 1]);
                aligned[i - 1] = {
                    orig: targetItems[i - 1].orig,
                    norm: targetItems[i - 1].norm,
                    spoken: spokenNorm[j - 1],
                    status: cls.status,
                    kind: cls.kind
                };
                i--; j--;
            }
        }
        return aligned;
    }

    function gradeSpeaking(rawSpoken, prompt = {}, opts = {}) {
        const spoken = String(rawSpoken || '').trim();
        const targetItems = tokenizeDisplayTarget(prompt.lines || []);
        const spokenNorm = canonicalizeSpeechTokens(spoken, true);
        const wordTokens = alignSpeechTokens(targetItems, spokenNorm);

        const hits = wordTokens.filter(t => t.status === 'hit').length;
        const nears = wordTokens.filter(t => t.status === 'near').length;
        const totalTarget = Math.max(1, wordTokens.length);
        const accuracyRatio = (hits + nears * 0.55) / totalTarget;
        const completenessRatio = (hits + nears * 0.85) / totalTarget;

        const elapsedSec = Number(opts.elapsedSec || 0);
        const sec = Math.max(3, elapsedSec > 0 ? elapsedSec : Math.ceil(spokenNorm.length / 2.2));
        const wpm = spokenNorm.length ? Math.round((spokenNorm.length / sec) * 60) : 0;

        let total = 0;
        let accuracyScore = 0;
        let completenessScore = 0;
        let fluencyScore = 0;
        const acoustic = opts.acousticStats && opts.acousticStats.samples >= 3 ? opts.acousticStats : null;
        let acousticSummary = null;
        if (spokenNorm.length > 0 && targetItems.length > 0) {
            accuracyScore = Math.round(accuracyRatio * 50);
            completenessScore = Math.round(completenessRatio * 30);
            const wpmDiff = wpm >= 85 && wpm <= 165 ? 0 : Math.min(80, Math.min(Math.abs(wpm - 85), Math.abs(wpm - 165)));
            const baseFluency = Math.max(6, Math.round(20 * (1 - wpmDiff / 100)));
            const coverageScale = Math.min(1, completenessRatio / 0.65);
            const pausePenalty = acoustic && acoustic.maxPauseSec >= 2.0 ? Math.min(4, Math.floor(acoustic.maxPauseSec)) : 0;
            fluencyScore = Math.max(0, Math.round(baseFluency * coverageScale) - pausePenalty);
            total = Math.min(100, accuracyScore + completenessScore + fluencyScore);
        }
        if (acoustic) {
            acousticSummary = {
                peakRms: Number((acoustic.peakRms || 0).toFixed(3)),
                maxPauseSec: Number((acoustic.maxPauseSec || 0).toFixed(1)),
                speechActivePct: Math.round(((acoustic.activeSamples || 0) / acoustic.samples) * 100)
            };
        }

        const missedEndings = wordTokens
            .filter(t => t.kind === 'ending_drop' || (t.status === 'near' && /(?:s|ed|t|d)$/i.test(t.norm)))
            .map(t => t.orig)
            .slice(0, 6);
        const numberSwaps = wordTokens
            .filter(t => t.kind === 'teen_ty_swap')
            .map(t => `${t.orig} ↔ ${t.spoken}`)
            .slice(0, 4);
        const missedWords = wordTokens
            .filter(t => t.status === 'miss')
            .map(t => t.orig)
            .slice(0, 6);

        const passed = total >= 65;
        const tips = [];
        if (missedEndings.length) tips.push(`Bật rõ phụ âm cuối (-s/-ed/-t/-d) ở: ${missedEndings.join(', ')}.`);
        if (numberSwaps.length) tips.push(`Tách bạch trọng âm cặp số -teen / -ty: ${numberSwaps.join(', ')}.`);
        if (missedWords.length) tips.push(`Đọc thiếu hoặc chưa nhận rõ từ: ${missedWords.join(', ')}.`);
        if (acousticSummary && acousticSummary.peakRms < 0.015) tips.push('Tín hiệu micro thu được rất nhỏ — thử nói gần mic hơn.');
        if (acousticSummary && acousticSummary.maxPauseSec >= 2.0) tips.push(`Có quãng ngắt dài (~${acousticSummary.maxPauseSec}s) — giữ nhịp đều hơn qua cụm câu.`);
        if (spokenNorm.length && wpm < 80) tips.push(`Tốc độ ${wpm} WPM hơi chậm — ghép cụm ngắn trước dấu (/) để mượt hơn.`);
        else if (wpm > 170) tips.push(`Tốc độ ${wpm} WPM hơi nhanh — nghỉ nhẹ ở dấu (/) tránh nuốt âm cuối.`);

        return {
            engine: 'Local Speech Alignment Engine (0% API · 0% AI Voice)',
            total,
            passed,
            spoken,
            wpm,
            accuracyScore,
            completenessScore,
            fluencyScore,
            hits,
            nears,
            totalTarget,
            wordTokens,
            missedEndings,
            numberSwaps,
            missedWords,
            acousticSummary,
            feedback: tips.length ? tips.join('\n') : 'Nhịp đọc, độ đầy đủ và âm cuối rõ ràng chuẩn xác.'
        };
    }

    return {
        CONNECTORS,
        diagnoseWriting,
        gradeWriting,
        canonicalizeSpeechTokens,
        gradeSpeaking,
        editDistance
    };
}));
