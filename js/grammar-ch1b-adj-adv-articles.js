/**
 * CHƯƠNG 1B: TÍNH TỪ (PHÂN LOẠI, GHÉP, -ING/-ED, OSASCOM, THE + ADJ), TRẠNG TỪ (7 LOẠI, VỊ TRÍ, CẶP BẪY, ĐẢO NGỮ) & MẠO TỪ (A / AN / THE / ×)
 * Biên soạn đầy đủ từng tiểu mục, bảng tra, danh sách từ cần nhớ và lưu ý ngoại lệ theo chuẩn Mai Lan Hương (tr.48–78 & tr.175–189).
 */
(function () {
    'use strict';

    if (typeof window.registerGrammarChapter !== 'function') return;

    const ADJECTIVES_PEDAGOGY = {
        subtitle: 'Phân loại, Tính từ ghép, -ing/-ed, Vị trí đặc biệt, Trật tự 12 bậc OSASCOM & The + Adj (Chương 1 MLH)',
        coreConcept: 'Trong tiếng Anh, tính từ KHÔNG biến đổi theo giống hay số nhiều của danh từ, có thể đứng trước danh từ (thuộc ngữ), sau hệ từ linking verbs (vị ngữ), hoặc đứng SAU danh từ trong một số cấu trúc đặc biệt. Học sinh cần nắm chắc ranh giới giữa phân từ chủ động (-ing) với bị động (-ed), các tính từ chỉ đứng một vị trí (asleep, afraid, main, elder), quy tắc danh từ ghép số ít và trật tự OSASCOM.',
        classifications: [
            {
                title: 'I. Phân loại: Tính từ mô tả (Descriptive) vs Tính từ giới hạn (Limiting)',
                detail: '1) Tính từ mô tả (tall, rich, modern, blue, intelligent) mô tả hình dáng, kích thước, phẩm chất, màu sắc và chiếm đa số.\n2) Tính từ giới hạn (Limiting / Determiners) đặt ranh giới cho danh từ:\n• Sở hữu: my, your, his, her, its, our, their (+ N).\n• Chỉ định: this/that (+ N số ít), these/those (+ N số nhiều), other, another, the other.\n• Phân phối (Distributive): each / every (+ N đếm được số ít; chú ý "each" dùng cho nhóm nhỏ hoặc 2 đối tượng như each hand/each team, KHÔNG nói every hand; "every" dùng cho tần suất đều đặn: every ten minutes), both (+ N số nhiều), either / neither (+ N số ít: Neither answer is correct).\n• Định lượng: all, most, some, any, no, many, much, few/a few, little/a little, a lot of.\n• Nghi vấn (+ N): whose, what (rộng, không giới hạn: What sport do you play?), which (chọn trong nhóm có giới hạn: Which color do you want — red, green or blue?).',
                examples: [
                    { en: 'In a football match, each team has eleven players, and there is a bus every ten minutes.', vi: 'Dùng "each" cho 2 đối tượng (each team), còn "every" cho tần suất đều đặn (every ten minutes).' },
                    { en: 'Which size do you prefer — medium or large? Neither jacket looks right on me.', vi: '"Which" chọn trong nhóm giới hạn; "neither" + danh từ đếm được số ít.' }
                ]
            },
            {
                title: 'II. Tính từ đơn, 7 cấu tạo Tính từ ghép & Danh từ làm tính từ',
                detail: '• Tính từ ghép có thể viết liền (lifelong, homesick) hoặc có gạch nối (duty-free, world-famous):\n  (1) Danh từ + Tính từ: seasick, blood-red, world-weary.\n  (2) Tính từ + Danh từ: long-distance, second-rate.\n  (3) Danh từ + Phân từ: man-made, heart-breaking, time-consuming, machine-wound.\n  (4) Tính từ + Phân từ: ready-made, clear-cut, easy-going, fine-looking.\n  (5) Trạng từ + Phân từ: well-known, hard-working, outspoken, everlasting.\n  (6) Tính từ + Tính từ: white-hot, absent-minded, worldly-wise.\n  (7) Tính từ + Danh từ-ed: long-sighted, good-humored, white-livered.\n• Danh từ dùng như tính từ đứng trước danh từ khác LUÔN Ở SỐ ÍT: garden tools, shoe shop, vegetable soup (KHÔNG viết shoes shop hay vegetables soup). Khi kết hợp số đếm có gạch nối vẫn giữ danh từ số ít: a five-week tour, two ten-page reports, a five-year-old son.',
                examples: [
                    { en: 'We took a five-week tour and submitted two ten-page reports after coming home.', vi: 'Danh từ kết hợp số đếm dùng như tính từ có dấu gạch nối luôn ở dạng số ít (five-week, ten-page).' },
                    { en: 'That shoe shop sells ready-made leather jackets and well-known local bags.', vi: '"shoe shop" (danh từ bổ nghĩa giữ số ít) và các tính từ ghép (ready-made, well-known).' }
                ]
            },
            {
                title: 'III. Phân từ dùng như Tính từ (-ing vs -ed / V3) & Ngoại lệ chủ động',
                detail: '• Hiện tại phân từ (V-ing) mang nghĩa CHỦ ĐỘNG — mô tả bản chất người, vật hoặc sự việc GÂY RA cảm xúc: Jane\'s job is boring. Boring teachers make bored students.\n• Quá khứ phân từ (V-ed / V3) mang nghĩa THỤ ĐỘNG — mô tả trạng thái, cảm xúc BỊ TÁC ĐỘNG của con người (hoặc vật chịu tác động): I\'m very interested in history. Broken glasses.\n• Ngoại lệ quan trọng: Quá khứ phân từ của một số NỘI ĐỘNG TỪ (intransitive verbs) dùng trước danh từ lại mang nghĩa CHỦ ĐỘNG đã hoàn tất: a fallen leaf (= chiếc lá đã rụng), developed countries (= các nước đã phát triển), faded jeans.',
                examples: [
                    { en: 'Tom is an interesting speaker, so the audience felt genuinely interested throughout.', vi: 'Bản thân diễn giả gây hứng thú (interesting); khán giả cảm thấy hứng thú (interested).' },
                    { en: 'Golden fallen leaves covered the quiet path in early autumn.', vi: '"fallen" là V3 của nội động từ "fall", mang nghĩa chủ động "đã rơi rụng".' }
                ]
            },
            {
                title: 'IV. 4 Vị trí của Tính từ & Nhóm chỉ đứng 1 vị trí (Attributive / Predicative)',
                detail: '1) Thuộc ngữ (trước N): a new dress, an intelligent student. Nhóm CHỈ đứng trước N: main, chief, indoor, outdoor, elder, eldest, only, former, upper, outer.\n2) Vị ngữ (sau hệ từ linking verbs: be, seem, look, become, get, feel, sound, taste, smell, appear): She appeared confident. It\'s getting cold. Nhóm CHỈ đứng sau hệ từ (tính từ bắt đầu bằng a-: asleep, afraid, alike, awake, alone, alive, ashamed, afloat, aware, alight và ill, well, content, unable, fine, glad, upset, exempt) — KHÔNG đặt trực tiếp trước N.\n3) Đứng SAU danh từ trong 4 tình huống: (a) Sau đại từ bất định something/anything/nothing/someone/somewhere (Did you meet anyone interesting? Let\'s go somewhere quiet); (b) Cụm đo lường (two meters long, five meters deep, six years old); (c) Hai tính từ nối bằng and/but (a writer both witty and wise); (d) Đuôi -able / -ible mang nghĩa nhấn mạnh (ingredients available, the only solution possible, the person responsible).\n4) Sau tân ngữ (V + O + Adj): make their teacher angry, paint the kitchen yellow, keep the room clean and tidy.',
                examples: [
                    { en: 'The baby is asleep now; please do not wake up the sleeping baby.', vi: '"asleep" chỉ đứng sau hệ từ (is asleep); khi đứng trước danh từ phải đổi sang "sleeping".' },
                    { en: 'Did you find anything useful? Let us keep the reading room clean and quiet.', vi: 'Tính từ đứng sau đại từ bất định (anything useful) và sau tân ngữ (keep + O + Adj).' }
                ]
            },
            {
                title: 'V. Trật tự 12 bậc Tính từ trước Danh từ (OSASCOM) & 4 Lưu ý xếp cạnh nhau',
                detail: 'Khi nhiều tính từ cùng bổ nghĩa trước một danh từ, xếp theo thứ tự 12 bậc chuẩn sách Mai Lan Hương (gọn lại thành OSASCOM): Từ hạn định → Số đếm → Opinion (quan điểm) → Size (kích cỡ) → Quality (tính chất) → Age (tuổi) → Shape (hình dáng) → Colour (màu sắc) → Origin (xuất xứ) → Material (chất liệu) → Type (loại) → Purpose (mục đích) + N.\n4 Lưu ý quan trọng:\n• Số thứ tự (first, second, third) đứng TRƯỚC số đếm (one, two): the first two days (CẤM two first days).\n• Kích thước/chiều dài đứng trước hình dáng/chiều rộng: a tall thin girl, a long narrow street.\n• Cùng loại thì tính từ ngắn đặt trước tính từ dài: a cold windy day.\n• Có từ 2 tính từ chỉ màu sắc trở lên phải dùng "and": a black and white dress; a red, white and green flag.',
                examples: [
                    { en: 'She bought a beautiful large round wooden table and red Spanish leather riding boots.', vi: 'Thứ tự Opinion → Size → Shape → Material (table) và Colour → Origin → Material → Purpose (boots).' },
                    { en: 'During the first two days, we walked down a long narrow street wearing black and white coats.', vi: 'Số thứ tự trước số đếm (first two), dài trước hẹp (long narrow) và nối 2 màu bằng "and".' }
                ]
            },
            {
                title: 'VI. The + Adjective dùng như Danh từ (Nhóm người & Khái niệm trừu tượng)',
                detail: '• The + Tính từ chỉ một NHÓM NGƯỜI chung tình trạng thể lực/xã hội: the blind, the poor, the rich, the old, the deaf, the disabled, the sick, the unemployed, the homeless, the under-fives.\n• Quy tắc chia động từ: Luôn mang nghĩa SỐ NHIỀU (= all ... people) nên ĐI VỚI ĐỘNG TỪ VÀ ĐẠI TỪ SỐ NHIỀU: The unemployed are losing their hope.\n• Bẫy hay sai: (1) KHÔNG thêm -s (*the poors); (2) KHÔNG dùng sở hữu cách \'s (*the poor\'s problems → phải viết the problems of the poor hoặc poor people\'s problems); (3) Muốn chỉ một nhóm người CỤ THỂ phải thêm N (None of the young people in the village...); (4) The + Adj còn chỉ khái niệm trừu tượng số ít (the good cái thiện, the evil, the beautiful, the supernatural); (5) Có thể bỏ "the" sau more/many hoặc cặp đối xứng (both rich and poor).',
                examples: [
                    { en: 'The unemployed are struggling, so volunteers raised funds for the problems of the poor.', vi: '"The unemployed" chia số nhiều (are); dùng "of the poor" thay vì sở hữu cách \'s.' },
                    { en: 'The new community center welcomes both rich and poor from every district.', vi: 'Trong cấu trúc cặp đối xứng "both ... and ..." có thể lược bỏ "the".' }
                ]
            }
        ],
        tables: [
            {
                title: 'Bảng 1: Trật tự 12 bậc Tính từ đứng trước Danh từ (Mẹo OSASCOM chuẩn sách MLH)',
                caption: 'Nhóm phía trên đứng trước nhóm phía dưới khi cùng bổ nghĩa cho một danh từ',
                headers: ['Thứ tự', 'Nhóm tính từ (Nhãn MLH)', 'Ví dụ điển hình'],
                rows: [
                    ['1–2', 'Determiners & Cardinal (Hạn định & Số đếm)', 'a, the, this, my, those / one, two, four (Ordinal đứng trước Cardinal: the first two)'],
                    ['3 (O)', 'Opinion (Quan điểm / Đánh giá)', 'lovely, nice, wonderful, awful, terrible, beautiful'],
                    ['4 (S)', 'Size (Kích thước / Chiều dài)', 'big, small, long, large, short, tall, fat'],
                    ['5', 'Quality (Phẩm chất / Đặc tính)', 'quiet, boring, shiny, important, famous, wet, modern'],
                    ['6 (A)', 'Age (Tuổi tác / Mới cũ)', 'new, old, young, elderly, ancient'],
                    ['7 (S)', 'Shape (Hình dáng)', 'round, oval, square, triangular, thin, narrow'],
                    ['8 (C)', 'Colour (Màu sắc)', 'red, blue, brown, green, black (2 màu nối bằng "and")'],
                    ['9 (O)', 'Origin (Nguồn gốc / Xuất xứ)', 'Japanese, American, Spanish, Vietnamese, French'],
                    ['10 (M)', 'Material (Chất liệu)', 'wooden, stone, plastic, steel, paper, leather, brick'],
                    ['11–12 (P)', 'Type & Purpose (Loại & Mục đích)', 'an electric kettle, political matters / bread knife, walking stick, riding boots']
                ]
            },
            {
                title: 'Bảng 2: Tính từ chỉ đứng 1 vị trí (Attributive-only vs Predicative-only) & Từ thay thế',
                headers: ['Vị trí bắt buộc', 'Danh sách tính từ chuẩn MLH', 'Cách sửa khi đặt sai vị trí'],
                rows: [
                    ['CHỈ đứng trước danh từ (Attributive-only)', 'main, chief, indoor, outdoor, elder, eldest, only, former, upper, outer', 'The main road; my elder brother (KHÔNG dùng "elder than" hay "He is elder")'],
                    ['CHỈ đứng sau hệ từ (Predicative-only "a-")', 'asleep, afraid, alike, awake, alone, alive, ashamed, afloat, aware, alight', 'The baby is asleep → a sleeping baby | He was afraid → frightened children | alone → a lonely child | alive → a living creature'],
                    ['CHỈ đứng sau hệ từ (Nhóm khác)', 'ill, well, content, unable, fine, glad, upset, exempt', 'Vicky looked ill → sick people (KHÔNG nói "ill people") | She is well → a healthy person']
                ]
            }
        ],
        wordLists: [
            {
                title: 'Nhóm 1: Từ tận cùng -ly nhưng là TÍNH TỪ (CẤM thêm -ly thành trạng từ)',
                items: [
                    { word: 'friendly', note: 'thân thiện (trạng từ thay thế: in a friendly way)', en: 'She gave the new student a friendly smile.', vi: 'Cô ấy nở nụ cười thân thiện với học sinh mới.' },
                    { word: 'lovely / lonely', note: 'đáng yêu / cô đơn (tính từ)', en: 'What a lovely day, though the old man looked lonely.', vi: 'Thật là một ngày đẹp trời, dù ông cụ trông có vẻ cô đơn.' },
                    { word: 'silly / ugly / cowardly', note: 'ngớ ngẩn / xấu xí / hèn nhát', en: 'Do not make such a silly mistake again.', vi: 'Đừng mắc một lỗi ngớ ngẩn như vậy nữa.' },
                    { word: 'daily / weekly / monthly', note: 'hàng ngày / hàng tuần (vừa là Adj vừa là Adv)', en: 'Reading a daily newspaper helps expand your vocabulary.', vi: 'Đọc báo hằng ngày giúp mở rộng vốn từ vựng.' }
                ]
            },
            {
                title: 'Nhóm 2: Tính từ ghép hay gặp trong bài đọc & viết câu',
                items: [
                    { word: 'man-made / time-consuming', note: 'N + V3 / V-ing: nhân tạo / tốn thời gian', en: 'Counting every receipt by hand is a time-consuming task.', vi: 'Đếm từng hóa đơn bằng tay là công việc tốn thời gian.' },
                    { word: 'well-known / hard-working', note: 'Adv + phân từ: nổi tiếng / chăm chỉ', en: 'She is a hard-working doctor who is well-known across the city.', vi: 'Bà là bác sĩ chăm chỉ và nổi tiếng khắp thành phố.' },
                    { word: 'easy-going / absent-minded', note: 'dễ tính / đãng trí', en: 'Our supervisor is very easy-going, even when deadlines get tight.', vi: 'Người hướng dẫn của chúng tôi rất dễ tính, ngay cả khi hạn chót sát nút.' },
                    { word: 'good-humored / long-sighted', note: 'Adj + N-ed: vui tính / viễn thị', en: 'He remained good-humored throughout the long train delay.', vi: 'Anh ấy vẫn giữ vẻ vui tính suốt chuyến tàu bị trễ.' }
                ]
            }
        ],
        vnNotes: [
            'KHÔNG nhầm đuôi -ly: friendly, lovely, lonely, silly, ugly, cowardly, elderly là TÍNH TỪ chứ không phải trạng từ; muốn diễn đạt cách thức phải dùng "in a friendly way/manner".',
            'Sau đại từ bất định (something, anything, nothing, someone, somewhere) tính từ PHẢI đứng SAU: "I have something important to tell you." (KHÔNG nói "important something").',
            'Nhóm tính từ bắt đầu bằng "a-" (asleep, afraid, alone, alive, awake, alike, aware) và "ill / well" KHÔNG đứng trực tiếp trước danh từ (dùng "sleeping baby, frightened children, sick people").',
            'Danh từ dùng làm tính từ và tính từ ghép có số đếm (a five-week tour, two ten-page reports, shoe shop) TUYỆT ĐỐI giữ danh từ ở dạng SỐ ÍT.',
            '"The + Adjective" chỉ nhóm người (the rich, the poor, the unemployed, the disabled) luôn chia động từ SỐ NHIỀU và KHÔNG thêm -s hay sở hữu cách \'s.'
        ]
    };

    const ADVERBS_PEDAGOGY = {
        subtitle: '7 loại Trạng từ, Đuôi -ly & Đồng hình, 3 Vị trí (Mid & Manner-Place-Time), Cặp bẫy & Đảo ngữ (Chương 1 MLH)',
        coreConcept: 'Trạng từ bổ nghĩa cho động từ, tính từ, trạng từ khác, cụm giới từ hoặc cả câu. Người Việt rất hay mắc 3 lỗi kinh điển: (1) chèn trạng từ vào giữa Động từ và Tân ngữ ("speaks well English"), (2) dùng nhầm cặp đồng hình với đuôi -ly mang nghĩa hoàn toàn khác (hard/hardly, late/lately, near/nearly), và (3) đặt "enough" trước tính từ/trạng từ hoặc quên đảo ngữ sau trạng từ phủ định đầu câu.',
        classifications: [
            {
                title: 'I. 7 loại Trạng từ & 5 Chức năng bổ nghĩa trong câu',
                detail: '7 loại theo ý nghĩa: (1) Cách thức (Manner: carefully, angrily, well, fast, slowly); (2) Thời gian (Time: then, now, yesterday, soon, recently, still, just); (3) Nơi chốn (Place: upstairs, abroad, everywhere, here, at the office); (4) Tần suất (Frequency: always, usually, often, sometimes, seldom, rarely, hardly, never); (5) Mức độ (Degree: too, very, quite, rather, fairly, pretty, almost, nearly, enough, really); (6) Nghi vấn (Where, when, why, how; chú ý Why not...? gợi ý & How + adj/adv); (7) Quan hệ (when, where, why nối mệnh đề quan hệ sau time/place/reason).\n5 chức năng bổ nghĩa: Bổ nghĩa cho Động từ (speaks fluently), Tính từ (very pleasant), Trạng từ khác (too badly), Cụm giới từ (not quite to the point), và Cả câu (Luckily, he passed).',
                examples: [
                    { en: 'His remarks were not quite to the point, though luckily everyone stayed polite.', vi: '"quite" bổ nghĩa cụm giới từ "to the point"; "luckily" đứng đầu bổ nghĩa cho cả câu.' },
                    { en: 'I will never forget the quiet coastal town where we spent last summer.', vi: 'Trạng từ quan hệ "where" nối mệnh đề xác định nơi chốn sau "town".' }
                ]
            },
            {
                title: 'II. Cách thành lập -ly, Từ đồng hình với Tính từ & Ngoại lệ',
                detail: '• Quy tắc chung: Adj + -ly → Adv (bad → badly, happy → happily, terrible → terribly, automatic → automatically).\n• Bất quy tắc: good (Adj) → well (Adv). Lưu ý "well" vừa là trạng từ (dạy giỏi), vừa là tính từ với nghĩa "khỏe mạnh" (Are you well?).\n• Từ CÓ HÌNH THỨC GIỐNG NHAU cho cả Tính từ & Trạng từ: hard, fast, early, late, deep, right, wrong, high, near (KHÔNG tồn tại *fastly hay *goodly).\n• Nhóm tận cùng -ly nhưng là TÍNH TỪ (không tạo thành Adv thêm -ly): friendly, lovely, lonely, silly, ugly, cowardly, likely.',
                examples: [
                    { en: 'Simon drives fast cars and always drives very fast, while Mr. Lam teaches very well.', vi: '"fast" giữ nguyên làm Adv (CẤM *fastly); "well" là Adv của "good".' },
                    { en: 'She greeted us in a friendly manner even though she arrived early.', vi: '"early" đồng hình; "friendly" là tính từ nên dùng cụm "in a friendly manner".' }
                ]
            },
            {
                title: 'III. 3 Vị trí Vàng: Đầu câu (Front) – Giữa câu (Mid) – Cuối câu (End)',
                detail: '1) Đầu câu (Front): Trạng từ nghi vấn (When/Where/Why/How), liên kết (however, then, besides), thái độ (Fortunately, Obviously) và thời gian/tần suất nhấn mạnh hoặc tương phản (Today I\'m going to London; Usually I get up early — CHÚ Ý: KHÔNG đặt always/never đầu câu trần thuật).\n2) Giữa câu (Mid): Dùng cho trạng từ tần suất (often, never), mức độ chắc chắn (probably, definitely) và một số trạng từ cách thức không phải trọng tâm:\n  • Đứng TRƯỚC động từ thường (We usually go; The ship slowly sailed away).\n  • Đứng SAU "be" và trợ động từ (He is always late; The visitors are just leaving).\n  • Khi có 2+ trợ động từ → đứng SAU trợ động từ ĐẦU TIÊN (The pictures have definitely been stolen), NHƯNG trạng từ cách thức/hoàn tất đứng sau tất cả trợ động từ (The problem has been carefully studied).\n  • Ngoại lệ nhấn mạnh: Đặt TRƯỚC "be"/trợ động từ khi nhấn mạnh hoặc trả lời ngắn (I really am sorry; Yes, I sometimes have; I always don\'t like her).\n  • QUY TẮC SẮT: KHÔNG ĐẶT TRẠNG TỪ GIỮA ĐỘNG TỪ VÀ TÂN NGỮ (She speaks English well — CẤM She speaks well English).\n3) Cuối câu (End): Khi nhiều trạng từ đứng cuối câu, trạng từ ĐƠN đứng trước cụm (here at lunch-time), và xếp theo trật tự chuẩn sách: Manner → Place → Frequency → Time (He walked slowly round the park after dinner; traveled to Florida twice last year). Trạng từ chỉ hướng đứng trước vị trí (running around the garden).',
                examples: [
                    { en: 'The historic documents have definitely been carefully preserved in this vault.', vi: '"definitely" sau trợ động từ đầu tiên (have), còn "carefully" (manner) sau toàn bộ trợ động từ.' },
                    { en: 'He walked slowly around the park twice after dinner.', vi: 'Trật tự cuối câu chuẩn: Manner (slowly) → Place (around the park) → Frequency (twice) → Time (after dinner).' }
                ]
            },
            {
                title: 'IV. Nhóm Mức độ hay nhầm (Fairly, Quite, Rather, Pretty, Enough)',
                detail: '• Vị trí "enough": Đứng SAU tính từ / trạng từ (The box isn\'t big enough; speak clearly enough), nhưng đứng TRƯỚC danh từ (enough money).\n• Phân biệt mức độ: fairly (khá, sắc thái hài lòng: fairly warm), pretty (khá, văn nói thân mật: pretty easy), quite (khá trước adj bậc thang "quite good", nhưng mang nghĩa "HOÀN TOÀN" trước adj tuyệt đối/động từ: quite impossible, I quite agree), rather (khá/hơi nhiều — thường mang nét tiêu cực không mong muốn: rather too cold, hoặc dùng trước so sánh hơn: rather hotter / rather more expensive — các từ còn lại không đứng trước so sánh hơn!).',
                examples: [
                    { en: 'Did she speak clearly enough? Yes, though the room was rather warmer than expected.', vi: '"enough" đứng sau "clearly"; "rather" đứng được trước so sánh hơn "warmer".' },
                    { en: 'Buying a house right now is quite impossible, though the apartment is fairly comfortable.', vi: '"quite" + tính từ tuyệt đối "impossible" (= completely); "fairly" (= vừa phải, dễ chịu).' }
                ]
            },
            {
                title: 'V. Phép đảo ngữ (Inversion) sau Trạng từ phủ định, Giới hạn & Nơi chốn',
                detail: 'Khi đưa trạng từ mang nghĩa phủ định / giới hạn ra ĐẦU CÂU để nhấn mạnh, phải ĐẢO trợ động từ lên trước chủ ngữ (Aux + S + V):\n• Cụm phủ định hoàn toàn: Under no circumstances, On no account, At no time, Nowhere else, Never, Seldom, Rarely, Little.\n• Nhóm giới hạn/thời gian: Hardly... when, Scarcely... when, No sooner... than, Not only... but also.\n• BẪY HAY THI NHẤT — "Only after / Only when / Only if / Not until": Đảo ngữ KHÔNG nằm ở mệnh đề phụ đi ngay sau chúng mà NẰM Ở MỆNH ĐỀ CHÍNH phía sau (Not until you finish your homework can you go out).\n• So / Such đầu câu: So ridiculous did she look that...; Such was the noise that...\n• Đảo toàn bộ động từ sau nơi chốn/here/there: Under the tree was lying a giant cat. Here comes our bus! (Nếu S là ĐẠI TỪ thì KHÔNG đảo: Here it comes!).',
                examples: [
                    { en: 'Not until the final bell rang did the candidates put down their pens.', vi: 'Sau "Not until + mệnh đề thời gian", mệnh đề chính phía sau mới đảo trợ động từ "did".' },
                    { en: 'Here comes our shuttle bus! Look, here it comes around the corner.', vi: 'Chủ ngữ danh từ (our shuttle bus) đảo lên sau "comes", nhưng đại từ "it" thì đứng trước động từ.' }
                ]
            }
        ],
        tables: [
            {
                title: 'Bảng 1: Cặp Trạng từ đồng hình vs Đuôi -ly ĐỔI NGHĨA (Bẫy đề thi kinh điển)',
                caption: 'Nhớ kỹ cặp song sinh khác nghĩa trong Chương Trạng từ Mai Lan Hương (tr.70 & tr.75)',
                headers: ['Từ đồng hình (Adj / Adv)', 'Nghĩa khi giữ nguyên', 'Dạng -ly & Nghĩa khác hoàn toàn'],
                rows: [
                    ['hard', 'chăm chỉ, vất vả, mạnh (work hard, rain hard)', 'hardly = hầu như không (= almost not): I hardly know him.'],
                    ['late', 'trễ, muộn (arrive late, stay up late)', 'lately = gần đây (= recently): Have you seen Lan lately?'],
                    ['near', 'ở gần (live near the station, draw near)', 'nearly = gần như, suýt (= almost): I nearly missed the train.'],
                    ['high', 'cao (vị trí vật lý: fly high, jump high)', 'highly = rất, hết sức, đánh giá cao: highly intelligent / speak highly of.'],
                    ['deep', 'sâu (vị trí vật lý: dig deep, dive deep)', 'deeply = sâu sắc (tình cảm): deeply grateful / deeply interested.'],
                    ['free', 'miễn phí (travel free, free of charge)', 'freely = tự do, thoải mái (speak freely, wander freely).'],
                    ['close', 'gần sát (sit close to the stage)', 'closely = chặt chẽ, kỹ lưỡng (work closely, monitor closely).'],
                    ['most', 'nhất / phần lớn (so sánh nhất)', 'mostly = chủ yếu là (= mainly): The guests were mostly students.']
                ]
            },
            {
                title: 'Bảng 2: Tóm tắt Vị trí đặt Trạng từ chuẩn văn phong Anh – Mỹ',
                headers: ['Loại / Tình huống', 'Vị trí chuẩn', 'Ví dụ đúng vs Sai thường gặp'],
                rows: [
                    ['Trạng từ giữa câu + 1 động từ thường', 'TRƯỚC động từ thường', 'We usually go to Da Nang. (SAI: We go usually...)'],
                    ['Trạng từ + be / 1 trợ động từ', 'SAU be / trợ động từ', 'She has never written. (Nhấn mạnh đặt trước: I really am sorry.)'],
                    ['Trạng từ + 2 trở lên trợ động từ', 'SAU trợ động từ đầu tiên (Manner đặt sau tất cả)', 'It has definitely been stolen. / It has been carefully studied.'],
                    ['Động từ ngoại + Tân ngữ + Trạng từ', 'SAU TÂN NGỮ (CẤM chen giữa V và O)', 'She speaks English well. (SAI: She speaks well English.)'],
                    ['Nhiều trạng từ cùng ở cuối câu', 'Đơn trước cụm; Manner → Place → Frequency → Time', 'He walked slowly around the park twice after dinner.']
                ]
            }
        ],
        wordLists: [
            {
                title: 'Các trạng từ cốt lõi dễ nhầm trong phần Tự điền & Sửa lỗi',
                items: [
                    { word: 'hard vs hardly', note: 'chăm chỉ vs hầu như không (phủ định)', en: 'They worked hard all day and could hardly stay awake by night.', vi: 'Họ làm việc vất vả cả ngày và hầu như không thể thức nổi vào buổi tối.' },
                    { word: 'well (Adv) vs good (Adj)', note: 'dạy giỏi / chơi hay dùng well', en: 'Ms. Hoa is a good violinist and plays very well on stage.', vi: 'Cô Hoa là nghệ sĩ vĩ cầm giỏi và chơi rất hay trên sân khấu.' },
                    { word: 'fast / early / late', note: 'KHÔNG thêm -ly (sai: *fastly)', en: 'The train arrived early, though we worried it might be late.', vi: 'Chuyến tàu đến sớm, dù chúng tôi lo nó có thể bị trễ.' },
                    { word: 'enough', note: 'Adj/Adv + enough (NHƯNG enough + Noun)', en: 'He ran quickly enough to catch the last tram.', vi: 'Anh ấy chạy đủ nhanh để bắt kịp chuyến tàu điện cuối.' }
                ]
            }
        ],
        vnNotes: [
            'KHÔNG BAO GIỜ tách Động từ ngoại khỏi Tân ngữ bằng trạng từ: nói "I don\'t like coffee very much" hoặc "She speaks English well" (CẤM "doesn\'t like very much coffee" hay "speaks well English").',
            'Không nhầm "hardly" với "chăm chỉ": "hardly" mang nghĩa PHỦ ĐỊNH (= hầu như không), nên KHÔNG đi kèm "not" (nói "I have hardly any money", KHÔNG nói "haven\'t hardly").',
            'Từ "enough" đứng SAU tính từ/trạng từ ("tall enough to play basketball", "clearly enough") nhưng đứng TRƯỚC danh từ ("enough time").',
            'Với cấu trúc đảo ngữ "Not until / Only after / Only when", mệnh đề đầu giữ nguyên trật tự S + V, CHỈ đảo trợ động từ ở mệnh đề CHÍNH phía sau.',
            'Khi một trạng từ phủ định (hardly, never, seldom) ở giữa câu, cẩn thận với trợ động từ: "Steve hardly ever gets angry" (trạng từ tần suất đứng trước động từ thường gets).'
        ]
    };

    const ARTICLES_PEDAGOGY = {
        subtitle: 'Phát âm A/An, 14 quy tắc dùng The, Mạo từ rỗng (×), Địa danh & Nơi chốn công cộng (Chương 5 MLH tr.175–189)',
        coreConcept: 'Mạo từ (a, an, the, hoặc ×) phụ thuộc vào 3 yếu tố: (1) Âm phát âm đầu từ (a university vs an hour), (2) Danh từ đang nói CHUNG mọi vật hay XÁC ĐỊNH cụ thể (Life is short vs the life of Mozart), và (3) Nhóm danh từ đặc biệt như địa danh, nhạc cụ, bữa ăn, nơi chốn công cộng (in hospital vì bị bệnh vs at the hospital đi thăm người).',
        classifications: [
            {
                title: 'I. Mạo từ bất định A / AN — Quy tắc ÂM ĐỌC & 5 Cách dùng chuẩn',
                detail: 'Dùng trước danh từ ĐẾM ĐƯỢC SỐ ÍT dựa trên ÂM ĐẦU TIÊN khi đọc (không nhìn mặt chữ cái):\n• A + âm phụ âm (kể cả chữ u, e, o đọc thành /j/, /w/): a university /ə ˌjuː-/, a uniform, a European /ə ˌjʊə-/, a one-way street /ə wʌn-/, a UFO /ə ˌjuː-/. \n• An + âm nguyên âm (u, e, o, a, i hoặc âm h câm): an apple, an umbrella, an hour /ən ˈaʊə/, an honest man, an heir; chữ viết tắt đọc theo tên chữ cái đầu: an MP /ən emˈpiː/, an SOS, an MBA, an X-ray.\n• 5 trường hợp dùng a/an: (1) Đề cập lần đầu / không xác định (a nice small house); (2) Đại diện bất kỳ cho cả loài (An owl can see in the dark); (3) Nghề nghiệp / chức vụ (is a lawyer, an engineer — KHÔNG bỏ mạo từ); (4) Phân loại sau hệ từ hoặc "as" (Don\'t use your plate as an ashtray); (5) Số lượng / đo lường: a hundred, a lot of, 60 km an hour, four times a day.\n• ☆ Lưu ý đặc biệt: Có thể dùng a/an trước một số danh từ không đếm được khi mang nghĩa "một loại / một phần" hoặc cảm xúc-tri thức (Would you like a coffee? a good sleep, a knowledge of English). Không dùng "a my friend" → phải nói "a friend of mine".',
                examples: [
                    { en: 'As an honest engineer, he graduated from a European university and earns 500 dollars a week.', vi: '"honest" âm /ɒ/ dùng an; "European" âm /j/ dùng a; đo lường "a week" và nghề nghiệp dùng a/an.' },
                    { en: 'He is a close friend of mine who has a deep knowledge of ancient history.', vi: 'Sở hữu kép "a friend of mine" (không viết a my friend) và "a knowledge of..." khi chỉ phạm trù cụ thể.' }
                ]
            },
            {
                title: 'II. Mạo từ xác định THE — 14 Trường hợp dùng (MLH mục 2.1 a → n)',
                detail: '(a) Đã nhắc trước đó hoặc người nghe hiểu rõ (I struck a tree... on the tree; Did you lock the car?);\n(b) Xác định bởi cụm/mệnh đề theo sau (the girl in blue; the camera I lent you);\n(c) Nơi chốn cụ thể ngầm hiểu & giải trí (in the garden; go to the cinema / the theater);\n(d) Vật duy nhất trong môi trường/vũ trụ (the earth, the sun, the moon, the sky, the world, the capital, the police, the Government);\n(e) Môi trường vật chất & đời sống chung (the town, the country, the seaside, the mountains, the weather, the environment);\n(f) So sánh nhất, số thứ tự & từ xác định vị trí (the oldest, the first day, the next, the last, the same, the only);\n(g) Đảng phái, tàu thủy, ban nhạc (the Titanic, the Beatles, the Democratic Party);\n(h) Tên họ số nhiều chỉ gia đình (The Taylors = nhà Taylor), tên số ít phân biệt hai người trùng tên (the Mr Smith who signed) hoặc người nổi tiếng;\n(i) Tờ báo (The Times, The Washington Post — NHƯNG không dùng cho tạp chí: New Scientist) và cụm cố định "in the paper";\n(j) Cụ thể hóa danh từ số nhiều / không đếm được (I like music [chung] vs I like the music in that film [cụ thể]);\n(k) Danh từ đếm được số ít đại diện cho cả loài, phát minh khoa học, nhạc cụ (The tiger is endangered; who invented the telephone?; play the piano — lưu ý tiếng Anh Mỹ có thể bỏ the với nhạc cụ);\n(l) The + Tính từ chỉ nhóm người (the rich, the poor, the homeless, the unemployed);\n(m) The + Quốc tịch chỉ toàn dân (The French, The Chinese, The Vietnamese);\n(n) Danh từ có giới từ "of" nối phía sau (the University of London đối chiếu với London University; the Gulf of Mexico đối chiếu với Mexico Gulf).',
                examples: [
                    { en: 'My wife loves the seaside, while Sandra often plays the piano after watching news in the paper.', vi: 'Môi trường sống (the seaside), nhạc cụ (the piano), và báo chí nói chung (the paper).' },
                    { en: 'I study English literature at the University of Oxford, and I read The Times every Sunday.', vi: 'Danh từ có "of" theo sau dùng "the"; tên tờ báo dùng "The Times".' }
                ]
            },
            {
                title: 'III. Không dùng mạo từ (Mạo từ rỗng ×) trong Ngữ cảnh chung & Bữa ăn / Thể thao',
                detail: 'KHÔNG dùng "the" khi:\n• Danh từ số nhiều & không đếm được mang nghĩa CHUNG: Elephants are intelligent. We always need money. (Sai: The elephants are...).\n• Danh từ trừu tượng nói chung: Life is complicated. I love nature. (Chỉ dùng "the" khi xác định: the life of Beethoven).\n• Các môn thể thao: tennis, basketball, chess, golf (He plays golf — CẤM play the golf).\n• Các bữa ăn trong ngày: breakfast, lunch, dinner, supper (have breakfast, after dinner — NHƯNG có tính từ mô tả thì dùng a/an: We had a very nice breakfast).\n• Ngôn ngữ, môn học, phương tiện với "by": speak Japanese, study history (≠ the history of this area), go by bus / by train / on foot.\n• Tên riêng ở dạng sở hữu cách: Tim\'s house (NHƯNG danh từ thường có sở hữu cách vẫn dùng the: the boss\'s wife).',
                examples: [
                    { en: 'We had lunch together before playing badminton, then talked about nature.', vi: 'Bữa ăn (lunch), môn thể thao (badminton) và danh từ trừu tượng chung (nature) đều dùng ×.' },
                    { en: 'Life is wonderful, though I am currently reading a book on the life of Marie Curie.', vi: 'Nghĩa chung dùng "Life" (×), nghĩa xác định bởi "of" dùng "the life".' }
                ]
            },
            {
                title: 'IV. Địa danh & Công trình: Quy tắc CÓ "the" vs KHÔNG "the" (×)',
                detail: '1) KHÔNG dùng "the" trước tên đơn lẻ / tên người sáng lập:\n• Lục địa (Asia, Europe, Africa), hầu hết quốc gia đơn (France, Japan, Vietnam), tiểu bang (Texas, California), thành phố (New York, Hanoi).\n• Đảo ĐƠN (Sicily, Bermuda), Hồ ĐƠN (Lake Michigan, Lake Hoan Kiem, Coniston Water), Đỉnh núi ĐƠN (Mount Everest, Kilimanjaro).\n• Đường phố, công viên, quảng trường (Fifth Avenue, Hyde Park, Times Square).\n• Công trình / cơ quan 2 từ có tên riêng đặt đầu (Kennedy Airport, Oxford University, Victoria Station, St Paul\'s Cathedral), hành tinh (Mars, Venus), hãng/công ty (Sony, Vietnam Airlines), cửa hàng/nhà thờ theo tên người (Harrods, McDonald\'s).\n2) DÙNG "the" trước tập hợp / vùng nước / cụm có Republic–Kingdom–State–Union–of:\n• Quốc gia số nhiều hoặc gồm nhiều bang/nước (the United States, the Philippines, the Netherlands, the United Kingdom, the Dominican Republic).\n• Vùng miền (the Middle East, the north of France — chú ý không dùng khi ghép tính từ hướng + nước/châu lục: West Africa, northern France).\n• Biển, Đại dương, Sông, Kênh đào, Sa mạc (the Black Sea, the Pacific Ocean, the Nile, the Suez Canal, the Sahara).\n• Dãy núi, Quần đảo, Nhóm hồ (the Himalayas, the Alps, the Rockies, the Bahamas, the Great Lakes).\n• Khách sạn, Nhà hàng, Rạp hát, Bảo tàng, Thư viện, Công trình nổi tiếng (the Continental Hotel, the British Museum, the Library of Congress, the White House, the Golden Gate Bridge).',
                examples: [
                    { en: 'Mount Everest stands in the Himalayas, and Lake Ba Be is calmer than the Great Lakes.', vi: 'Đỉnh đơn & hồ đơn (×) đối lập dãy núi & nhóm hồ số nhiều (the).' },
                    { en: 'She flew from Noi Bai Airport to the United States to visit the British Museum.', vi: 'Sân bay mang tên địa danh (×), quốc gia có "States" & bảo tàng đều dùng "the".' }
                ]
            },
            {
                title: 'V. Quy luật đặc biệt: Nơi chốn công cộng, Sinh hoạt cố định, Thời gian & Truyền thông',
                detail: '• Nơi chốn công cộng (hospital, church, prison, school, college, university):\n  - KHÔNG "the" (×) khi đến đúng MỤC ĐÍCH CHÍNH của nơi đó: in hospital (nằm điều trị như bệnh nhân), go to church (đi lễ), in prison (ở tù như phạm nhân), go to school (đi học). (Lưu ý tiếng Anh Mỹ luôn dùng "in/to the hospital").\n  - DÙNG "the" khi nói tới tòa nhà cụ thể hoặc đi THĂM với tư cách khách: Jane went to the hospital to visit Tom; The school is a mile away.\n• Cụm sinh hoạt cố định không mạo từ vs vật cụ thể:\n  - bed: go to bed / in bed (đi ngủ/nghỉ) vs sit on the bed (ngồi lên chiếc giường).\n  - home / work / town: at home, go home, at work, finish work, in town, out of town.\n  - sea: at sea / go to sea (làm thủy thủ, lênh đênh ngoài khơi) vs a house by the sea (cạnh bãi biển).\n• Thời gian: Không dùng mạo từ trước thứ/tháng (on Thursday, in September); mùa dùng hay bỏ đều được (nhưng Mỹ chuộng "in the fall"); có "a/an" hoặc "the" khi có từ định ngữ cụ thể (on a wet Monday evening, in the summer that year).\n• Truyền thông: watch television / on television (×, xem TV như phương tiện giải trí) vs turn off the television (tắt chiếc máy TV); còn radio, cinema, theater LUÔN dùng "the" (listen to the radio, go to the cinema).',
                examples: [
                    { en: 'Bill was injured and is still in hospital; we are going to the hospital tomorrow to visit him.', vi: 'Bệnh nhân nằm viện: "in hospital" (×); người nhà tới thăm: "to the hospital".' },
                    { en: 'We watched football on television while Grandpa listened to the news on the radio.', vi: '"watch/on television" và thể thao dùng ×; "on the radio" luôn có "the".' }
                ]
            }
        ],
        tables: [
            {
                title: 'Bảng 1: Địa danh & Công trình — Mạo từ rỗng (×) đối chiếu Có "the"',
                caption: 'Cặp đối xứng giúp không bao giờ nhầm khi làm bài Part 5 & Viết câu',
                headers: ['Hạng mục', 'KHÔNG dùng "the" (×)', 'BẮT BUỘC dùng "the"'],
                rows: [
                    ['Quốc gia & Lục địa', 'Vietnam, France, Japan, Asia, Europe', 'the United States, the UK, the Philippines, the Netherlands, the Czech Republic'],
                    ['Núi, Đảo & Hồ', 'Mount Everest, Sicily, Lake Michigan, Coniston Water', 'the Himalayas, the Alps, the Bahamas, the Canary Islands, the Great Lakes'],
                    ['Sông, Biển, Đại dương, Sa mạc', '(không có ngoại lệ bỏ the)', 'the Red River, the Thames, the Black Sea, the Pacific Ocean, the Sahara, the Suez Canal'],
                    ['Vùng miền / Phương hướng', 'West Africa, northern France, South-East Spain', 'the Middle East, the north of France, the south-east of Spain'],
                    ['Đường, Công viên & Ga/Trường', 'Fifth Avenue, Hyde Park, Times Square, Kennedy Airport, Oxford University', 'the White House, the British Museum, the Globe Theater, the Library of Congress, the University of York'],
                    ['Báo chí vs Tạp chí & Hãng', 'New Scientist, Reader\'s Digest, Sony, Vietnam Airlines, Harrods', 'The Times, The Washington Post (nhật báo); The Beatles, The Titanic']
                ]
            },
            {
                title: 'Bảng 2: Nơi chốn công cộng & Sinh hoạt cố định (Mục đích chính × vs Cụ thể THE)',
                headers: ['Danh từ', 'Nghĩa tổng quát / Chức năng chính (×)', 'Chỉ tòa nhà / Vật thể / Đi thăm (THE)'],
                rows: [
                    ['school / college / university', 'go to school (đi học), after school, start university', 'The school was built in 1990. / met parents at the school.'],
                    ['hospital', 'taken to hospital, in hospital (nằm viện chữa bệnh — BrE)', 'went to the hospital to visit a patient (hoặc luôn "the" trong AmE).'],
                    ['prison / church', 'sent to prison (ngồi tù), go to church (đi lễ)', 'went to the prison to interview the guard / admire the church windows.'],
                    ['bed / sea / television', 'go to bed (ngủ), at sea (đi biển/thủy thủ), watch television', 'sat on the bed (cái giường), house by the sea, turn off the television (cái máy).']
                ]
            }
        ],
        wordLists: [
            {
                title: 'Bẫy phát âm A / AN & Cụm cố định hay gặp nhất',
                items: [
                    { word: 'a university / a European', note: 'Đọc âm /j/ nên dùng A (không dùng An)', en: 'She won a scholarship to a European university.', vi: 'Cô ấy giành học bổng tới một trường đại học châu Âu.' },
                    { word: 'an hour / an honest person', note: 'Âm h câm (đọc nguyên âm) nên dùng AN', en: 'Waiting for an hour in silence takes an honest effort.', vi: 'Chờ một giờ trong im lặng đòi hỏi nỗ lực chân thành.' },
                    { word: 'an MBA / an SOS / an MP', note: 'Đọc chữ cái đầu M /em/, S /es/ nên dùng AN', en: 'As an MP, she holds an MBA from London University.', vi: 'Là nghị sĩ, bà có bằng MBA từ Đại học London.' },
                    { word: 'play golf vs play the piano', note: 'Thể thao = ×; Nhạc cụ (Anh-Anh) = the', en: 'He plays golf on Saturdays and practices the violin on Sundays.', vi: 'Anh ấy chơi golf thứ Bảy và tập violin Chủ Nhật.' }
                ]
            }
        ],
        vnNotes: [
            'KHÔNG nhìn chữ cái đầu (a, e, i, o, u) mà hãy đọc thành tiếng: "university / uniform / European / one-way" mở đầu bằng phụ âm /j, w/ → dùng "a"; "hour / honest / heir / MBA / SOS" mở đầu bằng nguyên âm → dùng "an".',
            'Nhớ cặp đối xứng địa danh: Hồ ĐƠN (Lake Ba Be = ×) vs Nhóm hồ (the Great Lakes); Đỉnh núi ĐƠN (Everest = ×) vs Dãy núi (the Himalayas); Nước ĐƠN (Vietnam, France = ×) vs Nước số nhiều/bang (the Philippines, the Netherlands, the USA).',
            'Nơi chốn công cộng (school, hospital, prison, church, bed): đi đúng chức năng chính của nơi đó → KHÔNG "the" (in hospital, at school, go to bed); đến thăm/nhắc đồ vật/tòa nhà → dùng "the" (at the hospital visiting Tom).',
            'Chơi thể thao KHÔNG có "the" (play tennis/badminton); ăn bữa hàng ngày KHÔNG có "the" (have breakfast/dinner, trừ khi có tính từ: have a big breakfast); xem chương trình TV dùng "watch television" (×), nhưng "listen to the radio" luôn có "the".'
        ]
    };

    const STAGE3_FILL_BLANK = {
        'Tính từ (Adjectives) & Đuôi -ing/-ed': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'VIẾT DẠNG TÍNH TỪ PHÙ HỢP (-ING HOẶC -ED) CỦA ĐỘNG TỪ TRONG NGOẶC',
                q: 'The exam instructions were quite _______ (confuse), so several students raised their hands.',
                ans: 'confusing',
                acceptedAnswers: ['confusing'],
                explain: '"instructions" (tờ hướng dẫn) là sự vật GÂY RA cảm giác bối rối nên dùng tính từ đuôi -ing → "confusing".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'VIẾT ĐÚNG HÌNH THỨC DANH TỪ GHÉP CÓ SỐ ĐẾM ĐỨNG TRƯỚC DANH TỪ',
                q: 'Our school organized a five-_______ (week) English workshop for graduating students.',
                ans: 'week',
                acceptedAnswers: ['week'],
                explain: 'Khi ghép số đếm + danh từ có gạch nối để làm tính từ đứng trước danh từ khác, danh từ ghép LUÔN giữ ở số ít → "five-week".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'VIẾT ĐÚNG TÍNH TỪ VỊ NGỮ BẮT ĐẦU BẰNG "A-" (CHỈ ĐỨNG SAU HỆ TỪ)',
                q: 'Please speak softly; the baby has finally fallen _______ (sleep) in the quiet room.',
                ans: 'asleep',
                acceptedAnswers: ['asleep'],
                explain: 'Sau hệ từ "fall / be" dùng tính từ vị ngữ bắt đầu bằng "a-" → "fall asleep" (ngủ thiếp đi); chú ý "asleep" không đứng trước danh từ.'
            }
        ],
        'Trạng từ (Adverbs) & Vị trí trạng từ': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'VIẾT DẠNG TRẠNG TỪ ĐÚNG CỦA TÍNH TỪ TRONG NGOẶC',
                q: 'The tour guide explained the safety rules _______ (clear) enough for everyone to follow.',
                ans: 'clearly',
                acceptedAnswers: ['clearly'],
                explain: 'Bổ nghĩa cho động từ thường "explained" và đứng trước "enough" cần trạng từ đuôi -ly → "clearly".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHỌN ĐÚNG TỪ TRONG CẶP BẪY ĐỒNG HÌNH / -LY (NEAR / NEARLY)',
                q: 'Minh stayed up late reviewing notes, so he _______ (near / nearly) missed his morning bus.',
                ans: 'nearly',
                acceptedAnswers: ['nearly'],
                explain: '"nearly" mang nghĩa "gần như, suýt chút nữa" (= almost), khác với "near" (ở gần khoảng cách).'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHỌN ĐÚNG TỪ TRONG CẶP BẪY (LATE / LATELY)',
                q: 'Have you read any interesting English science magazines _______ (late / lately)?',
                ans: 'lately',
                acceptedAnswers: ['lately'],
                explain: '"lately" (= recently: gần đây) đi rất hợp với thì hiện tại hoàn thành ("Have you read..."), khác với "late" (muộn, trễ).'
            }
        ],
        'Mạo từ (A, An, The) & Lượng từ': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'ĐIỀN MẠO TỪ ĐÚNG (A / AN / THE / ×) DỰA THEO ÂM PHÁT ÂM ĐẦU TỪ',
                q: 'Last summer, Lan visited _______ European museum with her architecture class.',
                ans: 'a',
                acceptedAnswers: ['a'],
                explain: '"European" dù viết bắt đầu bằng chữ "E" nhưng phát âm mở đầu là phụ âm /j/ (/ˌjʊərəˈpiːən/) nên phải dùng "a".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'ĐIỀN MẠO TỪ ĐÚNG (A / AN / THE / ×) CHO ĐỊA DANH ĐỊA LÝ',
                q: 'Many experienced mountaineers dream of trekking across _______ Himalayas in autumn.',
                ans: 'the',
                acceptedAnswers: ['the'],
                explain: 'Tên DÃY NÚI số nhiều ("the Himalayas", "the Alps", "the Rockies") BẮT BUỘC dùng mạo từ "the" (khác đỉnh núi đơn: Everest = ×).'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'ĐIỀN MẠO TỪ ĐÚNG (A / AN / THE / ×) CHO NƠI CHỐN ĐÚNG CHỨC NĂNG CHÍNH',
                q: 'After twisting his ankle during football practice, Tuan stayed in _______ hospital overnight for treatment.',
                ans: '×',
                acceptedAnswers: ['×', 'x', '-', '0', 'none', 'no article'],
                explain: 'Ở đây Tuấn nằm viện để điều trị như một BỆNH NHÂN (đúng chức năng chính của bệnh viện) nên theo quy tắc chuẩn không dùng "the" (nhập ×).'
            }
        ]
    };

    window.registerGrammarChapter({
        pedagogyBySlug: {
            'adjectives-ing-ed': ADJECTIVES_PEDAGOGY,
            'adverbs-and-positions': ADVERBS_PEDAGOGY,
            'articles-and-quantifiers': ARTICLES_PEDAGOGY
        },
        fillBlankBank: STAGE3_FILL_BLANK
    });
})();
