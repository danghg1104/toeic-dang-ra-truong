/**
 * CHƯƠNG 4 & CHƯƠNG 8: CÁC LOẠI CÂU (CÂU HỎI ĐUÔI, CẢM THÁN, MỆNH LỆNH, TRẬT TỰ CÂU, CÂU CHẺ & ĐẢO NGỮ)
 * + HÒA HỢP CHỦ NGỮ–ĐỘNG TỪ (15 QUY TẮC) + SỰ DIỄN TẢ VỀ SỐ LƯỢNG (CHƯƠNG 8 TÁCH RIÊNG)
 * Biên soạn đầy đủ lý thuyết, bảng đối chiếu, danh sách ngoại lệ và bài tập 3 bậc theo chuẩn Mai Lan Hương (tr.280–304, 349–360).
 */
(function () {
    'use strict';

    if (typeof window.registerGrammarChapter !== 'function') return;

    const TAG_QUESTIONS_TOPIC = {
        slug: 'tag-questions',
        insertAfterSlug: 'inversion-and-parallelism',
        categorySlug: 'special-structures',
        title: 'Câu hỏi đuôi & Câu hỏi đặc biệt (Tag Questions & Exceptions)',
        targetTags: ['Chuẩn SGK · MLH', 'TOEIC · VSTEP'],
        level: '500-750',
        description: 'Làm chủ trọn vẹn Câu hỏi đuôi (Tag Questions) cùng bảng 14 trường hợp ngoại lệ hay bẫy nhất (I am, Let\'s vs Let me, everyone/nothing, seldom/hardly, I think, used to, must) + Câu hỏi phủ định & đáp lại.',
        goldenRule: {
            title: 'Quy tắc vàng Câu hỏi đuôi & Đổi dấu:',
            formulas: [
                'Mệnh đề chính KHẲNG ĐỊNH (+)  →  Đuôi PHỦ ĐỊNH rút gọn (-): auxiliary + n\'t + pronoun?',
                'Mệnh đề chính PHỦ ĐỊNH (-)    →  Đuôi KHẲNG ĐỊNH (+): auxiliary + pronoun?',
                'Chủ ngữ ở phần đuôi BẮT BUỘC là đại từ nhân xưng (I, you, he, she, it, we, they) hoặc "there" — KHÔNG lặp lại danh từ.'
            ],
            note: 'Chỉ cần trong mệnh đề chính có bất kỳ từ phủ định / bán phủ định nào (never, seldom, rarely, hardly, scarcely, barely, little, few, nothing, nobody, no one, none) thì đuôi PHẢI là KHẲNG ĐỊNH!'
        },
        quickTips: [
            '"I am late, aren\'t I?" (khẳng định dùng aren\'t I), nhưng "I am not late, am I?" (phủ định dùng am I).',
            'Phân biệt "Let\'s go, shall we?" (rủ cả nhóm cùng làm) vs "Let us / Let me go, will you?" (xin phép người khác cho làm) vs "Open the door, will you / won\'t you?" (mệnh lệnh/lời mời).',
            'Đại từ bất định chỉ NGƯỜI (everyone, someone, nobody, no one) → đuôi dùng "they"; chỉ VẬT (everything, nothing, something, anything) → đuôi dùng "it".'
        ],
        mentalModel: {
            explanation: 'Làm câu hỏi đuôi trong 3 giây theo đúng 3 bước lọc: Tìm cực tính (+/- thật của câu) → Xác định trợ động từ đúng thì/ngoại lệ → Quy đổi chủ ngữ thành đại từ chuẩn.',
            flowSteps: [
                { step: 1, label: 'Soi cực tính thật của mệnh đề chính', action: 'Tìm "not" hoặc từ bán phủ định (never, hardly, seldom, little, few, nothing, nobody). Có 1 yếu tố phủ định → Đuôi (+).' },
                { step: 2, label: 'Bắt đúng trợ động từ / ngoại lệ', action: 'Kiểm tra "I am", "Let\'s", câu mệnh lệnh, "used to", "had better", "would rather", "must" (suy đoán vs bắt buộc) hay thì bình thường (do/does/did/be/modal).' },
                { step: 3, label: 'Chuyển chủ ngữ sang đại từ đuôi', action: 'Người bất định → they; vật bất định / this / that → it; these / those → they; there → giữ there; I think/believe + S2 + V2 → chia theo vế S2.' }
            ]
        },
        quickFormulas: [
            { id: 'qf_tq_1', formula: 'I think / believe / suppose + S2 + V2 → Tag theo S2 + V2; còn "I don\'t think he will come, will he?" (nốt phủ định nhảy sang vế 1).' },
            { id: 'qf_tq_2', formula: 'Trả lời Câu hỏi đuôi & Câu hỏi phủ định: YES = sự thật KHẲNG ĐỊNH; NO = sự thật PHỦ ĐỊNH (khác thói quen dịch "Vâng/Không" tiếng Việt!).' }
        ],
        usageComparison: {
            leftBox: {
                title: 'Cặp Ngoại lệ Dễ Nhầm Nhất',
                items: [
                    'I am right, aren\'t I? ↔ I\'m not late, am I?',
                    'Let\'s talk, shall we? ↔ Let me help, will you?',
                    'Everybody knew, didn\'t they? ↔ Nobody knew, did they?',
                    'Everything is OK, isn\'t it? ↔ Nothing was stolen, was it?'
                ],
                note: 'Chú ý động từ chia số ít với everyone/nobody ở vế trước ("Someone has left..."), nhưng qua phần đuôi đại từ là "they" nên trợ ĐT phải chuyển số nhiều ("...haven\'t they?").'
            },
            rightBox: {
                title: 'Ngữ điệu & Câu hỏi phủ định',
                items: [
                    'Xuống giọng ở đuôi ↘: người nói chắc chắn, chỉ cần xác nhận đồng ý.',
                    'Lên giọng ở đuôi ↗: câu hỏi thật sự, chưa chắc chắn thông tin.',
                    'Câu hỏi phủ định ("Didn\'t you hear the bell?"): ngạc nhiên hoặc mong câu trả lời đồng tình.',
                    'Reply questions ("We won. ~ Did you?"): hỏi đáp lại bày tỏ sự chú ý, không đòi thông tin mới.'
                ],
                note: 'Với câu hỏi phủ định "Haven\'t you finished yet?": nếu CHƯA làm xong trả lời "No (I haven\'t)"; nếu ĐÃ xong rồi trả lời "Yes (I have)".'
            }
        },
        traps: [
            {
                id: 1,
                title: 'Bẫy từ bán phủ định (seldom, rarely, hardly, little, few)',
                explanation: 'Trong câu không có "not" nhưng chứa "never, seldom, rarely, hardly, scarcely, barely, little, few" thì bản thân câu đã mang nghĩa PHỦ ĐỊNH, nên phần đuôi phải ở dạng KHẲNG ĐỊNH.',
                wrongExample: 'She rarely arrives late for team briefings, doesn\'t she?',
                rightExample: 'She rarely arrives late for team briefings, does she?'
            },
            {
                id: 2,
                title: 'Bẫy mệnh đề "I think / I don\'t think + S2 + V2" & danh từ bất định',
                explanation: 'Với "I think/believe/suppose/expect + (that) + S2 + V2", câu hỏi đuôi căn cứ vào mệnh đề phụ S2 + V2 (nhưng vẫn xét nghĩa phủ định ở "I don\'t think..."). Và "Someone / Nobody" kéo theo đại từ đuôi "they" + trợ ĐT số nhiều.',
                wrongExample: 'I don\'t believe he passed the driving test, do I? | Someone called me, didn\'t he?',
                rightExample: 'I don\'t believe he passed the driving test, did he? | Someone called me, didn\'t they?'
            }
        ],
        examples: [
            { id: 1, sentenceEn: 'I am responsible for welcoming the guests, aren\'t I? — Let\'s double-check the seating chart, shall we?', sentenceVi: '"I am → aren\'t I?" và "Let\'s → shall we?".' },
            { id: 2, sentenceEn: 'Nobody has touched those archived files since Monday, have they?', sentenceVi: '"Nobody" phủ định + người bất định → trợ ĐT số nhiều khẳng định "have they?".' }
        ],
        pedagogy: {
            subtitle: 'Toàn bộ Chương 4 Mục 2.2c–f Mai Lan Hương (tr.282–287): Câu hỏi đuôi, 14 ngoại lệ, Câu hỏi phủ định & Câu hỏi đáp lại',
            coreConcept: 'Câu hỏi đuôi (Question Tags / Tag Questions) kiểm tra sự chính xác hoặc mời người nghe đồng ý. Nguyên tắc cốt lõi là đảo cực tính (khẳng định ↔ phủ định), giữ nguyên trợ động từ cùng thì và thay chủ ngữ bằng đại từ nhân xưng chuẩn (hoặc "there").',
            classifications: [
                {
                    title: '1. Nguyên tắc cơ bản & Quy tắc trả lời YES / NO chuẩn',
                    detail: '• Câu chính có "be / have (hoàn thành) / modal verb" → lặp lại chính trợ ĐT đó ("You haven\'t seen Mary, have you?").\n• Câu chính dùng ĐT thường → mượn "do / does / did" ("You locked the door, didn\'t you?").\n• Trả lời câu hỏi đuôi: YES = vế khẳng định đúng; NO = vế phủ định đúng ("Andrew hasn\'t got many friends, has he?" → "No" = Đúng vậy, anh ta không có nhiều bạn; "Yes" = Không phải, anh ta có nhiều bạn).',
                    examples: [
                        { en: 'The children can swim across the pool, can\'t they?', vi: 'Có động từ khuyết thiếu "can" → đuôi phủ định "can\'t they?".' },
                        { en: 'Karen plays the piano very well, doesn\'t she?', vi: 'Động từ thường hiện tại đơn ngôi 3 số ít → mượn "doesn\'t she?".' }
                    ]
                },
                {
                    title: '2. Câu hỏi phủ định, Câu hỏi trần thuật & Câu hỏi đáp lại (MLH tr.282–287)',
                    detail: '• Câu hỏi phủ định ("Isn\'t she a doctor?", "Didn\'t you hear the bell?"): diễn tả sự ngạc nhiên hoặc mong đợi người nghe đồng ý. Trả lời "No" = đúng là chưa/không; "Yes" = có/rồi.\n• Câu hỏi trần thuật ("You\'re working late tonight?"): trật tự câu kể + lên giọng cuối câu khi ngạc nhiên hoặc xác nhận lại.\n• Câu hỏi đáp lại ("~ Did you? / Have you? / Who with?"): thể hiện sự quan tâm trong hội thoại.',
                    examples: [
                        { en: 'Haven\'t we met somewhere before? — Yes, at last year\'s conference.', vi: 'Câu hỏi phủ định mong người nghe xác nhận đồng ý.' }
                    ]
                }
            ],
            tables: [
                {
                    title: 'Bảng 14 trường hợp ngoại lệ BẮT BUỘC thuộc trong Câu hỏi đuôi',
                    headers: ['Mẫu câu chính', 'Phần đuôi chuẩn', 'Ví dụ & Lưu ý bẫy thi'],
                    rows: [
                        ['I am ... (khẳng định)', 'aren\'t I?', 'I am late, aren\'t I? (Nếu "I am not..." → "am I?")'],
                        ['Let\'s ... (cùng làm)', 'shall we?', 'Let\'s go for a walk, shall we?'],
                        ['Let us / Let me ... (xin phép)', 'will you?', 'Let us use the lab today, will you?'],
                        ['Câu mệnh lệnh (+ / -)', 'will you? / won\'t you?', 'Give me a hand, will you? / Don\'t make noise, will you? (Mời lịch sự: won\'t you / can you / would you?)'],
                        ['There is / was / will be ...', '... there?', 'There\'s something wrong, isn\'t there?'],
                        ['everyone / someone / nobody / no one', '... they?', 'Someone had recognized him, hadn\'t they? / No one would object, would they?'],
                        ['everything / nothing / something / all (vật)', '... it?', 'Everything can happen, can\'t it? / Nothing was said, was it?'],
                        ['This / That (chủ ngữ)', '... it?', 'That was a great performance, wasn\'t it? (These / Those → they)'],
                        ['Từ bán phủ định (never, seldom, rarely, hardly, scarcely, little, few)', 'Đuôi KHẲNG ĐỊNH', 'You never say what you\'re thinking, do you? (Chú ý: "a few / a little" lại mang nghĩa +, nên đuôi là -!)'],
                        ['I think / believe / suppose + S2 + V2', 'Chia theo S2 + V2', 'I think she knows the answer, doesn\'t she? / I don\'t think it will rain, will it?'],
                        ['Chủ ngữ ≠ ngôi 1: He thinks + S2 + V2', 'Chia theo mệnh đề chính', 'He thinks she knows the answer, doesn\'t he?'],
                        ['used to + V', 'didn\'t + S?', 'They used to live in Da Nang, didn\'t they?'],
                        ['had better / would rather', 'hadn\'t / wouldn\'t + S?', 'We\'d better leave early, hadn\'t we? / You\'d rather stay, wouldn\'t you?'],
                        ['must (suy đoán vs bắt buộc)', 'theo nghĩa thật của câu', 'Bắt buộc: We must wear helmets, mustn\'t we? | Suy đoán hiện tại: He must be tired, isn\'t he? | Cấm: mustn\'t → must we?']
                    ]
                }
            ],
            vnNotes: [
                'Cực kỳ cẩn thận với cặp "little / few" vs "a little / a few" trong câu hỏi đuôi: "He has few friends, DOES he?" (vì "few" là bán phủ định), nhưng "He has A FEW friends, DOESN\'T he?" (vì "a few" là khẳng định).',
                'Với "I wish + ...", đuôi dùng "may I?" hoặc theo thói quen hội thoại; nhưng phổ biến trong đề thi THPT/TOEIC là bảng 14 ngoại lệ phía trên — đặc biệt là "I am → aren\'t I", "Let\'s → shall we", "nobody → did they", "I don\'t think + S2 + V2".'
            ]
        },
        questions: [
            { tier: 1, q: 'I am responsible for preparing the handouts today, _______?', options: ['A. am not I', 'B. aren\'t I', 'C. am I', 'D. don\'t I'], ans: 'B', explain: 'Câu hỏi đuôi đặc biệt của "I am ..." (khẳng định) luôn là "aren\'t I?".' },
            { tier: 1, q: 'Let\'s take a short break before starting the next section, _______?', options: ['A. will we', 'B. shall we', 'C. do we', 'D. won\'t you'], ans: 'B', explain: 'Cấu trúc rủ cùng làm "Let\'s + V" luôn dùng câu hỏi đuôi "shall we?".' },
            { tier: 1, q: 'There wasn\'t enough time to finish the survey, _______?', options: ['A. was there', 'B. wasn\'t there', 'C. was it', 'D. did there'], ans: 'A', explain: '"There" giữ nguyên làm đại từ ở phần đuôi; vế trước phủ định "wasn\'t" → đuôi khẳng định "was there?".' },
            { tier: 1, q: 'Everything in the storage room was carefully labeled, _______?', options: ['A. weren\'t they', 'B. wasn\'t it', 'C. wasn\'t everything', 'D. didn\'t it'], ans: 'B', explain: '"Everything / Nothing / Something" khi làm chủ ngữ quy đổi về đại từ "it" ở phần đuôi → "wasn\'t it?".' },
            { tier: 2, q: 'Someone forgot to lock the laboratory door last night, _______?', options: ['A. didn\'t he', 'B. didn\'t she', 'C. didn\'t they', 'D. wasn\'t it'], ans: 'C', explain: 'Các đại từ bất định chỉ người ("someone, everyone, nobody...") bắt buộc quy đổi thành đại từ "they" ở câu hỏi đuôi.' },
            { tier: 2, q: 'She seldom checks her personal email during working hours, _______?', options: ['A. doesn\'t she', 'B. does she', 'C. isn\'t she', 'D. did she'], ans: 'B', explain: '"seldom" (hiếm khi) là trạng từ bán phủ định, nên câu chính mang nghĩa phủ định → phần đuôi khẳng định "does she?".' },
            { tier: 2, q: 'He used to play badminton with his colleagues after work, _______?', options: ['A. usedn\'t he', 'B. wouldn\'t he', 'C. didn\'t he', 'D. doesn\'t he'], ans: 'C', explain: 'Cấu trúc quá khứ "used to + V" mượn trợ động từ quá khứ đơn ở phần đuôi → "didn\'t he?".' },
            { tier: 2, q: 'I don\'t think your supervisor will reject the revised proposal, _______?', options: ['A. do I', 'B. won\'t he', 'C. will he', 'D. doesn\'t he'], ans: 'C', explain: 'Với "I don\'t think + S2 + V2", câu hỏi đuôi lấy theo vế S2 ("your supervisor will...") nhưng nhận yếu tố phủ định từ "don\'t" → đuôi khẳng định "will he?".' },
            { tier: 3, q: 'Everyone in the auditing department signed the updated confidentiality policy yesterday, _______?', options: ['A. didn\'t he', 'B. wasn\'t it', 'C. didn\'t they', 'D. did they'], ans: 'C', explain: '"Everyone" chỉ người nên đại từ đuôi là "they"; mệnh đề chính khẳng định quá khứ đơn ("signed") → đuôi phủ định "didn\'t they?".' },
            { tier: 3, q: 'Hardly anyone noticed the minor formatting typo in the printed brochure, _______?', options: ['A. didn\'t they', 'B. did they', 'C. did he', 'D. weren\'t they'], ans: 'B', explain: '"Hardly anyone" vừa mang nghĩa phủ định ("Hardly") vừa quy đổi đại từ chỉ người ("they") → đuôi khẳng định "did they?".' }
        ]
    };

    const SENTENCE_TYPES_TOPIC = {
        slug: 'sentence-types-exclamations',
        insertAfterSlug: 'tag-questions',
        categorySlug: 'special-structures',
        title: 'Các loại Câu, Cảm thán, Mệnh lệnh & Trật tự từ',
        targetTags: ['Chuẩn SGK · MLH', 'TOEIC · VSTEP'],
        level: '450-700',
        description: 'Phân loại 4 cấu trúc câu (Đơn, Hợp, Phức, Phức hợp), Câu hỏi Wh- chủ ngữ & gián tiếp, Câu mệnh lệnh phủ định/nhấn mạnh, 4 mẫu Câu cảm thán (How/What/So/Such) và Trật tự thành phần câu chuẩn.',
        goldenRule: {
            title: 'Quy tắc vàng Cấu trúc Câu, Cảm thán & Trật tự từ:',
            formulas: [
                'Câu cảm thán: What + (a/an) + adj + N (+ S + V)!   ↔   How + adj/adv + S + V!',
                'Câu hỏi Wh- làm Chủ ngữ: Who/What/Which + V (KHÔNG mượn do/does/did) | Hỏi gián tiếp: Do you know + Wh- + S + V?',
                'Trật tự trạng từ chuẩn cuối câu: Manner (cách thức) → Place (nơi chốn) → Time (thời gian) [ĐT di chuyển go/come: Place → Manner → Time].'
            ],
            note: 'Sau WHAT trước danh từ không đếm được (weather, news, rubbish, advice) hoặc danh từ số nhiều TUYỆT ĐỐI KHÔNG chèn mạo từ "a/an" (*What awful weather!* — CẤM *What an awful weather!*).'
        },
        quickTips: [
            'Mệnh lệnh phủ định có chủ ngữ chỉ rõ: "Don\'t anybody move!" hoặc "Don\'t you forget!" — ĐỨNG TRƯỚC là "Don\'t", CẤM đặt "anybody / you" lên trước *Anybody don\'t move*!',
            'Sau các cụm mở đầu lịch sự ("Do you know...", "Can you tell me...", "I wonder..."), mệnh đề Wh- giữ trật tự TRẦN THUẬT ("who that man is", CẤM *"who is that man").',
            'Nhấn mạnh động từ thường dùng "do / does / did + V_bare", và trạng từ ("certainly, really") đặt TRƯỚC trợ ĐT được nhấn mạnh ("You certainly did work hard!").'
        ],
        mentalModel: {
            explanation: 'Nắm trật tự chuẩn của câu tiếng Anh (S – V – IO – DO – Manner – Place – Time) sẽ giúp bạn xử lý tức thì cả câu cảm thán, câu hỏi gián tiếp lẫn bài sửa lỗi sai trong đề.',
            flowSteps: [
                { step: 1, label: 'Kiểm tra loại câu & số lượng động từ chia thì', action: '1 V chia = Simple; ≥ 2 mệnh đề độc lập nối FANBOYS/; = Compound; 1 chính + ≥ 1 phụ = Complex.' },
                { step: 2, label: 'Soi HOW vs WHAT trong câu cảm thán', action: 'Ngay sau ô trống là Adj/Adv đứng trơ → HOW; ngay sau ô trống là cụm Danh từ (có/không a/an) → WHAT / SUCH.' },
                { step: 3, label: 'Kiểm tra trật tự câu hỏi & tân ngữ đôi', action: 'Wh- có từ dẫn "Do you know..." → S + V không đảo; 2 tân ngữ: V + IO + DO (to/for chỉ xuất hiện khi đảo DO lên trước).' }
            ]
        },
        quickFormulas: [
            { id: 'qf_st_1', formula: '2 Tân ngữ: S + V + IO (người) + DO (vật)  ↔  S + V + DO (vật) + to / for + IO (người)' },
            { id: 'qf_st_2', formula: 'Đặt câu hỏi Chủ ngữ vs Tân ngữ: "Who saw you?" (Ai nhìn thấy bạn?) ≠ "Who did you see?" (Bạn nhìn thấy ai?)' }
        ],
        usageComparison: {
            leftBox: {
                title: 'Câu cảm thán: WHAT vs HOW vs SO/SUCH',
                items: [
                    'What + a/an + adj + N_đếm_được_ít! ("What a lovely smile!")',
                    'What + adj + N_số_nhiều / UCN! ("What lovely flowers! / What rubbish!")',
                    'How + adj/adv + S + V! ("How fast he runs! / How well she sings!")',
                    'So + adj ("He is so fast!") vs Such + (a/an) + adj + N ("such good books!")'
                ],
                note: 'Cả câu hỏi phủ định cũng dùng làm cảm thán: "Isn\'t the weather nice!" (Thời tiết đẹp quá nhỉ!).'
            },
            rightBox: {
                title: 'Câu Mệnh lệnh & Phân biệt 4 loại câu',
                items: [
                    'Mệnh lệnh khẳng định nhấn mạnh: "Do sit down!" / "Do say you\'ll stay!"',
                    'Mệnh lệnh phủ định + chủ ngữ: "Don\'t you believe it!" / "Don\'t anybody speak!"',
                    'Simple: 1 động từ chia thì (dù có cụm giới từ hoặc đồng vị dài).',
                    'Compound rút gọn cùng S: "He is sitting and (he is) listening to me."'
                ],
                note: '"No + Noun" với động từ khẳng định ("No music is allowed", "There are no new houses") tương đương câu phủ định ("Music isn\'t allowed").'
            }
        },
        traps: [
            {
                id: 1,
                title: 'Bẫy dùng HOW cho cụm Danh từ & chèn "a/an" với Danh từ không đếm được sau WHAT',
                explanation: '"How" chỉ đi trực tiếp với Tính từ hoặc Trạng từ (+ S + V). Nếu ngay sau từ cảm thán là cụm danh từ ("terrible noise", "awful weather", "beautiful flowers") bắt buộc dùng "What", và chỉ dùng "a/an" khi là N đếm được số ít.',
                wrongExample: 'How a wonderful holiday we had! | What an awful weather!',
                rightExample: 'What a wonderful holiday we had! | What awful weather!'
            },
            {
                id: 2,
                title: 'Bẫy mượn "do/does/did" khi Wh- làm Chủ ngữ & đảo ngữ sai trong câu hỏi gián tiếp',
                explanation: 'Khi Who / What / Which đóng vai trò CHỦ NGỮ, viết thẳng động từ chia thì (Who telephoned...?). Ngược lại, sau "Could you tell me / Do you know", mệnh đề phụ bắt buộc giữ nguyên trật tự S + V.',
                wrongExample: 'Which bus does go to the airport? | Do you know where has Tom gone?',
                rightExample: 'Which bus goes to the airport? | Do you know where Tom has gone?'
            }
        ],
        examples: [
            { id: 1, sentenceEn: 'What useful advice she gave us, and how patiently she answered every single question!', sentenceVi: '"advice" là N không đếm được nên "What useful advice" (không "a/an"); "patiently" là adv nên dùng "How".' },
            { id: 2, sentenceEn: 'Do sit down and tell me who organized the charity concert at the city hall yesterday.', sentenceVi: '"Do + V_bare" nhấn mạnh mệnh lệnh; "who organized..." dùng Who làm chủ ngữ nên không mượn "did".' }
        ],
        pedagogy: {
            subtitle: 'Hệ thống trọn vẹn Chương 4 Mục I–III Mai Lan Hương (tr.280–293, 299–301): Phân loại câu, Wh-, Mệnh lệnh, Cảm thán & Trật tự từ',
            coreConcept: 'Hiểu đúng 4 loại câu theo cấu trúc (Đơn – Hợp – Phức – Phức hợp) và 4 loại theo công dụng (Trần thuật – Nghi vấn – Mệnh lệnh – Cảm thán) là nền tảng để tránh lỗi câu què (fragment), nối hai câu bằng dấu phẩy (comma splice) và sai trật tự từ trong mọi bài viết/bài thi.',
            classifications: [
                {
                    title: '1. Phân loại câu theo Cấu trúc (4 loại chuẩn SGK)',
                    detail: '• Câu đơn (Simple sentence): Chỉ có 1 động từ được chia thì (finite verb) ("The child cried").\n• Câu hợp (Compound sentence): ≥ 2 mệnh đề độc lập nối bằng liên từ đẳng lập (and, but, for, nor, or, so, yet) hoặc dấu chấm phẩy (;). Có thể rút gọn cùng S + trợ ĐT ("We ask him now or wait until tomorrow").\n• Câu phức (Complex sentence): 1 mệnh đề chính + ≥ 1 mệnh đề phụ ("The thief ran away when he saw a policeman").\n• Câu phức hợp (Composite sentence): ≥ 2 mệnh đề chính + ≥ 1 mệnh đề phụ ("As they trusted me, they gave it to me and asked me to preserve it").',
                    examples: [
                        { en: 'We moved to Florida in 1978; however, we stayed only five years and then returned to Ohio.', vi: 'Câu hợp nối bằng chấm phẩy và trạng từ liên kết "however".' }
                    ]
                },
                {
                    title: '2. Câu nghi vấn Wh- & Câu hỏi gián tiếp',
                    detail: '• Khi who / what / which làm TÂN NGỮ: Wh- + trợ ĐT + S + V ("Who did you speak to?").\n• Khi who / what / which làm CHỦ NGỮ: Wh- + V chia thì, KHÔNG dùng do/does/did ("What will happen next?", "Which bus goes to the center?").\n• Khi mở đầu bằng "Do you know / Could you tell me / Can you remember...": đổi về trật tự trần thuật S + V ("Can you tell me who that man is?").',
                    examples: [
                        { en: 'Could you tell me what time the last shuttle leaves the station?', vi: 'Trật tự trần thuật "the last shuttle leaves", KHÔNG đảo "does the last shuttle leave".' }
                    ]
                },
                {
                    title: '3. Câu mệnh lệnh (Imperative) & Câu cảm thán (Exclamatory)',
                    detail: '• Mệnh lệnh khẳng định dùng V_bare; nhấn mạnh thêm "Do" phía trước ("Do be quiet").\n• Mệnh lệnh phủ định: "Don\'t + V_bare", nếu thêm chủ ngữ thì "Don\'t" vẫn đứng trước ("Don\'t you believe it", "Don\'t anybody say a word").\n• Mẫu Let: "Let\'s not open the door" [= Don\'t let\'s open the door]; "Let me see / Let them go".\n• Cảm thán: "How + adj/adv (+ S + V)!"; "How + S + V!"; "What + (a/an) + adj + N (+ S + V)!"; "so + adj" vs "such + (a/an) + adj + N"; hoặc câu hỏi phủ định "Hasn\'t she grown!".',
                    examples: [
                        { en: 'What a terrible noise the construction machines are making!', vi: '"noise" đếm được số ít → "What a terrible noise...".' },
                        { en: 'She has such good books in her personal library!', vi: '"books" số nhiều → "such good books" (không dùng "so good books").' }
                    ]
                }
            ],
            tables: [
                {
                    title: '8 Mẫu câu cơ bản (Basic Sentence Patterns) & Trật tự từ trong câu (tr.291–293 MLH)',
                    headers: ['Mẫu câu', 'Thành phần', 'Ví dụ chuẩn sách'],
                    rows: [
                        ['1. S + V', 'Chủ ngữ + Nội động từ', 'The ducks are swimming. / She laughed.'],
                        ['2. S + V + A', 'ĐT + Trạng ngữ (Adjunct)', 'He came home. / She was lying on the sofa.'],
                        ['3. S + V + SC', 'ĐT nối + Bổ ngữ chủ ngữ', 'Her sister looks beautiful. / Alice is a dancer.'],
                        ['4. S + V + O', 'Ngoại động từ + Tân ngữ', 'Tom can speak English. / I want to go now.'],
                        ['5. S + V + IO + DO', 'ĐT 2 tân ngữ (Người + Vật)', 'She sent him a letter. (= sent a letter to him) / He bought his wife a new car. (= bought a car for his wife)'],
                        ['6. S + V + O + OC', 'ĐT + O + Bổ ngữ tân ngữ', 'They named their son Tony. / You make me nervous. / We found him sleeping.'],
                        ['7. S + V + Prep + O', 'Cụm ĐT giới từ + O', 'He fell into the stream. / I was longing for him to invite me.'],
                        ['8. S + V + O + A', 'Thứ tự trạng ngữ cuối câu', 'We took a taxi to Ben Thanh Market. (Trật tự chung: Cách thức → Nơi chốn → Thời gian)']
                    ]
                }
            ],
            vnNotes: [
                'Phân biệt thật kỹ động từ nhận "to" hay "for" khi đảo hai tân ngữ: nhóm truyền giao thông tin/đưa tận tay (give, send, lend, show, tell, offer, write, pass) dùng "TO sb"; nhóm làm giúp/mua tặng cho ai (buy, make, cook, bake, get, find, book) dùng "FOR sb".',
                'Khi viết câu có đồng thời nhiều trạng từ cuối câu, dùng quy tắc M–P–T (Manner → Place → Time): "She sang beautifully at the concert last night". Riêng với động từ chỉ hướng di chuyển (go, come, arrive, walk, travel), đặt Place (nơi đến) NGAY SAU động từ rồi mới tới Manner → Time: "He arrived at the station safely at noon".'
            ]
        },
        questions: [
            { tier: 1, q: '_______ awful weather we have been having all week!', options: ['A. How', 'B. What an', 'C. What', 'D. How an'], ans: 'C', explain: '"weather" là danh từ KHÔNG ĐẾM ĐƯỢC đi sau tính từ → dùng "What awful weather!", tuyệt đối không dùng "What an" hay "How".' },
            { tier: 1, q: '_______ fluently the tour guide explains the history of the ancient citadel!', options: ['A. What', 'B. What a', 'C. How', 'D. Such'], ans: 'C', explain: '"fluently" là TRẠNG TỪ bổ nghĩa cho "explains" → dùng cấu trúc cảm thán "How + adj/adv + S + V!".' },
            { tier: 1, q: 'Could you please tell me _______?', options: ['A. where is the nearest post office', 'B. where the nearest post office is', 'C. is where the nearest post office', 'D. where does the nearest post office'], ans: 'B', explain: 'Sau cụm hỏi gián tiếp "Could you tell me...", mệnh đề giữ nguyên trật tự trần thuật S + V → "where the nearest post office is".' },
            { tier: 1, q: '_______ organized the international student exchange seminar last month?', options: ['A. Who did', 'B. Who was', 'C. Who', 'D. Whom'], ans: 'C', explain: '"Who" đóng vai trò CHỦ NGỮ cho động từ quá khứ đơn "organized" nên KHÔNG mượn "did".' },
            { tier: 2, q: '_______ move until the photographer finishes taking the group picture!', options: ['A. Anybody don\'t', 'B. Don\'t anybody', 'C. Not anybody', 'D. Nobody don\'t'], ans: 'B', explain: 'Trong câu mệnh lệnh phủ định có kèm đại từ làm chủ ngữ nhấn mạnh, "Don\'t" luôn đứng đầu câu → "Don\'t anybody move!".' },
            { tier: 2, q: 'My father _______ a custom-made wooden bookshelf for my study corner last weekend.', options: ['A. built to me', 'B. built me', 'C. made to me', 'D. bought to me'], ans: 'B', explain: 'Cấu trúc 2 tân ngữ đặt trực tiếp sau động từ là "build + IO (me) + DO (a custom-made wooden bookshelf)", không chèn giới từ giữa V và người (*built to me*, *made to me*, *bought to me* đều sai; nhóm make/build/buy dùng "for sb" chỉ khi đảo DO lên trước).' },
            { tier: 2, q: 'He stayed at home _______ to recover before Monday\'s presentation.', options: ['A. quietly yesterday', 'B. all day quietly', 'C. quietly in his room all day', 'D. in his room all day quietly'], ans: 'C', explain: 'Thứ tự chuẩn các trạng từ cuối câu là Cách thức (quietly) → Nơi chốn (in his room) → Thời gian (all day).' },
            { tier: 2, q: 'A: "Did he attend Saturday\'s workshop?" — B: "Yes, he _______ attend, even though he had a busy schedule."', options: ['A. does', 'B. was', 'C. did', 'D. has'], ans: 'C', explain: 'Dùng trợ động từ "did + V_bare (attend)" ở câu quá khứ để nhấn mạnh việc đã xảy ra (đối lập với dự đoán).' },
            { tier: 3, q: 'She carefully placed the porcelain vase _______ before locking the gallery.', options: ['A. on the shelf gently yesterday', 'B. gently on the shelf before dusk', 'C. before dusk gently on the shelf', 'D. on the shelf before dusk gently'], ans: 'B', explain: 'Áp dụng quy tắc trật tự trạng từ cuối câu M–P–T (Cách thức "gently" → Nơi chốn "on the shelf" → Thời gian "before dusk").' },
            { tier: 3, q: 'Which of the following is a COMPOUND-COMPLEX (Composite) sentence?', options: ['A. Although it rained, we completed the outdoor survey.', 'B. The report was short, yet it covered every requirement.', 'C. Because the server crashed, the team delayed the release and notified every client.', 'D. After reviewing the slides, Lan practiced her opening remarks twice.'], ans: 'C', explain: 'Câu C gồm 1 mệnh đề phụ ("Because the server crashed") và 2 mệnh đề chính ("the team delayed..." và "[the team] notified...") → đúng chuẩn Câu phức hợp (Composite sentence).' }
        ]
    };

    const EXPRESSIONS_OF_QUANTITY_TOPIC = {
        slug: 'expressions-of-quantity',
        insertAfterSlug: 'articles-and-quantifiers',
        categorySlug: 'parts-of-speech',
        title: 'Sự diễn tả về Số lượng (Some/Any, Few/Little, All/Most/None, Each/Every)',
        targetTags: ['Chuẩn SGK · MLH', 'TOEIC · VSTEP'],
        level: '450-700',
        description: 'Tách riêng trọn vẹn Chương 8 Mai Lan Hương (tr.349–360): phân biệt some/any, nhóm số lượng lớn (many/much/a great deal of), cặp phủ định–khẳng định few/a few vs little/a little, cấu trúc có OF vs không OF (most vs most of) và each vs every.',
        goldenRule: {
            title: 'Quy tắc vàng Phân nhóm Danh từ & Có OF / Không OF:',
            formulas: [
                'Đếm được số nhiều (PCN): many, (a) few, a large/great number of   |   Không đếm được (UCN): much, (a) little, a great deal of, a large amount of',
                'Lượng từ + N chung (không mạo từ/sở hữu): All / Most / Some / No + N   (CẤM *Most of students*)',
                'Lượng từ + OF + Từ hạn định (the, these, my...) / Đại từ (them, us): All of / Most of / Some of / None of / Few of / Each of + Det + N'
            ],
            note: 'Lưu ý: Mệnh đề liên quan đến a/an/the và quy tắc phát âm mạo từ nằm ở ô "Mạo từ (A, An, The) & Lượng từ" ngay phía trước; ô này chuyên sâu toàn bộ hệ thống lượng từ Chương 8!'
        },
        quickTips: [
            '"few / little" (không "a") = ÍT ĐẾN MỨC KHÔNG ĐỦ (mang nghĩa phủ định); "a few / a little" = CÓ MỘT ÍT ĐỦ DÙNG (khẳng định); nhưng thêm "only a few / only a little" thì quay lại nghĩa ít ỏi.',
            'Sau "so, as, too" CHỈ được dùng "many / much" ("so much traffic", "too many mistakes"), TUYỆT ĐỐI CẤM dùng *so a lot of* hay *too plenty of*.',
            '"Each" dùng cho từ 2 đối tượng trở lên và đứng độc lập hoặc kèm "of" được ("each side of the road", "each of us"); "Every" phải ≥ 3 và KHÔNG viết *"every of" (phải là "every one of").'
        ],
        mentalModel: {
            explanation: 'Mọi bài tập điền lượng từ đều giải gọn bằng 2 bộ lọc tuần tự: Danh từ sau chỗ trống đếm được số nhiều hay không đếm được? Sau lượng từ có từ hạn định (the / my / this) hoặc đại từ không?',
            flowSteps: [
                { step: 1, label: 'Kiểm tra loại Danh từ & Cực tính câu', action: 'PCN → many/(a) few/a number of; UCN → much/(a) little/a deal of; Câu mời/yêu cầu dùng some, câu có never/hardly/without/mệnh đề If dùng any.' },
                { step: 2, label: 'Đo sắc thái Ít (tiêu cực) vs Một ít (tích cực)', action: 'Context có vấn đề/thiếu thốn ("so we couldn\'t buy it") → few / little; Context tích cực/đủ dùng ("we can still make tea") → a few / a little.' },
                { step: 3, label: 'Kiểm tra bẫy có OF hay không OF & Số ít/nhiều ĐT', action: 'Có "the / my / these / them" → dùng nhóm có "of" (CẤM *all students* thay cho *most of the students* nếu không có the); "each / every + N_ít" luôn chia V số ít.' }
            ]
        },
        quickFormulas: [
            { id: 'qf_eq_1', formula: 'Some (= lời mời / kỳ vọng Yes / khẳng định)  ↔  Any (= phủ định / nghi vấn / If / without / "bất cứ" + N_ít)' },
            { id: 'qf_eq_2', formula: 'No + Noun (là từ hạn định, luôn cần N đi kèm)  ↔  None (là đại từ đứng một mình hoặc "None of + the/my + N / them")' }
        ],
        usageComparison: {
            leftBox: {
                title: 'Cặp Dễ Nhầm: FEW / A FEW & LITTLE / A LITTLE',
                items: [
                    'few friends = not many friends (ít bạn, gần như cô đơn)',
                    'a few friends = some friends (một vài người bạn, đủ vui)',
                    'little time = not enough time (quá ít giờ, phải vội thôi)',
                    'a little time = some time (còn chút thời gian, vẫn kịp)'
                ],
                note: 'Cặp "only a little / only a few" luôn mang sắc thái thiếu thốn/ít ỏi: "We must hurry; we have only a little time."'
            },
            rightBox: {
                title: 'Cặp Dễ Nhầm: MOST vs MOST OF & EACH vs EVERY',
                items: [
                    'Most Swiss people = chung chung (KHÔNG viết *Most of Swiss people*)',
                    'Most of the boys / Most of us = nhóm xác định (BẮT BUỘC có "of")',
                    'Every guest = toàn thể ≥ 3 người (Every guest watched)',
                    'Each person / Each side = từng cá nhân riêng lẻ hoặc 2 bên đường'
                ],
                note: 'Riêng "All" và "Half" được quyền bỏ "of" trước từ hạn định ("All (of) my friends"), nhưng TUYỆT ĐỐI KHÔNG bỏ "of" trước đại từ ("all of them", CẤM *all them*).'
            }
        },
        traps: [
            {
                id: 1,
                title: 'Bẫy dùng "Most of + Danh từ trần" & nhầm "no" với "none"',
                explanation: 'Không được đặt "of" trực tiếp trước danh từ không có "the / these / my..." (trừ địa danh như "most of England"). Và không dùng "no" đứng trơ một mình không danh từ ("there was NONE left", CẤM *there was no left*).',
                wrongExample: 'Most of students enjoy interactive quizzes, and I wanted some cake, but there was no left.',
                rightExample: 'Most students (hoặc Most of the students) enjoy interactive quizzes, and there was none left.'
            },
            {
                id: 2,
                title: 'Bẫy dùng "a lot of" sau "so / as / too" & dùng "every" cho 2 vật',
                explanation: 'Sau "so / as / too" bắt buộc dùng "many / much" (so many cars, too much noise), cấm *so a lot of*. Và với đúng 2 vật/2 bên ("both sides / hands / ears"), phải dùng "each", không dùng "every".',
                wrongExample: 'There was so a lot of traffic that trees on every side of the street were dusty.',
                rightExample: 'There was so much traffic that trees on each side of the street were dusty.'
            }
        ],
        examples: [
            { id: 1, sentenceEn: 'Could I have some sugar in my tea? Actually, just a little is enough—I have very little sweet tooth left.', sentenceVi: 'Lời yêu cầu lịch sự dùng "some"; "just a little" (một ít đủ dùng) đối lập "very little" (hầu như không có).' },
            { id: 2, sentenceEn: 'Most of the applicants came well prepared, and each of them was given fifteen minutes to present.', sentenceVi: '"Most of the + N_nhiều" vì có "the"; "each of them" chia động từ số ít "was given".' }
        ],
        pedagogy: {
            subtitle: 'Toàn bộ Chương 8 Mai Lan Hương (tr.349–360): 5 mục chuyên sâu về Sự diễn tả Số lượng',
            coreConcept: 'Lượng từ (Quantifiers) xác định quy mô số lượng của danh từ mà không cần con số cụ thể. Việc chọn đúng lượng từ phụ thuộc vào 3 trục: (1) Đếm được vs Không đếm được, (2) Khẳng định vs Phủ định/Nghi vấn/Điều kiện, và (3) Danh từ chung chung (không OF) vs Danh từ xác định (có OF + determiner/pronoun).',
            classifications: [
                {
                    title: '1. Some & Any + Đại từ phiếm chỉ (tr.349–350)',
                    detail: '• SOME: dùng trong câu khẳng định (+ PCN / UCN), câu mời/yêu cầu ("Would you like some more coffee?"), và câu hỏi kỳ vọng trả lời Yes ("Have you brought some paper?").\n• ANY: dùng trong câu phủ định, nghi vấn, mệnh đề IF ("If there are any letters..."), sau các từ mang nghĩa phủ định ("never does any work", "without any difficulty"), và câu khẳng định với nghĩa "BẤT CỨ" + N số ít ("You can catch any bus").\n• Cả some và any (cùng someone/anyone/something/anything...) có thể đứng một mình không danh từ khi nghĩa đã rõ ("Tim wanted some milk, but couldn\'t find any").',
                    examples: [
                        { en: 'With a special tourist pass, you can travel on any train you like at any time.', vi: '"any + N số ít" trong câu khẳng định mang nghĩa "bất cứ cái nào cũng được".' }
                    ]
                },
                {
                    title: '2. Nhóm số lượng lớn & Quy tắc "so / as / too" (tr.350–352)',
                    detail: '• PCN: many, a large number of, a great number of.\n• UCN: much, a large amount of, a great deal of.\n• Cả hai loại: a lot of, lots of, plenty of.\n• Văn phong: Thông thường many/much ưu tiên phủ định/nghi vấn; a lot of / lots of ưu tiên khẳng định (nhưng trong văn trang trọng vẫn dùng Many/Much đầu câu: "Many students face financial problems").\n• BẮT BUỘC dùng many / much (CẤM a lot of / plenty of) ngay sau "so, as, too": "so much traffic", "too many mistakes", "as many friends as him".\n• "Many of / Much of + determiner/pronoun": "too many of my lessons", "much of a country".',
                    examples: [
                        { en: 'A great deal of research data was analyzed before publishing the report.', vi: '"data/information/homework/equipment" không đếm được → dùng "a great deal of" hoặc "a large amount of".' }
                    ]
                },
                {
                    title: '3. Few / A few vs Little / A little & Only (tr.352–353)',
                    detail: '• Few (+ PCN) & Little (+ UCN): mang nghĩa PHỦ ĐỊNH ("rất ít, gần như không đủ").\n• A few (+ PCN) & A little (+ UCN): mang nghĩa KHẲNG ĐỊNH ("một vài, một ít", gần nghĩa "some").\n• Lưu ý: "only a few / only a little" quay lại mang nghĩa hạn hẹp/phủ định ("We\'ve got only a little time").\n• Có thể kèm OF trước determiner/pronoun: "only a few of the children", "a little of your wine".',
                    examples: [
                        { en: 'He spoke little English, so it was difficult to communicate; his sister spoke a little English, so she helped translate.', vi: 'Đối lập rõ: "little" (quá ít → khó giao tiếp) vs "a little" (biết một chút → giúp dịch được).' }
                    ]
                },
                {
                    title: '4. All, most, some, no vs All of, most of, some of, none of & Every vs Each (tr.353–355)',
                    detail: '• Không có "of" đứng trực tiếp trước danh từ chung: All / Most / Some / No (+ adj) + PCN/UCN ("All children", "Most cheese").\n• Có "of" đứng trước determiner (a/an/the/my/this) hoặc đại từ (them/us/you): "Most of her friends", "None of them".\n• Ngoại lệ "all / half": bỏ được "of" trước từ hạn định ("All (of) my friends"), nhưng KHÔNG bỏ "of" trước đại từ ("all of them", "half of it").\n• "Most of" có thể đứng thẳng trước tên riêng/địa danh ("most of England"). Lược N sau all/most/some/none khi đã rõ ("there was none left").\n• Every vs Each + N số ít + V số ít: "Every" gộp nhóm tổng thể từ 3 trở lên ("Every street in town"); "Each" nhấn từng cá thể riêng lẻ từ 2 trở lên ("each side of the street", "Each of the houses has...").',
                    examples: [
                        { en: 'Have all of the plants died? — No, not all of them; half of this tray is still green.', vi: '"all of the plants", "all of them" (có đại từ nên bắt buộc giữ "of"), "half of this tray".' }
                    ]
                }
            ],
            tables: [
                {
                    title: 'Bảng tổng hợp 5 nhóm Lượng từ chuẩn Chương 8 Mai Lan Hương',
                    headers: ['Nhóm Lượng từ', 'Loại Danh từ đi kèm', 'Quy tắc / Bẫy hay sai nhất'],
                    rows: [
                        ['some / any (+ N hoặc đứng riêng)', 'PCN & UCN (any + N_ít = bất cứ)', 'Some dùng ở câu mời/kỳ vọng Yes; Any dùng trong If, never/hardly/without'],
                        ['many / a (large/great) number of', 'PCN (đếm được số nhiều)', 'Sau "a number of + N" chia V số nhiều; sau so/as/too bắt buộc dùng "many"'],
                        ['much / a large amount of / a great deal of', 'UCN (không đếm được)', 'Chia V số ít; "very much" đứng trước ĐT làm trạng từ ("I very much enjoy...")'],
                        ['a lot of / lots of / plenty of', 'Cả PCN & UCN', 'KHÔNG đặt sau so/as/too (*so a lot of*); chia V theo N đứng sau "of"'],
                        ['few / a few ↔ little / a little', 'PCN (few) ↔ UCN (little)', 'Không "a" = thiếu/tiêu cực; có "a" = đủ dùng/tích cực; "only a..." = ít ỏi'],
                        ['all / most / some / no ↔ ... of + Det/Pron', 'PCN & UCN (none thay cho no + N)', 'Cấm *Most of people*; "all/half" giữ OF trước đại từ; "none" đứng một mình'],
                        ['every ↔ each (+ N_ít + V_ít)', 'N đếm được số ít (Each of + Det/Pron)', 'Every ≥ 3 (không *every of*); Each ≥ 2 (mỗi cá thể: "each side of the street")']
                    ]
                }
            ],
            vnNotes: [
                'Rất nhiều học sinh viết sai "*Most of students*" hoặc "*Almost students*": hãy nhớ CHỈ CÓ 3 cách đúng là (1) "Most students", (2) "Most of the/my students", hoặc (3) "Almost all students". Không bao giờ ghép thẳng "almost + N" hay "most of + N trần"!',
                'Trong câu có "None of + the + N số nhiều", văn trang trọng chia V số ít, văn nói phổ biến chia V số nhiều; nhưng với "Each of / Every one of + N số nhiều", động từ chuẩn mực thi cử LUÔN chia SỐ ÍT ("Each of the houses HAS a backyard").'
            ]
        },
        questions: [
            { tier: 1, q: 'She went out into the heavy rain without _______ umbrella or spare cash.', options: ['A. some', 'B. any', 'C. no', 'D. few'], ans: 'B', explain: 'Sau giới từ phủ định "without" dùng "any" (hoặc sau without chỉ mang nghĩa không có tí nào: "without any cash / umbrella"; với danh từ số ít đếm được "umbrella" nghĩa "bất kỳ cái nào" cũng dùng "any").' },
            { tier: 1, q: 'Hurry up! We have _______ time left before the departure gate closes.', options: ['A. a little', 'B. little', 'C. a few', 'D. few'], ans: 'B', explain: '"Hurry up!" báo hiệu tình huống gấp gáp/thiếu thời gian, và "time" là danh từ không đếm được → "little time" (ít quá, không đủ).' },
            { tier: 1, q: '_______ classical music helps me relax after a long day at the office.', options: ['A. All', 'B. All of', 'C. Every', 'D. None of'], ans: 'A', explain: '"classical music" là danh từ không đếm được chung chung, không có từ hạn định (the/my) nên dùng trực tiếp "All" không có "of".' },
            { tier: 1, q: 'There are bright streetlamps standing on _______ side of the quiet avenue.', options: ['A. every', 'B. all', 'C. each', 'D. most'], ans: 'C', explain: 'Con đường chỉ có 2 bên ("both sides"), nên từ 2 đối tượng phải dùng "each" (+ N số ít "side"), không dùng "every".' },
            { tier: 2, q: 'There was _______ traffic on the highway this morning that several commuters arrived late.', options: ['A. so a lot of', 'B. so many', 'C. so much', 'D. such much'], ans: 'C', explain: 'Sau "so / as / too" KHÔNG được dùng *a lot of*; và "traffic" là danh từ không đếm được → dùng "so much traffic".' },
            { tier: 2, q: '_______ my classmates have already registered for the mock IELTS test this Saturday.', options: ['A. Almost', 'B. Most', 'C. Most of', 'D. Every of'], ans: 'C', explain: 'Phía sau có tính từ sở hữu "my" xác định cụ thể nhóm lớp ("my classmates"), nên dùng "Most of my classmates" (hoặc "Almost all of").' },
            { tier: 2, q: 'I wanted to offer the guests some sliced cake, but unfortunately there was _______ left.', options: ['A. no', 'B. none', 'C. any', 'D. nothing of'], ans: 'B', explain: 'Đứng độc lập không có danh từ theo sau để thay thế cho "no cake", bắt buộc dùng đại từ "none".' },
            { tier: 2, q: 'We still have _______ fresh apples in the basket—enough to bake a small pie for dinner.', options: ['A. few', 'B. a few', 'C. little', 'D. a little'], ans: 'B', explain: '"enough to bake..." là ngữ cảnh tích cực (vẫn đủ dùng), và "apples" là danh từ đếm được số nhiều → "a few".' },
            { tier: 3, q: 'The committee reviewed ten proposals last week, and _______ of them met every budget requirement.', options: ['A. no', 'B. none', 'C. any', 'D. every'], ans: 'B', explain: 'Đứng trước "of them" (đại từ) để mang nghĩa phủ định tuyệt đối ("không cái nào trong số chúng") chỉ dùng "none" ("none of them").' },
            { tier: 3, q: 'Only _______ of the archival manuscripts survived the flood in readable condition.', options: ['A. little', 'B. a little', 'C. a few', 'D. few of'], ans: 'C', explain: '"Only a few of + the + N số nhiều" là cụm chuẩn chỉ số lượng nhỏ hạn hẹp (CẤM *only few* hay *a few manuscripts* có "of" thiếu "a").' }
        ]
    };

    const SV_AGREEMENT_PEDAGOGY = {
        subtitle: 'Hệ thống trọn vẹn 15 Quy tắc Hòa hợp Chủ ngữ & Động từ (Bẫy chủ ngữ dài, Đại từ bất định, Cụm nối, Tập hợp & Ngoại lệ)',
        coreConcept: 'Động từ trong tiếng Anh luôn chia theo DANH TỪ LÕI của chủ ngữ (danh từ quyết định ý nghĩa số ít hay số nhiều), tuyệt đối không chia theo danh từ phụ nằm giữa hai dấu phẩy hay đứng sau giới từ.',
        classifications: [
            {
                title: '1. Nhóm Cụm nối: S1 + with/as well as + S2 vs Cặp Tương quan (or / nor)',
                detail: '• S1 + with / along with / together with / accompanied by / as well as / besides / including + S2 → ĐỘNG TỪ CHIA THEO S1 ĐỨNG ĐẦU ("The director, along with her assistants, IS attending...").\n• Either S1 or S2 / Neither S1 nor S2 / Not only S1 but also S2 / S1 or S2 → ĐỘNG TỪ CHIA THEO CHỦ NGỮ GẦN NHẤT (S2) ("Neither the manager nor the employees KNOW...").',
                examples: [
                    { en: 'The teacher, together with forty students, is visiting the science museum today.', vi: 'Chủ ngữ lõi là "The teacher" (S1, số ít) → "is visiting".' },
                    { en: 'Neither Lan nor her cousins have booked the train tickets yet.', vi: 'Chủ ngữ gần động từ nhất là "her cousins" (S2, số nhiều) → "have booked".' }
                ]
            },
            {
                title: '2. Đại từ bất định, Mệnh đề danh ngữ, V-ing & Cấu trúc The number / A number',
                detail: '• Everyone / Everybody / Everything / Someone / Somebody / Anyone / Nobody / Nothing / Each / Every → LUÔN CHIA SỐ ÍT.\n• Both / Few / Many / Several → LUÔN CHIA SỐ NHIỀU.\n• V-ing / To-V / Mệnh đề danh ngữ (That.../What...) làm chủ ngữ → CHIA SỐ ÍT ("What you suggested makes sense").\n• "The number of + N_nhiều" (con số...) → V SỐ ÍT; còn "A number of + N_nhiều" (= một vài/nhiều...) → V SỐ NHIỀU.',
                examples: [
                    { en: 'The number of remote applicants has risen sharply, while a number of seats remain vacant.', vi: '"The number of... HAS risen" vs "A number of seats REMAIN".' }
                ]
            },
            {
                title: '3. Phân số, Phần trăm, Đo lường, Danh từ Tập hợp & Các bẫy đặc biệt (Quy tắc 11–15)',
                detail: '• All / Most / Some / Half / Phân số / Phần trăm + of + N → chia theo N đứng SAU "of" ("Two-thirds of the budget WAS spent"; "Two-thirds of the workers WERE paid").\n• Khoảng cách, thời gian, tiền bạc, trọng lượng, tựa sách/phim → CHIA SỐ ÍT ("Five million dong IS enough"; "Three hours SEEMS long").\n• Tên môn học/bệnh/tin tức tận cùng -s (physics, mathematics, politics, measles, news) & Tên nước số nhiều (The United States, The Philippines) → CHIA SỐ ÍT.\n• Danh từ luôn chia SỐ NHIỀU (police, people, cattle, goods, scissors, trousers, glasses) và "The + Adj" chỉ nhóm người (the rich, the elderly, the injured) → CHIA SỐ NHIỀU (lưu ý: "a pair of scissors" chia theo "a pair" = số ít!).\n• "More than one + N_ít" & "Many a + N_ít" → CHIA SỐ ÍT ("Many a student has failed"); còn "More + N_nhiều + than one" → CHIA SỐ NHIỀU.',
                examples: [
                    { en: 'More than one candidate has asked for extra time, yet the police are checking every pass carefully.', vi: '"More than one + N_ít → has"; "the police" luôn chia số nhiều → "are".' }
                ]
            }
        ],
        tables: [
            {
                title: 'Bảng tra nhanh 15 Quy tắc Hòa hợp Chủ ngữ – Động từ (S–V Agreement)',
                headers: ['Nhóm Chủ ngữ', 'Động từ chia theo', 'Ví dụ & Bẫy mất điểm'],
                rows: [
                    ['1. S1 + with/along with/as well as + S2', 'S1 (đứng đầu)', 'John, as well as his brothers, IS coming.'],
                    ['2. Either A or B / Neither A nor B / Not only A but also B', 'B (gần động từ nhất)', 'Neither my sister nor my parents WERE there.'],
                    ['3. S1 + and + S2 (2 người/vật vs 1 người 2 chức vụ)', '2 → Nhiều | 1 → Ít', 'The singer and actor IS (1 người); The singer and THE actor ARE (2 người).'],
                    ['4. Every / Each / Everyone / Nobody / Something', 'LUÔN SỐ ÍT', 'Every boy and girl WAS given a badge. / Nobody KNOWS.'],
                    ['5. Both / Few / Many / Several (+ of + N)', 'LUÔN SỐ NHIỀU', 'Several of the reports NEED urgent revision.'],
                    ['6. V-ing / To-V / Mệnh đề danh ngữ (What/That...)', 'LUÔN SỐ ÍT', 'Reading technical manuals IMPROVES accuracy.'],
                    ['7. The number of + N_nhiều ↔ A number of + N_nhiều', 'The → Ít | A → Nhiều', 'The number of errors WAS low; a number of bugs WERE fixed.'],
                    ['8. Phân số / % / All / Most / None / No + (of) + N', 'N đứng sau OF', '40% of the water IS polluted; 40% of the trees ARE oak.'],
                    ['9. Tiền, thời gian, khoảng cách, tựa sách, quốc gia có -s', 'LUÔN SỐ ÍT', 'Ten kilometers IS far. / The Philippines CONSISTS of islands.'],
                    ['10. Môn học -ics (physics, economics), bệnh (measles), news', 'LUÔN SỐ ÍT', 'Statistics IS compulsory. / The news WAS encouraging.'],
                    ['11. Danh từ tập hợp (family, team, committee, staff)', '1 khối → Ít | Từng thành viên → Nhiều', 'The committee HAS reached a decision. / The team ARE arguing among themselves.'],
                    ['12. Luôn số nhiều: police, cattle, people, goods, scissors, glasses', 'LUÔN SỐ NHIỀU', 'These scissors ARE dull. (NHƯNG: A pair of scissors IS on the desk!)'],
                    ['13. The + Adj chỉ tập hợp người (the poor, the disabled)', 'LUÔN SỐ NHIỀU', 'The injured WERE rushed to the hospital.'],
                    ['14. More than one + N_ít / Many a + N_ít', 'LUÔN SỐ ÍT', 'Many a tourist HAS visited Ha Long Bay twice.'],
                    ['15. There / Here + be + N1 (and N2)', 'Danh từ đầu tiên sau be', 'There IS a notebook and two pens on the table.']
                ]
            }
        ],
        vnNotes: [
            'Bẫy "a pair of + đồ đôi (scissors, jeans, trousers, glasses)": nếu không có "a pair of" thì chia SỐ NHIỀU ("My glasses ARE missing"); nếu có "a pair of" thì chủ ngữ lõi là "a pair" nên chia SỐ ÍT ("This pair of glasses IS expensive").',
            'Phân biệt cặp kinh điển: "The manager and secretary" (CHỈ CÓ 1 "The" → 1 người kiêm 2 chức → ĐT số ít) khác hẳn "The manager and THE secretary" (2 "The" → 2 người riêng → ĐT số nhiều).'
        ]
    };

    const INVERSION_PARALLELISM_PEDAGOGY = {
        subtitle: 'Toàn bộ các mẫu Đảo ngữ nhấn mạnh (Only / So-Such / Giới từ nơi chốn / So-Neither) & Quy tắc Song hành TOEIC/VSTEP',
        coreConcept: 'Đảo ngữ đưa thành phần nhấn mạnh (cụm Only, So/Such, cụm trạng từ chỉ nơi chốn) lên đầu câu và đảo trợ động từ ra trước Chủ ngữ. Song hành đòi hỏi các từ/cụm nối bởi liên từ hoặc trong danh sách liệt kê phải đồng nhất tuyệt đối về từ loại và cấu trúc ngữ pháp.',
        classifications: [
            {
                title: '1. Các mẫu Đảo ngữ trọng tâm (trừ nhóm Phủ định thuần)',
                detail: '• Nhóm ONLY: Only after / Only when / Only if / Only by (+ V-ing/N) / Only with / Only in this way... → Đảo ngữ ở MỆNH ĐỀ CHÍNH PHÍA SAU ("Only by working together can we succeed").\n• Nhóm SO / SUCH: "So + adj/adv + be/trợ ĐT + S + that..." và "Such + be + N + that..." ("Such was his anger that he couldn\'t speak").\n• Đảo ngữ CỤM TRẠNG TỪ NƠI CHỐN: Khi cụm giới từ nơi chốn (On the hill, In front of the gate...) hoặc trạng từ "Here / There / Out / Away / Up / Down" lên đầu câu với nội động từ (stand, lie, sit, come, go), ĐẢO TRỰC TIẾP ĐỘNG TỪ CHÍNH trước Danh từ ("On the hilltop stood an ancient pagoda") — KHÔNG đảo nếu Chủ ngữ là ĐẠI TỪ ("Here it comes!", CẤM *Here comes it!*).\n• Đảo ngữ đồng tình: "So + trợ ĐT + S" (cũng vậy, câu +) và "Neither / Nor + trợ ĐT + S" (cũng không, câu -).',
                examples: [
                    { en: 'Only after the final bell rang did the students leave the examination room.', vi: '"Only after + S + V" không đảo ở vế Only, mà đảo "did the students leave" ở mệnh đề chính.' },
                    { en: 'Inside the glass cabinet lay three priceless bronze coins, and next to them sat a ceramic vase.', vi: 'Cụm giới từ nơi chốn lên đầu câu + chủ ngữ là danh từ → đảo thẳng động từ "lay / sat".' }
                ]
            },
            {
                title: '2. Cấu trúc Song hành (Parallelism) trong so sánh & liên kết',
                detail: '• Trước và sau liên từ đẳng lập (and, but, or, yet) & cặp tương quan (both...and, either...or, neither...nor, not only...but also) phải CÙNG dạng: N ↔ N, Adj ↔ Adj, V-ing ↔ V-ing, To-V ↔ (to) V.\n• Trong cấu trúc so sánh ("than, as...as, prefer...to"), so sánh đúng bản chất tương ứng: KHÔNG so sánh "Khí hậu Đà Lạt lạnh hơn Hà Nội" (*the climate of Da Lat is cooler than Hanoi* → SAI; phải là "...than THAT of Hanoi").',
                examples: [
                    { en: 'The newly hired coordinator must be punctual, organized, and willing to travel abroad.', vi: 'Cả 3 bổ ngữ sau "be" đều là tính từ/cụm tính từ (punctual, organized, willing).' }
                ]
            }
        ],
        tables: [
            {
                title: 'Bảng Tổng hợp toàn bộ Mẫu Đảo ngữ & Bẫy vị trí trợ động từ',
                headers: ['Mẫu mở đầu câu', 'Vị trí đảo ngữ', 'Ví dụ chuẩn'],
                rows: [
                    ['Only after / Only when / Only if + S + V', 'Đảo ở VẾ CHÍNH sau dấu phẩy (hoặc liền sau)', 'Only when she checked her bag did she notice her key was missing.'],
                    ['Only by / Only with / Only then / Only once', 'Đảo ngay sau cụm từ đó', 'Only once has our school won the national robotics trophy.'],
                    ['So + adj/adv + be/trợ ĐT + S + that...', 'Đảo ngay sau adj/adv', 'So quickly did the rumors spread that nobody could stop them.'],
                    ['Such + be + Noun + that... (hoặc Such a/an N...)', 'Đảo với động từ "be"', 'Such was the force of the wind that several trees were uprooted.'],
                    ['Cụm nơi chốn / Here / There + V + S (Danh từ)', 'Đảo trực tiếp ĐT chính (KHÔNG mượn do/did)', 'Under the old banyan tree sat an elderly storyteller.'],
                    ['So / Neither / Nor + trợ ĐT + S', 'Đảo trợ ĐT phù hợp thì vế trước', 'Lan doesn\'t like horror movies, and neither do I.']
                ]
            }
        ],
        vnNotes: [
            'Bẫy so sánh song hành phổ biến nhất trong TOEIC & IELTS Writing: quên dùng đại từ thay thế "that of" (số ít/không đếm được) hoặc "those of" (số nhiều) khi so sánh thuộc tính giữa 2 đối tượng ("The salaries in Tech are higher than THOSE in Retail").',
            'Trong đảo ngữ cụm nơi chốn: chỉ đảo khi chủ ngữ là DANH TỪ ("Down came the rain", "Here comes the bus"); nếu chủ ngữ là ĐẠI TỪ (he, she, it, they), TUYỆT ĐỐI giữ nguyên trật tự ("Here he comes!", "Away they flew!").'
        ]
    };

    const CLEFT_SENTENCES_PEDAGOGY = {
        subtitle: 'Toàn bộ Hình thức Nhấn mạnh & Câu chẻ Chương 4 MLH (tr.299–302): It is/was...that/who, Bị động chẻ, Pseudo-cleft & Nhấn mạnh 2 vế',
        coreConcept: 'Câu chẻ (Cleft Sentence) tách một câu đơn thành hai mệnh đề để tập trung ánh sáng nhấn mạnh vào đúng thành phần muốn làm rõ: Chủ ngữ, Tân ngữ, Trạng ngữ (thời gian/nơi chốn/cách thức) hoặc Tính từ/Động từ.',
        classifications: [
            {
                title: '1. Câu chẻ chuẩn với IT IS / IT WAS (tr.301 MLH)',
                detail: '• Công thức: It is / was + [Từ cần nhấn mạnh] + that / who (chỉ người) + [phần còn lại].\n• Chỉ NGƯỜI làm Chủ ngữ: dùng "who" hoặc "that" ("It was John who paid for the drinks"); làm Tân ngữ: ưu tiên "that" hoặc "who/whom" ("It\'s the manager that we want to see").\n• Chỉ VẬT / THỜI GIAN / NƠI CHỐN / CỤM GIỚI TỪ: BẮT BUỘC dùng "that", KHÔNG dùng *when/where/which* ("It was yesterday evening that the robbery happened" — CẤM *yesterday evening when*).\n• Nhấn mạnh đối lập 2 vế: "It was Hoa, not Lan that I saw"; "It was Peter who lent us the money, not Paul".\n• Câu chẻ BỊ ĐỘNG: "It was the new library that was inaugurated last Friday".',
                examples: [
                    { en: 'It was in Da Lat that my parents celebrated their twenty-fifth wedding anniversary.', vi: 'Nhấn mạnh cụm trạng ngữ nơi chốn "in Da Lat" → nối bằng "that", KHÔNG dùng "where".' },
                    { en: 'It is consistent daily reading, rather than cramming, that builds lasting vocabulary.', vi: 'Nhấn mạnh có đối lập ("rather than cramming") vẫn dùng "that" và ĐT "builds" chia số ít theo "daily reading".' }
                ]
            },
            {
                title: '2. Câu chẻ giả (Pseudo-cleft: What...) & Nhấn mạnh Tính từ / Động từ / Đại từ (tr.299–300 MLH)',
                detail: '• Nhấn mạnh ĐỘNG TỪ: "What + S + do/does/did + is/was + (to) V_bare" ("What he did was (to) scream"), hoặc thêm "do/does/did + V_bare" ("John did visit her yesterday").\n• Nhấn mạnh TÍNH TỪ: "It is/was + adj + to-infinitive" ("It was difficult to get a visa").\n• Nhấn mạnh DANH TỪ / NGƯỜI / NƠI / THỜI GIAN / LÝ DO: "What + S + V + is/was..." ("What I need is a good rest"); "The person who... is..."; "The day when / that..."; "The place where..."; "The reason why...".\n• Đại từ nhấn mạnh (Emphatic pronouns): myself, herself, himself, itself đứng ngay sau danh từ hoặc cuối câu ("I\'ll see the manager himself").',
                examples: [
                    { en: 'What kept me awake all night was my neighbor\'s loud stereo.', vi: 'Mẫu "What ... was ..." để nhấn mạnh chủ ngữ "stereo".' },
                    { en: 'The reason why Jack flew to London on Tuesday was to meet his advisor.', vi: 'Mẫu nhấn mạnh lý do: "The reason why ... was to V".' }
                ]
            }
        ],
        tables: [
            {
                title: 'Bảng đối chiếu 5 Cấu trúc Nhấn mạnh Chương 4 Mai Lan Hương (tr.299–301)',
                headers: ['Đối tượng cần nhấn mạnh', 'Công trúc chuẩn', 'Ví dụ chuẩn'],
                rows: [
                    ['Chủ ngữ / Tân ngữ (Người)', 'It is/was + Người + who/that + V...', 'It was my sister who/that baked this cake. (It\'s YOU that I love)'],
                    ['Vật / Thời gian / Nơi chốn', 'It is/was + Cụm từ + that + S + V', 'It was ON TUESDAY that they signed the contract. (KHÔNG when!)'],
                    ['Đối lập 2 đối tượng', 'It is/was + A, not B + that/who...', 'It is water, not milk that I need right now.'],
                    ['Hành động / Sự việc (What-cleft)', 'What + S + V/do + is/was + ...', 'What we really need is a quiet place to study.'],
                    ['Động từ / Tính từ / Đại từ', 'do/does/did + V | It is adj to V | -self', 'She DOES care about the project! / I repaired the bike MYSELF.']
                ]
            }
        ],
        vnNotes: [
            'Bẫy kinh điển số 1 trong đề thi THPT & TOEIC: khi nhấn mạnh cụm thời gian ("yesterday, in 2020") hoặc cụm nơi chốn ("in Hue, at the station") bằng "It is/was...", tuyệt đối KHÔNG chọn đáp án "when" hay "where" — luôn chọn "THAT".',
            'Trong câu chẻ nhấn mạnh Chủ ngữ, động từ ở mệnh đề sau "who/that" chia theo NGÔI & SỐ của chính Chủ ngữ đó: "It IS I who AM responsible"; "It WAS the students who ORGANIZED the event".'
        ]
    };

    const NEGATIVE_INVERSION_PEDAGOGY = {
        subtitle: 'Toàn bộ Trạng từ & Cụm từ Phủ định đứng đầu câu buộc phải Đảo trợ động từ (Never, Seldom, Hardly, No sooner, Not until, Under no circumstances)',
        coreConcept: 'Trong tiếng Anh trang trọng và văn viết học thuật (IELTS/VSTEP/TOEIC), khi đưa bất kỳ trạng từ hoặc cụm giới từ mang nghĩa phủ định/hạn chế lên đầu câu để nhấn mạnh, mệnh đề theo sau phải đảo Trợ động từ (do/does/did, is/are/was/were, have/has/had, can/will...) lên ngay trước Chủ ngữ.',
        classifications: [
            {
                title: '1. Nhóm Trạng từ tần suất phủ định & Cụm giới từ phủ định tuyệt đối',
                detail: '• Nhóm 1 từ: Never, Seldom, Rarely, Little, Scarcely ever, Hardly ever, Nowhere.\n• Nhóm cụm giới từ phủ định: At no time (chưa bao giờ), In no way (không đời nào), By no means (tuyệt đối không), On no account / Under no circumstances (dù trong bất kỳ hoàn cảnh nào cũng không).\n• Khi vế chính không có sẵn be/modal/have, BẮT BUỘC mượn "do / does / did" và đưa ĐỘNG TỪ CHÍNH về NGUYÊN MẪU ("Seldom did she complain", CẤM *Seldom did she complained*).',
                examples: [
                    { en: 'Under no circumstances should confidential patient records be left unattended on the desk.', vi: '"Under no circumstances" đứng đầu → đảo "should" lên trước chủ ngữ "confidential patient records".' },
                    { en: 'Little did we realize how challenging the mountain ascent would become after sunset.', vi: '"Little" (= hoàn toàn không) đảo với "did we realize" (nguyên mẫu).' }
                ]
            },
            {
                title: '2. Cặp tương quan hành động kế tiếp (No sooner...than / Hardly...when) & Cặp 2 mệnh đề (Not only / Not until)',
                detail: '• No sooner + had + S + V3 + THAN + S + V2 (Vừa mới... thì...).\n• Hardly / Scarcely / Barely + had + S + V3 + WHEN + S + V2 (Vừa mới... thì...).\n• Not only + Trợ ĐT + S + V, but S + also + V (chỉ đảo ở vế Not only).\n• Not until + [mốc thời gian / mệnh đề S + V] + Trợ ĐT + S + V (KHÔNG đảo ngay sau Not until mà đảo ở MỆNH ĐỀ CHÍNH phía sau!).',
                examples: [
                    { en: 'No sooner had the train pulled into the platform than passengers hurried toward the exit.', vi: 'Cặp cố định "No sooner... THAN" (KHÔNG dùng *when*), thì Quá khứ hoàn thành đảo "had".' },
                    { en: 'Not until the final report was published did residents learn the full truth.', vi: '"the final report was published" giữ nguyên; đảo ngữ "did residents learn" ở vế sau!' }
                ]
            }
        ],
        tables: [
            {
                title: 'Bảng bẫy đối chiếu Đảo ngữ Phủ định hay thi nhất',
                headers: ['Từ/Cụm mở đầu', 'Từ nối đi kèm chuẩn', 'Bẫy hay sai nhất'],
                rows: [
                    ['No sooner + had + S + V3', '... THAN + S + V2', 'Dùng nhầm *when* thay cho "than"'],
                    ['Hardly / Scarcely / Barely + had + S + V3', '... WHEN + S + V2', 'Dùng nhầm *than* thay cho "when"'],
                    ['Not until + Mệnh đề/Thời gian', '+ Trợ ĐT + S + V (ở vế sau)', 'Đảo nhầm ở vế ngay sau "Not until"'],
                    ['Not only + Trợ ĐT + S + V', 'but (S) also ...', 'Quên trả động từ về nguyên mẫu sau do/does/did'],
                    ['Under no circumstances / On no account', '+ Modal/Aux + S + V', 'Thêm thêm "not" thừa sau chủ ngữ (dạng phủ định kép SAI!)']
                ]
            }
        ],
        vnNotes: [
            'LỖI PHỦ ĐỊNH KÉP rất nhiều người Việt mắc: bản thân "Never, Seldom, Under no circumstances, By no means, Neither" ĐÃ mang nghĩa phủ định rồi, nên TUYỆT ĐỐI KHÔNG thêm "not" ở phía sau ("By no means CAN we accept this", CẤM *cannot we accept*).',
            'Nhớ mẹo ghép chữ cái đầu không bao giờ lẫn: No sooNER → THAN (cùng là so sánh hơn -er...than); Hardly / Scarcely / Barely → WHEN.'
        ]
    };

    const STAGE9_FILL_BLANK = {
        'Câu hỏi đuôi & Câu hỏi đặc biệt (Tag Questions & Exceptions)': [
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'VIẾT CÂU HỎI ĐUÔI CHUẨN CHO CHỦ NGỮ ĐẠI TỪ BẤT ĐỊNH',
                q: 'No one in the meeting raised any objections to the new schedule, _______?',
                ans: 'did they',
                acceptedAnswers: ['did they'],
                explain: '"No one" mang nghĩa phủ định (→ đuôi khẳng định) và chỉ người (→ đại từ "they"); động từ quá khứ đơn "raised" → "did they?".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'VIẾT CÂU HỎI ĐUÔI CHO CẤU TRÚC XIN PHÉP LET ME',
                q: 'Let me carry that heavy projector back to the office for you, _______?',
                ans: 'will you',
                acceptedAnswers: ['will you'],
                explain: '"Let me / Let us + V" (khác "Let\'s") mang nghĩa xin phép người nghe cho phép mình làm → đuôi dùng "will you?".'
            },
            {
                type: 'fill_blank',
                tier: 3,
                instruction: 'VIẾT CÂU HỎI ĐUÔI CHO ĐỘNG TỪ KHUYẾT THIẾU SUY ĐOÁN',
                q: 'He has been working since 6 a.m. without a break, so he must be exhausted now, _______?',
                ans: "isn't he",
                acceptedAnswers: ["isn't he", 'is he not'],
                explain: '"must be" ở đây là SUY ĐOÁN LOGIC ở hiện tại (= chắc hẳn là đang rất mệt), không phải nghĩa bắt buộc, nên câu hỏi đuôi chia theo động từ "be" ở hiện tại → "isn\'t he?".'
            },
            {
                type: 'fill_blank',
                tier: 3,
                instruction: 'PHÂN BIỆT A FEW (KHẲNG ĐỊNH) VS FEW (PHỦ ĐỊNH) TRONG CÂU HỎI ĐUÔI',
                q: 'Fortunately, there are still a few seats left near the front row, _______?',
                ans: "aren't there",
                acceptedAnswers: ["aren't there", 'are there not'],
                explain: '"a few" mang nghĩa khẳng định ("vẫn còn một vài chỗ"), khác với "few" bán phủ định, nên đuôi phải phủ định → "aren\'t there?".'
            }
        ],
        'Các loại Câu, Cảm thán, Mệnh lệnh & Trật tự từ': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'ĐIỀN TỪ CẢM THÁN ĐÚNG (WHAT HOẶC HOW) ĐẦU CÂU',
                q: '_______ a thoughtful present your classmates prepared for the homeroom teacher!',
                ans: 'What',
                acceptedAnswers: ['what'],
                explain: 'Sau chỗ trống là cụm danh từ đếm được số ít có "a" ("a thoughtful present") → bắt buộc dùng "What".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'HOÀN THÀNH CÂU HỎI GIÁN TIẾP GIỮ ĐÚNG TRẬT TỰ S + V',
                q: 'I wonder why _______ (cancelled / the outdoor concert / was) at the last minute.',
                ans: 'the outdoor concert was cancelled',
                acceptedAnswers: ['the outdoor concert was cancelled', 'the outdoor concert was canceled'],
                explain: 'Mệnh đề danh ngữ sau "I wonder why..." giữ nguyên trật tự trần thuật Chủ ngữ + Động từ ("the outdoor concert was cancelled"), không đảo "was" ra trước.'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'VIẾT DẠNG NHẤN MẠNH CÂU MỆNH LỆNH PHỦ ĐỊNH VỚI YOU',
                q: '_______ (believe / don\'t / you) a single rumor you hear without checking the official source!',
                ans: "Don't you believe",
                acceptedAnswers: ["don't you believe", 'do not you believe'],
                explain: 'Câu mệnh lệnh phủ định nhấn mạnh giữ "Don\'t" ở đầu câu trước "you" → "Don\'t you believe".'
            },
            {
                type: 'fill_blank',
                tier: 3,
                instruction: 'SẮP XẾP ĐÚNG GIỚI TỪ ĐẢO HAI TÂN NGỮ (EXPLAIN)',
                q: 'The instructor patiently explained the grading criteria _______ every participant before the test.',
                ans: 'to',
                acceptedAnswers: ['to'],
                explain: '"explain + something + TO + someone" — động từ "explain" bắt buộc đi với giới từ "to" trước người nghe, CẤM viết *explained me the criteria*.'
            }
        ],
        'Sự diễn tả về Số lượng (Some/Any, Few/Little, All/Most/None, Each/Every)': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'ĐIỀN SOME HOẶC ANY VÀO LỜI MỜI LỊCH SỰ',
                q: 'You look tired from the trip. Would you like _______ warm herbal tea before we start?',
                ans: 'some',
                acceptedAnswers: ['some'],
                explain: 'Dù là câu hỏi nhưng mang chức năng lời mời / đề nghị ("Would you like...?") nên phải dùng "some".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHỌN ĐÚNG NUMBER HAY AMOUNT / DEAL',
                q: 'A great _______ of time and effort has been invested in upgrading the campus library.',
                ans: 'deal',
                acceptedAnswers: ['deal', 'amount'],
                explain: '"time and effort" không đếm được và có động từ số ít "has been invested" → dùng "a great deal of" (hoặc "amount").'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'ĐIỀN CHỮ CÒN THIẾU PHÂN BIỆT TỔNG THỂ VS NHÓM XÁC ĐỊNH',
                q: 'I have read almost all _______ the recommended chapters, and half of them were surprisingly short.',
                ans: 'of',
                acceptedAnswers: ['of'],
                explain: 'Sau "half" và trước đại từ "them" bắt buộc phải có "of" ("half of them"); ở đây cụm "almost all of the recommended chapters" cũng cần "of" (hoặc có thể lược trước "the", nhưng câu chọn 1 từ nối chuẩn nhất trước "the" là "of").'
            },
            {
                type: 'fill_blank',
                tier: 3,
                instruction: 'ĐIỀN EACH HOẶC EVERY TRƯỚC CỤM OF THE + DANH TỪ SỐ NHIỀU',
                q: '_______ of the three regional offices submits a quarterly financial summary to headquarters.',
                ans: 'Each',
                acceptedAnswers: ['each'],
                explain: '"Every" không bao giờ đi trực tiếp trước "of" (*every of* là sai; phải nói "every one of"). Chỉ có "Each of the + N số nhiều + V số ít (submits)" đúng chuẩn → "Each".'
            }
        ],
        'Sự hòa hợp Chủ ngữ & Động từ (S-V Agreement)': [
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHIA ĐỘNG TỪ ĐÚNG VỚI CHỦ NGỮ "MORE THAN ONE + DANH TỪ SỐ ÍT"',
                q: 'More than one participant _______ (have) requested additional time to review the financial charts.',
                ans: 'has',
                acceptedAnswers: ['has'],
                explain: 'Cấu trúc "More than one + Danh từ số ít" dù mang ý nghĩa số nhiều (> 1) nhưng ngữ pháp BẮT BUỘC chia động từ SỐ ÍT → "has".'
            },
            {
                type: 'fill_blank',
                tier: 3,
                instruction: 'CHIA ĐỘNG TỪ TO BE (IS / ARE) VỚI DANH TỪ ĐỒ ĐÔI CÓ "A PAIR OF"',
                q: 'Look on the top shelf — a brand-new pair of surgical scissors _______ (be) lying next to the tray.',
                ans: 'is',
                acceptedAnswers: ['is', 'was'],
                explain: '"scissors" đứng một mình chia số nhiều, NHƯNG khi có "a pair of scissors" thì chủ ngữ lõi là "a pair" (một cái kéo, số ít) → "is" (hoặc "was").'
            }
        ],
        'Đảo ngữ (Inversion) & Cấu trúc Song hành (Parallelism)': [
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'ĐIỀN ĐẠI TỪ THAY THẾ SONG HÀNH TRONG SO SÁNH (THAT / THOSE)',
                q: 'The safety regulations in modern aviation are far stricter than _______ of fifty years ago.',
                ans: 'those',
                acceptedAnswers: ['those'],
                explain: 'So sánh song hành: "regulations" (các quy định) là danh từ SỐ NHIỀU nên phải dùng "those" (thay thế cho *the regulations of*) → "those".'
            },
            {
                type: 'fill_blank',
                tier: 3,
                instruction: 'HOÀN THÀNH ĐẢO NGỮ CỤM ĐỊA ĐIỂM ĐỨNG ĐẦU CÂU (CHIA QUÁ KHỨ ĐƠN)',
                q: 'At the very center of the historic square _______ (stand) a bronze statue of the founder.',
                ans: 'stood',
                acceptedAnswers: ['stood', 'stands'],
                explain: 'Khi cụm giới từ nơi chốn ("At the very center...") đứng đầu câu với nội động từ và chủ ngữ là danh từ ("a bronze statue"), đảo trực tiếp động từ chính (không mượn did/does) → "stood" (hoặc "stands").'
            }
        ],
        'Câu chẻ nhấn mạnh (Cleft Sentences)': [
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'ĐIỀN TỪ NỐI ĐÚNG TRONG CÂU CHẺ NHẤN MẠNH THỜI GIAN',
                q: 'It was not until the end of October _______ the committee finally announced the scholarship winners.',
                ans: 'that',
                acceptedAnswers: ['that'],
                explain: 'Câu chẻ "It was + [trạng ngữ/thời gian] + THAT + S + V": dù nhấn mạnh thời gian ("not until the end of October") tuyệt đối dùng "that", KHÔNG dùng "when".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'HOÀN THÀNH CÂU CHẺ GIẢ NHẤN MẠNH SỰ VIỆC (PSEUDO-CLEFT)',
                q: '_______ we desperately need right now is a reliable backup server for the exam portal.',
                ans: 'What',
                acceptedAnswers: ['what'],
                explain: 'Cấu trúc Pseudo-cleft nhấn mạnh danh từ/sự việc: "What + S + V + is/was..." → "What".'
            }
        ],
        'Đảo ngữ Phủ định (Never, Seldom, Hardly)': [
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'HOÀN THÀNH TRỢ ĐỘNG TỪ ĐẢO NGỮ QUÁ KHỨ VỚI "LITTLE"',
                q: 'Little _______ the hikers expect that a thick fog would cover the entire valley within minutes.',
                ans: 'did',
                acceptedAnswers: ['did'],
                explain: 'Mở đầu bằng trạng từ phủ định "Little" trước động từ thường quá khứ ("expect" nguyên mẫu) → mượn trợ động từ quá khứ "did".'
            },
            {
                type: 'fill_blank',
                tier: 3,
                instruction: 'ĐIỀN TỪ NỐI ĐÚNG TRONG CẶP "HARDLY ... WHEN" / "SCARCELY ... WHEN"',
                q: 'Scarcely had the keynote speaker stepped onto the stage _______ the auditorium lights flickered.',
                ans: 'when',
                acceptedAnswers: ['when'],
                explain: 'Cặp đảo ngữ tương quan chuẩn là "Hardly / Scarcely / Barely + had + S + V3 + WHEN + S + V2" (chỉ có "No sooner" mới đi với "than").'
            }
        ]
    };

    window.registerGrammarChapter({
        extraTopics: [TAG_QUESTIONS_TOPIC, SENTENCE_TYPES_TOPIC, EXPRESSIONS_OF_QUANTITY_TOPIC],
        pedagogyBySlug: {
            'tag-questions': TAG_QUESTIONS_TOPIC.pedagogy,
            'sentence-types-exclamations': SENTENCE_TYPES_TOPIC.pedagogy,
            'expressions-of-quantity': EXPRESSIONS_OF_QUANTITY_TOPIC.pedagogy,
            'subject-verb-agreement': SV_AGREEMENT_PEDAGOGY,
            'inversion-and-parallelism': INVERSION_PARALLELISM_PEDAGOGY,
            'cleft-sentences': CLEFT_SENTENCES_PEDAGOGY,
            'negative-inversion': NEGATIVE_INVERSION_PEDAGOGY
        },
        fillBlankBank: STAGE9_FILL_BLANK
    });
})();
