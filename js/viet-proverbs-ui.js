(function () {
    'use strict';

    const PROVERB_URL = '/data/ca_dao_tuc_ngu_vi_en.json';
    let proverbsCache = null;
    let currentProverb = null;
    let vaultSourceMode = 'idioms'; // 'idioms' | 'all'

    // 60 câu Tục ngữ / Thành ngữ Việt Nam ↔ Idiom & Collocation chuẩn bản xứ 100%
    const IDIOM_CURATED = [
        { id: 'id-1', vi: 'Nhập gia tùy tục', en: 'When in Rome, do as the Romans do.', collocation: 'follow local customs', meaning_vi: 'Đến môi trường hay vùng đất mới thì tôn trọng và thích nghi với nếp sống ở đó.' },
        { id: 'id-2', vi: 'Có công mài sắt, có ngày nên kim', en: "Rome wasn't built in a day.", collocation: 'steady perseverance · pay off', meaning_vi: 'Kiên trì bền bỉ từng ngày chắc chắn sẽ gặt hái thành quả lớn.' },
        { id: 'id-3', vi: 'Trời sập đã có đất đỡ', en: "We'll cross that bridge when we come to it.", collocation: 'take things in stride', meaning_vi: 'Đừng quá lo xa trước những chuyện chưa xảy ra; đến đâu sẽ có cách gỡ đến đó.' },
        { id: 'id-4', vi: 'Yêu cho roi vọt, ghét cho ngọt bùi', en: 'Spare the rod and spoil the child.', collocation: 'tough love · strict discipline', meaning_vi: 'Thương thật lòng thì nghiêm khắc dạy dỗ cho nên người, không nuông chiều.' },
        { id: 'id-5', vi: 'Mỗi cây mỗi hoa, mỗi nhà mỗi cảnh', en: 'Different strokes for different folks.', collocation: 'to each their own', meaning_vi: 'Mỗi người một hoàn cảnh, cá tính và lựa chọn riêng; cần tôn trọng sự khác biệt.' },
        { id: 'id-6', vi: 'Đèn nhà ai nhà nấy rạng', en: 'Mind your own business.', collocation: 'stay in your own lane', meaning_vi: 'Tập trung lo tốt việc của mình thay vì soi mói chuyện người khác.' },
        { id: 'id-7', vi: 'Thất bại là mẹ thành công', en: 'Failure is the stepping stone to success.', collocation: 'learn from setbacks', meaning_vi: 'Mỗi lần vấp ngã là một bài học quý giúp mình trưởng thành và tiến gần thành công.' },
        { id: 'id-8', vi: 'Lửa thử vàng, gian nan thử sức', en: 'A smooth sea never made a skilled sailor.', collocation: 'rise to the occasion', meaning_vi: 'Chính khó khăn và thử thách mới tôi luyện bản lĩnh và năng lực thực sự.' },
        { id: 'id-9', vi: 'Đi một ngày đàng, học một sàng khôn', en: 'Travel broadens the mind.', collocation: 'gain firsthand experience', meaning_vi: 'Ra ngoài trải nghiệm thực tế giúp mở mang tầm nhìn và khôn ngoan hơn rất nhiều.' },
        { id: 'id-10', vi: 'Học ăn, học nói, học gói, học mở', en: 'Manners maketh man.', collocation: 'social etiquette · soft skills', meaning_vi: 'Lời ăn tiếng nói và cách ứng xử tinh tế tạo nên giá trị của một con người.' },
        { id: 'id-11', vi: 'Một cây làm chẳng nên non, ba cây chụm lại nên hòn núi cao', en: 'Many hands make light work.', collocation: 'team effort · join forces', meaning_vi: 'Đoàn kết và hợp sức cùng nhau sẽ làm được những việc lớn lao.' },
        { id: 'id-12', vi: 'Cẩn tắc vô áy náy', en: 'Better safe than sorry.', collocation: 'take precautions · play it safe', meaning_vi: 'Làm việc cẩn trọng ngay từ đầu sẽ tránh được rủi ro và hối tiếc về sau.' },
        { id: 'id-13', vi: 'Phòng bệnh hơn chữa bệnh', en: 'Prevention is better than cure.', collocation: 'preventive measures', meaning_vi: 'Chủ động ngăn ngừa rủi ro từ sớm luôn dễ và ít tốn kém hơn xử lý hậu quả.' },
        { id: 'id-14', vi: 'Trăm nghe không bằng một thấy', en: 'Seeing is believing.', collocation: 'firsthand evidence', meaning_vi: 'Nghe kể nhiều lần không thuyết phục bằng tự mắt chứng kiến.' },
        { id: 'id-15', vi: 'Nói dễ hơn làm', en: 'Easier said than done.', collocation: 'put into practice', meaning_vi: 'Lên kế hoạch hay nói suông thì dễ, bắt tay vào làm mới thấy khó.' },
        { id: 'id-16', vi: 'Hành động mạnh hơn lời nói', en: 'Actions speak louder than words.', collocation: 'walk the talk', meaning_vi: 'Đánh giá con người qua việc họ làm thực tế, không chỉ qua lời hứa.' },
        { id: 'id-17', vi: 'Thời gian là vàng bạc', en: 'Time is money.', collocation: 'make the most of your time', meaning_vi: 'Quỹ thời gian vô cùng quý giá, cần sử dụng hiệu quả từng phút.' },
        { id: 'id-18', vi: 'Nước chảy đá mòn', en: 'Slow and steady wins the race.', collocation: 'consistent effort', meaning_vi: 'Duy trì nhịp độ đều đặn mỗi ngày sẽ chinh phục được mục tiêu dài hạn.' },
        { id: 'id-19', vi: 'Gần mực thì đen, gần đèn thì sáng', en: 'Birds of a feather flock together.', collocation: 'keep good company', meaning_vi: 'Môi trường và bạn bè xung quanh ảnh hưởng trực tiếp tới thói quen của ta.' },
        { id: 'id-20', vi: 'Uống nước nhớ nguồn', en: 'Never bite the hand that feeds you.', collocation: 'show deep gratitude', meaning_vi: 'Luôn ghi nhớ và biết ơn những người đã giúp đỡ, nuôi dưỡng mình.' },
        { id: 'id-21', vi: 'Đứng núi này trông núi nọ', en: 'The grass is always greener on the other side.', collocation: 'second-guess your choice', meaning_vi: 'Hay so sánh và thấy thứ người khác có luôn hấp dẫn hơn thứ mình đang nắm giữ.' },
        { id: 'id-22', vi: 'Dục tốc bất đạt', en: 'Haste makes waste.', collocation: 'rush into decisions', meaning_vi: 'Vội vàng hấp tấp chỉ dễ sinh sai sót và hỏng việc.' },
        { id: 'id-23', vi: 'Không có lửa làm sao có khói', en: "Where there's smoke, there's fire.", collocation: 'underlying cause', meaning_vi: 'Mọi tin đồn hay hiện tượng đều có nguyên nhân gốc rễ phía sau.' },
        { id: 'id-24', vi: 'Đừng trông mặt mà bắt hình dong', en: "Don't judge a book by its cover.", collocation: 'first impression · look beneath the surface', meaning_vi: 'Không nên đánh giá bản chất ai đó chỉ qua vẻ bề ngoài.' },
        { id: 'id-25', vi: 'Mất bò mới lo làm chuồng', en: 'Lock the barn door after the horse has bolted.', collocation: 'too little, too late', meaning_vi: 'Chỉ lo khắc phục sau khi thiệt hại đã xảy ra là quá muộn.' },
        { id: 'id-26', vi: 'Việc hôm nay chớ để ngày mai', en: "Don't put off until tomorrow what you can do today.", collocation: 'beat procrastination', meaning_vi: 'Tránh trì hoãn; hoàn thành việc cần làm ngay trong ngày.' },
        { id: 'id-27', vi: 'Một mũi tên trúng hai đích', en: 'Kill two birds with one stone.', collocation: 'hit two goals at once', meaning_vi: 'Làm một việc nhưng đạt được đồng thời hai lợi ích.' },
        { id: 'id-28', vi: 'Gieo nhân nào gặt quả nấy', en: 'You reap what you sow.', collocation: 'face the consequences', meaning_vi: 'Kết quả tương lai phản ánh chính xác những gì bạn gieo trồng hôm nay.' },
        { id: 'id-29', vi: 'Trong cái rủi có cái may', en: 'Every cloud has a silver lining.', collocation: 'a blessing in disguise', meaning_vi: 'Ngay trong tình huống khó khăn vẫn ẩn chứa cơ hội và điều tích cực.' },
        { id: 'id-30', vi: 'Vạn sự khởi đầu nan', en: 'The first step is always the hardest.', collocation: 'get off the ground', meaning_vi: 'Bắt đầu bất kỳ hành trình mới nào cũng khó nhất; qua được bước đầu sẽ nhẹ nhàng hơn.' },
        { id: 'id-31', vi: 'Đầu xuôi đuôi lọt', en: 'Well begun is half done.', collocation: 'get off to a strong start', meaning_vi: 'Khởi đầu thuận lợi và đúng hướng coi như đã nắm chắc một nửa thành công.' },
        { id: 'id-32', vi: 'Học thầy không tày học bạn', en: 'Two heads are better than one.', collocation: 'peer learning · bounce ideas off', meaning_vi: 'Học hỏi, trao đổi cùng bạn bè đồng hành giúp mở ra nhiều góc nhìn thực tế.' },
        { id: 'id-33', vi: 'Biết người biết ta, trăm trận trăm thắng', en: 'Know your strengths and weaknesses.', collocation: 'strategic advantage', meaning_vi: 'Hiểu rõ năng lực bản thân và bối cảnh xung quanh giúp luôn chủ động.' },
        { id: 'id-34', vi: 'Có thực mới vực được đạo', en: 'An army marches on its stomach.', collocation: 'basic necessities first', meaning_vi: 'Phải đảm bảo sức khỏe và nền tảng thiết yếu trước khi theo đuổi mục tiêu lớn.' },
        { id: 'id-35', vi: 'Cái khó ló cái khôn', en: 'Necessity is the mother of invention.', collocation: 'think outside the box', meaning_vi: 'Hoàn cảnh ngặt nghèo thúc đẩy con người tìm ra giải pháp sáng tạo.' },
        { id: 'id-36', vi: 'Chậm mà chắc', en: 'Make haste slowly.', collocation: 'steady progress', meaning_vi: 'Làm từng bước chắc chắn, nắm rõ gốc rễ thay vì chạy theo số lượng.' },
        { id: 'id-37', vi: 'Tích tiểu thành đại', en: 'Little strokes fell great oaks.', collocation: 'compound growth · small daily habits', meaning_vi: 'Góp nhặt từng thói quen nhỏ mỗi ngày sẽ tạo nên thay đổi to lớn.' },
        { id: 'id-38', vi: 'Liệu cơm gắp mắm', en: 'Cut your coat according to your cloth.', collocation: 'live within your means', meaning_vi: 'Lập kế hoạch và chi tiêu phù hợp với nguồn lực thực tế của bản thân.' },
        { id: 'id-39', vi: 'Ăn quả nhớ kẻ trồng cây', en: 'Give credit where credit is due.', collocation: 'express appreciation', meaning_vi: 'Hưởng thành quả thì trân trọng công sức của người đi trước.' },
        { id: 'id-40', vi: 'Tốt gỗ hơn tốt nước sơn', en: 'Beauty is only skin deep.', collocation: 'substance over style', meaning_vi: 'Giá trị cốt lõi và năng lực bên trong quan trọng hơn hình thức hào nhoáng.' },
        { id: 'id-41', vi: 'Lời nói chẳng mất tiền mua, lựa lời mà nói cho vừa lòng nhau', en: 'You catch more flies with honey than with vinegar.', collocation: 'tactful communication', meaning_vi: 'Giao tiếp tử tế, khéo léo luôn dễ nhận được sự hợp tác và thiện cảm.' },
        { id: 'id-42', vi: 'Ở hiền gặp lành', en: 'What goes around comes around.', collocation: 'goodwill pays off', meaning_vi: 'Sống tử tế và chân thành sẽ nhận lại những điều tốt đẹp.' },
        { id: 'id-43', vi: 'Một giọt máu đào hơn ao nước lã', en: 'Blood is thicker than water.', collocation: 'family ties', meaning_vi: 'Tình cảm gia đình, ruột thịt luôn bền chặt và sâu nặng.' },
        { id: 'id-44', vi: 'Lá lành đùm lá rách', en: 'Lend a helping hand.', collocation: 'support one another', meaning_vi: 'Người may mắn hơn sẵn sàng sẻ chia, nâng đỡ người đang gặp khó khăn.' },
        { id: 'id-45', vi: 'Nước đến chân mới nhảy', en: 'Leave things to the last minute.', collocation: 'cram at the eleventh hour', meaning_vi: 'Thói quen đợi sát hạn chót mới cuống cuồng làm việc.' },
        { id: 'id-46', vi: 'Muốn biết phải hỏi, muốn giỏi phải học', en: 'There is no shortcut to mastery.', collocation: 'curious mindset · lifelong learning', meaning_vi: 'Chủ động đặt câu hỏi và rèn luyện bài bản là con đường duy nhất để giỏi.' },
        { id: 'id-47', vi: 'Trăm hay không bằng tay quen', en: 'Practice makes perfect.', collocation: 'hands-on practice', meaning_vi: 'Lý thuyết nhiều không bằng thực hành lặp lại đến khi thành phản xạ tự nhiên.' },
        { id: 'id-48', vi: 'Đánh rắn động cỏ', en: 'Tip your hand too early.', collocation: 'give the game away', meaning_vi: 'Hành động thiếu kín đáo khiến đối phương cảnh giác trước khi kịp xử lý.' },
        { id: 'id-49', vi: 'Thả con săn sắt, bắt con cá rô', en: 'Spend a penny to earn a pound.', collocation: 'calculated investment', meaning_vi: 'Chấp nhận bỏ chi phí hay công sức nhỏ ban đầu để đổi lấy giá trị lớn hơn.' },
        { id: 'id-50', vi: 'Đường dài mới biết ngựa hay', en: 'Time will tell.', collocation: 'stand the test of time', meaning_vi: 'Phải qua thử thách dài lâu mới thấy rõ bản lĩnh và chất lượng thật sự.' },
        { id: 'id-51', vi: 'Một lần bất tín, vạn lần bất tin', en: 'Trust takes years to build and seconds to break.', collocation: 'keep your word', meaning_vi: 'Chữ tín cực kỳ quý giá; chỉ một lần thất hứa sẽ rất khó lấy lại niềm tin.' },
        { id: 'id-52', vi: 'Bán anh em xa, mua láng giềng gần', en: 'A good neighbor is better than a distant relative.', collocation: 'build community ties', meaning_vi: 'Mối quan hệ gắn bó với người sống quanh mình luôn hữu ích lúc cần.' },
        { id: 'id-53', vi: 'Không vào hang cọp sao bắt được cọp con', en: 'Nothing ventured, nothing gained.', collocation: 'step out of your comfort zone', meaning_vi: 'Không dám thử sức và chấp nhận rủi ro hợp lý thì khó đạt thành tựu lớn.' },
        { id: 'id-54', vi: 'Sai một ly, đi một dặm', en: 'A miss is as good as a mile.', collocation: 'attention to detail', meaning_vi: 'Chỉ một sai sót nhỏ ở bước nền cũng có thể kéo lệch cả kết quả cuối.' },
        { id: 'id-55', vi: 'Thuyền theo lái, gái theo chồng — Thuận vợ thuận chồng tát biển Đông cũng cạn', en: 'United we stand, divided we fall.', collocation: 'pull in the same direction', meaning_vi: 'Đồng lòng nhất trí sẽ vượt qua mọi trở ngại tưởng chừng bất khả thi.' },
        { id: 'id-56', vi: 'Có chí thì nên', en: "Where there's a will, there's a way.", collocation: 'strong determination', meaning_vi: 'Có quyết tâm thật sự thì luôn tìm ra con đường để thực hiện.' },
        { id: 'id-57', vi: 'Biết đủ là đủ', en: 'Enough is as good as a feast.', collocation: 'find contentment', meaning_vi: 'Biết hài lòng với điều vừa vặn giúp tâm trí thanh thản và vững vàng.' },
        { id: 'id-58', vi: 'Mưa dầm thấm lâu', en: 'Constant dripping wears away the stone.', collocation: 'daily immersion', meaning_vi: 'Học ngoại ngữ mỗi ngày một ít nhưng đều đặn sẽ ngấm sâu bền vững.' },
        { id: 'id-59', vi: 'Nhất cử lưỡng tiện', en: 'Get the best of both worlds.', collocation: 'win-win approach', meaning_vi: 'Một giải pháp thông minh mang lại lợi ích trọn vẹn ở cả hai phía.' },
        { id: 'id-60', vi: 'Học đi đôi với hành', en: 'Knowledge without practice is useless.', collocation: 'apply what you learn', meaning_vi: 'Học kiến thức phải gắn liền với vận dụng thực tế mới thực sự làm chủ.' }
    ];

    // Thành ngữ HSK (Chengyu) khi học viên đang ở Hệ Tiếng Trung HSK 0→9
    const HSK_WISDOM = [
        { id: 'zh-1', vi: '千里之行，始于足下', en: 'Qiānlǐ zhī xíng, shǐ yú zú xià.', collocation: 'Hành trình vạn dặm bắt đầu từ bước chân đầu tiên', meaning_vi: 'Mọi mục tiêu lớn (như HSK 6–9) đều khởi đầu từ một bước học nhỏ đều đặn mỗi ngày.' },
        { id: 'zh-2', vi: '熟能生巧', en: 'Shú néng shēng qiǎo.', collocation: 'Luyện nhiều thành khéo', meaning_vi: 'Thực hành lặp lại thường xuyên sẽ giúp phản xạ nghe – nói trở nên tự nhiên.' },
        { id: 'zh-3', vi: '温故而知新', en: 'Wēn gù ér zhī xīn.', collocation: 'Ôn cũ để hiểu mới', meaning_vi: 'Xem lại kiến thức cũ giúp bạn nắm chắc và mở rộng thêm hiểu biết mới.' },
        { id: 'zh-4', vi: '水滴石穿', en: 'Shuǐ dī shí chuān.', collocation: 'Nước chảy đá mòn', meaning_vi: 'Kiên trì bền bỉ từng ngày chắc chắn sẽ chinh phục được mục tiêu khó.' },
        { id: 'zh-5', vi: '学无止境', en: 'Xué wú zhǐ jìng.', collocation: 'Học không có điểm dừng', meaning_vi: 'Con đường trau dồi tri thức và ngoại ngữ luôn mở rộng phía trước.' },
        { id: 'zh-6', vi: '一举两得', en: 'Yī jǔ liǎng dé.', collocation: 'Một công đôi việc', meaning_vi: 'Làm một việc đúng phương pháp nhưng gặt hái đồng thời hai lợi ích.' },
        { id: 'zh-7', vi: '有志者事竟成', en: 'Yǒu zhì zhě shì jìng chéng.', collocation: 'Có chí thì nên', meaning_vi: 'Người có ý chí quyết tâm thật sự thì việc gì rồi cũng hoàn thành.' },
        { id: 'zh-8', vi: '三人行必有我师', en: 'Sān rén xíng bì yǒu wǒ shī.', collocation: 'Ba người đi chung ắt có người là thầy', meaning_vi: 'Luôn khiêm tốn học hỏi từ những người xung quanh mình.' },
        { id: 'zh-9', vi: '坚持就是胜利', en: 'Jiān chí jiù shì shèng lì.', collocation: 'Kiên trì chính là chiến thắng', meaning_vi: 'Không bỏ cuộc giữa chừng là bí quyết vượt qua mọi kỳ thi.' },
        { id: 'zh-10', vi: '百闻不如一见', en: 'Bǎi wén bù rú yī jiàn.', collocation: 'Trăm nghe không bằng một thấy', meaning_vi: 'Tự mình trải nghiệm và luyện tập thực tế giá trị hơn nghe nói suông.' }
    ];

    function isHskTrack() {
        return (document.body && document.body.dataset && document.body.dataset.activeTrack) === 'hsk';
    }

    function getActiveCuratedList() {
        return isHskTrack() ? HSK_WISDOM : IDIOM_CURATED;
    }

    function syncTrackDependentHero() {
        const onHsk = isHskTrack();
        const hskBtn = document.getElementById('btnOpenHskStudioHero');
        if (hskBtn) {
            hskBtn.classList.toggle('hidden', !onHsk);
            hskBtn.classList.toggle('inline-flex', onHsk);
        }
        const heroWord = document.getElementById('vlHeroMainWord');
        if (heroWord) {
            const tr = (document.body && document.body.dataset && document.body.dataset.activeTrack) || 'toeic';
            heroWord.textContent = tr === 'hsk' ? 'HSK 0–9' : (tr === 'cefr' ? 'CEFR' : (tr === 'thpt' ? 'THPT' : 'TOEIC'));
        }
        const bar = document.getElementById('heroRoadmapProgressBar');
        const ring = document.getElementById('vlProgressRing');
        const pctEl = document.getElementById('vlRingPctText');
        if (bar && ring && pctEl) {
            const pct = Math.max(0, Math.min(100, Math.round(parseFloat(bar.style.width) || 0)));
            ring.style.setProperty('--vl-pct', pct + '%');
            pctEl.textContent = pct + '%';
        }
        if (window.PersonalizedRoadmapEngine && typeof window.PersonalizedRoadmapEngine.renderHomeSeal === 'function') {
            window.PersonalizedRoadmapEngine.renderHomeSeal();
        }
    }

    function getTodaySeed() {
        const d = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' }).format(new Date());
        let hash = 0;
        for (let i = 0; i < d.length; i++) {
            hash = ((hash << 5) - hash) + d.charCodeAt(i);
            hash |= 0;
        }
        return Math.abs(hash);
    }

    async function loadProverbs() {
        if (Array.isArray(proverbsCache) && proverbsCache.length > 0) return proverbsCache;
        const res = await fetch(PROVERB_URL, { cache: 'no-cache' });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const data = await res.json();
        proverbsCache = Array.isArray(data) ? data : [];
        return proverbsCache;
    }

    function formatMultilineHtml(text) {
        return String(text || '')
            .split(/\s*\/\s*/)
            .map(part => escapeHtml(part.trim()))
            .filter(Boolean)
            .join('<br>');
    }

    function renderProverb(item) {
        if (!item) return;
        currentProverb = item;
        const viEl = document.getElementById('dailyProverbVi');
        const enEl = document.getElementById('dailyProverbEn');
        const typeEl = document.getElementById('dailyProverbType');
        const meaningEl = document.getElementById('dailyProverbMeaning');
        const meaningWrap = document.getElementById('dailyProverbMeaningWrap');

        const cardEl = document.getElementById('dailyProverbCard');
        const hskMode = isHskTrack() || /[\u4e00-\u9fff]/.test(String(item.vi || ''));
        if (cardEl) cardEl.classList.toggle('is-hsk-daily', hskMode);
        if (viEl) viEl.innerHTML = formatMultilineHtml(item.vi);
        if (enEl) {
            const tagLabel = isHskTrack() ? 'Nghĩa Việt:' : 'Collocation:';
            const collocHtml = item.collocation
                ? `<div class="mt-2 inline-flex flex-wrap items-center justify-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#EFE6D2] dark:bg-slate-800 text-[#6E542B] dark:text-amber-300 text-[11px] font-bold"><span>${tagLabel}</span><span>${escapeHtml(item.collocation)}</span></div>`
                : '';
            enEl.innerHTML = `<div>${formatMultilineHtml(item.en)}</div>${collocHtml}`;
        }
        if (typeEl) {
            typeEl.textContent = isHskTrack()
                ? 'Thành ngữ HSK · Pinyin'
                : (item.collocation ? 'Idiom & Collocation' : (item.type === 'ca dao' ? 'Ca dao Việt Nam' : 'Tục ngữ Việt Nam'));
        }
        if (meaningEl) meaningEl.textContent = item.meaning_vi || '';
        if (meaningWrap) meaningWrap.classList.add('hidden');
    }

    function initDailyProverb() {
        syncTrackDependentHero();
        const list = getActiveCuratedList();
        const idx = getTodaySeed() % list.length;
        renderProverb(list[idx]);
    }

    window.nextDailyProverb = async function () {
        const list = getActiveCuratedList();
        if (!list.length) return;
        let idx = Math.floor(Math.random() * list.length);
        if (currentProverb && list.length > 1 && list[idx].id === currentProverb.id) {
            idx = (idx + 1) % list.length;
        }
        renderProverb(list[idx]);
    };

    window.toggleDailyProverbMeaning = function () {
        const wrap = document.getElementById('dailyProverbMeaningWrap');
        if (wrap) wrap.classList.toggle('hidden');
    };

    window.speakDailyProverbEn = function () {
        if (!currentProverb || !('speechSynthesis' in window)) return;
        try {
            window.speechSynthesis.cancel();
            const onHsk = isHskTrack();
            const text = onHsk ? (currentProverb.vi || '') : (currentProverb.en || '');
            if (!text) return;
            const u = new SpeechSynthesisUtterance(text.replace(/\s*\/\s*/g, '. '));
            const targetLang = onHsk ? 'zh-CN' : 'en-US';
            u.lang = targetLang;
            u.rate = onHsk ? 0.88 : 0.94;
            const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
            const prefix = onHsk ? 'zh' : 'en';
            const picked = voices
                .filter(v => String(v.lang || '').toLowerCase().startsWith(prefix))
                .map(v => {
                    const name = String(v.name || '');
                    let score = String(v.lang || '').toLowerCase() === targetLang.toLowerCase() ? 30 : 10;
                    if (/natural|neural|online|enhanced|premium/i.test(name)) score += 50;
                    if (/google|xiaoxiao|yunxi|aria|jenny|samantha|ava/i.test(name)) score += 25;
                    if (/desktop|espeak|zira|david/i.test(name) && !/natural|online/i.test(name)) score -= 25;
                    return { v, score };
                })
                .sort((a, b) => b.score - a.score)[0]?.v;
            if (picked) u.voice = picked;
            window.speechSynthesis.speak(u);
        } catch (e) {}
    };

    window.openProverbVaultModal = async function () {
        const modal = document.getElementById('proverbVaultModal');
        const listEl = document.getElementById('proverbVaultList');
        const countEl = document.getElementById('proverbVaultCount');
        const searchEl = document.getElementById('proverbVaultSearch');
        if (!modal || !listEl) return;

        modal.classList.remove('hidden');
        document.body.classList.add('overflow-hidden');

        try {
            const fullList = await loadProverbs().catch(() => []);

            const renderFiltered = (q) => {
                const activeList = vaultSourceMode === 'all' ? fullList : IDIOM_CURATED;
                const kw = (q || '').trim().toLowerCase();
                const filtered = kw
                    ? activeList.filter(x =>
                        (x.vi && x.vi.toLowerCase().includes(kw)) ||
                        (x.en && x.en.toLowerCase().includes(kw)) ||
                        (x.collocation && x.collocation.toLowerCase().includes(kw)) ||
                        (x.meaning_vi && x.meaning_vi.toLowerCase().includes(kw))
                    )
                    : activeList;
                const slice = filtered.slice(0, 60);
                if (countEl) {
                    countEl.textContent = kw
                        ? `${filtered.length.toLocaleString('vi-VN')} kết quả`
                        : vaultSourceMode === 'all'
                            ? `${fullList.length.toLocaleString('vi-VN')} câu văn học (hiện 60 câu đầu — gõ để tìm)`
                            : `${IDIOM_CURATED.length} Idiom & Collocation chuẩn bản xứ`;
                }
                const modeTabsHtml = `
                    <div class="flex flex-wrap items-center gap-2 pb-2">
                        <button type="button" data-vault-mode="idioms" style="background:${vaultSourceMode === 'idioms' ? '#1F4E68' : '#FBF4E1'};color:${vaultSourceMode === 'idioms' ? '#FFFDF8' : '#5E4B2C'};border:1px solid #D9BC84;" class="px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer">Idiom &amp; Collocation chuẩn (${IDIOM_CURATED.length})</button>
                        <button type="button" data-vault-mode="all" style="background:${vaultSourceMode === 'all' ? '#1F4E68' : '#FBF4E1'};color:${vaultSourceMode === 'all' ? '#FFFDF8' : '#5E4B2C'};border:1px solid #D9BC84;" class="px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer">Kho văn học (${fullList.length.toLocaleString('vi-VN')})</button>
                    </div>
                `;
                if (!slice.length) {
                    listEl.innerHTML = modeTabsHtml + '<div class="py-10 text-center text-sm text-slate-500 dark:text-slate-400">Không tìm thấy câu phù hợp.</div>';
                    return;
                }
                listEl.innerHTML = modeTabsHtml + slice.map(item => `
                    <div class="p-4 rounded-xl border border-[#E6DAC3] dark:border-slate-700/80 bg-[#FBF7EE]/70 dark:bg-slate-800/50 space-y-1.5">
                        <div class="flex items-center justify-between gap-2">
                            <span class="text-[11px] font-bold uppercase tracking-wide text-[#9A6B21] dark:text-amber-400">${item.collocation ? 'Idiom bản xứ' : (item.type === 'ca dao' ? 'Ca dao · Dịch văn học' : 'Tục ngữ · Dịch văn học')}</span>
                            <button type="button" data-proverb-speak="${encodeURIComponent(item.en)}" class="text-xs font-semibold text-[#1F4E68] dark:text-sky-300 hover:underline cursor-pointer">
                                <i class="fa-solid fa-volume-high mr-1"></i>Nghe
                            </button>
                        </div>
                        <p class="text-[15px] font-bold text-[#1E242B] dark:text-slate-100 leading-snug">${formatMultilineHtml(item.vi)}</p>
                        <p class="text-[13.5px] font-semibold text-[#1F4E68] dark:text-sky-200 leading-snug">${formatMultilineHtml(item.en)}</p>
                        ${item.collocation ? `<p class="text-xs font-semibold text-[#9A6B21] dark:text-amber-300">Collocation: ${escapeHtml(item.collocation)}</p>` : ''}
                        ${item.meaning_vi ? `<p class="text-xs text-slate-500 dark:text-slate-400 pt-0.5">${escapeHtml(item.meaning_vi)}</p>` : ''}
                    </div>
                `).join('');
            };

            renderFiltered(searchEl ? searchEl.value : '');
            if (searchEl && !searchEl.dataset.bound) {
                searchEl.dataset.bound = '1';
                searchEl.addEventListener('input', () => renderFiltered(searchEl.value));
            }
            if (!listEl.dataset.bound) {
                listEl.dataset.bound = '1';
                listEl.addEventListener('click', (e) => {
                    const modeBtn = e.target.closest('[data-vault-mode]');
                    if (modeBtn) {
                        vaultSourceMode = modeBtn.getAttribute('data-vault-mode') || 'idioms';
                        renderFiltered(searchEl ? searchEl.value : '');
                        return;
                    }
                    const btn = e.target.closest('[data-proverb-speak]');
                    if (!btn || !('speechSynthesis' in window)) return;
                    const text = decodeURIComponent(btn.getAttribute('data-proverb-speak') || '');
                    if (!text) return;
                    window.speechSynthesis.cancel();
                    const u = new SpeechSynthesisUtterance(text.replace(/\s*\/\s*/g, '. '));
                    u.lang = 'en-US';
                    u.rate = 0.94;
                    window.speechSynthesis.speak(u);
                });
            }
        } catch (err) {
            listEl.innerHTML = '<div class="py-8 text-center text-sm text-rose-600">Không tải được kho ca dao tục ngữ.</div>';
        }
    };

    let quizMode = false;
    let activeQuiz = null;
    const STOP_WORDS = new Set(['the','and','for','with','that','this','from','have','will','your','they','them','their','into','when','what','where','which','who','how','not','but','are','was','were','been','being','has','had','does','did','can','could','should','would','may','might','must','than','then','only','even','also','just','very','much','more','most','some','any','each','every','one','two','all','our','its','his','her','you','she','him']);

    function buildProverbQuiz(list) {
        const candidates = list.filter(x => x.en && x.en.length >= 18 && x.en.length <= 130);
        if (candidates.length < 10) return null;
        for (let tries = 0; tries < 20; tries++) {
            const item = candidates[Math.floor(Math.random() * candidates.length)];
            const tokens = item.en.match(/[A-Za-z]{4,}/g) || [];
            const keywords = tokens.filter(w => !STOP_WORDS.has(w.toLowerCase()));
            if (!keywords.length) continue;
            const target = keywords[Math.floor(Math.random() * keywords.length)];
            const distractors = new Set();
            let guard = 0;
            while (distractors.size < 3 && guard < 80) {
                guard++;
                const other = candidates[Math.floor(Math.random() * candidates.length)];
                const oTokens = (other.en.match(/[A-Za-z]{4,}/g) || []).filter(w => !STOP_WORDS.has(w.toLowerCase()) && w.toLowerCase() !== target.toLowerCase());
                if (oTokens.length) distractors.add(oTokens[Math.floor(Math.random() * oTokens.length)].toLowerCase());
            }
            if (distractors.size < 3) continue;
            const choices = [target.toLowerCase(), ...Array.from(distractors)].sort(() => Math.random() - 0.5);
            const maskedEn = item.en.replace(new RegExp('\\b' + target.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b'), '_____');
            return { item, answer: target.toLowerCase(), choices, maskedEn, answered: false };
        }
        return null;
    }

    function renderProverbQuiz() {
        const area = document.getElementById('proverbVaultQuizArea');
        if (!area || !activeQuiz) return;
        const { item, maskedEn, choices } = activeQuiz;
        area.innerHTML = `
            <div class="max-w-xl mx-auto space-y-5 py-2">
                <div class="rounded-2xl border border-[#DFC99B] dark:border-slate-700 bg-[#FBF4E1] dark:bg-slate-800/70 p-5 text-center space-y-2.5">
                    <span class="inline-block px-2.5 py-0.5 rounded-full bg-[#EFE6D2] dark:bg-slate-700 text-[#6E542B] dark:text-amber-300 text-[11px] font-bold">Đoán vui 1 phút · Không tính điểm</span>
                    <p style="font-family: 'Noto Serif', 'Times New Roman', serif;" class="text-xl sm:text-2xl font-medium text-[#1E242B] dark:text-amber-50 leading-snug">${formatMultilineHtml(item.vi)}</p>
                    <p id="proverbQuizEnText" class="text-sm sm:text-[15px] font-semibold text-[#1F4E68] dark:text-sky-200 leading-relaxed">${formatMultilineHtml(maskedEn)}</p>
                </div>
                <div id="proverbQuizChoices" class="grid grid-cols-2 gap-2.5">
                    ${choices.map((c, idx) => `
                        <button type="button" data-quiz-idx="${idx}" onclick="window.answerProverbQuiz(${idx})" class="px-4 py-3 rounded-xl border border-[#DFC99B] dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-[#1F4E68] text-sm font-bold text-[#1E242B] dark:text-slate-100 transition cursor-pointer">
                            ${escapeHtml(c)}
                        </button>
                    `).join('')}
                </div>
                <div id="proverbQuizFeedback" class="hidden rounded-xl border border-[#E6DAC3] dark:border-slate-700 bg-[#FBF7EE] dark:bg-slate-800/60 p-4 text-center space-y-2"></div>
            </div>
        `;
    }

    window.answerProverbQuiz = function (idx) {
        if (!activeQuiz || activeQuiz.answered) return;
        activeQuiz.answered = true;
        const chosen = activeQuiz.choices[idx];
        const isRight = chosen === activeQuiz.answer;
        const enText = document.getElementById('proverbQuizEnText');
        if (enText) enText.innerHTML = formatMultilineHtml(activeQuiz.item.en);
        document.querySelectorAll('#proverbQuizChoices button').forEach((btn, i) => {
            btn.disabled = true;
            const c = activeQuiz.choices[i];
            if (c === activeQuiz.answer) {
                btn.style.background = '#ECFDF5';
                btn.style.borderColor = '#10B981';
                btn.style.color = '#065F46';
            } else if (i === idx && !isRight) {
                btn.style.background = '#FEF2F2';
                btn.style.borderColor = '#EF4444';
                btn.style.color = '#991B1B';
            }
        });
        const fb = document.getElementById('proverbQuizFeedback');
        if (fb) {
            fb.classList.remove('hidden');
            fb.innerHTML = `
                <div class="text-sm font-extrabold ${isRight ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-300'}">${isRight ? '✓ Chính xác! Thấm chữ rồi đó' : `Đáp án là: "${escapeHtml(activeQuiz.answer)}"`}</div>
                ${activeQuiz.item.meaning_vi ? `<p class="text-xs text-slate-600 dark:text-slate-300">${escapeHtml(activeQuiz.item.meaning_vi)}</p>` : ''}
                <div class="pt-1">
                    <button type="button" onclick="window.nextProverbQuiz()" style="background:#1F4E68;color:#FFFFFF;" class="px-4 py-2 rounded-full text-xs font-bold cursor-pointer">Câu khác ↻</button>
                </div>
            `;
        }
    };

    window.nextProverbQuiz = async function () {
        const list = await loadProverbs();
        activeQuiz = buildProverbQuiz(list);
        renderProverbQuiz();
    };

    window.toggleProverbQuizMode = async function () {
        const searchWrap = document.getElementById('proverbVaultSearchWrap');
        const listEl = document.getElementById('proverbVaultList');
        const quizEl = document.getElementById('proverbVaultQuizArea');
        const toggleBtn = document.getElementById('proverbVaultQuizToggleBtn');
        if (!quizEl || !listEl) return;
        quizMode = !quizMode;
        if (quizMode) {
            if (searchWrap) searchWrap.classList.add('hidden');
            listEl.classList.add('hidden');
            quizEl.classList.remove('hidden');
            if (toggleBtn) toggleBtn.textContent = '← Về kho câu';
            await window.nextProverbQuiz();
        } else {
            if (searchWrap) searchWrap.classList.remove('hidden');
            listEl.classList.remove('hidden');
            quizEl.classList.add('hidden');
            if (toggleBtn) toggleBtn.textContent = 'Đoán vui 1 phút';
        }
    };

    window.closeProverbVaultModal = function () {
        const modal = document.getElementById('proverbVaultModal');
        if (modal) modal.classList.add('hidden');
        document.body.classList.remove('overflow-hidden');
        if (quizMode) {
            quizMode = false;
            const searchWrap = document.getElementById('proverbVaultSearchWrap');
            const listEl = document.getElementById('proverbVaultList');
            const quizEl = document.getElementById('proverbVaultQuizArea');
            const toggleBtn = document.getElementById('proverbVaultQuizToggleBtn');
            if (searchWrap) searchWrap.classList.remove('hidden');
            if (listEl) listEl.classList.remove('hidden');
            if (quizEl) quizEl.classList.add('hidden');
            if (toggleBtn) toggleBtn.textContent = 'Đoán vui 1 phút';
        }
    };

    window.closeMobileDockDrawer = function () {
        const d = document.getElementById('macDockMobileDrawer');
        if (d) d.classList.add('hidden');
    };

    window.toggleMobileDockDrawer = function (e) {
        if (e && e.stopPropagation) e.stopPropagation();
        window.closePersonalDockSheet();
        const d = document.getElementById('macDockMobileDrawer');
        if (d) d.classList.toggle('hidden');
    };

    window.syncPersonalDockSheet = function () {
        const nameEl = document.getElementById('vlPsName');
        const subEl = document.getElementById('vlPsSub');
        const streakEl = document.getElementById('vlPsStreak');
        const avatarEl = document.getElementById('vlPsAvatar');
        const guestRow = document.getElementById('vlPsGuestActions');
        const memberRow = document.getElementById('vlPsMemberActions');
        const loginBtn = document.getElementById('sanhGuestLoginBtn');
        const isLoggedIn = !!(loginBtn && loginBtn.classList.contains('hidden')) || !!(window.currentUserAccount && window.currentUserAccount.id);
        const srcName = document.getElementById('sanhMemberGreetingName')?.textContent?.trim() || 'Học viên';
        const srcSub = document.getElementById('sanhHeaderSubText')?.textContent?.trim() || 'Chế độ Khách · Học thử miễn phí';
        const srcStreak = document.getElementById('sanhMemberStreakVal')?.textContent?.trim() || '0 ngày';
        if (nameEl) nameEl.textContent = srcName;
        if (subEl) subEl.textContent = srcSub;
        if (streakEl) streakEl.textContent = `🔥 ${srcStreak}`;
        if (avatarEl) {
            const ch = (srcName || 'H').charAt(0).toUpperCase();
            avatarEl.innerHTML = isLoggedIn ? `<span>${escapeHtml(ch)}</span>` : '<i class="fa-regular fa-user"></i>';
        }
        if (guestRow) guestRow.classList.toggle('hidden', isLoggedIn);
        if (memberRow) memberRow.classList.toggle('hidden', !isLoggedIn);
    };

    window.closePersonalDockSheet = function () {
        const s = document.getElementById('vlPersonalSheet');
        const btn = document.getElementById('macDockPersonalBtn');
        if (s) s.classList.add('hidden');
        if (btn) {
            btn.setAttribute('aria-expanded', 'false');
            if (document.activeElement === btn && typeof btn.blur === 'function') btn.blur();
        }
    };

    window.togglePersonalDockSheet = function (e) {
        if (e && e.stopPropagation) e.stopPropagation();
        const s = document.getElementById('vlPersonalSheet');
        const btn = document.getElementById('macDockPersonalBtn');
        if (!s) return;
        const willOpen = s.classList.contains('hidden');
        window.closeMobileDockDrawer();
        if (willOpen) {
            window.syncPersonalDockSheet();
            s.classList.remove('hidden');
        } else {
            s.classList.add('hidden');
        }
        if (btn) btn.setAttribute('aria-expanded', String(willOpen));
    };

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') window.closePersonalDockSheet();
    });

    document.addEventListener('click', (e) => {
        const ps = document.getElementById('vlPersonalSheet');
        const pBtn = document.getElementById('macDockPersonalBtn');
        if (ps && !ps.classList.contains('hidden') && !ps.contains(e.target) && (!pBtn || !pBtn.contains(e.target))) {
            window.closePersonalDockSheet();
        }
        const d = document.getElementById('macDockMobileDrawer');
        const btn = document.getElementById('macDockMobileMoreBtn');
        if (!d || d.classList.contains('hidden')) return;
        if (!d.contains(e.target) && (!btn || !btn.contains(e.target))) {
            d.classList.add('hidden');
        }
    });

    function escapeHtml(s) {
        return String(s || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function watchTrackChanges() {
        if (!document.body || typeof MutationObserver !== 'function') return;
        let lastTrack = document.body.dataset.activeTrack || '';
        const obs = new MutationObserver(() => {
            const nextTrack = document.body.dataset.activeTrack || '';
            if (nextTrack !== lastTrack) {
                lastTrack = nextTrack;
                initDailyProverb();
            }
        });
        obs.observe(document.body, { attributes: true, attributeFilter: ['data-active-track'] });
        const bar = document.getElementById('heroRoadmapProgressBar');
        if (bar) {
            new MutationObserver(syncTrackDependentHero).observe(bar, { attributes: true, attributeFilter: ['style'] });
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => { initDailyProverb(); watchTrackChanges(); });
    } else {
        initDailyProverb();
        watchTrackChanges();
    }
})();
