/**
 * =========================================================================
 * SPEAKING & WRITING STUDIO WORKSTATION (CEFR A1 -> C2)
 * =========================================================================
 * - Writing Lab: 12 bài viết có chấm Rubric 4 tiêu chí xác định tại trình duyệt
 *   (Độ dài chuẩn bậc, Từ khóa mục tiêu, Từ nối học thuật, Chính tả/Dấu câu).
 * - Speaking & Micro Mirror Lab: 12 bài nhại/nói + hỗ trợ nạp trực tiếp bài giảng
 *   từ CEFR Studio để tự thu âm qua Micro thật & nghe lại giọng mình (0% giọng AI).
 * - Đồng bộ tiến độ trực tiếp về PersonalizedRoadmapEngine.syncCefrCredits().
 * =========================================================================
 */

(function (window, document) {
    'use strict';

    const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

    const WRITING_PROMPTS = [
        {
            id: 'wr_a1_1', level: 'A1', category: 'Giới thiệu & Lịch hằng ngày',
            title: 'Viết đoạn ngắn giới thiệu bản thân & thói quen buổi sáng',
            instruction: 'Viết 3–5 câu đơn rõ thì Hiện tại đơn về tên, nghề nghiệp/việc học và 2 hoạt động buổi sáng của bạn.',
            minWords: 25, targetMaxWords: 60,
            keywords: ['morning', 'usually', 'work', 'study', 'coffee', 'breakfast', 'every', 'live'],
            sample: 'My name is Minh and I live in Da Nang. I am an office worker at a logistics company. Every morning, I wake up at six thirty and have breakfast with my family. Then I drink coffee and check my schedule before I go to work.'
        },
        {
            id: 'wr_a1_2', level: 'A1', category: 'Nhắn tin đồng nghiệp',
            title: 'Viết ghi chú nhắn thời gian & địa điểm gặp mặt',
            instruction: 'Viết 30–55 từ hẹn một người bạn/đồng nghiệp ăn trưa gần văn phòng.',
            minWords: 25, targetMaxWords: 60,
            keywords: ['lunch', 'meet', 'today', 'clock', 'near', 'office', 'please', 'thanks'],
            sample: 'Hi Lan, are you free for lunch today? Let us meet at twelve thirty near our office gate. The small noodle shop on the corner is quiet and clean. Please reply before noon. Thanks!'
        },
        {
            id: 'wr_a1_3', level: 'A1', category: 'Mua sắm & Cửa hàng',
            title: 'Viết danh sách & lời nhắn nhờ bạn mua đồ dùng',
            instruction: 'Viết 30–55 từ nhờ người bạn cùng phòng ghé siêu thị mua giúp 3 món đồ và dặn giá.',
            minWords: 25, targetMaxWords: 60,
            keywords: ['buy', 'milk', 'bread', 'market', 'home', 'money', 'please', 'thank'],
            sample: 'Hi Hoa, I am still at work tonight. Could you please stop by the market on your way home and buy some milk, fresh bread, and apples? I will give you the money later. Thank you so much!'
        },
        {
            id: 'wr_a1_4', level: 'A1', category: 'Gia đình & Cuối tuần',
            title: 'Kể ngắn gọn kế hoạch ngày Chủ nhật của gia đình',
            instruction: 'Viết 3–5 câu đơn giản về nơi bạn sẽ đi, đi với ai và làm gì vào cuối tuần.',
            minWords: 25, targetMaxWords: 60,
            keywords: ['sunday', 'family', 'park', 'morning', 'walk', 'dinner', 'happy', 'together'],
            sample: 'On Sunday morning, I usually go to the city park with my family. We walk around the lake and take photos under the trees. In the evening, we cook a warm dinner at home and talk together.'
        },
        {
            id: 'wr_a1_5', level: 'A1', category: 'Chỉ đường cơ bản',
            title: 'Nhắn chỉ đường từ bến xe buýt vào văn phòng',
            instruction: 'Viết 30–55 từ hướng dẫn đồng nghiệp mới đi thẳng, rẽ trái và nhận biết tòa nhà.',
            minWords: 25, targetMaxWords: 60,
            keywords: ['bus', 'straight', 'left', 'street', 'building', 'green', 'minutes', 'call'],
            sample: 'Welcome to our team! Walk out of the bus stop and go straight for two minutes. Turn left at the corner street near a small cafe. Our office is inside the tall green building on your right. Call me if needed.'
        },
        {
            id: 'wr_a1_6', level: 'A1', category: 'Sức khỏe & Nghỉ phép',
            title: 'Nhắn xin nghỉ buổi sáng vì bị cảm nhẹ',
            instruction: 'Viết 25–55 từ báo quản lý lý do nghỉ buổi sáng và hẹn chiều quay lại làm.',
            minWords: 25, targetMaxWords: 60,
            keywords: ['sorry', 'sick', 'morning', 'doctor', 'rest', 'afternoon', 'email', 'today'],
            sample: 'Dear Manager, I am sorry because I feel sick with a mild fever this morning. I need to see a doctor and rest at home today. I will check my email and join the afternoon tasks if I feel better.'
        },
        {
            id: 'wr_a2_1', level: 'A2', category: 'Email công việc ngắn',
            title: 'Viết email xin dời lịch họp sang ngày mai',
            instruction: 'Viết 45–80 từ nêu lý do bận đột xuất, đề xuất khung giờ mới và xác nhận lại.',
            minWords: 45, targetMaxWords: 90,
            keywords: ['meeting', 'tomorrow', 'schedule', 'sorry', 'because', 'morning', 'confirm', 'thank'],
            sample: 'Dear Nam, I am sorry that I cannot join our project meeting this afternoon because a client needs urgent delivery support. Could we move the meeting to ten o’clock tomorrow morning instead? Please let me know if that time works for you. Thank you for your understanding.'
        },
        {
            id: 'wr_a2_2', level: 'A2', category: 'Trải nghiệm dịch vụ',
            title: 'Viết phản hồi đơn đặt hàng bị giao thiếu',
            instruction: 'Viết 45–85 từ báo số đơn hàng, món bị thiếu và yêu cầu gửi bù hoặc hoàn tiền.',
            minWords: 45, targetMaxWords: 90,
            keywords: ['order', 'delivery', 'missing', 'box', 'received', 'please', 'send', 'refund'],
            sample: 'Hello Customer Support, I received my order yesterday afternoon, but two printer ink boxes were missing from the package. I checked the invoice carefully inside the carton. Please send the remaining items this week or arrange a partial refund. Look forward to your reply.'
        },
        {
            id: 'wr_a2_3', level: 'A2', category: 'Du lịch & Khách sạn',
            title: 'Viết email hỏi đặt phòng & nhận phòng sớm',
            instruction: 'Viết 45–85 từ hỏi phòng đôi 2 đêm, yêu cầu nhận phòng lúc 11 giờ và hỏi giá bữa sáng.',
            minWords: 45, targetMaxWords: 90,
            keywords: ['hotel', 'room', 'nights', 'early', 'breakfast', 'price', 'confirm', 'station'],
            sample: 'Dear Front Desk, I would like to book one quiet double room for two nights starting next Friday. Since my train arrives at ten, could I request early check-in around eleven o’clock? Also, please tell me if daily breakfast is included in the room price. Thanks!'
        },
        {
            id: 'wr_a2_4', level: 'A2', category: 'Sự kiện nội bộ',
            title: 'Viết thông báo mời đồng nghiệp dự tiệc chia tay',
            instruction: 'Viết 45–85 từ mời mọi người dự tiệc nhỏ vào thứ Sáu, nêu địa điểm và cách đóng góp.',
            minWords: 45, targetMaxWords: 90,
            keywords: ['friday', 'party', 'team', 'room', 'snack', 'join', 'gift', 'reply'],
            sample: 'Hi everyone, this Friday at five o’clock we are holding a small farewell party for Linh in Meeting Room B before she moves to Hanoi. Light snacks and fruit juice will be ready for the whole team. If you want to join or sign her card, please reply by Thursday.'
        },
        {
            id: 'wr_a2_5', level: 'A2', category: 'Học tập & Kỹ năng',
            title: 'Chia sẻ thói quen học tiếng Anh 20 phút mỗi ngày',
            instruction: 'Viết 45–85 từ mô tả cách bạn nghe audio, ghi chú từ mới và tự thu âm giọng mình.',
            minWords: 45, targetMaxWords: 90,
            keywords: ['practice', 'listen', 'words', 'notebook', 'record', 'evening', 'habit', 'better'],
            sample: 'Every evening after dinner, I spend twenty minutes practicing English at my desk. First, I listen to a short dialogue twice without looking at the script. Then I write five useful words in my notebook and record my own voice to check clarity. This simple habit helps me speak better.'
        },
        {
            id: 'wr_a2_6', level: 'A2', category: 'Bảo trì văn phòng',
            title: 'Báo hỏng máy lạnh phòng họp cho bộ phận kỹ thuật',
            instruction: 'Viết 45–85 từ báo sự cố máy lạnh chảy nước ở tầng 3 và đề nghị kiểm tra trước giờ họp.',
            minWords: 45, targetMaxWords: 90,
            keywords: ['air', 'broken', 'floor', 'water', 'meeting', 'repair', 'morning', 'help'],
            sample: 'Hello Maintenance Team, the air conditioner in Conference Room 3 on the third floor stopped cooling this morning and is leaking water near the wall. Because we have a client presentation there at two o’clock, could a technician inspect and repair it before noon? Thank you for your quick help.'
        },
        {
            id: 'wr_b1_1', level: 'B1', category: 'Đề xuất cải tiến công việc',
            title: 'Viết đoạn văn nêu lợi ích của làm việc kết hợp (Hybrid Work)',
            instruction: 'Viết 80–130 từ dùng tối thiểu 2 từ nối (however, furthermore, because, therefore) để phân tích 2 lợi ích và 1 lưu ý.',
            minWords: 75, targetMaxWords: 140,
            keywords: ['remote', 'commute', 'focus', 'team', 'however', 'therefore', 'flexible', 'schedule'],
            sample: 'Working from home two days a week offers clear advantages for modern teams. First, employees save almost an hour of daily commute time and begin their tasks with higher focus. Moreover, a flexible schedule reduces stress while keeping weekly deadlines on track. However, managers must hold brief daily check-ins so communication never slows down. Therefore, a balanced hybrid schedule improves both productivity and staff retention.'
        },
        {
            id: 'wr_b1_2', level: 'B1', category: 'Đánh giá dịch vụ & Giải pháp',
            title: 'Viết thư góp ý nâng cấp hệ thống đặt vé trực tuyến',
            instruction: 'Viết 80–130 từ mô tả điểm nghẽn hiện tại khi đặt vé trên điện thoại và đề xuất sửa lỗi cụ thể.',
            minWords: 75, targetMaxWords: 140,
            keywords: ['website', 'mobile', 'payment', 'slow', 'recommend', 'although', 'addition', 'improve'],
            sample: 'Although your ticket platform displays clear departure times, several passengers struggle during checkout on mobile screens. Specifically, the payment button disappears whenever the keyboard opens, forcing users to restart the booking form. In addition, confirmation emails sometimes arrive ten minutes late. Consequently, I recommend keeping the pay button pinned at the bottom and upgrading the mail queue to improve conversion.'
        },
        {
            id: 'wr_b1_3', level: 'B1', category: 'Lối sống & Sức khỏe đô thị',
            title: 'Phân tích lý do người trẻ chuyển sang đi làm bằng tàu điện/xe buýt',
            instruction: 'Viết 80–130 từ nêu 2 lý do tài chính/thời gian và 1 điều kiện để phương tiện công cộng hấp dẫn hơn.',
            minWords: 75, targetMaxWords: 140,
            keywords: ['transit', 'traffic', 'cost', 'stress', 'because', 'moreover', 'reliable', 'clean'],
            sample: 'More young commuters in crowded cities are leaving motorbikes at home in favor of public transit. First, rising fuel and parking costs make monthly rail passes far cheaper over a full year. Moreover, riding a quiet train lets passengers read news or rest instead of fighting heavy traffic stress. However, ridership will only grow quickly if feeder buses stay reliable, safe, and clean during rainy evenings. Therefore, consistent last-mile connections remain essential.'
        },
        {
            id: 'wr_b1_4', level: 'B1', category: 'Nhân sự & Đào tạo nội bộ',
            title: 'Đề xuất chương trình kèm cặp (Mentorship) cho nhân viên mới',
            instruction: 'Viết 80–130 từ giải thích khó khăn tuần đầu của nhân viên mới và lợi ích ghép đôi với người hướng dẫn.',
            minWords: 75, targetMaxWords: 140,
            keywords: ['onboarding', 'mentor', 'confident', 'questions', 'although', 'furthermore', 'support', 'turnover'],
            sample: 'During their first two weeks, newly hired staff often hesitate to ask routine questions because they worry about interrupting busy supervisors. Although digital handbooks explain official rules, real workflow habits take time to learn. Matching each newcomer with a peer mentor creates a safe space for daily support and fast feedback. Furthermore, new employees feel valued and become confident much earlier, which ultimately lowers early turnover across departments.'
        },
        {
            id: 'wr_b1_5', level: 'B1', category: 'Tiêu dùng xanh & Bao bì',
            title: 'Viết ý kiến về việc thu phí túi ni-lông tại siêu thị địa phương',
            instruction: 'Viết 80–130 từ nêu quan điểm ủng hộ kèm giải pháp chuyển đổi mềm cho người mua sắm quên túi.',
            minWords: 75, targetMaxWords: 140,
            keywords: ['plastic', 'bag', 'charge', 'reusable', 'however', 'encourage', 'habit', 'environment'],
            sample: 'Charging a small fee for single-use plastic bags at checkout counters is a practical way to reduce daily waste. At first, a few shoppers complain when they forget their own totes; however, the modest fee quickly reminds people to keep reusable bags inside their backpacks or scooters. In addition, supermarkets can encourage this green habit by awarding loyalty points whenever customers skip disposable packaging, turning small daily choices into lasting protection for the local environment.'
        },
        {
            id: 'wr_b1_6', level: 'B1', category: 'Quản lý thời gian học tập',
            title: 'So sánh học dồn trước kỳ thi và chia nhỏ ôn tập hằng ngày (SRS)',
            instruction: 'Viết 80–130 từ phân tích vì sao học dồn dễ quên và cách lặp lại ngắt quãng giúp nhớ lâu hơn.',
            minWords: 75, targetMaxWords: 140,
            keywords: ['cramming', 'memory', 'review', 'spaced', 'therefore', 'although', 'retain', 'exam'],
            sample: 'Although late-night cramming before an exam can create temporary confidence, most memorized facts fade within seventy-two hours. When learners overload their working memory in one long session, tired brains rarely organize words into lasting patterns. By contrast, spaced review forces students to recall vocabulary just as it starts slipping away, strengthening long-term neural links. Therefore, twenty focused minutes every day helps learners retain skills far more reliably on exam day.'
        },
        {
            id: 'wr_b2_1', level: 'B2', category: 'Báo cáo rủi ro & Đàm phán',
            title: 'Viết bản ghi nhớ (Memo) đề xuất phương án dự phòng chuỗi cung ứng',
            instruction: 'Viết 110–170 từ phân tích rủi ro phụ thuộc 1 nhà cung cấp duy nhất, đưa giải pháp đa nguồn và chi phí kiểm soát.',
            minWords: 105, targetMaxWords: 185,
            keywords: ['supplier', 'bottleneck', 'inventory', 'mitigate', 'whereas', 'consequently', 'contract', 'budget'],
            sample: 'Recent port delays demonstrated how heavily our assembly line relies on a single regional supplier. Whereas keeping ultra-lean inventory reduced warehouse rent last year, one three-day bottleneck halted two client shipments and triggered contract penalties. Consequently, operations should qualify a backup vendor for critical components and maintain a ten-day buffer stock for peak quarters. Although dual-sourcing slightly raises unit costs, it will mitigate disruption risk and protect our annual budget.'
        },
        {
            id: 'wr_b2_2', level: 'B2', category: 'Lập luận giáo dục & Công nghệ',
            title: 'Viết đoạn nghị luận về việc ứng dụng kiểm tra năng lực thực tế',
            instruction: 'Viết 110–170 từ so sánh bài thi trắc nghiệm trí nhớ ngắn hạn với bài tập tình huống thực tế.',
            minWords: 105, targetMaxWords: 185,
            keywords: ['assessment', 'memorization', 'practical', 'evidence', 'furthermore', 'nonetheless', 'skills', 'evaluate'],
            sample: 'Standardized multiple-choice tests allow institutions to score thousands of papers quickly; nonetheless, they often reward short-term memorization rather than deep comprehension. When learners face authentic workplace tasks, such as drafting concise briefs or verifying data discrepancies, examiners gain stronger evidence of transferable skills. Furthermore, practical portfolios encourage steady weekly practice instead of last-minute cramming. Therefore, training programs should combine timed accuracy checks with structured project evaluation.'
        },
        {
            id: 'wr_b2_3', level: 'B2', category: 'Chính sách Bảo mật & Làm việc từ xa',
            title: 'Soạn khuyến nghị nâng cấp quy chuẩn an toàn dữ liệu cho đội ngũ từ xa',
            instruction: 'Viết 110–170 từ phân tích rủi ro Wi-Fi công cộng, đề xuất xác thực đa lớp (MFA) và đào tạo định kỳ.',
            minWords: 105, targetMaxWords: 185,
            keywords: ['security', 'phishing', 'remote', 'authentication', 'whereas', 'mandatory', 'breach', 'compliance'],
            sample: 'As distributed teams access client dashboards from home routers and shared cafes, perimeter firewalls alone no longer guarantee enterprise security. Whereas hardware encryption protects laptops in transit, human error during convincing phishing campaigns remains the most frequent entry point for a costly breach. Consequently, IT recommends enforcing hardware-backed multi-factor authentication alongside quarterly simulated drills across every remote unit. Although mandatory verification adds ten seconds to morning logins, full compliance prevents operational shutdowns and preserves client confidence.'
        },
        {
            id: 'wr_b2_4', level: 'B2', category: 'Kinh tế chia sẻ & Quy hoạch đô thị',
            title: 'Đánh giá tác động của căn hộ cho thuê ngắn hạn lên khu dân cư trung tâm',
            instruction: 'Viết 110–170 từ cân bằng giữa nguồn thu du lịch với áp lực giá thuê dài hạn và quy chế quản lý.',
            minWords: 105, targetMaxWords: 185,
            keywords: ['housing', 'tourism', 'residents', 'regulation', 'however', 'affordability', 'balance', 'revenue'],
            sample: 'Short-term vacation rentals have revitalized historic neighborhoods by bringing steady visitor spending to family bakeries and local guides. However, unchecked conversion of entire apartment blocks reduces long-term housing supply, driving up rent and eroding affordability for teachers, nurses, and young families. Simply banning digital booking platforms would needlessly hurt seasonal tourism revenue; instead, municipal authorities should require host registration, enforce annual night caps, and tax commercial multi-unit operators to fund resident infrastructure.'
        },
        {
            id: 'wr_b2_5', level: 'B2', category: 'Phân tích Dữ liệu Khách hàng',
            title: 'Viết báo cáo giải thích vì sao tỉ lệ rời bỏ (Churn) tăng ở tháng thứ hai',
            instruction: 'Viết 110–170 từ phân biệt nguyên nhân thiếu giá trị thực với thiếu hướng dẫn kích hoạt, đề xuất KPI theo dõi.',
            minWords: 105, targetMaxWords: 185,
            keywords: ['retention', 'onboarding', 'metrics', 'drop', 'moreover', 'feedback', 'cohort', 'intervention'],
            sample: 'Cohort metrics from Q1 reveal a sharp retention drop during week five, even among subscribers who praised our core features at sign-up. Exit interviews confirm that many users never completed the three-step setup checklist; moreover, automated reminders arrived too late after momentum faded. Rather than discounting annual plans immediately, product teams should deploy an interactive guided tour within twenty-four hours of registration and track seven-day activation as our primary intervention metric.'
        },
        {
            id: 'wr_b2_6', level: 'B2', category: 'Năng lượng & Hạ tầng lưới điện',
            title: 'Phân tích thách thức lưu trữ khi mở rộng điện mặt trời và điện gió',
            instruction: 'Viết 110–170 từ lý giải lệch pha cung-cầu giờ cao điểm và vai trò pin lưu trữ quy mô lớn.',
            minWords: 105, targetMaxWords: 185,
            keywords: ['renewable', 'grid', 'storage', 'peak', 'whereas', 'therefore', 'capacity', 'transmission'],
            sample: 'Expanding solar and wind generation has lowered daytime wholesale electricity prices across coastal provinces. Whereas peak solar output occurs at midday, household cooling demand surges after sunset, forcing operators to curtail clean capacity or restart expensive backup turbines. Therefore, grid planners must pair new renewable farms with utility-scale battery storage and upgraded high-voltage transmission lines. Coordinating flexible demand tariffs alongside storage investment stabilizes supply without sacrificing decarbonization targets.'
        },
        {
            id: 'wr_c1_1', level: 'C1', category: 'Tổng hợp chính sách Học thuật',
            title: 'Phân tích hiệu ứng lựa chọn mặc định (Default Nudge) trong tài chính cá nhân',
            instruction: 'Viết 140–210 từ trình bày luận điểm học thuật có rào đón (hedging: tend to, appear, arguably) và đối chiếu tự do lựa chọn.',
            minWords: 130, targetMaxWords: 225,
            keywords: ['default', 'inertia', 'enrollment', 'autonomy', 'moreover', 'whereas', 'albeit', 'empirical'],
            sample: 'Empirical studies in behavioral economics suggest that seemingly minor administrative friction frequently undermines long-term financial planning. Although rational-choice models assume workers immediately join matched retirement funds, everyday status-quo inertia tends to delay enrollment for months. Reversing the default—automatically enrolling new employees while preserving an effortless opt-out mechanism—dramatically elevates participation rates. Critics occasionally contend that automatic enrollment infringes upon personal autonomy; however, freedom of refusal remains entirely intact, albeit framed around an active decline rather than an active sign-up. Whereas mandatory deductions remove discretion altogether, well-calibrated defaults appear to bridge the gap between stated intentions and actual saving behavior without restricting individual liberty.'
        },
        {
            id: 'wr_c1_2', level: 'C1', category: 'Công nghệ & Đạo đức dữ liệu',
            title: 'Đánh giá ranh giới giám sát con người trong mô hình dự báo tự động',
            instruction: 'Viết 140–210 từ bàn về ưu thế tốc độ thuật toán so với lỗ hổng dữ liệu lịch sử hiếm gặp.',
            minWords: 130, targetMaxWords: 225,
            keywords: ['algorithmic', 'historical', 'anomalies', 'oversight', 'nevertheless', 'thereby', 'calibration', 'reliable'],
            sample: 'Rapid predictive systems trained on decades of archival telemetry can condense hours of manual modeling into minutes, thereby granting coastal planners precious lead time before severe storms make landfall. Nevertheless, treating statistical probability as infallible authority introduces serious vulnerability whenever rare climate anomalies deviate from historical baselines. Because neural models extrapolate primarily from densely sampled past patterns, unprecedented extremes tend to receive overly conservative estimates unless calibrated against physical constraints. Consequently, retaining seasoned human oversight is neither redundant nor nostalgic; rather, pairing rapid algorithmic screening with critical domain verification produces far more reliable public warnings.'
        },
        {
            id: 'wr_c1_3', level: 'C1', category: 'Quy hoạch Đô thị & Tiếng ồn',
            title: 'Phân tích chi phí ẩn của ô nhiễm tiếng ồn ban đêm với năng suất lao động',
            instruction: 'Viết 140–210 từ kết nối bằng chứng sinh học thần kinh với bài toán phân vùng giao thông và vật liệu cách âm.',
            minWords: 130, targetMaxWords: 225,
            keywords: ['acoustic', 'sleep', 'cognitive', 'infrastructure', 'consequently', 'whereas', 'chronic', 'mitigation'],
            sample: 'Public health budgets routinely quantify airborne particulates while underestimating the silent economic drag of chronic nocturnal noise. Experimental sleep telemetry demonstrates that low-frequency freight rumble elevates cortisol and fragments deep REM cycles even when residents report no conscious awakening. Over successive weeks, these subtle physiological disruptions erode executive attention, slow reaction times, and elevate cardiovascular risk across dense transit corridors. Whereas individual earplugs place the mitigation burden unfairly on low-income tenants, targeted municipal investments—such as continuous welded rail joints, porous asphalt, and night freight curfews—yield measurable cognitive and healthcare dividends across entire districts.'
        },
        {
            id: 'wr_c1_4', level: 'C1', category: 'Giáo dục & Đánh giá ngôn ngữ',
            title: 'Bàn về "ảo giác thông thạo" khi người học chỉ luyện đọc hiểu thụ động',
            instruction: 'Viết 140–210 từ giải thích khoảng cách giữa nhận diện thụ động và sản xuất ngôn ngữ chủ động dưới áp lực thời gian.',
            minWords: 130, targetMaxWords: 225,
            keywords: ['illusion', 'recognition', 'retrieval', 'productive', 'nonetheless', 'conversely', 'fluency', 'scaffold'],
            sample: 'Intermediate language learners frequently encounter an unsettling paradox: after hundreds of hours reading articles smoothly, they still freeze during spontaneous dialogue. Cognitive psychologists attribute this gap to the illusion of competence created by passive recognition cues, which provide rich context absent when one must generate original syntax under time pressure. Nonetheless, discarding extensive input altogether would starve vocabulary acquisition of nuanced collocations. Conversely, alternating comprehension sessions with active retrieval—timed speaking sprints, paraphrased summaries, and error-driven spaced review—forces neural pathways to bridge recognition and productive fluency reliably.'
        },
        {
            id: 'wr_c1_5', level: 'C1', category: 'Tài chính Xanh & Minh bạch ESG',
            title: 'Phê bình hiện tượng "tẩy xanh" (Greenwashing) trong báo cáo bền vững doanh nghiệp',
            instruction: 'Viết 140–210 từ phân tích lỗ hổng của chỉ số tự nguyện so với kiểm toán chuỗi giá trị có thể kiểm chứng.',
            minWords: 130, targetMaxWords: 225,
            keywords: ['disclosure', 'auditable', 'metrics', 'offsets', 'albeit', 'however', 'credibility', 'upstream'],
            sample: 'Corporate sustainability brochures increasingly feature ambitious net-zero pledges, albeit anchored in selective baselines and inexpensive carbon offsets of dubious permanence. When firms highlight minor energy savings at headquarters while omitting upstream manufacturing emissions, glossy voluntary disclosure obscures rather than clarifies ecological risk. Institutional investors, however, have begun discounting unverified narratives in favor of standardized, auditable metrics verified by independent third parties. Only when executive compensation ties directly to absolute supply-chain reductions will sustainability reporting recover analytical credibility.'
        },
        {
            id: 'wr_c1_6', level: 'C1', category: 'Quản trị Nghiên cứu & Khoa học mở',
            title: 'Cân nhắc giữa tốc độ công bố bản thảo tiền ấn (Preprints) và thẩm định bình duyệt',
            instruction: 'Viết 140–210 từ nêu lợi ích chia sẻ sớm phát hiện khoa học cùng cơ chế gắn nhãn rủi ro cho công chúng.',
            minWords: 130, targetMaxWords: 225,
            keywords: ['preprint', 'peer', 'verification', 'velocity', 'whereas', 'therefore', 'scrutiny', 'premature'],
            sample: 'Rapid preprint repositories dramatically accelerate scientific collaboration, enabling independent laboratories to scrutinize experimental protocols months before traditional journal publication. During fast-moving public health emergencies, such velocity allows clinicians to refine treatments without awaiting protracted editorial cycles. Whereas open dissemination empowers peer verification, unvetted manuscripts picked up by sensational media outlets risk amplifying premature or statistically fragile claims. Therefore, transparent prominence banners distinguishing preliminary preprints from peer-reviewed consensus strike an indispensable balance between speed and epistemic rigor.'
        },
        {
            id: 'wr_c2_1', level: 'C2', category: 'Diễn ngôn Pháp lý & Quản trị',
            title: 'Viết đoạn phản biện về trách nhiệm giải trình trước rủi ro hệ thống',
            instruction: 'Viết 160–240 từ vận dụng văn phong trang trọng C2, đảo ngữ/câu phức tinh gọn và độ chính xác thuật ngữ cao.',
            minWords: 150, targetMaxWords: 255,
            keywords: ['accountability', 'systemic', 'oversight', 'ambiguous', 'notwithstanding', 'whereas', 'prudence', 'precedent'],
            sample: 'Not until systemic failures expose hidden leverage do boards typically scrutinize the ambiguous clauses buried within routine compliance audits. Notwithstanding formal declarations of institutional prudence, dispersed committee structures often dilute personal accountability so thoroughly that no single officer owns emerging tail risks. Whereas routine operational variances may rightly be delegated to automated dashboards, strategic exposures capable of eroding public trust demand unambiguous lines of escalation. Had early warning thresholds triggered mandatory independent review rather than discretionary memos, costly litigation and regulatory precedent might well have been averted. Ultimately, credible governance rests less on voluminous policy binders than on enforceable incentives to confront uncomfortable evidence before crisis strikes.'
        },
        {
            id: 'wr_c2_2', level: 'C2', category: 'Tu từ Học thuật & Sắc thái ngôn từ',
            title: 'Phê bình hiện tượng đánh đồng sự hoa mỹ với chiều sâu lập luận',
            instruction: 'Viết 160–240 từ phân biệt độ cô đọng chuẩn xác (conciseness) với lối viết rườm rà giả học thuật.',
            minWords: 150, targetMaxWords: 255,
            keywords: ['clarity', 'precision', 'rhetoric', 'superficial', 'conversely', 'rather', 'nuance', 'scrutiny'],
            sample: 'Academic prose is frequently mistaken for an exercise in ornamental complexity, as though stacking Latinate nouns could substitute for rigorous argument. Upon closer scrutiny, however, inflated diction often conceals superficial reasoning and shifts the interpretive burden unfairly onto the reader. Conversely, genuine lexical precision preserves subtle analytical nuance precisely because every clause performs necessary logical work. Were writers to reserve specialized terminology strictly for distinctions ordinary words cannot carry, scholarly debate would grow both wider in reach and sharper in substance. Clarity, far from signaling intellectual simplicity, remains the clearest hallmark of mastery over one’s subject matter.'
        },
        {
            id: 'wr_c2_3', level: 'C2', category: 'Triết học Công nghệ & Chủ quyền nhận thức',
            title: 'Luận giải giới hạn của "tối ưu hóa thuật toán" trong lựa chọn giá trị xã hội',
            instruction: 'Viết 160–240 từ đối chiếu tính hiệu quả toán học với tính chính danh dân chủ khi phân bổ nguồn lực công.',
            minWords: 150, targetMaxWords: 255,
            keywords: ['optimization', 'normative', 'legitimacy', 'tradeoff', 'notwithstanding', 'consequently', 'pluralism', 'criterion'],
            sample: 'Whenever public institutions delegate resource allocation to predictive optimization, technical efficiency quietly masquerades as moral neutrality. Notwithstanding the elegance of mathematical objective functions, every weighting choice embeds normative assumptions about whose hardship counts as acceptable collateral tradeoff. What passes for an unbiased baseline frequently encodes historical disparities while insulating decision-makers behind opaque proprietary scores. Were civic legitimacy rooted solely in algorithmic accuracy, democratic deliberation would shrink into mere parameter tuning; rather, durable policy demands contestable reasoning in which citizens debate the ethical criterion itself before engineers formalize it.'
        },
        {
            id: 'wr_c2_4', level: 'C2', category: 'Lịch sử Kinh tế & Chu kỳ Tín dụng',
            title: 'Phân tích tâm lý tập thể khiến các cú sốc thanh khoản lặp lại qua nhiều thế kỷ',
            instruction: 'Viết 160–240 từ liên kết đổi mới tài chính với chứng quên lịch sử (institutional amnesia) ở giai đoạn hưng phấn.',
            minWords: 150, targetMaxWords: 255,
            keywords: ['liquidity', 'amnesia', 'euphoria', 'fragility', 'whereas', 'nonetheless', 'leverage', 'discipline'],
            sample: 'Financial historians observe with wry regularity that each generation of credit expansion invents persuasive vocabulary to argue why old cycles no longer apply. During prolonged liquidity euphoria, collateral haircuts narrow and prudent skepticism looks needlessly timid compared with peers booking effortless paper gains. Whereas engineering sophistication alters the legal wrappers around debt, the underlying fragility forged by maturity mismatch remains remarkably invariant. Nonetheless, institutional amnesia routinely outlasts regulatory memory, ensuring that discipline returns not through foresight alone but only after sudden illiquidity prices risk anew.'
        },
        {
            id: 'wr_c2_5', level: 'C2', category: 'Diễn ngôn Văn hóa & Dịch thuật',
            title: 'Bàn về nghịch lý "trung thành với nguyên tác" trong dịch thuật văn học',
            instruction: 'Viết 160–240 từ phân tích sự đánh đổi giữa sát nghĩa từ vựng và giữ nguyên nhịp điệu/hàm ý văn hóa.',
            minWords: 150, targetMaxWords: 255,
            keywords: ['fidelity', 'cadence', 'idiom', 'resonance', 'albeit', 'conversely', 'paradox', 'register'],
            sample: 'Literary translators inhabit an inescapable paradox: strict lexical fidelity to syntax frequently produces wooden prose that betrays the living cadence of the original work. Because emotional resonance resides in subtle register shifts, unspoken cultural allusions, and idiomatic rhythm, literal word-for-word equivalence can flatten irony into banality. Conversely, unbridled domestication risks erasing the historical distance that makes foreign literature illuminating, albeit rendering the text effortlessly readable. Enduring translations therefore negotiate an exacting truce—honoring the source author’s intellectual texture while crafting English prose supple enough to breathe on its own.'
        },
        {
            id: 'wr_c2_6', level: 'C2', category: 'Khoa học Môi trường & Công lý liên thế hệ',
            title: 'Đánh giá thiên kiến chiết khấu tương lai (Hyperbolic Discounting) trong chính sách khí hậu',
            instruction: 'Viết 160–240 từ biện luận về bất đối xứng quyền lực giữa cử tri hiện tại và thế hệ chưa sinh.',
            minWords: 150, targetMaxWords: 255,
            keywords: ['intergenerational', 'discount', 'irreversible', 'stewardship', 'nevertheless', 'thereby', 'asymmetry', 'mandate'],
            sample: 'Conventional cost-benefit frameworks routinely apply steep discount rates that render catastrophic risks fifty years hence negligible in present ledger terms. Built upon an acute political asymmetry—wherein living voters bear visible transition taxes while unborn citizens possess neither voice nor ballot—short electoral horizons encourage deferring structural adaptation. Nevertheless, tipping points in cryosphere loss and biodiversity collapse impose irreversible physical thresholds indifferent to fiscal accounting conventions. Only by embedding long-horizon stewardship mandates into constitutional fiscal rules can democratic societies prevent present convenience from foreclosing future livability.'
        },
        {
            id: 'wr_a1_7', level: 'A1', category: 'Thời tiết & Trang phục',
            title: 'Nhắn bạn mang áo khoác vì trời hôm nay có gió lạnh',
            instruction: 'Viết 25–55 từ báo thời tiết buổi tối mát lạnh và dặn bạn mang áo ấm hoặc khăn.',
            minWords: 25, targetMaxWords: 60,
            keywords: ['cold', 'windy', 'evening', 'jacket', 'warm', 'rain', 'umbrella', 'today'],
            sample: 'Hi An, the weather is quite cold and windy outside today. Please wear a warm jacket when you come to class this evening. Bring a small umbrella too because light rain may start after six o’clock.'
        },
        {
            id: 'wr_a1_8', level: 'A1', category: 'Thú cưng & Chăm sóc',
            title: 'Viết lời dặn hàng xóm cho mèo ăn giúp một ngày',
            instruction: 'Viết 25–55 từ dặn giờ cho ăn, vị trí bát nước và số điện thoại liên hệ.',
            minWords: 25, targetMaxWords: 60,
            keywords: ['cat', 'food', 'water', 'bowl', 'morning', 'door', 'thank', 'call'],
            sample: 'Hello Aunt Mai, please help me feed my small cat Mimi tomorrow morning. Her dry food is on the table near the kitchen door, and please fill her water bowl with fresh water. Call me if anything happens. Thank you!'
        },
        {
            id: 'wr_a1_9', level: 'A1', category: 'Phương tiện & Đi lại',
            title: 'Kể ngắn cách bạn đi làm hoặc đi học mỗi ngày',
            instruction: 'Viết 3–5 câu đơn giản về phương tiện, thời gian mất bao lâu và lý do bạn thích nó.',
            minWords: 25, targetMaxWords: 60,
            keywords: ['ride', 'bus', 'station', 'twenty', 'minutes', 'early', 'listen', 'music'],
            sample: 'Every weekday morning, I walk five minutes to the bus station near my home. The number 12 bus takes about twenty minutes to reach my office. I arrive early, listen to soft music, and read the news on the way.'
        },
        {
            id: 'wr_a1_10', level: 'A1', category: 'Đồ thất lạc',
            title: 'Viết tin nhắn ngắn hỏi quầy bảo vệ về chiếc ví bị quên',
            instruction: 'Viết 25–55 từ mô tả màu sắc ví, phòng họp bỏ quên và số điện thoại nhận lại.',
            minWords: 25, targetMaxWords: 60,
            keywords: ['wallet', 'black', 'room', 'left', 'table', 'card', 'phone', 'please'],
            sample: 'Hello Security Desk, I think I left my small black wallet on a chair in Room 102 after noon today. My student card is inside the front pocket. Please call me at 0901-234-567 if someone finds it. Thank you.'
        },
        {
            id: 'wr_a2_7', level: 'A2', category: 'Phòng tập & Lịch hẹn',
            title: 'Viết email hỏi đổi khung giờ lớp yoga buổi tối',
            instruction: 'Viết 45–85 từ báo lịch tăng ca và xin chuyển sang lớp cuối tuần.',
            minWords: 45, targetMaxWords: 90,
            keywords: ['class', 'evening', 'work', 'change', 'saturday', 'schedule', 'member', 'confirm'],
            sample: 'Dear Lotus Studio, I am a regular member in the Tuesday evening yoga class, but my office recently changed our shift hours until seven thirty. Could I move my spot to the Saturday morning session starting next week? Please confirm if a mat space is free. Thanks!'
        },
        {
            id: 'wr_a2_8', level: 'A2', category: 'Cảm ơn sau phỏng vấn nhẹ',
            title: 'Viết email cảm ơn anh/chị hướng dẫn sau buổi tham quan công ty',
            instruction: 'Viết 45–85 từ cảm ơn thời gian chia sẻ, nhắc lại 1 điều ấn tượng và giữ liên lạc.',
            minWords: 45, targetMaxWords: 90,
            keywords: ['thank', 'visit', 'team', 'tour', 'learned', 'friendly', 'future', 'regards'],
            sample: 'Dear Ms. Trang, thank you very much for giving our student group a helpful tour of your design office yesterday afternoon. I really enjoyed seeing how your engineers test new lamps and talk with clients. Everyone in your team was friendly and patient. Best regards, Tuan.'
        },
        {
            id: 'wr_a2_9', level: 'A2', category: 'Chia sẻ món ăn địa phương',
            title: 'Giới thiệu cho bạn nước ngoài món ăn quen thuộc ở quê bạn',
            instruction: 'Viết 45–85 từ nêu nguyên liệu chính, hương vị và quán bạn hay ăn cùng gia đình.',
            minWords: 45, targetMaxWords: 90,
            keywords: ['delicious', 'noodles', 'fresh', 'herbs', 'breakfast', 'market', 'try', 'visit'],
            sample: 'If you ever visit my hometown, you must try a warm bowl of crab noodle soup for breakfast. The cooks prepare a sweet tomato broth and serve it with fresh green herbs and soft rice noodles. My family eats at a clean corner shop behind the central market every weekend.'
        },
        {
            id: 'wr_a2_10', level: 'A2', category: 'Chuẩn bị chuyến cắm trại',
            title: 'Nhắn nhóm bạn phân công đồ mang theo cho buổi dã ngoại',
            instruction: 'Viết 45–85 từ phân chia ai mang lều, nước uống, đồ ăn nhẹ và giờ xuất phát.',
            minWords: 45, targetMaxWords: 90,
            keywords: ['picnic', 'tent', 'bring', 'water', 'fruit', 'park', 'morning', 'ready'],
            sample: 'Hi everyone, let us check our list for Sunday’s park picnic. Hung will bring the folding table and two mats, while Mai is buying cold water and fresh fruit on Saturday evening. I already packed paper plates and snacks. Please be ready at the main gate at eight sharp.'
        },
        {
            id: 'wr_b1_7', level: 'B1', category: 'Giáo dục & Kỹ năng số',
            title: 'Viết đoạn nêu cách hạn chế xao nhãng mạng xã hội khi ôn thi',
            instruction: 'Viết 80–135 từ trình bày 2 thói quen thực tế (đặt giờ, tắt thông báo) kèm từ nối rõ ràng.',
            minWords: 75, targetMaxWords: 145,
            keywords: ['focus', 'notifications', 'study', 'however', 'schedule', 'therefore', 'habit', 'screen'],
            sample: 'Many learners lose valuable study evenings to endless short videos without noticing the clock. Simply deleting every app rarely works long term; however, keeping phones in another room during forty-minute focus blocks cuts interruptions sharply. Turning off non-urgent notifications also protects attention while reading long passages. Therefore, setting clear screen breaks after completing one practice chapter builds steady discipline without feeling exhausted.'
        },
        {
            id: 'wr_b1_8', level: 'B1', category: 'Giao thông Đô thị Xanh',
            title: 'Viết thư góp ý mở thêm điểm gửi xe đạp gần ga tàu điện',
            instruction: 'Viết 85–135 từ đề xuất lắp mái che xe đạp miễn phí tại nhà ga để giảm kẹt xe.',
            minWords: 75, targetMaxWords: 145,
            keywords: ['station', 'bicycle', 'commuters', 'traffic', 'safe', 'suggest', 'because', 'moreover'],
            sample: 'Dear Transit Office, many residents near Le Loi Avenue would gladly ride bicycles to the metro station instead of driving motorbikes. At present, however, safe covered racks are limited to only twelve spots near the south entrance. Adding sixty secure racks under the awning would reduce morning street congestion and encourage cleaner commutes. Moreover, simple camera lighting could prevent theft after dark.'
        },
        {
            id: 'wr_b1_9', level: 'B1', category: 'Quản lý Tài chính Cá nhân',
            title: 'Chia sẻ lợi ích của việc ghi chép chi tiêu hằng tuần cho sinh viên',
            instruction: 'Viết 80–135 từ giải thích cách tách chi phí cố định và quỹ dự phòng nhỏ.',
            minWords: 75, targetMaxWords: 145,
            keywords: ['budget', 'expenses', 'savings', 'unexpected', 'track', 'despite', 'habits', 'stress'],
            sample: 'Tracking daily expenses in a simple spreadsheet often surprises university students during their first month away from home. Small impulse drinks and late delivery fees quickly add up to half a rent payment. Despite seeming tedious at first, reviewing weekly totals every Sunday night clarifies which costs truly matter. As a result, setting aside even ten percent into an emergency savings envelope lowers financial stress before exam season.'
        },
        {
            id: 'wr_b1_10', level: 'B1', category: 'Du lịch Có Trách Nhiệm',
            title: 'Viết đoạn khuyên du khách tôn trọng văn hóa bản địa khi tham quan làng nghề',
            instruction: 'Viết 80–135 từ nêu 2 nguyên tắc lịch sự (xin phép chụp ảnh, mua sản phẩm thủ công thật).',
            minWords: 75, targetMaxWords: 145,
            keywords: ['respect', 'village', 'permission', 'local', 'artisans', 'traditions', 'furthermore', 'support'],
            sample: 'Visiting traditional craft villages offers travelers rare insight into centuries-old skills, provided guests behave respectfully. Before taking close-up photographs of elderly artisans at work, visitors should always ask polite permission and avoid blocking workshop aisles. Furthermore, purchasing handmade items directly from family workshops supports fair incomes more reliably than buying imported souvenirs elsewhere. Thoughtful curiosity ensures local traditions remain welcoming rather than staged for cameras.'
        },
        {
            id: 'wr_b2_7', level: 'B2', category: 'Quy hoạch Đô thị & Thời tiết cực đoan',
            title: 'Viết luận ngắn đánh giá giải pháp tăng mảng xanh thay cho mở rộng bãi xe bê tông',
            instruction: 'Viết 125–185 từ cân bằng nhu cầu đỗ xe với hiệu quả giảm nhiệt đảo đô thị và thoát nước mưa.',
            minWords: 115, targetMaxWords: 195,
            keywords: ['canopy', 'drainage', 'heatwave', 'impervious', 'whereas', 'consequently', 'pedestrian', 'resilient'],
            sample: 'Rapid motorization tempts municipal planners to pave scarce neighborhood squares into flat concrete parking lots. Whereas extra bays relieve short-term curbside crowding, vast impervious surfaces absorb solar radiation and intensify summer heatwaves well into midnight. Conversely, replacing a third of surface lots with porous pavers and shade canopy trees cools ambient streets while slowing stormwater drainage during cloudbursts. Consequently, shifting car storage underground and prioritizing shaded pedestrian corridors makes dense districts markedly more resilient.'
        },
        {
            id: 'wr_b2_8', level: 'B2', category: 'Đạo đức Dữ liệu & Quyền riêng tư',
            title: 'Phân tích lý do ứng dụng học tập chỉ nên thu thập dữ liệu tối thiểu',
            instruction: 'Viết 125–185 từ phản biện mô hình thu thập tràn lan và đề xuất lưu trữ minh bạch.',
            minWords: 115, targetMaxWords: 195,
            keywords: ['consent', 'minimal', 'breach', 'trust', 'nonetheless', 'furthermore', 'transparent', 'accountable'],
            sample: 'Modern educational platforms routinely justify harvesting broad behavioral telemetry as fuel for personalized recommendations. Nonetheless, accumulating unnecessary contact lists, background location pings, or voice archives dramatically widens the blast radius of any future security breach. When learners realize progress syncing works seamlessly using strictly minimal study identifiers, intrusive permissions look indefensible. Furthermore, publishing plain-language deletion controls keeps developers accountable and earns durable user trust.'
        },
        {
          id: 'wr_b2_9', level: 'B2', category: 'Chuyển đổi Năng lượng Sạch',
          title: 'So sánh ưu – nhược điểm của pin lưu trữ lưới điện với thủy điện tích năng',
          instruction: 'Viết 125–185 từ phân tích tốc độ phản hồi giây của pin lithium với độ bền hàng chục năm của hồ tích năng.',
          minWords: 115, targetMaxWords: 195,
          keywords: ['grid', 'intermittent', 'storage', 'latency', 'nonetheless', 'geography', 'lifespan', 'balanced'],
          sample: 'Scaling solar and wind generation introduces acute midday surpluses followed by sharp evening ramps once households switch on cooling units. Utility-scale lithium batteries stabilize grid frequency within milliseconds and require minimal land; nonetheless, their chemical cells degrade over a decade and cover short duration peaks best. By contrast, pumped-storage hydro demands rugged mountain geography and heavy civil capital, yet delivers multi-hour capacity across fifty-year lifespans. A balanced transition pairs rapid batteries with durable topographical reservoirs.'
        },
        {
          id: 'wr_b2_10', level: 'B2', category: 'Văn hóa Đọc Sâu Thời AI',
          title: 'Bàn về ranh giới giữa tóm tắt nhanh bằng AI và tự đọc tài liệu gốc',
          instruction: 'Viết 125–185 từ chỉ ra khi nào tóm tắt hữu ích và rủi ro mất tư duy phản biện nếu bỏ qua ngữ cảnh gốc.',
          minWords: 115, targetMaxWords: 195,
          keywords: ['synthesis', 'nuance', 'primary', 'efficiency', 'however', 'thereby', 'skepticism', 'judgment'],
          sample: 'Automated document summaries save analysts precious hours when screening dozens of preliminary industry briefs for relevant leads. However, treating compressed bullet points as a full substitute for reading primary research risks stripping away critical caveats, sample limitations, and dissenting footnotes. Over time, habitual reliance on pre-digested synthesis can dull the healthy skepticism needed to spot subtle flawed premises. Sound professional judgment therefore pairs initial triage speed with deep primary reading on decisive files.'
        },
        {
            id: 'wr_c1_7', level: 'C1', category: 'Kinh tế Học & Đo lường Hiệu suất',
            title: 'Phân tích Định luật Goodhart khi chỉ số định lượng biến thành mục tiêu cứng nhắc',
            instruction: 'Viết 150–215 từ giải thích cơ chế thao túng chỉ số và cách phối hợp kiểm định định tính.',
            minWords: 140, targetMaxWords: 225,
            keywords: ['proxy', 'distort', 'compliance', 'rigor', 'whereas', 'albeit', 'qualitative', 'incentive'],
            sample: 'Quantitative benchmarks bring welcome clarity to sprawling organizations, yet elevating a single proxy metric into an inflexible target routinely distorts underlying behavior. In customer-support centers graded exclusively on call-handling speed, agents predictably fragment complex inquiries into repeated transfers—satisfying compliance dashboards while aggravating users. Whereas numeric thresholds deter blatant slack, metric-driven incentives erode institutional rigor whenever nuance is sacrificed to speed. Governance remains durable only when leaders pair dashboard ratios with qualitative file audits, albeit at slightly higher oversight cost.'
        },
        {
            id: 'wr_c1_8', level: 'C1', category: 'Đổi mới Y tế & Tự động hóa Sàng lọc',
            title: 'Đánh giá mô hình "Bác sĩ kiểm chứng cuối" trong chẩn đoán hình ảnh hỗ trợ AI',
            instruction: 'Viết 150–215 từ phân tích rủi ro chủ quan (automation complacency) và trách nhiệm pháp lý lâm sàng.',
            minWords: 140, targetMaxWords: 225,
            keywords: ['triage', 'complacency', 'diagnostic', 'liability', 'nevertheless', 'thereby', 'vigilance', 'calibrated'],
            sample: 'Computer-vision models now screen thousands of thoracic scans overnight with enviable consistency, flagging subtle nodules that fatigued human eyes might miss at the end of a long shift. Nevertheless, integrating automated triage into routine clinics introduces an insidious behavioral hazard: automation complacency. Once clinicians trust high-accuracy alerts implicitly, their diagnostic vigilance during edge-case anomalies quietly erodes—raising thorny questions of clinical liability when false negatives slip past unnoticed. Training curricula must therefore cultivate calibrated skepticism alongside workflow speed.'
        },
        {
            id: 'wr_c1_9', level: 'C1', category: 'Chính sách Nhà ở & Hạ tầng Giao thông',
            title: 'Biện luận mối liên hệ giữa phát triển định hướng giao thông công cộng (TOD) và công bằng nhà ở',
            instruction: 'Viết 150–215 từ lý giải vì sao xây metro dễ đẩy giá thuê quanh ga nếu thiếu quỹ nhà ở thu nhập hỗn hợp.',
            minWords: 140, targetMaxWords: 225,
            keywords: ['displacement', 'transit', 'affordability', 'zoning', 'conversely', 'consequently', 'commuter', 'equitable'],
            sample: 'High-capacity rail corridors promise to slash regional emissions and untangle chronic highway bottlenecks across expanding metropolitan basins. Conversely, upgrading station districts without parallel zoning reform frequently triggers land speculation that prices out long-standing service workers—forcing low-income commuters back into distant, car-dependent suburbs. Consequently, transit investment achieves equitable climate impact only when paired upfront with mixed-income inclusionary housing covenants near major interchanges, preventing clean mobility from displacing the households that rely on it daily.'
        },
        {
            id: 'wr_c1_10', level: 'C1', category: 'Ngôn ngữ Học thuật & Phản biện Sách',
            title: 'So sánh cách tiếp cận bảo chứng nguồn dữ liệu mở trong nghiên cứu khoa học xã hội',
            instruction: 'Viết 150–215 từ đánh giá lợi ích tái lập (replication) với gánh nặng chi phí làm sạch dữ liệu ẩn danh.',
            minWords: 140, targetMaxWords: 225,
            keywords: ['replication', 'anonymize', 'credibility', 'burden', 'whereas', 'furthermore', 'transparency', 'protocol'],
            sample: 'Open-data mandates have dramatically improved empirical credibility across social science journals by allowing independent reviewers to stress-test statistical models against raw observations. Whereas full repository disclosure exposes fragile p-hacking patterns early, small field teams face a steep operational burden when attempting to anonymize longitudinal household interviews without stripping vital demographic texture. Furthermore, funders seldom reimburse the weeks spent writing clean replication code. Sustainable scientific transparency therefore requires dedicated data-curation grants alongside strict publication protocols.'
        },
        {
            id: 'wr_c2_7', level: 'C2', category: 'Triết học Khoa học & Dữ liệu Lớn',
            title: 'Phê phán ảo tưởng "dữ liệu tự nói lên sự thật" khi bỏ qua khung lý thuyết dẫn đường',
            instruction: 'Viết 160–240 từ biện luận về tính tải lý thuyết của quan sát (theory-ladenness) và nhiễu tương quan giả.',
            minWords: 150, targetMaxWords: 255,
            keywords: ['spurious', 'epistemic', 'framework', 'empiricism', 'albeit', 'conversely', 'inductive', 'taxonomy'],
            sample: 'Enthusiasts of massive data mining occasionally proclaim the obsolescence of causal theory, insinuating that sufficiently dense correlation matrices allow numbers to speak unmediated truth. Such naive empiricism overlooks a foundational epistemic constraint: every measurement taxonomy already embeds prior theoretical assumptions about which phenomena deserve counting and which anomalies remain invisible. Albeit impressive for pattern triage, pure inductive scanning proliferates spurious coincidences indistinguishable from genuine mechanism without disciplined counterfactual hypotheses. Rigorous inquiry therefore pairs computational scale with explicit explanatory models.'
        },
        {
            id: 'wr_c2_8', level: 'C2', category: 'Luật Quốc tế & Quản trị Đại dương',
            title: 'Đánh giá ranh giới đạo đức và pháp lý trong khai thác khoáng sản đáy biển sâu',
            instruction: 'Viết 160–240 từ đối chiếu nhu cầu kim loại chuyển đổi xanh với nguyên tắc Di sản Chung của Nhân loại.',
            minWords: 150, targetMaxWords: 255,
            keywords: ['abyssal', 'precautionary', 'extractive', 'heritage', 'whereas', 'notwithstanding', 'irreparable', 'stewardship'],
            sample: 'Advocates for seabed polymetallic harvesting frame abyssal dredging as an indispensable shortcut to securing cobalt and nickel for electric-vehicle supply chains without clearing terrestrial rainforests. Notwithstanding such green utilitarian calculus, benthic ecologists emphasize that sediment plumes across millennia-old nodule fields could inflict irreparable harm upon poorly cataloged deep-sea ecosystems. Under the Common Heritage of Mankind doctrine, commercial expediency cannot justly override strict precautionary stewardship while baseline recovery rates remain largely speculative.'
        },
        {
            id: 'wr_c2_9', level: 'C2', category: 'Lý luận Đô thị & Ký ức Kiến trúc',
            title: 'Bàn về ranh giới giữa bảo tồn di sản sống và biến phố cổ thành bảo tàng thương mại hóa',
            instruction: 'Viết 160–240 từ phân tích nghịch lý chỉnh trang đô thị làm mất cư dân gốc (disneyfication).',
            minWords: 150, targetMaxWords: 255,
            keywords: ['authenticity', 'gentrification', 'vernacular', 'facade', 'conversely', 'thereby', 'tenancy', 'continuity'],
            sample: 'Well-intentioned heritage ordinances routinely rescue crumbling vernacular timber facades from wholesale demolition, yet aesthetic preservation frequently unleashes commercial gentrification that hollows out neighborhood continuity. When rising property levies replace neighborhood tailors and wet markets with boutique souvenir galleries catering solely to weekend visitors, intact streetscapes atrophy into curated stage sets devoid of everyday civic tenancy. Authentic urban stewardship must therefore safeguard affordable residential leases alongside historic masonry, preserving a living community rather than an embalmed facade.'
        },
        {
            id: 'wr_c2_10', level: 'C2', category: 'Tu từ Chính sách & Quản trị Rủi ro',
            title: 'Phân tích nghệ thuật truyền thông bất định khoa học trước công chúng trong khủng hoảng',
            instruction: 'Viết 160–240 từ lý giải vì sao che giấu sai số lại hủy hoại niềm tin nhanh hơn việc thừa nhận cập nhật bằng chứng.',
            minWords: 150, targetMaxWords: 255,
            keywords: ['candor', 'uncertainty', 'credibility', 'provisional', 'whereas', 'nonetheless', 'recalibration', 'patronizing'],
            sample: 'During fast-moving public emergencies, nervous officials frequently suppress confidence intervals out of fear that admitting provisional knowledge will breed panic or invite partisan ridicule. Yet such patronizing certainty extracts a far steeper toll once emerging evidence forces abrupt guidance recalibration: audiences interpret revised mandates not as honest scientific learning, but as concealed incompetence. Conversely, transparent candor about what early datasets resolve—and what remains genuinely contingent—builds resilient public credibility across unavoidable policy pivots.'
        }
    ];

    const SPEAKING_PROMPTS = [
        {
            id: 'sp_a1_1', level: 'A1', topic: 'Chào hỏi & Đọc nối cụm âm chuẩn',
            title: 'Đọc rõ phụ âm cuối /s/, /z/, /t/ trong câu ngắn hằng ngày',
            ipaNotes: ['breakfast /ˈbrek.fəst/', 'schedules /ˈʃedʒ.uːlz/', 'starts /stɑːrts/'],
            lines: [
                'Good morning. / My shift starts / at eight o’clock.',
                'I always pack my notebook / and check my schedule / before breakfast.',
                'Please close the door / and leave the keys / on the desk.'
            ],
            tip: 'Ngắt nhịp nhẹ ở mỗi dấu gạch chéo (/), bật rõ âm cuối /t/, /s/, /z/ khi thu âm.'
        },
        {
            id: 'sp_a1_2', level: 'A1', topic: 'Đọc số giờ, giá tiền & tên riêng',
            title: 'Phát âm tách bạch cặp số hay nhầm (13 vs 30, 15 vs 50)',
            ipaNotes: ['thirteen /ˌθɜːrˈtiːn/', 'thirty /ˈθɜːr.ti/', 'fifteen /ˌfɪfˈtiːn/'],
            lines: [
                'Room thirteen / is on the third floor, / next to thirty-two.',
                'The train leaves / at seven fifteen, / not seven fifty.',
                'Can you spell the surname / C-H-A-N / slowly please?'
            ],
            tip: 'Với số -teen nhấn mạnh âm tiết sau (thir-TEEN); với số -ty nhấn âm đầu (THIR-ty).'
        },
        {
            id: 'sp_a1_3', level: 'A1', topic: 'Đặt đồ uống & Hỏi giá',
            title: 'Phát âm rõ cụm thanh toán và âm cuối /p/, /k/, /t/',
            ipaNotes: ['cup /kʌp/', 'milk /mɪlk/', 'price /praɪs/'],
            lines: [
                'Hello, / I would like one hot coffee / with fresh milk, please.',
                'How much is / this small cup / and the banana cake?',
                'Here is fifty thousand; / keep the receipt / in the bag.'
            ],
            tip: 'Không nuốt âm /k/ trong “milk” và bật rõ phụ âm cuối /s/ trong “price” khi hỏi giá.'
        },
        {
            id: 'sp_a1_4', level: 'A1', topic: 'Giới thiệu gia đình & Sở thích',
            title: 'Giữ nhịp đều câu đơn Thì Hiện tại đơn',
            ipaNotes: ['sister /ˈsɪs.tər/', 'cooks /kʊks/', 'weekend /ˈwiːk.end/'],
            lines: [
                'I live with my parents / and one younger sister / near the park.',
                'My father reads newspapers, / and my mother cooks dinner / at six.',
                'Every weekend, / we ride bikes / and visit our grandparents.'
            ],
            tip: 'Chia rõ s/es ở động từ ngôi ba số ít (cooks, reads) để không mất âm cuối.'
        },
        {
            id: 'sp_a1_5', level: 'A1', mode: 'impromptu',
            topic: 'Phản xạ: Tự giới thiệu bản thân',
            title: 'Nói 30 giây giới thiệu tên, công việc/học tập & thói quen sáng',
            prepSec: 15, speakSec: 30, minWords: 20,
            situation: 'Bạn gặp một đồng nghiệp quốc tế mới trong buổi cà phê sáng. Hãy giới thiệu nhanh về bạn và lịch buổi sáng.',
            cuePoints: [
                'Tên của bạn và thành phố đang sống',
                'Bạn đang làm nghề gì hoặc học ngành nào',
                '2 việc bạn thường làm vào mỗi sáng'
            ],
            targetKeywords: ['name', 'live', 'work', 'study', 'morning', 'usually', 'coffee', 'breakfast'],
            ipaNotes: ['morning /ˈmɔːr.nɪŋ/', 'usually /ˈjuː.ʒu.ə.li/'],
            tip: 'Dùng câu ngắn rõ chủ ngữ + động từ, nói chậm rãi đều hơi trong 30 giây.',
            sample: 'Hello, my name is Linh and I live in Da Nang. I work in an office near the river. Every morning, I usually wake up at six thirty, drink coffee, eat a quick breakfast, and go to work by bus.'
        },
        {
            id: 'sp_a1_6', level: 'A1', mode: 'impromptu',
            topic: 'Phản xạ: Hẹn ăn trưa & Chỉ đường ngắn',
            title: 'Nói 30 giây rủ bạn đi ăn trưa và chỉ chỗ quán gần công ty',
            prepSec: 15, speakSec: 30, minWords: 20,
            situation: 'Giờ nghỉ trưa sắp tới, bạn rủ bạn cùng nhóm ra quán quen gần văn phòng.',
            cuePoints: [
                'Mấy giờ bắt đầu đi ăn trưa hôm nay',
                'Quán nằm ở đâu (thẳng, rẽ trái/phải)',
                'Món gì ngon hoặc giá hợp lý ở đó'
            ],
            targetKeywords: ['lunch', 'today', 'clock', 'walk', 'straight', 'left', 'near', 'noodles'],
            ipaNotes: ['straight /streɪt/', 'lunch /lʌntʃ/'],
            tip: 'Chú ý âm /tʃ/ ở cuối từ “lunch” và âm /str/ ở đầu từ “straight”.',
            sample: 'Hi, are you free for lunch today? Let us meet at twelve o’clock near the main gate. Just walk straight for two minutes and turn left. There is a clean noodle shop next to the bank with fresh food.'
        },
        {
            id: 'sp_a2_1', level: 'A2', topic: 'Hội thoại Đặt hẹn & Nối âm',
            title: 'Luyện nối âm phụ âm–nguyên âm trong yêu cầu lịch sự',
            ipaNotes: ['check in /tʃek‿ɪn/', 'pick it up /pɪk‿ɪt‿ʌp/', 'turn it off /tɜːrn‿ɪt‿ɒf/'],
            lines: [
                'Could you check in / at the front desk / and pick up your badge?',
                'Let’s set up a quick call / at ten o’clock tomorrow.',
                'Please drop it off / at the main gate / before five thirty.'
            ],
            tip: 'Nối mượt các cụm “check_in”, “pick_it_up”, “set_up” nhưng giữ nguyên trọng âm từ chính.'
        },
        {
            id: 'sp_a2_2', level: 'A2', topic: 'Hỏi đường & Thanh toán cửa hàng',
            title: 'Nhịp lên giọng ở câu hỏi Yes/No và xuống giọng ở Wh-questions',
            ipaNotes: ['receipt /rɪˈsiːt/ (âm p câm)', 'change /tʃeɪndʒ/'],
            lines: [
                'Excuse me, / where is the nearest subway station? (↘)',
                'Would you like a paper receipt / or an email copy? (↗ / ↘)',
                'Everything fits nicely; / I’ll pay by card, please.'
            ],
            tip: 'Chú ý chữ “p” câm trong “receipt” (/rɪˈsiːt/) và xuống giọng ở cuối câu Wh-question.'
        },
        {
            id: 'sp_a2_3', level: 'A2', topic: 'Hỏi thông tin chuyến đi & Hành lý',
            title: 'Đọc mạch lạc cặp câu hỏi kiểm tra cổng lên máy bay',
            ipaNotes: ['luggage /ˈlʌɡ.ɪdʒ/', 'boarding /ˈbɔːr.dɪŋ/', 'aisle /aɪl/ (s câm)'],
            lines: [
                'Excuse me, / which gate does the flight / to Tokyo leave from?',
                'Could I choose a window seat / instead of an aisle seat?',
                'My luggage is under ten kilos, / so I can carry it onboard.'
            ],
            tip: 'Không đọc âm /s/ trong “aisle” (/aɪl/) và bật rõ đuôi /dʒ/ của “luggage”.'
        },
        {
            id: 'sp_a2_4', level: 'A2', topic: 'Mô tả sự cố giao hàng nhanh',
            title: 'Nhấn âm trọng tâm khi báo sai sót đơn hàng qua điện thoại',
            ipaNotes: ['package /ˈpæk.ɪdʒ/', 'damaged /ˈdæm.ɪdʒd/', 'replace /rɪˈpleɪs/'],
            lines: [
                'I ordered two glass bottles online, / but one arrived damaged yesterday.',
                'I already took clear photos / of the box and shipping label.',
                'Could your store send a replacement / before this Saturday?'
            ],
            tip: 'Tách rõ đuôi -ed trong “ordered” (/d/) và “damaged” (/dʒd/) khi tường thuật quá khứ.'
        },
        {
            id: 'sp_a2_5', level: 'A2', mode: 'impromptu',
            topic: 'Phản xạ: Xin đổi lịch hẹn bác sĩ / họp nhóm',
            title: 'Nói 30 giây xin dời lịch hẹn sang ngày khác lịch sự',
            prepSec: 15, speakSec: 30, minWords: 30,
            situation: 'Chiều nay bạn có việc đột xuất không thể tới lịch hẹn lúc 3 giờ. Gọi điện báo trước và hẹn lại sáng mai.',
            cuePoints: [
                'Lời xin lỗi và nói rõ lịch hẹn lúc mấy giờ hôm nay',
                'Lý do bận đột xuất ngắn gọn',
                'Đề xuất khung giờ mới sáng mai và hỏi xác nhận'
            ],
            targetKeywords: ['sorry', 'meeting', 'today', 'because', 'busy', 'tomorrow', 'morning', 'confirm'],
            ipaNotes: ['tomorrow /təˈmɒr.əʊ/', 'confirm /kənˈfɜːrm/'],
            tip: 'Giữ tông giọng lịch sự, dùng “Could we move...” hoặc “Would tomorrow morning work?”.',
            sample: 'Hello, I am very sorry, but I cannot attend our meeting at three o’clock today because a client asked for urgent support. Could we move our schedule to ten tomorrow morning instead? Please call back to confirm if that time is okay for you.'
        },
        {
            id: 'sp_a2_6', level: 'A2', mode: 'impromptu',
            topic: 'Phản xạ: Kể lại một ngày cuối tuần đáng nhớ',
            title: 'Nói 30 giây kể chuyện quá khứ với thì Quá khứ đơn chuẩn',
            prepSec: 15, speakSec: 30, minWords: 30,
            situation: 'Sáng thứ Hai đồng nghiệp hỏi cuối tuần vừa rồi bạn đã làm gì. Hãy kể lại 2–3 hoạt động bằng Quá khứ đơn.',
            cuePoints: [
                'Bạn đã đi đâu và đi cùng ai cuối tuần qua',
                'Hoạt động ấn tượng nhất đã làm',
                'Cảm giác của bạn khi kết thúc chuyến đi'
            ],
            targetKeywords: ['weekend', 'went', 'friends', 'visited', 'food', 'weather', 'enjoyed', 'great'],
            ipaNotes: ['visited /ˈvɪz.ɪ.tɪd/', 'enjoyed /ɪnˈdʒɔɪd/'],
            tip: 'Kiểm soát động từ quá khứ bất quy tắc (went, ate, saw) và đuôi /ɪd/ ở “visited”.',
            sample: 'Last weekend I went to a quiet beach town with two close friends. We visited an old market in the morning and tried fresh seafood for lunch. The weather stayed cool and sunny all afternoon, so we really enjoyed our short trip and felt great.'
        },
        {
            id: 'sp_b1_1', level: 'B1', topic: 'Thuyết trình ngắn Văn phòng',
            title: 'Nhấn trọng âm từ khóa thông báo cập nhật tiến độ',
            ipaNotes: ['procedure /prəˈsiː.dʒər/', 'schedule /ˈskedʒ.uːl/', 'approval /əˈpruː.vəl/'],
            lines: [
                'According to our latest schedule, / the northern warehouse / is ready for inspection.',
                'Wait until the supervisor signs the form / before moving the pallets.',
                'Once we receive final approval, / we’ll share the slides / with every department.'
            ],
            tip: 'Đặt hơi nhấn vào động từ & danh từ mang tin mới (LATEST schedule, NORTHERN warehouse, FINAL approval).'
        },
        {
            id: 'sp_b1_2', level: 'B1', topic: 'Bày tỏ quan điểm có lý do',
            title: 'Giữ nhịp đều qua mệnh đề nhượng bộ & nguyên nhân',
            ipaNotes: ['although /ɔːlˈðəʊ/', 'efficient /ɪˈfɪʃ.ənt/', 'priority /praɪˈɒr.ə.ti/'],
            lines: [
                'Although digital manuals save paper, / new staff still appreciate / a quick live demo.',
                'Because customs clearance took longer than expected, / we notified clients right away.',
                'Clear customer feedback / should always remain / our top priority.'
            ],
            tip: 'Nghỉ nửa nhịp ở dấu phẩy giữa vế phụ và vế chính để giọng nói rành mạch, không hụt hơi.'
        },
        {
            id: 'sp_b1_3', level: 'B1', topic: 'Giải thích quy trình đào tạo nhân sự mới',
            title: 'Liên kết bước trình tự bằng First / Next / Finally rõ ràng',
            ipaNotes: ['checklist /ˈtʃek.lɪst/', 'mentor /ˈmen.tɔːr/', 'feedback /ˈfiːd.bæk/'],
            lines: [
                'First, / every new team member receives / a concise first-week checklist.',
                'Next, / they shadow a senior colleague / during two live customer calls.',
                'Finally, / we gather weekly feedback / so nobody feels overwhelmed on the job.'
            ],
            tip: 'Ngắt nhẹ 0.3s sau các từ nối chuyển bước (First, Next, Finally) để người nghe dễ theo dõi.'
        },
        {
            id: 'sp_b1_4', level: 'B1', topic: 'Thảo luận thói quen di chuyển xanh',
            title: 'Cân bằng câu điều kiện & câu so sánh mượt mà',
            ipaNotes: ['commute /kəˈmjuːt/', 'reliable /rɪˈlaɪ.ə.bəl/', 'emission /ɪˈmɪʃ.ən/'],
            lines: [
                'If city buses arrive every ten minutes, / more drivers will switch willingly.',
                'Taking the train is noticeably calmer / than fighting evening traffic alone.',
                'Even small weekly shifts / lower fuel bills and neighborhood noise together.'
            ],
            tip: 'Nhấn mạnh từ so sánh “noticeably CALMER” để làm nổi bật tương phản ý.'
        },
        {
            id: 'sp_b1_5', level: 'B1', mode: 'impromptu',
            topic: 'Phản xạ: Đề xuất làm việc kết hợp (Hybrid Work)',
            title: 'Nói 45 giây nêu quan điểm về làm việc từ xa 2 ngày/tuần',
            prepSec: 15, speakSec: 45, minWords: 45,
            situation: 'Quản lý hỏi ý kiến nhóm về việc thử nghiệm làm việc tại nhà thứ Ba và thứ Năm. Hãy nêu 2 lợi ích và 1 quy tắc phối hợp.',
            cuePoints: [
                'Lợi ích tiết kiệm thời gian di chuyển & tập trung sâu',
                'Cách đảm bảo trao đổi nhanh giữa các thành viên (check-in)',
                'Kết luận ngắn gọn kêu gọi thử nghiệm 1 tháng'
            ],
            targetKeywords: ['remote', 'commute', 'focus', 'however', 'therefore', 'flexible', 'meeting', 'team'],
            ipaNotes: ['flexible /ˈflek.sə.bəl/', 'commute /kəˈmjuːt/'],
            tip: 'Dùng cấu trúc: Quan điểm → 2 lý do (First / Moreover) → Lưu ý (However) → Chốt (Therefore).',
            sample: 'In my opinion, working remote two days a week offers huge benefits for our team. First, staff save nearly an hour of daily commute time and begin focused work earlier. Moreover, a flexible schedule reduces stress before tight deadlines. However, we should keep a ten-minute morning meeting online so everyone stays aligned. Therefore, I suggest testing this plan for one month.'
        },
        {
            id: 'sp_b1_6', level: 'B1', mode: 'impromptu',
            topic: 'Phản xạ: Góp ý cải thiện quy trình phục vụ khách',
            title: 'Nói 45 giây chỉ ra 1 điểm nghẽn và đề xuất giải pháp thực tế',
            prepSec: 15, speakSec: 45, minWords: 45,
            situation: 'Khách hàng phàn nàn màn hình thanh toán di động hay bị lỗi và chậm phản hồi. Hãy trình bày vấn đề và cách sửa.',
            cuePoints: [
                'Mô tả tình trạng khách hàng gặp phải trên điện thoại',
                'Ảnh hưởng đến tỷ lệ hoàn tất đơn hàng',
                'Đề xuất 2 bước khắc phục cụ thể cho đội kỹ thuật'
            ],
            targetKeywords: ['customer', 'mobile', 'payment', 'problem', 'because', 'recommend', 'improve', 'faster'],
            ipaNotes: ['recommend /ˌrek.əˈmend/', 'payment /ˈpeɪ.mənt/'],
            tip: 'Nhấn mạnh động từ hành động “recommend” và “improve” khi chuyển sang phần giải pháp.',
            sample: 'Recently, several customers told us that our mobile payment screen becomes very slow during evening hours. Because the confirm button moves off the screen, many buyers quit before finishing their order. Although our product catalog looks clean, this checkout problem lowers daily sales. Therefore, I recommend keeping the pay button fixed at the bottom to improve user speed and conversion.'
        },
        {
            id: 'sp_b2_1', level: 'B2', topic: 'Đàm phán hợp đồng & Thương lượng',
            title: 'Giữ ngữ điệu bình tĩnh, chắc chắn khi đề xuất nhượng bộ',
            ipaNotes: ['compromise /ˈkɒm.prə.maɪz/', 'warranty /ˈwɒr.ən.ti/', 'guarantee /ˌɡær.ənˈtiː/'],
            lines: [
                'We understand your timeline constraints; / however, a twelve-month warranty / requires higher component grades.',
                'What if we guarantee delivery / within ten business days / in exchange for an upfront deposit?',
                'Let’s review both clauses together / so neither side faces hidden risk.'
            ],
            tip: 'Tránh nói đều đều: hạ nhẹ tông ở vế nhượng bộ và nhấn chắc vào con số điều khoản.'
        },
        {
            id: 'sp_b2_2', level: 'B2', topic: 'Tóm tắt số liệu & Biểu đồ',
            title: 'Phân tách chuỗi số liệu và xu hướng tăng giảm',
            ipaNotes: ['fluctuated /ˈflʌk.tʃu.eɪ.tɪd/', 'steadily /ˈsted.əl.i/', 'revenue /ˈrev.ə.njuː/'],
            lines: [
                'Notice the sharp contrast / between quarter two / and quarter three.',
                'While hardware revenue fluctuated slightly, / subscription renewals grew steadily / by eighteen percent.',
                'As a result, / operating margins stabilized / ahead of winter demand.'
            ],
            tip: 'Trọng âm từ “revenue” rơi vào âm tiết đầu (/ˈRE-və-njuː/), không nhấn âm hai.'
        },
        {
            id: 'sp_b2_3', level: 'B2', topic: 'Thuyết phục nâng cấp bảo mật nội bộ',
            title: 'Nhấn logic nhân quả và đánh đổi thời gian vs rủi ro',
            ipaNotes: ['authentication /ɔːˌθen.tɪˈkeɪ.ʃən/', 'vulnerability /ˌvʌl.nər.əˈbɪl.ə.ti/', 'breach /briːtʃ/'],
            lines: [
                'Whereas strong passwords used to suffice, / remote dashboards now demand multi-factor authentication.',
                'Yes, / signing in takes an extra ten seconds; / nevertheless, one credential breach costs far more.',
                'Once automated alerts roll out, / teams can detect unusual access before damage spreads.'
            ],
            tip: 'Tạo độ dừng ngắn sau “Yes,” để thừa nhận sự bất tiện trước khi phản biện bằng “nevertheless”.'
        },
        {
            id: 'sp_b2_4', level: 'B2', topic: 'Đánh giá chỉ số giữ chân người dùng',
            title: 'Phân biệt dữ liệu bề mặt và nguyên nhân gốc rễ',
            ipaNotes: ['onboarding /ˈɒn.bɔːr.dɪŋ/', 'retention /rɪˈten.ʃən/', 'discrepancy /dɪˈskrep.ən.si/'],
            lines: [
                'Surface sign-ups doubled last quarter; / consequently, early reports sounded overly optimistic.',
                'Digging into week-five retention, / however, revealed an alarming drop after trial expiration.',
                'By simplifying first-day onboarding, / we directly address why promising users drifted away.'
            ],
            tip: 'Giữ trọng âm rõ ở các danh từ ghép “week-FIVE reTENtion” và “FIRST-day ONboarding”.'
        },
        {
            id: 'sp_b2_5', level: 'B2', mode: 'impromptu',
            topic: 'Phản xạ: Đề xuất phương án dự phòng nhà cung ứng',
            title: 'Nói 45 giây trình bày rủi ro đứt gãy nguồn cung & cách phòng ngừa',
            prepSec: 15, speakSec: 45, minWords: 60,
            situation: 'Trong cuộc họp điều hành, bạn báo cáo nguy cơ phụ thuộc 1 nhà cung cấp duy nhất sau sự cố kẹt cảng tuần trước.',
            cuePoints: [
                'Hậu quả khi chỉ dùng 1 nhà cung cấp duy nhất',
                'Đề xuất chia tỷ lệ đơn cho nhà cung cấp dự phòng + tồn kho đệm',
                'Lập luận tại sao chi phí tăng nhẹ vẫn đáng để bảo vệ ngân sách'
            ],
            targetKeywords: ['supplier', 'bottleneck', 'inventory', 'mitigate', 'whereas', 'consequently', 'backup', 'budget'],
            ipaNotes: ['mitigate /ˈmɪt.ɪ.ɡeɪt/', 'inventory /ˈɪn.vən.tɔːr.i/'],
            tip: 'Dùng từ nối đối lập “Whereas / Although” để thuyết phục ban giám đốc về bài toán chi phí.',
            sample: 'Last week’s port delay proved how vulnerable our assembly line becomes when relying on one regional supplier. Whereas lean inventory saved warehouse costs last year, a single bottleneck nearly triggered contract penalties. Consequently, we should qualify a backup vendor and keep ten days of safety inventory. Although dual-sourcing slightly lifts unit prices, it mitigates disruption risk and protects our annual budget.'
        },
        {
            id: 'sp_b2_6', level: 'B2', mode: 'impromptu',
            topic: 'Phản xạ: Tranh luận về học thực hành vs học thuộc lòng',
            title: 'Nói 45 giây bảo vệ mô hình đánh giá năng lực thực tế',
            prepSec: 15, speakSec: 45, minWords: 60,
            situation: 'Một đồng nghiệp cho rằng kiểm tra trắc nghiệm nhanh là đủ. Hãy phản biện nhẹ nhàng và đề xuất kết hợp thực hành.',
            cuePoints: [
                'Thừa nhận ưu điểm chấm nhanh của trắc nghiệm (nhượng bộ)',
                'Chỉ ra hạn chế của trí nhớ ngắn hạn khi gặp việc thật',
                'Đề xuất kết hợp kiểm tra phản xạ ngắn và bài tập tình huống'
            ],
            targetKeywords: ['assessment', 'memorization', 'practical', 'evidence', 'nonetheless', 'furthermore', 'skills', 'evaluate'],
            ipaNotes: ['memorization /ˌmem.ər.aɪˈzeɪ.ʃən/', 'evaluate /ɪˈvæl.ju.eɪt/'],
            tip: 'Dùng “nonetheless” hoặc “however” ngay sau câu thừa nhận ưu điểm để giữ lập luận cân bằng.',
            sample: 'Multiple-choice quizzes certainly let training teams grade hundreds of papers quickly; nonetheless, high test scores often reflect short-term memorization rather than genuine workplace capability. When learners complete practical tasks such as resolving client data errors, reviewers see clear evidence of transferable skills. Furthermore, real simulations discourage last-minute cramming. Therefore, we should evaluate candidates using both timed checks and applied projects.'
        },
        {
            id: 'sp_c1_1', level: 'C1', topic: 'Bài giảng Kinh tế Hành vi',
            title: 'Diễn đạt lập luận học thuật có độ nhấn tương phản',
            ipaNotes: ['procrastination /prəˌkræs.tɪˈneɪ.ʃən/', 'inertia /ɪˈnɜː.ʃə/', 'autonomy /ɔːˈtɒn.ə.mi/'],
            lines: [
                'Traditional models assume individuals evaluate returns rationally / and enroll immediately.',
                'In practice, however, / status-quo bias leads nearly forty percent of staff / to postpone signing up.',
                'Freedom of choice remained intact, / yet shifting the default / neutralized everyday procrastination.'
            ],
            tip: 'Tách rõ cụm tương phản “In practice, HOWEVER,” với khoảng ngừng 0.4s để người nghe nắm cấu trúc.'
        },
        {
            id: 'sp_c1_2', level: 'C1', topic: 'Báo cáo Kỹ thuật & Môi trường',
            title: 'Đọc trôi chảy thuật ngữ đa âm tiết tốc độ tự nhiên',
            ipaNotes: ['desalination /ˌdiː.sæl.ɪˈneɪ.ʃən/', 'cardiovascular /ˌkɑːr.di.əʊˈvæs.kjə.lər/', 'telemetry /təˈlem.ə.tri/'],
            lines: [
                'Continuous seamless rails / lower peak decibel readings / by nearly a third.',
                'Chronic nighttime rumble elevates cardiovascular stress / even when residents do not wake.',
                'Pairing rapid algorithmic screening with human judgment / buys coastal teams vital extra hours.'
            ],
            tip: 'Luyện riêng các từ dài 4–5 âm tiết trước (“de-sal-i-NA-tion”, “car-di-o-VAS-cu-lar”) rồi ghép vào câu.'
        },
        {
            id: 'sp_c1_3', level: 'C1', topic: 'Phân tích Minh bạch ESG & Kiểm toán',
            title: 'Điều tiết nhịp điệu câu phức nhiều mệnh đề quan hệ',
            ipaNotes: ['auditable /ˈɔː.dɪ.tə.bəl/', 'credibility /ˌkred.əˈbɪl.ə.ti/', 'albeit /ɔːlˈbiː.ɪt/'],
            lines: [
                'Ambitious net-zero pledges attract headlines, / albeit resting frequently / on unverifiable offsets.',
                'Institutional analysts increasingly discount glossy claims / unless backed by auditable upstream metrics.',
                'Only enforceable supply-chain targets / can restore genuine analytical credibility.'
            ],
            tip: 'Giữ trường độ ổn định qua mệnh đề rào đón “albeit resting frequently...” tránh nói liến thoáng.'
        },
        {
            id: 'sp_c1_4', level: 'C1', topic: 'Giáo dục Ngôn ngữ & Truy xuất Chủ động',
            title: 'Truyền đạt sự tương phản rõ giữa thụ động và sản xuất chủ động',
            ipaNotes: ['retrieval /rɪˈtriː.vəl/', 'spontaneous /spɒnˈteɪ.ni.əs/', 'paradox /ˈpær.ə.dɒks/'],
            lines: [
                'Extensive reading builds passive recognition; / conversely, / fluent speech demands rapid active retrieval.',
                'Without timed speaking sprints, / rich contextual cues disguise / how fragile word recall remains.',
                'Interleaving comprehension with spaced production / bridges recognition and spontaneous expression.'
            ],
            tip: 'Nhấn mạnh cặp đối lập PASSIVE recognition vs ACTIVE retrieval.'
        },
        {
            id: 'sp_c1_5', level: 'C1', mode: 'impromptu',
            topic: 'Phản xạ Học thuật: Giám sát con người với AI dự báo',
            title: 'Nói 60 giây phân tích ranh giới tin cậy của mô hình dự báo tự động',
            prepSec: 15, speakSec: 60, minWords: 75,
            situation: 'Hội đồng kỹ thuật thảo luận có nên tự động hóa hoàn toàn cảnh báo bão dựa trên mô hình học sâu hay giữ khâu kiểm duyệt chuyên gia.',
            cuePoints: [
                'Lợi thế tốc độ xử lý dữ liệu lớn của thuật toán',
                'Điểm mù khi gặp hiện tượng thời tiết cực đoan chưa từng có tiền lệ',
                'Kiến nghị mô hình phối hợp người–máy (human-in-the-loop) để nâng độ tin cậy'
            ],
            targetKeywords: ['algorithmic', 'historical', 'anomalies', 'oversight', 'nevertheless', 'consequently', 'calibration', 'reliable'],
            ipaNotes: ['anomalies /əˈnɒm.ə.liz/', 'calibration /ˌkæl.ɪˈbreɪ.ʃən/'],
            tip: 'Dùng ngôn ngữ rào đón học thuật (“tend to”, “appear to”) và kết nối mượt giữa luận điểm kỹ thuật với trách nhiệm công.',
            sample: 'Rapid algorithmic forecasting offers undeniable speed advantages by processing decades of coastal telemetry in minutes. Because emergency teams gain critical lead time, automation strongly supports early alerts. Nevertheless, statistical systems learn mainly from historical patterns, so rare climate anomalies tend to trigger underestimated projections without physical calibration. Consequently, retaining experienced human oversight is far from redundant; pairing machine screening with domain verification ensures far more reliable public warnings.'
        },
        {
            id: 'sp_c1_6', level: 'C1', mode: 'impromptu',
            topic: 'Phản xạ Học thuật: Ảo giác thông thạo & Học chủ động',
            title: 'Nói 60 giây lý giải vì sao đọc hiểu tốt nhưng vẫn ngập ngừng khi nói',
            prepSec: 15, speakSec: 60, minWords: 75,
            situation: 'Bạn trình bày trước nhóm học viên trung cấp giải thích nguyên nhân tâm lý của hiện tượng "hiểu hết khi đọc nhưng bí từ khi nói".',
            cuePoints: [
                'Cơ chế nhận diện thụ động nhờ ngữ cảnh văn bản (illusion of competence)',
                'Áp lực truy xuất chủ động dưới giới hạn thời gian khi giao tiếp',
                'Chiến lược kết hợp đầu vào và truy xuất ngắt quãng (active retrieval)'
            ],
            targetKeywords: ['illusion', 'recognition', 'retrieval', 'productive', 'conversely', 'nonetheless', 'fluency', 'context'],
            ipaNotes: ['recognition /ˌrek.əɡˈnɪʃ.ən/', 'spontaneous /spɒnˈteɪ.ni.əs/'],
            tip: 'Giữ tốc độ 110–145 WPM vừa phải, đặt khoảng nghỉ rõ giữa nguyên nhân và giải pháp.',
            sample: 'Many intermediate learners feel frustrated because they understand articles easily yet freeze during live conversations. Psychologists explain this gap through the illusion of competence: reading offers rich visual context that triggers passive recognition without training active recall. Conversely, speaking under time pressure requires rapid productive retrieval. Nonetheless, reading remains valuable; learners simply need to alternate comprehension with timed speaking sprints and spaced review to build genuine fluency.'
        },
        {
            id: 'sp_c2_1', level: 'C2', topic: 'Tranh biện Điều hành & Chính sách',
            title: 'Làm chủ nhịp ngắt nhấn ở câu đảo ngữ & sắc thái phản biện',
            ipaNotes: ['notwithstanding /ˌnɒt.wɪθˈstæn.dɪŋ/', 'precedent /ˈpres.ɪ.dənt/', 'scrutiny /ˈskruː.tɪ.ni/'],
            lines: [
                'Not until systemic failures expose hidden leverage / do boards scrutinize routine audits.',
                'Had early thresholds triggered independent review, / costly litigation might well have been averted.',
                'Clarity of thought, / far from signaling simplicity, / remains the truest hallmark of precision.'
            ],
            tip: 'Đặt trọng âm nhấn mạnh vào “Not unTIL” và trợ động từ đảo “DO boards” / “HAD early thresholds”.'
        },
        {
            id: 'sp_c2_2', level: 'C2', topic: 'Đọc diễn ngôn Tu từ & Ngụ ý',
            title: 'Truyền tải sắc thái châm biếm nhẹ và kiểm soát trường độ câu dài',
            ipaNotes: ['epistemology /ɪˌpɪs.təˈmɒl.ə.dʒi/', 'sardonic /sɑːrˈdɒn.ɪk/', 'ambiguous /æmˈbɪɡ.ju.əs/'],
            lines: [
                'Calling a six-month meeting over three office chairs / "breathtaking speed" / reveals quiet editorial irony.',
                'Stacking ornamental jargon / shifts the interpretive burden unfairly / onto the reader.',
                'Every clause in rigorous prose / ought to earn its keep / through analytical clarity.'
            ],
            tip: 'Hạ tốc độ nhẹ (~0.9x) ở cụm đặt trong ngoặc kép để làm nổi bật sắc thái ngụ ý.'
        },
        {
            id: 'sp_c2_3', level: 'C2', topic: 'Chủ quyền Nhận thức & Tối ưu hóa Công',
            title: 'Giữ độ vang chắc khi phân biệt hiệu quả toán học và tính chính danh',
            ipaNotes: ['normative /ˈnɔːr.mə.tɪv/', 'legitimacy /lɪˈdʒɪt.ə.mə.si/', 'pluralism /ˈplʊr.ə.lɪ.zəm/'],
            lines: [
                'Whenever civic allocation bows solely to predictive optimization, / technical efficiency masquerades as neutrality.',
                'Every mathematical objective function / silently encodes normative tradeoffs / about whose hardship matters.',
                'Durable policy demands contestable reasoning / rather than opaque proprietary scores.'
            ],
            tip: 'Tách rõ phụ âm đầu cụm “technical efficiency MASQUERADES” và giữ nhịp trang trọng.'
        },
        {
            id: 'sp_c2_4', level: 'C2', topic: 'Dịch thuật Văn học & Nhịp điệu Ngôn từ',
            title: 'Cân bằng đối xứng ngữ pháp trong lập luận tu từ bậc cao',
            ipaNotes: ['cadence /ˈkeɪ.dəns/', 'fidelity /fɪˈdel.ə.ti/', 'banality /bəˈnæl.ə.ti/'],
            lines: [
                'Strict lexical fidelity / frequently yields wooden syntax / that betrays living cadence.',
                'Conversely, / unbridled domestication risks erasing / the historical distance of foreign literature.',
                'Enduring translation negotiates an exacting truce / between foreign texture and supple English.'
            ],
            tip: 'Hạ nhẹ giọng ở cuối hai vế song song để làm rõ cấu trúc đối xứng C2.'
        },
        {
            id: 'sp_c2_5', level: 'C2', mode: 'impromptu',
            topic: 'Phản xạ C2: Trách nhiệm giải trình trước rủi ro hệ thống',
            title: 'Nói 60 giây phản biện lỗ hổng ủy ban phân tán trong quản trị rủi ro',
            prepSec: 15, speakSec: 60, minWords: 85,
            situation: 'Tại phiên điều trần hội đồng quản trị, bạn phản biện thói quen chia nhỏ trách nhiệm khiến không ai cảnh báo sớm rủi ro tích tụ.',
            cuePoints: [
                'Nghịch lý ủy ban càng đông, trách nhiệm cá nhân càng mờ nhạt',
                'Dùng ít nhất 1 cấu trúc trang trọng (Not until / Notwithstanding / Had...)',
                'Đề xuất cơ chế leo thang độc lập buộc phải xem xét chứng cứ khó nghe'
            ],
            targetKeywords: ['accountability', 'systemic', 'oversight', 'ambiguous', 'notwithstanding', 'whereas', 'prudence', 'precedent'],
            ipaNotes: ['notwithstanding /ˌnɒt.wɪθˈstæn.dɪŋ/', 'accountability /əˌkaʊn.təˈbɪl.ə.ti/'],
            tip: 'Khởi đầu bằng một câu đảo ngữ sắc bén hoặc cụm tương phản “Notwithstanding...” để tạo uy lực diễn ngôn.',
            sample: 'Notwithstanding formal declarations of institutional prudence, dispersed committee oversight routinely dilutes personal accountability until no single officer owns emerging systemic risk. Whereas routine operational variances belong on automated dashboards, ambiguous strategic exposures demand unambiguous lines of escalation. Had early warning thresholds mandated independent review rather than discretionary memos, both regulatory precedent and public distrust might have been averted. Credible governance ultimately depends on enforceable incentives to confront uncomfortable evidence before crisis strikes.'
        },
        {
            id: 'sp_c2_6', level: 'C2', mode: 'impromptu',
            topic: 'Phản xạ C2: Thiên kiến hiện tại trong chính sách khí hậu',
            title: 'Nói 60 giây biện luận về công lý liên thế hệ và ngưỡng không thể đảo ngược',
            prepSec: 15, speakSec: 60, minWords: 85,
            situation: 'Bạn tranh biện ở diễn đàn chính sách phản đối việc áp tỷ lệ chiết khấu quá cao khiến thiệt hại khí hậu tương lai bị xem nhẹ.',
            cuePoints: [
                'Bất đối xứng giữa cử tri hôm nay và thế hệ chưa sinh',
                'Điểm gãy vật lý không tuân theo quy ước kế toán tài chính',
                'Khuyến nghị ràng buộc hiến định bảo vệ lợi ích dài hạn'
            ],
            targetKeywords: ['intergenerational', 'discount', 'irreversible', 'asymmetry', 'nevertheless', 'stewardship', 'mandate', 'threshold'],
            ipaNotes: ['irreversible /ˌɪr.ɪˈvɜːr.sə.bəl/', 'asymmetry /eɪˈsɪm.ə.tri/'],
            tip: 'Duy trì nhịp tự tin, tránh vấp ở các từ đa âm tiết (“in-ter-gen-e-RA-tion-al”, “ir-re-VER-si-ble”).',
            sample: 'Conventional fiscal models routinely apply steep discount rates that make catastrophic climate damage fifty years ahead appear negligible on today’s balance sheet. Built on a stark political asymmetry—wherein current voters bear transition costs while future citizens hold no ballot—short electoral horizons reward delay. Nevertheless, irreversible physical thresholds in sea-level rise care nothing for accounting convenience. Only enforceable long-horizon stewardship mandates can stop present comfort from foreclosing future livability.'
        },
        // --- INTERACTIVE 3-TURN BRANCHING ROLEPLAYS (A1 -> C2, 2 PER LEVEL) ---
        {
            id: 'sp_a1_7',
            level: 'A1',
            mode: 'roleplay',
            topic: 'Giao tiếp quán cà phê',
            title: 'Hội thoại 3 lượt: Gọi đồ uống & thanh toán',
            partnerName: 'Barista (Nhân viên quán)',
            prepSec: 10,
            speakSec: 20,
            ipaNotes: ['coffee /ˈkɔː.fi/', 'please /pliːz/', 'receipt /rɪˈsiːt/'],
            tip: 'Trả lời ngắn gọn, lịch sự bằng “I would like…”, “please” và chú ý máy sẽ hỏi vặn theo đúng lựa chọn của bạn.',
            turns: [
                {
                    partnerLine: 'Good morning! Welcome to Green Leaf Cafe. What would you like to order today?',
                    cuePoints: ['Nói đồ uống bạn muốn (coffee / tea / juice)', 'Chọn nóng hay đá (hot / iced)'],
                    minWords: 7,
                    targetKeywords: ['like', 'please', 'coffee', 'tea', 'iced', 'hot'],
                    branches: [
                        { id: 'tea', label: 'Chọn trà', matchAny: ['tea', 'matcha', 'juice'], partnerReply: 'Nice choice! Our tea and juice are freshly made every morning.', followUpHint: 'Bạn vừa chọn trà/nước ép, barista hỏi thêm về cỡ ly & đường.' },
                        { id: 'coffee', label: 'Chọn cà phê', matchAny: ['coffee', 'latte', 'espresso', 'americano'], partnerReply: 'Great, fresh espresso beans today! Coffee is our most popular drink.', followUpHint: 'Barista khen bạn chọn đúng món nổi tiếng và hỏi cỡ ly.' }
                    ],
                    defaultBranch: { partnerReply: 'Sure, we can make that right away for you.', followUpHint: 'Barista xác nhận món và chuyển sang hỏi kích cỡ.' },
                    sampleReply: 'Good morning. I would like one iced coffee, please.'
                },
                {
                    partnerLine: 'Would you like a medium or large size, and is it for here or to go?',
                    cuePoints: ['Chọn size (medium / large)', 'Nói uống tại quán (for here) hoặc mang đi (to go)'],
                    minWords: 7,
                    targetKeywords: ['medium', 'large', 'here', 'go', 'cup', 'please'],
                    branches: [
                        { id: 'togo', label: 'Mang đi (To go)', matchAny: ['to go', 'takeaway', 'take away'], partnerReply: 'Got it, I will pack it in a takeaway cup with a lid for you.', followUpHint: 'Khách chọn mang đi → quán chuẩn bị ly nắp đậy.' },
                        { id: 'here', label: 'Uống tại quán', matchAny: ['for here', 'sit', 'stay'], partnerReply: 'Wonderful! Feel free to take a seat by the window.', followUpHint: 'Khách ngồi lại → quán mời ra bàn gần cửa sổ.' }
                    ],
                    defaultBranch: { partnerReply: 'No problem, I have noted your size preference.', followUpHint: 'Xong phần gọi món, chuyển sang thanh toán.' },
                    sampleReply: 'Medium size, please. And it is to go because I have a class soon.'
                },
                {
                    partnerLine: 'Your total is four dollars and fifty cents. How would you like to pay, cash or card?',
                    cuePoints: ['Chọn tiền mặt (cash) hoặc thẻ (card)', 'Xin hóa đơn nếu cần & cảm ơn'],
                    minWords: 7,
                    targetKeywords: ['cash', 'card', 'pay', 'thank', 'receipt', 'keep'],
                    branches: [
                        { id: 'card', label: 'Trả thẻ', matchAny: ['card', 'tap', 'credit'], partnerReply: 'Please tap your card on the screen here. All set—have a lovely day!', followUpHint: 'Thanh toán thẻ thành công.' },
                        { id: 'cash', label: 'Trả tiền mặt', matchAny: ['cash', 'money', 'dollars'], partnerReply: 'Thank you, here is your change and receipt. Enjoy your drink!', followUpHint: 'Trả tiền mặt và nhận tiền thừa thành công.' }
                    ],
                    defaultBranch: { partnerReply: 'Thank you very much! Your drink will be ready at the counter in two minutes.', followUpHint: 'Hoàn tất giao dịch.' },
                    sampleReply: 'I will pay by card, please. No receipt needed, thank you!'
                }
            ]
        },
        {
            id: 'sp_a1_8',
            level: 'A1',
            mode: 'roleplay',
            topic: 'Hỏi đường & di chuyển',
            title: 'Hội thoại 3 lượt: Hỏi đường ra ga tàu điện',
            partnerName: 'Local Resident (Người dân)',
            prepSec: 10,
            speakSec: 20,
            ipaNotes: ['station /ˈsteɪ.ʃən/', 'straight /streɪt/', 'minutes /ˈmɪn.ɪts/'],
            tip: 'Dùng cấu trúc “Excuse me, how can I get to…” và lặp lại mốc rẽ để chắc chắn mình nghe đúng.',
            turns: [
                {
                    partnerLine: 'Hi there! You look a bit lost. Can I help you find a place nearby?',
                    cuePoints: ['Hỏi đường tới ga tàu / trạm xe buýt (train station / bus stop)', 'Nói tên tuyến hoặc địa điểm'],
                    minWords: 7,
                    targetKeywords: ['excuse', 'station', 'bus', 'where', 'please', 'near'],
                    branches: [
                        { id: 'train', label: 'Tìm ga tàu', matchAny: ['train', 'station', 'subway', 'metro'], partnerReply: 'Oh, Central Station is actually quite close to this street.', followUpHint: 'Người dân chỉ mốc đường đi tới ga tàu.' },
                        { id: 'bus', label: 'Tìm trạm xe buýt', matchAny: ['bus', 'stop', 'market'], partnerReply: 'Sure! The main bus stop is right near the city square.', followUpHint: 'Người dân hướng dẫn tới trạm xe buýt trung tâm.' }
                    ],
                    defaultBranch: { partnerReply: 'Of course! That place is easy to reach from here.', followUpHint: 'Chuyển sang mô tả khoảng cách và hướng đi.' },
                    sampleReply: 'Excuse me, yes! Could you tell me where the nearest train station is, please?'
                },
                {
                    partnerLine: 'Walk straight for two blocks, then turn left at the big bank. Would you prefer walking or taking a taxi?',
                    cuePoints: ['Xác nhận lại 2 ngã tư và rẽ trái ở ngân hàng', 'Chọn đi bộ (walk) hay taxi'],
                    minWords: 7,
                    targetKeywords: ['walk', 'taxi', 'straight', 'left', 'bank', 'minutes'],
                    branches: [
                        { id: 'walk', label: 'Đi bộ', matchAny: ['walk', 'foot', 'minutes'], partnerReply: 'Walking is great today—it takes only five minutes on foot!', followUpHint: 'Hỏi thêm xem có cần lưu ý gì trên đường không.' },
                        { id: 'taxi', label: 'Bắt taxi', matchAny: ['taxi', 'cab', 'grab'], partnerReply: 'If you have heavy bags, a taxi right at the corner takes two minutes.', followUpHint: 'Gợi ý chỗ bắt taxi nhanh.' }
                    ],
                    defaultBranch: { partnerReply: 'Yes, just follow the main road and look for the blue sign.', followUpHint: 'Chốt hướng dẫn đường đi.' },
                    sampleReply: 'Okay, straight for two blocks and left at the bank. I will walk there today.'
                },
                {
                    partnerLine: 'You will see a green clock tower right next to the entrance. Anything else I can help with?',
                    cuePoints: ['Cảm ơn nhiệt tình', 'Chúc một ngày tốt lành'],
                    minWords: 6,
                    targetKeywords: ['thank', 'help', 'great', 'day', 'clear', 'appreciate'],
                    branches: [
                        { id: 'thanks', label: 'Cảm ơn & chào tạm biệt', matchAny: ['thank', 'help', 'day'], partnerReply: 'You are very welcome! Have a safe and pleasant trip!', followUpHint: 'Kết thúc hội thoại tự nhiên.' }
                    ],
                    defaultBranch: { partnerReply: 'No problem at all. Enjoy your stay in our city!', followUpHint: 'Hoàn tất hỏi đường.' },
                    sampleReply: 'No, that is very clear now. Thank you so much for your help and have a great day!'
                }
            ]
        },
        {
            id: 'sp_a2_7',
            level: 'A2',
            mode: 'roleplay',
            topic: 'Du lịch & khách sạn',
            title: 'Hội thoại 3 lượt: Nhận phòng khách sạn & đổi phòng yên tĩnh',
            partnerName: 'Receptionist (Lễ tân)',
            prepSec: 12,
            speakSec: 20,
            ipaNotes: ['reservation /ˌrez.əˈveɪ.ʃən/', 'quiet /ˈkwaɪ.ət/', 'breakfast /ˈbrek.fəst/'],
            tip: 'Dùng thì quá khứ đơn khi nhắc việc đặt phòng trước đó (“I booked online yesterday”) và lịch sự nêu yêu cầu cụ thể.',
            turns: [
                {
                    partnerLine: 'Good afternoon, welcome to Harbor Hotel! How may I assist you with check-in today?',
                    cuePoints: ['Nói bạn có đặt phòng trước (reservation / booked)', 'Nêu loại phòng & số đêm lưu trú'],
                    minWords: 9,
                    targetKeywords: ['reservation', 'booked', 'name', 'nights', 'room', 'check'],
                    branches: [
                        { id: 'single', label: 'Phòng đơn / tiêu chuẩn', matchAny: ['single', 'standard', 'one person'], partnerReply: 'Thank you! I see your standard room reservation for two nights here.', followUpHint: 'Lễ tân thấy mã đặt phòng và kiểm tra yêu cầu đặc biệt.' },
                        { id: 'double', label: 'Phòng đôi / gia đình', matchAny: ['double', 'family', 'view'], partnerReply: 'Found it! Your double room is ready on the second floor.', followUpHint: 'Lễ tân chuẩn bị xong phòng tầng 2.' }
                    ],
                    defaultBranch: { partnerReply: 'Let me check your name in our booking list—yes, here it is!', followUpHint: 'Chuyển sang nhu cầu đặc biệt về phòng.' },
                    sampleReply: 'Good afternoon. I have a reservation under Minh for two nights in a double room.'
                },
                {
                    partnerLine: 'Your current room faces the main street. Is that okay, or do you have any special room request?',
                    cuePoints: ['Xin đổi sang phòng yên tĩnh hơn (quiet / garden side)', 'Giải thích lý do (dễ ngủ / làm việc)'],
                    minWords: 10,
                    targetKeywords: ['quiet', 'noise', 'street', 'change', 'higher', 'sleep'],
                    branches: [
                        { id: 'quiet', label: 'Đổi phòng yên tĩnh', matchAny: ['quiet', 'noise', 'loud', 'sleep', 'back'], partnerReply: 'Certainly! We have a quiet room facing the garden on the fifth floor.', followUpHint: 'Khách yêu cầu yên tĩnh → đổi lên tầng 5 hướng vườn.' },
                        { id: 'keep', label: 'Giữ nguyên phòng', matchAny: ['okay', 'fine', 'view', 'street'], partnerReply: 'Alright, the city view from the street side is actually lovely at night.', followUpHint: 'Khách đồng ý phòng hướng phố.' }
                    ],
                    defaultBranch: { partnerReply: 'Let me move you to a calmer wing on a higher floor at no extra cost.', followUpHint: 'Chốt phương án đổi phòng.' },
                    sampleReply: 'Could I change to a quiet room, please? The street noise makes it hard for me to sleep.'
                },
                {
                    partnerLine: 'Done! Here is your key card. Do you need breakfast hours or Wi-Fi information?',
                    cuePoints: ['Hỏi giờ ăn sáng hoặc mật khẩu Wi-Fi', 'Cảm ơn lễ tân'],
                    minWords: 8,
                    targetKeywords: ['breakfast', 'wifi', 'time', 'morning', 'thank', 'floor'],
                    branches: [
                        { id: 'breakfast', label: 'Hỏi giờ ăn sáng', matchAny: ['breakfast', 'eat', 'morning', 'food'], partnerReply: 'Breakfast is served from 6:30 to 9:30 AM on the ground floor.', followUpHint: 'Cung cấp giờ ăn sáng xong xuôi.' },
                        { id: 'wifi', label: 'Hỏi Wi-Fi', matchAny: ['wifi', 'internet', 'password'], partnerReply: 'The Wi-Fi password is printed inside your key folder. Enjoy your stay!', followUpHint: 'Cung cấp thông tin Wi-Fi xong xuôi.' }
                    ],
                    defaultBranch: { partnerReply: 'Breakfast starts at 6:30 AM and Wi-Fi details are on the card. Enjoy your stay!', followUpHint: 'Hoàn tất nhận phòng.' },
                    sampleReply: 'Yes, what time is breakfast served tomorrow morning, and could I get the Wi-Fi password? Thank you!'
                }
            ]
        },
        {
            id: 'sp_a2_8',
            level: 'A2',
            mode: 'roleplay',
            topic: 'Mua sắm & đổi trả',
            title: 'Hội thoại 3 lượt: Đổi áo bị lỗi / sai cỡ tại cửa hàng',
            partnerName: 'Store Clerk (Nhân viên cửa hàng)',
            prepSec: 12,
            speakSec: 20,
            ipaNotes: ['exchange /ɪksˈtʃeɪndʒ/', 'size /saɪz/', 'refund /ˈriː.fʌnd/'],
            tip: 'Trình bày rõ vấn đề của sản phẩm (quá chật / bị rách đường chỉ) và nêu rõ bạn muốn đổi cỡ hay hoàn tiền.',
            turns: [
                {
                    partnerLine: 'Hello! Welcome back to Urban Wear. Are you looking to buy something new or return an item?',
                    cuePoints: ['Nói bạn muốn đổi hoặc trả chiếc áo mua hôm qua', 'Nhắc có mang theo hóa đơn (receipt)'],
                    minWords: 9,
                    targetKeywords: ['exchange', 'return', 'shirt', 'jacket', 'bought', 'receipt'],
                    branches: [
                        { id: 'exchange', label: 'Muốn đổi cỡ/mẫu', matchAny: ['exchange', 'change', 'size', 'different'], partnerReply: 'Of course, we can check another size for you right away.', followUpHint: 'Nhân viên hỏi chi tiết vấn đề.' },
                        { id: 'refund', label: 'Muốn hoàn tiền', matchAny: ['refund', 'money back', 'return'], partnerReply: 'I understand. Let me check the item and your receipt first.', followUpHint: 'Nhân viên kiểm tra hóa đơn để hoàn tiền.' }
                    ],
                    defaultBranch: { partnerReply: 'Sure, please show me the item and the receipt.', followUpHint: 'Chuyển sang hỏi lý do đổi trả.' },
                    sampleReply: 'Hi, I bought this jacket yesterday and I would like to exchange it. Here is my receipt.'
                },
                {
                    partnerLine: 'Thank you for the receipt. May I ask what the problem is—wrong size or a defect?',
                    cuePoints: ['Giải thích lý do: quá chật (too small/tight) hoặc bị lỗi đường may (broken zipper / stain)', 'Nêu rõ cỡ/màu muốn đổi'],
                    minWords: 10,
                    targetKeywords: ['small', 'tight', 'large', 'medium', 'zipper', 'broken'],
                    branches: [
                        { id: 'size_issue', label: 'Vấn đề kích cỡ', matchAny: ['size', 'small', 'tight', 'big', 'large', 'medium'], partnerReply: 'No worries! Let me grab a larger size from the shelf to see if it fits better.', followUpHint: 'Đổi sang size phù hợp.' },
                        { id: 'defect', label: 'Sản phẩm bị lỗi', matchAny: ['broken', 'hole', 'stain', 'defect', 'zipper'], partnerReply: 'Oh, sorry about that quality issue! We will definitely replace it immediately.', followUpHint: 'Xử lý lỗi sản phẩm nhanh chóng.' }
                    ],
                    defaultBranch: { partnerReply: 'Thanks for telling us—let me bring a fresh one from our stockroom.', followUpHint: 'Chuẩn bị hàng mới cho khách.' },
                    sampleReply: 'It is a little too tight around the shoulders, so I need a medium size instead of small.'
                },
                {
                    partnerLine: 'We only have medium in dark blue, or I can issue a full refund to your card. Which works better for you?',
                    cuePoints: ['Chốt lựa chọn: lấy màu xanh đậm (dark blue) hoặc chọn hoàn tiền (refund)', 'Cảm ơn nhân viên'],
                    minWords: 9,
                    targetKeywords: ['blue', 'refund', 'card', 'fine', 'take', 'thank'],
                    branches: [
                        { id: 'take_blue', label: 'Chấp nhận màu mới', matchAny: ['blue', 'color', 'take it', 'try'], partnerReply: 'Great choice! Dark blue looks very sharp. Here is your new bag.', followUpHint: 'Đổi thành công sang màu mới.' },
                        { id: 'take_refund', label: 'Chọn hoàn tiền', matchAny: ['refund', 'money', 'card', 'back'], partnerReply: 'All done—the full refund will appear on your card within two days.', followUpHint: 'Hoàn tiền thành công.' }
                    ],
                    defaultBranch: { partnerReply: 'All processed for you! Thank you for shopping with us.', followUpHint: 'Hoàn tất đổi trả.' },
                    sampleReply: 'Dark blue in medium sounds great to me! Let me take that one, thank you.'
                }
            ]
        },
        {
            id: 'sp_b1_7',
            level: 'B1',
            mode: 'roleplay',
            topic: 'Phỏng vấn xin việc',
            title: 'Hội thoại 4 lượt: Phỏng vấn vị trí nhân viên vận hành / điều phối',
            partnerName: 'Hiring Manager (Trưởng phòng tuyển dụng)',
            prepSec: 15,
            speakSec: 20,
            ipaNotes: ['experience /ɪkˈspɪr.i.əns/', 'deadline /ˈded.laɪn/', 'coordinate /koʊˈɔːr.dɪ.neɪt/'],
            tip: 'Dùng thì quá khứ khi kể thành tích cụ thể (“Last year I managed…”) và cấu trúc STAR ngắn ở lượt xử lý áp lực.',
            turns: [
                {
                    partnerLine: 'Thanks for coming in today. Could you briefly introduce your background and why this role interests you?',
                    cuePoints: ['Giới thiệu kinh nghiệm chính (1–2 năm / dự án từng làm)', 'Nêu lý do bạn hợp với công việc điều phối'],
                    minWords: 14,
                    targetKeywords: ['experience', 'team', 'project', 'organized', 'role', 'skills'],
                    branches: [
                        { id: 'tech_ops', label: 'Thiên về quy trình & dữ liệu', matchAny: ['data', 'schedule', 'process', 'system', 'report'], partnerReply: 'Strong process habits are exactly what our operations desk needs right now.', followUpHint: 'Nhà tuyển dụng đánh giá cao tư duy quy trình.' },
                        { id: 'people_ops', label: 'Thiên về phối hợp đội nhóm', matchAny: ['team', 'client', 'communicate', 'support', 'customer'], partnerReply: 'Cross-team communication is critical here, especially during peak weeks.', followUpHint: 'Nhà tuyển dụng chú ý kỹ năng giao tiếp.' }
                    ],
                    defaultBranch: { partnerReply: 'Thank you, that gives me a clear picture of your background.', followUpHint: 'Chuyển sang câu hỏi tình huống áp lực.' },
                    sampleReply: 'I have two years of experience coordinating schedules for a small team. I enjoy solving daily bottlenecks and keeping projects organized.'
                },
                {
                    partnerLine: 'Tell me about a time you faced a tight deadline. How did you handle the pressure without dropping quality?',
                    cuePoints: ['Nêu tình huống thực tế (sự cố / dồn đơn)', 'Nói rõ hành động ưu tiên việc quan trọng (prioritize) & kết quả'],
                    minWords: 15,
                    targetKeywords: ['deadline', 'prioritize', 'calm', 'split', 'delivered', 'quality'],
                    branches: [
                        { id: 'prioritize', label: 'Chia nhỏ & ưu tiên việc', matchAny: ['prioritize', 'urgent', 'first', 'split', 'checklist'], partnerReply: 'Breaking urgent tasks down cleanly shows great practical judgment.', followUpHint: 'Hỏi tiếp về thói quen báo cáo rủi ro.' },
                        { id: 'delegate', label: 'Nhờ hỗ trợ & phối hợp', matchAny: ['asked', 'colleague', 'team', 'help', 'shared'], partnerReply: 'Knowing when to escalate or share workload prevents silent delays.', followUpHint: 'Đánh giá cao việc chủ động phối hợp.' }
                    ],
                    defaultBranch: { partnerReply: 'Staying calm and communicating early is always valuable under pressure.', followUpHint: 'Chuyển sang lượt hỏi về cách làm việc nhóm.' },
                    sampleReply: 'Last quarter, a supplier delayed delivery by two days. I prioritized urgent client orders first and updated everyone early so we still met the deadline.'
                },
                {
                    partnerLine: 'What if a teammate disagrees with your schedule plan during a busy week? How would you resolve it?',
                    cuePoints: ['Lắng nghe lý do của đồng nghiệp', 'Đối chiếu số liệu / mục tiêu chung để thống nhất phương án'],
                    minWords: 14,
                    targetKeywords: ['listen', 'perspective', 'data', 'compromise', 'goal', 'solution'],
                    branches: [
                        { id: 'data_align', label: 'Giải quyết bằng dữ liệu chung', matchAny: ['data', 'facts', 'priority', 'evidence', 'deadline'], partnerReply: 'Focusing on facts instead of ego keeps meetings constructive and fast.', followUpHint: 'Chốt sang lượt hỏi cuối về kỳ vọng cá nhân.' },
                        { id: 'empathy_align', label: 'Lắng nghe & dung hòa', matchAny: ['listen', 'understand', 'compromise', 'together'], partnerReply: 'Respectful listening builds long-term trust inside the team.', followUpHint: 'Chuẩn bị kết thúc phỏng vấn.' }
                    ],
                    defaultBranch: { partnerReply: 'That sounds like a balanced, professional approach to disagreement.', followUpHint: 'Chuyển sang câu hỏi chốt buổi phỏng vấn.' },
                    sampleReply: 'I would listen to their concerns first, compare our workload data together, and find a compromise that protects the main team goal.'
                },
                {
                    partnerLine: 'Finally, when could you start if selected, and do you have one quick question for us?',
                    cuePoints: ['Nói rõ thời gian có thể nhận việc (two weeks / next month)', 'Đặt 1 câu hỏi thông minh về mục tiêu 90 ngày đầu'],
                    minWords: 12,
                    targetKeywords: ['start', 'weeks', 'notice', 'first', 'training', 'expectations'],
                    branches: [
                        { id: 'ask_goals', label: 'Hỏi mục tiêu 90 ngày', matchAny: ['goal', 'success', 'expect', 'ninety', 'months', 'priority'], partnerReply: 'Great question! Success in the first three months means cutting handoff delays by half. We will be in touch soon!', followUpHint: 'Ghi điểm nhờ câu hỏi định hướng kết quả.' }
                    ],
                    defaultBranch: { partnerReply: 'Thank you for your time today—our HR team will follow up by Friday!', followUpHint: 'Hoàn tất phỏng vấn.' },
                    sampleReply: 'I can start after a two-week notice. Could you share what top priority you expect for this role in the first three months?'
                }
            ]
        },
        {
            id: 'sp_b1_8',
            level: 'B1',
            mode: 'roleplay',
            topic: 'Thương lượng deadline',
            title: 'Hội thoại 3 lượt: Xin dời hạn nộp dự án với quản lý',
            partnerName: 'Team Lead (Trưởng nhóm)',
            prepSec: 15,
            speakSec: 20,
            ipaNotes: ['extension /ɪkˈsten.ʃən/', 'unexpected /ˌʌn.ɪkˈspek.tɪd/', 'deliver /dɪˈlɪv.ər/'],
            tip: 'Báo sớm trước khi trễ hạn, đưa ra phương án giao trước phần cốt lõi (MVP) thay vì chỉ xin lùi vô điều kiện.',
            turns: [
                {
                    partnerLine: 'Hey! Just checking in—are we still on track to submit the Q3 client report by tomorrow at 5 PM?',
                    cuePoints: ['Nói thẳng tiến độ hiện tại đang vướng một phát sinh', 'Giữ giọng điệu chủ động, có trách nhiệm'],
                    minWords: 12,
                    targetKeywords: ['actually', 'delay', 'missing', 'data', 'extension', 'honest'],
                    branches: [
                        { id: 'vendor_wait', label: 'Chờ dữ liệu đối tác', matchAny: ['data', 'client', 'missing', 'waiting', 'numbers'], partnerReply: 'Ah, missing raw numbers from the partner is tricky. How much is already written?', followUpHint: 'Quản lý hỏi phần nào đã hoàn thành.' },
                        { id: 'bug_scope', label: 'Lỗi kỹ thuật / phát sinh khối lượng', matchAny: ['bug', 'error', 'fix', 'testing', 'extra'], partnerReply: 'If testing caught a major error, rushing it out would hurt client trust. What is the gap?', followUpHint: 'Quản lý ưu tiên chất lượng nhưng muốn biết lộ trình cụ thể.' }
                    ],
                    defaultBranch: { partnerReply: 'Thanks for flagging this early instead of waiting until 4:59 PM tomorrow.', followUpHint: 'Chuyển sang bàn giải pháp giao hàng theo chặng.' },
                    sampleReply: 'To be honest, we hit an unexpected delay waiting for verified sales data, so I need to request a short extension.'
                },
                {
                    partnerLine: 'The client board meets Thursday morning. What realistic timeline and backup plan can you commit to?',
                    cuePoints: ['Đề xuất giao phần nháp hoàn chỉnh trước hạn cũ', 'Xin thêm 24 giờ cho phần số liệu cuối để kịp họp sáng thứ Năm'],
                    minWords: 14,
                    targetKeywords: ['draft', 'Wednesday', 'deliver', 'tomorrow', 'priority', 'review'],
                    branches: [
                        { id: 'phased_delivery', label: 'Giao 2 chặng (Draft trước)', matchAny: ['draft', 'first', 'summary', 'sections', 'part'], partnerReply: 'Sending the core summary tomorrow lets me review the story early. That helps a lot!', followUpHint: 'Quản lý đồng ý phương án giao 2 bước.' }
                    ],
                    defaultBranch: { partnerReply: 'Okay, locking in Wednesday afternoon still gives us buffer before Thursday morning.', followUpHint: 'Chốt mốc thời gian mới.' },
                    sampleReply: 'I can deliver the executive summary draft by tomorrow afternoon, and send the final verified charts by Wednesday at 3 PM for your review.'
                },
                {
                    partnerLine: 'Deal. Is there any blocker I should help unblock right now so Wednesday at 3 PM is 100% locked?',
                    cuePoints: ['Nhờ quản lý nhắc nhẹ bên liên quan hoặc phê duyệt khung mẫu', 'Cam kết cập nhật tiến độ giữa buổi'],
                    minWords: 11,
                    targetKeywords: ['appreciate', 'follow up', 'confirm', 'update', 'noon', 'guarantee'],
                    branches: [
                        { id: 'need_ping', label: 'Nhờ quản lý thúc giục đầu mối', matchAny: ['ping', 'remind', 'email', 'finance', 'partner', 'follow'], partnerReply: 'On it—I will email their manager right after this call and check your noon update.', followUpHint: 'Quản lý hỗ trợ gỡ nút thắt ngay.' }
                    ],
                    defaultBranch: { partnerReply: 'Great, ping me at noon tomorrow with your progress. Thanks for owning this!', followUpHint: 'Thương lượng thành công.' },
                    sampleReply: 'If you could follow up with the finance team today, that would be huge. I will send you an update at noon tomorrow.'
                }
            ]
        },
        {
            id: 'sp_b2_7',
            level: 'B2',
            mode: 'roleplay',
            topic: 'Xử lý khiếu nại khách hàng',
            title: 'Hội thoại 4 lượt: Xoa dịu khách hàng doanh nghiệp bị gián đoạn dịch vụ',
            partnerName: 'Enterprise Client (Khách hàng VIP)',
            prepSec: 15,
            speakSec: 20,
            ipaNotes: ['apologize /əˈpɑː.lə.dʒaɪz/', 'disruption /dɪsˈrʌp.ʃən/', 'compensation /ˌkɑːm.penˈseɪ.ʃən/'],
            tip: 'Đi qua đúng 4 bước: Thừa nhận thiệt hại → Nêu nguyên nhân kỹ thuật rõ ràng → Đưa phương án khắc phục/đền bù → Cam kết ngăn tái diễn.',
            turns: [
                {
                    partnerLine: 'Your platform went down for ninety minutes during our live sales campaign! This cost us real revenue. What is going on?',
                    cuePoints: ['Xin lỗi thẳng thắn & công nhận thiệt hại của khách', 'Tránh đổ lỗi cho khách hoặc né tránh'],
                    minWords: 15,
                    targetKeywords: ['apologize', 'inconvenience', 'understand', 'impact', 'priority', 'campaign'],
                    branches: [
                        { id: 'empathetic', label: 'Đồng cảm sâu & nhận trách nhiệm', matchAny: ['apologize', 'sorry', 'understand', 'impact', 'revenue', 'responsibility'], partnerReply: 'I appreciate you owning it instead of making excuses, but I need concrete answers now.', followUpHint: 'Khách dịu giọng đôi chút nhưng đòi câu trả lời rõ nguyên nhân.' }
                    ],
                    defaultBranch: { partnerReply: 'Apologies alone will not recover our lost orders. Tell me what actually failed.', followUpHint: 'Khách hỏi sâu nguyên nhân kỹ thuật.' },
                    sampleReply: 'I sincerely apologize for this disruption during your live campaign. I completely understand the financial impact this caused your team.'
                },
                {
                    partnerLine: 'Specifically, why did it happen and why did status alerts take twenty minutes to appear?',
                    cuePoints: ['Giải thích ngắn gọn nguyên nhân (nâng cấp CSDL / quá tải định tuyến)', 'Nêu cách đã khôi phục ổn định hoàn toàn'],
                    minWords: 15,
                    targetKeywords: ['database', 'traffic', 'resolved', 'backup', 'monitoring', 'cause'],
                    branches: [
                        { id: 'root_cause', label: 'Nêu rõ root cause & vá lỗi', matchAny: ['database', 'server', 'spike', 'routing', 'resolved', 'restored'], partnerReply: 'Okay, at least the engineering root cause makes sense. Now what about our losses today?', followUpHint: 'Khách chuyển sang yêu cầu đền bù.' }
                    ],
                    defaultBranch: { partnerReply: 'Your alerting delay still worries me. What are you offering to make this right?', followUpHint: 'Khách đòi bồi thường cụ thể.' },
                    sampleReply: 'A routine database update triggered a routing bottleneck under peak traffic. Our engineers rolled it back and services are fully restored now.'
                },
                {
                    partnerLine: 'Fair enough, services are back. Still, we expect an SLA credit or extension on our annual plan.',
                    cuePoints: ['Đề xuất tín dụng SLA / miễn phí tháng sử dụng', 'Tặng thêm kiểm tra kỹ thuật ưu tiên'],
                    minWords: 14,
                    targetKeywords: ['credit', 'invoice', 'extend', 'compensation', 'support', 'approve'],
                    branches: [
                        { id: 'credit_offer', label: 'Tặng SLA credit + hỗ trợ riêng', matchAny: ['credit', 'discount', 'month', 'refund', 'invoice'], partnerReply: 'A fifteen percent billing credit on this quarter’s invoice is reasonable. How do we prevent a repeat?', followUpHint: 'Khách chấp nhận mức đền bù, hỏi bước phòng ngừa.' }
                    ],
                    defaultBranch: { partnerReply: 'Please send that compensation proposal in writing today. What about long-term safeguards?', followUpHint: 'Hỏi giải pháp dài hạn.' },
                    sampleReply: 'We would like to apply a credit to your next invoice and assign a dedicated engineer to monitor your peak campaign hours.'
                },
                {
                    partnerLine: 'Send me the post-incident report by Friday. Can you guarantee automated failover before next month’s launch?',
                    cuePoints: ['Cam kết gửi báo cáo sự cố (post-mortem) đúng hạn', 'Nêu rõ cơ chế dự phòng tự động (failover) & kiểm thử tải'],
                    minWords: 14,
                    targetKeywords: ['guarantee', 'failover', 'report', 'Friday', 'redundant', 'prevent'],
                    branches: [
                        { id: 'locked_plan', label: 'Cam kết failover & báo cáo', matchAny: ['failover', 'report', 'friday', 'testing', 'redundant'], partnerReply: 'Good—deliver that report on Friday and we will keep our renewal on schedule.', followUpHint: 'Giữ chân khách hàng thành công.' }
                    ],
                    defaultBranch: { partnerReply: 'Alright, I will look for your email this Friday. Thanks for jumping on promptly.', followUpHint: 'Hoàn tất xử lý khủng hoảng.' },
                    sampleReply: 'Yes, you will have the full report by Friday afternoon, and we are adding automated failover plus load testing before next month.'
                }
            ]
        },
        {
            id: 'sp_b2_8',
            level: 'B2',
            mode: 'roleplay',
            topic: 'Đàm phán ngân sách',
            title: 'Hội thoại 3 lượt: Bảo vệ ngân sách đào tạo nhân sự trước CFO',
            partnerName: 'Chief Financial Officer (CFO)',
            prepSec: 15,
            speakSec: 20,
            ipaNotes: ['return on investment', 'retention /rɪˈten.ʃən/', 'pilot /ˈpaɪ.lət/'],
            tip: 'Nói ngôn ngữ tài chính với CFO: so sánh chi phí đào tạo với chi phí tuyển mới/nghỉ việc, và đề xuất thí điểm (pilot) trước khi nhân rộng.',
            turns: [
                {
                    partnerLine: 'We are freezing non-essential spending this quarter. Why should I approve thirty thousand dollars for staff training now?',
                    cuePoints: ['Thừa nhận bối cảnh thắt chặt chi tiêu', 'Gắn đào tạo với giảm tỷ lệ nghỉ việc hoặc tăng năng suất (ROI)'],
                    minWords: 15,
                    targetKeywords: ['turnover', 'productivity', 'cost', 'retention', 'investment', 'measurable'],
                    branches: [
                        { id: 'cost_saving', label: 'Nhấn mạnh tiết kiệm chi phí tuyển dụng', matchAny: ['turnover', 'replace', 'hiring', 'retention', 'leave'], partnerReply: 'Replacing senior engineers does cost far more than training—show me the numbers.', followUpHint: 'CFO quan tâm bài toán chi phí thay thế nhân sự.' },
                        { id: 'revenue_lift', label: 'Nhấn mạnh tăng tốc độ ra sản phẩm', matchAny: ['productivity', 'speed', 'errors', 'output', 'efficiency'], partnerReply: 'Efficiency gains are promising, provided they are not vague soft-skill workshops.', followUpHint: 'CFO đòi chỉ số đo lường cứng.' }
                    ],
                    defaultBranch: { partnerReply: 'Every department claims high ROI. How can we limit our upfront risk?', followUpHint: 'CFO hỏi cách giảm rủi ro ngân sách.' },
                    sampleReply: 'While I respect the freeze, replacing just two departing specialists costs more than this program. Targeted upskilling improves retention and cuts costly errors.'
                },
                {
                    partnerLine: 'Still, thirty thousand upfront is steep. Would you accept scaling it down or tying it to KPIs?',
                    cuePoints: ['Đề xuất giai đoạn thí điểm (pilot) với 1/3 ngân sách cho nhóm nòng cốt', 'Chốt KPI rõ ràng sau 8 tuần'],
                    minWords: 15,
                    targetKeywords: ['pilot', 'phase', 'budget', 'metrics', 'measure', 'weeks'],
                    branches: [
                        { id: 'pilot_phase', label: 'Đề xuất Pilot 1/3 ngân sách', matchAny: ['pilot', 'phase', 'small', 'ten', 'half', 'trial'], partnerReply: 'Starting with a smaller pilot cohort limits downside risk. What KPIs will prove it worked?', followUpHint: 'CFO cởi mở với phương án Pilot.' }
                    ],
                    defaultBranch: { partnerReply: 'A phased release makes much more financial sense. Define your success metrics.', followUpHint: 'Hỏi chỉ số đánh giá KPI.' },
                    sampleReply: 'Yes! Let us run a focused pilot with one-third of the budget for two product teams, measured against sprint error rates over eight weeks.'
                },
                {
                    partnerLine: 'If error rates drop by 15% in the pilot, I will unlock the rest. When do we review results?',
                    cuePoints: ['Chấp nhận ngưỡng 15% KPI', 'Hẹn ngày báo cáo đối soát cùng phòng Tài chính'],
                    minWords: 13,
                    targetKeywords: ['agree', 'benchmark', 'review', 'finance', 'report', 'weeks'],
                    branches: [
                        { id: 'kpi_locked', label: 'Chốt mốc đối soát với Tài chính', matchAny: ['review', 'eight', 'finance', 'data', 'track'], partnerReply: 'Approved for Phase One. Send the pilot charter over and let us check back in eight weeks.', followUpHint: 'Chốt phê duyệt ngân sách giai đoạn 1.' }
                    ],
                    defaultBranch: { partnerReply: 'Sounds disciplined. Go ahead and submit the pilot request today.', followUpHint: 'Hoàn tất đàm phán.' },
                    sampleReply: 'Agreed—15% is a fair benchmark. Let us schedule a joint review with Finance in week nine to verify the savings before Phase Two.'
                }
            ]
        },
        {
            id: 'sp_c1_7',
            level: 'C1',
            mode: 'roleplay',
            topic: 'Quản trị công nghệ & AI',
            title: 'Hội thoại 4 lượt: Phản biện triển khai AI tự động chấm hồ sơ nhân sự',
            partnerName: 'VP of People & Legal Counsel',
            prepSec: 15,
            speakSec: 20,
            ipaNotes: ['algorithmic bias', 'accountability /əˌkaʊn.təˈbɪl.ə.ti/', 'auditability'],
            tip: 'Dùng ngôn ngữ điều hành sắc sảo (albeit, safeguard, human-in-the-loop) và biết cách nhượng bộ chiến lược thay vì tranh cãi cực đoan.',
            turns: [
                {
                    partnerLine: 'Automated resume screening could cut our hiring cycle by 60%. Do you think we should roll it out company-wide next month?',
                    cuePoints: ['Công nhận lợi ích tốc độ nhưng cảnh báo rủi ro thiên kiến thuật toán (algorithmic bias)', 'Đề xuất kiểm định trước khi triển khai đại trà'],
                    minWords: 17,
                    targetKeywords: ['efficiency', 'bias', 'historical', 'audit', 'albeit', 'cautious'],
                    branches: [
                        { id: 'bias_focus', label: 'Cảnh báo thiên kiến dữ liệu cũ', matchAny: ['bias', 'discriminate', 'historical', 'fairness', 'blind'], partnerReply: 'Good catch—our past hiring records skew heavily toward certain universities.', followUpHint: 'Hội đồng đồng ý cần rà thiên kiến dữ liệu lịch sử.' },
                        { id: 'legal_focus', label: 'Nhấn mạnh rủi ro pháp lý & minh bạch', matchAny: ['legal', 'regulation', 'compliance', 'explain', 'liability'], partnerReply: 'Regulatory compliance in automated hiring is tightening fast this year.', followUpHint: 'Pháp chế quan tâm nghĩa vụ giải trình.' }
                    ],
                    defaultBranch: { partnerReply: 'Speed alone cannot justify blind automation. What guardrail would you put first?', followUpHint: 'Chuyển sang hỏi rào chắn kiểm soát.' },
                    sampleReply: 'While a 60% speedup is compelling, rolling it out unverified risks amplifying historical bias in our past hires. We need an external fairness audit first.'
                },
                {
                    partnerLine: 'Suppose our vendor claims their black-box model is validated. Should we still require human review on rejections?',
                    cuePoints: ['Khẳng định cần Human-in-the-loop với quyết định loại hồ sơ', 'Chỉ dùng máy để xếp hạng gợi ý, không tự động từ chối'],
                    minWords: 17,
                    targetKeywords: ['human', 'oversight', 'black-box', 'accountability', 'reject', 'transparent'],
                    branches: [
                        { id: 'human_loop', label: 'Giữ con người quyết định cuối', matchAny: ['human', 'oversight', 'final', 'reject', 'decision'], partnerReply: 'Using the tool strictly for shortlisting—never automatic rejection—protects accountability.', followUpHint: 'Đồng thuận giữ quyền quyết định cho con người.' }
                    ],
                    defaultBranch: { partnerReply: 'Fair point: vendor claims do not shield us from accountability if candidates challenge rejections.', followUpHint: 'Chuyển sang chi phí triển khai.' },
                    sampleReply: 'Absolutely. Vendor validation never substitutes for internal accountability, so recruiters should use scores strictly as guidance rather than auto-rejecting applicants.'
                },
                {
                    partnerLine: 'Wouldn’t manual checks erase half of those projected time savings for recruiters?',
                    cuePoints: ['Phân biệt: máy gom nhóm + trích kỹ năng vẫn tiết kiệm 70% thời gian đọc lướt', 'Con người chỉ kiểm mẫu biên (borderline candidates)'],
                    minWords: 16,
                    targetKeywords: ['borderline', 'sampling', 'net', 'preserve', 'whereas', 'quality'],
                    branches: [
                        { id: 'tier_triage', label: 'Phân tầng: lọc nhanh + rà nhóm biên', matchAny: ['borderline', 'threshold', 'summarize', 'triage', 'sample'], partnerReply: 'Auditing borderline rejections specifically gives us speed where scores are clear and caution where they are not.', followUpHint: 'Giải pháp cân bằng tốc độ & công bằng.' }
                    ],
                    defaultBranch: { partnerReply: 'Smart distinction—targeted review costs far less than rebuilding trust after a bad PR incident.', followUpHint: 'Chuẩn bị chốt chính sách.' },
                    sampleReply: 'Not necessarily: automating formatting and skill extraction still preserves major gains, whereas targeted human review focuses specifically on borderline cases.'
                },
                {
                    partnerLine: 'What single condition would make you sign off on a 60-day shadow pilot next Monday?',
                    cuePoints: ['Chế độ chạy song song (shadow mode) + báo cáo so khớp quyết định của máy và người', 'Quyền dừng ngay lập tức nếu sai lệch vượt ngưỡng'],
                    minWords: 15,
                    targetKeywords: ['shadow', 'disparity', 'benchmark', 'halt', 'consent', 'criteria'],
                    branches: [
                        { id: 'shadow_gate', label: 'Chạy Shadow Mode + ngưỡng dừng', matchAny: ['shadow', 'parallel', 'disparity', 'stop', 'halt', 'threshold'], partnerReply: 'Shadow mode with a strict disparity ceiling is airtight. Let us put that in the charter!', followUpHint: 'Đề xuất được thông qua.' }
                    ],
                    defaultBranch: { partnerReply: 'Excellent condition—clear stop criteria keep everyone honest during the pilot.', followUpHint: 'Hoàn tất phiên phản biện.' },
                    sampleReply: 'Running the model in silent shadow mode alongside human reviewers, with an automatic halt trigger if demographic disparity exceeds three percent.'
                }
            ]
        },
        {
            id: 'sp_c1_8',
            level: 'C1',
            mode: 'roleplay',
            topic: 'Chuyển đổi xanh & ESG',
            title: 'Hội thoại 3 lượt: Thuyết phục nhà cung ứng giảm phát thải chuỗi cung ứng',
            partnerName: 'Manufacturing Supplier Director',
            prepSec: 15,
            speakSec: 20,
            ipaNotes: ['decarbonization /diːˌkɑːr.bə.naɪˈzeɪ.ʃən/', 'transition', 'incentive /ɪnˈsen.tɪv/'],
            tip: 'Cân bằng giữa áp lực chuẩn ESG châu Âu/Mỹ và lợi ích hợp đồng dài hạn để nhà cung ứng không thấy mình bị ép một chiều.',
            turns: [
                {
                    partnerLine: 'Your new Scope 3 emissions mandate asks us to switch to clean energy by 2028. Small factories like ours cannot afford those capital costs alone.',
                    cuePoints: ['Đồng cảm chi phí đầu tư ban đầu', 'Nhấn mạnh hợp đồng bao tiêu dài hạn (multi-year commitment) nếu đạt lộ trình'],
                    minWords: 17,
                    targetKeywords: ['transition', 'afford', 'multi-year', 'co-invest', 'competitiveness', 'gradual'],
                    branches: [
                        { id: 'co_finance', label: 'Đề xuất đồng tài trợ / hợp đồng dài hạn', matchAny: ['contract', 'multi-year', 'finance', 'loan', 'commit', 'guarantee'], partnerReply: 'Long-term volume guarantees change the math—our bank will actually lend against a five-year order.', followUpHint: 'Nhà cung ứng thấy điểm sáng tài chính.' }
                    ],
                    defaultBranch: { partnerReply: 'We share the sustainability goal, provided there is a practical bridge for upfront machinery costs.', followUpHint: 'Bàn về mốc thời gian và hỗ trợ kỹ thuật.' },
                    sampleReply: 'We recognize the upfront capital burden, which is why we pair strict milestones with five-year purchase commitments so your lenders see stable cash flow.'
                },
                {
                    partnerLine: 'Even with bank financing, reporting monthly carbon telemetry requires technical specialists we currently lack.',
                    cuePoints: ['Cung cấp bộ công cụ đo chuẩn hóa miễn phí & tập huấn kỹ sư', 'Cho phép báo cáo theo quý trong năm đầu chuyển tiếp'],
                    minWords: 16,
                    targetKeywords: ['template', 'training', 'quarterly', 'audit', 'support', 'streamline'],
                    branches: [
                        { id: 'tech_support', label: 'Hỗ trợ kỹ thuật & báo cáo theo quý', matchAny: ['quarterly', 'training', 'template', 'engineer', 'software'], partnerReply: 'Starting quarterly using your shared template removes a huge administrative headache for our plant team.', followUpHint: 'Tháo gỡ rào cản kỹ thuật.' }
                    ],
                    defaultBranch: { partnerReply: 'Standardized reporting tools and quarterly intervals make this far more realistic on our end.', followUpHint: 'Chốt cam kết hành động.' },
                    sampleReply: 'We can supply our standardized reporting software at zero cost, run onsite training, and accept quarterly submissions throughout the transition year.'
                },
                {
                    partnerLine: 'Fair deal. If we cut energy waste by 20% in year one, what concrete commercial advantage do we earn?',
                    cuePoints: ['Ưu tiên phân bổ đơn hàng (preferred supplier status)', 'Giảm bớt thanh tra trùng lặp khi đạt chứng nhận chuẩn'],
                    minWords: 15,
                    targetKeywords: ['preferred', 'volume', 'margin', 'priority', 'partnership', 'reward'],
                    branches: [
                        { id: 'preferred_tier', label: 'Cấp hạng nhà cung cấp ưu tiên', matchAny: ['preferred', 'priority', 'bonus', 'volume', 'share'], partnerReply: 'Preferred tier status with priority volume makes clean investment pay for itself. Let us sign the addendum!', followUpHint: 'Ký kết lộ trình ESG song phương.' }
                    ],
                    defaultBranch: { partnerReply: 'That gives our board a strong commercial reason to prioritize energy upgrades right away.', followUpHint: 'Hoàn tất đàm phán ESG.' },
                    sampleReply: 'Hitting that 20% mark moves you into our preferred supplier tier with priority order allocation and fewer redundant annual inspections.'
                }
            ]
        },
        {
            id: 'sp_c2_7',
            level: 'C2',
            mode: 'roleplay',
            topic: 'Điều trần chính sách công',
            title: 'Hội thoại 4 lượt: Điều trần trước ủy ban về thuế carbon biên giới & người thu nhập thấp',
            partnerName: 'Policy Committee Chair (Chủ tọa ủy ban)',
            prepSec: 15,
            speakSec: 20,
            ipaNotes: ['regressive /rɪˈɡres.ɪv/', 'rebate /ˈriː.beɪt/', 'distributional'],
            tip: 'Dùng cấu trúc nhượng bộ tinh tế (“Notwithstanding legitimate concerns about…”) và trình bày cơ chế hoàn trả doanh thu rõ nét.',
            turns: [
                {
                    partnerLine: 'Critics argue your proposed carbon pricing bill is inherently regressive, disproportionately squeezing rural commuters and low-income households. How do you defend it?',
                    cuePoints: ['Thừa nhận tác động lũy thoái (regressive incidence) nếu chỉ đánh thuế suông', 'Đề xuất cơ chế hoàn thuế đồng đều (carbon dividend / rebate)'],
                    minWords: 20,
                    targetKeywords: ['regressive', 'dividend', 'rebate', 'redistribute', 'albeit', 'vulnerable'],
                    branches: [
                        { id: 'dividend', label: 'Đề xuất hoàn cổ tức carbon trực tiếp', matchAny: ['dividend', 'rebate', 'cash', 'redistribute', 'voucher'], partnerReply: 'Returning revenue via flat household rebates shifts the distributional math sharply—how quickly do checks arrive?', followUpHint: 'Chủ tọa chất vấn độ trễ hành chính khi hoàn tiền.' }
                    ],
                    defaultBranch: { partnerReply: 'Without binding redistribution rules, future budgets could divert those funds elsewhere.', followUpHint: 'Chất vấn cơ chế bảo vệ ngân sách.' },
                    sampleReply: 'Left uncompensated, a carbon levy is indeed regressive; however, pairing it with quarterly household dividends leaves the bottom two income quintiles net positive.'
                },
                {
                    partnerLine: 'Quarterly checks still lag behind weekly fuel bills! How do rural drivers survive the cash-flow gap before rebates land?',
                    cuePoints: ['Cấp tín dụng ứng trước trước ngày áp giá (pre-bates)', 'Miễn/giảm phụ thu trong giai đoạn đầu chuyển đổi giao thông công cộng'],
                    minWords: 18,
                    targetKeywords: ['pre-bate', 'liquidity', 'rural', 'advance', 'bridge', 'disproportionate'],
                    branches: [
                        { id: 'prebate', label: 'Ứng trước hoàn trả (Pre-bate) trước kỳ thu', matchAny: ['advance', 'before', 'upfront', 'pre-bate', 'first'], partnerReply: 'Issuing an advance credit before price adjustments take effect directly answers the liquidity bottleneck.', followUpHint: 'Thuyết phục được bài toán dòng tiền.' }
                    ],
                    defaultBranch: { partnerReply: 'Bridging immediate fuel costs is essential if the policy is to retain public legitimacy.', followUpHint: 'Chuyển sang rủi ro cạnh tranh công nghiệp.' },
                    sampleReply: 'By issuing the initial rebate two weeks in advance of the tariff start date, households receive liquidity upfront rather than financing the transition out of pocket.'
                },
                {
                    partnerLine: 'Turning to industry: won’t domestic steel and cement makers simply relocate plants to jurisdictions with zero carbon rules?',
                    cuePoints: ['Nêu cơ chế điều chỉnh biên giới (carbon border adjustment)', 'Ngăn “rò rỉ phát thải” (carbon leakage) bằng phí nhập khẩu tương ứng'],
                    minWords: 18,
                    targetKeywords: ['leakage', 'border', 'adjustment', 'parity', 'domestic', 'tariff'],
                    branches: [
                        { id: 'cbam', label: 'Áp cơ chế điều chỉnh biên giới', matchAny: ['border', 'leakage', 'import', 'parity', 'offshore'], partnerReply: 'Equalizing carbon costs at the border neutralizes the incentive to offshore heavy emissions.', followUpHint: 'Khép lại câu hỏi rò rỉ phát thải.' }
                    ],
                    defaultBranch: { partnerReply: 'Border parity keeps domestic producers competitive while preserving climate integrity.', followUpHint: 'Chuyển sang câu hỏi chốt phiên điều trần.' },
                    sampleReply: 'A companion border carbon adjustment taxes imported steel on embedded emissions, establishing competitive parity and preventing industrial carbon leakage offshore.'
                },
                {
                    partnerLine: 'In one closing sentence for the committee record: what metric proves this policy succeeded five years from now?',
                    cuePoints: ['Kép: tốc độ giảm phát thải thực + thu nhập khả dụng nhóm thu nhập thấp không giảm'],
                    minWords: 16,
                    targetKeywords: ['decouple', 'disposable', 'trajectory', 'verify', 'simultaneously', 'equity'],
                    branches: [
                        { id: 'dual_metric', label: 'Chỉ số kép giảm thải & công bằng', matchAny: ['income', 'emission', 'both', 'simultaneously', 'poverty', 'equity'], partnerReply: 'Dual accountability on emissions and household equity sets an exemplary standard. Thank you for your testimony.', followUpHint: 'Phiên điều trần thành công xuất sắc.' }
                    ],
                    defaultBranch: { partnerReply: 'Thank you for a rigorous, empirically grounded defense of the bill.', followUpHint: 'Hoàn tất phiên điều trần.' },
                    sampleReply: 'We succeed only when verified emissions follow a steep downward trajectory while median and lower-income households simultaneously retain higher real disposable income.'
                }
            ]
        },
        {
            id: 'sp_c2_8',
            level: 'C2',
            mode: 'roleplay',
            topic: 'Thương thảo pháp lý & IP',
            title: 'Hội thoại 3 lượt: Thương thảo điều khoản sở hữu trí tuệ trong hợp đồng cấp phép',
            partnerName: 'Opposing General Counsel (Luật sư đối tác)',
            prepSec: 15,
            speakSec: 20,
            ipaNotes: ['indemnification /ɪnˌdem.nɪ.fɪˈkeɪ.ʃən/', 'derivative', 'background IP'],
            tip: 'Tách bạch rành mạch Background IP (nền tảng sẵn có) và Foreground IP (phát sinh chung), giữ lập trường bình tĩnh, chuẩn xác thuật ngữ.',
            turns: [
                {
                    partnerLine: 'Our draft stipulates that any algorithm improvements generated during this joint project vest exclusively with us. Is that acceptable?',
                    cuePoints: ['Từ chối chuyển nhượng toàn bộ và tách Background IP với Foreground IP', 'Đề xuất quyền cấp phép chéo (cross-license) thay vì độc quyền'],
                    minWords: 20,
                    targetKeywords: ['background', 'foreground', 'severable', 'cross-license', 'overreach', 'proportionate'],
                    branches: [
                        { id: 'split_ip', label: 'Tách Background / Foreground IP', matchAny: ['background', 'foreground', 'joint', 'cross', 'share'], partnerReply: 'Carving out pre-existing background IP makes sense, though we still need commercial exclusivity in banking.', followUpHint: 'Đối tác thu hẹp yêu cầu sang độc quyền theo ngành hẹp.' }
                    ],
                    defaultBranch: { partnerReply: 'Unconditional transfer is rarely realistic; let us discuss field-of-use boundaries instead.', followUpHint: 'Chuyển sang đàm phán phạm vi lĩnh vực & trách nhiệm pháp lý.' },
                    sampleReply: 'Unconditional assignment overreaches here. Each party must retain its pre-existing background IP, while joint foreground improvements can operate under a scoped cross-license.'
                },
                {
                    partnerLine: 'Suppose we grant you non-exclusive reuse outside financial services, but demand uncapped indemnification against third-party patent claims.',
                    cuePoints: ['Chấp nhận giới hạn lĩnh vực sử dụng (field-of-use)', 'Bác bỏ bồi thường không giới hạn (uncapped liability) và đề xuất mức trần hợp đồng'],
                    minWords: 19,
                    targetKeywords: ['uncapped', 'cap', 'liability', 'indemnification', 'negligence', 'proportionate'],
                    branches: [
                        { id: 'liability_cap', label: 'Áp trần trách nhiệm bồi thường', matchAny: ['cap', 'limit', 'ceiling', 'multiplier', 'fees', 'insurable'], partnerReply: 'A liability ceiling set at twice the annual license fees is workable if gross negligence remains uncapped.', followUpHint: 'Thống nhất được nguyên tắc trần trách nhiệm.' }
                    ],
                    defaultBranch: { partnerReply: 'No commercial counsel signs blank checks easily—propose a balanced cap structure.', followUpHint: 'Chốt điều khoản hợp đồng.' },
                    sampleReply: 'Field-of-use exclusivity in banking is fair, yet uncapped indemnification is uninsurable; we can offer a ceiling capped at two times annual fees.'
                },
                {
                    partnerLine: 'Two-times fees plus carve-outs for willful misconduct works. How should we govern dispute resolution before litigation?',
                    cuePoints: ['Yêu cầu hòa giải điều hành (executive escalation) trong 15–30 ngày rồi mới trọng tài', 'Giữ bảo mật thương mại'],
                    minWords: 16,
                    targetKeywords: ['escalation', 'arbitration', 'mediation', 'confidential', 'remedy', 'amicable'],
                    branches: [
                        { id: 'adr_step', label: 'Leo thang nội bộ rồi trọng tài', matchAny: ['arbitration', 'mediation', 'escalate', 'executive', 'confidential'], partnerReply: 'Mandatory executive mediation followed by confidential arbitration saves both sides courtroom leakage. Agreed!', followUpHint: 'Chốt toàn bộ khung pháp lý.' }
                    ],
                    defaultBranch: { partnerReply: 'Agreed—let our teams circulate clean redlines for signature tomorrow.', followUpHint: 'Hoàn tất thương thảo hợp đồng.' },
                    sampleReply: 'Let us mandate a thirty-day executive escalation and confidential mediation window prior to binding arbitration so proprietary trade secrets never enter public court filings.'
                }
            ]
        },
        {
            id: 'sp_a1_9', level: 'A1', mode: 'impromptu',
            topic: 'Phản xạ: Kể về bữa ăn yêu thích buổi tối',
            title: 'Nói 25 giây kể món ăn quen thuộc và người nấu cùng bạn',
            prepSec: 10, speakSec: 25, minWords: 24,
            situation: 'Bạn bè hỏi tối nay bạn thường ăn gì ở nhà cùng gia đình.',
            cuePoints: ['Nói món ăn chính (rice, soup, vegetables)', 'Nói thời gian ăn tối và cảm giác vui'],
            targetKeywords: ['dinner', 'family', 'rice', 'soup', 'home', 'happy'],
            ipaNotes: ['dinner /ˈdɪn.ər/', 'vegetables /ˈvedʒ.tə.bəlz/'],
            tip: 'Dùng câu ngắn Hiện tại đơn, phát âm rõ âm cuối /s/ trong “vegetables”.',
            sample: 'At seven o’clock every evening, I have a warm dinner at home with my family. My mother usually cooks steamed rice, hot vegetable soup, and fried fish. We talk happily about our day together.'
        },
        {
            id: 'sp_a1_10', level: 'A1', mode: 'impromptu',
            topic: 'Phản xạ: Giới thiệu góc học tập nhỏ của bạn',
            title: 'Nói 25 giây mô tả bàn học, đèn bàn và giờ học buổi tối',
            prepSec: 10, speakSec: 25, minWords: 24,
            situation: 'Bạn chia sẻ về góc bàn học giúp bạn tập trung tại phòng.',
            cuePoints: ['Mô tả 2 món đồ trên bàn', 'Nói khung giờ bạn ngồi học'],
            targetKeywords: ['desk', 'lamp', 'notebook', 'study', 'quiet', 'evening'],
            ipaNotes: ['quiet /ˈkwaɪ.ət/', 'notebook /ˈnəʊt.bʊk/'],
            tip: 'Nhấn nhẹ vào tính từ “quiet” và nối tự nhiên “on my desk”.',
            sample: 'My study desk stands near the window in a quiet corner of my room. On the desk, I keep a small lamp, a blue notebook, and my laptop. Every evening after eight, I study English there for thirty minutes.'
        },
        {
            id: 'sp_a2_9', level: 'A2', mode: 'impromptu',
            topic: 'Phản xạ: Đề xuất một bộ phim hoặc kênh nghe hay cuối tuần',
            title: 'Nói 30 giây gợi ý cho bạn một hoạt động thư giãn cuối tuần',
            prepSec: 12, speakSec: 30, minWords: 34,
            situation: 'Đồng nghiệp hỏi gợi ý hoạt động nhẹ nhàng để xả stress vào sáng Chủ nhật.',
            cuePoints: ['Gợi ý đi đạp xe công viên hoặc xem phim tài liệu nhẹ', 'Nêu lý do tốt cho tinh thần'],
            targetKeywords: ['weekend', 'relax', 'morning', 'bicycle', 'park', 'coffee', 'fresh'],
            ipaNotes: ['bicycle /ˈbaɪ.sɪ.kəl/', 'recommend /ˌrek.əˈmend/'],
            tip: 'Lên giọng nhẹ khi dùng cấu trúc gợi ý “Why don’t you try...”.',
            sample: 'If you want a calm Sunday morning, why don’t you ride a bicycle around the river park before nine? The fresh air helps you relax after a busy week at the office. Afterward, you can stop at a small cafe nearby for breakfast and read a short book.'
        },
        {
            id: 'sp_a2_10', level: 'A2', mode: 'impromptu',
            topic: 'Phản xạ: Báo ngắn lý do đến muộn 15 phút vì kẹt xe',
            title: 'Nói 30 giây gọi điện xin lỗi và báo giờ có mặt chính xác',
            prepSec: 12, speakSec: 30, minWords: 34,
            situation: 'Đường phố ngập nhẹ sau cơn mưa lớn nên bạn sẽ tới muộn buổi hẹn.',
            cuePoints: ['Xin lỗi lịch sự và nêu nguyên nhân thời tiết', 'Cam kết giờ có mặt và nhờ bắt đầu trước phần mở đầu'],
            targetKeywords: ['sorry', 'traffic', 'rain', 'delay', 'fifteen', 'arrive', 'please'],
            ipaNotes: ['apologize /əˈpɒl.ə.dʒaɪz/', 'arrive /əˈraɪv/'],
            tip: 'Giữ tông chân thành, nhấn rõ con số “fifteen minutes”.',
            sample: 'Hello Lan, I am really sorry for calling at short notice. Heavy rain slowed down traffic on the main bridge, so my bus is running fifteen minutes late. Please go ahead and order drinks first; I will definitely arrive by nine fifteen.'
        },
        {
            id: 'sp_b1_9', level: 'B1', mode: 'impromptu',
            topic: 'Phản xạ: So sánh học nhóm trực tiếp và tự học ở nhà',
            title: 'Nói 40 giây nêu 1 ưu điểm của tự học và 1 điểm mạnh của học nhóm',
            prepSec: 15, speakSec: 40, minWords: 48,
            situation: 'Một bạn cùng lớp phân vân nên tự ôn ở nhà hay ra thư viện ôn nhóm.',
            cuePoints: ['Tự học giúp kiểm soát tốc độ và sự yên tĩnh', 'Học nhóm giúp giải đáp lỗ hổng nhanh'],
            targetKeywords: ['quiet', 'pace', 'whereas', 'group', 'explain', 'therefore', 'balanced'],
            ipaNotes: ['whereas /weərˈæz/', 'effective /ɪˈfek.tɪv/'],
            tip: 'Ngắt nhịp rõ ở “Whereas” và “Therefore” để bài nói có khung đối chiếu mượt.',
            sample: 'Studying alone at home lets you control your own pace in complete quiet, which helps when memorizing grammar notes. Whereas solo review builds deep concentration, a small two-hour library group lets friends explain tricky questions immediately. Therefore, combining solo practice on weekdays with weekend group checks creates the most balanced routine.'
        },
        {
            id: 'sp_b1_10', level: 'B1', mode: 'impromptu',
            topic: 'Phản xạ: Thuyết phục giảm đồ nhựa dùng một lần tại văn phòng',
            title: 'Nói 40 giây đề xuất dùng bình cá nhân và ly sứ ở khu pantry',
            prepSec: 15, speakSec: 40, minWords: 48,
            situation: 'Mỗi ngày đội của bạn thải hàng chục ly nhựa cà phê ra sọt rác chung.',
            cuePoints: ['Nêu thực trạng lãng phí mỗi tuần', 'Đề xuất mua bình cá nhân hoặc đặt ly sứ tại quầy nước'],
            targetKeywords: ['plastic', 'waste', 'reusable', 'however', 'budget', 'environment', 'simple'],
            ipaNotes: ['reusable /ˌriːˈjuː.zə.bəl/', 'environment /ɪnˈvaɪ.rən.mənt/'],
            tip: 'Tránh nuốt âm /t/ cuối trong “waste” và trọng âm “en-VI-ron-ment”.',
            sample: 'Every week our team throws away nearly a hundred single-use plastic coffee cups in the pantry bin. Asking everyone to wash cups at home might feel inconvenient; however, keeping twenty clean ceramic mugs beside the water cooler solves the issue simply. It lowers office plastic waste right away and even saves supplies budget each quarter.'
        },
        {
            id: 'sp_b2_9', level: 'B2', mode: 'impromptu',
            topic: 'Phản xạ: Phân tích tác động của thông báo liên tục lên năng suất',
            title: 'Nói 45 giây giải thích cơ chế "attention residue" và đề xuất khung giờ check chat',
            prepSec: 15, speakSec: 45, minWords: 60,
            situation: 'Nhóm dự án luôn bật pop-up chat cả ngày dẫn đến hay sót lỗi số liệu báo cáo.',
            cuePoints: ['Chỉ ra chi phí chuyển đổi sự chú ý (context switching)', 'Đề xuất 2 khung giờ yên tĩnh buổi sáng không notification'],
            targetKeywords: ['interruption', 'residue', 'focus', 'consequently', 'batch', 'productivity', 'deep'],
            ipaNotes: ['interruption /ˌɪn.təˈrʌp.ʃən/', 'residue /ˈrez.ɪ.djuː/'],
            tip: 'Nhấn mạnh cặp “attention REsidue” và dừng 0.3s trước “Consequently”.',
            sample: 'Constant chat pop-ups feel productive on the surface, yet each glance leaves attention residue that fragments complex spreadsheet checks for twenty minutes afterward. When writers switch tasks repeatedly, error rates climb sharply even during normal hours. Consequently, we should batch non-urgent messages twice a day and protect a quiet ninety-minute morning block for uninterrupted deep work.'
        },
        {
            id: 'sp_b2_10', level: 'B2', mode: 'impromptu',
            topic: 'Phản xạ: Đề xuất chuẩn hóa tài liệu bàn giao trước khi nhân sự nghỉ phép',
            title: 'Nói 45 giây nêu quy trình checklist 5 phút để không đứt gãy tiến độ',
            prepSec: 15, speakSec: 45, minWords: 60,
            situation: 'Tuần trước có người nghỉ phép đột xuất nhưng không ai nắm mật khẩu và hạn chót hồ sơ.',
            cuePoints: ['Hậu quả khi thông tin chỉ nằm trong hộp thư cá nhân', 'Đề xuất bảng bàn giao ngắn gọn gồm đầu mối, link file và hạn chót'],
            targetKeywords: ['handover', 'checklist', 'visibility', 'whereas', 'therefore', 'prevent', 'continuity'],
            ipaNotes: ['continuity /ˌkɒn.tɪˈnjuː.ə.ti/', 'visibility /ˌvɪz.əˈbɪl.ə.ti/'],
            tip: 'Phát âm rõ 5 âm tiết “con-ti-NU-i-ty” để giữ độ chắc chuyên nghiệp B2.',
            sample: 'Last week showed how fragile project timelines become when critical client statuses sit inside a single employee’s private inbox. Writing twenty-page manuals takes too long; whereas a five-minute shared handover checklist listing active links, deadlines, and backup contacts gives the whole desk instant visibility. Therefore, making that checklist mandatory before annual leave prevents avoidable delays.'
        },
        {
            id: 'sp_c1_9', level: 'C1', mode: 'impromptu',
            topic: 'Phản biện C1: Đánh đổi giữa tốc độ mở rộng và chất lượng kiểm thử sản phẩm',
            title: 'Nói 55 giây lý giải vì sao "nợ kỹ thuật" chậm hiển thị trên báo cáo ngắn hạn',
            prepSec: 20, speakSec: 55, minWords: 75,
            situation: 'Ban sản phẩm muốn bỏ qua vòng kiểm thử hồi quy (regression check) để kịp ra mắt tuần này.',
            cuePoints: ['Thừa nhận áp lực thị trường trước mắt', 'Phân tích chi phí lãi kép của lỗi tiềm ẩn lên đội hỗ trợ khách hàng', 'Đề xuất phạm vi cắt giảm tính năng thay vì cắt giảm kiểm thử'],
            targetKeywords: ['expediency', 'regression', 'compounding', 'albeit', 'conversely', 'integrity', 'scope'],
            ipaNotes: ['expediency /ɪkˈspiː.di.ən.si/', 'integrity /ɪnˈteɡ.rə.ti/'],
            tip: 'Dùng ngữ điệu trầm ổn ở phần nhượng bộ “Albeit tempting...” rồi nhấn rõ vào giải pháp cắt scope.',
            sample: 'Skipping our final regression check feels tempting when competitors are preparing launch announcements this Friday. Albeit attractive on this week’s milestone chart, releasing untested edge cases exports hidden technical debt directly onto customer support teams, eroding brand integrity silently over months. Conversely, trimming one secondary feature from the release scope preserves launch timing while safeguarding core reliability.'
        },
        {
            id: 'sp_c1_10', level: 'C1', mode: 'impromptu',
            topic: 'Phản biện C1: Minh bạch thuật toán đề xuất & thiên kiến xác nhận',
            title: 'Nói 55 giây phân tích nguy cơ buồng vang thông tin (echo chamber) trong học tập',
            prepSec: 20, speakSec: 55, minWords: 75,
            situation: 'Trong hội thảo công nghệ giáo dục, bạn bàn về việc thuật toán chỉ gợi ý bài dễ đúng sở thích người học.',
            cuePoints: ['Chỉ ra thuật toán tối ưu thời gian ở lại màn hình thay vì sự tiến bộ thật', 'Nhấn tầm quan trọng của bài tập thử thách có kiểm soát', 'Kết luận về thiết kế cân bằng'],
            targetKeywords: ['engagement', 'challenge', 'algorithmic', 'whereas', 'nonetheless', 'stagnation', 'calibrated'],
            ipaNotes: ['algorithmic /ˌæl.ɡəˈrɪð.mɪk/', 'stagnation /stæɡˈneɪ.ʃən/'],
            tip: 'Tách rõ trọng âm đối lập “comfortable engagement” vs “genuine progression”.',
            sample: 'Recommendation feeds excel at maximizing comfortable screen engagement by serving learners familiar exercises they already answer effortlessly. Whereas high completion streaks feel gratifying in the short term, insulating users from calibrated difficulty breeds quiet skill stagnation. Nonetheless, platforms need not discourage beginners; pairing gentle confidence builders with deliberate edge-case drills ensures steady cognitive progression rather than passive scrolling.'
        },
        {
            id: 'sp_c2_9', level: 'C2', mode: 'impromptu',
            topic: 'Diễn ngôn C2: Chủ nghĩa hoàn hảo ngụy trang thành sự cẩn trọng chuyên môn',
            title: 'Nói 60 giây phân biệt "rigor thực chất" và "chần chừ cầu toàn"',
            prepSec: 20, speakSec: 60, minWords: 85,
            situation: 'Tại buổi mentoring lãnh đạo trẻ, bạn bình luận về hiện tượng trì hoãn công bố dự án vì chỉnh tiểu tiết vô tận.',
            cuePoints: ['Chỉ ra ranh giới tinh tế giữa chuẩn xác học thuật và nỗi sợ bị phê bình', 'Phân tích chi phí cơ hội của phản hồi muộn', 'Chốt nguyên tắc kiểm định theo tác động thực tế'],
            targetKeywords: ['rigor', 'procrastination', 'paradoxically', 'albeit', 'margin', 'critique', 'proportionate'],
            ipaNotes: ['paradoxically /ˌpær.əˈdɒk.sɪ.kəl.i/', 'proportionate /prəˈpɔːr.ʃən.ət/'],
            tip: 'Kiểm soát nhịp thở ở câu dài; dừng 0.4s sau “Paradoxically,” để làm nổi bật luận điểm C2.',
            sample: 'Seasoned analysts frequently mask defensive procrastination behind the respectable vocabulary of perfectionist rigor, refining peripheral formatting long after substantive premises have stabilized. Paradoxically, withholding workable drafts out of fear of peer critique deprives projects of real-world empirical feedback when course corrections remain inexpensive. Albeit indispensable on safety thresholds, scrutiny must stay proportionate to decision reversibility rather than serving as armor against vulnerability.'
        },
        {
            id: 'sp_c2_10', level: 'C2', mode: 'impromptu',
            topic: 'Diễn ngôn C2: Ngôn ngữ trung lập và tính minh bạch trong báo cáo công',
            title: 'Nói 60 giây phê bình lối viết bị động né tránh trách nhiệm ("Mistakes were made")',
            prepSec: 20, speakSec: 60, minWords: 85,
            situation: 'Bạn góp ý cho bản dự thảo thông cáo sự cố của một cơ quan công quyền.',
            cuePoints: ['Phân tích chức năng ẩn chủ thể của câu bị động vô nhân xưng', 'Hậu quả lên niềm tin của công chúng', 'Đề xuất cấu trúc chủ động gắn với phương án khắc phục cụ thể'],
            targetKeywords: ['agency', 'passive', 'evasion', 'credibility', 'conversely', 'candor', 'accountability'],
            ipaNotes: ['evasion /ɪˈveɪ.ʒən/', 'accountability /əˌkaʊn.təˈbɪl.ə.ti/'],
            tip: 'Nhấn dứt khoát cặp đối lập “grammatical Evasion” và “explicit ACcountability”.',
            sample: 'Public incident memos routinely hide behind agentless passive phrasing—declaring simply that files were misrouted—as though technical glitches materialized without human configuration choices. Far from soothing readers, such grammatical evasion signals institutional reluctance to diagnose root causes honestly. Conversely, naming exact procedural oversights in crisp active prose demonstrates credible candor, reassures stakeholders, and anchors concrete accountability for subsequent safeguards.'
        }
    ];

    const TOEIC_WRITING_PROMPTS = [
        {
            id: 'toeic_wr_1', level: 'TOEIC', category: 'Q1–5 · Miêu tả ảnh (1 câu)',
            title: 'Picture Sentence #1: Nhân viên kiểm tra kho hàng (tablet / shelf)',
            image: 'assets/listening/part1/ocean/warehouse.jpg',
            requiredWords: ['tablet', 'shelf'],
            instruction: 'Viết 1–2 câu hoàn chỉnh miêu tả cảnh trong ảnh (kỹ thuật viên kiểm tra kệ hàng), bắt buộc dùng cả 2 từ khóa: tablet và shelf.',
            minWords: 12, targetMaxWords: 45, timeMinutes: 8,
            keywords: ['tablet', 'shelf', 'checking', 'warehouse', 'inventory', 'standing'],
            sample: 'A warehouse technician is standing beside a tall metal shelf and checking inventory records on a digital tablet.'
        },
        {
            id: 'toeic_wr_2', level: 'TOEIC', category: 'Q1–5 · Miêu tả ảnh (1 câu)',
            title: 'Picture Sentence #2: Họp nhóm văn phòng (laptop / present)',
            image: 'assets/listening/part1/ocean/meeting-ai-v2.jpg',
            requiredWords: ['laptop', 'present'],
            instruction: 'Viết 1–2 câu chuẩn ngữ pháp miêu tả bức ảnh phòng họp (người quản lý trình bày trên laptop cho đồng nghiệp), bắt buộc dùng cả 2 từ: laptop và present.',
            minWords: 12, targetMaxWords: 45, timeMinutes: 8,
            keywords: ['laptop', 'present', 'meeting', 'table', 'colleagues', 'report'],
            sample: 'During the morning briefing, the project manager uses a laptop to present quarterly sales figures while colleagues take notes around the table.'
        },
        {
            id: 'toeic_wr_7', level: 'TOEIC', category: 'Q1–5 · Miêu tả ảnh (1 câu)',
            title: 'Picture Sentence #3: Sảnh sân bay (luggage / terminal)',
            image: 'assets/listening/part1/ocean/airport.jpg',
            requiredWords: ['luggage', 'terminal'],
            instruction: 'Viết 1–2 câu miêu tả hành khách và khu vực làm thủ tục sân bay, bắt buộc dùng đúng cả 2 từ: luggage và terminal.',
            minWords: 12, targetMaxWords: 45, timeMinutes: 8,
            keywords: ['luggage', 'terminal', 'passengers', 'waiting', 'board', 'airport'],
            sample: 'Travelers carrying rolling luggage are walking through the modern airport terminal toward the departure gates.'
        },
        {
            id: 'toeic_wr_8', level: 'TOEIC', category: 'Q1–5 · Miêu tả ảnh (1 câu)',
            title: 'Picture Sentence #4: Công trường xây dựng (helmet / worker)',
            image: 'assets/listening/part1/ocean/construction.jpg',
            requiredWords: ['helmet', 'worker'],
            instruction: 'Viết 1–2 câu miêu tả công trường bảo hộ lao động, bắt buộc dùng cả 2 từ: helmet và worker.',
            minWords: 12, targetMaxWords: 45, timeMinutes: 8,
            keywords: ['helmet', 'worker', 'safety', 'building', 'vest', 'site'],
            sample: 'Each construction worker wears a hard safety helmet while inspecting steel beams across the active building site.'
        },
        {
            id: 'toeic_wr_9', level: 'TOEIC', category: 'Q1–5 · Miêu tả ảnh (1 câu)',
            title: 'Picture Sentence #5: Giao nhận hàng hóa (package / courier)',
            image: 'assets/listening/part1/ocean/delivery.jpg',
            requiredWords: ['package', 'courier'],
            instruction: 'Viết 1–2 câu miêu tả hoạt động giao nhận hàng thương mại, bắt buộc dùng cả 2 từ: package và courier.',
            minWords: 12, targetMaxWords: 45, timeMinutes: 8,
            keywords: ['package', 'courier', 'delivering', 'box', 'signature', 'van'],
            sample: 'A uniformed courier is holding a sealed brown package near the entrance before collecting the customer’s signature.'
        },
        {
            id: 'toeic_wr_10', level: 'TOEIC', category: 'Q1–5 · Miêu tả ảnh (1 câu)',
            title: 'Picture Sentence #6: Máy in văn phòng (printer / paper)',
            image: 'assets/listening/part1/ocean/printer-ai-v2.jpg',
            requiredWords: ['printer', 'paper'],
            instruction: 'Viết 1–2 câu miêu tả nhân viên xử lý máy in văn phòng, bắt buộc dùng cả 2 từ: printer và paper.',
            minWords: 12, targetMaxWords: 45, timeMinutes: 8,
            keywords: ['printer', 'paper', 'tray', 'documents', 'office', 'loading'],
            sample: 'An administrative assistant opens the bottom tray of the office printer to load fresh sheets of paper.'
        },
        {
            id: 'toeic_wr_3', level: 'TOEIC', category: 'Q6–7 · Phản hồi Email (10 phút)',
            title: 'Email Reply #1: Xác nhận dời lịch giao thiết bị cho khách hàng',
            instruction: 'Khách hàng gửi email báo kho của họ đang sửa nên chưa nhận kịp lô máy in vào thứ Hai. Hãy viết email hồi đáp (70–130 từ) xác nhận đổi sang thứ Tư, cung cấp số tham chiếu giao vận và hỏi người phụ trách ký nhận.',
            minWords: 60, targetMaxWords: 150, timeMinutes: 10,
            keywords: ['delivery', 'wednesday', 'schedule', 'confirm', 'equipment', 'contact', 'however', 'please'],
            sample: 'Dear Ms. Bennett, Thank you for letting us know about your warehouse maintenance. We are pleased to confirm that your printer shipment has been rescheduled for Wednesday morning between nine and eleven o’clock under tracking reference TR-408. However, our courier requires an authorized signature upon arrival, so please share the phone number of your receiving supervisor by tomorrow afternoon. Please let me know if you need any further adjustments.'
        },
        {
            id: 'toeic_wr_4', level: 'TOEIC', category: 'Q6–7 · Phản hồi Email (10 phút)',
            title: 'Email Reply #2: Giải quyết khiếu nại hóa đơn đào tạo bị tính trùng',
            instruction: 'Đối tác báo hóa đơn tháng này tính phí hai lần cho cùng một khóa học an toàn. Hãy viết email xin lỗi chuyên nghiệp (70–140 từ), nêu nguyên nhân lỗi hệ thống, cam kết hoàn tiền trong 5 ngày làm việc và đính kèm biên nhận mới.',
            minWords: 60, targetMaxWords: 150, timeMinutes: 10,
            keywords: ['apologize', 'invoice', 'refund', 'duplicate', 'billing', 'attached', 'therefore', 'business'],
            sample: 'Dear Mr. Sato, Please accept our sincere apologies for the duplicate charge appearing on this month’s training invoice. After reviewing our billing logs, our finance team discovered that a system synchronization error processed your registration twice. Therefore, we have immediately issued a full refund of the extra fee, which will appear in your account within five business days. An updated receipt is attached for your records, and please contact us if any other questions arise.'
        },
        {
            id: 'toeic_wr_11', level: 'TOEIC', category: 'Q6–7 · Phản hồi Email (10 phút)',
            title: 'Email Reply #3: Mời ứng viên phỏng vấn & Đề xuất 2 khung giờ thay thế',
            instruction: 'Ứng viên báo kẹt lịch học vào sáng thứ Năm nên xin dời lịch phỏng vấn. Hãy viết email (70–140 từ) xác nhận linh hoạt, đưa ra 2 khung giờ thay thế vào thứ Sáu, nêu địa chỉ phòng họp tầng 4 và nhắc mang hồ sơ.',
            minWords: 60, targetMaxWords: 150, timeMinutes: 10,
            keywords: ['interview', 'friday', 'schedule', 'floor', 'confirm', 'bring', 'therefore', 'office'],
            sample: 'Dear Mr. Tran, Thank you for reaching out promptly regarding Thursday’s interview schedule. We would be glad to move your meeting to Friday morning at 9:30 AM or Friday afternoon at 2:00 PM in Conference Room 4B on the fourth floor. Please reply by tomorrow noon to confirm which slot works best, and remember to bring two printed copies of your resume.'
        },
        {
            id: 'toeic_wr_12', level: 'TOEIC', category: 'Q6–7 · Phản hồi Email (10 phút)',
            title: 'Email Reply #4: Phản hồi yêu cầu bảo hành màn hình văn phòng',
            instruction: 'Khách hàng phản ánh 3 màn hình mới mua có điểm chết. Hãy viết email (70–140 từ) đề nghị đổi mới miễn phí trong 48 giờ, hỏi số sê-ri sản phẩm và hướng dẫn đóng gói lại.',
            minWords: 60, targetMaxWords: 150, timeMinutes: 10,
            keywords: ['warranty', 'replace', 'monitors', 'serial', 'courier', 'free', 'please', 'hours'],
            sample: 'Dear Ms. Park, We apologize for the screen defects found on three newly delivered monitors. Under our standard business warranty, we will send replacement units at no extra cost within forty-eight hours. Please reply with the serial numbers listed on the back labels so our courier can arrange pickup of the defective displays.'
        },
        {
            id: 'toeic_wr_13', level: 'TOEIC', category: 'Q6–7 · Phản hồi Email (10 phút)',
            title: 'Email Reply #5: Đặt phòng hội nghị & Thực đơn tiệc trà công ty',
            instruction: 'Khách sạn gửi báo giá thuê hội trường cho 60 người. Hãy viết email (70–140 từ) hỏi rõ có miễn phí máy chiếu hay không, yêu cầu thêm lựa chọn đồ uống không đường và xin hạn chót đặt cọc.',
            minWords: 60, targetMaxWords: 150, timeMinutes: 10,
            keywords: ['conference', 'projector', 'menu', 'guests', 'deposit', 'confirm', 'however', 'budget'],
            sample: 'Dear Events Team, Thank you for sending the banquet quotation for our sixty-person summit next month. Before finalizing our booking, could you clarify whether the projector and sound system are included in the room rate? However, several guests prefer sugar-free beverages, so please suggest two lighter refreshment options along with your final deposit deadline.'
        },
        {
            id: 'toeic_wr_5', level: 'TOEIC', category: 'Q8 · Bài luận quan điểm (30 phút)',
            title: 'Opinion Essay #1: Làm việc kết hợp (Hybrid Work) có tăng hiệu suất doanh nghiệp?',
            instruction: 'Viết bài luận tối thiểu 200 từ bày tỏ quan điểm đồng ý hay không đồng ý về việc cho phép nhân viên làm việc từ xa 2 ngày/tuần, kèm luận điểm rõ ràng, ví dụ công sở thực tế và từ nối học thuật.',
            minWords: 200, targetMaxWords: 340, timeMinutes: 30,
            keywords: ['remote', 'productivity', 'employees', 'collaboration', 'however', 'therefore', 'communication', 'balance'],
            sample: 'Flexible hybrid work arrangements that combine three days in the office with two remote days have transformed modern workplaces. In my view, this balanced schedule significantly improves both employee productivity and staff retention when teams set clear communication rules.\n\nFirst, working from home eliminates tiring daily commutes and quiet interruptions. Employees can dedicate uninterrupted morning blocks to deep analytical tasks such as financial auditing, software coding, or drafting client proposals. Consequently, firms often observe faster turnaround times and fewer burnout resignations.\n\nHowever, full remote schedules can weaken spontaneous teamwork and mentoring for junior staff. Therefore, designating three shared office days preserves face-to-face collaboration, project brainstorming, and cross-department trust. When managers pair measurable weekly deliverables with core video check-ins, hybrid policies deliver lower overhead costs alongside stronger team morale.'
        },
        {
            id: 'toeic_wr_6', level: 'TOEIC', category: 'Q8 · Bài luận quan điểm (30 phút)',
            title: 'Opinion Essay #2: Đầu tư đào tạo nội bộ vs Tuyển nhân sự có sẵn kinh nghiệm',
            instruction: 'Viết bài luận tối thiểu 200 từ thảo luận xem công ty nên ưu tiên đào tạo nhân viên hiện tại lên vị trí quản lý hay tuyển người mới từ bên ngoài, có dẫn chứng chi phí, văn hóa doanh nghiệp và góc nhìn phản biện.',
            minWords: 200, targetMaxWords: 340, timeMinutes: 30,
            keywords: ['training', 'employees', 'experience', 'culture', 'company', 'however', 'moreover', 'loyalty'],
            sample: 'Deciding whether to promote trained internal staff or hire experienced managers from outside is a strategic question for every growing enterprise. Although external specialists bring fresh perspectives, investing in structured internal training generally generates stronger long-term stability and workplace loyalty.\n\nInternal candidates already understand company clients, compliance workflows, and daily operational bottlenecks. Moreover, seeing clear promotion pathways motivates junior associates to stay committed rather than leaving for competitors after two years. Lower recruitment agency fees and faster onboarding also reduce hidden transition costs.\n\nHowever, organizations entering completely new technology markets cannot rely solely on existing skills. Therefore, the most practical approach blends internal leadership academies with selective external hiring for specialized technical gaps, creating a resilient and adaptable management bench.'
        },
        {
            id: 'toeic_wr_14', level: 'TOEIC', category: 'Q8 · Bài luận quan điểm (30 phút)',
            title: 'Opinion Essay #3: Mở rộng chi nhánh mới vs Nâng cấp chất lượng dịch vụ hiện tại',
            instruction: 'Viết bài luận tối thiểu 200 từ nêu quan điểm doanh nghiệp bán lẻ nên dùng lợi nhuận để mở thêm cửa hàng hay cải thiện dịch vụ tại hệ thống đang có.',
            minWords: 200, targetMaxWords: 340, timeMinutes: 30,
            keywords: ['service', 'expansion', 'customers', 'quality', 'profit', 'however', 'therefore', 'reputation'],
            sample: 'When retail companies earn surplus profits, leaders frequently debate between opening new locations and upgrading service standards inside existing stores. From my perspective, strengthening current customer service quality creates a healthier foundation before rapid expansion.\n\nFirstly, loyal shoppers return primarily because of attentive staff, fast checkout systems, and reliable product availability. Investing in staff training and modern point-of-sale tools protects brand reputation across core neighborhoods. Conversely, rushing to open poorly staffed branches often dilutes quality and frustrates buyers.\n\nNevertheless, geographic expansion becomes necessary once domestic stores reach capacity. Therefore, executives should prioritize operational excellence at existing branches first, and fund controlled branch expansion only after achieving consistent customer satisfaction benchmarks.'
        },
        {
            id: 'toeic_wr_15', level: 'TOEIC', category: 'Q8 · Bài luận quan điểm (30 phút)',
            title: 'Opinion Essay #4: Thưởng tài chính theo nhóm vs Thưởng cá nhân',
            instruction: 'Viết bài luận tối thiểu 200 từ thảo luận nên thưởng cuối năm theo hiệu suất tập thể phòng ban hay đánh giá từng cá nhân riêng lẻ.',
            minWords: 200, targetMaxWords: 340, timeMinutes: 30,
            keywords: ['performance', 'teamwork', 'bonus', 'individual', 'motivation', 'however', 'fair', 'therefore'],
            sample: 'Designing a fair employee bonus program requires balancing individual accountability with collaborative teamwork. While group rewards build unity, combining team targets with individual performance metrics proves far more effective for sustainable motivation.\n\nPurely team-based bonuses sometimes allow passive members to benefit from their colleagues’ overtime efforts, causing quiet resentment among top contributors. Individual evaluations clearly recognize exceptional problem solvers and encourage continuous skill improvement.\n\nHowever, overemphasizing personal competition can discourage employees from sharing leads or mentoring newcomers. Therefore, allocating half of annual bonuses to department milestones and half to verified individual objectives maintains both fairness and shared team spirit.'
        },
        {
            id: 'toeic_wr_16', level: 'TOEIC', category: 'Q8 · Bài luận quan điểm (30 phút)',
            title: 'Opinion Essay #5: Ưu tiên giao tiếp trực tiếp hay Trao đổi qua tin nhắn nội bộ',
            instruction: 'Viết bài luận tối thiểu 200 từ đánh giá vai trò của họp mặt trực tiếp so với công cụ nhắn tin tức thời trong dự án doanh nghiệp.',
            minWords: 200, targetMaxWords: 340, timeMinutes: 30,
            keywords: ['communication', 'messages', 'meetings', 'efficiency', 'misunderstanding', 'however', 'projects', 'therefore'],
            sample: 'Instant messaging platforms have made workplace communication faster than ever before, yet face-to-face meetings remain irreplaceable for complex project decisions. In my view, choosing the right channel based on task urgency prevents costly misunderstandings.\n\nShort digital messages excel at quick status updates, file sharing, and scheduling confirmations without pulling teams away from focused work. Moreover, written chat threads create searchable records of project deadlines.\n\nHowever, subtle negotiations, design disagreements, and sensitive feedback frequently suffer from misread tone in plain text. Therefore, productive organizations reserve instant chat for routine coordination while relying on brief in-person or video meetings to align strategy and resolve conflicts swiftly.'
        }
    ];

    const TOEIC_SPEAKING_PROMPTS = [
        {
            id: 'toeic_sp_1', level: 'TOEIC', topic: 'Q1–2 · Read a Text Aloud',
            title: 'Read Aloud #1: Thông báo sân bay & Lịch trình hội thảo',
            mode: 'shadowing',
            ipaNotes: ['/pɑːrˈtɪs.ə.pənts/', '/ˈskedʒ.uːl/', '/dɪˈpɑːr.tʃər/', '/kənˈviːn.jəns/'],
            lines: [
                'Attention all conference participants, please gather in the East Atrium by eight-thirty.',
                'Your welcome packets and security badges are waiting at the registration counter near the main elevator.',
                'Shuttle departures to the harbor exhibition hall will operate every fifteen minutes throughout the afternoon.',
                'Thank you for your cooperation, and we wish you a productive summit.'
            ],
            tip: 'Chú ý lên giọng nhẹ ở các cụm liệt kê, ngắt nhịp rõ sau dấu phẩy và nhấn trọng âm ở số giờ, địa điểm.'
        },
        {
            id: 'toeic_sp_7', level: 'TOEIC', topic: 'Q1–2 · Read a Text Aloud',
            title: 'Read Aloud #2: Quảng cáo triển lãm công nghệ & Giảm giá vé',
            mode: 'shadowing',
            ipaNotes: ['/ɪɡˈzɪb.ɪt/', '/ˈbaʊn.dri/', '/ɪn.əˈveɪ.ʃən/', '/dɪˈskaʊnt/'],
            lines: [
                'Welcome to the Annual Green Technology Expo at the Riverside Convention Center.',
                'This weekend, visitors can explore over eighty interactive booths featuring solar transport and smart office hardware.',
                'Early-bird ticket holders receive a twenty percent discount at all exhibition cafes and workshops.',
                'Visit our information desk near Gate B for free guided tour maps.'
            ],
            tip: 'Giữ tốc độ vừa phải (~125–145 WPM), phát âm rõ âm cuối /s/, /t/ và đọc rành mạch các con số phần trăm.'
        },
        {
            id: 'toeic_sp_8', level: 'TOEIC', topic: 'Q1–2 · Read a Text Aloud',
            title: 'Read Aloud #3: Tin nhắn thoại tổng đài công ty bảo trì',
            mode: 'shadowing',
            ipaNotes: ['/ˈmeɪn.tən.əns/', '/ˌek.stɪnˈʃən/', '/əˈsɪs.tənt/', '/ˈɜːr.dʒənt/'],
            lines: [
                'Thank you for calling Horizon Facility Maintenance, your trusted partner in commercial repairs.',
                'Our regular customer service hours are Monday through Friday from eight A.M. to six P.M.',
                'For routine air-conditioning inspections, please press two to reach our scheduling department.',
                'If you are experiencing an urgent water or power outage, stay on the line for immediate dispatch.'
            ],
            tip: 'Ngắt nhẹ trước chữ "please", đọc rõ dứt khoát cặp giờ A.M. / P.M. để không nuốt phụ âm cuối.'
        },
        {
            id: 'toeic_sp_2', level: 'TOEIC', topic: 'Q3–4 · Describe a Picture',
            title: 'Describe Scene #1: Quán cà phê làm việc & văn phòng mở',
            image: 'assets/listening/part1/ocean/cafe-chairs-ai-v4.jpg',
            mode: 'impromptu',
            prepSec: 45,
            speakSec: 45,
            ipaNotes: ['/bæk.ɡraʊnd/', '/ˈfɔːr.ɡraʊnd/', '/ˈkʌn.sən.treɪt/'],
            situation: 'Quan sát ảnh bối cảnh bàn ghế quán cà phê / không gian mở và miêu tả liên tục trong 45 giây theo trình tự chuẩn phòng thi.',
            cuePoints: [
                'Câu 1: Nêu tổng quan địa điểm (a bright modern cafe / seating area)',
                'Câu 2–3: Mô tả bố cục bàn ghế, ánh sáng và đồ vật chính ở tiền cảnh',
                'Câu 4: Mô tả không khí, hậu cảnh và cảm nhận tổng thể'
            ],
            tip: 'Nói theo trục Tổng quan -> Tiền cảnh -> Hậu cảnh; dùng Hiện tại tiếp diễn & cấu trúc there is/are chuẩn TOEIC.',
            sample: 'This photograph shows a bright modern cafe seating area arranged neatly for visitors. In the foreground, stylish chairs are placed around clean tables ready for guests working or relaxing. Behind them, warm interior lighting and architectural glass walls give the venue a welcoming atmosphere.'
        },
        {
            id: 'toeic_sp_9', level: 'TOEIC', topic: 'Q3–4 · Describe a Picture',
            title: 'Describe Scene #2: Quầy lễ tân văn phòng hiện đại',
            image: 'assets/listening/part1/ocean/reception-ai-v3.jpg',
            mode: 'impromptu',
            prepSec: 45,
            speakSec: 45,
            ipaNotes: ['/rɪˈsep.ʃən/', '/ˈlɑː.bi/', '/ˈweɪt.ɪŋ/'],
            situation: 'Miêu tả sảnh lễ tân hiện đại trong 45 giây (45s chuẩn bị): tổng quan địa điểm, quầy đón khách, ánh sáng và không gian xung quanh.',
            cuePoints: [
                'Tổng quan: This picture was taken inside a modern office reception lobby.',
                'Tiền cảnh: Desk / monitor / chairs / decorative counter details.',
                'Hậu cảnh: Lighting / signage / clean glass design.'
            ],
            tip: 'Ưu tiên câu ngắn gọn rõ thì (is located / are arranged), tránh ngập ngừng tìm từ quá hiếm.',
            sample: 'This picture was taken inside a clean corporate reception lobby. In the middle of the room, a spacious front desk is equipped with monitors and neatly organized folders. In the background, soft ceiling lights and glass partitions create a calm, professional workplace entrance.'
        },
        {
            id: 'toeic_sp_10', level: 'TOEIC', topic: 'Q3–4 · Describe a Picture',
            title: 'Describe Scene #3: Không gian nhà hàng & bàn ăn trang trọng',
            image: 'assets/listening/part1/ocean/restaurant-ai-v2.jpg',
            mode: 'impromptu',
            prepSec: 45,
            speakSec: 45,
            ipaNotes: ['/ˈdaɪ.nɪŋ/', '/ˌɑːr.əˈreɪndʒ/', '/ˈnɪːt.li/'],
            situation: 'Miêu tả bối cảnh nhà hàng trong 45 giây: cách sắp xếp bàn ghế, bộ đồ ăn, đèn và bầu không khí chung.',
            cuePoints: [
                'Tổng quan: A cozy restaurant dining room prepared for customers.',
                'Chi tiết: Tables set with glassware / chairs / warm lamps.',
                'Kết: Looks quiet and ready for dinner service.'
            ],
            tip: 'Dùng tốt bị động trạng thái "have been placed / are set neatly" cực ăn điểm ở mô tả ảnh trống.',
            sample: 'This photograph captures an indoor restaurant dining room ready for evening guests. Several wooden tables have been neatly set with clean plates and glassware along the aisle. Warm hanging lights brighten the room and create a comfortable dining atmosphere.'
        },
        {
            id: 'toeic_sp_11', level: 'TOEIC', topic: 'Q3–4 · Describe a Picture',
            title: 'Describe Scene #4: Nhà ga giao thông công cộng',
            image: 'assets/listening/part1/ocean/station.jpg',
            mode: 'impromptu',
            prepSec: 45,
            speakSec: 45,
            ipaNotes: ['/ˈplæt.fɔːrm/', '/kəˈmjuː.tər/', '/trænz.ɪt/'],
            situation: 'Miêu tả sân ga tàu điện / giao thông công cộng trong 45 giây.',
            cuePoints: [
                'Tổng quan: An urban transit station platform.',
                'Chi tiết: Tracks, overhead shelter, digital boards or commuters.',
                'Không khí tổng thể & màu sắc ánh sáng.'
            ],
            tip: 'Nhắc rõ các cụm từ chỉ vị trí: on the left, in the center, under the canopy.',
            sample: 'This scene shows a busy public transit station platform under a covered roof. Along the tracks, commuters are standing near the safety line while waiting for the next train arrival. Electronic boards and directional signs overhead help passengers locate the right boarding area easily.'
        },
        {
            id: 'toeic_sp_3', level: 'TOEIC', topic: 'Q5–7 · Respond to Questions',
            title: 'Interview Q&A #1: Thói quen di chuyển & Khóa học trực tuyến',
            mode: 'impromptu',
            prepSec: 15,
            speakSec: 30,
            ipaNotes: ['/kəˈmjuːt/', '/ˈflek.sə.bəl/', '/ɪˈfɪʃ.ənt/'],
            situation: 'Giám khảo hỏi: "How do you usually travel to work or school, and why do you prefer this way?"',
            cuePoints: [
                'Trả lời trực tiếp bằng 1 câu mở đầu rõ ràng trong 3 giây đầu',
                'Đưa 1 lý do chính (tiết kiệm thời gian / linh hoạt lịch làm)',
                'Thêm 1 ví dụ ngắn hằng ngày (nghe podcast / học vào buổi tối)'
            ],
            tip: 'Part 3 Speaking TOEIC chỉ có 15–30s: trả lời thẳng vào câu hỏi rồi thêm 1–2 ý hỗ trợ, không dài dòng nhập đề.',
            sample: 'I usually take the morning commuter train because it saves me nearly forty minutes compared with driving in rush-hour traffic. Moreover, riding the train lets me review daily work notes and listen to short business news briefings before arriving at the office.'
        },
        {
            id: 'toeic_sp_12', level: 'TOEIC', topic: 'Q5–7 · Respond to Questions',
            title: 'Interview Q&A #2: Tiêu chí chọn thiết bị làm việc (Laptop/Tablet)',
            mode: 'impromptu',
            prepSec: 15,
            speakSec: 30,
            ipaNotes: ['/ˈpɔːr.tə.bəl/', '/ˈbæt̬.ɚ.i/', '/ˌspes.ə.fɪˈkeɪ.ʃən/'],
            situation: 'Giám khảo hỏi: "What feature matters most to you when choosing a new laptop or mobile device for work or study?"',
            cuePoints: [
                'Nêu thẳng tiêu chí số 1 (long battery life / lightweight portability)',
                'Giải thích tác động tới năng suất hằng ngày',
                'Chốt bằng ví dụ mang đi họp / thư viện'
            ],
            tip: 'Với Q5–Q6 (15s), chỉ cần 2–3 câu thật chắc nhịp, không dừng giữa chừng.',
            sample: 'Long battery life is the most important feature for me when selecting a work laptop. Since I move between meeting rooms and coffee shops throughout the day, having a light device that lasts ten hours lets me focus smoothly without hunting for wall outlets.'
        },
        {
            id: 'toeic_sp_13', level: 'TOEIC', topic: 'Q5–7 · Respond to Questions',
            title: 'Interview Q&A #3: Lợi ích của khóa kỹ năng mềm trực tuyến',
            mode: 'impromptu',
            prepSec: 15,
            speakSec: 30,
            ipaNotes: ['/kəˈmjuː.nə.keɪt/', '/ˈkɑːn.fə.dənt/', '/ˈkʌr.ɪ.kjə.ləm/'],
            situation: 'Giám khảo hỏi: "What kind of online course would help you most in your current job or future career, and why?"',
            cuePoints: [
                'Chọn 1 khóa cụ thể (data presentation / business negotiation)',
                'Nêu 2 lợi ích thiết thực cho công việc tương lai'
            ],
            tip: 'Gắn thẳng từ nối "First of all" và "In addition" để giám khảo nghe rõ 2 luận điểm trong 30 giây.',
            sample: 'An online data presentation course would help my career most right now. First of all, learning how to summarize spreadsheets into clear visual charts makes team updates faster. In addition, practicing concise explanations online helps me speak confidently during client reviews.'
        },
        {
            id: 'toeic_sp_4', level: 'TOEIC', topic: 'Q8–10 · Use Information Provided',
            title: 'Agenda Q&A #1: Giải đáp lịch hội thảo & Phí đăng ký đoàn',
            mode: 'impromptu',
            prepSec: 15,
            speakSec: 30,
            ipaNotes: ['/ˈkɪː.noʊt/', '/ˈwɜːrk.ʃɑːp/', '/rɪˈzɜːrv/'],
            situation: 'Đồng nghiệp gọi hỏi: "Isn’t the 10:30 AM financial workshop in Room 102, and is there any group discount?"',
            cuePoints: [
                'Bài phát biểu khai mạc diễn ra 9:00–10:00 AM tại Main Hall (Mr. Alvarez)',
                'Workshop tài chính lúc 10:30 AM đã chuyển sang Room 204',
                'Đăng ký theo nhóm từ 5 người trở lên được giảm 20% vé trưa'
            ],
            tip: 'Đọc kỹ dữ kiện trước mắt, chú ý chỉnh sửa thông tin sai nếu người hỏi đưa giả định lệch lịch trình.',
            sample: 'Actually, the financial forecasting workshop at ten-thirty will not be held in Room 102 anymore; it has been moved to Room 204 on the second floor. However, the keynote speech by Mr. Alvarez still begins at nine A.M. in the Main Hall, and groups of five receive a twenty percent discount.'
        },
        {
            id: 'toeic_sp_14', level: 'TOEIC', topic: 'Q8–10 · Use Information Provided',
            title: 'Agenda Q&A #2: Phỏng vấn ứng viên & Thời lượng buổi sáng',
            mode: 'impromptu',
            prepSec: 15,
            speakSec: 30,
            ipaNotes: ['/ˈkæn.dɪ.deɪt/', '/ˈskedʒ.uːl/', '/kənˈfɜːrm/'],
            situation: 'Quản lý hỏi: "Can you list all morning interviews scheduled with Ms. Lin before noon, including times and departments?"',
            cuePoints: [
                '09:00–09:30 AM: David Park (Marketing Coordinator)',
                '10:15–10:45 AM: Priya Patel (Logistics Analyst)',
                '11:30–12:00 PM: Nghỉ trưa với Trưởng phòng Nhân sự (không phỏng vấn)'
            ],
            tip: 'Lọc đúng các mục trước 12:00 trưa theo bảng, tránh đọc nhầm khung giờ nghỉ trưa thành phỏng vấn.',
            sample: 'Yes, Ms. Lin has two candidate interviews scheduled before noon tomorrow. First, she will meet David Park for the Marketing Coordinator role from nine to nine-thirty A.M. Then, at ten-fifteen, she will interview Priya Patel for Logistics Analyst, before breaking at eleven-thirty.'
        },
        {
            id: 'toeic_sp_15', level: 'TOEIC', topic: 'Q8–10 · Use Information Provided',
            title: 'Agenda Q&A #3: Lịch bảo trì tòa nhà & Đỗ xe cuối tuần',
            mode: 'impromptu',
            prepSec: 15,
            speakSec: 30,
            ipaNotes: ['/ˈpɑːr.kɪŋ/', '/ˈel.ə.veɪ.t̬ɚ/', '/ˈæd.mɪn/'],
            situation: 'Nhân viên mới hỏi: "I heard the West Garage closes all Saturday, so where should weekend staff park and enter?"',
            cuePoints: [
                'West Garage đóng từ 6:00 AM–1:00 PM thứ Bảy để sơn lại vạch kẻ',
                'Mở cửa bình thường trở lại từ 1:00 PM thứ Bảy',
                'Nhân viên làm ca sáng đỗ tại North Visitor Lot (miễn phí thẻ nhân viên) và vào cổng East Lobby'
            ],
            tip: 'Nhớ sửa chi tiết "closes all Saturday" -> chỉ đóng đến 1:00 PM, rồi hướng dẫn chỗ đỗ thay thế.',
            sample: 'Actually, the West Garage will only close on Saturday morning from six A.M. until one P.M., not the entire day. If you arrive earlier for the morning shift, please park free at the North Visitor Lot with your staff badge and enter through the East Lobby.'
        },
        {
            id: 'toeic_sp_5', level: 'TOEIC', topic: 'Q11 · Express an Opinion',
            title: 'Express Opinion #1: Doanh nghiệp có nên đầu tư không gian nghỉ trưa?',
            mode: 'impromptu',
            prepSec: 45,
            speakSec: 60,
            ipaNotes: ['/ˌrɪˈtʃɑːrdʒ/', '/məˈrɑːl/', '/prəˈdʌk.tɪv/'],
            situation: 'Đề bài: "Do you agree or disagree that companies should create quiet lounge rooms for employees to rest during lunch breaks?"',
            cuePoints: [
                'Mở bài 1 câu nêu rõ quan điểm (Strongly agree / beneficial investment)',
                'Lý do 1: Phục hồi sự tập trung chiều làm việc',
                'Lý do 2: Thu hút nhân tài & gắn kết liên phòng ban',
                'Kết 1 câu tóm tắt lợi ích dài hạn'
            ],
            tip: 'Giữ nhịp nói ổn định đủ 45–60 giây, dùng First, Second, Overall để ban giám khảo bắt mạch rõ ràng.',
            sample: 'I strongly believe that modern offices should dedicate a quiet lounge area for midday breaks. First, stepping away from computer screens for twenty minutes helps employees recharge their focus, which directly reduces afternoon errors. Second, comfortable break spaces encourage casual conversations across different departments and build higher team morale. Overall, a modest investment in rest areas easily pays off through healthier, more productive staff.'
        },
        {
            id: 'toeic_sp_16', level: 'TOEIC', topic: 'Q11 · Express an Opinion',
            title: 'Express Opinion #2: Làm việc ở công ty lớn vs Khởi nghiệp (Startup)',
            mode: 'impromptu',
            prepSec: 45,
            speakSec: 60,
            ipaNotes: ['/kəˈrɪr/', '/stəˈbɪl.ə.t̬i/', '/ˈmen.tɔːr/'],
            situation: 'Đề bài: "Some graduates prefer joining large multinational corporations, while others choose small startup firms. Which option do you prefer and why?"',
            cuePoints: [
                'Mở bài chọn rõ 1 phương án ngay câu đầu',
                'Lý do 1: Quy trình đào tạo chuẩn & lộ trình thăng tiến rõ ràng (hoặc học nhanh đa nhiệm ở startup)',
                'Lý do 2: Mạng lưới đồng nghiệp / dự án quy mô lớn',
                'Kết lại ngắn gọn'
            ],
            tip: 'Dùng "In my opinion", "For one thing", "Furthermore", "For these reasons" để đủ khung 60 giây mượt mà.',
            sample: 'For a recent graduate starting their career, I prefer joining a well-established large corporation rather than a tiny startup. For one thing, major enterprises provide structured training programs and experienced mentors who teach industry best practices early on. Furthermore, working across international teams builds strong communication skills and steady career growth. For these reasons, starting in a large firm sets a solid professional foundation.'
        },
        {
            id: 'toeic_sp_6', level: 'TOEIC', topic: 'Business Simulation · Problem Solving',
            title: 'Propose Solution: Tin nhắn khách phàn nàn giao trễ trước hội chợ',
            mode: 'impromptu',
            prepSec: 45,
            speakSec: 60,
            ipaNotes: ['/ˈkʊr.i.ər/', '/kəmˈpɛn.seɪt/', '/ɪˈmiː.di.ət.li/'],
            situation: 'Khách hàng Ms. Rivera nhắn báo lô băng-rôn hội chợ trễ 1 ngày trước giờ khai mạc sáng mai. Hãy gọi lại xử lý và chốt phương án khắc phục.',
            cuePoints: [
                'Chào hỏi chuyên nghiệp & cảm ơn thông tin phản hồi',
                'Xác nhận lỗi vận chuyển & xin lỗi trực tiếp',
                'Đưa 2 giải pháp cụ thể: gửi hàng thay thế hỏa tốc sáng mai + miễn phí lắp đặt'
            ],
            tip: 'Đóng vai quản lý chăm sóc khách hàng: giọng bình tĩnh, đồng cảm và chốt thời hạn xử lý cụ thể.',
            sample: 'Hello Ms. Rivera, this is Tuan from Apex Display Solutions returning your message regarding the delayed trade-fair banners. First, I sincerely apologize for the stress this caused before tomorrow’s event opening. To resolve this immediately, I have arranged an express courier van to deliver backup banners directly to your booth by seven-thirty tomorrow morning at zero extra charge, and we will waive your setup fee.'
        }
    ];

    const CONNECTORS = [
        'however', 'therefore', 'moreover', 'furthermore', 'consequently', 'nevertheless',
        'nonetheless', 'although', 'whereas', 'because', 'despite', 'thereby',
        'instead', 'conversely', 'albeit', 'notwithstanding', 'first', 'finally', 'thus'
    ];

    const esc = (s) => String(s || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

    class SpeakingWritingStudio {
        constructor() {
            this.mode = 'writing'; // 'writing' | 'speaking'
            this.level = 'A1';
            this.selectedWritingId = WRITING_PROMPTS[0].id;
            this.selectedSpeakingId = SPEAKING_PROMPTS[0].id;
            this.customTranscriptTrack = null;
            this.drafts = this._loadDoneMap('cefr_sww_drafts_v1');
            this.showSample = false;
            this.lastEvaluation = null;
            this.activeAnnotationIdx = null;
            this.harperStatus = 'idle';
            this.statusMessage = '';

            // Mic recording & Speech-to-Text + AnalyserNode acoustic tracking (0% AI voice)
            this.isRecording = false;
            this.mediaRecorder = null;
            this.mediaStream = null;
            this.audioChunks = [];
            this.recordedUrl = '';
            this.recordStartTs = 0;
            this.recordTimer = null;
            this.recordElapsedSec = 0;
            this.recognition = null;
            this.audioCtx = null;
            this.analyserNode = null;
            this.micStats = null;
            this.micRmsPeak = 0;
            this.spokenTranscript = '';
            this.lastSpeakingEval = null;
            this.aiWritingCritique = null;
            this.aiSpeakingCritique = null;
            this.lastAudioBlob = null;
            this.toeicFullExam = null;
            this.prepTimer = null;
            this.prepRemainingSec = 0;

            // Interactive 3-4 turn Roleplay session state
            this.roleplayTurnIdx = 0;
            this.roleplayHistory = [];
            this.roleplayChecklist = {};
            this.roleplayDraft = '';

            this.writingDone = this._loadDoneMap('cefr_writing_done_v1');
            this.speakingDone = this._loadDoneMap('cefr_speaking_done_v1');
            this.history = this._loadHistory();
            this._activeScopedDraftKey = this._scopedKey('cefr_sww_drafts_v1');

            // IELTS Task 1 & Task 2 lazy bank & exam countdown timer (20m / 40m)
            this.examTimer = null;
            this.examRemainingSec = 0;
            this.examRunning = false;
            this.examTimerPromptId = null;
            this._loadingIeltsBank = false;
            this.semanticAudit = null;
            this.ieltsHistoryFilter = 'all';
            this._lastIeltsAttemptMeta = null;
        }

        _scopedKey(key) {
            return (window.ScopedStorage && typeof window.ScopedStorage.getKey === 'function')
                ? window.ScopedStorage.getKey(key)
                : key;
        }

        _loadDoneMap(key) {
            try {
                const raw = JSON.parse(localStorage.getItem(this._scopedKey(key)) || '{}');
                return raw && typeof raw === 'object' ? raw : {};
            } catch (e) {
                return {};
            }
        }

        _saveDoneMap(key, map) {
            try {
                localStorage.setItem(this._scopedKey(key), JSON.stringify(map));
            } catch (e) {}
        }

        _loadHistory() {
            const h = this._loadDoneMap('cefr_sww_history_v1');
            return {
                bestWriting: (h.bestWriting && typeof h.bestWriting === 'object') ? h.bestWriting : {},
                bestSpeaking: (h.bestSpeaking && typeof h.bestSpeaking === 'object') ? h.bestSpeaking : {},
                mistakeCounts: (h.mistakeCounts && typeof h.mistakeCounts === 'object') ? h.mistakeCounts : {},
                recent: Array.isArray(h.recent) ? h.recent : [],
                ieltsAttempts: Array.isArray(h.ieltsAttempts) ? h.ieltsAttempts : []
            };
        }

        reloadForActiveUser() {
            const nextScopedDraftKey = this._scopedKey('cefr_sww_drafts_v1');
            const sameUser = this._activeScopedDraftKey === nextScopedDraftKey;
            this._activeScopedDraftKey = nextScopedDraftKey;

            this.writingDone = this._loadDoneMap('cefr_writing_done_v1');
            this.speakingDone = this._loadDoneMap('cefr_speaking_done_v1');
            this.history = this._loadHistory();

            if (!sameUser) {
                this.cancelPrepTimer();
                this.stopRecording(true);
                this.lastEvaluation = null;
                this.activeAnnotationIdx = null;
                this.aiWritingCritique = null;
                this._resetSpeakingSession();
                this.statusMessage = '';
                this.drafts = this._loadDoneMap('cefr_sww_drafts_v1');
            } else {
                const storedDrafts = this._loadDoneMap('cefr_sww_drafts_v1');
                this.drafts = Object.assign({}, storedDrafts, this.drafts);
            }

            const isEditingDraft = typeof document !== 'undefined' && document.activeElement && (
                document.activeElement.id === 'swwWritingArea' ||
                document.activeElement.id === 'swwRoleplayInput' ||
                document.activeElement.id === 'swwSpokenInput'
            );
            if ((!sameUser || !isEditingDraft) && typeof document !== 'undefined' && document.getElementById('speakingWritingContainer')) {
                this.render();
            }
        }

        _recordAttempt(kind, promptId, totalScore, mistakeLabels = []) {
            const bucket = kind === 'speaking' ? this.history.bestSpeaking : this.history.bestWriting;
            bucket[promptId] = Math.max(Number(bucket[promptId] || 0), Number(totalScore || 0));
            mistakeLabels.slice(0, 6).forEach(lbl => {
                if (lbl) this.history.mistakeCounts[lbl] = (this.history.mistakeCounts[lbl] || 0) + 1;
            });
            this.history.recent.unshift({ kind, id: promptId, score: totalScore, ts: Date.now() });
            this.history.recent = this.history.recent.slice(0, 30);
            this._saveDoneMap('cefr_sww_history_v1', this.history);
            this._notifySync();
        }

        _notifySync() {
            if (typeof window !== 'undefined' && window.AuthSyncManager && typeof window.AuthSyncManager.saveUserData === 'function') {
                window.AuthSyncManager.saveUserData();
            }
        }

        _recordIeltsAttempt(prompt, result) {
            if (!prompt || !result || !result.ielts || !result.ielts.criteria) return;
            const c = result.ielts.criteria;
            const entry = {
                id: prompt.id,
                title: prompt.title || prompt.id,
                taskType: prompt.taskType || (prompt.chart ? 'task1' : 'task2'),
                subtype: (prompt.chart && prompt.chart.type) || prompt.questionType || 'opinion',
                overall: Number(result.ielts.overallBand || 0),
                ta: Number(c.taskResponse || 0),
                cc: Number(c.coherenceCohesion || 0),
                lr: Number(c.lexicalResource || 0),
                gra: Number(c.grammaticalRange || 0),
                words: Number(result.wordCount || 0),
                ts: Date.now()
            };
            if (!Array.isArray(this.history.ieltsAttempts)) this.history.ieltsAttempts = [];
            this.history.ieltsAttempts.unshift(entry);
            this.history.ieltsAttempts = this.history.ieltsAttempts.slice(0, 50);
            this._lastIeltsAttemptMeta = { id: entry.id, ts: entry.ts };
            this._saveDoneMap('cefr_sww_history_v1', this.history);
            this._notifySync();
        }

        _updateLatestIeltsAttempt(prompt, result) {
            if (!prompt || !result || !result.ielts || !result.ielts.criteria || !this._lastIeltsAttemptMeta) return;
            if (this._lastIeltsAttemptMeta.id !== prompt.id) return;
            const list = Array.isArray(this.history.ieltsAttempts) ? this.history.ieltsAttempts : [];
            const target = list.find(it => it && it.id === prompt.id && it.ts === this._lastIeltsAttemptMeta.ts);
            if (!target) return;
            const c = result.ielts.criteria;
            target.overall = Number(result.ielts.overallBand || 0);
            target.ta = Number(c.taskResponse || 0);
            target.cc = Number(c.coherenceCohesion || 0);
            target.lr = Number(c.lexicalResource || 0);
            target.gra = Number(c.grammaticalRange || 0);
            target.words = Number(result.wordCount || 0);
            this._saveDoneMap('cefr_sww_history_v1', this.history);
            this._notifySync();
        }

        setIeltsHistoryFilter(filter) {
            this.ieltsHistoryFilter = String(filter || 'all');
            this.render();
        }

        _getIeltsProfileSummary(ieltsPool = []) {
            const doneIds = new Set(Array.isArray(this.writingDone?.IELTS) ? this.writingDone.IELTS : []);
            const t1Pool = ieltsPool.filter(p => p.taskType === 'task1' || !!p.chart);
            const t2Pool = ieltsPool.filter(p => p.taskType === 'task2' && !p.chart);
            const t1Done = t1Pool.length ? t1Pool.filter(p => doneIds.has(p.id)).length : Array.from(doneIds).filter(id => id.includes('_t1_')).length;
            const t2Done = t2Pool.length ? t2Pool.filter(p => doneIds.has(p.id)).length : Array.from(doneIds).filter(id => id.includes('_t2_')).length;

            const allAttempts = Array.isArray(this.history?.ieltsAttempts) ? this.history.ieltsAttempts : [];
            const f = this.ieltsHistoryFilter || 'all';
            const filtered = allAttempts.filter(it => {
                if (!it) return false;
                if (f === 'all') return true;
                if (f === 'task1' || f === 'task2') return it.taskType === f;
                return it.subtype === f;
            });
            const roundHalf = n => Math.round(n * 2) / 2;
            const avg = key => filtered.length
                ? roundHalf(filtered.reduce((s, it) => s + Number(it[key] || 0), 0) / filtered.length)
                : 0;
            return {
                t1Done,
                t1Total: t1Pool.length || 6,
                t2Done,
                t2Total: t2Pool.length || 8,
                totalAttempts: allAttempts.length,
                filteredCount: filtered.length,
                avgOverall: avg('overall'),
                avgTa: avg('ta'),
                avgCc: avg('cc'),
                avgLr: avg('lr'),
                avgGra: avg('gra'),
                recent: filtered.slice(0, 4)
            };
        }

        _ensureWritingNlpLoaded() {
            if (typeof window === 'undefined') return;
            const viewEl = typeof document !== 'undefined' ? document.getElementById('view-noi-viet') : null;
            if (viewEl && viewEl.classList.contains('hidden')) return;
            const toolkit = window.DocumentToolkit;
            if (!toolkit) return;

            if (!window.nlp && !this._loadingCompromisePromise && typeof toolkit.ensureCompromise === 'function') {
                this._loadingCompromisePromise = Promise.resolve(toolkit.ensureCompromise())
                    .then(nlpFn => {
                        if (nlpFn && this.mode === 'writing' && this.lastEvaluation && this.lastEvaluation.ielts && !this.lastEvaluation.ielts.usedNlp) {
                            const activeW = this.getActiveWritingPrompt();
                            const curDraft = activeW ? (this.drafts[activeW.id] || '') : '';
                            if (curDraft.trim()) {
                                const nextRes = this.evaluateWritingText(curDraft, activeW);
                                this._applyEvaluationResult(nextRes, activeW, { recordHistory: false });
                                if (document.getElementById('swwRubricResult')) {
                                    this.render();
                                }
                            }
                        }
                        return nlpFn;
                    })
                    .catch(() => null)
                    .finally(() => {
                        this._loadingCompromisePromise = null;
                    });
            }

            if (!window.HarperWasmClient && !this._loadingHarperPromise && this.harperStatus !== 'error' && typeof toolkit.ensureHarper === 'function') {
                this.harperStatus = 'loading';
                this._loadingHarperPromise = Promise.resolve(toolkit.ensureHarper())
                    .then(client => {
                        this.harperStatus = client ? 'ready' : 'error';
                        if (client && this.mode === 'writing' && this.lastEvaluation && !this.lastEvaluation.harperUsed) {
                            const activeW = this.getActiveWritingPrompt();
                            const curDraft = activeW ? (this.drafts[activeW.id] || '') : '';
                            if (curDraft.trim()) {
                                this._runHarperPass(curDraft, activeW);
                            }
                        } else if (client && document.getElementById('swwInlineAnnotator')) {
                            this.render();
                        }
                        return client;
                    })
                    .catch(() => {
                        this.harperStatus = 'error';
                        return null;
                    })
                    .finally(() => {
                        this._loadingHarperPromise = null;
                    });
            }
        }

        _runHarperPass(text, prompt) {
            const client = typeof window !== 'undefined' ? window.HarperWasmClient : null;
            const grader = typeof window !== 'undefined' ? window.LocalWritingSpeakingGrader : null;
            if (!client || typeof client.lintText !== 'function' || !grader || typeof grader.mergeHarperResults !== 'function') {
                return Promise.resolve(null);
            }
            const targetText = String(text || '');
            const targetPromptId = prompt && prompt.id;
            if (!targetText.trim() || !targetPromptId) return Promise.resolve(null);

            const seq = (this._harperRunSeq = (this._harperRunSeq || 0) + 1);
            return Promise.resolve(client.lintText(targetText, { dialect: 'American' }))
                .then(harperLints => {
                    if (seq !== this._harperRunSeq || this.mode !== 'writing') return null;
                    const activeW = this.getActiveWritingPrompt();
                    const curDraft = activeW ? String(this.drafts[activeW.id] || '') : '';
                    if (!activeW || activeW.id !== targetPromptId || curDraft !== targetText || !this.lastEvaluation) {
                        return null;
                    }
                    const merged = grader.mergeHarperResults(this.lastEvaluation, targetText, harperLints, activeW);
                    this._applyEvaluationResult(merged, activeW, { recordHistory: false });
                    this.render();
                    return merged;
                })
                .catch(() => null);
        }

        _getIeltsWritingPool() {
            return (typeof window !== 'undefined' && Array.isArray(window.IELTS_WRITING_PROMPTS))
                ? window.IELTS_WRITING_PROMPTS
                : [];
        }

        _ensureIeltsBankLoaded() {
            if (typeof window === 'undefined' || Array.isArray(window.IELTS_WRITING_PROMPTS)) return;
            const toolkit = window.DocumentToolkit;
            if (!toolkit || typeof toolkit.ensureIeltsWritingBank !== 'function' || this._loadingIeltsBankPromise) return;
            this._loadingIeltsBank = true;
            this._loadingIeltsBankPromise = Promise.resolve(toolkit.ensureIeltsWritingBank())
                .then(bank => {
                    this._loadingIeltsBank = false;
                    const pool = this._getIeltsWritingPool();
                    if (this.level === 'IELTS' && pool.length && !pool.some(p => p.id === this.selectedWritingId)) {
                        this.selectedWritingId = pool[0].id;
                        this._syncExamTimerForPrompt(pool[0]);
                    }
                    if (document.getElementById('speakingWritingContainer')) {
                        this.render();
                    }
                    return bank;
                })
                .catch(() => {
                    this._loadingIeltsBank = false;
                    return null;
                })
                .finally(() => {
                    this._loadingIeltsBankPromise = null;
                });
        }

        _stopExamTimer() {
            if (this.examTimer) {
                clearInterval(this.examTimer);
                this.examTimer = null;
            }
            this.examRunning = false;
        }

        _syncExamTimerForPrompt(prompt) {
            this._stopExamTimer();
            if (prompt && (prompt.level === 'IELTS' || (prompt.level === 'TOEIC' && Number(prompt.timeMinutes) > 0))) {
                this.examRemainingSec = (Number(prompt.timeMinutes) || 20) * 60;
                this.examTimerPromptId = prompt.id;
            } else {
                this.examRemainingSec = 0;
                this.examTimerPromptId = null;
            }
        }

        startExamTimer() {
            const prompt = this.getActiveWritingPrompt();
            if (!prompt || (prompt.level !== 'IELTS' && !(prompt.level === 'TOEIC' && Number(prompt.timeMinutes) > 0))) return;
            if (this.examTimerPromptId !== prompt.id || this.examRemainingSec <= 0) {
                this.examRemainingSec = (Number(prompt.timeMinutes) || 20) * 60;
                this.examTimerPromptId = prompt.id;
            }
            this._stopExamTimer();
            this.examRunning = true;
            this.examTimer = setInterval(() => {
                this.examRemainingSec = Math.max(0, this.examRemainingSec - 1);
                const el = document.getElementById('swwExamTimerDisplay');
                if (el) {
                    const mm = String(Math.floor(this.examRemainingSec / 60)).padStart(2, '0');
                    const ss = String(this.examRemainingSec % 60).padStart(2, '0');
                    el.textContent = `${mm}:${ss}`;
                }
                if (this.examRemainingSec <= 0) {
                    this._stopExamTimer();
                    this.statusMessage = `⏱ Hết thời gian làm bài ${prompt.level}! Hãy bấm Chấm Điểm Rubric để xem kết quả.`;
                    this.render();
                }
            }, 1000);
            this.render();
        }

        pauseExamTimer() {
            this._stopExamTimer();
            this.render();
        }

        resetExamTimer() {
            const prompt = this.getActiveWritingPrompt();
            this._syncExamTimerForPrompt(prompt);
            this.render();
        }

        open(opts = {}) {
            if (opts.mode === 'writing' || opts.mode === 'speaking') {
                this.mode = opts.mode;
            }
            const reqLvl = opts.level ? String(opts.level).toUpperCase() : '';
            if (reqLvl && (LEVELS.includes(reqLvl) || reqLvl === 'TOEIC' || (reqLvl === 'IELTS' && this.mode === 'writing'))) {
                this.level = reqLvl;
                if (reqLvl === 'IELTS') {
                    this._ensureIeltsBankLoaded();
                    const firstIelts = this._getIeltsWritingPool()[0];
                    if (firstIelts) {
                        this.selectedWritingId = firstIelts.id;
                        this._syncExamTimerForPrompt(firstIelts);
                    }
                } else if (reqLvl === 'TOEIC') {
                    this.selectedWritingId = TOEIC_WRITING_PROMPTS[0].id;
                    this.selectedSpeakingId = TOEIC_SPEAKING_PROMPTS[0].id;
                    this._syncExamTimerForPrompt(this.mode === 'writing' ? TOEIC_WRITING_PROMPTS[0] : null);
                } else {
                    const firstW = WRITING_PROMPTS.find(p => p.level === this.level);
                    if (firstW) this.selectedWritingId = firstW.id;
                    const firstS = SPEAKING_PROMPTS.find(p => p.level === this.level);
                    if (firstS) this.selectedSpeakingId = firstS.id;
                }
            }
            if (!opts.keepCustomTrack) {
                this.customTranscriptTrack = null;
            }
            if (typeof window.switchTab === 'function') {
                window.switchTab('noi-viet');
            }
            this.render();
        }

        openFromCefrTranscript(track) {
            if (!track) return this.open({ mode: 'speaking', level: 'C1' });
            this.customTranscriptTrack = track;
            this.mode = 'speaking';
            this.level = LEVELS.includes(String(track.level || '').toUpperCase()) ? String(track.level).toUpperCase() : 'C1';
            this.selectedSpeakingId = `custom_${track.key || 'cefr'}`;
            this.open({ mode: 'speaking', level: this.level, keepCustomTrack: true });
        }

        cancelPrepTimer() {
            if (this.prepTimer) {
                clearInterval(this.prepTimer);
                this.prepTimer = null;
            }
            this.prepRemainingSec = 0;
        }

        startPrepTimer() {
            this.stopRecording(true);
            this.cancelPrepTimer();
            const prompt = this.getActiveSpeakingPrompt();
            this.prepRemainingSec = Number(prompt?.prepSec) || 15;
            this.statusMessage = '⏱ Đang đếm ngược chuẩn bị — đọc nhanh 3 gợi ý ý chính rồi sẵn sàng nói!';
            this.render();
            this.prepTimer = setInterval(() => {
                this.prepRemainingSec = Math.max(0, this.prepRemainingSec - 1);
                const badgeEl = document.getElementById('swwPrepBadge');
                if (badgeEl) {
                    badgeEl.textContent = `Chuẩn bị: ${this.prepRemainingSec}s`;
                }
                if (this.prepRemainingSec <= 0) {
                    this.cancelPrepTimer();
                    this.startRecording();
                }
            }, 1000);
        }

        getSpeechCapabilities() {
            const hasSpeechRec = typeof window !== 'undefined' && !!(window.SpeechRecognition || window.webkitSpeechRecognition);
            const hasMicRecorder = typeof navigator !== 'undefined' && !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && typeof MediaRecorder !== 'undefined');
            const ua = (typeof navigator !== 'undefined' && navigator.userAgent) ? navigator.userAgent : '';
            const isIOS = /iPad|iPhone|iPod/i.test(ua);
            return { hasSpeechRec, hasMicRecorder, isIOS };
        }

        _resetSpeakingSession() {
            if (this.recordedUrl) {
                try { URL.revokeObjectURL(this.recordedUrl); } catch (e) {}
            }
            this.recordedUrl = '';
            this.lastAudioBlob = null;
            this.aiSpeakingCritique = null;
            this.recordElapsedSec = 0;
            this.micRmsPeak = 0;
            this.lastSpeakingEval = null;
            this.spokenTranscript = '';
            this.showSample = false;
            this.roleplayTurnIdx = 0;
            this.roleplayHistory = [];
            this.roleplayChecklist = {};
            this.roleplayDraft = '';
        }

        setMode(mode) {
            this.cancelPrepTimer();
            this._stopExamTimer();
            this._stopToeicFullTimer();
            this.toeicFullExam = null;
            this.stopRecording(true);
            this.mode = mode === 'speaking' ? 'speaking' : 'writing';
            if (this.mode === 'speaking' && this.level === 'IELTS') {
                this.level = 'B2';
                const s = SPEAKING_PROMPTS.find(p => p.level === 'B2');
                if (s) this.selectedSpeakingId = s.id;
            }
            if (this.level === 'TOEIC') {
                if (!TOEIC_WRITING_PROMPTS.some(p => p.id === this.selectedWritingId)) {
                    this.selectedWritingId = TOEIC_WRITING_PROMPTS[0].id;
                }
                if (!TOEIC_SPEAKING_PROMPTS.some(p => p.id === this.selectedSpeakingId)) {
                    this.selectedSpeakingId = TOEIC_SPEAKING_PROMPTS[0].id;
                }
            }
            this.statusMessage = '';
            this.render();
        }

        setLevel(level) {
            const validSpecial = level === 'TOEIC' || (this.mode === 'writing' && level === 'IELTS');
            if (!LEVELS.includes(level) && !validSpecial) return;
            this.cancelPrepTimer();
            this._stopExamTimer();
            this._stopToeicFullTimer();
            this.toeicFullExam = null;
            this.stopRecording(true);
            this.level = level;
            this.customTranscriptTrack = null;
            if (level === 'IELTS') {
                this._ensureIeltsBankLoaded();
                const pool = this._getIeltsWritingPool();
                if (pool.length) {
                    this.selectedWritingId = pool[0].id;
                    this._syncExamTimerForPrompt(pool[0]);
                }
            } else if (level === 'TOEIC') {
                this.selectedWritingId = TOEIC_WRITING_PROMPTS[0].id;
                this.selectedSpeakingId = TOEIC_SPEAKING_PROMPTS[0].id;
                this._syncExamTimerForPrompt(this.mode === 'writing' ? TOEIC_WRITING_PROMPTS[0] : null);
            } else {
                this._syncExamTimerForPrompt(null);
                const w = WRITING_PROMPTS.find(p => p.level === level);
                if (w) this.selectedWritingId = w.id;
                const s = SPEAKING_PROMPTS.find(p => p.level === level);
                if (s) this.selectedSpeakingId = s.id;
            }
            this.lastEvaluation = null;
            this.activeAnnotationIdx = null;
            this.semanticAudit = null;
            this.aiWritingCritique = null;
            this._resetSpeakingSession();
            this.statusMessage = '';
            this.render();
        }

        _buildToeicFullQueue(mode) {
            if (mode === 'speaking') {
                const q12 = TOEIC_SPEAKING_PROMPTS.filter(p => String(p.topic || '').startsWith('Q1–2')).slice(0, 2);
                const q34 = TOEIC_SPEAKING_PROMPTS.filter(p => String(p.topic || '').startsWith('Q3–4')).slice(0, 2);
                const q57 = TOEIC_SPEAKING_PROMPTS.filter(p => String(p.topic || '').startsWith('Q5–7')).slice(0, 3);
                const q810 = TOEIC_SPEAKING_PROMPTS.filter(p => String(p.topic || '').startsWith('Q8–10')).slice(0, 3);
                const q11 = TOEIC_SPEAKING_PROMPTS.filter(p => String(p.topic || '').startsWith('Q11')).slice(0, 1);
                return [...q12, ...q34, ...q57, ...q810, ...q11].map(p => p.id);
            }
            const q15 = TOEIC_WRITING_PROMPTS.filter(p => String(p.category || p.topic || '').startsWith('Q1–5')).slice(0, 5);
            const q67 = TOEIC_WRITING_PROMPTS.filter(p => String(p.category || p.topic || '').startsWith('Q6–7')).slice(0, 2);
            const q8 = TOEIC_WRITING_PROMPTS.filter(p => String(p.category || p.topic || '').startsWith('Q8')).slice(0, 1);
            return [...q15, ...q67, ...q8].map(p => p.id);
        }

        _stopToeicFullTimer() {
            if (this.toeicFullExam && this.toeicFullExam.timerId) {
                clearInterval(this.toeicFullExam.timerId);
                this.toeicFullExam.timerId = null;
            }
        }

        _formatClock(sec) {
            const s = Math.max(0, Number(sec) || 0);
            const mm = String(Math.floor(s / 60)).padStart(2, '0');
            const ss = String(s % 60).padStart(2, '0');
            return `${mm}:${ss}`;
        }

        startToeicFullExam(mode = 'writing') {
            const targetMode = mode === 'speaking' ? 'speaking' : 'writing';
            this.cancelPrepTimer();
            this._stopExamTimer();
            this._stopToeicFullTimer();
            this.stopRecording(true);
            this.level = 'TOEIC';
            this.mode = targetMode;
            const queue = this._buildToeicFullQueue(targetMode);
            if (!queue.length) return;
            const totalSec = targetMode === 'speaking' ? 20 * 60 : 60 * 60;
            this.toeicFullExam = {
                mode: targetMode,
                queue,
                index: 0,
                remainingSec: totalSec,
                timerId: null,
                responses: {},
                scores: {},
                finished: false,
                summary: null
            };
            if (targetMode === 'writing') {
                this.selectedWritingId = queue[0];
                this.lastEvaluation = null;
                this.aiWritingCritique = null;
            } else {
                this.selectedSpeakingId = queue[0];
                this._resetSpeakingSession();
            }
            this.toeicFullExam.timerId = setInterval(() => {
                if (!this.toeicFullExam || this.toeicFullExam.finished) {
                    this._stopToeicFullTimer();
                    return;
                }
                this.toeicFullExam.remainingSec = Math.max(0, this.toeicFullExam.remainingSec - 1);
                const el = document.getElementById('swwFullExamTimer');
                if (el) el.textContent = this._formatClock(this.toeicFullExam.remainingSec);
                if (this.toeicFullExam.remainingSec <= 0) {
                    this.finishToeicFullExam();
                }
            }, 1000);
            this.statusMessage = targetMode === 'speaking'
                ? 'Đã bắt đầu Full TOEIC Speaking (11 câu · 20 phút). Trả lời từng câu rồi bấm Tiếp theo.'
                : 'Đã bắt đầu Full TOEIC Writing (8 câu · 60 phút). Hoàn thành từng câu rồi bấm Tiếp theo.';
            this.render();
        }

        _snapshotCurrentFullExamItem() {
            const fe = this.toeicFullExam;
            if (!fe || fe.finished) return;
            const curId = fe.queue[fe.index];
            if (!curId) return;
            if (fe.mode === 'writing') {
                const area = document.getElementById('swwWritingArea');
                const text = String(area ? area.value : (this.drafts[curId] || '')).trim();
                this.drafts[curId] = area ? area.value : (this.drafts[curId] || '');
                fe.responses[curId] = text;
                const prompt = TOEIC_WRITING_PROMPTS.find(p => p.id === curId);
                if (prompt && text) {
                    const ev = this.evaluateWritingText(text, prompt);
                    fe.scores[curId] = Number(ev?.total || 0);
                } else {
                    fe.scores[curId] = 0;
                }
            } else {
                const inp = document.getElementById('swwSpokenInput');
                const spoken = String(inp ? inp.value : (this.spokenTranscript || '')).trim();
                fe.responses[curId] = spoken;
                const prompt = TOEIC_SPEAKING_PROMPTS.find(p => p.id === curId);
                if (prompt && spoken && window.LocalWritingSpeakingGrader && typeof window.LocalWritingSpeakingGrader.gradeSpeaking === 'function') {
                    const se = window.LocalWritingSpeakingGrader.gradeSpeaking(spoken, prompt, { elapsedSec: Number(this.recordElapsedSec || 15) });
                    fe.scores[curId] = Number(se?.total || 0);
                } else {
                    fe.scores[curId] = 0;
                }
            }
        }

        nextToeicFullExamQuestion() {
            const fe = this.toeicFullExam;
            if (!fe || fe.finished) return;
            this._snapshotCurrentFullExamItem();
            if (fe.index >= fe.queue.length - 1) {
                return this.finishToeicFullExam();
            }
            fe.index += 1;
            const nextId = fe.queue[fe.index];
            if (fe.mode === 'writing') {
                this.selectedWritingId = nextId;
                this.lastEvaluation = null;
                this.aiWritingCritique = null;
            } else {
                this.selectedSpeakingId = nextId;
                this._resetSpeakingSession();
                this.spokenTranscript = fe.responses[nextId] || '';
            }
            this.render();
        }

        prevToeicFullExamQuestion() {
            const fe = this.toeicFullExam;
            if (!fe || fe.finished || fe.index <= 0) return;
            this._snapshotCurrentFullExamItem();
            fe.index -= 1;
            const prevId = fe.queue[fe.index];
            if (fe.mode === 'writing') {
                this.selectedWritingId = prevId;
                this.lastEvaluation = null;
                this.aiWritingCritique = null;
            } else {
                this.selectedSpeakingId = prevId;
                this._resetSpeakingSession();
                this.spokenTranscript = fe.responses[prevId] || '';
            }
            this.render();
        }

        finishToeicFullExam() {
            const fe = this.toeicFullExam;
            if (!fe) return;
            this._snapshotCurrentFullExamItem();
            this._stopToeicFullTimer();
            const perQuestion = fe.queue.map((id, idx) => {
                const prompt = fe.mode === 'writing'
                    ? TOEIC_WRITING_PROMPTS.find(p => p.id === id)
                    : TOEIC_SPEAKING_PROMPTS.find(p => p.id === id);
                const resp = String(fe.responses[id] || '').trim();
                let score = Number(fe.scores[id] || 0);
                if (resp && score === 0) {
                    if (fe.mode === 'writing' && prompt) {
                        score = Number(this.evaluateWritingText(resp, prompt)?.total || 0);
                    } else if (fe.mode === 'speaking' && prompt && window.LocalWritingSpeakingGrader?.gradeSpeaking) {
                        score = Number(window.LocalWritingSpeakingGrader.gradeSpeaking(resp, prompt, { elapsedSec: 15 })?.total || 0);
                    }
                }
                return {
                    num: idx + 1,
                    id,
                    title: prompt?.title || id,
                    topic: prompt?.topic || prompt?.category || '',
                    answered: Boolean(resp),
                    score100: score
                };
            });
            const avg100 = Math.round(perQuestion.reduce((s, q) => s + q.score100, 0) / Math.max(1, perQuestion.length));
            const scaled200 = this._toToeic200Scale(avg100);
            this._recordToeicSwScore(fe.mode, scaled200);
            fe.finished = true;
            fe.summary = {
                scaled200,
                avg100,
                answeredCount: perQuestion.filter(q => q.answered).length,
                totalQuestions: perQuestion.length,
                perQuestion
            };
            this.statusMessage = `Hoàn thành Full TOEIC ${fe.mode === 'speaking' ? 'Speaking' : 'Writing'}: ~${scaled200}/200 điểm!`;
            this.render();
            return fe.summary;
        }

        exitToeicFullExam() {
            this._stopToeicFullTimer();
            this.toeicFullExam = null;
            this.render();
        }

        async requestAiWritingCritique() {
            const prompt = this.getActiveWritingPrompt();
            const area = document.getElementById('swwWritingArea');
            const text = String(area ? area.value : (this.drafts[prompt?.id] || '')).trim();
            if (!prompt || !text) {
                this.statusMessage = 'Hãy viết bài trước khi yêu cầu AI chấm sâu.';
                this.render();
                return null;
            }
            const localEval = this.lastEvaluation || this.evaluateWritingText(text, prompt);
            this.aiWritingCritique = { loading: true, engine: 'Đang chấm...' };
            this.render();
            try {
                const headers = { 'Content-Type': 'application/json' };
                const token = localStorage.getItem('study_auth_token') || '';
                if (token) headers.Authorization = `Bearer ${token}`;
                const res = await fetch('/api/ai/grade-writing', {
                    method: 'POST',
                    headers,
                    body: JSON.stringify({
                        text,
                        promptTitle: prompt.title,
                        level: prompt.level,
                        minWords: prompt.minWords,
                        keywords: prompt.keywords,
                        localEval
                    })
                });
                const data = await res.json();
                this.aiWritingCritique = {
                    loading: false,
                    engine: data?.engine || 'local-rubric',
                    feedback: data?.feedback || data?.error || 'Không có phản hồi.'
                };
            } catch (e) {
                this.aiWritingCritique = {
                    loading: false,
                    engine: 'offline',
                    feedback: 'Không kết nối được máy chủ chấm bài — hãy tham khảo điểm Rubric cục bộ ở trên.'
                };
            }
            this.render();
            return this.aiWritingCritique;
        }

        async requestAiSpeakingCritique() {
            const prompt = this.getActiveSpeakingPrompt();
            const inp = document.getElementById('swwSpokenInput');
            const transcript = String(inp ? inp.value : (this.spokenTranscript || '')).trim();
            if (!prompt || (!transcript && !this.lastAudioBlob)) {
                this.statusMessage = 'Hãy thu âm hoặc nhập câu bạn đã nói trước khi chấm sâu AI.';
                this.render();
                return null;
            }
            this.aiSpeakingCritique = { loading: true, engine: 'Đang chấm...' };
            this.render();

            let audioBase64 = '';
            let audioMime = 'audio/webm';
            if (this.lastAudioBlob && this.lastAudioBlob.size > 0 && this.lastAudioBlob.size <= 2500000) {
                audioMime = this.lastAudioBlob.type || 'audio/webm';
                audioBase64 = await new Promise(resolve => {
                    const reader = new FileReader();
                    reader.onload = () => resolve(String(reader.result || ''));
                    reader.onerror = () => resolve('');
                    reader.readAsDataURL(this.lastAudioBlob);
                });
            }

            try {
                const headers = { 'Content-Type': 'application/json' };
                const token = localStorage.getItem('study_auth_token') || '';
                if (token) headers.Authorization = `Bearer ${token}`;
                const res = await fetch('/api/ai/grade-speaking', {
                    method: 'POST',
                    headers,
                    body: JSON.stringify({
                        transcript,
                        audioBase64,
                        audioMime,
                        promptTitle: prompt.title,
                        promptInstruction: prompt.situation || prompt.text || '',
                        level: prompt.level,
                        localEval: this.lastSpeakingEval
                    })
                });
                const data = await res.json();
                this.aiSpeakingCritique = {
                    loading: false,
                    engine: data?.engine || 'local-rubric',
                    feedback: data?.feedback || data?.error || 'Không có phản hồi.'
                };
            } catch (e) {
                this.aiSpeakingCritique = {
                    loading: false,
                    engine: 'offline',
                    feedback: 'Không kết nối được máy chủ chấm nói — hãy dùng bộ chấm phát âm cục bộ ở trên.'
                };
            }
            this.render();
            return this.aiSpeakingCritique;
        }

        selectPrompt(id) {
            this.cancelPrepTimer();
            this.stopRecording(true);
            if (this.mode === 'writing') {
                this.selectedWritingId = id;
                this.lastEvaluation = null;
                this.activeAnnotationIdx = null;
                this.semanticAudit = null;
                this.aiWritingCritique = null;
                this.showSample = false;
                const p = this.getActiveWritingPrompt();
                this._syncExamTimerForPrompt(p);
            } else {
                this.customTranscriptTrack = null;
                this.selectedSpeakingId = id;
                this._resetSpeakingSession();
            }
            this.statusMessage = '';
            this.render();
        }

        getActiveWritingPrompt() {
            const ieltsPool = this._getIeltsWritingPool();
            if (this.level === 'IELTS') {
                const match = ieltsPool.find(p => p.id === this.selectedWritingId) || ieltsPool[0];
                if (match) return match;
                return {
                    id: 'ielts_loading',
                    level: 'IELTS',
                    taskType: 'task2',
                    timeMinutes: 40,
                    minWords: 250,
                    targetMaxWords: 340,
                    category: 'Kho đề IELTS',
                    title: 'Đang tải kho đề IELTS Task 1 & Task 2...',
                    instruction: 'Hệ thống đang nạp 14 đề thi IELTS Task 1 (SVG) & Task 2 chuẩn...',
                    keywords: ['overall', 'however'],
                    sample: ''
                };
            }
            if (this.level === 'TOEIC') {
                return TOEIC_WRITING_PROMPTS.find(p => p.id === this.selectedWritingId) || TOEIC_WRITING_PROMPTS[0];
            }
            return WRITING_PROMPTS.find(p => p.id === this.selectedWritingId) || WRITING_PROMPTS.find(p => p.level === this.level) || WRITING_PROMPTS[0];
        }

        getActiveSpeakingPrompt() {
            if (this.customTranscriptTrack && Array.isArray(this.customTranscriptTrack.transcript)) {
                return {
                    id: `custom_${this.customTranscriptTrack.key || 'cefr'}`,
                    level: this.customTranscriptTrack.level || this.level,
                    topic: this.customTranscriptTrack.category || 'Học thuật CEFR',
                    title: this.customTranscriptTrack.title || 'Bài shadowing học thuật',
                    ipaNotes: (this.customTranscriptTrack.keywords || []).slice(0, 4),
                    lines: this.customTranscriptTrack.transcript,
                    tip: 'Đọc từng câu bằng Micro thật của bạn rồi nghe lại để kiểm tra ngắt nghỉ và trọng âm (0% giọng AI).',
                    audioUrl: this.customTranscriptTrack.audioUrl || ''
                };
            }
            if (this.level === 'TOEIC') {
                return TOEIC_SPEAKING_PROMPTS.find(p => p.id === this.selectedSpeakingId) || TOEIC_SPEAKING_PROMPTS[0];
            }
            return SPEAKING_PROMPTS.find(p => p.id === this.selectedSpeakingId) || SPEAKING_PROMPTS.find(p => p.level === this.level) || SPEAKING_PROMPTS[0];
        }

        evaluateWritingText(text, prompt) {
            if (window.LocalWritingSpeakingGrader && typeof window.LocalWritingSpeakingGrader.gradeWriting === 'function') {
                return window.LocalWritingSpeakingGrader.gradeWriting(text, prompt);
            }
            const raw = String(text || '').trim();
            return { total: 0, passed: false, wordCount: raw ? raw.split(/\s+/).length : 0, lengthScore: 0, keywordScore: 0, cohesionScore: 0, mechanicsScore: 0, diagnostics: [], matchedKeywords: [], missingKeywords: [], usedConnectors: [], feedback: '' };
        }

        handleWritingInput(value) {
            const prompt = this.getActiveWritingPrompt();
            this.drafts[prompt.id] = value;
            this.activeAnnotationIdx = null;
            this._saveDoneMap('cefr_sww_drafts_v1', this.drafts);
            const counterEl = document.getElementById('swwWordCounter');
            if (counterEl) {
                const count = String(value || '').trim() ? String(value || '').trim().split(/\s+/).filter(Boolean).length : 0;
                counterEl.textContent = `${count} / tối thiểu ${prompt.minWords} từ`;
            }
        }

        _toToeic200Scale(score100) {
            return Math.min(200, Math.max(0, Math.round((Number(score100) || 0) * 2 / 10) * 10));
        }

        _matchesToeicRequiredWord(text, word) {
            const w = String(word || '').trim().toLowerCase();
            if (!w) return false;
            const escW = w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            if (new RegExp(`\\b${escW}(?:s|es|ed|ing)?\\b`, 'i').test(text)) return true;
            if (w.endsWith('f') && new RegExp(`\\b${w.slice(0, -1)}ves\\b`, 'i').test(text)) return true;
            if (w.endsWith('fe') && new RegExp(`\\b${w.slice(0, -2)}ves\\b`, 'i').test(text)) return true;
            if (w.endsWith('y') && !/[aeiou]y$/.test(w) && new RegExp(`\\b${w.slice(0, -1)}ie[sd]\\b`, 'i').test(text)) return true;
            return false;
        }

        _decorateToeicWritingResult(result, prompt, rawText) {
            if (!result || !prompt || prompt.level !== 'TOEIC') return result;
            const text = String(rawText || result.rawText || '');
            if (Array.isArray(prompt.requiredWords) && prompt.requiredWords.length) {
                const required = prompt.requiredWords.slice();
                const matched = required.filter(w => this._matchesToeicRequiredWord(text, w));
                const missing = required.filter(w => !matched.includes(w));
                result.toeicRequiredCheck = { required, matched, missing };
                if (missing.length > 0) {
                    result.total = Math.min(Number(result.total) || 0, 55);
                    result.passed = false;
                    const note = `⚠️ Thiếu từ khóa bắt buộc (Q1–5): ${missing.join(', ')}. `;
                    if (!String(result.feedback || '').startsWith('⚠️ Thiếu từ khóa bắt buộc')) {
                        result.feedback = note + String(result.feedback || '');
                    }
                }
            }
            result.toeicScaled = this._toToeic200Scale(result.total);
            return result;
        }

        _recordToeicSwScore(skill, scaled200) {
            if (!Number.isFinite(scaled200)) return;
            try {
                const eng = typeof window !== 'undefined' ? window.PersonalizedRoadmapEngine : null;
                const key = eng && typeof eng._scopedKey === 'function' ? eng._scopedKey('toeic_sw_scores_v1') : 'toeic_sw_scores_v1';
                const prev = JSON.parse(localStorage.getItem(key) || '{}') || {};
                const field = skill === 'speaking' ? 'speakingBest' : 'writingBest';
                const prevVal = Number.isFinite(Number(prev[field])) ? Number(prev[field]) : 0;
                if (scaled200 >= prevVal) {
                    prev[field] = scaled200;
                    prev.updatedAt = Date.now();
                    localStorage.setItem(key, JSON.stringify(prev));
                    if (eng && typeof eng.renderRoadmapView === 'function') {
                        eng.renderRoadmapView();
                    }
                }
            } catch (e) {}
        }

        _applyEvaluationResult(result, prompt, { recordHistory = true } = {}) {
            this._decorateToeicWritingResult(result, prompt, this.drafts[prompt?.id] || '');
            this.lastEvaluation = result;
            if (recordHistory) {
                this._recordAttempt('writing', prompt.id, result.total, (result.diagnostics || []).map(d => d.msg));
                if (prompt && prompt.level === 'IELTS' && result && result.ielts) {
                    this._recordIeltsAttempt(prompt, result);
                }
            } else if (prompt && prompt.level === 'IELTS' && result && result.ielts) {
                this._updateLatestIeltsAttempt(prompt, result);
            }
            this.aiWritingCritique = {
                loading: false,
                engine: result.engine || 'Local Grammar & Rubric Engine (0% API)',
                feedback: result.feedback || ''
            };

            if (prompt && prompt.level === 'TOEIC' && Number.isFinite(result.toeicScaled)) {
                this._recordToeicSwScore('writing', result.toeicScaled);
            }

            if (result.passed) {
                const arr = new Set(Array.isArray(this.writingDone[prompt.level]) ? this.writingDone[prompt.level] : []);
                arr.add(prompt.id);
                this.writingDone[prompt.level] = Array.from(arr);
                this._saveDoneMap('cefr_writing_done_v1', this.writingDone);
                this._notifySync();
                const toeicNote = (prompt.level === 'TOEIC' && Number.isFinite(result.toeicScaled)) ? ` · TOEIC Writing ~${result.toeicScaled}/200` : '';
                this.statusMessage = `Đạt ${result.total}/100 điểm Rubric (${prompt.level})${toeicNote} — Đã ghi nhận tín chỉ Luyện Viết!`;
                if (window.PersonalizedRoadmapEngine && typeof window.PersonalizedRoadmapEngine.syncCefrCredits === 'function') {
                    window.PersonalizedRoadmapEngine.syncCefrCredits();
                }
            } else {
                const toeicNote = (prompt.level === 'TOEIC' && Number.isFinite(result.toeicScaled)) ? ` (TOEIC Writing ~${result.toeicScaled}/200)` : '';
                this.statusMessage = `Đạt ${result.total}/100 điểm${toeicNote} — Bổ sung thêm độ dài (≥ ${prompt.minWords} từ), từ khóa bắt buộc hoặc sửa lỗi ngữ pháp để qua mức 65 điểm.`;
            }
        }

        submitWriting(ev) {
            if (ev) ev.preventDefault();
            const prompt = this.getActiveWritingPrompt();
            const area = document.getElementById('swwWritingArea');
            const text = area ? area.value : (this.drafts[prompt.id] || '');
            this.drafts[prompt.id] = text;
            this.activeAnnotationIdx = null;
            this.semanticAudit = null;
            this._saveDoneMap('cefr_sww_drafts_v1', this.drafts);

            if (!text.trim()) {
                this.statusMessage = 'Hãy viết ít nhất vài câu tiếng Anh trước khi chấm Rubric.';
                this.lastEvaluation = null;
                this.aiWritingCritique = null;
                this.render();
                const restored = document.getElementById('swwWritingArea');
                if (restored) restored.focus();
                return;
            }

            const result = this.evaluateWritingText(text, prompt);
            this._applyEvaluationResult(result, prompt, { recordHistory: true });
            this.render();

            if (typeof window !== 'undefined' && window.HarperWasmClient) {
                this._runHarperPass(text, prompt);
            } else {
                this._ensureWritingNlpLoaded();
            }
        }

        async runDeepSemanticCheck() {
            const prompt = this.getActiveWritingPrompt();
            const curText = String((prompt && this.drafts[prompt.id]) || '').trim();
            if (!prompt || !curText) return null;
            const paragraphs = curText.split(/\r?\n+/).map(p => p.trim()).filter(p => p.length >= 20);
            const grader = typeof window !== 'undefined' ? window.LocalWritingSpeakingGrader : null;

            this.semanticAudit = { loading: true, progress: 0, message: 'Đang nạp Transformers.js ONNX (0% API)...' };
            this.render();

            let res = null;
            const toolkit = typeof window !== 'undefined' ? window.DocumentToolkit : null;
            if (toolkit && typeof toolkit.ensureSemanticGrader === 'function') {
                try {
                    const aligner = await toolkit.ensureSemanticGrader();
                    if (aligner && typeof aligner.analyzeTopicAlignment === 'function') {
                        res = await aligner.analyzeTopicAlignment(
                            `${prompt.title}. ${prompt.instruction}`,
                            curText,
                            paragraphs,
                            pct => {
                                if (this.semanticAudit && this.semanticAudit.loading) {
                                    this.semanticAudit.progress = pct;
                                    const bar = document.getElementById('swwSemanticProgressText');
                                    if (bar) bar.textContent = `Đang tải mô hình ONNX all-MiniLM-L6-v2 (~23 MB): ${pct}%`;
                                }
                            }
                        );
                    }
                } catch (err) {
                    res = null;
                }
            }

            if (!res && grader && typeof grader.analyzeTopicAlignmentFallback === 'function') {
                res = grader.analyzeTopicAlignmentFallback(prompt, curText);
                res.fallbackNotice = 'Không tải được ONNX CDN — đã dùng đối chiếu ngữ nghĩa gốc từ cục bộ (0% API).';
            }

            const activeNow = this.getActiveWritingPrompt();
            if (!activeNow || activeNow.id !== prompt.id) return null;

            this.semanticAudit = Object.assign({ loading: false }, res || {
                engine: 'Offline Check',
                usedOnnx: false,
                overallScore: 0,
                paragraphScores: []
            });
            if (this.lastEvaluation && typeof this.evaluateWritingText === 'function' && res) {
                const updated = grader && typeof grader.gradeWriting === 'function'
                    ? grader.gradeWriting(curText, prompt, { semanticAudit: this.semanticAudit })
                    : null;
                if (updated) {
                    if (this.lastEvaluation.annotations && this.lastEvaluation.harperUsed) {
                        updated.annotations = this.lastEvaluation.annotations;
                        updated.harperUsed = true;
                        updated.harperLintCount = this.lastEvaluation.harperLintCount;
                    }
                    this._applyEvaluationResult(updated, prompt, { recordHistory: false });
                }
            }
            this.render();
            return this.semanticAudit;
        }

        selectAnnotation(idx) {
            const annos = this.lastEvaluation && Array.isArray(this.lastEvaluation.annotations) ? this.lastEvaluation.annotations : [];
            if (!annos[idx]) {
                this.activeAnnotationIdx = null;
            } else {
                this.activeAnnotationIdx = this.activeAnnotationIdx === idx ? null : idx;
            }
            this.render();
        }

        applyAnnotationFix(idx, fixIdx = 0) {
            const prompt = this.getActiveWritingPrompt();
            const ev = this.lastEvaluation;
            const anno = ev && Array.isArray(ev.annotations) ? ev.annotations[idx] : null;
            const opt = anno && Array.isArray(anno.fixOptions) ? anno.fixOptions[fixIdx] : null;
            if (!prompt || !anno || !opt) return;

            const curText = String(this.drafts[prompt.id] || '');
            if (curText.slice(anno.start, anno.end) !== anno.problemText) {
                this.activeAnnotationIdx = null;
                this.render();
                return;
            }

            const nextText = curText.slice(0, anno.start) + String(opt.replacement ?? '') + curText.slice(anno.end);
            this.drafts[prompt.id] = nextText;
            this._saveDoneMap('cefr_sww_drafts_v1', this.drafts);
            this.activeAnnotationIdx = null;
            this.semanticAudit = null;

            const nextRes = this.evaluateWritingText(nextText, prompt);
            this._applyEvaluationResult(nextRes, prompt, { recordHistory: false });
            this.render();

            if (typeof window !== 'undefined' && window.HarperWasmClient) {
                this._runHarperPass(nextText, prompt);
            }
        }

        applySentenceUpgrade(upIdx) {
            const prompt = this.getActiveWritingPrompt();
            const ev = this.lastEvaluation;
            const list = ev && ev.ielts && Array.isArray(ev.ielts.sentenceUpgrades) ? ev.ielts.sentenceUpgrades : [];
            const item = list[upIdx];
            if (!prompt || !item || !item.original || !item.upgraded) return;

            const curText = String(this.drafts[prompt.id] || '');
            const idx = curText.indexOf(item.original);
            if (idx < 0) return;

            const nextText = curText.slice(0, idx) + item.upgraded + curText.slice(idx + item.original.length);
            this.drafts[prompt.id] = nextText;
            this._saveDoneMap('cefr_sww_drafts_v1', this.drafts);
            this.activeAnnotationIdx = null;
            this.semanticAudit = null;

            const nextRes = this.evaluateWritingText(nextText, prompt);
            this._applyEvaluationResult(nextRes, prompt, { recordHistory: false });
            this.render();

            if (typeof window !== 'undefined' && window.HarperWasmClient) {
                this._runHarperPass(nextText, prompt);
            }
        }

        toggleSample() {
            this.showSample = !this.showSample;
            this.render();
        }

        toggleRoleplayChecklist(cueIdx) {
            const prompt = this.getActiveSpeakingPrompt();
            if (!prompt) return;
            const key = `${prompt.id}_${this.roleplayTurnIdx}`;
            if (!this.roleplayChecklist[key] || typeof this.roleplayChecklist[key] !== 'object') {
                this.roleplayChecklist[key] = {};
            }
            this.roleplayChecklist[key][cueIdx] = !this.roleplayChecklist[key][cueIdx];
            this.render();
        }

        resetRoleplaySession() {
            this.cancelPrepTimer();
            this.stopRecording(true);
            this._resetSpeakingSession();
            this.statusMessage = 'Đã làm mới hội thoại — bắt đầu lại từ Lượt 1.';
            this.render();
        }

        submitRoleplayTurn(rawText, elapsedSec = 0) {
            const prompt = this.getActiveSpeakingPrompt();
            if (!prompt || prompt.mode !== 'roleplay' || !Array.isArray(prompt.turns)) return null;
            const turns = prompt.turns;
            if (this.roleplayTurnIdx >= turns.length) {
                this.statusMessage = 'Bạn đã hoàn tất toàn bộ lượt hội thoại. Bấm "Luyện lại hội thoại" nếu muốn thử nhánh trả lời khác.';
                this.render();
                return null;
            }
            const turn = turns[this.roleplayTurnIdx];
            const caps = this.getSpeechCapabilities();
            const spoken = String(rawText !== undefined ? rawText : (this.spokenTranscript || this.roleplayDraft || '')).trim();
            const hasValidMic = !!(this.recordedUrl && this.recordElapsedSec >= 6 && (this.micRmsPeak === 0 || this.micRmsPeak >= 0.012));

            if (!spoken && !(!caps.hasSpeechRec && hasValidMic)) {
                this.statusMessage = 'Hãy thu âm qua Micro hoặc gõ/dán câu trả lời tiếng Anh cho lượt này trước khi gửi.';
                this.render();
                return null;
            }

            let evalRes;
            if (!spoken && !caps.hasSpeechRec && hasValidMic) {
                const def = (turn.defaultBranch && typeof turn.defaultBranch === 'object') ? turn.defaultBranch : {};
                evalRes = {
                    engine: 'Safari Real-Mic Fallback (0% AI Voice)',
                    mode: 'roleplay',
                    total: 72,
                    passed: true,
                    spoken: `(Bản thu Micro thật ${this.recordElapsedSec}s — tự rà ý trình duyệt không SpeechRecognition)`,
                    wpm: 0,
                    accuracyScore: 28,
                    completenessScore: 28,
                    fluencyScore: 16,
                    hits: 0,
                    nears: 0,
                    totalTarget: Math.max(1, (turn.targetKeywords || []).length),
                    wordTokens: [],
                    missedEndings: [],
                    numberSwaps: [],
                    missedWords: [],
                    branchId: 'mic_fallback',
                    branchLabel: 'Xác thực qua Micro thật',
                    branchMatched: false,
                    matchedTriggers: [],
                    partnerReply: String(def.partnerReply || 'Thank you! Let us continue to the next point.').trim(),
                    followUpHint: String(def.followUpHint || '').trim()
                };
            } else {
                const acoustic = this.micStats && this.micStats.samples >= 3 ? { ...this.micStats } : null;
                evalRes = (window.LocalWritingSpeakingGrader && typeof window.LocalWritingSpeakingGrader.gradeRoleplayTurn === 'function')
                    ? window.LocalWritingSpeakingGrader.gradeRoleplayTurn(spoken, turn, { elapsedSec: Number(elapsedSec || this.recordElapsedSec || 0), acousticStats: acoustic })
                    : { mode: 'roleplay', total: 0, passed: false, spoken, wpm: 0, accuracyScore: 0, completenessScore: 0, fluencyScore: 0, hits: 0, totalTarget: 1, wordTokens: [], missedWords: [], missedEndings: [], numberSwaps: [], partnerReply: 'Got it, please continue.', followUpHint: '', branchId: 'default', branchLabel: '', branchMatched: false, matchedTriggers: [], feedback: '' };
            }
            this.micStats = null;

            if (spoken && evalRes.total < 45 && !hasValidMic) {
                this.lastSpeakingEval = evalRes;
                this.spokenTranscript = spoken;
                this.roleplayDraft = spoken;
                this.statusMessage = `Lượt ${this.roleplayTurnIdx + 1} mới đạt ${evalRes.total}/100 — cần trả lời đầy đủ hơn (ít nhất ~${turn.minWords || 10} từ và lồng từ khóa gợi ý) để đối tác tiếp tục hội thoại.`;
                this.render();
                return evalRes;
            }

            this.roleplayHistory.push({
                turnIdx: this.roleplayTurnIdx,
                partnerLine: turn.partnerLine,
                userText: spoken || evalRes.spoken,
                evalRes,
                partnerReply: evalRes.partnerReply,
                followUpHint: evalRes.followUpHint
            });

            // Reset turn-level scratch buffers so the learner answers the next turn fresh
            this.spokenTranscript = '';
            this.roleplayDraft = '';
            this.showSample = false;
            if (this.recordedUrl) {
                try { URL.revokeObjectURL(this.recordedUrl); } catch (e) {}
            }
            this.recordedUrl = '';
            this.lastAudioBlob = null;
            this.aiSpeakingCritique = null;
            this.recordElapsedSec = 0;
            this.micRmsPeak = 0;

            this.roleplayTurnIdx += 1;

            if (this.roleplayTurnIdx >= turns.length) {
                const count = Math.max(1, this.roleplayHistory.length);
                const avgScore = Math.round(this.roleplayHistory.reduce((s, h) => s + Number(h.evalRes?.total || 0), 0) / count);
                const passedTurns = this.roleplayHistory.filter(h => (h.evalRes?.total || 0) >= 60).length;
                const sessionPassed = avgScore >= 65 || passedTurns >= Math.ceil(turns.length * 0.67);

                const allTokens = [];
                let totalHits = 0;
                let totalTarget = 0;
                this.roleplayHistory.forEach(h => {
                    if (Array.isArray(h.evalRes?.wordTokens)) allTokens.push(...h.evalRes.wordTokens);
                    totalHits += Number(h.evalRes?.hits || 0);
                    totalTarget += Number(h.evalRes?.totalTarget || 0);
                });

                this.lastSpeakingEval = {
                    ...evalRes,
                    mode: 'roleplay',
                    total: avgScore,
                    passed: sessionPassed,
                    accuracyScore: Math.round(this.roleplayHistory.reduce((s, h) => s + Number(h.evalRes?.accuracyScore || 0), 0) / count),
                    completenessScore: Math.round(this.roleplayHistory.reduce((s, h) => s + Number(h.evalRes?.completenessScore || 0), 0) / count),
                    fluencyScore: Math.round(this.roleplayHistory.reduce((s, h) => s + Number(h.evalRes?.fluencyScore || 0), 0) / count),
                    hits: totalHits,
                    totalTarget: Math.max(1, totalTarget),
                    wordTokens: allTokens,
                    feedback: sessionPassed
                        ? `Hoàn thành xuất sắc ${turns.length}/${turns.length} lượt hội thoại phân nhánh (${passedTurns}/${turns.length} lượt đạt chuẩn).`
                        : `Đã đi hết ${turns.length} lượt nhưng điểm trung bình (${avgScore}/100) chưa đạt 65. Hãy bấm "Luyện lại hội thoại" để dùng trọn từ khóa và trả lời rõ ý hơn.`
                };
                this._recordAttempt('speaking', prompt.id, avgScore);
                if (sessionPassed) {
                    this.markSpeakingDone(true);
                    this.statusMessage = `Hoàn tất hội thoại ${turns.length} lượt (${avgScore}/100 điểm) — Đã ghi nhận tín chỉ Luyện Nói!`;
                } else {
                    this.statusMessage = `Kết thúc hội thoại với ${avgScore}/100 điểm (cần ≥ 65 điểm hoặc đạt ${Math.ceil(turns.length * 0.67)}/${turns.length} lượt). Hãy luyện lại!`;
                }
            } else {
                this.lastSpeakingEval = evalRes;
                this.statusMessage = `Lượt ${this.roleplayTurnIdx}/${turns.length} (${evalRes.total}/100đ) — Đối tác đã phản hồi theo ý bạn! Mời trả lời Lượt ${this.roleplayTurnIdx + 1}.`;
            }

            this.render();
            return evalRes;
        }

        evaluateSpeakingTranscript(rawSpoken, elapsedSec = 0) {
            const prompt = this.getActiveSpeakingPrompt();
            if (prompt && prompt.mode === 'roleplay') {
                return this.submitRoleplayTurn(rawSpoken, elapsedSec);
            }
            const spoken = String(rawSpoken || this.spokenTranscript || '').trim();
            this.spokenTranscript = spoken;
            const acoustic = this.micStats && this.micStats.samples >= 3 ? { ...this.micStats } : null;
            const evalRes = (window.LocalWritingSpeakingGrader && typeof window.LocalWritingSpeakingGrader.gradeSpeaking === 'function')
                ? window.LocalWritingSpeakingGrader.gradeSpeaking(spoken, prompt, { elapsedSec: Number(elapsedSec || this.recordElapsedSec || 0), acousticStats: acoustic })
                : { total: 0, passed: false, spoken, wpm: 0, accuracyScore: 0, completenessScore: 0, fluencyScore: 0, hits: 0, nears: 0, totalTarget: 1, wordTokens: [], missedEndings: [], numberSwaps: [], missedWords: [], feedback: '' };
            this.micStats = null;
            if (prompt && prompt.level === 'TOEIC' && spoken) {
                evalRes.toeicScaled = this._toToeic200Scale(evalRes.total);
                this._recordToeicSwScore('speaking', evalRes.toeicScaled);
            }
            this.lastSpeakingEval = evalRes;
            if (spoken) this._recordAttempt('speaking', prompt.id, evalRes.total);
            const toeicSpNote = Number.isFinite(evalRes.toeicScaled) ? ` · TOEIC Speaking ~${evalRes.toeicScaled}/200` : '';
            if (evalRes.passed) {
                this.markSpeakingDone(true);
                const unitLabel = evalRes.mode === 'impromptu' ? 'từ khóa mục tiêu' : 'từ khớp';
                this.statusMessage = `Chuẩn ${evalRes.mode === 'impromptu' ? 'phản xạ' : 'phát âm'} ${evalRes.total}/100 (${evalRes.hits}/${evalRes.totalTarget} ${unitLabel}, ${evalRes.wpm} WPM)${toeicSpNote} — Đã đạt tín chỉ Luyện Nói!`;
            } else {
                const unitLabel = evalRes.mode === 'impromptu' ? 'từ khóa' : 'từ khớp';
                this.statusMessage = spoken
                    ? `Đạt ${evalRes.total}/100 (${evalRes.hits}/${evalRes.totalTarget} ${unitLabel}, ${evalRes.wpm} WPM)${toeicSpNote} — Bổ sung ý & từ khóa đánh dấu đỏ để vượt 65 điểm.`
                    : 'Chưa nhận được giọng nói tiếng Anh rõ ràng — Hãy nói gần Micro hoặc nhập câu bạn đọc vào ô kiểm tra bên dưới.';
            }
            this.render();
            return evalRes;
        }

        async startRecording() {
            if (this.isRecording) return;
            this.cancelPrepTimer();
            if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
                this.statusMessage = 'Trình duyệt hoặc môi trường hiện tại không có Micro thật. Nhập câu vào ô kiểm tra hoặc bấm "Đánh dấu đã luyện nói".';
                this.render();
                return;
            }
            try {
                this.mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
                this.audioChunks = [];
                this.spokenTranscript = '';
                this.micRmsPeak = 0;
                this.micStats = { samples: 0, activeSamples: 0, maxPauseSec: 0, currentPauseSec: 0, peakRms: 0 };
                try {
                    const AudioCtx = window.AudioContext || window.webkitAudioContext;
                    if (AudioCtx) {
                        this.audioCtx = new AudioCtx();
                        const src = this.audioCtx.createMediaStreamSource(this.mediaStream);
                        this.analyserNode = this.audioCtx.createAnalyser();
                        this.analyserNode.fftSize = 512;
                        src.connect(this.analyserNode);
                    }
                } catch (e) {}

                const caps = this.getSpeechCapabilities();
                const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
                if (SpeechRec) {
                    try {
                        this.recognition = new SpeechRec();
                        this.recognition.lang = 'en-US';
                        this.recognition.continuous = true;
                        this.recognition.interimResults = true;
                        let finalText = '';
                        this.recognition.onresult = (ev) => {
                            let interim = '';
                            for (let i = ev.resultIndex; i < ev.results.length; i++) {
                                const tr = ev.results[i][0]?.transcript || '';
                                if (ev.results[i].isFinal) finalText += ' ' + tr;
                                else interim += ' ' + tr;
                            }
                            this.spokenTranscript = (finalText + ' ' + interim).trim();
                            const liveEl = document.getElementById('swwLiveTranscript');
                            if (liveEl) liveEl.textContent = this.spokenTranscript || '...';
                        };
                        this.recognition.onerror = () => {};
                        this.recognition.start();
                    } catch (e) {}
                }

                this.mediaRecorder = new MediaRecorder(this.mediaStream);
                this.mediaRecorder.ondataavailable = (e) => {
                    if (e.data && e.data.size > 0) this.audioChunks.push(e.data);
                };
                this.mediaRecorder.onstop = () => {
                    if (this.recordedUrl) {
                        try { URL.revokeObjectURL(this.recordedUrl); } catch (e) {}
                    }
                    const blob = new Blob(this.audioChunks, { type: this.mediaRecorder?.mimeType || 'audio/webm' });
                    this.lastAudioBlob = blob.size > 0 ? blob : null;
                    this.recordedUrl = blob.size > 0 ? URL.createObjectURL(blob) : '';
                    const elapsed = Math.max(1, Math.floor((Date.now() - this.recordStartTs) / 1000));
                    this._cleanupStream();
                    this.isRecording = false;
                    const activePrompt = this.getActiveSpeakingPrompt();
                    if (this.spokenTranscript.trim()) {
                        if (activePrompt && activePrompt.mode === 'roleplay') {
                            this.submitRoleplayTurn(this.spokenTranscript, elapsed);
                        } else {
                            this.evaluateSpeakingTranscript(this.spokenTranscript, elapsed);
                        }
                        return;
                    }
                    this.statusMessage = this.recordedUrl
                        ? (caps.hasSpeechRec
                            ? 'Đã lưu bản thu giọng chính bạn! Bấm Play bên dưới để tự kiểm âm hoặc dán transcript vừa đọc để chấm điểm.'
                            : 'Đã lưu bản thu Micro thật! Trình duyệt này không hỗ trợ chép lời tự động — bạn có thể nghe lại, gõ/dán câu trả lời hoặc tích rà ý để tiếp tục.')
                        : 'Không thu được tín hiệu âm thanh từ Micro.';
                    this.render();
                };
                this.mediaRecorder.start();
                this.isRecording = true;
                this.recordStartTs = Date.now();
                this.recordElapsedSec = 0;
                this.statusMessage = caps.hasSpeechRec
                    ? 'Đang thu âm qua Micro... Hãy nói tiếng Anh tự nhiên và rõ ràng.'
                    : 'Đang thu âm Micro thật (chế độ Safari/không Speech-to-Text — gõ hoặc dùng Checklist sau khi dừng).';
                this.render();
                if (this.recordTimer) clearInterval(this.recordTimer);
                this.recordTimer = setInterval(() => {
                    this.recordElapsedSec = Math.floor((Date.now() - this.recordStartTs) / 1000);
                    if (this.analyserNode && this.micStats) {
                        const buf = new Uint8Array(this.analyserNode.fftSize);
                        this.analyserNode.getByteTimeDomainData(buf);
                        let sum = 0;
                        for (let i = 0; i < buf.length; i++) {
                            const v = (buf[i] - 128) / 128;
                            sum += v * v;
                        }
                        const rms = Math.sqrt(sum / buf.length);
                        this.micStats.samples++;
                        this.micStats.peakRms = Math.max(this.micStats.peakRms, rms);
                        this.micRmsPeak = this.micStats.peakRms;
                        if (rms >= 0.018) {
                            this.micStats.activeSamples++;
                            this.micStats.currentPauseSec = 0;
                        } else {
                            this.micStats.currentPauseSec += 0.4;
                            if (this.micStats.activeSamples > 0) {
                                this.micStats.maxPauseSec = Math.max(this.micStats.maxPauseSec, this.micStats.currentPauseSec);
                            }
                        }
                    }
                    const timerEl = document.getElementById('swwMicTimer');
                    if (timerEl) {
                        const mm = String(Math.floor(this.recordElapsedSec / 60)).padStart(2, '0');
                        const ss = String(this.recordElapsedSec % 60).padStart(2, '0');
                        timerEl.textContent = `${mm}:${ss}`;
                    }
                }, 400);
            } catch (err) {
                this._cleanupStream();
                this.isRecording = false;
                this.statusMessage = 'Không thể truy cập Micro (chưa cấp quyền hoặc thiếu thiết bị). Bạn vẫn có thể nhập câu vào ô kiểm tra bên dưới.';
                this.render();
            }
        }

        _cleanupStream() {
            if (this.recognition) {
                try { this.recognition.stop(); } catch (e) {}
                this.recognition = null;
            }
            if (this.recordTimer) {
                clearInterval(this.recordTimer);
                this.recordTimer = null;
            }
            this.analyserNode = null;
            if (this.audioCtx) {
                try { this.audioCtx.close(); } catch (e) {}
                this.audioCtx = null;
            }
            if (this.mediaStream) {
                try { this.mediaStream.getTracks().forEach(t => t.stop()); } catch (e) {}
                this.mediaStream = null;
            }
        }

        stopRecording(silent = false) {
            this.cancelPrepTimer();
            if (this.recognition) {
                try { this.recognition.stop(); } catch (e) {}
            }
            if (this.mediaRecorder && this.isRecording) {
                try {
                    if (silent) {
                        this.mediaRecorder.onstop = null;
                    }
                    this.mediaRecorder.stop();
                } catch (e) {}
            }
            if (silent) {
                this._cleanupStream();
                this.isRecording = false;
            }
        }

        markSpeakingDone(skipRender = false) {
            const prompt = this.getActiveSpeakingPrompt();
            if (!skipRender) {
                if (prompt && prompt.mode === 'roleplay') {
                    const totalTurns = Array.isArray(prompt.turns) ? prompt.turns.length : 3;
                    const completedAllTurns = this.roleplayTurnIdx >= totalTurns && this.roleplayHistory.length >= totalTurns;
                    if (!completedAllTurns) {
                        this.statusMessage = `🔒 Cần hoàn thành đủ ${totalTurns} lượt hội thoại phân nhánh (hiện tại ${Math.min(this.roleplayTurnIdx, totalTurns)}/${totalTurns} lượt) trước khi ghi nhận tín chỉ.`;
                        this.render();
                        return false;
                    }
                }
                const passedByGrader = !!(this.lastSpeakingEval && this.lastSpeakingEval.passed);
                const passedByRealMic = !!(this.recordedUrl && this.recordElapsedSec >= 6 && (this.micRmsPeak === 0 || this.micRmsPeak >= 0.012));
                if (!passedByGrader && !passedByRealMic) {
                    this.statusMessage = '🔒 Cần thu âm Micro thật tối thiểu 6 giây hoặc Chấm Phát Âm đạt ≥ 65/100 điểm trước khi ghi nhận tín chỉ bài nói.';
                    this.render();
                    return false;
                }
            }
            const lvl = LEVELS.includes(prompt.level) ? prompt.level : this.level;
            const arr = new Set(Array.isArray(this.speakingDone[lvl]) ? this.speakingDone[lvl] : []);
            arr.add(prompt.id);
            this.speakingDone[lvl] = Array.from(arr);
            this._saveDoneMap('cefr_speaking_done_v1', this.speakingDone);
            this.statusMessage = `Đã ghi nhận hoàn thành bài Luyện Nói ${lvl} (${prompt.topic})!`;
            if (window.PersonalizedRoadmapEngine && typeof window.PersonalizedRoadmapEngine.syncCefrCredits === 'function') {
                window.PersonalizedRoadmapEngine.syncCefrCredits();
            }
            if (!skipRender) this.render();
            return true;
        }

        handleTabKeydown(ev) {
            if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(ev.key)) return;
            ev.preventDefault();
            if (ev.key === 'Home' || ev.key === 'ArrowLeft' || ev.key === 'ArrowRight' || ev.key === 'End') {
                const next = ev.key === 'Home' ? 'writing' : ev.key === 'End' ? 'speaking' : (this.mode === 'writing' ? 'speaking' : 'writing');
                this.setMode(next);
                const btn = document.getElementById(next === 'writing' ? 'swwTabWriting' : 'swwTabSpeaking');
                if (btn) btn.focus();
            }
        }

        render() {
            const container = document.getElementById('speakingWritingContainer');
            if (!container) return;

            if (this.mode === 'writing') {
                this._ensureWritingNlpLoaded();
                if (this.level === 'IELTS') {
                    this._ensureIeltsBankLoaded();
                }
            }

            const ieltsPool = this._getIeltsWritingPool();
            const writingList = this.level === 'IELTS'
                ? ieltsPool
                : this.level === 'TOEIC'
                    ? TOEIC_WRITING_PROMPTS
                    : WRITING_PROMPTS.filter(p => p.level === this.level);
            const speakingList = this.level === 'TOEIC'
                ? TOEIC_SPEAKING_PROMPTS
                : SPEAKING_PROMPTS.filter(p => p.level === this.level);
            const activeW = this.getActiveWritingPrompt();
            const activeS = this.getActiveSpeakingPrompt();
            const curDraft = this.drafts[activeW.id] || '';
            const wordCountNow = curDraft.trim() ? curDraft.trim().split(/\s+/).filter(Boolean).length : 0;

            const totalWritingDone = LEVELS.reduce((s, lvl) => s + (Array.isArray(this.writingDone[lvl]) ? this.writingDone[lvl].length : 0), 0);
            const totalIeltsDone = Array.isArray(this.writingDone.IELTS) ? this.writingDone.IELTS.length : 0;
            const totalSpeakingDone = LEVELS.reduce((s, lvl) => s + (Array.isArray(this.speakingDone[lvl]) ? this.speakingDone[lvl].length : 0), 0);

            container.innerHTML = `
                <div class="w-full space-y-4">
                    <!-- Clean Minimalist Studio Topbar (Chrome-free Deep Practice Mode) -->
                    <section class="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 px-4 sm:px-5 py-3.5 space-y-3 shadow-2xs">
                        <div class="flex flex-wrap items-center justify-between gap-3">
                            <div class="flex flex-wrap items-center gap-2 sm:gap-3 min-w-0">
                                <button type="button" id="swwBackHomeBtn" onclick="if(typeof switchTab==='function') switchTab('hom-nay');" class="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-slate-400 transition cursor-pointer flex items-center gap-1.5 shrink-0">
                                    <i class="fa-solid fa-arrow-left text-[11px]"></i>
                                    <span>Tổng quan</span>
                                </button>
                                <button type="button" id="swwBackRoadmapBtn" onclick="if(typeof switchTab==='function') switchTab('lo-trinh');" class="px-2.5 py-1.5 rounded-xl border border-slate-200/80 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:border-slate-400 transition cursor-pointer shrink-0">
                                    Lộ trình
                                </button>
                                <div class="min-w-0 pl-1">
                                    <div class="flex items-center gap-2 flex-wrap">
                                        <h1 class="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white tracking-tight truncate">
                                            Phòng Thực Hành Viết &amp; Tự Thu Âm Luyện Nói
                                        </h1>
                                        <span class="px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold uppercase tracking-wider border border-emerald-200/80 dark:border-emerald-900 shrink-0">
                                            A1 → C2 · 0% AI
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div class="flex items-center gap-2 text-xs shrink-0">
                                <span class="px-2.5 py-1 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 font-bold text-slate-700 dark:text-slate-200 tabular-nums">
                                    Viết ${totalWritingDone}/${WRITING_PROMPTS.length}
                                </span>
                                ${this.level === 'IELTS' && ieltsPool.length ? `
                                    <span class="px-2.5 py-1 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/80 dark:border-indigo-800 font-bold text-indigo-700 dark:text-indigo-200 tabular-nums">
                                        IELTS ${totalIeltsDone}/${ieltsPool.length}
                                    </span>
                                ` : ''}
                                <span class="px-2.5 py-1 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 font-bold text-slate-700 dark:text-slate-200 tabular-nums">
                                    Nói ${totalSpeakingDone}/${SPEAKING_PROMPTS.length}
                                </span>
                                <button type="button" id="swwDarkToggleBtn" onclick="if(typeof toggleDarkMode==='function') toggleDarkMode();" title="Đổi giao diện Sáng / Tối" aria-label="Đổi giao diện Sáng Tối" class="w-8 h-8 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-slate-400 inline-flex items-center justify-center cursor-pointer transition">
                                    <i class="fa-solid fa-circle-half-stroke text-xs"></i>
                                </button>
                            </div>
                        </div>

                        <!-- Skill Mode Tabs + Level Filter -->
                        <div class="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                            <div role="tablist" aria-label="Chọn chế độ luyện Viết hoặc Nói" onkeydown="SpeakingWritingWorkstation.handleTabKeydown(event)" class="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-slate-800 gap-1">
                                <button id="swwTabWriting" type="button" role="tab" aria-selected="${this.mode === 'writing'}" tabindex="${this.mode === 'writing' ? '0' : '-1'}" onclick="SpeakingWritingWorkstation.setMode('writing')" class="px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${this.mode === 'writing' ? 'bg-slate-900 text-white dark:bg-teal-600 shadow-xs' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'}">
                                    <i class="fa-solid fa-pen-nib mr-1.5"></i>Luyện Viết (Writing Lab)
                                </button>
                                <button id="swwTabSpeaking" type="button" role="tab" aria-selected="${this.mode === 'speaking'}" tabindex="${this.mode === 'speaking' ? '0' : '-1'}" onclick="SpeakingWritingWorkstation.setMode('speaking')" class="px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${this.mode === 'speaking' ? 'bg-slate-900 text-white dark:bg-teal-600 shadow-xs' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'}">
                                    <i class="fa-solid fa-microphone mr-1.5"></i>Luyện Nói (Micro Mirror)
                                </button>
                            </div>

                            <div role="group" aria-label="Chọn cấp độ CEFR hoặc IELTS" class="flex flex-wrap items-center gap-1.5">
                                ${LEVELS.map(lvl => `
                                    <button type="button" aria-pressed="${this.level === lvl}" onclick="SpeakingWritingWorkstation.setLevel('${lvl}')" class="px-3 py-1 rounded-lg text-xs font-bold border transition cursor-pointer ${this.level === lvl ? 'bg-teal-600 text-white border-teal-600' : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-400'}">${lvl}</button>
                                `).join('')}
                                <button id="swwLevelToeicBtn" type="button" aria-pressed="${this.level === 'TOEIC'}" onclick="SpeakingWritingWorkstation.setLevel('TOEIC')" class="px-3 py-1 rounded-lg text-xs font-extrabold border transition cursor-pointer ${this.level === 'TOEIC' ? 'bg-sky-600 text-white border-sky-600 shadow-xs' : 'bg-sky-50/80 dark:bg-sky-950/50 border-sky-200 dark:border-sky-800 text-sky-700 dark:text-sky-200 hover:border-sky-400'}">TOEIC S&amp;W</button>
                                ${this.mode === 'writing' ? `
                                    <button id="swwLevelIeltsBtn" type="button" aria-pressed="${this.level === 'IELTS'}" onclick="SpeakingWritingWorkstation.setLevel('IELTS')" class="px-3 py-1 rounded-lg text-xs font-extrabold border transition cursor-pointer ${this.level === 'IELTS' ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs' : 'bg-indigo-50/80 dark:bg-indigo-950/50 border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-200 hover:border-indigo-400'}">IELTS T1/T2</button>
                                ` : ''}
                            </div>
                        </div>

                        <!-- Accessible live status banner -->
                        <p id="swwStatus" role="status" aria-live="polite" class="${this.statusMessage ? 'text-xs font-semibold px-3.5 py-2 rounded-xl bg-teal-50 dark:bg-teal-950/40 text-teal-800 dark:text-teal-200 border border-teal-200 dark:border-teal-800' : 'sr-only'}">${esc(this.statusMessage)}</p>

                        ${this.level === 'TOEIC' && !this.toeicFullExam ? `
                            <div class="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                                <div class="text-xs font-semibold text-slate-600 dark:text-slate-300">
                                    <strong class="text-indigo-700 dark:text-indigo-300">Chế độ Thi Full S&amp;W (bấm giờ liên hoàn):</strong> Xuất phiếu điểm chuẩn TOEIC 0–200đ.
                                </div>
                                <div class="flex flex-wrap gap-2">
                                    <button type="button" id="btnStartFullToeicSpeaking" onclick="SpeakingWritingWorkstation.startToeicFullExam('speaking')" class="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold cursor-pointer transition">⚡ Thi Full Speaking (11 câu · 20p)</button>
                                    <button type="button" id="btnStartFullToeicWriting" onclick="SpeakingWritingWorkstation.startToeicFullExam('writing')" class="px-3.5 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-extrabold cursor-pointer transition">⚡ Thi Full Writing (8 câu · 60p)</button>
                                </div>
                            </div>
                        ` : ''}

                        ${this.toeicFullExam && !this.toeicFullExam.finished ? `
                            <div id="swwFullExamBar" class="pt-2 border-t border-indigo-200/80 dark:border-indigo-800 flex flex-wrap items-center justify-between gap-2 text-xs">
                                <div class="flex items-center gap-2 font-extrabold text-indigo-700 dark:text-indigo-300">
                                    <span>Đang thi Full ${this.toeicFullExam.mode === 'speaking' ? 'Speaking' : 'Writing'}</span>
                                    <span class="px-2 py-0.5 rounded-lg bg-indigo-100 dark:bg-indigo-950 text-indigo-800 dark:text-indigo-200">Câu ${this.toeicFullExam.index + 1}/${this.toeicFullExam.queue.length}</span>
                                    <span id="swwFullExamTimer" class="px-2 py-0.5 rounded-lg bg-slate-900 text-white tabular-nums">${this._formatClock(this.toeicFullExam.remainingSec)}</span>
                                </div>
                                <div class="flex flex-wrap items-center gap-1.5">
                                    <button type="button" onclick="SpeakingWritingWorkstation.prevToeicFullExamQuestion()" ${this.toeicFullExam.index === 0 ? 'disabled' : ''} class="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-bold cursor-pointer disabled:opacity-40">← Câu trước</button>
                                    <button type="button" onclick="SpeakingWritingWorkstation.nextToeicFullExamQuestion()" class="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer">${this.toeicFullExam.index >= this.toeicFullExam.queue.length - 1 ? 'Nộp trọn bài ✓' : 'Câu tiếp theo →'}</button>
                                    <button type="button" onclick="SpeakingWritingWorkstation.finishToeicFullExam()" class="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer">Chấm trọn bộ</button>
                                    <button type="button" onclick="SpeakingWritingWorkstation.exitToeicFullExam()" class="px-2.5 py-1.5 rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-xs font-bold cursor-pointer">Thoát</button>
                                </div>
                            </div>
                        ` : ''}
                    </section>

                    ${this.toeicFullExam && this.toeicFullExam.finished && this.toeicFullExam.summary ? `
                        <section id="swwFullExamResult" class="rounded-2xl border border-emerald-300/80 dark:border-emerald-800 bg-white/95 dark:bg-slate-900/95 p-6 space-y-4">
                            <div class="flex flex-wrap items-center justify-between gap-3">
                                <div>
                                    <div class="text-xs font-extrabold uppercase tracking-wider text-teal-600 dark:text-teal-400">Phiếu điểm Full TOEIC ${this.toeicFullExam.mode === 'speaking' ? 'Speaking' : 'Writing'}</div>
                                    <h2 class="text-2xl font-black text-slate-900 dark:text-white mt-0.5">${this.toeicFullExam.summary.scaled200}<span class="text-sm font-bold text-slate-400">/200 điểm ETS</span></h2>
                                    <div class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Đã trả lời ${this.toeicFullExam.summary.answeredCount}/${this.toeicFullExam.summary.totalQuestions} câu · Điểm thô trung bình ${this.toeicFullExam.summary.avg100}/100</div>
                                </div>
                                <div class="flex gap-2">
                                    <button type="button" onclick="SpeakingWritingWorkstation.startToeicFullExam('${this.toeicFullExam.mode}')" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold cursor-pointer">Thi lại trọn bộ</button>
                                    <button type="button" onclick="SpeakingWritingWorkstation.exitToeicFullExam()" class="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold cursor-pointer">Quay lại luyện lẻ</button>
                                </div>
                            </div>
                            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
                                ${this.toeicFullExam.summary.perQuestion.map(q => `
                                    <div class="p-3 rounded-xl border ${q.answered ? 'border-emerald-200 bg-emerald-50/50 dark:border-emerald-800 dark:bg-emerald-950/20' : 'border-slate-200 bg-slate-50/70 dark:border-slate-700 dark:bg-slate-800/60'}">
                                        <div class="flex items-center justify-between font-extrabold">
                                            <span>Câu ${q.num}</span>
                                            <span class="${q.score100 >= 65 ? 'text-emerald-600 dark:text-emerald-300' : 'text-amber-600 dark:text-amber-300'}">${q.score100}/100</span>
                                        </div>
                                        <div class="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-1">${esc(q.topic)}</div>
                                    </div>
                                `).join('')}
                            </div>
                        </section>
                    ` : `
                    <!-- Main Split Grid (Airy 3:9 Studio Proportion) -->
                    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                        <!-- Left Prompt Picker -->
                        <aside class="lg:col-span-3 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 p-3.5 space-y-2 lg:max-h-[calc(100dvh-180px)] lg:overflow-y-auto">
                            <h2 class="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 px-1.5">
                                ${this.mode === 'writing' ? (this.level === 'IELTS' ? 'Kho Đề IELTS Task 1 & Task 2' : this.level === 'TOEIC' ? 'Kho Đề TOEIC Writing (Q1–Q8)' : `Đề Viết CEFR ${this.level}`) : (this.level === 'TOEIC' ? 'Kho Đề TOEIC Speaking (Q1–Q11)' : `Bài Nói CEFR ${this.level}`)}
                            </h2>
                            <div class="space-y-1.5">
                                ${(this.mode === 'writing' ? writingList : speakingList).map(item => {
                                    const isActive = (this.mode === 'writing' ? activeW.id : activeS.id) === item.id;
                                    const doneArr = (this.mode === 'writing' ? this.writingDone[item.level] : this.speakingDone[item.level]) || [];
                                    const isDone = Array.isArray(doneArr) && doneArr.includes(item.id);
                                    const best = (this.mode === 'writing' ? this.history.bestWriting[item.id] : this.history.bestSpeaking[item.id]) || 0;
                                    return `
                                        <button type="button" onclick="SpeakingWritingWorkstation.selectPrompt('${item.id}')" class="w-full text-left p-2.5 rounded-xl border transition cursor-pointer ${isActive ? 'bg-slate-900 text-white border-slate-900 dark:bg-teal-600 dark:border-teal-600' : 'bg-slate-50/70 dark:bg-slate-800/60 border-slate-200/80 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-slate-400'}">
                                            <div class="flex items-center justify-between gap-1.5 text-[10px] font-bold opacity-80">
                                                <span class="truncate">${esc(this.mode === 'writing' ? item.category : item.topic)}${this.mode === 'speaking' ? ` · <span class="${item.mode === 'roleplay' ? (isActive ? 'text-indigo-200' : 'text-indigo-600 dark:text-indigo-300') : item.mode === 'impromptu' ? (isActive ? 'text-amber-300' : 'text-amber-600 dark:text-amber-300') : (isActive ? 'text-teal-200' : 'text-teal-700 dark:text-teal-300')}">${item.mode === 'roleplay' ? `Hội thoại ${(item.turns || []).length} lượt` : item.mode === 'impromptu' ? 'Phản xạ' : 'Shadowing'}</span>` : ''}</span>
                                                <span class="flex items-center gap-1 shrink-0">${best > 0 ? `<span class="opacity-75">${best}đ</span>` : ''}${isDone ? '<span class="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300">✓ Đạt</span>' : ''}</span>
                                            </div>
                                            <div class="text-xs font-bold leading-snug mt-0.5">${esc(item.title)}</div>
                                        </button>
                                    `;
                                }).join('')}
                            </div>
                        </aside>

                        <!-- Right Workspace -->
                        <section class="lg:col-span-9 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 p-5 sm:p-6 space-y-5">
                            ${this.mode === 'writing' ? this._renderWritingPane(activeW, curDraft, wordCountNow) : this._renderSpeakingPane(activeS)}
                        </section>
                    </div>
                    `}
                </div>
            `;
        }

        _renderWritingPane(prompt, curDraft, wordCountNow) {
            const ev = this.lastEvaluation;
            const topMistakes = Object.entries(this.history.mistakeCounts || {}).sort((a, b) => b[1] - a[1]).slice(0, 2);
            const isIelts = prompt && prompt.level === 'IELTS';
            const hasTimedWriting = isIelts || (prompt && prompt.level === 'TOEIC' && Number(prompt.timeMinutes) > 0);
            const timerSec = hasTimedWriting
                ? (this.examTimerPromptId === prompt.id && this.examRemainingSec > 0 ? this.examRemainingSec : (Number(prompt.timeMinutes) || 20) * 60)
                : 0;
            const timerMm = String(Math.floor(timerSec / 60)).padStart(2, '0');
            const timerSs = String(timerSec % 60).padStart(2, '0');
            const chartHtml = (prompt && prompt.chart && typeof window !== 'undefined' && window.IeltsWritingBank && typeof window.IeltsWritingBank.renderIeltsTask1Visual === 'function')
                ? window.IeltsWritingBank.renderIeltsTask1Visual(prompt.chart)
                : '';
            const ieltsProf = isIelts ? this._getIeltsProfileSummary(this._getIeltsWritingPool()) : null;
            const curFilter = this.ieltsHistoryFilter || 'all';
            return `
                ${isIelts && ieltsProf ? `
                    <div id="swwIeltsProfileCard" class="sww-ielts-pill p-3 rounded-xl border space-y-2">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <div class="flex flex-wrap items-center gap-2 text-xs font-extrabold text-indigo-800 dark:text-indigo-200">
                                <span>Hồ sơ Band IELTS (${ieltsProf.totalAttempts} lượt)</span>
                                <span class="px-2 py-0.5 rounded-md bg-white/80 dark:bg-slate-800 border border-indigo-200/70 dark:border-indigo-700 text-[11px] font-bold tabular-nums">Task 1: ${ieltsProf.t1Done}/${ieltsProf.t1Total}</span>
                                <span class="px-2 py-0.5 rounded-md bg-white/80 dark:bg-slate-800 border border-indigo-200/70 dark:border-indigo-700 text-[11px] font-bold tabular-nums">Task 2: ${ieltsProf.t2Done}/${ieltsProf.t2Total}</span>
                            </div>
                            <div class="flex flex-wrap items-center gap-1.5 text-[11px]">
                                ${[
                                    ['all', 'Tất cả'],
                                    ['task1', 'Task 1'],
                                    ['task2', 'Task 2']
                                ].map(([val, lbl]) => `
                                    <button type="button" data-ielts-filter="${val}" onclick="SpeakingWritingWorkstation.setIeltsHistoryFilter('${val}')" class="px-2 py-0.5 rounded-md font-bold border transition cursor-pointer ${curFilter === val ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'}">${lbl}</button>
                                `).join('')}
                                <select aria-label="Lọc lịch sử theo dạng bài IELTS" onchange="SpeakingWritingWorkstation.setIeltsHistoryFilter(this.value)" class="px-2 py-0.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-[11px] font-bold text-slate-700 dark:text-slate-200">
                                    <option value="all" ${curFilter === 'all' ? 'selected' : ''}>Mọi dạng bài</option>
                                    <option value="line" ${curFilter === 'line' ? 'selected' : ''}>Task 1 · Line</option>
                                    <option value="bar" ${curFilter === 'bar' ? 'selected' : ''}>Task 1 · Bar</option>
                                    <option value="pie" ${curFilter === 'pie' ? 'selected' : ''}>Task 1 · Pie</option>
                                    <option value="table" ${curFilter === 'table' ? 'selected' : ''}>Task 1 · Table</option>
                                    <option value="opinion" ${curFilter === 'opinion' ? 'selected' : ''}>Task 2 · Opinion</option>
                                    <option value="discussion" ${curFilter === 'discussion' ? 'selected' : ''}>Task 2 · Discussion</option>
                                    <option value="problem_solution" ${curFilter === 'problem_solution' ? 'selected' : ''}>Task 2 · Problem/Sol</option>
                                    <option value="adv_disadv" ${curFilter === 'adv_disadv' ? 'selected' : ''}>Task 2 · Adv/Disadv</option>
                                    <option value="two_part" ${curFilter === 'two_part' ? 'selected' : ''}>Task 2 · Two-Part</option>
                                </select>
                            </div>
                        </div>
                        ${ieltsProf.filteredCount > 0 ? `
                            <div class="flex flex-wrap items-center gap-2 text-xs">
                                <span class="px-2.5 py-0.5 rounded-lg bg-indigo-600 text-white font-black tabular-nums">Band TB ${ieltsProf.avgOverall.toFixed(1)}</span>
                                <span class="px-2 py-0.5 rounded-md bg-white/80 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 font-bold text-slate-700 dark:text-slate-200 tabular-nums">TA ${ieltsProf.avgTa.toFixed(1)}</span>
                                <span class="px-2 py-0.5 rounded-md bg-white/80 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 font-bold text-slate-700 dark:text-slate-200 tabular-nums">CC ${ieltsProf.avgCc.toFixed(1)}</span>
                                <span class="px-2 py-0.5 rounded-md bg-white/80 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 font-bold text-slate-700 dark:text-slate-200 tabular-nums">LR ${ieltsProf.avgLr.toFixed(1)}</span>
                                <span class="px-2 py-0.5 rounded-md bg-white/80 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 font-bold text-slate-700 dark:text-slate-200 tabular-nums">GRA ${ieltsProf.avgGra.toFixed(1)}</span>
                            </div>
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                                ${ieltsProf.recent.map(att => `
                                    <button type="button" onclick="SpeakingWritingWorkstation.selectPrompt('${esc(att.id)}')" class="text-left px-2.5 py-1.5 rounded-lg bg-white/85 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-700 hover:border-indigo-400 flex items-center justify-between gap-2 text-[11px] cursor-pointer transition">
                                        <span class="truncate font-bold text-slate-700 dark:text-slate-200">${esc(att.title || att.id)}</span>
                                        <span class="shrink-0 font-black tabular-nums text-indigo-700 dark:text-indigo-300">${Number(att.overall || 0).toFixed(1)} <span class="font-semibold text-[10px] text-slate-500">(${att.ta}/${att.cc}/${att.lr}/${att.gra})</span></span>
                                    </button>
                                `).join('')}
                            </div>
                        ` : `
                            <p class="text-[11px] text-slate-500 dark:text-slate-400">Chưa có lượt chấm IELTS cho bộ lọc này — hãy viết bài và bấm Chấm Điểm Rubric.</p>
                        `}
                    </div>
                ` : ''}
                <div class="space-y-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <span class="px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-[11px] font-bold">${esc(prompt.level)} · ${esc(prompt.category)}</span>
                        <span id="swwWordCounter" class="text-xs font-bold text-slate-500 tabular-nums">${wordCountNow} / tối thiểu ${prompt.minWords} từ</span>
                    </div>
                    <h3 class="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">${esc(prompt.title)}</h3>
                    <p id="swwWritingGuide" class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">${esc(prompt.instruction)}</p>
                    <div class="flex flex-wrap items-center gap-1.5 pt-1">
                        <span class="text-[11px] font-bold text-slate-500">Từ khóa gợi ý:</span>
                        ${prompt.keywords.map(k => `<span class="px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold">${esc(k)}</span>`).join('')}
                    </div>
                    ${topMistakes.length ? `<p class="text-[11px] text-amber-700 dark:text-amber-300 pt-0.5"><strong>Lỗi hay lặp lại của bạn:</strong> ${topMistakes.map(([m, c]) => `${esc(m)} (${c} lần)`).join(' · ')}</p>` : ''}
                </div>

                ${prompt.image ? `<figure class="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"><img src="${esc(prompt.image)}" alt="${esc(prompt.title)}" class="w-full max-h-64 object-cover" /></figure>` : ''}
                ${chartHtml ? `<div id="swwIeltsChartContainer">${chartHtml}</div>` : ''}

                ${hasTimedWriting ? `
                    <div id="swwIeltsTimerBar" class="sww-timer-bar flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border text-xs">
                        <div class="flex items-center gap-2">
                            <span class="font-extrabold text-indigo-700 dark:text-indigo-300 uppercase tracking-wide">
                                ${isIelts ? (prompt.taskType === 'task1' ? 'IELTS Academic Task 1 · 20 phút · ≥150 từ' : 'IELTS Writing Task 2 · 40 phút · ≥250 từ') : `TOEIC Writing · ${prompt.timeMinutes} phút · ≥${prompt.minWords} từ`}
                            </span>
                        </div>
                        <div class="flex items-center gap-2">
                            <span id="swwExamTimerDisplay" class="font-mono text-sm font-black tabular-nums text-slate-900 dark:text-white">${timerMm}:${timerSs}</span>
                            ${!this.examRunning ? `
                                <button type="button" id="swwExamTimerStartBtn" onclick="SpeakingWritingWorkstation.startExamTimer()" class="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold cursor-pointer">Bắt đầu bấm giờ</button>
                            ` : `
                                <button type="button" id="swwExamTimerPauseBtn" onclick="SpeakingWritingWorkstation.pauseExamTimer()" class="px-2.5 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-[11px] font-bold cursor-pointer">Tạm dừng</button>
                            `}
                            <button type="button" id="swwExamTimerResetBtn" onclick="SpeakingWritingWorkstation.resetExamTimer()" class="px-2 py-1 rounded-lg border border-slate-300 dark:border-slate-600 text-[11px] font-bold text-slate-700 dark:text-slate-200 cursor-pointer">Đặt lại</button>
                        </div>
                    </div>
                ` : ''}

                <form id="swwWritingForm" onsubmit="SpeakingWritingWorkstation.submitWriting(event)" class="space-y-3">
                    <label for="swwWritingArea" class="block text-xs font-bold text-slate-800 dark:text-slate-200">
                        Bài viết của bạn (nhấn Ctrl + Enter để chấm nhanh):
                    </label>
                    <textarea id="swwWritingArea" name="writingDraft" rows="9" aria-describedby="swwWritingGuide" oninput="SpeakingWritingWorkstation.handleWritingInput(this.value)" onkeydown="if(!event.isComposing && event.ctrlKey && event.key==='Enter'){event.preventDefault();SpeakingWritingWorkstation.submitWriting();}" placeholder="Write your English response here..." style="field-sizing: content; width: 100%; min-block-size: 9lh; max-block-size: 18lh; font-size: max(1rem, 1em);" class="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800 p-4 text-slate-900 dark:text-white focus:outline-none focus:border-teal-600 transition leading-relaxed">${esc(curDraft)}</textarea>

                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <button type="submit" id="swwSubmitWritingBtn" class="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-teal-600 text-white text-xs sm:text-sm font-bold transition cursor-pointer">
                            <i class="fa-solid fa-spell-check mr-1.5"></i>Chấm Điểm Rubric (${esc(prompt.level)})
                        </button>
                        <button type="button" onclick="SpeakingWritingWorkstation.toggleSample()" aria-expanded="${this.showSample}" class="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold hover:border-slate-400 transition cursor-pointer">
                            <i class="fa-regular ${this.showSample ? 'fa-eye-slash' : 'fa-eye'} mr-1"></i>${this.showSample ? 'Ẩn bài mẫu chuẩn' : 'Xem bài mẫu tham khảo'}
                        </button>
                    </div>
                </form>

                ${ev ? `
                    <div id="swwRubricResult" class="p-4 rounded-2xl border ${ev.passed ? 'border-emerald-300 bg-emerald-50/70 dark:bg-emerald-950/30 dark:border-emerald-800' : 'border-amber-300 bg-amber-50/70 dark:bg-amber-950/30 dark:border-amber-800'} space-y-3">
                        <div class="flex items-center justify-between gap-2">
                            <span class="text-sm font-extrabold ${ev.passed ? 'text-emerald-800 dark:text-emerald-200' : 'text-amber-800 dark:text-amber-200'}">
                                ${ev.passed ? '✓ Đạt chuẩn đầu ra' : 'Chưa đạt chuẩn (Cần ≥ 65 điểm)'}
                            </span>
                            <span class="text-xl font-black tabular-nums text-slate-900 dark:text-white">${ev.total}/100${Number.isFinite(ev.toeicScaled) ? ` <span class="text-xs font-extrabold text-indigo-600 dark:text-indigo-300">· ~${ev.toeicScaled}/200 TOEIC</span>` : ''}</span>
                        </div>
                        ${ev.toeicRequiredCheck ? `
                            <div id="swwToeicReqBadge" class="text-xs px-3 py-1.5 rounded-xl border ${ev.toeicRequiredCheck.missing.length ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200' : 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'}">
                                ${ev.toeicRequiredCheck.missing.length ? `<strong>Thiếu từ khóa bắt buộc (Q1–5):</strong> ${esc(ev.toeicRequiredCheck.missing.join(', '))} (trần 55/100đ)` : `<strong>✓ Đủ từ khóa bắt buộc (Q1–5):</strong> ${esc(ev.toeicRequiredCheck.matched.join(', '))}`}
                            </div>
                        ` : ''}
                        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                            <div class="p-2.5 rounded-xl bg-white/90 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-700">
                                <div class="text-[10px] font-bold text-slate-400 uppercase">Độ dài (${ev.wordCount}w)</div>
                                <div class="font-extrabold text-slate-900 dark:text-white">${ev.lengthScore}/30</div>
                            </div>
                            <div class="p-2.5 rounded-xl bg-white/90 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-700">
                                <div class="text-[10px] font-bold text-slate-400 uppercase">Từ khóa (${ev.matchedKeywords.length})</div>
                                <div class="font-extrabold text-slate-900 dark:text-white">${ev.keywordScore}/30</div>
                            </div>
                            <div class="p-2.5 rounded-xl bg-white/90 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-700">
                                <div class="text-[10px] font-bold text-slate-400 uppercase">Liên kết &amp; Câu</div>
                                <div class="font-extrabold text-slate-900 dark:text-white">${ev.cohesionScore}/25</div>
                            </div>
                            <div class="p-2.5 rounded-xl bg-white/90 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-700">
                                <div class="text-[10px] font-bold text-slate-400 uppercase">Dấu câu &amp; Chuẩn</div>
                                <div class="font-extrabold text-slate-900 dark:text-white">${ev.mechanicsScore}/15</div>
                            </div>
                        </div>
                        ${ev.ielts ? (() => {
                            const ie = ev.ielts;
                            const cr = ie.criteria || {};
                            const st = ie.stats || {};
                            const upg = Array.isArray(ie.upgradeSuggestions) ? ie.upgradeSuggestions : [];
                            const gramTags = [];
                            if (st.passiveCount > 0) gramTags.push(`${st.passiveCount} bị động`);
                            if (st.relativeClauseCount > 0) gramTags.push(`${st.relativeClauseCount} mệnh đề quan hệ`);
                            if (st.conditionalCount > 0) gramTags.push(`${st.conditionalCount} câu điều kiện`);
                            if (st.participleCount > 0) gramTags.push(`${st.participleCount} phân từ`);
                            if (st.inversionCount > 0) gramTags.push(`${st.inversionCount} đảo ngữ`);
                            return `
                                <div id="swwIeltsBandPanel" class="sww-ielts-panel p-3 rounded-xl border space-y-2.5">
                                    <div class="flex flex-wrap items-center justify-between gap-2">
                                        <div class="flex items-center gap-2">
                                            <span class="text-[11px] font-extrabold uppercase tracking-wide text-indigo-700 dark:text-indigo-300">Ước lượng IELTS Writing Band</span>
                                            <span class="text-[10px] font-semibold text-slate-500 dark:text-slate-400">(${ie.usedNlp ? 'POS Compromise + Luật IELTS' : 'Luật cục bộ'}${ev.wordCount < 45 ? ' · Bài ngắn tham khảo sơ bộ' : ''})</span>
                                        </div>
                                        <span class="sww-ielts-badge px-2.5 py-0.5 rounded-full text-sm font-black tabular-nums">Band ${Number(ie.overallBand || 0).toFixed(1)}</span>
                                    </div>
                                    <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                                        <div class="sww-ielts-pill p-2 rounded-lg border">
                                            <div class="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase">TA / TR</div>
                                            <div class="font-black text-slate-900 dark:text-white tabular-nums">${Number(cr.taskResponse || 0).toFixed(1)}</div>
                                        </div>
                                        <div class="sww-ielts-pill p-2 rounded-lg border">
                                            <div class="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase">CC (Mạch lạc)</div>
                                            <div class="font-black text-slate-900 dark:text-white tabular-nums">${Number(cr.coherenceCohesion || 0).toFixed(1)}</div>
                                        </div>
                                        <div class="sww-ielts-pill p-2 rounded-lg border">
                                            <div class="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase">LR (Từ vựng)</div>
                                            <div class="font-black text-slate-900 dark:text-white tabular-nums">${Number(cr.lexicalResource || 0).toFixed(1)}</div>
                                        </div>
                                        <div class="sww-ielts-pill p-2 rounded-lg border">
                                            <div class="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase">GRA (Ngữ pháp)</div>
                                            <div class="font-black text-slate-900 dark:text-white tabular-nums">${Number(cr.grammaticalRange || 0).toFixed(1)}</div>
                                        </div>
                                    </div>
                                    <div class="text-[11px] font-medium text-slate-600 dark:text-slate-300">
                                        ${Number(st.complexRatio || 0)}% câu phức · ${Number(st.academicWordCount || 0)} từ học thuật (AWL) · ${Number(st.paragraphCount || 0)} đoạn${gramTags.length ? ` · ${gramTags.join(' · ')}` : ''}
                                    </div>
                                    ${ie.taskAudit ? (() => {
                                        const ta = ie.taskAudit;
                                        if (ta.taskType === 'task1') {
                                            return `
                                                <div id="swwTaskAuditBar" class="flex flex-wrap gap-1.5 text-[11px] font-bold">
                                                    <span class="sww-audit-chip px-2 py-0.5 rounded-md border ${ta.hasOverview ? 'sww-audit-ok' : 'sww-audit-bad'}">Overview ${ta.hasOverview ? '✓' : '✕ Thiếu (TA ≤ 5.5)'}</span>
                                                    <span class="sww-audit-chip px-2 py-0.5 rounded-md border ${ta.verifiedNumbers.length >= 3 ? 'sww-audit-ok' : 'sww-audit-warn'}">Số khớp biểu đồ: ${ta.verifiedNumbers.length}</span>
                                                    ${ta.unverifiedNumbers.length ? `<span class="sww-audit-chip px-2 py-0.5 rounded-md border sww-audit-bad">Số lạ: ${esc(ta.unverifiedNumbers.slice(0, 3).join(', '))}</span>` : ''}
                                                    <span class="sww-audit-chip px-2 py-0.5 rounded-md border ${ta.prepTrendErrors.length === 0 ? 'sww-audit-ok' : 'sww-audit-bad'}">Giới từ to/by ${ta.prepTrendErrors.length === 0 ? '✓' : `✕ (${ta.prepTrendErrors.length} lỗi)`}</span>
                                                </div>
                                            `;
                                        }
                                        return `
                                            <div id="swwTaskAuditBar" class="flex flex-wrap gap-1.5 text-[11px] font-bold">
                                                <span class="sww-audit-chip px-2 py-0.5 rounded-md border ${ta.hasFourParagraphs ? 'sww-audit-ok' : 'sww-audit-warn'}">Đoạn: ${ta.paragraphCount}/4</span>
                                                <span class="sww-audit-chip px-2 py-0.5 rounded-md border ${ta.hasThesis ? 'sww-audit-ok' : 'sww-audit-bad'}">Thesis mở bài ${ta.hasThesis ? '✓' : '✕ Thiếu'}</span>
                                                <span class="sww-audit-chip px-2 py-0.5 rounded-md border ${ta.allPartsCovered !== false ? 'sww-audit-ok' : 'sww-audit-bad'}">${ta.allPartsCovered !== false ? 'Đủ vế đề ✓' : `Thiếu vế: ${esc((ta.missingParts || []).join(', '))}`}</span>
                                                ${ta.peelBodyCount > 0 ? `<span class="sww-audit-chip px-2 py-0.5 rounded-md border ${ta.peelCompleteCount > 0 ? 'sww-audit-ok' : 'sww-audit-warn'}">Lập luận PEEL: ${ta.peelCompleteCount}/${ta.peelBodyCount} đoạn</span>` : ''}
                                                ${ta.bodyBalanceChecked ? `<span class="sww-audit-chip px-2 py-0.5 rounded-md border ${ta.bodyBalanced ? 'sww-audit-ok' : 'sww-audit-warn'}">Thân bài 1/2: ${ta.bodyWords[0]}/${ta.bodyWords[1]}w ${ta.bodyBalanced ? '✓' : 'Lệch'}</span>` : ''}
                                                <span class="sww-audit-chip px-2 py-0.5 rounded-md border ${ta.mechanicalOveruse ? 'sww-audit-warn' : 'sww-audit-ok'}">Từ nối cơ học: ${Number(st.mechanicalRatio || 0)}%</span>
                                            </div>
                                        `;
                                    })() : ''}
                                    ${Array.isArray(ie.sentenceUpgrades) && ie.sentenceUpgrades.length ? `
                                        <div id="swwSentenceUpgradesBox" class="sww-ielts-pill p-2.5 rounded-lg border space-y-2">
                                            <div class="text-[10px] font-extrabold uppercase tracking-wide text-indigo-700 dark:text-indigo-300">Gợi ý viết lại câu nâng Band (Local Rewriter):</div>
                                            <div class="space-y-2 text-xs">
                                                ${ie.sentenceUpgrades.map((su, uIdx) => `
                                                    <div class="p-2 rounded-lg bg-slate-50/90 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700 space-y-1">
                                                        <div class="text-[10px] font-bold text-indigo-600 dark:text-indigo-300">${esc(su.technique)}</div>
                                                        <div class="text-[11px] text-rose-700 dark:text-rose-300 line-through opacity-85">${esc(su.original)}</div>
                                                        <div class="text-xs font-semibold text-emerald-700 dark:text-emerald-300">→ ${esc(su.upgraded)}</div>
                                                        <button type="button" data-upgrade-idx="${uIdx}" onclick="SpeakingWritingWorkstation.applySentenceUpgrade(${uIdx})" class="sww-anno-fix-btn px-2.5 py-1 rounded-md text-[11px] font-extrabold cursor-pointer transition">✓ Áp dụng câu nâng Band</button>
                                                    </div>
                                                `).join('')}
                                            </div>
                                        </div>
                                    ` : ''}
                                    ${upg.length ? `
                                        <div class="sww-ielts-upgrades p-2.5 rounded-lg border space-y-1">
                                            <div class="text-[10px] font-extrabold uppercase tracking-wide text-amber-800 dark:text-amber-300">Nâng cấp từ vựng học thuật (Lexical Upgrade):</div>
                                            <ul class="text-xs text-slate-700 dark:text-slate-200 list-disc pl-4 space-y-0.5">
                                                ${upg.slice(0, 4).map(u => `<li><code>${esc(u.found)}</code> → <code>${esc(u.upgrade)}</code>${u.reason ? ` <span class="text-[11px] text-slate-500 dark:text-slate-400">(${esc(u.reason)})</span>` : ''}</li>`).join('')}
                                            </ul>
                                        </div>
                                    ` : ''}
                                    ${ev.wordCount >= 25 ? `
                                        <div class="pt-1 border-t border-indigo-200/60 dark:border-indigo-800/60 space-y-2">
                                            <div class="flex flex-wrap items-center justify-between gap-2">
                                                <button type="button" id="swwDeepSemanticBtn" onclick="SpeakingWritingWorkstation.runDeepSemanticCheck()" ${this.semanticAudit?.loading ? 'disabled' : ''} class="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-[11px] font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition">
                                                    <i class="fa-solid fa-brain"></i>
                                                    <span>${this.semanticAudit?.loading ? 'Đang phân tích ngữ nghĩa...' : 'Soi bám đề sâu (Local AI · 0% API)'}</span>
                                                </button>
                                                <span class="text-[10px] text-slate-500 dark:text-slate-400">Tùy chọn: chỉ tải mô hình all-MiniLM (~23 MB cache máy) khi bấm</span>
                                            </div>
                                            ${this.semanticAudit ? (() => {
                                                const sa = this.semanticAudit;
                                                if (sa.loading) {
                                                    return `<div id="swwSemanticResultBox" class="p-2.5 rounded-lg bg-white/80 dark:bg-slate-900/80 border border-indigo-200 dark:border-indigo-800 text-xs text-indigo-700 dark:text-indigo-300 font-semibold"><span id="swwSemanticProgressText">${esc(sa.message || 'Đang nạp ONNX...')}</span></div>`;
                                                }
                                                const pct = Math.round(Number(sa.overallScore || 0) * 100);
                                                const isOffTopic = sa.usedOnnx ? pct < 28 : pct < 12;
                                                const isStrong = sa.usedOnnx ? pct >= 42 : pct >= 25;
                                                return `
                                                    <div id="swwSemanticResultBox" class="p-2.5 rounded-lg bg-white/90 dark:bg-slate-900/90 border border-indigo-200 dark:border-indigo-800 space-y-1.5 text-xs">
                                                        <div class="flex flex-wrap items-center justify-between gap-2">
                                                            <span class="font-extrabold ${isOffTopic ? 'text-rose-700 dark:text-rose-300' : isStrong ? 'text-emerald-700 dark:text-emerald-300' : 'text-amber-700 dark:text-amber-300'}">
                                                                Độ bám đề: ${pct}% (${isOffTopic ? 'Cảnh báo lạc đề' : isStrong ? 'Bám sát trọng tâm' : 'Bám đề trung bình'})
                                                            </span>
                                                            <span class="text-[10px] text-slate-500 dark:text-slate-400">${esc(sa.engine || '')}</span>
                                                        </div>
                                                        ${sa.fallbackNotice ? `<p class="text-[10px] text-amber-700 dark:text-amber-300">${esc(sa.fallbackNotice)}</p>` : ''}
                                                        ${Array.isArray(sa.paragraphScores) && sa.paragraphScores.length ? `
                                                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-0.5">
                                                                ${sa.paragraphScores.map(ps => {
                                                                    const pPct = Math.round(Number(ps.score || 0) * 100);
                                                                    return `<div class="px-2 py-1 rounded border border-slate-200/80 dark:border-slate-700 flex items-center justify-between gap-2 text-[11px]"><span class="truncate text-slate-600 dark:text-slate-300">Đoạn ${ps.index}: ${esc(ps.preview)}</span><span class="font-black tabular-nums ${ps.status === 'aligned' ? 'text-emerald-600 dark:text-emerald-300' : ps.status === 'partial' ? 'text-amber-600 dark:text-amber-300' : 'text-rose-600 dark:text-rose-300'}">${pPct}%</span></div>`;
                                                                }).join('')}
                                                            </div>
                                                        ` : ''}
                                                    </div>
                                                `;
                                            })() : ''}
                                        </div>
                                    ` : ''}
                                </div>
                            `;
                        })() : ''}
                        ${(() => {
                            const annos = Array.isArray(ev.annotations) ? ev.annotations : [];
                            const rawText = String(ev.rawText ?? curDraft ?? '');
                            if (!rawText.trim()) return '';
                            const errCount = annos.filter(a => a.tier === 'error').length;
                            const warnCount = annos.filter(a => a.tier !== 'error').length;
                            let cursor = 0;
                            const chunks = [];
                            annos.forEach((a, idx) => {
                                if (a.start > cursor) {
                                    chunks.push(esc(rawText.slice(cursor, a.start)));
                                }
                                const cls = a.tier === 'error' ? 'sww-anno-error' : 'sww-anno-warn';
                                const activeCls = this.activeAnnotationIdx === idx ? 'sww-anno-active' : '';
                                chunks.push(
                                    `<button type="button" data-anno-idx="${idx}" onclick="SpeakingWritingWorkstation.selectAnnotation(${idx})" class="sww-anno-mark ${cls} ${activeCls}" title="${esc(a.labelVi || a.messageVi || '')}">${esc(rawText.slice(a.start, a.end))}</button>`
                                );
                                cursor = Math.max(cursor, a.end);
                            });
                            if (cursor < rawText.length) {
                                chunks.push(esc(rawText.slice(cursor)));
                            }
                            const activeAnno = this.activeAnnotationIdx !== null ? annos[this.activeAnnotationIdx] : null;
                            const engineBadge = ev.harperUsed
                                ? 'Harper WASM + Luật EN-VN'
                                : (this.harperStatus === 'loading' ? 'Đang tải Harper WASM...' : 'Local NLP');
                            return `
                                <div id="swwInlineAnnotator" class="sww-anno-box p-3 rounded-xl border space-y-2.5">
                                    <div class="flex flex-wrap items-center justify-between gap-2">
                                        <div class="flex flex-wrap items-center gap-2">
                                            <span class="text-[11px] font-extrabold uppercase tracking-wide text-slate-800 dark:text-slate-100">
                                                Soi lỗi trực tiếp trên bài viết
                                            </span>
                                            <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                                                ${engineBadge}
                                            </span>
                                        </div>
                                        <div class="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
                                            <span class="px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-200">${errCount} lỗi đỏ</span>
                                            <span class="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-200">${warnCount} nâng band</span>
                                        </div>
                                    </div>
                                    <div id="swwAnnotatedBody" class="sww-anno-text p-3 rounded-lg border text-sm leading-7 whitespace-pre-wrap">${chunks.join('')}</div>
                                    ${activeAnno ? `
                                        <div id="swwAnnoPopover" class="sww-anno-popover p-3 rounded-lg border space-y-2 text-xs">
                                            <div class="flex items-start justify-between gap-2">
                                                <div class="space-y-0.5">
                                                    <span class="inline-block px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${activeAnno.tier === 'error' ? 'bg-rose-600 text-white' : 'bg-amber-500 text-white'}">${esc(activeAnno.labelVi || activeAnno.kind)}</span>
                                                    <div class="font-bold text-slate-900 dark:text-white pt-1">
                                                        Chỗ đang chọn: <code>${esc(activeAnno.problemText)}</code>
                                                    </div>
                                                </div>
                                                <button type="button" onclick="SpeakingWritingWorkstation.selectAnnotation(${this.activeAnnotationIdx})" class="text-[11px] font-bold text-slate-500 hover:text-slate-800 dark:text-slate-400 cursor-pointer">Đóng ✕</button>
                                            </div>
                                            <p class="text-slate-700 dark:text-slate-200 leading-relaxed">${esc(activeAnno.messageVi || '')}</p>
                                            ${activeAnno.message && activeAnno.message !== activeAnno.messageVi ? `<p class="text-[11px] text-slate-500 dark:text-slate-400">${esc(activeAnno.message)}</p>` : ''}
                                            ${Array.isArray(activeAnno.fixOptions) && activeAnno.fixOptions.length ? `
                                                <div class="flex flex-wrap items-center gap-1.5 pt-1">
                                                    <span class="text-[11px] font-bold text-slate-600 dark:text-slate-300">Sửa 1 chạm:</span>
                                                    ${activeAnno.fixOptions.map((opt, fi) => `
                                                        <button type="button" data-fix-idx="${fi}" onclick="SpeakingWritingWorkstation.applyAnnotationFix(${this.activeAnnotationIdx}, ${fi})" class="sww-anno-fix-btn px-2.5 py-1 rounded-lg text-xs font-extrabold cursor-pointer transition">
                                                            ✓ ${esc(opt.label)}
                                                        </button>
                                                    `).join('')}
                                                </div>
                                            ` : ''}
                                        </div>
                                    ` : annos.length ? `<p class="text-[11px] text-slate-500 dark:text-slate-400">Nhấp vào từng chữ gạch chân đỏ/vàng phía trên để xem giải thích &amp; sửa nhanh 1 chạm.</p>` : `<p class="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">✓ Chưa phát hiện lỗi gạch chân trực tiếp nào trong đoạn văn này.</p>`}
                                </div>
                            `;
                        })()}
                        ${ev.missingKeywords.length ? `<p class="text-xs text-slate-600 dark:text-slate-300"><strong>Gợi ý bổ sung từ khóa:</strong> ${ev.missingKeywords.map(k => `<code>${esc(k)}</code>`).join(', ')}</p>` : ''}
                        ${Array.isArray(ev.diagnostics) && ev.diagnostics.length ? `
                            <div class="p-3 rounded-xl bg-rose-50/80 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 space-y-1">
                                <div class="text-[11px] font-extrabold text-rose-700 dark:text-rose-300 uppercase">Lỗi ngữ pháp &amp; chính tả phát hiện (${ev.diagnostics.length}):</div>
                                <ul class="text-xs text-slate-700 dark:text-slate-200 list-disc pl-4 space-y-0.5">
                                    ${ev.diagnostics.map(d => `<li><strong>${esc(d.msg)}</strong> → Sửa gợi ý: <code>${esc(d.fix)}</code></li>`).join('')}
                                </ul>
                            </div>
                        ` : ''}
                        <div class="pt-1 flex flex-wrap items-center gap-2">
                            <button type="button" id="btnAiGradeWriting" onclick="SpeakingWritingWorkstation.requestAiWritingCritique()" ${this.aiWritingCritique?.loading ? 'disabled' : ''} class="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-xs font-extrabold cursor-pointer transition">
                                <i class="fa-solid fa-wand-magic-sparkles mr-1"></i>${this.aiWritingCritique?.loading ? 'Đang chấm sâu AI...' : 'Chấm sâu & Sửa câu nâng band (AI 0đ)'}
                            </button>
                        </div>
                        ${this.aiWritingCritique ? `
                            <div id="swwAiWritingCritiqueBox" class="p-3 rounded-xl bg-white/90 dark:bg-slate-900 border border-indigo-200/80 dark:border-indigo-800 text-xs space-y-1">
                                <div class="font-extrabold text-indigo-700 dark:text-indigo-300">
                                    <i class="fa-solid fa-wand-magic-sparkles mr-1"></i>Nhận xét AI (${this.aiWritingCritique.loading ? 'Đang phân tích...' : esc(this.aiWritingCritique.engine || 'Rubric')})
                                </div>
                                ${this.aiWritingCritique.loading ? '<p class="text-slate-500">Đang tổng hợp nhận xét...</p>' : `<div class="text-slate-700 dark:text-slate-200 whitespace-pre-line leading-relaxed">${esc(this.aiWritingCritique.feedback)}</div>`}
                            </div>
                        ` : ''}
                    </div>
                ` : ''}

                ${this.showSample ? `
                    <div class="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-1.5">
                        <div class="text-xs font-extrabold text-teal-700 dark:text-teal-300 uppercase">Bài mẫu tham khảo (${esc(prompt.level)})</div>
                        <p class="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">${esc(prompt.sample)}</p>
                    </div>
                ` : ''}
            `;
        }

        _renderSpeakingPane(prompt) {
            const mm = String(Math.floor(this.recordElapsedSec / 60)).padStart(2, '0');
            const ss = String(this.recordElapsedSec % 60).padStart(2, '0');
            const isRoleplay = prompt.mode === 'roleplay';
            const isImpromptu = prompt.mode === 'impromptu';
            const turns = isRoleplay && Array.isArray(prompt.turns) ? prompt.turns : [];
            const activeTurn = isRoleplay ? (turns[this.roleplayTurnIdx] || null) : null;
            const prepSec = Number(prompt.prepSec) || 15;
            const speakSec = Number(prompt.speakSec) || (isRoleplay ? 20 : 30);
            const caps = this.getSpeechCapabilities();
            const rpFinished = isRoleplay && turns.length > 0 && this.roleplayTurnIdx >= turns.length;
            const checklistKey = `${prompt.id}_${this.roleplayTurnIdx}`;
            const curChecklist = (this.roleplayChecklist && this.roleplayChecklist[checklistKey]) || {};

            return `
                <div class="space-y-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <div class="flex flex-wrap items-center gap-1.5">
                            <span class="px-2.5 py-1 rounded-full bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 text-[11px] font-bold">${esc(prompt.level)} · ${esc(prompt.topic)}</span>
                            <span class="px-2.5 py-1 rounded-full text-[11px] font-bold ${isRoleplay ? 'bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-800' : isImpromptu ? 'bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-200/80 dark:border-amber-800' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'}">
                                ${isRoleplay ? `Hội thoại phân nhánh ${turns.length} lượt · ${speakSec}s/lượt` : isImpromptu ? `Phản xạ bấm giờ · ${prepSec}s chuẩn bị / ${speakSec}s nói` : 'Shadowing theo cụm'}
                            </span>
                        </div>
                        <span class="text-[11px] font-bold text-emerald-700 dark:text-emerald-300">100% Cục bộ (0% API) · 0% Giọng AI</span>
                    </div>
                    <h3 class="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">${esc(prompt.title)}</h3>
                    <p class="text-xs text-slate-600 dark:text-slate-300">${esc(prompt.tip)}</p>
                </div>

                ${!caps.hasSpeechRec ? `
                    <div id="swwBrowserFallbackNotice" class="sww-rp-fallback-banner">
                        <div class="flex items-start gap-2.5">
                            <i class="fa-solid fa-circle-info text-amber-600 mt-0.5 shrink-0"></i>
                            <div class="space-y-1 text-xs">
                                <div class="font-extrabold">Chế độ tương thích Safari / iOS / Trình duyệt không hỗ trợ Speech-to-Text trực tiếp</div>
                                <p class="leading-relaxed opacity-90">
                                    Trình duyệt hiện tại không bật Web Speech API tự chép lời. Bạn vẫn luyện bình thường bằng 2 cách:
                                    <strong>(1) Bấm Micro thật ≥ 6 giây</strong> để thu âm tự kiểm âm${isRoleplay ? ' (kèm tích Checklist tự rà ý để qua lượt)' : ''}, hoặc
                                    <strong>(2) Gõ / Dùng micro bàn phím iOS nhập câu tiếng Anh</strong> vào khung bên dưới để chấm từ khóa &amp; rẽ nhánh tức thì.
                                </p>
                            </div>
                        </div>
                    </div>
                ` : ''}

                ${prompt.audioUrl ? `
                    <div class="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-1.5">
                        <div class="text-[11px] font-bold text-slate-500">Audio giọng người thật đi kèm:</div>
                        <audio controls preload="metadata" src="${esc(prompt.audioUrl)}" class="w-full h-9"></audio>
                    </div>
                ` : ''}

                <!-- IPA & Stress Targets -->
                ${prompt.ipaNotes && prompt.ipaNotes.length ? `
                    <div class="flex flex-wrap items-center gap-1.5">
                        <span class="text-[11px] font-bold text-slate-500">Trọng âm / IPA cần chú ý:</span>
                        ${prompt.ipaNotes.map(n => `
                            <button type="button" onclick="if(window.AudioService) window.AudioService.playWord('${esc(String(n).split(/[\s/(]/)[0])}', 'US');" class="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:border-teal-500 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 cursor-pointer" title="Nghe từ đơn nếu có file thu người thật">
                                <i class="fa-solid fa-volume-high text-[10px] text-teal-600 mr-1"></i>${esc(n)}
                            </button>
                        `).join('')}
                    </div>
                ` : ''}

                ${isRoleplay ? `
                    <!-- Interactive Multi-Turn Branching Roleplay Stage -->
                    <div id="swwRoleplayStage" class="sww-rp-stage">
                        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 dark:border-slate-700 pb-2.5">
                            <div class="flex items-center gap-2">
                                <span class="px-2.5 py-1 rounded-full bg-indigo-600 text-white text-[11px] font-extrabold">
                                    ${rpFinished ? `Hoàn tất ${turns.length}/${turns.length} lượt` : `Lượt ${this.roleplayTurnIdx + 1}/${turns.length}`}
                                </span>
                                <span class="text-xs font-bold text-slate-700 dark:text-slate-200">Đối tác: ${esc(prompt.partnerName || 'Partner')}</span>
                            </div>
                            <div class="flex items-center gap-2">
                                ${this.prepRemainingSec > 0 ? `<span id="swwPrepBadge" class="px-2.5 py-1 rounded-full bg-amber-600 text-white text-xs font-extrabold tabular-nums">Chuẩn bị: ${this.prepRemainingSec}s</span>` : ''}
                                <button type="button" id="swwRoleplayResetBtn" onclick="SpeakingWritingWorkstation.resetRoleplaySession()" class="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] font-bold text-slate-700 dark:text-slate-200 hover:border-indigo-500 cursor-pointer">
                                    <i class="fa-solid fa-rotate-left mr-1"></i>Luyện lại hội thoại
                                </button>
                            </div>
                        </div>

                        ${this.roleplayHistory.length ? `
                            <div id="swwRoleplayThread" class="space-y-2.5 max-h-[320px] overflow-y-auto pr-1">
                                ${this.roleplayHistory.map(h => `
                                    <div class="space-y-1.5">
                                        <div class="sww-rp-bubble sww-rp-partner">
                                            <div class="sww-rp-meta">Lượt ${h.turnIdx + 1} · ${esc(prompt.partnerName || 'Partner')}</div>
                                            <div>${esc(h.partnerLine)}</div>
                                        </div>
                                        <div class="sww-rp-bubble sww-rp-user">
                                            <div class="sww-rp-meta flex items-center justify-between gap-2">
                                                <span>Bạn trả lời</span>
                                                <span class="px-1.5 py-0.5 rounded font-extrabold ${(h.evalRes?.total || 0) >= 60 ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300' : 'bg-amber-500/20 text-amber-700 dark:text-amber-300'}">${h.evalRes?.total || 0}/100đ</span>
                                            </div>
                                            <div>${esc(h.userText)}</div>
                                        </div>
                                        <div class="sww-rp-bubble sww-rp-branch">
                                            <div class="sww-rp-meta">
                                                ↳ Phản hồi rẽ nhánh (${esc(h.evalRes?.branchLabel || 'Tiếp nối')})${h.evalRes?.matchedTriggers?.length ? ` · Khớp: ${esc(h.evalRes.matchedTriggers.join(', '))}` : ''}
                                            </div>
                                            <div class="font-semibold">${esc(h.partnerReply)}</div>
                                            ${h.followUpHint ? `<div class="text-[11px] opacity-80 mt-0.5">${esc(h.followUpHint)}</div>` : ''}
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                        ` : ''}

                        ${activeTurn ? `
                            <div id="swwRoleplayActiveTurn" class="sww-rp-active-card">
                                <div class="text-[11px] font-extrabold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                                    Câu hỏi Lượt ${this.roleplayTurnIdx + 1} từ ${esc(prompt.partnerName || 'Đối tác')}
                                </div>
                                <p class="text-sm font-bold text-slate-900 dark:text-white leading-relaxed">“${esc(activeTurn.partnerLine)}”</p>

                                ${Array.isArray(activeTurn.cuePoints) && activeTurn.cuePoints.length ? `
                                    <div class="space-y-1.5 pt-1">
                                        <div class="text-[11px] font-bold text-slate-500 dark:text-slate-300">Tự rà ý chính cho lượt này (Checklist tương tác):</div>
                                        <div class="space-y-1">
                                            ${activeTurn.cuePoints.map((c, idx) => `
                                                <label class="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-200 cursor-pointer">
                                                    <input type="checkbox" ${curChecklist[idx] ? 'checked' : ''} onchange="SpeakingWritingWorkstation.toggleRoleplayChecklist(${idx})" class="mt-0.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
                                                    <span>${esc(c)}</span>
                                                </label>
                                            `).join('')}
                                        </div>
                                    </div>
                                ` : ''}

                                ${Array.isArray(activeTurn.targetKeywords) && activeTurn.targetKeywords.length ? `
                                    <div class="flex flex-wrap items-center gap-1.5 pt-1">
                                        <span class="text-[11px] font-bold text-slate-500">Từ khóa rẽ nhánh nên cài (~${Number(activeTurn.minWords) || 12}+ từ):</span>
                                        ${activeTurn.targetKeywords.map(k => `<span class="px-2 py-0.5 rounded-lg bg-white dark:bg-slate-900 border border-indigo-200/80 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200">${esc(k)}</span>`).join('')}
                                    </div>
                                ` : ''}

                                ${activeTurn.sampleReply ? `
                                    <div class="pt-1">
                                        <button type="button" onclick="SpeakingWritingWorkstation.toggleSample()" aria-expanded="${this.showSample}" class="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 text-xs font-bold hover:border-slate-400 transition cursor-pointer">
                                            <i class="fa-regular ${this.showSample ? 'fa-eye-slash' : 'fa-eye'} mr-1"></i>${this.showSample ? 'Ẩn gợi ý trả lời lượt này' : 'Xem gợi ý trả lời lượt này'}
                                        </button>
                                        ${this.showSample ? `<p class="mt-2 p-3 rounded-xl bg-white/90 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200 leading-relaxed">${esc(activeTurn.sampleReply)}</p>` : ''}
                                    </div>
                                ` : ''}
                            </div>
                        ` : ''}
                    </div>
                ` : isImpromptu ? `
                    <!-- Timed Impromptu Prompt Card -->
                    <div class="p-4 rounded-2xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-800/70 space-y-3">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <div class="text-[11px] font-extrabold uppercase tracking-wider text-amber-800 dark:text-amber-300">Tình huống phản xạ (${speakSec}s · Tối thiểu ${Number(prompt.minWords) || 25} từ)</div>
                            ${this.prepRemainingSec > 0 ? `<span id="swwPrepBadge" class="px-2.5 py-1 rounded-full bg-amber-600 text-white text-xs font-extrabold tabular-nums">Chuẩn bị: ${this.prepRemainingSec}s</span>` : ''}
                        </div>
                        <p class="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white leading-relaxed">${esc(prompt.situation || '')}</p>
                        ${prompt.image ? `<figure class="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"><img src="${esc(prompt.image)}" alt="${esc(prompt.title)}" class="w-full max-h-64 object-cover" /></figure>` : ''}
                        ${Array.isArray(prompt.cuePoints) && prompt.cuePoints.length ? `
                            <ul class="text-xs text-slate-700 dark:text-slate-200 list-disc pl-5 space-y-1">
                                ${prompt.cuePoints.map(c => `<li>${esc(c)}</li>`).join('')}
                            </ul>
                        ` : ''}
                        ${Array.isArray(prompt.targetKeywords) && prompt.targetKeywords.length ? `
                            <div class="flex flex-wrap items-center gap-1.5 pt-1">
                                <span class="text-[11px] font-bold text-slate-500">Từ khóa nên dùng:</span>
                                ${prompt.targetKeywords.map(k => `<span class="px-2 py-0.5 rounded-lg bg-white dark:bg-slate-900 border border-amber-200/80 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200">${esc(k)}</span>`).join('')}
                            </div>
                        ` : ''}
                        ${prompt.sample ? `
                            <div class="pt-1">
                                <button type="button" onclick="SpeakingWritingWorkstation.toggleSample()" aria-expanded="${this.showSample}" class="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 text-xs font-bold hover:border-slate-400 transition cursor-pointer">
                                    <i class="fa-regular ${this.showSample ? 'fa-eye-slash' : 'fa-eye'} mr-1"></i>${this.showSample ? 'Ẩn gợi ý bài nói mẫu' : 'Xem gợi ý bài nói mẫu'}
                                </button>
                                ${this.showSample ? `<p class="mt-2 p-3 rounded-xl bg-white/90 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200 leading-relaxed">${esc(prompt.sample)}</p>` : ''}
                            </div>
                        ` : ''}
                    </div>
                ` : `
                    <!-- Lines to read aloud -->
                    <div class="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700 space-y-2.5">
                        <div class="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">Văn bản luyện nói (ngắt nhịp tại dấu /)</div>
                        ${(prompt.lines || []).map((ln, idx) => `
                            <p class="text-sm sm:text-base font-semibold text-slate-900 dark:text-white leading-relaxed">
                                <span class="text-xs font-bold text-teal-600 mr-1.5">${idx + 1}.</span>${esc(ln)}
                            </p>
                        `).join('')}
                    </div>
                `}

                <!-- Native Microphone Recorder Toolbar -->
                <div role="toolbar" aria-label="Điều khiển ghi âm Micro" class="flex flex-wrap items-center gap-2.5 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
                    ${(isImpromptu || (isRoleplay && !rpFinished)) && !this.isRecording ? `
                        <button type="button" id="swwPrepStartBtn" onclick="SpeakingWritingWorkstation.startPrepTimer()" class="px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold flex items-center gap-2 transition cursor-pointer">
                            <i class="fa-solid fa-stopwatch"></i>
                            <span>Bấm giờ chuẩn bị ${prepSec}s → Tự thu âm</span>
                        </button>
                    ` : ''}
                    ${!this.isRecording ? `
                        <button type="button" id="swwRecordStartBtn" onclick="SpeakingWritingWorkstation.startRecording()" class="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center gap-2 transition cursor-pointer">
                            <i class="fa-solid fa-microphone"></i>
                            <span>${isRoleplay ? 'Trả lời qua Micro thật' : 'Bắt đầu thu âm (Micro thật)'}</span>
                        </button>
                    ` : `
                        <button type="button" id="swwRecordStopBtn" onclick="SpeakingWritingWorkstation.stopRecording()" class="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-2 transition cursor-pointer">
                            <i class="fa-solid fa-stop"></i>
                            <span>Dừng &amp; ${isRoleplay ? 'Gửi lượt' : 'Nghe lại'} (<span id="swwMicTimer">${mm}:${ss}</span>)</span>
                        </button>
                    `}

                    <button type="button" id="swwMarkSpeakingBtn" onclick="SpeakingWritingWorkstation.markSpeakingDone()" class="ml-auto px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer">
                        <i class="fa-solid fa-circle-check"></i>
                        <span>Đánh dấu đã luyện nói</span>
                    </button>
                </div>

                ${this.isRecording ? `
                    <div class="p-3 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800 text-xs">
                        <div class="font-bold text-indigo-700 dark:text-indigo-300 mb-1">
                            ${caps.hasSpeechRec ? '🎙️ Nhận diện giọng nói trực tiếp (en-US):' : '🎙️ Đang thu âm Micro thật (chế độ Safari/không Speech-to-Text):'}
                        </div>
                        <div id="swwLiveTranscript" class="text-slate-800 dark:text-slate-200 font-mono">
                            ${esc(this.spokenTranscript || (caps.hasSpeechRec ? 'Đang lắng nghe tiếng Anh của bạn...' : 'Cứ nói bình thường vào Micro — sau khi bấm Dừng bạn có thể nghe lại hoặc gửi câu trả lời.'))}
                        </div>
                    </div>
                ` : ''}

                ${isRoleplay && !rpFinished ? `
                    <div class="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700 space-y-2">
                        <label for="swwRoleplayInput" class="block text-[11px] font-bold text-slate-600 dark:text-slate-300">
                            ${caps.hasSpeechRec
                                ? `Phản hồi Lượt ${this.roleplayTurnIdx + 1}/${turns.length} (tự điền từ Micro hoặc gõ/dán để máy rẽ nhánh câu hỏi tiếp theo):`
                                : `Gõ / Dán câu trả lời nhanh (Safari iOS — Lượt ${this.roleplayTurnIdx + 1}/${turns.length}), hoặc dùng bản thu Micro ≥ 6s + bấm Gửi lượt:`}
                        </label>
                        <div class="flex flex-wrap gap-2">
                            <input id="swwRoleplayInput" type="text" value="${esc(this.spokenTranscript || this.roleplayDraft || '')}" oninput="SpeakingWritingWorkstation.spokenTranscript = this.value; SpeakingWritingWorkstation.roleplayDraft = this.value" placeholder="Nhập hoặc đọc câu trả lời tiếng Anh cho lượt ${this.roleplayTurnIdx + 1}..." class="flex-1 min-w-[200px] px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-900 dark:text-white" />
                            <button type="button" id="swwRoleplaySubmitBtn" onclick="SpeakingWritingWorkstation.submitRoleplayTurn(document.getElementById('swwRoleplayInput')?.value)" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer">
                                Gửi Lượt ${this.roleplayTurnIdx + 1}/${turns.length}
                            </button>
                        </div>
                    </div>
                ` : !isRoleplay ? `
                    <div class="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700 space-y-2">
                        <label for="swwSpokenInput" class="block text-[11px] font-bold text-slate-600 dark:text-slate-300">
                            Chấm phát âm tự động từng từ &amp; âm cuối (0% giọng AI — tự điền từ Micro hoặc gõ/dán để kiểm tra):
                        </label>
                        <div class="flex flex-wrap gap-2">
                            <input id="swwSpokenInput" type="text" value="${esc(this.spokenTranscript || '')}" oninput="SpeakingWritingWorkstation.spokenTranscript = this.value" placeholder="Giọng nói nhận diện hoặc nhập câu bạn vừa nói..." class="flex-1 min-w-[200px] px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-900 dark:text-white" />
                            <button type="button" id="swwGradeSpeakingBtn" onclick="SpeakingWritingWorkstation.evaluateSpeakingTranscript(document.getElementById('swwSpokenInput')?.value)" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer">
                                Chấm Phát Âm
                            </button>
                        </div>
                    </div>
                ` : ''}

                ${this.lastSpeakingEval ? (() => {
                    const se = this.lastSpeakingEval;
                    const isImpRes = se.mode === 'impromptu' || se.mode === 'roleplay';
                    const titleText = se.mode === 'roleplay'
                        ? (rpFinished
                            ? (se.passed ? '✓ Đạt chuẩn Hội thoại phân nhánh' : 'Cần luyện lại để đạt ≥ 65/100 điểm')
                            : `Nhịp Lượt ${this.roleplayTurnIdx}/${turns.length}: ${se.passed ? '✓ Hợp ngữ cảnh' : 'Nên bổ sung từ khóa'}`)
                        : (se.passed ? (isImpRes ? '✓ Đạt chuẩn Phản xạ & Từ khóa' : '✓ Đạt chuẩn Phát âm & Lưu loát') : 'Cần luyện lại các mục đánh dấu đỏ/cam (Cần ≥ 65 điểm)');
                    return `
                        <div id="swwSpeakingResult" class="p-4 rounded-2xl border ${se.passed ? 'border-emerald-300 bg-emerald-50/70 dark:bg-emerald-950/30 dark:border-emerald-800' : 'border-amber-300 bg-amber-50/70 dark:bg-amber-950/30 dark:border-amber-800'} space-y-3">
                            <div class="flex items-center justify-between gap-2">
                                <span class="text-sm font-extrabold ${se.passed ? 'text-emerald-800 dark:text-emerald-200' : 'text-amber-800 dark:text-amber-200'}">
                                    ${titleText}
                                </span>
                                <span class="text-xl font-black tabular-nums text-slate-900 dark:text-white">${se.total}/100${Number.isFinite(se.toeicScaled) ? ` <span class="text-xs font-extrabold text-indigo-600 dark:text-indigo-300">· ~${se.toeicScaled}/200 TOEIC</span>` : ''}</span>
                            </div>
                            <div class="grid grid-cols-3 gap-2 text-xs">
                                <div class="p-2 rounded-xl bg-white/90 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-700"><div class="text-[10px] font-bold text-slate-400 uppercase">${isImpRes ? `Từ khóa mục tiêu (${se.hits}/${se.totalTarget})` : 'Chuẩn từ &amp; âm cuối'}</div><div class="font-extrabold">${se.accuracyScore}/${isImpRes ? 40 : 50}</div></div>
                                <div class="p-2 rounded-xl bg-white/90 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-700"><div class="text-[10px] font-bold text-slate-400 uppercase">${isImpRes ? 'Độ đầy đủ &amp; Ý' : `Độ đầy đủ (${se.hits}/${se.totalTarget})`}</div><div class="font-extrabold">${se.completenessScore}/${isImpRes ? 40 : 30}</div></div>
                                <div class="p-2 rounded-xl bg-white/90 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-700"><div class="text-[10px] font-bold text-slate-400 uppercase">Tốc độ (${se.wpm} WPM)</div><div class="font-extrabold">${se.fluencyScore}/20</div></div>
                            </div>
                            <div class="flex flex-wrap gap-1.5 leading-relaxed">
                                ${se.wordTokens.map(t => `<span class="px-2 py-0.5 rounded-md text-xs font-bold ${t.status === 'hit' ? 'bg-emerald-100 text-emerald-800' : t.status === 'near' ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'}">${esc(t.orig)}</span>`).join('')}
                            </div>
                            ${se.missedEndings.length ? `<p class="text-xs text-amber-800 dark:text-amber-300"><strong>Chú ý âm cuối (-s/-ed/-t):</strong> ${se.missedEndings.map(w => `<code>${esc(w)}</code>`).join(', ')}</p>` : ''}
                            ${se.numberSwaps && se.numberSwaps.length ? `<p class="text-xs text-rose-700 dark:text-rose-300"><strong>Nhầm cặp số -teen/-ty:</strong> ${se.numberSwaps.map(w => `<code>${esc(w)}</code>`).join(', ')}</p>` : ''}
                            ${se.acousticSummary ? `<p class="text-xs text-slate-600 dark:text-slate-300"><strong>Tín hiệu Micro:</strong> Độ rõ RMS ${se.acousticSummary.peakRms} · Tỉ lệ nói ${se.acousticSummary.speechActivePct}% · Ngắt lâu nhất ${se.acousticSummary.maxPauseSec}s</p>` : ''}
                            ${se.feedback ? `<p class="text-xs text-slate-700 dark:text-slate-200 whitespace-pre-line leading-relaxed border-t border-slate-200/70 dark:border-slate-700 pt-2">${esc(se.feedback)}</p>` : ''}
                        </div>
                    `;
                })() : ''}

                ${this.lastSpeakingEval || this.recordedUrl ? `
                    <div class="flex flex-wrap items-center gap-2">
                        <button type="button" id="btnAiGradeSpeaking" onclick="SpeakingWritingWorkstation.requestAiSpeakingCritique()" ${this.aiSpeakingCritique?.loading ? 'disabled' : ''} class="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-xs font-extrabold cursor-pointer transition">
                            <i class="fa-solid fa-wand-magic-sparkles mr-1"></i>${this.aiSpeakingCritique?.loading ? 'Đang phân tích audio/bài nói...' : 'Chấm sâu Phát âm & Nội dung (AI 0đ)'}
                        </button>
                    </div>
                ` : ''}

                ${this.aiSpeakingCritique ? `
                    <div id="swwAiSpeakingCritiqueBox" class="p-3.5 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800 text-xs space-y-1.5">
                        <div class="font-extrabold text-indigo-700 dark:text-indigo-300">
                            <i class="fa-solid fa-wand-magic-sparkles mr-1"></i>Nhận xét AI Speaking (${this.aiSpeakingCritique.loading ? 'Đang phân tích...' : esc(this.aiSpeakingCritique.engine || 'Rubric')})
                        </div>
                        ${this.aiSpeakingCritique.loading ? '<p class="text-slate-500">Đang phân tích phát âm & câu trả lời...</p>' : `<div class="text-slate-700 dark:text-slate-200 whitespace-pre-line leading-relaxed">${esc(this.aiSpeakingCritique.feedback)}</div>`}
                    </div>
                ` : ''}

                ${this.recordedUrl ? `
                    <div class="p-3.5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 space-y-2">
                        <div class="text-xs font-bold text-emerald-800 dark:text-emerald-200">
                            <i class="fa-solid fa-ear-listen mr-1.5"></i>Bản thu giọng chính bạn — Nghe lại để tự rà âm cuối &amp; ngắt nhịp:
                        </div>
                        <audio id="swwUserPlayback" controls src="${this.recordedUrl}" class="w-full h-10"></audio>
                    </div>
                ` : ''}
            `;
        }
    }

    window.SpeakingWritingWorkstation = new SpeakingWritingStudio();
}(window, document));
