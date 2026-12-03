const fs = require('fs');
const path = require('path');
const https = require('https');

function fetchHttpsJson(url, callback) {
  try {
    const req = https.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Accept': 'application/json'
      }
    }, res => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          callback(null, json, res.statusCode);
        } catch (err) {
          callback(err, null, res.statusCode);
        }
      });
    });
    req.on('error', err => callback(err, null, 500));
    req.setTimeout(6500, () => {
      req.destroy();
      callback(new Error('Timeout'), null, 408);
    });
  } catch (err) {
    callback(err, null, 500);
  }
}

// =========================================================================
// KHO TỪ VỰNG CHUẨN ANH - VIỆT VÀ HỌ TỪ TOÀN DIỆN CHO DICTIONARY API
// =========================================================================
const CORE_VI_LEXICON = {
  "economic": {
    word: "economic",
    headword: "economic",
    phonetic: "/ˌiː.kəˈnɒm.ɪk/",
    partOfSpeech: "Adjective",
    vi: "Thuộc về kinh tế, liên quan đến nền kinh tế, chính sách kinh tế",
    mainMeaning: "Thuộc về kinh tế, liên quan đến nền kinh tế, chính sách kinh tế",
    definition: "Connected with the economy of a country, an area, or a society; connected with trade, industry, and the management of money.",
    examTag: "TOEIC / VSTEP Core Vocabulary",
    wordFamily: {
      noun: [
        { term: "economy", vi: "nền kinh tế, sự tiết kiệm" },
        { term: "economics", vi: "môn kinh tế học" },
        { term: "economist", vi: "nhà kinh tế học" }
      ],
      verb: [
        { term: "economize", vi: "tiết kiệm, thắt chặt chi tiêu" }
      ],
      adj: [
        { term: "economic", vi: "thuộc về kinh tế (chính sách, khủng hoảng, phát triển)" },
        { term: "economical", vi: "tiết kiệm, không lãng phí (giải pháp, chi phí)" }
      ],
      adv: [
        { term: "economically", vi: "về phương diện kinh tế, một cách tiết kiệm" }
      ]
    },
    synonyms: ["financial", "monetary", "fiscal", "budgetary", "commercial"],
    antonyms: ["non-economic", "uneconomic"],
    collocations: [
      { en: "economic growth", vi: "sự tăng trưởng kinh tế" },
      { en: "economic recovery", vi: "sự phục hồi kinh tế" },
      { en: "economic downturn / crisis", vi: "suy thoái / khủng hoảng kinh tế" },
      { en: "economic policy", vi: "chính sách kinh tế" },
      { en: "economic development", vi: "phát triển kinh tế" }
    ],
    idioms: [
      { en: "economic climate", vi: "bầu không khí / tình hình kinh tế chung" },
      { en: "economic powerhouse", vi: "đầu tàu kinh tế, cường quốc kinh tế" }
    ],
    toeicNote: "💡 Bẫy kinh điển Part 5 TOEIC: Phân biệt 'economic' (thuộc kinh tế: economic growth) và 'economical' (tiết kiệm tiền: an economical car, economical choice)!",
    examples: [
      { en: "The government announced new measures to stimulate economic growth.", vi: "Chính phủ đã công bố các biện pháp mới nhằm kích thích tăng trưởng kinh tế." },
      { en: "Many small businesses struggled during the recent economic downturn.", vi: "Nhiều doanh nghiệp nhỏ đã gặp khó khăn trong đợt suy thoái kinh tế vừa qua." }
    ]
  },

  "economy": {
    word: "economy",
    headword: "economy",
    phonetic: "/ɪˈkɒn.ə.mi/",
    partOfSpeech: "Noun",
    vi: "Nền kinh tế; sự tiết kiệm chi tiêu; hạng ghế phổ thông (máy bay)",
    mainMeaning: "Nền kinh tế; sự tiết kiệm chi tiêu; hạng ghế phổ thông (máy bay)",
    definition: "The system of trade and industry by which the wealth of a country is made and used; the intentional saving of money or resources.",
    examTag: "TOEIC / VSTEP Core Vocabulary",
    wordFamily: {
      noun: [
        { term: "economy", vi: "nền kinh tế, sự tiết kiệm" },
        { term: "economics", vi: "môn kinh tế học" },
        { term: "economist", vi: "nhà kinh tế học" }
      ],
      verb: [
        { term: "economize", vi: "tiết kiệm, cắt giảm chi phí" }
      ],
      adj: [
        { term: "economic", vi: "thuộc kinh tế" },
        { term: "economical", vi: "tiết kiệm chi phí" }
      ],
      adv: [
        { term: "economically", vi: "về mặt kinh tế" }
      ]
    },
    synonyms: ["market", "financial system", "wealth", "frugality"],
    antonyms: ["waste", "extravagance"],
    collocations: [
      { en: "global economy", vi: "nền kinh tế toàn cầu" },
      { en: "boost the economy", vi: "thúc đẩy nền kinh tế" },
      { en: "economy class", vi: "vé máy bay hạng phổ thông" },
      { en: "market economy", vi: "nền kinh tế thị trường" }
    ],
    idioms: [
      { en: "economies of scale", vi: "hiệu quả kinh tế theo quy mô (sản xuất nhiều giá thành giảm)" }
    ],
    toeicNote: "💡 Đề TOEIC hay kiểm tra cụm 'boost / revive the local economy' (thúc đẩy nền kinh tế địa phương).",
    examples: [
      { en: "Tourism plays a vital role in the country's national economy.", vi: "Du lịch đóng một vai trò quan trọng trong nền kinh tế quốc gia của đất nước." },
      { en: "We decided to book economy class tickets to reduce travel expenses.", vi: "Chúng tôi quyết định đặt vé hạng phổ thông để giảm bớt chi phí đi lại." }
    ]
  },

  "country": {
    word: "country",
    phonetic: "/ˈkʌn.tri/",
    partOfSpeech: "Noun & Adjective",
    vi: "Quốc gia, đất nước, quê hương (Danh từ); thuộc nông thôn, miền quê (Tính từ)",
    definition: "An area of land that is controlled by its own government; an area outside cities with fields, woods, and farms.",
    examTag: "TOEIC / VSTEP Core Vocabulary",
    wordFamily: {
      noun: [
        { term: "country", vi: "quốc gia, đất nước, vùng thôn quê" },
        { term: "countryside", vi: "miền quê, vùng nông thôn thanh bình" },
        { term: "compatriot", vi: "đồng bào, người cùng nước" },
        { term: "countryman", vi: "người đồng hương, người sống ở nông thôn" }
      ],
      verb: [
        { term: "nationalize", vi: "quốc hữu hóa (đưa tài sản về sở hữu nhà nước)" }
      ],
      adj: [
        { term: "country", vi: "thuộc miền quê (country house, country road)" },
        { term: "countrywide", vi: "trên quy mô toàn quốc, khắp cả nước" },
        { term: "cross-country", vi: "xuyên quốc gia, băng đồng" }
      ],
      adv: [
        { term: "countrywide", vi: "trên toàn bộ lãnh thổ quốc gia" },
        { term: "nationwide", vi: "trên phạm vi toàn quốc" }
      ]
    },
    synonyms: ["nation", "state", "homeland", "territory", "countryside", "rural area"],
    antonyms: ["city", "metropolis", "urban center"],
    collocations: [
      { en: "across the country", vi: "trên khắp cả nước" },
      { en: "host country", vi: "quốc gia đăng cai tổ chức" },
      { en: "developing / developed country", vi: "quốc gia đang phát triển / phát triển" },
      { en: "country of origin", vi: "nước xuất xứ của hàng hóa" },
      { en: "countrywide distribution network", vi: "mạng lưới phân phối trên toàn quốc" }
    ],
    idioms: [
      { en: "go to the country", vi: "tiến hành tổng tuyển cử toàn quốc" },
      { en: "another country", vi: "một thế giới hoàn toàn khác biệt" }
    ],
    toeicNote: "💡 Chú ý trong bài thi: Khi muốn diễn đạt 'trên phạm vi toàn quốc', đề thi TOEIC thường dùng trạng từ 'nationwide' hoặc 'countrywide' (e.g. Sales increased nationwide).",
    examples: [
      { en: "The company operates over two hundred stores across the country.", vi: "Công ty vận hành hơn 200 cửa hàng trên khắp cả nước." },
      { en: "Our products meet strict safety standards in every destination country.", vi: "Sản phẩm của chúng tôi đáp ứng các tiêu chuẩn an toàn nghiêm ngặt tại mọi quốc gia xuất khẩu." }
    ]
  },

  "half": {
    word: "half",
    phonetic: "/hɑːf/",
    partOfSpeech: "Noun, Adjective & Adverb",
    vi: "Một nửa, phần chia đôi (Danh từ/Tính từ); chia đôi, giảm một nửa (Động từ: halve)",
    definition: "One of two usually roughly equal parts into which anything may be divided.",
    examTag: "TOEIC / VSTEP Core Vocabulary",
    wordFamily: {
      noun: [
        { term: "half", vi: "một nửa, phần nửa" },
        { term: "halves", vi: "các nửa (dạng danh từ số nhiều)" }
      ],
      verb: [
        { term: "halve", vi: "chia đôi, giảm đi một nửa" }
      ],
      adj: [
        { term: "half", vi: "nửa, một nửa (half price, a half portion)" },
        { term: "halfway", vi: "ở giữa chừng, thỏa hiệp" }
      ],
      adv: [
        { term: "half", vi: "một nửa, một phần (half full, half cooked)" },
        { term: "halfway", vi: "ở lưng chừng, nửa đường" }
      ]
    },
    synonyms: ["portion", "fraction", "semi-", "segment"],
    antonyms: ["whole", "entirety", "total"],
    collocations: [
      { en: "first half / second half of the year", vi: "nửa đầu / nửa cuối của năm" },
      { en: "cut / divide something in half", vi: "cắt / chia cái gì làm đôi" },
      { en: "half-price discount", vi: "giảm giá nửa giá (50%)" },
      { en: "half an hour", vi: "nửa tiếng đồng hồ (30 phút)" },
      { en: "meet somebody halfway", vi: "nhượng bộ, thỏa hiệp với ai đó" }
    ],
    idioms: [
      { en: "meet someone halfway", vi: "hai bên cùng nhượng bộ để đạt thỏa thuận" },
      { en: "not half bad", vi: "khá tốt, tốt hơn mong đợi" }
    ],
    toeicNote: "⚠️ Cấu trúc TOEIC Part 5: 'Half of the + Danh từ'. Động từ chia theo danh từ phía sau 'of': 'Half of the budget WAS spent' nhưng 'Half of the employees WERE present'. Động từ của 'half' là 'halve' (chia đôi).",
    examples: [
      { en: "Operating profits dropped by more than half during the economic downturn.", vi: "Lợi nhuận hoạt động đã giảm hơn một nửa trong giai đoạn kinh tế suy thoái." },
      { en: "The engineering team managed to halve the production cycle time this quarter.", vi: "Đội ngũ kỹ thuật đã rút ngắn một nửa thời gian chu kỳ sản xuất trong quý này." }
    ]
  },

  "call": {
    word: "call",
    phonetic: "/kɔːl/",
    partOfSpeech: "Verb & Noun",
    vi: "Gọi điện, kêu gọi, triệu tập (Động từ); cuộc gọi, yêu cầu (Danh từ)",
    definition: "To speak to somebody by telephone; to give a particular name to somebody/something.",
    examTag: "TOEIC / VSTEP Core Vocabulary",
    wordFamily: {
      noun: [
        { term: "call", vi: "cuộc điện thoại, tiếng gọi" },
        { term: "caller", vi: "người gọi điện thoại" }
      ],
      verb: [
        { term: "call", vi: "gọi điện thoại, triệu tập cuộc họp" },
        { term: "recall", vi: "thu hồi sản phẩm lỗi, nhớ lại" }
      ],
      adj: [
        { term: "callable", vi: "có thể thu hồi trước hạn (trái phiếu)" }
      ],
      adv: []
    },
    synonyms: ["telephone", "phone", "contact", "summon", "convene"],
    antonyms: ["ignore", "dismiss"],
    collocations: [
      { en: "return a phone call", vi: "gọi điện thoại lại cho ai" },
      { en: "call a meeting", vi: "triệu tập một cuộc họp khẩn" },
      { en: "call for action", vi: "kêu gọi hành động" },
      { en: "call off the event", vi: "hủy bỏ sự kiện" }
    ],
    idioms: [
      { en: "call it a day", vi: "kết thúc một ngày làm việc" },
      { en: "close call", vi: "tình huống thoát hiểm trong gang tấc" }
    ],
    toeicNote: "💡 Cụm 'call off' = cancel (hủy bỏ). 'Call on / upon' = kêu gọi, yêu cầu ai làm gì.",
    examples: [
      { en: "Please return Mr. Tanaka's phone call as soon as you arrive at the office.", vi: "Vui lòng gọi lại cho ông Tanaka ngay khi bạn tới văn phòng." },
      { en: "The director decided to call a special meeting to discuss the budget deficit.", vi: "Giám đốc đã quyết định triệu tập cuộc họp đặc biệt để thảo luận về thâm hụt ngân sách." }
    ]
  }
};

function isActualVietnameseText(text) {
  if (!text || typeof text !== 'string') return false;
  const s = text.trim();
  if (!s || s.length < 2) return false;
  if (/^\((chiefly|archaic|informal|formal|slang|british|us)\)/i.test(s)) return false;
  if (/^(an? |the |one of |to |having |relating to |characterized by |connected with )/i.test(s)) return false;
  const vnDiacritics = /[àáảãạăắằẵặâấầẫậđèéẻẽẹêếềễệìíỉĩịòóỏõọôốồỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵ]/i;
  return vnDiacritics.test(s);
}

function formatCleanPartOfSpeech(posList) {
  if (!posList || !posList.length) return 'General Vocabulary';
  const filtered = posList.filter(p => !['Preposition', 'Interjection', 'Article', 'Pronoun'].includes(p) || posList.length === 1);
  if (filtered.length === 1) return filtered[0];
  if (filtered.length === 2) return `${filtered[0]} & ${filtered[1]}`;
  return `${filtered.slice(0, -1).join(', ')} & ${filtered[filtered.length - 1]}`;
}

// =========================================================================
// EXPERT PHRASE BANK (TIER 3 EXPERT SYNTHESIS & PHRASAL VERBS)
// =========================================================================
const EXPERT_PHRASE_BANK = {
  "supreme leader": {
    query: "supreme leader",
    rootForm: "supreme leader",
    ipa: { us: "/suːˈpriːm ˈliːdər/", uk: "/suːˈpriːm ˈliːdər/" },
    pos: "compound noun",
    vietnameseMeaning: "Nhà lãnh đạo tối cao, nguyên thủ tối cao",
    definitions: [
      {
        en: "The highest ranking leader holding ultimate authority in a state or political body.",
        vi: "Nhà lãnh đạo có thứ bậc cao nhất, nắm giữ quyền lực tối cao trong một quốc gia hoặc tổ chức chính trị.",
        exampleEn: "The supreme leader delivered an address to the nation on state television.",
        exampleVi: "Nhà lãnh đạo tối cao đã phát biểu trước toàn dân trên đài truyền hình quốc gia."
      }
    ],
    wordFamily: { noun: "leader, leadership", verb: "lead", adjective: "supreme" },
    collocations: ["the supreme leader's decree", "meeting with the supreme leader"],
    examContext: "IELTS / VSTEP Academic & Political English"
  },
  "supreme leaders": {
    query: "supreme leaders",
    rootForm: "supreme leader",
    ipa: { us: "/suːˈpriːm ˈliːdərz/", uk: "/suːˈpriːm ˈliːdərz/" },
    pos: "compound noun",
    vietnameseMeaning: "Các nhà lãnh đạo tối cao (dạng số nhiều)",
    definitions: [
      {
        en: "Plural form of supreme leader: highest-ranking state or political leaders.",
        vi: "Dạng số nhiều của supreme leader: những người nắm quyền lãnh đạo cao nhất.",
        exampleEn: "Supreme leaders from across the region convened for the international summit.",
        exampleVi: "Các nhà lãnh đạo tối cao từ khắp khu vực đã tề tựu tham dự hội nghị thượng đỉnh quốc tế."
      }
    ],
    wordFamily: { noun: "leader, leadership", verb: "lead", adjective: "supreme" },
    collocations: ["summit of supreme leaders"],
    examContext: "IELTS / VSTEP Academic English"
  },
  "head of state meeting": {
    query: "head of state meeting",
    rootForm: "head of state meeting",
    ipa: { us: "/ˌhed əv ˈsteɪt ˈmiːtɪŋ/", uk: "/ˌhed əv ˈsteɪt ˈmiːtɪŋ/" },
    pos: "compound noun / phrase",
    vietnameseMeaning: "Cuộc họp thượng đỉnh nguyên thủ quốc gia, hội nghị cấp cao nguyên thủ",
    definitions: [
      {
        en: "A high-level summit or formal conference attended by national leaders and heads of state.",
        vi: "Hội nghị thượng đỉnh cấp cao có sự tham dự của các nhà lãnh đạo và nguyên thủ quốc gia.",
        exampleEn: "The upcoming head of state meeting will focus on regional security and economic cooperation.",
        exampleVi: "Cuộc họp nguyên thủ quốc gia sắp tới sẽ tập trung vào an ninh khu vực và hợp tác kinh tế."
      }
    ],
    wordFamily: { noun: "head, state, meeting", verb: "meet", adjective: "-" },
    collocations: ["convene a head of state meeting", "annual head of state meeting"],
    examContext: "Chủ đề Ngoại giao - Quan hệ quốc tế trong đề thi TOEIC / VSTEP"
  },
  "head of government": {
    query: "head of government",
    rootForm: "head of government",
    ipa: { us: "/ˌhed əv ˈɡʌvərnmənt/", uk: "/ˌhed əv ˈɡʌvərnmənt/" },
    pos: "compound noun",
    vietnameseMeaning: "Người đứng đầu chính phủ, thủ tướng (lãnh đạo nhánh hành pháp)",
    definitions: [
      {
        en: "The chief officer of the executive branch of a government, often bearing the title of prime minister.",
        vi: "Người đứng đầu nhánh hành pháp của chính phủ, thường giữ chức vụ thủ tướng.",
        exampleEn: "The head of government presided over the weekly cabinet meeting.",
        exampleVi: "Người đứng đầu chính phủ đã chủ trì phiên họp nội các hàng tuần."
      }
    ],
    wordFamily: { noun: "government", verb: "govern", adjective: "governmental" },
    collocations: ["powers of the head of government"],
    examContext: "Phân biệt với 'head of state' (nguyên thủ quốc gia)"
  },
  "head of state": {
    query: "head of state",
    rootForm: "head of state",
    ipa: { us: "/ˌhed əv ˈsteɪt/", uk: "/ˌhed əv ˈsteɪt/" },
    pos: "compound noun / phrase",
    vietnameseMeaning: "Người đứng đầu nhà nước, nguyên thủ quốc gia",
    definitions: [
      {
        en: "The official leader of a country, who represents it both domestically and internationally.",
        vi: "Nhà lãnh đạo chính thức của một quốc gia, đại diện cho quốc gia cả trong và ngoài nước.",
        exampleEn: "The head of state addressed the nation regarding international cooperation.",
        exampleVi: "Nguyên thủ quốc gia đã phát biểu trước toàn dân về hợp tác quốc tế."
      }
    ],
    wordFamily: {
      noun: "head, state",
      verb: "head (lãnh đạo)",
      adjective: "-"
    },
    collocations: ["meeting of heads of state", "council of heads of state", "visit of the head of state"],
    examContext: "Thường gặp trong TOEIC Part 7 / VSTEP Reading chủ đề Chính trị - Hợp tác quốc tế"
  },
  "heads of state": {
    query: "heads of state",
    rootForm: "head of state",
    ipa: { us: "/ˌhedz əv ˈsteɪt/", uk: "/ˌhedz əv ˈsteɪt/" },
    pos: "compound noun / phrase",
    vietnameseMeaning: "Các nguyên thủ quốc gia, những người đứng đầu nhà nước",
    definitions: [
      {
        en: "The official leaders of countries, who represent them both domestically and internationally.",
        vi: "Các nhà lãnh đạo chính thức của các quốc gia, đại diện cho quốc gia cả trong và ngoài nước.",
        exampleEn: "The heads of state met in Geneva to discuss the peace treaty.",
        exampleVi: "Các nguyên thủ quốc gia đã gặp nhau tại Geneva để thảo luận về hiệp ước hòa bình."
      }
    ],
    wordFamily: {
      noun: "head, state",
      verb: "head (lãnh đạo)",
      adjective: "-"
    },
    collocations: ["meeting of heads of state", "council of heads of state", "summit of heads of state"],
    examContext: "Thường gặp trong TOEIC Part 7 / VSTEP Reading chủ đề Chính trị - Hợp tác quốc tế"
  },
  "run out of": {
    query: "run out of",
    rootForm: "run out of",
    ipa: { us: "/rʌn aʊt əv/", uk: "/rʌn aʊt əv/" },
    pos: "phrasal verb",
    vietnameseMeaning: "Hết, cạn kiệt (thời gian, tiền bạc, tài nguyên, nguyên liệu)",
    definitions: [
      {
        en: "To finish, use, or sell all of something, so that there is none left.",
        vi: "Dùng hết sạch hoặc cạn kiệt một thứ gì đó, không còn lại gì.",
        exampleEn: "We are running out of time to complete the quarterly financial report.",
        exampleVi: "Chúng ta sắp hết thời gian để hoàn thành báo cáo tài chính quý."
      }
    ],
    wordFamily: {
      noun: "run-out",
      verb: "run out of",
      adjective: "-"
    },
    collocations: ["run out of time", "run out of money", "run out of stock", "run out of patience"],
    examContext: "Cụm phrasal verb kinh điển trong bài thi TOEIC Part 3, 4 (hội thoại công sở) & Part 5"
  },
  "running out of": {
    query: "running out of",
    rootForm: "run out of",
    ipa: { us: "/ˈrʌnɪŋ aʊt əv/", uk: "/ˈrʌnɪŋ aʊt əv/" },
    pos: "phrasal verb",
    vietnameseMeaning: "Đang cạn kiệt, đang hết dần (thì tiếp diễn)",
    definitions: [
      {
        en: "In the process of exhausting or finishing the available supply of something.",
        vi: "Đang trong tình trạng cạn kiệt hoặc sắp hết nguồn cung cấp.",
        exampleEn: "The department is running out of budget for new hardware supplies.",
        exampleVi: "Bộ phận đang cạn kiệt ngân sách dành cho việc mua sắm trang thiết bị phần cứng mới."
      }
    ],
    wordFamily: {
      noun: "run-out",
      verb: "run out of",
      adjective: "-"
    },
    collocations: ["running out of time", "running out of budget", "running out of options"],
    examContext: "Dạng tiếp diễn rất hay xuất hiện trong TOEIC Part 3 và Part 5"
  },
  "carry out": {
    query: "carry out",
    rootForm: "carry out",
    ipa: { us: "/ˈkæri aʊt/", uk: "/ˈkæri aʊt/" },
    pos: "phrasal verb",
    vietnameseMeaning: "Tiến hành, thực hiện, triển khai (kế hoạch, dự án, khảo sát, kiểm tra)",
    definitions: [
      {
        en: "To perform or complete a job, activity, survey, or plan.",
        vi: "Thực hiện hoặc hoàn tất một công việc, hoạt động, khảo sát hoặc kế hoạch.",
        exampleEn: "The engineering team will carry out safety inspections next week.",
        exampleVi: "Đội ngũ kỹ sư sẽ tiến hành kiểm tra an toàn vào tuần tới."
      }
    ],
    wordFamily: {
      noun: "-",
      verb: "carry out",
      adjective: "-"
    },
    collocations: ["carry out a survey", "carry out an inspection", "carry out market research", "carry out a project"],
    examContext: "Từ khóa ăn điểm then chốt trong TOEIC Part 5, 6 và 7"
  },
  "carried out": {
    query: "carried out",
    rootForm: "carry out",
    ipa: { us: "/ˈkærid aʊt/", uk: "/ˈkærid aʊt/" },
    pos: "phrasal verb",
    vietnameseMeaning: "Đã tiến hành, được thực hiện (dạng quá khứ / phân từ bị động)",
    definitions: [
      {
        en: "Past and past participle of carry out; having executed a plan or task.",
        vi: "Dạng quá khứ / bị động của 'carry out'; đã được tiến hành hoặc thực thi.",
        exampleEn: "The comprehensive survey was carried out across ten regional branches.",
        exampleVi: "Cuộc khảo sát toàn diện đã được tiến hành trên mười chi nhánh khu vực."
      }
    ],
    wordFamily: {
      noun: "-",
      verb: "carry out",
      adjective: "-"
    },
    collocations: ["be carried out by", "successfully carried out"],
    examContext: "Cấu trúc bị động 'be carried out' là dạng câu hỏi ngữ pháp kinh điển trong TOEIC Part 5"
  },
  "look forward to": {
    query: "look forward to",
    rootForm: "look forward to",
    ipa: { us: "/lʊk ˈfɔːrwərd tuː/", uk: "/lʊk ˈfɔːwəd tuː/" },
    pos: "phrasal verb",
    vietnameseMeaning: "Trông mong, háo hức chờ đợi (sau 'to' bắt buộc là V-ing hoặc Danh từ)",
    definitions: [
      {
        en: "To feel pleased and excited about something that is going to happen.",
        vi: "Cảm thấy hào hứng và trông đợi một điều gì đó sắp xảy ra.",
        exampleEn: "We look forward to receiving your constructive feedback on the proposal.",
        exampleVi: "Chúng tôi rất mong nhận được phản hồi đóng góp của bạn về bản đề xuất."
      }
    ],
    wordFamily: {
      noun: "-",
      verb: "look forward to",
      adjective: "-"
    },
    collocations: ["look forward to hearing from you", "look forward to working with you", "look forward to your reply"],
    examContext: "MẪU BẪY KINH ĐIỂN TOEIC: Bắt buộc dùng V-ing hoặc Noun sau 'to', cấm dùng V nguyên mẫu!"
  },
  "looking forward to": {
    query: "looking forward to",
    rootForm: "look forward to",
    ipa: { us: "/ˈlʊkɪŋ ˈfɔːrwərd tuː/", uk: "/ˈlʊkɪŋ ˈfɔːwəd tuː/" },
    pos: "phrasal verb",
    vietnameseMeaning: "Đang rất mong đợi, trông đợi (thì tiếp diễn)",
    definitions: [
      {
        en: "Expressing active anticipation for an upcoming event or communication.",
        vi: "Bày tỏ sự háo hức và tích cực đón chờ một sự kiện hoặc thư từ phản hồi sắp tới.",
        exampleEn: "I am looking forward to attending the international trade seminar tomorrow.",
        exampleVi: "Tôi đang rất trông đợi được tham dự hội thảo thương mại quốc tế vào ngày mai."
      }
    ],
    wordFamily: {
      noun: "-",
      verb: "look forward to",
      adjective: "-"
    },
    collocations: ["looking forward to meeting you", "looking forward to the opening ceremony"],
    examContext: "Câu kết thúc kinh điển trong email thương mại Part 7 TOEIC"
  },
  "in charge of": {
    query: "in charge of",
    rootForm: "in charge of",
    ipa: { us: "/ɪn tʃɑːrdʒ əv/", uk: "/ɪn tʃɑːdʒ əv/" },
    pos: "idiom / phrase",
    vietnameseMeaning: "Phụ trách, chịu trách nhiệm chính về (bộ phận, dự án, công việc)",
    definitions: [
      {
        en: "Having responsibility for or control of someone or something.",
        vi: "Nắm quyền điều hành hoặc chịu trách nhiệm về một việc hoặc nhóm người nào đó.",
        exampleEn: "Mr. Harrison is in charge of quality assurance for all manufacturing plants.",
        exampleVi: "Ông Harrison phụ trách đảm bảo chất lượng cho toàn bộ các nhà máy sản xuất."
      }
    ],
    wordFamily: {
      noun: "charge (trách nhiệm, tiền phí)",
      verb: "charge (giao nhiệm vụ, tính phí)",
      adjective: "-"
    },
    collocations: ["be in charge of", "put someone in charge of", "person in charge of"],
    examContext: "Thường xuyên xuất hiện trong TOEIC Part 5, Part 6 và email Part 7"
  },
  "take care of": {
    query: "take care of",
    rootForm: "take care of",
    ipa: { us: "/teɪk ker əv/", uk: "/teɪk keər əv/" },
    pos: "idiom / phrase",
    vietnameseMeaning: "Chăm sóc, giải quyết chu toàn (vấn đề, khách hàng, thủ tục)",
    definitions: [
      {
        en: "To deal with something or look after someone.",
        vi: "Xử lý, giải quyết thỏa đáng một vấn đề hoặc chăm sóc ai đó.",
        exampleEn: "Our customer service specialists will take care of your inquiry immediately.",
        exampleVi: "Các chuyên viên chăm sóc khách hàng của chúng tôi sẽ xử lý yêu cầu của bạn ngay lập tức."
      }
    ],
    wordFamily: {
      noun: "care",
      verb: "care",
      adjective: "careful, caring"
    },
    collocations: ["take good care of", "take care of the issue", "take care of customer needs"],
    examContext: "Xuất hiện phổ biến trong hội thoại công sở Part 3 và đoạn văn Part 7"
  },
  "point of view": {
    query: "point of view",
    rootForm: "point of view",
    ipa: { us: "/pɔɪnt əv vjuː/", uk: "/pɔɪnt əv vjuː/" },
    pos: "compound noun",
    vietnameseMeaning: "Quan điểm, góc nhìn, lập trường",
    definitions: [
      {
        en: "A particular attitude or way of considering a matter.",
        vi: "Một thái độ hoặc cách nhìn nhận cụ thể đối với một vấn đề.",
        exampleEn: "From an economic point of view, investing in renewable energy is highly profitable.",
        exampleVi: "Dưới góc nhìn kinh tế, việc đầu tư vào năng lượng tái tạo mang lại lợi nhuận rất cao."
      }
    ],
    wordFamily: {
      noun: "point, view",
      verb: "point (chỉ ra), view (xem xét)",
      adjective: "-"
    },
    collocations: ["from my point of view", "from an economic point of view", "different points of view"],
    examContext: "Cụm từ ghi điểm trong VSTEP Writing/Speaking & TOEIC Reading"
  },
  "cost of living": {
    query: "cost of living",
    rootForm: "cost of living",
    ipa: { us: "/kɔːst əv ˈlɪvɪŋ/", uk: "/kɒst əv ˈlɪvɪŋ/" },
    pos: "compound noun",
    vietnameseMeaning: "Chi phí sinh hoạt, giá cả sinh hoạt thường nhật",
    definitions: [
      {
        en: "The amount of money needed to sustain a certain standard of living.",
        vi: "Số tiền cần thiết để duy trì một mức sống và các nhu cầu cơ bản hàng ngày.",
        exampleEn: "The company offers a cost of living allowance for expatriate staff living in Tokyo.",
        exampleVi: "Công ty cung cấp phụ cấp chi phí sinh hoạt cho nhân viên làm việc tại Tokyo."
      }
    ],
    wordFamily: {
      noun: "cost, living",
      verb: "cost (tốn phí), live (sinh sống)",
      adjective: "-"
    },
    collocations: ["high cost of living", "cost of living allowance", "rising cost of living"],
    examContext: "Chủ đề quyền lợi nhân viên và chính sách đãi ngộ trong TOEIC Part 7"
  }
};

function createDictionaryService({
  dataDir,
  getCorsHeaders,
  parseJsonBody,
  DictionaryPreprocess,
  IPAHelper
}) {
  const DICT_CACHE_FILE = path.join(dataDir, 'dictionary_cache.json');
  const DICT_LEXICON_FILE = path.join(dataDir, 'dictionary_lexicon.json');
  const DICT_LEMMAS_FILE = path.join(dataDir, 'dictionary_lemmas.json');

  let dictionaryCache = {};
  let dictionaryLexicon = {};
  let dictionaryLemmas = {};

  try {
    if (fs.existsSync(DICT_CACHE_FILE)) {
      dictionaryCache = JSON.parse(fs.readFileSync(DICT_CACHE_FILE, 'utf8'));
    }
  } catch (e) {
    dictionaryCache = {};
  }

  try {
    if (fs.existsSync(DICT_LEXICON_FILE)) {
      dictionaryLexicon = JSON.parse(fs.readFileSync(DICT_LEXICON_FILE, 'utf8'));
    }
  } catch (e) {
    dictionaryLexicon = {};
  }

  try {
    if (fs.existsSync(DICT_LEMMAS_FILE)) {
      dictionaryLemmas = JSON.parse(fs.readFileSync(DICT_LEMMAS_FILE, 'utf8'));
    }
  } catch (e) {
    dictionaryLemmas = {};
  }

  function saveDictionaryCache() {
    try {
      fs.writeFileSync(DICT_CACHE_FILE, JSON.stringify(dictionaryCache, null, 2), 'utf8');
    } catch (e) {}
  }

  const datamuseResponseCache = new Map();
  const datamuseRateLimit = new Map();
  const dictionaryFreeResponseCache = new Map();
  const dictionaryFreeRateLimit = new Map();
  let dictionaryFreeRateLimitLastPruneMinute = 0;

  function formatTier3StandardEntry(rawQuery, item, prepInfo) {
    const rootForm = item.rootForm || prepInfo.lemma || prepInfo.segmented || rawQuery;
    const word = item.query || rawQuery;
    const genIpas = IPAHelper.getPhonetics(rootForm);
    const ipaUs = IPAHelper.sanitizeIpaString(item.ipa?.us, rootForm, 'US') || genIpas.us;
    const ipaUk = IPAHelper.sanitizeIpaString(item.ipa?.uk, rootForm, 'UK') || genIpas.uk || ipaUs;
    const pos = item.pos || 'Compound Phrase';
    const vi = item.vietnameseMeaning || item.vi || 'Thuật ngữ tiếng Anh';
    const definitions = Array.isArray(item.definitions) && item.definitions.length > 0 ? item.definitions : [
      {
        en: item.definition || `Essential English term: "${rootForm}".`,
        vi: vi,
        exampleEn: item.examples?.[0]?.en || `Understanding the term "${rootForm}" is beneficial for English proficiency.`,
        exampleVi: item.examples?.[0]?.vi || `Hiểu rõ thuật ngữ "${rootForm}" sẽ hữu ích cho khả năng sử dụng tiếng Anh.`
      }
    ];

    return {
      query: word,
      rootForm: rootForm,
      ipa: { us: ipaUs, uk: ipaUk },
      audio: {
        us: item.audio?.us || '',
        uk: item.audio?.uk || ''
      },
      pos: pos,
      vietnameseMeaning: vi,
      definitions: definitions,
      wordFamily: item.wordFamily || { noun: '-', verb: '-', adjective: '-' },
      collocations: (item.collocations || []).map(c => {
        if (typeof c === 'string') {
          return { phrase: c, en: c, vi: `Cụm diễn đạt: "${c}"` };
        }
        return c;
      }),
      examContext: item.examContext || 'TOEIC / VSTEP Core Vocabulary',

      // Compatibility fields
      headword: rootForm,
      lemma: rootForm,
      word: rootForm,
      phonetic: ipaUs,
      partOfSpeech: pos,
      vi: vi,
      definition: definitions[0]?.en || '',
      senses: definitions.map(d => ({
        pos: pos,
        defEn: d.en,
        meaningVi: d.vi,
        level: 'B2-C1',
        examples: [{ en: d.exampleEn, vi: d.exampleVi }]
      })),
      examples: definitions.map(d => ({ en: d.exampleEn, vi: d.exampleVi })),
      lists: [item.examContext || 'TOEIC / VSTEP Core Vocabulary'],
      examTag: item.examContext || 'TOEIC / VSTEP Core Vocabulary',
      toeicNote: item.examContext || '',
      sources: [
        { name: 'AI Dynamic Lexicographer / Open Vocabulary', license: 'Creative Commons / AI Enhanced', url: 'https://noblefranklin.edu.vn' }
      ],
      flags: {
        exactMatch: true,
        isAiGenerated: true,
        isSegmented: !!prepInfo.isSegmented,
        isLemmaRedirect: !!prepInfo.isLemma,
        machineTranslated: false,
        incomplete: false
      },
      matchedForm: prepInfo.note || '',
      searchedQuery: rawQuery,
      segmentedWord: prepInfo.segmented
    };
  }

  function synthesizeLinguisticCompoundEntry(rawWord, prepInfo, callback) {
    const target = prepInfo.canonicalQuery || prepInfo.segmented || prepInfo.cleaned;
    const tokens = target.split(' ');

    // Nếu là từ đơn lẻ mà FreeDict API không tìm thấy -> đây là lỗi chính tả (typo) hoặc từ không có thật, trả null để kích hoạt Did-You-Mean
    if (tokens.length <= 1) {
      return callback(null, null);
    }

    // Nếu là chuỗi không có nguyên âm hoặc không hợp lệ
    const hasVowels = /[aeiouy]/i.test(target);
    if (!hasVowels) {
      return callback(null, null);
    }

    // Tra nghĩa Việt qua MyMemory
    const myMemoryUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(target)}&langpair=en|vi`;
    fetchHttpsJson(myMemoryUrl, (transErr, transJson) => {
      let viTranslation = '';
      if (transJson && transJson.responseData && transJson.responseData.translatedText) {
        const candidate = transJson.responseData.translatedText.trim();
        if (candidate.toLowerCase() !== target.toLowerCase() && isActualVietnameseText(candidate)) {
          viTranslation = candidate;
        }
      }
      if (!viTranslation) {
        viTranslation = `Thuật ngữ / Cụm từ: "${target}"`;
      }

      let pos = 'compound noun / phrase';
      if (tokens.length > 1 && ['out', 'up', 'down', 'off', 'in', 'on', 'away', 'back'].includes(tokens[1])) {
        pos = 'phrasal verb';
      } else if (tokens.length >= 3 && ['of', 'in', 'at', 'for'].includes(tokens[1])) {
        pos = 'compound noun / phrase';
      }

      const genIpas = IPAHelper.getPhonetics(target);
      const synthesizedItem = {
        query: rawWord,
        rootForm: target,
        ipa: { us: genIpas.us, uk: genIpas.uk },
        audio: {
          us: '',
          uk: ''
        },
        pos: pos,
        vietnameseMeaning: viTranslation,
        definitions: [
          {
            en: `An essential English phrase or compound expression: "${target}".`,
            vi: viTranslation,
            exampleEn: `Proper usage of "${target}" is highly valued in professional English environments.`,
            exampleVi: `Sử dụng đúng cách cụm từ "${target}" được đánh giá cao trong môi trường làm việc tiếng Anh chuyên nghiệp.`
          }
        ],
        wordFamily: {
          noun: tokens[0] || target,
          verb: tokens.length > 1 ? tokens[0] : '-',
          adjective: '-'
        },
        collocations: [
          `common usage of ${target}`,
          `standard expression with ${target}`
        ],
        examContext: `Cụm từ thông dụng trong các phần đọc hiểu và giao tiếp bài thi TOEIC / VSTEP`
      };

      const formatted = formatTier3StandardEntry(rawWord, synthesizedItem, prepInfo);
      callback(null, formatted);
    });
  }

  function generateAITier3DictionaryEntry(rawWord, prepInfo, callback) {
    const cleanKey = prepInfo.cleaned;
    const canonicalKey = prepInfo.canonicalQuery;
    const segmentedKey = prepInfo.segmented;

    // 1. Kiểm tra ngân hàng cụm từ chuyên gia EXPERT_PHRASE_BANK trước tiên (0ms, 100% chuẩn xác)
    const candidate = EXPERT_PHRASE_BANK[cleanKey] ||
                      EXPERT_PHRASE_BANK[canonicalKey] ||
                      EXPERT_PHRASE_BANK[segmentedKey];
    if (candidate) {
      const formatted = formatTier3StandardEntry(rawWord, candidate, prepInfo);
      return callback(null, formatted);
    }

    // 2. Nếu có GEMINI_API_KEY hoặc OPENAI_API_KEY: Gọi AI sinh cấu trúc chuẩn
    const geminiKey = process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY;
    if (geminiKey) {
      const targetQuery = canonicalKey || segmentedKey || cleanKey;
      const promptText = `You are an expert English-Vietnamese lexicographer. Provide a comprehensive dictionary entry for "${targetQuery}".
Respond ONLY with a single valid JSON object strictly matching this schema with NO markdown and NO extra text:
{
  "query": "${rawWord}",
  "rootForm": "${canonicalKey || targetQuery}",
  "ipa": { "us": "/.../", "uk": "/.../" },
  "pos": "compound noun / phrasal verb / etc",
  "vietnameseMeaning": "Nghĩa tiếng Việt chuẩn xác",
  "definitions": [
    {
      "en": "English definition",
      "vi": "Nghĩa tiếng Việt của định nghĩa này",
      "exampleEn": "Natural English sentence",
      "exampleVi": "Bản dịch tiếng Việt của câu ví dụ"
    }
  ],
  "wordFamily": {
    "noun": "...",
    "verb": "...",
    "adjective": "..."
  },
  "collocations": ["phrase 1", "phrase 2"],
  "examContext": "Ghi chú ngữ cảnh đề thi TOEIC / VSTEP"
}`;

      const postData = JSON.stringify({
        contents: [{ parts: [{ text: promptText }] }],
        generationConfig: {
          temperature: 0.2,
          responseMimeType: "application/json"
        }
      });

      const req = https.request({
        hostname: 'generativelanguage.googleapis.com',
        path: `/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey}`,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(postData)
        },
        timeout: 6500
      }, res => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
          try {
            const parsed = JSON.parse(data);
            let text = parsed?.candidates?.[0]?.content?.parts?.[0]?.text;
            if (text) {
              text = text.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/```$/i, '').trim();
              const aiJson = JSON.parse(text);
              if (aiJson && (aiJson.vietnameseMeaning || (aiJson.definitions && aiJson.definitions.length))) {
                const formatted = formatTier3StandardEntry(rawWord, aiJson, prepInfo);
                return callback(null, formatted);
              }
            }
          } catch(e) {}
          synthesizeLinguisticCompoundEntry(rawWord, prepInfo, callback);
        });
      });

      req.on('error', () => synthesizeLinguisticCompoundEntry(rawWord, prepInfo, callback));
      req.on('timeout', () => {
        req.destroy();
        synthesizeLinguisticCompoundEntry(rawWord, prepInfo, callback);
      });
      req.write(postData);
      req.end();
      return;
    }

    // 3. Fallback: Tổng hợp ngôn ngữ học tự động (Linguistic Synthesis)
    synthesizeLinguisticCompoundEntry(rawWord, prepInfo, callback);
  }

  function handleDictionaryLookup(rawWord, callback) {
    const word = String(rawWord || '').trim();
    if (!word) {
      return callback({ success: false, error: 'Vui lòng cung cấp từ hoặc cụm từ cần tra cứu!' });
    }

    // Chạy Pipeline Chuẩn hoá & Tiền xử lý Từ khóa (Input Normalization Pipeline)
    const prep = DictionaryPreprocess.processInput(word);
    const cleanKey = prep.cleaned;
    const canonicalKey = prep.canonicalQuery;
    const segmentedKey = prep.segmented;

    // 0. Kiểm tra tra cứu ngược nếu từ khóa là tiếng Việt
    if (isActualVietnameseText(cleanKey)) {
      const matches = [];
      for (const [k, v] of Object.entries(dictionaryLexicon)) {
        const viText = (v.senses?.[0]?.meaningVi || v.vi || '').toLowerCase();
        if (viText.includes(cleanKey)) {
          matches.push(v);
          if (matches.length >= 6) break;
        }
      }
      if (matches.length > 0) {
        return callback({
          success: true,
          isReverseLookup: true,
          query: word,
          results: matches
        });
      }
    }

    // =========================================================================
    // TIER 1: LOCAL DB & CACHE (Lexicon, Lemmas, Core, Cache, Expert Phrase Bank)
    // =========================================================================

    // 1.1 Kiểm tra EXPERT_PHRASE_BANK trước tiên (hỗ trợ cụm từ phức hợp: heads of state, run out of)
    const phraseMatch = EXPERT_PHRASE_BANK[cleanKey] ||
                        EXPERT_PHRASE_BANK[canonicalKey] ||
                        EXPERT_PHRASE_BANK[segmentedKey];
    if (phraseMatch) {
      const entry = formatTier3StandardEntry(word, phraseMatch, prep);
      dictionaryCache[cleanKey] = entry;
      if (canonicalKey !== cleanKey) dictionaryCache[canonicalKey] = entry;
      saveDictionaryCache();
      return callback({ success: true, fromTier1: true, data: entry });
    }

    // 1.2 Kiểm tra trong dictionaryLexicon (từ gốc hoặc dạng canonical)
    const lexKey = dictionaryLexicon[cleanKey] ? cleanKey : (dictionaryLexicon[canonicalKey] ? canonicalKey : (dictionaryLexicon[segmentedKey] ? segmentedKey : null));
    if (lexKey) {
      const entry = JSON.parse(JSON.stringify(dictionaryLexicon[lexKey]));
      entry.flags = entry.flags || {};
      if (prep.isSegmented) {
        entry.flags.isSegmented = true;
        entry.segmentedWord = prep.segmented;
      }
      if (prep.isLemma) {
        entry.flags.isLemmaRedirect = true;
        entry.matchedForm = prep.note;
      }
      entry.searchedQuery = word;
      return callback({ success: true, fromTier1: true, fromLexicon: true, data: entry });
    }

    // 1.3 Kiểm tra trong Lemmatizer (từ bất quy tắc: went -> go, children -> child, better -> good)
    if (dictionaryLemmas[cleanKey]) {
      const lem = dictionaryLemmas[cleanKey];
      const targetLemma = lem.lemma.toLowerCase();
      if (dictionaryLexicon[targetLemma]) {
        const entry = JSON.parse(JSON.stringify(dictionaryLexicon[targetLemma]));
        entry.flags = entry.flags || {};
        entry.flags.isLemmaRedirect = true;
        entry.matchedForm = lem.vi || lem.form;
        entry.searchedQuery = word;
        return callback({ success: true, fromTier1: true, fromLemmas: true, data: entry });
      }
    }

    // 1.4 Kiểm tra kho từ điển chuẩn CORE_VI_LEXICON
    const coreKey = CORE_VI_LEXICON[cleanKey] ? cleanKey : (CORE_VI_LEXICON[canonicalKey] ? canonicalKey : null);
    if (coreKey) {
      const entry = JSON.parse(JSON.stringify(CORE_VI_LEXICON[coreKey]));
      entry.headword = entry.headword || entry.word || cleanKey;
      entry.mainMeaning = entry.mainMeaning || entry.vi || entry.vietnameseMeaning || entry.definition;
      entry.isBasicOffline = true;
      if (prep.isSegmented) {
        entry.flags = entry.flags || {};
        entry.flags.isSegmented = true;
        entry.segmentedWord = prep.segmented;
      }
      if (prep.isLemma) {
        entry.flags = entry.flags || {};
        entry.flags.isLemmaRedirect = true;
        entry.matchedForm = prep.note;
      }
      entry.searchedQuery = word;
      dictionaryCache[cleanKey] = entry;
      saveDictionaryCache();
      return callback({ success: true, fromTier1: true, fromCore: true, data: entry });
    }

    // 1.5 Kiểm tra bộ đệm Cache cục bộ
    const cachedEntry = dictionaryCache[cleanKey] || dictionaryCache[canonicalKey];
    if (cachedEntry && isActualVietnameseText(cachedEntry.vi || cachedEntry.vietnameseMeaning)) {
      const entry = JSON.parse(JSON.stringify(cachedEntry));
      if (prep.isSegmented) {
        entry.flags = entry.flags || {};
        entry.flags.isSegmented = true;
        entry.segmentedWord = prep.segmented;
      }
      if (prep.isLemma) {
        entry.flags = entry.flags || {};
        entry.flags.isLemmaRedirect = true;
        entry.matchedForm = prep.note;
      }
      entry.searchedQuery = word;
      const termWord = entry.headword || entry.word || cleanKey;
      if (entry.ipa) {
        entry.ipa.us = IPAHelper.sanitizeIpaString(entry.ipa.us, termWord, 'US');
        entry.ipa.uk = IPAHelper.sanitizeIpaString(entry.ipa.uk, termWord, 'UK') || entry.ipa.us;
        entry.phonetic = entry.ipa.us;
      } else {
        entry.ipa = IPAHelper.getPhonetics(termWord);
        entry.phonetic = entry.ipa.us;
      }
      if (!entry.audio) {
        entry.audio = {
          us: '',
          uk: ''
        };
      }
      return callback({ success: true, fromTier1: true, fromCache: true, data: entry });
    }

    // =========================================================================
    // TIER 2: EXTERNAL FREE DICTIONARY API (api.dictionaryapi.dev)
    // =========================================================================
    const queryToFetch = canonicalKey || cleanKey;
    // Free Dictionary API chỉ hỗ trợ từ đơn lẻ
    if (!queryToFetch.includes(' ')) {
      const freeDictUrl = `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(queryToFetch)}`;
      fetchHttpsJson(freeDictUrl, (dictErr, dictJson, statusCode) => {
        if (statusCode === 200 && Array.isArray(dictJson) && dictJson.length > 0) {
          // Tra tiếp nghĩa Việt qua MyMemory
          const myMemoryUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(queryToFetch)}&langpair=en|vi`;
          fetchHttpsJson(myMemoryUrl, (transErr, transJson) => {
            let viTranslation = '';
            if (transJson && transJson.responseData && transJson.responseData.translatedText) {
              const candidate = transJson.responseData.translatedText.trim();
              if (candidate.toLowerCase() !== queryToFetch && isActualVietnameseText(candidate)) {
                viTranslation = candidate;
              }
            }

            let phonetic = `/ˈ${queryToFetch}/`;
            let partOfSpeech = 'General Vocabulary';
            let definition = `An essential English term in academic and professional communication.`;
            let synonyms = [];
            let antonyms = [];
            let examples = [];
            const wordFamily = { noun: [], verb: [], adj: [], adv: [] };

            const item = dictJson[0];
            let audioUs = '';
            let audioUk = '';
            let ipaUs = '';
            let ipaUk = '';

            if (item.phonetic) {
              phonetic = item.phonetic;
              ipaUs = item.phonetic;
            }
            if (Array.isArray(item.phonetics)) {
              for (const ph of item.phonetics) {
                const aUrl = ph.audio || '';
                if (aUrl) {
                  if (aUrl.includes('-us.mp3') || aUrl.includes('/us/') || aUrl.includes('us_pron')) {
                    if (!audioUs) audioUs = aUrl;
                  } else if (aUrl.includes('-uk.mp3') || aUrl.includes('/uk/') || aUrl.includes('uk_pron')) {
                    if (!audioUk) audioUk = aUrl;
                  } else if (!audioUs) {
                    audioUs = aUrl;
                  }
                }
                if (ph.text) {
                  if (aUrl.includes('-uk.mp3') || aUrl.includes('uk_pron')) {
                    ipaUk = ph.text;
                  } else if (aUrl.includes('-us.mp3') || aUrl.includes('us_pron')) {
                    ipaUs = ph.text;
                  } else if (!ipaUs) {
                    ipaUs = ph.text;
                  }
                }
              }
            }

            const fallbackIpa = IPAHelper.getPhonetics(queryToFetch);
            ipaUs = IPAHelper.sanitizeIpaString(ipaUs, queryToFetch, 'US') || fallbackIpa.us;
            ipaUk = IPAHelper.sanitizeIpaString(ipaUk, queryToFetch, 'UK') || fallbackIpa.uk || ipaUs;
            phonetic = ipaUs;

            if (Array.isArray(item.meanings) && item.meanings.length > 0) {
              const posList = [...new Set(item.meanings.map(m => m.partOfSpeech.charAt(0).toUpperCase() + m.partOfSpeech.slice(1)))];
              partOfSpeech = formatCleanPartOfSpeech(posList);

              if (item.meanings[0].definitions && item.meanings[0].definitions[0]) {
                definition = item.meanings[0].definitions[0].definition || definition;
              }

              item.meanings.forEach(m => {
                const p = m.partOfSpeech.toLowerCase();
                const firstDef = m.definitions && m.definitions[0] ? m.definitions[0].definition : '';
                if (m.definitions && m.definitions[0] && m.definitions[0].example) {
                  examples.push({
                    en: m.definitions[0].example,
                    vi: `Ví dụ: "${m.definitions[0].example}"`
                  });
                }
                if (Array.isArray(m.synonyms)) synonyms.push(...m.synonyms);
                if (Array.isArray(m.antonyms)) antonyms.push(...m.antonyms);

                const safeMeaningVi = viTranslation || (firstDef && isActualVietnameseText(firstDef) ? firstDef : `dạng ${p} của "${queryToFetch}"`);
                if (p.includes('noun') && !wordFamily.noun.some(x => x.term === queryToFetch)) {
                  wordFamily.noun.push({ term: queryToFetch, vi: safeMeaningVi });
                } else if (p.includes('verb') && !wordFamily.verb.some(x => x.term === queryToFetch)) {
                  wordFamily.verb.push({ term: queryToFetch, vi: safeMeaningVi });
                } else if ((p.includes('adj') || p.includes('adjective')) && !wordFamily.adj.some(x => x.term === queryToFetch)) {
                  wordFamily.adj.push({ term: queryToFetch, vi: safeMeaningVi });
                } else if ((p.includes('adv') || p.includes('adverb')) && !wordFamily.adv.some(x => x.term === queryToFetch)) {
                  wordFamily.adv.push({ term: queryToFetch, vi: safeMeaningVi });
                }
              });
            }

            let finalVi = viTranslation;
            if (!finalVi || !isActualVietnameseText(finalVi)) {
              // Nếu MyMemory không có bản dịch tiếng Việt chuẩn, chuyển sang Tier 3 AI / Tổng hợp ngôn ngữ học chuẩn xác
              return executeTier3Fallback();
            }

            synonyms = [...new Set(synonyms)].slice(0, 8);
            antonyms = [...new Set(antonyms)].slice(0, 6);
            if (examples.length === 0) {
              examples.push({
                en: `Understanding the usage of "${queryToFetch}" is essential for TOEIC and VSTEP test-takers.`,
                vi: `Hiểu rõ cách dùng của "${queryToFetch}" là điều hữu ích cho thí sinh thi TOEIC và VSTEP.`
              });
            }

            const entry = {
              headword: queryToFetch,
              lemma: queryToFetch,
              word: word,
              phonetic: phonetic,
              ipa: { us: ipaUs, uk: ipaUk },
              audio: { us: audioUs, uk: audioUk },
              partOfSpeech: partOfSpeech,
              vi: finalVi,
              definition: definition,
              senses: [
                {
                  pos: partOfSpeech,
                  defEn: definition,
                  meaningVi: finalVi,
                  level: 'B1-B2',
                  examples: examples.slice(0, 3)
                }
              ],
              examTag: 'TOEIC / VSTEP Core Vocabulary',
              lists: ['TOEIC / VSTEP Core Vocabulary'],
              wordFamily: wordFamily,
              synonyms: synonyms,
              antonyms: antonyms,
              collocations: [
                { phrase: `common use of ${queryToFetch}`, vi: `cách sử dụng thông dụng của ${queryToFetch}` },
                { phrase: `key ${queryToFetch} factor`, vi: `yếu tố ${queryToFetch} then chốt` }
              ],
              idioms: [],
              toeicNote: `💡 Mẹo làm bài: Xác định rõ từ loại của "${queryToFetch}" dựa trên từ đứng trước và sau trong câu!`,
              examples: examples.slice(0, 3),
              sources: [
                { name: 'Free Dictionary API / Wiktionary', license: 'CC BY-SA 3.0', url: 'https://dictionaryapi.dev' },
                { name: 'MyMemory Translation', license: 'Public translation memory', url: 'https://mymemory.translated.net' }
              ],
              flags: {
                exactMatch: true,
                machineTranslated: true,
                incomplete: false,
                isSegmented: !!prep.isSegmented,
                isLemmaRedirect: !!prep.isLemma
              },
              matchedForm: prep.note || '',
              searchedQuery: word,
              segmentedWord: prep.segmented
            };

            dictionaryCache[cleanKey] = entry;
            if (canonicalKey !== cleanKey) dictionaryCache[canonicalKey] = entry;
            saveDictionaryCache();
            return callback({ success: true, fromTier2: true, fromApi: true, data: entry });
          });
          return;
        }

        // Tier 2 thất bại -> Chuyển sang Tier 3 AI Dynamic Generation
        executeTier3Fallback(statusCode === 404 ? null : dictErr);
      });
      return;
    }

    // Với cụm từ có dấu cách: Chuyển thẳng sang Tier 3 AI
    executeTier3Fallback(null);

    function executeTier3Fallback(networkIssue) {
      generateAITier3DictionaryEntry(word, prep, (err, aiEntry) => {
        if (aiEntry) {
          dictionaryCache[cleanKey] = aiEntry;
          if (canonicalKey !== cleanKey) dictionaryCache[canonicalKey] = aiEntry;
          saveDictionaryCache();
          return callback({ success: true, fromTier3: true, data: aiEntry });
        }

        const isNetError = !!(networkIssue || (err && (err.code || err.message)));
        const suggestions = DictionaryPreprocess.findFuzzySuggestions(cleanKey);
        return callback({
          success: false,
          notFound: !isNetError,
          networkError: isNetError,
          query: word,
          suggestions: suggestions,
          message: isNetError
            ? `Không thể kết nối đến máy chủ tra cứu trực tuyến. Vui lòng kiểm tra kết nối mạng và thử lại.`
            : `Không tìm thấy từ hoặc cụm từ "${word}" trong từ điển.`
        });
      });
    }
  }

  async function handleFreeDictionaryProxy(req, res, queryParams) {
    if (req.method !== 'GET') {
      res.writeHead(405, { 'Content-Type': 'application/json; charset=UTF-8', 'Allow': 'GET', ...getCorsHeaders(req) });
      res.end(JSON.stringify({ success: false, error: 'Method not allowed' }));
      return;
    }

    let invalid = false;
    for (const [key, value] of queryParams.entries()) {
      if (key !== 'word' || typeof value !== 'string' || value.length > 64 || /[\u0000-\u001f\u007f]/.test(value)) {
        invalid = true;
        break;
      }
    }
    const rawWord = (queryParams.get('word') || '').trim();
    const word = rawWord.toLowerCase();
    if (invalid || !word || word.length > 60 || !/^[a-z]+(?:[-'][a-z]+)*$/.test(word)) {
      res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
      res.end(JSON.stringify({ success: false, error: 'Invalid English dictionary word' }));
      return;
    }

    const cached = dictionaryFreeResponseCache.get(word);
    if (cached && cached.expiresAt > Date.now()) {
      res.writeHead(cached.status, {
        'Content-Type': 'application/json; charset=UTF-8',
        'Cache-Control': cached.status === 200 ? 'public, max-age=3600, stale-while-revalidate=21600' : 'public, max-age=300',
        ...getCorsHeaders(req)
      });
      res.end(cached.body);
      return;
    }

    const clientIp = String(req.socket?.remoteAddress || 'unknown');
    const minute = Math.floor(Date.now() / 60000);
    if (minute > dictionaryFreeRateLimitLastPruneMinute) {
      dictionaryFreeRateLimitLastPruneMinute = minute;
      for (const [ip, entry] of dictionaryFreeRateLimit) {
        if (entry.minute < minute) dictionaryFreeRateLimit.delete(ip);
      }
    }
    if (!dictionaryFreeRateLimit.has(clientIp) && dictionaryFreeRateLimit.size >= 5000) {
      const oldestIp = dictionaryFreeRateLimit.keys().next().value;
      if (oldestIp !== undefined) dictionaryFreeRateLimit.delete(oldestIp);
    }
    const currentLimit = dictionaryFreeRateLimit.get(clientIp);
    const count = currentLimit && currentLimit.minute === minute ? currentLimit.count + 1 : 1;
    dictionaryFreeRateLimit.set(clientIp, { minute, count });
    if (count > 90) {
      res.writeHead(429, { 'Content-Type': 'application/json; charset=UTF-8', 'Retry-After': '60', ...getCorsHeaders(req) });
      res.end(JSON.stringify({ success: false, error: 'Dictionary lookup rate limit exceeded' }));
      return;
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    try {
      const upstream = await fetch('https://api.dictionaryapi.dev/api/v2/entries/en/' + encodeURIComponent(word), {
        method: 'GET',
        headers: { 'Accept': 'application/json' },
        signal: controller.signal
      });
      const bodyText = await upstream.text();
      if (bodyText.length > 256 * 1024) throw new Error('Dictionary response too large');
      let parsed;
      try { parsed = JSON.parse(bodyText); }
      catch (e) { throw new Error('Invalid dictionary upstream JSON'); }
      if (upstream.ok && (!Array.isArray(parsed) || parsed.length > 20)) throw new Error('Unexpected dictionary response shape');
      const body = JSON.stringify(parsed);
      const cacheTtl = upstream.status === 200 ? 12 * 60 * 60 * 1000 : upstream.status === 404 ? 5 * 60 * 1000 : 0;
      if (cacheTtl) {
        if (dictionaryFreeResponseCache.size > 1500) {
          const firstKey = dictionaryFreeResponseCache.keys().next().value;
          if (firstKey) dictionaryFreeResponseCache.delete(firstKey);
        }
        dictionaryFreeResponseCache.set(word, { status: upstream.status, body, expiresAt: Date.now() + cacheTtl });
      }
      res.writeHead(upstream.status, {
        'Content-Type': 'application/json; charset=UTF-8',
        'Cache-Control': upstream.status === 200 ? 'public, max-age=3600, stale-while-revalidate=21600' : 'public, max-age=300',
        ...getCorsHeaders(req)
      });
      res.end(body);
    } catch (err) {
      const status = err.name === 'AbortError' ? 504 : 502;
      res.writeHead(status, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
      res.end(JSON.stringify({ success: false, error: 'Dictionary service temporarily unavailable' }));
    } finally {
      clearTimeout(timeout);
    }
  }

  async function handleDatamuseProxy(req, res, reqPath, queryParams) {
    if (req.method !== 'GET') {
      res.writeHead(405, { 'Content-Type': 'application/json; charset=UTF-8', 'Allow': 'GET', ...getCorsHeaders(req) });
      res.end(JSON.stringify({ success: false, error: 'Method not allowed' }));
      return;
    }

    const endpoint = reqPath.endsWith('/words') ? '/words' : '/sug';
    const allowedParams = endpoint === '/words'
      ? new Set(['ml', 'sp', 'rel_syn', 'rel_ant', 'rel_trg', 'rel_gen', 'rel_jja', 'rel_jjb', 'rel_bga', 'rel_bgb', 'md', 'max'])
      : new Set(['s', 'max']);
    const upstreamParams = new URLSearchParams();
    let invalid = false;

    for (const [key, value] of queryParams.entries()) {
      if (!allowedParams.has(key) || upstreamParams.has(key) || typeof value !== 'string' ||
          value.length > 120 || /[\u0000-\u001f\u007f]/.test(value)) {
        invalid = true;
        break;
      }
      upstreamParams.set(key, value.trim());
    }

    const term = endpoint === '/words'
      ? (upstreamParams.get('ml') || upstreamParams.get('sp') || '')
      : (upstreamParams.get('s') || '');
    const maxRaw = upstreamParams.get('max');
    const maxValue = maxRaw === null ? (endpoint === '/words' ? 100 : 10) : Number(maxRaw);
    if (!term || !Number.isInteger(maxValue) || maxValue < 1 || maxValue > (endpoint === '/words' ? 250 : 20)) {
      invalid = true;
    }
    const md = upstreamParams.get('md');
    if (md && !/^[a-z]{1,6}$/i.test(md)) invalid = true;

    if (invalid) {
      res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
      res.end(JSON.stringify({ success: false, error: 'Invalid Datamuse query' }));
      return;
    }

    upstreamParams.set('max', String(maxValue));
    const cacheKey = endpoint + '?' + upstreamParams.toString();
    const cached = datamuseResponseCache.get(cacheKey);
    if (cached && cached.expiresAt > Date.now()) {
      res.writeHead(200, {
        'Content-Type': 'application/json; charset=UTF-8',
        'Cache-Control': 'public, max-age=300, stale-while-revalidate=600',
        ...getCorsHeaders(req)
      });
      res.end(cached.body);
      return;
    }

    const clientIp = String(req.socket?.remoteAddress || 'unknown');
    const minute = Math.floor(Date.now() / 60000);
    const currentLimit = datamuseRateLimit.get(clientIp);
    const count = currentLimit && currentLimit.minute === minute ? currentLimit.count + 1 : 1;
    datamuseRateLimit.set(clientIp, { minute, count });
    if (count > 120) {
      res.writeHead(429, { 'Content-Type': 'application/json; charset=UTF-8', 'Retry-After': '60', ...getCorsHeaders(req) });
      res.end(JSON.stringify({ success: false, error: 'Rate limit exceeded' }));
      return;
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);
    try {
      const upstream = await fetch('https://api.datamuse.com' + endpoint + '?' + upstreamParams.toString(), {
        method: 'GET',
        headers: { 'Accept': 'application/json' },
        signal: controller.signal
      });
      const bodyText = await upstream.text();
      if (!upstream.ok) {
        res.writeHead(upstream.status, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
        res.end(JSON.stringify({ success: false, error: 'Datamuse upstream error' }));
        return;
      }
      let parsed;
      try { parsed = JSON.parse(bodyText); } catch (e) { throw new Error('Invalid upstream JSON'); }
      if (!Array.isArray(parsed) || parsed.length > maxValue) throw new Error('Unexpected upstream response');
      const body = JSON.stringify(parsed);
      if (datamuseResponseCache.size > 1000) {
        const firstKey = datamuseResponseCache.keys().next().value;
        if (firstKey) datamuseResponseCache.delete(firstKey);
      }
      datamuseResponseCache.set(cacheKey, { body, expiresAt: Date.now() + 10 * 60 * 1000 });
      res.writeHead(200, {
        'Content-Type': 'application/json; charset=UTF-8',
        'Cache-Control': 'public, max-age=300, stale-while-revalidate=600',
        ...getCorsHeaders(req)
      });
      res.end(body);
    } catch (err) {
      const status = err.name === 'AbortError' ? 504 : 502;
      res.writeHead(status, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
      res.end(JSON.stringify({ success: false, error: 'Datamuse temporarily unavailable' }));
    } finally {
      clearTimeout(timeout);
    }
  }

  function handleRoutes(req, res, reqPath, queryParams) {
    if (reqPath === '/api/dictionary/free') {
      handleFreeDictionaryProxy(req, res, queryParams).catch(() => {});
      return true;
    }

    if (reqPath === '/api/datamuse/words' || reqPath === '/api/datamuse/sug') {
      handleDatamuseProxy(req, res, reqPath, queryParams).catch(() => {});
      return true;
    }

    if (reqPath === '/api/dictionary/lookup' && req.method === 'GET') {
      const rawWord = queryParams.get('word') || '';
      handleDictionaryLookup(rawWord, (lookupResult) => {
        res.writeHead(200, {
          'Content-Type': 'application/json; charset=UTF-8',
          ...getCorsHeaders(req)
        });
        res.end(JSON.stringify(lookupResult));
      });
      return true;
    }

    if (reqPath === '/api/dictionary/ai-generate') {
      let word = queryParams.get('word') || '';
      if (req.method === 'POST') {
        parseJsonBody(req, res, parsed => {
          word = (parsed && (parsed.word || parsed.query)) || word;
          const prep = DictionaryPreprocess.processInput(word);
          generateAITier3DictionaryEntry(word, prep, (err, aiEntry) => {
            res.writeHead(200, {
              'Content-Type': 'application/json; charset=UTF-8',
              ...getCorsHeaders(req)
            });
            res.end(JSON.stringify({ success: !!aiEntry, data: aiEntry }));
          });
        });
        return true;
      }
      const prep = DictionaryPreprocess.processInput(word);
      generateAITier3DictionaryEntry(word, prep, (err, aiEntry) => {
        res.writeHead(200, {
          'Content-Type': 'application/json; charset=UTF-8',
          ...getCorsHeaders(req)
        });
        res.end(JSON.stringify({ success: !!aiEntry, data: aiEntry }));
      });
      return true;
    }

    return false;
  }

  return {
    CORE_VI_LEXICON,
    handleDictionaryLookup,
    handleRoutes
  };
}

module.exports = {
  CORE_VI_LEXICON,
  createDictionaryService
};
