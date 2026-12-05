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
        'however', 'therefore', 'moreover', 'furthermore', 'additionally', 'consequently', 'nevertheless',
        'nonetheless', 'although', 'whereas', 'because', 'despite', 'thereby', 'instead', 'conversely',
        'albeit', 'notwithstanding', 'meanwhile', 'otherwise', 'similarly', 'specifically', 'ultimately',
        'accordingly', 'in contrast', 'by contrast', 'in addition', 'in parallel', 'in summary', 'in conclusion',
        'overall', 'first', 'finally', 'thus'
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

    const IRREGULAR_PAST_MAP = {
        go: 'went', come: 'came', buy: 'bought', see: 'saw', meet: 'met',
        send: 'sent', write: 'wrote', visit: 'visited', arrive: 'arrived',
        leave: 'left', take: 'took', make: 'made', eat: 'ate', drink: 'drank',
        do: 'did', have: 'had', get: 'got', give: 'gave', rise: 'rose',
        fall: 'fell', drop: 'dropped', grow: 'grew', stand: 'stood', reach: 'reached',
        climb: 'climbed', study: 'studied', work: 'worked', live: 'lived', play: 'played'
    };

    const WORD_NUMBER_MAP = (() => {
        const m = new Map();
        NUMBER_ONES.forEach((w, idx) => m.set(w, idx));
        NUMBER_TENS.forEach((w, idx) => { if (w) m.set(w, idx * 10); });
        m.set('hundred', 100);
        m.set('thousand', 1000);
        return m;
    })();

    const FRACTION_WORD_RULES = [
        { pattern: /\b(?:nearly|almost|around|about|roughly)?\s*(?:one[- ]half|half(?:\s+of)?)\b/gi, value: 50, tolerance: 3.5 },
        { pattern: /\b(?:three[- ]quarters|three[- ]fourths)\b/gi, value: 75, tolerance: 3.5 },
        { pattern: /\b(?:a|one)[- ]quarter\b/gi, value: 25, tolerance: 3.5 },
        { pattern: /\b(?:a|one)[- ]third\b/gi, value: 33.3, tolerance: 3.5 },
        { pattern: /\btwo[- ]thirds\b/gi, value: 66.7, tolerance: 3.5 }
    ];

    const ACADEMIC_VOCAB_LIST = new Set([
        'abandon', 'abstract', 'academy', 'access', 'accommodate', 'accompany', 'accumulate', 'accurate',
        'achieve', 'acknowledge', 'acquire', 'adapt', 'adequate', 'adjacent', 'adjust', 'administer',
        'advocate', 'affect', 'aggregate', 'aid', 'albeit', 'allocate', 'alter', 'alternative',
        'ambiguous', 'amend', 'analogy', 'analyze', 'analyse', 'annual', 'anticipate', 'apparent',
        'append', 'appreciate', 'approach', 'appropriate', 'approximate', 'arbitrary', 'aspect',
        'assemble', 'assess', 'assign', 'assist', 'assume', 'assure', 'attain', 'attitude',
        'attribute', 'author', 'authority', 'automate', 'available', 'aware', 'behalf', 'benefit',
        'bias', 'bond', 'brief', 'bulk', 'capable', 'capacity', 'category', 'cease', 'challenge',
        'channel', 'chapter', 'chart', 'chemical', 'circumstance', 'cite', 'civil', 'clarify',
        'classic', 'clause', 'code', 'coherent', 'coincide', 'collapse', 'colleague', 'commence',
        'comment', 'commission', 'commit', 'commodity', 'communicate', 'community', 'compatible',
        'compensate', 'compile', 'complement', 'complex', 'component', 'compound', 'comprehensive',
        'comprise', 'compute', 'conceive', 'concentrate', 'concept', 'conclude', 'concurrent',
        'conduct', 'confer', 'confine', 'confirm', 'conflict', 'conform', 'consent', 'consequent',
        'consequently', 'considerable', 'consist', 'constant', 'constitute', 'constrain', 'construct',
        'consult', 'consume', 'contact', 'contemporary', 'context', 'contract', 'contradict',
        'contrary', 'contrast', 'contribute', 'controversy', 'controversial', 'convene', 'converse',
        'conversely', 'convert', 'convince', 'cooperate', 'coordinate', 'core', 'corporate',
        'correspond', 'couple', 'create', 'credit', 'criteria', 'criterion', 'crucial', 'culture',
        'currency', 'cycle', 'data', 'debate', 'decade', 'decline', 'deduce', 'define', 'definite',
        'demonstrate', 'denote', 'deny', 'depress', 'derive', 'design', 'despite', 'detect',
        'detrimental', 'deviate', 'device', 'devote', 'differentiate', 'dimension', 'diminish',
        'discrete', 'discriminate', 'disparity', 'displace', 'display', 'dispose', 'distinct',
        'distort', 'distribute', 'diverse', 'diversity', 'document', 'domain', 'domestic',
        'dominate', 'draft', 'drama', 'dramatic', 'duration', 'dynamic', 'economy', 'economic',
        'edit', 'efficient', 'efficiency', 'element', 'eliminate', 'emerge', 'emphasis', 'emphasize',
        'empirical', 'enable', 'encounter', 'energy', 'enforce', 'enhance', 'enormous', 'ensure',
        'entity', 'environment', 'environmental', 'equate', 'equip', 'equivalent', 'erode', 'error',
        'establish', 'estate', 'estimate', 'ethic', 'ethical', 'ethnic', 'evaluate', 'eventual',
        'eventually', 'evident', 'evidence', 'evolve', 'exacerbate', 'exceed', 'exclude', 'exhibit',
        'expand', 'expert', 'explicit', 'exploit', 'export', 'expose', 'external', 'extract',
        'facilitate', 'factor', 'feature', 'federal', 'fee', 'file', 'final', 'finance', 'financial',
        'finite', 'flexible', 'fluctuate', 'focus', 'format', 'formula', 'forthcoming', 'foster',
        'foundation', 'founded', 'framework', 'function', 'fund', 'fundamental', 'furthermore',
        'gender', 'generate', 'generation', 'globe', 'global', 'goal', 'grade', 'grant', 'guarantee',
        'guideline', 'hamper', 'hence', 'hierarchy', 'highlight', 'hypothesis', 'identical',
        'identify', 'ideology', 'ignorance', 'illustrate', 'image', 'immigrate', 'impact',
        'implement', 'implicate', 'implicit', 'imply', 'impose', 'incentive', 'incidence',
        'incline', 'income', 'incorporate', 'index', 'indicate', 'individual', 'induce',
        'inevitable', 'inevitably', 'infer', 'infrastructure', 'inherent', 'inhibit', 'initial',
        'initiate', 'injure', 'innovate', 'innovation', 'input', 'insert', 'insight', 'inspect',
        'instance', 'institute', 'instruct', 'integral', 'integrate', 'integrity', 'intelligence',
        'intense', 'interact', 'intermediate', 'internal', 'interpret', 'interval', 'intervene',
        'intrinsic', 'invest', 'investigate', 'invoke', 'involve', 'isolate', 'issue', 'item',
        'job', 'journal', 'justify', 'label', 'labor', 'labour', 'layer', 'lecture', 'legal',
        'legislate', 'legislation', 'levy', 'liberal', 'license', 'likewise', 'link', 'locate',
        'logic', 'maintain', 'major', 'manipulate', 'manual', 'margin', 'mature', 'maximize',
        'mechanism', 'media', 'mediate', 'medical', 'medium', 'mental', 'method', 'migrate',
        'military', 'minimal', 'minimize', 'minimum', 'ministry', 'minor', 'mitigate', 'mode',
        'modify', 'monitor', 'moreover', 'motive', 'mutual', 'negate', 'network', 'neutral',
        'nevertheless', 'nonetheless', 'norm', 'normal', 'notion', 'notwithstanding', 'nuclear',
        'objective', 'obtain', 'obvious', 'occupy', 'occur', 'odd', 'offset', 'ongoing',
        'option', 'orient', 'outcome', 'output', 'overall', 'overlap', 'overseas', 'panel',
        'paradigm', 'paragraph', 'parallel', 'parameter', 'paramount', 'participate', 'partner',
        'passive', 'perceive', 'percent', 'percentage', 'period', 'persist', 'perspective',
        'phase', 'phenomenon', 'philosophy', 'physical', 'pivotal', 'plus', 'policy', 'portion',
        'pose', 'positive', 'potential', 'practitioner', 'precede', 'precise', 'predict',
        'predominant', 'preliminary', 'presume', 'previous', 'primary', 'prime', 'principal',
        'principle', 'prior', 'priority', 'prioritize', 'proceed', 'process', 'professional',
        'prohibit', 'project', 'proliferate', 'promote', 'proportion', 'prospect', 'protocol',
        'psychology', 'publication', 'publish', 'purchase', 'pursue', 'qualitative', 'quantify',
        'quote', 'radical', 'random', 'range', 'ratio', 'rational', 'react', 'recover', 'refine',
        'regime', 'region', 'register', 'regulate', 'reinforce', 'reject', 'relax', 'release',
        'relevant', 'reluctance', 'rely', 'remove', 'require', 'research', 'reside', 'resilient',
        'resolve', 'resource', 'respond', 'restore', 'restrain', 'restrict', 'retain', 'reveal',
        'revenue', 'reverse', 'revise', 'revolution', 'rigid', 'role', 'route', 'scenario',
        'schedule', 'scheme', 'scope', 'section', 'sector', 'secure', 'seek', 'select', 'sequence',
        'series', 'shift', 'significant', 'significantly', 'similar', 'simulate', 'site',
        'so-called', 'sole', 'somewhat', 'source', 'specific', 'specify', 'sphere', 'stable',
        'statistic', 'status', 'straightforward', 'strategy', 'stress', 'structure', 'style',
        'submit', 'subordinate', 'subsequent', 'subsidy', 'substantial', 'substantially',
        'substitute', 'successor', 'sufficient', 'sum', 'summary', 'supplement', 'survey',
        'survive', 'suspend', 'sustain', 'sustainable', 'symbol', 'tape', 'target', 'task',
        'team', 'technical', 'technique', 'technology', 'temporary', 'tense', 'terminate',
        'text', 'theme', 'theory', 'thereby', 'thesis', 'topic', 'trace', 'tradition',
        'transfer', 'transform', 'transit', 'transition', 'transmit', 'transport', 'trend',
        'trigger', 'ubiquitous', 'ultimate', 'ultimately', 'undergo', 'underlie', 'undertake',
        'uniform', 'unify', 'unique', 'utilize', 'valid', 'vary', 'vehicle', 'version',
        'via', 'violate', 'virtual', 'visible', 'vision', 'visual', 'volume', 'voluntary',
        'welfare', 'whereas', 'whereby', 'widespread',
        'account', 'climb', 'compare', 'contrast', 'decline', 'demographic', 'dramatic', 'dramatically',
        'enrollment', 'expenditure', 'fluctuate', 'gradual', 'gradually', 'illustrate', 'moderate',
        'moderately', 'overtake', 'overtook', 'proportion', 'respectively', 'steady', 'steadily',
        'surge', 'surpass', 'timeframe', 'trajectory'
    ]);

    const INFORMAL_UPGRADES = [
        { pattern: /\bvery important\b/gi, phrase: 'very important', upgrade: 'crucial / paramount / pivotal', reason: 'Tránh "very + adj" đơn điệu ở Task 2' },
        { pattern: /\bvery big\b/gi, phrase: 'very big', upgrade: 'substantial / considerable / immense', reason: 'Nâng cấp tính từ mô tả quy mô' },
        { pattern: /\bvery good\b/gi, phrase: 'very good', upgrade: 'beneficial / advantageous / exemplary', reason: 'Thay từ sơ cấp bằng tính từ học thuật' },
        { pattern: /\bvery bad\b/gi, phrase: 'very bad', upgrade: 'detrimental / severe / counterproductive', reason: 'Diễn đạt tác hại chuẩn Academic' },
        { pattern: /\b(?:a lot of|lots of)\b/gi, phrase: 'a lot of / lots of', upgrade: 'numerous / a substantial number of / considerable', reason: 'Hạn chế cụm khẩu ngữ trong văn viết IELTS' },
        { pattern: /\bkids\b/gi, phrase: 'kids', upgrade: 'children / adolescents / young people', reason: 'Tránh từ thân mật không chuẩn văn phong học thuật' },
        { pattern: /\bstuff\b/gi, phrase: 'stuff', upgrade: 'items / materials / aspects', reason: '"stuff" quá mơ hồ và mang tính khẩu ngữ' },
        { pattern: /\bthings\b/gi, phrase: 'things', upgrade: 'factors / aspects / issues / elements', reason: 'Thay "things" bằng danh từ chính xác hơn theo ngữ cảnh' },
        { pattern: /\bnowadays\b/gi, phrase: 'nowadays', upgrade: 'currently / in contemporary society', reason: 'Giảm lạm dụng từ sáo "nowadays" ở câu mở bài' },
        { pattern: /\bbig problem\b/gi, phrase: 'big problem', upgrade: 'pressing issue / critical challenge', reason: 'Cụm collocation tự nhiên hơn cho Band 7.0+' },
        { pattern: /\bget better\b/gi, phrase: 'get better', upgrade: 'improve significantly / ameliorate', reason: 'Dùng động từ học thuật thay cho "get + adj"' },
        { pattern: /\bgive\s+(?:a|an)?\s*example\b/gi, phrase: 'give example', upgrade: 'illustrate / exemplify', reason: 'Động từ dẫn chứng súc tích hơn' },
        { pattern: /\b(?:gonna|wanna|gotta|kinda|sorta)\b/gi, phrase: 'gonna/wanna/kinda', upgrade: 'going to / want to / somewhat', reason: 'Tuyệt đối tránh tiếng lóng trong bài viết chuẩn' }
    ];

    const CONTRACTION_EXPANSIONS = {
        "don't": 'do not',
        "doesn't": 'does not',
        "didn't": 'did not',
        "can't": 'cannot',
        "won't": 'will not',
        "wouldn't": 'would not',
        "shouldn't": 'should not',
        "couldn't": 'could not',
        "isn't": 'is not',
        "aren't": 'are not',
        "wasn't": 'was not',
        "weren't": 'were not',
        "haven't": 'have not',
        "hasn't": 'has not',
        "hadn't": 'had not',
        "i'm": 'I am',
        "it's": 'it is',
        "that's": 'that is',
        "they're": 'they are',
        "we're": 'we are',
        "you're": 'you are'
    };

    const SUBORDINATOR_HEAD_RE = /^(?:although|though|even though|because|since|while|whereas|if|unless|until|once|when|whenever|after|before|as soon as|as long as|despite|in spite of|given that|provided that|whether|even if)\b/i;
    const CLAUSE_COORD_OR_REL_RE = /^(?:and|but|or|so|yet|for|nor|which|who|whom|whose|where|whereby|while|whereas|because|since|although|though|unless|if|when|especially|including|such as)\b/i;
    const CLAUSE_SUBJECT_START_RE = /^(?:i|you|he|she|it|we|they|there|this|that|these|those|many|most|some|several|few|people|students|governments?|companies|researchers?|experts?|society|technology|education|however|therefore|moreover|furthermore|consequently|nevertheless|instead|meanwhile|thus|(?:the|a|an|my|our|their|this|that|these|those)\s+[a-z]{2,})\b/i;
    const MECHANICAL_OPENER_RE = /^(?:first|firstly|second|secondly|third|thirdly|moreover|furthermore|in addition|additionally|besides|on the other hand|in conclusion|to conclude|lastly|finally)\b/i;
    const REFERENCE_MARKERS_RE = /\b(?:this trend|this issue|this shift|this problem|this challenge|this pattern|this approach|this development|this arrangement|these two|these factors|these developments|such measures|such policies|such a\s+[a-z]+|the former|the latter|respectively|thereby|consequently|for these reasons|for this reason|over the same period|at the same time)\b/gi;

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

    function getNlpEngine(opts = {}) {
        if (opts && typeof opts.nlp === 'function') return opts.nlp;
        if (typeof root !== 'undefined' && typeof root.nlp === 'function') return root.nlp;
        if (typeof globalThis !== 'undefined' && typeof globalThis.nlp === 'function') return globalThis.nlp;
        if (typeof require === 'function') {
            try {
                const mod = require('compromise');
                if (typeof mod === 'function') return mod;
            } catch (e) {}
        }
        return null;
    }

    function roundHalfBand(val) {
        const clamped = Math.max(3.5, Math.min(9.0, Number(val || 0)));
        return Math.round(clamped * 2) / 2;
    }

    function hasVerbInText(text, nlpFn) {
        const clean = String(text || '').trim();
        if (!clean) return false;
        if (nlpFn) {
            try {
                if (nlpFn(clean).verbs().length > 0) return true;
            } catch (e) {}
        }
        return /\b(?:am|is|are|was|were|be|been|being|have|has|had|do|does|did|can|could|will|would|should|shall|may|might|must|make|makes|made|take|takes|took|go|goes|went|help|helps|helped|work|works|worked|need|needs|needed|want|wants|wanted|think|thinks|believe|believes|show|shows|showed|describe|describes|described|illustrate|illustrates|illustrated|compare|compares|compared|provide|provides|provided|create|creates|created|cause|causes|caused|increase|increases|increased|decrease|decreases|decreased|rise|rises|rose|fall|falls|fell|drop|drops|dropped|decline|declines|declined|climb|climbs|climbed|surge|surges|surged|expand|expands|expanded|reach|reaches|reached|stand|stands|stood|complete|completes|completed|face|faces|faced|experience|experiences|experienced|address|addresses|addressed|affect|affects|affected|harm|harms|harmed|benefit|benefits|benefited|control|controls|controlled|cost|costs|cover|covers|covered|drive|drives|drove|earn|earns|earned|foster|fosters|fostered|fund|funds|funded|generate|generates|generated|guarantee|guarantees|guaranteed|highlight|highlights|highlighted|hold|holds|held|host|hosts|hosted|keep|keeps|kept|lack|lacks|lacked|limit|limits|limited|lower|lowers|lowered|manage|manages|managed|offer|offers|offered|overtake|overtakes|overtook|prefer|prefers|preferred|present|presents|presented|prevent|prevents|prevented|promote|promotes|promoted|protect|protects|protected|prove|proves|proved|reflect|reflects|reflected|represent|represents|represented|shift|shifts|shifted|solve|solves|solved|spark|sparks|sparked|spend|spends|spent|strengthen|strengthens|strengthened|struggle|struggles|struggled|suffer|suffers|suffered|surpass|surpasses|surpassed|threaten|threatens|threatened|train|trains|trained|transform|transforms|transformed|value|values|valued|warrant|warrants|warranted|weaken|weakens|weakened|widen|widens|widened|worsen|worsens|worsened|use|uses|used|learn|learns|learned|study|studies|studied|live|lives|lived|feel|feels|become|becomes|became|remain|remains|suggest|suggests|argue|argues|improve|improves|improved|lead|leads|led|play|plays|played|depend|depends|support|supports|reduce|reduces|reduced|allow|allows|require|requires|occur|occurs|exist|exists)\b/i.test(clean);
    }

    function splitSentencesWithNlp(raw, nlpFn) {
        if (nlpFn) {
            try {
                const arr = nlpFn(raw).sentences().out('array').map(s => s.trim()).filter(s => s.length >= 4);
                if (arr.length > 0) return arr;
            } catch (e) {}
        }
        return String(raw || '').split(/[.!?]+/).map(s => s.trim()).filter(s => s.length >= 4);
    }

    function analyzeGrammarAndClauses(raw, nlpFn) {
        const paragraphs = String(raw || '').split(/\r?\n+/).map(p => p.trim()).filter(Boolean);
        const sentences = splitSentencesWithNlp(raw, nlpFn);

        let simple = 0;
        let compound = 0;
        let complex = 0;
        let compoundComplex = 0;
        let passiveCount = 0;
        let relativeCount = 0;
        let conditionalCount = 0;
        let inversionCount = 0;
        let participleCount = 0;
        let mechanicalOpeners = 0;

        const commaSplices = [];
        const fragments = [];

        sentences.forEach(sent => {
            const wordsInSent = sent.split(/\s+/).filter(Boolean);
            const alphaWords = wordsInSent.filter(w => /[a-zA-Z]{2,}/.test(w));
            const lowerSent = sent.toLowerCase();

            if (MECHANICAL_OPENER_RE.test(sent)) {
                mechanicalOpeners++;
            }

            // Fragment detection on finished multi-word sentences (>= 5 alphabetic words)
            const hasVerb = hasVerbInText(sent, nlpFn);
            if (alphaWords.length >= 5 && !hasVerb) {
                fragments.push(sent.slice(0, 80));
            }

            // Clause / structure signals
            const hasSubordinator = /\b(?:although|though|even though|whereas|while|because|since|unless|until|once|whenever|whereby|albeit|notwithstanding|if|provided that|rather than|when)\b/i.test(sent);
            const hasRelative = /\b(?:which|who|whom|whose|whereby)\b/i.test(sent) ||
                /,\s*where\b/i.test(sent) ||
                /\bthat\s+(?:is|are|was|were|can|could|may|might|will|would|should|has|have|had|provides?|shows?|creates?|leads?|helps?|makes?|affects?|reduces?|increases?|requires?|offers?|cannot|deserve|aligns?|often|genuinely)\b/i.test(sent) ||
                /\b(?:argue|believe|think|warn|note|point out|emphasize|suggest|ensure|demonstrate|indicate|claim|mean|meanwhile|confirm|clear|evidence)\s+that\b/i.test(sent);
            const hasCoordinator = /,\s*(?:and|but|or|so|yet|for|nor)\s+/i.test(sent) || /;\s*[a-zA-Z]/.test(sent);

            let isPassive = false;
            if (nlpFn) {
                try {
                    const sDoc = nlpFn(sent);
                    if (sDoc.match('(am|is|are|was|were|be|been|being) #Adverb? (#Participle|#PastTense)').length > 0) {
                        isPassive = true;
                    }
                } catch (e) {}
            }
            if (!isPassive && /\b(?:am|is|are|was|were|be|been|being)\s+(?:[a-z]+ly\s+)?(?:[a-z]{3,}(?:ed|en)|built|written|sent|given|taken|made|broken|spoken|chosen|known|shown|grown|drawn|done|seen|found|paid|held|kept|brought|taught|thought|sold|told|spent|felt|left|put|set)\b/i.test(sent)) {
                isPassive = true;
            }
            if (isPassive) passiveCount++;
            if (hasRelative) relativeCount++;

            const isConditional = /\b(?:if|unless|provided that)\b.+\b(?:would|could|might|will|can)\b/i.test(sent) ||
                /^(?:had|were|should)\s+(?:I|we|they|you|he|she|it|the\s+[a-z]+)\b.+,\s*/i.test(sent);
            if (isConditional) conditionalCount++;

            const isInversion = /^(?:not only|never|rarely|seldom|little|only by|only when|only after|no sooner|hardly)\b.+\b(?:do|does|did|have|has|had|can|could|will|would|is|are|was|were)\b/i.test(sent);
            if (isInversion) inversionCount++;

            const isParticiple = /^(?:having\s+[a-z]+(?:ed|en)|to\s+[a-z]{3,}\b|[A-Z][a-z]+ing\s+(?:on|in|to|by|for|with|from|the|a|an|[a-z]{3,})\b).+,/.test(sent) ||
                /,\s*(?:leading|causing|resulting|creating|making|allowing|forcing|leaving|reducing|increasing|reaching|becoming|helping|generating|freeing|encouraging|meaning|surpassing|sparking|preserving|lowering|expanding|followed\s+by|compared\s+with)\s+/i.test(sent);
            if (isParticiple) participleCount++;

            // Clause classification
            const isComplex = hasSubordinator || hasRelative || isConditional || isParticiple || isInversion;
            if (isComplex && hasCoordinator) compoundComplex++;
            else if (isComplex) complex++;
            else if (hasCoordinator) compound++;
            else simple++;

            // Strict comma splice check (only when sentence has no semicolon/colon)
            if (!/[;:]/.test(sent) && sent.includes(',')) {
                const commaParts = sent.split(',').map(p => p.trim()).filter(Boolean);
                for (let i = 0; i < commaParts.length - 1; i++) {
                    const left = commaParts[i];
                    const rightRaw = commaParts[i + 1];
                    // Handle conjunctive adverb pattern: "Clause A, however, Clause B"
                    let rightClause = rightRaw;
                    if (/^(?:however|therefore|moreover|furthermore|consequently|nevertheless|nonetheless|instead|meanwhile|thus)$/i.test(rightRaw) && i + 2 < commaParts.length) {
                        rightClause = commaParts[i + 2];
                    }
                    if (SUBORDINATOR_HEAD_RE.test(left) ||
                        /^(?:having\s+[a-z]+(?:ed|en)|to\s+[a-z]+\b|[A-Z][a-z]+ing\b|[a-z]+ed\b|by\s+|with\s+|without\s+|through\s+|from\s+|across\s+|among\s+|between\s+|during\s+|over\s+|after\s+|before\s+|unlike\s+|regardless\s+of\b|in\s+(?:addition|contrast|parallel|particular|conclusion|summary|recent|general|\d{4}))/i.test(left)) {
                        continue;
                    }
                    if (CLAUSE_COORD_OR_REL_RE.test(rightClause)) continue;
                    const leftWordLen = left.split(/\s+/).filter(Boolean).length;
                    const rightWordLen = rightClause.split(/\s+/).filter(Boolean).length;
                    if (leftWordLen >= 3 && rightWordLen >= 3 &&
                        CLAUSE_SUBJECT_START_RE.test(rightClause) &&
                        hasVerbInText(left, nlpFn) &&
                        hasVerbInText(rightClause, nlpFn)) {
                        commaSplices.push(`${left}, ${rightRaw}`.slice(0, 90));
                        break;
                    }
                }
            }
        });

        const totalSentences = Math.max(1, sentences.length);
        const complexCount = complex + compoundComplex;
        const complexRatio = Math.round((complexCount / totalSentences) * 100);
        const refMatches = String(raw || '').match(REFERENCE_MARKERS_RE) || [];

        return {
            paragraphs,
            paragraphCount: paragraphs.length,
            sentences,
            sentenceCount: sentences.length,
            sentenceTypes: { simple, compound, complex, compoundComplex },
            complexRatio,
            passiveCount,
            relativeCount,
            conditionalCount,
            inversionCount,
            participleCount,
            mechanicalOpeners,
            mechanicalRatio: sentences.length ? mechanicalOpeners / sentences.length : 0,
            referenceCount: refMatches.length,
            commaSplices,
            fragments
        };
    }

    function analyzeLexicalResource(raw, nlpFn, topicKeywords = []) {
        const lower = String(raw || '').toLowerCase();
        const topicSet = new Set((topicKeywords || []).map(k => String(k || '').toLowerCase()));
        let tokens = [];
        let roots = [];

        if (nlpFn) {
            try {
                const doc = nlpFn(raw);
                const rootTerms = doc.compute('root').terms().json();
                rootTerms.forEach(item => {
                    const t = item.terms && item.terms[0];
                    if (!t) return;
                    const normal = String(t.normal || '').replace(/[^a-z']/g, '');
                    const rootW = String(t.root || normal).replace(/[^a-z']/g, '');
                    if (normal.length >= 2) tokens.push(normal);
                    if (rootW.length >= 2) roots.push(rootW);
                });
            } catch (e) {}
        }
        if (!tokens.length) {
            tokens = lower.split(/\s+/).map(w => w.replace(/[^a-z']/g, '')).filter(w => w.length >= 2);
            roots = tokens.map(w => w.replace(/(?:ing|ed|es|s|ly)$/i, ''));
        }

        const contentTokens = tokens.filter(t => t.length >= 4 && !ENGLISH_ANCHOR_WORDS.has(t));
        const uniqueContent = new Set(contentTokens);
        const uniqueRoots = new Set(roots.filter(r => r.length >= 3 && !ENGLISH_ANCHOR_WORDS.has(r)));

        const academicHits = new Set();
        tokens.forEach((tok, idx) => {
            const rt = roots[idx] || tok;
            if (ACADEMIC_VOCAB_LIST.has(tok) || ACADEMIC_VOCAB_LIST.has(rt)) {
                academicHits.add(ACADEMIC_VOCAB_LIST.has(tok) ? tok : rt);
            }
        });

        const upgradeSuggestions = [];
        const seenUpgrades = new Set();
        INFORMAL_UPGRADES.forEach(rule => {
            if (rule.pattern.test(raw) && !seenUpgrades.has(rule.phrase)) {
                seenUpgrades.add(rule.phrase);
                upgradeSuggestions.push({
                    found: rule.phrase,
                    upgrade: rule.upgrade,
                    reason: rule.reason
                });
            }
            rule.pattern.lastIndex = 0;
        });

        // Contractions check (important for IELTS Academic tone)
        const contractions = raw.match(/\b(?:don't|doesn't|didn't|can't|won't|wouldn't|shouldn't|couldn't|isn't|aren't|wasn't|weren't|haven't|hasn't|hadn't|i'm|it's|that's|they're|we're|you're)\b/gi) || [];

        // Adjacent-sentence content word repetition (ignoring anchors & prompt keywords)
        const sentences = String(raw || '').split(/[.!?]+/).map(s => s.trim()).filter(s => s.length >= 4);
        const adjacentRepeats = [];
        const repSeen = new Set();
        for (let i = 0; i < sentences.length - 1; i++) {
            const w1 = new Set((sentences[i].toLowerCase().match(/\b[a-z]{5,}\b/g) || []).filter(w => !ENGLISH_ANCHOR_WORDS.has(w) && !topicSet.has(w)));
            const w2 = (sentences[i + 1].toLowerCase().match(/\b[a-z]{5,}\b/g) || []).filter(w => !ENGLISH_ANCHOR_WORDS.has(w) && !topicSet.has(w));
            for (const w of w2) {
                if (w1.has(w) && !repSeen.has(w)) {
                    repSeen.add(w);
                    adjacentRepeats.push(w);
                }
            }
        }

        const rootUniqueRatio = contentTokens.length ? Math.round((uniqueRoots.size / contentTokens.length) * 100) : 0;
        const academicRatio = uniqueContent.size ? Math.round((academicHits.size / uniqueContent.size) * 100) : 0;

        return {
            academicWords: Array.from(academicHits),
            academicWordCount: academicHits.size,
            academicRatio,
            rootUniqueRatio,
            contractions: Array.from(new Set(contractions.map(c => c.toLowerCase()))),
            informalCount: upgradeSuggestions.length + (contractions.length ? 1 : 0),
            upgradeSuggestions,
            adjacentRepeats: adjacentRepeats.slice(0, 6)
        };
    }

    function analyzeIeltsWriting(rawText, prompt = {}, opts = {}) {
        const raw = String(rawText || '').trim();
        const nlpFn = getNlpEngine(opts);
        const words = raw ? raw.split(/\s+/).filter(Boolean) : [];
        const wordCount = words.length;
        const keywords = Array.isArray(prompt.keywords) ? prompt.keywords : [];
        const minWords = Number(prompt.minWords) || 25;

        const grammar = analyzeGrammarAndClauses(raw, nlpFn);
        const lexical = analyzeLexicalResource(raw, nlpFn, keywords);
        const lower = raw.toLowerCase();
        const usedConnectors = CONNECTORS.filter(c => new RegExp(`\\b${c}\\b`, 'i').test(lower));
        const matchedKeywords = keywords.filter(kw => matchesKeywordStem(lower, kw));
        const baseDiags = diagnoseWriting(raw);
        const valid = analyzeEnglishValidity(words);

        if (!valid.isValid || wordCount < 12) {
            return {
                usedNlp: Boolean(nlpFn),
                overallBand: 3.5,
                criteria: { taskResponse: 3.5, coherenceCohesion: 3.5, lexicalResource: 3.5, grammaticalRange: 3.5 },
                grammar,
                lexical,
                stats: {
                    sentenceTypes: grammar.sentenceTypes,
                    complexRatio: grammar.complexRatio,
                    academicWordCount: lexical.academicWordCount,
                    academicRatio: lexical.academicRatio,
                    passiveCount: grammar.passiveCount,
                    relativeClauseCount: grammar.relativeCount,
                    conditionalCount: grammar.conditionalCount,
                    participleCount: grammar.participleCount,
                    inversionCount: grammar.inversionCount,
                    paragraphCount: grammar.paragraphCount,
                    informalCount: lexical.informalCount,
                    commaSplices: grammar.commaSplices.length,
                    fragments: grammar.fragments.length,
                    mechanicalRatio: Math.round(grammar.mechanicalRatio * 100)
                },
                upgradeSuggestions: lexical.upgradeSuggestions
            };
        }

        // 1. Task Achievement / Response (3.5 -> 9.0) + Off-Topic & Short-Length Guards
        const kwGoal = Math.max(2, Math.ceil(keywords.length * 0.5));
        const kwCov = keywords.length ? Math.min(1, matchedKeywords.length / kwGoal) : 0.75;
        const taDenom = prompt.level === 'IELTS' ? Math.max(60, minWords) : Math.max(60, minWords);
        const lenCov = Math.min(1.15, wordCount / taDenom);
        let taRaw = 4.5 + kwCov * 2.0 + Math.min(1.0, lenCov) * 1.8;
        if (wordCount >= 120 && grammar.paragraphCount < 2) taRaw = Math.min(taRaw, 5.5);
        const semanticPassed = opts && opts.semanticAudit && Number(opts.semanticAudit.overallScore || 0) >= 0.42;
        const isZeroKeywordOffTopic = keywords.length >= 4 && wordCount >= 60 && matchedKeywords.length === 0 && !semanticPassed;

        // 2. Coherence & Cohesion (3.5 -> 9.0)
        let ccRaw = 4.5 + Math.min(1.8, usedConnectors.length * 0.42) + Math.min(1.2, grammar.referenceCount * 0.4);
        if (wordCount >= 120) {
            ccRaw += grammar.paragraphCount >= 4 ? 1.4 : grammar.paragraphCount === 3 ? 1.0 : grammar.paragraphCount === 2 ? 0.4 : -0.8;
        } else {
            ccRaw += grammar.sentenceCount >= 3 ? 0.8 : 0.2;
        }
        if (grammar.sentenceCount >= 4 && grammar.mechanicalRatio > 0.55) {
            ccRaw = Math.min(ccRaw, 6.0);
        }

        // 3. Lexical Resource (3.5 -> 9.0)
        let lrRaw = 4.5 + Math.min(2.6, lexical.academicWordCount * 0.26) + (lexical.rootUniqueRatio >= 62 ? 1.4 : lexical.rootUniqueRatio >= 48 ? 0.8 : 0.1);
        lrRaw -= Math.min(1.5, lexical.informalCount * 0.4 + lexical.adjacentRepeats.length * 0.25);
        if (lexical.academicWordCount === 0) {
            lrRaw = Math.min(lrRaw, wordCount < 35 ? 4.5 : 5.5);
        }

        // 4. Grammatical Range & Accuracy (3.5 -> 9.0)
        const advancedVariety =
            (grammar.passiveCount > 0 ? 0.45 : 0) +
            (grammar.relativeCount > 0 ? 0.5 : 0) +
            (grammar.conditionalCount > 0 ? 0.45 : 0) +
            (grammar.participleCount > 0 ? 0.45 : 0) +
            (grammar.inversionCount > 0 ? 0.65 : 0);
        let graRaw = 4.5 + (grammar.complexRatio / 100) * 2.8 + Math.min(1.8, advancedVariety);
        const errorLoad = baseDiags.filter(d => d.severity === 'high').length + grammar.commaSplices.length * 1.2 + grammar.fragments.length * 1.2;
        graRaw -= Math.min(2.5, errorLoad * 0.45);
        if (grammar.complexRatio === 0 && grammar.sentenceCount >= 3) graRaw = Math.min(graRaw, 5.5);

        // Severely under-length draft (< 25 words) cannot earn Band 5.0+ TA/CC/LR regardless of prompt minWords (e.g., A1)
        if (wordCount < 25) {
            taRaw = Math.min(taRaw, 4.0);
            ccRaw = Math.min(ccRaw, 4.0);
            lrRaw = Math.min(lrRaw, lexical.academicWordCount > 0 ? 4.5 : 4.0);
            graRaw = Math.min(graRaw, 4.0);
        } else if (wordCount < 45 && prompt.level !== 'IELTS') {
            taRaw = Math.min(taRaw, 5.0);
        }

        let adjTA = taRaw;
        let adjCC = ccRaw;
        let adjLR = lrRaw;
        let taskAudit = null;

        if (prompt && (prompt.taskType === 'task1' || prompt.taskType === 'task2')) {
            taskAudit = analyzeIeltsTaskSpecific(raw, prompt, grammar);
            if (prompt.taskType === 'task1') {
                if (!taskAudit.hasOverview) adjTA = Math.min(adjTA, 5.5);
                if (wordCount >= 80 && taskAudit.verifiedNumbers.length === 0) adjTA = Math.min(adjTA, 5.5);
                if (taskAudit.verifiedNumbers.length >= 3 && taskAudit.unverifiedNumbers.length === 0 && taskAudit.hasOverview) {
                    adjTA = Math.max(adjTA, 7.0);
                }
                if (taskAudit.unverifiedNumbers.length >= 2) {
                    adjTA -= Math.min(1.2, taskAudit.unverifiedNumbers.length * 0.4);
                }
                if (taskAudit.prepTrendErrors.length > 0) {
                    graRaw -= Math.min(0.8, taskAudit.prepTrendErrors.length * 0.35);
                }
            } else {
                if (wordCount >= 180 && grammar.paragraphCount < 4) {
                    adjCC = Math.min(adjCC, grammar.paragraphCount < 3 ? 5.5 : 6.0);
                }
                if (!taskAudit.hasThesis) adjTA = Math.min(adjTA, 6.0);
                if ((wordCount >= 90 || (wordCount >= 55 && taskAudit.paragraphCount >= 3)) && taskAudit.allPartsCovered === false) adjTA = Math.min(adjTA, 5.0);
                if (wordCount >= 180 && taskAudit.peelWeak) adjTA = Math.min(adjTA, 6.0);
                if (taskAudit.bodyBalanceChecked && !taskAudit.bodyBalanced) adjTA -= 0.5;
                if (grammar.sentenceCount >= 5 && grammar.mechanicalRatio > 0.45) adjCC = Math.min(adjCC, 6.0);
            }
        }

        if (isZeroKeywordOffTopic) {
            adjTA = Math.min(adjTA, 4.0);
            adjCC = Math.min(adjCC, 5.5);
            adjLR = Math.min(adjLR, 5.5);
            graRaw = Math.min(graRaw, 5.5);
            if (taskAudit && Array.isArray(taskAudit.issues)) {
                taskAudit.offTopic = true;
                taskAudit.issues.push({
                    code: 'off_topic_keywords',
                    msg: 'Dấu hiệu lạc đề: bài viết chưa đề cập bất kỳ khái niệm/từ khóa trọng tâm nào của đề bài (trần TA ≤ 4.0)',
                    fix: 'Kiểm tra lại câu hỏi đề bài và triển khai trực tiếp đúng chủ đề được hỏi',
                    excerpt: '',
                    severity: 'high'
                });
            }
        }

        const finalTaskResponse = roundHalfBand(adjTA);
        const finalCoherenceCohesion = roundHalfBand(adjCC);
        const finalLexicalResource = roundHalfBand(adjLR);
        const grammaticalRange = roundHalfBand(graRaw);

        const rawOverall = roundHalfBand((finalTaskResponse + finalCoherenceCohesion + finalLexicalResource + grammaticalRange) / 4);
        const overallBand = isZeroKeywordOffTopic ? Math.min(rawOverall, 5.0) : rawOverall;
        const sentenceUpgrades = generateSentenceUpgrades(raw, grammar, lexical, nlpFn);

        return {
            usedNlp: Boolean(nlpFn),
            overallBand,
            criteria: {
                taskResponse: finalTaskResponse,
                coherenceCohesion: finalCoherenceCohesion,
                lexicalResource: finalLexicalResource,
                grammaticalRange
            },
            grammar,
            lexical,
            taskAudit,
            sentenceUpgrades,
            stats: {
                sentenceTypes: grammar.sentenceTypes,
                complexRatio: grammar.complexRatio,
                academicWordCount: lexical.academicWordCount,
                academicRatio: lexical.academicRatio,
                passiveCount: grammar.passiveCount,
                relativeClauseCount: grammar.relativeCount,
                conditionalCount: grammar.conditionalCount,
                participleCount: grammar.participleCount,
                inversionCount: grammar.inversionCount,
                paragraphCount: grammar.paragraphCount,
                informalCount: lexical.informalCount,
                commaSplices: grammar.commaSplices.length,
                fragments: grammar.fragments.length,
                mechanicalRatio: Math.round(grammar.mechanicalRatio * 100)
            },
            upgradeSuggestions: lexical.upgradeSuggestions
        };
    }

    function extractWordNumbersFromText(raw) {
        const text = String(raw || '');
        const found = [];

        const wordGroupRx = /\b(?:(?:one|two|three|four|five|six|seven|eight|nine)\s+hundred(?:\s+and)?(?:\s+(?:twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)(?:[-\s]+(?:one|two|three|four|five|six|seven|eight|nine))?|\s+(?:ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|one|two|three|four|five|six|seven|eight|nine))?|(?:twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)(?:[-\s]+(?:one|two|three|four|five|six|seven|eight|nine))?|(?:ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|zero|one|two|three|four|five|six|seven|eight|nine))(?:\s+(?:thousand|billion|percent|percentage\s+points))?\b/gi;
        let m;
        while ((m = wordGroupRx.exec(text)) !== null) {
            const rawHit = m[0];
            const cleanTokens = rawHit.toLowerCase().replace(/-/g, ' ').split(/\s+/).filter(Boolean);
            const afterSlice = text.slice(m.index + rawHit.length, m.index + rawHit.length + 28).trim().toLowerCase();
            const hasUnitInHit = /\b(?:thousand|billion|percent|percentage)\b/i.test(rawHit);

            // Skip prose counters like "three cities", "four countries", "two views", "two years"
            if (!hasUnitInHit && /^(?:years?|months?|categories|groups?|cities|countries|sources?|demographics?|destinations?|markets?|views?|routes?|sides?|parts?|types?|reasons?|people|workers?|students?|times?)\b/.test(afterSlice)) {
                continue;
            }

            let current = 0;
            let total = 0;
            for (const tok of cleanTokens) {
                if (tok === 'and' || tok === 'percent' || tok === 'percentage' || tok === 'points' || tok === 'thousand' || tok === 'billion') continue;
                const val = WORD_NUMBER_MAP.get(tok);
                if (val === undefined) continue;
                if (val === 100) {
                    current = Math.max(1, current) * 100;
                } else {
                    current += val;
                }
            }
            total += current;
            if (total <= 0 && cleanTokens[0] !== 'zero') continue;
            if (!hasUnitInHit && total < 10) continue;
            found.push({ rawHit, value: total, tolerance: 0.6, hasExplicitUnit: hasUnitInHit });
        }

        FRACTION_WORD_RULES.forEach(rule => {
            const rx = new RegExp(rule.pattern.source, 'gi');
            let fm;
            while ((fm = rx.exec(text)) !== null) {
                const afterSlice = text.slice(fm.index + fm[0].length, fm.index + fm[0].length + 20).trim().toLowerCase();
                if (/^(?:a\s+year|an\s+hour|day|time)\b/.test(afterSlice)) continue;
                found.push({ rawHit: fm[0].trim(), value: rule.value, tolerance: rule.tolerance, hasExplicitUnit: true });
            }
        });

        return found;
    }

    function generateSentenceUpgrades(rawText, grammar, lexical, nlpFn) {
        const sentences = splitSentencesWithNlp(rawText, nlpFn);
        if (!sentences.length) return [];
        const upgrades = [];
        const usedOrig = new Set();

        const pushUpgrade = (original, upgraded, technique) => {
            const cleanOrig = String(original || '').trim();
            const cleanUp = String(upgraded || '').trim();
            if (!cleanOrig || !cleanUp || cleanOrig === cleanUp || usedOrig.has(cleanOrig)) return;
            usedOrig.add(cleanOrig);
            upgrades.push({ original: cleanOrig, upgraded: cleanUp, technique });
        };

        // 1. Upgrade sentences containing informal Band <= 5.5 phrases (preserving exact user context)
        for (const sent of sentences) {
            if (upgrades.length >= 2) break;
            for (const rule of INFORMAL_UPGRADES) {
                const rx = new RegExp(rule.pattern.source, 'i');
                const m = rx.exec(sent);
                if (m) {
                    const topRep = String(rule.upgrade || '').split('/')[0].trim();
                    const casedRep = preserveInitialCase(m[0], topRep);
                    const upgraded = sent.slice(0, m.index) + casedRep + sent.slice(m.index + m[0].length);
                    pushUpgrade(sent, upgraded, `Nâng từ vựng học thuật ("${m[0]}" → "${casedRep}")`);
                    break;
                }
            }
        }

        // 2. Fix double-conjunction EN-VN interference directly in full sentence
        for (const sent of sentences) {
            if (upgrades.length >= 3) break;
            const mAlt = sent.match(/^((?:although|even though|though)\b[^,]+),\s*but\s+(.+)$/i);
            if (mAlt) {
                pushUpgrade(sent, `${mAlt[1]}, ${mAlt[2]}`, 'Bỏ "but" dư thừa sau "Although/Though"');
                continue;
            }
            const mBec = sent.match(/^((?:because|since)\b[^,]+),\s*so\s+(.+)$/i);
            if (mBec) {
                pushUpgrade(sent, `${mBec[1]}, ${mBec[2]}`, 'Bỏ "so" dư thừa sau "Because/Since"');
            }
        }

        // 3. Merge two consecutive short simple sentences into a complex/cohesive academic sentence
        if (upgrades.length < 3 && sentences.length >= 2) {
            const isShortSimple = s => {
                const wc = s.split(/\s+/).filter(Boolean).length;
                return wc >= 4 && wc <= 13 &&
                    !/\b(?:although|because|whereas|while|since|which|who|however|therefore|moreover|furthermore|consequently|unless|if)\b/i.test(s) &&
                    !/[,;]/.test(s);
            };
            for (let i = 0; i < sentences.length - 1; i++) {
                if (upgrades.length >= 3) break;
                if (isShortSimple(sentences[i]) && isShortSimple(sentences[i + 1])) {
                    const s1 = sentences[i].replace(/[.!?]+$/, '').trim();
                    const s2raw = sentences[i + 1].trim();
                    const s2 = /^[A-Z][a-z]/.test(s2raw) && !/^I\b/.test(s2raw)
                        ? s2raw.charAt(0).toLowerCase() + s2raw.slice(1)
                        : s2raw;
                    const pairOrig = `${sentences[i]} ${sentences[i + 1]}`;
                    const upgraded = `${s1}; consequently, ${s2}`;
                    pushUpgrade(pairOrig, upgraded, 'Ghép 2 câu đơn thành câu phức/ghép mạch lạc (tăng GRA & CC)');
                    i++;
                }
            }
        }

        return upgrades.slice(0, 3);
    }

    function analyzeIeltsTaskSpecific(raw, prompt, grammar) {
        const lower = String(raw || '').toLowerCase();
        const words = String(raw || '').trim() ? String(raw || '').trim().split(/\s+/).filter(Boolean) : [];
        const wordCount = words.length;
        const paras = (grammar && Array.isArray(grammar.paragraphs)) ? grammar.paragraphs : [];
        const issues = [];

        if (prompt.taskType === 'task1') {
            const hasOverview = /\b(?:overall|in general|broadly speaking|it is clear that|it can be seen that|as an overview|noticeably|generally speaking)\b/i.test(raw);
            if (!hasOverview) {
                issues.push({
                    code: 'missing_overview',
                    msg: 'Task 1 thiếu đoạn Overview tóm tắt xu hướng chính (trần TA ≤ 5.5)',
                    fix: 'Thêm đoạn bắt đầu bằng "Overall, ..." nêu xu hướng tăng/giảm & nhóm cao nhất/thấp nhất',
                    excerpt: '',
                    severity: 'high'
                });
            }

            const chart = prompt.chart || {};
            const expectedValues = new Set();
            const expectedDiffs = new Set();
            const labelNumbers = new Set();

            [
                chart.title || '',
                ...(chart.xLabels || []),
                ...(chart.pieLabels || []),
                ...((chart.series || []).map(s => s.name || ''))
            ].forEach(lbl => {
                const ms = String(lbl).match(/\d+(?:\.\d+)?/g) || [];
                ms.forEach(n => labelNumbers.add(Number(n)));
            });
            const seriesList = chart.series || [];
            seriesList.forEach(s => {
                const vals = (s.values || []).map(Number).filter(Number.isFinite);
                vals.forEach(v => expectedValues.add(v));
                for (let i = 0; i < vals.length; i++) {
                    for (let j = i + 1; j < vals.length; j++) {
                        expectedDiffs.add(Math.abs(vals[j] - vals[i]));
                    }
                }
            });
            for (let a = 0; a < seriesList.length; a++) {
                for (let b = a + 1; b < seriesList.length; b++) {
                    const va = seriesList[a].values || [];
                    const vb = seriesList[b].values || [];
                    const len = Math.min(va.length, vb.length);
                    for (let k = 0; k < len; k++) {
                        const d = Math.abs(Number(vb[k]) - Number(va[k]));
                        if (Number.isFinite(d)) expectedDiffs.add(d);
                    }
                }
            }

            const verifiedNumbers = [];
            const unverifiedNumbers = [];
            const numRx = /\b(\d+(?:\.\d+)?)\b(\s*%|\s*percent\b|\s*thousand\b|\s*billion\b)?/gi;
            let nm;
            while ((nm = numRx.exec(raw)) !== null) {
                const numStr = nm[1];
                const num = Number(numStr);
                const fullHit = nm[0];
                const afterWord = raw.slice(nm.index + fullHit.length, nm.index + fullHit.length + 24).trim().toLowerCase();
                const beforeCtx = raw.slice(Math.max(0, nm.index - 28), nm.index).toLowerCase();
                const hasDataUnit = Boolean(nm[2]) || /\b(?:at|to|from|by|of|reached|hit|stood at|represented|remained|was|were)\s*$/.test(beforeCtx);

                // Skip duration/ordinal prose like "15-year", "25-year span", "3 sources", "4 countries", "50-plus"
                if (/^[-\s]*(?:years?|months?|decades?|categories|groups?|cities|countries|sources?|demographics?|destinations?|markets?|times?|fold|plus)\b/.test(afterWord)) continue;
                if (!hasDataUnit && num <= 10 && !expectedValues.has(num)) continue;
                if (labelNumbers.has(num)) {
                    verifiedNumbers.push(fullHit);
                    continue;
                }

                const byContext = /\b(?:by|gap of|difference of|margin of|nearly|almost|about|around)\s*$/.test(beforeCtx) || /^percentage\s+points?\b/.test(afterWord);
                const nearExpected = Array.from(expectedValues).some(v => Math.abs(v - num) <= 0.6);
                const nearDiff = byContext && Array.from(expectedDiffs).some(d => Math.abs(d - num) <= 0.6);

                if (expectedValues.has(num) || nearExpected || nearDiff) {
                    verifiedNumbers.push(fullHit);
                } else if (hasDataUnit || num >= 10) {
                    unverifiedNumbers.push(fullHit);
                }
            }

            // Also verify written-out English numbers & fractions (e.g., "forty-two percent", "nearly half")
            extractWordNumbersFromText(raw).forEach(wn => {
                if (labelNumbers.has(wn.value)) {
                    verifiedNumbers.push(wn.rawHit);
                    return;
                }
                const nearExp = Array.from(expectedValues).some(v => Math.abs(v - wn.value) <= wn.tolerance);
                const nearDif = Array.from(expectedDiffs).some(d => Math.abs(d - wn.value) <= wn.tolerance);
                if (nearExp || nearDif) {
                    verifiedNumbers.push(wn.rawHit);
                } else if (wn.hasExplicitUnit) {
                    unverifiedNumbers.push(wn.rawHit);
                }
            });

            const uniqueVerified = Array.from(new Set(verifiedNumbers));
            const uniqueUnverified = Array.from(new Set(unverifiedNumbers));

            if (wordCount >= 80 && uniqueVerified.length === 0) {
                issues.push({
                    code: 'missing_chart_data',
                    msg: 'Task 1 chưa dẫn chứng số liệu cụ thể từ biểu đồ',
                    fix: 'Trích các mốc số/% chính xác từ biểu đồ để chứng minh nhận định trong thân bài',
                    excerpt: '',
                    severity: 'high'
                });
            }
            uniqueUnverified.slice(0, 3).forEach(numTok => {
                issues.push({
                    code: 'unverified_chart_number',
                    msg: `Con số "${numTok}" không khớp dữ liệu gốc trên biểu đồ`,
                    fix: 'Đối chiếu lại đúng số liệu trên trục/bảng biểu đồ trước khi đưa vào bài',
                    excerpt: numTok,
                    severity: 'high'
                });
            });

            // Detect increased/rose/fell + "of" instead of "by"/"to", or "increased to <diff>"
            const prepTrendErrors = [];
            const badOfRx = /\b(increased?|rose|grew|climbed|surged|dropped|fell|declined|decreased?)\s+of\s+(\d+(?:\.\d+)?(?:\s*%|\s*percent\b)?)(?=\s|[.,!?]|$)/gi;
            let bm;
            while ((bm = badOfRx.exec(raw)) !== null) {
                const item = {
                    code: 'prep_trend_verb',
                    msg: `Sai giới từ sau động từ "${bm[1]} of" (chỉ danh từ mới đi với "of")`,
                    fix: `${bm[1]} by ${bm[2]}`,
                    excerpt: bm[0],
                    severity: 'high'
                };
                prepTrendErrors.push(item);
                issues.push(item);
            }
            const toDiffRx = /\b(increased?|rose|grew|climbed|dropped|fell|declined|decreased?)\s+to\s+(\d+(?:\.\d+)?)(?=\s*%|\s+percentage\s+points|\b)/gi;
            let tm;
            while ((tm = toDiffRx.exec(raw)) !== null) {
                const v = Number(tm[2]);
                if (!expectedValues.has(v) && expectedDiffs.has(v)) {
                    const item = {
                        code: 'prep_trend_to_vs_by',
                        msg: `Nhầm "to ${tm[2]}" với mức chênh lệch ("${tm[2]}" là hiệu số tăng/giảm, không phải mốc giá trị)`,
                        fix: `${tm[1]} by ${tm[2]}`,
                        excerpt: tm[0],
                        severity: 'medium'
                    };
                    prepTrendErrors.push(item);
                    issues.push(item);
                }
            }

            return {
                taskType: 'task1',
                hasOverview,
                verifiedNumbers: uniqueVerified,
                unverifiedNumbers: uniqueUnverified,
                prepTrendErrors,
                issues
            };
        }

        // Task 2 checks: 4 paragraphs, thesis in intro, body paragraph balance, mechanical openers
        const introSlice = paras.length >= 2 ? paras[0] : raw.slice(0, Math.min(raw.length, 320));
        const hasThesis = /\b(?:i\s+(?:strongly\s+|firmly\s+)?(?:agree|disagree|believe|argue)|in my (?:opinion|view)|from my perspective|this essay\s+(?:will|argues|explores|examines|discusses|aims)|while\s+(?:some|many|proponents|critics)|although\s+.+,\s*i\s+|outweigh|advantages\s+.+\s+disadvantages|causes\s+.+\s+solutions?|both views|believe\s+that)\b/i.test(introSlice);
        if (wordCount >= 100 && !hasThesis) {
            issues.push({
                code: 'missing_thesis',
                msg: 'Mở bài Task 2 chưa thể hiện rõ câu luận điểm / lập trường (Thesis statement)',
                fix: 'Nêu rõ quan điểm hoặc định hướng bài ở cuối mở bài ("In my opinion, ..." / "This essay will examine ...")',
                excerpt: '',
                severity: 'high'
            });
        }

        let bodyBalanced = true;
        let bodyBalanceChecked = false;
        let bodyWords = [0, 0];
        if (paras.length >= 3) {
            const w1 = paras[1].split(/\s+/).filter(Boolean).length;
            const w2 = paras[2].split(/\s+/).filter(Boolean).length;
            bodyWords = [w1, w2];
            if (w1 + w2 >= 50) {
                bodyBalanceChecked = true;
                const ratio = Math.max(w1, w2) / Math.max(1, Math.min(w1, w2));
                if (ratio > 2.2 || (wordCount >= 180 && Math.min(w1, w2) < 35) || Math.min(w1, w2) < 18) {
                    bodyBalanced = false;
                    issues.push({
                        code: 'unbalanced_body',
                        msg: `Hai đoạn thân bài mất cân đối (${w1} từ vs ${w2} từ)`,
                        fix: 'Phát triển độ dài và dẫn chứng tương đương ở cả Thân bài 1 và Thân bài 2',
                        excerpt: '',
                        severity: 'medium'
                    });
                }
            }
        }

        const hasFourParagraphs = paras.length >= 4;
        if (wordCount >= 180 && !hasFourParagraphs) {
            issues.push({
                code: 'paragraph_structure',
                msg: `Task 2 mới có ${paras.length} đoạn (chuẩn IELTS nên tách 4 đoạn: Mở – Thân 1 – Thân 2 – Kết)`,
                fix: 'Nhấn Enter tách rõ thành 4 đoạn hoàn chỉnh',
                excerpt: '',
                severity: 'medium'
            });
        }

        const mechanicalOveruse = grammar && grammar.sentenceCount >= 5 && grammar.mechanicalRatio > 0.45;
        if (mechanicalOveruse) {
            issues.push({
                code: 'mechanical_openers',
                msg: `Lạm dụng từ nối cơ học đầu câu (${Math.round(grammar.mechanicalRatio * 100)}% câu mở bằng First/Second/Moreover...)`,
                fix: 'Thay bớt bằng từ quy chiếu (this trend, such measures) hoặc đặt liên từ ở giữa câu',
                excerpt: '',
                severity: 'medium'
            });
        }

        // Check mandatory question parts (e.g., Two-Part / Discussion both views / Problem & Solution)
        const reqParts = Array.isArray(prompt.requiredParts) ? prompt.requiredParts : [];
        const missingParts = [];
        reqParts.forEach(part => {
            const terms = Array.isArray(part.terms) ? part.terms : [];
            const covered = terms.some(t => matchesKeywordStem(lower, t));
            if (!covered && part.label) {
                missingParts.push(part.label);
            }
        });
        const allPartsCovered = missingParts.length === 0;
        if ((wordCount >= 90 || (wordCount >= 55 && paras.length >= 3)) && !allPartsCovered) {
            issues.push({
                code: 'missing_task_part',
                msg: `Trả lời thiếu vế câu hỏi bắt buộc: ${missingParts.join(', ')} (trần TA ≤ 5.5)`,
                fix: `Bổ sung ít nhất 1 đoạn/ý phân tích trực tiếp phần "${missingParts.join('" & "')}" của đề bài`,
                excerpt: '',
                severity: 'high'
            });
        }

        // Check PEEL body argument depth (Point + Explanation/Causality + Example/Evidence)
        const bodyParas = paras.length >= 4
            ? paras.slice(1, -1)
            : paras.length === 3
                ? [paras[1], paras[2]]
                : [];
        const meaningfulBodies = bodyParas.filter(p => p.split(/\s+/).filter(Boolean).length >= 20);
        let peelCompleteCount = 0;
        meaningfulBodies.forEach(bp => {
            const hasExplain = /\b(?:because|since|as a result|so that|therefore|consequently|thereby|lead(?:s|ing)? to|result(?:s|ing)? in|mean(?:s|ing)? that|allow(?:s|ing)?|encourage(?:s|ing)?|prevent(?:s|ing)?|reduce(?:s|ing)?|increase(?:s|ing)?|create(?:s|ing)?|generate(?:s|ing)?|due to|owing to|when|if|so\s+[a-z]+\s+can)\b/i.test(bp);
            const hasExample = /\b(?:for example|for instance|such as|including|ranging from|empirical|studies|research|evidence|experience|data|percent)\b|%/i.test(bp);
            if (hasExplain && (hasExample || bp.split(/\s+/).filter(Boolean).length >= 45)) {
                peelCompleteCount++;
            }
        });
        const peelBodyCount = meaningfulBodies.length;
        const peelWeak = wordCount >= 180 && peelBodyCount >= 2 && peelCompleteCount === 0;
        if (peelWeak) {
            issues.push({
                code: 'weak_peel_support',
                msg: 'Các đoạn thân bài còn thiếu giải thích nhân–quả và ví dụ minh họa (chưa đủ khung PEEL)',
                fix: 'Thêm "because / thereby / leading to ..." để giải thích và "For example / such as ..." để đưa dẫn chứng cụ thể',
                excerpt: '',
                severity: 'medium'
            });
        }

        return {
            taskType: 'task2',
            questionType: prompt.questionType || 'opinion',
            hasFourParagraphs,
            paragraphCount: paras.length,
            hasThesis,
            bodyBalanceChecked,
            bodyBalanced,
            bodyWords,
            mechanicalOveruse,
            allPartsCovered,
            missingParts,
            peelBodyCount,
            peelCompleteCount,
            peelWeak,
            issues
        };
    }

    function gradeWriting(text, prompt = {}, opts = {}) {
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
        if (level === 'TOEIC' && Array.isArray(prompt.requiredWords) && prompt.requiredWords.length > 0 && rawSentences.length >= 1 && validity.isValid) {
            const hasClausePrep = /\b(?:while|beside|near|next to|on|in|at|behind|in front of|with|using|before|after|during|to|and)\b/i.test(lower);
            cohesionScore = Math.max(cohesionScore, (avgLen >= 10 ? 15 : 8) + (hasClausePrep ? 8 : 0));
        }
        if (duplicateSentences > 0) cohesionScore = Math.max(0, cohesionScore - duplicateSentences * 6);
        if (uniqueRatio < 45 && wordCount >= 20) cohesionScore = Math.max(0, cohesionScore - 5);
        cohesionScore = Math.min(25, cohesionScore);

        // 4. Grammar & mechanics (max 15 minus severity-weighted penalties)
        const diagnostics = diagnoseWriting(raw);
        const ielts = analyzeIeltsWriting(raw, prompt, opts);
        const isStrictAcademic = !['A1', 'A2'].includes(level);
        if (ielts.grammar && Array.isArray(ielts.grammar.commaSplices)) {
            ielts.grammar.commaSplices.slice(0, 2).forEach(excerpt => {
                diagnostics.push({
                    code: 'comma_splice',
                    msg: 'Lỗi Comma Splice: nối hai mệnh đề độc lập chỉ bằng dấu phẩy',
                    fix: 'Tách thành 2 câu bằng dấu chấm (.), dùng dấu chấm phẩy (;), hoặc thêm liên từ (and/but/so/although/whereas)',
                    excerpt,
                    severity: 'high'
                });
            });
        }
        if (ielts.grammar && Array.isArray(ielts.grammar.fragments)) {
            ielts.grammar.fragments.slice(0, 2).forEach(excerpt => {
                diagnostics.push({
                    code: 'sentence_fragment',
                    msg: 'Câu cụt (Fragment): thiếu động từ chia thì chính trong câu',
                    fix: 'Bổ sung động từ chính hoặc ghép vào mệnh đề chính đứng cạnh',
                    excerpt,
                    severity: 'high'
                });
            });
        }
        if (isStrictAcademic && ielts.lexical && ielts.lexical.contractions.length) {
            diagnostics.push({
                code: 'informal_contraction',
                msg: `Văn phong học thuật (${level}) hạn chế viết tắt (${ielts.lexical.contractions.slice(0, 3).join(', ')})`,
                fix: 'Viết đầy đủ (do not, cannot, will not, it is)',
                excerpt: ielts.lexical.contractions[0],
                severity: 'medium'
            });
        }
        if (duplicateSentences > 0) {
            diagnostics.push({
                code: 'duplicate_sentence',
                msg: `Lặp nguyên câu giống nhau ${duplicateSentences} lần`,
                fix: 'Viết ý mới hoặc diễn đạt lại (paraphrase) thay vì chép lặp câu cũ',
                excerpt: '',
                severity: 'medium'
            });
        }
        if (ielts.taskAudit && Array.isArray(ielts.taskAudit.issues)) {
            ielts.taskAudit.issues.forEach(issue => {
                diagnostics.push(issue);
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
            if (ielts.stats.complexRatio >= 35 && ielts.grammar.sentenceCount >= 3) {
                strengths.push(`Đa dạng cấu trúc câu phức/ghép (${ielts.stats.complexRatio}% câu phức, ${ielts.stats.passiveCount} bị động, ${ielts.stats.relativeClauseCount} mệnh đề quan hệ).`);
            }
            if (ielts.stats.academicWordCount >= 4) {
                strengths.push(`Sử dụng ${ielts.stats.academicWordCount} từ vựng học thuật (AWL/C1–C2): ${ielts.lexical.academicWords.slice(0, 4).join(', ')}.`);
            }
            if (ielts.taskAudit) {
                if (ielts.taskAudit.taskType === 'task1' && ielts.taskAudit.hasOverview && ielts.taskAudit.verifiedNumbers.length >= 3 && ielts.taskAudit.unverifiedNumbers.length === 0) {
                    strengths.push(`Có đoạn Overview rõ ràng và đối chiếu đúng ${ielts.taskAudit.verifiedNumbers.length} mốc số liệu từ biểu đồ.`);
                }
                if (ielts.taskAudit.taskType === 'task2' && ielts.taskAudit.hasFourParagraphs && ielts.taskAudit.hasThesis && ielts.taskAudit.bodyBalanced) {
                    strengths.push('Đảm bảo bố cục 4 đoạn chuẩn IELTS Task 2, có Thesis statement và 2 đoạn thân bài cân đối.');
                }
            }
            if (diagnostics.length === 0 && startsCap && endsPunct) strengths.push('Không phát hiện lỗi ngữ pháp/chính tả cơ bản trong câu.');

            if (effectiveWordCount < minWords) {
                improvements.push(`Triển khai thêm chi tiết để đạt tối thiểu ${minWords} từ (hiện có ${effectiveWordCount} từ hữu ích).`);
            }
            if (wordCount >= 120 && ielts.stats.paragraphCount < 2) {
                improvements.push('Bài viết dài ≥ 120 từ nên chia rõ thành các đoạn (Mở – Thân – Kết) bằng phím Enter thay vì viết thành 1 khối chữ.');
            }
            if (ielts.stats.complexRatio === 0 && ielts.grammar.sentenceCount >= 3 && isStrictAcademic) {
                improvements.push('Toàn bài đang dùng câu đơn — kết hợp thêm câu phức (although, whereas, because, which) để mở khóa Band GRA ≥ 6.5.');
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
            if (ielts.lexical && ielts.lexical.adjacentRepeats.length) {
                improvements.push(`Hạn chế lặp lại từ "${ielts.lexical.adjacentRepeats.slice(0, 3).join(', ')}" ở 2 câu kề nhau — dùng đồng nghĩa hoặc phép quy chiếu (this/such).`);
            }
            if (diagnostics.length) {
                improvements.push(...diagnostics.slice(0, 4).map(d => `${d.msg} → Sửa: ${d.fix}`));
            }
        }

        const cefrEstimate = (!validity.isValid || isCopied)
            ? 'Chưa hợp lệ'
            : total >= 88 ? level : total >= 72 ? `${level} (Đạt chuẩn)` : total >= 55 ? 'Cần củng cố' : 'Dưới ngưỡng';

        const feedbackLines = [
            `Đánh giá tự động (Offline · ${level}): Đạt ${total}/100 điểm (${cefrEstimate}) · Ước lượng IELTS ${ielts.overallBand.toFixed(1)} (TA ${ielts.criteria.taskResponse.toFixed(1)} · CC ${ielts.criteria.coherenceCohesion.toFixed(1)} · LR ${ielts.criteria.lexicalResource.toFixed(1)} · GRA ${ielts.criteria.grammaticalRange.toFixed(1)}).`,
            strengths.length ? `• Điểm mạnh:\n  - ${strengths.join('\n  - ')}` : '',
            improvements.length ? `• Cần chỉnh sửa / nâng band:\n  - ${improvements.join('\n  - ')}` : ''
        ].filter(Boolean);

        const annotations = buildWritingAnnotations(raw, {
            harperLints: Array.isArray(opts.harperLints) ? opts.harperLints : [],
            diagnostics,
            ielts,
            level
        });

        return {
            engine: ielts.usedNlp ? 'Local NLP + IELTS 4-Criteria Grader (0% API)' : 'Local Grammar & Rubric Engine (0% API)',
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
            ielts,
            annotations,
            harperUsed: Array.isArray(opts.harperLints) && Boolean(opts.harperLoaded),
            rawText: raw,
            feedback: feedbackLines.join('\n')
        };
    }

    const AUTO_FIX_DIAG_CODES = new Set([
        'pronoun_i', 'repeat_word', 'cap_sentence', 'comma_space', 'double_punct',
        'uncountable_s', 'much_plural', 'plural_noun_s', 'redundant_back', 'repeat_again',
        'prep_depend', 'prep_interested', 'listen_to', 'go_home',
        'sva_i_is', 'sva_plural', 'sva_singular_be', 'sva_singular_were',
        'redundant_be', 'redundant_be_sg', 'missing_3rd_s', 'missing_tobe_adj',
        'article_a_an', 'article_an_cons', 'prep_trend_verb', 'prep_trend_to_vs_by'
    ]);

    function preserveInitialCase(sourceSlice, candidate) {
        if (!sourceSlice || !candidate) return candidate;
        if (/^[A-Z]/.test(sourceSlice) && /^[a-z]/.test(candidate)) {
            return candidate.charAt(0).toUpperCase() + candidate.slice(1);
        }
        return candidate;
    }

    function locateDiagnosticRange(raw, diag) {
        const excerpt = String((diag && diag.excerpt) || '').trim();
        if (!excerpt || excerpt.length > 90) return null;
        const idx = raw.indexOf(excerpt);
        if (idx >= 0) {
            return { start: idx, end: idx + excerpt.length };
        }
        const escaped = excerpt.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const wb = /^[a-zA-Z]/.test(excerpt) && /[a-zA-Z]$/.test(excerpt) ? `\\b${escaped}\\b` : escaped;
        const m = new RegExp(wb, 'i').exec(raw);
        if (m) return { start: m.index, end: m.index + m[0].length };
        return null;
    }

    function resolveDiagnosticFixOptions(slice, diag) {
        if (!diag || !diag.code) return [];
        if (diag.code === 'pronoun_i') return [{ replacement: 'I', label: 'I' }];
        if (diag.code === 'comma_space') return [{ replacement: slice.replace(',', ', '), label: slice.replace(',', ', ') }];
        if (diag.code === 'double_punct') {
            const single = slice.slice(0, 1);
            return [{ replacement: single, label: single }];
        }
        if (diag.code.startsWith('spelling_') || AUTO_FIX_DIAG_CODES.has(diag.code)) {
            const cleanFix = String(diag.fix || '').trim();
            if (cleanFix && !cleanFix.includes('+') && cleanFix.length <= 40) {
                const rep = preserveInitialCase(slice, cleanFix);
                return [{ replacement: rep, label: rep }];
            }
        }
        return [];
    }

    function buildWritingAnnotations(rawText, ctx = {}) {
        const raw = String(rawText || '');
        if (!raw.trim()) return [];
        const candidates = [];
        const level = String(ctx.level || 'A1').toUpperCase();
        const isStrictAcademic = !['A1', 'A2'].includes(level);
        const harperLints = Array.isArray(ctx.harperLints) ? ctx.harperLints : [];

        // 1. Harper WASM lints (highest span precision)
        harperLints.forEach(h => {
            const start = Number(h && h.start);
            const end = Number(h && h.end);
            if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start || end > raw.length) return;
            const slice = raw.slice(start, end);
            if (h.problemText && slice !== h.problemText) return;
            candidates.push({
                source: 'harper',
                tier: h.tier === 'warn' ? 'warn' : 'error',
                kind: h.kind || 'Grammar',
                labelVi: h.labelVi || h.kindPretty || 'Lỗi Harper WASM',
                start,
                end,
                problemText: slice,
                message: h.message || '',
                messageVi: h.messageVi || h.message || '',
                fixOptions: Array.isArray(h.fixOptions) ? h.fixOptions.slice(0, 4) : []
            });
        });

        // 2. Local bilingual / clause diagnostics (comma_splice, fragment, EN-VN rules)
        const diags = Array.isArray(ctx.diagnostics) ? ctx.diagnostics : diagnoseWriting(raw);
        diags.forEach(d => {
            if (!d || d.code === 'informal_contraction') return;
            const range = locateDiagnosticRange(raw, d);
            if (!range) return;
            const slice = raw.slice(range.start, range.end);
            candidates.push({
                source: 'local',
                tier: d.severity === 'low' ? 'warn' : 'error',
                kind: d.code || 'Grammar',
                labelVi: d.code === 'comma_splice'
                    ? 'Lỗi Comma Splice'
                    : d.code === 'sentence_fragment'
                        ? 'Câu cụt (Fragment)'
                        : d.code === 'prep_trend_verb' || d.code === 'prep_trend_to_vs_by'
                            ? 'Giới từ tăng/giảm Task 1'
                            : d.code === 'unverified_chart_number'
                                ? 'Sai/Lệch số liệu biểu đồ'
                                : 'Lỗi Ngữ pháp / Chính tả',
                start: range.start,
                end: range.end,
                problemText: slice,
                message: d.fix ? `Gợi ý: ${d.fix}` : '',
                messageVi: d.msg || '',
                fixOptions: resolveDiagnosticFixOptions(slice, d)
            });
        });

        // 3. Informal lexical upgrades (tier: 'warn') with 1-click academic options
        INFORMAL_UPGRADES.forEach(rule => {
            const rx = new RegExp(rule.pattern.source, rule.pattern.flags.includes('g') ? rule.pattern.flags : rule.pattern.flags + 'g');
            let m;
            while ((m = rx.exec(raw)) !== null) {
                const slice = m[0];
                const fixOptions = String(rule.upgrade || '')
                    .split('/')
                    .map(s => s.trim())
                    .filter(Boolean)
                    .slice(0, 3)
                    .map(cand => {
                        const rep = preserveInitialCase(slice, cand);
                        return { replacement: rep, label: rep };
                    });
                candidates.push({
                    source: 'lexical',
                    tier: 'warn',
                    kind: 'WordChoice',
                    labelVi: 'Nâng cấp từ vựng học thuật',
                    start: m.index,
                    end: m.index + slice.length,
                    problemText: slice,
                    message: `Nên thay bằng: ${rule.upgrade}`,
                    messageVi: `${rule.reason} ("${slice}")`,
                    fixOptions
                });
            }
        });

        // 4. Contractions warning for B1+ / IELTS Academic with 1-click expansion
        if (isStrictAcademic) {
            const cRx = /\b(don't|doesn't|didn't|can't|won't|wouldn't|shouldn't|couldn't|isn't|aren't|wasn't|weren't|haven't|hasn't|hadn't|i'm|it's|that's|they're|we're|you're)\b/gi;
            let cm;
            while ((cm = cRx.exec(raw)) !== null) {
                const slice = cm[0];
                const baseExp = CONTRACTION_EXPANSIONS[slice.toLowerCase()];
                if (!baseExp) continue;
                const expanded = preserveInitialCase(slice, baseExp);
                candidates.push({
                    source: 'lexical',
                    tier: 'warn',
                    kind: 'Style',
                    labelVi: `Viết tắt (${level} nên viết đầy đủ)`,
                    start: cm.index,
                    end: cm.index + slice.length,
                    problemText: slice,
                    message: `Văn phong học thuật ưu tiên dạng đầy đủ "${expanded}".`,
                    messageVi: `Nên viết đầy đủ "${expanded}" thay cho "${slice}".`,
                    fixOptions: [{ replacement: expanded, label: expanded }]
                });
            }
        }

        // 5. Adjacent-sentence repeated words highlight (2nd occurrence -> warn)
        const repeats = (ctx.ielts && ctx.ielts.lexical && Array.isArray(ctx.ielts.lexical.adjacentRepeats))
            ? ctx.ielts.lexical.adjacentRepeats
            : [];
        repeats.slice(0, 3).forEach(word => {
            const wRx = new RegExp(`\\b${String(word).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'gi');
            let count = 0;
            let wm;
            while ((wm = wRx.exec(raw)) !== null) {
                count++;
                if (count === 2) {
                    candidates.push({
                        source: 'lexical',
                        tier: 'warn',
                        kind: 'Repetition',
                        labelVi: 'Lặp từ ở 2 câu kề nhau',
                        start: wm.index,
                        end: wm.index + wm[0].length,
                        problemText: wm[0],
                        message: 'Dùng từ đồng nghĩa hoặc từ quy chiếu (this / such) để tăng điểm Coherence & Lexical.',
                        messageVi: `Từ "${wm[0]}" lặp lại ngay câu kế tiếp — nên thay bằng từ đồng nghĩa hoặc đại từ quy chiếu.`,
                        fixOptions: []
                    });
                    break;
                }
            }
        });

        // Priority sort: error > warn, harper > local > lexical, shorter/tight span tie-breaker
        const srcRank = { harper: 3, local: 2, lexical: 1 };
        candidates.sort((a, b) => {
            const tDiff = (b.tier === 'error' ? 1 : 0) - (a.tier === 'error' ? 1 : 0);
            if (tDiff !== 0) return tDiff;
            const sDiff = (srcRank[b.source] || 0) - (srcRank[a.source] || 0);
            if (sDiff !== 0) return sDiff;
            if (a.start !== b.start) return a.start - b.start;
            return (a.end - a.start) - (b.end - b.start);
        });

        const kept = [];
        for (const item of candidates) {
            const overlaps = kept.some(k => item.start < k.end && k.start < item.end);
            if (!overlaps) kept.push(item);
        }
        kept.sort((a, b) => a.start - b.start);
        return kept;
    }

    function reconcileHarperTenseConflicts(raw, harperLints) {
        const PAST_MARKER_RE = /\b(?:yesterday|last\s+(?:night|week|month|year|monday|friday|weekend)|(?:\d+|two|three|four|five|several|few)\s+(?:days?|weeks?|months?|years?)\s+ago|in\s+(?:19\d\d|20[0-1]\d|202[0-4]))\b/i;
        return (Array.isArray(harperLints) ? harperLints : []).map(h => {
            if (!h || h.kind !== 'Agreement' || !Number.isFinite(h.start) || !Number.isFinite(h.end)) return h;
            const beforeDot = raw.lastIndexOf('.', h.start);
            const afterDot = raw.indexOf('.', h.end);
            const sentSlice = raw.slice(beforeDot >= 0 ? beforeDot + 1 : 0, afterDot >= 0 ? afterDot : raw.length);
            if (!PAST_MARKER_RE.test(sentSlice)) return h;

            const baseVerb = String(h.problemText || raw.slice(h.start, h.end) || '').trim().toLowerCase();
            const pastVerb = IRREGULAR_PAST_MAP[baseVerb];
            if (!pastVerb) return h;

            const casedPast = preserveInitialCase(h.problemText || raw.slice(h.start, h.end), pastVerb);
            const filteredFixes = (Array.isArray(h.fixOptions) ? h.fixOptions : []).filter(o => {
                const rep = String(o && o.replacement || '').toLowerCase();
                return rep !== `${baseVerb}s` && rep !== `${baseVerb}es` && rep !== casedPast.toLowerCase();
            });
            return Object.assign({}, h, {
                labelVi: 'Thì Quá khứ (Mốc thời gian)',
                messageVi: `Câu có mốc quá khứ — ưu tiên chia V2/ed "${casedPast}" thay cho hiện tại đơn.`,
                fixOptions: [{ replacement: casedPast, label: casedPast }, ...filteredFixes].slice(0, 3)
            });
        });
    }

    function mergeHarperResults(evalResult, rawText, harperLints, prompt = {}) {
        if (!evalResult) return evalResult;
        const raw = String(rawText || '');
        const lints = reconcileHarperTenseConflicts(raw, harperLints);
        const level = String(prompt.level || 'A1').toUpperCase();

        // Annotate unified highlights (Harper errors + non-overlapping local + lexical warns)
        const annotations = buildWritingAnnotations(raw, {
            harperLints: lints,
            diagnostics: evalResult.diagnostics || [],
            ielts: evalResult.ielts,
            level
        });

        // Count extra Harper error-tier lints that don't overlap existing local diagnostics
        const existingDiags = Array.isArray(evalResult.diagnostics) ? evalResult.diagnostics.slice() : [];
        const localRanges = existingDiags
            .map(d => locateDiagnosticRange(raw, d))
            .filter(Boolean);

        let extraErrorCount = 0;
        lints.forEach(h => {
            if (h.tier !== 'error') return;
            const overlapsLocal = localRanges.some(r => h.start < r.end && r.start < h.end);
            if (!overlapsLocal) {
                extraErrorCount++;
                const rep = h.fixOptions && h.fixOptions[0] ? h.fixOptions[0].label : 'Xem gợi ý ở khung soi lỗi bên trên';
                existingDiags.push({
                    code: `harper_${String(h.kind || 'grammar').toLowerCase()}`,
                    msg: `[Harper] ${h.messageVi || h.message}`,
                    fix: rep,
                    excerpt: h.problemText || '',
                    severity: (h.kind === 'Capitalization' || h.kind === 'Punctuation') ? 'medium' : 'high'
                });
            }
        });

        const startsCap = /^[A-Z]/.test(raw.trim());
        const endsPunct = /[.!?]$/.test(raw.trim());
        const hasLowerWord = /[a-z]{2,}/.test(raw);
        const rawMechanics = (startsCap ? 5 : 0) + (endsPunct ? 5 : 0) + (hasLowerWord ? 5 : 0);
        const diagPenalty = existingDiags.reduce((sum, d) => sum + (d.severity === 'high' ? 4 : d.severity === 'medium' ? 2 : 1), 0);
        const mechanicsScore = Math.max(0, rawMechanics - Math.min(15, diagPenalty));

        let total = Math.min(100, evalResult.lengthScore + evalResult.keywordScore + evalResult.cohesionScore + mechanicsScore);
        const highErrors = existingDiags.filter(d => d.severity === 'high').length;
        if (!evalResult.isValidEnglish || evalResult.isCopied) {
            total = Math.min(total, evalResult.isCopied ? 20 : 18);
        } else if (highErrors >= 4) {
            total = Math.min(total, 60);
        } else if (highErrors >= 2 && total >= 78) {
            total = 74;
        }
        const minWords = Number(prompt.minWords) || 25;
        const passed = evalResult.isValidEnglish && !evalResult.isCopied && total >= 65 && evalResult.effectiveWordCount >= Math.min(20, Math.floor(minWords * 0.65));

        const nextIelts = evalResult.ielts ? Object.assign({}, evalResult.ielts, {
            criteria: Object.assign({}, evalResult.ielts.criteria)
        }) : null;
        if (nextIelts && evalResult.isValidEnglish && extraErrorCount > 0) {
            nextIelts.criteria.grammaticalRange = roundHalfBand(nextIelts.criteria.grammaticalRange - Math.min(1.5, extraErrorCount * 0.4));
            nextIelts.overallBand = roundHalfBand(
                (nextIelts.criteria.taskResponse +
                 nextIelts.criteria.coherenceCohesion +
                 nextIelts.criteria.lexicalResource +
                 nextIelts.criteria.grammaticalRange) / 4
            );
        }

        const cefrEstimate = (!evalResult.isValidEnglish || evalResult.isCopied)
            ? 'Chưa hợp lệ'
            : total >= 88 ? level : total >= 72 ? `${level} (Đạt chuẩn)` : total >= 55 ? 'Cần củng cố' : 'Dưới ngưỡng';

        return Object.assign({}, evalResult, {
            engine: nextIelts?.usedNlp
                ? 'Local NLP + Harper WASM + IELTS 4-Criteria (0% API)'
                : 'Harper WASM + Local Rubric Engine (0% API)',
            total,
            passed,
            cefrEstimate,
            mechanicsScore,
            diagnostics: existingDiags,
            annotations,
            ielts: nextIelts,
            harperUsed: true,
            harperLintCount: lints.length
        });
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

    function _computeSpeechTelemetry(spokenNorm, opts = {}) {
        const elapsedSec = Number(opts.elapsedSec || 0);
        const sec = Math.max(3, elapsedSec > 0 ? elapsedSec : Math.ceil(spokenNorm.length / 2.2));
        const wpm = spokenNorm.length ? Math.round((spokenNorm.length / sec) * 60) : 0;
        const acoustic = opts.acousticStats && opts.acousticStats.samples >= 3 ? opts.acousticStats : null;
        const acousticSummary = acoustic ? {
            peakRms: Number((acoustic.peakRms || 0).toFixed(3)),
            maxPauseSec: Number((acoustic.maxPauseSec || 0).toFixed(1)),
            speechActivePct: Math.round(((acoustic.activeSamples || 0) / acoustic.samples) * 100)
        } : null;
        return { wpm, acoustic, acousticSummary };
    }

    function _gradeImpromptuSpeaking(spoken, prompt, opts = {}) {
        const spokenNorm = canonicalizeSpeechTokens(spoken, true);
        const spokenLower = spoken.toLowerCase();
        const { wpm, acoustic, acousticSummary } = _computeSpeechTelemetry(spokenNorm, opts);

        const targets = Array.isArray(prompt.targetKeywords) ? prompt.targetKeywords : [];
        const wordTokens = targets.map(kw => {
            const hit = matchesKeywordStem(spokenLower, kw);
            return {
                orig: kw,
                norm: String(kw).toLowerCase(),
                status: hit ? 'hit' : 'miss',
                kind: hit ? 'hit' : 'miss',
                spoken: hit ? kw : ''
            };
        });
        const hits = wordTokens.filter(t => t.status === 'hit').length;
        const totalTarget = Math.max(1, targets.length);
        const kwGoal = Math.max(2, Math.ceil(targets.length * 0.5));
        const accuracyScore = spokenNorm.length ? Math.round(Math.min(1, hits / kwGoal) * 40) : 0;

        const minWords = Number(prompt.minWords) || 25;
        const uniqueRatio = spokenNorm.length ? (new Set(spokenNorm).size / spokenNorm.length) : 0;
        const lenRatio = Math.min(1, spokenNorm.length / minWords);
        let completenessScore = spokenNorm.length ? Math.round(lenRatio * 40) : 0;
        if (spokenNorm.length >= 15 && uniqueRatio < 0.35) {
            completenessScore = Math.min(completenessScore, 12);
        }

        let fluencyScore = 0;
        if (spokenNorm.length > 0) {
            const wpmDiff = wpm >= 85 && wpm <= 165 ? 0 : Math.min(80, Math.min(Math.abs(wpm - 85), Math.abs(wpm - 165)));
            const baseFluency = Math.max(6, Math.round(20 * (1 - wpmDiff / 100)));
            const coverageScale = Math.min(1, lenRatio / 0.65);
            const pausePenalty = acoustic && acoustic.maxPauseSec >= 2.0 ? Math.min(4, Math.floor(acoustic.maxPauseSec)) : 0;
            fluencyScore = Math.max(0, Math.round(baseFluency * coverageScale) - pausePenalty);
        }

        const total = Math.min(100, accuracyScore + completenessScore + fluencyScore);
        const passed = total >= 65;
        const missedWords = wordTokens.filter(t => t.status === 'miss').map(t => t.orig).slice(0, 6);

        const tips = [];
        if (spokenNorm.length < minWords) {
            tips.push(`Mới nói ${spokenNorm.length}/${minWords} từ mục tiêu — triển khai thêm ý chi tiết theo 3 gợi ý.`);
        }
        if (missedWords.length && hits < kwGoal) {
            tips.push(`Cài thêm các từ khóa trọng tâm vào câu nói: ${missedWords.join(', ')}.`);
        }
        if (spokenNorm.length >= 15 && uniqueRatio < 0.35) {
            tips.push('Từ vựng lặp lại nhiều — hãy diễn đạt đa dạng ý thay vì lặp một cụm từ.');
        }
        if (acousticSummary && acousticSummary.peakRms < 0.015) {
            tips.push('Tín hiệu micro thu được rất nhỏ — thử nói gần mic hơn.');
        }
        if (acousticSummary && acousticSummary.maxPauseSec >= 2.0) {
            tips.push(`Có quãng ngắt dài (~${acousticSummary.maxPauseSec}s) — giữ mạch phản xạ liên tục hơn.`);
        }
        if (spokenNorm.length && wpm < 80) {
            tips.push(`Tốc độ ${wpm} WPM hơi chậm — nói liền mạch từng ý theo khung thời gian.`);
        } else if (wpm > 170) {
            tips.push(`Tốc độ ${wpm} WPM hơi nhanh — chậm lại một nhịp để phát âm rõ ý.`);
        }

        return {
            engine: 'Local Impromptu Speech Grader (0% API · 0% AI Voice)',
            mode: 'impromptu',
            total,
            passed,
            spoken,
            wpm,
            accuracyScore,
            completenessScore,
            fluencyScore,
            hits,
            nears: 0,
            totalTarget,
            wordTokens,
            missedEndings: [],
            numberSwaps: [],
            missedWords,
            acousticSummary,
            feedback: tips.length ? tips.join('\n') : 'Ý mạch lạc, dùng đúng từ khóa trọng tâm và giữ nhịp nói tự nhiên.'
        };
    }

    function _pickRoleplayBranch(spokenLower, turn = {}) {
        const branches = Array.isArray(turn.branches) ? turn.branches : [];
        let bestBranch = null;
        let bestHits = [];
        for (let i = 0; i < branches.length; i++) {
            const b = branches[i] || {};
            const triggers = Array.isArray(b.matchAny) ? b.matchAny : [];
            const hits = triggers.filter(kw => {
                const norm = String(kw || '').trim().toLowerCase();
                if (!norm) return false;
                return norm.includes(' ') ? spokenLower.includes(norm) : matchesKeywordStem(spokenLower, norm);
            });
            if (hits.length > bestHits.length) {
                bestHits = hits;
                bestBranch = b;
            }
        }
        if (bestBranch) {
            return {
                branchId: bestBranch.id || 'branch_0',
                branchLabel: bestBranch.label || 'Nhánh hội thoại theo ngữ cảnh',
                branchMatched: true,
                matchedTriggers: bestHits,
                partnerReply: String(bestBranch.partnerReply || '').trim(),
                followUpHint: String(bestBranch.followUpHint || '').trim()
            };
        }
        const def = (turn.defaultBranch && typeof turn.defaultBranch === 'object') ? turn.defaultBranch : {};
        return {
            branchId: 'default',
            branchLabel: def.label || 'Nhánh chuẩn tiếp nối',
            branchMatched: false,
            matchedTriggers: [],
            partnerReply: String(def.partnerReply || 'Thank you for sharing that. Let us move to the next point.').trim(),
            followUpHint: String(def.followUpHint || '').trim()
        };
    }

    function gradeRoleplayTurn(rawSpoken, turn = {}, opts = {}) {
        const spoken = String(rawSpoken || '').trim();
        const base = _gradeImpromptuSpeaking(spoken, {
            targetKeywords: Array.isArray(turn.targetKeywords) ? turn.targetKeywords : [],
            minWords: Number(turn.minWords) || 12
        }, opts);
        const branch = _pickRoleplayBranch(spoken.toLowerCase(), turn);
        return {
            ...base,
            engine: 'Local Branching Roleplay Grader (0% API · 0% AI Voice)',
            mode: 'roleplay',
            passed: base.total >= 60,
            ...branch
        };
    }

    function gradeSpeaking(rawSpoken, prompt = {}, opts = {}) {
        const spoken = String(rawSpoken || '').trim();
        if (prompt && prompt.mode === 'impromptu') {
            return _gradeImpromptuSpeaking(spoken, prompt, opts);
        }
        if (prompt && prompt.mode === 'roleplay') {
            const turn = prompt.activeTurn || (Array.isArray(prompt.turns) ? prompt.turns[0] : prompt) || {};
            return gradeRoleplayTurn(spoken, turn, opts);
        }

        const targetItems = tokenizeDisplayTarget(prompt.lines || []);
        const spokenNorm = canonicalizeSpeechTokens(spoken, true);
        const wordTokens = alignSpeechTokens(targetItems, spokenNorm);

        const hits = wordTokens.filter(t => t.status === 'hit').length;
        const nears = wordTokens.filter(t => t.status === 'near').length;
        const totalTarget = Math.max(1, wordTokens.length);
        const accuracyRatio = (hits + nears * 0.55) / totalTarget;
        const completenessRatio = (hits + nears * 0.85) / totalTarget;

        const { wpm, acoustic, acousticSummary } = _computeSpeechTelemetry(spokenNorm, opts);

        let total = 0;
        let accuracyScore = 0;
        let completenessScore = 0;
        let fluencyScore = 0;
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

    function analyzeTopicAlignmentFallback(prompt = {}, rawText = '') {
        const promptStr = [prompt.title || '', prompt.instruction || '', ...(Array.isArray(prompt.keywords) ? prompt.keywords : [])].join(' ');
        const cleanEssay = String(rawText || '').trim();
        const paragraphs = cleanEssay.split(/\r?\n+/).map(p => p.trim()).filter(p => p.length >= 20).slice(0, 6);

        const tokenize = (str) => String(str || '')
            .toLowerCase()
            .replace(/[^a-z\s]/g, ' ')
            .split(/\s+/)
            .filter(w => w.length >= 4 && !ENGLISH_ANCHOR_WORDS.has(w) && !/^(?:write|least|words|essay|about|below|shows|some|people|others|believe|opinion|extent|agree|disagree|summarise|information|relevant)$/.test(w))
            .map(w => w.replace(/(?:ings|ing|ments|ment|tions|tion|ities|ity|ies|ied|ed|es|s)$/, ''));

        const pVec = new Map();
        tokenize(promptStr).forEach(t => { if (t.length >= 3) pVec.set(t, (pVec.get(t) || 0) + 1); });

        const scoreAgainstPrompt = (txt) => {
            const toks = tokenize(txt);
            if (!toks.length || !pVec.size) return 0;
            const eVec = new Map();
            toks.forEach(t => { if (t.length >= 3) eVec.set(t, (eVec.get(t) || 0) + 1); });
            let dot = 0;
            let normA = 0;
            let normB = 0;
            pVec.forEach((v, k) => {
                normA += v * v;
                if (eVec.has(k)) dot += v * eVec.get(k);
            });
            eVec.forEach(v => { normB += v * v; });
            if (!normA || !normB) return 0;
            return Number(Math.min(1, dot / (Math.sqrt(normA) * Math.sqrt(normB))).toFixed(3));
        };

        const overallScore = scoreAgainstPrompt(cleanEssay);
        const paragraphScores = paragraphs.map((p, idx) => {
            const sc = scoreAgainstPrompt(p);
            return {
                index: idx + 1,
                preview: p.slice(0, 68) + (p.length > 68 ? '...' : ''),
                score: sc,
                status: sc >= 0.25 ? 'aligned' : sc >= 0.12 ? 'partial' : 'off_topic'
            };
        });

        return {
            engine: 'Local Lexical-Semantic Stem Cosine (Offline Fallback)',
            usedOnnx: false,
            overallScore,
            paragraphScores
        };
    }

    return {
        CONNECTORS,
        ACADEMIC_VOCAB_COUNT: ACADEMIC_VOCAB_LIST.size,
        diagnoseWriting,
        analyzeIeltsWriting,
        analyzeTopicAlignmentFallback,
        buildWritingAnnotations,
        mergeHarperResults,
        gradeWriting,
        canonicalizeSpeechTokens,
        gradeSpeaking,
        gradeRoleplayTurn,
        editDistance
    };
}));
