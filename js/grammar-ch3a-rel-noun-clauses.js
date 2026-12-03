/**
 * CHƯƠNG 3A: MỆNH ĐỀ QUAN HỆ ĐẦY ĐỦ (ĐẠI TỪ / TRẠNG TỪ QUAN HỆ, GIỚI TỪ + WHOM/WHICH, CỤM SỐ LƯỢNG, XÁC ĐỊNH VS KHÔNG XÁC ĐỊNH),
 * RÚT GỌN MỆNH ĐỀ QUAN HỆ (V-ING / V3 / TO-V / CỤM DANH TỪ / CỤM TÍNH TỪ) & MỆNH ĐỀ DANH NGỮ (THAT / WHETHER / WH-)
 * Biên soạn đầy đủ từng tiểu mục, bảng đối chiếu, danh sách cần nhớ và bài tập 3 bậc theo chuẩn Mai Lan Hương (tr.261–274).
 */
(function () {
    'use strict';

    if (typeof window.registerGrammarChapter !== 'function') return;

    const RELATIVE_CLAUSES_PEDAGOGY = {
        subtitle: 'Đại từ & Trạng từ quan hệ, 3 Quy tắc Giới từ (whom/which/without), Cụm số lượng (all/none of whom/which) & Xác định vs Không xác định (MLH tr.263–269)',
        coreConcept: 'Mệnh đề quan hệ (tính ngữ) đứng ngay sau danh từ để bổ nghĩa cho danh từ đó. Để đạt điểm tối đa phần này, cần nắm 4 mũi nhọn: (1) ranh giới giữa MĐ xác định và không xác định (dấu phẩy làm biến đổi hoàn toàn ý nghĩa câu và CẤM dùng "that"), (2) quy tắc đặt giới từ trước "whom / which" nhưng không đặt trước "that / who" hay khi là cụm động từ, (3) cấu trúc số lượng "all / neither / none of whom / which", và (4) không bao giờ dùng thừa giới từ với "where / when / why".',
        classifications: [
            {
                title: '1. Đại từ Quan hệ (Who, Whom, Which, That, Whose) & Trường hợp Ưu tiên/Cấm "That"',
                detail: '• `who` (làm Chủ ngữ hoặc Tân ngữ cho người); `whom` (chỉ làm Tân ngữ trang trọng cho người); `which` (Chủ ngữ hoặc Tân ngữ cho vật/con vật, hoặc đặt sau dấu phẩy `, which` để bổ nghĩa cho CẢ MỆNH ĐỀ ĐỨNG TRƯỚC: *It rained all night, which was good for the garden*).\n• `whose + N`: thay cho *his, her, its, their* cho cả người lẫn vật (*a cat whose leg was broken*; *a building whose windows were broken*). Với vật có thể đổi sang kém trang trọng hơn bằng `the + N + of which` (*a book whose name = a book the name of which*).\n• 4 Trường hợp BẮT BUỘC / ƯU TIÊN dùng `that` (chỉ ở MĐ xác định): (1) Tiền tố hỗn hợp người + vật (*farmers and cattle that are going...*); (2) Đại từ bất định (*anything, nothing, everything, something*); (3) Sau `all, little, much, none` làm đại từ (*These walls are all that remain*); (4) Sau so sánh nhất & số thứ tự (*the kindest people that I know*).\n• 3 Trường hợp CẤM dùng `that`: (1) Sau dấu phẩy (MĐ không xác định: *Ms Smith, who(m) you met...*, CẤM *Ms Smith, that...*); (2) Ngay sau giới từ (*the bus for which I waited*, CẤM *for that*); (3) Cụm số lượng (*none of whom/which*, CẤM *none of that*).',
                examples: [
                    { en: 'We saw farmers and cattle that were returning early; that is all that matters now.', vi: 'Tiền tố hỗn hợp (người + vật) và đại từ "all" đều ưu tiên dùng "that".' },
                    { en: 'Max is late again, which worries everyone, though we still waited at the cafe whose roof is green.', vi: '", which" thay cho cả mệnh đề trước; "whose + N" dùng được cho cả đồ vật.' }
                ]
            },
            {
                title: '2. Trạng từ Quan hệ (Where, When, Why) & 3 Lưu ý Giữ/Bỏ Giới từ',
                detail: '• `where` (= in/at which): chỉ nơi chốn (*the place where the accident happened*; *Paris, where we lived...*). Chỉ có thể bỏ hoặc thay bằng `that` khi đứng sau `somewhere, anywhere, everywhere, nowhere` và `place` (*a place (where/that) we can stay* — CẤM viết *a house that we can stay* nếu thiếu giới từ `in`).\n• `when` (= on/at/in which): chỉ thời gian (*the day when I met her = on which*); `why` (= for which): chỉ lý do (*the reason why I didn\'t phone = for which*). Trong MĐ xác định, `when` và `why` có thể bỏ hoặc thay bằng `that`.\n• ☆ LỖI KINH ĐIỂN: TUYỆT ĐỐI KHÔNG giữ thêm giới từ trong mệnh đề đã có `where / when / why` (*The building where he lives is old* — CẤM *in where he lives* hay *where he lives in*; muốn giữ `in` phải viết *in which he lives* hoặc *which/that he lives in*).',
                examples: [
                    { en: 'This is the hotel in which we stayed (= where we stayed / that we stayed in).', vi: 'Dùng "where" thì không có giới từ; dùng "which" mới giữ "in" ở trước hoặc cuối.' }
                ]
            },
            {
                title: '3. Giới từ trước Whom / Which & Cụm Số lượng (All / Neither / None of whom / which)',
                detail: '• Đặt giới từ TRƯỚC `whom` (người) hoặc `which` (vật) trong văn trang trọng (*The man to whom my mother is talking*; *the restaurant to which we go*). Văn thân mật đẩy giới từ ra cuối động từ và có thể lược `who(m)/which/that` (*the restaurant we go to*).\n• 3 Cấm kỵ quan trọng: (1) Không đặt giới từ trước `who` hay `that` (*the woman about who* / *for that* → SAI); (2) Với CỤM ĐỘNG TỪ gắn chặt nghĩa (phrasal verbs: *look up, look after*), KHÔNG tách tiểu từ đưa lên trước `whom/which` (*the child whom I looked after*, CẤM *after whom I looked*); (3) Riêng giới từ `without` KHÔNG đứng cuối mệnh đề quan hệ (*The woman without whom I can\'t live*, KHÔNG *who I can\'t live without*).\n• Cụm số lượng trong MĐ KHÔNG XÁC ĐỊNH: `all of / most of / some of / many of / both of / neither of / none of + whom / which / whose` (*three brothers, all of whom are married*; *three jackets, none of which fitted*; *a teddy-bear, both of whose eyes...* — CẤM *all of who* / *all of them* nếu nối chung một câu bằng dấu phẩy!).',
                examples: [
                    { en: 'Tom tried on three winter coats, none of which fitted him cleanly.', vi: 'Hai mệnh đề nối bằng dấu phẩy không dùng "none of them" mà phải dùng đại từ quan hệ "none of which".' },
                    { en: 'Have you found the notes for which you were looking? (= the notes you were looking up).', vi: '"looking for" đưa "for" lên trước "which" được, nhưng phrasal verb "look up" phải giữ nguyên sau V.' }
                ]
            },
            {
                title: '4. Mệnh đề Xác định (Defining) vs Không xác định (Non-defining — Khác biệt Nghĩa)',
                detail: '• Mệnh đề Xác định (KHÔNG dấu phẩy): bắt buộc có để giới hạn danh từ là ai/cái nào; ĐƯỢC dùng `that`; ĐƯỢC lược bỏ đại từ tân ngữ (*The book you lent me*). Ví dụ: *The students who attend 5 hrs/day are fluent* → CHỈ một bộ phận học sinh đi học 5h/ngày.\n• Mệnh đề Không xác định (NGĂN BẰNG DẤU PHẨY `,` hoặc `—`): bổ sung thông tin thêm cho danh từ đã xác định rõ (tên riêng, *this/that/my/your + N*, vật duy nhất *the sun*); CẤM dùng `that`; CẤM lược bỏ đại từ tân ngữ (*Grand Hotel, which Ann recommended* — CẤM bỏ *which*). Ví dụ: *The students, who attend 5 hrs/day, are fluent* → TẤT CẢ học sinh đều học 5h/ngày.',
                examples: [
                    { en: 'I put the vase on the TV set, which is in the living room (= only 1 TV set) vs the TV set which is in the living room (= >1 TV sets).', vi: 'Dấu phẩy quyết định người nói chỉ có 1 chiếc TV (không xác định) hay nhiều chiếc (xác định).' }
                ]
            }
        ],
        tables: [
            {
                title: 'Bảng đối chiếu 6 điểm dễ nhầm trong Mệnh đề Quan hệ (Chuẩn MLH tr.263–269)',
                headers: ['Tình huống / Cấu trúc', 'Dùng đúng', 'Lỗi hay sai (Tránh ngay)'],
                rows: [
                    ['Có dấu phẩy (MĐ không xác định)', 'who, whom, which, whose, where, when', 'CẤM dùng "that" | CẤM bỏ đại từ tân ngữ'],
                    ['Sau giới từ trang trọng (in, on, at, to, without)', 'prep + whom / which / whose + N', 'CẤM *prep + who* | CẤM *prep + that*'],
                    ['Cụm động từ (look after, look up)', 'who(m)/which ... look after / look up', 'CẤM tách đưa lên trước (*after whom I looked*)'],
                    ['Trạng từ quan hệ (where, when, why)', 'in which = where | on/at which = when | for which = why', 'CẤM thừa giới từ (*in where*, *where... in*)'],
                    ['Cụm số lượng nối sau dấu phẩy', 'all / most / none / neither / both + OF + whom / which / whose', 'CẤM *all of them* (nối 2 MĐ độc lập bằng dấu phẩy) hay *none of that*'],
                    ['Sau all / everything / nothing / so sánh nhất / người+vật', 'that (nếu là MĐ xác định)', 'Tránh dùng *which / who* sau "all" hoặc tiền tố hỗn hợp']
                ]
            }
        ],
        wordLists: [
            {
                title: 'Từ nối & Cụm cấu trúc trọng tâm hay xuất hiện trong đề thi',
                items: [
                    { word: 'all / none / neither of whom / which', note: 'Cụm số lượng sau dấu phẩy', en: 'I sent him two letters, neither of which he has answered.', vi: 'Tôi gửi cho anh ấy hai lá thư, không lá nào anh ấy trả lời cả.' },
                    { word: 'whose + N / the N of which', note: 'Quan hệ sở hữu cho người & vật', en: 'She bought a house whose roof / the roof of which was red.', vi: 'Cô ấy mua một ngôi nhà có mái ngói màu đỏ.' },
                    { word: 'the reason why / for which', note: 'Chỉ lý do (hoặc dùng that)', en: 'That is the exact reason why we revised the timetable.', vi: 'Đó chính là lý do chúng tôi điều chỉnh lại thời khóa biểu.' },
                    { word: ', which (bổ nghĩa cả câu)', note: 'Thay cho "and this fact"', en: 'Lan passed with flying colors, which delighted her family.', vi: 'Lan thi đỗ rực rỡ, điều đó làm gia đình em rất vui.' }
                ]
            }
        ],
        vnNotes: [
            'KHÔNG bao giờ viết thừa đại từ nhân xưng ở cuối mệnh đề quan hệ ("The boy whom I met HIM" → SAI; bỏ "him" vì "whom" đã thay thế cho tân ngữ rồi).',
            'Phân biệt `where` vs `which` theo VAI TRÒ trong mệnh đề sau: nếu thiếu Chủ ngữ hoặc Tân ngữ của ngoại động từ (*visit, build, see*) → dùng `which` (*The city which we visited*); chỉ dùng `where` khi vế sau đã đủ S + V (nội động từ hoặc đủ O: *The city where I was born / visited my uncle*).',
            'Sau dấu phẩy ngăn MĐ không xác định: KHÔNG chọn "that" trong mọi hoàn cảnh, và nếu câu có "all/most/neither/none of..." ở vế sau dấu phẩy thì chọn "whom/which", không chọn "them/it".'
        ]
    };

    const REDUCED_RELATIVE_PEDAGOGY = {
        subtitle: '4 Dạng Rút gọn: Hiện tại phân từ (V-ing), Quá khứ phân từ (V3/ed), Cụm danh từ đồng cách & Cụm To-V (kèm Bẫy hành động đơn quá khứ) (MLH tr.269–271)',
        coreConcept: 'Rút gọn mệnh đề quan hệ giúp câu súc tích tự nhiên khi đại từ quan hệ đóng vai trò CHỦ NGỮ (hoặc có cấu trúc mục đích to-V). Quy tắc vàng 3 bước: (1) Xác định động từ trong MĐQH là Chủ động → `V-ing` hay Bị động → `V3/ed`; (2) Nếu có số thứ tự (`first, second, last, next, only`) hoặc so sánh nhất → `To-V` (bị động là `to be V3`); (3) Nếu MĐ không xác định dạng `who/which + be + Cụm danh từ` → bỏ đại từ + be giữ lại Cụm danh từ đồng cách.',
        classifications: [
            {
                title: '1. Rút gọn bằng Cụm Phân từ: Hiện tại phân từ (V-ing) vs Quá khứ phân từ (V3/ed)',
                detail: '• Rút gọn chủ động thành `V-ing` khi MĐQH diễn tả: (a) Thì tiếp diễn (*The man who is sitting next to Mandy → sitting next to Mandy*; *A lorry carrying pipes*); (b) Trạng thái / hành động thường xuyên lâu dài (*The road that joins/joined the two villages → joining the two villages*; *Boys attending this school*); (c) Động từ chỉ ước muốn, suy nghĩ (*Fans hoping to buy tickets*; *Bill, wanting to make an impression...*).\n• ☆ NGOẠI LỆ BẪY ĐỀ THI CỰC GẮT: KHÔNG dùng cụm `V-ing` rút gọn cho một hành động ĐƠN LẺ xảy ra một lần trong quá khứ (phải giữ nguyên `who/that + V2/ed`): *The police interviewed people who saw the accident* (CẤM *people seeing the accident*!).\n• Rút gọn bị động thành `V3 / V-ed` khi động từ ở thể bị động: *The boy who was injured → injured in the accident*; *goods which are made → made in this factory*; *people who have been invited → invited to the party*.',
                examples: [
                    { en: 'The road joining the two villages is wide, while most goods made in this town are exported.', vi: 'Chủ động thường xuyên ("joining") → V-ing; Bị động ("made") → V3/ed.' },
                    { en: 'Witnesses who saw the midnight crash talked to reporters (NOT witnesses seeing the crash).', vi: 'Hành động đơn lẻ đã kết thúc trong quá khứ không rút gọn thành V-ing.' }
                ]
            },
            {
                title: '2. Rút gọn thành Cụm To-Infinitive, Cụm Danh từ Đồng cách & Cụm Tính từ',
                detail: '• Rút gọn thành `To-V` (hoặc `for + O + to-V`) trong 2 trường hợp (chỉ dùng với MĐ xác định):\n  (1) Sau `the first, the second, the last, the next, the only` và `so sánh nhất`: *The captain was the last man to leave the ship*; *New Zealand was the first country to give women the vote*; *the youngest golfer to win* (nếu bị động đổi thành `to be V3`: *the first bridge to be built*).\n  (2) Diễn tả MỤC ĐÍCH hoặc SỰ CHO PHÉP: cùng chủ ngữ dùng `to V` (*a big yard to play in* — giữ giới từ `in`); khác chủ ngữ phải chèn `for + O + to V` (*a form for you to fill in*; *a garden for him to play in*).\n• Rút gọn bằng Cụm Danh từ đồng cách (Noun phrase / Appositive) cho MĐ KHÔNG XÁC ĐỊNH chứa `who/which + be + N`: *George Washington, the first president of the US, was a general*; *We visited Barcelona, a city in northern Spain*.\n• Rút gọn bằng Cụm Tính từ: *Any student who is keen on robotics → Any student keen on robotics*.',
                examples: [
                    { en: 'Here is a simple application form for you to fill in; Dr. Binh was the first scientist to win this award.', vi: 'Mục đích khác chủ ngữ dùng "for you to fill in"; số thứ tự "the first" dùng "to win".' },
                    { en: 'Da Lat, a misty highland city in Lam Dong, welcomes thousands of tourists every winter.', vi: 'Rút gọn MĐ không xác định "which is a misty..." thành cụm danh từ đồng cách.' }
                ]
            }
        ],
        tables: [
            {
                title: 'Bảng 4 Công thức Rút gọn Mệnh đề Quan hệ chuẩn Mai Lan Hương (tr.269–271)',
                headers: ['Điều kiện MĐ gốc', 'Công thức Rút gọn', 'Ví dụ gốc → Rút gọn'],
                rows: [
                    ['Chủ động (tiếp diễn / thường xuyên / ước muốn)', 'V-ing (Bỏ đại từ + trợ V, đưa V chính thành V-ing)', 'The woman who lives next door → The woman living next door'],
                    ['Bị động (be + V3/ed)', 'V3 / V-ed (Bỏ đại từ + be)', 'Books which were printed last year → Books printed last year'],
                    ['Sau first, second, last, next, only, so sánh nhất', 'to V (chủ động) | to be V3 (bị động)', 'The only person who stayed → The only person to stay'],
                    ['Chỉ mục đích / cho phép (+ khác chủ ngữ)', '(for + O) + to V (+ giới từ nếu cần)', 'A garden that he can play in → A garden for him to play in'],
                    ['MĐ không xác định dạng "who/which + be + Cụm N"', 'Bỏ đại từ + be (giữ 2 dấu phẩy quanh Cụm N)', 'Hue, which is a historic city, ... → Hue, a historic city, ...']
                ]
            }
        ],
        vnNotes: [
            'Trước khi rút gọn, kiểm tra ngay đại từ quan hệ có làm CHỦ NGỮ không — nếu làm Tân ngữ (*The book which I bought*) thì chỉ được lược bỏ đại từ (*The book I bought*), KHÔNG biến *bought* thành *buying* hay rút bậy.',
            'Hễ thấy trước danh từ có `the first / the second / the last / the next / the only / so sánh nhất (-est, most)` → chọn ngay `to V` (hoặc `to be V3` nếu bị động), KHÔNG chọn `V-ing`.',
            'Nhớ giữ lại giới từ ở cuối cụm `to V` chỉ mục đích nếu danh từ đứng trước đóng vai tân ngữ cho giới từ đó (*a chair to sit ON*, *a pen to write WITH*, *a form for you to fill IN*).'
        ]
    };

    const NOUN_CLAUSES_PEDAGOGY = {
        subtitle: '5 Chức năng (Chủ ngữ, Tân ngữ V/Giới từ, Bổ ngữ, Đồng cách), Quy tắc Bỏ/Giữ That & Tránh Đảo ngữ Câu hỏi (MLH tr.261–262)',
        coreConcept: 'Mệnh đề danh từ (Noun clause) đóng vai một DANH TỪ hoàn chỉnh trong câu, mở đầu bởi "that", từ nghi vấn "wh-/how" hoặc "whether / if". Hai lỗi lớn nhất khi làm bài: (1) giữ nguyên trật tự đảo trợ động từ câu hỏi bên trong mệnh đề danh ngữ (*I wonder where did she go* → SAI, đúng là *where she went*), và (2) nhầm "what" (mệnh đề danh ngữ = cái điều mà) với "which/that" (mệnh đề quan hệ cần danh từ đứng trước).',
        classifications: [
            {
                title: '1. 5 Vị trí / Chức năng của Mệnh đề Danh từ trong câu (Chuẩn MLH tr.261)',
                detail: '1) Làm CHỦ NGỮ trong câu (luôn chia động từ SỐ ÍT, hoặc đảo thành chủ ngữ giả `It`): *That Tom can\'t come is disappointing / It is disappointing that Tom can\'t come*; *What he was talking about was interesting*; *How the prisoner escaped is a mystery*; *Whether she comes or not is unimportant*.\n2) Làm TÂN NGỮ của ĐỘNG TỪ: *I know that you must be tired*; *Please tell me where you live*; *I wonder if he needs help*.\n3) Làm TÂN NGỮ của GIỚI TỪ: *We argued for hours about when we should start*; *Pay careful attention to what I am going to say*. (CHÚ Ý: sau giới từ chỉ dùng `wh-` hoặc `whether`, KHÔNG dùng `that` hay `if`).\n4) Làm BỔ NGỮ sau hệ từ `be` (hoặc sau tính từ cảm xúc *sure, happy, afraid*): *What surprised me was that he spoke English so well*; *That is not what I want*.\n5) Làm Mệnh đề đồng cách cho danh từ trừu tượng (*the news, the fact, your statement, the idea, the rumor*): *The news that we are having a holiday tomorrow is not true* (đây là MĐ Danh từ bổ sung nội dung cho "the news", không thể thay "that" bằng "which"!).',
                examples: [
                    { en: 'The news that our school won first prize amazed everyone; what mattered most was that we worked together.', vi: '"that our school won..." là MĐ đồng cách cho "the news"; "what mattered" làm Chủ ngữ chia số ít.' },
                    { en: 'I am proud of what she achieved and curious about whether she will study abroad.', vi: 'Sau giới từ ("of", "about") dùng mệnh đề "what" hoặc "whether", không dùng "that/if".' }
                ]
            },
            {
                title: '2. 3 Quy tắc Vàng & Phân biệt "What" vs "That/Which" và "Whether" vs "If"',
                detail: '• Quy tắc Bỏ/Giữ `that`: Được bỏ `that` khi MĐ danh từ làm TÂN NGỮ (*We know (that) the world is round*); BẮT BUỘC GIỮ `that` khi MĐ danh từ làm CHỦ NGỮ đầu câu hoặc ĐỒNG CÁCH (*That she doesn\'t understand spoken English is obvious* — CẤM bỏ `That` đầu câu!).\n• Quy tắc Trật tự Trần thuật (KHÔNG ĐẢO NGỮ): Trong mệnh đề danh từ luôn xếp `Từ nối + S + V`, bỏ trợ động từ `do/does/did`: *I couldn\'t hear what he said* (CẤM *what did he say*); *I wonder whose house that is* (CẤM *whose house is that*); *I don\'t know how many children they have*.\n• Phân biệt `What` vs `Which / That`: Dùng `what` (= *the thing(s) that*) khi PHÍA TRƯỚC KHÔNG CÓ danh từ tiền tố (*What the woman was saying was important*); dùng `that/which` nếu có danh từ đứng trước.\n• Phân biệt `Whether` vs `If`: `Whether` dùng ở MỌI VỊ TRÍ (đầu câu làm Chủ ngữ, sau giới từ, ngay trước `or not`: *whether or not he goes*, sau động từ); còn `If` CHỈ đứng làm tân ngữ động từ (và không ghép sát `if or not`).',
                examples: [
                    { en: 'Does anybody know how long this plane will be delayed, or whether it will take off before noon?', vi: 'Giữ nguyên trật tự S + V ("this plane will be", KHÔNG đảo "will this plane be"); dùng "whether".' },
                    { en: 'What I want is some quiet time to finish the report that you asked for.', vi: 'Đầu câu làm S dùng "What" (không có N trước); sau danh từ "the report" dùng MĐQH "that".' }
                ]
            }
        ],
        tables: [
            {
                title: 'Bảng đối chiếu Nhanh: Mệnh đề Danh từ vs Mệnh đề Quan hệ & Lỗi Trật tự',
                headers: ['Cấu trúc đối chiếu', 'Quy tắc chuẩn', 'Ví dụ đúng vs Sai thường gặp'],
                rows: [
                    ['MĐ Danh từ làm Chủ ngữ đầu câu', 'BẮT BUỘC giữ "That" (hay dùng Whether / Wh-) + V SỐ ÍT', 'That he failed surprised us. (CẤM bỏ That đầu câu!)'],
                    ['Trật tự câu hỏi gián tiếp trong MĐ danh từ', 'Từ hỏi + S + V (bỏ do/does/did, không đảo be/modal lên trước S)', 'I wonder whose bag this is. (SAI: *whose bag is this*)'],
                    ['What vs That / Which', 'What = Không có N đứng trước | That/Which = Có N đứng trước', 'Nothing. What I want is expensive. (SAI: *That I want*)'],
                    ['Whether vs If', 'Đầu câu / Sau giới từ / ngay cạnh "or not" → Bắt buộc WHETHER', 'Whether we go depends on rain. (SAI: *If we go depends...*)'],
                    ['MĐ đồng cách vs MĐ quan hệ (the news/fact + that)', 'Sau danh từ trừu tượng đã đủ V+O → dùng THAT (KHÔNG đổi thành which)', 'The fact that he lied hurt us. (SAI: *The fact which he lied*)']
                ]
            }
        ],
        vnNotes: [
            'Mệnh đề danh từ mở đầu câu làm Chủ ngữ (What..., That..., Whether..., How...) luôn đóng vai trò một thực thể đơn → động từ chính chia SỐ ÍT (`is / was / makes / depends`).',
            'Trong bài tập chuyển câu hỏi sang mệnh đề danh ngữ (*How old is the earth? → Do you know...*), luôn kéo động từ (`is / will / has`) ra SAU chủ ngữ và bỏ `do/does/did` (*Do you know how old the earth is?*).',
            'Không ghép đôi *"that what"* (*I don\'t understand what he wants*, KHÔNG viết *that what he wants*).'
        ]
    };

    const STAGE7_FILL_BLANK = {
        'Mệnh đề quan hệ (Who, Whom, Which, That, Whose)': [
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'ĐIỀN ĐẠI TỪ QUAN HỆ ĐÚNG SAU GIỚI TỪ WITHOUT',
                q: 'My older sister is the kindest mentor without _______ I could never have passed the scholarship interview.',
                ans: 'whom',
                acceptedAnswers: ['whom'],
                explain: 'Ngay sau giới từ "without" và thay cho danh từ chỉ người ("mentor") bắt buộc dùng "whom" (không dùng *who* hay *that*).'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'HOÀN THÀNH CỤM SỐ LƯỢNG TRONG MỆNH ĐỀ KHÔNG XÁC ĐỊNH (ALL/NONE OF ...)',
                q: 'Tom tried on three winter coats at the shop, none of _______ fitted him well.',
                ans: 'which',
                acceptedAnswers: ['which'],
                explain: 'Trong mệnh đề quan hệ không xác định sau dấu phẩy, cụm số lượng thay cho vật ("three winter coats") dùng "none of which" (CẤM *none of that*).'
            }
        ],
        'Rút gọn mệnh đề quan hệ (V-ing / V3-ed / To-V)': [
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'RÚT GỌN MỆNH ĐỀ QUAN HỆ SAU SỐ THỨ TỰ (THE FIRST ...)',
                q: 'Dr. Lan was the first Vietnamese researcher _______ (win) that international ecology medal.',
                ans: 'to win',
                acceptedAnswers: ['to win'],
                explain: 'Sau danh từ có số thứ tự ("the first researcher") ở dạng chủ động, rút gọn mệnh đề quan hệ bằng To-infinitive → "to win".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHỌN TO-V HAY V-ING CHO MỆNH ĐỀ CHỈ MỤC ĐÍCH KHÁC CHỦ NGỮ',
                q: 'Here is the green registration card _______ (for you / fill) in before joining the library.',
                ans: 'for you to fill',
                acceptedAnswers: ['for you to fill'],
                explain: 'Rút gọn mệnh đề quan hệ chỉ mục đích có chủ ngữ riêng khác với vế đầu → dùng "for + Object + to-infinitive" → "for you to fill".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'RÚT GỌN MỆNH ĐỀ QUAN HỆ BỊ ĐỘNG BẰNG PHÂN TỪ',
                q: 'None of the guests _______ (invite) to the riverside farewell dinner arrived late.',
                ans: 'invited',
                acceptedAnswers: ['invited'],
                explain: 'Khách được mời ("who were invited" — bị động) → rút gọn thành quá khứ phân từ V3/ed "invited".'
            }
        ],
        'Mệnh đề danh ngữ (Noun Clauses: What, Whether)': [
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'ĐIỀN TỪ NỐI BẮT BUỘC ĐẦU CÂU KHI MỆNH ĐỀ DANH TỪ LÀM CHỦ NGỮ',
                q: '_______ the coach changed the training schedule surprised all twelve players.',
                ans: 'That',
                acceptedAnswers: ['that'],
                explain: 'Mệnh đề danh ngữ hoàn chỉnh đứng làm Chủ ngữ đầu câu (chủ ngữ giả có thể thay bằng "It surprised... that...") bắt buộc giữ từ nối "That" ở đầu câu.'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHUYỂN CÂU HỎI SANG TRẬT TỰ MỆNH ĐỀ DANH NGỮ (WHOSE BAG IS THIS?)',
                q: 'Someone left this umbrella near the doorway. I wonder whose umbrella _______ (this / be).',
                ans: 'this is',
                acceptedAnswers: ['this is'],
                explain: 'Bên trong mệnh đề danh ngữ giữ trật tự trần thuật "S + V" (KHÔNG đảo động từ *is this*) → "this is".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'ĐIỀN TỪ ĐÚNG SAU GIỚI TỪ (KHÔNG DÙNG IF)',
                q: 'We spent twenty minutes talking about _______ we should take the morning train or the coach.',
                ans: 'whether',
                acceptedAnswers: ['whether'],
                explain: 'Sau giới từ ("about") và có cặp chọn lựa ("... or ..."), bắt buộc dùng "whether", KHÔNG dùng "if".'
            }
        ]
    };

    window.registerGrammarChapter({
        pedagogyBySlug: {
            'relative-clauses': RELATIVE_CLAUSES_PEDAGOGY,
            'reduced-relative-clauses': REDUCED_RELATIVE_PEDAGOGY,
            'noun-clauses': NOUN_CLAUSES_PEDAGOGY
        },
        fillBlankBank: STAGE7_FILL_BLANK
    });
})();
