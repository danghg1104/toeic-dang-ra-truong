(function () {
    'use strict';

    const HOOKS = [
        {
            slug: 'adjectives-ing-ed',
            topic: 'Tính từ -ing / -ed',
            level: 'A2 · Hay bẫy',
            before: 'I am very ',
            after: ' in Vietnamese history.',
            options: ['interesting', 'interested', 'interest'],
            answer: 1,
            why: 'Người có cảm xúc dùng đuôi -ed (interested); sự vật gây ra cảm xúc mới dùng -ing (interesting).',
            formula: 'Người + be + V-ed (cảm xúc)  |  Vật + be + V-ing (bản chất)',
            chips: [
                { role: 'S', label: 'Chủ ngữ', text: 'I' },
                { role: 'V', label: 'Động từ', text: 'am' },
                { role: 'Adj', label: 'Tính từ', text: 'very interested' },
                { role: 'Prep', label: 'Giới từ', text: 'in' },
                { role: 'O', label: 'Tân ngữ', text: 'Vietnamese history' }
            ],
            vnWrong: 'I am very interesting in history. (dịch từ "tôi rất hứng thú")',
            vnRight: 'I am very interested in history. (bản thân mình thấy hứng thú)'
        },
        {
            slug: 'gerunds-v-ing',
            topic: 'Danh động từ (V-ing)',
            level: 'A2–B1',
            before: 'She suggested ',
            after: ' the meeting to Friday.',
            options: ['to move', 'moving', 'move'],
            answer: 1,
            why: 'Sau "suggest" luôn dùng V-ing (hoặc that + S + V nguyên mẫu), tuyệt đối không dùng "suggest + to V".',
            formula: 'suggest / avoid / enjoy / finish + V-ing',
            chips: [
                { role: 'S', label: 'Chủ ngữ', text: 'She' },
                { role: 'V', label: 'Động từ', text: 'suggested' },
                { role: 'O', label: 'V-ing', text: 'moving the meeting' },
                { role: 'Prep', label: 'Thời gian', text: 'to Friday' }
            ],
            vnWrong: 'She suggested me to move the meeting.',
            vnRight: 'She suggested moving the meeting.'
        },
        {
            slug: 'concession-purpose-clauses',
            topic: 'Although vs Despite',
            level: 'B1 · TOEIC Part 5',
            before: 'Despite ',
            after: ' tired, Nam finished his report on time.',
            options: ['he was', 'being', 'be'],
            answer: 1,
            why: 'Despite / In spite of là giới từ nên theo sau là Danh từ hoặc V-ing, không đi kèm mệnh đề S + V.',
            formula: 'Although + S + V   ≠   Despite / In spite of + N / V-ing',
            chips: [
                { role: 'Prep', label: 'Giới từ', text: 'Despite' },
                { role: 'O', label: 'Cụm V-ing', text: 'being tired,' },
                { role: 'S', label: 'Chủ ngữ', text: 'Nam' },
                { role: 'V', label: 'Động từ', text: 'finished' },
                { role: 'O', label: 'Tân ngữ', text: 'his report on time' }
            ],
            vnWrong: 'Despite he was tired, he kept working.',
            vnRight: 'Despite being tired, he kept working. / Although he was tired...'
        },
        {
            slug: 'subject-verb-agreement',
            topic: 'Hòa hợp Chủ – Vị',
            level: 'B1 · Cực hay sai',
            before: 'The number of remote workers ',
            after: ' rising every year.',
            options: ['are', 'is', 'were'],
            answer: 1,
            why: '"The number of + N số nhiều" nhấn mạnh CON SỐ (số ít) nên động từ chia số ít (is). Ngược lại, "A number of" = nhiều → chia số nhiều.',
            formula: 'The number of + N(s) + V(số ít)  |  A number of + N(s) + V(số nhiều)',
            chips: [
                { role: 'S', label: 'Chủ ngữ số ít', text: 'The number of remote workers' },
                { role: 'V', label: 'Động từ ít', text: 'is rising' },
                { role: 'Prep', label: 'Trạng ngữ', text: 'every year' }
            ],
            vnWrong: 'The number of students are increasing. (nhìn nhầm "students")',
            vnRight: 'The number of students is increasing. (chủ ngữ lõi là "The number")'
        },
        {
            slug: 'present-tenses',
            topic: 'Thì Hiện tại (Stative Verbs)',
            level: 'A1–A2',
            before: 'This coffee ',
            after: ' really good right now.',
            options: ['is tasting', 'tastes', 'taste'],
            answer: 1,
            why: 'Động từ chỉ giác quan / trạng thái (taste, smell, know, understand, believe) chỉ tính chất nên không chia tiếp diễn (-ing).',
            formula: 'S + know / believe / taste / seem (KHÔNG dùng be + V-ing)',
            chips: [
                { role: 'S', label: 'Chủ ngữ', text: 'This coffee' },
                { role: 'V', label: 'Động từ nối', text: 'tastes' },
                { role: 'Adj', label: 'Tính từ', text: 'really good' },
                { role: 'Prep', label: 'Thời gian', text: 'right now' }
            ],
            vnWrong: 'I am knowing the answer right now.',
            vnRight: 'I know the answer right now.'
        },
        {
            slug: 'passive-voice',
            topic: 'Câu Bị động (Passive)',
            level: 'A2–B1',
            before: 'All invoices must ',
            after: ' before 5 PM today.',
            options: ['approve', 'be approved', 'approving'],
            answer: 1,
            why: '"Invoices" (hóa đơn) không tự duyệt được mà phải ĐƯỢC duyệt → Modal verb (must) + be + V3/ed.',
            formula: 'S (vật) + can / must / will + be + V3/ed',
            chips: [
                { role: 'S', label: 'Chủ ngữ bị động', text: 'All invoices' },
                { role: 'V', label: 'Bị động', text: 'must be approved' },
                { role: 'Prep', label: 'Thời gian', text: 'before 5 PM today' }
            ],
            vnWrong: 'The email must send today. (quên "be + V3")',
            vnRight: 'The email must be sent today.'
        },
        {
            slug: 'prepositions-time-place',
            topic: 'Giới từ Thời gian (in/on/at)',
            level: 'A1 · Nền tảng',
            before: 'Our workshop starts ',
            after: ' Monday morning at 9 AM.',
            options: ['in', 'on', 'at'],
            answer: 1,
            why: 'Dùng "in the morning", nhưng hễ gắn thêm THỨ trong tuần (Monday morning) thì phải đổi sang giới từ "on".',
            formula: 'at (giờ)  <  on (ngày, thứ + buổi)  <  in (tháng, năm, buổi lẻ)',
            chips: [
                { role: 'S', label: 'Chủ ngữ', text: 'Our workshop' },
                { role: 'V', label: 'Động từ', text: 'starts' },
                { role: 'Prep', label: 'Thứ + buổi', text: 'on Monday morning' },
                { role: 'Prep', label: 'Giờ cụ thể', text: 'at 9 AM' }
            ],
            vnWrong: 'See you in Monday morning.',
            vnRight: 'See you on Monday morning.'
        },
        {
            slug: 'conditional-sentences',
            topic: 'Câu Điều kiện Loại 1',
            level: 'A2–B1',
            before: 'If it ',
            after: ' tomorrow, we will study indoors.',
            options: ['will rain', 'rains', 'rained'],
            answer: 1,
            why: 'Trong mệnh đề "If" của câu điều kiện loại 1 luôn dùng Hiện tại đơn (rains), KHÔNG dùng "will" ngay sau "if".',
            formula: 'If + S + V(s/es),  S + will + V nguyên mẫu',
            chips: [
                { role: 'Prep', label: 'Điều kiện', text: 'If' },
                { role: 'S', label: 'Chủ ngữ', text: 'it' },
                { role: 'V', label: 'Hiện tại đơn', text: 'rains' },
                { role: 'O', label: 'Mệnh đề chính', text: 'we will study indoors' }
            ],
            vnWrong: 'If it will rain tomorrow, I will stay home.',
            vnRight: 'If it rains tomorrow, I will stay home.'
        },
        {
            slug: 'relative-clauses',
            topic: 'Mệnh đề Quan hệ (that vs which)',
            level: 'B1 · TOEIC',
            before: 'Hanoi, ',
            after: ' is over 1,000 years old, is famous for pho.',
            options: ['that', 'which', 'where'],
            answer: 1,
            why: 'Sau dấu phẩy (mệnh đề quan hệ không xác định) tuyệt đối KHÔNG dùng "that" — phải dùng "which" (cho vật/địa danh) hoặc "who" (cho người).',
            formula: 'Danh từ riêng, + which / who + V (CẤM dùng "that" sau dấu phẩy)',
            chips: [
                { role: 'S', label: 'Chủ ngữ', text: 'Hanoi,' },
                { role: 'Prep', label: 'Đại từ QH', text: 'which' },
                { role: 'V', label: 'Bổ nghĩa', text: 'is over 1,000 years old,' },
                { role: 'V', label: 'V chính', text: 'is famous for pho' }
            ],
            vnWrong: 'My boss, that lives in District 1, is very kind.',
            vnRight: 'My boss, who lives in District 1, is very kind.'
        },
        {
            slug: 'adverbs-and-positions',
            topic: 'Tính từ vs Trạng từ',
            level: 'A2–B1',
            before: 'The new staff handled the request very ',
            after: '.',
            options: ['professional', 'professionally', 'profession'],
            answer: 1,
            why: 'Cần bổ nghĩa cho động từ thường "handled" (xử lý như thế nào?) nên phải dùng Trạng từ đuôi -ly (professionally).',
            formula: 'Động từ thường + (O) + Trạng từ (-ly)  |  be/look/feel + Tính từ',
            chips: [
                { role: 'S', label: 'Chủ ngữ', text: 'The new staff' },
                { role: 'V', label: 'Động từ thường', text: 'handled' },
                { role: 'O', label: 'Tân ngữ', text: 'the request' },
                { role: 'Adj', label: 'Trạng từ', text: 'very professionally' }
            ],
            vnWrong: 'She speaks English very fluent.',
            vnRight: 'She speaks English very fluently.'
        },
        {
            slug: 'to-infinitive-and-bare-v',
            topic: 'Make / Let + V nguyên mẫu',
            level: 'A2',
            before: 'The mentor made us ',
            after: ' the presentation twice.',
            options: ['to practice', 'practice', 'practicing'],
            answer: 1,
            why: 'Cấu trúc chủ động "make / let + O + V nguyên mẫu" không có "to".',
            formula: 'make / let + O + V(nguyên mẫu không "to")',
            chips: [
                { role: 'S', label: 'Chủ ngữ', text: 'The mentor' },
                { role: 'V', label: 'Động từ', text: 'made' },
                { role: 'O', label: 'Tân ngữ', text: 'us' },
                { role: 'V', label: 'V nguyên mẫu', text: 'practice the presentation twice' }
            ],
            vnWrong: 'Please let me to know when you arrive.',
            vnRight: 'Please let me know when you arrive.'
        },
        {
            slug: 'causative-structures',
            topic: 'Thể Sai khiến (have sth done)',
            level: 'B1–B2',
            before: 'I need to have my laptop ',
            after: ' before the exam.',
            options: ['repair', 'repaired', 'repairing'],
            answer: 1,
            why: 'Nhờ ai đó làm gì cho vật của mình dùng "have / get + vật + V3/ed" (bị động).',
            formula: 'have / get + Vật + V3/ed  (nhờ người khác làm hộ)',
            chips: [
                { role: 'S', label: 'Chủ ngữ', text: 'I' },
                { role: 'V', label: 'Sai khiến', text: 'need to have' },
                { role: 'O', label: 'Vật', text: 'my laptop' },
                { role: 'V', label: 'V3/ed', text: 'repaired' },
                { role: 'Prep', label: 'Thời gian', text: 'before the exam' }
            ],
            vnWrong: 'I had my hair cutted / cutting yesterday.',
            vnRight: 'I had my hair cut yesterday.'
        }
    ];

    let idx = 0;
    let picked = null;

    function esc(s) {
        return String(s || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function pickOption(optIdx) {
        if (picked !== null) return;
        picked = optIdx;
        render();
    }

    function nextHook() {
        idx = (idx + 1) % HOOKS.length;
        picked = null;
        render();
    }

    function openTopic(mode) {
        const h = HOOKS[idx];
        if (!h || !window.GrammarEngine) return;
        const resolved = (typeof window.getGrammarTopic === 'function' && !window.getGrammarTopic(h.slug))
            ? (HOOKS[0] && HOOKS[0].slug)
            : h.slug;
        if (!resolved) return;
        if (mode === 'practice' && typeof window.GrammarEngine.navigateToPractice === 'function') {
            window.GrammarEngine.navigateToPractice(resolved);
        } else if (typeof window.GrammarEngine.navigateToTheory === 'function') {
            window.GrammarEngine.navigateToTheory(resolved);
        }
    }

    function render() {
        const wrap = document.getElementById('grammarMicroStudioWrap');
        if (!wrap) return;
        const h = HOOKS[idx];
        const answered = picked !== null;
        const isCorrect = answered && picked === h.answer;

        const blankText = answered ? h.options[h.answer] : '________';
        const blankCls = answered ? (isCorrect ? 'is-ok' : 'is-fix') : '';

        const optionsHtml = h.options.map((opt, i) => {
            let cls = 'gms-opt';
            if (answered) {
                if (i === h.answer) cls += ' is-correct';
                else if (i === picked) cls += ' is-wrong';
                else cls += ' is-dim';
            }
            return `<button type="button" class="${cls}" ${answered ? 'disabled' : ''} onclick="window.GrammarMicroStudio.pick(${i})">
                <span class="gms-opt-key">${String.fromCharCode(65 + i)}</span>
                <span>${esc(opt)}</span>
            </button>`;
        }).join('');

        const answerWord = h.options[h.answer];
        const answerRe = new RegExp(answerWord.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
        const chipsHtml = h.chips.map(c => {
            const txt = !answered && answerRe.test(c.text) ? c.text.replace(answerRe, '___') : c.text;
            return `
            <span class="gms-chip gms-chip--${c.role.toLowerCase()}">
                <span class="gms-chip-tag">${esc(c.role)}</span>
                <span class="gms-chip-text">${esc(txt)}</span>
            </span>
        `;
        }).join('');

        wrap.innerHTML = `
            <div class="gms-book">
                <div class="gms-col gms-col--hook">
                    <div class="gms-head">
                        <div class="gms-head-left">
                            <span class="gms-pill">Thử thách 10 giây</span>
                            <span class="gms-topic-tag">${esc(h.topic)}</span>
                            <span class="gms-level-tag">${esc(h.level)}</span>
                        </div>
                        <div class="gms-head-right">
                            <span class="gms-counter">${idx + 1}/${HOOKS.length}</span>
                            <button type="button" class="gms-next-btn" onclick="window.GrammarMicroStudio.next()">Câu khác ↻</button>
                        </div>
                    </div>

                    <p class="gms-question">
                        ${esc(h.before)}<span class="gms-blank ${blankCls}">${esc(blankText)}</span>${esc(h.after)}
                    </p>

                    <div class="gms-options">${optionsHtml}</div>

                    ${answered ? `
                        <div class="gms-feedback ${isCorrect ? 'is-ok' : 'is-wrong'}">
                            <div class="gms-feedback-title">${isCorrect ? '✓ Chuẩn xác! Bạn đã tránh được bẫy này.' : `✗ Đáp án đúng là “${esc(h.options[h.answer])}”`}</div>
                            <p class="gms-feedback-why">${esc(h.why)}</p>
                            <div class="gms-feedback-actions">
                                <button type="button" class="gms-cta-primary" onclick="window.GrammarMicroStudio.open('theory')">Xem bí kíp chuyên đề →</button>
                                <button type="button" class="gms-cta-ghost" onclick="window.GrammarMicroStudio.open('practice')">Luyện đề ngay</button>
                                <button type="button" class="gms-cta-ghost" onclick="window.GrammarMicroStudio.next()">Câu tiếp theo →</button>
                            </div>
                        </div>
                    ` : `
                        <p class="gms-subhint">Chọn đáp án trong 10 giây để mở khóa giải thích nhanh và phân tích cấu trúc câu.</p>
                    `}
                </div>

                <div class="gms-col gms-col--guide">
                    <div class="gms-guide-label">Cấu trúc câu trực quan (S / V / Adj / Prep)</div>
                    <div class="gms-chips-wrap">${chipsHtml}</div>
                    <div class="gms-formula-box">
                        <span class="gms-formula-k">Bí kíp 1 dòng:</span>
                        <span class="gms-formula-v">${esc(h.formula)}</span>
                    </div>
                    <div class="gms-trap-box">
                        <div class="gms-trap-title">Lỗi người Việt hay mắc</div>
                        <div class="gms-trap-row is-bad"><span>✗</span><span>${esc(h.vnWrong)}</span></div>
                        <div class="gms-trap-row is-good"><span>✓</span><span>${esc(h.vnRight)}</span></div>
                    </div>
                </div>
            </div>
        `;
    }

    window.GrammarMicroStudio = {
        init: render,
        pick: pickOption,
        next: nextHook,
        open: openTopic,
        getHooks: () => HOOKS.slice()
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => setTimeout(render, 60));
    } else {
        setTimeout(render, 60);
    }
})();
