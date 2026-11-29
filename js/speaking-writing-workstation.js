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

            this.writingDone = this._loadDoneMap('cefr_writing_done_v1');
            this.speakingDone = this._loadDoneMap('cefr_speaking_done_v1');
            this.history = this._loadHistory();
        }

        _loadDoneMap(key) {
            try {
                const raw = JSON.parse(localStorage.getItem(key) || '{}');
                return raw && typeof raw === 'object' ? raw : {};
            } catch (e) {
                return {};
            }
        }

        _saveDoneMap(key, map) {
            try {
                localStorage.setItem(key, JSON.stringify(map));
            } catch (e) {}
        }

        _loadHistory() {
            const h = this._loadDoneMap('cefr_sww_history_v1');
            return {
                bestWriting: (h.bestWriting && typeof h.bestWriting === 'object') ? h.bestWriting : {},
                bestSpeaking: (h.bestSpeaking && typeof h.bestSpeaking === 'object') ? h.bestSpeaking : {},
                mistakeCounts: (h.mistakeCounts && typeof h.mistakeCounts === 'object') ? h.mistakeCounts : {},
                recent: Array.isArray(h.recent) ? h.recent : []
            };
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
        }

        open(opts = {}) {
            if (opts.mode === 'writing' || opts.mode === 'speaking') {
                this.mode = opts.mode;
            }
            if (opts.level && LEVELS.includes(String(opts.level).toUpperCase())) {
                this.level = String(opts.level).toUpperCase();
                const firstW = WRITING_PROMPTS.find(p => p.level === this.level);
                if (firstW) this.selectedWritingId = firstW.id;
                const firstS = SPEAKING_PROMPTS.find(p => p.level === this.level);
                if (firstS) this.selectedSpeakingId = firstS.id;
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

        setMode(mode) {
            this.stopRecording(true);
            this.mode = mode === 'speaking' ? 'speaking' : 'writing';
            this.statusMessage = '';
            this.render();
        }

        setLevel(level) {
            if (!LEVELS.includes(level)) return;
            this.stopRecording(true);
            this.level = level;
            this.customTranscriptTrack = null;
            const w = WRITING_PROMPTS.find(p => p.level === level);
            if (w) this.selectedWritingId = w.id;
            const s = SPEAKING_PROMPTS.find(p => p.level === level);
            if (s) this.selectedSpeakingId = s.id;
            this.lastEvaluation = null;
            this.lastSpeakingEval = null;
            this.aiWritingCritique = null;
            this.showSample = false;
            this.statusMessage = '';
            this.render();
        }

        selectPrompt(id) {
            this.stopRecording(true);
            if (this.mode === 'writing') {
                this.selectedWritingId = id;
                this.lastEvaluation = null;
                this.aiWritingCritique = null;
                this.showSample = false;
            } else {
                this.customTranscriptTrack = null;
                this.selectedSpeakingId = id;
                this.lastSpeakingEval = null;
                this.spokenTranscript = '';
            }
            this.render();
        }

        getActiveWritingPrompt() {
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
            this._saveDoneMap('cefr_sww_drafts_v1', this.drafts);
            const counterEl = document.getElementById('swwWordCounter');
            if (counterEl) {
                const count = String(value || '').trim() ? String(value || '').trim().split(/\s+/).filter(Boolean).length : 0;
                counterEl.textContent = `${count} / tối thiểu ${prompt.minWords} từ`;
            }
        }

        submitWriting(ev) {
            if (ev) ev.preventDefault();
            const prompt = this.getActiveWritingPrompt();
            const area = document.getElementById('swwWritingArea');
            const text = area ? area.value : (this.drafts[prompt.id] || '');
            this.drafts[prompt.id] = text;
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
            this.lastEvaluation = result;
            this._recordAttempt('writing', prompt.id, result.total, (result.diagnostics || []).map(d => d.msg));
            this.aiWritingCritique = {
                loading: false,
                engine: result.engine || 'Local Grammar & Rubric Engine (0% API)',
                feedback: result.feedback || ''
            };

            if (result.passed) {
                const arr = new Set(Array.isArray(this.writingDone[prompt.level]) ? this.writingDone[prompt.level] : []);
                arr.add(prompt.id);
                this.writingDone[prompt.level] = Array.from(arr);
                this._saveDoneMap('cefr_writing_done_v1', this.writingDone);
                this.statusMessage = `Đạt ${result.total}/100 điểm Rubric (${prompt.level}) — Đã ghi nhận tín chỉ Luyện Viết!`;
                if (window.PersonalizedRoadmapEngine && typeof window.PersonalizedRoadmapEngine.syncCefrCredits === 'function') {
                    window.PersonalizedRoadmapEngine.syncCefrCredits();
                }
            } else {
                this.statusMessage = `Đạt ${result.total}/100 điểm — Bổ sung thêm độ dài (≥ ${prompt.minWords} từ) hoặc sửa lỗi ngữ pháp để qua mức 65 điểm.`;
            }

            this.render();
        }

        toggleSample() {
            this.showSample = !this.showSample;
            this.render();
        }

        evaluateSpeakingTranscript(rawSpoken, elapsedSec = 0) {
            const prompt = this.getActiveSpeakingPrompt();
            const spoken = String(rawSpoken || this.spokenTranscript || '').trim();
            this.spokenTranscript = spoken;
            const acoustic = this.micStats && this.micStats.samples >= 3 ? { ...this.micStats } : null;
            const evalRes = (window.LocalWritingSpeakingGrader && typeof window.LocalWritingSpeakingGrader.gradeSpeaking === 'function')
                ? window.LocalWritingSpeakingGrader.gradeSpeaking(spoken, prompt, { elapsedSec: Number(elapsedSec || this.recordElapsedSec || 0), acousticStats: acoustic })
                : { total: 0, passed: false, spoken, wpm: 0, accuracyScore: 0, completenessScore: 0, fluencyScore: 0, hits: 0, nears: 0, totalTarget: 1, wordTokens: [], missedEndings: [], numberSwaps: [], missedWords: [], feedback: '' };
            this.micStats = null;
            this.lastSpeakingEval = evalRes;
            if (spoken) this._recordAttempt('speaking', prompt.id, evalRes.total);
            if (evalRes.passed) {
                this.markSpeakingDone(true);
                this.statusMessage = `Chuẩn phát âm ${evalRes.total}/100 (${evalRes.hits}/${evalRes.totalTarget} từ khớp, ${evalRes.wpm} WPM) — Đã đạt tín chỉ Luyện Nói!`;
            } else {
                this.statusMessage = spoken
                    ? `Đạt ${evalRes.total}/100 (${evalRes.hits}/${evalRes.totalTarget} từ khớp, ${evalRes.wpm} WPM) — Tập trung rà lại các từ màu cam/đỏ để vượt 65 điểm.`
                    : 'Chưa nhận được giọng nói tiếng Anh rõ ràng — Hãy nói gần Micro hoặc nhập câu bạn đọc vào ô kiểm tra bên dưới.';
            }
            this.render();
            return evalRes;
        }

        async startRecording() {
            if (this.isRecording) return;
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
                    this.recordedUrl = blob.size > 0 ? URL.createObjectURL(blob) : '';
                    const elapsed = Math.max(1, Math.floor((Date.now() - this.recordStartTs) / 1000));
                    this._cleanupStream();
                    this.isRecording = false;
                    if (this.spokenTranscript.trim()) {
                        this.evaluateSpeakingTranscript(this.spokenTranscript, elapsed);
                        return;
                    }
                    this.statusMessage = this.recordedUrl
                        ? 'Đã lưu bản thu giọng chính bạn! Bấm Play bên dưới để tự kiểm âm hoặc dán transcript vừa đọc để AI chấm từng từ.'
                        : 'Không thu được tín hiệu âm thanh từ Micro.';
                    this.render();
                };
                this.mediaRecorder.start();
                this.isRecording = true;
                this.recordStartTs = Date.now();
                this.recordElapsedSec = 0;
                this.statusMessage = 'Đang thu âm qua Micro... Đọc rõ theo từng cụm vạch ngắt (/).';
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

            const writingList = WRITING_PROMPTS.filter(p => p.level === this.level);
            const speakingList = SPEAKING_PROMPTS.filter(p => p.level === this.level);
            const activeW = this.getActiveWritingPrompt();
            const activeS = this.getActiveSpeakingPrompt();
            const curDraft = this.drafts[activeW.id] || '';
            const wordCountNow = curDraft.trim() ? curDraft.trim().split(/\s+/).filter(Boolean).length : 0;

            const totalWritingDone = Object.values(this.writingDone).reduce((s, a) => s + (Array.isArray(a) ? a.length : 0), 0);
            const totalSpeakingDone = Object.values(this.speakingDone).reduce((s, a) => s + (Array.isArray(a) ? a.length : 0), 0);

            container.innerHTML = `
                <div class="max-w-5xl mx-auto p-3 sm:p-5 space-y-4">
                    <!-- Header Banner -->
                    <section class="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4 shadow-2xs">
                        <div class="flex flex-wrap items-start justify-between gap-3">
                            <div>
                                <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold uppercase tracking-wider border border-emerald-200/80 dark:border-emerald-900">
                                    <i class="fa-solid fa-microphone-lines"></i>
                                    <span>Xưởng Viết &amp; Nói CEFR A1 → C2 · 0% Giọng AI</span>
                                </div>
                                <h1 class="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-2 tracking-tight">
                                    Phòng Thực Hành Viết &amp; Tự Thu Âm Luyện Nói
                                </h1>
                                <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                                    Chấm bài viết theo Rubric 4 tiêu chí &amp; tự thu âm Micro nghe lại để chỉnh âm (không dùng giọng AI).
                                </p>
                            </div>
                            <div class="flex items-center gap-3 text-xs">
                                <div class="px-3 py-2 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-center">
                                    <div class="text-[10px] font-bold uppercase text-slate-400">Viết đạt chuẩn</div>
                                    <div class="text-base font-extrabold text-slate-900 dark:text-white tabular-nums">${totalWritingDone}/${WRITING_PROMPTS.length}</div>
                                </div>
                                <div class="px-3 py-2 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-center">
                                    <div class="text-[10px] font-bold uppercase text-slate-400">Nói hoàn thành</div>
                                    <div class="text-base font-extrabold text-slate-900 dark:text-white tabular-nums">${totalSpeakingDone}/${SPEAKING_PROMPTS.length}</div>
                                </div>
                            </div>
                        </div>

                        <!-- Skill Mode Tabs + Level Filter -->
                        <div class="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-slate-100 dark:border-slate-800">
                            <div role="tablist" aria-label="Chọn chế độ luyện Viết hoặc Nói" onkeydown="SpeakingWritingWorkstation.handleTabKeydown(event)" class="inline-flex p-1 rounded-2xl bg-slate-100 dark:bg-slate-800 gap-1">
                                <button id="swwTabWriting" type="button" role="tab" aria-selected="${this.mode === 'writing'}" tabindex="${this.mode === 'writing' ? '0' : '-1'}" onclick="SpeakingWritingWorkstation.setMode('writing')" class="px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${this.mode === 'writing' ? 'bg-slate-900 text-white dark:bg-teal-600 shadow-xs' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'}">
                                    <i class="fa-solid fa-pen-nib mr-1.5"></i>Luyện Viết (Writing Lab)
                                </button>
                                <button id="swwTabSpeaking" type="button" role="tab" aria-selected="${this.mode === 'speaking'}" tabindex="${this.mode === 'speaking' ? '0' : '-1'}" onclick="SpeakingWritingWorkstation.setMode('speaking')" class="px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${this.mode === 'speaking' ? 'bg-slate-900 text-white dark:bg-teal-600 shadow-xs' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'}">
                                    <i class="fa-solid fa-microphone mr-1.5"></i>Luyện Nói (Micro Mirror)
                                </button>
                            </div>

                            <div role="group" aria-label="Chọn cấp độ CEFR" class="flex flex-wrap items-center gap-1.5">
                                ${LEVELS.map(lvl => `
                                    <button type="button" aria-pressed="${this.level === lvl}" onclick="SpeakingWritingWorkstation.setLevel('${lvl}')" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${this.level === lvl ? 'bg-teal-600 text-white border-teal-600' : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-400'}">${lvl}</button>
                                `).join('')}
                            </div>
                        </div>

                        <!-- Accessible live status banner -->
                        <p id="swwStatus" role="status" aria-live="polite" class="${this.statusMessage ? 'text-xs font-semibold px-3.5 py-2 rounded-xl bg-teal-50 dark:bg-teal-950/40 text-teal-800 dark:text-teal-200 border border-teal-200 dark:border-teal-800' : 'sr-only'}">${esc(this.statusMessage)}</p>
                    </section>

                    <!-- Main Split Grid -->
                    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                        <!-- Left Prompt Picker -->
                        <aside class="lg:col-span-4 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-2">
                            <h2 class="text-xs font-extrabold uppercase tracking-wider text-slate-500 px-1">
                                ${this.mode === 'writing' ? `Đề Viết CEFR ${this.level}` : `Bài Nói CEFR ${this.level}`}
                            </h2>
                            <div class="space-y-1.5">
                                ${(this.mode === 'writing' ? writingList : speakingList).map(item => {
                                    const isActive = (this.mode === 'writing' ? activeW.id : activeS.id) === item.id;
                                    const doneArr = (this.mode === 'writing' ? this.writingDone[item.level] : this.speakingDone[item.level]) || [];
                                    const isDone = Array.isArray(doneArr) && doneArr.includes(item.id);
                                    const best = (this.mode === 'writing' ? this.history.bestWriting[item.id] : this.history.bestSpeaking[item.id]) || 0;
                                    return `
                                        <button type="button" onclick="SpeakingWritingWorkstation.selectPrompt('${item.id}')" class="w-full text-left p-3 rounded-2xl border transition cursor-pointer ${isActive ? 'bg-slate-900 text-white border-slate-900 dark:bg-teal-600 dark:border-teal-600' : 'bg-slate-50/70 dark:bg-slate-800/60 border-slate-200/80 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-slate-400'}">
                                            <div class="flex items-center justify-between gap-2 text-[10.5px] font-bold opacity-80">
                                                <span>${esc(this.mode === 'writing' ? item.category : item.topic)}</span>
                                                <span class="flex items-center gap-1">${best > 0 ? `<span class="opacity-75">${best}đ</span>` : ''}${isDone ? '<span class="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300">✓ Đạt</span>' : ''}</span>
                                            </div>
                                            <div class="text-xs font-bold leading-snug mt-1">${esc(item.title)}</div>
                                        </button>
                                    `;
                                }).join('')}
                            </div>
                        </aside>

                        <!-- Right Workspace -->
                        <section class="lg:col-span-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
                            ${this.mode === 'writing' ? this._renderWritingPane(activeW, curDraft, wordCountNow) : this._renderSpeakingPane(activeS)}
                        </section>
                    </div>
                </div>
            `;
        }

        _renderWritingPane(prompt, curDraft, wordCountNow) {
            const ev = this.lastEvaluation;
            const topMistakes = Object.entries(this.history.mistakeCounts || {}).sort((a, b) => b[1] - a[1]).slice(0, 2);
            return `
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

                <form id="swwWritingForm" onsubmit="SpeakingWritingWorkstation.submitWriting(event)" class="space-y-3">
                    <label for="swwWritingArea" class="block text-xs font-bold text-slate-800 dark:text-slate-200">
                        Bài viết của bạn (nhấn Ctrl + Enter để chấm nhanh):
                    </label>
                    <textarea id="swwWritingArea" name="writingDraft" rows="7" aria-describedby="swwWritingGuide" oninput="SpeakingWritingWorkstation.handleWritingInput(this.value)" onkeydown="if(!event.isComposing && event.ctrlKey && event.key==='Enter'){event.preventDefault();SpeakingWritingWorkstation.submitWriting();}" placeholder="Write your English response here..." style="field-sizing: content; width: 100%; min-block-size: 7lh; max-block-size: 16lh; font-size: max(1rem, 1em);" class="rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-4 text-slate-900 dark:text-white focus:outline-none focus:border-teal-600 transition">${esc(curDraft)}</textarea>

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
                            <span class="text-xl font-black tabular-nums text-slate-900 dark:text-white">${ev.total}/100</span>
                        </div>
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
                        ${ev.missingKeywords.length ? `<p class="text-xs text-slate-600 dark:text-slate-300"><strong>Gợi ý bổ sung từ khóa:</strong> ${ev.missingKeywords.map(k => `<code>${esc(k)}</code>`).join(', ')}</p>` : ''}
                        ${Array.isArray(ev.diagnostics) && ev.diagnostics.length ? `
                            <div class="p-3 rounded-xl bg-rose-50/80 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 space-y-1">
                                <div class="text-[11px] font-extrabold text-rose-700 dark:text-rose-300 uppercase">Lỗi ngữ pháp &amp; chính tả phát hiện (${ev.diagnostics.length}):</div>
                                <ul class="text-xs text-slate-700 dark:text-slate-200 list-disc pl-4 space-y-0.5">
                                    ${ev.diagnostics.map(d => `<li><strong>${esc(d.msg)}</strong> → Sửa gợi ý: <code>${esc(d.fix)}</code></li>`).join('')}
                                </ul>
                            </div>
                        ` : ''}
                        ${this.aiWritingCritique ? `
                            <div id="swwAiCritiqueBox" class="p-3 rounded-xl bg-white/90 dark:bg-slate-900 border border-indigo-200/80 dark:border-indigo-800 text-xs space-y-1">
                                <div class="font-extrabold text-indigo-700 dark:text-indigo-300">
                                    <i class="fa-solid fa-wand-magic-sparkles mr-1"></i>Nhận xét chi tiết (${this.aiWritingCritique.loading ? 'Đang phân tích...' : esc(this.aiWritingCritique.engine || 'Rubric')})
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
            return `
                <div class="space-y-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <span class="px-2.5 py-1 rounded-full bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 text-[11px] font-bold">${esc(prompt.level)} · ${esc(prompt.topic)}</span>
                        <span class="text-[11px] font-bold text-emerald-700 dark:text-emerald-300">100% Thu âm Micro thật · 0% Giọng AI</span>
                    </div>
                    <h3 class="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">${esc(prompt.title)}</h3>
                    <p class="text-xs text-slate-600 dark:text-slate-300">${esc(prompt.tip)}</p>
                </div>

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

                <!-- Lines to read aloud -->
                <div class="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700 space-y-2.5">
                    <div class="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">Văn bản luyện nói (ngắt nhịp tại dấu /)</div>
                    ${(prompt.lines || []).map((ln, idx) => `
                        <p class="text-sm sm:text-base font-semibold text-slate-900 dark:text-white leading-relaxed">
                            <span class="text-xs font-bold text-teal-600 mr-1.5">${idx + 1}.</span>${esc(ln)}
                        </p>
                    `).join('')}
                </div>

                <!-- Native Microphone Recorder Toolbar -->
                <div role="toolbar" aria-label="Điều khiển ghi âm Micro" class="flex flex-wrap items-center gap-2.5 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
                    ${!this.isRecording ? `
                        <button type="button" id="swwRecordStartBtn" onclick="SpeakingWritingWorkstation.startRecording()" class="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center gap-2 transition cursor-pointer">
                            <i class="fa-solid fa-microphone"></i>
                            <span>Bắt đầu thu âm (Micro thật)</span>
                        </button>
                    ` : `
                        <button type="button" id="swwRecordStopBtn" onclick="SpeakingWritingWorkstation.stopRecording()" class="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-2 transition cursor-pointer">
                            <i class="fa-solid fa-stop"></i>
                            <span>Dừng &amp; Nghe lại (<span id="swwMicTimer">${mm}:${ss}</span>)</span>
                        </button>
                    `}

                    <button type="button" id="swwMarkSpeakingBtn" onclick="SpeakingWritingWorkstation.markSpeakingDone()" class="ml-auto px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer">
                        <i class="fa-solid fa-circle-check"></i>
                        <span>Đánh dấu đã luyện nói</span>
                    </button>
                </div>

                ${this.isRecording ? `
                    <div class="p-3 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800 text-xs">
                        <div class="font-bold text-indigo-700 dark:text-indigo-300 mb-1">🎙️ Nhận diện giọng nói trực tiếp (en-US):</div>
                        <div id="swwLiveTranscript" class="text-slate-800 dark:text-slate-200 font-mono">${esc(this.spokenTranscript || 'Đang lắng nghe tiếng Anh của bạn...')}</div>
                    </div>
                ` : ''}

                <div class="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700 space-y-2">
                    <label for="swwSpokenInput" class="block text-[11px] font-bold text-slate-600 dark:text-slate-300">
                        Chấm phát âm tự động từng từ &amp; âm cuối (0% giọng AI — tự điền từ Micro hoặc gõ/dán để kiểm tra):
                    </label>
                    <div class="flex flex-wrap gap-2">
                        <input id="swwSpokenInput" type="text" value="${esc(this.spokenTranscript || '')}" oninput="SpeakingWritingWorkstation.spokenTranscript = this.value" placeholder="Giọng nói nhận diện hoặc nhập câu bạn vừa đọc..." class="flex-1 min-w-[200px] px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-900 dark:text-white" />
                        <button type="button" id="swwGradeSpeakingBtn" onclick="SpeakingWritingWorkstation.evaluateSpeakingTranscript(document.getElementById('swwSpokenInput')?.value)" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer">
                            Chấm Phát Âm
                        </button>
                    </div>
                </div>

                ${this.lastSpeakingEval ? (() => {
                    const se = this.lastSpeakingEval;
                    return `
                        <div id="swwSpeakingResult" class="p-4 rounded-2xl border ${se.passed ? 'border-emerald-300 bg-emerald-50/70 dark:bg-emerald-950/30 dark:border-emerald-800' : 'border-amber-300 bg-amber-50/70 dark:bg-amber-950/30 dark:border-amber-800'} space-y-3">
                            <div class="flex items-center justify-between gap-2">
                                <span class="text-sm font-extrabold ${se.passed ? 'text-emerald-800 dark:text-emerald-200' : 'text-amber-800 dark:text-amber-200'}">
                                    ${se.passed ? '✓ Đạt chuẩn Phát âm & Lưu loát' : 'Cần luyện lại các từ đánh dấu đỏ/cam (Cần ≥ 65 điểm)'}
                                </span>
                                <span class="text-xl font-black tabular-nums text-slate-900 dark:text-white">${se.total}/100</span>
                            </div>
                            <div class="grid grid-cols-3 gap-2 text-xs">
                                <div class="p-2 rounded-xl bg-white/90 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-700"><div class="text-[10px] font-bold text-slate-400 uppercase">Chuẩn từ &amp; âm cuối</div><div class="font-extrabold">${se.accuracyScore}/50</div></div>
                                <div class="p-2 rounded-xl bg-white/90 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-700"><div class="text-[10px] font-bold text-slate-400 uppercase">Độ đầy đủ (${se.hits}/${se.totalTarget})</div><div class="font-extrabold">${se.completenessScore}/30</div></div>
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
