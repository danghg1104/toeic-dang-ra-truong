/**
 * HỆ THỐNG LÝ THUYẾT NGỮ PHÁP NỀN TẢNG CHO HỌC SINH - SINH VIÊN VIỆT NAM
 * Biên soạn mới theo mạch sư phạm 9 chương (Giải thích bản chất -> Phân loại ->
 * Lưu ý ngoại lệ sinh viên Việt hay sai -> Ví dụ song ngữ Anh-Việt).
 * Đồng bộ đầy đủ 39/39 chuyên đề giữa grammarDatabase, grammarTheoryDatabase và grammarQuizBank.
 */
(function () {
    'use strict';

    const PEDAGOGY_BY_SLUG = {
        'present-tenses': {
            subtitle: 'Thói quen/chân lý vs Hành động đang diễn ra & Ngoại lệ động từ trạng thái',
            coreConcept: 'Hiện tại đơn diễn tả điều lặp lại ổn định, sự thật hiển nhiên, lịch trình cố định; Hiện tại tiếp diễn diễn tả việc đang xảy ra quanh thời điểm nói hoặc thay đổi tạm thời.',
            classifications: [
                {
                    title: 'Hiện tại đơn dùng cho lịch trình công cộng',
                    detail: 'Dù nói về tương lai, giờ tàu chạy/máy bay/lịch học/lịch chiếu phim luôn chia Hiện tại đơn.',
                    examples: [
                        { en: 'The train to Hue leaves at 6:30 tomorrow morning.', vi: 'Chuyến tàu đi Huế khởi hành lúc 6h30 sáng mai.' },
                        { en: 'Water boils at 100 degrees Celsius.', vi: 'Nước sôi ở 100 độ C.' }
                    ]
                },
                {
                    title: 'Hiện tại tiếp diễn với "always" để phàn nàn',
                    detail: 'Khi kết hợp "always / continually / constantly + V-ing", người nói tỏ ý khó chịu vì thói quen lặp lại quá mức.',
                    examples: [
                        { en: 'My roommate is always leaving dirty dishes in the sink.', vi: 'Bạn cùng phòng lúc nào cũng để bát bẩn trong bồn (gây bực mình).' }
                    ]
                }
            ],
            vnNotes: [
                'Động từ chỉ trạng thái/cảm giác/sở hữu (know, understand, believe, belong, want, seem, contain) thông thường KHÔNG chia -ing.',
                'Một số động từ đổi nghĩa khi chia -ing: "I think she is right" (quan điểm -> đơn) khác "I am thinking about my thesis" (đang cân nhắc -> tiếp diễn); "She looks happy" (trông có vẻ) khác "She is looking at the board" (đang nhìn).',
                'Sinh viên Việt hay quên thêm -s/-es với chủ ngữ ngôi thứ 3 số ít ("She work" -> SAI, đúng là "She works").'
            ]
        },
        'past-tenses': {
            subtitle: 'Quá khứ đơn chấm dứt hẳn vs Quá khứ tiếp diễn làm nền',
            coreConcept: 'Quá khứ đơn kể hành động đã xảy ra và kết thúc hẳn tại thời điểm xác định trong quá khứ; Quá khứ tiếp diễn tả hành động đang kéo dài làm nền tại một mốc quá khứ hoặc bị việc khác cắt ngang.',
            classifications: [
                {
                    title: 'Cấu trúc cắt ngang (When / While)',
                    detail: 'Hành động đang diễn ra dài hơn dùng Quá khứ tiếp diễn (was/were + V-ing); hành động bất ngờ xen vào dùng Quá khứ đơn (V2/ed).',
                    examples: [
                        { en: 'We were reviewing the slides when the power went out.', vi: 'Chúng tôi đang xem lại slide thì mất điện.' },
                        { en: 'While I was cooking dinner, Lan was washing the vegetables.', vi: 'Trong lúc tôi nấu cơm thì Lan đang rửa rau (2 việc song song).' }
                    ]
                },
                {
                    title: '"used to + V" khác với "be/get used to + V-ing"',
                    detail: '"used to + V_inf" là thói quen từng làm trong quá khứ nay đã bỏ; "be/get used to + N/V-ing" là đã quen với việc gì ở hiện tại.',
                    examples: [
                        { en: 'I used to walk to school, but now I take the bus.', vi: 'Trước kia tôi hay đi bộ tới trường, giờ thì đi xe buýt.' },
                        { en: 'She is used to waking up at 5 a.m.', vi: 'Cô ấy đã quen với việc dậy lúc 5 giờ sáng.' }
                    ]
                }
            ],
            vnNotes: [
                'Trong câu phủ định và nghi vấn Quá khứ đơn đã mượn "did/didn\'t" thì động từ CHÍNH phải đưa về nguyên mẫu ("Did you went?" -> SAI, phải là "Did you go?").',
                'Khi câu có "yesterday, last week, two days ago, in 2020", luôn chia Quá khứ đơn, KHÔNG chia Hiện tại hoàn thành.'
            ]
        },
        'future-tenses': {
            subtitle: 'Phân biệt Will, Be going to, Hiện tại tiếp diễn & Tương lai gần',
            coreConcept: 'Tiếng Anh phân biệt rất rõ ý định bộc phát ngay lúc nói (will), dự định đã chuẩn bị từ trước/có dấu hiệu rõ (be going to), và lịch hẹn chắc chắn có thời gian địa điểm (am/is/are + V-ing).',
            classifications: [
                {
                    title: 'Will vs Be going to',
                    detail: '"Will" dùng cho quyết định tức thời, lời hứa, dự đoán cảm tính (I think); "Be going to" dùng cho kế hoạch đã bàn hoặc có chứng cứ trước mắt.',
                    examples: [
                        { en: 'The phone is ringing. — I will answer it.', vi: 'Điện thoại reo kìa. — Để tôi nghe cho (quyết định tức thời).' },
                        { en: 'Look at those dark clouds! It is going to rain.', vi: 'Nhìn đám mây đen kìa! Trời sắp mưa rồi (có dấu hiệu rõ).' }
                    ]
                },
                {
                    title: 'Be about to + V_inf / Be to + V_inf',
                    detail: '"Be about to V" diễn tả việc sắp sửa xảy ra ngay lập tức; "Be to V" hay gặp trong bản tin chỉ kế hoạch chính thức.',
                    examples: [
                        { en: 'Hurry up! The bus is about to leave.', vi: 'Nhanh lên! Xe buýt sắp chạy ngay rồi.' }
                    ]
                }
            ],
            vnNotes: [
                'Sau các liên từ chỉ thời gian (when, until, as soon as, before, after) hoặc điều kiện (if, unless), KHÔNG dùng "will" mà phải lùi về Hiện tại đơn ("When I will arrive" -> SAI, đúng là "When I arrive").',
                'Tương lai tiếp diễn (will be + V-ing) diễn tả việc sẽ ĐANG diễn ra tại một giờ cụ thể ở tương lai ("At 8 p.m. tonight, I will be studying").'
            ]
        },
        'perfect-tenses': {
            subtitle: 'Cầu nối Quá khứ - Hiện tại & Mốc tiền quá khứ',
            coreConcept: 'Thì Hoàn thành nhấn mạnh kết quả còn liên hệ tới hiện tại hoặc tính hoàn tất trước một mốc thời gian khác (Present Perfect trước Hiện tại; Past Perfect trước Quá khứ; Future Perfect trước Tương lai).',
            classifications: [
                {
                    title: 'Present Perfect vs Present Perfect Continuous',
                    detail: 'Hiện tại hoàn thành nhấn mạnh KẾT QUẢ / SỐ LẦN (read 3 books); Hiện tại hoàn thành tiếp diễn nhấn mạnh QUÁ TRÌNH KÉO DÀI LIÊN TỤC (have been reading for 2 hours).',
                    examples: [
                        { en: 'She has written five emails this morning.', vi: 'Sáng nay cô ấy đã viết xong 5 email (nhấn mạnh số lượng).' },
                        { en: 'She has been writing emails since 8 a.m.', vi: 'Cô ấy ngồi viết email liên tục từ 8 giờ sáng tới giờ.' }
                    ]
                },
                {
                    title: 'Cấu trúc "It is the first time..." & "Since"',
                    detail: '"This/It is the first (second) time + S + have/has + V3/ed"; mệnh đề sau "Since" chia Quá khứ đơn, mệnh đề chính chia Hiện tại hoàn thành.',
                    examples: [
                        { en: 'It is the first time I have tried pho in Hanoi.', vi: 'Đây là lần đầu tiên tôi ăn thử phở ở Hà Nội.' },
                        { en: 'He has worked here since he graduated from university.', vi: 'Anh ấy làm ở đây từ khi tốt nghiệp đại học.' }
                    ]
                }
            ],
            vnNotes: [
                'Phân biệt "gone to" (đã đi và hiện vẫn ở đó chưa về) với "been to" (đã từng tới rồi quay về): "She has been to Da Lat twice".',
                '"For + khoảng thời gian" (for three years) khác "Since + mốc thời gian" (since 2021). Không dùng "since 3 years".'
            ]
        },
        'sequence-of-tenses': {
            subtitle: 'Quy tắc phối hợp thì giữa Mệnh đề chính và Mệnh đề trạng ngữ thời gian',
            coreConcept: 'Các hành động trong cùng một câu phải logic theo trục thời gian: Quá khứ đi với Quá khứ, Hiện tại/Tương lai đi với Hiện tại, đặc biệt không dùng "will" trong mệnh đề trạng ngữ thời gian.',
            classifications: [
                {
                    title: 'By the time (Trước lúc...)',
                    detail: '"By the time + S + V(hiện tại), S + will have + V3/ed"; "By the time + S + V(quá khứ đơn), S + had + V3/ed".',
                    examples: [
                        { en: 'By the time Nam arrived at the station, the train had already left.', vi: 'Lúc Nam tới ga thì tàu đã chạy mất rồi.' },
                        { en: 'By the time you graduate, you will have learned practical skills.', vi: 'Trước lúc bạn tốt nghiệp, bạn sẽ tích lũy xong nhiều kỹ năng thực tế.' }
                    ]
                },
                {
                    title: 'No sooner ... than / Hardly ... when',
                    detail: 'Diễn tả "vừa mới ... thì ...": vế đầu đảo ngữ Quá khứ hoàn thành (Had + S + V3), vế sau chia Quá khứ đơn.',
                    examples: [
                        { en: 'Hardly had we sat down when the teacher walked in.', vi: 'Chúng tôi vừa mới ngồi xuống thì giáo viên bước vào.' }
                    ]
                }
            ],
            vnNotes: [
                'Không bao giờ chia "after / before / when / as soon as / until + will V": "Call me as soon as you get home" (KHÔNG dùng "will get").',
                'Với chân lý hoặc sự thật luôn đúng trong câu tường thuật quá khứ, có thể giữ thì Hiện tại đơn ("The teacher said the Earth revolves around the Sun").'
            ]
        },
        'spelling-pronunciation-endings': {
            subtitle: 'Quy tắc thêm -s/-es, -ed/-ing & Phát âm chuẩn -ed, -s/-es (Chương 2 MLH)',
            coreConcept: 'Hiểu đúng quy tắc chính tả khi chia động từ/danh từ giúp không mất điểm oan ở bài viết, còn quy tắc phát âm đuôi -s/-es và -ed là câu hỏi chắc chắn xuất hiện trong các kỳ thi THPT, VSTEP, giao tiếp.',
            classifications: [
                {
                    title: '1. Thêm -s/-es & Phát âm đuôi -s/-es',
                    detail: 'Thêm -es sau s, x, z, ch, sh, o (boxes, watches, goes). Phụ âm + y -> đổi y thành i + es (studies), nguyên âm + y -> giữ y + s (plays).\n• Đọc /ɪz/: tận cùng là âm gió /s, z, ʃ, tʃ, dʒ, ʒ/ (ch, sh, x, s, ce, ge).\n• Đọc /s/: tận cùng là âm vô thanh /p, t, k, f, θ/ ("Thời phong kiến phương Tây" — th, f/ph/gh, p, k, t).\n• Đọc /z/: các âm hữu thanh và nguyên âm còn lại.',
                    examples: [
                        { en: 'watches (/ɪz/) · stops, books (/s/) · plays, runs (/z/)', vi: 'Phân biệt nhanh 3 âm đuôi -s/-es theo chữ cái phát âm cuối cùng.' }
                    ]
                },
                {
                    title: '2. Thêm -ed/-ing & Phát âm đuôi -ed',
                    detail: 'Tận cùng bằng e câm -> bỏ e thêm -ing (make -> making), giữ ee (agreeing), đổi ie -> y + ing (die -> dying, lie -> lying). Động từ 1 âm tiết hoặc 2 âm tiết nhấn âm cuối kết thúc bằng 1 nguyên âm + 1 phụ âm -> gấp đôi phụ âm (stop -> stopped, prefer -> preferred), TRỪ w, x, y (fix -> fixed, play -> played).\n• Đọc /ɪd/: tận cùng là âm /t, d/ (wanted, needed).\n• Đọc /t/: tận cùng âm vô thanh /p, k, f, s, ʃ, tʃ/ (stopped, looked, washed, watched).\n• Đọc /d/: các âm hữu thanh còn lại (lived, played).',
                    examples: [
                        { en: 'visit -> visited (không gấp đôi vì nhấn âm 1); prefer -> preferred (nhấn âm 2).', vi: 'Quy tắc trọng âm quyết định việc gấp đôi phụ âm cuối.' }
                    ]
                }
            ],
            vnNotes: [
                'Cẩn thận đọc theo PHIÊN ÂM chứ không nhìn mặt chữ cái cuối: "laugh" kết thúc bằng gh đọc là /f/ -> laughed đọc /t/; "face" kết thúc bằng chữ e nhưng phát âm cuối /s/ -> faced đọc /t/.',
                'Các tính từ đuôi -ed đặc biệt đọc thành /ɪd/ không theo quy tắc thường: naked, wicked, beloved, learned (uyên bác), aged (cao tuổi).'
            ]
        },
        'nouns-and-noun-phrases': {
            subtitle: 'Danh từ đếm được / không đếm được, Danh từ tập hợp & Danh từ đổi nghĩa (Chương 1 MLH)',
            coreConcept: 'Trong tiếng Việt danh từ không phân biệt đếm được hay số nhiều, còn tiếng Anh bắt buộc phân biệt rõ danh từ đếm được số ít (cần a/an/the/my) và danh từ không đếm được (luôn chia số ít, không thêm s).',
            classifications: [
                {
                    title: '1. Danh từ không đếm được kinh điển (hay bị thêm -s)',
                    detail: 'information, advice, news, furniture, luggage, baggage, equipment, homework, knowledge, research, traffic. Muốn đếm phải dùng danh từ đo lường (a piece of advice, two items of news).',
                    examples: [
                        { en: 'Can you give me a piece of advice on studying English?', vi: 'Bạn cho tôi một lời khuyên về việc học tiếng Anh được không? (KHÔNG nói "an advice").' },
                        { en: 'This furniture is made of bamboo.', vi: 'Đồ nội thất này làm bằng tre (luôn dùng động từ số ít "is").' }
                    ]
                },
                {
                    title: '2. Danh từ đổi nghĩa khi thêm -s & Đồ uống đếm theo ly',
                    detail: 'glass (kính) vs glasses (mắt kính/nhiều cái ly); paper (giấy) vs papers (báo chí/giấy tờ); work (công việc) vs works (tác phẩm); two coffees (= 2 ly cà phê).',
                    examples: [
                        { en: 'Waiter, two iced coffees, please.', vi: 'Cho hai ly cà phê đá nhé (hiểu là hai ly).' }
                    ]
                }
            ],
            vnNotes: [
                '"News" (tin tức), "mathematics" (toán học), "physics" (vật lý) tuy có -s ở cuối nhưng là DANH TỪ SỐ ÍT ("The news is good").',
                'Ngược lại "police", "cattle", "people" tuy không có -s nhưng luôn dùng với động từ SỐ NHIỀU ("The police are investigating").',
                'Họ gia đình có "the + Họ + s" ("The Smiths") mang nghĩa cả gia đình Smith.'
            ]
        },
        'pronouns-reflexive-possessive': {
            subtitle: 'Đại từ nhân xưng, Tân ngữ, Sở hữu, Phản thân & Đại từ bất định',
            coreConcept: 'Đại từ dùng thay thế cho danh từ đã biết để tránh lặp từ, nhưng phải chọn đúng vai trò: làm chủ ngữ (I/he/she), đứng sau động từ/giới từ (me/him/her), thay cụm danh từ sở hữu (mine/hers), hay tự tác động lên chính mình (myself).',
            classifications: [
                {
                    title: 'Tính từ sở hữu vs Đại từ sở hữu',
                    detail: 'Tính từ sở hữu (my, your, his, her, our, their) LUÔN đứng trước danh từ; Đại từ sở hữu (mine, yours, his, hers, ours, theirs) đứng MỘT MÌNH.',
                    examples: [
                        { en: 'My phone is on the desk; yours is in your bag.', vi: 'Điện thoại của tôi trên bàn; cái của bạn trong cặp (yours = your phone).' }
                    ]
                },
                {
                    title: 'Đại từ phản thân (-self / -selves) & "by + oneself"',
                    detail: 'Dùng khi chủ ngữ và tân ngữ là cùng một người (He hurt himself), hoặc "by oneself" = tự làm một mình không cần ai giúp.',
                    examples: [
                        { en: 'She fixed the broken chair by herself.', vi: 'Cô ấy tự mình sửa chiếc ghế gãy.' }
                    ]
                }
            ],
            vnNotes: [
                'Sau giới từ (between, for, with, except) PHẢI dùng đại từ tân ngữ: "Between you and me" (KHÔNG nói "Between you and I").',
                'Không dùng nhầm "its" (của nó) với "it\'s" (= it is / it has).',
                'Đại từ bất định (everyone, somebody, nothing, each) luôn chia động từ SỐ ÍT.'
            ]
        },
        'adjectives-ing-ed': {
            subtitle: 'Vị trí tính từ, Trật tự OSASCOMP & Phân biệt tính từ -ing / -ed',
            coreConcept: 'Tính từ bổ nghĩa cho danh từ hoặc đứng sau linking verb. Với cặp tính từ gốc động từ (-ing / -ed), hãy nhớ: "-ed" là CẢM XÚC của người tiếp nhận, còn "-ing" là TÍNH CHẤT gây ra cảm xúc đó.',
            classifications: [
                {
                    title: '1. Cặp tính từ -ing / -ed',
                    detail: 'interested/interesting, bored/boring, tired/tiring, excited/exciting, disappointed/disappointing. Lưu ý: người vẫn dùng -ing nếu nói bản chất tính cách của người đó ("He is a boring speaker" = ông ấy diễn thuyết chán).',
                    examples: [
                        { en: 'I felt tired after the tiring journey.', vi: 'Tôi thấy mệt (cảm xúc) sau chuyến đi mệt mỏi (tính chất chuyến đi).' }
                    ]
                },
                {
                    title: '2. Trật tự nhiều tính từ trước danh từ (OSASCOMP)',
                    detail: 'Opinion (Ý kiến) → Size (Kích cỡ) → Age (Tuổi) → Shape (Hình) → Color (Màu) → Origin (Xuất xứ) → Material (Chất liệu) → Purpose (Mục đích).',
                    examples: [
                        { en: 'a lovely small old brown Vietnamese wooden table', vi: 'một chiếc bàn gỗ nâu nhỏ cũ xinh xắn của Việt Nam.' }
                    ]
                }
            ],
            vnNotes: [
                'Trong tiếng Việt nói "cô ấy rất thú vị", học sinh hay dịch sai thành "I am very interesting in music" -> Đúng phải là "I am very interested in music".',
                'Tính từ đứng SAU các đại từ bất định (something, anyone, nothing): "something interesting" (KHÔNG nói "interesting something").',
                'Các tính từ đuôi -ly nhưng KHÔNG phải trạng từ: friendly, lovely, lively, lonely, costly, likely.'
            ]
        },
        'adverbs-and-positions': {
            subtitle: 'Chức năng trạng từ, Vị trí chuẩn & Những cặp trạng từ dễ nhầm (hard/hardly)',
            coreConcept: 'Trạng từ bổ nghĩa cho động từ thường, tính từ, trạng từ khác hoặc cả câu. Khác tiếng Việt, tiếng Anh có vị trí rất chặt cho trạng từ tần suất (trước V thường, sau be/trợ động từ) và không chen trạng từ vào giữa V và tân ngữ.',
            classifications: [
                {
                    title: '1. Vị trí vàng của Trạng từ',
                    detail: '• S + be/modal + adv + V/Adj ("She is always punctual").\n• S + adv + V thường ("They rarely eat out").\n• Đừng chen trạng từ cách thức vào giữa V và Tân ngữ ("He speaks fluently English" -> SAI; đúng là "He speaks English fluently").',
                    examples: [
                        { en: 'He answered every question calmly and clearly.', vi: 'Anh ấy trả lời từng câu hỏi một cách bình tĩnh và rõ ràng.' }
                    ]
                },
                {
                    title: '2. Cặp từ dễ nhầm: có -ly đổi hẳn nghĩa',
                    detail: 'hard (chăm chỉ/cứng) ≠ hardly (hầu như không); late (trễ) ≠ lately (gần đây); near (gần) ≠ nearly (suýt/gần như); high (cao) ≠ highly (rất/đánh giá cao).',
                    examples: [
                        { en: 'She works hard, so she is hardly ever late.', vi: 'Cô ấy làm việc chăm chỉ, nên hầu như chẳng bao giờ đi muộn.' }
                    ]
                }
            ],
            vnNotes: [
                'Sau "too / enough": Tính từ/Trạng từ + "enough" ("old enough", KHÔNG nói "enough old"), nhưng "enough" + Danh từ ("enough time").',
                'Các trạng từ mang nghĩa phủ định (hardly, seldom, rarely, never) đứng đầu câu phải đảo trợ động từ.'
            ]
        },
        'articles-and-quantifiers': {
            subtitle: 'Cách dùng A / An / The / Ø & Phân biệt few/a few, little/a little (Chương 1 & 8 MLH)',
            coreConcept: 'Mạo từ và lượng từ phản ánh việc người nghe đã biết vật đó là cái nào chưa và danh từ đó đếm được hay không — điều mà tiếng Việt thường lược bỏ hoàn toàn.',
            classifications: [
                {
                    title: '1. A/An (theo âm đọc), The & Zero Article (Ø)',
                    detail: '• Dùng "an" theo ÂM NGUYÊN ÂM đầu chứ không nhìn chữ cái: "an hour" (âm /aʊ/), "a university" (âm /j/).\n• Dùng "the" khi vật duy nhất (the sun), đã nhắc trước đó, so sánh nhất, nhạc cụ (play the guitar), tên nước có chữ Republic/States/Kingdom.\n• KHÔNG dùng "the" trước bữa ăn chung, môn thể thao (play football), ngôn ngữ, đường phố.',
                    examples: [
                        { en: 'She is an honest student studying at a university in Hanoi.', vi: 'Cô ấy là một sinh viên trung thực đang học ở một trường đại học tại Hà Nội.' }
                    ]
                },
                {
                    title: '2. A few / Few vs A little / Little & A number of / The number of',
                    detail: '• a few / few + N đếm được số nhiều; a little / little + N không đếm được.\n• Có "a" = đủ dùng (tích cực); KHÔNG có "a" = rất ít, gần như không đủ (tiêu cực).',
                    examples: [
                        { en: 'We still have a little milk, so we can make pancakes.', vi: 'Chúng ta vẫn còn một ít sữa nên làm bánh được (tích cực).' },
                        { en: 'Hurry up! We have very little time left.', vi: 'Nhanh lên! Ta chẳng còn mấy thời gian đâu (tiêu cực).' }
                    ]
                }
            ],
            vnNotes: [
                'Phân biệt "go to school" (đi học với đúng chức năng trường học) với "go to the school" (đến ngôi trường đó để thăm/gặp ai). Tương tự với hospital, church, prison.',
                '"Most + N" (đa số nói chung: Most students like holidays) khác "Most of + the/my/these + N" (đa số trong nhóm xác định).'
            ]
        },
        'word-formations-and-forms': {
            subtitle: 'Cấu tạo từ (Tiền tố/Hậu tố) & Mẹo xác định 4 từ loại Noun/Verb/Adj/Adv (Chương 9 MLH)',
            coreConcept: 'Nhận biết hậu tố giúp suy ra nghĩa từ mới và chọn đúng dạng từ (Word Form) dựa vào vị trí đứng trước/sau chỗ trống — kỹ năng kiếm điểm chắc chắn ở cả đề phổ thông, VSTEP và TOEIC Part 5.',
            classifications: [
                {
                    title: '1. Hậu tố nhận diện nhanh 4 từ loại',
                    detail: '• Danh từ: -tion/-sion (information), -ment (development), -ness (happiness), -ity (ability), -ence/-ance (difference), chỉ người -er/-or/-ist/-ant/-ee.\n• Tính từ: -ful, -less, -ous, -ive, -able/-ible, -al, -ic.\n• Động từ: -ize/-ise, -ify, -ate, -en (enlarge, widen).\n• Trạng từ: Adj + -ly (trừ các adj như friendly, daily).',
                    examples: [
                        { en: 'employ (v) -> employer (chủ), employee (nhân viên), employment (việc làm)', vi: 'Đuôi -er/-or chỉ người thực hiện; đuôi -ee chỉ người tiếp nhận hành động.' }
                    ]
                },
                {
                    title: '2. Quy tắc "nhìn trước nhìn sau" chọn Word Form',
                    detail: '• Sau a/an/the/my/this/many + [Adj] + Noun.\n• Sau be/seem/look/become/remain + Adj.\n• Giữa "to be + V3/ed" hoặc bổ nghĩa cho Adj/V thường -> Adv.',
                    examples: [
                        { en: 'We need a ______ (create) solution -> creative (Adj bổ nghĩa cho Noun).', vi: 'Sau mạo từ "a" và trước danh từ "solution" cần điền Tính từ.' }
                    ]
                }
            ],
            vnNotes: [
                'Cẩn thận chỗ trống đã có sẵn Danh từ ngay phía sau: "a _____ decision" -> điền TÍNH từ (important) hoặc DANH từ ghép, không phải danh từ lặp.',
                'Phân biệt tính từ phủ định dùng tiền tố un-, in-, im- (trước m/p), il- (trước l), ir- (trước r): impossible, illegal, irregular.'
            ]
        },
        'passive-voice': {
            subtitle: 'Cách chuyển Chủ động sang Bị động, Động từ 2 tân ngữ & Bị động đặc biệt (Chương 7 MLH)',
            coreConcept: 'Câu bị động (S + be + V3/ed) dùng khi muốn nhấn mạnh đối tượng chịu tác động hoặc khi không biết/không cần nêu người thực hiện. Nhớ giữ nguyên THÌ của câu chủ động vào động từ "be".',
            classifications: [
                {
                    title: '1. Công thức "be + V3/ed" theo các thì & Động từ 2 tân ngữ',
                    detail: '• Hiện tại tiếp diễn: is/are + being + V3/ed.\n• Hoàn thành: have/has/had + been + V3/ed.\n• Động từ khuyết thiếu: modal + be + V3/ed.\n• Với "give/send/tell + sb + sth": có thể lấy người hoặc vật lên làm chủ ngữ bị động.',
                    examples: [
                        { en: 'The bridge is being repaired this week.', vi: 'Cây cầu hiện đang được sửa chữa tuần này.' },
                        { en: 'I was given a scholarship by the university.', vi: 'Tôi được nhà trường trao một suất học bổng.' }
                    ]
                },
                {
                    title: '2. Bị động tường thuật (People say that...)',
                    detail: 'Cách 1: It is said/believed/reported that + S + V...\nCách 2: S + is/are said/believed + to V (cùng thì) hoặc to have V3/ed (xảy ra trước).',
                    examples: [
                        { en: 'He is believed to have invented the first prototype.', vi: 'Người ta tin rằng ông ấy đã phát minh ra nguyên mẫu đầu tiên.' }
                    ]
                }
            ],
            vnNotes: [
                'Nội động từ (happen, occur, arrive, rise, exist, appear) KHÔNG CÓ dạng bị động ("It was happened" -> SAI, phải là "It happened").',
                '"make / see / hear + O + V_bare" khi đổi sang bị động PHẢI thêm "to" ("He was made to clean the room").',
                'Thứ tự vị trí trạng từ nơi chốn & thời gian: Nơi chốn + by O + Thời gian ("The letter was found on the desk by Lan yesterday").'
            ]
        },
        'subject-verb-agreement': {
            subtitle: 'Bẫy chủ ngữ dài, Cụm nối đặc biệt & Chủ ngữ số ít hay bị chia nhầm',
            coreConcept: 'Động từ luôn chia theo DANH TỪ LÕI của chủ ngữ (trước giới từ of/with/in...), không chia theo danh từ đứng sát ngay trước động từ.',
            classifications: [
                {
                    title: '1. Cụm giới từ đi kèm (as well as, along with, together with)',
                    detail: '"S1 + as well as / along with / together with + S2" → động từ chia theo S1 đứng đầu.',
                    examples: [
                        { en: 'The teacher, along with her students, is visiting the museum.', vi: 'Cô giáo cùng với các học sinh đang đi thăm bảo tàng (chia theo The teacher).' }
                    ]
                },
                {
                    title: '2. Cặp liên từ tương quan & The number of / A number of',
                    detail: '• "Either A or B / Neither A nor B / Not only A but also B" → chia theo chủ ngữ gần động từ nhất (B).\n• "The number of + N(s)" → V số ít; "A number of + N(s)" → V số nhiều.',
                    examples: [
                        { en: 'Neither Lan nor her friends are going to the party.', vi: 'Cả Lan và bạn cô ấy đều không đi tiệc (chia theo friends).' }
                    ]
                }
            ],
            vnNotes: [
                'Mệnh đề danh ngữ (What she said) hoặc V-ing (Learning English every day) làm chủ ngữ luôn chia SỐ ÍT.',
                'Đơn vị đo lường (Five years, Two million dong, Ten kilometers) xem như một tổng thể → chia SỐ ÍT ("Ten kilometers is a long walk").',
                'Phần trăm / phân số + of + N → chia theo N đứng sau "of" ("Half of the water is gone"; "Half of the apples are ripe").'
            ]
        },
        'to-infinitive-and-bare-v': {
            subtitle: 'Động từ theo sau bởi To-V, V nguyên mẫu không to & Cặp đổi nghĩa với V-ing',
            coreConcept: 'Trong câu có 2 động từ đi liền nhau, dạng của động từ thứ hai bị quyết định bởi động từ thứ nhất: chỉ mục đích/tương lai thường dùng To-V, còn sau cảm giác/cầu khiến dùng Bare-V.',
            classifications: [
                {
                    title: '1. Nhóm To-V vs Bare-V (Không "to")',
                    detail: '• V + to V: decide, plan, hope, promise, refuse, manage, agree, afford, offer.\n• V + O + to V: advise, ask, tell, allow, encourage, remind, warn.\n• V + O + V(bare): let, make, help (có thể có to), had better, would rather, động từ tri giác thấy toàn bộ (see/hear/watch + O + V).',
                    examples: [
                        { en: 'Our teacher encouraged us to speak English freely.', vi: 'Cô giáo khuyến khích chúng tôi nói tiếng Anh thoải mái.' },
                        { en: 'You had better check the answers twice.', vi: 'Bạn nên kiểm tra đáp án hai lần (sau had better không có to).' }
                    ]
                },
                {
                    title: '2. Nhóm nhớ kỹ ĐỔI NGHĨA (To-V vs V-ing)',
                    detail: '• remember / forget + to V (việc cần làm chưa làm) ≠ + V-ing (việc đã làm rồi trong quá khứ).\n• stop + to V (dừng lại để làm việc khác) ≠ + V-ing (ngừng hẳn việc đang làm).\n• try + to V (cố gắng) ≠ + V-ing (thử xem sao).',
                    examples: [
                        { en: 'I forgot to lock the door this morning.', vi: 'Sáng nay tôi quên mất phải khóa cửa (chưa khóa).' },
                        { en: 'I will never forget visiting Ha Long Bay.', vi: 'Tôi sẽ không bao giờ quên lần đi thăm Vịnh Hạ Long (đã đi rồi).' }
                    ]
                }
            ],
            vnNotes: [
                '"allow / advise + V-ing" (khi không có tân ngữ: They don\'t allow smoking here) nhưng "allow / advise + O + to V" (They don\'t allow us to smoke).',
                'Phủ định của To-V là "not to V" ("He told me not to stay up late", KHÔNG viết "to not stay").'
            ]
        },
        'gerunds-v-ing': {
            subtitle: 'Danh động từ sau Giới từ, Sau nhóm động từ đặc trưng & Cấu trúc bất biến',
            coreConcept: 'Danh động từ (V-ing) đóng vai trò như một Danh từ chỉ hành động/trải nghiệm: đứng làm chủ ngữ, tân ngữ sau một nhóm động từ cố định, và BẮT BUỘC dùng sau mọi giới từ.',
            classifications: [
                {
                    title: '1. Sau Giới từ & "to" là giới từ (hay bị bẫy)',
                    detail: 'Sau bất kỳ giới từ nào (in, on, at, about, of, for, by, without...) động từ luôn ở dạng V-ing. Đặc biệt các cụm kết thúc bằng giới từ "to": look forward to, be used to, object to, be opposed to + V-ing.',
                    examples: [
                        { en: 'We look forward to seeing you at the workshop.', vi: 'Chúng tôi rất mong được gặp bạn tại buổi hội thảo.' }
                    ]
                },
                {
                    title: '2. Động từ & Cụm cố định đi với V-ing',
                    detail: 'enjoy, finish, avoid, mind, suggest, admit, deny, practice, keep, postpone, give up, can\'t help, be worth, be busy, spend time + V-ing.',
                    examples: [
                        { en: 'Would you mind opening the window?', vi: 'Bạn có phiền mở giúp cửa sổ không?' },
                        { en: 'This book is well worth reading.', vi: 'Cuốn sách này rất đáng để đọc.' }
                    ]
                }
            ],
            vnNotes: [
                'Sinh viên Việt rất hay viết "suggest me to do" -> SAI. "suggest" CHỈ dùng "suggest + V-ing" hoặc "suggest that + S + (should) + V_bare".',
                '"spend + thời gian/tiền bạc + V-ing" (KHÔNG dùng to V: "I spend two hours practicing listening").'
            ]
        },
        'modal-verbs': {
            subtitle: 'Sắc thái Can/Could, Must/Have to, Should & Suy đoán quá khứ (Modal + have V3)',
            coreConcept: 'Động từ khuyết thiếu không thêm -s ở ngôi thứ 3, không đi kèm "to" trực tiếp phía sau, và khi ghép với "have + V3/ed" dùng để suy đoán hoặc tiếc nuối về việc đã qua.',
            classifications: [
                {
                    title: '1. Mustn\'t vs Don\'t have to & Needn\'t',
                    detail: '"mustn\'t" = CẤM KHÔNG ĐƯỢC LÀM; "don\'t have to / needn\'t" = KHÔNG CẦN THIẾT (làm cũng được, không làm cũng sao).',
                    examples: [
                        { en: 'You mustn\'t use phones in the exam room.', vi: 'Bạn bị cấm dùng điện thoại trong phòng thi.' },
                        { en: 'Tomorrow is Sunday, so you don\'t have to get up early.', vi: 'Mai là Chủ nhật nên bạn không cần dậy sớm.' }
                    ]
                },
                {
                    title: '2. Modal + have + V3/ed (Suy đoán & Trách móc quá khứ)',
                    detail: '• must have V3: chắc hẳn đã xảy ra (bằng chứng rõ).\n• can\'t/couldn\'t have V3: chắc chắn đã không thể xảy ra.\n• should have V3: đáng lẽ nên làm (nhưng đã không làm).\n• needn\'t have V3: đáng lẽ đã không cần làm (nhưng lỡ làm rồi).',
                    examples: [
                        { en: 'The streets are wet. It must have rained last night.', vi: 'Đường ướt hết rồi. Chắc hẳn tối qua trời đã mưa.' },
                        { en: 'You should have told me earlier.', vi: 'Đáng lẽ bạn nên nói với tôi sớm hơn.' }
                    ]
                }
            ],
            vnNotes: [
                'Trong quá khứ, "must" chuyển thành "had to" khi diễn tả nghĩa bắt buộc ("Yesterday I had to stay late", KHÔNG dùng "musted").',
                'Dùng "needn\'t + V_bare" khi làm trợ động từ ("You needn\'t worry"), hoặc "don\'t need + to V".'
            ]
        },
        'phrasal-verbs': {
            subtitle: 'Cụm động từ thiết yếu: Nghĩa ẩn dụ, Cụm tách được/không tách (Chương 1 MLH)',
            coreConcept: 'Cụm động từ (Verb + Particle) thường tạo ra nghĩa hoàn toàn mới so với từ gốc (ví dụ: put off = hoãn, look after = chăm sóc). Người học cần nắm 2 nhóm: tách được tân ngữ và không tách được.',
            classifications: [
                {
                    title: '1. Cụm tách được vs Không tách được',
                    detail: '• Nếu là cụm tách được (turn on, put off, give up, look up, take off): danh từ đặt giữa hoặc sau đều được ("turn the light on" / "turn on the light"), NHƯNG nếu tân ngữ là ĐẠI TỪ (it, them, him) BẮT BUỘC đặt ở giữa ("turn it on", KHÔNG nói "turn on it").\n• Cụm không tách (look after, look for, run into, depend on): luôn giữ nguyên thứ tự ("look after the baby").',
                    examples: [
                        { en: 'Please put on your coat / put it on before going outside.', vi: 'Vui lòng mặc áo khoác vào trước khi ra ngoài.' },
                        { en: 'Could you look up this word in the dictionary?', vi: 'Bạn tra giúp từ này trong từ điển nhé?' }
                    ]
                },
                {
                    title: '2. Bộ 12 Phrasal Verbs sinh viên & đi thi gặp nhiều nhất',
                    detail: 'give up (từ bỏ), put off (hoãn), carry out (tiến hành), look forward to (mong đợi), run out of (cạn kiệt), take over (tiếp quản), turn down (từ chối/vặn nhỏ), get over (vượt qua), break down (hỏng hóc), bring up (nuôi dạy/đề cập), call off (hủy), find out (phát hiện ra).',
                    examples: [
                        { en: 'The football match was called off due to heavy rain.', vi: 'Trận bóng đá bị hủy vì mưa to.' },
                        { en: 'Our motorbike broke down on the way home.', vi: 'Xe máy của chúng tôi bị hỏng giữa đường về.' }
                    ]
                }
            ],
            vnNotes: [
                'Một cụm động từ có thể có nhiều nghĩa theo ngữ cảnh (tr. 132 MLH): "The alarm went off" (chuông reo), "The lights went off" (tắt điện), "The milk went off" (sữa bị thiu).',
                'Lưu ý đại từ "it/them" không bao giờ đứng cuối cụm động từ tách được ("Wake me up", KHÔNG nói "Wake up me").'
            ]
        },
        'prepositions-time-place': {
            subtitle: 'Giới từ In / On / At, Khác biệt On time vs In time & Khi nào KHÔNG dùng giới từ (Chương 1 MLH)',
            coreConcept: 'Quy tắc tháp ngược Thời gian & Nơi chốn: AT (điểm hẹp/giờ chính xác) → ON (ngày cụ thể/bề mặt) → IN (khoảng rộng: tháng, mùa, năm, không gian bao bọc).',
            classifications: [
                {
                    title: '1. At / On / In & Khi KHÔNG dùng giới từ (×)',
                    detail: '• AT: giờ (at 7 a.m.), noon, night, midnight, weekend (UK), địa điểm cụ thể (at the bus stop, arrive at the airport).\n• ON: thứ/ngày (on Monday, on May 1st, on Tuesday morning), ngày lễ có Day (on New Year\'s Eve).\n• IN: tháng/năm/mùa/buổi (in October, in 2026, in the morning), thành phố/quốc gia (arrive in Hanoi).\n• KHÔNG điền giới từ (×) trước: this, that, next, last, every, yesterday, today, tomorrow.',
                    examples: [
                        { en: 'I will see you next Friday morning. (KHÔNG viết "on next Friday").', vi: 'Tôi sẽ gặp bạn sáng thứ Sáu tuần sau.' },
                        { en: 'She arrived in Da Nang at 5 o\'clock in the afternoon.', vi: 'Cô ấy tới Đà Nẵng lúc 5 giờ chiều.' }
                    ]
                },
                {
                    title: '2. On time vs In time & In the end vs At the end',
                    detail: '• "on time" = đúng giờ theo lịch hẹn (không trễ); "in time" = vừa kịp lúc (trước khi sự cố/giờ chót xảy ra).\n• "at the end of + N" = cuối cái gì (at the end of the movie); "in the end" = cuối cùng thì (tổng kết câu chuyện).',
                    examples: [
                        { en: 'The plane took off on time, and we got home just in time for dinner.', vi: 'Máy bay cất cánh đúng giờ, và chúng tôi về kịp bữa tối.' }
                    ]
                }
            ],
            vnNotes: [
                'Dù "the morning" dùng "in", nhưng hễ gắn thêm Thứ/Ngày đứng trước thì cả cụm đổi sang "ON": "on Sunday morning", "on a cold winter night".',
                '"by + mốc thời gian" = chậm nhất trước mốc đó (nộp bài); "until/till" = kéo dài liên tục tới mốc đó.'
            ]
        },
        'advanced-toeic-prepositions': {
            subtitle: 'Giới từ ghép nâng cao & Phân biệt Giới từ vs Liên từ (despite vs although)',
            coreConcept: 'Nhóm giới từ ghép (prior to, regarding, in spite of, owing to, regardless of) là chốt chặn nhận diện trong câu nâng cao: sau Giới từ chỉ có thể đi với Cụm danh từ hoặc V-ing.',
            classifications: [
                {
                    title: 'Cụm giới từ hay gặp (sau chúng là N / V-ing)',
                    detail: '• Nhượng bộ: despite / in spite of (= although + S + V).\n• Lý do: because of / due to / owing to (= because + S + V).\n• Chủ đề/Thời gian: regarding / concerning (= về việc); prior to (= before); throughout (= xuyên suốt); regardless of (= bất chấp).',
                    examples: [
                        { en: 'Despite the heavy rain, students attended the seminar on time.', vi: 'Mặc cho trời mưa to, sinh viên vẫn tham dự hội thảo đúng giờ.' }
                    ]
                }
            ],
            vnNotes: [
                'Lỗi kinh điển của sinh viên Việt: viết "despite of" (SAI — chỉ có "despite" hoặc "in spite of", không bao giờ ghép "despite of").',
                'Không nhầm "between" (giữa 2 đối tượng/các mốc rõ ràng) với "among" (trong nhóm 3 trở lên).'
            ]
        },
        'coordinating-correlative-conjunctions': {
            subtitle: 'Liên từ kết hợp FANBOYS & Cấu trúc cặp song hành (Both...and, Not only...but also)',
            coreConcept: 'Liên từ kết hợp nối 2 thành phần ĐỒNG ĐẲNG về từ loại và cấu trúc (Danh từ nối Danh từ, V-ing nối V-ing, Mệnh đề nối Mệnh đề).',
            classifications: [
                {
                    title: 'FANBOYS & Liên từ tương quan theo cặp',
                    detail: '• FANBOYS: For, And, Nor, But, Or, Yet, So.\n• Cặp cố định không đổi vế: both ... and (V số nhiều), either ... or, neither ... nor, not only ... but also, whether ... or.',
                    examples: [
                        { en: 'Learning grammar requires both patience and regular practice.', vi: 'Học ngữ pháp đòi hỏi cả sự kiên nhẫn lẫn việc luyện tập đều đặn.' }
                    ]
                }
            ],
            vnNotes: [
                '"Neither" đi với "nor", KHÔNG đi với "or"; "Either" đi với "or".',
                'Không nối hai mệnh đề độc lập chỉ bằng dấu phẩy (Comma Splice: "I like coffee, she likes tea" -> phải thêm ", and" hoặc dùng dấu chấm phẩy `;`).'
            ]
        },
        'subordinating-conjunctions': {
            subtitle: 'Liên từ phụ thuộc theo sau bởi S + V (Because, Although, Unless, Once, Whereas)',
            coreConcept: 'Liên từ phụ thuộc mở đầu một mệnh đề phụ (luôn có đủ Chủ ngữ + Động từ chia thì) gắn vào mệnh đề chính để diễn tả nguyên nhân, nhượng bộ, điều kiện hoặc tương phản.',
            classifications: [
                {
                    title: 'Liên từ (+ S + V) vs Giới từ (+ N/V-ing)',
                    detail: '• Lý do: because / since / as + S + V.\n• Nhượng bộ: although / though / even though + S + V.\n• Điều kiện: if / unless (= if...not) / provided that / as long as + S + V.',
                    examples: [
                        { en: 'Unless you review notes weekly, you will forget new words quickly.', vi: 'Nếu bạn không ôn lại ghi chú hằng tuần, bạn sẽ nhanh quên từ mới.' }
                    ]
                }
            ],
            vnNotes: [
                'Trong tiếng Việt nói "Mặc dù trời mưa NHƯNG tôi vẫn đi" → tiếng Anh TUYỆT ĐỐI KHÔNG dùng cặp "Although ... but ..." cùng lúc trong 1 câu.',
                'Tương tự, KHÔNG viết "Because ... so ..." chung một câu; chỉ giữ lại một liên từ.'
            ]
        },
        'relative-clauses': {
            subtitle: 'Đại từ & Trạng từ quan hệ (Who, Whom, Which, That, Whose, Where, When) (Chương 3 MLH)',
            coreConcept: 'Mệnh đề quan hệ đứng ngay sau Danh từ để giải thích/bổ nghĩa cho danh từ đó. Chọn từ nối dựa vào 2 câu hỏi: Danh từ đứng trước là Người hay Vật? Và sau chỗ trống thiếu Chủ ngữ, Tân ngữ hay Sở hữu?',
            classifications: [
                {
                    title: '1. Bảng chọn Who / Whom / Which / Whose / Where',
                    detail: '• Who + V (thay người làm S hoặc O); Whom + S + V (thay người làm O).\n• Which (thay vật làm S hoặc O).\n• Whose + Noun (sở hữu của người hoặc vật: "the house whose roof is red").\n• Where (= in/on/at which) + S + V (nơi hành động xảy ra bên trong đó).',
                    examples: [
                        { en: 'The library where we usually study closes at 9 p.m.', vi: 'Thư viện nơi chúng tôi hay học bài đóng cửa lúc 9 giờ tối.' },
                        { en: 'The student whose laptop broke down borrowed mine.', vi: 'Bạn sinh viên có chiếc laptop bị hỏng đã mượn máy của tôi.' }
                    ]
                },
                {
                    title: '2. Mệnh đề xác định vs Không xác định (có dấu phẩy)',
                    detail: 'Khi danh từ đứng trước đã xác định rõ (tên riêng, this/that/my), mệnh đề quan hệ nằm giữa 2 dấu phẩy và KHÔNG được dùng "that" cũng như KHÔNG được lược bỏ đại từ.',
                    examples: [
                        { en: 'Da Lat, which is famous for pine hills, attracts many students.', vi: 'Đà Lạt, nơi nổi tiếng với đồi thông, thu hút nhiều sinh viên (không dùng that sau dấu phẩy).' }
                    ]
                }
            ],
            vnNotes: [
                'Sai kinh điển: gặp địa danh là chọn ngay "where" mà quên kiểm tra sau chỗ trống. Nếu sau chỗ trống THIẾU chủ/tân ngữ ("The city which I visited" — thiếu tân ngữ của visited) thì phải dùng "which/that", KHÔNG dùng "where".',
                'Khi đưa giới từ lên trước: chỉ dùng "prep + whom / which" ("The person to whom I spoke"), KHÔNG viết "to who" hay "to that".'
            ]
        },
        'reduced-relative-clauses': {
            subtitle: 'Rút gọn mệnh đề quan hệ về V-ing, V3/ed hoặc To-V (Chương 3 MLH)',
            coreConcept: 'Khi bỏ đại từ quan hệ (who/which/that) làm chủ ngữ, ta rút gọn động từ về 3 dạng: V-ing (chủ động), V3/ed (bị động), hoặc To-V (sau số thứ tự the first/only/so sánh nhất).',
            classifications: [
                {
                    title: 'Quy tắc 3 dạng rút gọn nhanh',
                    detail: '• Chủ động → V-ing ("The girl sitting near the window is my classmate").\n• Bị động → V3/ed ("The essays written by our class are creative").\n• Sau the first / the last / the only / so sánh nhất → To-V ("Nam was the first person to solve the puzzle").',
                    examples: [
                        { en: 'Students living in dormitories save commuting time.', vi: 'Sinh viên sống trong ký túc xá tiết kiệm được thời gian đi lại.' }
                    ]
                }
            ],
            vnNotes: [
                'Chỉ rút gọn được khi đại từ quan hệ đóng vai trò CHỦ NGỮ của mệnh đề quan hệ.',
                'Phân biệt câu rút gọn mệnh đề quan hệ (trước danh từ/sau danh từ bổ nghĩa) với câu có hai động từ chính thiếu liên từ.'
            ]
        },
        'noun-clauses': {
            subtitle: 'Mệnh đề danh ngữ (That / What / Whether / Wh-words) làm Chủ ngữ & Tân ngữ',
            coreConcept: 'Mệnh đề danh ngữ là cả một mệnh đề (S + V) đóng vai trò như một Danh từ lớn (làm Chủ ngữ đầu câu, làm Tân ngữ sau think/know/wonder).',
            classifications: [
                {
                    title: 'Phân biệt "What" vs "That" & Trật tự câu hỏi gián tiếp',
                    detail: '• "That + S + V" = sự việc rằng (mệnh đề sau "that" đã ĐỦ chủ-vị-tân).\n• "What + (S) + V" = cái điều mà (bên trong đã chứa "the thing that", nên thiếu S hoặc O).\n• Luôn giữ trật tự S + V bình thường, KHÔNG đảo trợ động từ ("I don\'t know where she lives", KHÔNG viết "where does she live").',
                    examples: [
                        { en: 'What matters most is consistent daily practice.', vi: 'Điều quan trọng nhất là việc luyện tập đều đặn mỗi ngày.' }
                    ]
                }
            ],
            vnNotes: [
                'Dù "What + S + V" hay "That + S + V" dài cả dòng làm chủ ngữ, động từ chính của câu vẫn luôn chia SỐ ÍT.',
                'Khi câu đứng làm chủ ngữ đầu câu mang nghĩa "liệu rằng", dùng "Whether ... or not", không dùng "If".'
            ]
        },
        'adverbial-clauses': {
            subtitle: 'Mệnh đề trạng ngữ Chỉ mục đích, Kết quả, Nguyên nhân & Thời gian (Chương 3 MLH)',
            coreConcept: 'Mệnh đề trạng ngữ giải thích bối cảnh cho mệnh đề chính (tại sao, để làm gì, kết quả ra sao, khi nào), thường đi theo từng cặp cấu trúc tương phản giữa "Cụm từ" và "Mệnh đề".',
            classifications: [
                {
                    title: 'Mục đích (so that / in order to) & Kết quả (so...that / such...that)',
                    detail: '• Mục đích: "to / in order to / so as to + V_inf" ≠ "so that / in order that + S + can/could/will + V".\n• Kết quả: "so + Adj/Adv + that + S + V" ≠ "such + (a/an) + Adj + N + that + S + V".',
                    examples: [
                        { en: 'She turned down the music so that her brother could sleep.', vi: 'Cô ấy vặn nhỏ nhạc để em trai có thể ngủ.' },
                        { en: 'It was such a difficult exam that few students finished early.', vi: 'Đề thi khó tới mức ít sinh viên làm xong sớm.' }
                    ]
                }
            ],
            vnNotes: [
                'Phân biệt "so + Adj + that" với "such + Noun phrase + that" — đặc biệt với "many/much/few/little" thì dùng "so" ("so many books that...", KHÔNG dùng "such many").',
                'Trong câu "in order not to V" / "so as not to V", chữ "not" luôn đặt trước "to".'
            ]
        },
        'comparisons-equal-higher-superlative': {
            subtitle: 'So sánh Bằng, Hơn, Nhất, Bất quy tắc, Từ nhấn mạnh & Cộng từ đi với TO (Chương 1 MLH)',
            coreConcept: 'Phân biệt rõ so sánh ngang bằng (as...as / the same...as), so sánh hơn (-er / more / less + than), và so sánh nhất (-est / the most / least + in/of). Đặc biệt chú ý nhóm tính/trạng từ bất quy tắc (further/farther, elder/older, latter/latest) và giới từ nhấn mạnh hợp lệ.',
            classifications: [
                {
                    title: '1. So sánh Bằng, Không bằng & Cấu trúc "the same ... as"',
                    detail: '• Bằng: S + V + as + Adj/Adv + as + O/S (+ V) — đứng giữa as...as luôn là TÍNH/TRẠNG từ nguyên gốc.\n• Không bằng: not as/so + Adj/Adv + as.\n• Bằng qua danh từ: S + V + the same + (N) + as + N/Pron (My phone is the same price as yours — KHÔNG dùng "same like" hay "same with").\n• So sánh số lượng bằng: as many + N(đếm được số nhiều) + as  |  as much + N(không đếm được) + as.',
                    examples: [
                        { en: 'Her salary is the same as mine, though she joined later.', vi: 'Lương của cô ấy bằng của tôi dù cô ấy vào làm sau (dùng the same ... as).' },
                        { en: 'He did not perform as/so smoothly as the committee expected.', vi: 'Anh ấy không thể hiện trôi chảy bằng mức hội đồng kỳ vọng.' }
                    ]
                },
                {
                    title: '2. So sánh Hơn & So sánh Nhất (Từ ngắn, Từ dài & Từ 2 âm tiết đặc biệt)',
                    detail: '• Tính/Trạng từ ngắn: 1 âm tiết (-er / -est) + từ 2 âm tiết tận cùng -y (happy → happier), -er (clever → cleverer), -ow (narrow → narrower), -le (simple → simpler), -et (quiet → quieter). Gấp đôi phụ âm cuối dạng CVC (big → bigger, thin → thinnest).\n• Tính từ dài (2+ âm tiết còn lại, mọi phân từ -ing/-ed kể cả ngắn như tired/bored, mọi trạng từ thêm -ly như slowly/quickly) → dùng more/most hoặc less/least.\n• Nhấn mạnh hợp lệ: trước so sánh hơn dùng much / far / a lot / even / slightly / a bit / significantly (CẤM dùng very / too / so); trước so sánh nhất dùng by far / easily / much + the + -est.',
                    examples: [
                        { en: 'This grammar lesson is much clearer than the previous one.', vi: 'Bài ngữ pháp này rõ ràng hơn nhiều so với bài trước.' },
                        { en: 'Ms. Lin is by far the most meticulous auditor in the firm.', vi: 'Cô Lin vượt trội là kiểm toán viên tỉ mỉ nhất trong công ty.' }
                    ]
                },
                {
                    title: '3. So sánh Kém, Bất quy tắc & Giới từ Latin (-ior + TO)',
                    detail: '• So sánh kém hơn / kém nhất: less + Adj/Adv + than  |  the least + Adj/Adv.\n• Nhóm tính từ gốc Latin tận cùng -ior (superior, inferior, senior, junior, prior) kết nối bằng giới từ "TO", KHÔNG dùng "than" (superior to, senior to).\n• Ngoại lệ "older vs elder" & "farther vs further": "elder/eldest" chỉ dùng cho thứ bậc gia đình đứng trước danh từ và KHÔNG đứng trước "than" (my elder brother, nhưng "He is older than me"); "farther" chỉ khoảng cách địa lý, còn "further" vừa chỉ khoảng cách vừa mang nghĩa "thêm nữa / sâu hơn" (further information/notice).',
                    examples: [
                        { en: 'The upgraded processor is vastly superior to the legacy model.', vi: 'Bộ xử lý nâng cấp vượt trội hơn hẳn mẫu cũ (dùng superior to, KHÔNG dùng than).' },
                        { en: 'Please contact HR for any further details regarding your contract.', vi: 'Vui lòng liên hệ nhân sự để biết thêm chi tiết về hợp đồng.' }
                    ]
                }
            ],
            tables: [
                {
                    title: 'Bảng đối chiếu Tính/Trạng từ Bất quy tắc & Cặp dễ nhầm',
                    columns: ['Từ gốc', 'So sánh hơn', 'So sánh nhất', 'Lưu ý bắt buộc'],
                    rows: [
                        ['good (adj) / well (adv)', 'better', 'best', 'Tuyệt đối CẤM *more better* / *most best*'],
                        ['bad (adj) / badly (adv) / ill', 'worse', 'worst', 'CẤM *badder* / *more worse*'],
                        ['many / much', 'more', 'most', 'Đếm được (many) vs Không đếm được (much)'],
                        ['little', 'less', 'least', 'Dùng cho N không đếm được (ít hơn = less; đếm được dùng fewer)'],
                        ['far', 'farther / further', 'farthest / furthest', 'further = thêm nữa / sâu hơn (further study/details)'],
                        ['old', 'older / elder', 'oldest / eldest', 'elder chỉ đứng trước N gia đình; so sánh với than bắt buộc dùng older'],
                        ['late', 'later / latter', 'latest / last', 'latest = mới nhất; last = cuối cùng; the latter = cái được nhắc sau trong 2 cái']
                    ]
                },
                {
                    title: 'Bảng 3 bậc & Bẫy giới từ/mạo từ thường thi TOEIC/VSTEP',
                    columns: ['Mẫu câu', 'Công thức đúng', 'Lỗi hay sai / Bẫy'],
                    rows: [
                        ['Nhấn mạnh so sánh hơn', 'much / far / significantly + Adj-er / more Adj + than', '✗ very higher / so more expensive'],
                        ['So sánh đúng 2 đối tượng', 'the + comparative + of the two + N(s)', '✗ the best of the two options → đúng: the better of the two'],
                        ['Tính từ -ior & khác biệt', 'superior / inferior / senior / junior TO; different FROM', '✗ superior than / same like'],
                        ['Sau than / as (văn chuẩn)', 'than + S + trợ ĐT (than I am / than she does) hoặc O (me/her)', '✗ sai thì ở trợ động từ đối chiếu (works harder than I do)']
                    ]
                }
            ],
            vnNotes: [
                'Tuyệt đối KHÔNG ghép đôi "more better" hay "most fastest" (vừa dùng more/most vừa thêm đuôi -er/-est).',
                'So sánh giữa ĐÚNG HAI đối tượng có chữ "of the two / between the two" bắt buộc dùng SO SÁNH HƠN có "the" ("She is the taller of the two sisters", KHÔNG dùng tallest).',
                'Nhớ "superior / inferior / senior / junior + TO" (không dùng than) và "the same ... AS" (không dùng like/with).',
                'So sánh nhất đi kèm tính từ sở hữu hoặc sở hữu cách thì BỎ "the" ("my best friend", "the company\'s largest branch" — không viết *the my best friend*).'
            ]
        },
        'double-comparisons-and-multiples': {
            subtitle: 'So sánh Tăng tiến (Càng ngày càng), Đồng tiến (Càng... càng...) & Bội số (Chương 1 MLH)',
            coreConcept: 'Phân biệt rạch ròi 2 dạng so sánh kép: (1) Một đối tượng tự biến đổi tăng/giảm dần theo thời gian (Càng ngày càng = short-er and short-er / more and more + long), và (2) Hai vế nhân quả song song (Càng... thì càng... = The + so sánh hơn + S + V, the + so sánh hơn + S + V), cùng công thức So sánh Bội số.',
            classifications: [
                {
                    title: '1. So sánh Tăng tiến (Càng ngày càng... — Progressive Comparison)',
                    detail: '• Tính/Trạng từ ngắn: Adj/Adv-er + and + Adj/Adv-er (hotter and hotter, faster and faster, better and better).\n• Tính/Trạng từ dài: more and more + Adj/Adv (more and more competitive) hoặc kém dần: less and less + Adj/Adv.\n• Danh từ: more and more + N (nhiều ... hơn nữa) hoặc fewer and fewer (ít dần đếm được) / less and less (ít dần không đếm được).',
                    examples: [
                        { en: 'Competition in the logistics market is getting fiercer and fiercer.', vi: 'Sự cạnh tranh trên thị trường vận tải ngày càng gay gắt hơn.' },
                        { en: 'More and more graduates are choosing flexible remote roles.', vi: 'Ngày càng nhiều sinh viên tốt nghiệp chọn công việc làm từ xa linh hoạt.' }
                    ]
                },
                {
                    title: '2. So sánh Đồng tiến (Càng... thì càng... — Parallel/Double Comparison)',
                    detail: '• Cấu trúc đầy đủ: The + Adj-er/more Adj (+ N) + S + V, the + Adj-er/more Adj (+ N) + S + V.\n• Khi so sánh trực tiếp Danh từ: The more/fewer/less + N + S + V (The more time you invest, the better results you achieve).\n• Dạng rút gọn khẩu ngữ khi chủ ngữ là "it is": The sooner, the better (Càng sớm càng tốt).',
                    examples: [
                        { en: 'The more you practice speaking, the more confident you become.', vi: 'Bạn càng luyện nói nhiều, bạn càng trở nên tự tin.' },
                        { en: 'The higher the demand, the higher the retail price tends to be.', vi: 'Nhu cầu càng cao, giá bán lẻ càng có xu hướng cao hơn.' }
                    ]
                },
                {
                    title: '3. So sánh Bội số (Multiple Numbers) & Phân số',
                    detail: '• Công thức chuẩn: S + V + half / twice / three times / four times... + AS + Adj/Adv/much/many (+ N) + AS + N/S.\n• Với danh từ: "twice as many books as...", "three times as much revenue as...".\n• Cấm kỵ thi cử: KHÔNG viết "twice larger than" hay "two times as... as" trong văn chuẩn (phải dùng "twice as large as").',
                    examples: [
                        { en: 'This lecture hall is twice as large as our old classroom.', vi: 'Giảng đường này rộng gấp đôi phòng học cũ của chúng ta.' },
                        { en: 'Our northern plant produced three times as many units as last year.', vi: 'Nhà máy phía Bắc sản xuất số lượng nhiều gấp ba lần năm ngoái.' }
                    ]
                }
            ],
            tables: [
                {
                    title: 'Bảng tổng hợp 3 mẫu So sánh Kép & Bội số chuẩn Mai Lan Hương',
                    columns: ['Dạng', 'Công thức chuẩn', 'Ví dụ đúng', 'Bẫy cần tránh'],
                    rows: [
                        ['Tăng tiến (1 chủ thể)', 'er and -er / more and more + Adj/Adv/N', 'better and better / more and more difficult', '✗ more difficult and more difficult'],
                        ['Đồng tiến (2 vế)', 'The + comparative (+ N) + S + V, the + comparative + S + V', 'The harder you work, the luckier you get.', '✗ bỏ mất "the" ở vế 2 hoặc không đảo comparative lên đầu vế'],
                        ['Đồng tiến + Be (rút Adj lên)', 'The + more Adj / Adj-er + S + be', 'The more complex the task is, the longer it takes.', '✗ The more the task is complex...'],
                        ['Bội số (Gấp N lần)', 'half / twice / N times + as + Adj/Adv/much/many + as', 'twice as expensive as / 3 times as many as', '✗ twice more expensive than / ✗ two times as...']
                    ]
                }
            ],
            vnNotes: [
                'Trong câu "The more ... the more ...", CẢ HAI VẾ đều BẮT BUỘC phải có mạo từ "The" đứng đầu mỗi vế và đưa phần so sánh hơn (tính/trạng/danh từ) lên ngay sau "The".',
                'Với cấu trúc "The + comparative + danh từ" hoặc tính từ có "the + more + Adj + S + V", KHÔNG tách "more" ra khỏi tính từ/danh từ ở vế trước.',
                'Bội số từ 3 lần trở lên dùng "three times as ... as", còn 2 lần luôn dùng "twice as ... as" (tránh dùng *two times* hoặc *twice ... than*).'
            ]
        },
        'conditional-sentences': {
            subtitle: 'Điều kiện Loại 0, 1, 2, 3, Hỗn hợp & Unless / Without / Otherwise (Chương 5 MLH)',
            coreConcept: 'Câu điều kiện thể hiện giả thiết (mệnh đề If) và kết quả. Điểm cốt lõi là lùi một thì khi điều kiện không có thật ở hiện tại (Loại 2) hoặc trái với quá khứ đã qua (Loại 3).',
            classifications: [
                {
                    title: 'Bảng 4 loại chính + Hỗn hợp (3 → 2)',
                    detail: '• Loại 1 (có thật hiện tại/tương lai): If + S + V(HTĐ), S + will/can/may + V.\n• Loại 2 (trái hiện tại): If + S + V2/ed (were), S + would/could + V.\n• Loại 3 (trái quá khứ): If + S + had V3/ed, S + would/could + have + V3/ed.\n• Hỗn hợp 3-2 (quá khứ ảnh hưởng tới hiện tại): If + S + had V3/ed, S + would + V (now/today).',
                    examples: [
                        { en: 'If I had taken her advice last year, I would speak English better now.', vi: 'Nếu năm ngoái tôi nghe lời khuyên của cô ấy thì giờ tôi đã nói tiếng Anh tốt hơn rồi.' }
                    ]
                }
            ],
            vnNotes: [
                '"Unless = If ... not", nên sau "Unless" KHÔNG dùng thêm thể phủ định nữa ("Unless you don\'t study" -> SAI; đúng là "Unless you study hard, you will fail").',
                'Thay thế "If it weren\'t for + N" (Nếu không có...) / "If it hadn\'t been for + N" / "Without + N" / "But for + N".',
                'Trong điều kiện loại 2 trang trọng dùng "were" cho tất cả các ngôi ("If I were you").'
            ]
        },
        'wish-if-only-would-rather': {
            subtitle: 'Câu ước Wish / If only, Would rather & It\'s high time / As if (Chương 3 MLH)',
            coreConcept: 'Sau "wish / if only" là điều không có thật hoặc mong muốn thay đổi nên động từ luôn LÙI MỘT THÌ giống câu điều kiện — quy tắc sinh viên Việt rất hay viết nhầm sang thì hiện tại hoặc tương lai.',
            classifications: [
                {
                    title: '1. Ba loại câu ước Wish / If only',
                    detail: '• Ước Tương lai (muốn ai/trời thay đổi): S + wish + S2 + would/could + V_inf.\n• Ước Hiện tại (trái hiện tại): S + wish + S2 + V2/ed (was/were / could V).\n• Ước Quá khứ (tiếc nuối việc đã qua): S + wish + S2 + had + V3/ed.',
                    examples: [
                        { en: 'I wish I knew how to speak Japanese fluently.', vi: 'Ước gì tôi biết nói tiếng Nhật trôi chảy (hiện tại không biết).' },
                        { en: 'If only I hadn\'t stayed up so late last night.', vi: 'Giá mà tối qua tôi không thức khuya tới vậy (tiếc nuối quá khứ).' }
                    ]
                },
                {
                    title: '2. Would rather / It\'s (high) time / As if (As though)',
                    detail: '• "would rather + S2 + V2/ed" (muốn người khác làm ở hiện tại/tương lai) hoặc "+ had V3/ed" (trái quá khứ).\n• "It\'s high time + S + V2/ed" (đã đến lúc ai phải làm gì — chia quá khứ đơn!).\n• "As if / As though" + V2/ed hoặc had V3/ed khi diễn tả giả định không thật.',
                    examples: [
                        { en: 'It\'s high time we started reviewing for the final exam.', vi: 'Đã đến lúc chúng ta phải bắt đầu ôn thi cuối kỳ rồi (dù nói hiện tại vẫn chia "started").' }
                    ]
                }
            ],
            vnNotes: [
                'Cấm kỵ (tr. 235 MLH): KHÔNG viết "I wish I would ..." khi hai chủ ngữ giống nhau; phải đổi sang "I wish I could ..." ("I wish I could attend the concert").',
                'Không dùng "would" cho tình trạng ổn định sau wish ("I wish my room were larger", KHÔNG viết "would be larger").',
                '"I would rather stay home than go out" (1 chủ ngữ -> V nguyên mẫu) khác "I would rather you stayed home" (2 chủ ngữ -> lùi thì V2/ed).'
            ]
        },
        'conditional-inversion': {
            subtitle: 'Đảo ngữ câu điều kiện bỏ If: Should / Were / Had',
            coreConcept: 'Để câu văn trang trọng và súc tích hơn, bỏ chữ "If" và đưa trợ động từ Should (loại 1), Were (loại 2) hoặc Had (loại 3) lên đầu câu.',
            classifications: [
                {
                    title: 'Ba mẫu đảo ngữ điều kiện chuẩn',
                    detail: '• Loại 1: Should + S + (not) + V_bare, S + will...\n• Loại 2: Were + S + (not) + to V / N / Adj, S + would...\n• Loại 3: Had + S + (not) + V3/ed, S + would have V3/ed.',
                    examples: [
                        { en: 'Had you asked me earlier, I would have helped you.', vi: 'Nếu bạn hỏi tôi sớm hơn thì tôi đã giúp bạn rồi.' },
                        { en: 'Were I in your position, I would accept the internship.', vi: 'Nếu ở vị trí của bạn, tôi sẽ nhận suất thực tập đó.' }
                    ]
                }
            ],
            vnNotes: [
                'Trong đảo ngữ điều kiện phủ định, chữ "not" đứng SAU chủ ngữ chứ không ghép lên đầu câu ("Had he not missed...", KHÔNG viết "Hadn\'t he missed...").',
                'Đảo ngữ loại 2 với động từ thường phải mượn "Were + S + to V" ("Were she to move away...").'
            ]
        },
        'subjunctive-mood': {
            subtitle: 'Thức giả định (Mandative Subjunctive): Suggest / Demand / Vital + (that) + S + (should) + V_bare (Chương 5 & 7 MLH)',
            coreConcept: 'Thức giả định (Subjunctive Mood) diễn đạt mệnh lệnh, đề xuất, sự yêu cầu hoặc tính cấp bách thay vì kể lại sự thật. Điểm sống còn: dù chủ ngữ là ngôi thứ 3 số ít (he/she/the board) hay câu chính ở quá khứ, động từ trong mệnh đề "that" LUÔN Ở DẠNG NGUYÊN MẪU TRẦN (V_bare / be V3), phủ định đặt thẳng "not" trước động từ.',
            classifications: [
                {
                    title: '1. Nhóm Động từ, Tính từ & Danh từ kích hoạt Thức giả định',
                    detail: '• Động từ (S1 + V + that + S2 + (should) + V_bare): advise, ask, command, demand, desire, insist, order, prefer, propose, recommend, request, require, suggest, urge.\n• Tính từ (It is + Adj + that + S + (should) + V_bare): advisable, crucial, desirable, essential, imperative, important, mandatory, necessary, recommended, urgent, vital.\n• Danh từ đồng nghĩa (The suggestion / recommendation / proposal / demand / requirement + that + S + V_bare).',
                    examples: [
                        { en: 'The doctor recommended that he eat more fresh vegetables.', vi: 'Bác sĩ khuyên anh ấy ăn nhiều rau xanh hơn (eat giữ nguyên không thêm -s).' },
                        { en: 'It is mandatory that every visitor wear an ID badge inside the plant.', vi: 'Bắt buộc mọi khách tham quan phải đeo thẻ nhận diện trong nhà máy (wear nguyên mẫu).' }
                    ]
                },
                {
                    title: '2. Thể Phủ định, Thể Bị động & Giả định thì Quá khứ / Thành ngữ cố định',
                    detail: '• Phủ định: đặt thẳng NOT trước động từ nguyên mẫu → "that + S + (should) not + V_bare" (KHÔNG mượn don\'t/doesn\'t/didn\'t).\n• Bị động: luôn giữ nguyên "BE" → "that + S + (should) be + V3/ed" (KHÔNG dùng is/are/was/were).\n• Bẫy "insist" hai nghĩa: nếu là YÊU CẦU ai làm gì thì dùng V_bare (*insisted that she attend*); nếu KHẲNG ĐỊNH sự thật đã xảy ra thì chia thì bình thường (*She insisted that she had seen him there*).\n• Bẫy "suggest": tuyệt đối CẤM *suggest sb to V*; chỉ dùng *suggest + V-ing* hoặc *suggest + (that) + S + (should) + V_bare*.',
                    examples: [
                        { en: 'The supervisor requested that the report not be distributed before Friday.', vi: 'Quản lý yêu cầu báo cáo không được phát hành trước thứ Sáu (not be V3).' },
                        { en: 'It is imperative that all safety regulations be strictly observed.', vi: 'Điều cấp thiết là mọi quy định an toàn phải được tuân thủ nghiêm ngặt.' }
                    ]
                }
            ],
            tables: [
                {
                    title: 'Bảng từ kích hoạt & công thức chia Thức giả định chuẩn đề thi',
                    columns: ['Nhóm kích hoạt', 'Từ khóa cốt lõi', 'Chia trong mệnh đề "that"', 'Bẫy hay sai'],
                    rows: [
                        ['Động từ (Chủ động)', 'suggest, recommend, insist, demand, require, request, propose, urge, advise', 'S + (should) + V_bare (không -s/-ed)', '✗ that he attends / attended'],
                        ['Tính từ (Chủ ngữ giả It is...)', 'vital, essential, imperative, mandatory, crucial, necessary, urgent, advisable', 'S + (should) + V_bare', '✗ that everyone goes → đúng: go'],
                        ['Danh từ + that', 'proposal, recommendation, demand, requirement, suggestion + that', 'S + (should) + V_bare', '✗ The requirement that the fee is paid → đúng: be paid'],
                        ['Thể Phủ định / Bị động', 'Bất kỳ động từ/tính từ/danh từ trên', 'Phủ định: not + V_bare | Bị động: be + V3/ed', '✗ doesn\'t go / ✗ is revised'],
                        ['Phân biệt "insist"', 'Yêu cầu làm gì vs Khẳng định sự thật', 'Yêu cầu → V_bare | Sự thật → chia thì bình thường (V2 / had V3)', 'Nhầm 2 nghĩa của insist / suggest (+ V-ing, CẤM sb to V)']
                    ]
                }
            ],
            vnNotes: [
                'Sinh viên Việt hay thấy chủ ngữ số ít "he/she/the manager" nên tự động thêm -s ("recommended that he attends" -> SAI; đúng là "attend" hoặc "should attend").',
                'Thể phủ định KHÔNG mượn trợ động từ don\'t/doesn\'t/didn\'t: "requested that students not use calculators" (đặt "not" thẳng trước V_bare).',
                'Với "suggest", tuyệt đối KHÔNG dùng *suggest someone to do something*; phải đổi thành "suggest doing" hoặc "suggest that someone (should) do".',
                'Gặp thành ngữ giả định cổ trong đọc hiểu ("Come what may" = Dù chuyện gì xảy ra, "Suffice it to say" = Chỉ cần nói rằng, "So be it" = Cứ vậy đi) nhận ra ngay động từ luôn ở nguyên mẫu.'
            ]
        },
        'causative-structures': {
            subtitle: 'Cấu trúc Cầu khiến (Nhờ vả / Thuê người làm): Have / Get / Make / Let (Chương 7 MLH)',
            coreConcept: 'Phân biệt rõ người tự làm với "nhờ/thuê người khác làm giúp": đứng trước tân ngữ là NGƯỜI thực hiện (chủ động) hay VẬT bị tác động (bị động).',
            classifications: [
                {
                    title: 'Bảng 4 công thức Cầu khiến chuẩn',
                    detail: '• Nhờ người (chủ động): have + sb + V_bare  ≠  get + sb + to V.\n• Thuê làm vật (bị động): have/get + sth + V3/ed.\n• Ép/cho phép: make + sb + V_bare; let + sb + V_bare.',
                    examples: [
                        { en: 'I am going to have my hair cut tomorrow.', vi: 'Ngày mai tôi sẽ đi cắt tóc (thuê thợ cắt cho mình).' },
                        { en: 'Lan got a mechanic to check her motorbike.', vi: 'Lan nhờ thợ sửa xe kiểm tra giúp chiếc xe máy.' }
                    ]
                }
            ],
            vnNotes: [
                '"have + sth + V3/ed" còn diễn tả việc không may gặp phải ngoài ý muốn ("He had his wallet stolen on the bus" = Anh ấy bị móc túi mất ví trên xe buýt).',
                'Không nhầm giữa "have sb DO sth" (không to) với "get sb TO DO sth" (phải có to).'
            ]
        },
        'inversion-and-parallelism': {
            subtitle: 'Cấu trúc Song hành (Parallelism) & Đảo ngữ nhấn mạnh (Only / So / Such)',
            coreConcept: 'Song hành yêu cầu các phần liệt kê hoặc nối bằng liên từ phải CÙNG từ loại/dạng thức. Đảo ngữ đưa yếu tố nhấn mạnh lên đầu câu thì động từ phía sau đảo trợ động từ như câu hỏi.',
            classifications: [
                {
                    title: '1. Song hành trước/sau "and, or, than, both...and"',
                    detail: 'V-ing đi với V-ing, Adj đi với Adj, To-V đi với To-V (hoặc V_bare bỏ to từ vế thứ 2).',
                    examples: [
                        { en: 'She enjoys reading books, listening to music, and cooking.', vi: 'Cô ấy thích đọc sách, nghe nhạc và nấu ăn (cả 3 đều V-ing).' }
                    ]
                },
                {
                    title: '2. Đảo ngữ với "Only after / Only when / So...that"',
                    detail: 'Khi cụm "Only after / Only when / Only by + ..." đứng đầu câu, KHÔNG đảo ở mệnh đề ngay sau Only mà đảo trợ động từ ở MỆNH ĐỀ CHÍNH phía sau.',
                    examples: [
                        { en: 'Only after practicing for months did I feel confident.', vi: 'Chỉ sau khi luyện nhiều tháng tôi mới cảm thấy tự tin.' }
                    ]
                }
            ],
            vnNotes: [
                'Bẫy phổ biến nhất của "Only when / Only after": đảo nhầm ngay vế đầu ("Only when did I arrive..." -> SAI). Phải là "Only when I arrived did I realize...".'
            ]
        },
        'cleft-sentences': {
            subtitle: 'Câu chẻ nhấn mạnh: It is/was ... that/who ... (Chương 4 MLH tr. 299)',
            coreConcept: 'Câu chẻ tách câu thành 2 phần để nhấn mạnh đúng đối tượng muốn làm rõ (Chủ ngữ, Tân ngữ, hoặc Trạng ngữ thời gian/nơi chốn).',
            classifications: [
                {
                    title: 'Cấu trúc Câu chẻ chủ động & bị động',
                    detail: 'It is / was + [Thành phần cần nhấn mạnh] + that / who (chỉ người) + phần còn lại.',
                    examples: [
                        { en: 'It was my English teacher who inspired me to read every day.', vi: 'Chính cô giáo tiếng Anh là người truyền cảm hứng cho tôi đọc sách mỗi ngày.' },
                        { en: 'It was in Hue that my grandparents first met.', vi: 'Chính tại Huế là nơi ông bà tôi gặp nhau lần đầu.' }
                    ]
                }
            ],
            vnNotes: [
                'Nhấn mạnh Chủ ngữ thì chia động từ theo Chủ ngữ đó ("It is Minh who studies hardest", nhưng dùng đại từ nhân xưng chủ ngữ sau is/was trong văn trang trọng).',
                'Dù nhấn mạnh Nơi chốn hay Thời gian ở câu chẻ, từ nối chuẩn vẫn là "that", KHÔNG dùng "where / when" ("It was yesterday that..." — KHÔNG viết "yesterday when").'
            ]
        },
        'negative-inversion': {
            subtitle: 'Đảo ngữ với Trạng từ Phủ định (Never, Seldom, Rarely, Little, Not until)',
            coreConcept: 'Khi đặt trạng từ mang nghĩa phủ định hoặc bán phủ định lên đầu câu để nhấn mạnh, phần sau phải mượn trợ động từ (do/does/did/have/had/can/will) đảo ra trước Chủ ngữ.',
            classifications: [
                {
                    title: 'Hai nhóm đảo ngữ phủ định hay thi nhất',
                    detail: '• Never / Seldom / Rarely / Little / Hardly ever + Trợ ĐT + S + V.\n• Not only + Trợ ĐT + S + V, but S + also + V.\n• Not until + [mốc thời gian / S + V] + Trợ ĐT + S + V (đảo ở vế chính phía sau).',
                    examples: [
                        { en: 'Never have I seen such a helpful study community.', vi: 'Chưa bao giờ tôi thấy một cộng đồng học tập nhiệt tình như vậy.' },
                        { en: 'Not until midnight did he finish the assignment.', vi: 'Mãi tới nửa đêm anh ấy mới làm xong bài tập.' }
                    ]
                }
            ],
            vnNotes: [
                'Khi đã đưa trợ động từ "did / does / do" ra trước chủ ngữ, động từ chính phải trả về NGUYÊN MẪU ("Seldom did she go out", KHÔNG viết "did she went").',
                'Với "Not only ... but also", chỉ đảo ở vế đầu ("Not only does he play guitar, but he also sings well").'
            ]
        },
        'concession-purpose-clauses': {
            subtitle: 'Đảo tính từ với Though/As & Mệnh đề Nhượng bộ / Mục đích nâng cao (Chương 3 MLH)',
            coreConcept: 'Ngoài Although/Though thông thường, văn viết học thuật và đề 800+ hay dùng đảo tính từ/trạng từ lên đầu câu ("Adj + as/though + S + V") và cấu trúc "No matter how/what".',
            classifications: [
                {
                    title: '1. Adj/Adv + as/though + S + V & However + Adj',
                    detail: 'Mang nghĩa "Dù ... đến mấy đi nữa": "Hard as he tried, he couldn\'t lift the box" = "Although he tried hard...".',
                    examples: [
                        { en: 'Tired as she was, she still stayed to help her classmates.', vi: 'Dù mệt đến mấy, cô ấy vẫn nán lại giúp bạn cùng lớp.' },
                        { en: 'No matter how difficult the test is, keep calm.', vi: 'Cho dù bài thi khó thế nào đi nữa, hãy giữ bình tĩnh.' }
                    ]
                },
                {
                    title: '2. Lest / For fear that (để khỏi / kẻo mà)',
                    detail: '"Lest + S + (should) + V_bare" diễn tả mục đích phòng tránh việc xấu xảy ra.',
                    examples: [
                        { en: 'Write down the deadline lest you forget it.', vi: 'Hãy ghi lại hạn chót kẻo bạn quên mất.' }
                    ]
                }
            ],
            vnNotes: [
                'Trong đảo ngữ "Adj + as/though + S + V", KHÔNG dùng "Although" ở cấu trúc này (chỉ dùng "as" hoặc "though").',
                'Sau "No matter how / However" đi kèm trực tiếp Adj/Adv trước rồi mới tới S + V.'
            ]
        },
        'reported-speech-variants': {
            subtitle: 'Câu tường thuật Trần thuật, Câu hỏi, Mệnh lệnh & Động từ tường thuật biến đổi (Chương 6 MLH)',
            coreConcept: 'Khi động từ tường thuật ở quá khứ (said, told, asked), phải đổi đủ 3 thứ: Lùi thì động từ → Đổi đại từ nhân xưng → Đổi trạng từ thời gian/nơi chốn (now→then, today→that day, yesterday→the day before).',
            classifications: [
                {
                    title: '1. Tường thuật câu hỏi & Mệnh lệnh',
                    detail: '• Câu hỏi Yes/No: S + asked + (O) + if/whether + S + V (bỏ trợ động từ do/does/did).\n• Câu hỏi Wh-: giữ từ để hỏi + S + V (trật tự câu kể).\n• Mệnh lệnh/Lời khuyên: asked/told/advised + O + (not) to V.',
                    examples: [
                        { en: 'She asked me where I had bought that notebook.', vi: 'Cô ấy hỏi tôi đã mua cuốn vở đó ở đâu (không đảo "had I bought").' },
                        { en: 'The monitor told us not to make noise.', vi: 'Lớp trưởng bảo chúng tôi đừng làm ồn.' }
                    ]
                },
                {
                    title: '2. Động từ tường thuật kèm Gerund / To-V',
                    detail: '• admit / deny / suggest / apologize for / insist on + V-ing.\n• promise / agree / refuse / offer + to V; warn / remind / invite + O + to V.',
                    examples: [
                        { en: 'Tom apologized for arriving late to class.', vi: 'Tom xin lỗi vì đã tới lớp muộn.' }
                    ]
                }
            ],
            vnNotes: [
                '"said to me" đổi thành "told me" ("tell" luôn có tân ngữ người phía sau; "say" KHÔNG đi kèm tân ngữ người trực tiếp: không viết "He said me").',
                'Trong câu tường thuật câu hỏi, tuyệt đối giữ trật tự S + V ("asked what my name was", KHÔNG viết "what was my name").'
            ]
        },
        'linking-verbs': {
            subtitle: 'Động từ nối (be, become, seem, look, feel, taste, smell, sound) + Tính từ',
            coreConcept: 'Khác động từ hành động thường đi với Trạng từ, Động từ nối (Linking Verbs) miêu tả trạng thái/tính chất của Chủ ngữ nên theo sau PHẢI LÀ TÍNH TỪ (hoặc Danh từ).',
            classifications: [
                {
                    title: 'Nhóm Động từ nối cảm quan & biến đổi',
                    detail: '• Trạng thái: be, remain, stay, keep, seem, appear, prove.\n• Biến đổi: become, get, grow, turn, go (go bad = hỏng/thiu).\n• Giác quan: look, sound, smell, taste, feel + Adj.',
                    examples: [
                        { en: 'That plan sounds promising, and the soup smells delicious.', vi: 'Kế hoạch đó nghe đầy hứa hẹn, và món súp ngửi thật thơm ngon.' }
                    ]
                }
            ],
            vnNotes: [
                'Sinh viên Việt hay dịch "cô ấy trông vui vẻ" thành "she looks happily" -> SAI, phải là "she looks happy" (nói về vẻ ngoài cô ấy); chỉ dùng "happily" khi hành động thật ("She looked happily at the gift" = cô ấy nhìn món quà một cách vui vẻ).'
            ]
        }
    };

    const EXTRA_TOPICS = [
        {
            slug: 'spelling-pronunciation-endings',
            aliases: ['quy-tac-duoi-s-es-ed-ing'],
            categorySlug: 'verb-tenses',
            title: 'Quy tắc thêm đuôi -s/-es/-ed/-ing & Phát âm đuôi',
            targetTags: ['VSTEP', 'TOEIC'],
            level: '0-500',
            description: 'Nắm vững quy tắc chính tả khi thêm -s/-es, -ed, -ing (gấp đôi phụ âm, đổi y/ie) và quy tắc phát âm chuẩn 3 âm đuôi -s/-es (/s/, /z/, /ɪz/) và -ed (/t/, /d/, /ɪd/).',
            goldenRule: {
                title: 'Quy tắc vàng Chính tả & Phát âm đuôi:',
                formulas: ['CVC nhấn âm cuối → gấp đôi phụ âm', 'Phát âm dựa vào ÂM CUỐI (phiên âm), không nhìn mặt chữ'],
                note: 'Không gấp đôi w, x, y (played, fixed); đọc /ɪd/ sau âm /t, d/ và /ɪz/ sau âm gió.'
            },
            quickTips: [
                'Đuôi -ed đọc /ɪd/ với /t, d/; đọc /t/ với âm vô thanh; đọc /d/ còn lại',
                'Động từ tận cùng -ie (die, lie) → bỏ ie thành -ying (dying, lying)',
                'Hai âm tiết nhấn âm 1 (visit, open) KHÔNG gấp đôi phụ âm (visited, opened)'
            ],
            mascotTip: 'Sợi Mây mách bạn: "laughed" kết thúc bằng âm /f/ nên đọc /t/, đừng bị đánh lừa bởi chữ gh nhé!',
            mentalModel: {
                flowSteps: [
                    { step: 1, label: 'Đọc âm cuối', action: 'Phát âm nhẩm âm cuối cùng của từ gốc trước khi thêm đuôi' },
                    { step: 2, label: 'Kiểm trọng âm', action: 'Xem âm cuối nhấn mạnh hay không để quyết định gấp đôi phụ âm' },
                    { step: 3, label: 'Chốt quy tắc', action: 'Áp dụng bảng -s/-es (/ɪz/-/s/-/z/) và -ed (/ɪd/-/t/-/d/)' }
                ],
                explanation: 'Nắm chắc quy tắc 1 lần là làm đúng trọn bộ câu phát âm và không sai chính tả khi chia thì.'
            },
            quickFormulas: [
                { id: 'sp1', formula: '-ed = /ɪd/ sau /t, d/' },
                { id: 'sp2', formula: '-s/-es = /ɪz/ sau /s, z, ʃ, tʃ, dʒ/' }
            ],
            usageComparison: {
                leftBox: {
                    title: 'Quy tắc chính tả -ing / -ed',
                    items: ['Bỏ e câm khi thêm -ing (take -> taking), giữ ee (seeing)', 'ie -> y + ing (die -> dying)', 'stop -> stopped, nhưng fix -> fixed, open -> opened'],
                    note: 'Phụ âm + y -> ied (study -> studied), nhưng giữ y khi thêm -ing (studying)'
                },
                rightBox: {
                    title: 'Quy tắc phát âm đuôi',
                    items: ['-ed /ɪd/: wanted, needed', '-ed /t/: watched, washed, stopped, laughed', '-s /ɪz/: watches, boxes, buses, changes'],
                    note: 'Ngoại lệ tính từ đuôi -ed: naked, wicked, aged luôn đọc /ɪd/'
                }
            },
            traps: [
                { id: 1, title: 'Bẫy gấp đôi phụ âm ở từ 2 âm tiết', explanation: 'Chỉ gấp đôi phụ âm cuối khi trọng âm rơi vào âm tiết CUỐI (prefer → preferred). Nếu nhấn âm đầu (visit, happen, open) thì KHÔNG gấp đôi.', wrongExample: 'He visitted Da Nang and openned a small cafe.', rightExample: 'He visited Da Nang and opened a small cafe.' },
                { id: 2, title: 'Bẫy nhìn chữ bỏ quên phiên âm', explanation: '"laugh" viết là gh nhưng đọc là /f/ (vô thanh) nên "laughed" đọc /t/; "naked" là tính từ đọc /ɪd/.', wrongExample: 'Đọc "laughed" là /d/ vì thấy chữ h cuối.', rightExample: 'Đọc "laughed" là /lɑːft/ (âm /t/).' }
            ],
            examples: [
                { id: 1, sentenceEn: 'She is planning to study abroad after she passes the exam.', sentenceVi: 'Cô ấy đang lên kế hoạch du học sau khi vượt qua kỳ thi (plan -> planning; pass -> passes /ɪz/).' },
                { id: 2, sentenceEn: 'We stopped at the bus stop and watched the sunset.', sentenceVi: 'Chúng tôi dừng ở trạm xe buýt và ngắm hoàng hôn (stopped /t/, watched /t/).' }
            ],
            questions: [
                { q: 'Which word has the "-ed" ending pronounced /ɪd/?', options: ['A. stopped', 'B. needed', 'C. watched', 'D. played'], ans: 'B. needed', explain: '"need" kết thúc bằng âm /d/ nên đuôi -ed được phát âm là /ɪd/.' },
                { q: 'Which word has the "-s/-es" ending pronounced /ɪz/?', options: ['A. books', 'B. stops', 'C. watches', 'D. runs'], ans: 'C. watches', explain: '"watch" kết thúc bằng âm gió /tʃ/ nên thêm -es đọc là /ɪz/.' },
                { q: 'Choose the correct "-ing" form of the verb "lie" (nằm/nói dối).', options: ['A. lieing', 'B. lying', 'C. liing', 'D. lyeing'], ans: 'B. lying', explain: 'Động từ tận cùng bằng "-ie" phải đổi "-ie" thành "-y" trước khi thêm "-ing" -> lying.' },
                { q: 'Choose the correct past form of "prefer".', options: ['A. prefered', 'B. preferred', 'C. preferied', 'D. preffered'], ans: 'B. preferred', explain: '"pre-FER" là động từ 2 âm tiết nhấn âm cuối và kết thúc bằng 1 nguyên âm + 1 phụ âm -> gấp đôi r thành preferred.' },
                { q: 'Which "-ed" word is pronounced /t/?', options: ['A. laughed', 'B. lived', 'C. invited', 'D. opened'], ans: 'A. laughed', explain: '"laugh" kết thúc bằng âm vô thanh /f/, do đó "laughed" đọc là /t/.' },
                { q: 'Choose the correct past form of "visit".', options: ['A. visitted', 'B. visited', 'C. visitied', 'D. visitting'], ans: 'B. visited', explain: '"VI-sit" nhấn trọng âm ở âm tiết đầu nên KHÔNG gấp đôi chữ t -> visited.' },
                { q: 'Which word keeps "y" when adding "-ed"?', options: ['A. study', 'B. hurry', 'C. play', 'D. carry'], ans: 'C. play', explain: 'Trước "y" của "play" là nguyên âm "a" nên giữ nguyên "y" -> played; các từ kia là phụ âm + y đổi thành ied.' },
                { q: 'Choose the correct "-ing" form of "agree".', options: ['A. agring', 'B. agreeing', 'C. agreing', 'D. agreying'], ans: 'B. agreeing', explain: 'Động từ tận cùng bằng "-ee" giữ nguyên cả hai chữ "ee" khi thêm "-ing" -> agreeing.' },
                { q: 'Which word has the "-s" ending pronounced /s/?', options: ['A. dogs', 'B. chairs', 'C. cakes', 'D. bags'], ans: 'C. cakes', explain: '"cake" kết thúc bằng âm vô thanh /k/ nên "-s" đọc là /s/.' },
                { q: 'Choose the correct "-ed" form of "fix".', options: ['A. fixxed', 'B. fixed', 'C. fixied', 'D. fixd'], ans: 'B. fixed', explain: 'Không bao giờ gấp đôi các phụ âm cuối w, x, y -> fixed.' }
            ]
        },
        {
            slug: 'word-formations-and-forms',
            aliases: ['cau-tao-tu-word-forms'],
            categorySlug: 'parts-of-speech',
            title: 'Cấu tạo từ & Hình thức của Từ (Word Forms)',
            targetTags: ['TOEIC', 'VSTEP'],
            level: '0-500',
            description: 'Nhận diện Tiền tố & Hậu tố để phân biệt nhanh Danh từ, Động từ, Tính từ, Trạng từ và xử lý bài tập chia Word Form từ gốc.',
            goldenRule: {
                title: 'Quy tắc vàng Từ loại (Word Forms):',
                formulas: ['a/an/the/my + Adj + Noun', 'S + V + O', 'Adv bổ nghĩa V / Adj / Adv'],
                note: 'Xác định chỗ trống cần từ loại gì trước khi nhìn đuôi hậu tố (-tion, -ful, -ize, -ly).'
            },
            quickTips: [
                'Sau be / become / seem / feel dùng TÍNH TỪ (không phải trạng từ)',
                'Đuôi -er/-or chỉ người thực hiện; đuôi -ee chỉ người tiếp nhận (employee)',
                'Cẩn thận chỗ trống đứng trước Noun khác: chọn Adj chứ không chọn thêm Noun tùy tiện'
            ],
            mascotTip: 'Sợi Mây lưu ý: "friendly, lovely, lonely" có đuôi -ly nhưng là TÍNH TỪ đấy nhé!',
            mentalModel: {
                flowSteps: [
                    { step: 1, label: 'Soi trước-sau', action: 'Nhìn 2 từ liền trước và 2 từ liền sau chỗ trống' },
                    { step: 2, label: 'Chốt từ loại', action: 'Xác định chỗ trống cần N, V, Adj hay Adv' },
                    { step: 3, label: 'Chọn hậu tố', action: 'Ghép đúng hậu tố + kiểm nghĩa khẳng định/phủ định (un-/im-/dis-)' }
                ],
                explanation: 'Bài Word Forms không cần dịch hết cả câu dài vẫn làm đúng 90% nhờ vị trí ngữ pháp.'
            },
            quickFormulas: [
                { id: 'wf1', formula: 'Det + (Adv) + Adj + Noun' },
                { id: 'wf2', formula: 'be + Adv + Adj / V3-ed' }
            ],
            usageComparison: {
                leftBox: {
                    title: 'Hậu tố Danh từ & Tính từ hay gặp',
                    items: ['Danh từ: -tion, -ment, -ness, -ity, -ance/-ence', 'Tính từ: -ful, -less, -ous, -ive, -able, -al, -ic'],
                    note: 'Tiền tố phủ định: un-, in-, im- (trước p/m), il- (trước l), ir- (trước r)'
                },
                rightBox: {
                    title: 'Hậu tố Động từ & Trạng từ',
                    items: ['Động từ: -ize/-ise, -ify, -ate, -en (widen, shorten)', 'Trạng từ: Adj + -ly (careful -> carefully; true -> truly)'],
                    note: 'Trạng từ bất quy tắc cùng mặt chữ: fast, hard, late, early'
                }
            },
            traps: [
                { id: 1, title: 'Bẫy quên kiểm tra nghĩa phủ định của câu', explanation: 'Cùng là Tính từ nhưng câu mang nghĩa tiêu cực/ngăn cản cần chọn tiền tố phủ định (uncomfortable, impossible) thay vì khẳng định.', wrongExample: 'It is possible to breathe underwater without equipment.', rightExample: 'It is impossible to breathe underwater without equipment.' },
                { id: 2, title: 'Bẫy tính từ đuôi -ly', explanation: 'Một số từ kết thúc bằng -ly là TÍNH từ (friendly, lovely, costly, daily), không phải trạng từ.', wrongExample: 'She spoke friendly to us.', rightExample: 'She spoke in a friendly way to us.' }
            ],
            examples: [
                { id: 1, sentenceEn: 'Regular exercise brings significant improvements to student health.', sentenceVi: 'Tập thể dục đều đặn mang lại nhiều cải thiện rõ rệt cho sức khỏe sinh viên.' },
                { id: 2, sentenceEn: 'The instructions were explained clearly so everyone understood.', sentenceVi: 'Hướng dẫn được giải thích rõ ràng để mọi người đều hiểu.' }
            ],
            questions: [
                { q: 'Regular practice will lead to a noticeable _______ in your speaking fluency. (IMPROVE)', options: ['A. improve', 'B. improvement', 'C. improved', 'D. improving'], ans: 'B. improvement', explain: 'Sau mạo từ "a" và tính từ "noticeable" cần một Danh từ -> improvement.' },
                { q: 'She answered all interview questions _______ and politely. (CONFIDENT)', options: ['A. confident', 'B. confidence', 'C. confidently', 'D. confide'], ans: 'C. confidently', explain: 'Động từ thường "answered" đi kèm trạng từ song hành với "politely" -> confidently.' },
                { q: 'Smoking in crowded classrooms is strictly _______. (LEGAL)', options: ['A. legal', 'B. illegal', 'C. legally', 'D. legality'], ans: 'B. illegal', explain: 'Sau "is strictly" cần Tính từ; ngữ cảnh cấm hút thuốc chọn nghĩa phủ định -> illegal.' },
                { q: 'Every _______ in our company receives full health insurance. (EMPLOY)', options: ['A. employ', 'B. employee', 'C. employment', 'D. employer'], ans: 'B. employee', explain: 'Ngữ cảnh người nhận bảo hiểm từ công ty là nhân viên -> employee.' },
                { q: 'Listening to English podcasts daily is very _______ for beginners. (HELP)', options: ['A. help', 'B. helpful', 'C. helpfully', 'D. helpless'], ans: 'B. helpful', explain: 'Sau "is very" cần Tính từ mang nghĩa tích cực "hữu ích" -> helpful.' },
                { q: 'The city plans to _______ the main road next summer. (WIDE)', options: ['A. wide', 'B. widely', 'C. widen', 'D. width'], ans: 'C. widen', explain: 'Sau "plans to" cần một Động từ nguyên mẫu -> widen (mở rộng).' },
                { q: 'He felt deeply _______ when his team lost the final match. (DISAPPOINT)', options: ['A. disappoint', 'B. disappointing', 'C. disappointed', 'D. disappointment'], ans: 'C. disappointed', explain: 'Sau linking verb "felt" diễn tả cảm xúc của người ("He") -> disappointed.' },
                { q: 'Air _______ has become an urgent issue in big cities. (POLLUTE)', options: ['A. pollute', 'B. pollution', 'C. polluted', 'D. polluting'], ans: 'B. pollution', explain: 'Cụm danh từ chủ ngữ "Air pollution" (ô nhiễm không khí) -> pollution.' },
                { q: 'Our neighborhood is quiet, clean, and very _______. (FRIEND)', options: ['A. friend', 'B. friendly', 'C. friendship', 'D. unfriendly'], ans: 'B. friendly', explain: 'Song hành sau "is" cùng "quiet, clean" cần tính từ tích cực -> friendly.' },
                { q: 'Please read the safety rules _______ before operating this machine. (CARE)', options: ['A. careful', 'B. careless', 'C. carefully', 'D. carefulness'], ans: 'C. carefully', explain: 'Cần trạng từ bổ nghĩa cho động từ "read" -> carefully.' }
            ]
        },
        {
            slug: 'phrasal-verbs',
            aliases: ['cum-dong-tu'],
            categorySlug: 'verb-forms-and-passive',
            title: 'Cụm động từ thiết yếu (Phrasal Verbs)',
            targetTags: ['VSTEP', 'TOEIC'],
            level: '600+',
            description: 'Nắm trọn cách dùng Cụm động từ tách được / không tách được, quy tắc vị trí đại từ "it/them" và hơn 20 Phrasal Verbs xuất hiện thường xuyên nhất.',
            goldenRule: {
                title: 'Quy tắc vàng Cụm động từ:',
                formulas: ['V + N + adv  =  V + adv + N', 'V + it/them + adv (KHÔNG để cuối)'],
                note: 'Nghĩa cụm động từ thường mang nghĩa ẩn dụ khác hẳn động từ gốc (put off = hoãn, call off = hủy).'
            },
            quickTips: [
                'Tân ngữ là it/them/her/him BẮT BUỘC đặt giữa cụm tách được ("put it off")',
                'put off = hoãn; call off = hủy; carry out = tiến hành; look up = tra cứu',
                'run out of = cạn kiệt; get over = vượt qua; turn down = từ chối'
            ],
            mascotTip: 'Sợi Mây mách: Học Phrasal Verbs theo cặp trái nghĩa (turn on/off, put on/take off) nhớ nhanh gấp 3 lần!',
            mentalModel: {
                flowSteps: [
                    { step: 1, label: 'Đọc ngữ cảnh', action: 'Hiểu ý nghĩa câu (hoãn, hủy, từ chối, tra cứu, chăm sóc...)' },
                    { step: 2, label: 'Kiểm loại cụm', action: 'Xem tân ngữ là danh từ hay đại từ (it/them) để đặt đúng chỗ' },
                    { step: 3, label: 'Chốt giới từ', action: 'Phân biệt nhanh các tiểu từ hay nhầm như look after vs look for vs look up' }
                ],
                explanation: 'Cụm động từ là linh hồn của tiếng Anh giao tiếp tự nhiên và bài đọc VSTEP/TOEIC.'
            },
            quickFormulas: [
                { id: 'pv1', formula: 'look forward to + V-ing' },
                { id: 'pv2', formula: 'give up / put off + V-ing / N' }
            ],
            usageComparison: {
                leftBox: {
                    title: 'Nhóm Cụm Động từ với LOOK / TURN / PUT',
                    items: ['look after (chăm sóc) ≠ look for (tìm) ≠ look up (tra từ)', 'turn on/off (bật/tắt), turn up (xuất hiện), turn down (từ chối)', 'put on (mặc), put off (hoãn), put out (dập tắt lửa)'],
                    note: 'look forward to + V-ing (mong đợi)'
                },
                rightBox: {
                    title: 'Nhóm Cụm Động từ với TAKE / GIVE / RUN',
                    items: ['take off (cất cánh / cởi ra) ≠ put on (mặc)', 'give up (từ bỏ), give away (tặng), carry out (tiến hành)', 'run out of (hết sạch), run into (tình cờ gặp)'],
                    note: 'Với đại từ "it/them": take it off, give it up, turn them down'
                }
            },
            traps: [
                { id: 1, title: 'Bẫy đặt đại từ tân ngữ ra sau tiểu từ', explanation: 'Với cụm động từ tách được, nếu tân ngữ là đại từ (it, them, me, you) thì PHẢI chen vào giữa.', wrongExample: 'Don\'t throw away it; we can reuse it.', rightExample: 'Don\'t throw it away; we can reuse it.' },
                { id: 2, title: 'Bẫy "look forward to + V_inf"', explanation: 'Chữ "to" trong "look forward to" là giới từ, không phải to-infinitive, nên theo sau phải là V-ing.', wrongExample: 'I look forward to meet you soon.', rightExample: 'I look forward to meeting you soon.' }
            ],
            examples: [
                { id: 1, sentenceEn: 'We had to put off our picnic until Sunday because of the rain.', sentenceVi: 'Chúng tôi đành phải hoãn buổi dã ngoại tới Chủ nhật vì trời mưa.' },
                { id: 2, sentenceEn: 'Could you please look after my cat while I am away?', sentenceVi: 'Bạn trông giúp con mèo của tôi lúc tôi đi vắng được không?' }
            ],
            questions: [
                { q: 'Due to the storm, the outdoor concert was _______ until next week.', options: ['A. put off', 'B. put on', 'C. taken off', 'D. turned up'], ans: 'A. put off', explain: '"put off" = hoãn lại đến thời điểm khác ("until next week"); "put on" là mặc, "turn up" là xuất hiện.' },
                { q: 'If you don\'t know the meaning of this word, _______ in the dictionary.', options: ['A. look up it', 'B. look it up', 'C. look for it', 'D. look it after'], ans: 'B. look it up', explain: '"look up" = tra cứu từ; với đại từ "it", bắt buộc đặt giữa cụm -> look it up.' },
                { q: 'Could you _______ my little sister while I go to the supermarket?', options: ['A. look for', 'B. look up', 'C. look after', 'D. look at'], ans: 'C. look after', explain: '"look after" = chăm sóc, trông nom; "look for" = tìm kiếm.' },
                { q: 'We have _______ coffee, so I need to buy another pack.', options: ['A. run out of', 'B. run into', 'C. carried out', 'D. given up'], ans: 'A. run out of', explain: '"run out of" = cạn kiệt, dùng hết sạch cái gì.' },
                { q: 'She _______ the job offer because the office was too far from home.', options: ['A. turned on', 'B. turned up', 'C. turned down', 'D. turned off'], ans: 'C. turned down', explain: '"turn down" = từ chối (một lời đề nghị/lời mời).' },
                { q: 'The doctor advised my uncle to _______ smoking for his health.', options: ['A. give up', 'B. give in', 'C. call off', 'D. bring up'], ans: 'A. give up', explain: '"give up + V-ing" = từ bỏ một thói quen.' },
                { q: 'The flight to Ho Chi Minh City will _______ in twenty minutes.', options: ['A. put on', 'B. take off', 'C. get over', 'D. break down'], ans: 'B. take off', explain: '"take off" nghĩa cho máy bay là cất cánh.' },
                { q: 'Our research group will _______ a survey among 200 freshmen.', options: ['A. carry out', 'B. call off', 'C. go off', 'D. put out'], ans: 'A. carry out', explain: '"carry out a survey" = tiến hành một cuộc khảo sát.' },
                { q: 'While walking near the library, I _______ my high school classmate.', options: ['A. ran out of', 'B. ran into', 'C. took over', 'D. looked after'], ans: 'B. ran into', explain: '"run into someone" = tình cờ gặp lại ai đó.' },
                { q: 'I really look forward to _______ your presentation on Friday.', options: ['A. watch', 'B. watching', 'C. watched', 'D. be watching'], ans: 'B. watching', explain: 'Sau "look forward to" luôn dùng Danh động từ (V-ing).' }
            ]
        },
        {
            slug: 'wish-if-only-would-rather',
            aliases: ['cau-uoc-wish-would-rather'],
            categorySlug: 'comparisons-and-conditionals',
            title: 'Câu ước (Wish / If only) & Cấu trúc Would rather',
            targetTags: ['VSTEP', 'TOEIC'],
            level: '600+',
            description: 'Làm chủ 3 loại câu ước Hiện tại - Quá khứ - Tương lai với Wish/If only và các cấu trúc lùi thì bắt buộc: Would rather, It\'s high time, As if/As though.',
            goldenRule: {
                title: 'Quy tắc vàng Câu ước & Lùi thì giả định:',
                formulas: ['Ước Hiện tại: wish + S + V2/ed (were)', 'Ước Quá khứ: wish + S + had + V3/ed', 'It\'s high time + S + V2/ed'],
                note: 'Điều ước trái thực tế luôn phải LÙI THÌ; cùng chủ ngữ "I wish I..." dùng "could", KHÔNG dùng "would".'
            },
            quickTips: [
                'Tiếc chuyện ĐÃ QUA → had + V3/ed; ước HIỆN TẠI → V2/ed (were)',
                '"It\'s high time + S + V2/ed" dù nói về hiện tại vẫn chia quá khứ đơn',
                '"would rather + V_bare" (1 người) ≠ "would rather + S2 + V2/ed" (2 người)'
            ],
            mascotTip: 'Sợi Mây nhắc: Câu có "last night / yesterday" sau wish là 100% chia "had + V3/ed" nhé!',
            mentalModel: {
                flowSteps: [
                    { step: 1, label: 'Xác định mốc ước', action: 'Người nói đang ước cho Quá khứ, Hiện tại hay Tương lai?' },
                    { step: 2, label: 'Kiểm chủ ngữ', action: 'Xem chủ ngữ 2 vế giống hay khác nhau (tránh sai "I wish I would")' },
                    { step: 3, label: 'Lùi đúng thì', action: 'Hiện tại → V2/were; Quá khứ → had V3; Tương lai (khác S) → would V' }
                ],
                explanation: 'Nắm quy tắc lùi một bậc thời gian là phân biệt rạch ròi mọi câu Wish, Would rather và It\'s time.'
            },
            quickFormulas: [
                { id: 'ws1', formula: 'Wish (hiện tại): S + V2/ed (were)' },
                { id: 'ws2', formula: 'Wish (quá khứ): S + had + V3/ed' },
                { id: 'ws3', formula: 'It\'s high time + S + V2/ed' }
            ],
            usageComparison: {
                leftBox: {
                    title: 'Wish / If only (3 mốc thời gian)',
                    items: ['Tương lai (mong người khác/trời đổi): would/could + V', 'Hiện tại (trái sự thật ngay lúc này): V2/ed (were / could V)', 'Quá khứ (ân hận việc đã rồi): had + V3/ed'],
                    note: 'If only diễn tả cảm xúc tiếc nuối/ao ước mạnh hơn Wish'
                },
                rightBox: {
                    title: 'Would rather & It\'s high time & As if',
                    items: ['would rather + V_bare + than + V_bare (tự mình thích hơn)', 'would rather + S2 + V2/ed (muốn người khác làm)', 'It\'s (high/about) time + S + V2/ed (đã đến lúc phải...)'],
                    note: 'As if / As though + V2/ed hoặc had V3/ed khi chỉ sự giả định không thật'
                }
            },
            traps: [
                { id: 1, title: 'Bẫy cùng chủ ngữ dùng "would" sau Wish', explanation: 'Không thể dùng "would" khi chủ ngữ sau "wish" trùng với chủ ngữ trước "wish"; phải thay bằng "could".', wrongExample: 'I wish I would speak English as well as my sister.', rightExample: 'I wish I could speak English as well as my sister.' },
                { id: 2, title: 'Bẫy thấy "now/today" lại chia hiện tại sau It\'s time', explanation: '"It\'s high time + S + V..." tuy nói việc cần làm ngay bây giờ nhưng bắt buộc chia Quá khứ đơn (V2/ed), hoặc dùng "It\'s time for sb to V".', wrongExample: 'It is high time we go home.', rightExample: 'It is high time we went home.' }
            ],
            examples: [
                { id: 1, sentenceEn: 'I wish it would stop raining so we could go cycling.', sentenceVi: 'Ước gì trời ngừng mưa để chúng ta đi đạp xe được.' },
                { id: 2, sentenceEn: 'Nam wishes he had studied harder for the entrance exam.', sentenceVi: 'Nam ước gì năm ngoái bạn ấy học chăm hơn cho kỳ thi đại học.' }
            ],
            questions: [
                { q: 'I wish I _______ how to play the guitar right now.', options: ['A. know', 'B. knew', 'C. will know', 'D. have known'], ans: 'B. knew', explain: 'Ước về khả năng hiện tại không có thật ("right now") phải lùi về Quá khứ đơn -> knew.' },
                { q: 'If only I _______ my umbrella before leaving home this morning.', options: ['A. didn\'t forget', 'B. wouldn\'t forget', 'C. hadn\'t forgotten', 'D. haven\'t forgotten'], ans: 'C. hadn\'t forgotten', explain: 'Tiếc nuối sự việc đã xảy ra sáng nay (quá khứ) -> dùng Quá khứ hoàn thành (hadn\'t forgotten).' },
                { q: 'I wish I _______ attend your graduation ceremony next week.', options: ['A. would', 'B. can', 'C. could', 'D. will'], ans: 'C. could', explain: 'Hai vế cùng chủ ngữ "I", không dùng "would" mà phải dùng "could".' },
                { q: 'It is high time the students _______ preparing for their final presentation.', options: ['A. start', 'B. started', 'C. will start', 'D. starting'], ans: 'B. started', explain: 'Sau "It is high time + S" bắt buộc chia Quá khứ đơn (V2/ed) -> started.' },
                { q: 'I would rather you _______ anyone else about our secret plan.', options: ['A. don\'t tell', 'B. didn\'t tell', 'C. not to tell', 'D. wouldn\'t tell'], ans: 'B. didn\'t tell', explain: 'Cấu trúc "would rather + S2" (2 chủ ngữ khác nhau) lùi về Quá khứ đơn phủ định -> didn\'t tell.' },
                { q: 'My sister wishes her noisy neighbors _______ playing loud music at night.', options: ['A. stopped', 'B. would stop', 'C. will stop', 'D. stop'], ans: 'B. would stop', explain: 'Mong muốn người khác ("neighbors" — khác chủ ngữ) thay đổi hành động -> would stop.' },
                { q: 'She talks about Da Lat as if she _______ there for ten years, though she only visited once.', options: ['A. lives', 'B. has lived', 'C. had lived', 'D. will live'], ans: 'C. had lived', explain: '"as if" giả định điều không thật so với thực tế đã qua (she only visited once) -> had lived.' },
                { q: 'Today is my day off, so I would rather _______ at home and read a novel.', options: ['A. stay', 'B. stayed', 'C. to stay', 'D. staying'], ans: 'A. stay', explain: 'Cùng một chủ ngữ ("I") nên dùng "would rather + V nguyên mẫu không to" -> stay.' },
                { q: 'If only my hometown _______ nearer to my university.', options: ['A. is', 'B. will be', 'C. were', 'D. has been'], ans: 'C. were', explain: 'Ước điều không thật ở hiện tại với động từ to be dùng "were" cho mọi ngôi.' },
                { q: 'Do you ever wish you _______ born in a coastal city?', options: ['A. were', 'B. have been', 'C. had been', 'D. are'], ans: 'C. had been', explain: 'Việc sinh ra là sự kiện quá khứ trái giả định -> quá khứ hoàn thành bị động "had been".' }
            ]
        }
    ];

    function buildTheoryEntryFromTopic(topic, ped) {
        const sections = [];
        const formulas = (topic.goldenRule && Array.isArray(topic.goldenRule.formulas) ? topic.goldenRule.formulas : [])
            .map((f, idx) => ({
                title: idx === 0 ? (topic.goldenRule.title || 'Công thức cốt lõi') : `Mẫu công thức ${idx + 1}`,
                formula: f,
                note: idx === 0 ? (topic.goldenRule.note || '') : ''
            }));
        if (formulas.length) {
            sections.push({
                heading: '1. Bảng công thức & Bản chất cốt lõi',
                type: 'formula',
                items: formulas
            });
        }
        if (ped && Array.isArray(ped.classifications) && ped.classifications.length) {
            sections.push({
                heading: '2. Phân loại chi tiết & Ví dụ Anh–Việt',
                type: 'signals',
                items: ped.classifications.map(c => {
                    const ex = (c.examples && c.examples[0]) ? ` (Ví dụ: "${c.examples[0].en}" — ${c.examples[0].vi})` : '';
                    return `${c.title}: ${c.detail.replace(/\n/g, ' ')}${ex}`;
                })
            });
        }
        const trapItems = [];
        if (ped && Array.isArray(ped.vnNotes)) trapItems.push(...ped.vnNotes);
        if (Array.isArray(topic.traps)) {
            topic.traps.forEach(tr => trapItems.push(`${tr.title}: ${tr.explanation}`));
        }
        if (trapItems.length) {
            sections.push({
                heading: '3. Lưu ý ngoại lệ & Bẫy người Việt hay sai',
                type: 'traps',
                items: trapItems.slice(0, 5)
            });
        }
        if (Array.isArray(topic.quickTips) && topic.quickTips.length) {
            sections.push({
                heading: '4. Mẹo nhớ nhanh',
                type: 'shortcut',
                items: topic.quickTips
            });
        }
        const firstQ = Array.isArray(topic.questions) && topic.questions[0];
        if (firstQ) {
            const opts = Array.isArray(firstQ.options)
                ? firstQ.options.map(o => typeof o === 'string' ? o : `${o.key}. ${o.text}`)
                : [];
            sections.push({
                heading: '5. Ví dụ thực hành minh họa',
                type: 'example',
                q: firstQ.questionText || firstQ.q || '',
                options: opts,
                ans: firstQ.ans || firstQ.correctAnswer || 'A',
                explain: firstQ.explain || (firstQ.reasoning && firstQ.reasoning.step1_slotAnalysis) || ''
            });
        }
        return {
            isSynthesized: true,
            badge: `${topic.level || '0-500'} · CHUẨN NỀN TẢNG VIỆT`,
            title: topic.title,
            overview: (ped && ped.coreConcept) || topic.description || '',
            sections
        };
    }

    const FILL_BLANK_BANK = {
        'Các thì hiện tại': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'CHIA ĐỘNG TỪ TRONG NGOẶC (HIỆN TẠI ĐƠN HOẶC HIỆN TẠI TIẾP DIỄN)',
                q: 'Look! It _______ (rain) heavily outside, so take an umbrella with you.',
                ans: 'is raining',
                acceptedAnswers: ['is raining', "'s raining"],
                explain: 'Từ cảm thán "Look!" báo hiệu hành động đang xảy ra ngay tại thời điểm nói -> Hiện tại tiếp diễn "is raining".'
            },
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'CHIA ĐỘNG TỪ TRONG NGOẶC (HỘI THOẠI NGỮ CẢNH)',
                q: 'Normally I finish school at 5 p.m., but this week I _______ (work) until six on a group project.',
                ans: 'am working',
                acceptedAnswers: ['am working', "'m working"],
                explain: 'Lịch hàng ngày chia Hiện tại đơn, nhưng "this week" diễn tả sự thay đổi tạm thời quanh hiện tại -> "am working".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHIA ĐỘNG TỪ TRONG NGOẶC (ĐỘNG TỪ TRẠNG THÁI)',
                q: 'This biology textbook _______ (contain) twelve chapters and clear diagrams.',
                ans: 'contains',
                acceptedAnswers: ['contains'],
                explain: '"contain" (chứa đựng) là động từ chỉ trạng thái, KHÔNG chia ở thì tiếp diễn; chủ ngữ số ít "textbook" -> "contains".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHIA ĐỘNG TỪ TRONG NGOẶC (THỂ PHỦ ĐỊNH)',
                q: 'Wait a minute! I _______ (not / know) the password to the library Wi-Fi.',
                ans: "don't know",
                acceptedAnswers: ["don't know", 'do not know'],
                explain: '"know" là stative verb (trạng thái nhận thức) không chia -ing, phủ định với I dùng "don\'t know" / "do not know".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHIA ĐỘNG TỪ TRONG NGOẶC (LỊCH TRÌNH CỐ ĐỊNH)',
                q: 'According to the schedule, the first bus to Da Lat _______ (leave) at 6:00 tomorrow morning.',
                ans: 'leaves',
                acceptedAnswers: ['leaves'],
                explain: 'Lịch trình tàu xe công cộng chạy cố định luôn dùng Hiện tại đơn ngay cả khi có "tomorrow morning" -> "leaves".'
            }
        ],
        'Các thì quá khứ': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'CHIA ĐỘNG TỪ TRONG NGOẶC (QUÁ KHỨ ĐƠN)',
                q: 'Did your older brother _______ (go) to Ho Chi Minh City by train yesterday?',
                ans: 'go',
                acceptedAnswers: ['go'],
                explain: 'Trong câu hỏi Quá khứ đơn đã mượn trợ động từ "Did" ở đầu câu, động từ chính phải trả về nguyên mẫu "go".'
            },
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'CHIA ĐỘNG TỪ TRONG NGOẶC (CẮT NGANG QUÁ KHỨ)',
                q: 'I _______ (walk) home from the library when it suddenly started to rain.',
                ans: 'was walking',
                acceptedAnswers: ['was walking'],
                explain: 'Hành động đang kéo dài làm nền trước khi việc khác xen vào ("when it started") dùng Quá khứ tiếp diễn "was walking".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHIA CẤU TRÚC USED TO / BE USED TO',
                q: 'Before moving to Hanoi, Lan _______ (used / live) in a peaceful village near Hue.',
                ans: 'used to live',
                acceptedAnswers: ['used to live'],
                explain: 'Thói quen/nơi ở từng có trong quá khứ nay đã thay đổi dùng "used to + V_inf" -> "used to live".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHIA ĐỘNG TỪ TRONG NGOẶC (BE USED TO + V-ING)',
                q: 'At first night shifts were tough, but now he is used to _______ (sleep) during the day.',
                ans: 'sleeping',
                acceptedAnswers: ['sleeping'],
                explain: 'Sau "be used to" (đã quen với) là giới từ "to" nên động từ chia dạng Danh động từ V-ing -> "sleeping".'
            }
        ],
        'Các thì hoàn thành': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'CHIA ĐỘNG TỪ TRONG NGOẶC (HIỆN TẠI HOÀN THÀNH)',
                q: 'This is the second time I _______ (visit) the Imperial Citadel of Hue.',
                ans: 'have visited',
                acceptedAnswers: ['have visited', "'ve visited"],
                explain: 'Cấu trúc "This is the first/second time + S + have/has + V3/ed" -> "have visited".'
            },
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'ĐIỀN SINCE HOẶC FOR VÀO CHỖ TRỐNG',
                q: 'My uncle has taught mathematics at this high school _______ nearly fifteen years.',
                ans: 'for',
                acceptedAnswers: ['for'],
                explain: '"nearly fifteen years" là khoảng thời gian (duration) nên dùng "for", không dùng "since".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHIA ĐỘNG TỪ TRONG NGOẶC (QUÁ KHỨ HOÀN THÀNH)',
                q: 'By the time we reached the bus station, the last coach _______ (already / leave).',
                ans: 'had already left',
                acceptedAnswers: ['had already left', 'had left'],
                explain: 'Hành động xảy ra hoàn tất TRƯỚC một mốc quá khứ ("reached") dùng Quá khứ hoàn thành -> "had already left".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'PHÂN BIỆT BEEN TO VS GONE TO',
                q: 'Mai isn\'t in her room right now; she has _______ (go) to the bookstore across the street.',
                ans: 'gone',
                acceptedAnswers: ['gone'],
                explain: '"isn\'t here right now" chứng tỏ người đó đã đi và HIỆN VẪN ĐANG Ở ĐÓ chưa về -> dùng "gone" ("been" là đã đi rồi về).'
            }
        ],
        'Sự phối hợp thì (Sequence of Tenses)': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'CHIA ĐỘNG TỪ PHỐI HỢP THÌ',
                q: 'Mr. Binh has made steady progress in English since he _______ (join) the speaking club.',
                ans: 'joined',
                acceptedAnswers: ['joined'],
                explain: 'Sau "since + S + V", mệnh đề mốc thời gian bắt đầu trong quá khứ luôn chia Quá khứ đơn -> "joined".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHIA ĐỘNG TỪ TRONG MỆNH ĐỀ THỜI GIAN',
                q: 'Please send me a text message as soon as you _______ (arrive) at Noi Bai Airport tonight.',
                ans: 'arrive',
                acceptedAnswers: ['arrive'],
                explain: 'Trong mệnh đề trạng ngữ thời gian mở đầu bằng "as soon as / when / until", KHÔNG dùng "will" mà lùi về Hiện tại đơn -> "arrive".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'HOÀN THÀNH CÂU ĐẢO NGỮ HARDLY ... WHEN',
                q: 'Hardly _______ we opened our umbrellas when the sudden shower stopped.',
                ans: 'had',
                acceptedAnswers: ['had'],
                explain: 'Cấu trúc "Hardly + had + S + V3/ed + when + S + V2/ed" (vừa mới ... thì ...).'
            }
        ],
        'Quy tắc thêm đuôi -s/-es/-ed/-ing & Phát âm đuôi': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'GÕ DẠNG ĐÚNG CỦA ĐỘNG TỪ (-ED)',
                q: 'Gõ dạng quá khứ V-ed đúng chính tả của động từ "visit": _______',
                ans: 'visited',
                acceptedAnswers: ['visited'],
                explain: '"VI-sit" nhấn trọng âm ở âm đầu nên KHÔNG gấp đôi phụ âm t -> "visited".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'GÕ DẠNG ĐÚNG CỦA ĐỘNG TỪ (-ING HOẶC -ED)',
                q: 'Gõ dạng V-ing đúng chính tả của động từ "lie" (nằm/nói dối): _______',
                ans: 'lying',
                acceptedAnswers: ['lying'],
                explain: 'Động từ tận cùng "-ie" (die, lie, tie) đổi "-ie" thành "-y" trước khi thêm "-ing" -> "lying".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'GÕ DẠNG ĐÚNG CỦA ĐỘNG TỪ (-ED)',
                q: 'Gõ dạng quá khứ V-ed đúng chính tả của động từ "prefer": _______',
                ans: 'preferred',
                acceptedAnswers: ['preferred'],
                explain: '"pre-FER" là động từ 2 âm tiết nhấn âm 2, kết thúc bằng 1 nguyên âm + 1 phụ âm nên gấp đôi r -> "preferred".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'GÕ DẠNG ĐÚNG CỦA ĐỘNG TỪ (-ED)',
                q: 'Gõ dạng quá khứ V-ed đúng chính tả của động từ "fix": _______',
                ans: 'fixed',
                acceptedAnswers: ['fixed'],
                explain: 'Không bao giờ gấp đôi 3 phụ âm cuối w, x, y khi thêm -ed/-ing -> "fixed".'
            }
        ],
        'Danh từ (Nouns) & Cụm danh từ': [
            {
                type: 'fill_blank',
                instruction: 'CHIA ĐỘNG TỪ TO BE (IS HOẶC ARE) CHO DANH TỪ ĐẶC BIỆT',
                q: 'The good news about the scholarship results _______ (be) announced on the school board today.',
                ans: 'is',
                acceptedAnswers: ['is'],
                explain: '"news" tuy tận cùng có -s nhưng là Danh từ KHÔNG đếm được số ít -> luôn chia "is".'
            },
            {
                type: 'fill_blank',
                instruction: 'ĐIỀN TỪ ĐO LƯỜNG PHÙ HỢP (PIECE / LOAF / BOWL)',
                q: 'Can you give me one useful _______ of advice before my first job interview?',
                ans: 'piece',
                acceptedAnswers: ['piece'],
                explain: '"advice" là danh từ không đếm được; muốn đếm phải dùng cụm "a piece of advice".'
            },
            {
                type: 'fill_blank',
                instruction: 'CHIA ĐỘNG TỪ TO BE (IS HOẶC ARE) CHO DANH TỪ TẬP HỢP',
                q: 'Look outside! The police _______ (be) questioning the driver near the crossroads.',
                ans: 'are',
                acceptedAnswers: ['are'],
                explain: '"police", "cattle", "people" tuy không có -s nhưng luôn đóng vai trò danh từ SỐ NHIỀU -> "are".'
            },
            {
                type: 'fill_blank',
                instruction: 'VIẾT DẠNG ĐÚNG CỦA DANH TỪ ĐỒ UỐNG',
                q: 'Waiter, could we order two iced _______ (coffee) and a slice of lemon cake?',
                ans: 'coffees',
                acceptedAnswers: ['coffees'],
                explain: '"coffee" thông thường không đếm được, nhưng khi mang nghĩa "hai ly cà phê" gọi ở quán được đếm số nhiều -> "coffees".'
            }
        ],
        'Mạo từ (A, An, The) & Lượng từ': [
            {
                type: 'fill_blank',
                instruction: 'ĐIỀN MẠO TỪ (A, AN, THE) HOẶC × NẾU KHÔNG CẦN MẠO TỪ',
                q: 'Minh is _______ honest student who always returns lost items.',
                ans: 'an',
                acceptedAnswers: ['an'],
                explain: '"honest" bắt đầu bằng âm "h" câm (/ˈɒnɪst/, âm nguyên âm) nên phải dùng mạo từ "an".'
            },
            {
                type: 'fill_blank',
                instruction: 'ĐIỀN MẠO TỪ (A, AN, THE) HOẶC × NẾU KHÔNG CẦN MẠO TỪ',
                q: 'After finishing high school, she plans to study engineering at _______ university in Danang.',
                ans: 'a',
                acceptedAnswers: ['a'],
                explain: '"university" viết bằng chữ u nhưng phát âm bắt đầu bằng phụ âm /j/ (/ˌjuːnɪˈvɜːsəti/) nên dùng "a", không dùng "an".'
            },
            {
                type: 'fill_blank',
                instruction: 'ĐIỀN MẠO TỪ (A, AN, THE) HOẶC × NẾU KHÔNG CẦN MẠO TỪ',
                q: 'Most Vietnamese students play _______ badminton or football after afternoon classes.',
                ans: '×',
                acceptedAnswers: ['×', 'x', 'none'],
                explain: 'Trước tên các môn thể thao nói chung (badminton, football, chess) KHÔNG dùng mạo từ -> chọn ×.'
            },
            {
                type: 'fill_blank',
                instruction: 'ĐIỀN FEW / A FEW / LITTLE / A LITTLE',
                q: 'We still have _______ milk left in the fridge, enough to make two cups of milk tea.',
                ans: 'a little',
                acceptedAnswers: ['a little'],
                explain: '"milk" không đếm được và ngữ cảnh đủ dùng tích cực ("enough to make...") -> dùng "a little".'
            },
            {
                type: 'fill_blank',
                instruction: 'ĐIỀN MẠO TỪ (A, AN, THE) HOẶC × NẾU KHÔNG CẦN MẠO TỪ',
                q: 'My younger brother practices playing _______ guitar every Sunday evening.',
                ans: 'the',
                acceptedAnswers: ['the'],
                explain: 'Trước tên các loại nhạc cụ (play the guitar / the piano / the flute) dùng mạo từ "the".'
            }
        ],
        'Cấu tạo từ & Hình thức của Từ (Word Forms)': [
            {
                type: 'fill_blank',
                instruction: 'CHIA DẠNG ĐÚNG CỦA TỪ TRONG NGOẶC (WORD FORM)',
                q: 'Regular reading leads to a noticeable _______ (IMPROVE) in your writing vocabulary.',
                ans: 'improvement',
                acceptedAnswers: ['improvement'],
                explain: 'Sau mạo từ "a" và tính từ "noticeable" cần một Danh từ -> "improvement".'
            },
            {
                type: 'fill_blank',
                instruction: 'CHIA DẠNG ĐÚNG CỦA TỪ TRONG NGOẶC (WORD FORM)',
                q: 'Please listen _______ (CARE) when the teacher explains how to solve this task.',
                ans: 'carefully',
                acceptedAnswers: ['carefully'],
                explain: 'Bổ nghĩa cho động từ thường "listen" cần một Trạng từ mang nghĩa cẩn thận -> "carefully".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHIA DẠNG ĐÚNG CỦA TỪ TRONG NGOẶC (WORD FORM)',
                q: 'Using a smartphone during an official exam is _______ (LEGAL) and strictly punished.',
                ans: 'illegal',
                acceptedAnswers: ['illegal'],
                explain: 'Sau "is" cần Tính từ; ngữ cảnh bị phạt nên chọn tiền tố phủ định il- + legal -> "illegal".'
            },
            {
                type: 'fill_blank',
                instruction: 'CHIA DẠNG ĐÚNG CỦA TỪ TRONG NGOẶC (WORD FORM)',
                q: 'Our team needs a more _______ (CREATE) design for the school science poster.',
                ans: 'creative',
                acceptedAnswers: ['creative'],
                explain: 'Đứng sau "more" và trước danh từ "design" cần một Tính từ -> "creative".'
            },
            {
                type: 'fill_blank',
                instruction: 'CHIA DẠNG ĐÚNG CỦA TỪ TRONG NGOẶC (WORD FORM)',
                q: 'Every new _______ (EMPLOY) receives two days of orientation training before starting work.',
                ans: 'employee',
                acceptedAnswers: ['employee'],
                explain: 'Hậu tố "-ee" chỉ người tiếp nhận đào tạo/làm việc cho công ty ("nhân viên") -> "employee".'
            }
        ],
        'Giới từ chỉ thời gian & nơi chốn (in, on, at, by)': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'ĐIỀN IN, ON, AT HOẶC × (NẾU KHÔNG CẦN GIỚI TỪ)',
                q: 'I haven\'t seen Linh for months. We last met _______ Tuesday afternoon.',
                ans: 'on',
                acceptedAnswers: ['on'],
                explain: 'Dù "afternoon" riêng lẻ dùng "in", nhưng hễ gắn Thứ ("Tuesday afternoon") thì đổi sang giới từ "on".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'ĐIỀN IN, ON, AT HOẶC × (NẾU KHÔNG CẦN GIỚI TỪ)',
                q: 'I\'m afraid I am busy _______ next Friday, so let\'s meet on Saturday instead.',
                ans: '×',
                acceptedAnswers: ['×', 'x', 'none'],
                explain: 'Trước "next / last / this / every / yesterday / tomorrow" KHÔNG dùng giới từ in/on/at -> điền ×.'
            },
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'ĐIỀN IN, ON, AT HOẶC × (NẾU KHÔNG CẦN GIỚI TỪ)',
                q: 'Vietnam celebrates National Teachers\' Day _______ November 20th every year.',
                ans: 'on',
                acceptedAnswers: ['on'],
                explain: 'Ngày tháng cụ thể ("November 20th") luôn dùng giới từ "on".'
            },
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'ĐIỀN IN, ON, AT HOẶC × (NẾU KHÔNG CẦN GIỚI TỪ)',
                q: 'Hurry up! The train is going to leave _______ ten minutes.',
                ans: 'in',
                acceptedAnswers: ['in'],
                explain: '"in + khoảng thời gian" diễn tả sau bao lâu nữa ở tương lai ("in ten minutes" = 10 phút nữa).'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'ĐIỀN AT HOẶC IN (ARRIVE AT VS ARRIVE IN)',
                q: 'Our flight arrived _______ Tan Son Nhat Airport right on schedule.',
                ans: 'at',
                acceptedAnswers: ['at'],
                explain: '"arrive at" dùng cho địa điểm nhỏ/cụ thể (airport, station, bus stop), còn "arrive in" dùng cho thành phố/quốc gia.'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'ĐIỀN BY HOẶC UNTIL',
                q: 'All students must submit their essays _______ 5 p.m. on Friday (deadline).',
                ans: 'by',
                acceptedAnswers: ['by'],
                explain: '"by + mốc giờ" nghĩa là chậm nhất trước mốc đó (hạn chót nộp bài); "until" nghĩa là hành động kéo dài liên tục tới mốc đó.'
            }
        ],
        'Câu bị động (Passive Voice)': [
            {
                type: 'fill_blank',
                instruction: 'CHIA DẠNG BỊ ĐỘNG ĐÚNG CỦA ĐỘNG TỪ TRONG NGOẶC',
                q: 'The campus library is noisy right now because the reading hall _______ (repair).',
                ans: 'is being repaired',
                acceptedAnswers: ['is being repaired'],
                explain: '"right now" chỉ hành động đang diễn ra ở thể bị động Hiện tại tiếp diễn -> "is being repaired".'
            },
            {
                type: 'fill_blank',
                instruction: 'CHIA ĐỘNG TỪ BỊ ĐỘNG ĐẶC BIỆT (MAKE + SB + TO V)',
                q: 'Because the lab was messy, the students were made _______ (clean) every desk before leaving.',
                ans: 'to clean',
                acceptedAnswers: ['to clean'],
                explain: 'Chủ động "make sb V_bare", nhưng khi chuyển sang bị động "be made" BẮT BUỘC phải trả "to" về -> "to clean".'
            },
            {
                type: 'fill_blank',
                instruction: 'CHIA NỘI ĐỘNG TỪ KHÔNG CÓ BỊ ĐỘNG',
                q: 'The traffic accident _______ (happen) near the school gate around 7 a.m. this morning.',
                ans: 'happened',
                acceptedAnswers: ['happened'],
                explain: '"happen / occur / appear / rise" là nội động từ không có tân ngữ nên TUYỆT ĐỐI không chia bị động ("was happened" là sai) -> "happened".'
            },
            {
                type: 'fill_blank',
                instruction: 'VIẾT LẠI VẾ BỊ ĐỘNG TƯỜNG THUẬT',
                q: 'People say he plays the piano well. -> He is said _______ the piano well.',
                ans: 'to play',
                acceptedAnswers: ['to play'],
                explain: 'Bị động kép ở cùng hiện tại dùng "S + is said + to + V_inf" -> "to play".'
            }
        ],
        'Sự hòa hợp Chủ ngữ & Động từ (S-V Agreement)': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'CHIA ĐỘNG TỪ VỚI ĐẠI TỪ BẤT ĐỊNH (EVERY / EACH)',
                q: 'Every student in this room _______ (need) a quiet place to review before the test.',
                ans: 'needs',
                acceptedAnswers: ['needs'],
                explain: '"Every / Each + N số ít" luôn đi với động từ chia số ít -> "needs".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHIA ĐỘNG TỪ TO BE (IS HOẶC ARE)',
                q: 'The number of university students joining volunteer clubs _______ (be) rising this semester.',
                ans: 'is',
                acceptedAnswers: ['is'],
                explain: '"The number of + N(s)" nhấn mạnh CON SỐ (danh từ lõi số ít) nên động từ chia "is".'
            },
            {
                type: 'fill_blank',
                instruction: 'CHIA ĐỘNG TỪ TO BE (IS HOẶC ARE)',
                q: 'A number of students in my class _______ (be) planning a trip to Da Lat next month.',
                ans: 'are',
                acceptedAnswers: ['are'],
                explain: '"A number of + N(s)" nghĩa là "nhiều..." (tương đương many) nên động từ chia số nhiều -> "are".'
            },
            {
                type: 'fill_blank',
                instruction: 'CHIA ĐỘNG TỪ TO BE (IS HOẶC ARE)',
                q: 'Neither the monitor nor his classmates _______ (be) available for the afternoon rehearsal.',
                ans: 'are',
                acceptedAnswers: ['are'],
                explain: 'Với cặp "Neither A nor B", động từ chia theo chủ ngữ đứng gần động từ hơn ("his classmates" số nhiều) -> "are".'
            },
            {
                type: 'fill_blank',
                instruction: 'CHIA ĐỘNG TỪ TO BE (IS HOẶC ARE)',
                q: 'Ms. Huong, along with two lab assistants, _______ (be) checking the microscope samples.',
                ans: 'is',
                acceptedAnswers: ['is'],
                explain: 'Chủ ngữ nối bằng "along with / together with / as well as" chia theo chủ ngữ ĐỨNG ĐẦU ("Ms. Huong") -> "is".'
            }
        ],
        'Động từ nguyên mẫu (To-Infinitive & Bare V)': [
            {
                type: 'fill_blank',
                instruction: 'CHIA DẠNG ĐỘNG TỪ (TO V, V NGUYÊN MẪU HOẶC V-ING)',
                q: 'You had better _______ (bring) a jacket; it gets chilly in the evening.',
                ans: 'bring',
                acceptedAnswers: ['bring'],
                explain: 'Sau cụm "had better / would rather" luôn dùng động từ nguyên mẫu KHÔNG "to" -> "bring".'
            },
            {
                type: 'fill_blank',
                instruction: 'CHIA DẠNG ĐỘNG TỪ ĐỔI NGHĨA (REMEMBER + TO V / V-ING)',
                q: 'Please remember _______ (turn off) all classroom lights before locking the door.',
                ans: 'to turn off',
                acceptedAnswers: ['to turn off'],
                explain: '"remember + to V" = nhớ việc CẦN PHẢI LÀM (chưa tắt đèn); "remember + V-ing" mới là nhớ việc đã làm rồi.'
            },
            {
                type: 'fill_blank',
                instruction: 'CHIA DẠNG ĐỘNG TỪ ĐỔI NGHĨA (STOP + TO V / V-ING)',
                q: 'We stopped _______ (take) some photos when we saw the sunrise over the sea.',
                ans: 'to take',
                acceptedAnswers: ['to take'],
                explain: '"stop + to V" = dừng (việc đang đi) ĐỂ làm việc khác ("take photos"); "stop + V-ing" là bỏ hẳn thói quen đó.'
            }
        ],
        'Danh động từ (Gerunds V-ing)': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'CHIA DẠNG ĐỘNG TỪ SAU SUGGEST',
                q: 'My roommate suggested _______ (cook) hotpot at home instead of eating out.',
                ans: 'cooking',
                acceptedAnswers: ['cooking'],
                explain: 'Sau "suggest" khi không có mệnh đề "that" phải dùng Danh động từ V-ing -> "cooking" (KHÔNG dùng "to cook").'
            },
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'CHIA DẠNG ĐỘNG TỪ SAU SPEND TIME',
                q: 'How much time do you spend _______ (practice) English pronunciation each evening?',
                ans: 'practicing',
                acceptedAnswers: ['practicing', 'practising'],
                explain: 'Cấu trúc "spend + time/money + (on) + V-ing" -> "practicing".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHIA DẠNG ĐỘNG TỪ SAU CỤM CÓ GIỚI TỪ "TO"',
                q: 'Many high school seniors look forward to _______ (hear) good news from their dream universities.',
                ans: 'hearing',
                acceptedAnswers: ['hearing'],
                explain: '"look forward to" kết thúc bằng giới từ "to" nên động từ sau nó phải chia V-ing -> "hearing".'
            }
        ],
        'Cụm động từ thiết yếu (Phrasal Verbs)': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'ĐIỀN CỤM ĐỘNG TỪ PHÙ HỢP (PUT OFF / LOOK AFTER / RUN OUT OF / TURN DOWN)',
                q: 'We have _______ sugar, so I can\'t make iced tea for the guests.',
                ans: 'run out of',
                acceptedAnswers: ['run out of'],
                explain: '"run out of + N" = cạn kiệt, dùng hết sạch cái gì.'
            },
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'ĐIỀN CỤM ĐỘNG TỪ PHÙ HỢP',
                q: 'Never _______ trying even when a grammar exercise looks tough at first.',
                ans: 'give up',
                acceptedAnswers: ['give up'],
                explain: '"give up + V-ing" = từ bỏ, bỏ cuộc.'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHÈN ĐẠI TỪ VÀO CỤM ĐỘNG TỪ TÁCH ĐƯỢC',
                q: 'These wet boots are muddy. Take _______ (they / off) outside the front door.',
                ans: 'them off',
                acceptedAnswers: ['them off'],
                explain: 'Tân ngữ là đại từ ("them") bắt buộc đứng GIỮA cụm động từ tách được, đồng thời đổi sang dạng tân ngữ "them" -> "them off".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'ĐIỀN GIỚI TỪ ĐÚNG CHO CỤM LOOK',
                q: 'If you are unsure how to pronounce an English word, look it _______ in a good dictionary.',
                ans: 'up',
                acceptedAnswers: ['up'],
                explain: '"look up" = tra cứu từ/thông tin trong từ điển hoặc sổ danh bạ.'
            }
        ],
        'Liên từ phụ thuộc (although, because, unless, once)': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'ĐIỀN TỪ NỐI PHÙ HỢP (IF VS UNLESS)',
                q: '_______ you practice speaking aloud, your mouth muscles won\'t get fluent naturally.',
                ans: 'Unless',
                acceptedAnswers: ['unless'],
                explain: '"Unless = If ... not" (Nếu bạn không luyện nói thành tiếng...). Vế sau phủ định tự nhiên khớp với "Unless".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'VIẾT LẠI CÂU ALTHOUGH → DESPITE (GIỮ NGUYÊN NGHĨA)',
                q: 'Although it rained heavily, the students walked to school. -> _______ the heavy rain, the students walked to school.',
                ans: 'Despite',
                acceptedAnswers: ['despite', 'in spite of'],
                explain: 'Sau chỗ trống là cụm danh từ "the heavy rain" (không có S+V) nên đổi từ "Although" sang giới từ "Despite" hoặc "In spite of".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'ĐIỀN TỪ NỐI PHÙ HỢP (BECAUSE VS BECAUSE OF)',
                q: 'The outdoor class was moved indoors _______ the sudden cold wind.',
                ans: 'because of',
                acceptedAnswers: ['because of', 'due to', 'owing to'],
                explain: 'Phía sau là cụm danh từ "the sudden cold wind" nên phải dùng giới từ ghép "because of / due to", không dùng "because".'
            }
        ],
        'Mệnh đề quan hệ (Who, Whom, Which, That, Whose)': [
            {
                type: 'fill_blank',
                instruction: 'ĐIỀN ĐẠI TỪ / TRẠNG TỪ QUAN HỆ PHÙ HỢP (WHO, WHICH, WHOSE, WHERE)',
                q: 'The bookstore _______ we bought those English grammar books has a quiet cafe upstairs.',
                ans: 'where',
                acceptedAnswers: ['where'],
                explain: 'Chỉ địa điểm mà hành động mua sách diễn ra BÊN TRONG đó ("we bought books there") -> dùng trạng từ quan hệ "where".'
            },
            {
                type: 'fill_blank',
                instruction: 'ĐIỀN ĐẠI TỪ / TRẠNG TỪ QUAN HỆ PHÙ HỢP (BẪY WHERE VS WHICH)',
                q: 'The coastal city _______ we visited during last summer break is Nha Trang.',
                ans: 'which',
                acceptedAnswers: ['which', 'that'],
                explain: 'Động từ "visited" cần tân ngữ trực tiếp (visited the city -> thiếu tân ngữ) nên dùng "which / that", KHÔNG dùng "where".'
            },
            {
                type: 'fill_blank',
                instruction: 'ĐIỀN ĐẠI TỪ QUAN HỆ SỞ HỮU',
                q: 'Do you know the freshman _______ backpack was left in lecture room B2?',
                ans: 'whose',
                acceptedAnswers: ['whose'],
                explain: 'Thay cho sở hữu ("the freshman\'s backpack") đứng trước danh từ "backpack" dùng đại từ quan hệ "whose".'
            },
            {
                type: 'fill_blank',
                instruction: 'ĐIỀN ĐẠI TỪ QUAN HỆ SAU DẤU PHẨY',
                q: 'Hoi An Ancient Town, _______ attracts millions of visitors yearly, is famous for lanterns.',
                ans: 'which',
                acceptedAnswers: ['which'],
                explain: 'Mệnh đề quan hệ không xác định (có dấu phẩy sau tên riêng chỉ nơi vật) CHỈ được dùng "which", CẤM dùng "that".'
            }
        ],
        'Câu điều kiện loại 1, 2, 3 & Hỗn hợp': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'CHIA ĐỘNG TỪ ĐIỀU KIỆN LOẠI 2 (TRÁI HIỆN TẠI)',
                q: 'If I _______ (be) you, I would read the theory notes carefully before guessing.',
                ans: 'were',
                acceptedAnswers: ['were'],
                explain: 'Trong câu điều kiện Loại 2 trang trọng ("If I were you"), động từ to be chia "were" cho tất cả các ngôi.'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHIA ĐỘNG TỪ ĐIỀU KIỆN LOẠI 3 (TRÁI QUÁ KHỨ)',
                q: 'If Minh had set two alarm clocks, he wouldn\'t _______ (miss) the 7 a.m. train yesterday.',
                ans: 'have missed',
                acceptedAnswers: ['have missed'],
                explain: 'Điều kiện Loại 3 trái với sự việc ngày hôm qua -> mệnh đề chính dùng "wouldn\'t + have + V3/ed" -> "have missed".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHIA ĐỘNG TỪ ĐIỀU KIỆN HỖN HỢP (QUÁ KHỨ → HIỆN TẠI)',
                q: 'If she had saved part of her salary last year, she _______ (have) enough money to travel now.',
                ans: 'would have',
                acceptedAnswers: ['would have'],
                explain: 'Giả thiết ở quá khứ ("had saved last year") kéo theo kết quả ở hiện tại ("now") -> Điều kiện hỗn hợp dùng "would have".'
            }
        ],
        'Câu ước (Wish / If only) & Cấu trúc Would rather': [
            {
                type: 'fill_blank',
                instruction: 'CHIA ĐỘNG TỪ TRONG NGOẶC SAU WISH',
                q: 'I live in a small dorm room. I wish my room _______ (be) more spacious.',
                ans: 'were',
                acceptedAnswers: ['were', 'was'],
                explain: 'Ao ước một tình trạng khác với thực tế hiện tại dùng quá khứ giả định "were" (hoặc "was" văn nói), KHÔNG dùng "would be".'
            },
            {
                type: 'fill_blank',
                instruction: 'CHIA ĐỘNG TỪ TRONG NGOẶC SAU WISH (CÙNG CHỦ NGỮ)',
                q: 'I wish I _______ (can) speak English as confidently as my mentor next year.',
                ans: 'could',
                acceptedAnswers: ['could'],
                explain: 'Hai vế cùng chủ ngữ "I" KHÔNG được dùng "would", mà lùi "can" thành "could".'
            },
            {
                type: 'fill_blank',
                instruction: 'CHIA ĐỘNG TỪ SAU IF ONLY (TIẾC QUÁ KHỨ)',
                q: 'If only we _______ (check) the weather forecast before riding to the beach yesterday.',
                ans: 'had checked',
                acceptedAnswers: ['had checked'],
                explain: 'Hối tiếc việc đã xảy ra ngày hôm qua -> sau "If only / wish" chia Quá khứ hoàn thành "had checked".'
            },
            {
                type: 'fill_blank',
                instruction: 'CHIA ĐỘNG TỪ SAU IT IS HIGH TIME',
                q: 'It is high time our class _______ (prepare) slides for next week\'s English presentation.',
                ans: 'prepared',
                acceptedAnswers: ['prepared'],
                explain: 'Sau "It is (high/about) time + S" bắt buộc lùi về Quá khứ đơn V2/ed -> "prepared".'
            },
            {
                type: 'fill_blank',
                instruction: 'CHIA ĐỘNG TỪ SAU WOULD RATHER (2 CHỦ NGỮ KHÁC NHAU)',
                q: 'I\'d rather you _______ (not / make) noise while I am taking the listening mock test.',
                ans: "didn't make",
                acceptedAnswers: ["didn't make", 'did not make'],
                explain: 'Cấu trúc "would rather + S2" (khác chủ ngữ với S1) lùi về Quá khứ đơn -> "didn\'t make / did not make".'
            }
        ],
        'Câu gián tiếp & Động từ tường thuật biến đổi': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'ĐIỀN TỪ CHUYỂN CÂU HỎI SANG GIÁN TIẾP',
                q: '"Where do you live?" Minh asked. -> Minh asked me where I _______.',
                ans: 'lived',
                acceptedAnswers: ['lived'],
                explain: 'Chuyển câu hỏi sang tường thuật: bỏ trợ động từ "do", giữ trật tự S + V và lùi thì Hiện tại đơn -> Quá khứ đơn "lived".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHIA ĐỘNG TỪ TƯỜNG THUẬT ĐẶC BIỆT',
                q: 'Mai apologized for _______ (arrive) fifteen minutes late for the study session.',
                ans: 'arriving',
                acceptedAnswers: ['arriving'],
                explain: '"apologize for + V-ing" (xin lỗi vì đã làm gì) -> "arriving".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHUYỂN CÂU MỆNH LỆNH SANG GIÁN TIẾP',
                q: '"Don\'t forget your student ID!" the proctor told us. -> The proctor reminded us _______ our student ID.',
                ans: 'not to forget',
                acceptedAnswers: ['not to forget'],
                explain: '"remind sb (not) to V": với mệnh lệnh phủ định "Don\'t forget", đặt "not" trước "to" -> "not to forget".'
            }
        ],
        'Các thì tương lai': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'CHIA THÌ TƯƠNG LAI GẦN HOẶC WILL',
                q: 'Look at those dark clouds! It _______ (rain) in a few minutes.',
                ans: 'is going to rain',
                acceptedAnswers: ['is going to rain', "'s going to rain"],
                explain: 'Dự đoán có dấu hiệu nhìn thấy rõ ở hiện tại ("dark clouds") dùng "be going to + V" -> "is going to rain".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHIA THÌ TƯƠNG LAI HOÀN THÀNH',
                q: 'By next Sunday evening, Nam _______ (finish) reading the whole grammar handbook.',
                ans: 'will have finished',
                acceptedAnswers: ['will have finished', "'ll have finished"],
                explain: '"By + mốc tương lai" ("By next Sunday evening") báo hiệu hành động hoàn tất trước mốc đó -> Tương lai hoàn thành "will have finished".'
            }
        ],
        'Đại từ (Pronouns: Phản thân, Sở hữu)': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'ĐIỀN ĐẠI TỪ SỞ HỮU PHÙ HỢP (MINE / YOURS / HERS / OURS)',
                q: 'I forgot my notebook at home today. Can I share _______ (you) for a moment?',
                ans: 'yours',
                acceptedAnswers: ['yours'],
                explain: 'Cần đại từ sở hữu thay cho cụm "your notebook" -> "yours" (KHÔNG thêm danh từ phía sau).'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'ĐIỀN ĐẠI TỪ PHẢN THÂN PHÙ HỢP',
                q: 'Make _______ (you) at home while I go to the kitchen to brew some tea.',
                ans: 'yourself',
                acceptedAnswers: ['yourself', 'yourselves'],
                explain: 'Thành ngữ mời khách thân mật: "Make yourself/yourselves at home" (Cứ tự nhiên như ở nhà).'
            }
        ],
        'Tính từ (Adjectives) & Đuôi -ing/-ed': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'CHỌN ĐUÔI -ING HOẶC -ED CHO ĐỘNG TỪ TRONG NGOẶC',
                q: 'Lan feels very _______ (tire) after walking three kilometers back from school.',
                ans: 'tired',
                acceptedAnswers: ['tired'],
                explain: 'Diễn tả CẢM XÚC của người ("Lan feels...") dùng tính từ đuôi -ed -> "tired".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHỌN ĐUÔI -ING HAY -ED CHO BẢN CHẤT SỰ VIỆC (BẪY NGƯỜI/VẬT)',
                q: 'Our new biology teacher is really _______ (interest); his stories keep the whole class awake.',
                ans: 'interesting',
                acceptedAnswers: ['interesting'],
                explain: 'Bẫy hay sai: chủ ngữ là người nhưng mang nghĩa TÍNH CHẤT gây hứng thú cho người khác -> dùng đuôi -ing "interesting".'
            }
        ],
        'Trạng từ (Adverbs) & Vị trí trạng từ': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'CHIA DẠNG TRẠNG TỪ TỪ TÍNH TỪ TRONG NGOẶC',
                q: 'Please speak _______ (slow) so everyone in the back row can follow clearly.',
                ans: 'slowly',
                acceptedAnswers: ['slowly'],
                explain: 'Bổ nghĩa cho động từ thường "speak" cần trạng từ chỉ cách thức -> "slowly".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'PHÂN BIỆT HARD VS HARDLY (BẪY TRẠNG TỪ ĐỒNG DẠNG)',
                q: 'Minh studied very _______ (hard / hardly) all week and passed the English test easily.',
                ans: 'hard',
                acceptedAnswers: ['hard'],
                explain: '"hard" vừa là tính từ vừa là trạng từ ("học chăm chỉ"); còn "hardly" mang nghĩa phủ định "hầu như không" (sai nghĩa).'
            }
        ],
        'Động từ khuyết thiếu (Modal Verbs)': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'ĐIỀN MUST / SHOULD / CAN',
                q: 'It is raining hard outside; you _______ (take) a raincoat so you don\'t catch a cold.',
                ans: 'should',
                acceptedAnswers: ['should', 'ought to'],
                explain: 'Khuyên nhủ hợp lý ("nên mang áo mưa") dùng động từ khuyết thiếu "should" (theo sau là V nguyên mẫu).'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'PHÂN BIỆT MUSTN\'T VS DON\'T HAVE TO',
                q: 'Tomorrow is Sunday, so students _______ (not / have to) wake up early for flag salute.',
                ans: "don't have to",
                acceptedAnswers: ["don't have to", 'do not have to', "needn't", 'need not'],
                explain: '"không cần thiết phải làm" (không bắt buộc) dùng "don\'t have to" hoặc "needn\'t", KHÔNG dùng "mustn\'t" (cấm đoán).'
            }
        ],
        'Giới từ nâng cao TOEIC (prior to, regarding, despite)': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'ĐIỀN GIỚI TỪ ĐỒNG NGHĨA BEFORE',
                q: 'Wash your hands thoroughly prior _______ eating dinner with the family.',
                ans: 'to',
                acceptedAnswers: ['to'],
                explain: 'Cụm giới từ cố định: "prior to + V-ing/N" = trước khi làm gì.'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'PHÂN BIỆT IN SPITE OF VS DESPITE',
                q: 'Despite _______ (have) a bad cold, Hoa still finished her class presentation.',
                ans: 'having',
                acceptedAnswers: ['having'],
                explain: 'Sau giới từ "Despite / In spite of" không dùng "of" thừa hay mệnh đề S+V, nếu có động từ phải chia V-ing -> "having".'
            }
        ],
        'Liên từ kết hợp & Tương quan (both...and, either...or)': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'HOÀN THÀNH CẶP LIÊN TỪ TƯƠNG QUAN',
                q: 'Both my sister _______ I enjoy drinking iced milk coffee in the morning.',
                ans: 'and',
                acceptedAnswers: ['and'],
                explain: 'Cặp liên từ song hành cố định: "Both A and B" (cả A và B), động từ chia số nhiều.'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'ĐIỀN TỪ ĐÚNG CẶP NEITHER ... NOR / NOT ONLY ... BUT ALSO',
                q: 'Neither Lan nor her friends _______ (be) late for school yesterday.',
                ans: 'were',
                acceptedAnswers: ['were'],
                explain: 'Với "Neither A nor B", động từ chia theo chủ ngữ gần nhất ("her friends" số nhiều) và mốc "yesterday" -> "were".'
            }
        ],
        'Rút gọn mệnh đề quan hệ (V-ing / V3-ed / To-V)': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'RÚT GỌN MỆNH ĐỀ QUAN HỆ CHỦ ĐỘNG (V-ING)',
                q: 'The boy _______ (sit) next to the library window is my cousin.',
                ans: 'sitting',
                acceptedAnswers: ['sitting'],
                explain: 'Cậu bé tự thực hiện hành động ngồi (chủ động "who is sitting") -> rút gọn còn V-ing "sitting".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'RÚT GỌN MỆNH ĐỀ QUAN HỆ BỊ ĐỘNG / SỐ THỨ TỰ',
                q: 'Do you like the banana cake _______ (make) by my grandmother yesterday?',
                ans: 'made',
                acceptedAnswers: ['made'],
                explain: 'Chiếc bánh được làm (bị động "which was made") -> rút gọn còn phân từ 2 V3/ed "made".'
            }
        ],
        'Mệnh đề danh ngữ (Noun Clauses: What, Whether)': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'ĐIỀN WHAT HOẶC THAT',
                q: 'I couldn\'t hear clearly _______ the English teacher just wrote on the board.',
                ans: 'what',
                acceptedAnswers: ['what'],
                explain: '"what" = cái điều mà (the thing that), làm tân ngữ cho "wrote" và cả cụm làm tân ngữ cho "hear".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'ĐIỀN WHETHER HOẶC IF (BẪY VỊ TRÍ ĐẦU CÂU / OR NOT)',
                q: '_______ we go camping this weekend or stay home depends on the rain.',
                ans: 'Whether',
                acceptedAnswers: ['whether'],
                explain: 'Mệnh đề danh ngữ đứng LÀM CHỦ NGỮ ở đầu câu và đi với "or" bắt buộc dùng "Whether", KHÔNG dùng "If".'
            }
        ],
        'Mệnh đề trạng ngữ (Adverbial Clauses)': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'HOÀN THÀNH CẤU TRÚC SO ... THAT',
                q: 'The soup was _______ hot that I had to wait five minutes before tasting it.',
                ans: 'so',
                acceptedAnswers: ['so'],
                explain: '"so + adj/adv + that" (quá ... đến nỗi mà); "such" chỉ đi kèm cụm danh từ.'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'HOÀN THÀNH CẤU TRÚC SUCH ... THAT (CÓ DANH TỪ)',
                q: 'It was _______ a sunny Sunday that our whole family rode bikes around West Lake.',
                ans: 'such',
                acceptedAnswers: ['such'],
                explain: 'Phía sau là cụm danh từ có "a + adj + N" ("a sunny Sunday") nên dùng "such", KHÔNG dùng "so".'
            }
        ],
        'So sánh bằng, So sánh hơn & So sánh nhất': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'CHIA DẠNG SO SÁNH BẰNG / HƠN',
                q: 'My older brother can run much _______ (fast) than I can.',
                ans: 'faster',
                acceptedAnswers: ['faster'],
                explain: '"fast" là tính/trạng từ 1 âm tiết nên so sánh hơn với "than" thêm -er -> "faster".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHIA SO SÁNH NHẤT VỚI TÍNH TỪ BẤT QUY TẮC',
                q: 'That street food stall serves the _______ (good) banh mi in my neighborhood.',
                ans: 'best',
                acceptedAnswers: ['best'],
                explain: 'Tính từ bất quy tắc "good -> better -> best"; có "the" và phạm vi khu phố -> "best".'
            }
        ],
        'So sánh kép (The more... the more) & Bội số': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'HOÀN THÀNH SO SÁNH KÉP ĐỒNG TIẾN',
                q: 'The more you read aloud, _______ more natural your pronunciation becomes.',
                ans: 'the',
                acceptedAnswers: ['the'],
                explain: 'Mẫu so sánh kép chuẩn: "The + so sánh hơn..., the + so sánh hơn..." -> "the".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'SO SÁNH BỘI SỐ (TWICE AS ... AS)',
                q: 'This dictionary is twice _______ thick as the pocket notebook in my bag.',
                ans: 'as',
                acceptedAnswers: ['as'],
                explain: 'So sánh gấp số lần bắt buộc dùng mẫu "twice / three times + as + adj + as" (KHÔNG dùng "thicker than").'
            }
        ],
        'Đảo ngữ câu điều kiện (Should / Were / Had)': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'ĐẢO NGỮ ĐIỀU KIỆN LOẠI 1 (SHOULD + S + V)',
                q: '_______ it rain tomorrow morning, we will move our picnic inside the house.',
                ans: 'Should',
                acceptedAnswers: ['should'],
                explain: 'Đảo ngữ Loại 1 ("If it should rain...") đưa "Should" lên đầu câu, giữ "rain" nguyên mẫu.'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'ĐẢO NGỮ ĐIỀU KIỆN LOẠI 3 (BẪY VỊ TRÍ NOT)',
                q: '_______ I not missed the 6 a.m. bus, I would have arrived at school early.',
                ans: 'Had',
                acceptedAnswers: ['had'],
                explain: 'Đảo ngữ Loại 3 phủ định ("If I had not missed...") chỉ đảo "Had" lên đầu, giữ "not" sau chủ ngữ "I" -> "Had I not missed".'
            }
        ],
        'Thức giả định (Subjunctive: suggest,vital, mandatory)': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'CHIA ĐỘNG TỪ NGUYÊN MẪU SAU SUGGEST THAT',
                q: 'Our homeroom teacher suggested that Lan _______ (join) the school English club.',
                ans: 'join',
                acceptedAnswers: ['join', 'should join'],
                explain: 'Thức giả định sau "suggest that + S" dùng V nguyên mẫu không chia "-s" (ngay cả với ngôi thứ 3 "Lan") -> "join".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHIA BE NGUYÊN MẪU TRONG THỨC GIẢ ĐỊNH',
                q: 'It is essential that every student _______ (be) on time for the final exam.',
                ans: 'be',
                acceptedAnswers: ['be', 'should be'],
                explain: 'Sau "It is essential/vital that + S", động từ to be phải giữ nguyên mẫu "be", KHÔNG chia "is".'
            }
        ],
        'Cấu trúc Cầu khiến (Have/Get something done)': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'CẤU TRÚC NHỜ VẢ BỊ ĐỘNG (HAVE SOMETHING DONE)',
                q: 'My hair is too long, so I will have my hair _______ (cut) this Saturday.',
                ans: 'cut',
                acceptedAnswers: ['cut'],
                explain: '"have + vật (my hair) + V3/ed": "cut - cut - cut" -> "cut".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'PHÂN BIỆT HAVE SB DO VS GET SB TO DO',
                q: 'Dad got my little brother _______ (wash) the bicycle before watching cartoons.',
                ans: 'to wash',
                acceptedAnswers: ['to wash'],
                explain: '"have sb + V_bare", nhưng "get sb + TO V" -> "to wash".'
            }
        ],
        'Đảo ngữ (Inversion) & Cấu trúc Song hành (Parallelism)': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'CẤU TRÚC SONG HÀNH CÙNG DẠNG TỪ',
                q: 'Minh enjoys swimming, cycling, and _______ (read) comic books on weekends.',
                ans: 'reading',
                acceptedAnswers: ['reading'],
                explain: 'Chuỗi song hành "swimming, cycling, and..." đều phải chia V-ing -> "reading".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'ĐẢO NGỮ VỚI ONLY AFTER / NOT ONLY',
                q: 'Only after finishing her homework _______ she allow herself to play games.',
                ans: 'did',
                acceptedAnswers: ['did'],
                explain: 'Đứng đầu câu với "Only after + cụm" phải đảo trợ động từ ở vế chính phía sau (quá khứ "allow") -> "did".'
            }
        ],
        'Câu chẻ nhấn mạnh (Cleft Sentences)': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'HOÀN THÀNH CÂU CHẺ NHẤN MẠNH CHỦ THỂ',
                q: 'It was my mother _______ taught me how to cook my first bowl of pho.',
                ans: 'who',
                acceptedAnswers: ['who', 'that'],
                explain: 'Mẫu câu chẻ nhấn mạnh người trong quá khứ: "It was + N (chỉ người) + who/that + V".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CÂU CHẺ NHẤN MẠNH TRẠNG NGỮ THỜI GIAN / NƠI CHỐN',
                q: 'It was at the school library _______ we met for the first time.',
                ans: 'that',
                acceptedAnswers: ['that'],
                explain: 'Bẫy câu chẻ: khi nhấn mạnh cụm giới từ chỉ nơi chốn/thời gian ("at the school library"), BẮT BUỘC dùng "that" (KHÔNG dùng "where").'
            }
        ],
        'Đảo ngữ Phủ định (Never, Seldom, Hardly)': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'ĐẢO NGỮ VỚI NEVER ĐỨNG ĐẦU CÂU',
                q: 'Never _______ I seen such a colorful lantern festival in Hoi An before.',
                ans: 'have',
                acceptedAnswers: ['have'],
                explain: '"Never + have/has + S + V3/ed" (tôi chưa từng bao giờ thấy... trước đây) -> đảo "have" trước "I".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'ĐẢO NGỮ VỚI NO SOONER ... THAN',
                q: 'No sooner had we left the house _______ it started pouring down.',
                ans: 'than',
                acceptedAnswers: ['than'],
                explain: 'Cặp cố định: "No sooner ... THAN" (khác với "Hardly / Scarcely ... WHEN").'
            }
        ],
        'Mệnh đề Nhượng bộ & Mục đích nâng cao': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'ĐIỀN IN ORDER TO / SO THAT PHÙ HỢP',
                q: 'Lan wakes up at 5:30 a.m. _______ (in order to / so that) she can review vocabulary before class.',
                ans: 'so that',
                acceptedAnswers: ['so that', 'in order that'],
                explain: 'Phía sau là một MỆNH ĐỀ đầy đủ ("she can review...") nên dùng "so that / in order that"; "in order to" chỉ đi với V_inf.'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'ĐẢO TÍNH TỪ LÊN ĐẦU MỆNH ĐỀ NHƯỢNG BỘ (ADJ + AS/THOUGH + S + BE)',
                q: 'Tired _______ he was after the soccer match, Nam still helped wash the dishes.',
                ans: 'as',
                acceptedAnswers: ['as', 'though'],
                explain: 'Mẫu nhượng bộ đảo tính từ: "Adj + as/though + S + be" (= Although he was tired...).'
            }
        ],
        'Động từ nối (Linking Verbs + Adjective)': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'ĐIỀN TÍNH TỪ HAY TRẠNG TỪ SAU ĐỘNG TỪ NỐI',
                q: 'This freshly baked banana cake tastes really _______ (delicious / deliciously).',
                ans: 'delicious',
                acceptedAnswers: ['delicious'],
                explain: '"taste" (có vị) là Linking Verb nên theo sau phải là TÍNH TỪ mô tả món bánh -> "delicious".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'PHÂN BIỆT LOOK (NỐI) VS LOOK AT (HÀNH ĐỘNG)',
                q: 'The teacher looked _______ (angry / angrily) at the messy desks in the back row.',
                ans: 'angrily',
                acceptedAnswers: ['angrily'],
                explain: '"look at" (nhìn chăm chú vào cái gì) là ĐỘNG TỪ HÀNH ĐỘNG, không phải động từ nối -> dùng trạng từ "angrily".'
            }
        ]
    };

    function applyGrammarPedagogyEnrichment() {
        const db = (window.grammarDatabase = window.grammarDatabase || {});
        const groups = Array.isArray(window.grammarGroupsMaster) ? window.grammarGroupsMaster : [];
        const theoryDb = (window.grammarTheoryDatabase = window.grammarTheoryDatabase || {});
        const quizBank = (window.grammarQuizBank = window.grammarQuizBank || {});

        // 1. Register 4 essential Vietnamese-student grammar topics
        EXTRA_TOPICS.forEach((raw) => {
            if (!db[raw.slug]) {
                const normalizedQs = (raw.questions || []).map((q, idx) => {
                    const ansLetter = String(q.ans || 'A').trim().charAt(0).toUpperCase();
                    return {
                        id: idx + 1,
                        tier: q.tier,
                        part: 5,
                        questionText: q.q,
                        instruction: `CHUYÊN ĐỀ: ${raw.title.toUpperCase()}`,
                        options: (q.options || []).map((s, oi) => {
                            const m = String(s).match(/^([A-D])\.\s*(.*)$/i);
                            const key = m ? m[1].toUpperCase() : ['A', 'B', 'C', 'D'][oi];
                            const text = m ? m[2].trim() : String(s);
                            return {
                                key,
                                text,
                                inlineExplanation: key === ansLetter ? q.explain : `Chưa đúng: ${q.explain}`
                            };
                        }),
                        correctAnswer: ansLetter,
                        explanation: q.explain,
                        threeStepReasoning: {
                            step1: `Xác định điểm ngữ pháp trọng tâm của "${raw.title}".`,
                            step2: `Loại trừ các phương án gây nhiễu dựa vào dấu hiệu câu.`,
                            step3: q.explain
                        }
                    };
                });

                const topicObj = {
                    slug: raw.slug,
                    categorySlug: raw.categorySlug,
                    title: raw.title,
                    targetTags: raw.targetTags,
                    level: raw.level,
                    totalQuestions: normalizedQs.length,
                    description: raw.description,
                    goldenRule: raw.goldenRule,
                    quickTips: raw.quickTips,
                    mascotTip: raw.mascotTip,
                    mentalModel: raw.mentalModel,
                    quickFormulas: raw.quickFormulas,
                    usageComparison: raw.usageComparison,
                    traps: raw.traps,
                    examples: raw.examples,
                    questions: normalizedQs
                };
                db[raw.slug] = topicObj;
                (raw.aliases || []).forEach(al => {
                    if (!db[al]) db[al] = topicObj;
                });

                quizBank[raw.title] = (raw.questions || []).slice();

                const grp = groups.find(g => g.id === raw.categorySlug);
                if (grp && Array.isArray(grp.topics) && !grp.topics.some(t => t.slug === raw.slug)) {
                    const entryTopic = {
                        slug: raw.slug,
                        name: raw.title,
                        tags: raw.targetTags,
                        level: raw.level,
                        totalQuestions: normalizedQs.length
                    };
                    const afterIdx = raw.insertAfterSlug
                        ? grp.topics.findIndex(t => t.slug === raw.insertAfterSlug)
                        : -1;
                    if (afterIdx >= 0) {
                        grp.topics.splice(afterIdx + 1, 0, entryTopic);
                    } else {
                        grp.topics.push(entryTopic);
                    }
                }
            }
        });

        // 1b. Merge curated fill_blank & transformation exercises into grammarQuizBank once
        Object.keys(FILL_BLANK_BANK).forEach(bankKey => {
            const list = (quizBank[bankKey] = Array.isArray(quizBank[bankKey]) ? quizBank[bankKey] : []);
            const seen = new Set(list.map(it => String(it && it.q || '').trim().toLowerCase()));
            FILL_BLANK_BANK[bankKey].forEach(item => {
                const k = String(item.q || '').trim().toLowerCase();
                if (k && !seen.has(k)) {
                    seen.add(k);
                    list.push(item);
                }
            });
        });

        // 2. Sync mismatched keys between grammarDatabase.title and grammarTheoryDatabase
        const LEGACY_TITLE_ALIASES = {
            'Danh từ & Cụm danh từ': 'Danh từ (Nouns) & Cụm danh từ',
            'Tính từ & Đuôi -ing/-ed': 'Tính từ (Adjectives) & Đuôi -ing/-ed',
            'Trạng từ & Vị trí trạng từ': 'Trạng từ (Adverbs) & Vị trí trạng từ',
            'Mệnh đề danh ngữ (What, Whether, That)': 'Mệnh đề danh ngữ (Noun Clauses: What, Whether)',
            'So sánh bằng, hơn & nhất (Equal, Comparative & Superlative)': 'So sánh bằng, So sánh hơn & So sánh nhất',
            'So sánh kép (The more... the more) & So sánh Bội số': 'So sánh kép (The more... the more) & Bội số',
            'Câu điều kiện loại 1, 2, 3 & Hỗn hợp (Conditionals)': 'Câu điều kiện loại 1, 2, 3 & Hỗn hợp',
            'Thức giả định (Subjunctive Mood with Suggest, Demand, Vital)': 'Thức giả định (Subjunctive: suggest,vital, mandatory)',
            'Cấu trúc Cầu khiến (Causative: Have/Get something done)': 'Cấu trúc Cầu khiến (Have/Get something done)',
            'Đảo ngữ & Cấu trúc Song hành (Inversion & Parallelism)': 'Đảo ngữ (Inversion) & Cấu trúc Song hành (Parallelism)'
        };
        Object.keys(LEGACY_TITLE_ALIASES).forEach(newTitle => {
            const oldTitle = LEGACY_TITLE_ALIASES[newTitle];
            if (!theoryDb[newTitle] && theoryDb[oldTitle]) {
                theoryDb[newTitle] = theoryDb[oldTitle];
            }
        });

        // 3. Attach pedagogyNotes to every canonical topic & guarantee 100% theoryDb coverage
        const seenSlugs = new Set();
        Object.keys(db).forEach(key => {
            const topic = db[key];
            if (!topic || !topic.slug || seenSlugs.has(topic.slug)) return;
            seenSlugs.add(topic.slug);

            const ped = PEDAGOGY_BY_SLUG[topic.slug];
            if (ped) {
                topic.pedagogyNotes = ped;
            }
            if (!theoryDb[topic.title]) {
                theoryDb[topic.title] = buildTheoryEntryFromTopic(topic, ped);
            } else if (ped && Array.isArray(ped.vnNotes) && ped.vnNotes.length) {
                const entry = theoryDb[topic.title];
                if (Array.isArray(entry.sections)) {
                    const hasPedSec = entry.sections.some(s => s && s.isMlhPedagogy);
                    if (!hasPedSec) {
                        entry.sections.splice(1, 0, {
                            heading: '☆ Lưu ý nền tảng & Lỗi người Việt hay sai',
                            type: 'traps',
                            isMlhPedagogy: true,
                            items: ped.vnNotes
                        });
                    }
                }
            }
        });

        // Deduplicate canonical topic list across original + Vietnamese alias keys
        window.getAllGrammarTopics = function () {
            const unique = new Set();
            const out = [];
            Object.keys(db).forEach(k => {
                const t = db[k];
                if (t && t.slug && !unique.has(t.slug)) {
                    unique.add(t.slug);
                    out.push(t);
                }
            });
            return out;
        };
    }

    applyGrammarPedagogyEnrichment();
    window.applyGrammarPedagogyEnrichment = applyGrammarPedagogyEnrichment;

    // Cho phép các module Chương (từ GĐ 2 -> 11) đăng ký bài mới / mở rộng sâu mà không phình 1 file
    window.registerGrammarChapter = function (payload) {
        if (!payload || typeof payload !== 'object') return;
        if (Array.isArray(payload.extraTopics)) {
            payload.extraTopics.forEach(item => {
                if (item && item.slug && !EXTRA_TOPICS.some(x => x.slug === item.slug)) {
                    EXTRA_TOPICS.push(item);
                }
            });
        }
        if (payload.pedagogyBySlug && typeof payload.pedagogyBySlug === 'object') {
            Object.keys(payload.pedagogyBySlug).forEach(slug => {
                PEDAGOGY_BY_SLUG[slug] = payload.pedagogyBySlug[slug];
            });
        }
        if (payload.fillBlankBank && typeof payload.fillBlankBank === 'object') {
            Object.keys(payload.fillBlankBank).forEach(k => {
                const prev = Array.isArray(FILL_BLANK_BANK[k]) ? FILL_BLANK_BANK[k] : [];
                const seen = new Set(prev.map(it => String(it && it.q || '').trim().toLowerCase()));
                (payload.fillBlankBank[k] || []).forEach(it => {
                    const qKey = String(it && it.q || '').trim().toLowerCase();
                    if (qKey && !seen.has(qKey)) {
                        seen.add(qKey);
                        prev.push(it);
                    }
                });
                FILL_BLANK_BANK[k] = prev;
            });
        }
        applyGrammarPedagogyEnrichment();
        if (window.GrammarEngine && typeof window.GrammarEngine.invalidateCountCache === 'function') {
            window.GrammarEngine.invalidateCountCache();
        }
    };
})();
