/**
 * CHƯƠNG 7 & CHƯƠNG 9 + PHỤ LỤC: CÂU BỊ ĐỘNG TOÀN DIỆN (10 THÌ + 8 DẠNG ĐẶC BIỆT), THỂ SAI KHIẾN (CAUSATIVE),
 * CÁCH THÀNH LẬP TỪ & WORD FORMS (TIỀN TỐ / HẬU TỐ / VỊ TRÍ) + Ô MỚI: THÀNH NGỮ, VĂN PHONG, ANH–MỸ & ĐỘNG TỪ BẤT QUY TẮC
 * Biên soạn đầy đủ lý thuyết, bảng đối chiếu, danh sách ngoại lệ và bài tập 3 bậc theo chuẩn Mai Lan Hương (tr.333–384).
 */
(function () {
    'use strict';

    if (typeof window.registerGrammarChapter !== 'function') return;

    const IDIOMS_STYLES_IRREGULAR_TOPIC = {
        slug: 'idioms-styles-and-irregular-verbs',
        insertAfterSlug: 'linking-verbs',
        categorySlug: 'advanced-vstep-modifiers',
        title: 'Thành ngữ, Văn phong, Anh–Mỹ & Bảng Động từ bất quy tắc',
        targetTags: ['Chuẩn SGK · MLH', 'TOEIC · VSTEP'],
        level: '500-850',
        description: 'Tổng hợp toàn bộ Chương 9 Mục Thành ngữ (V + N + Prep), Văn phong biến đổi đồng nghĩa (Styles), Phụ lục Anh–Anh vs Anh–Mỹ và Bảng tra nhanh Động từ bất quy tắc theo 4 nhóm âm.',
        goldenRule: {
            title: 'Quy tắc vàng Thành ngữ, Chuyển đổi Văn phong & Động từ bất quy tắc:',
            formulas: [
                'Thành ngữ cố định: V + Cụm danh từ + Giới từ chuẩn ("take advantage OF", "make allowance FOR", "catch sight OF", "put a stop TO")',
                'Chuyển đổi Văn phong (Styles): Động từ + Trạng từ ↔ Danh từ + Tính từ + Giới từ tương ứng ("thought carefully about" = "gave careful thought to")',
                'Động từ bất quy tắc 4 nhóm âm: A–A–A (cut/put/cost/hurt), A–B–A (come/run/become), A–B–B (bring/teach/send/build), A–B–C (go/write/speak/choose)'
            ],
            note: 'Khi chuyển Động từ sang Danh từ trong Văn phong (Styles), PHẢI kiểm tra giới từ đi kèm vì thường thay đổi hoàn toàn ("intend TO do" ↔ "have intention OF doing"; "visit sb" ↔ "pay a visit TO sb")!'
        },
        quickTips: [
            'Nhớ cụm "gây nhiễu giới từ" hay thi nhất trong Chương 9: "give place/way TO", "set fire TO", "put an end/a stop TO", "make a contribution TO", nhưng "make a fuss OVER/ABOUT", "take note/notice/account/advantage OF", "take pity ON / feel pity FOR".',
            'Trong Tiếng Anh thương mại & bài viết lại câu: "decide to V" = "make a decision to V"; "try to V" = "make an effort/attempt to V"; "discuss sth" = "have a discussion about sth" (cấm viết *discuss about sth* ở dạng động từ!).',
            'Phân biệt cặp động từ bất quy tắc dễ sai: "lie – lay – lain" (nằm yên, nội ĐT) vs "lay – laid – laid" (đặt/để/đẻ trứng, ngoại ĐT) vs "lie – lied – lied" (nói dối); "hang – hung – hung" (treo tranh) vs "hang – hanged – hanged" (treo cổ).'
        ],
        mentalModel: {
            explanation: 'Phần cuối sách Mai Lan Hương chốt lại 3 năng lực giúp học sinh bứt tốc điểm 8+: thuộc cụm thành ngữ cố định, linh hoạt biến đổi văn phong viết lại câu, và không bao giờ nhầm V2/V3 của động từ bất quy tắc hay khác biệt Anh–Mỹ.',
            flowSteps: [
                { step: 1, label: 'Khóa trọn cụm Thành ngữ theo cặp Động từ + Giới từ', action: 'Nhìn động từ (take / make / pay / give / lose / keep / catch / put) → bật ngay danh từ và giới từ cố định theo sau.' },
                { step: 2, label: 'Đổi Văn phong đồng nghĩa không sót giới từ', action: 'Khi viết lại câu ĐT ↔ Danh từ / Tính từ ↔ Trạng từ, giữ nguyên thì câu gốc và đổi đúng giới từ theo danh từ mới.' },
                { step: 3, label: 'Đối chiếu 4 nhóm Động từ bất quy tắc & chuẩn Anh–Mỹ', action: 'Kiểm tra V2 (Quá khứ đơn) khác V3 (Hoàn thành/Bị động) ở nhóm A-B-C và phân biệt ngữ cảnh VSTEP/TOEIC.' }
            ]
        },
        quickFormulas: [
            { id: 'qf_isi_1', formula: 'Cấm viết: *discuss about* / *explain me* — Động từ đi thẳng hoặc qua TO; chỉ khi đổi sang DANH TỪ mới dùng: "have a discussion ABOUT" / "give an explanation FOR".' },
            { id: 'qf_isi_2', formula: 'Anh–Anh vs Anh–Mỹ (tr.382): BrE "in/to hospital", "at the weekend", "different from/to", "gotten (×)" ↔ AmE "in/to THE hospital", "on the weekend", "different from/than", "has gotten".' }
        ],
        usageComparison: {
            leftBox: {
                title: 'Cặp Thành ngữ Dễ Nhầm Nghĩa',
                items: [
                    'catch sight of (chợt nhìn thấy) ↔ lose sight of (mất hút)',
                    'keep track of (theo dõi sát) ↔ lose track of (mất dấu)',
                    'give place to (nhường chỗ cho) ↔ give way to (nhượng bộ/chịu thua)',
                    'make use of (tận dụng) ↔ make room for (dọn chỗ cho)'
                ],
                note: '"take care of" (chăm sóc), "take notice of / take account of" (lưu tâm, cân nhắc), "pay attention to" (chú ý tới), "make up one\'s mind" (quyết định).'
            },
            rightBox: {
                title: 'Cặp Văn phong Động từ ↔ Danh từ (tr.377–378)',
                items: [
                    'look at ↔ have a look at | talk to ↔ have a talk with',
                    'be interested in ↔ have interest in | know ↔ have knowledge of',
                    'be determined to ↔ have a determination to | desire ↔ have a desire to',
                    'argue with sb ↔ have an argument with sb | be used ↔ be in use'
                ],
                note: '"agree ↔ be in agreement", "disagree ↔ be in disagreement", "receive sth ↔ be in receipt of sth", "land ↔ make a landing", "succeed ↔ make a success".'
            }
        },
        traps: [
            {
                id: 1,
                title: 'Bẫy giữ giới từ sai khi đổi Động từ sang Danh từ (hoặc ngược lại) trong Văn phong',
                explanation: 'Nhiều học sinh thấy "She had an intention OF going" rồi viết nhầm thành *She intended OF going*, hoặc đổi "discuss the plan" thành *have a discussion the plan* (thiếu "about"). Phải thuộc cặp giới từ của từng cụm.',
                wrongExample: 'They discussed about the schedule before he had an intention to resign.',
                rightExample: 'They discussed the schedule (= had a discussion about it) before he had an intention of resigning (= intended to resign).'
            },
            {
                id: 2,
                title: 'Bẫy chia V2/V3 của động từ bất quy tắc nhóm đồng hình & cặp lie/lay, hang, burn/learn',
                explanation: 'Không được viết *The hen laid quietly* nếu nghĩa là "nằm yên" (nằm = lie–lay–lain; đặt/đẻ = lay–laid–laid), và cẩn thận các V3 nhóm A-B-C như chosen, spoken, written, broken, driven, flown, grown, known, thrown, withdrawn.',
                wrongExample: 'Yesterday afternoon, she laid down on the sofa and had already wrote two emails.',
                rightExample: 'Yesterday afternoon, she lay down on the sofa and had already written two emails.'
            }
        ],
        examples: [
            { id: 1, sentenceEn: 'We must take full account of weather risks and put an end to unnecessary delays.', sentenceVi: 'Hai thành ngữ cố định chuẩn Chương 9: "take account OF" và "put an end TO".' },
            { id: 2, sentenceEn: 'Have you received confirmation? (= Are you in receipt of confirmation?) — Let\'s make a fresh effort to finish on time.', sentenceVi: 'Chuyển đổi Văn phong trang trọng: "receive sth = be in receipt of sth"; "try to = make an effort to".' }
        ],
        pedagogy: {
            subtitle: 'Tổng hợp Chương 9 (Thành ngữ tr.371–372, Văn phong tr.377–379) & Phụ lục Anh–Mỹ / Bảng Động từ bất quy tắc (tr.382–383 MLH)',
            coreConcept: 'Ô kiến thức tổng kết này gom đủ 3 mảng hay rớt điểm ở trình độ B1–C1: (1) Thành ngữ cấu trúc Verb + Noun + Preposition, (2) 4 phép biến đổi Văn phong đồng nghĩa không đổi ngữ nghĩa gốc, và (3) Phụ lục ngữ pháp Anh–Mỹ + 4 nhóm âm Động từ bất quy tắc.',
            classifications: [
                {
                    title: '1. Nhóm Thành ngữ cố định hay thi (tr.371–372 MLH)',
                    detail: '• Nhóm CATCH / LOSE / KEEP: catch sight of (nhìn thấy), lose sight of (mất hút), keep pace with / keep up with (theo kịp), keep/lose track of (theo dõi/mất dấu), lose touch with (mất liên lạc).\n• Nhóm MAKE / PUT / SET / GIVE: make allowance for (chiếu cố), make fun of (chế nhạo), make a fuss over/about (làm ầm ĩ), make room for (dọn chỗ), make use of (tận dụng), make a contribution to (góp phần), make up one\'s mind / make a decision on (quyết định), put a stop to / put an end to (chấm dứt), set fire to (đốt cháy), give place to / give way to (nhường chỗ/nhượng bộ).\n• Nhóm TAKE / PAY / FEEL / HAVE: take account of / take notice of / take note of (lưu ý/cân nhắc), take care of (chăm sóc), take advantage of (tận dụng), take leave of (từ biệt), take interest in (quan tâm), pay attention to (chú ý tới), feel pity for / take pity on (thương xót), feel regret/sympathy for (hối tiếc/thông cảm), have faith in (tin tưởng), get victory over (chiến thắng), play an influence over (có ảnh hưởng).',
                    examples: [
                        { en: 'As soon as she caught sight of the approaching bus, she made up her mind to sprint across.', vi: '"caught sight of" (bắt gặp) và "made up her mind" (quyết định).' }
                    ]
                },
                {
                    title: '2. Văn phong (Styles — tr.377–378) & Phụ lục Anh–Anh vs Anh–Mỹ (tr.382–383)',
                    detail: '• 4 phép biến đổi Văn phong đồng nghĩa: (a) Tính từ ↔ Danh từ ("had a determination to V" = "was determined to V"), (b) Động từ ↔ Danh từ ("had an intention of V-ing" = "intended to V"; "explain sth" = "give an explanation for sth"), (c) Chủ động ↔ Bị động, (d) Tính từ + Danh từ ↔ Động từ + Trạng từ ("a careful driver" = "drives carefully"; "strongly desires" = "has a strong desire to").\n• Khác biệt Anh–Anh (BrE) vs Anh–Mỹ (AmE) cần biết: BrE dùng "at the weekend, in a street, different from/to, to/in hospital (không the), gotten (hiếm), suggest that he gets/should get" ↔ AmE dùng "on the weekend, on a street, different from/than, to/in THE hospital, has gotten, suggest that he GET (giả định V_bare)".',
                    examples: [
                        { en: 'They gave careful thought to the budget (= They thought carefully about the budget).', vi: 'Đổi Động từ sang Danh từ nhớ đổi cả giới từ "about" → "to".' }
                    ]
                }
            ],
            tables: [
                {
                    title: 'Bảng tra nhanh Động từ bất quy tắc thiết yếu theo 4 nhóm âm (A–A–A, A–B–A, A–B–B, A–B–C)',
                    headers: ['Nhóm biến đổi', 'Động từ mẫu (V1 – V2 – V3)', 'Lưu ý nghĩa & Cặp dễ nhầm'],
                    rows: [
                        ['A – A – A (3 cột giống nhau)', 'bet, broadcast, burst, cast, cost, cut, forecast, hit, hurt, let, put, quit, shut, split, spread, upset; read (/iː/ – /e/ – /e/)', 'KHÔNG thêm *-ed* cho *costed, broadcasted, putted*; phân biệt "read" chỉ đổi cách đọc!'],
                        ['A – B – A (V1 = V3)', 'become – became – become | come – came – come | run – ran – run | overcome – overcame – overcome', 'Lỗi phổ biến nhất: viết nhầm *has came* hoặc *had ran* (phải là "has come / had run").'],
                        ['A – B – B (V2 = V3)', 'bring–brought–brought | buy–bought | catch–caught | teach–taught | think–thought | fight–fought | build–built | lend–lent | send–sent | spend–spent | feel–felt | keep–kept | sleep–slept | leave–left | lose–lost | meet–met | hold–held | find–found | stand–stood | understand–understood | lay–laid–laid | pay–paid–paid | say–said–said', 'Phân biệt "find–found–found" (tìm thấy) vs "found–founded–founded" (thành lập có quy tắc!).'],
                        ['A – B – C (3 cột khác nhau)', 'begin–began–begun | drink–drank–drunk | ring–rang–rung | sing–sang–sung | sink–sank–sunk | swim–swam–swum | break–broke–broken | choose–chose–chosen | drive–drove–driven | eat–ate–eaten | fall–fell–fallen | fly–flew–flown | forget–forgot–forgotten | freeze–froze–frozen | give–gave–given | go–went–gone | grow–grew–grown | know–knew–known | lie–lay–lain | ride–rode–ridden | rise–rose–risen | see–saw–seen | shake–shook–shaken | speak–spoke–spoken | steal–stole–stolen | take–took–taken | throw–threw–thrown | wake–woke–woken | wear–wore–worn | write–wrote–written', 'Cặp kinh điển: "lie–lay–lain" (nằm) ≠ "lay–laid–laid" (đặt/đẻ); "rise–rose–risen" (tự tăng) ≠ "raise–raised–raised" (nâng lên); "fall–fell–fallen" (rơi) ≠ "fell–felled–felled" (đốn hạ).']
                    ]
                }
            ],
            vnNotes: [
                'Một lỗi cực hay gặp trong IELTS Writing & TOEIC: dùng nhầm "costed" cho giá cả (*The repair costed 5 million* → SAI; quá khứ và V3 của "cost" đều là "cost"!). Chỉ khi nghĩa là "ước tính chi phí dự án" hiếm gặp mới dùng "costed".',
                'Đừng nhầm thành ngữ "take part in" (tham gia) với "take place" (diễn ra), hay "make fun of" (chế giễu) với "make room for" (dọn chỗ cho).'
            ]
        },
        questions: [
            { tier: 1, q: 'Before expanding the factory, the board must take full account _______ local environmental standards.', options: ['A. to', 'B. for', 'C. of', 'D. over'], ans: 'C', explain: 'Thành ngữ cố định trong Chương 9 là "take account OF sth" (cân nhắc, lưu tâm đến điều gì).' },
            { tier: 1, q: 'The newly hired intern tries hard to keep pace _______ the experienced software engineers.', options: ['A. to', 'B. with', 'C. for', 'D. on'], ans: 'B', explain: 'Thành ngữ cố định "keep pace WITH / keep up WITH sb" (theo kịp, bắt kịp ai).' },
            { tier: 1, q: 'Strict safety inspections were introduced to put an end _______ preventable warehouse accidents.', options: ['A. of', 'B. at', 'C. for', 'D. to'], ans: 'D', explain: 'Cụm cố định "put an end TO / put a stop TO sth" (chấm dứt hoàn toàn việc gì).' },
            { tier: 1, q: 'Several valuable rare books have quietly _______ from the university archive since last spring.', options: ['A. stole', 'B. been stole', 'C. been stolen', 'D. stealing'], ans: 'C', explain: 'Thì Hiện tại hoàn thành bị động dùng phân từ 2 của "steal" (nhóm A–B–C: steal–stole–stolen) → "been stolen".' },
            { tier: 2, q: 'We shifted two heavy filing cabinets to make _______ for the new high-speed printer.', options: ['A. place', 'B. space', 'C. room', 'D. allowance'], ans: 'C', explain: 'Thành ngữ chuẩn sách tr.372 là "make room FOR sth/sb" (dọn chỗ, nhường không gian cho).' },
            { tier: 2, q: 'Which sentence is closest in meaning to "They gave careful thought to the regional expansion plan"?', options: ['A. They thought careful of the regional expansion plan.', 'B. They thought carefully about the regional expansion plan.', 'C. They made carefully thought on the plan.', 'D. They intended of thinking the expansion plan.'], ans: 'B', explain: 'Chuyển đổi Văn phong (Styles tr.377): "give careful thought to" ↔ "think carefully about" (đổi tính từ + danh từ → động từ + trạng từ + đúng giới từ "about").' },
            { tier: 2, q: 'Yesterday afternoon, our technician _______ his toolkit carefully on the workbench before inspecting the engine.', options: ['A. lay', 'B. lied', 'C. laid', 'D. lain'], ans: 'C', explain: 'Sau chỗ trống có tân ngữ "his toolkit" (đặt/để vật gì xuống), quá khứ đơn của ngoại động từ "lay" (lay–laid–laid) là "laid" (còn "lay" là quá khứ của nội động từ "lie = nằm").' },
            { tier: 2, q: 'Under American English formal grammar (Appendix tr.383), which verb form fits "The dean insisted that every applicant _______ the form online"?', options: ['A. submits', 'B. submitted', 'C. submit', 'D. to submit'], ans: 'C', explain: 'Tiếng Anh Mỹ ưu tiên dùng thức giả định nguyên mẫu không "to" hoặc "should" ("submit") sau "insist/demand/suggest that...".' },
            { tier: 3, q: 'After the merger was finalized, the newly appointed director _______ a fresh proposal, noting the firm had _______ into a stable leader.', options: ['A. brought / grew', 'B. had brought / became', 'C. put forward / grown', 'D. laid / ran'], ans: 'C', explain: '"had + V3" của động từ bất quy tắc "grow" (grow–grew–grown) là "grown"; "become" có V3 là "become" (không phải *became*) và "run" có V3 là "run".' },
            { tier: 3, q: 'Even after moving abroad, Linda kept correspondence _______ her college advisor for over a decade.', options: ['A. to', 'B. with', 'C. by', 'D. for'], ans: 'B', explain: 'Thành ngữ Chương 9 (tr.372): "keep correspondence WITH sb" (giữ liên lạc thư từ với ai).' }
        ]
    };

    const PASSIVE_VOICE_PEDAGOGY = {
        subtitle: 'Toàn bộ Chương 7 Mai Lan Hương (tr.333–341): Bảng đổi 10 thì + Dạng nguyên mẫu/phân từ + 8 Cấu trúc Bị động đặc biệt & Ngoại lệ',
        coreConcept: 'Câu bị động dùng khi nhấn mạnh đối tượng chịu tác động hoặc không rõ/không cần nêu người làm. Cấu trúc cốt lõi là BE (chia đúng thì) + V3/ed, kèm xử lý chuẩn 8 dạng đặc biệt thường ra trong đề thi.',
        classifications: [
            {
                title: '1. Quy tắc chuyển đổi, Bỏ tác nhân & Vị trí Trạng từ (tr.333–335)',
                detail: '• Bỏ "by + agent" khi chủ ngữ gốc không xác định: people, someone, somebody, they, we, you, he/she, one, nobody, no one. Nếu chủ ngữ gốc là "nobody / no one", PHẢI đổi động từ bị động sang PHỦ ĐỊNH ("Nobody saw him" → "He WASN\'T seen").\n• Phân biệt "BY" (tác nhân thực hiện) vs "WITH" (công cụ, dụng cụ, nguyên liệu: "shot with a rifle", "filled with smoke").\n• Đôi khi dùng "get + V3/ed" cho sự việc bất ngờ/rủi ro ("nobody got hurt", "the eggs got broken").\n• Vị trí trạng từ: (1) Trạng từ cách thức thường đứng GIỮA be và V3 ("has been carefully studied"); (2) Nơi chốn đứng TRƯỚC "by + agent" ("found in the forest by the police"); (3) Thời gian đứng SAU "by + agent" ("typed by the secretary this morning").',
                examples: [
                    { en: 'The room was quickly filled with thick smoke after the short circuit.', vi: 'Trạng từ cách thức "quickly" nằm giữa "was" và "filled"; nguyên liệu/chất liệu dùng giới từ "with".' }
                ]
            },
            {
                title: '2. Đầy đủ 8 Dạng Bị động Đặc biệt (tr.335–341 MLH)',
                detail: '① Động từ 2 tân ngữ (give, award, send, show, lend, offer, teach, tell): ưu tiên đưa IO (người) lên làm S ("Andrew was awarded a prize"), hoặc đưa DO (vật) + "to/for + IO". NGOẠI LỆ: "explain" và "suggest" CHỈ dùng Vật làm S (*The problem was explained to us*, CẤM *We were explained the problem*).\n② V + O + to V: Nhóm mong muốn (like, want, prefer, expect) → "O + to be V3" (cùng chủ ngữ: "He likes to be called \'Sir\'"); Nhóm mệnh lệnh/tri giác (ask, allow, advise, believe, consider) → "S + be asked/believed + to V"; nhóm advise/recommend/urge → có thể dùng "that... should be V3".\n③ Tri giác / Make / Help + O + V_bare: đổi sang bị động BẮT BUỘC khôi phục TO ("was seen TO go", "was made TO tell the truth"); riêng "let" ít chia bị động, thường thay bằng "be allowed TO V" ("We were allowed to go").\n④ V + O + V-ing (see, hear, keep, stop, find): giữ V-ing ("I was kept waiting") hoặc bị động V-ing cùng S ("He hates being laughed at", "remember being given").\n⑤ advise/suggest/decide + to V / V-ing + O → "that + S + should be V3" ("She suggested that the children should be taken...").\n⑥ O + Bổ ngữ (elect, paint, name, call, regard as): "Mr. Sanderson was elected president"; "Kathy is regarded as an expert".\n⑦ Bị động kép (Impersonal/Reporting passive với say, think, believe, report, know, allege, expect): Cách 1 "It is said that..."; Cách 2 "S + is said + TO V" (đồng thời/tương lai: "is expected to end") hoặc "TO HAVE V3/ed" (hành động xảy ra TRƯỚC: "are reported to have been injured").\n⑧ Mệnh lệnh & NEED + Nội động từ cấm bị động: "Let + O + be V3" / "Don\'t let + O + be V3"; "need + V-ing = need + to be V3"; KHÔNG chia bị động nội động từ/trạng thái: die, arrive, happen, belong, fit, suit, have, lack, resemble, hold, contain, mean.',
                examples: [
                    { en: 'Two commuters are reported to have been injured before the rescue team arrived.', vi: 'Bị động kép lệch thì (chuyện đã xảy ra trước lúc báo cáo): "are reported to have been injured".' },
                    { en: 'A meeting place was clearly suggested to us, and every child was seen to cross safely.', vi: '"suggest" chỉ chia bị động theo vật ("A meeting place"), "was seen TO cross" khôi phục "to".' }
                ]
            }
        ],
        tables: [
            {
                title: 'Bảng chuyển đổi 10 Thì + Modal & Động từ nguyên mẫu / Phân từ sang Bị động (tr.334 MLH)',
                headers: ['Dạng Chủ động', 'Công thức Bị động (Be + V3/ed)', 'Ví dụ chuẩn'],
                rows: [
                    ['Present / Past simple', 'am/is/are + V3  |  was/were + V3', 'English is spoken here. / This room was cleaned.'],
                    ['Present / Past continuous', 'am/is/are being V3  |  was/were being V3', 'The house is being painted. / Cakes were being baked.'],
                    ['Present / Past perfect', 'have/has been V3  |  had been V3', 'Documents had been destroyed when we arrived.'],
                    ['Future simple / Be going to', 'will be V3  |  am/is/are going to be V3', 'You\'ll be told soon. / She is going to be bought a gift.'],
                    ['Future cont. / Future perfect', 'will be being V3  |  will have been V3', 'This report will have been finished by Tuesday.'],
                    ['Modal verbs (must, can, should...)', 'modal + be + V3  (Hoàn thành: modal + have been V3)', 'The cheque must be signed by the manager.'],
                    ['Present / Perfect infinitive', 'to be + V3  |  to have been + V3', 'I want it to be done soon. / hopes the job to have been finished.'],
                    ['Present / Perfect participle & Gerund', 'being + V3  |  having been + V3', 'I don\'t like being told what to do. / Having been warned...']
                ]
            }
        ],
        vnNotes: [
            'Nhắc lại bẫy số 1 người Việt hay làm sai: Thấy chủ ngữ là vật rồi lại chia câu bị động với "die, happen, occur, arrive, take place, consist of, belong to, resemble, fit, contain": "The accident WAS HAPPENED" là SAI NGHIÊM TRỌNG — nội động từ luôn chia chủ động ("The accident happened").',
            'Nhớ cặp đối xứng với MAKE & SEE: Chủ động không "to" ("made him tell"), nhưng Bị động BẮT BUỘC có "to" ("He was made TO tell")!'
        ]
    };

    const CAUSATIVE_PEDAGOGY = {
        subtitle: 'Toàn bộ Chương 7 Mục IV (tr.341 MLH): Thể Sai khiến Chủ động vs Bị động (Have / Get / Make / Let / Help) & Nghĩa rủi ro ngoài ý muốn',
        coreConcept: 'Thể sai khiến diễn tả việc chủ ngữ không tự làm mà nhờ, thuê, sai bảo hoặc để người khác thực hiện giúp. Luôn phân biệt 2 câu hỏi: (1) Tân ngữ đứng ngay sau Have/Get là NGƯỜI làm (Chủ động) hay VẬT chịu tác động (Bị động)? và (2) Dùng HAVE hay GET để chọn V_bare hay To-V!',
        classifications: [
            {
                title: '1. Sai khiến Chủ động (Nhắc rõ NGƯỜI thực hiện)',
                detail: '• S + HAVE + sb (người) + V_bare + sth ("The manager had his secretary prepare the report").\n• S + GET + sb (người) + TO + V_bare + sth ("I\'m going to get Harry to repair my car").\n• S + MAKE + sb + V_bare (ép buộc) ↔ Bị động đổi thành "be made TO V".\n• S + LET + sb + V_bare (cho phép) ↔ Bị động thường thay bằng "be allowed TO V".\n• S + HELP + sb + (to) V_bare.',
                examples: [
                    { en: 'We had an experienced architect redesign the lobby, and got our IT team to install the displays.', vi: '"have + người + V_bare (redesign)" vs "get + người + to V (to install)".' }
                ]
            },
            {
                title: '2. Sai khiến Bị động & Nghĩa rủi ro / tai nạn ngoài ý muốn (tr.341 MLH)',
                detail: '• S + HAVE / GET + sth (vật) + V3/ed (+ by sb): cả "have" và "get" đều dùng chung công thức V3/ed khi tân ngữ là VẬT ("You should have your car serviced"; "I\'ll have to get another key made").\n• Nghĩa rủi ro, mất mát không mong muốn xảy ra cho chủ ngữ (không phải thuê làm!): "We had all our money stolen while we were on holiday" [= All our money was stolen]; "George had his nose broken in a fight".',
                examples: [
                    { en: 'Unfortunately, two tourists had their passports stolen at the busy train terminal.', vi: 'Thể "have + vật + V3" mang nghĩa bị tác động ngoài ý muốn (bị mất cắp).' }
                ]
            }
        ],
        tables: [
            {
                title: 'Bảng đối chiếu 5 Động từ Cầu khiến (Active vs Passive)',
                headers: ['Động từ', 'Chủ động (+ Người làm)', 'Bị động (+ Vật chịu tác động / Bị động câu)'],
                rows: [
                    ['HAVE', 'S + have + sb + V_bare (+ sth)', 'S + have + sth + V3/ed (+ by sb)'],
                    ['GET', 'S + get + sb + TO + V_bare (+ sth)', 'S + get + sth + V3/ed (+ by sb)'],
                    ['MAKE', 'S + make + sb + V_bare / Adj', 'S + be made + TO + V_bare (bắt buộc có "to"!)'],
                    ['LET', 'S + let + sb + V_bare', 'S + be allowed + TO + V_bare (ít dùng *be let*)'],
                    ['HELP', 'S + help + sb + (to) V_bare', 'S + be helped + TO + V_bare']
                ]
            }
        ],
        vnNotes: [
            'Bẫy mất điểm kinh điển trong TOEIC Part 5: Thấy "have" là chọn ngay "V_bare" mà KHÔNG nhìn tân ngữ đứng giữa! Nếu đứng giữa là NGƯỜI ("have the technician CHECK"), chọn V_bare; nếu đứng giữa là VẬT ("have the printer CHECKED"), bắt buộc chọn V3/ed!'
        ]
    };

    const WORD_FORMATIONS_PEDAGOGY = {
        subtitle: 'Toàn bộ Chương 9 Mục I–IV (tr.361–371 MLH): Tiền tố phủ định & nghĩa, Hậu tố Danh–Tính–Động–Trạng từ, Tính từ ghép & Bảng vị trí Word Forms',
        coreConcept: 'Nhận diện Word Forms trong 3 giây gồm 2 bước: Bước 1 dựa vào vị trí từ xung quanh (mạo từ, giới từ, động từ nối, trợ động từ...) để chốt TỪ LOẠI (N / Adj / V / Adv); Bước 2 kiểm tra NGỮ NGHĨA khẳng định hay phủ định và chọn đúng tiền tố/hậu tố chuẩn chính tả.',
        classifications: [
            {
                title: '1. Hậu tố & Tiền tố Tạo Danh từ, Tính từ ghép & Động từ (tr.361–367 MLH)',
                detail: '• Tạo DANH TỪ: từ ĐT (-tion/-ation, -ment, -ence/-ance, -er/-or, -ar/-ant/-ee, -ing, -age); từ N (-ship, -ism); từ Adj (-ity, -ness); tiền tố vào N (super-, under-, sur-, sub-).\n• Tạo TÍNH TỪ: từ N (-ful, -less, -ly [friendly, hourly]); từ ĐT/N (-able/-ible [changeable, comprehensible]); tiền tố nghĩa (super-, under-, over-, sub-); **Tính từ ghép**: N + V3/ed ("man-made, hand-made, snow-covered") và "well/ill + V3/ed" ("well-prepared, ill-founded").\n• Tạo ĐỘNG TỪ: -ize/-ise (modernize); tiền tố **out-** biến nội ĐT thành ngoại ĐT mang nghĩa "hơn/vượt" (outgrow, outlive, outrun, outweigh, outnumber); **en- / -en** ("làm cho...": endanger, enrich, enforce, tighten, sharpen); **over- / under- / super-** (overpay, underestimate, superimpose).\n• Tạo TRẠNG TỪ: Adj + -ly (trừ các từ đặc biệt: good → well, fast → fast, ill → ill, late/lately, hard/hardly).',
                examples: [
                    { en: 'The newly launched electric vans easily outnumber and outperform older diesel models.', vi: 'Tiền tố "out-" (outnumber, outlive, outweigh) tạo ngoại động từ mang nghĩa vượt trội hơn.' },
                    { en: 'A well-prepared, hand-made model can illuminate complicated concepts better than dense text.', vi: 'Tính từ ghép chuẩn sách: "well-prepared" và "hand-made" (N + V3).' }
                ]
            },
            {
                title: '2. Bảng vị trí Word Forms nhanh (Hình thức của Từ — tr.368–371 MLH)',
                detail: '• DANH TỪ đứng: làm Chủ ngữ; sau Tính từ/Tính từ sở hữu (his/my); sau "enough" ("enough patience"); sau mạo từ/từ hạn định (a, the, this, each, no...); sau giới từ.\n• TÍNH TỪ đứng: trước Danh từ; sau Linking Verbs (be, seem, look, feel, sound, become); sau "too" & trước "enough" ("too busy", "rich enough").\n• TRẠNG TỪ đứng: bổ nghĩa V thường; đứng giữa Trợ ĐT & V chính ("has always worked"); trước Tính từ/Trạng từ khác ("extremely difficult"); trước "enough" sau V thường ("write clearly enough"); đầu câu trước dấu phẩy ("Suddenly,...").\n• ĐỘNG TỪ: đứng sau Chủ ngữ (coi chừng chủ ngữ dài có cụm V-ing hoặc MĐQH chen giữa: "The film which was shown last night ATTRACTED me").',
                examples: [
                    { en: 'He hasn\'t got enough patience to wait, though he usually explains plans clearly enough.', vi: '"enough + Danh từ (patience)" ↔ "Tính từ/Trạng từ (clearly) + enough".' }
                ]
            }
        ],
        tables: [
            {
                title: 'Bảng Hệ thống Tiền tố Phủ định & Tiền tố Nghĩa dễ nhầm (tr.364–367 MLH)',
                headers: ['Tiền tố', 'Quy tắc mặt chữ / Nghĩa', 'Ví dụ & Ngoại lệ hay bẫy'],
                rows: [
                    ['un-', 'Phủ định phổ biến nhất trước Adj / V', 'unhappy, unfortunate, unforgettable, uncertain'],
                    ['in-', 'Phủ định (không tuân m/p/l/r)', 'indirect, inconvenient, independent, informal, invisible'],
                    ['im-', 'CHỈ đứng trước từ bắt đầu bằng M hoặc P', 'immature, imperfect, impolite, impatient, impossible'],
                    ['ir-', 'CHỈ đứng trước từ bắt đầu bằng R', 'irregular, irreligious, irremovable, irrational, irrelevant'],
                    ['il-', 'CHỈ đứng trước từ bắt đầu bằng L', 'illegal, illogical, illiterate, illiberal'],
                    ['dis- / non- / mis-', 'dis- (đảo ngược/không), non- (phi), mis- (sai)', 'dishonest, discourteous, non-profit, misunderstand, misinform'],
                    ['over- / under- / out-', 'quá mức / thiếu hụt / vượt hơn', 'overcrowded, overpay, underdeveloped, underestimate, outweigh'],
                    ['en- ... / ... -en', 'Tạo ĐỘNG TỪ ("làm cho trở nên...")', 'enlarge, enrich, endanger, tighten, weaken, sharpen, brighten']
                ]
            }
        ],
        vnNotes: [
            'RẤT DỄ NHẦM: Nhiều từ tận cùng "-ly" KHÔNG PHẢI trạng từ mà là TÍNH TỪ gốc từ danh từ (tr.364): "friendly, manly, costly, lovely, daily, weekly, monthly, yearly, lonely" — muốn bổ nghĩa động từ cho các từ này phải dùng "in a friendly way", KHÔNG viết *greeted us friendlily*.',
            'Nhớ cặp hậu tố chỉ NGƯỜI đối lập: "-er / -or" (người CHỦ ĐỘNG thực hiện: employer = ông chủ, interviewer = người phỏng vấn, examiner = giám khảo) ↔ "-ee" (người TIẾP NHẬN: employee = nhân viên, interviewee = ứng viên, examinee = thí sinh).'
        ]
    };

    const STAGE11_FILL_BLANK = {
        'Câu bị động (Passive Voice)': [
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHUYỂN SANG BỊ ĐỘNG VỚI ĐỘNG TỪ TRI GIÁC / ÉP BUỘC (MAKE → BE MADE ...)',
                q: 'During the security drill, all visitors were made _______ (wait) outside the main lobby for ten minutes.',
                ans: 'to wait',
                acceptedAnswers: ['to wait'],
                explain: '"make + O + V_bare" ở chủ động, nhưng khi chuyển sang bị động BẮT BUỘC phải trả lại "to" → "were made to wait".'
            },
            {
                type: 'fill_blank',
                tier: 3,
                instruction: 'HOÀN THÀNH BỊ ĐỘNG KÉP LỆCH THÌ (HÀNH ĐỘNG XẢY RA TRƯỚC THÌ CHÍNH)',
                q: 'Two medieval coins are reported _______ (discover) beneath the courtyard floor fifty years ago.',
                ans: 'to have been discovered',
                acceptedAnswers: ['to have been discovered'],
                explain: 'Động từ chính "are reported" ở hiện tại, còn sự việc "discovered fifty years ago" xảy ra TRƯỚC trong quá khứ và ở thể bị động → "to have been discovered".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHỌN ĐÚNG GIỚI TỪ CHỈ DỤNG CỤ / CHẤT LIỆU TRONG BỊ ĐỘNG (BY VS WITH)',
                q: 'Immediately after the experiment malfunctioned, the laboratory was filled _______ dense grey smoke.',
                ans: 'with',
                acceptedAnswers: ['with'],
                explain: 'Chỉ dụng cụ, công cụ hoặc nguyên liệu/chất lấp đầy trong câu bị động phải dùng giới từ "with" ("filled with smoke"), không dùng "by".'
            },
            {
                type: 'fill_blank',
                tier: 3,
                instruction: 'CHIA BỊ ĐỘNG VỚI "NEED" (DẠNG V-ING HOẶC TO BE V3)',
                q: 'The backup power cables are badly frayed and urgently need _______ (replace) before winter.',
                ans: 'replacing',
                acceptedAnswers: ['replacing', 'to be replaced'],
                explain: 'Với chủ ngữ chỉ vật cần được bảo trì, "need + V-ing = need + to be + V3/ed" → "replacing" (hoặc "to be replaced").'
            }
        ],
        'Cấu trúc Cầu khiến (Have/Get something done)': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'CHIA DẠNG ĐỘNG TỪ SAU "HAVE + NGƯỜI + ..." (CHỦ ĐỘNG)',
                q: 'The logistics director had her assistant _______ (send) updated invoices to all regional branches.',
                ans: 'send',
                acceptedAnswers: ['send'],
                explain: 'Tân ngữ sau "had" là NGƯỜI ("her assistant") nên chia sai khiến chủ động: "have + sb + V_bare" → "send".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHIA DẠNG ĐỘNG TỪ SAU "GET + NGƯỜI + ..." (CHỦ ĐỘNG)',
                q: 'We will get a certified electrician _______ (inspect) the auditorium wiring before Friday\'s ceremony.',
                ans: 'to inspect',
                acceptedAnswers: ['to inspect'],
                explain: 'Khác với "have + sb + V_bare", cấu trúc với "get" chỉ người làm dùng TO-V: "get + sb + to V" → "to inspect".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHIA THỂ SAI KHIẾN BỊ ĐỘNG / RỦI RO VỚI "HAVE + VẬT + V3"',
                q: 'Because he forgot to lock his bicycle outside the café, he had it _______ (steal) within twenty minutes.',
                ans: 'stolen',
                acceptedAnswers: ['stolen'],
                explain: 'Tân ngữ đứng giữa là vật ("it" = bicycle) và mang nghĩa bị mất cắp → dùng V3 của "steal" là "stolen".'
            },
            {
                type: 'fill_blank',
                tier: 3,
                instruction: 'HOÀN THÀNH ĐỘNG TỪ CẦU KHIẾN BỊ ĐỘNG CHÍNH XÁC',
                q: 'Tomorrow morning, we are having the office air conditioners _______ (service) by an outside vendor.',
                ans: 'serviced',
                acceptedAnswers: ['serviced'],
                explain: '"have + vật (the office air conditioners) + V3/ed" → "serviced".'
            }
        ],
        'Cấu tạo từ & Hình thức của Từ (Word Forms)': [
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHỌN ĐÚNG TIỀN TỐ PHỦ ĐỊNH CHO TỪ BẮT ĐẦU BẰNG "L" (LOGICAL)',
                q: 'Without supporting evidence, that conclusion appears completely _______ (logical).',
                ans: 'illogical',
                acceptedAnswers: ['illogical'],
                explain: 'Tính từ bắt đầu bằng chữ "l" dùng tiền tố phủ định "il-" → "illogical".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHUYỂN ĐỔI ĐỘNG TỪ VỚI HẬU TỐ / TIỀN TỐ "EN-" (LARGE)',
                q: 'The city plans to _______ (large) the public library reading hall to accommodate twice as many seats.',
                ans: 'enlarge',
                acceptedAnswers: ['enlarge'],
                explain: 'Sau "plans to" cần một ĐỘNG TỪ mang nghĩa "làm rộng thêm, mở rộng" → thêm tiền tố "en-" vào tính từ "large" thành "enlarge".'
            },
            {
                type: 'fill_blank',
                tier: 3,
                instruction: 'ĐIỀN DANH TỪ CHỈ NGƯỜI TIẾP NHẬN (HẬU TỐ -EE VS -ER)',
                q: 'Every _______ (examine) must place their identification card on the top corner of the desk.',
                ans: 'examinee',
                acceptedAnswers: ['examinee'],
                explain: 'Thí sinh (người dự thi / chịu sự kiểm tra) dùng hậu tố "-ee" → "examinee" (khác "examiner" = giám khảo).'
            }
        ],
        'Thành ngữ, Văn phong, Anh–Mỹ & Bảng Động từ bất quy tắc': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'HOÀN THÀNH THÀNH NGỮ CỐ ĐỊNH CHƯƠNG 9 (CHÚ Ý TỚI ...)',
                q: 'New drivers must always pay close attention _______ road signs near construction zones.',
                ans: 'to',
                acceptedAnswers: ['to'],
                explain: 'Thành ngữ chuẩn sách tr.372: "pay attention TO sth" (chú ý tới điều gì).'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'HOÀN THÀNH THÀNH NGỮ "TẬN DỤNG" (TAKE ADVANTAGE ...)',
                q: 'Exchange students should take advantage _______ every opportunity to practice speaking outside class.',
                ans: 'of',
                acceptedAnswers: ['of'],
                explain: 'Thành ngữ cố định Chương 9 (tr.372): "take advantage OF sth" (tận dụng cơ hội).'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHIA ĐÚNG QUÁ KHỨ PHÂN TỪ (V3) CỦA ĐỘNG TỪ BẤT QUY TẮC "CHOOSE"',
                q: 'Three outstanding essays from our department have already been _______ (choose) for the national journal.',
                ans: 'chosen',
                acceptedAnswers: ['chosen'],
                explain: 'Nhóm bất quy tắc A–B–C: choose – chose – chosen. Ở thể bị động hoàn thành dùng V3 → "chosen".'
            },
            {
                type: 'fill_blank',
                tier: 3,
                instruction: 'ĐỔI CỤM VĂN PHONG ĐỘNG TỪ → DANH TỪ (GIVE AN EXPLANATION ...)',
                q: 'Direct: "He clearly explained the delay." → He gave a clear explanation _______ the delay.',
                ans: 'for',
                acceptedAnswers: ['for'],
                explain: 'Bảng Văn phong Chương 9 (tr.378): "to explain sth" đổi thành "to give an explanation FOR sth" → "for".'
            }
        ]
    };

    window.registerGrammarChapter({
        extraTopics: [IDIOMS_STYLES_IRREGULAR_TOPIC],
        pedagogyBySlug: {
            'idioms-styles-and-irregular-verbs': IDIOMS_STYLES_IRREGULAR_TOPIC.pedagogy,
            'passive-voice': PASSIVE_VOICE_PEDAGOGY,
            'causative-structures': CAUSATIVE_PEDAGOGY,
            'word-formations-and-forms': WORD_FORMATIONS_PEDAGOGY
        },
        fillBlankBank: STAGE11_FILL_BLANK
    });
})();
