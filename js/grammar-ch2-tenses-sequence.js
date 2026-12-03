/**
 * CHƯƠNG 2: HỆ THỐNG TRỌN BỘ 12 THÌ TÁCH BẠCH (HIỆN TẠI, HOÀN THÀNH, QUÁ KHỨ, QUÁ KHỨ HOÀN THÀNH/HTTD, TƯƠNG LAI,
 * TƯƠNG LAI TIẾP DIỄN / HOÀN THÀNH / HTTD), QUY TẮC CHÍNH TẢ & PHÁT ÂM ĐUÔI (-S/-ES/-ED/-ING) VÀ SỰ PHỐI HỢP THÌ
 * Biên soạn đầy đủ từng tiểu mục, bảng tra, ngoại lệ & bài tập 3 bậc theo chuẩn Mai Lan Hương (tr.190–228).
 */
(function () {
    'use strict';

    if (typeof window.registerGrammarChapter !== 'function') return;

    const PRESENT_TENSES_PEDAGOGY = {
        subtitle: 'Hiện tại đơn (4 công dụng) vs Hiện tại tiếp diễn (5 công dụng), Stative Verbs 4 nhóm & Động từ đổi nghĩa (MLH I–II tr.190–194)',
        coreConcept: 'Hiện tại đơn diễn tả thói quen lặp lại, chân lý hiển nhiên, trạng thái bền vững và lịch trình công cộng; Hiện tại tiếp diễn diễn tả việc đang xảy ra quanh thời điểm nói, hành động tạm thời hoặc dự định đã lên lịch. Tuyệt đối cảnh giác với 4 nhóm Động từ trạng thái (Stative verbs) không chia -ing ở nghĩa gốc.',
        classifications: [
            {
                title: '1. Thì Hiện tại đơn (Present Simple) — 4 Cách dùng & Quy tắc ngôi ba số ít',
                detail: '• Công thức: Khẳng định `V1 / V-s/es`; Phủ định `don\'t/doesn\'t + bare V`; Nghi vấn `Do/Does + S + bare V?` (KHÔNG giữ -s/-es sau doesn\'t/does).\n• Quy tắc thêm -s/-es: tận cùng `-o, -s, -x, -z, -ch, -sh` thêm `-es` (goes, watches, passes); phụ âm + `y` đổi `i + es` (carries, tries); nguyên âm + `y` giữ nguyên + `s` (stays, enjoys).\n• 4 Cách dùng: (a) Thói quen / lặp lại với `always, usually, often, sometimes, occasionally, seldom, every day, twice a year`; (b) Chân lý, sự thật hiển nhiên (*The sun rises in the East*; *Rice doesn\'t grow in cold climates*); (c) Nhận thức, cảm giác, tình trạng hiện tại (*Do you see...?*, *I smell something burning*); (d) LỊCH TRÌNH TƯƠNG LAI cố định theo thời gian biểu công cộng (*The train leaves at 11.30*; *What time does the film begin?*; *The new term starts next week*).',
                examples: [
                    { en: 'The train to Hue leaves at 6:30 tomorrow morning, so my sister always gets up at five.', vi: 'Lịch trình tàu cố định ở tương lai vẫn chia Hiện tại đơn ("leaves"), đi kèm thói quen ("gets up").' },
                    { en: 'Water consists of hydrogen and oxygen, and rice does not grow well in freezing climates.', vi: 'Chân lý khoa học dùng Hiện tại đơn; phủ định mượn "does not + bare V".' }
                ]
            },
            {
                title: '2. Thì Hiện tại tiếp diễn (Present Progressive) — 5 Cách dùng & 4 Nhóm Stative Verbs',
                detail: '• 5 Cách dùng: (a) Đang diễn ra ngay lúc nói (`now, right now, at the moment, Look!, Listen!`); (b) Đang diễn ra trong GIAI ĐOẠN HIỆN TẠI dù ngay giây phút nói không làm (*I am reading an interesting book at the moment*; *Susan is writing another book this year*); (c) Kế hoạch tương lai gần đã sắp xếp trước + trạng từ thời gian (*He is coming tomorrow*); (d) Hành động TẠM THỜI trái với thói quen (*I usually go by bike, but this week I am walking*; *working at a shop for six weeks*); (e) Phàn nàn thói quen lặp lại gây khó chịu với `always / continually / constantly` (*He is always losing his keys*).\n• ☆ Lưu ý Stative Verbs (4 nhóm KHÔNG dùng tiếp diễn ở nghĩa trạng thái): Nhận thức (*know, understand, realize, remember, forget, think [cho rằng]*); Tri giác (*see, hear, smell, feel, look*); Tình cảm/Ý muốn (*love, hate, like, want*); Sở hữu/Trạng thái (*be, have [sở hữu], own, belong, seem, contain, consist of*).',
                examples: [
                    { en: 'Normally Hoa rides her bike, but this week she is walking because her bike broke down.', vi: 'Thói quen lâu dài chia Hiện tại đơn ("rides"); việc tạm thời trong tuần này chia Tiếp diễn ("is walking").' },
                    { en: 'My roommate is continually leaving dirty cups in the sink!', vi: '"is continually + V-ing" diễn tả sự bực mình vì thói quen lặp lại quá mức.' }
                ]
            }
        ],
        tables: [
            {
                title: 'Bảng Động từ vừa Tĩnh (Đơn) vừa Động (Tiếp diễn) — ĐỔI NGHĨA khi thêm -ing',
                headers: ['Động từ', 'Nghĩa Trạng thái (Hiện tại đơn)', 'Nghĩa Hành động (Hiện tại tiếp diễn)'],
                rows: [
                    ['think', 'cho rằng, tin rằng (I think you are right)', 'đang suy nghĩ, cân nhắc (I am thinking about my future)'],
                    ['have', 'sở hữu, có (She has two laptops)', 'đang ăn / tắm / họp (We are having lunch)'],
                    ['look', 'trông có vẻ + Adj (He looks tired)', 'đang nhìn chăm chú (He is looking at the chart)'],
                    ['taste / smell', 'có vị / có mùi + Adj (The soup tastes salty)', 'đang nếm / ngửi thử (The chef is tasting the soup)'],
                    ['see', 'nhìn thấy tự nhiên / hiểu (I see what you mean)', 'đang gặp hẹn / tiễn (I am seeing my dentist at 4 p.m.)'],
                    ['weigh / be', 'cân nặng bao nhiêu / bản chất cố định', 'đang đặt lên cân đo / cư xử tạm thời khác thường (He is being silly today)']
                ]
            }
        ],
        vnNotes: [
            'KHÔNG chia tiếp diễn cho "know, belong, own, consist of, contain, need, seem": nói "This book belongs to me" (CẤM *is belonging*).',
            'Trong câu có hai vế tương lai nhưng nói về lịch trình tàu xe/lớp học/giờ chiếu phim, luôn ưu tiên Hiện tại đơn (The conference opens next Monday).',
            'Phân biệt "She is always helpful" (khen tính cách tốt → đơn) với "She is always complaining" (phàn nàn lặp lại → tiếp diễn).'
        ]
    };

    const PERFECT_TENSES_PEDAGOGY = {
        subtitle: 'Hiện tại hoàn thành (6 cách dùng, Been vs Gone, This is the first time) & Hiện tại hoàn thành tiếp diễn (Quá trình vs Kết quả) (MLH III–IV tr.193–197)',
        coreConcept: 'Hiện tại hoàn thành nối quá khứ với hiện tại (không nêu mốc quá khứ cụ thể hoặc hành động kéo dài từ quá khứ tới nay), còn Hiện tại hoàn thành tiếp diễn nhấn mạnh tính LIÊN TỤC không ngừng nghỉ hoặc hành động vừa dứt để lại dấu hiệu rõ ở hiện tại.',
        classifications: [
            {
                title: '1. Thì Hiện tại hoàn thành (Present Perfect) — 6 Cách dùng & Phân biệt Quá khứ đơn',
                detail: '• Công thức: `have / has + V3/ed`. Dùng với `just, recently, lately, already, before, ever, never, yet` (cuối câu phủ định/nghi vấn), `for` (+ độ dài thời gian), `since` (+ mốc bắt đầu), `so far = until now = up to now = up to the present`, và mẫu `It / This / That is the first / second / best / only time + S + have/has + V3`.\n• 6 Cách dùng: (a) Vừa mới xảy ra (*have just seen*); (b) Đã xảy ra trong quá khứ không rõ / không muốn nêu thời gian; (c) Lặp đi lặp lại nhiều lần tính tới hiện tại (*four films so far*); (d) Trải nghiệm tính từ trước tới nay (*Have you ever been to London?* — phân biệt `has been to` đã đi và về rồi ≠ `has gone to` đã đi và hiện vẫn đang ở đó/chưa về); (e) Bắt đầu trong quá khứ kéo dài tới hiện tại (*has lived here for 10 years* — nếu đã dứt hẳn ở quá khứ thì đổi sang Quá khứ đơn *lived there for 10 years [now she lives elsewhere]*); (f) Loan tin mới vừa xảy ra (*There has been an accident!*), NHƯNG khi hỏi đáp tiếp CHI TIẾT thì chuyển ngay về Quá khứ đơn (*How did you do that? ~ I picked up a hot dish*).\n• ☆ Lưu ý: `just, already` chỉ đi với HTHT trong CÂU ĐƠN hoặc bối cảnh hiện tại; nếu câu có ngữ cảnh quá khứ (*He said that... / When I came...*) phải lùi thành Quá khứ hoàn thành (`had just seen / had already done`).',
                examples: [
                    { en: 'Lan isn\'t at home — she has gone to the market; I have been to Hue twice this year.', vi: '"has gone to" = đang ở chợ chưa về; "have been to" = đã từng tới và trở về rồi.' },
                    { en: 'My father has worked at this bank for twelve years, whereas my uncle worked there for five years before retiring.', vi: 'Còn làm đến hiện tại dùng "has worked"; đã nghỉ hẳn trong quá khứ dùng "worked".' }
                ]
            },
            {
                title: '2. Thì Hiện tại hoàn thành tiếp diễn (Present Perfect Progressive) — Quá trình vs Kết quả',
                detail: '• Công thức: `have / has + been + V-ing`.\n• 3 Cách dùng: (a) Hành động bắt đầu ở quá khứ và kéo dài LIÊN TỤC tới tận hiện tại (cần cụm chỉ sự liên tục như *all day, for 20 minutes*: *Tim is still watching TV. He\'s been watching TV all day*); (b) Vừa mới chấm dứt nhưng để lại DẤU HIỆU / KẾT QUẢ rõ rệt ở hiện tại (*I\'ve been swimming. That\'s why my hair is wet*; *Why are your clothes so dirty? What have you been doing?*); (c) Tương đương HTHT với một số động từ kéo dài (*has been playing / has played the piano since she was five*).\n• Ranh giới phân biệt: HTHT tiếp diễn nhấn mạnh SỰ LIÊN TỤC, TÍNH QUÁ TRÌNH (*I\'ve been learning irregular verbs all afternoon*); HTHT đơn nhấn mạnh SỰ HOÀN TẤT, KẾT QUẢ hoặc SỐ LƯỢNG (*I\'ve learnt all my irregular verbs*; *I\'ve written three essays*). Động từ trạng thái (*know, belong, understand*) và câu có `always` (*We\'ve always lived here*) KHÔNG chia tiếp diễn.',
                examples: [
                    { en: 'Why are your hands covered in paint? I have been painting the fence, and I have finished two sides.', vi: 'Hỏi dấu hiệu vừa làm dùng tiếp diễn ("have been painting"); báo kết quả hoàn tất số lượng dùng đơn ("have finished two sides").' }
                ]
            }
        ],
        tables: [
            {
                title: 'Bảng đối chiếu Hiện tại hoàn thành (HTHT) vs Hiện tại hoàn thành tiếp diễn (HTHTTD) vs Quá khứ đơn',
                headers: ['Tiêu chí', 'Hiện tại hoàn thành (have/has V3)', 'HTHT tiếp diễn (have/has been V-ing)', 'Quá khứ đơn (V2/ed)'],
                rows: [
                    ['Trọng tâm', 'Kết quả hoàn tất, số lần / số lượng, trải nghiệm', 'Tính liên tục kéo dài suốt khoảng thời gian, dấu hiệu vừa dứt', 'Hành động đã chấm dứt hẳn ở mốc quá khứ xác định'],
                    ['Dấu hiệu chuẩn', 'already, yet, just, ever, never, 3 times, so far, This is the first time...', 'all morning/day, since/for + hành động liên tục, What have you been doing?', 'yesterday, ago, last week, in 2018, when I was young'],
                    ['Ngoại lệ cần nhớ', 'Dùng cho Stative Verbs (I have known him for years) & với "always"', 'CẤM dùng với Stative Verbs (*have been knowing → SAI*)', 'Dùng kể chi tiết ngay sau câu loan tin mới HTHT']
                ]
            }
        ],
        vnNotes: [
            'Sau "since + Mệnh đề", mệnh đề sau "since" chia Quá khứ đơn (since I moved to Hanoi), mệnh đề chính chia Hiện tại hoàn thành.',
            'Hễ đề bài cho số lượng / số lần cụ thể (read 3 chapters, visited 4 times) hoặc stative verbs (know, own), bắt buộc chọn Hiện tại hoàn thành đơn thay vì tiếp diễn.',
            'Mẫu cố định luôn thi: "This / It is the first (second, only, best) time + S + HAVE/HAS + V3/ed" (tuyệt đối không dùng Hiện tại đơn hoặc will).'
        ]
    };

    const PAST_TENSES_PEDAGOGY = {
        subtitle: 'Quá khứ đơn vs Quá khứ tiếp diễn (6 mẫu When/While, Song song, Stative) & Tách rõ Used to / Would / Be used to (MLH V–VI tr.197–200)',
        coreConcept: 'Quá khứ đơn kể hành động đã hoàn tất tại mốc xác định; Quá khứ tiếp diễn mô tả hành động đang diễn tiến làm nền ở quá khứ hoặc diễn ra đồng thời. Khi ôn thi, cần phân biệt cực rõ ba cấu trúc hay nhầm là "used to + V", "would + V" (thói quen quá khứ chỉ hành động) và "be/get used to + V-ing".',
        classifications: [
            {
                title: '1. Quá khứ đơn (Past Simple) vs Quá khứ tiếp diễn (Past Progressive)',
                detail: '• Quá khứ đơn: `V2/ed` (câu hỏi/phủ định mượn `did / didn\'t + bare V`: *Did you see...?*, CẤM *Did you saw?*). Dùng với *yesterday, ago, last night, in 1995*, chuỗi hành động liên tiếp.\n• Quá khứ tiếp diễn (`was / were + V-ing`): 5 cách dùng chuẩn MLH:\n  (a) Đang diễn ra tại MỘT THỜI ĐIỂM CỤ THỂ quá khứ (*at 6 p.m. last Sunday*; *at this time yesterday*);\n  (b) Kéo dài liên tục suốt MỘT QUÃNG THỜI GIAN quá khứ (*all the afternoon*; *from 3 p.m. to 6 p.m. yesterday*);\n  (c) Hành động đang diễn ra (QKTD) thì có hành động khác cắt ngang (QKĐ) với `when / while` (*When I came, he was sleeping*; *While I was working, I hurt my back*);\n  (d) Hai hay nhiều hành động diễn ra SONG SONG cùng lúc (*Yesterday I was cooking while my sister was washing the dishes*);\n  (e) Thói quen quá khứ gây bực mình với `always` (*He was always ringing me up*).\n• ☆ Lưu ý: Động từ nhận thức/tri giác/sở hữu (*hear, see, feel, know, want*) KHÔNG chia QKTD (*When the students heard the bell, they left* — CẤM *were hearing*).',
                examples: [
                    { en: 'At 8 p.m. yesterday, I was reviewing notes while my brother was practicing the guitar.', vi: 'Mốc giờ cụ thể quá khứ + 2 việc diễn ra song song đều chia Quá khứ tiếp diễn.' },
                    { en: 'When the students heard the alarm, they quickly gathered in the courtyard.', vi: '"hear" là động từ tri giác nên không chia *were hearing* dù xảy ra tại một thời điểm.' }
                ]
            },
            {
                title: '2. Phân biệt chuẩn xác USED TO + V vs WOULD + V vs BE / GET USED TO + V-ING',
                detail: '• `used to + bare V`: diễn tả cả THÓI QUEN hành động LẪN TRẠNG THÁI tồn tại trong quá khứ nay không còn (*I used to live in a village*; *used to smoke*). Phủ định/nghi vấn phổ biến dùng `did`: *didn\'t use to* / *Did you use to...?*.\n• `would + bare V`: chỉ dùng diễn tả THÓI QUEN HÀNH ĐỘNG lặp lại trong quá khứ (nhớ khung cảnh cũ: *When I was a child, I would sing folk songs*), TUYỆT ĐỐI KHÔNG dùng `would` cho động từ chỉ trạng thái (*I would live in Hue* → SAI!).\n• `be / get used to + Danh từ / V-ing`: quen với / đang trở nên quen với việc gì ở bất kỳ thì nào (vì "to" là giới từ).',
                examples: [
                    { en: 'When Grandma was young, she used to live near the river and would walk along the bank every dusk.', vi: 'Trạng thái "live" dùng "used to"; hành động lặp "walk" có thể dùng cả "would" và "used to".' },
                    { en: 'After one semester, Lan got used to waking up early and riding to the lab.', vi: '"get used to + V-ing" diễn tả quá trình làm quen với thói quen mới.' }
                ]
            }
        ],
        tables: [
            {
                title: 'Bảng đối chiếu Used to + V vs Would + V vs Be/Get used to + V-ing',
                headers: ['Cấu trúc', 'Nghĩa & Điều kiện dùng', 'Ví dụ đúng & Lỗi sai cần tránh'],
                rows: [
                    ['used to + V_inf', 'Thói quen HOẶC trạng thái cũ (live, be, have) nay đã chấm dứt', 'There used to be an old cinema here. (Did you use to play chess?)'],
                    ['would + V_inf', 'CHỈ thói quen HÀNH ĐỘNG lặp lại khi hồi tưởng (KHÔNG dùng cho trạng thái)', 'Every summer we would swim in the lake. (CẤM *There would be a cinema*)'],
                    ['be / get used to + N / V-ing', 'Đã quen / dần quen với việc gì ("to" là giới từ, chia mọi thì)', 'He is used to driving in heavy city traffic.']
                ]
            }
        ],
        vnNotes: [
            'Phân biệt câu có mốc giờ quá khứ: "yesterday" → Quá khứ đơn; nhưng "at 9 p.m. yesterday / from 7 to 9 yesterday / at this time last week" → Quá khứ tiếp diễn.',
            'Cảnh giác động từ bất quy tắc dễ nhầm khi bỏ `did`: câu hỏi/phủ định phải trả V về nguyên mẫu ("Did she write?" — KHÔNG viết *"Did she wrote?"*).',
            'Nhớ không dùng "used to" khi câu nêu rõ SỐ LẦN hay khoảng thời gian cụ thể đã kết thúc (We visited Paris four times — CẤM *used to visit*).'
        ]
    };

    const PAST_PERFECT_TOPIC = {
        slug: 'past-perfect-tenses',
        insertAfterSlug: 'past-tenses',
        categorySlug: 'verb-tenses',
        title: 'Quá khứ hoàn thành & QK hoàn thành tiếp diễn',
        targetTags: ['Chuẩn SGK · MLH', 'TOEIC · VSTEP'],
        level: '500-750',
        description: 'Làm chủ trọn vẹn cặp thì Tiền quá khứ: Quá khứ hoàn thành (had + V3/ed) và Quá khứ hoàn thành tiếp diễn (had been + V-ing) cùng các cấu trúc before/after, by the time, hardly...when, no sooner...than.',
        goldenRule: {
            title: 'Quy tắc vàng Tiền quá khứ (Thứ tự trước – sau trong quá khứ):',
            formulas: [
                'Quá khứ hoàn thành (Past Perfect): S + had + V3/ed (hành động xảy ra TRƯỚC một mốc hoặc hành động quá khứ khác)',
                'Quá khứ hoàn thành tiếp diễn (Past Perfect Continuous): S + had + been + V-ing (nhấn mạnh quá trình kéo dài LIÊN TỤC trước mốc quá khứ)',
                'Mệnh đề đi kèm: By the time + QKĐ, QKHT | Before + QKĐ, QKHT | After + QKHT, QKĐ'
            ],
            note: 'Chỉ dùng Quá khứ hoàn thành khi CẦN làm rõ hành động A xảy ra trước hành động B trong quá khứ; nếu các hành động kể nối tiếp tự nhiên theo thứ tự thời gian cùng một chuỗi, chỉ cần dùng Quá khứ đơn.'
        },
        quickTips: [
            'After + [QKHT], [QKĐ] ↔ Before / By the time + [QKĐ], [QKHT].',
            'Hardly / Scarcely + had + S + V3 + WHEN + S + V2/ed ↔ No sooner + had + S + V3 + THAN + S + V2/ed.',
            'Thấy "for + khoảng thời gian" cộng thêm kết quả còn vương lại ở quá khứ ("The ground was wet because it had been raining") → chọn had been + V-ing.'
        ],
        mentalModel: {
            explanation: 'Xác định hai sự kiện quá khứ (hoặc 1 mốc quá khứ): việc nào xảy ra trước đó đẩy lùi về vùng Tiền quá khứ (had V3 hoặc had been V-ing).',
            flowSteps: [
                { step: 1, label: 'Tìm mốc neo quá khứ', action: 'Tìm mệnh đề Quá khứ đơn hoặc mốc "before 1975 / by last Monday".' },
                { step: 2, label: 'Xét thứ tự trước – sau', action: 'Việc hoàn tất TRƯỚC mốc quá khứ đó → had + V3/ed.' },
                { step: 3, label: 'Xét tính liên tục / dấu hiệu', action: 'Nhấn mạnh kéo dài liên tục tính đến mốc quá khứ (for 15 minutes, all morning) → had been + V-ing.' }
            ]
        },
        quickFormulas: [
            { id: 'qf_pp_1', formula: 'By the time + S + V2/ed, S + had (already) + V3/ed' },
            { id: 'qf_pp_2', formula: 'Hardly had + S + V3 + when + S + V2/ed | No sooner had + S + V3 + than + S + V2/ed' }
        ],
        usageComparison: {
            leftBox: {
                title: 'Quá khứ hoàn thành (had + V3/ed)',
                items: [
                    'Hoàn tất trước 1 mốc quá khứ: We had lived in Hue before 1975.',
                    'Xảy ra trước 1 hành động quá khứ khác: When I got up, my father had already left.',
                    'Kéo dài tới 1 mốc quá khứ: By the time I met you, I had worked there for 5 years.',
                    'Câu đảo ngữ vừa mới... thì: Hardly had he arrived when it rained.'
                ],
                note: 'Lùi thì trong câu tường thuật & câu điều kiện loại 3 (If I had known...).'
            },
            rightBox: {
                title: 'QK hoàn thành tiếp diễn (had been + V-ing)',
                items: [
                    'Hành động kéo dài liên tục trong quá khứ: I found the calculator; I\'d been looking for it for ages.',
                    'Nhấn mạnh quá trình liên tục TỚI mốc quá khứ: When we came in, the teacher had been explaining for 15 minutes.',
                    'Giải thích dấu hiệu vật lý trong quá khứ: Was the ground wet? Had it been raining?',
                    'Ví dụ nối tiếp: He had been living in Ohio for a long time before he moved to Florida.'
                ],
                note: 'Không chia V-ing cho Stative verbs (know, own, belong) hoặc khi nhấn mạnh con số hoàn tất ("had written 3 reports").'
            }
        },
        traps: [
            {
                id: 1,
                title: 'Bẫy nhầm ngược chiều After vs Before / By the time',
                explanation: '"After" giới thiệu hành động xảy ra TRƯỚC nên đi với had + V3; ngược lại "Before" và "By the time" giới thiệu hành động xảy ra SAU nên đi với Quá khứ đơn (vế còn lại mới chia had + V3).',
                wrongExample: 'Before the train had left, we reached the platform two minutes too late.',
                rightExample: 'By the time we reached the platform, the train had already left.'
            },
            {
                id: 2,
                title: 'Bẫy ghép sai cặp Hardly...than hoặc No sooner...when',
                explanation: 'Cấu trúc đảo ngữ luôn khóa cứng theo cặp: "Hardly / Scarcely ... WHEN" và "No sooner ... THAN". Không đảo lộn giữa "when" và "than".',
                wrongExample: 'No sooner had the bell rung when every candidate put down their pen.',
                rightExample: 'No sooner had the bell rung than every candidate put down their pen.'
            }
        ],
        examples: [
            { id: 1, sentenceEn: 'By the time we entered the hall, the speaker had already introduced two charts.', sentenceVi: 'Việc giới thiệu diễn ra trước lúc bước vào → "had already introduced".' },
            { id: 2, sentenceEn: 'Lan felt exhausted because she had been revising grammar notes for three hours.', sentenceVi: 'Giải thích trạng thái mệt ở quá khứ bởi hành động kéo dài liên tục trước đó → "had been revising".' }
        ],
        pedagogy: {
            subtitle: 'Thì Quá khứ hoàn thành (had V3) & Thì Quá khứ hoàn thành tiếp diễn (had been V-ing) (Chương 2 MLH mục VII–VIII tr.200–201)',
            coreConcept: 'Bộ đôi Tiền quá khứ đóng vai trò "quá khứ của quá khứ": Quá khứ hoàn thành (had + V3/ed) đánh dấu sự việc hoàn tất trước một mốc quá khứ, còn Quá khứ hoàn thành tiếp diễn (had been + V-ing) nhấn mạnh quá trình liên tục vắt ngang tới mốc quá khứ hoặc nguyên nhân dẫn đến hậu quả ở quá khứ.',
            classifications: [
                {
                    title: '1. Thì Quá khứ hoàn thành / Tiền quá khứ (The Past Perfect — had + V3/ed)',
                    detail: '• Công thức: (+) `S + had + V3`; (-) `S + hadn\'t + V3`; (?) `Had + S + V3?`.\n• 3 Cách dùng chuẩn MLH: (a) Xảy ra và kết thúc TRƯỚC một mốc thời gian quá khứ (*We had lived in Hue before 1975*; *I had turned off my TV before 9 o\'clock last night*); (b) Xảy ra TRƯỚC một hành động quá khứ khác (*When I got up this morning, my father had already left*; *After the children had finished their homework, they went to bed*); (c) Kéo dài liên tục tới một thời điểm trong quá khứ (*By the time I met you, I had worked in that company for five years*).\n• Mở rộng sang câu tường thuật (lùi thì từ QKĐ/HTHT), điều kiện loại 3 & câu ước quá khứ (`wish / If only`).',
                    examples: [
                        { en: 'After the committee had reviewed every budget line, they approved the repair plan.', vi: 'Hành động xảy ra trước sau chữ "After" chia "had reviewed"; hành động sau chia "approved".' },
                        { en: 'The house was dusty because nobody had cleaned it for several weeks.', vi: 'Tình trạng "was dusty" ở quá khứ là kết quả của việc không dọn suốt nhiều tuần trước đó.' }
                    ]
                },
                {
                    title: '2. Thì Quá khứ hoàn thành tiếp diễn (The Past Perfect Progressive — had been + V-ing)',
                    detail: '• Công thức: (+) `S + had + been + V-ing`; (-) `S + hadn\'t + been + V-ing`; (?) `Had + S + been + V-ing?`.\n• 2 Cách dùng chuẩn MLH: (a) Hành động xảy ra liên tục trong một khoảng thời gian trong quá khứ và giải thích dấu hiệu ở quá khứ (*I found the calculator. I\'d been looking for it for ages*; *Was the ground wet? Had it been raining?* — *She was tired because she had been working very hard*); (b) Hành động bắt đầu trước một mốc quá khứ và kéo dài LIÊN TỤC tới tận thời điểm quá khứ đó (*When we came into class, the teacher had been explaining for 15 minutes*; *He had been living in Ohio for a long time before he moved to Florida*).',
                    examples: [
                        { en: 'When we stepped into the studio, the musicians had been rehearsing for nearly forty minutes.', vi: 'Hành động bắt đầu trước lúc bước vào và vẫn kéo dài liên tục suốt 40 phút → "had been rehearsing".' },
                        { en: 'Tom rubbed his sore eyes because he had been staring at the screen all afternoon.', vi: 'Nguyên nhân liên tục ("all afternoon") dẫn tới hệ quả ở quá khứ ("rubbed his eyes") dùng QKHTTD.' }
                    ]
                }
            ],
            tables: [
                {
                    title: 'Bảng đối chiếu QKĐ vs QKHT vs QKHTTD trong câu có 2 mệnh đề quá khứ',
                    headers: ['Cặp liên từ / Ngữ cảnh', 'Vế hành động TRƯỚC', 'Vế hành động SAU / Mốc quá khứ'],
                    rows: [
                        ['Before / By the time + [QKĐ]', 'S + had (already) + V3/ed', 'Before + S + V2/ed / By 2010'],
                        ['After + [QKHT]', 'After + S + had + V3/ed', 'S + V2/ed'],
                        ['Hardly / Scarcely ... when & No sooner ... than', 'Hardly had S + V3 / No sooner had S + V3', 'when + S + V2/ed / than + S + V2/ed'],
                        ['Nhấn mạnh quá trình liên tục + for / all day', 'S + had been + V-ing (+ for 2 hours)', 'when + S + V2/ed (hoặc trạng thái mệt/ướt lúc quá khứ)']
                    ]
                }
            ],
            vnNotes: [
                'Trong bài viết kể chuyện, không lạm dụng "had V3" nếu chỉ có một mốc quá khứ đơn lẻ không đối chiếu sự kiện trước-sau.',
                'Luôn nhớ lùi về Quá khứ hoàn thành với câu tường thuật có `already / just` nếu động từ tường thuật ở quá khứ ("He said he had just seen her").',
                'Với cấu trúc đảo ngữ `Hardly / No sooner` ở quá khứ, vế đảo ngữ dùng `had + S + V3`, vế sau luôn chia Quá khứ đơn (`V2/ed`).'
            ]
        },
        questions: [
            { q: 'By the time we arrived at the harbor, the morning ferry _______ for the island.', options: ['A. already left', 'B. has already left', 'C. had already left', 'D. was leaving'], ans: 'C. had already left', explain: 'Cấu trúc "By the time + QKĐ (arrived), QKHT (had already left)" → C.', tier: 1 },
            { q: 'After the guests _______ dinner, they walked together along the riverside.', options: ['A. finish', 'B. have finished', 'C. had finished', 'D. would finish'], ans: 'C. had finished', explain: 'Sau "After" là hành động hoàn tất trước một hành động quá khứ ("walked") nên chia Quá khứ hoàn thành → C.', tier: 1 },
            { q: 'Mai\'s eyes looked red yesterday evening because she _______ onions in the kitchen.', options: ['A. had been slicing', 'B. sliced', 'C. has been slicing', 'D. was sliced'], ans: 'A. had been slicing', explain: 'Dấu hiệu quá khứ ("looked red") giải thích bởi hành động liên tục vừa làm trước đó → "had been slicing".', tier: 1 },
            { q: 'I finally found my lost library card yesterday; I _______ for it for nearly two weeks!', options: ['A. have been looking', 'B. had been looking', 'C. looked', 'D. am looking'], ans: 'B. had been looking', explain: 'Hành động tìm kiếm kéo dài suốt hai tuần tính tới thời điểm tìm thấy ở quá khứ → "had been looking".', tier: 2 },
            { q: 'We _______ in Hue for eight years before our family moved south to Da Nang in 2015.', options: ['A. have lived', 'B. were living', 'C. had lived', 'D. live'], ans: 'C. had lived', explain: 'Mốc trước hành động quá khứ ("before... moved in 2015") → Quá khứ hoàn thành "had lived".', tier: 2 },
            { q: 'When the bell rang at noon, the students _______ on the science project for nearly three hours.', options: ['A. had been working', 'B. have worked', 'C. work', 'D. are working'], ans: 'A. had been working', explain: 'Hành động kéo dài liên tục suốt 3 tiếng tính đến mốc quá khứ ("When the bell rang") → "had been working".', tier: 2 },
            { q: 'Hardly had the train pulled out of the station _______ heavy rain began tapping on the windows.', options: ['A. than', 'B. when', 'C. while', 'D. before than'], ans: 'B. when', explain: 'Cấu trúc cố định: "Hardly / Scarcely + had + S + V3 + WHEN + S + V2/ed" → B.', tier: 2 },
            { q: 'No sooner _______ the technician repaired the projector than the seminar slides appeared on screen.', options: ['A. did', 'B. has', 'C. had', 'D. was'], ans: 'C. had', explain: 'Đảo ngữ "No sooner + had + S + V3 + than + S + V2/ed" (có sẵn "repaired" là V3 nên đảo "had") → C.', tier: 3 },
            { q: 'The old house looked spotless; someone _______ the wooden floors all morning before the inspector arrived.', options: ['A. had been polishing', 'B. has been polishing', 'C. had polished been', 'D. polishes'], ans: 'A. had been polishing', explain: 'Nhấn mạnh hành động kéo dài "all morning" ngay trước mốc quá khứ "arrived" → "had been polishing".', tier: 3 },
            { q: 'Although Linh was exhausted when she finished the marathon, she remembered she _______ nearly ten kilometers that day already.', options: ['A. has been training', 'B. had trained', 'C. was trained', 'D. trains'], ans: 'B. had trained', explain: 'Con số quãng đường đã hoàn tất trước mốc quá khứ ("remembered ... already") ưu tiên Quá khứ hoàn thành đơn → B.', tier: 3 }
        ]
    };

    const FUTURE_TENSES_PEDAGOGY = {
        subtitle: 'Will / Shall vs Be going to (5 sắc thái) & Bảng 5 Cách diễn đạt Tương lai (HTĐ, HTTD, Be to V, Be about to V) (MLH IX & Ghi chú tr.201–207)',
        coreConcept: 'Tiếng Anh không chỉ có "will" cho tương lai mà phân tầng theo mức độ chắc chắn và sự chuẩn bị: "will" cho quyết định TỨC THỜI lúc nói hoặc dự đoán cá nhân; "be going to" cho dự định ĐÃ SẮP TÍNH trước hoặc dự đoán có BẰNG CHỨNG ngay trước mắt; Hiện tại tiếp diễn cho lịch hẹn cá nhân; Hiện tại đơn cho thời gian biểu cố định; "be about to V" cho sự việc sắp xảy ra ngay tích tắc.',
        classifications: [
            {
                title: '1. So sánh Will / Shall vs Be going to (Quyết định & Dự đoán)',
                detail: '• Quyết định: Dùng `will` cho quyết định bộc phát NGAY LÚC ĐANG NÓI (*There\'s a postbox over there. I\'ll post these letters*; *OK, I\'ll do it tomorrow* — KHÔNG dùng *going to* cho việc mới nảy ra). Dùng `be going to` cho quyết định ĐÃ TRÙ TÍNH TỪ TRƯỚC (*I\'m going out. I\'m going to post these letters*).\n• Dự đoán: Dùng `will` cho dự đoán dựa trên quan điểm/kinh nghiệm cá nhân (*I think the exam will be easy*; *One day people will travel to Mars*). Dùng `be going to` khi có DẤU HIỆU / BẰNG CHỨNG RÕ RÀNG ở hiện tại (*Look out! We are going to crash!* *How pale she is — she is going to faint*; *There isn\'t a cloud in the sky. It\'s going to be lovely*).\n• Chú ý `shall`: Chỉ đi với `I / We` trong văn trang trọng hoặc đề nghị/gợi ý (`Shall I carry your bag?`; `Shall we go out for dinner?`); tiếng Anh Mỹ ít dùng `shall` để nói thì tương lai.',
                examples: [
                    { en: 'Look at those heavy dark clouds — it is going to rain! ~ Really? Then I will grab an umbrella right now.', vi: 'Bằng chứng trước mắt ("dark clouds") dùng "is going to rain"; quyết định tức thì ngay lúc nói dùng "will grab".' },
                    { en: 'Shall we take the shuttle bus, or will you call a taxi?', vi: 'Lời rủ/gợi ý ngôi "we" dùng "Shall we...?".' }
                ]
            },
            {
                title: '2. 3 Hình thức Tương lai khác chuẩn Mai Lan Hương (HTTD, HTĐ & Be (about) to V)',
                detail: '• Hiện tại tiếp diễn (tương lai gần): nói về SẮP XẾP CÁ NHÂN có thời gian/địa điểm (*What are you doing on Saturday evening? ~ I\'m playing tennis*). Lưu ý tránh ghép `be going to go / come` bằng cách dùng thẳng `are going / is coming` (*My brother is coming this weekend*).\n• Hiện tại đơn (lịch trình công cộng): tàu xe, hội nghị, khóa học (*The conference only lasts three days*; *I start my new job tomorrow*; *The train leaves at 5*).\n• `Be + to-infinitive` (văn báo chí / mệnh lệnh chính thức): *The President is to visit Nigeria next month*; *We are to get a 10% wage rise in June*.\n• `Be about + to-infinitive` (sắp sửa ngay tích tắc): *The plane is at the end of the runway. It is about to take off*.',
                examples: [
                    { en: 'Look! The orchestra has taken its seats and the concert is about to begin.', vi: '"is about to + bare V" diễn tả việc sắp xảy ra ngay trước mắt trong vài giây tới.' }
                ]
            }
        ],
        tables: [
            {
                title: 'Bảng 5 Cách diễn đạt Tương lai chuẩn Mai Lan Hương (tr.201–207)',
                headers: ['Cấu trúc', 'Sắc thái sử dụng', 'Ví dụ điển hình'],
                rows: [
                    ['will + V_inf', 'Quyết định tức thì, lời hứa, đe dọa, yêu cầu, dự đoán theo suy nghĩ (think/hope/expect)', 'The phone is ringing — I\'ll get it!'],
                    ['be going to + V_inf', 'Dự định ĐÃ tính từ trước hoặc dự đoán có DẤU HIỆU hiện tại', 'I\'ve bought paint. I\'m going to paint the wall. / Look at those clouds!'],
                    ['am/is/are + V-ing', 'Lịch hẹn cá nhân đã chốt ngày giờ/nơi chốn (ưu tiên cho động từ go/come)', 'We are having a study meeting at 7 p.m. tomorrow.'],
                    ['Present Simple (V1/s/es)', 'Thời gian biểu cố định (tàu, bay, khóa học, hội nghị)', 'The summer semester starts on September 5th.'],
                    ['be to V / be about to V', 'Kế hoạch chính thức (tin tức) / Sắp xảy ra ngay tức khắc', 'The delegates are to meet tomorrow. / Hurry, the bus is about to leave!']
                ]
            }
        ],
        vnNotes: [
            'Tuyệt đối KHÔNG dùng "will" sau các liên từ chỉ thời gian (`when, as soon as, before, after, until`) và điều kiện (`if, unless`); thay bằng Hiện tại đơn.',
            'Tránh viết rườm rà "going to go" hoặc "going to come" — dùng thẳng "am going / is coming" + trạng từ tương lai.',
            'Thấy dấu hiệu giác quan tại thời điểm nói ("Look!", "Listen!", "The sky is dark", "He looks pale") → ưu tiên "be going to", không dùng "will".'
        ]
    };

    const FUTURE_PERF_CONT_TOPIC = {
        slug: 'future-perfect-continuous-tenses',
        insertAfterSlug: 'future-tenses',
        categorySlug: 'verb-tenses',
        title: 'Tương lai tiếp diễn, TL hoàn thành & TL HTTD',
        targetTags: ['Chuẩn SGK · MLH', 'TOEIC · VSTEP'],
        level: '500-750',
        description: 'Bao phủ trọn vẹn 3 thì Tương lai nâng cao: Tương lai tiếp diễn (will be V-ing), Tương lai hoàn thành (will have V3) và Tương lai hoàn thành tiếp diễn (will have been V-ing) kèm dấu hiệu by / this time next week.',
        goldenRule: {
            title: 'Quy tắc vàng 3 thì Tương lai nâng cao (Mốc tương lai):',
            formulas: [
                'Tương lai tiếp diễn: S + will + be + V-ing (ĐANG diễn ra tại một thời điểm / khoảng tương lai)',
                'Tương lai hoàn thành: S + will + have + V3/ed (ĐÃ hoàn tất TRƯỚC một mốc hoặc việc khác ở tương lai — "by + mốc")',
                'Tương lai hoàn thành tiếp diễn: S + will + have + been + V-ing (ĐÃ kéo dài LIÊN TỤC tính đến mốc tương lai — "by + mốc ... for + khoảng")'
            ],
            note: 'Bẫy mệnh đề thời gian: KHÔNG bao giờ dùng "will have V3" sau "when / after / by the time"; trong mệnh đề phụ đó phải thay bằng Hiện tại hoàn thành ("When I have finished my homework, I\'ll go with you").'
        },
        quickTips: [
            'Thấy "at this time next week / at 10 a.m. tomorrow / between 7 and 8 tonight" → will be + V-ing.',
            'Thấy "by July next year / by the end of this month / by the time + HTĐ" (nhấn mạnh HOÀN TẤT) → will have + V3.',
            'Thấy "by [mốc tương lai] + ... + FOR [khoảng thời gian]" (nhấn mạnh ĐỘ DÀI LIÊN TỤC) → will have been + V-ing.'
        ],
        mentalModel: {
            explanation: 'Xác định bạn đang đứng tại một mốc tương lai cụ thể và quan sát hành động so với mốc đó: ĐANG diễn ra (be V-ing), ĐÃ XONG trước mốc (have V3), hay ĐÃ KÉO DÀI LIÊN TỤC chạm tới mốc (have been V-ing).',
            flowSteps: [
                { step: 1, label: 'Đang xảy ra đúng điểm / khung giờ tương lai?', action: 'At 10 tomorrow / This time next Sunday → will be + V-ing.' },
                { step: 2, label: 'Có giới từ "by + mốc tương lai" để chốt hoàn tất?', action: 'By next week / By the time you return → will have + V3/ed.' },
                { step: 3, label: 'Có thêm độ dài "for + khoảng thời gian" nhấn mạnh liên tục?', action: 'By March 15th ... for 6 years → will have been + V-ing.' }
            ]
        },
        quickFormulas: [
            { id: 'qf_fpc_1', formula: 'By + [mốc tương lai] / By the time + [HTĐ], S + will have + V3/ed' },
            { id: 'qf_fpc_2', formula: 'By + [mốc tương lai], S + will have been + V-ing + for + [khoảng thời gian]' }
        ],
        usageComparison: {
            leftBox: {
                title: 'Tương lai tiếp diễn vs Tương lai hoàn thành',
                items: [
                    'Tương lai tiếp diễn (will be V-ing): tại mốc tương lai hành động VẪN ĐANG DIỄN RA (This time next week I\'ll be lying on the beach; At 10 tomorrow Sally will be working).',
                    'Việc tương lai đang diễn ra thì việc khác xen vào: The band will be playing when the President enters.',
                    'Hỏi lịch sự về kế hoạch người khác: Will you be working this weekend?',
                    'Tương lai hoàn thành (will have V3): tại mốc tương lai hành động ĐÃ XONG HẲN (They will have built the bridge by July next year).'
                ],
                note: 'Chú ý động từ ở mệnh đề sau "when / by the time" chỉ tương lai LUÔN chia Hiện tại đơn hoặc Hiện tại hoàn thành, không chứa "will".'
            },
            rightBox: {
                title: 'Tương lai hoàn thành tiếp diễn (will have been + V-ing)',
                items: [
                    'Đo tổng thời gian kéo dài LIÊN TỤC chạm tới 1 mốc tương lai: By March 15th, I\'ll have been working here for 6 years.',
                    'Tính tới lúc một hành động tương lai xảy ra: They\'ll have been playing tennis for an hour when he comes.',
                    'Không dùng V-ing cho Stative verbs: đến sang năm sẽ quen biết 10 năm → "will have known each other" (KHÔNG *will have been knowing*).',
                    'Khi nhấn mạnh số lượng sản phẩm hoàn thành → quay về "will have V3" (will have written 5 reports by Friday).'
                ],
                note: 'Cặp "for + khoảng" đi cùng "by + mốc tương lai" là tín hiệu đặc trưng nhất của nhóm hoàn thành tương lai.'
            }
        },
        traps: [
            {
                id: 1,
                title: 'Bẫy dùng "will have V3" ngay trong mệnh đề thời gian (when / after / before)',
                explanation: 'Theo quy tắc sách MLH tr.204, Tương lai hoàn thành không đứng trong mệnh đề trạng ngữ chỉ thời gian; phải dùng Hiện tại hoàn thành để thay thế.',
                wrongExample: 'I will go out with you as soon as I will have finished my essay.',
                rightExample: 'I will go out with you as soon as I have finished my essay.'
            },
            {
                id: 2,
                title: 'Bẫy nhầm At [giờ] tomorrow (đang diễn ra) với By [giờ] tomorrow (đã xong)',
                explanation: '"At 8 p.m. tomorrow" chỉ đúng khoảnh khắc đang làm việc (will be V-ing); còn "By 8 p.m. tomorrow" nghĩa là muộn nhất tới 8 giờ đã làm xong (will have V3).',
                wrongExample: 'Don\'t call at 7 p.m. tonight — we will have eaten dinner then.',
                rightExample: 'Don\'t call at 7 p.m. tonight — we will be having dinner then.'
            }
        ],
        examples: [
            { id: 1, sentenceEn: 'At this time tomorrow, our class will be touring Hoi An Ancient Town.', sentenceVi: 'Đang diễn ra đúng vào khung giờ này ngày mai → Tương lai tiếp diễn "will be touring".' },
            { id: 2, sentenceEn: 'By next June, Mr. Hung will have been teaching English at this school for twenty years.', sentenceVi: 'Mốc "By next June" kết hợp khoảng kéo dài liên tục "for twenty years" → "will have been teaching".' }
        ],
        pedagogy: {
            subtitle: 'Thì Tương lai tiếp diễn, Tương lai hoàn thành & Tương lai hoàn thành tiếp diễn (Chương 2 MLH mục X–XII tr.203–205)',
            coreConcept: 'Bộ 3 thì Tương lai nâng cao giúp bạn định vị chính xác tiến độ của sự việc so với một mốc thời gian trong tương lai: đang diễn ra (will be V-ing), đã hoàn tất trước mốc đó (will have V3), hoặc đã diễn ra liên tục tính đến mốc đó (will have been V-ing).',
            classifications: [
                {
                    title: '1. Thì Tương lai tiếp diễn (Future Progressive — will/shall + be + V-ing)',
                    detail: '• 5 Cách dùng chuẩn MLH: (a) Đang diễn ra tại một thời điểm / khoảng cụ thể ở tương lai (*This time next week I\'ll be lying on the beach*; *Don\'t phone between 7 and 8. We\'ll be having dinner then*); (b) Đang diễn ra trong tương lai thì hành động khác xen vào (*The band will be playing when the President enters*; *When Tom gets home, I\'ll be sleeping*); (c) Hành động kéo dài liên tục suốt một quãng tương lai (*He\'ll be working all day tomorrow*); (d) Một phần trong kế hoạch/thời gian biểu (*The party will be starting at ten*; *I\'ll be seeing Sally tonight*); (e) Hỏi LỊCH SỰ về kế hoạch riêng của ai (*Will you be working this weekend?*).',
                    examples: [
                        { en: 'Please don\'t call between 8 and 9 tonight because we will be watching the live debate.', vi: 'Khung giờ cụ thể tương lai ("between 8 and 9 tonight") → "will be watching".' },
                        { en: 'Will you be using the printer this afternoon? I need to print ten handouts.', vi: 'Câu hỏi lịch sự thăm dò lịch làm việc tương lai dùng "Will you be V-ing?".' }
                    ]
                },
                {
                    title: '2. Thì Tương lai hoàn thành (Future Perfect) & Tương lai hoàn thành tiếp diễn (Future Perfect Progressive)',
                    detail: '• Tương lai hoàn thành (`will + have + V3`): (a) Hoàn tất TRƯỚC một mốc hoặc hành động khác trong tương lai (*They will have built that house by July next year*; *When you come back, she will have finished college*); (b) Kéo dài tới một mốc tương lai (*By the end of this month, they will have lived here for 4 years*). ☆ Lưu ý: KHÔNG dùng thì này trong mệnh đề thời gian (*when I have finished*, CẤM *when I\'ll have finished*).\n• Tương lai hoàn thành tiếp diễn (`will + have + been + V-ing`): nhấn mạnh hành động xảy ra và KÉO DÀI LIÊN TỤC tới một mốc tương lai (*By March 15th, I\'ll have been working for this company for 6 years*; *They\'ll have been playing tennis for an hour when he comes*).',
                    examples: [
                        { en: 'By the time the train arrives in Da Nang, we will have read two full chapters.', vi: 'Hoàn tất trước một hành động tương lai có "By the time + HTĐ" → "will have read".' },
                        { en: 'By next September, our club will have been organizing weekly English talks for five years.', vi: 'Nhấn mạnh hoạt động kéo dài liên tục tới mốc tương lai + "for 5 years" → "will have been organizing".' }
                    ]
                }
            ],
            tables: [
                {
                    title: 'Bảng phân biệt Nhanh 3 thì Tương lai nâng cao qua Dấu hiệu thời gian',
                    headers: ['Thì', 'Công thức khẳng định', 'Dấu hiệu nhận biết chuẩn MLH'],
                    rows: [
                        ['Tương lai tiếp diễn', 'S + will be + V-ing', 'at [giờ] tomorrow, at this time next week/month, between 7 and 8 tonight, all day tomorrow'],
                        ['Tương lai hoàn thành', 'S + will have + V3/ed', 'by then, by next June, by the end of this year, by the time + HTĐ (nhấn hoàn tất/số lượng)'],
                        ['TL hoàn thành tiếp diễn', 'S + will have been + V-ing', 'by [mốc tương lai] ... for [khoảng thời gian] (nhấn quá trình liên tục không ngắt)']
                    ]
                }
            ],
            vnNotes: [
                'Phân biệt sắc bén "At 9 p.m. tomorrow" (đang làm việc đó → will be V-ing) với "By 9 p.m. tomorrow" (đã làm xong trước 9h → will have V3).',
                'Mệnh đề đi sau "by the time / when / as soon as" chỉ tương lai luôn chia Hiện tại đơn hoặc Hiện tại hoàn thành, KHÔNG chứa "will".',
                'Nếu động từ thuộc nhóm trạng thái (*know, belong, understand*) hoặc câu nêu rõ số sản phẩm ("10 pages", "3 houses"), luôn dùng "will have V3" thay vì "will have been V-ing".'
            ]
        },
        questions: [
            { q: 'At this time next Saturday, our whole family _______ along the coastal road in Nha Trang.', options: ['A. will drive', 'B. will be driving', 'C. will have driven', 'D. is driven'], ans: 'B. will be driving', explain: 'Mốc cụ thể trong tương lai ("At this time next Saturday") chỉ hành động đang diễn ra → "will be driving".', tier: 1 },
            { q: 'By the end of this month, the construction team _______ the new pedestrian bridge.', options: ['A. will be finishing', 'B. finishes', 'C. will have finished', 'D. has finished'], ans: 'C. will have finished', explain: 'Cụm "By the end of this month" chỉ hành động hoàn tất trước mốc tương lai → "will have finished".', tier: 1 },
            { q: 'Please don\'t phone between 7 and 8 tonight; we _______ dinner with our grandparents then.', options: ['A. will be having', 'B. will have had', 'C. have', 'D. had'], ans: 'A. will be having', explain: 'Khoảng thời gian đang diễn ra ở tương lai ("between 7 and 8 tonight") → Tương lai tiếp diễn "will be having".', tier: 1 },
            { q: 'By March 15th next year, Linh _______ as a research assistant at this institute for six years.', options: ['A. will work', 'B. is working', 'C. will have been working', 'D. has worked'], ans: 'C. will have been working', explain: 'Mốc "By March 15th next year" kết hợp khoảng kéo dài liên tục "for six years" → "will have been working".', tier: 2 },
            { q: 'When Tom arrives at midnight tonight, everyone in the house _______ soundly.', options: ['A. will be sleeping', 'B. will have slept', 'C. sleeps', 'D. slept'], ans: 'A. will be sleeping', explain: 'Hành động đang diễn ra ở tương lai khi một việc khác xen vào ("when Tom arrives") → "will be sleeping".', tier: 2 },
            { q: 'I will lend you this handbook right away as soon as I _______ reading the last chapter.', options: ['A. will have finished', 'B. have finished', 'C. finished', 'D. am going to finish'], ans: 'B. have finished', explain: 'Trong mệnh đề trạng ngữ chỉ thời gian ("as soon as"), dùng Hiện tại hoàn thành thay cho Tương lai hoàn thành → "have finished".', tier: 2 },
            { q: '_______ past the post office on your way to campus this afternoon? Could you drop off this parcel?', options: ['A. Will you have walked', 'B. Do you walk', 'C. Will you be walking', 'D. Have you walked'], ans: 'C. Will you be walking', explain: 'Hỏi lịch sự về lịch trình/kế hoạch sắp tới của người khác để nhờ vả dùng Tương lai tiếp diễn → "Will you be walking".', tier: 2 },
            { q: 'By the time the guest speaker reaches the airport, the welcome banner _______ on the main hall wall.', options: ['A. will have been hung', 'B. will be hanging', 'C. has hung', 'D. is hung'], ans: 'A. will have been hung', explain: '"By the time + HTĐ (reaches)" kết hợp nghĩa bị động của tấm băng-rôn → Tương lai hoàn thành bị động "will have been hung".', tier: 3 },
            { q: 'They _______ tennis for nearly an hour by the time Coach Nam arrives at the court.', options: ['A. will have been playing', 'B. will play', 'C. played', 'D. are playing'], ans: 'A. will have been playing', explain: 'Nhấn mạnh độ dài liên tục ("for nearly an hour") tính đến một hành động tương lai ("by the time + arrives") → "will have been playing".', tier: 3 },
            { q: 'Next October, our parents _______ each other for exactly thirty years — since their first college autumn.', options: ['A. will have been knowing', 'B. will have known', 'C. will be knowing', 'D. know'], ans: 'B. will have known', explain: '"know" là Stative verb không chia tiếp diễn nên dù nhấn mạnh 30 năm tới mốc tương lai vẫn phải dùng Tương lai hoàn thành đơn → "will have known".', tier: 3 }
        ]
    };

    const SPELLING_ENDINGS_PEDAGOGY = {
        subtitle: '4 quy tắc thêm -ed / -ing (Gấp đôi CVC, Ngoại lệ y/w/x, -ie → y) & 3 cách phát âm -ed + Nhóm tính từ ngoại lệ /ɪd/ (MLH XIII–XIV tr.207–208)',
        coreConcept: 'Lỗi chính tả -ed/-ing hay gặp nhất là quên xét trọng âm của động từ 2 âm tiết (prefer → preferred [nhấn âm 2 → gấp đôi] ≠ visit / open → visited / opened [nhấn âm 1 → KHÔNG gấp đôi]) và gấp đôi nhầm phụ âm y, w, x (fix → fixed, plow → plowed). Với phát âm, bên cạnh quy tắc /ɪd/ sau âm /t, d/, cần thuộc nhóm tính từ đuôi -ed luôn đọc /ɪd/.',
        classifications: [
            {
                title: '1. 4 Quy tắc Chính tả thêm -ed và -ing chuẩn Mai Lan Hương (tr.207)',
                detail: '1) Tận cùng bằng `-e`: thêm `-d` với quá khứ (*hoped, decided*); bỏ `e` thêm `-ing` (*taking, driving*). NGOẠI LỆ: tận cùng `-ee` giữ nguyên (`see → seeing, agree → agreeing`); tận cùng `-ie` đổi `ie → y` trước `-ing` (`die → dying, lie → lying, tie → tying`).\n2) Quy tắc Gấp đôi phụ âm (1 âm tiết CVC HOẶC 2 âm tiết trọng âm rơi vào âm tiết CUỐI): `stop → stopped/stopping`, `plan → planned/planning`, `prefer → preferred/preferring`, `control → controlled/controlling`. NGOẠI LỆ KHÔNG BAO GIỜ gấp đôi `y, w, x` (`plow → plowed`, `fix → fixed`, `play → played`, `stay → staying`).\n3) KHÔNG gấp đôi khi kết thúc bằng 2 phụ âm (`work → worked`), 2 nguyên âm + 1 phụ âm (`rain → rained`), hoặc động từ 2 âm tiết nhấn ÂM ĐẦU (`visit → visited`, `open → opened`). (Chú ý từ tận cùng `-ic` thêm `k` trước `-ed/-ing`: `picnic → picnicked / picnicking`).\n4) Tận cùng phụ âm + `y`: thêm `-ed` đổi `y → ied` (`hurry → hurried`, `study → studied`), nhưng thêm `-ing` GIỮ NGUYÊN `y` (`trying, replying`). Nguyên âm + `y` giữ nguyên cả hai (`enjoyed, enjoying`).',
                examples: [
                    { en: 'While lying on the grass, we agreed to cancel the trip because it had rained and our plans were controlled by traffic.', vi: 'Chú ý "lie → lying", "agree → agreeing", "rain → rained" (2 nguyên âm) và "control → controlled" (nhấn âm 2).' }
                ]
            },
            {
                title: '2. Quy tắc Phát âm -ed & -s/-es + Ngoại lệ Tính từ -ed đọc /ɪd/ (tr.208)',
                detail: '• Phát âm đuôi `-ed`: (1) `/ɪd/` sau âm tận cùng `/t/` hoặc `/d/` (*ended, started, decided, invited*); (2) `/t/` sau âm vô thanh `/θ, p, f, s, ʃ, tʃ, k/` (*stopped, passed, laughed, looked, watched, finished*); (3) `/d/` sau các nguyên âm và phụ âm hữu thanh còn lại (*tried, cleaned, robbed, played, used*).\n• NGOẠI LỆ ĐỀ THI HAY BẪY — Tính từ tận cùng `-ed` LUÔN ĐỌC `/ɪd/` dù không kết thúc bằng /t, d/: `aged` (cao tuổi), `learned` (uyên bác), `naked`, `wicked`, `blessed`, `beloved`, `crooked`, `dogged`, `rugged`, `ragged`, `sacred`, `wretched`.\n• Phát âm đuôi `-s / -es`: (1) `/ɪz/` sau âm xuýt `/s, z, ʃ, ʒ, tʃ, dʒ/` (*watches, washes, buzzes, loses, edges*); (2) `/s/` sau âm vô thanh `/t, p, k, f, θ/` (*stops, sits, looks, laughs*); (3) `/z/` sau nguyên âm và âm hữu thanh còn lại (*hides, knows, sees, travels*).',
                examples: [
                    { en: 'The learned professor smiled at the beloved old stories, though he stopped and looked around twice.', vi: '"learned, beloved" (tính từ ngoại lệ) đọc /ɪd/; "smiled" đọc /d/; "stopped, looked" đọc /t/.' }
                ]
            }
        ],
        tables: [
            {
                title: 'Bảng Ngoại lệ Phát âm -ed (/ɪd/) & So sánh Trọng âm Chính tả',
                headers: ['Nhóm quy tắc', 'Danh sách từ & Ví dụ chuẩn', 'Lỗi hay mắc'],
                rows: [
                    ['Tính từ ngoại lệ đọc /ɪd/', 'aged (lão thành), learned (uyên bác), naked, wicked, blessed, beloved, crooked, rugged, sacred, wretched', 'Đọc nhầm /d/ hoặc /t/ như động từ thường'],
                    ['2 âm tiết: Nhấn âm 2 vs Nhấn âm 1', 'prefer → preferred | control → controlled | occur → occurred ≠ visit → visited | open → opened | happen → happened', 'Gấp đôi nhầm *visitted* hoặc quên gấp đôi *prefered*'],
                    ['Không bao giờ gấp đôi y, w, x / Thêm k sau -ic', 'fix → fixed, plow → plowed, play → played | picnic → picnicking, traffic → trafficking', 'Viết nhầm *fixxed* hoặc thiếu k ở *picnicing*']
                ]
            }
        ],
        vnNotes: [
            'Luôn xét ÂM CUỐI khi phát âm chứ không nhìn mặt chữ: "laughed" viết chữ -gh nhưng đọc âm cuối /f/ (vô thanh) → đuôi -ed đọc là /t/; "used" kết thúc bằng âm /z/ (hữu thanh) → đọc /d/.',
            'Nhóm từ "naked, wicked, sacred, learned (adj), aged (adj), beloved" luôn là câu ăn điểm 0.2 trong đề thi Ngữ âm THPT & VSTEP.',
            'Đuôi `-ing` KHÔNG bao giờ bỏ `y` (*studying*, *lying*, *dying*); riêng hai từ dễ nhầm là `travel`: Anh-Anh viết `travelled / travelling`, Anh-Mỹ viết `traveled / traveling` đều đúng.'
        ]
    };

    const SEQUENCE_OF_TENSES_PEDAGOGY = {
        subtitle: '2 Bảng Phối hợp thì chuẩn MLH: (I) Mệnh đề chính – phụ & (II) Mệnh đề trạng ngữ chỉ thời gian (tr.226–227)',
        coreConcept: 'Khi câu có từ hai mệnh đề trở lên, thì của mệnh đề phụ phải tương hợp với thì của mệnh đề chính. Hai quy luật tối quan trọng nhất: (1) Mệnh đề chính ở Quá khứ thì mệnh đề phụ lùi vào hệ Quá khứ (TRỪ khi nói về chân lý bất biến); (2) Mệnh đề trạng ngữ chỉ thời gian TUYỆT ĐỐI KHÔNG chia tương lai "will" mà luôn dùng các thì Hiện tại.',
        classifications: [
            {
                title: '1. Bảng I: Phối hợp giữa Mệnh đề Chính (Main) & Mệnh đề Phụ (Subordinate)',
                detail: '• Chính ở Hiện tại đơn / Tương lai đơn → Phụ có thể dùng: Hiện tại (đơn/tiếp diễn/hoàn thành), Tương lai đơn / `be going to`, hoặc Quá khứ đơn (khi nêu mốc thời gian xác định quá khứ: *She says she was born in 1980*; *She will think that I have taken her book*).\n• Chính ở Quá khứ đơn → Phụ lùi về: Quá khứ đơn (*knew... was*), Quá khứ tiếp diễn (*thought... was cooking*), Quá khứ hoàn thành (*saw... had made*), Tương lai trong quá khứ `would + V` / `was/were going to + V` (*thought... would rain*). NGOẠI LỆ DUY NHẤT: khi vế phụ diễn tả CHÂN LÝ, SỰ THẬT HIỂN NHIÊN hay THÓI QUEN HIỆN TẠI thì vẫn giữ Hiện tại đơn (*My teacher said that the moon circles the earth every 28 days*).\n• Chính ở Hiện tại hoàn thành → Phụ thường chia Hiện tại đơn (*I have forgotten what he looks like*); Chính ở Quá khứ hoàn thành → Phụ chia Quá khứ đơn (*They had done all that was necessary*).',
                examples: [
                    { en: 'Our physics teacher explained that light travels faster than sound.', vi: 'Chân lý vật lý bất biến ("light travels") giữ Hiện tại đơn dù động từ dẫn là quá khứ ("explained").' },
                    { en: 'Tom promised that he would return the book as soon as he arrived back in Hanoi.', vi: 'Chính ở Quá khứ ("promised") → tương lai lùi thành "would return" và thời gian dùng "arrived".' }
                ]
            },
            {
                title: '2. Bảng II: Phối hợp Mệnh đề Chính & Mệnh đề Trạng ngữ chỉ Thời gian',
                detail: 'Mệnh đề thời gian mở đầu bằng `when, while, whenever, as, before, after, as soon as, till/until, just as, since, no sooner...than, hardly...when, as long as, once, by the time`:\n• Chính là Hiện tại → Thời gian là Hiện tại (*He never goes home before he has finished his work*; *I often read while I am waiting*).\n• Chính là Quá khứ → Thời gian là các thì Quá khứ (*It was raining when I got there*; *By the time I arrived, they had already left*; *He had no sooner arrived than he was asked to leave*).\n• Chính là Tương lai → Thời gian BẮT BUỘC chia Hiện tại (Hiện tại đơn hoặc Hiện tại hoàn thành nhấn mạnh xong trước): *Wait here until I come back*; *After she graduates, she will get a job*; *By the time he comes, we will have already left*; *On Sunday I will be lying on the beach while you are studying*.\n• Quy tắc đặc biệt với `SINCE`: `[HTHT] + since + [QKĐ]` (*I have worked here since I graduated in 2020*).',
                examples: [
                    { en: 'By the time he arrives tonight, we will have cooked dinner; yesterday, by the time he arrived, we had already eaten.', vi: 'Cùng "by the time": vế tương lai dùng HTĐ + TLHT; vế quá khứ dùng QKĐ + QKHT.' },
                    { en: 'She will give you a call as soon as she has checked in at the hotel.', vi: 'Mệnh đề thời gian tương lai ("as soon as") dùng HTĐ hoặc HTHT ("has checked"), KHÔNG dùng "will".' }
                ]
            }
        ],
        tables: [
            {
                title: 'Bảng Phối hợp thì tổng quát chuẩn Mai Lan Hương (Main Clause ↔ Subordinate / Time Clause)',
                headers: ['Mệnh đề Chính (Main Clause)', 'Mệnh đề Phụ thông thường (that / wh-)', 'Mệnh đề Trạng ngữ Thời gian (when / until / by the time...)'],
                rows: [
                    ['Hiện tại (đơn / HTHT)', 'Hiện tại / Tương lai / QKĐ (nếu có mốc cụ thể)', 'Các thì Hiện tại (HTĐ, HTTD, HTHT)'],
                    ['Quá khứ đơn (V2/ed)', 'Quá khứ (Đơn / TD / HT) / would + V / was going to V (Trừ chân lý giữ HTĐ)', 'Các thì Quá khứ (QKĐ, QKTD, QKHT)'],
                    ['Tương lai (will / be going to / TLHT / TLTD)', 'Hiện tại / Tương lai / HTHT', 'BẮT BUỘC các thì Hiện tại (HTĐ / HTTD / HTHT — CẤM dùng will!)'],
                    ['HTHT (since) + ...', 'Hiện tại đơn', 'QKĐ ngay sau "since" (since he moved here)']
                ]
            }
        ],
        vnNotes: [
            'Mẹo ăn điểm nhanh nhất với mệnh đề `when / while / after / before / as soon as / until / by the time`: gạch ngay mọi đáp án có chứa `will / would` (nếu không phải câu gián tiếp/đề nghị)!',
            'So sánh kỹ cặp "by the time": đi với Hiện tại đơn (arrives) → vế kia chia Tương lai hoàn thành (will have V3); đi với Quá khứ đơn (arrived) → vế kia chia Quá khứ hoàn thành (had V3).',
            'Với `since` là liên từ thời gian nối 2 mệnh đề: mệnh đề CHỨA `since` luôn ở Quá khứ đơn (mốc bắt đầu), mệnh đề còn lại chia Hiện tại hoàn thành.'
        ]
    };

    const STAGE6_FILL_BLANK = {
        'Các thì hiện tại': [
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHIA THÌ HIỆN TẠI TIẾP DIỄN VỚI ALWAYS ĐỂ PHÀN NÀN',
                q: 'My careless roommate _______ (always / leave) wet towels on the wooden chair.',
                ans: 'is always leaving',
                acceptedAnswers: ['is always leaving'],
                explain: 'Dùng Hiện tại tiếp diễn + "always" để phàn nàn về một thói quen lặp đi lặp lại gây khó chịu → "is always leaving".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHIA ĐỘNG TỪ TRẠNG THÁI (BELONG — KHÔNG CHIA TIẾP DIỄN)',
                q: 'Please leave that dictionary on the top shelf; it _______ (belong) to our English club.',
                ans: 'belongs',
                acceptedAnswers: ['belongs'],
                explain: '"belong" là động từ trạng thái sở hữu không bao giờ chia tiếp diễn (*is belonging* sai) → "belongs".'
            }
        ],
        'Các thì hoàn thành': [
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHIA HIỆN TẠI HOÀN THÀNH TIẾP DIỄN NHẤN MẠNH TÍNH LIÊN TỤC',
                q: 'Your clothes are soaked! _______ you _______ (walk) in the heavy rain without an umbrella? (Điền cụm từ đầy đủ: Have ... been walking)',
                ans: 'Have you been walking',
                acceptedAnswers: ['have you been walking'],
                explain: 'Dấu hiệu rõ ở hiện tại ("clothes are soaked") do hành động kéo dài vừa chấm dứt → Hiện tại hoàn thành tiếp diễn "Have you been walking".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'ĐIỀN SINCE HOẶC FOR ĐÚNG TRƯỚC CỤM MỐC THỜI GIAN',
                q: 'Our grandfather has kept this handwritten grammar notebook _______ he was a college student.',
                ans: 'since',
                acceptedAnswers: ['since'],
                explain: 'Phía sau là mệnh đề chỉ MỘT MỐC BẮT ĐẦU trong quá khứ ("he was a college student") nên dùng "since".'
            }
        ],
        'Các thì quá khứ': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'CHIA QUÁ KHỨ TIẾP DIỄN CHO HAI HÀNH ĐỘNG SONG SONG (WHILE)',
                q: 'Yesterday at 8 p.m., Dad was reading the news while my sister and I _______ (review) flashcards.',
                ans: 'were reviewing',
                acceptedAnswers: ['were reviewing'],
                explain: 'Mốc giờ quá khứ + hai hành động diễn ra song song nối bằng "while" → chủ ngữ số nhiều "my sister and I" chia "were reviewing".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHIA ĐỘNG TỪ TRI GIÁC Ở QUÁ KHỨ (CHÚ Ý KHÔNG CHIA TIẾP DIỄN)',
                q: 'When the audience _______ (hear) the sudden thunder outside, nobody left their seats.',
                ans: 'heard',
                acceptedAnswers: ['heard'],
                explain: '"hear" là động từ tri giác không chia dạng tiếp diễn (*was hearing* sai) → chia Quá khứ đơn "heard".'
            }
        ],
        'Quá khứ hoàn thành & QK hoàn thành tiếp diễn': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'CHIA THÌ QUÁ KHỨ HOÀN THÀNH (HAD + V3) TRƯỚC MỘT MỐC QUÁ KHỨ',
                q: 'When I got home yesterday evening, my parents _______ (already / finish) watering the garden.',
                ans: 'had already finished',
                acceptedAnswers: ['had already finished'],
                explain: 'Hành động tưới vườn xảy ra hoàn tất TRƯỚC lúc "got home" → chia Quá khứ hoàn thành "had already finished".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHIA THÌ QUÁ KHỨ HOÀN THÀNH TIẾP DIỄN (HAD BEEN + V-ING)',
                q: 'Looked out and saw puddles everywhere — it _______ (rain) steadily for hours before sunrise.',
                ans: 'had been raining',
                acceptedAnswers: ['had been raining'],
                explain: 'Dấu hiệu vũng nước ở quá khứ cùng "for hours before sunrise" nhấn mạnh quá trình liên tục → "had been raining".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHIA ĐỘNG TỪ VỚI ĐẢO NGỮ NO SOONER ... THAN',
                q: 'No sooner _______ (have) the bell rung than the runners dashed across the starting line.',
                ans: 'had',
                acceptedAnswers: ['had'],
                explain: 'Mẫu đảo ngữ tiền quá khứ "No sooner + HAD + S + V3 + than + S + V2/ed" → "had".'
            },
            {
                type: 'fill_blank',
                tier: 3,
                instruction: 'HOÀN THÀNH ĐỘNG TỪ NHẤN MẠNH LIÊN TỤC TRƯỚC MỘT HÀNH ĐỘNG QUÁ KHỨ',
                q: 'Before Ms. Lan moved to Can Tho in 2021, she _______ (teach) literature in Quang Nam for twelve years.',
                ans: 'had been teaching',
                acceptedAnswers: ['had been teaching', 'had taught'],
                explain: 'Khoảng thời gian kéo dài "for twelve years" tính đến mốc quá khứ "moved in 2021" → "had been teaching" (hoặc "had taught").'
            }
        ],
        'Các thì tương lai': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'CHIA WILL CHO QUYẾT ĐỊNH NGAY LÚC NÓI',
                q: 'Somebody is knocking at the front door. ~ Hold on, I _______ (open) it right now!',
                ans: 'will open',
                acceptedAnswers: ['will open', '\'ll open'],
                explain: 'Quyết định phát sinh ngay tại thời điểm nói (không dự định từ trước) bắt buộc dùng "will open".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'HOÀN THÀNH CẤU TRÚC SẮP XẢY RA NGAY TỨC KHẮC (BE ABOUT TO)',
                q: 'Please fasten your seat belts; the plane is at the runway and is about _______ (take) off.',
                ans: 'to take',
                acceptedAnswers: ['to take'],
                explain: 'Cấu trúc "be about + to-infinitive" diễn tả hành động sắp sửa diễn ra ngay lập tức → "to take".'
            }
        ],
        'Tương lai tiếp diễn, TL hoàn thành & TL HTTD': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'CHIA TƯƠNG LAI TIẾP DIỄN (WILL BE + V-ING)',
                q: 'This time next Sunday morning, we _______ (cycle) along the quiet pine road in Da Lat.',
                ans: 'will be cycling',
                acceptedAnswers: ['will be cycling'],
                explain: 'Thời điểm xác định tương lai ("This time next Sunday morning") chỉ việc đang diễn ra → "will be cycling".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHIA TƯƠNG LAI HOÀN THÀNH (WILL HAVE + V3)',
                q: 'By next August, the builders _______ (complete) the new science wing at our high school.',
                ans: 'will have completed',
                acceptedAnswers: ['will have completed'],
                explain: 'Giới từ "By + mốc tương lai" ("By next August") yêu cầu thì Tương lai hoàn thành → "will have completed".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHIA TƯƠNG LAI HOÀN THÀNH TIẾP DIỄN (WILL HAVE BEEN + V-ING)',
                q: 'By the end of December, Mr. Tuan _______ (manage) this bookstore for exactly fifteen years.',
                ans: 'will have been managing',
                acceptedAnswers: ['will have been managing'],
                explain: 'Mốc "By the end of December" đi kèm khoảng thời gian liên tục "for fifteen years" → "will have been managing".'
            },
            {
                type: 'fill_blank',
                tier: 3,
                instruction: 'BẪY MỆNH ĐỀ THỜI GIAN TƯƠNG LAI (KHÔNG DÙNG WILL HAVE V3)',
                q: 'We will celebrate together after everyone _______ (submit) their final research reports tomorrow.',
                ans: 'has submitted',
                acceptedAnswers: ['has submitted', 'submits'],
                explain: 'Trong mệnh đề trạng ngữ chỉ thời gian ("after"), KHÔNG dùng Tương lai hoàn thành hay will — dùng Hiện tại hoàn thành "has submitted" (hoặc "submits").'
            }
        ],
        'Quy tắc thêm đuôi -s/-es/-ed/-ing & Phát âm đuôi': [
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'GÕ DẠNG V-ING ĐÚNG CHÍNH TẢ CỦA ĐỘNG TỪ TẬN CÙNG -IC ("PICNIC")',
                q: 'Gõ dạng V-ing đúng chính tả của động từ "picnic" (đi dã ngoại): _______',
                ans: 'picnicking',
                acceptedAnswers: ['picnicking'],
                explain: 'Động từ tận cùng bằng "-ic" (picnic, mimic, panic, traffic) phải thêm chữ "k" trước khi gắn -ed / -ing → "picnicking".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'GÕ DẠNG V-ING CỦA ĐỘNG TỪ TẬN CÙNG HAI CHỮ E ("AGREE")',
                q: 'Gõ dạng V-ing đúng chính tả của động từ "agree": _______',
                ans: 'agreeing',
                acceptedAnswers: ['agreeing'],
                explain: 'Động từ tận cùng bằng "-ee" (see, agree, flee) GIỮ NGUYÊN hai chữ e trước khi thêm -ing → "agreeing".'
            },
            {
                type: 'fill_blank',
                tier: 3,
                instruction: 'CHIA QUÁ KHỨ ĐƠN ĐỘNG TỪ TẬN CÙNG -IC TRONG NGỮ CẢNH KINH DOANH',
                q: 'Several retail investors _______ (panic) briefly when the quarterly market index dropped before noon.',
                ans: 'panicked',
                acceptedAnswers: ['panicked'],
                explain: 'Động từ tận cùng bằng "-ic" (panic, mimic, traffic, picnic) phải thêm chữ "k" trước khi thêm -ed để giữ âm /k/ → "panicked".'
            },
            {
                type: 'fill_blank',
                tier: 3,
                instruction: 'CHIA V-ING GẤP ĐÔI PHỤ ÂM CUỐI Ở ĐỘNG TỪ 2 ÂM TIẾT NHẤN ÂM 2 ("OCCUR")',
                q: 'Management reviewed every safety incident _______ (occur) in the central distribution warehouse during August.',
                ans: 'occurring',
                acceptedAnswers: ['occurring'],
                explain: '"occur" có 2 âm tiết và trọng âm rơi vào âm tiết 2 (/əˈkɜːr/) kết thúc bằng 1 nguyên âm + 1 phụ âm → gấp đôi "r" thành "occurring".'
            }
        ],
        'Sự phối hợp thì (Sequence of Tenses)': [
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'NGOẠI LỆ CHÂN LÝ KHOA HỌC KHI MỆNH ĐỀ CHÍNH Ở QUÁ KHỨ',
                q: 'Our geography teacher told us that the Earth _______ (revolve) around the Sun once a year.',
                ans: 'revolves',
                acceptedAnswers: ['revolves'],
                explain: 'Dù động từ dẫn "told" ở Quá khứ, vế sau là CHÂN LÝ VĨNH CỬU nên giữ nguyên Hiện tại đơn → "revolves".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'PHỐI HỢP THÌ TRONG CÂU TƯỜNG THUẬT CÓ "ALREADY"',
                q: 'When the tutor checked at 5 p.m., Mai proudly said she _______ (already / complete) all three worksheets.',
                ans: 'had already completed',
                acceptedAnswers: ['had already completed'],
                explain: 'Trong ngữ cảnh tường thuật quá khứ ("said"), động từ cùng trạng từ "already" lùi về Quá khứ hoàn thành → "had already completed".'
            }
        ]
    };

    window.registerGrammarChapter({
        extraTopics: [PAST_PERFECT_TOPIC, FUTURE_PERF_CONT_TOPIC],
        pedagogyBySlug: {
            'present-tenses': PRESENT_TENSES_PEDAGOGY,
            'perfect-tenses': PERFECT_TENSES_PEDAGOGY,
            'past-tenses': PAST_TENSES_PEDAGOGY,
            'past-perfect-tenses': PAST_PERFECT_TOPIC.pedagogy,
            'future-tenses': FUTURE_TENSES_PEDAGOGY,
            'future-perfect-continuous-tenses': FUTURE_PERF_CONT_TOPIC.pedagogy,
            'spelling-pronunciation-endings': SPELLING_ENDINGS_PEDAGOGY,
            'sequence-of-tenses': SEQUENCE_OF_TENSES_PEDAGOGY
        },
        fillBlankBank: STAGE6_FILL_BLANK
    });
})();
