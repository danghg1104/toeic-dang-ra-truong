const https = require('https');
const path = require('path');
const crypto = require('crypto');

function expertTOEICReasoningFallback(question, context = {}, trapTitle = '') {
  const q = String(question || '').toLowerCase();
  const ctxStr = typeof context === 'object' ? (context.q || '') + ' ' + (context.explain || '') + ' ' + (context.ans || '') : String(context || '');
  const fullText = (q + ' ' + ctxStr + ' ' + trapTitle).toLowerCase();

  if (fullText.includes('being') || fullText.includes('been') || fullText.includes('part 1') || fullText.includes('tranh tĩnh')) {
    return `### 🤖 Gia Sư AI Phân Tích: Bẫy "Being vs Been" (Part 1 TOEIC)
📌 **Phân tích bản chất:**
- **"is/are BEING + PII"**: Diễn tả một hành động **đang được người tác động trực tiếp lên vật**. Nếu trong tranh **không có người**, đáp án có "being" là **SAI 99%** (ví dụ: *Chairs are being moved* ➔ phải có người đang bưng ghế).
- **"has/have BEEN + PII"**: Diễn tả một trạng thái tĩnh **đã hoàn tất từ trước** (ví dụ: *Documents have been left on the desk* ➔ tài liệu đã được để sẵn trên bàn). Tranh không người rất thích dùng dạng này!

⚠️ **Bẫy đề thi ETS 2023 - 2026:**
Loa phát âm /ˈbiː.ɪŋ/ và /biːn/ rất lướt khiến thí sinh nghe nhầm.
*Ngoại lệ hiếm hoi:* "is being displayed" (đang trưng bày) hoặc "a shadow is being cast" (bóng đổ) vẫn đúng trong tranh tĩnh.

⚡ **Mẹo 3 giây trong phòng thi:**
Tranh không có người ➔ Nghe thấy chữ **"BEING"** là **GẠCH NGAY** không cần suy nghĩ!`;
  }

  if (fullText.includes('gián tiếp') || fullText.includes('né tránh') || fullText.includes('part 2') || fullText.includes('where') || fullText.includes('when') || fullText.includes('who')) {
    return `### 🤖 Gia Sư AI Phân Tích: Bẫy Trả Lời Gián Tiếp (Part 2 ETS 2024 - 2027)
📌 **Phân tích bản chất:**
Đề thi TOEIC hiện đại cắt giảm tối đa các câu hỏi dễ trả lời thẳng (ví dụ: *Where -> At room 101*). Thay vào đó, 45% câu hỏi dùng câu trả lời **gián tiếp, đá trách nhiệm hoặc hỏi ngược lại**.

⚠️ **Các dạng bẫy kinh điển:**
1. **Đá trách nhiệm cho người khác:** *"Ask Ms. Maria"*, *"Mr. David is in charge of that"*.
2. **Kiểm tra văn bản / nguồn tin:** *"It's posted on the bulletin board"*, *"Check your email"*.
3. **Từ chối khéo léo / nêu lý do bận:** *"I have a doctor's appointment"*, *"The flight was delayed"*.
4. **Hỏi ngược lại:** *"Didn't they inform you yesterday?"*.

⚡ **Mẹo 3 giây trong phòng thi:**
Loại các câu lặp âm giống hệt câu hỏi hoặc câu trả lời Yes/No cho câu hỏi Wh- (Who, When, Where, Why). Chọn câu trả lời thể hiện việc kiểm tra nguồn tin hoặc phân công người khác!`;
  }

  if (fullText.includes('-ive') || fullText.includes('-al') || fullText.includes('representative') || fullText.includes('initiative') || fullText.includes('alternative') || fullText.includes('proposal') || fullText.includes('approval')) {
    return `### 🤖 Gia Sư AI Phân Tích: Danh Từ Đặc Biệt Đuôi -ive & -al (Part 5)
📌 **Phân tích bản chất:**
Thí sinh thường học máy móc rằng đuôi *-ive* (như expensive) và *-al* (như national) là Tính từ. ETS cố tình đặt chỗ trống cần điền **Danh từ** nhưng 4 đáp án lại có các từ này để gài bẫy.

⚠️ **10 Danh từ cốt lõi bắt buộc phải thuộc:**
- **representative**: người đại diện (Danh từ chỉ người)
- **initiative**: sáng kiến, kế hoạch mới
- **alternative**: giải pháp thay thế
- **objective**: mục tiêu dự án
- **executive**: cán bộ điều hành cấp cao
- **proposal**: bản đề xuất dự án
- **approval**: sự phê duyệt
- **renewal**: sự gia hạn hợp đồng
- **arrival**: sự đến nơi / hàng về
- **disposal**: việc thanh lý / xử lý rác

⚡ **Mẹo 3 giây trong phòng thi:**
Nếu trước chỗ trống có tính từ (VD: *sales _________*) và câu thiếu chủ ngữ chỉ người đi với hành động phản hồi/liên hệ ➔ Chọn ngay **representative**!`;
  }

  if (fullText.includes('rút gọn') || fullText.includes('mệnh đề quan hệ') || fullText.includes('v-ing') || fullText.includes('v-ed')) {
    return `### 🤖 Gia Sư AI Phân Tích: Rút Gọn Mệnh Đề Quan Hệ (Part 5)
📌 **Phân tích bản chất:**
Câu đã có **động từ chính chia thì** (ví dụ: *must register, was delivered, will attend*). Chỗ trống nằm ngay sau một danh từ để bổ nghĩa.

⚠️ **Quy tắc 2 bước bất bại:**
1. **Sau chỗ trống CÓ TÂN NGỮ (Cụm danh từ):** ➔ Rút gọn dạng CHỦ ĐỘNG: **Chọn V-ing**.
   *VD: Anyone **having** questions should ask the manager. ('questions' là tân ngữ).*
2. **Sau chỗ trống KHÔNG CÓ TÂN NGỮ (Đi với giới từ by / in / at hoặc dấu phẩy):** ➔ Rút gọn BỊ ĐỘNG: **Chọn V-ed / PII**.
   *VD: Goods **purchased** during the sale cannot be returned. (Sau là giới từ 'during').*

⚡ **Mẹo 3 giây trong phòng thi:**
Tìm động từ chính trước! Nếu câu đã có động từ chia thì, tuyệt đối không chọn thêm động từ chia thì nữa mà chỉ chọn V-ing (chủ động) hoặc V-ed (bị động)!`;
  }

  if (fullText.includes('giả định') || fullText.includes('subjunctive') || fullText.includes('đảo ngữ') || fullText.includes('should') || fullText.includes('recommended that') || fullText.includes('insist')) {
    return `### 🤖 Gia Sư AI Phân Tích: Thể Giả Định & Đảo Ngữ Câu Điều Kiện (Xu Hướng 2026 - 2027)
📌 **Phân tích bản chất:**
Đây là dạng câu hỏi phân loại điểm 800 - 990 trong các kỳ thi ETS gần đây:
1. **Thể giả định (Subjunctive Mood):**
   Cấu trúc: *S + (demand/require/request/recommend/insist/suggest) + that + S + **(should) V-nguyên thể**.*
   *Đặc biệt chú ý:* Động từ to be bắt buộc là **"be"**, không chia is/are/was/were dù chủ ngữ là số ít!
   *VD: The manager requested that Mr. Davis **be** present on time.*
2. **Đảo ngữ câu điều kiện (Bỏ chữ IF):**
   - Loại 1: **Should you + V-bare** (= If you + V)
   - Loại 3: **Had we + PII** (= If we had + PII)

⚡ **Mẹo 3 giây trong phòng thi:**
Thấy đầu câu có chỗ trống đứng trước chủ ngữ và động từ nguyên mẫu (VD: *______ you experience any issue...*) ➔ Điền **Should**, không điền If!`;
  }

  if (fullText.includes('liên từ') || fullText.includes('giới từ') || fullText.includes('although') || fullText.includes('despite') || fullText.includes('because') || fullText.includes('due to') || fullText.includes('during') || fullText.includes('while')) {
    return `### 🤖 Gia Sư AI Phân Tích: Liên Từ vs Giới Từ (Part 5)
📌 **Phân tích bản chất:**
Các cặp từ mang **nghĩa giống hệt nhau** nhưng ngữ pháp khác nhau hoàn toàn:
- **LIÊN TỪ (Theo sau là Mệnh đề S + V):**
  * *Because / Since / As* (Bởi vì)
  * *Although / Even though / Though* (Mặc dù)
  * *While* (Trong khi)
- **GIỚI TỪ (Theo sau là Cụm danh từ / V-ing):**
  * *Because of / Due to / Owing to* (Bởi vì)
  * *Despite / In spite of* (Mặc dù)
  * *During* (Trong suốt)

⚡ **Mẹo 3 giây trong phòng thi:**
Nhìn ngay từ thứ 1 đến thứ 3 sau chỗ trống: Có động từ chia thì không? Nếu có động từ chia thì ➔ Chọn Liên từ. Nếu chỉ toàn Danh từ ➔ Chọn Giới từ!`;
  }

  if (fullText.includes('wearing') || fullText.includes('putting on') || fullText.includes('trang phục')) {
    return `### 🤖 Gia Sư AI Phân Tích: Bẫy "Wearing" vs "Putting on" (Part 1 TOEIC)
📌 **Phân tích bản chất:**
- **"WEARING"**: Diễn tả **TRẠNG THÁI** (quần áo, kính, mũ bảo hộ, găng tay đã nằm sẵn trên cơ thể).
- **"PUTTING ON"**: Diễn tả **HÀNH ĐỘNG ĐANG MẶC** (tay đang xỏ vào áo, đang cài cúc, đang đội mũ lên đầu).

⚡ **Mẹo 3 giây trong phòng thi:**
Nếu người trong tranh đã mặc đồ chỉnh tề, hai tay đang làm việc khác (gõ bàn phím, cầm tài liệu) ➔ **CHỌN WEARING, LOẠI NGAY PUTTING ON**!`;
  }

  if (fullText.includes('part 3') || fullText.includes('actually') || fullText.includes('wait') || fullText.includes('đổi ý') || fullText.includes('hội thoại')) {
    return `### 🤖 Gia Sư AI Phân Tích: Bẫy Đổi Ý Phút Chót (Part 3 TOEIC)
📌 **Phân tích bản chất:**
Người nói đầu tiên đề xuất phương án A (ví dụ: *9:00 AM*), nhưng ngay sau đó thốt lên: *"Actually, wait..."* hoặc *"Let's make it 10:00 instead"*.

⚡ **Mẹo 3 giây trong phòng thi:**
Không vội khoanh phương án đầu tiên nghe được! Luôn cảnh giác với các từ nối đảo chiều: **Actually, However, Wait, Instead, On second thought**. Thông tin sau từ nối mới là đáp án chốt!`;
  }

  if (fullText.includes('part 4') || fullText.includes('gate') || fullText.includes('flight') || fullText.includes('announcement') || fullText.includes('sân bay') || fullText.includes('thông báo')) {
    return `### 🤖 Gia Sư AI Phân Tích: Bẫy Thông Báo Sân Bay & Đổi Cổng (Part 4 TOEIC)
📌 **Phân tích bản chất:**
Loa thông báo sân bay thường nhắc đến 2 cổng: Cổng cũ bị hoãn hoặc bảo trì, và Cổng mới hành khách cần di chuyển tới (Gate Change). Thí sinh không nghe kỹ dễ chọn nhầm cổng cũ.

⚡ **Mẹo 3 giây trong phòng thi:**
Chú ý cụm: *"Due to maintenance at Gate X, boarding will now take place at Gate Y"*. Luôn chọn số cổng đứng sau cụm **"will now take place at..."**!`;
  }

  if (fullText.includes('part 6') || fullText.includes('điền câu') || fullText.includes('sentence insert') || fullText.includes('đoạn văn')) {
    return `### 🤖 Gia Sư AI Phân Tích: Bẫy Điền Cả Câu Vào Đoạn Văn (Part 6)
📌 **Phân tích bản chất:**
Dạng bài khó nhất Part 6 đòi hỏi phải chọn 1 trong 4 câu hoàn chỉnh để điền vào đoạn văn. 

⚡ **Quy tắc 3 bước móc xích:**
1. Đọc câu ngay TRƯỚC và câu ngay SAU chỗ trống.
2. Tìm các **đại từ móc nối**: *This, These, Such, As a result, However*.
3. Câu được chọn phải giải thích hoặc tiếp nối trực tiếp ý của câu đứng trước!`;
  }

  if (fullText.includes('part 7') || fullText.includes('đoạn kép') || fullText.includes('đoạn ba') || fullText.includes('cross') || fullText.includes('not') || fullText.includes('true') || fullText.includes('đọc hiểu')) {
    return `### 🤖 Gia Sư AI Phân Tích: Bẫy Đoạn Văn Kép & Ba (Part 7 TOEIC)
📌 **Phân tích bản chất:**
Câu hỏi đối chiếu chéo (Cross-referencing) không bao giờ nằm trọn trong 1 đoạn văn. Bạn phải ghép 2 thông tin từ 2 đoạn:
- Đoạn 1 (Email): Tên dịch vụ hoặc gói thành viên khách hàng chọn (ví dụ: *Premier Plan*).
- Đoạn 2 (Bảng giá/Lịch trình): Quyền lợi hoặc giá tiền tương ứng của gói đó.

⚡ **Mẹo 3 giây trong phòng thi:**
Gặp câu hỏi hỏi về số tiền phải trả hoặc người được chỉ định, hãy khoanh vùng từ khóa ở Đoạn 1 trước, sau đó đối chiếu sang bảng ở Đoạn 2 để tìm đáp án!`;
  }

  return `### 🤖 Gia Sư AI Luyện Thi TOEIC Giải Đáp
📌 **Nội dung câu hỏi:** "${question}"

💡 **Phân tích giải thích chi tiết:**
- Để xử lý câu hỏi này trong đề thi TOEIC, bạn cần xác định rõ **vị trí từ loại** và **ngữ cảnh ngữ pháp doanh nghiệp** (Part 5, 6 hoặc 7).
- Hãy luôn đọc lướt trước và sau chỗ trống:
  1. Xác định Động từ chính (Main Verb) của câu đã có chưa.
  2. Xác định các dấu hiệu thời gian (thì động từ) hoặc giới từ đi kèm.
  3. Áp dụng phương pháp loại trừ 2 đáp án vô lý trước để tăng xác suất chọn đúng lên 50%.

⚡ **Lời khuyên từ Đăng & Gia sư AI:**
Nếu bạn sắp đến ngày thi TOEIC, hãy tập trung vào 3 bẫy hay gặp nhất: Bẫy câu trả lời gián tiếp Part 2, Bẫy danh từ đuôi -ive/-al Part 5, và Bẫy liên từ vs giới từ. Luyện tập đều 20 câu mỗi ngày sẽ giúp bạn tăng từ 100 - 150 điểm chỉ trong 2 tuần!`;
}

function _httpsJsonPost(hostname, path, headers, bodyObj, timeoutMs = 8000) {
  return new Promise((resolve) => {
    const postData = JSON.stringify(bodyObj);
    const req = https.request({
      hostname,
      path,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData),
        ...headers
      },
      timeout: timeoutMs
    }, res => {
      let data = '';
      res.on('data', chunk => { data += chunk; });
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode || 0, data: JSON.parse(data || '{}') });
        } catch (e) {
          resolve({ status: res.statusCode || 0, data: null });
        }
      });
    });
    req.on('error', () => resolve({ status: 0, data: null }));
    req.on('timeout', () => {
      req.destroy();
      resolve({ status: 0, data: null });
    });
    req.write(postData);
    req.end();
  });
}

async function callFreeLlmChain({ prompt, audioBase64 = '', audioMime = 'audio/webm', maxTokens = 900, temperature = 0.25 }) {
  const cleanPrompt = String(prompt || '').trim();
  if (!cleanPrompt) return null;

  // Tier 1: Google AI Studio Free Tier (Gemini Flash — supports text + inline audio)
  const geminiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (geminiKey) {
    const models = [...new Set([
      (process.env.GEMINI_MODEL || '').trim(),
      'gemini-2.5-flash',
      'gemini-2.0-flash',
      'gemini-2.0-flash-lite'
    ].filter(Boolean))];
    const parts = [{ text: cleanPrompt }];
    if (audioBase64) {
      parts.push({ inlineData: { mimeType: String(audioMime || 'audio/webm').split(';')[0].trim(), data: audioBase64 } });
    }
    for (const model of models) {
      const resp = await _httpsJsonPost(
        'generativelanguage.googleapis.com',
        `/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(geminiKey)}`,
        {},
        { contents: [{ parts }], generationConfig: { maxOutputTokens: maxTokens, temperature } },
        10000
      );
      const text = resp?.data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (resp.status >= 200 && resp.status < 300 && text && String(text).trim()) {
        return { text: String(text).trim(), engine: `gemini:${model}` };
      }
    }
  }

  // Tier 2: Groq Free Tier (OpenAI-compatible text endpoint)
  const groqKey = (process.env.GROQ_API_KEY || '').trim();
  if (groqKey) {
    const model = (process.env.GROQ_MODEL || 'llama-3.3-70b-versatile').trim();
    const resp = await _httpsJsonPost(
      'api.groq.com',
      '/openai/v1/chat/completions',
      { Authorization: `Bearer ${groqKey}` },
      { model, messages: [{ role: 'user', content: cleanPrompt }], max_tokens: maxTokens, temperature },
      8000
    );
    const text = resp?.data?.choices?.[0]?.message?.content;
    if (resp.status >= 200 && resp.status < 300 && text && String(text).trim()) {
      return { text: String(text).trim(), engine: `groq:${model}` };
    }
  }

  // Tier 3: OpenRouter strict :free models ONLY (0 VND guarantee)
  const orKey = (process.env.OPENROUTER_API_KEY || '').trim();
  if (orKey) {
    const customFree = (process.env.OPENROUTER_FREE_MODEL || '').trim();
    const freeModels = [...new Set([
      customFree.endsWith(':free') ? customFree : '',
      'google/gemma-3-27b-it:free',
      'meta-llama/llama-3.3-70b-instruct:free',
      'openrouter/free'
    ].filter(Boolean))];
    for (const model of freeModels) {
      const resp = await _httpsJsonPost(
        'openrouter.ai',
        '/api/v1/chat/completions',
        {
          Authorization: `Bearer ${orKey}`,
          'HTTP-Referer': 'https://vient-u.onrender.com',
          'X-Title': 'Toi Di Dau Do TOEIC'
        },
        { model, messages: [{ role: 'user', content: cleanPrompt }], max_tokens: maxTokens, temperature },
        8000
      );
      const text = resp?.data?.choices?.[0]?.message?.content;
      if (resp.status >= 200 && resp.status < 300 && text && String(text).trim()) {
        return { text: String(text).trim(), engine: `openrouter:${model}` };
      }
    }
  }

  // Tier 4: Caller falls back to local deterministic rubric
  return null;
}

function answerWithTOEICAI(question, context = {}, trapTitle = '', callback) {
  const geminiKey = process.env.GEMINI_API_KEY;
  const q = String(question || '').trim();
  const ctxStr = typeof context === 'object' ? JSON.stringify(context) : String(context || '');

  if (geminiKey) {
    try {
      const prompt = `Bạn là Gia Sư AI Luyện Thi TOEIC & Tiếng Anh chuyên sâu trong ứng dụng 'Tôi Đi Đâu Đó'.
Nhiệm vụ: Giải đáp câu hỏi của sinh viên chuẩn bị ra trường về đề thi TOEIC (Part 1 - Part 7), ngữ pháp, từ vựng và bẫy đề thi ETS 2023 - 2027.
Yêu cầu:
1. Giải thích trọng tâm, rõ ràng và gãy gọn bằng tiếng Việt.
2. Nêu rõ bẫy đề thi thường gặp và tại sao đáp án này đúng / các đáp án khác sai.
3. Đưa ra mẹo phản xạ 3 giây trong phòng thi.
4. Kèm bản dịch tiếng Việt mượt mà.

Câu hỏi của học viên: "${q}"
Ngữ cảnh / Đề bài: ${ctxStr}
Chuyên đề bẫy: ${trapTitle}`;

      const postData = JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { maxOutputTokens: 1000, temperature: 0.3 }
      });

      const req = https.request({
        hostname: 'generativelanguage.googleapis.com',
        path: `/v1beta/models/${encodeURIComponent(process.env.GEMINI_MODEL || 'gemini-2.5-flash')}:generateContent?key=${encodeURIComponent(geminiKey)}`,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(postData)
        },
        timeout: 6000
      }, res => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
          try {
            const parsed = JSON.parse(data);
            const text = parsed?.candidates?.[0]?.content?.parts?.[0]?.text;
            if (text) {
              return callback(text);
            }
          } catch(e) {}
          callback(expertTOEICReasoningFallback(q, context, trapTitle));
        });
      });

      req.on('error', () => {
        callback(expertTOEICReasoningFallback(q, context, trapTitle));
      });
      req.on('timeout', () => {
        req.destroy();
        callback(expertTOEICReasoningFallback(q, context, trapTitle));
      });
      req.write(postData);
      req.end();
      return;
    } catch(err) {
      // fallback
    }
  }

  callback(expertTOEICReasoningFallback(q, context, trapTitle));
}

function createAiService({
  getCorsHeaders,
  parseJsonBody,
  getSession,
  explainMistake,
  VocabAIService,
  YouTubeLyricsService
}) {
  const aiEndpointsRateLimit = new Map();
  let aiEndpointsRateLimitLastPruneMinute = 0;

  function checkAiEndpointSecurity(req, res) {
    // 1. Kiểm tra header Authorization nếu có
    const rawAuthHeader = req.headers['authorization'];
    if (rawAuthHeader !== undefined && rawAuthHeader !== null) {
      const authHeader = typeof rawAuthHeader === 'string' ? rawAuthHeader.trim() : '';
      if (authHeader) {
        if (!/^bearer(\s+.*)?$/i.test(authHeader)) {
          res.writeHead(401, {
            'Content-Type': 'application/json; charset=UTF-8',
            ...getCorsHeaders(req)
          });
          res.end(JSON.stringify({ success: false, error: 'Scheme xác thực không được hỗ trợ hoặc tiêu đề không hợp lệ.' }));
          return false;
        }
        const token = authHeader.replace(/^bearer\s*/i, '').trim();
        if (!token) {
          res.writeHead(401, {
            'Content-Type': 'application/json; charset=UTF-8',
            ...getCorsHeaders(req)
          });
          res.end(JSON.stringify({ success: false, error: 'Token xác thực không được để trống.' }));
          return false;
        }
        const session = getSession(token);
        if (!session) {
          res.writeHead(401, {
            'Content-Type': 'application/json; charset=UTF-8',
            ...getCorsHeaders(req)
          });
          res.end(JSON.stringify({ success: false, error: 'Phiên làm việc không hợp lệ hoặc đã hết hạn.' }));
          return false;
        }
      }
    }

    // 2. IP Rate Limiting chống lạm dụng & spam AI
    const clientIp = String(req.socket?.remoteAddress || req.headers['x-forwarded-for'] || 'unknown').split(',')[0].trim();
    const minute = Math.floor(Date.now() / 60000);
    if (minute > aiEndpointsRateLimitLastPruneMinute) {
      aiEndpointsRateLimitLastPruneMinute = minute;
      for (const [ip, entry] of aiEndpointsRateLimit) {
        if (entry.minute < minute) aiEndpointsRateLimit.delete(ip);
      }
    }
    if (!aiEndpointsRateLimit.has(clientIp) && aiEndpointsRateLimit.size >= 5000) {
      const oldestIp = aiEndpointsRateLimit.keys().next().value;
      if (oldestIp !== undefined) aiEndpointsRateLimit.delete(oldestIp);
    }
    const currentLimit = aiEndpointsRateLimit.get(clientIp);
    const count = currentLimit && currentLimit.minute === minute ? currentLimit.count + 1 : 1;
    aiEndpointsRateLimit.set(clientIp, { minute, count });

    const isTestEnv = process.env.NODE_ENV === 'test' || process.env.PORT === '3999';
    const maxRequests = Number(process.env.AI_RATE_LIMIT) || (isTestEnv ? 120 : 60);
    if (count > maxRequests) {
      res.writeHead(429, {
        'Content-Type': 'application/json; charset=UTF-8',
        'Retry-After': '60',
        ...getCorsHeaders(req)
      });
      res.end(JSON.stringify({ success: false, error: 'Tần suất gọi AI vượt quá giới hạn cho phép. Vui lòng thử lại sau 1 phút.' }));
      return false;
    }
    return true;
  }

  function handleRoutes(req, res, reqPath, queryParams) {
    if (reqPath === '/api/youtube-dictation-import') {
      const urlOrId = queryParams.get('url') || queryParams.get('q') || queryParams.get('v') || '';
      if (!urlOrId.trim()) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8', 'Access-Control-Allow-Origin': '*' });
        res.end(JSON.stringify({ success: false, error: 'Thiếu đường link hoặc ID video YouTube' }));
        return true;
      }

      YouTubeLyricsService.importYouTubeSong(urlOrId)
        .then(song => {
          res.writeHead(200, {
            'Content-Type': 'application/json; charset=UTF-8',
            'Access-Control-Allow-Origin': '*'
          });
          res.end(JSON.stringify({ success: true, song }));
        })
        .catch(err => {
          res.writeHead(500, {
            'Content-Type': 'application/json; charset=UTF-8',
            'Access-Control-Allow-Origin': '*'
          });
          res.end(JSON.stringify({ success: false, error: err.message || 'Lỗi khi nhập bài hát từ YouTube' }));
        });
      return true;
    }

    if (reqPath === '/api/youtube-dictation-search') {
      const q = queryParams.get('q') || '';
      YouTubeLyricsService.searchSongs(q)
        .then(results => {
          res.writeHead(200, {
            'Content-Type': 'application/json; charset=UTF-8',
            'Access-Control-Allow-Origin': '*'
          });
          res.end(JSON.stringify({ success: true, results }));
        })
        .catch(err => {
          res.writeHead(500, {
            'Content-Type': 'application/json; charset=UTF-8',
            'Access-Control-Allow-Origin': '*'
          });
          res.end(JSON.stringify({ success: false, error: err.message }));
        });
      return true;
    }

    if (reqPath === '/api/youtube-dictation-translate') {
      const text = queryParams.get('text') || '';
      if (!text.trim()) {
        res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8', 'Access-Control-Allow-Origin': '*' });
        res.end(JSON.stringify({ success: true, translation: '' }));
        return true;
      }
      YouTubeLyricsService.translateText(text)
        .then(translation => {
          res.writeHead(200, {
            'Content-Type': 'application/json; charset=UTF-8',
            'Access-Control-Allow-Origin': '*'
          });
          res.end(JSON.stringify({ success: true, translation }));
        })
        .catch(err => {
          res.writeHead(200, {
            'Content-Type': 'application/json; charset=UTF-8',
            'Access-Control-Allow-Origin': '*'
          });
          res.end(JSON.stringify({ success: true, translation: text }));
        });
      return true;
    }

    // AI TTS disabled: only real human dictionary / studio audio is served
    if (reqPath === '/api/tts') {
      res.writeHead(410, { 'Content-Type': 'application/json; charset=UTF-8', 'Access-Control-Allow-Origin': '*' });
      res.end(JSON.stringify({ error: 'AI TTS disabled: human recordings only' }));
      return true;
    }

    if (reqPath === '/api/transcribe-cloud' && req.method === 'POST') {
      parseJsonBody(req, res, async payload => {
        const { audioBase64, mimeType, filename, apiKey } = payload || {};
        if (!audioBase64) {
          res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
          return res.end(JSON.stringify({ success: false, error: 'Thiếu dữ liệu âm thanh audioBase64' }));
        }

        const groqKey = (apiKey || process.env.GROQ_API_KEY || '').trim();
        if (groqKey) {
          try {
            const buffer = Buffer.from(audioBase64, 'base64');
            const boundary = '----WebKitFormBoundary' + crypto.randomBytes(16).toString('hex');
            const ext = (filename && path.extname(filename)) || '.mp3';
            const fileMime = mimeType || 'audio/mpeg';

            const preFile = Buffer.from(
              `--${boundary}\r\nContent-Disposition: form-data; name="file"; filename="audio${ext}"\r\nContent-Type: ${fileMime}\r\n\r\n`
            );
            const postFile = Buffer.from(
              `\r\n--${boundary}\r\nContent-Disposition: form-data; name="model"\r\n\r\nwhisper-large-v3-turbo` +
              `\r\n--${boundary}\r\nContent-Disposition: form-data; name="response_format"\r\n\r\nverbose_json` +
              `\r\n--${boundary}\r\nContent-Disposition: form-data; name="temperature"\r\n\r\n0` +
              `\r\n--${boundary}--\n`
            );
            const fullBody = Buffer.concat([preFile, buffer, postFile]);

            const groqReq = https.request('https://api.groq.com/openai/v1/audio/transcriptions', {
              method: 'POST',
              headers: {
                'Authorization': `Bearer ${groqKey}`,
                'Content-Type': `multipart/form-data; boundary=${boundary}`,
                'Content-Length': fullBody.length
              }
            }, groqRes => {
              let resData = '';
              groqRes.on('data', chunk => resData += chunk);
              groqRes.on('end', () => {
                try {
                  const parsed = JSON.parse(resData);
                  if (groqRes.statusCode === 200) {
                    res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
                    return res.end(JSON.stringify({
                      success: true,
                      engine: 'groq-whisper-large-v3-turbo',
                      text: parsed.text || '',
                      segments: (parsed.segments || []).map((s, idx) => ({
                        id: idx + 1,
                        start: s.start,
                        end: s.end,
                        text: (s.text || '').trim()
                      }))
                    }));
                  } else {
                    res.writeHead(groqRes.statusCode || 500, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
                    return res.end(JSON.stringify({ success: false, error: parsed.error?.message || 'Lỗi Groq API' }));
                  }
                } catch (e) {
                  res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
                  return res.end(JSON.stringify({ success: false, error: 'Parse response error: ' + e.message }));
                }
              });
            });

            groqReq.on('error', err => {
              res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
              return res.end(JSON.stringify({ success: false, error: 'Groq connection error: ' + err.message }));
            });

            groqReq.write(fullBody);
            groqReq.end();
            return;
          } catch (err) {
            res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
            return res.end(JSON.stringify({ success: false, error: err.message }));
          }
        }

        res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
        return res.end(JSON.stringify({
          success: false,
          error: 'Chưa có Groq API Key. Vui lòng nhập Key trong phần Cài Đặt AI hoặc chọn mô hình Whisper chạy trực tiếp trên trình duyệt.'
        }));
      });
      return true;
    }

    if (reqPath === '/api/ai/explain-mistake' && req.method === 'POST') {
      if (!checkAiEndpointSecurity(req, res)) return true;
      parseJsonBody(req, res, async payload => {
        try {
          const { question, userAnswer, correctAnswer, part, trapCategory } = payload || {};
          if (!question || typeof question !== 'string' || question.trim().length === 0) {
            res.writeHead(400, {
              'Content-Type': 'application/json; charset=UTF-8',
              ...getCorsHeaders(req)
            });
            res.end(JSON.stringify({ success: false, error: 'Question is required' }));
            return;
          }
          const safeQuestion = question.length > 2000 ? question.slice(0, 2000) : question;
          const result = await explainMistake({
            question: safeQuestion,
            userAnswer: userAnswer || '',
            correctAnswer: correctAnswer || '',
            part: part || 5,
            trapCategory: trapCategory || 'TRAP-09'
          });
          res.writeHead(200, {
            'Content-Type': 'application/json; charset=UTF-8',
            'Cache-Control': 'no-store, no-cache, must-revalidate, private',
            ...getCorsHeaders(req)
          });
          res.end(JSON.stringify(result));
        } catch (err) {
          res.writeHead(500, {
            'Content-Type': 'application/json; charset=UTF-8',
            ...getCorsHeaders(req)
          });
          res.end(JSON.stringify({ success: false, error: err.message }));
        }
      });
      return true;
    }

    if (reqPath === '/api/ai/grade-writing' && req.method === 'POST') {
      if (!checkAiEndpointSecurity(req, res)) return true;
      parseJsonBody(req, res, async payload => {
        const { text, promptTitle, level, minWords, keywords, localEval } = payload || {};
        const cleanText = String(text || '').trim();
        if (!cleanText || cleanText.length > 4000) {
          res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
          return res.end(JSON.stringify({ success: false, error: 'Vui lòng nhập bài viết hợp lệ.' }));
        }
        const buildLocalCritique = () => {
          const diags = Array.isArray(localEval?.diagnostics) ? localEval.diagnostics : [];
          const notes = [];
          if (level === 'TOEIC') {
            const est200 = Number(localEval?.toeicScaled || Math.min(200, Math.round((Number(localEval?.total || 0) / 100) * 20) * 10));
            notes.push(`• Quy đổi TOEIC Writing ước lượng: ~${est200}/200 điểm (Rubric ${localEval?.total || 0}/100).`);
          }
          if ((localEval?.wordCount || 0) < (minWords || 10)) {
            notes.push(`• Độ dài: Hiện có ${localEval?.wordCount || 0} từ, nên bổ sung thêm chi tiết hoặc ví dụ để đạt tối thiểu ${minWords} từ.`);
          } else {
            notes.push(`• Bố cục & Độ dài: Đạt ${localEval?.wordCount || 0} từ (${localEval?.sentencesCount || 0} câu), đa dạng từ vựng ${(localEval?.lexicalDiversity || 0)}%.`);
          }
          if (localEval?.toeicRequiredCheck?.missing?.length) {
            notes.push(`• Thiếu từ khóa bắt buộc Q1–5: Cần chèn đủ "${localEval.toeicRequiredCheck.missing.join(', ')}" đúng dạng ngữ pháp.`);
          }
          if (diags.length) {
            notes.push(`• Sửa ngữ pháp/chính tả (${diags.length} lỗi): ${diags.slice(0, 3).map(d => `${d.msg} → "${d.fix}"`).join('; ')}.`);
          } else {
            notes.push('• Ngữ pháp cơ bản sạch lỗi lặp từ, viết hoa đầu câu và dấu câu.');
          }
          const miss = Array.isArray(localEval?.missingKeywords) ? localEval.missingKeywords : [];
          if (miss.length) {
            notes.push(`• Gợi ý nâng cấp từ vựng (${level || 'B1'}): Chèn thêm ${miss.slice(0, 4).join(', ')} và từ nối logic.`);
          } else {
            notes.push(`• Mạch liên kết: Dùng được ${(localEval?.usedConnectors || []).length} từ nối chuẩn ngữ cảnh.`);
          }
          return notes.join('\n');
        };

        const rubricQuestion = level === 'TOEIC'
          ? `Bạn là giám khảo TOEIC Writing (thang ETS 0–200). Chấm bài "${promptTitle || 'TOEIC Writing'}" bằng tiếng Việt gãy gọn (tối đa 4 gạch đầu dòng): 1) Ước lượng điểm /200 & mức đáp ứng yêu cầu đề/từ bắt buộc; 2) Lỗi ngữ pháp, giới từ, chia thì hoặc collocation cụ thể & cách sửa; 3) Viết lại 1–2 câu của học viên lên band 170–200 chuyên nghiệp.\nBài viết (${localEval?.wordCount || 0} từ, Rubric ${localEval?.total || 0}/100): "${cleanText.slice(0, 1800)}"`
          : `Chấm bài viết CEFR ${level || 'B1'} ("${promptTitle || 'Writing Task'}") bằng tiếng Việt ngắn gọn (tối đa 4 gạch đầu dòng: Lỗi ngữ pháp cụ thể & cách sửa, Độ tự nhiên/từ nối, Gợi ý 1 câu nâng band).\nBài viết học viên (${localEval?.wordCount || 0}/${minWords || 50} từ, điểm Rubric ${localEval?.total || 0}/100): "${cleanText.slice(0, 1500)}"`;

        const aiRes = await callFreeLlmChain({ prompt: rubricQuestion, maxTokens: 700, temperature: 0.25 });
        res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
        res.end(JSON.stringify({
          success: true,
          engine: aiRes ? aiRes.engine : 'local-rubric',
          feedback: aiRes ? aiRes.text : buildLocalCritique()
        }));
      });
      return true;
    }

    if (reqPath === '/api/ai/grade-speaking' && req.method === 'POST') {
      if (!checkAiEndpointSecurity(req, res)) return true;
      parseJsonBody(req, res, async payload => {
        const { transcript, audioBase64, audioMime, promptTitle, promptInstruction, level, localEval } = payload || {};
        const cleanTranscript = String(transcript || '').trim();
        const cleanAudio = String(audioBase64 || '').replace(/^data:[^;]+;base64,/, '').trim();
        if (!cleanTranscript && !cleanAudio) {
          res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
          return res.end(JSON.stringify({ success: false, error: 'Vui lòng thu âm giọng nói hoặc nhập câu trả lời trước khi chấm.' }));
        }
        if (cleanAudio.length > 4000000) {
          res.writeHead(413, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
          return res.end(JSON.stringify({ success: false, error: 'File thu âm vượt quá giới hạn 3MB.' }));
        }

        const buildLocalSpeakingCritique = () => {
          const notes = [];
          const wpm = Number(localEval?.wpm || 0);
          const total = Number(localEval?.total || 0);
          const est200 = Number(localEval?.toeicScaled || Math.min(200, Math.round((total / 100) * 20) * 10));
          notes.push(`• Quy đổi Speaking (${level || 'TOEIC'}): ~${est200}/200 (Rubric cục bộ ${total}/100 · ${wpm} WPM).`);
          if (wpm > 0 && wpm < 95) {
            notes.push('• Nhịp độ hơi chậm (<95 WPM): Tập nối cụm danh từ–động từ để tăng độ trôi chảy lên 110–145 WPM.');
          } else if (wpm > 165) {
            notes.push('• Tốc độ hơi nhanh (>165 WPM): Ngắt nhẹ ở dấu phẩy để rõ âm cuối -s/-ed.');
          } else {
            notes.push('• Độ lưu loát: Nhịp nói cân đối, dễ theo dõi.');
          }
          const missedEnd = Array.isArray(localEval?.missedEndings) ? localEval.missedEndings : [];
          if (missedEnd.length) {
            notes.push(`• Âm cuối cần bật rõ hơn: ${missedEnd.slice(0, 5).join(', ')}.`);
          }
          const missedW = Array.isArray(localEval?.missedWords) ? localEval.missedWords : [];
          if (missedW.length) {
            notes.push(`• Từ khóa/ý còn thiếu: ${missedW.slice(0, 6).join(', ')}.`);
          }
          return notes.join('\n');
        };

        const speakingPrompt = `Bạn là giám khảo ${level === 'TOEIC' ? 'TOEIC Speaking (thang ETS 0–200)' : 'Speaking CEFR'} phản hồi bằng tiếng Việt gãy gọn (tối đa 4 gạch đầu dòng):
1) Ước lượng điểm /200 & mức đáp ứng yêu cầu đề ("${promptTitle || 'Speaking Task'}");
2) Nhận xét phát âm, trọng âm, ngữ điệu${cleanAudio ? ' (nghe trực tiếp từ file audio đính kèm)' : ' (dựa trên transcript)'} & độ trôi chảy (${localEval?.wpm || 0} WPM);
3) Sửa lỗi ngữ pháp/dùng từ;
4) Gợi ý 1 câu trả lời mẫu tự nhiên đạt band 180+.
Đề bài: "${String(promptInstruction || '').slice(0, 500)}"
Transcript học viên: "${(cleanTranscript || '(người học gửi file audio thu âm)').slice(0, 1500)}"`;

        const aiRes = await callFreeLlmChain({
          prompt: speakingPrompt,
          audioBase64: cleanAudio,
          audioMime: String(audioMime || 'audio/webm'),
          maxTokens: 700,
          temperature: 0.25
        });
        res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
        res.end(JSON.stringify({
          success: true,
          engine: aiRes ? aiRes.engine : 'local-rubric',
          feedback: aiRes ? aiRes.text : buildLocalSpeakingCritique()
        }));
      });
      return true;
    }

    if (reqPath === '/api/ai/ask-tutor' && req.method === 'POST') {
      if (!checkAiEndpointSecurity(req, res)) return true;
      parseJsonBody(req, res, payload => {
        const { question, context, trapTitle } = payload || {};
        if (!question && !context) {
          res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
          return res.end(JSON.stringify({ success: false, error: 'Thiếu nội dung câu hỏi thắc mắc' }));
        }

        answerWithTOEICAI(question, context, trapTitle, (aiResponse) => {
          res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
          res.end(JSON.stringify({ success: true, answer: aiResponse }));
        });
      });
      return true;
    }

    if (reqPath === '/api/ai/generate-vocab' && req.method === 'POST') {
      parseJsonBody(req, res, payload => {
        payload = payload || {};
        const topic = payload.topic || 'Du lịch';
        const level = payload.level || 'B1';
        const count = parseInt(payload.count, 10) || 10;
        const excludeWords = Array.isArray(payload.excludeWords) ? payload.excludeWords : [];

        VocabAIService.generateAIVocabularyList(topic, level, count, excludeWords, (result) => {
          res.writeHead(200, {
            'Content-Type': 'application/json; charset=UTF-8',
            ...getCorsHeaders(req)
          });
          res.end(JSON.stringify(result));
        });
      });
      return true;
    }

    return false;
  }

  return {
    handleRoutes
  };
}

module.exports = {
  createAiService
};
