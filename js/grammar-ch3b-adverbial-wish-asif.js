/**
 * CHƯƠNG 3B: TÁCH BẠCH CỤM TỪ & MỆNH ĐỀ TRẠNG NGỮ (MỤC ĐÍCH – KẾT QUẢ – NGUYÊN NHÂN; TƯƠNG PHẢN – NHƯỢNG BỘ; THỜI GIAN & CÁCH THỨC)
 * VÀ HỆ THỐNG GIẢ ĐỊNH WISH / IF ONLY / AS IF / AS THOUGH / IT'S HIGH TIME / WOULD RATHER
 * Biên soạn đầy đủ từng tiểu mục, bảng đối chiếu, danh sách cần nhớ và bài tập 3 bậc theo chuẩn Mai Lan Hương (tr.235–260).
 */
(function () {
    'use strict';

    if (typeof window.registerGrammarChapter !== 'function') return;

    const PURPOSE_REASON_RESULT_TOPIC = {
        slug: 'clauses-purpose-reason-result',
        insertAfterSlug: 'adverbial-clauses',
        categorySlug: 'clauses',
        title: 'Mục đích, Kết quả & Nguyên nhân (So/Such, Too/Enough, Due to)',
        targetTags: ['Chuẩn SGK · MLH', 'TOEIC · VSTEP'],
        level: '500-750',
        description: 'Làm chủ trọn bộ Cụm từ vs Mệnh đề chỉ Mục đích (in order not to / so that), Kết quả (too/enough, so adj a N that, such...that, đảo ngữ so) và Nguyên nhân (because/as/since/in that vs due to/owing to).',
        goldenRule: {
            title: 'Quy tắc vàng Cụm từ (+ V / N) vs Mệnh đề (+ S + V):',
            formulas: [
                'Mục đích: to / in order (not) to / so as (not) to + V_inf ↔ so that / in order that + S + can/could/will/would/may/might + V',
                'Kết quả: so + adj/adv (+ that) | so + adj + a/an + N_ít (+ that) | such + (a/an) + (adj) + N (+ that) ↔ too...to / enough...to',
                'Nguyên nhân: because / since / as / seeing that / now that / in that (+ S + V) ↔ because of / due to / owing to (+ N/V-ing)'
            ],
            note: 'Cấm dùng "not to V" đứng trơ cho mục đích phủ định (phải dùng "in order NOT to V" hoặc "so as NOT to V"), và CẤM bỏ tân ngữ lặp "it/them" ở cuối cấu trúc too...to / enough...to.'
        },
        quickTips: [
            'Công dụng chung của đồ vật dùng to V / for V-ing ("used to cut / for cutting"), nhưng HÀNH ĐỘNG CỤ THỂ bắt buộc to V ("I used this knife to cut bread", CẤM *for cutting*).',
            '"so + adj + a/an + N đếm được số ít" (so hot a day, so interesting a book) = "such + a/an + adj + N"; còn N số nhiều hoặc không đếm được dùng "so many/much/few/little" vs "such a lot of".',
            'Sau danh từ không đếm được như "weather, luck, concern, advice" với SUCH TUYỆT ĐỐI KHÔNG chèn "a/an" (*such lovely weather*, CẤM *such a lovely weather*).'
        ],
        mentalModel: {
            explanation: 'Xác định quan hệ logic (Mục đích → để làm gì; Kết quả → quá đến nỗi; Nguyên nhân → bởi vì) rồi đếm thành phần phía sau: Cụm N/V-ing chọn giới từ/cụm V, còn Mệnh đề S+V chọn liên từ.',
            flowSteps: [
                { step: 1, label: 'Kiểm tra cùng chủ ngữ hay khác chủ ngữ', action: 'Mục đích cùng S dùng in order (not) to V; khác S dùng "for + O + to V" hoặc "so that + S + modal V".' },
                { step: 2, label: 'Soi chữ sau SO / SUCH', action: 'Chữ đứng ngay sau là Adj/Adv/many/much/few/little → SO; đứng sau là cụm (a/an) + Adj + N → SUCH.' },
                { step: 3, label: 'Soi Nguyên nhân Cụm từ vs Mệnh đề', action: 'Bắt đầu cụm N/V-ing → because of / due to / owing to; có S + V → because / since / as / in that.' }
            ]
        },
        quickFormulas: [
            { id: 'qf_prr_1', formula: 'Đảo ngữ Kết quả: So + adj/adv + V + S + that... (So terrible was the storm that roofs were ripped off)' },
            { id: 'qf_prr_2', formula: 'Mệnh đề Nguyên nhân: ", for + S + V" (sau dấu phẩy, không đứng đầu câu) | "in that / inasmuch as + S + V" (bởi lẽ)' }
        ],
        usageComparison: {
            leftBox: {
                title: 'Cụm từ & Mệnh đề Mục đích / Kết quả',
                items: [
                    'Mục đích phủ định: in order not to / so as not to + V (KHÔNG viết *not to miss*)',
                    'Mục đích khác chủ ngữ: I left the door unlocked so that Harry could get in (= for Harry to get in)',
                    'Kết quả cụm danh từ số ít: so + adj + a/an + N_ít + that = such + a/an + adj + N + that',
                    'Lượng từ đi với SO vs SUCH: so many/much/few/little + N ↔ such a lot of + N'
                ],
                note: 'So sánh "too + adj/adv + (for sb) + to V" (quá... không thể) vs "adj/adv + enough + (for sb) + to V" (đủ... để có thể).'
            },
            rightBox: {
                title: 'Nguyên nhân & Bẫy hay mất điểm',
                items: [
                    'Because (nhấn lý do mới) vs Since / As / Seeing that (lý do người nghe đã biết)',
                    'Now (that) = vì giờ đây đã...; For (đứng sau dấu phẩy): The days are short, for it is December.',
                    'Cụm N/V-ing: due to / owing to / because of (rút gọn cùng S: stayed home because of being sick)',
                    'Tuyệt đối không viết: *Because he was tired, SO he slept* (bỏ "so" hoặc bỏ "because")'
                ],
                note: 'Cặp viết lại câu hay thi: It is such a heavy box that we can\'t lift it = The box is too heavy for us to lift (BỎ "it"!).'
            }
        },
        traps: [
            {
                id: 1,
                title: 'Bẫy dùng "for + V-ing" thay "to-V" cho một hành động cụ thể',
                explanation: 'Dùng "for + V-ing" chỉ công dụng chung của đồ vật (used for cutting bread), nhưng khi nói hành động cụ thể đã thực hiện với đồ vật đó phải dùng "to + V".',
                wrongExample: 'She carefully used a sharp pair of scissors for cutting the silk ribbon.',
                rightExample: 'She carefully used a sharp pair of scissors to cut the silk ribbon.'
            },
            {
                id: 2,
                title: 'Bẫy đặt mạo từ "a/an" sau SUCH với danh từ không đếm được / số nhiều & để dư "it"',
                explanation: 'Với "weather, news, furniture, shoes", cấm đặt "a/an" sau "such"; và trong cấu trúc "too...to / enough...to", bỏ tân ngữ trùng chủ ngữ ở cuối.',
                wrongExample: 'It was such a terrible weather that the box became too wet for us to carry it.',
                rightExample: 'It was such terrible weather that the box became too wet for us to carry.'
            }
        ],
        examples: [
            { id: 1, sentenceEn: 'He whispered in order not to wake the sleeping child, and spoke clearly enough for everyone to follow.', sentenceVi: 'Mục đích phủ định "in order not to + V" và kết quả "adv + enough + for sb + to V".' },
            { id: 2, sentenceEn: 'It was so hot a day (= such a hot day) that most tourists stayed indoors due to the heat.', sentenceVi: '"so hot a day" = "such a hot day"; nguyên nhân + cụm danh từ dùng "due to".' }
        ],
        pedagogy: {
            subtitle: 'Hệ thống trọn vẹn Cụm từ & Mệnh đề chỉ Mục đích (tr.239–242), Kết quả (tr.243–247) & Nguyên nhân (tr.248–250 MLH)',
            coreConcept: 'Ba nhóm quan hệ nhân quả phổ biến nhất trong tiếng Anh là Mục đích (làm A để đạt B), Kết quả (A quá mức dẫn đến B) và Nguyên nhân (B xảy ra vì A). Chìa khóa phân biệt không bao giờ sai là kiểm tra phần đứng sau chỗ trống: Cụm danh từ / V-ing dùng giới từ hoặc cụm nguyên mẫu; Mệnh đề đủ S + V dùng liên từ.',
            classifications: [
                {
                    title: '1. Cụm từ & Mệnh đề chỉ Mục đích (Purpose — tr.239–240)',
                    detail: '• Cụm từ cùng chủ ngữ: `to V`, `in order to V`, `so as to V`; dạng phủ định bắt buộc dùng `in order not to V` hoặc `so as not to V` (*hurrying in order not to miss the bus* — CẤM *not to miss* đơn lẻ, trừ câu tương phản *not to complain, but to apologize*).\n• `for + N / V-ing` vs `to V`: `for + N` chỉ mục đích đi lấy/làm gì (*went to the store for some bread*); `for + V-ing` chỉ công dụng chung của máy móc/đồ vật (*used for cutting*), NHƯNG với một hành động cụ thể phải dùng `to V` (*used this knife to cut bread*).\n• Khác chủ ngữ: dùng `for + Object + to V` (*left the door unlocked for Harry to get in*) hoặc Mệnh đề `so that / in order that + S + will/can/may [hiện tại] hoặc would/could/might [quá khứ] + bare V` (có thể dùng HTĐ mang nghĩa tương lai: *Send it express so that she gets it*; văn nói được phép bỏ `that` sau `so`, nhưng KHÔNG bỏ sau `in order`).',
                    examples: [
                        { en: 'We left the side gate open so that Grandma could walk in easily (= for Grandma to walk in easily).', vi: 'Hai chủ ngữ khác nhau dùng "so that + S + could V" hoặc cụm "for + O + to V".' }
                    ]
                },
                {
                    title: '2. Cụm từ & Mệnh đề chỉ Kết quả (Result — tr.243–244)',
                    detail: '• Cụm từ: `too + adj/adv + (for O) + to V` (*too short to play*; *too hot for me to drink*); `adj/adv + enough + (for O) + to V` hoặc `enough + Noun + to V` (*old enough to do*; *enough money to go*). Đứng một mình khi nghĩa rõ (*if you haven\'t got enough*). Lưu ý `too many / too much + N`.\n• Mệnh đề: `so + adj/adv + that`; `so many/few + plural N + that`; `so much/little + uncountable N + that`; mẫu nâng cao **`so + adj + a/an + singular count. N + that`** (*so hot a day that*; *so interesting a book that*); và đảo ngữ **`So + adj + be + S + that`** (*So terrible was the storm that whole roofs were ripped off*).\n• `such + (a/an) + adj + N + that` (hoặc đứng trước danh từ không cần tính từ: *She\'s such a baby that...*; *He showed such concern that...*; dùng với `a lot of`: *such a lot of food*). CẤM dùng `a/an` với N số nhiều (*such old shoes*) hoặc N không đếm được (*such lovely weather*). Có thể lược `that` trong văn nói.',
                    examples: [
                        { en: 'So heavy was the downpour that they had so little visibility they stopped driving.', vi: 'Đảo ngữ "So + adj + be + S + that" và lượng từ không đếm được "so little".' }
                    ]
                },
                {
                    title: '3. Cụm từ & Mệnh đề chỉ Nguyên nhân / Lý do (Cause / Reason — tr.248–249)',
                    detail: '• Cụm từ (+ N / Đại từ / V-ing): `because of`, `due to`, `owing to` (và `thanks to`, `on account of`). Nếu 2 vế cùng chủ ngữ có thể đổi thành cụm V-ing: *She stayed home because she was sick → because of being sick*.\n• Mệnh đề (+ S + V): `because` (nhấn mạnh lý do mới); `since / as / seeing (that/as)` (lý do người nghe đã biết); `now (that)` (= vì giờ đây đã); `for, in that, inasmuch as` (trang trọng: *The film is unusual in that it features only four actors*); và `, for + S + V` (giới thiệu lý do bổ sung, BẮT BUỘC có dấu phẩy đứng trước và KHÔNG đặt đầu câu).',
                    examples: [
                        { en: 'The report is valuable in that it tracks real scores; besides, we postponed the trip owing to the storm.', vi: '"in that + S + V" (bởi lẽ); "owing to + cụm danh từ" (do).' }
                    ]
                }
            ],
            tables: [
                {
                    title: 'Bảng tổng hợp Chuyển đổi Cụm từ ↔ Mệnh đề (Mục đích – Kết quả – Nguyên nhân)',
                    headers: ['Quan hệ', 'Cấu trúc Cụm từ / Động từ', 'Cấu trúc Mệnh đề (S + V)'],
                    rows: [
                        ['Mục đích', 'to / in order (not) to / so as (not) to + V | for + O + to V', 'so that / in order that + S + will/can/may (would/could/might) + V'],
                        ['Kết quả', 'too + adj/adv + (for sb) + to V | adj/adv + enough + (for sb) + to V', 'so + adj/adv (+ a N_ít) + that | such + (a/an) + adj + N + that'],
                        ['Nguyên nhân', 'because of / due to / owing to / thanks to / on account of + N/V-ing', 'because / since / as / seeing that / now that / in that + S + V']
                    ]
                }
            ],
            vnNotes: [
                'Phân biệt `due to` truyền thống bổ nghĩa danh từ/sau `be` (*The delay was due to fog*) với `because of` bổ nghĩa động từ, nhưng trong tiếng Anh hiện đại cả `due to` và `owing to` đều dùng rộng rãi trước cụm danh từ.',
                'Luôn kiểm tra danh từ sau `such + ... + that` có đếm được số ít không: *such an extraordinary story* (có `an`), nhưng *such horrible weather* / *such fierce dogs* (TUYỆT ĐỐI KHÔNG `a/an`).',
                'Không dùng chung `because ... so ...` trong một câu tiếng Anh.'
            ]
        },
        questions: [
            { q: 'Mai set two morning alarms in order _______ late for the scholarship interview.', options: ['A. not to be', 'B. to not be', 'C. for not being', 'D. won\'t be'], ans: 'A. not to be', explain: 'Mục đích phủ định dùng "in order not to + V" hoặc "so as not to + V" (không viết *to not*) → A.', tier: 1 },
            { q: 'We left the front hall light on _______ our grandparents could see the steps clearly.', options: ['A. in order to', 'B. so as to', 'C. so that', 'D. for'], ans: 'C. so that', explain: 'Phía sau là mệnh đề đầy đủ "our grandparents could see" (khác chủ ngữ) nên dùng liên từ mục đích "so that" → C.', tier: 1 },
            { q: 'Our outdoor picnic had to be moved indoors _______ the sudden afternoon thunder.', options: ['A. because', 'B. owing to', 'C. since', 'D. in that'], ans: 'B. owing to', explain: 'Phía sau chỉ là cụm danh từ "the sudden afternoon thunder" nên dùng cụm giới từ chỉ nguyên nhân "owing to" → B.', tier: 1 },
            { q: 'The wooden box was _______ heavy for the two boys to carry upstairs on their own.', options: ['A. so', 'B. enough', 'C. such', 'D. too'], ans: 'D. too', explain: 'Cấu trúc "too + adj + for sb + to V" mang nghĩa quá... đến nỗi không thể làm được → D.', tier: 1 },
            { q: 'It was _______ lovely weather on Saturday that the whole neighborhood walked around the lake.', options: ['A. such a', 'B. such', 'C. so', 'D. so a'], ans: 'B. such', explain: '"weather" là danh từ KHÔNG ĐẾM ĐƯỢC nên dùng "such + adj + UCN + that" (CẤM *such a*) → B.', tier: 2 },
            { q: 'It was _______ that we spent half the afternoon chatting at the riverside bench.', options: ['A. so pleasant a morning', 'B. such pleasant morning', 'C. a so pleasant morning', 'D. so pleasant morning'], ans: 'A. so pleasant a morning', explain: 'Cấu trúc đặc biệt với danh từ đếm được số ít: "so + adj + a/an + N_ít + that" → A.', tier: 2 },
            { q: 'How can one small village stay this peaceful? The museum is unique _______ it displays only handwritten letters.', options: ['A. because of', 'B. due to', 'C. in that', 'D. for fear'], ans: 'C. in that', explain: 'Liên từ trang trọng "in that + S + V" = bởi lẽ / ở chỗ là (phía sau có S+V "it displays") → C.', tier: 2 },
            { q: 'We haven\'t received _______ clear instructions to assemble the new laboratory microscope.', options: ['A. too', 'B. such', 'C. enough', 'D. very'], ans: 'C. enough', explain: '"enough" đứng TRƯỚC cụm danh từ ("enough clear instructions to V") → C.', tier: 2 },
            { q: 'So _______ that several coastal roads remained closed until noon the next day.', options: ['A. fierce the storm was', 'B. was fierce the storm', 'C. fierce was the storm', 'D. the storm was fierce'], ans: 'C. fierce was the storm', explain: 'Đảo ngữ nhấn mạnh kết quả: "So + Adj + be + Subject + that..." → "So fierce was the storm that..." → C.', tier: 3 },
            { q: 'The carpenter carefully used this narrow chisel _______ the delicate lotus frame around the mirror.', options: ['A. for carving', 'B. to carve', 'C. in order that carve', 'D. so as carving'], ans: 'B. to carve', explain: 'Khi nói về MỘT HÀNH ĐỘNG CỤ THỂ ("carefully used this chisel...") chứ không phải công dụng chung, bắt buộc dùng "to V" (không dùng *for carving*) → B.', tier: 3 }
        ]
    };

    const CONCESSION_PURPOSE_PEDAGOGY = {
        subtitle: 'Tương phản / Nhượng bộ (Although/Even though vs Despite/In spite of + the fact that, Adj + as/though, Though cuối câu, No matter / Wh-ever) (MLH tr.251–254)',
        coreConcept: 'Mệnh đề nhượng bộ đặt hai ý đối lập cạnh nhau. Học sinh dễ sai ở 4 điểm: (1) thêm "of" sau Despite hoặc quên "the fact (that)" khi giữ mệnh đề sau Despite/In spite of; (2) rút gọn cùng chủ ngữ sau "(Al)though"; (3) đảo tính từ/trạng từ/danh từ lên trước "as / though"; và (4) dùng "Whatever + N" đối lập với "However + Adj/Adv" hay "No matter what/how".',
        classifications: [
            {
                title: '1. Cụm từ (Despite / In spite of) vs Mệnh đề (Although / Though / Even though)',
                detail: '• Cụm từ (+ Danh từ / Đại từ / V-ing): `Despite` / `In spite of` (*Despite his physical handicap*; *in spite of working hard*). Muốn giữ nguyên mệnh đề S + V phía sau, chèn **`the fact (that)`**: *in spite of / despite the fact (that) I was very tired*.\n• Mệnh đề (+ S + V): `although`, `though`, `even though` (nhấn mạnh tương phản mạnh hơn). Văn nói dùng `though` làm trạng từ đứng CUỐI CÂU (= but / however: *The house isn\'t very nice. I like the garden though*).\n• Rút gọn khi 2 vế CÙNG CHỦ NGỮ (bỏ `S + be`): *(Al)though a disabled girl, she was confident*; *(Al)though not huge, the garden...*; *Davidson fought bravely, and (al)though badly wounded, he refused to surrender*.',
                examples: [
                    { en: 'Despite the fact that she felt tired, she kept smiling; though badly tired, she finished the essay.', vi: 'Chèn "the fact that" để dùng mệnh đề sau "Despite"; rút gọn "though + Adj/V3" khi cùng chủ ngữ.' }
                ]
            },
            {
                title: '2. Đảo ngữ Nhượng bộ (Adj/Adv/N + as/though) & No matter / Wh-ever',
                detail: '• Đảo từ lên đầu câu nhượng bộ: **`Adjective / Adverb / Noun (KHÔNG mạo từ) + though / as + S + V`**: *Rich though/as he is, he is unhappy*; *Bravely though/as they fought, they had no chance* (= Although he is rich / Although they fought bravely).\n• Nhóm Bất kể / Dù cho: **`No matter + what / who / when / where / why / how (+ adj/adv) + S + V`** ↔ **`Whatever (+ N) / Whoever / Whenever / Wherever / However (+ adj/adv) + S + V`** (*No matter how late it is = However late it is*; *Whatever problems you have...*; *No matter what he says = Whatever he says*).',
                examples: [
                    { en: 'Patient though he looked, he waited no longer than ten minutes, no matter how urgent the call was.', vi: 'Cấu trúc "Adj + though/as + S + V" và "no matter how + adj + S + be".' }
                ]
            }
        ],
        tables: [
            {
                title: 'Bảng biến đổi Cấu trúc Nhượng bộ & Tương phản (Chuẩn MLH tr.251–253)',
                headers: ['Mẫu câu', 'Công thức chính xác', 'Ví dụ & Lưu ý bẫy'],
                rows: [
                    ['Despite / In spite of', 'Despite / In spite of + N / V-ing | + the fact (that) + S + V', 'Despite the rain / Despite the fact that it rained (KHÔNG *Despite of*)'],
                    ['Although / Though / Even though', 'Although + S + V (rút gọn cùng S: (Al)though + Adj/V3/Cụm N)', 'Although not huge, the park is peaceful. / Good news, though.'],
                    ['Đảo từ nhấn mạnh nhượng bộ', 'Adj / Adv / Noun (không a/an) + as / though + S + V', 'Hard as they tried, they missed the bus. / Hero though he was...'],
                    ['No matter vs Wh-ever', 'No matter how + adj/adv = However + adj/adv | No matter what = Whatever', 'However fast you run, ... (SAI: *No matter whatever* — không ghép đôi!)']
                ]
            }
        ],
        vnNotes: [
            'Tuyệt đối không ghép thừa *"No matter whatever"* hay *"Despite of"* hay *"Although... but..."*.',
            'Phân biệt sắc bén: `Whatever + (Noun) + S + V` (từ nối là đại từ/tính từ thay thế vật) khác với `However + Adjective/Adverb + S + V` (trạng từ bổ nghĩa cho tính từ/trạng từ đứng ngay sau nó).'
        ]
    };

    const ADVERBIAL_CLAUSES_PEDAGOGY = {
        subtitle: 'Hệ thống toàn diện 7 loại Mệnh đề Trạng ngữ (Thời gian, Nơi chốn, Cách thức, Mục đích, Kết quả, Nguyên nhân, Nhượng bộ) & Rút gọn cùng Chủ ngữ',
        coreConcept: 'Mệnh đề trạng ngữ đóng vai trò như một trạng từ bổ nghĩa cho mệnh đề chính theo 7 quan hệ: Thời gian, Nơi chốn, Cách thức, Nguyên nhân, Mục đích, Kết quả và Tương phản/Điều kiện. Để giữ đúng ngữ pháp 100%, chú ý không chia "will" trong mệnh đề thời gian, không nối "Although...but / Because...so", và kiểm tra điều kiện CÙNG CHỦ NGỮ trước khi rút gọn.',
        classifications: [
            {
                title: '1. Bản đồ 7 loại Mệnh đề Trạng ngữ & Liên từ dẫn đường',
                detail: '(1) Thời gian: `when, while, whenever, before, after, since, until/till, as soon as, by the time, once` (không dùng "will", đổi về Hiện tại).\n(2) Nơi chốn: `where, wherever, anywhere, everywhere` (*Sit wherever you like*).\n(3) Cách thức: `as, just as, as if, as though` (*Do as I told you*; *He acted as if he owned the building*).\n(4) Nguyên nhân: `because, since, as, seeing that, now that, in that`.\n(5) Mục đích: `so that, in order that, for fear (that), lest`.\n(6) Kết quả: `so...that, such...that`.\n(7) Tương phản / Nhượng bộ & Điều kiện: `although, though, even though, whereas, while (đối lập), even if, unless, provided that`. (Lưu ý các ô chuyên sâu liền kề tách riêng chi tiết từng nhóm: `Mục đích–Kết quả–Nguyên nhân`, `Nhượng bộ–Mục đích nâng cao`, và `Wish / As if / High time / Would rather`).',
                examples: [
                    { en: 'While some classmates prefer digital flashcards, others study better wherever it is quiet.', vi: '"while" chỉ sự tương phản; "wherever" là mệnh đề trạng ngữ nơi chốn.' }
                ]
            },
            {
                title: '2. Quy tắc Rút gọn Mệnh đề Trạng ngữ cùng Chủ ngữ (Dangling Modifier Trap)',
                detail: '• Chỉ được rút gọn mệnh đề trạng ngữ thành `(Liên từ) + V-ing / V3 / Tính từ` khi CHỦ NGỮ hai vế GIỐNG NHAU:\n  - Chủ động: *While I was walking down the street, I saw... → While walking down the street, I saw...*\n  - Bị động: *Once the brain is deprived of oxygen, it dies → Once deprived of oxygen, the brain dies*.\n• BẪY PHÂN TỪ LƠ LỬNG (Dangling Participle): Nếu vế trước rút gọn là *Walking along the park,* thì chủ ngữ ngay sau dấu phẩy BẮT BUỘC là người đang đi bộ (*we / she*), KHÔNG được để chủ ngữ vật (*the trees looked green* → SAI ngữ pháp vì cây không tự đi bộ!).',
                examples: [
                    { en: 'Before submitting the form, check every digit. (NOT Before submitting the form, the deadline must be met.)', vi: 'Chủ ngữ mệnh lệnh ngầm là "you" hợp với "submitting"; không ghép với "the deadline" đứng sau dấu phẩy.' }
                ]
            }
        ],
        tables: [
            {
                title: 'Bảng tổng hợp 7 nhóm Mệnh đề Trạng ngữ & Cách rút gọn chuẩn',
                headers: ['Loại mệnh đề', 'Liên từ tiêu biểu', 'Ví dụ & Lưu ý rút gọn'],
                rows: [
                    ['Thời gian (Time)', 'when, while, before, after, until, as soon as, once, since, by the time', 'After finishing (= After he finished) lunch, Nam returned to work.'],
                    ['Nơi chốn (Place)', 'where, wherever, anywhere', 'Put the key where you can find it easily.'],
                    ['Cách thức (Manner)', 'as, as if, as though', 'He walked quickly as if (he were) escaping from a storm.'],
                    ['Nguyên nhân / Kết quả / Mục đích / Nhượng bộ', 'because, so/such...that, so that, although, whereas', 'Xem chi tiết từng bảng chuyên sâu ở 2 Ô liền kề và Ô Wish/As if.']
                ]
            }
        ],
        vnNotes: [
            'Kiểm tra chủ ngữ ngay sau dấu phẩy mỗi khi gặp câu bắt đầu bằng `While V-ing / When V3 / Although Adj`: nếu chủ ngữ đó không thể thực hiện/chịu hành động ở đầu câu → câu sai Dangling Modifier.',
            'Phân biệt `while` (trong khi / trái lại) và `during` (giới từ + Danh từ): *while I was waiting* ≠ *during the flight*.'
        ]
    };

    const WISH_ASIF_PEDAGOGY = {
        subtitle: 'Đầy đủ 3 dạng Wish/If only (MLH tr.235–236), As if / As though (tr.255–256), It\'s (high) time & Would rather 1/2 chủ ngữ (tr.256–257)',
        coreConcept: 'Tất cả cấu trúc giả định Wish / If only, As if / As though, It\'s (high) time và Would rather đều dùng nguyên lý LÙI THÌ ĐỂ TỎ Ý TRÁI THỰC TẾ: trái với Hiện tại/Tương lai lùi về Quá khứ đơn (`V2/ed / were`), trái với Quá khứ lùi về Quá khứ hoàn thành (`had + V3`). Điểm hay bẫy nhất: `As if / As though` có thật thì KHÔNG lùi thì; `Wish` cùng chủ ngữ KHÔNG dùng `would`; và `Would rather` 1 chủ ngữ khác hẳn 2 chủ ngữ.',
        classifications: [
            {
                title: '1. Mệnh đề sau WISH và IF ONLY (3 mốc Thời gian & Ngoại lệ Would / Could)',
                detail: '(`If only` nhấn mạnh cảm xúc mạnh hơn `wish` và có thể đứng một mình hoặc ghép thành vế điều kiện: *If only I weren\'t so tired, I would join you*).\n• Ao ước Tương lai (`Future wish`): `S + wish(es) / If only + S2 + would (not) / could + bare V` (*I wish you would stop smoking*; *If only it would stop raining*). ☆ LƯU Ý KÉP: (1) Nếu 2 vế CÙNG CHỦ NGỮ thì KHÔNG dùng `would`, phải đổi thành **`could`** (*I wish I could attend next week*, CẤM *I wish I would attend*); (2) `would` chỉ dùng cho HÀNH ĐỘNG thay đổi, KHÔNG dùng cho TÌNH TRẠNG TĨNH (*I wish my life was/were more interesting*, CẤM *would be*).\n• Ao ước Hiện tại (`Present wish`): `V2/ed` hoặc `were / was` (`were` chuẩn trang trọng cho mọi ngôi; `could + V`). *I wish I were taller; I wish I knew where he lived*.\n• Ao ước / Hối tiếc Quá khứ (`Past wish`): `had + V3/ed` hoặc `could have + V3`. *I wish I hadn\'t failed; She wishes she had had enough money; I wish I could have been there*. (Lưu ý: động từ `wished` ở quá khứ vẫn giữ lùi thì chuẩn như trên: *He wished he knew her address*).',
                examples: [
                    { en: 'I wish I could drive well next month, and I wish it would stop raining outside right now.', vi: 'Cùng chủ ngữ "I" dùng "could" (không dùng would); mong trời (chủ ngữ khác) thay đổi hành động dùng "would stop".' },
                    { en: 'If only I had saved more money last year, I could have bought that laptop!', vi: 'Hối tiếc sự việc trái thực tế ở quá khứ ("last year") → "had saved".' }
                ]
            },
            {
                title: '2. AS IF / AS THOUGH (Có thật vs Giả định Hiện tại & Quá khứ + Rút gọn)',
                detail: 'Thường đi sau động từ tri giác `look, sound, feel, smell, act, talk`.\n• Trường hợp A — Diễn đạt điều CÓ THẬT / RẤT HỢP LÝ theo cảm giác: KHÔNG lùi thì, chia bình thường (*That house looks as if it\'s going to fall down*; *It sounds as if they\'re having a party*; *Mary sounded as though she had just run all the way*). So sánh: *She acts as if she OWNS the place* (có lẽ cô ấy là chủ thật) vs *She acts as if she OWNED the place* (chắc chắn KHÔNG phải chủ).\n• Trường hợp B — Trái thực tế HIỆN TẠI: dùng Quá khứ đơn / `were` (*He talks/talked as though he knew everything*; *He orders me about as if I were/was his wife*).\n• Trường hợp C — Trái thực tế QUÁ KHỨ: dùng Quá khứ hoàn thành `had + V3` (*Tom looked tired as if he had worked very hard [but he didn\'t]*; *He talked as if he had seen the accident yesterday*).\n• Rút gọn cùng chủ ngữ: có thể rút gọn thành `as if + V-ing / V3 / to V` (*He ran off as if escaping*; *fell to the floor as if hit by a bullet*; *As if to remind him, the clock struck*). Lưu ý động từ đứng trước `as if` chia hiện tại hay quá khứ KHÔNG làm đổi thì giả định phía sau (*He talks/talked as if he knew*).',
                examples: [
                    { en: 'Gary is only 40; why does he talk as if he were 80? And yesterday he acted as though he had seen a ghost!', vi: 'Trái sự thật hiện tại dùng "were"; trái sự thật quá khứ dùng "had seen".' }
                ]
            },
            {
                title: '3. IT\'S (HIGH / ABOUT) TIME & WOULD RATHER (1 Chủ ngữ vs 2 Chủ ngữ)',
                detail: '• `It\'s time / It\'s high time / It\'s about time`: (a) Cụm động từ: `It\'s (high) time + (for + O) + to V` (*It\'s high time for the children to go to bed*); (b) Mệnh đề mang nghĩa hiện tại: **`It\'s (high/about) time + S + V (past simple / were)`** (*It\'s high time you got a job*; *It\'s about time I was leaving*).\n• `Would rather` (tình huống cụ thể = would prefer to V):\n  - 1 Chủ ngữ (chính mình làm): Hiện tại/Tương lai `would rather (not) + bare V (+ than + bare V)` (*I\'d rather not go out* — CẤM *I wouldn\'t rather*; *walk than take a bus*); Quá khứ **`would rather (not) + have + V3`** (*We went by sea, but I\'d rather have gone by air*).\n  - 2 Chủ ngữ (muốn NGƯỜI KHÁC làm): Hiện tại/Tương lai **`would rather (that) + S2 + V2/ed / were`** (*I\'d rather you went home now*; *I\'d rather you didn\'t*); Quá khứ **`would rather (that) + S2 + had + V3`** (*Roberto would rather we hadn\'t left yesterday*; *I\'d rather you had met her*).',
                examples: [
                    { en: 'We took the bus, though I\'d rather have walked; tomorrow I\'d rather you arrived before eight.', vi: '1 chủ ngữ ở quá khứ dùng "would rather have V3"; 2 chủ ngữ ở tương lai/hiện tại lùi về "V2/ed" (arrived).' }
                ]
            }
        ],
        tables: [
            {
                title: 'Bảng tổng hợp 4 Cấu trúc Giả định & Lùi thì chuẩn Mai Lan Hương (tr.235–257)',
                headers: ['Cấu trúc', 'Ngữ cảnh Hiện tại / Tương lai', 'Ngữ cảnh Quá khứ (Trái sự thật)'],
                rows: [
                    ['Wish / If only', 'V2/ed / were / could + V (hoặc S2 + would V nếu khác S và là hành động)', 'had + V3/ed hoặc could have + V3/ed'],
                    ['As if / As though', 'Có thật → chia bình thường | Trái thực tế → V2/ed / were', 'had + V3/ed (rút gọn cùng S: as if + V-ing / V3 / to V)'],
                    ['It\'s (high/about) time', '(for sb) + to V  HOẶC  S + V2/ed / were (mang nghĩa hiện tại)', '(thường dùng để giục ở hiện tại: got, went, left)'],
                    ['Would rather (1 chủ ngữ)', 'would rather (not) + bare V (than bare V)', 'would rather (not) + have + V3/ed'],
                    ['Would rather (2 chủ ngữ)', 'would rather (that) + S2 + V2/ed / didn\'t V / were', 'would rather (that) + S2 + had (not) + V3/ed']
                ]
            }
        ],
        wordLists: [
            {
                title: 'Cấu trúc Giả định dễ mất điểm do sai Phủ định & Chọn chủ ngữ',
                items: [
                    { word: 'I\'d rather NOT go', note: 'Phủ định 1 chủ ngữ đặt "not" sau rather (CẤM *wouldn\'t rather*)', en: 'I feel exhausted tonight, so I\'d rather not go out.', vi: 'Tối nay tôi mệt lắm nên tôi thà không ra ngoài.' },
                    { word: 'I\'d rather you DIDN\'T open', note: 'Phủ định 2 chủ ngữ mượn "didn\'t + bare V"', en: 'Shall I turn up the radio? ~ I\'d rather you didn\'t.', vi: 'Tôi vặn to đài nhé? ~ Tôi muốn bạn đừng làm thế.' },
                    { word: 'as if he WERE vs OWNS', note: 'Giả định dùng WERE; có khả năng thật giữ HTĐ', en: 'She orders us around as if she owned (but doesn\'t) the café.', vi: 'Cô ấy sai bảo như thể mình làm chủ quán (nhưng thực ra không phải).' },
                    { word: 'high time for sb to V / S + V2', note: 'Phân biệt có "for" (to V) với có S (V2)', en: 'It\'s high time for the students to wrap up (= the students wrapped up).', vi: 'Đã đến lúc học sinh phải tổng kết rồi.' }
                ]
            }
        ],
        vnNotes: [
            'Trong câu `Wish`, thấy cùng chủ ngữ ở hai vế ("I wish I ...") thì TUYỆT ĐỐI không chọn `would`, hãy chọn `could` (hoặc `V2/ed` / `had V3`).',
            'Nhớ phân biệt `As if / As though` theo bối cảnh: "Look at those dark clouds — it looks as if it IS going to rain" (có căn cứ thật → giữ HTĐ/TD); ngược lại "He spends money as if he WERE a billionaire" (vô lý trái thực tế → lùi `were`).',
            'Với `Would rather`, luôn đếm xem có mấy chủ ngữ: `I\'d rather stay` (1 chủ ngữ → bare V) ≠ `I\'d rather YOU stayed` (2 chủ ngữ → V2/ed); trong quá khứ: `I\'d rather have stayed` (1 S) ≠ `I\'d rather you had stayed` (2 S).'
        ]
    };

    const STAGE8_FILL_BLANK = {
        'Mục đích, Kết quả & Nguyên nhân (So/Such, Too/Enough, Due to)': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'ĐIỀN IN ORDER NOT TO HOẶC NOT TO CHO MỤC ĐÍCH PHỦ ĐỊNH',
                q: 'We left early _______ (not / miss) the last ferry back to the mainland.',
                ans: 'in order not to miss',
                acceptedAnswers: ['in order not to miss', 'so as not to miss'],
                explain: 'Không dùng "not to miss" trơ trọi để chỉ mục đích phủ định; bắt buộc dùng "in order not to miss" hoặc "so as not to miss".'
            },
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'HOÀN THÀNH CẤU TRÚC SO / SUCH VỚI DANH TỪ KHÔNG ĐẾM ĐƯỢC',
                q: 'The coach showed _______ great patience that every nervous beginner finished the swim.',
                ans: 'such',
                acceptedAnswers: ['such'],
                explain: 'Phía sau là cụm danh từ không đếm được có tính từ ("great patience") → dùng "such", và KHÔNG thêm "a/an".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'VIẾT LẠI CÂU VỚI CỤM SO + ADJ + A + DANH TỪ SỐ ÍT',
                q: 'It was such an inspiring documentary that everyone stayed silent until the credits ended. -> It was _______ inspiring a documentary that everyone stayed silent.',
                ans: 'so',
                acceptedAnswers: ['so'],
                explain: 'Cấu trúc tương đương với "such an adj + N_ít": "so + adj + a/an + N đếm được số ít" → "so".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'ĐIỀN LIÊN TỪ HAY GIỚI TỪ CHỈ NGUYÊN NHÂN (IN THAT / DUE TO)',
                q: 'All outdoor matches were postponed _______ the flooded grass field.',
                ans: 'due to',
                acceptedAnswers: ['due to', 'because of', 'owing to'],
                explain: 'Phía sau là cụm danh từ ("the flooded grass field", không có động từ chia thì) → dùng "due to / because of / owing to".'
            }
        ],
        'Mệnh đề trạng ngữ (Adverbial Clauses)': [
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'RÚT GỌN MỆNH ĐỀ TRẠNG NGỮ CHỈ THỜI GIAN CÙNG CHỦ NGỮ',
                q: 'While _______ (walk) past the old bookshop, Linh spotted her favorite poetry volume.',
                ans: 'walking',
                acceptedAnswers: ['walking'],
                explain: 'Hai vế cùng chủ ngữ "Linh" (chủ động) nên sau liên từ "While" rút gọn còn V-ing → "walking".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'ĐIỀN TỪ NỐI MỆNH ĐỀ TRẠNG NGỮ CHỈ NƠI CHỐN (WHEREVER / HOWEVER)',
                q: 'Our cheerful golden retriever follows Grandma _______ she walks in the garden.',
                ans: 'wherever',
                acceptedAnswers: ['wherever', 'everywhere'],
                explain: 'Mệnh đề trạng ngữ chỉ nơi chốn mang nghĩa "bất cứ nơi nào" → "wherever / everywhere".'
            }
        ],
        'Mệnh đề Nhượng bộ & Mục đích nâng cao': [
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'HOÀN THÀNH CỤM GIỮ MỆNH ĐỀ SAU DESPITE (DESPITE THE ...)',
                q: 'Despite the _______ (fact) that the test had two tricky reading passages, Nam scored 9.0.',
                ans: 'fact',
                acceptedAnswers: ['fact'],
                explain: 'Muốn đặt một mệnh đề S + V ngay sau giới từ "Despite / In spite of", bắt buộc chèn "the fact (that)" → "fact".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'ĐIỀN WHATEVER HOẶC HOWEVER TRƯỚC TÍNH TỪ',
                q: '_______ difficult the mountain trail looked, the students encouraged one another to keep climbing.',
                ans: 'However',
                acceptedAnswers: ['however'],
                explain: 'Đứng ngay trước TÍNH TỪ "difficult" theo mẫu nhượng bộ "However + Adj + S + V" (bằng No matter how difficult...) → "However".'
            }
        ],
        'Câu ước (Wish / If only) & Cấu trúc Would rather': [
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHIA ĐỘNG TỪ SAU AS IF (TRÁI THỰC TẾ HIỆN TẠI)',
                q: 'Minh talks about astronomy as if he _______ (be) a university professor, though he is still in tenth grade.',
                ans: 'were',
                acceptedAnswers: ['were', 'was'],
                explain: 'Diễn đạt điều trái với thực tế hiện tại ("though he is still in tenth grade") sau "as if" dùng quá khứ giả định "were" (hoặc "was").'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHIA ĐỘNG TỪ SAU AS THOUGH (TRÁI THỰC TẾ QUÁ KHỨ)',
                q: 'She described the storm as though she _______ (witness) it herself, even though she stayed inside all day.',
                ans: 'had witnessed',
                acceptedAnswers: ['had witnessed'],
                explain: 'Trái với một sự việc ở quá khứ ("stayed inside all day") sau "as though" lùi về Quá khứ hoàn thành → "had witnessed".'
            },
            {
                type: 'fill_blank',
                tier: 3,
                instruction: 'CHIA WOULD RATHER QUÁ KHỨ VỚI 2 CHỦ NGỮ (S1 WOULD RATHER S2 ...)',
                q: 'Look how late it is — I would rather you _______ (not / stay) up past midnight last night.',
                ans: "hadn't stayed",
                acceptedAnswers: ["hadn't stayed", 'had not stayed'],
                explain: 'Cấu trúc "would rather + S2" trái với thực tế ở QUÁ KHỨ ("last night") lùi về Quá khứ hoàn thành → "hadn\'t stayed / had not stayed".'
            }
        ]
    };

    window.registerGrammarChapter({
        extraTopics: [PURPOSE_REASON_RESULT_TOPIC],
        pedagogyBySlug: {
            'adverbial-clauses': ADVERBIAL_CLAUSES_PEDAGOGY,
            'clauses-purpose-reason-result': PURPOSE_REASON_RESULT_TOPIC.pedagogy,
            'concession-purpose-clauses': CONCESSION_PURPOSE_PEDAGOGY,
            'wish-if-only-would-rather': WISH_ASIF_PEDAGOGY
        },
        fillBlankBank: STAGE8_FILL_BLANK
    });
})();
