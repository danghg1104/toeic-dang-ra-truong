/**
 * CHƯƠNG 1C: PHÂN LOẠI ĐỘNG TỪ (NỘI/NGOẠI ĐỘNG TỪ & CẶP DỄ NHẦM), ĐỘNG TỪ NỐI (LINKING VERBS),
 * ĐỘNG TỪ KHUYẾT THIẾU (MODAL VERBS & MODAL PERFECT), NGUYÊN MẪU (TO-V / BARE V) & DANH ĐỘNG TỪ (V-ING)
 * Biên soạn đầy đủ từng tiểu mục, bảng tra, danh sách từ cần nhớ và bài tập theo chuẩn Mai Lan Hương (tr.95–124).
 */
(function () {
    'use strict';

    if (typeof window.registerGrammarChapter !== 'function') return;

    const VERB_TYPES_TOPIC = {
        slug: 'verb-types-and-transitivity',
        insertAfterSlug: 'subject-verb-agreement',
        categorySlug: 'verb-forms-and-passive',
        title: 'Phân loại Động từ & Nội / Ngoại động từ',
        targetTags: ['Nền tảng Việt', 'TOEIC · VSTEP'],
        level: '0-500',
        description: 'Nắm vững ranh giới Ngoại động từ vs Nội động từ (quyết định chia Bị động & điền Giới từ), Trợ động từ chính (be/do/have), Động từ nối và 6 cặp động từ hay nhầm nhất (lie–lay, rise–raise, sit–set...).',
        goldenRule: {
            title: 'Quy tắc vàng Ngoại / Nội động từ:',
            formulas: [
                'Ngoại động từ (Vt): S + Vt + O (bắt buộc có tân ngữ trực tiếp → CHIA ĐƯỢC Bị động)',
                'Nội động từ (Vi): S + Vi (không cần tân ngữ → KHÔNG chia Bị động; muốn nối danh từ phải qua Giới từ: Vi + Prep + O)',
                'Lưỡng dụng: Một số động từ vừa là Vt vừa là Vi nhưng đổi nghĩa (grow plants vs flowers grow)'
            ],
            note: 'Học sinh Việt hay đặt nhầm giới từ vào sau ngoại động từ (discuss about X → SAI, đúng là discuss X) hoặc quên giới từ sau nội động từ (walk the fields → SAI, đúng là walk across the fields).'
        },
        quickTips: [
            'Các cặp hay bẫy: lie–lay–lain (nằm, Vi) ≠ lay–laid–laid (đặt, đẻ trứng, Vt); rise–rose–risen (tự tăng/mọc, Vi) ≠ raise–raised (nâng lên/nuôi, Vt).',
            'Động từ có 2 tân ngữ (give, send, lend, show, buy): S + V + IO + DO = S + V + DO + to/for + IO.',
            'Nội động từ thuần túy (happen, occur, arrive, sleep, die, laugh, cry, exist, belong) TUYỆT ĐỐI KHÔNG chia bị động.'
        ],
        mentalModel: {
            explanation: 'Kiểm tra động từ cần tác động trực tiếp lên đối tượng khác không: nếu hành động tự dừng lại ở chủ ngữ thì là Nội động từ (không O, không bị động).',
            flowSteps: [
                { step: 1, label: 'Đặt câu hỏi "cái gì / ai?" ngay sau V', action: 'Nếu câu bị hụt nghĩa nếu thiếu O (invite, surprise, raise, lay) → Ngoại động từ (Vt).' },
                { step: 2, label: 'Kiểm tra giới từ đi kèm', action: 'Nếu danh từ đứng sau là bổ ngữ không gian/chủ đề (walk across, talk about) → Nội động từ (Vi + Prep + O).' },
                { step: 3, label: 'Đối chiếu cặp song sinh Vt / Vi', action: 'Phân biệt rise vs raise, lie vs lay, sit vs set, fall vs fell, hang (treo đồ vs xử tử).' }
            ]
        },
        quickFormulas: [
            { id: 'qf_vt_1', formula: 'Chủ động 2 tân ngữ: sent me a postcard = sent a postcard TO me (nhóm bring/buy/make dùng FOR)' },
            { id: 'qf_vt_2', formula: 'V + O + OC (bổ ngữ tân ngữ): make sb angry, elect him president, regard Bill as father' }
        ],
        usageComparison: {
            leftBox: {
                title: 'Ngoại động từ (Transitive Verbs - Vt)',
                items: [
                    'Bắt buộc có tân ngữ trực tiếp theo sau: Let\'s invite Sally. (CẤM Let\'s invite.)',
                    'Có thể chia thể Bị động (Passive Voice): The report was submitted.',
                    'KHÔNG chèn giới từ thừa sau các Vt quen thuộc: discuss a plan, enter the room, marry John, approach the gate, mention the issue.',
                    'Các Vt điển hình: raise, lay, set, fell (đốn cây), make, surprise, elect, describe.'
                ],
                note: 'Ghi nhớ nhóm động từ thường tưởng có giới từ trong tiếng Việt nhưng tiếng Anh KHÔNG có: discuss, enter, reach, marry, attend, mention.'
            },
            rightBox: {
                title: 'Nội động từ (Intransitive Verbs - Vi)',
                items: [
                    'Tự đủ nghĩa, không cần tân ngữ trực tiếp: Do sit down. The children are playing.',
                    'KHÔNG chia được thể Bị động: What happened? (CẤM What was happened?).',
                    'Muốn nối tới danh từ bắt buộc mượn GIỚI TỪ: We walked across the fields. Let\'s talk about your plan.',
                    'Các Vi điển hình: rise, lie (nằm/nói dối), sit, fall, happen, occur, arrive, die, remain.'
                ],
                note: 'Trường hợp vừa Vt vừa Vi: run (chạy Vi vs điều hành công ty Vt); lose (thua cuộc Vi vs làm mất Vt).'
            }
        },
        traps: [
            {
                id: 1,
                title: 'Bẫy chia Bị động cho Nội động từ (happen, occur, arrive, rise, die)',
                explanation: 'Vì nội động từ không có tân ngữ nên không bao giờ đảo thành câu bị động. Phải luôn chia ở thể chủ động.',
                wrongExample: 'The serious traffic accident was happened near the bridge last night.',
                rightExample: 'The serious traffic accident happened near the bridge last night.'
            },
            {
                id: 2,
                title: 'Bẫy cặp ngoại – nội động từ lie / lay và rise / raise',
                explanation: '"lie" (nằm: lie – lay – lain) là nội động từ không có tân ngữ; "lay" (đặt/để: lay – laid – laid) là ngoại động từ bắt buộc có tân ngữ.',
                wrongExample: 'Yesterday afternoon, the tired cat laid quietly on the sunny sofa.',
                rightExample: 'Yesterday afternoon, the tired cat lay quietly on the sunny sofa.'
            }
        ],
        examples: [
            { id: 1, sentenceEn: 'Sunflowers rise toward the morning light while farmers raise chickens in the yard.', sentenceVi: '"rise" (nội động từ) không có tân ngữ; "raise" (ngoại động từ) tác động trực tiếp lên tân ngữ "chickens".' },
            { id: 2, sentenceEn: 'Please lay the clean towels on the bed so Grandma can lie down and rest.', sentenceVi: '"lay + O" (đặt vật gì xuống) khác với "lie" (tự nằm xuống).' }
        ],
        pedagogy: {
            subtitle: 'Ngoại động từ vs Nội động từ, Quy tắc 2 tân ngữ, Trợ động từ (be/do/have) & 6 Cặp hay nhầm (Chương 1 MLH tr.95–97)',
            coreConcept: 'Phân biệt Ngoại động từ (Vt — cần tân ngữ trực tiếp, chia được bị động) và Nội động từ (Vi — dừng ở chủ thể, không chia bị động, nối danh từ qua giới từ) là nền tảng để tránh 50% lỗi thừa/thiếu giới từ và sai thể bị động.',
            classifications: [
                {
                    title: 'I. Ngoại động từ (Vt), Nội động từ (Vi) & Động từ lưỡng dụng',
                    detail: '• Ngoại động từ diễn tả hành động tác động trực tiếp lên người/vật (Let\'s invite Sally; You surprised me). Một số Vt mang 2 tân ngữ: gián tiếp (IO) & trực tiếp (DO) → send me a postcard = send a postcard to me; hoặc V + O + Bổ ngữ tân ngữ (I find her attitude strange; They elected him president; regard Bill as his father).\n• Nội động từ diễn tả hành động dừng lại ở người thực hiện, không có tân ngữ trực tiếp (Do sit down; The children are playing). Khi theo sau có danh từ, đó là tân ngữ của giới từ (walk across the fields, NOT walk the fields; talk about your plan, NOT talk your plan).\n• Động từ vừa Vt vừa Vi nhưng ĐỔI NGHĨA: We lost (thua) vs We lost the match (thua trận); He ran fast (chạy) vs run a business (quản lý doanh nghiệp); Flowers grow (mọc) vs grow flowers (trồng hoa).',
                    examples: [
                        { en: 'They elected Minh team leader, and everyone agreed to discuss the plan together.', vi: '"elect + O + N" là Vt có bổ ngữ; "discuss" là Vt nên đi thẳng với "the plan" (không dùng about).' },
                        { en: 'Flowers grow naturally here, though my aunt also grows roses by the fence.', vi: '"grow" vừa là Vi (mọc) vừa là Vt (trồng).' }
                    ]
                },
                {
                    title: 'II. Động từ có quy tắc vs Bất quy tắc & Trợ động từ chính (be, do, have)',
                    detail: '• Động từ có quy tắc thêm -ed để tạo V2 và V3 (work – worked, study – studied, beg – begged); bất quy tắc phải tra cột 2 & 3 (be – was/were – been; teach – taught – taught).\n• Trợ động từ chính (Principal Auxiliary Verbs): be (am/is/are, was/were, been — tạo thì tiếp diễn & thể bị động), do (do/does, did, done — lập câu hỏi, phủ định, nhấn mạnh "She does like you"), have (have/has, had — tạo các thì hoàn thành).\n• ☆ Lưu ý quan trọng: be, do, have cũng đồng thời đóng vai trò ĐỘNG TỪ THƯỜNG mang nghĩa riêng: He is lazy (lười); He does nothing (làm); He has no job (có). Khi "do/have" là động từ thường, câu hỏi/phủ định phải mượn trợ động từ do (What do you do? / He doesn\'t have time).',
                    examples: [
                        { en: 'She does enjoy classical music, though she doesn\'t have a piano yet.', vi: '"does enjoy" dùng trợ động từ nhấn mạnh; "doesn\'t have" coi "have" là động từ thường.' }
                    ]
                }
            ],
            tables: [
                {
                    title: 'Bảng 1: 6 Cặp Động từ Ngoại – Nội dễ nhầm nhất (V1 / V2 / V3 / V-ing)',
                    caption: 'Học kỹ nghĩa & quy luật có/không tân ngữ trực tiếp để không mất điểm bẫy chia thì & từ vựng',
                    headers: ['Cặp động từ', 'Loại & Nghĩa', 'Dạng V1 – V2 – V3 – V-ing & Ví dụ'],
                    rows: [
                        ['lie vs lay', 'lie (Vi): nằm / lay (Vt): đặt, để, đẻ trứng / lie (Vi): nói dối', 'lie – lay – lain – lying (The book lay on the desk) | lay – laid – laid – laying (Lay the book down) | lie – lied – lied – lying (Don\'t lie to me)'],
                        ['rise vs raise', 'rise (Vi): mọc, tăng tự thân / raise (Vt): nâng lên, gây quỹ, nuôi', 'rise – rose – risen (Prices rose fast) | raise – raised – raised (Raise your hand)'],
                        ['sit vs set', 'sit (Vi): ngồi / set (Vt): đặt, sắp xếp, thiết lập', 'sit – sat – sat (Sit beside me) | set – set – set (Set the tray down)'],
                        ['fall vs fell', 'fall (Vi): ngã, rơi / fell (Vt): đốn hạ (cây cối)', 'fall – fell – fallen (Leaves fell softly) | fell – felled – felled (They felled two old trees)'],
                        ['hang (2 nghĩa)', 'hang (Vt/Vi): treo đồ / hang (Vt): treo cổ xử tử', 'hang – hung – hung (She hung the coat up) | hang – hanged – hanged (The pirate was hanged)'],
                        ['find vs found', 'find (Vt): tìm thấy / found (Vt): sáng lập, thành lập', 'find – found – found (I found my keys) | found – founded – founded (They founded the club in 2010)']
                    ]
                },
                {
                    title: 'Bảng 2: Động từ hay bị người Việt gắn thừa / thiếu Giới từ',
                    headers: ['Ngoại động từ KHÔNG giới từ (Vt + O)', 'Nội động từ BẮT BUỘC có giới từ (Vi + Prep + O)'],
                    rows: [
                        ['discuss something (thảo luận — CẤM discuss about)', 'talk about / speak about something (nói về)'],
                        ['enter a room / building (bước vào — trừ enter into contract)', 'walk into / go into a room (đi bộ vào)'],
                        ['marry someone (kết hôn với — CẤM marry with)', 'get married to someone (tính từ married + to)'],
                        ['answer a question / attend a meeting / reach Hanoi', 'reply to a question / listen to music / arrive in/at Hanoi'],
                        ['emphasize / mention / approach something', 'focus on / refer to / look at / complain about']
                    ]
                }
            ],
            vnNotes: [
                'Tuyệt đối KHÔNG dùng thể bị động với các nội động từ thuần túy: happen, occur, take place, arrive, appear, disappear, exist, belong, fall, rise.',
                'Đặc biệt nhớ bảng chia V2 của "lie" (nằm) lại viết giống V1 của "lay" (đặt): Yesterday I lay in bed (= quá khứ của lie), còn Please lay the pen here (= hiện tại của lay).',
                'Với nhóm Vt mang 2 tân ngữ, động từ dạng trao nhận (give, send, lend, show, pass, write) dùng giới từ "to" khi đảo DO lên trước; động từ làm giúp (buy, make, cook, get, find) dùng giới từ "for".'
            ]
        },
        questions: [
            { q: 'Yesterday afternoon, our old cat _______ peacefully under the mango tree for hours.', options: ['A. lay', 'B. laid', 'C. lain', 'D. lied'], ans: 'A. lay', explain: 'Nội động từ "lie" (nằm) ở thì Quá khứ đơn chia là "lay" (lie – lay – lain); "laid" là quá khứ của "lay" (phải có tân ngữ).', tier: 1 },
            { q: 'Waiter, could you please _______ the extra forks cleanly on the wooden table?', options: ['A. lie', 'B. lay', 'C. lain', 'D. lying'], ans: 'B. lay', explain: 'Có tân ngữ trực tiếp "the extra forks" nên phải dùng ngoại động từ nguyên mẫu "lay" (đặt, để) -> B.', tier: 1 },
            { q: 'All the club members met this afternoon to _______ the upcoming charity concert.', options: ['A. discuss about', 'B. discuss', 'C. discuss on', 'D. discussed with'], ans: 'B. discuss', explain: '"discuss" là ngoại động từ đi thẳng với tân ngữ "the upcoming charity concert", KHÔNG dùng giới từ "about" theo sau -> B.', tier: 1 },
            { q: 'Every morning at six, the hot air balloon slowly _______ above the quiet green valley.', options: ['A. raises', 'B. rises', 'C. is risen', 'D. is raised'], ans: 'B. rises', explain: 'Không có tân ngữ trực tiếp (bay lên tự nhiên) nên dùng nội động từ "rises", và nội động từ không chia bị động -> B.', tier: 1 },
            { q: 'My parents _______ a small scholarship fund to help local students buy textbooks.', options: ['A. found', 'B. founded', 'C. were found', 'D. finded'], ans: 'B. founded', explain: 'Nghĩa "sáng lập, thành lập" dùng động từ có quy tắc "found – founded – founded" -> B.', tier: 2 },
            { q: 'What _______ in the science laboratory right before the fire alarm went off?', options: ['A. was happened', 'B. happened', 'C. was occurred', 'D. happens to'], ans: 'B. happened', explain: '"happen" và "occur" là nội động từ tuyệt đối không chia thể bị động -> B.', tier: 2 },
            { q: 'Before entering the quiet temple hall, tourists politely _______ their backpacks near the entrance.', options: ['A. setted', 'B. sit', 'C. set', 'D. sat'], ans: 'C. set', explain: 'Có tân ngữ "their backpacks" (đặt, để) nên dùng ngoại động từ "set – set – set" (lưu ý không thêm -ed thành *setted) -> C.', tier: 2 },
            { q: 'Because the heavy storm damaged two power lines, workers carefully _______ three leaning trees near the road.', options: ['A. fell', 'B. felled', 'C. fallen', 'D. were fallen'], ans: 'B. felled', explain: '"fell" (ngoại động từ: đốn hạ cây) chia quy tắc là fell – felled – felled, khác với nội động từ fall – fell – fallen -> B.', tier: 3 },
            { q: 'The committee unanimously _______ Dr. Lan chairperson for the next three academic terms.', options: ['A. elected', 'B. elected as', 'C. was elected', 'D. happened'], ans: 'A. elected', explain: 'Cấu trúc ngoại động từ có bổ ngữ tân ngữ (V + O + OC): "elected Dr. Lan chairperson" (chức danh không cần giới từ "as") -> A.', tier: 3 },
            { q: 'Local residents urged city officials to _______ strict safety standards while repairing the historic bridge.', options: ['A. rise', 'B. arise', 'C. raise', 'D. sit'], ans: 'C. raise', explain: 'Phía sau có tân ngữ "strict safety standards" nên cần ngoại động từ "raise" (nâng cao tiêu chuẩn) -> C.', tier: 3 }
        ]
    };

    const LINKING_VERBS_PEDAGOGY = {
        subtitle: 'Hệ từ tĩnh (be, seem, look...) vs Hệ từ biến đổi (become, turn, go, grow) & Phân biệt Hành động + Trạng từ (MLH tr.123–124)',
        coreConcept: 'Hệ từ (Copular / Linking verbs) không diễn tả hành động tác động mà NỐI chủ ngữ với tính từ hoặc danh từ bổ ngữ đứng sau. Sai lầm phổ biến nhất của người học Việt là thấy động từ (taste, smell, feel, look, sound) liền gắn trạng từ -ly theo thói quen, trong khi chỉ dùng trạng từ khi chúng đổi nghĩa sang HÀNH ĐỘNG.',
        classifications: [
            {
                title: '1. Hệ từ tĩnh & Cảm quan (Static & Sensory Linking Verbs)',
                detail: '• Nhóm trạng thái/vẻ ngoài: be (thì/là/ở), seem (dường như), appear (có vẻ), stay, remain, keep (vẫn giữ trạng thái: remain calm, stay young).\n• Nhóm 5 giác quan (+ Tính từ): look (trông có vẻ), sound (nghe có vẻ), smell (có mùi), taste (có vị), feel (cảm thấy / sờ thấy). Ví dụ: Your argument sounds right. Silk feels soft. The milk smells sour.\n• Bổ ngữ theo sau hệ từ có thể là Tính từ (He looks intelligent) hoặc Danh từ (My father is a doctor; đặc biệt với "turn + nghề nghiệp/chức vụ" KHÔNG dùng mạo từ a/an: She has turned dressmaker / turned traitor!).',
                examples: [
                    { en: 'Your suggestion sounds reasonable, and this warm wool scarf feels really soft.', vi: 'Sau "sound" và "feel" dùng TÍNH TỪ mô tả chủ ngữ ("reasonable", "soft").' },
                    { en: 'After graduating, he turned photographer instead of joining his father\'s law firm.', vi: 'Hệ từ "turn" đứng trước danh từ chỉ nghề nghiệp KHÔNG có mạo từ "a".' }
                ]
            },
            {
                title: '2. Nhóm Hệ từ chỉ sự chuyển biến (Become, Get, Grow, Turn, Go, Fall, Come)',
                detail: 'Mỗi động từ chuyển biến có cụm kết hợp (collocations) tự nhiên rất hay thi:\n• become (+ Adj / N): thay đổi quá trình hoặc nghề nghiệp (become famous, become a teacher).\n• get (+ Adj / so sánh hơn): giao tiếp tự nhiên, thời tiết/cảm xúc (get dark, get tired, get colder).\n• grow (+ Adj): thay đổi chậm rãi, từ từ (grow old, grow dark, grow accustomed to).\n• turn (+ màu sắc / thời tiết / tuổi): The leaves are turning brown; turn pale; turn cold.\n• go (+ Adj tiêu cực / biến chất): go bad (thức ăn ôi thiu), go blind/deaf/bald/mad/wrong/bankrupt.\n• fall / come (+ Adj cố định): fall asleep, fall ill, fall silent; come true.',
                examples: [
                    { en: 'The fresh milk went sour in the heat while the autumn leaves gradually turned golden.', vi: '"go + tính từ hư hỏng" (went sour); "turn + màu sắc" (turned golden).' },
                    { en: 'Don\'t worry — our village stays peaceful even as the city grows busier.', vi: '"stay / remain" giữ trạng thái không đổi; "grow" chỉ biến đổi dần theo thời gian.' }
                ]
            },
            {
                title: '3. Phân biệt Linking Verb (+ Adj) vs Động từ hành động (+ Adv)',
                detail: 'Nhiều hệ từ giác quan (look, taste, feel, smell, appear) CŨNG đóng vai trò động từ thường mang nghĩa hành động có chủ đích:\n• Hệ từ (tĩnh, + Adj): She looked very unhappy. (Trông cô ấy có vẻ buồn) | The soup tastes salty. (Súp có vị mặn).\n• Hành động (có giới từ / tân ngữ, + Adv): The boss looked at me angrily. (Sếp trừng mắt nhìn tôi giận dữ) | The chef tasted the soup carefully. (Đầu bếp nếm thử món súp một cách cẩn thận) | A rescue team appeared suddenly. (Đội cứu hộ bất ngờ xuất hiện).',
                examples: [
                    { en: 'Tom looked calm before the exam, though he looked nervously at the clock twice.', vi: '"looked calm" là hệ từ (trông có vẻ); "looked nervously at" là hành động nhìn.' },
                    { en: 'The garden roses smell wonderful, so Mom bent down and smelled them happily.', vi: '"smell wonderful" mô tả hương của hoa; "smelled them happily" là hành động ngửi.' }
                ]
            }
        ],
        tables: [
            {
                title: 'Bảng tổng hợp 2 nhóm Hệ từ & Collocation chuẩn xác',
                headers: ['Nhóm hệ từ', 'Động từ tiêu biểu', 'Ví dụ & Bẫy phân biệt Hành động (+ Adv)'],
                rows: [
                    ['Trạng thái & Giác quan', 'be, seem, appear, look, sound, smell, taste, feel, stay, remain, keep', 'She stayed calm. ≠ She looked angrily at the broken vase (hành động nhìn → Adv).'],
                    ['Biến đổi (Change)', 'become, get, grow, turn, go, fall, come', 'go bad / mad / wrong; turn yellow / pale; grow older; fall asleep / ill; come true.'],
                    ['Nghề nghiệp không mạo từ', 'turn + N (không a/an)', 'She turned writer at thirty. (Nhưng dùng: became A writer).']
                ]
            }
        ],
        wordLists: [
            {
                title: 'Collocations Hệ từ + Tính từ hay xuất hiện trong đề thi',
                items: [
                    { word: 'go bad / sour / wrong', note: 'ôi thiu / chua / trục trặc (không dùng *become)', en: 'Without refrigeration, cooked seafood can go bad within hours.', vi: 'Không giữ lạnh, hải sản nấu chín có thể bị ôi trong vài giờ.' },
                    { word: 'turn pale / red / brown', note: 'tái mặt / đỏ mặt / ngả nâu', en: 'His face turned pale when he heard the sudden thunder.', vi: 'Mặt anh ấy tái nhợt khi nghe tiếng sấm bất ngờ.' },
                    { word: 'fall asleep / silent / ill', note: 'thiếp đi / im lặng / ngã bệnh', en: 'The whole auditorium fell silent as the pianist walked onto the stage.', vi: 'Cả khán phòng lặng đi khi nghệ sĩ piano bước lên sân khấu.' },
                    { word: 'remain calm / intact / unclear', note: 'vẫn bình tĩnh / nguyên vẹn / chưa rõ', en: 'Passengers must remain seated and calm until the train stops.', vi: 'Hành khách cần ngồi yên và giữ bình tĩnh cho tới khi tàu dừng hẳn.' }
                ]
            }
        ],
        vnNotes: [
            'Mẹo kiểm tra Linking Verb nhanh trong 2 giây: thử thay động từ trong câu bằng "BE" (is/was/were); nếu nghĩa gốc vẫn thông (The cake tastes sweet ≈ The cake is sweet) thì chắc chắn dùng TÍNH TỪ.',
            'Hễ thấy "look AT", "taste + Tân ngữ", "smell + Tân ngữ", "feel + Tân ngữ" hoặc "appear + thời điểm/địa điểm" thì đó là ĐỘNG TỪ HÀNH ĐỘNG → chọn Trạng từ (-ly).',
            'Lưu ý bất ngờ: tính từ "well" dùng với nghĩa "khỏe mạnh" sau "be / look / feel" (How are you? ~ I feel well), còn "good" dùng cho vị/chất lượng/hài lòng (This tea tastes good; It feels good).'
        ]
    };

    const MODAL_VERBS_PEDAGOGY = {
        subtitle: '4 quy tắc ngữ pháp Modal, Phân biệt Must/Have to, Can/Be able to, Need/Dare/Used to, Modal Perfect & Mức độ chắc chắn (MLH tr.98–111)',
        coreConcept: 'Động từ tình thái (Modal auxiliary verbs) không chia -s ở ngôi ba số ít, không mượn trợ động từ do/does/did và theo sau là động từ nguyên mẫu KHÔNG to (trừ "ought to" và dạng động từ thường của need/dare/used to). Trọng tâm hay thi nhất gồm: "mustn\'t vs don\'t have to", "could vs was able to", "needn\'t have V3 vs didn\'t need to", và suy đoán quá khứ với "must/can\'t/may/should + have V3".',
        classifications: [
            {
                title: '1. 4 đặc trưng ngữ pháp cốt lõi & Cách dùng Can / Could / Be able to',
                detail: '• 4 đặc trưng của Modal thuần túy (can, could, may, might, must, shall, should, will, would, had better, ought to): (1) Ngôi 3 số ít KHÔNG thêm -s (She can swim); (2) Hỏi/phủ định KHÔNG dùng do/does/did (You shouldn\'t tell lies); (3) Theo sau là Bare-infinitive (trừ ought TO); (4) Không có nguyên mẫu to-V, V-ing hay thì tương lai/hoàn thành → phải thay bằng "be able to" (thay can), "have to" (thay must).\n• CAN vs COULD vs WAS/WERE ABLE TO:\n  - Can: khả năng hiện tại/tương lai, xin phép, can\'t chắc chắn KHÔNG thể ở hiện tại (Harry can\'t know how to ride a bike).\n  - Could: (1) Khả năng CHUNG trong quá khứ (My sister could play the piano at 5); (2) Suy đoán hiện tại/tương lai kém chắc chắn (The phone is ringing. It could be Tim); (3) Xin phép lịch sự (NHƯNG câu trả lời đồng ý/từ chối phải dùng can/can\'t, KHÔNG trả lời "Yes, you could"); (4) Đi với động từ tri giác see/hear/smell/taste/understand thay cho thì tiếp diễn (I can see Susan coming; I could smell burning).\n  - Was/Were able to (= managed to): BẮT BUỘC dùng thay "could" khi kể MỘT TÌNH HUỐNG CỤ THỂ đã xoay xở làm được trong quá khứ (The fire spread fast, but we all were able to escape — CẤM we could escape!). Tuy nhiên phủ định "couldn\'t" vẫn dùng tự nhiên cho cả tình huống cụ thể.',
                examples: [
                    { en: 'The fog was thick, yet the skilled pilot was able to land safely at 11 a.m.', vi: 'Thành công trong 1 tình huống cụ thể ở quá khứ bắt buộc dùng "was/were able to" (không dùng could).' },
                    { en: 'Could I borrow your pen? ~ Yes, of course you can. (NOT Yes, you could.)', vi: 'Dùng "Could" để hỏi lịch sự, nhưng đáp lại sự cho phép dùng "can / can\'t".' }
                ]
            },
            {
                title: '2. May / Might, Must / Have to & Will / Would / Shall / Should / Ought to / Had better',
                detail: '• MAY / MIGHT: suy đoán hiện tại/tương lai (may ~50%, might ~30%); tiếp diễn "may/might be V-ing"; xin phép trang trọng; "May you..." trong lời chúc (không dùng might). Không dùng "may" ở câu hỏi trực tiếp đoán khả năng (Are you likely to go...? NOT May you go...?).\n• MUST vs HAVE TO: Ở khẳng định, "must" là ép buộc TỪ NGƯỜI NÓI (I must call Mom tonight), "have to" là quy định/tình thế BÊN NGOÀI (Doctor\'s orders, traffic laws) và chia mọi thì (had to, will have to, having to).\n• CẶP BẪY TỬ THẦN: MUSTN\'T = CẤM ĐOÁN tuyệt đối không được làm (You mustn\'t park on double yellow lines) ≠ DON\'T HAVE TO / NEEDN\'T = KHÔNG CẦN THIẾT, thích làm hay không tùy ý (You don\'t have to wash those clean glasses).\n• WILL / WOULD / SHALL / SHOULD / OUGHT TO / HAD BETTER:\n  - "Will" quyết định ngay lúc nói / sẵn lòng / mệnh lệnh; "Would" thói quen quá khứ (I would sing folk songs), lời mời lịch sự (Would you mind + V-ing?), thích hơn (would rather + bare V / would rather + S + V2/ed ≠ would prefer + to V).\n  - "Shall" chỉ dùng ngôi I/We trong lời mời/xin ý kiến (Shall we go out? What shall I do? — ít dùng trong Anh-Mỹ).\n  - "Should / Ought to" (bổn phận nhẹ hơn must); "Had better (not) + bare V" khuyên mạnh cho TÌNH HUỐNG CỤ THỂ (hỏi: Had I better leave now?) — không dùng cho chân lý chung chung (All drivers should wear seat belts, NOT had better).',
                examples: [
                    { en: 'Look at that double yellow line — we mustn\'t park here, though we don\'t have to leave the town.', vi: '"mustn\'t" = bị cấm; "don\'t have to" = không bắt buộc.' },
                    { en: 'You\'d better take an umbrella right now, though everyone should check forecasts daily.', vi: '"had better" dùng cho tình huống cụ thể ngay lúc này; "should" dùng cho lời khuyên tổng quát.' }
                ]
            },
            {
                title: '3. Động từ Bán khuyết thiếu: NEED, DARE & USED TO (cách dùng đôi)',
                detail: '• NEED vừa làm Động từ thường (needs/don\'t need/did you need + to V / N; và dạng bị động: This room needs cleaning = needs to be cleaned) vừa làm Modal (chỉ trong câu phủ định, nghi vấn, sau if/whether/hardly/only + bare V: You needn\'t wash it; Need I fill in a form? — lưu ý Anh-Mỹ chuộng "don\'t need to").\n• DARE (dám): động từ thường (didn\'t dare to tell, dares to say, dare sb to do sth thách đố) vs Modal ở phủ định/hỏi (I daren\'t ask; Dare she tell him?; Nobody dared lift their eyes; thành ngữ "I dare say" = tôi cho rằng).\n• USED TO (đã từng, nay không còn): Phủ định & Nghi vấn phổ biến mượn "did" (didn\'t use to / Did you use to...?; văn trang trọng: usedn\'t to), CÂU HỎI ĐUÔI luôn dùng "didn\'t/did" (You used not to like him, did you?). Không dùng "used to" khi nêu số lần hay mốc thời gian cụ thể (visited Paris four times, NOT used to visit).\n• ĐỐI CHIẾU BẮT BUỘC: used to + V_inf (thói quen cũ) ≠ be / get used to + N / V-ing (quen / đang quen với việc gì).',
                examples: [
                    { en: 'These wooden windows need painting, though you needn\'t buy new frames.', vi: '"need + V-ing" mang nghĩa bị động (= need to be painted); "needn\'t + V_inf" là modal phủ định.' },
                    { en: 'We used to live in a quiet village, so it took months to get used to living near a busy street.', vi: '"used to live" (quá khứ nay hết) vs "get used to living" (quen dần với việc).' }
                ]
            },
            {
                title: '4. Modal Perfect (+ have V3) & Thang Mức độ chắc chắn (Degrees of Certainty)',
                detail: 'Khi suy đoán hoặc đánh giá hành động ĐÃ QUA trong quá khứ dùng "Modal + have + V3/ed":\n• must have V3: ắt hẳn đã (suy đoán khẳng định chắc ~95% dựa trên chứng cứ: The phone rang but he didn\'t answer. He must have been asleep).\n• can\'t / couldn\'t have V3: chắc chắn KHÔNG THỂ đã (~99% phủ định: He can\'t have caught that bus; it doesn\'t run on Sundays).\n• may / might / could have V3: có lẽ đã xảy ra (~30–50%), hoặc "could/might have V3" còn chỉ điều có thể đã xảy ra nhưng ĐÃ KHÔNG xảy ra (He might have got lost!).\n• should / ought to have V3: lẽ ra NÊN làm nhưng đã không làm (hối tiếc/trách móc) ↔ shouldn\'t / oughtn\'t to have V3 (lẽ ra không nên làm nhưng đã trót làm).\n• needn\'t have V3: lẽ ra ĐÃ KHÔNG CẦN làm (nhưng thực tế ĐÃ lỡ làm rồi) ↔ khác với "didn\'t need to V" (biết không cần nên chưa/không chắc đã làm).',
                examples: [
                    { en: 'You needn\'t have washed that clean shirt; we already have fresh ones, and I should have told you earlier.', vi: '"needn\'t have V3" = việc không cần nhưng đã lỡ làm; "should have V3" = lẽ ra nên làm nhưng quên.' },
                    { en: 'She can\'t have driven to work this morning — her car keys are still sitting on the counter.', vi: 'Bằng chứng chắc chắn bác bỏ việc đã xảy ra dùng "can\'t / couldn\'t have V3" (không dùng mustn\'t have).' }
                ]
            }
        ],
        tables: [
            {
                title: 'Bảng 1: Modal Perfect (Suy đoán & Phê phán trong Quá khứ)',
                caption: 'Phân biệt chính xác ý nghĩa để xử lý câu đọc hiểu & viết lại câu (Chương 1 MLH tr.105–109)',
                headers: ['Cấu trúc Modal Perfect', 'Mức độ / Ý nghĩa chính xác', 'Ví dụ chuẩn'],
                rows: [
                    ['must have + V3', 'Chắc hẳn đã (~95% khẳng định có chứng cứ)', 'The ground is soaked. It must have rained hard last night.'],
                    ['can\'t / couldn\'t have + V3', 'Chắc chắn KHÔNG THỂ đã (~99% phủ định — KHÔNG dùng mustn\'t have)', 'Daniel can\'t have caught the bus; no buses run on Sundays.'],
                    ['may / might / could have + V3', 'Có lẽ đã (chưa chắc) HOẶC suýt nữa đã xảy ra nhưng chưa', 'You might have left your wallet at home. / He could have got lost!'],
                    ['should / ought to have + V3', 'Lẽ ra NÊN làm nhưng đã KHÔNG làm (tiếc nuối)', 'I should have phoned her this morning, but I completely forgot.'],
                    ['shouldn\'t / oughtn\'t to have + V3', 'Lẽ ra KHÔNG NÊN làm nhưng đã trót làm', 'You shouldn\'t have eaten so much chocolate right before dinner.'],
                    ['needn\'t have + V3', 'Đã LỠ làm một việc thực ra KHÔNG cần thiết', 'You needn\'t have gone shopping; we already ordered pizza.']
                ]
            },
            {
                title: 'Bảng 2: Thang Mức độ chắc chắn (Hiện tại & Quá khứ)',
                headers: ['Mức độ chắc chắn', 'Câu khẳng định', 'Câu phủ định'],
                rows: [
                    ['100% (Sự thật hiển nhiên)', 'He is sick. / He was sick.', 'Sam isn\'t hungry. / Sam wasn\'t hungry.'],
                    ['99% (Bác bỏ logic)', '(dùng must ở khẳng định)', 'Sam can\'t / couldn\'t be hungry. (can\'t / couldn\'t have been)'],
                    ['95% (Suy đoán rất chắc)', 'He must be sick. (must have been)', 'Sam must not be hungry. (suy đoán chắc là không)'],
                    ['< 50% (Có thể / Phỏng đoán)', 'He may / might / could be sick.', 'Sam may not / might not be hungry.']
                ]
            }
        ],
        wordLists: [
            {
                title: '4 cặp Modal hay gây nhầm lẫn nhiều nhất',
                items: [
                    { word: 'mustn\'t vs don\'t have to', note: 'cấm làm ≠ không cần phải làm', en: 'Visitors mustn\'t touch the exhibits, though they don\'t have to buy a guide.', vi: 'Khách tham quan không được chạm vào hiện vật, nhưng không bắt buộc mua sách hướng dẫn.' },
                    { word: 'could vs was able to', note: 'khả năng chung ≠ thành công 1 lần cụ thể', en: 'I could swim fast as a kid, and yesterday I was able to rescue my puppy.', vi: 'Lúc nhỏ tôi bơi nhanh, và hôm qua tôi đã xoay xở cứu được chú cún.' },
                    { word: 'needn\'t have V3 vs didn\'t need to V', note: 'đã làm thừa ≠ không cần nên thôi', en: 'It didn\'t rain, so I didn\'t need to water the yard — you needn\'t have carried buckets!', vi: 'Trời mưa nên tôi không cần tưới sân — bạn đâu cần phải xách nước làm gì!' },
                    { word: 'used to V vs be used to V-ing', note: 'đã từng làm ≠ đã quen với việc', en: 'He used to stay up late, and now he is used to waking at dawn.', vi: 'Anh ấy từng thức khuya, còn giờ đã quen dậy lúc bình minh.' }
                ]
            }
        ],
        vnNotes: [
            'Tuyệt đối KHÔNG dùng "mustn\'t" để diễn đạt "không cần thiết" (dùng "don\'t have to / needn\'t"), và KHÔNG dùng "mustn\'t have V3" cho suy đoán phủ định quá khứ (phải dùng "can\'t / couldn\'t have V3").',
            'Sau "had better", "would rather (cùng S)", "needn\'t", "may/might" là V nguyên mẫu KHÔNG "to" (CẤM *had better to go* hay *would rather to stay*).',
            '"be/get used to" mang giới từ "to", nên theo sau PHẢI là Danh từ hoặc V-ing (khác với "used to + V_inf").',
            'Khi kể một sự việc đã thực sự xoay xở thành công trong quá khứ một lần cụ thể, đổi "could" sang "was/were able to" hoặc "managed to".'
        ]
    };

    const INFINITIVES_PEDAGOGY = {
        subtitle: '7 chức năng & bảng động từ/tính từ + To-V, cấu trúc For/Of + O + To-V, Bare Infinitive & Ngoại lệ bị động (MLH tr.111–115)',
        coreConcept: 'Động từ nguyên mẫu chia làm 2 dạng: có "to" (To-infinitive) và không "to" (Bare infinitive). Bí quyết làm nhanh bài chia động từ là phân biệt nhóm "V + to V" với nhóm "V + O + to V", nhận biết "Adj + of O (tính cách người) vs Adj + for O (tình huống)", và nắm quy tắc đảo từ Bare V sang To-V khi đổi câu "make / see / hear / help" sang bị động.',
        classifications: [
            {
                title: '1. 7 Chức năng của Nguyên mẫu có TO (To-infinitive)',
                detail: '(1) Chủ ngữ (thường đảo sau chủ ngữ giả It): To lean out is dangerous → It is dangerous to lean out.\n(2) Bổ ngữ chủ ngữ sau be: What I like is to swim. His plan was to keep it secret.\n(3) Tân ngữ trực tiếp của 35+ động từ (V + to V): afford, agree, arrange, ask, attempt, beg, begin, care, choose, claim, decide, demand, deserve, expect, fail, forget, hesitate, hope, intend, learn, manage, mean, need, offer, omit, plan, prepare, pretend, promise, propose, refuse, regret, seem, strive, swear, tend, threaten, try, want, wish + cụm động từ (make up one\'s mind, take care not to, make sure).\n(4) Sau tính từ: Adj + (for/of + O) + to V (pleased/surprised/impossible to do). PHÂN BIỆT SẮC BÉN: Dùng "of + sb + to V" sau tính từ đánh giá tính cách/cư xử con người (kind, polite, brave, careless, clever, foolish, generous, helpful, honest, nice, silly, stupid, wrong: It was polite of you to write); dùng "for + sb + to V" cho tình huống khách quan (important, necessary, easy, difficult, anxious: It seems unnecessary for him to start).\n(5) Bổ ngữ danh từ/đại từ (V + O + to V): advise, allow, ask, beg, cause, challenge, command, compel, enable, encourage, expect, forbid, force, get, instruct, invite, lead, order, permit, persuade, remind, request, teach, tell, tempt, urge, warn, want.\n(6) Sau từ hỏi gián tiếp (what, who, which, when, where, how + to V — lưu ý KHÔNG dùng sau "why"): know what to say, tell me how to get there.\n(7) Chỉ mục đích / kết quả sau danh từ, bất định, too / enough, rút gọn mệnh đề quan hệ (the house to be demolished), câu cảm thán (To think...), và cụm độc lập (To tell the truth, To cut a long story short).',
                examples: [
                    { en: 'It was very generous of Lan to lend us her notes, though it is hard for beginners to summarize fast.', vi: '"generous" khen phẩm chất người nên dùng "of Lan"; "hard" chỉ tính chất việc nên dùng "for beginners".' },
                    { en: 'We didn\'t know where to park, so the guard kindly reminded us not to block the gate.', vi: '"where + to V" gián tiếp và phủ định nguyên mẫu đặt "not" trước "to" (not to block).' }
                ]
            },
            {
                title: '2. 4 Trường hợp dùng Nguyên mẫu KHÔNG TO (Bare-infinitive) & Bẫy Bị động',
                detail: '1) Sau hầu hết trợ động từ tình thái: can, could, may, might, must, shall, should, will, would (NGOẠI LỆ: ought TO).\n2) Sau động từ gây khiến & tri giác chủ động: let, make, see, hear, feel, watch, notice + Tân ngữ + Bare V (I saw her get off the bus; Don\'t let the children stay up late; They made him repeat it).\n   • Động từ "help" linh hoạt cả 2 dạng: help sb + V / to V (Could you help me (to) move this?).\n   • BẪY BỊ ĐỘNG CỰC KỲ HAY THI: Khi chuyển các động từ trên sang thể BỊ ĐỘNG (ngoại trừ let), động từ theo sau BẮT BUỘC PHỤC HỒI "to" → She was seen TO GET off the bus; He was made TO REPEAT the story. Riêng "let" không dùng ở bị động mà thay bằng "be allowed to V" (He was allowed to go home — CẤM *was let go*).\n3) Sau cụm thành ngữ cố định: had better, would rather, had sooner + Bare V (You had better tell him).\n4) Sau câu rút gọn "Why...? / Why not...?": Why get upset?; Why not stay for lunch?',
                examples: [
                    { en: 'The coach made every player run two extra laps → Every player was made to run two extra laps.', vi: 'Chủ động "make + O + bare V" nhưng khi đổi sang bị động "be made + to V" bắt buộc trả lại chữ "to".' },
                    { en: 'Why not leave the luggage here while we help Mom prepare dinner?', vi: 'Sau "Why not" luôn dùng Bare V; sau "help sb" dùng cả Bare V lẫn To-V đều đúng.' }
                ]
            }
        ],
        tables: [
            {
                title: 'Bảng 1: So sánh Cấu trúc Ngoại động từ + O + To-V vs Bare V & Dạng Bị động',
                caption: 'Nhóm quy tắc hay ra lỗi chọn đáp án ở Part 5 TOEIC & Viết lại câu THPT / VSTEP',
                headers: ['Nhóm động từ', 'Cấu trúc Chủ động', 'Khi đổi sang Bị động'],
                rows: [
                    ['Nhóm cho phép / yêu cầu (advise, allow, ask, enable, encourage, force, order, permit, persuade, remind, tell, want, warn)', 'V + O + (not) to V', 'S + be + V3 + (not) to V (Students were reminded not to talk)'],
                    ['make / see / hear / watch / notice / feel', 'V + O + Bare V (chỉ hành động trọn vẹn)', 'S + be + V3 + TO V (He was made to repeat; She was seen to leave)'],
                    ['let (cho phép — không chia bị động)', 'let + O + Bare V', 'Đổi sang: S + be allowed TO V (CẤM *was let to go*)'],
                    ['help (giúp đỡ)', 'help + O + (to) V đều đúng', 'S + be helped + to V']
                ]
            },
            {
                title: 'Bảng 2: Phủ định "not" với Nguyên mẫu & Phân biệt "for / of" với Tính từ',
                headers: ['Mẫu câu', 'Công thức chuẩn', 'Ví dụ đúng & Lỗi sai cần tránh'],
                rows: [
                    ['Phủ định nguyên mẫu', 'Đặt "not" NGAY TRƯỚC "to V" / "bare V"', 'decided not to go; told us not to worry; had better not go (CẤM *to not go*)'],
                    ['Đánh giá TÍNH CÁCH người', 'It + be + Adj (kind, polite, silly, clever, brave, generous, careless) + OF + O + to V', 'It was careless of him to leave the keys inside.'],
                    ['Đánh giá TÌNH HUỐNG việc', 'It + be + Adj (easy, hard, important, necessary, safe, possible) + FOR + O + to V', 'It is safe for pedestrians to cross here.'],
                    ['Too...to vs Enough...to', 'too + adj/adv + (for O) + to V | adj/adv + enough + (for O) + to V', 'too heavy for me to lift; ripe enough to pick (Bỏ tân ngữ "it" cuối câu!)']
                ]
            }
        ],
        wordLists: [
            {
                title: 'Nhóm Động từ phổ biến đi thẳng với To-V (không nhầm sang V-ing)',
                items: [
                    { word: 'afford / manage / fail', note: 'đủ khả năng / xoay xở / thất bại + to V', en: 'Despite heavy traffic, we managed to arrive on time.', vi: 'Dù tắc đường, chúng tôi vẫn xoay xở tới đúng giờ.' },
                    { word: 'agree / refuse / promise / offer', note: 'đồng ý / từ chối / hứa / đề nghị + to V', en: 'She refused to accept the gift and offered to pay her share.', vi: 'Cô ấy từ chối nhận quà và đề nghị tự trả phần mình.' },
                    { word: 'decide / plan / expect / pretend', note: 'quyết định / dự định / mong đợi / giả vờ + to V', en: 'They decided not to postpone the outdoor picnic.', vi: 'Họ quyết định không hoãn buổi dã ngoại ngoài trời.' },
                    { word: 'seem / appear / tend + to V', note: 'dường như / có xu hướng + to V', en: 'Young readers tend to prefer concise visual summaries.', vi: 'Độc giả trẻ thường thích bản tóm tắt trực quan ngắn gọn.' }
                ]
            }
        ],
        vnNotes: [
            'Vị trí chữ "not" ở thể phủ định nguyên mẫu: luôn đặt "not" TRƯỚC "to" ("asked me not to open", "pretended not to hear") — tránh lỗi Dịch từng chữ kiểu "*to not open*".',
            'Sau "too heavy (for me) to lift" hoặc "easy to read", KHÔNG thêm tân ngữ thừa "it" ở cuối câu vì chủ ngữ đứng trước đã đóng vai trò đối tượng của hành động rồi ("This box is too heavy to lift" — SAI nếu thêm "lift it").',
            'Không dùng "to V" sau "suggest", "enjoy", "avoid", "mind", "finish" (*suggest to go* → SAI nặng!). Với cấu trúc đề nghị dùng "suggest + V-ing" hoặc "suggest that S + (should) + V".',
            'Nhớ quy tắc đảo sang bị động: "made him clean" → "was made TO clean", còn "let him go" đổi thành "was allowed TO go".'
        ]
    };

    const GERUNDS_PEDAGOGY = {
        subtitle: 'Danh động từ (V + V-ing, Giới từ + V-ing, Bị động với Need/Deserve), Bảng 8 Động từ đổi nghĩa & Phân từ rút gọn (MLH tr.115–123)',
        coreConcept: 'Danh động từ (V-ing) hoạt động như một danh từ: làm chủ ngữ, bổ ngữ, tân ngữ trực tiếp của một danh sách động từ cố định, tân ngữ sau MỌI giới từ (đặc biệt cụm có "to" là giới từ như look forward to, object to, be used to) và mang nghĩa bị động sau "need / want / require / deserve". Trọng tâm phân hóa điểm 8–9 nằm ở bảng 6 động từ ĐỔI NGHĨA khi đi với To-V vs V-ing và phân biệt với Phân từ.',
        classifications: [
            {
                title: '1. Vị trí & Danh sách Động từ / Cụm cố định theo sau bởi V-ING',
                detail: '• Chủ ngữ & Bổ ngữ: Swimming is my favorite sport; My hobby is collecting stamps.\n• Tân ngữ trực tiếp sau 28 động từ chuẩn MLH: admit, appreciate, avoid, burst out, consider, delay, deny, detest, dislike, endure, enjoy, escape, excuse, fancy, finish, give up, imagine, involve, keep (on), mention, mind, miss, postpone, practise, put off, recall, recollect, resent, resist, risk, save, stop, suggest.\n• Sau thành ngữ cố định: can\'t bear, can\'t face, can\'t stand, can\'t help (không nhịn được), can\'t resist, feel like, It\'s no use / It\'s no good, It\'s (not) worth, There\'s no point in.\n• Tân ngữ / Sở hữu + V-ing (trang trọng dùng sở hữu): I don\'t mind you/your going without me; stop him (from) doing; keep you waiting; prevent/protect/forbid...; remember my mother\'s complaining.\n• Sau TẤT CẢ giới từ: without knocking, by breaking; Verb + Prep + V-ing (approve of, insist on, succeed in, apologize for, congratulate sb on, accuse sb of, prevent sb from) — CẢNH GIÁC CỤM CÓ GIỚI TỪ "TO": look forward to, object to, confess to, be used to, get used to, be accustomed to, lead to, be opposed to + V-ing!\n• Sau liên từ rút gọn (after, before, when, while, since, although) và chỉ công dụng (a machine for cutting grass).\n• Nghĩa BỊ ĐỘNG đặc biệt sau 4 động từ (chủ ngữ là vật): deserve, need, want, require + V-ing (= + to be V3): The plants need/want watering = need to be watered.',
                examples: [
                    { en: 'It\'s no use complaining; we look forward to hearing how your team solved the bug.', vi: 'Thành ngữ "It\'s no use + V-ing" và cụm giới từ "look forward TO + V-ing".' },
                    { en: 'These wooden desks clearly require repairing (= to be repaired) before the new semester.', vi: 'Chủ ngữ chỉ vật "desks" + require / need / want / deserve + V-ing mang nghĩa bị động.' }
                ]
            },
            {
                title: '2. Bảng 6 Động từ ĐỔI NGHĨA hẳn (To-V vs V-ing) & Động từ tri giác / cho phép',
                detail: '• Remember / Forget: + To-V = nhớ/quên việc CẦN PHẢI làm (chưa xảy ra: Remember to turn off the lights); + V-ing = nhớ/quên việc ĐÃ làm trong quá khứ (I clearly remember locking the door; I\'ll never forget seeing Hoi An).\n• Regret: + To-V = lấy làm tiếc khi SẮP báo tin xấu (We regret to inform you...); + V-ing = hối tiếc việc ĐÃ trót làm trong quá khứ (I regret leaving school early).\n• Stop: + To-V = dừng lại ĐỂ làm việc khác (mục đích: stopped to rest); + V-ing = ngừng hẳn việc ĐANG làm (stop talking).\n• Try: + To-V = cố gắng, nỗ lực làm điều khó (tried to move the heavy table); + V-ing = thử làm xem kết quả ra sao (Try restarting the modem).\n• Go on: + To-V = chuyển sang làm tiếp việc MỚI sau khi xong việc cũ (went on to talk about policy); + V-ing = làm tiếp mãi MỘT việc đang làm (go on pretending).\n• Mean: + To-V = có ý định (= intend: I didn\'t mean to hurt you); + V-ing = đồng nghĩa với, dẫn tới hậu quả (Missing the train means waiting an hour).\n• Tri giác (see, hear, feel, watch, notice) + O: + Bare V = chứng kiến TOÀN BỘ hành động từ đầu đến cuối; + V-ing = bắt gặp hành động ĐANG diễn ra dở dang.\n• Cho phép/Khuyên bảo (advise, allow, permit, forbid, recommend, encourage): KHÔNG có tân ngữ → + V-ing (permitted going out); CÓ tân ngữ → + O + to V (permitted us to go out).\n• Giống nghĩa (begin, start, continue, intend, bother, propose + to V / V-ing): lưu ý KHÔNG đặt hai V-ing sát nhau (I\'m beginning to learn, NOT *beginning learning*).',
                examples: [
                    { en: 'I stopped to tie my shoelace, and then asked the noisy kids to stop shouting.', vi: '"stopped to tie" = dừng bước ĐỂ buộc dây giày; "stop shouting" = chấm dứt việc hò hét.' },
                    { en: 'Our teacher does not allow talking during tests, nor does she allow students to use phones.', vi: 'Không có tân ngữ dùng "allow + V-ing"; có tân ngữ "students" phải dùng "allow sb to V".' }
                ]
            },
            {
                title: '3. Phân biệt Hiện tại phân từ (V-ing) & Quá khứ phân từ (V3/ed) khi rút gọn câu',
                detail: 'Ngoài chức năng Danh động từ (đóng vai danh từ), V-ing còn làm Hiện tại phân từ để:\n• Rút gọn mệnh đề quan hệ chủ động (the woman talking to John) và 2 hành động CÙNG CHỦ NGỮ xảy ra đồng thời/nối tiếp (Opening the bottle, Mike poured milk; She went out, slamming the door) hoặc chỉ lý do/thời gian (Walking along the street, I saw...).\n• Quá khứ phân từ (V3/ed) rút gọn vế BỊ ĐỘNG cùng chủ ngữ (Aroused by the crash, he leapt to his feet; Once deprived of oxygen, the brain dies) hoặc sau câu bị động ẩn (a table covered with papers).\n• ☆ Lưu ý quan trọng: Không dùng cụm phân từ rút gọn thay cho một hành động ĐƠN LẺ đã kết thúc trong quá khứ: The police wanted to interview people who saw the accident (KHÔNG viết *people seeing the accident*).',
                examples: [
                    { en: 'Opening the old envelope carefully, Minh noticed a faded photograph inside.', vi: 'Hai hành động nối tiếp cùng chủ ngữ "Minh": hành động trước rút gọn thành "Opening...".' },
                    { en: 'Written in clear Vietnamese, the grammar guide helped every first-year student.', vi: 'Chủ ngữ "the grammar guide" chịu tác động (bị động "Which was written") → rút gọn còn V3 "Written".' }
                ]
            }
        ],
        tables: [
            {
                title: 'Bảng 1: 6 Động từ ĐỔI NGHĨA giữa + To-V và + V-ing (Bắt buộc thuộc lòng)',
                caption: 'Tổng hợp chuẩn xác mục "Danh động từ hay Động từ nguyên mẫu" sách Mai Lan Hương (tr.118–119)',
                headers: ['Động từ', '+ To-infinitive (Hướng tới / Mục đích)', '+ Gerund (V-ing — Đã xảy ra / Bản thân hành động)'],
                rows: [
                    ['remember / forget', 'Nhớ / quên PHẢI làm việc sắp tới (chưa làm)', 'Nhớ / quên việc ĐÃ xảy ra trong quá khứ'],
                    ['regret', 'Lấy làm tiếc khi PHẢI thông báo tin (regret to tell/inform)', 'Hối tiếc việc ĐÃ làm trong quá khứ'],
                    ['stop', 'Dừng việc đang làm ĐỂ chuyển sang việc khác', 'Ngừng hẳn, chấm dứt việc đang làm'],
                    ['try', 'Cố gắng, nỗ lực hết sức để làm gì', 'Thử nghiệm một cách xem có hiệu quả không'],
                    ['go on', 'Chuyển sang một việc MỚI sau khi xong việc trước', 'Tiếp tục làm mãi CÙNG một hành động'],
                    ['mean', 'Có ý định, dự định làm gì (= intend)', 'Có nghĩa là, đòi hỏi / kéo theo kết quả gì']
                ]
            },
            {
                title: 'Bảng 2: Cụm Giới từ & Cụm có "TO" bắt buộc đi với V-ING',
                headers: ['Nhóm cấu trúc', 'Các cụm hay thi nhất', 'Ví dụ minh họa'],
                rows: [
                    ['Cụm có "TO" là GIỚI TỪ (+ V-ing)', 'look forward to, be/get used to, be accustomed to, object to, confess to, lead to, be opposed to, devote ... to, when it comes to, prior to', 'I look forward to seeing you. / He objected to working late.'],
                    ['Động từ (+ O) + Giới từ + V-ing', 'apologize for, insist on, succeed in, dream of, depend on, accuse sb of, prevent/stop sb from, congratulate sb on, thank sb for, forgive sb for', 'Congratulations on winning! / Rain prevented us from hiking.'],
                    ['Tính từ + Giới từ + V-ing', 'be interested in, fond of, keen on, proud of, tired of, fed up with, good/bad at, capable of, guilty of, responsible for, busy (+ V-ing không cần in)', 'She is busy preparing slides and keen on practicing aloud.'],
                    ['Bị động ngầm (chủ ngữ vật)', 'need / want / require / deserve + V-ing (= to be V3)', 'Your bike tires need pumping (= need to be pumped).']
                ]
            }
        ],
        wordLists: [
            {
                title: 'Bẫy Danh động từ & Quy tắc Allow / Advise / Need',
                items: [
                    { word: 'look forward to + V-ing', note: 'mong chờ (to là giới từ, KHÔNG dùng to V)', en: 'Students look forward to visiting the botanical garden next week.', vi: 'Học sinh mong chờ chuyến thăm vườn bách thảo tuần tới.' },
                    { word: 'it\'s no use / worth + V-ing', note: 'vô ích / đáng làm (không đi với to V)', en: 'This classic dictionary is well worth buying for daily review.', vi: 'Cuốn từ điển kinh điển này rất đáng mua để ôn tập hàng ngày.' },
                    { word: 'advise / allow + V-ing vs + O + to V', note: 'có Tân ngữ mới thêm to V', en: 'Doctors advise walking daily, and my doctor advised me to walk more.', vi: 'Bác sĩ khuyên đi bộ hàng ngày, và bác sĩ của tôi khuyên tôi nên đi bộ nhiều hơn.' },
                    { word: 'need / require + V-ing', note: 'mang nghĩa bị động (= need to be V3)', en: 'The library roof needs repairing before the rainy season starts.', vi: 'Mái thư viện cần được sửa trước khi mùa mưa bắt đầu.' }
                ]
            }
        ],
        vnNotes: [
            'Bẫy lớn nhất là chữ "to": không phải hễ thấy "to" là điền V nguyên mẫu — trong "look forward to, be used to, object to, be accustomed to, lead to, prior to, when it comes to", "to" là GIỚI TỪ nên phía sau bắt buộc là Danh từ hoặc V-ing.',
            'Đừng nhầm giữa "allow/advise/permit/recommend + V-ing" (nói chung, không có tân ngữ người) với "allow/advise/permit + O + to V" (có nêu rõ người thực hiện).',
            'Sau "can\'t help" (không nhịn được), "feel like" (muốn), "spend/waste time/money", "be busy", "avoid", "suggest", "mind" luôn dùng V-ing.',
            'Khi phân biệt Hiện tại phân từ (V-ing) vs Quá khứ phân từ (V3) đứng đầu câu rút gọn, luôn nhìn vào CHỦ NGỮ CỦA MỆNH ĐỀ CHÍNH đứng sau dấu phẩy để biết chủ thể đó tự làm (chủ động → V-ing) hay bị tác động (bị động → V3).'
        ]
    };

    const STAGE4_FILL_BLANK = {
        'Phân loại Động từ & Nội / Ngoại động từ': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'CHIA DẠNG QUÁ KHỨ ĐƠN ĐÚNG CỦA LIE (NẰM) HOẶC LAY (ĐẶT)',
                q: 'Exhausted from the long hike, the puppy _______ (lie / lay) fast asleep by the fireplace yesterday.',
                ans: 'lay',
                acceptedAnswers: ['lay'],
                explain: 'Không có tân ngữ trực tiếp ("ngủ trên sàn/bên bếp sưởi") nên đây là nội động từ "lie" (nằm) chia ở Quá khứ đơn: lie → lay.'
            },
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'CHIA ĐỘNG TỪ RISE (TĂNG TỰ THÂN) HOẶC RAISE (NÂNG LÊN)',
                q: 'Please _______ (rise / raise) your hand if you have any questions about the new grammar chart.',
                ans: 'raise',
                acceptedAnswers: ['raise'],
                explain: 'Phía sau có tân ngữ trực tiếp "your hand" nên dùng ngoại động từ "raise" (giơ lên/nâng lên).'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'ĐIỀN DẠNG ĐÚNG CỦA ĐỘNG TỪ FOUND (THÀNH LẬP) HOẶC FIND',
                q: 'Our local science club was _______ (found) in 2018 by three high school physics teachers.',
                ans: 'founded',
                acceptedAnswers: ['founded'],
                explain: 'Nghĩa "được thành lập vào năm 2018" dùng động từ "found – founded – founded" → "founded".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHIA ĐÚNG NỘI ĐỘNG TỪ HAPPEN (CHÚ Ý KHÔNG CHIA BỊ ĐỘNG)',
                q: 'Nobody saw exactly what _______ (happen) right before the rainstorm broke out last night.',
                ans: 'happened',
                acceptedAnswers: ['happened'],
                explain: '"happen" là nội động từ không bao giờ chia thể bị động; mốc "last night" → chia chủ động Quá khứ đơn "happened".'
            }
        ],
        'Động từ nối (Linking Verbs + Adjective)': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'CHỌN TÍNH TỪ HAY TRẠNG TỪ SAU ĐỘNG TỪ CẢM QUAN',
                q: 'This freshly brewed jasmine tea smells _______ (wonderful / wonderfully) in the morning.',
                ans: 'wonderful',
                acceptedAnswers: ['wonderful'],
                explain: '"smell" đứng sau chủ ngữ vật ("jasmine tea") làm động từ nối mô tả mùi hương → dùng TÍNH TỪ "wonderful".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'ĐIỀN ĐỘNG TỪ NỐI PHÙ HỢP CHỈ BIẾN CHẤT HƯ HỎNG (GO / TURN / GROW)',
                q: 'Remember to put the fresh yogurt into the fridge so it does not _______ (go / come) bad overnight.',
                ans: 'go',
                acceptedAnswers: ['go'],
                explain: 'Cụm hệ từ cố định diễn tả đồ ăn hư hỏng / thiu: "go bad / go sour".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'PHÂN BIỆT CẢM THẤY (HỆ TỪ) VS SỜ NẮN KIỂM TRA (HÀNH ĐỘNG)',
                q: 'The silk scarf feels remarkably _______ (soft / softly) against the skin.',
                ans: 'soft',
                acceptedAnswers: ['soft'],
                explain: 'Chủ ngữ là chiếc khăn lụa ("The silk scarf feels..."), đây là Linking Verb mô tả cảm giác chạm vào → dùng tính từ "soft".'
            }
        ],
        'Động từ khuyết thiếu (Modal Verbs)': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'CHIA ĐỘNG TỪ XOAY XỞ THÀNH CÔNG TRONG QUÁ KHỨ (WAS ABLE TO / COULD)',
                q: 'Although the storm flooded two streets, the ambulance _______ (be able to) reach the hospital on time.',
                ans: 'was able to',
                acceptedAnswers: ['was able to'],
                explain: 'Thành công trong MỘT TÌNH HUỐNG CỤ THỂ ở quá khứ dùng "was/were able to" (= managed to), không dùng "could".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'HOÀN THÀNH MODAL PERFECT CHỈ VIỆC ĐÃ LỠ LÀM NHƯNG KHÔNG CẦN THIẾT',
                q: 'Why did you carry two heavy bottles of water? You needn\'t _______ (bring) them — we have filtered water here.',
                ans: 'have brought',
                acceptedAnswers: ['have brought'],
                explain: 'Mẫu câu việc không cần thiết nhưng đã lỡ làm trong quá khứ: "needn\'t + have + V3" → "have brought".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'SUY ĐOÁN CHẮC CHẮN QUÁ KHỨ VỚI MUST / CAN\'T HAVE V3',
                q: 'The sidewalk is completely wet this morning; it _______ (must / rain) heavily overnight.',
                ans: 'must have rained',
                acceptedAnswers: ['must have rained'],
                explain: 'Suy đoán gần như chắc chắn (95%) về sự việc đã xảy ra dựa vào bằng chứng hiện tại ("vỉa hè ướt sũng"): "must have + V3" → "must have rained".'
            }
        ],
        'Động từ nguyên mẫu (To-Infinitive & Bare V)': [
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHIA ĐỘNG TỪ SAU BỊ ĐỘNG CỦA MAKE (BE MADE + TO V)',
                q: 'During yesterday\'s rehearsal, every choir member was made _______ (sing) the chorus twice.',
                ans: 'to sing',
                acceptedAnswers: ['to sing'],
                explain: 'Dù chủ động dùng "make sb + bare V", khi đổi sang BỊ ĐỘNG ("was made") bắt buộc trả lại chữ "to" → "to sing".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'ĐIỀN GIỚI TỪ ĐÚNG (OF HOẶC FOR) SAU TÍNH TỪ ĐÁNH GIÁ HÀNH VI NGƯỜI',
                q: 'It was very kind _______ you to return my lost student card so quickly.',
                ans: 'of',
                acceptedAnswers: ['of'],
                explain: '"kind" đánh giá phẩm chất/cư xử của con người ("you") trong hành động trả thẻ → dùng giới từ "of" (It is kind of sb to V).'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHIA NGUYÊN MẪU KHÔNG TO SAU LET',
                q: 'Please let your little sister _______ (choose) which story she wants to read tonight.',
                ans: 'choose',
                acceptedAnswers: ['choose'],
                explain: 'Cấu trúc chủ động "let + Object + Bare Infinitive" → "choose" (không thêm to).'
            }
        ],
        'Danh động từ (Gerunds V-ing)': [
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHIA ĐỘNG TỪ MANG NGHĨA BỊ ĐỘNG SAU REQUIRE / NEED',
                q: 'Two broken chairs in the reading corner urgently require _______ (repair) before Monday.',
                ans: 'repairing',
                acceptedAnswers: ['repairing', 'to be repaired'],
                explain: 'Với chủ ngữ chỉ vật ("Two broken chairs"), sau "need / want / require / deserve" dùng V-ing mang nghĩa bị động (= to be repaired) → "repairing".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'PHÂN BIỆT ALLOW + V-ING (KHÔNG TÂN NGỮ) VS ALLOW + O + TO V',
                q: 'Because the lab handles flammable materials, the college does not allow _______ (smoke) anywhere on campus.',
                ans: 'smoking',
                acceptedAnswers: ['smoking'],
                explain: 'Sau "allow / permit / advise / forbid" khi KHÔNG có tân ngữ chỉ người đứng ngay sau phải dùng V-ing → "smoking".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'ĐIỀN GIỚI TỪ ĐÚNG TRONG CẤU TRÚC PREVENT + O + ... + V-ING',
                q: 'Heavy afternoon rain prevented the marathon runners _______ finishing the coastal route safely.',
                ans: 'from',
                acceptedAnswers: ['from'],
                explain: 'Cấu trúc cố định "prevent / stop + sb/sth + from + V-ing" (ngăn cản ai làm gì) → "from".'
            }
        ]
    };

    window.registerGrammarChapter({
        extraTopics: [VERB_TYPES_TOPIC],
        pedagogyBySlug: {
            'verb-types-and-transitivity': VERB_TYPES_TOPIC.pedagogy,
            'linking-verbs': LINKING_VERBS_PEDAGOGY,
            'modal-verbs': MODAL_VERBS_PEDAGOGY,
            'to-infinitive-and-bare-v': INFINITIVES_PEDAGOGY,
            'gerunds-v-ing': GERUNDS_PEDAGOGY
        },
        fillBlankBank: STAGE4_FILL_BLANK
    });
})();
