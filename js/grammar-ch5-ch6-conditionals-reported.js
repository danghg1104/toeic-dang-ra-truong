/**
 * CHƯƠNG 5 & CHƯƠNG 6: TOÀN BỘ CÂU ĐIỀU KIỆN (LOẠI 0, 1, 2, 3, HỖN HỢP 2 CHIỀU, CÁCH DIỄN ĐẠT THAY THẾ & ĐẢO NGỮ)
 * + LỜI NÓI GIÁN TIẾP TOÀN DIỆN (BẢNG LÙI THÌ, 5 NGOẠI LỆ KHÔNG LÙI, ĐẠI TỪ/TRẠNG TỪ, CÂU HỎI, MỆNH LỆNH, CẢM THÁN & CÂU HỖN HỢP)
 * Biên soạn đầy đủ từng tiểu mục, bảng đối chiếu và bài tập tự điền theo chuẩn Mai Lan Hương (tr.305–332).
 */
(function () {
    'use strict';

    if (typeof window.registerGrammarChapter !== 'function') return;

    const CONDITIONALS_PEDAGOGY = {
        subtitle: 'Toàn bộ Chương 5 Mai Lan Hương (tr.305–316): Loại 0–1–2–3, Biến thể thì tiếp diễn/hoàn thành, Hỗn hợp 2 chiều & 10 cách thay thế If',
        coreConcept: 'Câu điều kiện gồm mệnh đề phụ chỉ điều kiện (If-clause) và mệnh đề chính chỉ kết quả (Main clause). Chìa khóa không bao giờ chia sai là xác định ĐÚNG KHUNG THỜI GIAN và TÍNH CÓ THẬT hay KHÔNG CÓ THẬT của từng vế.',
        classifications: [
            {
                title: '1. Ba loại chính + Loại 0 & Biến thể thì linh hoạt trong thực tế (tr.305–309)',
                detail: '• Loại 0 (Chân lý / Quy luật tự nhiên): If + S + V(hiện tại đơn), S + V(hiện tại đơn) ("If you heat ice, it turns to water").\n• Loại 1 (Có thể xảy ra hiện tại/tương lai): If + S + Hiện tại đơn/Hiện tại tiếp diễn/Hiện tại hoàn thành/be going to, S + will/can/may/might/should/ought to/must + V_bare (hoặc câu mệnh lệnh). Dùng "If + S + should + V" để nhấn mạnh điều ít chắc chắn.\n• Ngoại lệ lịch sự: KHÔNG dùng "will/would" trong mệnh đề If, TRỪ KHI đưa ra lời yêu cầu/lịch sự ("If you\'ll just wait a moment..."; "If you\'d like to come this way...").\n• Loại 2 (Trái thực tế hiện tại/tương lai): If + S + V2/ed (dùng "were" cho tất cả các ngôi: "If I were you"), S + would/could/might + V_bare.\n• Loại 3 (Trái thực tế quá khứ): If + S + had + V3/ed (hoặc "had been V-ing"), S + would/could/might + have + V3/ed (hoặc "have been V-ing"). Chú ý dạng viết tắt "\'d" vừa là "had" (trong If) vừa là "would" (trong Main).',
                examples: [
                    { en: 'If he has finished writing the report, I will proofread it right away.', vi: 'Biến thể Hiện tại hoàn thành trong mệnh đề If loại 1 để diễn tả điều kiện hoàn tất.' },
                    { en: 'If I hadn\'t been wearing a seat belt at that moment, I would have been seriously injured.', vi: 'Biến thể Quá khứ hoàn thành tiếp diễn giả định hành động đang diễn ra lúc xảy ra tai nạn trong quá khứ.' }
                ]
            },
            {
                title: '2. Câu điều kiện Hỗn hợp 2 chiều (Mixed Conditionals — tr.309)',
                detail: '• Hỗn hợp Chiều 1 (Nguyên nhân QUÁ KHỨ → Kết quả HIỆN TẠI): If + S + had + V3/ed (Loại 3), S + would/could/might + V_bare (+ now / today) (Loại 2).\n  VD: "If I had eaten breakfast this morning, I wouldn\'t be hungry now." / "If he had taken my advice, he would be rich now."\n• Hỗn hợp Chiều 2 (Đặc điểm/Tình huống HIỆN TẠI cố hữu → Kết quả QUÁ KHỨ): If + S + V2/ed / were (Loại 2), S + would/could/might + have + V3/ed (+ yesterday / last week) (Loại 3).\n  VD: "If he were a good student, he would have studied for yesterday\'s test." / "If I didn\'t have all this work to do, I would have gone out yesterday."',
                examples: [
                    { en: 'If our team had backed up the files last night, we wouldn\'t be scrambling to rebuild them now.', vi: 'Hỗn hợp Loại 3 + Loại 2: nguyên nhân tối qua → hậu quả ngay bây giờ ("now").' },
                    { en: 'If she weren\'t afraid of heights, she would have climbed the suspension bridge with us yesterday.', vi: 'Hỗn hợp Loại 2 + Loại 3: tính cách cố hữu ở hiện tại → kết quả đã không làm hôm qua ("yesterday").' }
                ]
            },
            {
                title: '3. Mục III Sách (tr.310–311): Những cách khác diễn tả Điều kiện & Luật cấm dùng UNLESS',
                detail: '• UNLESS = IF ... NOT (trừ khi / nếu... không): Mệnh đề sau Unless LUÔN ở thể KHẲNG ĐỊNH và KHÔNG dùng thì tương lai "will" ("Come tomorrow unless I phone", CẤM *unless I don\'t phone* hay *unless the office will phone*).\n• 3 trường hợp KHÔNG ĐƯỢC thay "if...not" bằng "unless": (1) Khi vế if nêu NGUYÊN NHÂN CHÍNH gây tình huống đang bàn (*She\'d look nicer if she didn\'t wear so much make-up* — KHÔNG dùng unless); (2) Trong CÂU HỎI (*What will you do if you don\'t pass?* — KHÔNG dùng unless); (3) Trong điều kiện KHÔNG THẬT (trừ khi mệnh đề chính mang nghĩa phủ định: *I wouldn\'t eat it unless I was starving*).\n• Các liên từ điều kiện khác (+ S + V): Provided / Providing (that), As long as / So long as, On condition (that) (= với điều kiện là, miễn là), In case (= phòng khi), Suppose / Supposing / Imagine (that) (= giả sử như), Only if (= chỉ khi).\n• Cụm danh từ / Giới từ / Câu ghép: But for + N/V-ing (= Without + N/V-ing = Nếu không có...), Otherwise / Or else (= Nếu không thì), Mệnh lệnh + and/or (= Nếu làm/không làm thì sẽ...).',
                examples: [
                    { en: 'But for the sudden power outage, the maintenance crew would have finished before midnight.', vi: '"But for + cụm danh từ" (= If it hadn\'t been for the outage) dùng cho điều kiện loại 3.' },
                    { en: 'You may borrow my laptop provided that you return it before Friday afternoon.', vi: '"provided (that) / as long as / on condition that" chia thì hiện tại đơn thay cho tương lai giống mệnh đề If loại 1.' }
                ]
            }
        ],
        tables: [
            {
                title: 'Bảng 6 Dạng Điều kiện & Từ thay thế "IF" chuẩn Chương 5 Mai Lan Hương',
                headers: ['Loại / Mẫu câu', 'Vế Điều kiện (If / Thay thế)', 'Vế Chính (Main clause)'],
                rows: [
                    ['Loại 0 (Chân lý)', 'If + S + V(hiện tại đơn)', 'S + V(hiện tại đơn)'],
                    ['Loại 1 (Có thật)', 'If + S + V(HTĐ / HTHT / HTTD / should)', 'S + will / can / may / should + V_bare (hoặc Mệnh lệnh)'],
                    ['Loại 2 (Trái Hiện tại)', 'If + S + V2/ed ("were" cho mọi ngôi)', 'S + would / could / might + V_bare'],
                    ['Loại 3 (Trái Quá khứ)', 'If + S + had + V3/ed', 'S + would / could / might + have + V3/ed'],
                    ['Hỗn hợp (3→2 / 2→3)', 'had V3 (trái QK) ↔ V2/were (trái HT)', 'would V_bare + now ↔ would have V3 + yesterday'],
                    ['Thay thế "If"', 'Unless (khẳng định), Provided (that), As long as, In case, But for / Without + N, Otherwise', 'Chú ý: Không dùng "Unless" trong câu hỏi hay khi nêu nguyên nhân chính!']
                ]
            }
        ],
        vnNotes: [
            'Nhầm lẫn "In case" vs "If": "Take an umbrella in case it rains" = Mang dù PHÒNG KHI trời mưa (làm sẵn từ bây giờ, dù trời có mưa hay không), khác với "If it rains, I\'ll open the umbrella" (chỉ mở khi mưa xảy ra).',
            'Bẫy "If it hadn\'t been for + N" = "But for + N" = "Without + N": không bao giờ được viết *"If it weren\'t for his help yesterday, we would have failed"* — phải đối chiếu mốc thời gian quá khứ để dùng "If it HADN\'T BEEN for...".'
        ]
    };

    const CONDITIONAL_INVERSION_PEDAGOGY = {
        subtitle: 'Chuyên sâu Đảo ngữ Điều kiện Chương 5 Mục III.2 (tr.311 MLH): Should / Were / Had, Hỗn hợp, Cấm viết tắt & Were it not / Had it not been for',
        coreConcept: 'Đảo ngữ câu điều kiện bỏ liên từ "If" và đưa trợ động từ Should (Loại 1), Were (Loại 2) hoặc Had (Loại 3) lên đầu câu. Ở thể phủ định, tuyệt đối không viết tắt lên đầu câu (*Shouldn\'t / Weren\'t / Hadn\'t* là SAI) mà đặt "not" ngay sau Chủ ngữ.',
        classifications: [
            {
                title: '1. Ba mẫu đảo ngữ cốt lõi + Đảo ngữ câu Hỗn hợp',
                detail: '• Loại 1: Should + S + (not) + V_bare, S + will/can/should/mệnh lệnh...\n  (Gốc: *If anyone should call / If it rains* → *Should anyone call / Should it rain*). Không dùng *Do/Does*!\n• Loại 2 (động từ TO BE): Were + S + (not) + Adj / Noun / Prep, S + would/could + V_bare.\n• Loại 2 (động từ THƯỜNG): Were + S + (not) + to + V_bare, S + would/could + V_bare (*If she knew* → *Were she to know*, CẤM *Did she know*!).\n• Loại 3: Had + S + (not) + V3/ed, S + would/could/might + have + V3/ed.\n• Đảo ngữ Hỗn hợp: "Had he followed the safety checklist yesterday, he wouldn\'t be explaining the error now" (Loại 3 đảo → Loại 2) hoặc "Were he more patient, he would have waited" (Loại 2 đảo → Loại 3).',
                examples: [
                    { en: 'Should you require any further technical assistance, please contact the help desk immediately.', vi: 'Đảo ngữ Loại 1 lịch sự: "Should + S + V_bare".' },
                    { en: 'Were the municipality to expand that bike lane next year, morning traffic would drop significantly.', vi: 'Đảo ngữ Loại 2 với động từ thường "expand" → bắt buộc chèn "to expand" sau "Were + S".' }
                ]
            },
            {
                title: '2. Hai mẫu cụm danh từ kinh điển: "Were it not for..." & "Had it not been for..."',
                detail: '• Trái hiện tại (= But for / Without + N): Were it not for + Noun/Noun phrase, S + would/could + V_bare.\n• Trái quá khứ (= If it hadn\'t been for / But for + N): Had it not been for + Noun/Noun phrase, S + would/could + have + V3/ed.\n• Quy tắc bất di bất dịch cho thể phủ định (tr.311 MLH): "Had the plane NOT been diverted, they would have arrived early" — TUYỆT ĐỐI CẤM *Hadn\'t the plane been diverted*.',
                examples: [
                    { en: 'Had it not been for her calm leadership during the crisis, the whole project would have stalled.', vi: '"Had it not been for + N" = Nếu không có sự dẫn dắt bình tĩnh của cô ấy.' }
                ]
            }
        ],
        tables: [
            {
                title: 'Bảng đối chiếu Câu gốc vs Đảo ngữ Điều kiện (cả Khẳng định & Phủ định)',
                headers: ['Loại', 'Câu gốc có "If"', 'Đảo ngữ chuẩn (CẤM viết tắt đầu câu)'],
                rows: [
                    ['Loại 1 (+)', 'If he calls / should call...', 'Should he call...'],
                    ['Loại 1 (-)', 'If the parcel doesn\'t arrive...', 'Should the parcel NOT arrive... (KHÔNG *Shouldn\'t*)'],
                    ['Loại 2 (be)', 'If I were in your shoes...', 'Were I in your shoes... / Were it NOT for + N'],
                    ['Loại 2 (ĐT thường)', 'If she won the scholarship...', 'Were she TO WIN the scholarship... (BẮT BUỘC có "to V")'],
                    ['Loại 3 (+ / -)', 'If he hadn\'t missed the bus...', 'Had he NOT missed the bus... / Had it NOT been for + N']
                ]
            }
        ],
        vnNotes: [
            'Hai lỗi sai kinh điển nhất trong bài thi trắc nghiệm TOEIC/THPT về đảo ngữ câu điều kiện: (1) Viết *"Were she win"* (quên "to" trước động từ thường ở Loại 2) và (2) Viết *"Hadn\'t you helped"* (ghép "n\'t" lên Had đầu câu thay vì để "not" sau chủ ngữ "Had you not helped").'
        ]
    };

    const REPORTED_SPEECH_PEDAGOGY = {
        subtitle: 'Toàn bộ Chương 6 Mai Lan Hương (tr.317–332): Bảng lùi thì, 5 Ngoại lệ KHÔNG lùi thì, 13 Trạng từ, Câu hỏi, Mệnh lệnh, Cảm thán & Câu hỗn hợp',
        coreConcept: 'Khi chuyển từ trực tiếp sang gián tiếp với động từ tường thuật ở quá khứ (said, told, asked), cần rà soát đồng bộ 4 trục: (1) Đại từ & Tính từ sở hữu (trừ khi tự thuật lại lời mình), (2) Lùi thì động từ (trừ 5 ngoại lệ), (3) Trạng từ thời gian/nơi chốn, và (4) Đổi cấu trúc câu hỏi/mệnh lệnh/cảm thán về trật tự trần thuật.',
        classifications: [
            {
                title: '1. Câu trần thuật & 5 Trường hợp KHÔNG lùi thì (tr.317–320 MLH)',
                detail: '• Chọn say/tell: "say (that)..." hoặc "say to sb that..." ↔ "tell sb (that)..." (tell BẮT BUỘC có tân ngữ người, say KHÔNG nhận thẳng tân ngữ người *He said me*). Tự thuật lời chính mình: đại từ & sở hữu giữ nguyên ("I said I liked my new house").\n• 5 TRƯỜNG HỢP KHÔNG LÙI THÌ:\n  (a) Động từ tường thuật ở Hiện tại đơn (say/says), Hiện tại tiếp diễn (is/are saying), Hiện tại hoàn thành (have/has said) hoặc Tương lai đơn (will say) ("The farmer says he hopes...").\n  (b) Chân lý hiển nhiên, sự thật tự nhiên, thói quen hiện tại hoặc tình trạng vẫn còn đúng ("The moon moves round the earth"; "Paul said his new job is still interesting").\n  (c) Đã chứa các modal: could, would, should, might, ought to, used to, had better ("Tom said I had better not contact her"). Lưu ý: MUST → had to (nghĩa vụ ngay lúc đó), would have to (tương lai xa) hoặc giữ nguyên MUST.\n  (d) Điều kiện loại 2–3 và giả định sau "wish, would rather, would sooner, it\'s time" ("He said it was time they began...").\n  (e) Mệnh đề thời gian Quá khứ đơn/tiếp diễn đi với when/while hoặc mốc quá khứ rõ ràng ("He said when he saw them, they were playing tennis"; "She said Ann arrived / had arrived on Monday" — nhưng "I loved her" thiếu mốc rõ phải lùi → "He said he had loved her").',
                examples: [
                    { en: 'The science teacher explained that water boils at 100 degrees Celsius under standard pressure.', vi: 'Chân lý khoa học → được giữ nguyên thì hiện tại đơn "boils".' },
                    { en: 'He said that if he were me, he wouldn\'t sign the contract right away.', vi: 'Điều kiện Loại 2 trong gián tiếp giữ nguyên không lùi thêm.' }
                ]
            },
            {
                title: '2. Câu hỏi Yes/No & Wh- + Câu mệnh lệnh, Lời khuyên, Đề nghị, Gợi ý (tr.321–325 MLH)',
                detail: '• Câu hỏi Yes/No: "ask (+ O) / inquire / wonder / want to know + if / whether + S + V". CẨN THẬN: chỉ "ask" nhận tân ngữ trực tiếp ("He asked me..."), còn "inquire, wonder, want to know" TUYỆT ĐỐI KHÔNG có tân ngữ người phía sau (*He wondered me...* → SAI!).\n• Câu hỏi Wh-: giữ nguyên từ để hỏi + S + V (bỏ do/does/did). Ngoại lệ với "Who/What/Which + be + bổ ngữ": "He asked me who was the best player / who the best player was".\n• Mệnh lệnh & Yêu cầu: "asked/told/ordered/begged/implored + O + (not) + to V"; "ask + to V" ("asked to see my licence") hoặc "ask (sb) for sth".\n• 4 nhóm Động từ tường thuật biến đổi bắt buộc:\n  (1) + to V (không O người): offer, agree, demand, guarantee, promise, propose, swear, threaten, volunteer ("She offered to take me", CẤM *offered me to take* & không dùng mệnh đề that sau intend, offer, refuse, volunteer, want).\n  (2) + O + to V: advise, ask, beg, command, encourage, expect, forbid, instruct, invite, order, persuade, recommend, remind, request, urge, warn ("She encouraged Frank to take the job").\n  (3) + V-ing: admit, advise (không O), apologize (to sb) for, insist on, recommend (không O), suggest (CẤM *suggest sb to V* → phải là "suggest + V-ing" hoặc "suggest that S + (should) + V_bare").\n  (4) Chuyển đổi tình huống giao tiếp: "Could you...? / Would you mind...?" → asked/told O to V; "Would you like...?" → invited O to V; "Shall I/Can I...?" → offered to V; "If I were you..." → advised O to V; "Let\'s / Why don\'t...?" → suggested V-ing / that we should V.',
                examples: [
                    { en: 'The porter offered to carry my suitcases, and our guide suggested stopping at a café for a rest.', vi: '"offer + to V" (không chèn me) và "suggest + V-ing" (hoặc "suggest that we (should) stop").' },
                    { en: 'She begged her brother not to drink too much, reminding him that he had to drive home.', vi: 'Câu hỗn hợp: mệnh đề thứ hai có thể tách bằng "and reminded" hoặc phân từ "reminding".' }
                ]
            },
            {
                title: '3. Câu cảm thán, Trả lời Yes/No & Câu hỗn hợp nhiều vế (tr.326–327 MLH)',
                detail: '• Câu cảm thán ("What a lovely garden!", "How hot it is!"): dùng "exclaimed / said that it was..." (hoặc cụm đặc biệt: "Thank you" → thanked me; "Welcome" → welcomed me; "Good morning" → greeted me; "Happy Christmas" → wished me a happy Christmas; "Congratulations!" → congratulated me; "Liar!" → called me a liar).\n• Câu trả lời Yes / No trong gián tiếp: KHÔNG viết *said Yes/No* — dùng S + trợ động từ tương ứng ("Daniel asked if there was a café nearby and Tom said there wasn\'t"; "I said I could").\n• Câu hỗn hợp nhiều loại câu trong 1 phát ngôn: chia từng vế với động từ tường thuật riêng hoặc dùng "as" nếu vế sau giải thích lý do ("He advised me to wear a coat as it was very cold out").',
                examples: [
                    { en: 'He asked me if I could swim, and I replied that I could, while thanking him for inviting me.', vi: 'Trả lời "Yes" cho "Can you...?" thuật lại bằng "replied/said that I could".' }
                ]
            }
        ],
        tables: [
            {
                title: 'Bảng Lùi 9 Thì & Chuyển đổi 13 Trạng từ Thời gian – Nơi chốn chuẩn Chương 6 MLH (tr.318–320)',
                headers: ['Trực tiếp (Direct)', 'Gián tiếp (Indirect)', 'Trạng từ / Ngoại lệ giữ nguyên'],
                rows: [
                    ['Present simple / Present cont.', 'Past simple / Past continuous', 'this → that | these → those | here → there'],
                    ['Present perfect / Pres. perf. cont.', 'Past perfect / Past perf. cont.', 'now → then / at that time | ago → before'],
                    ['Past simple / Past continuous', 'Past simple/Past perfect | Past perf. cont.', 'today → that day | tonight → that night'],
                    ['Past perfect', 'Past perfect (giữ nguyên)', 'yesterday → the day before / the previous day'],
                    ['Future simple / Future cont.', 'would + V / would be V-ing', 'the day before yesterday → two days before'],
                    ['can / may', 'could / might', 'tomorrow → the day after / the next / following day'],
                    ['must', 'must / had to / would have to', 'the day after tomorrow → two days after / in two days\' time'],
                    ['could, would, should, might, ought to, used to, had better', 'GIỮ NGUYÊN KHÔNG ĐỔI', 'last week → the week before / previous week | next week → the week after / following week'],
                    ['*Ngoại lệ thời điểm chưa tới / cùng địa điểm', 'Được quyền giữ thì & here/this', 'Nói trước cuối tháng: "will/would go by the end of THIS month"']
                ]
            }
        ],
        vnNotes: [
            'Bộ ba bẫy sai cấu trúc động từ tường thuật nhiều nhất: (1) "*He said me that*" → sai, phải là "told me" hoặc "said to me"; (2) "*He suggested me to buy*" → sai, phải là "suggested buying" hoặc "suggested that I (should) buy"; (3) "*She wondered me if...*" → sai, vì "wonder / inquire / want to know" không đi kèm tân ngữ người.',
            'Không giữ nguyên chữ "please" trong câu mệnh lệnh gián tiếp ("Please don\'t tell anyone" → "asked Jim NOT to tell anyone", bỏ hẳn "please").'
        ]
    };

    const STAGE10_FILL_BLANK = {
        'Câu điều kiện loại 1, 2, 3 & Hỗn hợp': [
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHIA ĐỘNG TỪ ĐIỀU KIỆN HỖN HỢP (NGUYÊN NHÂN QUÁ KHỨ → KẾT QUẢ HIỆN TẠI)',
                q: 'If Minh had set his alarm last night, he _______ (not / be) rushing to finish breakfast right now.',
                ans: "wouldn't be",
                acceptedAnswers: ["wouldn't be", 'would not be'],
                explain: 'Vế If là hành động không thật ở quá khứ ("had set... last night", Loại 3) nhưng hậu quả kéo đến NGAY HIỆN TẠI ("right now", Loại 2) → "wouldn\'t be" (hoặc "would not be").'
            },
            {
                type: 'fill_blank',
                tier: 3,
                instruction: 'CHIA ĐỘNG TỪ ĐIỀU KIỆN HỖN HỢP (ĐẶC ĐIỂM HIỆN TẠI → KẾT QUẢ QUÁ KHỨ)',
                q: 'If Trang weren\'t so allergic to seafood, she _______ (try) the grilled prawns at last night\'s banquet.',
                ans: 'would have tried',
                acceptedAnswers: ['would have tried', 'could have tried', 'might have tried'],
                explain: 'Bị dị ứng là tính chất cố hữu ở hiện tại ("weren\'t" — Loại 2), còn việc nếm món tôm ở bữa tiệc TỐI QUA ("last night\'s banquet") nằm ở quá khứ (Loại 3) → "would have tried".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHỌN ĐÚNG LIÊN TỪ ĐIỀU KIỆN PHỦ ĐỊNH TRONG CÂU CẢNH BÁO (UNLESS)',
                q: 'All seasonal discounts will expire at midnight _______ you confirm your booking before 11:59 p.m.',
                ans: 'unless',
                acceptedAnswers: ['unless'],
                explain: 'Sau chỗ trống là mệnh đề khẳng định và câu mang nghĩa "trừ khi / nếu không xác nhận trước 11:59 tối thì ưu đãi sẽ hết hạn" → "unless".'
            },
            {
                type: 'fill_blank',
                tier: 3,
                instruction: 'HOÀN THÀNH CỤM GIỚI TỪ THAY THẾ IF LOẠI 3 (BUT ...)',
                q: '_______ for the emergency backup generator, the hospital would have lost power during the typhoon.',
                ans: 'But',
                acceptedAnswers: ['but'],
                explain: '"But for + cụm danh từ = If it hadn\'t been for + N = Without + N" (Nếu không có máy phát điện dự phòng...) → "But".'
            }
        ],
        'Đảo ngữ câu điều kiện (Should / Were / Had)': [
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'VIẾT TRỢ ĐỘNG TỪ ĐẢO NGỮ ĐIỀU KIỆN LOẠI 1',
                q: '_______ anyone call while I am in the operating briefing, please take down their phone number.',
                ans: 'Should',
                acceptedAnswers: ['should'],
                explain: 'Đảo ngữ câu điều kiện Loại 1 ("If anyone should call...") đưa "Should" lên đầu câu, giữ "call" nguyên mẫu → "Should".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'HOÀN THÀNH ĐẢO NGỮ LOẠI 2 VỚI ĐỘNG TỪ THƯỜNG (WERE + S + TO V)',
                q: 'Were the finance department _______ (approve) the budget today, the contractors could begin tomorrow.',
                ans: 'to approve',
                acceptedAnswers: ['to approve'],
                explain: 'Đảo ngữ câu điều kiện Loại 2 với động từ thường "approve" theo mẫu bắt buộc "Were + S + TO + V_bare" → "to approve".'
            },
            {
                type: 'fill_blank',
                tier: 3,
                instruction: 'HOÀN THÀNH ĐẢO NGỮ LOẠI 3 PHỦ ĐỊNH (ĐẶT NOT ĐÚNG VỊ TRÍ)',
                q: '_______ (verify / the accountant / not) the invoice numbers earlier, the firm would have paid twice.',
                ans: 'Had the accountant not verified',
                acceptedAnswers: ['had the accountant not verified'],
                explain: 'Đảo ngữ Loại 3 phủ định chỉ đảo "Had" lên đầu và đặt "not" SAU chủ ngữ ("Had the accountant not verified", CẤM viết *Hadn\'t the accountant*).'
            },
            {
                type: 'fill_blank',
                tier: 3,
                instruction: 'HOÀN THÀNH ĐẢO NGỮ CỤM DANH TỪ QUÁ KHỨ (HAD ... NOT BEEN FOR)',
                q: 'Had it not _______ for her mentor\'s timely advice, Linh might have chosen the wrong specialization.',
                ans: 'been',
                acceptedAnswers: ['been'],
                explain: 'Cấu trúc cố định "Had it not been for + N" (= If it hadn\'t been for + N) cho điều kiện không thật ở quá khứ → "been".'
            }
        ],
        'Câu gián tiếp & Động từ tường thuật biến đổi': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'ĐỔI TRẠNG TỪ THỜI GIAN CHUẨN KHI LÙI TƯỜNG THUẬT (YESTERDAY → THE ... DAY)',
                q: 'Direct: "I handed in my scholarship form yesterday." → Minh told me he had submitted his form the _______ day.',
                ans: 'previous',
                acceptedAnswers: ['previous'],
                explain: 'Khi tường thuật lùi thì, trạng từ "yesterday" đổi thành "the previous day" (hoặc "the day before"). Vì đề cố định khung "the _______ day" → "previous".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'VIẾT ĐỘNG TỪ + GIỚI TỪ ĐÚNG SAU "APOLOGIZED"',
                q: 'Direct: "I\'m sorry I interrupted your seminar," Kevin said. → Kevin apologized for _______ (interrupt) my seminar.',
                ans: 'interrupting',
                acceptedAnswers: ['interrupting'],
                explain: 'Cấu trúc tường thuật lời xin lỗi: "apologize (to sb) for + V-ing" → "interrupting".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'HOÀN THÀNH MẪU ĐỀ NGHỊ GIÚP ĐỠ VỚI "OFFERED" (KHÔNG TÂN NGỮ NGƯỜI)',
                q: 'Direct: "Shall I carry your luggage upstairs?" the receptionist said. → The receptionist offered _______ (carry) my luggage upstairs.',
                ans: 'to carry',
                acceptedAnswers: ['to carry'],
                explain: '"Shall I / Can I...?" mang nghĩa đề nghị giúp, tường thuật bằng "offer + to V" (không chèn tân ngữ người giữa "offered" và "to carry") → "to carry".'
            },
            {
                type: 'fill_blank',
                tier: 3,
                instruction: 'ĐỔI TRẠNG TỪ "THE DAY BEFORE YESTERDAY" SANG GIÁN TIẾP',
                q: 'Direct: "We signed the lease the day before yesterday," they said. → They said they had signed the lease _______ days before.',
                ans: 'two',
                acceptedAnswers: ['two'],
                explain: 'Theo bảng chuẩn Chương 6 Mai Lan Hương (tr.320), "the day before yesterday" chuyển sang lời nói gián tiếp thành "two days before" → "two".'
            }
        ]
    };

    window.registerGrammarChapter({
        pedagogyBySlug: {
            'conditional-sentences': CONDITIONALS_PEDAGOGY,
            'conditional-inversion': CONDITIONAL_INVERSION_PEDAGOGY,
            'reported-speech-variants': REPORTED_SPEECH_PEDAGOGY
        },
        fillBlankBank: STAGE10_FILL_BLANK
    });
})();
