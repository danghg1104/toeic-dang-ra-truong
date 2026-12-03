const fs = require('fs');
const path = require('path');
const vm = require('vm');
const zlib = require('zlib');
const crypto = require('crypto');
const { PDFParse } = require(path.join(__dirname, '..', 'node_modules', 'pdf-parse'));

const ROOT = path.resolve(__dirname, '..');
const DEFAULT_RAW_DIR = 'C:/Users/Admin/.gemini/antigravity/brain/ed360126-cbd6-4e9c-92fb-38b43251e283/scratch/thpt_raw_stage';
const OUT_DIR = path.join(ROOT, 'data', 'thpt');

const BRAND_STRIP_RX = /\b(?:thuvienhoclieu\.com|tailieudieuky\.com|izone\.edu\.vn|dolenglish\.vn|tuyensinh247\.com|thuvienphapluat\.vn|studocu\.vn|scribd\.com|cmcu\.edu\.vn)\b/gi;
const BRAND_CHECK_RX = /(?:thuvienhoclieu|tailieudieuky|izone\.edu|dolenglish|tuyensinh247|thuvienphapluat|studocu|scribd)/i;

// High-value B2-C2 academic vocabulary seed list (strictly used to detect & curate Killer Vocab directly from clean 40q passages/options)
const HARD_VOCAB_GLOSS = {
  mitigate: { cefr: 'C1', pos: 'v', vi: 'làm giảm nhẹ, làm dịu bớt tác động tiêu cực' },
  alleviate: { cefr: 'C1', pos: 'v', vi: 'xoa dịu, làm giảm bớt (khó khăn, đau đớn)' },
  exacerbate: { cefr: 'C2', pos: 'v', vi: 'làm trầm trọng thêm' },
  deteriorate: { cefr: 'C1', pos: 'v', vi: 'xuống cấp, trở nên tệ hơn' },
  proliferate: { cefr: 'C2', pos: 'v', vi: 'tăng sinh nhanh chóng, bùng nổ về số lượng' },
  ubiquitous: { cefr: 'C2', pos: 'adj', vi: 'có mặt ở khắp mọi nơi, phổ biến rộng rãi' },
  unprecedented: { cefr: 'C1', pos: 'adj', vi: 'chưa từng có tiền lệ' },
  disproportionately: { cefr: 'C2', pos: 'adv', vi: 'một cách mất cân đối, không tương xứng' },
  inevitable: { cefr: 'B2', pos: 'adj', vi: 'tất yếu, không thể tránh khỏi' },
  indispensable: { cefr: 'C1', pos: 'adj', vi: 'không thể thiếu được' },
  susceptible: { cefr: 'C1', pos: 'adj', vi: 'dễ bị ảnh hưởng / dễ tổn thương bởi' },
  vulnerable: { cefr: 'B2', pos: 'adj', vi: 'dễ bị tổn thương' },
  resilient: { cefr: 'C1', pos: 'adj', vi: 'kiên cường, có khả năng phục hồi nhanh' },
  sustainable: { cefr: 'B2', pos: 'adj', vi: 'bền vững, duy trì được lâu dài' },
  compromise: { cefr: 'B2', pos: 'v/n', vi: 'thỏa hiệp; làm tổn hại / suy yếu' },
  undermine: { cefr: 'C1', pos: 'v', vi: 'làm suy yếu ngầm, hủy hoại dần' },
  bolster: { cefr: 'C2', pos: 'v', vi: 'củng cố, tăng cường sức mạnh' },
  foster: { cefr: 'C1', pos: 'v', vi: 'nuôi dưỡng, thúc đẩy phát triển' },
  impede: { cefr: 'C1', pos: 'v', vi: 'cản trở, làm chậm tiến độ' },
  hinder: { cefr: 'B2', pos: 'v', vi: 'gây trở ngại' },
  facilitate: { cefr: 'C1', pos: 'v', vi: 'tạo điều kiện thuận lợi' },
  curb: { cefr: 'C1', pos: 'v', vi: 'kiềm chế, hạn chế' },
  curtail: { cefr: 'C2', pos: 'v', vi: 'cắt giảm, thu hẹp' },
  eradicate: { cefr: 'C1', pos: 'v', vi: 'xóa bỏ tận gốc, bài trừ' },
  incentive: { cefr: 'B2', pos: 'n', vi: 'động lực, chính sách khuyến khích' },
  discrepancy: { cefr: 'C2', pos: 'n', vi: 'sự chênh lệch, bất nhất' },
  phenomenon: { cefr: 'B2', pos: 'n', vi: 'hiện tượng' },
  repercussion: { cefr: 'C2', pos: 'n', vi: 'hệ lụy, tác động dây chuyền' },
  ramification: { cefr: 'C2', pos: 'n', vi: 'hậu quả phức tạp' },
  plausible: { cefr: 'C1', pos: 'adj', vi: 'hợp lý, có vẻ đáng tin' },
  feasible: { cefr: 'C1', pos: 'adj', vi: 'khả thi, thực hiện được' },
  viable: { cefr: 'C1', pos: 'adj', vi: 'khả thi, có khả năng tồn tại/thành công' },
  ambiguous: { cefr: 'C1', pos: 'adj', vi: 'mơ hồ, đa nghĩa' },
  coherent: { cefr: 'C1', pos: 'adj', vi: 'mạch lạc, chặt chẽ' },
  compelling: { cefr: 'C1', pos: 'adj', vi: 'thuyết phục mạnh mẽ, hấp dẫn' },
  scrutiny: { cefr: 'C1', pos: 'n', vi: 'sự giám sát kỹ lưỡng, soi xét' },
  transparency: { cefr: 'B2', pos: 'n', vi: 'tính minh bạch' },
  accountability: { cefr: 'C1', pos: 'n', vi: 'trách nhiệm giải trình' },
  catalyst: { cefr: 'C1', pos: 'n', vi: 'chất xúc tác, nhân tố thúc đẩy' },
  paradigm: { cefr: 'C2', pos: 'n', vi: 'mô thức, hệ hình tư duy' },
  trajectory: { cefr: 'C1', pos: 'n', vi: 'quỹ đạo, chiều hướng phát triển' },
  proliferation: { cefr: 'C2', pos: 'n', vi: 'sự gia tăng nhanh, lan rộng' },
  equilibrium: { cefr: 'C1', pos: 'n', vi: 'trạng thái cân bằng' },
  constraint: { cefr: 'C1', pos: 'n', vi: 'sự hạn chế, ràng buộc' },
  adversity: { cefr: 'C1', pos: 'n', vi: 'nghịch cảnh, hoàn cảnh khó khăn' },
  detrimental: { cefr: 'C1', pos: 'adj', vi: 'có hại, bất lợi' },
  pervasive: { cefr: 'C2', pos: 'adj', vi: 'lan tỏa khắp nơi, thâm nhập sâu' },
  obsolete: { cefr: 'C1', pos: 'adj', vi: 'lỗi thời, không còn dùng' },
  prevalent: { cefr: 'C1', pos: 'adj', vi: 'thịnh hành, phổ biến' },
  scarce: { cefr: 'B2', pos: 'adj', vi: 'khan hiếm' },
  abundant: { cefr: 'B2', pos: 'adj', vi: 'dồi dào, phong phú' },
  acute: { cefr: 'C1', pos: 'adj', vi: 'nghiêm trọng, cấp tính, sắc bén' },
  stringent: { cefr: 'C2', pos: 'adj', vi: 'nghiêm ngặt, khắt khe' },
  rigorous: { cefr: 'C1', pos: 'adj', vi: 'khắt khe, chặt chẽ' },
  meticulous: { cefr: 'C2', pos: 'adj', vi: 'tỉ mỉ, kỹ lưỡng từng chi tiết' },
  pragmatic: { cefr: 'C2', pos: 'adj', vi: 'thực tế, thực dụng' },
  empirical: { cefr: 'C1', pos: 'adj', vi: 'dựa trên thực nghiệm, quan sát' },
  intrinsic: { cefr: 'C2', pos: 'adj', vi: 'nội tại, thuộc về bản chất' },
  tangible: { cefr: 'C1', pos: 'adj', vi: 'hữu hình, rõ rệt' },
  elusive: { cefr: 'C2', pos: 'adj', vi: 'khó nắm bắt, hay lẩn tránh' },
  volatile: { cefr: 'C1', pos: 'adj', vi: 'biến động thất thường, dễ bùng nổ' },
  stagnant: { cefr: 'C2', pos: 'adj', vi: 'trì trệ, ngưng đọng' },
  resurgence: { cefr: 'C2', pos: 'n', vi: 'sự trỗi dậy trở lại' },
  transition: { cefr: 'B2', pos: 'n/v', vi: 'sự chuyển đổi, giai đoạn chuyển tiếp' },
  attribute: { cefr: 'B2', pos: 'v/n', vi: 'quy cho là do; thuộc tính' },
  allocate: { cefr: 'B2', pos: 'v', vi: 'phân bổ (nguồn lực, ngân sách)' },
  implement: { cefr: 'B2', pos: 'v', vi: 'triển khai, thực thi' },
  incorporate: { cefr: 'C1', pos: 'v', vi: 'lồng ghép, sáp nhập, kết hợp' },
  substantiate: { cefr: 'C2', pos: 'v', vi: 'chứng minh bằng dẫn chứng cụ thể' },
  corroborate: { cefr: 'C2', pos: 'v', vi: 'củng cố chứng cứ, xác nhận thêm' },
  contemplate: { cefr: 'C1', pos: 'v', vi: 'suy ngẫm, cân nhắc kỹ' },
  emulate: { cefr: 'C2', pos: 'v', vi: 'noi theo, mô phỏng, thi đua' },
  exploit: { cefr: 'B2', pos: 'v', vi: 'khai thác triệt để; bóc lột' },
  exploitation: { cefr: 'C1', pos: 'n', vi: 'sự khai thác (tài nguyên), sự bóc lột' },
  conservation: { cefr: 'B2', pos: 'n', vi: 'sự bảo tồn' },
  degradation: { cefr: 'C1', pos: 'n', vi: 'sự suy thoái (môi trường, chất lượng)' },
  urbanization: { cefr: 'B2', pos: 'n', vi: 'đô thị hóa' },
  infrastructure: { cefr: 'B2', pos: 'n', vi: 'cơ sở hạ tầng' },
  jurisdiction: { cefr: 'C2', pos: 'n', vi: 'quyền tài phán, phạm vi thẩm quyền' },
  legislation: { cefr: 'C1', pos: 'n', vi: 'pháp luật, hệ thống luật định' },
  regulation: { cefr: 'B2', pos: 'n', vi: 'quy định, sự điều tiết' },
  intervention: { cefr: 'C1', pos: 'n', vi: 'sự can thiệp' },
  initiative: { cefr: 'B2', pos: 'n', vi: 'sáng kiến, thế chủ động' },
  autonomy: { cefr: 'C1', pos: 'n', vi: 'quyền tự chủ' },
  integrity: { cefr: 'C1', pos: 'n', vi: 'tính liêm chính, toàn vẹn' },
  cohesion: { cefr: 'C1', pos: 'n', vi: 'sự gắn kết, cố kết' },
  consensus: { cefr: 'C1', pos: 'n', vi: 'sự đồng thuận' },
  controversy: { cefr: 'B2', pos: 'n', vi: 'sự tranh cãi gay gắt' },
  bias: { cefr: 'B2', pos: 'n', vi: 'thiên kiến, định kiến' },
  nuance: { cefr: 'C2', pos: 'n', vi: 'sắc thái tinh tế' },
  ambiguity: { cefr: 'C1', pos: 'n', vi: 'sự mơ hồ, nhập nhằng' },
  paradox: { cefr: 'C1', pos: 'n', vi: 'nghịch lý' },
  dilemma: { cefr: 'C1', pos: 'n', vi: 'tình thế tiến thoái lưỡng nan' },
  correlation: { cefr: 'C1', pos: 'n', vi: 'mối tương quan' },
  manifestation: { cefr: 'C2', pos: 'n', vi: 'sự biểu hiện rõ rệt' },
  marginalized: { cefr: 'C2', pos: 'adj', vi: 'bị gạt ra bên lề xã hội' },
  unequivocal: { cefr: 'C2', pos: 'adj', vi: 'rõ ràng dứt khoát, không mập mờ' },
  dormancy: { cefr: 'C2', pos: 'n', vi: 'trạng thái ngủ nghỉ / tạm ngừng hoạt động' },
  paramount: { cefr: 'C2', pos: 'adj', vi: 'tối quan trọng, hàng đầu' },
  rudimentary: { cefr: 'C2', pos: 'adj', vi: 'sơ khai, cơ bản ban đầu' },
  prerequisite: { cefr: 'C1', pos: 'n', vi: 'điều kiện tiên quyết' },
  holistic: { cefr: 'C2', pos: 'adj', vi: 'toàn diện, tổng thể' },
  reciprocal: { cefr: 'C2', pos: 'adj', vi: 'có đi có lại, tương hỗ' },
  contentious: { cefr: 'C2', pos: 'adj', vi: 'gây tranh cãi gay gắt' },
  ephemeral: { cefr: 'C2', pos: 'adj', vi: 'ngắn ngủi, phù du, chóng tàn' },
  reconcile: { cefr: 'C1', pos: 'v', vi: 'hòa giải, dung hòa (hai quan điểm)' },
  scrutinize: { cefr: 'C1', pos: 'v', vi: 'xem xét kỹ lưỡng, soi xét từng chi tiết' },
  circumvent: { cefr: 'C2', pos: 'v', vi: 'lách (luật/khó khăn), đi vòng tránh' },
  perpetuate: { cefr: 'C2', pos: 'v', vi: 'duy trì mãi, làm kéo dài (định kiến/vòng lặp)' },
  engender: { cefr: 'C2', pos: 'v', vi: 'sinh ra, gây ra (tâm lý/vấn đề)' },
  forestall: { cefr: 'C2', pos: 'v', vi: 'ngăn chặn trước khi xảy ra' },
  endeavour: { cefr: 'C1', pos: 'v/n', vi: 'nỗ lực hết mình; sự cố gắng' },
  endeavor: { cefr: 'C1', pos: 'v/n', vi: 'nỗ lực hết mình; sự cố gắng' },
  epitome: { cefr: 'C2', pos: 'n', vi: 'hình mẫu tiêu biểu nhất, hiện thân' },
  affluence: { cefr: 'C1', pos: 'n', vi: 'sự giàu có, sung túc' },
  sprawl: { cefr: 'C1', pos: 'n/v', vi: 'sự bành trướng đô thị thiếu kiểm soát' },
  escalating: { cefr: 'C1', pos: 'adj', vi: 'leo thang, tăng vọt nhanh chóng' },
  prosperity: { cefr: 'B2', pos: 'n', vi: 'sự thịnh vượng, phồn vinh' },
  substantial: { cefr: 'B2', pos: 'adj', vi: 'đáng kể, lớn lao, thực chất' },
  imperative: { cefr: 'C1', pos: 'adj/n', vi: 'cấp bách, bắt buộc; điều thiết yếu' },
  disparity: { cefr: 'C1', pos: 'n', vi: 'sự chênh lệch bất công (thu nhập, cơ hội)' },
  complacent: { cefr: 'C2', pos: 'adj', vi: 'tự mãn, chủ quan không phòng bị' },
  vigilant: { cefr: 'C1', pos: 'adj', vi: 'cảnh giác cao độ, thận trọng' },
  conducive: { cefr: 'C1', pos: 'adj', vi: 'tạo điều kiện thuận lợi cho (+ to)' },
  detriment: { cefr: 'C1', pos: 'n', vi: 'sự tổn hại, thiệt hại' },
  precipitate: { cefr: 'C2', pos: 'v', vi: 'đẩy nhanh, làm bùng phát đột ngột' },
  culminate: { cefr: 'C1', pos: 'v', vi: 'lên đến đỉnh điểm, kết thúc bằng (+ in)' },
  stemming: { cefr: 'C1', pos: 'v-ing', vi: 'bắt nguồn từ (stem from)' },
  disseminate: { cefr: 'C2', pos: 'v', vi: 'phổ biến rộng rãi, truyền bá' },
  proliferating: { cefr: 'C2', pos: 'adj', vi: 'đang sinh sôi và lan rộng nhanh' },
  unravel: { cefr: 'C1', pos: 'v', vi: 'làm sáng tỏ; hoặc sụp đổ tan rã' },
  hinge: { cefr: 'C1', pos: 'v', vi: 'phụ thuộc hoàn toàn vào (+ on/upon)' },
  underscore: { cefr: 'C1', pos: 'v', vi: 'nhấn mạnh tầm quan trọng' },
  reinforce: { cefr: 'B2', pos: 'v', vi: 'củng cố thêm, tăng cường' },
  rectify: { cefr: 'C1', pos: 'v', vi: 'sửa chữa, khắc phục sai sót' },
  remedy: { cefr: 'B2', pos: 'n/v', vi: 'biện pháp khắc phục; chữa trị' },
  mitigating: { cefr: 'C1', pos: 'adj', vi: 'có tác dụng giảm nhẹ (tình tiết/thiệt hại)' },
  incentivize: { cefr: 'C1', pos: 'v', vi: 'khuyến khích bằng lợi ích / ưu đãi' },
  adversely: { cefr: 'C1', pos: 'adv', vi: 'một cách bất lợi, có hại' },
  exponentially: { cefr: 'C1', pos: 'adv', vi: 'tăng theo cấp số nhân' },
  inadvertently: { cefr: 'C2', pos: 'adv', vi: 'vô tình, không cố ý' },
  predominantly: { cefr: 'C1', pos: 'adv', vi: 'chủ yếu, phần lớn' },
  simultaneously: { cefr: 'B2', pos: 'adv', vi: 'đồng thời, cùng một lúc' },
  irrespective: { cefr: 'C1', pos: 'adj', vi: 'bất kể, không phân biệt (+ of)' },
  notwithstanding: { cefr: 'C2', pos: 'prep', vi: 'mặc dù, bất chấp' },
  consequently: { cefr: 'B2', pos: 'adv', vi: 'do đó, hậu quả là' },
  conversely: { cefr: 'C1', pos: 'adv', vi: 'ngược lại, trái lại' },
  nevertheless: { cefr: 'B2', pos: 'adv', vi: 'tuy nhiên, dẫu vậy' },
  predicament: { cefr: 'C2', pos: 'n', vi: 'tình huống khó xử, hoàn cảnh ngặt nghèo' },
  consensus: { cefr: 'C1', pos: 'n', vi: 'sự đồng thuận chung' },
  repercussions: { cefr: 'C2', pos: 'n', vi: 'những hệ lụy dây chuyền lâu dài' },
  ramifications: { cefr: 'C2', pos: 'n', vi: 'những hệ quả phức tạp nhiều mặt' },
  phenomena: { cefr: 'B2', pos: 'n', vi: 'các hiện tượng (số nhiều của phenomenon)' },
  trajectory: { cefr: 'C1', pos: 'n', vi: 'quỹ đạo, lộ trình phát triển' },
  benchmark: { cefr: 'C1', pos: 'n/v', vi: 'chuẩn mực đối chiếu, mốc chuẩn' },
  threshold: { cefr: 'C1', pos: 'n', vi: 'ngưỡng cửa, giới hạn khởi điểm' },
  discourse: { cefr: 'C2', pos: 'n', vi: 'diễn ngôn, cuộc thảo luận học thuật' },
  ideology: { cefr: 'C1', pos: 'n', vi: 'hệ tư tưởng, ý thức hệ' },
  paradigms: { cefr: 'C2', pos: 'n', vi: 'các hệ hình / mô thức tư duy' },
  nostalgia: { cefr: 'C1', pos: 'n', vi: 'nỗi hoài niệm quá khứ' },
  alienation: { cefr: 'C1', pos: 'n', vi: 'sự xa lánh, cảm giác bị tách biệt' },
  anonymity: { cefr: 'C1', pos: 'n', vi: 'tính ẩn danh, giấu tên' },
  surveillance: { cefr: 'C1', pos: 'n', vi: 'sự giám sát, theo dõi chặt chẽ' },
  misinformation: { cefr: 'B2', pos: 'n', vi: 'thông tin sai lệch' },
  credibility: { cefr: 'C1', pos: 'n', vi: 'uy tín, độ tin cậy' },
  authenticity: { cefr: 'C1', pos: 'n', vi: 'tính chân thực, xác thực' },
  resilience: { cefr: 'C1', pos: 'n', vi: 'khả năng phục hồi, sức bật' },
  versatility: { cefr: 'C1', pos: 'n', vi: 'tính đa năng, linh hoạt' },
  dexterity: { cefr: 'C2', pos: 'n', vi: 'sự khéo léo, tinh xảo' },
  aptitude: { cefr: 'C1', pos: 'n', vi: 'năng khiếu, tư chất bẩm sinh' },
  proficiency: { cefr: 'B2', pos: 'n', vi: 'sự thành thạo, trình độ thông thạo' },
  disruption: { cefr: 'B2', pos: 'n', vi: 'sự gián đoạn, xáo trộn mạnh' },
  depletion: { cefr: 'C1', pos: 'n', vi: 'sự cạn kiệt (tài nguyên, tầng ozone)' },
  deforestation: { cefr: 'B2', pos: 'n', vi: 'nạn phá rừng' },
  emissions: { cefr: 'B2', pos: 'n', vi: 'khí thải, lượng phát thải' },
  ecosystems: { cefr: 'B2', pos: 'n', vi: 'các hệ sinh thái' },
  biodiversity: { cefr: 'B2', pos: 'n', vi: 'đa dạng sinh học' },
  habitat: { cefr: 'B2', pos: 'n', vi: 'môi trường sống tự nhiên' },
  extinction: { cefr: 'B2', pos: 'n', vi: 'sự tuyệt chủng' },
  subsidies: { cefr: 'C1', pos: 'n', vi: 'tiền trợ cấp chính phủ' },
  incentives: { cefr: 'B2', pos: 'n', vi: 'các chính sách khuyến khích, đãi ngộ' },
  mandate: { cefr: 'C1', pos: 'n/v', vi: 'lệnh bắt buộc, quyền ủy thác' },
  compliance: { cefr: 'C1', pos: 'n', vi: 'sự tuân thủ quy định' },
  accountable: { cefr: 'C1', pos: 'adj', vi: 'chịu trách nhiệm giải trình (+ for)' },
  unethical: { cefr: 'B2', pos: 'adj', vi: 'phi đạo đức, trái lương tâm nghề nghiệp' },
  unintended: { cefr: 'B2', pos: 'adj', vi: 'ngoài ý muốn, không lường trước' },
  unavoidable: { cefr: 'B2', pos: 'adj', vi: 'không thể tránh khỏi' },
  irreversible: { cefr: 'C1', pos: 'adj', vi: 'không thể đảo ngược' },
  indiscriminate: { cefr: 'C2', pos: 'adj', vi: 'bừa bãi, không chọn lọc phân biệt' },
  cumulative: { cefr: 'C1', pos: 'adj', vi: 'tích lũy dần qua thời gian' },
  profound: { cefr: 'C1', pos: 'adj', vi: 'sâu sắc, uyên thâm' },
  profoundly: { cefr: 'C1', pos: 'adv', vi: 'một cách sâu sắc toàn diện' },
  drastic: { cefr: 'C1', pos: 'adj', vi: 'mạnh mẽ, quyết liệt, sâu rộng' },
  drastically: { cefr: 'C1', pos: 'adv', vi: 'một cách quyết liệt, giảm/tăng mạnh' },
  pivotal: { cefr: 'C1', pos: 'adj', vi: 'then chốt, mang tính bước ngoặt' },
  paramount: { cefr: 'C2', pos: 'adj', vi: 'tối quan trọng' },
  crucial: { cefr: 'B2', pos: 'adj', vi: 'cực kỳ quan trọng, cốt yếu' },
  vital: { cefr: 'B2', pos: 'adj', vi: 'thiết yếu, sống còn' },
  indispensable: { cefr: 'C1', pos: 'adj', vi: 'không thể thiếu' },
  detrimental: { cefr: 'C1', pos: 'adj', vi: 'có hại, gây bất lợi (+ to)' },
  beneficial: { cefr: 'B2', pos: 'adj', vi: 'có lợi, mang lại ích lợi' },
  feasible: { cefr: 'C1', pos: 'adj', vi: 'khả thi' },
  lucrative: { cefr: 'C1', pos: 'adj', vi: 'sinh lời cao, béo bở' },
  obsolete: { cefr: 'C1', pos: 'adj', vi: 'lỗi thời, cổ lỗ sĩ' },
  prevalent: { cefr: 'C1', pos: 'adj', vi: 'phổ biến rộng rãi' },
  omnipresent: { cefr: 'C2', pos: 'adj', vi: 'hiện diện khắp chốn' },
  scarce: { cefr: 'B2', pos: 'adj', vi: 'khan hiếm' },
  scarcity: { cefr: 'C1', pos: 'n', vi: 'sự khan hiếm, thiếu hụt' },
  abundance: { cefr: 'C1', pos: 'n', vi: 'sự dồi dào phong phú' },
  stagnation: { cefr: 'C2', pos: 'n', vi: 'sự trì trệ, đình trệ' },
  fluctuation: { cefr: 'C1', pos: 'n', vi: 'sự dao động lên xuống thất thường' },
  breakthrough: { cefr: 'B2', pos: 'n', vi: 'bước đột phá lớn' },
  milestone: { cefr: 'B2', pos: 'n', vi: 'cột mốc quan trọng' },
  endeavoring: { cefr: 'C1', pos: 'v-ing', vi: 'đang ra sức nỗ lực' },
  fostering: { cefr: 'C1', pos: 'v-ing', vi: 'đang nuôi dưỡng, thúc đẩy' },
  hindering: { cefr: 'B2', pos: 'v-ing', vi: 'đang cản trở, làm vướng' },
  impeding: { cefr: 'C1', pos: 'v-ing', vi: 'đang ngăn cản tiến độ' },
  accelerating: { cefr: 'B2', pos: 'v-ing', vi: 'đang tăng tốc nhanh' },
  transformative: { cefr: 'C1', pos: 'adj', vi: 'có tính chuyển hóa sâu sắc' },
  sustainable: { cefr: 'B2', pos: 'adj', vi: 'bền vững' },
  sustainability: { cefr: 'B2', pos: 'n', vi: 'tính bền vững' },
  collaborative: { cefr: 'B2', pos: 'adj', vi: 'mang tính hợp tác' },
  interdisciplinary: { cefr: 'C2', pos: 'adj', vi: 'liên ngành' },
  demographics: { cefr: 'C1', pos: 'n', vi: 'nhân khẩu học, cơ cấu dân số' },
  socioeconomic: { cefr: 'C1', pos: 'adj', vi: 'thuộc kinh tế - xã hội' },
  conventional: { cefr: 'B2', pos: 'adj', vi: 'theo lối mòn, truyền thống' },
  unconventional: { cefr: 'C1', pos: 'adj', vi: 'khác thường, phá cách' },
  empirical: { cefr: 'C1', pos: 'adj', vi: 'dựa trên thực nghiệm' },
  anecdotal: { cefr: 'C2', pos: 'adj', vi: 'mang tính giai thoại / truyền miệng, thiếu kiểm chứng' },
  rigorous: { cefr: 'C1', pos: 'adj', vi: 'khắt khe, nghiêm ngặt' },
  lenient: { cefr: 'C1', pos: 'adj', vi: 'khoan dung, nhẹ tay (trái với strict)' },
  arbitrary: { cefr: 'C1', pos: 'adj', vi: 'tùy tiện, độc đoán vô căn cứ' },
  pragmatic: { cefr: 'C2', pos: 'adj', vi: 'thực tế, thiết thực' },
  utopian: { cefr: 'C2', pos: 'adj', vi: 'không tưởng, lý tưởng hóa phi thực tế' },
  skeptical: { cefr: 'C1', pos: 'adj', vi: 'hoài nghi, ngờ vực' },
  complacency: { cefr: 'C2', pos: 'n', vi: 'tâm lý tự mãn, chủ quan' },
  reluctance: { cefr: 'C1', pos: 'n', vi: 'sự miễn cưỡng, do dự' },
  reluctant: { cefr: 'B2', pos: 'adj', vi: 'miễn cưỡng, không sẵn lòng' },
  prohibit: { cefr: 'B2', pos: 'v', vi: 'nghiêm cấm' },
  curtail: { cefr: 'C2', pos: 'v', vi: 'cắt giảm, hạn chế bớt' },
  advocate: { cefr: 'C1', pos: 'v/n', vi: 'ủng hộ mạnh mẽ; người bênh vực' },
  endorse: { cefr: 'C1', pos: 'v', vi: 'chứng thực, công khai tán thành' },
  condemn: { cefr: 'B2', pos: 'v', vi: 'lên án gay gắt' },
  dispute: { cefr: 'B2', pos: 'v/n', vi: 'tranh luận, phản bác; cuộc tranh chấp' },
  contradict: { cefr: 'B2', pos: 'v', vi: 'mâu thuẫn với, phủ nhận' },
  refute: { cefr: 'C1', pos: 'v', vi: 'bác bỏ hoàn toàn bằng lý lẽ/chứng cứ' },
  assert: { cefr: 'C1', pos: 'v', vi: 'khẳng định chắc nịch' },
  elicit: { cefr: 'C2', pos: 'v', vi: 'khơi gợi ra (phản ứng, thông tin)' },
  evoke: { cefr: 'C1', pos: 'v', vi: 'gợi lên (ký ức, cảm xúc)' },
  depict: { cefr: 'B2', pos: 'v', vi: 'miêu tả, khắc họa' },
  portray: { cefr: 'B2', pos: 'v', vi: 'khắc họa chân dung / vai diễn' },
  overlook: { cefr: 'B2', pos: 'v', vi: 'bỏ sót, lơ đi không để ý' },
  underestimate: { cefr: 'B2', pos: 'v', vi: 'đánh giá thấp, coi nhẹ' },
  overestimate: { cefr: 'B2', pos: 'v', vi: 'đánh giá quá cao' },
  jeopardize: { cefr: 'C1', pos: 'v', vi: 'gây nguy hại, đe dọa đến sự an toàn' },
  safeguard: { cefr: 'C1', pos: 'v/n', vi: 'bảo vệ an toàn; biện pháp phòng vệ' },
  harness: { cefr: 'C1', pos: 'v', vi: 'khai thác tận dụng (năng lượng, tiềm năng)' },
  reclaim: { cefr: 'C1', pos: 'v', vi: 'giành lại, cải tạo (đất), thu hồi' },
  cultivate: { cefr: 'C1', pos: 'v', vi: 'trồng trọt; trau dồi, bồi đắp (kỹ năng/mối quan hệ)' },
  assimilate: { cefr: 'C2', pos: 'v', vi: 'đồng hóa, tiếp thu hòa nhập văn hóa' },
  preserve: { cefr: 'B2', pos: 'v', vi: 'bảo tồn, giữ gìn nguyên vẹn' },
  conserve: { cefr: 'B2', pos: 'v', vi: 'bảo tồn, tiết kiệm (nước, tài nguyên)' },
  dwindle: { cefr: 'C2', pos: 'v', vi: 'thu hẹp dần, suy giảm cạn dần' },
  surge: { cefr: 'C1', pos: 'v/n', vi: 'tăng vọt đột biến; làn sóng dâng cao' },
  plummet: { cefr: 'C1', pos: 'v', vi: 'lao dốc thảm hại, giảm thẳng đứng' },
  soar: { cefr: 'B2', pos: 'v', vi: 'bay vút lên, tăng vọt' },
  thrive: { cefr: 'B2', pos: 'v', vi: 'phát triển mạnh mẽ, phồn thịnh' },
  flourish: { cefr: 'C1', pos: 'v', vi: 'phát triển rực rỡ, hưng thịnh' },
  stifle: { cefr: 'C2', pos: 'v', vi: 'bóp nghẹt, kìm hãm (sáng tạo)' },
  empower: { cefr: 'C1', pos: 'v', vi: 'trao quyền, tiếp thêm sức mạnh' },
  streamline: { cefr: 'C1', pos: 'v', vi: 'tinh giản, tối ưu hóa quy trình' },
  revolutionize: { cefr: 'B2', pos: 'v', vi: 'cách mạng hóa, làm thay đổi hoàn toàn' },
  spearhead: { cefr: 'C2', pos: 'v', vi: 'dẫn đầu mũi nhọn (phong trào/dự án)' },
  rejuvenate: { cefr: 'C2', pos: 'v', vi: 'trẻ hóa, tiếp sức sống mới' },
  revitalize: { cefr: 'C1', pos: 'v', vi: 'hồi sinh, làm sống lại' },
  marginalize: { cefr: 'C2', pos: 'v', vi: 'đẩy ra bên lề, gạt bỏ tiếng nói' },
  stigmatize: { cefr: 'C2', pos: 'v', vi: 'kỳ thị, gắn mác xấu' },
  empathize: { cefr: 'C1', pos: 'v', vi: 'đồng cảm sâu sắc (+ with)' },
  altruistic: { cefr: 'C2', pos: 'adj', vi: 'vị tha, hết lòng vì người khác' },
  collaborate: { cefr: 'B2', pos: 'v', vi: 'hợp tác, cộng tác' },
  autonomous: { cefr: 'C1', pos: 'adj', vi: 'tự chủ, tự hành (xe/AI)' },
  obsolescence: { cefr: 'C2', pos: 'n', vi: 'sự lỗi thời (planned obsolescence)' },
  sustainability: { cefr: 'B2', pos: 'n', vi: 'sự phát triển bền vững' },
  cognitive: { cefr: 'C1', pos: 'adj', vi: 'thuộc về nhận thức trí não' },
  sedentary: { cefr: 'C1', pos: 'adj', vi: 'ít vận động, ngồi nhiều (sedentary lifestyle)' },
  chronic: { cefr: 'C1', pos: 'adj', vi: 'mãn tính, kéo dài dai dẳng' },
  respiratory: { cefr: 'C1', pos: 'adj', vi: 'thuộc đường hô hấp' },
  cardiovascular: { cefr: 'C1', pos: 'adj', vi: 'thuộc tim mạch' },
  longevity: { cefr: 'C1', pos: 'n', vi: 'tuổi thọ cao, độ bền lâu dài' },
  metabolic: { cefr: 'C1', pos: 'adj', vi: 'thuộc chuyển hóa chất' },
  diagnostic: { cefr: 'C1', pos: 'adj', vi: 'mang tính chẩn đoán bệnh' },
  therapeutic: { cefr: 'C1', pos: 'adj', vi: 'có tác dụng trị liệu' },
  preventive: { cefr: 'C1', pos: 'adj', vi: 'mang tính phòng ngừa' },
  contagious: { cefr: 'B2', pos: 'adj', vi: 'dễ lây lan (bệnh / tiếng cười)' },
  immense: { cefr: 'B2', pos: 'adj', vi: 'bao la, to lớn vô cùng' },
  formidable: { cefr: 'C1', pos: 'adj', vi: 'đáng gờm, dữ dội, ghê gớm' },
  daunting: { cefr: 'C1', pos: 'adj', vi: 'làm nản lòng, đầy thử thách đáng ngại' },
  intricate: { cefr: 'C1', pos: 'adj', vi: 'phức tạp tinh vi, rắc rối' },
  multifaceted: { cefr: 'C2', pos: 'adj', vi: 'đa diện, nhiều khía cạnh phức tạp' },
  intertwined: { cefr: 'C2', pos: 'adj', vi: 'đan xen chặt chẽ không thể tách rời' },
  unprecedentedly: { cefr: 'C1', pos: 'adv', vi: 'ở mức chưa từng có tiền lệ' }
};

function readZipEntry(zipPath, targetName) {
  const buf = fs.readFileSync(zipPath);
  const eocdOff = buf.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
  if (eocdOff < 0) return null;
  const cdSize = buf.readUInt32LE(eocdOff + 12);
  const cdOff = buf.readUInt32LE(eocdOff + 16);
  let pos = cdOff;
  while (pos < cdOff + cdSize) {
    if (buf.readUInt32LE(pos) !== 0x02014b50) break;
    const compMethod = buf.readUInt16LE(pos + 10);
    const compSize = buf.readUInt32LE(pos + 20);
    const nameLen = buf.readUInt16LE(pos + 28);
    const extraLen = buf.readUInt16LE(pos + 30);
    const commentLen = buf.readUInt16LE(pos + 32);
    const localHdrOff = buf.readUInt32LE(pos + 42);
    const name = buf.slice(pos + 46, pos + 46 + nameLen).toString('utf8');
    if (name === targetName) {
      const lhNameLen = buf.readUInt16LE(localHdrOff + 26);
      const lhExtraLen = buf.readUInt16LE(localHdrOff + 28);
      const dataStart = localHdrOff + 30 + lhNameLen + lhExtraLen;
      const compData = buf.slice(dataStart, dataStart + compSize);
      if (compMethod === 0) return compData.toString('utf8');
      if (compMethod === 8) return zlib.inflateRawSync(compData).toString('utf8');
      return null;
    }
    pos += 46 + nameLen + extraLen + commentLen;
  }
  return null;
}

function stripWatermarks(text) {
  return String(text || '')
    .replace(BRAND_STRIP_RX, '')
    .replace(/HYPERLINK\s+"[^"]+"/gi, '')
    .replace(/\b(?:center|left|right)\d{5,9}\b/gi, '')
    .replace(/\b\d{12,15}\b/g, '')
    .replace(/Trang\s+\d+(?:\s*\/\s*\d+)?/gi, '')
    .replace(/--\s*\d+\s+of\s+\d+\s*--/gi, '')
    .replace(/\u00a0/g, ' ')
    .replace(/\r/g, '')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function readDocxText(filePath) {
  const xml = readZipEntry(filePath, 'word/document.xml') || '';
  const txt = xml
    .replace(/<w:p[^>]*>/gi, '\n')
    .replace(/<w:tab[^>]*\/>/gi, ' ')
    .replace(/<w:br[^>]*\/>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
  return stripWatermarks(txt);
}

function extractAnswersFromXlsx(xlsxPath, preferredCode) {
  const ssXml = readZipEntry(xlsxPath, 'xl/sharedStrings.xml') || '';
  const strings = [...ssXml.matchAll(/<si>([\s\S]*?)<\/si>/g)].map(m =>
    m[1].replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').trim()
  );
  const shXml = readZipEntry(xlsxPath, 'xl/worksheets/sheet1.xml') || '';
  const rows = [];
  for (const rm of shXml.matchAll(/<row[^>]*>([\s\S]*?)<\/row>/g)) {
    const cells = [];
    for (const cm of rm[1].matchAll(/<c\b([^>]*)>([\s\S]*?)<\/c>/g)) {
      const attrs = cm[1];
      const inner = cm[2];
      const tAttr = (attrs.match(/\bt=["']([^"']+)["']/) || [])[1];
      const vMatch = inner.match(/<v>([\s\S]*?)<\/v>/);
      const isMatch = inner.match(/<t[^>]*>([\s\S]*?)<\/t>/);
      let val = '';
      if (tAttr === 's' && vMatch) val = strings[Number(vMatch[1])] ?? '';
      else if (isMatch) val = isMatch[1];
      else if (vMatch) val = vMatch[1];
      cells.push(String(val).trim());
    }
    if (cells.length) rows.push(cells);
  }
  const map = {};
  // Row-based or column-based 1..40 matrix
  const headerRow = rows.find(r => r.some(c => c === '1') && r.some(c => c === '10'));
  if (headerRow) {
    const qIndices = {};
    headerRow.forEach((cell, idx) => {
      if (/^(?:[1-9]|[1-3]\d|40)$/.test(cell)) qIndices[idx] = Number(cell);
    });
    const codeRow = rows.find(r => preferredCode && r.some(c => c.includes(String(preferredCode))))
      || rows.find(r => r.filter(c => /^[A-D]$/.test(c)).length >= 30);
    if (codeRow) {
      for (const [colIdx, qn] of Object.entries(qIndices)) {
        const val = String(codeRow[Number(colIdx)] || '').toUpperCase().trim();
        if (/^[A-D]$/.test(val)) map[qn] = val;
      }
    }
  }
  if (Object.keys(map).length < 35) {
    for (const r of rows) {
      if (/^(?:[1-9]|[1-3]\d|40)$/.test(r[0]) && /^[A-D]$/i.test(r[1])) {
        map[Number(r[0])] = r[1].toUpperCase();
      }
    }
  }
  return map;
}

function extractAnswersFromDocBin(docPath, preferredCode) {
  const buf = fs.readFileSync(docPath);
  const text = buf.toString('latin1').replace(/\x00/g, '').replace(/[^\x20-\x7e\n\r]/g, ' ');
  const map = {};
  const headerM = text.match(/((?:M?\d{3,4}\s+){2,10})/);
  let colIdx = 0;
  if (headerM && preferredCode) {
    const cols = headerM[1].trim().split(/\s+/);
    const found = cols.findIndex(c => c.includes(String(preferredCode)));
    if (found >= 0) colIdx = found;
  }
  for (const m of text.matchAll(/\b([1-9]|[1-3]\d|40)((?:\s+[A-D]){2,12})\b/g)) {
    const qn = Number(m[1]);
    const letters = m[2].trim().split(/\s+/);
    const pick = letters[colIdx] || letters[0];
    if (/^[A-D]$/i.test(pick) && !map[qn]) map[qn] = pick.toUpperCase();
  }
  return map;
}

function parseGridAnswerKeys(text) {
  const ans = {};
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
  for (let i = 0; i < lines.length - 1; i++) {
    const cleanNumLine = lines[i].replace(/^(?:Câu|Question)\s+/i, '');
    const nums = cleanNumLine.split(/\s+/).filter(Boolean);
    if (nums.length >= 8 && nums.every(x => /^(?:[1-9]|[1-3]\d|40)$/.test(x))) {
      const cleanAnsLine = lines[i + 1].replace(/^(?:Đáp\s*án|Answer)\s*[:.]?\s*/i, '');
      const letters = cleanAnsLine.replace(/\*/g, '').trim().split(/\s+/).filter(Boolean);
      if (letters.length === nums.length && letters.every(c => /^[A-D]$/i.test(c))) {
        nums.forEach((n, idx) => { ans[Number(n)] = letters[idx].toUpperCase(); });
      }
    }
  }
  return ans;
}

function findSolutionStartIndex(text) {
  const sIdx = text.search(/\n\s*(?:HƯỚNG DẪN GIẢI|ĐÁP ÁN VÀ LỜI GIẢI|ĐÁP ÁN CHI TIẾT|ĐÁP ÁN CHÍNH THỨC|BẢNG ĐÁP ÁN|ĐÁP ÁN|Keys\s*:|-+\s*HẾT\s*-+)\b/i);
  if (sIdx > 3000) return sIdx;
  const secondQ1 = [...text.matchAll(/\bQuestion\s+1\b/gi)][1]?.index || 0;
  if (secondQ1 > 4000) return secondQ1;
  const firstCau1 = text.search(/(?:^|\n)\s*Câu\s+1\b/i);
  if (firstCau1 > 4000) return firstCau1;
  return -1;
}

function extractAllAnswerKeys(solOnlyText) {
  const ans = {};
  const arrSeq = {};
  const ansText = {};
  const text = String(solOnlyText || '');
  if (!text.trim()) {
    Object.defineProperty(ans, '_arrSeq', { value: arrSeq, enumerable: false });
    Object.defineProperty(ans, '_ansText', { value: ansText, enumerable: false });
    return ans;
  }

  // 1) Grid matrices first ("Câu 1 2 3...\nĐáp án A C A...", Thai Nguyen vertical "\n13\nA...")
  const gridMap = parseGridAnswerKeys(text);
  for (const [q, v] of Object.entries(gridMap)) {
    if (!ans[q]) ans[q] = v;
  }
  for (const m of text.matchAll(/(?:^|\n)([1-9]|[1-3]\d|40)\n([A-D])(?:\n[A-D]){8,}/g)) {
    const qn = Number(m[1]);
    if (!ans[qn]) ans[qn] = m[2].toUpperCase();
  }

  // 2) Solution blocks: "Question N" / "Câu N" ("- ĐÚNG" scoped per-option so A..C SAI never captures A!)
  for (const blk of text.split(/(?=(?:^|\n)\s*(?:Question|Câu)\s+(?:[1-9]|[1-3]\d|40)\b)/i)) {
    const qm = blk.match(/^\s*(?:Question|Câu)\s+([1-9]|[1-3]\d|40)(?!\s*[-–]\s*\d)\b/i);
    if (!qm) continue;
    const qn = Number(qm[1]);
    if (!ans[qn]) {
      const m1 = blk.match(/(?:^|\n)\s*[•*-]?\s*([A-D])\.\s+(?:(?!(?:^|\n)\s*[•*-]?\s*[A-D]\.\s)[\s\S]){1,420}?\s*[-–]\s*ĐÚNG\b/i);
      const m2 = blk.match(/(?:Chọn|Đáp án(?:\s+đúng)?\s*[:.]?|=>\s*(?:Đáp án\s*[:.]?)?|=>)\s*([A-D])(?=\s|$|[.,;)])/i);
      const mHdr = blk.match(/^(?:Question|Câu)\s+(?:[1-9]|[1-3]\d|40)\s*[.:]\s*([A-D])(?=\s|\.|,|$)/i);
      const mCheck = blk.match(/(?:^|\n)\s*[•*-]?\s*([A-D])(?:\s+đúng\b|\.\s+[^\n]{1,120}?[✔✓])/i);
      if (m1) ans[qn] = m1[1].toUpperCase();
      else if (m2) ans[qn] = m2[1].toUpperCase();
      else if (mHdr) ans[qn] = mHdr[1].toUpperCase();
      else if (mCheck) ans[qn] = mCheck[1].toUpperCase();
    }
    if (!ans[qn] && !ansText[qn]) {
      const mTxt = blk.match(/Đáp án\s*:\s*\n*\s*([^\n]{2,240})/i);
      if (mTxt && !/^đề\s+Tốt/i.test(mTxt[1].trim())) ansText[qn] = mTxt[1].trim();
    }
    if (!ans[qn] && !arrSeq[qn]) {
      const dMatch = [...blk.matchAll(/(?:^|\s)D\.\s+[a-f](?:\s*[-–]\s*[a-f]){1,5}/gi)].pop();
      const postOpts = dMatch ? blk.slice(dMatch.index + dMatch[0].length) : blk;
      if (postOpts) {
        const numbered = [...postOpts.matchAll(/(?:^|\n)\s*(?:[•*-]\s*)?([1-6])\s*[.)]?\s*([a-f])\s*[.)]\s+/g)]
          .sort((a, b) => Number(a[1]) - Number(b[1]) || (a.index - b.index));
        if (numbered.length >= 2) {
          const seenN = new Set();
          const seq = [];
          for (const om of numbered) {
            if (!seenN.has(om[1])) {
              seenN.add(om[1]);
              seq.push(om[2].toLowerCase());
            }
          }
          if (seq.length >= 2) arrSeq[qn] = seq.join('');
        } else {
          const walked = [...postOpts.matchAll(/(?:^|\n)\s*(?:[•*-]\s*)?([a-f])(?:\.\s+(?:[A-Z“"‘(\[]|Dear\b|Hi\b|Hello\b)|\s+[^\n]{8,80})/g)].map(x => x[1].toLowerCase());
          const uniqueWalked = [...new Set(walked)];
          if (uniqueWalked.length >= 3) arrSeq[qn] = uniqueWalked.join('');
        }
      }
    }
  }

  // 3) Key-only lists inside solOnlyText ("1- A", "1: B", "1. B\n2. A", "1B", NEVER "1. A. <word>" option lines)
  for (const m of text.matchAll(/(?:^|\s)([1-9]|[1-3]\d|40)\s*[-.:]\s*([A-D])(?=\s*(?:\n|$|\b(?:[1-9]|[1-3]\d|40)\s*[-.:]))(?!\s*[.)]\s*[A-Za-z])/g)) {
    const q = Number(m[1]);
    if (!ans[q]) ans[q] = m[2];
  }
  for (const m of text.matchAll(/(?:^|\s)([1-9]|[1-3]\d|40)([A-D])(?=\s|$|[.,;])/g)) {
    const q = Number(m[1]);
    if (!ans[q]) ans[q] = m[2];
  }

  Object.defineProperty(ans, '_arrSeq', { value: arrSeq, enumerable: false });
  Object.defineProperty(ans, '_ansText', { value: ansText, enumerable: false });
  return ans;
}

function findOptionMatches(str) {
  const rx = /(?:(?:^|\s)([A-D])\s*[.)](?:\s+|(?=[A-Za-z0-9"“‘(\[]))|(?<=[a-z0-9.,;:?!)'"\]”’])([B-D])\s*[.)](?:\s+))/g;
  return [...str.matchAll(rx)].map(m => {
    const out = [m[0], m[1] || m[2]];
    out.index = m.index;
    return out;
  });
}

function splitOptionsFromBlock(rawOptText) {
  const cleaned = stripWatermarks(rawOptText).replace(/\s+/g, ' ').trim();
  const matches = findOptionMatches(cleaned);

  // Path A: standard A -> B -> C -> D (or rare PDF typo A -> B -> C -> A at final option)
  if (matches.length >= 4) {
    let seq = [];
    for (let i = 0; i <= matches.length - 4; i++) {
      const l0 = matches[i][1], l1 = matches[i + 1][1], l2 = matches[i + 2][1], l3 = matches[i + 3][1];
      if (l0 === 'A' && l1 === 'B' && l2 === 'C' && (l3 === 'D' || (l3 === 'A' && i === matches.length - 4))) {
        seq = [matches[i], matches[i + 1], matches[i + 2], matches[i + 3]];
      }
    }
    // Path B: two-column docx tables laid out as A -> C -> B -> D
    if (!seq.length) {
      for (let i = 0; i <= matches.length - 4; i++) {
        if (matches[i][1] === 'A' && matches[i + 1][1] === 'C' && matches[i + 2][1] === 'B' && matches[i + 3][1] === 'D') {
          const rawSlices = [0, 1, 2, 3].map(k => {
            const start = matches[i + k].index + matches[i + k][0].length;
            const end = k < 3 ? matches[i + k + 1].index : cleaned.length;
            return { letter: matches[i + k][1], txt: cleaned.slice(start, end).trim() };
          });
          if (rawSlices.every(s => s.txt)) {
            return {
              opts: ['A', 'B', 'C', 'D'].map(L => rawSlices.find(s => s.letter === L).txt),
              firstOptIndex: matches[i].index
            };
          }
        }
      }
    }
    if (seq.length === 4) {
      const opts = [];
      for (let k = 0; k < 4; k++) {
        const start = seq[k].index + seq[k][0].length;
        const end = k < 3 ? seq[k + 1].index : cleaned.length;
        const txt = cleaned.slice(start, end).trim();
        if (!txt) return null;
        opts.push(txt);
      }
      return { opts, firstOptIndex: seq[0].index };
    }
  }

  // Path C: fallback for rare PDFs dropping "D." before final sentence line after "C."
  if (matches.length >= 3) {
    const rawLinesBlock = stripWatermarks(rawOptText);
    const rawM = findOptionMatches(rawLinesBlock);
    for (let i = 0; i <= rawM.length - 3; i++) {
      if (rawM[i][1] === 'A' && rawM[i + 1][1] === 'B' && rawM[i + 2][1] === 'C') {
        const sA = rawLinesBlock.slice(rawM[i].index + rawM[i][0].length, rawM[i + 1].index).replace(/\s+/g, ' ').trim();
        const sB = rawLinesBlock.slice(rawM[i + 1].index + rawM[i + 1][0].length, rawM[i + 2].index).replace(/\s+/g, ' ').trim();
        const tailC = rawLinesBlock.slice(rawM[i + 2].index + rawM[i + 2][0].length).trim();
        const cLines = tailC.split('\n').map(l => l.trim()).filter(Boolean);
        if (sA && sB && cLines.length >= 2) {
          const splitSentenceIdx = cLines.findIndex((l, idx) => idx > 0 && /[.!?]$/.test(cLines[idx - 1]) && /^[A-Z]/.test(l));
          if (splitSentenceIdx > 0) {
            const sC = cLines.slice(0, splitSentenceIdx).join(' ').trim();
            const sD = cLines.slice(splitSentenceIdx).join(' ').trim();
            if (sC && sD) {
              const firstInCleaned = findOptionMatches(cleaned).find(m => m[1] === 'A');
              return { opts: [sA, sB, sC, sD], firstOptIndex: firstInCleaned ? firstInCleaned.index : 0 };
            }
          }
        }
      }
    }
  }
  return null;
}

function parseQuestionsAndSections(examTextRaw, answerKeyMap) {
  // For multi-test single files (e.g. 24-code Thai Nguyen), trim cleanly to the first exam booklet
  let sourceExamText = examTextRaw;
  if ((examTextRaw.match(/\bQuestion\s+1\b/gi) || []).length >= 5) {
    const firstEnd = examTextRaw.search(/\n\s*(?:-+\s*THE END\s*-+|---THE END OF THE TEST---)\s*(?:\n|$)/i);
    if (firstEnd > 4000) sourceExamText = examTextRaw.slice(0, firstEnd);
  }

  // Cut cleanly BEFORE solution/answer key section so zero external explanations enter examBody
  const cutRx = /(?:^|\n|\s)(?:HƯỚNG DẪN GIẢI|ĐÁP ÁN VÀ LỜI GIẢI|ĐÁP ÁN CHI TIẾT|ĐÁP ÁN CHÍNH THỨC|ĐÁP ÁN THAM KHẢO|BẢNG ĐÁP ÁN|Mạch ý hợp lí\s*:|---THE END OF THE TEST---|[—–-]{2,}\s*THE END\s*[—–-]*|[-–—*.\s]{3,}HẾT[-–—*.\s]*|[-–—]{3,}\s*HẾT\s*[-–—]{3,})/i;
  const cutMatch = sourceExamText.match(cutRx);
  const solBoundaryIdx = findSolutionStartIndex(sourceExamText);
  const candidateCuts = [
    cutMatch && cutMatch.index > 3500 ? cutMatch.index : Infinity,
    solBoundaryIdx > 3500 ? solBoundaryIdx : Infinity
  ];
  const minCut = Math.min(...candidateCuts);
  const examBody = Number.isFinite(minCut) ? sourceExamText.slice(0, minCut) : sourceExamText;

  // Detect question markers in sequential order 1..40
  const qPositions = [];
  const seenQ = new Set();
  const explicitQCount = new Set([...examBody.matchAll(/\bQuestion\s+([1-9]|[1-3]\d|40)(?!\s*[-–]\s*\d)\b/gi)].map(x => x[1])).size;
  const qRx = explicitQCount >= 34
    ? /\bQuestion\s+([1-9]|[1-3]\d|40)(?!\s*[-–]\s*\d)\s*(?:[:.]\s*|\s+(?=[A-Z0-9"“‘(\[]|a\.\s+))|(?:^|\n)\s*([1-9]|[1-3]\d|40)\.\s*(?=\n?\s*(?:A\s*[.)]|a\.\s+))/gi
    : /\bQuestion\s+([1-9]|[1-3]\d|40)(?!\s*[-–]\s*\d)\s*(?:[:.]\s*|\s+(?=[A-Z0-9"“‘(\[]|a\.\s+))|(?:^|\n)\s*([1-9]|[1-3]\d|40)\.\s*(?=\n?\s*(?:A\s*[.)]|a\.\s+|Dear\b|Hi\b|Hello\b|At\s+(?:an?|the)\b|To\b|The\s+(?:word|words|phrase|phrasal|pronoun|author|writer|passage|clause|sentence|information|statement|following|title|main|best)\b|Which\b|What\b|Who\b|Why\b|How\b|When\b|According\b|Where\b|It\s+can\b|In\s+(?:which|what|the|paragraph)\b|All\b|None\b)|[^\n]{8,320}\n\s*A\s*[.)])/gi;
  let m;
  while ((m = qRx.exec(examBody)) !== null) {
    const num = Number(m[1] || m[2]);
    if (num >= 1 && num <= 40 && !seenQ.has(num)) {
      // Avoid out-of-order false prose mentions ("In Question 15" when expecting Q1)
      if (num === seenQ.size + 1 || num > seenQ.size) {
        seenQ.add(num);
        qPositions.push({ num, index: m.index, fullMatchLen: m[0].length, isBareNum: !!m[2] });
      }
    }
  }
  if (qPositions.length !== 40) {
    return { ok: false, reason: `question_count_${qPositions.length}` };
  }
  qPositions.sort((a, b) => a.index - b.index);
  for (let i = 0; i < 40; i++) {
    if (qPositions[i].num !== i + 1) {
      return { ok: false, reason: `non_sequential_q_${qPositions[i].num}_at_${i + 1}` };
    }
  }

  // Extract section instruction headers even when PDF collapses Option D and next "Read..." onto one line
  const secRx = /(?:^|\n|\s)(?=(?:Read\s+(?:of\s+)?the\s+(?:following|passage|article|instructions|announcement|leaflet|advertisement|text)|Mark\s+the\s+letter\s+A,\s*B,\s*C)[\s\S]{0,280}?(?:mark\s+the\s+letter|to\s+indicate|numbered\s+blanks|following\s+questions|from\s+\d+\s+to\s+\d+))((?:Read\s+(?:of\s+)?the\s+(?:following|passage|article|instructions|announcement|leaflet|advertisement|text)|Mark\s+the\s+letter\s+A,\s*B,\s*C)[^\n]*(?:\n[^\n]{0,160}(?:to indicate|answer sheet|following questions|numbered blanks|from \d+ to \d+)[^\n]*)?)/gi;
  const secAnchors = [];
  while ((m = secRx.exec(examBody)) !== null) {
    const leadWs = m[0].length - m[1].length;
    const realIdx = m.index + leadWs;
    secAnchors.push({ index: realIdx, header: m[1].replace(/\s+/g, ' ').trim(), endIndex: m.index + m[0].length });
  }

  const arrSeqMap = (answerKeyMap && answerKeyMap._arrSeq) || {};
  const ansTextMap = (answerKeyMap && answerKeyMap._ansText) || {};

  const parsedQuestions = [];
  for (let i = 0; i < 40; i++) {
    const cur = qPositions[i];
    let nextEnd = i < 39 ? qPositions[i + 1].index : examBody.length;
    // Also stop before next section header if one lies between cur and next Q
    const nextSec = secAnchors.find(s => s.index > cur.index && s.index < nextEnd);
    if (nextSec) nextEnd = nextSec.index;

    let rawSlice = examBody.slice(cur.index, nextEnd);
    // Defensive trim against residual end-of-test or Vietnamese explanation tails glued after Q40
    const tailJunkIdx = rawSlice.search(/(?:\s*[—–-]{2,}\s*THE END|\s*[-–—]{3,}\s*HẾT|(?:\s|[.])HẾT(?=\s|$|[•*-])|\s+Thí sinh không được sử dụng tài liệu|\s+Mạch ý hợp lí\s*:|\s+Thứ tự chuẩn|\s+Trình tự logic|\s+ĐÁP ÁN THAM KHẢO|\s+ĐÁP ÁN CHÍNH THỨC|\s+=>\s*Đáp án\b)/);
    if (tailJunkIdx > 0) rawSlice = rawSlice.slice(0, tailJunkIdx);
    const bodyForSplit = cur.isBareNum
      ? rawSlice.replace(new RegExp(`^\\s*${cur.num}\\.\\s*`), '')
      : rawSlice.replace(new RegExp(`^\\s*Question\\s+${cur.num}\\s*[:.]?\\s*`, 'i'), '');
    const split = splitOptionsFromBlock(bodyForSplit);
    if (!split) {
      return { ok: false, reason: `missing_4_options_q_${cur.num}` };
    }
    const stem = bodyForSplit.replace(/\s+/g, ' ').trim().slice(0, split.firstOptIndex).trim();
    const stemClean = bodyForSplit.slice(0, Math.min(bodyForSplit.length, stem.length + 24)).split(/(?:^|\s|(?<=\d))A\s*[.)]/)[0].replace(/\s*\n\s*/g, '\n').trim();
    let ansLetter = answerKeyMap[cur.num];
    if (!ansLetter && arrSeqMap[cur.num]) {
      const targetSeq = arrSeqMap[cur.num];
      const normOpts = split.opts.map(o => o.toLowerCase().replace(/[^a-f]/g, ''));
      let hitIdx = normOpts.findIndex(s => s === targetSeq);
      if (hitIdx < 0 && targetSeq.length >= 2) {
        const prefHits = normOpts.map((s, idx) => (s.startsWith(targetSeq) ? idx : -1)).filter(idx => idx >= 0);
        if (prefHits.length === 1) hitIdx = prefHits[0];
      }
      if (hitIdx >= 0) ansLetter = ['A', 'B', 'C', 'D'][hitIdx];
    }
    if (!ansLetter && ansTextMap[cur.num]) {
      const normTarget = ansTextMap[cur.num].toLowerCase().replace(/[^a-z0-9]/g, '');
      const hitIdx = split.opts.findIndex(o => {
        const no = o.toLowerCase().replace(/[^a-z0-9]/g, '');
        return no === normTarget || (normTarget.length >= 2 && no.startsWith(normTarget)) || (normTarget.length > 20 && no.includes(normTarget.slice(0, 28)));
      });
      if (hitIdx >= 0) ansLetter = ['A', 'B', 'C', 'D'][hitIdx];
    }
    if (!ansLetter || !['A', 'B', 'C', 'D'].includes(ansLetter)) {
      return { ok: false, reason: `missing_answer_q_${cur.num}` };
    }
    parsedQuestions.push({
      num: cur.num,
      stem: stemClean,
      options: split.opts,
      answerIndex: ['A', 'B', 'C', 'D'].indexOf(ansLetter),
      sectionAnchor: [...secAnchors].reverse().find(s => s.index < cur.index) || null
    });
  }

  // Group into contiguous sections based on sectionAnchor index (or default THPT blocks if anchor merged)
  const sections = [];
  for (const q of parsedQuestions) {
    const key = q.sectionAnchor ? q.sectionAnchor.index : -1;
    let sec = sections[sections.length - 1];
    if (!sec || sec._anchorIdx !== key) {
      const startPos = q.sectionAnchor ? q.sectionAnchor.endIndex : 0;
      const firstQPos = qPositions.find(p => p.num === q.num).index;
      let passageText = stripWatermarks(examBody.slice(startPos, firstQPos));
      // Trim trailing lone section artifacts or answer-sheet preamble (e.g. "to 40.")
      passageText = passageText.replace(/^\s*(?:(?:to indicate[^\n]*|(?:from\s+\d+\s+)?to\s+\d+\.?)\s*\n?)+/i, '').trim();
      sec = {
        _anchorIdx: key,
        instruction: q.sectionAnchor ? q.sectionAnchor.header : 'Read the text carefully and choose the best option A, B, C, or D.',
        passageText,
        questions: []
      };
      sections.push(sec);
    }
    sec.questions.push(q);
  }

  // Classify each section accurately into THPT 2025+ formats
  sections.forEach((sec, sIdx) => {
    const qCount = sec.questions.length;
    const hdr = sec.instruction.toLowerCase();
    const hasArrLines = sec.questions.some(q => /(?:^|\n)\s*a\.\s+[\s\S]*?\nb\.\s+/i.test(q.stem));
    const hasInsertionSlot = /\[I\]|\[II\]|\[III\]|\[IV\]/.test(sec.passageText);
    const hasLongOpts = sec.questions.some(q => q.options.some(o => o.split(/\s+/).length >= 6));

    let questionType = 'reading_8';
    if (hasArrLines || /arrangement/i.test(hdr) || (qCount === 5 && sec.passageText.length < 120)) {
      questionType = 'arrangement';
    } else if (qCount === 6) {
      if (/announcement|notice/i.test(hdr)) questionType = 'announcement_cloze';
      else if (/leaflet|brochure/i.test(hdr)) questionType = 'leaflet_cloze';
      else questionType = sIdx === 0 ? 'announcement_cloze' : 'leaflet_cloze';
    } else if (qCount === 5 && (hasLongOpts || /\(\d{1,2}\)\s*[_…]{2,}/.test(sec.passageText) || !hasArrLines)) {
      questionType = 'information_filling';
    } else if (qCount >= 9 || (qCount >= 8 && hasInsertionSlot)) {
      questionType = 'reading_10';
    } else if (qCount >= 7) {
      questionType = 'reading_8';
    }

    sec.questionType = questionType;
    sec.questionRange = [sec.questions[0].num, sec.questions[sec.questions.length - 1].num];
    delete sec._anchorIdx;
  });

  // Require at least 3 sections, clean non-empty passages on every reading/cloze section
  if (sections.length < 3) {
    return { ok: false, reason: `too_few_sections_${sections.length}` };
  }
  const emptySec = sections.find(s => s.questionType !== 'arrangement' && s.passageText.length < 120);
  if (emptySec) {
    return { ok: false, reason: `empty_passage_${emptySec.questionType}` };
  }
  const readingChars = sections.reduce((s, sec) => s + sec.passageText.length, 0);
  if (readingChars < 2200) {
    return { ok: false, reason: `insufficient_passages_${readingChars}_chars` };
  }

  return { ok: true, sections, parsedQuestions };
}

function classifyQuestionSubSkill(q, questionType) {
  const stem = q.stem.toLowerCase();
  const optsJoined = q.options.join(' ').toLowerCase();
  const cleanOpts = q.options.map(o => o.trim().toLowerCase());
  if (questionType === 'arrangement') return /:\s|^[a-d]\.\s*[A-Z][a-z]+:/m.test(q.stem) ? 'dialogue_order' : 'paragraph_order';
  if (questionType === 'information_filling') {
    if (cleanOpts.every(o => /^(?:which|that|who|whom|whose|where|when)\b/.test(o) || /\b(?:being|having|written|established|designed|made|built|created|known|located)\b/.test(o))) {
      return 'participle_relative_clause';
    }
    if (cleanOpts.some(o => /^(?:if|unless|when|while|although|though|because|since|as\s|once|provided|despite|however|moreover|therefore)\b/.test(o))) {
      return 'adverbial_or_connector_clause';
    }
    if (cleanOpts.every(o => /^(?:is|are|was|were|has|have|had|can|could|will|would|may|might|must|should)\b/.test(o))) {
      return 'verb_predicate_clause';
    }
    return 'clause_coherence';
  }
  if (questionType === 'leaflet_cloze' || questionType === 'announcement_cloze') {
    if (cleanOpts.every(o => /^(?:a|an|the|ø|no article|another|other|others|the other|the others|each|every|many|much|some|any|few|a few|little|a little|several|both|all|most)$/.test(o))) {
      return 'articles_determiners';
    }
    if (cleanOpts.every(o => /^(?:and|but|or|so|yet|for|nor|because|since|as|although|though|even though|while|whereas|despite|in spite of|however|therefore|moreover|furthermore|nevertheless|unless|if|when|until|once)$/.test(o))) {
      return 'conjunction_connector';
    }
    if (cleanOpts.every(o => /^(?:which|who|whom|whose|that|where|when|why|what)$/.test(o))) {
      return 'relative_pronoun';
    }
    if (cleanOpts.every(o => /^(?:in|on|at|for|to|with|by|from|of|about|into|over|under|through|against|between|among|across|towards?|during|without|within)$/.test(o))) {
      return 'preposition';
    }
    const strippedRoots = cleanOpts.map(o => o.replace(/^(?:un|in|im|il|ir|dis|mis|non|re)/, ''));
    if (cleanOpts.every(o => /^[a-z]{3,}$/.test(o)) && (
      (cleanOpts[0].slice(0, 4) === cleanOpts[1].slice(0, 4) && cleanOpts[0].slice(0, 4) === cleanOpts[2].slice(0, 4))
      || (strippedRoots[0].slice(0, 4) === strippedRoots[1].slice(0, 4) && strippedRoots[0].length >= 4)
    )) {
      return 'word_formation';
    }
    if (cleanOpts.some(o => /^(?:to\s+[a-z]+|[a-z]+ing|[a-z]+ed|has\s+[a-z]+|have\s+[a-z]+|being\s+[a-z]+)$/.test(o)) &&
      cleanOpts.filter(o => /^(?:to\s+[a-z]+|[a-z]+(?:ing|ed)|(?:has|have|is|are|was|were|be|being)\s+[a-z]+)$/.test(o)).length >= 3) {
      return 'verb_tense_or_reduced';
    }
    if (cleanOpts.some(o => /^[a-z]+\s+(?:up|out|off|down|over|away|forward|through|on|in|into|after|with|for|from|to)\b/.test(o))) {
      return 'phrasal_or_collocation';
    }
    if (cleanOpts.some(o => o.split(/\s+/).length >= 3)) return 'word_order_or_collocation';
    return 'word_choice';
  }
  if (/\b(?:closest|synonym|best replaced)\b/.test(stem)) return 'closest_meaning';
  if (/\b(?:opposite|antonym)\b/.test(stem)) return 'opposite_meaning';
  if (/\b(?:not mentioned|not true|except)\b/.test(stem)) return 'negative_fact';
  if (/\b(?:refer|refers|stand for)\b/.test(stem)) return 'reference';
  if (/\b(?:paraphrase|best paraphrases|essential information)\b/.test(stem)) return 'paraphrase_sentence';
  if (/\[i\]|\[ii\]|\[iii\]|\[iv\]|best fit/.test(stem + ' ' + optsJoined)) return 'sentence_insertion';
  if (/\b(?:infer|inferred|implied|likely)\b/.test(stem)) return 'inference';
  if (/\b(?:best title|main idea|summari[sz]es|purpose of the passage|primarily to)\b/.test(stem)) return 'main_idea_summary';
  return 'detail_comprehension';
}

function getParagraphSlice(passageText, paraNum) {
  const paras = String(passageText || '').split(/\n{2,}|\n(?=\[?(?:Paragraph\s+)?\d|[A-Z])/).map(p => p.trim()).filter(p => p.length > 40);
  if (!paraNum || paraNum < 1 || paraNum > paras.length) return passageText;
  return paras[paraNum - 1] || passageText;
}

function extractQuotedTargetTerm(stem) {
  const q1 = stem.match(/["“]([^"”]{2,90})["”]/) || stem.match(/['‘]([^'’]{2,45})['’]/);
  if (q1) return q1[1].trim();
  const q2 = stem.match(/\b(?:word|words|phrase|phrasal verb|pronoun)\s+([a-zA-Z-]{2,25}(?:\s+[a-z-]{2,15}){0,2})\s+(?:in\s+(?:the\s+)?(?:paragraph|passage)|is\b|can\b|mostly\b|refers?\b)/i);
  return q2 ? q2[1].trim() : '';
}

function expandTokenVariants(token, allLex) {
  const variants = new Set([token]);
  const entry = allLex && allLex[token];
  if (entry) {
    (entry.synonyms || []).forEach(s => String(s).toLowerCase().split(/\s+/).forEach(w => { if (w.length >= 4) variants.add(w); }));
    (entry.antonyms || []).forEach(s => String(s).toLowerCase().split(/\s+/).forEach(w => { if (w.length >= 4) variants.add(w); }));
    Object.values(entry.wordFamily || {}).flat().forEach(wf => {
      if (wf && wf.term) variants.add(String(wf.term).toLowerCase().trim());
    });
  }
  return variants;
}

function findEvidenceQuote(passageText, q, correctOption, questionType, allLex) {
  if (!passageText || passageText.length < 40) return '';
  const sentences = passageText.replace(/\s+/g, ' ').split(/(?<=[.!?])\s+/).filter(s => s.length > 20);
  if (!sentences.length) return '';

  // 1) Cloze & Info-Filling blanks: return the sentence holding blank (q.num)
  if (questionType === 'leaflet_cloze' || questionType === 'announcement_cloze' || questionType === 'information_filling') {
    const blankHit = sentences.find(s => new RegExp(`\\(\\s*${q.num}\\s*\\)`).test(s));
    if (blankHit) return blankHit.slice(0, 240);
  }

  // 2) Sentence Insertion [I][II][III][IV]: return sentence holding the matching slot marker
  const slotMatch = String(correctOption || '').match(/\[(I{1,3}|IV)\]/i);
  if (slotMatch) {
    const marker = `[${slotMatch[1].toUpperCase()}]`;
    const slotHit = sentences.find(s => s.includes(marker));
    if (slotHit) return slotHit.slice(0, 240);
  }

  // Filter down to target paragraph if stem states "in paragraph N"
  const paraM = q.stem.match(/\bparagraph\s+([1-6])\b/i);
  const searchPool = paraM ? getParagraphSlice(passageText, Number(paraM[1])).replace(/\s+/g, ' ').split(/(?<=[.!?])\s+/).filter(s => s.length > 20) : sentences;
  const activeSentences = searchPool.length ? searchPool : sentences;

  // 3) Quoted word/phrase/pronoun in stem
  const quoted = extractQuotedTargetTerm(q.stem);
  if (quoted) {
    const qLow = quoted.toLowerCase();
    const hit = activeSentences.find(s => s.toLowerCase().includes(qLow)) || sentences.find(s => s.toLowerCase().includes(qLow));
    if (hit) return hit.slice(0, 240);
  }

  // 4) Lexical + synonym/wordFamily overlap between (stem + correct option) and passage sentences
  const baseTokens = `${q.stem} ${correctOption}`
    .toLowerCase()
    .replace(/[^a-z\s]/g, ' ')
    .split(/\s+/)
    .filter(w => w.length >= 4 && !/^(?:which|what|where|when|about|paragraph|following|statement|passage|writer|author|mentioned|true|except|best|infer|inferred|most|main|purpose)$/.test(w));

  let best = '';
  let bestScore = 0;
  for (const s of activeSentences) {
    const low = s.toLowerCase();
    let sc = 0;
    for (const tk of new Set(baseTokens)) {
      const variants = expandTokenVariants(tk, allLex);
      for (const v of variants) {
        if (low.includes(v)) {
          sc += v === tk ? (tk.length >= 7 ? 2 : 1) : 1;
          break;
        }
      }
    }
    if (sc > bestScore) {
      bestScore = sc;
      best = s;
    }
  }
  if (bestScore >= 1) return best.slice(0, 240);
  return paraM && activeSentences[0] ? activeSentences[0].slice(0, 240) : sentences[0].slice(0, 240);
}

function splitArrangementSegments(stem) {
  const map = {};
  for (const m of String(stem || '').matchAll(/(?:^|\n|\s)([a-f])\.\s+([\s\S]*?)(?=(?:\n\s*[a-f]\.\s+|\s[a-f]\.\s+(?:[A-Z“"‘]|Dear|Hi|Hello)|$))/g)) {
    map[m[1].toLowerCase()] = m[2].replace(/\s+/g, ' ').trim();
  }
  return map;
}

function detectConnectorRole(lineText, isStarterPos) {
  if (!lineText) return isStarterPos ? 'câu dẫn bối cảnh tự nhiên' : 'nối tiếp mạch thông tin trực tiếp';
  if (/^(?:Hi|Hello|Dear|Good morning|Good afternoon)\b/i.test(lineText) || /\?\s*$/.test(lineText.slice(0, 90))) {
    return 'lời chào / câu hỏi mở đầu tự nhiên';
  }
  if (/^(?:However|Nevertheless|Yet|Although|Even so|On the other hand)\b/i.test(lineText)) {
    return 'từ nối chuyển ý tương phản (However/Yet...)';
  }
  if (/^(?:Furthermore|Moreover|In addition|Additionally|Besides|Secondly|Next|Also)\b/i.test(lineText)) {
    return 'từ nối bổ sung luận điểm tiếp theo';
  }
  if (/^(?:Therefore|Thus|Hence|As a result|Consequently|For this reason)\b/i.test(lineText)) {
    return 'quan hệ nguyên nhân – hệ quả từ ý đứng trước';
  }
  if (/^(?:Finally|In conclusion|To sum up|All in all|Overall|Best regards|Sincerely|Yours)\b/i.test(lineText)) {
    return 'tín hiệu kết đoạn / lời chào kết';
  }
  if (/^(?:This|These|Those|Such|It|They)\b/i.test(lineText)) {
    return 'cụm/đại từ hồi chỉ quy chiếu về danh từ vừa nêu';
  }
  return isStarterPos ? 'câu giới thiệu chủ đề / bối cảnh mở đầu' : 'câu triển khai chi tiết mạch ý liền trước';
}

function lookupGlossTerm(rawOpt, allLex, repoGloss) {
  const clean = String(rawOpt || '').trim().toLowerCase();
  if (!/^[a-z-]{3,24}$/.test(clean)) return null;
  if (repoGloss[clean] && repoGloss[clean].vi) return repoGloss[clean];
  if (allLex && allLex[clean]) {
    const e = allLex[clean];
    const vi = e.senses && e.senses[0] ? String(e.senses[0].meaningVi || '').trim() : '';
    const ipa = e.ipa ? String(e.ipa.us || e.ipa.uk || '').trim() : '';
    if (vi) return { vi, phonetic: ipa, cefr: (e.senses?.[0]?.level || 'B2') };
  }
  const lemma = repoGloss._lemmas && repoGloss._lemmas[clean] && repoGloss._lemmas[clean].lemma;
  if (lemma && allLex && allLex[lemma] && allLex[lemma].senses?.[0]?.meaningVi) {
    return { vi: allLex[lemma].senses[0].meaningVi, phonetic: allLex[lemma].ipa?.us || '' };
  }
  return null;
}

function analyzeQuestionPedagogy(q, sec, subSkill, evidenceQuote, repoGloss, examId) {
  const letters = ['A', 'B', 'C', 'D'];
  const ansL = letters[q.answerIndex];
  const ansText = q.options[q.answerIndex];
  const allLex = repoGloss._allLex || {};
  const distractorHints = [];
  const paraphrasePairs = [];

  if (sec.questionType === 'arrangement') {
    const seq = ansText.toLowerCase().replace(/[^a-f]/g, '').split('');
    const segs = splitArrangementSegments(q.stem);
    const firstCue = seq[0] ? detectConnectorRole(segs[seq[0]], true) : 'câu mở đầu';
    const nextCues = seq.slice(1, 3).map(k => `${k}. (${detectConnectorRole(segs[k], false)})`).join(' → ');
    const wrongStarters = new Set();
    q.options.forEach((opt, idx) => {
      if (idx === q.answerIndex) return;
      const badSeq = opt.toLowerCase().replace(/[^a-f]/g, '').split('');
      const stKey = badSeq[0];
      if (stKey && stKey !== seq[0]) {
        wrongStarters.add(stKey);
        distractorHints.push({ idx, tag: 'Sai câu mở đầu', noteVi: `${letters[idx]} đặt '${stKey}.' lên đầu trong khi câu này mang ${detectConnectorRole(segs[stKey], false)}.` });
      } else {
        distractorHints.push({ idx, tag: 'Đứt mạch liên kết', noteVi: `${letters[idx]} đảo sai trật tự chuyển ý sau câu '${stKey || '?'}'.` });
      }
    });
    const wrongNote = wrongStarters.size
      ? ` Loại các phương án mở bằng (${[...wrongStarters].join(', ')}) vì không phù hợp làm câu dẫn đầu đoạn.`
      : ' Các phương án còn lại làm đứt quy chiếu giữa câu trước và câu sau.';
    return {
      explanationVi: `Đáp án đúng là ${ansL} (${ansText}). Câu '${seq[0] || ''}' đứng đầu vì có ${firstCue}; nối tiếp theo ${nextCues}.${wrongNote}`,
      distractorHints,
      paraphrasePairs
    };
  }

  if (sec.questionType === 'leaflet_cloze' || sec.questionType === 'announcement_cloze' || sec.questionType === 'information_filling') {
    const subSkillNotes = {
      articles_determiners: 'Xét danh từ đếm được số ít/nhiều/xác định phía sau chỗ trống để chọn đúng mạo từ hoặc lượng từ.',
      conjunction_connector: 'Xét quan hệ logic giữa hai vế (đồng hướng / nhượng bộ tương phản / nguyên nhân – kết quả) để chọn liên từ chuẩn.',
      relative_pronoun: 'Xét danh từ tiền ngữ đứng trước (chỉ người, vật, sở hữu hay trạng ngữ nơi chốn/thời gian) để chọn đại từ quan hệ.',
      preposition: 'Cụm giới từ cố định đi kèm danh từ hoặc tính/động từ ngay trước hoặc sau chỗ trống.',
      word_formation: 'Kiểm tra vị trí cấu trúc (sau mạo từ/tính từ cần danh từ, trước danh từ cần tính từ, bổ nghĩa động từ cần trạng từ) để chia đúng từ loại.',
      verb_tense_or_reduced: 'Xét thì động từ hoặc rút gọn mệnh đề quan hệ (V-ing chủ động / V-ed bị động / to-V mục đích).',
      phrasal_or_collocation: 'Kiểm tra cụm động từ (phrasal verb) hoặc collocation cố định hợp ngữ cảnh.',
      word_order_or_collocation: 'Áp dụng trật tự cụm danh từ / tính từ tự nhiên (OSASCOMP) và ngữ pháp câu.',
      participle_relative_clause: 'Điền mệnh đề quan hệ hoặc cụm phân từ rút gọn đồng chủ ngữ hòa hợp với vế chính.',
      adverbial_or_connector_clause: 'Xác định mệnh đề trạng ngữ chỉ điều kiện/nhượng bộ/thời gian nối mạch ý với câu liền kề.',
      verb_predicate_clause: 'Hoàn chỉnh cụm vị ngữ chia đúng thì và hòa hợp chủ-vị với danh từ trước chỗ trống.',
      clause_coherence: 'Chọn mệnh đề giữ nguyên chủ ngữ logic và nối mạch nguyên nhân – hệ quả trực tiếp với câu trước/sau chỗ trống.',
      word_choice: 'Đối chiếu sắc thái nghĩa của 4 từ cùng từ loại để chọn từ khớp nhất với chủ đề đoạn.'
    };
    const rightGloss = lookupGlossTerm(ansText, allLex, repoGloss);
    const vocabNotes = [];
    if (rightGloss) vocabNotes.push(`Đúng ${ansL} (${ansText}): ${rightGloss.vi}`);
    q.options.forEach((opt, idx) => {
      if (idx === q.answerIndex) return;
      const g = lookupGlossTerm(opt, allLex, repoGloss);
      if (g) {
        vocabNotes.push(`Nhiễu ${letters[idx]} (${opt}): ${g.vi}`);
        distractorHints.push({ idx, tag: 'Nhiễu nghĩa/từ loại', noteVi: `${letters[idx]} (${opt}): ${g.vi}` });
      } else {
        distractorHints.push({ idx, tag: `Bẫy ${subSkill}`, noteVi: `${letters[idx]} (${opt}) không khớp ${subSkillNotes[subSkill] ? 'cấu trúc hoặc sắc thái câu' : 'ngữ cảnh'}.` });
      }
    });
    const ctxLine = evidenceQuote ? ` Ngữ cảnh tại chỗ trống (${q.num}): "${evidenceQuote}".` : '';
    const glossLine = vocabNotes.length ? ` Đối chiếu từ vựng: ${vocabNotes.join(' | ')}.` : '';
    return {
      explanationVi: `Chọn ${ansL} (${ansText}). ${subSkillNotes[subSkill] || 'Đối chiếu cấu trúc và nghĩa trong ngữ cảnh.'}${ctxLine}${glossLine}`,
      distractorHints,
      paraphrasePairs
    };
  }

  // Reading 8 & Reading 10 deep distractor & paraphrase extraction
  const targetTerm = extractQuotedTargetTerm(q.stem);
  const evidLow = (evidenceQuote || '').toLowerCase();
  const evidTokens = new Set(evidLow.replace(/[^a-z\s]/g, ' ').split(/\s+/).filter(w => w.length >= 5));
  const passageLower = (sec.passageText || '').toLowerCase();

  if (subSkill === 'closest_meaning' || subSkill === 'opposite_meaning') {
    const isOpp = subSkill === 'opposite_meaning';
    if (targetTerm && ansText.length <= 45) {
      paraphrasePairs.push({
        passageTerm: targetTerm.toLowerCase(),
        questionTerm: ansText.toLowerCase(),
        relation: isOpp ? 'antonym' : 'synonym',
        examId,
        questionNum: q.num
      });
    }
    const targetGloss = targetTerm ? lookupGlossTerm(targetTerm, allLex, repoGloss) : null;
    const ansGloss = lookupGlossTerm(ansText, allLex, repoGloss);
    const notes = [];
    if (targetTerm) notes.push(`Từ gốc "${targetTerm}"${targetGloss ? ` (${targetGloss.vi})` : ''}`);
    if (ansGloss) notes.push(`${isOpp ? 'trái nghĩa' : 'đồng nghĩa'} với ${ansL} (${ansText}: ${ansGloss.vi})`);
    q.options.forEach((opt, idx) => {
      if (idx === q.answerIndex) return;
      const g = lookupGlossTerm(opt, allLex, repoGloss);
      distractorHints.push({
        idx,
        tag: isOpp ? 'Đồng nghĩa / Lệch nghĩa (bẫy ngược đề)' : 'Trái nghĩa / Lệch sắc thái',
        noteVi: g ? `${letters[idx]} (${opt}): ${g.vi}` : `${letters[idx]} (${opt}) không ${isOpp ? 'trái nghĩa' : 'đồng nghĩa'} với "${targetTerm || 'từ khóa'}" trong ngữ cảnh.`
      });
    });
    return {
      explanationVi: `Đáp án đúng là ${ansL} (${ansText}). ${notes.length ? notes.join(' ') + '. ' : ''}${evidenceQuote ? `Câu gốc: "${evidenceQuote}".` : ''}`,
      distractorHints,
      paraphrasePairs
    };
  }

  // Extract lexical paraphrase pairs between evidenceQuote and correctOption
  if (evidenceQuote) {
    const optTokens = ansText.toLowerCase().replace(/[^a-z\s]/g, ' ').split(/\s+/).filter(w => w.length >= 5);
    for (const ot of new Set(optTokens)) {
      const entry = allLex[ot];
      if (!entry) continue;
      const matchSyn = (entry.synonyms || []).find(s => evidLow.includes(String(s).toLowerCase()));
      if (matchSyn) {
        paraphrasePairs.push({
          passageTerm: String(matchSyn).toLowerCase(),
          questionTerm: ot,
          relation: 'paraphrase',
          examId,
          questionNum: q.num
        });
      }
    }
    if (subSkill === 'paraphrase_sentence' && paraphrasePairs.length === 0 && (targetTerm || evidenceQuote) && ansText.length <= 220) {
      const srcSentence = targetTerm || evidenceQuote;
      if (srcSentence.length >= 25) {
        paraphrasePairs.push({
          passageTerm: srcSentence.slice(0, 140),
          questionTerm: ansText.slice(0, 140),
          relation: 'sentence_paraphrase',
          examId,
          questionNum: q.num
        });
      }
    }
  }

  q.options.forEach((opt, idx) => {
    if (idx === q.answerIndex) return;
    const lowOpt = opt.toLowerCase();
    const oTokens = lowOpt.replace(/[^a-z\s]/g, ' ').split(/\s+/).filter(w => w.length >= 5);
    const passageHits = oTokens.filter(tk => passageLower.includes(tk));
    const evidHits = oTokens.filter(tk => evidTokens.has(tk));

    if (subSkill === 'negative_fact') {
      if (passageHits.length >= 2) {
        distractorHints.push({ idx, tag: 'Có nhắc trong bài (bị loại vì đề hỏi NOT/EXCEPT)', noteVi: `${letters[idx]} chứa thông tin đã đề cập (${passageHits.slice(0, 3).join(', ')}) nên loại.` });
      } else {
        distractorHints.push({ idx, tag: 'Thông tin xuất hiện trong đoạn văn', noteVi: `${letters[idx]} thuộc nhóm chi tiết có căn cứ trong bài đọc.` });
      }
    } else if (/\b(?:only|always|never|all|every|completely|solely|impossible|without any)\b/.test(lowOpt) &&
      !/\b(?:only|always|never|all|every|completely|solely|impossible)\b/.test(evidLow)) {
      distractorHints.push({ idx, tag: 'Bẫy tuyệt đối hóa (Extreme)', noteVi: `${letters[idx]} dùng từ khẳng định tuyệt đối (only/always/never/all...) vượt mức đoạn văn.` });
    } else if (evidHits.length === 0 && passageHits.length <= 1) {
      distractorHints.push({ idx, tag: 'Suy diễn ngoài phạm vi bài', noteVi: `${letters[idx]} đưa nội dung không có căn cứ trực tiếp trong đoạn trích.` });
    } else {
      distractorHints.push({ idx, tag: 'Sai lệch / Đảo cực chi tiết', noteVi: `${letters[idx]} lặp từ khóa bài đọc nhưng biến đổi quan hệ hoặc phủ định sai ý gốc.` });
    }
  });

  const tagSummary = distractorHints.map(h => `${letters[h.idx]}: ${h.tag}`).join(' · ');
  const evidText = evidenceQuote ? ` Dẫn chứng: "${evidenceQuote}".` : '';
  return {
    explanationVi: `Đáp án đúng là ${ansL} (${ansText}).${evidText}${tagSummary ? ` Phân tích bẫy loại trừ: ${tagSummary}.` : ''}`,
    distractorHints,
    paraphrasePairs
  };
}

function loadRepoB2C2Gloss() {
  const combined = { ...HARD_VOCAB_GLOSS };
  const banks = [
    { file: 'js/vocab-c1-c2-bank.js', cefr: 'C1' },
    { file: 'js/vocab-b2-bank.js', cefr: 'B2' }
  ];
  for (const bank of banks) {
    const full = path.join(ROOT, bank.file);
    if (!fs.existsSync(full)) continue;
    const sandbox = { window: { vocabDecksDatabase: {} } };
    sandbox.window.window = sandbox.window;
    vm.runInNewContext(fs.readFileSync(full, 'utf8'), sandbox);
    for (const [deckName, cards] of Object.entries(sandbox.window.vocabDecksDatabase || {})) {
      if (!Array.isArray(cards)) continue;
      for (const c of cards) {
        const w = String(c.word || '').trim().toLowerCase();
        if (!/^[a-z]{5,18}$/.test(w)) continue;
        if (!combined[w]) {
          combined[w] = {
            cefr: /C2/i.test(deckName) ? 'C2' : bank.cefr,
            pos: 'b2-c2',
            vi: String(c.meaning || '').trim(),
            phonetic: String(c.phonetic || '').trim(),
            collocation: String(c.collocation || '').trim()
          };
        }
      }
    }
  }

  // Enrich with dictionary_lexicon.json (B2-C2 academic senses + genuine US/UK IPA)
  const lexPath = path.join(ROOT, 'data', 'dictionary_lexicon.json');
  const lemmaPath = path.join(ROOT, 'data', 'dictionary_lemmas.json');
  const lemmaLookup = fs.existsSync(lemmaPath) ? JSON.parse(fs.readFileSync(lemmaPath, 'utf8')) : {};
  let allLex = {};
  if (fs.existsSync(lexPath)) {
    allLex = JSON.parse(fs.readFileSync(lexPath, 'utf8'));
    for (const [key, entry] of Object.entries(allLex)) {
      const w = String(key || '').trim().toLowerCase();
      if (!/^[a-z]{5,18}$/.test(w)) continue;
      const sense = Array.isArray(entry.senses) && entry.senses[0] ? entry.senses[0] : {};
      const meaningVi = String(sense.meaningVi || '').trim();
      const rawLevel = String(sense.level || '').toUpperCase();
      const ipa = (entry.ipa && (entry.ipa.us || entry.ipa.uk)) ? String(entry.ipa.us || entry.ipa.uk).trim() : '';
      const pos = String(entry.partOfSpeech || sense.pos || '').trim().toLowerCase();
      const col = Array.isArray(entry.collocations) && entry.collocations[0] ? String(entry.collocations[0].en || '').trim() : '';
      if (!meaningVi) continue;

      if (combined[w]) {
        if (!combined[w].phonetic && ipa) combined[w].phonetic = ipa;
        if (!combined[w].collocation && col) combined[w].collocation = col;
      } else if (/B2|C1|C2/.test(rawLevel) || w.length >= 7) {
        const cefr = rawLevel.includes('C2') ? 'C2' : rawLevel.includes('C1') ? 'C1' : 'B2';
        combined[w] = { cefr, pos: pos || 'lexicon', vi: meaningVi, phonetic: ipa, collocation: col };
      }
    }
  }
  Object.defineProperty(combined, '_lemmas', { value: lemmaLookup, enumerable: false });
  // Load A2/B1/curated banks ONLY into _allLex (plus B2/C1/C2 curated entries into combined) for option disambiguation
  for (const bankRel of ['js/vocab-a2-bank.js', 'js/vocab-b1-bank.js']) {
    const bFull = path.join(ROOT, bankRel);
    if (!fs.existsSync(bFull)) continue;
    const sb = { window: { vocabDecksDatabase: {} } };
    sb.window.window = sb.window;
    vm.runInNewContext(fs.readFileSync(bFull, 'utf8'), sb);
    for (const cards of Object.values(sb.window.vocabDecksDatabase || {})) {
      if (!Array.isArray(cards)) continue;
      for (const c of cards) {
        const w = String(c.word || '').trim().toLowerCase();
        const mVi = String(c.meaning || '').trim();
        if (!/^[a-z -]{3,28}$/.test(w) || !mVi || allLex[w]) continue;
        allLex[w] = {
          ipa: { us: String(c.phonetic || '').trim() },
          senses: [{ meaningVi: mVi, level: 'B1' }]
        };
      }
    }
  }
  const curatedFull = path.join(ROOT, 'js', 'curated-vocab-bank.js');
  if (fs.existsSync(curatedFull)) {
    const sbCur = { window: {} };
    sbCur.window.window = sbCur.window;
    vm.runInNewContext(fs.readFileSync(curatedFull, 'utf8'), sbCur);
    for (const topic of Object.values(sbCur.window.CURATED_FRONTEND_TOPIC_BANK || {})) {
      for (const [lvl, list] of Object.entries(topic.words || {})) {
        if (!Array.isArray(list)) continue;
        for (const item of list) {
          const w = String(item.word || '').trim().toLowerCase();
          const mVi = String(item.meaning || '').trim();
          const ipa = String(item.phonetic || '').trim();
          if (!/^[a-z -]{3,28}$/.test(w) || !mVi) continue;
          if (!allLex[w]) {
            allLex[w] = { ipa: { us: ipa }, senses: [{ meaningVi: mVi, level: lvl }] };
          }
          if (/^(?:B2|C1|C2)$/i.test(lvl) && /^[a-z]{5,18}$/.test(w) && !combined[w]) {
            combined[w] = { cefr: lvl.toUpperCase(), pos: 'curated', vi: mVi, phonetic: ipa, collocation: '' };
          }
        }
      }
    }
  }
  Object.defineProperty(combined, '_allLex', { value: allLex, enumerable: false });
  return combined;
}

function resolveGlossWord(rawW, repoGloss) {
  let lookupW = rawW;
  let meta = repoGloss[lookupW];
  const lemmas = repoGloss._lemmas || {};
  if (!meta && lemmas[rawW] && lemmas[rawW].lemma) {
    const lem = String(lemmas[rawW].lemma).toLowerCase();
    if (repoGloss[lem]) {
      lookupW = lem;
      meta = repoGloss[lem];
    }
  }
  if (!meta && rawW.endsWith('ies') && rawW.length > 5) {
    const yForm = `${rawW.slice(0, -3)}y`;
    if (repoGloss[yForm]) { lookupW = yForm; meta = repoGloss[yForm]; }
  }
  if (!meta && rawW.endsWith('s')) { lookupW = rawW.slice(0, -1); meta = repoGloss[lookupW]; }
  if (!meta && rawW.endsWith('ed')) {
    const base = rawW.slice(0, -2);
    const eBase = rawW.slice(0, -1);
    if (repoGloss[eBase]) { lookupW = eBase; meta = repoGloss[eBase]; }
    else if (repoGloss[base]) { lookupW = base; meta = repoGloss[base]; }
  }
  if (!meta && rawW.endsWith('ing')) {
    const base = rawW.slice(0, -3);
    const eBase = `${base}e`;
    if (repoGloss[eBase]) { lookupW = eBase; meta = repoGloss[eBase]; }
    else if (repoGloss[base]) { lookupW = base; meta = repoGloss[base]; }
  }
  return meta && meta.vi ? { lookupW, meta } : null;
}

function extractExamKillerVocab(exam, vocabMap, repoGloss) {
  for (const sec of exam.sections) {
    const corpusText = `${sec.passageText}\n${sec.questions.map(q => q.options.join(' ')).join('\n')}`;
    const corpusLower = corpusText.toLowerCase();
    const sentences = sec.passageText.replace(/\s+/g, ' ').split(/(?<=[.!?])\s+/);
    const wordsInSec = new Set(corpusLower.match(/\b[a-z]{5,18}\b/g) || []);
    for (const rawW of wordsInSec) {
      const resolved = resolveGlossWord(rawW, repoGloss);
      if (!resolved) continue;
      const { lookupW, meta } = resolved;
      if (!vocabMap.has(lookupW)) {
        const ctx = sentences.find(s => new RegExp(`\\b${rawW}\\b`, 'i').test(s)) || '';
        vocabMap.set(lookupW, {
          word: lookupW,
          phonetic: meta.phonetic || '',
          pos: meta.pos,
          cefr: meta.cefr,
          meaningVi: meta.vi,
          collocation: meta.collocation || '',
          contextSentence: ctx.slice(0, 220),
          examRefs: [exam.examId],
          count: 1
        });
      } else {
        const rec = vocabMap.get(lookupW);
        rec.count += 1;
        if (!rec.examRefs.includes(exam.examId) && rec.examRefs.length < 8) rec.examRefs.push(exam.examId);
        if (!rec.contextSentence) {
          const ctx = sentences.find(s => new RegExp(`\\b${rawW}\\b`, 'i').test(s)) || '';
          if (ctx) rec.contextSentence = ctx.slice(0, 220);
        }
      }
    }
    // Collect tested word-choice/synonym/antonym targets ONLY when verified in repoGloss (zero placeholder strings)
    for (const q of sec.questions) {
      if (q.subSkill === 'word_choice' || q.subSkill === 'closest_meaning' || q.subSkill === 'opposite_meaning') {
        const correctOpt = q.options[q.answerIndex].toLowerCase().trim();
        if (!/^[a-z]{5,18}$/.test(correctOpt)) continue;
        const resolvedOpt = resolveGlossWord(correctOpt, repoGloss);
        if (!resolvedOpt) continue;
        const { lookupW, meta } = resolvedOpt;
        if (!vocabMap.has(lookupW)) {
          vocabMap.set(lookupW, {
            word: lookupW,
            phonetic: meta.phonetic || '',
            pos: meta.pos || 'word-choice',
            cefr: meta.cefr || (exam.difficultyBand === 'hard' ? 'C1' : 'B2'),
            meaningVi: meta.vi,
            collocation: meta.collocation || '',
            contextSentence: q.stem.length > 20 ? q.stem.slice(0, 200) : '',
            examRefs: [exam.examId],
            count: 1
          });
        }
      }
    }
  }
}

const FOUNDATION_MICRO_DRILLS = [
  // Stage 1: Tenses, Word Form, Articles & Nouns (Band 0.0 -> 4.5, easy 1-line)
  { stageTarget: 1, tier: 'easy', grammarSlug: 'present-tenses', subSkill: 'verb_tense_or_reduced', stem: 'Water _____ at 100 degrees Celsius under standard atmospheric pressure.', options: ['boils', 'is boiling', 'boiled', 'has boiled'], answerIndex: 0, explanationVi: 'Sự thật hiển nhiên khoa học luôn dùng thì Hiện tại đơn; chủ ngữ số ít "Water" đi với động từ thêm -s ("boils").' },
  { stageTarget: 1, tier: 'easy', grammarSlug: 'present-tenses', subSkill: 'verb_tense_or_reduced', stem: 'Listen! Someone _____ the piano in the school music hall right now.', options: ['plays', 'is playing', 'played', 'will play'], answerIndex: 1, explanationVi: 'Dấu hiệu "Listen!" và "right now" diễn tả hành động đang diễn ra lúc nói → Hiện tại tiếp diễn ("is playing").' },
  { stageTarget: 1, tier: 'easy', grammarSlug: 'past-tenses', subSkill: 'verb_tense_or_reduced', stem: 'While we _____ for the green bus yesterday morning, it suddenly started to rain.', options: ['wait', 'waited', 'were waiting', 'are waiting'], answerIndex: 2, explanationVi: 'Hành động đang diễn ra ("were waiting") thì có hành động khác xen ngang trong quá khứ ("started").' },
  { stageTarget: 1, tier: 'easy', grammarSlug: 'future-tenses', subSkill: 'verb_tense_or_reduced', stem: 'Look at those dark storm clouds! It _____ heavily in a few minutes.', options: ['will rain', 'is going to rain', 'rains', 'rained'], answerIndex: 1, explanationVi: 'Dự đoán có căn cứ rõ ràng trước mắt ("dark storm clouds") dùng thì Tương lai gần ("is going to rain").' },
  { stageTarget: 1, tier: 'easy', grammarSlug: 'word-formations-and-forms', subSkill: 'word_formation', stem: 'Solar panels provide a clean and _____ source of energy for rural households.', options: ['rely', 'reliance', 'reliable', 'reliably'], answerIndex: 2, explanationVi: 'Trước danh từ "source" cần một tính từ bổ nghĩa song hành với "clean" → chọn tính từ "reliable".' },
  { stageTarget: 1, tier: 'easy', grammarSlug: 'word-formations-and-forms', subSkill: 'word_formation', stem: 'Our community club organised a tree-planting campaign to raise environmental _____.', options: ['aware', 'awareness', 'unaware', 'awares'], answerIndex: 1, explanationVi: 'Sau động từ "raise" + tính từ "environmental" cần một danh từ làm tân ngữ → "awareness".' },
  { stageTarget: 1, tier: 'easy', grammarSlug: 'word-formations-and-forms', subSkill: 'word_formation', stem: 'Young volunteers worked _____ to clean up the local beach before the festival.', options: ['enthusiasm', 'enthusiastic', 'enthusiast', 'enthusiastically'], answerIndex: 3, explanationVi: 'Bổ nghĩa cho động từ thường "worked" cần một trạng từ chỉ thể cách → "enthusiastically".' },
  { stageTarget: 1, tier: 'easy', grammarSlug: 'nouns-and-noun-phrases', subSkill: 'word_order_or_collocation', stem: 'Every visitor receives a _____ upon entering the National History Museum.', options: ['map tourist detailed', 'detailed tourist map', 'tourist map detailed', 'detailed map tourist'], answerIndex: 1, explanationVi: 'Trật tự cụm danh từ chuẩn: Tính từ chỉ tính chất ("detailed") + Danh từ phụ loại hình ("tourist") + Danh từ chính ("map").' },
  { stageTarget: 1, tier: 'easy', grammarSlug: 'articles-and-quantifiers', subSkill: 'articles_determiners', stem: 'Hoan Kiem Lake is _____ famous historical landmark in central Ha Noi.', options: ['a', 'an', 'the', 'Ø'], answerIndex: 0, explanationVi: 'Danh từ đếm được số ít nhắc đến lần đầu bắt đầu bằng phụ âm /f/ ("famous") → dùng mạo từ "a".' },
  { stageTarget: 1, tier: 'easy', grammarSlug: 'articles-and-quantifiers', subSkill: 'articles_determiners', stem: '_____ Pacific Ocean is the largest and deepest oceanic division on Earth.', options: ['A', 'An', 'The', 'Ø'], answerIndex: 2, explanationVi: 'Trước tên đại dương, biển, dãy núi và so sánh nhất ("the largest") luôn dùng mạo từ xác định "The".' },

  // Stage 2: Perfect Tenses, Passive Voice, S-V Agreement & To-V/V-ing (Band 4.5 -> 5.5)
  { stageTarget: 2, tier: 'easy', grammarSlug: 'perfect-tenses', subSkill: 'verb_tense_or_reduced', stem: 'She _____ three voluntary conservation projects since she entered Grade 10.', options: ['joined', 'joins', 'has joined', 'will join'], answerIndex: 2, explanationVi: 'Cụm thời gian "since + mốc quá khứ" là dấu hiệu kinh điển của thì Hiện tại hoàn thành ("has joined").' },
  { stageTarget: 2, tier: 'easy', grammarSlug: 'sequence-of-tenses', subSkill: 'verb_tense_or_reduced', stem: 'By the time the rescue team arrived at the coast, most residents _____ to higher ground.', options: ['move', 'moved', 'had moved', 'have moved'], answerIndex: 2, explanationVi: '"By the time + V2/ed (quá khứ)", hành động xảy ra trước mốc quá khứ đó chia Quá khứ hoàn thành ("had moved").' },
  { stageTarget: 2, tier: 'easy', grammarSlug: 'passive-voice', subSkill: 'verb_tense_or_reduced', stem: 'Over 5,000 plastic bottles _____ into eco-bricks by our students last semester.', options: ['recycled', 'were recycled', 'are recycling', 'have recycled'], answerIndex: 1, explanationVi: 'Chủ ngữ chỉ vật ("Over 5,000 plastic bottles") + tác nhân "by our students" + mốc "last semester" → Bị động Quá khứ đơn ("were recycled").' },
  { stageTarget: 2, tier: 'easy', grammarSlug: 'passive-voice', subSkill: 'verb_tense_or_reduced', stem: 'The historical citadel must _____ carefully to preserve our cultural heritage.', options: ['protect', 'protected', 'be protected', 'protecting'], answerIndex: 2, explanationVi: 'Câu bị động với động từ khuyết thiếu: "must + be + V3/ed" → "be protected".' },
  { stageTarget: 2, tier: 'easy', grammarSlug: 'subject-verb-agreement', subSkill: 'verb_tense_or_reduced', stem: 'The number of students learning coding online _____ rapidly every year.', options: ['increase', 'increases', 'are increasing', 'have increased'], answerIndex: 1, explanationVi: 'Bẫy kinh điển THPT: "The number of + N số nhiều" luôn đi với động từ chia số ít ("increases"), khác với "A number of + N số nhiều + V số nhiều".' },
  { stageTarget: 2, tier: 'easy', grammarSlug: 'subject-verb-agreement', subSkill: 'verb_tense_or_reduced', stem: 'Neither Minh nor his classmates _____ ready for the surprise speaking quiz.', options: ['is', 'was', 'are', 'has been'], answerIndex: 2, explanationVi: 'Quy tắc "Neither A nor B": động từ chia theo chủ ngữ B gần nhất ("his classmates" là số nhiều) → "are".' },
  { stageTarget: 2, tier: 'easy', grammarSlug: 'to-infinitive-and-bare-v', subSkill: 'verb_tense_or_reduced', stem: 'Our homeroom teacher encouraged every student _____ in the charity marathon.', options: ['participate', 'to participate', 'participating', 'participated'], answerIndex: 1, explanationVi: 'Cấu trúc "encourage somebody + to-V" (khuyến khích ai làm gì) → "to participate".' },
  { stageTarget: 2, tier: 'easy', grammarSlug: 'gerunds-v-ing', subSkill: 'verb_tense_or_reduced', stem: 'Many teenagers look forward to _____ the international robotics exhibition next Friday.', options: ['visit', 'visited', 'visiting', 'to visit'], answerIndex: 2, explanationVi: 'Bẫy giới từ "to": cụm "look forward to + V-ing" (mong đợi làm gì), không phải to-V nguyên mẫu → "visiting".' },
  { stageTarget: 2, tier: 'easy', grammarSlug: 'prepositions-after-words', subSkill: 'preposition', stem: 'Fresh fruit and green vegetables are rich _____ essential vitamins and fibre.', options: ['in', 'on', 'at', 'with'], answerIndex: 0, explanationVi: 'Cụm tính từ + giới từ cố định: "be rich in something" (giàu dưỡng chất gì) → "in".' },
  { stageTarget: 2, tier: 'easy', grammarSlug: 'prepositions-after-words', subSkill: 'preposition', stem: 'Urban air pollution has a harmful effect _____ young children’s respiratory health.', options: ['to', 'for', 'on', 'at'], answerIndex: 2, explanationVi: 'Danh từ "effect / impact / influence" đi kèm giới từ "on" ("have a harmful effect on...") → "on".' },

  // Stage 3: Conjunctions, Relative Pronouns, Adverbs & Pronouns (Band 5.5 -> 6.5)
  { stageTarget: 3, tier: 'easy', grammarSlug: 'subordinating-conjunctions', subSkill: 'conjunction_connector', stem: '_____ the heavy traffic jam, all marathon volunteers arrived at the park on time.', options: ['Although', 'Despite', 'Because', 'Because of'], answerIndex: 1, explanationVi: 'Phía sau chỗ trống là một cụm danh từ ("the heavy traffic jam", không có động từ chia thì) mang nghĩa nhượng bộ → "Despite".' },
  { stageTarget: 3, tier: 'easy', grammarSlug: 'subordinating-conjunctions', subSkill: 'conjunction_connector', stem: 'We kept working on the urban greening project _____ it was pouring outside.', options: ['in spite of', 'despite', 'even though', 'due to'], answerIndex: 2, explanationVi: 'Phía sau là một mệnh đề hoàn chỉnh S + V ("it was pouring outside") mang nghĩa nhượng bộ → liên từ "even though".' },
  { stageTarget: 3, tier: 'easy', grammarSlug: 'coordinating-correlative-conjunctions', subSkill: 'conjunction_connector', stem: 'Not only did smart traffic lights reduce congestion, _____ they also cut carbon emissions.', options: ['and', 'so', 'yet', 'but'], answerIndex: 3, explanationVi: 'Cặp liên từ tương quan "Not only ... but ... also" (không những ... mà còn ...) → "but".' },
  { stageTarget: 3, tier: 'easy', grammarSlug: 'relative-clauses', subSkill: 'relative_pronoun', stem: 'The scientist _____ invented this biodegradable packaging won the Green Innovation Award.', options: ['which', 'whom', 'who', 'whose'], answerIndex: 2, explanationVi: 'Tiền ngữ chỉ người ("The scientist") và chỗ trống làm chủ ngữ trước động từ "invented" → đại từ quan hệ "who".' },
  { stageTarget: 3, tier: 'easy', grammarSlug: 'relative-clauses', subSkill: 'relative_pronoun', stem: 'Ha Long Bay, _____ welcomes millions of international visitors each year, is a UNESCO heritage site.', options: ['that', 'which', 'where', 'what'], answerIndex: 1, explanationVi: 'Mệnh đề quan hệ không xác định (có dấu phẩy) thay thế cho vật làm chủ ngữ → cấm dùng "that", chọn "which".' },
  { stageTarget: 3, tier: 'easy', grammarSlug: 'relative-clauses', subSkill: 'relative_pronoun', stem: 'Students _____ parents encourage independent reading often achieve higher comprehension scores.', options: ['who', 'whom', 'whose', 'which'], answerIndex: 2, explanationVi: 'Chỗ trống chỉ quan hệ sở hữu giữa "Students" và danh từ "parents" đứng liền sau → "whose".' },
  { stageTarget: 3, tier: 'easy', grammarSlug: 'adverbs-and-positions', subSkill: 'word_formation', stem: 'Digital platforms have _____ transformed how high-school students access academic lectures.', options: ['profound', 'profoundly', 'profundity', 'profounder'], answerIndex: 1, explanationVi: 'Giữa trợ động từ "have" và phân từ "transformed" cần một trạng từ bổ nghĩa cho động từ → "profoundly".' },
  { stageTarget: 3, tier: 'easy', grammarSlug: 'pronouns-reflexive-possessive', subSkill: 'articles_determiners', stem: 'While some graduates prefer city offices, _____ seek meaningful careers in rural ecotourism.', options: ['another', 'the other', 'other', 'others'], answerIndex: 3, explanationVi: 'Đứng làm chủ ngữ độc lập đối xứng với "some graduates" (một số... những người khác nói chung không xác định) → đại từ "others".' },
  { stageTarget: 3, tier: 'easy', grammarSlug: 'reduced-relative-clauses', subSkill: 'verb_tense_or_reduced', stem: 'The ancient temple _____ in the 14th century attracts scholars from across Southeast Asia.', options: ['building', 'to build', 'built', 'was built'], answerIndex: 2, explanationVi: 'Rút gọn mệnh đề quan hệ mang nghĩa bị động ("which was built") khi câu đã có động từ chính "attracts" → dùng V3/ed "built".' },
  { stageTarget: 3, tier: 'easy', grammarSlug: 'reduced-relative-clauses', subSkill: 'verb_tense_or_reduced', stem: 'Volunteers _____ in the night-school literacy programme receive free pedagogical training.', options: ['participating', 'participated', 'are participating', 'participate'], answerIndex: 0, explanationVi: 'Rút gọn mệnh đề quan hệ chủ động ("who participate") khi câu đã có vị ngữ chính "receive" → dùng V-ing "participating".' }
];

function mapSubSkillToStageAndSlug(subSkill, difficultyBand) {
  const map = {
    articles_determiners: { stageTarget: 1, grammarSlug: 'articles-and-quantifiers' },
    word_formation: { stageTarget: 1, grammarSlug: 'word-formations-and-forms' },
    word_order_or_collocation: { stageTarget: 1, grammarSlug: 'nouns-and-noun-phrases' },
    verb_tense_or_reduced: { stageTarget: 2, grammarSlug: 'passive-voice' },
    preposition: { stageTarget: 2, grammarSlug: 'prepositions-after-words' },
    conjunction_connector: { stageTarget: 3, grammarSlug: 'subordinating-conjunctions' },
    relative_pronoun: { stageTarget: 3, grammarSlug: 'relative-clauses' },
    participle_relative_clause: { stageTarget: 5, grammarSlug: 'reduced-relative-clauses' },
    adverbial_or_connector_clause: { stageTarget: 5, grammarSlug: 'adverbial-clauses' },
    verb_predicate_clause: { stageTarget: 5, grammarSlug: 'subject-verb-agreement' },
    clause_coherence: { stageTarget: 5, grammarSlug: 'noun-clauses' },
    phrasal_or_collocation: { stageTarget: 6, grammarSlug: 'phrasal-verbs' },
    word_choice: { stageTarget: difficultyBand === 'easy' ? 1 : 6, grammarSlug: 'word-formations-and-forms' }
  };
  return map[subSkill] || { stageTarget: 2, grammarSlug: 'word-formations-and-forms' };
}

function buildThptMicroDrills(cleanExams) {
  const letters = ['A', 'B', 'C', 'D'];
  const drills = FOUNDATION_MICRO_DRILLS.map((item, idx) => ({
    drillId: `md_base_${String(idx + 1).padStart(3, '0')}`,
    sourceType: 'foundation',
    examId: 'sgk-foundation',
    stageTarget: item.stageTarget,
    tier: item.tier,
    grammarSlug: item.grammarSlug,
    subSkill: item.subSkill,
    stem: item.stem,
    options: item.options,
    answerIndex: item.answerIndex,
    explanationVi: item.explanationVi,
    distractorHints: item.options
      .map((opt, i) => i === item.answerIndex ? null : {
        idx: i,
        tag: 'Lỗi nền tảng',
        noteVi: `${letters[i]} (${opt}) sai với quy tắc ${item.grammarSlug}.`
      })
      .filter(Boolean)
  }));

  const seenStem = new Set(drills.map(d => d.stem.toLowerCase()));
  for (const exam of cleanExams) {
    for (const sec of exam.sections) {
      if (!['announcement_cloze', 'leaflet_cloze', 'information_filling'].includes(sec.questionType)) continue;
      for (const q of sec.questions) {
        if (!q.evidenceQuote || q.evidenceQuote.length < 22 || q.evidenceQuote.length > 220) continue;
        const blankRx = new RegExp(`\\(\\s*${q.num}\\s*\\)(?:\\s*[_…]{2,})?`);
        if (!blankRx.test(q.evidenceQuote)) continue;
        const singleLine = q.evidenceQuote.replace(blankRx, '_____').replace(/\s+/g, ' ').trim();
        const key = singleLine.toLowerCase();
        if (seenStem.has(key)) continue;
        seenStem.add(key);

        const mapped = mapSubSkillToStageAndSlug(q.subSkill, exam.difficultyBand);
        drills.push({
          drillId: `md_${exam.examId}_q${q.num}`,
          sourceType: 'exam_excerpt',
          examId: exam.examId,
          stageTarget: mapped.stageTarget,
          tier: exam.difficultyBand,
          grammarSlug: mapped.grammarSlug,
          subSkill: q.subSkill,
          stem: singleLine,
          options: q.options,
          answerIndex: q.answerIndex,
          explanationVi: q.explanationVi,
          distractorHints: q.distractorHints
        });
      }
    }
  }
  return drills;
}

function writeJsonWithBrotli(filePath, dataObj) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const raw = JSON.stringify(dataObj, null, 2);
  fs.writeFileSync(filePath, raw, 'utf8');
  const br = zlib.brotliCompressSync(Buffer.from(raw, 'utf8'), {
    params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 9 }
  });
  fs.writeFileSync(`${filePath}.br`, br);
}

function normalizeTitleAndMeta(rawFileName, origin, subTitle) {
  const clean = rawFileName
    .replace(/\.[^.]+$/, '')
    .replace(/^De-\d+-/i, '')
    .replace(/^De-thi-thu-tot-nghiep-THPT-mon-Tieng-Anh-/i, '')
    .replace(/^\[?tailieudieuky(?:\.com)?\]?-?/gi, '')
    .replace(/[-_]+/g, ' ')
    .trim();

  const year = /2026/.test(rawFileName + ' ' + subTitle) ? 2026 : 2025;
  const isOfficial = origin === 'tldk_zip' && /De-thi-Tot-nghiep-THPT-Tieng-Anh-2025-2-de-goc/i.test(rawFileName);
  const isSample = origin === 'fpt_pack20' || /sample graduation test|Bộ Mẫu Số/i.test(subTitle);
  const isSpecialized = /chuyen|phan boi chau|tran phu|ha long|amsterdam|lam son/i.test(clean + ' ' + subTitle);

  let sourceType = 'so_gd';
  let difficultyBand = 'medium';
  if (isOfficial) {
    sourceType = 'bo_chinh_thuc';
    difficultyBand = 'hard';
  } else if (isSpecialized) {
    sourceType = 'truong_chuyen';
    difficultyBand = 'hard';
  } else if (isSample) {
    sourceType = 'de_chuan_2025';
    const sampleNum = Number((subTitle.match(/(\d+)\s*$/) || [0, 10])[1]);
    difficultyBand = sampleNum <= 8 ? 'easy' : sampleNum <= 14 ? 'medium' : 'hard';
  } else if (/Ha Noi|Nghe An|Hai Phong|Ninh Binh|Bac Ninh|Thanh Hoa|Hung Yên|Hung Yen|Nam Dinh|Vinh Phuc|Quang Nam/i.test(clean)) {
    difficultyBand = 'hard';
  }

  return {
    cleanTitle: subTitle || `Đề luyện THPT Tiếng Anh — ${clean}`,
    year,
    sourceType,
    difficultyBand
  };
}

async function buildCorpus() {
  const srcArg = process.argv.find(a => a.startsWith('--src='));
  const RAW_DIR = srcArg ? path.resolve(srcArg.slice(6)) : DEFAULT_RAW_DIR;
  const FPT_DIR = path.join(RAW_DIR, 'fpt_pdfs');
  const TLDK_DIR = path.join(RAW_DIR, 'tldk_extracted');
  const HTML_DIR = path.join(RAW_DIR, 'html_pages');

  const rawCandidates = [];

  // 1. Extract verified Official MOET 2025 Mã 1105 text answers from 02_dolenglish (attached cleanly to clean ma-de-1105.docx — zero blog noise)
  const official1105TextKeys = {};
  if (fs.existsSync(HTML_DIR)) {
    for (const f of fs.readdirSync(HTML_DIR)) {
      if (!f.startsWith('02_dolenglish')) continue;
      const html = fs.readFileSync(path.join(HTML_DIR, f), 'utf8');
      const plain = stripWatermarks(
        html
          .replace(/<script[\s\S]*?<\/script>/gi, ' ')
          .replace(/<style[\s\S]*?<\/style>/gi, ' ')
          .replace(/<(?:p|div|li|br|h\d|tr)[^>]*>/gi, '\n')
          .replace(/<[^>]+>/g, ' ')
          .replace(/&nbsp;/g, ' ')
          .replace(/&amp;/g, '&')
          .replace(/&quot;/g, '"')
          .replace(/&#39;/g, "'")
      );
      const startSol = Math.max(0, plain.indexOf('Question 1 - 6:'));
      for (const blk of plain.slice(startSol).split(/(?=\bQuestion\s+(?:[1-9]|[1-3]\d|40)\s*:)/i)) {
        const qm = blk.match(/^Question\s+([1-9]|[1-3]\d|40)\s*:/i);
        if (!qm) continue;
        const am = blk.match(/✅\s*Đáp án\s*:\s*\n*\s*([^\n]{1,240})/i);
        if (am) official1105TextKeys[Number(qm[1])] = am[1].trim();
      }
    }
  }

  // 2. FPT PDFs (De-1..De-21 + 20 split tests inside De-22)
  if (fs.existsSync(FPT_DIR)) {
    for (const f of fs.readdirSync(FPT_DIR).sort()) {
      const p = new PDFParse({ data: fs.readFileSync(path.join(FPT_DIR, f)) });
      const text = stripWatermarks((await p.getText()).text);
      await p.destroy();

      if (f.startsWith('De-22-')) {
        const blocks = text.split(/(?=SAMPLE GRADUATION TEST\s+\d+\s*[–-])/i).filter(b => /SAMPLE GRADUATION TEST\s+\d+/i.test(b));
        blocks.forEach((blk, idx) => {
          const num = (blk.match(/SAMPLE GRADUATION TEST\s+(\d+)/i) || [])[1] || String(idx + 1);
          const keysIdx = blk.search(/\n\s*Keys\s*:/i);
          const keysOnly = keysIdx >= 0 ? blk.slice(keysIdx) : '';
          rawCandidates.push({
            origin: 'fpt_pack20',
            file: `${f}#test-${num}`,
            displayName: `Đề Chuẩn Cấu Trúc GDPT 2018 — Bộ Mẫu Số ${String(num).padStart(2, '0')}`,
            rawText: blk,
            extraKeys: extractAllAnswerKeys(keysOnly)
          });
        });
      } else {
        const solStart = findSolutionStartIndex(text);
        const solPart = solStart > 0 ? text.slice(solStart) : '';
        rawCandidates.push({
          origin: 'fpt_pdf',
          file: f,
          displayName: `Đề Khảo Sát & Thi Thử THPT 2026 — ${normalizeTitleAndMeta(f, 'fpt_pdf', '').cleanTitle}`,
          rawText: text,
          extraKeys: extractAllAnswerKeys(solPart)
        });
      }
    }
  }

  // 3. TLDK Extracted ZIP folders (DOCX / PDF + sibling XLSX / DOCX / PDF answer keys)
  if (fs.existsSync(TLDK_DIR)) {
    for (const dir of fs.readdirSync(TLDK_DIR).sort()) {
      const fullDir = path.join(TLDK_DIR, dir);
      if (!fs.statSync(fullDir).isDirectory()) continue;
      const files = [];
      const walk = d => fs.readdirSync(d, { withFileTypes: true }).forEach(e => e.isDirectory() ? walk(path.join(d, e.name)) : files.push(path.join(d, e.name)));
      walk(fullDir);

      // Extract combined sibling answer key map
      let siblingKeys = {};
      for (const f of files) {
        const base = path.basename(f).toLowerCase();
        if (f.endsWith('.xlsx')) {
          const m = extractAnswersFromXlsx(f, base.includes('1105') ? '1105' : null);
          if (Object.keys(m).length >= 35) siblingKeys = { ...siblingKeys, ...m };
        } else if (/huong dan cham|dapancacmade/i.test(base) && f.endsWith('.pdf')) {
          try {
            const p = new PDFParse({ data: fs.readFileSync(f) });
            const t = stripWatermarks((await p.getText()).text);
            await p.destroy();
            // For multi-column table PDFs like Ba Ria Vung Tau (401 = column 1)
            const colKeys = {};
            for (const line of t.split('\n')) {
              const m = line.trim().match(/^([1-9]|[1-3]\d|40)\s+([A-D])\s+[A-D]\s+[A-D]/i);
              if (m) colKeys[Number(m[1])] = m[2].toUpperCase();
            }
            siblingKeys = Object.keys(colKeys).length >= 35 ? { ...siblingKeys, ...colKeys } : { ...siblingKeys, ...extractAllAnswerKeys(t) };
          } catch (e) {}
        } else if (/huong dan cham/i.test(base) && f.endsWith('.docx')) {
          const dt = readDocxText(f);
          // Match Mã đề 215 (col 3) if 4 columns exist
          const mCol = {};
          for (const match of dt.matchAll(/\b([1-9]|[1-3]\d|40)\s+[A-D]\s+\1\s+[A-D]\s+\1\s+([A-D])\s+\1\s+[A-D]\b/gi)) {
            mCol[Number(match[1])] = match[2].toUpperCase();
          }
          siblingKeys = Object.keys(mCol).length >= 35 ? { ...siblingKeys, ...mCol } : { ...siblingKeys, ...extractAllAnswerKeys(dt) };
        } else if (/dap_an|dap-an|dapan/i.test(base) && f.endsWith('.doc')) {
          const codeMatch = dir.match(/(\d{3,4})/) || files.map(x => path.basename(x).match(/(\d{3,4})/)).find(Boolean);
          const m = extractAnswersFromDocBin(f, codeMatch ? codeMatch[1] : null);
          if (Object.keys(m).length >= 35) siblingKeys = { ...siblingKeys, ...m };
        }
      }

      const docxs = files.filter(f => f.endsWith('.docx') && !/huong dan|dapancacmade/i.test(path.basename(f)));
      const pdfs = files.filter(f => f.endsWith('.pdf') && !/huong dan|dap-an-chinh-thuc|dapancacmade/i.test(path.basename(f)));
      const pick = docxs.find(f => /de_goc|ma_de_1105|ma-de-1105|de thi|de-thi/i.test(path.basename(f)))
        || pdfs.find(f => /401|de thi|de-thi/i.test(path.basename(f)))
        || docxs[0]
        || pdfs[0];
      if (!pick) continue;

      const altPdf = pick.endsWith('.docx') ? pdfs.find(p => p.replace(/\.pdf$/i, '') === pick.replace(/\.docx$/i, '')) || pdfs[0] : null;
      const readCandText = async fp => {
        if (fp.endsWith('.docx')) return readDocxText(fp);
        const p = new PDFParse({ data: fs.readFileSync(fp) });
        const txt = stripWatermarks((await p.getText()).text);
        await p.destroy();
        return txt;
      };

      const rawText = await readCandText(pick);
      const altText = altPdf ? await readCandText(altPdf) : '';
      const solStartRaw = findSolutionStartIndex(rawText);
      const solKeys = solStartRaw > 0 ? extractAllAnswerKeys(rawText.slice(solStartRaw)) : extractAllAnswerKeys('');
      const combinedKeys = { ...solKeys, ...siblingKeys };
      const isOfficial1105Doc = dir === 'De-thi-Tot-nghiep-THPT-Tieng-Anh-2025-2-de-goc' && /1105/.test(path.basename(pick));
      if (isOfficial1105Doc && Object.keys(official1105TextKeys).length >= 35) {
        Object.defineProperty(combinedKeys, '_ansText', {
          value: { ...(solKeys._ansText || {}), ...official1105TextKeys },
          enumerable: false
        });
      }
      rawCandidates.push({
        origin: 'tldk_zip',
        file: `${dir}/${path.basename(pick)}`,
        displayName: isOfficial1105Doc
          ? 'Đề Chính Thức Tốt Nghiệp THPT 2025 — Bộ GD&ĐT (Mã 1105)'
          : `Đề Thi Thử THPT 2025 — ${normalizeTitleAndMeta(dir, 'tldk_zip', '').cleanTitle}`,
        rawText,
        altText,
        extraKeys: combinedKeys
      });
    }
  }

  // Load verified B2-C2 & lexicon glosses upfront so every question gets pedagogical explanation, distractor traps, and paraphrase pairs
  const repoGloss = loadRepoB2C2Gloss();
  const paraphrasePairsAll = [];
  const wordChoiceClusters = [];

  // Parse all candidates strictly, deduplicate by first long English passage fingerprint
  const seenPassages = new Set();
  const cleanExams = [];
  const rejected = [];

  for (const cand of rawCandidates) {
    let res = parseQuestionsAndSections(cand.rawText, cand.extraKeys || {});
    if (!res.ok && cand.altText) {
      const altSolStart = findSolutionStartIndex(cand.altText);
      const altSolKeys = altSolStart > 0 ? extractAllAnswerKeys(cand.altText.slice(altSolStart)) : {};
      const altKeys = { ...altSolKeys, ...(cand.extraKeys || {}) };
      if ((cand.extraKeys || {})._ansText) {
        Object.defineProperty(altKeys, '_ansText', { value: cand.extraKeys._ansText, enumerable: false });
      }
      const altRes = parseQuestionsAndSections(cand.altText, altKeys);
      if (altRes.ok) res = altRes;
    }
    if (res.ok) {
      const dist = [0, 0, 0, 0];
      res.parsedQuestions.forEach(q => dist[q.answerIndex]++);
      if (Math.max(...dist) >= 20 || Math.min(...dist) <= 1) {
        res = { ok: false, reason: `skewed_answer_dist_${dist.join('-')}` };
      }
    }
    if (!res.ok) {
      rejected.push({ file: cand.file, origin: cand.origin, reason: res.reason });
      continue;
    }

    // Build canonical passage fingerprint across top 2 long sections to eliminate cross-source duplicates
    const fpText = res.sections
      .map(s => s.passageText)
      .sort((a, b) => b.length - a.length)
      .slice(0, 2)
      .join(' ')
      .toLowerCase()
      .replace(/\(\d+\)/g, ' ')
      .replace(/[^a-z\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .split(' ')
      .filter(w => w.length >= 4)
      .slice(0, 24)
      .join(' ');
    const fpHash = crypto.createHash('sha1').update(fpText || cand.file).digest('hex').slice(0, 12);

    if (seenPassages.has(fpHash)) {
      rejected.push({ file: cand.file, origin: cand.origin, reason: 'duplicate_passage' });
      continue;
    }
    seenPassages.add(fpHash);

    const meta = normalizeTitleAndMeta(cand.file, cand.origin, cand.displayName);
    const examIndex = cleanExams.length + 1;
    const examId = `thpt-${meta.year}-${String(examIndex).padStart(2, '0')}`;

    const sectionsClean = res.sections.map((sec, sIdx) => ({
      sectionId: `s${sIdx + 1}-${sec.questionType}`,
      questionType: sec.questionType,
      questionRange: sec.questionRange,
      instruction: sec.instruction,
      passageText: stripWatermarks(sec.passageText),
      questions: sec.questions.map(q => {
        const subSkill = classifyQuestionSubSkill(q, sec.questionType);
        const evidenceQuote = findEvidenceQuote(sec.passageText, q, q.options[q.answerIndex], sec.questionType, repoGloss._allLex);
        const ped = analyzeQuestionPedagogy(q, sec, subSkill, evidenceQuote, repoGloss, examId);
        if (ped.paraphrasePairs.length) {
          ped.paraphrasePairs.forEach(p => paraphrasePairsAll.push(p));
        }
        const cleanOpts = q.options.map(o => stripWatermarks(o));
        if (subSkill === 'word_choice' || subSkill === 'closest_meaning' || subSkill === 'opposite_meaning') {
          const enrichedOpts = cleanOpts.map((opt, oIdx) => {
            const g = lookupGlossTerm(opt, repoGloss._allLex, repoGloss);
            return g ? { word: opt, meaningVi: g.vi, phonetic: g.phonetic || '', isCorrect: oIdx === q.answerIndex } : null;
          });
          if (enrichedOpts.filter(Boolean).length >= 3 && enrichedOpts[q.answerIndex]) {
            wordChoiceClusters.push({
              clusterId: `${examId}_q${q.num}`,
              examId,
              questionNum: q.num,
              subSkill,
              contextSentence: evidenceQuote || q.stem,
              options: cleanOpts.map((opt, oIdx) => enrichedOpts[oIdx] || { word: opt, meaningVi: '', phonetic: '', isCorrect: oIdx === q.answerIndex })
            });
          }
        }
        return {
          num: q.num,
          stem: stripWatermarks(q.stem),
          options: cleanOpts,
          answerIndex: q.answerIndex,
          subSkill,
          evidenceQuote,
          explanationVi: ped.explanationVi,
          distractorHints: ped.distractorHints
        };
      })
    }));

    // Re-score difficulty by actual lexical richness + Reading 10 presence
    const hardWordHits = Object.keys(HARD_VOCAB_GLOSS).filter(w =>
      new RegExp(`\\b${w}\\b`, 'i').test(sectionsClean.map(s => s.passageText).join(' '))
    ).length;
    const finalDiff = meta.sourceType === 'de_chuan_2025'
      ? meta.difficultyBand
      : (hardWordHits >= 6 || meta.difficultyBand === 'hard') ? 'hard' : 'medium';

    cleanExams.push({
      examId,
      title: meta.cleanTitle,
      year: meta.year,
      sourceType: meta.sourceType,
      difficultyBand: finalDiff,
      durationMinutes: 50,
      totalQuestions: 40,
      fingerprint: fpHash,
      sections: sectionsClean
    });
  }

  // Partition into Pool 1 (Drill sources ~36%) vs Pool 2 (Untouched Mock exams ~64%)
  // Keep Official/Provincial hardest exams biased toward Mock pool while slicing ~18 varied exams into Drills
  const targetDrillCount = Math.min(18, Math.max(12, Math.round(cleanExams.length * 0.35)));
  const orderedForSplit = [
    ...cleanExams.filter(e => e.sourceType === 'de_chuan_2025'),
    ...cleanExams.filter(e => e.sourceType !== 'de_chuan_2025')
  ];
  const drillIds = new Set(orderedForSplit.slice(0, targetDrillCount).map(e => e.examId));

  // Clear stale JSON outputs before emitting clean batch
  fs.rmSync(OUT_DIR, { recursive: true, force: true });
  fs.mkdirSync(path.join(OUT_DIR, 'exams'), { recursive: true });
  fs.mkdirSync(path.join(OUT_DIR, 'drills'), { recursive: true });

  const killerVocabMap = new Map();
  const manifestExams = [];
  const allSectionUnits = [];

  for (const exam of cleanExams) {
    exam.pool = drillIds.has(exam.examId) ? 'drill' : 'mock';
    extractExamKillerVocab(exam, killerVocabMap, repoGloss);

    writeJsonWithBrotli(path.join(OUT_DIR, 'exams', `${exam.examId}.json`), exam);
    manifestExams.push({
      examId: exam.examId,
      title: exam.title,
      year: exam.year,
      sourceType: exam.sourceType,
      pool: exam.pool,
      difficultyBand: exam.difficultyBand,
      durationMinutes: 50,
      totalQuestions: 40,
      sectionTypes: exam.sections.map(s => s.questionType),
      file: `exams/${exam.examId}.json`
    });

    if (exam.pool === 'drill') {
      exam.sections.forEach(sec => {
        allSectionUnits.push({
          unitId: `${exam.examId}_${sec.sectionId}`,
          sourceExamId: exam.examId,
          sourceTitle: exam.title,
          difficultyBand: exam.difficultyBand,
          questionType: sec.questionType,
          instruction: sec.instruction,
          passageText: sec.passageText,
          questions: sec.questions
        });
      });
    }
  }

  // Distribute drill sections cleanly across 10 THPT stages (easy -> medium -> hard + 70/30 spiral!)
  const stageFormatTargets = {
    1: ['announcement_cloze'],
    2: ['leaflet_cloze'],
    3: ['arrangement'],
    4: ['arrangement', 'information_filling'],
    5: ['information_filling'],
    6: ['leaflet_cloze', 'information_filling'],
    7: ['reading_8'],
    8: ['reading_10'],
    9: ['reading_10', 'reading_8'],
    10: ['reading_10', 'information_filling', 'arrangement']
  };
  const drillManifest = [];
  const learnedSoFar = new Set();
  for (let st = 1; st <= 10; st++) {
    const primaryTypes = stageFormatTargets[st];
    const diffTarget = st <= 2 ? 'easy' : st <= 6 ? 'medium' : 'hard';
    const primaryUnits = allSectionUnits.filter(u => primaryTypes.includes(u.questionType));
    // Spiral 30% review strictly from previously learned formats (never leak Stage 8 Reading 10 into Stage 2!)
    const spiralPool = st === 1
      ? []
      : allSectionUnits.filter(u => !primaryTypes.includes(u.questionType) && learnedSoFar.has(u.questionType));

    const pickedPrimary = [
      ...primaryUnits.filter(u => u.difficultyBand === diffTarget),
      ...primaryUnits.filter(u => u.difficultyBand !== diffTarget)
    ].slice(0, 5);
    const pickedSpiral = spiralPool.slice((st - 2) * 2, (st - 2) * 2 + 2);
    primaryTypes.forEach(t => learnedSoFar.add(t));
    const stageUnits = [
      ...pickedPrimary.map(u => ({ ...u, spiralRole: 'primary_70' })),
      ...pickedSpiral.map(u => ({ ...u, spiralRole: 'spiral_review_30' }))
    ];
    const rel = `drills/stage-${String(st).padStart(2, '0')}.json`;
    writeJsonWithBrotli(path.join(OUT_DIR, rel), {
      stageNum: st,
      difficultyTarget: diffTarget,
      primaryFormats: primaryTypes,
      spiralMix: st === 1 ? '100% nền tảng' : '70% dạng chính + 30% ôn xoắn ốc',
      unitCount: stageUnits.length,
      units: stageUnits
    });
    drillManifest.push({ stageNum: st, file: rel, unitCount: stageUnits.length });
  }

  const vocabList = Array.from(killerVocabMap.values())
    .sort((a, b) => (b.count - a.count) || a.word.localeCompare(b.word))
    .slice(0, 500);
  writeJsonWithBrotli(path.join(OUT_DIR, 'vocab_killer.json'), {
    totalWords: vocabList.length,
    words: vocabList
  });

  // Deduplicate and emit Paraphrase Map + Word-Choice 4-option Trap Clusters
  const seenPara = new Set();
  const uniqueParaphrases = [];
  for (const p of paraphrasePairsAll) {
    const k = `${p.passageTerm}|${p.questionTerm}|${p.relation}`;
    if (!seenPara.has(k) && p.passageTerm && p.questionTerm) {
      seenPara.add(k);
      uniqueParaphrases.push(p);
    }
  }
  writeJsonWithBrotli(path.join(OUT_DIR, 'paraphrase_map.json'), {
    totalPairs: uniqueParaphrases.length,
    pairs: uniqueParaphrases
  });
  writeJsonWithBrotli(path.join(OUT_DIR, 'word_choice_clusters.json'), {
    totalClusters: wordChoiceClusters.length,
    clusters: wordChoiceClusters
  });

  // Build Stage 1-6 THPT 1-Line Micro-Drills (easy zero-overwhelm foundation + real single-line contexts extracted from the 45 exams)
  const microDrills = buildThptMicroDrills(cleanExams);
  writeJsonWithBrotli(path.join(OUT_DIR, 'micro_drills.json'), {
    totalDrills: microDrills.length,
    drills: microDrills
  });

  const manifest = {
    version: 'thpt-bank-v3',
    generatedAt: new Date().toISOString(),
    totalExams: cleanExams.length,
    mockExamsCount: cleanExams.filter(e => e.pool === 'mock').length,
    drillSourceExamsCount: cleanExams.filter(e => e.pool === 'drill').length,
    totalQuestions: cleanExams.length * 40,
    killerVocabCount: vocabList.length,
    paraphrasePairsCount: uniqueParaphrases.length,
    wordChoiceClustersCount: wordChoiceClusters.length,
    microDrillsCount: microDrills.length,
    drills: drillManifest,
    exams: manifestExams
  };
  writeJsonWithBrotli(path.join(OUT_DIR, 'manifest.json'), manifest);

  console.log('[build-thpt-bank] COMPLETE:', JSON.stringify({
    rawCandidates: rawCandidates.length,
    cleanExams: cleanExams.length,
    mockExams: manifest.mockExamsCount,
    drillSources: manifest.drillSourceExamsCount,
    totalQuestions: manifest.totalQuestions,
    killerVocabCount: manifest.killerVocabCount,
    paraphrasePairsCount: manifest.paraphrasePairsCount,
    wordChoiceClustersCount: manifest.wordChoiceClustersCount,
    microDrillsCount: manifest.microDrillsCount,
    rejectedCount: rejected.length
  }, null, 2));
  if (rejected.length) {
    console.log('[build-thpt-bank] Rejected summary:', JSON.stringify(rejected, null, 2));
  }
}

if (require.main === module) {
  buildCorpus().catch(err => {
    console.error('[build-thpt-bank] FATAL:', err);
    process.exit(1);
  });
}

module.exports = {
  stripWatermarks,
  extractAllAnswerKeys,
  findSolutionStartIndex,
  splitOptionsFromBlock,
  parseQuestionsAndSections,
  classifyQuestionSubSkill,
  findEvidenceQuote,
  analyzeQuestionPedagogy,
  loadRepoB2C2Gloss,
  extractExamKillerVocab,
  buildThptMicroDrills,
  writeJsonWithBrotli,
  HARD_VOCAB_GLOSS
};
