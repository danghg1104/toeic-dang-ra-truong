/**
 * HỆ THỐNG LỘ TRÌNH CÁ NHÂN, CHẨN ĐOÁN LỖ HỔNG KIẾN THỨC & BẪY ĐỀ THI KINH ĐIỂN
 * Tích hợp Gia sư AI Luyện thi TOEIC (nội dung TOEIC do hệ thống tổ chức)
 * Dành riêng cho "Cùng Đăng Ra Trường"
 */

// =========================================================================
// 1. ENGINE CHẨN ĐOÁN LỖ HỔNG KIẾN THỨC & LỘ TRÌNH CÁ NHÂN (ROADMAP)
// =========================================================================
function buildToeicV2Stages() {
    const tv = (moduleNum, id, title, objective, decks, recall = false, duration = '20 phút') => ({
        id, stageId: Number(id.match(/^t(\d+)_/)?.[1] || 1), moduleNum, creditType: 'vocab',
        decks, recall, title, objective, duration
    });
    const tg = (moduleNum, id, slug, label, title, objective, speedDrill = false, extraTopics = []) => ({
        id, stageId: Number(id.match(/^t(\d+)_/)?.[1] || 1), moduleNum, creditType: 'grammar',
        topics: [{ slug, label }, ...(Array.isArray(extraTopics) ? extraTopics : [])], speedDrill, title, objective, duration: speedDrill ? '10 phút' : '15 phút'
    });
    const td = (moduleNum, id, fromT, toT, targetCount, title, objective) => ({
        id, stageId: Number(id.match(/^t(\d+)_/)?.[1] || 1), moduleNum, creditType: 'dictation',
        testRange: [fromT, toT], targetCount, title, objective, duration: '20 phút'
    });
    const tt = (moduleNum, id, trapIds, title, objective) => ({
        id, stageId: Number(id.match(/^t(\d+)_/)?.[1] || 1), moduleNum, creditType: 'trap',
        trapIds, title, objective, duration: '12 phút'
    });
    const tl = (moduleNum, id, partNum, questionsCount, title, objective, opts = {}) => ({
        id, stageId: Number(id.match(/^t(\d+)_/)?.[1] || 1), moduleNum, part: partNum === 'full_lc' ? 'LC' : partNum, partNum,
        practiceType: 'listening', questionsCount, title, objective, duration: opts.duration || '15 phút', ...opts
    });
    const tr = (moduleNum, id, partNum, questionsCount, title, objective, opts = {}) => ({
        id, stageId: Number(id.match(/^t(\d+)_/)?.[1] || 1), moduleNum, part: partNum === 'full_rc' ? 'RC' : partNum, partNum,
        practiceType: 'reading', questionsCount, title, objective, duration: opts.duration || '15 phút', ...opts
    });
    const tsrs = (moduleNum, id, title, objective) => ({
        id, stageId: Number(id.match(/^t(\d+)_/)?.[1] || 1), moduleNum, creditType: 'srs-clear',
        title, objective, duration: '10 phút'
    });
    const tmock = (moduleNum, id, testNum, minScore, title, objective) => ({
        id, stageId: Number(id.match(/^t(\d+)_/)?.[1] || 1), moduleNum, creditType: 'ets-mock',
        testNum, minScore, title, objective, duration: '120 phút'
    });

    const interleaveToeicNodes = (nodes) => {
        const list = Array.isArray(nodes) ? nodes : [];
        const isClosing = (n) => (n.creditType === 'vocab' && !!n.recall)
            || n.partNum === 'full_lc'
            || n.partNum === 'full_rc'
            || n.creditType === 'srs-clear'
            || n.creditType === 'ets-mock';
        const closingWeight = (n) => n.creditType === 'ets-mock' ? 4
            : n.creditType === 'srs-clear' ? 3
            : (n.partNum === 'full_lc' || n.partNum === 'full_rc') ? 2 : 1;
        const closing = list.filter(isClosing).sort((a, b) => closingWeight(a) - closingWeight(b));
        const buckets = { vocab: [], grammar: [], listening: [], reading: [], dictation: [], trap: [], other: [] };
        list.filter(n => !isClosing(n)).forEach(n => {
            if (n.creditType === 'vocab') buckets.vocab.push(n);
            else if (n.creditType === 'grammar') buckets.grammar.push(n);
            else if (n.practiceType === 'listening') buckets.listening.push(n);
            else if (n.practiceType === 'reading') buckets.reading.push(n);
            else if (n.creditType === 'dictation') buckets.dictation.push(n);
            else if (n.creditType === 'trap') buckets.trap.push(n);
            else buckets.other.push(n);
        });
        const order = ['vocab', 'grammar', 'listening', 'reading', 'dictation', 'trap', 'other'];
        const mixed = [];
        let added = true;
        while (added) {
            added = false;
            for (const key of order) {
                if (buckets[key].length) {
                    mixed.push(buckets[key].shift());
                    added = true;
                }
            }
        }
        return [...mixed, ...closing];
    };

    return [
        {
            stageId: 1,
            bandMin: 0,
            bandMax: 250,
            subtitle: 'Band 0 – 250 · Gốc âm, Tranh tĩnh & Câu đơn',
            description: 'Xây nền 162 từ vựng công sở/A1, 6 điểm ngữ pháp gốc, nghe tách âm chậm và 40 câu chép Test 1–2.',
            modules: [
                'Học phần 1 · Từ vựng A1 Công sở & 6 Ngữ pháp gốc',
                'Học phần 2 · Nghe chậm Part 1–2, Chép Test 1–2 & Bẫy nền',
                'Học phần 3 · Đọc câu đơn, Thông báo ngắn & ETS Test 1 mở đầu',
                'Học phần 4 · Recall Từ vựng ≥ 80%, Dọn SRS & Tổng ôn Chặng 1'
            ],
            nodes: [
                tv(1, 't1_v1', 'Từ Vựng A1 Công Sở · Phần 1: Sinh Hoạt & Thời Gian (50 từ)', 'Nắm mặt chữ & IPA 2 bộ từ vựng A1 đầu tiên (~12 phút).', ['Daily Routines & Home (A1)', 'A1 · Numbers, Time & Calendar'], false, '12 phút'),
                tv(1, 't1_v1b', 'Từ Vựng A1 Công Sở · Phần 2: Nghề Nghiệp & Địa Điểm (50 từ)', 'Ghi nhớ nhanh tên nghề nghiệp và vị trí trong thành phố (~12 phút).', ['A1 · Jobs & Occupations', 'A1 · City Places & Directions'], false, '12 phút'),
                tv(1, 't1_v2', 'Từ Vựng A1 · Phần 3: Gia Đình & Trường Lớp (50 từ)', 'Nắm mặt chữ nhóm từ con người và lớp học căn bản A1 (~12 phút).', ['A1 · Family, Friends & People', 'A1 · School & Classroom Basics'], false, '12 phút'),
                tv(1, 't1_v2b', 'Từ Vựng A1 · Phần 4: Động Từ Hành Động Gốc (25 từ)', 'Thuộc 25 động từ sinh hoạt tần suất cao nhất A1 (~10 phút).', ['A1 · Essential Action Verbs'], false, '10 phút'),
                tg(1, 't1_g1', 'nouns-and-noun-phrases', 'Danh từ', 'Ngữ pháp 1: Danh từ & Cụm danh từ', 'Nhận diện hậu tố & vị trí danh từ (≥ 80%).'),
                tg(1, 't1_g1b', 'possessive-nouns', 'Sở hữu cách (\'s)', 'Ngữ pháp 2: Sở hữu cách (\'s / s\' / of)', 'Phân biệt sở hữu cách với người/vật, danh từ ghép & sở hữu kép (≥ 80%).'),
                tg(1, 't1_g2', 'pronouns-reflexive-possessive', 'Đại từ', 'Ngữ pháp 3: Đại từ Nhân xưng & Sở hữu', 'Phân biệt chủ ngữ, tân ngữ và sở hữu (≥ 80%).'),
                tg(1, 't1_g3', 'articles-and-quantifiers', 'Mạo từ', 'Ngữ pháp 4: Mạo từ A / An / The & Lượng từ', 'Dùng chuẩn mạo từ và số lượng căn bản (≥ 80%).'),
                tg(1, 't1_g4', 'present-tenses', 'Thì Hiện tại', 'Ngữ pháp 5: Thì Hiện tại đơn & Tiếp diễn', 'Chia đúng V-s/es và V-ing theo chủ ngữ (≥ 80%).'),
                tg(1, 't1_g5', 'spelling-pronunciation-endings', 'Đuôi -s/-ed/-ing', 'Ngữ pháp 6: Quy tắc thêm đuôi -s/-es/-ed/-ing & Phát âm', 'Chốt chuẩn chính tả nhân đôi phụ âm, y→ies và cách đọc /s/–/ed/ (≥ 80%).'),

                tl(2, 't1_l1', 1, 10, 'Part 1: Tranh Tả Người Đơn Giản', 'Nghe động từ hành động tay/chân trong tranh người thật.', { duration: '12 phút' }),
                tl(2, 't1_l2', 1, 10, 'Part 1: Tranh Tả Vật & Bối Cảnh', 'Phân biệt cấu trúc bị động be V3/ed trong tranh không người.', { duration: '12 phút' }),
                tl(2, 't1_l3', 2, 10, 'Part 2: Câu Hỏi Wh- (Who/Where/When)', 'Bắt chính xác từ để hỏi 0.5 giây đầu.', { duration: '12 phút' }),
                td(2, 't1_d1', 1, 2, 20, 'Chép Chính Tả ETS Test 1–2 · Đợt 1 (20 câu)', 'Chép sáng từng câu ngắn khắc phục rớt âm cuối.'),
                td(2, 't1_d2', 1, 2, 30, 'Chép Chính Tả ETS Test 1–2 · Đợt 2 (+10 → 30 câu)', 'Nâng dần lên mốc 30 câu ngắn nghe tách âm rõ chữ.'),
                td(2, 't1_d3', 1, 2, 40, 'Chép Chính Tả ETS Test 1–2 · Đợt 3 (+10 → 40 câu)', 'Hoàn tất trọn 40 câu chép nền từ Test 1–2.'),
                tt(2, 't1_t1', ['trap-p1-being', 'trap-p1-wearing'], 'Phá 2 Bẫy Part 1: Being/Been & Wearing', 'Không nhầm đang được tác động với trạng thái tĩnh (≥ 70%).'),

                tl(3, 't1_l4', 1, 6, 'Part 1: ETS 2026 Test 1 Thực Chiến (6 câu)', 'Giải trọn 6 tranh chuẩn đề ETS 2026 Test 1.', { etsTestNum: 1, etsOffset: 0 }),
                tl(3, 't1_l5', 2, 12, 'Part 2: ETS 2026 Test 1 · Nửa đầu (12 câu)', 'Làm quen nhịp hỏi đáp đề thật ETS Test 1.', { etsTestNum: 1, etsOffset: 0 }),
                tr(3, 't1_r1', 5, 10, 'Part 5: Nhận Diện Từ Loại Căn Bản (10 câu)', 'Xác định chỗ trống Danh/Động/Tính/Trạng.', { topic: 'word_form' }),
                tr(3, 't1_r2', 5, 10, 'Part 5: Chia Thì Cơ Bản (10 câu)', 'Áp dụng dấu hiệu thời gian chọn đúng thì.', { topic: 'tenses_voice' }),
                tr(3, 't1_r3', 6, 2, 'Part 6: Thông Báo Nội Bộ Ngắn (2 đoạn)', 'Đọc hiểu mạch thông báo & thư nhắn công sở.', { topic: 'notice_memo' }),
                tr(3, 't1_r4', 7, 3, 'Part 7: Đọc Hiểu Đời Sống A1 · Đợt 1 (3 bài)', 'Quét tìm giờ giấc, tên riêng và mục đích văn bản.', { topic: 'cefr_a1' }),

                tv(4, 't1_v3_rec', 'Kiểm Tra Recall Từ Vựng A1 · Bộ 1 (≥ 80%)', 'Phải vượt tab Quiz hoặc Gõ chính tả ≥ 80% 4 bộ A1 đầu.', ['Daily Routines & Home (A1)', 'A1 · Numbers, Time & Calendar', 'A1 · Jobs & Occupations', 'A1 · City Places & Directions'], true),
                tv(4, 't1_v4_rec', 'Kiểm Tra Recall Từ Vựng · Bộ 2 (≥ 80%)', 'Kiểm tra nhớ mặt chữ 3 bộ A1 còn lại.', ['A1 · Family, Friends & People', 'A1 · School & Classroom Basics', 'A1 · Essential Action Verbs'], true),
                tl(4, 't1_l6', 2, 10, 'Part 2: Câu Hỏi Yes/No Trực Tiếp', 'Loại ngay phương án lặp âm hoặc sai chủ ngữ.', { duration: '12 phút' }),
                tr(4, 't1_r5', 5, 15, 'Part 5: Cụm Từ Công Sở Nền (15 câu)', 'Luyện chọn collocation câu đơn Part 5.', { topic: 'collocations' }),
                tsrs(4, 't1_srs', 'Dọn Sạch Nợ SRS Chặng 1', 'Ôn lại toàn bộ câu từng sai về 0 trước khi mở Chặng 2.'),
                tr(4, 't1_r6', 7, 3, 'Part 7: Đọc Hiểu Đời Sống A1 · Đợt 2 (3 bài)', 'Củng cố kỹ năng đối chiếu dẫn chứng đoạn đơn.', { topic: 'cefr_a1' })
            ]
        },
        {
            stageId: 2,
            bandMin: 250,
            bandMax: 350,
            subtitle: 'Band 250 – 350 · Nối âm, Yes/No–Or & Từ loại Part 5',
            description: 'Mở rộng 195 từ dịch vụ/văn phòng, 8 ngữ pháp A2, nối âm Part 1–2, chép 60 câu Test 3–5 và phá 3 bẫy đầu.',
            modules: [
                'Học phần 1 · 195 Từ vựng Dịch vụ & 8 Ngữ pháp A2',
                'Học phần 2 · Nghe nối âm, Chép Test 3–5 & 3 Bẫy cốt lõi',
                'Học phần 3 · Luyện sâu Part 3–4–5–6 & Đọc hiểu A2',
                'Học phần 4 · Recall Từ vựng, ETS Test 1 & Dọn 0 nợ SRS'
            ],
            nodes: [
                tv(1, 't2_v1', 'Từ Vựng A2 · Phần 1: Gọi Điện & Lịch Họp (50 từ)', 'Chinh phục 2 bộ từ khóa nhắn tin, gọi điện và lịch họp chuẩn A2 (~12 phút).', ['A2 · Phone Calls & Messaging', 'A2 · Workplace Meetings & Schedules'], false, '12 phút'),
                tv(1, 't2_v1b', 'Từ Vựng A2 · Phần 2: App & Khiếu Nại Hoàn Tiền (50 từ)', 'Nắm chắc từ vựng ứng dụng trực tuyến và xử lý hoàn đơn A2 (~12 phút).', ['A2 · Internet, Apps & Online Safety', 'A2 · Complaints, Returns & Refunds'], false, '12 phút'),
                tv(1, 't2_v2', 'Từ Vựng A2 · Phần 3: Thanh Toán & Bưu Điện (50 từ)', 'Ghi nhớ từ khóa ngân hàng, thanh toán và gửi hàng hóa A2 (~12 phút).', ['A2 · Banking, Cash & Payments', 'A2 · Post Office & Delivery'], false, '12 phút'),
                tv(1, 't2_v2b', 'Từ Vựng A2 · Phần 4: Từ Nối & Phrasal Verbs (50 từ)', 'Thuộc trọn bộ từ nối thời gian và cụm động từ thiết yếu A2 (~12 phút).', ['A2 · Connectors, Time & Frequency', 'A2 · Everyday Phrasal & Action Verbs'], false, '12 phút'),
                tg(1, 't2_g1', 'past-tenses', 'Thì Quá khứ', 'Ngữ pháp 1: Thì Quá khứ đơn & Tiếp diễn', 'Nhận diện mốc thời gian quá khứ trong Part 5 (≥ 80%).'),
                tg(1, 't2_g2', 'future-tenses', 'Thì Tương lai', 'Ngữ pháp 2: Thì Tương lai & Kế hoạch', 'Dùng đúng will / be going to / thì tương lai (≥ 80%).'),
                tg(1, 't2_g3', 'adjectives-ing-ed', 'Tính từ V-ing/ed', 'Ngữ pháp 3: Tính từ V-ing & V-ed', 'Phân biệt tính từ chỉ bản chất vs cảm xúc (≥ 80%).'),
                tg(1, 't2_g4', 'adverbs-and-positions', 'Trạng từ', 'Ngữ pháp 4: Trạng từ & Vị trí trong câu', 'Đặt đúng trạng từ bổ nghĩa cho động/tính từ (≥ 80%).'),
                tg(1, 't2_g4b', 'word-formations-and-forms', 'Word Forms', 'Ngữ pháp 5: Cấu tạo từ & Word Forms (Part 5)', 'Ghép đúng hậu tố Danh/Động/Tính/Trạng và tiền tố phủ định (≥ 80%).'),
                tg(1, 't2_g5', 'prepositions-time-place', 'Giới từ in/on/at', 'Ngữ pháp 6: Giới từ Thời gian & Nơi chốn', 'Phân biệt in / on / at / by / until (≥ 80%).'),
                tg(1, 't2_g6', 'sentence-types-exclamations', 'Loại câu & Cảm thán', 'Ngữ pháp 7: Các loại Câu, Mệnh lệnh, Cảm thán & Trật tự từ', 'Nắm trật tự S-V-O, câu mệnh lệnh công sở & What/How (≥ 80%).'),
                tg(1, 't2_g7', 'verb-types-and-transitivity', 'Nội/Ngoại động từ', 'Ngữ pháp 8: Phân loại Động từ & Nội/Ngoại động từ', 'Phân biệt động từ có/không tân ngữ làm nền cho To-V & Bị động (≥ 80%).'),

                tl(2, 't2_l1', 1, 10, 'Part 1: Tranh Tương Tác Người & Vật', 'Nghe rõ giới từ chỉ vị trí đồ vật xung quanh người.', { duration: '12 phút' }),
                tl(2, 't2_l2', 2, 10, 'Part 2: Câu Hỏi Lựa Chọn "Or" & Đề Nghị', 'Tránh trả lời Yes/No cho câu hỏi lựa chọn A or B.', { duration: '12 phút' }),
                tl(2, 't2_l3', 2, 13, 'Part 2: ETS 2026 Test 1 · Nửa sau (13 câu)', 'Hoàn tất trọn vẹn 25/25 câu Part 2 của ETS Test 1.', { etsTestNum: 1, etsOffset: 12 }),
                td(2, 't2_d1', 3, 5, 30, 'Chép Chính Tả ETS Test 3–5 · Đợt 1 (30 câu)', 'Luyện bắt âm nối phụ âm – nguyên âm tốc độ tự nhiên.'),
                td(2, 't2_d2', 3, 5, 45, 'Chép Chính Tả ETS Test 3–5 · Đợt 2 (+15 → 45 câu)', 'Củng cố phản xạ nối âm ở nhịp 45 câu.'),
                td(2, 't2_d3', 3, 5, 60, 'Chép Chính Tả ETS Test 3–5 · Đợt 3 (+15 → 60 câu)', 'Đạt mốc 60 câu chép chuẩn xác trong cụm Test 3–5.'),
                tt(2, 't2_t1', ['trap-p1-sound', 'trap-p2-yes-no-wh', 'trap-p5-special-noun'], 'Phá 3 Bẫy: Đồng Âm, Yes/No cho Wh- & Danh Từ -ive/-al', 'Vượt ≥ 70% cả 3 chuyên đề bẫy hay rớt điểm nhất Band 300.'),

                tl(3, 't2_l4', 3, 5, 'Part 3: Hội Thoại Công Sở Cơ Bản (5 cụm)', 'Xác định người nói đang làm nghề gì và ở đâu.', { duration: '15 phút' }),
                tl(3, 't2_l5', 4, 3, 'Part 4: Thông Báo & Tin Nhắn Ngắn (3 cụm)', 'Bắt chủ đề chính và hành động yêu cầu người nghe.', { duration: '15 phút' }),
                tr(3, 't2_r1', 5, 15, 'Part 5: Giới Từ & Liên Từ Nền (15 câu)', 'Phân biệt giới từ + cụm danh từ với liên từ + mệnh đề.', { topic: 'prep_conj' }),
                tr(3, 't2_r2', 5, 15, 'Part 5: ETS 2026 Test 1 · Nửa đầu (15 câu)', 'Làm 15 câu đầu Part 5 chuẩn đề ETS 2026 Test 1.', { etsTestNum: 1, etsOffset: 0 }),
                tr(3, 't2_r3', 6, 3, 'Part 6: Email & Thư Thương Mại (3 đoạn)', 'Đọc mượt cấu trúc mở đầu/kết thúc email công việc.', { topic: 'email_letter' }),
                tr(3, 't2_r4', 7, 4, 'Part 7: Đọc Hiểu Giao Tiếp A2 (4 bài)', 'Tìm nhanh thông tin dịch vụ, hoàn tiền và lịch hẹn.', { topic: 'cefr_a2' }),

                tv(4, 't2_v3_rec', 'Kiểm Tra Recall Từ Vựng A2 Chặng 2 (≥ 80%)', 'Khẳng định nhớ chủ động 5 bộ từ khóa giao dịch & giao tiếp A2.', ['A2 · Phone Calls & Messaging', 'A2 · Workplace Meetings & Schedules', 'A2 · Banking, Cash & Payments', 'A2 · Post Office & Delivery', 'A2 · Complaints, Returns & Refunds'], true),
                tr(4, 't2_r5', 6, 8, 'Part 6: ETS 2026 Test 1 · 2 Đoạn Đầu (8 câu)', 'Thực hành điền từ và câu vào văn cảnh đề thật ETS.', { etsTestNum: 1, etsOffset: 0 }),
                tl(4, 't2_l6', 2, 15, 'Part 2: Phản Xạ Tổng Hợp 4 Dạng Câu Hỏi (15 câu)', 'Kiểm tra tốc độ xử lý trước câu hỏi dài.', { duration: '15 phút' }),
                tr(4, 't2_r6', 5, 15, 'Part 5: Từ Vựng Ngữ Cảnh Nền (15 câu)', 'Luyện chọn đúng nghĩa danh/động/tính từ sát ngữ cảnh.', { topic: 'vocabulary' }),
                tsrs(4, 't2_srs', 'Dọn Sạch Nợ SRS Chặng 2', 'Đảm bảo 0 câu sai tồn đọng trước khi sang Chặng 3.')
            ]
        },
        {
            stageId: 3,
            bandMin: 350,
            bandMax: 450,
            subtitle: 'Band 350 – 450 · Bẫy Being/Been, Chia Thì–Bị Động & ETS Test #1',
            description: 'Nạp 235 từ dịch vụ/vận chuyển, 6 ngữ pháp động từ–so sánh, chép 60 câu Test 6–8 và hoàn tất Full Test ETS #1.',
            modules: [
                'Học phần 1 · 235 Từ vựng Dịch vụ–Du lịch & 6 Ngữ pháp Động từ',
                'Học phần 2 · Thoát bẫy Bị động/Chủ ngữ & Chép Test 6–8',
                'Học phần 3 · Thực chiến ETS Test 1 (Part 3–4–5–6–7 Đơn)',
                'Học phần 4 · Recall Từ vựng, Dọn SRS & ETS Full Test #1'
            ],
            nodes: [
                tv(1, 't3_v1', 'Từ Vựng Quy Trình Văn Phòng, Thư Tín & Dịch Vụ (150 từ)', 'Làm chủ thủ tục văn phòng, công nghệ, thư tín, chăm sóc khách hàng và đặt mua vật tư.', ['Office Procedures', 'Office Technology', 'Correspondence', 'Customer Service', 'Warranties', 'Shopping & Ordering Supplies']),
                tv(1, 't3_v2', 'Từ Vựng Di Chuyển, Lưu Trú, Ẩm Thực & Email Công Sở (175 từ)', 'Mở rộng vốn từ tàu xe, sân bay, khách sạn, nhà hàng và email lịch sự Band 350–450.', ['Trains & Public Transit', 'Airlines & Airports', 'Hotels & Accommodations', 'Car Rentals', 'Eating Out & Restaurants', 'B1 · Retail, Promotions & Store Displays', 'B1 · Workplace Emails & Polite Requests']),
                tg(1, 't3_g1', 'perfect-tenses', 'Thì Hoàn thành', 'Ngữ pháp 1: Thì Hiện tại & Quá khứ Hoàn thành', 'Phân biệt for/since và hành động xảy ra trước một mốc (≥ 80%).'),
                tg(1, 't3_g1b', 'past-perfect-tenses', 'QK Hoàn thành', 'Ngữ pháp 2: Quá khứ Hoàn thành & QK Hoàn thành Tiếp diễn', 'Nắm chính xác thứ tự hai hành động quá khứ & had been V-ing (≥ 80%).'),
                tg(1, 't3_g2', 'passive-voice', 'Câu Bị động', 'Ngữ pháp 3: Câu Bị động & Tác nhân', 'Nhận diện cấu trúc be + V3/ed không có tân ngữ sau (≥ 80%).'),
                tg(1, 't3_g3', 'modal-verbs', 'Động từ khuyết thiếu', 'Ngữ pháp 4: Modal Verbs & Dự đoán', 'Phân biệt must/should/may + V-bare (≥ 80%).'),
                tg(1, 't3_g4', 'to-infinitive-and-bare-v', 'To-V & V-bare', 'Ngữ pháp 5: To-Infinitive & Nguyên mẫu', 'Nắm cụm động từ đi với to-V chỉ mục đích (≥ 80%).'),
                tg(1, 't3_g5', 'comparisons-equal-higher-superlative', 'Câu So sánh', 'Ngữ pháp 6: So sánh Bằng, Hơn & Nhất', 'Bắt dấu hiệu than / as...as / the + -est/most (≥ 80%).'),

                tl(2, 't3_l1', 1, 6, 'Part 1: ETS 2026 Test 2 (6 câu)', 'Giải trọn 6 tranh đề thật ETS 2026 Test 2.', { etsTestNum: 2, etsOffset: 0 }),
                tl(2, 't3_l2', 2, 15, 'Part 2: ETS 2026 Test 2 · Nửa đầu (15 câu)', 'Nâng độ chuẩn câu hỏi phủ định và đuôi.', { etsTestNum: 2, etsOffset: 0 }),
                td(2, 't3_d1', 6, 8, 30, 'Chép Chính Tả ETS Test 6–8 · Đợt 1 (30 câu)', 'Luyện nghe hội thoại có thông tin số liệu và ngày tháng.'),
                td(2, 't3_d2', 6, 8, 60, 'Chép Chính Tả ETS Test 6–8 · Đợt 2 (60 câu)', 'Hoàn thành trọn 60 câu chép cụm Test 6–8.'),
                tt(2, 't3_t1', ['trap-p1-subject', 'trap-p1-preposition', 'trap-p2-same-sound'], 'Phá 3 Bẫy: Sai Chủ Ngữ, Giới Từ & Lặp Âm', 'Loại bỏ hoàn toàn lỗi nghe nhầm từ giống nhau (≥ 70%).'),

                tl(3, 't3_l3', 3, 6, 'Part 3: ETS 2026 Test 1 · Nửa đầu (6 cụm / 18 câu)', 'Đọc lướt câu hỏi trước khi băng chạy.', { etsTestNum: 1, etsOffset: 0, duration: '18 phút' }),
                tl(3, 't3_l4', 4, 5, 'Part 4: ETS 2026 Test 1 · Nửa đầu (5 cụm / 15 câu)', 'Nắm ý chính tin nhắn và phát thanh ngắn.', { etsTestNum: 1, etsOffset: 0, duration: '18 phút' }),
                tr(3, 't3_r1', 5, 15, 'Part 5: ETS 2026 Test 1 · Nửa sau (15 câu)', 'Hoàn tất trọn 30/30 câu Part 5 ETS Test 1.', { etsTestNum: 1, etsOffset: 15 }),
                tr(3, 't3_r2', 6, 8, 'Part 6: ETS 2026 Test 1 · 2 Đoạn Sau (8 câu)', 'Hoàn tất trọn 16/16 câu Part 6 ETS Test 1.', { etsTestNum: 1, etsOffset: 8 }),
                tr(3, 't3_r3', 7, 5, 'Part 7: Đọc Hiểu Đoạn Đơn Độc Lập (5 bài)', 'Rèn tốc độ Scanning hóa đơn, quảng cáo, thư mời.', { topic: 'single_passage', duration: '20 phút' }),
                tr(3, 't3_r4', 7, 29, 'Part 7: ETS 2026 Test 1 · Đoạn Đơn (29 câu)', 'Chinh phục toàn bộ Single Passages ETS Test 1.', { etsTestNum: 1, etsOffset: 0, duration: '30 phút' }),
                tr(3, 't3_r5', 6, 3, 'Part 6: Quảng Cáo & Bài Báo Ngắn (3 đoạn)', 'Nhận diện thì và liên từ chuyển đoạn tự nhiên.', { topic: 'ads_articles' }),

                tv(4, 't3_v3_rec', 'Kiểm Tra Recall Từ Vựng Văn Phòng & Dịch Vụ Chặng 3 (≥ 80%)', 'Recall trọn 6 bộ trọng tâm văn phòng, thư tín & dịch vụ khách hàng.', ['Office Procedures', 'Office Technology', 'Correspondence', 'Customer Service', 'Airlines & Airports', 'B1 · Workplace Emails & Polite Requests'], true),
                tr(4, 't3_r6', 5, 15, 'Part 5: Tổng Ôn Thì & Bị Động (15 câu)', 'Chuẩn hóa tốc độ chọn đúng động từ dưới 20s/câu.', { topic: 'tenses_voice' }),
                tl(4, 't3_l5', 3, 3, 'Part 3: Hội Thoại Mua Sắm & Đặt Hàng (3 cụm)', 'Phân biệt thông tin giá cũ vs giá ưu đãi.', { duration: '12 phút' }),
                tsrs(4, 't3_srs', 'Dọn Sạch Nợ SRS Chặng 3', 'Xóa sạch câu từng sai trước kỳ thi Full Test đầu tiên.'),
                tmock(4, 't3_mock1', 1, 350, 'ETS 2026 Full Test #1 (Làm quen 200 câu · ≥ 350đ)', 'Trải nghiệm áp lực 120 phút liên tục & chốt Band 350–450.')
            ]
        },
        {
            stageId: 4,
            bandMin: 450,
            bandMax: 550,
            subtitle: 'Band 450 – 550 · Câu Gián Tiếp, Mạch Part 6 & ETS Test #2',
            description: 'Nạp 222 từ nhân sự–vận hành, 9 ngữ pháp B1, chép 80 câu Test 9–12, phá 4 bẫy suy luận và chốt ETS Full Test #2.',
            modules: [
                'Học phần 1 · 222 Từ vựng Nhân sự–Vận hành & 9 Ngữ pháp B1',
                'Học phần 2 · Câu Gián tiếp Part 2, Chép Test 9–12 & 4 Bẫy ETS',
                'Học phần 3 · ETS Test 2 Trọn Phần (Part 3–7 Email & Điền câu)',
                'Học phần 4 · Recall Nhân sự, Dọn SRS & ETS Full Test #2 (≥ 450–550đ)'
            ],
            nodes: [
                tv(1, 't4_v1', 'Từ Vựng Tuyển Dụng, Phỏng Vấn & Lương Thưởng (150 từ)', 'Chinh phục từ khóa hồ sơ, đào tạo và chính sách công ty.', ['Job Advertising & Recruiting', 'Applying & Interviewing', 'Hiring & Training', 'Salaries & Benefits', 'Promotions & Awards', 'Company Regulations']),
                tv(1, 't4_v2', 'Từ Vựng Vận Hành, Phrasal Verbs & Collocations (175 từ)', 'Làm chủ làm việc nhóm, an toàn lao động, làm việc từ xa & make/do/take.', ['Workplace Safety', 'Team Collaboration', 'B1 · Career Growth, Skills & Networking', 'B1 · Workplace Productivity & Remote Tools', 'B1 · Technology, Gadgets & Digital Habits', 'Core Phrasal Verbs I (B1)', 'B1 · Collocations: Make, Do & Take']),
                tg(1, 't4_g1', 'gerunds-v-ing', 'Danh động từ', 'Ngữ pháp 1: Danh động từ (V-ing) & Giới từ', 'Phân biệt V-ing làm chủ ngữ/tân ngữ và cụm giới từ + V-ing (≥ 80%).'),
                tg(1, 't4_g1b', 'future-perfect-continuous-tenses', 'TL Tiếp diễn & HT', 'Ngữ pháp 2: Tương lai Tiếp diễn, TL Hoàn thành & TL HTTD', 'Xử lý mốc by the time / at this time tomorrow với will have V3 (≥ 80%).'),
                tg(1, 't4_g2', 'subject-verb-agreement', 'Hòa hợp S–V', 'Ngữ pháp 3: Hòa hợp Chủ ngữ – Động từ', 'Xử lý chủ ngữ ghép, mỗi/mọi, phân số và cụm giới từ chen giữa (≥ 80%).'),
                tg(1, 't4_g2b', 'expressions-of-quantity', 'Số lượng (Ch.8)', 'Ngữ pháp 4: Sự diễn tả về Số lượng (Some/Any, Few/Little, Each/Every)', 'Chốt bẫy a number of vs the number of, a great deal of & neither/none (≥ 80%).'),
                tg(1, 't4_g3', 'sequence-of-tenses', 'Phối hợp Thì', 'Ngữ pháp 5: Sự Phối Hợp Thì (Sequence)', 'Chia chuẩn mệnh đề thời gian before/after/by the time (≥ 80%).'),
                tg(1, 't4_g3b', 'prepositions-after-words', 'Giới từ sau Adj/N/V', 'Ngữ pháp 6: Giới từ theo sau Tính từ, Danh từ & Động từ', 'Làm chủ collocation giới từ: comply with, proficient in, solution to (≥ 80%).'),
                tg(1, 't4_g4', 'coordinating-correlative-conjunctions', 'Liên từ Kết hợp', 'Ngữ pháp 7: Liên từ Kết hợp & Tương quan', 'Bắt cặp chuẩn both...and, either...or, not only...but also (≥ 80%).'),
                tg(1, 't4_g5', 'subordinating-conjunctions', 'Liên từ Phụ thuộc', 'Ngữ pháp 8: Liên từ Phụ thuộc Chỉ Lý Do & Nhượng Bộ', 'Phân biệt although/despite, because/because of (≥ 80%).'),
                tg(1, 't4_g6', 'tag-questions', 'Câu hỏi đuôi', 'Ngữ pháp 9: Câu hỏi đuôi & 14 Ngoại lệ (Tag Questions)', 'Nắm chắc đuôi I am → aren\'t I, Let\'s → shall we & phủ định ẩn (≥ 80%).'),

                tl(2, 't4_l1', 2, 10, 'Part 2: ETS 2026 Test 2 · Nửa sau (10 câu)', 'Xử lý dứt điểm câu trả lời gián tiếp "I haven\'t checked yet".', { etsTestNum: 2, etsOffset: 15 }),
                tl(2, 't4_l2', 3, 5, 'Part 3: Hội Thoại Nhân Sự & Dự Án (5 cụm)', 'Nắm chuỗi yêu cầu hành động tiếp theo của nhân viên.', { duration: '15 phút' }),
                td(2, 't4_d1', 9, 12, 40, 'Chép Chính Tả ETS Test 9–12 · Đợt 1 (40 câu)', 'Luyện chép nhanh cụm danh từ dài & giọng Anh–Úc.'),
                td(2, 't4_d2', 9, 12, 80, 'Chép Chính Tả ETS Test 9–12 · Đợt 2 (80 câu)', 'Hoàn tất trọn 80 câu chép ở cụm Test 9–12.'),
                tt(2, 't4_t1', ['trap-p2-indirect', 'trap-p2-or-choice', 'trap-p3-distractor', 'trap-p5-conj-prep'], 'Phá 4 Bẫy: Gián Tiếp, Or, Đổi Ý & Liên/Giới Từ', 'Đạt ≥ 70% cả 4 bẫy phân hóa mốc 500.'),

                tl(3, 't4_l3', 3, 7, 'Part 3: ETS 2026 Test 2 · Hội thoại Nửa đầu (7 cụm)', 'Bắt thông tin gây nhiễu "Actually, wait...".', { etsTestNum: 2, etsOffset: 0, duration: '20 phút' }),
                tl(3, 't4_l4', 4, 5, 'Part 4: ETS 2026 Test 2 · Độc thoại Nửa đầu (5 cụm)', 'Theo dõi mạch hướng dẫn tour và bản tin nội bộ.', { etsTestNum: 2, etsOffset: 0, duration: '18 phút' }),
                tr(3, 't4_r1', 6, 3, 'Part 6: Điền Cả Câu Vào Mạch Đoạn (3 đoạn)', 'Đọc câu trước–sau chỗ trống tìm từ nối đại từ.', { topic: 'sentence_insertion' }),
                tr(3, 't4_r2', 5, 30, 'Part 5: ETS 2026 Test 2 · Trọn 30 Câu', 'Giải đủ 30 câu Part 5 ETS Test 2.', { etsTestNum: 2, etsOffset: 0, duration: '20 phút' }),
                tr(3, 't4_r3', 6, 16, 'Part 6: ETS 2026 Test 2 · Trọn 16 Câu', 'Giải trọn 4 bài Part 6 ETS Test 2.', { etsTestNum: 2, etsOffset: 0, duration: '15 phút' }),
                tr(3, 't4_r4', 7, 5, 'Part 7: Đọc Hiểu Xã Hội & Giáo Dục B1 (5 bài)', 'Rèn đọc bài dài có 4–5 câu hỏi suy ý.', { topic: 'cefr_b1', duration: '22 phút' }),
                tr(3, 't4_r5', 7, 29, 'Part 7: ETS 2026 Test 2 · Đoạn Đơn & Email (29 câu)', 'Đọc 29 câu đầu Part 7 ETS Test 2.', { etsTestNum: 2, etsOffset: 0, duration: '30 phút' }),

                tv(4, 't4_v3_rec', 'Kiểm Tra Recall Từ Vựng Nhân Sự (≥ 80%)', 'Nhớ chủ động 5 bộ tuyển dụng & vận hành.', ['Job Advertising & Recruiting', 'Hiring & Training', 'Salaries & Benefits', 'B1 · Career Growth, Skills & Networking', 'B1 · Workplace Productivity & Remote Tools'], true),
                tl(4, 't4_l5', 4, 4, 'Part 4: Quảng Cáo, Tour & Bản Tin (4 cụm)', 'Lọc thông tin ưu đãi & đối tượng người nghe.', { duration: '15 phút' }),
                tr(4, 't4_r6', 5, 15, 'Part 5: Tổng Lực Liên Từ & Giới Từ (15 câu)', 'Quét sạch dạng câu hỏi 550 điểm Part 5.', { topic: 'prep_conj' }),
                tsrs(4, 't4_srs', 'Dọn Sạch Nợ SRS Chặng 4', 'Chữa sạch câu sai trước khi làm Full Test #2.'),
                tmock(4, 't4_mock2', 2, 450, 'ETS 2026 Full Test #2 (Mục tiêu ≥ 450–550đ)', 'Thi thật ETS Test #2 kiểm chứng mốc 500+ điểm.')
            ]
        },
        {
            stageId: 5,
            bandMin: 550,
            bandMax: 625,
            subtitle: 'Band 550 – 625 · Mốc Ra Trường: Paraphrase & Double Passage',
            description: 'Tích lũy 222 từ chuỗi cung ứng–quản trị B1–B2, 6 ngữ pháp mệnh đề, chép 60 câu Test 13–15, luyện Đoạn Đôi & vượt ETS Full Test #3.',
            modules: [
                'Học phần 1 · 222 Từ vựng Vận hành B1–B2 & 6 Ngữ pháp Mệnh đề',
                'Học phần 2 · Bắt Paraphrase Part 3–4, Chép Test 13–15 & 4 Bẫy Mốc 600',
                'Học phần 3 · Đọc Hiểu Đoạn Đôi (Double Passage) & ETS Test 3',
                'Học phần 4 · Recall B1–B2, Dọn SRS & Chốt Mốc Ra Trường ETS #3'
            ],
            nodes: [
                tv(1, 't5_v1', 'Từ Vựng Kế Hoạch, Hội Nghị & Giao Nhận (150 từ)', 'Chinh phục nhóm từ vận chuyển, kho bãi, kiểm soát chất lượng.', ['Business Planning', 'Conferences', 'Shipping & Receiving', 'Warehouse Operations', 'Product Development', 'Quality Control']),
                tv(1, 't5_v2', 'Từ Vựng Quản Trị Dự Án & Collocations B1–B2 (150 từ)', 'Xây vốn từ chuỗi cung ứng, rủi ro, dữ liệu khách hàng & từ nối.', ['B1 · Grammar & Writing Connectors (B1)', 'B1 · Phrasal Verbs & Prepositional Pairs II', 'B2 · Project Management & Risk Control', 'B2 · Supply Chain & Global Trade', 'B2 · Customer Experience & Data Metrics', 'B2 · Verb-Noun Business Collocations']),
                tg(1, 't5_g1', 'relative-clauses', 'Mệnh đề quan hệ', 'Ngữ pháp 1: Mệnh đề Quan hệ (Who/Which/Whose/Where)', 'Chọn chính xác đại từ & trạng từ quan hệ trong Part 5 (≥ 80%).'),
                tg(1, 't5_g2', 'linking-verbs', 'Động từ nối', 'Ngữ pháp 2: Động từ Nối (Linking Verbs)', 'Nhận diện remain/become/seem/appear + Tính từ (≥ 80%).'),
                tg(1, 't5_g3', 'noun-clauses', 'Mệnh đề danh từ', 'Ngữ pháp 3: Mệnh đề Danh từ (That/Whether/Wh-)', 'Phân biệt what và that làm chủ ngữ/tân ngữ (≥ 80%).'),
                tg(1, 't5_g4', 'adverbial-clauses', 'Mệnh đề trạng ngữ', 'Ngữ pháp 4: Mệnh đề Trạng ngữ Thời gian & Điều kiện', 'Nắm quy tắc chia thì hiện tại thay tương lai sau when/if (≥ 80%).'),
                tg(1, 't5_g5', 'clauses-purpose-reason-result', 'Mục đích–Kết quả–Lý do', 'Ngữ pháp 5: Mục đích, Kết quả & Nguyên nhân (So/Such, Too/Enough, Due to)', 'Phân biệt so...that vs such...that, too/enough & because of/due to (≥ 80%).'),
                tg(1, 't5_g6', 'phrasal-verbs', 'Cụm động từ', 'Ngữ pháp 6: Cụm Động từ Thiết yếu (Phrasal Verbs)', 'Phân biệt carry out, put off, call off, look forward to + V-ing (≥ 80%).'),

                tl(2, 't5_l1', 2, 15, 'Part 2: ETS 2026 Test 3 · Câu Gián Tiếp & Phủ Định (15 câu)', 'Giữ tập trung cao trước câu hỏi tag & negative.', { etsTestNum: 3, etsOffset: 0 }),
                tl(2, 't5_l2', 3, 7, 'Part 3: ETS 2026 Test 1 · Nửa sau Paraphrase (7 cụm)', 'Hoàn tất trọn 13/13 cụm Part 3 của ETS Test 1.', { etsTestNum: 1, etsOffset: 6, duration: '20 phút' }),
                td(2, 't5_d1', 13, 15, 30, 'Chép Chính Tả ETS Test 13–15 · Đợt 1 (30 câu)', 'Nghe bắt trọn ý định hành động trong hội thoại 2–3 người.'),
                td(2, 't5_d2', 13, 15, 60, 'Chép Chính Tả ETS Test 13–15 · Đợt 2 (60 câu)', 'Hoàn thành 60 câu chép nâng phản xạ Paraphrase.'),
                tt(2, 't5_t1', ['trap-p2-negative-tag', 'trap-p3-paraphrase', 'trap-p4-voicemail', 'trap-p6-transition'], 'Phá 4 Bẫy Mốc 600: Tag, Paraphrase, Voicemail & Transition', 'Vượt ≥ 70% cả 4 bẫy trọng yếu mốc chuẩn đầu ra.'),

                tl(3, 't5_l3', 3, 7, 'Part 3: ETS 2026 Test 3 · Hội Thoại 3 Người & Biểu Đồ (7 cụm)', 'Kết hợp nhìn nhanh biểu đồ trong lúc nghe.', { etsTestNum: 3, etsOffset: 0, duration: '20 phút' }),
                tl(3, 't5_l4', 4, 5, 'Part 4: ETS 2026 Test 3 · Độc Thoại Ngụ Ý (5 cụm)', 'Luyện trả lời câu "Why does the speaker say...?".', { etsTestNum: 3, etsOffset: 0, duration: '18 phút' }),
                tr(3, 't5_r1', 5, 30, 'Part 5: ETS 2026 Test 3 · Trọn 30 Câu', 'Hoàn thành trọn bộ Part 5 ETS Test 3 với đồng hồ áp lực.', { etsTestNum: 3, etsOffset: 0, duration: '18 phút' }),
                tr(3, 't5_r2', 6, 16, 'Part 6: ETS 2026 Test 3 · Trọn 16 Câu', 'Xử lý nhanh câu chèn đoạn văn & thì toàn bài.', { etsTestNum: 3, etsOffset: 0, duration: '14 phút' }),
                tr(3, 't5_r3', 7, 5, 'Part 7: Đọc Hiểu Đoạn Đôi Độc Lập (5 bộ)', 'Đối chiếu chéo thông tin giữa Email gốc và Phản hồi.', { topic: 'double_passage', duration: '25 phút' }),
                tr(3, 't5_r4', 7, 25, 'Part 7: ETS 2026 Test 2 · Phần Đoạn Kép/Ba (25 câu)', 'Hoàn tất nốt 25 câu cuối Part 7 ETS Test 2.', { etsTestNum: 2, etsOffset: 29, duration: '30 phút' }),
                tr(3, 't5_r5', 7, 29, 'Part 7: ETS 2026 Test 3 · Nửa Đầu Tổng Lực (29 câu)', 'Đọc 29 câu Part 7 ETS Test 3 giữ nhịp dưới 1 phút/câu.', { etsTestNum: 3, etsOffset: 0, duration: '30 phút' }),

                tv(4, 't5_v3_rec', 'Kiểm Tra Recall Từ Vựng B1–B2 Chặng 5 (≥ 80%)', 'Khẳng định nhớ chủ động 5 bộ vận hành & quản trị dự án.', ['Business Planning', 'Shipping & Receiving', 'Quality Control', 'B2 · Project Management & Risk Control', 'B2 · Verb-Noun Business Collocations'], true),
                tr(4, 't5_r6', 6, 3, 'Part 6: Chốt Hạ Điền Câu Ngữ Cảnh (3 đoạn)', 'Đọc nhanh đại từ thay thế & liên kết đoạn.', { topic: 'sentence_insertion' }),
                tl(4, 't5_l5', 4, 5, 'Part 4: ETS 2026 Test 1 · Nửa sau (5 cụm)', 'Hoàn tất trọn 10/10 cụm Part 4 ETS Test 1.', { etsTestNum: 1, etsOffset: 5, duration: '18 phút' }),
                tsrs(4, 't5_srs', 'Dọn Sạch Nợ SRS Chặng 5', 'Về 0 nợ SRS trước khi bước vào kỳ thi mốc ra trường.'),
                tmock(4, 't5_mock3', 3, 550, 'ETS 2026 Full Test #3 (Mốc Ra Trường ≥ 550–625đ)', 'Hoàn thành mốc chuẩn đầu ra đại học trước khi tăng tốc lên 700+.')
            ]
        },
        {
            stageId: 6,
            bandMin: 625,
            bandMax: 700,
            subtitle: 'Band 625 – 700 · Exam Mode 1 Lượt Nghe & Hợp Đồng B2',
            description: 'Chuyển hẳn sang chế độ phòng thi 1 lượt nghe + đồng hồ đọc, nạp 222 từ hợp đồng/sản xuất B2, chép Test 16–18 và vượt Full Test #4–#5.',
            modules: [
                'Học phần 1 · 222 Từ vựng Hợp đồng–Sản xuất B2 & Ngữ pháp Câu phức',
                'Học phần 2 · Nghe 1 lượt (Exam Mode), Chép Test 16–18 & 3 Bẫy P4–P5',
                'Học phần 3 · Trọn ETS Test 4 (100 LC + 100 RC) & Đọc hiểu B2',
                'Học phần 4 · Recall B2, Dọn SRS & Bộ đôi ETS Full Test #4–#5'
            ],
            nodes: [
                tv(1, 't6_v1', 'Từ Vựng Hợp Đồng, Marketing & Sản Xuất (150 từ)', 'Làm chủ điều khoản hợp đồng, tiếp thị, kho vận và hóa đơn.', ['Contracts', 'Marketing', 'Company Regulations', 'Manufacturing', 'Inventory Management', 'Invoices & Billing']),
                tv(1, 't6_v2', 'Từ Vựng Đàm Phán, Pháp Lý & Kỹ Thuật B2 (150 từ)', 'Xây vốn từ đấu thầu, an ninh mạng, kiểm định kỹ thuật và bất động sản.', ['B2 · Negotiations, Tenders & Bids', 'B2 · Corporate Law & Ethics', 'B2 · Brand Strategy & Advertising', 'B2 · Remote Operations & Cybersecurity', 'B2 · Engineering, Specs & Testing', 'B2 · Real Estate, Leases & Valuation']),
                tg(1, 't6_g1', 'reduced-relative-clauses', 'Rút gọn MĐQH', 'Ngữ pháp 1: Rút Gọn Mệnh Đề Quan Hệ (V-ing / V3)', 'Phân biệt chủ động V-ing, bị động V3/ed và to-V (≥ 80%).'),
                tg(1, 't6_g2', 'conditional-sentences', 'Câu điều kiện', 'Ngữ pháp 2: Câu Điều Kiện Loại 1, 2, 3 & Hỗn Hợp', 'Nắm cấu trúc had / were / should ở đầu câu điều kiện (≥ 80%).'),
                tg(1, 't6_g2b', 'wish-if-only-would-rather', 'Wish / As if / Would rather', 'Ngữ pháp 3: Câu ước (Wish / If only) & As if / Would rather', 'Phân biệt lùi thì điều kiện không thật ở hiện tại vs quá khứ (≥ 80%).'),
                tg(1, 't6_g3', 'causative-structures', 'Câu cầu khiến', 'Ngữ pháp 4: Cấu Trúc Cầu Khiến (Have / Get / Make)', 'Phân biệt have + O + V-bare vs V3/ed (≥ 80%).'),
                tg(1, 't6_g4', 'double-comparisons-and-multiples', 'So sánh kép', 'Ngữ pháp 5: So Sánh Kép & Bội Số (The more...)', 'Xử lý nhanh câu có hai mệnh đề biến thiên (≥ 80%).'),
                tg(1, 't6_g5', 'passive-voice', 'Speed Bị động 5s', 'Speed Drill: Nhận Diện Bị Động Phức Hợp trong 5s', 'Phản xạ nhìn đuôi giới từ chia ngay V3/ed (≥ 80%).', true),

                tl(2, 't6_l1', 1, 6, 'Part 1: ETS 2026 Test 4 · Chế độ Thi 1 Lượt (6 câu)', 'Nghe dứt khoát 1 lượt không tua lại trên toàn Chặng 6+.', { etsTestNum: 4, etsOffset: 0 }),
                tl(2, 't6_l2', 2, 25, 'Part 2: ETS 2026 Test 4 · Phản Xạ 1 Lượt (25 câu)', 'Giữ tập trung liên tục qua 25 câu hỏi đáp.', { etsTestNum: 4, etsOffset: 0, duration: '18 phút' }),
                td(2, 't6_d1', 16, 18, 30, 'Chép Chính Tả ETS Test 16–18 · Đợt 1 (30 câu)', 'Bắt âm nhanh các cụm thông báo sáp nhập và sửa chữa.'),
                td(2, 't6_d2', 16, 18, 60, 'Chép Chính Tả ETS Test 16–18 · Đợt 2 (60 câu)', 'Hoàn tất 60 câu chép cụm Test 16–18.'),
                tt(2, 't6_t1', ['trap-p4-announcement', 'trap-p5-reduced-rel', 'trap-p5-pronoun'], 'Phá 3 Bẫy: Thông Báo Đổi Cổng, Rút Gọn MĐQH & Đại Từ', 'Vượt ≥ 70% cả 3 bẫy hay mất điểm ở ngưỡng 650.'),

                tl(3, 't6_l3', 3, 13, 'Part 3: ETS 2026 Test 4 · Trọn 13 Cụm (39 câu)', 'Luyện sức bền nghe liên tục hết Part 3 chỉ 1 lượt băng.', { etsTestNum: 4, etsOffset: 0, duration: '22 phút' }),
                tl(3, 't6_l4', 4, 10, 'Part 4: ETS 2026 Test 4 · Trọn 10 Cụm (30 câu)', 'Hoàn tất trọn 30 câu độc thoại ETS Test 4.', { etsTestNum: 4, etsOffset: 0, duration: '20 phút' }),
                tr(3, 't6_r1', 5, 30, 'Part 5: ETS 2026 Test 4 · Trọn 30 Câu (12 phút)', 'Giải trọn Part 5 giữ tốc độ dưới 25 giây/câu.', { etsTestNum: 4, etsOffset: 0, duration: '14 phút' }),
                tr(3, 't6_r2', 6, 16, 'Part 6: ETS 2026 Test 4 · Trọn 16 Câu (8 phút)', 'Chọn chính xác câu nối đoạn & thì trong hợp đồng.', { etsTestNum: 4, etsOffset: 0, duration: '12 phút' }),
                tr(3, 't6_r3', 7, 5, 'Part 7: Đọc Hiểu Phân Tích Công Việc B2 (5 bài)', 'Tóm tắt luận điểm báo cáo công việc B2.', { topic: 'cefr_b2', duration: '22 phút' }),
                tr(3, 't6_r4', 7, 54, 'Part 7: ETS 2026 Test 4 · Trọn 54 Câu (Đơn/Đôi/Ba)', 'Chinh phục toàn bộ 54 câu Part 7 ETS Test 4.', { etsTestNum: 4, etsOffset: 0, duration: '50 phút' }),

                tv(4, 't6_v3_rec', 'Kiểm Tra Recall Từ Vựng Hợp Đồng B2 (≥ 80%)', 'Khẳng định nhớ chủ động 6 bộ cốt lõi hợp đồng & pháp lý.', ['Contracts', 'Marketing', 'B2 · Negotiations, Tenders & Bids', 'B2 · Corporate Law & Ethics', 'B2 · Real Estate, Leases & Valuation', 'B2 · Remote Operations & Cybersecurity'], true),
                tl(4, 't6_l5', 4, 4, 'Part 4: Quảng Cáo & Giới Thiệu Sản Phẩm (4 cụm)', 'Nghe nắm lợi ích sản phẩm và đối tượng khách hàng.', { duration: '15 phút' }),
                tr(4, 't6_r5', 5, 15, 'Part 5: Collocations Thương Mại (15 câu)', 'Chọn cặp động từ–danh từ quen thuộc Band 700.', { topic: 'collocations' }),
                tsrs(4, 't6_srs', 'Dọn Sạch Nợ SRS Chặng 6', 'Đưa số câu sai tồn đọng về 0 trước khi thi Full Test #4–#5.'),
                tmock(4, 't6_mock4', 4, 625, 'ETS 2026 Full Test #4 (Mục tiêu ≥ 625đ)', 'Thi thật 120 phút kiểm chứng mốc 625+.'),
                tmock(4, 't6_mock5', 5, 665, 'ETS 2026 Full Test #5 (Mục tiêu ≥ 665–700đ)', 'Củng cố ổn định mốc 665–700 trước khi lên Band 700+.')
            ]
        },
        {
            stageId: 7,
            bandMin: 700,
            bandMax: 780,
            subtitle: 'Band 700 – 780 · Hội Thoại 3 Người, Biểu Đồ & Triple Passage',
            description: 'Nạp 271 từ tài chính–luật–chuỗi cung ứng, 5 ngữ pháp nâng cao, chép 80 câu Test 19–22, luyện Triple Passage và chốt ETS Test #6.',
            modules: [
                'Học phần 1 · 271 Từ vựng Tài chính–Kiểm toán & 5 Ngữ pháp Band 750',
                'Học phần 2 · Chép Test 19–22 (80 câu) & 3 Bẫy Nghe Hàm Ý/Biểu Đồ',
                'Học phần 3 · Trọn ETS Test 5 & Trọng tâm Đoạn Ba (Triple Passage)',
                'Học phần 4 · Recall Tài chính, Dọn SRS & ETS Full Test #6 (≥ 700–780đ)'
            ],
            nodes: [
                tv(1, 't7_v1', 'Từ Vựng Kế Toán, Ngân Hàng, Đầu Tư & Kiểm Toán (200 từ)', 'Thuần thục báo cáo tài chính, thuế, hội đồng quản trị & cắt giảm chi phí.', ['Accounting', 'Banking & Loans', 'Financial Statements', 'Investments', 'Taxes & Auditing', 'Property & Real Estate', 'Board Meetings', 'Cost Reduction']),
                tv(1, 't7_v2', 'Từ Vựng Bảo Hiểm, Dự Báo & Thành Ngữ B2 (240 từ)', 'Mở rộng thuật ngữ bồi thường, sự kiện quốc tế và cặp từ dễ nhầm.', ['B2 · Retail Analytics & Forecasting', 'B2 · Insurance, Claims & Risk Terms', 'B2 · International Events & Conferences', 'B2 · Academic Writing & Formal Nuance', 'B2 · Confusable Pairs & False Friends (B2)', 'B2 · Phrasal Verbs & Multi-Word Idioms II', 'B2 · Adjective-Preposition Precision Pairs']),
                tg(1, 't7_g1', 'subjunctive-mood', 'Thức giả định', 'Ngữ pháp 1: Thức Giả Định (Subjunctive Mood)', 'Nắm câu recommend/insist/essential that S + (not) V-bare (≥ 80%).'),
                tg(1, 't7_g2', 'advanced-toeic-prepositions', 'Giới từ nâng cao', 'Ngữ pháp 2: Giới Từ Nâng Cao & Cụm Cố Định', 'Phân biệt notwithstanding, prior to, on behalf of, regardless of (≥ 80%).'),
                tg(1, 't7_g3', 'reported-speech-variants', 'Tường thuật', 'Ngữ pháp 3: Câu Tường Thuật & Đổi Trạng Từ', 'Lùi thì và đảo trật tự mệnh đề gián tiếp (≥ 80%).'),
                tg(1, 't7_g3b', 'concession-purpose-clauses', 'Nhượng bộ–Mục đích', 'Ngữ pháp 4: Mệnh đề Nhượng bộ & Mục đích Nâng cao (Concession & Purpose)', 'Xử lý chuẩn Adj/Adv + as/though + S + V, lest & in order that (≥ 80%).'),
                tg(1, 't7_g4', 'relative-clauses', 'Speed MĐQH 5s', 'Speed Drill: Xử Lý Mệnh Đề Quan Hệ Kèm Giới Từ trong 5s', 'Phản xạ nhận diện preposition + whom/which (≥ 80%).', true),

                tl(2, 't7_l1', 1, 6, 'Part 1: ETS 2026 Test 5 (6 câu · 1 lượt)', 'Bắt chi tiết hậu cảnh và giới từ không gian khó.', { etsTestNum: 5, etsOffset: 0 }),
                tl(2, 't7_l2', 2, 25, 'Part 2: ETS 2026 Test 5 (25 câu · 1 lượt)', 'Phản xạ dứt khoát câu trả lời gián tiếp ẩn ý.', { etsTestNum: 5, etsOffset: 0, duration: '18 phút' }),
                tl(2, 't7_l3', 1, 6, 'Part 1: ETS 2026 Test 6 (6 câu · 1 lượt)', 'Chuẩn hóa độ chính xác 6/6 ở đề ETS Test 6.', { etsTestNum: 6, etsOffset: 0 }),
                td(2, 't7_d1', 19, 22, 40, 'Chép Chính Tả ETS Test 19–22 · Đợt 1 (40 câu)', 'Luyện chép hội thoại có thông tin biểu đồ và bảng giá.'),
                td(2, 't7_d2', 19, 22, 80, 'Chép Chính Tả ETS Test 19–22 · Đợt 2 (80 câu)', 'Hoàn thành 80 câu chép ở cụm Test 19–22.'),
                tt(2, 't7_t1', ['trap-p3-implication', 'trap-p3-graphic', 'trap-p4-audience'], 'Phá 3 Bẫy: Hàm Ý Người Nói, Biểu Đồ & Đối Tượng Nghe', 'Vượt ≥ 70% cả 3 bẫy chuyên biệt mốc 750+.'),

                tl(3, 't7_l4', 3, 13, 'Part 3: ETS 2026 Test 5 · Hội thoại 3 người (13 cụm)', 'Phân tách chính xác vai trò từng người nói & bảng biểu.', { etsTestNum: 5, etsOffset: 0, duration: '22 phút' }),
                tl(3, 't7_l5', 4, 10, 'Part 4: ETS 2026 Test 5 · Trọn 10 Cụm (30 câu)', 'Bắt ý đồ người nói trước các thông báo tài chính.', { etsTestNum: 5, etsOffset: 0, duration: '20 phút' }),
                tr(3, 't7_r1', 5, 30, 'Part 5: ETS 2026 Test 5 · Trọn 30 Câu', 'Hoàn thành trọn 30 câu Part 5 ETS Test 5 dưới 12 phút.', { etsTestNum: 5, etsOffset: 0, duration: '12 phút' }),
                tr(3, 't7_r2', 6, 16, 'Part 6: ETS 2026 Test 5 · Trọn 16 Câu', 'Đọc mạch logic báo cáo thường niên ETS Test 5.', { etsTestNum: 5, etsOffset: 0, duration: '10 phút' }),
                tr(3, 't7_r3', 7, 5, 'Part 7: Đọc Hiểu Chuỗi 3 Đoạn Văn Độc Lập (5 bộ)', 'Rèn liên kết manh mối từ 3 tài liệu chéo nhau.', { topic: 'triple_passage', duration: '25 phút' }),
                tr(3, 't7_r4', 7, 29, 'Part 7: ETS 2026 Test 5 · Đoạn Kép & Ba (29 câu cuối)', 'Tổng tấn công 29 câu khó cuối ETS Test 5.', { etsTestNum: 5, etsOffset: 25, duration: '32 phút' }),
                tr(3, 't7_r5', 6, 16, 'Part 6: ETS 2026 Test 6 · Trọn 16 Câu', 'Xử lý trơn tru văn bản thương mại ETS Test 6.', { etsTestNum: 6, etsOffset: 0, duration: '10 phút' }),

                tv(4, 't7_v3_rec', 'Kiểm Tra Recall Từ Vựng Tài Chính–Kiểm Toán (≥ 80%)', 'Khẳng định nhớ chủ động 6 bộ tài chính & thành ngữ B2.', ['Accounting', 'Banking & Loans', 'Financial Statements', 'Investments', 'Taxes & Auditing', 'B2 · Confusable Pairs & False Friends (B2)'], true),
                tl(4, 't7_l6', 3, 3, 'Part 3: Hội Thoại Bảng Biểu & Câu Ngụ Ý (3 cụm)', 'Đối chiếu hình ảnh trong lúc audio chạy.', { duration: '12 phút' }),
                tr(4, 't7_r6', 7, 29, 'Part 7: ETS 2026 Test 6 · Đoạn Kép & Ba (29 câu cuối)', 'Chốt nhịp giải nhanh Triple Passage trên đề ETS Test 6.', { etsTestNum: 6, etsOffset: 25, duration: '32 phút' }),
                tsrs(4, 't7_srs', 'Dọn Sạch Nợ SRS Chặng 7', 'Về 0 nợ SRS trước khi thi Full Test #6.'),
                tmock(4, 't7_mock6', 6, 700, 'ETS 2026 Full Test #6 (Mục tiêu ≥ 700–780đ)', 'Thi thật ETS Test #6 bứt phá qua ngưỡng 750.')
            ]
        },
        {
            stageId: 8,
            bandMin: 780,
            bandMax: 850,
            subtitle: 'Band 780 – 850 · Speed Drill 5s & Marathon 100 Câu RC 75 Phút',
            description: 'Nạp 185 từ B2+/C1, Speed Drill 5s đảo ngữ/giả định, chép Test 23–25, phá 4 bẫy suy luận NOT/TRUE, chạy Full RC 75 phút và vượt Full Test #7–#8.',
            modules: [
                'Học phần 1 · 185 Từ vựng Kinh tế Vĩ mô C1 & Speed Drill 5s',
                'Học phần 2 · ETS Test 7–8 P1–2, Chép Test 23–25 & 4 Bẫy Suy luận',
                'Học phần 3 · Full 100 Câu RC Giới Hạn 75 Phút & ETS Test 7–8',
                'Học phần 4 · Recall C1, Dọn SRS & Bộ đôi ETS Full Test #7–#8'
            ],
            nodes: [
                tv(1, 't8_v1', 'Từ Vựng Truyền Thông, Đàm Phán & Collocations B2+ (125 từ)', 'Làm chủ từ vựng báo chí, bảo hiểm, thương lượng, học thuật và cụm động từ C1.', ['Media & Press', 'Health Insurance', 'B2 · Negotiations, Tenders & Bids', 'Academic & Research Collocations (B2+)', 'Advanced Phrasal Verbs II (C1)']),
                tv(1, 't8_v2', 'Từ Vựng Kinh Tế Vĩ Mô, AI & Quản Trị C1 (125 từ)', 'Nạp trọn bộ ngôn ngữ ngân hàng trung ương, dữ liệu và tuân thủ pháp chế.', ['C1 · Macroeconomics & Central Banking', 'C1 · Academic Research & Empirical Methods', 'C1 · Artificial Intelligence & Data Ethics', 'C1 · Corporate Governance & Compliance', 'C1 · Precision Verbs & Formal Collocations I']),
                tg(1, 't8_g1', 'conditional-inversion', 'Đảo ngữ Điều kiện', 'Ngữ pháp 1: Đảo Ngữ Câu Điều Kiện (Should / Were / Had)', 'Bắt ngay cấu trúc đảo ngữ bỏ "If" trong Part 5 (≥ 80%).'),
                tg(1, 't8_g2', 'negative-inversion', 'Đảo ngữ Phủ định', 'Ngữ pháp 2: Đảo Ngữ Với Từ Phủ Định (Never / Seldom)', 'Xử lý đúng trợ động từ đảo lên trước chủ ngữ (≥ 80%).'),
                tg(1, 't8_g3', 'subjunctive-mood', 'Speed Giả định 5s', 'Speed Drill: Quét Câu Giả Định trong 5s', 'Rèn phản xạ chọn V-bare không bị chia số nhiều/ít đánh lừa (≥ 80%).', true),
                tg(1, 't8_g4', 'reduced-relative-clauses', 'Speed Rút gọn 5s', 'Speed Drill: Quét Rút Gọn V-ing/V3 trong 5s', 'Chấm dứt lưỡng lự giữa V-ed bị động và V-ing chủ động (≥ 80%).', true),

                tl(2, 't8_l1', 2, 25, 'Part 2: ETS 2026 Test 7 (25 câu · 1 lượt)', 'Xử lý nhanh câu hỏi phủ định, tu từ & đáp án vòng vo.', { etsTestNum: 7, etsOffset: 0, duration: '16 phút' }),
                tl(2, 't8_l2', 2, 25, 'Part 2: ETS 2026 Test 8 (25 câu · 1 lượt)', 'Luyện độ lì tâm lý qua câu nhiễu đồng âm cuối câu.', { etsTestNum: 8, etsOffset: 0, duration: '16 phút' }),
                td(2, 't8_d1', 23, 25, 30, 'Chép Chính Tả ETS Test 23–25 · Đợt 1 (30 câu)', 'Nghe tốc độ cao các bài phát biểu và phỏng vấn nội bộ.'),
                td(2, 't8_d2', 23, 25, 60, 'Chép Chính Tả ETS Test 23–25 · Đợt 2 (60 câu)', 'Hoàn thành 60 câu chép cụm Test 23–25.'),
                tt(2, 't8_t1', ['trap-p4-quote', 'trap-p6-sentence-insert', 'trap-p6-context-tense', 'trap-p7-cross-reference'], 'Phá 4 Bẫy Band 800+: Trích Dẫn, Chèn Câu & Đối Chiếu Chéo', 'Đạt ≥ 70% cả 4 bẫy phân hóa thí sinh 800+.'),

                tl(3, 't8_l3', 3, 13, 'Part 3: ETS 2026 Test 7 · Trọn 13 Cụm (39 câu)', 'Lọc thông tin nhiễu trong hội thoại đàm phán.', { etsTestNum: 7, etsOffset: 0, duration: '22 phút' }),
                tl(3, 't8_l4', 4, 10, 'Part 4: ETS 2026 Test 7 · Trọn 10 Cụm (30 câu)', 'Bắt chuẩn ý chính phát thanh tốc độ cao.', { etsTestNum: 7, etsOffset: 0, duration: '20 phút' }),
                tr(3, 't8_r1', 5, 30, 'Part 5: ETS 2026 Test 7 · Trọn 30 Câu (10 phút)', 'Giữ nhịp giải siêu tốc 20 giây/câu Part 5.', { etsTestNum: 7, etsOffset: 0, duration: '10 phút' }),
                tr(3, 't8_r2', 6, 16, 'Part 6: ETS 2026 Test 7 · Trọn 16 Câu (7 phút)', 'Đọc 4 đoạn không quay lại dòng đã đọc.', { etsTestNum: 7, etsOffset: 0, duration: '10 phút' }),
                tr(3, 't8_r3', 7, 5, 'Part 7: Suy Luận & Điền Câu Nâng Cao (5 bộ)', 'Phân biệt hàm ý chắc chắn và suy đoán sai lệch.', { topic: 'inference_vocab', duration: '25 phút' }),
                tr(3, 't8_r4', 7, 54, 'Part 7: ETS 2026 Test 8 · Trọn 54 Câu (Đơn/Đôi/Ba)', 'Giải trọn vẹn 54 câu đọc hiểu ETS Test 8.', { etsTestNum: 8, etsOffset: 0, duration: '50 phút' }),
                tr(3, 't8_r5', 'full_rc', 100, 'Full Reading Test 7: Giải 100 Câu RC trong 75 Phút', 'Mô phỏng đúng giờ thi thật Part 5–6–7 ETS Test 7.', { etsTestNum: 7, durationMinutes: 75, duration: '75 phút' }),

                tv(4, 't8_v3_rec', 'Kiểm Tra Recall Từ Vựng C1 Trọng Tâm (≥ 80%)', 'Khẳng định nhớ chủ động 5 bộ C1 kinh tế & quản trị.', ['C1 · Macroeconomics & Central Banking', 'C1 · Academic Research & Empirical Methods', 'C1 · Artificial Intelligence & Data Ethics', 'C1 · Corporate Governance & Compliance', 'C1 · Precision Verbs & Formal Collocations I'], true),
                tl(4, 't8_l5', 3, 13, 'Part 3: ETS 2026 Test 8 · Trọn 13 Cụm (39 câu)', 'Đọc trước phương án biểu đồ trong 8s nghỉ.', { etsTestNum: 8, etsOffset: 0, duration: '22 phút' }),
                tl(4, 't8_l6', 4, 10, 'Part 4: ETS 2026 Test 8 · Trọn 10 Cụm (30 câu)', 'Hoàn tất trọn 100 câu LC ETS Test 8.', { etsTestNum: 8, etsOffset: 0, duration: '20 phút' }),
                tsrs(4, 't8_srs', 'Dọn Sạch Nợ SRS Chặng 8', 'Xử lý triệt để mọi câu sai trước kỳ thi Full Test #7–#8.'),
                tmock(4, 't8_mock7', 7, 780, 'ETS 2026 Full Test #7 (Mục tiêu ≥ 780đ)', 'Thi thật 120 phút chốt vững Band 780+.'),
                tmock(4, 't8_mock8', 8, 820, 'ETS 2026 Full Test #8 (Mục tiêu ≥ 820–850đ)', 'Chinh phục ngưỡng 820–850 trong bộ ETS 2026.')
            ]
        },
        {
            stageId: 9,
            bandMin: 850,
            bandMax: 930,
            subtitle: 'Band 850 – 930 · Phân Hóa Hiếm C1–C2 & Trọn ETS Test 9',
            description: 'Chinh phục 275 từ C1–C2 chính sách–tài chính–pháp chế, đảo ngữ & câu chẻ, chép Test 26–28, Marathon 100 RC 72 phút và ETS Full Test #9.',
            modules: [
                'Học phần 1 · 275 Từ vựng C1–C2 Chính sách–Pháp chế & Câu Chẻ/Song hành',
                'Học phần 2 · ETS Test 9 P1–2, Chép Test 26–28 & 2 Bẫy Band 900',
                'Học phần 3 · Trọn ETS Test 9 (100 LC + 100 RC 72 Phút) & Đọc Học thuật',
                'Học phần 4 · Recall C1–C2, Dọn SRS & ETS Full Test #9 (≥ 850–930đ)'
            ],
            nodes: [
                tv(1, 't9_v1', 'Từ Vựng Chính Sách, Đô Thị, Quản Trị & Hedging C1 (125 từ)', 'Mở rộng vốn từ chính sách công, quy hoạch đô thị, tâm lý tiêu dùng và từ nối học thuật.', ['C1 · Public Policy & Civic Debate', 'C1 · Urban Planning & Architecture Theory', 'C1 · Behavioral Psychology & Cognition', 'C1 · Climate Science & Carbon Systems', 'C1 · Academic Hedging & Logical Transitions']),
                tv(1, 't9_v2', 'Từ Vựng Luật Quy Định, Rủi Ro Tài Chính & Sắc Thái Hợp Đồng (125 từ)', 'Làm chủ ngôn ngữ hợp đồng cấp cao, khủng hoảng tài chính & động từ phân hóa Band 900.', ['C2 · Constitutional & Regulatory Law', 'C2 · Financial Crisis & Systemic Risk', 'C2 · High-Level Judicial & Contract Nuance', 'C2 · Rare Verbs & Lexical Precision II', 'C2 Idioms, Nuance & Rhetoric']),
                tg(1, 't9_g1', 'inversion-and-parallelism', 'Đảo ngữ–Song hành', 'Ngữ pháp 1: Đảo Ngữ & Cấu Trúc Song Hành (Parallelism)', 'Chuẩn hóa cấu trúc liệt kê song song và đảo ngữ trang trọng (≥ 80%).'),
                tg(1, 't9_g2', 'cleft-sentences', 'Câu chẻ Cleft', 'Ngữ pháp 2: Câu Chẻ Nhấn Mạnh (It is... that / What...)', 'Phân biệt chủ ngữ nhấn mạnh trong văn bản tranh luận (≥ 80%).'),
                tg(1, 't9_g2b', 'idioms-styles-and-irregular-verbs', 'Thành ngữ–Văn phong–Bất quy tắc', 'Ngữ pháp 3: Thành ngữ, Văn phong, Anh–Mỹ & Động từ Bất quy tắc', 'Phân biệt văn phong trang trọng/thân mật, từ Anh–Mỹ & 3 cột BQT (≥ 80%).'),
                tg(1, 't9_g3', 'advanced-toeic-prepositions', 'Speed Giới từ 5s', 'Speed Drill: Giới Từ Phân Hóa Cao trong 5s', 'Phản xạ đúng cặp từ đi với giới từ hiếm gặp (≥ 80%).', true),
                tg(1, 't9_g4', 'conditional-inversion', 'Speed Đảo ngữ 5s', 'Speed Drill: Đảo Ngữ Điều Kiện C1 trong 5s', 'Nhận diện Had/Were/Should trong bài báo học thuật (≥ 80%).', true),

                tl(2, 't9_l1', 1, 6, 'Part 1: ETS 2026 Test 9 (6 câu · 1 lượt)', 'Đạt tuyệt đối 6/6 câu tả tranh góc máy hẹp & vật tĩnh.', { etsTestNum: 9, etsOffset: 0 }),
                tl(2, 't9_l2', 2, 25, 'Part 2: ETS 2026 Test 9 (25 câu · 1 lượt)', 'Loại trừ tức thì cả câu bẫy ngữ điệu hoài nghi.', { etsTestNum: 9, etsOffset: 0, duration: '15 phút' }),
                td(2, 't9_d1', 26, 28, 30, 'Chép Chính Tả ETS Test 26–28 · Đợt 1 (30 câu)', 'Bắt chuẩn ngữ điệu luyến âm đa giọng Úc–Anh–Mỹ.'),
                td(2, 't9_d2', 26, 28, 60, 'Chép Chính Tả ETS Test 26–28 · Đợt 2 (60 câu)', 'Hoàn tất trọn 60 câu chép ở cụm Test 26–28.'),
                tt(2, 't9_t1', ['trap-p5-subjunctive', 'trap-p7-vocab-context'], 'Phá 2 Bẫy Phân Hóa: Thể Giả Định & Từ Đồng Nghĩa Ngữ Cảnh', 'Quét ≥ 70% bẫy phân hóa mốc 900.'),

                tl(3, 't9_l3', 3, 13, 'Part 3: ETS 2026 Test 9 · Trọn 13 Cụm (39 câu)', 'Xử lý mượt 39 câu hội thoại nhiều thông tin nhiễu.', { etsTestNum: 9, etsOffset: 0, duration: '22 phút' }),
                tl(3, 't9_l4', 4, 10, 'Part 4: ETS 2026 Test 9 · Trọn 10 Cụm (30 câu)', 'Nắm chắc 30 câu độc thoại bản tin & hội nghị ETS Test 9.', { etsTestNum: 9, etsOffset: 0, duration: '20 phút' }),
                tr(3, 't9_r1', 5, 30, 'Part 5: ETS 2026 Test 9 · Trọn 30 Câu (9 phút)', 'Giải hết Part 5 dưới 20s/câu còn dư thời gian dự trữ.', { etsTestNum: 9, etsOffset: 0, duration: '10 phút' }),
                tr(3, 't9_r2', 6, 16, 'Part 6: ETS 2026 Test 9 · Trọn 16 Câu (6 phút)', 'Đọc mượt văn phong nghiên cứu thị trường & điều khoản.', { etsTestNum: 9, etsOffset: 0, duration: '8 phút' }),
                tr(3, 't9_r3', 7, 6, 'Part 7: Đọc Hiểu Học Thuật Chuyên Sâu C1 (6 bài)', 'Phân tích lập luận nghiên cứu kinh tế hành vi & quản trị.', { topic: 'cefr_academic', duration: '28 phút' }),
                tr(3, 't9_r4', 7, 54, 'Part 7: ETS 2026 Test 9 · Trọn 54 Câu (Đơn/Đôi/Ba)', 'Chinh phục toàn bộ Part 7 ETS Test 9.', { etsTestNum: 9, etsOffset: 0, duration: '48 phút' }),
                tr(3, 't9_r5', 'full_rc', 100, 'Full Reading Test 9: Giải 100 Câu RC trong 72 Phút', 'Tạo lợi thế dư 3 phút soát đáp án ở bài thi thật.', { etsTestNum: 9, durationMinutes: 72, duration: '72 phút' }),

                tv(4, 't9_v3_rec', 'Kiểm Tra Recall Từ Vựng C1–C2 Luật & Tài Chính (≥ 80%)', 'Recall chủ động nhóm từ phân hóa 850–930 điểm.', ['C1 · Public Policy & Civic Debate', 'C1 · Behavioral Psychology & Cognition', 'C2 · Constitutional & Regulatory Law', 'C2 · Financial Crisis & Systemic Risk', 'C2 · High-Level Judicial & Contract Nuance'], true),
                tl(4, 't9_l5', 3, 13, 'Part 3: ETS 2026 Test 6 · Ôn Quét 13 Cụm', 'Luyện phản xạ nghe hiểu không dịch thầm.', { etsTestNum: 6, etsOffset: 0, duration: '22 phút' }),
                tl(4, 't9_l6', 4, 10, 'Part 4: ETS 2026 Test 6 · Ôn Quét 10 Cụm', 'Giữ độ chính xác ≥ 90% bài nói ETS Test 6.', { etsTestNum: 6, etsOffset: 0, duration: '20 phút' }),
                tr(4, 't9_r6', 5, 20, 'Part 5: Quét Từ Loại & Sắc Thái Hiếm (20 câu)', 'Chống mất điểm oan ở 2–3 câu phân hóa cuối Part 5.', { topic: 'word_form' }),
                tsrs(4, 't9_srs', 'Dọn Sạch Nợ SRS Chặng 9', 'Khóa chặt 0 lỗ hổng trước khi chạm ngưỡng 930+.'),
                tmock(4, 't9_mock9', 9, 850, 'ETS 2026 Full Test #9 (Mục tiêu ≥ 850–930đ)', 'Thi thật 120 phút xác lập phong độ ổn định Band 900.')
            ]
        },
        {
            stageId: 10,
            bandMin: 930,
            bandMax: 990,
            subtitle: 'Band 930 – 990 · Đỉnh Điểm Tuyệt Đối & Dư 5 Phút Soát Bài',
            description: 'Quét sạch từ vựng sắc thái C2, Speed Drill tổng hợp, chép Test 29–30, trọn bộ ETS Test 10 (100 LC + 100 RC 70 phút), đủ 30/30 Bẫy và Tốt nghiệp ETS #10.',
            modules: [
                'Học phần 1 · Từ vựng Sắc thái C2 & Speed Drill Tổng hợp 5s',
                'Học phần 2 · ETS Test 10 P1–2, Chép Test 29–30 & 2 Bẫy Cuối (30/30 Bẫy)',
                'Học phần 3 · Trọn ETS Test 10 (100 LC + Marathon 100 RC 70 Phút)',
                'Học phần 4 · Recall Toàn Diện C2, Dọn 0 Nợ SRS & Tốt Nghiệp ETS #10'
            ],
            nodes: [
                tv(1, 't10_v1', 'Từ Vựng Tranh Biện, Sắc Thái Hợp Đồng & Động Từ Hiếm 990 (125 từ)', 'Xử lý chính xác sắc thái từ, điều khoản pháp chế, lập luận và động từ hiếm gặp trong đề 950+.', ['C2 · High-Level Judicial & Contract Nuance', 'C2 · Rare Verbs & Lexical Precision II', 'C2 · Persuasive Rhetoric & Debate Framing', 'C2 Idioms, Nuance & Rhetoric', 'C2 · Financial Crisis & Systemic Risk']),
                tv(1, 't10_v2', 'Từ Vựng Dễ Nhầm, Collocations Thương Mại & Giới Từ Chuẩn 990 (100 từ)', 'Chốt sạch nhóm cặp từ dễ nhầm (False Friends), collocation thương mại và giới từ phân hóa tuyệt đối.', ['B2 · Confusable Pairs & False Friends (B2)', 'B2 · Verb-Noun Business Collocations', 'B2 · Adjective-Preposition Precision Pairs', 'C1 · Precision Verbs & Formal Collocations I']),
                tg(1, 't10_g1', 'cleft-sentences', 'Speed Câu chẻ 5s', 'Speed Drill: Quét Câu Chẻ trong 5s', 'Phân biệt nhanh cấu trúc nhấn mạnh không bẫy thừa từ (≥ 80%).', true),
                tg(1, 't10_g2', 'negative-inversion', 'Speed Đảo ngữ 5s', 'Speed Drill: Quét Đảo Ngữ Phủ Định trong 5s', 'Chọn chính xác trợ động từ đảo trong bài tốc độ (≥ 80%).', true),
                tg(1, 't10_g3', 'inversion-and-parallelism', 'Speed Song hành 5s', 'Speed Drill: Quét Song Hành C2 trong 5s', 'Chuẩn hóa độ chính xác 100% các câu liệt kê phức tạp (≥ 80%).', true),

                tl(2, 't10_l1', 1, 6, 'Part 1: ETS 2026 Test 10 (6 câu · 100%)', 'Chinh phục 6/6 câu tranh cuối không sai bất kỳ chi tiết nhỏ.', { etsTestNum: 10, etsOffset: 0 }),
                tl(2, 't10_l2', 2, 25, 'Part 2: ETS 2026 Test 10 (25 câu · 100%)', 'Phản xạ vô điều kiện không dịch thầm 25/25 câu hỏi đáp.', { etsTestNum: 10, etsOffset: 0, duration: '15 phút' }),
                td(2, 't10_d1', 29, 30, 20, 'Chép Chính Tả ETS Test 29–30 · Đợt 1 (20 câu)', 'Hoàn thiện độ tinh tế khi nghe từ nối ẩn & nói lướt.'),
                td(2, 't10_d2', 29, 30, 40, 'Chép Chính Tả ETS Test 29–30 · Chốt Trọn 600 Câu', 'Hoàn thành mốc chép cuối cùng qua cụm Test 29–30.'),
                tt(2, 't10_t1', ['trap-p7-negative-fact', 'trap-p7-sentence-position'], 'Phá 2 Bẫy Cuối: Phủ Định NOT/TRUE & Chèn Vị Trí [1]–[4] (30/30 Bẫy)', 'Khép lại đủ 30/30 chuyên đề Bẫy ETS ở mức ≥ 70%.'),

                tl(3, 't10_l3', 3, 13, 'Part 3: ETS 2026 Test 10 · Trọn 13 Cụm (39 câu)', 'Đạt ≥ 95% trên toàn bộ 39 câu hội thoại Test 10.', { etsTestNum: 10, etsOffset: 0, duration: '22 phút' }),
                tl(3, 't10_l4', 4, 10, 'Part 4: ETS 2026 Test 10 · Trọn 10 Cụm (30 câu)', 'Đạt ≥ 95% trên toàn bộ 30 câu độc thoại Test 10.', { etsTestNum: 10, etsOffset: 0, duration: '20 phút' }),
                tr(3, 't10_r1', 5, 30, 'Part 5: ETS 2026 Test 10 · Trọn 30 Câu (8 phút)', 'Giải trọn Part 5 dưới 8 phút với độ chính xác tuyệt đối.', { etsTestNum: 10, etsOffset: 0, duration: '10 phút' }),
                tr(3, 't10_r2', 6, 16, 'Part 6: ETS 2026 Test 10 · Trọn 16 Câu (6 phút)', 'Hoàn thành trọn 16 câu điều khoản nhượng quyền ETS Test 10.', { etsTestNum: 10, etsOffset: 0, duration: '8 phút' }),
                tr(3, 't10_r3', 7, 6, 'Part 7: Đọc Hiểu Học Thuật Đỉnh Cao C2 (6 bài)', 'Luyện phản xạ suy luận không tì vết trên bài đọc C1–C2.', { topic: 'cefr_academic', duration: '28 phút' }),
                tr(3, 't10_r4', 7, 54, 'Part 7: ETS 2026 Test 10 · Trọn 54 Câu (Đơn/Đôi/Ba)', 'Chinh phục 54/54 câu Part 7 ETS Test 10.', { etsTestNum: 10, etsOffset: 0, duration: '45 phút' }),
                tr(3, 't10_r5', 'full_rc', 100, 'Marathon Reading Test 10: 100 Câu trong 70 Phút (Dư 5 Phút Soát Bài)', 'Kiểm soát hoàn toàn đồng hồ 70 phút cho 100 câu RC.', { etsTestNum: 10, durationMinutes: 70, duration: '70 phút' }),

                tv(4, 't10_v3_rec', 'Kiểm Tra Recall Từ Vựng Phân Hóa 950–990 (≥ 80%)', 'Khẳng định nhớ chủ động 5 bộ sắc thái hợp đồng, từ hiếm & cặp từ dễ nhầm Band 990.', ['C2 · High-Level Judicial & Contract Nuance', 'C2 · Rare Verbs & Lexical Precision II', 'C2 · Persuasive Rhetoric & Debate Framing', 'C2 Idioms, Nuance & Rhetoric', 'B2 · Confusable Pairs & False Friends (B2)'], true),
                tl(4, 't10_l5', 'full_lc', 100, 'Full Listening ETS Test 10 (100 Câu Liên Tục · 1 Lượt)', 'Chạy liền mạch 100 câu Listening ETS Test 10 không ngắt quãng.', { etsTestNum: 10, duration: '45 phút' }),
                tl(4, 't10_l6', 4, 4, 'Part 4: Bản Tin Tổng Hợp Tốc Độ Cao (4 cụm)', 'Giữ tập trung cao độ tới phút cuối cùng phần Nghe.', { duration: '15 phút' }),
                tr(4, 't10_r6', 6, 3, 'Part 6: Chèn Câu Tốc Độ Siêu Chuẩn (3 đoạn)', 'Đạt 100% các câu điền cả câu theo mạch logic.', { topic: 'sentence_insertion' }),
                tr(4, 't10_r7', 5, 15, 'Part 5: Tinh Hoa Từ Vựng & Collocations 990 (15 câu)', 'Quét sạch các câu dễ mất điểm ở mốc cận tuyệt đối.', { topic: 'collocations' }),
                tsrs(4, 't10_srs', 'Dọn Sạch Tuyệt Đối 0 Nợ SRS Toàn Hệ Thống', 'Đảm bảo 0 câu sai sót lại trước khi thi Tốt nghiệp #10.'),
                tmock(4, 't10_mock10', 10, 930, 'Tốt Nghiệp ETS 2026 Full Test #10 (Mục tiêu ≥ 930–990đ)', 'Bài thi Tốt nghiệp đỉnh cao xác nhận chinh phục toàn bộ lộ trình 0 → 990.')
            ]
        }
    ].map(st => ({ ...st, nodes: interleaveToeicNodes(st.nodes) }));
}

function buildCefrStages() {
    const mk = (level, stageNum, title, subtitle, description, modules, rawSteps) => {
        const steps = rawSteps.map((s) => ({ ...s, level }));
        return { stageNum, level, title, subtitle, description, modules, steps };
    };
    const v = (moduleNum, id, title, desc, decks, recall = false) => ({
        id, moduleNum, skill: 'vocab', action: 'vocab',
        tag: recall ? 'Recall ≥ 80%' : 'Từ vựng',
        title, desc, decks, recall
    });
    const g = (moduleNum, id, slug, label, title, desc, speedDrill = false, extraTopics = []) => ({
        id, moduleNum, skill: 'grammar', action: 'grammar-group',
        tag: speedDrill ? 'Ngữ pháp · 5s' : 'Ngữ pháp · ≥ 80%',
        title, desc, topics: [{ slug, label }, ...(Array.isArray(extraTopics) ? extraTopics : [])], speedDrill
    });
    const a = (moduleNum, id, title, desc, targetCount) => ({
        id, moduleNum, skill: 'listen', action: 'audio-and-dict',
        tag: `Audio Studio · ${targetCount} bài`, title, desc, targetCount
    });
    const d = (moduleNum, id, title, desc, targetCount) => ({
        id, moduleNum, skill: 'listen', action: 'dictation-and-talk',
        tag: `Chép chính tả · ${targetCount} câu`, title, desc, targetCount
    });
    const lp = (moduleNum, id, partNum, count, title, desc) => ({
        id, moduleNum, skill: 'listen', action: 'listening-part',
        tag: `Nghe Part ${partNum}`, partNum, count, title, desc
    });
    const rd = (moduleNum, id, part, topic, count, stageId, tag, title, desc) => ({
        id, moduleNum, skill: 'read', action: 'reading', tag, title, desc,
        readCfg: { part, topic, count, stageId, roadmapNodeId: id, title }
    });
    const wr = (moduleNum, id, title, desc) => ({
        id, moduleNum, skill: 'read', action: 'writing', tag: 'Luyện Viết · 3 bài Rubric', title, desc
    });
    const sp = (moduleNum, id, title, desc) => ({
        id, moduleNum, skill: 'listen', action: 'speaking', tag: 'Luyện Nói · 3 bài Micro', title, desc
    });
    const srs = (moduleNum, id, title, desc) => ({
        id, moduleNum, skill: 'gate', action: 'srs-clear',
        tag: 'Dọn nợ SRS', title, desc
    });
    const cap = (moduleNum, id, tag, title, desc, readCfg = null) => ({
        id, moduleNum, skill: 'gate', action: 'capstone',
        tag, title, desc, ...(readCfg ? { readCfg } : {})
    });

    return [
        mk('A1', 1, 'Chương I · A1 — Sinh tồn & Âm thanh gốc',
            '4 Học phần · 28 bài rèn sâu (325 từ A1 thuần · 7 Ngữ pháp ≥ 80% · 6 Đọc · Viết & Nói Micro)',
            'Lấy lại gốc từ con số 0 qua 4 học phần liên hoàn: 325 từ vựng A1 thuần (13 bộ cơ bản), tách âm cuối, 7 chuyên đề ngữ pháp nền và 6 bài đọc hiểu đời sống.',
            ['Học phần 1 · 325 Từ vựng A1 Thuần & Âm thanh nền', 'Học phần 2 · 7 Chuyên đề Ngữ pháp Nền (≥ 80%)', 'Học phần 3 · Nghe sâu, Chép & 6 Bài Đọc A1', 'Học phần 4 · Recall Từ vựng A1, SRS & Capstone 25 câu'],
            [
                v(1, 'cefr_a1_vocab', 'Từ Vựng Gia Đình, Thời Gian, Trường Học & Nghề Nghiệp A1 (100 từ)', 'Học IPA, nghĩa và ví dụ 4 bộ từ A1 thuần nền tảng thiết yếu mỗi ngày.', ['A1 · Family, Friends & People', 'A1 · Numbers, Time & Calendar', 'A1 · School & Classroom Basics', 'A1 · Jobs & Occupations']),
                v(1, 'cefr_a1_vocab2', 'Từ Vựng Sinh Hoạt, Nhà Cửa, Ẩm Thực & Đường Phố A1 (125 từ)', 'Mở rộng vốn từ ăn uống, đồ đạc, quần áo, nếp sinh hoạt và đường phố quanh bạn.', ['Daily Routines & Home (A1)', 'A1 · Food, Drinks & Groceries', 'A1 · Clothes, Colors & Appearance', 'A1 · House, Rooms & Furniture', 'A1 · City Places & Directions']),
                v(1, 'cefr_a1_vocab3', 'Từ Vựng Sở Thích, Thiên Nhiên, Cảm Xúc & Động Từ Gốc A1 (100 từ)', 'Hoàn tất trọn bộ 325 từ vựng cơ bản CEFR A1 thuần qua thẻ + ví dụ.', ['A1 · Hobbies, Sports & Free Time', 'A1 · Animals, Plants & Nature', 'A1 · Feelings & Everyday Adjectives', 'A1 · Essential Action Verbs']),
                a(1, 'cefr_a1_audio', 'Audio Studio A1 · Đợt 1 (8 bài chậm 0.8x)', 'Nghe tách âm bản xứ chậm rõ và làm Smart Cloze + Quiz.', 8),
                d(1, 'cefr_a1_listen', 'Chép Chính Tả Sửa Âm Cuối · Đợt 1 (10 câu)', 'Chép sáng chữ để khắc phục lỗi mất âm gió /s/, /ed/.', 10),
                lp(1, 'cefr_a1_listen_p1', 1, 6, 'Nghe Mô Tả Tranh Cơ Bản (Part 1)', 'Nhận diện chủ thể và hành động cơ bản trong 6 tranh chuẩn.', 6),

                g(2, 'cefr_a1_gram', 'nouns-and-noun-phrases', 'Danh từ & Cụm N', 'Chuyên đề 1: Danh từ & Cụm danh từ', 'Phân biệt danh từ đếm được, không đếm được và hậu tố danh từ (≥ 80%).'),
                g(2, 'cefr_a1_gram_poss', 'possessive-nouns', 'Sở hữu cách (\'s)', 'Chuyên đề 2: Sở hữu cách (\'s / s\' / of)', 'Làm chủ quy tắc đặt \'s hay dấu phẩy và cấu trúc sở hữu kép (≥ 80%).'),
                g(2, 'cefr_a1_gram_pron', 'pronouns-reflexive-possessive', 'Đại từ', 'Chuyên đề 3: Đại từ Nhân xưng, Sở hữu & Phản thân', 'Dùng chính xác chủ ngữ, tân ngữ và đại từ phản thân (≥ 80%).'),
                g(2, 'cefr_a1_gram_art', 'articles-and-quantifiers', 'Mạo từ & Lượng từ', 'Chuyên đề 4: Mạo từ A / An / The & Lượng từ', 'Nắm quy tắc xác định và lượng từ cơ bản (≥ 80%).'),
                g(2, 'cefr_a1_gram_pres', 'present-tenses', 'Thì hiện tại', 'Chuyên đề 5: Thì Hiện tại đơn & Tiếp diễn', 'Chia động từ chuẩn theo chủ ngữ và dấu hiệu thời gian (≥ 80%).'),
                g(2, 'cefr_a1_gram_end', 'spelling-pronunciation-endings', 'Đuôi -s/-ed/-ing', 'Chuyên đề 6: Quy tắc thêm đuôi -s/-es/-ed/-ing & Phát âm', 'Chốt chuẩn chính tả và phát âm /s/-/z/-/ɪz/ và /t/-/d/-/ɪd/ (≥ 80%).'),
                g(2, 'cefr_a1_gram_prep', 'prepositions-time-place', 'Giới từ in/on/at', 'Chuyên đề 7: Giới từ Thời gian & Nơi chốn (in/on/at/by)', 'Phân biệt in / on / at trong văn cảnh đời sống và công sở (≥ 80%).'),
                rd(2, 'cefr_a1_gram_mix', 5, 'word_form', 10, 1, 'Part 5 · 10 câu', 'Luyện Nhanh Nhận Diện Từ Loại Nền (10 câu)', 'Áp dụng ngay kiến thức 7 chuyên đề vào câu hỏi Part 5.'),

                a(3, 'cefr_a1_audio2', 'Audio Studio A1 · Đợt 2 (16 bài tích lũy)', 'Tăng phản xạ nghe hội thoại ngắn theo ngữ cảnh đời sống.', 16),
                d(3, 'cefr_a1_listen2', 'Chép Chính Tả Sửa Âm Cuối · Đợt 2 (25 câu)', 'Gõ lại câu ngắn nghe được không sót mạo từ và đuôi động từ.', 25),
                rd(3, 'cefr_a1_read', 7, 'cefr_a1', 6, 1, '6 Bài đọc · ≥ 70%', 'Đọc Hiểu Đời Sống & Ghi Chú Ngắn A1 (6 bài)', 'Đọc trọn 6 bài đời sống chuẩn A1 + tự động đối chiếu dẫn chứng (≥ 70%).'),
                a(3, 'cefr_a1_audio3', 'Audio Studio A1 · Đợt 3 (25 bài tích lũy)', 'Hoàn tất chặng nghe 25/60 bài hội thoại chuẩn A1.', 25),
                d(3, 'cefr_a1_listen3', 'Chép Chính Tả Sửa Âm Cuối · Đợt 3 (40 câu)', 'Hoàn thành 40 câu chép tách âm để chắc phản xạ nghe viết.', 40),
                lp(3, 'cefr_a1_listen_p2', 2, 6, 'Nghe Hỏi – Đáp Phản Xạ Nhanh (Part 2)', 'Bắt từ để hỏi Wh-questions và loại bẫy đồng âm cơ bản.', 6),
                rd(3, 'cefr_a1_read_p5', 5, 'tenses_voice', 10, 1, 'Part 5 · Thì', 'Thực Hành Chia Thì Cơ Bản (10 câu)', 'Củng cố phản xạ chọn thì Hiện tại trong đề đọc.'),
                wr(3, 'cefr_a1_write', 'Luyện Viết Câu Ngắn & Thói Quen A1 (Rubric)', 'Viết đoạn 25–55 từ giới thiệu bản thân / hẹn đồng nghiệp (≥ 65 điểm).'),
                sp(3, 'cefr_a1_speak', 'Luyện Nói Bật Âm Cuối & Số Đếm A1 (Micro)', 'Thu âm qua Micro thật các câu ngắn & nghe lại tự chỉnh âm.'),

                v(4, 'cefr_a1_recall1', 'Kiểm Tra Recall Từ Vựng A1 · Vòng 1 (≥ 80%)', 'Phải đạt qua tab Quiz hoặc Gõ chính tả cho 7 bộ từ A1 đầu tiên.', ['A1 · Family, Friends & People', 'A1 · Numbers, Time & Calendar', 'A1 · School & Classroom Basics', 'A1 · Jobs & Occupations', 'Daily Routines & Home (A1)', 'A1 · Food, Drinks & Groceries', 'A1 · City Places & Directions'], true),
                v(4, 'cefr_a1_recall2', 'Kiểm Tra Recall Từ Vựng A1 · Vòng 2 (≥ 80%)', 'Kiểm tra nhớ mặt chữ và ngữ cảnh qua Quiz / Chính tả cho 6 bộ từ A1 còn lại.', ['A1 · Clothes, Colors & Appearance', 'A1 · House, Rooms & Furniture', 'A1 · Hobbies, Sports & Free Time', 'A1 · Animals, Plants & Nature', 'A1 · Feelings & Everyday Adjectives', 'A1 · Essential Action Verbs'], true),
                rd(4, 'cefr_a1_read_p6', 6, 'notice_memo', 1, 1, 'Đọc đoạn ngắn', 'Đọc Hiểu Thông Báo Nội Bộ Ngắn (Part 6)', 'Hoàn thành 1 thông báo ngắn chuẩn cấu trúc câu A1.'),
                srs(4, 'cefr_a1_srs', 'Dọn Sạch Câu Sai SRS Chương A1', 'Ôn lại toàn bộ câu nghe/đọc từng làm sai trước khi thi tốt nghiệp bậc.'),
                cap(4, 'cefr_a1_capstone', 'Capstone · 25 câu', 'Thi Tốt Nghiệp Chương A1 → Mở Bậc A2', 'Đề tổng hợp 25 câu (Nghe + Ngữ pháp + Đọc hiểu · 25 phút · đạt ≥ 75%).')
            ]),

        mk('A2', 2, 'Chương II · A2 — Giao tiếp Đời sống & Nối âm',
            '4 Học phần · 29 bài rèn sâu (+505 từ A2 thuần → 830 từ · 9 Ngữ pháp · 8 Đọc · Viết & Nói A2)',
            'Nhận diện nối âm tự nhiên, làm chủ 505 từ giao tiếp A2 thuần (20 bộ), thì quá khứ/tương lai/so sánh, 9 chuyên đề ngữ pháp A2 và 8 bài đọc đời sống.',
            ['Học phần 1 · 505 Từ vựng A2 Thuần & Nghe Nối âm', 'Học phần 2 · 9 Chuyên đề Ngữ pháp A2 (≥ 80%)', 'Học phần 3 · Nghe 40, Chép 60 & 8 Bài Đọc A2', 'Học phần 4 · Recall 505 Từ A2, SRS & Capstone 25 câu'],
            [
                v(1, 'cefr_a2_vocab', 'Từ Vựng Giao Tiếp, Thanh Toán, Bưu Điện & Lịch Hẹn A2 (150 từ)', 'Làm chủ gọi điện, thanh toán, gửi hàng, lịch họp cơ bản và phản hồi đơn hàng.', ['A2 · Phone Calls & Messaging', 'A2 · Banking, Cash & Payments', 'A2 · Post Office & Delivery', 'A2 · Workplace Meetings & Schedules', 'A2 · Internet, Apps & Online Safety', 'A2 · Complaints, Returns & Refunds']),
                v(1, 'cefr_a2_vocab2', 'Từ Vựng Sức Khỏe, Bếp Núc, Thời Trang & Cộng Đồng A2 (175 từ)', 'Mở rộng vốn từ thời tiết, y tế, nấu ăn, việc nhà, thời trang và môi trường.', ['Weather, Health & Body (A2)', 'A2 · Cooking & Kitchen Tools', 'A2 · Fitness & Healthy Living', 'A2 · Household Chores & Repairs', 'A2 · Community & Neighborhood', 'A2 · Fashion, Sizes & Materials', 'A2 · Environment & Recycling Basics']),
                v(1, 'cefr_a2_vocab3', 'Từ Vựng Du Lịch, Học Tập, Tính Cách & Cụm Động Từ A2 (180 từ)', 'Chinh phục lễ hội, dã ngoại, học tập, từ nối cơ bản và cụm động từ thường nhật.', ['A2 · Holidays, Seasons & Events', 'A2 · Weekend Trips & Sightseeing', 'A2 · Study Skills & Examinations', 'A2 · Music, Books & Media', 'A2 · Personality & Personal Skills', 'A2 · Connectors, Time & Frequency', 'A2 · Everyday Phrasal & Action Verbs']),
                a(1, 'cefr_a2_audio', 'Audio Studio A2 · Đợt 1 (12 bài nối âm)', 'Nghe bắt số liệu, giờ hẹn và hội thoại đời sống tốc độ vừa.', 12),
                d(1, 'cefr_a2_listen', 'Chép Chính Tả Nối Âm · Đợt 1 (15 câu)', 'Gõ lại câu nối âm tự nhiên và kiểm tra lỗi từng ký tự.', 15),
                lp(1, 'cefr_a2_listen_p1', 1, 6, 'Nghe Tranh Tĩnh & Động Nâng Cao (Part 1)', 'Phân biệt trạng thái being và hành động chủ động.', 6),

                g(2, 'cefr_a2_gram', 'past-tenses', 'Thì quá khứ', 'Chuyên đề 1: Quá khứ đơn & Quá khứ tiếp diễn', 'Phân biệt mốc thời gian quá khứ và hành động xen ngang (≥ 80%).'),
                g(2, 'cefr_a2_gram_fut', 'future-tenses', 'Thì tương lai', 'Chuyên đề 2: Tương lai đơn & Tương lai gần', 'Diễn đạt kế hoạch, lịch trình và lời hứa trong công việc (≥ 80%).'),
                g(2, 'cefr_a2_gram_adj', 'adjectives-ing-ed', 'Tính từ -ing/-ed', 'Chuyên đề 3: Tính từ & Phân từ đuôi -ing / -ed', 'Tránh bẫy tính từ chỉ cảm xúc vs bản chất sự vật (≥ 80%).'),
                g(2, 'cefr_a2_gram_adv', 'adverbs-and-positions', 'Trạng từ', 'Chuyên đề 4: Trạng từ & 4 Vị trí đứng chuẩn', 'Đặt đúng trạng từ bổ nghĩa cho động từ và tính từ (≥ 80%).'),
                g(2, 'cefr_a2_gram_wf', 'word-formations-and-forms', 'Word Forms', 'Chuyên đề 5: Cấu tạo từ & Hình thức của Từ (Word Forms)', 'Nhận diện hậu tố Danh/Động/Tính/Trạng và tiền tố phủ định (≥ 80%).'),
                g(2, 'cefr_a2_gram_mod', 'modal-verbs', 'Modal Verbs', 'Chuyên đề 6: Động từ khuyết thiếu (can/must/should/may)', 'Nắm sắc thái bắt buộc, đề nghị và dự đoán (≥ 80%).'),
                g(2, 'cefr_a2_gram_comp', 'comparisons-equal-higher-superlative', 'So sánh', 'Chuyên đề 7: So sánh bằng, hơn & nhất', 'Chốt nhanh dấu hiệu than, as...as, the -est (≥ 80%).'),
                g(2, 'cefr_a2_gram_sent', 'sentence-types-exclamations', 'Loại câu & Cảm thán', 'Chuyên đề 8: Các loại Câu, Mệnh lệnh, Cảm thán & Trật tự từ', 'Nắm câu mệnh lệnh, cảm thán What/How và trật tự từ chuẩn (≥ 80%).'),
                g(2, 'cefr_a2_gram_vtype', 'verb-types-and-transitivity', 'Nội/Ngoại động từ', 'Chuyên đề 9: Phân loại Động từ & Nội/Ngoại động từ', 'Phân biệt động từ có/không tân ngữ trước khi học To-V và Câu bị động (≥ 80%).'),
                rd(2, 'cefr_a2_gram_mix', 5, 'prep_conj', 10, 2, 'Part 5 · 10 câu', 'Luyện Nhanh Giới Từ & So Sánh Part 5 (10 câu)', 'Thực hành kết hợp câu 10 câu chọn nhanh.'),

                a(3, 'cefr_a2_audio2', 'Audio Studio A2 · Đợt 2 (26 bài tích lũy)', 'Luyện bắt ý chính đoạn hội thoại giao tiếp dài hơn.', 26),
                d(3, 'cefr_a2_listen2', 'Chép Chính Tả Nối Âm · Đợt 2 (35 câu)', 'Xử lý nối âm phụ âm - nguyên âm tốc độ tự nhiên.', 35),
                a(3, 'cefr_a2_audio3', 'Audio Studio A2 · Đợt 3 (40 bài tích lũy)', 'Hoàn tất 40/108 bài nghe giao tiếp đời sống A2.', 40),
                d(3, 'cefr_a2_listen3', 'Chép Chính Tả Nối Âm · Đợt 3 (60 câu)', 'Hoàn thành 60 câu chép nối âm chuẩn A2.', 60),
                rd(3, 'cefr_a2_read', 7, 'cefr_a2', 8, 2, '8 Bài đọc · ≥ 70%', 'Đọc Hiểu Tin Tức Cộng Đồng & Đời Sống A2 (8 bài)', 'Đọc trọn 8 bài đời sống chuẩn A2 và đối chiếu dẫn chứng (≥ 70%).'),
                lp(3, 'cefr_a2_listen_p2', 2, 8, 'Nghe Hỏi – Đáp Gián Tiếp (Part 2 · 8 câu)', 'Làm quen câu trả lời không chứa Yes/No hoặc hỏi ngược lại.', 8),
                wr(3, 'cefr_a2_write', 'Luyện Viết Email & Phản Hồi Dịch Vụ A2 (Rubric)', 'Viết email 45–85 từ xin dời lịch họp hoặc báo thiếu hàng (≥ 65 điểm).'),
                sp(3, 'cefr_a2_speak', 'Luyện Nói Nối Âm & Ngữ Điệu Hỏi A2 (Micro)', 'Thu âm Micro luyện nối cụm âm & lên/xuống giọng tự nhiên.'),

                v(4, 'cefr_a2_recall1', 'Kiểm Tra Recall Từ Vựng A2 · Vòng 1 (≥ 80%)', 'Vượt bài Quiz hoặc Chính tả cho 10 bộ Giao tiếp, Thanh toán, Bếp & Sức khỏe A2.', ['Weather, Health & Body (A2)', 'A2 · Phone Calls & Messaging', 'A2 · Banking, Cash & Payments', 'A2 · Post Office & Delivery', 'A2 · Cooking & Kitchen Tools', 'A2 · Fitness & Healthy Living', 'A2 · Household Chores & Repairs', 'A2 · Community & Neighborhood', 'A2 · Internet, Apps & Online Safety', 'A2 · Workplace Meetings & Schedules'], true),
                v(4, 'cefr_a2_recall2', 'Kiểm Tra Recall Từ Vựng A2 · Vòng 2 (≥ 80%)', 'Vượt bài Quiz hoặc Chính tả cho 10 bộ Du lịch, Học tập, Thời trang & Phrasal A2.', ['A2 · Holidays, Seasons & Events', 'A2 · Study Skills & Examinations', 'A2 · Weekend Trips & Sightseeing', 'A2 · Complaints, Returns & Refunds', 'A2 · Fashion, Sizes & Materials', 'A2 · Music, Books & Media', 'A2 · Environment & Recycling Basics', 'A2 · Personality & Personal Skills', 'A2 · Connectors, Time & Frequency', 'A2 · Everyday Phrasal & Action Verbs'], true),
                rd(4, 'cefr_a2_read_p6', 6, 'email_letter', 2, 2, 'Email · Part 6', 'Đọc Hiểu Email Thương Mại A2 (2 đoạn)', 'Hoàn thành thư trao đổi đặt hàng và lịch hẹn.'),
                srs(4, 'cefr_a2_srs', 'Dọn Sạch Câu Sai SRS Chương A2', 'Xử lý sạch các câu nghe/đọc sai tích lũy trong Chương 2.'),
                cap(4, 'cefr_a2_capstone', 'Capstone · 25 câu', 'Thi Tốt Nghiệp Chương A2 → Mở Bậc B1', 'Đề tổng hợp 25 câu (Nghe + Ngữ pháp + Đọc hiểu · 25 phút · đạt ≥ 75%).')
            ]),

        mk('B1', 3, 'Chương III · B1 — Công việc, Mệnh đề & Paraphrase',
            '4 Học phần · 36 bài rèn sâu (900 từ B1 · 12 Ngữ pháp + Lỗi sai · 8 Đọc · Viết & Nói B1)',
            'Thành thạo 900 từ cốt lõi B1, 12 chuyên đề động từ/bị động/hoàn thành/hòa hợp S–V + Tìm lỗi sai, nghe 45 bài và 8 bài đọc hiểu B1.',
            ['Học phần 1 · 900 Từ vựng B1 (36 bộ từ & Collocations)', 'Học phần 2 · 12 Chuyên đề Ngữ pháp B1 + Tìm lỗi sai (≥ 80%)', 'Học phần 3 · Nghe 45 Audio, Chép 80 & 8 Đọc B1', 'Học phần 4 · Recall 36 bộ B1, SRS & Capstone 30 câu'],
            [
                v(1, 'cefr_b1_vocab', 'Nhân Sự, Tuyển Dụng & Phrasal Verbs I (6 bộ · 150 từ)', 'Hệ thống từ khóa tuyển dụng, đào tạo, làm việc nhóm và cụm động từ B1.', ['Job Advertising & Recruiting', 'Applying & Interviewing', 'Hiring & Training', 'Team Collaboration', 'Customer Service', 'Core Phrasal Verbs I (B1)']),
                v(1, 'cefr_b1_vocab_hr', 'Học Đường, Tài Chính, Y Tế & Nhà Ở B1 (6 bộ · 150 từ)', 'Từ vựng đời sống trưởng thành B1, môi trường, đồng nghĩa THPT và sức khỏe.', ['Environment & Community Life (B1)', 'High-School Synonyms & Word Choice (B1+)', 'B1 · Academic & University Campus', 'B1 · Personal Finance & Consumer Decisions', 'B1 · Health, Nutrition & Medicine', 'B1 · Housing, Renting & Utilities']),
                v(1, 'cefr_b1_vocab2', 'Công Nghệ, Truyền Thông & Cộng Đồng B1 (6 bộ · 150 từ)', 'Từ khóa thói quen số, báo chí bày tỏ quan điểm, du lịch và làm việc từ xa.', ['B1 · Travel Experiences & Culture', 'B1 · Technology, Gadgets & Digital Habits', 'B1 · Media, News & Opinion Writing', 'B1 · Society, Volunteer & Civic Life', 'B1 · Travel Problems & Emergency Prep', 'B1 · Workplace Productivity & Remote Tools']),
                v(1, 'cefr_b1_vocab3', 'Dịch Vụ, Liên Kết Văn Bản & Đô Thị B1 (6 bộ · 150 từ)', 'Sở thích thể thao, quyền lợi tiêu dùng, từ nối viết luận và giao thông công cộng.', ['B1 · Hobbies, Sports Mastery & Outdoor Life', 'B1 · Consumer Rights, Quality & Services', 'B1 · Grammar & Writing Connectors (B1)', 'B1 · Hospitality, Events & Catering', 'B1 · Public Transit, Commutes & Roads', 'B1 · Urban Nature, Weather & Parks']),
                v(1, 'cefr_b1_vocab4', 'Thư Tín, Tư Duy Học Tập & Bán Lẻ B1 (6 bộ · 150 từ)', 'Email lịch sự, kỹ năng đọc phản biện, nghệ thuật, ngân hàng và cụm giới từ II.', ['B1 · Workplace Emails & Polite Requests', 'B1 · Learning Strategies & Critical Thinking', 'B1 · Arts, Theater & Museum Appreciation', 'B1 · Retail, Promotions & Store Displays', 'B1 · Banking, Cards & Budgeting', 'B1 · Phrasal Verbs & Prepositional Pairs II']),
                v(1, 'cefr_b1_vocab5', 'Collocations, Khoa Học & Văn Hóa Ẩm Thực B1 (6 bộ · 150 từ)', 'Cụm make/do/take, kiến trúc phố thị, an toàn điện nước, khoa học và nấu ăn.', ['B1 · Collocations: Make, Do & Take', 'B1 · Describing Cities, Architecture & Traffic', 'B1 · Home Safety, Electricity & Water Care', 'B1 · Career Growth, Skills & Networking', 'B1 · Science, Observation & Lab Basics', 'B1 · Food Culture, Markets & Cooking Science']),
                a(1, 'cefr_b1_audio', 'Audio Studio B1 · Đợt 1 (15 bài công sở)', 'Nghe hội thoại dài 12–18 từ, bắt thông tin gián tiếp.', 15),
                d(1, 'cefr_b1_listen', 'Chép Chính Tả Trí Nhớ Ngắn · Đợt 1 (20 câu)', 'Gõ câu hoàn chỉnh tăng trí nhớ đệm khi nghe hội thoại dài.', 20),
                lp(1, 'cefr_b1_listen_p2', 2, 8, 'Nghe Hỏi – Đáp Bẫy Phủ Định & Đuôi (Part 2)', 'Xử lý bẫy câu hỏi phủ định và câu hỏi đuôi tốc độ vừa.', 8),

                g(2, 'cefr_b1_gram', 'to-infinitive-and-bare-v', 'To-V / Bare-V', 'Chuyên đề 1: Động từ nguyên mẫu (To-V & Bare-V)', 'Phân biệt To-V vs Bare-V + bài Tìm lỗi sai (≥ 80%).'),
                g(2, 'cefr_b1_gram_ger', 'gerunds-v-ing', 'Gerund V-ing', 'Chuyên đề 2: Danh động từ (Gerund V-ing)', 'Làm chủ V-ing sau động từ/giới từ + Tìm lỗi sai (≥ 80%).'),
                g(2, 'cefr_b1_gram_perf', 'perfect-tenses', 'Thì hoàn thành', 'Chuyên đề 3: Các thì Hoàn thành', 'Phân biệt HTHT/QKHT/TLHT + Tìm lỗi sai (≥ 80%).'),
                g(2, 'cefr_b1_gram_pperf', 'past-perfect-tenses', 'QK Hoàn thành', 'Chuyên đề 4: Quá khứ Hoàn thành & QK Hoàn thành Tiếp diễn', 'Làm chủ had V3 / had been V-ing trước một mốc quá khứ (≥ 80%).'),
                g(2, 'cefr_b1_gram_fperf', 'future-perfect-continuous-tenses', 'TL Tiếp diễn & HT', 'Chuyên đề 5: Tương lai Tiếp diễn, TL Hoàn thành & TL HTTD', 'Chia đúng will be V-ing / will have V3 theo mốc tương lai (≥ 80%).'),
                g(2, 'cefr_b1_gram_pas', 'passive-voice', 'Câu bị động', 'Chuyên đề 6: Câu Bị động (Passive Voice)', 'Chốt nhanh be + V3/ed mọi thì + Tìm lỗi sai (≥ 80%).'),
                g(2, 'cefr_b1_gram_sva', 'subject-verb-agreement', 'Hòa hợp S–V', 'Chuyên đề 7: Hòa hợp Chủ ngữ & Động từ', 'Chống bẫy cụm giới từ xen giữa + Tìm lỗi sai (≥ 80%).'),
                g(2, 'cefr_b1_gram_qty', 'expressions-of-quantity', 'Số lượng (Ch.8)', 'Chuyên đề 8: Sự diễn tả về Số lượng (Some/Any, Few/Little, Each/Every)', 'Xử lý bẫy a number of vs the number of, a great deal of & neither/none (≥ 80%).'),
                g(2, 'cefr_b1_gram_prep', 'prepositions-after-words', 'Giới từ sau Adj/N/V', 'Chuyên đề 9: Giới từ theo sau Tính từ, Danh từ & Động từ', 'Thuộc lòng collocation giới từ chuẩn xác: comply with, proficient in (≥ 80%).'),
                g(2, 'cefr_b1_gram_cconj', 'coordinating-correlative-conjunctions', 'Liên từ song hành', 'Chuyên đề 10: Liên từ Kết hợp & Tương quan', 'Dùng chuẩn both...and, neither...nor + Tìm lỗi sai (≥ 80%).'),
                g(2, 'cefr_b1_gram_sconj', 'subordinating-conjunctions', 'Liên từ phụ thuộc', 'Chuyên đề 11: Liên từ Phụ thuộc vs Giới từ', 'Phân biệt Although/Despite + Tìm lỗi sai (≥ 80%).', true),
                g(2, 'cefr_b1_gram_tag', 'tag-questions', 'Câu hỏi đuôi', 'Chuyên đề 12: Câu hỏi đuôi & 14 Ngoại lệ (Tag Questions)', 'Xử lý chuẩn Let\'s, I am, phủ định ẩn và đảo trợ động từ (≥ 80%).'),
                rd(2, 'cefr_b1_gram_mix', 5, 'tenses_voice', 12, 3, 'Part 5 · 12 câu', 'Tổng Ôn Ngữ Pháp B1 Tốc Độ (12 câu)', 'Kiểm tra hỗn hợp chia thì, bị động và hòa hợp S–V.'),

                a(3, 'cefr_b1_audio2', 'Audio Studio B1 · Đợt 2 (30 bài tích lũy)', 'Luyện nghe không tua liên tục các đoạn trao đổi đa chủ đề.', 30),
                d(3, 'cefr_b1_listen2', 'Chép Chính Tả Trí Nhớ Ngắn · Đợt 2 (50 câu)', 'Chính xác mạo từ, giới từ và liên từ trong câu dài.', 50),
                a(3, 'cefr_b1_audio3', 'Audio Studio B1 · Đợt 3 (45 bài tích lũy)', 'Hoàn tất 45/109 bài nghe tốc độ tự nhiên B1.', 45),
                d(3, 'cefr_b1_listen3', 'Chép Chính Tả Trí Nhớ Ngắn · Đợt 3 (80 câu)', 'Hoàn thành 80 câu chép trí nhớ ngắn hạn.', 80),
                lp(3, 'cefr_b1_listen_p3', 3, 3, 'Nghe Hội Thoại 3 Câu Hỏi (Part 3 · 3 cụm)', 'Bắt Paraphrasing giữa lời thoại và đáp án.', 3),
                rd(3, 'cefr_b1_read', 7, 'cefr_b1', 8, 3, '8 Bài đọc · ≥ 75%', 'Đọc Hiểu Xã Hội, Giáo Dục & Đời Sống B1 (8 bài)', 'Đọc trọn 8 bài phân tích chuẩn B1 và đối chiếu câu dẫn chứng (≥ 75%).'),
                rd(3, 'cefr_b1_read_p6', 6, 'sentence_insertion', 2, 3, 'Chèn câu · Part 6', 'Điền Nguyên Câu Vào Đoạn Văn B1 (2 đoạn)', 'Nắm mạch liên kết giữa các câu trong đoạn.'),
                wr(3, 'cefr_b1_write', 'Luyện Viết Đoạn Đề Xuất & Thư Góp Ý B1 (Rubric)', 'Viết đoạn 80–130 từ dùng từ nối mạch lạc (≥ 65 điểm Rubric).'),
                sp(3, 'cefr_b1_speak', 'Luyện Nói Thuyết Trình & Quan Điểm B1 (Micro)', 'Thu âm Micro báo cáo tiến độ & giữ nhịp mệnh đề phụ thuộc (0% AI).'),

                v(4, 'cefr_b1_recall1', 'Kiểm Tra Recall Từ Vựng B1 · Vòng 1 (18 bộ · ≥ 80%)', 'Đạt ≥ 80% Quiz/Chính tả 18 bộ đầu (Nhân sự, Học đường, Công nghệ, Truyền thông).', ['Job Advertising & Recruiting', 'Applying & Interviewing', 'Hiring & Training', 'Team Collaboration', 'Customer Service', 'Core Phrasal Verbs I (B1)', 'Environment & Community Life (B1)', 'High-School Synonyms & Word Choice (B1+)', 'B1 · Academic & University Campus', 'B1 · Personal Finance & Consumer Decisions', 'B1 · Health, Nutrition & Medicine', 'B1 · Housing, Renting & Utilities', 'B1 · Travel Experiences & Culture', 'B1 · Technology, Gadgets & Digital Habits', 'B1 · Media, News & Opinion Writing', 'B1 · Society, Volunteer & Civic Life', 'B1 · Travel Problems & Emergency Prep', 'B1 · Workplace Productivity & Remote Tools'], true),
                v(4, 'cefr_b1_recall2', 'Kiểm Tra Recall Từ Vựng B1 · Vòng 2 (18 bộ · ≥ 80%)', 'Đạt ≥ 80% Quiz/Chính tả 18 bộ còn lại (Đô thị, Dịch vụ, Ngân hàng, Khoa học, Ẩm thực).', ['B1 · Hobbies, Sports Mastery & Outdoor Life', 'B1 · Consumer Rights, Quality & Services', 'B1 · Grammar & Writing Connectors (B1)', 'B1 · Hospitality, Events & Catering', 'B1 · Public Transit, Commutes & Roads', 'B1 · Urban Nature, Weather & Parks', 'B1 · Workplace Emails & Polite Requests', 'B1 · Learning Strategies & Critical Thinking', 'B1 · Arts, Theater & Museum Appreciation', 'B1 · Retail, Promotions & Store Displays', 'B1 · Banking, Cards & Budgeting', 'B1 · Phrasal Verbs & Prepositional Pairs II', 'B1 · Collocations: Make, Do & Take', 'B1 · Describing Cities, Architecture & Traffic', 'B1 · Home Safety, Electricity & Water Care', 'B1 · Career Growth, Skills & Networking', 'B1 · Science, Observation & Lab Basics', 'B1 · Food Culture, Markets & Cooking Science'], true),
                rd(4, 'cefr_b1_read_p7', 7, 'single_passage', 2, 3, 'Single · Part 7', 'Đọc Hiểu Đoạn Đơn Chuẩn B1 (2 bài)', 'Rèn tốc độ đọc quét thông tin chi tiết & câu suy luận.'),
                srs(4, 'cefr_b1_srs', 'Dọn Sạch Câu Sai SRS Chương B1', 'Ôn dứt điểm các câu sai B1 trong sổ SRS.'),
                cap(4, 'cefr_b1_capstone', 'Capstone · 30 câu', 'Thi Tốt Nghiệp Chương B1 → Mở Bậc B2', 'Đề tổng hợp 30 câu (Nghe Part 3 + Part 5 + Đọc hiểu · 30 phút · đạt ≥ 75%).')
            ]),

        mk('B2', 4, 'Chương IV · B2 — Thảo luận Tốc độ thực & Câu phức',
            '4 Học phần · 36 bài rèn sâu (1.020 từ B2 · 11 Ngữ pháp + Lỗi sai · 10 Đọc B2 + Viết & Nói B2)',
            'Hoàn tất mốc 3.000+ từ vựng cốt lõi A1–B2, làm chủ 11 chuyên đề mệnh đề/điều kiện/cầu khiến + Tìm lỗi sai và 10 bài đọc B2.',
            ['Học phần 1 · 1.020 Từ vựng B2 (40 bộ chuyên sâu)', 'Học phần 2 · 11 Chuyên đề B2 + Tìm lỗi sai (≥ 80%)', 'Học phần 3 · Nghe 45 Audio 1.15x, 10 Đọc B2 & Đọc Đôi', 'Học phần 4 · Recall 40 bộ B2, SRS & Capstone 35 câu'],
            [
                v(1, 'cefr_b2_vocab', 'Hợp Đồng, Tiếp Thị, Giao Nhận & R&D (6 bộ · 150 từ)', 'Từ vựng điều khoản thỏa thuận, tiếp thị, giao nhận và phát triển sản phẩm.', ['Contracts', 'Marketing', 'Business Planning', 'Shipping & Receiving', 'Invoices & Billing', 'Product Development']),
                v(1, 'cefr_b2_vocab2', 'Sản Xuất, Kiểm Định, Kho Vận & Quy Chế (7 bộ · 175 từ)', 'Vận hành nhà máy, QA/QC, kho vận, collocations B2+ và điều khoản bảo hành.', ['Manufacturing', 'Quality Control', 'Warehouse Operations', 'Inventory Management', 'Academic & Research Collocations (B2+)', 'Company Regulations', 'Warranties']),
                v(1, 'cefr_b2_vocab3', 'Dự Án, Đàm Phán, Thương Mại & Luật Doanh Nghiệp (7 bộ · 175 từ)', 'Quản trị rủi ro, đấu thầu, an ninh mạng từ xa và thử nghiệm kỹ thuật.', ['B2 · Project Management & Risk Control', 'B2 · Negotiations, Tenders & Bids', 'B2 · Supply Chain & Global Trade', 'B2 · Brand Strategy & Advertising', 'B2 · Corporate Law & Ethics', 'B2 · Remote Operations & Cybersecurity', 'B2 · Engineering, Specs & Testing']),
                v(1, 'cefr_b2_vocab4', 'Hạ Tầng Đô Thị, Khoa Học Môi Trường & Y Tế Công (7 bộ · 175 từ)', 'Quy hoạch giao thông, nghiên cứu giáo dục, y tế, báo chí và lãnh đạo nhóm.', ['B2 · Urban Infrastructure & Transit Systems', 'B2 · Environmental Science & Policy', 'B2 · Education Research & Evaluation', 'B2 · Public Health & Hospital Systems', 'B2 · Media Analysis & Critical Reading', 'B2 · Workplace Leadership & Coaching', 'B2 · Customer Experience & Data Metrics']),
                v(1, 'cefr_b2_vocab5', 'Bất Động Sản, Năng Lượng & Từ Dễ Nhầm B2 (7 bộ · 175 từ)', 'Định giá thuê mặt bằng, lưới điện sạch, thành ngữ B2, giới từ chính xác và False Friends.', ['B2 · Real Estate, Leases & Valuation', 'B2 · Energy Transition & Grid Storage', 'B2 · Academic Argument & Logic Connectors', 'B2 · Phrasal Verbs & Multi-Word Idioms II', 'B2 · Verb-Noun Business Collocations', 'B2 · Adjective-Preposition Precision Pairs', 'B2 · Confusable Pairs & False Friends (B2)']),
                v(1, 'cefr_b2_vocab6', 'Khoa Học Không Gian, Bảo Tồn, Bảo Hiểm & Sắc Thái Học Thuật (6 bộ · 170 từ)', 'Khám phá vũ trụ, kiến trúc di sản, dự báo bán lẻ, bảo hiểm và viết học thuật tinh tế.', ['B2 · Science Discovery & Space Observation', 'B2 · Architecture, Heritage & Design Ethics', 'B2 · Retail Analytics & Forecasting', 'B2 · Insurance, Claims & Risk Terms', 'B2 · International Events & Conferences', 'B2 · Academic Writing & Formal Nuance']),
                a(1, 'cefr_b2_audio', 'Audio Studio B2 · Đợt 1 (15 bài đa giọng)', 'Ẩn script luyện nghe mù hoàn toàn trước khi mở Smart Cloze.', 15),
                d(1, 'cefr_b2_listen', 'Chép Chính Tả Tốc Độ Cao · Đợt 1 (25 câu)', 'Chép chính xác đoạn hội thoại nhanh không sót trợ động từ.', 25),
                lp(1, 'cefr_b2_listen_p3', 3, 3, 'Nghe Hội Thoại Công Sở Tốc Độ Thực (Part 3)', 'Xử lý bẫy đổi ý phút chót và ý đồ người nói.', 3),

                g(2, 'cefr_b2_gram', 'sequence-of-tenses', 'Phối hợp thì', 'Chuyên đề 1: Sự Phối hợp thì (Sequence of Tenses)', 'Nguyên tắc lùi thì & mệnh đề thời gian + Tìm lỗi sai (≥ 80%).'),
                g(2, 'cefr_b2_gram_rel', 'relative-clauses', 'Mệnh đề quan hệ', 'Chuyên đề 2: Mệnh đề Quan hệ (Who/Which/Whose/Where)', 'Phân biệt dấu phẩy, giới từ + Tìm lỗi sai (≥ 80%).'),
                g(2, 'cefr_b2_gram_noun', 'noun-clauses', 'Mệnh đề danh ngữ', 'Chuyên đề 3: Mệnh đề Danh ngữ (What/Whether/That)', 'Nhận diện mệnh đề làm chủ-vị + Tìm lỗi sai (≥ 80%).'),
                g(2, 'cefr_b2_gram_advc', 'adverbial-clauses', 'Mệnh đề trạng ngữ', 'Chuyên đề 4: Mệnh đề Trạng ngữ nâng cao', 'Xử lý sắc thái nhượng bộ, điều kiện, mục đích + Tìm lỗi sai (≥ 80%).'),
                g(2, 'cefr_b2_gram_prr', 'clauses-purpose-reason-result', 'Mục đích–Kết quả–Lý do', 'Chuyên đề 5: Mục đích, Kết quả & Nguyên nhân (So/Such, Too/Enough)', 'Phân biệt so...that vs such...that, too/enough & due to (≥ 80%).'),
                g(2, 'cefr_b2_gram2', 'conditional-sentences', 'Câu điều kiện', 'Chuyên đề 6: Câu Điều kiện Loại 1–2–3 & Hỗn hợp', 'Cấu trúc điều kiện đảo ngữ & hỗn hợp + Tìm lỗi sai (≥ 80%).', true),
                g(2, 'cefr_b2_gram_wish', 'wish-if-only-would-rather', 'Wish / As if / Would rather', 'Chuyên đề 7: Câu ước (Wish / If only), As if & Would rather', 'Phân biệt câu ước hiện tại/quá khứ và cấu trúc giả định mong muốn (≥ 80%).'),
                g(2, 'cefr_b2_gram_aprep', 'advanced-toeic-prepositions', 'Giới từ nâng cao', 'Chuyên đề 8: Giới từ Thương mại & Học thuật', 'Phân biệt prior to, regarding, despite + Tìm lỗi sai (≥ 80%).', true),
                g(2, 'cefr_b2_gram_pv', 'phrasal-verbs', 'Cụm động từ', 'Chuyên đề 9: Cụm Động từ Thiết yếu (Phrasal Verbs)', 'Làm chủ sắc thái và tân ngữ tách/không tách của phrasal verbs (≥ 80%).'),
                g(2, 'cefr_b2_gram_caus', 'causative-structures', 'Cấu trúc cầu khiến', 'Chuyên đề 10: Cấu trúc Cầu khiến (Have/Get sth done)', 'Phân biệt chủ động (have sb do) vs bị động + Tìm lỗi sai (≥ 80%).'),
                g(2, 'cefr_b2_gram_link', 'linking-verbs', 'Linking Verbs', 'Chuyên đề 11: Động từ nối + Tính từ', 'Tránh bẫy trạng từ sau linking verbs + Tìm lỗi sai (≥ 80%).'),
                rd(2, 'cefr_b2_gram_mix', 5, 'prep_conj', 15, 4, 'Part 5 · 15 câu', 'Đua Tốc Độ 15 Câu Phức & Giới Từ B2', 'Áp lực đồng hồ giới hạn giờ chuẩn B2.'),

                a(3, 'cefr_b2_audio2', 'Audio Studio B2 · Đợt 2 (30 bài tích lũy)', 'Luyện nghe đa giọng US/UK/AU ở tốc độ 1.15x.', 30),
                d(3, 'cefr_b2_listen2', 'Chép Chính Tả Tốc Độ Cao · Đợt 2 (60 câu)', 'Hoàn thành 60 câu chép tốc độ cao.', 60),
                a(3, 'cefr_b2_audio3', 'Audio Studio B2 · Đợt 3 (45 bài tích lũy)', 'Hoàn tất 45/76 bài Audio tốc độ tự nhiên B2.', 45),
                d(3, 'cefr_b2_listen3', 'Chép Chính Tả Tốc Độ Cao · Đợt 3 (100 câu)', 'Hoàn thành 100 câu chép chính tả B2.', 100),
                lp(3, 'cefr_b2_listen_p4', 4, 3, 'Nghe Độc Thoại Thông Báo & Tin Tức (Part 4 Exam)', 'Chế độ thi thật 1 lượt nghe duy nhất.', 3),
                rd(3, 'cefr_b2_read', 7, 'cefr_b2', 10, 4, '10 Bài đọc · ≥ 75%', 'Đọc Hiểu Công Việc, Chính Sách & Phân Tích B2 (10 bài)', 'Đọc 10 bài phân tích chuyên sâu B2 kèm từ vựng chuẩn (≥ 75%).'),
                rd(3, 'cefr_b2_read_dbl', 7, 'double_passage', 3, 4, 'Double · ≥ 75%', 'Đọc Đối Chiếu Chuỗi 2 Văn Bản (Double)', 'Liên kết bảng số liệu và email phản hồi dưới áp lực giờ (≥ 75%).'),
                rd(3, 'cefr_b2_read_p6', 6, 'sentence_insertion', 3, 4, 'Part 6 · B2', 'Hoàn Thành Đoạn Văn Chèn Câu Nâng Cao (3 đoạn)', 'Chọn câu chuyển ý logic dưới áp lực thời gian.'),
                wr(3, 'cefr_b2_write', 'Luyện Viết Memo & Lập Luận B2 (Rubric)', 'Viết đoạn phân tích rủi ro hoặc nghị luận 110–170 từ (≥ 65 điểm Rubric).'),
                sp(3, 'cefr_b2_speak', 'Luyện Nói Đàm Phán & Số Liệu B2 (Micro)', 'Thu âm Micro thương lượng điều khoản & đọc tách chuỗi số liệu.'),

                v(4, 'cefr_b2_recall1', 'Kiểm Tra Recall Từ Vựng B2 · Vòng 1 (20 bộ · ≥ 80%)', 'Pass ≥ 80% qua Quiz/Chính tả 20 bộ Hợp đồng, Sản xuất, Dự án & Luật.', ['Contracts', 'Marketing', 'Business Planning', 'Shipping & Receiving', 'Invoices & Billing', 'Product Development', 'Manufacturing', 'Quality Control', 'Warehouse Operations', 'Inventory Management', 'Academic & Research Collocations (B2+)', 'Company Regulations', 'Warranties', 'B2 · Project Management & Risk Control', 'B2 · Negotiations, Tenders & Bids', 'B2 · Supply Chain & Global Trade', 'B2 · Brand Strategy & Advertising', 'B2 · Corporate Law & Ethics', 'B2 · Remote Operations & Cybersecurity', 'B2 · Engineering, Specs & Testing'], true),
                v(4, 'cefr_b2_recall2', 'Kiểm Tra Recall Từ Vựng B2 · Vòng 2 (20 bộ · ≥ 80%)', 'Pass ≥ 80% qua Quiz/Chính tả 20 bộ Khoa học, Đô thị, Sắc thái & Dễ nhầm.', ['B2 · Urban Infrastructure & Transit Systems', 'B2 · Environmental Science & Policy', 'B2 · Education Research & Evaluation', 'B2 · Public Health & Hospital Systems', 'B2 · Media Analysis & Critical Reading', 'B2 · Workplace Leadership & Coaching', 'B2 · Customer Experience & Data Metrics', 'B2 · Real Estate, Leases & Valuation', 'B2 · Energy Transition & Grid Storage', 'B2 · Academic Argument & Logic Connectors', 'B2 · Phrasal Verbs & Multi-Word Idioms II', 'B2 · Verb-Noun Business Collocations', 'B2 · Adjective-Preposition Precision Pairs', 'B2 · Confusable Pairs & False Friends (B2)', 'B2 · Science Discovery & Space Observation', 'B2 · Architecture, Heritage & Design Ethics', 'B2 · Retail Analytics & Forecasting', 'B2 · Insurance, Claims & Risk Terms', 'B2 · International Events & Conferences', 'B2 · Academic Writing & Formal Nuance'], true),
                rd(4, 'cefr_b2_read_p7s', 7, 'single_passage', 3, 4, 'Single · B2', 'Đọc Hiểu Suy Luận Đoạn Đơn Tốc Độ B2 (3 bài)', 'Luyện câu hỏi NOT true và câu hỏi ý đồ tác giả.'),
                srs(4, 'cefr_b2_srs', 'Dọn Sạch Câu Sai SRS Chương B2', 'Bắt buộc 0 câu sai còn tồn đọng trong SRS trước khi thi Capstone B2.'),
                cap(4, 'cefr_b2_capstone', 'Capstone · 35 câu', 'Thi Tốt Nghiệp Chương B2 → Mở Bậc C1', 'Đề tổng hợp 35 câu (Nghe 1 lượt + Part 5 + Double Passage · 35 phút · đạt ≥ 75%).')
            ]),

        mk('C1', 5, 'Chương V · C1 — Học thuật, Tài chính & Suy luận',
            '4 Học phần · 30 bài rèn sâu (425 từ C1 chuẩn · 5 Ngữ pháp + Lỗi sai · 6 Đọc Học thuật · Viết & Nói C1)',
            'Nâng cấp lên văn phong học thuật & tài chính: 425 từ C1 chuyên sâu (17 bộ chuẩn C1/học thuật), rút gọn mệnh đề, thức giả định, bài giảng C1 và đọc nghiên cứu khoa học.',
            ['Học phần 1 · 425 Từ vựng C1 (17 bộ Học thuật & Tài chính)', 'Học phần 2 · 5 Chuyên đề C1 + Tìm lỗi sai (≥ 80%)', 'Học phần 3 · Nghe Suy luận, Chép 80 & 6 Đọc Học thuật', 'Học phần 4 · Recall 17 bộ C1, SRS & Capstone 40 câu'],
            [
                v(1, 'cefr_c1_vocab', 'Môi Trường, Khí Hậu, Công Nghệ & Dữ Liệu C1 (5 bộ · 125 từ)', 'Collocations biến đổi khí hậu, AI đạo đức dữ liệu và phương pháp nghiên cứu.', ['VSTEP Environment & Climate', 'VSTEP Education & Technology', 'C1 · Macroeconomics & Central Banking', 'C1 · Academic Research & Empirical Methods', 'C1 · Climate Science & Carbon Systems']),
                v(1, 'cefr_c1_vocab2', 'Đầu Tư, Báo Cáo Tài Chính & Quản Trị C1 (4 bộ · 100 từ)', 'Vốn từ định giá cổ phiếu, báo cáo lợi nhuận, quản trị doanh nghiệp và chính sách công.', ['Investments', 'Financial Statements', 'C1 · Artificial Intelligence & Data Ethics', 'C1 · Corporate Governance & Compliance']),
                v(1, 'cefr_c1_vocab3', 'Chính Sách, Đô Thị, Tâm Lý & Y Sinh C1 (4 bộ · 100 từ)', 'Tranh luận chính sách công, quy hoạch đô thị, tâm lý học hành vi và y sinh di truyền.', ['C1 · Public Policy & Civic Debate', 'C1 · Urban Planning & Architecture Theory', 'C1 · Behavioral Psychology & Cognition', 'C1 · Biomedical Frontiers & Genetics']),
                v(1, 'cefr_c1_vocab4', 'Cụm Động Từ, Báo Chí, Động Từ Chuẩn Xác & Hedging C1 (4 bộ · 100 từ)', 'Cụm động từ C1, truyền thông, động từ trang trọng và từ nối rào đón học thuật.', ['Advanced Phrasal Verbs II (C1)', 'Media & Press', 'C1 · Precision Verbs & Formal Collocations I', 'C1 · Academic Hedging & Logical Transitions']),
                a(1, 'cefr_c1_audio', 'Audio Studio C1 · Đợt 1 (7 bài giảng học thuật)', 'Nghe 7 bài giảng kinh tế, đô thị, công nghệ, tài chính & nghiên cứu C1.', 7),
                d(1, 'cefr_c1_listen', 'Chép Chính Tả C1 Đa Giọng · Đợt 1 (25 câu)', 'Rèn gõ chuẩn từng cụm từ tốc độ học thuật tự nhiên.', 25),
                lp(1, 'cefr_c1_listen_p4', 4, 3, 'Nghe Độc Thoại Phân Tích C1 (Part 4 · 1 lượt)', 'Chế độ phòng thi nghe 1 lần duy nhất.', 3),

                g(2, 'cefr_c1_gram', 'reduced-relative-clauses', 'Rút gọn MĐQH', 'Chuyên đề 1: Rút gọn Mệnh đề Quan hệ (V-ing/V3-ed/To-V)', 'Chủ động vs bị động trong rút gọn mệnh đề + Tìm lỗi sai (≥ 80%).'),
                g(2, 'cefr_c1_gram_dcomp', 'double-comparisons-and-multiples', 'So sánh kép', 'Chuyên đề 2: So sánh Kép & Bội số Học thuật', 'The more... the more & bội số + Tìm lỗi sai (≥ 80%).'),
                g(2, 'cefr_c1_gram2', 'subjunctive-mood', 'Thức giả định', 'Chuyên đề 3: Thức Giả định (Subjunctive Mood)', 'Phản xạ V-bare sau insist/mandate/vital that + Tìm lỗi sai (≥ 80%).', true),
                g(2, 'cefr_c1_gram_conc', 'concession-purpose-clauses', 'Nhượng bộ & Mục đích', 'Chuyên đề 4: Mệnh đề Nhượng bộ & Mục đích nâng cao', 'Adj/Adv + as/though + S + V, lest + Tìm lỗi sai (≥ 80%).', true),
                g(2, 'cefr_c1_gram_rep', 'reported-speech-variants', 'Tường thuật nâng cao', 'Chuyên đề 5: Câu Gián tiếp & Động từ Tường thuật biến đổi', 'Cấu trúc động từ tường thuật C1 + Tìm lỗi sai (≥ 80%).', true),
                rd(2, 'cefr_c1_gram_mix1', 5, 'word_form', 15, 5, 'Speed · 15 câu', 'Tốc Độ Từ Loại & Biến Thể Học Thuật (15 câu)', 'Giới hạn thời gian phòng thi.'),
                rd(2, 'cefr_c1_gram_mix2', 5, 'tenses_voice', 15, 5, 'Speed · 15 câu', 'Tốc Độ Thức Giả Định & Bị Động C1 (15 câu)', 'Xử lý bẫy ngữ pháp C1 dưới áp lực giờ.'),

                a(3, 'cefr_c1_audio2', 'Audio Studio C1 · Đợt 2 (Trọn bộ 15 bài C1)', 'Hoàn tất trọn bộ 15 bài giảng học thuật C1 kèm Smart Cloze & Quiz suy luận.', 15),
                d(3, 'cefr_c1_listen2', 'Chép Chính Tả C1 Đa Giọng · Đợt 2 (55 câu)', 'Nâng ngưỡng chuẩn chính tả đoạn nói nhanh đa giọng.', 55),
                d(3, 'cefr_c1_listen3', 'Chép Chính Tả C1 Đa Giọng · Đợt 3 (80 câu)', 'Hoàn thành 80 câu chép đa giọng C1.', 80),
                lp(3, 'cefr_c1_listen_p3', 3, 4, 'Nghe Tranh Luận Đa Người Nói (Part 3 Exam)', 'Bắt ý kiến trái chiều và ngụ ý người nói trong 1 lượt.', 4),
                lp(3, 'cefr_c1_listen_p4b', 4, 4, 'Nghe Thuyết Trình Chuyên Sâu (Part 4 Exam)', 'Xử lý đồ thị kết hợp thông tin suy luận.', 4),
                rd(3, 'cefr_c1_read', 7, 'cefr_academic', 3, 5, '3 Bài · ≥ 80%', 'Đọc Hiểu Học Thuật C1 · Đợt 1 (Khoa học & Đô thị)', 'Phân tích bài đọc khoa học dài kèm dẫn chứng (≥ 80%).'),
                rd(3, 'cefr_c1_read2', 7, 'cefr_academic', 6, 5, '6 Bài · ≥ 80%', 'Đọc Hiểu Học Thuật C1 · Đợt 2 (Trọn 6 bài C1)', 'Làm chủ từ đồng nghĩa học thuật trong ngữ cảnh hẹp (≥ 80%).'),
                rd(3, 'cefr_c1_read_dbl', 7, 'double_passage', 3, 5, 'Double · ≥ 80%', 'Tổng Hợp 2 Nguồn Thông Tin Tốc Độ C1 (3 bộ)', 'Đối chiếu dữ liệu nhanh dưới áp lực đồng hồ.'),
                rd(3, 'cefr_c1_read_p6', 6, 'sentence_insertion', 3, 5, 'Part 6 · C1', 'Mạch Liên Kết Đoạn Văn Học Thuật (3 đoạn)', 'Hoàn thành đoạn chèn câu mức khó.'),
                wr(3, 'cefr_c1_write', 'Luyện Viết Chính Sách & Học Thuật C1 (Rubric)', 'Viết 140–210 từ rào đón học thuật & phản biện dữ liệu (≥ 65 điểm Rubric).'),
                sp(3, 'cefr_c1_speak', 'Luyện Nói Bài Giảng Học Thuật C1 (Micro)', 'Thu âm Micro shadowing lập luận học thuật đa âm tiết.'),

                v(4, 'cefr_c1_recall1', 'Kiểm Tra Recall Từ Vựng C1 · Vòng 1 (9 bộ · ≥ 80%)', 'Pass ≥ 80% Quiz/Chính tả 9 bộ Môi trường, Vĩ mô, Tài chính, AI & Quản trị C1.', ['VSTEP Environment & Climate', 'VSTEP Education & Technology', 'Investments', 'Financial Statements', 'C1 · Macroeconomics & Central Banking', 'C1 · Academic Research & Empirical Methods', 'C1 · Climate Science & Carbon Systems', 'C1 · Artificial Intelligence & Data Ethics', 'C1 · Corporate Governance & Compliance'], true),
                v(4, 'cefr_c1_recall2', 'Kiểm Tra Recall Từ Vựng C1 · Vòng 2 (8 bộ · ≥ 80%)', 'Pass ≥ 80% Quiz/Chính tả 8 bộ Chính sách, Đô thị, Tâm lý, Y sinh & Hedging C1.', ['C1 · Public Policy & Civic Debate', 'C1 · Urban Planning & Architecture Theory', 'C1 · Behavioral Psychology & Cognition', 'C1 · Biomedical Frontiers & Genetics', 'Advanced Phrasal Verbs II (C1)', 'Media & Press', 'C1 · Precision Verbs & Formal Collocations I', 'C1 · Academic Hedging & Logical Transitions'], true),
                rd(4, 'cefr_c1_read_trp', 7, 'triple_passage', 4, 5, 'Triple · 4 bộ', 'Đọc Đối Chiếu 3 Văn Bản Chuẩn C1 (4 bộ)', 'Kết nối dữ liệu 3 nguồn văn bản (≥ 80%).'),
                srs(4, 'cefr_c1_srs', 'Dọn Sạch Câu Sai SRS Chương C1', 'Bắt buộc trả sạch toàn bộ câu sai C1 trong sổ SRS trước Capstone.'),
                cap(4, 'cefr_c1_capstone', 'Capstone · 40 câu', 'Thi Tốt Nghiệp Chương C1 → Mở Đỉnh C2', 'Đề tổng hợp 40 câu (Nghe 1 lượt + Part 5 + Đọc học thuật · 40 phút · đạt ≥ 80%).')
            ]),

        mk('C2', 6, 'Chương VI · C2 — Tinh thông & Phản xạ Cao cấp',
            '4 Học phần · 33 bài rèn sâu (300 từ C2 thuần · 5 Chuyên đề C2 · 6 Đọc C2 · Viết & Nói Tinh Thông)',
            'Chinh phục đỉnh cao 12 bộ từ vựng C2 thuần (300 từ học thuật, pháp lý, tu từ), đảo ngữ hiếm, câu chẻ, thành ngữ/văn phong, nghe luyến láy 1.15x và đọc chính sách chuyên sâu C2.',
            ['Học phần 1 · 300 Từ vựng C2 Thuần (12 bộ Tinh thông & Tu từ)', 'Học phần 2 · 5 Chuyên đề C2 + Tìm lỗi sai & Speed 5s (≥ 80%)', 'Học phần 3 · Nghe Tranh biện C2, Chép 80 & 6 Đọc C2', 'Học phần 4 · Recall 12 bộ C2, SRS & Tốt nghiệp 40 câu'],
            [
                v(1, 'cefr_c2_vocab', 'Hiến Pháp, Văn Chương & Triết Học C2 (3 bộ · 75 từ)', 'Sắc thái ngôn ngữ cao trong luật hiến pháp, văn chương cổ điển và nhận thức luận.', ['C2 · Constitutional & Regulatory Law', 'C2 · Literary Style & Classical Allusions', 'C2 · Philosophy, Ethics & Epistemology']),
                v(1, 'cefr_c2_vocab2', 'Địa Chính Trị, Khủng Hoảng Hệ Thống & Ngôn Ngữ Học C2 (3 bộ · 75 từ)', 'Ngoại giao quốc tế, rủi ro tài chính vĩ mô và dụng học diễn ngôn.', ['C2 · Geopolitics & Diplomatic Discourse', 'C2 · Financial Crisis & Systemic Risk', 'C2 · Sociolinguistics & Discourse Pragmatics']),
                v(1, 'cefr_c2_vocab3', 'Dịch Tễ, Hợp Đồng Cao Cấp & Động Từ Hiếm C2 (3 bộ · 75 từ)', 'Thuật ngữ y khoa dịch tễ, sắc thái hợp đồng cấp cao và động từ chính xác C2.', ['C2 · Advanced Medical & Epidemiological Terms', 'C2 · High-Level Judicial & Contract Nuance', 'C2 · Rare Verbs & Lexical Precision II']),
                v(1, 'cefr_c2_vocab4', 'Thành Ngữ, Tranh Biện & Phong Thái Tu Từ C2 (3 bộ · 75 từ)', 'Thành ngữ C2, khung lập luận tranh biện, ẩn dụ và sắc thái tu từ đỉnh cao.', ['C2 Idioms, Nuance & Rhetoric', 'C2 · Persuasive Rhetoric & Debate Framing', 'C2 · Metaphor, Irony & Stylistic Registers']),
                a(1, 'cefr_c2_audio', 'Audio Studio C2 · Đợt 1 (7 bài diễn ngôn & tranh biện)', 'Nghe 7 bài phản biện chính sách, luật định, kinh tế vĩ mô & khoa học C2.', 7),
                d(1, 'cefr_c2_listen', 'Chép Chính Tả Luyến Láy 1.15x · Đợt 1 (25 câu)', 'Gõ lại nguyên văn đoạn nói luyến âm tốc độ cao.', 25),
                lp(1, 'cefr_c2_listen_p3', 3, 4, 'Nghe Đàm Phán & Suy Luận Thái Độ (Part 3 · 1 lượt)', 'Bắt ẩn ý châm biếm, giọng địa phương và bẫy nhiễu.', 4),
                lp(1, 'cefr_c2_listen_p4', 4, 4, 'Nghe Báo Cáo Điều Hành Cấp Cao (Part 4 · 1 lượt)', 'Suy luận quyết định quản trị từ độc thoại dài.', 4),

                g(2, 'cefr_c2_gram', 'conditional-inversion', 'Đảo ngữ Điều kiện', 'Chuyên đề 1: Đảo ngữ Câu Điều kiện (Should/Were/Had)', 'Đảo ngữ không dùng if + Tìm lỗi sai (≥ 80%).', true),
                g(2, 'cefr_c2_gram_par', 'inversion-and-parallelism', 'Song hành & Đảo ngữ', 'Chuyên đề 2: Cấu trúc Song hành & Đảo ngữ Giới từ', 'Đối xứng cấu trúc phức + Tìm lỗi sai (≥ 80%).', true),
                g(2, 'cefr_c2_gram2', 'cleft-sentences', 'Câu chẻ Cleft', 'Chuyên đề 3: Câu Chẻ Nhấn Mạnh (It is... that / What... is)', 'Nhận diện thành phần nhấn mạnh + Tìm lỗi sai (≥ 80%).', true),
                g(2, 'cefr_c2_gram_neg', 'negative-inversion', 'Đảo ngữ Phủ định', 'Chuyên đề 4: Đảo ngữ Phủ định (Seldom/Never/Not until)', 'Đảo trợ động từ phủ định + Tìm lỗi sai (≥ 80%).', true),
                g(2, 'cefr_c2_gram_idiom', 'idioms-styles-and-irregular-verbs', 'Thành ngữ–Văn phong–Bất quy tắc', 'Chuyên đề 5: Thành ngữ, Văn phong, Anh–Mỹ & Động từ Bất quy tắc', 'Làm chủ sắc thái trang trọng/học thuật, đối chiếu Anh–Mỹ & 3 cột BQT (≥ 80%).'),
                rd(2, 'cefr_c2_gram_s1', 5, 'word_form', 15, 6, 'Speed · 15 câu', 'Đua Tốc Độ Từ Loại Tinh Thông (15 câu)', 'Giới hạn thời gian chặt chuẩn C2.'),
                rd(2, 'cefr_c2_gram_s2', 5, 'tenses_voice', 15, 6, 'Speed · 15 câu', 'Đua Tốc Độ Đảo Ngữ & Giả Định (15 câu)', 'Kiểm tra phản xạ cấu trúc hiếm.'),
                rd(2, 'cefr_c2_gram_s3', 5, 'prep_conj', 15, 6, 'Speed · 15 câu', 'Đua Tốc Độ Giới Từ & Liên Từ C2 (15 câu)', 'Xử lý cặp liên từ học thuật tinh vi.'),

                a(3, 'cefr_c2_audio2', 'Audio Studio C2 · Đợt 2 (Trọn bộ 15 bài C2)', 'Hoàn thành trọn bộ 15 bài tranh biện & diễn ngôn học thuật C2 + Smart Cloze.', 15),
                d(3, 'cefr_c2_listen2', 'Chép Chính Tả Luyến Láy 1.15x · Đợt 2 (55 câu)', 'Nâng độ chuẩn xác câu dài nhiều mệnh đề chen giữa.', 55),
                d(3, 'cefr_c2_listen3', 'Chép Chính Tả Luyến Láy 1.15x · Đợt 3 (80 câu)', 'Hoàn thành 80 câu chép tốc độ luyến láy C2.', 80),
                lp(3, 'cefr_c2_listen_p3b', 3, 5, 'Nghe Tranh Biện Đa Người Nói Nâng Cao (Part 3 · 5 cụm)', 'Tăng sức bền nghe tập trung 15 câu liên tiếp.', 5),
                lp(3, 'cefr_c2_listen_p4b', 4, 5, 'Nghe Diễn Thuyết Học Thuật & Doanh Nghiệp (Part 4 · 5 cụm)', '15 câu nghe 1 lượt tốc độ chuẩn bản xứ.', 5),
                rd(3, 'cefr_c2_read', 7, 'cefr_academic', 3, 6, '3 Bài · ≥ 80%', 'Đọc Hiểu Chính Sách & Thống Kê C2 · Đợt 1', 'Suy luận lập luận ngầm của tác giả (≥ 80%).'),
                rd(3, 'cefr_c2_read2', 7, 'cefr_academic', 6, 6, '6 Bài · ≥ 80%', 'Đọc Hiểu Nghiên Cứu Chuyên Sâu C2 · Đợt 2 (6 bài)', 'Hoàn thành trọn bộ bài đọc học thuật C2 (≥ 80%).'),
                rd(3, 'cefr_c2_read_trp1', 7, 'triple_passage', 3, 6, 'Triple · 3 bộ', 'Đọc Đối Chiếu 3 Văn Bản · Đợt 1 (3 bộ)', 'Tổng hợp hợp đồng – thông báo – email khiếu nại.'),
                rd(3, 'cefr_c2_read_trp2', 7, 'triple_passage', 6, 6, 'Triple · 6 bộ', 'Đọc Đối Chiếu 3 Văn Bản · Đợt 2 (6 bộ)', 'Rèn tốc độ đọc 3 đoạn dài không bỏ sót chi tiết chéo.'),
                wr(3, 'cefr_c2_write', 'Luyện Viết Phản Biện & Tu Từ C2 (Rubric)', 'Viết 160–240 từ văn phong pháp lý/tu từ chính xác C2 (≥ 65 điểm Rubric).'),
                sp(3, 'cefr_c2_speak', 'Luyện Nói Tranh Biện & Đảo Ngữ C2 (Micro)', 'Thu âm Micro luyện nhịp câu đảo ngữ & sắc thái ngụ ý C2.'),

                v(4, 'cefr_c2_recall1', 'Kiểm Tra Recall Từ Vựng C2 · Vòng 1 (6 bộ · ≥ 80%)', 'Pass ≥ 80% Quiz/Chính tả 6 bộ Hiến pháp, Văn chương, Triết học, Ngoại giao & Khủng hoảng C2.', ['C2 · Constitutional & Regulatory Law', 'C2 · Literary Style & Classical Allusions', 'C2 · Philosophy, Ethics & Epistemology', 'C2 · Geopolitics & Diplomatic Discourse', 'C2 · Financial Crisis & Systemic Risk', 'C2 · Sociolinguistics & Discourse Pragmatics'], true),
                v(4, 'cefr_c2_recall2', 'Kiểm Tra Recall Từ Vựng C2 · Vòng 2 (6 bộ · ≥ 80%)', 'Pass ≥ 80% Quiz/Chính tả 6 bộ Dịch tễ, Hợp đồng cấp cao, Thành ngữ & Tu từ C2.', ['C2 · Advanced Medical & Epidemiological Terms', 'C2 · High-Level Judicial & Contract Nuance', 'C2 · Rare Verbs & Lexical Precision II', 'C2 Idioms, Nuance & Rhetoric', 'C2 · Persuasive Rhetoric & Debate Framing', 'C2 · Metaphor, Irony & Stylistic Registers'], true),
                rd(4, 'cefr_c2_read_dbl', 7, 'double_passage', 4, 6, 'Double · C2', 'Tổng Hợp 2 Văn Bản Tốc Độ Cực Đại (4 bộ)', 'Xử lý nhanh biểu đồ và văn bản đối chiếu (≥ 80%).'),
                rd(4, 'cefr_c2_read_p6', 6, 'sentence_insertion', 4, 6, 'Part 6 · C2', 'Chèn Câu Chính Xác Tuyệt Đối (4 đoạn)', 'Hoàn thành 100% mạch văn chuyên nghiệp (≥ 80%).'),
                srs(4, 'cefr_c2_srs', 'Dọn Sạch Nợ SRS Toàn Chương C2', 'Đưa số câu sai tồn đọng trong SRS về 0 trước khi thi Tốt nghiệp C2.'),
                cap(4, 'cefr_c2_capstone', 'Tốt nghiệp C2 · 40 câu', 'Kỳ Thi Tốt Nghiệp Đỉnh Cao C2', 'Đề 40 câu tổng lực 3 kỹ năng (Nghe 1 lượt + Part 5 + Đọc 3 đoạn · 40 phút · đạt ≥ 80%).')
            ])
    ];
}

function buildThptStages() {
    const pad2 = n => String(n).padStart(2, '0');
    const specs = [
        {
            stageNum: 1,
            bandMin: 0.0,
            bandMax: 4.5,
            minPassPct: 75,
            title: 'Chặng 1 · Tái Thiết Nền Móng & Khai Thông Đọc Hiểu',
            subtitle: 'Band 0.0 → 4.5 · 36 bước (Leaflet Dễ · SGK + B1+)',
            description: 'Xây lại gốc Từ loại, 3 thì cốt lõi và ghép cụm danh từ qua bài Tờ rơi / Thông báo 6 chỗ trống tầng Dễ để người mất gốc không bị ngộp.',
            focusFormat: 'Leaflet / Thông báo 6 chỗ trống',
            pillarId: 'thpt-leaflet',
            thptPrimaryType: 'announcement_cloze',
            thptFormats: ['announcement_cloze'],
            vocab1: ['THPT · SGK Lớp 10 (Nền tảng)', 'A2 · Study Skills & Examinations'],
            vocab2: ['High-School Synonyms & Word Choice (B1+)', 'THPT · SGK Lớp 11 (B1–B2)'],
            grammarTopics: [
                { slug: 'present-tenses', label: 'Thì hiện tại' },
                { slug: 'past-tenses', label: 'Thì quá khứ' },
                { slug: 'future-tenses', label: 'Thì tương lai' },
                { slug: 'nouns-and-noun-phrases', label: 'Danh từ & Cụm N' },
                { slug: 'word-formations-and-forms', label: 'Từ loại (Word Form)' }
            ],
            trapNote: 'Nhầm lẫn đuôi -tion/-ment/-ive và trật tự cụm danh từ cơ bản',
            mockCount: 14,
            mockMins: 15
        },
        {
            stageNum: 2,
            bandMin: 4.5,
            bandMax: 5.5,
            minPassPct: 75,
            title: 'Chặng 2 · Động Từ, Mệnh Đề & Tờ Rơi Quảng Cáo Chuẩn',
            subtitle: 'Band 4.5 → 5.5 · 36 bước (Leaflet Vừa/Khó + Trộn 30%)',
            description: 'Làm chủ Bị động, To-V / V-ing, Hòa hợp S–V và cặp Tính–Giới từ chính xác trong Thông báo/Tờ rơi, kết hợp ôn trộn 30% Từ loại Chặng 1.',
            focusFormat: 'Quảng cáo / Tờ rơi chuẩn Bộ',
            pillarId: 'thpt-leaflet',
            thptPrimaryType: 'leaflet_cloze',
            thptFormats: ['leaflet_cloze', 'announcement_cloze'],
            vocab1: ['THPT · SGK Lớp 11 (B1–B2)', 'Core Phrasal Verbs I (B1)'],
            vocab2: ['B2 · Adjective-Preposition Precision Pairs', 'THPT · Word-Choice Bẫy 4 Đáp Án (22 Cụm)'],
            grammarTopics: [
                { slug: 'perfect-tenses', label: 'Thì hoàn thành' },
                { slug: 'sequence-of-tenses', label: 'Phối hợp thì' },
                { slug: 'passive-voice', label: 'Câu bị động' },
                { slug: 'subject-verb-agreement', label: 'Hòa hợp S–V' },
                { slug: 'to-infinitive-and-bare-v', label: 'To-V & V-bare' },
                { slug: 'gerunds-v-ing', label: 'Danh động từ V-ing' }
            ],
            trapNote: 'Bẫy chủ động vs bị động giữa V-ing và V3/ed trong Tờ rơi 6 chỗ trống',
            mockCount: 16,
            mockMins: 18
        },
        {
            stageNum: 3,
            bandMin: 5.5,
            bandMax: 6.5,
            minPassPct: 78,
            title: 'Chặng 3 · Liên Kết Mạch Văn & Sắp Xếp Hội Thoại / Thư',
            subtitle: 'Band 5.5 → 6.5 · 36 bước (Sắp xếp 3–5 câu + Trộn 30%)',
            description: 'Nắm chắc liên từ đẳng lập/phụ thuộc và đại từ quy chiếu để xử lý gọn câu hỏi sắp xếp Hội thoại 3 câu, 5 câu và Thư tín thương mại.',
            focusFormat: 'Sắp xếp Hội thoại & Thư (a–e)',
            pillarId: 'thpt-arrangement',
            thptPrimaryType: 'arrangement',
            thptFormats: ['arrangement'],
            vocab1: ['THPT · SGK Lớp 12 (Ôn Thi 9+)', 'B2 · Academic Argument & Logic Connectors'],
            vocab2: ['B1 · Phrasal Verbs & Prepositional Pairs II', 'B1 · Collocations: Make, Do & Take'],
            grammarTopics: [
                { slug: 'coordinating-correlative-conjunctions', label: 'Liên từ kết hợp' },
                { slug: 'subordinating-conjunctions', label: 'Liên từ phụ thuộc' },
                { slug: 'adverbs-and-positions', label: 'Trạng từ & Vị trí' },
                { slug: 'pronouns-reflexive-possessive', label: 'Đại từ quy chiếu' }
            ],
            trapNote: 'Bẫy nhảy cóc lượt lời chào–hỏi–kết trong sắp xếp Hội thoại & Thư tay',
            mockCount: 20,
            mockMins: 22
        },
        {
            stageNum: 4,
            bandMin: 6.5,
            bandMax: 7.0,
            minPassPct: 80,
            title: 'Chặng 4 · Sắp Xếp Đoạn Văn Học Thuật & Đại Từ Quy Chiếu',
            subtitle: 'Band 6.5 → 7.0 · 36 bước (Sắp xếp đoạn 5 câu Khó + Trộn 30%)',
            description: 'Tăng mật độ từ vựng B2 Giáo dục – Truyền thông và săn từ nối hồi chỉ (this, such, however, consequently) để phá bẫy đảo trật tự đoạn văn học thuật.',
            focusFormat: 'Sắp xếp Đoạn văn Học thuật (a–e)',
            pillarId: 'thpt-arrangement',
            thptPrimaryType: 'arrangement',
            thptFormats: ['arrangement', 'information_filling'],
            vocab1: ['THPT · Killer Vocab #1 (Tần suất cao B2)', 'B2 · Media Analysis & Critical Reading'],
            vocab2: ['B2 · Education Research & Evaluation', 'THPT · SGK Lớp 12 (Ôn Thi 9+)'],
            grammarTopics: [
                { slug: 'relative-clauses', label: 'Mệnh đề quan hệ' },
                { slug: 'reduced-relative-clauses', label: 'Rút gọn MĐQH' },
                { slug: 'articles-and-quantifiers', label: 'Mạo từ & Lượng từ' },
                { slug: 'adjectives-ing-ed', label: 'Tính từ -ing / -ed' }
            ],
            trapNote: 'Bẫy từ quy chiếu this/these/such đứng đầu câu dễ gây nhầm vị trí mở đoạn',
            mockCount: 22,
            mockMins: 25
        },
        {
            stageNum: 5,
            bandMin: 7.0,
            bandMax: 7.5,
            minPassPct: 80,
            title: 'Chặng 5 · Điền Khuyết Mệnh Đề & Cấu Trúc Song Song',
            subtitle: 'Band 7.0 → 7.5 · 36 bước (Điền mệnh đề 5 chỗ + Trộn 30%)',
            description: 'Giải quyết dạng bài "câu 18–22" kinh điển: điền trọn mệnh đề / cụm phân từ vào chỗ trống đoạn văn dài qua Mệnh đề danh ngữ, trạng ngữ và song hành.',
            focusFormat: 'Điền khuyết Mệnh đề (5 chỗ trống)',
            pillarId: 'thpt-infofill',
            thptPrimaryType: 'information_filling',
            thptFormats: ['information_filling'],
            vocab1: ['THPT · Killer Vocab #2 (Đọc hiểu & Mệnh đề B2)', 'B2 · Urban Infrastructure & Transit Systems'],
            vocab2: ['B2 · Environmental Science & Policy', 'Academic & Research Collocations (B2+)'],
            grammarTopics: [
                { slug: 'noun-clauses', label: 'Mệnh đề danh ngữ' },
                { slug: 'adverbial-clauses', label: 'Mệnh đề trạng ngữ' },
                { slug: 'cleft-sentences', label: 'Câu chẻ nhấn mạnh' },
                { slug: 'inversion-and-parallelism', label: 'Song hành & Đảo ngữ' },
                { slug: 'linking-verbs', label: 'Động từ nối' }
            ],
            trapNote: 'Bẫy chọn mệnh đề đúng ngữ pháp nhưng sai chủ ngữ ẩn ở cụm phân từ (Dangling Participle)',
            mockCount: 26,
            mockMins: 30
        },
        {
            stageNum: 6,
            bandMin: 7.5,
            bandMax: 8.0,
            minPassPct: 82,
            title: 'Chặng 6 · Cụm Từ Siêu Khó, Giới Từ & Từ Dễ Nhầm (B2+)',
            subtitle: 'Band 7.5 → 8.0 · 36 bước (Word Choice & Phrasal Verbs)',
            description: 'Ép ghi nhớ từ dễ nhầm, thành ngữ đa từ, giới từ học thuật (prior to, in light of) và Phrasal Verbs C1 chuyên đánh rớt điểm 8 trong các đề Sở.',
            focusFormat: 'Sát hạch Word Choice & Collocation B2–C1',
            pillarId: 'thpt-infofill',
            thptPrimaryType: 'leaflet_cloze',
            thptFormats: ['leaflet_cloze', 'information_filling'],
            vocab1: ['B2 · Confusable Pairs & False Friends (B2)', 'THPT · Word-Choice Bẫy 4 Đáp Án (22 Cụm)'],
            vocab2: ['THPT · Killer Vocab #3 (Sở & Minh họa B2+)', 'Advanced Phrasal Verbs II (C1)'],
            grammarTopics: [
                { slug: 'advanced-toeic-prepositions', label: 'Giới từ học thuật' },
                { slug: 'prepositions-time-place', label: 'Giới từ Thời gian/Nơi chốn' },
                { slug: 'prepositions-after-words', label: 'Giới từ sau Adj/N/V' },
                { slug: 'verb-types-and-transitivity', label: 'Nội/Ngoại động từ' },
                { slug: 'comparisons-equal-higher-superlative', label: 'Cấp so sánh' }
            ],
            trapNote: 'Bẫy 4 từ cùng trường nghĩa tiếng Việt nhưng khác giới từ & collocation bắt buộc',
            mockCount: 30,
            mockMins: 35
        },
        {
            stageNum: 7,
            bandMin: 8.0,
            bandMax: 8.5,
            minPassPct: 82,
            title: 'Chặng 7 · Đọc Hiểu 8 Câu & Kỹ Thuật Đọc Paraphrase',
            subtitle: 'Band 8.0 → 8.5 · 36 bước (Bài Đọc 8 câu + Paraphrase Map)',
            description: 'Làm chủ bài đọc 8 câu với 4 câu chốt điểm: NOT MENTIONED, Closest/Opposite Meaning, Quy chiếu đại từ và Câu diễn đạt lại sát nghĩa (Paraphrase).',
            focusFormat: 'Bài Đọc Hiểu 8 Câu & Paraphrase',
            pillarId: 'thpt-reading8',
            thptPrimaryType: 'reading_8',
            thptFormats: ['reading_8'],
            vocab1: ['THPT · Paraphrase Map Đọc Hiểu (100 Cặp)', 'B2 · Public Health & Hospital Systems'],
            vocab2: ['B2 · Science Discovery & Space Observation', 'B2 · Energy Transition & Grid Storage'],
            grammarTopics: [
                { slug: 'concession-purpose-clauses', label: 'Nhượng bộ & Mục đích' },
                { slug: 'clauses-purpose-reason-result', label: 'Nguyên nhân – Kết quả' },
                { slug: 'modal-verbs', label: 'Động từ khuyết thiếu' },
                { slug: 'reported-speech-variants', label: 'Tường thuật biến đổi' },
                { slug: 'double-comparisons-and-multiples', label: 'So sánh kép & Bội số' }
            ],
            trapNote: 'Bẫy câu hỏi Paraphrase đổi ngược chủ-bị động hoặc đảo cực phủ định kép',
            mockCount: 34,
            mockMins: 40
        },
        {
            stageNum: 8,
            bandMin: 8.5,
            bandMax: 9.0,
            minPassPct: 85,
            title: 'Chặng 8 · Đọc Hiểu Chuyên Sâu 10 Câu & Câu Chèn [I][II][III][IV]',
            subtitle: 'Band 8.5 → 9.0 · 36 bước (Bài Đọc 10 câu C1 + Full-Mock #1)',
            description: 'Nâng tải lên từ vựng C1 (Khí hậu, AI, Tâm lý nhận thức) cùng kỹ thuật giải 10 câu đọc sâu: Câu chèn đoạn [I][II][III][IV], Suy luận ngầm và Tóm tắt ý chính.',
            focusFormat: 'Bài Đọc 10 Câu & Câu Chèn [I–IV]',
            pillarId: 'thpt-reading10',
            thptPrimaryType: 'reading_10',
            thptFormats: ['reading_10'],
            vocab1: ['THPT · Killer Vocab #4 (Phân hóa C1 #1)', 'C1 · Climate Science & Carbon Systems'],
            vocab2: ['C1 · Artificial Intelligence & Data Ethics', 'C1 · Precision Verbs & Formal Collocations I'],
            grammarTopics: [
                { slug: 'conditional-sentences', label: 'Câu điều kiện' },
                { slug: 'conditional-inversion', label: 'Đảo ngữ Điều kiện' },
                { slug: 'subjunctive-mood', label: 'Thức giả định' },
                { slug: 'negative-inversion', label: 'Đảo ngữ phủ định' },
                { slug: 'causative-structures', label: 'Cấu trúc cầu khiến' }
            ],
            trapNote: 'Bẫy đặt câu chèn [I][II][III][IV] dính từ lặp giống nhưng đứt mạch quy chiếu',
            mockCount: 40,
            mockMins: 50
        },
        {
            stageNum: 9,
            bandMin: 9.0,
            bandMax: 9.5,
            minPassPct: 88,
            title: 'Chặng 9 · Khoan Thủng Từ Vựng C1–C2 & Đề Sở Chuyên Toàn Quốc',
            subtitle: 'Band 9.0 → 9.5 · 36 bước (C1–C2 Heavy + Full-Mock #2/#3)',
            description: 'Tấn công trực diện từ vựng hàn lâm C1–C2 (Kinh tế vĩ mô, Y sinh, Tu từ học thuật) và tốc độ xử lý combo Đọc 8 + Đọc 10 + Điền mệnh đề độ khó Sở chuyên.',
            focusFormat: 'Combo Đề Sở Chuyên Phân Hóa 9+',
            pillarId: 'thpt-reading10',
            thptPrimaryType: 'reading_10',
            thptFormats: ['reading_10', 'reading_8'],
            vocab1: ['THPT · Killer Vocab #5 (Siêu phân hóa C1–C2)', 'C1 · Academic Research & Empirical Methods'],
            vocab2: ['C1 · Macroeconomics & Central Banking', 'C2 · Rare Verbs & Lexical Precision II'],
            grammarTopics: [
                { slug: 'wish-if-only-would-rather', label: 'Wish / As if / Would rather' },
                { slug: 'phrasal-verbs', label: 'Cụm động từ' },
                { slug: 'tag-questions', label: 'Câu hỏi đuôi' },
                { slug: 'sentence-types-exclamations', label: 'Câu cảm thán & Loại câu' },
                { slug: 'idioms-styles-and-irregular-verbs', label: 'Thành ngữ & Văn phong' }
            ],
            trapNote: 'Bẫy Inference suy diễn quá đà ngoài phạm vi bằng chứng của bài đọc học thuật C1–C2',
            mockCount: 40,
            mockMins: 50
        },
        {
            stageNum: 10,
            bandMin: 9.5,
            bandMax: 10.0,
            minPassPct: 90,
            title: 'Chặng 10 · Nước Rút Thực Chiến & Săn Điểm Tuyệt Đối',
            subtitle: 'Band 9.5 → 10.0 · 36 bước (C2 Capstone + Chuỗi Đề 40 Câu/50 Phút)',
            description: 'Ép chiến thuật phân bổ 5–10–15–20 phút qua chuỗi 4 Full-Mock 40 câu liên tiếp, khóa sạch FSRS về 0 và rà nốt các chuyên đề tinh vi dễ mất điểm oan.',
            focusFormat: 'Full-Mock 40 Câu Thực Chiến (50 phút)',
            pillarId: 'thpt-reading10',
            thptPrimaryType: 'reading_10',
            thptFormats: ['reading_10', 'information_filling', 'arrangement'],
            vocab1: ['THPT · Paraphrase Map Đọc Hiểu (100 Cặp)', 'C2 · Sociolinguistics & Discourse Pragmatics'],
            vocab2: ['THPT · Killer Vocab #5 (Siêu phân hóa C1–C2)', 'C2 · Persuasive Rhetoric & Debate Framing', 'C2 Idioms, Nuance & Rhetoric'],
            grammarTopics: [
                { slug: 'possessive-nouns', label: 'Sở hữu cách' },
                { slug: 'spelling-pronunciation-endings', label: 'Đuôi -s / -ed / -ing' },
                { slug: 'expressions-of-quantity', label: 'Cấu trúc Lượng từ' },
                { slug: 'past-perfect-tenses', label: 'Quá khứ hoàn thành' },
                { slug: 'future-perfect-continuous-tenses', label: 'Tương lai HT / TD' }
            ],
            trapNote: 'Bẫy chủ quan phân tâm ở 10 phút cuối khi kiểm tra lại 5 câu đánh dấu Flag',
            mockCount: 40,
            mockMins: 50
        }
    ];

    return specs.map(spec => {
        const sNum = spec.stageNum;
        const prefix = `thpt_s${pad2(sNum)}`;
        const g0 = spec.grammarTopics[0] || { slug: 'present-tenses', label: 'Ngữ pháp' };
        const g1 = spec.grammarTopics[1] || g0;
        const g2 = spec.grammarTopics[2] || g0;
        const gRest = spec.grammarTopics.slice(2);
        const spiralText = sNum === 1 ? 'Củng cố 100% Chặng 1' : `70% Chặng ${sNum} + 30% Ôn Chặng 1–${sNum - 1}`;

        const mkStep = (idx, moduleNum, action, skill, tag, title, desc, extra = {}) => ({
            id: `${prefix}_${pad2(idx)}`,
            stageNum: sNum,
            moduleNum,
            action,
            skill,
            tag,
            title,
            desc,
            pillarId: spec.pillarId,
            ...extra
        });

        const steps = [
            // HỌC PHẦN 1 (8 bước): Từ vựng 4 Pha THPT (Context -> Word-Choice -> Paraphrase -> Recall >= 85%)
            mkStep(1, 1, 'vocab', 'vocab', 'Từ vựng · Pha 1', 'Nạp Từ vựng Học thuật Đợt 1 (Context + Word Family)', `Học sâu từ vựng & họ từ trong ngữ cảnh câu chuẩn đề THPT (${spec.vocab1.length} bộ).`, { decks: spec.vocab1, recall: false, studyTab: 'word', duration: '12 phút' }),
            mkStep(2, 1, 'vocab', 'vocab', 'Từ vựng · Pha 1', 'Nạp Từ vựng Nâng cao Đợt 2 (Collocation)', `Mở rộng cụm cố định & giới từ đi kèm trọng tâm Band ${spec.bandMin}–${spec.bandMax}.`, { decks: spec.vocab2, recall: false, studyTab: 'word', duration: '12 phút' }),
            mkStep(3, 1, 'vocab', 'vocab', 'Từ vựng · Pha 2', 'Tách Từ Dễ Nhầm (Word-Choice Cloze) Đợt 1', 'Phân biệt sắc thái nghĩa và chọn 4 đáp án A–B–C–D trong câu ngữ cảnh THPT.', { decks: spec.vocab1, recall: false, studyTab: 'quiz', duration: '10 phút' }),
            mkStep(4, 1, 'vocab', 'vocab', 'Từ vựng · Pha 3', 'Paraphrase & Cụm Cố Định Chuyên Đề', 'Ghép cặp Paraphrase / đồng nghĩa đề đọc hiểu & Phrasal Verb trọng tâm.', { decks: spec.vocab2, recall: false, studyTab: 'para-match', duration: '10 phút' }),
            mkStep(5, 1, 'vocab', 'vocab', 'Recall · ≥ 85%', 'Kiểm Tra Recall Blitz Đợt 1 (Không gợi ý)', 'Bắt buộc nhớ nghĩa + mặt chữ ≥ 85% để khóa nền trước khi sang luyện câu.', { decks: spec.vocab1, recall: true, studyTab: 'spelling', minRecallPct: 85, duration: '8 phút' }),
            mkStep(6, 1, 'vocab', 'vocab', 'Recall · ≥ 85%', 'Kiểm Tra Recall Blitz Đợt 2 (Collocation)', 'Vượt ngưỡng Recall ≥ 85% cho toàn bộ Collocation & Phrasal Verbs của Chặng.', { decks: spec.vocab2, recall: true, studyTab: 'spelling', minRecallPct: 85, duration: '8 phút' }),
            mkStep(7, 1, 'thpt-reading', 'vocab', 'Cloze Ngữ cảnh', 'Đục Lỗ Word-Choice & Từ Loại Trong Câu #1 (12 câu)', 'Đưa từ vựng vừa học vào câu đơn 1 dòng & trắc nghiệm chọn 4 đáp án chuẩn đề THPT.', { thptMode: 'micro_drill', thptSubSkill: sNum >= 8 ? 'word_choice_c1c2' : 'word_formation', count: 12, tier: sNum >= 8 ? 'hard' : 'medium', duration: '10 phút' }),
            mkStep(8, 1, 'thpt-reading', 'vocab', 'Cloze Ngữ cảnh', 'Đục Lỗ Collocation & Phrasal Verb Chuẩn Đề #2 (12 câu)', 'Rèn tốc độ loại đáp án nhiễu B2–C1 trong micro-drill THPT thật.', { thptMode: 'micro_drill', thptSubSkill: sNum >= 8 ? 'word_choice_c1c2' : 'collocation_phrasal', count: 12, tier: 'hard', duration: '10 phút' }),

            // HỌC PHẦN 2 (8 bước): Lõi Ngữ Pháp & Săn Bẫy
            mkStep(9, 2, 'grammar-group', 'grammar', 'Ngữ pháp X-Ray', `Lõi Ngữ Pháp Nhóm A · ${g0.label} & ${g1.label}`, `Nắm bản chất và dấu hiệu nhận biết nhanh 10 giây cho ${g0.label}, ${g1.label} (≥ 80%).`, { topics: [g0, g1], speedDrill: false, duration: '15 phút' }),
            mkStep(10, 2, 'grammar-group', 'grammar', 'Ngữ pháp X-Ray', `Lõi Ngữ Pháp Nhóm B · ${gRest.map(t => t.label).join(', ')}`, 'Hoàn thiện trọn bộ chuyên đề ngữ pháp bắt buộc của Chặng (≥ 80%).', { topics: gRest.length ? gRest : [g0], speedDrill: false, duration: '15 phút' }),
            mkStep(11, 2, 'grammar-group', 'grammar', 'Tầng Dễ · 10s', `Tầng Dễ · Nhận Diện Nhanh ${g0.label}`, 'Khoanh vùng câu đơn, đọc đáp án trước để bắt quy luật hình thức trong 10 giây.', { topics: [g0], speedDrill: true, tier: 'easy', duration: '8 phút' }),
            mkStep(12, 2, 'grammar-group', 'grammar', 'Tầng Vừa · Ghép', `Tầng Vừa · Biến Đổi Cấu Trúc ${g1.label}`, 'Chuyển đổi câu chủ–bị động, nối mệnh đề và loại bẫy sai thì.', { topics: [g1], speedDrill: true, tier: 'medium', duration: '10 phút' }),
            mkStep(13, 2, 'thpt-reading', 'grammar', 'Tầng Khó · Đoạn', 'Tầng Khó · Bắt Ngữ Pháp Lồng Trong Đoạn Văn 6 Chỗ', 'Giải cấu trúc ngữ pháp ẩn bên trong văn bản thông báo/tờ rơi liên hoàn của đề THPT.', { thptMode: 'stage_primary', questionType: sNum === 1 ? 'announcement_cloze' : 'leaflet_cloze', unitCursor: 0, count: 1, tier: 'hard', duration: '10 phút' }),
            mkStep(14, 2, 'grammar-group', 'grammar', 'Săn Bẫy THPT', `Săn Bẫy Độc Quyền · ${g2.label}`, spec.trapNote, { topics: [g2], speedDrill: true, tier: 'hard', duration: '10 phút' }),
            mkStep(15, 2, 'thpt-reading', 'grammar', 'Bẫy Hỗn hợp', 'Phản Xạ Bẫy Ngữ Pháp Hỗn Hợp (12 câu · ≥ 80%)', 'Trộn lẫn bẫy Thì, Rút gọn mệnh đề, Đảo ngữ & Giới từ trong micro-drill THPT.', { thptMode: 'micro_drill', thptSubSkill: 'grammar_trap', count: 12, tier: 'hard', duration: '8 phút' }),
            mkStep(16, 2, 'grammar-group', 'grammar', 'Speed Drill', `Speed Drill Tổng Hợp Chặng ${sNum} (15 câu / 7 phút)`, `Hoàn tất bài kiểm tra phản xạ ngữ pháp toàn Chặng đạt chuẩn ≥ ${spec.minPassPct}%.`, { topics: spec.grammarTopics, speedDrill: true, tier: 'hard', duration: '7 phút' }),

            // HỌC PHẦN 3 (14 bước): Dạng Bài 3 Tầng + Xoắn Ốc 70/30 Chống Quên
            mkStep(17, 3, 'thpt-reading', 'read', 'Tầng Dễ · 1/4', `Tầng Dễ #1 · Nhập Môn ${spec.focusFormat}`, 'Làm quen cấu trúc chuẩn THPT với đoạn ngắn & mật độ từ vựng vừa sức (không ngộp).', { thptMode: 'stage_primary', questionType: spec.thptPrimaryType, unitCursor: 0, count: 1, tier: 'easy', duration: '10 phút' }),
            mkStep(18, 3, 'thpt-reading', 'read', 'Tầng Dễ · 2/4', `Tầng Dễ #2 · Đọc Tách Mạch & Bắt Từ Khóa`, 'Gạch chân tín hiệu dẫn ý ngay trong bài trước khi đọc 4 đáp án.', { thptMode: 'stage_primary', questionType: spec.thptPrimaryType, unitCursor: 1, count: 1, tier: 'easy', duration: '10 phút' }),
            mkStep(19, 3, 'thpt-reading', 'read', 'Tầng Dễ · 3/4', `Tầng Dễ #3 · Loại Đáp Án Nhiễu Cơ Bản`, 'Nhận diện 2 đáp án sai hiển nhiên do lệch chủ ngữ hoặc sai thì.', { thptMode: 'stage_primary', questionType: spec.thptPrimaryType, unitCursor: 2, count: 2, tier: 'easy', duration: '12 phút' }),
            mkStep(20, 3, 'thpt-reading', 'read', 'Tầng Dễ · Chốt', `Tầng Dễ #4 · Chốt Nền ${spec.focusFormat} (≥ ${spec.minPassPct}%)`, 'Đạt chuẩn độ chính xác tầng Dễ trước khi tăng độ dài & từ vựng B2–C1.', { thptMode: 'stage_primary', questionType: spec.thptPrimaryType, unitCursor: 3, count: 2, tier: 'easy', duration: '12 phút' }),

            mkStep(21, 3, 'thpt-reading', 'read', 'Tầng Vừa · 1/4', `Tầng Vừa #1 · Chuẩn Độ Dài Đề Minh Họa (Đợt 1)`, 'Tăng mật độ từ vựng học thuật 60–70% chuẩn đề tham khảo Bộ GD&ĐT.', { thptMode: 'stage_primary', questionType: spec.thptPrimaryType, unitCursor: 4, count: 2, tier: 'medium', duration: '14 phút' }),
            mkStep(22, 3, 'thpt-reading', 'read', 'Tầng Vừa · 2/4', 'Tầng Vừa #2 · Săn Đại Từ Quy Chiếu & Từ Nối Ẩn', 'Bắt chính xác mạch logic between-sentences không rơi vào bẫy dịch thô.', { thptMode: 'stage_primary', questionType: spec.thptFormats[1] || spec.thptPrimaryType, unitCursor: 0, count: 2, tier: 'medium', duration: '14 phút' }),
            mkStep(23, 3, 'thpt-reading', 'read', 'Tầng Vừa · 3/4', `Tầng Vừa #3 · Chuẩn Độ Dài Đề Sở (Đợt 2)`, 'Rèn phân bổ nhịp đọc < 65 giây/câu mà không sót chi tiết loại trừ.', { thptMode: 'stage_primary', questionType: spec.thptFormats[1] || spec.thptPrimaryType, unitCursor: 1, count: 2, tier: 'medium', duration: '14 phút' }),
            mkStep(24, 3, 'thpt-reading', 'read', 'Tầng Vừa · Chốt', `Tầng Vừa #4 · Kiểm Định Tốc Độ & Chuẩn Bộ (≥ ${spec.minPassPct}%)`, 'Hoàn thành cụm bài chuẩn Bộ GD&ĐT dưới áp lực đồng hồ.', { thptMode: 'stage_primary', questionType: spec.thptPrimaryType, unitCursor: 2, count: 2, tier: 'medium', duration: '15 phút' }),

            mkStep(25, 3, 'thpt-reading', 'read', 'Tầng Khó · 1/3', 'Tầng Khó #1 · Đề Sở Chuyên & Bẫy Paraphrase Tầng Sâu', 'Đối chiếu cụm câu gốc trong văn bản với câu diễn đạt lại mức C1–C2.', { thptMode: 'stage_primary', questionType: sNum >= 7 ? 'reading_10' : spec.thptPrimaryType, differentiatorCluster: sNum >= 8 ? 'paraphrase_inference' : '', unitCursor: 3, count: 2, tier: 'hard', duration: '16 phút' }),
            mkStep(26, 3, 'thpt-reading', 'read', 'Tầng Khó · 2/3', 'Tầng Khó #2 · Suy Luận Ngầm & Bẫy Đảo Cực NOT / EXCEPT', 'Kiểm chứng từng đáp án bằng bằng chứng trích trực tiếp, không đoán cảm tính.', { thptMode: 'stage_primary', questionType: sNum >= 7 ? 'reading_10' : spec.thptPrimaryType, differentiatorCluster: sNum >= 8 ? 'insertion_neg_summary' : '', unitCursor: 4, count: 2, tier: 'hard', duration: '16 phút' }),
            mkStep(27, 3, 'thpt-reading', 'read', 'Tầng Khó · Chốt', `Tầng Khó #3 · Sát Hạch Phân Hóa 9+ (${spec.focusFormat})`, 'Vượt ngưỡng câu phân hóa cao nhất của dạng bài trong Chặng.', { thptMode: 'stage_primary', questionType: sNum >= 7 ? 'reading_10' : (spec.thptFormats[spec.thptFormats.length - 1] || spec.thptPrimaryType), differentiatorCluster: sNum >= 8 ? 'full_9plus' : '', unitCursor: 0, count: 2, tier: 'hard', duration: '18 phút' }),

            mkStep(28, 3, 'thpt-spiral', 'read', 'Xoắn Ốc 70/30', `Ôn Trộn Xoắn Ốc Vòng 1 · ${spiralText}`, 'Nạp trực tiếp từ stage-' + pad2(sNum) + '.json: 70% dạng mới của Chặng kết hợp 30% ôn dạng của các Chặng trước.', { thptMode: 'stage_spiral', unitCursor: 0, count: 3, spiralMix: spiralText, duration: '15 phút' }),
            mkStep(29, 3, 'thpt-spiral', 'read', 'Xoắn Ốc 70/30', `Ôn Trộn Xoắn Ốc Vòng 2 · Đổi Tốc Độ & Bẫy Nhiễu`, '70/30 hỗn hợp đa dạng THPT thật, rút ngắn thời gian đọc lại 15%.', { thptMode: 'stage_spiral', unitCursor: 1, count: 3, spiralMix: spiralText, duration: '14 phút' }),
            mkStep(30, 3, 'thpt-spiral', 'read', 'Xoắn Ốc 70/30', `Ôn Trộn Xoắn Ốc Vòng 3 · Khóa Phản Xạ Chống Quên`, 'Trộn 70% micro-drill Chặng mới + 30% micro-drill các Chặng trước để khóa chống quên.', { thptMode: 'micro_drill', thptSubSkill: 'spiral_mix', count: 15, spiralMix: spiralText, duration: '12 phút' }),

            // HỌC PHẦN 4 (6 bước): FSRS Săn Câu Sai + Mini/Full Mock Chặng
            mkStep(31, 4, 'thpt-rematch', 'srs', 'Rematch #1', 'Tái Đấu (Rematch) Câu Sai Chặng · Lần 1', 'Hệ thống gom câu sai Ngữ pháp & Đọc hiểu THPT trong Chặng để giải lại sạch lỗi.', { round: 1, duration: '10 phút' }),
            mkStep(32, 4, 'thpt-rematch', 'srs', 'Rematch #2', 'Tái Đấu (Rematch) Từ Dễ Nhầm & Câu Phân Vân · Lần 2', 'Khóa chắc các câu từng băn khoăn 50/50 trước khi làm đề kiểm tra Chặng.', { round: 2, duration: '10 phút' }),
            mkStep(33, 4, 'srs-clear', 'srs', 'FSRS · 0 Nợ', `Dọn Sạch Nợ FSRS Ngữ Pháp & Từ Vựng Chặng ${sNum}`, 'Bắt buộc đưa hàng đợi ôn sai FSRS (Ngữ pháp + Từ vựng B2–C2) về 0 mục tồn đọng.', { duration: '10 phút' }),
            mkStep(34, 4, 'thpt-paraphrase', 'vocab', 'Paraphrase Map', 'Paraphrase Speed Drill · Nối 15 Cặp Text ↔ Câu Hỏi', 'Luyện phản xạ bắt từ đồng nghĩa B2–C1 giữa đoạn đọc hiểu THPT và 4 phương án.', { thptMode: 'paraphrase_drill', questionType: sNum >= 8 ? 'reading_10' : 'reading_8', count: 2, duration: '10 phút' }),
            mkStep(35, 4, 'thpt-mock', 'mock', `Mock · ${spec.mockCount} câu`, `Đề Kiểm Tra Chặng ${sNum} (${spec.mockCount} câu / ${spec.mockMins} phút · ≥ ${spec.minPassPct}%)`, `Thi thử bấm giờ nghiêm ngặt ${spec.mockCount} câu từ kho đề THPT nguyên bản để đo điểm Band ${spec.bandMax}.`, { thptMode: 'stage_mock', questionsCount: spec.mockCount, durationMinutes: spec.mockMins, duration: `${spec.mockMins} phút` }),
            mkStep(36, 4, 'thpt-postmortem', 'srs', 'Chốt Chặng', `Post-Mortem Take Note & Mở Khóa ${sNum < 10 ? `Chặng ${sNum + 1}` : 'Tốt Nghiệp THPT'}`, 'Ghi chú tổng kết bẫy sai của Chặng vào Sổ tay Take Note và chính thức thăng hạng Band.', { duration: '5 phút' })
        ];

        return {
            stageNum: sNum,
            bandMin: spec.bandMin,
            bandMax: spec.bandMax,
            minPassPct: spec.minPassPct,
            title: spec.title,
            subtitle: spec.subtitle,
            description: spec.description,
            focusFormat: spec.focusFormat,
            pillarId: spec.pillarId,
            thptPrimaryType: spec.thptPrimaryType,
            thptFormats: spec.thptFormats,
            vocabDecks: [...spec.vocab1, ...spec.vocab2],
            grammarTopics: spec.grammarTopics,
            modules: [
                `Học phần 1 · Từ vựng Siêu Khó B2–C2 (${spec.vocab1.length + spec.vocab2.length} bộ · 8 bước)`,
                `Học phần 2 · Lõi Ngữ pháp (${spec.grammarTopics.length} chuyên đề) & Săn bẫy (8 bước)`,
                `Học phần 3 · ${spec.focusFormat} 3 Tầng + Xoắn ốc 70/30 (14 bước)`,
                `Học phần 4 · Rematch Săn Lỗi + FSRS Clear + Mock ${spec.mockCount} câu (6 bước)`
            ],
            steps
        };
    });
}

function buildHskStages(topicsMap = null) {
    const chunkRange = (baseOff, totalLen, count, idx) => {
        const start = baseOff + Math.floor((totalLen * idx) / count);
        const end = baseOff + Math.floor((totalLen * (idx + 1)) / count);
        return [start, Math.max(start + 1, end)];
    };

    // Chặng 1: HSK 0 — 24 bước (Pinyin Tones, Thanh mẫu, Vần kép/mũi, Bẫy người Việt, 100 Chữ/Từ vỡ lòng)
    const pyLessonSpecs = [
        { mod: 1, tag: 'Thanh điệu & Vần đơn', title: 'Bài 1 · 4 Thanh điệu + Thanh nhẹ (mā · má · mǎ · mà · ma)', desc: 'Nghe chuẩn 5 thanh điệu mẫu trên âm gốc ma (mā · má · mǎ · mà · ma) và phân biệt đúng 4 thanh điệu trong bài luyện nghe.', guideHint: '1) Bấm nghe hết 5 thẻ thanh điệu bên trái → 2) Bấm 🔊 Nghe câu hỏi bên phải rồi chọn thanh điệu bạn nghe được → 3) Đạt 3 câu để Hoàn thành.', pyGuide: { kind: 'tones', targetQuiz: 3, pool: ['ma'] } },
        { mod: 1, tag: 'Nhóm Âm Môi', title: 'Bài 2 · 4 Thanh mẫu Môi: b · p · m · f', desc: 'Phân biệt âm không bật hơi (b) với âm bật hơi mạnh (p) và âm mũi/răng môi (m, f) qua file thu bản xứ thật.', guideHint: '1) Bấm nghe các âm b/p/m/f bên trái → 2) Vượt 3 câu Quiz lọc riêng nhóm b/p/m/f → 3) Hoàn thành Bước.', pyGuide: { kind: 'initials', initials: ['b', 'p', 'm', 'f'], targetQuiz: 3 } },
        { mod: 1, tag: 'Nhóm Đầu Lưỡi', title: 'Bài 3 · 4 Thanh mẫu Đầu lưỡi: d · t · n · l', desc: 'Luyện bật hơi đầu lưỡi (d vs t) và phân biệt rõ âm mũi n với âm biên l.', guideHint: '1) Nghe so sánh d/t và n/l → 2) Đạt 3 câu Quiz nhóm d/t/n/l → 3) Hoàn thành Bước.', pyGuide: { kind: 'initials', initials: ['d', 't', 'n', 'l'], targetQuiz: 3 } },
        { mod: 1, tag: 'Nhóm Cuống Lưỡi', title: 'Bài 4 · 3 Thanh mẫu Cuống lưỡi: g · k · h', desc: 'Luyện phát âm sâu từ vòm mềm g/k và âm xát họng nhẹ h (không phát như "kh" nặng của tiếng Việt).', guideHint: '1) Nghe kỹ g/k/h với 4 thanh điệu → 2) Đạt 3 câu Quiz g/k/h → 3) Hoàn thành Bước.', pyGuide: { kind: 'initials', initials: ['g', 'k', 'h'], targetQuiz: 3 } },
        { mod: 1, tag: 'Nhóm Mặt Lưỡi', title: 'Bài 5 · 3 Âm Mặt lưỡi: j · q · x', desc: 'Lưỡi phẳng chạm vòm cứng khi ghép với vần i và ü (j/q/x đi với u đọc như ü). Bẫy rất hay gặp với người Việt!', guideHint: '1) Nghe thử j/q/x (chú ý âm gió ở q) → 2) Đạt 3 câu Quiz j/q/x → 3) Hoàn thành Bước.', pyGuide: { kind: 'initials', initials: ['j', 'q', 'x'], targetQuiz: 3 } },
        { mod: 1, tag: 'Nhóm Cong Lưỡi', title: 'Bài 6 · 4 Âm Uốn lưỡi: zh · ch · sh · r', desc: 'Cuộn đầu lưỡi ra sau ngạc cứng để phát chuẩn nhóm zh, ch, sh, r khác hoàn toàn z, c, s.', guideHint: '1) Nghe từng âm zhi/chi/shi/ri → 2) Đạt 3 câu Quiz nhóm cong lưỡi → 3) Hoàn thành Bước.', pyGuide: { kind: 'initials', initials: ['zh', 'ch', 'sh', 'r'], targetQuiz: 3 } },
        { mod: 1, tag: 'Nhóm Đầu Răng', title: 'Bài 7 · 3 Âm Đầu răng thẳng lưỡi: z · c · s', desc: 'Giữ thẳng đầu lưỡi chạm mặt sau răng cửa để phát z (không bật hơi), c (bật xì mạnh) và s.', guideHint: '1) Nghe bộ ba zi/ci/si → 2) Đạt 3 câu Quiz nhóm z/c/s → 3) Hoàn thành Bước.', pyGuide: { kind: 'initials', initials: ['z', 'c', 's'], targetQuiz: 3 } },
        { mod: 1, tag: 'Tổng kết Thanh mẫu', title: 'Bài 8 · Kiểm tra Nghe 21 Thanh mẫu & Vần đơn', desc: 'Tổng duyệt phản xạ tai nghe phân biệt toàn bộ 21 thanh mẫu tiếng Quan Thoại đạt 5 câu đúng.', guideHint: '1) Hoàn thành 5 câu nghe tổng hợp 21 thanh mẫu → 2) Bấm Hoàn thành Học phần 1.', pyGuide: { kind: 'quiz', targetQuiz: 5, pool: ['ba', 'pa', 'ma', 'da', 'ta', 'ga', 'ka', 'ji', 'qi', 'xi', 'zhi', 'chi', 'shi', 'zi', 'ci', 'si'] } },

        { mod: 2, tag: 'Vần kép mở rộng', title: 'Bài 9 · Vận mẫu kép: ai · ei · ao · ou', desc: 'Luyện lướt mượt giữa 2 nguyên âm ghép ai, ei, ao, ou và cách đặt dấu thanh điệu chuẩn lên nguyên âm chính.', guideHint: '1) Bấm nghe các âm chứa ai/ei/ao/ou → 2) Vượt 3 câu Quiz vần kép → 3) Hoàn thành Bước.', pyGuide: { kind: 'finals', finals: ['ai', 'ei', 'ao', 'ou'], targetQuiz: 3 } },
        { mod: 2, tag: 'Vần mũi trước', title: 'Bài 10 · Vận mẫu mũi trước (-n): an · en · in · un', desc: 'Phát âm gọn lưỡi chạm lợi trên kết thúc bằng -n (khác -ng mở sâu).', guideHint: '1) Nghe thử an/en/in/un → 2) Vượt 3 câu Quiz vần mũi trước → 3) Hoàn thành Bước.', pyGuide: { kind: 'finals', finals: ['an', 'en', 'in', 'un'], targetQuiz: 3 } },
        { mod: 2, tag: 'Vần mũi sau', title: 'Bài 11 · Vận mẫu mũi sau (-ng): ang · eng · ing · ong', desc: 'Mở khoang miệng đẩy âm vang mũi cuống họng khi kết thúc bằng -ng.', guideHint: '1) Nghe đối chiếu ang/eng/ing/ong → 2) Vượt 3 câu Quiz vần mũi sau → 3) Hoàn thành Bước.', pyGuide: { kind: 'finals', finals: ['ang', 'eng', 'ing', 'ong'], targetQuiz: 3 } },
        { mod: 2, tag: 'Bẫy Người Việt #1', title: 'Bài 12 · Phá Bẫy Cong lưỡi (zh/ch/sh) vs Đầu lưỡi (z/c/s)', desc: 'Nghe trực tiếp cặp đối chiếu kinh điển zhi/zi, chi/ci, shi/si, shan/san để không bao giờ nói ngọng.', guideHint: '1) Bấm nghe từng cặp đối chiếu zhi/zi, chi/ci... → 2) Đạt 4 câu Quiz cặp bẫy → 3) Hoàn thành Bước.', pyGuide: { kind: 'traps', trapIndexes: [0], targetQuiz: 4, pool: ['zhi', 'zi', 'chi', 'ci', 'shi', 'si', 'zhao', 'zao', 'shan', 'san'] } },
        { mod: 2, tag: 'Bẫy Người Việt #2', title: 'Bài 13 · Phá Bẫy Bật hơi (p/t/k/q) & Mặt lưỡi (j/q/x)', desc: 'Phân biệt chính xác b/p, d/t, g/k và nhóm mặt lưỡi j/q/x trước âm u/i.', guideHint: '1) Nghe cặp bật hơi b/p, d/t, g/k, j/q/x → 2) Đạt 4 câu Quiz → 3) Hoàn thành Bước.', pyGuide: { kind: 'traps', trapIndexes: [1, 2], targetQuiz: 4, pool: ['ba', 'pa', 'da', 'ta', 'ga', 'ka', 'ji', 'qi', 'xi', 'ju', 'qu', 'xu'] } },
        { mod: 2, tag: 'Kiểm tra HSK 0', title: 'Bài 14 · Tổng Duyệt Tai Nghe 413 Pinyin (≥ 5 câu)', desc: 'Bài chốt phần Pinyin HSK 0: nghe ngẫu nhiên trên toàn kho 413 âm tiết người thật trước khi viết Hán tự.', guideHint: '1) Hoàn thành 5 câu nghe tổng duyệt Pinyin → 2) Chuyển sang Học phần 3 Tập Viết Nét.', pyGuide: { kind: 'quiz', targetQuiz: 5 } }
    ];

    const stage1Steps = pyLessonSpecs.map((p, idx) => ({
        id: `hsk_s1_${idx + 1}`,
        moduleNum: p.mod,
        skill: 'listen',
        tag: p.tag,
        title: p.title,
        desc: p.desc,
        guideHint: p.guideHint,
        action: 'pinyin',
        level: 1,
        pyGuide: p.pyGuide
    }));

    for (let i = 0; i < 2; i++) {
        const [a, b] = chunkRange(0, 16, 2, i);
        stage1Steps.push({
            id: `hsk_s1_${15 + i}`,
            moduleNum: 3,
            skill: 'write',
            tag: `8 Nét Cơ Bản (${a + 1}–${b})`,
            title: `Bài ${15 + i} · Tập Viết 8 Nét Cơ Bản · Phần ${i + 1}/2 (${b - a} chữ)`,
            desc: `Luyện đúng 8 nét cơ bản và quy tắc bút thuận trên ${b - a} chữ Hán minh họa vỡ lòng (ngang trước sổ sau, phẩy trước mác sau).`,
            guideHint: `1) Lưới bên phải chỉ hiển thị ${b - a} chữ của phần này → 2) Viết đúng chiều theo chấm đỏ ít nhất 2 chữ → 3) Bấm Hoàn thành Bước.`,
            action: 'strokes',
            level: 1,
            slice: [a, b],
            reqStrokeCountInSlice: 2
        });
    }
    const survivalChunks = [
        [
            { s: '你好', p: 'nǐ hǎo', hv: 'nhĩ hảo', vi: 'Xin chào!', topic: 'Giao tiếp sinh tồn' },
            { s: '早上好', p: 'zǎo shang hǎo', hv: 'tảo thượng hảo', vi: 'Chào buổi sáng!', topic: 'Giao tiếp sinh tồn' },
            { s: '谢谢', p: 'xiè xie', hv: 'tạ tạ', vi: 'Cảm ơn!', topic: 'Giao tiếp sinh tồn' },
            { s: '不客气', p: 'bú kè qi', hv: 'bất khách khí', vi: 'Không có gì / Đừng khách sáo!', topic: 'Giao tiếp sinh tồn' },
            { s: '对不起', p: 'duì bu qǐ', hv: 'đối bất khởi', vi: 'Xin lỗi!', topic: 'Giao tiếp sinh tồn' },
            { s: '没关系', p: 'méi guān xi', hv: 'một quan hệ', vi: 'Không sao đâu!', topic: 'Giao tiếp sinh tồn' },
            { s: '再见', p: 'zài jiàn', hv: 'tái kiến', vi: 'Tạm biệt!', topic: 'Giao tiếp sinh tồn' },
            { s: '好的', p: 'hǎo de', hv: 'hảo đích', vi: 'Được / Vâng ạ!', topic: 'Giao tiếp sinh tồn' }
        ],
        [
            { s: '请问', p: 'qǐng wèn', hv: 'thỉnh vấn', vi: 'Xin hỏi...', topic: 'Giao tiếp sinh tồn' },
            { s: '多少钱', p: 'duō shao qián', hv: 'đa thiểu tiền', vi: 'Bao nhiêu tiền?', topic: 'Giao tiếp sinh tồn' },
            { s: '太贵了', p: 'tài guì le', hv: 'thái quý liễu', vi: 'Đắt quá rồi!', topic: 'Giao tiếp sinh tồn' },
            { s: '我要这个', p: 'wǒ yào zhè ge', hv: 'ngã yếu giá cá', vi: 'Tôi lấy cái này.', topic: 'Giao tiếp sinh tồn' },
            { s: '我听不懂', p: 'wǒ tīng bu dǒng', hv: 'ngã thính bất đổng', vi: 'Tôi nghe không hiểu.', topic: 'Giao tiếp sinh tồn' },
            { s: '请再说一遍', p: 'qǐng zài shuō yí biàn', hv: 'thỉnh tái thuyết nhất biến', vi: 'Làm ơn nói lại một lần nữa.', topic: 'Giao tiếp sinh tồn' },
            { s: '洗手间在哪', p: 'xǐ shǒu jiān zài nǎ', hv: 'tẩy thủ gian tại na', vi: 'Nhà vệ sinh ở đâu?', topic: 'Giao tiếp sinh tồn' },
            { s: '没问题', p: 'méi wèn tí', hv: 'một vấn đề', vi: 'Không vấn đề gì!', topic: 'Giao tiếp sinh tồn' }
        ]
    ];
    for (let i = 0; i < survivalChunks.length; i++) {
        stage1Steps.push({
            id: `hsk_s1_v${i + 1}`,
            moduleNum: 3,
            skill: 'vocab',
            tag: i === 0 ? 'Sinh Tồn (1–8)' : 'Sinh Tồn (9–16)',
            title: `Bài ${17 + i} · 16 Câu Giao Tiếp Sinh Tồn · Phần ${i + 1}/2 (8 câu)`,
            desc: `Làm quen 8 câu/cụm giao tiếp mở miệng đầu tiên theo thẻ Flashcard 3D (kèm Pinyin, Hán-Việt, nghĩa Việt & phát âm bản xứ) rồi làm Quiz nhanh.`,
            guideHint: `1) Lật từng thẻ Flashcard (8 câu) → 2) Bấm Bắt đầu Quiz → 3) Bấm Hoàn thành Bước.`,
            action: 'vocab',
            level: 1,
            customItems: survivalChunks[i]
        });
    }
    stage1Steps.push(
        { id: 'hsk_s1_21', moduleNum: 4, skill: 'read', tag: 'Sổ SRS HSK', title: 'Bài 19 · Khởi Động Sổ Ôn Tập Thông Minh SRS 1–3–7', desc: 'Nạp thẻ HSK đầu tiên vào hàng đợi FSRS v5 và tập lật thẻ ôn ngắt quãng để không quên chữ.', guideHint: '1) Lật thẻ và chấm mức nhớ (Tốt / Dễ) → 2) Bấm Hoàn thành Bước.', action: 'srs', level: 1 },
        { id: 'hsk_s1_22', moduleNum: 4, skill: 'read', tag: 'Ghép Câu Cơ Bản', title: 'Bài 20 · Làm Quen Trật Tự Câu Tiếng Trung & Dịch', desc: 'Thực hành ghép các mảnh từ thành câu Chủ – Vị – Tân chuẩn ngữ pháp.', guideHint: '1) Bấm chọn lần lượt từng từ ghép thành câu đúng → 2) Bấm Hoàn thành Bước.', action: 'exam', subMode: 'ordering', level: 1, drillIdx: 4, drillId: 'ord_0' },
        { id: 'hsk_s1_23', moduleNum: 4, skill: 'read', tag: 'Định Bậc Radar', title: 'Bài 21 · Test Định Bậc & Vẽ Biểu Đồ Radar 5 Kỹ Năng', desc: 'Làm bài 15 câu đánh giá tổng lực 5 trục (Nghe · Hán tự · Từ vựng · Ngữ pháp · Đọc dịch).', guideHint: '1) Chọn đáp án 15 câu và bấm Chấm Định Bậc → 2) Xem Radar 5 trục và bấm Hoàn thành Bước.', action: 'placement', level: 1 },
        { id: 'hsk_s1_24', moduleNum: 4, skill: 'srs', tag: 'Chốt Chặng 1', title: 'Bài 22 · Tổng Kết Chặng 1 (HSK 0) Vào Sổ Take Note', desc: 'Lưu bộ ghi chú phát âm Pinyin và bẫy cong lưỡi vào Sổ tay cá nhân để chính thức sang HSK 1.', guideHint: 'Ghi lưu tổng kết Chặng 1 HSK 0 và mở đà sang Chặng 2.', action: 'hsk-postmortem', level: 1 }
    );

    const hskSpecs = [
        { s: 2, lv: 1, studioLv: 1, label: 'HSK 1', art: '/assets/vn-art/truc-thu-phap.jpg', title: 'Chặng 2 · HSK 1: Giao Tiếp & Chữ Hán Nền Tảng', sub: '500 từ (~9 từ/bài) · 300 chữ · 48 ngữ pháp', desc: 'Nạp trọn bộ 500 từ vựng HSK 1 chia nhỏ theo chủ đề (~9 từ/bài), viết hết 300 chữ Hán nền tảng và nắm 48 điểm ngữ pháp cốt lõi.', vOff: 0, vLen: 500, vSteps: 56, sOff: 0, sLen: 300, sSteps: 8, gOff: 0, gLen: 48, gSteps: 6, passageIdx: 0, passageId: 'hsk_read_1_2', drillIdx: 0, drillId: 'ord_1' },
        { s: 3, lv: 2, studioLv: 2, label: 'HSK 2', art: '/assets/vn-art/sen-lua.jpg', title: 'Chặng 3 · HSK 2: Đời Sống Hàng Ngày & Bổ Ngữ', sub: '772 từ (~9 từ/bài) · 300 chữ · 82 ngữ pháp', desc: 'Phủ 772 từ giao tiếp hàng ngày HSK 2 theo từng bài nhỏ (~9 từ/bài), rèn nét viết 300 chữ và làm chủ 82 điểm ngữ pháp.', vOff: 0, vLen: 772, vSteps: 86, sOff: 0, sLen: 300, sSteps: 8, gOff: 0, gLen: 82, gSteps: 8, passageIdx: 5, passageId: 'hsk_read_2', drillIdx: 5, drillId: 'ord_5' },
        { s: 4, lv: 3, studioLv: 3, label: 'HSK 3', art: '/assets/vn-art/hoa-mai-van-may.jpg', title: 'Chặng 4 · HSK 3: Câu Phức & Bấm Tách Từ Ngữ Cảnh', sub: '973 từ (~9 từ/bài) · 300 chữ · 81 ngữ pháp', desc: 'Làm chủ 973 từ vựng trung-sơ cấp chia nhỏ ~9 từ/bài, viết thành thạo 300 chữ HSK 3 và chinh phục 81 cấu trúc câu phức.', vOff: 0, vLen: 973, vSteps: 109, sOff: 0, sLen: 300, sSteps: 8, gOff: 0, gLen: 81, gSteps: 8, passageIdx: 6, passageId: 'hsk_read_3', drillIdx: 1, drillId: 'ord_2' },
        { s: 5, lv: 4, studioLv: 4, label: 'HSK 4', art: '/assets/vn-art/den-dau-trang-sach.jpg', title: 'Chặng 5 · HSK 4: Công Sở, Xã Hội & Đoạn Văn', sub: '1.000 từ (~9 từ/bài) · 300 chữ · 76 ngữ pháp', desc: 'Chinh phục 1.000 từ vựng HSK 4 chia lô nhỏ ~9 từ/bài, viết 300 chữ HSK 4 và giải mã 76 điểm ngữ pháp đoạn văn liên kết.', vOff: 0, vLen: 1000, vSteps: 112, sOff: 0, sLen: 300, sSteps: 8, gOff: 0, gLen: 76, gSteps: 8, passageIdx: 1, passageId: 'hsk_read_3_4', drillIdx: 6, drillId: 'ord_6' },
        { s: 6, lv: 5, studioLv: 5, label: 'HSK 5', art: '/assets/vn-art/cuon-thu-hoa-cuc.jpg', title: 'Chặng 6 · HSK 5: Báo Chí, Bình Luận & Thành Ngữ', sub: '1.071 từ (~9 từ/bài) · 300 chữ · 71 ngữ pháp', desc: 'Xử lý 1.071 từ HSK 5 chia nhỏ ~9 từ/bài, viết 300 chữ khó và 71 cấu trúc văn viết báo chí – nghị luận.', vOff: 0, vLen: 1071, vSteps: 119, sOff: 0, sLen: 300, sSteps: 8, gOff: 0, gLen: 71, gSteps: 8, passageIdx: 7, passageId: 'hsk_read_5', drillIdx: 2, drillId: 'ord_3' },
        { s: 7, lv: 6, studioLv: 6, label: 'HSK 6', art: '/assets/vn-art/phap-lam-hue-ngu-phap.jpg', title: 'Chặng 7 · HSK 6: Văn Phong Trang Trọng & Cận Nghĩa', sub: '1.140 từ (~9 từ/bài) · 300 chữ · 67 ngữ pháp', desc: 'Phân biệt tinh tế 1.140 từ vựng HSK 6 chia nhỏ ~9 từ/bài, viết 300 chữ học thuật và bóc tách 67 cấu trúc ngữ pháp cao cấp.', vOff: 0, vLen: 1140, vSteps: 127, sOff: 0, sLen: 300, sSteps: 8, gOff: 0, gLen: 67, gSteps: 8, passageIdx: 8, passageId: 'hsk_read_6', drillIdx: 7, drillId: 'ord_7' },
        { s: 8, lv: 7, studioLv: 7, label: 'HSK 7', art: '/assets/vn-art/sao-truc-song-nuoc.jpg', title: 'Chặng 8 · HSK 7: Tiền Cao Cấp GF0025-2021', sub: '1.880 từ (~9 từ/bài) · 400 chữ · 50 ngữ pháp', desc: 'Phần 1 kho Cao cấp 7–9 mới GF0025-2021: 1.880 từ vựng chia nhỏ ~9 từ/bài, 400 chữ Hán mở rộng và 50 cấu trúc cao cấp đầu.', vOff: 0, vLen: 1880, vSteps: 209, sOff: 0, sLen: 400, sSteps: 8, gOff: 0, gLen: 50, gSteps: 8, passageIdx: 2, passageId: 'hsk_read_5_6', drillIdx: 8, drillId: 'ord_8' },
        { s: 9, lv: 8, studioLv: 7, label: 'HSK 8', art: '/assets/vn-art/tam-quan-suong.jpg', title: 'Chặng 9 · HSK 8: Học Thuật, Nghị Luận & Biên Dịch', sub: '1.880 từ (~9 từ/bài) · 400 chữ · 50 ngữ pháp', desc: 'Phần 2 kho Cao cấp 7–9 GF0025-2021: 1.880 từ học thuật chia nhỏ ~9 từ/bài, 400 chữ viết hiếm và 50 cấu trúc nghị luận chuyên sâu.', vOff: 1880, vLen: 1880, vSteps: 209, sOff: 400, sLen: 400, sSteps: 8, gOff: 50, gLen: 50, gSteps: 8, passageIdx: 3, passageId: 'hsk_read_7_9', drillIdx: 3, drillId: 'ord_4' },
        { s: 10, lv: 9, studioLv: 7, label: 'HSK 9', art: '/assets/vn-art/khue-van-cac-suong.jpg', title: 'Chặng 10 · HSK 9: Tinh Thông Toàn Diện (3.000 Chữ · 11.092 Từ)', sub: '1.876 từ (~9 từ/bài) · 400 chữ · 48 ngữ pháp', desc: 'Chặng về đích tinh thông toàn bộ kho 11.092 từ chia nhỏ ~9 từ/bài, hoàn tất 400 chữ Hán cuối cùng, 48 ngữ pháp đỉnh và tốt nghiệp HSK 9.', vOff: 3760, vLen: 1876, vSteps: 209, sOff: 800, sLen: 400, sSteps: 8, gOff: 100, gLen: 48, gSteps: 8, passageIdx: 9, passageId: 'hsk_read_9', drillIdx: 9, drillId: 'ord_9' }
    ];

    const stages = [{
        stageNum: 1,
        lv: 0,
        studioLevel: 1,
        lvLabel: 'HSK 0',
        art: '/assets/vn-art/trong-dong-but-long.jpg',
        title: 'Chặng 1 · HSK 0: Khai Môn Pinyin, 8 Nét Cơ Bản & Sinh Tồn (22 bước)',
        subtitle: '413 âm Pinyin · 16 chữ 8 nét cơ bản · 16 câu sinh tồn · Test Đầu Vào',
        description: 'Học có lộ trình từng nhóm thanh điệu, thanh mẫu (b/p/m/f... zh/ch/sh/r), bẫy người Việt hay nhầm, 16 chữ minh họa 8 nét cơ bản và 16 từ/cụm giao tiếp mở miệng đầu tiên.',
        modules: [
            'Học phần 1 · 4 Thanh điệu & 21 Thanh mẫu (8 bước)',
            'Học phần 2 · Vận mẫu kép, Vần mũi & Phá bẫy phát âm (6 bước)',
            'Học phần 3 · 8 Nét Cơ Bản (16 chữ) & 16 Câu Sinh Tồn (4 bước)',
            'Học phần 4 · Khởi động SRS, Ghép câu & Test Định Bậc (4 bước)'
        ],
        steps: stage1Steps
    }];

    const HSK1_TOPIC_GOALS = [
        '🎯 Nói được: "你好！我叫明，请问你叫什么名字？" (Chào hỏi, tự giới thiệu tên & hỏi tên)',
        '🎯 Nói được: "这个多少钱？十块钱。" (Đếm số, hỏi giá & dùng lượng từ 个 / 块)',
        '🎯 Nói được: "我是越南人，我爸爸是医生。" (Nói quốc tịch, gia đình & nghề nghiệp)',
        '🎯 Nói được: "今天星期几？现在八点。" (Hỏi giờ, thứ, ngày tháng & lịch hẹn)',
        '🎯 Nói được: "我想喝茶，吃米饭。" (Gọi đồ ăn thức uống & nói sở thích)',
        '🎯 Nói được: "请问，火车站在哪儿？" (Hỏi đường, vị trí & phương tiện đi lại)',
        '🎯 Nói được: "我在学汉语，用手机听音频。" (Nói về việc học tiếng Trung & thiết bị)',
        '🎯 Nói được: "你在哪儿工作？我在公司上班。" (Hỏi nơi làm việc & giao tiếp công sở)',
        '🎯 Nói được: "今天天气很好，我很高兴。" (Miêu tả thời tiết, cảm xúc & sức khỏe)',
        '🎯 Nói được: "这个很大，那个很便宜。" (So sánh, khen chê tính chất sự vật)',
        '🎯 Nói được: "请进，请坐，谢谢你的帮忙！" (Mời mọc, nhờ vả & tương tác hằng ngày)',
        '🎯 Nói được: "因为下雨，所以我没去。" (Nối câu hoàn chỉnh bằng phó từ & liên từ)'
    ];

    hskSpecs.forEach(sp => {
        const prefix = `hsk_s${sp.s}`;
        const steps = [];
        const modules = [];
        const topicList = topicsMap && Array.isArray(topicsMap[String(sp.lv)]) ? topicsMap[String(sp.lv)] : null;

        if (topicList && topicList.length) {
            let lessonNum = 1;
            let vGlobalIdx = 0;
            topicList.forEach((tp, tIdx) => {
                const modNum = tIdx + 1;
                const vChunks = Math.max(1, Math.ceil(tp.count / 9));
                for (let ci = 0; ci < vChunks; ci++) {
                    const [a, b] = chunkRange(tp.start, tp.count, vChunks, ci);
                    vGlobalIdx += 1;
                    steps.push({
                        id: `${prefix}_v${vGlobalIdx}`,
                        moduleNum: modNum,
                        skill: 'vocab',
                        tag: tp.name,
                        title: `Bài ${lessonNum++} · ${tp.name} (${ci + 1}/${vChunks} · ${b - a} từ)`,
                        desc: `Học ${b - a} từ chủ đề "${tp.name}" (Dễ → Khó) bằng thẻ Flashcard 3D và làm 4 câu kiểm tra nhanh.`,
                        guideHint: `1) Lật thẻ Flashcard 3D (${b - a} từ) → 2) Bấm Làm Quiz 4 câu → 3) Bấm Hoàn thành Bước.`,
                        action: 'vocab',
                        level: sp.studioLv,
                        slice: [a, b]
                    });
                }
                const hasStroke = tIdx < sp.sSteps;
                if (hasStroke) {
                    const [sa, sb] = chunkRange(sp.sOff, sp.sLen, sp.sSteps, tIdx);
                    steps.push({
                        id: `${prefix}_w${tIdx + 1}`,
                        moduleNum: modNum,
                        skill: 'write',
                        tag: `Tập viết · ${tp.name}`,
                        title: `Bài ${lessonNum++} · Tập Viết Nét · ${tp.name} (${sb - sa} chữ)`,
                        desc: `Tập viết từng nét đúng chiều bút thuận cho ${sb - sa} chữ Hán sau chủ đề "${tp.name}".`,
                        guideHint: `1) Lưới bên phải lọc đúng ${sb - sa} chữ phần này → 2) Viết đúng nét ít nhất 2 chữ → 3) Bấm Hoàn thành Bước.`,
                        action: 'strokes',
                        level: sp.studioLv,
                        slice: [sa, sb],
                        reqStrokeCountInSlice: 2
                    });
                }
                const hasGram = tIdx < sp.gSteps;
                if (hasGram) {
                    const [ga, gb] = chunkRange(sp.gOff, sp.gLen, sp.gSteps, tIdx);
                    steps.push({
                        id: `${prefix}_g${tIdx + 1}`,
                        moduleNum: modNum,
                        skill: 'grammar',
                        tag: `Ngữ pháp · ${tp.name}`,
                        title: `Bài ${lessonNum++} · Ngữ Pháp · ${tp.name} (${gb - ga} điểm)`,
                        desc: `Học ${gb - ga} điểm ngữ pháp (bấm tách từ xem Pinyin/Hán-Việt & làm nhanh 3 câu nhận diện).`,
                        guideHint: `1) Đọc ${gb - ga} điểm ngữ pháp → 2) Trả lời Quiz nhận diện ngữ pháp → 3) Bấm Hoàn thành Bước.`,
                        action: 'grammar',
                        level: sp.studioLv,
                        slice: [ga, gb]
                    });
                }
                modules.push(`Chủ đề ${tIdx + 1} · ${tp.name} (${tp.count} từ${hasStroke ? ' · Tập viết' : ''}${hasGram ? ' · Ngữ pháp' : ''})`);
            });
            const endMod = topicList.length + 1;
            const mockLvKey = sp.lv >= 7 ? '7_9' : `hsk${sp.lv}`;
            steps.push(
                { id: `${prefix}_e1`, moduleNum: endMod, skill: 'read', tag: `Đọc Chia Đôi`, title: `Bài ${lessonNum++} · Luyện Đọc Chia Đôi & Dẫn Chứng ${sp.label}`, desc: 'Đọc đoạn văn 2 cột, bôi vàng câu dẫn chứng và trả lời đạt ≥ 67%.', guideHint: '1) Chọn câu dẫn chứng & tra từ → 2) Trả lời đúng ≥ 2/3 câu & Nộp bài.', action: 'exam', subMode: 'reading', level: sp.studioLv, passageIdx: sp.passageIdx, passageId: sp.passageId },
                { id: `${prefix}_e2`, moduleNum: endMod, skill: 'read', tag: `Sắp Xếp Câu`, title: `Bài ${lessonNum++} · Ghép Trật Tự Câu & Dịch Việt–Trung ${sp.label}`, desc: 'Rèn tư duy trật tự ngữ pháp Tiếng Trung chuẩn qua bài tập ghép mảnh từ.', guideHint: '1) Xếp đúng thứ tự câu → 2) Kiểm tra đạt chuẩn.', action: 'exam', subMode: 'ordering', level: sp.studioLv, drillIdx: sp.drillIdx, drillId: sp.drillId },
                { id: `${prefix}_mock`, moduleNum: endMod, skill: 'listen', tag: `Thi Tốt Nghiệp`, title: `Bài ${lessonNum++} · Thi Thử Bấm Giờ ${sp.label} (Đề 1)`, desc: `Cổng đánh giá lên chặng: hoàn thành đề Nghe – Đọc ${sp.label} đạt ≥ 60%.`, guideHint: 'Bấm Bắt đầu Thi Thử và đạt điểm đậu chuẩn để chứng minh năng lực lên chặng.', action: 'exam', subMode: 'mock', level: sp.studioLv, mockLevel: mockLvKey, mockKey: `mock_${mockLvKey}_s1` },
                { id: `${prefix}_srs`, moduleNum: endMod, skill: 'srs', tag: `Dọn Sổ SRS`, title: `Bài ${lessonNum++} · Dọn Hàng Đợi Ôn Tập FSRS v5 (${sp.label})`, desc: 'Ôn toàn bộ thẻ từ HSK đến hạn trong Sổ SRS theo chu kỳ 1–3–7 ngày.', guideHint: 'Ôn sạch thẻ đến hạn trong Sổ SRS.', action: 'srs', level: sp.studioLv },
                { id: `${prefix}_end`, moduleNum: endMod, skill: 'srs', tag: `Chốt ${sp.label}`, title: `Bài ${lessonNum++} · Tổng Kết ${sp.label} & Take Note Chặng ${sp.s}`, desc: sp.s === 10 ? 'Tổng duyệt hoàn tất 10 Chặng · Tốt nghiệp Hán ngữ HSK 9!' : `Lưu tổng kết ${sp.label} vào Sổ Take Note và chuyển sang Chặng ${sp.s + 1}.`, guideHint: 'Bấm hoàn thành để ghi nhật ký học tập vào Take Note và mở Chặng tiếp theo.', action: 'hsk-postmortem', level: sp.studioLv }
            );
            modules.push(`Tổng kết Chặng ${sp.s} · Đọc Chia Đôi, Xếp Câu, Thi Thử ${sp.label}, Dọn Sổ SRS & Chốt Chặng`);
        } else {
            for (let i = 0; i < sp.vSteps; i++) {
                const [a, b] = chunkRange(sp.vOff, sp.vLen, sp.vSteps, i);
                steps.push({
                    id: `${prefix}_v${i + 1}`,
                    moduleNum: 1,
                    skill: 'vocab',
                    tag: `Từ ${sp.label} (${i + 1}/${sp.vSteps})`,
                    title: `Bài ${i + 1} · Từ vựng ${sp.label} · Phần ${i + 1}/${sp.vSteps} (${b - a} từ)`,
                    desc: `Học ${b - a} từ vựng theo chủ đề bằng thẻ Flashcard (kèm Pinyin, Hán-Việt, phát âm bản xứ) và vượt 4 câu kiểm tra nhanh.`,
                    guideHint: `1) Học thẻ từ #${a + 1}–#${b} & bấm '+ Học & SRS' → 2) Trả lời 4 câu Trắc nghiệm Nhanh ở đầu trang → 3) Bấm Hoàn thành Bước.`,
                    action: 'vocab',
                    level: sp.studioLv,
                    slice: [a, b]
                });
            }
            for (let i = 0; i < sp.sSteps; i++) {
                const [a, b] = chunkRange(sp.sOff, sp.sLen, sp.sSteps, i);
                steps.push({
                    id: `${prefix}_w${i + 1}`,
                    moduleNum: 2,
                    skill: 'write',
                    tag: `Viết ${sp.label} (${i + 1}/${sp.sSteps})`,
                    title: `Bài ${sp.vSteps + i + 1} · Tập Viết Nét ${sp.label} · Phần ${i + 1}/${sp.sSteps} (${b - a} chữ)`,
                    desc: `Tập viết từng nét đúng chiều bút thuận cho ${b - a} chữ Hán trong phần này (có tô màu bộ thủ & Mù nét SRS).`,
                    guideHint: `1) Lưới bên phải lọc đúng ${b - a} chữ của phần này → 2) Viết đúng nét ít nhất 2 chữ → 3) Bấm Hoàn thành Bước.`,
                    action: 'strokes',
                    level: sp.studioLv,
                    slice: [a, b],
                    reqStrokeCountInSlice: 2
                });
            }
            for (let i = 0; i < sp.gSteps; i++) {
                const [a, b] = chunkRange(sp.gOff, sp.gLen, sp.gSteps, i);
                steps.push({
                    id: `${prefix}_g${i + 1}`,
                    moduleNum: 3,
                    skill: 'grammar',
                    tag: `Ngữ pháp ${sp.label} (${i + 1}/${sp.gSteps})`,
                    title: `Bài ${sp.vSteps + sp.sSteps + i + 1} · Ngữ Pháp ${sp.label} · Phần ${i + 1}/${sp.gSteps} (${b - a} điểm)`,
                    desc: `Phân tích ${b - a} điểm ngữ pháp chuẩn GF0025-2021; bấm trực tiếp lên bất kỳ chữ Hán nào để tách từ xem Pinyin, Hán-Việt và nghĩa ngay.`,
                    guideHint: `1) Đọc ${b - a} điểm ngữ pháp đang lọc & bấm tách từ trên câu mẫu → 2) Bấm 'Đánh dấu đã học' → 3) Hoàn thành Bước.`,
                    action: 'grammar',
                    level: sp.studioLv,
                    slice: [a, b]
                });
            }
            const bIdx = sp.vSteps + sp.sSteps + sp.gSteps;
            steps.push(
                { id: `${prefix}_e1`, moduleNum: 4, skill: 'read', tag: `Đọc Chia Đôi`, title: `Bài ${bIdx + 1} · Luyện Đọc Chia Đôi & Dẫn Chứng ${sp.label}`, desc: 'Đọc đoạn văn 2 cột, bôi vàng câu dẫn chứng và bấm tra từ trực tiếp bằng Trie Việt–Trung.', guideHint: '1) Chọn câu dẫn chứng & bấm tra từ trên đoạn văn → 2) Trả lời 3 câu hỏi & Nộp bài → 3) Hoàn thành Bước.', action: 'exam', subMode: 'reading', level: sp.studioLv, passageIdx: sp.passageIdx, passageId: sp.passageId },
                { id: `${prefix}_e2`, moduleNum: 4, skill: 'read', tag: `Sắp Xếp Câu`, title: `Bài ${bIdx + 2} · Ghép Trật Tự Câu & Dịch Việt–Trung ${sp.label}`, desc: 'Rèn tư duy trật tự ngữ pháp Tiếng Trung chuẩn qua bài tập ghép mảnh từ & giải thích chi tiết.', guideHint: '1) Xếp đúng thứ tự câu ở tab Sắp xếp câu → 2) Kiểm tra & Hoàn thành Bước.', action: 'exam', subMode: 'ordering', level: sp.studioLv, drillIdx: sp.drillIdx, drillId: sp.drillId },
                { id: `${prefix}_srs`, moduleNum: 4, skill: 'srs', tag: `Dọn Sổ SRS`, title: `Bài ${bIdx + 3} · Dọn Hàng Đợi Ôn Tập FSRS v5 (${sp.label})`, desc: 'Ôn toàn bộ thẻ từ HSK đến hạn trong Sổ SRS theo chu kỳ 1–3–7 ngày để khóa trí nhớ dài hạn.', guideHint: '1) Ôn hết thẻ đến hạn (hoặc nạp thêm 10 thẻ từ cấp này) → 2) Hoàn thành Bước.', action: 'srs', level: sp.studioLv },
                { id: `${prefix}_end`, moduleNum: 4, skill: 'srs', tag: `Chốt ${sp.label}`, title: `Bài ${bIdx + 4} · Tổng Kết ${sp.label} & Take Note Chặng ${sp.s}`, desc: sp.s === 10 ? 'Tổng duyệt hoàn tất 10 Chặng (310 bước) · Tốt nghiệp Hán ngữ HSK 9!' : `Lưu tổng kết ngữ pháp & từ khóa ${sp.label} vào Sổ Take Note và chuyển sang Chặng ${sp.s + 1}.`, guideHint: 'Bấm hoàn thành để ghi nhật ký học tập vào Take Note và mở bước Chặng tiếp theo.', action: 'hsk-postmortem', level: sp.studioLv }
            );
            modules.push(
                `Học phần 1 · Kho Từ Vựng ${sp.label} (${sp.vLen} từ · ${sp.vSteps} bài)`,
                `Học phần 2 · Tập Viết Từng Nét SVG ${sp.label} (${sp.sLen} chữ · ${sp.sSteps} bài)`,
                `Học phần 3 · Ngữ Pháp Thực Chiến & Tách Từ ${sp.label} (${sp.gLen} điểm · ${sp.gSteps} bài)`,
                `Học phần 4 · Đọc Chia Đôi, Xếp Câu, Dọn FSRS & Chốt Chặng ${sp.s} (4 bước)`
            );
        }

        stages.push({
            stageNum: sp.s,
            lv: sp.lv,
            studioLevel: sp.studioLv,
            lvLabel: sp.label,
            art: sp.art,
            title: `${sp.title} (${steps.length} bước)`,
            subtitle: sp.sub,
            description: sp.desc,
            modules,
            moduleGoals: sp.s === 2 ? HSK1_TOPIC_GOALS : null,
            steps
        });
    });

    return stages;
}

window.PersonalizedRoadmapEngine = {
    // 6 Trụ cột kiến thức cốt lõi được chẩn đoán
    pillars: [
        {
            id: 'gap-part12-listening',
            name: 'Part 1 & 2: Bẫy Nghe hình ảnh & Đáp án Gián tiếp',
            part: 'Listening',
            icon: 'fa-solid fa-headphones',
            color: 'teal',
            desc: 'Bẫy Being vs Been trong tranh tĩnh, câu hỏi phủ định, câu trả lời đá trách nhiệm hoặc hỏi ngược lại.',
            trapTargetId: 'trap-p1-being'
        },
        {
            id: 'gap-part34-paraphrase',
            name: 'Part 3 & 4: Paraphrasing & Nắm bắt ý đồ người nói',
            part: 'Listening',
            icon: 'fa-solid fa-comments',
            color: 'indigo',
            desc: 'Bẫy từ đồng nghĩa chuyển đổi ngữ cảnh, bẫy biểu đồ và câu hỏi ngụ ý (Why does the speaker say...?).',
            trapTargetId: 'trap-p3-paraphrase'
        },
        {
            id: 'gap-part5-grammar',
            name: 'Part 5: Ngữ pháp cốt lõi (Từ loại, Mệnh đề quan hệ, Giả định)',
            part: 'Reading',
            icon: 'fa-solid fa-spell-check',
            color: 'purple',
            desc: 'Bẫy danh từ đuôi -ive/-al, rút gọn mệnh đề V-ing vs V-ed, thể giả định Subjunctive và đảo ngữ.',
            trapTargetId: 'trap-p5-special-noun'
        },
        {
            id: 'gap-part5-vocab',
            name: 'Part 5: Từ vựng & Collocations Công sở Doanh nghiệp',
            part: 'Reading',
            icon: 'fa-solid fa-briefcase',
            color: 'blue',
            desc: 'Các cụm từ cố định trong hợp đồng, đàm phán, chính sách công ty và từ dễ gây nhầm lẫn.',
            trapTargetId: 'trap-p5-conj-prep'
        },
        {
            id: 'gap-part6-insertion',
            name: 'Part 6: Điền câu theo mạch logic & Liên từ chuyển ý',
            part: 'Reading',
            icon: 'fa-solid fa-file-pen',
            color: 'amber',
            desc: 'Bẫy điền cả câu vào ngữ cảnh đoạn văn, bẫy liên từ However, Therefore, In spite of.',
            trapTargetId: 'trap-p6-sentence-insert'
        },
        {
            id: 'gap-part7-multi',
            name: 'Part 7: Đọc hiểu văn bản đơn & Chuỗi 2-3 đoạn văn',
            part: 'Reading',
            icon: 'fa-solid fa-newspaper',
            color: 'rose',
            desc: 'Kỹ năng Skimming / Scanning, bẫy câu hỏi NOT/TRUE và liên kết thông tin giữa 2 email/hóa đơn.',
            trapTargetId: 'trap-p7-cross-reference'
        }
    ],

    // Lấy thông tin tài khoản đang hoạt động (Đồng bộ đa tầng an toàn 100%)
    getActiveUser() {
        if (window.currentUserAccount) return window.currentUserAccount;
        if (typeof currentUserAccount !== 'undefined' && currentUserAccount) {
            window.currentUserAccount = currentUserAccount;
            return currentUserAccount;
        }
        if (typeof window.getCurrentUser === 'function') {
            const u = window.getCurrentUser();
            if (u) return u;
        }
        try {
            const s = localStorage.getItem('cung_dang_session_user');
            if (s) {
                const u = JSON.parse(s);
                if (u && u.id) {
                    window.currentUserAccount = u;
                    return u;
                }
            }
        } catch(e) {}

        return this.getGuestProfile();
    },

    getGuestProfile() {
        let goal = {};
        try {
            goal = JSON.parse(localStorage.getItem('cung_dang_guest_goal_v1') || '{}') || {};
        } catch (e) {}
        let parsedDiag = null;
        try {
            const guestDiag = localStorage.getItem('study_studio_guest_diagnostic') || localStorage.getItem('cung_dang_diagnostic_results') || localStorage.getItem('cung_dang_guest_diag_v1');
            if (guestDiag) {
                const d = JSON.parse(guestDiag);
                if (d && (d.listeningScore || d.estimatedScore || d.listening)) parsedDiag = d;
            }
        } catch (e) {}
        if (!parsedDiag && !goal.targetScore && !goal.examDate) return null;
        return {
            id: 'acc-guest-tested',
            name: 'Học viên',
            targetScore: goal.targetScore || '600',
            examDate: goal.examDate || '',
            diagnosticResults: parsedDiag
        };
    },

    _isGuestUser(user) {
        return !user || !user.email || !user.id || !!user.isGuest || String(user.id).startsWith('acc-guest');
    },

    _getToeicExamHistory() {
        try {
            const user = this.getActiveUser();
            const isGuest = this._isGuestUser(user);
            let raw = null;
            if (isGuest) {
                const uid = user?.id || 'guest';
                raw = localStorage.getItem('toeic_exam_history_' + uid)
                    || localStorage.getItem('toeic_exam_history_guest')
                    || localStorage.getItem('toeic_exam_history_acc-guest-tested')
                    || localStorage.getItem('toeic_exam_history');
            } else {
                raw = localStorage.getItem('toeic_exam_history_' + user.id);
            }
            const parsed = JSON.parse(raw || '[]');
            return Array.isArray(parsed) ? parsed : [];
        } catch (e) { return []; }
    },

    // Strictly parse dd/mm/yyyy or yyyy-mm-dd; impossible dates are invalid.
    calculateDaysRemaining() {
        const user = this.getActiveUser();
        if (!user || typeof user.examDate !== 'string' || !user.examDate.trim()) return null;
        const value = user.examDate.trim();
        let year, month, day;
        let m = value.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
        if (m) { day = Number(m[1]); month = Number(m[2]); year = Number(m[3]); }
        else {
            m = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
            if (!m) return null;
            year = Number(m[1]); month = Number(m[2]); day = Number(m[3]);
        }
        if (!Number.isInteger(year) || year < 2000 || year > 2200 ||
            !Number.isInteger(month) || month < 1 || month > 12 ||
            !Number.isInteger(day) || day < 1 || day > 31) return null;
        const target = new Date(year, month - 1, day);
        if (target.getFullYear() !== year || target.getMonth() !== month - 1 || target.getDate() !== day) return null;
        const now = new Date();
        const todayUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
        const targetUtc = Date.UTC(year, month - 1, day);
        return Math.max(0, Math.round((targetUtc - todayUtc) / 86400000));
    },

    // null means no valid estimate; 0 remains a valid measured score.
    calculateReadinessScore() {
        const user = this.getActiveUser();
        const raw = user?.diagnosticResults?.estimatedScore;
        if (raw === undefined || raw === null || raw === '') return null;
        const score = Number(raw);
        return Number.isFinite(score) && score >= 0 && score <= 990 ? score : null;
    },

    getMockExamStats() {
        try {
            const list = this._getToeicExamHistory();
            if (!Array.isArray(list) || !list.length) return { attempts: 0, bestScore: null, latestScore: null };
            const scores = list.map(x => Number(x?.totalScore)).filter(n => Number.isFinite(n) && n >= 0);
            return {
                attempts: list.length,
                bestScore: scores.length ? Math.max(...scores) : null,
                latestScore: Number.isFinite(Number(list[0]?.totalScore)) ? Number(list[0].totalScore) : null
            };
        } catch (e) {
            return { attempts: 0, bestScore: null, latestScore: null };
        }
    },

    getSrsStats() {
        try {
            if (window.ToeicListeningSRS) {
                const dueCount = typeof window.ToeicListeningSRS.getDueItems === 'function' ? window.ToeicListeningSRS.getDueItems().length : 0;
                const totalCount = typeof window.ToeicListeningSRS.getItems === 'function' ? window.ToeicListeningSRS.getItems().length : dueCount;
                return { dueCount, totalCount };
            }
        } catch (e) {}
        return { dueCount: 0, totalCount: 0 };
    },

    hasChosenTrack() {
        try {
            const saved = localStorage.getItem('roadmap_active_track_v1');
            return saved === 'toeic' || saved === 'cefr' || saved === 'thpt' || saved === 'hsk';
        } catch (e) {
            return false;
        }
    },

    getActiveTrack() {
        try {
            const saved = localStorage.getItem('roadmap_active_track_v1');
            if (saved === 'cefr') return 'cefr';
            if (saved === 'thpt') return 'thpt';
            if (saved === 'hsk') return 'hsk';
            return 'toeic';
        } catch (e) {
            return 'toeic';
        }
    },

    _syncBodyTrackAttr(trackVal) {
        try {
            const active = trackVal || (this.hasChosenTrack() ? this.getActiveTrack() : '');
            if (typeof document !== 'undefined' && document.body) {
                if (active) document.body.setAttribute('data-active-track', active);
                else document.body.removeAttribute('data-active-track');
            }
            if (typeof window !== 'undefined' && typeof window.syncTrackAdaptiveUI === 'function') {
                window.syncTrackAdaptiveUI(active);
            }
        } catch (e) {}
    },

    switchTrack(track) {
        const next = track === 'cefr' ? 'cefr' : track === 'thpt' ? 'thpt' : track === 'hsk' ? 'hsk' : 'toeic';
        this._mockArenaMode = null;
        try { localStorage.setItem('roadmap_active_track_v1', next); } catch (e) {}
        this._syncBodyTrackAttr(next);
        this._applyMockArenaModeVisibility();
        this.renderRoadmapView();
        if (typeof window.updateDashboardStudioHero === 'function') {
            window.updateDashboardStudioHero();
        }
        if (window.DailyTaskManager && typeof window.DailyTaskManager.render === 'function') {
            window.DailyTaskManager.render();
        }
    },

    resetTrackChoice() {
        try { localStorage.removeItem('roadmap_active_track_v1'); } catch (e) {}
        this._syncBodyTrackAttr('');
        this.renderRoadmapView();
        if (typeof window.updateDashboardStudioHero === 'function') {
            window.updateDashboardStudioHero();
        }
        if (window.DailyTaskManager && typeof window.DailyTaskManager.render === 'function') {
            window.DailyTaskManager.render();
        }
    },

    cefrStages: buildCefrStages(),
    thptStages: buildThptStages(),
    hskStages: buildHskStages(),

    getHskTelemetrySnapshot() {
        try {
            const k = (window.AuthSyncManager && typeof window.AuthSyncManager._scopedKey === 'function')
                ? window.AuthSyncManager._scopedKey('hsk_telemetry_v1')
                : this._scopedKey('hsk_telemetry_v1');
            const tel = JSON.parse(localStorage.getItem(k) || '{}') || {};
            const legacyStrokes = JSON.parse(localStorage.getItem('hsk_stroke_mastered_v1') || '{}') || {};
            const strokes = Object.assign({}, legacyStrokes, tel.masteredStrokes || {});
            const vocabList = Array.isArray(tel.learnedWords) ? tel.learnedWords : [];
            const grammarList = Array.isArray(tel.completedGrammar) ? tel.completedGrammar : [];
            const mockScores = tel.mockScores && typeof tel.mockScores === 'object' ? tel.mockScores : {};
            const srsCards = Object.values(tel.srsDeck || {});
            const srsDue = srsCards.filter(c => !c.nextReview || Number(c.nextReview) <= Date.now()).length;
            const readingDone = Object.entries(mockScores).filter(([id, v]) => (id.startsWith('hsk_read_') || id.startsWith('rd_')) && v && (v.passed || (Number(v.total) > 0 && Number(v.correct) / Number(v.total) >= 0.67))).length;
            const mockPassed = Object.entries(mockScores).filter(([id, v]) => id.startsWith('mock_') && v && (v.passed || (Number(v.total) > 0 && Number(v.correct) / Number(v.total) >= 0.60))).length;
            const dialoguePassed = Object.entries(mockScores).filter(([id, v]) => id.startsWith('dlg_') && v && (v.passed || (Number(v.total) > 0 && Number(v.correct) / Number(v.total) >= 0.70))).length;
            return {
                tel,
                vocabCount: vocabList.length,
                strokeCount: Object.keys(strokes).length,
                grammarCount: grammarList.length,
                srsTotal: srsCards.length,
                srsDue,
                readingDone,
                mockPassed,
                dialoguePassed,
                placementLevel: Number(tel.placementLevel || 0),
                mockScores
            };
        } catch (e) {
            return { tel: {}, vocabCount: 0, strokeCount: 0, grammarCount: 0, srsTotal: 0, srsDue: 0, readingDone: 0, placementLevel: 0, mockScores: {} };
        }
    },

    getHskCompletedSteps() {
        try {
            const raw = JSON.parse(localStorage.getItem(this._scopedKey('hsk_completed_steps_v1')) || '[]');
            return Array.isArray(raw) ? Array.from(new Set(raw)) : [];
        } catch (e) { return []; }
    },

    toggleHskStepDone(stepId, forceDone = null) {
        const set = new Set(this.getHskCompletedSteps());
        const next = forceDone === null ? !set.has(stepId) : !!forceDone;
        if (next) set.add(stepId);
        else set.delete(stepId);
        try { localStorage.setItem(this._scopedKey('hsk_completed_steps_v1'), JSON.stringify(Array.from(set))); } catch (e) {}
        this.renderRoadmapView();
        if (typeof window.updateDashboardStudioHero === 'function') window.updateDashboardStudioHero();
    },

    getHskStepProgress(step, snap) {
        const s = snap || this.getHskTelemetrySnapshot();
        const doneManual = this.getHskCompletedSteps().includes(step.id);
        let met = doneManual;
        let label = doneManual ? 'Đã hoàn thành ✓' : (step.slice ? `${step.slice[1] - step.slice[0]} mục` : 'Sẵn sàng học');
        if (doneManual) return { met: true, label: 'Đã hoàn thành ✓' };
        if (step.action === 'placement') {
            met = s.placementLevel > 0;
            label = s.placementLevel > 0 ? `✓ HSK ${s.placementLevel >= 7 ? '7–9' : s.placementLevel}` : 'Làm 15 câu Radar';
        } else if (step.action === 'exam') {
            if (step.subMode === 'ordering') {
                const entry = step.drillId && s.mockScores ? s.mockScores[step.drillId] : null;
                met = Boolean(entry && entry.ok === true);
                label = met ? '✓ Đã xếp đúng' : 'Chưa đạt';
            } else if (step.subMode === 'mock') {
                const lvKey = step.mockLevel || `hsk${Math.max(1, Math.min(6, Number(step.level) || 1))}`;
                const mKey = step.mockKey || `mock_${lvKey}_s1`;
                const entry = (s.mockScores && (s.mockScores[mKey] || s.mockScores[`mock_${lvKey}`])) || null;
                met = Boolean(entry && (entry.passed === true || (Number(entry.total) > 0 && Number(entry.correct) / Number(entry.total) >= 0.60)));
                label = entry ? `${met ? '✓ Đạt' : 'Chưa đạt'}: ${entry.score != null && entry.max ? `${entry.score}/${entry.max}đ` : `${entry.correct}/${entry.total}`}` : 'Cần đạt ≥ 60%';
            } else if (step.subMode === 'dialogue') {
                const entry = step.dialogueId && s.mockScores ? s.mockScores[step.dialogueId] : null;
                met = Boolean(entry && (entry.passed === true || (Number(entry.total) > 0 && Number(entry.correct) / Number(entry.total) >= 0.70)));
                label = entry ? `${met ? '✓ Đạt' : 'Chưa đạt'}: ${entry.correct}/${entry.total}` : 'Cần đạt ≥ 70%';
            } else {
                const entry = step.passageId && s.mockScores ? s.mockScores[step.passageId] : null;
                met = Boolean(entry && (entry.passed === true || (Number(entry.total) > 0 && Number(entry.correct) / Number(entry.total) >= 0.67)));
                label = entry ? `${met ? '✓ Đạt' : 'Chưa đạt'}: ${entry.correct}/${entry.total}` : 'Cần đạt ≥ 67%';
            }
        } else if (step.action === 'srs') {
            met = s.srsTotal > 0 && s.srsDue === 0;
            label = s.srsTotal > 0 ? (s.srsDue === 0 ? '✓ Đã ôn sạch hàng đợi' : `${s.srsDue} thẻ đến hạn`) : 'Nạp thẻ SRS';
        }
        return { met, label };
    },

    calculateHskUnlockState() {
        const snap = this.getHskTelemetrySnapshot();
        const manualSet = new Set(this.getHskCompletedSteps());
        const doneSteps = [];
        let curStage = 1;
        let foundCurrent = false;
        (this.hskStages || []).forEach(st => {
            let stDone = 0;
            (st.steps || []).forEach(step => {
                const prog = this.getHskStepProgress(step, snap);
                if (manualSet.has(step.id) || prog.met) {
                    doneSteps.push(step.id);
                    stDone++;
                } else if (!foundCurrent) {
                    curStage = st.stageNum;
                    foundCurrent = true;
                }
            });
            if (!foundCurrent && stDone === st.steps.length) {
                curStage = Math.min((this.hskStages || []).length, st.stageNum + 1);
            }
        });
        if (snap.placementLevel >= 1 && doneSteps.length < 4) {
            const placedStage = snap.placementLevel >= 7 ? 8 : Math.min(7, snap.placementLevel + 1);
            if (curStage < placedStage) curStage = placedStage;
        }
        return { curStage, doneSteps, snap };
    },

    ensureHskTopicsLoaded() {
        if (this._hskTopicsTriggered || typeof fetch !== 'function') return;
        this._hskTopicsTriggered = true;
        fetch('/data/hsk/roadmap_topics.json')
            .then(r => (r.ok ? r.json() : null))
            .then(topicsMap => {
                if (topicsMap) {
                    this.hskStages = buildHskStages(topicsMap);
                    if (this.getActiveTrack() === 'hsk') {
                        this.renderRoadmapView();
                        if (typeof window.updateDashboardStudioHero === 'function') window.updateDashboardStudioHero();
                    }
                }
            })
            .catch(() => { this._hskTopicsTriggered = false; });
    },

    syncHskCredits() {
        if (!Array.isArray(this.hskStages)) return;
        if (this.getActiveTrack() === 'hsk') {
            this.renderRoadmapView();
        } else {
            this.renderHomeSeal();
        }
    },

    findHskStep(stepId) {
        for (const st of (this.hskStages || [])) {
            const step = (st.steps || []).find(x => x.id === stepId);
            if (step) return { step, stage: st };
        }
        return null;
    },

    findNextHskStep(afterStepId) {
        const flat = [];
        (this.hskStages || []).forEach(st => (st.steps || []).forEach(sp => flat.push({ step: sp, stage: st })));
        const idx = flat.findIndex(x => x.step.id === afterStepId);
        return idx >= 0 && idx + 1 < flat.length ? flat[idx + 1] : null;
    },

    async completeHskStepAndAdvance(stepId, advance = true) {
        const found = this.findHskStep(stepId);
        if (found && found.step.action === 'hsk-postmortem' && typeof window.appendSnippetToTakeNote === 'function') {
            try {
                window.appendSnippetToTakeNote(
                    `[${found.stage.lvLabel}] ${found.stage.title}`,
                    'Tiếng Trung HSK',
                    `<p><strong>Hoàn tất ${found.stage.title}:</strong> ${found.stage.description}</p><hr>`
                );
            } catch (e) {}
        }
        this.toggleHskStepDone(stepId, true);
        if (advance) {
            const nxt = this.findNextHskStep(stepId);
            if (nxt) {
                if (typeof showToast === 'function') showToast(`✅ Hoàn thành bước! Chuyển sang: ${nxt.step.title}`);
                return this.startHskStep(nxt.step.id);
            }
        }
        const dlg = document.getElementById('hskStudioDialog');
        if (dlg && dlg.open) dlg.close();
        if (typeof showToast === 'function') showToast('✅ Đã lưu hoàn thành bước!');
    },

    openHskStageRecapModal(stepId) {
        const found = this.findHskStep(stepId);
        if (!found) return this.completeHskStepAndAdvance(stepId, false);
        const { step, stage } = found;
        const { doneSteps, snap } = this.calculateHskUnlockState();
        const doneInStage = stage.steps.filter(x => doneSteps.includes(x.id) || this.getHskStepProgress(x, snap).met).length;
        const nextAfter = this.findNextHskStep(stepId);

        let dlg = document.getElementById('hskStageRecapDialog');
        if (!dlg) {
            dlg = document.createElement('dialog');
            dlg.id = 'hskStageRecapDialog';
            dlg.className = 'rounded-2xl p-0 max-w-lg w-[92vw] shadow-2xl';
            dlg.style.cssText = 'background:#FEF7ED;color:#2C221E;border:1.5px solid #D4B483;margin:auto;';
            document.body.appendChild(dlg);
        }
        dlg.innerHTML = `
            <div class="p-5 sm:p-6 space-y-4">
                <div class="flex items-start justify-between gap-3">
                    <div>
                        <span class="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-black" style="background:#A62B21;color:#FEF7ED">🏆 TỔNG KẾT ${stage.lvLabel} · CHẶNG ${stage.stageNum}/10</span>
                        <h3 class="text-base sm:text-lg font-extrabold mt-2" style="color:#2C221E">${stage.title}</h3>
                    </div>
                    <button type="button" id="hskRecapCloseBtn" aria-label="Đóng" class="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold cursor-pointer" style="background:#FFFDF9;border:1px solid #E5D3B8;color:#2C221E">✕</button>
                </div>
                <p class="text-xs leading-relaxed" style="color:#5E4B3E">${stage.description}</p>
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    <div class="rounded-xl p-2.5 text-center" style="background:#FFFDF9;border:1px solid #E5D3B8">
                        <div class="text-base font-black" style="color:#A62B21">${doneInStage}/${stage.steps.length}</div>
                        <div class="text-[10.5px] font-bold" style="color:#766254">Bước chặng này</div>
                    </div>
                    <div class="rounded-xl p-2.5 text-center" style="background:#FFFDF9;border:1px solid #E5D3B8">
                        <div class="text-base font-black text-emerald-700">${snap.vocabCount}</div>
                        <div class="text-[10.5px] font-bold" style="color:#766254">Từ đã học</div>
                    </div>
                    <div class="rounded-xl p-2.5 text-center" style="background:#FFFDF9;border:1px solid #E5D3B8">
                        <div class="text-base font-black text-amber-700">${snap.strokeCount}</div>
                        <div class="text-[10.5px] font-bold" style="color:#766254">Chữ viết nét</div>
                    </div>
                    <div class="rounded-xl p-2.5 text-center" style="background:#FFFDF9;border:1px solid #E5D3B8">
                        <div class="text-base font-black text-sky-700">${snap.grammarCount}</div>
                        <div class="text-[10.5px] font-bold" style="color:#766254">Ngữ pháp</div>
                    </div>
                </div>
                <div class="space-y-1.5">
                    <label for="hskRecapNoteInput" class="block text-xs font-extrabold" style="color:#2C221E">📝 Ghi chú lưu vào Sổ tay (tùy chọn):</label>
                    <textarea id="hskRecapNoteInput" rows="2" placeholder="Ví dụ: Đã nhớ kỹ cặp bật hơi b/p và 16 câu sinh tồn..." class="w-full px-3 py-2 rounded-xl text-xs outline-none" style="background:#FFFDF9;border:1px solid #D4B483;color:#2C221E"></textarea>
                </div>
                <div class="flex flex-wrap items-center justify-end gap-2 pt-1">
                    <button type="button" id="hskRecapCancelBtn" class="px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer" style="background:#FFFDF9;border:1px solid #E5D3B8;color:#2C221E">Để sau</button>
                    <button type="button" id="hskRecapConfirmBtn" class="px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer" style="background:#2F6F5E;color:#FFFFFF">✓ Chốt Chặng &amp; Lưu Sổ Tay${nextAfter ? ` · Sang ${nextAfter.stage.lvLabel} →` : ''}</button>
                </div>
            </div>
        `;
        if (typeof dlg.showModal === 'function') {
            if (!dlg.open) dlg.showModal();
        } else {
            dlg.setAttribute('open', '');
        }
        const closeDlg = () => { if (dlg.open) dlg.close(); else dlg.removeAttribute('open'); };
        dlg.querySelector('#hskRecapCloseBtn').onclick = closeDlg;
        dlg.querySelector('#hskRecapCancelBtn').onclick = closeDlg;
        dlg.querySelector('#hskRecapConfirmBtn').onclick = () => {
            const noteText = (dlg.querySelector('#hskRecapNoteInput')?.value || '').trim();
            if (noteText && typeof window.appendSnippetToTakeNote === 'function') {
                try {
                    window.appendSnippetToTakeNote(`[${stage.lvLabel}] Ghi chú cá nhân`, 'Tiếng Trung HSK', `<p>${noteText}</p>`);
                } catch (e) {}
            }
            closeDlg();
            this.completeHskStepAndAdvance(stepId, Boolean(nextAfter));
        };
    },

    _mountHskEditorialMotion() {
        const root = document.getElementById('hskRoadmapRoot');
        if (!root) return;
        const stages = Array.from(root.querySelectorAll('.hsk-cult-stage-wrap'));
        if (this._hskMotionObserver) {
            try { this._hskMotionObserver.disconnect(); } catch (_) {}
            this._hskMotionObserver = null;
        }
        if (this._hskMotionScrollCleanup) {
            try { this._hskMotionScrollCleanup(); } catch (_) {}
            this._hskMotionScrollCleanup = null;
        }
        const timeline = document.getElementById('hskCultTimeline');
        const spineFill = document.getElementById('hskSpineProgress');
        const updateSpine = () => {
            if (!timeline || !spineFill) return;
            const rect = timeline.getBoundingClientRect();
            const vh = window.innerHeight || 900;
            const total = Math.max(1, rect.height - vh * 0.35);
            const passed = vh * 0.65 - rect.top;
            const pct = Math.max(0.12, Math.min(1, passed / total));
            spineFill.style.setProperty('--rm-spine-progress', pct.toFixed(4));
        };
        const reduced = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduced || typeof IntersectionObserver !== 'function') {
            stages.forEach(el => el.classList.add('is-revealed'));
            updateSpine();
            return;
        }
        const obs = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-revealed');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.06, rootMargin: '0px 0px -24px 0px' });
        stages.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.96) el.classList.add('is-revealed');
            else obs.observe(el);
        });
        this._hskMotionObserver = obs;
        setTimeout(() => {
            stages.forEach(el => el.classList.add('is-revealed'));
        }, 700);
        if (!timeline || !spineFill) return;
        let rafPending = false;
        const onScroll = () => {
            if (!rafPending) {
                rafPending = true;
                requestAnimationFrame(() => { rafPending = false; updateSpine(); });
            }
        };
        const scroller = timeline.closest('main') || timeline.closest('.overflow-y-auto') || null;
        window.addEventListener('scroll', onScroll, { passive: true });
        if (scroller) scroller.addEventListener('scroll', onScroll, { passive: true });
        this._hskMotionScrollCleanup = () => {
            window.removeEventListener('scroll', onScroll);
            if (scroller) scroller.removeEventListener('scroll', onScroll);
        };
        this._hskUpdateSpine = updateSpine;
        updateSpine();
    },

    toggleHskScrollChapter(stageNum, forceOpen = null) {
        const ch = document.getElementById(`hsk-stage-${stageNum}`);
        if (!ch) return;
        const nextOpen = forceOpen === null ? ch.getAttribute('data-open') !== '1' : Boolean(forceOpen);
        ch.setAttribute('data-open', nextOpen ? '1' : '0');
        ch.classList.toggle('is-open', nextOpen);
        const body = ch.querySelector('.hsk-scroll-ch-body');
        if (body) body.setAttribute('data-open', nextOpen ? '1' : '0');
        const btn = ch.querySelector('.hsk-scroll-ch-head');
        if (btn) btn.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
        const pill = ch.querySelector('.hsk-scroll-toggle-pill');
        if (pill) pill.innerHTML = `${nextOpen ? 'Thu cuộn' : 'Mở quyển'} <span class="hsk-scroll-chev">▾</span>`;
        const chip = document.querySelector(`[data-scroll-jump="${stageNum}"]`);
        if (chip) chip.classList.toggle('is-open', nextOpen);
        try {
            this._loadDetailsState()[`hsk-stage-${stageNum}`] = nextOpen;
            this._saveDetailsState();
        } catch (_) {}
        if (typeof this._hskUpdateSpine === 'function') {
            setTimeout(() => this._hskUpdateSpine(), 420);
        }
    },

    jumpToHskScrollChapter(stageNum) {
        const ch = document.getElementById(`hsk-stage-${stageNum}`);
        if (!ch) return;
        this.toggleHskScrollChapter(stageNum, true);
        ch.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },

    replayHskScrollUnroll() {
        const scroll = document.getElementById('hskAncientScroll');
        if (!scroll) return;
        scroll.classList.remove('is-unrolling');
        void scroll.offsetWidth;
        scroll.classList.add('is-unrolling');
        if (typeof this._hskUpdateSpine === 'function') {
            setTimeout(() => this._hskUpdateSpine(), 980);
        }
    },

    applyHskRoadmapFilter(filterKey = 'all') {
        const root = document.getElementById('hskRoadmapRoot');
        if (!root) return;
        this._hskFilter = filterKey;
        root.querySelectorAll('[data-hsk-filter]').forEach(btn => {
            const active = btn.getAttribute('data-hsk-filter') === filterKey;
            btn.classList.toggle('rm-btn--primary', active);
            btn.classList.toggle('rm-btn--ghost', !active);
        });
        root.querySelectorAll('.rm-lesson-row[data-hsk-action]').forEach(row => {
            const act = row.getAttribute('data-hsk-action') || '';
            const done = row.getAttribute('data-hsk-done') === '1';
            let show = true;
            if (filterKey === 'todo') show = !done;
            else if (filterKey === 'vocab') show = act === 'vocab';
            else if (filterKey === 'strokes') show = act === 'strokes';
            else if (filterKey === 'grammar') show = act === 'grammar';
            else if (filterKey === 'other') show = !['vocab', 'strokes', 'grammar'].includes(act);
            row.style.display = show ? '' : 'none';
        });
    },

    async startHskStep(stepId, triggerBtn = null) {
        const found = this.findHskStep(stepId);
        if (!found) {
            if (typeof window.openHskStudio === 'function') await window.openHskStudio({ tab: 'strokes' });
            return;
        }
        const { step, stage } = found;
        if (step.action === 'hsk-postmortem') {
            return this.openHskStageRecapModal(stepId);
        }
        return this._withLoadingBtn(triggerBtn, 'Đang mở bài học HSK...', async () => {
            if (typeof window.openHskStudio === 'function') {
                await window.openHskStudio({
                    tab: step.action || 'strokes',
                    level: step.level || 1,
                    subMode: step.subMode || '',
                    roadmapStep: {
                        id: step.id,
                        stageNum: stage.stageNum,
                        lvLabel: stage.lvLabel,
                        title: step.title,
                        desc: step.desc,
                        guideHint: step.guideHint || step.desc,
                        action: step.action,
                        level: step.level || 1,
                        subMode: step.subMode || '',
                        slice: step.slice || null,
                        customItems: step.customItems || null,
                        pyGuide: step.pyGuide || null,
                        passageIdx: Number.isInteger(step.passageIdx) ? step.passageIdx : null,
                        passageId: step.passageId || null,
                        drillIdx: Number.isInteger(step.drillIdx) ? step.drillIdx : null,
                        drillId: step.drillId || null,
                        mockLevel: step.mockLevel || null,
                        mockKey: step.mockKey || null,
                        reqStrokeCountInSlice: step.reqStrokeCountInSlice || 0
                    }
                });
            }
        });
    },

    thptPillars: [
        { id: 'thpt-leaflet', label: '1. Leaflet / Tờ rơi (6 câu)', tone: 'listen' },
        { id: 'thpt-arrangement', label: '2. Sắp xếp (5 câu a–e)', tone: 'read' },
        { id: 'thpt-infofill', label: '3. Điền mệnh đề (5 câu)', tone: 'write' },
        { id: 'thpt-reading8', label: '4. Đọc hiểu 8 câu', tone: 'speak' },
        { id: 'thpt-reading10', label: '5. Đọc sâu 10 câu [I–IV]', tone: 'read' }
    ],

    getThptTargetScore() {
        const user = this.getActiveUser();
        const raw = Number(user?.thptTargetScore);
        if (Number.isFinite(raw) && raw >= 1 && raw <= 10) return raw;
        try {
            const guestGoal = JSON.parse(localStorage.getItem('cung_dang_guest_goal_v1') || '{}') || {};
            const gRaw = Number(guestGoal.thptTargetScore);
            if (Number.isFinite(gRaw) && gRaw >= 1 && gRaw <= 10) return gRaw;
        } catch (e) {}
        return 8.5;
    },

    getThptCompletedSteps() {
        try {
            const key = this._scopedKey('thpt_completed_steps_v1');
            const raw = JSON.parse(localStorage.getItem(key) || '[]');
            const list = Array.isArray(raw) ? Array.from(new Set(raw)) : [];
            if (!this._checkingThptSrsSteps && Array.isArray(this.thptStages) && list.length > 0) {
                this._checkingThptSrsSteps = true;
                try {
                    const set = new Set(list);
                    let changed = false;
                    this.thptStages.forEach(st => {
                        const srsStep = (st.steps || []).find(s => s.action === 'srs-clear');
                        if (srsStep && set.has(srsStep.id) && !this.getThptStepProgress(srsStep, st).met) {
                            set.delete(srsStep.id);
                            changed = true;
                        }
                    });
                    if (changed) {
                        const cleaned = Array.from(set);
                        try { localStorage.setItem(key, JSON.stringify(cleaned)); } catch (e) {}
                        return cleaned;
                    }
                } finally {
                    this._checkingThptSrsSteps = false;
                }
            }
            return list;
        } catch (e) { return []; }
    },

    getPassedThptChecks() {
        try {
            const uid = this.getActiveUser()?.id || 'guest';
            const maxS = Math.max(10, this.thptStages?.length || 10);
            const raw = JSON.parse(localStorage.getItem(`roadmap_thpt_checks_${uid}`) || '[]');
            return Array.isArray(raw) ? raw.map(Number).filter(n => n >= 1 && n <= maxS) : [];
        } catch (e) { return []; }
    },

    calculateThptUnlockState() {
        const doneSteps = this.getThptCompletedSteps();
        const passed = this.getPassedThptChecks();
        const maxStage = this.thptStages?.length || 10;
        const unlockedMaxStage = maxStage;
        return { unlockedMaxStage, doneSteps, passed };
    },

    getThptFormatStats(doneStepsInput) {
        const doneSet = new Set(Array.isArray(doneStepsInput) ? doneStepsInput : this.getThptCompletedSteps());
        const buckets = {};
        (this.thptPillars || []).forEach(p => {
            buckets[p.id] = { id: p.id, label: p.label, tone: p.tone, done: 0, total: 0, pct: 0 };
        });
        (this.thptStages || []).forEach(st => {
            (st.steps || []).forEach(step => {
                const b = buckets[step.pillarId];
                if (!b) return;
                b.total += 1;
                if (doneSet.has(step.id)) b.done += 1;
            });
        });
        Object.values(buckets).forEach(b => {
            b.pct = b.total > 0 ? Math.round((b.done / b.total) * 100) : 0;
        });
        return buckets;
    },

    getThptStepProgress(step, stage) {
        const minReq = Number(stage?.minPassPct) || 75;
        if (step.action === 'vocab' && Array.isArray(step.decks)) {
            const ratio = step.minRecallPct ? Number(step.minRecallPct) / 100 : null;
            return this._evalVocabProgress(step.decks, !!step.recall, ratio);
        }
        if (step.action === 'grammar-group' && Array.isArray(step.topics)) {
            return this._evalGrammarProgress(step.topics);
        }
        if (step.action === 'thpt-rematch') {
            const doneSteps = this.getThptCompletedSteps();
            const isExplicit = doneSteps.includes(step.id);
            const debt = this.getMultiSkillSrsDebt(stage);
            const wrongCount = Number(debt.thptWrongDebt) || 0;
            const openDebt = wrongCount + (debt.grammarDebt || 0) + (debt.vocabDebt || 0);
            const met = isExplicit && openDebt === 0;
            return {
                current: met ? 1 : 0,
                target: 1,
                totalPool: 1,
                unit: 'Rematch',
                met,
                label: met ? '0 lỗi Rematch ✓' : openDebt > 0 ? `Còn ${openDebt} câu sai` : 'Sẵn sàng chốt Rematch'
            };
        }
        if (step.action === 'srs-clear') {
            const doneSteps = this.getThptCompletedSteps();
            const doneNonGate = (stage?.steps || []).filter(s =>
                s.action !== 'srs-clear' && s.action !== 'thpt-postmortem' && s.action !== 'thpt-mock' &&
                (doneSteps.includes(s.id) || this.getThptStepProgress(s, stage).met)
            ).length;
            const debt = this.getMultiSkillSrsDebt(stage);
            const thptDebt = (debt.grammarDebt || 0) + (debt.vocabDebt || 0);
            if (doneNonGate < 4) {
                return {
                    current: doneNonGate,
                    target: 4,
                    totalPool: 4,
                    unit: 'bài',
                    met: false,
                    label: `Học ≥ 4 bước để mở SRS (${doneNonGate}/4)`
                };
            }
            const met = thptDebt === 0;
            const parts = [];
            if (debt.grammarDebt > 0) parts.push(`${debt.grammarDebt} Ngữ pháp`);
            if (debt.vocabDebt > 0) parts.push(`${debt.vocabDebt} Từ vựng`);
            return {
                current: met ? 1 : 0,
                target: 1,
                totalPool: 1,
                unit: 'SRS',
                met,
                label: met ? '0 nợ FSRS (NP · TV) ✓' : `Còn ${thptDebt} nợ (${parts.join(' · ')})`
            };
        }
        if (step.action === 'thpt-postmortem') {
            const doneSteps = this.getThptCompletedSteps();
            const isDone = doneSteps.includes(step.id);
            const mockStep = (stage?.steps || []).find(s => s.action === 'thpt-mock');
            const mockDone = mockStep ? (doneSteps.includes(mockStep.id) || Number(this.getNodeScoresMap()[mockStep.id] || 0) >= minReq) : true;
            return {
                current: isDone ? 1 : 0,
                target: 1,
                totalPool: 1,
                unit: 'chốt',
                met: isDone,
                label: isDone ? '✓ Đã chốt Chặng' : mockDone ? 'Sẵn sàng chốt Take Note' : `Qua Mock Chặng ≥ ${minReq}% trước`
            };
        }
        const bestAcc = Number(this.getNodeScoresMap()[step.id] || 0);
        return {
            current: bestAcc,
            target: minReq,
            totalPool: 100,
            unit: '%',
            met: bestAcc >= minReq,
            label: bestAcc > 0 ? `Cao nhất ${bestAcc}% / ${minReq}%` : `Chuẩn ≥ ${minReq}%`
        };
    },

    findThptStep(stepId) {
        for (const st of (this.thptStages || [])) {
            const step = st.steps.find(x => x.id === stepId);
            if (step) return { step, stage: st };
        }
        return null;
    },

    _triggerThptCloudSync(action = 'THPT_ROADMAP_PROGRESS') {
        try {
            if (window.AuthSyncManager && typeof window.AuthSyncManager.saveUserData === 'function') {
                window.AuthSyncManager.saveUserData({ action });
            }
            if (typeof window.syncAccountToCloud === 'function' && window.currentUserAccount && window.currentUserAccount.id !== 'acc-guest-tested') {
                window.syncAccountToCloud(window.currentUserAccount);
            }
        } catch (e) {}
    },

    markThptStepDone(stepId) {
        const list = new Set(this.getThptCompletedSteps());
        list.add(stepId);
        try { localStorage.setItem(this._scopedKey('thpt_completed_steps_v1'), JSON.stringify(Array.from(list))); } catch (e) {}
        this._triggerThptCloudSync('THPT_STEP_DONE');
        this.renderRoadmapView();
        if (typeof window.updateDashboardStudioHero === 'function') window.updateDashboardStudioHero();
    },

    syncThptCredits() {
        if (!Array.isArray(this.thptStages)) return [];
        const list = new Set(this.getThptCompletedSteps());
        let changed = false;
        this.thptStages.forEach(st => {
            st.steps.forEach(step => {
                if (step.action === 'thpt-rematch' || step.action === 'thpt-postmortem') return;
                const prog = this.getThptStepProgress(step, st);
                if (prog.met && !list.has(step.id)) {
                    list.add(step.id);
                    changed = true;
                } else if (step.action === 'srs-clear' && !prog.met && list.has(step.id)) {
                    list.delete(step.id);
                    changed = true;
                }
            });
        });
        if (changed) {
            try { localStorage.setItem(this._scopedKey('thpt_completed_steps_v1'), JSON.stringify(Array.from(list))); } catch (e) {}
        }
        if (this.getActiveTrack() === 'thpt') {
            this.renderRoadmapView();
        }
        return Array.from(list);
    },

    getThptStepStates() {
        const { unlockedMaxStage, doneSteps } = this.calculateThptUnlockState();
        const states = {};
        let foundCurrent = false;
        for (const st of (this.thptStages || [])) {
            const stageOpen = st.stageNum <= unlockedMaxStage;
            for (const step of st.steps) {
                const prog = this.getThptStepProgress(step, st);
                const isExplicitDone = doneSteps.includes(step.id);
                const isDone = isExplicitDone || (stageOpen && !foundCurrent && prog.met);
                if (isDone) {
                    states[step.id] = { status: 'completed', prog };
                } else if (stageOpen && !foundCurrent) {
                    states[step.id] = { status: 'current', prog };
                    foundCurrent = true;
                } else {
                    states[step.id] = { status: 'available', prog };
                }
            }
        }
        return states;
    },

    async _withLoadingBtn(btn, loadingText, fn) {
        const el = (btn && typeof btn === 'object' && 'innerHTML' in btn) ? btn : null;
        const origHtml = el ? el.innerHTML : '';
        if (el) {
            if (el.dataset.rmLoading === '1') return;
            el.dataset.rmLoading = '1';
            el.disabled = true;
            el.setAttribute('aria-busy', 'true');
            el.innerHTML = `<i class="fa-solid fa-spinner fa-spin" style="font-size:10px"></i> <span>${loadingText || 'Đang nạp bài...'}</span>`;
        }
        try {
            return await fn();
        } finally {
            if (el) {
                el.dataset.rmLoading = '';
                el.disabled = false;
                el.removeAttribute('aria-busy');
                el.innerHTML = origHtml;
            }
        }
    },

    async startThptStep(stepId, triggerBtn = null) {
        const stepStatus = this.getThptStepStates()[stepId]?.status;
        if (stepStatus === 'locked') {
            if (typeof showToast === 'function') showToast('🔒 Hoàn thành bước trước theo đúng trình tự xoắn ốc THPT để mở khóa bước này.');
            return;
        }
        const found = this.findThptStep(stepId);
        if (!found) return;
        const { step, stage: st } = found;
        const minPct = Number(st.minPassPct) || 75;

        if (step.action === 'vocab') {
            return this._withLoadingBtn(triggerBtn, 'Đang nạp bộ từ...', async () => {
                if (window.DocumentToolkit && typeof window.DocumentToolkit.ensureThptVocabBanks === 'function') {
                    await window.DocumentToolkit.ensureThptVocabBanks().catch(() => {});
                }
                const decks = step.decks || ['THPT · SGK Lớp 10 (Nền tảng)'];
                const nextDeck = this._pickNextVocabDeck(decks, !!step.recall);
                await this.openVocabDeck(nextDeck, {
                    tab: step.studyTab || (step.recall ? 'spelling' : 'word'),
                    queue: {
                        id: step.id,
                        track: 'thpt',
                        decks,
                        recall: !!step.recall,
                        minRecallPct: Number(step.minRecallPct) || 85,
                        title: step.title
                    }
                });
            });
        }
        if (step.action === 'grammar-group') {
            return this._withLoadingBtn(triggerBtn, 'Đang mở ngữ pháp...', async () => {
                await this.openGrammarSlug((step.topics && step.topics[0]?.slug) || 'present-tenses', !!step.speedDrill);
            });
        }
        if (step.action === 'thpt-rematch') {
            const debt = this.getMultiSkillSrsDebt(st);
            const wrongQs = this.getThptWrongQuestions(st.stageNum);
            if (wrongQs.length > 0 && window.DocumentToolkit && typeof window.DocumentToolkit.ensureThptWorkstation === 'function') {
                return this._withLoadingBtn(triggerBtn, 'Đang mở Rematch...', async () => {
                    const ws = await window.DocumentToolkit.ensureThptWorkstation();
                    if (ws && typeof ws.open === 'function') {
                        await ws.open({
                            isThpt: true,
                            thptStageNum: st.stageNum,
                            thptMode: 'rematch_wrong',
                            wrongItems: wrongQs,
                            title: `Rematch Lần ${step.round || 1} · ${wrongQs.length} câu THPT từng sai (Chặng ${st.stageNum})`,
                            roadmapNodeId: step.id,
                            stageId: st.stageNum,
                            strategyTip: `Giải lại ${wrongQs.length} câu từng sai trong Chặng ${st.stageNum} đạt 100% để xóa sạch Rematch.`
                        });
                    }
                });
            } else if (debt.grammarDebt > 0 && debt.firstGrammarSlug) {
                if (typeof showToast === 'function') showToast(`🎯 Mở lại ${debt.grammarDebt} câu Ngữ pháp sai trong Chặng ${st.stageNum}!`);
                this.openGrammarSlug(debt.firstGrammarSlug, true);
            } else if (debt.vocabDebt > 0 && debt.firstVocabDeck) {
                if (typeof showToast === 'function') showToast(`🗂️ Mở lại ${debt.vocabDebt} thẻ Từ vựng B2–C2 cần ôn!`);
                this.openVocabDeck(debt.firstVocabDeck, { tab: 'srs' });
            } else {
                this.markThptStepDone(step.id);
                if (typeof showToast === 'function') showToast(`✅ Sạch câu sai Rematch Lần ${step.round || 1} — Đã ghi nhận Chặng ${st.stageNum}!`);
            }
            return;
        }
        if (step.action === 'srs-clear') {
            const doneSteps = this.getThptCompletedSteps();
            const doneNonGate = (st?.steps || []).filter(s =>
                s.action !== 'srs-clear' && s.action !== 'thpt-postmortem' && s.action !== 'thpt-mock' &&
                (doneSteps.includes(s.id) || this.getThptStepProgress(s, st).met)
            ).length;
            const debt = this.getMultiSkillSrsDebt(st);
            if (debt.grammarDebt > 0 && debt.firstGrammarSlug) {
                if (typeof showToast === 'function') showToast(`📘 Mở Ngữ pháp để vá ${debt.grammarDebt} câu sai tồn đọng!`);
                this.openGrammarSlug(debt.firstGrammarSlug, true);
            } else if (debt.vocabDebt > 0 && debt.firstVocabDeck) {
                if (typeof showToast === 'function') showToast(`🗂️ Mở Từ vựng (${debt.firstVocabDeck}) để dọn ${debt.vocabDebt} thẻ FSRS!`);
                this.openVocabDeck(debt.firstVocabDeck, { tab: 'srs' });
            } else if (doneNonGate < 4) {
                if (typeof showToast === 'function') showToast(`📚 Cần hoàn tất ít nhất 4 bước trước khi chốt FSRS Clear Chặng ${st.stageNum} (${doneNonGate}/4).`);
            } else {
                this.markThptStepDone(step.id);
                if (typeof showToast === 'function') showToast(`✓ FSRS Chặng ${st.stageNum} đạt chuẩn 0 nợ!`);
            }
            return;
        }
        if (step.action === 'thpt-postmortem') {
            const mockStep = (st.steps || []).find(s => s.action === 'thpt-mock');
            const doneSteps = this.getThptCompletedSteps();
            const mockDone = mockStep ? (doneSteps.includes(mockStep.id) || Number(this.getNodeScoresMap()[mockStep.id] || 0) >= minPct) : true;
            if (!mockDone) {
                if (typeof showToast === 'function') showToast(`🔒 Hãy vượt qua Đề Kiểm Tra Chặng ${st.stageNum} (≥ ${minPct}%) trước khi chốt Take Note Chặng!`);
                return;
            }
            if (typeof window.appendSnippetToTakeNote === 'function') {
                try {
                    window.appendSnippetToTakeNote(
                        `[THPT Chặng ${st.stageNum}] ${st.focusFormat}`,
                        'THPT Quốc gia',
                        `<p><strong>Tổng kết Chặng ${st.stageNum} (${st.bandMin}–${st.bandMax}):</strong> ${st.description}</p><p><strong>Trọng tâm bẫy cần tránh:</strong> ${st.grammarTopics.map(g => g.label).join(' · ')}</p><hr>`
                    );
                } catch (e) {}
            }
            this.markThptStepDone(step.id);
            if (st.stageNum < (this.thptStages?.length || 10)) {
                this.passStageCheck(st.stageNum, 'thpt');
            } else if (typeof showToast === 'function') {
                showToast('🏆 Chúc mừng! Bạn đã hoàn tất toàn bộ 10 Chặng THPT (360 bước)!');
            }
            return;
        }
        // thpt-reading / thpt-spiral / thpt-paraphrase / thpt-mock -> launch lazy THPT Split-Screen Workstation (0 KB boot)
        if (window.DocumentToolkit && typeof window.DocumentToolkit.ensureThptWorkstation === 'function') {
            return this._withLoadingBtn(triggerBtn, 'Đang mở Phòng Thi THPT...', async () => {
                const isMock = step.action === 'thpt-mock';
                const ws = await window.DocumentToolkit.ensureThptWorkstation();
                if (ws && typeof ws.open === 'function') {
                    await ws.open({
                        isThpt: true,
                        thptStageNum: st.stageNum,
                        thptMode: step.thptMode || (isMock ? 'stage_mock' : step.action === 'thpt-spiral' ? 'stage_spiral' : step.action === 'thpt-paraphrase' ? 'paraphrase_drill' : 'stage_primary'),
                        questionType: step.questionType || st.thptPrimaryType || 'announcement_cloze',
                        thptSubSkill: step.thptSubSkill || '',
                        differentiatorCluster: step.differentiatorCluster || '',
                        unitCursor: Number(step.unitCursor) || 0,
                        tier: step.tier || '',
                        spiralMix: step.spiralMix || '',
                        title: `THPT Chặng ${st.stageNum} · ${step.title}`,
                        count: Number(step.count) || 2,
                        questionsCount: Number(step.questionsCount) || 0,
                        mode: isMock || st.stageNum >= 6 ? 'exam' : 'practice',
                        timeLimitSec: step.durationMinutes ? Number(step.durationMinutes) * 60 : 0,
                        durationMinutes: step.durationMinutes || undefined,
                        roadmapNodeId: step.id,
                        stageId: st.stageNum,
                        strategyTip: `THPT Band ${st.bandMin}–${st.bandMax} (${step.spiralMix || step.tag}) · Đạt ≥ ${minPct}% để mở bước tiếp theo.`
                    });
                }
            });
        } else if (typeof window.switchTab === 'function') {
            window.switchTab('doc');
        }
    },

    async openThptMockLibrary(triggerBtn = null) {
        if (!window.DocumentToolkit || typeof window.DocumentToolkit.ensureThptWorkstation !== 'function') return;
        return this._withLoadingBtn(triggerBtn, 'Đang mở Kho Đề Mock...', async () => {
            const ws = await window.DocumentToolkit.ensureThptWorkstation();
            if (ws && typeof ws.openLibrary === 'function') {
                await ws.openLibrary();
            }
        });
    },

    getThptWrongQuestions(stageNum = 0) {
        try {
            const raw = JSON.parse(localStorage.getItem(this._scopedKey('thpt_wrong_questions_v1')) || '[]');
            const list = Array.isArray(raw) ? raw : [];
            return stageNum ? list.filter(x => Number(x.stageNum) === Number(stageNum)) : list;
        } catch (e) {
            return [];
        }
    },

    updateThptWrongQuestions(stageNum, wrongItems = [], clearedIds = []) {
        try {
            const key = this._scopedKey('thpt_wrong_questions_v1');
            const clearedKey = this._scopedKey('thpt_cleared_wrong_ids_v1');
            const raw = JSON.parse(localStorage.getItem(key) || '[]');
            const map = new Map();
            (Array.isArray(raw) ? raw : []).forEach(item => {
                if (item && item.qId) map.set(item.qId, item);
            });
            const clearedSet = new Set(JSON.parse(localStorage.getItem(clearedKey) || '[]') || []);
            (Array.isArray(clearedIds) ? clearedIds : []).forEach(id => {
                if (!id) return;
                map.delete(id);
                clearedSet.add(id);
            });
            (Array.isArray(wrongItems) ? wrongItems : []).forEach(w => {
                if (!w || !w.qId) return;
                clearedSet.delete(w.qId);
                map.set(w.qId, Object.assign({}, w, { stageNum: Number(stageNum) || 1 }));
            });
            localStorage.setItem(key, JSON.stringify(Array.from(map.values()).slice(-120)));
            localStorage.setItem(clearedKey, JSON.stringify(Array.from(clearedSet).slice(-200)));

            // Mở lại cổng Rematch của chặng nếu vừa phát sinh câu sai mới
            if (Array.isArray(wrongItems) && wrongItems.length > 0 && stageNum) {
                const stObj = (this.thptStages || []).find(s => Number(s.stageNum) === Number(stageNum));
                const rematchIds = (stObj?.steps || []).filter(s => s.action === 'thpt-rematch').map(s => s.id);
                if (rematchIds.length > 0) {
                    const doneKey = this._scopedKey('thpt_completed_steps_v1');
                    const doneArr = JSON.parse(localStorage.getItem(doneKey) || '[]') || [];
                    const filtered = doneArr.filter(id => !rematchIds.includes(id));
                    if (filtered.length !== doneArr.length) {
                        localStorage.setItem(doneKey, JSON.stringify(filtered));
                    }
                }
            }
        } catch (e) {}
    },

    toeicStageFoundations: {
        1: {
            decks: ['Daily Routines & Home (A1)', 'A1 · Numbers, Time & Calendar', 'A1 · Jobs & Occupations'],
            grammarSlugs: [
                { slug: 'nouns-and-noun-phrases', label: 'Danh từ & Cụm N' },
                { slug: 'possessive-nouns', label: 'Sở hữu cách (\'s)' },
                { slug: 'present-tenses', label: 'Thì hiện tại' },
                { slug: 'pronouns-reflexive-possessive', label: 'Đại từ' },
                { slug: 'spelling-pronunciation-endings', label: 'Đuôi -s/-ed/-ing' }
            ],
            dictationLevel: 'A1',
            trapId: 'trap-p1-being',
            trapLabel: 'Bẫy Part 1: Being vs Been'
        },
        2: {
            decks: ['A2 · Phone Calls & Messaging', 'A2 · Workplace Meetings & Schedules', 'A2 · Banking, Cash & Payments'],
            grammarSlugs: [
                { slug: 'past-tenses', label: 'Thì quá khứ' },
                { slug: 'adjectives-ing-ed', label: 'Tính từ -ing/-ed' },
                { slug: 'word-formations-and-forms', label: 'Word Forms' },
                { slug: 'sentence-types-exclamations', label: 'Loại câu & Cảm thán' },
                { slug: 'verb-types-and-transitivity', label: 'Nội/Ngoại động từ' }
            ],
            dictationLevel: 'A2',
            trapId: 'trap-p2-indirect',
            trapLabel: 'Bẫy Part 2: Gián tiếp'
        },
        3: {
            decks: ['Contracts', 'Shipping & Receiving', 'Team Collaboration'],
            grammarSlugs: [
                { slug: 'perfect-tenses', label: 'Thì hoàn thành' },
                { slug: 'past-perfect-tenses', label: 'QK Hoàn thành' },
                { slug: 'passive-voice', label: 'Bị động' },
                { slug: 'to-infinitive-and-bare-v', label: 'To-V' }
            ],
            dictationLevel: 'B1',
            trapId: 'trap-p3-paraphrase',
            trapLabel: 'Bẫy Part 3: Paraphrase'
        },
        4: {
            decks: ['Marketing', 'Inventory Management', 'Invoices & Billing'],
            grammarSlugs: [
                { slug: 'gerunds-v-ing', label: 'Gerund V-ing' },
                { slug: 'future-perfect-continuous-tenses', label: 'TL Tiếp diễn & HT' },
                { slug: 'subject-verb-agreement', label: 'Hòa hợp S–V' },
                { slug: 'expressions-of-quantity', label: 'Số lượng (Ch.8)' },
                { slug: 'prepositions-after-words', label: 'Giới từ sau Adj/N/V' },
                { slug: 'tag-questions', label: 'Câu hỏi đuôi' }
            ],
            dictationLevel: 'B2',
            trapId: 'trap-p5-reduced-rel',
            trapLabel: 'Bẫy Part 5: Rút gọn MĐQH'
        },
        5: {
            decks: ['Banking & Loans', 'Financial Statements', 'Investments'],
            grammarSlugs: [
                { slug: 'relative-clauses', label: 'Mệnh đề quan hệ' },
                { slug: 'clauses-purpose-reason-result', label: 'Mục đích–Kết quả–Lý do' },
                { slug: 'phrasal-verbs', label: 'Cụm động từ' },
                { slug: 'conditional-sentences', label: 'Câu điều kiện' },
                { slug: 'wish-if-only-would-rather', label: 'Wish / As if' },
                { slug: 'advanced-toeic-prepositions', label: 'Giới từ TOEIC' }
            ],
            dictationLevel: 'C1',
            trapId: 'trap-p4-quote',
            trapLabel: 'Bẫy Part 4: Câu ngụ ý'
        },
        6: {
            decks: ['Taxes & Auditing', 'Board Meetings', 'Cost Reduction'],
            grammarSlugs: [
                { slug: 'reduced-relative-clauses', label: 'Rút gọn nâng cao' },
                { slug: 'subjunctive-mood', label: 'Thức giả định' },
                { slug: 'negative-inversion', label: 'Đảo ngữ phủ định' },
                { slug: 'conditional-inversion', label: 'Đảo ngữ điều kiện' },
                { slug: 'inversion-and-parallelism', label: 'Song hành' },
                { slug: 'cleft-sentences', label: 'Câu chẻ' },
                { slug: 'idioms-styles-and-irregular-verbs', label: 'Thành ngữ & Văn phong' }
            ],
            dictationLevel: 'C2',
            trapId: 'trap-p7-negative-fact',
            trapLabel: 'Bẫy Part 7: NOT / TRUE'
        }
    },

    _isVocabDeckDone(deckName, recall = false) {
        const res = this._evalVocabProgress([deckName], !!recall);
        return res.totalPool > 0 && res.current >= res.totalPool;
    },

    _pickNextVocabDeck(decks, recall = false) {
        const list = Array.isArray(decks) ? decks : [];
        return list.find(d => !this._isVocabDeckDone(d, recall)) || list[0] || '';
    },

    async openVocabDeck(deckName, opts = {}) {
        if (opts && opts.queue) {
            window._roadmapVocabQueue = opts.queue;
        }
        const isThptTarget = /^THPT\s*·/i.test(String(deckName || '')) || opts?.queue?.track === 'thpt';
        const runOpen = async () => {
            if (isThptTarget && window.DocumentToolkit && typeof window.DocumentToolkit.ensureThptVocabBanks === 'function') {
                await window.DocumentToolkit.ensureThptVocabBanks().catch(() => {});
            } else if (window.DocumentToolkit && typeof window.DocumentToolkit.ensureVocabBank === 'function') {
                const loadedCards = window.vocabDecksDatabase && window.vocabDecksDatabase[deckName];
                const needsBank = !Array.isArray(loadedCards) || loadedCards.length === 0 || (/^(?:B2|C1|C2)\s*·|vstep/i.test(String(deckName)) && loadedCards.length < 20);
                if (needsBank) {
                    const scope = /^B2\s*·/i.test(String(deckName)) ? 'b2' : 'all';
                    await window.DocumentToolkit.ensureVocabBank(scope).catch(() => {});
                } else if (typeof window.DocumentToolkit.ensureBundle === 'function') {
                    await window.DocumentToolkit.ensureBundle('vocab-dict').catch(() => {});
                }
            }
            if (typeof window.switchTab === 'function') await window.switchTab('tu-vung', true);
            const slug = String(deckName || 'contracts').toLowerCase().replace(/[^a-z0-9]+/g, '-');
            const targetTab = (opts && opts.tab) || null;
            if (window.VocabularyEngine && typeof window.VocabularyEngine.navigateToStudy === 'function') {
                await window.VocabularyEngine.navigateToStudy(slug, 0, targetTab);
            } else if (typeof window.openFlashcardModal === 'function') {
                window.openFlashcardModal(deckName);
            }
        };
        if (opts && opts.triggerBtn) {
            return this._withLoadingBtn(opts.triggerBtn, 'Đang nạp bộ từ...', runOpen);
        }
        return runOpen();
    },

    async openGrammarSlug(slug, isSpeedDrill) {
        if (typeof window.switchTab === 'function') await window.switchTab('ngu-phap', true);
        if (!window.GrammarEngine && window.DocumentToolkit && typeof window.DocumentToolkit.ensureBundle === 'function') {
            await window.DocumentToolkit.ensureBundle('grammar').catch(() => {});
        }
        if (!window.GrammarEngine) return;
        window.GrammarEngine.speedDrillMode = !!isSpeedDrill;
        if (isSpeedDrill && typeof window.GrammarEngine.navigateToPractice === 'function') {
            window.GrammarEngine.navigateToPractice(slug);
        } else if (typeof window.GrammarEngine.navigateToTheory === 'function') {
            window.GrammarEngine.navigateToTheory(slug);
        }
    },

    openDictationLevel(level) {
        if (typeof window.switchTab === 'function') window.switchTab('nghe-chinh-ta');
        if (typeof window.switchDictationSubMode === 'function') window.switchDictationSubMode('youtube');
        const applyLevel = () => {
            if (window.YouTubeDictationWorkstation && typeof window.YouTubeDictationWorkstation.filterCatalog === 'function') {
                window.YouTubeDictationWorkstation.filterCatalog(level && level !== 'All' ? level : 'ALL');
            }
        };
        if (window.YouTubeDictationWorkstation) {
            setTimeout(applyLevel, 100);
        } else if (window.DocumentToolkit && typeof window.DocumentToolkit.ensureYouTubeDictation === 'function') {
            window.DocumentToolkit.ensureYouTubeDictation().then(() => setTimeout(applyLevel, 80)).catch(() => {});
        }
    },

    _scopedKey(baseKey) {
        const rawId = this.getActiveUser()?.id || 'guest';
        if (window.ScopedStorage && typeof window.ScopedStorage.getKey === 'function') {
            return window.ScopedStorage.getKey(baseKey, rawId);
        }
        const uid = String(rawId).replace(/[^a-zA-Z0-9_-]/g, '_') || 'guest';
        const scoped = `${baseKey}_${uid}`;
        try {
            if (localStorage.getItem(scoped) === null) {
                const legacy = localStorage.getItem(baseKey);
                if (legacy !== null) {
                    localStorage.setItem(scoped, legacy);
                    localStorage.removeItem(baseKey);
                }
            }
        } catch (e) {}
        return scoped;
    },

    getCefrCompletedSteps() {
        try {
            const key = this._scopedKey('cefr_completed_steps_v1');
            const raw = JSON.parse(localStorage.getItem(key) || '[]');
            const list = Array.isArray(raw) ? Array.from(new Set(raw)) : [];
            if (!this._checkingSrsSteps && Array.isArray(this.cefrStages) && list.length > 0) {
                this._checkingSrsSteps = true;
                try {
                    const set = new Set(list);
                    let changed = false;
                    this.cefrStages.forEach(st => {
                        const srsStep = (st.steps || []).find(s => s.action === 'srs-clear');
                        if (srsStep && set.has(srsStep.id) && !this.getCefrStepProgress(srsStep, st).met) {
                            set.delete(srsStep.id);
                            changed = true;
                        }
                    });
                    if (changed) {
                        const cleaned = Array.from(set);
                        try { localStorage.setItem(key, JSON.stringify(cleaned)); } catch (e) {}
                        return cleaned;
                    }
                } finally {
                    this._checkingSrsSteps = false;
                }
            }
            return list;
        } catch (e) { return []; }
    },

    getPassedCefrChecks() {
        try {
            const uid = this.getActiveUser()?.id || 'guest';
            const raw = JSON.parse(localStorage.getItem(`roadmap_cefr_checks_${uid}`) || '[]');
            return Array.isArray(raw) ? raw.map(Number).filter(n => n >= 1 && n <= 6) : [];
        } catch (e) { return []; }
    },

    calculateCefrUnlockState() {
        const doneSteps = this.getCefrCompletedSteps();
        const passed = this.getPassedCefrChecks();
        const unlockedMaxStage = 6;
        return { unlockedMaxStage, doneSteps, passed };
    },

    _evalVocabProgress(decks, recall = false, minRecallRatio = null) {
        const list = Array.isArray(decks) ? decks : [];
        let masteredWordSet = new Set();
        let masteredIdMap = {};
        let recallWordSet = new Set();
        try {
            const wList = JSON.parse(localStorage.getItem(this._scopedKey('vocab_mastered_words_v1')) || '[]') || [];
            masteredWordSet = new Set(wList.map(x => String(x || '').toLowerCase()));
            const vState = JSON.parse(localStorage.getItem(this._scopedKey('cung_dang_vocab_state')) || '{}') || {};
            masteredIdMap = vState.masteredWordsMap || {};
            if (recall) {
                const rList = JSON.parse(localStorage.getItem(this._scopedKey('vocab_recall_words_v1')) || '[]') || [];
                recallWordSet = new Set(rList.map(x => String(x || '').toLowerCase()));
            }
        } catch (e) {}
        const vDb = window.vocabDecksDatabase || {};
        let totalW = 0;
        let doneW = 0;
        list.forEach(deckName => {
            const cards = Array.isArray(vDb[deckName]) ? vDb[deckName] : [];
            const slug = String(deckName).toLowerCase().replace(/[^a-z0-9]+/g, '-');
            cards.forEach((c, idx) => {
                totalW++;
                const wKey = String(c?.word || '').trim().toLowerCase();
                if (recall) {
                    if (recallWordSet.has(wKey)) doneW++;
                } else if (masteredWordSet.has(wKey) || masteredIdMap[`${slug}-${idx + 1}`]) {
                    doneW++;
                }
            });
        });
        const reqRatio = recall ? (Number(minRecallRatio) || 0.8) : 0.7;
        const reqW = totalW > 0 ? Math.max(1, Math.ceil(totalW * reqRatio)) : 1;
        const suffix = recall ? `recall ≥ ${reqW}` : `đạt ≥ ${reqW}`;
        return {
            current: doneW,
            target: reqW,
            totalPool: totalW,
            unit: 'từ',
            met: totalW > 0 && doneW >= reqW,
            label: totalW > 0 ? `${doneW}/${totalW} từ (${suffix})` : (recall ? `Chưa nạp từ · Recall ≥ ${Math.round(reqRatio * 100)}%` : 'Chưa nạp bộ từ · Bấm Học ngay')
        };
    },

    _evalGrammarProgress(topics) {
        const list = Array.isArray(topics) ? topics : [];
        let gMap = {};
        try { gMap = JSON.parse(localStorage.getItem(this._scopedKey('grammar_mastered_topics_v1')) || '{}') || {}; } catch (e) {}
        const isDone = tp => Number(gMap[tp.slug]?.bestPct || 0) >= 80 || (gMap[tp.slug]?.passed && gMap[tp.slug]?.bestPct === undefined);
        const core = list.filter(tp => !tp.optional);
        const evalList = core.length > 0 ? core : list;
        const totalCore = evalList.length;
        const doneCore = evalList.filter(isDone).length;
        const doneAll = list.filter(isDone).length;
        const extraDone = Math.max(0, doneAll - doneCore);
        const met = totalCore > 0 && doneCore >= totalCore;
        const label = list.length > totalCore
            ? `${doneCore}/${totalCore} chính${extraDone > 0 ? ` (+${extraDone} mở rộng)` : ''} ≥80%`
            : `${doneCore}/${totalCore} chuyên đề ≥80%`;
        return { current: doneCore, target: totalCore, totalPool: list.length, extraDone, unit: 'chuyên đề', met, label };
    },

    getMultiSkillSrsDebt(stage) {
        const rawId = this.getActiveUser()?.id || 'guest';
        const uid = (window.ScopedStorage && typeof window.ScopedStorage.sanitizeUid === 'function')
            ? window.ScopedStorage.sanitizeUid(rawId)
            : (String(rawId).replace(/[^a-zA-Z0-9_-]/g, '_') || 'guest');
        const listenDebt = (window.ToeicListeningSRS && typeof window.ToeicListeningSRS.getItems === 'function')
            ? window.ToeicListeningSRS.getItems().length : 0;

        let grammarDebt = 0;
        let firstGrammarSlug = null;
        const grammarSlugs = new Set();
        (stage?.steps || []).forEach(s => {
            if (s.action === 'grammar-group') {
                if (s.slug) grammarSlugs.add(s.slug);
                if (Array.isArray(s.slugs)) s.slugs.forEach(sl => { if (sl) grammarSlugs.add(sl); });
                if (Array.isArray(s.topics)) s.topics.forEach(t => { if (t?.slug) grammarSlugs.add(t.slug); });
            }
        });
        (stage?.nodes || []).forEach(n => {
            if (n.creditType === 'grammar') {
                if (n.slug) grammarSlugs.add(n.slug);
                if (Array.isArray(n.slugs)) n.slugs.forEach(sl => { if (sl) grammarSlugs.add(sl); });
                if (Array.isArray(n.topics)) n.topics.forEach(t => { if (t?.slug) grammarSlugs.add(t.slug); });
            }
        });
        grammarSlugs.forEach(slug => {
            try {
                const raw = localStorage.getItem(`grammar_progress_${uid}_${slug}`);
                if (!raw) return;
                const parsed = JSON.parse(raw);
                const statusMap = parsed?.questionStatusMap;
                if (!statusMap || typeof statusMap !== 'object') return;
                let count = 0;
                for (const val of Object.values(statusMap)) {
                    if (val === 'incorrect') count++;
                }
                if (count > 0) {
                    grammarDebt += count;
                    if (!firstGrammarSlug) firstGrammarSlug = slug;
                }
            } catch (_) {}
        });

        let vocabDebt = 0;
        let firstVocabDeck = null;
        const vocabDecks = new Set();
        (stage?.steps || []).forEach(s => {
            if (s.action === 'vocab') {
                if (s.deck) vocabDecks.add(s.deck);
                if (Array.isArray(s.decks)) s.decks.forEach(d => { if (d) vocabDecks.add(d); });
            }
        });
        (stage?.nodes || []).forEach(n => {
            if (n.creditType === 'vocab') {
                if (n.deck) vocabDecks.add(n.deck);
                if (Array.isArray(n.decks)) n.decks.forEach(d => { if (d) vocabDecks.add(d); });
            }
        });
        if (vocabDecks.size > 0) {
            try {
                const raw = localStorage.getItem(this._scopedKey('cung_dang_vocab_state'));
                if (raw) {
                    const parsed = JSON.parse(raw);
                    const sched = parsed?.srsScheduleMap;
                    if (sched && typeof sched === 'object') {
                        const now = Date.now();
                        const isVocabDue = (rec) => {
                            if (!rec || typeof rec !== 'object') return false;
                            if (rec.stage === 'Cần ôn gấp' || rec.stage === 'Chưa thuộc' || rec.intervalDays === 0) return true;
                            if (rec.nextReview && Number(rec.nextReview) <= now) return true;
                            if (rec.lastReviewed && typeof rec.intervalDays === 'number' && rec.intervalDays > 0) {
                                const dueAt = Date.parse(rec.lastReviewed) + rec.intervalDays * 86400000;
                                if (!Number.isNaN(dueAt) && dueAt <= now) return true;
                            }
                            return false;
                        };
                        vocabDecks.forEach(deckName => {
                            const keySlug = String(deckName).toLowerCase().replace(/[^a-z0-9]+/g, '-');
                            const prefix = `${keySlug}-`;
                            let deckDue = 0;
                            const seenKeys = new Set();
                            const cards = window.vocabDecksDatabase?.[deckName];
                            if (Array.isArray(cards)) {
                                cards.forEach((card, idx) => {
                                    const k1 = `${prefix}${idx + 1}`;
                                    const rec = sched[k1] || (card?.id ? sched[card.id] : null);
                                    if (rec) {
                                        seenKeys.add(k1);
                                        if (card?.id) seenKeys.add(card.id);
                                        if (isVocabDue(rec)) deckDue++;
                                    }
                                });
                            }
                            for (const [k, rec] of Object.entries(sched)) {
                                if (!seenKeys.has(k) && k.startsWith(prefix) && isVocabDue(rec)) deckDue++;
                            }
                            if (deckDue > 0) {
                                vocabDebt += deckDue;
                                if (!firstVocabDeck) firstVocabDeck = deckName;
                            }
                        });
                    }
                }
            } catch (_) {}

            // Isolated FSRS v5 track:'thpt' due queue check
            const isThptStage = String(stage?.steps?.[0]?.id || '').startsWith('thpt_') || this.getActiveTrack?.() === 'thpt';
            if (isThptStage && window.FSRS5Engine && typeof window.FSRS5Engine.getTrackDueCards === 'function') {
                try {
                    const fsrsDue = window.FSRS5Engine.getTrackDueCards('thpt', 100) || [];
                    const stageDue = fsrsDue.filter(c => !c.deckName || vocabDecks.has(c.deckName));
                    if (stageDue.length > vocabDebt) {
                        vocabDebt = stageDue.length;
                        if (!firstVocabDeck) {
                            firstVocabDeck = stageDue[0]?.deckName || Array.from(vocabDecks)[0] || null;
                        }
                    }
                } catch (_) {}
            }
        }

        const isThptStage = String(stage?.steps?.[0]?.id || '').startsWith('thpt_') || this.getActiveTrack?.() === 'thpt';
        const thptWrongDebt = isThptStage && stage?.stageNum ? this.getThptWrongQuestions(stage.stageNum).length : 0;

        return {
            listenDebt,
            grammarDebt,
            vocabDebt,
            thptWrongDebt,
            totalDebt: listenDebt + grammarDebt + vocabDebt + thptWrongDebt,
            firstGrammarSlug,
            firstVocabDeck
        };
    },

    getCefrFourSkillStats(stage, doneSteps) {
        const doneSet = new Set(Array.isArray(doneSteps) ? doneSteps : this.getCefrCompletedSteps());
        const buckets = {
            listen: { label: 'Nghe', done: 0, total: 0 },
            read: { label: 'Đọc & Nền', done: 0, total: 0 },
            write: { label: 'Viết', done: 0, total: 0 },
            speak: { label: 'Nói', done: 0, total: 0 }
        };
        const actionToBucket = {
            'audio-and-dict': 'listen',
            'dictation-and-talk': 'listen',
            'listening-part': 'listen',
            'vocab': 'read',
            'grammar-group': 'read',
            'reading': 'read',
            'writing': 'write',
            'speaking': 'speak'
        };
        // Only count learning actions here so srs-clear and capstone gates cannot trigger recursion.
        (stage?.steps || []).forEach(step => {
            const key = actionToBucket[step.action];
            if (!key) return;
            buckets[key].total += 1;
            const prog = this.getCefrStepProgress(step, stage);
            if (doneSet.has(step.id) || prog.met) buckets[key].done += 1;
        });
        for (const key of Object.keys(buckets)) {
            const b = buckets[key];
            b.pct = b.total > 0 ? Math.round((b.done / b.total) * 100) : 0;
        }
        return buckets;
    },

    getCefrStepProgress(step, stage) {
        const minReq = this.getStageMinPassPct(stage?.stageNum || 1);

        if (step.action === 'vocab' && Array.isArray(step.decks)) {
            return this._evalVocabProgress(step.decks, !!step.recall);
        }

        if (step.action === 'grammar-group' && Array.isArray(step.topics)) {
            return this._evalGrammarProgress(step.topics);
        }

        if (step.action === 'audio-and-dict') {
            let aMap = {};
            try { aMap = JSON.parse(localStorage.getItem(this._scopedKey('cefr_audio_done_v1')) || '{}') || {}; } catch (e) {}
            const doneA = Array.isArray(aMap[step.level]) ? aMap[step.level].length : 0;
            const reqA = Number(step.targetCount) || 5;
            return { current: Math.min(doneA, reqA), target: reqA, totalPool: reqA, unit: 'bài nghe', met: doneA >= reqA, label: `${Math.min(doneA, reqA)}/${reqA} bài nghe` };
        }

        if (step.action === 'dictation-and-talk') {
            let dMap = {};
            try { dMap = JSON.parse(localStorage.getItem(this._scopedKey('dictation_done_by_level_v1')) || '{}') || {}; } catch (e) {}
            const doneD = Array.isArray(dMap[step.level]) ? dMap[step.level].length : 0;
            const reqD = Number(step.targetCount) || 5;
            return { current: Math.min(doneD, reqD), target: reqD, totalPool: reqD, unit: 'câu chép', met: doneD >= reqD, label: `${Math.min(doneD, reqD)}/${reqD} câu chép` };
        }

        if (step.action === 'writing') {
            let wMap = {};
            try { wMap = JSON.parse(localStorage.getItem(this._scopedKey('cefr_writing_done_v1')) || '{}') || {}; } catch (e) {}
            const doneW = Array.isArray(wMap[step.level]) ? wMap[step.level].length : 0;
            return { current: Math.min(doneW, 3), target: 3, totalPool: 10, unit: 'bài viết', met: doneW >= 3, label: doneW >= 3 ? `${doneW}/10 bài viết ✓` : `${doneW}/3 bài viết ≥ 65đ` };
        }

        if (step.action === 'speaking') {
            let sMap = {};
            try { sMap = JSON.parse(localStorage.getItem(this._scopedKey('cefr_speaking_done_v1')) || '{}') || {}; } catch (e) {}
            const doneS = Array.isArray(sMap[step.level]) ? sMap[step.level].length : 0;
            return { current: Math.min(doneS, 3), target: 3, totalPool: 10, unit: 'bài nói', met: doneS >= 3, label: doneS >= 3 ? `${doneS}/10 bài nói ✓` : `${doneS}/3 bài nói (≥ 65đ / thu âm)` };
        }

        if (step.action === 'srs-clear') {
            const doneSteps = this.getCefrCompletedSteps();
            const doneNonGate = (stage?.steps || []).filter(s =>
                s.action !== 'srs-clear' && s.action !== 'capstone' &&
                (doneSteps.includes(s.id) || this.getCefrStepProgress(s, stage).met)
            ).length;
            const debt = this.getMultiSkillSrsDebt(stage);
            if (doneNonGate < 3) {
                return {
                    current: doneNonGate,
                    target: 3,
                    totalPool: 3,
                    unit: 'bài',
                    met: false,
                    label: `Học ≥ 3 bài để mở SRS (${doneNonGate}/3)`
                };
            }
            const met = debt.totalDebt === 0;
            const parts = [];
            if (debt.listenDebt > 0) parts.push(`${debt.listenDebt} Nghe`);
            if (debt.grammarDebt > 0) parts.push(`${debt.grammarDebt} NP`);
            if (debt.vocabDebt > 0) parts.push(`${debt.vocabDebt} TV`);
            return {
                current: met ? 1 : 0,
                target: 1,
                totalPool: 1,
                unit: 'SRS',
                met,
                label: met ? '0 nợ SRS (Nghe·NP·TV)' : `Còn ${debt.totalDebt} nợ (${parts.join(' · ')})`
            };
        }

        if (step.action === 'listening-part' || step.action === 'reading') {
            const bestAcc = Number(this.getNodeScoresMap()[step.id] || 0);
            return { current: bestAcc, target: minReq, totalPool: 100, unit: '%', met: bestAcc >= minReq, label: bestAcc > 0 ? `Cao nhất ${bestAcc}% / ${minReq}%` : `Chuẩn ≥ ${minReq}%` };
        }

        if (step.action === 'capstone') {
            const passed = this.getPassedCefrChecks().includes(stage.stageNum);
            const bestAcc = Number(this.getNodeScoresMap()[step.id] || 0);
            const met = passed || bestAcc >= minReq;
            return { current: met ? 1 : 0, target: 1, totalPool: 1, unit: 'bài chốt', met, label: met ? '✓ Đã tốt nghiệp' : `Capstone ≥ ${minReq}%` };
        }

        return { current: 0, target: 1, totalPool: 1, unit: '', met: false, label: 'Chưa hoàn thành' };
    },

    syncCefrCredits() {
        const list = new Set(this.getCefrCompletedSteps());
        let changed = false;
        this.cefrStages.forEach(st => {
            st.steps.forEach(step => {
                const prog = this.getCefrStepProgress(step, st);
                if (prog.met && !list.has(step.id)) {
                    list.add(step.id);
                    changed = true;
                } else if (step.action === 'srs-clear' && !prog.met && list.has(step.id)) {
                    list.delete(step.id);
                    changed = true;
                }
            });
        });
        if (changed) {
            try { localStorage.setItem(this._scopedKey('cefr_completed_steps_v1'), JSON.stringify(Array.from(list))); } catch (e) {}
        }
        if (this.getActiveTrack() === 'cefr') {
            this.renderRoadmapView();
        }
        if (typeof this.syncToeicCredits === 'function') {
            this.syncToeicCredits();
        }
        if (typeof this.syncThptCredits === 'function') {
            this.syncThptCredits();
        }
        return Array.from(list);
    },

    getToeicNodeProgress(node, stage) {
        const ct = node?.creditType;
        if (ct === 'vocab' && Array.isArray(node.decks)) {
            return this._evalVocabProgress(node.decks, !!node.recall);
        }
        if (ct === 'grammar' && Array.isArray(node.topics)) {
            return this._evalGrammarProgress(node.topics);
        }
        if (ct === 'dictation') {
            let legacyKeys = [];
            let ytKeys = [];
            try { ytKeys = JSON.parse(localStorage.getItem(this._scopedKey('toeic_dictation_completed_keys')) || '[]') || []; } catch (e) {}
            try { legacyKeys = JSON.parse(localStorage.getItem(this._scopedKey('dailydictation_completed_keys')) || '[]') || []; } catch (e) {}
            const keys = Array.from(new Set([...(Array.isArray(ytKeys) ? ytKeys : []), ...(Array.isArray(legacyKeys) ? legacyKeys : [])]));
            const stId = Number(stage?.stageId || node?.stageId || 1);
            const [fromT, toT] = Array.isArray(node.testRange) ? node.testRange : [1, 30];
            const matched = keys.filter(k => {
                const s = String(k);
                if (new RegExp(`^s?${stId}_`).test(s)) return true;
                const m = s.match(/^(\d+)_/) || s.match(/test-(\d+)-/i) || s.match(/^t(\d+)_/i);
                return m ? (Number(m[1]) >= fromT && Number(m[1]) <= toT) : !Array.isArray(node.testRange);
            }).length;
            const req = Number(node.targetCount) || 20;
            return { current: Math.min(matched, req), target: req, totalPool: req, unit: 'câu chép', met: matched >= req, label: `${Math.min(matched, req)}/${req} câu chép` };
        }
        if (ct === 'trap') {
            let tMap = {};
            try { tMap = JSON.parse(localStorage.getItem(this._scopedKey('toeic_traps_mastered_v1')) || '{}') || {}; } catch (e) {}
            const trapList = Array.isArray(node.trapIds) ? node.trapIds : (node.trapId ? [node.trapId] : []);
            const done = trapList.filter(tid => Number(tMap[tid]?.bestPct || 0) >= 70).length;
            const req = Math.max(1, trapList.length);
            return { current: done, target: req, totalPool: req, unit: 'bẫy', met: trapList.length > 0 && done >= req, label: `${done}/${req} bẫy ≥70%` };
        }
        if (ct === 'srs-clear') {
            let listenPending = 0;
            if (window.ToeicListeningSRS && typeof window.ToeicListeningSRS.getItems === 'function') {
                listenPending = window.ToeicListeningSRS.getItems().length;
            } else {
                try {
                    const raw = localStorage.getItem(this._scopedKey('toeic_listening_srs_v2')) || localStorage.getItem('toeic_listening_srs_v2') || '[]';
                    const arr = JSON.parse(raw);
                    listenPending = Array.isArray(arr) ? arr.length : 0;
                } catch (e) {}
            }
            const rcPending = this.getToeicSrsWrongBank().filter(x => x && !x.mastered).length;
            const pending = listenPending + rcPending;
            const met = pending === 0;
            return { current: met ? 1 : 0, target: 1, totalPool: 1, unit: 'SRS', met, label: met ? '0 nợ SRS ✓' : `Còn ${pending} câu sai` };
        }
        if (ct === 'ets-mock') {
            const history = this._getToeicExamHistory();
            const reqScore = Number(node.minScore) || Number(stage?.bandMin) || 350;
            const passedMock = history.some(h => {
                const sc = Number(h?.totalScore || 0);
                const histTestNum = Number(h?.testNumber || h?.testNum || 0);
                const matchesTest = !node.testNum || histTestNum === Number(node.testNum);
                return matchesTest && sc >= reqScore;
            });
            return { current: passedMock ? 1 : 0, target: 1, totalPool: 1, unit: 'đề', met: passedMock, label: passedMock ? `Đạt ≥ ${reqScore} ✓` : `Mock ≥ ${reqScore}đ` };
        }
        const minReq = this.getStageMinPassPct(stage?.stageId || node?.stageId || 1);
        const bestAcc = Number(this.getNodeScoresMap()[node?.id] || 0);
        return { current: bestAcc, target: minReq, totalPool: 100, unit: '%', met: bestAcc >= minReq, label: bestAcc > 0 ? `Cao nhất ${bestAcc}%` : `Chuẩn ≥ ${minReq}%` };
    },

    _collectEarnedToeicCreditIds(baseCompleted = []) {
        const baseSet = new Set(Array.isArray(baseCompleted) ? baseCompleted : []);
        const earned = [];
        this.roadmapStages.forEach(st => {
            const stEarnedNonSrs = [];
            let srsNode = null;
            (st.nodes || []).forEach(node => {
                if (node.creditType === 'srs-clear') {
                    srsNode = node;
                } else if (node.creditType && this.getToeicNodeProgress(node, st).met) {
                    stEarnedNonSrs.push(node.id);
                    earned.push(node.id);
                }
            });
            if (srsNode) {
                const hasOtherDoneInStage = stEarnedNonSrs.length > 0 || (st.nodes || []).some(n => n.id !== srsNode.id && baseSet.has(n.id));
                if (hasOtherDoneInStage && this.getToeicNodeProgress(srsNode, st).met) {
                    earned.push(srsNode.id);
                }
            }
        });
        return earned;
    },

    syncToeicCredits() {
        const user = this.getActiveUser();
        const isGuest = this._isGuestUser(user);
        const earned = this._collectEarnedToeicCreditIds();
        if (!earned.length) return [];
        let changed = false;
        const list = new Set(Array.isArray(user?.completedNodes) ? user.completedNodes : []);
        if (isGuest) {
            try {
                const saved = JSON.parse(localStorage.getItem('cung_dang_completed_nodes_guest') || '[]');
                if (Array.isArray(saved)) saved.forEach(id => list.add(id));
            } catch (e) {}
        }
        earned.forEach(id => {
            if (!list.has(id)) {
                list.add(id);
                changed = true;
            }
        });
        const merged = Array.from(list);
        if (changed) {
            if (isGuest) {
                try { localStorage.setItem('cung_dang_completed_nodes_guest', JSON.stringify(merged)); } catch (e) {}
            } else if (user) {
                user.completedNodes = merged;
            }
        }
        if (this.getActiveTrack() === 'toeic') {
            this.renderRoadmapView();
        }
        return merged;
    },

    findCefrStep(stepId) {
        for (const st of this.cefrStages) {
            const step = st.steps.find(x => x.id === stepId);
            if (step) return { step, stage: st };
        }
        return null;
    },

    markCefrStepDone(stepId) {
        const list = new Set(this.getCefrCompletedSteps());
        list.add(stepId);
        try { localStorage.setItem(this._scopedKey('cefr_completed_steps_v1'), JSON.stringify(Array.from(list))); } catch (e) {}
        this.renderRoadmapView();
        if (typeof window.updateDashboardStudioHero === 'function') window.updateDashboardStudioHero();
    },

    toggleCefrStep(stepId) {
        const synced = this.syncCefrCredits();
        if (synced.includes(stepId)) return true;
        const found = this.findCefrStep(stepId);
        const prog = found ? this.getCefrStepProgress(found.step, found.stage) : null;
        if (typeof showToast === 'function') {
            showToast(`🔒 Không cho tích tay! Bước này hiện đạt ${prog ? prog.label : '0%'} — bấm "Thực hành ➔" để tích lũy thật.`);
        }
        return false;
    },

    getCefrStepStates() {
        const { unlockedMaxStage, doneSteps } = this.calculateCefrUnlockState();
        const states = {};
        let foundCurrent = false;
        for (const st of this.cefrStages) {
            const stageOpen = st.stageNum <= unlockedMaxStage;
            for (const step of st.steps) {
                const prog = this.getCefrStepProgress(step, st);
                const isExplicitDone = doneSteps.includes(step.id);
                const isDone = isExplicitDone || (stageOpen && !foundCurrent && prog.met);
                if (isDone) {
                    states[step.id] = { status: 'completed', prog };
                } else if (stageOpen && !foundCurrent) {
                    states[step.id] = { status: 'current', prog };
                    foundCurrent = true;
                } else {
                    states[step.id] = { status: 'available', prog };
                }
            }
        }
        return states;
    },

    startCefrStep(stepId) {
        const stepStatus = this.getCefrStepStates()[stepId]?.status;
        if (stepStatus === 'locked') {
            if (typeof showToast === 'function') showToast('🔒 Hoàn thành bài trước để mở khóa bài này theo đúng lộ trình.');
            return;
        }
        for (const st of this.cefrStages) {
            const step = st.steps.find(x => x.id === stepId);
            if (!step) continue;
            if (step.action === 'vocab') {
                const decks = step.decks || ['A1 · Family, Friends & People'];
                const nextDeck = this._pickNextVocabDeck(decks, !!step.recall);
                this.openVocabDeck(nextDeck, {
                    tab: step.recall ? 'quiz' : 'word',
                    queue: { id: step.id, decks, recall: !!step.recall, title: step.title }
                });
                return;
            }
            if (step.action === 'grammar-group') {
                this.openGrammarSlug((step.topics && step.topics[0]?.slug) || 'present-tenses', !!step.speedDrill);
                return;
            }
            if (step.action === 'audio-and-dict') {
                if (typeof window.openEllloModal === 'function') window.openEllloModal(step.level);
                return;
            }
            if (step.action === 'listening-part') {
                if (window.ToeicListeningWorkstation && typeof window.ToeicListeningWorkstation.open === 'function') {
                    window.ToeicListeningWorkstation.open({
                        type: `listening_part${step.partNum || 4}`,
                        part: step.partNum || 4,
                        mode: st.stageNum >= 4 ? 'exam' : 'practice',
                        count: Number(step.count) || 6,
                        roadmapNodeId: step.id,
                        stageId: st.stageNum,
                        strategyTip: `Chặng ${st.level}: ${step.desc} (Đạt ≥ ${this.getStageMinPassPct(st.stageNum)}%)`
                    });
                }
                return;
            }
            if (step.action === 'dictation-and-talk') {
                this.openDictationLevel(step.level);
                return;
            }
            if (step.action === 'writing' || step.action === 'speaking') {
                if (window.SpeakingWritingWorkstation && typeof window.SpeakingWritingWorkstation.open === 'function') {
                    window.SpeakingWritingWorkstation.open({ mode: step.action, level: step.level });
                } else if (window.DocumentToolkit && typeof window.DocumentToolkit.ensureSpeakingWriting === 'function') {
                    window.DocumentToolkit.ensureSpeakingWriting().then(ws => {
                        if (ws && typeof ws.open === 'function') {
                            ws.open({ mode: step.action, level: step.level });
                        } else if (typeof window.switchTab === 'function') {
                            window.switchTab('noi-viet');
                        }
                    }).catch(() => {});
                } else if (typeof window.switchTab === 'function') {
                    window.switchTab('noi-viet');
                }
                return;
            }
            if (step.action === 'srs-clear') {
                const doneSteps = this.getCefrCompletedSteps();
                const doneNonGate = (st?.steps || []).filter(s =>
                    s.action !== 'srs-clear' && s.action !== 'capstone' &&
                    (doneSteps.includes(s.id) || this.getCefrStepProgress(s, st).met)
                ).length;
                const debt = this.getMultiSkillSrsDebt(st);
                if (debt.listenDebt > 0 && window.ToeicListeningSRS && typeof window.ToeicListeningSRS.openReviewModal === 'function') {
                    window.ToeicListeningSRS.openReviewModal();
                } else if (debt.grammarDebt > 0 && debt.firstGrammarSlug) {
                    if (typeof showToast === 'function') showToast(`📘 Mở Ngữ pháp để ôn lại ${debt.grammarDebt} câu sai tồn đọng!`);
                    this.openGrammarSlug(debt.firstGrammarSlug, true);
                } else if (debt.vocabDebt > 0 && debt.firstVocabDeck) {
                    if (typeof showToast === 'function') showToast(`🗂️ Mở Từ vựng (${debt.firstVocabDeck}) để ôn ${debt.vocabDebt} thẻ SRS đến hạn!`);
                    this.openVocabDeck(debt.firstVocabDeck, { tab: 'srs' });
                } else if (doneNonGate < 3) {
                    if (typeof showToast === 'function') showToast(`📚 Hãy hoàn thành ít nhất 3 bài học ở ${st.level} (${doneNonGate}/3) trước khi chốt 0 nợ SRS.`);
                } else {
                    if (typeof showToast === 'function') showToast(`✓ Sạch nợ SRS đa kỹ năng ở ${st.level} (Nghe · Ngữ pháp · Từ vựng)!`);
                    this.syncCefrCredits();
                }
                return;
            }
            if ((step.action === 'reading' || (step.action === 'capstone' && step.readCfg)) && step.readCfg) {
                if (window.ToeicReadingWorkstation && typeof window.ToeicReadingWorkstation.open === 'function') {
                    window.ToeicReadingWorkstation.open({
                        ...step.readCfg,
                        strategyTip: `Chặng ${st.level}: ${step.desc}`
                    });
                } else if (typeof window.switchTab === 'function') {
                    window.switchTab('doc');
                }
                return;
            }
            if (step.action === 'capstone') {
                this.startMiniCheck(st.stageNum, 'cefr');
                return;
            }
        }
    },

    getPillarLiveStorageKey() {
        const uid = this.getActiveUser()?.id || 'guest';
        return `toeic_pillar_live_stats_v1_${uid}`;
    },

    recordPillarResult(pillarId, isCorrect) {
        if (!pillarId) return;
        const key = this.getPillarLiveStorageKey();
        let data = {};
        try { data = JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch (e) { data = {}; }
        const cur = data[pillarId] || { correct: 0, total: 0 };
        cur.total = (Number(cur.total) || 0) + 1;
        cur.correct = (Number(cur.correct) || 0) + (isCorrect ? 1 : 0);
        cur.updatedAt = Date.now();
        data[pillarId] = cur;
        try { localStorage.setItem(key, JSON.stringify(data)); } catch (e) {}
    },

    mapPartToPillarId(partNum, topic) {
        const p = Number(partNum);
        if (p === 1 || p === 2) return 'gap-part12-listening';
        if (p === 3 || p === 4) return 'gap-part34-paraphrase';
        if (p === 5) return (topic && /vocab|colloc/i.test(topic)) ? 'gap-part5-vocab' : 'gap-part5-grammar';
        if (p === 6) return 'gap-part6-insertion';
        if (p === 7) return 'gap-part7-multi';
        return null;
    },

    getPassedStageChecks() {
        try {
            const uid = this.getActiveUser()?.id || 'guest';
            const maxS = Math.max(6, this.roadmapStages?.length || 10);
            const raw = JSON.parse(localStorage.getItem(`roadmap_passed_checks_${uid}`) || '[]');
            return Array.isArray(raw) ? raw.map(Number).filter(n => n >= 1 && n <= maxS) : [];
        } catch (e) { return []; }
    },

    passStageCheck(stageId, track = 'toeic') {
        const uid = this.getActiveUser()?.id || 'guest';
        const isCefr = track === 'cefr';
        const isThpt = track === 'thpt';
        const key = isCefr ? `roadmap_cefr_checks_${uid}` : isThpt ? `roadmap_thpt_checks_${uid}` : `roadmap_passed_checks_${uid}`;
        const cur = new Set(isCefr ? this.getPassedCefrChecks() : isThpt ? this.getPassedThptChecks() : this.getPassedStageChecks());
        cur.add(Number(stageId));
        try { localStorage.setItem(key, JSON.stringify(Array.from(cur))); } catch (e) {}
        if (isThpt) this._triggerThptCloudSync('THPT_STAGE_PASS');
        this.renderRoadmapView();
        const maxS = isCefr ? (this.cefrStages?.length || 6) : isThpt ? (this.thptStages?.length || 10) : (this.roadmapStages?.length || 10);
        const nextLabel = isCefr
            ? (this.cefrStages.find(s => s.stageNum === Math.min(maxS, Number(stageId) + 1))?.level || 'tiếp theo')
            : isThpt
                ? `THPT Chặng ${Math.min(maxS, Number(stageId) + 1)}`
                : `Chặng ${Math.min(maxS, Number(stageId) + 1)}`;
        if (typeof showToast === 'function') showToast(`🎉 Đạt chuẩn kiểm tra! Đã mở khóa ${nextLabel}.`);
    },

    getCefrCapstoneScores() {
        const uid = this.getActiveUser()?.id || 'guest';
        try {
            const raw = JSON.parse(localStorage.getItem(`cefr_capstone_scores_${uid}`) || '{}');
            return raw && typeof raw === 'object' ? raw : {};
        } catch (e) {
            return {};
        }
    },

    saveCefrCapstoneScore(stageNum, acc) {
        const uid = this.getActiveUser()?.id || 'guest';
        const score = Number(acc);
        if (Number.isNaN(score)) return;
        const map = this.getCefrCapstoneScores();
        const key = String(Number(stageNum));
        const prev = map[key] && typeof map[key] === 'object' ? map[key] : {};
        map[key] = {
            bestAcc: Math.max(Number(prev.bestAcc) || 0, score),
            lastAcc: score,
            ts: Date.now()
        };
        try {
            localStorage.setItem(`cefr_capstone_scores_${uid}`, JSON.stringify(map));
        } catch (e) {}
    },

    buildCefrPromotionSummary(stageNum, capstoneScore = null) {
        const st = (this.cefrStages || []).find(s => s.stageNum === Number(stageNum));
        if (!st) return null;
        const nextStage = (this.cefrStages || []).find(s => s.stageNum === Number(stageNum) + 1) || null;
        const deckSet = new Set();
        (st.steps || []).forEach(s => {
            if (s.action === 'vocab' && Array.isArray(s.decks)) {
                s.decks.forEach(d => { if (d) deckSet.add(d); });
            }
        });
        const vocabEval = this._evalVocabProgress(Array.from(deckSet), true);
        const fourSkills = this.getCefrFourSkillStats(st);

        let wDone = {};
        let sDone = {};
        let swwHist = {};
        try { wDone = JSON.parse(localStorage.getItem(this._scopedKey('cefr_writing_done_v1')) || '{}') || {}; } catch (e) {}
        try { sDone = JSON.parse(localStorage.getItem(this._scopedKey('cefr_speaking_done_v1')) || '{}') || {}; } catch (e) {}
        try { swwHist = JSON.parse(localStorage.getItem(this._scopedKey('cefr_sww_history_v1')) || '{}') || {}; } catch (e) {}

        const lvLower = st.level.toLowerCase();
        const wrPrefix = `wr_${lvLower}_`;
        const spPrefix = `sp_${lvLower}_`;
        const writingDoneCount = Array.isArray(wDone[st.level]) ? wDone[st.level].length : 0;
        const speakingDoneCount = Array.isArray(sDone[st.level]) ? sDone[st.level].length : 0;

        const maxByPrefix = (obj, prefix) => {
            if (!obj || typeof obj !== 'object') return null;
            let max = null;
            for (const [k, v] of Object.entries(obj)) {
                if (k.startsWith(prefix) && typeof Number(v) === 'number' && !Number.isNaN(Number(v))) {
                    max = max === null ? Number(v) : Math.max(max, Number(v));
                }
            }
            return max;
        };

        const writingBestScore = maxByPrefix(swwHist.bestWriting, wrPrefix);
        const speakingBestScore = maxByPrefix(swwHist.bestSpeaking, spPrefix);
        const debt = this.getMultiSkillSrsDebt(st);
        const storedBest = this.getCefrCapstoneScores()[String(st.stageNum)]?.bestAcc ?? null;
        const capstoneBest = capstoneScore !== null && capstoneScore !== undefined ? Number(capstoneScore) : storedBest;

        return {
            stageNum: st.stageNum,
            level: st.level,
            title: st.title,
            nextLevel: nextStage ? nextStage.level : null,
            vocabRecallDone: vocabEval.current,
            vocabTotal: vocabEval.totalPool,
            fourSkills,
            writingDoneCount,
            writingBestScore,
            speakingDoneCount,
            speakingBestScore,
            srsDebt: debt.totalDebt,
            capstoneBest,
            passed: this.getPassedCefrChecks().includes(st.stageNum),
            minPassPct: this.getStageMinPassPct(st.stageNum)
        };
    },

    closeCefrPromotionReport() {
        const existing = document.getElementById('cefrPromotionModal');
        if (existing) existing.remove();
        if (this._promoEscHandler && typeof document.removeEventListener === 'function') {
            document.removeEventListener('keydown', this._promoEscHandler);
            this._promoEscHandler = null;
        }
    },

    openCefrPromotionReport(stageNum, capstoneScore = null) {
        const s = this.buildCefrPromotionSummary(stageNum, capstoneScore);
        if (!s || typeof document === 'undefined' || !document.body) return s;
        this.closeCefrPromotionReport();

        const esc = str => String(str ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
        const modal = document.createElement('div');
        modal.id = 'cefrPromotionModal';
        modal.className = 'cefr-promo-overlay';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-labelledby', 'cefrPromoTitle');

        const headingBadge = s.passed
            ? `🎉 Thăng hạng ${s.level}${s.nextLevel ? ` → ${s.nextLevel}` : ' Hoàn tất'}`
            : `Báo cáo năng lực Chương ${s.level}`;
        const capPill = s.capstoneBest !== null
            ? `Capstone: ${s.capstoneBest}%`
            : `Chuẩn qua môn: ≥ ${s.minPassPct}%`;

        modal.innerHTML = `
            <div class="cefr-promo-dialog">
                <div class="cefr-promo-head">
                    <div>
                        <span class="cefr-promo-badge ${s.passed ? 'is-passed' : ''}">${esc(headingBadge)}</span>
                        <h3 id="cefrPromoTitle" class="cefr-promo-title">${esc(s.title)}</h3>
                    </div>
                    <div class="cefr-promo-head-right">
                        <span class="cefr-promo-cap ${s.capstoneBest !== null && s.capstoneBest >= s.minPassPct ? 'is-passed' : ''}">${esc(capPill)}</span>
                        <button type="button" class="cefr-promo-close" aria-label="Đóng báo cáo" onclick="PersonalizedRoadmapEngine.closeCefrPromotionReport()">✕</button>
                    </div>
                </div>
                <div class="cefr-promo-grid">
                    <div class="cefr-promo-stat">
                        <div class="cefr-promo-stat-lbl">Từ vựng Recall ≥ 80%</div>
                        <div class="cefr-promo-stat-val">${s.vocabRecallDone}/${s.vocabTotal} từ</div>
                    </div>
                    <div class="cefr-promo-stat">
                        <div class="cefr-promo-stat-lbl">Nghe (${s.fourSkills.listen.pct}%)</div>
                        <div class="cefr-promo-stat-val">${s.fourSkills.listen.done}/${s.fourSkills.listen.total} bài</div>
                    </div>
                    <div class="cefr-promo-stat">
                        <div class="cefr-promo-stat-lbl">Đọc &amp; Nền (${s.fourSkills.read.pct}%)</div>
                        <div class="cefr-promo-stat-val">${s.fourSkills.read.done}/${s.fourSkills.read.total} bài</div>
                    </div>
                    <div class="cefr-promo-stat">
                        <div class="cefr-promo-stat-lbl">Viết Rubric</div>
                        <div class="cefr-promo-stat-val">${s.writingDoneCount}/6 bài đạt${s.writingBestScore !== null ? ` · Cao nhất ${s.writingBestScore}/100` : ''}</div>
                    </div>
                    <div class="cefr-promo-stat">
                        <div class="cefr-promo-stat-lbl">Nói Micro &amp; Phản xạ</div>
                        <div class="cefr-promo-stat-val">${s.speakingDoneCount}/6 bài đạt${s.speakingBestScore !== null ? ` · Cao nhất ${s.speakingBestScore}/100` : ''}</div>
                    </div>
                </div>
                <div class="cefr-promo-srs ${s.srsDebt === 0 ? 'is-clean' : 'is-debt'}">
                    ${s.srsDebt === 0 ? '✓ 0 mục nợ SRS đa kỹ năng (Nghe · Ngữ pháp · Từ vựng)' : `⚠️ Còn ${s.srsDebt} mục nợ SRS đa kỹ năng cần ôn sạch`}
                </div>
                <div class="cefr-promo-foot">
                    <button type="button" class="rm-btn rm-btn--ghost" onclick="PersonalizedRoadmapEngine.closeCefrPromotionReport()">Đóng</button>
                    ${s.passed && s.nextLevel ? `
                        <button type="button" class="rm-btn rm-btn--primary" onclick="PersonalizedRoadmapEngine.closeCefrPromotionReport(); document.getElementById('cefr-stage-${esc(s.nextLevel)}')?.scrollIntoView({behavior:'smooth',block:'start'})">
                            Chuyển sang Chương ${esc(s.nextLevel)} →
                        </button>
                    ` : ''}
                </div>
            </div>
        `;
        modal.addEventListener('click', (ev) => {
            if (ev.target === modal) this.closeCefrPromotionReport();
        });
        document.body.appendChild(modal);
        if (typeof document.addEventListener === 'function') {
            this._promoEscHandler = (ev) => {
                if (ev.key === 'Escape') this.closeCefrPromotionReport();
            };
            document.addEventListener('keydown', this._promoEscHandler);
        }
        return s;
    },

    getToeicV2Stages_1_5() {
        return this.roadmapStages.slice(0, 5);
    },

    _expandLegacyNodes(ids) {
        const legacyMap = {
            s1_n1: 't1_l4', s1_n2: 't1_l5', s1_n3: 't2_l4', s1_n4: 't2_l5', s1_n5: 't1_r1', s1_n6: 't1_r3', s1_n7: 't1_r4',
            s2_n1: 't2_l1', s2_n2: 't2_l2', s2_n3: 't3_l5', s2_n4: 't2_l6', s2_n5: 't2_r1', s2_n6: 't2_r3', s2_n7: 't2_r4',
            s3_n1: 't3_l1', s3_n2: 't4_l1', s3_n3: 't3_l3', s3_n4: 't3_l4', s3_n5: 't3_r1', s3_n6: 't4_r1', s3_n7: 't5_r3',
            s4_n1: 't4_l3', s4_n2: 't5_l1', s4_n3: 't6_l3', s4_n4: 't4_l4', s4_n5: 't6_r1', s4_n6: 't5_r2', s4_n7: 't7_r3',
            s5_n1: 't7_l1', s5_n2: 't7_l2', s5_n3: 't7_l3', s5_n4: 't7_l4', s5_n5: 't8_r1', s5_n6: 't8_r2', s5_n7: 't8_r3',
            s6_n1: 't9_l1', s6_n2: 't9_l2', s6_n3: 't9_l3', s6_n4: 't9_l4', s6_n5: 't9_r1', s6_n6: 't10_r2', s6_n7: 't10_r4'
        };
        const out = new Set(Array.isArray(ids) ? ids : []);
        Array.from(out).forEach(id => { if (legacyMap[id]) out.add(legacyMap[id]); });
        return Array.from(out);
    },

    // Chẩn đoán kết hợp: Điểm test đầu vào + Kết quả luyện thực tế trên Web (live)
    calculateGapStats() {
        const user = this.getActiveUser();
        const diagScores = user?.diagnosticResults?.pillarScores || null;
        let liveScores = {};
        try { liveScores = JSON.parse(localStorage.getItem(this.getPillarLiveStorageKey()) || '{}') || {}; } catch (e) {}

        // Gộp thêm lịch sử nghe thực tế từ ListeningDashboard nếu chưa có live riêng cho Listening
        if (window.ListeningDashboard && typeof window.ListeningDashboard.getStats === 'function') {
            try {
                const ls = window.ListeningDashboard.getStats();
                if (ls && ls.byPart) {
                    const p12Total = (ls.byPart[1]?.total || 0) + (ls.byPart[2]?.total || 0);
                    const p12Ok = (ls.byPart[1]?.correct || 0) + (ls.byPart[2]?.correct || 0);
                    if (p12Total > 0 && !liveScores['gap-part12-listening']) {
                        liveScores['gap-part12-listening'] = { correct: p12Ok, total: p12Total };
                    }
                    const p34Total = (ls.byPart[3]?.total || 0) + (ls.byPart[4]?.total || 0);
                    const p34Ok = (ls.byPart[3]?.correct || 0) + (ls.byPart[4]?.correct || 0);
                    if (p34Total > 0 && !liveScores['gap-part34-paraphrase']) {
                        liveScores['gap-part34-paraphrase'] = { correct: p34Ok, total: p34Total };
                    }
                }
            } catch (e) {}
        }

        return this.pillars.map(p => {
            const hasDiag = !!diagScores && Object.prototype.hasOwnProperty.call(diagScores, p.id);
            const rawDiag = hasDiag ? Number(diagScores[p.id]) : NaN;
            const validDiag = Number.isFinite(rawDiag) && rawDiag >= 0 && rawDiag <= 100;

            const live = liveScores[p.id];
            const validLive = live && live.total > 0;
            const livePct = validLive ? Math.round((live.correct / live.total) * 100) : NaN;

            let finalScore = null;
            if (validLive && validDiag) {
                finalScore = live.total >= 5 ? livePct : Math.round(rawDiag * 0.4 + livePct * 0.6);
            } else if (validLive) {
                finalScore = livePct;
            } else if (validDiag) {
                finalScore = Math.round(rawDiag);
            }

            const tested = finalScore !== null && Number.isFinite(finalScore);
            return {
                ...p,
                score: tested ? finalScore : null,
                liveTotal: validLive ? live.total : 0,
                tested,
                statusText: !tested ? 'Chưa có dữ liệu' : finalScore < 60 ? '⚠️ Yếu (Cần vá gấp)' : finalScore < 80 ? '⚡ Tạm ổn' : '✅ Vững vàng'
            };
        });
    },

    // Phát âm thanh giọng người thật (từ điển nội bộ / Free Dictionary) - 0% giọng AI
    playAudio(text) {
        if (window.AudioService && typeof window.AudioService.playWord === 'function') {
            window.AudioService.playWord(text, 'US', { rate: 0.95 });
        } else if (window.UniversalAudioEngine) {
            window.UniversalAudioEngine.speak(text, { rate: 0.95 });
        }
    },

    selectedNodeId: null,

    // =========================================================================
    // HỆ THỐNG 10 CHẶNG LỘ TRÌNH DỌC (VERTICAL ROADMAP) & 254 BÀI HỌC (0 -> 990 TOEIC)
    // Phân tầng từ 0 -> 990 điểm · Mỗi chặng chia 4 Học phần liên hoàn
    // =========================================================================
    roadmapStages: buildToeicV2Stages(),

    // Mở Workstation Test Chẩn Đoán Đầu Vào (Đủ 7 Part chuẩn ETS 2026)
    startDiagnosticTest() {
        const currentUser = this.getActiveUser();
        if (currentUser && currentUser.diagnosticResults && typeof window.confirm === 'function') {
            const confirmed = window.confirm('⚠️ Bạn đã có kết quả bài test chẩn đoán trước đó. Làm lại test sẽ cập nhật lại toàn bộ lộ trình và điểm số mới. Bạn có chắc chắn muốn thi lại không?');
            if (!confirmed) return;
        }
        const oldModal = document.getElementById('diagnosticTestModal');
        if (oldModal) oldModal.remove();
        let user = this.getActiveUser();
        if (!user) {
            user = {
                id: 'acc-guest-' + Date.now(),
                name: 'Học viên',
                email: '',
                targetScore: '650',
                examDate: '',
                isGuest: true
            };
            window.currentUserAccount = user;
            if (typeof currentUserAccount !== 'undefined') currentUserAccount = user;
            try {
                localStorage.setItem('cung_dang_session_user', JSON.stringify(user));
            } catch(e) {}
            if (typeof applyCurrentAccountToUI === 'function') {
                applyCurrentAccountToUI();
            }
        }

        if (window.ToeicDiagnosticWorkstation && typeof window.ToeicDiagnosticWorkstation.open === 'function') {
            window.ToeicDiagnosticWorkstation.open();
        } else {
            console.error('ToeicDiagnosticWorkstation not loaded. Retrying...');
            setTimeout(() => {
                if (window.ToeicDiagnosticWorkstation) window.ToeicDiagnosticWorkstation.open();
            }, 300);
        }
    },

    // =========================================================================
    // TÍNH TOÁN TRẠNG THÁI MỞ KHÓA & NHẢY CÓC THÔNG MINH (ADAPTIVE UNLOCKING)
    // =========================================================================
    calculateNodeStates() {
        const user = this.getActiveUser();
        const diag = user?.diagnosticResults;
        const rawEstimatedScore = diag?.estimatedScore;
        const parsedEstimatedScore = rawEstimatedScore === undefined || rawEstimatedScore === null || rawEstimatedScore === '' ? NaN : Number(rawEstimatedScore);
        const estScore = Number.isFinite(parsedEstimatedScore) && parsedEstimatedScore >= 0 && parsedEstimatedScore <= 990 ? parsedEstimatedScore : 0;
        const pillarScores = diag?.pillarScores && typeof diag.pillarScores === 'object' ? diag.pillarScores : {};

        // Unknown/missing pillar scores are not treated as 0. Only measured values can define the weakest skill.
        const validPillars = this.pillars.map(p => {
            const hasValue = Object.prototype.hasOwnProperty.call(pillarScores, p.id);
            const score = hasValue ? Number(pillarScores[p.id]) : NaN;
            return { id: p.id, score, valid: hasValue && Number.isFinite(score) && score >= 0 && score <= 100 };
        }).filter(p => p.valid);
        const weakestPillar = validPillars.length
            ? validPillars.reduce((weakest, item) => item.score < weakest.score ? item : weakest)
            : null;
        const weakestPillarId = weakestPillar ? weakestPillar.id : null;
        let baselineStageId = 1;
        if (diag) {
            for (const st of this.roadmapStages) {
                if (estScore >= (Number(st.bandMin) || 0)) baselineStageId = st.stageId;
            }
        }

        const nodeStates = {};
        let currentActiveNodeId = null;

        // Lấy danh sách các node người dùng đã thực sự hoàn thành trong quá trình học
        let completedNodes = Array.isArray(user?.completedNodes) ? user.completedNodes : [];
        const isGuestProgress = this._isGuestUser(user);
        if (isGuestProgress) {
            try {
                const guestSaved = localStorage.getItem('cung_dang_completed_nodes_guest');
                const legacySaved = localStorage.getItem('cung_dang_completed_nodes');
                const storedCompleted = JSON.parse(guestSaved || legacySaved || '[]');
                if (Array.isArray(storedCompleted)) completedNodes = Array.from(new Set([...completedNodes, ...storedCompleted]));
            } catch (e) {}
        }
        const earnedCredits = this._collectEarnedToeicCreditIds(completedNodes);
        if (earnedCredits.length) {
            completedNodes = Array.from(new Set([...completedNodes, ...earnedCredits]));
        }
        completedNodes = this._expandLegacyNodes(completedNodes);

        const maxStageId = this.roadmapStages.reduce((m, s) => Math.max(m, s.stageId), 1);
        const passedChecks = this.getPassedStageChecks();
        let currentStageId = baselineStageId;
        while (currentStageId < maxStageId) {
            const stObj = this.roadmapStages.find(s => s.stageId === currentStageId);
            const allNodesDone = !!stObj && stObj.nodes.every(n => completedNodes.includes(n.id));
            if (allNodesDone || passedChecks.includes(currentStageId)) {
                currentStageId++;
            } else {
                break;
            }
        }
        const unlockedMaxStage = maxStageId;

        // Map từ weakestPillarId sang PartNum
        let weakestPartNum = null;
        if (weakestPillarId === 'gap-part12-listening') weakestPartNum = 1;
        else if (weakestPillarId === 'gap-part34-paraphrase') weakestPartNum = 3;
        else if (weakestPillarId && weakestPillarId.includes('part5')) weakestPartNum = 5;
        else if (weakestPillarId && weakestPillarId.includes('part6')) weakestPartNum = 6;
        else if (weakestPillarId && weakestPillarId.includes('part7')) weakestPartNum = 7;

        let foundCurrentStage = false;
        let foundCurrent = false;

        this.roadmapStages.forEach(stage => {
            if (stage.stageId < baselineStageId) {
                stage.nodes.forEach(node => {
                    nodeStates[node.id] = { status: 'exempted', progressPct: 0, note: 'Được miễn (Khảo sát đầu vào)' };
                });
            } else if (stage.stageId <= unlockedMaxStage) {
                let stageAllDone = true;
                stage.nodes.forEach((node, idx) => {
                    const isTrulyCompleted = completedNodes.includes(node.id);
                    const isWeakest = (weakestPartNum !== null && node.partNum === weakestPartNum);

                    if (isTrulyCompleted) {
                        nodeStates[node.id] = { status: 'completed', progressPct: 100, note: 'Đã hoàn thành', isWeakest: false };
                    } else {
                        stageAllDone = false;
                        if (!foundCurrentStage) {
                            currentStageId = stage.stageId;
                            foundCurrentStage = true;
                        }
                        if (!foundCurrent) {
                            currentActiveNodeId = node.id;
                            nodeStates[node.id] = {
                                status: 'current',
                                progressPct: 0,
                                note: isWeakest ? 'Trọng tâm cần bù đắp' : (idx === 0 ? 'Bắt đầu chặng' : 'Bài học tiếp theo'),
                                isWeakest: isWeakest
                            };
                            foundCurrent = true;
                        } else {
                            nodeStates[node.id] = {
                                status: 'available',
                                progressPct: 0,
                                note: isWeakest ? 'Trọng tâm cần bù đắp' : 'Mở tự do · Bấm để học ngay',
                                isWeakest: isWeakest
                            };
                        }
                    }
                });
                if (!stageAllDone && !foundCurrentStage) {
                    currentStageId = stage.stageId;
                    foundCurrentStage = true;
                }
            } else {
                stage.nodes.forEach(node => {
                    nodeStates[node.id] = { status: 'available', progressPct: 0, note: 'Mở tự do · Bấm để học ngay' };
                });
            }
        });

        if (!this.selectedNodeId || !nodeStates[this.selectedNodeId] ||
            nodeStates[this.selectedNodeId].status === 'locked' || nodeStates[this.selectedNodeId].status === 'exempted') {
            const currentStage = this.roadmapStages.find(stage => stage.stageId === currentStageId);
            const lastCompleted = currentStage && [...currentStage.nodes].reverse().find(node => nodeStates[node.id]?.status === 'completed');
            this.selectedNodeId = currentActiveNodeId || lastCompleted?.id || currentStage?.nodes[0]?.id || null;
        }

        return { currentStageId, unlockedMaxStage, baselineStageId, passedChecks, currentActiveNodeId, nodeStates, weakestPillarId };
    },

    findNode(nodeId) {
        for (const stage of this.roadmapStages) {
            const found = stage.nodes.find(n => n.id === nodeId);
            if (found) return { ...found, stage };
        }
        return null;
    },

    selectNode(nodeId) {
        this.selectedNodeId = nodeId;
        document.querySelectorAll('.rm-lesson-row[data-node-id]').forEach(el => {
            el.classList.toggle('is-current', el.getAttribute('data-node-id') === nodeId);
        });
        const target = document.querySelector(`.rm-lesson-row[data-node-id="${nodeId}"]`);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    },

    closeFloatingCard() {
        this.isFloatingCardVisible = false;
    },

    getStageMinPassPct(stageId) {
        const s = Number(stageId) || 1;
        const total = this.roadmapStages?.length || 6;
        if (total >= 8) {
            return s <= 3 ? 70 : s <= 7 ? 75 : 80;
        }
        return s <= 2 ? 70 : s <= 4 ? 75 : 80;
    },

    getNodeScoresMap() {
        try {
            const user = this.getActiveUser();
            const isGuest = this._isGuestUser(user);
            const uid = isGuest ? (user?.id || 'guest') : user.id;
            const raw = localStorage.getItem('roadmap_node_scores_' + uid)
                || (isGuest ? localStorage.getItem('roadmap_node_scores_guest') : null);
            return JSON.parse(raw || '{}') || {};
        } catch (e) { return {}; }
    },

    saveNodeScore(nodeId, accPct) {
        try {
            const uid = this.getActiveUser()?.id || 'guest';
            const map = this.getNodeScoresMap();
            map[nodeId] = Math.max(Number(map[nodeId] || 0), Number(accPct) || 0);
            localStorage.setItem('roadmap_node_scores_' + uid, JSON.stringify(map));
        } catch (e) {}
    },

    async openToeicSrsModal() {
        if (!window.ToeicListeningSRS && window.DocumentToolkit && typeof window.DocumentToolkit.ensureBundle === 'function') {
            await window.DocumentToolkit.ensureBundle('listening-roadmap').catch(() => {});
        }
        if (window.ToeicListeningSRS && typeof window.ToeicListeningSRS.openReviewModal === 'function') {
            window.ToeicListeningSRS.openReviewModal();
            return true;
        }
        if (typeof showToast === 'function') showToast('⚠️ Không thể mở sổ SRS lúc này, vui lòng thử lại.');
        return false;
    },

    async startLesson(nodeId, triggerBtn = null) {
        const node = this.findNode(nodeId);
        if (!node) return;

        const states = this.calculateNodeStates();
        const st = states.nodeStates[nodeId]?.status;

        if (st === 'locked') {
            if (typeof showToast === 'function') showToast('🔒 Hoàn thành bài trước để mở khóa bài này theo đúng lộ trình.');
            return;
        }

        const minPct = this.getStageMinPassPct(node.stageId);
        const examStartStage = (this.roadmapStages?.length || 6) >= 8 ? 6 : 4;
        const clockStartStage = (this.roadmapStages?.length || 6) >= 8 ? 5 : 3;
        const examFlag = node.stageId >= examStartStage ? 'exam' : 'practice';
        const ct = node.creditType;

        if (ct === 'vocab') {
            const decks = node.decks || ['A1 · Family, Friends & People'];
            const nextDeck = this._pickNextVocabDeck(decks, !!node.recall);
            return this.openVocabDeck(nextDeck, {
                tab: node.recall ? 'quiz' : 'word',
                queue: { id: node.id, decks, recall: !!node.recall, title: node.title },
                triggerBtn: triggerBtn || null
            });
        }
        if (ct === 'grammar') {
            return this.openGrammarSlug(node.topics?.[0]?.slug || node.topic || '', !!node.speedDrill);
        }
        if (ct === 'dictation') {
            const launchYoutubeToeic = () => {
                if (typeof window.switchTab === 'function') window.switchTab('nghe-chinh-ta');
                if (typeof window.switchDictationSubMode === 'function') window.switchDictationSubMode('youtube');
                if (window.YouTubeDictationWorkstation && typeof window.YouTubeDictationWorkstation.openToeicRoadmapVideo === 'function') {
                    window.YouTubeDictationWorkstation.openToeicRoadmapVideo({
                        stageId: node.stageId,
                        nodeId: node.id,
                        testRange: node.testRange,
                        targetCount: node.targetCount,
                        title: node.title
                    });
                    return;
                }
                this.openDictationLevel(node.dictationLevel || 'All');
            };
            if (window.YouTubeDictationWorkstation && typeof window.YouTubeDictationWorkstation.openToeicRoadmapVideo === 'function') {
                launchYoutubeToeic();
            } else if (window.DocumentToolkit && typeof window.DocumentToolkit.ensureYouTubeDictation === 'function') {
                window.DocumentToolkit.ensureYouTubeDictation().then(launchYoutubeToeic).catch(() => this.openDictationLevel(node.dictationLevel || 'All'));
            } else {
                this.openDictationLevel(node.dictationLevel || 'All');
            }
            return;
        }
        if (ct === 'trap') {
            let tMap = {};
            try { tMap = JSON.parse(localStorage.getItem(this._scopedKey('toeic_traps_mastered_v1')) || '{}') || {}; } catch (e) {}
            const nextTrap = Array.isArray(node.trapIds) ? node.trapIds.find(tid => Number(tMap[tid]?.bestPct || 0) < 70) : null;
            this.fixGap(nextTrap || node.trapIds?.[0] || node.trapId || 'trap-p1-being');
            return;
        }
        if (ct === 'srs-clear') {
            const okSrs = await this.openToeicSrsModal();
            if (!okSrs) this.syncToeicCredits();
            return;
        }

        const runWorkstation = async () => {
            if (window.DocumentToolkit && typeof window.DocumentToolkit.ensureBundle === 'function') {
                const needsListenBundle = (ct === 'ets-mock' && !window.Ets2026Database)
                    || (node.practiceType === 'listening' && !window.ToeicListeningWorkstation)
                    || (node.practiceType !== 'listening' && !window.ToeicReadingWorkstation);
                if (needsListenBundle) {
                    await window.DocumentToolkit.ensureBundle('listening-roadmap').catch(() => {});
                }
                if ((ct === 'ets-mock' || node.etsTestNum) && window.Ets2026Database && window.Ets2026Database._isLazyProxy && typeof window.DocumentToolkit.ensureEts2026Data === 'function') {
                    await window.DocumentToolkit.ensureEts2026Data().catch(() => {});
                }
            }
            if (ct === 'ets-mock') {
                if (window.Ets2026Database && typeof window.Ets2026Database.startPractice === 'function') {
                    window.Ets2026Database.startPractice('full_test', node.testNum || 1, {
                        roadmapNodeId: node.id,
                        stageId: node.stageId,
                        testNum: node.testNum || 1,
                        mode: 'exam',
                        durationMinutes: 120
                    });
                } else {
                    this.startToeicFullMock200(node.testNum || 1, {
                        roadmapNodeId: node.id,
                        stageId: node.stageId,
                        minScore: node.minScore || 0
                    });
                }
                return;
            }

            if (node.practiceType === 'listening') {
                if (window.ToeicListeningWorkstation && typeof window.ToeicListeningWorkstation.open === 'function') {
                    const isFullLc = node.partNum === 'full_lc';
                    const targetRate = (this.roadmapStages?.length || 6) >= 8
                        ? (node.stageId >= 10 ? 1.2 : node.stageId === 9 ? 1.15 : 1.0)
                        : 1.0;
                    window.ToeicListeningWorkstation.open({
                        type: node.etsTestNum ? (isFullLc ? 'ets2026_full_lc' : `ets2026_t${node.etsTestNum}_p${node.partNum}`) : `listening_part${node.partNum}`,
                        part: isFullLc ? 'full_lc' : node.partNum,
                        mode: examFlag,
                        playbackRate: targetRate,
                        title: `${node.title} · Chặng ${node.stageId}`,
                        count: node.questionsCount,
                        offset: node.etsOffset || 0,
                        isEts2026: !!node.etsTestNum,
                        testNumber: node.etsTestNum,
                        roadmapNodeId: node.id,
                        stageId: node.stageId,
                        bandMin: node.stage.bandMin,
                        strategyTip: `${node.objective} (Yêu cầu đạt ≥ ${minPct}%${node.stageId >= examStartStage ? ' · Phòng thi 1 lượt nghe' : ''}${targetRate > 1 ? ` · Tốc độ ${targetRate}x` : ''})`
                    });
                } else {
                    switchTab('nghe');
                }
            } else if (node.etsTestNum && window.Ets2026Database && typeof window.Ets2026Database.startPractice === 'function') {
                const paceMins = node.durationMinutes || (node.partNum === 'full_rc' ? 75 : (node.stageId >= 5 ? Math.max(5, Math.ceil((node.questionsCount || 15) * (node.partNum === 5 ? 0.45 : node.partNum === 6 ? 0.55 : 0.95))) : undefined));
                window.Ets2026Database.startPractice(node.partNum, node.etsTestNum, {
                    roadmapNodeId: node.id,
                    stageId: node.stageId,
                    testNum: node.etsTestNum,
                    offset: node.etsOffset || 0,
                    count: node.questionsCount,
                    title: node.title.includes('ETS 2026') ? node.title : `${node.title} · ETS 2026 Test ${node.etsTestNum}`,
                    mode: node.partNum === 'full_rc' ? 'exam' : 'practice',
                    durationMinutes: paceMins
                });
            } else {
                if (window.ToeicReadingWorkstation && typeof window.ToeicReadingWorkstation.open === 'function') {
                    window.ToeicReadingWorkstation.open({
                        part: node.partNum,
                        topic: node.topic || '',
                        title: `${node.title} · Chặng ${node.stageId}`,
                        count: node.questionsCount,
                        testNum: node.etsTestNum || node.stageId,
                        testNumber: node.etsTestNum || node.stageId,
                        timeLimitSec: node.durationMinutes ? node.durationMinutes * 60 : 0,
                        roadmapNodeId: node.id,
                        stageId: node.stageId,
                        bandMin: node.stage.bandMin,
                        strategyTip: `${node.objective} (Đạt ≥ ${minPct}% để qua bài${node.stageId >= clockStartStage ? ' · Có đồng hồ giới hạn giờ' : ''})`
                    });
                } else {
                    switchTab('doc');
                }
            }
        };

        if (triggerBtn) {
            return this._withLoadingBtn(triggerBtn, 'Đang mở bài...', runWorkstation);
        }
        return runWorkstation();
    },

    startMiniCheck(stageId, track = 'toeic') {
        const stNum = Number(stageId) || 1;
        const isCefr = track === 'cefr';
        const isThpt = track === 'thpt';
        const minPct = isThpt ? (this.thptStages?.find(s => s.stageNum === stNum)?.minPassPct || 80) : this.getStageMinPassPct(stNum);

        if (isThpt) {
            this.continueMiniCheckReading({
                track: 'thpt',
                stageId: stNum,
                listenCorrect: 0,
                listenTotal: 0,
                p5Correct: 0,
                p5Total: 0,
                pendingPassageCheck: true,
                minPct
            });
            return true;
        }

        if (isCefr) {
            return this.openCefrCapstoneModal(stNum, minPct);
        }

        const listenPart = stNum <= 2 ? 2 : 3;
        const examStartStage = (this.roadmapStages?.length || 6) >= 8 ? 6 : 4;
        const listenCount = isCefr ? (stNum <= 2 ? 6 : stNum === 3 ? 3 : 4) : (stNum <= 2 ? 4 : 2);
        const cfg = {
            track: isCefr ? 'cefr' : 'toeic',
            stageId: stNum,
            listenCorrect: 0,
            listenTotal: 0,
            p5Correct: 0,
            p5Total: 0,
            pendingPassageCheck: true,
            minPct
        };
        if (window.ToeicListeningWorkstation && typeof window.ToeicListeningWorkstation.open === 'function') {
            window.ToeicListeningWorkstation.open({
                type: `listening_part${listenPart}`,
                part: listenPart,
                mode: stNum >= examStartStage ? 'exam' : 'practice',
                title: isCefr
                    ? `Capstone CEFR ${this.cefrStages[stNum - 1]?.level || ''} · Phần 1/3: Nghe (${listenCount} ${stNum <= 2 ? 'câu' : 'cụm'})`
                    : `Mini-Check (TOEIC Chặng ${stNum}) · Bước 1/3: Nghe ${stNum <= 2 ? 'Part 2' : 'Hội thoại Part 3'}`,
                count: listenCount,
                stageId: stNum,
                strategyTip: isCefr
                    ? `Thi Tốt nghiệp Chương ${this.cefrStages[stNum - 1]?.level} (${stNum <= 2 ? '25' : stNum === 3 ? '30' : stNum === 4 ? '35' : '40'} câu tổng lực): Nghe ➔ Part 5 ➔ Đọc hiểu (≥ ${minPct}%).`
                    : `Đánh giá thực lực 3 chặng: Bước 1/3 Nghe → Bước 2/3 Part 5 → Bước 3/3 Đọc hiểu đoạn văn (Cần tổng ≥ ${minPct}%).`,
                miniCheckConfig: cfg
            });
            return true;
        }
        this.continueMiniCheckReading(cfg);
        return true;
    },

    async continueMiniCheckReading(cfg) {
        const stNum = Number(cfg?.stageId) || 1;
        const isCefr = cfg?.track === 'cefr';
        const isThpt = cfg?.track === 'thpt';
        const topic = stNum <= 2 ? 'word_form' : stNum <= 4 ? 'tenses_voice' : 'prep_conj';
        const p5Count = isThpt ? Math.min(18, 10 + stNum) : isCefr ? (stNum <= 2 ? 12 : stNum === 3 ? 14 : stNum === 4 ? 15 : 16) : 4;
        if (isThpt && window.DocumentToolkit && typeof window.DocumentToolkit.ensureThptWorkstation === 'function') {
            const ws = await window.DocumentToolkit.ensureThptWorkstation();
            if (ws && typeof ws.open === 'function') {
                await ws.open({
                    isThpt: true,
                    thptStageNum: stNum,
                    thptMode: 'micro_drill',
                    thptSubSkill: 'spiral_mix',
                    title: `Vượt Chặng THPT #${stNum} · Phần 1/2: ${p5Count} câu Từ vựng B2–C2 & Ngữ pháp THPT`,
                    count: p5Count,
                    stageId: stNum,
                    miniCheckConfig: { ...cfg, pendingPassageCheck: true },
                    strategyTip: `Bài thi vượt Chặng THPT (0% Nghe): hoàn thành ${p5Count} câu THPT thực chiến rồi chuyển thẳng sang phần Đoạn văn/Đọc hiểu (tổng ≥ ${cfg.minPct || 80}%).`
                });
                return;
            }
        }
        if (window.ToeicReadingWorkstation && typeof window.ToeicReadingWorkstation.open === 'function') {
            if (!document.getElementById('toeicReadingWorkstation') && typeof window.ensureHostPartialLoaded === 'function') {
                await Promise.resolve(window.ensureHostPartialLoaded('lazyWorkstationsHost', '/partials/workstation-reading.html?v=20261202_g27', 'toeicReadingWorkstation')).catch(() => {});
            }
            window.ToeicReadingWorkstation.open({
                part: 5,
                topic,
                title: isCefr
                    ? `Capstone CEFR ${this.cefrStages[stNum - 1]?.level || ''} · Phần 2/3: ${p5Count} câu Ngữ pháp & Từ vựng`
                    : `Mini-Check (TOEIC Chặng ${stNum}) · Bước 2/3: 4 câu Part 5`,
                count: p5Count,
                stageId: stNum,
                miniCheckConfig: { ...cfg, pendingPassageCheck: true },
                strategyTip: `Nghe đã đạt ${cfg.listenCorrect}/${cfg.listenTotal}. Làm tiếp ${p5Count} câu Part 5 rồi sang phần Đọc hiểu (tổng ≥ ${cfg.minPct || this.getStageMinPassPct(stNum)}%).`
            });
        }
    },

    async continueMiniCheckPassage(cfg) {
        const stNum = Number(cfg?.stageId) || 1;
        const isCefr = cfg?.track === 'cefr';
        const isThpt = cfg?.track === 'thpt';
        const part = stNum <= 3 ? 6 : 7;
        const passCount = isThpt ? (stNum >= 8 ? 3 : 2) : isCefr ? (stNum >= 5 ? 3 : 2) : 1;
        const topic = isCefr
            ? (stNum <= 2 ? 'email_letter' : stNum === 3 ? 'cefr_b1' : stNum === 4 ? 'double_passage' : 'cefr_academic')
            : (part === 6 ? 'email_letter' : (stNum >= 5 ? 'triple_passage' : 'double_passage'));
        const realPart = (isCefr && stNum === 3) ? 7 : part;
        if (isThpt && window.DocumentToolkit && typeof window.DocumentToolkit.ensureThptWorkstation === 'function') {
            const ws = await window.DocumentToolkit.ensureThptWorkstation();
            if (ws && typeof ws.open === 'function') {
                await ws.open({
                    isThpt: true,
                    thptStageNum: stNum,
                    thptMode: 'stage_spiral',
                    title: `Vượt Chặng THPT #${stNum} · Phần 2/2: Xoắn Ốc 70/30 Đọc hiểu THPT (${passCount} bài)`,
                    count: passCount,
                    stageId: stNum,
                    miniCheckConfig: { ...cfg, pendingPassageCheck: false },
                    strategyTip: `Phần 1 đã đạt ${cfg.p5Correct || 0}/${cfg.p5Total || 0}. Hoàn thành ${passCount} bài THPT 70/30 để mở khóa Chặng ${Math.min(10, stNum + 1)}.`
                });
                return;
            }
        }
        if (window.ToeicReadingWorkstation && typeof window.ToeicReadingWorkstation.open === 'function') {
            if (!document.getElementById('toeicReadingWorkstation') && typeof window.ensureHostPartialLoaded === 'function') {
                await Promise.resolve(window.ensureHostPartialLoaded('lazyWorkstationsHost', '/partials/workstation-reading.html?v=20261202_g27', 'toeicReadingWorkstation')).catch(() => {});
            }
            window.ToeicReadingWorkstation.open({
                part: realPart,
                topic,
                title: isCefr
                    ? `Capstone CEFR ${this.cefrStages[stNum - 1]?.level || ''} · Phần 3/3: Đọc hiểu (${passCount} bài)`
                    : `Mini-Check (TOEIC Chặng ${stNum}) · Bước 3/3: Đọc hiểu Part ${part}`,
                count: passCount,
                stageId: stNum,
                miniCheckConfig: { ...cfg, pendingPassageCheck: false },
                strategyTip: `Điểm tích lũy: Nghe ${cfg.listenCorrect}/${cfg.listenTotal} + Part 5 ${cfg.p5Correct || 0}/${cfg.p5Total || 0}. Hoàn thành phần Đọc để chốt bậc.`
            });
        }
    },

    finishMiniCheckTotal(cfg, passCorrect, passTotal) {
        const totalOk = (Number(cfg?.listenCorrect) || 0) + (Number(cfg?.p5Correct) || 0) + (Number(passCorrect) || 0);
        const totalQ = (Number(cfg?.listenTotal) || 0) + (Number(cfg?.p5Total) || 0) + (Number(passTotal) || 0);
        const minPct = Number(cfg?.minPct) || this.getStageMinPassPct(cfg?.stageId);
        const acc = totalQ > 0 ? Math.round((totalOk / totalQ) * 100) : 0;
        const passed = totalQ > 0 && acc >= minPct;
        if (passed) {
            if (cfg?.track === 'cefr') {
                this.saveCefrCapstoneScore(cfg.stageId, acc);
            }
            this.passStageCheck(cfg.stageId, cfg.track);
            if (cfg?.track === 'cefr') {
                this.openCefrPromotionReport(cfg.stageId, acc);
            }
        } else if (typeof showToast === 'function') {
            showToast(`⚠️ Mini-Check chưa đạt (${totalOk}/${totalQ} · ${acc}% < chuẩn ${minPct}%). Hãy luyện kỹ hơn ở các bài trong chặng.`);
        }
    },

    _saveActiveFullMock(state) {
        const key = this._scopedKey('toeic_active_full_mock_v1');
        try {
            if (!state) localStorage.removeItem(key);
            else localStorage.setItem(key, JSON.stringify(state));
        } catch (e) {}
    },

    _loadActiveFullMock() {
        try {
            const raw = localStorage.getItem(this._scopedKey('toeic_active_full_mock_v1'));
            if (!raw) return null;
            const parsed = JSON.parse(raw);
            return parsed && typeof parsed === 'object' ? parsed : null;
        } catch (e) {
            return null;
        }
    },

    loadToeicTestLibraryIndex() {
        if (this._toeicTestIndex || this._toeicTestIndexAttempted || typeof fetch !== 'function') {
            return Promise.resolve(this._toeicTestIndex || null);
        }
        this._toeicTestIndexAttempted = true;
        return fetch('/assets/toeic_tests/index.json')
            .then(r => (r && r.ok ? r.json() : null))
            .then(data => {
                if (data && Array.isArray(data.tests)) {
                    this._toeicTestIndex = data;
                    this.renderRoadmapView();
                    if (typeof this.renderMockArena50Tests === 'function') {
                        this.renderMockArena50Tests(this._mock50StageFilter || 'all');
                    }
                }
                return this._toeicTestIndex || null;
            })
            .catch(() => null);
    },

    async _getLazyTestPack(testId) {
        if (!testId) return null;
        this._toeicTestCache = this._toeicTestCache || {};
        if (this._toeicTestCache[testId]) return this._toeicTestCache[testId];
        if (typeof fetch !== 'function') return null;
        try {
            const res = await fetch(`/assets/toeic_tests/${encodeURIComponent(testId)}.json`);
            if (!res || !res.ok) return null;
            const pack = await res.json();
            if (pack && Array.isArray(pack.listening) && Array.isArray(pack.reading)) {
                this._toeicTestCache[testId] = pack;
                return pack;
            }
        } catch (e) {}
        return null;
    },

    async startToeicLazyTest(testId, opts = {}) {
        const pack = await this._getLazyTestPack(testId);
        if (!pack) {
            if (typeof showToast === 'function') showToast('⚠️ Không tải được gói đề ' + testId + '. Đang mở đề xoay vòng.');
            return this.startToeicFullMock200(opts.testNum || 1, opts);
        }
        this._activeFullMock = {
            testNum: pack.testNum,
            lazyTestId: pack.id,
            roadmapNodeId: opts.roadmapNodeId || null,
            stageId: pack.stageId || Number(opts.stageId) || 3,
            minScore: Number(opts.minScore) || 0,
            lcCorrect: null,
            lcTotal: 100,
            lcScaled: 0,
            startedAt: Date.now()
        };
        this._saveActiveFullMock(this._activeFullMock);
        if (window.ToeicListeningWorkstation && typeof window.ToeicListeningWorkstation.open === 'function') {
            window.ToeicListeningWorkstation.open({
                type: 'full_lc',
                part: 'full_lc',
                mode: 'exam',
                customItems: pack.listening,
                title: `${pack.title} · Phần 1/2: Listening (45p)`,
                count: 100,
                testNumber: pack.testNum,
                stageId: pack.stageId,
                roadmapNodeId: '__full_mock_lc__'
            });
            return true;
        }
        return false;
    },

    async startToeicLazySkill(testId, skill = 'full_test') {
        if (skill === 'full_test') {
            return this.startToeicLazyTest(testId);
        }
        const pack = await this._getLazyTestPack(testId);
        if (!pack) {
            if (typeof showToast === 'function') showToast('⚠️ Không tải được dữ liệu đề ' + testId + '.');
            return false;
        }
        if (skill === 'full_lc' && window.ToeicListeningWorkstation && typeof window.ToeicListeningWorkstation.open === 'function') {
            window.ToeicListeningWorkstation.open({
                type: 'full_lc',
                part: 'full_lc',
                mode: 'practice',
                customItems: pack.listening,
                title: `${pack.title} · Luyện LC (100 câu)`,
                count: 100,
                testNumber: pack.testNum,
                stageId: pack.stageId
            });
            return true;
        }
        if (skill === 'full_rc' && window.ToeicReadingWorkstation && typeof window.ToeicReadingWorkstation.open === 'function') {
            window.ToeicReadingWorkstation.open({
                part: 'full_rc',
                customItems: pack.reading,
                title: `${pack.title} · Luyện RC (100 câu)`,
                count: 100,
                testNumber: pack.testNum,
                stageId: pack.stageId
            });
            return true;
        }
        return false;
    },

    renderMockArena50Tests(stageFilter) {
        this._applyMockArenaModeVisibility();
        this.renderToeicD1Analytics();
        const grid = document.getElementById('toeic50ArenaGrid');
        const filterBar = document.getElementById('toeic50StageFilters');

        if (!grid) return;

        if (stageFilter !== undefined && stageFilter !== null) {
            this._mock50StageFilter = stageFilter;
        }
        const activeFilter = String(this._mock50StageFilter || 'all');

        if (!this._toeicTestIndex || !Array.isArray(this._toeicTestIndex.tests)) {
            this._toeicTestIndexAttempted = false;
            this.loadToeicTestLibraryIndex();
            return;
        }

        const allTests = this._toeicTestIndex.tests;
        const badge = document.getElementById('toeic50StatusBadge');
        if (badge) {
            badge.textContent = `${this._toeicTestIndex.readyCount || allTests.length}/${this._toeicTestIndex.totalPlanned || 50} đề sẵn · ${(allTests.length * 200).toLocaleString('vi-VN')} câu`;
        }

        if (filterBar) {
            const stageCounts = {};
            allTests.forEach(t => {
                const st = String(t.stageId || '');
                stageCounts[st] = (stageCounts[st] || 0) + 1;
            });
            const stages = Object.keys(stageCounts).map(Number).sort((a, b) => a - b);
            const pillCls = (isActive) => isActive
                ? 'px-3 py-1 rounded-full text-xs font-extrabold bg-slate-900 text-white dark:bg-indigo-600 cursor-pointer'
                : 'px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 cursor-pointer';
            filterBar.innerHTML = [
                `<button type="button" data-toeic50-filter="all" onclick="PersonalizedRoadmapEngine.renderMockArena50Tests('all')" class="${pillCls(activeFilter === 'all')}">Tất cả (${allTests.length})</button>`,
                ...stages.map(st => `<button type="button" data-toeic50-filter="${st}" onclick="PersonalizedRoadmapEngine.renderMockArena50Tests('${st}')" class="${pillCls(activeFilter === String(st))}">Chặng ${st} (${stageCounts[st]})</button>`)
            ].join('');
        }

        const history = this._getToeicExamHistory();

        const visible = activeFilter === 'all'
            ? allTests
            : allTests.filter(t => String(t.stageId) === activeFilter);

        grid.innerHTML = visible.map(t => {
            const best = history.filter(h => Number(h?.testNum) === Number(t.testNum)).reduce((mx, h) => Math.max(mx, Number(h?.totalScore) || 0), 0);
            const lcPct = Math.round((Number(t.uniqueListeningRatio) || 0) * 100);
            const freshLabel = lcPct >= 100 ? '100% mới' : `100% Đọc · ${lcPct}% Nghe mới`;
            const audioSrc = t.audioSource || (Number(t.testNum) === 1 ? 'human' : 'tts');
            const audioBadgeText = audioSrc === 'human'
                ? 'Giọng người thật'
                : audioSrc === 'hybrid_human_kokoro'
                    ? 'Bản thu chuẩn phòng nghe'
                    : audioSrc === 'kokoro'
                        ? 'Giọng đọc phòng nghe'
                        : 'Âm thanh thiết bị';
            const shortCode = `#${String(t.testNum).padStart(2, '0')}`;
            return `
                <div class="glass-panel rounded-[20px] p-5 flex flex-col justify-between space-y-4" data-toeic50-card="${t.id}">
                    <div class="space-y-3">
                        <div class="flex items-start justify-between gap-3">
                            <div class="flex items-center gap-3 min-w-0">
                                <div class="w-10 h-10 rounded-xl bg-indigo-950 dark:bg-indigo-900 text-white flex items-center justify-center shrink-0 font-black text-xs">${shortCode}</div>
                                <div class="min-w-0">
                                    <h3 class="text-[14.5px] font-extrabold text-slate-900 dark:text-white truncate">${t.title}</h3>
                                    <p class="text-xs text-slate-500 dark:text-slate-400">Aim ${t.band} · ${freshLabel} · ${audioBadgeText}</p>
                                </div>
                            </div>
                            <span class="px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 text-[11px] font-bold shrink-0">Chặng ${t.stageId}</span>
                        </div>
                        <div class="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-100 dark:border-slate-800">
                            <span><i class="fa-regular fa-clock text-slate-400 mr-1"></i>120 phút</span>
                            <span>${best > 0 ? `<strong class="text-emerald-600">Cao nhất: ${best}/990</strong>` : '100 LC + 100 RC'}</span>
                        </div>
                    </div>
                    <div class="space-y-2">
                        <div class="grid grid-cols-2 gap-2">
                            <button type="button" onclick="PersonalizedRoadmapEngine.startToeicLazySkill('${t.id}', 'full_lc')" class="os-btn-secondary py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"><i class="fa-solid fa-headphones text-[11px] text-teal-600"></i> Luyện LC (100c)</button>
                            <button type="button" onclick="PersonalizedRoadmapEngine.startToeicLazySkill('${t.id}', 'full_rc')" class="os-btn-secondary py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"><i class="fa-solid fa-book-open text-[11px] text-emerald-600"></i> Luyện RC (100c)</button>
                        </div>
                        <button type="button" onclick="PersonalizedRoadmapEngine.startToeicLazySkill('${t.id}', 'full_test')" class="os-btn-primary w-full py-2.5 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 cursor-pointer"><i class="fa-solid fa-play text-[10px]"></i> Thi Full Test 200 Câu (120p)</button>
                    </div>
                </div>
            `;
        }).join('');
    },

    renderStageLazyTestsHtml(stageId) {
        const tests = (this._toeicTestIndex && Array.isArray(this._toeicTestIndex.tests))
            ? this._toeicTestIndex.tests.filter(t => Number(t.stageId) === Number(stageId))
            : [];
        if (tests.length === 0) return '';

        const history = this._getToeicExamHistory();

        return `
            <details class="rounded-xl border border-indigo-200/80 dark:border-indigo-900/60 bg-indigo-50/40 dark:bg-indigo-950/20 overflow-hidden">
                <summary style="padding:10px 14px;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;font-weight:700;color:var(--ink-primary)">
                    <span><i class="fa-solid fa-layer-group text-indigo-600 mr-1.5"></i>Kho đề rèn thêm của Chặng ${stageId} (${tests.length} đề chuẩn 200 câu · Tải lười)</span>
                    <span class="rm-pill">${this._toeicTestIndex.readyCount || tests.length}/${this._toeicTestIndex.totalPlanned || 50} đề sẵn</span>
                </summary>
                <div style="padding:8px 12px 12px;display:grid;gap:8px;border-top:1px dashed var(--border-hairline)">
                    ${tests.map(t => {
                        const best = history.filter(h => Number(h?.testNum) === Number(t.testNum)).reduce((mx, h) => Math.max(mx, Number(h?.totalScore) || 0), 0);
                        const lcPct = Math.round((Number(t.uniqueListeningRatio) || 0) * 100);
                        const freshTag = lcPct >= 100 ? '100% câu mới' : `100% Đọc mới · ${lcPct}% Nghe mới`;
                        return `
                            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:10px;background:var(--surface-card,#fff);border:1px solid var(--border-hairline)">
                                <div style="min-width:0">
                                    <div style="font-size:12.5px;font-weight:700;color:var(--ink-primary)">${t.title}</div>
                                    <div style="font-size:11px;color:var(--ink-secondary);margin-top:2px">Aim ${t.band} · 200 câu (120p) · ${freshTag}${best > 0 ? ` · <strong style="color:#059669">Cao nhất: ${best}/990</strong>` : ''}</div>
                                </div>
                                <button type="button" onclick="PersonalizedRoadmapEngine.startToeicLazyTest('${t.id}')" class="rm-btn rm-btn--primary" style="height:28px;padding:0 12px;font-size:11.5px">
                                    Thi 200 câu
                                </button>
                            </div>
                        `;
                    }).join('')}
                </div>
            </details>
        `;
    },

    startToeicFullMock200(testNum = 1, opts = {}) {
        const t = Math.max(1, parseInt(testNum, 10) || 1);
        const stageId = Number(opts.stageId) || Math.min(10, t + 2);
        this._activeFullMock = {
            testNum: t,
            roadmapNodeId: opts.roadmapNodeId || null,
            stageId,
            minScore: Number(opts.minScore) || 0,
            lcCorrect: null,
            lcTotal: 100,
            lcScaled: 0,
            startedAt: Date.now()
        };
        this._saveActiveFullMock(this._activeFullMock);
        if (window.ToeicListeningWorkstation && typeof window.ToeicListeningWorkstation.open === 'function') {
            window.ToeicListeningWorkstation.open({
                type: 'full_lc',
                part: 'full_lc',
                mode: 'exam',
                title: `Full Mock #${t} · Phần 1/2: 100 Câu Listening (45p)`,
                count: 100,
                testNumber: t,
                stageId,
                roadmapNodeId: '__full_mock_lc__'
            });
            return true;
        }
        return false;
    },

    async resumeToeicFullMockRc() {
        const m = this._loadActiveFullMock();
        if (!m || m.lcCorrect === null) {
            return this.startToeicFullMock200(1);
        }
        this._activeFullMock = m;
        const pack = m.lazyTestId ? await this._getLazyTestPack(m.lazyTestId) : null;
        if (window.ToeicReadingWorkstation && typeof window.ToeicReadingWorkstation.open === 'function') {
            window.ToeicReadingWorkstation.open({
                part: 'full_rc',
                testNum: m.testNum,
                testNumber: m.testNum,
                stageId: m.stageId,
                count: 100,
                customItems: pack ? pack.reading : null,
                timeLimitSec: 75 * 60,
                title: `${pack ? pack.title : 'Full Mock #' + m.testNum} · Phần 2/2: 100 Câu Reading (75p)`,
                roadmapNodeId: '__full_mock_rc__'
            });
            return true;
        }
        return false;
    },

    startSmartWeaknessDrill() {
        const srsItems = (window.ToeicListeningSRS && typeof window.ToeicListeningSRS.getItems === 'function')
            ? window.ToeicListeningSRS.getItems()
            : [];
        if (Array.isArray(srsItems) && srsItems.length >= 3 && typeof window.ToeicListeningSRS.openReviewModal === 'function') {
            window.ToeicListeningSRS.openReviewModal();
            return 'srs';
        }
        let weakest = 'Reading';
        try {
            const list = this._getToeicExamHistory();
            if (Array.isArray(list) && list.length && list[0]?.weakestSkill) {
                weakest = list[0].weakestSkill;
            }
        } catch (e) {}

        if (weakest === 'Listening' && window.ToeicListeningWorkstation && typeof window.ToeicListeningWorkstation.open === 'function') {
            window.ToeicListeningWorkstation.open({
                type: 'listening_part2',
                part: 2,
                mode: 'practice',
                count: 15,
                title: 'Smart Drill · Vá Điểm Yếu Nghe (Bẫy Part 2 Gián Tiếp)'
            });
            return 'listening_drill';
        }
        if (window.ToeicReadingWorkstation && typeof window.ToeicReadingWorkstation.open === 'function') {
            window.ToeicReadingWorkstation.open({
                part: 7,
                topic: 'text_message_chain',
                count: 4,
                title: 'Smart Drill · Vá Điểm Yếu Đọc (Part 7 Text Message & Suy Luận 850+)'
            });
            return 'reading_drill';
        }
        return false;
    },

    getToeicSrsWrongBank() {
        try {
            const raw = JSON.parse(localStorage.getItem(this._scopedKey('toeic_srs_wrong_bank_v1')) || '[]');
            return Array.isArray(raw) ? raw : [];
        } catch (e) {
            return [];
        }
    },

    _saveToeicSrsWrongBank(list) {
        const key = this._scopedKey('toeic_srs_wrong_bank_v1');
        const active = (Array.isArray(list) ? list : []).filter(x => x && !x.mastered)
            .sort((a, b) => (a.nextReviewAt || 0) - (b.nextReviewAt || 0));
        const mastered = (Array.isArray(list) ? list : []).filter(x => x && x.mastered)
            .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
        const trimmed = [...active, ...mastered].slice(0, 80);
        try {
            localStorage.setItem(key, JSON.stringify(trimmed));
        } catch (e) {
            try { localStorage.setItem(key, JSON.stringify(trimmed.slice(0, 30))); } catch (err) {}
        }
    },

    recordToeicSrsOutcomes(skill, wrongItems = [], clearedKeys = []) {
        const DAY_MS = 86400000;
        const SRS_STEPS = [1, 3, 7];
        const now = Date.now();
        const map = new Map();
        this.getToeicSrsWrongBank().forEach(entry => {
            if (entry && entry.key) map.set(entry.key, entry);
        });

        (wrongItems || []).forEach(w => {
            if (!w || !w.key || !w.item) return;
            const prev = map.get(w.key);
            map.set(w.key, {
                key: w.key,
                part: Number(w.part || prev?.part || 5),
                skill: w.skill || skill || prev?.skill || 'RC',
                item: w.item,
                wrongCount: Number(prev?.wrongCount || 0) + 1,
                streak: 0,
                intervalDays: 0,
                nextReviewAt: now,
                mastered: false,
                updatedAt: now
            });
        });

        (clearedKeys || []).forEach(k => {
            const entry = map.get(k);
            if (!entry || entry.mastered) return;
            const nextStreak = Number(entry.streak || 0) + 1;
            if (nextStreak >= 4) {
                entry.streak = nextStreak;
                entry.intervalDays = 7;
                entry.mastered = true;
                entry.nextReviewAt = now + 7 * DAY_MS;
            } else {
                const days = SRS_STEPS[nextStreak - 1] || 7;
                entry.streak = nextStreak;
                entry.intervalDays = days;
                entry.mastered = false;
                entry.nextReviewAt = now + days * DAY_MS;
            }
            entry.updatedAt = now;
            map.set(k, entry);
        });

        this._saveToeicSrsWrongBank(Array.from(map.values()));
        this.renderToeicD1Analytics();
    },

    startToeicSrsReview(skill = 'RC', includeFuture = false) {
        const targetSkill = String(skill || 'RC').toUpperCase() === 'LC' ? 'LC' : 'RC';
        const now = Date.now();
        const picked = this.getToeicSrsWrongBank()
            .filter(e => e && !e.mastered && String(e.skill || 'RC').toUpperCase() === targetSkill)
            .filter(e => includeFuture || Number(e.nextReviewAt || 0) <= now)
            .sort((a, b) => Number(a.nextReviewAt || 0) - Number(b.nextReviewAt || 0))
            .slice(0, 15);
        if (!picked.length) {
            if (typeof showToast === 'function') showToast(`✨ Chưa có câu ${targetSkill} nào đến hạn ôn SRS.`);
            return false;
        }
        this.closeWeakestPartSummary();
        const customItems = picked.map(e => e.item).filter(Boolean);
        if (targetSkill === 'LC' && window.ToeicListeningWorkstation && typeof window.ToeicListeningWorkstation.open === 'function') {
            window.ToeicListeningWorkstation.open({
                type: 'full_lc',
                part: 'full_lc',
                mode: 'practice',
                customItems,
                title: `Sổ Câu Sai SRS · Listening (${customItems.length} bài)`,
                count: customItems.length,
                roadmapNodeId: '__toeic_srs_lc__'
            });
            return true;
        }
        if (targetSkill === 'RC' && window.ToeicReadingWorkstation && typeof window.ToeicReadingWorkstation.open === 'function') {
            window.ToeicReadingWorkstation.open({
                part: 'full_rc',
                customItems,
                title: `Sổ Câu Sai SRS · Reading (${customItems.length} bài)`,
                count: customItems.length,
                roadmapNodeId: '__toeic_srs_rc__'
            });
            return true;
        }
        return false;
    },

    getToeicPartHistory() {
        try {
            const raw = JSON.parse(localStorage.getItem(this._scopedKey('toeic_part_history_v1')) || '[]');
            return Array.isArray(raw) ? raw : [];
        } catch (e) {
            return [];
        }
    },

    recordToeicPartHistory(skill, partStats = {}) {
        const parts = {};
        let hasValid = false;
        Object.values(partStats || {}).forEach(row => {
            const total = Number(row?.total || 0);
            const p = Number(row?.part || 0);
            if (p >= 1 && p <= 7 && total > 0) {
                const correct = Number(row?.correct || 0);
                parts[p] = { correct, total, pct: Math.round((correct / total) * 100) };
                hasValid = true;
            }
        });
        if (!hasValid) return;
        const list = this.getToeicPartHistory();
        list.push({ ts: Date.now(), skill: String(skill || 'RC').toUpperCase(), parts });
        try {
            localStorage.setItem(this._scopedKey('toeic_part_history_v1'), JSON.stringify(list.slice(-60)));
        } catch (e) {}
        this.renderToeicD1Analytics();
    },

    renderToeicD1Analytics() {
        const srsEl = document.getElementById('toeicSrsWrongCard');
        const trendEl = document.getElementById('toeicPartTrendPanel');
        if (!srsEl && !trendEl) return;

        if (srsEl) {
            const now = Date.now();
            const bank = this.getToeicSrsWrongBank();
            const active = bank.filter(e => e && !e.mastered);
            const masteredCount = bank.filter(e => e && e.mastered).length;
            const dueRc = active.filter(e => e.skill !== 'LC' && Number(e.nextReviewAt || 0) <= now).length;
            const dueLc = active.filter(e => e.skill === 'LC' && Number(e.nextReviewAt || 0) <= now).length;
            const activeRc = active.filter(e => e.skill !== 'LC').length;
            const activeLc = active.filter(e => e.skill === 'LC').length;
            const futureNext = active.filter(e => Number(e.nextReviewAt || 0) > now)
                .sort((a, b) => Number(a.nextReviewAt || 0) - Number(b.nextReviewAt || 0))[0];
            const nextLabel = futureNext
                ? `Lịch kế tiếp: ${futureNext.intervalDays || 1} ngày (${new Date(futureNext.nextReviewAt).toLocaleDateString('vi-VN')})`
                : 'Chu kỳ nhắc: 1 → 3 → 7 ngày';

            srsEl.innerHTML = `
                <div class="flex items-start justify-between gap-2">
                    <div class="flex items-center gap-2.5">
                        <div class="w-9 h-9 rounded-xl bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-300 border border-rose-200 dark:border-rose-800 flex items-center justify-center shrink-0">
                            <i class="fa-solid fa-repeat text-xs"></i>
                        </div>
                        <div>
                            <div class="text-sm font-extrabold text-slate-900 dark:text-white">Sổ Câu Sai 50 Đề (SRS 1–3–7)</div>
                            <div class="text-[11px] text-slate-500 dark:text-slate-400">${nextLabel}</div>
                        </div>
                    </div>
                    <span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">Đã sạch: ${masteredCount}</span>
                </div>
                <div class="grid grid-cols-3 gap-2 text-center">
                    <div class="rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700 py-2 px-2">
                        <div class="text-[10px] font-bold text-slate-500">Đang nợ RC</div>
                        <div id="toeicSrsActiveRcCount" class="text-sm font-black text-slate-900 dark:text-white">${activeRc} <span class="text-[10px] font-semibold text-rose-500">(${dueRc} đến hạn)</span></div>
                    </div>
                    <div class="rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700 py-2 px-2">
                        <div class="text-[10px] font-bold text-slate-500">Đang nợ LC</div>
                        <div id="toeicSrsActiveLcCount" class="text-sm font-black text-slate-900 dark:text-white">${activeLc} <span class="text-[10px] font-semibold text-rose-500">(${dueLc} đến hạn)</span></div>
                    </div>
                    <div class="rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700 py-2 px-2">
                        <div class="text-[10px] font-bold text-slate-500">Cần ôn ngay</div>
                        <div id="toeicSrsTotalDueCount" class="text-sm font-black ${dueRc + dueLc > 0 ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600'}">${dueRc + dueLc}</div>
                    </div>
                </div>
                <div class="flex flex-wrap gap-2">
                    <button type="button" id="btnReviewToeicSrsRc" onclick="PersonalizedRoadmapEngine.startToeicSrsReview('RC', ${dueRc === 0 && activeRc > 0})" ${activeRc === 0 ? 'disabled' : ''} class="flex-1 py-2 px-3 rounded-xl text-xs font-extrabold cursor-pointer transition ${activeRc === 0 ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed' : 'bg-slate-900 hover:bg-slate-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white'}">
                        ${dueRc > 0 ? `Ôn ngay ${dueRc} câu sai RC` : activeRc > 0 ? `Ôn sớm ${activeRc} câu RC` : 'Chưa có nợ câu RC'}
                    </button>
                    <button type="button" id="btnReviewToeicSrsLc" onclick="PersonalizedRoadmapEngine.startToeicSrsReview('LC', ${dueLc === 0 && activeLc > 0})" ${activeLc === 0 ? 'disabled' : ''} class="flex-1 py-2 px-3 rounded-xl text-xs font-bold border cursor-pointer transition ${activeLc === 0 ? 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400 cursor-not-allowed' : 'os-btn-secondary'}">
                        ${dueLc > 0 ? `Ôn ngay ${dueLc} câu sai LC` : activeLc > 0 ? `Ôn sớm ${activeLc} câu LC` : 'Chưa có nợ câu LC'}
                    </button>
                </div>`;
        }

        if (trendEl) {
            const history = this.getToeicPartHistory();
            const cardsHtml = [1, 2, 3, 4, 5, 6, 7].map(p => {
                const pts = history.filter(h => h && h.parts && h.parts[p]).map(h => Number(h.parts[p].pct || 0)).slice(-8);
                const latest = pts.length ? pts[pts.length - 1] : null;
                const prev = pts.length >= 2 ? pts[pts.length - 2] : null;
                const delta = (latest !== null && prev !== null) ? (latest - prev) : null;
                const deltaHtml = delta === null
                    ? ''
                    : `<span class="text-[10px] font-extrabold ${delta > 0 ? 'text-emerald-600 dark:text-emerald-400' : delta < 0 ? 'text-rose-500' : 'text-slate-400'}">${delta > 0 ? '+' : ''}${delta}%</span>`;
                let visual = `<div class="h-5 flex items-center text-[10px] text-slate-400">Chưa có dữ liệu</div>`;
                if (pts.length >= 2) {
                    const polyPts = pts.map((v, i) => {
                        const x = Math.round((i / (pts.length - 1)) * 76) + 2;
                        const y = Math.round(20 - (Math.max(0, Math.min(100, v)) / 100) * 16) + 2;
                        return `${x},${y}`;
                    }).join(' ');
                    const strokeCls = delta !== null && delta < 0 ? 'text-rose-500' : 'text-teal-500';
                    visual = `<svg viewBox="0 0 80 24" class="w-full h-6 ${strokeCls}" aria-hidden="true"><polyline fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${polyPts}"></polyline></svg>`;
                } else if (pts.length === 1) {
                    visual = `<div class="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden my-2"><div class="h-full bg-teal-500" style="width:${latest}%"></div></div>`;
                }
                return `<div data-part-trend="${p}" class="rounded-xl bg-slate-50/90 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700 px-2.5 py-2">
                    <div class="flex items-center justify-between gap-1 text-[11px] font-bold">
                        <span class="text-slate-700 dark:text-slate-200">Part ${p}</span>
                        <span class="tabular-nums text-slate-900 dark:text-white">${latest !== null ? `${latest}%` : '—'} ${deltaHtml}</span>
                    </div>
                    ${visual}
                </div>`;
            }).join('');

            trendEl.innerHTML = `
                <div class="flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2.5">
                        <div class="w-9 h-9 rounded-xl bg-teal-50 dark:bg-teal-950/50 text-teal-600 dark:text-teal-300 border border-teal-200 dark:border-teal-800 flex items-center justify-center shrink-0">
                            <i class="fa-solid fa-chart-line text-xs"></i>
                        </div>
                        <div>
                            <div class="text-sm font-extrabold text-slate-900 dark:text-white">Biểu đồ tiến bộ Part 1–7</div>
                            <div class="text-[11px] text-slate-500 dark:text-slate-400">Xu hướng % đúng qua ${history.length} lượt làm bài</div>
                        </div>
                    </div>
                </div>
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">${cardsHtml}</div>`;
        }
    },

    _escArenaHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    },

    getMockArenaMode() {
        if (this._mockArenaMode === 'thpt' || this._mockArenaMode === 'toeic') return this._mockArenaMode;
        return this.getActiveTrack() === 'thpt' ? 'thpt' : 'toeic';
    },

    setMockArenaMode(mode) {
        this._mockArenaMode = mode === 'thpt' ? 'thpt' : 'toeic';
        this._applyMockArenaModeVisibility();
    },

    _applyMockArenaModeVisibility() {
        if (typeof document === 'undefined') return 'toeic';
        const mode = this.getMockArenaMode();
        const toeicWrap = document.getElementById('toeicMockArenaWrapper');
        const thptWrap = document.getElementById('thptMockArenaWrapper');
        if (toeicWrap) toeicWrap.classList.toggle('hidden', mode === 'thpt');
        if (thptWrap) thptWrap.classList.toggle('hidden', mode !== 'thpt');

        const modeBar = document.getElementById('mockArenaModeBar');
        if (modeBar) {
            modeBar.querySelectorAll('[data-mock-arena]').forEach(btn => {
                const isThis = btn.getAttribute('data-mock-arena') === mode;
                btn.className = isThis
                    ? 'px-3.5 py-2 rounded-xl text-xs font-extrabold transition cursor-pointer bg-slate-900 text-white dark:bg-teal-600'
                    : 'px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300';
            });
        }
        if (mode === 'thpt' && thptWrap) {
            this.renderThptMockArena();
        }
        return mode;
    },

    getThptMockScores() {
        try {
            const raw = JSON.parse(localStorage.getItem(this._scopedKey('thpt_mock_scores_v1')) || '{}');
            return raw && typeof raw === 'object' ? raw : {};
        } catch (e) {
            return {};
        }
    },

    getThptFormatHistory() {
        try {
            const raw = JSON.parse(localStorage.getItem(this._scopedKey('thpt_format_history_v1')) || '[]');
            return Array.isArray(raw) ? raw : [];
        } catch (e) {
            return [];
        }
    },

    async startRandomThptMock(triggerBtn = null) {
        if (!window.DocumentToolkit || typeof window.DocumentToolkit.ensureThptWorkstation !== 'function') return false;
        return this._withLoadingBtn(triggerBtn, 'Đang mở đề 40 câu...', async () => {
            const ws = await window.DocumentToolkit.ensureThptWorkstation();
            if (ws && typeof ws.openRandomMockExam === 'function') {
                return await ws.openRandomMockExam();
            }
            if (ws && typeof ws.openLibrary === 'function') {
                return await ws.openLibrary();
            }
            return false;
        });
    },

    async openThptMockExamById(examId, triggerBtn = null) {
        if (!examId || !window.DocumentToolkit || typeof window.DocumentToolkit.ensureThptWorkstation !== 'function') return false;
        const manifestExams = this._thptManifestCache?.exams || [];
        const ex = manifestExams.find(item => item && item.examId === examId) || {};
        return this._withLoadingBtn(triggerBtn, 'Đang mở đề...', async () => {
            const ws = await window.DocumentToolkit.ensureThptWorkstation();
            if (!ws || typeof ws.open !== 'function') return false;
            return await ws.open({
                examId,
                title: ex.title || examId,
                durationMinutes: ex.durationMinutes || 50,
                questionsCount: ex.totalQuestions || 40
            });
        });
    },

    async startThptRematchFromArena(triggerBtn = null) {
        const wrongItems = this.getThptWrongQuestions(0);
        if (!wrongItems.length) {
            if (typeof showToast === 'function') showToast('✨ Hiện không còn câu sai THPT tồn đọng để Rematch.');
            return false;
        }
        if (!window.DocumentToolkit || typeof window.DocumentToolkit.ensureThptWorkstation !== 'function') return false;
        const firstStage = Number(wrongItems[0]?.stageNum) || 1;
        return this._withLoadingBtn(triggerBtn, 'Đang mở Rematch...', async () => {
            const ws = await window.DocumentToolkit.ensureThptWorkstation();
            if (!ws || typeof ws.open !== 'function') return false;
            return await ws.open({
                isThpt: true,
                thptStageNum: firstStage,
                thptMode: 'rematch_wrong',
                wrongItems: wrongItems.slice(-20),
                title: `Rematch THPT · ${Math.min(20, wrongItems.length)} câu sai tích lũy`,
                freshRestart: true
            });
        });
    },

    _renderThptMockQuickCards(manifest) {
        const gridEl = document.getElementById('thptMockQuickGrid');
        const filterEl = document.getElementById('thptMockQuickFilters');
        const bankEl = document.getElementById('thptMockBankCount');
        const allMock = (manifest?.exams || []).filter(e => e && e.pool === 'mock');
        if (bankEl && allMock.length) bankEl.textContent = `${allMock.length} Đề`;
        if (!gridEl) return;

        const filter = String(this._thptQuickFilter || 'all');
        const scores = this.getThptMockScores();

        if (filterEl) {
            const filters = [
                { key: 'all', label: `Tất cả (${allMock.length})` },
                { key: 'so_gd', label: 'Đề Sở GD&ĐT' },
                { key: 'bo_gd', label: 'Bộ GD & Chuẩn 2025+' },
                { key: 'hard', label: 'Mức khó B2–C2' },
                { key: 'todo', label: 'Chưa làm' }
            ];
            filterEl.innerHTML = filters.map(f => {
                const isAct = filter === f.key;
                return `<button type="button" data-thpt-quick-filter="${f.key}" onclick="PersonalizedRoadmapEngine.renderThptMockArena('${f.key}')" class="px-3 py-1 rounded-full text-xs cursor-pointer transition ${isAct ? 'font-extrabold bg-slate-900 text-white dark:bg-rose-600' : 'font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'}">${f.label}</button>`;
            }).join('');
        }

        const filtered = allMock.filter(ex => {
            if (filter === 'so_gd') return ex.sourceType === 'so_gd';
            if (filter === 'bo_gd') return ex.sourceType === 'bo_chinh_thuc' || ex.sourceType === 'bo_minh_hoa';
            if (filter === 'hard') return ex.difficultyBand === 'hard';
            if (filter === 'todo') return !scores[ex.examId];
            return true;
        });

        const visible = filtered.slice(0, 12);
        if (!visible.length) {
            gridEl.innerHTML = `<div class="glass-panel rounded-[20px] p-5 text-xs text-slate-500 dark:text-slate-400 col-span-full text-center">Không có đề nào khớp bộ lọc hiện tại.</div>`;
            return;
        }

        gridEl.innerHTML = visible.map((ex, idx) => {
            const sc = scores[ex.examId];
            let hasDraft = false;
            try {
                hasDraft = !!localStorage.getItem(this._scopedKey(`thpt_exam_draft_mock_${ex.examId}`));
            } catch (e) {}
            const srcBadge = ex.sourceType === 'bo_chinh_thuc' ? 'CHÍNH THỨC BỘ' : ex.sourceType === 'bo_minh_hoa' ? 'CHUẨN CẤU TRÚC' : 'SỞ GD&ĐT';
            const bandLabel = ex.difficultyBand === 'hard' ? 'Khó 9+' : ex.difficultyBand === 'medium' ? 'Chuẩn Bộ' : 'Nền tảng';
            return `
                <div class="glass-panel rounded-[20px] p-5 flex flex-col justify-between space-y-4" data-thpt-mock-card="${this._escArenaHtml(ex.examId)}">
                    <div class="space-y-2.5">
                        <div class="flex items-start justify-between gap-2">
                            <div class="flex items-center gap-2.5 min-w-0">
                                <div class="w-10 h-10 rounded-xl bg-rose-950 dark:bg-rose-900 text-white flex items-center justify-center shrink-0 font-black text-xs">#${String(idx + 1).padStart(2, '0')}</div>
                                <div class="min-w-0">
                                    <h3 class="text-[14px] font-extrabold text-slate-900 dark:text-white line-clamp-2 leading-snug">${this._escArenaHtml(ex.title)}</h3>
                                </div>
                            </div>
                        </div>
                        <div class="flex flex-wrap items-center gap-1.5 text-[10.5px] font-extrabold">
                            <span class="px-2 py-0.5 rounded-full bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800">${srcBadge}</span>
                            <span class="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">${bandLabel}</span>
                            ${hasDraft ? '<span class="px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">ĐANG LÀM DỞ</span>' : ''}
                            ${sc ? `<span class="px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">CAO NHẤT: ${Number(sc.score10).toFixed(2)}/10</span>` : ''}
                        </div>
                        <div class="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-100 dark:border-slate-800">
                            <span><i class="fa-regular fa-clock text-slate-400 mr-1"></i>${ex.durationMinutes || 50} phút</span>
                            <span>${ex.totalQuestions || 40} câu · Năm ${ex.year || 2025}</span>
                        </div>
                    </div>
                    <button type="button" onclick="PersonalizedRoadmapEngine.openThptMockExamById('${this._escArenaHtml(ex.examId)}', this)" class="os-btn-primary w-full py-2.5 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 cursor-pointer">
                        <i class="fa-solid fa-play text-[10px]"></i>
                        <span>${hasDraft ? 'Tiếp tục làm đề (40c · 50p)' : 'Làm Full 40 Câu (50p)'}</span>
                    </button>
                </div>
            `;
        }).join('');
    },

    renderThptMockArena(filter) {
        if (typeof document === 'undefined') return;
        if (filter !== undefined && filter !== null) {
            this._thptQuickFilter = filter;
        }
        const thptWrap = document.getElementById('thptMockArenaWrapper');
        if (!thptWrap) return;

        const scoresMap = this.getThptMockScores();
        const history = this.getThptFormatHistory();
        const scoreEntries = Object.values(scoresMap || {});
        const bestFromMap = scoreEntries.reduce((mx, s) => Math.max(mx, Number(s?.score10) || 0), 0);
        const bestFromHist = history.reduce((mx, h) => Math.max(mx, Number(h?.score10) || 0), 0);
        const bestScore = Math.max(bestFromMap, bestFromHist);
        const latestHist = history.length ? history[history.length - 1] : null;
        const latestScore = latestHist && typeof latestHist.score10 === 'number'
            ? Number(latestHist.score10)
            : (scoreEntries.sort((a, b) => new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0))[0]?.lastScore10 ?? null);

        const bestEl = document.getElementById('thptMockBestScore');
        const latestEl = document.getElementById('thptMockLatestScore');
        const countEl = document.getElementById('thptMockCompletedCount');
        if (bestEl) bestEl.textContent = bestScore > 0 ? `${bestScore.toFixed(2)} / 10` : '—';
        if (latestEl) latestEl.textContent = (latestScore !== null && latestScore !== undefined) ? `${Number(latestScore).toFixed(2)} / 10` : '—';
        if (countEl) countEl.textContent = `${Math.max(scoreEntries.length, history.length)} lượt`;

        const rematchEl = document.getElementById('thptWrongRematchCard');
        if (rematchEl) {
            const wrongList = this.getThptWrongQuestions(0);
            const pendingCount = wrongList.length;
            const subCounts = {};
            wrongList.forEach(w => {
                const key = String(w?.subSkill || 'thpt_trap');
                subCounts[key] = (subCounts[key] || 0) + 1;
            });
            const topWeak = Object.entries(subCounts).sort((a, b) => b[1] - a[1]).slice(0, 3);
            const badgesHtml = topWeak.length
                ? topWeak.map(([sk, cnt]) => `<span class="px-2 py-0.5 rounded-full text-[10.5px] font-bold bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800">${this._escArenaHtml(sk)} (${cnt})</span>`).join('')
                : `<span class="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">Chưa có câu sai THPT tồn đọng — làm đề để tự động ghi bẫy sai.</span>`;

            rematchEl.innerHTML = `
                <div class="flex items-start justify-between gap-2">
                    <div class="flex items-center gap-2.5">
                        <div class="w-9 h-9 rounded-xl bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-300 border border-rose-200 dark:border-rose-800 flex items-center justify-center shrink-0">
                            <i class="fa-solid fa-fire-flame-curved text-xs"></i>
                        </div>
                        <div>
                            <div class="text-sm font-extrabold text-slate-900 dark:text-white">Sổ Câu Sai &amp; Rematch THPT</div>
                            <div class="text-[11px] text-slate-500 dark:text-slate-400">Tự động gom câu sai từ đề 40 câu để xử lý dứt điểm</div>
                        </div>
                    </div>
                    <span id="thptPendingWrongBadge" class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${pendingCount > 0 ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300' : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'}">${pendingCount} câu tồn</span>
                </div>
                <div class="flex flex-wrap items-center gap-1.5 min-h-[24px]">${badgesHtml}</div>
                <button type="button" id="btnStartThptRematchFromMock" onclick="PersonalizedRoadmapEngine.startThptRematchFromArena(this)" ${pendingCount === 0 ? 'disabled' : ''} class="w-full py-2 px-3 rounded-xl text-xs font-extrabold transition ${pendingCount === 0 ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed' : 'bg-slate-900 hover:bg-slate-800 dark:bg-rose-600 dark:hover:bg-rose-500 text-white cursor-pointer'}">
                    ${pendingCount > 0 ? `Rematch ngay ${Math.min(20, pendingCount)} câu vừa sai →` : 'Sạch câu sai THPT'}
                </button>`;
        }

        const trendEl = document.getElementById('thptFormatTrendPanel');
        if (trendEl) {
            const formatsMeta = [
                { key: 'leaflet_combo', label: 'Thông báo / Tờ rơi' },
                { key: 'arrangement', label: 'Sắp xếp a–e' },
                { key: 'info_filling', label: 'Điền mệnh đề' },
                { key: 'reading_8', label: 'Đọc hiểu 8c' },
                { key: 'reading_10', label: 'Đọc hiểu 10c' }
            ];
            const cardsHtml = formatsMeta.map(fmt => {
                const pts = history.filter(h => h && h.formats && h.formats[fmt.key]).map(h => Number(h.formats[fmt.key].pct || 0)).slice(-8);
                const latest = pts.length ? pts[pts.length - 1] : null;
                const prev = pts.length >= 2 ? pts[pts.length - 2] : null;
                const delta = (latest !== null && prev !== null) ? (latest - prev) : null;
                const deltaHtml = delta === null
                    ? ''
                    : `<span class="text-[10px] font-extrabold ${delta > 0 ? 'text-emerald-600 dark:text-emerald-400' : delta < 0 ? 'text-rose-500' : 'text-slate-400'}">${delta > 0 ? '+' : ''}${delta}%</span>`;
                let visual = `<div class="h-5 flex items-center text-[10px] text-slate-400">Chưa có dữ liệu</div>`;
                if (pts.length >= 2) {
                    const polyPts = pts.map((v, i) => {
                        const x = Math.round((i / (pts.length - 1)) * 76) + 2;
                        const y = Math.round(20 - (Math.max(0, Math.min(100, v)) / 100) * 16) + 2;
                        return `${x},${y}`;
                    }).join(' ');
                    const strokeCls = delta !== null && delta < 0 ? 'text-rose-500' : 'text-rose-600 dark:text-rose-400';
                    visual = `<svg viewBox="0 0 80 24" class="w-full h-6 ${strokeCls}" aria-hidden="true"><polyline fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${polyPts}"></polyline></svg>`;
                } else if (pts.length === 1) {
                    visual = `<div class="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden my-2"><div class="h-full bg-rose-500" style="width:${latest}%"></div></div>`;
                }
                return `<div data-thpt-format-trend="${fmt.key}" class="rounded-xl bg-slate-50/90 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700 px-2.5 py-2">
                    <div class="flex items-center justify-between gap-1 text-[11px] font-bold">
                        <span class="text-slate-700 dark:text-slate-200 truncate">${fmt.label}</span>
                        <span class="tabular-nums text-slate-900 dark:text-white shrink-0">${latest !== null ? `${latest}%` : '—'} ${deltaHtml}</span>
                    </div>
                    ${visual}
                </div>`;
            }).join('');

            trendEl.innerHTML = `
                <div class="flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2.5">
                        <div class="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 flex items-center justify-center shrink-0">
                            <i class="fa-solid fa-chart-line text-xs"></i>
                        </div>
                        <div>
                            <div class="text-sm font-extrabold text-slate-900 dark:text-white">Xu hướng 5 Dạng Câu THPT</div>
                            <div class="text-[11px] text-slate-500 dark:text-slate-400">Tỉ lệ đúng theo từng dạng bài qua ${history.length} lượt thi</div>
                        </div>
                    </div>
                </div>
                <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">${cardsHtml}</div>`;
        }

        const gridEl = document.getElementById('thptMockQuickGrid');
        if (!gridEl) return;
        if (this._thptManifestCache && Array.isArray(this._thptManifestCache.exams)) {
            this._renderThptMockQuickCards(this._thptManifestCache);
            return;
        }
        if (this._thptManifestPromise || typeof fetch !== 'function') return;
        this._thptManifestPromise = fetch('/data/thpt/manifest.json')
            .then(r => (r && r.ok ? r.json() : null))
            .then(data => {
                this._thptManifestPromise = null;
                if (data && Array.isArray(data.exams)) {
                    this._thptManifestCache = data;
                    this._renderThptMockQuickCards(data);
                }
            })
            .catch(() => {
                this._thptManifestPromise = null;
            });
    },

    getCefrGlobalFourSkillStats() {
        const doneSteps = this.calculateCefrUnlockState().doneSteps || [];
        let wMap = {};
        let sMap = {};
        try {
            wMap = JSON.parse(localStorage.getItem(this._scopedKey('cefr_writing_done_v1')) || '{}') || {};
            sMap = JSON.parse(localStorage.getItem(this._scopedKey('cefr_speaking_done_v1')) || '{}') || {};
        } catch (e) {}

        const buckets = {
            listening: { key: 'listening', label: 'Nghe (Listening)', color: '#0d9488', done: 0, total: 0 },
            speaking: { key: 'speaking', label: 'Nói (Speaking)', color: '#6366f1', done: 0, total: 0 },
            reading: { key: 'reading', label: 'Đọc (Reading)', color: '#0284c7', done: 0, total: 0 },
            writing: { key: 'writing', label: 'Viết (Writing)', color: '#d97706', done: 0, total: 0 }
        };

        (this.cefrStages || []).forEach(st => {
            (st.steps || []).forEach(step => {
                const isDone = doneSteps.includes(step.id);
                if (step.action === 'audio-and-dict' || step.action === 'dictation-and-talk' || step.action === 'listening-part') {
                    buckets.listening.total += 1;
                    if (isDone) buckets.listening.done += 1;
                } else if (step.action === 'speaking') {
                    buckets.speaking.total += 3;
                    const sDone = Array.isArray(sMap[st.level]) ? Math.min(3, sMap[st.level].length) : 0;
                    buckets.speaking.done += isDone ? 3 : sDone;
                } else if (step.action === 'reading' || step.action === 'grammar-group' || step.action === 'vocab') {
                    if (step.action === 'reading') {
                        buckets.reading.total += 1;
                        if (isDone) buckets.reading.done += 1;
                    }
                } else if (step.action === 'writing') {
                    buckets.writing.total += 3;
                    const wDone = Array.isArray(wMap[st.level]) ? Math.min(3, wMap[st.level].length) : 0;
                    buckets.writing.done += isDone ? 3 : wDone;
                }
            });
        });

        const skills = Object.values(buckets).map(b => ({
            ...b,
            pct: b.total > 0 ? Math.min(100, Math.round((b.done / b.total) * 100)) : 0
        }));
        const weakest = skills.slice().sort((a, b) => a.pct - b.pct)[0] || skills[0];
        return { skills, weakest };
    },

    getCefrSrsWrongBank() {
        try {
            const raw = JSON.parse(localStorage.getItem(this._scopedKey('cefr_srs_wrong_bank_v1')) || '[]');
            return Array.isArray(raw) ? raw : [];
        } catch (e) {
            return [];
        }
    },

    _saveCefrSrsWrongBank(list) {
        const key = this._scopedKey('cefr_srs_wrong_bank_v1');
        const arr = Array.isArray(list) ? list : [];
        const active = arr.filter(x => x && !x.mastered).sort((a, b) => (a.nextReviewAt || 0) - (b.nextReviewAt || 0));
        const mastered = arr.filter(x => x && x.mastered).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
        const trimmed = [...active, ...mastered].slice(0, 80);
        try {
            localStorage.setItem(key, JSON.stringify(trimmed));
        } catch (e) {
            try { localStorage.setItem(key, JSON.stringify(trimmed.slice(0, 30))); } catch (err) {}
        }
    },

    recordCefrSrsOutcomes(wrongItems = [], clearedKeys = []) {
        const DAY_MS = 86400000;
        const SRS_STEPS = [1, 3, 7];
        const now = Date.now();
        const map = new Map();
        this.getCefrSrsWrongBank().forEach(entry => {
            if (entry && entry.key) map.set(entry.key, entry);
        });

        (wrongItems || []).forEach(w => {
            if (!w || !w.key || !w.stem) return;
            const prev = map.get(w.key);
            map.set(w.key, {
                key: String(w.key),
                level: String(w.level || prev?.level || 'A1'),
                skill: String(w.skill || prev?.skill || 'reading'),
                stem: String(w.stem),
                passage: String(w.passage || prev?.passage || ''),
                options: Array.isArray(w.options) ? w.options.slice(0, 4) : (prev?.options || []),
                answerIndex: Number.isInteger(w.answerIndex) ? w.answerIndex : Number(prev?.answerIndex || 0),
                explanationVi: String(w.explanationVi || prev?.explanationVi || ''),
                wrongCount: Number(prev?.wrongCount || 0) + 1,
                streak: 0,
                intervalDays: 0,
                nextReviewAt: now,
                mastered: false,
                updatedAt: now
            });
        });

        (clearedKeys || []).forEach(k => {
            const entry = map.get(k);
            if (!entry || entry.mastered) return;
            const nextStreak = Number(entry.streak || 0) + 1;
            if (nextStreak >= 4) {
                entry.streak = nextStreak;
                entry.intervalDays = 7;
                entry.mastered = true;
                entry.nextReviewAt = now + 7 * DAY_MS;
            } else {
                const days = SRS_STEPS[nextStreak - 1] || 7;
                entry.streak = nextStreak;
                entry.intervalDays = days;
                entry.mastered = false;
                entry.nextReviewAt = now + days * DAY_MS;
            }
            entry.updatedAt = now;
            map.set(k, entry);
        });

        this._saveCefrSrsWrongBank(Array.from(map.values()));
    },

    getCefrPlacementResult() {
        try {
            const raw = JSON.parse(localStorage.getItem(this._scopedKey('cefr_placement_result_v1')) || 'null');
            return raw && typeof raw === 'object' ? raw : null;
        } catch (e) {
            return null;
        }
    },

    evaluateCefrPlacement(questions = [], answersMap = {}) {
        const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
        const perLevel = {};
        LEVELS.forEach((lvl, i) => {
            perLevel[lvl] = { stageNum: i + 1, level: lvl, correct: 0, total: 0 };
        });

        let totalCorrect = 0;
        const wrongItems = [];
        const clearedKeys = [];

        (questions || []).forEach((q, idx) => {
            if (!q) return;
            const lvl = LEVELS.includes(q.level) ? q.level : (LEVELS[(Number(q.stageNum) || 1) - 1] || 'A1');
            perLevel[lvl].total += 1;
            const picked = answersMap ? answersMap[q.id || idx] : undefined;
            if (picked === q.answerIndex) {
                perLevel[lvl].correct += 1;
                totalCorrect += 1;
                if (q.id) clearedKeys.push(q.id);
            } else if (q.stem && Array.isArray(q.options) && q.options.length >= 2) {
                wrongItems.push({
                    key: q.id || `cefr_pl_${idx}`,
                    level: lvl,
                    skill: q.skill || 'vocab',
                    stem: q.stem,
                    passage: q.passage || '',
                    options: q.options,
                    answerIndex: q.answerIndex,
                    explanationVi: q.explanationVi || ''
                });
            }
        });

        let placedStageNum = 1;
        for (let s = 1; s <= 5; s++) {
            const row = perLevel[LEVELS[s - 1]];
            if (row && row.total > 0 && (row.correct / row.total) >= (2 / 3)) {
                placedStageNum = s + 1;
            } else {
                break;
            }
        }
        const placedLevel = LEVELS[placedStageNum - 1] || 'A1';
        return {
            placedStageNum,
            placedLevel,
            totalCorrect,
            totalQuestions: (questions || []).length,
            perLevel,
            wrongItems,
            clearedKeys
        };
    },

    applyCefrPlacementResult(res) {
        if (!res || !res.placedLevel) return null;
        const placedStageNum = Math.min(6, Math.max(1, Number(res.placedStageNum) || 1));
        const uid = this.getActiveUser()?.id || 'guest';
        const checksKey = `roadmap_cefr_checks_${uid}`;
        const existingChecks = this.getPassedCefrChecks();
        const mergedChecks = new Set(existingChecks);
        for (let s = 1; s < placedStageNum; s++) {
            mergedChecks.add(s);
        }
        try {
            localStorage.setItem(checksKey, JSON.stringify(Array.from(mergedChecks).sort((a, b) => a - b)));
            localStorage.setItem(this._scopedKey('cefr_placement_result_v1'), JSON.stringify({
                placedStageNum,
                placedLevel: res.placedLevel,
                totalCorrect: res.totalCorrect || 0,
                totalQuestions: res.totalQuestions || 18,
                perLevel: res.perLevel || {},
                completedAt: new Date().toISOString()
            }));
        } catch (e) {}

        if (Array.isArray(res.wrongItems) || Array.isArray(res.clearedKeys)) {
            this.recordCefrSrsOutcomes(res.wrongItems || [], res.clearedKeys || []);
        }
        if (window.AuthSyncManager && typeof window.AuthSyncManager.saveUserData === 'function') {
            window.AuthSyncManager.saveUserData({ action: 'CEFR_PLACEMENT_COMPLETE' });
        }
        this.renderRoadmapView();
        return this.calculateCefrUnlockState();
    },

    closeCefrPlacementModal() {
        if (this._cefrPlTimer) {
            clearInterval(this._cefrPlTimer);
            this._cefrPlTimer = null;
        }
        if (this._cefrPlEscHandler) {
            document.removeEventListener('keydown', this._cefrPlEscHandler);
            this._cefrPlEscHandler = null;
        }
        const el = document.getElementById('cefrPlacementModal');
        if (el) el.remove();
        document.body.style.overflow = '';
    },

    async openCefrPlacementModal() {
        this.closeCefrPlacementModal();
        if (!this._cefrPlacementBank) {
            try {
                const res = await fetch('/assets/cefr/placement_bank.json');
                if (res && res.ok) this._cefrPlacementBank = await res.json();
            } catch (e) {}
        }
        const questions = Array.isArray(this._cefrPlacementBank?.questions) ? this._cefrPlacementBank.questions : [];
        if (!questions.length) {
            if (typeof showToast === 'function') showToast('⚠️ Không tải được bộ câu hỏi định bậc CEFR.');
            return false;
        }
        this._cefrPlState = {
            questions,
            idx: 0,
            answers: {},
            remainingSec: 10 * 60,
            result: null
        };
        document.body.style.overflow = 'hidden';
        this._cefrPlTimer = setInterval(() => {
            if (!this._cefrPlState || this._cefrPlState.result) return;
            this._cefrPlState.remainingSec = Math.max(0, this._cefrPlState.remainingSec - 1);
            const tEl = document.getElementById('cefrPlTimerLabel');
            if (tEl) {
                const mm = String(Math.floor(this._cefrPlState.remainingSec / 60)).padStart(2, '0');
                const ss = String(this._cefrPlState.remainingSec % 60).padStart(2, '0');
                tEl.textContent = `${mm}:${ss}`;
            }
            if (this._cefrPlState.remainingSec === 0) {
                this.submitCefrPlacement();
            }
        }, 1000);
        this._cefrPlEscHandler = (e) => {
            if (e.key === 'Escape') this.closeCefrPlacementModal();
        };
        document.addEventListener('keydown', this._cefrPlEscHandler);
        this._renderCefrPlacementModal();
        return true;
    },

    selectCefrPlacementOption(qId, optIdx) {
        if (!this._cefrPlState || this._cefrPlState.result) return;
        this._cefrPlState.answers[qId] = Number(optIdx);
        this._renderCefrPlacementModal();
    },

    stepCefrPlacement(delta) {
        if (!this._cefrPlState || this._cefrPlState.result) return;
        const maxIdx = Math.max(0, this._cefrPlState.questions.length - 1);
        this._cefrPlState.idx = Math.min(maxIdx, Math.max(0, this._cefrPlState.idx + Number(delta || 0)));
        this._renderCefrPlacementModal();
    },

    submitCefrPlacement() {
        if (!this._cefrPlState || this._cefrPlState.result) return;
        if (this._cefrPlTimer) {
            clearInterval(this._cefrPlTimer);
            this._cefrPlTimer = null;
        }
        const res = this.evaluateCefrPlacement(this._cefrPlState.questions, this._cefrPlState.answers);
        this._cefrPlState.result = res;
        this.applyCefrPlacementResult(res);
        this._renderCefrPlacementModal();
        return res;
    },

    jumpToPlacedCefrStage(level) {
        this.closeCefrPlacementModal();
        const target = document.getElementById(`cefr-stage-${level}`);
        if (target) {
            target.open = true;
            this._loadDetailsState()[`cefr-stage-${level}`] = true;
            this._saveDetailsState();
            target.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    },

    _renderCefrPlacementModal() {
        if (typeof document === 'undefined' || !this._cefrPlState) return;
        let modal = document.getElementById('cefrPlacementModal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'cefrPlacementModal';
            modal.className = 'fixed inset-0 z-[9600] bg-slate-900/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5';
            document.body.appendChild(modal);
        }

        const st = this._cefrPlState;
        const mm = String(Math.floor(st.remainingSec / 60)).padStart(2, '0');
        const ss = String(st.remainingSec % 60).padStart(2, '0');

        if (st.result) {
            const r = st.result;
            const barsHtml = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map(lvl => {
                const row = r.perLevel?.[lvl] || { correct: 0, total: 3 };
                const pct = row.total > 0 ? Math.round((row.correct / row.total) * 100) : 0;
                const pass = row.total > 0 && (row.correct / row.total) >= (2 / 3);
                return `
                    <div class="rounded-xl p-2.5 border ${pass ? 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/30' : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/60'}">
                        <div class="flex items-center justify-between text-xs font-extrabold mb-1">
                            <span>${lvl}</span>
                            <span>${row.correct}/${row.total}</span>
                        </div>
                        <div class="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                            <div class="h-full ${pass ? 'bg-emerald-500' : 'bg-rose-400'}" style="width:${pct}%"></div>
                        </div>
                    </div>`;
            }).join('');

            modal.innerHTML = `
                <div class="w-full max-w-xl rounded-[22px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl p-6 space-y-5 max-h-[90vh] overflow-y-auto">
                    <div class="flex items-start justify-between gap-3">
                        <div>
                            <div class="text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Kết quả Định bậc CEFR</div>
                            <h3 class="text-xl font-black text-slate-900 dark:text-white mt-0.5">Bậc xuất phát của bạn: <span id="cefrPlacedLevelResult" class="text-emerald-600 dark:text-emerald-400">${this._escArenaHtml(r.placedLevel)}</span></h3>
                            <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">Đúng ${r.totalCorrect}/${r.totalQuestions} câu · Đã mở khóa tới Chương ${r.placedLevel} và nạp ${r.wrongItems.length} câu sai vào Sổ SRS CEFR.</p>
                        </div>
                        <button type="button" onclick="PersonalizedRoadmapEngine.closeCefrPlacementModal()" class="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold cursor-pointer">✕</button>
                    </div>
                    <div class="grid grid-cols-3 sm:grid-cols-6 gap-2">${barsHtml}</div>
                    <div class="flex flex-wrap gap-2 pt-2">
                        <button type="button" id="btnJumpPlacedCefr" onclick="PersonalizedRoadmapEngine.jumpToPlacedCefrStage('${this._escArenaHtml(r.placedLevel)}')" class="flex-1 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold cursor-pointer">
                            Vào thẳng Chương ${this._escArenaHtml(r.placedLevel)} →
                        </button>
                        <button type="button" onclick="PersonalizedRoadmapEngine.closeCefrPlacementModal()" class="py-2.5 px-4 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold cursor-pointer">
                            Đóng
                        </button>
                    </div>
                </div>`;
            return;
        }

        const q = st.questions[st.idx] || st.questions[0];
        const answeredCount = Object.keys(st.answers).length;
        const picked = st.answers[q.id];
        const LETTERS = ['A', 'B', 'C', 'D'];
        const skillLabel = q.skill === 'vocab' ? 'Từ vựng' : q.skill === 'grammar' ? 'Ngữ pháp' : 'Đọc hiểu';

        modal.innerHTML = `
            <div class="w-full max-w-2xl rounded-[22px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl p-5 sm:p-6 space-y-4 max-h-[92vh] overflow-y-auto">
                <div class="flex items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                    <div class="flex items-center gap-2">
                        <span class="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-extrabold">CEFR Placement · Câu ${st.idx + 1}/${st.questions.length}</span>
                        <span class="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px] font-bold">${this._escArenaHtml(q.level)} · ${skillLabel}</span>
                    </div>
                    <div class="flex items-center gap-2">
                        <span id="cefrPlTimerLabel" class="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-black tabular-nums">${mm}:${ss}</span>
                        <button type="button" onclick="PersonalizedRoadmapEngine.closeCefrPlacementModal()" class="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold cursor-pointer">✕</button>
                    </div>
                </div>

                ${q.passage ? `<div class="rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-3.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200">${this._escArenaHtml(q.passage)}</div>` : ''}

                <div class="text-[15px] font-bold text-slate-900 dark:text-white leading-snug">${this._escArenaHtml(q.stem)}</div>

                <div class="space-y-2">
                    ${(q.options || []).map((opt, oIdx) => {
                        const isSel = picked === oIdx;
                        return `<button type="button" data-pl-opt="${oIdx}" onclick="PersonalizedRoadmapEngine.selectCefrPlacementOption('${this._escArenaHtml(q.id)}', ${oIdx})" class="w-full text-left px-3.5 py-2.5 rounded-xl border text-sm transition cursor-pointer flex items-start gap-2.5 ${isSel ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 font-bold' : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 hover:border-slate-300 text-slate-800 dark:text-slate-200'}">
                            <span class="font-black shrink-0">${LETTERS[oIdx]}.</span>
                            <span>${this._escArenaHtml(opt)}</span>
                        </button>`;
                    }).join('')}
                </div>

                <div class="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                    <span class="text-xs text-slate-500">Đã chọn ${answeredCount}/${st.questions.length} câu</span>
                    <div class="flex items-center gap-2">
                        <button type="button" onclick="PersonalizedRoadmapEngine.stepCefrPlacement(-1)" ${st.idx === 0 ? 'disabled' : ''} class="px-3.5 py-2 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-700 ${st.idx === 0 ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800'}">← Trước</button>
                        ${st.idx < st.questions.length - 1
                            ? `<button type="button" onclick="PersonalizedRoadmapEngine.stepCefrPlacement(1)" class="px-4 py-2 rounded-xl text-xs font-extrabold bg-slate-900 dark:bg-slate-700 text-white cursor-pointer">Câu tiếp →</button>`
                            : ''
                        }
                        <button type="button" id="btnSubmitCefrPlacement" onclick="PersonalizedRoadmapEngine.submitCefrPlacement()" class="px-4 py-2 rounded-xl text-xs font-extrabold bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer">Nộp định bậc ✓</button>
                    </div>
                </div>
            </div>`;
    },

    closeCefrSrsReviewModal() {
        if (this._cefrSrsEscHandler) {
            document.removeEventListener('keydown', this._cefrSrsEscHandler);
            this._cefrSrsEscHandler = null;
        }
        const el = document.getElementById('cefrSrsReviewModal');
        if (el) el.remove();
        document.body.style.overflow = '';
    },

    openCefrSrsReviewModal(includeFuture = false) {
        this.closeCefrSrsReviewModal();
        const now = Date.now();
        const items = this.getCefrSrsWrongBank()
            .filter(e => e && !e.mastered && (includeFuture || Number(e.nextReviewAt || 0) <= now))
            .sort((a, b) => Number(a.nextReviewAt || 0) - Number(b.nextReviewAt || 0))
            .slice(0, 15);
        if (!items.length) {
            if (typeof showToast === 'function') showToast('✨ Hiện chưa có câu sai CEFR đến hạn ôn.');
            return false;
        }
        this._cefrSrsState = {
            items,
            idx: 0,
            chosenIdx: null,
            clearedKeys: [],
            wrongItems: [],
            done: false
        };
        document.body.style.overflow = 'hidden';
        this._cefrSrsEscHandler = (e) => {
            if (e.key === 'Escape') this.closeCefrSrsReviewModal();
        };
        document.addEventListener('keydown', this._cefrSrsEscHandler);
        this._renderCefrSrsReviewModal();
        return true;
    },

    pickCefrSrsOption(optIdx) {
        const st = this._cefrSrsState;
        if (!st || st.done || st.chosenIdx !== null) return;
        const item = st.items[st.idx];
        if (!item) return;
        st.chosenIdx = Number(optIdx);
        if (st.chosenIdx === Number(item.answerIndex)) {
            st.clearedKeys.push(item.key);
        } else {
            st.wrongItems.push(item);
        }
        this._renderCefrSrsReviewModal();
    },

    nextCefrSrsCard() {
        const st = this._cefrSrsState;
        if (!st || st.done) return;
        if (st.idx < st.items.length - 1) {
            st.idx += 1;
            st.chosenIdx = null;
        } else {
            st.done = true;
            this.recordCefrSrsOutcomes(st.wrongItems, st.clearedKeys);
            this.renderRoadmapView();
        }
        this._renderCefrSrsReviewModal();
    },

    _renderCefrSrsReviewModal() {
        if (typeof document === 'undefined' || !this._cefrSrsState) return;
        let modal = document.getElementById('cefrSrsReviewModal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'cefrSrsReviewModal';
            modal.className = 'fixed inset-0 z-[9600] bg-slate-900/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5';
            document.body.appendChild(modal);
        }

        const st = this._cefrSrsState;
        if (st.done) {
            modal.innerHTML = `
                <div class="w-full max-w-md rounded-[22px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl p-6 text-center space-y-4">
                    <div class="text-3xl">🔁</div>
                    <h3 class="text-lg font-black text-slate-900 dark:text-white">Hoàn thành phiên ôn SRS CEFR</h3>
                    <p class="text-xs text-slate-600 dark:text-slate-300">Đúng <strong>${st.clearedKeys.length}/${st.items.length}</strong> câu (giãn lịch 1 → 3 → 7 ngày) · Còn sai ${st.wrongItems.length} câu sẽ ưu tiên nhắc lại ngay.</p>
                    <button type="button" onclick="PersonalizedRoadmapEngine.closeCefrSrsReviewModal()" class="w-full py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-extrabold cursor-pointer">Hoàn tất</button>
                </div>`;
            return;
        }

        const item = st.items[st.idx];
        const LETTERS = ['A', 'B', 'C', 'D'];
        const answered = st.chosenIdx !== null;
        const isOk = answered && st.chosenIdx === Number(item.answerIndex);

        modal.innerHTML = `
            <div class="w-full max-w-xl rounded-[22px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl p-5 sm:p-6 space-y-4 max-h-[90vh] overflow-y-auto">
                <div class="flex items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                    <div class="flex items-center gap-2">
                        <span class="px-2.5 py-1 rounded-full bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 text-xs font-extrabold">Ôn SRS CEFR · ${st.idx + 1}/${st.items.length}</span>
                        <span class="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-[11px] font-bold">${this._escArenaHtml(item.level)} · Chuỗi đúng ${Number(item.streak || 0)}/4</span>
                    </div>
                    <button type="button" onclick="PersonalizedRoadmapEngine.closeCefrSrsReviewModal()" class="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 font-bold cursor-pointer">✕</button>
                </div>
                ${item.passage ? `<div class="rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-3 text-xs leading-relaxed">${this._escArenaHtml(item.passage)}</div>` : ''}
                <div class="text-sm font-bold text-slate-900 dark:text-white">${this._escArenaHtml(item.stem)}</div>
                <div class="space-y-2">
                    ${(item.options || []).map((opt, oIdx) => {
                        let cls = 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50';
                        if (answered) {
                            if (oIdx === Number(item.answerIndex)) cls = 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 font-bold text-emerald-900 dark:text-emerald-200';
                            else if (oIdx === st.chosenIdx) cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-200';
                        }
                        return `<button type="button" data-srs-opt="${oIdx}" ${answered ? 'disabled' : ''} onclick="PersonalizedRoadmapEngine.pickCefrSrsOption(${oIdx})" class="w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm cursor-pointer flex gap-2 ${cls}">
                            <span class="font-black">${LETTERS[oIdx]}.</span>
                            <span>${this._escArenaHtml(opt)}</span>
                        </button>`;
                    }).join('')}
                </div>
                ${answered ? `
                    <div class="rounded-xl p-3 text-xs ${isOk ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200' : 'bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200'}">
                        <strong>${isOk ? '✓ Chính xác! Giãn lịch SRS.' : '✕ Chưa đúng — giữ ôn lại.'}</strong>
                        ${item.explanationVi ? `<div class="mt-1">${this._escArenaHtml(item.explanationVi)}</div>` : ''}
                    </div>
                    <button type="button" id="btnNextCefrSrsCard" onclick="PersonalizedRoadmapEngine.nextCefrSrsCard()" class="w-full py-2.5 rounded-xl bg-slate-900 dark:bg-teal-600 text-white text-xs font-extrabold cursor-pointer">
                        ${st.idx < st.items.length - 1 ? 'Thẻ tiếp theo →' : 'Hoàn tất phiên ôn ✓'}
                    </button>
                ` : ''}
            </div>`;
    },

    _renderCefr4SkillChartHtml() {
        const { skills, weakest } = this.getCefrGlobalFourSkillStats();
        const cx = 90;
        const cy = 90;
        const rMax = 56;
        const minVis = 0.14;
        const dirs = [[0, -1], [1, 0], [0, 1], [-1, 0]];
        const polyPts = skills.map((s, i) => {
            const ratio = Math.max(minVis, s.pct / 100);
            const x = Math.round(cx + dirs[i][0] * rMax * ratio);
            const y = Math.round(cy + dirs[i][1] * rMax * ratio);
            return `${x},${y}`;
        }).join(' ');
        const outerPoly = dirs.map(d => `${cx + d[0] * rMax},${cy + d[1] * rMax}`).join(' ');
        const midPoly = dirs.map(d => `${Math.round(cx + d[0] * rMax * 0.5)},${Math.round(cy + d[1] * rMax * 0.5)}`).join(' ');

        const barsHtml = skills.map(s => `
            <div data-cefr-skill-bar="${s.key}" class="space-y-1">
                <div class="flex items-center justify-between text-[11px] font-bold">
                    <span class="text-slate-700 dark:text-slate-200">${s.label}</span>
                    <span class="tabular-nums text-slate-900 dark:text-white">${s.pct}% <span class="text-[10px] font-normal text-slate-400">(${s.done}/${s.total})</span></span>
                </div>
                <div class="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                    <div class="h-full rounded-full" style="width:${s.pct}%;background:${s.color}"></div>
                </div>
            </div>`).join('');

        return `
            <div id="cefr4SkillChartCard" class="rm-card" style="padding:16px">
                <div class="flex items-center justify-between gap-2 mb-3">
                    <div class="flex items-center gap-2.5">
                        <div class="w-9 h-9 rounded-xl bg-teal-50 dark:bg-teal-950/50 text-teal-600 dark:text-teal-300 border border-teal-200 dark:border-teal-800 flex items-center justify-center shrink-0">
                            <i class="fa-solid fa-chart-pie text-xs"></i>
                        </div>
                        <div>
                            <div class="text-sm font-extrabold text-slate-900 dark:text-white">Biểu đồ 4 Kỹ năng CEFR</div>
                            <div class="text-[11px] text-slate-500 dark:text-slate-400">Ưu tiên bù: <strong>${weakest ? weakest.label : 'Nghe'}</strong></div>
                        </div>
                    </div>
                </div>
                <div class="flex flex-col sm:flex-row items-center gap-4">
                    <svg viewBox="-36 0 252 180" class="w-44 h-36 shrink-0" aria-label="Biểu đồ radar 4 kỹ năng CEFR">
                        <polygon points="${outerPoly}" fill="none" stroke="rgba(148,163,184,0.45)" stroke-width="1"></polygon>
                        <polygon points="${midPoly}" fill="none" stroke="rgba(148,163,184,0.3)" stroke-width="1" stroke-dasharray="3 2"></polygon>
                        <line x1="${cx}" y1="${cy - rMax}" x2="${cx}" y2="${cy + rMax}" stroke="rgba(148,163,184,0.35)" stroke-width="1"></line>
                        <line x1="${cx - rMax}" y1="${cy}" x2="${cx + rMax}" y2="${cy}" stroke="rgba(148,163,184,0.35)" stroke-width="1"></line>
                        <polygon points="${polyPts}" fill="rgba(13,148,136,0.24)" stroke="#0d9488" stroke-width="2"></polygon>
                        <text x="90" y="20" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">Nghe ${skills[0].pct}%</text>
                        <text x="150" y="94" text-anchor="start" font-size="10" font-weight="800" fill="currentColor">Nói ${skills[1].pct}%</text>
                        <text x="90" y="168" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">Đọc ${skills[2].pct}%</text>
                        <text x="30" y="94" text-anchor="end" font-size="10" font-weight="800" fill="currentColor">Viết ${skills[3].pct}%</text>
                    </svg>
                    <div class="flex-1 w-full space-y-2.5">${barsHtml}</div>
                </div>
            </div>`;
    },

    _renderCefrSrsCardHtml() {
        const now = Date.now();
        const bank = this.getCefrSrsWrongBank();
        const active = bank.filter(e => e && !e.mastered);
        const due = active.filter(e => Number(e.nextReviewAt || 0) <= now).length;
        const mastered = bank.filter(e => e && e.mastered).length;
        const pl = this.getCefrPlacementResult();

        return `
            <div id="cefrSrsWrongCard" class="rm-card space-y-3" style="padding:16px">
                <div class="flex items-start justify-between gap-2">
                    <div class="flex items-center gap-2.5">
                        <div class="w-9 h-9 rounded-xl bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-300 border border-rose-200 dark:border-rose-800 flex items-center justify-center shrink-0">
                            <i class="fa-solid fa-repeat text-xs"></i>
                        </div>
                        <div>
                            <div class="text-sm font-extrabold text-slate-900 dark:text-white">Sổ Câu Sai CEFR (SRS 1–3–7)</div>
                            <div class="text-[11px] text-slate-500 dark:text-slate-400">${pl ? `Đã định bậc: <strong>${this._escArenaHtml(pl.placedLevel)}</strong> (${pl.totalCorrect}/${pl.totalQuestions})` : 'Chưa làm bài Định bậc A1→C2'}</div>
                        </div>
                    </div>
                    <span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">Đã sạch: ${mastered}</span>
                </div>
                <div class="grid grid-cols-3 gap-2 text-center">
                    <div class="rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700 py-2 px-2">
                        <div class="text-[10px] font-bold text-slate-500">Đang nợ</div>
                        <div id="cefrSrsActiveCount" class="text-sm font-black text-slate-900 dark:text-white">${active.length}</div>
                    </div>
                    <div class="rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700 py-2 px-2">
                        <div class="text-[10px] font-bold text-slate-500">Đến hạn</div>
                        <div id="cefrSrsDueCount" class="text-sm font-black ${due > 0 ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600'}">${due}</div>
                    </div>
                    <div class="rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700 py-2 px-2">
                        <div class="text-[10px] font-bold text-slate-500">Định bậc</div>
                        <div id="cefrPlacementLevelBadge" class="text-sm font-black text-teal-600 dark:text-teal-400">${pl ? this._escArenaHtml(pl.placedLevel) : 'A1'}</div>
                    </div>
                </div>
                <div class="flex flex-wrap gap-2">
                    <button type="button" id="btnStartCefrSrsReview" onclick="PersonalizedRoadmapEngine.openCefrSrsReviewModal(${due === 0 && active.length > 0})" ${active.length === 0 ? 'disabled' : ''} class="flex-1 py-2 px-3 rounded-xl text-xs font-extrabold transition ${active.length === 0 ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed' : 'bg-slate-900 hover:bg-slate-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white cursor-pointer'}">
                        ${due > 0 ? `Ôn ngay ${due} câu sai CEFR` : active.length > 0 ? `Ôn sớm ${active.length} câu CEFR` : 'Chưa có câu sai CEFR'}
                    </button>
                    <button type="button" onclick="PersonalizedRoadmapEngine.openCefrPlacementModal()" class="py-2 px-3 rounded-xl text-xs font-bold os-btn-secondary cursor-pointer">
                        ${pl ? 'Định bậc lại' : 'Test nhảy bậc'}
                    </button>
                </div>
            </div>`;
    },

    evaluateCefrCapstone(exam, answersMap = {}) {
        if (!exam) return { correct: 0, total: 0, acc: 0, sections: {}, wrongItems: [], clearedKeys: [] };
        const level = exam.level || 'A1';
        const sections = {
            reading: { correct: 0, total: 0 },
            useOfEnglish: { correct: 0, total: 0 },
            listening: { correct: 0, total: 0 }
        };
        const wrongItems = [];
        const clearedKeys = [];

        const scoreQuestion = (q, secKey, passageText = '') => {
            if (!q) return;
            sections[secKey].total += 1;
            const picked = answersMap ? answersMap[q.id] : undefined;
            if (picked === q.answerIndex) {
                sections[secKey].correct += 1;
                if (q.id) clearedKeys.push(q.id);
            } else {
                wrongItems.push({
                    key: q.id,
                    level,
                    skill: secKey === 'useOfEnglish' ? 'grammar' : secKey,
                    stem: q.stem || '',
                    passage: passageText || '',
                    options: Array.isArray(q.options) ? q.options : [],
                    answerIndex: Number(q.answerIndex || 0),
                    explanationVi: q.explanationVi || ''
                });
            }
        };

        (exam.readingPassages || []).forEach(p => {
            (p?.questions || []).forEach(q => scoreQuestion(q, 'reading', p.text || ''));
        });
        (exam.useOfEnglish || []).forEach(q => scoreQuestion(q, 'useOfEnglish', ''));
        const listenText = Array.isArray(exam.listening?.scriptLines) ? exam.listening.scriptLines.join(' ') : '';
        (exam.listening?.questions || []).forEach(q => scoreQuestion(q, 'listening', listenText));

        const total = sections.reading.total + sections.useOfEnglish.total + sections.listening.total;
        const correct = sections.reading.correct + sections.useOfEnglish.correct + sections.listening.correct;
        const acc = total > 0 ? Math.round((correct / total) * 100) : 0;
        return { correct, total, acc, sections, wrongItems, clearedKeys };
    },

    closeCefrCapstoneModal() {
        if (this._cefrCapTimer) {
            clearInterval(this._cefrCapTimer);
            this._cefrCapTimer = null;
        }
        if (this._cefrCapEscHandler) {
            document.removeEventListener('keydown', this._cefrCapEscHandler);
            this._cefrCapEscHandler = null;
        }
        try {
            if (typeof window !== 'undefined' && window.speechSynthesis) {
                window.speechSynthesis.cancel();
            }
        } catch (e) {}
        const modal = document.getElementById('cefrCapstoneModal');
        if (modal) modal.remove();
        document.body.style.overflow = '';
    },

    async openCefrCapstoneModal(stageNum = 1, minPct = 75) {
        this.closeCefrCapstoneModal();
        const stNum = Math.min(6, Math.max(1, Number(stageNum) || 1));
        const lvl = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'][stNum - 1] || 'A1';
        if (!this._cefrCapstoneBank) {
            try {
                const res = await fetch('/assets/cefr/capstone_bank.json');
                if (res && res.ok) this._cefrCapstoneBank = await res.json();
            } catch (e) {}
        }
        const exam = this._cefrCapstoneBank?.exams?.[lvl];
        if (!exam) {
            if (typeof showToast === 'function') showToast(`⚠️ Chưa tải được đề Capstone CEFR ${lvl}.`);
            return false;
        }

        this._cefrCapState = {
            stageNum: stNum,
            level: lvl,
            minPct: Number(minPct || exam.minPassPct || 75),
            exam,
            tab: 'reading',
            answers: {},
            showTranscript: false,
            remainingSec: (Number(exam.durationMinutes) || 15) * 60,
            result: null
        };
        document.body.style.overflow = 'hidden';
        this._cefrCapTimer = setInterval(() => {
            if (!this._cefrCapState || this._cefrCapState.result) return;
            this._cefrCapState.remainingSec = Math.max(0, this._cefrCapState.remainingSec - 1);
            const tEl = document.getElementById('cefrCapTimerLabel');
            if (tEl) {
                const mm = String(Math.floor(this._cefrCapState.remainingSec / 60)).padStart(2, '0');
                const ss = String(this._cefrCapState.remainingSec % 60).padStart(2, '0');
                tEl.textContent = `${mm}:${ss}`;
            }
            if (this._cefrCapState.remainingSec === 0) {
                this.submitCefrCapstone();
            }
        }, 1000);
        this._cefrCapEscHandler = (e) => {
            if (e.key === 'Escape') this.closeCefrCapstoneModal();
        };
        document.addEventListener('keydown', this._cefrCapEscHandler);
        this._renderCefrCapstoneModal();
        return true;
    },

    setCefrCapstoneTab(tab) {
        if (!this._cefrCapState) return;
        this._cefrCapState.tab = ['reading', 'useOfEnglish', 'listening'].includes(tab) ? tab : 'reading';
        this._renderCefrCapstoneModal();
    },

    toggleCefrCapstoneTranscript() {
        if (!this._cefrCapState) return;
        this._cefrCapState.showTranscript = !this._cefrCapState.showTranscript;
        this._renderCefrCapstoneModal();
    },

    selectCefrCapstoneOption(qId, optIdx) {
        if (!this._cefrCapState || this._cefrCapState.result) return;
        this._cefrCapState.answers[qId] = Number(optIdx);
        this._renderCefrCapstoneModal();
    },

    playCefrCapstoneAudio() {
        const st = this._cefrCapState;
        const lines = st?.exam?.listening?.scriptLines;
        if (!Array.isArray(lines) || !lines.length) return;
        try {
            if (typeof window !== 'undefined' && window.speechSynthesis && typeof SpeechSynthesisUtterance === 'function') {
                window.speechSynthesis.cancel();
                const utt = new SpeechSynthesisUtterance(lines.join(' '));
                utt.lang = st.stageNum >= 4 ? 'en-GB' : 'en-US';
                utt.rate = st.stageNum <= 2 ? 0.92 : 1.0;
                window.speechSynthesis.speak(utt);
                if (typeof showToast === 'function') showToast('🔊 Đang phát đoạn nghe Capstone CEFR...');
                return;
            }
        } catch (e) {}
        this._cefrCapState.showTranscript = true;
        this._renderCefrCapstoneModal();
    },

    submitCefrCapstone() {
        const st = this._cefrCapState;
        if (!st || st.result) return null;
        if (this._cefrCapTimer) {
            clearInterval(this._cefrCapTimer);
            this._cefrCapTimer = null;
        }
        const res = this.evaluateCefrCapstone(st.exam, st.answers);
        st.result = res;
        st.showTranscript = true;

        if (res.wrongItems.length || res.clearedKeys.length) {
            this.recordCefrSrsOutcomes(res.wrongItems, res.clearedKeys);
        }

        const total = res.total || 18;
        const passed = res.acc >= st.minPct;
        this.saveCefrCapstoneScore(st.stageNum, res.acc);
        if (passed) {
            this.passStageCheck(st.stageNum, 'cefr');
        } else if (typeof showToast === 'function') {
            showToast(`⚠️ Capstone CEFR ${st.level} chưa đạt (${res.correct}/${total} · ${res.acc}% < chuẩn ${st.minPct}%). Câu sai đã lưu vào SRS CEFR.`);
        }
        this._renderCefrCapstoneModal();
        return res;
    },

    _renderCefrCapstoneModal() {
        if (typeof document === 'undefined' || !this._cefrCapState) return;
        let modal = document.getElementById('cefrCapstoneModal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'cefrCapstoneModal';
            modal.className = 'fixed inset-0 z-[9600] bg-slate-900/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5';
            document.body.appendChild(modal);
        }

        const st = this._cefrCapState;
        const exam = st.exam;
        const LETTERS = ['A', 'B', 'C', 'D'];
        const mm = String(Math.floor(st.remainingSec / 60)).padStart(2, '0');
        const ss = String(st.remainingSec % 60).padStart(2, '0');
        const answeredCount = Object.keys(st.answers).length;
        const totalQuestions = 18;

        const renderQuestion = (q) => {
            const picked = st.answers[q.id];
            const isSub = !!st.result;
            return `
                <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60 p-3.5 space-y-2" data-cap-q="${this._escArenaHtml(q.id)}">
                    <div class="text-sm font-bold text-slate-900 dark:text-white">${this._escArenaHtml(q.stem)}</div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        ${(q.options || []).map((opt, oIdx) => {
                            let cls = 'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/40 text-slate-800 dark:text-slate-200';
                            if (isSub) {
                                if (oIdx === q.answerIndex) cls = 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 font-bold';
                                else if (picked === oIdx) cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-200';
                            } else if (picked === oIdx) {
                                cls = 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-900 dark:text-indigo-200 font-bold';
                            }
                            return `<button type="button" ${isSub ? 'disabled' : ''} data-cap-opt="${oIdx}" onclick="PersonalizedRoadmapEngine.selectCefrCapstoneOption('${this._escArenaHtml(q.id)}', ${oIdx})" class="text-left px-3 py-2 rounded-xl border text-xs sm:text-sm cursor-pointer flex gap-2 ${cls}">
                                <span class="font-black">${LETTERS[oIdx]}.</span>
                                <span>${this._escArenaHtml(opt)}</span>
                            </button>`;
                        }).join('')}
                    </div>
                    ${isSub && q.explanationVi ? `<div class="text-xs text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-900/60 rounded-lg px-2.5 py-1.5">💡 ${this._escArenaHtml(q.explanationVi)}</div>` : ''}
                </div>`;
        };

        let bodyHtml = '';
        if (st.tab === 'reading') {
            bodyHtml = (exam.readingPassages || []).map(p => `
                <div class="space-y-3">
                    <div class="rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-4 space-y-1.5">
                        <div class="text-xs font-extrabold text-indigo-600 dark:text-indigo-300">${this._escArenaHtml(p.topic)} · ${this._escArenaHtml(p.title)}</div>
                        <p class="text-sm leading-relaxed text-slate-800 dark:text-slate-200">${this._escArenaHtml(p.text)}</p>
                    </div>
                    ${(p.questions || []).map(renderQuestion).join('')}
                </div>`).join('<hr class="border-slate-200 dark:border-slate-800">');
        } else if (st.tab === 'useOfEnglish') {
            bodyHtml = `<div class="space-y-3">${(exam.useOfEnglish || []).map(renderQuestion).join('')}</div>`;
        } else {
            const linesHtml = (exam.listening?.scriptLines || []).map(l => `<p class="text-xs leading-relaxed text-slate-700 dark:text-slate-300">${this._escArenaHtml(l)}</p>`).join('');
            bodyHtml = `
                <div class="space-y-3">
                    <div class="rounded-xl bg-teal-50/70 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-800 p-4 flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <div class="text-xs font-extrabold text-teal-800 dark:text-teal-200">${this._escArenaHtml(exam.listening?.title || 'CEFR Listening')}</div>
                            <div class="text-[11px] text-teal-700 dark:text-teal-300">Nghe đoạn hội thoại chuẩn ${st.level} rồi chọn đáp án bên dưới.</div>
                        </div>
                        <div class="flex gap-2">
                            <button type="button" onclick="PersonalizedRoadmapEngine.playCefrCapstoneAudio()" class="px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-extrabold cursor-pointer">🔊 Phát Audio</button>
                            <button type="button" onclick="PersonalizedRoadmapEngine.toggleCefrCapstoneTranscript()" class="px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-teal-300 dark:border-teal-700 text-xs font-bold cursor-pointer">${st.showTranscript ? 'Ẩn lời thoại' : 'Xem lời thoại'}</button>
                        </div>
                    </div>
                    ${st.showTranscript ? `<div class="rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-3.5 space-y-1.5">${linesHtml}</div>` : ''}
                    ${(exam.listening?.questions || []).map(renderQuestion).join('')}
                </div>`;
        }

        const resBanner = st.result ? (() => {
            const pass = st.result.acc >= st.minPct;
            return `
                <div id="cefrCapstoneResultBanner" class="rounded-2xl p-4 border ${pass ? 'border-emerald-300 bg-emerald-50 dark:bg-emerald-950/40' : 'border-rose-300 bg-rose-50 dark:bg-rose-950/40'} space-y-2">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <div class="text-sm font-black ${pass ? 'text-emerald-800 dark:text-emerald-200' : 'text-rose-800 dark:text-rose-200'}">
                            ${pass ? `🎓 Đạt chuẩn Capstone ${st.level}! Mở khóa Chương kế tiếp.` : `⚠️ Chưa đạt chuẩn ${st.minPct}% (${st.result.acc}%). Câu sai đã vào Sổ SRS CEFR.`}
                        </div>
                        <span class="text-sm font-black">${st.result.correct}/${st.result.total} (${st.result.acc}%)</span>
                    </div>
                    <div class="flex flex-wrap gap-3 text-xs font-bold text-slate-700 dark:text-slate-200">
                        <span>Đọc hiểu: ${st.result.sections.reading.correct}/${st.result.sections.reading.total}</span>
                        <span>Ngữ pháp &amp; Từ: ${st.result.sections.useOfEnglish.correct}/${st.result.sections.useOfEnglish.total}</span>
                        <span>Nghe: ${st.result.sections.listening.correct}/${st.result.sections.listening.total}</span>
                    </div>
                </div>`;
        })() : '';

        const tabBtn = (key, label) => {
            const act = st.tab === key;
            return `<button type="button" data-cap-tab="${key}" onclick="PersonalizedRoadmapEngine.setCefrCapstoneTab('${key}')" class="px-3.5 py-2 rounded-xl text-xs cursor-pointer transition ${act ? 'font-extrabold bg-slate-900 text-white dark:bg-indigo-600' : 'font-bold bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'}">${label}</button>`;
        };

        modal.innerHTML = `
            <div class="w-full max-w-3xl rounded-[22px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl p-5 sm:p-6 space-y-4 max-h-[92vh] flex flex-col">
                <div class="flex items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3 shrink-0">
                    <div>
                        <div class="flex items-center gap-2">
                            <span class="px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-extrabold">Capstone CEFR ${this._escArenaHtml(st.level)}</span>
                            <span class="text-[11px] font-bold text-slate-500">Đề chuẩn CEFR độc lập (0% TOEIC)</span>
                        </div>
                        <h3 class="text-base font-black text-slate-900 dark:text-white mt-0.5">${this._escArenaHtml(exam.title)}</h3>
                    </div>
                    <div class="flex items-center gap-2 shrink-0">
                        <span id="cefrCapTimerLabel" class="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-black tabular-nums">${mm}:${ss}</span>
                        <button type="button" onclick="PersonalizedRoadmapEngine.closeCefrCapstoneModal()" class="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 font-bold cursor-pointer">✕</button>
                    </div>
                </div>

                ${resBanner}

                <div class="flex flex-wrap items-center gap-2 shrink-0">
                    ${tabBtn('reading', '1. Đọc hiểu CEFR (8c)')}
                    ${tabBtn('useOfEnglish', '2. Ngữ pháp & Từ (6c)')}
                    ${tabBtn('listening', '3. Nghe ngữ cảnh (4c)')}
                </div>

                <div class="flex-1 overflow-y-auto space-y-4 pr-1">${bodyHtml}</div>

                <div class="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100 dark:border-slate-800 shrink-0">
                    <span class="text-xs text-slate-500">Đã trả lời ${answeredCount}/${totalQuestions} câu · Chuẩn qua: ${st.minPct}%</span>
                    <div class="flex gap-2">
                        <button type="button" onclick="PersonalizedRoadmapEngine.closeCefrCapstoneModal()" class="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer">Đóng</button>
                        ${!st.result ? `<button type="button" id="btnSubmitCefrCapstone" onclick="PersonalizedRoadmapEngine.submitCefrCapstone()" class="px-5 py-2 rounded-xl text-xs font-extrabold bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer">Nộp Capstone ${this._escArenaHtml(st.level)} ✓</button>` : ''}
                    </div>
                </div>
            </div>`;
    },

    closeWeakestPartSummary() {
        const existing = document.getElementById('toeicResultSummaryModal');
        if (existing) existing.remove();
        if (this._summaryEscHandler) {
            document.removeEventListener('keydown', this._summaryEscHandler);
            this._summaryEscHandler = null;
        }
    },

    startWeakestPartDrill(partNum) {
        this.closeWeakestPartSummary();
        const p = Number(partNum) || 5;
        if (p >= 1 && p <= 4) {
            if (window.ToeicListeningWorkstation && typeof window.ToeicListeningWorkstation.open === 'function') {
                window.ToeicListeningWorkstation.open({
                    type: `part${p}`,
                    part: p,
                    mode: 'practice',
                    count: 15,
                    title: `Vá lỗ hổng · TOEIC Listening Part ${p}`
                });
            }
            return;
        }
        if (p >= 5 && p <= 7) {
            if (window.ToeicReadingWorkstation && typeof window.ToeicReadingWorkstation.open === 'function') {
                window.ToeicReadingWorkstation.open({
                    part: p,
                    count: 15,
                    title: `Vá lỗ hổng · TOEIC Reading Part ${p}`
                });
            }
        }
    },

    _pickWeakestPart(partStats) {
        const rows = Object.values(partStats || {})
            .filter(p => p && Number(p.total) > 0)
            .sort((a, b) => Number(a.part) - Number(b.part));
        if (!rows.length) return { rows, weakest: null };
        let weakest = rows[0];
        rows.forEach(r => {
            const rWrong = Number(r.wrong || 0);
            const wWrong = Number(weakest.wrong || 0);
            const rAcc = Number(r.correct || 0) / Math.max(1, Number(r.total));
            const wAcc = Number(weakest.correct || 0) / Math.max(1, Number(weakest.total));
            if (rWrong > wWrong || (rWrong === wWrong && rAcc < wAcc)) {
                weakest = r;
            }
        });
        return { rows, weakest };
    },

    showWeakestPartSummary(summary = {}) {
        this.closeWeakestPartSummary();
        const esc = s => String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
        const { rows, weakest } = this._pickWeakestPart(summary.partStats);
        if (!rows.length) return;

        const targetPart = weakest ? Number(weakest.part) : 5;
        const total = Number(summary.total || 0);
        const correct = Number(summary.correct || 0);
        const accPct = total > 0 ? Math.round((correct / total) * 100) : 0;
        const scoreHeadline = summary.skill === 'FULL' && summary.totalScore !== undefined
            ? `<div class="text-2xl font-black text-emerald-400">${Number(summary.totalScore)}<span class="text-sm font-bold text-slate-400">/990 điểm</span></div>
               <div class="text-xs text-slate-300 mt-1">LC ${Number(summary.lcScaled || 0)}/495 · RC ${Number(summary.rcScaled || 0)}/495 · Đúng ${correct}/${total} (${accPct}%)</div>`
            : `<div class="text-2xl font-black text-emerald-400">${correct}/${total} <span class="text-sm font-bold text-slate-400">câu đúng (${accPct}%)</span></div>`;

        const partCardsHtml = rows.map(r => {
            const pAcc = r.total > 0 ? Math.round((r.correct / r.total) * 100) : 0;
            const isWeakest = weakest && Number(r.part) === Number(weakest.part) && Number(r.wrong) > 0;
            return `<div class="rounded-xl px-3 py-2 border ${isWeakest ? 'border-rose-500/70 bg-rose-500/10' : 'border-slate-700/80 bg-slate-800/70'} flex items-center justify-between gap-2 text-xs">
                <span class="font-extrabold ${isWeakest ? 'text-rose-300' : 'text-slate-200'}">Part ${Number(r.part)}${isWeakest ? ' · Sai nhiều nhất' : ''}</span>
                <span class="font-bold ${isWeakest ? 'text-rose-300' : 'text-slate-300'}">${Number(r.correct)}/${Number(r.total)} (${pAcc}% · sai ${Number(r.wrong)})</span>
            </div>`;
        }).join('');

        const ctaLabel = weakest && Number(weakest.wrong) > 0
            ? `🎯 Vá ngay Part ${targetPart} (sai ${Number(weakest.wrong)}/${Number(weakest.total)} câu)`
            : `✨ 0 lỗi! Luyện nâng cao Part ${targetPart}`;
        const srsSkill = summary.skill === 'LC' ? 'LC' : 'RC';
        const now = Date.now();
        const dueSrsCount = this.getToeicSrsWrongBank()
            .filter(e => e && !e.mastered && String(e.skill || 'RC').toUpperCase() === srsSkill && Number(e.nextReviewAt || 0) <= now).length;
        const srsBtnHtml = dueSrsCount > 0
            ? `<button type="button" id="btnOpenSrsFromSummary" class="py-2.5 px-3.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/40 text-rose-200 font-bold text-xs cursor-pointer">🔁 Ôn ${dueSrsCount} câu sai SRS</button>`
            : '';

        const modal = document.createElement('div');
        modal.id = 'toeicResultSummaryModal';
        modal.className = 'fixed inset-0 z-[10050] bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4';
        modal.innerHTML = `<div class="w-full max-w-lg rounded-2xl bg-slate-900 border border-slate-700/80 shadow-2xl p-5 text-slate-100">
            <div class="flex items-start justify-between gap-3">
                <div>
                    <div class="text-[11px] font-bold uppercase tracking-wider text-teal-400">Tổng kết theo từng Part</div>
                    <h3 class="text-base font-extrabold text-white mt-0.5">${esc(summary.title || 'Kết quả luyện thi TOEIC')}</h3>
                </div>
                <button type="button" id="btnCloseWeakestSummaryTop" class="text-slate-400 hover:text-white text-sm px-2 py-1 rounded-lg cursor-pointer" aria-label="Đóng">✕</button>
            </div>
            <div class="mt-3 p-3 rounded-xl bg-slate-800/60 border border-slate-700/60">${scoreHeadline}</div>
            <div class="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">${partCardsHtml}</div>
            <div class="mt-4 flex flex-col sm:flex-row gap-2">
                <button type="button" id="btnRemediateWeakestPart" data-weakest-part="${targetPart}" class="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-400 hover:to-emerald-400 text-slate-950 font-extrabold text-xs shadow-lg cursor-pointer">${ctaLabel}</button>
                ${srsBtnHtml}
                <button type="button" id="btnCloseWeakestSummary" class="py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 font-bold text-xs cursor-pointer">Đóng</button>
            </div>
        </div>`;

        modal.addEventListener('click', ev => {
            if (ev.target === modal) this.closeWeakestPartSummary();
        });
        document.body.appendChild(modal);

        const btnRemediate = modal.querySelector('#btnRemediateWeakestPart');
        if (btnRemediate) btnRemediate.addEventListener('click', () => this.startWeakestPartDrill(targetPart));
        const btnSrs = modal.querySelector('#btnOpenSrsFromSummary');
        if (btnSrs) btnSrs.addEventListener('click', () => this.startToeicSrsReview(srsSkill, false));
        const btnClose = modal.querySelector('#btnCloseWeakestSummary');
        if (btnClose) btnClose.addEventListener('click', () => this.closeWeakestPartSummary());
        const btnCloseTop = modal.querySelector('#btnCloseWeakestSummaryTop');
        if (btnCloseTop) btnCloseTop.addEventListener('click', () => this.closeWeakestPartSummary());

        this._summaryEscHandler = ev => {
            if (ev.key === 'Escape') this.closeWeakestPartSummary();
        };
        document.addEventListener('keydown', this._summaryEscHandler);
    },

    async handleWorkstationComplete(nodeId, correct, total, meta = {}) {
        if (!nodeId) return false;
        if (nodeId === '__toeic_srs_lc__' || nodeId === '__toeic_srs_rc__') {
            if (typeof showToast === 'function') {
                showToast(`🔁 Hoàn thành ôn Sổ câu sai SRS (${correct}/${total} câu đúng)!`);
            }
            this.renderToeicD1Analytics();
            return true;
        }
        if (nodeId === '__full_mock_lc__' || nodeId === '__full_mock_rc__') {
            this._activeFullMock = this._activeFullMock || this._loadActiveFullMock();
        }
        if (nodeId === '__full_mock_lc__' && this._activeFullMock) {
            const m = this._activeFullMock;
            const lcScaled = (window.ListeningDatabaseV2 && typeof window.ListeningDatabaseV2.calculateScore === 'function')
                ? Number(window.ListeningDatabaseV2.calculateScore(correct).scaledScore || 5)
                : Math.min(495, Math.max(5, Math.round((correct / Math.max(1, total || 100)) * 495)));
            m.lcCorrect = correct;
            m.lcTotal = total || 100;
            m.lcScaled = lcScaled;
            m.lcPartStats = meta && meta.partStats ? meta.partStats : null;
            this._saveActiveFullMock(m);
            if (window.ToeicListeningWorkstation && typeof window.ToeicListeningWorkstation.close === 'function') {
                window.ToeicListeningWorkstation.close();
            }
            if (typeof showToast === 'function') {
                showToast(`✅ Xong Listening (${correct}/${m.lcTotal} · ~${lcScaled}/495đ). Chuyển sang Phần 2/2: 100 Câu Reading (75p)!`);
            }
            const pack = m.lazyTestId ? await this._getLazyTestPack(m.lazyTestId) : null;
            if (window.ToeicReadingWorkstation && typeof window.ToeicReadingWorkstation.open === 'function') {
                window.ToeicReadingWorkstation.open({
                    part: 'full_rc',
                    testNum: m.testNum,
                    testNumber: m.testNum,
                    stageId: m.stageId,
                    count: 100,
                    customItems: pack ? pack.reading : null,
                    timeLimitSec: 75 * 60,
                    title: `${pack ? pack.title : 'Full Mock #' + m.testNum} · Phần 2/2: 100 Câu Reading (75p)`,
                    roadmapNodeId: '__full_mock_rc__'
                });
            }
            return true;
        }
        if (nodeId === '__full_mock_rc__' && this._activeFullMock) {
            const m = this._activeFullMock;
            const rcScaled = (window.ListeningDatabaseV2 && typeof window.ListeningDatabaseV2.calculateScore === 'function')
                ? Number(window.ListeningDatabaseV2.calculateScore(correct).scaledScore || 5)
                : Math.min(495, Math.max(5, Math.round((correct / Math.max(1, total || 100)) * 495)));
            const totalScore = Math.min(990, (m.lcScaled || 5) + rcScaled);
            const weakestSkill = (m.lcScaled || 0) < rcScaled ? 'Listening' : 'Reading';
            const allPartStats = {};
            [m.lcPartStats, meta && meta.partStats].forEach(src => {
                Object.values(src || {}).forEach(row => {
                    if (!row || !row.total) return;
                    const p = Number(row.part);
                    if (!allPartStats[p]) allPartStats[p] = { part: p, total: 0, correct: 0, wrong: 0 };
                    allPartStats[p].total += Number(row.total || 0);
                    allPartStats[p].correct += Number(row.correct || 0);
                    allPartStats[p].wrong += Number(row.wrong || 0);
                });
            });
            const { weakest: weakestPart } = this._pickWeakestPart(allPartStats);
            const uid = this.getActiveUser()?.id || 'guest';
            const histKey = 'toeic_exam_history_' + uid;
            try {
                const list = JSON.parse(localStorage.getItem(histKey) || '[]');
                const nextList = Array.isArray(list) ? list : [];
                nextList.unshift({
                    testNum: m.testNum,
                    lcCorrect: m.lcCorrect,
                    lcScore: m.lcScaled,
                    rcCorrect: correct,
                    rcScore: rcScaled,
                    totalScore,
                    weakestSkill,
                    weakestPart: weakestPart ? weakestPart.part : null,
                    date: new Date().toISOString()
                });
                localStorage.setItem(histKey, JSON.stringify(nextList.slice(0, 50)));
            } catch (e) {}
            if (m.roadmapNodeId) {
                const pct = Math.min(100, Math.round((totalScore / 990) * 100));
                this.saveNodeScore(m.roadmapNodeId, pct);
                if (totalScore >= (m.minScore || 0)) {
                    await this.markNodeComplete(m.roadmapNodeId, true);
                }
            }
            if (typeof showToast === 'function') {
                showToast(`🎯 Kết quả Full Mock #${m.testNum}: ${totalScore}/990 (LC ${m.lcScaled}/495 · RC ${rcScaled}/495) — Cần ưu tiên vá: ${weakestSkill}!`);
            }
            const totalLcQ = m.lcTotal || 100;
            const lcCorrect = m.lcCorrect || 0;
            const lcScaled = m.lcScaled || 5;
            this._activeFullMock = null;
            this._saveActiveFullMock(null);
            this.renderRoadmapView();
            this.showWeakestPartSummary({
                title: `Full Mock #${m.testNum}`,
                correct: lcCorrect + correct,
                total: totalLcQ + (total || 100),
                totalScore,
                lcScaled,
                rcScaled,
                skill: 'FULL',
                partStats: allPartStats
            });
            return true;
        }
        if (String(nodeId).startsWith('thpt_')) {
            const found = this.findThptStep(nodeId);
            const stageNum = found?.stage?.stageNum || 1;
            const minPct = Number(found?.stage?.minPassPct) || 75;
            const acc = total > 0 ? Math.round((correct / total) * 100) : 0;
            this.updateThptWrongQuestions(stageNum, meta?.wrongItems || [], meta?.clearedIds || []);
            this.saveNodeScore(nodeId, acc);
            const remainingWrong = this.getThptWrongQuestions(stageNum).length;
            const isRematchStep = found?.step?.action === 'thpt-rematch';
            if (isRematchStep && (acc < 100 || remainingWrong > 0)) {
                if (typeof showToast === 'function') showToast(`🔁 Vẫn còn ${remainingWrong} câu THPT sai trong Chặng ${stageNum}. Hãy bấm "Làm lại ngay" cho tới khi sạch 0 lỗi!`);
                this._triggerThptCloudSync('THPT_REMATCH_PARTIAL');
                this.renderRoadmapView();
                return false;
            }
            if (acc < minPct) {
                if (typeof showToast === 'function') showToast(`⚠️ Chưa đạt chuẩn THPT Chặng ${stageNum}: ${correct}/${total} (${acc}% < ${minPct}%). Các câu sai đã vào Rematch!`);
                this._triggerThptCloudSync('THPT_DRILL_RETRY');
                this.renderRoadmapView();
                return false;
            }
            this.markThptStepDone(nodeId);
            if (typeof showToast === 'function') showToast(isRematchStep
                ? `🎉 Sạch 0 lỗi Rematch Chặng ${stageNum}!`
                : `✅ Hoàn thành bước THPT Chặng ${stageNum} (${correct}/${total} · ${acc}%)!`);
            return true;
        }
        if (String(nodeId).startsWith('cefr_')) {
            const found = this.findCefrStep(nodeId);
            const stageNum = found?.stage?.stageNum || 1;
            const minPct = this.getStageMinPassPct(stageNum);
            const acc = total > 0 ? Math.round((correct / total) * 100) : 0;
            this.saveNodeScore(nodeId, acc);
            if (acc < minPct) {
                if (typeof showToast === 'function') showToast(`⚠️ Chưa đạt chuẩn ${found?.stage?.level || ''}: ${correct}/${total} (${acc}% < ${minPct}%). Hãy ôn SRS và làm lại!`);
                this.renderRoadmapView();
                return false;
            }
            this.markCefrStepDone(nodeId);
            if (typeof showToast === 'function') showToast(`✅ Hoàn thành bước ${found?.stage?.level || ''} (${correct}/${total} · ${acc}%)!`);
            return true;
        }
        const node = this.findNode(nodeId);
        const minPct = this.getStageMinPassPct(node?.stageId || 1);
        const acc = total > 0 ? Math.round((correct / total) * 100) : 0;
        this.saveNodeScore(nodeId, acc);
        if (acc < minPct) {
            if (typeof showToast === 'function') {
                showToast(`⚠️ Chưa đạt chuẩn Chặng ${node?.stageId || 1}: ${correct}/${total} (${acc}% < ${minPct}%). Câu sai đã lưu vào SRS!`);
            }
            this.renderRoadmapView();
            return false;
        }
        const saved = await this.markNodeComplete(nodeId, true);
        if (saved && typeof showToast === 'function') {
            const pace = meta?.avgSecPerQ ? ` · ${meta.avgSecPerQ}s/câu` : '';
            showToast(`✅ Đạt chuẩn bài lộ trình (${correct}/${total} · ${acc}%${pace})!`);
        }
        return saved;
    },

    _loadDetailsState() {
        if (!this._detailsOpenState) {
            try {
                const raw = JSON.parse(sessionStorage.getItem('roadmap_details_open_v1') || '{}');
                this._detailsOpenState = (raw && typeof raw === 'object') ? raw : {};
            } catch (e) {
                this._detailsOpenState = {};
            }
        }
        return this._detailsOpenState;
    },

    _saveDetailsState() {
        try {
            if (this._detailsOpenState) {
                sessionStorage.setItem('roadmap_details_open_v1', JSON.stringify(this._detailsOpenState));
            }
        } catch (e) {}
    },

    _isDetailsOpen(id, defaultOpen) {
        const map = this._loadDetailsState();
        return Object.prototype.hasOwnProperty.call(map, id) ? !!map[id] : !!defaultOpen;
    },

    jumpToStage(stageId) {
        const id = `roadmap-stage-${stageId}`;
        const map = this._loadDetailsState();
        map[id] = true;
        this._saveDetailsState();
        const target = document.getElementById(id);
        if (!target) return;
        target.open = true;
        document.querySelectorAll('.rm-stage-chip').forEach(chip => {
            chip.classList.toggle('is-current', Number(chip.getAttribute('data-stage-chip')) === Number(stageId));
        });
        target.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    },

    _renderToeicNodeRow(node, stage, st) {
        const stateObj = st || { status: 'available', progressPct: 0 };
        const isCompleted = stateObj.status === 'completed';
        const isExempted = stateObj.status === 'exempted';
        const isCurrent = stateObj.status === 'current';
        const cleanTitle = node.title.split(':')[1] ? node.title.split(':')[1].trim() : node.title;
        const ct = node.creditType;
        const prog = ct ? this.getToeicNodeProgress(node, stage) : null;

        let dotLabel = node.part || '★';
        let tagCls = node.practiceType === 'listening' ? 'rm-part-tag--listen' : 'rm-part-tag--read';
        let tagLabel = `Part ${node.part} · ${node.practiceType === 'listening' ? 'Listening' : 'Reading'}`;
        if (ct === 'vocab') { dotLabel = 'V'; tagCls = 'rm-part-tag--vocab'; tagLabel = 'Từ vựng · Recall'; }
        else if (ct === 'grammar') { dotLabel = 'G'; tagCls = 'rm-part-tag--grammar'; tagLabel = 'Ngữ pháp X-Ray'; }
        else if (ct === 'dictation') { dotLabel = 'C'; tagCls = 'rm-part-tag--listen'; tagLabel = 'Nghe chép ETS'; }
        else if (ct === 'trap') { dotLabel = 'B'; tagCls = 'rm-part-tag--read'; tagLabel = 'Bẫy ETS'; }
        else if (ct === 'srs-clear') { dotLabel = 'S'; tagCls = 'rm-part-tag--vocab'; tagLabel = 'Ôn sai SRS'; }
        else if (ct === 'ets-mock') { dotLabel = 'T'; tagCls = 'rm-part-tag--read'; tagLabel = `ETS Full Test #${node.testNum || ''}`.trim(); }

        let dotContent = dotLabel;
        let dotClass = '';
        if (isCompleted || isExempted) {
            dotContent = '<i class="fa-solid fa-check" style="font-size:10px"></i>';
            dotClass = 'is-done';
        } else if (isCurrent) {
            dotClass = 'is-current';
        }

        let subPills = '';
        if (Array.isArray(node.decks) && node.decks.length) {
            subPills = `<div class="rm-chip-strip">${node.decks.map(d => {
                const doneD = this._isVocabDeckDone(d, !!node.recall);
                const qArg = JSON.stringify({ id: node.id, decks: node.decks, recall: !!node.recall, title: node.title }).replace(/"/g, '&quot;');
                return `<button type="button" onclick="PersonalizedRoadmapEngine.openVocabDeck('${d.replace(/'/g, "\\'")}', { tab: '${node.recall ? 'quiz' : 'word'}', queue: ${qArg} })" class="rm-link-pill">${doneD ? '✓ ' : ''}${d}</button>`;
            }).join('')}</div>`;
        } else if (Array.isArray(node.topics) && node.topics.length) {
            subPills = `<div class="rm-chip-strip">${node.topics.map(tp => `<button type="button" onclick="PersonalizedRoadmapEngine.openGrammarSlug('${tp.slug}', ${!!node.speedDrill})" class="rm-link-pill">${tp.label}</button>`).join('')}</div>`;
        } else if (Array.isArray(node.trapIds) && node.trapIds.length) {
            let tMap = {};
            try { tMap = JSON.parse(localStorage.getItem(this._scopedKey('toeic_traps_mastered_v1')) || '{}') || {}; } catch (e) {}
            subPills = `<div class="rm-chip-strip">${node.trapIds.map(tid => {
                const tInfo = (window.TOEIC_TRAPS_DATA || []).find(t => t.id === tid);
                const tDone = Number(tMap[tid]?.bestPct || 0) >= 70;
                const label = tInfo ? `${tInfo.part}: ${(tInfo.title.split(':')[1] || tInfo.title).trim().slice(0, 28)}` : tid;
                return `<button type="button" onclick="PersonalizedRoadmapEngine.fixGap('${tid}')" class="rm-link-pill">${tDone ? '✓ ' : ''}${label}</button>`;
            }).join('')}</div>`;
        }

        const minReq = this.getStageMinPassPct(stage.stageId);
        let ctaHtml = '';
        if (isCompleted) {
            ctaHtml = `
                <span class="rm-pill rm-pill--emerald">Đã xong</span>
                <button type="button" onclick="PersonalizedRoadmapEngine.startLesson('${node.id}', this)" class="rm-btn rm-btn--subtle">${ct === 'ets-mock' ? 'Thi lại' : 'Ôn lại'}</button>
            `;
        } else if (isExempted) {
            ctaHtml = `
                <span class="rm-pill">Được miễn</span>
                <button type="button" onclick="PersonalizedRoadmapEngine.startLesson('${node.id}', this)" class="rm-btn rm-btn--subtle">Luyện thêm</button>
            `;
        } else {
            const reqText = prog ? prog.label : `≥ ${minReq}%`;
            const btnLabel = ct === 'srs-clear' ? 'Mở SRS →' : ct === 'ets-mock' ? 'Thi Full Test →' : isCurrent ? 'Học ngay' : 'Luyện bài';
            const btnCls = isCurrent ? 'rm-btn--primary' : 'rm-btn--ghost';
            ctaHtml = `
                <span class="rm-sec-meta" title="${prog ? prog.label : `Làm bài đạt tối thiểu ${minReq}% để qua`}">${isCurrent && !prog ? `Chuẩn ${reqText}` : reqText}</span>
                <button type="button" onclick="PersonalizedRoadmapEngine.startLesson('${node.id}', this)" class="rm-btn ${btnCls}" style="height:32px;padding:0 12px;font-size:12px">
                    <span>${btnLabel}</span>
                    ${isCurrent && !ct ? '<i class="fa-solid fa-arrow-right" style="font-size:10px"></i>' : ''}
                </button>
            `;
        }

        const metaText = prog ? (node.duration || '15 phút') : `${node.questionsCount || 15} câu · ${node.duration || '15 phút'}`;
        return `
            <div class="rm-lesson-row ${isCurrent ? 'is-current' : ''}" data-node-id="${node.id}">
                ${isCurrent ? '<span class="rm-bookmark-ribbon" title="Bài đang học" aria-hidden="true"></span>' : ''}
                <div id="node-circle-${node.id}" class="roadmap-node-circle rm-node-dot ${dotClass}" onclick="PersonalizedRoadmapEngine.selectNode('${node.id}')" style="cursor:pointer" title="Chọn bài học">
                    ${dotContent}
                </div>
                <div class="rm-lesson-body">
                    <div class="rm-lesson-top">
                        <span class="rm-part-tag ${tagCls}">${tagLabel}</span>
                        ${isCurrent ? '<span class="rm-pill rm-pill--cobalt" style="padding:1px 8px;font-size:10.5px">Đang học</span>' : ''}
                        ${stateObj.isWeakest ? '<span class="rm-pill rm-pill--rose" style="padding:1px 8px;font-size:10.5px">Trọng tâm cần bù</span>' : ''}
                    </div>
                    <h5 class="rm-lesson-title">${cleanTitle}</h5>
                    <p class="rm-lesson-obj">${node.objective}</p>
                    ${subPills}
                    <div class="rm-lesson-meta">${metaText}</div>
                </div>
                <div class="rm-lesson-cta">
                    ${ctaHtml}
                </div>
            </div>
        `;
    },

    renderHomeSeal() {
        const slot = document.getElementById('homeScholarSealSlot');
        if (!slot) return;
        let pct = 0;
        try {
            const track = this.getActiveTrack();
            if (track === 'hsk') {
                const total = (this.hskStages || []).reduce((s, st) => s + (st.steps ? st.steps.length : 0), 0) || 1;
                const done = (this.calculateHskUnlockState().doneSteps || []).length;
                pct = Math.round((done / total) * 100);
            } else if (track === 'thpt') {
                const total = (this.thptStages || []).reduce((s, st) => s + (st.steps ? st.steps.length : 0), 0) || 1;
                const done = (this.calculateThptUnlockState().doneSteps || []).length;
                pct = Math.round((done / total) * 100);
            } else if (track === 'cefr') {
                const total = this.cefrStages.reduce((s, st) => s + st.steps.length, 0) || 1;
                const done = (this.calculateCefrUnlockState().doneSteps || []).length;
                pct = Math.round((done / total) * 100);
            } else {
                const total = this.roadmapStages.reduce((s, st) => s + (st.nodes ? st.nodes.length : 0), 0) || 1;
                const done = Object.values(this.calculateNodeStates().nodeStates || {}).filter(s => s && (s.status === 'completed' || s.status === 'exempted')).length;
                pct = Math.round((done / total) * 100);
            }
        } catch (e) {}
        slot.innerHTML = this.getScholarSeal(pct);
    },

    getScholarSeal(pct) {
        const p = Math.max(0, Math.min(100, Number(pct) || 0));
        const tiers = [
            { min: 0,  max: 9,   short: 'KHỞI\nSỰ',     name: 'Khởi Sự',     next: 'Tú Tài (10%)' },
            { min: 10, max: 24,  short: 'TÚ\nTÀI',      name: 'Tú Tài',      next: 'Cử Nhân (25%)' },
            { min: 25, max: 44,  short: 'CỬ\nNHÂN',     name: 'Cử Nhân',     next: 'Tiến Sĩ (45%)' },
            { min: 45, max: 64,  short: 'TIẾN\nSĨ',     name: 'Tiến Sĩ',     next: 'Bảng Nhãn (65%)' },
            { min: 65, max: 84,  short: 'BẢNG\nNHÃN',   name: 'Bảng Nhãn',   next: 'Trạng Nguyên (85%)' },
            { min: 85, max: 100, short: 'TRẠNG\nNGUYÊN', name: 'Trạng Nguyên', next: 'Đỉnh cao học thuật' }
        ];
        const cur = tiers.find(t => p >= t.min && p <= t.max) || tiers[0];
        const tierIdx = tiers.indexOf(cur) + 1;
        return `
            <div class="viet-seal-strip" title="Dấu Triện học tập · Cấp ${tierIdx}/6">
                <div class="viet-seal-stamp" aria-hidden="true">${cur.short.replace('\n', '<br>')}</div>
                <div class="viet-seal-info">
                    <div class="viet-seal-title">Ấn Triện: <strong>${cur.name}</strong> <span class="viet-seal-tier">Bậc ${tierIdx}/6</span></div>
                    <div class="viet-seal-sub">${tierIdx < 6 ? `Mốc tiếp theo: ${cur.next}` : 'Đã chạm đỉnh Trạng Nguyên — Xuất sắc!'}</div>
                </div>
            </div>
        `;
    },

    // Khởi tạo và render toàn bộ giao diện Lộ Trình Cá Nhân (Minimalist Modern Linear UI)
    renderRoadmapView() {
        this.renderHomeSeal();
        const container = document.getElementById('view-lo-trinh');
        if (!container) return;

        const openMap = this._loadDetailsState();
        container.querySelectorAll('details[id]').forEach(el => {
            openMap[el.id] = !!el.open;
        });
        if (!container._rmDetailsToggleBound) {
            container._rmDetailsToggleBound = true;
            container.addEventListener('toggle', (ev) => {
                const d = ev.target;
                if (d && d.tagName === 'DETAILS' && d.id) {
                    this._loadDetailsState()[d.id] = !!d.open;
                    this._saveDetailsState();
                }
            }, true);
        }

        const user = this.getActiveUser();
        const hasTested = this.calculateReadinessScore() !== null;
        const daysRemaining = this.calculateDaysRemaining();
        const readiness = this.calculateReadinessScore();
        const rawTargetScore = Number(user?.targetScore || 650);
        const targetScore = Number.isFinite(rawTargetScore) && rawTargetScore >= 10 && rawTargetScore <= 990 ? rawTargetScore : 650;
        const isUrgent = hasTested && readiness !== null && ((daysRemaining !== null && daysRemaining <= 35) || readiness < (targetScore - 80));

        const toeicTotalStages = this.roadmapStages.length || 6;
        const toeicTotalLessons = this.roadmapStages.reduce((s, st) => s + (st.nodes ? st.nodes.length : 0), 0) || 42;
        const totalCefr = this.cefrStages.reduce((s, st) => s + st.steps.length, 0);
        const totalThptStages = (this.thptStages || []).length || 10;
        const totalThpt = (this.thptStages || []).reduce((s, st) => s + (st.steps ? st.steps.length : 0), 0) || 360;
        const totalHskStages = (this.hskStages || []).length || 10;
        const totalHsk = (this.hskStages || []).reduce((s, st) => s + (st.steps ? st.steps.length : 0), 0) || 40;

        // If user has not explicitly picked a track yet, show clean 4-option chooser (TOEIC / CEFR / THPT / HSK 0-9)
        if (!this.hasChosenTrack()) {
            this._syncBodyTrackAttr('');
            const toeicDoneN = Object.values(this.calculateNodeStates().nodeStates || {}).filter(s => s && (s.status === 'completed' || s.status === 'exempted')).length;
            const cefrDoneN = (this.calculateCefrUnlockState().doneSteps || []).length;
            const thptDoneN = (this.calculateThptUnlockState().doneSteps || []).length;
            const hskDoneN = (this.calculateHskUnlockState().doneSteps || []).length;
            container.innerHTML = `
                <div class="rm-shell">
                    <div class="rm-card rm-mag-chooser p-6 sm:p-8 space-y-6">
                        <div class="max-w-3xl space-y-1.5">
                            <span class="rm-mag-kicker">Ấn phẩm Lộ trình · 4 Hệ chuyên biệt</span>
                            <h2 class="rm-mag-heading">Chọn lộ trình bạn muốn theo học</h2>
                            <p class="text-xs sm:text-sm text-stone-600 dark:text-stone-300">Mỗi hệ học là một số báo độc lập với từng chặng rõ ràng — TOEIC, CEFR, THPT Tiếng Anh và Tiếng Trung HSK 0→9.</p>
                        </div>
                        <div class="rm-mag-grid">
                            <button type="button" data-pick-track="toeic" onclick="PersonalizedRoadmapEngine.switchTrack('toeic')" class="rm-issue-card">
                                <img src="/assets/vn-editorial/hero-toeic.webp?v=1" alt="" class="rm-issue-art" aria-hidden="true" loading="eager">
                                <span class="rm-issue-scrim" aria-hidden="true"></span>
                                <div class="rm-issue-body">
                                    <div class="rm-issue-top">
                                        <span>Số 01 · TOEIC</span>
                                        <span class="rm-issue-count">${toeicDoneN}/${toeicTotalLessons}</span>
                                    </div>
                                    <h3 class="rm-issue-title">Nghe &amp; Đọc (0 → 990)</h3>
                                    <p class="rm-issue-desc">${toeicTotalStages} chặng Part 1–7 &amp; 50 bộ đề thi thử (${toeicTotalLessons} bài).</p>
                                </div>
                                <span class="rm-issue-cta">Mở lộ trình TOEIC →</span>
                            </button>

                            <button type="button" data-pick-track="cefr" onclick="PersonalizedRoadmapEngine.switchTrack('cefr')" class="rm-issue-card">
                                <img src="/assets/vn-editorial/cover-cefr.webp?v=1" alt="" class="rm-issue-art" aria-hidden="true" loading="lazy">
                                <span class="rm-issue-scrim" aria-hidden="true"></span>
                                <div class="rm-issue-body">
                                    <div class="rm-issue-top">
                                        <span>Số 02 · CEFR</span>
                                        <span class="rm-issue-count">${cefrDoneN}/${totalCefr}</span>
                                    </div>
                                    <h3 class="rm-issue-title">Xây gốc A1 → C2</h3>
                                    <p class="rm-issue-desc">6 chặng nền tảng 4 kỹ năng (${totalCefr} bước), chấm Nói &amp; Viết trực tiếp trên máy.</p>
                                </div>
                                <span class="rm-issue-cta">Mở lộ trình CEFR →</span>
                            </button>

                            <button type="button" data-pick-track="thpt" onclick="PersonalizedRoadmapEngine.switchTrack('thpt')" class="rm-issue-card">
                                <img src="/assets/vn-editorial/cover-thpt.webp?v=1" alt="" class="rm-issue-art" aria-hidden="true" loading="lazy">
                                <span class="rm-issue-scrim" aria-hidden="true"></span>
                                <div class="rm-issue-body">
                                    <div class="rm-issue-top">
                                        <span>Số 03 · THPT</span>
                                        <span class="rm-issue-count">${thptDoneN}/${totalThpt}</span>
                                    </div>
                                    <h3 class="rm-issue-title">Tốt nghiệp 0.0 → 10.0</h3>
                                    <p class="rm-issue-desc">${totalThptStages} chặng lặp xoắn ốc 70/30 (${totalThpt} bước), từ vựng B2–C2 &amp; đề 40 câu / 50 phút.</p>
                                </div>
                                <span class="rm-issue-cta">Mở lộ trình THPT →</span>
                            </button>

                            <button type="button" data-pick-track="hsk" onclick="PersonalizedRoadmapEngine.switchTrack('hsk')" class="rm-issue-card">
                                <img src="/assets/vn-editorial/cover-hsk.webp?v=1" alt="" class="rm-issue-art" aria-hidden="true" loading="lazy">
                                <span class="rm-issue-scrim" aria-hidden="true"></span>
                                <div class="rm-issue-body">
                                    <div class="rm-issue-top">
                                        <span>Số 04 · HSK 0→9</span>
                                        <span class="rm-issue-count">${hskDoneN}/${totalHsk}</span>
                                    </div>
                                    <h3 class="rm-issue-title">Tiếng Trung chuẩn nét</h3>
                                    <p class="rm-issue-desc">${totalHskStages} chặng GF0025-2021 (${totalHsk} bước), 413 Pinyin, 3.000 chữ viết nét &amp; 11.092 từ.</p>
                                </div>
                                <span class="rm-issue-cta">Mở lộ trình HSK →</span>
                            </button>
                        </div>
                    </div>
                </div>
            `;
            if (this._hskFilter && this._hskFilter !== 'all') this.applyHskRoadmapFilter(this._hskFilter);
            this._mountHskEditorialMotion();
            return;
        }

        const activeTrack = this.getActiveTrack();
        this._syncBodyTrackAttr(activeTrack);
        const trackMetaMap = {
            cefr: '6 chặng A1–C2 · Đủ Từ vựng · Ngữ pháp X-Ray · Nghe & Đọc',
            toeic: `TOEIC (L&R) · ${toeicTotalStages} chặng 0–990 · ${toeicTotalLessons} bài Part 1–7 · 50 bộ đề`,
            thpt: `${totalThptStages} chặng 0.0–10.0 · ${totalThpt} bước lặp xoắn ốc 70/30 · Từ vựng B2–C2`,
            hsk: `${totalHskStages} chặng HSK 0–9 · ${totalHsk} bước · 413 Pinyin · 3.000 chữ viết nét · 11.092 từ · 573 ngữ pháp`
        };
        const trackSwitchHtml = `
            <div class="rm-editorial-switch">
                <div class="rm-switch-pills" role="tablist" aria-label="Chuyển lộ trình học">
                    ${[['toeic', 'TOEIC'], ['cefr', 'CEFR'], ['thpt', 'THPT'], ['hsk', 'HSK 0–9']].map(([k, lbl]) => `
                        <button type="button" role="tab" aria-selected="${activeTrack === k}" onclick="PersonalizedRoadmapEngine.switchTrack('${k}')" class="rm-switch-pill ${activeTrack === k ? 'is-active' : ''}">${lbl}</button>
                    `).join('')}
                </div>
                <div class="flex items-center gap-3">
                    <span class="rm-sec-meta hidden md:inline">${trackMetaMap[activeTrack] || trackMetaMap.toeic}</span>
                    <button type="button" onclick="PersonalizedRoadmapEngine.resetTrackChoice()" class="text-xs font-bold text-[#6F181C] dark:text-[#F2CFA0] hover:underline transition cursor-pointer whitespace-nowrap">Xem tất cả hệ</button>
                </div>
            </div>
        `;

        if (activeTrack === 'hsk') {
            this.ensureHskTopicsLoaded();
            const { curStage: hskCurStage, doneSteps: hskDoneSteps, snap } = this.calculateHskUnlockState();
            const hskDoneCount = hskDoneSteps.length;
            const hskPct = totalHsk > 0 ? Math.round((hskDoneCount / totalHsk) * 100) : 0;
            const curHskSt = (this.hskStages || []).find(s => s.stageNum === hskCurStage) || this.hskStages[0];
            const nextHskStep = (curHskSt?.steps || []).find(sp => !hskDoneSteps.includes(sp.id)) || curHskSt?.steps?.[0];
            const placedText = snap.placementLevel > 0 ? (snap.placementLevel >= 7 ? 'HSK 7–9' : `HSK ${snap.placementLevel}`) : 'Chưa test';
            const pyDone = Array.from({ length: 14 }, (_, i) => `hsk_s1_${i + 1}`).filter(id => hskDoneSteps.includes(id)).length;
            const hskBars = [
                { label: '1. Pinyin & Nghe hội thoại', val: Math.min(100, Math.round(((pyDone + Math.min(14, snap.dialoguePassed || 0)) / 14) * 100)), meta: `${pyDone}/14 Pinyin · ${snap.dialoguePassed || 0} hội thoại đạt`, tone: 'listen' },
                { label: '2. Tập Viết Nét SVG', val: Math.min(100, Math.round((snap.strokeCount / 300) * 100)), meta: `${snap.strokeCount}/3.000 chữ`, tone: 'write' },
                { label: '3. Kho Từ Vựng & SRS', val: Math.min(100, Math.round((snap.vocabCount / 500) * 100)), meta: `${snap.vocabCount}/11.092 từ · ${snap.srsDue} đến hạn`, tone: 'vocab' },
                { label: '4. Ngữ Pháp Tách Từ', val: Math.min(100, Math.round((snap.grammarCount / 50) * 100)), meta: `${snap.grammarCount}/573 điểm`, tone: 'grammar' },
                { label: '5. Đọc Hiểu & Thi Thử', val: Math.min(100, Math.round((((snap.readingDone || 0) + (snap.mockPassed || 0) * 2) / 10) * 100)), meta: `${snap.readingDone} bài đọc · ${snap.mockPassed || 0} đề đạt`, tone: 'read' }
            ];

            const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
            const ZH_NUM = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
            container.innerHTML = `
                <style id="hskCulturalRoadmapCss">
                    @keyframes hskHeroDrift {
                        0%, 100% { transform: scale(1) translate3d(0, 0, 0); }
                        50% { transform: scale(1.045) translate3d(-1.2%, -0.6%, 0); }
                    }
                    @keyframes hskSealPulse {
                        0%, 100% { box-shadow: 0 0 0 0 rgba(138, 28, 28, 0.45), 0 3px 10px rgba(44, 24, 14, 0.2); }
                        50% { box-shadow: 0 0 0 7px rgba(138, 28, 28, 0), 0 4px 14px rgba(138, 28, 28, 0.34); }
                    }
                    @keyframes hskScrollUnrollPaper {
                        0% { clip-path: inset(0 0 88% 0); opacity: 0.92; }
                        100% { clip-path: inset(0 0 0% 0); opacity: 1; }
                    }
                    @keyframes hskRollerDrop {
                        0% { transform: translate3d(0, -14px, 0) scaleX(0.99); opacity: 0.85; }
                        100% { transform: translate3d(0, 0, 0) scaleX(1); opacity: 1; }
                    }
                    #hskRoadmapRoot { display:flex; flex-direction:column; gap:18px; }

                    /* === HERO MASTHEAD (HERITAGE SERIF + CRISP CONTRAST) === */
                    #hskRoadmapRoot .hsk-cult-hero {
                        position:relative; overflow:hidden; border-radius:22px; padding:30px 32px;
                        border:1px solid rgba(139,98,52,0.34);
                        background-color:#FAF3E6;
                        box-shadow:0 20px 44px -22px rgba(62,24,14,0.22);
                        isolation:isolate;
                    }
                    #hskRoadmapRoot .hsk-cult-hero-bg {
                        position:absolute; inset:-4%; z-index:0; pointer-events:none;
                        background-image:linear-gradient(96deg, rgba(250,243,230,0.98) 0%, rgba(250,243,230,0.92) 48%, rgba(250,243,230,0.22) 100%), url('/assets/vn-art/khue-van-cac-suong.jpg');
                        background-size:cover; background-position:center right;
                        will-change:transform;
                        animation:hskHeroDrift 22s ease-in-out infinite;
                    }
                    html.dark #hskRoadmapRoot .hsk-cult-hero {
                        background-color:#1F1512 !important;
                        border-color:rgba(212,175,110,0.34) !important;
                    }
                    html.dark #hskRoadmapRoot .hsk-cult-hero-bg {
                        background-image:linear-gradient(96deg, rgba(28,18,16,0.97) 0%, rgba(28,18,16,0.88) 52%, rgba(28,18,16,0.34) 100%), url('/assets/vn-art/khue-van-cac-suong.jpg');
                    }
                    #hskRoadmapRoot .hsk-cult-hero .viet-seal-strip { position:relative; z-index:1; border-top-color:rgba(111,24,28,0.16); margin-top:16px; }
                    html:not(.dark) #hskRoadmapRoot .hsk-cult-hero .viet-seal-title { color:#2A1310 !important; }
                    html:not(.dark) #hskRoadmapRoot .hsk-cult-hero .viet-seal-title strong { color:#6F181C !important; }
                    html:not(.dark) #hskRoadmapRoot .hsk-cult-hero .viet-seal-sub { color:#543E30 !important; }
                    html:not(.dark) #hskRoadmapRoot .hsk-cult-hero .viet-seal-tier { background:rgba(111,24,28,0.1); color:#6F181C; }
                    html.dark #hskRoadmapRoot .hsk-cult-hero .viet-seal-strip { border-top-color:rgba(245,215,153,0.22); }
                    html.dark #hskRoadmapRoot .hsk-cult-hero .viet-seal-title { color:#FBEED5 !important; }
                    html.dark #hskRoadmapRoot .hsk-cult-hero .viet-seal-title strong { color:#F2CFA0 !important; }
                    html.dark #hskRoadmapRoot .hsk-cult-hero .viet-seal-sub { color:rgba(240,226,200,0.82) !important; }
                    #hskRoadmapRoot .hsk-cult-hero-grid { display:grid; grid-template-columns:minmax(0,1.45fr) minmax(0,1fr); gap:24px; align-items:center; position:relative; z-index:1; }
                    #hskRoadmapRoot .hsk-cult-hero-grid > * { min-width:0; }
                    #hskRoadmapRoot .hsk-cult-seal {
                        display:inline-flex; align-items:center; gap:7px; padding:5px 14px; border-radius:999px; max-width:100%;
                        background:#6F181C; color:#FDF6E8; font-size:10.5px; font-weight:800; letter-spacing:0.1em; text-transform:uppercase;
                    }
                    #hskRoadmapRoot .hsk-cult-title {
                        font-family:'Cormorant Garamond','Lora',Georgia,serif !important;
                        font-variant-numeric:lining-nums tabular-nums;
                        font-size:clamp(32px,3.4vw,46px) !important;
                        font-weight:700 !important;
                        line-height:1.06 !important;
                        letter-spacing:-0.01em !important;
                        margin:12px 0 10px;
                    }
                    #hskRoadmapRoot .hsk-cult-sub { font-size:14.5px; line-height:1.6; margin:0 0 18px; max-width:590px; }
                    #hskRoadmapRoot .hsk-cult-actions { display:flex; flex-wrap:wrap; gap:10px; align-items:center; max-width:100%; }
                    #hskRoadmapRoot .hsk-cult-btn-primary {
                        display:inline-flex; align-items:center; gap:8px; min-height:42px; padding:9px 20px; border-radius:999px; border:0;
                        background:linear-gradient(135deg,#7A1D21 0%,#450F12 100%); color:#FFF8EC; font-size:13.5px; font-weight:700; cursor:pointer;
                        box-shadow:0 8px 20px rgba(70,15,18,0.28); max-width:100%; text-align:left;
                        transition:transform 0.25s cubic-bezier(0.22,1,0.36,1), box-shadow 0.25s ease;
                    }
                    #hskRoadmapRoot .hsk-cult-btn-primary:hover { transform:translate3d(0,-2px,0); box-shadow:0 12px 26px rgba(70,15,18,0.38); }
                    #hskRoadmapRoot .hsk-cult-btn-primary span { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:100%; }
                    #hskRoadmapRoot .hsk-cult-btn-ghost {
                        display:inline-flex; align-items:center; gap:8px; height:42px; padding:0 18px; border-radius:999px;
                        font-size:13px; font-weight:700; cursor:pointer;
                        transition:transform 0.25s cubic-bezier(0.22,1,0.36,1), background 0.2s ease;
                    }
                    #hskRoadmapRoot .hsk-cult-btn-ghost:hover { transform:translate3d(0,-2px,0); }
                    #hskRoadmapRoot .hsk-cult-kpis { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:10px; }
                    #hskRoadmapRoot .hsk-cult-kpi {
                        border:1px solid rgba(139,98,52,0.26); border-radius:16px;
                        padding:15px 8px; text-align:center; backdrop-filter:blur(8px);
                        transition:transform 0.3s cubic-bezier(0.22,1,0.36,1), border-color 0.25s ease;
                    }
                    #hskRoadmapRoot .hsk-cult-kpi:hover { transform:translate3d(0,-2px,0); border-color:rgba(139,98,52,0.52); }
                    #hskRoadmapRoot .hsk-cult-kpi-val { display:block; font-family:'Cormorant Garamond','Lora',Georgia,serif; font-size:21px; font-weight:700; line-height:1.15; font-variant-numeric:lining-nums tabular-nums; }
                    #hskRoadmapRoot .hsk-cult-kpi-lbl { display:block; font-size:10px; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; margin-top:4px; }

                    /* === UTILITY BAR === */
                    #hskRoadmapRoot .hsk-cult-utilbar {
                        display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px;
                        background:rgba(255,250,242,0.96); border:1px solid #DFCBB0; border-radius:16px; padding:11px 16px;
                    }
                    html.dark #hskRoadmapRoot .hsk-cult-utilbar { background:#211714; border-color:rgba(212,175,110,0.24); }
                    #hskRoadmapRoot .hsk-cult-util-label { font-size:11px; font-weight:800; letter-spacing:0.07em; text-transform:uppercase; color:#7C5E44; }
                    html.dark #hskRoadmapRoot .hsk-cult-util-label { color:#D9BE8F; }
                    #hskRoadmapRoot .hsk-cult-util-pills { display:flex; flex-wrap:wrap; gap:8px; align-items:center; }
                    #hskRoadmapRoot .hsk-cult-pill {
                        display:inline-flex; align-items:center; gap:6px; height:34px; padding:0 13px; border-radius:999px;
                        border:1px solid #DFCBB0; background:#FFFDF8; color:#2C1E16; font-size:12.5px; font-weight:700; cursor:pointer;
                        transition:transform 0.22s cubic-bezier(0.22,1,0.36,1), border-color 0.2s ease, background 0.2s ease;
                    }
                    #hskRoadmapRoot .hsk-cult-pill:hover { transform:translate3d(0,-1.5px,0); border-color:#8C221B; color:#6F181C; background:#FEF7ED; }
                    html.dark #hskRoadmapRoot .hsk-cult-pill { background:#18110F; border-color:rgba(212,175,110,0.26); color:#F5E8CE; }

                    /* === ANCIENT CALLIGRAPHY SCROLL (TRỤC THƯ PHÁP CỔ) === */
                    #hskAncientScroll {
                        position:relative;
                        width:100%;
                        padding:0 18px 116px;
                        margin:4px auto 0;
                        font-variant-numeric:lining-nums tabular-nums;
                    }
                    #hskAncientScroll .hsk-scroll-filter-lbl { font-size:12px; font-weight:700; color:#6B4A2D; }
                    html.dark #hskAncientScroll .hsk-scroll-filter-lbl { color:#E4C998; }
                    #hskAncientScroll .hsk-scroll-roller {
                        position:relative;
                        z-index:5;
                        height:26px;
                        margin:0 -18px;
                        border-radius:13px;
                        background:
                            repeating-linear-gradient(90deg, rgba(255,220,175,0.06) 0px, rgba(255,220,175,0.06) 2px, transparent 2px, transparent 11px),
                            linear-gradient(180deg, #2A130C 0%, #6A3A20 26%, #9B6441 44%, #5A2F19 72%, #241009 100%);
                        box-shadow:0 8px 18px -6px rgba(34,14,6,0.55), inset 0 2px 3px rgba(255,222,180,0.26), inset 0 -3px 6px rgba(15,6,2,0.55);
                        display:flex;
                        align-items:center;
                        justify-content:center;
                    }
                    #hskAncientScroll .hsk-scroll-roller::before,
                    #hskAncientScroll .hsk-scroll-roller::after {
                        content:'';
                        position:absolute;
                        top:-4px;
                        width:26px;
                        height:34px;
                        border-radius:7px;
                        background:linear-gradient(180deg, #6E4F1D 0%, #D9B15F 30%, #F7DF9B 48%, #A2762A 72%, #4D3310 100%);
                        border:1px solid #3D260A;
                        box-shadow:0 4px 10px rgba(25,10,4,0.45);
                    }
                    #hskAncientScroll .hsk-scroll-roller::before { left:-8px; border-radius:9px 5px 5px 9px; }
                    #hskAncientScroll .hsk-scroll-roller::after  { right:-8px; border-radius:5px 9px 9px 5px; }
                    #hskAncientScroll .hsk-scroll-roller--top {
                        box-shadow:0 12px 22px -6px rgba(34,14,6,0.5), inset 0 2px 3px rgba(255,222,180,0.28);
                    }
                    #hskAncientScroll .hsk-scroll-roller--bottom {
                        margin-top:-1px;
                        scroll-margin-bottom:116px;
                        cursor:pointer;
                        transition:transform 0.25s cubic-bezier(0.22,1,0.36,1);
                    }
                    #hskAncientScroll .hsk-scroll-roller--bottom:hover { transform:translate3d(0, 2px, 0); }
                    #hskAncientScroll .hsk-scroll-roller-label {
                        padding:3px 14px;
                        border-radius:999px;
                        background:linear-gradient(180deg, #521417 0%, #340B0D 100%);
                        border:1px solid rgba(226,186,112,0.55);
                        color:#F6E0B5;
                        font-family:'Cormorant Garamond','Lora',Georgia,serif;
                        font-size:12.5px;
                        font-weight:700;
                        letter-spacing:0.12em;
                        text-transform:uppercase;
                        cursor:pointer;
                    }
                    #hskAncientScroll.is-unrolling .hsk-scroll-paper {
                        animation:hskScrollUnrollPaper 0.88s cubic-bezier(0.22,1,0.36,1) both;
                        will-change:clip-path, opacity;
                    }
                    #hskAncientScroll.is-unrolling .hsk-scroll-roller--bottom {
                        animation:hskRollerDrop 0.88s cubic-bezier(0.22,1,0.36,1) both;
                    }
                    #hskAncientScroll .hsk-scroll-brocade {
                        position:relative;
                        z-index:2;
                        display:flex;
                        flex-wrap:wrap;
                        align-items:center;
                        justify-content:space-between;
                        gap:10px;
                        padding:11px 22px;
                        background:
                            repeating-linear-gradient(45deg, rgba(224,183,108,0.08) 0 1px, transparent 1px 12px),
                            repeating-linear-gradient(-45deg, rgba(224,183,108,0.08) 0 1px, transparent 1px 12px),
                            linear-gradient(180deg, #5A181B 0%, #3D0F12 100%);
                        border-left:1px solid #8A6533;
                        border-right:1px solid #8A6533;
                        border-bottom:2px solid #C89B54;
                        color:#F6E3BE;
                        box-shadow:inset 0 8px 16px -8px rgba(0,0,0,0.45);
                    }
                    #hskAncientScroll .hsk-scroll-masthead {
                        font-family:'Cormorant Garamond','Lora',Georgia,serif;
                        font-variant-numeric:lining-nums tabular-nums !important;
                        font-feature-settings:"lnum" 1, "tnum" 1 !important;
                        font-size:17px;
                        font-weight:700;
                        letter-spacing:0.12em;
                        text-transform:uppercase;
                        color:#F8E6C2;
                    }
                    #hskAncientScroll .hsk-scroll-replay {
                        padding:4px 12px;
                        border-radius:999px;
                        border:1px solid rgba(242,207,144,0.42);
                        background:rgba(255,240,210,0.1);
                        color:#F8E6C2;
                        font-size:11.5px;
                        font-weight:700;
                        cursor:pointer;
                        transition:background 0.2s ease, transform 0.2s ease;
                    }
                    #hskAncientScroll .hsk-scroll-replay:hover { background:rgba(242,207,144,0.24); transform:translate3d(0,-1px,0); }

                    /* AGED DÓ-PAPER UNROLLED SHEET */
                    #hskAncientScroll .hsk-scroll-paper {
                        position:relative;
                        background-color:#F6ECD6;
                        background-image:
                            repeating-linear-gradient(90deg, rgba(145,104,54,0.04) 0px, rgba(145,104,54,0.04) 1px, transparent 1px, transparent 38px),
                            linear-gradient(180deg, #FBF4E5 0%, #F6ECD6 45%, #F2E4C8 100%);
                        border-left:1px solid rgba(154,114,62,0.55);
                        border-right:1px solid rgba(154,114,62,0.55);
                        box-shadow:
                            inset 24px 0 36px -22px rgba(78,42,16,0.34),
                            inset -24px 0 36px -22px rgba(78,42,16,0.34),
                            inset 0 10px 22px -12px rgba(60,30,10,0.28),
                            0 24px 48px -28px rgba(48,22,8,0.42);
                        padding:18px 26px 26px;
                    }
                    html.dark #hskAncientScroll .hsk-scroll-paper {
                        background-color:#19120F;
                        background-image:
                            repeating-linear-gradient(90deg, rgba(218,180,118,0.03) 0px, rgba(218,180,118,0.03) 1px, transparent 1px, transparent 38px),
                            linear-gradient(180deg, #1E1612 0%, #19120F 55%, #150F0C 100%);
                        border-left-color:rgba(212,175,110,0.28);
                        border-right-color:rgba(212,175,110,0.28);
                        box-shadow:
                            inset 24px 0 38px -22px rgba(0,0,0,0.68),
                            inset -24px 0 38px -22px rgba(0,0,0,0.68),
                            inset 0 10px 22px -12px rgba(0,0,0,0.55);
                    }
                    #hskAncientScroll .hsk-scroll-frame {
                        border:1px solid rgba(158,116,60,0.42);
                        outline:1px solid rgba(158,116,60,0.2);
                        outline-offset:4px;
                        border-radius:4px;
                        padding:16px 20px 10px;
                    }
                    html.dark #hskAncientScroll .hsk-scroll-frame {
                        border-color:rgba(212,175,110,0.28);
                        outline-color:rgba(212,175,110,0.12);
                    }

                    /* SCROLL INDEX STRIP (QUYỂN I .. X) */
                    #hskAncientScroll .hsk-scroll-index {
                        display:flex;
                        flex-wrap:wrap;
                        align-items:center;
                        justify-content:center;
                        gap:6px;
                        padding-bottom:14px;
                        margin-bottom:10px;
                        border-bottom:1px double rgba(158,116,60,0.45);
                    }
                    #hskAncientScroll .hsk-scroll-idx-btn {
                        padding:4px 11px;
                        border-radius:4px;
                        border:1px solid rgba(158,116,60,0.34);
                        background:rgba(255,252,244,0.75);
                        color:#4D3220;
                        font-family:'Lora',Georgia,serif;
                        font-size:12px;
                        font-weight:700;
                        white-space:nowrap;
                        flex-shrink:0;
                        cursor:pointer;
                        transition:transform 0.2s cubic-bezier(0.22,1,0.36,1), background 0.2s ease, color 0.2s ease;
                    }
                    #hskAncientScroll .hsk-scroll-idx-btn:hover { transform:translate3d(0,-1.5px,0); border-color:#7A1D21; color:#6F181C; }
                    #hskAncientScroll .hsk-scroll-idx-btn.is-current,
                    #hskAncientScroll .hsk-scroll-idx-btn.is-open {
                        background:#6F181C;
                        border-color:#6F181C;
                        color:#FDF6E8;
                    }
                    #hskAncientScroll .hsk-scroll-idx-btn.is-done {
                        background:#2F6F5E;
                        border-color:#2F6F5E;
                        color:#F8FFF9;
                    }
                    html.dark #hskAncientScroll .hsk-scroll-idx-btn {
                        background:rgba(255,240,214,0.06);
                        border-color:rgba(212,175,110,0.28);
                        color:#EBDAC0;
                    }

                    /* INNER TIMELINE SPINE */
                    #hskAncientScroll .hsk-cult-timeline { position:relative; padding-left:56px; display:flex; flex-direction:column; }
                    #hskAncientScroll .hsk-cult-spine {
                        position:absolute; left:19px; top:36px; bottom:36px; width:2px; border-radius:999px;
                        background:rgba(154,114,62,0.26); overflow:hidden; pointer-events:none;
                    }
                    #hskAncientScroll .hsk-cult-spine-fill {
                        display:block; width:100%; height:100%; transform-origin:top center;
                        transform:scaleY(var(--rm-spine-progress, 0.14));
                        background:linear-gradient(180deg,#8C221B 0%,#C8943A 55%,#6F181C 100%);
                        transition:transform 0.14s linear; will-change:transform;
                    }

                    /* CHAPTER BOUND INSIDE THE SCROLL SHEET */
                    #hskAncientScroll .hsk-cult-stage-wrap {
                        position:relative;
                        padding:16px 0;
                        scroll-margin-top:20px;
                        border-bottom:1px dashed rgba(154,114,62,0.38);
                        opacity:0;
                        transform:translate3d(0, 18px, 0);
                        transition:opacity 0.5s cubic-bezier(0.22,1,0.36,1), transform 0.5s cubic-bezier(0.22,1,0.36,1);
                        transition-delay:calc(var(--st-idx, 0) * 40ms);
                    }
                    #hskAncientScroll .hsk-cult-stage-wrap:last-child { border-bottom:none; padding-bottom:8px; }
                    #hskAncientScroll .hsk-cult-stage-wrap.is-revealed { opacity:1; transform:translate3d(0, 0, 0); }
                    #hskAncientScroll .hsk-cult-node {
                        position:absolute; left:-54px; top:38px; width:36px; height:36px; border-radius:999px;
                        display:flex; align-items:center; justify-content:center;
                        font-family:'Noto Serif SC','Songti SC','Lora',Georgia,serif;
                        font-size:16px; font-weight:700; z-index:3;
                        background:#FBF4E5; color:#5B3A22; border:2px solid #B88B4A;
                        box-shadow:0 3px 10px rgba(62,32,12,0.18);
                        transition:transform 0.25s cubic-bezier(0.22,1,0.36,1);
                    }
                    html.dark #hskAncientScroll .hsk-cult-node { background:#241915; color:#E8CFA2; border-color:#A88246; }
                    #hskAncientScroll .hsk-cult-stage-wrap:hover .hsk-cult-node { transform:scale(1.1); }
                    #hskAncientScroll .hsk-cult-node.is-current { background:#7A1D21; color:#FDF6E8; border-color:#F2D296; animation:hskSealPulse 2.4s ease-in-out infinite; }
                    #hskAncientScroll .hsk-cult-node.is-done { background:#2F6F5E; color:#FDF6E8; border-color:#D7EFE5; }
                    #hskAncientScroll .hsk-cult-connector {
                        position:absolute; left:-18px; top:55px; width:18px; height:1.5px;
                        background:rgba(154,114,62,0.52); pointer-events:none;
                    }
                    #hskAncientScroll .hsk-scroll-ch-head {
                        width:100%; text-align:left; cursor:pointer; border:0; background:transparent;
                        position:relative; overflow:hidden; border-radius:10px;
                        padding:16px 18px 16px 16px;
                        display:flex; align-items:center; justify-content:space-between; gap:16px;
                        transition:background 0.28s ease;
                    }
                    #hskAncientScroll .hsk-scroll-ch-head:hover { background:rgba(158,116,60,0.08); }
                    html.dark #hskAncientScroll .hsk-scroll-ch-head:hover { background:rgba(218,180,118,0.06); }
                    #hskAncientScroll .hsk-scroll-ch-art {
                        position:absolute; top:0; right:0; bottom:0; width:44%; z-index:0; pointer-events:none;
                        background-size:cover; background-position:center right;
                        opacity:0.42;
                        -webkit-mask-image:linear-gradient(to left, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.45) 48%, transparent 100%);
                        mask-image:linear-gradient(to left, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.45) 48%, transparent 100%);
                        transition:transform 0.65s cubic-bezier(0.22,1,0.36,1), opacity 0.35s ease;
                    }
                    html.dark #hskAncientScroll .hsk-scroll-ch-art { opacity:0.28; }
                    #hskAncientScroll .hsk-scroll-ch-head:hover .hsk-scroll-ch-art { transform:scale(1.06); opacity:0.54; }
                    #hskAncientScroll .hsk-scroll-ch-head > *:not(.hsk-scroll-ch-art) { position:relative; z-index:1; }
                    #hskAncientScroll .hsk-scroll-roman {
                        font-family:'Lora',Georgia,serif;
                        font-style:italic; font-size:24px; font-weight:700; line-height:1;
                        font-variant-numeric:lining-nums tabular-nums !important;
                        color:#8C221B; min-width:50px; text-align:center; flex-shrink:0;
                        border-right:1px solid rgba(154,114,62,0.35); padding-right:12px;
                    }
                    html.dark #hskAncientScroll .hsk-scroll-roman { color:#E8C37A; border-right-color:rgba(212,175,110,0.28); }
                    #hskAncientScroll .hsk-cult-st-badge {
                        display:inline-flex; align-items:center; gap:5px; padding:2px 9px; border-radius:999px;
                        font-size:10px; font-weight:800; letter-spacing:0.07em; text-transform:uppercase; margin-bottom:4px;
                    }
                    #hskAncientScroll .hsk-cult-st-badge--active { background:#7A1D21; color:#FDF6E8; }
                    #hskAncientScroll .hsk-cult-st-badge--done { background:#2F6F5E; color:#FDF6E8; }
                    #hskAncientScroll .hsk-cult-st-badge--muted { background:rgba(122,82,42,0.12); color:#6B4423; border:1px solid rgba(154,114,62,0.34); }
                    html.dark #hskAncientScroll .hsk-cult-st-badge--muted { background:rgba(212,175,110,0.12); color:#EED7AB; border-color:rgba(212,175,110,0.28); }
                    #hskAncientScroll .hsk-cult-gate {
                        display:inline-flex; align-items:center; gap:4px; padding:2px 9px; border-radius:999px; margin-left:6px; margin-bottom:4px;
                        font-size:10.5px; font-weight:700; color:#6F181C; background:rgba(111,24,28,0.08); border:1px solid rgba(111,24,28,0.22);
                    }
                    html.dark #hskAncientScroll .hsk-cult-gate { color:#F2CFA0; background:rgba(242,207,160,0.1); border-color:rgba(242,207,160,0.28); }
                    #hskAncientScroll .hsk-scroll-ch-title {
                        font-family:'Cormorant Garamond','Lora',Georgia,serif;
                        font-variant-numeric:lining-nums tabular-nums !important;
                        font-feature-settings:"lnum" 1, "tnum" 1 !important;
                        font-size:clamp(20px,2vw,24px); font-weight:700; line-height:1.18;
                        color:#26120E; margin:0 0 4px;
                    }
                    html.dark #hskAncientScroll .hsk-scroll-ch-title { color:#F8EBD2; }
                    #hskAncientScroll .hsk-scroll-ch-desc {
                        font-size:12.5px; line-height:1.5; color:#523A2B; margin:0; max-width:620px;
                    }
                    html.dark #hskAncientScroll .hsk-scroll-ch-desc { color:rgba(236,220,194,0.82); }
                    #hskAncientScroll .hsk-scroll-ch-right { text-align:right; flex-shrink:0; }
                    #hskAncientScroll .hsk-scroll-ch-count {
                        font-family:'Lora',Georgia,serif;
                        font-variant-numeric:lining-nums tabular-nums !important;
                        font-size:20px; font-weight:700; line-height:1; color:#6F181C;
                    }
                    html.dark #hskAncientScroll .hsk-scroll-ch-count { color:#F2CFA0; }
                    #hskAncientScroll .hsk-scroll-ch-sub { font-size:11px; color:#6B503E; margin-top:2px; font-weight:600; }
                    html.dark #hskAncientScroll .hsk-scroll-ch-sub { color:rgba(232,214,186,0.72); }
                    #hskAncientScroll .hsk-scroll-toggle-pill {
                        display:inline-flex; align-items:center; gap:6px; padding:6px 13px; border-radius:999px;
                        border:1px solid rgba(111,24,28,0.28); background:rgba(255,250,240,0.92); color:#6F181C;
                        font-size:11.5px; font-weight:800; transition:all 0.22s ease;
                    }
                    #hskAncientScroll .hsk-scroll-ch-head:hover .hsk-scroll-toggle-pill { background:#6F181C; color:#FDF6E8; }
                    html.dark #hskAncientScroll .hsk-scroll-toggle-pill { background:rgba(28,19,15,0.88); border-color:rgba(242,207,160,0.34); color:#F2CFA0; }
                    #hskAncientScroll .hsk-scroll-chev { display:inline-block; transition:transform 0.35s cubic-bezier(0.22,1,0.36,1); }
                    #hskAncientScroll .hsk-scroll-ch-body[data-open="1"],
                    #hskAncientScroll .hsk-cult-stage-wrap.is-open .hsk-scroll-ch-body { grid-template-rows:1fr; opacity:1; margin-top:10px; }
                    #hskAncientScroll .hsk-scroll-ch-body {
                        display:grid; grid-template-rows:0fr; opacity:0; margin-top:0;
                        transition:grid-template-rows 0.42s cubic-bezier(0.22,1,0.36,1), opacity 0.35s ease, margin-top 0.3s ease;
                    }
                    #hskAncientScroll .hsk-scroll-ch-body > .hsk-scroll-ch-inner { overflow:hidden; }
                    #hskAncientScroll .hsk-scroll-ch-wrap.is-open .hsk-scroll-chev,
                    #hskAncientScroll .hsk-cult-stage-wrap.is-open .hsk-scroll-chev { transform:rotate(180deg); }
                    #hskAncientScroll .rm-lessons {
                        background:rgba(255,252,244,0.84); border:1px solid rgba(154,114,62,0.28);
                        border-radius:10px; padding:12px; display:flex; flex-direction:column; gap:10px;
                    }
                    html.dark #hskAncientScroll .rm-lessons { background:rgba(20,14,11,0.72); border-color:rgba(212,175,110,0.2); }
                    #hskAncientScroll .hsk-scroll-footer-seal {
                        text-align:center; padding:14px 10px 4px;
                        font-family:'Cormorant Garamond','Lora',Georgia,serif;
                        font-style:italic; font-size:15px; color:#6B4A2D;
                    }
                    html.dark #hskAncientScroll .hsk-scroll-footer-seal { color:#D9BE8F; }

                    @media (prefers-reduced-motion: reduce) {
                        #hskRoadmapRoot .hsk-cult-hero-bg, #hskAncientScroll .hsk-cult-node.is-current,
                        #hskAncientScroll.is-unrolling .hsk-scroll-paper, #hskAncientScroll.is-unrolling .hsk-scroll-roller--bottom { animation:none !important; }
                        #hskAncientScroll .hsk-cult-stage-wrap { opacity:1 !important; transform:none !important; transition:none !important; }
                        #hskAncientScroll .hsk-scroll-ch-body { transition:none !important; }
                    }
                    @media (max-width: 768px) {
                        #hskRoadmapRoot .hsk-cult-hero { padding:18px 16px; border-radius:16px; }
                        #hskRoadmapRoot .hsk-cult-hero-grid { grid-template-columns:minmax(0,1fr); gap:14px; }
                        #hskRoadmapRoot .hsk-cult-kpis { gap:6px; }
                        #hskRoadmapRoot .hsk-cult-kpi { padding:10px 4px; }
                        #hskRoadmapRoot .hsk-cult-kpi-val { font-size:15px; }
                        #hskAncientScroll { padding:0 6px 104px; }
                        #hskAncientScroll .hsk-scroll-roller { margin:0 -6px; height:22px; }
                        #hskAncientScroll .hsk-scroll-roller::before, #hskAncientScroll .hsk-scroll-roller::after { width:16px; height:28px; top:-3px; }
                        #hskAncientScroll .hsk-scroll-paper { padding:12px 10px 18px; }
                        #hskAncientScroll .hsk-scroll-frame { padding:10px 10px 8px; }
                        #hskAncientScroll .hsk-scroll-index { flex-wrap:nowrap; overflow-x:auto; justify-content:flex-start; scrollbar-width:none; padding-bottom:10px; }
                        #hskAncientScroll .hsk-scroll-index::-webkit-scrollbar { display:none; }
                        #hskAncientScroll .hsk-scroll-brocade { padding:9px 12px; }
                        #hskAncientScroll .hsk-scroll-masthead { font-size:14px; }
                        #hskAncientScroll .hsk-cult-timeline { padding-left:34px; }
                        #hskAncientScroll .hsk-cult-spine { left:12px; }
                        #hskAncientScroll .hsk-cult-node { left:-33px; width:26px; height:26px; font-size:11px; top:26px; }
                        #hskAncientScroll .hsk-cult-connector { display:none; }
                        #hskAncientScroll .hsk-scroll-roman { display:none; }
                        #hskAncientScroll .hsk-scroll-ch-head { padding:12px 10px; flex-direction:column; align-items:flex-start; gap:10px; }
                        #hskAncientScroll .hsk-scroll-ch-right { width:100%; display:grid; grid-template-columns:minmax(0,1fr) auto; align-items:center; gap:2px 10px; text-align:left; }
                        #hskAncientScroll .hsk-scroll-ch-count { grid-column:1; grid-row:1; font-size:17px; white-space:nowrap; }
                        #hskAncientScroll .hsk-scroll-ch-sub { grid-column:1; grid-row:2; margin-top:0; font-size:10.5px; white-space:nowrap; }
                        #hskAncientScroll .hsk-scroll-toggle-pill { grid-column:2; grid-row:1 / 3; justify-self:end; padding:5px 11px; font-size:11px; white-space:nowrap; margin-top:0 !important; }
                    }
                </style>
                <div class="rm-shell" id="hskRoadmapRoot">
                    ${trackSwitchHtml}
                    <div class="hsk-cult-hero" data-rm-track="hsk">
                        <div class="hsk-cult-hero-bg" aria-hidden="true"></div>
                        <div class="hsk-cult-hero-grid">
                            <div>
                                <span class="hsk-cult-seal">汉 · THƯ QUYỂN HÁN NGỮ · HSK 0 → 9</span>
                                <h2 class="hsk-cult-title">Hành Trình Chinh Phục Tiếng Trung</h2>
                                <p class="hsk-cult-sub">
                                    Từ 413 âm Pinyin chuẩn xác đến 11.092 từ vựng, 3.000 chữ viết nét SVG và 14 đề thi thử HSK 1–9. Cả 10 quyển nằm gọn trong một cuộn thư cổ — bấm vào từng quyển để mở ra học.
                                </p>
                                <div class="hsk-cult-actions">
                                    ${nextHskStep ? `
                                        <button type="button" id="btnHskRoadmapContinue" onclick="PersonalizedRoadmapEngine.startHskStep('${nextHskStep.id}', this)" class="hsk-cult-btn-primary">
                                            <i class="fa-solid fa-play text-[11px]"></i>
                                            <span>Tiếp tục: ${nextHskStep.title}</span>
                                        </button>
                                    ` : ''}
                                    <button type="button" id="btnHskRoadmapPlacement" onclick="window.openHskStudio && window.openHskStudio({ tab: 'placement' })" class="hsk-cult-btn-ghost">
                                        <span>🎯 Test Định Bậc Radar</span>
                                    </button>
                                </div>
                            </div>
                            <div class="hsk-cult-kpis">
                                <div class="hsk-cult-kpi">
                                    <span class="hsk-cult-kpi-val" id="hskRoadmapPlacementVal">${placedText}</span>
                                    <span class="hsk-cult-kpi-lbl">Định bậc</span>
                                </div>
                                <div class="hsk-cult-kpi">
                                    <span class="hsk-cult-kpi-val">${snap.vocabCount} từ · ${snap.strokeCount} nét</span>
                                    <span class="hsk-cult-kpi-lbl">Đã tích lũy</span>
                                </div>
                                <div class="hsk-cult-kpi">
                                    <span class="hsk-cult-kpi-val">${hskPct}%</span>
                                    <span class="hsk-cult-kpi-lbl">Quyển ${ROMAN[Math.max(0, hskCurStage - 1)] || hskCurStage}/${totalHskStages}</span>
                                </div>
                            </div>
                        </div>
                        ${this.getScholarSeal(hskPct)}
                    </div>

                    <div class="hsk-cult-utilbar">
                        <span class="hsk-cult-util-label">Phòng luyện tự do ngoài cuộn thư:</span>
                        <div class="hsk-cult-util-pills">
                            <button type="button" id="btnHskRoadmapVocab" onclick="typeof switchTab === 'function' ? switchTab('tu-vung') : window.openHskStudio && window.openHskStudio({ tab: 'vocab' })" class="hsk-cult-pill">📚 Kho 11.092 Từ</button>
                            <button type="button" onclick="typeof switchTab === 'function' ? switchTab('noi-viet') : window.openHskStudio && window.openHskStudio({ tab: 'strokes' })" class="hsk-cult-pill">✍️ 3.000 Chữ Viết Nét</button>
                            <button type="button" onclick="typeof switchTab === 'function' ? switchTab('thi-thu') : window.openHskStudio && window.openHskStudio({ tab: 'exam', subMode: 'mock' })" class="hsk-cult-pill">⏱️ Thi Thử HSK 1–9</button>
                            <button type="button" id="hskQuickSrsBtn" onclick="typeof switchTab === 'function' ? (switchTab('tu-vung'), window.renderHskRoomView && window.renderHskRoomView('tu-vung', { tab: 'srs' })) : window.openHskStudio && window.openHskStudio({ tab: 'srs' })" class="hsk-cult-pill">🧠 Ôn SRS (${snap.srsDue} đến hạn)</button>
                        </div>
                    </div>

                    <!-- TRỤC THƯ PHÁP CỔ — 10 QUYỂN TRONG MỘT CUỘN GIẤY DÓ -->
                    <div id="hskAncientScroll" class="is-unrolling" role="region" aria-label="Cuộn thư pháp lộ trình HSK 0 đến 9">
                        <div class="hsk-scroll-roller hsk-scroll-roller--top" aria-hidden="true"></div>
                        <div class="hsk-scroll-brocade">
                            <span class="hsk-scroll-masthead">卷 · Hán Ngữ Thư Quyển · ${totalHskStages} Quyển · ${totalHsk} bước</span>
                            <div class="flex flex-wrap items-center gap-2">
                                ${nextHskStep ? `<button type="button" id="hskQuickResumeBtn" onclick="PersonalizedRoadmapEngine.startHskStep('${nextHskStep.id}', this)" class="hsk-scroll-replay">▶ Học tiếp ngay</button>` : ''}
                                <button type="button" id="hskScrollReplayBtn" onclick="PersonalizedRoadmapEngine.replayHskScrollUnroll()" class="hsk-scroll-replay">↺ Mở lại cuộn</button>
                            </div>
                        </div>

                        <div class="hsk-scroll-paper">
                            <div class="hsk-scroll-frame">
                                <!-- MỤC LỤC NHANH QUYỂN I .. X -->
                                <div class="hsk-scroll-index" role="navigation" aria-label="Mục lục nhanh các quyển HSK">
                                    ${(this.hskStages || []).map(st => {
                                        const stDone = st.steps.filter(x => hskDoneSteps.includes(x.id)).length;
                                        const isDoneAll = stDone === st.steps.length;
                                        const isActive = st.stageNum === hskCurStage && !isDoneAll;
                                        const isOpen = this._isDetailsOpen(`hsk-stage-${st.stageNum}`, st.stageNum === hskCurStage);
                                        return `<button type="button" data-scroll-jump="${st.stageNum}" onclick="PersonalizedRoadmapEngine.jumpToHskScrollChapter(${st.stageNum})" class="hsk-scroll-idx-btn ${isDoneAll ? 'is-done' : isActive ? 'is-current' : isOpen ? 'is-open' : ''}">Quyển ${ROMAN[st.stageNum - 1] || st.stageNum} · ${st.lvLabel}</button>`;
                                    }).join('')}
                                </div>

                                <div id="hskQuickToolbar" class="flex flex-wrap items-center justify-between gap-2 pb-3 mb-2" style="border-bottom:1px dashed rgba(154,114,62,0.32)">
                                    <span class="hsk-scroll-filter-lbl">Lọc nội dung trong cuộn thư:</span>
                                    <div class="flex flex-wrap items-center gap-1" role="group" aria-label="Lọc bài học HSK">
                                        ${[
                                            ['all', `Tất cả (${totalHsk})`],
                                            ['todo', 'Chưa xong'],
                                            ['vocab', '📚 Từ'],
                                            ['strokes', '✍️ Nét'],
                                            ['grammar', '📖 Ngữ pháp'],
                                            ['other', '🎧 Khác']
                                        ].map(([fk, fl]) => `
                                            <button type="button" data-hsk-filter="${fk}" onclick="PersonalizedRoadmapEngine.applyHskRoadmapFilter('${fk}')" class="rm-btn ${(this._hskFilter || 'all') === fk ? 'rm-btn--primary' : 'rm-btn--ghost'}" style="height:28px;padding:0 10px;font-size:11.5px">${fl}</button>
                                        `).join('')}
                                    </div>
                                </div>

                                <div class="hsk-cult-timeline" id="hskCultTimeline">
                                    <div class="hsk-cult-spine" aria-hidden="true"><span class="hsk-cult-spine-fill" id="hskSpineProgress"></span></div>
                                    ${(this.hskStages || []).map((st, stIdx) => {
                                        const stDone = st.steps.filter(x => hskDoneSteps.includes(x.id)).length;
                                        const isDoneAll = stDone === st.steps.length;
                                        const isActive = st.stageNum === hskCurStage && !isDoneAll;
                                        const isOpen = this._isDetailsOpen(`hsk-stage-${st.stageNum}`, st.stageNum === hskCurStage);
                                        const artUrl = st.art || '/assets/vn-art/khue-van-cac-suong.jpg';
                                        const roman = ROMAN[st.stageNum - 1] || String(st.stageNum);
                                        const gateLabel = st.stageNum === 1 ? 'Cần đạt: Định bậc Radar' : `Cần đạt: Thi thử ${st.lvLabel} ≥ 60%`;
                                        const badgeHtml = isDoneAll
                                            ? `<span class="hsk-cult-st-badge hsk-cult-st-badge--done">✓ Hoàn thành</span>`
                                            : isActive
                                                ? `<span class="hsk-cult-st-badge hsk-cult-st-badge--active">Đang mở học</span>`
                                                : `<span class="hsk-cult-st-badge hsk-cult-st-badge--muted">Quyển ${roman} · ${st.lvLabel}</span>`;
                                        return `
                                            <div class="hsk-cult-stage-wrap ${isOpen ? 'is-open' : ''}" id="hsk-stage-${st.stageNum}" data-open="${isOpen ? '1' : '0'}" style="--st-idx:${Math.min(stIdx, 5)}">
                                                <span class="hsk-cult-node ${isDoneAll ? 'is-done' : isActive ? 'is-current' : ''}" aria-hidden="true">${isDoneAll ? '✓' : (ZH_NUM[st.stageNum - 1] || roman)}</span>
                                                <span class="hsk-cult-connector" aria-hidden="true"></span>
                                                <button type="button" class="hsk-scroll-ch-head" aria-expanded="${isOpen ? 'true' : 'false'}" onclick="PersonalizedRoadmapEngine.toggleHskScrollChapter(${st.stageNum})">
                                                    <span class="hsk-scroll-ch-art" aria-hidden="true" style="background-image:url('${artUrl}')"></span>
                                                    <span class="hsk-scroll-roman" aria-hidden="true">${String(st.stageNum).padStart(2, '0')}</span>
                                                    <div style="min-width:0;flex:1">
                                                        <div class="flex flex-wrap items-center">
                                                            ${badgeHtml}
                                                            <span class="hsk-cult-gate">${gateLabel}</span>
                                                        </div>
                                                        <h4 class="hsk-scroll-ch-title">${st.title.replace(/^Chặng \d+ · /, `Quyển ${roman} · `)}</h4>
                                                        <p class="hsk-scroll-ch-desc">${st.description || st.subtitle || ''}</p>
                                                    </div>
                                                    <div class="hsk-scroll-ch-right">
                                                        <div class="hsk-scroll-ch-count">${stDone} / ${st.steps.length}</div>
                                                        <div class="hsk-scroll-ch-sub">bước hoàn thành</div>
                                                        <span class="hsk-scroll-toggle-pill mt-1.5">${isOpen ? 'Thu cuộn' : 'Mở quyển'} <span class="hsk-scroll-chev">▾</span></span>
                                                    </div>
                                                </button>
                                                <div class="hsk-scroll-ch-body" data-open="${isOpen ? '1' : '0'}">
                                                    <div class="hsk-scroll-ch-inner">
                                                        <div class="rm-lessons">
                                        ${(st.modules || [1, 2, 3, 4]).map((_, mIdx) => {
                                            const modNum = mIdx + 1;
                                            const modSteps = st.steps.filter(s => (s.moduleNum || 1) === modNum);
                                            if (!modSteps.length) return '';
                                            const modDone = modSteps.filter(x => hskDoneSteps.includes(x.id) || this.getHskStepProgress(x, snap).met).length;
                                            const modNums = (st.modules || [1, 2, 3, 4]).map((__, idx) => idx + 1);
                                            const firstUnfinishedMod = (modNums.find(m => st.steps.filter(s => (s.moduleNum || 1) === m).some(x => !hskDoneSteps.includes(x.id))) || 1);
                                            const modTitle = (st.modules && st.modules[modNum - 1]) || `Học phần ${modNum}`;
                                            const firstTodoInMod = modSteps.find(x => !hskDoneSteps.includes(x.id) && !this.getHskStepProgress(x, snap).met) || modSteps[0];
                                            return `
                                                <details id="hsk-mod-${st.stageNum}-${modNum}" class="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-900/40" ${this._isDetailsOpen(`hsk-mod-${st.stageNum}-${modNum}`, modNum === firstUnfinishedMod) ? 'open' : ''}>
                                                    <summary class="px-3.5 py-2.5 flex items-center justify-between gap-2 cursor-pointer select-none text-xs font-bold text-slate-800 dark:text-slate-200">
                                                        <span>${modTitle}</span>
                                                        <span class="px-2 py-0.5 rounded-md ${modDone === modSteps.length ? 'bg-emerald-100 text-emerald-800' : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/80'} text-[11px] font-semibold tabular-nums">${modDone}/${modSteps.length} bước</span>
                                                    </summary>
                                                    <div class="px-2.5 pb-2.5 space-y-1.5">
                                                        <div class="flex flex-wrap items-center justify-between gap-2 px-2.5 py-2 rounded-lg" style="background:#FEF7ED;border:1px dashed #D4B483">
                                                            <div class="text-[11px] font-bold flex-1 min-w-0" style="color:#8C2119">${(st.moduleGoals && st.moduleGoals[modNum - 1]) ? st.moduleGoals[modNum - 1] : `🎯 Học trọn ${modTitle}`}</div>
                                                            <div class="flex items-center gap-1.5 shrink-0">
                                                                ${firstTodoInMod ? `<button type="button" data-hsk-topic-loop="${st.stageNum}-${modNum}" onclick="PersonalizedRoadmapEngine.startHskStep('${firstTodoInMod.id}', this)" class="rm-btn rm-btn--primary" style="height:26px;padding:0 10px;font-size:11px">▶ Học trọn chủ đề</button>` : ''}
                                                                ${st.stageNum >= 2 && st.stageNum <= 7 && mIdx < 12 ? `<button type="button" data-hsk-topic-dlg="${st.stageNum - 1}-${mIdx}" onclick="window.openHskStudio && window.openHskStudio({ tab: 'exam', subMode: 'dialogue', dialogueIdx: ${mIdx}, level: ${st.stageNum - 1} })" class="rm-btn rm-btn--ghost" style="height:26px;padding:0 10px;font-size:11px">💬 Hội thoại A/B</button>` : ''}
                                                            </div>
                                                        </div>
                                                        ${modSteps.map(step => {
                                                            const prog = this.getHskStepProgress(step, snap);
                                                            const isDone = hskDoneSteps.includes(step.id) || prog.met;
                                                            const isCurrent = isActive && nextHskStep && nextHskStep.id === step.id;
                                                            const skillCls = `rm-part-tag--${step.skill === 'write' ? 'vocab' : step.skill || 'vocab'}`;
                                                            return `
                                                                <div class="rm-lesson-row ${isCurrent ? 'is-current' : ''}" data-hsk-action="${step.action || ''}" data-hsk-done="${isDone ? '1' : '0'}">
                                                                    ${isCurrent ? '<span class="rm-bookmark-ribbon" title="Bước đang học" aria-hidden="true"></span>' : ''}
                                                                    <div class="rm-node-dot ${isDone ? 'is-done' : isCurrent ? 'is-current' : ''}">
                                                                        ${isDone ? '<i class="fa-solid fa-check" style="font-size:10px"></i>' : `H${st.lv}`}
                                                                    </div>
                                                                    <div class="rm-lesson-body">
                                                                        <div class="rm-lesson-top">
                                                                            <span class="rm-part-tag ${skillCls}">${step.tag}</span>
                                                                            ${isCurrent ? '<span class="rm-pill rm-pill--cobalt" style="padding:1px 8px;font-size:10.5px">Đang học</span>' : ''}
                                                                            <span class="rm-sec-meta" style="font-weight:600">${prog.label}</span>
                                                                        </div>
                                                                        <h5 class="rm-lesson-title">${step.title}</h5>
                                                                        <p class="rm-lesson-obj">${step.desc}</p>
                                                                    </div>
                                                                    <div class="rm-lesson-cta flex items-center gap-1.5">
                                                                        <button type="button" onclick="PersonalizedRoadmapEngine.toggleHskStepDone('${step.id}')" class="rm-btn rm-btn--ghost" style="height:30px;padding:0 9px;font-size:11px" title="Đánh dấu hoàn thành bước">${isDone ? '✓ Xong' : 'Chốt'}</button>
                                                                        <button type="button" data-hsk-step-btn="${step.id}" onclick="PersonalizedRoadmapEngine.startHskStep('${step.id}', this)" class="rm-btn ${isCurrent ? 'rm-btn--primary' : 'rm-btn--subtle'}" style="height:30px;padding:0 12px;font-size:11.5px">${step.action === 'hsk-postmortem' ? 'Chốt Chặng →' : isDone ? 'Ôn lại →' : 'Học ngay →'}</button>
                                                                    </div>
                                                                </div>
                                                            `;
                                                        }).join('')}
                                                    </div>
                                                </details>
                                            `;
                                        }).join('')}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        `;
                                    }).join('')}
                                </div>
                                <div class="hsk-scroll-footer-seal">学无止境 · Hoàn trọn 10 quyển — Tinh thông HSK 0 → 9</div>
                            </div>
                        </div>
                        <div class="hsk-scroll-roller hsk-scroll-roller--bottom" onclick="document.getElementById('hskAncientScroll')?.scrollIntoView({ behavior: 'smooth', block: 'start' })" title="Cuộn về đầu thư quyển">
                            <span class="hsk-scroll-roller-label">↑ Về đầu cuộn</span>
                        </div>
                    </div>
                </div>
            `;
            if (this._hskFilter && this._hskFilter !== 'all') this.applyHskRoadmapFilter(this._hskFilter);
            this._mountHskEditorialMotion();
            return;
        }

        if (activeTrack === 'thpt') {
            const { unlockedMaxStage: thptUnlockedMax, doneSteps: thptDoneSteps, passed: thptPassed } = this.calculateThptUnlockState();
            if (!this._lazyThptVocabTriggered && window.DocumentToolkit && typeof window.DocumentToolkit.ensureThptVocabBanks === 'function') {
                this._lazyThptVocabTriggered = true;
                window.DocumentToolkit.ensureThptVocabBanks()
                    .then(() => {
                        if (this.getActiveTrack() === 'thpt') this.renderRoadmapView();
                    })
                    .catch(() => {});
            } else if (!this._lazyVocabTriggered && window.DocumentToolkit && typeof window.DocumentToolkit.ensureVocabBank === 'function') {
                this._lazyVocabTriggered = true;
                window.DocumentToolkit.ensureVocabBank(thptUnlockedMax >= 6 ? 'all' : 'b2').catch(() => {});
            }
            const thptStepStates = this.getThptStepStates();
            const thptDoneCount = (this.thptStages || []).reduce((s, st) => s + st.steps.filter(x => thptDoneSteps.includes(x.id)).length, 0);
            const thptPct = totalThpt > 0 ? Math.round((thptDoneCount / totalThpt) * 100) : 0;
            const thptGoal = this.getThptTargetScore();
            const curThptSt = (this.thptStages || []).find(s => s.stageNum === thptUnlockedMax) || this.thptStages[0];
            const nextThptStep = (curThptSt?.steps || []).find(x => thptStepStates[x.id]?.status === 'current') || curThptSt?.steps?.[0];
            const formatStats = this.getThptFormatStats(thptDoneSteps);

            container.innerHTML = `
                <div class="rm-shell">
                    ${trackSwitchHtml}
                    <div class="rm-card artisan-voyage-banner" data-rm-track="thpt" style="padding:16px 18px">
                        <div class="rm-hero-grid">
                            <div>
                                <div class="rm-eyebrow-row">
                                    <span class="rm-pill rm-pill--rose">LUỒNG C · THPT QUỐC GIA 2025+ (0% NGHE)</span>
                                    <span class="rm-pill">Chặng ${thptUnlockedMax}/${totalThptStages}</span>
                                    <span class="rm-pill">${thptDoneCount}/${totalThpt} bước</span>
                                </div>
                                <h2 class="rm-title" style="font-size:19px">
                                    Mục tiêu <span class="rm-title-accent">${thptGoal}+ / 10.0 THPT</span> · Cày Lặp Xoắn Ốc
                                </h2>
                                <p class="rm-subtitle">
                                    Lộ trình <strong>${totalThptStages} Chặng · ${totalThpt} bước</strong>: Từ vựng cực khó B2–C1–C2 (Recall ≥ 85%) · Lõi Ngữ pháp THPT · 5 Dạng Bài Dễ → Vừa → Khó · Trộn <strong>70/30 chống quên</strong> &amp; Rematch 0 lỗi FSRS.
                                </p>
                                <div class="rm-actions-row">
                                    ${nextThptStep ? `
                                        <button type="button" onclick="PersonalizedRoadmapEngine.startThptStep('${nextThptStep.id}', this)" class="rm-btn rm-btn--primary">
                                            <i class="fa-solid fa-play text-[11px]"></i>
                                            <span>Học tiếp · Chặng ${thptUnlockedMax}</span>
                                        </button>
                                    ` : ''}
                                    <button type="button" onclick="PersonalizedRoadmapEngine.openThptMockLibrary(this)" class="rm-btn rm-btn--ghost">
                                        <i class="fa-solid fa-layer-group text-[11px]"></i>
                                        <span>Kho Đề Mock THPT</span>
                                    </button>
                                    <button type="button" onclick="PersonalizedRoadmapEngine.openEditGoalModal()" class="rm-btn rm-btn--ghost">
                                        <i class="fa-solid fa-sliders text-[11px]"></i>
                                        <span>Đặt mục tiêu (0–10.0) &amp; Ngày thi</span>
                                    </button>
                                </div>
                            </div>
                            <div class="rm-kpis">
                                <div class="rm-kpi-col">
                                    <span class="rm-kpi-label">Còn lại</span>
                                    <span class="rm-kpi-val">${daysRemaining !== null ? daysRemaining : '—'}</span>
                                    <span class="rm-kpi-sub">${daysRemaining !== null ? 'ngày thi' : 'Chưa đặt ngày'}</span>
                                </div>
                                <div class="rm-kpi-col">
                                    <span class="rm-kpi-label">Mục tiêu</span>
                                    <span class="rm-kpi-val">${thptGoal}</span>
                                    <span class="rm-kpi-sub">/ 10.0 điểm</span>
                                </div>
                                <div class="rm-kpi-col">
                                    <span class="rm-kpi-label">Tiến độ</span>
                                    <span class="rm-kpi-val">${thptPct}%</span>
                                    <span class="rm-kpi-sub">${thptDoneCount}/${totalThpt} bước</span>
                                </div>
                            </div>
                        </div>
                        ${this.getScholarSeal(thptPct)}
                    </div>

                    <div class="rm-card" style="padding:14px 16px">
                        <div class="rm-sec-head" style="margin-bottom:10px">
                            <h3 class="rm-sec-title">Thang Phản Xạ 5 Dạng Đề THPT (Form 40 câu / 50 phút)</h3>
                            <span class="rm-sec-meta">Theo dõi độ phủ từng dạng bài qua 10 Chặng</span>
                        </div>
                        <div class="rm-cefr-4skills" style="grid-template-columns:repeat(auto-fit,minmax(160px,1fr))" aria-label="Tiến độ 5 dạng bài THPT">
                            ${(this.thptPillars || []).map(p => {
                                const b = formatStats[p.id] || { done: 0, total: 0, pct: 0 };
                                return `
                                    <div class="rm-cefr-skill-item is-${p.tone}">
                                        <div class="rm-cefr-skill-top">
                                            <span class="rm-cefr-skill-name">${p.label}</span>
                                            <span class="rm-cefr-skill-val">${b.done}/${b.total} (${b.pct}%)</span>
                                        </div>
                                        <div class="rm-cefr-skill-track"><div class="rm-cefr-skill-fill" style="width:${b.pct}%"></div></div>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    </div>

                    <div class="rm-card">
                        <div class="rm-sec-head" style="margin-bottom:10px">
                            <h3 class="rm-sec-title">10 Chặng THPT Quốc Gia (Band 0.0 → 10.0) · Tổng ${totalThpt} bước</h3>
                            <span class="rm-sec-meta">Mỗi Chặng khóa cứng 4 Học phần (36 bước/Chặng)</span>
                        </div>
                        <div class="rm-stage-nav" style="margin-bottom:14px">
                            ${(this.thptStages || []).map(st => {
                                const doneInSt = st.steps.filter(x => thptDoneSteps.includes(x.id)).length;
                                const isDoneSt = doneInSt === st.steps.length || thptPassed.includes(st.stageNum);
                                const isCurSt = st.stageNum === thptUnlockedMax && !isDoneSt;
                                return `
                                    <button type="button" onclick="const d=document.getElementById('thpt-stage-${st.stageNum}');if(d){d.open=true;PersonalizedRoadmapEngine._loadDetailsState()['thpt-stage-${st.stageNum}']=true;PersonalizedRoadmapEngine._saveDetailsState();d.scrollIntoView({behavior:'smooth',block:'nearest'});}" class="rm-stage-chip rm-stage--t${st.stageNum} ${isCurSt ? 'is-current' : ''}">
                                        <span>${isDoneSt ? '✓' : isCurSt ? '●' : st.stageNum <= thptUnlockedMax ? '○' : '<i class="fa-solid fa-lock text-[9px] opacity-70"></i>'} Chặng ${st.stageNum}</span>
                                        <span style="opacity:0.75">${st.bandMin}–${st.bandMax}</span>
                                    </button>
                                `;
                            }).join('')}
                        </div>
                        <div class="rm-stages-stack">
                        ${(this.thptStages || []).map(st => {
                            const stDone = st.steps.filter(x => thptDoneSteps.includes(x.id)).length;
                            const isUnlocked = st.stageNum <= thptUnlockedMax;
                            const isDoneAll = stDone === st.steps.length || thptPassed.includes(st.stageNum);
                            const isActive = st.stageNum === thptUnlockedMax && !isDoneAll;

                            const stPill = isDoneAll
                                ? '<span class="rm-pill rm-pill--emerald">✓ Đã vượt qua</span>'
                                : isUnlocked
                                    ? `<span class="rm-pill rm-pill--cobalt">${stDone}/${st.steps.length} bước</span>`
                                    : '<span class="rm-pill"><i class="fa-solid fa-lock" style="font-size:10px"></i> Khóa</span>';

                            if (!isUnlocked) {
                                return `
                                    <div class="rm-stage rm-stage--t${st.stageNum} is-locked" id="thpt-stage-${st.stageNum}" style="opacity:0.72">
                                        <div class="rm-stage-summary" style="cursor:default">
                                            <div class="rm-stage-left">
                                                <div class="rm-stage-num"><i class="fa-solid fa-lock" style="font-size:11px"></i></div>
                                                <div class="rm-stage-info">
                                                    <div class="rm-stage-title-row">
                                                        <h4 class="rm-stage-title">${st.title}</h4>
                                                        <span class="rm-sec-meta">${st.steps.length} bước</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="rm-stage-right">${stPill}</div>
                                        </div>
                                    </div>
                                `;
                            }

                            return `
                                <details class="rm-stage rm-stage--t${st.stageNum} ${isActive ? 'is-active-stage' : ''}" id="thpt-stage-${st.stageNum}" ${this._isDetailsOpen(`thpt-stage-${st.stageNum}`, st.stageNum === thptUnlockedMax) ? 'open' : ''}>
                                    <summary class="rm-stage-summary">
                                        <div class="rm-stage-left">
                                            <div class="rm-stage-num ${isDoneAll ? 'is-done' : isUnlocked ? 'is-current' : ''}">
                                                ${isDoneAll ? '<i class="fa-solid fa-check"></i>' : st.stageNum}
                                            </div>
                                            <div class="rm-stage-info">
                                                <div class="rm-stage-title-row">
                                                    <h4 class="rm-stage-title">${st.title}</h4>
                                                    <span class="rm-sec-meta">${st.subtitle}</span>
                                                </div>
                                                <p class="rm-stage-desc">${st.description}</p>
                                            </div>
                                        </div>
                                        <div class="rm-stage-right">
                                            ${stPill}
                                            <i class="fa-solid fa-chevron-down os-acc-chevron" style="font-size:11px;color:var(--ink-muted)"></i>
                                        </div>
                                    </summary>
                                    <div class="rm-lessons" style="gap:10px">
                                        ${[1, 2, 3, 4].map(modNum => {
                                            const modSteps = st.steps.filter(s => (s.moduleNum || 1) === modNum);
                                            if (!modSteps.length) return '';
                                            const modDone = modSteps.filter(x => thptDoneSteps.includes(x.id) || this.getThptStepProgress(x, st).met).length;
                                            const firstUnfinishedMod = ([1, 2, 3, 4].find(m => st.steps.filter(s => (s.moduleNum || 1) === m).some(x => !thptDoneSteps.includes(x.id))) || 1);
                                            const modTitle = (st.modules && st.modules[modNum - 1]) || `Học phần ${modNum}`;
                                            const modAllLocked = modSteps.every(step => (thptStepStates[step.id]?.status || 'locked') === 'locked');
                                            if (modAllLocked) {
                                                return `
                                                    <div id="thpt-mod-${st.stageNum}-${modNum}" class="rounded-xl border border-slate-200/70 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-900/30 px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                                                        <span class="font-semibold"><i class="fa-solid fa-lock text-[10px] mr-1.5 opacity-70"></i>${modTitle}</span>
                                                        <span class="text-[11px] font-medium shrink-0">Chưa mở · ${modSteps.length} bước</span>
                                                    </div>
                                                `;
                                            }
                                            return `
                                                <details id="thpt-mod-${st.stageNum}-${modNum}" class="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-900/40" ${this._isDetailsOpen(`thpt-mod-${st.stageNum}-${modNum}`, modNum === firstUnfinishedMod) ? 'open' : ''}>
                                                    <summary class="px-3.5 py-2.5 flex items-center justify-between gap-2 cursor-pointer select-none text-xs font-bold text-slate-800 dark:text-slate-200">
                                                        <span>${modTitle}</span>
                                                        <span class="px-2 py-0.5 rounded-md ${modDone === modSteps.length ? 'bg-emerald-100 text-emerald-800' : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/80'} text-[11px] font-semibold tabular-nums">${modDone}/${modSteps.length} bước</span>
                                                    </summary>
                                                    <div class="px-2.5 pb-2.5 space-y-1.5">
                                                        ${st.moduleGoals && st.moduleGoals[modNum - 1] ? `
                                                            <div class="px-2.5 py-1.5 rounded-lg text-[11px] font-bold" style="background:#FEF7ED;border:1px dashed #D4B483;color:#8C2119">${st.moduleGoals[modNum - 1]}</div>
                                                        ` : ''}
                                                        ${modSteps.map(step => {
                                                            const stObj = thptStepStates[step.id] || { status: 'locked', prog: this.getThptStepProgress(step, st) };
                                                            const prog = stObj.prog;
                                                            const isDone = stObj.status === 'completed';
                                                            const isCurrent = stObj.status === 'current';
                                                            const isStepLocked = stObj.status === 'locked';
                                                            const skillCls = `rm-part-tag--${step.skill === 'mock' ? 'read' : step.skill === 'srs' ? 'grammar' : step.skill || 'vocab'}`;
                                                            let subPills = '';
                                                            if (step.decks && step.decks.length && !isStepLocked) {
                                                                subPills = `<div class="rm-chip-strip">${step.decks.map(d => {
                                                                    const doneD = this._isVocabDeckDone(d, !!step.recall);
                                                                    const qArg = JSON.stringify({ id: step.id, track: 'thpt', decks: step.decks, recall: !!step.recall, minRecallPct: Number(step.minRecallPct) || 85, title: step.title }).replace(/"/g, '&quot;');
                                                                    const tabArg = step.studyTab || (step.recall ? 'spelling' : 'word');
                                                                    return `<button type="button" onclick="PersonalizedRoadmapEngine.openVocabDeck('${d.replace(/'/g, "\\'")}', { tab: '${tabArg}', queue: ${qArg}, triggerBtn: this })" class="rm-link-pill">${doneD ? '✓ ' : ''}${d}</button>`;
                                                                }).join('')}</div>`;
                                                            } else if (step.topics && step.topics.length && !isStepLocked) {
                                                                subPills = `<div class="rm-chip-strip">${step.topics.map(tp => `<button type="button" onclick="PersonalizedRoadmapEngine.openGrammarSlug('${tp.slug}', ${!!step.speedDrill})" class="rm-link-pill">${tp.label}</button>`).join('')}</div>`;
                                                            }
                                                            return `
                                                                <div class="rm-lesson-row ${isCurrent ? 'is-current' : ''} ${isStepLocked ? 'is-locked' : ''}">
                                                                    ${isCurrent ? '<span class="rm-bookmark-ribbon" title="Bước đang học" aria-hidden="true"></span>' : ''}
                                                                    <div class="rm-node-dot ${isDone ? 'is-done' : isCurrent ? 'is-current' : ''}">
                                                                        ${isDone ? '<i class="fa-solid fa-check" style="font-size:10px"></i>' : isStepLocked ? '<i class="fa-solid fa-lock" style="font-size:9px"></i>' : st.stageNum}
                                                                    </div>
                                                                    <div class="rm-lesson-body">
                                                                        <div class="rm-lesson-top">
                                                                            <span class="rm-part-tag ${skillCls}">${step.tag}</span>
                                                                            ${isCurrent ? '<span class="rm-pill rm-pill--cobalt" style="padding:1px 8px;font-size:10.5px">Đang học</span>' : ''}
                                                                            <span class="rm-sec-meta" style="font-weight:600">${isDone ? '✓ ' + prog.label : prog.label}</span>
                                                                        </div>
                                                                        <h5 class="rm-lesson-title">${step.title}</h5>
                                                                        <p class="rm-lesson-obj">${step.desc}</p>
                                                                        ${subPills}
                                                                    </div>
                                                                    <div class="rm-lesson-cta">
                                                                        ${isStepLocked ? '<span class="rm-sec-meta">Chưa mở</span>' : `
                                                                            <button type="button" onclick="PersonalizedRoadmapEngine.startThptStep('${step.id}', this)" class="rm-btn ${isCurrent ? 'rm-btn--primary' : 'rm-btn--subtle'}" style="height:30px;padding:0 12px;font-size:11.5px">${step.action === 'thpt-mock' ? 'Thi Chặng →' : step.action === 'srs-clear' ? 'Dọn FSRS →' : step.action === 'thpt-postmortem' ? 'Chốt Take Note →' : isDone ? 'Luyện lại →' : 'Học ngay →'}</button>
                                                                        `}
                                                                    </div>
                                                                </div>
                                                            `;
                                                        }).join('')}
                                                    </div>
                                                </details>
                                            `;
                                        }).join('')}
                                        ${isUnlocked && !isDoneAll && st.stageNum < totalThptStages ? `
                                            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px;border-top:1px dashed var(--border-hairline);background:rgba(225,29,72,0.04)">
                                                <span style="font-size:12px;color:var(--ink-secondary)">Muốn mở nhanh <strong>Chặng ${st.stageNum + 1}</strong>? Hoàn tất ≥ ${Math.ceil(st.steps.length * 0.65)}/${st.steps.length} bước + 0 nợ FSRS rồi thi vượt Chặng (≥ ${st.minPassPct}% · 0% Nghe).</span>
                                                <button type="button" onclick="PersonalizedRoadmapEngine.startMiniCheck(${st.stageNum}, 'thpt')" class="rm-btn rm-btn--ghost" style="height:30px;padding:0 12px;font-size:12px">
                                                    Thi vượt Chặng ${st.stageNum} (${stDone}/${st.steps.length})
                                                </button>
                                            </div>
                                        ` : ''}
                                    </div>
                                </details>
                            `;
                        }).join('')}
                        </div>
                    </div>
                </div>
            `;
            if (this._hskFilter && this._hskFilter !== 'all') this.applyHskRoadmapFilter(this._hskFilter);
            this._mountHskEditorialMotion();
            return;
        }

        if (activeTrack === 'cefr') {
            const { unlockedMaxStage: cefrUnlockedMax, doneSteps, passed: cefrPassed } = this.calculateCefrUnlockState();
            if (cefrUnlockedMax >= 4 && !this._lazyVocabTriggered && window.DocumentToolkit && typeof window.DocumentToolkit.ensureVocabBank === 'function') {
                this._lazyVocabTriggered = true;
                window.DocumentToolkit.ensureVocabBank(cefrUnlockedMax >= 5 ? 'all' : 'b2').catch(() => {});
            }
            const cefrStepStates = this.getCefrStepStates();
            const totalCefr = this.cefrStages.reduce((s, st) => s + st.steps.length, 0);
            const doneCefrCount = this.cefrStages.reduce((s, st) => s + st.steps.filter(x => doneSteps.includes(x.id)).length, 0);
            const cefrPct = totalCefr > 0 ? Math.round((doneCefrCount / totalCefr) * 100) : 0;
            const cefrAudioTotal = Number(window._cefrPacksTotalCount) || 383;
            const cefrPl = this.getCefrPlacementResult();

            container.innerHTML = `
                <div class="rm-shell">
                    ${trackSwitchHtml}
                    <div class="rm-card artisan-voyage-banner" data-rm-track="cefr" style="padding:16px 18px">
                        <div class="rm-hero-grid">
                            <div>
                                <div class="rm-eyebrow-row">
                                    <span class="rm-pill rm-pill--emerald">Lộ trình CEFR A1 → C2</span>
                                    <span class="rm-pill">${doneCefrCount}/${totalCefr} bước</span>
                                </div>
                                <h2 class="rm-title" style="font-size:19px">
                                    Lộ trình <span class="rm-title-accent">A1 → C2 · 4 Kỹ năng</span> Toàn diện
                                </h2>
                                <p class="rm-subtitle">
                                    Lộ trình <strong>6 Chương · ${totalCefr} bài</strong> tích lũy thật: Từ vựng Recall ≥ 80% · 35 Ngữ pháp ≥ 80% · ${cefrAudioTotal} Audio + 600 Chép · 60W / 60S AI · Capstone CEFR độc lập.
                                </p>
                                <div class="rm-actions-row">
                                    <button type="button" id="btnOpenCefrPlacement" onclick="PersonalizedRoadmapEngine.openCefrPlacementModal()" class="rm-btn rm-btn--primary">
                                        <i class="fa-solid fa-compass text-[11px]"></i>
                                        <span>${cefrPl ? `Định bậc lại (Hiện: ${this._escArenaHtml(cefrPl.placedLevel)})` : 'Kiểm tra đầu vào A1→C2 (Nhảy bậc)'}</span>
                                    </button>
                                    <button type="button" onclick="if(typeof openEllloModal==='function') openEllloModal('A1')" class="rm-btn rm-btn--ghost">
                                        <i class="fa-solid fa-headphones text-[11px]"></i>
                                        <span>Phòng Audio Bản Xứ (A1–C2)</span>
                                    </button>
                                    <button type="button" onclick="PersonalizedRoadmapEngine.openEditGoalModal()" class="rm-btn rm-btn--ghost">
                                        <i class="fa-solid fa-sliders text-[11px]"></i>
                                        <span>Đặt ngày &amp; mục tiêu</span>
                                    </button>
                                </div>
                            </div>
                            <div class="rm-kpis">
                                <div class="rm-kpi-col">
                                    <span class="rm-kpi-label">Cấp độ</span>
                                    <span class="rm-kpi-val">${cefrPl ? this._escArenaHtml(cefrPl.placedLevel) : 'A1–C2'}</span>
                                    <span class="rm-kpi-sub">${cefrPl ? 'đã định bậc' : '6 chặng'}</span>
                                </div>
                                <div class="rm-kpi-col">
                                    <span class="rm-kpi-label">Nghe thật</span>
                                    <span class="rm-kpi-val">${cefrAudioTotal + 600}+</span>
                                    <span class="rm-kpi-sub">${cefrAudioTotal} + 600 bài</span>
                                </div>
                                <div class="rm-kpi-col">
                                    <span class="rm-kpi-label">Tiến độ</span>
                                    <span class="rm-kpi-val">${cefrPct}%</span>
                                    <span class="rm-kpi-sub">${doneCefrCount}/${totalCefr} bước</span>
                                </div>
                            </div>
                        </div>
                        ${this.getScholarSeal(cefrPct)}
                    </div>

                    <div id="cefrE2AnalyticsGrid" class="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        ${this._renderCefr4SkillChartHtml()}
                        ${this._renderCefrSrsCardHtml()}
                    </div>

                    <div class="rm-card">
                        <div class="rm-sec-head" style="margin-bottom:10px">
                            <h3 class="rm-sec-title">6 Chương CEFR (A1 → C2) · Tổng ${totalCefr} bài (24–30 bài/chương)</h3>
                            <span class="rm-sec-meta">Mỗi chương chia 4 Học phần chuyên sâu</span>
                        </div>
                        <div class="rm-stage-nav" style="margin-bottom:14px">
                            ${this.cefrStages.map(st => {
                                const doneInSt = st.steps.filter(x => doneSteps.includes(x.id)).length;
                                const isDoneSt = doneInSt === st.steps.length || cefrPassed.includes(st.stageNum);
                                const isCurSt = st.stageNum === cefrUnlockedMax && !isDoneSt;
                                return `
                                    <button type="button" onclick="const d=document.getElementById('cefr-stage-${st.level}');if(d){d.open=true;PersonalizedRoadmapEngine._loadDetailsState()['cefr-stage-${st.level}']=true;PersonalizedRoadmapEngine._saveDetailsState();d.scrollIntoView({behavior:'smooth',block:'nearest'});}" class="rm-stage-chip rm-stage--t${st.stageNum} ${isCurSt ? 'is-current' : ''}">
                                        <span>${isDoneSt ? '✓' : isCurSt ? '●' : st.stageNum <= cefrUnlockedMax ? '○' : '<i class="fa-solid fa-lock text-[9px] opacity-70"></i>'} ${st.level}</span>
                                        <span style="opacity:0.75">${doneInSt}/${st.steps.length}</span>
                                    </button>
                                `;
                            }).join('')}
                        </div>
                        <div class="rm-stages-stack">
                        ${this.cefrStages.map(st => {
                            const stDone = st.steps.filter(x => doneSteps.includes(x.id)).length;
                            const isUnlocked = st.stageNum <= cefrUnlockedMax;
                            const isDoneAll = stDone === st.steps.length || cefrPassed.includes(st.stageNum);
                            const isActive = st.stageNum === cefrUnlockedMax && !isDoneAll;

                            const cefrPill = isDoneAll
                                ? '<span class="rm-pill rm-pill--emerald">✓ Đã vượt qua</span>'
                                : isUnlocked
                                    ? `<span class="rm-pill rm-pill--cobalt">${stDone}/${st.steps.length} bước</span>`
                                    : '<span class="rm-pill"><i class="fa-solid fa-lock" style="font-size:10px"></i> Khóa</span>';

                            if (!isUnlocked) {
                                return `
                                    <div class="rm-stage rm-stage--t${st.stageNum} is-locked" id="cefr-stage-${st.level}" style="opacity:0.72">
                                        <div class="rm-stage-summary" style="cursor:default">
                                            <div class="rm-stage-left">
                                                <div class="rm-stage-num"><i class="fa-solid fa-lock" style="font-size:11px"></i></div>
                                                <div class="rm-stage-info">
                                                    <div class="rm-stage-title-row">
                                                        <h4 class="rm-stage-title">${st.title}</h4>
                                                        <span class="rm-sec-meta">${st.steps.length} bài</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="rm-stage-right">${cefrPill}</div>
                                        </div>
                                    </div>
                                `;
                            }

                            return `
                                <details class="rm-stage rm-stage--t${st.stageNum} ${isActive ? 'is-active-stage' : ''}" id="cefr-stage-${st.level}" ${this._isDetailsOpen(`cefr-stage-${st.level}`, st.stageNum === cefrUnlockedMax) ? 'open' : ''}>
                                    <summary class="rm-stage-summary">
                                        <div class="rm-stage-left">
                                            <div class="rm-stage-num ${isDoneAll ? 'is-done' : isUnlocked ? 'is-current' : ''}">
                                                ${isDoneAll ? '<i class="fa-solid fa-check"></i>' : st.level}
                                            </div>
                                            <div class="rm-stage-info">
                                                <div class="rm-stage-title-row">
                                                    <h4 class="rm-stage-title">${st.title}</h4>
                                                    <span class="rm-sec-meta">${st.subtitle}</span>
                                                </div>
                                                <p class="rm-stage-desc">${st.description}</p>
                                            </div>
                                        </div>
                                        <div class="rm-stage-right">
                                            ${cefrPill}
                                            <i class="fa-solid fa-chevron-down os-acc-chevron" style="font-size:11px;color:var(--ink-muted)"></i>
                                        </div>
                                    </summary>
                                    <div class="rm-lessons" style="gap:10px">
                                        ${isUnlocked ? (() => {
                                            const stats = this.getCefrFourSkillStats(st);
                                            const items = [
                                                { key: 'listen', tone: 'listen' },
                                                { key: 'read', tone: 'read' },
                                                { key: 'write', tone: 'write' },
                                                { key: 'speak', tone: 'speak' }
                                            ];
                                            return `<div class="rm-cefr-4skills" aria-label="Tiến độ 4 kỹ năng ${st.level}">
                                                ${items.map(it => {
                                                    const b = stats[it.key];
                                                    return `<div class="rm-cefr-skill-item is-${it.tone}">
                                                        <div class="rm-cefr-skill-top">
                                                            <span class="rm-cefr-skill-name">${b.label}</span>
                                                            <span class="rm-cefr-skill-val">${b.done}/${b.total} (${b.pct}%)</span>
                                                        </div>
                                                        <div class="rm-cefr-skill-track"><div class="rm-cefr-skill-fill" style="width:${b.pct}%"></div></div>
                                                    </div>`;
                                                }).join('')}
                                            </div>`;
                                        })() : ''}
                                        ${[1, 2, 3, 4].map(modNum => {
                                            const modSteps = st.steps.filter(s => (s.moduleNum || 1) === modNum);
                                            if (!modSteps.length) return '';
                                            const modDone = modSteps.filter(x => doneSteps.includes(x.id) || this.getCefrStepProgress(x, st).met).length;
                                            const firstUnfinishedMod = ([1, 2, 3, 4].find(m => st.steps.filter(s => (s.moduleNum || 1) === m).some(x => !doneSteps.includes(x.id))) || 1);
                                            const modTitle = (st.modules && st.modules[modNum - 1]) || `Học phần ${modNum}`;
                                            const modAllLocked = modSteps.every(step => (cefrStepStates[step.id]?.status || 'locked') === 'locked');
                                            if (modAllLocked) {
                                                return `
                                                    <div id="cefr-mod-${st.level}-${modNum}" class="rounded-xl border border-slate-200/70 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-900/30 px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                                                        <span class="font-semibold"><i class="fa-solid fa-lock text-[10px] mr-1.5 opacity-70"></i>${modTitle}</span>
                                                        <span class="text-[11px] font-medium shrink-0">Chưa mở · ${modSteps.length} bài</span>
                                                    </div>
                                                `;
                                            }
                                            return `
                                                <details id="cefr-mod-${st.level}-${modNum}" class="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-900/40" ${this._isDetailsOpen(`cefr-mod-${st.level}-${modNum}`, modNum === firstUnfinishedMod) ? 'open' : ''}>
                                                    <summary class="px-3.5 py-2.5 flex items-center justify-between gap-2 cursor-pointer select-none text-xs font-bold text-slate-800 dark:text-slate-200">
                                                        <span>${modTitle}</span>
                                                        <span class="px-2 py-0.5 rounded-md ${modDone === modSteps.length ? 'bg-emerald-100 text-emerald-800' : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/80'} text-[11px] font-semibold tabular-nums">${modDone}/${modSteps.length} bài</span>
                                                    </summary>
                                                    <div class="px-2.5 pb-2.5 space-y-1.5">
                                                        ${st.moduleGoals && st.moduleGoals[modNum - 1] ? `
                                                            <div class="px-2.5 py-1.5 rounded-lg text-[11px] font-bold" style="background:#FEF7ED;border:1px dashed #D4B483;color:#8C2119">${st.moduleGoals[modNum - 1]}</div>
                                                        ` : ''}
                                                        ${modSteps.map(step => {
                                                            const stObj = cefrStepStates[step.id] || { status: 'locked', prog: this.getCefrStepProgress(step, st) };
                                                            const prog = stObj.prog;
                                                            const isDone = stObj.status === 'completed';
                                                            const isCurrent = stObj.status === 'current';
                                                            const isStepLocked = stObj.status === 'locked';
                                                            const skillCls = `rm-part-tag--${step.skill || 'vocab'}`;
                                                            let subPills = '';
                                                            if (step.decks && step.decks.length && !isStepLocked) {
                                                                subPills = `<div class="rm-chip-strip">${step.decks.map(d => {
                                                                    const doneD = this._isVocabDeckDone(d, !!step.recall);
                                                                    const qArg = JSON.stringify({ id: step.id, decks: step.decks, recall: !!step.recall, title: step.title }).replace(/"/g, '&quot;');
                                                                    return `<button type="button" onclick="PersonalizedRoadmapEngine.openVocabDeck('${d.replace(/'/g, "\\'")}', { tab: '${step.recall ? 'quiz' : 'word'}', queue: ${qArg} })" class="rm-link-pill">${doneD ? '✓ ' : ''}${d}</button>`;
                                                                }).join('')}</div>`;
                                                            } else if (step.topics && step.topics.length && !isStepLocked) {
                                                                subPills = `<div class="rm-chip-strip">${step.topics.map(tp => `<button type="button" onclick="PersonalizedRoadmapEngine.openGrammarSlug('${tp.slug}', ${!!step.speedDrill})" class="rm-link-pill">${tp.label}</button>`).join('')}</div>`;
                                                            }
                                                            return `
                                                                <div class="rm-lesson-row ${isCurrent ? 'is-current' : ''} ${isStepLocked ? 'is-locked' : ''}">
                                                                    ${isCurrent ? '<span class="rm-bookmark-ribbon" title="Bài đang học" aria-hidden="true"></span>' : ''}
                                                                    <div class="rm-node-dot ${isDone ? 'is-done' : isCurrent ? 'is-current' : ''}">
                                                                        ${isDone ? '<i class="fa-solid fa-check" style="font-size:10px"></i>' : isStepLocked ? '<i class="fa-solid fa-lock" style="font-size:9px"></i>' : st.level}
                                                                    </div>
                                                                    <div class="rm-lesson-body">
                                                                        <div class="rm-lesson-top">
                                                                            <span class="rm-part-tag ${skillCls}">${step.tag}</span>
                                                                            ${isCurrent ? '<span class="rm-pill rm-pill--cobalt" style="padding:1px 8px;font-size:10.5px">Đang học</span>' : ''}
                                                                            <span class="rm-sec-meta" style="font-weight:600">${isDone ? '✓ ' + prog.label : prog.label}</span>
                                                                        </div>
                                                                        <h5 class="rm-lesson-title">${step.title}</h5>
                                                                        <p class="rm-lesson-obj">${step.desc}</p>
                                                                        ${subPills}
                                                                    </div>
                                                                    <div class="rm-lesson-cta">
                                                                        ${isStepLocked ? '<span class="rm-sec-meta">Chưa mở</span>' : `
                                                                            <button type="button" onclick="PersonalizedRoadmapEngine.startCefrStep('${step.id}')" class="rm-btn ${isCurrent ? 'rm-btn--primary' : 'rm-btn--subtle'}" style="height:30px;padding:0 12px;font-size:11.5px">${step.action === 'capstone' ? 'Thi Capstone →' : step.action === 'srs-clear' ? 'Mở SRS →' : isDone ? 'Ôn lại →' : 'Học ngay →'}</button>
                                                                        `}
                                                                    </div>
                                                                </div>
                                                            `;
                                                        }).join('')}
                                                    </div>
                                                </details>
                                            `;
                                        }).join('')}
                                        ${isUnlocked && !isDoneAll && st.stageNum < 6 ? `
                                            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px;border-top:1px dashed var(--border-hairline);background:rgba(16,185,129,0.04)">
                                                <span style="font-size:12px;color:var(--ink-secondary)">Chốt <strong>Chương ${st.level}</strong> để mở khóa <strong>${this.cefrStages[st.stageNum]?.level}</strong>: hoàn tất ≥ ${Math.ceil(st.steps.length * 0.70)}/${st.steps.length} bài (≥ 70%) + Viết &amp; Nói + 0 nợ SRS rồi thi Capstone (≥ ${this.getStageMinPassPct(st.stageNum)}%).</span>
                                                <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px">
                                                    <button type="button" id="cefrPromoBtn_${st.level}" onclick="PersonalizedRoadmapEngine.openCefrPromotionReport(${st.stageNum})" class="rm-btn rm-btn--ghost" style="height:30px;padding:0 12px;font-size:12px">
                                                        Báo cáo ${st.level}
                                                    </button>
                                                    <button type="button" onclick="PersonalizedRoadmapEngine.startMiniCheck(${st.stageNum}, 'cefr')" class="rm-btn rm-btn--ghost" style="height:30px;padding:0 12px;font-size:12px">
                                                        Thi Capstone ${st.level} (${stDone}/${st.steps.length})
                                                    </button>
                                                </div>
                                            </div>
                                        ` : (isUnlocked ? `
                                            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px;border-top:1px dashed var(--border-hairline);background:rgba(16,185,129,0.04)">
                                                <span style="font-size:12px;color:var(--ink-secondary)">${isDoneAll ? `🎉 <strong>Đã hoàn tất Chương ${st.level}</strong> — xem tổng kết năng lực 4 kỹ năng &amp; điểm Capstone.` : `Hoàn thiện <strong>Chương ${st.level}</strong>: kiểm tra tổng kết năng lực hoặc thi Capstone (≥ ${this.getStageMinPassPct(st.stageNum)}%).`}</span>
                                                <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px">
                                                    <button type="button" id="cefrPromoBtn_${st.level}" onclick="PersonalizedRoadmapEngine.openCefrPromotionReport(${st.stageNum})" class="rm-btn rm-btn--ghost" style="height:30px;padding:0 12px;font-size:12px">
                                                        Xem Báo cáo thăng hạng ${st.level}
                                                    </button>
                                                    ${st.stageNum === 6 && !isDoneAll ? `
                                                        <button type="button" onclick="PersonalizedRoadmapEngine.startMiniCheck(${st.stageNum}, 'cefr')" class="rm-btn rm-btn--ghost" style="height:30px;padding:0 12px;font-size:12px">
                                                            Thi Capstone ${st.level} (${stDone}/${st.steps.length})
                                                        </button>
                                                    ` : ''}
                                                </div>
                                            </div>
                                        ` : '')}
                                    </div>
                                </details>
                            `;
                        }).join('')}
                        </div>
                    </div>

                    ${this.renderAimGuardCardHtml()}
                </div>
            `;
            if (this._hskFilter && this._hskFilter !== 'all') this.applyHskRoadmapFilter(this._hskFilter);
            this._mountHskEditorialMotion();
            return;
        }

        this.loadToeicTestLibraryIndex();
        const gapStats = this.calculateGapStats();
        const { currentStageId, unlockedMaxStage, baselineStageId, passedChecks, currentActiveNodeId, nodeStates } = this.calculateNodeStates();

        const badge = document.getElementById('urgentRushBadge');
        if (badge) {
            if (isUrgent) badge.classList.remove('hidden');
            else badge.classList.add('hidden');
        }

        const totalStages = toeicTotalStages;
        const maxStageId = this.roadmapStages.reduce((m, s) => Math.max(m, s.stageId), 1);
        const totalLessons = toeicTotalLessons;
        const completedCount = Object.values(nodeStates).filter(s => s && (s.status === 'completed' || s.status === 'exempted')).length;
        const overallPct = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;
        const activeNodeObj = currentActiveNodeId ? this.findNode(currentActiveNodeId) : null;

        const statusPillHtml = !hasTested
            ? '<span class="rm-pill rm-pill--amber"><span class="rm-pill-dot"></span>Chưa chẩn đoán đầu vào</span>'
            : isUrgent
                ? '<span class="rm-pill rm-pill--rose"><span class="rm-pill-dot"></span>Cần tăng tốc</span>'
                : '<span class="rm-pill rm-pill--emerald"><span class="rm-pill-dot"></span>Tiến độ ổn định</span>';

        const shortPillarLabels = {
            'gap-part12-listening': 'Part 1–2 · Tranh & Hỏi đáp',
            'gap-part34-paraphrase': 'Part 3–4 · Hội thoại & Bài nói',
            'gap-part5-grammar': 'Part 5 · Ngữ pháp trọng tâm',
            'gap-part5-vocab': 'Part 5 · Từ vựng công sở',
            'gap-part6-insertion': 'Part 6 · Điền đoạn văn',
            'gap-part7-multi': 'Part 7 · Đọc hiểu đa đoạn'
        };

        container.innerHTML = `
            <div class="rm-shell">
                ${trackSwitchHtml}
                <!-- 1. MINIMALIST COMMAND HEADER -->
                <div class="rm-card artisan-voyage-banner" data-rm-track="toeic">
                    <div class="rm-hero-grid">
                        <div>
                            <div class="rm-eyebrow-row">
                                <span class="rm-pill rm-pill--cobalt">Lộ trình cá nhân</span>
                                ${statusPillHtml}
                                <span class="rm-pill">Chặng ${currentStageId} / ${totalStages}</span>
                            </div>
                            <h2 class="rm-title">
                                Mục tiêu <span class="rm-title-accent">${user && user.targetScore ? user.targetScore + '+' : '600+'} TOEIC</span>
                            </h2>
                            <p class="rm-subtitle">
                                ${!hasTested
                                    ? 'Làm bài chẩn đoán nội bộ 7 Part (28 câu · 25 phút) để ước tính mức điểm hiện tại và gợi ý chặng học sát thực lực.'
                                    : `Ước tính nội bộ ~${user.diagnosticResults.estimatedScore}/990 (LC ${user.diagnosticResults.listeningScore || 0} · RC ${user.diagnosticResults.readingScore || 0}). Chỉ các bài bạn xác nhận hoàn thành mới được tính vào tiến độ.`}
                            </p>

                            <div class="rm-actions-row">
                                ${!hasTested ? `
                                    <button type="button" onclick="PersonalizedRoadmapEngine.startDiagnosticTest()" class="rm-btn rm-btn--primary">
                                        <i class="fa-solid fa-play text-[11px]"></i>
                                        <span>Làm bài chẩn đoán 7 Part</span>
                                    </button>
                                    ${activeNodeObj ? `
                                        <button type="button" onclick="PersonalizedRoadmapEngine.startLesson('${activeNodeObj.id}')" class="rm-btn rm-btn--ghost">
                                            <span>Học từ Chặng 1 (${activeNodeObj.title.split(':')[0]})</span>
                                        </button>
                                    ` : ''}
                                ` : `
                                    ${activeNodeObj ? `
                                        <button type="button" onclick="PersonalizedRoadmapEngine.startLesson('${activeNodeObj.id}')" class="rm-btn rm-btn--primary">
                                            <i class="fa-solid fa-play text-[11px]"></i>
                                            <span>Học tiếp · ${activeNodeObj.title}</span>
                                        </button>
                                    ` : ''}
                                    <button type="button" onclick="PersonalizedRoadmapEngine.startDiagnosticTest()" class="rm-btn rm-btn--ghost">
                                        <i class="fa-solid fa-rotate-right text-[11px]"></i>
                                        <span>Chẩn đoán lại</span>
                                    </button>
                                `}
                                <button type="button" onclick="PersonalizedRoadmapEngine.openEditGoalModal()" class="rm-btn rm-btn--ghost">
                                    <i class="fa-solid fa-sliders text-[11px]"></i>
                                    <span>Đặt ngày &amp; mục tiêu</span>
                                </button>
                            </div>
                        </div>

                        <!-- Minimalist 3-Column KPI Strip -->
                        <div class="rm-kpis">
                            <div class="rm-kpi-col">
                                <span class="rm-kpi-label">Còn lại</span>
                                <span class="rm-kpi-val">${daysRemaining !== null ? daysRemaining : '—'}</span>
                                <span class="rm-kpi-sub">${daysRemaining !== null ? 'ngày thi' : 'Chưa đặt ngày'}</span>
                            </div>
                            <div class="rm-kpi-col">
                                <span class="rm-kpi-label">Ước tính</span>
                                <span class="rm-kpi-val">${readiness !== null ? readiness : '—'}</span>
                                <span class="rm-kpi-sub">/ ${targetScore} điểm</span>
                            </div>
                            <div class="rm-kpi-col">
                                <span class="rm-kpi-label">Hoàn thành</span>
                                <span class="rm-kpi-val">${completedCount}<span style="font-size:14px;font-weight:600;color:var(--ink-muted)">/${totalLessons}</span></span>
                                <span class="rm-kpi-sub">${overallPct}% lộ trình</span>
                            </div>
                        </div>
                    </div>
                    ${this.getScholarSeal(overallPct)}
                </div>

                <!-- 3. LINEAR MULTI-STAGE CURRICULUM STEPPER -->
                <div class="rm-card" id="roadmapVerticalMapContainer">
                    <div class="rm-sec-head">
                        <h3 class="rm-sec-title">Lộ trình ${totalStages} chặng (0 → 990 TOEIC)</h3>
                        <span class="rm-sec-meta">${totalLessons} bài luyện theo thứ tự Part 1 → Part 7</span>
                    </div>

                    <!-- Quick Stage Switcher Chips -->
                    <div class="rm-stage-nav">
                        ${this.roadmapStages.map(st => {
                            const stDoneNodes = st.nodes.filter(n => ['completed', 'exempted'].includes(nodeStates[n.id]?.status)).length;
                            const done = st.stageId < baselineStageId || stDoneNodes === st.nodes.length || passedChecks.includes(st.stageId);
                            const active = st.stageId === currentStageId;
                            return `
                                <button type="button" data-stage-chip="${st.stageId}" onclick="PersonalizedRoadmapEngine.jumpToStage(${st.stageId})" class="rm-stage-chip rm-stage--t${st.stageId} ${active ? 'is-current' : ''}">
                                    <span>${done ? '✓' : active ? '●' : '○'} Chặng ${st.stageId}</span>
                                    <span style="opacity:0.75">${st.bandMin}–${st.bandMax}</span>
                                </button>
                            `;
                        }).join('')}
                    </div>

                    <!-- Collapsible Minimalist Stage Cards -->
                    <div class="rm-stages-stack">
                        ${this.roadmapStages.map(stage => {
                            const stageTotal = stage.nodes.length || 1;
                            const stageDoneNodes = stage.nodes.filter(n => {
                                const st = nodeStates[n.id]?.status;
                                return st === 'completed' || st === 'exempted';
                            }).length;
                            const isStageCompleted = stage.stageId < baselineStageId || stageDoneNodes === stage.nodes.length;
                            const isStageActive = stage.stageId === currentStageId;
                            const minReqNodes = stageTotal <= 7 ? 4 : Math.ceil(stageTotal * 0.55);

                            const statusPill = isStageCompleted
                                ? '<span class="rm-pill rm-pill--emerald">✓ Đã vượt qua</span>'
                                : '<span class="rm-pill rm-pill--cobalt">' + (isStageActive ? 'Đang học' : 'Đã mở') + ' · ' + stageDoneNodes + '/' + stageTotal + ' bài</span>';

                            const fd = this.toeicStageFoundations[stage.stageId];
                            let dictDoneTotal = 0;
                            if (fd && !Array.isArray(stage.modules)) {
                                try {
                                    const dk = JSON.parse(localStorage.getItem(this._scopedKey('dailydictation_completed_keys')) || '[]');
                                    const yk = JSON.parse(localStorage.getItem(this._scopedKey('toeic_dictation_completed_keys')) || '[]');
                                    dictDoneTotal = new Set([...(Array.isArray(dk) ? dk : []), ...(Array.isArray(yk) ? yk : [])]).size;
                                } catch (e) {}
                            }
                            const foundationHtml = (fd && !Array.isArray(stage.modules)) ? `
                                <div class="rm-foundation-grid">
                                    <div class="rm-foundation-card rm-foundation-card--vocab">
                                        <div class="rm-foundation-head" style="color:#0369a1">Từ vựng Band ${stage.bandMin}–${stage.bandMax}</div>
                                        <div class="rm-chip-strip">
                                            ${fd.decks.map(d => `<button type="button" onclick="PersonalizedRoadmapEngine.openVocabDeck('${d.replace(/'/g, "\\'")}')" class="rm-link-pill">${d}</button>`).join('')}
                                        </div>
                                    </div>
                                    <div class="rm-foundation-card rm-foundation-card--grammar">
                                        <div class="rm-foundation-head" style="color:#6d28d9">Ngữ pháp X-Ray bắt buộc</div>
                                        <div class="rm-chip-strip">
                                            ${fd.grammarSlugs.map(g => `<button type="button" onclick="PersonalizedRoadmapEngine.openGrammarSlug('${g.slug}', ${stage.stageId >= 5})" class="rm-link-pill">${g.label}</button>`).join('')}
                                        </div>
                                    </div>
                                    <div class="rm-foundation-card rm-foundation-card--listen">
                                        <div class="rm-foundation-head" style="color:#047857">Nghe chép &amp; Bẫy (${dictDoneTotal} câu đã chép)</div>
                                        <div class="rm-chip-strip">
                                            <button type="button" onclick="PersonalizedRoadmapEngine.openDictationLevel('${fd.dictationLevel}')" class="rm-link-pill">Chép ${fd.dictationLevel}</button>
                                            <button type="button" onclick="PersonalizedRoadmapEngine.fixGap('${fd.trapId}')" class="rm-link-pill">${fd.trapLabel}</button>
                                        </div>
                                    </div>
                                </div>
                            ` : '';

                            const bodyHtml = stage.nodes.map(node => this._renderToeicNodeRow(node, stage, nodeStates[node.id])).join('');

                            return `
                                <details class="rm-stage rm-stage--t${stage.stageId} roadmap-stage-details ${isStageActive ? 'is-active-stage' : ''}" id="roadmap-stage-${stage.stageId}" ${this._isDetailsOpen(`roadmap-stage-${stage.stageId}`, isStageActive) ? 'open' : ''}>
                                    <summary class="rm-stage-summary">
                                        <div class="rm-stage-left">
                                            <div class="rm-stage-num ${isStageCompleted ? 'is-done' : isStageActive ? 'is-current' : ''}">
                                                ${isStageCompleted ? '<i class="fa-solid fa-check"></i>' : stage.stageId}
                                            </div>
                                            <div class="rm-stage-info">
                                                <div class="rm-stage-title-row">
                                                    <h4 class="rm-stage-title">Chặng ${stage.stageId} · ${stage.bandMin}–${stage.bandMax} điểm</h4>
                                                    <span class="rm-sec-meta">${stage.subtitle.split('·')[1] ? stage.subtitle.split('·')[1].trim() : stage.subtitle}</span>
                                                </div>
                                                <p class="rm-stage-desc">${stage.description}</p>
                                            </div>
                                        </div>
                                        <div class="rm-stage-right">
                                            ${statusPill}
                                            <i class="fa-solid fa-chevron-down os-acc-chevron" style="font-size:11px;color:var(--ink-muted)"></i>
                                        </div>
                                    </summary>

                                    <div class="rm-lessons" ${Array.isArray(stage.modules) && stage.modules.length ? 'style="gap:10px"' : ''}>
                                        ${foundationHtml}
                                        ${bodyHtml}
                                        ${this.renderStageLazyTestsHtml(stage.stageId)}
                                        ${!isStageCompleted && stage.stageId < maxStageId ? `
                                            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding:12px 14px;border-top:1px dashed var(--border-hairline);background:rgba(37,99,235,0.03)">
                                                <span style="font-size:12px;color:var(--ink-secondary)">Kiểm tra tổng kết <strong>Chặng ${stage.stageId}</strong>? Hoàn tất ${stageTotal}/${stageTotal} bài hoặc xong ≥ ${minReqNodes}/${stageTotal} bài (${stageDoneNodes}/${stageTotal}) rồi làm Mini-Check 3 kỹ năng.</span>
                                                <button type="button" onclick="PersonalizedRoadmapEngine.startMiniCheck(${stage.stageId}, 'toeic')" class="rm-btn rm-btn--ghost" style="height:30px;padding:0 12px;font-size:12px">
                                                    Mini-Check Chặng ${stage.stageId} (${stageDoneNodes}/${stageTotal} bài)
                                                </button>
                                            </div>
                                        ` : ''}
                                    </div>
                                </details>
                            `;
                        }).join('')}
                    </div>
                </div>

                ${this.renderAimGuardCardHtml(currentStageId)}
            </div>
        `;
    },

    renderFloatingActionCard() {
        // Legacy bottom floating card removed by design to keep roadmap uncluttered.
    },

    renderAimGuardCardHtml(stageId) {
        const { dueCount, totalCount } = this.getSrsStats();
        const activeWrongCount = dueCount > 0 ? dueCount : totalCount;
        const mock = this.getMockExamStats();
        const pendingFullMock = this._loadActiveFullMock();
        const hasResumeRc = Boolean(pendingFullMock && pendingFullMock.lcCorrect !== null);
        const stageBandReq = stageId ? (this.roadmapStages.find(s => s.stageId === Number(stageId))?.bandMax || null) : null;
        const mockPassed = stageBandReq !== null && mock.bestScore !== null && mock.bestScore >= stageBandReq;

        return `
            <div class="rm-foundation-grid" style="grid-template-columns:repeat(2,minmax(0,1fr));border-radius:16px;border:1px solid var(--border-hairline);padding:14px 16px">
                <div class="rm-foundation-card rm-foundation-card--srs" style="justify-content:space-between">
                    <div>
                        <div class="rm-foundation-head">Vá Lỗ Hổng &amp; Ôn Câu Sai (SRS)</div>
                        <p style="font-size:12px;color:var(--ink-secondary);margin:4px 0 0">
                            ${dueCount > 0
                                ? `Có <strong>${dueCount} câu Nghe/Đọc đến hạn hôm nay</strong> (tổng ${totalCount} câu trong sổ SRS 1–3–7–14–30 ngày).`
                                : (totalCount > 0
                                    ? `Đã ghi <strong>${totalCount} câu Nghe/Đọc từng sai</strong> vào sổ SRS 1–3–7–14–30 ngày. Bấm ôn nóng ngay để khóa lỗ hổng.`
                                    : 'Chưa có câu sai tồn đọng. Mọi câu sai khi luyện sẽ tự xếp lịch vào đây.')}
                        </p>
                    </div>
                    <div style="margin-top:8px;display:flex;flex-wrap:wrap;gap:6px">
                        <button type="button" onclick="PersonalizedRoadmapEngine.openToeicSrsModal()" class="rm-btn rm-btn--ghost" style="height:30px;padding:0 12px;font-size:12px">
                            ${activeWrongCount > 0 ? `Ôn ngay ${activeWrongCount} câu sai` : 'Kiểm tra sổ SRS'}
                        </button>
                        <button type="button" onclick="PersonalizedRoadmapEngine.startSmartWeaknessDrill()" class="rm-btn rm-btn--ghost" style="height:30px;padding:0 12px;font-size:12px">
                            Ép Điểm Yếu Ngay
                        </button>
                    </div>
                </div>
                <div class="rm-foundation-card rm-foundation-card--mock" style="justify-content:space-between">
                    <div>
                        <div class="rm-foundation-head">Thi Thử 120 Phút Chốt Aim${stageBandReq ? ' (Mốc ≥ ' + stageBandReq + ')' : ''}</div>
                        <p style="font-size:12px;color:var(--ink-secondary);margin:4px 0 0">
                            ${mock.bestScore !== null
                                ? `Điểm cao nhất hiện tại: <strong>${mock.bestScore}/990</strong> (${mock.attempts} lượt thi)${stageBandReq ? (mockPassed ? ' · ✓ Đạt chuẩn band!' : ` · Cần thêm ${stageBandReq - mock.bestScore} điểm`) : ''}.`
                                : 'Chưa làm đề 120 phút (200 câu). Để đạt band 600–900+, cần luyện sức bền thời gian thi thật.'}
                        </p>
                    </div>
                    <div style="margin-top:8px;display:flex;flex-wrap:wrap;gap:6px">
                        ${hasResumeRc ? `
                            <button type="button" onclick="PersonalizedRoadmapEngine.resumeToeicFullMockRc()" class="rm-btn rm-btn--primary" style="height:30px;padding:0 12px;font-size:12px">
                                Tiếp tục Phần 2/2: Reading (${pendingFullMock.lcScaled}/495đ) ➔
                            </button>
                        ` : `
                            <button type="button" onclick="PersonalizedRoadmapEngine.startToeicFullMock200(1)" class="rm-btn rm-btn--primary" style="height:30px;padding:0 12px;font-size:12px">
                                Thi Thử 200 Câu (120p) ➔
                            </button>
                        `}
                    </div>
                </div>
            </div>
        `;
    },

    // Completion can be confirmed directly by learner click or right after finishing a workstation session.
    async markNodeComplete(nodeId, skipConfirm) {
        let user = this.getActiveUser();
        const node = this.findNode(nodeId);
        if (!node) return false;
        if (!user) {
            user = { id: 'acc-guest-tested', name: 'Học viên', targetScore: '600', examDate: '', completedNodes: [] };
        }
        const status = this.calculateNodeStates().nodeStates[nodeId]?.status;
        if (status !== 'current' && status !== 'unlocked' && status !== 'available') {
            if (typeof showToast === 'function') showToast('Bài học này đã xong hoặc chưa mở khóa.');
            return false;
        }
        if (!skipConfirm) {
            const minReq = this.getStageMinPassPct(node.stageId);
            const bestAcc = Number(this.getNodeScoresMap()[nodeId] || 0);
            if (bestAcc < minReq) {
                if (typeof showToast === 'function') showToast(`🔒 Chưa đủ chuẩn mở khóa (${bestAcc}% < ${minReq}%). Bấm "Học ngay" để hoàn thành bài đạt ≥ ${minReq}%!`);
                return false;
            }
            if (!window.confirm('Xác nhận bạn đã học xong bài này để mở tiến độ tiếp theo?')) return false;
        }
        const completed = new Set(Array.isArray(user.completedNodes) ? user.completedNodes : []);
        const isGuestUser = this._isGuestUser(user);
        if (isGuestUser) {
            try {
                const savedGuest = JSON.parse(localStorage.getItem('cung_dang_completed_nodes_guest') || '[]');
                if (Array.isArray(savedGuest)) savedGuest.forEach(id => completed.add(id));
            } catch (e) {}
        }
        completed.add(nodeId);
        user.completedNodes = Array.from(completed).filter(id => /^(?:s[1-6]_n[1-7]|t\d{1,2}_[a-z0-9_]{2,40})$/.test(id)).slice(0, 300);
        const signedIn = !isGuestUser;
        let synced = !signedIn;
        if (signedIn) {
            if (window.currentUserAccount) window.currentUserAccount.completedNodes = user.completedNodes;
            try { localStorage.setItem('cung_dang_session_user', JSON.stringify(user)); } catch (e) {}
            try {
                const response = await fetch('/api/user/profile', {
                    method: 'POST', credentials: 'include',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ completedNodes: user.completedNodes })
                });
                synced = response.ok;
            } catch (e) { synced = false; }
        } else {
            try { localStorage.setItem('cung_dang_completed_nodes_guest', JSON.stringify(user.completedNodes)); } catch (e) {}
        }
        this.selectedNodeId = nodeId;
        this.renderRoadmapView();
        if (typeof window.updateDashboardStudioHero === 'function') window.updateDashboardStudioHero();
        if (!skipConfirm && typeof showToast === 'function') {
            showToast(synced ? 'Đã ghi nhận hoàn thành bài học.' : 'Đã lưu trên thiết bị; chưa đồng bộ được máy chủ.');
        }
        return true;
    },
    closeDiagnosticModal() {
        const oldModal = document.getElementById('diagnosticTestModal');
        if (oldModal) oldModal.remove();
        if (window.ToeicDiagnosticWorkstation && typeof window.ToeicDiagnosticWorkstation.close === 'function') {
            window.ToeicDiagnosticWorkstation.close();
        }
    },

    fixGap(trapTargetId) {
        switchTab('bay-de-thi');
        if (window.TOEICTrapsEngine) {
            window.TOEICTrapsEngine.selectTrap(trapTargetId);
        }
    },

    recalculateGaps() {
        showToast('Đang quét lại dữ liệu học tập và cập nhật chẩn đoán... ✨');
        this.renderRoadmapView();
    },

    
    isValidExamDateValue(value) {
        if (value === '') return true;
        if (typeof value !== 'string') return false;
        const input = value.trim();
        let year, month, day;
        let match = input.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
        if (match) { day = Number(match[1]); month = Number(match[2]); year = Number(match[3]); }
        else {
            match = input.match(/^(\d{4})-(\d{2})-(\d{2})$/);
            if (!match) return false;
            year = Number(match[1]); month = Number(match[2]); day = Number(match[3]);
        }
        if (year < 2000 || year > 2200 || month < 1 || month > 12 || day < 1 || day > 31) return false;
        const date = new Date(year, month - 1, day);
        return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
    },
    editTargetScore(score) {
        const user = this.getActiveUser();
        const value = String(score ?? '').trim();
        if (!user) return false;
        if (!/^(?:[1-9]\d{1,2}|990)$/.test(value) || Number(value) < 10 || Number(value) > 990) {
            if (typeof showToast === 'function') showToast('Điểm mục tiêu phải là số nguyên từ 10 đến 990.');
            return false;
        }
        user.targetScore = value;
        if (window.currentUserAccount) window.currentUserAccount.targetScore = value;
        if (window.syncCurrentAccountState) window.syncCurrentAccountState();
        this.renderRoadmapView();
        return true;
    },
    editExamDate(date) {
        const user = this.getActiveUser();
        if (!user) return false;
        const value = String(date ?? '').trim();
        if (!this.isValidExamDateValue(value)) {
            if (typeof showToast === 'function') showToast('Ngày thi không hợp lệ. Hãy nhập DD/MM/YYYY hoặc YYYY-MM-DD.');
            return false;
        }
        user.examDate = value;
        if (window.currentUserAccount) window.currentUserAccount.examDate = value;
        if (window.syncCurrentAccountState) window.syncCurrentAccountState();
        this.renderRoadmapView();
        return true;
    },
    openEditGoalModal() {
        const old = document.getElementById('rmGoalModalBackdrop');
        if (old) old.remove();

        const isThpt = this.getActiveTrack() === 'thpt';
        const user = this.getActiveUser() || { targetScore: '600', thptTargetScore: '8.5', examDate: '', thptExamDate: '' };
        const rawDate = String((isThpt ? (user.thptExamDate || user.examDate) : user.examDate) || '').trim();
        let isoDate = '';
        if (/^\d{4}-\d{2}-\d{2}$/.test(rawDate)) isoDate = rawDate;
        else {
            const m = rawDate.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
            if (m) isoDate = `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`;
        }
        const curScore = isThpt ? this.getThptTargetScore() : Number(user.targetScore || 600);
        const presets = isThpt ? [6.5, 7.5, 8.5, 9.25] : [450, 600, 750, 900];

        const wrap = document.createElement('div');
        wrap.id = 'rmGoalModalBackdrop';
        wrap.className = 'rm-goal-backdrop';
        wrap.innerHTML = `
            <div class="rm-goal-modal" role="dialog" aria-modal="true" aria-labelledby="rmGoalTitle">
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
                    <h3 id="rmGoalTitle" style="font-size:16px;font-weight:800;margin:0">Đặt Mục Tiêu &amp; Ngày Thi ${isThpt ? '(THPT Quốc gia)' : ''}</h3>
                    <button type="button" onclick="PersonalizedRoadmapEngine.closeGoalModal()" class="rm-btn rm-btn--ghost" style="height:30px;width:30px;padding:0;justify-content:center">✕</button>
                </div>
                <div style="display:flex;flex-direction:column;gap:14px">
                    <div>
                        <label style="display:block;font-size:12px;font-weight:700;margin-bottom:6px;color:var(--ink-secondary)">${isThpt ? 'Mức điểm Tiếng Anh THPT mục tiêu (1.0 – 10.0)' : 'Mức điểm TOEIC mục tiêu (10–990)'}</label>
                        <div class="rm-goal-chips" style="margin-bottom:8px">
                            ${presets.map(p => `<button type="button" data-goal-preset="${p}" onclick="PersonalizedRoadmapEngine.pickGoalPreset(${p})" class="rm-goal-chip ${curScore === p ? 'is-active' : ''}">${p}${isThpt ? '' : '+'}</button>`).join('')}
                        </div>
                        <input id="rmGoalScoreInput" type="number" min="${isThpt ? '1' : '10'}" max="${isThpt ? '10' : '990'}" step="${isThpt ? '0.25' : '5'}" value="${curScore}" oninput="PersonalizedRoadmapEngine.updateGoalPacingPreview()" style="width:100%;padding:9px 12px;border-radius:10px;border:1px solid var(--border-hairline);background:transparent;color:var(--ink-primary);font-size:14px;font-weight:700">
                    </div>
                    <div>
                        <label style="display:block;font-size:12px;font-weight:700;margin-bottom:6px;color:var(--ink-secondary)">Ngày dự kiến thi (để trống nếu chưa chốt)</label>
                        <input id="rmGoalDateInput" type="date" value="${isoDate}" oninput="PersonalizedRoadmapEngine.updateGoalPacingPreview()" style="width:100%;padding:9px 12px;border-radius:10px;border:1px solid var(--border-hairline);background:transparent;color:var(--ink-primary);font-size:13px">
                    </div>
                    <div id="rmGoalPacingPreview" style="padding:10px 12px;border-radius:12px;background:rgba(37,99,235,0.08);font-size:12px;font-weight:600;color:var(--ink-primary)"></div>
                    <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:4px">
                        <button type="button" onclick="PersonalizedRoadmapEngine.closeGoalModal()" class="rm-btn rm-btn--ghost">Hủy</button>
                        <button type="button" onclick="PersonalizedRoadmapEngine.saveGoalModal()" class="rm-btn rm-btn--primary">Lưu mục tiêu</button>
                    </div>
                </div>
            </div>
        `;
        wrap.addEventListener('click', e => { if (e.target === wrap) this.closeGoalModal(); });
        document.body.appendChild(wrap);
        this.updateGoalPacingPreview();
        return true;
    },

    closeGoalModal() {
        const el = document.getElementById('rmGoalModalBackdrop');
        if (el) el.remove();
    },

    pickGoalPreset(score) {
        const input = document.getElementById('rmGoalScoreInput');
        if (input) input.value = String(score);
        document.querySelectorAll('.rm-goal-chip').forEach(btn => {
            btn.classList.toggle('is-active', Number(btn.getAttribute('data-goal-preset')) === Number(score));
        });
        this.updateGoalPacingPreview();
    },

    updateGoalPacingPreview() {
        const preview = document.getElementById('rmGoalPacingPreview');
        if (!preview) return;
        const isThpt = this.getActiveTrack() === 'thpt';
        const dateVal = (document.getElementById('rmGoalDateInput')?.value || '').trim();
        let remaining = 0;
        let totalLabel = '';
        if (isThpt) {
            const totalThpt = (this.thptStages || []).reduce((s, st) => s + (st.steps ? st.steps.length : 0), 0) || 360;
            const done = (this.calculateThptUnlockState().doneSteps || []).length;
            remaining = Math.max(0, totalThpt - done);
            totalLabel = `${totalThpt} bước THPT`;
        } else {
            const { nodeStates } = this.calculateNodeStates();
            const totalToeic = (this.roadmapStages || []).reduce((s, st) => s + (st.nodes ? st.nodes.length : 0), 0);
            remaining = Object.values(nodeStates).filter(s => s && s.status !== 'completed' && s.status !== 'exempted').length;
            totalLabel = `${totalToeic} bài TOEIC`;
        }
        if (!dateVal || !this.isValidExamDateValue(dateVal)) {
            preview.textContent = `Còn ${remaining} bước chưa hoàn thành (${totalLabel}). Chọn ngày thi để tính nhịp học mỗi ngày.`;
            return;
        }
        const [y, m, d] = dateVal.split('-').map(Number);
        const now = new Date();
        const days = Math.max(1, Math.round((Date.UTC(y, m - 1, d) - Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / 86400000));
        const perDay = Math.max(1, Math.ceil(remaining / days));
        preview.textContent = `Còn ${days} ngày đến kỳ thi · Còn ${remaining} bước → Gợi ý hoàn thành ~${perDay} bước/ngày.`;
    },

    async saveGoalModal() {
        const isThpt = this.getActiveTrack() === 'thpt';
        const scoreStr = String(document.getElementById('rmGoalScoreInput')?.value || '').trim();
        const dateVal = String(document.getElementById('rmGoalDateInput')?.value || '').trim();
        const numScore = Number(scoreStr);
        if (isThpt) {
            if (!Number.isFinite(numScore) || numScore < 1 || numScore > 10) {
                if (typeof showToast === 'function') showToast('Điểm THPT mục tiêu phải nằm trong khoảng 1.0 đến 10.0.');
                return false;
            }
        } else if (!/^(?:[1-9]\d{1,2}|990)$/.test(scoreStr) || numScore < 10 || numScore > 990) {
            if (typeof showToast === 'function') showToast('Điểm mục tiêu phải là số nguyên từ 10 đến 990.');
            return false;
        }
        if (dateVal && !this.isValidExamDateValue(dateVal)) {
            if (typeof showToast === 'function') showToast('Ngày thi không hợp lệ.');
            return false;
        }
        if (window.currentUserAccount && !this._isGuestUser(window.currentUserAccount)) {
            if (isThpt) {
                window.currentUserAccount.thptTargetScore = scoreStr;
                if (dateVal) window.currentUserAccount.thptExamDate = dateVal;
            } else {
                window.currentUserAccount.targetScore = scoreStr;
                window.currentUserAccount.examDate = dateVal;
            }
            if (window.syncCurrentAccountState) window.syncCurrentAccountState();
            try {
                await fetch('/api/user/profile', {
                    method: 'POST', credentials: 'include',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(isThpt
                        ? { thptTargetScore: scoreStr, examDate: dateVal || window.currentUserAccount.examDate }
                        : { targetScore: scoreStr, examDate: dateVal })
                });
            } catch (e) {}
        } else {
            if (window.currentUserAccount) {
                if (isThpt) {
                    window.currentUserAccount.thptTargetScore = scoreStr;
                    if (dateVal) window.currentUserAccount.thptExamDate = dateVal;
                } else {
                    window.currentUserAccount.targetScore = scoreStr;
                    window.currentUserAccount.examDate = dateVal;
                }
                try { localStorage.setItem('cung_dang_session_user', JSON.stringify(window.currentUserAccount)); } catch (e) {}
            }
            try {
                const prev = JSON.parse(localStorage.getItem('cung_dang_guest_goal_v1') || '{}') || {};
                const next = isThpt
                    ? { ...prev, thptTargetScore: scoreStr, thptExamDate: dateVal }
                    : { ...prev, targetScore: scoreStr, examDate: dateVal };
                localStorage.setItem('cung_dang_guest_goal_v1', JSON.stringify(next));
            } catch (e) {}
        }
        this.closeGoalModal();
        if (isThpt) this._triggerThptCloudSync('THPT_GOAL_UPDATE');
        this.renderRoadmapView();
        if (typeof window.updateDashboardStudioHero === 'function') window.updateDashboardStudioHero();
        if (typeof showToast === 'function') showToast(`🎯 Đã lưu mục tiêu ${scoreStr}${isThpt ? '/10 THPT!' : '+ TOEIC!'}`);
        return true;
    }
};

// =========================================================================
// 2. ENGINE BẪY ĐỀ THI KINH ĐIỂN (ETS 2023 - 2026 & ĐÓN ĐẦU 2027)
// =========================================================================
window.TOEICTrapsEngine = {
    currentPart: 'part1',
    currentTrapId: 'trap-p1-being',
    currentQuestionCount: 10,
    activeQuestions: [],
    currentQuestionIndex: 0,
    userAnswers: {},
    audioPlaybackRate: 1.0,

    init() {
        this.renderPartsBar();
        this.renderTrapCategoriesBar();
        const trapsView = document.getElementById('view-bay-de-thi');
        if (trapsView && !trapsView.classList.contains('hidden')) {
            try {
                if (typeof history !== 'undefined' && history.replaceState) {
                    history.replaceState(null, '', '#trap=' + (this.currentTrapId || 'trap-p1-being'));
                }
            } catch(e) {}
        }
        this.selectTrap(this.currentTrapId);
    },

    // 1. Render thanh 7 Part chính (Part 1 -> Part 7)
    renderPartsBar() {
        const bar = document.getElementById('trapPartsBar');
        if (!bar) return;

        const parts = [
            { id: 'part1', name: 'Part 1', icon: 'fa-solid fa-camera', desc: 'Hình ảnh' },
            { id: 'part2', name: 'Part 2', icon: 'fa-solid fa-headphones', desc: 'Hỏi & Đáp' },
            { id: 'part3', name: 'Part 3', icon: 'fa-solid fa-comments', desc: 'Hội thoại' },
            { id: 'part4', name: 'Part 4', icon: 'fa-solid fa-bullhorn', desc: 'Bài nói' },
            { id: 'part5', name: 'Part 5', icon: 'fa-solid fa-pen-to-square', desc: 'Hoàn thành câu' },
            { id: 'part6', name: 'Part 6', icon: 'fa-solid fa-file-lines', desc: 'Đoạn văn' },
            { id: 'part7', name: 'Part 7', icon: 'fa-solid fa-book-open-reader', desc: 'Đọc hiểu' }
        ];

        bar.innerHTML = parts.map(p => {
            const isActive = p.id === this.currentPart;
            const trapCount = (window.TOEIC_TRAPS_DATA || []).filter(t => t.partId === p.id).length;
            const badgeText = `${trapCount} bẫy`;
            return `
                <button onclick="TOEICTrapsEngine.selectPart('${p.id}')" id="trap-part-btn-${p.id}" class="trap-part-pill px-3.5 py-2.5 rounded-xl text-xs font-extrabold shrink-0 transition flex items-center gap-2 cursor-pointer ${isActive ? 'bg-slate-900 dark:bg-blue-600 text-white shadow-sm' : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/90 dark:border-slate-700 hover:border-slate-400'}">
                    <i class="${p.icon} ${isActive ? 'text-white' : 'text-rose-600 dark:text-rose-400'}"></i>
                    <span>${p.name}</span>
                    <span class="px-1.5 py-0.5 rounded-full text-[11px] font-bold ${isActive ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'}">${badgeText}</span>
                </button>
            `;
        }).join('');
    },

    // 2. Chuyển Part: chọn bẫy đầu tiên của Part đó
    selectPart(partId) {
        this.currentPart = partId;
        this.renderPartsBar();

        const trapsOfPart = (window.TOEIC_TRAPS_DATA || []).filter(t => t.partId === partId);
        if (trapsOfPart.length > 0) {
            this.selectTrap(trapsOfPart[0].id);
        }
    },

    // 3. Render thanh danh sách bẫy của Part hiện tại kèm nút Next / Prev
    renderTrapCategoriesBar() {
        const bar = document.getElementById('trapCategoriesBar');
        if (!bar || !window.TOEIC_TRAPS_DATA) return;

        const trapsOfPart = window.TOEIC_TRAPS_DATA.filter(t => t.partId === this.currentPart);

        bar.innerHTML = `
            <div class="flex items-center gap-2 w-full overflow-x-auto pb-1 no-scrollbar">
                <button onclick="TOEICTrapsEngine.prevTrap()" title="Bẫy trước" class="os-btn-secondary px-3 py-2 rounded-xl text-xs font-bold shrink-0 flex items-center gap-1.5 cursor-pointer">
                    <i class="fa-solid fa-arrow-left"></i>
                    <span class="hidden sm:inline">Bẫy trước</span>
                </button>

                <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar flex-1">
                    ${trapsOfPart.map((t, idx) => {
                        const isCurrent = t.id === this.currentTrapId;
                        return `
                            <button onclick="TOEICTrapsEngine.selectTrap('${t.id}')" id="trap-tab-${t.id}" class="trap-tab-btn px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 transition flex items-center gap-1.5 cursor-pointer ${isCurrent ? 'os-btn-primary font-extrabold' : 'os-btn-secondary'}">
                                <span class="w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${isCurrent ? 'bg-white/25 text-white font-black' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'}">${idx + 1}</span>
                                <span>${t.shortTitle || t.title.split(':')[1]?.trim() || t.title}</span>
                            </button>
                        `;
                    }).join('')}
                </div>

                <button onclick="TOEICTrapsEngine.nextTrap()" title="Bẫy tiếp theo" class="os-btn-primary px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 flex items-center gap-1.5 cursor-pointer">
                    <span>Bẫy tiếp theo</span>
                    <i class="fa-solid fa-arrow-right"></i>
                </button>
            </div>
        `;
    },

    // 4. Chuyển sang bẫy tiếp theo trong cùng Part (hoặc sang Part tiếp theo)
    nextTrap() {
        const trapsOfPart = (window.TOEIC_TRAPS_DATA || []).filter(t => t.partId === this.currentPart);
        if (trapsOfPart.length === 0) return;
        const currentIdx = trapsOfPart.findIndex(t => t.id === this.currentTrapId);
        if (currentIdx !== -1 && currentIdx + 1 < trapsOfPart.length) {
            this.selectTrap(trapsOfPart[currentIdx + 1].id);
            showToast(`➡️ Đã chuyển sang: ${trapsOfPart[currentIdx + 1].title}`);
        } else {
            // Chuyển sang Part tiếp theo
            const partKeys = ['part1', 'part2', 'part3', 'part4', 'part5', 'part6', 'part7'];
            const partIdx = partKeys.indexOf(this.currentPart);
            const nextPart = partKeys[(partIdx + 1) % partKeys.length];
            this.selectPart(nextPart);
            showToast(`🎉 Đã qua toàn bộ bẫy của ${this.currentPart.toUpperCase()}! Chuyển tiếp sang ${nextPart.toUpperCase()}`);
        }
    },

    // 5. Chuyển về bẫy trước đó
    prevTrap() {
        const trapsOfPart = (window.TOEIC_TRAPS_DATA || []).filter(t => t.partId === this.currentPart);
        if (trapsOfPart.length === 0) return;
        const currentIdx = trapsOfPart.findIndex(t => t.id === this.currentTrapId);
        if (currentIdx > 0) {
            this.selectTrap(trapsOfPart[currentIdx - 1].id);
            showToast(`⬅️ Đã quay lại: ${trapsOfPart[currentIdx - 1].title}`);
        }
    },

    selectTrap(trapId) {
        this.currentTrapId = trapId;
        const trap = (window.TOEIC_TRAPS_DATA || []).find(t => t.id === trapId) || (window.TOEIC_TRAPS_DATA && window.TOEIC_TRAPS_DATA[0]);
        if (!trap) return;

        if (trap.partId && trap.partId !== this.currentPart) {
            this.currentPart = trap.partId;
            this.renderPartsBar();
        }

        this.renderTrapCategoriesBar();

        // Render Trap Overview Card
        const titleEl = document.getElementById('trapDetailTitle');
        const badgeEl = document.getElementById('trapDetailBadge');
        const periodEl = document.getElementById('trapDetailPeriod');
        const theoryContainer = document.getElementById('trapDetailTheory');

        if (titleEl) titleEl.textContent = trap.title;
        if (badgeEl) badgeEl.textContent = trap.badge;
        if (periodEl) periodEl.textContent = trap.period;
        if (theoryContainer) {
            const trapsOfPart = (window.TOEIC_TRAPS_DATA || []).filter(t => t.partId === this.currentPart);
            const curIdx = trapsOfPart.findIndex(t => t.id === trap.id);
            const navHeader = `
                <div class="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 mb-3">
                    <span class="text-xs font-bold text-slate-700 dark:text-slate-300">
                        📍 Bẫy <strong>${curIdx + 1}</strong> / <strong>${trapsOfPart.length}</strong> (${trap.part})
                    </span>
                    <button onclick="TOEICTrapsEngine.nextTrap()" class="os-btn-primary px-2.5 py-1 rounded-lg font-bold text-xs flex items-center gap-1 cursor-pointer">
                        <span>Bẫy tiếp theo</span>
                        <i class="fa-solid fa-arrow-right text-[10px]"></i>
                    </button>
                </div>
            `;
            const nextTrapFooter = `
                <div class="pt-3 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between">
                    <button onclick="TOEICTrapsEngine.prevTrap()" class="os-btn-secondary px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer">
                        <i class="fa-solid fa-arrow-left"></i>
                        <span>Bẫy trước</span>
                    </button>
                    <button onclick="TOEICTrapsEngine.nextTrap()" class="os-btn-primary px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer">
                        <span>Sang bẫy tiếp theo ➔</span>
                    </button>
                </div>
            `;
            theoryContainer.innerHTML = navHeader + trap.theory + nextTrapFooter;
        }

        // Sinh danh sách câu hỏi theo số lượng đã chọn
        this.generateQuestions(this.currentQuestionCount);
    },

    setQuestionCount(count) {
        this.currentQuestionCount = parseInt(count, 10);
        document.querySelectorAll('.trap-count-btn').forEach(b => {
            b.className = 'trap-count-btn os-seg-btn px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer';
        });
        const activeBtn = document.getElementById(`trap-count-${count}`);
        if (activeBtn) {
            activeBtn.className = 'trap-count-btn os-seg-btn is-active px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer';
        }

        this.generateQuestions(this.currentQuestionCount);
        showToast(`Đã tải bộ ${count} câu hỏi bẫy thực chiến!`);
    },

    generateQuestions(count) {
        if (!window.getQuestionsForTrap) return;
        this.activeQuestions = window.getQuestionsForTrap(this.currentTrapId, count);
        this.userAnswers = {};
        this.renderPracticeList();
    },

    renderPracticeList() {
        const listEl = document.getElementById('trapQuestionsContainer');
        if (!listEl) return;

        const trap = window.TOEIC_TRAPS_DATA.find(t => t.id === this.currentTrapId);
        const isAudio = trap && trap.audioAvailable;

        listEl.innerHTML = this.activeQuestions.map((q, idx) => `
            <div id="trap-q-card-${idx}" class="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-sm space-y-3">
                <div class="flex items-center justify-between gap-2">
                    <span class="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-white font-extrabold text-xs">
                        Câu ${idx + 1} / ${this.activeQuestions.length}
                    </span>
                    <button onclick="openAITutorModal('Phân tích câu bẫy này giúp tôi:\\n${q.q.replace(/'/g, "\\'")}', '${q.explain ? q.explain.replace(/'/g, "\\'") : ''}', '${trap?.title}')" class="px-2.5 py-1 rounded-lg bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 text-xs font-bold hover:bg-purple-100 transition flex items-center gap-1">
                        <i class="fa-solid fa-robot"></i>
                        <span>Hỏi AI phân tích</span>
                    </button>
                </div>

                <!-- Bức ảnh thực tế Part 1 (Photographs) -->
                ${q.image ? `
                    <div class="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-900 shadow-sm max-w-xl mx-auto my-1.5">
                        <img src="${q.image}" alt="TOEIC Part 1 Photograph" class="w-full h-56 sm:h-64 object-cover hover:scale-105 transition duration-300" loading="lazy" onerror="this.onerror=null; this.src='/assets/mascot/may_listening.png'; this.className='w-full h-56 sm:h-64 object-contain bg-slate-50 dark:bg-slate-800 p-6';">
                    </div>
                ` : ''}

                <!-- Bẫy Phần Nghe: Audio Player Trực Quan -->
                ${isAudio && q.audioScript ? `
                    <div class="p-3 rounded-xl bg-amber-50/80 dark:bg-slate-900/80 border border-amber-200 dark:border-slate-700 space-y-2">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <div class="flex items-center gap-2">
                                <button onclick="TOEICTrapsEngine.playAudio('${encodeURIComponent(q.audioScript)}')" class="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-extrabold shadow flex items-center gap-1.5 transition">
                                    <i class="fa-solid fa-play"></i>
                                    <span>Nghe đoạn bẫy</span>
                                </button>
                                <button onclick="TOEICTrapsEngine.stopAudio()" class="px-2.5 py-1.5 rounded-xl bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 text-slate-700 dark:text-white text-xs font-bold transition">
                                    <i class="fa-solid fa-stop"></i>
                                </button>
                            </div>
                            <!-- Tốc độ nghe -->
                            <div class="flex items-center gap-1 text-[11px] font-bold text-slate-600 dark:text-slate-400">
                                <span>Tốc độ:</span>
                                <button onclick="TOEICTrapsEngine.setSpeed(0.75)" class="px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border">0.75x</button>
                                <button onclick="TOEICTrapsEngine.setSpeed(1.0)" class="px-1.5 py-0.5 rounded bg-amber-600 text-white">1.0x</button>
                                <button onclick="TOEICTrapsEngine.setSpeed(1.25)" class="px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border">1.25x</button>
                            </div>
                        </div>
                        <!-- Toggle Transcript Script -->
                        <div class="pt-1">
                            <button onclick="document.getElementById('audio-script-${idx}').classList.toggle('hidden')" class="text-[11px] font-bold text-amber-800 dark:text-amber-400 hover:underline">
                                👁️ Xem Audio Script
                            </button>
                            <p id="audio-script-${idx}" class="hidden text-xs text-slate-600 dark:text-slate-400 font-mono mt-1 p-2 rounded bg-white dark:bg-slate-800 border">
                                ${q.audioScript}
                            </p>
                        </div>
                    </div>
                ` : ''}

                <!-- Bẫy âm thanh minh họa (Tra phát âm từ chính nếu có bản thu người thật) -->
                <div class="mb-2">
                    <button type="button" onclick="if(window.AudioService && window.AudioService.playWord) { window.AudioService.playWord(this.getAttribute('data-speak'), 'US'); }" data-speak="${(q.audioScript || q.q || '').replace(/"/g, '&quot;')}" class="px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 text-xs font-bold border border-indigo-200 dark:border-indigo-800 flex items-center gap-1.5 transition cursor-pointer">
                        <i class="fa-solid fa-volume-high"></i>
                        <span>Nghe phát âm (Thu âm thật)</span>
                    </button>
                </div>
                <!-- Question Text -->
                <p class="text-sm font-bold text-slate-900 dark:text-white leading-relaxed">
                    ${q.q}
                </p>

                <!-- Options -->
                <div class="space-y-2">
                    ${q.options.map((opt, optIdx) => `
                        <button onclick="TOEICTrapsEngine.chooseAnswer(${idx}, '${opt.replace(/'/g, "\\'")}')" id="opt-btn-${idx}-${optIdx}" class="trap-opt-btn w-full text-left p-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 text-xs sm:text-[13px] font-medium transition flex items-center justify-between">
                            <span>${opt}</span>
                            <span class="trap-opt-icon hidden text-sm"></span>
                        </button>
                    `).join('')}
                </div>

                <!-- Explanation Box (Initially Hidden) -->
                <div id="trap-explain-${idx}" class="hidden p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs space-y-1.5">
                    <p class="font-extrabold text-blue-600 dark:text-blue-400 flex items-center gap-1.5">
                        <i class="fa-solid fa-lightbulb"></i>
                        <span>Phân tích vì sao bẫy & Đáp án:</span>
                    </p>
                    <p class="text-slate-700 dark:text-slate-300 leading-relaxed font-sans">
                        ${q.explain}
                    </p>
                </div>
            </div>
        `).join('');
    },

    chooseAnswer(qIdx, selectedOpt) {
        if (this.userAnswers[qIdx]) return; // Đã trả lời rồi
        this.userAnswers[qIdx] = selectedOpt;

        const q = this.activeQuestions[qIdx];
        const isCorrect = selectedOpt.trim().startsWith(q.ans.slice(0, 2)) || selectedOpt.trim() === q.ans.trim();

        // Cập nhật giao diện các lựa chọn
        q.options.forEach((opt, optIdx) => {
            const btn = document.getElementById(`opt-btn-${qIdx}-${optIdx}`);
            if (!btn) return;

            const isThisCorrect = opt.trim().startsWith(q.ans.slice(0, 2)) || opt.trim() === q.ans.trim();
            if (isThisCorrect) {
                btn.className = 'trap-opt-btn w-full text-left p-3 rounded-xl border-2 border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 text-xs sm:text-[13px] font-bold flex items-center justify-between';
                btn.querySelector('.trap-opt-icon').innerHTML = '<i class="fa-solid fa-circle-check text-emerald-600"></i>';
                btn.querySelector('.trap-opt-icon').classList.remove('hidden');
            } else if (opt === selectedOpt && !isCorrect) {
                btn.className = 'trap-opt-btn w-full text-left p-3 rounded-xl border-2 border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200 text-xs sm:text-[13px] font-bold flex items-center justify-between';
                btn.querySelector('.trap-opt-icon').innerHTML = '<i class="fa-solid fa-circle-xmark text-rose-600"></i>';
                btn.querySelector('.trap-opt-icon').classList.remove('hidden');
            }
        });

        // Hiển thị khung giải thích bẫy
        const explainBox = document.getElementById(`trap-explain-${qIdx}`);
        if (explainBox) {
            explainBox.classList.remove('hidden');
        }

        if (isCorrect) {
            showToast('Chính xác! Bạn đã phá vỡ bẫy thành công! 🎉');
            state.xp = (state.xp || 0) + 10;
        } else {
            showToast('Đã dính bẫy ETS! Đọc kỹ lời giải bên dưới nhé 💡');
        }

        try {
            const total = Array.isArray(this.activeQuestions) ? this.activeQuestions.length : 0;
            const answeredKeys = Object.keys(this.userAnswers || {});
            const minReq = Math.min(3, Math.max(1, total));
            if (this.currentTrapId && total > 0 && answeredKeys.length >= minReq) {
                let correctCnt = 0;
                answeredKeys.forEach(idxKey => {
                    const qq = this.activeQuestions[Number(idxKey)];
                    const ans = String(this.userAnswers[idxKey] || '').trim();
                    const exp = String(qq?.ans || '').trim();
                    if (qq && (ans.startsWith(exp.slice(0, 2)) || ans === exp)) correctCnt++;
                });
                const pct = Math.round((correctCnt / Math.max(answeredKeys.length, minReq)) * 100);
                const trapKey = (window.ScopedStorage && typeof window.ScopedStorage.getKey === 'function')
                    ? window.ScopedStorage.getKey('toeic_traps_mastered_v1')
                    : 'toeic_traps_mastered_v1';
                const map = JSON.parse(localStorage.getItem(trapKey) || '{}') || {};
                const prev = Number(map[this.currentTrapId]?.bestPct || 0);
                map[this.currentTrapId] = {
                    bestPct: Math.max(prev, pct),
                    answered: answeredKeys.length,
                    updatedAt: Date.now()
                };
                localStorage.setItem(trapKey, JSON.stringify(map));
                if (window.PersonalizedRoadmapEngine && typeof window.PersonalizedRoadmapEngine.syncToeicCredits === 'function') {
                    window.PersonalizedRoadmapEngine.syncToeicCredits();
                }
            }
        } catch (e) {}
    },

    // Phát âm audio bằng bản thu giọng người thật (0% giọng AI)
    playAudio(text) {
        if (window.AudioService && typeof window.AudioService.playWord === 'function') {
            window.AudioService.setSpeed(this.audioPlaybackRate || 1.0);
            window.AudioService.playWord(decodeURIComponent(text), 'US', { rate: this.audioPlaybackRate || 1.0 });
        } else if (window.UniversalAudioEngine) {
            window.UniversalAudioEngine.setSpeed(this.audioPlaybackRate || 1.0);
            window.UniversalAudioEngine.speak(decodeURIComponent(text), { rate: this.audioPlaybackRate || 1.0 });
        }
    },

    stopAudio() {
        if (window.AudioService) {
            window.AudioService.stop();
        } else if (window.UniversalAudioEngine) {
            window.UniversalAudioEngine.stop();
        }
    },

    setSpeed(speed) {
        this.audioPlaybackRate = speed;
        if (window.UniversalAudioEngine) {
            window.UniversalAudioEngine.setSpeed(speed);
        }
        showToast(`Tốc độ nghe: ${speed}x`);
    }
};

// =========================================================================
// 3. GIA SƯ AI THÔNG MINH GIẢI ĐÁP THẮC MẮC (AI TUTOR CHAT & MODAL)
// =========================================================================
window.openAITutorModal = function(initialQuestion = '', context = '', trapTitle = '') {
    const modal = document.getElementById('aiTutorModal');
    if (!modal) return;
    modal.classList.remove('hidden');
    modal.classList.add('flex');

    if (initialQuestion) {
        const input = document.getElementById('aiTutorInput');
        if (input) input.value = initialQuestion;
        window.sendAITutorQuery(initialQuestion, context, trapTitle);
    }
};

window.closeAITutorModal = function() {
    const modal = document.getElementById('aiTutorModal');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
};

window.sendAITutorQuery = function(forcedQuestion = null, context = '', trapTitle = '') {
    const input = document.getElementById('aiTutorInput');
    const question = forcedQuestion || input?.value?.trim();
    if (!question) return;

    if (input) input.value = '';

    const chatContainer = document.getElementById('aiTutorChatStream');
    if (!chatContainer) return;

    // Append User Message
    const userMsgHtml = `
        <div class="flex items-start gap-2.5 justify-end">
            <div class="p-3 rounded-2xl bg-blue-600 text-white text-xs max-w-[85%] font-medium shadow-sm leading-relaxed">
                ${question.replace(/\n/g, '<br>')}
            </div>
            <div class="w-7 h-7 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold shrink-0">
                👤
            </div>
        </div>
    `;
    chatContainer.insertAdjacentHTML('beforeend', userMsgHtml);

    // Append AI Typing indicator
    const typingId = 'ai-typing-' + Date.now();
    const typingHtml = `
        <div id="${typingId}" class="flex items-start gap-2.5 justify-start">
            <div class="w-7 h-7 rounded-full bg-purple-600 text-white flex items-center justify-center text-xs font-bold shrink-0 shadow">
                🤖
            </div>
            <div class="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs max-w-[85%] shadow-sm leading-relaxed flex items-center gap-1.5">
                <span class="animate-bounce">●</span>
                <span class="animate-bounce" style="animation-delay: 0.2s">●</span>
                <span class="animate-bounce" style="animation-delay: 0.4s">●</span>
                <span class="ml-1 text-[11px] font-semibold text-slate-500">Gia sư AI đang phân tích bẫy đề thi...</span>
            </div>
        </div>
    `;
    chatContainer.insertAdjacentHTML('beforeend', typingHtml);
    chatContainer.scrollTop = chatContainer.scrollHeight;

    // Call /api/ai/ask-tutor
    fetch('/api/ai/ask-tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, context, trapTitle })
    })
    .then(r => r.json())
    .then(res => {
        const typingEl = document.getElementById(typingId);
        if (typingEl) typingEl.remove();

        let answer = res.success && res.answer ? res.answer : 'Xin lỗi, Gia sư AI đang bận rà soát dữ liệu. Hãy thử lại sau vài giây!';
        
        // Convert basic markdown to HTML
        let formattedAnswer = answer
            .replace(/### (.*?)\n/g, '<h4 class="font-extrabold text-sm text-purple-700 dark:text-purple-300 mb-1">$1</h4>')
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/\n\n/g, '<div class="my-1.5"></div>')
            .replace(/\n- /g, '<br>• ')
            .replace(/\n/g, '<br>');

        const aiMsgHtml = `
            <div class="flex items-start gap-2.5 justify-start">
                <div class="w-7 h-7 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-600 text-white flex items-center justify-center text-xs font-bold shrink-0 shadow">
                    🤖
                </div>
                <div class="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs max-w-[90%] shadow-sm leading-relaxed font-sans">
                    ${formattedAnswer}
                </div>
            </div>
        `;
        chatContainer.insertAdjacentHTML('beforeend', aiMsgHtml);
        chatContainer.scrollTop = chatContainer.scrollHeight;
    })
    .catch(() => {
        const typingEl = document.getElementById(typingId);
        if (typingEl) typingEl.remove();
        chatContainer.insertAdjacentHTML('beforeend', `
            <div class="text-xs text-rose-500 p-2 font-semibold">
                ⚠️ Không thể kết nối đến máy chủ AI. Vui lòng kiểm tra lại kết nối mạng.
            </div>
        `);
    });
};
