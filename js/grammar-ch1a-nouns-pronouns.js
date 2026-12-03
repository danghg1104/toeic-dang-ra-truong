/**
 * CHƯƠNG 1A: DANH TỪ (SỐ ÍT / SỐ NHIỀU / PHÁT ÂM / CHỨC NĂNG), SỞ HỮU CÁCH ('s / s' / of) & ĐẠI TỪ (9 LOẠI)
 * Biên soạn đầy đủ từng tiểu mục, bảng tra, danh sách từ cần nhớ và lưu ý ngoại lệ theo mạch Mai Lan Hương.
 */
(function () {
    'use strict';

    if (typeof window.registerGrammarChapter !== 'function') return;

    const NOUNS_PEDAGOGY = {
        subtitle: 'Phân loại, Danh từ ghép, 10 quy tắc Số nhiều, Phát âm -s/-es, Bất quy tắc & 7 Chức năng (Chương 1 MLH)',
        coreConcept: 'Trong tiếng Việt danh từ không đổi hình thức theo số lượng, nhưng tiếng Anh chia rạch ròi Danh từ đếm được (có số ít/số nhiều) và Danh từ không đếm được (chỉ chia số ít, không gắn a/an hay -s), đồng thời có các ngoại lệ về hình thức -s và danh từ gốc Hy Lạp/Latin.',
        classifications: [
            {
                title: 'I. Phân loại cốt lõi: Cụ thể vs Trừu tượng & Danh từ tập hợp',
                detail: '1) Danh từ cụ thể (Concrete): chỉ người/vật cảm nhận qua giác quan — chia thành Danh từ chung (common: table, dog, pen), Danh từ tập hợp (collective: family, crowd, team, police, government, cattle — chú ý nhiều từ mang nghĩa số nhiều) và Danh từ riêng (proper: John, France, the Thames).\n2) Danh từ trừu tượng (Abstract): chỉ tính chất, trạng thái, hoạt động (beauty, charity, existence, fear, departure).',
                examples: [
                    { en: 'The family are planning a summer trip to Da Lat.', vi: 'Cả gia đình (nhấn mạnh các thành viên) đang lên kế hoạch đi Đà Lạt.' },
                    { en: 'Honesty and courage build lasting trust among teammates.', vi: 'Sự trung thực và lòng can đảm (danh từ trừu tượng) xây dựng niềm tin bền vững.' }
                ]
            },
            {
                title: 'II. Danh từ đếm được vs Không đếm được & Danh từ đổi nghĩa',
                detail: 'Danh từ đếm được có dạng số ít (dùng được a/an) và số nhiều (dùng số đếm, some/any/many/few). Danh từ không đếm được (wool, butter, water, furniture, news, information, advice, luggage, equipment, homework, rice) chỉ ở số ít, dùng some/any/much/little và đếm qua ĐƠN VỊ ĐO LƯỜNG (three bottles of milk, a bowl of rice, a piece of information/advice, two loaves of bread).\nĐặc biệt, nhiều danh từ vừa đếm được vừa không đếm được nhưng ĐỔI NGHĨA: glass (thủy tinh) vs a glass (cái ly) / glasses (mắt kính); paper (giấy) vs some papers (báo chí/giấy tờ); hair (mái tóc) vs a hair (1 sợi tóc); work (công việc) vs works (tác phẩm); coffee/beer/tea (nói chung) vs two coffees (= two cups of coffee).',
                examples: [
                    { en: 'I would like some tissue paper, and Dad went out to buy some papers.', vi: 'Tôi muốn ít giấy lụa (không đếm được), còn bố ra ngoài mua vài tờ báo (đếm được).' },
                    { en: 'Waiter, could we have two iced coffees and two loaves of garlic bread?', vi: 'Phục vụ ơi, cho hai ly cà phê đá và hai ổ bánh mì bơ tỏi nhé.' }
                ]
            },
            {
                title: 'III. Danh từ ghép (Compound Nouns) & Cách biến đổi sang số nhiều',
                detail: 'Danh từ ghép gồm 2 từ trở lên ghép liền (toothpick, cupboard), có gạch nối (mother-in-law, writing-table) hoặc tách rời (swimming pool, river bank). Cấu tạo thường gặp:\n• N + N (schoolboy, bus driver, kitchen table) → đổi số nhiều ở DANH TỪ THỨ HAI (toothbrushes, boy-friends).\n• Adj + N (blackboard, greenhouse, quicksilver) → đổi số nhiều ở thành phần sau (blackboards).\n• N + V-ing (weight-lifting, bird-watching) & V-ing + N (waiting-room, driving licence, washing-machine) → thêm -s ở cuối (washing machines).\n• N + giới từ / trạng từ / tính từ (passer-by, looker-on, mother-in-law, secretary-general) → ĐỔI SỐ NHIỀU Ở DANH TỪ ĐẦU TIÊN (passers-by, lookers-on, mothers-in-law, courts-martial).\n• Trường hợp ngoại lệ đổi CẢ HAI THÀNH PHẦN: man driver → men drivers, woman doctor → women doctors.',
                examples: [
                    { en: 'Several passers-by helped pick up the dropped oranges at the crossroads.', vi: 'Vài người qua đường (passers-by) đã giúp nhặt những quả cam rơi ở ngã tư.' },
                    { en: 'Two women doctors and three men nurses attended the morning workshop.', vi: 'Hai nữ bác sĩ và ba nam y tá tham dự buổi hội thảo sáng.' }
                ]
            },
            {
                title: 'IV. Quy tắc phát âm đuôi -s / -es (3 cách đọc chuẩn)',
                detail: '• Đọc /ɪz/ khi đứng sau âm xuýt (/s/, /z/, /ʃ/, /ʒ/, /tʃ/, /dʒ/): watches, boxes, bridges, buses, crashes, buzzes.\n• Đọc /s/ khi đứng sau các âm vô thanh (/p/, /f/, /t/, /k/, /θ/): cups, cats, books, beliefs, cloths.\n• Đọc /z/ khi đứng sau nguyên âm (a, e, i, o, u) và các phụ âm hữu thanh còn lại (/b/, /v/, /ð/, /d/, /g/, /l/, /m/, /n/, /ŋ/, /r/...): toys, lessons, trees, knives, ends, dreams, hills, songs.',
                examples: [
                    { en: 'She washed four dishes, two boxes, and three glass cups before dinner.', vi: 'Dishes /ɪz/, boxes /ɪz/, còn cups đọc là /s/.' }
                ]
            },
            {
                title: 'V. Mâu thuẫn giữa hình thức số và nghĩa của danh từ & 7 Chức năng trong câu',
                detail: '• Hình thức SỐ ÍT nhưng nghĩa SỐ NHIỀU (chia động từ số nhiều): police, cattle, people, clergy, army/family/team/government (khi nhấn mạnh từng cá nhân).\n• Hình thức tận cùng -s (tưởng số nhiều) nhưng nghĩa SỐ ÍT (luôn chia số ít): news (tin tức), môn học (physics, mathematics, economics), bệnh tật (mumps, measles, rickets), trò chơi (billiards, dominoes).\n• 7 Chức năng của Danh từ trong câu: (1) Chủ ngữ (Subject); (2) Tân ngữ trực tiếp & gián tiếp (ask the thief a lot of questions); (3) Tân ngữ của giới từ (listen to music); (4) Bổ ngữ của chủ ngữ sau be/become/seem (He is my closest friend); (5) Bổ ngữ của tân ngữ (They elected him president); (6) Thành phần ngữ giới từ (in a different tone); (7) Đồng vị ngữ — Appositive (his father, a general, ...).',
                examples: [
                    { en: 'The police are questioning witnesses while the news is spreading quickly.', vi: '"police" luôn chia số nhiều (are), còn "news" luôn chia số ít (is).' },
                    { en: 'The club members unanimously elected Minh president for the new school year.', vi: 'Minh làm tân ngữ, còn "president" là danh từ làm bổ ngữ cho tân ngữ.' }
                ]
            }
        ],
        tables: [
            {
                title: 'Bảng 1: 10 Quy tắc chuyển Danh từ sang Số nhiều (kèm Ngoại lệ quan trọng)',
                caption: 'Tổng hợp đầy đủ mục 4.1 (a → h) theo chuẩn sách Mai Lan Hương',
                headers: ['Nhóm quy tắc', 'Cách đổi', 'Ví dụ chuẩn & Ngoại lệ hay thi'],
                rows: [
                    ['Thông thường / Chữ cái, chữ số', 'Thêm -s (chữ cái/số/ký hiệu thêm \'s)', 'boy → boys; house → houses; two 9\'s; dot your i\'s; two c\'s'],
                    ['Tận cùng -s, -sh, -ch, -x, -z', 'Thêm -es (đọc /ɪz/)', 'dish → dishes; church → churches; box → boxes; bus → buses; quiz → quizzes'],
                    ['Tận cùng phụ âm + y vs nguyên âm + y', 'Phụ âm+y → ies; Nguyên âm+y & Tên riêng → -s', 'baby → babies; party → parties | day → days; key → keys; the Kennedys; Februarys'],
                    ['Tận cùng -f hoặc -fe', '12 từ đổi -ves / Các từ khác +s / 2 dạng', 'Đổi -ves: calf, half, knife, leaf, life, loaf, self, sheaf, chef/thief (lưu ý: chef → chefs!), wife, wolf → knives, leaves, wives | Thêm -s: roof → roofs, cliff → cliffs, handkerchief → handkerchiefs | 2 dạng: scarf → scarfs/scarves, dwarf, wharf, hoof'],
                    ['Tận cùng -o', 'Phụ âm+o → -es | Nguyên âm+o / vay mượn / viết tắt → -s', 'tomatoes, potatoes, heroes, echoes | radios, pianos, zoos, photos | 2 dạng: volcanos/volcanoes, tornados/tornadoes, mangos/mangoes, mosquitos/mosquitoes'],
                    ['Số nhiều bất quy tắc (đổi gốc từ)', 'Biến đổi nguyên âm hoặc đuôi cổ', 'man → men; woman → women; tooth → teeth; foot → feet; child → children; mouse → mice; louse → lice; goose → geese; person → people; ox → oxen'],
                    ['Giữ nguyên không đổi & Đuôi -s không đổi', 'Số ít = Số nhiều', 'Không đổi: sheep, deer, fish, swine, aircraft, craft, trout, salmon, squid, carp | Có -s sẵn: means, works (nhà máy), species, series, headquarters, crossroads, barracks, Swiss'],
                    ['Danh từ CHỈ có dạng số nhiều', 'Luôn chia động từ SỐ NHIỀU', 'Quần áo 2 ống: pants, pyjamas, trousers, jeans | Dụng cụ 2 nhánh: scissors, glasses, scales, binoculars, tongs | Khác: clothes, goods, savings, stairs, surroundings, earnings, outskirts'],
                    ['Danh từ gốc Hy Lạp / Latin', 'Đổi theo quy luật học thuật', 'criterion → criteria; phenomenon → phenomena; datum → data; bacterium → bacteria; curriculum → curricula; basis → bases; crisis → crises; analysis → analyses; hypothesis → hypotheses; focus → foci/focuses; cactus → cacti; fungus → fungi/funguses; formula → formulae/formulas; vertebra → vertebrae']
                ]
            },
            {
                title: 'Bảng 2: Danh từ có 2 hình thức số nhiều với 2 nghĩa khác nhau',
                headers: ['Số ít', 'Hình thức 1 & Nghĩa', 'Hình thức 2 & Nghĩa'],
                rows: [
                    ['brother', 'brothers (các anh/em trai)', 'brethren (đồng đạo, đồng đội)'],
                    ['cloth', 'cloths (các mảnh vải)', 'clothes (quần áo — luôn số nhiều)'],
                    ['penny', 'pennies (từng đồng xu lẻ)', 'pence (tổng giá trị tiền xu)'],
                    ['staff', 'staffs (đội ngũ nhân viên)', 'staves (các khuông nhạc / thanh gỗ)']
                ]
            }
        ],
        wordLists: [
            {
                title: 'Danh từ KHÔNG đếm được hay bị học viên Việt thêm -s nhầm',
                subtitle: 'Bấm loa để luyện phát âm đúng',
                items: [
                    { word: 'information / advice', note: 'Không đếm được (dùng a piece of)', en: 'She gave me two pieces of useful advice.', vi: 'Cô ấy cho tôi hai lời khuyên hữu ích.' },
                    { word: 'news / luggage / baggage', note: 'News có -s nhưng chia số ít', en: 'All our luggage is already on the bus.', vi: 'Toàn bộ hành lý của chúng ta đã ở trên xe buýt.' },
                    { word: 'furniture / equipment', note: 'Danh từ tổng hợp không đếm được', en: 'Modern laboratory equipment costs a lot of money.', vi: 'Thiết bị phòng thí nghiệm hiện đại tốn rất nhiều tiền.' },
                    { word: 'knowledge / traffic / work', note: 'Khái niệm trừu tượng / giao thông', en: 'Morning traffic in Hanoi is quite heavy.', vi: 'Giao thông buổi sáng ở Hà Nội khá đông.' }
                ]
            }
        ],
        vnNotes: [
            'Tên riêng người/gia đình không bị bỏ chữ y thành -ies: nói "the Kennedys" (gia đình Kennedy), "three Davids" (3 người tên David), "The Smiths are/is on holiday".',
            'Lưu ý riêng từ "chef" (đầu bếp): tận cùng bằng -f nhưng KHÔNG đổi thành -ves mà chỉ thêm -s ("chefs"), tương tự "roofs", "beliefs", "cliffs".',
            'Không dùng mạo từ a/an với danh từ luôn số nhiều ("a scissors" hay "a news" đều SAI); muốn đếm cặp dùng "a pair of scissors/glasses/trousers".',
            'Mở rộng từ cùng gốc -er/-ee/-tion để không nhầm danh từ chỉ người và danh từ chỉ vật trong câu chia vị trí.'
        ]
    };

    const POSSESSIVE_TOPIC = {
        slug: 'possessive-nouns',
        insertAfterSlug: 'nouns-and-noun-phrases',
        categorySlug: 'parts-of-speech',
        title: 'Sở hữu cách (\'s / s\' / of + Danh từ)',
        targetTags: ['Nền tảng Việt', 'TOEIC · VSTEP'],
        level: '0-500',
        description: 'Làm chủ quy tắc đặt \'s hay dấu phẩy \', phân biệt sở hữu chung/riêng, lược danh từ chỉ địa điểm quen thuộc và khi nào bắt buộc dùng "of" hoặc sở hữu cách kép.',
        goldenRule: {
            title: 'Quy tắc cốt lõi Sở hữu cách:',
            formulas: [
                'Người/Động vật/Thời gian + \'s (số ít) hoặc s\' (số nhiều có -s)',
                'Đồ vật / Ý tưởng: The + N1 + of + N2',
                'Sở hữu kép: a / an / this + N + of + N\'s'
            ],
            note: 'Khi dùng sở hữu cách \'s, phải BỎ mạo từ (a, an, the) đứng trước vật "bị sở hữu" (the plays of Shakespeare = Shakespeare\'s plays).'
        },
        quickTips: [
            'Số ít hoặc bất quy tắc không có -s (the children) → thêm \'s (the children\'s room).',
            'Số nhiều đã có -s sẵn (my parents, the Smiths) → chỉ thêm dấu phẩy (\') ở cuối (my parents\' house).',
            'Chung vs Riêng: "Joe and Ann\'s children" (con chung 1 nhóm) ≠ "Joe\'s and Ann\'s children" (con riêng 2 nhóm).'
        ],
        mentalModel: {
            explanation: 'Xác định chủ sở hữu là Người/Thời gian hay Đồ vật, kiểm tra số ít/nhiều có -s cuối chưa, rồi chọn \'s, dấu phẩy \', hay cấu trúc of.',
            flowSteps: [
                { step: 1, label: 'Xem loại chủ sở hữu', action: 'Người/động vật/tổ chức/thời gian dùng \'s; đồ vật/ý tưởng dùng of + N.' },
                { step: 2, label: 'Kiểm tra đuôi -s', action: 'Chưa có -s hoặc số nhiều bất quy tắc → \'s; số nhiều có -s → \'.' },
                { step: 3, label: 'Kiểm tra rút gọn & sở hữu kép', action: 'Lược house/shop (at Bill\'s), cụm có mạo từ a/an (a friend of my father\'s).' }
            ]
        },
        quickFormulas: [
            { id: 'qf_pos_1', formula: 'Danh từ ghép & cụm từ: gắn \'s vào từ CUỐI CÙNG (my brother-in-law\'s car)' },
            { id: 'qf_pos_2', formula: 'Thời gian / Tiền bạc / Khoảng cách: a week\'s holiday, ten minutes\' break, today\'s news' }
        ],
        usageComparison: {
            leftBox: {
                title: 'Dùng Sở hữu cách (\'s / \')',
                items: [
                    'Danh từ chỉ người & động vật: the girl\'s name, the horse\'s tail',
                    'Tên châu lục, quốc gia, thành phố, tổ chức: Vietnam\'s economy, the company\'s success',
                    'Thời gian, khoảng thời gian, tiền bạc: a week\'s holiday, ten minutes\' break, fifty dollars\' worth',
                    'Thành ngữ cố định: a stone\'s throw, for God\'s sake, death\'s door, journey\'s end'
                ],
                note: 'Bắt buộc dùng \'s khi chủ sở hữu là tên riêng người (John\'s house).'
            },
            rightBox: {
                title: 'Bắt buộc dùng "of + Danh từ"',
                items: [
                    'Đồ vật, sự việc, ý tưởng trừu tượng: the roof of the house, the result of the match',
                    'Danh từ bị sở hữu đi kèm "a / an": I\'m a big fan of Sting.',
                    'Từ chỉ vị trí: the top / bottom / end / front / back / middle / edge of...',
                    'Người nhưng có cụm từ hoặc mệnh đề dài bổ nghĩa sau: the name card of a girl I met on the train'
                ],
                note: 'Hoặc dùng Danh từ + Danh từ với đồ vật quen thuộc: the car keys, the church roof.'
            }
        },
        traps: [
            {
                id: 1,
                title: 'Bẫy dùng \'s cho danh từ chỉ đồ vật hoặc vị trí trang/bàn',
                explanation: 'Không nói "the book\'s name" hay "the page\'s top"; với vật vô tri và các từ top/bottom/end/beginning phải dùng "of".',
                wrongExample: 'Write your full name at the page\'s top before answering.',
                rightExample: 'Write your full name at the top of the page before answering.'
            },
            {
                id: 2,
                title: 'Bẫy quên bỏ dấu phẩy ở số nhiều hoặc thêm s thừa vào tên riêng / sở hữu chung',
                explanation: 'Với danh từ số nhiều có -s như "ten minutes", "my parents", chỉ thêm dấu phẩy (\') chứ KHÔNG viết "parents\'s" hay "minutes\'s".',
                wrongExample: 'Students usually have a ten minutes\'s break between lessons.',
                rightExample: 'Students usually have a ten minutes\' break between lessons.'
            }
        ],
        examples: [
            { id: 1, sentenceEn: 'We had dinner at my uncle\'s before walking home in ten minutes\' time.', sentenceVi: 'Chúng tôi ăn tối ở nhà chú tôi (lược chữ house) trước khi đi bộ về nhà trong 10 phút.' },
            { id: 2, sentenceEn: 'A daughter of Mr. Brown\'s won first prize in the city essay contest.', sentenceVi: 'Một người con gái của ông Brown (sở hữu cách kép = one of Mr. Brown\'s daughters) đã đoạt giải nhất.' }
        ],
        pedagogy: {
            subtitle: 'Cách thành lập \'s / s\', Lược danh từ, Quy tắc dùng Of & Sở hữu cách kép (Mục V Chương 1 MLH)',
            coreConcept: 'Sở hữu cách (\'s / s\') diễn tả quyền sở hữu hoặc quan hệ gắn bó. Học sinh Việt thường nhầm giữa \'s (cho người, động vật, thời gian, tổ chức) và of + danh từ (cho đồ vật, cụm từ dài), cũng như quên bỏ mạo từ đứng trước danh từ bị sở hữu.',
            classifications: [
                {
                    title: '1. 5 quy tắc thêm \'s hoặc dấu phẩy (\') chuẩn xác',
                    detail: 'a) Danh từ số ít & danh từ số nhiều KHÔNG tận cùng bằng -s → thêm \'s (my father\'s car, the children\'s room).\nb) Danh từ số nhiều đã tận cùng bằng -s → CHỈ thêm dấu phẩy (\') (my parents\' house, the Smiths\' car, a girls\' school, the eagles\' nest).\nc) Danh từ số ít hoặc tên riêng tận cùng bằng -s → thêm \'s (phổ biến) hoặc (\') đều đúng (my boss\'s office / my boss\' office; Charles\'s mother); riêng tên cổ điển thường chỉ thêm (\') (Archimedes\' Law).\nd) Danh từ ghép & cụm từ → gắn \'s vào từ CUỐI CÙNG (my brother-in-law\'s guitar, the commander-in-chief\'s directions, Henry the Eighth\'s six wives, the man next door\'s wife).\ne) Sở hữu chung vs Sở hữu riêng: "Joe and Ann\'s children" (con chung của Joe và Ann) vs "Joe\'s and Ann\'s children" (con riêng của mỗi người).',
                    examples: [
                        { en: 'The children\'s toys are neatly kept inside their parents\' bedroom.', vi: '"children" không có -s nên dùng \'s; "parents" là số nhiều có -s nên chỉ dùng dấu phẩy \'.' },
                        { en: 'My sister-in-law\'s bakery is only a stone\'s throw from the bus stop.', vi: 'Danh từ ghép thêm \'s ở từ cuối; "a stone\'s throw" nghĩa là cách một quãng rất ngắn.' }
                    ]
                },
                {
                    title: '2. Lược bỏ danh từ sau \'s & Sở hữu cách kép (Double Possessive)',
                    detail: '• Có thể dùng \'s đứng một mình khi danh từ phía sau là địa điểm quen thuộc (house, shop, school, church, hospital, office, surgery, firm): go to the doctor\'s (= doctor\'s surgery), at Bill\'s (= Bill\'s house), at the butcher\'s (= butcher\'s shop), St. Joseph\'s (= St. Joseph\'s church); hoặc khi danh từ đó đã nhắc ở vế trước (This isn\'t my book. It\'s my brother\'s).\n• Sở hữu cách kép (dùng cả "of" lẫn "\'s"): dùng khi nhấn mạnh một cá thể trong tập hợp thuộc sở hữu của ai đó (a play of Shaw\'s = one of Shaw\'s plays; a daughter of Mr. Brown\'s = one of Mr. Brown\'s daughters; that new motorbike of Minh\'s).',
                    examples: [
                        { en: 'You can buy fresh bread at the baker\'s before visiting Grandma at St. Paul\'s.', vi: '"the baker\'s" = tiệm bánh; "St. Paul\'s" = bệnh viện/nhà thờ St. Paul.' },
                        { en: 'We watched a classic play of Shakespeare\'s during our literature class.', vi: 'Sở hữu cách kép "a play of Shakespeare\'s" = một trong những vở kịch của Shakespeare.' }
                    ]
                }
            ],
            tables: [
                {
                    title: 'Bảng đối chiếu: Khi nào dùng \'s / \' — Khi nào dùng OF + Danh từ',
                    headers: ['Trường hợp', 'Cấu trúc đúng', 'Ví dụ chuẩn & Lỗi cần tránh'],
                    rows: [
                        ['Tên riêng, người, động vật', 'N + \'s / \'', 'Mr. Evans\'s daughter (KHÔNG dùng the daughter of John)'],
                        ['Đồ vật, sự việc trừu tượng', 'the + N1 + of + N2 (hoặc N + N)', 'the roof of the church, the keys of the car (hoặc the car keys) — TRÁNH the church\'s roof'],
                        ['Vị trí (top, bottom, end, middle, front, back)', 'the + vị trí + of + N', 'the top of the page, the beginning of the month'],
                        ['Khoảng thời gian, tiền bạc, giá trị', 'Thời gian/Tiền + \'s / \'', 'a week\'s holiday, ten minutes\' break, a pound\'s worth of stamps'],
                        ['Danh từ người có cụm/mệnh đề dài sau', 'N1 + of + N2 (cụm dài)', 'the directions of the man with a whistle'],
                        ['Chủ sở hữu đi sau a/an hoặc nhấn 1 trong nhiều', 'Sở hữu kép: a/an + N + of + N\'s', 'a friend of my father\'s (= one of my father\'s friends)']
                    ]
                }
            ],
            vnNotes: [
                'Khi đổi từ "the + vật + of + người" sang sở hữu cách \'s, BẮT BUỘC bỏ "the/a/an" trước vật bị sở hữu: "the daughter of the politician" → "the politician\'s daughter" (KHÔNG nói "the politician\'s the daughter").',
                'Với danh từ chỉ địa điểm công cộng hoặc tổ chức (city, school, government, company, train), cả hai dạng "the company\'s success" và "the success of the company" đều chấp nhận được.',
                'Phân biệt sở hữu cách \'s với viết tắt của "is/has": "It\'s (= It is) raining" ≠ "The dog wagged its tail" (tính từ sở hữu không có dấu phẩy).'
            ]
        },
        questions: [
            { q: 'My grandparents live in a quiet house. That wooden house is _______.', options: ['A. my grandparent\'s', 'B. my grandparents\'', 'C. of my grandparents', 'D. my grandparents\'s'], ans: 'B. my grandparents\'', explain: '"grandparents" là danh từ số nhiều đã có -s ở cuối nên chỉ thêm dấu phẩy (\') mà không thêm -s nữa -> B.', tier: 1 },
            { q: 'We should write our student ID numbers clearly at _______ before turning in the paper.', options: ['A. the page\'s top', 'B. the top\'s page', 'C. the top of the page', 'D. top of page'], ans: 'C. the top of the page', explain: 'Với các danh từ chỉ vị trí (top, bottom, end, beginning, middle, side) dùng cấu trúc "the top of the page" -> C.', tier: 1 },
            { q: 'After three months of hard study, our class is looking forward to a _______ in the mountains.', options: ['A. week\'s holiday', 'B. holiday\'s week', 'C. weeks\'s holiday', 'D. week of holiday'], ans: 'A. week\'s holiday', explain: 'Cụm danh từ chỉ khoảng thời gian số ít (1 tuần) dùng sở hữu cách \'s -> "a week\'s holiday".', tier: 2 },
            { q: 'I met _______ on my morning walk around Hoan Kiem Lake yesterday.', options: ['A. a friend of my brother', 'B. a friend of my brother\'s', 'C. my brother\'s a friend', 'D. a my brother\'s friend'], ans: 'B. a friend of my brother\'s', explain: 'Sở hữu cách kép khi có mạo từ "a/an" đi với chủ sở hữu người: "a friend of my brother\'s" (= one of my brother\'s friends).', tier: 2 },
            { q: 'Please ask _______ to sign this permission slip before the field trip.', options: ['A. Tom\'s and Mary\'s parents', 'B. Tom and Mary\'s parents', 'C. parents of Tom and Mary\'s', 'D. Tom and Mary parents\''], ans: 'A. Tom\'s and Mary\'s parents', explain: 'Trong ngữ cảnh nếu mỗi bạn có phụ huynh riêng (2 nhóm bố mẹ), gắn \'s vào từng tên; hoặc chú ý: "Tom\'s and Mary\'s" chỉ sở hữu riêng của từng người -> A.', tier: 2 },
            { q: 'The regional director praised _______ for delivering every client shipment ahead of schedule.', options: ['A. the logistics team\'s dedication', 'B. the dedication\'s logistics team', 'C. logistics team\'s the dedication', 'D. the team of logistics\' dedication'], ans: 'A. the logistics team\'s dedication', explain: 'Tổ chức/nhóm người dùng sở hữu cách \'s ("the logistics team\'s dedication"), và giữ nguyên không chèn mạo từ "the" trước danh từ bị sở hữu "dedication".', tier: 3 }
        ]
    };

    const PRONOUNS_PEDAGOGY = {
        subtitle: 'Trọn bộ 9 loại Đại từ: Nhân xưng, Sở hữu, Phản thân, Chỉ định, Nghi vấn, Quan hệ, Phân bổ, Bất định & Hỗ tương (Chương 1 MLH)',
        coreConcept: 'Đại từ thay thế danh từ để câu ngắn gọn và tránh lặp, nhưng mỗi vị trí ngữ pháp (Chủ ngữ, Tân ngữ, Sở hữu độc lập, Phản thân, Bất định, Phân bổ) bắt buộc dùng đúng hình thái riêng. Học sinh Việt thường sai ở cấu trúc "It", "either/neither of", "everyone + their" và nhầm tính từ sở hữu với đại từ sở hữu.',
        classifications: [
            {
                title: '1. Đại từ nhân xưng (Personal) & Các cách dùng đặc biệt của "it"',
                detail: '• Dạng chủ ngữ (I, we, you, he, she, it, they) đứng trước động từ chia thì hoặc làm bổ ngữ trang trọng sau to be (It was I who chose this color).\n• Dạng tân ngữ (me, us, you, him, her, it, them) đứng sau ngoại động từ, sau MỌI GIỚI TỪ (Between you and me; without her), hoặc khi đứng trả lời một mình trong văn nói (Who spilt the coffee? ~ Me / Sorry, it was me).\n• Cách dùng của "It": (a) Chỉ đồ vật, con vật, em bé chưa rõ giới tính (The baby cried all night. It kept me awake); (b) Nhận dạng người trước khi nói he/she (Who was on the phone? ~ It was Vicky. She just called); (c) Chủ ngữ giả chỉ thời gian, thời tiết, khoảng cách, hành động/mệnh đề đi sau.',
                examples: [
                    { en: 'There was a knock at the door. I thought it was the postman; he always comes at 8 a.m.', vi: 'Dùng "it" để nhận dạng ai đó ở bước đầu, sau khi xác định rõ mới dùng "he".' },
                    { en: 'Please keep this secret just between you and me.', vi: 'Sau giới từ "between" phải dùng tân ngữ "me" (KHÔNG nói "between you and I").' }
                ]
            },
            {
                title: '2. Đại từ sở hữu (Possessive) & 3. Đại từ phản thân / nhấn mạnh (Reflexive & Emphatic)',
                detail: '• Đại từ sở hữu (mine, yours, his, hers, ours, theirs — KHÔNG có đại từ sở hữu cho "it", chỉ có tính từ sở hữu "its") thay thế cho "Tính từ sở hữu + N" và đứng MỘT MÌNH, KHÔNG dùng "the" phía trước (That coat is mine, NOT the mine). Có thể đứng đầu câu (Ours is the third house) hoặc trong sở hữu kép (a friend of mine).\n• Đại từ phản thân / nhấn mạnh (myself, yourself, himself, herself, itself, ourselves, yourselves, themselves):\n  - Chức năng phản thân: Chủ ngữ & Tân ngữ là cùng 1 đối tượng (She saw herself in the mirror), KHÔNG dùng thay tân ngữ bình thường sau giới từ chỉ vị trí.\n  - Chức năng nhấn mạnh: Đứng ngay sau danh từ/đại từ được nhấn mạnh hoặc cuối câu (I spoke to the president himself / I saw him do it myself).\n  - Thành ngữ cố định: by + oneself = alone / without help (He likes living by himself).',
                examples: [
                    { en: 'Tom is a close friend of mine; ours is the house right next to his.', vi: 'Sở hữu kép "of mine" và đại từ sở hữu "ours / his" đứng độc lập không kèm danh từ.' },
                    { en: 'Make yourselves comfortable! I wrote the whole speech myself.', vi: 'Chức năng phản thân (Make yourselves) và chức năng nhấn mạnh đứng cuối câu (myself).' }
                ]
            },
            {
                title: '4. Chỉ định (Demonstrative), 5. Nghi vấn (Interrogative), 6. Quan hệ (Relative) & 9. Hỗ tương (Reciprocal)',
                detail: '• Chỉ định: this/these (gần, giới thiệu người, chuyện sắp nói: Listen to this) vs that/those (xa, chuyện vừa nhắc; thay thế danh từ đã nói kèm (one/ones): I prefer those ones over there).\n• Nghi vấn (who, whom, whose, what, which): Who làm S hoặc O (giới từ luôn đẩy ra cuối: Who did you go with?); Whom trang trọng có thể kéo giới từ lên trước (To whom were you speaking?); Phân biệt WHICH (lựa chọn trong số lượng GIỚI HẠN: Which of these photos...?) vs WHAT (lựa chọn rộng rãi không giới hạn: What would you like to drink?).\n• Quan hệ (who, whom, whose, which, that): nối mệnh đề phụ vào danh từ đứng trước.\n• Hỗ tương (Reciprocal): each other & one another (= lẫn nhau): Sue and Ann helped each other / one another.',
                examples: [
                    { en: 'We have three herbal teas left: green, jasmine, and mint. Which would you like?', vi: 'Số lượng lựa chọn có giới hạn (3 loại) nên dùng "Which", không dùng "What".' },
                    { en: 'Good classmates always respect and support each other during exam season.', vi: 'Đại từ hỗ tương "each other / one another" mang nghĩa hỗ trợ lẫn nhau.' }
                ]
            },
            {
                title: '7. Đại từ phân bổ (Distributive: all, most, each, both, either, neither) & 8. Đại từ bất định (Indefinite)',
                detail: '• Phân bổ: all (từ 3 trở lên, không dùng thay everybody), most (+ of + determiner + N), each (+ of + determiner + plural N + SINGULAR V), both (KHÔNG dùng "the" trước both: Both the children, NOT The both children), either (1 trong 2) & neither (cả 2 đều không) → "either of / neither of + determiner + plural N + SINGULAR V" (trang trọng; văn nói có thể chia số nhiều).\n• Bất định: nhóm some- (câu khẳng định, lời mời/đề nghị), nhóm any- (phủ định, nghi vấn, sau if/whether/hardly/without), nhóm no-/none (mang sẵn nghĩa phủ định nên CẤM phủ định kép: He said nothing, NOT He didn\'t say nothing; None of + N), nhóm every- (everyone, everybody, everything → luôn chia ĐỘNG TỪ SỐ ÍT!).',
                examples: [
                    { en: 'Neither of the books was published in Vietnam, though both look very helpful.', vi: '"Neither of + the + N(s)" chuẩn trang trọng chia động từ số ít (was); "both" chia số nhiều.' },
                    { en: 'If anybody calls while I am out, please tell them to leave a message.', vi: 'Chủ ngữ bất định "anybody" chia động từ số ít (calls), nhưng đại từ thay lại dùng "them/they/their".' }
                ]
            }
        ],
        tables: [
            {
                title: 'Bảng 1: Hệ thống 5 cột Đại từ nhân xưng – Sở hữu – Phản thân',
                headers: ['Chủ ngữ (S)', 'Tân ngữ (O)', 'Tính từ sở hữu (+ N)', 'Đại từ sở hữu (độc lập)', 'Phản thân / Nhấn mạnh'],
                rows: [
                    ['I', 'me', 'my', 'mine', 'myself'],
                    ['you', 'you', 'your', 'yours', 'yourself / yourselves'],
                    ['he', 'him', 'his', 'his', 'himself'],
                    ['she', 'her', 'her', 'hers', 'herself'],
                    ['it', 'it', 'its', '(không có)', 'itself'],
                    ['we', 'us', 'our', 'ours', 'ourselves'],
                    ['they', 'them', 'their', 'theirs', 'themselves']
                ]
            },
            {
                title: 'Bảng 2: Cách chia động từ & quy tắc đi kèm Đại từ phân bổ / Bất định',
                headers: ['Cấu trúc mẫu', 'Động từ / Quy tắc đi kèm', 'Ví dụ minh họa'],
                rows: [
                    ['Each / Either / Neither + of + the/my/these + N(s) / us / them', 'Trang trọng chia SỐ ÍT (văn thân mật có thể số nhiều với either/neither)', 'Each of us sees the world differently. Neither of the books was found.'],
                    ['All / Most / Some / Any / None + of + determiner + N', 'N đếm được số nhiều → V số nhiều (hoặc ít với any/none); N không đếm được → V số ít', 'Most of the apples were sweet. None of this money is mine.'],
                    ['Someone / Everybody / No one / Anything / Nothing', 'Động từ chia SỐ ÍT; câu hỏi đuôi & đại từ thay cho người dùng they/them/their, vật dùng it', 'Someone left their umbrella. Everything is ready, isn\'t it? Nobody called, did they?'],
                    ['Both (của 2 đối tượng)', 'Chia SỐ NHIỀU; không đặt "the" trước both', 'Both of my brothers live in Hue. (NOT The both...)'],
                    ['Each other / One another', 'Quan hệ qua lại 2 chiều (≠ themselves)', 'They looked at each other and smiled.']
                ]
            }
        ],
        wordLists: [
            {
                title: 'Cặp dễ nhầm trong nhóm Đại từ & Từ chỉ lượng',
                items: [
                    { word: 'its vs it\'s', note: 'its = của nó; it\'s = it is / it has', en: 'The town lost its only old cinema.', vi: 'Thị trấn đã mất rạp chiếu phim cũ duy nhất của nó.' },
                    { word: 'nobody / nothing vs any-', note: 'Không dùng phủ định kép với no-/nothing', en: 'She told nobody = She didn\'t tell anybody.', vi: 'Cô ấy không nói với ai cả.' },
                    { word: 'each vs all (cho người)', note: 'Không dùng all đứng một mình chỉ "mọi người"', en: 'Everybody enjoyed the party. (NOT All enjoyed)', vi: 'Mọi người đều thích bữa tiệc.' },
                    { word: 'other / another / the other', note: 'another + ít; other + nhiều; có s khi làm đại từ', en: 'I have two pens: one is blue, the other is black.', vi: 'Tôi có hai cây bút: một cây xanh, cây còn lại đen.' }
                ]
            }
        ],
        vnNotes: [
            'Các đại từ someone, somebody, anyone, anybody, no one, nobody, everyone, everybody mang động từ SỐ ÍT, nhưng đại từ thay thế & câu hỏi đuôi luôn dùng SỐ NHIỀU không phân biệt giới tính ("their / them / they"): "Someone left their luggage on the train." / "No one saw Tom, did they?". Còn "something / anything / nothing" dùng "it" ("Something went wrong, didn\'t it?").',
            'Nhóm someone, somebody, anyone, anybody, no one, nobody CÓ THỂ dùng sở hữu cách \'s: "Someone\'s passport has been stolen."',
            'Không dùng phủ định kép sau nothing / nobody / no one: nói "He said nothing" hoặc "He didn\'t say anything" (CẤM viết "He didn\'t say nothing").',
            'Sau giới từ (between, for, with, except) PHẢI dùng đại từ tân ngữ ("Between you and me"); không nhầm "its" với "it\'s".'
        ]
    };

    const STAGE2_FILL_BLANK = {
        'Danh từ (Nouns) & Cụm danh từ': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'VIẾT DẠNG SỐ NHIỀU ĐÚNG CỦA DANH TỪ TRONG NGOẶC',
                q: 'Every autumn, golden _______ (leaf) cover the stone paths around West Lake.',
                ans: 'leaves',
                acceptedAnswers: ['leaves'],
                explain: 'Danh từ tận cùng -f nằm trong nhóm 12 từ đổi f → -ves khi sang số nhiều: "leaf → leaves".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'VIẾT DẠNG SỐ NHIỀU BẤT QUY TẮC / DANH TỪ GHÉP',
                q: 'Noticeable weather _______ (phenomenon) are studied closely by geography students.',
                ans: 'phenomena',
                acceptedAnswers: ['phenomena'],
                explain: 'Danh từ gốc Hy Lạp tận cùng "-on" (phenomenon, criterion) đổi sang số nhiều thành "-a" → "phenomena".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'VIẾT DẠNG SỐ NHIỀU CỦA DANH TỪ GHÉP',
                q: 'Two helpful _______ (passer-by) stopped to return the student\'s dropped wallet.',
                ans: 'passers-by',
                acceptedAnswers: ['passers-by'],
                explain: 'Danh từ ghép dạng "N + giới từ/trạng từ" (passer-by, looker-on, mother-in-law) đổi số nhiều ở danh từ ĐẦU TIÊN → "passers-by".'
            }
        ],
        'Sở hữu cách (\'s / s\' / of + Danh từ)': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'ĐIỀN SỞ HỮU CÁCH ĐÚNG CHO DANH TỪ TRONG NGOẶC',
                q: 'Can you show me where the _______ (children) reading corner is in this library?',
                ans: "children's",
                acceptedAnswers: ["children's"],
                explain: '"children" là danh từ số nhiều bất quy tắc không có -s ở cuối nên phải thêm \'s → "children\'s".'
            },
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'ĐIỀN SỞ HỮU CÁCH CHO DANH TỪ SỐ NHIỀU CÓ -S',
                q: 'Tomorrow is Sunday, so I am going to help clean my _______ (parents) small garden.',
                ans: "parents'",
                acceptedAnswers: ["parents'"],
                explain: '"parents" là danh từ số nhiều đã có -s ở cuối nên CHỈ thêm dấu phẩy (\') → "parents\'".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'VIẾT CỤM SỞ HỮU THỜI GIAN ĐÚNG',
                q: 'After studying hard all morning, let\'s take a ten _______ (minutes) rest.',
                ans: "minutes'",
                acceptedAnswers: ["minutes'"],
                explain: 'Khoảng thời gian số nhiều ("ten minutes") đã có -s nên chỉ thêm dấu phẩy (\') → "minutes\'".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'ĐIỀN TỪ ĐỂ HOÀN THÀNH SỞ HỮU CÁCH KÉP HOẶC OF',
                q: 'We borrowed two English novels of my _______ (cousin) during summer break.',
                ans: "cousin's",
                acceptedAnswers: ["cousin's"],
                explain: 'Sở hữu cách kép nhấn mạnh một vài cuốn trong số sách của anh/chị họ dùng "of + N\'s" → "cousin\'s".'
            }
        ],
        'Đại từ (Pronouns: Phản thân, Sở hữu)': [
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'ĐIỀN ĐẠI TỪ PHÙ HỢP THAY CHO ĐẠI TỪ BẤT ĐỊNH (THEIR / ITS / HIS)',
                q: 'Someone forgot _______ (they) blue raincoat near the classroom doorway.',
                ans: 'their',
                acceptedAnswers: ['their'],
                explain: 'Dù "Someone" chia động từ số ít, nhưng vì không rõ giới tính nên tính từ/đại từ thay thế luôn dùng "their / them / they".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHIA ĐỘNG TỪ TO BE (WAS HOẶC WERE) VỚI NEITHER OF',
                q: 'Neither of those two library books _______ (be) available yesterday afternoon.',
                ans: 'was',
                acceptedAnswers: ['was', 'were'],
                explain: 'Theo văn phong chuẩn mực, "Neither of + determiner + plural N" chia động từ số ít "was" (văn thân mật chấp nhận "were").'
            }
        ]
    };

    window.registerGrammarChapter({
        extraTopics: [POSSESSIVE_TOPIC],
        pedagogyBySlug: {
            'nouns-and-noun-phrases': NOUNS_PEDAGOGY,
            'possessive-nouns': POSSESSIVE_TOPIC.pedagogy,
            'pronouns-reflexive-possessive': PRONOUNS_PEDAGOGY
        },
        fillBlankBank: STAGE2_FILL_BLANK
    });
})();
