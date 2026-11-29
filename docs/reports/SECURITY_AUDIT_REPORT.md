# BÁO CÁO KIỂM TOÁN AN NINH BẢO MẬT & GIA CỐ HỆ THỐNG
## COMPREHENSIVE SECURITY HARDENING & AUDIT REPORT (MILESTONE 4)

- **Dự án**: Nền tảng Luyện thi TOEIC & VSTEP Thực chiến — Tôi Đi Đâu Đó (Study Studio 2026)
- **Phiên bản máy chủ**: Node.js HTTP/WebSocket Server (`server.js`)
- **Ngày kiểm toán**: 12/11/2026 (Cập nhật Iteration 2: Gia cố phòng thủ Authorization Scheme)
- **Trạng thái kiểm toán**: **HOÀN THÀNH — 100% LỖI ĐÃ ĐƯỢC KHẮC PHỤC TRIỆT ĐỂ (VERIFIED PASS)**
- **Mã kiểm thử tự động xác nhận**:
  * `tests/adversarial_m4_challenger2.test.js` (19/19 Tests Passed - 100% Success)
  * `tests/test_milestone4_security_audit.js` (18/18 Tests Passed - 100% Success)
  * `tests/adversarial_auth_probe.test.js` (23/23 Tests Passed - 100% Success)
  * `tests/adversarial_ai_gateway.test.js` (57/57 Tests Passed - 100% Success)
  * **Tổng cộng**: 117/117 kiểm thử an ninh & đối kháng vượt qua hoàn toàn (0 lỗi, 0 crash)

---

## 1. TỔNG QUAN VÀ MỤC TIÊU KIỂM TOÁN (EXECUTIVE SUMMARY)

Thực hiện yêu cầu tại Milestone 4 (R4) trong dự án Nâng cấp và cải tiến toàn diện nền tảng luyện thi TOEIC cho môi trường thực tế (production), đội ngũ an ninh hệ thống đã tiến hành rà soát chuyên sâu toàn bộ mã nguồn máy chủ (`server.js`), cơ sở dữ liệu làm việc (`data/`), các điểm cuối trí tuệ nhân tạo (AI Endpoints), cấu hình kiểm soát phiên bản (`.gitignore`), và luồng xác thực người dùng.

### Các phát hiện trọng yếu đã được xử lý:
1. **Lỗ hổng Nghiêm trọng (Critical Severity - CWE-640)**: Điểm cuối `POST /api/auth/reset-password` cho phép đặt lại mật khẩu của bất kỳ tài khoản nào mà không cần xác thực danh tính phiên hoạt động hoặc kiểm tra mật khẩu hiện tại.
2. **Nguy cơ Rò rỉ Thông tin & Sai lệch Dữ liệu (High Severity - CWE-200 / CWE-798)**: Tệp `data/sessions_database.json` tồn tại các token kiểm thử tĩnh lộ lọt công khai (`test_session_token_12345`, `session-huynh-dang-test-token`, `test_auth_session_1792766460904`) và bản ghi bị biến dạng dữ liệu thời gian `"1792717384034[object Object]"`. Ngoài ra, các cơ sở dữ liệu người dùng và phiên chưa được đưa vào `.gitignore`.
3. **Nguy cơ Tấn công Từ chối Dịch vụ & Làm cạn kiệt Hạn ngạch AI (Medium Severity - CWE-770)**: Các điểm cuối AI Gateway (`/api/ai/explain-mistake` và `/api/ai/ask-tutor`) thiếu cơ chế giới hạn tần suất (Rate Limiting) và kiểm tra tính hợp lệ của token xác thực, dễ bị khai thác làm tê liệt API trả phí của Gemini/OpenRouter.

---

## 2. CHI TIẾT LỖ HỔNG VÀ GIẢI PHÁP KHẮC PHỤC (REMEDIATION DETAILS)

### 2.1. Lỗ hổng #1: Đặt lại mật khẩu tùy ý không cần xác thực (POST /api/auth/reset-password)

- **Mức độ nghiêm trọng**: **CRITICAL (CVSS v3.1: 9.8 - Network / Low Complexity / None Required)**
- **Vị trí tệp**: `server.js` (dòng 3340 - 3363 trước khi sửa đổi).
- **Mô tả chi tiết**:
  Hàm xử lý tuyến đường `POST /api/auth/reset-password` trước đây chỉ nhận payload dạng `{ email, newPassword }`, sau đó kiểm tra độ dài `newPassword >= 6` và tìm tài khoản theo email rồi thực hiện ghi đè mật khẩu băm mới ngay lập tức mà không đòi hỏi phiên đăng nhập đang hoạt động (`getAuthenticatedUserId`) hoặc yêu cầu nhập mật khẩu hiện tại (`currentPassword`). Kẻ tấn công chỉ cần biết email mục tiêu là có thể chiếm đoạt toàn bộ quyền đăng nhập.
- **Biện pháp khắc phục đã triển khai**:
  1. Yêu cầu bắt buộc phải có một trong hai điều kiện xác thực:
     - **Trường hợp 1 (Người dùng đang đăng nhập)**: Nhận diện phiên hoạt động qua Cookie an toàn (`cd_session`) hoặc tiêu đề `Authorization: Bearer <token>` thông qua hàm `getAuthenticatedUserId(req)`. Nếu có cung cấp `currentPassword`, hệ thống xác minh thêm bằng thuật toán băm bảo mật `scrypt`.
     - **Trường hợp 2 (Người dùng chưa đăng nhập / Quên mật khẩu)**: Bắt buộc phải cung cấp cả 3 trường: `{ email, currentPassword, newPassword }`. Máy chủ gọi `verifyPassword(currentPassword, targetUser.password)`. Nếu mật khẩu hiện tại sai hoặc bị bỏ trống, yêu cầu bị từ chối ngay lập tức với mã lỗi HTTP **401 Unauthorized**.
  2. Kiểm tra độ dài mật khẩu mới tối thiểu 6 ký tự (trả về HTTP **400 Bad Request** nếu vi phạm).
  3. Xóa bỏ hoàn toàn bất kỳ thông tin nào làm lộ hàm băm nội bộ (scrypt salt/hash) hoặc chi tiết cấu trúc database trong phản hồi lỗi.
  4. Đồng bộ giao diện người dùng:
     - Thêm trường nhập `forgotCurrentPasswordInput` ("Mật khẩu hiện tại *") vào giao diện tab "Khôi phục mật khẩu" trong `index.html`.
     - Cập nhật hàm xử lý sự kiện `handleResetPasswordSubmit()` trong `js/app-core.bundle.js` để gửi đủ `currentPassword`.

---

### 2.2. Lỗ hổng #2: Rà soát & Vệ sinh Cơ sở Dữ liệu Phiên và Người dùng

- **Mức độ nghiêm trọng**: **HIGH (CVSS v3.1: 7.5)**
- **Vị trí tệp**: `data/sessions_database.json`, `.gitignore`.
- **Mô tả chi tiết**:
  1. Trong `data/sessions_database.json`, tồn tại 3 token phiên kiểm thử cố định được tạo trong quá trình phát triển:
     - `test_session_token_12345` (gắn với userId `acc-g-1792730904332`)
     - `session-huynh-dang-test-token` (gắn với userId `acc-g-1792730904332`)
     - `test_auth_session_1792766460904` (gắn với userId `acc-g-1792730904332`)
     Kẻ xấu có thể sử dụng các token tĩnh này để mạo danh người dùng cấp quyền cao trong hệ thống.
  2. Tại bản ghi khóa phiên `e66f4e2556a8cdb2c26bee7136b5267c23247cc10f903136a6e25daff6786b91`, trường `expiresAt` bị lỗi ép kiểu chuỗi thành `"1792717384034[object Object]"`, vi phạm tính toàn vẹn kiểu dữ liệu số nguyên của cơ sở dữ liệu phiên.
  3. Tệp `.gitignore` chưa cấu hình loại trừ `data/sessions_database.json`, `data/users_database.json`, và thư mục hồ sơ người dùng `data/profiles/`, dẫn đến nguy cơ các dữ liệu nhạy cảm thực tế bị commit lên kho mã nguồn từ xa.
- **Biện pháp khắc phục đã triển khai**:
  1. Thực hiện loại bỏ hoàn toàn 3 token kiểm thử tĩnh (`test_session_token_12345`, `session-huynh-dang-test-token`, `test_auth_session_1792766460904`).
  2. Chuẩn hóa giá trị `expiresAt` tại bản ghi `e66f4e25...` thành số nguyên hợp lệ `1792717384034`.
  3. Định dạng lại toàn bộ `data/sessions_database.json` thành cấu trúc JSON chuẩn mực, parse thành công 100% không còn bất kỳ dị thể nào.
  4. Cập nhật `.gitignore` bổ sung các mẫu loại trừ nghiêm ngặt:
     ```gitignore
     # Sensitive Databases, Credentials & User State
     data/sessions_database.json
     data/sessions_database.json.tmp.*
     data/users_database.json
     data/users_database.json.tmp.*
     data/profiles/
     data/credentials/
     *.pem
     *.key
     *.cert
     *.crt
     ```
  5. Chạy lệnh `git rm --cached data/sessions_database.json data/users_database.json` để loại bỏ việc theo dõi tệp nhạy cảm khỏi bộ nhớ tạm Git mà vẫn giữ nguyên tệp cục bộ trên máy chủ.

---

### 2.3. Lỗ hổng #3: Bảo vệ các Điểm cuối AI (Rate Limiting, Scheme Enforcement & Token Guard)

- **Mức độ nghiêm trọng**: **MEDIUM (CVSS v3.1: 5.3)**
- **Vị trí tệp**: `server.js` (`checkAiEndpointSecurity`, các endpoint `/api/ai/explain-mistake` và `/api/ai/ask-tutor`).
- **Mô tả chi tiết & Phát hiện kiểm toán Iteration 2**:
  Hai tuyến API xử lý AI phân tích lỗi câu hỏi và gia sư trực tuyến cần được bảo vệ chặt chẽ trước nguy cơ bot spam cạn kiệt tài nguyên API AI và các kỹ thuật vượt rào xác thực:
  1. *Lỗ hổng Bypass xác thực khi gửi Header dị dạng*: Trong đợt kiểm thử đối kháng Iteration 1, Challenger 2 phát hiện điều kiện kiểm tra `if (authHeader && authHeader.startsWith('Bearer '))` có thể bị vượt qua nếu client gửi:
     - `Authorization: Bearer ` (chuỗi token trống được HTTP parser tự động cắt tỉa còn `'Bearer'`)
     - `Authorization: Basic dXNlcjpwYXNz` (scheme không được hỗ trợ)
     - `Authorization: bearer <token>` (scheme viết chữ thường)
     Các trường hợp trên khiến kiểm tra `startsWith('Bearer ')` trả về `false`, làm cho khối xác thực bị bỏ qua hoàn toàn và yêu cầu được xử lý như khách (HTTP 200) thay vì bị từ chối với HTTP 401 Unauthorized theo chuẩn RFC 7235 / RFC 9110.
- **Biện pháp khắc phục đã triển khai (Gia cố toàn diện Iteration 2)**:
  1. Xây dựng và chuẩn hóa hàm kiểm soát tập trung `checkAiEndpointSecurity(req, res)`:
     - **Bắt buộc Scheme Bearer chuẩn**: Kiểm tra tiêu đề `Authorization` không phân biệt hoa thường (`/^bearer(\s+.*)?$/i`). Nếu client cung cấp scheme không hỗ trợ (e.g., `Basic ...`, `Digest ...`, hoặc tên scheme lạ), máy chủ lập tức từ chối với mã **HTTP 401 Unauthorized** và thông điệp: `{ success: false, error: 'Scheme xác thực không được hỗ trợ hoặc tiêu đề không hợp lệ.' }`.
     - **Bắt lỗi Token rỗng**: Nếu sau khi loại bỏ tiền tố Bearer mà chuỗi token trống (`!token`), máy chủ lập tức từ chối với mã **HTTP 401 Unauthorized**: `{ success: false, error: 'Token xác thực không được để trống.' }`.
     - **Kiểm tra phiên làm việc**: Token hợp lệ được xác minh qua `getSession(token)`. Nếu phiên không tồn tại, đã hết hạn hoặc sai cấu trúc phiên bản, máy chủ từ chối với mã **HTTP 401 Unauthorized**: `{ success: false, error: 'Phiên làm việc không hợp lệ hoặc đã hết hạn.' }`.
     - **Hỗ trợ truy cập Khách an toàn**: Nếu request hoàn toàn không gửi tiêu đề `Authorization` (hoặc chuỗi rỗng), hệ thống cho phép truy cập dưới tư cách khách (guest) nhưng chịu sự kiểm soát nghiêm ngặt của bộ giới hạn tần suất theo địa chỉ IP.
     - **Giới hạn Tần suất IP (IP Rate Limiting)**: Áp dụng thuật toán sliding-window theo từng phút cho mỗi địa chỉ IP. Thu dọn bộ nhớ tự động định kỳ mỗi 60 giây và giới hạn dung lượng lưu trữ tối đa 5.000 IP (chống rò rỉ RAM).
     - **Xử lý Vượt ngưỡng**: Khi vượt quá số request tối đa cho phép trong 1 phút, trả về mã **HTTP 429 Too Many Requests**, kèm tiêu đề chuẩn RFC `Retry-After: 60` và thông báo tiếng Việt rõ ràng.
  2. Gắn bộ lọc `checkAiEndpointSecurity` vào cả hai tuyến:
     - `POST /api/ai/explain-mistake`
     - `POST /api/ai/ask-tutor`

---

## 3. KẾT QUẢ KIỂM THỬ XÁC NHẬN TỰ ĐỘNG (VERIFICATION EVIDENCE)

Toàn bộ các biện pháp gia cố đã được viết thành các bộ kiểm thử độc lập và thực thi trên môi trường máy chủ chạy thực tế:
1. `tests/adversarial_m4_challenger2.test.js`: Kiểm thử đối kháng AI Gateway, chống vượt rào Auth Header, Rate Limit 429, khả năng chịu tải 52MB, và độ ổn định các tuyến cốt lõi.
2. `tests/test_milestone4_security_audit.js`: Kiểm thử toàn diện 4 hạng mục của Milestone 4.
3. `tests/adversarial_auth_probe.test.js`: Kiểm thử đối kháng luồng đặt lại mật khẩu và tính toàn vẹn CSDL.
4. `tests/adversarial_ai_gateway.test.js`: Kiểm thử sức bền và dự phòng ngoại tuyến của AI Engine.

### 3.1. Kết quả kiểm thử đối kháng Challenger 2 (tests/adversarial_m4_challenger2.test.js)
```powershell
node tests/adversarial_m4_challenger2.test.js
```
```
========================================================================
   ADVERSARIAL CHALLENGER 2: AI DEFENSE & FUNCTIONAL STABILITY AUDIT   
========================================================================

▶ [CHAL-01] Malformed JSON payload returns HTTP 400 without crashing server -> ✅ PASS
▶ [CHAL-02] Malformed JSON on /api/ai/ask-tutor returns HTTP 400 without crash -> ✅ PASS
▶ [CHAL-03] Empty string payload to /api/ai/explain-mistake returns HTTP 400 -> ✅ PASS
▶ [CHAL-04] Empty JSON object {} to /api/ai/explain-mistake returns HTTP 400 -> ✅ PASS
▶ [CHAL-05] Empty question & context to /api/ai/ask-tutor returns HTTP 400 -> ✅ PASS
▶ [CHAL-06] Oversized payload exceeding 50MB returns HTTP 413 or destroys connection safely -> ✅ PASS
▶ [CHAL-07] Authorization: Bearer invalid_fake_token must be REJECTED with HTTP 401 -> ✅ PASS
▶ [CHAL-08] Authorization: Bearer <empty> must be REJECTED with HTTP 401 -> ✅ PASS
▶ [CHAL-09] Authorization: Basic xxx must be REJECTED with HTTP 401 -> ✅ PASS
▶ [CHAL-10] Authorization: bearer invalid_token (lowercase) must be REJECTED with HTTP 401 -> ✅ PASS
▶ [CHAL-11] Flood /api/ai/explain-mistake past rate limit -> Returns HTTP 429 & Retry-After: 60 -> ✅ PASS
▶ [CHAL-12] Subsequent request to /api/ai/ask-tutor while throttled also returns HTTP 429 -> ✅ PASS
▶ [CHAL-13] Rate limit Map caps size at 5000 entries and prevents unbounded memory growth -> ✅ PASS
▶ [CHAL-14] Concurrent burst (100 requests) to /health operates with 100% 200 OK -> ✅ PASS
▶ [CHAL-15] Concurrent burst (100 requests) to /api/ping operates with 100% 200 OK -> ✅ PASS
▶ [CHAL-16] Burst (50 requests) to /api/ets2026/list returns 100% 200 OK with 10 full tests -> ✅ PASS
▶ [CHAL-17] Boundary testing on /api/ets2026/test/:num (test 01 to 10, invalid, negative, string) -> ✅ PASS
▶ [CHAL-18] Static Daily Dictation data routes operate reliably and resist path traversal -> ✅ PASS
▶ [CHAL-19] Zero uncaught exceptions and zero unhandled promise rejections recorded -> ✅ PASS

========================================================================
  ADVERSARIAL SUITE SUMMARY: 19/19 TESTS PASSED | 0 VULNERABILITIES
========================================================================
```

### 3.2. Kết quả kiểm thử an ninh tổng hợp (tests/test_milestone4_security_audit.js)
```powershell
node tests/test_milestone4_security_audit.js
```
```

### Nhật ký kết quả kiểm thử (Verbatim Output):
```
================================================================
  MILESTONE 4: SECURITY HARDENING & FUNCTIONAL AUDIT VERIFICATION
================================================================

--- 1. Testing Database Sanitization & .gitignore ---
  ✅ [PASS] 1.1 sessions_database.json is valid, well-formed JSON
  ✅ [PASS] 1.2 sessions_database.json contains 0 exposed static or test tokens
  ✅ [PASS] 1.3 sessions_database.json corrupted [object Object] timestamp is resolved
  ✅ [PASS] 1.4 .gitignore ignores sensitive databases, credentials and state files

--- Starting Live Server Instance on Dynamic Port ---
Server started successfully on http://127.0.0.1:65533

--- 2. Testing Password Reset Vulnerability Remediation ---
  ✅ [PASS] 2.1 Arbitrary unauthenticated password reset without credentials is REJECTED (HTTP 401)
  ✅ [PASS] 2.2 Unauthenticated password reset with WRONG currentPassword is REJECTED (HTTP 401)
  ✅ [PASS] 2.3 Password reset with invalid newPassword (< 6 chars) is REJECTED (HTTP 400)
  ✅ [PASS] 2.4 Unauthenticated password reset with CORRECT currentPassword SUCCEEDS (HTTP 200)
  ✅ [PASS] 2.5 Authenticated password reset via active session token SUCCEEDS (HTTP 200)
  ✅ [PASS] 2.6 Responses NEVER leak password hashes or internal database state

--- 3. Testing AI Endpoints Protection & Rate Limiting ---
  ✅ [PASS] 3.1 AI endpoint /api/ai/explain-mistake with invalid Bearer token is REJECTED (HTTP 401)
  ✅ [PASS] 3.2 AI endpoint /api/ai/ask-tutor with invalid Bearer token is REJECTED (HTTP 401)
  ✅ [PASS] 3.3 AI endpoint rate limiting triggers HTTP 429 when threshold exceeded

--- 4. Conducting Full Functional Route Audit (Zero Crashes) ---
  ✅ [PASS] 4.1 Health Check / System Status routes operate reliably
  ✅ [PASS] 4.2 Auth status routes operate reliably
  ✅ [PASS] 4.3 ETS 2026 routes operate reliably
  ✅ [PASS] 4.4 Daily Dictation static data assets operate reliably
  ✅ [PASS] 4.5 Dictionary and vocabulary lookup routes operate reliably

--- Stopping Server Instance ---

================================================================
TOTAL AUDIT VERIFICATION TESTS: 18
PASSED: 18
FAILED: 0
================================================================

🎉 ALL MILESTONE 4 AUDIT TESTS PASSED WITH 100% SUCCESS!
```

### 3.3. Kết quả kiểm thử đối kháng Auth & DB (tests/adversarial_auth_probe.test.js)
```powershell
node tests/adversarial_auth_probe.test.js
```
```
================================================================
TOTAL ADVERSARIAL AUTH TESTS: 23
PASSED: 23
FAILED: 0
================================================================

🎉 ALL ADVERSARIAL ATTACKS SUCCESSFULLY DEFENDED!
```

### 3.4. Kết quả kiểm thử đối kháng AI Gateway Engine (tests/adversarial_ai_gateway.test.js)
```powershell
node tests/adversarial_ai_gateway.test.js
```
```
================================================================
TOTAL ADVERSARIAL TESTS: 57
PASSED: 57
FAILED: 0
================================================================
```

---

## 4. MA TRẬN PHÂN LOẠI & ĐÁNH GIÁ RỦI RO SAU GIA CỐ

| Phân hệ / Lỗ hổng | Rủi ro trước kiểm toán | Biện pháp đã thực hiện | Rủi ro sau khắc phục | Trạng thái |
|---|---|---|---|---|
| `POST /api/auth/reset-password` | **CRITICAL** (Chiếm đoạt tài khoản tùy ý) | Yêu cầu phiên hợp lệ hoặc xác minh mật khẩu hiện tại bằng `scrypt` | **LOW** (Bảo vệ đa lớp) | ✅ Đã đóng |
| Rò rỉ token kiểm thử trong DB | **HIGH** (Lộ lọt khóa xác thực cấp cao) | Xóa toàn bộ token tĩnh, sửa lỗi timestamp, chuẩn hóa JSON | **NEGLIGIBLE** (0 token rò rỉ) | ✅ Đã đóng |
| Quản lý kho mã nguồn Git | **HIGH** (Nguy cơ lộ CSDL người dùng lên remote) | Bổ sung CSDL vào `.gitignore`, xóa cache tracking của Git | **NEGLIGIBLE** (Không bao giờ commit DB) | ✅ Đã đóng |
| AI Gateway `/api/ai/*` | **MEDIUM** (Tấn công cạn kiệt tài nguyên) | Áp dụng Sliding-window Rate Limit (HTTP 429) & Token Check (HTTP 401) | **LOW** (Chống spam hiệu quả) | ✅ Đã đóng |
| Bypass Xác thực AI qua Malformed Header | **HIGH** (Bỏ qua gate 401 khi dùng Basic, Bearer rỗng, hoặc lowercase) | Chuẩn hóa regex `/^bearer(\s+.*)?$/i`, từ chối scheme lạ với 401, bắt token rỗng | **NEGLIGIBLE** (100% 401 khi auth không hợp lệ) | ✅ Đã đóng |
| Lộ lọt thông tin mã lỗi | **LOW** (Lộ cấu trúc nội bộ máy chủ) | Lọc bỏ thông báo ngoại lệ chi tiết, thông điệp an toàn, chuẩn hóa mã trạng thái | **NEGLIGIBLE** | ✅ Đã đóng |

---

## 5. KẾT LUẬN KIỂM TOÁN AN NINH

Hệ thống TOEIC Web Application (Study Studio 2026) đã hoàn thành xuất sắc toàn bộ các chỉ tiêu gia cố an ninh của Milestone 4. Không còn bất kỳ lỗ hổng bảo mật nghiêm trọng nào tồn tại trong luồng đặt lại mật khẩu, cơ sở dữ liệu làm việc đã được làm sạch và bảo vệ an toàn, các điểm cuối nhạy cảm AI và người dùng đã được trang bị rào chắn xác thực và chống nghẽn mạng đáng tin cậy. Hệ thống sẵn sàng cho các bài kiểm tra tích hợp toàn diện tiếp theo.
