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
    const tg = (moduleNum, id, slug, label, title, objective, speedDrill = false) => ({
        id, stageId: Number(id.match(/^t(\d+)_/)?.[1] || 1), moduleNum, creditType: 'grammar',
        topics: [{ slug, label }], speedDrill, title, objective, duration: speedDrill ? '10 phút' : '15 phút'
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

    return [
        {
            stageId: 1,
            bandMin: 0,
            bandMax: 250,
            subtitle: 'Band 0 – 250 · Gốc âm, Tranh tĩnh & Câu đơn',
            description: 'Xây nền 162 từ vựng công sở/A1, 4 điểm ngữ pháp gốc, nghe tách âm chậm và 40 câu chép Test 1–2.',
            modules: [
                'Học phần 1 · Từ vựng A1 Công sở & 4 Ngữ pháp gốc',
                'Học phần 2 · Nghe chậm Part 1–2, Chép Test 1–2 & Bẫy nền',
                'Học phần 3 · Đọc câu đơn, Thông báo ngắn & ETS Test 1 mở đầu',
                'Học phần 4 · Recall Từ vựng ≥ 80%, Dọn SRS & Tổng ôn Chặng 1'
            ],
            nodes: [
                tv(1, 't1_v1', 'Từ Vựng Thời Gian, Nghề Nghiệp, Địa Điểm & Sinh Hoạt A1 (100 từ)', 'Nắm mặt chữ & IPA 4 bộ từ vựng A1 thuần căn bản nhất.', ['Daily Routines & Home (A1)', 'A1 · Numbers, Time & Calendar', 'A1 · Jobs & Occupations', 'A1 · City Places & Directions']),
                tv(1, 't1_v2', 'Từ Vựng Con Người, Trường Lớp & Động Từ Gốc A1 (75 từ)', 'Ghi nhớ 75 động từ & danh từ sinh hoạt tần suất cao chuẩn A1.', ['A1 · Family, Friends & People', 'A1 · School & Classroom Basics', 'A1 · Essential Action Verbs']),
                tg(1, 't1_g1', 'nouns-and-noun-phrases', 'Danh từ', 'Ngữ pháp 1: Danh từ & Cụm danh từ', 'Nhận diện hậu tố & vị trí danh từ (≥ 80%).'),
                tg(1, 't1_g2', 'pronouns-reflexive-possessive', 'Đại từ', 'Ngữ pháp 2: Đại từ Nhân xưng & Sở hữu', 'Phân biệt chủ ngữ, tân ngữ và sở hữu (≥ 80%).'),
                tg(1, 't1_g3', 'articles-and-quantifiers', 'Mạo từ', 'Ngữ pháp 3: Mạo từ A / An / The & Lượng từ', 'Dùng chuẩn mạo từ và số lượng căn bản (≥ 80%).'),
                tg(1, 't1_g4', 'present-tenses', 'Thì Hiện tại', 'Ngữ pháp 4: Thì Hiện tại đơn & Tiếp diễn', 'Chia đúng V-s/es và V-ing theo chủ ngữ (≥ 80%).'),

                tl(2, 't1_l1', 1, 10, 'Part 1: Tranh Tả Người Đơn Giản', 'Nghe động từ hành động tay/chân trong tranh người thật.', { duration: '12 phút' }),
                tl(2, 't1_l2', 1, 10, 'Part 1: Tranh Tả Vật & Bối Cảnh', 'Phân biệt cấu trúc bị động be V3/ed trong tranh không người.', { duration: '12 phút' }),
                tl(2, 't1_l3', 2, 10, 'Part 2: Câu Hỏi Wh- (Who/Where/When)', 'Bắt chính xác từ để hỏi 0.5 giây đầu.', { duration: '12 phút' }),
                td(2, 't1_d1', 1, 2, 20, 'Chép Chính Tả ETS Test 1–2 · Đợt 1 (20 câu)', 'Chép sáng từng câu ngắn khắc phục rớt âm cuối.'),
                td(2, 't1_d2', 1, 2, 40, 'Chép Chính Tả ETS Test 1–2 · Đợt 2 (40 câu)', 'Hoàn tất trọn 40 câu chép nền từ Test 1–2.'),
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
            description: 'Mở rộng 195 từ dịch vụ/văn phòng, 5 ngữ pháp A2, nối âm Part 1–2, chép 60 câu Test 3–5 và phá 3 bẫy đầu.',
            modules: [
                'Học phần 1 · 195 Từ vựng Dịch vụ & 5 Ngữ pháp A2',
                'Học phần 2 · Nghe nối âm, Chép Test 3–5 & 3 Bẫy cốt lõi',
                'Học phần 3 · Luyện sâu Part 3–4–5–6 & Đọc hiểu A2',
                'Học phần 4 · Recall Từ vựng, ETS Test 1 & Dọn 0 nợ SRS'
            ],
            nodes: [
                tv(1, 't2_v1', 'Từ Vựng Gọi Điện, Lịch Họp & Giao Tiếp Công Sở A2 (100 từ)', 'Chinh phục từ khóa nhắn tin, gọi điện, lịch họp và phản hồi đơn hàng chuẩn A2.', ['A2 · Phone Calls & Messaging', 'A2 · Workplace Meetings & Schedules', 'A2 · Internet, Apps & Online Safety', 'A2 · Complaints, Returns & Refunds']),
                tv(1, 't2_v2', 'Từ Vựng Thanh Toán, Bưu Điện, Từ Nối & Phrasal A2 (100 từ)', 'Nắm trọn vốn từ thanh toán, gửi hàng, từ nối và cụm động từ thiết yếu chuẩn A2.', ['A2 · Banking, Cash & Payments', 'A2 · Post Office & Delivery', 'A2 · Connectors, Time & Frequency', 'A2 · Everyday Phrasal & Action Verbs']),
                tg(1, 't2_g1', 'past-tenses', 'Thì Quá khứ', 'Ngữ pháp 1: Thì Quá khứ đơn & Tiếp diễn', 'Nhận diện mốc thời gian quá khứ trong Part 5 (≥ 80%).'),
                tg(1, 't2_g2', 'future-tenses', 'Thì Tương lai', 'Ngữ pháp 2: Thì Tương lai & Kế hoạch', 'Dùng đúng will / be going to / thì tương lai (≥ 80%).'),
                tg(1, 't2_g3', 'adjectives-ing-ed', 'Tính từ V-ing/ed', 'Ngữ pháp 3: Tính từ V-ing & V-ed', 'Phân biệt tính từ chỉ bản chất vs cảm xúc (≥ 80%).'),
                tg(1, 't2_g4', 'adverbs-and-positions', 'Trạng từ', 'Ngữ pháp 4: Trạng từ & Vị trí trong câu', 'Đặt đúng trạng từ bổ nghĩa cho động/tính từ (≥ 80%).'),
                tg(1, 't2_g5', 'prepositions-time-place', 'Giới từ in/on/at', 'Ngữ pháp 5: Giới từ Thời gian & Nơi chốn', 'Phân biệt in / on / at / by / until (≥ 80%).'),

                tl(2, 't2_l1', 1, 10, 'Part 1: Tranh Tương Tác Người & Vật', 'Nghe rõ giới từ chỉ vị trí đồ vật xung quanh người.', { duration: '12 phút' }),
                tl(2, 't2_l2', 2, 10, 'Part 2: Câu Hỏi Lựa Chọn "Or" & Đề Nghị', 'Tránh trả lời Yes/No cho câu hỏi lựa chọn A or B.', { duration: '12 phút' }),
                tl(2, 't2_l3', 2, 13, 'Part 2: ETS 2026 Test 1 · Nửa sau (13 câu)', 'Hoàn tất trọn vẹn 25/25 câu Part 2 của ETS Test 1.', { etsTestNum: 1, etsOffset: 12 }),
                td(2, 't2_d1', 3, 5, 30, 'Chép Chính Tả ETS Test 3–5 · Đợt 1 (30 câu)', 'Luyện bắt âm nối phụ âm – nguyên âm tốc độ tự nhiên.'),
                td(2, 't2_d2', 3, 5, 60, 'Chép Chính Tả ETS Test 3–5 · Đợt 2 (60 câu)', 'Đạt mốc 60 câu chép chuẩn xác trong cụm Test 3–5.'),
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
            description: 'Nạp 235 từ dịch vụ/vận chuyển, 5 ngữ pháp động từ–so sánh, chép 60 câu Test 6–8 và hoàn tất Full Test ETS #1.',
            modules: [
                'Học phần 1 · 235 Từ vựng Dịch vụ–Du lịch & 5 Ngữ pháp Động từ',
                'Học phần 2 · Thoát bẫy Bị động/Chủ ngữ & Chép Test 6–8',
                'Học phần 3 · Thực chiến ETS Test 1 (Part 3–4–5–6–7 Đơn)',
                'Học phần 4 · Recall Từ vựng, Dọn SRS & ETS Full Test #1'
            ],
            nodes: [
                tv(1, 't3_v1', 'Từ Vựng Quy Trình Văn Phòng, Thư Tín & Dịch Vụ (150 từ)', 'Làm chủ thủ tục văn phòng, công nghệ, thư tín, chăm sóc khách hàng và đặt mua vật tư.', ['Office Procedures', 'Office Technology', 'Correspondence', 'Customer Service', 'Warranties', 'Shopping & Ordering Supplies']),
                tv(1, 't3_v2', 'Từ Vựng Di Chuyển, Lưu Trú, Ẩm Thực & Email Công Sở (175 từ)', 'Mở rộng vốn từ tàu xe, sân bay, khách sạn, nhà hàng và email lịch sự Band 350–450.', ['Trains & Public Transit', 'Airlines & Airports', 'Hotels & Accommodations', 'Car Rentals', 'Eating Out & Restaurants', 'B1 · Retail, Promotions & Store Displays', 'B1 · Workplace Emails & Polite Requests']),
                tg(1, 't3_g1', 'perfect-tenses', 'Thì Hoàn thành', 'Ngữ pháp 1: Thì Hiện tại & Quá khứ Hoàn thành', 'Phân biệt for/since và hành động xảy ra trước một mốc (≥ 80%).'),
                tg(1, 't3_g2', 'passive-voice', 'Câu Bị động', 'Ngữ pháp 2: Câu Bị động & Tác nhân', 'Nhận diện cấu trúc be + V3/ed không có tân ngữ sau (≥ 80%).'),
                tg(1, 't3_g3', 'modal-verbs', 'Động từ khuyết thiếu', 'Ngữ pháp 3: Modal Verbs & Dự đoán', 'Phân biệt must/should/may + V-bare (≥ 80%).'),
                tg(1, 't3_g4', 'to-infinitive-and-bare-v', 'To-V & V-bare', 'Ngữ pháp 4: To-Infinitive & Nguyên mẫu', 'Nắm cụm động từ đi với to-V chỉ mục đích (≥ 80%).'),
                tg(1, 't3_g5', 'comparisons-equal-higher-superlative', 'Câu So sánh', 'Ngữ pháp 5: So sánh Bằng, Hơn & Nhất', 'Bắt dấu hiệu than / as...as / the + -est/most (≥ 80%).'),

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
            description: 'Nạp 222 từ nhân sự–vận hành, 5 ngữ pháp B1, chép 80 câu Test 9–12, phá 4 bẫy suy luận và chốt ETS Full Test #2.',
            modules: [
                'Học phần 1 · 222 Từ vựng Nhân sự–Vận hành & 5 Ngữ pháp B1',
                'Học phần 2 · Câu Gián tiếp Part 2, Chép Test 9–12 & 4 Bẫy ETS',
                'Học phần 3 · ETS Test 2 Trọn Phần (Part 3–7 Email & Điền câu)',
                'Học phần 4 · Recall Nhân sự, Dọn SRS & ETS Full Test #2 (≥ 450–550đ)'
            ],
            nodes: [
                tv(1, 't4_v1', 'Từ Vựng Tuyển Dụng, Phỏng Vấn & Lương Thưởng (150 từ)', 'Chinh phục từ khóa hồ sơ, đào tạo và chính sách công ty.', ['Job Advertising & Recruiting', 'Applying & Interviewing', 'Hiring & Training', 'Salaries & Benefits', 'Promotions & Awards', 'Company Regulations']),
                tv(1, 't4_v2', 'Từ Vựng Vận Hành, Phrasal Verbs & Collocations (175 từ)', 'Làm chủ làm việc nhóm, an toàn lao động, làm việc từ xa & make/do/take.', ['Workplace Safety', 'Team Collaboration', 'B1 · Career Growth, Skills & Networking', 'B1 · Workplace Productivity & Remote Tools', 'B1 · Technology, Gadgets & Digital Habits', 'Core Phrasal Verbs I (B1)', 'B1 · Collocations: Make, Do & Take']),
                tg(1, 't4_g1', 'gerunds-v-ing', 'Danh động từ', 'Ngữ pháp 1: Danh động từ (V-ing) & Giới từ', 'Phân biệt V-ing làm chủ ngữ/tân ngữ và cụm giới từ + V-ing (≥ 80%).'),
                tg(1, 't4_g2', 'subject-verb-agreement', 'Hòa hợp S–V', 'Ngữ pháp 2: Hòa hợp Chủ ngữ – Động từ', 'Xử lý chủ ngữ ghép, mỗi/mọi, phân số và cụm giới từ chen giữa (≥ 80%).'),
                tg(1, 't4_g3', 'sequence-of-tenses', 'Phối hợp Thì', 'Ngữ pháp 3: Sự Phối Hợp Thì (Sequence)', 'Chia chuẩn mệnh đề thời gian before/after/by the time (≥ 80%).'),
                tg(1, 't4_g4', 'coordinating-correlative-conjunctions', 'Liên từ Kết hợp', 'Ngữ pháp 4: Liên từ Kết hợp & Tương quan', 'Bắt cặp chuẩn both...and, either...or, not only...but also (≥ 80%).'),
                tg(1, 't4_g5', 'subordinating-conjunctions', 'Liên từ Phụ thuộc', 'Ngữ pháp 5: Liên từ Phụ thuộc Chỉ Lý Do & Nhượng Bộ', 'Phân biệt although/despite, because/because of (≥ 80%).'),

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
            description: 'Tích lũy 222 từ chuỗi cung ứng–quản trị B1–B2, 5 ngữ pháp mệnh đề, chép 60 câu Test 13–15, luyện Đoạn Đôi & vượt ETS Full Test #3.',
            modules: [
                'Học phần 1 · 222 Từ vựng Vận hành B1–B2 & 5 Ngữ pháp Mệnh đề',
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
                tg(1, 't5_g5', 'concession-purpose-clauses', 'Nhượng bộ–Mục đích', 'Ngữ pháp 5: Nhượng bộ & Mục đích (So that / Provided)', 'Phân biệt so that, in order to, whereas, even though (≥ 80%).'),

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
                tg(1, 't6_g3', 'causative-structures', 'Câu cầu khiến', 'Ngữ pháp 3: Cấu Trúc Cầu Khiến (Have / Get / Make)', 'Phân biệt have + O + V-bare vs V3/ed (≥ 80%).'),
                tg(1, 't6_g4', 'double-comparisons-and-multiples', 'So sánh kép', 'Ngữ pháp 4: So Sánh Kép & Bội Số (The more...)', 'Xử lý nhanh câu có hai mệnh đề biến thiên (≥ 80%).'),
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
            description: 'Nạp 271 từ tài chính–luật–chuỗi cung ứng, 4 ngữ pháp nâng cao, chép 80 câu Test 19–22, luyện Triple Passage và chốt ETS Test #6.',
            modules: [
                'Học phần 1 · 271 Từ vựng Tài chính–Kiểm toán & 4 Ngữ pháp Band 750',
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
    ];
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
    const g = (moduleNum, id, slug, label, title, desc, speedDrill = false) => ({
        id, moduleNum, skill: 'grammar', action: 'grammar-group',
        tag: speedDrill ? 'Ngữ pháp · 5s' : 'Ngữ pháp · ≥ 80%',
        title, desc, topics: [{ slug, label }], speedDrill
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
        id, moduleNum, skill: 'read', action: 'writing', tag: 'Luyện Viết · Rubric', title, desc
    });
    const sp = (moduleNum, id, title, desc) => ({
        id, moduleNum, skill: 'listen', action: 'speaking', tag: 'Luyện Nói · Micro thật', title, desc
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
            '4 Học phần · 26 bài rèn sâu (325 từ A1 thuần · 5 Ngữ pháp ≥ 19 câu · 6 Đọc · Viết & Nói Micro)',
            'Lấy lại gốc từ con số 0 qua 4 học phần liên hoàn: 325 từ vựng A1 thuần (13 bộ cơ bản), tách âm cuối, 5 chuyên đề ngữ pháp nền và 6 bài đọc hiểu đời sống.',
            ['Học phần 1 · 325 Từ vựng A1 Thuần & Âm thanh nền', 'Học phần 2 · 5 Chuyên đề Ngữ pháp Nền (≥ 80%)', 'Học phần 3 · Nghe sâu, Chép & 6 Bài Đọc A1', 'Học phần 4 · Recall Từ vựng A1, SRS & Capstone 25 câu'],
            [
                v(1, 'cefr_a1_vocab', 'Từ Vựng Gia Đình, Thời Gian, Trường Học & Nghề Nghiệp A1 (100 từ)', 'Học IPA, nghĩa và ví dụ 4 bộ từ A1 thuần nền tảng thiết yếu mỗi ngày.', ['A1 · Family, Friends & People', 'A1 · Numbers, Time & Calendar', 'A1 · School & Classroom Basics', 'A1 · Jobs & Occupations']),
                v(1, 'cefr_a1_vocab2', 'Từ Vựng Sinh Hoạt, Nhà Cửa, Ẩm Thực & Đường Phố A1 (125 từ)', 'Mở rộng vốn từ ăn uống, đồ đạc, quần áo, nếp sinh hoạt và đường phố quanh bạn.', ['Daily Routines & Home (A1)', 'A1 · Food, Drinks & Groceries', 'A1 · Clothes, Colors & Appearance', 'A1 · House, Rooms & Furniture', 'A1 · City Places & Directions']),
                v(1, 'cefr_a1_vocab3', 'Từ Vựng Sở Thích, Thiên Nhiên, Cảm Xúc & Động Từ Gốc A1 (100 từ)', 'Hoàn tất trọn bộ 325 từ vựng cơ bản CEFR A1 thuần qua thẻ + ví dụ.', ['A1 · Hobbies, Sports & Free Time', 'A1 · Animals, Plants & Nature', 'A1 · Feelings & Everyday Adjectives', 'A1 · Essential Action Verbs']),
                a(1, 'cefr_a1_audio', 'Audio Studio A1 · Đợt 1 (8 bài chậm 0.8x)', 'Nghe tách âm bản xứ chậm rõ và làm Smart Cloze + Quiz.', 8),
                d(1, 'cefr_a1_listen', 'Chép Chính Tả Sửa Âm Cuối · Đợt 1 (10 câu)', 'Chép sáng chữ để khắc phục lỗi mất âm gió /s/, /ed/.', 10),
                lp(1, 'cefr_a1_listen_p1', 1, 6, 'Nghe Mô Tả Tranh Cơ Bản (Part 1)', 'Nhận diện chủ thể và hành động cơ bản trong 6 tranh chuẩn.', 6),

                g(2, 'cefr_a1_gram', 'nouns-and-noun-phrases', 'Danh từ & Cụm N', 'Chuyên đề 1: Danh từ & Cụm danh từ', 'Phân biệt danh từ đếm được, không đếm được và hậu tố danh từ (≥ 80%).'),
                g(2, 'cefr_a1_gram_pron', 'pronouns-reflexive-possessive', 'Đại từ', 'Chuyên đề 2: Đại từ Nhân xưng, Sở hữu & Phản thân', 'Dùng chính xác chủ ngữ, tân ngữ và đại từ phản thân (≥ 80%).'),
                g(2, 'cefr_a1_gram_art', 'articles-and-quantifiers', 'Mạo từ & Lượng từ', 'Chuyên đề 3: Mạo từ A / An / The & Lượng từ', 'Nắm quy tắc xác định và lượng từ cơ bản (≥ 80%).'),
                g(2, 'cefr_a1_gram_pres', 'present-tenses', 'Thì hiện tại', 'Chuyên đề 4: Thì Hiện tại đơn & Tiếp diễn', 'Chia động từ chuẩn theo chủ ngữ và dấu hiệu thời gian (≥ 80%).'),
                g(2, 'cefr_a1_gram_prep', 'prepositions-time-place', 'Giới từ in/on/at', 'Chuyên đề 5: Giới từ Thời gian & Nơi chốn (in/on/at/by)', 'Phân biệt in / on / at trong văn cảnh đời sống và công sở (≥ 80%).'),
                rd(2, 'cefr_a1_gram_mix', 5, 'word_form', 10, 1, 'Part 5 · 10 câu', 'Luyện Nhanh Nhận Diện Từ Loại Nền (10 câu)', 'Áp dụng ngay kiến thức 5 chuyên đề vào câu hỏi Part 5.'),

                a(3, 'cefr_a1_audio2', 'Audio Studio A1 · Đợt 2 (16 bài tích lũy)', 'Tăng phản xạ nghe hội thoại ngắn theo ngữ cảnh đời sống.', 16),
                d(3, 'cefr_a1_listen2', 'Chép Chính Tả Sửa Âm Cuối · Đợt 2 (25 câu)', 'Gõ lại câu ngắn nghe được không sót mạo từ và đuôi động từ.', 25),
                rd(3, 'cefr_a1_read', 7, 'cefr_a1', 6, 1, '6 Bài đọc · ≥ 70%', 'Đọc Hiểu Đời Sống & Ghi Chú Ngắn A1 (6 bài)', 'Đọc trọn 6 bài đời sống chuẩn A1 + tự động đối chiếu dẫn chứng (≥ 70%).'),
                a(3, 'cefr_a1_audio3', 'Audio Studio A1 · Đợt 3 (25 bài tích lũy)', 'Hoàn tất chặng nghe 25/60 bài hội thoại chuẩn A1.', 25),
                d(3, 'cefr_a1_listen3', 'Chép Chính Tả Sửa Âm Cuối · Đợt 3 (40 câu)', 'Hoàn thành 40 câu chép tách âm để chắc phản xạ nghe viết.', 40),
                lp(3, 'cefr_a1_listen_p2', 2, 6, 'Nghe Hỏi – Đáp Phản Xạ Nhanh (Part 2)', 'Bắt từ để hỏi Wh-questions và loại bẫy đồng âm cơ bản.', 6),
                rd(3, 'cefr_a1_read_p5', 5, 'tenses_voice', 10, 1, 'Part 5 · Thì', 'Thực Hành Chia Thì Cơ Bản (10 câu)', 'Củng cố phản xạ chọn thì Hiện tại trong đề đọc.'),
                wr(3, 'cefr_a1_write', 'Luyện Viết Câu Ngắn & Thói Quen A1 (Rubric)', 'Viết đoạn 25–55 từ giới thiệu bản thân / hẹn đồng nghiệp (≥ 65 điểm).'),
                sp(3, 'cefr_a1_speak', 'Luyện Nói Bật Âm Cuối & Số Đếm A1 (Micro)', 'Thu âm qua Micro thật các câu ngắn & nghe lại tự chỉnh âm (0% AI).'),

                v(4, 'cefr_a1_recall1', 'Kiểm Tra Recall Từ Vựng A1 · Vòng 1 (≥ 80%)', 'Phải đạt qua tab Quiz hoặc Gõ chính tả cho 7 bộ từ A1 đầu tiên.', ['A1 · Family, Friends & People', 'A1 · Numbers, Time & Calendar', 'A1 · School & Classroom Basics', 'A1 · Jobs & Occupations', 'Daily Routines & Home (A1)', 'A1 · Food, Drinks & Groceries', 'A1 · City Places & Directions'], true),
                v(4, 'cefr_a1_recall2', 'Kiểm Tra Recall Từ Vựng A1 · Vòng 2 (≥ 80%)', 'Kiểm tra nhớ mặt chữ và ngữ cảnh qua Quiz / Chính tả cho 6 bộ từ A1 còn lại.', ['A1 · Clothes, Colors & Appearance', 'A1 · House, Rooms & Furniture', 'A1 · Hobbies, Sports & Free Time', 'A1 · Animals, Plants & Nature', 'A1 · Feelings & Everyday Adjectives', 'A1 · Essential Action Verbs'], true),
                rd(4, 'cefr_a1_read_p6', 6, 'notice_memo', 1, 1, 'Đọc đoạn ngắn', 'Đọc Hiểu Thông Báo Nội Bộ Ngắn (Part 6)', 'Hoàn thành 1 thông báo ngắn chuẩn cấu trúc câu A1.'),
                srs(4, 'cefr_a1_srs', 'Dọn Sạch Câu Sai SRS Chương A1', 'Ôn lại toàn bộ câu nghe/đọc từng làm sai trước khi thi tốt nghiệp bậc.'),
                cap(4, 'cefr_a1_capstone', 'Capstone · 25 câu', 'Thi Tốt Nghiệp Chương A1 → Mở Bậc A2', 'Đề tổng hợp 25 câu (Nghe + Ngữ pháp + Đọc hiểu · 25 phút · đạt ≥ 75%).')
            ]),

        mk('A2', 2, 'Chương II · A2 — Giao tiếp Đời sống & Nối âm',
            '4 Học phần · 26 bài rèn sâu (+505 từ A2 thuần → 830 từ · 6 Ngữ pháp · 8 Đọc · Viết & Nói A2)',
            'Nhận diện nối âm tự nhiên, làm chủ 505 từ giao tiếp A2 thuần (20 bộ), thì quá khứ/tương lai/so sánh và 8 bài đọc đời sống.',
            ['Học phần 1 · 505 Từ vựng A2 Thuần & Nghe Nối âm', 'Học phần 2 · 6 Chuyên đề Ngữ pháp A2 (≥ 80%)', 'Học phần 3 · Nghe 40, Chép 60 & 8 Bài Đọc A2', 'Học phần 4 · Recall 505 Từ A2, SRS & Capstone 25 câu'],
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
                g(2, 'cefr_a2_gram_mod', 'modal-verbs', 'Modal Verbs', 'Chuyên đề 5: Động từ khuyết thiếu (can/must/should/may)', 'Nắm sắc thái bắt buộc, đề nghị và dự đoán (≥ 80%).'),
                g(2, 'cefr_a2_gram_comp', 'comparisons-equal-higher-superlative', 'So sánh', 'Chuyên đề 6: So sánh bằng, hơn & nhất', 'Chốt nhanh dấu hiệu than, as...as, the -est (≥ 80%).'),
                rd(2, 'cefr_a2_gram_mix', 5, 'prep_conj', 10, 2, 'Part 5 · 10 câu', 'Luyện Nhanh Giới Từ & So Sánh Part 5 (10 câu)', 'Thực hành kết hợp câu 10 câu chọn nhanh.'),

                a(3, 'cefr_a2_audio2', 'Audio Studio A2 · Đợt 2 (26 bài tích lũy)', 'Luyện bắt ý chính đoạn hội thoại giao tiếp dài hơn.', 26),
                d(3, 'cefr_a2_listen2', 'Chép Chính Tả Nối Âm · Đợt 2 (35 câu)', 'Xử lý nối âm phụ âm - nguyên âm tốc độ tự nhiên.', 35),
                a(3, 'cefr_a2_audio3', 'Audio Studio A2 · Đợt 3 (40 bài tích lũy)', 'Hoàn tất 40/108 bài nghe giao tiếp đời sống A2.', 40),
                d(3, 'cefr_a2_listen3', 'Chép Chính Tả Nối Âm · Đợt 3 (60 câu)', 'Hoàn thành 60 câu chép nối âm chuẩn A2.', 60),
                rd(3, 'cefr_a2_read', 7, 'cefr_a2', 8, 2, '8 Bài đọc · ≥ 70%', 'Đọc Hiểu Tin Tức Cộng Đồng & Đời Sống A2 (8 bài)', 'Đọc trọn 8 bài đời sống chuẩn A2 và đối chiếu dẫn chứng (≥ 70%).'),
                lp(3, 'cefr_a2_listen_p2', 2, 8, 'Nghe Hỏi – Đáp Gián Tiếp (Part 2 · 8 câu)', 'Làm quen câu trả lời không chứa Yes/No hoặc hỏi ngược lại.', 8),
                wr(3, 'cefr_a2_write', 'Luyện Viết Email & Phản Hồi Dịch Vụ A2 (Rubric)', 'Viết email 45–85 từ xin dời lịch họp hoặc báo thiếu hàng (≥ 65 điểm).'),
                sp(3, 'cefr_a2_speak', 'Luyện Nói Nối Âm & Ngữ Điệu Hỏi A2 (Micro)', 'Thu âm Micro luyện nối cụm âm & lên/xuống giọng tự nhiên (0% AI).'),

                v(4, 'cefr_a2_recall1', 'Kiểm Tra Recall Từ Vựng A2 · Vòng 1 (≥ 80%)', 'Vượt bài Quiz hoặc Chính tả cho 10 bộ Giao tiếp, Thanh toán, Bếp & Sức khỏe A2.', ['Weather, Health & Body (A2)', 'A2 · Phone Calls & Messaging', 'A2 · Banking, Cash & Payments', 'A2 · Post Office & Delivery', 'A2 · Cooking & Kitchen Tools', 'A2 · Fitness & Healthy Living', 'A2 · Household Chores & Repairs', 'A2 · Community & Neighborhood', 'A2 · Internet, Apps & Online Safety', 'A2 · Workplace Meetings & Schedules'], true),
                v(4, 'cefr_a2_recall2', 'Kiểm Tra Recall Từ Vựng A2 · Vòng 2 (≥ 80%)', 'Vượt bài Quiz hoặc Chính tả cho 10 bộ Du lịch, Học tập, Thời trang & Phrasal A2.', ['A2 · Holidays, Seasons & Events', 'A2 · Study Skills & Examinations', 'A2 · Weekend Trips & Sightseeing', 'A2 · Complaints, Returns & Refunds', 'A2 · Fashion, Sizes & Materials', 'A2 · Music, Books & Media', 'A2 · Environment & Recycling Basics', 'A2 · Personality & Personal Skills', 'A2 · Connectors, Time & Frequency', 'A2 · Everyday Phrasal & Action Verbs'], true),
                rd(4, 'cefr_a2_read_p6', 6, 'email_letter', 2, 2, 'Email · Part 6', 'Đọc Hiểu Email Thương Mại A2 (2 đoạn)', 'Hoàn thành thư trao đổi đặt hàng và lịch hẹn.'),
                srs(4, 'cefr_a2_srs', 'Dọn Sạch Câu Sai SRS Chương A2', 'Xử lý sạch các câu nghe/đọc sai tích lũy trong Chương 2.'),
                cap(4, 'cefr_a2_capstone', 'Capstone · 25 câu', 'Thi Tốt Nghiệp Chương A2 → Mở Bậc B1', 'Đề tổng hợp 25 câu (Nghe + Ngữ pháp + Đọc hiểu · 25 phút · đạt ≥ 75%).')
            ]),

        mk('B1', 3, 'Chương III · B1 — Công việc, Mệnh đề & Paraphrase',
            '4 Học phần · 31 bài rèn sâu (900 từ B1 · 7 Ngữ pháp + Lỗi sai · 8 Đọc · Viết & Nói B1)',
            'Thành thạo 900 từ cốt lõi B1, 7 chuyên đề động từ/bị động/hòa hợp S–V + Tìm lỗi sai, nghe 45 bài và 8 bài đọc hiểu B1.',
            ['Học phần 1 · 900 Từ vựng B1 (36 bộ từ & Collocations)', 'Học phần 2 · 7 Chuyên đề Ngữ pháp B1 + Tìm lỗi sai (≥ 80%)', 'Học phần 3 · Nghe 45 Audio, Chép 80 & 8 Đọc B1', 'Học phần 4 · Recall 36 bộ B1, SRS & Capstone 30 câu'],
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
                g(2, 'cefr_b1_gram_pas', 'passive-voice', 'Câu bị động', 'Chuyên đề 4: Câu Bị động (Passive Voice)', 'Chốt nhanh be + V3/ed mọi thì + Tìm lỗi sai (≥ 80%).'),
                g(2, 'cefr_b1_gram_sva', 'subject-verb-agreement', 'Hòa hợp S–V', 'Chuyên đề 5: Hòa hợp Chủ ngữ & Động từ', 'Chống bẫy cụm giới từ xen giữa + Tìm lỗi sai (≥ 80%).'),
                g(2, 'cefr_b1_gram_cconj', 'coordinating-correlative-conjunctions', 'Liên từ song hành', 'Chuyên đề 6: Liên từ Kết hợp & Tương quan', 'Dùng chuẩn both...and, neither...nor + Tìm lỗi sai (≥ 80%).'),
                g(2, 'cefr_b1_gram_sconj', 'subordinating-conjunctions', 'Liên từ phụ thuộc', 'Chuyên đề 7: Liên từ Phụ thuộc vs Giới từ', 'Phân biệt Although/Despite + Tìm lỗi sai (≥ 80%).', true),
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
            '4 Học phần · 33 bài rèn sâu (1.020 từ B2 · 8 Ngữ pháp + Lỗi sai · 10 Đọc B2 + Viết & Nói B2)',
            'Hoàn tất mốc 3.000+ từ vựng cốt lõi A1–B2, làm chủ 8 chuyên đề mệnh đề/điều kiện/cầu khiến + Tìm lỗi sai và 10 bài đọc B2.',
            ['Học phần 1 · 1.020 Từ vựng B2 (40 bộ chuyên sâu)', 'Học phần 2 · 8 Chuyên đề B2 + Tìm lỗi sai (≥ 80%)', 'Học phần 3 · Nghe 45 Audio 1.15x, 10 Đọc B2 & Đọc Đôi', 'Học phần 4 · Recall 40 bộ B2, SRS & Capstone 35 câu'],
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
                g(2, 'cefr_b2_gram2', 'conditional-sentences', 'Câu điều kiện', 'Chuyên đề 5: Câu Điều kiện Loại 1–2–3 & Hỗn hợp', 'Cấu trúc điều kiện đảo ngữ & hỗn hợp + Tìm lỗi sai (≥ 80%).', true),
                g(2, 'cefr_b2_gram_aprep', 'advanced-toeic-prepositions', 'Giới từ nâng cao', 'Chuyên đề 6: Giới từ Thương mại & Học thuật', 'Phân biệt prior to, regarding, despite + Tìm lỗi sai (≥ 80%).', true),
                g(2, 'cefr_b2_gram_caus', 'causative-structures', 'Cấu trúc cầu khiến', 'Chuyên đề 7: Cấu trúc Cầu khiến (Have/Get sth done)', 'Phân biệt chủ động (have sb do) vs bị động + Tìm lỗi sai (≥ 80%).'),
                g(2, 'cefr_b2_gram_link', 'linking-verbs', 'Linking Verbs', 'Chuyên đề 8: Động từ nối + Tính từ', 'Tránh bẫy trạng từ sau linking verbs + Tìm lỗi sai (≥ 80%).'),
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
                sp(3, 'cefr_b2_speak', 'Luyện Nói Đàm Phán & Số Liệu B2 (Micro)', 'Thu âm Micro thương lượng điều khoản & đọc tách chuỗi số liệu (0% AI).'),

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
                a(1, 'cefr_c1_audio', 'Audio Studio C1 · Đợt 1 (3 bài giảng học thuật)', 'Nghe bài giảng kinh tế hành vi, kiến trúc đô thị & chuỗi cung ứng.', 3),
                d(1, 'cefr_c1_listen', 'Chép Chính Tả C1 Đa Giọng · Đợt 1 (25 câu)', 'Rèn gõ chuẩn từng cụm từ tốc độ học thuật tự nhiên.', 25),
                lp(1, 'cefr_c1_listen_p4', 4, 3, 'Nghe Độc Thoại Phân Tích C1 (Part 4 · 1 lượt)', 'Chế độ phòng thi nghe 1 lần duy nhất.', 3),

                g(2, 'cefr_c1_gram', 'reduced-relative-clauses', 'Rút gọn MĐQH', 'Chuyên đề 1: Rút gọn Mệnh đề Quan hệ (V-ing/V3-ed/To-V)', 'Chủ động vs bị động trong rút gọn mệnh đề + Tìm lỗi sai (≥ 80%).'),
                g(2, 'cefr_c1_gram_dcomp', 'double-comparisons-and-multiples', 'So sánh kép', 'Chuyên đề 2: So sánh Kép & Bội số Học thuật', 'The more... the more & bội số + Tìm lỗi sai (≥ 80%).'),
                g(2, 'cefr_c1_gram2', 'subjunctive-mood', 'Thức giả định', 'Chuyên đề 3: Thức Giả định (Subjunctive Mood)', 'Phản xạ V-bare sau insist/mandate/vital that + Tìm lỗi sai (≥ 80%).', true),
                g(2, 'cefr_c1_gram_conc', 'concession-purpose-clauses', 'Nhượng bộ & Mục đích', 'Chuyên đề 4: Mệnh đề Nhượng bộ & Mục đích nâng cao', 'Adj/Adv + as/though + S + V, lest + Tìm lỗi sai (≥ 80%).', true),
                g(2, 'cefr_c1_gram_rep', 'reported-speech-variants', 'Tường thuật nâng cao', 'Chuyên đề 5: Câu Gián tiếp & Động từ Tường thuật biến đổi', 'Cấu trúc động từ tường thuật C1 + Tìm lỗi sai (≥ 80%).', true),
                rd(2, 'cefr_c1_gram_mix1', 5, 'word_form', 15, 5, 'Speed · 15 câu', 'Tốc Độ Từ Loại & Biến Thể Học Thuật (15 câu)', 'Giới hạn thời gian phòng thi.'),
                rd(2, 'cefr_c1_gram_mix2', 5, 'tenses_voice', 15, 5, 'Speed · 15 câu', 'Tốc Độ Thức Giả Định & Bị Động C1 (15 câu)', 'Xử lý bẫy ngữ pháp C1 dưới áp lực giờ.'),

                a(3, 'cefr_c1_audio2', 'Audio Studio C1 · Đợt 2 (Trọn bộ 6 bài C1)', 'Hoàn tất 6 bài giảng học thuật C1 kèm Smart Cloze & Quiz.', 6),
                d(3, 'cefr_c1_listen2', 'Chép Chính Tả C1 Đa Giọng · Đợt 2 (55 câu)', 'Nâng ngưỡng chuẩn chính tả đoạn nói nhanh đa giọng.', 55),
                d(3, 'cefr_c1_listen3', 'Chép Chính Tả C1 Đa Giọng · Đợt 3 (80 câu)', 'Hoàn thành 80 câu chép đa giọng C1.', 80),
                lp(3, 'cefr_c1_listen_p3', 3, 4, 'Nghe Tranh Luận Đa Người Nói (Part 3 Exam)', 'Bắt ý kiến trái chiều và ngụ ý người nói trong 1 lượt.', 4),
                lp(3, 'cefr_c1_listen_p4b', 4, 4, 'Nghe Thuyết Trình Chuyên Sâu (Part 4 Exam)', 'Xử lý đồ thị kết hợp thông tin suy luận.', 4),
                rd(3, 'cefr_c1_read', 7, 'cefr_academic', 3, 5, '3 Bài · ≥ 80%', 'Đọc Hiểu Học Thuật C1 · Đợt 1 (Khoa học & Đô thị)', 'Phân tích bài đọc khoa học dài kèm dẫn chứng (≥ 80%).'),
                rd(3, 'cefr_c1_read2', 7, 'cefr_academic', 6, 5, '6 Bài · ≥ 80%', 'Đọc Hiểu Học Thuật C1 · Đợt 2 (Trọn 6 bài C1)', 'Làm chủ từ đồng nghĩa học thuật trong ngữ cảnh hẹp (≥ 80%).'),
                rd(3, 'cefr_c1_read_dbl', 7, 'double_passage', 3, 5, 'Double · ≥ 80%', 'Tổng Hợp 2 Nguồn Thông Tin Tốc Độ C1 (3 bộ)', 'Đối chiếu dữ liệu nhanh dưới áp lực đồng hồ.'),
                rd(3, 'cefr_c1_read_p6', 6, 'sentence_insertion', 3, 5, 'Part 6 · C1', 'Mạch Liên Kết Đoạn Văn Học Thuật (3 đoạn)', 'Hoàn thành đoạn chèn câu mức khó.'),
                wr(3, 'cefr_c1_write', 'Luyện Viết Chính Sách & Học Thuật C1 (Rubric)', 'Viết 140–210 từ rào đón học thuật & phản biện dữ liệu (≥ 65 điểm Rubric).'),
                sp(3, 'cefr_c1_speak', 'Luyện Nói Bài Giảng Học Thuật C1 (Micro)', 'Thu âm Micro shadowing lập luận học thuật đa âm tiết (0% AI).'),

                v(4, 'cefr_c1_recall1', 'Kiểm Tra Recall Từ Vựng C1 · Vòng 1 (9 bộ · ≥ 80%)', 'Pass ≥ 80% Quiz/Chính tả 9 bộ Môi trường, Vĩ mô, Tài chính, AI & Quản trị C1.', ['VSTEP Environment & Climate', 'VSTEP Education & Technology', 'Investments', 'Financial Statements', 'C1 · Macroeconomics & Central Banking', 'C1 · Academic Research & Empirical Methods', 'C1 · Climate Science & Carbon Systems', 'C1 · Artificial Intelligence & Data Ethics', 'C1 · Corporate Governance & Compliance'], true),
                v(4, 'cefr_c1_recall2', 'Kiểm Tra Recall Từ Vựng C1 · Vòng 2 (8 bộ · ≥ 80%)', 'Pass ≥ 80% Quiz/Chính tả 8 bộ Chính sách, Đô thị, Tâm lý, Y sinh & Hedging C1.', ['C1 · Public Policy & Civic Debate', 'C1 · Urban Planning & Architecture Theory', 'C1 · Behavioral Psychology & Cognition', 'C1 · Biomedical Frontiers & Genetics', 'Advanced Phrasal Verbs II (C1)', 'Media & Press', 'C1 · Precision Verbs & Formal Collocations I', 'C1 · Academic Hedging & Logical Transitions'], true),
                rd(4, 'cefr_c1_read_trp', 7, 'triple_passage', 4, 5, 'Triple · 4 bộ', 'Đọc Đối Chiếu 3 Văn Bản Chuẩn C1 (4 bộ)', 'Kết nối dữ liệu 3 nguồn văn bản (≥ 80%).'),
                srs(4, 'cefr_c1_srs', 'Dọn Sạch Câu Sai SRS Chương C1', 'Bắt buộc trả sạch toàn bộ câu sai C1 trong sổ SRS trước Capstone.'),
                cap(4, 'cefr_c1_capstone', 'Capstone · 40 câu', 'Thi Tốt Nghiệp Chương C1 → Mở Đỉnh C2', 'Đề tổng hợp 40 câu (Nghe 1 lượt + Part 5 + Đọc học thuật · 40 phút · đạt ≥ 80%).')
            ]),

        mk('C2', 6, 'Chương VI · C2 — Tinh thông & Phản xạ Cao cấp',
            '4 Học phần · 32 bài rèn sâu (300 từ C2 thuần · 4 Đảo ngữ hiếm · 6 Đọc C2 · Viết & Nói Tinh Thông)',
            'Chinh phục đỉnh cao 12 bộ từ vựng C2 thuần (300 từ học thuật, pháp lý, tu từ), đảo ngữ hiếm, câu chẻ, nghe luyến láy 1.15x và đọc chính sách chuyên sâu C2.',
            ['Học phần 1 · 300 Từ vựng C2 Thuần (12 bộ Tinh thông & Tu từ)', 'Học phần 2 · 4 Đảo ngữ hiếm + Tìm lỗi sai & Speed 5s (≥ 80%)', 'Học phần 3 · Nghe Tranh biện C2, Chép 80 & 6 Đọc C2', 'Học phần 4 · Recall 12 bộ C2, SRS & Tốt nghiệp 40 câu'],
            [
                v(1, 'cefr_c2_vocab', 'Hiến Pháp, Văn Chương & Triết Học C2 (3 bộ · 75 từ)', 'Sắc thái ngôn ngữ cao trong luật hiến pháp, văn chương cổ điển và nhận thức luận.', ['C2 · Constitutional & Regulatory Law', 'C2 · Literary Style & Classical Allusions', 'C2 · Philosophy, Ethics & Epistemology']),
                v(1, 'cefr_c2_vocab2', 'Địa Chính Trị, Khủng Hoảng Hệ Thống & Ngôn Ngữ Học C2 (3 bộ · 75 từ)', 'Ngoại giao quốc tế, rủi ro tài chính vĩ mô và dụng học diễn ngôn.', ['C2 · Geopolitics & Diplomatic Discourse', 'C2 · Financial Crisis & Systemic Risk', 'C2 · Sociolinguistics & Discourse Pragmatics']),
                v(1, 'cefr_c2_vocab3', 'Dịch Tễ, Hợp Đồng Cao Cấp & Động Từ Hiếm C2 (3 bộ · 75 từ)', 'Thuật ngữ y khoa dịch tễ, sắc thái hợp đồng cấp cao và động từ chính xác C2.', ['C2 · Advanced Medical & Epidemiological Terms', 'C2 · High-Level Judicial & Contract Nuance', 'C2 · Rare Verbs & Lexical Precision II']),
                v(1, 'cefr_c2_vocab4', 'Thành Ngữ, Tranh Biện & Phong Thái Tu Từ C2 (3 bộ · 75 từ)', 'Thành ngữ C2, khung lập luận tranh biện, ẩn dụ và sắc thái tu từ đỉnh cao.', ['C2 Idioms, Nuance & Rhetoric', 'C2 · Persuasive Rhetoric & Debate Framing', 'C2 · Metaphor, Irony & Stylistic Registers']),
                a(1, 'cefr_c2_audio', 'Audio Studio C2 · Đợt 1 (3 bài diễn ngôn & tranh biện)', 'Nghe phản biện chính sách, luật định và triết lý nghiên cứu C2.', 3),
                d(1, 'cefr_c2_listen', 'Chép Chính Tả Luyến Láy 1.15x · Đợt 1 (25 câu)', 'Gõ lại nguyên văn đoạn nói luyến âm tốc độ cao.', 25),
                lp(1, 'cefr_c2_listen_p3', 3, 4, 'Nghe Đàm Phán & Suy Luận Thái Độ (Part 3 · 1 lượt)', 'Bắt ẩn ý châm biếm, giọng địa phương và bẫy nhiễu.', 4),
                lp(1, 'cefr_c2_listen_p4', 4, 4, 'Nghe Báo Cáo Điều Hành Cấp Cao (Part 4 · 1 lượt)', 'Suy luận quyết định quản trị từ độc thoại dài.', 4),

                g(2, 'cefr_c2_gram', 'conditional-inversion', 'Đảo ngữ Điều kiện', 'Chuyên đề 1: Đảo ngữ Câu Điều kiện (Should/Were/Had)', 'Đảo ngữ không dùng if + Tìm lỗi sai (≥ 80%).', true),
                g(2, 'cefr_c2_gram_par', 'inversion-and-parallelism', 'Song hành & Đảo ngữ', 'Chuyên đề 2: Cấu trúc Song hành & Đảo ngữ Giới từ', 'Đối xứng cấu trúc phức + Tìm lỗi sai (≥ 80%).', true),
                g(2, 'cefr_c2_gram2', 'cleft-sentences', 'Câu chẻ Cleft', 'Chuyên đề 3: Câu Chẻ Nhấn Mạnh (It is... that / What... is)', 'Nhận diện thành phần nhấn mạnh + Tìm lỗi sai (≥ 80%).', true),
                g(2, 'cefr_c2_gram_neg', 'negative-inversion', 'Đảo ngữ Phủ định', 'Chuyên đề 4: Đảo ngữ Phủ định (Seldom/Never/Not until)', 'Đảo trợ động từ phủ định + Tìm lỗi sai (≥ 80%).', true),
                rd(2, 'cefr_c2_gram_s1', 5, 'word_form', 15, 6, 'Speed · 15 câu', 'Đua Tốc Độ Từ Loại Tinh Thông (15 câu)', 'Giới hạn thời gian chặt chuẩn C2.'),
                rd(2, 'cefr_c2_gram_s2', 5, 'tenses_voice', 15, 6, 'Speed · 15 câu', 'Đua Tốc Độ Đảo Ngữ & Giả Định (15 câu)', 'Kiểm tra phản xạ cấu trúc hiếm.'),
                rd(2, 'cefr_c2_gram_s3', 5, 'prep_conj', 15, 6, 'Speed · 15 câu', 'Đua Tốc Độ Giới Từ & Liên Từ C2 (15 câu)', 'Xử lý cặp liên từ học thuật tinh vi.'),

                a(3, 'cefr_c2_audio2', 'Audio Studio C2 · Đợt 2 (Trọn bộ 5 bài C2)', 'Hoàn thành toàn bộ 5 bài tranh biện học thuật C2 + Smart Cloze.', 5),
                d(3, 'cefr_c2_listen2', 'Chép Chính Tả Luyến Láy 1.15x · Đợt 2 (55 câu)', 'Nâng độ chuẩn xác câu dài nhiều mệnh đề chen giữa.', 55),
                d(3, 'cefr_c2_listen3', 'Chép Chính Tả Luyến Láy 1.15x · Đợt 3 (80 câu)', 'Hoàn thành 80 câu chép tốc độ luyến láy C2.', 80),
                lp(3, 'cefr_c2_listen_p3b', 3, 5, 'Nghe Tranh Biện Đa Người Nói Nâng Cao (Part 3 · 5 cụm)', 'Tăng sức bền nghe tập trung 15 câu liên tiếp.', 5),
                lp(3, 'cefr_c2_listen_p4b', 4, 5, 'Nghe Diễn Thuyết Học Thuật & Doanh Nghiệp (Part 4 · 5 cụm)', '15 câu nghe 1 lượt tốc độ chuẩn bản xứ.', 5),
                rd(3, 'cefr_c2_read', 7, 'cefr_academic', 3, 6, '3 Bài · ≥ 80%', 'Đọc Hiểu Chính Sách & Thống Kê C2 · Đợt 1', 'Suy luận lập luận ngầm của tác giả (≥ 80%).'),
                rd(3, 'cefr_c2_read2', 7, 'cefr_academic', 6, 6, '6 Bài · ≥ 80%', 'Đọc Hiểu Nghiên Cứu Chuyên Sâu C2 · Đợt 2 (6 bài)', 'Hoàn thành trọn bộ bài đọc học thuật C2 (≥ 80%).'),
                rd(3, 'cefr_c2_read_trp1', 7, 'triple_passage', 3, 6, 'Triple · 3 bộ', 'Đọc Đối Chiếu 3 Văn Bản · Đợt 1 (3 bộ)', 'Tổng hợp hợp đồng – thông báo – email khiếu nại.'),
                rd(3, 'cefr_c2_read_trp2', 7, 'triple_passage', 6, 6, 'Triple · 6 bộ', 'Đọc Đối Chiếu 3 Văn Bản · Đợt 2 (6 bộ)', 'Rèn tốc độ đọc 3 đoạn dài không bỏ sót chi tiết chéo.'),
                wr(3, 'cefr_c2_write', 'Luyện Viết Phản Biện & Tu Từ C2 (Rubric)', 'Viết 160–240 từ văn phong pháp lý/tu từ chính xác C2 (≥ 65 điểm Rubric).'),
                sp(3, 'cefr_c2_speak', 'Luyện Nói Tranh Biện & Đảo Ngữ C2 (Micro)', 'Thu âm Micro luyện nhịp câu đảo ngữ & sắc thái ngụ ý C2 (0% AI).'),

                v(4, 'cefr_c2_recall1', 'Kiểm Tra Recall Từ Vựng C2 · Vòng 1 (6 bộ · ≥ 80%)', 'Pass ≥ 80% Quiz/Chính tả 6 bộ Hiến pháp, Văn chương, Triết học, Ngoại giao & Khủng hoảng C2.', ['C2 · Constitutional & Regulatory Law', 'C2 · Literary Style & Classical Allusions', 'C2 · Philosophy, Ethics & Epistemology', 'C2 · Geopolitics & Diplomatic Discourse', 'C2 · Financial Crisis & Systemic Risk', 'C2 · Sociolinguistics & Discourse Pragmatics'], true),
                v(4, 'cefr_c2_recall2', 'Kiểm Tra Recall Từ Vựng C2 · Vòng 2 (6 bộ · ≥ 80%)', 'Pass ≥ 80% Quiz/Chính tả 6 bộ Dịch tễ, Hợp đồng cấp cao, Thành ngữ & Tu từ C2.', ['C2 · Advanced Medical & Epidemiological Terms', 'C2 · High-Level Judicial & Contract Nuance', 'C2 · Rare Verbs & Lexical Precision II', 'C2 Idioms, Nuance & Rhetoric', 'C2 · Persuasive Rhetoric & Debate Framing', 'C2 · Metaphor, Irony & Stylistic Registers'], true),
                rd(4, 'cefr_c2_read_dbl', 7, 'double_passage', 4, 6, 'Double · C2', 'Tổng Hợp 2 Văn Bản Tốc Độ Cực Đại (4 bộ)', 'Xử lý nhanh biểu đồ và văn bản đối chiếu (≥ 80%).'),
                rd(4, 'cefr_c2_read_p6', 6, 'sentence_insertion', 4, 6, 'Part 6 · C2', 'Chèn Câu Chính Xác Tuyệt Đối (4 đoạn)', 'Hoàn thành 100% mạch văn chuyên nghiệp (≥ 80%).'),
                srs(4, 'cefr_c2_srs', 'Dọn Sạch Nợ SRS Toàn Chương C2', 'Đưa số câu sai tồn đọng trong SRS về 0 trước khi thi Tốt nghiệp C2.'),
                cap(4, 'cefr_c2_capstone', 'Tốt nghiệp C2 · 40 câu', 'Kỳ Thi Tốt Nghiệp Đỉnh Cao C2', 'Đề 40 câu tổng lực 3 kỹ năng (Nghe 1 lượt + Part 5 + Đọc 3 đoạn · 40 phút · đạt ≥ 80%).')
            ])
    ];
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
            const uid = this.getActiveUser()?.id || 'guest';
            const raw = localStorage.getItem('toeic_exam_history_' + uid)
                || localStorage.getItem('toeic_exam_history_guest')
                || localStorage.getItem('toeic_exam_history')
                || '[]';
            const list = JSON.parse(raw);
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
            return saved === 'toeic' || saved === 'cefr';
        } catch (e) {
            return false;
        }
    },

    getActiveTrack() {
        try {
            const saved = localStorage.getItem('roadmap_active_track_v1');
            return saved === 'cefr' ? 'cefr' : 'toeic';
        } catch (e) {
            return 'toeic';
        }
    },

    switchTrack(track) {
        const next = track === 'cefr' ? 'cefr' : 'toeic';
        try { localStorage.setItem('roadmap_active_track_v1', next); } catch (e) {}
        this.renderRoadmapView();
        if (typeof window.updateDashboardStudioHero === 'function') {
            window.updateDashboardStudioHero();
        }
    },

    resetTrackChoice() {
        try { localStorage.removeItem('roadmap_active_track_v1'); } catch (e) {}
        this.renderRoadmapView();
        if (typeof window.updateDashboardStudioHero === 'function') {
            window.updateDashboardStudioHero();
        }
    },

    cefrStages: buildCefrStages(),

    toeicStageFoundations: {
        1: {
            decks: ['Daily Routines & Home (A1)', 'A1 · Numbers, Time & Calendar', 'A1 · Jobs & Occupations'],
            grammarSlugs: [
                { slug: 'nouns-and-noun-phrases', label: 'Danh từ & Cụm N' },
                { slug: 'present-tenses', label: 'Thì hiện tại' },
                { slug: 'pronouns-reflexive-possessive', label: 'Đại từ' }
            ],
            dictationLevel: 'A1',
            trapId: 'trap-p1-being',
            trapLabel: 'Bẫy Part 1: Being vs Been'
        },
        2: {
            decks: ['A2 · Phone Calls & Messaging', 'A2 · Workplace Meetings & Schedules', 'A2 · Banking, Cash & Payments'],
            grammarSlugs: [
                { slug: 'past-tenses', label: 'Thì quá khứ' },
                { slug: 'passive-voice', label: 'Bị động' },
                { slug: 'adjectives-ing-ed', label: 'Tính từ -ing/-ed' }
            ],
            dictationLevel: 'A2',
            trapId: 'trap-p2-indirect',
            trapLabel: 'Bẫy Part 2: Gián tiếp'
        },
        3: {
            decks: ['Contracts', 'Shipping & Receiving', 'Team Collaboration'],
            grammarSlugs: [
                { slug: 'to-infinitive-and-bare-v', label: 'To-V' },
                { slug: 'gerunds-v-ing', label: 'Gerund V-ing' },
                { slug: 'subordinating-conjunctions', label: 'Liên từ phụ thuộc' }
            ],
            dictationLevel: 'B1',
            trapId: 'trap-p3-paraphrase',
            trapLabel: 'Bẫy Part 3: Paraphrase'
        },
        4: {
            decks: ['Marketing', 'Inventory Management', 'Invoices & Billing'],
            grammarSlugs: [
                { slug: 'relative-clauses', label: 'Mệnh đề quan hệ' },
                { slug: 'subjunctive-mood', label: 'Thức giả định' },
                { slug: 'conditional-sentences', label: 'Câu điều kiện' }
            ],
            dictationLevel: 'B2',
            trapId: 'trap-p5-reduced-rel',
            trapLabel: 'Bẫy Part 5: Rút gọn MĐQH'
        },
        5: {
            decks: ['Banking & Loans', 'Financial Statements', 'Investments'],
            grammarSlugs: [
                { slug: 'reduced-relative-clauses', label: 'Rút gọn nâng cao' },
                { slug: 'negative-inversion', label: 'Đảo ngữ phủ định' },
                { slug: 'advanced-toeic-prepositions', label: 'Giới từ TOEIC' }
            ],
            dictationLevel: 'C1',
            trapId: 'trap-p4-quote',
            trapLabel: 'Bẫy Part 4: Câu ngụ ý'
        },
        6: {
            decks: ['Taxes & Auditing', 'Board Meetings', 'Cost Reduction'],
            grammarSlugs: [
                { slug: 'conditional-inversion', label: 'Đảo ngữ điều kiện' },
                { slug: 'inversion-and-parallelism', label: 'Song hành' },
                { slug: 'cleft-sentences', label: 'Câu chẻ' }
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

    openVocabDeck(deckName, opts = {}) {
        if (opts && opts.queue) {
            window._roadmapVocabQueue = opts.queue;
        }
        if (typeof window.switchTab === 'function') window.switchTab('tu-vung');
        const slug = String(deckName || 'contracts').toLowerCase().replace(/[^a-z0-9]+/g, '-');
        const targetTab = (opts && opts.tab) || null;
        setTimeout(() => {
            if (window.VocabularyEngine && typeof window.VocabularyEngine.navigateToStudy === 'function') {
                window.VocabularyEngine.navigateToStudy(slug, 0, targetTab);
            } else if (typeof window.openFlashcardModal === 'function') {
                window.openFlashcardModal(deckName);
            }
        }, 160);
    },

    openGrammarSlug(slug, isSpeedDrill) {
        if (typeof window.switchTab === 'function') window.switchTab('ngu-phap');
        setTimeout(() => {
            if (!window.GrammarEngine) return;
            window.GrammarEngine.speedDrillMode = !!isSpeedDrill;
            if (isSpeedDrill && typeof window.GrammarEngine.navigateToPractice === 'function') {
                window.GrammarEngine.navigateToPractice(slug);
            } else if (typeof window.GrammarEngine.navigateToTheory === 'function') {
                window.GrammarEngine.navigateToTheory(slug);
            }
        }, 150);
    },

    openDictationLevel(level) {
        if (typeof window.switchTab === 'function') window.switchTab('nghe-chinh-ta');
        setTimeout(() => {
            if (window.DailyDictationWorkstation && typeof window.DailyDictationWorkstation.quickFilterLevel === 'function') {
                window.DailyDictationWorkstation.quickFilterLevel(level || 'All');
            }
        }, 150);
    },

    getCefrCompletedSteps() {
        try {
            const raw = JSON.parse(localStorage.getItem('cefr_completed_steps_v1') || '[]');
            return Array.isArray(raw) ? raw : [];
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
        let unlockedMaxStage = 1;
        while (unlockedMaxStage < 6) {
            const stObj = this.cefrStages.find(s => s.stageNum === unlockedMaxStage);
            const allStepsDone = !!stObj && stObj.steps.every(x => doneSteps.includes(x.id));
            if (allStepsDone || passed.includes(unlockedMaxStage)) {
                unlockedMaxStage++;
            } else {
                break;
            }
        }
        return { unlockedMaxStage, doneSteps, passed };
    },

    _evalVocabProgress(decks, recall = false) {
        const list = Array.isArray(decks) ? decks : [];
        let masteredWordSet = new Set();
        let masteredIdMap = {};
        let recallWordSet = new Set();
        try {
            const wList = JSON.parse(localStorage.getItem('vocab_mastered_words_v1') || '[]') || [];
            masteredWordSet = new Set(wList.map(x => String(x || '').toLowerCase()));
            const vState = JSON.parse(localStorage.getItem('cung_dang_vocab_state') || '{}') || {};
            masteredIdMap = vState.masteredWordsMap || {};
            if (recall) {
                const rList = JSON.parse(localStorage.getItem('vocab_recall_words_v1') || '[]') || [];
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
        const reqRatio = recall ? 0.8 : 0.7;
        const reqW = totalW > 0 ? Math.max(1, Math.ceil(totalW * reqRatio)) : 1;
        const suffix = recall ? `recall ≥ ${reqW}` : `đạt ≥ ${reqW}`;
        return { current: doneW, target: reqW, totalPool: totalW, unit: 'từ', met: totalW > 0 && doneW >= reqW, label: `${doneW}/${totalW} từ (${suffix})` };
    },

    _evalGrammarProgress(topics) {
        const list = Array.isArray(topics) ? topics : [];
        let gMap = {};
        try { gMap = JSON.parse(localStorage.getItem('grammar_mastered_topics_v1') || '{}') || {}; } catch (e) {}
        const totalT = list.length;
        const doneT = list.filter(tp => Number(gMap[tp.slug]?.bestPct || 0) >= 80 || (gMap[tp.slug]?.passed && gMap[tp.slug]?.bestPct === undefined)).length;
        return { current: doneT, target: totalT, totalPool: totalT, unit: 'chuyên đề', met: totalT > 0 && doneT >= totalT, label: `${doneT}/${totalT} chuyên đề ≥80%` };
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
            try { aMap = JSON.parse(localStorage.getItem('cefr_audio_done_v1') || '{}') || {}; } catch (e) {}
            const doneA = Array.isArray(aMap[step.level]) ? aMap[step.level].length : 0;
            const reqA = Number(step.targetCount) || 5;
            return { current: Math.min(doneA, reqA), target: reqA, totalPool: reqA, unit: 'bài nghe', met: doneA >= reqA, label: `${Math.min(doneA, reqA)}/${reqA} bài nghe` };
        }

        if (step.action === 'dictation-and-talk') {
            let dMap = {};
            try { dMap = JSON.parse(localStorage.getItem('dictation_done_by_level_v1') || '{}') || {}; } catch (e) {}
            const doneD = Array.isArray(dMap[step.level]) ? dMap[step.level].length : 0;
            const reqD = Number(step.targetCount) || 5;
            return { current: Math.min(doneD, reqD), target: reqD, totalPool: reqD, unit: 'câu chép', met: doneD >= reqD, label: `${Math.min(doneD, reqD)}/${reqD} câu chép` };
        }

        if (step.action === 'writing') {
            let wMap = {};
            try { wMap = JSON.parse(localStorage.getItem('cefr_writing_done_v1') || '{}') || {}; } catch (e) {}
            const doneW = Array.isArray(wMap[step.level]) ? wMap[step.level].length : 0;
            return { current: Math.min(doneW, 1), target: 1, totalPool: 2, unit: 'bài viết', met: doneW >= 1, label: doneW >= 1 ? `${doneW}/2 bài viết ✓` : '0/1 bài viết ≥ 65đ' };
        }

        if (step.action === 'speaking') {
            let sMap = {};
            try { sMap = JSON.parse(localStorage.getItem('cefr_speaking_done_v1') || '{}') || {}; } catch (e) {}
            const doneS = Array.isArray(sMap[step.level]) ? sMap[step.level].length : 0;
            return { current: Math.min(doneS, 1), target: 1, totalPool: 2, unit: 'bài nói', met: doneS >= 1, label: doneS >= 1 ? `${doneS}/2 bài nói ✓` : '0/1 bài thu âm' };
        }

        if (step.action === 'srs-clear') {
            const pending = window.ToeicListeningSRS && typeof window.ToeicListeningSRS.getItems === 'function'
                ? window.ToeicListeningSRS.getItems().length : 0;
            const met = pending === 0;
            return { current: met ? 1 : 0, target: 1, totalPool: 1, unit: 'SRS', met, label: met ? '0 câu nợ · Sạch SRS' : `Còn ${pending} câu sai SRS` };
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
                }
            });
        });
        if (changed) {
            try { localStorage.setItem('cefr_completed_steps_v1', JSON.stringify(Array.from(list))); } catch (e) {}
        }
        if (this.getActiveTrack() === 'cefr') {
            this.renderRoadmapView();
        }
        if (typeof this.syncToeicCredits === 'function') {
            this.syncToeicCredits();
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
            let keys = [];
            try { keys = JSON.parse(localStorage.getItem('dailydictation_completed_keys') || '[]') || []; } catch (e) {}
            const [fromT, toT] = Array.isArray(node.testRange) ? node.testRange : [1, 30];
            const matched = keys.filter(k => {
                const m = String(k).match(/^(\d+)_/) || String(k).match(/test-(\d+)-/i) || String(k).match(/^t(\d+)_/i);
                return m ? (Number(m[1]) >= fromT && Number(m[1]) <= toT) : !Array.isArray(node.testRange);
            }).length;
            const req = Number(node.targetCount) || 20;
            return { current: Math.min(matched, req), target: req, totalPool: req, unit: 'câu chép', met: matched >= req, label: `${Math.min(matched, req)}/${req} câu chép` };
        }
        if (ct === 'trap') {
            let tMap = {};
            try { tMap = JSON.parse(localStorage.getItem('toeic_traps_mastered_v1') || '{}') || {}; } catch (e) {}
            const trapList = Array.isArray(node.trapIds) ? node.trapIds : (node.trapId ? [node.trapId] : []);
            const done = trapList.filter(tid => Number(tMap[tid]?.bestPct || 0) >= 70).length;
            const req = Math.max(1, trapList.length);
            return { current: done, target: req, totalPool: req, unit: 'bẫy', met: trapList.length > 0 && done >= req, label: `${done}/${req} bẫy ≥70%` };
        }
        if (ct === 'srs-clear') {
            const pending = window.ToeicListeningSRS && typeof window.ToeicListeningSRS.getItems === 'function'
                ? window.ToeicListeningSRS.getItems().length : 0;
            const met = pending === 0;
            return { current: met ? 1 : 0, target: 1, totalPool: 1, unit: 'SRS', met, label: met ? '0 nợ SRS ✓' : `Còn ${pending} câu sai` };
        }
        if (ct === 'ets-mock') {
            const uid = this.getActiveUser()?.id || 'guest';
            let history = [];
            try { history = JSON.parse(localStorage.getItem(`toeic_exam_history_${uid}`) || localStorage.getItem('toeic_exam_history_guest') || '[]') || []; } catch (e) {}
            const reqScore = Number(node.minScore) || Number(stage?.bandMin) || 350;
            const passedMock = history.some(h => {
                const sc = Number(h?.totalScore || 0);
                const matchesTest = !node.testNum || !h?.testNumber || Number(h.testNumber) === Number(node.testNum);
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
        const isGuest = !user || !user.email || user.id === 'acc-guest-tested';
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
        try { localStorage.setItem('cefr_completed_steps_v1', JSON.stringify(Array.from(list))); } catch (e) {}
        this.renderRoadmapView();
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
                    states[step.id] = { status: 'locked', prog };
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
                } else if (typeof window.switchTab === 'function') {
                    window.switchTab('noi-viet');
                }
                return;
            }
            if (step.action === 'srs-clear') {
                const pending = window.ToeicListeningSRS && typeof window.ToeicListeningSRS.getItems === 'function'
                    ? window.ToeicListeningSRS.getItems().length : 0;
                if (pending === 0) {
                    if (typeof showToast === 'function') showToast('✓ Hiện tại bạn không còn câu sai SRS tồn đọng!');
                    this.syncCefrCredits();
                } else if (window.ToeicListeningSRS && typeof window.ToeicListeningSRS.openReviewModal === 'function') {
                    window.ToeicListeningSRS.openReviewModal();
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
        const key = isCefr ? `roadmap_cefr_checks_${uid}` : `roadmap_passed_checks_${uid}`;
        const cur = new Set(isCefr ? this.getPassedCefrChecks() : this.getPassedStageChecks());
        cur.add(Number(stageId));
        try { localStorage.setItem(key, JSON.stringify(Array.from(cur))); } catch (e) {}
        this.renderRoadmapView();
        const maxS = isCefr ? (this.cefrStages?.length || 6) : (this.roadmapStages?.length || 10);
        const nextLabel = isCefr ? (this.cefrStages.find(s => s.stageNum === Math.min(maxS, Number(stageId) + 1))?.level || 'tiếp theo') : `Chặng ${Math.min(maxS, Number(stageId) + 1)}`;
        if (typeof showToast === 'function') showToast(`🎉 Đạt Mini-Check 2 kỹ năng! Đã mở khóa ${nextLabel}.`);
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
    // HỆ THỐNG 10 CHẶNG LỘ TRÌNH DỌC (VERTICAL ROADMAP) & 240 BÀI HỌC (0 -> 990 TOEIC)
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
        const isGuestProgress = !user || !user.email || user.id === 'acc-guest-tested';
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
        let unlockedMaxStage = baselineStageId;
        while (unlockedMaxStage < maxStageId) {
            const stObj = this.roadmapStages.find(s => s.stageId === unlockedMaxStage);
            const allNodesDone = !!stObj && stObj.nodes.every(n => completedNodes.includes(n.id));
            if (allNodesDone || passedChecks.includes(unlockedMaxStage)) {
                unlockedMaxStage++;
            } else {
                break;
            }
        }

        // Map từ weakestPillarId sang PartNum
        let weakestPartNum = null;
        if (weakestPillarId === 'gap-part12-listening') weakestPartNum = 1;
        else if (weakestPillarId === 'gap-part34-paraphrase') weakestPartNum = 3;
        else if (weakestPillarId && weakestPillarId.includes('part5')) weakestPartNum = 5;
        else if (weakestPillarId && weakestPillarId.includes('part6')) weakestPartNum = 6;
        else if (weakestPillarId && weakestPillarId.includes('part7')) weakestPartNum = 7;

        let currentStageId = unlockedMaxStage;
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
                                status: 'locked',
                                progressPct: 0,
                                note: 'Hoàn thành bài trước để mở khóa',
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
                    nodeStates[node.id] = { status: 'locked', progressPct: 0, note: 'Cần hoàn tất 7 bài hoặc Mini-Check chặng trước' };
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
            const uid = this.getActiveUser()?.id || 'guest';
            return JSON.parse(localStorage.getItem('roadmap_node_scores_' + uid) || localStorage.getItem('roadmap_node_scores_guest') || '{}') || {};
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

    startLesson(nodeId) {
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
            this.openVocabDeck(nextDeck, {
                tab: node.recall ? 'quiz' : 'word',
                queue: { id: node.id, decks, recall: !!node.recall, title: node.title }
            });
            return;
        }
        if (ct === 'grammar') {
            this.openGrammarSlug(node.topics?.[0]?.slug || node.topic || '', !!node.speedDrill);
            return;
        }
        if (ct === 'dictation') {
            if (Array.isArray(node.testRange) && window.DailyDictationDatabase && window.DailyDictationWorkstation && typeof window.DailyDictationWorkstation.openLesson === 'function') {
                const [fromT, toT] = node.testRange;
                const summary = typeof window.DailyDictationDatabase.getSummary === 'function' ? window.DailyDictationDatabase.getSummary() : [];
                const rangeTests = summary.filter(t => t.testNum >= fromT && t.testNum <= toT && Array.isArray(t.lessons) && t.lessons.length);
                let doneKeys = [];
                try { doneKeys = JSON.parse(localStorage.getItem('dailydictation_completed_keys') || '[]') || []; } catch (e) {}
                let pickTestNum = rangeTests[0]?.testNum;
                let pickSlug = rangeTests[0]?.lessons?.[0]?.slug;
                outer: for (const t of rangeTests) {
                    for (const l of t.lessons) {
                        const lDone = doneKeys.filter(k => String(k).startsWith(`${t.testNum}_${l.lessonId}_`) || String(k).startsWith(`${t.testNum}_${l.slug}_`)).length;
                        if (lDone < (Number(l.partsCount) || 1)) {
                            pickTestNum = t.testNum;
                            pickSlug = l.slug;
                            break outer;
                        }
                    }
                }
                if (pickTestNum && pickSlug) {
                    if (typeof window.switchTab === 'function') window.switchTab('nghe-chinh-ta');
                    setTimeout(() => {
                        window.DailyDictationWorkstation.openLesson(pickTestNum, pickSlug);
                    }, 150);
                    return;
                }
            }
            this.openDictationLevel(node.dictationLevel || 'All');
            return;
        }
        if (ct === 'trap') {
            let tMap = {};
            try { tMap = JSON.parse(localStorage.getItem('toeic_traps_mastered_v1') || '{}') || {}; } catch (e) {}
            const nextTrap = Array.isArray(node.trapIds) ? node.trapIds.find(tid => Number(tMap[tid]?.bestPct || 0) < 70) : null;
            this.fixGap(nextTrap || node.trapIds?.[0] || node.trapId || 'trap-p1-being');
            return;
        }
        if (ct === 'srs-clear') {
            if (window.ToeicListeningSRS && typeof window.ToeicListeningSRS.openReviewModal === 'function') {
                window.ToeicListeningSRS.openReviewModal();
            } else {
                this.syncToeicCredits();
            }
            return;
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
            } else if (typeof window.switchTab === 'function') {
                window.switchTab('thi-thu');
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
                    part: isFullLc ? 1 : node.partNum,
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
                    testNumber: node.etsTestNum,
                    roadmapNodeId: node.id,
                    stageId: node.stageId,
                    bandMin: node.stage.bandMin,
                    strategyTip: `${node.objective} (Đạt ≥ ${minPct}% để qua bài${node.stageId >= clockStartStage ? ' · Có đồng hồ giới hạn giờ' : ''})`
                });
            } else {
                switchTab('doc');
            }
        }
    },

    startMiniCheck(stageId, track = 'toeic') {
        const stNum = Number(stageId) || 1;
        const isCefr = track === 'cefr';
        const minPct = this.getStageMinPassPct(stNum);

        if (isCefr) {
            const stObj = this.cefrStages.find(s => s.stageNum === stNum);
            const doneSteps = this.getCefrCompletedSteps();
            const totalInStage = stObj ? stObj.steps.length : 24;
            const doneInStage = stObj ? stObj.steps.filter(x => doneSteps.includes(x.id)).length : 0;
            const minStepsReq = Math.max(5, Math.ceil(totalInStage * 0.65));
            if (doneInStage < minStepsReq) {
                if (typeof showToast === 'function') {
                    showToast(`🔒 Mới hoàn thành ${doneInStage}/${totalInStage} bài ở ${stObj?.level || stNum}. Cần hoàn tất ít nhất ${minStepsReq}/${totalInStage} bài trước khi thi Tốt nghiệp!`);
                }
                return false;
            }
            if (stNum >= 4 && window.ToeicListeningSRS && typeof window.ToeicListeningSRS.getItems === 'function') {
                const srsDebt = window.ToeicListeningSRS.getItems().length;
                if (srsDebt > 0) {
                    if (typeof showToast === 'function') {
                        showToast(`🔒 Còn ${srsDebt} câu sai trong sổ SRS. Hãy dọn sạch nợ SRS trước khi thi Capstone ${stObj?.level}!`);
                    }
                    if (typeof window.ToeicListeningSRS.openReviewModal === 'function') {
                        window.ToeicListeningSRS.openReviewModal();
                    }
                    return false;
                }
            }
        } else {
            const stObj = this.roadmapStages.find(s => s.stageId === stNum);
            const { nodeStates } = this.calculateNodeStates();
            const stTotal = stObj ? stObj.nodes.length : 7;
            const minNodesReq = stTotal <= 7 ? 4 : Math.ceil(stTotal * 0.55);
            const doneInStage = stObj ? stObj.nodes.filter(n => ['completed', 'exempted'].includes(nodeStates[n.id]?.status)).length : 0;
            if (doneInStage < minNodesReq) {
                if (typeof showToast === 'function') {
                    showToast(`🔒 Mới đạt ${doneInStage}/${stTotal} bài Chặng ${stNum}. Phải luyện đạt chuẩn tối thiểu ${minNodesReq}/${stTotal} bài trước khi thi vượt Chặng ${stNum + 1}!`);
                }
                return false;
            }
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

    continueMiniCheckReading(cfg) {
        const stNum = Number(cfg?.stageId) || 1;
        const isCefr = cfg?.track === 'cefr';
        const topic = stNum <= 2 ? 'word_form' : stNum <= 4 ? 'tenses_voice' : 'prep_conj';
        const p5Count = isCefr ? (stNum <= 2 ? 12 : stNum === 3 ? 14 : stNum === 4 ? 15 : 16) : 4;
        if (window.ToeicReadingWorkstation && typeof window.ToeicReadingWorkstation.open === 'function') {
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

    continueMiniCheckPassage(cfg) {
        const stNum = Number(cfg?.stageId) || 1;
        const isCefr = cfg?.track === 'cefr';
        const part = stNum <= 3 ? 6 : 7;
        const passCount = isCefr ? (stNum >= 5 ? 3 : 2) : 1;
        const topic = isCefr
            ? (stNum <= 2 ? 'email_letter' : stNum === 3 ? 'cefr_b1' : stNum === 4 ? 'double_passage' : 'cefr_academic')
            : (part === 6 ? 'email_letter' : (stNum >= 5 ? 'triple_passage' : 'double_passage'));
        const realPart = (isCefr && stNum === 3) ? 7 : part;
        if (window.ToeicReadingWorkstation && typeof window.ToeicReadingWorkstation.open === 'function') {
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
            this.passStageCheck(cfg.stageId, cfg.track);
        } else if (typeof showToast === 'function') {
            showToast(`⚠️ Mini-Check chưa đạt (${totalOk}/${totalQ} · ${acc}% < chuẩn ${minPct}%). Hãy luyện kỹ hơn ở các bài trong chặng.`);
        }
    },

    async handleWorkstationComplete(nodeId, correct, total, meta = {}) {
        if (!nodeId) return false;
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

    _renderToeicNodeRow(node, stage, st, isStageUnlocked = true) {
        const stateObj = st || { status: 'locked', progressPct: 0 };
        const isCompleted = stateObj.status === 'completed';
        const isExempted = stateObj.status === 'exempted';
        const isCurrent = stateObj.status === 'current';
        const isLocked = stateObj.status === 'locked';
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
        } else if (isLocked) {
            dotContent = '<i class="fa-solid fa-lock" style="font-size:9px"></i>';
        }

        let subPills = '';
        if (!isLocked && Array.isArray(node.decks) && node.decks.length) {
            subPills = `<div class="rm-chip-strip">${node.decks.map(d => {
                const doneD = this._isVocabDeckDone(d, !!node.recall);
                const qArg = JSON.stringify({ id: node.id, decks: node.decks, recall: !!node.recall, title: node.title }).replace(/"/g, '&quot;');
                return `<button type="button" onclick="PersonalizedRoadmapEngine.openVocabDeck('${d.replace(/'/g, "\\'")}', { tab: '${node.recall ? 'quiz' : 'word'}', queue: ${qArg} })" class="rm-link-pill">${doneD ? '✓ ' : ''}${d}</button>`;
            }).join('')}</div>`;
        } else if (!isLocked && Array.isArray(node.topics) && node.topics.length) {
            subPills = `<div class="rm-chip-strip">${node.topics.map(tp => `<button type="button" onclick="PersonalizedRoadmapEngine.openGrammarSlug('${tp.slug}', ${!!node.speedDrill})" class="rm-link-pill">${tp.label}</button>`).join('')}</div>`;
        } else if (!isLocked && Array.isArray(node.trapIds) && node.trapIds.length) {
            let tMap = {};
            try { tMap = JSON.parse(localStorage.getItem('toeic_traps_mastered_v1') || '{}') || {}; } catch (e) {}
            subPills = `<div class="rm-chip-strip">${node.trapIds.map(tid => {
                const tInfo = (window.TOEIC_TRAPS_DATA || []).find(t => t.id === tid);
                const tDone = Number(tMap[tid]?.bestPct || 0) >= 70;
                const label = tInfo ? `${tInfo.part}: ${(tInfo.title.split(':')[1] || tInfo.title).trim().slice(0, 28)}` : tid;
                return `<button type="button" onclick="PersonalizedRoadmapEngine.fixGap('${tid}')" class="rm-link-pill">${tDone ? '✓ ' : ''}${label}</button>`;
            }).join('')}</div>`;
        }

        const minReq = this.getStageMinPassPct(stage.stageId);
        let ctaHtml = '';
        if (isLocked) {
            ctaHtml = '<span class="rm-sec-meta">Chưa mở</span>';
        } else if (isCompleted) {
            ctaHtml = `
                <span class="rm-pill rm-pill--emerald">Đã xong</span>
                <button type="button" onclick="PersonalizedRoadmapEngine.startLesson('${node.id}')" class="rm-btn rm-btn--subtle">${ct === 'ets-mock' ? 'Thi lại' : 'Ôn lại'}</button>
            `;
        } else if (isExempted) {
            ctaHtml = `
                <span class="rm-pill">Được miễn</span>
                <button type="button" onclick="PersonalizedRoadmapEngine.startLesson('${node.id}')" class="rm-btn rm-btn--subtle">Luyện thêm</button>
            `;
        } else {
            const reqText = prog ? prog.label : `≥ ${minReq}%`;
            const btnLabel = ct === 'srs-clear' ? 'Mở SRS →' : ct === 'ets-mock' ? 'Thi Full Test →' : isCurrent ? 'Học ngay' : 'Luyện bài';
            const btnCls = isCurrent ? 'rm-btn--primary' : 'rm-btn--ghost';
            ctaHtml = `
                <span class="rm-sec-meta" title="${prog ? prog.label : `Làm bài đạt tối thiểu ${minReq}% để qua`}">${isCurrent && !prog ? `Chuẩn ${reqText}` : reqText}</span>
                <button type="button" onclick="PersonalizedRoadmapEngine.startLesson('${node.id}')" class="rm-btn ${btnCls}" style="height:32px;padding:0 12px;font-size:12px">
                    <span>${btnLabel}</span>
                    ${isCurrent && !ct ? '<i class="fa-solid fa-arrow-right" style="font-size:10px"></i>' : ''}
                </button>
            `;
        }

        const metaText = prog ? (node.duration || '15 phút') : `${node.questionsCount || 15} câu · ${node.duration || '15 phút'}`;
        return `
            <div class="rm-lesson-row ${isCurrent ? 'is-current' : ''} ${isLocked ? 'is-locked' : ''}" data-node-id="${node.id}">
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
            if (track === 'cefr') {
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

        // If user has not explicitly picked a track yet, show clean 2-option chooser (1. TOEIC / 2. CEFR)
        if (!this.hasChosenTrack()) {
            const toeicDoneN = Object.values(this.calculateNodeStates().nodeStates || {}).filter(s => s && (s.status === 'completed' || s.status === 'exempted')).length;
            const cefrDoneN = (this.calculateCefrUnlockState().doneSteps || []).length;
            container.innerHTML = `
                <div class="rm-shell">
                    <div class="rm-card p-6 sm:p-8 space-y-6">
                        <div class="max-w-2xl space-y-1.5">
                            <span class="rm-pill rm-pill--cobalt">Lộ trình học tập cá nhân</span>
                            <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Chọn lộ trình bạn muốn theo học</h2>
                            <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Chọn 1 trong 2 hệ đào tạo độc lập dưới đây. Bạn có thể chuyển đổi qua lại bất cứ lúc nào.</p>
                        </div>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <button type="button" data-pick-track="toeic" onclick="PersonalizedRoadmapEngine.switchTrack('toeic')" class="group text-left p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 hover:border-blue-600 dark:hover:border-blue-500 hover:bg-white dark:hover:bg-slate-800 transition space-y-3 cursor-pointer">
                                <div class="flex items-center justify-between gap-2">
                                    <span class="px-2.5 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-xs font-bold">Lựa chọn 1 · TOEIC</span>
                                    <span class="text-xs font-semibold text-slate-400 tabular-nums">${toeicDoneN}/${toeicTotalLessons} bài</span>
                                </div>
                                <div>
                                    <h3 class="text-lg font-extrabold text-slate-900 dark:text-white group-hover:text-blue-600 transition">Lộ trình TOEIC Thực chiến (0 → 990)</h3>
                                    <p class="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">${toeicTotalStages} chặng từ gốc âm đến Band 990 · ${toeicTotalLessons} bài Part 1–7, 10 đề ETS 2026 Offline &amp; 30 Bẫy kinh điển.</p>
                                </div>
                                <div class="pt-1 text-xs font-bold text-blue-600 dark:text-blue-400 inline-flex items-center gap-1.5">
                                    <span>Vào lộ trình TOEIC</span>
                                    <i class="fa-solid fa-arrow-right text-[10px]"></i>
                                </div>
                            </button>

                            <button type="button" data-pick-track="cefr" onclick="PersonalizedRoadmapEngine.switchTrack('cefr')" class="group text-left p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 hover:border-emerald-600 dark:hover:border-emerald-500 hover:bg-white dark:hover:bg-slate-800 transition space-y-3 cursor-pointer">
                                <div class="flex items-center justify-between gap-2">
                                    <span class="px-2.5 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-bold">Lựa chọn 2 · CEFR</span>
                                    <span class="text-xs font-semibold text-slate-400 tabular-nums">${cefrDoneN}/${totalCefr} bước</span>
                                </div>
                                <div>
                                    <h3 class="text-lg font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-600 transition">Lộ trình Xây gốc CEFR (A1 → C2)</h3>
                                    <p class="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">6 chặng nền tảng 4 kỹ năng (${totalCefr} bài) · Nghe bản xứ, Ngữ pháp X-Ray, Tự chấm Nói &amp; Viết cục bộ 0% API.</p>
                                </div>
                                <div class="pt-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1.5">
                                    <span>Vào lộ trình CEFR</span>
                                    <i class="fa-solid fa-arrow-right text-[10px]"></i>
                                </div>
                            </button>
                        </div>
                    </div>
                </div>
            `;
            return;
        }

        const activeTrack = this.getActiveTrack();
        const trackSwitchHtml = `
            <div class="rm-card" style="padding:14px 18px">
                <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px">
                    <div class="rm-track-switch" role="tablist" aria-label="Chọn hệ lộ trình học">
                        <button type="button" onclick="PersonalizedRoadmapEngine.switchTrack('cefr')" class="rm-track-btn ${activeTrack === 'cefr' ? 'is-active' : ''}">
                            Luồng A: Xây Gốc CEFR (A1 → C2)
                        </button>
                        <button type="button" onclick="PersonalizedRoadmapEngine.switchTrack('toeic')" class="rm-track-btn ${activeTrack === 'toeic' ? 'is-active' : ''}">
                            Luồng B: Thực Chiến TOEIC (0 → 990)
                        </button>
                    </div>
                    <div class="flex items-center gap-3 flex-wrap">
                        <span class="rm-sec-meta">${activeTrack === 'cefr' ? '6 chặng A1–C2 · Đủ Từ vựng · Ngữ pháp X-Ray · Nghe & Đọc' : `${toeicTotalStages} chặng 0–990 · Nền Từ vựng/Ngữ pháp + ${toeicTotalLessons} bài Part 1–7`}</span>
                        <button type="button" onclick="PersonalizedRoadmapEngine.resetTrackChoice()" class="text-xs font-semibold text-slate-500 hover:text-blue-600 transition cursor-pointer">Đổi lựa chọn</button>
                    </div>
                </div>
            </div>
        `;

        if (activeTrack === 'cefr') {
            const { unlockedMaxStage: cefrUnlockedMax, doneSteps, passed: cefrPassed } = this.calculateCefrUnlockState();
            const cefrStepStates = this.getCefrStepStates();
            const totalCefr = this.cefrStages.reduce((s, st) => s + st.steps.length, 0);
            const doneCefrCount = this.cefrStages.reduce((s, st) => s + st.steps.filter(x => doneSteps.includes(x.id)).length, 0);
            const cefrPct = totalCefr > 0 ? Math.round((doneCefrCount / totalCefr) * 100) : 0;

            container.innerHTML = `
                <div class="rm-shell">
                    ${trackSwitchHtml}
                    <div class="rm-card artisan-voyage-banner" style="padding:16px 18px">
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
                                    Lộ trình <strong>6 Chương · ${totalCefr} bài</strong> tích lũy thật: Từ vựng Recall ≥ 80% · 35 Ngữ pháp ≥ 80% · 364 Audio + 600 Chép · Đọc hiểu &amp; Capstone 25–40 câu.
                                </p>
                                <div class="rm-actions-row">
                                    <button type="button" onclick="if(typeof openEllloModal==='function') openEllloModal('A1')" class="rm-btn rm-btn--primary">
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
                                    <span class="rm-kpi-val">A1–C2</span>
                                    <span class="rm-kpi-sub">6 chặng</span>
                                </div>
                                <div class="rm-kpi-col">
                                    <span class="rm-kpi-label">Nghe thật</span>
                                    <span class="rm-kpi-val">964+</span>
                                    <span class="rm-kpi-sub">364 + 600 bài</span>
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
                                                <span style="font-size:12px;color:var(--ink-secondary)">Chốt <strong>Chương ${st.level}</strong> để mở khóa <strong>${this.cefrStages[st.stageNum]?.level}</strong>: hoàn tất ≥ ${Math.ceil(st.steps.length * 0.65)}/${st.steps.length} bài${st.stageNum >= 4 ? ' + 0 nợ SRS' : ''} rồi thi Capstone (≥ ${this.getStageMinPassPct(st.stageNum)}%).</span>
                                                <button type="button" onclick="PersonalizedRoadmapEngine.startMiniCheck(${st.stageNum}, 'cefr')" class="rm-btn rm-btn--ghost" style="height:30px;padding:0 12px;font-size:12px">
                                                    Thi Capstone ${st.level} (${stDone}/${st.steps.length})
                                                </button>
                                            </div>
                                        ` : ''}
                                    </div>
                                </details>
                            `;
                        }).join('')}
                        </div>
                    </div>

                    ${this.renderAimGuardCardHtml()}
                </div>
            `;
            return;
        }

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
                <div class="rm-card artisan-voyage-banner">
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
                                    ? 'Làm bài chẩn đoán nội bộ 7 Part (28 câu · 25 phút) để ước tính mức điểm hiện tại và mở khóa chặng học sát thực lực.'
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
                                    <span>${done ? '✓' : active ? '●' : st.stageId <= unlockedMaxStage ? '○' : 'Chặng'} ${done || active || st.stageId <= unlockedMaxStage ? 'Chặng ' + st.stageId : st.stageId}</span>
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
                            const isStageUnlocked = stage.stageId <= unlockedMaxStage;
                            const isStageActive = stage.stageId === currentStageId;
                            const minReqNodes = stageTotal <= 7 ? 4 : Math.ceil(stageTotal * 0.55);

                            const statusPill = isStageCompleted
                                ? '<span class="rm-pill rm-pill--emerald">✓ Đã vượt qua</span>'
                                : isStageUnlocked
                                    ? '<span class="rm-pill rm-pill--cobalt">' + (isStageActive ? 'Đang học' : 'Đã mở') + ' · ' + stageDoneNodes + '/' + stageTotal + ' bài</span>'
                                    : '<span class="rm-pill"><i class="fa-solid fa-lock" style="font-size:10px"></i> Khóa</span>';

                            const fd = this.toeicStageFoundations[stage.stageId];
                            let dictDoneTotal = 0;
                            if (fd && isStageUnlocked && !Array.isArray(stage.modules)) {
                                try {
                                    const dk = JSON.parse(localStorage.getItem('dailydictation_completed_keys') || '[]');
                                    if (Array.isArray(dk)) dictDoneTotal = dk.length;
                                } catch (e) {}
                            }
                            const foundationHtml = (fd && isStageUnlocked && !Array.isArray(stage.modules)) ? `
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

                            if (!isStageUnlocked) {
                                return `
                                    <div class="rm-stage rm-stage--t${stage.stageId} is-locked" id="roadmap-stage-${stage.stageId}" style="opacity:0.72">
                                        <div class="rm-stage-summary" style="cursor:default">
                                            <div class="rm-stage-left">
                                                <div class="rm-stage-num"><i class="fa-solid fa-lock" style="font-size:11px"></i></div>
                                                <div class="rm-stage-info">
                                                    <div class="rm-stage-title-row">
                                                        <h4 class="rm-stage-title">Chặng ${stage.stageId} · ${stage.bandMin}–${stage.bandMax} điểm</h4>
                                                        <span class="rm-sec-meta">${stageTotal} bài</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="rm-stage-right">${statusPill}</div>
                                        </div>
                                    </div>
                                `;
                            }

                            let bodyHtml = '';
                            if (Array.isArray(stage.modules) && stage.modules.length) {
                                const firstUnfinishedMod = [1, 2, 3, 4].find(m => stage.nodes.some(n => (n.moduleNum || 1) === m && !['completed', 'exempted'].includes(nodeStates[n.id]?.status))) || 1;
                                bodyHtml = [1, 2, 3, 4].map(modNum => {
                                    const modNodes = stage.nodes.filter(n => (n.moduleNum || 1) === modNum);
                                    if (!modNodes.length) return '';
                                    const modDone = modNodes.filter(n => ['completed', 'exempted'].includes(nodeStates[n.id]?.status)).length;
                                    const modTitle = stage.modules[modNum - 1] || `Học phần ${modNum}`;
                                    const modAllLocked = modNodes.every(n => (nodeStates[n.id]?.status || 'locked') === 'locked');
                                    if (modAllLocked) {
                                        return `
                                            <div id="toeic-mod-${stage.stageId}-${modNum}" class="rounded-xl border border-slate-200/70 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-900/30 px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                                                <span class="font-semibold"><i class="fa-solid fa-lock text-[10px] mr-1.5 opacity-70"></i>${modTitle}</span>
                                                <span class="text-[11px] font-medium shrink-0">Chưa mở · ${modNodes.length} bài</span>
                                            </div>
                                        `;
                                    }
                                    return `
                                        <details id="toeic-mod-${stage.stageId}-${modNum}" class="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-900/40" ${this._isDetailsOpen(`toeic-mod-${stage.stageId}-${modNum}`, modNum === firstUnfinishedMod) ? 'open' : ''}>
                                            <summary class="px-3.5 py-2.5 flex items-center justify-between gap-2 cursor-pointer select-none text-xs font-bold text-slate-800 dark:text-slate-200">
                                                <span>${modTitle}</span>
                                                <span class="px-2 py-0.5 rounded-md ${modDone === modNodes.length ? 'bg-emerald-100 text-emerald-800' : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/80'} text-[11px] font-semibold tabular-nums">${modDone}/${modNodes.length} bài</span>
                                            </summary>
                                            <div class="px-2.5 pb-2.5 space-y-1.5">
                                                ${modNodes.map(node => this._renderToeicNodeRow(node, stage, nodeStates[node.id], isStageUnlocked)).join('')}
                                            </div>
                                        </details>
                                    `;
                                }).join('');
                            } else {
                                bodyHtml = stage.nodes.map(node => this._renderToeicNodeRow(node, stage, nodeStates[node.id], isStageUnlocked)).join('');
                            }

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
                                        ${isStageUnlocked && !isStageCompleted && stage.stageId < maxStageId ? `
                                            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding:12px 14px;border-top:1px dashed var(--border-hairline);background:rgba(37,99,235,0.03)">
                                                <span style="font-size:12px;color:var(--ink-secondary)">Muốn mở khóa nhanh <strong>Chặng ${stage.stageId + 1}</strong>? Hoàn tất ${stageTotal}/${stageTotal} bài hoặc xong ≥ ${minReqNodes}/${stageTotal} bài (${stageDoneNodes}/${stageTotal}) rồi vượt Mini-Check 3 kỹ năng.</span>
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

                <div class="rm-footer-strip">
                    <div style="display:flex;align-items:center;gap:10px;min-width:0">
                        <span class="rm-pillar-icon" style="background:#18181B;color:#FBBF24;border-color:#27272A"><i class="fa-solid fa-trophy"></i></span>
                        <div style="min-width:0">
                            <div style="font-size:13px;font-weight:700;color:var(--ink-primary)">Đấu trường phản xạ từ vựng 1v1</div>
                            <div style="font-size:12px;color:var(--ink-secondary)">10 câu · 60 giây · Luyện tốc độ chọn từ Part 5–7 cùng đối thủ hoặc Bot AI</div>
                        </div>
                    </div>
                    <button type="button" onclick="switchTab('pvp-arena')" class="rm-btn rm-btn--ghost">
                        <span>Mở Đấu trường</span>
                        <i class="fa-solid fa-arrow-right" style="font-size:10px"></i>
                    </button>
                </div>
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
                    <div style="margin-top:8px">
                        <button type="button" onclick="window.ToeicListeningSRS && window.ToeicListeningSRS.openReviewModal()" class="rm-btn rm-btn--ghost" style="height:30px;padding:0 12px;font-size:12px">
                            ${activeWrongCount > 0 ? `Ôn ngay ${activeWrongCount} câu sai` : 'Kiểm tra sổ SRS'}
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
                    <div style="margin-top:8px">
                        <button type="button" onclick="switchTab('thi-thu')" class="rm-btn rm-btn--primary" style="height:30px;padding:0 12px;font-size:12px">
                            Vào Thi Thử Full Test ➔
                        </button>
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
        if (status !== 'current' && status !== 'unlocked') {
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
        const isGuestUser = !user.email || !user.id || user.id === 'acc-guest-tested';
        if (isGuestUser) {
            try {
                const savedGuest = JSON.parse(localStorage.getItem('cung_dang_completed_nodes_guest') || '[]');
                if (Array.isArray(savedGuest)) savedGuest.forEach(id => completed.add(id));
            } catch (e) {}
        }
        completed.add(nodeId);
        user.completedNodes = Array.from(completed).filter(id => /^s[1-6]_n[1-7]$/.test(id)).slice(0, 42);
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

        const user = this.getActiveUser() || { targetScore: '600', examDate: '' };
        const rawDate = String(user.examDate || '').trim();
        let isoDate = '';
        if (/^\d{4}-\d{2}-\d{2}$/.test(rawDate)) isoDate = rawDate;
        else {
            const m = rawDate.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
            if (m) isoDate = `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`;
        }
        const curScore = Number(user.targetScore || 600);
        const presets = [450, 600, 750, 900];

        const wrap = document.createElement('div');
        wrap.id = 'rmGoalModalBackdrop';
        wrap.className = 'rm-goal-backdrop';
        wrap.innerHTML = `
            <div class="rm-goal-modal" role="dialog" aria-modal="true" aria-labelledby="rmGoalTitle">
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
                    <h3 id="rmGoalTitle" style="font-size:16px;font-weight:800;margin:0">Đặt Mục Tiêu &amp; Ngày Thi</h3>
                    <button type="button" onclick="PersonalizedRoadmapEngine.closeGoalModal()" class="rm-btn rm-btn--ghost" style="height:30px;width:30px;padding:0;justify-content:center">✕</button>
                </div>
                <div style="display:flex;flex-direction:column;gap:14px">
                    <div>
                        <label style="display:block;font-size:12px;font-weight:700;margin-bottom:6px;color:var(--ink-secondary)">Mức điểm TOEIC mục tiêu (10–990)</label>
                        <div class="rm-goal-chips" style="margin-bottom:8px">
                            ${presets.map(p => `<button type="button" data-goal-preset="${p}" onclick="PersonalizedRoadmapEngine.pickGoalPreset(${p})" class="rm-goal-chip ${curScore === p ? 'is-active' : ''}">${p}+</button>`).join('')}
                        </div>
                        <input id="rmGoalScoreInput" type="number" min="10" max="990" step="5" value="${curScore}" oninput="PersonalizedRoadmapEngine.updateGoalPacingPreview()" style="width:100%;padding:9px 12px;border-radius:10px;border:1px solid var(--border-hairline);background:transparent;color:var(--ink-primary);font-size:14px;font-weight:700">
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
        const dateVal = (document.getElementById('rmGoalDateInput')?.value || '').trim();
        const { nodeStates } = this.calculateNodeStates();
        const remaining = Object.values(nodeStates).filter(s => s && s.status !== 'completed' && s.status !== 'exempted').length;
        if (!dateVal || !this.isValidExamDateValue(dateVal)) {
            preview.textContent = `Còn ${remaining}/42 bài trong lộ trình TOEIC. Chọn ngày thi để tính nhịp học mỗi ngày.`;
            return;
        }
        const [y, m, d] = dateVal.split('-').map(Number);
        const now = new Date();
        const days = Math.max(1, Math.round((Date.UTC(y, m - 1, d) - Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / 86400000));
        const perDay = Math.max(1, Math.ceil(remaining / days));
        preview.textContent = `Còn ${days} ngày đến kỳ thi · Còn ${remaining} bài → Gợi ý hoàn thành ~${perDay} bài/ngày.`;
    },

    async saveGoalModal() {
        const scoreStr = String(document.getElementById('rmGoalScoreInput')?.value || '').trim();
        const dateVal = String(document.getElementById('rmGoalDateInput')?.value || '').trim();
        if (!/^(?:[1-9]\d{1,2}|990)$/.test(scoreStr) || Number(scoreStr) < 10 || Number(scoreStr) > 990) {
            if (typeof showToast === 'function') showToast('Điểm mục tiêu phải là số nguyên từ 10 đến 990.');
            return false;
        }
        if (dateVal && !this.isValidExamDateValue(dateVal)) {
            if (typeof showToast === 'function') showToast('Ngày thi không hợp lệ.');
            return false;
        }
        if (window.currentUserAccount && window.currentUserAccount.id !== 'acc-guest-tested') {
            window.currentUserAccount.targetScore = scoreStr;
            window.currentUserAccount.examDate = dateVal;
            if (window.syncCurrentAccountState) window.syncCurrentAccountState();
            try {
                await fetch('/api/user/profile', {
                    method: 'POST', credentials: 'include',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ targetScore: scoreStr, examDate: dateVal })
                });
            } catch (e) {}
        } else {
            try {
                localStorage.setItem('cung_dang_guest_goal_v1', JSON.stringify({ targetScore: scoreStr, examDate: dateVal }));
            } catch (e) {}
        }
        this.closeGoalModal();
        this.renderRoadmapView();
        if (typeof showToast === 'function') showToast(`🎯 Đã lưu mục tiêu ${scoreStr}+ TOEIC!`);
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
                const map = JSON.parse(localStorage.getItem('toeic_traps_mastered_v1') || '{}') || {};
                const prev = Number(map[this.currentTrapId]?.bestPct || 0);
                map[this.currentTrapId] = {
                    bestPct: Math.max(prev, pct),
                    answered: answeredKeys.length,
                    updatedAt: Date.now()
                };
                localStorage.setItem('toeic_traps_mastered_v1', JSON.stringify(map));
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
