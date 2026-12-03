/**
 * CHƯƠNG 1D: CỤM ĐỘNG TỪ (PHRASAL VERBS), GIỚI TỪ NỀN TẢNG (TIME/PLACE/DIRECTION),
 * GIỚI TỪ THEO SAU TÍNH TỪ - DANH TỪ - ĐỘNG TỪ, GIỚI TỪ NÂNG CAO TOEIC & LIÊN TỪ (KẾT HỢP - TƯƠNG QUAN - PHỤ THUỘC)
 * Biên soạn đầy đủ từng tiểu mục, bảng tra, danh sách từ cần nhớ và bài tập 3 bậc theo chuẩn Mai Lan Hương (tr.132–174).
 */
(function () {
    'use strict';

    if (typeof window.registerGrammarChapter !== 'function') return;

    const PHRASAL_VERBS_PEDAGOGY = {
        subtitle: 'Ngữ pháp Tách được vs Không tách được (Bẫy đại từ) & Bảng tra 55+ Cụm động từ cốt lõi (Chương 1 MLH tr.132–141)',
        coreConcept: 'Cụm động từ (Phrasal verb = Động từ + Trạng từ / Giới từ) thường mang nghĩa thành ngữ hoàn toàn khác nghĩa gốc từng từ (put off = hoãn, look after = chăm sóc, go off = nổ/reo/thiu/tắt). Về ngữ pháp, người học hay mất điểm nhất ở quy tắc TÁCH TÂN NGỮ: tân ngữ là ĐẠI TỪ (it, them, him, me...) BẮT BUỘC chèn vào giữa cụm động từ tách được ("take it off", CẤM "take off it").',
        classifications: [
            {
                title: '1. Ngữ pháp 3 nhóm Cụm động từ (Nội động từ, Tách được & Không tách được)',
                detail: '• Nhóm 1 — Nội động từ (không có tân ngữ): eat out (ăn ngoài), shut up (im lặng), break down (hư máy), grow up, wake up, take off (máy bay cất cánh).\n• Nhóm 2 — Ngoại động từ TÁCH ĐƯỢC (Separable Verb + Adverb): nếu tân ngữ là DANH TỪ ngắn có thể đặt giữa hoặc sau (She tore the letter up = She tore up the letter). NHƯNG: (a) nếu tân ngữ là ĐẠI TỪ (me, it, him, them, us) thì BẮT BUỘC đặt ở GIỮA (She tore it up — CẤM *tore up it*, *throw away them*); (b) nếu tân ngữ là cụm từ DÀI thường đẩy ra sau (She tore up all the letters he had sent her).\n• Nhóm 3 — Ngoại động từ KHÔNG TÁCH ĐƯỢC & Cụm 3 thành phần (Verb + Adv + Prep): tân ngữ (kể cả đại từ) luôn đứng SAU tiểu từ: look after her / them (KHÔNG *look her after*), come across an old photo, look forward to, keep up with, put up with, cut down on, run out of.',
                examples: [
                    { en: 'Please pick those messy papers up, or just pick them up before turning the light off.', vi: 'Danh từ "papers" đặt giữa hay sau đều đúng; đại từ "them" BẮT BUỘC đặt giữa ("pick them up").' },
                    { en: 'Sally looks after her younger sister and gets on well with everyone in the class.', vi: '"look after" và cụm 3 từ "get on with" không bao giờ tách.' }
                ]
            },
            {
                title: '2. Cách tra nhanh theo Động từ gốc (Break, Bring, Call, Come, Get, Give, Go, Look, Make, Put, Take, Turn)',
                detail: 'Thay vì học vẹt rời rạc, hãy nhóm theo 12 động từ gốc hay thi nhất:\n• Cụm hay có nhiều nghĩa: "go off" (bom nổ / chuông reo / sữa chua thiu / đèn tắt / máy hỏng), "take off" (cởi đồ / máy bay cất cánh), "make up" (bịa chuyện / trang điểm / làm hòa), "put on" (mặc đồ / bật đèn / tăng cân).\n• Cụm hay dùng trong bài viết lại câu & giao tiếp: call off (= cancel), put off (= postpone), turn down (= refuse/reject), find out (= discover), look into (= investigate), bring up (= raise), carry out (= conduct/execute), take after (= resemble), set up (= establish), show up (= arrive).',
                examples: [
                    { en: 'Because thick fog held up the morning flight, the organizers had to put off the meeting.', vi: '"hold up" = làm trì hoãn; "put off" = hoãn lịch (= postpone).' },
                    { en: 'Remember to look up new idioms in a dictionary before you hand in your assignment.', vi: '"look up" = tra cứu (tách được: look it up); "hand in" = nộp bài (= submit).' }
                ]
            }
        ],
        tables: [
            {
                title: 'Bảng 1: 48+ Cụm động từ thiết yếu chuẩn Mai Lan Hương (Theo chữ cái động từ gốc)',
                caption: 'Đã chọn lọc các cụm xuất hiện nhiều nhất trong TOEIC, VSTEP & bài tập Chương Cụm động từ MLH (tr.133–141)',
                headers: ['Cụm động từ', 'Tách được?', 'Nghĩa & Từ đồng nghĩa / Ví dụ mẫu'],
                rows: [
                    ['account for / bear out / blow up', 'Không / Có / Có', 'giải thích nguyên nhân / xác nhận (= confirm) / nổ tung phá hủy'],
                    ['break down / break into / break out / break up', 'Không', 'hỏng xe-máy / đột nhập / bùng nổ (chiến tranh, dịch) / kết thúc (năm học, chia tay)'],
                    ['bring in / bring up / burn down', 'Có', 'ban hành luật mới / nuôi nấng (= raise) / thiêu rụi hoàn toàn'],
                    ['call for / call off / call on / call up', 'Không / Có / Không / Có', 'đến đón / hủy bỏ (= cancel) / ghé thăm (= visit) / gọi điện'],
                    ['carry on (+ V-ing) / carry out', 'Không / Có', 'tiếp tục (= continue) / tiến hành, thực hiện (= execute a plan/survey)'],
                    ['catch up (with) / clear up / close down', 'Không / Có / Có', 'theo kịp ai / dọn dẹp sạch sẽ / đóng cửa vĩnh viễn (cửa hàng)'],
                    ['come across / come off / come up / come up against / come up to', 'Không', 'tình cờ gặp thấy / thành công (= succeed) / nảy sinh / gặp khó khăn / đạt kỳ vọng'],
                    ['count on / cut down (on) / cut off', 'Không / Có', 'tin cậy dựa vào / cắt giảm chi tiêu / cắt điện nước, cắt liên lạc'],
                    ['do away with / drop in (on) / fill in', 'Không / Có', 'bãi bỏ (= abolish) / ghé thăm bất chợt / điền vào đơn'],
                    ['get by / get over / get on (with)', 'Không', 'xoay xở đủ sống / vượt qua (bệnh, cú sốc) / hòa thuận với ai'],
                    ['give out / give up / go in for / go off / go over', 'Có / Không', 'phân phát / từ bỏ (= stop) / tham gia thi / nổ-reo-ôi thiu-tắt / kiểm tra kỹ (= examine)'],
                    ['hand in / hold on / hold up', 'Có / Không / Có', 'nộp bài (= submit) / chờ máy (= wait) / làm trì hoãn (= delay)'],
                    ['keep on / keep up with / leave out / let down', 'Không / Có', 'cứ tiếp tục / theo kịp / bỏ sót (= omit) / làm ai thất vọng'],
                    ['look after / look back on / look down on / look up to', 'Không', 'chăm sóc / hồi tưởng / coi thường / kính trọng ngưỡng mộ'],
                    ['look for / look forward to / look into / look up', 'Không (trừ look up)', 'tìm kiếm / mong đợi (+ V-ing) / điều tra (= investigate) / tra từ điển'],
                    ['make out / make up / make up for', 'Có (trừ make up for)', 'nhìn-nghe-hiểu rõ / bịa chuyện, trang điểm / bù đắp cho'],
                    ['pick out / pick up / pull down', 'Có', 'chọn ra, nhận ra / đón ai bằng xe, nhặt lên / phá dỡ nhà cũ'],
                    ['put aside (by) / put forward / put off / put on / put out / put up with', 'Có (trừ put up with)', 'để dành tiền / đề xuất / hoãn lại / mặc vào / dập lửa / chịu đựng'],
                    ['run across (into) / run out of / see off / see through', 'Không / Có', 'tình cờ gặp / cạn kiệt hết / tiễn ra sân bay (see me off) / nhìn thấu lời dối'],
                    ['send for / set off (out) / set up / show off / show up', 'Không / Có', 'gọi triệu tập / khởi hành / thành lập (= establish) / khoe khoang / xuất hiện (= arrive)'],
                    ['stand for / stand out / take after / take off / take on / take over / take up', 'Không / Có (off, on, up)', 'tượng trưng viết tắt / nổi bật / giống mẹ / cởi, cất cánh / tuyển dụng, nhận việc / tiếp quản / chiếm không gian-thời gian'],
                    ['talk over / think over / turn down / turn into / turn up', 'Có (trừ into/up)', 'bàn bạc kỹ / cân nhắc (= consider) / từ chối, vặn nhỏ / biến thành / xuất hiện, vặn to']
                ]
            }
        ],
        wordLists: [
            {
                title: 'Cụm hay thi phân biệt vị trí Đại từ (Tách được vs Không tách được)',
                items: [
                    { word: 'turn it down / put it off', note: 'Tách được: đại từ it/them BẮT BUỘC ở giữa', en: 'The offer looked generous, yet she turned it down.', vi: 'Lời mời nghe hậu hĩnh, nhưng cô ấy đã từ chối nó.' },
                    { word: 'look it up / fill it in', note: 'Tra từ điển / điền đơn (tách được)', en: 'Here is the registration form; please fill it in carefully.', vi: 'Đây là mẫu đăng ký; vui lòng điền nó thật cẩn thận.' },
                    { word: 'look after them / come across it', note: 'KHÔNG tách được (giữ nguyên cụm + đại từ)', en: 'Grandma grows roses and looks after them every morning.', vi: 'Bà trồng hoa hồng và chăm sóc chúng mỗi sáng.' },
                    { word: 'look forward to + V-ing / run out of', note: 'Cụm 3 từ luôn nối thẳng tân ngữ phía sau', en: 'We ran out of coffee beans, so we need to buy more.', vi: 'Chúng tôi hết hạt cà phê rồi nên cần mua thêm.' }
                ]
            }
        ],
        vnNotes: [
            'Lỗi nặng hay mất điểm khi viết câu: đặt đại từ ở cuối cụm tách được ("put off it", "take off them" → SAI; đúng là "put it off", "take them off").',
            'Không nhầm giữa "look after" (chăm sóc), "look for" (tìm kiếm), "look up" (tra cứu), "look into" (điều tra) và "look forward to + V-ing" (mong chờ).',
            '"stand for" (tượng trưng cho / viết tắt của) khác "stand out" (nổi bật); "take after" (giống về ngoại hình/tính cách người thân) không chia tiếp diễn.'
        ]
    };

    const PREP_TIME_PLACE_PEDAGOGY = {
        subtitle: 'AT / ON / IN (Nơi chốn & Thời gian), Giữ vị trí & Chuyển động, BY vs UNTIL, DURING vs FOR & Quy tắc Bỏ giới từ × (MLH tr.146–155)',
        coreConcept: 'Giới từ không dịch từng chữ từ tiếng Việt sang tiếng Anh (như nhầm "trên bức ảnh" thành *on the photo* thay vì đúng là "in that photo", hoặc thêm "on/at" vào trước "next Friday / yesterday"). Phải chia rạch ròi: AT = 1 điểm/mốc cụ thể; ON = bề mặt/ngày cụ thể; IN = không gian bao bọc/khoảng thời gian dài; và nhớ nhóm trạng từ thời gian CẤM đặt giới từ.',
        classifications: [
            {
                title: '1. Giới từ chỉ Nơi chốn (AT / ON / IN & Vị trí tương quan)',
                detail: '• AT (một điểm): at home, at the station/airport/bus stop, at the top/bottom (of a page), at the front/back (of a building), at the crossroads. Có thể dùng "at + tên thành phố/địa điểm" khi coi đó là điểm dừng hành trình hoặc điểm hẹn (The train stops for an hour at Frankfurt; Let\'s meet at the club ≠ warm inside: in the club).\n• IN (không gian bao kín / diện tích lớn): in a box, in that photo (CẤM *on that photo*!), in the front row, in Hanoi/France, in Albert Street (Anh-Anh), in a car / in a taxi (xe hơi con & taxi luôn dùng IN), in bed / in hospital / in prison (chỉ mục đích chính không "the"), in the middle of.\n• ON (trên bề mặt / tuyến / tầng / phương tiện lớn): on the table/wall/ceiling/screen/page, on the farm/island/beach/coast, on the 5th floor, on Wall Street (Anh-Mỹ), on a bus / train / plane / ship / bicycle / motorbike / horse (CẤM *in a bus*), on the left/right, on the back of an envelope.\n• Vị trí tương quan: inside/outside; between (2 hoặc nhiều vật riêng rẽ rõ tên: between the woods, the river and the village) vs among (giữa đám đông không tách lẻ); against (tựa vào tường); opposite (đối diện) vs in front of (phía trước cùng mặt); across (bên kia đường); above (cao hơn nói chung) vs over (ngay phía trên bao trùm); below vs under; beside / by / next to (bên cạnh).',
                examples: [
                    { en: 'Who is standing in that photo? Wait for me at the bus stop on the corner of Le Loi Street.', vi: 'Ảnh dùng "in that photo"; điểm hẹn dùng "at"; vị trí góc/mặt đường dùng "on".' },
                    { en: 'We arrived in a taxi while our classmates came on the morning bus.', vi: 'Xe hơi/taxi bắt buộc dùng "in a car/taxi"; xe buýt/tàu/máy bay dùng "on".' }
                ]
            },
            {
                title: '2. Giới từ chỉ Thời gian & Quy tắc BỎ GIỚI TỪ (×)',
                detail: '• AT: giờ cụ thể (at 5 o\'clock, at 2.45), khoảnh khắc ngày (at noon, at midnight, at night, at dawn, at sunset, at lunchtime), dịp lễ chung (at Christmas, at Easter, at the weekend [Anh-Anh]), cụm (at the moment, at present, at the same time).\n• ON: thứ trong tuần (on Monday, on Sundays), ngày tháng (on 15 April, on May 20th), ngày cụ thể của kỳ lễ / buổi gắn với thứ-ngày (on Christmas Day, on my birthday, on Sunday morning(s), on a cold winter evening), và "on the weekend" (Anh-Mỹ).\n• IN: khoảng dài (tháng in September, năm in 1987, thập niên in the 1970s, mùa in winter, thế kỷ in the 18th century), các buổi (in the morning/afternoon/evening), kỳ nghỉ/khóa học (in the summer holidays), thời lượng hoàn thành hoặc tương lai (solved it in five minutes; opens in two weeks = 2 tuần nữa).\n• QUY TẮC BỎ GIỚI TỪ (×): KHÔNG dùng at / on / in trước: all, each, every, some, last, next, this, that, today, tomorrow, yesterday (See you next Friday; Are you free tomorrow morning?).\n• Phân biệt cặp dễ sai: IN TIME (kịp lúc trước khi trễ) vs ON TIME (đúng giờ hẹn chuẩn từng phút); DURING (+ danh từ thời kỳ: during the whole August, during his speech) vs FOR (+ khoảng độ dài thời lượng: for 40 minutes, for ages) vs SINCE (+ mốc bắt đầu: since 1987, since leaving school); BY (hạn chót ≤ mốc: by Thursday = chậm nhất thứ Năm) vs UNTIL/TILL (liên tục đến khi dừng ở mốc: stay until we get home).',
                examples: [
                    { en: 'Let\'s meet next Friday at 7 p.m. — please arrive on time so we finish in time for dinner.', vi: 'Trước "next Friday" dùng × (không dùng on); "on time" = đúng giờ, "in time" = kịp lúc.' },
                    { en: 'Submit the form by Friday (deadline), though the lab stays open until 8 p.m. during exam week.', vi: '"by" chỉ hạn chót; "until" chỉ hành động kéo dài liên tục; "during" đi với cụm danh từ sự kiện.' }
                ]
            },
            {
                title: '3. Phương hướng (Direction) & Nhóm Mục đích / Phương tiện / Cụm cố định',
                detail: '• Chuyển động: into (vào trong) ↔ out of (ra ngoài); onto (lên trên bề mặt) ↔ off (rời khỏi); across (băng qua bề mặt phẳng: across the street) vs through (xuyên qua không gian 3 chiều: through the window / through the wood); toward(s) (về phía); round/around (vòng quanh); up/down.\n• Mục đích & Nguyên nhân: for + V-ing/N (stopped for a rest; a machine for cleaning) vs to / in order to + V_inf; for (sent to prison for stealing); because of / owing to (+ N).\n• Phương tiện & Đo lường: by bus/train/plane (KHÔNG mạo từ ở giữa: CẤM *by the bus*), NHƯNG đi bộ là "on foot" (I go on foot); dụng cụ cầm tay dùng "with" (with a microscope / cut with a knife); đo lường "by the dozen / increase by 10%".\n• Cụm cố định hay thi: in cash / in cheque (hoặc by cheque), in ink / in pencil, in the rain / sun / shade / dark, in my opinion, on the whole, at the age of 16.',
                examples: [
                    { en: 'The hikers walked through the dense pine forest, crossed across the bridge, and returned on foot.', vi: '"through" xuyên qua không gian bao bọc; "across" băng ngang mặt cầu; đi bộ dùng "on foot".' },
                    { en: 'In my opinion, sales increased by ten per cent because we accepted payments in cash and by card.', vi: '"in my opinion", tăng bao nhiêu dùng "increase by %", thanh toán bằng tiền mặt "in cash".' }
                ]
            }
        ],
        tables: [
            {
                title: 'Bảng 1: Đối chiếu Nhanh AT / ON / IN & Mạo từ rỗng (×) trong Thời gian & Nơi chốn',
                headers: ['Giới từ', 'Cách dùng Thời gian', 'Cách dùng Nơi chốn & Phương tiện'],
                rows: [
                    ['AT', 'Giờ (at 7:30), night, noon, midnight, dawn, at the weekend (BrE), at Christmas (kỳ lễ)', 'Điểm cụ thể (at the station, at home, at the top of the page, at the crossroads)'],
                    ['ON', 'Ngày, thứ (on Monday, on 20 Nov), buổi gắn ngày (on Friday night), on Christmas Day', 'Bề mặt (on the table/wall), tầng lầu (on the 2nd floor), đảo/nông trại, phương tiện công cộng & 2 bánh (on a bus/train/bike/horse)'],
                    ['IN', 'Tháng, năm, mùa, thế kỷ, in the morning, khoảng tương lai (in 2 days = 2 ngày nữa)', 'Không gian kín (in the box, in that photo), thành phố/quốc gia, xe con & taxi (in a car/taxi), in hospital/bed'],
                    ['KHÔNG GIỚI TỪ (×)', 'Trước last, next, this, that, every, each, all, some, today, tomorrow, yesterday', 'go home, arrive here/there, come upstairs/abroad (không thêm to/at)']
                ]
            },
            {
                title: 'Bảng 2: Cặp Giới từ hay nhầm nhất (By vs Until, During vs For, In time vs On time)',
                headers: ['Cặp giới từ', 'Phân biệt chính xác', 'Ví dụ chuẩn'],
                rows: [
                    ['BY vs UNTIL / TILL', 'BY = trước hoặc đúng hạn chót | UNTIL = kéo dài liên tục tới mốc đó', 'Submit your essay by Friday. / Wait here until 5 p.m.'],
                    ['DURING vs FOR vs SINCE', 'DURING + tên giai đoạn/sự kiện | FOR + khoảng độ dài số lượng | SINCE + mốc bắt đầu', 'fell asleep during the film / waited for two hours / lived here since 2019'],
                    ['IN TIME vs ON TIME', 'IN TIME = kịp lúc (chưa lỡ việc) | ON TIME = đúng giờ (không sớm không muộn)', 'Arrived just in time for the flight. / The train left right on time.'],
                    ['BY + phương tiện vs IN/ON + mạo từ', 'Không có a/the sau BY | Có a/the/my thì dùng IN (car/taxi) hoặc ON (bus/train)', 'go by bus (= on the bus) / go by car (= in my car) / go on foot']
                ]
            }
        ],
        wordLists: [
            {
                title: 'Cụm Giới từ ngắn chuẩn sách cần nhớ nguyên cụm',
                items: [
                    { word: 'on time vs in time', note: 'đúng giờ quy định vs vừa kịp lúc', en: 'The meeting started on time because everyone got there in time.', vi: 'Cuộc họp bắt đầu đúng giờ vì mọi người đều tới kịp lúc.' },
                    { word: 'by Friday vs until Friday', note: 'hạn nộp vs kéo dài tới lúc', en: 'Finish the draft by Friday; the library holds seats until 9 p.m.', vi: 'Hoàn thành bản nháp trước thứ Sáu; thư viện giữ chỗ tới 9 giờ tối.' },
                    { word: 'on foot / in a taxi / on a bus', note: 'đi bộ / trong taxi / trên xe buýt', en: 'She usually goes on foot, though she arrived in a taxi today.', vi: 'Cô ấy thường đi bộ, nhưng hôm nay đi tới bằng taxi.' },
                    { word: 'in the photo / on the page', note: 'trong bức ảnh (in) vs trên trang (on)', en: 'Look at the mountain peak in this photo on page 12.', vi: 'Hãy nhìn đỉnh núi trong bức ảnh này ở trang 12.' }
                ]
            }
        ],
        vnNotes: [
            'KHÔNG đặt giới từ trước "last / next / this / that / every / yesterday / tomorrow": nói "See you next Monday" (CẤM *on next Monday*).',
            'Phương tiện đi lại: nói "by bus / by car / by bike" (không chen a/the); nhưng khi có "a / the / my" phía trước thì xe con/taxi dùng "IN" (in a taxi), xe lớn & xe 2 bánh dùng "ON" (on the bus, on my bike); đi bộ luôn là "on foot" (CẤM *by foot*).',
            'Trong bức ảnh/gương dùng "IN" (in the photo, in the mirror), KHÔNG dùng "on" theo nghĩa tiếng Việt; ngày cụ thể có chữ Day/morning dùng "ON" (on Christmas Day, on Sunday morning).'
        ]
    };

    const PREP_AFTER_WORDS_TOPIC = {
        slug: 'prepositions-after-words',
        insertAfterSlug: 'prepositions-time-place',
        categorySlug: 'prepositions-and-conjunctions',
        title: 'Giới từ theo sau Tính từ, Danh từ & Động từ',
        targetTags: ['Nền tảng Việt', 'TOEIC · VSTEP'],
        level: '500-750',
        description: 'Bảng tra chuẩn hệ thống giới từ đi kèm cố định sau Tính từ (of, to, for, at, with, about, in), Danh từ (increase in vs of, solution to, contact with/between) và Động từ (accuse of, prevent from, congratulate on, prefer to...).',
        goldenRule: {
            title: 'Quy tắc vàng Giới từ cố định (Collocations):',
            formulas: [
                'Cụm Giới từ cố định không dịch nghĩa đen tiếng Việt (different FROM, similar TO, interested IN, depend ON)',
                'Sau Giới từ là Danh từ hoặc V-ING (apologize to sb FOR being late, object TO working overtime)',
                'Cẩn thận Tính từ đổi giới từ theo ĐỐI TƯỢNG: angry WITH sb (giận ai) vs angry AT/ABOUT sth (giận về việc gì); sorry FOR sb vs sorry ABOUT sth'
            ],
            note: 'Đặc biệt chú ý cặp Danh từ tăng/giảm trong TOEIC & IELTS: an increase/decrease IN + danh từ (giá cả, dân số) NHƯNG an increase/decrease OF + con số/phần trăm cụ thể (an increase of 5%).'
        },
        quickTips: [
            'responsible TO someone (chịu trách nhiệm trước ai) ≠ responsible FOR something (phụ trách việc gì).',
            'grateful TO someone (biết ơn ai) ≠ grateful FOR something (biết ơn về điều gì).',
            'good AT (giỏi môn/kỹ năng gì) ≠ good FOR (có lợi cho sức khỏe/ai); similar TO (KHÔNG dùng *similar with*).'
        ],
        mentalModel: {
            explanation: 'Xác định từ loại đứng trước chỗ trống là Tính từ, Danh từ hay Động từ, rồi kiểm tra đối tượng phía sau là Người hay Vật/Việc để chọn đúng giới từ cố định.',
            flowSteps: [
                { step: 1, label: 'Nhận diện từ neo trước chỗ trống', action: 'Tìm Tính từ (afraid, famous, fond), Danh từ (solution, increase) hay Động từ (accuse, insist).' },
                { step: 2, label: 'Kiểm tra Người vs Vật phía sau', action: 'Phân biệt angry with sb vs about sth; thankful to sb vs for sth.' },
                { step: 3, label: 'Kiểm tra V-ing nếu có động từ', action: 'Mọi giới từ (kể cả "object to / look forward to") theo sau đều chia V-ing.' }
            ]
        },
        quickFormulas: [
            { id: 'qf_paw_1', formula: 'Danh từ biến động: an increase / rise / drop IN + [chỉ số/giá] vs OF + [số lượng/%]' },
            { id: 'qf_paw_2', formula: 'Động từ có 2 thành phần: explain sth TO sb | apologize TO sb FOR sth | provide sb WITH sth (= provide sth FOR sb)' }
        ],
        usageComparison: {
            leftBox: {
                title: 'Cặp dễ nhầm theo Đối tượng (Người vs Vật)',
                items: [
                    'responsible TO a manager (báo cáo cho sếp) ↔ responsible FOR a project (phụ trách dự án)',
                    'grateful / thankful TO someone ↔ grateful / thankful FOR someone\'s help',
                    'angry / annoyed WITH someone ↔ angry / annoyed AT / ABOUT something',
                    'care FOR someone/something (chăm sóc, thích) ↔ care ABOUT (quan tâm lo lắng đến)'
                ],
                note: 'Gặp "agree WITH someone" (đồng ý với người) nhưng "agree TO a proposal" / "agree ON a date".'
            },
            rightBox: {
                title: 'Danh từ + Giới từ hay sai nhất (in vs of, to, between)',
                items: [
                    'increase / decrease / rise / fall IN the price (giá cả) ↔ OF 10% (mức chênh)',
                    'answer / reply / key / solution / damage / attitude / invitation TO + N',
                    'relationship / connection / contact WITH one person ↔ BETWEEN two things',
                    'demand / need / reason / cheque FOR + N (reason for being late)'
                ],
                note: 'Nói "prefer tea TO coffee" (hơn chứ KHÔNG dùng *than*); "similar TO" (KHÔNG dùng *with*).'
            }
        },
        traps: [
            {
                id: 1,
                title: 'Bẫy dùng "than / with" sau prefer, similar, married, explain',
                explanation: 'Nói "explain this rule TO me" (CẤM *explain me*), "similar TO" (CẤM *similar with*), "married TO" (CẤM *married with*) và "prefer A TO B" (CẤM *prefer A than B*).',
                wrongExample: 'Her new laptop looks similar with mine, and I prefer hers than my old one.',
                rightExample: 'Her new laptop looks similar to mine, and I prefer hers to my old one.'
            },
            {
                id: 2,
                title: 'Bẫy nhầm giới từ trong Danh từ biến động (increase in vs increase of)',
                explanation: 'Theo sau bởi chủ thể biến động (the price, unemployment, sales) dùng "in"; theo sau bởi con số/phần trăm cụ thể dùng "of".',
                wrongExample: 'The report showed a sharp increase of fuel prices and a rise in 12%.',
                rightExample: 'The report showed a sharp increase in fuel prices and a rise of 12%.'
            }
        ],
        examples: [
            { id: 1, sentenceEn: 'We apologize to our clients for the delay, which resulted from a shortage of parts.', sentenceVi: 'Cụm kép "apologize TO sb FOR sth" và "shortage OF / result FROM".' },
            { id: 2, sentenceEn: 'Are there any practical solutions to traffic congestion in big cities?', sentenceVi: '"solution TO a problem" và "different FROM" đều dùng giới từ cố định riêng.' }
        ],
        pedagogy: {
            subtitle: 'Bảng hệ thống 7 nhóm Tính từ + Giới từ, 4 nhóm Danh từ + Giới từ & 30+ Động từ + Giới từ chuẩn Mai Lan Hương (tr.156–160)',
            coreConcept: 'Giới từ đi kèm Tính từ, Danh từ và Động từ không tuân theo logic dịch từng từ tiếng Việt mà bám theo từ neo đứng trước. Học theo bảng nhóm giới từ (of, to, for, at, with, about, in, from, on) giúp ghi nhớ bền vững cho cả TOEIC Part 5, VSTEP và viết luận.',
            classifications: [
                {
                    title: '1. Tính từ + Giới từ (Adjective + Preposition — 7 nhóm chuẩn MLH)',
                    detail: '• OF: ashamed of, afraid of, ahead of, aware/conscious of, (in)capable of, certain/sure of, confident of, envious/jealous of, fond of, full of, guilty of, independent of, joyful of, proud of, scared/terrified/frightened of, short of, sick/tired of, suspicious of.\n• TO: acceptable to, accustomed to, addicted to, agreeable to, clear to, contrary to, delightful/pleasant to, equal to, familiar to sb, favourable to, grateful to sb, harmful to/for, important to, likely to, necessary to/for, next to, open to, preferable to, responsible to sb, rude to, similar to, useful to sb.\n• FOR: available for sth, convenient for, dangerous for, difficult for, famous for, fit/suitable for, good/bad for, grateful for sth, greedy for, helpful/useful for, late for, necessary for, perfect for, qualified for, ready for, responsible for sth, sorry for sb/doing sth.\n• AT: good/bad/clever/quick/excellent/skilful/clumsy at; amazed/astonished/shocked/surprised/present at; annoyed/angry at sth.\n• WITH: acquainted with, angry/annoyed/furious with sb, bored/fed up with, busy with, crowded with, delighted with/at, disappointed with sth, familiar with, friendly with, impressed with/by, pleased/satisfied with, popular with.\n• ABOUT & IN: anxious/confused/doubtful/excited/happy/sad/serious/sorry/upset/worried about; confident/interested/involved/rich/successful in.',
                    examples: [
                        { en: 'Lan is fond of chemistry and very good at lab work, though she was nervous about the oral test.', vi: '"fond of", "good at", "nervous about" giữ đúng giới từ đi kèm.' },
                        { en: 'As team captain, Minh is responsible to the coach for keeping the practice schedule.', vi: 'Chịu trách nhiệm TRƯỚC ai (to the coach) VỀ việc gì (for keeping...).' }
                    ]
                },
                {
                    title: '2. Danh từ + Giới từ (Noun + Preposition — MLH tr.158–159)',
                    detail: '• OF: a cause of, an advantage/disadvantage of, a photograph/picture/map/plan of.\n• FOR: a cheque/demand/need/reason for.\n• IN vs OF (số liệu): an increase / decrease / rise / fall / reduction IN (the price, unemployment) ↔ an increase / fall OF (£10, 3%).\n• TO: a damage to, a solution to/for, a key to (a door), an answer/reply to, a reaction to, an attitude to/towards, a contrast to, an invitation to.\n• WITH vs BETWEEN: a relationship / connection / contact WITH (sb/sth) ↔ a relationship / connection / contact / contrast / difference BETWEEN (two things/people).',
                    examples: [
                        { en: 'Is there a big difference between the two drafts, and what is the reason for the rise in costs?', vi: '"difference between A and B", "reason for", và "rise in costs".' }
                    ]
                },
                {
                    title: '3. Động từ + Giới từ (Verb + Preposition — MLH tr.159–160)',
                    detail: '• Giới từ kép 2 đối tượng: apologize TO sb FOR sth, complain TO sb ABOUT sth, explain sth TO sb, prefer A TO B, provide/supply sb WITH sth, accuse/suspect sb OF sth, congratulate sb ON sth, blame/thank/forgive/pay sb FOR sth, borrow sth FROM sb, prevent/stop/protect sb FROM sth, warn sb AGAINST/ABOUT sth.\n• Đơn: belong to, object to (+ V-ing), refer to, listen to, participate/succeed/believe/join in, depend/rely/insist/concentrate/spend on, suffer/escape/infer/differ from, die of (a disease), consist of, agree with, care about vs care for, dream about vs dream of, look at/after/for/up/forward to.',
                    examples: [
                        { en: 'Everyone congratulated Mai on winning first prize, as she succeeded in overcoming stage fright.', vi: '"congratulate sb ON + V-ing" và "succeed IN + V-ing".' }
                    ]
                }
            ],
            tables: [
                {
                    title: 'Bảng tổng hợp Cặp Tính từ / Danh từ / Động từ hay ra bẫy Giới từ nhất',
                    headers: ['Nhóm từ neo', 'Giới từ chuẩn', 'Ví dụ câu đúng & Lỗi sai cần tránh'],
                    rows: [
                        ['similar / equal / contrary / addicted / accustomed / prior / preferable', 'TO', 'Similar to my phone (CẤM *similar with*); accustomed to waking early.'],
                        ['capable / fond / proud / aware / ashamed / guilty / tired / full / consist', 'OF', 'Capable of solving; aware of risks; consists of five parts (CẤM bị động).'],
                        ['famous / responsible (việc) / qualified / eligible / apologize / apply', 'FOR', 'Famous for coffee; qualified for the role; apply for a scholarship.'],
                        ['interested / participate / succeed / specialize / increase (chỉ số)', 'IN', 'Participate in contests; sharp increase in ticket prices (số tiền dùng OF).'],
                        ['depend / rely / insist / concentrate / congratulate / impact / effect', 'ON', 'Rely on teammates; congratulate him on winning.'],
                        ['prevent / stop / protect / suffer / differ / recover / borrow', 'FROM', 'Protect eyes from dust; differ from the original version.'],
                        ['satisfied / pleased / crowded / bored / fed up / acquainted / provide', 'WITH', 'Crowded with tourists; provide students with laptops.']
                    ]
                }
            ],
            vnNotes: [
                'Động từ "explain", "listen", "apologize", "talk/speak" khi hướng tới người nghe luôn phải có giới từ "TO" (explain the answer TO me, KHÔNG nói *explain me the answer*).',
                'Phân biệt "die OF + bệnh/đói khát" (died of cancer) vs "die FROM + tai nạn/nguyên nhân gián tiếp" (died from overwork).',
                'Trong câu có "consist of" (bao gồm) KHÔNG bao giờ chia bị động (*is consisted of* → SAI, phải viết "consists of" hoặc "is composed of / comprises").',
                'Với "familiar": familiar TO someone (quen thuộc với ai — Vật làm chủ ngữ) ≠ familiar WITH something (rành rẽ, quen tay với cái gì — Người làm chủ ngữ).'
            ]
        },
        questions: [
            { q: 'This vintage ceramic vase looks very similar _______ the one displayed in Hue Museum.', options: ['A. with', 'B. as', 'C. to', 'D. from'], ans: 'C. to', explain: 'Cụm tính từ cố định: "similar to" (giống với), KHÔNG dùng "with" hay "as" -> C.', tier: 1 },
            { q: 'Hoi An Ancient Town is world-famous _______ its colorful silk lanterns and calm riverside cafés.', options: ['A. with', 'B. for', 'C. about', 'D. of'], ans: 'B. for', explain: 'Cụm cố định "be famous for" (nổi tiếng về điều gì) -> B.', tier: 1 },
            { q: 'All volunteers succeeded _______ raising enough funds to rebuild the village library.', options: ['A. in', 'B. on', 'C. at', 'D. for'], ans: 'A. in', explain: 'Cấu trúc "succeed in + V-ing" (thành công trong việc gì) -> A.', tier: 1 },
            { q: 'Could you explain this geometry problem _______ me again before the quiz starts?', options: ['A. for', 'B. with', 'C. at', 'D. to'], ans: 'D. to', explain: '"explain something TO someone" (giải thích điều gì với ai), bắt buộc có giới từ "to" -> D.', tier: 1 },
            { q: 'Can you name two key differences _______ British spelling and American spelling?', options: ['A. with', 'B. among', 'C. between', 'D. for'], ans: 'C. between', explain: 'Danh từ "difference between A and B" (khác biệt giữa hai đối tượng) -> C.', tier: 2 },
            { q: 'Last quarter witnessed a steady rise _______ online sales and an increase _______ 15% in export revenue.', options: ['A. of / in', 'B. in / of', 'C. to / by', 'D. for / of'], ans: 'B. in / of', explain: 'Sau "rise / increase" + đối tượng (online sales) dùng "in"; + con số phần trăm cụ thể (15%) dùng "of" -> B.', tier: 2 },
            { q: 'As project coordinator, Nam is responsible _______ the headmistress _______ organizing the science fair.', options: ['A. for / to', 'B. to / with', 'C. to / for', 'D. with / about'], ans: 'C. to / for', explain: '"be responsible TO someone FOR something" (chịu trách nhiệm trước ai về việc gì) -> C.', tier: 2 },
            { q: 'Several commuters strongly objected _______ raising parking fees without upgrading the lot.', options: ['A. for', 'B. against', 'C. to', 'D. with'], ans: 'C. to', explain: 'Cụm cố định "object to + V-ing / N" (phản đối việc gì, với "to" là giới từ) -> C.', tier: 2 },
            { q: 'Although the two software tools have similar interfaces, the open-source option is preferable _______ most researchers.', options: ['A. than', 'B. for', 'C. to', 'D. over'], ans: 'C. to', explain: 'Tính từ "preferable" luôn đi với giới từ "to" ("preferable to" = đáng thích hơn), không dùng "than" -> C.', tier: 3 },
            { q: 'Despite tight budgets, the foundation remains capable _______ providing rural schools _______ clean drinking water.', options: ['A. to / for', 'B. of / with', 'C. for / to', 'D. of / for'], ans: 'B. of / with', explain: '"capable of + V-ing" (có khả năng) và "provide sb WITH sth" (cung cấp cho ai cái gì) -> B.', tier: 3 }
        ]
    };

    const ADV_TOEIC_PREP_PEDAGOGY = {
        subtitle: 'Giới từ phức TOEIC/VSTEP (Prior to, Due to, Despite, Regarding, Except for, Within vs By) & Phân biệt với Liên từ',
        coreConcept: 'Trong Part 5 TOEIC và VSTEP, trên 80% câu hỏi giới từ nâng cao bẫy người học giữa Giới từ phức (+ Danh từ / V-ing) và Liên từ (+ Mệnh đề S + V). Nhớ chắc 3 trục chính: Thời hạn (prior to, pending, within vs by), Nguyên nhân/Nhượng bộ (due to, owing to, despite vs in spite of) và Chủ đề/Ngoại trừ (regarding, concerning, apart from, besides vs beside).',
        classifications: [
            {
                title: '1. Nhóm Thời hạn & Trình tự: Prior to, Following, Pending, Within vs By / Until',
                detail: '• prior to (= before): trước khi + N/V-ing (Wash hands prior to eating).\n• subsequent to / following (= after): ngay sau sự kiện gì (Following the ceremony, guests took photos).\n• pending: trong lúc chờ (pending final approval = trong thời gian chờ phê duyệt).\n• within vs in vs by vs throughout: "within 24 hours" = trong vòng không quá 24 giờ kể từ lúc này; "by Friday" = hạn chót vào hoặc trước thứ Sáu; "throughout the year" = xuyên suốt cả năm.',
                examples: [
                    { en: 'Prior to signing the lease, please inspect all utilities within three business days.', vi: '"Prior to + V-ing" (= before); "within + thời lượng" = trong phạm vi 3 ngày.' }
                ]
            },
            {
                title: '2. Nhóm Nguyên nhân, Nhượng bộ, Chủ đề & Ngoại trừ (Prep vs Conj)',
                detail: '• Nhượng bộ (+ N / V-ing): despite, in spite of, notwithstanding (KHÔNG BAO GIỜ viết *despite of* hoặc *despite + S + V*).\n• Nguyên nhân (+ N / V-ing): because of, due to, owing to, thanks to (tích cực), on account of, as a result of.\n• Chủ đề / Trích nguồn (+ N): regarding, concerning, with regard to, pertaining to (= about/về việc); according to (+ nguồn/tác giả khác — CẤM *according to me*, phải viết *in my opinion*!).\n• Ngoại trừ vs Bổ sung: besides (= in addition to: ngoài ra, thêm vào) ≠ beside (= next to: bên cạnh); except (for) / apart from / aside from (ngoại trừ).',
                examples: [
                    { en: 'Despite heavy rain, flights departed on schedule according to the latest airport notice.', vi: '"Despite + cụm N" không có "of"; trích nguồn thông báo dùng "according to".' },
                    { en: 'Besides French, Mai speaks Japanese; sit beside her during the workshop.', vi: '"Besides" = thêm vào/ngoài ra; "beside" = ngồi cạnh bên.' }
                ]
            }
        ],
        tables: [
            {
                title: 'Bảng đối chiếu nhanh: Giới từ phức (+ N / V-ing) vs Liên từ tương đương (+ S + V)',
                headers: ['Ý nghĩa', 'Giới từ / Cụm giới từ (+ N / V-ing)', 'Liên từ tương đương (+ S + V)'],
                rows: [
                    ['Trước khi / Sau khi', 'prior to / ahead of / following (+ N/V-ing)', 'before / after (+ S + V)'],
                    ['Bởi vì / Do', 'because of / due to / owing to / on account of / thanks to', 'because / since / as / now that'],
                    ['Mặc dù (Nhượng bộ)', 'despite / in spite of / notwithstanding', 'although / though / even though'],
                    ['Trong lúc chờ / Trong suốt', 'pending / during / throughout', 'while / as'],
                    ['Về việc / Liên quan tới', 'regarding / concerning / with regard to / pertaining to', '(mệnh đề bổ nghĩa riêng)'],
                    ['Ngoại trừ / Ngoài ra', 'except (for) / apart from / besides', 'unless / except that']
                ]
            }
        ],
        vnNotes: [
            'Tuyệt đối KHÔNG thêm "of" sau "despite" (*despite of* → SAI, chỉ có "in spite OF" hoặc "despite").',
            'Không dùng "according to me / us" để nêu ý kiến bản thân; chỉ dùng "according to + nguồn thứ ba" (according to the report/Ms. Hoa), còn ý kiến bản thân dùng "in my opinion / view".',
            'Nhớ 3 từ nhìn giống phân từ nhưng thực chất là GIỚI TỪ nên theo sau chỉ là danh từ: "regarding" (về việc), "concerning" (liên quan), "including" (bao gồm), "following" (sau khi).'
        ]
    };

    const COORD_CONJ_PEDAGOGY = {
        subtitle: '4 nhóm Kết hợp (AND / BUT / OR / SO — FANBOYS), Tương quan, Trạng từ liên kết & Quy tắc Hòa hợp S–V (MLH tr.169–170)',
        coreConcept: 'Liên từ kết hợp (Coordinating conjunctions) nối các đơn vị NGANG HÀNG về từ loại hoặc hai mệnh đề độc lập. Chìa khóa đạt điểm tối đa là phân biệt dấu câu của 7 từ FANBOYS (dùng dấu phẩy `, so / , but`) với Trạng từ nối (However, Therefore, Nevertheless dùng dấu chấm phẩy `; however,`), quy tắc chia động từ ở cặp Tương quan (Both...and vs Neither...nor), và cấu trúc Song hành.',
        classifications: [
            {
                title: '1. 4 Nhóm Liên từ Kết hợp chuẩn Mai Lan Hương (AND – BUT – OR – SO)',
                detail: '• Nhóm AND (thêm vào): and, both... and, not only... but also, as well as; Trạng từ liên kết: besides, furthermore, moreover, in addition.\n• Nhóm BUT (mâu thuẫn / tương phản): but, yet, still; Trạng từ liên kết: however, nevertheless, nonetheless, on the other hand.\n• Nhóm OR (lựa chọn / cảnh báo): or, or else, otherwise (kẻo không), either... or, neither... nor.\n• Nhóm SO (hệ quả / nguyên nhân): so, for (= vì, không đứng đầu câu); Trạng từ liên kết: therefore, consequently, as a result.',
                examples: [
                    { en: 'She is a talented musician as well as being a skilled photographer.', vi: '"as well as" nối thành phần song hành cùng chức năng ngữ pháp.' },
                    { en: 'Hurry up, or else you\'ll miss the train; we worked hard, yet the task took two days.', vi: '"or else / otherwise" = nếu không thì; "yet" = thế mà.' }
                ]
            },
            {
                title: '2. Quy tắc Hòa hợp Chủ ngữ – Động từ & Dấu câu (FANBOYS vs Trạng từ nối)',
                detail: '• Hòa hợp S–V cho cặp tương quan:\n  - Both A and B → luôn chia SỐ NHIỀU.\n  - Either A or B / Neither A nor B / Not only A but also B → động từ chia theo CHỦ NGỮ GẦN NHẤT (B).\n  - A as well as B / A together with B / A along with B → động từ chia theo CHỦ NGỮ ĐẦU TIÊN (A).\n• Dấu câu bắt buộc: Liên từ FANBOYS (For, And, Nor, But, Or, Yet, So) đặt dấu phẩy phía trước khi nối 2 mệnh đề (`S1 + V1, but S2 + V2`), KHÔNG nối hai mệnh đề bằng `, however,` (lỗi Comma Splice!) — Trạng từ nối (`however, therefore, moreover, consequently, nevertheless`) phải đi sau dấu chấm (.) hoặc chấm phẩy (;) và có dấu phẩy (,) sau nó: `S1 + V1; however, S2 + V2`.\n• Phải giữ Song hành (Parallelism) sau hai vế của cả FANBOYS lẫn cặp tương quan: Danh từ ↔ Danh từ, V-ing ↔ V-ing, To-V ↔ To-V.',
                examples: [
                    { en: 'Neither the teacher nor the students were told; however, the schedule remained clear.', vi: '"Neither...nor" chia theo "the students" (were); "; however," dùng đúng dấu chấm phẩy.' },
                    { en: 'The director, as well as two engineers, is inspecting the bridge today.', vi: '"as well as" chia theo chủ ngữ ĐẦU TIÊN ("The director" → is).' }
                ]
            }
        ],
        tables: [
            {
                title: 'Bảng đối chiếu Dấu câu & Chia Động từ cho Liên từ Kết hợp & Tương quan',
                headers: ['Cấu trúc / Nhóm từ', 'Quy tắc chia động từ / Dấu câu', 'Ví dụ chuẩn'],
                rows: [
                    ['Both A and B', 'Luôn chia ĐỘNG TỪ SỐ NHIỀU', 'Both Tom and Mary enjoy hiking.'],
                    ['Either A or B / Neither A nor B / Not only A but also B', 'Chia theo chủ ngữ GẦN ĐỘNG TỪ NHẤT (B)', 'Either Lan or her friends are bringing snacks.'],
                    ['A as well as B / accompanied by B / with B', 'Chia theo chủ ngữ ĐẦU TIÊN (A)', 'My sister, as well as my cousins, loves jazz.'],
                    ['FANBOYS (for, and, nor, but, or, yet, so)', 'Dấu phẩy + Liên từ: S V, so S V', 'It rained hard, so we stayed indoors.'],
                    ['Trạng từ nối (however, therefore, moreover, nevertheless, consequently)', 'Dấu chấm/chấm phẩy + Trạng từ + dấu phẩy', 'It rained hard; therefore, we stayed indoors.']
                ]
            }
        ],
        vnNotes: [
            'KHÔNG viết ", however," để nối thẳng hai mệnh đề độc lập (đó là lỗi nối câu sai Comma Splice trong bài thi Writing); hãy dùng "; however," hoặc tách câu ". However,".',
            'Không dùng cặp chéo sai: "Both... as well as" → SAI (đúng: "Both... and"); "Neither... or" → SAI (đúng: "Neither... nor"); "Not only... and" → SAI (đúng: "Not only... but also").',
            'Nhớ "for" (bởi vì) khi làm liên từ kết hợp đứng giữa hai mệnh đề (sau dấu phẩy), KHÔNG đứng đầu câu như "because".'
        ]
    };

    const SUBORD_CONJ_PEDAGOGY = {
        subtitle: '5 nhóm Liên từ Phụ thuộc (WHEN – BECAUSE – IF – THOUGH – IN ORDER THAT) & Quy tắc Bỏ WILL ở mệnh đề thời gian/điều kiện (MLH tr.170–171)',
        coreConcept: 'Liên từ phụ thuộc nối mệnh đề phụ vào mệnh đề chính theo 5 quan hệ: Thời gian, Nguyên nhân, Điều kiện, Tương phản và Mục đích. Luật sắt hay bẫy nhất: trong mệnh đề phụ chỉ Thời gian (when, as soon as, before, after, until, by the time) hoặc Điều kiện (if, unless, in case, provided that), KHÔNG chia thì tương lai "will" mà phải lùi về Hiện tại đơn / Hiện tại hoàn thành.',
        classifications: [
            {
                title: '1. 5 Nhóm Liên từ Phụ thuộc chuẩn Mai Lan Hương (+ Cụm S+V)',
                detail: '• Nhóm WHEN (Thời gian): when, whenever, while, as, as soon as (ngay khi), after, before, until/till (cho tới khi), since (từ khi — kết hợp Hiện tại hoàn thành), by the time (vào lúc mà — kết hợp Hoàn thành).\n• Nhóm BECAUSE (Nguyên nhân): because, as, since, now (that) (= vì giờ đây đã...), seeing (that/as) (= xét thấy rằng...).\n• Nhóm IF (Điều kiện): if, unless (= if...not, mệnh đề sau unless dùng khẳng định), in case (phòng khi), provided (that) / providing (that) / as long as / so long as (miễn là, với điều kiện là), supposing (that) (giả sử).\n• Nhóm THOUGH (Tương phản / Nhượng bộ): though, although, even though, even if; và nhóm mở rộng tương phản: whether... or not, no matter + what/who/how, whatever / whoever / whenever / wherever, however + adj/adv + S + V.\n• Nhóm IN ORDER THAT (Mục đích): so that, in order that (+ S + can/could/will/would + V), for fear (that) / lest (= vì sợ rằng / kẻo mà).',
                examples: [
                    { en: 'I\'ll phone you as soon as I get home, provided that my battery hasn\'t died.', vi: 'Cả "as soon as" và "provided that" đều chia Hiện tại (không dùng will) dù mang nghĩa tương lai.' },
                    { en: 'We spoke in whispers for fear that we might wake the baby.', vi: '"for fear (that) + S + might/should + V" (= vì sợ rằng).' }
                ]
            },
            {
                title: '2. Các Bẫy kinh điển: Although vs But / Unless vs If not / In case vs If',
                detail: '• Cấm dùng CẶP THỪA trong tiếng Việt: KHÔNG dùng "Although..., but..." hay "Because..., so..." trong cùng 1 câu (chỉ giữ 1 liên từ ở đầu hoặc giữa).\n• Không dùng "will" sau liên từ Thời gian & Điều kiện (Wait here until the rain STOPS, CẤM *will stop*).\n• Phân biệt "in case" (làm sẵn để phòng ngừa rủi ro có thể xảy ra: Take an umbrella in case it rains) vs "if" (chỉ làm KHI điều kiện đó xảy ra).\n• Nhớ rút gọn sau "Although / Despite" khác vế: Although + S + V ↔ Despite / In spite of + N/V-ing.',
                examples: [
                    { en: 'Although the road was slippery, they arrived safely. (NOT Although..., but they arrived...)', vi: 'Đã có "Although" đứng đầu thì vế sau tuyệt đối không thêm "but".' },
                    { en: 'Bring an extra pen in case yours runs out of ink during the test.', vi: '"in case" = phòng khi chuyện đó xảy ra (mang tính chuẩn bị trước).' }
                ]
            }
        ],
        tables: [
            {
                title: 'Bảng tổng hợp 5 Nhóm Liên từ Phụ thuộc & Lưu ý chia thì',
                headers: ['Nhóm ngữ nghĩa', 'Các liên từ tiêu biểu (+ S + V)', 'Lưu ý chia thì & cấu trúc'],
                rows: [
                    ['Thời gian (WHEN)', 'when, while, as soon as, before, after, until/till, since, by the time, whenever', 'KHÔNG dùng "will" trong mệnh đề thời gian; dùng HTĐ / HTHT khi chỉ tương lai.'],
                    ['Nguyên nhân (BECAUSE)', 'because, since, as, now (that), seeing (that)', 'Không đi cặp thừa với "so" ở vế sau.'],
                    ['Điều kiện (IF)', 'if, unless, in case, provided (that), as/so long as, supposing (that)', 'Sau "unless" thường không thêm "not"; không dùng "will" ở vế điều kiện.'],
                    ['Tương phản (THOUGH)', 'although, though, even though, even if, whether...or not, however + adj, no matter', 'Không đi cặp thừa với "but"; sau despite/in spite of phải là cụm danh từ / V-ing.'],
                    ['Mục đích (IN ORDER THAT)', 'so that, in order that, for fear (that)', 'Thường đi kèm modal can/could/will/would/may/might ở mệnh đề sau.']
                ]
            }
        ],
        vnNotes: [
            'Lặp từ thừa chuẩn lỗi Việt Nam (Vietlish): "Although it rained, but we went" hoặc "Because he was sick, so he stayed home" → LUÔN BỎ "but / so" đi khi đã có "Although / Because".',
            'Trong mệnh đề thời gian có "as soon as, until, when, before, after" nói về tương lai → dùng Hiện tại đơn (hoặc Hiện tại hoàn thành để nhấn mạnh hoàn tất trước), TUYỆT ĐỐI KHÔNG dùng "will".',
            'Phân biệt sắc bén: "once / since / while / whereas / even if" nối MỆNH ĐỀ (S + V); còn "despite / in spite of / because of / due to / prior to" nối CỤM DANH TỪ / V-ING.'
        ]
    };

    const STAGE5_FILL_BLANK = {
        'Cụm động từ thiết yếu (Phrasal Verbs)': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'ĐIỀN CỤM ĐỘNG TỪ MANG NGHĨA TỪ CHỐI (TURN ...)',
                q: 'Although the salary was tempting, Minh had to _______ (turn) the night-shift offer down because of evening classes.',
                ans: 'turn',
                acceptedAnswers: ['turn'],
                explain: 'Cụm tách được "turn sth down" (= refuse/reject: từ chối lời đề nghị) → "turn".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHỌN CỤM ĐỘNG TỪ MANG NGHĨA HOÃN LẠI (= POSTPONE)',
                q: 'Because heavy rain flooded the sports yard, the principal decided to _______ (put) the opening ceremony off until Monday.',
                ans: 'put',
                acceptedAnswers: ['put'],
                explain: 'Cụm "put sth off" mang nghĩa hoãn lại (= postpone) → "put".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHIA CỤM ĐỘNG TỪ KHÔNG TÁCH ĐƯỢC (CHĂM SÓC = TAKE CARE OF)',
                q: 'While my parents travel to Hue next week, my older sister will look _______ our little brother.',
                ans: 'after',
                acceptedAnswers: ['after'],
                explain: 'Cụm không tách được "look after + O" = chăm sóc, trông nom (= take care of) → "after".'
            }
        ],
        'Giới từ chỉ thời gian & nơi chốn (in, on, at, by)': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'ĐIỀN GIỚI TỪ ĐÚNG CHO CỤM ĐI BỘ (ON / BY / IN)',
                q: 'Since the bus stop is only 300 meters away, most students go to school _______ foot.',
                ans: 'on',
                acceptedAnswers: ['on'],
                explain: 'Cụm phương tiện cố định: đi bộ dùng "on foot" (khác by bus/car/train), CẤM dùng "by foot".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'ĐIỀN DURING HOẶC FOR TRƯỚC DANH TỪ CHỈ SỰ KIỆN / THỜI KỲ',
                q: 'Please keep your mobile phones silent _______ (during / for) the entire final listening exam.',
                ans: 'during',
                acceptedAnswers: ['during'],
                explain: 'Phía sau là danh từ chỉ sự kiện ("the entire final listening exam", không phải khoảng số đếm giờ/phút) nên dùng "during".'
            }
        ],
        'Giới từ theo sau Tính từ, Danh từ & Động từ': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'ĐIỀN GIỚI TỪ ĐÚNG ĐI VỚI SIMILAR (TƯƠNG TỰ NHƯ)',
                q: 'My new backpack is almost identical and very similar _______ yours in color.',
                ans: 'to',
                acceptedAnswers: ['to'],
                explain: 'Cụm tính từ cố định "similar to" (giống với), KHÔNG dùng "with" hay "as".'
            },
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'ĐIỀN GIỚI TỪ ĐI VỚI FAMOUS (NỔI TIẾNG VỀ)',
                q: 'Hue City has long been famous _______ its peaceful Perfume River and historic citadel.',
                ans: 'for',
                acceptedAnswers: ['for'],
                explain: 'Tính từ "famous" luôn đi với giới từ "for" (be famous for sth = nổi tiếng về).'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'ĐIỀN GIỚI TỪ ĐÚNG CHO DANH TỪ TĂNG/GIẢM CHỈ SỐ (IN HAY OF)',
                q: 'Local shops reported a noticeable increase _______ paper notebook demand right before September.',
                ans: 'in',
                acceptedAnswers: ['in'],
                explain: 'Cấu trúc "an increase / rise / decrease + IN + danh từ chủ thể biến động" (chỉ dùng "of" khi đứng trước con số/tỷ lệ %).'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'ĐIỀN GIỚI TỪ ĐÚNG TRONG ĐỘNG TỪ CONGRATULATE',
                q: 'All classmates warmly congratulated Hoa _______ winning the provincial English speech contest.',
                ans: 'on',
                acceptedAnswers: ['on'],
                explain: 'Cấu trúc cố định "congratulate someone ON + V-ing/N" (chúc mừng ai vì thành tích gì).'
            }
        ],
        'Giới từ nâng cao TOEIC (prior to, regarding, despite)': [
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'HOÀN THÀNH CỤM GIỚI TỪ CHỈ NGUYÊN NHÂN (DUE ...)',
                q: 'Several morning trains were delayed due _______ overnight track maintenance near Da Nang.',
                ans: 'to',
                acceptedAnswers: ['to'],
                explain: 'Cụm giới từ nguyên nhân cố định "due to + cụm danh từ" (= because of).'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'ĐIỀN GIỚI TỪ PHỨC VỀ CHỦ ĐỀ (REGARDING / ACCORDING)',
                q: '_______ to the latest weather bulletin, heavy coastal winds will ease by tomorrow noon.',
                ans: 'According',
                acceptedAnswers: ['according'],
                explain: '"According to + nguồn trích dẫn" = theo như nguồn tin/bản tin.'
            },
            {
                type: 'fill_blank',
                tier: 3,
                instruction: 'ĐIỀN GIỚI TỪ MANG NGHĨA MẶC DÙ TRƯỚC DANH TỪ (IN SPITE ...)',
                q: 'In spite _______ the tight deadline, the design team delivered every illustration error-free.',
                ans: 'of',
                acceptedAnswers: ['of'],
                explain: 'Cụm giới từ nhượng bộ "In spite of + N/V-ing" (= Despite + N/V-ing, nhớ KHÔNG có of sau Despite).'
            }
        ],
        'Liên từ kết hợp & Tương quan (both...and, either...or)': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'HOÀN THÀNH CẶP TƯƠNG QUAN PHỦ ĐỊNH NEITHER ... NOR',
                q: 'Neither the projector _______ the microphone worked properly when the seminar began.',
                ans: 'nor',
                acceptedAnswers: ['nor'],
                explain: 'Cặp liên từ tương quan phủ định cố định là "Neither A nor B".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'CHIA ĐỘNG TỪ THEO CẤU TRÚC A AS WELL AS B',
                q: 'Mrs. Thu, as well as her two interns, _______ (be) attending the afternoon workshop right now.',
                ans: 'is',
                acceptedAnswers: ['is'],
                explain: 'Với "A as well as B", động từ chia theo CHỦ NGỮ ĐẦU TIÊN ("Mrs. Thu" số ít) + "right now" → "is".'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'ĐIỀN TRẠNG TỪ NỐI TƯƠNG PHẢN (HOWEVER / THEREFORE) SAU DẤU CHẤM PHẨY',
                q: 'We reserved seats early; _______, the rain forced everyone to move indoors.',
                ans: 'however',
                acceptedAnswers: ['however', 'nevertheless'],
                explain: 'Hai vế tương phản ngăn cách bằng dấu chấm phẩy (;) và theo sau có dấu phẩy (,) → dùng trạng từ nối "however / nevertheless".'
            }
        ],
        'Liên từ phụ thuộc (although, because, unless, once)': [
            {
                type: 'fill_blank',
                tier: 1,
                instruction: 'CHIA ĐỘNG TỪ ĐÚNG TRONG MỆNH ĐỀ THỜI GIAN TƯƠNG LAI (AS SOON AS)',
                q: 'Please send me a quick text message as soon as your train _______ (arrive) at Hanoi Station tonight.',
                ans: 'arrives',
                acceptedAnswers: ['arrives'],
                explain: 'Trong mệnh đề phụ chỉ thời gian (as soon as, until, when, before) KHÔNG dùng "will", mà dùng Hiện tại đơn "arrives" cho nghĩa tương lai.'
            },
            {
                type: 'fill_blank',
                tier: 2,
                instruction: 'ĐIỀN LIÊN TỪ MANG NGHĨA PHÒNG KHI (IN ...)',
                q: 'Carry a compact raincoat in your backpack in _______ it starts pouring on your ride home.',
                ans: 'case',
                acceptedAnswers: ['case'],
                explain: 'Cụm liên từ "in case + S + V" = phòng khi / đề phòng trường hợp gì xảy ra → "case".'
            }
        ]
    };

    window.registerGrammarChapter({
        extraTopics: [PREP_AFTER_WORDS_TOPIC],
        pedagogyBySlug: {
            'phrasal-verbs': PHRASAL_VERBS_PEDAGOGY,
            'prepositions-time-place': PREP_TIME_PLACE_PEDAGOGY,
            'prepositions-after-words': PREP_AFTER_WORDS_TOPIC.pedagogy,
            'advanced-toeic-prepositions': ADV_TOEIC_PREP_PEDAGOGY,
            'coordinating-correlative-conjunctions': COORD_CONJ_PEDAGOGY,
            'subordinating-conjunctions': SUBORD_CONJ_PEDAGOGY
        },
        fillBlankBank: STAGE5_FILL_BLANK
    });
})();
