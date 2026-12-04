(function (window) {
  'use strict';

  // Original, independently authored Reading practice.
  // No ETS/Cambridge/test-prep publisher passages, answer keys, or audio are embedded here.
  const meta = Object.freeze({
    id: 'reading-independent-v1',
    version: '2.0.0',
    contentType: 'original',
    rights: 'Original text and questions authored for this project',
    externalSources: ['kdeppaei/toeic-question-ocean (MIT License)'],
    language: 'English passages with full Vietnamese translations and explanations in bilingual mode'
  });

  const q5 = [
    { id:'ind_p5_001', part:5, qNum:101, topic:'word_form', q:'The operations manager reviewed the monthly report ------- before sending it to the director.', options:['A. careful','B. carefully','C. care','D. carefulness'], ans:1, ansLetter:'B', translation_vi:'Người quản lý vận hành đã xem xét báo cáo hàng tháng một cách cẩn thận trước khi gửi cho giám đốc.', explanation_vi:'Carefully là trạng từ, bổ nghĩa cho động từ reviewed. Sau động từ cần mô tả cách người quản lý xem xét báo cáo.' },
    { id:'ind_p5_002', part:5, qNum:102, topic:'tenses_voice', q:'The new customer service desk ------- next Monday at the main entrance.', options:['A. opens','B. opened','C. will open','D. opening'], ans:2, ansLetter:'C', translation_vi:'Quầy dịch vụ khách hàng mới sẽ mở cửa vào thứ Hai tuần tới tại lối vào chính.', explanation_vi:'Next Monday chỉ thời điểm tương lai. Will open diễn tả sự kiện sẽ diễn ra.' },
    { id:'ind_p5_003', part:5, qNum:103, topic:'prep_conj', q:'All invoices must be submitted ------- the fifth day of each month.', options:['A. by','B. among','C. during','D. beside'], ans:0, ansLetter:'A', translation_vi:'Tất cả hóa đơn phải được nộp chậm nhất vào ngày thứ năm của mỗi tháng.', explanation_vi:'By chỉ hạn chót: hóa đơn phải được nộp chậm nhất vào ngày thứ năm.' },
    { id:'ind_p5_004', part:5, qNum:104, topic:'word_form', q:'The company is seeking an ------- candidate with experience in inventory control.', options:['A. experience','B. experienced','C. experiencing','D. experiences'], ans:1, ansLetter:'B', translation_vi:'Công ty đang tìm kiếm một ứng viên có kinh nghiệm kiểm soát hàng tồn kho.', explanation_vi:'Experienced là tính từ đứng trước danh từ candidate, mang nghĩa có kinh nghiệm.' },
    { id:'ind_p5_005', part:5, qNum:105, topic:'vocabulary', q:'The supplier agreed to ------- the damaged items at no additional cost.', options:['A. replace','B. attend','C. reserve','D. attend to'], ans:0, ansLetter:'A', translation_vi:'Nhà cung cấp đồng ý thay thế các mặt hàng bị hư hỏng mà không tính thêm chi phí.', explanation_vi:'Replace nghĩa là thay thế. Nhà cung cấp đồng ý thay các mặt hàng bị hư hỏng.' },
    { id:'ind_p5_006', part:5, qNum:106, topic:'prep_conj', q:'The training session was postponed ------- the instructor was ill.', options:['A. although','B. because','C. unless','D. despite'], ans:1, ansLetter:'B', translation_vi:'Buổi đào tạo đã bị hoãn vì giảng viên bị ốm.', explanation_vi:'Because nối mệnh đề nguyên nhân: buổi đào tạo bị hoãn vì giảng viên bị ốm.' },
    { id:'ind_p5_007', part:5, qNum:107, topic:'word_form', q:'Please keep this receipt for ------- purposes.', options:['A. refer','B. reference','C. referred','D. referring'], ans:1, ansLetter:'B', translation_vi:'Vui lòng giữ lại biên lai này để tiện tra cứu và đối chiếu.', explanation_vi:'Reference là danh từ trong cụm for reference purposes, nghĩa là để tiện tra cứu/đối chiếu.' },
    { id:'ind_p5_008', part:5, qNum:108, topic:'tenses_voice', q:'By the time the guests arrive, the catering team ------- the dining area.', options:['A. prepares','B. prepared','C. will have prepared','D. has preparing'], ans:2, ansLetter:'C', translation_vi:'Khi khách đến, đội ngũ phục vụ ăn uống sẽ hoàn tất việc chuẩn bị khu vực dùng bữa.', explanation_vi:'By the time kết hợp với một mốc tương lai thường dùng tương lai hoàn thành để diễn tả việc đã xong trước mốc đó.' },
    { id:'ind_p5_009', part:5, qNum:109, topic:'vocabulary', q:'The revised schedule is available on the company -------.', options:['A. portal','B. portion','C. portrait','D. parcel'], ans:0, ansLetter:'A', translation_vi:'Lịch trình đã được chỉnh sửa có sẵn trên cổng thông tin của công ty.', explanation_vi:'Company portal là cổng thông tin nội bộ của công ty.' },
    { id:'ind_p5_010', part:5, qNum:110, topic:'prep_conj', q:'Employees may work remotely ------- they receive approval from their supervisors.', options:['A. provided that','B. in spite of','C. rather than','D. as soon as possible'], ans:0, ansLetter:'A', translation_vi:'Nhân viên có thể làm việc từ xa với điều kiện họ nhận được sự chấp thuận từ người giám sát.', explanation_vi:'Provided that có nghĩa là với điều kiện là; theo sau là một mệnh đề.' },
    { id:'ind_p5_011', part:5, qNum:111, topic:'word_form', q:'The proposal contains several ------- suggestions for reducing delivery costs.', options:['A. practice','B. practical','C. practically','D. practiced'], ans:1, ansLetter:'B', translation_vi:'Đề xuất này bao gồm một số gợi ý thiết thực nhằm giảm chi phí giao hàng.', explanation_vi:'Practical là tính từ bổ nghĩa cho danh từ suggestions.' },
    { id:'ind_p5_012', part:5, qNum:112, topic:'tenses_voice', q:'The annual safety inspection ------- by an external specialist last week.', options:['A. conducts','B. conducted','C. was conducted','D. is conducting'], ans:2, ansLetter:'C', translation_vi:'Đợt kiểm tra an toàn hằng năm đã được một chuyên gia bên ngoài tiến hành vào tuần trước.', explanation_vi:'Last week là quá khứ; chủ ngữ inspection nhận hành động nên dùng bị động quá khứ đơn was conducted.' },
    { id:'ind_p5_013', part:5, qNum:113, topic:'vocabulary', q:'A detailed map is included to help visitors locate the ------- entrance.', options:['A. appropriate','B. appropriately','C. appropriateness','D. appropriated'], ans:0, ansLetter:'A', translation_vi:'Một tấm bản đồ chi tiết được đính kèm để giúp khách tham quan tìm đúng lối vào.', explanation_vi:'Appropriate là tính từ đứng trước entrance, nghĩa là phù hợp/đúng vị trí.' },
    { id:'ind_p5_014', part:5, qNum:114, topic:'prep_conj', q:'The discount applies to orders placed ------- the end of August.', options:['A. until','B. across','C. beside','D. among'], ans:0, ansLetter:'A', translation_vi:'Mức giảm giá áp dụng cho các đơn hàng được đặt đến hết tháng Tám.', explanation_vi:'Until chỉ mốc thời gian kết thúc: ưu đãi áp dụng cho đơn đặt đến hết tháng Tám.' },
    { id:'ind_p5_015', part:5, qNum:115, topic:'word_form', q:'The director requested a ------- summary of the project’s current expenses.', options:['A. concise','B. concisely','C. conciseness','D. concision'], ans:0, ansLetter:'A', translation_vi:'Giám đốc yêu cầu một bản tóm tắt ngắn gọn về các khoản chi phí hiện tại của dự án.', explanation_vi:'Concise là tính từ bổ nghĩa cho summary, nghĩa là ngắn gọn, súc tích.' },
    { id:'ind_p5_016', part:5, qNum:116, topic:'vocabulary', q:'Customers can track their packages using the code printed on the shipping -------.', options:['A. label','B. lecture','C. ladder','D. layer'], ans:0, ansLetter:'A', translation_vi:'Khách hàng có thể theo dõi các gói hàng bằng mã được in trên nhãn vận chuyển.', explanation_vi:'Shipping label là nhãn vận chuyển, thường có mã để theo dõi bưu kiện.' },
    { id:'ind_p5_017', part:5, qNum:117, topic:'word_form', q:'The safety committee considers regular equipment checks ------- important.', options:['A. extreme','B. extremely','C. extremity','D. extremest'], ans:1, ansLetter:'B', translation_vi:'Ủy ban an toàn cho rằng việc kiểm tra thiết bị định kỳ là vô cùng quan trọng.', explanation_vi:'Extremely là trạng từ bổ nghĩa cho tính từ important.' },
    { id:'ind_p5_018', part:5, qNum:118, topic:'tenses_voice', q:'A series of interviews ------- scheduled for the second week of May.', options:['A. are','B. have','C. is','D. were being'], ans:2, ansLetter:'C', translation_vi:'Một loạt buổi phỏng vấn được lên lịch vào tuần thứ hai của tháng Năm.', explanation_vi:'Chủ ngữ chính là a series (số ít), nên dùng is scheduled.' },
    { id:'ind_p5_019', part:5, qNum:119, topic:'prep_conj', q:'All contractors must comply ------- the updated site regulations.', options:['A. at','B. with','C. from','D. over'], ans:1, ansLetter:'B', translation_vi:'Tất cả nhà thầu phải tuân thủ các quy định công trường đã cập nhật.', explanation_vi:'Comply with là cụm động từ cố định, nghĩa là tuân thủ.' },
    { id:'ind_p5_020', part:5, qNum:120, topic:'word_form', q:'The new inventory system is more ------- than the previous version.', options:['A. reliability','B. reliable','C. reliably','D. rely'], ans:1, ansLetter:'B', translation_vi:'Hệ thống quản lý tồn kho mới đáng tin cậy hơn phiên bản trước.', explanation_vi:'Sau more và trước than cần tính từ reliable để tạo cấu trúc so sánh hơn.' },
    { id:'ind_p5_021', part:5, qNum:121, topic:'tenses_voice', q:'Ms. Ortega ------- with the company since 2019.', options:['A. works','B. worked','C. has worked','D. is working'], ans:2, ansLetter:'C', translation_vi:'Bà Ortega đã làm việc với công ty kể từ năm 2019.', explanation_vi:'Since + mốc thời gian thường đi với hiện tại hoàn thành để diễn tả hành động bắt đầu trong quá khứ và còn liên quan đến hiện tại.' },
    { id:'ind_p5_022', part:5, qNum:122, topic:'prep_conj', q:'------- the weather was unfavorable, the outdoor exhibition attracted many visitors.', options:['A. Despite','B. Because of','C. Although','D. During'], ans:2, ansLetter:'C', translation_vi:'Mặc dù thời tiết không thuận lợi, triển lãm ngoài trời vẫn thu hút nhiều khách tham quan.', explanation_vi:'Although đứng trước một mệnh đề có chủ ngữ và động từ; despite và because of thường theo sau bởi cụm danh từ.' },
    { id:'ind_p5_023', part:5, qNum:123, topic:'vocabulary', q:'Please contact the reception desk for ------- information about the seminar.', options:['A. further','B. fartherly','C. furthest','D. far'], ans:0, ansLetter:'A', translation_vi:'Vui lòng liên hệ quầy lễ tân để biết thêm thông tin về hội thảo.', explanation_vi:'Further information là cụm tự nhiên trong thông báo, nghĩa là thông tin bổ sung.' },
    { id:'ind_p5_024', part:5, qNum:124, topic:'word_form', q:'Products ------- in the climate-controlled room are ready for inspection.', options:['A. storing','B. stored','C. store','D. storage'], ans:1, ansLetter:'B', translation_vi:'Các sản phẩm được lưu trữ trong phòng kiểm soát nhiệt độ đã sẵn sàng để kiểm tra.', explanation_vi:'Stored là quá khứ phân từ rút gọn mệnh đề quan hệ bị động: products that are stored.' },
    { id:'ind_p5_025', part:5, qNum:125, topic:'word_form', q:'The regional office has ------- improved its document-processing time.', options:['A. significant','B. significance','C. significantly','D. signify'], ans:2, ansLetter:'C', translation_vi:'Văn phòng khu vực đã cải thiện đáng kể thời gian xử lý tài liệu.', explanation_vi:'Significantly là trạng từ bổ nghĩa cho động từ improved.' },
    { id:'ind_p5_026', part:5, qNum:126, topic:'tenses_voice', q:'We appreciate ------- your comments on the proposed schedule.', options:['A. receive','B. received','C. receiving','D. receives'], ans:2, ansLetter:'C', translation_vi:'Chúng tôi trân trọng việc nhận được ý kiến của bạn về lịch trình dự kiến.', explanation_vi:'Appreciate thường được theo sau bởi danh từ hoặc danh động từ V-ing.' },
    { id:'ind_p5_027', part:5, qNum:127, topic:'prep_conj', q:'The employee ------- proposal was selected will lead the implementation team.', options:['A. who','B. whose','C. which','D. whom'], ans:1, ansLetter:'B', translation_vi:'Nhân viên có đề xuất được lựa chọn sẽ dẫn dắt nhóm triển khai.', explanation_vi:'Whose là đại từ quan hệ sở hữu, đứng trước danh từ proposal.' },
    { id:'ind_p5_028', part:5, qNum:128, topic:'word_form', q:'The museum publishes an ------- report on visitor attendance.', options:['A. annually','B. annual','C. annualize','D. annualizedly'], ans:1, ansLetter:'B', translation_vi:'Bảo tàng xuất bản báo cáo hằng năm về lượng khách tham quan.', explanation_vi:'Annual là tính từ bổ nghĩa cho danh từ report.' },
    { id:'ind_p5_029', part:5, qNum:129, topic:'prep_conj', q:'The package includes a user guide as well as ------- replacement parts.', options:['A. several','B. much','C. any of','D. every'], ans:0, ansLetter:'A', translation_vi:'Gói sản phẩm bao gồm hướng dẫn sử dụng cũng như một số linh kiện thay thế.', explanation_vi:'Several là từ hạn định dùng với danh từ đếm được số nhiều replacement parts.' },
    { id:'ind_p5_030', part:5, qNum:130, topic:'tenses_voice', q:'The construction project ------- to finish before the holiday season begins.', options:['A. expects','B. is expected','C. expecting','D. has expecting'], ans:1, ansLetter:'B', translation_vi:'Dự án xây dựng được kỳ vọng sẽ hoàn thành trước khi mùa nghỉ lễ bắt đầu.', explanation_vi:'Chủ ngữ project nhận sự kỳ vọng, nên dùng bị động is expected.' },
    { id:'ind_p5_031', part:5, qNum:131, topic:'vocabulary', q:'The design team worked overtime to meet the ------- for the product launch.', options:['A. deadline','B. headline','C. shoreline','D. guideline'], ans:0, ansLetter:'A', translation_vi:'Nhóm thiết kế đã làm thêm giờ để kịp thời hạn ra mắt sản phẩm.', explanation_vi:'Meet a deadline là cụm từ cố định, nghĩa là hoàn thành đúng hạn.' },
    { id:'ind_p5_032', part:5, qNum:132, topic:'tenses_voice', q:'Neither the department manager nor the assistants ------- available this afternoon.', options:['A. is','B. was','C. are','D. be'], ans:2, ansLetter:'C', translation_vi:'Chiều nay cả trưởng bộ phận lẫn các trợ lý đều không có mặt.', explanation_vi:'Với neither...nor, động từ thường hòa hợp với chủ ngữ gần nó nhất; assistants là số nhiều nên dùng are.' },
    { id:'ind_p5_033', part:5, qNum:133, topic:'prep_conj', q:'------- the short notice, most employees were able to attend the briefing.', options:['A. Although','B. Despite','C. Because','D. Unless'], ans:1, ansLetter:'B', translation_vi:'Mặc dù được thông báo trong thời gian ngắn, phần lớn nhân viên vẫn có thể tham dự buổi phổ biến.', explanation_vi:'Despite theo sau bởi cụm danh từ the short notice; although/because/unless cần mệnh đề.' },
    { id:'ind_p5_034', part:5, qNum:134, topic:'vocabulary', q:'The online training materials are available ------- all registered participants.', options:['A. to','B. at','C. among','D. toward'], ans:0, ansLetter:'A', translation_vi:'Tài liệu đào tạo trực tuyến dành cho tất cả người tham gia đã đăng ký.', explanation_vi:'Available to someone nghĩa là sẵn có/dành cho ai.' },
    { id:'ind_p5_035', part:5, qNum:135, topic:'prep_conj', q:'The purchase order cannot be processed ------- the supervisor approves it.', options:['A. because','B. unless','C. whereas','D. despite'], ans:1, ansLetter:'B', translation_vi:'Đơn đặt hàng không thể được xử lý trừ khi người giám sát phê duyệt.', explanation_vi:'Unless có nghĩa là if not (trừ khi), phù hợp với ý điều kiện cần để xử lý đơn.' },
    { id:'ind_p5_036', part:5, qNum:136, topic:'tenses_voice', q:'Over the past three years, the company ------- its distribution network across the region.', options:['A. expands','B. expanded','C. has expanded','D. is expand'], ans:2, ansLetter:'C', translation_vi:'Trong ba năm qua, công ty đã mở rộng mạng lưới phân phối trên toàn khu vực.', explanation_vi:'Over the past three years chỉ khoảng thời gian kéo dài đến hiện tại, phù hợp với hiện tại hoàn thành.' },
    { id:'ind_p5_037', part:5, qNum:137, topic:'prep_conj', q:'The software stores backup copies automatically ------- employees can recover recent files.', options:['A. so that','B. even though','C. in case of','D. rather than'], ans:0, ansLetter:'A', translation_vi:'Phần mềm tự động lưu bản sao dự phòng để nhân viên có thể khôi phục các tệp gần đây.', explanation_vi:'So that nối mệnh đề chỉ mục đích và thường theo sau bởi chủ ngữ + động từ.' },
    { id:'ind_p5_038', part:5, qNum:138, topic:'word_form', q:'The revised policy resulted in ------- customer complaints than the previous one.', options:['A. less','B. fewer','C. fewest','D. little'], ans:1, ansLetter:'B', translation_vi:'Chính sách sửa đổi giúp số khiếu nại của khách hàng ít hơn chính sách trước.', explanation_vi:'Complaints là danh từ đếm được số nhiều, vì vậy dùng fewer thay vì less.' },
    { id:'ind_p5_039', part:5, qNum:139, topic:'prep_conj', q:'------- the final inspection is complete, the equipment may be shipped to the branch office.', options:['A. Once','B. During','C. Despite','D. Among'], ans:0, ansLetter:'A', translation_vi:'Ngay khi việc kiểm tra cuối cùng hoàn tất, thiết bị có thể được chuyển đến văn phòng chi nhánh.', explanation_vi:'Once có nghĩa là ngay khi/sau khi; theo sau là mệnh đề hoàn chỉnh.' },
    { id:'ind_p5_040', part:5, qNum:140, topic:'vocabulary', q:'All travel expenses require prior ------- from the finance department.', options:['A. approve','B. approving','C. approval','D. approved'], ans:2, ansLetter:'C', translation_vi:'Tất cả chi phí đi lại cần có sự phê duyệt trước từ bộ phận tài chính.', explanation_vi:'Prior là tính từ bổ nghĩa cho danh từ approval trong cụm prior approval.' },
    { id:'ind_p5_041', part:5, qNum:141, topic:'tenses_voice', q:'Had the supplier notified us earlier, we ------- alternative transportation.', options:['A. arranged','B. will arrange','C. would have arranged','D. arrange'], ans:2, ansLetter:'C', translation_vi:'Nếu nhà cung cấp báo cho chúng tôi sớm hơn, chúng tôi đã thu xếp phương án vận chuyển thay thế.', explanation_vi:'Đảo ngữ câu điều kiện loại 3 (Had + S + V3/ed), mệnh đề chính dùng would have + V3/ed.' },
    { id:'ind_p5_042', part:5, qNum:142, topic:'word_form', q:'The committee recommended that the safety protocol ------- revised before winter.', options:['A. is','B. be','C. was','D. being'], ans:1, ansLetter:'B', translation_vi:'Ủy ban khuyến nghị rằng quy trình an toàn cần được rà soát sửa đổi trước mùa đông.', explanation_vi:'Thức giả định Subjunctive sau recommend that S + (should) + V-bare (be revised).' },
    { id:'ind_p5_043', part:5, qNum:143, topic:'word_form', q:'------- by unexpected heavy rainfall, the outdoor product launch still drew large crowds.', options:['A. Delaying','B. Delayed','C. Delay','D. Delays'], ans:1, ansLetter:'B', translation_vi:'Mặc dù bị trì hoãn bởi cơn mưa lớn bất ngờ, buổi ra mắt sản phẩm ngoài trời vẫn thu hút đông đảo khách tham dự.', explanation_vi:'Rút gọn mệnh đề trạng ngữ mang nghĩa bị động (being delayed) dùng quá khứ phân từ Delayed.' },
    { id:'ind_p5_044', part:5, qNum:144, topic:'vocabulary', q:'The auditing team identified a minor ------- between the inventory list and the warehouse count.', options:['A. discrepancy','B. proximity','C. hospitality','D. prosperity'], ans:0, ansLetter:'A', translation_vi:'Nhóm kiểm toán phát hiện một sự chênh lệch nhỏ giữa danh sách tồn kho và số đếm thực tế tại kho.', explanation_vi:'Discrepancy nghĩa là sự khác biệt/chênh lệch số liệu.' },
    { id:'ind_p5_045', part:5, qNum:145, topic:'prep_conj', q:'Only after the director signs the contract ------- the production phase begin.', options:['A. can','B. the team can','C. able','D. has'], ans:0, ansLetter:'A', translation_vi:'Chỉ sau khi giám đốc ký hợp đồng thì giai đoạn sản xuất mới có thể bắt đầu.', explanation_vi:'Cụm Only after đứng đầu câu đòi hỏi đảo trợ động từ (can) lên trước chủ ngữ.' },
    { id:'ind_p5_046', part:5, qNum:146, topic:'vocabulary', q:'All laboratory technicians must undergo ------- safety training once a year.', options:['A. mandatory','B. hesitant','C. fragile','D. obsolete'], ans:0, ansLetter:'A', translation_vi:'Tất cả kỹ thuật viên phòng thí nghiệm phải trải qua khóa đào tạo an toàn bắt buộc mỗi năm một lần.', explanation_vi:'Mandatory có nghĩa là bắt buộc theo quy định.' },
    { id:'ind_p5_047', part:5, qNum:147, topic:'prep_conj', q:'------- its compact size, the new printer operates significantly faster than earlier models.', options:['A. Although','B. Whereas','C. Notwithstanding','D. Because'], ans:2, ansLetter:'C', translation_vi:'Mặc dù có kích thước nhỏ gọn, mẫu máy in mới hoạt động nhanh hơn đáng kể so với các đời trước.', explanation_vi:'Notwithstanding (+ cụm danh từ) mang nghĩa mặc dù, tương đương Despite.' },
    { id:'ind_p5_048', part:5, qNum:148, topic:'word_form', q:'Employees who attend five ------- workshops will receive an advanced certificate.', options:['A. consecutive','B. consecutively','C. consequence','D. consequent'], ans:0, ansLetter:'A', translation_vi:'Nhân viên tham dự năm buổi hội thảo liên tiếp sẽ nhận được chứng chỉ nâng cao.', explanation_vi:'Consecutive là tính từ đứng trước workshops, nghĩa là liên tiếp nhau.' },
    { id:'ind_p5_049', part:5, qNum:149, topic:'vocabulary', q:'The company will ------- staff members for approved travel and accommodation expenses.', options:['A. reimburse','B. enforce','C. suspend','D. diminish'], ans:0, ansLetter:'A', translation_vi:'Công ty sẽ hoàn trả cho nhân viên các chi phí đi lại và lưu trú đã được phê duyệt.', explanation_vi:'Reimburse someone for expenses là hoàn trả chi phí công tác.' },
    { id:'ind_p5_050', part:5, qNum:150, topic:'tenses_voice', q:'Should you encounter any technical errors, ------- our support desk immediately.', options:['A. contacting','B. contact','C. to contact','D. contacted'], ans:1, ansLetter:'B', translation_vi:'Nếu bạn gặp bất kỳ lỗi kỹ thuật nào, hãy liên hệ ngay bộ phận hỗ trợ.', explanation_vi:'Đảo ngữ điều kiện loại 1 (Should + S + V-bare), mệnh đề chính dùng thức mệnh lệnh (contact).' },
    { id:'ind_p5_051', part:5, qNum:151, topic:'word_form', q:'Strict quality inspections ensure the ------- of every exported shipment.', options:['A. consistent','B. consistently','C. consistency','D. consist'], ans:2, ansLetter:'C', translation_vi:'Các đợt kiểm tra chất lượng nghiêm ngặt bảo đảm tính đồng nhất của mọi lô hàng xuất khẩu.', explanation_vi:'Sau mạo từ the cần danh từ consistency.' },
    { id:'ind_p5_052', part:5, qNum:152, topic:'prep_conj', q:'The new warehouse was constructed ------- the main highway to reduce shipping delays.', options:['A. adjacent to','B. prior from','C. except for','D. in behalf of'], ans:0, ansLetter:'A', translation_vi:'Nhà kho mới được xây dựng ngay sát tuyến cao tốc chính để giảm trễ giao hàng.', explanation_vi:'Adjacent to nghĩa là nằm kề cận bên.' },
    { id:'ind_p5_053', part:5, qNum:153, topic:'tenses_voice', q:'Not until the final audit ended ------- able to publish the quarterly report.', options:['A. the firm was','B. was the firm','C. the firm had','D. did the firm'], ans:1, ansLetter:'B', translation_vi:'Phải đến khi đợt kiểm toán cuối kết thúc, công ty mới có thể công bố báo cáo quý.', explanation_vi:'Not until + mệnh đề thời gian ở đầu câu -> đảo ngữ mệnh đề chính: was + S + able.' },
    { id:'ind_p5_054', part:5, qNum:154, topic:'vocabulary', q:'Board members ------- approved the merger proposal without a single objection.', options:['A. unanimously','B. reluctantly','C. vaguely','D. scarcely'], ans:0, ansLetter:'A', translation_vi:'Các thành viên hội đồng quản trị đã nhất trí thông qua đề xuất sáp nhập mà không có bất kỳ ý kiến phản đối nào.', explanation_vi:'Unanimously nghĩa là đồng lòng, nhất trí 100%.' },
    { id:'ind_p5_055', part:5, qNum:155, topic:'prep_conj', q:'The warranty covers internal motor defects, ------- it excludes damage caused by misuse.', options:['A. whereas','B. therefore','C. despite','D. due to'], ans:0, ansLetter:'A', translation_vi:'Chế độ bảo hành bao gồm lỗi động cơ bên trong, trong khi đó nó loại trừ hư hỏng do dùng sai cách.', explanation_vi:'Whereas nối hai mệnh đề đối lập mang nghĩa trong khi đó.' },
    { id:'ind_p5_056', part:5, qNum:156, topic:'word_form', q:'Under the revised lease, tenants are ------- from subleasing office space without written consent.', options:['A. prohibit','B. prohibiting','C. prohibited','D. prohibition'], ans:2, ansLetter:'C', translation_vi:'Theo hợp đồng thuê đã sửa đổi, người thuê bị cấm cho thuê lại mặt bằng nếu không có văn bản đồng ý.', explanation_vi:'Cấu trúc bị động be prohibited from V-ing (bị cấm làm gì).' },
    { id:'ind_p5_057', part:5, qNum:157, topic:'vocabulary', q:'The research team released a ------- summary while full laboratory results are still being verified.', options:['A. preliminary','B. permanent','C. redundant','D. stationary'], ans:0, ansLetter:'A', translation_vi:'Nhóm nghiên cứu đã công bố bản tóm tắt sơ bộ trong lúc các kết quả phòng thí nghiệm đầy đủ vẫn đang được xác minh.', explanation_vi:'Preliminary nghĩa là sơ bộ, ban đầu trước kết luận cuối.' },
    { id:'ind_p5_058', part:5, qNum:158, topic:'tenses_voice', q:'By November, Ms. Takahashi ------- the regional logistics network for over a decade.', options:['A. leads','B. will have led','C. led','D. has been lead'], ans:1, ansLetter:'B', translation_vi:'Tính đến tháng Mười Một, bà Takahashi sẽ có hơn một thập kỷ dẫn dắt mạng lưới hậu cần khu vực.', explanation_vi:'By + mốc thời gian tương lai (By November) kết hợp với for over a decade -> tương lai hoàn thành will have led.' },
    { id:'ind_p5_059', part:5, qNum:159, topic:'vocabulary', q:'Nonprofit organizations may apply for a partial tax ------- if they meet state guidelines.', options:['A. exemption','B. hesitation','C. collision','D. acquisition'], ans:0, ansLetter:'A', translation_vi:'Các tổ chức phi lợi nhuận có thể nộp đơn xin miễn thuế một phần nếu đáp ứng quy định bang.', explanation_vi:'Tax exemption là miễn giảm thuế.' },
    { id:'ind_p5_060', part:5, qNum:160, topic:'prep_conj', q:'New cloud storage protocols were introduced so as to ------- collaboration between international branches.', options:['A. facilitate','B. deteriorate','C. complicate','D. postpone'], ans:0, ansLetter:'A', translation_vi:'Quy trình lưu trữ đám mây mới được áp dụng nhằm tạo điều kiện thuận lợi cho sự phối hợp giữa các chi nhánh quốc tế.', explanation_vi:'So as to + V-bare (facilitate: hỗ trợ, tạo thuận lợi).' },
    { id:'ind_p5_061', part:5, qNum:161, topic:'tenses_voice', q:'Seldom ------- such a rapid consensus among the regional auditors.', options:['A. we have seen','B. have we seen','C. did we saw','D. we saw'], ans:1, ansLetter:'B', translation_vi:'Hiếm khi chúng tôi chứng kiến sự đồng thuận nhanh chóng như vậy giữa các kiểm toán viên khu vực.', explanation_vi:'Trạng từ phủ định Seldom đứng đầu câu -> đảo ngữ trợ động từ have lên trước chủ ngữ we.' },
    { id:'ind_p5_062', part:5, qNum:162, topic:'tenses_voice', q:'Had the shipment departed earlier, it ------- the coastal storm entirely.', options:['A. avoids','B. avoided','C. would have avoided','D. will avoid'], ans:2, ansLetter:'C', translation_vi:'Giá như lô hàng xuất phát sớm hơn, nó đã hoàn toàn tránh được cơn bão ven biển.', explanation_vi:'Đảo ngữ câu điều kiện loại 3 (Had + S + V3), mệnh đề chính dùng would have + V3.' },
    { id:'ind_p5_063', part:5, qNum:163, topic:'tenses_voice', q:'The procurement director insisted that the supplier ------- the defective valves immediately.', options:['A. replace','B. replaces','C. replaced','D. replacing'], ans:0, ansLetter:'A', translation_vi:'Giám đốc thu mua yêu cầu nhà cung cấp phải thay thế ngay các van bị lỗi.', explanation_vi:'Thể giả định sau insist that S + V nguyên mẫu không chia (replace).' },
    { id:'ind_p5_064', part:5, qNum:164, topic:'word_form', q:'The newly revised compliance manual proved ------- across all five manufacturing sites.', options:['A. indispensably','B. indispensable','C. indispensability','D. dispense'], ans:1, ansLetter:'B', translation_vi:'Sổ tay tuân thủ mới sửa đổi tỏ ra không thể thiếu trên cả năm nhà máy sản xuất.', explanation_vi:'Sau động từ nối proved cần tính từ indispensable.' },
    { id:'ind_p5_065', part:5, qNum:165, topic:'prep_conj', q:'------- having secured initial funding, the biotech start-up delayed commercial production.', options:['A. Despite','B. Although','C. Because','D. Whereas'], ans:0, ansLetter:'A', translation_vi:'Mặc dù đã huy động được vốn ban đầu, công ty khởi nghiệp sinh học vẫn hoãn sản xuất thương mại.', explanation_vi:'Despite + cụm danh từ / danh động từ (having secured), trong khi Although/Because/Whereas cần mệnh đề.' },
    { id:'ind_p5_066', part:5, qNum:166, topic:'word_form', q:'Every proposal submitted by external consultants is subject to a ------- financial review.', options:['A. rigor','B. rigorously','C. rigorous','D. rigorize'], ans:2, ansLetter:'C', translation_vi:'Mọi đề xuất do tư vấn ngoài nộp lên đều phải trải qua thẩm định tài chính nghiêm ngặt.', explanation_vi:'Trước cụm danh từ financial review cần tính từ rigorous.' },
    { id:'ind_p5_067', part:5, qNum:167, topic:'prep_conj', q:'So complex was the regulatory filing ------- the firm retained two external tax counsel.', options:['A. as','B. that','C. than','D. which'], ans:1, ansLetter:'B', translation_vi:'Hồ sơ pháp lý phức tạp đến mức công ty đã thuê thêm hai cố vấn thuế bên ngoài.', explanation_vi:'Cấu trúc đảo ngữ nhấn mạnh So + adj + be + S + that + mệnh đề kết quả.' },
    { id:'ind_p5_068', part:5, qNum:168, topic:'word_form', q:'Ms. Chen is widely regarded as the most ------- candidate for the chief auditor post.', options:['A. qualified','B. qualify','C. qualification','D. qualifyingly'], ans:0, ansLetter:'A', translation_vi:'Bà Chen được nhìn nhận rộng rãi là ứng viên đủ năng lực nhất cho vị trí kiểm toán trưởng.', explanation_vi:'Trước danh từ candidate cần tính từ qualified (đủ tiêu chuẩn/năng lực).' },
    { id:'ind_p5_069', part:5, qNum:169, topic:'vocabulary', q:'The updated software patch addresses the memory issue, ------- overall server uptime.', options:['A. thereby improved','B. so as improving','C. thereby improving','D. in order improve'], ans:2, ansLetter:'C', translation_vi:'Bản vá phần mềm mới xử lý lỗi bộ nhớ, qua đó nâng cao thời gian hoạt động ổn định của máy chủ.', explanation_vi:'Rút gọn mệnh đề chỉ kết quả dùng thereby + V-ing.' },
    { id:'ind_p5_070', part:5, qNum:170, topic:'tenses_voice', q:'Were the board to approve the expansion today, construction ------- next quarter.', options:['A. commences','B. has commenced','C. commencing','D. would commence'], ans:3, ansLetter:'D', translation_vi:'Nếu hội đồng thông qua kế hoạch mở rộng hôm nay, việc xây dựng sẽ khởi công vào quý tới.', explanation_vi:'Đảo ngữ điều kiện loại 2: Were + S + to V, S + would + V nguyên mẫu.' }
  ];

  // Part 5 is a reusable question bank rather than one fixed 30-question mock test.
  // Number items locally to avoid colliding with Part 6 question numbers (131-146).
  q5.forEach((question, index) => { question.qNum = index + 1; });

  const p6Email = [
    {
      setId:'ind_p6_email_01', part:6, test:'Independent Practice 01', topic:'Part 6 · Email', subtopic:'email_letter', qRange:'131-134',
      passageTitle:'Email — Conference-room reservation',
      passageText:'To: Ms. Linh Tran\nFrom: Daniel Reed, Office Services\nSubject: Your conference-room reservation\n\nDear Ms. Tran,\n\nThis message is to confirm that we have ____[131] your reservation for the North Meeting Room on 18 June. The room will be ready by 8:30 A.M. and can accommodate up to twenty participants. We have also arranged the ____[132] equipment requested in your online form.\n\nPlease contact our office if you need to make any changes. A member of our team will be happy to ____[133] you with the setup. We look forward to ____[134] your department next week.\n\nBest regards,\nDaniel Reed',
      passage_vi:'Đến: Cô Linh Tran\nTừ: Daniel Reed, Bộ phận Dịch vụ Văn phòng\nChủ đề: Xác nhận đặt phòng họp\n\nKính gửi cô Tran,\n\nEmail này xác nhận chúng tôi đã ghi nhận đặt phòng North Meeting Room của cô vào ngày 18 tháng 6. Phòng sẽ sẵn sàng trước 8 giờ 30 sáng và có thể phục vụ tối đa 20 người. Chúng tôi cũng đã sắp xếp các thiết bị kỹ thuật được yêu cầu trong biểu mẫu trực tuyến của cô.\n\nVui lòng liên hệ văn phòng nếu cô cần thay đổi thông tin. Một thành viên trong nhóm sẽ sẵn lòng hỗ trợ cô chuẩn bị phòng. Chúng tôi mong được đón tiếp bộ phận của cô vào tuần tới.\n\nTrân trọng,\nDaniel Reed.',
      questions:[
        {id:'ind_p6_e01_q131',qNum:131,q:'Choose the word that best completes blank (131).',options:['A. confirmed','B. delayed','C. borrowed','D. divided'],ans:0,ansLetter:'A',explanation_vi:'Confirm a reservation là xác nhận đặt chỗ/đặt phòng.'},
        {id:'ind_p6_e01_q132',qNum:132,q:'Choose the word that best completes blank (132).',options:['A. technical','B. technically','C. technician','D. technique'],ans:0,ansLetter:'A',explanation_vi:'Technical là tính từ bổ nghĩa cho equipment: thiết bị kỹ thuật.'},
        {id:'ind_p6_e01_q133',qNum:133,q:'Choose the word that best completes blank (133).',options:['A. assist','B. attend','C. apply','D. achieve'],ans:0,ansLetter:'A',explanation_vi:'Assist someone with something nghĩa là hỗ trợ ai về việc gì.'},
        {id:'ind_p6_e01_q134',qNum:134,q:'Choose the correct form for blank (134).',options:['A. welcome','B. welcoming','C. welcomed','D. welcomes'],ans:1,ansLetter:'B',explanation_vi:'Look forward to + V-ing; vì vậy dùng welcoming.'}
      ]
    },
    {
      setId:'ind_p6_email_02', part:6, test:'Independent Practice 01', topic:'Part 6 · Email', subtopic:'email_letter', qRange:'135-138',
      passageTitle:'Email — Delivery update',
      passageText:'To: Purchasing Team\nFrom: Maria Costa, Logistics Coordinator\nSubject: Updated delivery schedule\n\nHello everyone,\n\nThe shipment of office chairs will arrive two days later than ____[135]. The carrier reported a temporary delay at the regional distribution center. ____[136], the loading appointment has been moved to Thursday morning.\n\nPlease update the receiving calendar and make sure the storage area is ____[137] before the truck arrives. I will send another message as soon as the carrier ____[138] a confirmed arrival time.\n\nThank you,\nMaria Costa',
      passage_vi:'Đến: Nhóm Mua hàng\nTừ: Maria Costa, Điều phối viên Logistics\nChủ đề: Lịch giao hàng đã cập nhật\n\nXin chào mọi người,\n\nLô ghế văn phòng sẽ đến muộn hơn dự kiến hai ngày. Đơn vị vận chuyển thông báo có sự chậm trễ tạm thời tại trung tâm phân phối khu vực. Vì vậy, lịch hẹn bốc dỡ đã được chuyển sang sáng thứ Năm.\n\nVui lòng cập nhật lịch nhận hàng và bảo đảm khu vực lưu kho đã được dọn trống trước khi xe tải đến. Tôi sẽ gửi thông báo khác ngay khi đơn vị vận chuyển cung cấp thời gian đến đã được xác nhận.\n\nCảm ơn,\nMaria Costa.',
      questions:[
        {id:'ind_p6_e02_q135',qNum:135,q:'Choose the word that best completes blank (135).',options:['A. expected','B. expecting','C. expectation','D. expectantly'],ans:0,ansLetter:'A',explanation_vi:'Than expected là cụm so sánh thời gian đến muộn hơn dự kiến.'},
        {id:'ind_p6_e02_q136',qNum:136,q:'Choose the transition that best completes blank (136).',options:['A. Therefore','B. Nevertheless','C. Similarly','D. Otherwise'],ans:0,ansLetter:'A',explanation_vi:'Therefore diễn tả kết quả: vì chuyến hàng bị trễ nên lịch bốc dỡ được đổi.'},
        {id:'ind_p6_e02_q137',qNum:137,q:'Choose the word that best completes blank (137).',options:['A. clear','B. clearly','C. clearance','D. clearing'],ans:0,ansLetter:'A',explanation_vi:'Sau be dùng tính từ clear: khu vực phải được dọn trống.'},
        {id:'ind_p6_e02_q138',qNum:138,q:'Choose the correct verb form for blank (138).',options:['A. provides','B. provided','C. providing','D. provide'],ans:0,ansLetter:'A',explanation_vi:'As soon as diễn tả tương lai nhưng mệnh đề thời gian dùng hiện tại đơn: the carrier provides.'}
      ]
    },
    {
      setId:'ind_p6_email_03', part:6, test:'Independent Practice 02', topic:'Part 6 · Email', subtopic:'email_letter', qRange:'147-150',
      passageTitle:'Email — Hybrid work schedule update',
      passageText:'To: All Department Staff\nFrom: Human Resources\nSubject: Updated hybrid work policy\n\nDear colleagues,\n\nStarting next quarter, full-time employees may request up to two remote workdays per week, ____[147] their core duties can be completed off-site. Team leads will review each request to ensure departmental coverage remains ____[148].\n\n____[149] Employees working remotely must remain reachable during standard business hours and attend weekly planning calls via video. Please submit your preferred schedule through the internal portal by Friday so that managers can ____[150] rosters promptly.\n\nHuman Resources',
      passage_vi:'Đến: Toàn thể nhân viên\nTừ: Phòng Nhân sự\nChủ đề: Cập nhật chính sách làm việc kết hợp\n\nThân gửi đồng nghiệp,\n\nTừ quý tới, nhân viên toàn thời gian có thể đăng ký tối đa hai ngày làm việc từ xa mỗi tuần, miễn là nhiệm vụ chính có thể xử lý ngoài văn phòng. Trưởng nhóm sẽ xem xét từng đề xuất nhằm đảm bảo sự phối hợp phòng ban không bị gián đoạn.\n\nChi tiết đầy đủ về tiêu chuẩn thiết bị đã được đính kèm trong sổ tay nội bộ. Nhân viên làm việc từ xa vẫn phải giữ liên lạc trong giờ hành chính và tham gia họp kế hoạch tuần qua video. Vui lòng gửi lịch mong muốn trước thứ Sáu để quản lý sắp xếp nhân sự kịp thời.\n\nPhòng Nhân sự.',
      questions:[
        {id:'ind_p6_e03_q147',qNum:147,q:'Choose the phrase that best completes blank (147).',options:['A. provided that','B. in spite of','C. owing to','D. regardless of'],ans:0,ansLetter:'A',explanation_vi:'Provided that (miễn là, với điều kiện là) nối mệnh đề điều kiện.'},
        {id:'ind_p6_e03_q148',qNum:148,q:'Choose the word that best completes blank (148).',options:['A. uninterrupted','B. uninterrupt','C. uninterruptedly','D. interruption'],ans:0,ansLetter:'A',explanation_vi:'Sau linking verb remain cần tính từ uninterrupted (không bị gián đoạn).'},
        {id:'ind_p6_e03_q149',qNum:149,q:'Which sentence best completes blank (149)?',options:['A. Full details on equipment standards are available in the staff handbook.','B. The building cafeteria has introduced a new breakfast menu.','C. Parking permits must be renewed before January.','D. Several conference rooms are currently being painted.'],ans:0,ansLetter:'A',explanation_vi:'Câu bổ sung hợp mạch nhất với chính sách làm việc từ xa và hướng dẫn ngay sau đó.'},
        {id:'ind_p6_e03_q150',qNum:150,q:'Choose the word that best completes blank (150).',options:['A. finalize','B. finalized','C. finalizing','D. final'],ans:0,ansLetter:'A',explanation_vi:'Sau trợ động từ can dùng động từ nguyên mẫu finalize (chốt lịch trực).'}
      ]
    },
    {
      setId:'ind_p6_email_04', part:6, test:'Independent Practice 02', topic:'Part 6 · Email', subtopic:'email_letter', qRange:'151-154',
      passageTitle:'Email — Vendor onboarding compliance',
      passageText:'To: Procurement Suppliers\nFrom: Meridian Legal & Risk\nSubject: Mandatory audit documentation\n\nDear partners,\n\nIn preparation for our third-quarter ISO certification, all active vendors must submit updated insurance certificates ____[151] July 20. Submissions received past this deadline may temporarily pause invoice settlement until records are ____[152].\n\n____[153] Digital PDF copies uploaded via the Vendor Portal are processed within two business days. Should any policy terms have altered since last year, please include a brief ____[154] detailing the modifications.\n\nSincerely,\nMeridian Legal & Risk',
      passage_vi:'Đến: Các nhà cung cấp\nTừ: Bộ phận Pháp chế & Rủi ro Meridian\nChủ đề: Tài liệu kiểm toán bắt buộc\n\nThưa đối tác,\n\nĐể chuẩn bị cho chứng nhận ISO quý ba, toàn bộ nhà cung cấp đang hợp tác phải nộp chứng chỉ bảo hiểm cập nhật muộn nhất vào ngày 20/7. Hồ sơ gửi quá hạn có thể tạm hoãn thanh toán hóa đơn cho tới khi dữ liệu được xác minh.\n\nVui lòng đảm bảo tên pháp nhân trên hợp đồng bảo hiểm khớp với mã số thuế đã đăng ký. Bản PDF nộp qua Cổng Nhà cung cấp được xử lý trong hai ngày làm việc. Nếu điều khoản bảo hiểm có thay đổi so với năm trước, vui lòng đính kèm bản tóm tắt nêu rõ nội dung điều chỉnh.\n\nTrân trọng,\nMeridian Legal & Risk.',
      questions:[
        {id:'ind_p6_e04_q151',qNum:151,q:'Choose the phrase that best completes blank (151).',options:['A. no later than','B. in exchange for','C. on account of','D. regardless of'],ans:0,ansLetter:'A',explanation_vi:'No later than + mốc thời gian = muộn nhất là trước ngày.'},
        {id:'ind_p6_e04_q152',qNum:152,q:'Choose the word that best completes blank (152).',options:['A. verified','B. verify','C. verifying','D. verification'],ans:0,ansLetter:'A',explanation_vi:'Bị động are verified (hồ sơ được xác minh).'},
        {id:'ind_p6_e04_q153',qNum:153,q:'Which sentence best completes blank (153)?',options:['A. Please ensure the corporate name on the certificate matches your registered tax file.','B. Annual staff picnics will resume in October.','C. Visitor parking spaces have been repainted near Gate B.','D. New stationery orders require supervisor approval.'],ans:0,ansLetter:'A',explanation_vi:'Câu hướng dẫn kiểm tra tên pháp nhân khớp hồ sơ thuế nối trực tiếp tới đoạn xử lý chứng chỉ.'},
        {id:'ind_p6_e04_q154',qNum:154,q:'Choose the word that best completes blank (154).',options:['A. summary','B. summarize','C. summarily','D. summarized'],ans:0,ansLetter:'A',explanation_vi:'Sau cụm a brief cần danh từ summary.'}
      ]
    },
    {
      setId:'ind_p6_email_05', part:6, test:'Independent Practice 03', topic:'Part 6 · Email', subtopic:'email_letter', qRange:'155-158',
      passageTitle:'Email — Quarterly sustainability report',
      passageText:'To: Sustainability Steering Group\nFrom: Dr. Naomi Lin, Research Lead\nSubject: Peer-review edits before publication\n\nColleagues,\n\nThank you for compiling the regional energy figures ahead of schedule. Having reviewed the comparative charts, I noticed that two coastal facilities reported figures using ____[155] measurement units.\n\nBefore the board releases the briefing to institutional investors, we must ____[156] all tables to kilowatt-hours so comparisons remain reliable. ____[157] Were inconsistencies to appear in the published edition, our external audit rating could be ____[158] affected.\n\nBest regards,\nNaomi Lin',
      passage_vi:'Đến: Nhóm Chỉ đạo Bền vững\nTừ: TS. Naomi Lin, Trưởng nhóm Nghiên cứu\nChủ đề: Rà soát số liệu trước khi công bố\n\nCác đồng nghiệp,\n\nCảm ơn mọi người đã tổng hợp số liệu năng lượng khu vực trước hạn. Sau khi xem các biểu đồ so sánh, tôi nhận thấy hai cơ sở ven biển báo cáo bằng đơn vị đo không đồng nhất.\n\nTrước khi hội đồng phát hành bản báo cáo cho nhà đầu tư tổ chức, chúng ta phải chuẩn hóa toàn bộ bảng số liệu sang kilowatt-giờ để phép so sánh đáng tin cậy. Nhóm dữ liệu khu vực đã được giao hỗ trợ quy đổi trước 17h hôm nay. Nếu có sai lệch trong ấn bản chính thức, xếp hạng kiểm toán bên ngoài có thể bị ảnh hưởng bất lợi.\n\nTrân trọng,\nNaomi Lin.',
      questions:[
        {id:'ind_p6_e05_q155',qNum:155,q:'Choose the word that best completes blank (155).',options:['A. inconsistent','B. inconsistency','C. inconsistently','D. consist'],ans:0,ansLetter:'A',explanation_vi:'Tính từ inconsistent bổ nghĩa cho cụm danh từ measurement units.'},
        {id:'ind_p6_e05_q156',qNum:156,q:'Choose the word that best completes blank (156).',options:['A. standardize','B. standard','C. standardization','D. standardized'],ans:0,ansLetter:'A',explanation_vi:'Sau modal verb must dùng động từ nguyên mẫu standardize (chuẩn hóa).'},
        {id:'ind_p6_e05_q157',qNum:157,q:'Which sentence best completes blank (157)?',options:['A. The regional data team has been assigned to assist with the conversion by 5:00 P.M.','B. The downtown café will offer seasonal drinks next week.','C. Office keys must be returned to security after hours.','D. New interns will tour the warehouse on Monday.'],ans:0,ansLetter:'A',explanation_vi:'Câu tiếp nối trực tiếp kế hoạch quy đổi đơn vị trong ngày.'},
        {id:'ind_p6_e05_q158',qNum:158,q:'Choose the word that best completes blank (158).',options:['A. adversely','B. adverse','C. adversity','D. adversed'],ans:0,ansLetter:'A',explanation_vi:'Trạng từ adversely bổ nghĩa cho quá khứ phân từ affected (bị ảnh hưởng bất lợi).'}
      ]
    }
  ];

  const p6Notice = [
    {
      setId:'ind_p6_notice_01', part:6, test:'Independent Practice 01', topic:'Part 6 · Notice', subtopic:'notice_memo', qRange:'139-142',
      passageTitle:'Notice — Building maintenance',
      passageText:'BUILDING NOTICE\n\nThe west elevator will be unavailable from 7:00 A.M. to 11:00 A.M. on Saturday while technicians complete a routine inspection. Tenants should use the east elevator during this period. ____[139] The maintenance team expects the work to be completed before lunchtime.\n\nFor safety reasons, please do not enter the taped-off service area. Building staff will be available in the lobby to answer questions and provide ____[140]. We apologize for any ____[141] this may cause. Thank you for your ____[142].\n\nProperty Management Office',
      passage_vi:'THÔNG BÁO TÒA NHÀ\n\nThang máy phía tây sẽ tạm ngừng hoạt động từ 7 giờ sáng đến 11 giờ sáng thứ Bảy trong lúc các kỹ thuật viên tiến hành kiểm tra định kỳ. Cư dân nên sử dụng thang máy phía đông trong thời gian này. Biển chỉ dẫn sẽ được đặt gần cả hai lối vào thang máy. Đội bảo trì dự kiến hoàn thành công việc trước giờ ăn trưa.\n\nVì lý do an toàn, vui lòng không đi vào khu vực dịch vụ đã được giăng dây cảnh báo. Nhân viên tòa nhà sẽ có mặt tại sảnh để trả lời câu hỏi và hỗ trợ cư dân. Chúng tôi xin lỗi vì bất kỳ sự bất tiện nào có thể xảy ra. Cảm ơn sự hợp tác của quý cư dân.\n\nVăn phòng Quản lý Tòa nhà.',
      questions:[
        {id:'ind_p6_n01_q139',qNum:139,q:'Which sentence best completes blank (139)?',options:['A. Signs will be posted near both elevator entrances.','B. The cafeteria has added several lunch options.','C. New tenants must submit an application form.','D. The parking lot will close for the entire month.'],ans:0,ansLetter:'A',explanation_vi:'Câu về biển chỉ dẫn liên kết trực tiếp với hướng dẫn dùng thang máy phía đông.'},
        {id:'ind_p6_n01_q140',qNum:140,q:'Choose the word that best completes blank (140).',options:['A. assistance','B. assistant','C. assist','D. assisting'],ans:0,ansLetter:'A',explanation_vi:'Provide cần danh từ làm tân ngữ; assistance nghĩa là sự hỗ trợ.'},
        {id:'ind_p6_n01_q141',q:'Choose the word that best completes blank (141).',qNum:141,options:['A. inconvenience','B. convenient','C. conveniently','D. convenience'],ans:0,ansLetter:'A',explanation_vi:'Any đứng trước danh từ inconvenience: sự bất tiện.'},
        {id:'ind_p6_n01_q142',qNum:142,q:'Choose the word that best completes blank (142).',options:['A. cooperation','B. cooperative','C. cooperate','D. cooperatively'],ans:0,ansLetter:'A',explanation_vi:'Your cần danh từ cooperation: sự hợp tác.'}
      ]
    },
    {
      setId:'ind_p6_notice_02', part:6, test:'Independent Practice 01', topic:'Part 6 · Memo', subtopic:'notice_memo', qRange:'143-146',
      passageTitle:'Internal memo — Staff training',
      passageText:'INTERNAL MEMO\n\nBeginning in July, all warehouse employees will take part in a short safety workshop. The sessions are designed to help staff identify common hazards and follow updated procedures. Each employee should register for one session ____[143] the training calendar.\n\nThe first group will meet in Room 204, ____[144] the remaining sessions will be held in the main training hall. Participants should arrive ten minutes early and bring their employee identification cards. ____[145] Anyone who cannot attend should notify the supervisor ____[146].\n\nHuman Resources',
      passage_vi:'BẢN GHI NHỚ NỘI BỘ\n\nBắt đầu từ tháng Bảy, tất cả nhân viên kho sẽ tham gia một buổi hội thảo ngắn về an toàn. Các buổi học được thiết kế nhằm giúp nhân viên nhận diện những mối nguy thường gặp và tuân thủ các quy trình đã cập nhật. Mỗi nhân viên nên đăng ký một buổi thông qua lịch đào tạo.\n\nNhóm đầu tiên sẽ họp tại Phòng 204, trong khi các buổi còn lại được tổ chức tại hội trường đào tạo chính. Người tham gia nên đến sớm 10 phút và mang theo thẻ nhân viên. Nhân viên không thể tham dự cần báo trước cho người giám sát.\n\nBộ phận Nhân sự.',
      questions:[
        {id:'ind_p6_m02_q143',qNum:143,q:'Choose the phrase that best completes blank (143).',options:['A. through','B. between','C. despite','D. toward'],ans:0,ansLetter:'A',explanation_vi:'Register through the training calendar nghĩa là đăng ký thông qua lịch đào tạo.'},
        {id:'ind_p6_m02_q144',qNum:144,q:'Choose the conjunction that best completes blank (144).',options:['A. while','B. unless','C. because of','D. despite'],ans:0,ansLetter:'A',explanation_vi:'While nối hai mệnh đề tương phản về địa điểm của nhóm đầu và các nhóm còn lại.'},
        {id:'ind_p6_m02_q145',qNum:145,q:'Where is the first group scheduled to meet?',options:['A. In Room 204','B. In the main lobby','C. At the east entrance','D. In the cafeteria'],ans:0,ansLetter:'A',explanation_vi:'Thông tin nằm ở câu: The first group will meet in Room 204.'},
        {id:'ind_p6_m02_q146',qNum:146,q:'Choose the word that best completes blank (146).',options:['A. in advance','B. by accident','C. at once','D. in public'],ans:0,ansLetter:'A',explanation_vi:'Notify the supervisor in advance nghĩa là báo trước cho người giám sát.'}
      ]
    },
    {
      setId:'ind_p6_notice_03', part:6, test:'Independent Practice 02', topic:'Part 6 · Notice', subtopic:'notice_memo', qRange:'159-162',
      passageTitle:'Public Notice — Municipal Transit Fare Integration',
      passageText:'TRANSIT AUTHORITY ANNOUNCEMENT\n\nCommuters across the metropolitan rail and bus lines will soon use a single contactless smart card for all transfers. The unified fare software goes live on 1 November, ____[159] passengers to switch between underground trains and express buses without paying a second base fare.\n\n____[160] Existing paper passes remain valid until 31 December so travelers have ample time to transfer remaining credit. Cardholders who register online ____[161] automatic balance protection in the event that a card is lost or damaged. Full conversion instructions are posted ____[162] every station ticket counter.\n\nMetropolitan Transit Authority',
      passage_vi:'THÔNG BÁO GIAO THÔNG ĐÔ THỊ\n\nHành khách trên các tuyến tàu điện và xe buýt đô thị sẽ sớm dùng chung một thẻ thông minh không tiếp xúc cho mọi chặng trung chuyển. Phần mềm giá vé hợp nhất vận hành từ ngày 1/11, cho phép hành khách chuyển tuyến giữa tàu ngầm và xe buýt nhanh mà không tốn vé gốc lần hai.\n\nKiểm tra thử nghiệm tại sáu nhà ga lớn không ghi nhận chậm trễ khi quét thẻ. Vé giấy hiện tại vẫn có hiệu lực đến 31/12 để người đi có đủ thời gian chuyển số dư. Chủ thẻ đăng ký trực tuyến sẽ nhận quyền bảo vệ số dư tự động nếu thẻ bị mất hoặc hư. Hướng dẫn đầy đủ được niêm yết tại mọi quầy vé nhà ga.',
      questions:[
        {id:'ind_p6_n03_q159',qNum:159,q:'Choose the word that best completes blank (159).',options:['A. enabling','B. enable','C. enabled','D. enables'],ans:0,ansLetter:'A',explanation_vi:'Rút gọn mệnh đề kết quả chủ động sau dấu phẩy -> enabling.'},
        {id:'ind_p6_n03_q160',qNum:160,q:'Which sentence best completes blank (160)?',options:['A. Field tests across six major hubs recorded no delays during peak boarding.','B. The downtown art museum is renovating its second-floor wing.','C. Hotel reservations must be canceled forty-eight hours early.','D. Construction workers should wear helmets inside Warehouse 4.'],ans:0,ansLetter:'A',explanation_vi:'Câu bổ sung phù hợp mạch triển khai hệ thống quét thẻ giao thông.'},
        {id:'ind_p6_n03_q161',qNum:161,q:'Choose the verb form that best completes blank (161).',options:['A. receive','B. receiving','C. to receive','D. has received'],ans:0,ansLetter:'A',explanation_vi:'Chủ ngữ số nhiều Cardholders chia động từ ở thì hiện tại đơn receive.'},
        {id:'ind_p6_n03_q162',qNum:162,q:'Choose the preposition that best completes blank (162).',options:['A. at','B. among','C. between','D. onto'],ans:0,ansLetter:'A',explanation_vi:'Niêm yết tại một địa điểm cụ thể (every station ticket counter) dùng giới từ at.'}
      ]
    },
    {
      setId:'ind_p6_notice_04', part:6, test:'Independent Practice 03', topic:'Part 6 · Memo', subtopic:'notice_memo', qRange:'163-166',
      passageTitle:'Legal Bulletin — Cross-Border Software Licensing',
      passageText:'COMPLIANCE BULLETIN 09\n\nEnterprise clients deploying our analytics suite across international subsidiaries must verify regional data-residency settings prior to activation. Unless a written waiver is signed by Legal Counsel, customer records originating in European jurisdictions may not be ____[163] to servers outside the designated zone.\n\n____[164] System administrators should review access permissions quarterly to prevent unauthorized exports. Should a discrepancy arise between local regulations and internal policy, the stricter standard shall ____[165]. Direct licensing inquiries to compliance@meridian.example ____[166] processing can begin promptly.\n\nCorporate Governance Division',
      passage_vi:'BẢN TIN TUÂN THỦ SỐ 09\n\nKhách hàng doanh nghiệp triển khai bộ phân tích trên các chi nhánh quốc tế phải xác minh cấu hình lưu trữ vùng trước khi kích hoạt. Trừ khi có văn bản miễn trừ từ Cố vấn Pháp lý, dữ liệu phát sinh tại khu vực châu Âu không được chuyển ra máy chủ ngoài vùng quy định.\n\nCấu hình mã hóa tự động phải được bật trên mọi cụm sao lưu dự phòng. Quản trị viên hệ thống cần rà soát quyền truy cập hàng quý để ngăn trích xuất trái phép. Nếu có mâu thuẫn giữa luật địa phương và quy định nội bộ, tiêu chuẩn nghiêm ngặt hơn sẽ được áp dụng. Gửi yêu cầu cấp phép để quy trình xử lý bắt đầu kịp thời.',
      questions:[
        {id:'ind_p6_n04_q163',qNum:163,q:'Choose the word that best completes blank (163).',options:['A. transferred','B. transfer','C. transferring','D. transferable'],ans:0,ansLetter:'A',explanation_vi:'Bị động may not be transferred (không được phép chuyển dữ liệu).'},
        {id:'ind_p6_n04_q164',qNum:164,q:'Which sentence best completes blank (164)?',options:['A. Automated encryption must remain active on every backup cluster.','B. Cafeteria vouchers expire at the end of September.','C. Bus routes will detour around Market Square until noon.','D. Staff photographers should bring tripods to the annual gala.'],ans:0,ansLetter:'A',explanation_vi:'Câu bổ sung tiếp nối quy định bảo mật máy chủ dữ liệu.'},
        {id:'ind_p6_n04_q165',qNum:165,q:'Choose the word that best completes blank (165).',options:['A. prevail','B. prevalent','C. prevalence','D. prevailed'],ans:0,ansLetter:'A',explanation_vi:'Sau modal verb shall dùng động từ nguyên mẫu prevail (được ưu tiên áp dụng).'},
        {id:'ind_p6_n04_q166',qNum:166,q:'Choose the conjunction that best completes blank (166).',options:['A. so that','B. despite','C. whereas','D. prior to'],ans:0,ansLetter:'A',explanation_vi:'So that nối mệnh đề chỉ mục đích trước mệnh đề S + can begin.'}
      ]
    }
  ];

  const p7Single = [
    {
      setId:'ind_p7_single_01', part:7, test:'Independent Practice 01', topic:'Part 7 · Single passage', passageType:'single', qRange:'147-149', docType:'job advertisement',
      instruction:'Questions 147-149 refer to the following job advertisement.',
      passageTitle:'Northline Travel — Customer Support Associate',
      passageContent:'<article><h3>Northline Travel</h3><h4>Customer Support Associate</h4><p>Northline Travel is looking for a full-time customer support associate to join its downtown office. The successful applicant will answer customer inquiries by phone and e-mail, update reservation records, and coordinate with the ticketing team.</p><p>Applicants should have at least one year of customer service experience and be comfortable using standard office software. Additional language skills are welcome but are not required.</p><p>Work hours are Monday through Friday, 9:00 A.M. to 5:30 P.M. Interested candidates should send a résumé and a brief cover letter to careers@northlinetravel.example by 14 June. Interviews will begin the following week.</p></article>',
      passage_vi:'Northline Travel\n\nNhân viên Hỗ trợ Khách hàng\n\nNorthline Travel đang tìm kiếm một nhân viên hỗ trợ khách hàng toàn thời gian làm việc tại văn phòng ở trung tâm thành phố. Ứng viên trúng tuyển sẽ trả lời thắc mắc của khách hàng qua điện thoại và email, cập nhật hồ sơ đặt chỗ và phối hợp với nhóm bán vé.\n\nỨng viên cần có ít nhất một năm kinh nghiệm dịch vụ khách hàng và sử dụng thành thạo các phần mềm văn phòng thông dụng. Biết thêm ngoại ngữ là một lợi thế nhưng không bắt buộc.\n\nGiờ làm việc từ thứ Hai đến thứ Sáu, 9 giờ sáng đến 5 giờ 30 chiều. Ứng viên quan tâm vui lòng gửi sơ yếu lý lịch và thư xin việc ngắn đến careers@northlinetravel.example trước ngày 14 tháng 6. Các buổi phỏng vấn sẽ bắt đầu vào tuần tiếp theo.',
      questions:[
        {id:'ind_p7_s01_q147',qNum:147,q:'What is the main purpose of the advertisement?',options:['A. To announce a new travel package','B. To recruit an office employee','C. To explain a reservation policy','D. To promote a language course'],ans:1,ansLetter:'B',explanation_vi:'Thông tin tuyển dụng vị trí Customer Support Associate xuất hiện ngay tiêu đề và nội dung.'},
        {id:'ind_p7_s01_q148',qNum:148,q:'What experience should applicants have?',options:['A. One year in customer service','B. Two years in accounting','C. Experience as a tour guide','D. A degree in information technology'],ans:0,ansLetter:'A',explanation_vi:'Đoạn thứ hai nêu rõ applicants should have at least one year of customer service experience.'},
        {id:'ind_p7_s01_q149',q:'When should candidates submit their documents?',qNum:149,options:['A. By 14 June','B. By the end of July','C. On the first Monday of the month','D. After the interviews'],ans:0,ansLetter:'A',explanation_vi:'Hạn nộp hồ sơ là by 14 June.'}
      ]
    },
    {
      setId:'ind_p7_single_02', part:7, test:'Independent Practice 01', topic:'Part 7 · Single passage', passageType:'single', qRange:'150-152', docType:'e-mail',
      instruction:'Questions 150-152 refer to the following e-mail.',
      passageTitle:'E-mail — Revised order schedule',
      passageContent:'<article><p>To: Retail Partners<br>From: Evelyn Park, Sales Operations<br>Subject: Revised order schedule</p><p>Hello,</p><p>We are updating our order-processing schedule for the final week of September. Orders received before 2:00 P.M. will continue to be processed on the same business day. Orders received after that time will be processed the next morning.</p><p>This change will allow our warehouse team to complete additional inventory checks before packages are dispatched. The new schedule will take effect on 23 September. No action is required from your side, although you may wish to update the delivery estimates displayed on your websites.</p><p>Thank you for your cooperation,<br>Evelyn Park</p></article>',
      passage_vi:'Đến: Các đối tác bán lẻ\nTừ: Evelyn Park, Bộ phận Vận hành Kinh doanh\nChủ đề: Lịch xử lý đơn hàng đã điều chỉnh\n\nXin chào,\n\nChúng tôi đang cập nhật lịch xử lý đơn hàng cho tuần cuối cùng của tháng Chín. Các đơn hàng nhận được trước 2 giờ chiều vẫn sẽ được xử lý trong cùng ngày làm việc. Đơn hàng nhận sau thời điểm đó sẽ được xử lý vào sáng hôm sau.\n\nThay đổi này giúp đội ngũ kho hoàn tất thêm các bước kiểm tra hàng tồn trước khi gửi bưu kiện đi. Lịch mới có hiệu lực từ ngày 23 tháng 9. Quý đối tác không cần thực hiện thao tác nào, tuy nhiên có thể cập nhật thời gian giao hàng hiển thị trên website của mình.\n\nCảm ơn sự hợp tác của quý đối tác,\nEvelyn Park.',
      questions:[
        {id:'ind_p7_s02_q150',qNum:150,q:'What is the purpose of the e-mail?',options:['A. To introduce a new product','B. To announce a change to order processing','C. To request payment for an invoice','D. To invite retailers to a warehouse tour'],ans:1,ansLetter:'B',explanation_vi:'Email tập trung thông báo lịch xử lý đơn hàng mới.'},
        {id:'ind_p7_s02_q151',qNum:151,q:'What will happen to orders received after 2:00 P.M.?',options:['A. They will be canceled.','B. They will be shipped immediately.','C. They will be processed the next morning.','D. They will require a higher fee.'],ans:2,ansLetter:'C',explanation_vi:'Đoạn hai nêu đơn hàng sau 2 giờ chiều sẽ được xử lý vào sáng hôm sau.'},
        {id:'ind_p7_s02_q152',q:'What are retail partners encouraged to do?',qNum:152,options:['A. Update delivery estimates on their websites','B. Send inventory reports every morning','C. Visit the warehouse on 23 September','D. Submit orders by telephone'],ans:0,ansLetter:'A',explanation_vi:'Email gợi ý đối tác cập nhật thời gian giao hàng trên website.'}
      ]
    },
    {
      setId:'ind_p7_single_03', part:7, test:'Independent Practice 01', topic:'Part 7 · Single passage', passageType:'single', qRange:'153-155', docType:'public notice',
      instruction:'Questions 153-155 refer to the following notice.',
      passageTitle:'Notice — Riverside Library',
      passageContent:'<article><h3>Riverside Public Library</h3><h4>Temporary Service Changes</h4><p>The library will close its second-floor study area from 6 to 9 October while new lighting is installed. Visitors may use the study tables on the first floor during this period. The computer room and lending desk will remain open according to their regular hours.</p><p>Noise is expected to be minimal, but visitors who need a quiet space may reserve one of the small rooms near the main entrance. Reservations can be made at the information desk or through the library website.</p><p>We appreciate your patience as we improve the facilities.</p></article>',
      passage_vi:'THƯ VIỆN CÔNG CỘNG RIVERSIDE\n\nTHAY ĐỔI DỊCH VỤ TẠM THỜI\n\nThư viện sẽ đóng khu tự học ở tầng hai từ ngày 6 đến ngày 9 tháng 10 để lắp đặt hệ thống chiếu sáng mới. Trong thời gian này, khách có thể sử dụng các bàn học ở tầng một. Phòng máy tính và quầy cho mượn sách vẫn mở cửa theo giờ hoạt động thông thường.\n\nTiếng ồn dự kiến sẽ không đáng kể, nhưng những khách cần không gian yên tĩnh có thể đặt một trong các phòng nhỏ gần lối vào chính. Có thể đặt phòng tại quầy thông tin hoặc thông qua website của thư viện.\n\nChúng tôi cảm ơn sự kiên nhẫn của quý khách trong thời gian nâng cấp cơ sở vật chất.',
      questions:[
        {id:'ind_p7_s03_q153',qNum:153,q:'Why will the second-floor study area be closed?',options:['A. New lighting is being installed.','B. The library is changing its opening hours.','C. The computer room is being expanded.','D. A public event is taking place.'],ans:0,ansLetter:'A',explanation_vi:'Thông báo nêu rõ khu vực đóng cửa để lắp hệ thống chiếu sáng mới.'},
        {id:'ind_p7_s03_q154',qNum:154,q:'Which service will remain available?',options:['A. The second-floor study area','B. The lending desk','C. The closed meeting room','D. The outdoor reading garden'],ans:1,ansLetter:'B',explanation_vi:'Computer room và lending desk vẫn mở theo giờ thông thường.'},
        {id:'ind_p7_s03_q155',q:'How can visitors reserve a quiet room?',qNum:155,options:['A. By calling a contractor','B. At the information desk or online','C. By sending a paper letter','D. Through the lending desk only'],ans:1,ansLetter:'B',explanation_vi:'Đoạn hai nêu hai cách đặt phòng: tại quầy thông tin hoặc trên website.'}
      ]
    },
    {
      setId:'ind_p7_single_04', part:7, test:'Independent Practice 01', topic:'Part 7 · Single passage', passageType:'single', qRange:'156-158', docType:'product information',
      instruction:'Questions 156-158 refer to the following product information.',
      passageTitle:'Greenway Office — Reusable Shipping Boxes',
      passageContent:'<article><h3>Reusable Shipping Boxes</h3><p>Greenway Office now offers reusable shipping boxes for businesses that send documents and small equipment between branches. Each box is made from reinforced recycled plastic and includes a return label. The boxes are available in three sizes.</p><p>Business customers who order at least twenty boxes receive free delivery. A starter kit containing five boxes is also available for first-time customers. To request a price list, complete the form on our business services page.</p><p>All boxes are covered by a one-year replacement guarantee for manufacturing defects.</p></article>',
      passage_vi:'HỘP VẬN CHUYỂN TÁI SỬ DỤNG\n\nGreenway Office hiện cung cấp hộp vận chuyển có thể tái sử dụng dành cho các doanh nghiệp thường gửi tài liệu và thiết bị nhỏ giữa các chi nhánh. Mỗi hộp được làm từ nhựa tái chế gia cố và đi kèm một nhãn gửi trả. Sản phẩm có ba kích cỡ.\n\nKhách hàng doanh nghiệp đặt ít nhất 20 hộp sẽ được giao hàng miễn phí. Bộ sản phẩm khởi đầu gồm năm hộp cũng được cung cấp cho khách hàng mua lần đầu. Để yêu cầu bảng giá, vui lòng điền biểu mẫu trên trang dịch vụ doanh nghiệp của chúng tôi.\n\nTất cả hộp đều được bảo hành đổi mới trong một năm đối với lỗi sản xuất.',
      questions:[
        {id:'ind_p7_s04_q156',qNum:156,q:'Who is the product primarily designed for?',options:['A. Businesses with multiple branches','B. Individual restaurant customers','C. Students living on campus','D. Construction contractors'],ans:0,ansLetter:'A',explanation_vi:'Sản phẩm dùng cho doanh nghiệp gửi tài liệu và thiết bị giữa các chi nhánh.'},
        {id:'ind_p7_s04_q157',qNum:157,q:'What is included with each box?',options:['A. A free delivery truck','B. A return label','C. A one-year supply of tape','D. A printed price list'],ans:1,ansLetter:'B',explanation_vi:'Mỗi hộp bao gồm một nhãn gửi trả (return label).'},
        {id:'ind_p7_s04_q158',q:'What must a customer do to receive a price list?',qNum:158,options:['A. Visit a retail warehouse','B. Purchase twenty boxes','C. Complete an online form','D. Return a starter kit'],ans:2,ansLetter:'C',explanation_vi:'Khách hàng cần điền biểu mẫu trên trang business services.'}
      ]
    }
    ,
    {
      setId:'ind_p7_single_05', part:7, test:'Independent Practice 01', topic:'Part 7 · Single passage', passageType:'single', qRange:'171-173', docType:'public notice',
      instruction:'Questions 171-173 refer to the following public notice.',
      passageTitle:'Harbor Arts Center — Gallery hours',
      passageContent:'<article><h3>Harbor Arts Center</h3><h4>Updated Gallery Hours</h4><p>Starting 1 September, the Harbor Arts Center will extend its Saturday opening hours until 7:00 P.M. The change follows a survey in which many visitors requested more time to view the permanent collection after work and school activities.</p><p>Admission remains free on the first Saturday of each month. Visitors who arrive after 5:00 P.M. may enter through the east lobby, where staff members will be available to provide directions. The center café will close at its usual time of 6:00 P.M.</p><p>Guided tours will continue to begin at 2:00 P.M. and 4:30 P.M. No advance reservation is required for individual visitors.</p></article>',
      passage_vi:'TRUNG TÂM NGHỆ THUẬT HARBOR\n\nGIỜ MỞ CỬA PHÒNG TRƯNG BÀY ĐÃ ĐIỀU CHỈNH\n\nBắt đầu từ ngày 1 tháng 9, Trung tâm Nghệ thuật Harbor sẽ kéo dài giờ mở cửa thứ Bảy đến 7 giờ tối. Thay đổi này được đưa ra sau một cuộc khảo sát, trong đó nhiều khách tham quan đề nghị có thêm thời gian xem bộ sưu tập thường trực sau giờ làm việc và các hoạt động ở trường.\n\nVé vào cửa vẫn miễn phí vào ngày thứ Bảy đầu tiên của mỗi tháng. Khách đến sau 5 giờ chiều có thể đi vào bằng sảnh phía đông, nơi nhân viên sẽ hướng dẫn. Quán cà phê của trung tâm vẫn đóng cửa theo giờ thường lệ lúc 6 giờ tối.\n\nCác chuyến tham quan có hướng dẫn vẫn bắt đầu lúc 2 giờ chiều và 4 giờ 30 chiều. Khách đi riêng không cần đặt chỗ trước.',
      questions:[
        {id:'ind_p7_s05_q171',qNum:171,q:'Why are the Saturday hours being extended?',options:['A. Visitors asked for more viewing time.','B. A new café is opening.','C. The permanent collection is being moved.','D. Guided tours have been canceled.'],ans:0,ansLetter:'A',explanation_vi:'Đoạn đầu cho biết cuộc khảo sát ghi nhận khách muốn có thêm thời gian tham quan.'},
        {id:'ind_p7_s05_q172',qNum:172,q:'When is admission free?',options:['A. Every Saturday evening','B. On the first Saturday of each month','C. On weekday afternoons','D. During guided tours only'],ans:1,ansLetter:'B',explanation_vi:'Thông báo nêu admission remains free on the first Saturday of each month.'},
        {id:'ind_p7_s05_q173',q:'What is indicated about the guided tours?',options:['A. They require online payment.','B. They will begin at two scheduled times.','C. They are available only in the morning.','D. They have moved to the east lobby.'],ans:1,ansLetter:'B',explanation_vi:'Đoạn cuối nêu hai giờ bắt đầu: 2:00 P.M. và 4:30 P.M.'}
      ]
    },
    {
      setId:'ind_p7_single_06', part:7, test:'Independent Practice 01', topic:'Part 7 · Single passage', passageType:'single', qRange:'174-176', docType:'e-mail',
      instruction:'Questions 174-176 refer to the following e-mail.',
      passageTitle:'E-mail — Shuttle service during repairs',
      passageContent:'<article><p>To: Building Tenants<br>From: Oliver Grant, Facilities Office<br>Subject: Temporary shuttle service</p><p>Beginning Monday, the north entrance will be closed while contractors repair the sidewalk. The main lobby can still be reached through the west entrance, but the walk from the bus stop will take several minutes longer than usual.</p><p>To assist tenants, a complimentary shuttle will run between the bus stop and the west entrance every fifteen minutes from 7:30 A.M. to 10:00 A.M. A second service will operate from 4:00 P.M. to 6:30 P.M. The shuttle will stop beside the information kiosk.</p><p>Please display your building access card when boarding. We expect the repairs to be completed by Friday afternoon.</p><p>Oliver Grant</p></article>',
      passage_vi:'Đến: Người thuê văn phòng\nTừ: Oliver Grant, Văn phòng Cơ sở vật chất\nChủ đề: Dịch vụ xe đưa đón tạm thời\n\nBắt đầu từ thứ Hai, lối vào phía bắc sẽ đóng cửa trong khi các nhà thầu sửa chữa vỉa hè. Sảnh chính vẫn có thể được vào bằng lối phía tây, nhưng quãng đường đi bộ từ trạm xe buýt sẽ lâu hơn bình thường vài phút.\n\nĐể hỗ trợ người thuê, xe đưa đón miễn phí sẽ chạy giữa trạm xe buýt và lối vào phía tây cứ mỗi 15 phút, từ 7 giờ 30 sáng đến 10 giờ sáng. Một chuyến dịch vụ thứ hai hoạt động từ 4 giờ chiều đến 6 giờ 30 chiều. Xe dừng cạnh quầy thông tin.\n\nVui lòng xuất trình thẻ ra vào tòa nhà khi lên xe. Chúng tôi dự kiến hoàn tất sửa chữa vào chiều thứ Sáu.\n\nOliver Grant.',
      questions:[
        {id:'ind_p7_s06_q174',qNum:174,q:'Why will the north entrance be closed?',options:['A. Contractors will repair the sidewalk.','B. The lobby is being repainted.','C. A new bus stop is being built.','D. The access card system is being replaced.'],ans:0,ansLetter:'A',explanation_vi:'Câu đầu nêu rõ lối vào đóng cửa để nhà thầu sửa chữa vỉa hè.'},
        {id:'ind_p7_s06_q175',qNum:175,q:'How often will the morning shuttle run?',options:['A. Every five minutes','B. Every ten minutes','C. Every fifteen minutes','D. Every thirty minutes'],ans:2,ansLetter:'C',explanation_vi:'Thông tin nêu xe chạy every fifteen minutes.'},
        {id:'ind_p7_s06_q176',q:'What must passengers show before boarding?',options:['A. A printed invoice','B. A building access card','C. A parking permit','D. A visitor survey'],ans:1,ansLetter:'B',explanation_vi:'Đoạn cuối yêu cầu xuất trình building access card khi lên xe.'}
      ]
    }
  ];

  const p7Double = [
    {
      setId:'ind_p7_double_01', part:7, test:'Independent Practice 01', topic:'Part 7 · Double passage', passageType:'double', qRange:'159-161', docType:'e-mail and schedule',
      instruction:'Questions 159-161 refer to the following e-mail and schedule.',
      passageTitle:'E-mail and workshop schedule',
      passageContent:'<article><section><p>To: Design Team<br>From: Hannah Cole<br>Subject: Presentation workshop</p><p>The presentation workshop has been moved from Tuesday to Wednesday, 12 November. It will still begin at 10:00 A.M., but it will take place in Training Room B because the main conference room is being repainted. Please bring the draft slides you prepared last week.</p><p>Hannah</p></section><section><h4>Training Room B — Wednesday, 12 November</h4><p>10:00–10:30 A.M. — Slide structure<br>10:30–11:15 A.M. — Visual design<br>11:15–11:30 A.M. — Break<br>11:30 A.M.–12:15 P.M. — Practice presentations</p></section></article>',
      passage_vi:'EMAIL\nĐến: Nhóm Thiết kế\nTừ: Hannah Cole\nChủ đề: Hội thảo thuyết trình\n\nBuổi hội thảo thuyết trình đã được chuyển từ thứ Ba sang thứ Tư, ngày 12 tháng 11. Buổi học vẫn bắt đầu lúc 10 giờ sáng, nhưng sẽ diễn ra tại Phòng Đào tạo B vì phòng hội nghị chính đang được sơn lại. Vui lòng mang theo bản slide nháp mà các bạn đã chuẩn bị tuần trước.\n\nHannah\n\nLỊCH TẠI PHÒNG ĐÀO TẠO B — THỨ TƯ, NGÀY 12 THÁNG 11\n10:00–10:30 sáng — Cấu trúc slide\n10:30–11:15 sáng — Thiết kế hình ảnh\n11:15–11:30 sáng — Giải lao\n11:30 sáng–12:15 trưa — Thực hành thuyết trình.',
      questions:[
        {id:'ind_p7_d01_q159',qNum:159,q:'Why was the workshop moved to Training Room B?',options:['A. The room has more computers.','B. The main conference room is being repainted.','C. The design team requested a larger space.','D. The workshop includes a video presentation.'],ans:1,ansLetter:'B',explanation_vi:'Email nêu phòng hội nghị chính đang được sơn lại.'},
        {id:'ind_p7_d01_q160',qNum:160,q:'According to the schedule, what happens immediately after the break?',options:['A. Slide structure review','B. Visual design discussion','C. Practice presentations','D. Registration'],ans:2,ansLetter:'C',explanation_vi:'Sau giờ nghỉ 11:15–11:30 là phần Practice presentations lúc 11:30.'},
        {id:'ind_p7_d01_q161',q:'What are team members asked to bring?',options:['A. Their draft slides','B. Printed receipts','C. A new room key','D. Their laptops for repair'],ans:0,ansLetter:'A',explanation_vi:'Email yêu cầu mang bản slide nháp đã chuẩn bị tuần trước.'}
      ]
    },
    {
      setId:'ind_p7_double_02', part:7, test:'Independent Practice 01', topic:'Part 7 · Double passage', passageType:'double', qRange:'162-164', docType:'customer message and reply',
      instruction:'Questions 162-164 refer to the following customer message and reply.',
      passageTitle:'Customer inquiry and service reply',
      passageContent:'<article><section><h4>Customer message</h4><p>To: Harbor Bicycle Service<br>Subject: Replacement brake cable</p><p>I purchased a commuter bicycle from your store in March. The rear brake cable has started to loosen, although the bicycle is still covered by the service plan. Could you tell me whether I need to make an appointment before bringing it in?</p><p>Regards,<br>Samir Patel</p></section><section><h4>Reply from Harbor Bicycle Service</h4><p>Hello Mr. Patel,</p><p>Thank you for contacting us. No appointment is necessary for a standard safety inspection. Please bring your bicycle to our service counter before 4:00 P.M. on weekdays. Our technician will check the cable and confirm whether the repair is included in your plan. Most inspections are completed within one business day.</p><p>Harbor Bicycle Service</p></section></article>',
      passage_vi:'TIN NHẮN CỦA KHÁCH HÀNG\nĐến: Harbor Bicycle Service\nChủ đề: Thay dây phanh\n\nTôi đã mua một chiếc xe đạp đi lại hằng ngày tại cửa hàng của quý vị vào tháng Ba. Dây phanh phía sau bắt đầu bị lỏng, mặc dù chiếc xe vẫn còn trong thời hạn của gói dịch vụ. Xin cho biết tôi có cần đặt lịch hẹn trước khi mang xe đến hay không?\n\nTrân trọng,\nSamir Patel\n\nPHẢN HỒI TỪ HARBOR BICYCLE SERVICE\n\nChào ông Patel,\n\nCảm ơn ông đã liên hệ. Ông không cần đặt lịch cho một buổi kiểm tra an toàn thông thường. Vui lòng mang xe đến quầy dịch vụ trước 4 giờ chiều các ngày trong tuần. Kỹ thuật viên sẽ kiểm tra dây phanh và xác nhận việc sửa chữa có nằm trong gói dịch vụ của ông hay không. Hầu hết các lần kiểm tra đều hoàn tất trong vòng một ngày làm việc.\n\nHarbor Bicycle Service.',
      questions:[
        {id:'ind_p7_d02_q162',qNum:162,q:'What problem does Mr. Patel report?',options:['A. A loose rear brake cable','B. A damaged bicycle seat','C. A missing purchase receipt','D. A broken front light'],ans:0,ansLetter:'A',explanation_vi:'Tin nhắn nói dây phanh phía sau bắt đầu bị lỏng.'},
        {id:'ind_p7_d02_q163',qNum:163,q:'What does the service center say about appointments?',options:['A. They are required on weekends.','B. They must be made by e-mail.','C. They are not necessary for a standard inspection.','D. They are available only after 4:00 P.M.'],ans:2,ansLetter:'C',explanation_vi:'Phản hồi khẳng định không cần đặt lịch cho kiểm tra an toàn thông thường.'},
        {id:'ind_p7_d02_q164',q:'What will the technician determine?',options:['A. Whether the bicycle should be replaced','B. Whether the repair is covered by the plan','C. Whether the customer can buy a new model','D. Whether the store will extend its hours'],ans:1,ansLetter:'B',explanation_vi:'Kỹ thuật viên sẽ xác nhận việc sửa chữa có nằm trong gói dịch vụ hay không.'}
      ]
    }
    ,
    {
      setId:'ind_p7_double_03', part:7, test:'Independent Practice 01', topic:'Part 7 · Double passage', passageType:'double', qRange:'177-179', docType:'e-mail and invoice summary',
      instruction:'Questions 177-179 refer to the following e-mail and invoice summary.',
      passageTitle:'Supplier e-mail and invoice summary',
      passageContent:'<article><section><p>To: Accounts Payable<br>From: Chloe Martin, Northstar Office Supply<br>Subject: Updated invoice for order 5842</p><p>Thank you for your recent order. We noticed that the delivery address on the original invoice was incomplete, so we have corrected it and attached a revised copy. The total amount has not changed. Payment is due within thirty days of the invoice date.</p><p>Please use the new invoice number shown in the attachment when submitting payment. If your records have already been updated, no further action is necessary.</p></section><section><h4>Invoice summary</h4><p>Invoice: NS-5842-R<br>Issue date: 3 October<br>Payment due: 2 November<br>Items: 12 desk organizers<br>Delivery: Standard courier<br>Total: $348.00</p></section></article>',
      passage_vi:'EMAIL\nĐến: Bộ phận Công nợ phải trả\nTừ: Chloe Martin, Nhà cung cấp Văn phòng Northstar\nChủ đề: Hóa đơn đã cập nhật cho đơn hàng 5842\n\nCảm ơn đơn đặt hàng gần đây của quý công ty. Chúng tôi nhận thấy địa chỉ giao hàng trên hóa đơn ban đầu chưa đầy đủ, vì vậy đã sửa lại và đính kèm bản hóa đơn mới. Tổng số tiền không thay đổi. Khoản thanh toán đến hạn trong vòng 30 ngày kể từ ngày xuất hóa đơn.\n\nVui lòng sử dụng số hóa đơn mới trong tệp đính kèm khi thanh toán. Nếu hồ sơ của quý công ty đã được cập nhật, không cần thực hiện thêm thao tác nào.\n\nTÓM TẮT HÓA ĐƠN\nSố hóa đơn: NS-5842-R\nNgày phát hành: 3 tháng 10\nHạn thanh toán: 2 tháng 11\nHàng hóa: 12 hộp sắp xếp bàn làm việc\nGiao hàng: Chuyển phát tiêu chuẩn\nTổng cộng: 348 đô la.',
      questions:[
        {id:'ind_p7_d03_q177',qNum:177,q:'Why did Northstar Office Supply send a revised invoice?',options:['A. The order quantity was increased.','B. The delivery address was incomplete.','C. The payment date was changed.','D. The customer requested a discount.'],ans:1,ansLetter:'B',explanation_vi:'Email cho biết địa chỉ giao hàng trên hóa đơn ban đầu chưa đầy đủ.'},
        {id:'ind_p7_d03_q178',qNum:178,q:'What should the customer use when submitting payment?',options:['A. The original invoice number','B. The purchase order date','C. The new invoice number','D. The courier reference number'],ans:2,ansLetter:'C',explanation_vi:'Email yêu cầu dùng số hóa đơn mới trong tệp đính kèm.'},
        {id:'ind_p7_d03_q179',q:'By what date is payment due?',options:['A. 3 October','B. 17 October','C. 30 October','D. 2 November'],ans:3,ansLetter:'D',explanation_vi:'Bảng invoice summary ghi Payment due: 2 November.'}
      ]
    },
    {
      setId:'ind_p7_double_04', part:7, test:'Independent Practice 01', topic:'Part 7 · Double passage', passageType:'double', qRange:'180-182', docType:'membership information and e-mail reply',
      instruction:'Questions 180-182 refer to the following membership information and e-mail reply.',
      passageTitle:'Riverside Work Hub — Membership options',
      passageContent:'<article><section><h4>Membership information</h4><p>Riverside Work Hub offers flexible desk memberships for individuals and small teams. A weekday plan provides access from 8:00 A.M. to 6:00 P.M., Monday through Friday. Members may reserve a meeting room for up to two hours each week at no extra charge.</p><p>A full-access plan also includes weekend entry and a locker. Both plans include wireless internet and coffee in the shared kitchen. Memberships may be paused once per year with at least seven days’ notice.</p></section><section><h4>E-mail reply</h4><p>To: Nina Shah<br>From: Riverside Work Hub<br>Subject: Your membership question</p><p>Hello Ms. Shah,</p><p>Because you mentioned that you sometimes work on Saturdays, we recommend the full-access plan. You can begin with a one-month trial and switch to a longer membership later. Please bring a photo identification card when you visit for the first time.</p><p>Best regards,<br>Membership Team</p></section></article>',
      passage_vi:'THÔNG TIN HỘI VIÊN\n\nRiverside Work Hub cung cấp các gói bàn làm việc linh hoạt cho cá nhân và nhóm nhỏ. Gói ngày thường cho phép sử dụng từ 8 giờ sáng đến 6 giờ chiều, từ thứ Hai đến thứ Sáu. Hội viên có thể đặt phòng họp tối đa hai giờ mỗi tuần mà không phải trả thêm phí.\n\nGói toàn thời gian còn bao gồm quyền vào cuối tuần và một tủ khóa cá nhân. Cả hai gói đều có internet không dây và cà phê tại bếp dùng chung. Mỗi năm, hội viên có thể tạm dừng tư cách thành viên một lần nếu báo trước ít nhất bảy ngày.\n\nPHẢN HỒI EMAIL\nĐến: Nina Shah\nTừ: Riverside Work Hub\nChủ đề: Câu hỏi về gói hội viên\n\nChào cô Shah,\n\nVì cô cho biết đôi khi làm việc vào thứ Bảy, chúng tôi đề xuất gói toàn thời gian. Cô có thể bắt đầu với gói dùng thử một tháng rồi chuyển sang gói dài hạn sau. Vui lòng mang theo giấy tờ tùy thân có ảnh khi đến lần đầu.\n\nTrân trọng,\nNhóm Hội viên.',
      questions:[
        {id:'ind_p7_d04_q180',qNum:180,q:'What is included in both membership plans?',options:['A. Weekend entry','B. A personal locker','C. Wireless internet','D. Unlimited meeting-room use'],ans:2,ansLetter:'C',explanation_vi:'Thông tin nêu cả hai gói đều có wireless internet và cà phê.'},
        {id:'ind_p7_d04_q181',qNum:181,q:'Why is the full-access plan recommended to Ms. Shah?',options:['A. She works on Saturdays.','B. She manages a large team.','C. She needs a private office.','D. She requested a locker.'],ans:0,ansLetter:'A',explanation_vi:'Email nói cô Shah thỉnh thoảng làm việc vào thứ Bảy.'},
        {id:'ind_p7_d04_q182',q:'What should Ms. Shah bring on her first visit?',options:['A. A printed invoice','B. A photo identification card','C. A laptop charger','D. A meeting-room reservation'],ans:1,ansLetter:'B',explanation_vi:'Email yêu cầu mang theo giấy tờ tùy thân có ảnh.'}
      ]
    },
    {
      setId:'ind_p7_double_05', part:7, test:'Independent Practice 03', topic:'Part 7 · Double passage', passageType:'double', qRange:'200-203', docType:'comparison table and procurement e-mail',
      instruction:'Questions 200-203 refer to the following vendor rate table and procurement e-mail.',
      passageTitle:'Regional Courier Contract — Rate Revision',
      passageContent:'<article><section><h4>2026 Courier Tier Comparison</h4><p><strong>Standard Zone:</strong> $12/parcel · Cutoff 3:00 P.M. · Next-day arrival (Mon–Fri)<br><strong>Priority Metro:</strong> $18/parcel · Cutoff 5:30 P.M. · Same-evening arrival (Mon–Sat)<br><strong>Cold-Chain Express:</strong> $29/parcel · Cutoff 2:00 P.M. · Temperature-logged 4°C</p></section><section><h4>E-mail</h4><p>To: Logistics Dispatch<br>From: Rachel Kim, Procurement Manager<br>Subject: Switch to Priority Metro for Lab Kits</p><p>Starting Monday, please transfer all regional hospital sample kits from Standard Zone to Priority Metro. Although Cold-Chain Express provides live thermal telemetry, our lab kits already contain 12-hour insulated gel packs and do not require refrigerated trucks unless ambient forecasts exceed 34°C. Note that any parcel dropped at the depot after the tier cutoff automatically rolls to the next operating morning.</p></section></article>',
      passage_vi:'BẢNG SO SÁNH GÓI GIAO NHẬN 2026\nStandard Zone: 12 USD · Chốt đơn 15h00 · Giao hôm sau (T2–T6)\nPriority Metro: 18 USD · Chốt đơn 17h30 · Giao tối cùng ngày (T2–T7)\nCold-Chain Express: 29 USD · Chốt đơn 14h00 · Theo dõi nhiệt 4°C\n\nEMAIL\nTừ thứ Hai, chuyển toàn bộ mẫu xét nghiệm bệnh viện từ Standard Zone sang Priority Metro. Dù Cold-Chain Express có cảm biến nhiệt trực tiếp, hộp mẫu đã có túi giữ lạnh 12 giờ nên chưa cần xe lạnh trừ khi nhiệt độ dự báo vượt 34°C. Mọi kiện giao trễ sau giờ chốt của gói sẽ tự chuyển sang sáng làm việc hôm sau.',
      questions:[
        {id:'ind_p7_d05_q200',qNum:200,q:'According to the table, what is the latest cutoff time for Priority Metro?',options:['A. 2:00 P.M.','B. 3:00 P.M.','C. 5:30 P.M.','D. 12:00 P.M.'],ans:2,ansLetter:'C',explanation_vi:'Bảng giá ghi Priority Metro có giờ chốt (Cutoff) là 5:30 P.M.'},
        {id:'ind_p7_d05_q201',qNum:201,q:'Why does Ms. Kim avoid choosing Cold-Chain Express for regular shipments?',options:['A. It does not operate on weekdays.','B. The lab kits already include 12-hour insulated gel packs.','C. Its depot is farther from regional hospitals.','D. It only covers Standard Zone postal codes.'],ans:1,ansLetter:'B',explanation_vi:'Email nêu hộp mẫu đã có sẵn túi giữ lạnh 12 tiếng nên không cần xe lạnh khi trời dưới 34°C.'},
        {id:'ind_p7_d05_q202',qNum:202,q:'How much more does each Priority Metro parcel cost compared with Standard Zone?',options:['A. $6','B. $11','C. $12','D. $17'],ans:0,ansLetter:'A',explanation_vi:'Priority Metro giá $18 trừ Standard Zone $12 = chênh lệch $6 mỗi kiện.'},
        {id:'ind_p7_d05_q203',qNum:203,q:'What happens if a Priority Metro parcel arrives at the depot at 6:00 P.M.?',options:['A. It incurs an automated $29 surcharge.','B. It departs the same evening via Cold-Chain truck.','C. It rolls over to the following operating morning.','D. It is returned to Procurement immediately.'],ans:2,ansLetter:'C',explanation_vi:'Vì 6:00 P.M. sau giờ chốt 5:30 P.M., email nêu kiện hàng tự chuyển sang sáng làm việc kế tiếp.'}
      ]
    }
  ];

  const p7Triple = [
    {
      setId:'ind_p7_triple_01', part:7, test:'Independent Practice 01', topic:'Part 7 · Triple passage', passageType:'triple', qRange:'165-167', docType:'e-mail, notice, and registration form',
      instruction:'Questions 165-167 refer to the following e-mail, notice, and registration form.',
      passageTitle:'Community technology fair',
      passageContent:'<article><section><h4>E-mail</h4><p>To: Community Volunteers<br>From: Olivia Grant<br>Subject: Technology fair assignments</p><p>Thank you for volunteering at the community technology fair on 22 August. Please arrive at 8:15 A.M. for a short briefing. Volunteers assigned to the registration desk should report to the east lobby.</p></section><section><h4>Event notice</h4><p>The fair will be open to visitors from 9:00 A.M. until 3:00 P.M. Demonstrations will take place in Rooms 101 and 102. A quiet help desk for visitors who need assistance with mobile devices will operate near the main entrance.</p></section><section><h4>Volunteer registration</h4><p>Name: Olivia Grant<br>Assignment: Registration desk<br>Arrival time: 8:15 A.M.<br>Location: East lobby<br>Contact on the day: Marcus Lee, event coordinator</p></section></article>',
      passage_vi:'EMAIL\nĐến: Các tình nguyện viên cộng đồng\nTừ: Olivia Grant\nChủ đề: Phân công tại hội chợ công nghệ\n\nCảm ơn các bạn đã đăng ký hỗ trợ hội chợ công nghệ cộng đồng vào ngày 22 tháng 8. Vui lòng có mặt lúc 8 giờ 15 sáng để tham gia buổi hướng dẫn ngắn. Tình nguyện viên được phân công tại bàn đăng ký nên đến sảnh phía đông.\n\nTHÔNG BÁO SỰ KIỆN\n\nHội chợ mở cửa cho khách tham quan từ 9 giờ sáng đến 3 giờ chiều. Các buổi trình diễn sẽ diễn ra tại Phòng 101 và Phòng 102. Một quầy hỗ trợ yên tĩnh dành cho khách cần trợ giúp về thiết bị di động sẽ hoạt động gần lối vào chính.\n\nPHIẾU ĐĂNG KÝ TÌNH NGUYỆN\nTên: Olivia Grant\nNhiệm vụ: Bàn đăng ký\nGiờ có mặt: 8 giờ 15 sáng\nĐịa điểm: Sảnh phía đông\nNgười liên hệ trong ngày: Marcus Lee, điều phối viên sự kiện.',
      questions:[
        {id:'ind_p7_t01_q165',qNum:165,q:'What are volunteers asked to do at 8:15 A.M.?',options:['A. Begin the public demonstrations','B. Attend a briefing','C. Close the help desk','D. Collect visitor feedback'],ans:1,ansLetter:'B',explanation_vi:'Email yêu cầu tình nguyện viên đến lúc 8:15 để tham gia briefing.'},
        {id:'ind_p7_t01_q166',qNum:166,q:'Where will the quiet help desk be located?',options:['A. In Room 101','B. In the east lobby','C. Near the main entrance','D. In Room 102'],ans:2,ansLetter:'C',explanation_vi:'Thông báo sự kiện nói help desk ở gần lối vào chính.'},
        {id:'ind_p7_t01_q167',q:'Who is listed as the event coordinator?',qNum:167,options:['A. Olivia Grant','B. Marcus Lee','C. The registration volunteer','D. The technology instructor'],ans:1,ansLetter:'B',explanation_vi:'Phiếu đăng ký ghi Marcus Lee là event coordinator.'}
      ]
    },
    {
      setId:'ind_p7_triple_02', part:7, test:'Independent Practice 01', topic:'Part 7 · Triple passage', passageType:'triple', qRange:'168-170', docType:'advertisement, customer review, and store response',
      instruction:'Questions 168-170 refer to the following advertisement, customer review, and store response.',
      passageTitle:'Marlow Home — Desk lamp promotion',
      passageContent:'<article><section><h4>Advertisement</h4><p>Marlow Home is offering a 15 percent discount on selected adjustable desk lamps through 30 April. The promotion is available in stores and online while supplies last. Online orders over $60 qualify for free standard delivery.</p></section><section><h4>Customer review</h4><p>I bought the silver adjustable lamp last week. It is easy to assemble and provides bright light for reading. The only issue was that the instruction sheet did not include the phone number for customer support.</p><p>— Nina R.</p></section><section><h4>Store response</h4><p>Thank you for your feedback, Nina. We are glad the lamp is working well for you. Our support number is printed on the back of the warranty card included in the box. We have also updated the digital instruction sheet on our product page.</p><p>— Marlow Home Support Team</p></section></article>',
      passage_vi:'QUẢNG CÁO\n\nMarlow Home giảm giá 15% cho một số mẫu đèn bàn có thể điều chỉnh độ cao đến hết ngày 30 tháng 4. Chương trình áp dụng tại cửa hàng và trên mạng khi sản phẩm còn hàng. Đơn hàng trực tuyến trên 60 đô la được miễn phí giao hàng tiêu chuẩn.\n\nĐÁNH GIÁ CỦA KHÁCH HÀNG\n\nTôi đã mua chiếc đèn bàn có thể điều chỉnh màu bạc vào tuần trước. Đèn dễ lắp ráp và cung cấp ánh sáng đủ sáng để đọc sách. Vấn đề duy nhất là tờ hướng dẫn không có số điện thoại hỗ trợ khách hàng.\n\n— Nina R.\n\nPHẢN HỒI CỦA CỬA HÀNG\n\nCảm ơn góp ý của bạn, Nina. Chúng tôi rất vui vì chiếc đèn hoạt động tốt. Số điện thoại hỗ trợ được in ở mặt sau thẻ bảo hành có trong hộp. Chúng tôi cũng đã cập nhật bản hướng dẫn điện tử trên trang sản phẩm.\n\n— Nhóm Hỗ trợ Marlow Home.',
      questions:[
        {id:'ind_p7_t02_q168',qNum:168,q:'Until when is the discount available?',options:['A. 15 April','B. 30 April','C. 15 May','D. 30 May'],ans:1,ansLetter:'B',explanation_vi:'Quảng cáo nói ưu đãi kéo dài through 30 April.'},
        {id:'ind_p7_t02_q169',qNum:169,q:'What problem did Nina mention?',options:['A. The lamp was difficult to assemble.','B. The light was not bright enough.','C. The instruction sheet lacked a support phone number.','D. The online order arrived late.'],ans:2,ansLetter:'C',explanation_vi:'Review cho biết tờ hướng dẫn không có số điện thoại hỗ trợ.'},
        {id:'ind_p7_t02_q170',q:'Where can Nina find the support number?',options:['A. On the warranty card','B. On the delivery label','C. In the store advertisement','D. On the lamp base'],ans:0,ansLetter:'A',explanation_vi:'Cửa hàng giải thích số hỗ trợ được in ở mặt sau thẻ bảo hành.'}
      ]
    }
    ,
    {
      setId:'ind_p7_triple_03', part:7, test:'Independent Practice 01', topic:'Part 7 · Triple passage', passageType:'triple', qRange:'183-185', docType:'event announcement, vendor form, and e-mail',
      instruction:'Questions 183-185 refer to the following event announcement, vendor form, and e-mail.',
      passageTitle:'Old Town Weekend Market',
      passageContent:'<article><section><h4>Event announcement</h4><p>The Old Town Weekend Market will take place on 14 and 15 June in Central Square. Visitors can browse locally made crafts, baked goods, and household products from 9:00 A.M. to 4:00 P.M. both days. The organizers have arranged a covered seating area in case of light rain.</p></section><section><h4>Vendor application</h4><p>Business name: Maple Street Bakery<br>Requested space: Table 18<br>Products: Bread and packaged cookies<br>Setup time: 7:30 A.M.<br>Electrical outlet required: No</p></section><section><h4>E-mail from the organizer</h4><p>To: Maple Street Bakery<br>From: Market Office</p><p>Your application has been accepted. Please unload your products at the south service gate and move your vehicle before 8:30 A.M. A market assistant will show you to Table 18.</p></section></article>',
      passage_vi:'THÔNG BÁO SỰ KIỆN\n\nChợ cuối tuần Old Town sẽ diễn ra vào ngày 14 và 15 tháng 6 tại Quảng trường Trung tâm. Khách tham quan có thể xem các sản phẩm thủ công địa phương, đồ nướng và sản phẩm gia dụng từ 9 giờ sáng đến 4 giờ chiều trong cả hai ngày. Ban tổ chức đã bố trí khu vực ghế ngồi có mái che đề phòng mưa nhẹ.\n\nĐƠN ĐĂNG KÝ NGƯỜI BÁN\nTên doanh nghiệp: Maple Street Bakery\nVị trí yêu cầu: Bàn 18\nSản phẩm: Bánh mì và bánh quy đóng gói\nGiờ chuẩn bị: 7 giờ 30 sáng\nCần ổ cắm điện: Không\n\nEMAIL TỪ BAN TỔ CHỨC\nĐơn đăng ký của Maple Street Bakery đã được chấp thuận. Vui lòng dỡ hàng tại cổng dịch vụ phía nam và di chuyển xe trước 8 giờ 30 sáng. Một trợ lý của chợ sẽ hướng dẫn doanh nghiệp đến Bàn 18.',
      questions:[
        {id:'ind_p7_t03_q183',qNum:183,q:'What has the market organizers arranged for visitors?',options:['A. A covered seating area','B. Free parking in Central Square','C. A shuttle from the train station','D. Indoor cooking demonstrations'],ans:0,ansLetter:'A',explanation_vi:'Thông báo nói ban tổ chức bố trí khu vực ghế ngồi có mái che khi mưa nhẹ.'},
        {id:'ind_p7_t03_q184',qNum:184,q:'Which product will Maple Street Bakery sell?',options:['A. Fresh flowers','B. Packaged cookies','C. Handmade furniture','D. Kitchen appliances'],ans:1,ansLetter:'B',explanation_vi:'Đơn đăng ký ghi Bread and packaged cookies.'},
        {id:'ind_p7_t03_q185',q:'Where should the bakery unload its products?',options:['A. At the main visitor entrance','B. Beside the covered seating area','C. At the south service gate','D. Behind Table 18'],ans:2,ansLetter:'C',explanation_vi:'Email hướng dẫn dỡ hàng tại south service gate.'}
      ]
    },
    {
      setId:'ind_p7_triple_04', part:7, test:'Independent Practice 01', topic:'Part 7 · Triple passage', passageType:'triple', qRange:'186-188', docType:'training e-mail, course schedule, and policy',
      instruction:'Questions 186-188 refer to the following training e-mail, course schedule, and policy.',
      passageTitle:'Customer service training program',
      passageContent:'<article><section><h4>E-mail invitation</h4><p>To: Customer Support Staff<br>From: Learning and Development<br>Subject: June training program</p><p>All support staff are invited to attend a customer service workshop on 19 June. The session will focus on handling difficult conversations and recording customer requests accurately. Please register by 12 June so that printed materials can be prepared.</p></section><section><h4>Course schedule</h4><p>9:00–9:30 A.M. — Welcome and objectives<br>9:30–10:30 A.M. — Listening techniques<br>10:30–10:45 A.M. — Break<br>10:45 A.M.–12:00 P.M. — Case exercises</p></section><section><h4>Attendance policy</h4><p>Participants should arrive ten minutes before the session. Employees who cannot attend must inform their team leader before the registration deadline. A digital copy of the workbook will be sent to all registered participants.</p></section></article>',
      passage_vi:'EMAIL MỜI THAM GIA\nĐến: Nhân viên Hỗ trợ Khách hàng\nTừ: Bộ phận Đào tạo và Phát triển\nChủ đề: Chương trình đào tạo tháng Sáu\n\nTất cả nhân viên hỗ trợ được mời tham gia hội thảo dịch vụ khách hàng vào ngày 19 tháng 6. Buổi học tập trung vào cách xử lý các cuộc trao đổi khó và ghi nhận yêu cầu của khách hàng chính xác. Vui lòng đăng ký trước ngày 12 tháng 6 để ban tổ chức chuẩn bị tài liệu in.\n\nLỊCH HỌC\n9:00–9:30 sáng — Chào mừng và mục tiêu\n9:30–10:30 sáng — Kỹ thuật lắng nghe\n10:30–10:45 sáng — Giải lao\n10:45 sáng–12:00 trưa — Bài tập tình huống\n\nQUY ĐỊNH THAM DỰ\nNgười tham gia nên đến trước giờ học 10 phút. Nhân viên không thể tham gia phải báo cho trưởng nhóm trước hạn đăng ký. Bản điện tử của sổ tay học tập sẽ được gửi cho tất cả người đã đăng ký.',
      questions:[
        {id:'ind_p7_t04_q186',qNum:186,q:'By when should employees register?',options:['A. 10 June','B. 12 June','C. 19 June','D. 30 June'],ans:1,ansLetter:'B',explanation_vi:'Email mời yêu cầu đăng ký trước ngày 12 tháng 6.'},
        {id:'ind_p7_t04_q187',qNum:187,q:'What is scheduled immediately after the break?',options:['A. Welcome and objectives','B. Listening techniques','C. Case exercises','D. Registration'],ans:2,ansLetter:'C',explanation_vi:'Sau giờ giải lao 10:30–10:45, lịch ghi Case exercises bắt đầu lúc 10:45.'},
        {id:'ind_p7_t04_q188',q:'What will registered participants receive?',options:['A. A printed certificate before the course','B. A digital copy of the workbook','C. A new employee identification card','D. A recording of the entire workshop'],ans:1,ansLetter:'B',explanation_vi:'Quy định nói bản điện tử sổ tay sẽ được gửi cho người đã đăng ký.'}
      ]
    },
    {
      setId:'ind_p7_triple_05', part:7, test:'Independent Practice 01', topic:'Part 7 · Triple passage', passageType:'triple', qRange:'189-191', docType:'delivery announcement, driver memo, and route note',
      instruction:'Questions 189-191 refer to the following delivery announcement, driver memo, and route note.',
      passageTitle:'West District delivery route update',
      passageContent:'<article><section><h4>Customer announcement</h4><p>Beginning 8 July, deliveries to the West District will be made in the afternoon rather than the morning. The change is intended to reduce delays caused by road maintenance near the distribution center. Customers will continue to receive a text message on the day of delivery.</p></section><section><h4>Driver memo</h4><p>Drivers assigned to Route W should leave the center at 12:30 P.M. All parcels must be scanned before departure. The loading team will place temperature-sensitive packages in the insulated section of each vehicle.</p></section><section><h4>Route note</h4><p>Road access to Pine Avenue is restricted between 1:00 P.M. and 2:00 P.M. Drivers should use Lake Road as an alternative and report any extended delay to dispatch.</p></section></article>',
      passage_vi:'THÔNG BÁO KHÁCH HÀNG\n\nBắt đầu từ ngày 8 tháng 7, các đơn giao hàng đến khu vực phía Tây sẽ được thực hiện vào buổi chiều thay vì buổi sáng. Thay đổi nhằm giảm chậm trễ do việc sửa đường gần trung tâm phân phối. Khách hàng vẫn sẽ nhận được tin nhắn vào ngày giao hàng.\n\nBẢN GHI NHỚ DÀNH CHO TÀI XẾ\n\nTài xế được phân công Tuyến W phải rời trung tâm lúc 12 giờ 30 trưa. Tất cả bưu kiện phải được quét mã trước khi khởi hành. Nhóm bốc xếp sẽ đặt các gói hàng nhạy cảm với nhiệt độ vào khoang cách nhiệt của từng xe.\n\nGHI CHÚ TUYẾN ĐƯỜNG\n\nĐường Pine Avenue bị hạn chế lưu thông từ 1 giờ chiều đến 2 giờ chiều. Tài xế nên sử dụng Lake Road làm đường thay thế và báo cho bộ phận điều phối nếu bị chậm trễ kéo dài.',
      questions:[
        {id:'ind_p7_t05_q189',qNum:189,q:'Why are deliveries to the West District changing to the afternoon?',options:['A. The distribution center is relocating.','B. Road maintenance has caused delays.','C. Customers requested weekend delivery.','D. More drivers are being hired.'],ans:1,ansLetter:'B',explanation_vi:'Thông báo nêu việc sửa đường gần trung tâm phân phối gây chậm trễ.'},
        {id:'ind_p7_t05_q190',qNum:190,q:'What must drivers do before leaving the center?',options:['A. Scan all parcels','B. Call every customer','C. Refill the fuel tanks','D. Print a new route map'],ans:0,ansLetter:'A',explanation_vi:'Bản ghi nhớ yêu cầu quét mã tất cả bưu kiện trước khi rời trung tâm.'},
        {id:'ind_p7_t05_q191',q:'Which road should drivers use between 1:00 P.M. and 2:00 P.M.?',options:['A. Pine Avenue','B. Central Boulevard','C. Lake Road','D. Market Street'],ans:2,ansLetter:'C',explanation_vi:'Ghi chú tuyến đường chỉ định Lake Road là đường thay thế.'}
      ]
    },
    {
      setId:'ind_p7_triple_06', part:7, test:'Independent Practice 01', topic:'Part 7 · Triple passage', passageType:'triple', qRange:'192-194', docType:'travel itinerary, hotel reply, and confirmation',
      instruction:'Questions 192-194 refer to the following travel itinerary, hotel reply, and confirmation.',
      passageTitle:'Coastal Business Travel — Reservation update',
      passageContent:'<article><section><h4>Travel itinerary</h4><p>Traveler: Alex Morgan<br>Destination: Seaview City<br>Arrival: 16 September, 6:20 P.M.<br>Hotel: Coastline Inn<br>Room: Standard single<br>Return: 19 September, 10:15 A.M.</p></section><section><h4>Hotel reply</h4><p>Dear Mr. Morgan,</p><p>We have noted your late arrival. The front desk is open throughout the night, so you may check in after 6:20 P.M. Breakfast is served from 6:30 A.M. to 9:30 A.M. A shuttle from the airport can be arranged for an additional fee if requested at least one day in advance.</p><p>Coastline Inn</p></section><section><h4>Confirmation</h4><p>Your airport shuttle has been reserved for 7:00 P.M. on 16 September. The driver will wait outside the arrivals hall and hold a sign with the hotel name.</p></section></article>',
      passage_vi:'LỊCH TRÌNH CÔNG TÁC\nNgười đi: Alex Morgan\nĐiểm đến: Thành phố Seaview\nĐến nơi: Ngày 16 tháng 9, 6 giờ 20 tối\nKhách sạn: Coastline Inn\nPhòng: Phòng đơn tiêu chuẩn\nTrở về: Ngày 19 tháng 9, 10 giờ 15 sáng\n\nPHẢN HỒI TỪ KHÁCH SẠN\n\nKính gửi ông Morgan,\n\nChúng tôi đã ghi nhận việc ông đến muộn. Quầy lễ tân mở cửa suốt đêm, vì vậy ông có thể nhận phòng sau 6 giờ 20 tối. Bữa sáng được phục vụ từ 6 giờ 30 sáng đến 9 giờ 30 sáng. Có thể sắp xếp xe đưa đón từ sân bay với một khoản phí bổ sung nếu yêu cầu trước ít nhất một ngày.\n\nCoastline Inn\n\nXÁC NHẬN\n\nXe đưa đón sân bay của ông đã được đặt lúc 7 giờ tối ngày 16 tháng 9. Tài xế sẽ chờ bên ngoài sảnh đến và cầm bảng có tên khách sạn.',
      questions:[
        {id:'ind_p7_t06_q192',qNum:192,q:'What time is Alex Morgan expected to arrive in Seaview City?',options:['A. 6:20 A.M.','B. 7:00 A.M.','C. 6:20 P.M.','D. 7:00 P.M.'],ans:2,ansLetter:'C',explanation_vi:'Lịch trình ghi giờ đến là 6:20 P.M. ngày 16 tháng 9.'},
        {id:'ind_p7_t06_q193',qNum:193,q:'What does the hotel indicate about check-in?',options:['A. It ends at 6:00 P.M.','B. The front desk remains open all night.','C. Guests must arrive before breakfast.','D. A late check-in fee is always charged.'],ans:1,ansLetter:'B',explanation_vi:'Khách sạn cho biết quầy lễ tân mở cửa suốt đêm.'},
        {id:'ind_p7_t06_q194',q:'Where will the shuttle driver wait?',options:['A. At the hotel restaurant','B. Outside the arrivals hall','C. Near the airport parking office','D. At the departure gate'],ans:1,ansLetter:'B',explanation_vi:'Xác nhận ghi tài xế chờ bên ngoài sảnh đến.'}
      ]
    },
    {
      setId:'ind_p7_triple_07', part:7, test:'Independent Practice 03', topic:'Part 7 · Triple passage', passageType:'triple', qRange:'195-199', docType:'trade journal excerpt, internal audit memo, and board resolution',
      instruction:'Questions 195-199 refer to the following trade journal excerpt, internal audit memo, and board resolution.',
      passageTitle:'Northline Logistics — Phase 2 Hybrid-Propulsion Retrofit Governance',
      passageContent:'<article><section><h4>Trade Journal Excerpt (Regional Freight Quarterly)</h4><p><strong>NORTHLINE LOGISTICS PILOTS HYBRID-PROPULSION BARGES</strong></p><p>Northline Logistics announced on October 4 that its six-month coastal freight pilot reduced marine diesel consumption by 28 percent along the Meridian Corridor. However, port infrastructure analysts cautioned that rapid fleet-wide retrofitting could strain shipyard capacity unless staggered across multiple fiscal quarters. Chief Engineer Martin Cho noted that battery cooling units also require biannual gasket inspections in humid climates.</p></section><section><h4>Internal Audit Memo (To: Executive Committee | Date: November 2)</h4><p><strong>Subject: Pre-Approval Verification for Phase 2 Fleet Retrofit</strong></p><p>Our audit of the Meridian Corridor trial confirms the 28 percent fuel savings cited in press coverage, provided average vessel payload stays below 82 percent of maximum displacement. Above that threshold, auxiliary generators engage more frequently, narrowing net savings to 11 percent. Because Shipbuilders Guild Yard #3 is undergoing crane modernization until February 15, we recommend routing the first four vessels exclusively through Yard #1 and Yard #2.</p></section><section><h4>Board Resolution 204-B (Adopted November 14)</h4><p>RESOLVED, that Management is authorized to release $14.6 million for Phase 2 hybrid-propulsion retrofits on 12 coastal barges, subject to two conditions: (1) dispatchers must enforce an 80 percent payload cap on retrofitted hulls until high-capacity battery racks arrive in Q3; and (2) Chief Engineer Cho shall submit quarterly gasket-integrity logs directly to the Risk Oversight Subcommittee beginning March 1.</p></section></article>',
      passage_vi:'TRÍCH TẠP CHÍ HÀNG HẢI\nNorthline Logistics công bố ngày 4/10 rằng chương trình thử nghiệm sà lan lai điện kéo dài 6 tháng đã giảm 28% lượng dầu diesel tiêu thụ trên tuyến Meridian Corridor. Tuy nhiên, giới phân tích cảnh báo việc cải tạo đồng loạt toàn đội tàu có thể làm quá tải năng lực xưởng đóng tàu nếu không chia theo từng quý tài chính. Kỹ sư trưởng Martin Cho lưu ý bộ làm mát pin cần kiểm tra gioăng 6 tháng/lần trong khí hậu ẩm.\n\nBIÊN BẢN KIỂM TOÁN NỘI BỘ (Ngày 2/11)\nKiểm toán xác nhận mức tiết kiệm nhiên liệu 28% với điều kiện tải trọng tàu trung bình dưới 82% tải tối đa. Vượt ngưỡng đó, máy phát phụ hoạt động nhiều hơn, khiến mức tiết kiệm giảm còn 11%. Do xưởng Yard #3 đang nâng cấp cần trục đến ngày 15/2, kiến nghị đưa 4 tàu đầu qua Yard #1 và Yard #2.\n\nNGHỊ QUYẾT HỘI ĐỒNG 204-B (Ngày 14/11)\nPhê duyệt chi 14,6 triệu USD cải tạo 12 sà lan với 2 điều kiện: (1) áp trần tải trọng 80% tới khi có giá pin mới vào Q3; (2) Kỹ sư trưởng Cho nộp nhật ký kiểm tra gioăng hàng quý cho Tiểu ban Giám sát Rủi ro từ 1/3.',
      questions:[
        {id:'ind_p7_t07_q195',qNum:195,q:'What concern did port infrastructure analysts express in the journal excerpt?',options:['A. Coastal barges cannot operate in humid weather.','B. Simultaneous fleet retrofits might exceed shipyard capacity.','C. Diesel prices will erase projected fuel savings.','D. Battery cooling units fail to reduce emissions.'],ans:1,ansLetter:'B',explanation_vi:'Bài báo nêu các chuyên gia cảnh báo cải tạo đồng loạt toàn đội tàu có thể làm quá tải năng lực xưởng đóng tàu (strain shipyard capacity) nếu không chia theo quý.'},
        {id:'ind_p7_t07_q196',qNum:196,q:'Under what condition did the internal audit verify the 28 percent fuel reduction?',options:['A. Auxiliary generators remain switched off year-round.','B. Gasket inspections occur monthly rather than biannually.','C. Average vessel load stays under 82 percent of capacity.','D. Crane modernization finishes before November 14.'],ans:2,ansLetter:'C',explanation_vi:'Biên bản kiểm toán xác nhận mức tiết kiệm 28% chỉ giữ được khi tải trọng trung bình dưới 82% tải tối đa (below 82 percent of maximum displacement).'},
        {id:'ind_p7_t07_q197',qNum:197,q:'Why does the audit memo advise against using Shipbuilders Guild Yard #3 for the first four vessels?',options:['A. It lacks certified hybrid-battery technicians.','B. Its cranes are being upgraded until mid-February.','C. Its dry-dock fees exceed Board Resolution limits.','D. Yard #1 and Yard #2 are closer to the Meridian Corridor.'],ans:1,ansLetter:'B',explanation_vi:'Biên bản ghi rõ Yard #3 đang nâng cấp cần trục đến ngày 15/2 (until February 15).'},
        {id:'ind_p7_t07_q198',qNum:198,q:'What limitation does Board Resolution 204-B impose on retrofitted barges?',options:['A. A temporary 80 percent maximum payload limit','B. Suspension of all coastal routes until Q3','C. Reassignment of Chief Engineer Cho to Yard #2','D. Limiting the Phase 2 budget to four vessels only'],ans:0,ansLetter:'A',explanation_vi:'Nghị quyết yêu cầu áp trần tải trọng 80% (80 percent payload cap) cho đến Quý 3.'},
        {id:'ind_p7_t07_q199',qNum:199,q:'Across all three documents, what additional safeguard addresses Chief Engineer Cho’s technical warning?',options:['A. Replacing diesel engines solely at Yard #3','B. Reporting gasket inspection records quarterly to oversight','C. Increasing barge displacement above 82 percent','D. Delaying the coastal freight pilot until October'],ans:1,ansLetter:'B',explanation_vi:'Kỹ sư trưởng Cho cảnh báo cần kiểm tra gioăng định kỳ trong khí hậu ẩm; Nghị quyết 204-B yêu cầu ông nộp nhật ký độ bền gioăng hàng quý cho tiểu ban giám sát.'}
      ]
    },
    {
      setId:'ind_p7_triple_08', part:7, test:'Independent Practice 04', topic:'Part 7 · Triple passage', passageType:'triple', qRange:'200-204', docType:'municipal circular, engineering test summary, and council e-mail',
      instruction:'Questions 200-204 refer to the following municipal circular, engineering test summary, and council e-mail.',
      passageTitle:'Greenview Canal Bridge — Pedestrian Timber Expansion',
      passageContent:'<article><section><h4>Municipal Transport Circular (October 9)</h4><p><strong>TEMPORARY CLOSURE SCHEDULE FOR NORTH CANAL WOODEN FOOTBRIDGE</strong></p><p>Starting November 1, crews will widen the North Canal Pedestrian Bridge from two meters to three point six meters to accommodate morning strollers and folding bicycles. Throughout construction, walkers may cross cleanly via the South Lock Footpath four hundred meters downstream. Reopening is targeted for December 18 ahead of winter market week.</p></section><section><h4>Timber Materials Lab Test Summary (Dated October 22)</h4><p>Structural kiln checks on delivered cedar deck planks showed 19 percent surface moisture—well past our 14 percent maximum sealing cap. Applying marine zinc oil prematurely over damp grain causes springtime peeling. Consequently, lead forewoman Nadia Kim moved planks inside heated Hall C for twelve extra kiln-drying days before bolting begins.</p></section><section><h4>City Council Update E-mail (November 4 | To: Neighborhood Shops)</h4><p>Because incoming cedar deck boards required twelve days of heated drying inside Hall C, initial sidewalk closure shifted quietly from November 1 to November 13, keeping full completion on track for December 22 just prior to winter fair stalls. Evening café delivery cyclists should note South Lock Footpath widens slightly at Gate 2 after November 10.</p></section></article>',
      passage_vi:'THÔNG BÁO GIAO THÔNG (9/10)\nTừ 1/11, đội thi công mở rộng cầu đi bộ Bắc Kênh từ 2m lên 3,6m cho xe đẩy trẻ em và xe đạp gấp. Người đi bộ đi tạm qua lối Đập Nam cách 400m về hạ lưu; dự kiến mở lại 18/12.\n\nTÓM TẮT PHÒNG THÍ NGHIỆM GỖ (22/10)\nGỗ tuyết tùng giao tới có độ ẩm bề mặt 19%, vượt giới hạn tối đa 14%. Sơn dầu kẽm sớm trên gỗ ẩm sẽ bong tróc vào mùa xuân, nên đốc công Nadia Kim chuyển gỗ vào Sảnh C sấy thêm 12 ngày trước khi bắt vít.\n\nTHƯ CẬP NHẬT HỘI ĐỒNG (4/11)\nDo phải sấy gỗ thêm 12 ngày, ngày đóng cầu dời từ 1/11 sang 13/11 và dự kiến xong 22/12 ngay trước hội chợ mùa đông. Xe đạp giao hàng chú ý Cổng 2 lối Đập Nam sẽ nới rộng từ sau 10/11.',
      questions:[
        {id:'ind_p7_t08_q200',qNum:200,q:'What is the stated purpose of widening the North Canal Footbridge?',options:['A. Allowing heavy diesel delivery vans across','B. Creating space for baby strollers and folding bicycles','C. Connecting municipal tram tracks over water','D. Housing seasonal market booths directly on the span'],ans:1,ansLetter:'B',explanation_vi:'Thông báo nêu mở rộng từ 2m lên 3,6m để phục vụ xe đẩy trẻ em và xe đạp gấp (accommodate morning strollers and folding bicycles).'},
        {id:'ind_p7_t08_q201',qNum:201,q:'Why did Nadia Kim refuse immediate plank installation on October 22?',options:['A. Freight carriers lost half the brass bolts.','B. Measured plank moisture exceeded the 14 percent limit.','C. South Lock Footpath gates remained frozen shut.','D. Heated Hall C lacked space for drying kilns.'],ans:1,ansLetter:'B',explanation_vi:'Độ ẩm đo được là 19%, vượt giới hạn tối đa 14% khiến lớp dầu kẽm dễ bong tróc.'},
        {id:'ind_p7_t08_q202',qNum:202,q:'Why was bridge closure moved from November 1 to November 13?',options:['A. Heated drying of damp cedar planks took twelve extra days.','B. Winter market week was pushed back to January.','C. Café owners protested weekend noise outside gates.','D. Engineering permits expired on October 22.'],ans:0,ansLetter:'A',explanation_vi:'Thư ngày 4/11 nối trực tiếp lý do sấy gỗ mất thêm 12 ngày trong Sảnh C nên lịch đóng lùi sang 13/11.'},
        {id:'ind_p7_t08_q203',qNum:203,q:'How many total days later than originally planned will the bridge reopen?',options:['A. Two days','B. Four days','C. Twelve days','D. Twenty-two days'],ans:1,ansLetter:'B',explanation_vi:'Kế hoạch ban đầu 18/12, lịch mới 22/12 -> chênh đúng 4 ngày (four days).'},
        {id:'ind_p7_t08_q204',qNum:204,q:'What practical detail helps café delivery cyclists starting November 11?',options:['A. North Canal stays half open for bicycles.','B. Gate 2 along South Lock Footpath becomes wider after November 10.','C. Heated Hall C lends free cargo bikes daily.','D. Bridge market stalls move to Pier 1.'],ans:1,ansLetter:'B',explanation_vi:'Cuối thư nêu Cổng 2 của lối Đập Nam được mở rộng nhẹ sau ngày 10/11.'}
      ]
    },
    {
      setId:'ind_p7_triple_09', part:7, test:'Independent Practice 05', topic:'Part 7 · Triple passage', passageType:'triple', qRange:'205-209', docType:'vendor proposal, lab durability table description, and procurement reply',
      instruction:'Questions 205-209 refer to the following vendor proposal, lab durability findings, and procurement reply.',
      passageTitle:'Seabreeze Municipal Library — Quiet Study Chair Replacement',
      passageContent:'<article><section><h4>Vendor Proposal: TimberCraft Seating (Quote #TC-91)</h4><p>We propose supplying 180 solid ash reading chairs at $145 per unit, equipped with felt floor glides reducing scrape noise on oak floorboards. Delivery covers free assembly upstairs, with an optional stain-guard finish adding $12 per chair. Delivery arrives within six weeks of purchase order signing.</p></section><section><h4>Acoustics & Wear Testing Findings (Public Facilities Lab)</h4><p>Acoustic meter comparisons showed TimberCraft ash legs with felt pads measured 41 decibels—safely under our 48-decibel library floor cap—whereas hollow steel frames recorded 56 decibels. However, unsealed wood arms absorbed ink smudges heavily during coffee-spill tests unless treated with factory matte stain-guard wax.</p></section><section><h4>Procurement Director Approval Note (To: Accounts Payable)</h4><p>Please issue Order #PO-884 tomorrow morning solely for TimberCraft Quote #TC-91 covering all 180 ash chairs, specifying inclusion of the optional $12 matte stain-guard finish per frame. Charge line 4402 and remind TimberCraft their freight elevator access begins 7:30 A.M. daily.</p></section></article>',
      passage_vi:'ĐỀ XUẤT NHÀ CUNG CẤP TIMBERCRAFT (#TC-91)\nCung cấp 180 ghế đọc sách gỗ tần bì nguyên khối giá 145 USD/ghế, gắn đệm nỉ giảm tiếng cọ sàn gỗ. Giao hàng kèm lắp đặt tận tầng trên trong vòng 6 tuần, tùy chọn phủ chống ố cộng thêm 12 USD/ghế.\n\nKẾT QUẢ THỬ NGHIỆM ÂM HỌC & ĐỘ BỀN\nGhế gỗ kèm đệm nỉ đo mức ồn kéo ghế 41 dB, đạt chuẩn dưới trần 48 dB của thư viện (khung thép rỗng lên tới 56 dB). Tuy nhiên tay vịn gỗ mộc thấm vết mực và cà phê rất nặng nếu thiếu lớp sáp phủ chống ố tại xưởng.\n\nDUYỆT CHI MUA SẮM (#PO-884)\nĐề nghị phát hành đơn mua trọn 180 ghế kèm tùy chọn phủ chống ố 12 USD/ghế, hạch toán mục 4402 và báo bên giao hàng thang máy vận chuyển mở từ 7h30 sáng hằng ngày.',
      questions:[
        {id:'ind_p7_t09_q205',qNum:205,q:'Why did the library reject hollow steel chair frames?',options:['A. Delivery took longer than six weeks.','B. Floor drag noise exceeded the 48-decibel library limit.','C. Unit prices exceeded $157 per chair.','D. Elevator doors were too narrow upstairs.'],ans:1,ansLetter:'B',explanation_vi:'Khung thép rỗng tạo độ ồn 56 decibel, vượt mức trần 48 decibel quy định của thư viện.'},
        {id:'ind_p7_t09_q206',qNum:206,q:'What convinced the director to add the $12 protective finish?',options:['A. It cuts six-week shipping down to two weeks.','B. Lab tests showed untreated wood arms stained heavily from spills and ink.','C. Accounts payable offered a rebate on line 4402.','D. Felt glides fall off without factory lacquer.'],ans:1,ansLetter:'B',explanation_vi:'Phòng thử nghiệm cho thấy gỗ chưa phủ thấm mực và vết cà phê rất nặng trừ khi được phủ sáp chống ố tại xưởng.'},
        {id:'ind_p7_t09_q207',qNum:207,q:'What is the final cost per chair authorized under Purchase Order #PO-884?',options:['A. $133','B. $145','C. $157','D. $180'],ans:2,ansLetter:'C',explanation_vi:'Giá gốc $145 cộng tùy chọn phủ chống ố được duyệt thêm $12 = $157 mỗi ghế.'},
        {id:'ind_p7_t09_q208',qNum:208,q:'What service does TimberCraft provide without extra charge?',options:['A. Matte stain-guard factory wax','B. Six-month floor sanding checks','C. Carrying and assembling chairs upstairs','D. Supplying spare freight elevator operators'],ans:2,ansLetter:'C',explanation_vi:'Đề xuất ghi rõ giá đã bao gồm lắp đặt miễn phí ở tầng trên (free assembly upstairs).'},
        {id:'ind_p7_t09_q209',qNum:209,q:'When may TimberCraft delivery crews start using the building’s freight lift?',options:['A. At 6:00 A.M.','B. From 7:30 A.M. onward','C. Exactly at noon','D. After 4:00 P.M.'],ans:1,ansLetter:'B',explanation_vi:'Thư duyệt chi ghi nhắc TimberCraft thang máy hàng bắt đầu mở từ 7h30 sáng hằng ngày.'}
      ]
    },
    {
      setId:'ind_p7_triple_10', part:7, test:'Independent Practice 06', topic:'Part 7 · Triple passage', passageType:'triple', qRange:'210-214', docType:'clinical notice, quarterly pharmacy log summary, and patient handbook excerpt',
      instruction:'Questions 210-214 refer to the following clinical notice, quarterly pharmacy summary, and patient guide excerpt.',
      passageTitle:'Harbor Community Clinic — Safe Medication Reconciliation Drive',
      passageContent:'<article><section><h4>Clinic Policy Update (Effective March 1)</h4><p>Under revised regional safety protocols, every adult patient booking an outpatient specialty consultation must bring original pharmacy bottles—or one complete printed dose list covering over-the-counter drops—so triage nurses reconcile entries prior to rooming.</p></section><section><h4>Quarterly Pharmacy Audit Note (April–June Summary)</h4><p>Comparing 920 reconciled intake files revealed duplicate herbal blood-pressure extracts or overlapping antacids inside 14 percent of patient bags. Flagging these overlaps upfront eliminated every adverse dosage clash across second-quarter outpatient prescriptions without lengthening exam times beyond two minutes per rooming.</p></section><section><h4>Patient Pocket Guide Excerpt (Harbor Health Center)</h4><p>Worried you might forget tiny eye-drop bottles on clinic morning? Ask your neighborhood druggist anytime for a complimentary laminated wallet dose card—or bring clear smartphone bottle photos clearly showing milligram strengths and expiry dates.</p></section></article>',
      passage_vi:'CẬP NHẬT QUY ĐỊNH PHÒNG KHÁM (Từ 1/3)\nMọi bệnh nhân người lớn khám chuyên khoa ngoại trú cần mang vỏ hộp thuốc gốc hoặc bảng liều in đủ cả thuốc không kê đơn để điều dưỡng phân loại rà khớp trước khi vào phòng.\n\nTỔNG KẾT DƯỢC QUÝ II (Tháng 4–6)\nĐối chiếu 920 hồ sơ phát hiện 14% túi bệnh nhân có hai loại thảo mộc hạ áp hoặc thuốc dạ dày trùng hoạt chất. Nhờ lọc sớm từ cửa, quý II không xảy ra một ca tương tác quá liều nào mà khâu tiếp nhận chỉ tốn thêm chưa tới 2 phút.\n\nCẨM NANG BỆNH NHÂN\nSợ quên lọ thuốc nhỏ mắt sáng đi khám? Hãy xin hiệu thuốc quen một thẻ ví ép nhựa ghi sẵn liều dùng miễn phí hoặc mang ảnh chụp rõ độ hàm lượng mg và hạn dùng.',
      questions:[
        {id:'ind_p7_t10_q210',qNum:210,q:'What change took effect at Harbor Community Clinic on March 1?',options:['A. Over-the-counter eye drops stopped being covered.','B. Outpatients must provide complete lists or original containers of current doses.','C. Druggists moved consultations online exclusively.','D. Appointment slots were shortened by two minutes.'],ans:1,ansLetter:'B',explanation_vi:'Quy định từ 1/3 yêu cầu mang lọ thuốc gốc hoặc bản in đủ mọi thuốc đang dùng kể cả thuốc không kê đơn.'},
        {id:'ind_p7_t10_q211',qNum:211,q:'What hidden hazard did the quarterly audit of 920 files expose?',options:['A. Nurses misplaced printed intake sheets weekly.','B. Roughly one in seven patients carried overlapping active ingredients unknowingly.','C. Expired eye drops caused delayed lab blood draws.','D. Clinic pharmacies lacked laminated plastic wallets.'],ans:1,ansLetter:'B',explanation_vi:'14% (~1 trong 7 người) có hai loại thảo mộc hạ áp hoặc thuốc dạ dày trùng lặp hoạt chất.'},
        {id:'ind_p7_t10_q212',qNum:212,q:'How did upfront nurse reconciliation affect clinical workflows?',options:['A. It added less than two minutes while reducing dosage clashes to zero.','B. It doubled patient lobby waiting lines in May.','C. It required hiring outside hospital actuaries.','D. It forced pharmacy counters to close Saturdays.'],ans:0,ansLetter:'A',explanation_vi:'Triệt tiêu hoàn toàn xung đột liều trong quý II mà chỉ tốn thêm chưa tới 2 phút mỗi lượt nhận phòng.'},
        {id:'ind_p7_t10_q213',qNum:213,q:'According to the pocket guide, what convenient alternative exists besides carrying heavy bottles?',options:['A. Guessing rough tablet colors orally','B. Showing sharp photos displaying strength and expiry dates','C. Buying spare thermometers at reception','D. Skipping minor herbal vitamin drops entirely'],ans:1,ansLetter:'B',explanation_vi:'Cẩm nang nêu có thể xin thẻ ví tại nhà thuốc hoặc mang ảnh chụp rõ hàm lượng mg và hạn sử dụng.'},
        {id:'ind_p7_t10_q214',qNum:214,q:'What is implied across all three texts about reconciling everyday medications?',options:['A. Routine non-prescription drops can still interact meaningfully with prescribed pills.','B. Elderly patients prefer paper notebooks over smartphones.','C. Antacids must be banned across regional pharmacies.','D. Quarterly audits happen solely once per decade.'],ans:0,ansLetter:'A',explanation_vi:'Việc bắt buộc kê cả thuốc không kê đơn và phát hiện trùng hoạt chất chứng minh thuốc nhỏ/thảo mộc vẫn tương tác thực sự với đơn thuốc.'}
      ]
    }
  ];

  const cefrAcademic = [
    {
      setId:'ind_cefr_acad_01', part:7, test:'CEFR & THPT Academic Reading', topic:'CEFR B2–C2 · Học thuật & Môi trường', passageType:'single', qRange:'1-4', docType:'science digest',
      instruction:'Read the following passage on urban microclimates and choose the best answer.',
      passageTitle:'Reflective Pavements and Urban Heat Mitigation',
      passageContent:'<article><h3>Urban Climate Research</h3><p>For decades, metropolitan planners attributed rising summer nighttime temperatures primarily to vehicle exhaust and air-conditioning waste heat. However, multi-year satellite thermography indicates that dark asphalt surfaces—which can absorb up to 90 percent of incoming solar radiation—act as prolonged thermal batteries well after sunset.</p><p>In response, several coastal municipalities tested titanium-oxide cool coatings on neighborhood streets. Early telemetry revealed a 4.5°C drop in midday surface temperatures, yet pedestrian-level studies surfaced an unexpected trade-off: poorly calibrated coatings reflected shortwave glare upward onto unshaded sidewalks, elevating thermal discomfort for walkers at noon. Consequently, urban engineers now pair reflective road paints with permeable tree trenches rather than relying on surface coatings alone.</p></article>',
      passage_vi:'NGHIÊN CỨU VI KHÍ HẬU ĐÔ THỊ\nTrong nhiều thập kỷ, các nhà quy hoạch đô thị cho rằng nhiệt độ ban đêm mùa hè tăng cao chủ yếu do khí thải xe cộ và nhiệt thải điều hòa. Tuy nhiên, ảnh nhiệt vệ tinh nhiều năm cho thấy mặt đường nhựa sẫm màu—vốn hấp thụ tới 90% bức xạ mặt trời—đóng vai trò như khối tích nhiệt kéo dài tận sau hoàng hôn.\nĐể ứng phó, nhiều đô thị ven biển thử nghiệm lớp sơn phản xạ oxit titan lên đường phố. Số liệu sớm ghi nhận nhiệt độ mặt đường buổi trưa giảm 4,5°C, nhưng nghiên cứu ở tầm người đi bộ phát hiện đánh đổi ngoài dự kiến: lớp sơn hiệu chỉnh kém phản chiếu bức xạ sóng ngắn lên vỉa hè thiếu bóng râm, làm tăng cảm giác oi bức lúc giữa trưa. Do đó, kỹ sư đô thị hiện kết hợp sơn phản xạ với hố cây thấm nước thay vì chỉ dùng lớp phủ bề mặt.',
      questions:[
        {id:'ind_cefr_a01_q1',qNum:1,q:'According to satellite data, why do city nights remain unusually warm?',options:['A. Air conditioners emit heat mostly after midnight.','B. Dark asphalt retains and slowly releases absorbed solar energy.','C. Titanium-oxide coatings block evening coastal breezes.','D. Satellite sensors underestimate vehicle exhaust volumes.'],ans:1,ansLetter:'B',explanation_vi:'Đoạn 1 nêu nhựa đường tối màu hấp thụ tới 90% bức xạ và hoạt động như pin nhiệt tỏa ra sau khi mặt trời lặn.'},
        {id:'ind_cefr_a01_q2',qNum:2,q:'The word "prolonged" in paragraph 1 is closest in meaning to -------.',options:['A. extended','B. fragile','C. accidental','D. superficial'],ans:0,ansLetter:'A',explanation_vi:'Dạng câu từ đồng nghĩa THPT/C1: prolonged = kéo dài (extended).'},
        {id:'ind_cefr_a01_q3',qNum:3,q:'What unintended problem did reflective coatings create for pedestrians?',options:['A. Surfaces became slippery during winter frost.','B. Road markings faded within several weeks.','C. Upward glare increased heat stress on unshaded sidewalks.','D. Soil moisture beneath nearby trees dropped sharply.'],ans:2,ansLetter:'C',explanation_vi:'Đoạn 2 chỉ rõ lớp sơn phản xạ hắt bức xạ sóng ngắn lên vỉa hè không có bóng râm làm người đi bộ nóng hơn vào buổi trưa.'},
        {id:'ind_cefr_a01_q4',qNum:4,q:'What integrated solution do engineers currently favor?',options:['A. Banning private vehicles in coastal districts','B. Combining reflective coatings with shaded tree trenches','C. Repaving sidewalks exclusively with dark asphalt','D. Removing street trees to improve airflow'],ans:1,ansLetter:'B',explanation_vi:'Câu cuối nêu kỹ sư kết hợp sơn phản xạ với hố trồng cây thấm nước (permeable tree trenches).'}
      ]
    },
    {
      setId:'ind_cefr_acad_02', part:7, test:'CEFR & THPT Academic Reading', topic:'CEFR C1–C2 · Khoa học & Năng lượng', passageType:'single', qRange:'5-7', docType:'policy analysis',
      instruction:'Read the following academic excerpt on grid storage and answer the questions.',
      passageTitle:'Long-Duration Storage Beyond Lithium-Ion Grids',
      instruction2:'Read carefully for implied inferences.',
      passageContent:'<article><h3>Energy Policy Quarterly</h3><p>As wind and solar penetration climbs above 40 percent in regional power networks, grid operators encounter a mismatch that conventional four-hour lithium-ion batteries cannot easily resolve: multi-day periods of overcast calm. While lithium cells excel at smoothing second-by-second frequency swings, scaling them to store a week of municipal demand remains economically prohibitive.</p><p>Proponents of iron-air and pumped-thermal systems argue that trading round-trip efficiency for ultra-low storage cost reshapes grid planning. Even if iron-air banks return only half the electricity used to charge them, their abundance of raw iron reduces capital cost per kilowatt-hour by nearly an order of magnitude, rendering seasonal backup feasible without fossil peaker plants.</p></article>',
      passage_vi:'TẠP CHÍ CHÍNH SÁCH NĂNG LƯỢNG\nKhi tỷ trọng điện gió và mặt trời vượt 40% trong lưới điện vùng, nhà vận hành gặp lệch pha mà pin lithium-ion 4 giờ thông thường khó giải quyết: nhiều ngày liên tiếp âm u lặng gió. Pin lithium rất tốt trong việc ổn định tần số từng giây, nhưng mở rộng quy mô để tích trữ nhu cầu cả tuần vẫn quá đắt đỏ.\nNhững người ủng hộ pin sắt-khí và hệ thống nhiệt bơm cho rằng chấp nhận hiệu suất vòng nạp-xả thấp hơn để đổi lấy chi phí lưu trữ cực rẻ sẽ thay đổi hoàn toàn quy hoạch lưới điện. Dù pin sắt-khí chỉ hoàn lại một nửa điện năng đã sạc, nguồn sắt dồi dào giúp giảm chi phí vốn mỗi kWh gần một bậc độ lớn, biến dự phòng theo mùa trở nên khả thi mà không cần nhà máy điện hóa thạch chạy đỉnh.',
      questions:[
        {id:'ind_cefr_a02_q5',qNum:5,q:'What limitation of conventional lithium-ion batteries does the passage highlight?',options:['A. They react too slowly to stabilize grid frequency.','B. They cannot affordably cover multi-day renewable shortfalls.','C. They malfunction when solar output stays below 40 percent.','D. They consume fossil fuel during midday charging.'],ans:1,ansLetter:'B',explanation_vi:'Pin lithium-ion 4 giờ không hiệu quả về mặt kinh tế khi cần tích trữ cho nhiều ngày liên tục thiếu nắng gió.'},
        {id:'ind_cefr_a02_q6',qNum:6,q:'Why might grid planners accept lower round-trip efficiency in iron-air batteries?',options:['A. Iron-air modules are far cheaper per unit of stored energy.','B. Iron-air batteries recharge twice as fast as lithium cells.','C. Raw lithium has been banned in coastal substations.','D. They eliminate the need for transmission lines.'],ans:0,ansLetter:'A',explanation_vi:'Đoạn 2 giải thích nguồn sắt dồi dào giúp giảm chi phí vốn trên mỗi kWh rất sâu.'},
        {id:'ind_cefr_a02_q7',qNum:7,q:'Which title best summarizes the central idea of the passage?',options:['A. Why Solar Panels Outlast Urban Wind Turbines','B. Trading Efficiency for Affordable Multi-Day Energy Storage','C. Safety Regulations for Underground Copper Mining','D. Replacing National Grids with Rooftop Generators'],ans:1,ansLetter:'B',explanation_vi:'Ý chính xuyên suốt là đánh đổi hiệu suất vòng sạc để đạt chi phí lưu trữ dài ngày rẻ, thay thế điện đỉnh hóa thạch.'}
      ]
    },
    {
      setId:'ind_cefr_acad_03', part:7, test:'CEFR C1–C2 Cognitive & Legal Reading', topic:'CEFR C1–C2 · Nhận thức & Kinh tế hành vi', passageType:'single', qRange:'8-11', docType:'journal essay',
      instruction:'Read the following essay on human memory and choice architecture, then choose the best answer.',
      passageTitle:'Why Friction and Defaults Govern Everyday Decisions',
      passageContent:'<article><h3>Cognitive Economics Review</h3><p>Public policy designers once assumed that distributing clear informational pamphlets would suffice to shift household behavior toward long-term savings and preventive health checkups. Yet empirical trials repeatedly exposed a persistent gap between stated intentions and completed actions: individuals genuinely valued future security, yet small bureaucratic hurdles—such as mailing a paper form or choosing among twelve nearly identical plans—regularly triggered indefinite postponement.</p><p>Rather than treating this inertia as irrationality, choice architects now examine how default settings silently steer outcomes. When an organization sets automatic enrollment as the baseline while preserving an effortless one-click opt-out, participation climbs dramatically without restricting autonomy. Nevertheless, commentators caution that defaults lose legitimacy whenever institutions conceal opt-out paths or bundle unrelated fees inside fine print, underscoring the thin line between helpful nudging and covert manipulation.</p></article>',
      passage_vi:'TẠP CHÍ KINH TẾ NHẬN THỨC\nCác nhà hoạch định chính sách từng cho rằng chỉ cần phát tờ rơi thông tin rõ ràng là đủ để thúc đẩy hộ gia đình tiết kiệm dài hạn và khám sức khỏe định kỳ. Nhưng thực nghiệm liên tục phơi bày khoảng cách dai dẳng giữa ý định nói ra và hành động thực tế: mọi người thực sự coi trọng an toàn tương lai, nhưng các rào cản thủ tục nhỏ—như gửi đơn giấy hay chọn giữa 12 gói gần giống nhau—thường khiến họ trì hoãn vô thời hạn.\nThay vì coi sức ì này là phi lý, giới kiến trúc lựa chọn xem xét cách thiết lập mặc định âm thầm dẫn dắt kết quả. Khi tổ chức đặt đăng ký tự động làm mặc định đồng thời giữ nguyên lối thoát một chạm dễ dàng, tỷ lệ tham gia tăng vọt mà không thu hẹp quyền tự quyết. Tuy nhiên, giới bình luận cảnh báo cơ chế mặc định sẽ mất tính chính danh nếu che giấu nút hủy hoặc gài phí ngoài luồng trong chữ nhỏ—cho thấy ranh giới mỏng manh giữa hỗ trợ hữu ích và thao túng ngầm.',
      questions:[
        {id:'ind_cefr_a03_q8',qNum:8,q:'What assumption did early policy designers hold according to paragraph 1?',options:['A. Household savings depend exclusively on bank interest rates.','B. Clear informational brochures alone would reliably change behavior.','C. Most citizens prefer choosing from at least twelve plans.','D. Preventive checkups require mandatory legal fines.'],ans:1,ansLetter:'B',explanation_vi:'Câu đầu đoạn 1 nêu họ từng tin việc phát tài liệu thông tin rõ ràng là đủ để thay đổi hành vi.'},
        {id:'ind_cefr_a03_q9',qNum:9,q:'What does the word "inertia" in paragraph 2 refer to?',options:['A. The tendency to delay acting despite good intentions','B. Rapid switching between twelve financial plans','C. A statistical error in pension calculations','D. Strict government restrictions on autonomy'],ans:0,ansLetter:'A',explanation_vi:'Từ inertia nối tiếp trạng thái trì hoãn vô thời hạn (indefinite postponement) ở cuối đoạn 1.'},
        {id:'ind_cefr_a03_q10',qNum:10,q:'Under what condition do automatic defaults cross into manipulation?',options:['A. When participation climbs above 80 percent','B. When institutions hide opt-out steps or bury extra charges','C. When informational pamphlets are printed online','D. When autonomy is discussed by empirical researchers'],ans:1,ansLetter:'B',explanation_vi:'Đoạn 2 chỉ rõ ranh giới mất chính danh xảy ra khi tổ chức giấu đường hủy (conceal opt-out paths) hoặc gài phí trong điều khoản nhỏ.'},
        {id:'ind_cefr_a03_q11',qNum:11,q:'Which adjective best describes the author’s tone toward default-based policy?',options:['A. Balanced and analytical','B. Uncritically enthusiastic','C. Dismissive of all psychology','D. Entirely indifferent'],ans:0,ansLetter:'A',explanation_vi:'Tác giả vừa nêu hiệu quả thực chứng vừa cảnh báo ranh giới đạo đức -> giọng điệu cân bằng, phân tích (Balanced and analytical).'}
      ]
    },
    {
      setId:'ind_cefr_acad_04', part:7, test:'CEFR C2 Paleoclimate & Rhetoric', topic:'CEFR C2 · Khoa học Trái Đất & Tu từ', passageType:'single', qRange:'12-15', docType:'research digest',
      instruction:'Read the C2 passage on paleoclimate records and academic hedging, then answer the questions.',
      passageTitle:'Reading Ancient Monsoons Without Overstating Causality',
      passageContent:'<article><h3>Earth & Discourse Quarterly</h3><p>Instrumental meteorological stations provide less than two centuries of continuous rainfall records, leaving long-term ocean-atmosphere oscillations largely invisible to modern thermometers. To extend that baseline, paleoclimatologists section cave stalagmites whose calcite bands lock in annual ratios of oxygen isotopes. Because lighter isotopes evaporate more readily over warm seas and fall unevenly during intense monsoon seasons, high-resolution mass spectrometry reconstructs regional drought cycles stretching back tens of thousands of years.</p><p>Yet interpreting these geological proxies demands disciplined restraint. Non-specialist summaries frequently flatten cautious scholarly phrases such as "remains consistent with solar forcing" into sweeping claims of single-factor determinism. Cave drip chemistry can also reflect localized soil shifts or tree-canopy changes above the cavern rather than hemispheric wind belts alone. Consequently, credible C2 research insists on cross-corroborating stalagmite series against independent tree-ring and marine-sediment archives before proposing causal mechanisms.</p></article>',
      passage_vi:'TẠP CHÍ KHOA HỌC TRÁI ĐẤT\nCác trạm đo khí tượng chỉ có chưa đầy hai thế kỷ dữ liệu mưa liên tục, khiến những dao động đại dương–khí quyển chu kỳ dài khó hiện rõ trên nhiệt kế hiện đại. Để kéo dài đường cơ sở đó, giới cổ khí hậu học cắt lát thạch nhũ hang động với các dải canxit lưu tỷ lệ đồng vị oxy hằng năm, dựng lại chu kỳ hạn hán kéo dài hàng chục nghìn năm.\nTuy nhiên, diễn giải dữ liệu gián tiếp này đòi hỏi sự tiết chế chặt chẽ. Bản tin phổ thông hay gạt bỏ cụm từ học thuật thận trọng như "phù hợp với tác động bức xạ" thành khẳng định đơn nguyên nhân tuyệt đối. Hóa tính giọt nhỏ trong hang còn chịu ảnh hưởng bởi biến đổi lớp đất cục bộ hay tán rừng phía trên hang. Do đó, nghiên cứu C2 đáng tin cậy luôn đối chiếu chéo chuỗi thạch nhũ với vòng cây và trầm tích biển độc lập trước khi kết luận cơ chế nhân quả.',
      questions:[
        {id:'ind_cefr_a04_q12',qNum:12,q:'Why do paleoclimatologists examine cave stalagmites?',options:['A. Thermometers cannot measure cave humidity today.','B. Calcite layers preserve annual isotope traces far older than written logs.','C. Cave roofs amplify ocean wind velocity.','D. Mass spectrometry eliminates limestone erosion.'],ans:1,ansLetter:'B',explanation_vi:'Thạch nhũ lưu tỷ lệ đồng vị oxy theo từng năm kéo dài hàng vạn năm vượt xa 200 năm dữ liệu đo.'},
        {id:'ind_cefr_a04_q13',qNum:13,q:'What error do non-specialist summaries often commit according to paragraph 2?',options:['A. Ignoring oxygen isotopes altogether','B. Turning hedged scholarly phrasing into overstated single-cause claims','C. Rejecting tree-ring measurements as obsolete','D. Attributing cave moisture strictly to underground rivers'],ans:1,ansLetter:'B',explanation_vi:'Đoạn 2 chỉ rõ tóm tắt đại chúng hay làm phẳng các cụm rào đón thận trọng thành tuyên bố đơn nguyên nhân thái quá.'},
        {id:'ind_cefr_a04_q14',qNum:14,q:'What confounding factor can alter cave drip chemistry locally?',options:['A. Surface soil or canopy changes above the cavern','B. Satellite orbit drift in coastal regions','C. Printed meteorological pamphlets','D. Deep ocean volcanic glass'],ans:0,ansLetter:'A',explanation_vi:'Đoạn 2 nêu hóa tính nước nhỏ giọt có thể bị nhiễu bởi biến đổi đất hoặc tán cây phía trên hang.'},
        {id:'ind_cefr_a04_q15',qNum:15,q:'What methodological requirement does the concluding sentence stress?',options:['A. Publishing sensational headlines quickly','B. Cross-checking cave records with tree rings and marine cores','C. Replacing mass spectrometry with written diaries','D. Relying on a single deep cavern sample'],ans:1,ansLetter:'B',explanation_vi:'Câu cuối nhấn mạnh phải đối chiếu chéo chuỗi thạch nhũ với vòng cây và trầm tích biển độc lập.'}
      ]
    },
    {
      setId:'ind_cefr_acad_05', part:7, test:'CEFR C1–C2 Acoustic Ecology', topic:'CEFR C1 · Sinh thái Âm học Đại dương', passageType:'single', qRange:'16-19', docType:'marine digest',
      instruction:'Read the following academic passage on underwater shipping noise and choose the best answer.',
      passageTitle:'Slowing Cargo Vessels Restores Acoustic Horizon for Baleen Whales',
      passageContent:'<article><h3>Ocean Acoustic Review</h3><p>Because sunlight penetrates barely two hundred meters beneath ocean waves, whales and fish depend overwhelmingly on low-frequency sound to locate seasonal feeding grounds and keep calves within earshot across misty bays. Over the past half-century, however, doubled merchant hull speeds elevated chronic propeller cavitation noise across coastal shelves, compressing marine animals’ communication range by nearly three-quarters.</p><p>Voluntary corridor trials off Vancouver Island offered an unexpected engineering symmetry: trimming container ship cruising speeds by a modest eleven percent lowered underwater decibels sharply while simultaneously slashing marine bunker fuel burn nearly fifteen percent. Marine economists therefore view acoustic speed corridors not as punitive shipping taxes, but rare environmental regulations that quietly return net profit inside diesel savings.</p></article>',
      passage_vi:'TẠP CHÍ ÂM HỌC ĐẠI DƯƠNG\nDo ánh nắng chỉ xuyên xuống chưa đầy hai trăm mét dưới mặt sóng, cá voi và cá biển phụ thuộc áp đảo vào âm thanh tần số thấp để định vị bãi kiếm ăn và giữ con non trong tầm nghe qua vịnh sương. Nhưng nửa thế kỷ qua, tốc độ tàu buôn tăng gấp đôi đã đẩy tiếng ồn xâm thực chân vịt ven bờ tăng cao, thu hẹp tầm liên lạc của sinh vật biển mất gần ba phần tư.\nThử nghiệm hành lang tự nguyện ngoài khơi đảo Vancouver hé lộ một tính đối xứng kỹ thuật bất ngờ: giảm nhẹ tốc độ tàu container khoảng mười một phần trăm giúp tiếng ồn dưới nước hạ mạnh đồng thời cắt giảm gần mười lăm phần trăm dầu nhiên liệu tiêu thụ. Vì vậy giới kinh tế hàng hải xem các hành lang giảm tốc như quy định hiếm hoi tự sinh lợi ròng từ tiền tiết kiệm dầu.',
      questions:[
        {id:'ind_cefr_a05_q16',qNum:16,q:'Why is low-frequency underwater sound essential for ocean mammals?',options:['A. Ocean light disappears rapidly within shallow depths.','B. Cavitation noise improves sonar fish hunting.','C. Whales communicate exclusively during noon sunlight.','D. Cold sea ice blocks every low-frequency wave.'],ans:0,ansLetter:'A',explanation_vi:'Đoạn 1 nêu ánh nắng chỉ xuyên chưa đầy 200m nên sinh vật dựa vào âm thanh giữ liên lạc và tìm nguồn ăn.'},
        {id:'ind_cefr_a05_q17',qNum:17,q:'What double dividend did an 11 percent ship speed trim produce?',options:['A. Shorter coastal voyage schedules and faster propeller rotation','B. Lower underwater noise alongside substantial fuel cost reductions','C. Elimination of regular maritime crew logs','D. Higher port berthing charges for tankers'],ans:1,ansLetter:'B',explanation_vi:'Giảm nhẹ 11% tốc độ vừa giảm mạnh tiếng ồn dưới biển vừa tiết kiệm gần 15% dầu tàu.'},
        {id:'ind_cefr_a05_q18',qNum:18,q:'Why do marine economists consider speed corridors unusual regulations?',options:['A. Companies profit financially from compliance via lower fuel bills.','B. Only small sailboats obey voluntary port notices.','C. Decibel limits remain legally impossible to calibrate underwater.','D. Shipyards pay fuel rebates during foggy winter months.'],ans:0,ansLetter:'A',explanation_vi:'Cuối bài gọi đây là quy định môi trường hiếm hoi trả lại lợi nhuận ròng (return net profit) nhờ tiết kiệm dầu.'},
        {id:'ind_cefr_a05_q19',qNum:19,q:'The phrase "communication range" in paragraph 1 was shrunk by roughly what share?',options:['A. Eleven percent','B. Fifteen percent','C. Almost seventy-five percent','D. Under two hundred meters'],ans:2,ansLetter:'C',explanation_vi:'Tầm liên lạc bị thu hẹp gần ba phần tư (nearly three-quarters = ~75%).'}
      ]
    },
    {
      setId:'ind_cefr_acad_06', part:7, test:'CEFR C1 Urban Sociology', topic:'CEFR C1 · Hạ tầng Xã hội & Thư viện', passageType:'single', qRange:'20-23', docType:'sociology essay',
      instruction:'Read the essay on neighborhood libraries as civic infrastructure and answer the questions.',
      passageTitle:'Why Quiet Public Libraries Anchor Resilient Neighborhoods',
      passageContent:'<article><h3>Civic Space Studies</h3><p>Following severe late-summer heatwaves, sociologists mapping emergency mortality rates between demographically similar adjacent city blocks noticed a puzzling gap: one neighborhood lost disproportionately fewer elderly solo residents despite sharing identical average income and apartment brick age. Field walking audits eventually resolved the mystery—every narrow street inside the safer district converged within ten minutes of a welcoming, air-cooled branch library hosting chess clubs.</p><p>Unlike commercial cafés where lingering quietly without repeated coffee orders feels awkward, genuine civic infrastructure welcomes residents unconditionally without financial transactions. Sociologists therefore argue that trimming evening library budgets under short-sighted cost audits destroys an invisible life-saving mutual support network long before heat sirens sound.</p></article>',
      passage_vi:'NGHIÊN CỨU KHÔNG GIAN CÔNG CỘNG\nSau những đợt nắng nóng cuối hè khắc nghiệt, giới xã hội học lập bản đồ tử vong giữa hai dãy phố kề nhau tương đồng thu nhập và tuổi nhà gạch nhưng phát hiện một khoảng cách khó lý giải: một khu giảm hẳn ca tử vong người cao tuổi sống một mình. Đi khảo sát thực tế đã giải mã bí ẩn—mọi con ngõ ở khu an toàn đều nối trong vòng mười phút đi bộ tới thư viện nhánh mở máy lạnh chào đón câu lạc bộ cờ.\nKhác quán cà phê thương mại vốn ngại ngồi lâu không gọi thêm đồ uống, hạ tầng công cộng đích thực đón cư dân vô điều kiện không đòi hỏi giao dịch tiền bạc. Do đó giới xã hội học cảnh báo cắt ngân sách thư viện buổi tối theo kiểm toán ngắn hạn là phá hủy mạng lưới nâng đỡ cứu sinh vô hình từ rất lâu trước khi còi nắng nóng vang lên.',
      questions:[
        {id:'ind_cefr_a06_q20',qNum:20,q:'What unexplained pattern prompted sociologists to audit two adjacent blocks?',options:['A. One neighborhood lost notably fewer isolated seniors despite similar wealth and buildings.','B. Brick apartment air conditioners stopped working solely on weekends.','C. Coffee shops closed prematurely every July afternoon.','D. Traffic congestion doubled around central metro exits.'],ans:0,ansLetter:'A',explanation_vi:'Hai dãy phố giống thu nhập và tuổi nhà nhưng một khu có tỷ lệ tử vong người già sống một mình thấp hơn hẳn.'},
        {id:'ind_cefr_a06_q21',qNum:21,q:'How do neighborhood libraries differ fundamentally from commercial cafés in the text?',options:['A. They serve free hot espresso between chess matches.','B. Residents may remain comfortably indoors without spending money.','C. They restrict entrance strictly to licensed researchers.','D. They operate exclusively during midnight hours.'],ans:1,ansLetter:'B',explanation_vi:'Hạ tầng công cộng đón người dân vô điều kiện không bắt mua hàng liên tục (without financial transactions).'},
        {id:'ind_cefr_a06_q22',qNum:22,q:'What criticism do sociologists level against narrow municipal budget cuts?',options:['A. Closing evening branches erodes unseen life-preserving community ties.','B. Brick maintenance costs exceed library salary budgets.','C. Chess sets distract students from preparing vocabulary cards.','D. Commercial cafés should receive public heatwave grants instead.'],ans:0,ansLetter:'A',explanation_vi:'Câu cuối nói cắt ngân sách buổi tối phá hủy mạng lưới hỗ trợ cộng đồng cứu người thầm lặng.'},
        {id:'ind_cefr_a06_q23',qNum:23,q:'The word "unconditionally" in paragraph 2 is closest in meaning to -------.',options:['A. with zero prerequisites','B. strictly seasonally','C. subject to proof','D. reluctantly online'],ans:0,ansLetter:'A',explanation_vi:'Unconditionally = vô điều kiện, không đòi hỏi điều kiện ràng buộc mua bán.'}
      ]
    },
    {
      setId:'ind_cefr_acad_07', part:7, test:'CEFR C2 Statistical Thinking', topic:'CEFR C2 · Phương pháp luận & Sai lệch Mẫu', passageType:'single', qRange:'24-27', docType:'methodology essay',
      instruction:'Read the C2 critique of survivorship bias and medical lead time, then choose the best answer.',
      passageTitle:'When Surviving Planes and Early Screening Deceive Intuition',
      passageContent:'<article><h3>Applied Methodology Review</h3><p>During mid-century aviation engineering checks, analysts examining returning propeller aircraft plotted dense bullet scars across wingtips and tail fins, initially urging thicker metal plates over those battered edges. Statistician Abraham Wald recognized the hidden survivorship bias immediately: inspectors were surveying exclusively planes stout enough to limp home, whereas fighters struck across bare, unmarked engine housings never returned to hangar rows for tallying.</p><p>An analogous statistical snare—lead-time bias—perplexes evaluations of aggressive early disease screening. Detecting slow asymptomatic nodules five years sooner automatically makes post-diagnosis survival statistics appear five years longer, even if clinical outcomes remain unchanged. Sound empirical policy therefore tracks absolute population mortality and unseen missing denominators rather than trusting gleaming surface averages.</p></article>',
      passage_vi:'TẠP CHÍ PHƯƠNG PHÁP LUẬN ỨNG DỤNG\nTrong đợt rà soát kỹ thuật hàng không giữa thế kỷ trước, chuyên gia thống kê vết đạn dày trên đầu cánh và đuôi những máy bay bay về căn cứ, ban đầu đề xuất bọc thép dày tại chính các rìa cánh đó. Nhà thống kê Abraham Wald lập tức nhận ra sai lệch sống sót ẩn giấu: họ chỉ đếm trên những chiếc đủ bền lê lết về nhà, còn máy bay trúng vào khoang động cơ trống trơn trên bảng đồ thì đã rơi xuống biển chẳng về tới xưởng.\nMột cái bẫy tương tự—sai lệch thời điểm phát hiện sớm (lead-time bias)—cũng đánh lừa đánh giá sàng lọc bệnh sớm quá mức. Phát hiện khối u lành chậm sớm hơn năm năm tự động khiến thời gian sống "sau chẩn đoán" trông dài thêm năm năm dù tuổi thọ thật chẳng hề đổi. Do đó khoa học thực nghiệm đúng đắn luôn soi mẫu số bị thiếu khuất mắt thay vì tin bề nổi.',
      questions:[
        {id:'ind_cefr_a07_q24',qNum:24,q:'Why did Abraham Wald reject armor plating on spotted wingtip areas?',options:['A. Steel plates weighed down propeller fuel tanks.','B. Planes hit across unscarred engine areas rarely survived to enter inspections.','C. Tail fins could not accommodate extra bolts safely.','D. Returning aircraft carried faulty flight logs.'],ans:1,ansLetter:'B',explanation_vi:'Những vết đạn nằm ở chỗ chịu đòn sống sót được; vùng động cơ sạch vết trên bảng chính là nơi bị bắn rụng ngoài biển.'},
        {id:'ind_cefr_a07_q25',qNum:25,q:'How can lead-time bias create illusory medical progress?',options:['A. Early testing lengthens the counted interval from diagnosis even if lifespan holds constant.','B. Asymptomatic volunteers skip follow-up blood screening visits.','C. Hospital records systematically erase winter pneumonia deaths.','D. Screening reduces absolute cure rates across young adults.'],ans:0,ansLetter:'A',explanation_vi:'Phát hiện sớm hơn 5 năm kéo dài khoảng đếm sau chẩn đoán lên 5 năm ngay cả khi kết cục sống không đổi.'},
        {id:'ind_cefr_a07_q26',qNum:26,q:'What shared lesson connects returning airplanes with medical screening statistics?',options:['A. Surface tallies mislead analysts who neglect missing cases in the denominator.','B. Wing aerodynamics resemble human respiratory valves closely.','C. Military logs cannot apply cleanly to clinic trials.','D. Surface averages outperform randomized population baselines.'],ans:0,ansLetter:'A',explanation_vi:'Cả hai đều nhấn mạnh cái bẫy nhìn bề mặt hiện hữu mà bỏ sót mẫu số bị mất dấu (unseen missing denominators).'},
        {id:'ind_cefr_a07_q27',qNum:27,q:'In paragraph 2, the word "perplexes" is closest in meaning to -------.',options:['A. complicates accurately interpreting','B. permanently guarantees','C. rapidly eliminates','D. humorously exaggerates'],ans:0,ansLetter:'A',explanation_vi:'Perplexes = gây lúng túng làm rối việc đánh giá chuẩn xác.'}
      ]
    },
    {
      setId:'ind_cefr_acad_08', part:7, test:'CEFR C2 Institutional Economics', topic:'CEFR C2 · Thể chế Quản trị & Độc lập Thanh tra', passageType:'single', qRange:'28-31', docType:'regulatory analysis',
      instruction:'Read the following C2 analysis of institutional incentives and answer the questions.',
      passageTitle:'Why Self-Audit Shortcuts Invite Gradual Regulatory Capture',
      passageContent:'<article><h3>Governance & Public Law Journal</h3><p>Whenever complex aerospace manufacturing outpaces government technical budgets, cash-strapped agencies frequently delegate routine bolt inspections back toward factory-employed quality teams. Initially, seamless schedules appear doubly efficient: manufacturers spare hangar delays while oversight clerks cut payroll lines.</p><p>Yet behavioral governance studies trace a predictable drift called regulatory capture. Unlike dramatic overt bribery, capture evolves subtly through shared careers, polite calendar deference, and subtle reluctance to ground costly launches over ambiguous grey-zone tolerances. Reversing such institutional drift demands ring-fenced public inspection fees paired with rotating independent auditors whose career incentives depend squarely on catching early cracks rather than preserving cozy camaraderie.</p></article>',
      passage_vi:'TẠP CHÍ QUẢN TRỊ & LUẬT CÔNG\nMỗi khi sản xuất hàng không phức tạp vượt xa ngân sách kỹ thuật nhà nước, cơ quan eo hẹp kinh phí hay giao lại khâu kiểm bu-lông định kỳ cho chính đội chất lượng thuộc nhà máy. Thoạt đầu lịch trình mượt mà trông lợi cả đôi đường: hãng tránh chậm xưởng còn cơ quan tiết kiệm biên chế.\nNhưng nghiên cứu quản trị hành vi chỉ ra độ trôi đoán trước được mang tên "thao túng cơ quan quản lý" (regulatory capture). Không cần hối lộ lộ liễu, nó nảy sinh âm thầm qua vòng xoay sự nghiệp chung, sự nể nang lịch trình và ngần ngại dừng lễ xuất xưởng tốn kém vì dung sai vùng xám. Đảo ngược xu hướng này đòi hỏi phí kiểm định công tách bạch kèm thanh tra luân chuyển độc lập hưởng thưởng dựa trên khả năng bắt vết nứt sớm chứ không phải giữ hòa khí thân tình.',
      questions:[
        {id:'ind_cefr_a08_q28',qNum:28,q:'What tempts underfunded public agencies to delegate safety inspections to factories?',options:['A. Factory workers hold higher court immunity.','B. Joint inspections promise short-term speed alongside budget savings.','C. Government engineers prefer maritime bridges exclusively.','D. Aviation tolerances remain identical year-round.'],ans:1,ansLetter:'B',explanation_vi:'Đoạn 1 giải thích thoạt đầu trông nhanh gọn cho xưởng và giảm gánh nặng lương ngân sách cho cơ quan.'},
        {id:'ind_cefr_a08_q29',qNum:29,q:'According to the passage, how does regulatory capture typically develop?',options:['A. Through quiet interpersonal conformity and reluctance to delay costly schedules','B. Exclusively through blatant cash bribery inside port warehouses','C. Whenever rotating auditors switch territories annually','D. Because factory tools wear out rapidly after six months'],ans:0,ansLetter:'A',explanation_vi:'Đoạn 2 nhấn mạnh không phải hối lộ lộ liễu mà qua sự nể nang lịch trình, quen biết và ngại dừng xuất xưởng tốn tiền.'},
        {id:'ind_cefr_a08_q30',qNum:30,q:'What safeguard does the author propose to preserve inspection independence?',options:['A. Extending voluntary manufacturer self-certification pledges','B. Ring-fenced inspection budgets and rotating independent reviewers','C. Eliminating grey-zone tolerances across maritime charts','D. Hiring recently retired airline executives as lifelong chairs'],ans:1,ansLetter:'B',explanation_vi:'Câu cuối đề xuất tách quỹ phí kiểm định độc lập kèm luân chuyển thanh tra không lệ thuộc tình cảm đồng nghiệp.'},
        {id:'ind_cefr_a08_q31',qNum:31,q:'The phrase "cozy camaraderie" in paragraph 2 refers to -------.',options:['A. overly comfortable insider friendliness blunting tough oversight','B. strict courtroom adversarial interrogation procedures','C. outdoor neighborhood sports clubs on weekends','D. high acoustic insulation inside hospital telemetry wings'],ans:0,ansLetter:'A',explanation_vi:'Chỉ sự thân tình quá mức trong nhóm khiến sự giám sát mất tính sắc bén khách quan.'}
      ]
    },
    {
      setId:'ind_cefr_acad_09', part:7, test:'CEFR C1–C2 Architecture & Heritage', topic:'CEFR C1 · Di sản Gỗ Bản địa & Làm mát', passageType:'single', qRange:'32-35', docType:'architectural review',
      instruction:'Read the essay on vernacular wooden craftsmanship and choose the correct answer.',
      passageTitle:'Mortise Joinery Lets Historic Timber Market Halls Breathe',
      passageContent:'<article><h3>Vernacular Craft Quarterly</h3><p>Visitors stepping inside century-old coastal rice markets marvel immediately at wide sunlit halls unsupported by interior concrete columns yet cool beneath noon sun. Rather than gluing synthetic laminates or sealing joints stiffly with iron brackets, master builders relied on interlocking oak mortise-and-tenon joints shaped strictly by chisel and wooden mallets.</p><p>Because dense waterfront humidity fluctuates across monsoon shifts, unglued wood swells gently inside snug sockets without splitting beams apart, while deep four-meter eaves throw cool afternoon shade over stone stalls below. Contemporary sustainable architects now study these quiet joints closely—proving adaptive durability arises from accommodating natural expansion rather than fighting moisture blindly with brittle cement.</p></article>',
      passage_vi:'TẠP CHÍ THỦ CÔNG BẢN ĐỊA\nDu khách bước vào nhà lồng chợ gạo ven biển hàng trăm năm tuổi ngỡ ngàng trước không gian thoáng nắng không cột bê tông chen giữa nhưng vẫn mát rượi dưới nắng trưa. Thay vì dán gỗ công nghiệp hay kẹp cứng bằng bản mã sắt, thợ cả xưa dùng khớp mộng gỗ sồi đẽo bằng đục và vồ gỗ.\nKhi độ ẩm ven biển thay đổi theo mùa gió, gỗ không dán keo giãn nở êm ái trong ngàm mộng mà chẳng xé toác dầm, còn mái hiên vươn bốn mét hắt bóng mát xuống sạp đá bên dưới. Kiến trúc sư bền vững ngày nay học sâu kỹ thuật khớp mộng ấy—chứng minh độ bền thực sự đến từ nương theo co giãn tự nhiên thay vì dùng xi măng giòn cứng cưỡng lại hơi ẩm.',
      questions:[
        {id:'ind_cefr_a09_q32',qNum:32,q:'How do century-old coastal timber joints respond smoothly to monsoon humidity?',options:['A. Iron brackets tighten automatically during high heat.','B. Unbonded wood sockets allow slight seasonal swelling without cracking beams.','C. Synthetic glue seals moisture completely outside outer rafters.','D. Concrete pillars absorb morning salt spray rapidly.'],ans:1,ansLetter:'B',explanation_vi:'Đoạn 2 nói gỗ không dán keo giãn nở nhẹ nhàng trong hốc mộng mà không làm nứt xé xà gỗ.'},
        {id:'ind_cefr_a09_q33',qNum:33,q:'What architectural element directly lowers afternoon warmth for market stalls below?',options:['A. Four-meter projecting roof eaves casting protective shade','B. Narrow sealed ground-level display windows','C. Heavy cement perimeter barriers blocking sea breezes','D. Electric misting fans bolted onto oak rafters'],ans:0,ansLetter:'A',explanation_vi:'Mái hiên vươn bốn mét đổ bóng mát xuống các sạp đá.'},
        {id:'ind_cefr_a09_q34',qNum:34,q:'What guiding principle do sustainable architects extract from these halls?',options:['A. Replace timber craftsmanship entirely with steel fasteners.','B. Design assemblies that accommodate physical material movement gracefully.','C. Avoid coastal locations with seasonal humidity shifts.','D. Paint traditional wooden mortises with thick acrylic coats.'],ans:1,ansLetter:'B',explanation_vi:'Câu cuối nhấn mạnh độ bền đến từ việc nương theo sự giãn nở tự nhiên (accommodating natural expansion) chứ không cưỡng ép cứng.'},
        {id:'ind_cefr_a09_q35',qNum:35,q:'The word "brittle" in the final clause contrasts most sharply with which quality of mortised oak?',options:['A. flexible resilience','B. damp heaviness','C. pale ornament','D. expensive import'],ans:0,ansLetter:'A',explanation_vi:'Brittle (giòn dễ nứt) tương phản trực tiếp với độ dẻo dai linh hoạt của khớp mộng gỗ chịu co giãn.'}
      ]
    },
    {
      setId:'ind_cefr_acad_10', part:7, test:'CEFR C2 Monetary Economics', topic:'CEFR C2 · Độ trễ Tiền tệ & Kỳ vọng Giá', passageType:'single', qRange:'36-39', docType:'economic note',
      instruction:'Read the C2 monetary analysis on policy lags and household inflation expectations, then choose the best answer.',
      passageTitle:'Why Interest-Rate Hikes Arrive Through Long Variable Lags',
      passageContent:'<article><h3>Macroeconomic Policy Note</h3><p>Unlike turning off a kitchen tap instantly, tightening central-bank policy rates transmits through regional factories and storefront leases only after notoriously long and variable lags. Companies holding five-year fixed loans barely alter hiring budgets during the initial six months after a rate uptick, while long commercial supply contracts keep sticker tags stable briefly through price stickiness.</p><p>Nevertheless, clear transparent bank communication shapes real outcomes far sooner through household expectations. When builders and unions trust that monetary authorities will guard medium-term purchasing power consistently without panicking over temporary fuel spikes, annual wage negotiations remain grounded—preventing fleeting supply bumps from calcifying into self-fulfilling cost spirals.</p></article>',
      passage_vi:'BẢN TIN CHÍNH SÁCH KINH TẾ VĨ MÔ\nKhông giống khóa vòi nước nhà bếp tắt ngay lập tức, thắt chặt lãi suất điều hành chỉ truyền dẫn qua nhà máy vùng và hợp đồng mặt bằng sau những độ trễ dài và biến thiên khó lường. Doanh nghiệp giữ khoản vay lãi cố định năm năm hầu như chưa đổi ngân sách tuyển dụng trong sáu tháng đầu, còn hợp đồng cung ứng dài hạn giữ giá niêm yết tạm ổn qua tính cứng nhắc giá cả.\nTuy vậy, truyền thông minh bạch của ngân hàng trung ương lại tác động sớm hơn hẳn qua kỳ vọng xã hội. Khi thợ xây và công đoàn tin nhà điều hành bảo vệ vững sức mua trung hạn mà không hốt hoảng vì giá xăng nhảy nhất thời, thương lượng lương giữ được nền tỉnh táo—ngăn cú sốc cung thoáng qua đông cứng thành vòng xoáy giá tự ứng nghiệm.',
      questions:[
        {id:'ind_cefr_a10_q36',qNum:36,q:'Why do multi-year fixed bank loans slow down initial interest-rate impact?',options:['A. Borrowers remain temporarily shielded from higher monthly borrowing rates.','B. Commercial contracts double retail sticker tags every six weeks.','C. Central banks stop communicating quarterly rate forecasts.','D. Regional builders prefer short-term overnight loans instead.'],ans:0,ansLetter:'A',explanation_vi:'Khoản vay cố định 5 năm khiến doanh nghiệp tạm chưa chịu lãi suất cao ngay trong 6 tháng đầu.'},
        {id:'ind_cefr_a10_q37',qNum:37,q:'What mechanism allows transparent bank communication to act faster than actual loan resets?',options:['A. Grounding inflation expectations during routine annual wage agreements','B. Compelling utility firms to cancel fuel surcharges immediately','C. Lowering import freight insurance rates overnight','D. Replacing fixed leases with weekly variable rents'],ans:0,ansLetter:'A',explanation_vi:'Đoạn 2 nói truyền thông rõ tạo niềm tin trung hạn giúp neo kỳ vọng trong đàm phán lương năm không leo thang theo cú sốc tạm thời.'},
        {id:'ind_cefr_a10_q38',qNum:38,q:'What does the verb "calcifying" imply in the concluding sentence?',options:['A. hardening permanently into a chronic inflation cycle','B. dissolving quickly under gentle seasonal rain','C. turning clear like marine coral reefs','D. rising modestly above baseline fuel tolls'],ans:0,ansLetter:'A',explanation_vi:'Calcify (vôi hóa -> cứng đơ khó gỡ) chỉ hiện tượng cú sốc tạm biến thành vòng xoáy dai dẳng mãn tính.'},
        {id:'ind_cefr_a10_q39',qNum:39,q:'What contrasts directly with turning off a kitchen water tap in paragraph 1?',options:['A. Gradual unpredictable timing of credit policy effects','B. Rapid overnight drops in seasonal timber prices','C. Instant customer cancellations at downtown bakeries','D. Automated bank fee rebates for orchardists'],ans:0,ansLetter:'A',explanation_vi:'Đối lập hành động tắt tức thì là độ trễ dài và thất thường (long and variable lags) của chính sách tiền tệ.'}
      ]
    },
    {
      setId:'ind_cefr_acad_11', part:7, test:'CEFR C2 Behavioral Synthesis', topic:'CEFR C2 · Nhận thức Siêu ngôn ngữ & Tin tức', passageType:'single', qRange:'40-43', docType:'media discourse review',
      instruction:'Read the C2 discourse analysis on statistical framing and hedging, then answer the questions.',
      passageTitle:'Spotting Statistical Framing and Missing Baselines in Policy Claims',
      passageContent:'<article><h3>Discourse & Evidence Review</h3><p>A municipal press notice proclaiming "Bicycle Theft Surged Two Hundred Percent in East Ward!" sounds alarming enough to demand immediate evening curfews. Yet checking raw station tallies often exposes tiny baselines—say climbing quietly from one forgotten unlocked scooter in April to three in May—alongside a neighboring ward whose rate fell sharply once steel racks went in.</p><p>Cultivating sharp C2 reading literacy means interrogating missing baselines, sample denominators, and modal certainty simultaneously. Credible analysts substitute hyperbolic headlines calmly with hedged precision: pairing relative percentages directly beside exact raw counts so readers weigh practical magnitude rather than panicking at dramatic mathematical ratios.</p></article>',
      passage_vi:'TẠP CHÍ DIỄN NGÔN & BẰNG CHỨNG\nMột thông cáo giật tít "Trộm xe đạp tăng vọt hai trăm phần trăm tại Phường Đông!" nghe đủ rùng mình để đòi giới nghiêm ngay. Nhưng tra bảng số thô của đồn lại dễ lộ mức nền siêu nhỏ—chẳng hạn nhích từ một chiếc xe quên khóa tháng Tư lên ba chiếc tháng Năm—ngay cạnh phường kế bên giảm mạnh khi lắp giá khóa thép.\nRèn năng lực đọc hiểu C2 sắc bén đồng nghĩa tự chất vấn mức nền bị ẩn, mẫu số khảo sát và độ chắc chắn ngôn từ. Người phân tích uy tín thay thế tít giật gân bằng độ chính xác điềm tĩnh: đặt tỷ lệ phần trăm ngay cạnh số đếm tuyệt đối thật để độc giả tự cân quy mô thực tế thay vì hoảng sợ bởi tỷ số phóng đại.',
      questions:[
        {id:'ind_cefr_a11_q40',qNum:40,q:'How can a dramatic "200 percent surge" headline misrepresent minor neighborhood trends?',options:['A. A tiny starting count makes minor fluctuations look huge as ratios.','B. Municipal clerks invent non-existent April scooter registries.','C. Steel bike racks increase street congestion during rush hour.','D. Readers consistently reject percentage charts inside daily papers.'],ans:0,ansLetter:'A',explanation_vi:'Từ 1 lên 3 vụ là tăng 200%, cho thấy mức nền quá nhỏ (tiny baselines) khiến tỷ lệ phần trăm bị thổi phồng giả.'},
        {id:'ind_cefr_a11_q41',qNum:41,q:'What concrete editorial habit prevents percentage-ratio distortion?',options:['A. Printing absolute raw tallies alongside relative percentage changes','B. Limiting municipal crime notices strictly to evening broadcasts','C. Omitting small monthly sample sizes from public summaries','D. Replacing street steel racks with plastic visitor posts'],ans:0,ansLetter:'A',explanation_vi:'Đoạn 2 khuyên đặt tỷ lệ tương đối ngay cạnh số đếm thô tuyệt đối (raw counts).'},
        {id:'ind_cefr_a11_q42',qNum:42,q:'What defines authentic C2 reading competence according to paragraph 2?',options:['A. Examining missing denominators, baseline sizes, and verbal certainty together','B. Memorizing poetic idioms without checking numerical footnotes','C. Accepting dramatic municipal press banners at face value','D. Replacing statistical summaries entirely with fictional interviews'],ans:0,ansLetter:'A',explanation_vi:'Đọc chuẩn C2 đòi hỏi đồng thời chất vấn mức nền bị thiếu, mẫu số và mức độ chắc chắn ngôn từ.'},
        {id:'ind_cefr_a11_q43',qNum:43,q:'The adjective "hyperbolic" in paragraph 2 is closest in meaning to -------.',options:['A. exaggerated','B. strictly mathematical','C. modestly undercounted','D. calmly verifiable'],ans:0,ansLetter:'A',explanation_vi:'Hyperbolic (cường điệu phóng đại) đồng nghĩa với exaggerated.'}
      ]
    },
    {
      setId:'ind_cefr_acad_12', part:7, test:'CEFR C2 Philosophy of Practice', topic:'CEFR C2 · Văn phong Tối giản & Tính Chính xác', passageType:'single', qRange:'44-47', docType:'style essay',
      instruction:'Read the C2 essay on clarity and intellectual restraint in technical writing and choose the best answer.',
      passageTitle:'Why True Lexical Mastery Favors Limpid Prose Over Pompous Filler',
      passageContent:'<article><h3>Style & Rhetoric Monograph</h3><p>Writers freshly encountering impressive Latinate vocabulary frequently mistake ornate weightiness for scholarly depth, inflating simple observations like "the valve leaked" into bloated nominalizations such as "the component exhibited sustained sealing non-conformance." Yet seasoned journal editors recognize immediately that cloudy circumlocution masks shaky logic rather than signaling command.</p><p>Genuine C2 poise mirrors glass craftsmanship: selecting rare exact verbs such as "obviate" or "corroborate" strictly where ordinary phrases blur nuance, while letting clean everyday verbs carry ninety percent of narrative weight. As clear prose sheds pretentious clutter, analytical reasoning emerges unmistakable—granting busy readers both swift comprehension and quiet aesthetic pleasure.</p></article>',
      passage_vi:'CHUYÊN LUẬN PHONG CÁCH & TU TỪ\nNgười mới tiếp cận vốn từ Hán-Latin đồ sộ hay nhầm lẫn vẻ nặng nề cầu kỳ là chiều sâu hàn lâm, thổi phồng câu giản dị "van bị rò" thành cụm danh từ hóa phình to kiểu "bộ phận bộc lộ sự bất tuân quy chuẩn làm kín kéo dài". Nhưng biên tập viên tạp chí lão luyện nhận ra ngay lối nói vòng vo mù mờ ấy che giấu tư duy lung lay chứ chẳng chứng tỏ bản lĩnh.\nPhong thái C2 đích thực giống nghề thổi thủy tinh: chỉ chọn động từ hiếm chuẩn xác như "obviate" (làm cho không còn cần thiết) hay "corroborate" (xác chứng bổ trợ) ở đúng chỗ từ thường bị nhòe sắc thái, còn chín mươi phần trăm câu chữ vẫn để động từ sáng rõ đời thường gánh vác. Khi văn bản trút bỏ lớp phô trương rườm rà, lập luận hiện lên trong suốt—mang lại cả tốc độ thấu hiểu lẫn nét đẹp êm dịu.',
      questions:[
        {id:'ind_cefr_a12_q44',qNum:44,q:'Why do seasoned editors distrust bloated nominalizations in academic manuscripts?',options:['A. Verbose jargon often conceals muddled reasoning rather than genuine depth.','B. Latinate nouns fail grammar checks across digital databases.','C. Most scholarly journals charge extra per page for technical verbs.','D. Valve seals cannot be described accurately without passive voice.'],ans:0,ansLetter:'A',explanation_vi:'Đoạn 1 nêu biên tập viên nhận ra lối nói vòng vo hay che giấu lập luận lỏng lẻo chứ không phải uyên bác.'},
        {id:'ind_cefr_a12_q45',qNum:45,q:'When does the author recommend employing precise rare C2 verbs like "obviate"?',options:['A. Specifically where blunter common phrasing blurs exact meaning','B. Inside every opening clause of formal student memoirs','C. Exclusively when replacing everyday physical nouns','D. Whenever a paragraph falls below four lines long'],ans:0,ansLetter:'A',explanation_vi:'Đoạn 2 nói chỉ dùng từ hiếm chuẩn xác tại đúng chỗ từ thông thường bị nhòe sắc thái (where ordinary phrases blur nuance).'},
        {id:'ind_cefr_a12_q46',qNum:46,q:'What proportion of clear writing should rest on clean direct everyday verbs?',options:['A. Barely ten percent','B. Roughly half','C. Around ninety percent','D. Zero percent inside academic reviews'],ans:2,ansLetter:'C',explanation_vi:'Chín mươi phần trăm (ninety percent) gánh nặng câu văn vẫn nên đặt lên động từ sáng rõ hằng ngày.'},
        {id:'ind_cefr_a12_q47',qNum:47,q:'What best defines the phrase "cloudy circumlocution" in paragraph 1?',options:['A. Wordy indirect phrasing that muddies straightforward meaning','B. Brief calm headings at top corners of charts','C. Clear mathematical proofs written cleanly inside footnotes','D. Weather summaries describing damp coastal fog'],ans:0,ansLetter:'A',explanation_vi:'Chỉ lối diễn đạt vòng vo dài chữ gây đục ý rõ ràng ban đầu.'}
      ]
    }
  ];

  // Stage 2: Open-licensed TOEIC Reading expansion (kdeppaei/toeic-question-ocean, MIT License)
  const oceanPack = {
  "oceanP5": [
    {
      "id": "ocean_p5_001",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "All expense reports must be submitted ------- Friday to receive reimbursement this month.",
      "options": [
        "A. on",
        "B. by",
        "C. with",
        "D. during"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. by — [Mức 400+ · Giới từ, Liên từ & Đại từ]. Giới từ / cụm giới từ \"by\" đi với danh từ hoặc cụm danh từ theo đúng quan hệ thời gian, nơi chốn hay mục đích."
    },
    {
      "id": "ocean_p5_002",
      "part": 5,
      "qNum": 0,
      "topic": "vocabulary",
      "q": "Ms. Huang is responsible ------- training newly hired employees.",
      "options": [
        "A. of",
        "B. with",
        "C. for",
        "D. to"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. for — [Mức 400+ · Cụm từ cố định (Collocation)]. \"for\" kết hợp thành cụm từ tự nhiên và chuẩn ngữ cảnh công sở TOEIC."
    },
    {
      "id": "ocean_p5_003",
      "part": 5,
      "qNum": 0,
      "topic": "vocabulary",
      "q": "Many customers are interested ------- the company's new membership program.",
      "options": [
        "A. at",
        "B. in",
        "C. for",
        "D. on"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. in — [Mức 400+ · Cụm từ cố định (Collocation)]. \"in\" kết hợp thành cụm từ tự nhiên và chuẩn ngữ cảnh công sở TOEIC."
    },
    {
      "id": "ocean_p5_004",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "The new software is capable of ------- large amounts of data.",
      "options": [
        "A. process",
        "B. processed",
        "C. processing",
        "D. to process"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. processing — [Mức 550+ · Thì, Thể bị động & Cấu trúc động từ]. Căn cứ mốc thời gian và vai trò động từ trong câu để chọn \"processing\"."
    },
    {
      "id": "ocean_p5_005",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "Ms. Patel ------- director of operations since last January.",
      "options": [
        "A. is",
        "B. was",
        "C. has been",
        "D. will be"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. has been — [Mức 550+ · Thì, Thể bị động & Cấu trúc động từ]. Căn cứ mốc thời gian và vai trò động từ trong câu để chọn \"has been\"."
    },
    {
      "id": "ocean_p5_006",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The outdoor event was canceled ------- heavy rain.",
      "options": [
        "A. because",
        "B. because of",
        "C. although",
        "D. despite"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. because of — [Mức 400+ · Giới từ, Liên từ & Đại từ]. Liên từ / trạng từ nối \"because of\" thể hiện đúng quan hệ logic giữa hai vế câu."
    },
    {
      "id": "ocean_p5_007",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The downtown branch will remain open, ------- the airport branch will close early.",
      "options": [
        "A. whereas",
        "B. unless",
        "C. because",
        "D. therefore"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. whereas — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Liên từ / trạng từ nối \"whereas\" thể hiện đúng quan hệ logic giữa hai vế câu."
    },
    {
      "id": "ocean_p5_008",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The consultant was ------- recommended by several former clients.",
      "options": [
        "A. high",
        "B. higher",
        "C. highly",
        "D. height"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. highly — [Mức 400+ · Từ loại & Biến thể từ]. \"highly\" là trạng từ (-ly), bổ nghĩa cho động từ, tính từ hoặc cả mệnh đề trong câu."
    },
    {
      "id": "ocean_p5_009",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "The company expects online sales to ------- significantly next quarter.",
      "options": [
        "A. increase",
        "B. increased",
        "C. increasing",
        "D. increases"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. increase — [Mức 400+ · Thì, Thể bị động & Cấu trúc động từ]. Căn cứ mốc thời gian và vai trò động từ trong câu để chọn \"increase\"."
    },
    {
      "id": "ocean_p5_010",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "Applicants ------- have at least three years of experience will be given priority.",
      "options": [
        "A. who",
        "B. whom",
        "C. whose",
        "D. which"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. who — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Đại từ hoặc trạng từ quan hệ \"who\" thay thế chính xác cho danh từ đứng trước."
    },
    {
      "id": "ocean_p5_011",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The shipment will arrive on time ------- the weather becomes severe.",
      "options": [
        "A. if",
        "B. unless",
        "C. because",
        "D. despite"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. unless — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Liên từ / trạng từ nối \"unless\" thể hiện đúng quan hệ logic giữa hai vế câu."
    },
    {
      "id": "ocean_p5_012",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "------- several delays, the construction project was completed within budget.",
      "options": [
        "A. Although",
        "B. Despite",
        "C. Because",
        "D. Unless"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. Despite — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Liên từ / trạng từ nối \"Despite\" thể hiện đúng quan hệ logic giữa hai vế câu."
    },
    {
      "id": "ocean_p5_013",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "Final ------- from the finance department is required before the purchase can be made.",
      "options": [
        "A. approve",
        "B. approved",
        "C. approval",
        "D. approving"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. approval — [Mức 400+ · Từ loại & Biến thể từ]. Vị trí chỗ trống cần tính từ \"approval\" để bổ nghĩa cho danh từ hoặc đứng sau động từ nối."
    },
    {
      "id": "ocean_p5_014",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The new filing system allows employees to locate documents more -------.",
      "options": [
        "A. efficient",
        "B. efficiency",
        "C. efficiently",
        "D. efficiencies"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. efficiently — [Mức 400+ · Từ loại & Biến thể từ]. \"efficiently\" là trạng từ (-ly), bổ nghĩa cho động từ, tính từ hoặc cả mệnh đề trong câu."
    },
    {
      "id": "ocean_p5_015",
      "part": 5,
      "qNum": 0,
      "topic": "vocabulary",
      "q": "The orientation session is scheduled ------- at 9:30 A.M.",
      "options": [
        "A. begin",
        "B. began",
        "C. to begin",
        "D. beginning"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. to begin — [Mức 400+ · Từ vựng & Collocation]. Chọn \"to begin\" để câu tự nhiên, đúng ngữ nghĩa thương mại trong ngữ cảnh."
    },
    {
      "id": "ocean_p5_016",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "Either the sales manager or her assistants ------- attending the trade show.",
      "options": [
        "A. is",
        "B. are",
        "C. was",
        "D. has"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. are — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Liên từ / trạng từ nối \"are\" thể hiện đúng quan hệ logic giữa hai vế câu."
    },
    {
      "id": "ocean_p5_017",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "Neither the printer nor the copy machines ------- functioning properly.",
      "options": [
        "A. is",
        "B. are",
        "C. has",
        "D. was"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. are — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Liên từ / trạng từ nối \"are\" thể hiện đúng quan hệ logic giữa hai vế câu."
    },
    {
      "id": "ocean_p5_018",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The seminar will cover not only customer service but also ------- management.",
      "options": [
        "A. time",
        "B. timely",
        "C. timing",
        "D. timed"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. time — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Cấu trúc song song (parallel structure) yêu cầu dạng tương ứng là \"time\"."
    },
    {
      "id": "ocean_p5_019",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "Additional information ------- available on the company's website.",
      "options": [
        "A. are",
        "B. were",
        "C. is",
        "D. have"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. is — [Mức 400+ · Thì, Thể bị động & Cấu trúc động từ]. Căn cứ mốc thời gian và vai trò động từ trong câu để chọn \"is\"."
    },
    {
      "id": "ocean_p5_020",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "By the time the manager arrived, the interview panel ------- the final candidate.",
      "options": [
        "A. already selected",
        "B. has already selected",
        "C. had already selected",
        "D. will select"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. had already selected — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Chủ ngữ chịu tác động nên dùng thể bị động hoặc phân từ phù hợp (\"had already selected\")."
    },
    {
      "id": "ocean_p5_021",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "The company installed energy-efficient lighting ------- electricity costs.",
      "options": [
        "A. reduce",
        "B. reduced",
        "C. reducing",
        "D. to reduce"
      ],
      "ans": 3,
      "ansLetter": "D",
      "explanation_vi": "Đáp án đúng: D. to reduce — [Mức 400+ · Thì, Thể bị động & Cấu trúc động từ]. Căn cứ mốc thời gian và vai trò động từ trong câu để chọn \"to reduce\"."
    },
    {
      "id": "ocean_p5_022",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "------- the quarterly report, Mr. Diaz sent it to the board members.",
      "options": [
        "A. Completed",
        "B. Completing",
        "C. Having completed",
        "D. To completing"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. Having completed — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Rút gọn mệnh đề / cụm phân từ bằng \"Having completed\" tùy theo nghĩa chủ động hay bị động."
    },
    {
      "id": "ocean_p5_023",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The updated policy, ------- was announced yesterday, takes effect immediately.",
      "options": [
        "A. who",
        "B. which",
        "C. where",
        "D. what"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. which — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Đại từ hoặc trạng từ quan hệ \"which\" thay thế chính xác cho danh từ đứng trước."
    },
    {
      "id": "ocean_p5_024",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "Customers ------- orders were damaged will receive replacements at no charge.",
      "options": [
        "A. who",
        "B. whose",
        "C. which",
        "D. whom"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. whose — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Chọn \"whose\" phù hợp về mặt ngữ pháp và liên kết cấu trúc câu."
    },
    {
      "id": "ocean_p5_025",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The annual meeting, at ------- shareholders vote on major proposals, will be held in June.",
      "options": [
        "A. that",
        "B. where",
        "C. which",
        "D. what"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. which — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Giới từ / cụm giới từ \"which\" đi với danh từ hoặc cụm danh từ theo đúng quan hệ thời gian, nơi chốn hay mục đích."
    },
    {
      "id": "ocean_p5_026",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "If I ------- in charge of the project, I would revise the schedule.",
      "options": [
        "A. am",
        "B. was",
        "C. were",
        "D. had been"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. were — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"were\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_027",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "------- we known about the road closure, we would have taken another route.",
      "options": [
        "A. If",
        "B. Were",
        "C. Had",
        "D. Should"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. Had — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"Had\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_028",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "All applications must ------- electronically through the company portal.",
      "options": [
        "A. submit",
        "B. be submitted",
        "C. submitted",
        "D. be submitting"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. be submitted — [Mức 550+ · Thì, Thể bị động & Cấu trúc động từ]. Chủ ngữ chịu tác động nên dùng thể bị động hoặc phân từ phù hợp (\"be submitted\")."
    },
    {
      "id": "ocean_p5_029",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "Of the three candidates interviewed, Ms. Walker was the ------- qualified.",
      "options": [
        "A. more",
        "B. most",
        "C. much",
        "D. very"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. most — [Mức 550+ · Từ loại & Biến thể từ]. Dùng hình thức so sánh chuẩn \"most\" phù hợp với cấu trúc câu."
    },
    {
      "id": "ocean_p5_030",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The new procedure requires ------- steps than the previous one.",
      "options": [
        "A. few",
        "B. fewer",
        "C. less",
        "D. little"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. fewer — [Mức 400+ · Giới từ, Liên từ & Đại từ]. Chọn \"fewer\" phù hợp về mặt ngữ pháp và liên kết cấu trúc câu."
    },
    {
      "id": "ocean_p5_031",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "There is very ------- time left before the registration deadline.",
      "options": [
        "A. few",
        "B. fewer",
        "C. little",
        "D. many"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. little — [Mức 400+ · Giới từ, Liên từ & Đại từ]. Chọn \"little\" phù hợp về mặt ngữ pháp và liên kết cấu trúc câu."
    },
    {
      "id": "ocean_p5_032",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The first printer is out of order, so please use ------- one.",
      "options": [
        "A. other",
        "B. another",
        "C. others",
        "D. the others"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. another — [Mức 400+ · Giới từ, Liên từ & Đại từ]. Chọn \"another\" phù hợp về mặt ngữ pháp và liên kết cấu trúc câu."
    },
    {
      "id": "ocean_p5_033",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "Each of the conference participants ------- a name badge.",
      "options": [
        "A. receive",
        "B. receives",
        "C. receiving",
        "D. have received"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. receives — [Mức 550+ · Thì, Thể bị động & Cấu trúc động từ]. Động từ \"receives\" hòa hợp số ít/số nhiều với chủ ngữ chính của câu."
    },
    {
      "id": "ocean_p5_034",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The survey received ------- responses from overseas customers.",
      "options": [
        "A. much",
        "B. many",
        "C. a little",
        "D. less"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. many — [Mức 400+ · Giới từ, Liên từ & Đại từ]. Chọn \"many\" phù hợp về mặt ngữ pháp và liên kết cấu trúc câu."
    },
    {
      "id": "ocean_p5_035",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "No personal calls are permitted ------- working hours.",
      "options": [
        "A. while",
        "B. during",
        "C. since",
        "D. until"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. during — [Mức 400+ · Giới từ, Liên từ & Đại từ]. Giới từ / cụm giới từ \"during\" đi với danh từ hoặc cụm danh từ theo đúng quan hệ thời gian, nơi chốn hay mục đích."
    },
    {
      "id": "ocean_p5_036",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "Please return the signed agreement ------- ten business days.",
      "options": [
        "A. within",
        "B. between",
        "C. among",
        "D. through"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. within — [Mức 400+ · Giới từ, Liên từ & Đại từ]. Giới từ / cụm giới từ \"within\" đi với danh từ hoặc cụm danh từ theo đúng quan hệ thời gian, nơi chốn hay mục đích."
    },
    {
      "id": "ocean_p5_037",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "------- the weather forecast, the storm should pass by noon.",
      "options": [
        "A. According to",
        "B. Because",
        "C. In spite",
        "D. Meanwhile"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. According to — [Mức 400+ · Giới từ, Liên từ & Đại từ]. Giới từ / cụm giới từ \"According to\" đi với danh từ hoặc cụm danh từ theo đúng quan hệ thời gian, nơi chốn hay mục đích."
    },
    {
      "id": "ocean_p5_038",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "------- the base salary, employees receive transportation allowances.",
      "options": [
        "A. In addition to",
        "B. Instead",
        "C. Although",
        "D. Except"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. In addition to — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Giới từ / cụm giới từ \"In addition to\" đi với danh từ hoặc cụm danh từ theo đúng quan hệ thời gian, nơi chốn hay mục đích."
    },
    {
      "id": "ocean_p5_039",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The company revised its policy ------- customer feedback.",
      "options": [
        "A. in response to",
        "B. in charge of",
        "C. in favor of",
        "D. in case of"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. in response to — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Giới từ / cụm giới từ \"in response to\" đi với danh từ hoặc cụm danh từ theo đúng quan hệ thời gian, nơi chốn hay mục đích."
    },
    {
      "id": "ocean_p5_040",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "Ms. Reed accepted the award ------- the entire design team.",
      "options": [
        "A. on behalf of",
        "B. in spite of",
        "C. with regard to",
        "D. apart from"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. on behalf of — [Mức 400+ · Giới từ, Liên từ & Đại từ]. Giới từ / cụm giới từ \"on behalf of\" đi với danh từ hoặc cụm danh từ theo đúng quan hệ thời gian, nơi chốn hay mục đích."
    },
    {
      "id": "ocean_p5_041",
      "part": 5,
      "qNum": 0,
      "topic": "vocabulary",
      "q": "Full-time employees are eligible ------- health insurance benefits.",
      "options": [
        "A. at",
        "B. to",
        "C. for",
        "D. with"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. for — [Mức 400+ · Cụm từ cố định (Collocation)]. \"for\" kết hợp thành cụm từ tự nhiên và chuẩn ngữ cảnh công sở TOEIC."
    },
    {
      "id": "ocean_p5_042",
      "part": 5,
      "qNum": 0,
      "topic": "vocabulary",
      "q": "Are you familiar ------- the updated reservation system?",
      "options": [
        "A. for",
        "B. to",
        "C. with",
        "D. of"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. with — [Mức 400+ · Cụm từ cố định (Collocation)]. \"with\" kết hợp thành cụm từ tự nhiên và chuẩn ngữ cảnh công sở TOEIC."
    },
    {
      "id": "ocean_p5_043",
      "part": 5,
      "qNum": 0,
      "topic": "vocabulary",
      "q": "This model is similar ------- the one released last year.",
      "options": [
        "A. with",
        "B. to",
        "C. for",
        "D. as"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. to — [Mức 400+ · Cụm từ cố định (Collocation)]. \"to\" kết hợp thành cụm từ tự nhiên và chuẩn ngữ cảnh công sở TOEIC."
    },
    {
      "id": "ocean_p5_044",
      "part": 5,
      "qNum": 0,
      "topic": "vocabulary",
      "q": "Management is aware ------- the technical issue and is working on a solution.",
      "options": [
        "A. about",
        "B. of",
        "C. with",
        "D. from"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. of — [Mức 400+ · Cụm từ cố định (Collocation)]. \"of\" kết hợp thành cụm từ tự nhiên và chuẩn ngữ cảnh công sở TOEIC."
    },
    {
      "id": "ocean_p5_045",
      "part": 5,
      "qNum": 0,
      "topic": "vocabulary",
      "q": "Most clients were satisfied ------- the revised proposal.",
      "options": [
        "A. with",
        "B. at",
        "C. to",
        "D. of"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. with — [Mức 400+ · Cụm từ cố định (Collocation)]. \"with\" kết hợp thành cụm từ tự nhiên và chuẩn ngữ cảnh công sở TOEIC."
    },
    {
      "id": "ocean_p5_046",
      "part": 5,
      "qNum": 0,
      "topic": "vocabulary",
      "q": "The delay was due ------- an unexpected equipment failure.",
      "options": [
        "A. for",
        "B. from",
        "C. to",
        "D. of"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. to — [Mức 400+ · Cụm từ cố định (Collocation)]. \"to\" kết hợp thành cụm từ tự nhiên và chuẩn ngữ cảnh công sở TOEIC."
    },
    {
      "id": "ocean_p5_047",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The store will remain open ------- the renovation work.",
      "options": [
        "A. regardless of",
        "B. because",
        "C. unless",
        "D. whereas"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. regardless of — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Giới từ / cụm giới từ \"regardless of\" đi với danh từ hoặc cụm danh từ theo đúng quan hệ thời gian, nơi chốn hay mục đích."
    },
    {
      "id": "ocean_p5_048",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "All visitors must register at the front desk prior ------- entering the laboratory.",
      "options": [
        "A. of",
        "B. to",
        "C. for",
        "D. with"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. to — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Giới từ / cụm giới từ \"to\" đi với danh từ hoặc cụm danh từ theo đúng quan hệ thời gian, nơi chốn hay mục đích."
    },
    {
      "id": "ocean_p5_049",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The committee has not decided ------- the event will be held indoors or outdoors.",
      "options": [
        "A. that",
        "B. whether",
        "C. what",
        "D. which"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. whether — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Chọn \"whether\" phù hợp về mặt ngữ pháp và liên kết cấu trúc câu."
    },
    {
      "id": "ocean_p5_050",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The instructions were rewritten ------- new users could understand them more easily.",
      "options": [
        "A. so that",
        "B. because of",
        "C. even though",
        "D. in case of"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. so that — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Liên từ / trạng từ nối \"so that\" thể hiện đúng quan hệ logic giữa hai vế câu."
    },
    {
      "id": "ocean_p5_051",
      "part": 5,
      "qNum": 0,
      "topic": "vocabulary",
      "q": "The purchasing manager will ------- with several suppliers before signing a contract.",
      "options": [
        "A. negotiate",
        "B. decorate",
        "C. hesitate",
        "D. celebrate"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. negotiate — [Mức 400+ · Từ vựng & Collocation]. Chọn \"negotiate\" để câu tự nhiên, đúng ngữ nghĩa thương mại trong ngữ cảnh."
    },
    {
      "id": "ocean_p5_052",
      "part": 5,
      "qNum": 0,
      "topic": "vocabulary",
      "q": "Because the speaker became ill, the seminar had to be -------.",
      "options": [
        "A. postponed",
        "B. promoted",
        "C. produced",
        "D. permitted"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. postponed — [Mức 400+ · Từ vựng & Collocation]. Chọn \"postponed\" để câu tự nhiên, đúng ngữ nghĩa thương mại trong ngữ cảnh."
    },
    {
      "id": "ocean_p5_053",
      "part": 5,
      "qNum": 0,
      "topic": "vocabulary",
      "q": "The warehouse manager checks the ------- every Friday to prevent shortages.",
      "options": [
        "A. inventory",
        "B. itinerary",
        "C. interview",
        "D. invoice"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. inventory — [Mức 400+ · Từ vựng & Collocation]. Chọn \"inventory\" để câu tự nhiên, đúng ngữ nghĩa thương mại trong ngữ cảnh."
    },
    {
      "id": "ocean_p5_054",
      "part": 5,
      "qNum": 0,
      "topic": "vocabulary",
      "q": "Employees should attach receipts when requesting travel -------.",
      "options": [
        "A. reimbursement",
        "B. advertisement",
        "C. achievement",
        "D. employment"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. reimbursement — [Mức 400+ · Từ vựng & Collocation]. Chọn \"reimbursement\" để câu tự nhiên, đúng ngữ nghĩa thương mại trong ngữ cảnh."
    },
    {
      "id": "ocean_p5_055",
      "part": 5,
      "qNum": 0,
      "topic": "vocabulary",
      "q": "The laptop comes with a two-year ------- covering parts and labor.",
      "options": [
        "A. warranty",
        "B. salary",
        "C. vacancy",
        "D. facility"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. warranty — [Mức 400+ · Từ vựng & Collocation]. Chọn \"warranty\" để câu tự nhiên, đúng ngữ nghĩa thương mại trong ngữ cảnh."
    },
    {
      "id": "ocean_p5_056",
      "part": 5,
      "qNum": 0,
      "topic": "vocabulary",
      "q": "The customer called to ask when her ------- would arrive.",
      "options": [
        "A. shipment",
        "B. leadership",
        "C. membership",
        "D. internship"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. shipment — [Mức 400+ · Từ vựng & Collocation]. Chọn \"shipment\" để câu tự nhiên, đúng ngữ nghĩa thương mại trong ngữ cảnh."
    },
    {
      "id": "ocean_p5_057",
      "part": 5,
      "qNum": 0,
      "topic": "vocabulary",
      "q": "The technology firm plans to ------- a smaller competitor.",
      "options": [
        "A. acquire",
        "B. require",
        "C. inquire",
        "D. retire"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. acquire — [Mức 550+ · Từ vựng & Collocation]. Chọn \"acquire\" để câu tự nhiên, đúng ngữ nghĩa thương mại trong ngữ cảnh."
    },
    {
      "id": "ocean_p5_058",
      "part": 5,
      "qNum": 0,
      "topic": "vocabulary",
      "q": "The company's annual ------- increased by twelve percent.",
      "options": [
        "A. revenue",
        "B. review",
        "C. renewal",
        "D. reservation"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. revenue — [Mức 550+ · Từ vựng & Collocation]. Chọn \"revenue\" để câu tự nhiên, đúng ngữ nghĩa thương mại trong ngữ cảnh."
    },
    {
      "id": "ocean_p5_059",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "Each ------- must submit a résumé and two references.",
      "options": [
        "A. applicant",
        "B. appliance",
        "C. appointment",
        "D. application"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. applicant — [Mức 400+ · Từ loại & Biến thể từ]. Vị trí chỗ trống cần tính từ \"applicant\" để bổ nghĩa cho danh từ hoặc đứng sau động từ nối."
    },
    {
      "id": "ocean_p5_060",
      "part": 5,
      "qNum": 0,
      "topic": "vocabulary",
      "q": "Visitors can pick up a product ------- at the information desk.",
      "options": [
        "A. brochure",
        "B. branch",
        "C. bargain",
        "D. budget"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. brochure — [Mức 400+ · Từ vựng & Collocation]. Chọn \"brochure\" để câu tự nhiên, đúng ngữ nghĩa thương mại trong ngữ cảnh."
    },
    {
      "id": "ocean_p5_061",
      "part": 5,
      "qNum": 0,
      "topic": "vocabulary",
      "q": "Employees are encouraged to become familiar ------- the new safety procedures.",
      "options": [
        "A. to",
        "B. with",
        "C. for",
        "D. of"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. with — [Mức 400+ · Cụm từ cố định (Collocation)]. \"with\" kết hợp thành cụm từ tự nhiên và chuẩn ngữ cảnh công sở TOEIC."
    },
    {
      "id": "ocean_p5_062",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "The committee is committed to ------- energy consumption by ten percent.",
      "options": [
        "A. reduce",
        "B. reduced",
        "C. reducing",
        "D. reduction"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. reducing — [Mức 550+ · Thì, Thể bị động & Cấu trúc động từ]. Chủ ngữ chịu tác động nên dùng thể bị động hoặc phân từ phù hợp (\"reducing\")."
    },
    {
      "id": "ocean_p5_063",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "Ms. Flores is accustomed to ------- with international clients.",
      "options": [
        "A. work",
        "B. worked",
        "C. working",
        "D. be worked"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. working — [Mức 550+ · Thì, Thể bị động & Cấu trúc động từ]. Căn cứ mốc thời gian và vai trò động từ trong câu để chọn \"working\"."
    },
    {
      "id": "ocean_p5_064",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "All visitors are required ------- a temporary identification badge.",
      "options": [
        "A. wear",
        "B. wearing",
        "C. to wear",
        "D. wore"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. to wear — [Mức 400+ · Thì, Thể bị động & Cấu trúc động từ]. Căn cứ mốc thời gian và vai trò động từ trong câu để chọn \"to wear\"."
    },
    {
      "id": "ocean_p5_065",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "Demand for the new service is likely ------- during the holiday season.",
      "options": [
        "A. increase",
        "B. to increase",
        "C. increasing",
        "D. increased"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. to increase — [Mức 550+ · Thì, Thể bị động & Cấu trúc động từ]. Căn cứ mốc thời gian và vai trò động từ trong câu để chọn \"to increase\"."
    },
    {
      "id": "ocean_p5_066",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The revised contract is different ------- the version we reviewed last week.",
      "options": [
        "A. with",
        "B. than",
        "C. from",
        "D. to"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. from — [Mức 400+ · Giới từ, Liên từ & Đại từ]. Giới từ / cụm giới từ \"from\" đi với danh từ hoặc cụm danh từ theo đúng quan hệ thời gian, nơi chốn hay mục đích."
    },
    {
      "id": "ocean_p5_067",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The conference fee is inclusive ------- lunch and printed materials.",
      "options": [
        "A. of",
        "B. for",
        "C. to",
        "D. with"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. of — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Giới từ / cụm giới từ \"of\" đi với danh từ hoặc cụm danh từ theo đúng quan hệ thời gian, nơi chốn hay mục đích."
    },
    {
      "id": "ocean_p5_068",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "Please read the installation instructions ------- before operating the equipment.",
      "options": [
        "A. careful",
        "B. carefully",
        "C. carefulness",
        "D. more careful"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. carefully — [Mức 550+ · Từ loại & Biến thể từ]. \"carefully\" là trạng từ (-ly), bổ nghĩa cho động từ, tính từ hoặc cả mệnh đề trong câu."
    },
    {
      "id": "ocean_p5_069",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The manager praised the team for its ------- response to the customer complaint.",
      "options": [
        "A. prompt",
        "B. promptly",
        "C. promptness",
        "D. prompted"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. prompt — [Mức 400+ · Từ loại & Biến thể từ]. Xét cấu trúc từ loại trước/sau chỗ trống để chọn dạng đúng là \"prompt\"."
    },
    {
      "id": "ocean_p5_070",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "A list of approved vendors ------- available from the purchasing department.",
      "options": [
        "A. are",
        "B. were",
        "C. is",
        "D. have"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. is — [Mức 550+ · Thì, Thể bị động & Cấu trúc động từ]. Động từ \"is\" hòa hợp số ít/số nhiều với chủ ngữ chính của câu."
    },
    {
      "id": "ocean_p5_071",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The factory ------- the components are assembled operates around the clock.",
      "options": [
        "A. which",
        "B. where",
        "C. who",
        "D. when"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. where — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Đại từ hoặc trạng từ quan hệ \"where\" thay thế chính xác cho danh từ đứng trước."
    },
    {
      "id": "ocean_p5_072",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The consultant to ------- we sent the financial records will arrive tomorrow.",
      "options": [
        "A. who",
        "B. whom",
        "C. whose",
        "D. which"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. whom — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Đại từ hoặc trạng từ quan hệ \"whom\" thay thế chính xác cho danh từ đứng trước."
    },
    {
      "id": "ocean_p5_073",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "Not until the final inspection ------- the building open to the public.",
      "options": [
        "A. did",
        "B. was",
        "C. was it",
        "D. it was"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. was — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"was\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_074",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "------- near the main entrance, the information desk is easy to find.",
      "options": [
        "A. Located",
        "B. Locating",
        "C. To locate",
        "D. Having located"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. Located — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Rút gọn mệnh đề / cụm phân từ bằng \"Located\" tùy theo nghĩa chủ động hay bị động."
    },
    {
      "id": "ocean_p5_075",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "The company ------- three new branches so far this year.",
      "options": [
        "A. opens",
        "B. opened",
        "C. has opened",
        "D. will open"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. has opened — [Mức 550+ · Thì, Thể bị động & Cấu trúc động từ]. Căn cứ mốc thời gian và vai trò động từ trong câu để chọn \"has opened\"."
    },
    {
      "id": "ocean_p5_076",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "By the end of June, the construction crew ------- the roof repairs.",
      "options": [
        "A. completes",
        "B. completed",
        "C. will complete",
        "D. will have completed"
      ],
      "ans": 3,
      "ansLetter": "D",
      "explanation_vi": "Đáp án đúng: D. will have completed — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Chủ ngữ chịu tác động nên dùng thể bị động hoặc phân từ phù hợp (\"will have completed\")."
    },
    {
      "id": "ocean_p5_077",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The new delivery system is considerably ------- than the previous one.",
      "options": [
        "A. reliable",
        "B. more reliable",
        "C. most reliable",
        "D. reliably"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. more reliable — [Mức 550+ · Từ loại & Biến thể từ]. Vị trí chỗ trống cần tính từ \"more reliable\" để bổ nghĩa cho danh từ hoặc đứng sau động từ nối."
    },
    {
      "id": "ocean_p5_078",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "Employees may choose the training session that best fits ------- schedule.",
      "options": [
        "A. they",
        "B. them",
        "C. their",
        "D. theirs"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. their — [Mức 400+ · Giới từ, Liên từ & Đại từ]. Chọn \"their\" phù hợp về mặt ngữ pháp và liên kết cấu trúc câu."
    },
    {
      "id": "ocean_p5_079",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The product received excellent reviews; -------, sales remained below expectations.",
      "options": [
        "A. therefore",
        "B. however",
        "C. in addition",
        "D. for example"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. however — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Liên từ / trạng từ nối \"however\" thể hiện đúng quan hệ logic giữa hai vế câu."
    },
    {
      "id": "ocean_p5_080",
      "part": 5,
      "qNum": 0,
      "topic": "vocabulary",
      "q": "The board decided to ------- additional funds to employee training.",
      "options": [
        "A. allocate",
        "B. locate",
        "C. calculate",
        "D. translate"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. allocate — [Mức 550+ · Từ vựng & Collocation]. Chọn \"allocate\" để câu tự nhiên, đúng ngữ nghĩa thương mại trong ngữ cảnh."
    },
    {
      "id": "ocean_p5_081",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The training manual is divided ------- five sections.",
      "options": [
        "A. into",
        "B. among",
        "C. between",
        "D. through"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. into — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Giới từ / cụm giới từ \"into\" đi với danh từ hoặc cụm danh từ theo đúng quan hệ thời gian, nơi chốn hay mục đích."
    },
    {
      "id": "ocean_p5_082",
      "part": 5,
      "qNum": 0,
      "topic": "vocabulary",
      "q": "The proposed schedule is acceptable ------- all department managers.",
      "options": [
        "A. to",
        "B. with",
        "C. for",
        "D. of"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. to — [Mức 550+ · Cụm từ cố định (Collocation)]. \"to\" kết hợp thành cụm từ tự nhiên và chuẩn ngữ cảnh công sở TOEIC."
    },
    {
      "id": "ocean_p5_083",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "All invoices ------- after the deadline will be processed next month.",
      "options": [
        "A. receive",
        "B. received",
        "C. receiving",
        "D. to receive"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. received — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Rút gọn mệnh đề / cụm phân từ bằng \"received\" tùy theo nghĩa chủ động hay bị động."
    },
    {
      "id": "ocean_p5_084",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "Please notify the receptionist ------- you expect a visitor.",
      "options": [
        "A. if",
        "B. despite",
        "C. during",
        "D. because of"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. if — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Chọn \"if\" phù hợp về mặt ngữ pháp và liên kết cấu trúc câu."
    },
    {
      "id": "ocean_p5_085",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "Only after the software was updated ------- the error disappear.",
      "options": [
        "A. did",
        "B. was",
        "C. had",
        "D. has"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. did — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"did\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_086",
      "part": 5,
      "qNum": 0,
      "topic": "vocabulary",
      "q": "The hotel will ------- guests for any charges made in error.",
      "options": [
        "A. reimburse",
        "B. recruit",
        "C. reserve",
        "D. relocate"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. reimburse — [Mức 400+ · Từ vựng & Collocation]. Chọn \"reimburse\" để câu tự nhiên, đúng ngữ nghĩa thương mại trong ngữ cảnh."
    },
    {
      "id": "ocean_p5_087",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The expansion project requires careful financial -------.",
      "options": [
        "A. plan",
        "B. planned",
        "C. planning",
        "D. planner"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. planning — [Mức 550+ · Từ loại & Biến thể từ]. Xét cấu trúc từ loại trước/sau chỗ trống để chọn dạng đúng là \"planning\"."
    },
    {
      "id": "ocean_p5_088",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The two proposals are similar, but the second is less expensive than -------.",
      "options": [
        "A. one",
        "B. ones",
        "C. the other",
        "D. another"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. the other — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Chọn \"the other\" phù hợp về mặt ngữ pháp và liên kết cấu trúc câu."
    },
    {
      "id": "ocean_p5_089",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The warranty remains valid ------- three years from the date of purchase.",
      "options": [
        "A. for",
        "B. since",
        "C. during",
        "D. until"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. for — [Mức 400+ · Giới từ, Liên từ & Đại từ]. Giới từ / cụm giới từ \"for\" đi với danh từ hoặc cụm danh từ theo đúng quan hệ thời gian, nơi chốn hay mục đích."
    },
    {
      "id": "ocean_p5_090",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The final decision rests ------- the executive committee.",
      "options": [
        "A. with",
        "B. to",
        "C. for",
        "D. into"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. with — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Giới từ / cụm giới từ \"with\" đi với danh từ hoặc cụm danh từ theo đúng quan hệ thời gian, nơi chốn hay mục đích."
    },
    {
      "id": "ocean_p5_091",
      "part": 5,
      "qNum": 0,
      "topic": "vocabulary",
      "q": "The new regulations are applicable ------- all overseas branches.",
      "options": [
        "A. to",
        "B. with",
        "C. for",
        "D. at"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. to — [Mức 550+ · Cụm từ cố định (Collocation)]. \"to\" kết hợp thành cụm từ tự nhiên và chuẩn ngữ cảnh công sở TOEIC."
    },
    {
      "id": "ocean_p5_092",
      "part": 5,
      "qNum": 0,
      "topic": "vocabulary",
      "q": "Several employees expressed concern ------- the proposed schedule change.",
      "options": [
        "A. about",
        "B. with",
        "C. from",
        "D. into"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. about — [Mức 550+ · Cụm từ cố định (Collocation)]. \"about\" kết hợp thành cụm từ tự nhiên và chuẩn ngữ cảnh công sở TOEIC."
    },
    {
      "id": "ocean_p5_093",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The hotel offers ------- transportation to and from the airport.",
      "options": [
        "A. complimentary",
        "B. compliment",
        "C. complimented",
        "D. complimentarily"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. complimentary — [Mức 400+ · Từ loại & Biến thể từ]. Xét cấu trúc từ loại trước/sau chỗ trống để chọn dạng đúng là \"complimentary\"."
    },
    {
      "id": "ocean_p5_094",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The board requested a more ------- analysis of the proposal.",
      "options": [
        "A. detail",
        "B. detailed",
        "C. details",
        "D. detailing"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. detailed — [Mức 550+ · Từ loại & Biến thể từ]. Xét cấu trúc từ loại trước/sau chỗ trống để chọn dạng đúng là \"detailed\"."
    },
    {
      "id": "ocean_p5_095",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "The research team ------- the survey results before publishing its report.",
      "options": [
        "A. verifies",
        "B. will verify",
        "C. verified",
        "D. has verifying"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. will verify — [Mức 550+ · Thì, Thể bị động & Cấu trúc động từ]. Căn cứ mốc thời gian và vai trò động từ trong câu để chọn \"will verify\"."
    },
    {
      "id": "ocean_p5_096",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "This is the first time the company ------- a conference in Bangkok.",
      "options": [
        "A. hosts",
        "B. hosted",
        "C. has hosted",
        "D. will host"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. has hosted — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Căn cứ mốc thời gian và vai trò động từ trong câu để chọn \"has hosted\"."
    },
    {
      "id": "ocean_p5_097",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The applicants, several of ------- have worked abroad, will be interviewed today.",
      "options": [
        "A. who",
        "B. whom",
        "C. whose",
        "D. which"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. whom — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Đại từ hoặc trạng từ quan hệ \"whom\" thay thế chính xác cho danh từ đứng trước."
    },
    {
      "id": "ocean_p5_098",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The committee will discuss ------- additional funding is necessary.",
      "options": [
        "A. whether",
        "B. despite",
        "C. which",
        "D. during"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. whether — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Chọn \"whether\" phù hợp về mặt ngữ pháp và liên kết cấu trúc câu."
    },
    {
      "id": "ocean_p5_099",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "Customers ------- to the loyalty program receive monthly coupons.",
      "options": [
        "A. subscribe",
        "B. subscribed",
        "C. subscribing",
        "D. subscription"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. subscribed — [Mức 550+ · Thì, Thể bị động & Cấu trúc động từ]. Rút gọn mệnh đề / cụm phân từ bằng \"subscribed\" tùy theo nghĩa chủ động hay bị động."
    },
    {
      "id": "ocean_p5_100",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "------- all required documents, the applicant proceeded to the interview room.",
      "options": [
        "A. Submit",
        "B. Submitted",
        "C. Having submitted",
        "D. To submitting"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. Having submitted — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Rút gọn mệnh đề / cụm phân từ bằng \"Having submitted\" tùy theo nghĩa chủ động hay bị động."
    },
    {
      "id": "ocean_p5_101",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "Only a ------- employees volunteered for the weekend event.",
      "options": [
        "A. few",
        "B. little",
        "C. much",
        "D. less"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. few — [Mức 400+ · Giới từ, Liên từ & Đại từ]. Chọn \"few\" phù hợp về mặt ngữ pháp và liên kết cấu trúc câu."
    },
    {
      "id": "ocean_p5_102",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "This year's exhibition attracted ------- visitors than last year's event.",
      "options": [
        "A. many",
        "B. more",
        "C. most",
        "D. much"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. more — [Mức 550+ · Từ loại & Biến thể từ]. Dùng hình thức so sánh chuẩn \"more\" phù hợp với cấu trúc câu."
    },
    {
      "id": "ocean_p5_103",
      "part": 5,
      "qNum": 0,
      "topic": "vocabulary",
      "q": "The company will ------- the damaged items at no additional cost.",
      "options": [
        "A. replace",
        "B. release",
        "C. relieve",
        "D. represent"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. replace — [Mức 550+ · Từ vựng & Collocation]. Chọn \"replace\" để câu tự nhiên, đúng ngữ nghĩa thương mại trong ngữ cảnh."
    },
    {
      "id": "ocean_p5_104",
      "part": 5,
      "qNum": 0,
      "topic": "vocabulary",
      "q": "Managers are expected to ------- potential risks before approving a project.",
      "options": [
        "A. assess",
        "B. access",
        "C. assist",
        "D. assign"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. assess — [Mức 700+ · Từ vựng & Collocation]. Chọn \"assess\" để câu tự nhiên, đúng ngữ nghĩa thương mại trong ngữ cảnh."
    },
    {
      "id": "ocean_p5_105",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The conference registration fee must be paid ------- advance.",
      "options": [
        "A. in",
        "B. on",
        "C. at",
        "D. by"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. in — [Mức 400+ · Giới từ, Liên từ & Đại từ]. Giới từ / cụm giới từ \"in\" đi với danh từ hoặc cụm danh từ theo đúng quan hệ thời gian, nơi chốn hay mục đích."
    },
    {
      "id": "ocean_p5_106",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The renovation was completed ------- accordance with local safety regulations.",
      "options": [
        "A. in",
        "B. on",
        "C. for",
        "D. to"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. in — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Giới từ / cụm giới từ \"in\" đi với danh từ hoặc cụm danh từ theo đúng quan hệ thời gian, nơi chốn hay mục đích."
    },
    {
      "id": "ocean_p5_107",
      "part": 5,
      "qNum": 0,
      "topic": "vocabulary",
      "q": "The committee is composed ------- representatives from six departments.",
      "options": [
        "A. of",
        "B. to",
        "C. with",
        "D. for"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. of — [Mức 550+ · Cụm từ cố định (Collocation)]. \"of\" kết hợp thành cụm từ tự nhiên và chuẩn ngữ cảnh công sở TOEIC."
    },
    {
      "id": "ocean_p5_108",
      "part": 5,
      "qNum": 0,
      "topic": "vocabulary",
      "q": "Employees should be mindful ------- confidential information when working remotely.",
      "options": [
        "A. of",
        "B. at",
        "C. from",
        "D. into"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. of — [Mức 550+ · Cụm từ cố định (Collocation)]. \"of\" kết hợp thành cụm từ tự nhiên và chuẩn ngữ cảnh công sở TOEIC."
    },
    {
      "id": "ocean_p5_109",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The company announced the ------- opening of its new distribution center.",
      "options": [
        "A. official",
        "B. officially",
        "C. office",
        "D. officials"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. official — [Mức 400+ · Từ loại & Biến thể từ]. Vị trí chỗ trống cần tính từ \"official\" để bổ nghĩa cho danh từ hoặc đứng sau động từ nối."
    },
    {
      "id": "ocean_p5_110",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The survey results were presented in a clear and ------- manner.",
      "options": [
        "A. organize",
        "B. organized",
        "C. organization",
        "D. organizing"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. organized — [Mức 550+ · Từ loại & Biến thể từ]. Xét cấu trúc từ loại trước/sau chỗ trống để chọn dạng đúng là \"organized\"."
    },
    {
      "id": "ocean_p5_111",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "The manager will call you as soon as she ------- from the meeting.",
      "options": [
        "A. returns",
        "B. will return",
        "C. returned",
        "D. returning"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. returns — [Mức 550+ · Thì, Thể bị động & Cấu trúc động từ]. Căn cứ mốc thời gian và vai trò động từ trong câu để chọn \"returns\"."
    },
    {
      "id": "ocean_p5_112",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "By next January, Mr. Singh ------- at the company for ten years.",
      "options": [
        "A. works",
        "B. worked",
        "C. will have worked",
        "D. has worked"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. will have worked — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Chủ ngữ chịu tác động nên dùng thể bị động hoặc phân từ phù hợp (\"will have worked\")."
    },
    {
      "id": "ocean_p5_113",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The warehouse has a loading area ------- trucks can park safely.",
      "options": [
        "A. where",
        "B. which",
        "C. who",
        "D. when"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. where — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Đại từ hoặc trạng từ quan hệ \"where\" thay thế chính xác cho danh từ đứng trước."
    },
    {
      "id": "ocean_p5_114",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The proposal, the details of ------- remain confidential, will be discussed tomorrow.",
      "options": [
        "A. which",
        "B. that",
        "C. whom",
        "D. what"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. which — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Đại từ hoặc trạng từ quan hệ \"which\" thay thế chính xác cho danh từ đứng trước."
    },
    {
      "id": "ocean_p5_115",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "Products ------- online can be returned to any branch location.",
      "options": [
        "A. purchase",
        "B. purchased",
        "C. purchasing",
        "D. to purchase"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. purchased — [Mức 550+ · Thì, Thể bị động & Cấu trúc động từ]. Rút gọn mệnh đề / cụm phân từ bằng \"purchased\" tùy theo nghĩa chủ động hay bị động."
    },
    {
      "id": "ocean_p5_116",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "------- the updated figures, the analyst revised the forecast.",
      "options": [
        "A. Review",
        "B. Reviewed",
        "C. Having reviewed",
        "D. To reviewing"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. Having reviewed — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Rút gọn mệnh đề / cụm phân từ bằng \"Having reviewed\" tùy theo nghĩa chủ động hay bị động."
    },
    {
      "id": "ocean_p5_117",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "Please keep the receipt ------- you need to request a refund.",
      "options": [
        "A. in case",
        "B. although",
        "C. despite",
        "D. whereas"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. in case — [Mức 400+ · Giới từ, Liên từ & Đại từ]. Liên từ / trạng từ nối \"in case\" thể hiện đúng quan hệ logic giữa hai vế câu."
    },
    {
      "id": "ocean_p5_118",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The store extended its hours ------- accommodate holiday shoppers.",
      "options": [
        "A. in order to",
        "B. because",
        "C. despite",
        "D. whereas"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. in order to — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Liên từ / trạng từ nối \"in order to\" thể hiện đúng quan hệ logic giữa hai vế câu."
    },
    {
      "id": "ocean_p5_119",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "Neither of the two conference rooms has ------- own projector.",
      "options": [
        "A. its",
        "B. their",
        "C. it",
        "D. theirs"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. its — [Mức 400+ · Giới từ, Liên từ & Đại từ]. Chọn \"its\" phù hợp về mặt ngữ pháp và liên kết cấu trúc câu."
    },
    {
      "id": "ocean_p5_120",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "Some employees prefer morning sessions, while ------- choose afternoon sessions.",
      "options": [
        "A. others",
        "B. another",
        "C. the other",
        "D. other"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. others — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Chọn \"others\" phù hợp về mặt ngữ pháp và liên kết cấu trúc câu."
    },
    {
      "id": "ocean_p5_121",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The updated application runs ------- than the previous version.",
      "options": [
        "A. smooth",
        "B. more smoothly",
        "C. smoothest",
        "D. smoothing"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. more smoothly — [Mức 550+ · Từ loại & Biến thể từ]. \"more smoothly\" là trạng từ (-ly), bổ nghĩa cho động từ, tính từ hoặc cả mệnh đề trong câu."
    },
    {
      "id": "ocean_p5_122",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "Rarely ------- such a large number of applicants for one position.",
      "options": [
        "A. we receive",
        "B. do we receive",
        "C. we received",
        "D. have received we"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. do we receive — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"do we receive\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_123",
      "part": 5,
      "qNum": 0,
      "topic": "vocabulary",
      "q": "The company hired an outside firm to ------- the security audit.",
      "options": [
        "A. conduct",
        "B. construct",
        "C. contact",
        "D. contain"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. conduct — [Mức 550+ · Từ vựng & Collocation]. Chọn \"conduct\" để câu tự nhiên, đúng ngữ nghĩa thương mại trong ngữ cảnh."
    },
    {
      "id": "ocean_p5_124",
      "part": 5,
      "qNum": 0,
      "topic": "vocabulary",
      "q": "The manufacturer agreed to ------- the cost of shipping the replacement unit.",
      "options": [
        "A. absorb",
        "B. observe",
        "C. reserve",
        "D. preserve"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. absorb — [Mức 700+ · Từ vựng & Collocation]. Chọn \"absorb\" để câu tự nhiên, đúng ngữ nghĩa thương mại trong ngữ cảnh."
    },
    {
      "id": "ocean_p5_125",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "Had the invoice been submitted earlier, the reimbursement ------- before the holiday.",
      "options": [
        "A. will be processed",
        "B. would have been processed",
        "C. has been processed",
        "D. is processing"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. would have been processed — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"would have been processed\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_126",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The committee reviewed several policies, many of ------- had not been updated in over a decade.",
      "options": [
        "A. which",
        "B. that",
        "C. what",
        "D. them"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. which — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Giới từ / cụm giới từ \"which\" đi với danh từ hoặc cụm danh từ theo đúng quan hệ thời gian, nơi chốn hay mục đích."
    },
    {
      "id": "ocean_p5_127",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "So detailed ------- that new employees can complete the procedure without assistance.",
      "options": [
        "A. the manual is",
        "B. is the manual",
        "C. the manual being",
        "D. has the manual"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. is the manual — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"is the manual\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_128",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "------- by the positive response, the marketing team expanded the campaign to three additional cities.",
      "options": [
        "A. Encouraged",
        "B. Encouraging",
        "C. To encourage",
        "D. Having encourage"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. Encouraged — [Mức 550+ · Thì, Thể bị động & Cấu trúc động từ]. Chủ ngữ chịu tác động nên dùng thể bị động hoặc phân từ phù hợp (\"Encouraged\")."
    },
    {
      "id": "ocean_p5_129",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The board has not yet determined ------- the regional office will remain open after the merger.",
      "options": [
        "A. whether",
        "B. despite",
        "C. unless",
        "D. whereas"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. whether — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Chọn \"whether\" phù hợp về mặt ngữ pháp và liên kết cấu trúc câu."
    },
    {
      "id": "ocean_p5_130",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The technician replaced the component, but the equipment continued to operate -------.",
      "options": [
        "A. erratically",
        "B. erratic",
        "C. erratum",
        "D. err"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. erratically — [Mức 550+ · Từ loại & Biến thể từ]. \"erratically\" là trạng từ (-ly), bổ nghĩa cho động từ, tính từ hoặc cả mệnh đề trong câu."
    },
    {
      "id": "ocean_p5_131",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "------- the initial estimate was low, the final cost remained within the approved budget.",
      "options": [
        "A. Even though",
        "B. Because of",
        "C. In addition to",
        "D. Provided that"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. Even though — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Liên từ / trạng từ nối \"Even though\" thể hiện đúng quan hệ logic giữa hai vế câu."
    },
    {
      "id": "ocean_p5_132",
      "part": 5,
      "qNum": 0,
      "topic": "vocabulary",
      "q": "The revised policy is intended to be consistent ------- international accounting standards.",
      "options": [
        "A. with",
        "B. for",
        "C. to",
        "D. about"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. with — [Mức 550+ · Cụm từ cố định (Collocation)]. \"with\" kết hợp thành cụm từ tự nhiên và chuẩn ngữ cảnh công sở TOEIC."
    },
    {
      "id": "ocean_p5_133",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The announcement that the plant would reopen next month ------- many suppliers by surprise.",
      "options": [
        "A. took",
        "B. taken",
        "C. taking",
        "D. takes"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. took — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Chọn \"took\" phù hợp về mặt ngữ pháp và liên kết cấu trúc câu."
    },
    {
      "id": "ocean_p5_134",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The more frequently customers use the mobile app, ------- the company can personalize its offers.",
      "options": [
        "A. the better",
        "B. better than",
        "C. as well",
        "D. so better"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. the better — [Mức 700+ · Từ loại & Biến thể từ]. Dùng hình thức so sánh chuẩn \"the better\" phù hợp với cấu trúc câu."
    },
    {
      "id": "ocean_p5_135",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "------- the revised safety guidelines, all laboratory staff must complete a short online assessment.",
      "options": [
        "A. Having reviewed",
        "B. Reviewed",
        "C. Reviews",
        "D. To reviewing"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. Having reviewed — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Rút gọn mệnh đề / cụm phân từ bằng \"Having reviewed\" tùy theo nghĩa chủ động hay bị động."
    },
    {
      "id": "ocean_p5_136",
      "part": 5,
      "qNum": 0,
      "topic": "vocabulary",
      "q": "The finance team is confident ------- the new reporting software will reduce manual errors.",
      "options": [
        "A. that",
        "B. with",
        "C. about",
        "D. for"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. that — [Mức 550+ · Cụm từ cố định (Collocation)]. \"that\" kết hợp thành cụm từ tự nhiên và chuẩn ngữ cảnh công sở TOEIC."
    },
    {
      "id": "ocean_p5_137",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The venue is smaller than expected; -------, the layout can still accommodate all registered participants.",
      "options": [
        "A. nevertheless",
        "B. therefore",
        "C. otherwise",
        "D. for example"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. nevertheless — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Liên từ / trạng từ nối \"nevertheless\" thể hiện đúng quan hệ logic giữa hai vế câu."
    },
    {
      "id": "ocean_p5_138",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "All warranty claims must ------- by a copy of the original receipt.",
      "options": [
        "A. be accompanied",
        "B. accompany",
        "C. accompanying",
        "D. to accompany"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. be accompanied — [Mức 550+ · Thì, Thể bị động & Cấu trúc động từ]. Chủ ngữ chịu tác động nên dùng thể bị động hoặc phân từ phù hợp (\"be accompanied\")."
    },
    {
      "id": "ocean_p5_139",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "Rarely ------- such a detailed response from a vendor during the initial bidding stage.",
      "options": [
        "A. do we receive",
        "B. we receive",
        "C. we received",
        "D. receiving"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. do we receive — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"do we receive\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_140",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "The consultant recommended ------- the customer survey before revising the service manual.",
      "options": [
        "A. reviewing",
        "B. reviewed",
        "C. to reviewing",
        "D. review"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. reviewing — [Mức 550+ · Thì, Thể bị động & Cấu trúc động từ]. Căn cứ mốc thời gian và vai trò động từ trong câu để chọn \"reviewing\"."
    },
    {
      "id": "ocean_p5_141",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "What the auditors requested ------- a complete record of all travel reimbursements.",
      "options": [
        "A. was",
        "B. were",
        "C. has",
        "D. being"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. was — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Chọn \"was\" phù hợp về mặt ngữ pháp và liên kết cấu trúc câu."
    },
    {
      "id": "ocean_p5_142",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The software update will be installed overnight to minimize ------- to regular business operations.",
      "options": [
        "A. disruption",
        "B. disruptive",
        "C. disrupt",
        "D. disrupting"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. disruption — [Mức 550+ · Từ loại & Biến thể từ]. Vị trí chỗ trống cần danh từ \"disruption\" (sau mạo từ, tính từ hoặc giới từ)."
    },
    {
      "id": "ocean_p5_143",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The construction work was completed ------- the restrictions imposed by the historic preservation board.",
      "options": [
        "A. in spite of",
        "B. because",
        "C. whereas",
        "D. provided"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. in spite of — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Giới từ / cụm giới từ \"in spite of\" đi với danh từ hoặc cụm danh từ theo đúng quan hệ thời gian, nơi chốn hay mục đích."
    },
    {
      "id": "ocean_p5_144",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The downtown branch is located in a district ------- several technology firms have recently opened offices.",
      "options": [
        "A. where",
        "B. which",
        "C. that",
        "D. whose"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. where — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Đại từ hoặc trạng từ quan hệ \"where\" thay thế chính xác cho danh từ đứng trước."
    },
    {
      "id": "ocean_p5_145",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The redesigned invoice form is far ------- to process than the previous version.",
      "options": [
        "A. easier",
        "B. easy",
        "C. easily",
        "D. ease"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. easier — [Mức 700+ · Từ loại & Biến thể từ]. Dùng hình thức so sánh chuẩn \"easier\" phù hợp với cấu trúc câu."
    },
    {
      "id": "ocean_p5_146",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "By the time the quarterly figures are released, analysts ------- several possible outcomes.",
      "options": [
        "A. will have considered",
        "B. considered",
        "C. have considering",
        "D. will consider"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. will have considered — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Chủ ngữ chịu tác động nên dùng thể bị động hoặc phân từ phù hợp (\"will have considered\")."
    },
    {
      "id": "ocean_p5_147",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "The procurement team has asked that all suppliers ------- updated safety certificates before April 30.",
      "options": [
        "A. submit",
        "B. submitted",
        "C. to submit",
        "D. submitting"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. submit — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"submit\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_148",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The warehouse manager will postpone the inventory inspection ------- the replacement scanner arrives.",
      "options": [
        "A. until",
        "B. despite",
        "C. whether",
        "D. therefore"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. until — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Liên từ / trạng từ nối \"until\" thể hiện đúng quan hệ logic giữa hai vế câu."
    },
    {
      "id": "ocean_p5_149",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "Ms. Chen was praised for handling the client's request so -------.",
      "options": [
        "A. efficiently",
        "B. efficient",
        "C. efficiency",
        "D. efficiencies"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. efficiently — [Mức 550+ · Từ loại & Biến thể từ]. \"efficiently\" là trạng từ (-ly), bổ nghĩa cho động từ, tính từ hoặc cả mệnh đề trong câu."
    },
    {
      "id": "ocean_p5_150",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "The lease agreement must be reviewed by legal counsel before it is ------- by either party.",
      "options": [
        "A. signed",
        "B. signing",
        "C. sign",
        "D. signs"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. signed — [Mức 550+ · Thì, Thể bị động & Cấu trúc động từ]. Chủ ngữ chịu tác động nên dùng thể bị động hoặc phân từ phù hợp (\"signed\")."
    },
    {
      "id": "ocean_p5_151",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "Because attendance at the seminar is limited, employees are encouraged to register -------.",
      "options": [
        "A. promptly",
        "B. prompt",
        "C. promptness",
        "D. prompts"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. promptly — [Mức 550+ · Từ loại & Biến thể từ]. \"promptly\" là trạng từ (-ly), bổ nghĩa cho động từ, tính từ hoặc cả mệnh đề trong câu."
    },
    {
      "id": "ocean_p5_152",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The revised brochure contains ------- information about the new warranty plan.",
      "options": [
        "A. comprehensive",
        "B. comprehensively",
        "C. comprehend",
        "D. comprehension"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. comprehensive — [Mức 700+ · Từ loại & Biến thể từ]. Vị trí chỗ trống cần tính từ \"comprehensive\" để bổ nghĩa cho danh từ hoặc đứng sau động từ nối."
    },
    {
      "id": "ocean_p5_153",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The technician confirmed that the printer had been installed -------.",
      "options": [
        "A. correctly",
        "B. correct",
        "C. correction",
        "D. corrective"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. correctly — [Mức 550+ · Từ loại & Biến thể từ]. \"correctly\" là trạng từ (-ly), bổ nghĩa cho động từ, tính từ hoặc cả mệnh đề trong câu."
    },
    {
      "id": "ocean_p5_154",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The quarterly report will be distributed to shareholders ------- it is approved by the board.",
      "options": [
        "A. once",
        "B. while",
        "C. unless",
        "D. although"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. once — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Liên từ / trạng từ nối \"once\" thể hiện đúng quan hệ logic giữa hai vế câu."
    },
    {
      "id": "ocean_p5_155",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The restaurant is looking for a supplier that can provide produce at a ------- price.",
      "options": [
        "A. competitive",
        "B. compete",
        "C. competition",
        "D. competitively"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. competitive — [Mức 700+ · Từ loại & Biến thể từ]. Vị trí chỗ trống cần tính từ \"competitive\" để bổ nghĩa cho danh từ hoặc đứng sau động từ nối."
    },
    {
      "id": "ocean_p5_156",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "Please contact the facilities department if you notice any ------- in the conference room equipment.",
      "options": [
        "A. malfunctions",
        "B. malfunctioning",
        "C. malfunctioned",
        "D. malfunction"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. malfunctions — [Mức 700+ · Từ loại & Biến thể từ]. Xét cấu trúc từ loại trước/sau chỗ trống để chọn dạng đúng là \"malfunctions\"."
    },
    {
      "id": "ocean_p5_157",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The accounting department requested a more ------- explanation of the travel expenses.",
      "options": [
        "A. detailed",
        "B. detail",
        "C. detailing",
        "D. details"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. detailed — [Mức 550+ · Từ loại & Biến thể từ]. Xét cấu trúc từ loại trước/sau chỗ trống để chọn dạng đúng là \"detailed\"."
    },
    {
      "id": "ocean_p5_158",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "------- the revised contract, the client asked several questions about the warranty terms.",
      "options": [
        "A. After reviewing",
        "B. Reviewed",
        "C. To review",
        "D. Review"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. After reviewing — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Rút gọn mệnh đề / cụm phân từ bằng \"After reviewing\" tùy theo nghĩa chủ động hay bị động."
    },
    {
      "id": "ocean_p5_159",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "Participants must register online ------- noon on Friday to receive the early discount.",
      "options": [
        "A. by",
        "B. along",
        "C. between",
        "D. except"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. by — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Giới từ / cụm giới từ \"by\" đi với danh từ hoặc cụm danh từ theo đúng quan hệ thời gian, nơi chốn hay mục đích."
    },
    {
      "id": "ocean_p5_160",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The first shipment arrived late; -------, the installation schedule had to be adjusted.",
      "options": [
        "A. therefore",
        "B. although",
        "C. meanwhile",
        "D. otherwise"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. therefore — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Liên từ / trạng từ nối \"therefore\" thể hiện đúng quan hệ logic giữa hai vế câu."
    },
    {
      "id": "ocean_p5_161",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The service representative will ------- customers of any changes to their delivery windows.",
      "options": [
        "A. notify",
        "B. notice",
        "C. notified",
        "D. notification"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. notify — [Mức 550+ · Từ loại & Biến thể từ]. Xét cấu trúc từ loại trước/sau chỗ trống để chọn dạng đúng là \"notify\"."
    },
    {
      "id": "ocean_p5_162",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The marketing team needs a more ------- estimate before approving the advertising budget.",
      "options": [
        "A. accurate",
        "B. accuracy",
        "C. accurately",
        "D. accurateness"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. accurate — [Mức 550+ · Từ loại & Biến thể từ]. Xét cấu trúc từ loại trước/sau chỗ trống để chọn dạng đúng là \"accurate\"."
    },
    {
      "id": "ocean_p5_163",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "All reimbursement forms must be submitted ------- through the online portal.",
      "options": [
        "A. electronically",
        "B. electronic",
        "C. electronics",
        "D. electron"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. electronically — [Mức 550+ · Từ loại & Biến thể từ]. \"electronically\" là trạng từ (-ly), bổ nghĩa cho động từ, tính từ hoặc cả mệnh đề trong câu."
    },
    {
      "id": "ocean_p5_164",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "By the time the auditors arrive next Monday, the finance team ------- the quarterly report.",
      "options": [
        "A. will have finalized",
        "B. finalized",
        "C. has finalized",
        "D. is finalizing"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. will have finalized — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Chủ ngữ chịu tác động nên dùng thể bị động hoặc phân từ phù hợp (\"will have finalized\")."
    },
    {
      "id": "ocean_p5_165",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The revised safety guidelines apply ------- all employees working in the warehouse.",
      "options": [
        "A. to",
        "B. for",
        "C. with",
        "D. at"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. to — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Giới từ / cụm giới từ \"to\" đi với danh từ hoặc cụm danh từ theo đúng quan hệ thời gian, nơi chốn hay mục đích."
    },
    {
      "id": "ocean_p5_166",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "------- the replacement parts arrive today, the repair cannot be completed before Friday.",
      "options": [
        "A. Unless",
        "B. Despite",
        "C. Because of",
        "D. During"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. Unless — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Liên từ / trạng từ nối \"Unless\" thể hiện đúng quan hệ logic giữa hai vế câu."
    },
    {
      "id": "ocean_p5_167",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The consultant ------- recommendations were adopted by the board will lead the next review.",
      "options": [
        "A. whose",
        "B. who",
        "C. which",
        "D. where"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. whose — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Đại từ hoặc trạng từ quan hệ \"whose\" thay thế chính xác cho danh từ đứng trước."
    },
    {
      "id": "ocean_p5_168",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The operations manager asked staff members to ------- any delays directly to the logistics desk.",
      "options": [
        "A. report",
        "B. reporting",
        "C. reported",
        "D. reporter"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. report — [Mức 550+ · Từ loại & Biến thể từ]. Xét cấu trúc từ loại trước/sau chỗ trống để chọn dạng đúng là \"report\"."
    },
    {
      "id": "ocean_p5_169",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The cybersecurity team requested a more ------- review of the vendor's data-handling procedures.",
      "options": [
        "A. thorough",
        "B. thoroughly",
        "C. thoroughness",
        "D. thoroughest"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. thorough — [Mức 550+ · Từ loại & Biến thể từ]. Xét cấu trúc từ loại trước/sau chỗ trống để chọn dạng đúng là \"thorough\"."
    },
    {
      "id": "ocean_p5_170",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "By the end of the pilot program, the engineering team ------- the battery-monitoring sensors on all delivery vehicles.",
      "options": [
        "A. will have installed",
        "B. installed",
        "C. has installed",
        "D. is installing"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. will have installed — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Chủ ngữ chịu tác động nên dùng thể bị động hoặc phân từ phù hợp (\"will have installed\")."
    },
    {
      "id": "ocean_p5_171",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The cloud architect will ------- the migration plan with department managers before the launch.",
      "options": [
        "A. review",
        "B. reviewing",
        "C. reviewed",
        "D. reviewer"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. review — [Mức 550+ · Từ loại & Biến thể từ]. Xét cấu trúc từ loại trước/sau chỗ trống để chọn dạng đúng là \"review\"."
    },
    {
      "id": "ocean_p5_172",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The new privacy dashboard gives customers greater control ------- how their information is shared.",
      "options": [
        "A. over",
        "B. for",
        "C. with",
        "D. at"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. over — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Giới từ / cụm giới từ \"over\" đi với danh từ hoặc cụm danh từ theo đúng quan hệ thời gian, nơi chốn hay mục đích."
    },
    {
      "id": "ocean_p5_173",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The system automatically backs up sensor data ------- to prevent interruptions in production.",
      "options": [
        "A. hourly",
        "B. hour",
        "C. hours",
        "D. hourlyness"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. hourly — [Mức 550+ · Từ loại & Biến thể từ]. \"hourly\" là trạng từ (-ly), bổ nghĩa cho động từ, tính từ hoặc cả mệnh đề trong câu."
    },
    {
      "id": "ocean_p5_174",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "------- concerns about server capacity, the analytics platform was rolled out to all regional offices.",
      "options": [
        "A. Despite",
        "B. Although",
        "C. Because",
        "D. Unless"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. Despite — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Giới từ / cụm giới từ \"Despite\" đi với danh từ hoặc cụm danh từ theo đúng quan hệ thời gian, nơi chốn hay mục đích."
    },
    {
      "id": "ocean_p5_175",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The technician ------- configured the robotic arm will train operators next week.",
      "options": [
        "A. who",
        "B. which",
        "C. where",
        "D. whose"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. who — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Đại từ hoặc trạng từ quan hệ \"who\" thay thế chính xác cho danh từ đứng trước."
    },
    {
      "id": "ocean_p5_176",
      "part": 5,
      "qNum": 0,
      "topic": "vocabulary",
      "q": "The product team will conduct a small-scale ------- before releasing the wearable device worldwide.",
      "options": [
        "A. trial",
        "B. trail",
        "C. trailer",
        "D. trailing"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. trial — [Mức 550+ · Từ vựng & Collocation]. Chọn \"trial\" để câu tự nhiên, đúng ngữ nghĩa thương mại trong ngữ cảnh."
    },
    {
      "id": "ocean_p5_177",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The board has not yet decided ------- the company will build its own data center or lease space from a provider.",
      "options": [
        "A. whether",
        "B. despite",
        "C. during",
        "D. unless"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. whether — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Chọn \"whether\" phù hợp về mặt ngữ pháp và liên kết cấu trúc câu."
    },
    {
      "id": "ocean_p5_178",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The prototype reduced power consumption by 12 percent; -------, management approved a larger production test.",
      "options": [
        "A. therefore",
        "B. however",
        "C. otherwise",
        "D. meanwhile"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. therefore — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Liên từ / trạng từ nối \"therefore\" thể hiện đúng quan hệ logic giữa hai vế câu."
    },
    {
      "id": "ocean_p5_179",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The procurement team compared several AI transcription services before choosing the provider with the most ------- privacy policy.",
      "options": [
        "A. transparent",
        "B. transparently",
        "C. transparency",
        "D. transparentness"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. transparent — [Mức 550+ · Từ loại & Biến thể từ]. Vị trí chỗ trống cần tính từ \"transparent\" để bổ nghĩa cho danh từ hoặc đứng sau động từ nối."
    },
    {
      "id": "ocean_p5_180",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The new scheduling app will notify technicians ------- a replacement part becomes available.",
      "options": [
        "A. as soon as",
        "B. besides",
        "C. even though",
        "D. instead of"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. as soon as — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Chọn \"as soon as\" phù hợp về mặt ngữ pháp và liên kết cấu trúc câu."
    },
    {
      "id": "ocean_p5_181",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "The data analyst recommended that the dashboard ------- updated every Friday.",
      "options": [
        "A. be",
        "B. is",
        "C. was",
        "D. being"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. be — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"be\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_182",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "Several engineers remained in the lab after hours ------- the quantum-safe encryption test.",
      "options": [
        "A. to complete",
        "B. completed",
        "C. completion",
        "D. completing"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. to complete — [Mức 550+ · Thì, Thể bị động & Cấu trúc động từ]. Căn cứ mốc thời gian và vai trò động từ trong câu để chọn \"to complete\"."
    },
    {
      "id": "ocean_p5_183",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The report, ------- includes feedback from remote users, will be presented on Monday.",
      "options": [
        "A. which",
        "B. who",
        "C. where",
        "D. whose"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. which — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Đại từ hoặc trạng từ quan hệ \"which\" thay thế chính xác cho danh từ đứng trước."
    },
    {
      "id": "ocean_p5_184",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "Because the prototype was assembled -------, the quality team requested another inspection.",
      "options": [
        "A. hastily",
        "B. haste",
        "C. hasty",
        "D. hasten"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. hastily — [Mức 550+ · Từ loại & Biến thể từ]. \"hastily\" là trạng từ (-ly), bổ nghĩa cho động từ, tính từ hoặc cả mệnh đề trong câu."
    },
    {
      "id": "ocean_p5_185",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The company has invested heavily in sensors that can detect equipment problems before they ------- production.",
      "options": [
        "A. disrupt",
        "B. disruption",
        "C. disruptive",
        "D. disruptively"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. disrupt — [Mức 550+ · Từ loại & Biến thể từ]. Xét cấu trúc từ loại trước/sau chỗ trống để chọn dạng đúng là \"disrupt\"."
    },
    {
      "id": "ocean_p5_186",
      "part": 5,
      "qNum": 0,
      "topic": "vocabulary",
      "q": "The training portal is accessible ------- employees who have completed the security briefing.",
      "options": [
        "A. to",
        "B. for",
        "C. with",
        "D. at"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. to — [Mức 550+ · Cụm từ cố định (Collocation)]. \"to\" kết hợp thành cụm từ tự nhiên và chuẩn ngữ cảnh công sở TOEIC."
    },
    {
      "id": "ocean_p5_187",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The logistics director asked whether the autonomous carts could operate ------- in low-light areas.",
      "options": [
        "A. safely",
        "B. safe",
        "C. safety",
        "D. safeness"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. safely — [Mức 550+ · Từ loại & Biến thể từ]. \"safely\" là trạng từ (-ly), bổ nghĩa cho động từ, tính từ hoặc cả mệnh đề trong câu."
    },
    {
      "id": "ocean_p5_188",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "Following the software update, customer-service wait times decreased -------.",
      "options": [
        "A. significantly",
        "B. significant",
        "C. significance",
        "D. signify"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. significantly — [Mức 550+ · Từ loại & Biến thể từ]. \"significantly\" là trạng từ (-ly), bổ nghĩa cho động từ, tính từ hoặc cả mệnh đề trong câu."
    },
    {
      "id": "ocean_p5_189",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The sustainability team needs a more ------- method for measuring energy use across all branches.",
      "options": [
        "A. reliable",
        "B. reliably",
        "C. reliability",
        "D. rely"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. reliable — [Mức 550+ · Từ loại & Biến thể từ]. Vị trí chỗ trống cần tính từ \"reliable\" để bổ nghĩa cho danh từ hoặc đứng sau động từ nối."
    },
    {
      "id": "ocean_p5_190",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "By the time the audit begins, the finance department ------- the new expense-tracking system.",
      "options": [
        "A. will have implemented",
        "B. implements",
        "C. has implemented",
        "D. is implementing"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. will have implemented — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Chủ ngữ chịu tác động nên dùng thể bị động hoặc phân từ phù hợp (\"will have implemented\")."
    },
    {
      "id": "ocean_p5_191",
      "part": 5,
      "qNum": 0,
      "topic": "vocabulary",
      "q": "Employees are responsible ------- reporting any suspicious requests for customer data.",
      "options": [
        "A. for",
        "B. to",
        "C. with",
        "D. at"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. for — [Mức 550+ · Cụm từ cố định (Collocation)]. \"for\" kết hợp thành cụm từ tự nhiên và chuẩn ngữ cảnh công sở TOEIC."
    },
    {
      "id": "ocean_p5_192",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The software license will renew automatically ------- the purchasing team cancels it by June 30.",
      "options": [
        "A. unless",
        "B. despite",
        "C. therefore",
        "D. whereas"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. unless — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Liên từ / trạng từ nối \"unless\" thể hiện đúng quan hệ logic giữa hai vế câu."
    },
    {
      "id": "ocean_p5_193",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The new routing algorithm ------- reduced fuel consumption on long-distance deliveries.",
      "options": [
        "A. substantially",
        "B. substantial",
        "C. substance",
        "D. substantiate"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. substantially — [Mức 550+ · Từ loại & Biến thể từ]. \"substantially\" là trạng từ (-ly), bổ nghĩa cho động từ, tính từ hoặc cả mệnh đề trong câu."
    },
    {
      "id": "ocean_p5_194",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "------- the beta feedback, the product team postponed the public release.",
      "options": [
        "A. After reviewing",
        "B. Reviewed",
        "C. To review",
        "D. Review"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. After reviewing — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Rút gọn mệnh đề / cụm phân từ bằng \"After reviewing\" tùy theo nghĩa chủ động hay bị động."
    },
    {
      "id": "ocean_p5_195",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The consultant provided a detailed ------- of the risks associated with biometric login.",
      "options": [
        "A. assessment",
        "B. assess",
        "C. assessing",
        "D. assessable"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. assessment — [Mức 550+ · Từ loại & Biến thể từ]. Vị trí chỗ trống cần danh từ \"assessment\" (sau mạo từ, tính từ hoặc giới từ)."
    },
    {
      "id": "ocean_p5_196",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The technician ------- repaired the charging station will return tomorrow for a final inspection.",
      "options": [
        "A. who",
        "B. which",
        "C. where",
        "D. whose"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. who — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Đại từ hoặc trạng từ quan hệ \"who\" thay thế chính xác cho danh từ đứng trước."
    },
    {
      "id": "ocean_p5_197",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "The policy requires that all generated reports ------- reviewed by a supervisor.",
      "options": [
        "A. be",
        "B. are",
        "C. were",
        "D. being"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. be — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"be\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_198",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The trial version lacks offline access; -------, several field employees prefer the older app.",
      "options": [
        "A. therefore",
        "B. however",
        "C. otherwise",
        "D. meanwhile"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. therefore — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Liên từ / trạng từ nối \"therefore\" thể hiện đúng quan hệ logic giữa hai vế câu."
    },
    {
      "id": "ocean_p5_199",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The committee has not decided ------- the chatbot should be available outside business hours.",
      "options": [
        "A. whether",
        "B. despite",
        "C. during",
        "D. unless"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. whether — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Chọn \"whether\" phù hợp về mặt ngữ pháp và liên kết cấu trúc câu."
    },
    {
      "id": "ocean_p5_200",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The facilities team will ------- the air-quality sensors after the renovation is complete.",
      "options": [
        "A. calibrate",
        "B. calibration",
        "C. calibrated",
        "D. calibrating"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. calibrate — [Mức 550+ · Từ loại & Biến thể từ]. Xét cấu trúc từ loại trước/sau chỗ trống để chọn dạng đúng là \"calibrate\"."
    },
    {
      "id": "ocean_p5_201",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The legal team requested a more ------- explanation of how the voice assistant stores user commands.",
      "options": [
        "A. specific",
        "B. specifically",
        "C. specification",
        "D. specify"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. specific — [Mức 550+ · Từ loại & Biến thể từ]. Vị trí chỗ trống cần tính từ \"specific\" để bổ nghĩa cho danh từ hoặc đứng sau động từ nối."
    },
    {
      "id": "ocean_p5_202",
      "part": 5,
      "qNum": 0,
      "topic": "vocabulary",
      "q": "The maintenance contract provides coverage ------- software defects discovered during the first year.",
      "options": [
        "A. for",
        "B. at",
        "C. by",
        "D. with"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. for — [Mức 700+ · Cụm từ cố định (Collocation)]. \"for\" kết hợp thành cụm từ tự nhiên và chuẩn ngữ cảnh công sở TOEIC."
    },
    {
      "id": "ocean_p5_203",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The warehouse dashboard updates inventory levels ------- whenever a scanner uploads new data.",
      "options": [
        "A. automatically",
        "B. automatic",
        "C. automation",
        "D. automate"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. automatically — [Mức 550+ · Từ loại & Biến thể từ]. \"automatically\" là trạng từ (-ly), bổ nghĩa cho động từ, tính từ hoặc cả mệnh đề trong câu."
    },
    {
      "id": "ocean_p5_204",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The company will not activate facial recognition ------- all employees have completed the privacy notice.",
      "options": [
        "A. until",
        "B. despite",
        "C. whereas",
        "D. therefore"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. until — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Liên từ / trạng từ nối \"until\" thể hiện đúng quan hệ logic giữa hai vế câu."
    },
    {
      "id": "ocean_p5_205",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The engineer made several ------- to the battery design after reviewing field-test data.",
      "options": [
        "A. adjustments",
        "B. adjust",
        "C. adjustable",
        "D. adjusting"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. adjustments — [Mức 550+ · Từ loại & Biến thể từ]. Xét cấu trúc từ loại trước/sau chỗ trống để chọn dạng đúng là \"adjustments\"."
    },
    {
      "id": "ocean_p5_206",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "The help desk ------- more than 300 password-reset requests since the new portal went live.",
      "options": [
        "A. has processed",
        "B. processed",
        "C. is processing",
        "D. will process"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. has processed — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Căn cứ mốc thời gian và vai trò động từ trong câu để chọn \"has processed\"."
    },
    {
      "id": "ocean_p5_207",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The analytics tool can ------- unusual spending patterns within a few seconds.",
      "options": [
        "A. identify",
        "B. identification",
        "C. identifiable",
        "D. identifiably"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. identify — [Mức 550+ · Từ loại & Biến thể từ]. Xét cấu trúc từ loại trước/sau chỗ trống để chọn dạng đúng là \"identify\"."
    },
    {
      "id": "ocean_p5_208",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The office ------- the remote-support team uses on Tuesdays has been upgraded with new cameras.",
      "options": [
        "A. that",
        "B. who",
        "C. where",
        "D. whose"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. that — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Đại từ hoặc trạng từ quan hệ \"that\" thay thế chính xác cho danh từ đứng trước."
    },
    {
      "id": "ocean_p5_209",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "Please save a local copy of the presentation ------- the conference Wi-Fi becomes unstable.",
      "options": [
        "A. in case",
        "B. instead of",
        "C. as long as",
        "D. even though"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. in case — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Chọn \"in case\" phù hợp về mặt ngữ pháp và liên kết cấu trúc câu."
    },
    {
      "id": "ocean_p5_210",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "The data ------- from wearable devices will be reviewed only by authorized researchers.",
      "options": [
        "A. collected",
        "B. collecting",
        "C. collect",
        "D. collection"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. collected — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Chủ ngữ chịu tác động nên dùng thể bị động hoặc phân từ phù hợp (\"collected\")."
    },
    {
      "id": "ocean_p5_211",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The help-desk chatbot now answers routine password questions more -------.",
      "options": [
        "A. accurately",
        "B. accurate",
        "C. accuracy",
        "D. accurateness"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. accurately — [Mức 550+ · Từ loại & Biến thể từ]. \"accurately\" là trạng từ (-ly), bổ nghĩa cho động từ, tính từ hoặc cả mệnh đề trong câu."
    },
    {
      "id": "ocean_p5_212",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The dashboard will display archived tickets ------- users select the history filter.",
      "options": [
        "A. when",
        "B. despite",
        "C. whereas",
        "D. therefore"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. when — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Liên từ / trạng từ nối \"when\" thể hiện đúng quan hệ logic giữa hai vế câu."
    },
    {
      "id": "ocean_p5_213",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The laboratory purchased additional ------- for testing rechargeable batteries.",
      "options": [
        "A. equipment",
        "B. equip",
        "C. equipped",
        "D. equipping"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. equipment — [Mức 550+ · Từ loại & Biến thể từ]. Vị trí chỗ trống cần danh từ \"equipment\" (sau mạo từ, tính từ hoặc giới từ)."
    },
    {
      "id": "ocean_p5_214",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "The compliance manager scheduled a short meeting ------- the new data-retention rules.",
      "options": [
        "A. to explain",
        "B. explaining",
        "C. explained",
        "D. explanation"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. to explain — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Căn cứ mốc thời gian và vai trò động từ trong câu để chọn \"to explain\"."
    },
    {
      "id": "ocean_p5_215",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The analytics dashboard updates ------- after the sales data is uploaded.",
      "options": [
        "A. automatically",
        "B. automatic",
        "C. automate",
        "D. automation"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. automatically — [Mức 550+ · Từ loại & Biến thể từ]. \"automatically\" là trạng từ (-ly), bổ nghĩa cho động từ, tính từ hoặc cả mệnh đề trong câu."
    },
    {
      "id": "ocean_p5_216",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "Please archive the completed support tickets ------- closing the monthly report.",
      "options": [
        "A. before",
        "B. among",
        "C. despite",
        "D. during"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. before — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Liên từ / trạng từ nối \"before\" thể hiện đúng quan hệ logic giữa hai vế câu."
    },
    {
      "id": "ocean_p5_217",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "The compliance team requires all vendors ------- the revised data-retention policy.",
      "options": [
        "A. to sign",
        "B. signing",
        "C. signed",
        "D. signs"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. to sign — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Căn cứ mốc thời gian và vai trò động từ trong câu để chọn \"to sign\"."
    },
    {
      "id": "ocean_p5_218",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The mobile app displays a confirmation message ------- a customer resets the password.",
      "options": [
        "A. after",
        "B. except",
        "C. due to",
        "D. onto"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. after — [Mức 400+ · Giới từ, Liên từ & Đại từ]. Liên từ / trạng từ nối \"after\" thể hiện đúng quan hệ logic giữa hai vế câu."
    },
    {
      "id": "ocean_p5_219",
      "part": 5,
      "qNum": 0,
      "topic": "vocabulary",
      "q": "The presenter asked for a backup projector because the image in Room C was -------.",
      "options": [
        "A. too dark",
        "B. darkest",
        "C. darkness",
        "D. darkly"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. too dark — [Mức 550+ · Từ vựng & Collocation]. Chọn \"too dark\" để câu tự nhiên, đúng ngữ nghĩa thương mại trong ngữ cảnh."
    },
    {
      "id": "ocean_p5_220",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "Conference attendees may check in at the kiosk by scanning the QR code on their -------.",
      "options": [
        "A. tickets",
        "B. ticketed",
        "C. ticketing",
        "D. ticket"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. tickets — [Mức 400+ · Từ loại & Biến thể từ]. Xét cấu trúc từ loại trước/sau chỗ trống để chọn dạng đúng là \"tickets\"."
    },
    {
      "id": "ocean_p5_221",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The IT analyst found that the sensor readings were not ------- recorded overnight.",
      "options": [
        "A. accurately",
        "B. accuracy",
        "C. accurate",
        "D. accurateness"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. accurately — [Mức 550+ · Từ loại & Biến thể từ]. \"accurately\" là trạng từ (-ly), bổ nghĩa cho động từ, tính từ hoặc cả mệnh đề trong câu."
    },
    {
      "id": "ocean_p5_222",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The legal department will review the vendor agreement ------- it is uploaded to the client portal.",
      "options": [
        "A. before",
        "B. even",
        "C. instead",
        "D. nearby"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. before — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Liên từ / trạng từ nối \"before\" thể hiện đúng quan hệ logic giữa hai vế câu."
    },
    {
      "id": "ocean_p5_223",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "Employees can use the template to create expense reports more -------.",
      "options": [
        "A. efficiently",
        "B. efficient",
        "C. efficiency",
        "D. efficiencies"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. efficiently — [Mức 550+ · Từ loại & Biến thể từ]. \"efficiently\" là trạng từ (-ly), bổ nghĩa cho động từ, tính từ hoặc cả mệnh đề trong câu."
    },
    {
      "id": "ocean_p5_224",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The customer service team added captions to make the webinar ------- to overseas participants.",
      "options": [
        "A. accessible",
        "B. access",
        "C. accessing",
        "D. accessibly"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. accessible — [Mức 700+ · Từ loại & Biến thể từ]. Vị trí chỗ trống cần tính từ \"accessible\" để bổ nghĩa cho danh từ hoặc đứng sau động từ nối."
    },
    {
      "id": "ocean_p5_225",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The monthly report was reviewed ------- before it was sent to investors.",
      "options": [
        "A. carefully",
        "B. careful",
        "C. care",
        "D. caring"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. carefully — [Mức 400+ · Từ loại & Biến thể từ]. \"carefully\" là trạng từ (-ly), bổ nghĩa cho động từ, tính từ hoặc cả mệnh đề trong câu."
    },
    {
      "id": "ocean_p5_226",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The maintenance team postponed the elevator inspection ------- replacement parts had not arrived.",
      "options": [
        "A. because",
        "B. although",
        "C. unless",
        "D. whether"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. because — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Liên từ / trạng từ nối \"because\" thể hiện đúng quan hệ logic giữa hai vế câu."
    },
    {
      "id": "ocean_p5_227",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "All visitors must present photo ------- before entering the research laboratory.",
      "options": [
        "A. identification",
        "B. identify",
        "C. identified",
        "D. identifies"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. identification — [Mức 550+ · Từ loại & Biến thể từ]. Vị trí chỗ trống cần danh từ \"identification\" (sau mạo từ, tính từ hoặc giới từ)."
    },
    {
      "id": "ocean_p5_228",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "The consultant recommended ------- the client portal before the system upgrade.",
      "options": [
        "A. testing",
        "B. tested",
        "C. to testing",
        "D. test"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. testing — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Căn cứ mốc thời gian và vai trò động từ trong câu để chọn \"testing\"."
    },
    {
      "id": "ocean_p5_229",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The new security policy applies ------- all employees, contractors, and visitors.",
      "options": [
        "A. to",
        "B. for",
        "C. with",
        "D. by"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. to — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Giới từ / cụm giới từ \"to\" đi với danh từ hoặc cụm danh từ theo đúng quan hệ thời gian, nơi chốn hay mục đích."
    },
    {
      "id": "ocean_p5_230",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "By the time the regional director arrives, the finance team ------- the forecast.",
      "options": [
        "A. will have revised",
        "B. revises",
        "C. has revising",
        "D. was revised"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. will have revised — [Mức 550+ · Thì, Thể bị động & Cấu trúc động từ]. Chủ ngữ chịu tác động nên dùng thể bị động hoặc phân từ phù hợp (\"will have revised\")."
    },
    {
      "id": "ocean_p5_231",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The updated brochure provides ------- information about the warranty.",
      "options": [
        "A. detailed",
        "B. detail",
        "C. detailing",
        "D. details"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. detailed — [Mức 400+ · Từ loại & Biến thể từ]. Xét cấu trúc từ loại trước/sau chỗ trống để chọn dạng đúng là \"detailed\"."
    },
    {
      "id": "ocean_p5_232",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "------- the shipping delay, the supplier still expects to meet the project deadline.",
      "options": [
        "A. Despite",
        "B. Because",
        "C. When",
        "D. Until"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. Despite — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Liên từ / trạng từ nối \"Despite\" thể hiện đúng quan hệ logic giữa hai vế câu."
    },
    {
      "id": "ocean_p5_233",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The training materials are stored online, and employees may download ------- at any time.",
      "options": [
        "A. them",
        "B. they",
        "C. their",
        "D. themselves"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. them — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Chọn \"them\" phù hợp về mặt ngữ pháp và liên kết cấu trúc câu."
    },
    {
      "id": "ocean_p5_234",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The new inventory scanner processes bar codes much ------- than the previous model.",
      "options": [
        "A. faster",
        "B. fast",
        "C. fastest",
        "D. fasten"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. faster — [Mức 550+ · Từ loại & Biến thể từ]. Dùng hình thức so sánh chuẩn \"faster\" phù hợp với cấu trúc câu."
    },
    {
      "id": "ocean_p5_235",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The engineer ------- designed the sensor system will lead tomorrow's demonstration.",
      "options": [
        "A. who",
        "B. whose",
        "C. which",
        "D. whom"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. who — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Đại từ hoặc trạng từ quan hệ \"who\" thay thế chính xác cho danh từ đứng trước."
    },
    {
      "id": "ocean_p5_236",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The customer satisfaction survey is conducted ------- to track service trends.",
      "options": [
        "A. quarterly",
        "B. quarter",
        "C. quarters",
        "D. quartered"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. quarterly — [Mức 550+ · Từ loại & Biến thể từ]. \"quarterly\" là trạng từ (-ly), bổ nghĩa cho động từ, tính từ hoặc cả mệnh đề trong câu."
    },
    {
      "id": "ocean_p5_237",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "Several ------- from the marketing department attended the product launch.",
      "options": [
        "A. representatives",
        "B. representative",
        "C. representation",
        "D. represent"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. representatives — [Mức 400+ · Từ loại & Biến thể từ]. Xét cấu trúc từ loại trước/sau chỗ trống để chọn dạng đúng là \"representatives\"."
    },
    {
      "id": "ocean_p5_238",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The ------- instructions helped new users set up the software without assistance.",
      "options": [
        "A. illustrated",
        "B. illustrating",
        "C. illustrate",
        "D. illustration"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. illustrated — [Mức 700+ · Từ loại & Biến thể từ]. Xét cấu trúc từ loại trước/sau chỗ trống để chọn dạng đúng là \"illustrated\"."
    },
    {
      "id": "ocean_p5_239",
      "part": 5,
      "qNum": 0,
      "topic": "vocabulary",
      "q": "Employees are encouraged ------- questions during the compliance workshop.",
      "options": [
        "A. to ask",
        "B. asking",
        "C. ask",
        "D. asked"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. to ask — [Mức 550+ · Cụm từ cố định (Collocation)]. \"to ask\" kết hợp thành cụm từ tự nhiên và chuẩn ngữ cảnh công sở TOEIC."
    },
    {
      "id": "ocean_p5_240",
      "part": 5,
      "qNum": 0,
      "topic": "vocabulary",
      "q": "The delivery driver called to say that the shipment was ------- schedule.",
      "options": [
        "A. ahead of",
        "B. instead of",
        "C. next to",
        "D. out of"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. ahead of — [Mức 550+ · Cụm từ cố định (Collocation)]. \"ahead of\" kết hợp thành cụm từ tự nhiên và chuẩn ngữ cảnh công sở TOEIC."
    },
    {
      "id": "ocean_p5_241",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The manager explained ------- the new reimbursement policy would take effect.",
      "options": [
        "A. when",
        "B. during",
        "C. because",
        "D. despite"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. when — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Chọn \"when\" phù hợp về mặt ngữ pháp và liên kết cấu trúc câu."
    },
    {
      "id": "ocean_p5_242",
      "part": 5,
      "qNum": 0,
      "topic": "vocabulary",
      "q": "The hotel will ------- free shuttle service during the technology conference.",
      "options": [
        "A. provide",
        "B. produce",
        "C. prevent",
        "D. predict"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. provide — [Mức 550+ · Từ vựng & Collocation]. Chọn \"provide\" để câu tự nhiên, đúng ngữ nghĩa thương mại trong ngữ cảnh."
    },
    {
      "id": "ocean_p5_243",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "Please submit ------- expense receipts to the accounting office by Friday.",
      "options": [
        "A. your",
        "B. you",
        "C. yours",
        "D. yourself"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. your — [Mức 400+ · Giới từ, Liên từ & Đại từ]. Chọn \"your\" phù hợp về mặt ngữ pháp và liên kết cấu trúc câu."
    },
    {
      "id": "ocean_p5_244",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "------- you need technical assistance, contact the help desk before 6 P.M.",
      "options": [
        "A. Should",
        "B. Were",
        "C. Had",
        "D. Would"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. Should — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"Should\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_245",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The pilot program was designed to collect customer feedback ------- before the company invested in a full launch.",
      "options": [
        "A. gradually",
        "B. gradual",
        "C. graduate",
        "D. graduation"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. gradually — [Mức 700+ · Từ loại & Biến thể từ]. \"gradually\" là trạng từ (-ly), bổ nghĩa cho động từ, tính từ hoặc cả mệnh đề trong câu."
    },
    {
      "id": "ocean_p5_246",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "------- the updated instructions were longer, users completed the setup process with fewer errors.",
      "options": [
        "A. Although",
        "B. Because",
        "C. Until",
        "D. Unless"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. Although — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Liên từ / trạng từ nối \"Although\" thể hiện đúng quan hệ logic giữa hai vế câu."
    },
    {
      "id": "ocean_p5_247",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The committee requested a clearer ------- of how visitor data would be stored.",
      "options": [
        "A. explanation",
        "B. explain",
        "C. explained",
        "D. explanatory"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. explanation — [Mức 550+ · Từ loại & Biến thể từ]. Vị trí chỗ trống cần danh từ \"explanation\" (sau mạo từ, tính từ hoặc giới từ)."
    },
    {
      "id": "ocean_p5_248",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "------- on feedback from test users, the design team replaced the swipe gesture with a button.",
      "options": [
        "A. Based",
        "B. Basing",
        "C. Base",
        "D. To base"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. Based — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Rút gọn mệnh đề / cụm phân từ bằng \"Based\" tùy theo nghĩa chủ động hay bị động."
    },
    {
      "id": "ocean_p5_249",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The repair request will not be processed ------- the customer provides the product serial number.",
      "options": [
        "A. unless",
        "B. despite",
        "C. whereas",
        "D. afterwards"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. unless — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Liên từ / trạng từ nối \"unless\" thể hiện đúng quan hệ logic giữa hai vế câu."
    },
    {
      "id": "ocean_p5_250",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The report separates indoor and outdoor test results to make the findings more -------.",
      "options": [
        "A. meaningful",
        "B. meaningless",
        "C. mean",
        "D. meaningfully"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. meaningful — [Mức 700+ · Từ loại & Biến thể từ]. Vị trí chỗ trống cần tính từ \"meaningful\" để bổ nghĩa cho danh từ hoặc đứng sau động từ nối."
    },
    {
      "id": "ocean_p5_251",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The library extended ------- hours so students could prepare for certification exams.",
      "options": [
        "A. its",
        "B. it",
        "C. itself",
        "D. they"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. its — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Chọn \"its\" phù hợp về mặt ngữ pháp và liên kết cấu trúc câu."
    },
    {
      "id": "ocean_p5_252",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "Employees ------- completed the January refresher do not need to attend the session again.",
      "options": [
        "A. who",
        "B. which",
        "C. whose",
        "D. whom"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. who — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Đại từ hoặc trạng từ quan hệ \"who\" thay thế chính xác cho danh từ đứng trước."
    },
    {
      "id": "ocean_p5_253",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "Please submit the attendance list by Friday ------- the compliance office can update its records.",
      "options": [
        "A. so that",
        "B. even though",
        "C. as if",
        "D. rather than"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. so that — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Liên từ / trạng từ nối \"so that\" thể hiện đúng quan hệ logic giữa hai vế câu."
    },
    {
      "id": "ocean_p5_254",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The east driveway is slightly ------- from the elevators than the regular shuttle pickup area.",
      "options": [
        "A. farther",
        "B. farthest",
        "C. far",
        "D. farthermost"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. farther — [Mức 700+ · Từ loại & Biến thể từ]. Dùng hình thức so sánh chuẩn \"farther\" phù hợp với cấu trúc câu."
    },
    {
      "id": "ocean_p5_255",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "The app allows residents ------- damaged sidewalks by uploading a photograph and location marker.",
      "options": [
        "A. to report",
        "B. reporting",
        "C. reported",
        "D. report"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. to report — [Mức 550+ · Thì, Thể bị động & Cấu trúc động từ]. Chủ ngữ chịu tác động nên dùng thể bị động hoặc phân từ phù hợp (\"to report\")."
    },
    {
      "id": "ocean_p5_256",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "Requests missing a project code will be returned ------- correction.",
      "options": [
        "A. for",
        "B. by",
        "C. with",
        "D. onto"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. for — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Chủ ngữ chịu tác động nên dùng thể bị động hoặc phân từ phù hợp (\"for\")."
    },
    {
      "id": "ocean_p5_257",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The association reviews privacy notices ------- to ensure that stores describe their sensors accurately.",
      "options": [
        "A. periodically",
        "B. periodic",
        "C. period",
        "D. periods"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. periodically — [Mức 550+ · Từ loại & Biến thể từ]. \"periodically\" là trạng từ (-ly), bổ nghĩa cho động từ, tính từ hoặc cả mệnh đề trong câu."
    },
    {
      "id": "ocean_p5_258",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The manager asked ------- the online training sessions had to be reserved in advance.",
      "options": [
        "A. whether",
        "B. during",
        "C. despite",
        "D. unless"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. whether — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Chọn \"whether\" phù hợp về mặt ngữ pháp và liên kết cấu trúc câu."
    },
    {
      "id": "ocean_p5_259",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "A clearly ------- button replaced the swipe gesture in the final version of the app.",
      "options": [
        "A. labeled",
        "B. labeling",
        "C. label",
        "D. labels"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. labeled — [Mức 550+ · Từ loại & Biến thể từ]. Xét cấu trúc từ loại trước/sau chỗ trống để chọn dạng đúng là \"labeled\"."
    },
    {
      "id": "ocean_p5_260",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The online session is available only to employees ------- remotely on the day of training.",
      "options": [
        "A. working",
        "B. worked",
        "C. work",
        "D. to work"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. working — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Liên từ / trạng từ nối \"working\" thể hiện đúng quan hệ logic giữa hai vế câu."
    },
    {
      "id": "ocean_p5_261",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "Employees ------- at remote construction sites must complete the safety module before arrival.",
      "options": [
        "A. worked",
        "B. working",
        "C. work",
        "D. to work"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. working — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Đại từ hoặc trạng từ quan hệ \"working\" thay thế chính xác cho danh từ đứng trước."
    },
    {
      "id": "ocean_p5_262",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The mobile application, ------- in March, now supports biometric sign-in.",
      "options": [
        "A. launching",
        "B. launched",
        "C. launch",
        "D. to launch"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. launched — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Đại từ hoặc trạng từ quan hệ \"launched\" thay thế chính xác cho danh từ đứng trước."
    },
    {
      "id": "ocean_p5_263",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "Once ------- by the legal department, the agreement will be sent to the client.",
      "options": [
        "A. approval",
        "B. approving",
        "C. approved",
        "D. approve"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. approved — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Chọn \"approved\" phù hợp về mặt ngữ pháp và liên kết cấu trúc câu."
    },
    {
      "id": "ocean_p5_264",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "------- within walking distance of the convention center, the hotel is popular with exhibitors.",
      "options": [
        "A. Locating",
        "B. Located",
        "C. To locate",
        "D. Location"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. Located — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Rút gọn mệnh đề / cụm phân từ bằng \"Located\" tùy theo nghĩa chủ động hay bị động."
    },
    {
      "id": "ocean_p5_265",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "Customers ------- to participate in the beta test will receive setup instructions by e-mail.",
      "options": [
        "A. invite",
        "B. inviting",
        "C. invited",
        "D. invitation"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. invited — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Đại từ hoặc trạng từ quan hệ \"invited\" thay thế chính xác cho danh từ đứng trước."
    },
    {
      "id": "ocean_p5_266",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "While ------- the replacement battery, the technician noticed a damaged connector.",
      "options": [
        "A. installing",
        "B. installed",
        "C. installation",
        "D. installs"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. installing — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Chọn \"installing\" phù hợp về mặt ngữ pháp và liên kết cấu trúc câu."
    },
    {
      "id": "ocean_p5_267",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "Unless ------- otherwise in writing, all quotations remain valid for thirty days.",
      "options": [
        "A. state",
        "B. stating",
        "C. stated",
        "D. statement"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. stated — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Chọn \"stated\" phù hợp về mặt ngữ pháp và liên kết cấu trúc câu."
    },
    {
      "id": "ocean_p5_268",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The files ------- in the encrypted folder can be accessed only by project leaders.",
      "options": [
        "A. storing",
        "B. stored",
        "C. store",
        "D. to store"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. stored — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Đại từ hoặc trạng từ quan hệ \"stored\" thay thế chính xác cho danh từ đứng trước."
    },
    {
      "id": "ocean_p5_269",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "When ------- on a tablet, the dashboard automatically rearranges its panels.",
      "options": [
        "A. viewing",
        "B. viewed",
        "C. views",
        "D. to view"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. viewed — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Chọn \"viewed\" phù hợp về mặt ngữ pháp và liên kết cấu trúc câu."
    },
    {
      "id": "ocean_p5_270",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "The auditor recommended that each branch ------- its access records every quarter.",
      "options": [
        "A. reviews",
        "B. reviewed",
        "C. review",
        "D. reviewing"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. review — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"review\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_271",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "It is essential that backup copies ------- in a location separate from the main server.",
      "options": [
        "A. are stored",
        "B. be stored",
        "C. stored",
        "D. will store"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. be stored — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"be stored\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_272",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "Ms. Ahmed requested that the vendor ------- the delivery schedule before noon.",
      "options": [
        "A. revises",
        "B. revised",
        "C. revise",
        "D. will revise"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. revise — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"revise\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_273",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "It is vital that every access request ------- by two supervisors.",
      "options": [
        "A. approves",
        "B. be approved",
        "C. is approving",
        "D. approved"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. be approved — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"be approved\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_274",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "The consultant suggested that the launch date ------- until the security review was complete.",
      "options": [
        "A. postponed",
        "B. be postponed",
        "C. is postponed",
        "D. postponing"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. be postponed — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"be postponed\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_275",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "The policy requires that no visitor ------- unattended in the laboratory.",
      "options": [
        "A. remains",
        "B. remain",
        "C. remained",
        "D. remaining"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. remain — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"remain\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_276",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "If the prototype ------- more reliable, the company would demonstrate it at the trade fair.",
      "options": [
        "A. is",
        "B. were",
        "C. has been",
        "D. will be"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. were — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"were\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_277",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "The manager asked that the confidential draft ------- after the meeting.",
      "options": [
        "A. destroyed",
        "B. be destroyed",
        "C. is destroyed",
        "D. destroys"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. be destroyed — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"be destroyed\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_278",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "It was proposed that the unused office ------- into a customer training room.",
      "options": [
        "A. convert",
        "B. be converted",
        "C. converted",
        "D. is converting"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. be converted — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"be converted\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_279",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "------- the revised budget, the committee approved the project without further discussion.",
      "options": [
        "A. Reviewing",
        "B. Having reviewed",
        "C. Reviewed",
        "D. To reviewing"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. Having reviewed — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Rút gọn mệnh đề / cụm phân từ bằng \"Having reviewed\" tùy theo nghĩa chủ động hay bị động."
    },
    {
      "id": "ocean_p5_280",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "Not ------- the building's access code, the courier called the reception desk.",
      "options": [
        "A. known",
        "B. knowing",
        "C. know",
        "D. to know"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. knowing — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Rút gọn mệnh đề / cụm phân từ bằng \"knowing\" tùy theo nghĩa chủ động hay bị động."
    },
    {
      "id": "ocean_p5_281",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "------- for high-volume transactions, the new payment system can process requests within seconds.",
      "options": [
        "A. Designing",
        "B. Designed",
        "C. Having designed",
        "D. Design"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. Designed — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Rút gọn mệnh đề / cụm phân từ bằng \"Designed\" tùy theo nghĩa chủ động hay bị động."
    },
    {
      "id": "ocean_p5_282",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "------- with the previous model, the updated scanner uses considerably less power.",
      "options": [
        "A. Comparing",
        "B. Compared",
        "C. Compare",
        "D. Having compare"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. Compared — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Rút gọn mệnh đề / cụm phân từ bằng \"Compared\" tùy theo nghĩa chủ động hay bị động."
    },
    {
      "id": "ocean_p5_283",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "------- the encrypted portal, employees can submit expense documents from any branch.",
      "options": [
        "A. Used",
        "B. Using",
        "C. Use",
        "D. Having used"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. Using — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Rút gọn mệnh đề / cụm phân từ bằng \"Using\" tùy theo nghĩa chủ động hay bị động."
    },
    {
      "id": "ocean_p5_284",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "------- of the route change in advance, the driver avoided the closed bridge.",
      "options": [
        "A. Having been notified",
        "B. Notifying",
        "C. Having notified",
        "D. To notify"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. Having been notified — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Rút gọn mệnh đề / cụm phân từ bằng \"Having been notified\" tùy theo nghĩa chủ động hay bị động."
    },
    {
      "id": "ocean_p5_285",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "------- with an unexpected shortage, the manufacturer contacted two alternative suppliers.",
      "options": [
        "A. Facing",
        "B. Faced",
        "C. Having face",
        "D. To facing"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. Faced — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Rút gọn mệnh đề / cụm phân từ bằng \"Faced\" tùy theo nghĩa chủ động hay bị động."
    },
    {
      "id": "ocean_p5_286",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "------- on three years of usage data, the forecast predicts a steady increase in demand.",
      "options": [
        "A. Basing",
        "B. Based",
        "C. Having base",
        "D. To base"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. Based — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Rút gọn mệnh đề / cụm phân từ bằng \"Based\" tùy theo nghĩa chủ động hay bị động."
    },
    {
      "id": "ocean_p5_287",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "------- all required safety checks, the engineers authorized the system restart.",
      "options": [
        "A. Completed",
        "B. Completing",
        "C. Having completed",
        "D. To completing"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. Having completed — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Rút gọn mệnh đề / cụm phân từ bằng \"Having completed\" tùy theo nghĩa chủ động hay bị động."
    },
    {
      "id": "ocean_p5_288",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The new routing system will not only reduce delivery time but also ------- fuel efficiency.",
      "options": [
        "A. improving",
        "B. improvement",
        "C. improve",
        "D. improved"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. improve — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Cấu trúc song song (parallel structure) yêu cầu dạng tương ứng là \"improve\"."
    },
    {
      "id": "ocean_p5_289",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The coordinator is responsible for scheduling interviews, monitoring attendance, and ------- final reports.",
      "options": [
        "A. prepare",
        "B. prepared",
        "C. preparing",
        "D. preparation"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. preparing — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Cấu trúc song song (parallel structure) yêu cầu dạng tương ứng là \"preparing\"."
    },
    {
      "id": "ocean_p5_290",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The revised dashboard is both accurate and ------- to interpret.",
      "options": [
        "A. easily",
        "B. ease",
        "C. easy",
        "D. easier"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. easy — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Cấu trúc song song (parallel structure) yêu cầu dạng tương ứng là \"easy\"."
    },
    {
      "id": "ocean_p5_291",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "Applicants may either upload the certificate online or ------- a printed copy in person.",
      "options": [
        "A. submitting",
        "B. submitted",
        "C. submit",
        "D. submission"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. submit — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Cấu trúc song song (parallel structure) yêu cầu dạng tương ứng là \"submit\"."
    },
    {
      "id": "ocean_p5_292",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The initiative aims to shorten waiting times, reduce paperwork, and ------- customer satisfaction.",
      "options": [
        "A. improves",
        "B. improved",
        "C. improving",
        "D. improve"
      ],
      "ans": 3,
      "ansLetter": "D",
      "explanation_vi": "Đáp án đúng: D. improve — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Cấu trúc song song (parallel structure) yêu cầu dạng tương ứng là \"improve\"."
    },
    {
      "id": "ocean_p5_293",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The new approval process is faster than the previous one and ------- to audit.",
      "options": [
        "A. easily",
        "B. easiest",
        "C. easier",
        "D. ease"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. easier — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Cấu trúc song song (parallel structure) yêu cầu dạng tương ứng là \"easier\"."
    },
    {
      "id": "ocean_p5_294",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The board will decide whether the company renews the lease or ------- to a smaller office.",
      "options": [
        "A. relocating",
        "B. relocated",
        "C. relocates",
        "D. relocation"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. relocates — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Cấu trúc song song (parallel structure) yêu cầu dạng tương ứng là \"relocates\"."
    },
    {
      "id": "ocean_p5_295",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The role requires preparing budgets, negotiating contracts, and ------- vendor performance.",
      "options": [
        "A. evaluate",
        "B. evaluating",
        "C. evaluated",
        "D. evaluation"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. evaluating — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Cấu trúc song song (parallel structure) yêu cầu dạng tương ứng là \"evaluating\"."
    },
    {
      "id": "ocean_p5_296",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The report was praised for its clear organization, concise language, and ------- recommendations.",
      "options": [
        "A. practically",
        "B. practice",
        "C. practical",
        "D. practiced"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. practical — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Cấu trúc song song (parallel structure) yêu cầu dạng tương ứng là \"practical\"."
    },
    {
      "id": "ocean_p5_297",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "Employees may access the research database remotely ------- they complete the new security training.",
      "options": [
        "A. provided that",
        "B. despite",
        "C. in addition to",
        "D. otherwise"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. provided that — [Mức 550+ · Giới từ, Liên từ & Đại từ]. Liên từ / trạng từ nối \"provided that\" thể hiện đúng quan hệ logic giữa hai vế câu."
    },
    {
      "id": "ocean_p5_298",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "------- of the revised reporting requirement, the regional offices updated their templates before Friday.",
      "options": [
        "A. Having informed",
        "B. Having been informed",
        "C. To inform",
        "D. Informing"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. Having been informed — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Rút gọn mệnh đề / cụm phân từ bằng \"Having been informed\" tùy theo nghĩa chủ động hay bị động."
    },
    {
      "id": "ocean_p5_299",
      "part": 5,
      "qNum": 0,
      "topic": "word_form",
      "q": "The audit team reviewed each automated recommendation ------- before approving the final report.",
      "options": [
        "A. independence",
        "B. independent",
        "C. independently",
        "D. depending"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. independently — [Mức 550+ · Từ loại & Biến thể từ]. \"independently\" là trạng từ (-ly), bổ nghĩa cho động từ, tính từ hoặc cả mệnh đề trong câu."
    },
    {
      "id": "ocean_p5_300",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "Neither the raw sensor data nor the summary generated from it ------- sufficient for the safety review.",
      "options": [
        "A. are",
        "B. were",
        "C. have been",
        "D. is"
      ],
      "ans": 3,
      "ansLetter": "D",
      "explanation_vi": "Đáp án đúng: D. is — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Động từ \"is\" hòa hợp số ít/số nhiều với chủ ngữ chính của câu."
    },
    {
      "id": "ocean_p5_301",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "------- the vendor disclosed the licensing restriction earlier, the committee would have selected a different platform.",
      "options": [
        "A. Had",
        "B. Did",
        "C. Were",
        "D. Should"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. Had — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"Had\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_302",
      "part": 5,
      "qNum": 0,
      "topic": "prep_conj",
      "q": "The revised checklist is intended not only to identify missing permits but also to ------- whether each permit remains valid.",
      "options": [
        "A. verification",
        "B. verified",
        "C. verify",
        "D. verifying"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. verify — [Mức 700+ · Giới từ, Liên từ & Đại từ]. Cấu trúc song song (parallel structure) yêu cầu dạng tương ứng là \"verify\"."
    },
    {
      "id": "ocean_p5_303",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "The revised reimbursement policy, together with its supporting examples, ------- available on the employee portal.",
      "options": [
        "A. are",
        "B. were",
        "C. have been",
        "D. is"
      ],
      "ans": 3,
      "ansLetter": "D",
      "explanation_vi": "Đáp án đúng: D. is — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Động từ \"is\" hòa hợp số ít/số nhiều với chủ ngữ chính của câu."
    },
    {
      "id": "ocean_p5_304",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "The compliance officer recommended that a copy of every approval record ------- for at least five years.",
      "options": [
        "A. is retained",
        "B. be retained",
        "C. was retaining",
        "D. has retained"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. be retained — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"be retained\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_305",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "Not until the quarterly audit ------- the discrepancy visible to management.",
      "options": [
        "A. did",
        "B. was",
        "C. was it",
        "D. it was"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. was — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"was\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_306",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "Not until the finance team compared both invoices ------- they discover the duplicate charge.",
      "options": [
        "A. did",
        "B. were",
        "C. had",
        "D. do"
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: A. did — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"did\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_307",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "Only after the vendor sent the replacement parts ------- the machine resume production.",
      "options": [
        "A. was",
        "B. had",
        "C. did",
        "D. has"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. did — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"did\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_308",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "Only when the backup server came online ------- the team able to restore the archived files.",
      "options": [
        "A. did",
        "B. was",
        "C. had",
        "D. could"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. was — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"was\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_309",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "Never before ------- the committee received so many proposals in a single week.",
      "options": [
        "A. did",
        "B. has",
        "C. was",
        "D. is"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. has — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"has\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_310",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "Seldom ------- employees need to contact support after completing the guided installation.",
      "options": [
        "A. are",
        "B. have",
        "C. do",
        "D. did"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. do — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"do\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_311",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "Rarely ------- the loading area this quiet during regular business hours.",
      "options": [
        "A. does",
        "B. is",
        "C. has",
        "D. can"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. is — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"is\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_312",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "Under no circumstances ------- visitors enter the clean room without an authorized badge.",
      "options": [
        "A. are",
        "B. have",
        "C. may",
        "D. did"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. may — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"may\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_313",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "Little ------- the project manager know that the vendor had already shipped the revised samples.",
      "options": [
        "A. was",
        "B. did",
        "C. had",
        "D. has"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. did — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"did\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_314",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "No sooner ------- the contract been signed than the legal department requested an amendment.",
      "options": [
        "A. was",
        "B. did",
        "C. had",
        "D. has"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. had — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"had\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_315",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "Hardly ------- the webinar begun when the connection failed.",
      "options": [
        "A. did",
        "B. was",
        "C. had",
        "D. has"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. had — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"had\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_316",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "Not only ------- the update improve security, but it also reduced loading times.",
      "options": [
        "A. was",
        "B. did",
        "C. had",
        "D. has"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. did — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"did\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_317",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "At no time ------- customer records accessible from the public network.",
      "options": [
        "A. did",
        "B. were",
        "C. had",
        "D. have"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. were — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"were\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_318",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "Only then ------- the finance team understand why the totals did not match.",
      "options": [
        "A. was",
        "B. had",
        "C. did",
        "D. has"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. did — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"did\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_319",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "On no account ------- confidential files be sent through a personal e-mail account.",
      "options": [
        "A. did",
        "B. are",
        "C. should",
        "D. have"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. should — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"should\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_320",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "Nowhere else ------- customers obtain the same repair service on weekends.",
      "options": [
        "A. are",
        "B. can",
        "C. has",
        "D. did"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. can — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"can\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_321",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "So effective ------- the revised schedule that all delayed inspections were completed by Friday.",
      "options": [
        "A. did",
        "B. was",
        "C. had",
        "D. it was"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. was — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"was\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_322",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "Such ------- the demand for the workshop that a second session was added.",
      "options": [
        "A. did",
        "B. had",
        "C. was",
        "D. it was"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. was — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"was\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_323",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "Neither ------- the supplier issue a refund, nor did it offer a replacement.",
      "options": [
        "A. was",
        "B. has",
        "C. did",
        "D. had"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. did — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"did\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_324",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "The first quotation did not include installation, and neither ------- the revised quotation.",
      "options": [
        "A. was",
        "B. did",
        "C. has",
        "D. had"
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: B. did — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"did\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_325",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "The original estimate has not been approved, nor ------- the revised budget.",
      "options": [
        "A. is",
        "B. does",
        "C. has",
        "D. did"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. has — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"has\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_326",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "------- you require a printed receipt, select that option before submitting the form.",
      "options": [
        "A. Had",
        "B. Would",
        "C. Should",
        "D. Were"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. Should — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"Should\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_327",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "------- the supplier to miss the second deadline, the contract would automatically be reviewed.",
      "options": [
        "A. Should",
        "B. Had",
        "C. Were",
        "D. Would"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. Were — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"Were\" tương ứng với mệnh đề."
    },
    {
      "id": "ocean_p5_328",
      "part": 5,
      "qNum": 0,
      "topic": "tenses_voice",
      "q": "------- the maintenance team known about the voltage issue, it would have tested the circuit first.",
      "options": [
        "A. Were",
        "B. Should",
        "C. Had",
        "D. Did"
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: C. Had — [Mức 700+ · Thì, Thể bị động & Cấu trúc động từ]. Cấu trúc đảo ngữ / thức giả định nâng cao đòi hỏi chia \"Had\" tương ứng với mệnh đề."
    }
  ],
  "oceanP6Email": [
    {
      "setId": "ocean_p6_11",
      "part": 6,
      "test": "Open TOEIC Practice · Set 11",
      "topic": "Part 6 · Email",
      "subtopic": "email_letter",
      "qRange": "207-210",
      "passageTitle": "Email — Responsible Automation Workshops",
      "passageText": "To: Project Leads\nFrom: Learning and Development\nSubject: Responsible Automation Workshops\n\nNext month, we will offer several workshops for employees who are ____[207] in managing automated workplace tools. The sessions will help participants ____[208] a stronger understanding of approval limits, data handling, and human review. ____[209], each workshop includes a short case study based on a realistic customer request. ____[210] Registration closes five business days before each session.",
      "questions": [
        {
          "id": "ocean_p6_11_q207",
          "qNum": 207,
          "q": "Choose the word or phrase that best completes blank (207).",
          "options": [
            "A. interest",
            "B. interests",
            "C. interested",
            "D. interesting"
          ],
          "ans": 2,
          "ansLetter": "C",
          "explanation_vi": "Đáp án đúng: C. interested — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (207)."
        },
        {
          "id": "ocean_p6_11_q208",
          "qNum": 208,
          "q": "Choose the word or phrase that best completes blank (208).",
          "options": [
            "A. develop",
            "B. raise",
            "C. open",
            "D. complete"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. develop — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (208)."
        },
        {
          "id": "ocean_p6_11_q209",
          "qNum": 209,
          "q": "Choose the word or phrase that best completes blank (209).",
          "options": [
            "A. In addition",
            "B. Even so",
            "C. For example",
            "D. On the contrary"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. In addition — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (209)."
        },
        {
          "id": "ocean_p6_11_q210",
          "qNum": 210,
          "q": "Choose the sentence that best completes blank (210).",
          "options": [
            "A. Employees should select the session most relevant to their current responsibilities.",
            "B. The former office cafeteria was renovated last winter.",
            "C. All customer requests were approved without review.",
            "D. The instructor has canceled every workshop this year."
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. \"Employees should select the session most relevant to their current responsibilities.\" — Câu này kết nối mạch lạc giữa câu đứng trước và câu đứng sau chỗ trống (210)."
        }
      ]
    },
    {
      "setId": "ocean_p6_13",
      "part": 6,
      "test": "Open TOEIC Practice · Set 13",
      "topic": "Part 6 · Email",
      "subtopic": "email_letter",
      "qRange": "215-218",
      "passageTitle": "Email — Supplier Renewal Checks",
      "passageText": "To: Procurement Team\nFrom: Contract Compliance\nSubject: Supplier Renewal Checks\n\nBefore extending any supplier agreement, procurement staff must verify that the vendor has ____[215] all required insurance certificates. If a certificate is due to expire within sixty days, the vendor should submit an updated copy ____[216] the renewal is approved. ____[217] This additional review prevents a contract from being extended while essential coverage is inactive. Staff members who identify a discrepancy should record it in the contract portal and ____[218] the legal team immediately.",
      "questions": [
        {
          "id": "ocean_p6_13_q215",
          "qNum": 215,
          "q": "Choose the word or phrase that best completes blank (215).",
          "options": [
            "A. submit",
            "B. submitted",
            "C. submission",
            "D. submitting"
          ],
          "ans": 1,
          "ansLetter": "B",
          "explanation_vi": "Đáp án đúng: B. submitted — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (215)."
        },
        {
          "id": "ocean_p6_13_q216",
          "qNum": 216,
          "q": "Choose the word or phrase that best completes blank (216).",
          "options": [
            "A. before",
            "B. despite",
            "C. unless",
            "D. whereas"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. before — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (216)."
        },
        {
          "id": "ocean_p6_13_q217",
          "qNum": 217,
          "q": "Choose the sentence that best completes blank (217).",
          "options": [
            "A. The compliance analyst must then compare the new policy dates with the proposed contract term.",
            "B. The office cafeteria introduced a seasonal menu last week.",
            "C. Most suppliers deliver paper invoices by regular mail.",
            "D. The legal team has moved to another floor of the building."
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. \"The compliance analyst must then compare the new policy dates with the proposed contract term.\" — Câu này kết nối mạch lạc giữa câu đứng trước và câu đứng sau chỗ trống (217)."
        },
        {
          "id": "ocean_p6_13_q218",
          "qNum": 218,
          "q": "Choose the word or phrase that best completes blank (218).",
          "options": [
            "A. notify",
            "B. notice",
            "C. notification",
            "D. notified"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. notify — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (218)."
        }
      ]
    },
    {
      "setId": "ocean_p6_15",
      "part": 6,
      "test": "Open TOEIC Practice · Set 15",
      "topic": "Part 6 · Email",
      "subtopic": "email_letter",
      "qRange": "223-226",
      "passageTitle": "Email — Meeting-Notes Pilot",
      "passageText": "To: Project Coordinators\nFrom: Digital Workplace Team\nSubject: Meeting-Notes Pilot\n\nNext month, twelve project teams will test a tool that creates draft meeting notes. The pilot is intended to ____[223] whether the tool can reduce routine administrative work without omitting important decisions. Team leaders must review every draft ____[224] it is shared with participants. ____[225] For that reason, confidential client names should not be entered during the trial. At the end of each week, participants will complete a short survey and provide ____[226] on any corrections they made.",
      "questions": [
        {
          "id": "ocean_p6_15_q223",
          "qNum": 223,
          "q": "Choose the word or phrase that best completes blank (223).",
          "options": [
            "A. evaluate",
            "B. evaluation",
            "C. evaluated",
            "D. evaluator"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. evaluate — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (223)."
        },
        {
          "id": "ocean_p6_15_q224",
          "qNum": 224,
          "q": "Choose the word or phrase that best completes blank (224).",
          "options": [
            "A. before",
            "B. during",
            "C. despite",
            "D. unless"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. before — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (224)."
        },
        {
          "id": "ocean_p6_15_q225",
          "qNum": 225,
          "q": "Choose the sentence that best completes blank (225).",
          "options": [
            "A. The trial version stores its files on a temporary external server.",
            "B. Several teams moved their weekly meetings to Friday afternoon.",
            "C. The company cafeteria now accepts mobile payments.",
            "D. Printed agendas will remain available beside each conference room."
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. \"The trial version stores its files on a temporary external server.\" — Câu này kết nối mạch lạc giữa câu đứng trước và câu đứng sau chỗ trống (225)."
        },
        {
          "id": "ocean_p6_15_q226",
          "qNum": 226,
          "q": "Choose the word or phrase that best completes blank (226).",
          "options": [
            "A. feedback",
            "B. permission",
            "C. attendance",
            "D. equipment"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. feedback — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (226)."
        }
      ]
    }
  ],
  "oceanP6Notice": [
    {
      "setId": "ocean_p6_01",
      "part": 6,
      "test": "Open TOEIC Practice · Set 1",
      "topic": "Part 6 · Notice & Memo",
      "subtopic": "notice_memo",
      "qRange": "167-170",
      "passageTitle": "TOEIC Part 6 — Passage 1",
      "passageText": "The company gym will close at 7 P.M. on Thursday so that new exercise equipment can be ____[167]. Members should remove all personal belongings from the lockers ____[168] Wednesday evening. ____[169] the closure, employees may use the fitness center at the West Avenue branch. Normal operating hours will ____[170] on Friday morning.",
      "questions": [
        {
          "id": "ocean_p6_01_q167",
          "qNum": 167,
          "q": "Choose the word or phrase that best completes blank (167).",
          "options": [
            "A. install",
            "B. installed",
            "C. installing",
            "D. installation"
          ],
          "ans": 1,
          "ansLetter": "B",
          "explanation_vi": "Đáp án đúng: B. installed — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (167)."
        },
        {
          "id": "ocean_p6_01_q168",
          "qNum": 168,
          "q": "Choose the word or phrase that best completes blank (168).",
          "options": [
            "A. by",
            "B. among",
            "C. during",
            "D. from"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. by — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (168)."
        },
        {
          "id": "ocean_p6_01_q169",
          "qNum": 169,
          "q": "Choose the word or phrase that best completes blank (169).",
          "options": [
            "A. During",
            "B. Despite",
            "C. Unless",
            "D. Therefore"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. During — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (169)."
        },
        {
          "id": "ocean_p6_01_q170",
          "qNum": 170,
          "q": "Choose the word or phrase that best completes blank (170).",
          "options": [
            "A. resume",
            "B. resumes",
            "C. resumed",
            "D. resumption"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. resume — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (170)."
        }
      ]
    },
    {
      "setId": "ocean_p6_02",
      "part": 6,
      "test": "Open TOEIC Practice · Set 2",
      "topic": "Part 6 · Notice & Memo",
      "subtopic": "notice_memo",
      "qRange": "171-174",
      "passageTitle": "TOEIC Part 6 — Passage 2",
      "passageText": "Customers who purchased the Model X electric kettle between March 1 and April 15 should stop ____[171] it immediately. A small number of units may overheat ____[172] the water level is too low. Affected customers can return the kettle to any authorized store for a full ____[173]. Additional information, including a list of serial numbers, is ____[174] on our website.",
      "questions": [
        {
          "id": "ocean_p6_02_q171",
          "qNum": 171,
          "q": "Choose the word or phrase that best completes blank (171).",
          "options": [
            "A. use",
            "B. used",
            "C. using",
            "D. to used"
          ],
          "ans": 2,
          "ansLetter": "C",
          "explanation_vi": "Đáp án đúng: C. using — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (171)."
        },
        {
          "id": "ocean_p6_02_q172",
          "qNum": 172,
          "q": "Choose the word or phrase that best completes blank (172).",
          "options": [
            "A. if",
            "B. despite",
            "C. during",
            "D. because of"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. if — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (172)."
        },
        {
          "id": "ocean_p6_02_q173",
          "qNum": 173,
          "q": "Choose the word or phrase that best completes blank (173).",
          "options": [
            "A. refund",
            "B. refundable",
            "C. refunding",
            "D. refunded"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. refund — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (173)."
        },
        {
          "id": "ocean_p6_02_q174",
          "qNum": 174,
          "q": "Choose the word or phrase that best completes blank (174).",
          "options": [
            "A. available",
            "B. availability",
            "C. availably",
            "D. avail"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. available — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (174)."
        }
      ]
    },
    {
      "setId": "ocean_p6_03",
      "part": 6,
      "test": "Open TOEIC Practice · Set 3",
      "topic": "Part 6 · Notice & Memo",
      "subtopic": "notice_memo",
      "qRange": "175-178",
      "passageTitle": "TOEIC Part 6 — Passage 3",
      "passageText": "The annual staff picnic will be held at Lakeview Park on Saturday, June 21. Employees may bring immediate family members at no additional ____[175]. Lunch and beverages will be provided, ____[176] participants are encouraged to bring sunscreen. Anyone planning to attend should complete the online form ____[177] June 13. In the event of heavy rain, the picnic will be ____[178] to the following Saturday.",
      "questions": [
        {
          "id": "ocean_p6_03_q175",
          "qNum": 175,
          "q": "Choose the word or phrase that best completes blank (175).",
          "options": [
            "A. charge",
            "B. charged",
            "C. charging",
            "D. charges"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. charge — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (175)."
        },
        {
          "id": "ocean_p6_03_q176",
          "qNum": 176,
          "q": "Choose the word or phrase that best completes blank (176).",
          "options": [
            "A. but",
            "B. because of",
            "C. unless",
            "D. therefore"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. but — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (176)."
        },
        {
          "id": "ocean_p6_03_q177",
          "qNum": 177,
          "q": "Choose the word or phrase that best completes blank (177).",
          "options": [
            "A. by",
            "B. among",
            "C. through",
            "D. during"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. by — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (177)."
        },
        {
          "id": "ocean_p6_03_q178",
          "qNum": 178,
          "q": "Choose the word or phrase that best completes blank (178).",
          "options": [
            "A. postponed",
            "B. postpone",
            "C. postponing",
            "D. postponement"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. postponed — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (178)."
        }
      ]
    },
    {
      "setId": "ocean_p6_04",
      "part": 6,
      "test": "Open TOEIC Practice · Set 4",
      "topic": "Part 6 · Notice & Memo",
      "subtopic": "notice_memo",
      "qRange": "179-182",
      "passageTitle": "TOEIC Part 6 — Passage 4",
      "passageText": "The customer portal has been redesigned to make account information easier to ____[179]. Users can now download invoices, update contact details, and ____[180] service appointments online. Customers who experience difficulty signing in should first ____[181] their browser cache. If the problem continues, technical support can be reached ____[182] phone or e-mail.",
      "questions": [
        {
          "id": "ocean_p6_04_q179",
          "qNum": 179,
          "q": "Choose the word or phrase that best completes blank (179).",
          "options": [
            "A. locate",
            "B. located",
            "C. locating",
            "D. location"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. locate — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (179)."
        },
        {
          "id": "ocean_p6_04_q180",
          "qNum": 180,
          "q": "Choose the word or phrase that best completes blank (180).",
          "options": [
            "A. schedule",
            "B. scheduled",
            "C. scheduling",
            "D. scheduler"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. schedule — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (180)."
        },
        {
          "id": "ocean_p6_04_q181",
          "qNum": 181,
          "q": "Choose the word or phrase that best completes blank (181).",
          "options": [
            "A. clear",
            "B. cleared",
            "C. clearing",
            "D. clarity"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. clear — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (181)."
        },
        {
          "id": "ocean_p6_04_q182",
          "qNum": 182,
          "q": "Choose the word or phrase that best completes blank (182).",
          "options": [
            "A. by",
            "B. on",
            "C. from",
            "D. between"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. by — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (182)."
        }
      ]
    },
    {
      "setId": "ocean_p6_05",
      "part": 6,
      "test": "Open TOEIC Practice · Set 5",
      "topic": "Part 6 · Notice & Memo",
      "subtopic": "notice_memo",
      "qRange": "183-186",
      "passageTitle": "Building Access Update",
      "passageText": "Building Access Update\n\nEmployees who need weekend access must submit a request no later than Thursday ____[183]. The facilities team will review each request and send a confirmation e-mail by Friday morning. Please note that temporary badges will be ____[184] only at the security desk in the main lobby. Staff members who forget their badges should not ask colleagues to let them into the building, as this would ____[185] company security policy. Additional instructions will be posted on the employee portal once the new system has been ____[186].",
      "questions": [
        {
          "id": "ocean_p6_05_q183",
          "qNum": 183,
          "q": "Choose the word or phrase that best completes blank (183).",
          "options": [
            "A. afternoon",
            "B. afternoons",
            "C. afternoonly",
            "D. afterward"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. afternoon — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (183)."
        },
        {
          "id": "ocean_p6_05_q184",
          "qNum": 184,
          "q": "Choose the word or phrase that best completes blank (184).",
          "options": [
            "A. issued",
            "B. issuing",
            "C. issue",
            "D. issuer"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. issued — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (184)."
        },
        {
          "id": "ocean_p6_05_q185",
          "qNum": 185,
          "q": "Choose the word or phrase that best completes blank (185).",
          "options": [
            "A. violate",
            "B. violating",
            "C. violation",
            "D. violated"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. violate — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (185)."
        },
        {
          "id": "ocean_p6_05_q186",
          "qNum": 186,
          "q": "Choose the word or phrase that best completes blank (186).",
          "options": [
            "A. activated",
            "B. active",
            "C. actively",
            "D. activation"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. activated — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (186)."
        }
      ]
    },
    {
      "setId": "ocean_p6_06",
      "part": 6,
      "test": "Open TOEIC Practice · Set 6",
      "topic": "Part 6 · Notice & Memo",
      "subtopic": "notice_memo",
      "qRange": "187-190",
      "passageTitle": "Vendor Notice",
      "passageText": "Vendor Notice\n\nThe company has selected Greenway Supplies as its new provider of recycled packaging ____[187]. Beginning in May, purchasing teams should place all related orders through the Greenway online catalog. The change is expected to reduce shipping waste while keeping costs ____[188] to current levels. Department managers are encouraged to review the catalog before their next order cycle. Any product that is not listed may be requested by ____[189] a special-order form. Greenway has agreed to respond to such requests within two business days, which should help prevent supply ____[190].",
      "questions": [
        {
          "id": "ocean_p6_06_q187",
          "qNum": 187,
          "q": "Choose the word or phrase that best completes blank (187).",
          "options": [
            "A. materials",
            "B. materially",
            "C. material",
            "D. materialize"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. materials — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (187)."
        },
        {
          "id": "ocean_p6_06_q188",
          "qNum": 188,
          "q": "Choose the word or phrase that best completes blank (188).",
          "options": [
            "A. comparable",
            "B. comparison",
            "C. comparably",
            "D. compare"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. comparable — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (188)."
        },
        {
          "id": "ocean_p6_06_q189",
          "qNum": 189,
          "q": "Choose the word or phrase that best completes blank (189).",
          "options": [
            "A. submitting",
            "B. submit",
            "C. submitted",
            "D. submission"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. submitting — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (189)."
        },
        {
          "id": "ocean_p6_06_q190",
          "qNum": 190,
          "q": "Choose the word or phrase that best completes blank (190).",
          "options": [
            "A. shortages",
            "B. shortly",
            "C. shorten",
            "D. short"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. shortages — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (190)."
        }
      ]
    },
    {
      "setId": "ocean_p6_07",
      "part": 6,
      "test": "Open TOEIC Practice · Set 7",
      "topic": "Part 6 · Notice & Memo",
      "subtopic": "notice_memo",
      "qRange": "191-194",
      "passageTitle": "Workshop Announcement",
      "passageText": "Workshop Announcement\n\nThe training department will offer a series of workshops designed to improve ____[191] communication. The first session will focus on writing concise project updates, while the second will address how to lead meetings with remote teams. Employees may register for either session or attend both. Because seating is limited, registration will close once each workshop has ____[192] capacity. Participants who complete both workshops will receive a certificate that can be added to their professional development ____[193]. Managers are encouraged to approve requests whenever possible, as the workshops are expected to ____[194] collaboration across departments.",
      "questions": [
        {
          "id": "ocean_p6_07_q191",
          "qNum": 191,
          "q": "Choose the word or phrase that best completes blank (191).",
          "options": [
            "A. interdepartmental",
            "B. interdepartmentally",
            "C. department",
            "D. departmentalize"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. interdepartmental — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (191)."
        },
        {
          "id": "ocean_p6_07_q192",
          "qNum": 192,
          "q": "Choose the word or phrase that best completes blank (192).",
          "options": [
            "A. reached",
            "B. reach",
            "C. reaching",
            "D. reaches"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. reached — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (192)."
        },
        {
          "id": "ocean_p6_07_q193",
          "qNum": 193,
          "q": "Choose the word or phrase that best completes blank (193).",
          "options": [
            "A. records",
            "B. recording",
            "C. recorded",
            "D. record"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. records — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (193)."
        },
        {
          "id": "ocean_p6_07_q194",
          "qNum": 194,
          "q": "Choose the word or phrase that best completes blank (194).",
          "options": [
            "A. strengthen",
            "B. strength",
            "C. strongly",
            "D. stronger"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. strengthen — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (194)."
        }
      ]
    },
    {
      "setId": "ocean_p6_08",
      "part": 6,
      "test": "Open TOEIC Practice · Set 8",
      "topic": "Part 6 · Notice & Memo",
      "subtopic": "notice_memo",
      "qRange": "195-198",
      "passageTitle": "Internal Memo",
      "passageText": "Internal Memo\n\nTo improve energy efficiency, Northgate Systems will begin moving some artificial-intelligence workloads to a new ____[195] computing site next month. The site is located closer to several major customers, which should reduce data-transfer delays. Before the migration begins, each department must identify applications that can be moved without ____[196] customer records. A temporary support desk will be available during the transition. Employees who experience unusual system slowdowns should report them ____[197] so the infrastructure team can respond quickly. The company expects the change to lower operating costs while maintaining ____[198] service quality.",
      "questions": [
        {
          "id": "ocean_p6_08_q195",
          "qNum": 195,
          "q": "Choose the word or phrase that best completes blank (195).",
          "options": [
            "A. edge",
            "B. edged",
            "C. edging",
            "D. edgewise"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. edge — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (195)."
        },
        {
          "id": "ocean_p6_08_q196",
          "qNum": 196,
          "q": "Choose the word or phrase that best completes blank (196).",
          "options": [
            "A. exposing",
            "B. expose",
            "C. exposed",
            "D. exposure"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. exposing — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (196)."
        },
        {
          "id": "ocean_p6_08_q197",
          "qNum": 197,
          "q": "Choose the word or phrase that best completes blank (197).",
          "options": [
            "A. immediately",
            "B. immediate",
            "C. immediacy",
            "D. immediateness"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. immediately — Vị trí (197) cần trạng từ bổ nghĩa phù hợp ngữ cảnh đoạn văn."
        },
        {
          "id": "ocean_p6_08_q198",
          "qNum": 198,
          "q": "Choose the word or phrase that best completes blank (198).",
          "options": [
            "A. consistent",
            "B. consistently",
            "C. consistency",
            "D. consist"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. consistent — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (198)."
        }
      ]
    },
    {
      "setId": "ocean_p6_09",
      "part": 6,
      "test": "Open TOEIC Practice · Set 9",
      "topic": "Part 6 · Notice & Memo",
      "subtopic": "notice_memo",
      "qRange": "199-202",
      "passageTitle": "Notice to Employees",
      "passageText": "Notice to Employees\n\nCascade Labs will begin a two-week trial of an AI meeting assistant that creates ____[199] summaries after online meetings. Employees may use the tool only for meetings in which all participants have ____[200] their consent. Recordings will be deleted automatically unless a project manager ____[201] a longer retention period. Please review the usage guide carefully ____[202] scheduling your first AI-assisted meeting.",
      "questions": [
        {
          "id": "ocean_p6_09_q199",
          "qNum": 199,
          "q": "Choose the word or phrase that best completes blank (199).",
          "options": [
            "A. concise",
            "B. concisely",
            "C. conciseness",
            "D. conciser"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. concise — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (199)."
        },
        {
          "id": "ocean_p6_09_q200",
          "qNum": 200,
          "q": "Choose the word or phrase that best completes blank (200).",
          "options": [
            "A. given",
            "B. giving",
            "C. give",
            "D. gives"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. given — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (200)."
        },
        {
          "id": "ocean_p6_09_q201",
          "qNum": 201,
          "q": "Choose the word or phrase that best completes blank (201).",
          "options": [
            "A. requests",
            "B. requesting",
            "C. request",
            "D. requested"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. requests — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (201)."
        },
        {
          "id": "ocean_p6_09_q202",
          "qNum": 202,
          "q": "Choose the word or phrase that best completes blank (202).",
          "options": [
            "A. before",
            "B. despite",
            "C. rather",
            "D. until"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. before — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (202)."
        }
      ]
    },
    {
      "setId": "ocean_p6_10",
      "part": 6,
      "test": "Open TOEIC Practice · Set 10",
      "topic": "Part 6 · Notice & Memo",
      "subtopic": "notice_memo",
      "qRange": "203-206",
      "passageTitle": "INTERNAL NOTICE",
      "passageText": "INTERNAL NOTICE\n\nLast quarter, the records team tested automatic deletion for files that had reached the end of their retention period. The pilot reduced storage costs, but one folder subject to a legal hold was mistakenly placed in the deletion queue. ____[203] Accordingly, automatic deletion will remain disabled while the team adds a second verification step.\n\nDuring the next trial, the system will generate a review list rather than delete files immediately. ____[204] Department managers will have two business days to report any exception. To make those reviews more ____[205], each entry will display the policy that determines its proposed deletion date. If the next trial produces no unresolved exceptions, a broader launch ____[206] for October.",
      "questions": [
        {
          "id": "ocean_p6_10_q203",
          "qNum": 203,
          "q": "Choose the sentence that best completes blank (203).",
          "options": [
            "A. The team therefore paused the process before any files were removed.",
            "B. Storage prices are listed on the vendor's public website.",
            "C. Several departments requested larger filing cabinets.",
            "D. The legal office moved to another floor."
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. \"The team therefore paused the process before any files were removed.\" — Câu này kết nối mạch lạc giữa câu đứng trước và câu đứng sau chỗ trống (203)."
        },
        {
          "id": "ocean_p6_10_q204",
          "qNum": 204,
          "q": "Choose the sentence that best completes blank (204).",
          "options": [
            "A. The list will then be sent to the relevant department managers.",
            "B. The files were printed in alphabetical order.",
            "C. The vendor has opened a new regional office.",
            "D. The launch event attracted several reporters."
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. \"The list will then be sent to the relevant department managers.\" — Câu này kết nối mạch lạc giữa câu đứng trước và câu đứng sau chỗ trống (204)."
        },
        {
          "id": "ocean_p6_10_q205",
          "qNum": 205,
          "q": "Choose the word or phrase that best completes blank (205).",
          "options": [
            "A. inform",
            "B. information",
            "C. informative",
            "D. informatively"
          ],
          "ans": 2,
          "ansLetter": "C",
          "explanation_vi": "Đáp án đúng: C. informative — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (205)."
        },
        {
          "id": "ocean_p6_10_q206",
          "qNum": 206,
          "q": "Choose the word or phrase that best completes blank (206).",
          "options": [
            "A. will schedule",
            "B. has scheduled",
            "C. will be scheduled",
            "D. scheduling"
          ],
          "ans": 2,
          "ansLetter": "C",
          "explanation_vi": "Đáp án đúng: C. will be scheduled — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (206)."
        }
      ]
    },
    {
      "setId": "ocean_p6_12",
      "part": 6,
      "test": "Open TOEIC Practice · Set 12",
      "topic": "Part 6 · Notice & Memo",
      "subtopic": "notice_memo",
      "qRange": "211-214",
      "passageTitle": "SERVICE CONTINUITY UPDATE",
      "passageText": "SERVICE CONTINUITY UPDATE\n\nFollowing a review of last month's payment outage, the operations team has ____[211] a revised recovery procedure. The backup environment will now be tested every Wednesday ____[212] transaction volume is normally lower at that time. ____[213] Before each test begins, store managers will receive a notice identifying which reports may be delayed. Managers should download any urgent reports ____[214] the maintenance window opens.",
      "questions": [
        {
          "id": "ocean_p6_12_q211",
          "qNum": 211,
          "q": "Choose the word or phrase that best completes blank (211).",
          "options": [
            "A. adopted",
            "B. adopting",
            "C. adoption",
            "D. adoptable"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. adopted — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (211)."
        },
        {
          "id": "ocean_p6_12_q212",
          "qNum": 212,
          "q": "Choose the word or phrase that best completes blank (212).",
          "options": [
            "A. because",
            "B. unless",
            "C. despite",
            "D. whereas"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. because — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (212)."
        },
        {
          "id": "ocean_p6_12_q213",
          "qNum": 213,
          "q": "Choose the sentence that best completes blank (213).",
          "options": [
            "A. This schedule is intended to reduce disruption while still verifying that recovery tools work.",
            "B. Several stores have requested new exterior signs.",
            "C. The accounting department will recruit interns next spring.",
            "D. Customers can exchange unopened products within thirty days."
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. \"This schedule is intended to reduce disruption while still verifying that recovery tools work.\" — Câu này kết nối mạch lạc giữa câu đứng trước và câu đứng sau chỗ trống (213)."
        },
        {
          "id": "ocean_p6_12_q214",
          "qNum": 214,
          "q": "Choose the word or phrase that best completes blank (214).",
          "options": [
            "A. before",
            "B. during",
            "C. although",
            "D. beside"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. before — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (214)."
        }
      ]
    },
    {
      "setId": "ocean_p6_14",
      "part": 6,
      "test": "Open TOEIC Practice · Set 14",
      "topic": "Part 6 · Notice & Memo",
      "subtopic": "notice_memo",
      "qRange": "219-222",
      "passageTitle": "FACILITIES MEMORANDUM",
      "passageText": "FACILITIES MEMORANDUM\n\nTechnicians have observed irregular temperature readings from the east-wing cooling unit. The unit will be temporarily ____[219] on Thursday evening so that its sensors can be inspected. Although the backup unit can support the current workload, engineers recommend moving nonurgent batch jobs to after midnight, ____[220] demand is normally lowest. ____[221] Supervisors should therefore confirm that every team has ____[222] the revised processing schedule before 3:00 P.M. on Thursday.",
      "questions": [
        {
          "id": "ocean_p6_14_q219",
          "qNum": 219,
          "q": "Choose the word or phrase that best completes blank (219).",
          "options": [
            "A. shut down",
            "B. looked after",
            "C. turned over",
            "D. brought forward"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. shut down — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (219)."
        },
        {
          "id": "ocean_p6_14_q220",
          "qNum": 220,
          "q": "Choose the word or phrase that best completes blank (220).",
          "options": [
            "A. when",
            "B. although",
            "C. because of",
            "D. until"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. when — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (220)."
        },
        {
          "id": "ocean_p6_14_q221",
          "qNum": 221,
          "q": "Choose the sentence that best completes blank (221).",
          "options": [
            "A. No customer-facing interruption is expected, but processing may take slightly longer during the inspection.",
            "B. The company picnic will be held beside the west parking area.",
            "C. Several employees have requested larger computer monitors.",
            "D. The supplier's annual report was published in three languages."
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. \"No customer-facing interruption is expected, but processing may take slightly longer during the inspection.\" — Câu này kết nối mạch lạc giữa câu đứng trước và câu đứng sau chỗ trống (221)."
        },
        {
          "id": "ocean_p6_14_q222",
          "qNum": 222,
          "q": "Choose the word or phrase that best completes blank (222).",
          "options": [
            "A. received",
            "B. receiving",
            "C. receipt",
            "D. receptive"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. received — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (222)."
        }
      ]
    },
    {
      "setId": "ocean_p6_16",
      "part": 6,
      "test": "Open TOEIC Practice · Set 16",
      "topic": "Part 6 · Notice & Memo",
      "subtopic": "notice_memo",
      "qRange": "227-230",
      "passageTitle": "REUSABLE SHIPPING CONTAINER NOTICE",
      "passageText": "REUSABLE SHIPPING CONTAINER NOTICE\n\nBeginning September 1, selected orders will arrive in reusable insulated containers. After unpacking an order, customers should remove the delivery label and place the empty container in the building lobby. Containers must be ____[227] within seven days so that they can be cleaned and used again. ____[228], a replacement fee may be added to the customer's next invoice. ____[229] Customers can scan the code on the container to see the next scheduled collection time. Questions about a missed pickup should be reported ____[230] through the support portal.",
      "questions": [
        {
          "id": "ocean_p6_16_q227",
          "qNum": 227,
          "q": "Choose the word or phrase that best completes blank (227).",
          "options": [
            "A. returned",
            "B. returning",
            "C. returns",
            "D. return"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. returned — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (227)."
        },
        {
          "id": "ocean_p6_16_q228",
          "qNum": 228,
          "q": "Choose the word or phrase that best completes blank (228).",
          "options": [
            "A. Otherwise",
            "B. Similarly",
            "C. Meanwhile",
            "D. For example"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Otherwise — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (228)."
        },
        {
          "id": "ocean_p6_16_q229",
          "qNum": 229,
          "q": "Choose the sentence that best completes blank (229).",
          "options": [
            "A. Pickup vehicles visit each participating building twice a week.",
            "B. Insulated bags are available in three additional colors.",
            "C. The accounting office closes at 4:30 on Fridays.",
            "D. Customers may include promotional samples in the containers."
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. \"Pickup vehicles visit each participating building twice a week.\" — Câu này kết nối mạch lạc giữa câu đứng trước và câu đứng sau chỗ trống (229)."
        },
        {
          "id": "ocean_p6_16_q230",
          "qNum": 230,
          "q": "Choose the word or phrase that best completes blank (230).",
          "options": [
            "A. promptly",
            "B. prompt",
            "C. promptness",
            "D. prompted"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. promptly — Vị trí (230) cần trạng từ bổ nghĩa phù hợp ngữ cảnh đoạn văn."
        }
      ]
    },
    {
      "setId": "ocean_p6_17",
      "part": 6,
      "test": "Open TOEIC Practice · Set 17",
      "topic": "Part 6 · Notice & Memo",
      "subtopic": "notice_memo",
      "qRange": "231-234",
      "passageTitle": "INTERNAL MEMORANDUM",
      "passageText": "INTERNAL MEMORANDUM\n\nCall volume has increased sharply between 7:00 and 9:00 A.M. since the company expanded same-day delivery. To serve customers more ____[231], the support center will begin an early shift on Monday. The change is temporary ____[232] management needs four weeks of call data before approving a permanent schedule. ____[233] Employees assigned to the early shift will finish at 3:30 P.M. rather than 5:30 P.M. Anyone who cannot work the revised hours should ____[234] a scheduling request by Wednesday.",
      "questions": [
        {
          "id": "ocean_p6_17_q231",
          "qNum": 231,
          "q": "Choose the word or phrase that best completes blank (231).",
          "options": [
            "A. consistently",
            "B. consistent",
            "C. consistency",
            "D. consist"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. consistently — Vị trí (231) cần trạng từ bổ nghĩa phù hợp ngữ cảnh đoạn văn."
        },
        {
          "id": "ocean_p6_17_q232",
          "qNum": 232,
          "q": "Choose the word or phrase that best completes blank (232).",
          "options": [
            "A. because",
            "B. although",
            "C. unless",
            "D. whereas"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. because — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (232)."
        },
        {
          "id": "ocean_p6_17_q233",
          "qNum": 233,
          "q": "Choose the sentence that best completes blank (233).",
          "options": [
            "A. Supervisors will rotate the assignment so that no employee works every early shift.",
            "B. The delivery fleet recently added two electric vans.",
            "C. Customer invoices are printed at a separate facility.",
            "D. The annual picnic has been postponed because of rain."
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. \"Supervisors will rotate the assignment so that no employee works every early shift.\" — Câu này kết nối mạch lạc giữa câu đứng trước và câu đứng sau chỗ trống (233)."
        },
        {
          "id": "ocean_p6_17_q234",
          "qNum": 234,
          "q": "Choose the word or phrase that best completes blank (234).",
          "options": [
            "A. submit",
            "B. submitted",
            "C. submission",
            "D. submitting"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. submit — Phù hợp cả về ngữ pháp lẫn mạch ý văn bản tại chỗ trống (234)."
        }
      ]
    }
  ],
  "oceanP7Single": [
    {
      "setId": "ocean_p7_001",
      "part": 7,
      "test": "Open TOEIC Practice · Set 1",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "215-217",
      "docType": "e-mail",
      "instruction": "Questions 215-217 refer to the following e-mail.",
      "passageTitle": "Passage — Elevator Inspection",
      "passageContent": "<article><p>From: Maria Lopez<br>To: Building Tenants<br>Subject: Elevator Inspection</p><p>The two elevators in the east lobby will be inspected on Tuesday, September 14, between 9:00 A.M. and noon. During this period, please use the elevators near the west entrance. Delivery companies should be told to use the loading dock elevator, which will remain in service. We apologize for the temporary inconvenience.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_001_q215",
          "qNum": 215,
          "q": "Why was the e-mail sent?",
          "options": [
            "A. To announce an elevator inspection",
            "B. To request rent payments",
            "C. To advertise office space",
            "D. To recruit delivery drivers"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. To announce an elevator inspection — Câu hỏi mục đích/ý chính — kiểm tra phần tiêu đề (Subject) và đoạn mở đầu."
        },
        {
          "id": "ocean_p7_001_q216",
          "qNum": 216,
          "q": "When will the inspection end?",
          "options": [
            "A. At noon",
            "B. At 9 A.M.",
            "C. On Monday",
            "D. At midnight"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. At noon — Câu hỏi chi tiết mốc thời gian/tần suất được nêu trực tiếp trong văn bản."
        },
        {
          "id": "ocean_p7_001_q217",
          "qNum": 217,
          "q": "What should delivery companies use?",
          "options": [
            "A. The loading dock elevator",
            "B. The east lobby elevators",
            "C. The stairs near the west entrance",
            "D. A nearby parking garage"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. The loading dock elevator — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_002",
      "part": 7,
      "test": "Open TOEIC Practice · Set 2",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "218-220",
      "docType": "business passage",
      "instruction": "Questions 218-220 refer to the following business passage.",
      "passageTitle": "Passage — Harbor View Business Hotel",
      "passageContent": "<article><p>Harbor View Business Hotel<br>Weekend Conference Package</p><p>Reserve a meeting room for Saturday or Sunday and receive:<br>• Complimentary wireless Internet<br>• Coffee service for up to 20 guests<br>• A 15 percent discount on guest rooms<br>• Free parking for the event organizer</p><p>Reservations must be made at least ten days in advance. Call 555-0184 or visit harborviewhotel.example.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_002_q218",
          "qNum": 218,
          "q": "What is being advertised?",
          "options": [
            "A. A weekend meeting package",
            "B. A restaurant opening",
            "C. An employee training course",
            "D. A transportation service"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. A weekend meeting package — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_002_q219",
          "qNum": 219,
          "q": "What is free for the event organizer?",
          "options": [
            "A. Parking",
            "B. Guest rooms",
            "C. Lunch",
            "D. Printing"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Parking — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_002_q220",
          "qNum": 220,
          "q": "What is required?",
          "options": [
            "A. Booking at least ten days early",
            "B. Having more than 20 guests",
            "C. Paying only in cash",
            "D. Staying for two nights"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Booking at least ten days early — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_003",
      "part": 7,
      "test": "Open TOEIC Practice · Set 3",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "221-223",
      "docType": "business passage",
      "instruction": "Questions 221-223 refer to the following business passage.",
      "passageTitle": "TOEIC Part 7 Passage #3",
      "passageContent": "<article><p>Northstar Electronics announced yesterday that it will open a research center in Taichung early next year. The facility will focus on energy-efficient sensors for household appliances. According to Chief Executive Mina Ross, the location was selected because of its access to engineering talent and nearby manufacturing partners. The company expects to hire approximately 120 employees during the center's first year of operation.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_003_q221",
          "qNum": 221,
          "q": "What did Northstar Electronics announce?",
          "options": [
            "A. Plans to open a research center",
            "B. A product recall",
            "C. The closure of a factory",
            "D. A change in leadership"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Plans to open a research center — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_003_q222",
          "qNum": 222,
          "q": "Why was Taichung selected?",
          "options": [
            "A. It offers engineering talent and manufacturing partners",
            "B. It has the lowest office rent",
            "C. It is close to the company's headquarters",
            "D. It provides free transportation"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. It offers engineering talent and manufacturing partners — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_003_q223",
          "qNum": 223,
          "q": "How many employees may be hired in the first year?",
          "options": [
            "A. About 120",
            "B. About 20",
            "C. About 1,200",
            "D. About 12"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. About 120 — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_004",
      "part": 7,
      "test": "Open TOEIC Practice · Set 4",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "224-226",
      "docType": "order & schedule",
      "instruction": "Questions 224-226 refer to the following order & schedule.",
      "passageTitle": "Passage — Dear Customer Service,",
      "passageContent": "<article><p>Dear Customer Service,</p><p>I ordered a standing desk from your website on May 3. The desk arrived yesterday, but one of the metal legs was damaged and the assembly instructions were missing. I have attached photographs of the damaged part. Please send a replacement leg and a copy of the instructions as soon as possible. My order number is SD-7741.</p><p>Sincerely,<br>Kevin Wu</p></article>",
      "questions": [
        {
          "id": "ocean_p7_004_q224",
          "qNum": 224,
          "q": "Why did Mr. Wu write the letter?",
          "options": [
            "A. To report problems with an order",
            "B. To request a price list",
            "C. To change a delivery address",
            "D. To cancel a meeting"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. To report problems with an order — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_004_q225",
          "qNum": 225,
          "q": "What was missing?",
          "options": [
            "A. Assembly instructions",
            "B. A desktop surface",
            "C. A payment receipt",
            "D. Photographs"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Assembly instructions — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_004_q226",
          "qNum": 226,
          "q": "What did Mr. Wu attach?",
          "options": [
            "A. Photographs",
            "B. A warranty card",
            "C. A new order form",
            "D. A shipping label"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Photographs — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_005",
      "part": 7,
      "test": "Open TOEIC Practice · Set 5",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "227-229",
      "docType": "advertisement",
      "instruction": "Questions 227-229 refer to the following advertisement.",
      "passageTitle": "TOEIC Part 7 Passage #5",
      "passageContent": "<article><p>The Green Workplace Committee invites employees to join a lunchtime workshop on reducing office waste. The workshop will be held in Room 402 on October 6 from 12:15 to 1:00 P.M. Participants will learn how to set up paper-reduction goals and organize reusable supply stations. A light lunch will be provided. Because seating is limited to 35 people, employees should register through the internal portal by October 2.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_005_q227",
          "qNum": 227,
          "q": "What is the workshop about?",
          "options": [
            "A. Reducing waste at work",
            "B. Preparing financial reports",
            "C. Improving public speaking",
            "D. Repairing office equipment"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Reducing waste at work — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_005_q228",
          "qNum": 228,
          "q": "What will participants receive?",
          "options": [
            "A. A light lunch",
            "B. A travel allowance",
            "C. A printed certificate",
            "D. Free office furniture"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. A light lunch — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_005_q229",
          "qNum": 229,
          "q": "Why should employees register early?",
          "options": [
            "A. Seating is limited",
            "B. The fee will increase",
            "C. Managers must approve attendance",
            "D. The room may change"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Seating is limited — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_007",
      "part": 7,
      "test": "Open TOEIC Practice · Set 7",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "233-235",
      "docType": "business passage",
      "instruction": "Questions 233-235 refer to the following business passage.",
      "passageTitle": "Passage — Digital Content Coordinator",
      "passageContent": "<article><p>Digital Content Coordinator</p><p>Pine &amp; Row Publishing is seeking a detail-oriented coordinator to manage website updates and prepare weekly newsletters. Candidates should have at least two years of experience with content management systems and strong written communication skills. Familiarity with basic HTML is preferred but not required. The position is full-time and includes health insurance, paid leave, and a transportation allowance. Applications received by March 18 will receive priority consideration.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_007_q233",
          "qNum": 233,
          "q": "What is one duty of the position?",
          "options": [
            "A. Managing website updates",
            "B. Repairing computer hardware",
            "C. Selling insurance policies",
            "D. Planning international flights"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Managing website updates — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_007_q234",
          "qNum": 234,
          "q": "What is preferred but not required?",
          "options": [
            "A. Basic HTML knowledge",
            "B. Two years of experience",
            "C. Writing ability",
            "D. Availability for full-time work"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Basic HTML knowledge — Câu hỏi loại trừ (NOT/EXCEPT) — phương án này không đúng hoặc không được đề cập trong bài."
        },
        {
          "id": "ocean_p7_007_q235",
          "qNum": 235,
          "q": "How can applicants receive priority?",
          "options": [
            "A. Apply by March 18",
            "B. Provide three references",
            "C. Accept a lower salary",
            "D. Visit the office in person"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Apply by March 18 — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_008",
      "part": 7,
      "test": "Open TOEIC Practice · Set 8",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "236-238",
      "docType": "order & schedule",
      "instruction": "Questions 236-238 refer to the following order & schedule.",
      "passageTitle": "Passage — Order Confirmation: #B-19084",
      "passageContent": "<article><p>Order Confirmation: #B-19084</p><p>Items:<br>2 × Ergonomic Keyboard — $68 each<br>1 × Wireless Mouse — $42<br>Standard delivery — Free</p><p>Estimated delivery: June 10–12<br>Shipping address: 28 Maple Avenue, Suite 5</p><p>To change or cancel this order, contact customer service within 24 hours of purchase. Returns are accepted within 30 days after delivery, provided that the items are unused and in their original packaging.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_008_q236",
          "qNum": 236,
          "q": "How much do the two keyboards cost in total?",
          "options": [
            "A. $136",
            "B. $68",
            "C. $42",
            "D. $178"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. $136 — Câu hỏi chi tiết cụ thể (ai/ở đâu/nội dung gì) đối chiếu từ khóa trong bài."
        },
        {
          "id": "ocean_p7_008_q237",
          "qNum": 237,
          "q": "What is the delivery charge?",
          "options": [
            "A. There is no charge",
            "B. $42",
            "C. $24",
            "D. $30"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. There is no charge — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_008_q238",
          "qNum": 238,
          "q": "Under what condition may an item be returned?",
          "options": [
            "A. It is unused and in its original packaging",
            "B. It was purchased more than 30 days ago",
            "C. It has been repaired by the customer",
            "D. It was delivered to a business address"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. It is unused and in its original packaging — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_009",
      "part": 7,
      "test": "Open TOEIC Practice · Set 9",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "239-240",
      "docType": "e-mail",
      "instruction": "Questions 239-240 refer to the following e-mail.",
      "passageTitle": "Passage — Monthly Supply Orders",
      "passageContent": "<article><p>From: Olivia Grant<br>To: All Department Assistants<br>Subject: Monthly Supply Orders</p><p>Beginning next month, office supply requests must be submitted through the new purchasing portal. Requests received by the twentieth will be included in that month's order. A short online tutorial is available on the employee website. Please contact Purchasing if your department needs an item that is not listed in the portal.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_009_q239",
          "qNum": 239,
          "q": "What is changing next month?",
          "options": [
            "A. How supply requests are submitted",
            "B. Where employees receive deliveries",
            "C. The price of office furniture",
            "D. The date of the monthly meeting"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. How supply requests are submitted — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_009_q240",
          "qNum": 240,
          "q": "What should an employee do if an item is not listed?",
          "options": [
            "A. Contact the purchasing department",
            "B. Order it from a personal account",
            "C. Wait until the following year",
            "D. Ask the delivery driver"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Contact the purchasing department — Câu hỏi loại trừ (NOT/EXCEPT) — phương án này không đúng hoặc không được đề cập trong bài."
        }
      ]
    },
    {
      "setId": "ocean_p7_010",
      "part": 7,
      "test": "Open TOEIC Practice · Set 10",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "241-242",
      "docType": "business passage",
      "instruction": "Questions 241-242 refer to the following business passage.",
      "passageTitle": "Passage — BrightPath Language Center",
      "passageContent": "<article><p>BrightPath Language Center<br>Summer Business English Intensive</p><p>Improve presentation, negotiation, and e-mail writing skills in four weeks. Classes meet Monday through Thursday from 6:30 to 8:30 P.M. All course materials are included. Register by May 20 to receive a ten percent early-registration discount. A free placement interview is required before the first class.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_010_q241",
          "qNum": 241,
          "q": "How long is the course?",
          "options": [
            "A. Four weeks",
            "B. Four days",
            "C. Two months",
            "D. One year"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Four weeks — Câu hỏi chi tiết mốc thời gian/tần suất được nêu trực tiếp trong văn bản."
        },
        {
          "id": "ocean_p7_010_q242",
          "qNum": 242,
          "q": "How can a student receive a discount?",
          "options": [
            "A. Register by May 20",
            "B. Attend every evening",
            "C. Bring personal materials",
            "D. Skip the placement interview"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Register by May 20 — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_011",
      "part": 7,
      "test": "Open TOEIC Practice · Set 11",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "243-244",
      "docType": "e-mail",
      "instruction": "Questions 243-244 refer to the following e-mail.",
      "passageTitle": "Passage — Revised Return Procedure",
      "passageContent": "<article><p>To: Regional Store Managers<br>From: Elaine Ford, Operations Director<br>Subject: Revised Return Procedure</p><p>Effective immediately, refunds for purchases over $300 require approval from a regional manager. Store employees should continue to process exchanges according to the existing policy. A revised return form has been uploaded to the company intranet. Please destroy any unused copies of the previous form by Friday.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_011_q243",
          "qNum": 243,
          "q": "Which transaction now requires special approval?",
          "options": [
            "A. A refund over $300",
            "B. Every product exchange",
            "C. A purchase made online",
            "D. A return made on Friday"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. A refund over $300 — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_011_q244",
          "qNum": 244,
          "q": "What should employees do by Friday?",
          "options": [
            "A. Discard old return forms",
            "B. Upload customer receipts",
            "C. Change the exchange policy",
            "D. Contact every regional manager"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Discard old return forms — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_012",
      "part": 7,
      "test": "Open TOEIC Practice · Set 12",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "245-246",
      "docType": "business passage",
      "instruction": "Questions 245-246 refer to the following business passage.",
      "passageTitle": "TOEIC Part 7 Passage #12",
      "passageContent": "<article><p>After a six-month renovation, the historic Milton Theater reopened on Saturday. Improvements include wider seats, upgraded sound equipment, and a new ticket counter. Theater director Paul Ingram said that most of the building's original interior design was preserved. The theater will present local productions during the week and touring performances on weekends.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_012_q245",
          "qNum": 245,
          "q": "What happened on Saturday?",
          "options": [
            "A. A theater reopened",
            "B. A director was hired",
            "C. A renovation began",
            "D. A ticket counter closed"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. A theater reopened — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_012_q246",
          "qNum": 246,
          "q": "What was mostly preserved?",
          "options": [
            "A. The original interior design",
            "B. The old sound equipment",
            "C. The previous seating arrangement",
            "D. The weekend schedule"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. The original interior design — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_014",
      "part": 7,
      "test": "Open TOEIC Practice · Set 14",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "249-250",
      "docType": "advertisement",
      "instruction": "Questions 249-250 refer to the following advertisement.",
      "passageTitle": "Passage — Community Technology Day",
      "passageContent": "<article><p>Community Technology Day</p><p>The Westfield Community Center will offer free thirty-minute consultations on Saturday, August 9. Volunteers will help residents set up e-mail accounts, install security updates, and organize digital photographs. Appointments are recommended, but walk-in visitors will be assisted if time permits. Participants should bring their own devices and charging cables.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_014_q249",
          "qNum": 249,
          "q": "What service is being offered?",
          "options": [
            "A. Free technology assistance",
            "B. Discounted computer sales",
            "C. Professional photography",
            "D. A full-day training course"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Free technology assistance — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_014_q250",
          "qNum": 250,
          "q": "What should participants bring?",
          "options": [
            "A. Their devices and charging cables",
            "B. Printed photographs only",
            "C. A membership payment",
            "D. Their own desks"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Their devices and charging cables — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_015",
      "part": 7,
      "test": "Open TOEIC Practice · Set 15",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "251-252",
      "docType": "e-mail",
      "instruction": "Questions 251-252 refer to the following e-mail.",
      "passageTitle": "Passage — Prototype Review",
      "passageContent": "<article><p>From: Victor Chen<br>To: Product Development Team<br>Subject: Prototype Review</p><p>The client has asked us to move Friday's prototype review from the downtown office to its manufacturing facility. The meeting will still begin at 10 A.M., but security registration may take up to twenty minutes. Please arrive by 9:30 and bring a government-issued photo ID. I have attached a map showing the visitor entrance and parking area.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_015_q251",
          "qNum": 251,
          "q": "What has changed about the review?",
          "options": [
            "A. Its location",
            "B. Its starting time",
            "C. Its client",
            "D. Its purpose"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Its location — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_015_q252",
          "qNum": 252,
          "q": "Why should attendees arrive by 9:30?",
          "options": [
            "A. Security registration may take time",
            "B. The meeting begins at 9:30",
            "C. Parking closes at ten",
            "D. They must inspect the prototype alone"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Security registration may take time — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_016",
      "part": 7,
      "test": "Open TOEIC Practice · Set 16",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "253-254",
      "docType": "e-mail",
      "instruction": "Questions 253-254 refer to the following e-mail.",
      "passageTitle": "Passage — Friday Product Demonstration",
      "passageContent": "<article><p>From: Hannah Brooks<br>To: Sales Staff<br>Subject: Friday Product Demonstration</p><p>The product demonstration scheduled for Friday will now begin at 1:30 P.M., thirty minutes later than originally planned. The client requested extra time to tour our warehouse before the presentation. Please update your calendars and arrive in Conference Room 2 by 1:15. Printed handouts will be available at the entrance.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_016_q253",
          "qNum": 253,
          "q": "Why was the demonstration time changed?",
          "options": [
            "A. The client wants to tour the warehouse",
            "B. The conference room is unavailable",
            "C. The presenter has a flight delay",
            "D. The handouts are not ready"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. The client wants to tour the warehouse — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_016_q254",
          "qNum": 254,
          "q": "When should staff arrive?",
          "options": [
            "A. By 1:15 P.M.",
            "B. At 1:30 P.M.",
            "C. Thirty minutes after the presentation",
            "D. Before the warehouse opens"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. By 1:15 P.M. — Câu hỏi chi tiết mốc thời gian/tần suất được nêu trực tiếp trong văn bản."
        }
      ]
    },
    {
      "setId": "ocean_p7_017",
      "part": 7,
      "test": "Open TOEIC Practice · Set 17",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "255-256",
      "docType": "business passage",
      "instruction": "Questions 255-256 refer to the following business passage.",
      "passageTitle": "Passage — Oak Street Bicycle Repair",
      "passageContent": "<article><p>Oak Street Bicycle Repair</p><p>Spring Tune-Up Special — $39<br>Service includes brake adjustment, tire inspection, chain cleaning, and a safety check. Bicycles dropped off before noon are usually ready by 5 P.M. the same day. The offer is valid through April 30 and does not include replacement parts. Appointments are recommended on Saturdays.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_017_q255",
          "qNum": 255,
          "q": "What is included in the special?",
          "options": [
            "A. A safety check",
            "B. New replacement parts",
            "C. A bicycle rental",
            "D. Home delivery"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. A safety check — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_017_q256",
          "qNum": 256,
          "q": "What is recommended on Saturdays?",
          "options": [
            "A. Making an appointment",
            "B. Arriving after five",
            "C. Purchasing replacement parts",
            "D. Using a rental bicycle"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Making an appointment — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_018",
      "part": 7,
      "test": "Open TOEIC Practice · Set 18",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "257-258",
      "docType": "business passage",
      "instruction": "Questions 257-258 refer to the following business passage.",
      "passageTitle": "TOEIC Part 7 Passage #18",
      "passageContent": "<article><p>Meridian Foods has completed the installation of solar panels at its largest distribution center. The system is expected to supply nearly forty percent of the facility's annual electricity needs. The company began the project last year as part of a broader plan to reduce operating costs and greenhouse-gas emissions. Additional installations are being considered for two other locations.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_018_q257",
          "qNum": 257,
          "q": "What has Meridian Foods completed?",
          "options": [
            "A. A solar panel installation",
            "B. The construction of a new factory",
            "C. A product distribution contract",
            "D. An employee transportation program"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. A solar panel installation — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_018_q258",
          "qNum": 258,
          "q": "Why did the company begin the project?",
          "options": [
            "A. To reduce costs and emissions",
            "B. To hire additional workers",
            "C. To increase product prices",
            "D. To replace two facilities"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. To reduce costs and emissions — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_019",
      "part": 7,
      "test": "Open TOEIC Practice · Set 19",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "259-260",
      "docType": "business passage",
      "instruction": "Questions 259-260 refer to the following business passage.",
      "passageTitle": "TOEIC Part 7 Passage #19",
      "passageContent": "<article><p>The Downtown Art Walk will take place on the evening of May 18. More than twenty galleries will remain open until 10 P.M., and a free shuttle will operate between participating locations. Printed maps can be collected at the visitor center beginning at 4 P.M. Some workshops require advance registration, although admission to the galleries is free.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_019_q259",
          "qNum": 259,
          "q": "What transportation will be provided?",
          "options": [
            "A. A free shuttle",
            "B. Discounted train tickets",
            "C. Bicycle rentals",
            "D. Airport buses"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. A free shuttle — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_019_q260",
          "qNum": 260,
          "q": "What may require advance registration?",
          "options": [
            "A. Some workshops",
            "B. Gallery admission",
            "C. The visitor center",
            "D. The printed maps"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Some workshops — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_020",
      "part": 7,
      "test": "Open TOEIC Practice · Set 20",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "261-262",
      "docType": "e-mail",
      "instruction": "Questions 261-262 refer to the following e-mail.",
      "passageTitle": "Passage — Chemical Storage Audit",
      "passageContent": "<article><p>To: Laboratory Personnel<br>From: Safety Office<br>Subject: Chemical Storage Audit</p><p>A safety auditor will inspect all chemical storage cabinets on June 11. Before the inspection, please verify that containers are clearly labeled and that expired materials have been removed. A checklist is attached to this message. Completed checklists should be placed in the blue folder outside Room 214 by June 9.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_020_q261",
          "qNum": 261,
          "q": "What should personnel do with expired materials?",
          "options": [
            "A. Remove them",
            "B. Relabel them",
            "C. Place them outside Room 214",
            "D. Send them to the auditor"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Remove them — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_020_q262",
          "qNum": 262,
          "q": "Where should completed checklists be placed?",
          "options": [
            "A. In a blue folder",
            "B. Inside each cabinet",
            "C. At the building entrance",
            "D. On the auditor's desk"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. In a blue folder — Câu hỏi chi tiết cụ thể (ai/ở đâu/nội dung gì) đối chiếu từ khóa trong bài."
        }
      ]
    },
    {
      "setId": "ocean_p7_021",
      "part": 7,
      "test": "Open TOEIC Practice · Set 21",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "263-264",
      "docType": "order & schedule",
      "instruction": "Questions 263-264 refer to the following order & schedule.",
      "passageTitle": "Passage — Shipping Update — Order 90417",
      "passageContent": "<article><p>Shipping Update — Order 90417</p><p>Your order left our distribution center on Tuesday and is expected to arrive on Friday. A signature will be required at delivery because the package contains electronic equipment valued at more than $500. To authorize delivery to a neighbor or change the delivery date, visit the carrier's website before 8 P.M. on Thursday.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_021_q263",
          "qNum": 263,
          "q": "Why is a signature required?",
          "options": [
            "A. The package contains valuable electronics",
            "B. The order was placed on Tuesday",
            "C. The delivery address is incomplete",
            "D. The customer requested a refund"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. The package contains valuable electronics — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_021_q264",
          "qNum": 264,
          "q": "By when must a delivery change be made?",
          "options": [
            "A. Before 8 P.M. Thursday",
            "B. Before Tuesday morning",
            "C. After the package arrives",
            "D. By Friday evening"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Before 8 P.M. Thursday — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_022",
      "part": 7,
      "test": "Open TOEIC Practice · Set 22",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "265-266",
      "docType": "business passage",
      "instruction": "Questions 265-266 refer to the following business passage.",
      "passageTitle": "Passage — Facilities Scheduling Assistant",
      "passageContent": "<article><p>Facilities Scheduling Assistant</p><p>Riverton University seeks an assistant to coordinate classroom reservations and maintain event calendars. The position requires excellent organizational skills and familiarity with spreadsheet software. Previous experience in an educational institution is preferred. The selected candidate will work from 8 A.M. to 4 P.M., Monday through Friday. Applications must include a résumé and a cover letter.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_022_q265",
          "qNum": 265,
          "q": "What is one responsibility of the position?",
          "options": [
            "A. Coordinating room reservations",
            "B. Teaching spreadsheet courses",
            "C. Repairing classroom equipment",
            "D. Hiring university professors"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Coordinating room reservations — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_022_q266",
          "qNum": 266,
          "q": "What experience is preferred?",
          "options": [
            "A. Work at an educational institution",
            "B. Professional teaching certification",
            "C. Building maintenance experience",
            "D. Weekend customer service"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Work at an educational institution — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_024",
      "part": 7,
      "test": "Open TOEIC Practice · Set 24",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "269-270",
      "docType": "e-mail",
      "instruction": "Questions 269-270 refer to the following e-mail.",
      "passageTitle": "Passage — Printer Replacement",
      "passageContent": "<article><p>From: Daniel Reed<br>To: Office Staff<br>Subject: Printer Replacement</p><p>The color printer beside Meeting Room A will be replaced on Wednesday morning. Please send any urgent color print jobs to the second-floor copy center before Tuesday at 5 P.M. The new printer should be ready for use by Wednesday afternoon. Instructions for connecting to it will be posted on the employee portal.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_024_q269",
          "qNum": 269,
          "q": "What will happen on Wednesday morning?",
          "options": [
            "A. A printer will be replaced",
            "B. A copy center will close",
            "C. A meeting room will be painted",
            "D. A portal will be redesigned"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. A printer will be replaced — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_024_q270",
          "qNum": 270,
          "q": "Where should urgent jobs be sent?",
          "options": [
            "A. To the second-floor copy center",
            "B. To Meeting Room A",
            "C. To an outside printing company",
            "D. To the employee portal"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. To the second-floor copy center — Câu hỏi chi tiết cụ thể (ai/ở đâu/nội dung gì) đối chiếu từ khóa trong bài."
        }
      ]
    },
    {
      "setId": "ocean_p7_025",
      "part": 7,
      "test": "Open TOEIC Practice · Set 25",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "271-272",
      "docType": "business passage",
      "instruction": "Questions 271-272 refer to the following business passage.",
      "passageTitle": "Passage — Seaside Cooking Studio",
      "passageContent": "<article><p>Seaside Cooking Studio</p><p>Weekend Pasta Workshop<br>Saturday, 2–5 P.M.</p><p>Learn to prepare fresh pasta dough, three sauces, and a seasonal salad. All ingredients and equipment are included in the $75 fee. Participants should wear closed-toe shoes and arrive fifteen minutes early. Register with a friend and each person receives a $10 discount.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_025_q271",
          "qNum": 271,
          "q": "What is included in the fee?",
          "options": [
            "A. Ingredients and equipment",
            "B. Transportation to the studio",
            "C. A restaurant meal",
            "D. Closed-toe shoes"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Ingredients and equipment — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_025_q272",
          "qNum": 272,
          "q": "How can participants receive a discount?",
          "options": [
            "A. Register with a friend",
            "B. Arrive after two o'clock",
            "C. Bring their own equipment",
            "D. Attend on Sunday"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Register with a friend — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_026",
      "part": 7,
      "test": "Open TOEIC Practice · Set 26",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "273-274",
      "docType": "business passage",
      "instruction": "Questions 273-274 refer to the following business passage.",
      "passageTitle": "TOEIC Part 7 Passage #26",
      "passageContent": "<article><p>Westbridge Logistics has opened a temperature-controlled warehouse near the Port of Kaohsiung. The facility is designed for food and medical products that require stable storage conditions. It includes real-time monitoring systems and backup power generators. According to the company, the warehouse will reduce delivery time for customers in southern Taiwan.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_026_q273",
          "qNum": 273,
          "q": "What type of products is the warehouse designed for?",
          "options": [
            "A. Products requiring stable temperatures",
            "B. Large construction equipment",
            "C. Printed office supplies",
            "D. Used automobiles"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Products requiring stable temperatures — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_026_q274",
          "qNum": 274,
          "q": "What benefit does the company expect?",
          "options": [
            "A. Shorter delivery times",
            "B. Lower employee salaries",
            "C. Fewer monitoring systems",
            "D. Longer port inspections"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Shorter delivery times — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_027",
      "part": 7,
      "test": "Open TOEIC Practice · Set 27",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "275-276",
      "docType": "e-mail",
      "instruction": "Questions 275-276 refer to the following e-mail.",
      "passageTitle": "Passage — Updated Complaint Form",
      "passageContent": "<article><p>To: All Branch Managers<br>From: Customer Relations<br>Subject: Updated Complaint Form</p><p>An updated customer complaint form is now available on the company intranet. Beginning Monday, please use the new form for all service-related complaints. The form includes an additional section for recording follow-up actions. Existing paper copies should be recycled by the end of this week.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_027_q275",
          "qNum": 275,
          "q": "What is new about the form?",
          "options": [
            "A. It has a section for follow-up actions",
            "B. It can be used only on Friday",
            "C. It no longer records service complaints",
            "D. It must be mailed to customers"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. It has a section for follow-up actions — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_027_q276",
          "qNum": 276,
          "q": "What should happen to old paper copies?",
          "options": [
            "A. They should be recycled",
            "B. They should be sent to customers",
            "C. They should be stored for one year",
            "D. They should be signed by managers"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. They should be recycled — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_028",
      "part": 7,
      "test": "Open TOEIC Practice · Set 28",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "277-278",
      "docType": "advertisement",
      "instruction": "Questions 277-278 refer to the following advertisement.",
      "passageTitle": "Passage — Career Skills Webinar Series",
      "passageContent": "<article><p>Career Skills Webinar Series</p><p>July 8 — Writing Effective Résumés<br>July 15 — Preparing for Video Interviews<br>July 22 — Negotiating a Job Offer</p><p>Each live webinar begins at 7 P.M. and lasts approximately seventy-five minutes. Registration is free, but participants must sign up separately for each session. Recordings will be available to registered participants for seven days after each webinar.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_028_q277",
          "qNum": 277,
          "q": "Which topic will be covered on July 15?",
          "options": [
            "A. Video interview preparation",
            "B. Résumé writing",
            "C. Job offer negotiation",
            "D. Workplace safety"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Video interview preparation — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_028_q278",
          "qNum": 278,
          "q": "Who can view a recording?",
          "options": [
            "A. Registered participants",
            "B. Anyone visiting the website",
            "C. Only the webinar presenter",
            "D. Employees of one company"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Registered participants — Câu hỏi chi tiết cụ thể (ai/ở đâu/nội dung gì) đối chiếu từ khóa trong bài."
        }
      ]
    },
    {
      "setId": "ocean_p7_029",
      "part": 7,
      "test": "Open TOEIC Practice · Set 29",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "279-280",
      "docType": "business passage",
      "instruction": "Questions 279-280 refer to the following business passage.",
      "passageTitle": "Passage — Reservation Confirmation",
      "passageContent": "<article><p>Reservation Confirmation</p><p>Restaurant: Maple &amp; Stone<br>Date: Friday, October 10<br>Time: 7:30 P.M.<br>Party size: 6<br>Reservation name: C. Wang</p><p>Your table will be held for fifteen minutes after the reservation time. To change the number of guests, please call no later than noon on the day of the reservation. A private parking lot is available behind the restaurant.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_029_q279",
          "qNum": 279,
          "q": "How long will the table be held?",
          "options": [
            "A. Fifteen minutes",
            "B. Until noon",
            "C. Six hours",
            "D. All evening"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Fifteen minutes — Câu hỏi chi tiết mốc thời gian/tần suất được nêu trực tiếp trong văn bản."
        },
        {
          "id": "ocean_p7_029_q280",
          "qNum": 280,
          "q": "By when should a guest-count change be requested?",
          "options": [
            "A. By noon that day",
            "B. After 7:30 P.M.",
            "C. Fifteen minutes after arrival",
            "D. The previous week"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. By noon that day — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_032",
      "part": 7,
      "test": "Open TOEIC Practice · Set 32",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "287-288",
      "docType": "public notice",
      "instruction": "Questions 287-288 refer to the following public notice.",
      "passageTitle": "Passage — RIVERFRONT EXHIBITION CENTER",
      "passageContent": "<article><p>RIVERFRONT EXHIBITION CENTER<br>DELIVERY ACCESS NOTICE</p><p>Delivery vehicles may enter Gate 4 only during their reserved thirty-minute time slot. Drivers must first check in at the access desk, which opens at 8:15 A.M., and show both a photo ID and the delivery reference number. Vehicles arriving more than fifteen minutes after their reserved time may be directed to the public waiting area. Safety vests are required inside the loading bay.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_032_q287",
          "qNum": 287,
          "q": "What must drivers do before entering the loading bay?",
          "options": [
            "A. Check in at the access desk",
            "B. Pay a parking charge",
            "C. Call the exhibition organizer",
            "D. Unload in the public waiting area"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Check in at the access desk — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_032_q288",
          "qNum": 288,
          "q": "A driver has an 8:30 A.M. reservation. What is indicated about the driver's arrival at 8:20 A.M.?",
          "options": [
            "A. The driver can check in before the reserved time",
            "B. The driver must wait until the next day",
            "C. The driver is already considered late",
            "D. The driver may enter without identification"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. The driver can check in before the reserved time — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_034",
      "part": 7,
      "test": "Open TOEIC Practice · Set 34",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "293-294",
      "docType": "business passage",
      "instruction": "Questions 293-294 refer to the following business passage.",
      "passageTitle": "Passage — METROLINK COMMUTER PASS UPDATE",
      "passageContent": "<article><h4>METROLINK COMMUTER PASS UPDATE</h4><p>Beginning September 1, the combined commuter pass will be accepted on city buses and regional trains. Current pass holders do not need a replacement card, but monthly passes must be renewed by August 28 to remain active on the first day of the new program. Airport express services and reserved-seat trains are not included. Employers enrolled in the transit-benefit program will receive updated payroll instructions separately.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_034_q293",
          "qNum": 293,
          "q": "What are current pass holders advised to do?",
          "options": [
            "A. Renew by August 28",
            "B. Request a replacement card",
            "C. Reserve a seat on every train",
            "D. Contact their employer before each trip"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Renew by August 28 — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_034_q294",
          "qNum": 294,
          "q": "Which service is NOT covered by the combined pass?",
          "options": [
            "A. The airport express",
            "B. A city bus",
            "C. A regional train",
            "D. A regular local route"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. The airport express — Câu hỏi loại trừ (NOT/EXCEPT) — phương án này không đúng hoặc không được đề cập trong bài."
        }
      ]
    },
    {
      "setId": "ocean_p7_035",
      "part": 7,
      "test": "Open TOEIC Practice · Set 35",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "295-296",
      "docType": "public notice",
      "instruction": "Questions 295-296 refer to the following public notice.",
      "passageTitle": "Passage — NOTICE",
      "passageContent": "<article><p>NOTICE<br>The staff entrance near the cafeteria will reopen on Monday after weekend flooring repairs are completed. Until then, employees should use the south entrance and allow extra time for security screening. Temporary signs have been placed along the walkway to direct visitors and staff members. Please contact Facilities if any signs are missing or difficult to see.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_035_q295",
          "qNum": 295,
          "q": "What will happen on Monday?",
          "options": [
            "A. A staff entrance will reopen",
            "B. The cafeteria will close permanently",
            "C. Parking permits will be mailed",
            "D. A training workshop will be canceled"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. A staff entrance will reopen — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_035_q296",
          "qNum": 296,
          "q": "Why should employees allow extra time?",
          "options": [
            "A. They must use a different entrance",
            "B. They need to attend a meeting",
            "C. They will receive new badges",
            "D. They have to move cafeteria furniture"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. They must use a different entrance — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_037",
      "part": 7,
      "test": "Open TOEIC Practice · Set 37",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "301-304",
      "docType": "public notice",
      "instruction": "Questions 301-304 refer to the following public notice.",
      "passageTitle": "Passage — Cafeteria Badge Payments",
      "passageContent": "<article><p>NOTICE<br>Beginning August 1, the cafeteria will accept employee badge payments only. Cash payments will no longer be processed at the register. Employees who want to set a weekly spending limit may do so through the employee portal.</p><p>E-MAIL<br>From: Human Resources<br>To: All Staff<br>Subject: Cafeteria Badge Payments</p><p>The new payment system is intended to shorten lines during lunch hours. If your badge does not work at the cafeteria register, please visit Human Resources before 11 A.M. so that the issue can be fixed before the lunch rush. Contractors and visitors may still purchase meal vouchers at the reception desk.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_037_q301",
          "qNum": 301,
          "q": "What is being announced?",
          "options": [
            "A. A change to the cafeteria payment system",
            "B. A new employee fitness class",
            "C. A holiday office closure",
            "D. A renovation of parking spaces"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. A change to the cafeteria payment system — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_037_q302",
          "qNum": 302,
          "q": "What can employees set through the employee portal?",
          "options": [
            "A. A weekly spending limit",
            "B. A lunch reservation",
            "C. A visitor badge",
            "D. A cafeteria menu"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. A weekly spending limit — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_037_q303",
          "qNum": 303,
          "q": "Why should employees visit Human Resources before 11 A.M.?",
          "options": [
            "A. To fix badge problems before lunch",
            "B. To pick up cash refunds",
            "C. To reserve visitor vouchers",
            "D. To attend a staff meeting"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. To fix badge problems before lunch — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_037_q304",
          "qNum": 304,
          "q": "What can visitors do at the reception desk?",
          "options": [
            "A. Purchase meal vouchers",
            "B. Activate employee badges",
            "C. Set weekly limits",
            "D. Process cash refunds"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Purchase meal vouchers — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_042",
      "part": 7,
      "test": "Open TOEIC Practice · Set 42",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "325-326",
      "docType": "business passage",
      "instruction": "Questions 325-326 refer to the following business passage.",
      "passageTitle": "Passage — NORTHLINE EQUIPMENT REPAIR",
      "passageContent": "<article><p>NORTHLINE EQUIPMENT REPAIR<br>ESTIMATE #Q-184</p><p>Inspection fee: $45<br>Replacement sensor: $120<br>Labor: $80</p><p>If the repair is approved within seven calendar days, the inspection fee will be credited toward the final bill. The sensor is not currently in stock and is expected to arrive within three business days. Work will begin after both approval and part delivery are confirmed.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_042_q325",
          "qNum": 325,
          "q": "Under what condition will the customer receive a $45 credit?",
          "options": [
            "A. The repair is approved within seven days",
            "B. The sensor arrives late",
            "C. Labor takes more than three days",
            "D. The estimate is paid in cash"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. The repair is approved within seven days — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_042_q326",
          "qNum": 326,
          "q": "Why will the repair not begin immediately?",
          "options": [
            "A. A required part is unavailable",
            "B. The inspection has been canceled",
            "C. The customer rejected the estimate",
            "D. The labor charge has not been calculated"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. A required part is unavailable — Câu hỏi loại trừ (NOT/EXCEPT) — phương án này không đúng hoặc không được đề cập trong bài."
        }
      ]
    },
    {
      "setId": "ocean_p7_044",
      "part": 7,
      "test": "Open TOEIC Practice · Set 44",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "331-332",
      "docType": "public notice",
      "instruction": "Questions 331-332 refer to the following public notice.",
      "passageTitle": "Passage — Announcement",
      "passageContent": "<article><p>Announcement</p><p>Linton Manufacturing will test smart factory monitoring software on Line 4 from September 3 to September 30. The software collects machine-temperature data and sends alerts when equipment may require maintenance. During the trial, operators should continue using the existing inspection checklist. A feedback meeting will be held on October 2 to decide whether the system should be expanded to other production lines.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_044_q331",
          "qNum": 331,
          "q": "What is being announced?",
          "options": [
            "A. A trial of smart factory software",
            "B. A new employee shuttle route",
            "C. A change in cafeteria hours",
            "D. A discount on office furniture"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. A trial of smart factory software — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_044_q332",
          "qNum": 332,
          "q": "What should operators continue to use during the trial?",
          "options": [
            "A. The existing inspection checklist",
            "B. A new cafeteria form",
            "C. A paper visitor badge",
            "D. The employee shuttle schedule"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. The existing inspection checklist — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_046",
      "part": 7,
      "test": "Open TOEIC Practice · Set 46",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "337-338",
      "docType": "article",
      "instruction": "Questions 337-338 refer to the following article.",
      "passageTitle": "Passage — DATA REPORTING WORKSHOPS",
      "passageContent": "<article><h4>DATA REPORTING WORKSHOPS</h4><p>Foundation Dashboard Skills<br>Tuesday, 9:00 A.M.-11:00 A.M.</p><p>Advanced Forecast Design<br>Tuesday, 1:30 P.M.-4:00 P.M.</p><p>Employees may register for either workshop, but Advanced Forecast Design requires completion of the foundation workshop or equivalent training. Participants should bring a company laptop with the current analytics software installed. Registration closes at noon on Monday.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_046_q337",
          "qNum": 337,
          "q": "Who may register for the afternoon workshop?",
          "options": [
            "A. An employee with equivalent prior training",
            "B. Any visitor with a personal tablet",
            "C. Only employees who attend on Monday",
            "D. A participant without analytics software"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. An employee with equivalent prior training — Câu hỏi chi tiết cụ thể (ai/ở đâu/nội dung gì) đối chiếu từ khóa trong bài."
        },
        {
          "id": "ocean_p7_046_q338",
          "qNum": 338,
          "q": "What should participants do before attending?",
          "options": [
            "A. Install the current analytics software",
            "B. Submit a forecast by Tuesday morning",
            "C. Borrow a laptop from the instructor",
            "D. Complete registration on Tuesday afternoon"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Install the current analytics software — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_049",
      "part": 7,
      "test": "Open TOEIC Practice · Set 49",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "349-350",
      "docType": "business passage",
      "instruction": "Questions 349-350 refer to the following business passage.",
      "passageTitle": "Passage — BRIGHTDESK BUSINESS RETURNS",
      "passageContent": "<article><h4>BRIGHTDESK BUSINESS RETURNS</h4><p>Unopened standard products may be returned within fourteen days of delivery. Before shipping a return, customers must request a return authorization number through the business portal. Custom-printed products and assembled furniture are not returnable unless they arrived damaged. Approved refunds are issued to the original payment method after warehouse inspection.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_049_q349",
          "qNum": 349,
          "q": "Which item can normally be returned?",
          "options": [
            "A. An unopened standard product delivered ten days ago",
            "B. An undamaged custom-printed sign",
            "C. An assembled desk with no defect",
            "D. A standard product delivered one month ago"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. An unopened standard product delivered ten days ago — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_049_q350",
          "qNum": 350,
          "q": "What must a customer obtain before sending a return?",
          "options": [
            "A. A return authorization number",
            "B. A warehouse inspection report",
            "C. A new payment method",
            "D. An assembly certificate"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. A return authorization number — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_050",
      "part": 7,
      "test": "Open TOEIC Practice · Set 50",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "351-354",
      "docType": "e-mail",
      "instruction": "Questions 351-354 refer to the following e-mail.",
      "passageTitle": "Passage — Leadership Seminar Room Update",
      "passageContent": "<article><p>Subject: Leadership Seminar Room Update</p><p>Dear Participants,</p><p>Monday's leadership seminar has been moved from Conference Room B to the Lakeside Training Suite. The original room is being repainted and will not be available until Wednesday. The seminar will still begin at 9 A.M., and the agenda has not changed. Please arrive ten minutes early so that staff can check your registration and distribute the digital workbook access codes.</p><p>Regards,<br>Naomi Patel<br>Training Coordinator</p></article>",
      "questions": [
        {
          "id": "ocean_p7_050_q351",
          "qNum": 351,
          "q": "What is the purpose of the e-mail?",
          "options": [
            "A. To announce a room change",
            "B. To request a catering refund",
            "C. To introduce a new employee",
            "D. To confirm a software license"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. To announce a room change — Câu hỏi mục đích/ý chính — kiểm tra phần tiêu đề (Subject) và đoạn mở đầu."
        },
        {
          "id": "ocean_p7_050_q352",
          "qNum": 352,
          "q": "Why was the seminar moved?",
          "options": [
            "A. The original room is being painted",
            "B. More participants registered than expected",
            "C. The speaker changed the agenda",
            "D. The projector was stolen"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. The original room is being painted — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_050_q353",
          "qNum": 353,
          "q": "What will participants receive?",
          "options": [
            "A. Access codes for a digital workbook",
            "B. A refund for registration fees",
            "C. Printed hotel vouchers",
            "D. A revised parking permit"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Access codes for a digital workbook — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_050_q354",
          "qNum": 354,
          "q": "What is suggested about the agenda?",
          "options": [
            "A. It remains the same",
            "B. It was sent by mistake",
            "C. It includes a new lunch event",
            "D. It must be approved by Wednesday"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. It remains the same — Câu hỏi suy luận — dựa vào dữ kiện liên kết giữa các câu/đoạn trong bài."
        }
      ]
    },
    {
      "setId": "ocean_p7_053",
      "part": 7,
      "test": "Open TOEIC Practice · Set 53",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "363-366",
      "docType": "e-mail",
      "instruction": "Questions 363-366 refer to the following e-mail.",
      "passageTitle": "Passage — Business Travel Reimbursements",
      "passageContent": "<article><p>Memo</p><p>To: All Employees<br>From: Accounting Department<br>Subject: Business Travel Reimbursements</p><p>Beginning August 1, employees must submit travel reimbursement requests through the expense portal rather than by e-mail. Receipts should be uploaded as PDF files, and each request must include the project code associated with the trip. Requests missing a project code will be returned for correction. Approved reimbursements will be deposited within five business days.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_053_q363",
          "qNum": 363,
          "q": "What is the main purpose of the memo?",
          "options": [
            "A. To explain a new reimbursement procedure",
            "B. To advertise a travel agency",
            "C. To announce a company merger",
            "D. To request updated resumes"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. To explain a new reimbursement procedure — Câu hỏi mục đích/ý chính — kiểm tra phần tiêu đề (Subject) và đoạn mở đầu."
        },
        {
          "id": "ocean_p7_053_q364",
          "qNum": 364,
          "q": "How should receipts be submitted?",
          "options": [
            "A. As PDF files",
            "B. As printed originals only",
            "C. By fax to a manager",
            "D. Through a travel agency"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. As PDF files — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_053_q365",
          "qNum": 365,
          "q": "What will happen if a request does not include a project code?",
          "options": [
            "A. It will be sent back for correction",
            "B. It will be approved automatically",
            "C. It will be paid in cash",
            "D. It will be forwarded to a travel agency"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. It will be sent back for correction — Câu hỏi loại trừ (NOT/EXCEPT) — phương án này không đúng hoặc không được đề cập trong bài."
        },
        {
          "id": "ocean_p7_053_q366",
          "qNum": 366,
          "q": "When will approved reimbursements be deposited?",
          "options": [
            "A. Within five business days",
            "B. At the end of the year",
            "C. Before August 1",
            "D. Immediately after e-mail submission"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Within five business days — Câu hỏi chi tiết mốc thời gian/tần suất được nêu trực tiếp trong văn bản."
        }
      ]
    },
    {
      "setId": "ocean_p7_054",
      "part": 7,
      "test": "Open TOEIC Practice · Set 54",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "367-370",
      "docType": "public notice",
      "instruction": "Questions 367-370 refer to the following public notice.",
      "passageTitle": "Passage — Staff Notice",
      "passageContent": "<article><p>Staff Notice</p><p>Beginning March 4, all employees who reserve shared workstations must confirm their bookings by 8:30 A.M. on the day of use. Workstations that are not confirmed by that time will be released to employees on the waiting list. This policy was introduced after several departments reported that desks remained unused even though they had been reserved. Employees who often travel to client sites may still reserve desks up to two weeks in advance, but they should cancel unnecessary bookings as early as possible.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_054_q367",
          "qNum": 367,
          "q": "What is the notice mainly about?",
          "options": [
            "A. A revised workstation reservation rule",
            "B. A new client travel reimbursement form",
            "C. A change in office cleaning hours",
            "D. A plan to close several departments"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. A revised workstation reservation rule — Câu hỏi mục đích/ý chính — kiểm tra phần tiêu đề (Subject) và đoạn mở đầu."
        },
        {
          "id": "ocean_p7_054_q368",
          "qNum": 368,
          "q": "According to the notice, what happens if a booking is not confirmed by 8:30 A.M.?",
          "options": [
            "A. It is released to someone on a waiting list",
            "B. It is charged to the employee's department",
            "C. It is automatically extended for two weeks",
            "D. It is moved to a client site"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. It is released to someone on a waiting list — Câu hỏi loại trừ (NOT/EXCEPT) — phương án này không đúng hoặc không được đề cập trong bài."
        },
        {
          "id": "ocean_p7_054_q369",
          "qNum": 369,
          "q": "Why was the policy introduced?",
          "options": [
            "A. Reserved desks were sometimes left unused",
            "B. Employees requested larger computer monitors",
            "C. Several client visits were canceled",
            "D. The company reduced its travel budget"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Reserved desks were sometimes left unused — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_054_q370",
          "qNum": 370,
          "q": "What are employees who travel often asked to do?",
          "options": [
            "A. Cancel bookings they do not need",
            "B. Reserve desks only on the day of use",
            "C. Use the waiting list every morning",
            "D. Submit travel receipts before booking"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Cancel bookings they do not need — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_055",
      "part": 7,
      "test": "Open TOEIC Practice · Set 55",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "371-374",
      "docType": "order & schedule",
      "instruction": "Questions 371-374 refer to the following order & schedule.",
      "passageTitle": "Passage — Dear Mr. Novak,",
      "passageContent": "<article><p>Dear Mr. Novak,</p><p>Thank you for asking about the delay in your equipment order. Our shipping team has confirmed that the barcode scanner and charging stand left our warehouse on Tuesday. However, the protective cases were held for an additional quality check because a supplier reported a packaging issue. Rather than sending a partial shipment, we will combine all three items and upgrade the delivery service at no extra cost. You will receive a new tracking number as soon as the cases pass inspection.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_055_q371",
          "qNum": 371,
          "q": "Why is the company writing to Mr. Novak?",
          "options": [
            "A. To explain why an order has been delayed",
            "B. To reject a request for a refund",
            "C. To advertise a new barcode scanner",
            "D. To schedule an installation appointment"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. To explain why an order has been delayed — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_055_q372",
          "qNum": 372,
          "q": "Which item required an additional quality check?",
          "options": [
            "A. Protective cases",
            "B. Charging stands",
            "C. Barcode scanners",
            "D. Warehouse shelves"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Protective cases — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_055_q373",
          "qNum": 373,
          "q": "What has the company decided NOT to do?",
          "options": [
            "A. Send only part of the order first",
            "B. Upgrade the delivery service",
            "C. Provide a new tracking number",
            "D. Wait for the cases to pass inspection"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Send only part of the order first — Câu hỏi loại trừ (NOT/EXCEPT) — phương án này không đúng hoặc không được đề cập trong bài."
        },
        {
          "id": "ocean_p7_055_q374",
          "qNum": 374,
          "q": "What will Mr. Novak receive later?",
          "options": [
            "A. A new tracking number",
            "B. A refund receipt",
            "C. A supplier's address",
            "D. A replacement scanner manual"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. A new tracking number — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_056",
      "part": 7,
      "test": "Open TOEIC Practice · Set 56",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "375-378",
      "docType": "business passage",
      "instruction": "Questions 375-378 refer to the following business passage.",
      "passageTitle": "Passage — Invitation",
      "passageContent": "<article><p>Invitation</p><p>The City Business Alliance invites local store owners to attend a breakfast forum on April 9. The forum will focus on how small businesses can use customer data responsibly while improving online services. A privacy consultant will explain new consent requirements, and two retailers will describe how they redesigned loyalty programs after receiving customer feedback. Attendance is free, but seating is limited to one representative per business. Participants will receive a worksheet for reviewing their own data-collection practices.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_056_q375",
          "qNum": 375,
          "q": "Who is the forum intended for?",
          "options": [
            "A. Local store owners",
            "B. Privacy consultants only",
            "C. City government inspectors",
            "D. Online service customers"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Local store owners — Câu hỏi chi tiết cụ thể (ai/ở đâu/nội dung gì) đối chiếu từ khóa trong bài."
        },
        {
          "id": "ocean_p7_056_q376",
          "qNum": 376,
          "q": "What topic will be discussed at the forum?",
          "options": [
            "A. Responsible use of customer data",
            "B. Restaurant kitchen design",
            "C. Airport transportation",
            "D. Hiring seasonal employees"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Responsible use of customer data — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_056_q377",
          "qNum": 377,
          "q": "What did the two retailers do?",
          "options": [
            "A. Redesigned loyalty programs",
            "B. Opened new breakfast cafes",
            "C. Collected inspection fees",
            "D. Canceled customer accounts"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Redesigned loyalty programs — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_056_q378",
          "qNum": 378,
          "q": "What limitation is mentioned?",
          "options": [
            "A. Only one representative may attend per business",
            "B. The event is open only to alliance members",
            "C. Participants must bring printed receipts",
            "D. Registration costs increase after April 9"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Only one representative may attend per business — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_057",
      "part": 7,
      "test": "Open TOEIC Practice · Set 57",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "379-382",
      "docType": "order & schedule",
      "instruction": "Questions 379-382 refer to the following order & schedule.",
      "passageTitle": "Passage — Process Update",
      "passageContent": "<article><p>Process Update</p><p>The accounting department has changed the way project expenses are reviewed. Previously, supervisors approved receipts first and then sent them to accounting. Under the new procedure, employees upload receipts directly to the expense portal, where the system checks whether each receipt includes a project code, date, and vendor name. Supervisors will review only requests that pass this first check. The change should reduce the number of incomplete requests returned at the end of each month.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_057_q379",
          "qNum": 379,
          "q": "What has changed?",
          "options": [
            "A. The order in which expense requests are reviewed",
            "B. The location of the accounting office",
            "C. The amount employees may spend on travel",
            "D. The deadline for monthly payroll deposits"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. The order in which expense requests are reviewed — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_057_q380",
          "qNum": 380,
          "q": "What does the system check for?",
          "options": [
            "A. A project code, date, and vendor name",
            "B. A supervisor's travel schedule",
            "C. A customer's phone number",
            "D. A department's seating chart"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. A project code, date, and vendor name — Câu hỏi chi tiết cụ thể (ai/ở đâu/nội dung gì) đối chiếu từ khóa trong bài."
        },
        {
          "id": "ocean_p7_057_q381",
          "qNum": 381,
          "q": "Which requests will supervisors review?",
          "options": [
            "A. Requests that pass the first system check",
            "B. Requests with missing vendor names",
            "C. Requests submitted by accounting staff",
            "D. Requests returned at the end of the month"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Requests that pass the first system check — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_057_q382",
          "qNum": 382,
          "q": "What is the expected benefit of the change?",
          "options": [
            "A. Fewer incomplete requests will be returned",
            "B. Employees will stop using project codes",
            "C. Vendors will approve receipts faster",
            "D. Accounting will no longer review expenses"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Fewer incomplete requests will be returned — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_058",
      "part": 7,
      "test": "Open TOEIC Practice · Set 58",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "383-386",
      "docType": "public notice",
      "instruction": "Questions 383-386 refer to the following public notice.",
      "passageTitle": "Passage — Product Notice",
      "passageContent": "<article><p>Product Notice</p><p>Customers who purchased the LX-40 smart thermostat before January 15 may request a free software update. The update improves the device's ability to adjust room temperature when windows are opened for short periods. It does not change the thermostat's display or mobile-app layout. To receive the update, customers must enter the serial number from the back of the device on our support page. Installations usually begin within twenty-four hours after the request is submitted.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_058_q383",
          "qNum": 383,
          "q": "Who is eligible for the free update?",
          "options": [
            "A. Customers who bought the thermostat before January 15",
            "B. Customers who replaced windows this year",
            "C. Anyone who downloads the mobile app",
            "D. Only customers with a damaged display"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Customers who bought the thermostat before January 15 — Câu hỏi chi tiết cụ thể (ai/ở đâu/nội dung gì) đối chiếu từ khóa trong bài."
        },
        {
          "id": "ocean_p7_058_q384",
          "qNum": 384,
          "q": "What does the update improve?",
          "options": [
            "A. Temperature adjustment when windows are opened briefly",
            "B. The design of the mobile-app layout",
            "C. The color of the thermostat display",
            "D. The device's warranty period"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Temperature adjustment when windows are opened briefly — Câu hỏi chi tiết cụ thể (ai/ở đâu/nội dung gì) đối chiếu từ khóa trong bài."
        },
        {
          "id": "ocean_p7_058_q385",
          "qNum": 385,
          "q": "What is NOT changed by the update?",
          "options": [
            "A. The mobile-app layout",
            "B. The temperature adjustment function",
            "C. The support page",
            "D. The installation start time"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. The mobile-app layout — Câu hỏi loại trừ (NOT/EXCEPT) — phương án này không đúng hoặc không được đề cập trong bài."
        },
        {
          "id": "ocean_p7_058_q386",
          "qNum": 386,
          "q": "What must customers provide?",
          "options": [
            "A. The device's serial number",
            "B. A photograph of a window",
            "C. A printed sales brochure",
            "D. A technician's password"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. The device's serial number — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_059",
      "part": 7,
      "test": "Open TOEIC Practice · Set 59",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "387-390",
      "docType": "order & schedule",
      "instruction": "Questions 387-390 refer to the following order & schedule.",
      "passageTitle": "Passage — Research Summary",
      "passageContent": "<article><p>Research Summary</p><p>The operations team reviewed three months of warehouse data to understand why evening orders were more likely to ship late. The team found that most delays occurred after 7 P.M., when fewer staff members were assigned to packaging. Adding two scanners did not significantly reduce delays because workers still had to wait for shipping labels. The team recommends moving one label printer closer to the packing area and testing the change for two weeks before hiring additional staff.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_059_q387",
          "qNum": 387,
          "q": "What issue did the team study?",
          "options": [
            "A. Late shipments for evening orders",
            "B. Employee attendance at safety training",
            "C. Customer complaints about product color",
            "D. Monthly rent for warehouse space"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Late shipments for evening orders — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_059_q388",
          "qNum": 388,
          "q": "When did most delays occur?",
          "options": [
            "A. After 7 P.M.",
            "B. Before the warehouse opened",
            "C. During lunch breaks",
            "D. At the beginning of each month"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. After 7 P.M. — Câu hỏi chi tiết mốc thời gian/tần suất được nêu trực tiếp trong văn bản."
        },
        {
          "id": "ocean_p7_059_q389",
          "qNum": 389,
          "q": "Why did adding scanners not solve the problem?",
          "options": [
            "A. Workers still waited for shipping labels",
            "B. The scanners were too expensive",
            "C. Customers used the wrong order form",
            "D. The packaging area was closed"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Workers still waited for shipping labels — Câu hỏi loại trừ (NOT/EXCEPT) — phương án này không đúng hoặc không được đề cập trong bài."
        },
        {
          "id": "ocean_p7_059_q390",
          "qNum": 390,
          "q": "What does the team recommend doing first?",
          "options": [
            "A. Testing a printer relocation",
            "B. Hiring a full evening crew",
            "C. Changing the warehouse address",
            "D. Canceling evening orders"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Testing a printer relocation — Câu hỏi chi tiết cụ thể (ai/ở đâu/nội dung gì) đối chiếu từ khóa trong bài."
        }
      ]
    },
    {
      "setId": "ocean_p7_060",
      "part": 7,
      "test": "Open TOEIC Practice · Set 60",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "391-394",
      "docType": "public notice",
      "instruction": "Questions 391-394 refer to the following public notice.",
      "passageTitle": "Passage — Course Announcement",
      "passageContent": "<article><p>Course Announcement</p><p>Participants in next month's public-speaking course should complete the online questionnaire by June 3. The instructor will use the responses to divide participants into groups with similar goals. Those who want extra practice with visual aids should bring a short slide deck to the first session. The course office will provide laptops and projectors, but participants must bring their own adapters if their computers require them. A final practice presentation will be recorded for private review only.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_060_q391",
          "qNum": 391,
          "q": "Why should participants complete the questionnaire?",
          "options": [
            "A. To help the instructor form groups",
            "B. To request a refund for the course",
            "C. To reserve projectors for the office",
            "D. To choose the date of the final session"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. To help the instructor form groups — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_060_q392",
          "qNum": 392,
          "q": "Who should bring a short slide deck?",
          "options": [
            "A. Participants wanting extra practice with visual aids",
            "B. Everyone using office laptops",
            "C. Only instructors recording presentations",
            "D. People who missed the first session"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Participants wanting extra practice with visual aids — Câu hỏi chi tiết cụ thể (ai/ở đâu/nội dung gì) đối chiếu từ khóa trong bài."
        },
        {
          "id": "ocean_p7_060_q393",
          "qNum": 393,
          "q": "What will the course office provide?",
          "options": [
            "A. Laptops and projectors",
            "B. Computer adapters",
            "C. Printed certificates",
            "D. Private coaching reports"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Laptops and projectors — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_060_q394",
          "qNum": 394,
          "q": "What is implied about the final practice recording?",
          "options": [
            "A. It will not be shared publicly",
            "B. It will replace the first session",
            "C. It must be submitted by June 3",
            "D. It will be shown to all departments"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. It will not be shared publicly — Câu hỏi suy luận — dựa vào dữ kiện liên kết giữa các câu/đoạn trong bài."
        }
      ]
    },
    {
      "setId": "ocean_p7_061",
      "part": 7,
      "test": "Open TOEIC Practice · Set 61",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "395-398",
      "docType": "business passage",
      "instruction": "Questions 395-398 refer to the following business passage.",
      "passageTitle": "Passage — Project Update",
      "passageContent": "<article><p>Project Update</p><p>The mobile ticketing project remains on schedule, but the design team has changed one feature after reviewing accessibility feedback. The original plan required users to swipe left to display a QR code. Test users with limited hand movement found this difficult, so the final version will include a clearly labeled button instead. This change will not affect the launch date because the engineering team had already built a similar button for the refund screen. A final usability test is planned for next Thursday.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_061_q395",
          "qNum": 395,
          "q": "What changed in the project?",
          "options": [
            "A. A swipe action was replaced with a button",
            "B. The launch date was canceled",
            "C. A refund screen was removed",
            "D. The QR code feature was dropped"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. A swipe action was replaced with a button — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_061_q396",
          "qNum": 396,
          "q": "Why was the change made?",
          "options": [
            "A. Some test users had difficulty with the swipe action",
            "B. The QR code could not be scanned",
            "C. The engineering team missed the deadline",
            "D. Customers requested paper tickets"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Some test users had difficulty with the swipe action — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_061_q397",
          "qNum": 397,
          "q": "Why will the launch date remain unchanged?",
          "options": [
            "A. A similar button had already been built",
            "B. The accessibility feedback was ignored",
            "C. The refund screen was delayed",
            "D. The test users completed the project"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. A similar button had already been built — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_061_q398",
          "qNum": 398,
          "q": "What is scheduled for next Thursday?",
          "options": [
            "A. A final usability test",
            "B. A public product launch",
            "C. A refund policy meeting",
            "D. A printed ticket inspection"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. A final usability test — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_062",
      "part": 7,
      "test": "Open TOEIC Practice · Set 62",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "399-402",
      "docType": "article",
      "instruction": "Questions 399-402 refer to the following article.",
      "passageTitle": "Passage — Article: A Quieter Way to Measure Store Traffic",
      "passageContent": "<article><p>Article: A Quieter Way to Measure Store Traffic</p><p>Several small retailers in Harborside Market have begun using ceiling-mounted sensors to estimate how many customers enter each hour. Unlike cameras, the sensors do not record faces or store video. They count movement patterns and send only hourly totals to a shared dashboard. Store owners say the data helps them decide when to schedule employees and when to prepare extra checkout stations.</p><p>The market association introduced the system after merchants complained that weekend staffing decisions were based mostly on guesses. However, the association also required each participating store to post a notice explaining what information is collected. A privacy review will be conducted after the first three months.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_062_q399",
          "qNum": 399,
          "q": "What is the article mainly about?",
          "options": [
            "A. A privacy-conscious way to track customer traffic",
            "B. A plan to replace store employees with cameras",
            "C. A new market building opening on weekends",
            "D. A customer reward program for small retailers"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. A privacy-conscious way to track customer traffic — Câu hỏi mục đích/ý chính — kiểm tra phần tiêu đề (Subject) và đoạn mở đầu."
        },
        {
          "id": "ocean_p7_062_q400",
          "qNum": 400,
          "q": "What information is sent to the dashboard?",
          "options": [
            "A. Hourly customer totals",
            "B. Video files of shoppers",
            "C. Employee schedules",
            "D. Customer names and addresses"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Hourly customer totals — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_062_q401",
          "qNum": 401,
          "q": "Why did the market association introduce the system?",
          "options": [
            "A. Merchants wanted better information for staffing decisions",
            "B. Customers asked for more security cameras",
            "C. The city required stores to reduce checkout stations",
            "D. The association planned to close weekend markets"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Merchants wanted better information for staffing decisions — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_062_q402",
          "qNum": 402,
          "q": "What must participating stores do?",
          "options": [
            "A. Post a notice about collected information",
            "B. Store customer videos for three months",
            "C. Hire a privacy consultant every weekend",
            "D. Stop using shared dashboards"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Post a notice about collected information — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_063",
      "part": 7,
      "test": "Open TOEIC Practice · Set 63",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "403-406",
      "docType": "e-mail",
      "instruction": "Questions 403-406 refer to the following e-mail.",
      "passageTitle": "Passage — Trial Report Revision",
      "passageContent": "<article><p>E-mail</p><p>To: Product Testing Team<br>From: Helena Morris, Research Manager<br>Subject: Trial Report Revision</p><p>Thank you for submitting the first draft of the trial report. The overall results are useful, but the report needs two revisions before I can send it to the client. First, the section about battery performance should distinguish between indoor and outdoor tests. The current version combines both results, which makes the device appear less reliable than it was during indoor use. Second, please move the customer interview summary to the appendix. The client requested technical findings in the main report and supporting comments at the end.</p><p>Please send the revised version by 3 P.M. Friday.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_063_q403",
          "qNum": 403,
          "q": "Why did Helena write the e-mail?",
          "options": [
            "A. To request changes to a report",
            "B. To cancel a customer interview",
            "C. To approve the final client version",
            "D. To schedule additional outdoor tests"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. To request changes to a report — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_063_q404",
          "qNum": 404,
          "q": "What problem does Helena mention about the battery section?",
          "options": [
            "A. It combines indoor and outdoor results",
            "B. It uses only customer interview comments",
            "C. It is missing the client's name",
            "D. It was placed in the appendix"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. It combines indoor and outdoor results — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_063_q405",
          "qNum": 405,
          "q": "Where should the customer interview summary be placed?",
          "options": [
            "A. In the appendix",
            "B. In the first paragraph",
            "C. In a separate e-mail",
            "D. In the battery performance table"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. In the appendix — Câu hỏi chi tiết cụ thể (ai/ở đâu/nội dung gì) đối chiếu từ khóa trong bài."
        },
        {
          "id": "ocean_p7_063_q406",
          "qNum": 406,
          "q": "What can be inferred about the client?",
          "options": [
            "A. The client prefers technical findings before supporting comments",
            "B. The client has rejected all battery tests",
            "C. The client will rewrite the appendix",
            "D. The client requested a shorter deadline"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. The client prefers technical findings before supporting comments — Câu hỏi suy luận — dựa vào dữ kiện liên kết giữa các câu/đoạn trong bài."
        }
      ]
    },
    {
      "setId": "ocean_p7_064",
      "part": 7,
      "test": "Open TOEIC Practice · Set 64",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "407-410",
      "docType": "public notice",
      "instruction": "Questions 407-410 refer to the following public notice.",
      "passageTitle": "Passage — Website Notice: Community Tool Library",
      "passageContent": "<article><p>Website Notice: Community Tool Library</p><p>The Eastview Community Center now allows residents to borrow small home-repair tools for up to seven days. Items include drills, measuring kits, paint rollers, and basic gardening tools. Residents must present proof of address and complete a short safety agreement before borrowing any item.</p><p>Tools may be renewed once if no one else has requested them. Late returns will result in a temporary borrowing suspension rather than a fee. The center chose this policy because staff members wanted the service to remain affordable while still encouraging timely returns. Donations of clean, working tools are accepted on the first Saturday of each month.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_064_q407",
          "qNum": 407,
          "q": "What service is described?",
          "options": [
            "A. A tool-borrowing program for residents",
            "B. A paid home-repair class",
            "C. A gardening supply store",
            "D. A monthly property inspection"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. A tool-borrowing program for residents — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_064_q408",
          "qNum": 408,
          "q": "What must residents do before borrowing tools?",
          "options": [
            "A. Show proof of address and sign a safety agreement",
            "B. Pay a late-return fee in advance",
            "C. Donate a working tool",
            "D. Take a seven-day gardening course"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Show proof of address and sign a safety agreement — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_064_q409",
          "qNum": 409,
          "q": "When may tools be renewed?",
          "options": [
            "A. When no other resident has requested them",
            "B. Whenever a borrower pays an additional fee",
            "C. Only on the first Saturday of each month",
            "D. After a temporary suspension ends"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. When no other resident has requested them — Câu hỏi chi tiết mốc thời gian/tần suất được nêu trực tiếp trong văn bản."
        },
        {
          "id": "ocean_p7_064_q410",
          "qNum": 410,
          "q": "Why did the center choose suspensions instead of late fees?",
          "options": [
            "A. To keep the service affordable",
            "B. To increase tool donations",
            "C. To limit borrowing to gardeners",
            "D. To replace the safety agreement"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. To keep the service affordable — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_065",
      "part": 7,
      "test": "Open TOEIC Practice · Set 65",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "411-414",
      "docType": "e-mail",
      "instruction": "Questions 411-414 refer to the following e-mail.",
      "passageTitle": "Passage — Customer Visit Notes",
      "passageContent": "<article><p>Memo</p><p>To: Regional Sales Staff<br>From: Marco Ruiz, Sales Director<br>Subject: Customer Visit Notes</p><p>Starting next quarter, sales representatives should enter customer visit notes into the client portal within two business days of each visit. The notes should include the customer's current goal, any concern discussed, and the next action promised by our team. Please do not include personal details that are unrelated to the customer's business needs.</p><p>The change is intended to help service teams respond more consistently when a representative is unavailable. It will also allow managers to identify common concerns across regions. Representatives who already keep private notes may continue to do so, but the portal entry will be considered the official record.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_065_q411",
          "qNum": 411,
          "q": "What are sales representatives asked to do?",
          "options": [
            "A. Enter visit notes into a portal promptly",
            "B. Stop visiting customers next quarter",
            "C. Send private notes to regional managers",
            "D. Record personal details about clients"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Enter visit notes into a portal promptly — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_065_q412",
          "qNum": 412,
          "q": "Which information should be included in the notes?",
          "options": [
            "A. The next action promised by the team",
            "B. A customer's personal family details",
            "C. A representative's travel receipts",
            "D. The manager's quarterly bonus"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. The next action promised by the team — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_065_q413",
          "qNum": 413,
          "q": "Why is the change being made?",
          "options": [
            "A. To help service teams respond consistently",
            "B. To replace all regional sales visits",
            "C. To reduce the number of client portals",
            "D. To make private notes the official record"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. To help service teams respond consistently — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_065_q414",
          "qNum": 414,
          "q": "What is suggested about private notes?",
          "options": [
            "A. They may continue, but they are not the official record",
            "B. They must be uploaded before every visit",
            "C. They will be reviewed by all customers",
            "D. They are required only for unavailable representatives"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. They may continue, but they are not the official record — Câu hỏi suy luận — dựa vào dữ kiện liên kết giữa các câu/đoạn trong bài."
        }
      ]
    },
    {
      "setId": "ocean_p7_066",
      "part": 7,
      "test": "Open TOEIC Practice · Set 66",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "415-418",
      "docType": "public notice",
      "instruction": "Questions 415-418 refer to the following public notice.",
      "passageTitle": "Passage — Announcement",
      "passageContent": "<article><p>Announcement</p><p>The Weston Public Library will extend its weekday hours during the final two weeks of May to support students preparing for certification exams. From May 18 to May 29, the study rooms on the second floor will remain open until 10 P.M. Reservations are required for groups of three or more, but individual students may use any open seat without reserving.</p><p>To keep the extended hours quiet and useful, food deliveries will not be allowed after 8 P.M., and phone calls must be taken in the lobby. Library staff will provide extra charging cables at the information desk, but laptops are not available for loan during the evening schedule.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_066_q415",
          "qNum": 415,
          "q": "Why is the library extending its hours?",
          "options": [
            "A. To help students preparing for certification exams",
            "B. To host evening food deliveries",
            "C. To renovate the second floor",
            "D. To loan laptops to local workers"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. To help students preparing for certification exams — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_066_q416",
          "qNum": 416,
          "q": "Who must make reservations?",
          "options": [
            "A. Groups of three or more",
            "B. All individual students",
            "C. Anyone using a charging cable",
            "D. Visitors taking phone calls"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Groups of three or more — Câu hỏi chi tiết cụ thể (ai/ở đâu/nội dung gì) đối chiếu từ khóa trong bài."
        },
        {
          "id": "ocean_p7_066_q417",
          "qNum": 417,
          "q": "What is prohibited after 8 P.M.?",
          "options": [
            "A. Food deliveries",
            "B. Using open seats",
            "C. Borrowing charging cables",
            "D. Studying for exams"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Food deliveries — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_066_q418",
          "qNum": 418,
          "q": "What can students borrow from the information desk?",
          "options": [
            "A. Charging cables",
            "B. Laptops",
            "C. Certification textbooks",
            "D. Room keys"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Charging cables — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_079",
      "part": 7,
      "test": "Open TOEIC Practice · Set 79",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "467-470",
      "docType": "public notice",
      "instruction": "Questions 467-470 refer to the following public notice.",
      "passageTitle": "Passage — Hybrid Work Access Policy",
      "passageContent": "<article><p>Hybrid Work Access Policy</p><p>Employees may work from a branch other than their assigned office up to six days per month. They must reserve a workstation by 4 P.M. on the previous business day. Same-day reservations are permitted only when a manager confirms that the visit is related to an urgent client request. Staff attending scheduled training do not need to use the workstation system; the Learning Department reserves seats for them automatically. However, anyone extending a training visit for personal work must book the additional time separately.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_079_q467",
          "qNum": 467,
          "q": "What is the maximum number of days an employee may normally work from another branch each month?",
          "options": [
            "A. Four days",
            "B. Six days",
            "C. Eight days",
            "D. Ten days"
          ],
          "ans": 1,
          "ansLetter": "B",
          "explanation_vi": "Đáp án đúng: B. Six days — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_079_q468",
          "qNum": 468,
          "q": "Under what condition is a same-day workstation reservation allowed?",
          "options": [
            "A. The employee is attending scheduled training",
            "B. The branch has more than six empty desks",
            "C. A manager confirms an urgent client-related visit",
            "D. The employee arrives before 4 P.M."
          ],
          "ans": 2,
          "ansLetter": "C",
          "explanation_vi": "Đáp án đúng: C. A manager confirms an urgent client-related visit — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_079_q469",
          "qNum": 469,
          "q": "Who does NOT need to reserve a workstation through the system?",
          "options": [
            "A. Staff attending scheduled training",
            "B. Employees working on urgent client requests",
            "C. Managers visiting another branch",
            "D. Anyone staying after a training session"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Staff attending scheduled training — Câu hỏi loại trừ (NOT/EXCEPT) — phương án này không đúng hoặc không được đề cập trong bài."
        },
        {
          "id": "ocean_p7_079_q470",
          "qNum": 470,
          "q": "What must an employee do when staying after training to complete personal work?",
          "options": [
            "A. Ask the Learning Department to extend the seat automatically",
            "B. Use any unoccupied desk without a reservation",
            "C. Wait until the following month",
            "D. Reserve the additional work time separately"
          ],
          "ans": 3,
          "ansLetter": "D",
          "explanation_vi": "Đáp án đúng: D. Reserve the additional work time separately — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_080",
      "part": 7,
      "test": "Open TOEIC Practice · Set 80",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "471-474",
      "docType": "business passage",
      "instruction": "Questions 471-474 refer to the following business passage.",
      "passageTitle": "Passage — Device Return Procedure",
      "passageContent": "<article><p>Device Return Procedure</p><p>Before returning a company laptop, employees should upload active project files to the secure transfer folder. Next, they must submit the online return form; the system then creates a tracking label. The laptop and its power adapter should be placed in the reusable shipping sleeve, but external keyboards should remain at the employee's office. After the courier scans the label, the employee receives an automatic receipt. IT will close the equipment record only after confirming that the device starts normally and that no accessories are missing.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_080_q471",
          "qNum": 471,
          "q": "What should employees do first before returning a laptop?",
          "options": [
            "A. Upload active project files",
            "B. Print the courier receipt",
            "C. Remove the tracking label",
            "D. Send the keyboard to IT"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Upload active project files — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_080_q472",
          "qNum": 472,
          "q": "What happens immediately after the online return form is submitted?",
          "options": [
            "A. IT closes the equipment record",
            "B. A courier receipt is e-mailed",
            "C. The system creates a tracking label",
            "D. The laptop is tested automatically"
          ],
          "ans": 2,
          "ansLetter": "C",
          "explanation_vi": "Đáp án đúng: C. The system creates a tracking label — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_080_q473",
          "qNum": 473,
          "q": "Which item should remain at the employee's office?",
          "options": [
            "A. The laptop",
            "B. The external keyboard",
            "C. The power adapter",
            "D. The reusable shipping sleeve"
          ],
          "ans": 1,
          "ansLetter": "B",
          "explanation_vi": "Đáp án đúng: B. The external keyboard — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_080_q474",
          "qNum": 474,
          "q": "When will IT close the equipment record?",
          "options": [
            "A. As soon as the return form is submitted",
            "B. When the courier collects the shipping sleeve",
            "C. After the employee receives a receipt",
            "D. After the device and accessories pass IT's checks"
          ],
          "ans": 3,
          "ansLetter": "D",
          "explanation_vi": "Đáp án đúng: D. After the device and accessories pass IT's checks — Câu hỏi chi tiết mốc thời gian/tần suất được nêu trực tiếp trong văn bản."
        }
      ]
    },
    {
      "setId": "ocean_p7_082",
      "part": 7,
      "test": "Open TOEIC Practice · Set 82",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "479-482",
      "docType": "article",
      "instruction": "Questions 479-482 refer to the following article.",
      "passageTitle": "Passage — Customer Support Pilot Report",
      "passageContent": "<article><p>Customer Support Pilot Report</p><p>Channel | Average wait before pilot | Average wait after pilot | Satisfaction after pilot<br>Phone | 8 min | 6 min | 82%<br>Live chat | 5 min | 2 min | 91%<br>E-mail | 14 hr | 9 hr | 88%</p><p>The pilot added two chat agents between noon and 3 P.M., while staffing for phone and e-mail remained unchanged. Although e-mail response time improved, survey comments show that customers still disliked not knowing when an agent had begun reviewing their message. The team therefore recommends adding a visible \"under review\" status before hiring more e-mail staff.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_082_q479",
          "qNum": 479,
          "q": "Which channel had the shortest average wait after the pilot?",
          "options": [
            "A. Phone",
            "B. Live chat",
            "C. E-mail",
            "D. Phone and e-mail were equal"
          ],
          "ans": 1,
          "ansLetter": "B",
          "explanation_vi": "Đáp án đúng: B. Live chat — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_082_q480",
          "qNum": 480,
          "q": "What staffing change was made during the pilot?",
          "options": [
            "A. Phone staffing doubled all day",
            "B. E-mail agents worked overnight",
            "C. One agent moved from phone to e-mail",
            "D. Two chat agents were added during a three-hour period"
          ],
          "ans": 3,
          "ansLetter": "D",
          "explanation_vi": "Đáp án đúng: D. Two chat agents were added during a three-hour period — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_082_q481",
          "qNum": 481,
          "q": "What continued to bother e-mail customers?",
          "options": [
            "A. They could not tell when review of a message had started",
            "B. They had to pay for each reply",
            "C. They could not attach documents",
            "D. Their messages were transferred to live chat"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. They could not tell when review of a message had started — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_082_q482",
          "qNum": 482,
          "q": "What does the team recommend doing before increasing e-mail staffing?",
          "options": [
            "A. Reducing the number of e-mail requests",
            "B. Matching the phone team's schedule",
            "C. Adding a visible message-status indicator",
            "D. Removing the satisfaction survey"
          ],
          "ans": 2,
          "ansLetter": "C",
          "explanation_vi": "Đáp án đúng: C. Adding a visible message-status indicator — Câu hỏi chi tiết cụ thể (ai/ở đâu/nội dung gì) đối chiếu từ khóa trong bài."
        }
      ]
    },
    {
      "setId": "ocean_p7_083",
      "part": 7,
      "test": "Open TOEIC Practice · Set 83",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "483-486",
      "docType": "e-mail",
      "instruction": "Questions 483-486 refer to the following e-mail.",
      "passageTitle": "Passage — Security Simulation Follow-up",
      "passageContent": "<article><p>E-MAIL<br>From: Information Security<br>To: All Employees<br>Subject: Security Simulation Follow-up</p><p>Last Tuesday's simulated phishing message was opened by 38% of staff, but only 7% entered information on the practice page. The exercise was not designed to identify individuals; department-level results will be used to plan short workshops. Managers will receive a topic summary, not employee names. Because several staff members reported the message only after asking a colleague, the first workshop will focus on how to use the reporting button immediately, even when a message merely seems unusual.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_083_q483",
          "qNum": 483,
          "q": "What is the main purpose of the e-mail?",
          "options": [
            "A. To announce disciplinary action against employees",
            "B. To request names of staff who opened a message",
            "C. To explain simulation results and the planned follow-up",
            "D. To advertise a new external security service"
          ],
          "ans": 2,
          "ansLetter": "C",
          "explanation_vi": "Đáp án đúng: C. To explain simulation results and the planned follow-up — Câu hỏi mục đích/ý chính — kiểm tra phần tiêu đề (Subject) và đoạn mở đầu."
        },
        {
          "id": "ocean_p7_083_q484",
          "qNum": 484,
          "q": "Why will managers not receive employee names?",
          "options": [
            "A. The names were deleted accidentally",
            "B. The exercise focuses on department-level learning rather than individuals",
            "C. Only seven employees opened the message",
            "D. Managers already know who participated"
          ],
          "ans": 1,
          "ansLetter": "B",
          "explanation_vi": "Đáp án đúng: B. The exercise focuses on department-level learning rather than individuals — Câu hỏi loại trừ (NOT/EXCEPT) — phương án này không đúng hoặc không được đề cập trong bài."
        },
        {
          "id": "ocean_p7_083_q485",
          "qNum": 485,
          "q": "What will the first workshop emphasize?",
          "options": [
            "A. Creating more convincing practice messages",
            "B. Comparing results among individual employees",
            "C. Waiting for a colleague before taking action",
            "D. Reporting suspicious messages immediately"
          ],
          "ans": 3,
          "ansLetter": "D",
          "explanation_vi": "Đáp án đúng: D. Reporting suspicious messages immediately — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_083_q486",
          "qNum": 486,
          "q": "What percentage of staff entered information on the practice page?",
          "options": [
            "A. 7%",
            "B. 31%",
            "C. 38%",
            "D. 45%"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. 7% — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_084",
      "part": 7,
      "test": "Open TOEIC Practice · Set 84",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "487-490",
      "docType": "business passage",
      "instruction": "Questions 487-490 refer to the following business passage.",
      "passageTitle": "Passage — Community Mobility Update",
      "passageContent": "<article><p>Community Mobility Update</p><p>The city plans to replace ten curbside parking spaces near Central Market with a two-month delivery zone pilot. Shop owners initially objected because customers often use those spaces for brief visits. After the city agreed to keep the zone open to private vehicles after 6 P.M. and to publish weekly usage data, the market association supported the trial. Its statement emphasized that support is temporary and depends on whether delivery vehicles stop blocking the bicycle lane. If the data show little improvement, the association will request that the former parking arrangement be restored.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_084_q487",
          "qNum": 487,
          "q": "Why did shop owners initially oppose the pilot?",
          "options": [
            "A. The trial would last more than a year",
            "B. Delivery vehicles were banned from the market",
            "C. Weekly data would reveal store revenue",
            "D. Customers use the affected spaces for short visits"
          ],
          "ans": 3,
          "ansLetter": "D",
          "explanation_vi": "Đáp án đúng: D. Customers use the affected spaces for short visits — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_084_q488",
          "qNum": 488,
          "q": "What change helped the market association support the trial?",
          "options": [
            "A. Private vehicles may use the zone after 6 P.M.",
            "B. The city reduced the pilot to one week",
            "C. Ten new parking spaces will be built",
            "D. Delivery vehicles may block the bicycle lane"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Private vehicles may use the zone after 6 P.M. — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_084_q489",
          "qNum": 489,
          "q": "How would the association's current position best be described?",
          "options": [
            "A. Permanent and enthusiastic approval",
            "B. Complete opposition without conditions",
            "C. Temporary support that depends on results",
            "D. Indifference to how the zone is used"
          ],
          "ans": 2,
          "ansLetter": "C",
          "explanation_vi": "Đáp án đúng: C. Temporary support that depends on results — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_084_q490",
          "qNum": 490,
          "q": "What will the association request if the pilot shows little improvement?",
          "options": [
            "A. A longer delivery-zone trial",
            "B. A return to the previous parking arrangement",
            "C. A ban on private vehicles after 6 P.M.",
            "D. The cancellation of weekly reports"
          ],
          "ans": 1,
          "ansLetter": "B",
          "explanation_vi": "Đáp án đúng: B. A return to the previous parking arrangement — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_089",
      "part": 7,
      "test": "Open TOEIC Practice · Set 89",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "503-505",
      "docType": "business passage",
      "instruction": "Questions 503-505 refer to the following business passage.",
      "passageTitle": "Passage — TEXT MESSAGE CHAIN",
      "passageContent": "<article><h4>TEXT MESSAGE CHAIN</h4><p>11:42 — Nina: The technician's train was delayed, so she will reach Fairview Station at 3:20.<br>11:47 — Omar: Our client walkthrough begins at 4:00. Will that leave enough setup time?<br>11:51 — Nina: She tested the display unit at our branch yesterday. At the site, she only needs to connect it and verify the network.<br>12:08 — Omar: That should still work. Which entrance should I ask her to use?<br>12:10 — Nina: The loading entrance is locked during construction. Please meet her in the west lobby after she goes through security.<br>12:14 — Omar: Understood. I will send her a visitor pass and wait near the security desk.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_089_q503",
          "qNum": 503,
          "q": "What is suggested about the technician?",
          "options": [
            "A. She is traveling to Fairview by train",
            "B. She works for the client",
            "C. She canceled the equipment test",
            "D. She will arrive after the walkthrough"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. She is traveling to Fairview by train — Câu hỏi suy luận — dựa vào dữ kiện liên kết giữa các câu/đoạn trong bài."
        },
        {
          "id": "ocean_p7_089_q504",
          "qNum": 504,
          "q": "At 12:08, what does Omar mean when he writes, “That should still work”?",
          "options": [
            "A. There should be enough time to set up before the walkthrough",
            "B. The loading entrance will reopen before 4:00",
            "C. The client has agreed to delay the walkthrough",
            "D. The technician can complete the work without a network"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. There should be enough time to set up before the walkthrough — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_089_q505",
          "qNum": 505,
          "q": "Why does Nina mention the loading entrance?",
          "options": [
            "A. To explain why the technician should use another entrance",
            "B. To request a construction delivery",
            "C. To identify where the display was tested",
            "D. To ask Omar to unlock the equipment"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. To explain why the technician should use another entrance — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_090",
      "part": 7,
      "test": "Open TOEIC Practice · Set 90",
      "topic": "Part 7 · Single passage",
      "passageType": "single",
      "qRange": "506-509",
      "docType": "public notice",
      "instruction": "Questions 506-509 refer to the following public notice.",
      "passageTitle": "Passage — COMMUNITY INNOVATION HUB — DISPLAY BOARD POLICY",
      "passageContent": "<article><p>COMMUNITY INNOVATION HUB — DISPLAY BOARD POLICY</p><p>Local nonprofit groups may use the lobby display board at no charge for up to three weeks. Commercial advertisements and notices promoting political candidates are not accepted. [1]</p><p>Notices must be printed on A4 paper, show the first and last display dates, and receive staff approval before posting. [2] Materials that are handwritten or larger than the permitted size will be returned. [3]</p><p>Bring the final printed notice to the reception desk between 9 A.M. and 5 P.M. Staff will send an approval decision by e-mail within two business days. [4] Approved notices will be posted by a hub employee.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_090_q506",
          "qNum": 506,
          "q": "What is indicated about the display board?",
          "options": [
            "A. Eligible groups may use it without paying",
            "B. Any business may advertise for three weeks",
            "C. Notices remain posted indefinitely",
            "D. It is located outside the building"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Eligible groups may use it without paying — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_090_q507",
          "qNum": 507,
          "q": "What is NOT a stated requirement for a notice?",
          "options": [
            "A. It must fit a specified paper size",
            "B. It must show display dates",
            "C. It must be approved before posting",
            "D. It must be signed by the group's director"
          ],
          "ans": 3,
          "ansLetter": "D",
          "explanation_vi": "Đáp án đúng: D. It must be signed by the group's director — Câu hỏi loại trừ (NOT/EXCEPT) — phương án này không đúng hoặc không được đề cập trong bài."
        },
        {
          "id": "ocean_p7_090_q508",
          "qNum": 508,
          "q": "What should an applicant bring to the reception desk?",
          "options": [
            "A. The final printed notice",
            "B. A handwritten draft",
            "C. A commercial advertising fee",
            "D. An e-mail from a political candidate"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. The final printed notice — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_090_q509",
          "qNum": 509,
          "q": "In which position marked [1], [2], [3], or [4] does the following sentence best belong? “A contact name and telephone number must also appear at the bottom.”",
          "options": [
            "A. [1]",
            "B. [2]",
            "C. [3]",
            "D. [4]"
          ],
          "ans": 1,
          "ansLetter": "B",
          "explanation_vi": "Đáp án đúng: B. [2] — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    }
  ],
  "oceanP7Double": [
    {
      "setId": "ocean_p7_006",
      "part": 7,
      "test": "Open TOEIC Practice · Set 6",
      "topic": "Part 7 · Double passage",
      "passageType": "double",
      "qRange": "230-232",
      "docType": "double passage",
      "instruction": "Questions 230-232 refer to the following double passage.",
      "passageTitle": "Double Passage — NOTICE",
      "passageContent": "<article><p>NOTICE<br>The Lakeside Library will close at 6 P.M. instead of 9 P.M. on Friday, November 19, so that new computer equipment can be installed. The library will reopen at its usual time on Saturday.</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><p>E-MAIL<br>From: Jordan Kim<br>To: Study Group<br>I just saw the library notice. Since we planned to meet Friday at 7, let's use the café across from the library instead. It has a large table in the back, but we should arrive early because it becomes crowded after dinner.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_006_q230",
          "qNum": 230,
          "q": "Why will the library close early?",
          "options": [
            "A. To install computer equipment",
            "B. To hold a private event",
            "C. To repair the café",
            "D. To train new librarians"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. To install computer equipment — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_006_q231",
          "qNum": 231,
          "q": "What does Jordan suggest?",
          "options": [
            "A. Meeting at a café",
            "B. Changing the meeting to Saturday",
            "C. Using the library in the morning",
            "D. Canceling the study group"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Meeting at a café — Câu hỏi chi tiết cụ thể (ai/ở đâu/nội dung gì) đối chiếu từ khóa trong bài."
        },
        {
          "id": "ocean_p7_006_q232",
          "qNum": 232,
          "q": "Why should the group arrive early?",
          "options": [
            "A. The café gets crowded",
            "B. The library doors will be locked",
            "C. The computer installation starts early",
            "D. The café closes before dinner"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. The café gets crowded — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_013",
      "part": 7,
      "test": "Open TOEIC Practice · Set 13",
      "topic": "Part 7 · Double passage",
      "passageType": "double",
      "qRange": "247-248",
      "docType": "double passage",
      "instruction": "Questions 247-248 refer to the following double passage.",
      "passageTitle": "Double Passage — ONLINE NOTICE",
      "passageContent": "<article><p>ONLINE NOTICE<br>Due to road construction, City Bus Route 18 will not stop at Central Market from July 3 through July 7. Passengers should use the temporary stop on Oak Street, one block east of the market.</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><p>TEXT MESSAGE<br>Mia: I was going to take Route 18 to meet you at Central Market tomorrow, but the stop is closed.<br>Jon: Get off at the temporary Oak Street stop. I'll meet you there at 1:15. It's next to a pharmacy.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_013_q247",
          "qNum": 247,
          "q": "Why will Route 18 skip Central Market?",
          "options": [
            "A. Road construction",
            "B. A public holiday",
            "C. A vehicle inspection",
            "D. A market event"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Road construction — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_013_q248",
          "qNum": 248,
          "q": "Where will Jon meet Mia?",
          "options": [
            "A. At the Oak Street stop",
            "B. Inside Central Market",
            "C. At the bus company's office",
            "D. One block west of the market"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. At the Oak Street stop — Câu hỏi chi tiết cụ thể (ai/ở đâu/nội dung gì) đối chiếu từ khóa trong bài."
        }
      ]
    },
    {
      "setId": "ocean_p7_023",
      "part": 7,
      "test": "Open TOEIC Practice · Set 23",
      "topic": "Part 7 · Double passage",
      "passageType": "double",
      "qRange": "267-268",
      "docType": "double passage",
      "instruction": "Questions 267-268 refer to the following double passage.",
      "passageTitle": "Double Passage — RESTAURANT NOTICE",
      "passageContent": "<article><p>RESTAURANT NOTICE<br>Beginning September 1, Harbor Café will serve breakfast from 7 to 10 A.M. on weekdays. The café previously opened at 8 A.M. Online orders may be placed through the café's mobile application.</p><p>MESSAGE<br>Leah: Our client meeting starts at 8:30 on Tuesday. Harbor Café now opens at seven, so I'll order breakfast for the group.<br>Owen: Great. Please include two vegetarian meals and have everything delivered to Meeting Room 5 by 8:15.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_023_q267",
          "qNum": 267,
          "q": "What change is announced?",
          "options": [
            "A. The café will open earlier on weekdays",
            "B. The café will stop accepting online orders",
            "C. Breakfast will be served only on weekends",
            "D. The mobile application will be replaced"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. The café will open earlier on weekdays — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_023_q268",
          "qNum": 268,
          "q": "What does Owen request?",
          "options": [
            "A. Two vegetarian meals",
            "B. A table at the café",
            "C. A meeting at seven",
            "D. Five mobile applications"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Two vegetarian meals — Câu hỏi chi tiết cụ thể (ai/ở đâu/nội dung gì) đối chiếu từ khóa trong bài."
        }
      ]
    },
    {
      "setId": "ocean_p7_030",
      "part": 7,
      "test": "Open TOEIC Practice · Set 30",
      "topic": "Part 7 · Double passage",
      "passageType": "double",
      "qRange": "281-282",
      "docType": "double passage",
      "instruction": "Questions 281-282 refer to the following double passage.",
      "passageTitle": "Double Passage — NOTICE",
      "passageContent": "<article><p>NOTICE<br>The Eastside Fitness Center swimming pool will close from August 4 through August 8 for tile repairs. Members may use the pool at the Northside branch during this period by showing their membership card.</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><p>E-MAIL<br>From: Nora<br>To: Fitness Group<br>Since the Eastside pool is closed next week, let's meet at the Northside branch on Wednesday. The evening lap-swim session starts at 6:30. I'll arrive early and reserve lockers for us.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_030_q281",
          "qNum": 281,
          "q": "Why will the Eastside pool close?",
          "options": [
            "A. For tile repairs",
            "B. For a swimming competition",
            "C. For employee training",
            "D. For water testing only"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. For tile repairs — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_030_q282",
          "qNum": 282,
          "q": "What will Nora do?",
          "options": [
            "A. Reserve lockers",
            "B. Repair the pool",
            "C. Issue membership cards",
            "D. Cancel the swim session"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Reserve lockers — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_033",
      "part": 7,
      "test": "Open TOEIC Practice · Set 33",
      "topic": "Part 7 · Double passage",
      "passageType": "double",
      "qRange": "289-292",
      "docType": "double passage",
      "instruction": "Questions 289-292 refer to the following double passage.",
      "passageTitle": "Double Passage — New Shuttle Option",
      "passageContent": "<article><p>ANNOUNCEMENT<br>Starting June 3, the city will operate a weekday shuttle between Central Station and the Lakeside Business Park. The shuttle will stop at Central Station, the Civic Library, and the main entrance of Lakeside Business Park. Service will run every twenty minutes from 7:00 A.M. to 9:30 A.M. and from 4:30 P.M. to 7:00 P.M. A one-month trial period will be used to determine whether midday service should be added.</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><p>E-MAIL<br>From: Priya Shah<br>To: Lakeside Staff<br>Subject: New Shuttle Option</p><p>The new city shuttle may be useful for employees who currently park near Central Station. Human Resources will survey staff at the end of June to see whether the shuttle has reduced parking demand at our office. If you plan to use the shuttle regularly, please keep your parking permit for now; no changes to permit fees will be made until the trial period ends.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_033_q289",
          "qNum": 289,
          "q": "What is the purpose of the announcement?",
          "options": [
            "A. To introduce a new shuttle route",
            "B. To advertise a hotel package",
            "C. To report a delayed flight",
            "D. To recruit volunteer drivers"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. To introduce a new shuttle route — Câu hỏi mục đích/ý chính — kiểm tra phần tiêu đề (Subject) và đoạn mở đầu."
        },
        {
          "id": "ocean_p7_033_q290",
          "qNum": 290,
          "q": "How often will the shuttle run during morning service?",
          "options": [
            "A. Every twenty minutes",
            "B. Every thirty minutes",
            "C. Once every hour",
            "D. Only at 7:00 A.M."
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Every twenty minutes — Câu hỏi chi tiết mốc thời gian/tần suất được nêu trực tiếp trong văn bản."
        },
        {
          "id": "ocean_p7_033_q291",
          "qNum": 291,
          "q": "What will be evaluated after one month?",
          "options": [
            "A. Whether midday service should be added",
            "B. Whether the library should close earlier",
            "C. Whether parking permits should be redesigned",
            "D. Whether weekend routes should be canceled"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Whether midday service should be added — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_033_q292",
          "qNum": 292,
          "q": "Why will Human Resources survey staff?",
          "options": [
            "A. To see whether office parking demand has decreased",
            "B. To decide which employees can work remotely",
            "C. To assign new parking spaces immediately",
            "D. To choose a location for a new library"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. To see whether office parking demand has decreased — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_036",
      "part": 7,
      "test": "Open TOEIC Practice · Set 36",
      "topic": "Part 7 · Double passage",
      "passageType": "double",
      "qRange": "297-300",
      "docType": "double passage",
      "instruction": "Questions 297-300 refer to the following double passage.",
      "passageTitle": "Double Passage — Lobby Sign",
      "passageContent": "<article><p>E-MAIL<br>From: Alan Becker<br>To: Nina Tan, Apex Signs<br>Subject: Lobby Sign</p><p>Ms. Tan,<br>The illuminated sign delivered yesterday has a small crack on the lower right corner. Our office opening is scheduled for next Friday, so we need to know whether a replacement can arrive before then. Please also confirm whether your team will remove the damaged sign from our lobby.</p><p>REPLY<br>From: Nina Tan<br>To: Alan Becker<br>Subject: RE: Lobby Sign</p><p>Mr. Becker,<br>I apologize for the damage. A replacement sign can be delivered on Wednesday morning, and our installers will take away the damaged unit at no charge. Because the replacement is covered under the shipping warranty, you will not receive an additional invoice.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_036_q297",
          "qNum": 297,
          "q": "Why did Mr. Becker write to Ms. Tan?",
          "options": [
            "A. To ask about replacing a damaged sign",
            "B. To complain about a conference fee",
            "C. To request a catering menu",
            "D. To confirm a software installation"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. To ask about replacing a damaged sign — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_036_q298",
          "qNum": 298,
          "q": "When is the replacement expected to arrive?",
          "options": [
            "A. Wednesday morning",
            "B. Thursday afternoon",
            "C. Next Friday",
            "D. Yesterday"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Wednesday morning — Câu hỏi chi tiết mốc thời gian/tần suất được nêu trực tiếp trong văn bản."
        },
        {
          "id": "ocean_p7_036_q299",
          "qNum": 299,
          "q": "What will Apex Signs do at no charge?",
          "options": [
            "A. Remove the damaged sign",
            "B. Extend the office lease",
            "C. Install new lobby lights",
            "D. Print opening invitations"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Remove the damaged sign — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_036_q300",
          "qNum": 300,
          "q": "Why will Mr. Becker not receive an additional invoice?",
          "options": [
            "A. The replacement is covered by warranty",
            "B. The sign was ordered by another office",
            "C. The opening has been postponed",
            "D. The installers cannot visit the lobby"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. The replacement is covered by warranty — Câu hỏi loại trừ (NOT/EXCEPT) — phương án này không đúng hoặc không được đề cập trong bài."
        }
      ]
    },
    {
      "setId": "ocean_p7_039",
      "part": 7,
      "test": "Open TOEIC Practice · Set 39",
      "topic": "Part 7 · Double passage",
      "passageType": "double",
      "qRange": "310-314",
      "docType": "double passage",
      "instruction": "Questions 310-314 refer to the following double passage.",
      "passageTitle": "Double Passage — Blender Warranty Claim",
      "passageContent": "<article><p>NOTICE<br>Beginning September 1, Greenfield Appliances customers should use the new online warranty portal for all warranty claims. Customers must upload a purchase receipt and the product serial number. Repair appointments will be scheduled within three business days. Products purchased within the last 30 days may qualify for replacement instead of repair.</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><p>E-MAIL<br>From: Customer Support<br>To: Elena Park<br>Subject: Blender Warranty Claim</p><p>Ms. Park,<br>Thank you for uploading your receipt and serial number. Because your blender was purchased on August 18 and stopped working on September 5, it qualifies for replacement. A courier will pick up the damaged unit this Friday, and the replacement will be delivered the following Monday. You do not need to return to the store.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_039_q310",
          "qNum": 310,
          "q": "What is Greenfield Appliances announcing?",
          "options": [
            "A. A new warranty claim process",
            "B. A seasonal discount program",
            "C. A product safety recall",
            "D. A change in store hours"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. A new warranty claim process — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_039_q311",
          "qNum": 311,
          "q": "What must customers upload to the portal?",
          "options": [
            "A. A receipt and a serial number",
            "B. A delivery address and a photograph",
            "C. A repair estimate and a voucher",
            "D. A membership form and an invoice"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. A receipt and a serial number — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_039_q312",
          "qNum": 312,
          "q": "Why does Ms. Park qualify for a replacement?",
          "options": [
            "A. Her product was purchased within 30 days",
            "B. She paid for an extended warranty",
            "C. The store has no repair appointments",
            "D. She submitted a repair estimate"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Her product was purchased within 30 days — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_039_q313",
          "qNum": 313,
          "q": "When will the damaged blender be picked up?",
          "options": [
            "A. This Friday",
            "B. The following Monday",
            "C. Within three business days",
            "D. On September 1"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. This Friday — Câu hỏi chi tiết mốc thời gian/tần suất được nêu trực tiếp trong văn bản."
        },
        {
          "id": "ocean_p7_039_q314",
          "qNum": 314,
          "q": "What is suggested about Ms. Park?",
          "options": [
            "A. She does not have to visit the store again",
            "B. She will receive a repair estimate",
            "C. She forgot to upload a receipt",
            "D. She purchased the blender after September 1"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. She does not have to visit the store again — Câu hỏi suy luận — dựa vào dữ kiện liên kết giữa các câu/đoạn trong bài."
        }
      ]
    },
    {
      "setId": "ocean_p7_040",
      "part": 7,
      "test": "Open TOEIC Practice · Set 40",
      "topic": "Part 7 · Double passage",
      "passageType": "double",
      "qRange": "315-319",
      "docType": "double passage",
      "instruction": "Questions 315-319 refer to the following double passage.",
      "passageTitle": "Double Passage — Revised Delivery Schedule",
      "passageContent": "<article><p>E-MAIL<br>From: Jordan Lee, Northstar Office Supply<br>To: Priya Raman, Lakeside Dental<br>Subject: Revised Delivery Schedule</p><p>Ms. Raman,<br>Thank you for your patience while we adjusted the delivery schedule for your examination chairs. The shipment that was delayed at the regional warehouse has now been released. Our driver will arrive on Tuesday between 8 A.M. and 10 A.M. A technician will return on Wednesday morning to complete the installation.</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><p>TEXT MESSAGE<br>Priya Raman: Will the technician need access to the storage room?<br>Jordan Lee: Yes. Please leave the labeled hardware boxes there. The technician will also inspect the electrical outlet before installing the chairs.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_040_q315",
          "qNum": 315,
          "q": "What is the purpose of the e-mail?",
          "options": [
            "A. To confirm a revised delivery schedule",
            "B. To cancel a product demonstration",
            "C. To request a refund for damaged goods",
            "D. To announce a new hiring process"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. To confirm a revised delivery schedule — Câu hỏi mục đích/ý chính — kiểm tra phần tiêu đề (Subject) và đoạn mở đầu."
        },
        {
          "id": "ocean_p7_040_q316",
          "qNum": 316,
          "q": "When will the driver arrive?",
          "options": [
            "A. Tuesday morning",
            "B. Wednesday morning",
            "C. Tuesday afternoon",
            "D. Wednesday afternoon"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Tuesday morning — Câu hỏi chi tiết mốc thời gian/tần suất được nêu trực tiếp trong văn bản."
        },
        {
          "id": "ocean_p7_040_q317",
          "qNum": 317,
          "q": "What should Ms. Raman leave in the storage room?",
          "options": [
            "A. Labeled hardware boxes",
            "B. Examination chairs",
            "C. A refund form",
            "D. A product catalog"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Labeled hardware boxes — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_040_q318",
          "qNum": 318,
          "q": "What will the technician inspect?",
          "options": [
            "A. An electrical outlet",
            "B. A delivery truck",
            "C. A warehouse label",
            "D. A refund document"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. An electrical outlet — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_040_q319",
          "qNum": 319,
          "q": "What is suggested about the shipment?",
          "options": [
            "A. It had been delayed at a warehouse",
            "B. It contains damaged chairs",
            "C. It was delivered before schedule",
            "D. It requires a separate refund"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. It had been delayed at a warehouse — Câu hỏi suy luận — dựa vào dữ kiện liên kết giữa các câu/đoạn trong bài."
        }
      ]
    },
    {
      "setId": "ocean_p7_043",
      "part": 7,
      "test": "Open TOEIC Practice · Set 43",
      "topic": "Part 7 · Double passage",
      "passageType": "double",
      "qRange": "327-330",
      "docType": "double passage",
      "instruction": "Questions 327-330 refer to the following double passage.",
      "passageTitle": "Double Passage — Required Cybersecurity Training",
      "passageContent": "<article><p>E-MAIL<br>From: Priya Nair, Information Security<br>To: All Staff<br>Subject: Required Cybersecurity Training</p><p>Beginning August 5, all employees must complete a 45-minute training session on identifying AI-generated phishing messages. The course includes examples of voice and video scams, as well as procedures for reporting suspicious requests. Staff members who handle customer payments must complete the session by August 12.</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><p>CHAT MESSAGE<br>Marco: I process online refunds for the support team. Does the August 12 deadline apply to me?<br>Priya: Yes. Since you handle payment information, please finish the training by then. The system will send you a reminder two days before the deadline.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_043_q327",
          "qNum": 327,
          "q": "What is the purpose of the e-mail?",
          "options": [
            "A. To announce a cybersecurity training session",
            "B. To cancel a software subscription",
            "C. To request bids for new laptops",
            "D. To introduce a new hiring policy"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. To announce a cybersecurity training session — Câu hỏi mục đích/ý chính — kiểm tra phần tiêu đề (Subject) và đoạn mở đầu."
        },
        {
          "id": "ocean_p7_043_q328",
          "qNum": 328,
          "q": "How long is the training session?",
          "options": [
            "A. 45 minutes",
            "B. Two days",
            "C. One week",
            "D. August 12"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. 45 minutes — Câu hỏi chi tiết mốc thời gian/tần suất được nêu trực tiếp trong văn bản."
        },
        {
          "id": "ocean_p7_043_q329",
          "qNum": 329,
          "q": "Why must Marco complete the training by August 12?",
          "options": [
            "A. He handles payment information",
            "B. He manages the training system",
            "C. He wrote the phishing examples",
            "D. He is joining the security team"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. He handles payment information — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_043_q330",
          "qNum": 330,
          "q": "What will the system do before the deadline?",
          "options": [
            "A. Send Marco a reminder",
            "B. Block all refund requests",
            "C. Schedule a video call",
            "D. Update customer passwords"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Send Marco a reminder — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_047",
      "part": 7,
      "test": "Open TOEIC Practice · Set 47",
      "topic": "Part 7 · Double passage",
      "passageType": "double",
      "qRange": "339-343",
      "docType": "double passage",
      "instruction": "Questions 339-343 refer to the following double passage.",
      "passageTitle": "Double Passage — Robot Trial Feedback",
      "passageContent": "<article><h4>NOTICE</h4><p>Starting August 4, the North Dock warehouse will test two autonomous inventory robots in aisles 3 through 8. The robots scan shelf labels overnight and create a list of items that may need replenishment. Employees should continue performing the regular morning count during the first week of the trial. Any blocked aisle or inaccurate scan should be reported through the maintenance portal.</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><p>E-MAIL<br>From: Elena Ruiz, Warehouse Operations<br>To: North Dock Supervisors<br>Subject: Robot Trial Feedback</p><p>Yesterday's trial showed that the robots scanned most labels correctly, but aisle 6 had several blocked locations. Please remind the evening team to keep temporary pallets out of the robot path. We will compare the robot-generated list with the morning count on Friday before deciding whether to extend the trial.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_047_q339",
          "qNum": 339,
          "q": "What is the purpose of the notice?",
          "options": [
            "A. To explain a trial of warehouse robots",
            "B. To announce a new cafeteria vendor",
            "C. To request annual vacation schedules",
            "D. To cancel a safety inspection"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. To explain a trial of warehouse robots — Câu hỏi mục đích/ý chính — kiểm tra phần tiêu đề (Subject) và đoạn mở đầu."
        },
        {
          "id": "ocean_p7_047_q340",
          "qNum": 340,
          "q": "What should employees continue doing during the first week?",
          "options": [
            "A. Performing the regular morning count",
            "B. Removing all shelf labels",
            "C. Closing aisles 3 through 8",
            "D. Sending customers a survey"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Performing the regular morning count — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_047_q341",
          "qNum": 341,
          "q": "What problem occurred during the trial?",
          "options": [
            "A. Some locations in aisle 6 were blocked",
            "B. The robots could not scan any labels",
            "C. The maintenance portal was unavailable",
            "D. The morning count was canceled"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Some locations in aisle 6 were blocked — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_047_q342",
          "qNum": 342,
          "q": "What will happen on Friday?",
          "options": [
            "A. Two inventory lists will be compared",
            "B. The evening team will be transferred",
            "C. Aisle 6 will permanently close",
            "D. New shelf labels will be printed"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Two inventory lists will be compared — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_047_q343",
          "qNum": 343,
          "q": "Why does Elena ask supervisors to remind the evening team about temporary pallets?",
          "options": [
            "A. The pallets may block the robots' path",
            "B. The pallets contain damaged products",
            "C. The pallets must be counted manually",
            "D. The pallets are stored in the cafeteria"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. The pallets may block the robots' path — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_051",
      "part": 7,
      "test": "Open TOEIC Practice · Set 51",
      "topic": "Part 7 · Double passage",
      "passageType": "double",
      "qRange": "355-358",
      "docType": "double passage",
      "instruction": "Questions 355-358 refer to the following double passage.",
      "passageTitle": "Double Passage — Shuttle Questions",
      "passageContent": "<article><p>Notice to Hotel Guests</p><p>Due to construction near the main entrance, airport shuttle pickup will move to the east driveway from July 12 to July 16. Signs will be posted in the lobby, and staff members will assist guests with luggage during peak travel hours.</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><p>E-mail</p><p>To: Front Desk Team<br>From: Luis Moreno, Operations Manager<br>Subject: Shuttle Questions</p><p>Several guests have asked whether the airport shuttle schedule will change during the entrance construction. Please tell them that departure times will remain the same. Only the pickup location is changing. Also, remind guests to arrive five minutes early because the east driveway is slightly farther from the elevators.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_051_q355",
          "qNum": 355,
          "q": "What does the notice say about the shuttle service?",
          "options": [
            "A. It will use a temporary pickup area",
            "B. It will stop running after this month",
            "C. It will require printed tickets",
            "D. It will serve only hotel employees"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. It will use a temporary pickup area — Câu hỏi chi tiết cụ thể (ai/ở đâu/nội dung gì) đối chiếu từ khóa trong bài."
        },
        {
          "id": "ocean_p7_051_q356",
          "qNum": 356,
          "q": "What is NOT changing during the construction?",
          "options": [
            "A. Departure times",
            "B. The pickup location",
            "C. The walking distance from elevators",
            "D. The placement of lobby signs"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Departure times — Câu hỏi loại trừ (NOT/EXCEPT) — phương án này không đúng hoặc không được đề cập trong bài."
        },
        {
          "id": "ocean_p7_051_q357",
          "qNum": 357,
          "q": "Why should guests arrive five minutes early?",
          "options": [
            "A. The temporary pickup area is farther away",
            "B. Security checks will take longer",
            "C. The shuttle will leave earlier",
            "D. Construction workers need to inspect luggage"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. The temporary pickup area is farther away — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_051_q358",
          "qNum": 358,
          "q": "Who most likely is Luis Moreno?",
          "options": [
            "A. A hotel operations manager",
            "B. An airport shuttle driver",
            "C. A construction contractor",
            "D. A hotel guest"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. A hotel operations manager — Câu hỏi suy luận — dựa vào dữ kiện liên kết giữa các câu/đoạn trong bài."
        }
      ]
    },
    {
      "setId": "ocean_p7_067",
      "part": 7,
      "test": "Open TOEIC Practice · Set 67",
      "topic": "Part 7 · Double passage",
      "passageType": "double",
      "qRange": "419-422",
      "docType": "double passage",
      "instruction": "Questions 419-422 refer to the following double passage.",
      "passageTitle": "Double Passage — Monday Rental",
      "passageContent": "<article><p>Notice</p><p>The GreenLine Bike-Share Program will replace the payment kiosks at Central Station on Monday. During the replacement, riders may unlock bicycles only through the GreenLine mobile app. The work is expected to finish by 4 P.M.</p><p>Customer Message</p><p>To: GreenLine Support<br>From: Dana Kim<br>Subject: Monday Rental</p><p>I plan to rent two bicycles at Central Station at 10 A.M. Monday for visitors from our overseas office. One visitor does not have a smartphone. If the kiosks will be unavailable, can I reserve two bicycles in advance or pick them up from another nearby station? We need to reach the museum before our 11 A.M. tour.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_067_q419",
          "qNum": 419,
          "q": "What will happen at Central Station on Monday?",
          "options": [
            "A. Payment kiosks will be replaced",
            "B. All bicycles will be removed permanently",
            "C. The mobile app will stop working",
            "D. A museum tour will be canceled"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Payment kiosks will be replaced — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_067_q420",
          "qNum": 420,
          "q": "Why is Dana concerned?",
          "options": [
            "A. One visitor cannot use the required mobile app",
            "B. The museum is closed on Monday",
            "C. The bicycles are too far from the station",
            "D. The overseas office has canceled its visit"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. One visitor cannot use the required mobile app — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_067_q421",
          "qNum": 421,
          "q": "When does Dana plan to rent the bicycles?",
          "options": [
            "A. At 10 A.M. Monday",
            "B. At 4 P.M. Monday",
            "C. Before the station opens",
            "D. After an 11 A.M. tour"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. At 10 A.M. Monday — Câu hỏi chi tiết mốc thời gian/tần suất được nêu trực tiếp trong văn bản."
        },
        {
          "id": "ocean_p7_067_q422",
          "qNum": 422,
          "q": "What solution does Dana suggest?",
          "options": [
            "A. Using another nearby station",
            "B. Replacing the kiosks herself",
            "C. Changing the museum tour to Tuesday",
            "D. Buying two smartphones"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Using another nearby station — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_068",
      "part": 7,
      "test": "Open TOEIC Practice · Set 68",
      "topic": "Part 7 · Double passage",
      "passageType": "double",
      "qRange": "423-426",
      "docType": "double passage",
      "instruction": "Questions 423-426 refer to the following double passage.",
      "passageTitle": "Double Passage — Training Specialist Application",
      "passageContent": "<article><p>Job Posting</p><p>Northgate Medical Supply seeks a Customer Training Specialist to teach clinic staff how to use our inventory software. The position requires experience explaining technical processes to nontechnical audiences. Travel to client locations is expected twice a month. Applicants should submit a resume and a sample training outline by September 8.</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><p>E-mail</p><p>To: Hiring Committee<br>From: Amira Lewis<br>Subject: Training Specialist Application</p><p>I am attaching my resume and a sample outline from a workshop I designed for pharmacy assistants last year. In my current role, I create short videos that explain ordering procedures to clinic receptionists. I can travel regularly, but I would prefer to avoid overnight trips until November because I am completing a local certification program.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_068_q423",
          "qNum": 423,
          "q": "What is the job mainly responsible for?",
          "options": [
            "A. Teaching clinic staff to use inventory software",
            "B. Delivering medical supplies twice a month",
            "C. Hiring pharmacy assistants",
            "D. Creating certification exams"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Teaching clinic staff to use inventory software — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_068_q424",
          "qNum": 424,
          "q": "What must applicants provide?",
          "options": [
            "A. A resume and a sample training outline",
            "B. Two clinic references only",
            "C. A certification program receipt",
            "D. A medical supply catalog"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. A resume and a sample training outline — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_068_q425",
          "qNum": 425,
          "q": "Why might Amira have a scheduling limitation?",
          "options": [
            "A. She is completing a local certification program",
            "B. She cannot explain ordering procedures",
            "C. She has never designed a workshop",
            "D. She refuses to travel to clients"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. She is completing a local certification program — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_068_q426",
          "qNum": 426,
          "q": "Which requirement does Amira clearly meet?",
          "options": [
            "A. Experience explaining processes to clinic staff",
            "B. Availability for overnight travel immediately",
            "C. Experience repairing medical equipment",
            "D. Ability to hire a committee"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Experience explaining processes to clinic staff — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_069",
      "part": 7,
      "test": "Open TOEIC Practice · Set 69",
      "topic": "Part 7 · Double passage",
      "passageType": "double",
      "qRange": "427-430",
      "docType": "double passage",
      "instruction": "Questions 427-430 refer to the following double passage.",
      "passageTitle": "Double Passage — Warranty Card",
      "passageContent": "<article><p>Warranty Card</p><p>The AeroBrew Coffee Maker includes a one-year warranty covering electrical defects and pump failure. Damage caused by improper cleaning, commercial use, or unauthorized repairs is not covered. Customers requesting service must provide proof of purchase and the product serial number.</p><p>Online Chat</p><p>Customer: My AeroBrew stopped pumping water after eight months. I used it only at home, and I still have the receipt. However, I cleaned the tank with a vinegar solution last week. Does that affect the warranty?<br>Agent: Vinegar cleaning is allowed if the instructions in the manual were followed. Please send a photo of the serial number, and we can begin the service request.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_069_q427",
          "qNum": 427,
          "q": "What problem does the customer report?",
          "options": [
            "A. The coffee maker stopped pumping water",
            "B. The receipt was lost",
            "C. The product was used commercially",
            "D. The manual was missing"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. The coffee maker stopped pumping water — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_069_q428",
          "qNum": 428,
          "q": "Which damage is NOT covered by the warranty?",
          "options": [
            "A. Damage from unauthorized repairs",
            "B. Pump failure from normal home use",
            "C. Electrical defects",
            "D. Problems reported with proof of purchase"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Damage from unauthorized repairs — Câu hỏi loại trừ (NOT/EXCEPT) — phương án này không đúng hoặc không được đề cập trong bài."
        },
        {
          "id": "ocean_p7_069_q429",
          "qNum": 429,
          "q": "Why does the agent say the customer may continue the request?",
          "options": [
            "A. Vinegar cleaning is allowed if instructions were followed",
            "B. The warranty lasts eight months only",
            "C. Commercial use is always covered",
            "D. Serial numbers are optional"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Vinegar cleaning is allowed if instructions were followed — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_069_q430",
          "qNum": 430,
          "q": "What information must the customer send next?",
          "options": [
            "A. A photo of the serial number",
            "B. A list of commercial users",
            "C. A repair invoice from another shop",
            "D. A new cleaning solution receipt"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. A photo of the serial number — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_070",
      "part": 7,
      "test": "Open TOEIC Practice · Set 70",
      "topic": "Part 7 · Double passage",
      "passageType": "double",
      "qRange": "431-434",
      "docType": "double passage",
      "instruction": "Questions 431-434 refer to the following double passage.",
      "passageTitle": "Double Passage — Conference Agenda",
      "passageContent": "<article><p>Conference Agenda</p><p>9:00-9:30 Registration and Coffee<br>9:30-10:15 Keynote: Designing Services for Older Customers<br>10:30-11:15 Breakout A: Accessible Payment Tools<br>10:30-11:15 Breakout B: Training Staff to Give Clear Instructions<br>11:30-12:15 Panel Discussion: Measuring Customer Trust</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><p>Text Message</p><p>Rina: I can only attend one breakout session. Our bank already has accessible payment software, but our branch staff still struggle to explain digital services clearly. Which session should I attend?<br>Owen: Breakout B seems more useful. It focuses on staff communication, and the keynote should cover the broader design issues anyway.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_070_q431",
          "qNum": 431,
          "q": "What is the conference keynote about?",
          "options": [
            "A. Designing services for older customers",
            "B. Training staff to give instructions",
            "C. Measuring customer trust",
            "D. Accessible payment tools"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Designing services for older customers — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_070_q432",
          "qNum": 432,
          "q": "Why does Owen recommend Breakout B?",
          "options": [
            "A. It matches Rina's staff communication problem",
            "B. It is the only session before registration",
            "C. It covers accessible payment software",
            "D. It replaces the keynote"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. It matches Rina's staff communication problem — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_070_q433",
          "qNum": 433,
          "q": "Which session is Rina less likely to need?",
          "options": [
            "A. Accessible Payment Tools",
            "B. Training Staff to Give Clear Instructions",
            "C. The keynote",
            "D. The panel discussion"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Accessible Payment Tools — Câu hỏi suy luận — dựa vào dữ kiện liên kết giữa các câu/đoạn trong bài."
        },
        {
          "id": "ocean_p7_070_q434",
          "qNum": 434,
          "q": "When does the panel discussion begin?",
          "options": [
            "A. 11:30",
            "B. 9:00",
            "C. 10:15",
            "D. 10:30"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. 11:30 — Câu hỏi chi tiết mốc thời gian/tần suất được nêu trực tiếp trong văn bản."
        }
      ]
    },
    {
      "setId": "ocean_p7_071",
      "part": 7,
      "test": "Open TOEIC Practice · Set 71",
      "topic": "Part 7 · Double passage",
      "passageType": "double",
      "qRange": "435-438",
      "docType": "double passage",
      "instruction": "Questions 435-438 refer to the following double passage.",
      "passageTitle": "Double Passage — Invoice #8842",
      "passageContent": "<article><p>Invoice Note</p><p>Invoice #8842 includes the annual software subscription for three departments: Sales, Accounting, and Customer Support. The subscription begins on July 1 and includes unlimited online training but does not include on-site workshops. Payment is due within thirty days.</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><p>E-mail</p><p>To: Billing Department<br>From: Keiko Tanaka, Accounting<br>Subject: Invoice #8842</p><p>We approved the subscription fee, but the cost center listed on the invoice is outdated. Please replace cost center 41-A with 47-C before we process payment. Also, our Customer Support team would like to schedule online training during the second week of July. Please confirm whether the training sessions need to be reserved in advance.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_071_q435",
          "qNum": 435,
          "q": "What is included in the subscription?",
          "options": [
            "A. Unlimited online training",
            "B. On-site workshops",
            "C. Hardware replacement",
            "D. Three months of free consulting"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Unlimited online training — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_071_q436",
          "qNum": 436,
          "q": "What does Keiko ask Billing to change?",
          "options": [
            "A. The cost center",
            "B. The subscription start date",
            "C. The number of departments",
            "D. The payment deadline"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. The cost center — Câu hỏi chi tiết cụ thể (ai/ở đâu/nội dung gì) đối chiếu từ khóa trong bài."
        },
        {
          "id": "ocean_p7_071_q437",
          "qNum": 437,
          "q": "When does Customer Support want training?",
          "options": [
            "A. During the second week of July",
            "B. Before July 1",
            "C. Within thirty days of payment",
            "D. After the subscription ends"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. During the second week of July — Câu hỏi chi tiết mốc thời gian/tần suất được nêu trực tiếp trong văn bản."
        },
        {
          "id": "ocean_p7_071_q438",
          "qNum": 438,
          "q": "What is suggested about the payment?",
          "options": [
            "A. It has not been processed yet",
            "B. It was rejected because training is unavailable",
            "C. It was paid before the invoice was corrected",
            "D. It includes extra on-site workshop fees"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. It has not been processed yet — Câu hỏi suy luận — dựa vào dữ kiện liên kết giữa các câu/đoạn trong bài."
        }
      ]
    },
    {
      "setId": "ocean_p7_072",
      "part": 7,
      "test": "Open TOEIC Practice · Set 72",
      "topic": "Part 7 · Double passage",
      "passageType": "double",
      "qRange": "439-442",
      "docType": "double passage",
      "instruction": "Questions 439-442 refer to the following double passage.",
      "passageTitle": "Double Passage — Article",
      "passageContent": "<article><p>Article</p><p>The city of Brookmere has started a pilot program that allows residents to report damaged sidewalks through a mobile app. Reports must include a photograph and a location marker. City engineers review submissions every morning and assign repair crews based on safety risk rather than the order in which reports are received.</p><p>Resident Comment</p><p>I used the app to report a broken sidewalk outside my apartment building on Monday evening. By Tuesday afternoon, the report was marked as reviewed, but the repair date was listed as \"pending.\" I understand emergencies come first, but the app should explain why some reviewed reports do not yet have repair dates.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_072_q439",
          "qNum": 439,
          "q": "What does the mobile app allow residents to do?",
          "options": [
            "A. Report damaged sidewalks",
            "B. Schedule apartment repairs",
            "C. Pay city engineering fees",
            "D. Vote on pilot programs"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Report damaged sidewalks — Câu hỏi chi tiết cụ thể (ai/ở đâu/nội dung gì) đối chiếu từ khóa trong bài."
        },
        {
          "id": "ocean_p7_072_q440",
          "qNum": 440,
          "q": "How are repair crews assigned?",
          "options": [
            "A. Based on safety risk",
            "B. Based on report order only",
            "C. Based on apartment size",
            "D. Based on resident membership"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Based on safety risk — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_072_q441",
          "qNum": 441,
          "q": "What does the resident want improved?",
          "options": [
            "A. The explanation of pending repair dates",
            "B. The requirement to include photographs",
            "C. The location marker accuracy",
            "D. The city's emergency response time"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. The explanation of pending repair dates — Câu hỏi chi tiết cụ thể (ai/ở đâu/nội dung gì) đối chiếu từ khóa trong bài."
        },
        {
          "id": "ocean_p7_072_q442",
          "qNum": 442,
          "q": "What is implied about the resident's report?",
          "options": [
            "A. It was reviewed but not yet scheduled",
            "B. It lacked a photograph",
            "C. It was the city's highest-risk case",
            "D. It was submitted on Tuesday afternoon"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. It was reviewed but not yet scheduled — Câu hỏi suy luận — dựa vào dữ kiện liên kết giữa các câu/đoạn trong bài."
        }
      ]
    },
    {
      "setId": "ocean_p7_073",
      "part": 7,
      "test": "Open TOEIC Practice · Set 73",
      "topic": "Part 7 · Double passage",
      "passageType": "double",
      "qRange": "443-446",
      "docType": "double passage",
      "instruction": "Questions 443-446 refer to the following double passage.",
      "passageTitle": "Double Passage — Training Schedule",
      "passageContent": "<article><p>Training Schedule</p><p>Data Security Refresher<br>Monday 1:00-2:00 P.M. Room 204<br>Tuesday 9:00-10:00 A.M. Online<br>Wednesday 3:00-4:00 P.M. Room 118</p><p>Memo</p><p>To: Department Coordinators<br>From: IT Compliance Office</p><p>All employees who handle customer records must complete the refresher this week. Online attendance is available only for employees working remotely on the day of the session. Coordinators should send attendance lists by Friday afternoon. Employees who completed the same refresher during the January audit do not need to attend again, but their names should still be included on the list with the note \"completed in January.\"</p></article>",
      "questions": [
        {
          "id": "ocean_p7_073_q443",
          "qNum": 443,
          "q": "Who must complete the refresher this week?",
          "options": [
            "A. Employees who handle customer records",
            "B. Only department coordinators",
            "C. All employees hired in January",
            "D. Employees who work in Room 204"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Employees who handle customer records — Câu hỏi chi tiết cụ thể (ai/ở đâu/nội dung gì) đối chiếu từ khóa trong bài."
        },
        {
          "id": "ocean_p7_073_q444",
          "qNum": 444,
          "q": "Who may attend the online session?",
          "options": [
            "A. Employees working remotely that day",
            "B. Anyone who prefers Tuesday morning",
            "C. Only employees in Room 118",
            "D. Staff who missed the January audit"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Employees working remotely that day — Câu hỏi chi tiết cụ thể (ai/ở đâu/nội dung gì) đối chiếu từ khóa trong bài."
        },
        {
          "id": "ocean_p7_073_q445",
          "qNum": 445,
          "q": "What should be sent by Friday afternoon?",
          "options": [
            "A. Attendance lists",
            "B. Customer record files",
            "C. Room reservation forms",
            "D. Online meeting passwords"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Attendance lists — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_073_q446",
          "qNum": 446,
          "q": "What should be done for employees who completed the refresher in January?",
          "options": [
            "A. Include their names with a note",
            "B. Require them to attend online",
            "C. Remove them from all compliance records",
            "D. Assign them to the Wednesday session"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Include their names with a note — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_081",
      "part": 7,
      "test": "Open TOEIC Practice · Set 81",
      "topic": "Part 7 · Double passage",
      "passageType": "double",
      "qRange": "475-478",
      "docType": "double passage",
      "instruction": "Questions 475-478 refer to the following double passage.",
      "passageTitle": "Double Passage — September 12 Delivery",
      "passageContent": "<article><h4>BUILDING NOTICE</h4><p>Greenline Tower will test emergency power on September 12 from 7 to 9 A.M. Elevators will operate one at a time, and tenants are asked to postpone nonessential deliveries until after 9:30. The loading dock will remain open for urgent medical and food shipments.</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><p>E-MAIL<br>From: Lena Cho, Brightwell Events<br>To: Setup Crew<br>Subject: September 12 Delivery</p><p>Our stage equipment is scheduled to arrive at Greenline Tower at 8 A.M. on September 12. The cases are heavy and require two elevator trips. Since the client rehearsal does not begin until 1 P.M., I have asked the carrier to move delivery to 10 A.M. Please update the setup crew's arrival from 8:30 to 10:30.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_081_q475",
          "qNum": 475,
          "q": "Why did Ms. Cho ask the carrier to change the delivery time?",
          "options": [
            "A. The loading dock will be completely closed",
            "B. The rehearsal was moved to another day",
            "C. Elevator service will be limited during the original delivery time",
            "D. The carrier cannot transport heavy cases before noon"
          ],
          "ans": 2,
          "ansLetter": "C",
          "explanation_vi": "Đáp án đúng: C. Elevator service will be limited during the original delivery time — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_081_q476",
          "qNum": 476,
          "q": "At what time should the setup crew now arrive?",
          "options": [
            "A. 10:30 A.M.",
            "B. 8:30 A.M.",
            "C. 9:30 A.M.",
            "D. 1:00 P.M."
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. 10:30 A.M. — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_081_q477",
          "qNum": 477,
          "q": "Which delivery may still use the loading dock during the power test?",
          "options": [
            "A. Stage lighting for an afternoon rehearsal",
            "B. Office chairs for a new tenant",
            "C. Printed programs for an event",
            "D. Food needed for an urgent shipment"
          ],
          "ans": 3,
          "ansLetter": "D",
          "explanation_vi": "Đáp án đúng: D. Food needed for an urgent shipment — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_081_q478",
          "qNum": 478,
          "q": "What will most likely happen before the setup crew arrives?",
          "options": [
            "A. The client rehearsal will finish",
            "B. The stage equipment will be delivered",
            "C. The emergency power test will begin again",
            "D. The loading dock will close for the day"
          ],
          "ans": 1,
          "ansLetter": "B",
          "explanation_vi": "Đáp án đúng: B. The stage equipment will be delivered — Câu hỏi suy luận — dựa vào dữ kiện liên kết giữa các câu/đoạn trong bài."
        }
      ]
    },
    {
      "setId": "ocean_p7_085",
      "part": 7,
      "test": "Open TOEIC Practice · Set 85",
      "topic": "Part 7 · Double passage",
      "passageType": "double",
      "qRange": "491-493",
      "docType": "double passage",
      "instruction": "Questions 491-493 refer to the following double passage.",
      "passageTitle": "Double Passage — Translation subscription",
      "passageContent": "<article><p>DOCUMENT 1 — PROCUREMENT NOTICE</p><p>Beginning September 1, departments requesting generative-AI services must attach a risk summary to the purchase request. The summary should identify the types of company data the service will process and state whether a human reviewer can override its output. Requests involving customer records will also require approval from the privacy office. Existing subscriptions may continue until renewal, when the same review will apply.</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><p>DOCUMENT 2 — E-MAIL</p><p>From: Mina Cho, Marketing Operations<br>To: Privacy Office<br>Subject: Translation subscription</p><p>Our translation platform renews on August 28. The vendor recently added an optional generative feature, but our team has not enabled it. We use the platform only for public product descriptions and manually approve every translation. Please let me know whether the new risk-summary form is required for this renewal.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_085_q491",
          "qNum": 491,
          "q": "According to Document 1, what must a risk summary describe?",
          "options": [
            "A. The vendor's annual revenue",
            "B. The data processed by the service",
            "C. The number of competing products",
            "D. The department's training schedule"
          ],
          "ans": 1,
          "ansLetter": "B",
          "explanation_vi": "Đáp án đúng: B. The data processed by the service — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_085_q492",
          "qNum": 492,
          "q": "Why does Ms. Cho most likely contact the privacy office?",
          "options": [
            "A. To request access to customer records",
            "B. To report an incorrect translation",
            "C. To determine whether a new form applies",
            "D. To cancel the platform immediately"
          ],
          "ans": 2,
          "ansLetter": "C",
          "explanation_vi": "Đáp án đúng: C. To determine whether a new form applies — Câu hỏi suy luận — dựa vào dữ kiện liên kết giữa các câu/đoạn trong bài."
        },
        {
          "id": "ocean_p7_085_q493",
          "qNum": 493,
          "q": "What is suggested about the translation platform?",
          "options": [
            "A. Its renewal occurs before the new policy begins",
            "B. It cannot process public information",
            "C. Its generative feature is mandatory",
            "D. It has already been approved by the privacy office"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Its renewal occurs before the new policy begins — Câu hỏi suy luận — dựa vào dữ kiện liên kết giữa các câu/đoạn trong bài."
        }
      ]
    },
    {
      "setId": "ocean_p7_086",
      "part": 7,
      "test": "Open TOEIC Practice · Set 86",
      "topic": "Part 7 · Double passage",
      "passageType": "double",
      "qRange": "494-496",
      "docType": "double passage",
      "instruction": "Questions 494-496 refer to the following double passage.",
      "passageTitle": "TOEIC Part 7 Double Passage #86",
      "passageContent": "<article><p>DOCUMENT 1 — FACILITY BULLETIN</p><p>The Riverside distribution center will test battery-powered delivery carts from October 6 through October 31. During the trial, charging electricity will be measured separately from the building's regular use. Supervisors should upload weekly distance totals every Monday. The sustainability team will compare energy use per kilometer with the center's current diesel carts before deciding whether to expand the program.</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><p>DOCUMENT 2 — MESSAGE THREAD</p><p>Ari: Monday's distance report shows only 420 kilometers, but the route dashboard shows 510.<br>Leah: The report excludes the two carts assigned to driver training. Their chargers are connected to the regular building meter, not the trial meter.<br>Ari: Then the energy-per-kilometer result could look worse than it really is.<br>Leah: Agreed. I'll add the training distance in a separate note and flag the meter setup for the sustainability team.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_086_q494",
          "qNum": 494,
          "q": "What will the sustainability team use to evaluate the trial?",
          "options": [
            "A. The number of new delivery routes",
            "B. Energy consumption per kilometer",
            "C. Weekly driver attendance",
            "D. The price of the building meter"
          ],
          "ans": 1,
          "ansLetter": "B",
          "explanation_vi": "Đáp án đúng: B. Energy consumption per kilometer — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_086_q495",
          "qNum": 495,
          "q": "Why do the two distance totals differ?",
          "options": [
            "A. Some training carts were omitted from the report",
            "B. The route dashboard stopped working",
            "C. A supervisor uploaded the report late",
            "D. Diesel carts used the same chargers"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Some training carts were omitted from the report — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_086_q496",
          "qNum": 496,
          "q": "What concern does Ari express?",
          "options": [
            "A. The trial will end earlier than planned",
            "B. The carts cannot complete their routes",
            "C. The comparison may unfairly disadvantage the battery carts",
            "D. The weekly reports contain private driver information"
          ],
          "ans": 2,
          "ansLetter": "C",
          "explanation_vi": "Đáp án đúng: C. The comparison may unfairly disadvantage the battery carts — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_092",
      "part": 7,
      "test": "Open TOEIC Practice · Set 92",
      "topic": "Part 7 · Double passage",
      "passageType": "double",
      "qRange": "515-519",
      "docType": "double passage",
      "instruction": "Questions 515-519 refer to the following double passage.",
      "passageTitle": "Double Passage — Bilingual telephone greeting",
      "passageContent": "<article><p>DOCUMENT 1 — CLEARLINE VOICE STUDIO</p><p>Give callers a polished first impression with a professionally recorded telephone greeting. Our services include professional voice talent, customized on-hold messages, script editing, and multilingual production. Visit our online portfolio to compare voices, speaking styles, and accents. Send an inquiry with your contact information and project requirements, and a representative will respond within one business day with scheduling options and an estimate.</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><p>DOCUMENT 2 — E-MAIL</p><p>From: Priya Raman, Director, Harbor Health Clinic<br>To: ClearLine Voice Studio<br>Subject: Bilingual telephone greeting</p><p>I saw your listing in the Westside Business Newsletter and am interested in a new greeting for my clinic. I already have a finalized script, so I need recording rather than writing assistance. The greeting should be recorded by one calm, neutral-sounding voice in both English and Mandarin. We do not need an on-hold message at this time. Please call me between 1:00 and 4:00 P.M. to discuss available speakers and your production schedule.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_092_q515",
          "qNum": 515,
          "q": "According to Document 1, why should customers visit the studio's online portfolio?",
          "options": [
            "A. To compare voice samples",
            "B. To pay an outstanding invoice",
            "C. To download recording equipment",
            "D. To submit a medical script"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. To compare voice samples — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_092_q516",
          "qNum": 516,
          "q": "What is suggested about ClearLine Voice Studio?",
          "options": [
            "A. It advertises in a local business publication",
            "B. It operates a medical clinic",
            "C. It provides only English recordings",
            "D. It requires customers to write new scripts"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. It advertises in a local business publication — Câu hỏi suy luận — dựa vào dữ kiện liên kết giữa các câu/đoạn trong bài."
        },
        {
          "id": "ocean_p7_092_q517",
          "qNum": 517,
          "q": "Who most likely is Ms. Raman?",
          "options": [
            "A. A health-clinic manager",
            "B. A professional actor",
            "C. A newsletter editor",
            "D. A recording-equipment salesperson"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. A health-clinic manager — Câu hỏi suy luận — dựa vào dữ kiện liên kết giữa các câu/đoạn trong bài."
        },
        {
          "id": "ocean_p7_092_q518",
          "qNum": 518,
          "q": "Which service does Ms. Raman NOT request?",
          "options": [
            "A. Professional voice talent",
            "B. Multilingual production",
            "C. Script editing",
            "D. A recorded telephone greeting"
          ],
          "ans": 2,
          "ansLetter": "C",
          "explanation_vi": "Đáp án đúng: C. Script editing — Câu hỏi loại trừ (NOT/EXCEPT) — phương án này không đúng hoặc không được đề cập trong bài."
        },
        {
          "id": "ocean_p7_092_q519",
          "qNum": 519,
          "q": "What will most likely happen within one business day?",
          "options": [
            "A. Ms. Raman will hear from a studio representative",
            "B. The final greeting will be broadcast",
            "C. A clinic employee will edit the newsletter",
            "D. Recording equipment will be delivered"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Ms. Raman will hear from a studio representative — Câu hỏi suy luận — dựa vào dữ kiện liên kết giữa các câu/đoạn trong bài."
        }
      ]
    },
    {
      "setId": "ocean_p7_093",
      "part": 7,
      "test": "Open TOEIC Practice · Set 93",
      "topic": "Part 7 · Double passage",
      "passageType": "double",
      "qRange": "520-523",
      "docType": "double passage",
      "instruction": "Questions 520-523 refer to the following double passage.",
      "passageTitle": "Double Passage — Train E12 | Departs 7:10 | Arrives 8:05 | Express | Platform 3",
      "passageContent": "<article><h4>DOCUMENT 1 - WEEKDAY TRAINS: EASTPORT TO GLENDALE</h4><p>Train E12 | Departs 7:10 | Arrives 8:05 | Express | Platform 3<br>Train L18 | Departs 7:35 | Arrives 8:50 | Local | Platform 1<br>Train E20 | Departs 8:15 | Arrives 9:10 | Express | Platform 3</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><h4>DOCUMENT 2 - MESSAGE</h4><p>From: Dana Hart<br>To: Workshop Team<br>Time: 6:45 A.M.</p><p>I originally booked Train L18, but workshop check-in closes at 8:40. I have changed to the earlier express and will meet the venue assistant near the Glendale ticket gates. Please keep my 9:00 presentation slot.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_093_q520",
          "qNum": 520,
          "q": "Why did Ms. Hart change trains?",
          "options": [
            "A. Her original train would arrive after check-in closes",
            "B. Her presentation was moved to another day",
            "C. The local train no longer stops at Glendale",
            "D. The venue assistant requested a later arrival"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Her original train would arrive after check-in closes — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_093_q521",
          "qNum": 521,
          "q": "Which train will Ms. Hart most likely take?",
          "options": [
            "A. E12",
            "B. L18",
            "C. E20",
            "D. No listed train"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. E12 — Câu hỏi suy luận — dựa vào dữ kiện liên kết giữa các câu/đoạn trong bài."
        },
        {
          "id": "ocean_p7_093_q522",
          "qNum": 522,
          "q": "Where should the venue assistant meet Ms. Hart?",
          "options": [
            "A. Near the Glendale ticket gates",
            "B. On Platform 1 at Eastport",
            "C. At the workshop check-in desk",
            "D. Inside Train E20"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Near the Glendale ticket gates — Câu hỏi chi tiết cụ thể (ai/ở đâu/nội dung gì) đối chiếu từ khóa trong bài."
        },
        {
          "id": "ocean_p7_093_q523",
          "qNum": 523,
          "q": "From which platform will Ms. Hart's train depart?",
          "options": [
            "A. Platform 3",
            "B. Platform 1",
            "C. Platform 2",
            "D. The platform is not listed"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Platform 3 — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_095",
      "part": 7,
      "test": "Open TOEIC Practice · Set 95",
      "topic": "Part 7 · Double passage",
      "passageType": "double",
      "qRange": "528-531",
      "docType": "double passage",
      "instruction": "Questions 528-531 refer to the following double passage.",
      "passageTitle": "Double Passage — Quarter | Requests | Self-service resolution | Average first response",
      "passageContent": "<article><h4>DOCUMENT 1 - 2026 CUSTOMER SUPPORT REPORT</h4><p>Quarter | Requests | Self-service resolution | Average first response<br>Q1 | 1,200 | 82% | 5.8 hours<br>Q2 | 1,400 | 85% | 5.1 hours<br>Q3 | 1,650 | 88% | 4.6 hours<br>Q4 | 1,800 | 90% | 4.9 hours</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><h4>DOCUMENT 2 - MANAGER'S NOTE</h4><p>The holiday product launch caused the expected rise in fourth-quarter requests. Although the knowledge center handled a record share of cases, first-response time increased slightly for requests that still reached an agent. Next quarter, we will revise the launch guides and schedule two additional agents during release weeks.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_095_q528",
          "qNum": 528,
          "q": "What trend continued throughout all four quarters?",
          "options": [
            "A. The self-service resolution rate increased",
            "B. The number of requests decreased",
            "C. First-response time fell every quarter",
            "D. The support team added two agents each quarter"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. The self-service resolution rate increased — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_095_q529",
          "qNum": 529,
          "q": "What was unusual about Q4 compared with Q3?",
          "options": [
            "A. Average first response became slower",
            "B. Fewer requests were received",
            "C. Self-service resolution declined",
            "D. The product launch was canceled"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Average first response became slower — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_095_q530",
          "qNum": 530,
          "q": "What most likely contributed to the Q4 response-time change?",
          "options": [
            "A. More launch-related requests reached agents",
            "B. The knowledge center was unavailable",
            "C. Two agents left during Q3",
            "D. Customers stopped using self-service tools"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. More launch-related requests reached agents — Câu hỏi suy luận — dựa vào dữ kiện liên kết giữa các câu/đoạn trong bài."
        },
        {
          "id": "ocean_p7_095_q531",
          "qNum": 531,
          "q": "What will the support team do during future release weeks?",
          "options": [
            "A. Assign two more agents",
            "B. Close the knowledge center",
            "C. Limit customer requests",
            "D. Stop publishing launch guides"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Assign two more agents — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_097",
      "part": 7,
      "test": "Open TOEIC Practice · Set 97",
      "topic": "Part 7 · Double passage",
      "passageType": "double",
      "qRange": "536-539",
      "docType": "double passage",
      "instruction": "Questions 536-539 refer to the following double passage.",
      "passageTitle": "Double Passage — 9:00 | Opening remarks | Hall A | No registration",
      "passageContent": "<article><h4>DOCUMENT 1 - INNOVATION FORUM</h4><p>9:00 | Opening remarks | Hall A | No registration<br>10:00 | Responsible Data Use | Room B | Capacity 80<br>10:00 | Customer Journey Lab | Room C | Capacity 45<br>11:30 | Automation Demonstration | Hall A | Advance registration required</p><p>Registration for individual sessions closes at 5:00 P.M. the previous day.</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><h4>DOCUMENT 2 - MESSAGE</h4><p>8:30 A.M. - Leo: My confirmation lists the Customer Journey Lab, but I also joined the waiting list for the automation demonstration.<br>8:32 A.M. - Mina: A place just opened in the demonstration. I transferred your registration and sent a new confirmation. Please arrive at Hall A ten minutes early because unclaimed seats will be released.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_097_q536",
          "qNum": 536,
          "q": "Which session was on Leo's original confirmation?",
          "options": [
            "A. Customer Journey Lab",
            "B. Responsible Data Use",
            "C. Automation Demonstration",
            "D. Opening remarks"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Customer Journey Lab — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_097_q537",
          "qNum": 537,
          "q": "What did Mina do for Leo?",
          "options": [
            "A. Moved him into the demonstration",
            "B. Registered him for two 10:00 sessions",
            "C. Changed the opening location",
            "D. Extended the registration deadline"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Moved him into the demonstration — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_097_q538",
          "qNum": 538,
          "q": "At what time should Leo arrive at Hall A for the demonstration?",
          "options": [
            "A. 11:20 A.M.",
            "B. 11:30 A.M.",
            "C. 10:50 A.M.",
            "D. 8:20 A.M."
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. 11:20 A.M. — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_097_q539",
          "qNum": 539,
          "q": "Why should Leo arrive early?",
          "options": [
            "A. His seat could be given to someone else",
            "B. Hall A closes at 11:20",
            "C. He must pay at the entrance",
            "D. The demonstration begins before 11:30"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. His seat could be given to someone else — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_099",
      "part": 7,
      "test": "Open TOEIC Practice · Set 99",
      "topic": "Part 7 · Double passage",
      "passageType": "double",
      "qRange": "544-547",
      "docType": "double passage",
      "instruction": "Questions 544-547 refer to the following double passage.",
      "passageTitle": "Double Passage — Contract term: July 1-June 30",
      "passageContent": "<article><h4>DOCUMENT 1 - FACILITY MONITORING AGREEMENT</h4><p>Contract term: July 1-June 30<br>Annual base fee: $14,400, billed in four equal quarterly payments<br>Renewal: The agreement renews automatically for twelve months unless either party provides written notice at least forty-five days before June 30.<br>Additional locations: $250 per location per month, beginning with the first full month after activation<br>Support: Requests received during business hours receive a response within four business hours. After-hours emergency service is billed separately.</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><h4>DOCUMENT 2 - E-MAIL</h4><p>Date: May 20<br>From: Elena Ruiz<br>To: Facility Monitoring Services</p><p>We plan to continue the agreement for another year. Two new branches are scheduled for activation on July 15. Please confirm when charges for those locations will begin and whether the base service will remain on the quarterly billing schedule.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_099_q544",
          "qNum": 544,
          "q": "What will most likely happen to the agreement on July 1?",
          "options": [
            "A. It will renew for another year",
            "B. It will end because notice was sent",
            "C. It will change to monthly base billing",
            "D. It will cover only one new branch"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. It will renew for another year — Câu hỏi suy luận — dựa vào dữ kiện liên kết giữa các câu/đoạn trong bài."
        },
        {
          "id": "ocean_p7_099_q545",
          "qNum": 545,
          "q": "How much is each quarterly base payment?",
          "options": [
            "A. $3,600",
            "B. $1,200",
            "C. $14,400",
            "D. $4,100"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. $3,600 — Câu hỏi chi tiết cụ thể (ai/ở đâu/nội dung gì) đối chiếu từ khóa trong bài."
        },
        {
          "id": "ocean_p7_099_q546",
          "qNum": 546,
          "q": "When will charges for the two new branches begin?",
          "options": [
            "A. In August",
            "B. On July 1",
            "C. On July 15",
            "D. In September"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. In August — Câu hỏi chi tiết mốc thời gian/tần suất được nêu trực tiếp trong văn bản."
        },
        {
          "id": "ocean_p7_099_q547",
          "qNum": 547,
          "q": "Which service may result in an additional charge?",
          "options": [
            "A. Emergency support outside business hours",
            "B. A response within four business hours",
            "C. Quarterly base billing",
            "D. Automatic contract renewal"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Emergency support outside business hours — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_100",
      "part": 7,
      "test": "Open TOEIC Practice · Set 100",
      "topic": "Part 7 · Double passage",
      "passageType": "double",
      "qRange": "548-551",
      "docType": "double passage",
      "instruction": "Questions 548-551 refer to the following double passage.",
      "passageTitle": "Double Passage — Employee: Sana Ko",
      "passageContent": "<article><h4>DOCUMENT 1 - PROFESSIONAL DEVELOPMENT REQUEST</h4><p>Employee: Sana Ko<br>Employment status: Full-time, 14 months<br>Course: Advanced Spreadsheet Automation<br>Course dates: September 12-13<br>Request submitted: August 20<br>Manager preapproval: Yes<br>Tuition: $420<br>Required certification exam: $80<br>Travel: $60</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><h4>DOCUMENT 2 - REIMBURSEMENT POLICY</h4><p>Full-time employees with at least six months of service may request reimbursement for preapproved, job-related courses. Tuition and required examination fees are covered up to $600 per calendar year. Travel costs are not covered. Requests must be submitted at least ten business days before a course begins. Proof of successful completion is due within thirty days after the course ends.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_100_q548",
          "qNum": 548,
          "q": "How much of Ms. Ko's listed expenses is eligible for reimbursement?",
          "options": [
            "A. $500",
            "B. $560",
            "C. $420",
            "D. $600"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. $500 — Câu hỏi chi tiết cụ thể (ai/ở đâu/nội dung gì) đối chiếu từ khóa trong bài."
        },
        {
          "id": "ocean_p7_100_q549",
          "qNum": 549,
          "q": "Why is the $60 expense not eligible?",
          "options": [
            "A. It is a travel cost",
            "B. It exceeds the annual limit",
            "C. It lacks manager approval",
            "D. It is an optional exam fee"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. It is a travel cost — Câu hỏi loại trừ (NOT/EXCEPT) — phương án này không đúng hoặc không được đề cập trong bài."
        },
        {
          "id": "ocean_p7_100_q550",
          "qNum": 550,
          "q": "Which eligibility requirement has Ms. Ko clearly satisfied?",
          "options": [
            "A. She has worked full-time for more than six months",
            "B. She has already completed the course",
            "C. She submitted proof within thirty days",
            "D. She has used no reimbursement this year"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. She has worked full-time for more than six months — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_100_q551",
          "qNum": 551,
          "q": "What must Ms. Ko provide after the course?",
          "options": [
            "A. Evidence that she completed it successfully",
            "B. A new manager preapproval",
            "C. A receipt for daily travel",
            "D. A second employment application"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Evidence that she completed it successfully — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_101",
      "part": 7,
      "test": "Open TOEIC Practice · Set 101",
      "topic": "Part 7 · Double passage",
      "passageType": "double",
      "qRange": "552-555",
      "docType": "double passage",
      "instruction": "Questions 552-555 refer to the following double passage.",
      "passageTitle": "Double Passage — Monday",
      "passageContent": "<article><h4>DOCUMENT 1 - DIEGO'S CALENDAR</h4><p>Monday<br>9:00-10:00 | Product review | Room 2<br>11:00-11:45 | Client call | Remote<br>2:00-3:00 | Equipment demonstration | Lab</p><p>Tuesday<br>9:30-10:30 | Budget briefing | Room 4<br>1:00-2:00 | Vendor interview | Room 2<br>3:30-4:15 | Sprint review | Remote</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><h4>DOCUMENT 2 - MESSAGE CHAIN</h4><p>Carla, 10:12 A.M.: The client cannot join Monday's call and proposed Tuesday at 1:00. The call is remote, so Room 2 is not the issue, but I noticed your vendor interview.<br>Diego, 10:16 A.M.: I can join the client at 2:30 Tuesday. I need to leave at 3:00 to prepare for the sprint review.<br>Carla, 10:19 A.M.: Confirmed. I moved the client call to Tuesday at 2:30 and shortened it to thirty minutes.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_101_q552",
          "qNum": 552,
          "q": "Why could Diego not accept the client's proposed time?",
          "options": [
            "A. He had a vendor interview",
            "B. Room 2 was unavailable for remote calls",
            "C. He was demonstrating equipment",
            "D. The sprint review began at 1:00"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. He had a vendor interview — Câu hỏi loại trừ (NOT/EXCEPT) — phương án này không đúng hoặc không được đề cập trong bài."
        },
        {
          "id": "ocean_p7_101_q553",
          "qNum": 553,
          "q": "When will the rescheduled client call end?",
          "options": [
            "A. 3:00 P.M.",
            "B. 2:30 P.M.",
            "C. 3:30 P.M.",
            "D. 4:15 P.M."
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. 3:00 P.M. — Câu hỏi chi tiết mốc thời gian/tần suất được nêu trực tiếp trong văn bản."
        },
        {
          "id": "ocean_p7_101_q554",
          "qNum": 554,
          "q": "What will Diego do immediately after the client call?",
          "options": [
            "A. Prepare for the sprint review",
            "B. Attend the budget briefing",
            "C. Interview a vendor",
            "D. Go to the equipment lab"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Prepare for the sprint review — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_101_q555",
          "qNum": 555,
          "q": "What is indicated about the client call?",
          "options": [
            "A. It does not require a meeting room",
            "B. It must last forty-five minutes",
            "C. It will take place on Monday",
            "D. It has been canceled"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. It does not require a meeting room — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_102",
      "part": 7,
      "test": "Open TOEIC Practice · Set 102",
      "topic": "Part 7 · Double passage",
      "passageType": "double",
      "qRange": "556-559",
      "docType": "double passage",
      "instruction": "Questions 556-559 refer to the following double passage.",
      "passageTitle": "Double Passage — Channel | January | February | March | Conversion rate",
      "passageContent": "<article><h4>DOCUMENT 1 - FIRST-QUARTER LEAD REPORT</h4><p>Channel | January | February | March | Conversion rate<br>Search advertising | 420 | 460 | 510 | 12%<br>Webinars | 180 | 240 | 210 | 18%<br>Referral partners | 260 | 255 | 300 | 15%<br>E-mail campaigns | 310 | 295 | 280 | 9%</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><h4>DOCUMENT 2 - MARKETING NOTE</h4><p>The March search campaign produced our highest monthly lead count, but webinars continued to deliver the strongest conversion rate. Partner leads also recovered after a slight February decline. For the next quarter, we will move part of the e-mail campaign budget to webinars and test a new information kit for referral partners.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_102_q556",
          "qNum": 556,
          "q": "Which channel generated the most leads in March?",
          "options": [
            "A. Search advertising",
            "B. Referral partners",
            "C. E-mail campaigns",
            "D. Webinars"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Search advertising — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_102_q557",
          "qNum": 557,
          "q": "How many first-quarter leads came from referral partners?",
          "options": [
            "A. 815",
            "B. 300",
            "C. 775",
            "D. 1,390"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. 815 — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_102_q558",
          "qNum": 558,
          "q": "Why will some e-mail campaign funds be moved to webinars?",
          "options": [
            "A. Webinars convert a higher share of leads",
            "B. E-mail campaigns produced no March leads",
            "C. Webinars had the highest March lead count",
            "D. Referral partners are being discontinued"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Webinars convert a higher share of leads — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_102_q559",
          "qNum": 559,
          "q": "What will be tested for referral partners?",
          "options": [
            "A. A new information kit",
            "B. A higher conversion fee",
            "C. A replacement search platform",
            "D. A shorter webinar"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. A new information kit — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_103",
      "part": 7,
      "test": "Open TOEIC Practice · Set 103",
      "topic": "Part 7 · Double passage",
      "passageType": "double",
      "qRange": "560-563",
      "docType": "double passage",
      "instruction": "Questions 560-563 refer to the following double passage.",
      "passageTitle": "Double Passage — From: Priya",
      "passageContent": "<article><h4>DOCUMENT 1 - SMART ACCESS PILOT</h4><p>From August 5 through August 30, employees on floors 8-12 may use a mobile access pass instead of a plastic badge. To join the pilot, install the SecureEntry app and complete identity verification before August 2. The mobile pass works at office entrances and shared meeting rooms, but it cannot be used for the parking garage. Participants should keep their plastic badge during the pilot. A help desk will operate in the main lobby from 8:00 to 10:00 A.M. on August 5 and 6.</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><h4>DOCUMENT 2 - MESSAGE</h4><p>From: Priya<br>To: Facilities Support<br>Date: August 7</p><p>The mobile pass opens the tenth-floor office door, but the reader outside Conference Room 10B displays \"pass not recognized.\" I have a client presentation there at 11:00 tomorrow. I will be working from home this afternoon, so I cannot visit the lobby help desk today. Is there another way to have the room access checked?</p></article>",
      "questions": [
        {
          "id": "ocean_p7_103_q560",
          "qNum": 560,
          "q": "What are pilot participants advised to keep?",
          "options": [
            "A. Their plastic badge",
            "B. A printed identity form",
            "C. A parking receipt",
            "D. A meeting-room key"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Their plastic badge — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_103_q561",
          "qNum": 561,
          "q": "Why does Priya contact Facilities Support?",
          "options": [
            "A. A meeting-room reader rejects her pass",
            "B. She cannot complete identity verification",
            "C. She lost her plastic badge",
            "D. The parking gate charged her twice"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. A meeting-room reader rejects her pass — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_103_q562",
          "qNum": 562,
          "q": "What is suggested about Priya?",
          "options": [
            "A. She works on an eligible floor",
            "B. She joined the pilot after August 30",
            "C. She needs garage access for a client",
            "D. She can visit the help desk this afternoon"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. She works on an eligible floor — Câu hỏi suy luận — dựa vào dữ kiện liên kết giữa các câu/đoạn trong bài."
        },
        {
          "id": "ocean_p7_103_q563",
          "qNum": 563,
          "q": "What will Priya most likely need before 11:00 tomorrow?",
          "options": [
            "A. An alternative support arrangement",
            "B. A replacement parking permit",
            "C. A new client presentation",
            "D. Approval to work on another floor"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. An alternative support arrangement — Câu hỏi suy luận — dựa vào dữ kiện liên kết giữa các câu/đoạn trong bài."
        }
      ]
    },
    {
      "setId": "ocean_p7_105",
      "part": 7,
      "test": "Open TOEIC Practice · Set 105",
      "topic": "Part 7 · Double passage",
      "passageType": "double",
      "qRange": "568-571",
      "docType": "double passage",
      "instruction": "Questions 568-571 refer to the following double passage.",
      "passageTitle": "Double Passage — Sales | 40 | 26 | 8",
      "passageContent": "<article><h4>DOCUMENT 1 - PILOT RESULTS</h4><p>Department | Documents tested | Accepted without revision | Average minutes saved per document<br>Sales | 40 | 26 | 8<br>Legal | 25 | 8 | 4<br>Customer Support | 60 | 45 | 11<br>Product | 35 | 21 | 7</p><p>Note: A document was \"accepted without revision\" only when a bilingual reviewer made no wording changes.</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><h4>DOCUMENT 2 - MESSAGE CHAIN</h4><p>09:10 - Hana: The translation pilot ends Friday. Which team should receive the first ten full licenses?<br>09:14 - Omar: Customer Support had the strongest acceptance rate and saved the most time per document.<br>09:18 - Hana: Agreed. Legal should continue with reviewer-only access because contract wording still required frequent changes.<br>09:22 - Omar: I will ask IT to activate the ten licenses on Monday and schedule a two-week follow-up review.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_105_q568",
          "qNum": 568,
          "q": "Which department tested the most documents?",
          "options": [
            "A. Customer Support",
            "B. Sales",
            "C. Product",
            "D. Legal"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Customer Support — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_105_q569",
          "qNum": 569,
          "q": "What percentage of Customer Support documents were accepted without revision?",
          "options": [
            "A. 75%",
            "B. 60%",
            "C. 45%",
            "D. 80%"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. 75% — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_105_q570",
          "qNum": 570,
          "q": "Why will Legal receive reviewer-only access?",
          "options": [
            "A. Its documents often needed wording changes",
            "B. It tested more documents than Support",
            "C. It saved eleven minutes per document",
            "D. It requested fewer than ten licenses"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Its documents often needed wording changes — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_105_q571",
          "qNum": 571,
          "q": "What will most likely happen on Monday?",
          "options": [
            "A. Customer Support licenses will be activated",
            "B. The pilot results will be deleted",
            "C. Legal will receive ten full licenses",
            "D. All reviewers will stop checking translations"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Customer Support licenses will be activated — Câu hỏi suy luận — dựa vào dữ kiện liên kết giữa các câu/đoạn trong bài."
        }
      ]
    }
  ],
  "oceanP7Triple": [
    {
      "setId": "ocean_p7_031",
      "part": 7,
      "test": "Open TOEIC Practice · Set 31",
      "topic": "Part 7 · Triple passage",
      "passageType": "triple",
      "qRange": "283-286",
      "docType": "triple passage",
      "instruction": "Questions 283-286 refer to the following triple passage.",
      "passageTitle": "Triple Passage — Riverside Trade Fair Setup",
      "passageContent": "<article><p>E-MAIL<br>From: Mei Lin, Event Coordinator<br>To: Rafael Ortiz, Harbor Display Rentals<br>Subject: Riverside Trade Fair Setup</p><p>Mr. Ortiz,<br>Our booth area at the Riverside Trade Fair will be available one day earlier than expected. Could the six modular display tables be delivered on Tuesday afternoon instead of Wednesday morning? The catalog stands can still arrive on Wednesday. Please let me know if changing the table delivery would affect the installation fee.</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><p>TEXT MESSAGE<br>Rafael Ortiz: Tuesday delivery is possible. Because our crew is already scheduled nearby that afternoon, there will be no additional fee. However, the catalog stands are stored at a different warehouse and cannot be delivered until Wednesday.<br>Mei Lin: That works. Please send the revised delivery note to procurement.</p><p>DELIVERY NOTE<br>Client: BrightPath Training<br>Items: 6 modular display tables, 4 catalog stands<br>Delivery: Tables Tuesday 3:00 P.M.; catalog stands Wednesday 9:30 A.M.<br>Installation fee: Included<br>Special note: Tables must be placed along the north wall before carpet installation begins.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_031_q283",
          "qNum": 283,
          "q": "Why did Ms. Lin contact Mr. Ortiz?",
          "options": [
            "A. To ask about changing a delivery schedule",
            "B. To request a refund for damaged items",
            "C. To invite him to a product demonstration",
            "D. To confirm a hotel reservation"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. To ask about changing a delivery schedule — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_031_q284",
          "qNum": 284,
          "q": "What will not be delivered on Tuesday?",
          "options": [
            "A. Catalog stands",
            "B. Display tables",
            "C. Carpet samples",
            "D. Procurement forms"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Catalog stands — Câu hỏi loại trừ (NOT/EXCEPT) — phương án này không đúng hoặc không được đề cập trong bài."
        },
        {
          "id": "ocean_p7_031_q285",
          "qNum": 285,
          "q": "According to the text message, why is there no additional fee?",
          "options": [
            "A. A crew will already be working nearby",
            "B. The client reduced the number of tables",
            "C. The warehouse manager approved a discount",
            "D. The delivery note was sent electronically"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. A crew will already be working nearby — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_031_q286",
          "qNum": 286,
          "q": "What does Ms. Lin ask Mr. Ortiz to send?",
          "options": [
            "A. A revised delivery note",
            "B. A new carpet invoice",
            "C. A product catalog",
            "D. A warehouse map"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. A revised delivery note — Câu hỏi chi tiết cụ thể (ai/ở đâu/nội dung gì) đối chiếu từ khóa trong bài."
        }
      ]
    },
    {
      "setId": "ocean_p7_038",
      "part": 7,
      "test": "Open TOEIC Practice · Set 38",
      "topic": "Part 7 · Triple passage",
      "passageType": "triple",
      "qRange": "305-309",
      "docType": "triple passage",
      "instruction": "Questions 305-309 refer to the following triple passage.",
      "passageTitle": "Triple Passage — Relocation Reminder",
      "passageContent": "<article><p>NOTICE<br>Harbor Analytics will relocate its marketing department to the twelfth floor on June 14. Moving crates will be delivered to employees on June 10. All computers must be disconnected by 5 P.M. on June 13. On the morning of June 14, temporary workstations will be available in the training room.</p><p>SCHEDULE<br>June 10: Crates delivered<br>June 13, 5 P.M.: Computers disconnected<br>June 14, 9 A.M.: Temporary workstations open<br>June 14, noon: Badge access activated on the twelfth floor</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><p>E-MAIL<br>From: Facilities Department<br>To: Marketing Staff<br>Subject: Relocation Reminder</p><p>Please attach the printed labels to your crates before leaving on June 13. Fragile items, such as awards or personal electronics, should be carried by employees. Client meetings scheduled for June 14 should take place in the reception area on the eleventh floor. Your phone extensions will remain the same after the move.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_038_q305",
          "qNum": 305,
          "q": "What is the main purpose of the notice?",
          "options": [
            "A. To explain relocation arrangements",
            "B. To announce a new hiring policy",
            "C. To request budget estimates",
            "D. To describe a client survey"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. To explain relocation arrangements — Câu hỏi mục đích/ý chính — kiểm tra phần tiêu đề (Subject) và đoạn mở đầu."
        },
        {
          "id": "ocean_p7_038_q306",
          "qNum": 306,
          "q": "When must employees disconnect their computers?",
          "options": [
            "A. By 5 P.M. on June 13",
            "B. At noon on June 14",
            "C. On June 10",
            "D. After client meetings"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. By 5 P.M. on June 13 — Câu hỏi chi tiết mốc thời gian/tần suất được nêu trực tiếp trong văn bản."
        },
        {
          "id": "ocean_p7_038_q307",
          "qNum": 307,
          "q": "Where should client meetings be held on June 14?",
          "options": [
            "A. In the reception area on the eleventh floor",
            "B. In the training room",
            "C. On the twelfth floor",
            "D. In the marketing department"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. In the reception area on the eleventh floor — Câu hỏi chi tiết cụ thể (ai/ở đâu/nội dung gì) đối chiếu từ khóa trong bài."
        },
        {
          "id": "ocean_p7_038_q308",
          "qNum": 308,
          "q": "What should employees carry themselves?",
          "options": [
            "A. Fragile personal items",
            "B. Printed labels",
            "C. Moving crates",
            "D. Office phones"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Fragile personal items — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_038_q309",
          "qNum": 309,
          "q": "What will remain unchanged after the move?",
          "options": [
            "A. Phone extensions",
            "B. Badge access times",
            "C. Client meeting rooms",
            "D. Computer locations"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Phone extensions — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_041",
      "part": 7,
      "test": "Open TOEIC Practice · Set 41",
      "topic": "Part 7 · Triple passage",
      "passageType": "triple",
      "qRange": "320-324",
      "docType": "triple passage",
      "instruction": "Questions 320-324 refer to the following triple passage.",
      "passageTitle": "Triple Passage — Lobby Renovation Reminder",
      "passageContent": "<article><p>NOTICE<br>Building Lobby Renovation<br>From July 8 through July 12, the main lobby of the Hartwell Building will be closed for flooring replacement. Visitors and tenants should use the east entrance beside the parking garage. Security staff will be stationed there from 7 A.M. to 7 P.M.</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><p>E-MAIL<br>From: Maya Chen, Hartwell Property Management<br>To: Tenant Representatives<br>Subject: Lobby Renovation Reminder<br>Please remind your teams that deliveries must also be routed through the east entrance next week. Freight elevator access will remain available, but delivery drivers must check in with security before unloading items.</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><p>TEXT MESSAGE<br>Carlos: We have a large printer arriving Tuesday morning. Will the freight elevator be open then?<br>Maya: Yes, but tell the driver to arrive after 9 A.M. The security desk will have the delivery pass ready.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_041_q320",
          "qNum": 320,
          "q": "What is the purpose of the notice?",
          "options": [
            "A. To explain a temporary entrance change",
            "B. To announce the opening of a new branch",
            "C. To request updated employee records",
            "D. To advertise a weekend furniture sale"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. To explain a temporary entrance change — Câu hỏi mục đích/ý chính — kiểm tra phần tiêu đề (Subject) và đoạn mở đầu."
        },
        {
          "id": "ocean_p7_041_q321",
          "qNum": 321,
          "q": "When will the main lobby be closed?",
          "options": [
            "A. From July 8 through July 12",
            "B. Only on Tuesday morning",
            "C. From 7 P.M. to 9 A.M.",
            "D. After the printer is delivered"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. From July 8 through July 12 — Câu hỏi chi tiết mốc thời gian/tần suất được nêu trực tiếp trong văn bản."
        },
        {
          "id": "ocean_p7_041_q322",
          "qNum": 322,
          "q": "What should delivery drivers do before unloading items?",
          "options": [
            "A. Check in with security",
            "B. Call Carlos directly",
            "C. Park beside the main lobby",
            "D. Use the passenger elevator"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Check in with security — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_041_q323",
          "qNum": 323,
          "q": "What is suggested about Carlos?",
          "options": [
            "A. He works for a tenant in the Hartwell Building",
            "B. He manages the building security team",
            "C. He is replacing the lobby flooring",
            "D. He will close the east entrance on Tuesday"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. He works for a tenant in the Hartwell Building — Câu hỏi suy luận — dựa vào dữ kiện liên kết giữa các câu/đoạn trong bài."
        },
        {
          "id": "ocean_p7_041_q324",
          "qNum": 324,
          "q": "Why does Maya mention 9 A.M. in the text message?",
          "options": [
            "A. To give a suitable delivery arrival time",
            "B. To state when the lobby reopens",
            "C. To schedule a tenant meeting",
            "D. To confirm when flooring work ends"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. To give a suitable delivery arrival time — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_045",
      "part": 7,
      "test": "Open TOEIC Practice · Set 45",
      "topic": "Part 7 · Triple passage",
      "passageType": "triple",
      "qRange": "333-336",
      "docType": "triple passage",
      "instruction": "Questions 333-336 refer to the following triple passage.",
      "passageTitle": "Triple Passage — Digital Badge Pilot",
      "passageContent": "<article><p>E-MAIL<br>From: Jordan Lee, Workplace Technology<br>To: Harbor Point Staff<br>Subject: Digital Badge Pilot</p><p>From July 8 to July 22, employees in the Facilities and Visitor Services teams will test a digital badge stored in the company mobile app. The badge can unlock the west entrance and check in guests at the reception kiosk. Employees should keep their physical badge during the trial. Feedback forms must be submitted by July 25.</p><p>PROJECT UPDATE<br>The pilot will be expanded company-wide only if the app works reliably on older phones. A low-power setting is scheduled for release before the next phase. Contractors are not included in the pilot because temporary physical badges are still required for their access records.</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><p>CHAT MESSAGE<br>Lina: I tested the digital badge yesterday. It opened the west entrance, but my phone battery dropped faster than usual.<br>Jordan: Thanks. The low-power setting should address that. Please note it in your feedback form.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_045_q333",
          "qNum": 333,
          "q": "What is the purpose of the e-mail?",
          "options": [
            "A. To announce a digital badge pilot",
            "B. To cancel the mobile app project",
            "C. To introduce a new parking policy",
            "D. To request visitor feedback"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. To announce a digital badge pilot — Câu hỏi mục đích/ý chính — kiểm tra phần tiêu đề (Subject) và đoạn mở đầu."
        },
        {
          "id": "ocean_p7_045_q334",
          "qNum": 334,
          "q": "Which teams will participate in the pilot?",
          "options": [
            "A. Facilities and Visitor Services",
            "B. Finance and Accounting",
            "C. Sales and Marketing",
            "D. Legal and Purchasing"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Facilities and Visitor Services — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_045_q335",
          "qNum": 335,
          "q": "What concern does Lina raise about the digital badge?",
          "options": [
            "A. It may use phone battery quickly",
            "B. It cannot open the west entrance",
            "C. It stores visitor names incorrectly",
            "D. It does not appear in the mobile app"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. It may use phone battery quickly — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_045_q336",
          "qNum": 336,
          "q": "What is scheduled before the next phase of the pilot?",
          "options": [
            "A. A low-power setting will be released",
            "B. The reception kiosk will be removed",
            "C. Contractors will receive mobile phones",
            "D. The west entrance will be closed"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. A low-power setting will be released — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_048",
      "part": 7,
      "test": "Open TOEIC Practice · Set 48",
      "topic": "Part 7 · Triple passage",
      "passageType": "triple",
      "qRange": "344-348",
      "docType": "triple passage",
      "instruction": "Questions 344-348 refer to the following triple passage.",
      "passageTitle": "Triple Passage — Desk-Booking Pilot",
      "passageContent": "<article><p>E-MAIL<br>From: Naomi Clark, Workplace Services<br>To: All Employees<br>Subject: Desk-Booking Pilot</p><p>From September 9 to October 4, employees on the third floor will test a desk-booking feature in the company app. The feature allows staff members to reserve a workstation up to five days in advance. Employees who need dual monitors should choose desks marked with a blue icon. Please submit comments through the feedback form by October 7.</p><p>FAQ EXCERPT<br>Q: Can I reserve a desk for a visitor?<br>A: No. Visitor workstations must still be requested through Reception because guest access badges are issued separately.</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><p>CHAT MESSAGE<br>Ravi: I booked desk 3B for Thursday, but I need dual monitors for a design review.<br>Naomi: Please switch to a desk with a blue icon. Desk 3B has only one monitor.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_048_q344",
          "qNum": 344,
          "q": "What is the purpose of the first e-mail?",
          "options": [
            "A. To announce a pilot of desk-booking software",
            "B. To cancel a workplace seminar",
            "C. To introduce a new cafeteria menu",
            "D. To request travel reimbursements"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. To announce a pilot of desk-booking software — Câu hỏi mục đích/ý chính — kiểm tra phần tiêu đề (Subject) và đoạn mở đầu."
        },
        {
          "id": "ocean_p7_048_q345",
          "qNum": 345,
          "q": "How far in advance can employees reserve a workstation?",
          "options": [
            "A. Up to five days",
            "B. Up to seven days",
            "C. One month",
            "D. Only on the same day"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Up to five days — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_048_q346",
          "qNum": 346,
          "q": "What should Ravi do?",
          "options": [
            "A. Reserve a desk marked with a blue icon",
            "B. Request a visitor badge from Reception",
            "C. Submit travel expenses",
            "D. Cancel the design review"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Reserve a desk marked with a blue icon — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_048_q347",
          "qNum": 347,
          "q": "Why can employees not reserve desks for visitors in the app?",
          "options": [
            "A. Guest access badges are handled separately",
            "B. Visitors are not allowed on the third floor",
            "C. The app does not work in Reception",
            "D. All visitor desks have dual monitors"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Guest access badges are handled separately — Câu hỏi loại trừ (NOT/EXCEPT) — phương án này không đúng hoặc không được đề cập trong bài."
        },
        {
          "id": "ocean_p7_048_q348",
          "qNum": 348,
          "q": "When should employees submit feedback?",
          "options": [
            "A. By October 7",
            "B. On September 9",
            "C. On Thursday",
            "D. Five days before reserving"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. By October 7 — Câu hỏi chi tiết mốc thời gian/tần suất được nêu trực tiếp trong văn bản."
        }
      ]
    },
    {
      "setId": "ocean_p7_052",
      "part": 7,
      "test": "Open TOEIC Practice · Set 52",
      "topic": "Part 7 · Triple passage",
      "passageType": "triple",
      "qRange": "359-362",
      "docType": "triple passage",
      "instruction": "Questions 359-362 refer to the following triple passage.",
      "passageTitle": "Triple Passage — Catalog Images",
      "passageContent": "<article><p>E-mail 1</p><p>To: Marcus Lee, Product Design<br>From: Priya Shah, Marketing<br>Subject: Catalog Images</p><p>Hi Marcus,<br>Could you send updated product photos for the new desk lamps by Thursday afternoon? The current images show the older power switch, and the catalog draft must be finalized on Friday.</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><p>E-mail 2</p><p>To: Priya Shah<br>From: Marcus Lee<br>Subject: Re: Catalog Images</p><p>Hi Priya,<br>I can send the photos by noon on Thursday. However, the silver model will not be photographed until next week because the prototype is still being tested. Should we use a drawing of that model for now?</p><p>Catalog Production Note</p><p>If a final product photo is not available, the marketing team may use an approved technical drawing. Any drawing used in a customer catalog must include a caption stating that the final appearance may vary slightly.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_052_q359",
          "qNum": 359,
          "q": "What is the purpose of the first e-mail?",
          "options": [
            "A. To request updated product photos",
            "B. To complain about a late invoice",
            "C. To announce a store opening",
            "D. To cancel a design workshop"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. To request updated product photos — Câu hỏi mục đích/ý chính — kiểm tra phần tiêu đề (Subject) và đoạn mở đầu."
        },
        {
          "id": "ocean_p7_052_q360",
          "qNum": 360,
          "q": "Why is the current image unsuitable?",
          "options": [
            "A. It shows an older power switch",
            "B. It is too dark to print",
            "C. It includes the wrong price",
            "D. It was taken in a warehouse"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. It shows an older power switch — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_052_q361",
          "qNum": 361,
          "q": "What does Marcus suggest for the silver model?",
          "options": [
            "A. Using a drawing temporarily",
            "B. Removing it from the catalog",
            "C. Changing its power switch",
            "D. Photographing it on Friday"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Using a drawing temporarily — Câu hỏi chi tiết cụ thể (ai/ở đâu/nội dung gì) đối chiếu từ khóa trong bài."
        },
        {
          "id": "ocean_p7_052_q362",
          "qNum": 362,
          "q": "According to the production note, what must be added if a drawing is used?",
          "options": [
            "A. A caption about possible appearance differences",
            "B. A discount code for customers",
            "C. A list of prototype test results",
            "D. A photograph of the older switch"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. A caption about possible appearance differences — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_074",
      "part": 7,
      "test": "Open TOEIC Practice · Set 74",
      "topic": "Part 7 · Triple passage",
      "passageType": "triple",
      "qRange": "447-450",
      "docType": "triple passage",
      "instruction": "Questions 447-450 refer to the following triple passage.",
      "passageTitle": "Triple Passage — School Groups",
      "passageContent": "<article><p>Notice</p><p>The Harbor Museum will begin timed-entry reservations for weekend visitors on June 1. Visitors may enter within thirty minutes of their reserved time. Members may reserve tickets two weeks earlier than nonmembers.</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><p>E-mail</p><p>To: Visitor Services Team<br>From: Elena Park<br>Subject: School Groups</p><p>Several teachers have asked whether school groups must use timed-entry reservations on Saturdays. Please explain that groups of fifteen or more should use the group request form instead. The education office will assign arrival times after reviewing bus schedules.</p><p>Form Instructions</p><p>Group request forms must be submitted at least ten business days before the visit. Requests should include the school name, grade level, number of students, number of adults, and whether the group plans to attend a workshop.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_074_q447",
          "qNum": 447,
          "q": "What change begins on June 1?",
          "options": [
            "A. Timed-entry reservations for weekend visitors",
            "B. A new bus schedule for all schools",
            "C. Free admission for nonmembers",
            "D. A weekday-only museum policy"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Timed-entry reservations for weekend visitors — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_074_q448",
          "qNum": 448,
          "q": "How are school groups of fifteen or more handled?",
          "options": [
            "A. They should submit a group request form",
            "B. They must reserve tickets as nonmembers",
            "C. They may enter any time after noon",
            "D. They are not allowed on Saturdays"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. They should submit a group request form — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_074_q449",
          "qNum": 449,
          "q": "Who assigns arrival times for school groups?",
          "options": [
            "A. The education office",
            "B. The teachers",
            "C. The membership office",
            "D. Weekend visitors"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. The education office — Câu hỏi chi tiết cụ thể (ai/ở đâu/nội dung gì) đối chiếu từ khóa trong bài."
        },
        {
          "id": "ocean_p7_074_q450",
          "qNum": 450,
          "q": "What must be included on the group request form?",
          "options": [
            "A. Whether the group plans to attend a workshop",
            "B. The names of every museum member",
            "C. The exact thirty-minute entry window",
            "D. A list of nonmember visitors"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Whether the group plans to attend a workshop — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_075",
      "part": 7,
      "test": "Open TOEIC Practice · Set 75",
      "topic": "Part 7 · Triple passage",
      "passageType": "triple",
      "qRange": "451-454",
      "docType": "triple passage",
      "instruction": "Questions 451-454 refer to the following triple passage.",
      "passageTitle": "Triple Passage — Product Page",
      "passageContent": "<article><p>Product Page</p><p>The NomaDesk Flex Chair includes adjustable armrests, a breathable back panel, and a five-year frame warranty. Assembly usually takes twenty minutes and requires no tools. Bulk orders of ten or more chairs qualify for free delivery.</p><p>Customer Review</p><p>The chair is comfortable, and assembly was easy. However, our office ordered twelve chairs in gray, and two arrived in blue. Customer service responded quickly and said replacements would ship after they verified the original order.</p><p>Return Policy</p><p>Color errors must be reported within seven days of delivery. Customers should provide the order number and a photograph of the item received. Replacement items are shipped without additional delivery charges once the error is confirmed.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_075_q451",
          "qNum": 451,
          "q": "Which feature is mentioned on the product page?",
          "options": [
            "A. Adjustable armrests",
            "B. A ten-year fabric warranty",
            "C. Built-in charging ports",
            "D. Required professional assembly"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Adjustable armrests — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_075_q452",
          "qNum": 452,
          "q": "Why did the reviewer contact customer service?",
          "options": [
            "A. Two chairs arrived in the wrong color",
            "B. The chairs required tools to assemble",
            "C. The order did not qualify for free delivery",
            "D. The frame warranty had expired"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Two chairs arrived in the wrong color — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_075_q453",
          "qNum": 453,
          "q": "What information is required for a color-error report?",
          "options": [
            "A. The order number and a photograph",
            "B. A repair invoice and warranty card",
            "C. The name of the delivery driver",
            "D. A list of office employees"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. The order number and a photograph — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_075_q454",
          "qNum": 454,
          "q": "What can be inferred about the office's delivery charge for replacements?",
          "options": [
            "A. It should not pay an additional delivery charge after confirmation",
            "B. It must pay because the order had twelve chairs",
            "C. It will pay only if assembly took over twenty minutes",
            "D. It must buy ten more chairs first"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. It should not pay an additional delivery charge after confirmation — Câu hỏi suy luận — dựa vào dữ kiện liên kết giữa các câu/đoạn trong bài."
        }
      ]
    },
    {
      "setId": "ocean_p7_076",
      "part": 7,
      "test": "Open TOEIC Practice · Set 76",
      "topic": "Part 7 · Triple passage",
      "passageType": "triple",
      "qRange": "455-458",
      "docType": "triple passage",
      "instruction": "Questions 455-458 refer to the following triple passage.",
      "passageTitle": "Triple Passage — Internal Post",
      "passageContent": "<article><p>Internal Post</p><p>The office cafeteria will test a pre-order lunch system from August 5 to August 16. Employees may order meals through the company app before 10 A.M. and pick them up between noon and 1 P.M. The test is intended to reduce lines during the busiest lunch period.</p><p>Survey Result</p><p>In last month's facilities survey, 62 percent of employees said cafeteria lines were too long on Tuesdays and Thursdays. Only 18 percent said menu variety was the main issue.</p><p>Manager Message</p><p>Please encourage your teams to use the pre-order feature, especially on Tuesdays and Thursdays. We need enough participation to decide whether to continue the system after the trial. Employees who forget to pre-order may still buy lunch in person, but regular lines may remain long.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_076_q455",
          "qNum": 455,
          "q": "Why is the pre-order system being tested?",
          "options": [
            "A. To reduce lunch lines",
            "B. To expand menu variety first",
            "C. To close the cafeteria at noon",
            "D. To replace the company app"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. To reduce lunch lines — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_076_q456",
          "qNum": 456,
          "q": "When must employees place pre-orders?",
          "options": [
            "A. Before 10 A.M.",
            "B. Between noon and 1 P.M.",
            "C. After August 16",
            "D. Only on Mondays"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Before 10 A.M. — Câu hỏi chi tiết mốc thời gian/tần suất được nêu trực tiếp trong văn bản."
        },
        {
          "id": "ocean_p7_076_q457",
          "qNum": 457,
          "q": "Which days most need participation?",
          "options": [
            "A. Tuesdays and Thursdays",
            "B. Mondays and Fridays",
            "C. Weekends",
            "D. Every day after August 16"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Tuesdays and Thursdays — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_076_q458",
          "qNum": 458,
          "q": "What is suggested about employees who forget to pre-order?",
          "options": [
            "A. They may still buy lunch in person",
            "B. They cannot enter the cafeteria",
            "C. They must wait until August 16",
            "D. They will receive a survey form"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. They may still buy lunch in person — Câu hỏi suy luận — dựa vào dữ kiện liên kết giữa các câu/đoạn trong bài."
        }
      ]
    },
    {
      "setId": "ocean_p7_077",
      "part": 7,
      "test": "Open TOEIC Practice · Set 77",
      "topic": "Part 7 · Triple passage",
      "passageType": "triple",
      "qRange": "459-462",
      "docType": "triple passage",
      "instruction": "Questions 459-462 refer to the following triple passage.",
      "passageTitle": "Triple Passage — Accessibility Question",
      "passageContent": "<article><p>Press Release</p><p>Lumen Transit will add real-time crowding information to its train app next month. The feature will estimate how full each train car is using weight sensors and recent boarding data.</p><h4>FAQ</h4><p>Does the app identify individual passengers?<br>No. The system estimates crowding levels and does not collect names, ticket numbers, or phone locations.</p><p>Customer E-mail</p><p>To: Lumen Transit Support<br>From: Jordan Wells<br>Subject: Accessibility Question</p><p>I use a wheelchair and usually board the first car because it has a wider space near the door. Will the new crowding feature show information for each car separately, or only for the whole train? If it only shows the whole train, it may not help passengers like me choose the most accessible car.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_077_q459",
          "qNum": 459,
          "q": "What new feature is Lumen Transit adding?",
          "options": [
            "A. Real-time crowding information",
            "B. Mobile ticket refunds",
            "C. Passenger name lookup",
            "D. Wheelchair repair reservations"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Real-time crowding information — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_077_q460",
          "qNum": 460,
          "q": "What does the FAQ emphasize?",
          "options": [
            "A. The system does not identify individual passengers",
            "B. The app collects phone locations",
            "C. Ticket numbers will be displayed",
            "D. Only wheelchair users can use the feature"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. The system does not identify individual passengers — Câu hỏi chi tiết cụ thể (ai/ở đâu/nội dung gì) đối chiếu từ khóa trong bài."
        },
        {
          "id": "ocean_p7_077_q461",
          "qNum": 461,
          "q": "Why does Jordan ask about information for each car?",
          "options": [
            "A. Jordan needs to choose an accessible car",
            "B. Jordan wants to repair a weight sensor",
            "C. Jordan lost a ticket number",
            "D. Jordan works for Lumen Transit Support"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Jordan needs to choose an accessible car — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_077_q462",
          "qNum": 462,
          "q": "What information is NOT used to estimate crowding?",
          "options": [
            "A. Passenger phone locations",
            "B. Weight sensors",
            "C. Recent boarding data",
            "D. Train car fullness estimates"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Passenger phone locations — Câu hỏi loại trừ (NOT/EXCEPT) — phương án này không đúng hoặc không được đề cập trong bài."
        }
      ]
    },
    {
      "setId": "ocean_p7_078",
      "part": 7,
      "test": "Open TOEIC Practice · Set 78",
      "topic": "Part 7 · Triple passage",
      "passageType": "triple",
      "qRange": "463-466",
      "docType": "triple passage",
      "instruction": "Questions 463-466 refer to the following triple passage.",
      "passageTitle": "Triple Passage — Newsletter",
      "passageContent": "<article><p>Newsletter</p><p>The Riverfront Business District will sponsor a Saturday clean-up event on September 14. Volunteers will remove litter from sidewalks, plant flowers near storefronts, and report damaged street signs. Businesses that send at least three volunteers will be listed on the district website.</p><p>Volunteer Sign-up Note</p><p>Tools and gloves will be provided, but volunteers should bring refillable water bottles. Check-in begins at 8:30 A.M. behind the public library. The planting team will leave first because flowers must be placed before temperatures rise.</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><p>E-mail</p><p>To: District Office<br>From: May Chen, Owner of Chen Books</p><p>I have two employees available for the clean-up event, and I can join after opening the store at 9 A.M. If we arrive after the planting team leaves, can we still help with sidewalk litter or sign reports? We would still like Chen Books to be included on the website if our three volunteers are accepted.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_078_q463",
          "qNum": 463,
          "q": "What is one activity planned for the event?",
          "options": [
            "A. Reporting damaged street signs",
            "B. Repairing library computers",
            "C. Delivering books to schools",
            "D. Painting all storefronts"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Reporting damaged street signs — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_078_q464",
          "qNum": 464,
          "q": "What should volunteers bring?",
          "options": [
            "A. Refillable water bottles",
            "B. Gloves and tools",
            "C. Street sign repair kits",
            "D. Printed website listings"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Refillable water bottles — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_078_q465",
          "qNum": 465,
          "q": "Why might May's group miss the planting activity?",
          "options": [
            "A. May cannot arrive until after opening her store",
            "B. The flowers will be delivered late",
            "C. The library will open at noon",
            "D. Only district staff may plant flowers"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. May cannot arrive until after opening her store — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_078_q466",
          "qNum": 466,
          "q": "What does May hope will happen?",
          "options": [
            "A. Chen Books will be listed on the district website",
            "B. The check-in location will move to her store",
            "C. Her employees will repair all signs",
            "D. The event will be postponed until noon"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Chen Books will be listed on the district website — Câu hỏi chi tiết cụ thể (ai/ở đâu/nội dung gì) đối chiếu từ khóa trong bài."
        }
      ]
    },
    {
      "setId": "ocean_p7_087",
      "part": 7,
      "test": "Open TOEIC Practice · Set 87",
      "topic": "Part 7 · Triple passage",
      "passageType": "triple",
      "qRange": "497-499",
      "docType": "triple passage",
      "instruction": "Questions 497-499 refer to the following triple passage.",
      "passageTitle": "Triple Passage — August 14 reservation",
      "passageContent": "<article><p>DOCUMENT 1 — FACILITY NOTICE</p><p>The North Annex will be closed from August 12 through August 16 while its ventilation controls are replaced. Evening workshops normally held there will move to the Harbor Room, except for the August 14 tax seminar, which will be streamed online only. Desk reservations that extend past 6:00 P.M. will be shortened automatically, and fees for the canceled hours will be returned.</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><p>DOCUMENT 2 — PROGRAM SCHEDULE</p><p>August 13, 6:30 P.M. — Resume Clinic — North Annex<br>August 14, 7:00 P.M. — Small-Business Tax Seminar — North Annex<br>August 16, 6:00 P.M. — Founder Networking Session — North Annex</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><p>DOCUMENT 3 — E-MAIL</p><p>From: Dana Wu<br>To: Member Services<br>Subject: August 14 reservation</p><p>I reserved a desk in the North Annex from 5:00 to 8:00 P.M. on August 14 so I could finish a client proposal and then attend the tax seminar. I understand that the building work affects the evening, but I am unsure whether the desk area closes before 6:00. Please confirm how much of my reservation remains and where I should go for the seminar.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_087_q497",
          "qNum": 497,
          "q": "Which event will not be held in person?",
          "options": [
            "A. The Resume Clinic",
            "B. The tax seminar",
            "C. The networking session",
            "D. The ventilation inspection"
          ],
          "ans": 1,
          "ansLetter": "B",
          "explanation_vi": "Đáp án đúng: B. The tax seminar — Câu hỏi loại trừ (NOT/EXCEPT) — phương án này không đúng hoặc không được đề cập trong bài."
        },
        {
          "id": "ocean_p7_087_q498",
          "qNum": 498,
          "q": "What will most likely happen to Ms. Wu's desk reservation?",
          "options": [
            "A. It will be moved to the Harbor Room",
            "B. It will remain unchanged until 8:00 P.M.",
            "C. It will end at 6:00 P.M. with a partial refund",
            "D. It will be canceled for the entire day"
          ],
          "ans": 2,
          "ansLetter": "C",
          "explanation_vi": "Đáp án đúng: C. It will end at 6:00 P.M. with a partial refund — Câu hỏi suy luận — dựa vào dữ kiện liên kết giữa các câu/đoạn trong bài."
        },
        {
          "id": "ocean_p7_087_q499",
          "qNum": 499,
          "q": "Why did Ms. Wu write the e-mail?",
          "options": [
            "A. To request a ventilation repair",
            "B. To clarify how the closure affects two plans",
            "C. To register for the Resume Clinic",
            "D. To complain about a missing refund"
          ],
          "ans": 1,
          "ansLetter": "B",
          "explanation_vi": "Đáp án đúng: B. To clarify how the closure affects two plans — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_088",
      "part": 7,
      "test": "Open TOEIC Practice · Set 88",
      "topic": "Part 7 · Triple passage",
      "passageType": "triple",
      "qRange": "500-502",
      "docType": "triple passage",
      "instruction": "Questions 500-502 refer to the following triple passage.",
      "passageTitle": "Triple Passage — Scheduled deliveries: 250",
      "passageContent": "<article><p>DOCUMENT 1 — PILOT TERMS</p><p>BrightRoute will receive the full monthly service fee if at least 96 percent of scheduled deliveries arrive within the promised two-hour window. If performance is between 92 and 95.9 percent, the client receives a 10 percent credit. Performance below 92 percent results in a 20 percent credit. Deliveries delayed by a documented building evacuation are excluded from the calculation.</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><p>DOCUMENT 2 — JUNE DASHBOARD</p><p>Scheduled deliveries: 250<br>Within promised window: 237<br>Late deliveries: 13<br>Late because of documented building evacuation: 5<br>Invoice issued: Full monthly fee</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><p>DOCUMENT 3 — MESSAGE</p><p>Nora: The invoice does not show a service credit, but the dashboard's first percentage is only 94.8.<br>Eli: That figure uses all 250 deliveries. The contract says to remove documented evacuation delays from the calculation.<br>Nora: Right. I'll add a note showing the adjusted calculation before approving the invoice.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_088_q500",
          "qNum": 500,
          "q": "According to Document 1, when is a delivery excluded from the performance calculation?",
          "options": [
            "A. When it arrives outside business hours",
            "B. When an evacuation caused a documented delay",
            "C. When the customer changes the address",
            "D. When the invoice has already been issued"
          ],
          "ans": 1,
          "ansLetter": "B",
          "explanation_vi": "Đáp án đúng: B. When an evacuation caused a documented delay — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_088_q501",
          "qNum": 501,
          "q": "What adjusted performance rate should Nora add to her note?",
          "options": [
            "A. 92.8 percent",
            "B. 94.8 percent",
            "C. 96.7 percent",
            "D. 98.0 percent"
          ],
          "ans": 2,
          "ansLetter": "C",
          "explanation_vi": "Đáp án đúng: C. 96.7 percent — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_088_q502",
          "qNum": 502,
          "q": "What is suggested about the June invoice?",
          "options": [
            "A. It correctly charges the full monthly fee",
            "B. It should include a 20 percent credit",
            "C. It covers fewer than 200 deliveries",
            "D. It was issued before the dashboard was prepared"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. It correctly charges the full monthly fee — Câu hỏi suy luận — dựa vào dữ kiện liên kết giữa các câu/đoạn trong bài."
        }
      ]
    },
    {
      "setId": "ocean_p7_091",
      "part": 7,
      "test": "Open TOEIC Practice · Set 91",
      "topic": "Part 7 · Triple passage",
      "passageType": "triple",
      "qRange": "510-514",
      "docType": "triple passage",
      "instruction": "Questions 510-514 refer to the following triple passage.",
      "passageTitle": "Triple Passage — Order #5821",
      "passageContent": "<article><p>DOCUMENT 1 — PRODUCT PAGE</p><p>QuietForm Interiors offers peel-and-place color samples for its acoustic wall panels. Samples are larger than standard paint chips and use the same fabric as the finished panels. Because screen colors may vary, customers are advised to order samples in several adjacent tones before selecting a panel color. Standard panel orders ship in three to five business days; express orders arrive within two business days.</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><p>DOCUMENT 2 — ORDER SUMMARY #5821</p><p>Customer: Lena Ortiz<br>Samples: Fog Gray, Harbor Blue, Moss Green — $0.00<br>Acoustic panels: Harbor Blue — 3 boxes — $180.00<br>Express shipping — $18.00<br>Total — $198.00</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><p>DOCUMENT 3 — E-MAIL</p><p>From: Lena Ortiz<br>To: QuietForm Customer Care<br>Subject: Order #5821</p><p>My order arrived this morning, but the three panel boxes are Fog Gray rather than Harbor Blue. The packing slip lists Harbor Blue, so the label and contents do not match. Please send the color I ordered and include two additional samples close to Harbor Blue. I like that shade, but I would like to compare nearby tones before installing the panels in our conference room.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_091_q510",
          "qNum": 510,
          "q": "In Document 1, the word “adjacent” is closest in meaning to",
          "options": [
            "A. nearby",
            "B. expensive",
            "C. popular",
            "D. upper"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. nearby — Câu hỏi từ đồng nghĩa theo ngữ cảnh trong đoạn văn."
        },
        {
          "id": "ocean_p7_091_q511",
          "qNum": 511,
          "q": "What are customers advised to do?",
          "options": [
            "A. Compare samples in similar colors",
            "B. Install samples as permanent panels",
            "C. Judge colors only from a computer screen",
            "D. Pay for each fabric sample"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Compare samples in similar colors — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_091_q512",
          "qNum": 512,
          "q": "What is most likely true about order #5821?",
          "options": [
            "A. It was scheduled to arrive within two business days",
            "B. It contained four boxes of panels",
            "C. It received free standard shipping",
            "D. It did not include any samples"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. It was scheduled to arrive within two business days — Câu hỏi suy luận — dựa vào dữ kiện liên kết giữa các câu/đoạn trong bài."
        },
        {
          "id": "ocean_p7_091_q513",
          "qNum": 513,
          "q": "Which color does Ms. Ortiz indicate that she prefers?",
          "options": [
            "A. Fog Gray",
            "B. Harbor Blue",
            "C. Moss Green",
            "D. No particular color"
          ],
          "ans": 1,
          "ansLetter": "B",
          "explanation_vi": "Đáp án đúng: B. Harbor Blue — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_091_q514",
          "qNum": 514,
          "q": "What problem does Ms. Ortiz mention?",
          "options": [
            "A. She received panels in the wrong color",
            "B. She was charged twice for shipping",
            "C. The samples were smaller than advertised",
            "D. The order arrived after the installation"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. She received panels in the wrong color — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_094",
      "part": 7,
      "test": "Open TOEIC Practice · Set 94",
      "topic": "Part 7 · Triple passage",
      "passageType": "triple",
      "qRange": "524-527",
      "docType": "triple passage",
      "instruction": "Questions 524-527 refer to the following triple passage.",
      "passageTitle": "Triple Passage — Monthly platform plan: $240",
      "passageContent": "<article><p>DOCUMENT 1 - INVOICE #C-771</p><p>Monthly platform plan: $240<br>Four additional user seats: $60<br>Priority support: $40<br>Service subtotal: $340<br>Reliability credit: -$34<br>Amount due: $306</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><h4>DOCUMENT 2 - RELIABILITY POLICY</h4><p>When a single verified outage exceeds two continuous hours, customers receive a credit equal to 10 percent of that month's service subtotal. Credits appear automatically on the next invoice.</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><h4>DOCUMENT 3 - E-MAIL</h4><p>From: Accounts Team<br>To: Morgan Lee</p><p>The monitoring report confirms that your workspace was unavailable for two hours and eighteen minutes on May 6. No action is required to receive the applicable credit. Please contact us only if the amount does not appear on invoice #C-771.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_094_q524",
          "qNum": 524,
          "q": "Why was a $34 credit applied?",
          "options": [
            "A. A verified outage lasted more than two hours",
            "B. Four user seats were removed",
            "C. Priority support was canceled",
            "D. The invoice was paid early"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. A verified outage lasted more than two hours — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_094_q525",
          "qNum": 525,
          "q": "How much did the four additional seats cost per seat?",
          "options": [
            "A. $15",
            "B. $10",
            "C. $34",
            "D. $60"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. $15 — Câu hỏi chi tiết cụ thể (ai/ở đâu/nội dung gì) đối chiếu từ khóa trong bài."
        },
        {
          "id": "ocean_p7_094_q526",
          "qNum": 526,
          "q": "What should Mr. Lee do to receive the credit?",
          "options": [
            "A. Nothing",
            "B. Submit an outage report",
            "C. Cancel priority support",
            "D. Pay a separate processing fee"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Nothing — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_094_q527",
          "qNum": 527,
          "q": "What was the amount due before the reliability credit?",
          "options": [
            "A. $340",
            "B. $306",
            "C. $300",
            "D. $374"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. $340 — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_096",
      "part": 7,
      "test": "Open TOEIC Practice · Set 96",
      "topic": "Part 7 · Triple passage",
      "passageType": "triple",
      "qRange": "532-535",
      "docType": "triple passage",
      "instruction": "Questions 532-535 refer to the following triple passage.",
      "passageTitle": "Triple Passage — Display Stand E: 12 in stock",
      "passageContent": "<article><h4>DOCUMENT 1 - PRODUCT AVAILABILITY</h4><p>Display Stand E: 12 in stock<br>Display Stand S: 5 in stock<br>Display Stand P: Out of stock; restock expected Friday</p><p>Substitutions require customer approval before shipment.</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><p>DOCUMENT 2 - PACKING SLIP #8842</p><p>Requested: 6 Display Stand S<br>Packed: 5 Display Stand S, 1 Display Stand E<br>Ship date: Thursday</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><h4>DOCUMENT 3 - CUSTOMER E-MAIL</h4><p>The shipment notice lists one Stand E, but I approved six Stand S units for the new branch. All six displays must match before installation on Monday. Please replace the substituted item and confirm whether the correct stand can arrive in time.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_096_q532",
          "qNum": 532,
          "q": "What problem does the customer mention?",
          "options": [
            "A. An unapproved substitute was packed",
            "B. The order contains only five items",
            "C. Installation was moved to Thursday",
            "D. All Stand S units are out of stock"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. An unapproved substitute was packed — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_096_q533",
          "qNum": 533,
          "q": "Why does the customer need six units of the same model?",
          "options": [
            "A. The displays must match",
            "B. Stand E cannot be assembled",
            "C. The branch opens on Thursday",
            "D. The order qualifies for a discount"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. The displays must match — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_096_q534",
          "qNum": 534,
          "q": "Which company rule was not followed?",
          "options": [
            "A. Obtaining approval for a substitution",
            "B. Shipping only on Fridays",
            "C. Keeping twelve Stand E units",
            "D. Installing products before delivery"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Obtaining approval for a substitution — Câu hỏi loại trừ (NOT/EXCEPT) — phương án này không đúng hoặc không được đề cập trong bài."
        },
        {
          "id": "ocean_p7_096_q535",
          "qNum": 535,
          "q": "What will the supplier most likely need to confirm?",
          "options": [
            "A. Whether another Stand S can arrive by Monday",
            "B. Whether Stand P can be delivered Thursday",
            "C. Whether the customer wants fewer displays",
            "D. Whether installation can begin without any stands"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Whether another Stand S can arrive by Monday — Câu hỏi suy luận — dựa vào dữ kiện liên kết giữa các câu/đoạn trong bài."
        }
      ]
    },
    {
      "setId": "ocean_p7_098",
      "part": 7,
      "test": "Open TOEIC Practice · Set 98",
      "topic": "Part 7 · Triple passage",
      "passageType": "triple",
      "qRange": "540-543",
      "docType": "triple passage",
      "instruction": "Questions 540-543 refer to the following triple passage.",
      "passageTitle": "Triple Passage — Dinner: $52",
      "passageContent": "<article><h4>DOCUMENT 1 - TRAVEL EXPENSE POLICY</h4><p>Meals are reimbursed up to $45 per traveler per day. Airport-to-hotel taxi fares are eligible when accompanied by a receipt. Software subscriptions must be charged to the employee's project budget rather than the travel account.</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><p>DOCUMENT 2 - CLAIM #T-206</p><p>Dinner: $52<br>Airport-to-hotel taxi: $38 | Receipt attached<br>One-month transcription subscription: $29<br>Claim total: $119</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><h4>DOCUMENT 3 - MANAGER'S NOTE</h4><p>Please reduce the dinner request to the daily limit and move the transcription charge to project A17. The taxi documentation is complete, so that item can remain on the travel claim.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_098_q540",
          "qNum": 540,
          "q": "How much of the dinner expense can be reimbursed?",
          "options": [
            "A. $45",
            "B. $52",
            "C. $38",
            "D. $7"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. $45 — Câu hỏi chi tiết cụ thể (ai/ở đâu/nội dung gì) đối chiếu từ khóa trong bài."
        },
        {
          "id": "ocean_p7_098_q541",
          "qNum": 541,
          "q": "Which item can remain on the travel claim without adjustment?",
          "options": [
            "A. The taxi fare",
            "B. The dinner expense",
            "C. The transcription subscription",
            "D. All three items"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. The taxi fare — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_098_q542",
          "qNum": 542,
          "q": "Where should the transcription subscription be charged?",
          "options": [
            "A. Project A17",
            "B. The travel account",
            "C. The taxi provider",
            "D. The meal allowance"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Project A17 — Câu hỏi chi tiết cụ thể (ai/ở đâu/nội dung gì) đối chiếu từ khóa trong bài."
        },
        {
          "id": "ocean_p7_098_q543",
          "qNum": 543,
          "q": "What will be the revised travel-claim total?",
          "options": [
            "A. $83",
            "B. $90",
            "C. $112",
            "D. $74"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. $83 — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    },
    {
      "setId": "ocean_p7_104",
      "part": 7,
      "test": "Open TOEIC Practice · Set 104",
      "topic": "Part 7 · Triple passage",
      "passageType": "triple",
      "qRange": "564-567",
      "docType": "triple passage",
      "instruction": "Questions 564-567 refer to the following triple passage.",
      "passageTitle": "Triple Passage — GreenRoute Charging",
      "passageContent": "<article><h4>DOCUMENT 1 - TRAVEL POLICY EXCERPT</h4><p>Employees using a rental electric vehicle for approved business travel may claim public charging fees. Submit an itemized receipt showing the charging date, energy used, and total paid. Hotel parking fees are reimbursable, but valet service and idle-time penalties are not. Claims must be filed within ten business days after the trip ends.</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><h4>DOCUMENT 2 - RECEIPT</h4><p>GreenRoute Charging<br>Date: November 14<br>Energy: 32 kWh at $0.42 per kWh ........ $13.44<br>Idle-time fee .......................... $6.00<br>Tax ................................... $1.08<br>Total paid ............................ $20.52</p><hr class=\"my-3 border-slate-200 dark:border-slate-700\"><h4>DOCUMENT 3 - E-MAIL</h4><p>From: Marcus Lee<br>To: Travel Accounting<br>Date: November 18</p><p>My client visit ended on November 15. I attached the GreenRoute receipt and a $24 self-parking receipt from my hotel. Please let me know if the charging receipt contains everything required. I have not included the $12 valet charge from the first evening.</p></article>",
      "questions": [
        {
          "id": "ocean_p7_104_q564",
          "qNum": 564,
          "q": "Which charge on the GreenRoute receipt is not reimbursable?",
          "options": [
            "A. The idle-time fee",
            "B. The energy charge",
            "C. The tax",
            "D. The full charging session"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. The idle-time fee — Câu hỏi loại trừ (NOT/EXCEPT) — phương án này không đúng hoặc không được đề cập trong bài."
        },
        {
          "id": "ocean_p7_104_q565",
          "qNum": 565,
          "q": "How much in parking-related expenses did Marcus omit?",
          "options": [
            "A. $12",
            "B. $24",
            "C. $18",
            "D. $36"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. $12 — Câu hỏi chi tiết cụ thể (ai/ở đâu/nội dung gì) đối chiếu từ khóa trong bài."
        },
        {
          "id": "ocean_p7_104_q566",
          "qNum": 566,
          "q": "What required information appears on the charging receipt?",
          "options": [
            "A. The date, energy used, and total paid",
            "B. The rental agreement number",
            "C. The business purpose of the trip",
            "D. The vehicle's return location"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. The date, energy used, and total paid — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        },
        {
          "id": "ocean_p7_104_q567",
          "qNum": 567,
          "q": "By when should Marcus file the claim?",
          "options": [
            "A. Within ten business days after November 15",
            "B. Before the charging date",
            "C. Exactly on November 18",
            "D. Within ten calendar days after November 14"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: A. Within ten business days after November 15 — Thông tin trả lời trực tiếp được nêu trong bài đọc."
        }
      ]
    }
  ]
};
  q5.push(...oceanPack.oceanP5);
  q5.forEach((question, index) => { question.qNum = index + 1; });
  p6Email.push(...oceanPack.oceanP6Email);
  p6Notice.push(...oceanPack.oceanP6Notice);
  p7Single.push(...oceanPack.oceanP7Single);
  p7Double.push(...oceanPack.oceanP7Double);
  p7Triple.push(...oceanPack.oceanP7Triple);

  const p7TextChains = [
    {
      setId:'ind_p7_chat_01', part:7, test:'Band 850+ Text Message Chain', topic:'Part 7 · Text Message Chain', passageType:'single', qRange:'572-575', docType:'online chat discussion',
      instruction:'Questions 572-575 refer to the following online chat discussion.',
      passageTitle:'Team Chat — Booth Power Outage at Expo',
      passageContent:'<article><h3>Operations Channel · October 12</h3><p><b>Minh Pham (9:05 A.M.):</b> Hi team, I just reached Booth C-14 at the trade hall. Our two digital monitors are not turning on even though the overhead hall lights are working.</p><p><b>Hannah Kim (9:08 A.M.):</b> Did you check the floor junction box under the white registration counter? Yesterday the venue crew taped a loose extension strip near the back panel.</p><p><b>Minh Pham (9:11 A.M.):</b> Yes, the orange power indicator on that strip is completely off. Maybe the hall breaker tripped before doors open at 10:00 A.M.</p><p><b>Carlos Vega (9:14 A.M.):</b> Wait—I am already by the north utility desk. Let me ask an electrician to check our circuit now. Do we also need spare HDMI cables?</p><p><b>Hannah Kim (9:16 A.M.):</b> No worries on cables, I packed two extras in my backpack and my train pulls into Harbor Station in five minutes. Put a "Check-In Desk Open" sign on the easel first, Minh.</p></article>',
      passage_vi:'KÊNH VẬN HÀNH · NGÀY 12 THÁNG 10\nMinh Pham (9:05): Chào cả nhóm, mình vừa tới gian hàng C-14 tại sảnh triển lãm. Hai màn hình điện tử không lên nguồn dù đèn trần sảnh vẫn sáng.\nHannah Kim (9:08): Bạn kiểm tra hộp nối điện âm sàn dưới quầy đăng ký trắng chưa? Hôm qua đội kỹ thuật hội trường có dán băng keo một ổ nối gần tấm chắn sau.\nMinh Pham (9:11): Rồi, đèn báo cam trên ổ đó tắt hẳn. Có khi cầu dao sảnh bị nhảy trước giờ mở cửa lúc 10:00.\nCarlos Vega (9:14): Khoan đã—tôi đang đứng ngay quầy kỹ thuật phía bắc rồi. Để tôi nhờ thợ điện kiểm tra mạch luôn. Mình có cần dây HDMI dự phòng không?\nHannah Kim (9:16): Không lo dây đâu, tôi để sẵn hai sợi dự phòng trong ba lô và tàu tôi sắp cập ga Harbor sau năm phút nữa. Minh dựng bảng "Quầy Check-In Đang Mở" lên giá đỡ trước đi nhé.',
      questions:[
        {id:'ind_p7_chat01_q572',qNum:572,q:'What problem is Minh Pham reporting at 9:05 A.M.?',options:['A. Overhead ceiling lights in the hall went dark.','B. Display screens at Booth C-14 have no power.','C. Visitor registration cards are missing from the desk.','D. The exhibition opening was delayed until noon.'],ans:1,ansLetter:'B',explanation_vi:'Lúc 9:05 Minh báo hai màn hình điện tử tại gian C-14 không bật được dù đèn trần vẫn sáng.'},
        {id:'ind_p7_chat01_q573',qNum:573,q:'At 9:14 A.M., what does Carlos Vega most likely mean when he writes, "Wait—I am already by the north utility desk"?',options:['A. He is cancelling the electrical repair request.','B. He offers to contact a venue electrician immediately.','C. He cannot locate Booth C-14 on the map.','D. He wants Minh to walk over to the north entrance.'],ans:1,ansLetter:'B',explanation_vi:'Câu sau Carlos nói ngay "Let me ask an electrician to check our circuit now" — ngụ ý anh đang đứng gần quầy kỹ thuật nên sẽ gọi thợ điện giúp luôn.'},
        {id:'ind_p7_chat01_q574',qNum:574,q:'How is Hannah Kim solving the potential cable shortage?',options:['A. Buying spares at Harbor Station','B. Borrowing extras from Carlos Vega','C. Bringing two packed cables in her backpack','D. Asking the hall crew to wire wireless screens'],ans:2,ansLetter:'C',explanation_vi:'Hannah nói rõ cô đã bỏ sẵn hai dây dự phòng trong ba lô và 5 phút nữa sẽ tới.'},
        {id:'ind_p7_chat01_q575',qNum:575,q:'What does Hannah Kim ask Minh Pham to do right away?',options:['A. Unplug the floor junction box','B. Meet her at Harbor Station','C. Put up a check-in sign on the easel','D. Email the venue manager for spare monitors'],ans:2,ansLetter:'C',explanation_vi:'Tin nhắn cuối: "Put a Check-In Desk Open sign on the easel first, Minh."'}
      ]
    },
    {
      setId:'ind_p7_chat_02', part:7, test:'Band 850+ Text Message Chain', topic:'Part 7 · Text Message Chain', passageType:'single', qRange:'576-579', docType:'text message chain',
      instruction:'Questions 576-579 refer to the following text message chain.',
      passageTitle:'Mobile Thread — Client Site Visit Adjustments',
      passageContent:'<article><h3>Procurement Mobile Thread · May 4</h3><p><b>Elena Novak (1:22 P.M.):</b> Hi Kenji and Priya. Our client auditors from Meridian Foods just texted—their flight landed early, so they can visit our packaging plant at 2:30 P.M. instead of 3:15 P.M.</p><p><b>Kenji Sato (1:25 P.M.):</b> Thanks for the heads-up. Line 2 sanitization finishes at 2:10 P.M., so the cleanroom tour will be ready on time. However, our printed compliance binders are still sitting in Building B.</p><p><b>Priya Nair (1:28 P.M.):</b> Let me handle those binders right after my call ends in five minutes! Elena, should we serve refreshments before or after walking the floor?</p><p><b>Elena Novak (1:30 P.M.):</b> Good thinking, Priya. Let’s skip the welcome coffee upstairs so we catch Line 2 running full batches before 3:00 P.M. We can host the Q&amp;A with pastries at 3:20 P.M.</p><p><b>Kenji Sato (1:32 P.M.):</b> Works for me. I will alert Security Gate 1 to expect their black sedan twenty minutes earlier than logged.</p></article>',
      passage_vi:'NHÓM TIN NHẮN THU MUA · NGÀY 4 THÁNG 5\nElena Novak (13:22): Chào Kenji và Priya. Đoàn kiểm toán khách hàng Meridian Foods vừa nhắn chuyến bay hạ cánh sớm, nên họ có thể tới thăm nhà máy đóng gói lúc 14:30 thay vì 15:15.\nKenji Sato (13:25): Cảm ơn đã báo trước. Dây chuyền 2 khử khuẩn xong lúc 14:10 nên tour phòng sạch sẽ kịp giờ. Tuy nhiên tập hồ sơ tuân thủ bản in vẫn đang để bên Tòa nhà B.\nPriya Nair (13:28): Để tôi xử lý đống hồ sơ đó ngay sau khi cuộc gọi kết thúc sau 5 phút nữa! Elena, mình mời đồ ăn nhẹ trước hay sau khi đi thăm xưởng?\nElena Novak (13:30): Hỏi hay đó Priya. Mình bỏ qua tiệc cà phê chào đón trên lầu để kịp xem Dây chuyền 2 chạy đủ mẻ trước 15:00. Ta có thể tổ chức hỏi đáp kèm bánh ngọt lúc 15:20.\nKenji Sato (13:32): Nhất trí. Tôi sẽ báo Cổng An ninh 1 đón chiếc sedan đen của họ sớm hơn hai mươi phút so với lịch ghi sổ.',
      questions:[
        {id:'ind_p7_chat02_q576',qNum:576,q:'Why did the visit schedule change?',options:['A. Line 2 required emergency repairs.','B. The client auditors arrived ahead of schedule.','C. The Building B conference room was double-booked.','D. Security Gate 1 closed earlier than normal.'],ans:1,ansLetter:'B',explanation_vi:'Chuyến bay của kiểm toán viên Meridian Foods hạ cánh sớm nên họ có thể đến lúc 2:30 P.M. thay vì 3:15 P.M.'},
        {id:'ind_p7_chat02_q577',qNum:577,q:'At 1:28 P.M., what does Priya Nair mean by writing, "Let me handle those binders right after my call ends"?',options:['A. She will cancel the audit binder requirement.','B. She will bring the printed binders over from Building B.','C. She wants Kenji to email digital copies instead.','D. She plans to ask Building B staff to attend the tour.'],ans:1,ansLetter:'B',explanation_vi:'Kenji vừa báo tập hồ sơ vẫn ở Tòa nhà B, nên câu của Priya mang nghĩa cô sẽ đi lấy/chuyển chúng sang kịp buổi tiếp khách.'},
        {id:'ind_p7_chat02_q578',qNum:578,q:'Why does Elena Novak suggest delaying refreshments until 3:20 P.M.?',options:['A. The catering pastry truck is delayed in traffic.','B. Visitors prefer coffee after answering questions.','C. So auditors can observe Line 2 operating at full capacity before 3:00 P.M.','D. Building B dining tables are still being sanitized.'],ans:2,ansLetter:'C',explanation_vi:'Elena nói bỏ qua cà phê đầu giờ để đoàn kịp xem Line 2 chạy đủ mẻ trước 3:00 P.M.'},
        {id:'ind_p7_chat02_q579',qNum:579,q:'What will Kenji Sato do next?',options:['A. Notify Gate 1 security about the earlier arrival','B. Reassign Line 2 technicians to Building B','C. Order extra pastries for 2:10 P.M.','D. Meet Priya at her telephone call room'],ans:0,ansLetter:'A',explanation_vi:'Tin cuối của Kenji: "I will alert Security Gate 1 to expect their black sedan twenty minutes earlier..."'}
      ]
    },
    {
      setId:'ind_p7_chat_03', part:7, test:'Band 850+ Text Message Chain', topic:'Part 7 · Text Message Chain', passageType:'single', qRange:'580-583', docType:'online chat discussion',
      instruction:'Questions 580-583 refer to the following online chat discussion.',
      passageTitle:'Software Release Chat — Hotfix Deployment Window',
      passageContent:'<article><h3>Release Engineering Chat · November 19</h3><p><b>David Lin (4:02 P.M.):</b> Folks, QA just caught a currency-rounding glitch on the checkout invoice screen for Canadian orders. Build 4.8.2 is blocked from going live tonight.</p><p><b>Maya Brooks (4:06 P.M.):</b> Is it only affecting CAD invoices, or all international regions? Marketing already scheduled an email blast for European customers at 8:00 A.M. tomorrow.</p><p><b>David Lin (4:09 P.M.):</b> Only Canadian tax rules trigger it, because CAD uses rounded five-cent cash rules on printed receipts. Wait—Tuan already wrote the rounding helper yesterday, didn’t he?</p><p><b>Tuan Le (4:12 P.M.):</b> Yes! The patch sits in branch fix/cad-rounding and passed unit checks. Maya, can QA re-verify staging before 5:30 P.M.?</p><p><b>Maya Brooks (4:15 P.M.):</b> I’m pinging the QA lead right now. If staging turns green by 5:15 P.M., we will deploy tonight as planned and keep Marketing’s morning email untouched.</p></article>',
      passage_vi:'NHÓM PHÁT HÀNH PHẦN MỀM · NGÀY 19 THÁNG 11\nDavid Lin (16:02): Mọi người ơi, QA vừa bắt được lỗi làm tròn tiền tệ trên màn hình hóa đơn thanh toán cho đơn hàng Canada. Bản Build 4.8.2 tạm chặn phát hành tối nay.\nMaya Brooks (16:06): Lỗi chỉ ảnh hưởng hóa đơn CAD hay toàn bộ khu vực quốc tế vậy? Marketing đã hẹn lịch gửi email hàng loạt cho khách châu Âu lúc 8:00 sáng mai rồi.\nDavid Lin (16:09): Chỉ dính quy tắc thuế Canada thôi, vì CAD áp dụng làm tròn năm xu trên biên lai in. Khoan—chẳng phải Tuấn đã viết hàm làm tròn hôm qua rồi sao?\nTuan Le (16:12): Đúng rồi! Bản vá đang nằm ở nhánh fix/cad-rounding và đã qua hết unit check. Maya nhờ QA kiểm lại môi trường staging trước 17:30 được không?\nMaya Brooks (16:15): Tôi đang nhắn trưởng nhóm QA ngay đây. Nếu staging xanh trước 17:15, tối nay mình vẫn phát hành đúng lịch và giữ nguyên email sáng mai của Marketing.',
      questions:[
        {id:'ind_p7_chat03_q580',qNum:580,q:'Why was Build 4.8.2 temporarily blocked at 4:02 P.M.?',options:['A. European marketing emails bounced back.','B. A rounding error appeared on Canadian checkout invoices.','C. The staging server lost power during QA tests.','D. Unit tests failed across all regional payment branches.'],ans:1,ansLetter:'B',explanation_vi:'David thông báo QA phát hiện lỗi làm tròn tiền tệ cho đơn Canada trên màn hình hóa đơn.'},
        {id:'ind_p7_chat03_q581',qNum:581,q:'Why is Maya Brooks concerned about the release schedule?',options:['A. She wants to rewrite the CAD tax helper herself.','B. A promotional email to European clients is already queued for 8:00 A.M.','C. Tuan Le is leaving on vacation at 5:30 P.M.','D. Printed paper receipts ran out in Canada.'],ans:1,ansLetter:'B',explanation_vi:'Maya lo lắng vì Marketing đã lên lịch gửi email cho khách châu Âu vào 8:00 sáng hôm sau.'},
        {id:'ind_p7_chat03_q582',qNum:582,q:'What is indicated about Tuan Le’s patch?',options:['A. It has not been written yet.','B. It already passed unit checks in branch fix/cad-rounding.','C. It only runs on European currencies.','D. It blocked tonight’s staging database.'],ans:1,ansLetter:'B',explanation_vi:'Tuấn xác nhận bản vá đã xong trong branch fix/cad-rounding và đã pass unit checks.'},
        {id:'ind_p7_chat03_q583',qNum:583,q:'At 4:15 P.M., what does Maya Brooks mean when she writes, "If staging turns green by 5:15 P.M."?',options:['A. If energy-saving mode activates on QA laptops','B. If the staging verification passes without errors before 5:15 P.M.','C. If Marketing changes the email template color','D. If Canadian tax offices approve Build 4.8.2'],ans:1,ansLetter:'B',explanation_vi:'Trong ngữ cảnh kiểm thử phần mềm, "turns green" nghĩa là bài test staging vượt qua thành công 100%.'}
      ]
    },
    {
      setId:'ind_p7_chat_04', part:7, test:'Band 850+ Text Message Chain', topic:'Part 7 · Text Message Chain', passageType:'single', qRange:'584-587', docType:'text message chain',
      instruction:'Questions 584-587 refer to the following text message chain.',
      passageTitle:'Branch Relocation Coordination · Truck & Elevator',
      passageContent:'<article><h3>Relocation Ops Chat · March 8</h3><p><b>Linh Tran (8:10 A.M.):</b> Morning drivers—the freight elevator at 420 Oak Tower is reserved exclusively for our office boxes until 11:30 A.M. How far is Truck #2?</p><p><b>Owen Park (8:14 A.M.):</b> About ten minutes out, stuck behind street paving on Fifth Street. Should I use the alley loading bay behind Oak Tower?</p><p><b>Linh Tran (8:17 A.M.):</b> No, that alley is repainted today and blocked by cones. Pull right onto the West Side curb zone—I left two safety marshals waiting there with orange vests.</p><p><b>Owen Park (8:20 A.M.):</b> Got it, West Side curb. Do we unload server racks first or archival filing boxes?</p><p><b>Linh Tran (8:22 A.M.):</b> Definitely server racks—IT waits on floor 6 starting at 9:00 A.M. Archive boxes can wait until the second elevator trip.</p></article>',
      passage_vi:'NHÓM ĐIỀU PHỐI CHUYỂN VĂN PHÒNG · NGÀY 8 THÁNG 3\nLinh Tran (8:10): Chào các bác tài—thang máy chở hàng tại tháp 420 Oak được đặt riêng cho thùng đồ công ty mình đến 11:30. Xe tải số 2 còn cách bao xa?\nOwen Park (8:14): Khoảng 10 phút nữa, đang kẹt sau đội trải nhựa ở đường Fifth. Tôi chạy vào hẻm bốc hàng sau lưng tòa Oak nhé?\nLinh Tran (8:17): Không, hẻm đó hôm nay đang sơn vạch và chặn cọc tiêu rồi. Anh tấp thẳng vào lề đường phía Tây—tôi cử hai điều phối viên mặc áo phản quang chờ sẵn ở đó.\nOwen Park (8:20): Đã rõ, lề đường phía Tây. Mình dỡ giá máy chủ trước hay thùng hồ sơ lưu trữ trước?\nLinh Tran (8:22): Chắc chắn là giá máy chủ—đội IT đợi sẵn trên tầng 6 từ 9:00 sáng rồi. Thùng hồ sơ để chuyến thang máy thứ hai cũng được.',
      questions:[
        {id:'ind_p7_chat04_q584',qNum:584,q:'How long is the Oak Tower freight elevator reserved for the company?',options:['A. Until 9:00 A.M.','B. Until 10:15 A.M.','C. Until 11:30 A.M.','D. Until noon'],ans:2,ansLetter:'C',explanation_vi:'Linh nói ngay tin đầu: "...reserved exclusively for our office boxes until 11:30 A.M."'},
        {id:'ind_p7_chat04_q585',qNum:585,q:'Why should Owen Park avoid the alley loading bay behind Oak Tower?',options:['A. Paving equipment on Fifth Street blocks it.','B. Safety marshals closed it for server deliveries.','C. It is blocked with cones for fresh line painting today.','D. Only passenger sedans may enter the alley.'],ans:2,ansLetter:'C',explanation_vi:'Hẻm đang được sơn vạch lại và đặt cọc chắn ("repainted today and blocked by cones").'},
        {id:'ind_p7_chat04_q586',qNum:586,q:'At 8:14 A.M., what does Owen Park mean when he writes, "About ten minutes out"?',options:['A. His truck will be parked for ten minutes.','B. He expects to arrive at Oak Tower in roughly ten minutes.','C. His team needs ten minutes to empty Truck #2.','D. Fifth Street paving ends after ten minutes.'],ans:1,ansLetter:'B',explanation_vi:'Trả lời câu hỏi "How far is Truck #2?", "About ten minutes out" nghĩa là khoảng 10 phút nữa xe sẽ tới điểm đến.'},
        {id:'ind_p7_chat04_q587',qNum:587,q:'Which items must be unloaded first, and why?',options:['A. Office desks, because the elevator booking expires at 9:00 A.M.','B. Archival filing boxes, because they sit closest to the curb.','C. Server racks, because IT staff are waiting upstairs at 9:00 A.M.','D. Orange vests, because safety marshals need replacements.'],ans:2,ansLetter:'C',explanation_vi:'Linh yêu cầu dỡ server racks trước vì nhóm IT đang chờ trên tầng 6 từ 9:00 A.M.'}
      ]
    }
  ];

  p7Single.push(...p7TextChains);

  const bank = {
    meta,
    subtopics_part5: {
      word_form: q5.filter(q => q.topic === 'word_form'),
      tenses_voice: q5.filter(q => q.topic === 'tenses_voice'),
      prep_conj: q5.filter(q => q.topic === 'prep_conj'),
      vocabulary: q5.filter(q => q.topic === 'vocabulary')
    },
    subtopics_part6: {
      email_letter: p6Email,
      notice_memo: p6Notice,
      sentence_insertion: [...p6Email, ...p6Notice].filter(s => (s.questions || []).some(q => /sentence/i.test(q.q)))
    },
    subtopics_part7: {
      single_passage: p7Single,
      double_passage: p7Double,
      triple_passage: p7Triple,
      text_message_chain: p7TextChains,
      cefr_a1: [
        {
          setId:'ind_cefr_a1_01', part:7, test:'CEFR A1 Everyday Reading', topic:'CEFR A1 · Đời sống & Thư viện', passageType:'single', qRange:'1-3', docType:'community card guide',
          instruction:'Read the short guide about a neighborhood library and answer the questions.',
          passageTitle:'Greenwood Public Library — Free Membership',
          passageContent:'<article><h3>Greenwood Public Library</h3><p>Welcome to Greenwood Public Library! All residents can open a free library card at the front desk. Please bring one photo ID and proof of your home address.</p><p>With a card, you may borrow up to six books for three weeks. The library opens Monday to Saturday from 8:30 A.M. to 6:30 P.M. On Sundays, only the quiet study room on the second floor is open from 10:00 A.M. to 4:00 P.M.</p></article>',
          passage_vi:'THƯ VIỆN CÔNG CỘNG GREENWOOD\nChào mừng đến Thư viện Công cộng Greenwood! Mọi cư dân đều có thể làm thẻ thư viện miễn phí tại quầy lễ tân. Vui lòng mang theo một giấy tờ tùy thân có ảnh và giấy xác nhận địa chỉ nhà.\nVới thẻ thư viện, bạn được mượn tối đa sáu cuốn sách trong ba tuần. Thư viện mở từ thứ Hai đến thứ Bảy lúc 8h30 đến 18h30. Chủ nhật chỉ mở phòng tự học yên tĩnh tầng hai từ 10h00 đến 16h00.',
          questions:[
            {id:'ind_ca1_01_q1',qNum:1,q:'How much does a library card cost for residents?',options:['A. It is free of charge.','B. Six dollars per week.','C. Ten dollars per year.','D. Three dollars at the desk.'],ans:0,ansLetter:'A',explanation_vi:'Câu 2 nêu rõ mọi cư dân có thể mở thẻ miễn phí (free library card).'},
            {id:'ind_ca1_01_q2',qNum:2,q:'How long can visitors keep borrowed books?',options:['A. One week','B. Two weeks','C. Three weeks','D. Six weeks'],ans:2,ansLetter:'C',explanation_vi:'Đoạn hai ghi mượn tối đa 6 cuốn sách trong ba tuần (for three weeks).'},
            {id:'ind_ca1_01_q3',qNum:3,q:'What area is open on Sundays?',options:['A. The front desk for new cards','B. The second-floor study room','C. The children book hall','D. The main garden café'],ans:1,ansLetter:'B',explanation_vi:'Chủ nhật chỉ mở phòng tự học tầng hai từ 10h00 đến 16h00.'}
          ]
        },
        {
          setId:'ind_cefr_a1_02', part:7, test:'CEFR A1 Everyday Reading', topic:'CEFR A1 · Tin nhắn & Di chuyển', passageType:'single', qRange:'4-6', docType:'friend note',
          instruction:'Read the short message from Anna to Ben and choose the best answer.',
          passageTitle:'Weekend Picnic Note',
          passageContent:'<article><p>Hi Ben,</p><p>Let’s meet outside Central Train Station at 9:15 A.M. tomorrow instead of 9:00 A.M. The morning bakery near my house opens at 8:45 A.M., so I will buy fresh sandwiches and orange juice for our park picnic.</p><p>Could you bring a large blanket and two bottles of water? If it rains lightly, we can visit the City History Museum across the street. Call me when you get on the train!</p><p>Anna</p></article>',
          passage_vi:'Chào Ben,\nNgày mai mình gặp nhau bên ngoài Ga Tàu Trung tâm lúc 9h15 sáng thay vì 9h00 nhé. Tiệm bánh buổi sáng gần nhà mình mở lúc 8h45, nên mình sẽ mua bánh mì kẹp tươi và nước cam cho buổi dã ngoại công viên.\nBạn mang giúp một tấm thảm lớn và hai chai nước lọc nhé? Nếu trời mưa nhẹ, tụi mình qua Bảo tàng Lịch sử Thành phố bên kia đường. Gọi mình khi bạn lên tàu nha!\nAnna.',
          questions:[
            {id:'ind_ca1_02_q4',qNum:4,q:'Why did Anna change the meeting time to 9:15 A.M.?',options:['A. Her train arrives after 9:15 A.M.','B. She plans to buy food from a bakery first.','C. Ben needs extra time to pack.','D. The park opens at 9:30 A.M.'],ans:1,ansLetter:'B',explanation_vi:'Tiệm bánh mở lúc 8h45 nên Anna đổi sang 9h15 để kịp mua đồ ăn.'},
            {id:'ind_ca1_02_q5',qNum:5,q:'What does Anna ask Ben to bring?',options:['A. Fresh sandwiches','B. Orange juice','C. A blanket and water','D. Museum tickets'],ans:2,ansLetter:'C',explanation_vi:'Anna nhờ Ben mang theo một tấm thảm lớn (blanket) và hai chai nước.'},
            {id:'ind_ca1_02_q6',qNum:6,q:'What will they do if there is light rain?',options:['A. Stay on the train','B. Cancel the weekend meeting','C. Go to a museum nearby','D. Wait inside the bakery'],ans:2,ansLetter:'C',explanation_vi:'Nếu mưa nhẹ, hai người sẽ sang Bảo tàng Lịch sử bên kia đường.'}
          ]
        },
        {
          setId:'ind_cefr_a1_03', part:7, test:'CEFR A1 Everyday Reading', topic:'CEFR A1 · Siêu thị & Mua sắm', passageType:'single', qRange:'7-9', docType:'store flyer',
          instruction:'Read the small supermarket weekend flyer and choose the best answer.',
          passageTitle:'Fresh Basket Market — Sunday Morning Sale',
          passageContent:'<article><h3>Fresh Basket Market</h3><p>Welcome shoppers! This Sunday from 7:00 A.M. to 11:30 A.M., all fresh yellow bananas and red apples cost half the usual price. One bottle of fresh farm milk comes free when you spend at least twenty dollars at checkout.</p><p>Remember to bring your own cloth shopping bag to skip the five-cent paper bag fee. Free bicycle racks stand right next to the north garden door.</p></article>',
          passage_vi:'SIÊU THỊ FRESH BASKET — KHUYẾN MÃI SÁNG CHỦ NHẬT\nChào mừng quý khách! Chủ nhật này từ 7h00 đến 11h30 sáng, toàn bộ chuối vàng tươi và táo đỏ giảm một nửa giá thường ngày. Tặng miễn phí một chai sữa nông trại tươi khi bạn chi tiêu tối thiểu hai mươi đô la tại quầy thanh toán.\nNhớ mang theo túi vải mua sắm riêng để không mất phí túi giấy năm xu. Giá để xe đạp miễn phí nằm ngay cạnh cửa vườn phía bắc.',
          questions:[
            {id:'ind_ca1_03_q7',qNum:7,q:'What items cost half price on Sunday morning?',options:['A. Cloth shopping bags','B. Bananas and apples','C. Warm bread loaves','D. Cold orange drinks'],ans:1,ansLetter:'B',explanation_vi:'Đoạn 1 nêu rõ chuối vàng tươi và táo đỏ bán giá bằng một nửa ngày thường (half the usual price).'},
            {id:'ind_ca1_03_q8',qNum:8,q:'How can shoppers receive a free bottle of milk?',options:['A. By parking a bicycle inside','B. By spending twenty dollars or more','C. By arriving before seven o’clock','D. By buying two cloth bags'],ans:1,ansLetter:'B',explanation_vi:'Khách nhận miễn phí một chai sữa khi hóa đơn từ hai mươi đô la trở lên (spend at least twenty dollars).'},
            {id:'ind_ca1_03_q9',qNum:9,q:'Where are the free bicycle racks located?',options:['A. Inside the fruit room','B. Next to the north garden door','C. Behind the bus lane','D. Across from checkout two'],ans:1,ansLetter:'B',explanation_vi:'Câu cuối ghi rõ giá để xe đạp miễn phí nằm cạnh cửa vườn phía bắc.'}
          ]
        },
        {
          setId:'ind_cefr_a1_04', part:7, test:'CEFR A1 Everyday Reading', topic:'CEFR A1 · Lịch tàu xe & Di chuyển', passageType:'single', qRange:'10-12', docType:'bus schedule',
          instruction:'Read the short town bus notice and answer the questions.',
          passageTitle:'Green Line Bus 14 — Weekend Timetable',
          passageContent:'<article><h3>Town Bus Service</h3><p>Starting this Saturday, Green Line Bus 14 runs every twenty minutes between City Hospital and Pine Park. The first bus leaves City Hospital at 6:00 A.M., and the final evening bus departs at 9:20 P.M.</p><p>Single cash rides cost two dollars for adults and one dollar for students wearing school badges. Please press the red stop bell softly before reaching your street stop.</p></article>',
          passage_vi:'DỊCH VỤ XE BUÝT THỊ TRẤN\nBắt đầu từ thứ Bảy này, Xe buýt Tuyến Xanh số 14 chạy hai mươi phút một chuyến giữa Bệnh viện Thành phố và Công viên Thông. Chuyến đầu rời Bệnh viện Thành phố lúc 6h00 sáng, và chuyến tối cuối xuất bến lúc 21h20.\nVé lượt tiền mặt hai đô la cho người lớn và một đô la cho học sinh đeo thẻ trường. Vui lòng bấm nhẹ chuông dừng màu đỏ trước khi tới trạm đường nhà bạn.',
          questions:[
            {id:'ind_ca1_04_q10',qNum:10,q:'How often does Bus 14 leave on weekends?',options:['A. Every ten minutes','B. Every twenty minutes','C. Once an hour','D. Twice each evening'],ans:1,ansLetter:'B',explanation_vi:'Thông báo nêu xe chạy cứ hai mươi phút một chuyến (every twenty minutes).'},
            {id:'ind_ca1_04_q11',qNum:11,q:'How much does a student wearing a school badge pay?',options:['A. Nothing at all','B. One dollar','C. Two dollars','D. Six dollars'],ans:1,ansLetter:'B',explanation_vi:'Học sinh đeo thẻ trường trả một đô la (one dollar).'},
            {id:'ind_ca1_04_q12',qNum:12,q:'What time does the last bus depart in the evening?',options:['A. At 6:00 A.M.','B. At 7:20 P.M.','C. At 9:20 P.M.','D. At 10:00 P.M.'],ans:2,ansLetter:'C',explanation_vi:'Chuyến tối cuối cùng rời bến lúc 9:20 P.M. (21h20).'}
          ]
        },
        {
          setId:'ind_cefr_a1_05', part:7, test:'CEFR A1 Everyday Reading', topic:'CEFR A1 · Câu lạc bộ & Thể thao', passageType:'single', qRange:'13-15', docType:'club poster',
          instruction:'Read the sports club wall poster and choose the correct answer.',
          passageTitle:'Morning Walking Club for All Ages',
          passageContent:'<article><h3>Oak Park Walking Group</h3><p>Want fresh air and friendly chats before work? Join the Oak Park Walking Club every Tuesday, Thursday, and Saturday at 6:15 A.M. beside the white stone bridge.</p><p>Walking is completely free, and members move at an easy, comfortable speed around the big lake for forty minutes. Bring clean running shoes and a bottle of cool water. Rain cancels morning walks.</p></article>',
          passage_vi:'NHÓM ĐI BỘ CÔNG VIÊN OAK\nBạn muốn hít thở không khí trong lành và trò chuyện thân thiện trước giờ làm? Hãy tham gia Câu lạc bộ Đi bộ Công viên Oak mỗi thứ Ba, thứ Năm và thứ Bảy lúc 6h15 sáng bên cạnh cây cầu đá trắng.\nHoạt động đi bộ hoàn toàn miễn phí, thành viên đi với tốc độ thoải mái quanh hồ lớn trong bốn mươi phút. Hãy mang giày chạy sạch và một chai nước mát. Trời mưa sẽ hủy buổi đi sáng.',
          questions:[
            {id:'ind_ca1_05_q13',qNum:13,q:'Where do club members meet at 6:15 A.M.?',options:['A. At a street cafe','B. Next to the white stone bridge','C. Inside Oak High School','D. Behind the post office'],ans:1,ansLetter:'B',explanation_vi:'Đoạn 1 ghi điểm hẹn lúc 6h15 sáng ở bên cạnh cây cầu đá trắng (beside the white stone bridge).'},
            {id:'ind_ca1_05_q14',qNum:14,q:'How long does each group walk last?',options:['A. Fifteen minutes','B. Twenty minutes','C. Forty minutes','D. One full hour'],ans:2,ansLetter:'C',explanation_vi:'Nhóm đi vòng quanh hồ lớn trong bốn mươi phút (for forty minutes).'},
            {id:'ind_ca1_05_q15',qNum:15,q:'What happens if it rains in the morning?',options:['A. Members walk twice as fast','B. They meet at 8:00 A.M. instead','C. That morning walk is canceled','D. Everybody exercises indoors'],ans:2,ansLetter:'C',explanation_vi:'Câu cuối nêu rõ trời mưa sẽ hủy buổi đi bộ sáng (Rain cancels morning walks).'}
          ]
        },
        {
          setId:'ind_cefr_a1_06', part:7, test:'CEFR A1 Everyday Reading', topic:'CEFR A1 · Sức khỏe & Lịch hẹn', passageType:'single', qRange:'16-18', docType:'appointment note',
          instruction:'Read the dental clinic reminder note and answer the questions.',
          passageTitle:'Dental Checkup Card — Ms. Mai',
          passageContent:'<article><h3>Lotus Dental Clinic</h3><p>Dear Ms. Mai,</p><p>This is a friendly reminder about your routine tooth cleaning with Dr. Minh on Wednesday, May 14 at 3:30 P.M. Please arrive ten minutes early so our nurse can check your contact phone number.</p><p>Remember not to drink dark coffee one hour before your visit. Call 555-0192 at least one day ahead if you need a different afternoon time.</p></article>',
          passage_vi:'PHÒNG KHÁM NHA KHOA LOTUS\nThân gửi chị Mai,\nĐây là lời nhắc thân thiện về lịch vệ sinh răng định kỳ cùng bác sĩ Minh vào thứ Tư ngày 14 tháng 5 lúc 15h30. Vui lòng đến sớm mười phút để y tá kiểm tra lại số điện thoại liên hệ.\nNhớ đừng uống cà phê đậm màu một tiếng trước giờ hẹn nhé. Hãy gọi 555-0192 trước ít nhất một ngày nếu chị cần đổi sang buổi chiều khác.',
          questions:[
            {id:'ind_ca1_06_q16',qNum:16,q:'What time does Ms. Mai need to arrive at the clinic?',options:['A. At 3:20 P.M.','B. At 3:30 P.M.','C. At 3:40 P.M.','D. At 4:00 P.M.'],ans:0,ansLetter:'A',explanation_vi:'Lịch hẹn lúc 3:30 P.M. và phòng khám dặn đến sớm 10 phút -> 3:20 P.M.'},
            {id:'ind_ca1_06_q17',qNum:17,q:'What drink should Ms. Mai skip right before her appointment?',options:['A. Warm green tea','B. Cold water','C. Dark coffee','D. Orange juice'],ans:2,ansLetter:'C',explanation_vi:'Đoạn 2 nhắc không uống cà phê đậm màu (dark coffee) một tiếng trước khi khám.'},
            {id:'ind_ca1_06_q18',qNum:18,q:'When should she call 555-0192 if she wants to change the day?',options:['A. Ten minutes after arrival','B. Late Wednesday night','C. At least one day ahead','D. One week after the checkup'],ans:2,ansLetter:'C',explanation_vi:'Câu cuối hướng dẫn gọi trước ít nhất một ngày (at least one day ahead).'}
          ]
        }
      ],
      cefr_a2: [
        {
          setId:'ind_cefr_a2_01', part:7, test:'CEFR A2 Community News', topic:'CEFR A2 · Sự kiện & Đời sống', passageType:'single', qRange:'1-3', docType:'community article',
          instruction:'Read the local news article and choose the best answer.',
          passageTitle:'Riverside Night Market Returns This Friday',
          passageContent:'<article><h3>City Lifestyle Digest</h3><p>After a three-month renovation along the riverfront, the Riverside Night Market will reopen this Friday at 5:00 P.M. Over forty family-owned food stalls and local craft booths have joined this season’s lineup, including an outdoor acoustic stage for young street musicians.</p><p>City officials advise visitors to arrive by bus or bicycle because the riverside parking lot will be reserved exclusively for vendor trucks after 4:00 P.M. Reusable shopping bags will be handed out near the south fountain while supplies last.</p></article>',
          passage_vi:'BẢN TIN ĐỜI SỐNG ĐÔ THỊ\nSau ba tháng chỉnh trang dọc bờ sông, Chợ đêm Riverside sẽ mở cửa lại vào thứ Sáu tuần này lúc 17h00. Hơn bốn mươi gian hàng ẩm thực gia đình và quầy thủ công địa phương tham gia mùa này, kèm sân khấu acoustic ngoài trời cho các nhạc công đường phố trẻ.\nGiới chức thành phố khuyên khách nên đến bằng xe buýt hoặc xe đạp vì bãi đỗ ven sông được dành riêng cho xe tải hàng sau 16h00. Túi vải tái sử dụng sẽ được phát miễn phí gần đài phun nước phía nam đến khi hết.',
          questions:[
            {id:'ind_ca2_01_q1',qNum:1,q:'What new entertainment feature is mentioned in the article?',options:['A. A river boat tour','B. An outdoor acoustic music stage','C. Cooking lessons with hotel chefs','D. A fireworks show at midnight'],ans:1,ansLetter:'B',explanation_vi:'Đoạn 1 nêu sự góp mặt của sân khấu acoustic ngoài trời (outdoor acoustic stage) cho nhạc công trẻ.'},
            {id:'ind_ca2_01_q2',qNum:2,q:'Why should visitors avoid driving private cars to the market?',options:['A. The bridge near the river is closed.','B. Parking fees doubled this month.','C. The parking area is kept for vendor trucks.','D. Bicycles are banned from the south fountain.'],ans:2,ansLetter:'C',explanation_vi:'Bãi đỗ xe ven sông sau 16h00 dành riêng cho xe tải của các gian hàng.'},
            {id:'ind_ca2_01_q3',qNum:3,q:'Where can visitors collect reusable bags?',options:['A. At the acoustic stage','B. Inside the bus station','C. Near the south fountain','D. At every food stall'],ans:2,ansLetter:'C',explanation_vi:'Đoạn cuối ghi túi tái sử dụng được phát gần đài phun nước phía nam.'}
          ]
        },
        {
          setId:'ind_cefr_a2_02', part:7, test:'CEFR A2 School Workshop', topic:'CEFR A2 · Giáo dục & Kỹ năng', passageType:'single', qRange:'4-6', docType:'club announcement',
          instruction:'Read the school science club announcement and answer the questions.',
          passageTitle:'Saturday Robotics Workshop for Beginners',
          passageContent:'<article><h3>Oakwood High Science Club</h3><p>Students curious about how everyday sensors work are invited to join our Saturday Robotics Workshop in Lab 203 from 9:00 A.M. to 11:30 A.M. No prior coding experience is necessary—our senior club members will guide participants step by step in building a light-following miniature car.</p><p>All electronic parts and tablets are provided by the school, though each student should bring a notebook for wiring sketches. Space is limited to 24 seats, so please sign your name on the noticeboard outside Room 108 before Thursday noon.</p></article>',
          passage_vi:'CÂU LẠC BỘ KHOA HỌC OAKWOOD\nHọc sinh tò mò về cách cảm biến đời thường hoạt động được mời tham gia Workshop Robot sáng thứ Bảy tại Lab 203 từ 9h00 đến 11h30. Không cần kinh nghiệm lập trình trước—các anh chị khóa trên sẽ hướng dẫn từng bước lắp chiếc xe nhỏ chạy theo ánh sáng.\nTrường cung cấp mọi linh kiện điện tử và máy tính bảng, nhưng mỗi bạn nên mang vở ghi sơ đồ nối dây. Số lượng giới hạn 24 chỗ, vui lòng đăng ký tên trên bảng tin ngoài Phòng 108 trước 12h00 thứ Năm.',
          questions:[
            {id:'ind_ca2_02_q4',qNum:4,q:'Who is the robotics workshop suitable for?',options:['A. Only advanced coding students','B. Beginners with no coding background','C. Teachers upgrading school tablets','D. University engineering graduates'],ans:1,ansLetter:'B',explanation_vi:'Thông báo nêu rõ người mới không cần kinh nghiệm lập trình trước (No prior coding experience is necessary).'},
            {id:'ind_ca2_02_q5',qNum:5,q:'What item must participants bring themselves?',options:['A. A tablet computer','B. A set of sensors','C. A notebook for sketches','D. A miniature wheel kit'],ans:2,ansLetter:'C',explanation_vi:'Trường lo linh kiện và máy tính bảng, học sinh chỉ cần mang vở ghi chú (a notebook).'},
            {id:'ind_ca2_02_q6',qNum:6,q:'How can students reserve one of the 24 seats?',options:['A. By calling Lab 203 on Saturday','B. By writing their name near Room 108','C. By emailing the senior club advisor','D. By paying a deposit on Thursday afternoon'],ans:1,ansLetter:'B',explanation_vi:'Học sinh ghi tên lên bảng tin bên ngoài Phòng 108 trước trưa thứ Năm.'}
          ]
        },
        {
          setId:'ind_cefr_a2_03', part:7, test:'CEFR A2 Daily Notice', topic:'CEFR A2 · Chung cư & Sinh hoạt', passageType:'single', qRange:'7-9', docType:'building notice',
          instruction:'Read the apartment building notice and choose the best answer.',
          passageTitle:'Notice: Water Pipe Check & Courtyard Clean-up',
          passageContent:'<article><h3>Maple Court Apartments</h3><p>Dear Residents,</p><p>Building technicians will inspect main water pipes on the third and fourth floors this Monday between 1:00 P.M. and 3:30 P.M. Cold tap water in those apartments will pause briefly during that period, so kindly fill drinking pots beforehand.</p><p>Additionally, residents are asked to move spare bicycles out of the central hall onto the sunny south yard rack by noon Sunday while painters apply fresh white paint along stairwell walls.</p></article>',
          passage_vi:'THÔNG BÁO CHUNG CƯ MAPLE COURT\nThân gửi cư dân,\nKỹ thuật viên tòa nhà sẽ kiểm tra đường ống nước chính ở tầng ba và tầng bốn thứ Hai tuần này từ 13h00 đến 15h30. Nước máy lạnh ở các căn hộ đó sẽ tạm ngắt ngắn trong khung giờ này, vì vậy vui lòng hứng sẵn nước uống từ trước.\nNgoài ra, cư dân vui lòng dời xe đạp dự phòng khỏi sảnh giữa ra giá phơi nắng sân nam trước trưa Chủ nhật để thợ sơn phủ lớp sơn trắng mới dọc tường cầu thang.',
          questions:[
            {id:'ind_ca2_03_q7',qNum:7,q:'Which apartments will experience a short water pause on Monday afternoon?',options:['A. Ground floor shops only','B. Third and fourth floor units','C. The north garden rooms','D. Every floor in the building'],ans:1,ansLetter:'B',explanation_vi:'Đoạn 1 ghi rõ việc kiểm tra đường nước áp dụng cho tầng ba và tầng bốn.'},
            {id:'ind_ca2_03_q8',qNum:8,q:'What are residents advised to do before 1:00 P.M. Monday?',options:['A. Turn off hallway lights','B. Store drinking water ahead of time','C. Pay monthly parking fees','D. Meet building painters outside'],ans:1,ansLetter:'B',explanation_vi:'Thông báo dặn cư dân hứng sẵn bình nước uống trước (fill drinking pots beforehand).'},
            {id:'ind_ca2_03_q9',qNum:9,q:'Why should bicycles be moved to the south yard rack?',options:['A. Painters are repainting stairwell walls.','B. The central hall is being locked overnight.','C. Trash trucks need wider entry lanes.','D. New roof solar panels will arrive soon.'],ans:0,ansLetter:'A',explanation_vi:'Vì thợ sẽ sơn lại tường dọc cầu thang bằng sơn trắng mới.'}
          ]
        },
        {
          setId:'ind_cefr_a2_04', part:7, test:'CEFR A2 Cooking Email', topic:'CEFR A2 · Nấu ăn & Sự kiện', passageType:'single', qRange:'10-12', docType:'confirmation email',
          instruction:'Read the cooking class email from Chef Hoa and answer the questions.',
          passageTitle:'Welcome to Sunday’s Healthy Soup Class!',
          passageContent:'<article><p>Hi Everyone,</p><p>Thank you for signing up for our Sunday afternoon Vegetable & Noodle Cooking Workshop from 2:00 P.M. to 4:30 P.M. We will chop fresh garden herbs, prepare golden broth from scratch, and finish with warm ginger fruit tea.</p><p>Clean white aprons, sharp knives, and wooden bowls await each student at Kitchen Station B. Please wear flat non-slip shoes and tie long hair neatly back. Bring two clean glass containers if you wish to carry spare broth home!</p><p>Chef Hoa</p></article>',
          passage_vi:'Chào cả nhà,\nCảm ơn các bạn đã đăng ký lớp Workshop Nấu Súp Rau & Mì Thanh Đạm chiều Chủ nhật từ 14h00 đến 16h30. Chúng ta sẽ thái rau thơm tươi từ vườn, nấu nước dùng vàng ươm từ đầu và kết thúc với trà gừng trái cây ấm.\nTạp dề trắng sạch, dao sắc và tô gỗ đã chuẩn bị sẵn cho mỗi học viên tại Trạm Bếp B. Vui lòng mang giày đế bệt chống trượt và buộc gọn tóc dài. Nhớ mang theo hai hộp thủy tinh sạch nếu muốn mang nước dùng dư về nhà nhé!\nĐầu bếp Hoa.',
          questions:[
            {id:'ind_ca2_04_q10',qNum:10,q:'What equipment is already waiting at Kitchen Station B?',options:['A. Clean glass take-home jars','B. Non-slip flat shoes','C. Aprons, knives, and bowls','D. Fresh garden seeds'],ans:2,ansLetter:'C',explanation_vi:'Đoạn 2 nêu sẵn tạp dề trắng, dao sắc và tô gỗ tại trạm bếp.'},
            {id:'ind_ca2_04_q11',qNum:11,q:'What footwear is recommended for participants?',options:['A. High leather boots','B. Flat shoes that do not slip','C. Soft wool house slippers','D. Loose plastic beach sandals'],ans:1,ansLetter:'B',explanation_vi:'Đầu bếp khuyên mang giày đế bằng chống trượt (flat non-slip shoes).'},
            {id:'ind_ca2_04_q12',qNum:12,q:'Why might someone bring two glass containers?',options:['A. To store dry spices on site','B. To take leftover broth home','C. To exchange broken bowls','D. To keep kitchen knives covered'],ans:1,ansLetter:'B',explanation_vi:'Nếu muốn mang phần nước dùng dư về nhà (carry spare broth home) thì mang hộp thủy tinh.'}
          ]
        },
        {
          setId:'ind_cefr_a2_05', part:7, test:'CEFR A2 Community Swap', topic:'CEFR A2 · Đọc sách & Chia sẻ', passageType:'single', qRange:'13-15', docType:'event flyer',
          instruction:'Read the neighborhood book swap flyer and answer the questions.',
          passageTitle:'Pine Street Autumn Book Swap',
          passageContent:'<article><h3>Reader Friends Circle</h3><p>Do old paper novels or children’s picture books fill your home shelves? Bring up to five clean, gently read books to Pine Street Café’s sunny courtyard this Sunday between 9:30 A.M. and 1:00 P.M. For each book you leave, receive one green token to pick any different title from the swap tables.</p><p>No money changes hands—and textbooks missing pages cannot be traded. Unclaimed novels after 1:00 P.M. will be packed kindly and donated to our mountain village mobile van.</p></article>',
          passage_vi:'HỘI BẠN ĐỌC PHỐ PINE\nTủ sách nhà bạn đang đầy tiểu thuyết cũ hay truyện tranh thiếu nhi? Hãy mang tối đa năm cuốn sách còn sạch đẹp tới sân nắng Quán Cà Phê Phố Pine Chủ nhật này từ 9h30 sáng đến 13h00. Với mỗi cuốn góp vào, bạn nhận một thẻ xu xanh để đổi lấy bất kỳ tựa sách khác trên bàn trao đổi.\nKhông dùng tiền mặt—và sách giáo khoa rách trang không được đổi. Sách còn lại sau 13h00 sẽ được đóng gói quyên tặng xe sách lưu động vùng núi.',
          questions:[
            {id:'ind_ca2_05_q13',qNum:13,q:'How many books can one visitor bring to trade?',options:['A. Up to two books','B. Up to five books','C. At least ten books','D. Any unlimited number'],ans:1,ansLetter:'B',explanation_vi:'Tờ rơi ghi rõ mang tối đa năm cuốn (up to five clean books).'},
            {id:'ind_ca2_05_q14',qNum:14,q:'What kind of books are NOT accepted at the swap table?',options:['A. Illustrated storybooks','B. Clean adventure novels','C. Textbooks with missing pages','D. Language pocket dictionaries'],ans:2,ansLetter:'C',explanation_vi:'Đoạn 2 loại trừ sách giáo khoa bị thiếu/rách trang (textbooks missing pages).'},
            {id:'ind_ca2_05_q15',qNum:15,q:'Where will leftover books go after 1:00 P.M.?',options:['A. Into recycling paper bins','B. To a mobile village book van','C. Onto Pine Street Café bookshelves','D. Back to the main city post office'],ans:1,ansLetter:'B',explanation_vi:'Sách còn dư sẽ được tặng cho xe sách lưu động vùng núi (mountain village mobile van).'}
          ]
        },
        {
          setId:'ind_cefr_a2_06', part:7, test:'CEFR A2 Travel Help', topic:'CEFR A2 · Vé tàu & Hoàn hủy', passageType:'single', qRange:'16-18', docType:'travel policy guide',
          instruction:'Read the passenger rail ticket help page and choose the best answer.',
          passageTitle:'Easy Rail Guide: Changing or Returning Tickets',
          passageContent:'<article><h3>Coastal Express Rail</h3><p>Travel plans shift sometimes—no problem! Passengers holding standard seat tickets may switch to an earlier or later departure on the same route free of charge if requested at least four hours before departure on our mobile app or at station counters.</p><p>If you cancel a trip completely over 24 hours ahead, eighty percent of the ticket cost returns straight to your original payment card within five weekdays. Same-day refunds are unavailable once the boarding gates open twenty minutes prior to takeoff.</p></article>',
          passage_vi:'ĐƯỜNG SẮT COASTAL EXPRESS\nKế hoạch di chuyển đôi khi thay đổi—không sao cả! Hành khách có vé ghế tiêu chuẩn được đổi miễn phí sang chuyến sớm hoặc muộn hơn trên cùng tuyến nếu yêu cầu trước ít nhất bốn tiếng qua ứng dụng hoặc tại quầy ga.\nNếu hủy hẳn chuyến trước hơn 24 giờ, tám mươi phần trăm giá vé sẽ được hoàn về thẻ thanh toán ban đầu trong năm ngày làm việc. Không hỗ trợ hoàn tiền trong ngày một khi cổng lên tàu mở hai mươi phút trước giờ chạy.',
          questions:[
            {id:'ind_ca2_06_q16',qNum:16,q:'When is changing to another train time on the same route free?',options:['A. Any time after the train departs','B. At least four hours before departure','C. Only inside the train compartment','D. Exclusively for monthly pass holders'],ans:1,ansLetter:'B',explanation_vi:'Hành khách được đổi chuyến miễn phí nếu yêu cầu trước tối thiểu bốn tiếng (at least four hours before departure).'},
            {id:'ind_ca2_06_q17',qNum:17,q:'How much money returns if a rider cancels more than a day ahead?',options:['A. 20 percent','B. 50 percent','C. 80 percent','D. 100 percent'],ans:2,ansLetter:'C',explanation_vi:'Hủy trước trên 24 giờ được hoàn 80% tiền vé (eighty percent).'},
            {id:'ind_ca2_06_q18',qNum:18,q:'How early do train boarding gates open before departure?',options:['A. Four hours ahead','B. Twenty-four hours ahead','C. Twenty minutes ahead','D. Five days ahead'],ans:2,ansLetter:'C',explanation_vi:'Câu cuối nêu cổng lên tàu mở 20 phút trước giờ xuất bến.'}
          ]
        },
        {
          setId:'ind_cefr_a2_07', part:7, test:'CEFR A2 Study Blog', topic:'CEFR A2 · Học tập & Thói quen', passageType:'single', qRange:'19-21', docType:'study blog post',
          instruction:'Read the short study tips post and choose the best answer.',
          passageTitle:'Why Ten-Minute Daily Study Beats Weekend Cramming',
          passageContent:'<article><h3>Smart Language Notes</h3><p>Many busy adult learners try saving all vocabulary review until Sunday night, reading eighty flashcards in one tiring sitting. Yet memory research consistently shows our brains hold onto words far better when we revisit small sets of twelve to fifteen cards each morning over six days.</p><p>Pair each word with one vivid sentence aloud while walking or making morning tea. Quick daily testing—not passive reading—builds automatic recall when you actually need to speak.</p></article>',
          passage_vi:'NHẬT KÝ HỌC NGÔN NGỮ THÔNG MINH\nNhiều học viên bận rộn thường dồn hết ôn từ vựng tới tối Chủ nhật, đọc tám mươi thẻ trong một lần mệt nhoài. Tuy nhiên nghiên cứu trí nhớ chỉ ra não bộ giữ từ tốt hơn hẳn khi ta xem lại nhóm nhỏ mười hai đến mười lăm thẻ mỗi sáng qua sáu ngày.\nHãy ghép mỗi từ với một câu đọc to sống động trong lúc đi bộ hoặc pha trà sáng. Việc tự kiểm tra nhanh hằng ngày—chứ không phải đọc lướt thụ động—tạo nên phản xạ nhớ chủ động khi bạn cần nói thật.',
          questions:[
            {id:'ind_ca2_07_q19',qNum:19,q:'What mistake do many busy adult learners make on Sundays?',options:['A. Listening to fast podcasts too early','B. Cramming too many flashcards at once','C. Writing essays with thick blue pens','D. Joining two morning walking clubs'],ans:1,ansLetter:'B',explanation_vi:'Đoạn 1 nêu thói quen dồn 80 thẻ đọc một lần vào tối Chủ nhật gây mệt mỏi kém hiệu quả.'},
            {id:'ind_ca2_07_q20',qNum:20,q:'How many cards per morning does the post suggest reviewing?',options:['A. Between 12 and 15 cards','B. Around 80 cards daily','C. Only 2 or 3 phrases','D. Exactly 40 grammar pages'],ans:0,ansLetter:'A',explanation_vi:'Bài viết khuyên ôn nhóm nhỏ 12 đến 15 thẻ mỗi sáng (twelve to fifteen cards).'},
            {id:'ind_ca2_07_q21',qNum:21,q:'According to the writer, what builds real automatic word recall?',options:['A. Passive reading before sleep','B. Copying word lists ten times quietly','C. Quick daily active testing aloud','D. Skipping tricky pronunciation drills'],ans:2,ansLetter:'C',explanation_vi:'Câu cuối khẳng định tự kiểm tra nhanh hàng ngày (quick daily testing) giúp nhớ chủ động thay vì đọc thụ động.'}
          ]
        },
        {
          setId:'ind_cefr_a2_08', part:7, test:'CEFR A2 Hotel Stay', topic:'CEFR A2 · Du lịch & Khách sạn', passageType:'single', qRange:'22-24', docType:'hotel welcome card',
          instruction:'Read the seaside guesthouse welcome card and answer the questions.',
          passageTitle:'Seabreeze Guesthouse — Helpful Guest Information',
          passageContent:'<article><h3>Seabreeze Guesthouse</h3><p>Welcome to our peaceful coastal guesthouse! Morning breakfast featuring warm noodle soup, fresh mango slices, and hot coffee is served on the second-floor sea terrace between 6:30 A.M. and 9:30 A.M. Free bicycles sit by the front palm garden—just leave your key card number at reception before cycling to town.</p><p>Quiet hours start at 10:00 P.M. across hallways so every traveler gets deep rest. If your morning ferry departs earlier than 6:30 A.M., tell reception before 8:00 P.M. to arrange a neat packed breakfast box.</p></article>',
          passage_vi:'NHÀ KHÁCH SEABREEZE — THÔNG TIN DÀNH CHO KHÁCH\nChào mừng đến nhà khách ven biển yên bình của chúng tôi! Bữa sáng gồm phở nóng, xoài tươi cắt lát và cà phê nóng phục vụ tại sân hiên hướng biển tầng hai từ 6h30 đến 9h30 sáng. Xe đạp miễn phí đặt cạnh vườn dừa phía trước—chỉ cần báo số thẻ phòng tại lễ tân trước khi đạp vào thị trấn.\nGiờ giữ yên tĩnh bắt đầu từ 22h00 dọc các hành lang để mọi du khách được nghỉ ngơi sâu. Nếu phà sáng của bạn khởi hành sớm hơn 6h30, hãy báo lễ tân trước 20h00 tối hôm trước để chuẩn bị hộp đồ ăn sáng mang theo gọn gàng.',
          questions:[
            {id:'ind_ca2_08_q22',qNum:22,q:'Where is morning breakfast served at Seabreeze Guesthouse?',options:['A. Inside the front palm garden','B. On the second-floor sea terrace','C. Beside the town ferry pier','D. Inside each guest bedroom'],ans:1,ansLetter:'B',explanation_vi:'Bữa sáng được phục vụ tại sân hiên hướng biển tầng hai (second-floor sea terrace).'},
            {id:'ind_ca2_08_q23',qNum:23,q:'What must guests do before borrowing a free bicycle?',options:['A. Pay a ten-dollar cash deposit','B. Share their key card number at reception','C. Sign up on Thursday morning','D. Return before 9:30 A.M. breakfast'],ans:1,ansLetter:'B',explanation_vi:'Khách cần báo số thẻ phòng tại quầy lễ tân trước khi lấy xe đạp miễn phí.'},
            {id:'ind_ca2_08_q24',qNum:24,q:'How can early travelers get breakfast if their ferry leaves before 6:30 A.M.?',options:['A. Ask reception before 8:00 P.M. for a takeaway box','B. Cook warm noodles in the lobby kitchen','C. Order free drinks on the ferry deck','D. Check out without eating anything'],ans:0,ansLetter:'A',explanation_vi:'Khách đi phà sớm hơn 6h30 báo lễ tân trước 20h00 để được chuẩn bị hộp đồ ăn sáng mang theo.'}
          ]
        }
      ],
      cefr_b1: [
        {
          setId:'ind_cefr_b1_01', part:7, test:'CEFR B1 Society & Health', topic:'CEFR B1 · Đời sống đô thị & Môi trường', passageType:'single', qRange:'1-4', docType:'magazine feature',
          instruction:'Read the magazine feature on urban bike networks and answer the questions.',
          passageTitle:'Why Protected Bike Lanes Change Commuting Habits',
          passageContent:'<article><h3>Urban Mobility Monthly</h3><p>For years, municipal transport surveys showed that nearly half of car drivers lived less than five kilometers from their workplace yet felt reluctant to cycle. When reporters interviewed residents, the main obstacle was rarely physical fitness—it was sharing narrow lanes with fast-moving delivery trucks.</p><p>In districts that separated bicycle tracks from vehicle traffic using low concrete planters, weekday cycling trips more than doubled within eighteen months. Surprisingly, small cafés and bakeries along those corridors also reported higher foot traffic because cyclists stopped frequently for quick purchases, whereas car drivers rarely pulled over.</p></article>',
          passage_vi:'TẠP CHÍ GIAO THÔNG ĐÔ THỊ\nNhiều năm liền, khảo sát giao thông cho thấy gần một nửa người lái ô tô sống cách nơi làm dưới năm kilômét nhưng vẫn ngần ngại đạp xe. Khi phóng viên phỏng vấn cư dân, trở ngại lớn nhất hiếm khi là thể lực—mà là việc phải đi chung làn hẹp với xe tải giao hàng chạy nhanh.\nTại những khu vực tách hẳn làn xe đạp khỏi dòng ô tô bằng bồn cây bê tông thấp, số chuyến đi làm bằng xe đạp trong tuần đã tăng hơn gấp đôi chỉ sau mười tám tháng. Đáng ngạc nhiên là các quán cà phê và tiệm bánh nhỏ dọc tuyến đường đó cũng ghi nhận lượng khách tăng vì người đi xe đạp dễ dàng tấp vào mua nhanh, điều mà người lái ô tô ít khi làm.',
          questions:[
            {id:'ind_cb1_01_q1',qNum:1,q:'What was the primary reason many drivers avoided cycling to work?',options:['A. Bicycle prices rose sharply.','B. Riding next to fast trucks felt unsafe.','C. Most workplaces were over ten kilometers away.','D. Winter rain damaged city streets.'],ans:1,ansLetter:'B',explanation_vi:'Đoạn 1 chỉ rõ trở ngại chính là phải đi chung làn hẹp với xe tải chạy nhanh.'},
            {id:'ind_cb1_01_q2',qNum:2,q:'The word "reluctant" in paragraph 1 is closest in meaning to -------.',options:['A. hesitant','B. eager','C. careless','D. proud'],ans:0,ansLetter:'A',explanation_vi:'Reluctant (do dự, ngần ngại) đồng nghĩa với hesitant.'},
            {id:'ind_cb1_01_q3',qNum:3,q:'What happened eighteen months after concrete planters separated the lanes?',options:['A. Bakery revenues dropped sharply.','B. Delivery trucks stopped using the district.','C. Weekday cycling trips more than doubled.','D. Traffic speeds increased for private cars.'],ans:2,ansLetter:'C',explanation_vi:'Đoạn 2 nêu số chuyến đi làm ngày thường bằng xe đạp tăng hơn gấp đôi (more than doubled) sau 18 tháng.'},
            {id:'ind_cb1_01_q4',qNum:4,q:'Why did local shops benefit from the new bike lanes?',options:['A. Cyclists found it easy to stop briefly for purchases.','B. The city lowered shop rent along bike corridors.','C. Truck drivers bought more morning coffee.','D. Cafés installed paid bicycle lockers.'],ans:0,ansLetter:'A',explanation_vi:'Người đi xe đạp hay ghé mua nhanh hơn so với người lái ô tô khó tìm chỗ tấp vào.'}
          ]
        },
        {
          setId:'ind_cefr_b1_02', part:7, test:'CEFR B1 Learning Psychology', topic:'CEFR B1 · Phương pháp học tập hiệu quả', passageType:'single', qRange:'5-7', docType:'study brief',
          instruction:'Read the passage on spaced practice and choose the best answer.',
          passageTitle:'Short Daily Recall Beats Marathon Cramming',
          passageContent:'<article><h3>Education Insights</h3><p>High-school students preparing for graduation exams frequently believe that reading highlighted notes for four straight hours builds strong memory. However, cognitive experiments show that rereading feels smooth precisely because the eyes recognize familiar ink—creating a false sense of mastery.</p><p>By contrast, testing oneself in brief twenty-minute sessions over several days forces the brain to actively pull words and grammar rules out of memory. Although retrieval practice feels slightly harder in the moment, students who use spaced quizzes retain roughly twice as much material three weeks later.</p></article>',
          passage_vi:'GÓC NHÌN GIÁO DỤC\nHọc sinh trung học ôn thi tốt nghiệp thường tin rằng đọc lướt vở ghi chú đánh dấu màu suốt bốn tiếng liên tục sẽ giúp nhớ chắc. Tuy nhiên, các thí nghiệm nhận thức chỉ ra rằng việc đọc lại cho cảm giác trôi chảy chính vì mắt nhận diện nét chữ quen thuộc—tạo ra ảo giác đã nắm vững kiến thức.\nNgược lại, tự kiểm tra bản thân trong những phiên ngắn hai mươi phút rải đều nhiều ngày buộc não phải chủ động kéo từ vựng và quy tắc ngữ pháp ra khỏi trí nhớ. Dù luyện truy xuất hơi khó nhằn hơn ngay lúc học, học sinh áp dụng bài kiểm tra giãn cách giữ được lượng kiến thức gấp khoảng hai lần sau ba tuần.',
          questions:[
            {id:'ind_cb1_02_q5',qNum:5,q:'Why can rereading highlighted notes mislead learners?',options:['A. Visual familiarity feels like true understanding.','B. Highlighted ink fades too quickly.','C. Four-hour sessions damage eyesight.','D. Grammar rules change every semester.'],ans:0,ansLetter:'A',explanation_vi:'Đoạn 1 giải thích mắt thấy chữ quen thuộc nên tạo ảo giác đã thuộc bài.'},
            {id:'ind_cb1_02_q6',qNum:6,q:'What advantage does spaced self-testing offer after three weeks?',options:['A. Learners spend zero time reviewing notes.','B. Twice as much material stays remembered.','C. Students skip vocabulary exams altogether.','D. Highlighted notebooks are no longer printed.'],ans:1,ansLetter:'B',explanation_vi:'Đoạn 2 nêu người học dùng bài kiểm tra giãn cách nhớ được gấp đôi lượng kiến thức sau 3 tuần.'},
            {id:'ind_cb1_02_q7',qNum:7,q:'Which title best fits the passage?',options:['A. Why Colorful Highlighters Improve Reading Speed','B. Active Spaced Practice Over Passive Cramming','C. How Four-Hour Study Marathons Raise Test Scores','D. Memorizing Dictionaries Without Context'],ans:1,ansLetter:'B',explanation_vi:'Toàn bài so sánh luyện tập giãn cách chủ động hiệu quả hơn học dồn đọc lướt thụ động.'}
          ]
        },
        {
          setId:'ind_cefr_b1_03', part:7, test:'CEFR B1 Workplace & Community', topic:'CEFR B1 · Thư viện Dụng cụ Khu phố', passageType:'single', qRange:'8-11', docType:'community feature',
          instruction:'Read the feature on a neighborhood tool library and choose the best answer.',
          passageTitle:'Borrowing a Drill Instead of Buying One',
          passageContent:'<article><h3>Neighborhood Circular Living</h3><p>Most household power drills sit inside closets for nearly their entire lifespan, running for an average of just fifteen minutes per year. To cut clutter and save families money, Greenview District opened a Saturday Tool Library inside a converted railway shed.</p><p>Members pay twenty dollars annually to borrow ladders, electric sanders, and sewing machines for up to five days. Volunteer retired mechanics sharpen blades every Tuesday evening so tools stay safe without raising fees.</p></article>',
          passage_vi:'ĐỜI SỐNG TUẦN HOÀN KHU PHỐ\nPhần lớn máy khoan gia đình nằm yên trong tủ gần như suốt vòng đời, trung bình chỉ chạy tổng cộng mười lăm phút mỗi năm. Để giảm đồ đạc bừa bộn và giúp các gia đình tiết kiệm, Quận Greenview đã mở Thư viện Dụng cụ ngày Thứ Bảy trong nhà kho ga tàu cũ.\nThành viên đóng hai mươi đô-la mỗi năm để mượn thang, máy chà nhám điện và máy khâu tối đa năm ngày. Các thợ máy nghỉ hưu tình nguyện mài lưỡi dao mỗi tối thứ Ba để dụng cụ luôn an toàn mà không cần tăng phí.',
          questions:[
            {id:'ind_cb1_03_q8',qNum:8,q:'Why did Greenview District establish the Tool Library?',options:['A. To train full-time railway builders','B. To reduce unused home tools and save money','C. To sell discounted power drills monthly','D. To replace Saturday farmer booths'],ans:1,ansLetter:'B',explanation_vi:'Đoạn 1 nêu mục tiêu cắt giảm đồ để chật tủ và tiết kiệm tiền cho các gia đình.'},
            {id:'ind_cb1_03_q9',qNum:9,q:'How long can a member keep a borrowed sewing machine?',options:['A. Fifteen minutes','B. Five days','C. Two weeks','D. One year'],ans:1,ansLetter:'B',explanation_vi:'Thành viên được mượn tối đa năm ngày (up to five days).'},
            {id:'ind_cb1_03_q10',qNum:10,q:'Who maintains the sharpness of the library tools?',options:['A. Paid store sales clerks','B. City rail inspectors','C. Retired mechanics volunteering on Tuesdays','D. High-school carpentry teams'],ans:2,ansLetter:'C',explanation_vi:'Thợ máy nghỉ hưu tình nguyện mài lưỡi vào mỗi tối thứ Ba.'},
            {id:'ind_cb1_03_q11',qNum:11,q:'The word "annually" in paragraph 2 is closest in meaning to -------.',options:['A. each year','B. once a week','C. every morning','D. per hour'],ans:0,ansLetter:'A',explanation_vi:'Annually = hằng năm (each year).'}
          ]
        },
        {
          setId:'ind_cefr_b1_04', part:7, test:'CEFR B1 Campus Life', topic:'CEFR B1 · Ký túc xá & Chi tiêu', passageType:'single', qRange:'12-15', docType:'student notice',
          instruction:'Read the university housing advisor guide and answer the questions.',
          passageTitle:'Smart Grocery Habits for First-Year Students',
          passageContent:'<article><h3>Campus Student Handbook</h3><p>First-year students cooking independently for the first time often overspend during September because they buy bulky sauces and rare spices for single recipes. Campus nutrition advisors suggest planning four core meals built around versatile staples like oats, dry beans, and seasonal greens.</p><p>Checking shared dormitory pantry shelves before walking to the supermarket also prevents buying duplicate bags of rice or salt. Splitting large vegetable crates among three roommates typically trims monthly food bills by thirty percent.</p></article>',
          passage_vi:'CẨM NANG SINH VIÊN NỘI TRÚ\nSinh viên năm nhất mới tự nấu ăn thường chi tiêu quá tay trong tháng Chín vì mua các loại sốt hộp lớn và gia vị hiếm chỉ để nấu một món. Cố vấn dinh dưỡng khuyên nên lên thực đơn bốn bữa cốt lõi xoay quanh nguyên liệu đa dụng như yến mạch, đậu khô và rau theo mùa.\nKiểm tra kệ đồ dùng chung của phòng trước khi ra siêu thị cũng giúp tránh mua trùng gạo hay muối. Chia sẻ thùng rau lớn giữa ba bạn cùng phòng thường cắt giảm hóa đơn ăn uống hằng tháng tới ba mươi phần trăm.',
          questions:[
            {id:'ind_cb1_04_q12',qNum:12,q:'What common mistake raises September spending for new students?',options:['A. Eating out at campus cafés every hour','B. Buying uncommon spices for a single dish','C. Ordering bottled water by air freight','D. Losing dormitory pantry keys'],ans:1,ansLetter:'B',explanation_vi:'Đoạn 1 ghi sinh viên hay mua gia vị hiếm và sốt lọ lớn chỉ cho một công thức đơn lẻ.'},
            {id:'ind_cb1_04_q13',qNum:13,q:'Why should roommates check shared pantry shelves first?',options:['B. To avoid purchasing duplicate everyday staples','A. To throw away fresh oats early','C. To measure refrigerator wattage','D. To schedule weekend laundry shifts'],ans:0,ansLetter:'A',explanation_vi:'Kiểm tra kệ chung giúp tránh mua trùng túi gạo hoặc muối sẵn có.'},
            {id:'ind_cb1_04_q14',qNum:14,q:'How much can roommates typically save by splitting vegetable crates?',options:['A. About ten percent','B. Roughly thirty percent','C. Nearly seventy percent','D. Around five dollars yearly'],ans:1,ansLetter:'B',explanation_vi:'Câu cuối nêu mức tiết kiệm khoảng 30% chi phí ăn uống hằng tháng.'},
            {id:'ind_cb1_04_q15',qNum:15,q:'The word "versatile" in paragraph 1 means -------.',options:['A. useful in many ways','B. strictly frozen','C. difficult to cook','D. imported by ship'],ans:0,ansLetter:'A',explanation_vi:'Versatile (đa dụng, linh hoạt) dùng được vào nhiều món ăn.'}
          ]
        },
        {
          setId:'ind_cefr_b1_05', part:7, test:'CEFR B1 Work Culture', topic:'CEFR B1 · Làm việc nhóm & Giao tiếp', passageType:'single', qRange:'16-19', docType:'office memo',
          instruction:'Read the internal office announcement on meeting agendas and answer the questions.',
          passageTitle:'New Fifteen-Minute Standing Check-Ins',
          passageContent:'<article><h3>Harbor Design Office Memo</h3><p>Starting next Monday, Tuesday afternoon budget reviews will move from ninety-minute seated sessions to focused fifteen-minute standing check-ins beside the north glass wall. Teams noticed that lengthy slide decks spent too much time reading figures everyone had already seen online.</p><p>Under the new format, each department sends a one-page summary link by noon Monday. Meeting minutes are reserved strictly for roadblocks requiring shared decisions across teams.</p></article>',
          passage_vi:'THÔNG BÁO VĂN PHÒNG THIẾT KẾ HARBOR\nBắt đầu từ thứ Hai tới, buổi rà soát ngân sách chiều thứ Ba sẽ chuyển từ cuộc họp ngồi chín mươi phút sang họp đứng tập trung mười lăm phút cạnh vách kính phía bắc. Các nhóm nhận ra những bản trình chiếu dài tốn quá nhiều giờ chỉ để đọc lại số liệu ai cũng đã xem trực tuyến.\nTheo hình thức mới, mỗi phòng gửi liên kết tóm tắt một trang trước trưa thứ Hai. Thời lượng họp chỉ dành riêng cho các vướng mắc cần quyết định phối hợp giữa nhiều nhóm.',
          questions:[
            {id:'ind_cb1_05_q16',qNum:16,q:'Why is the office replacing ninety-minute seated budget meetings?',options:['A. The conference chairs are broken.','B. Long meetings mostly repeated online numbers.','C. Half the staff moved to another floor.','D. Projectors lacked spare power cords.'],ans:1,ansLetter:'B',explanation_vi:'Các slide dài tốn quá nhiều thời gian đọc lại số liệu mà mọi người đã xem online.'},
            {id:'ind_cb1_05_q17',qNum:17,q:'When must departments share their one-page summary links?',options:['A. By noon Monday','B. On Tuesday morning','C. Every Friday evening','D. During the stand-up itself'],ans:0,ansLetter:'A',explanation_vi:'Đoạn 2 nêu rõ hạn gửi tóm tắt trước 12h trưa thứ Hai (by noon Monday).'},
            {id:'ind_cb1_05_q18',qNum:18,q:'What topics are discussed during the fifteen-minute check-in?',options:['A. Personal vacation photos','B. Roadblocks needing cross-team decisions','C. Word-for-word reading of full budgets','D. Office cafeteria menu polls'],ans:1,ansLetter:'B',explanation_vi:'Cuộc họp ngắn dành riêng cho các điểm nghẽn (roadblocks) cần quyết định chung.'},
            {id:'ind_cb1_05_q19',qNum:19,q:'Where will the new standing meetings take place?',options:['A. In the basement print room','B. Beside the north glass wall','C. At an outdoor coffee stand','D. Inside Director Park’s office'],ans:1,ansLetter:'B',explanation_vi:'Đoạn 1 ghi địa điểm họp đứng cạnh vách kính phía bắc (beside the north glass wall).'}
          ]
        },
        {
          setId:'ind_cefr_b1_06', part:7, test:'CEFR B1 Travel & Rail', topic:'CEFR B1 · Du lịch bền vững & Tàu hỏa', passageType:'single', qRange:'20-23', docType:'travel magazine',
          instruction:'Read the travel article about scenic sleeper trains and answer the questions.',
          passageTitle:'Night Sleeper Trains Attract Eco-Minded Travelers',
          passageContent:'<article><h3>Coastal Travel Quarterly</h3><p>Overnight sleeper carriages connecting northern mountain towns with southern harbor cities are selling out months ahead this year. Passengers prefer boarding quietly at nine in the evening, resting comfortably inside clean couchette cabins, and stepping straight into downtown coffee shops at sunrise without airport baggage lines.</p><p>Environmental agencies note that electric rail journeys release roughly one-seventh of the emissions produced by short-haul domestic flights along the same corridor.</p></article>',
          passage_vi:'TẠP CHÍ DU LỊCH VEN BIỂN\nCác toa tàu đêm giường nằm nối thị trấn vùng núi phía bắc với thành phố cảng phía nam đang cháy vé trước nhiều tháng trong năm nay. Hành khách ưa thích lên tàu nhẹ nhàng lúc chín giờ tối, nghỉ ngơi thoải mái trong khoang sạch sẽ và bước thẳng ra quán cà phê trung tâm lúc bình minh mà không qua hàng đợi hành lý sân bay.\nCơ quan môi trường ghi nhận hành trình tàu điện chỉ phát thải xấp xỉ một phần bảy lượng khí thải so với chuyến bay nội địa cự ly ngắn cùng tuyến.',
          questions:[
            {id:'ind_cb1_06_q20',qNum:20,q:'What practical comfort attracts passengers to overnight sleeper trains?',options:['A. Free mountain hiking boots','B. Arriving downtown rested without airport queues','C. Unlimited gourmet seafood dinners','D. Traveling twice as fast as jets'],ans:1,ansLetter:'B',explanation_vi:'Hành khách được nghỉ ngơi trên khoang sạch và tới thẳng trung tâm lúc bình minh không cần xếp hàng sân bay.'},
            {id:'ind_cb1_06_q21',qNum:21,q:'At what hour do travelers board the evening train?',options:['A. Around 6:00 A.M.','B. At 9:00 P.M.','C. Exactly at midnight','D. Before 4:00 P.M.'],ans:1,ansLetter:'B',explanation_vi:'Đoạn 1 nêu giờ lên tàu lúc chín giờ tối (at nine in the evening).'},
            {id:'ind_cb1_06_q22',qNum:22,q:'How do rail emissions compare with short domestic flights?',options:['A. Trains release about one-seventh as much carbon.','B. Flights produce slightly lower emissions.','C. Both release identical greenhouse amounts.','D. Mountain trains emit more in winter.'],ans:0,ansLetter:'A',explanation_vi:'Đoạn 2 khẳng định tàu điện chỉ thải khoảng 1/7 (one-seventh) lượng phát thải của chuyến bay ngắn.'},
            {id:'ind_cb1_06_q23',qNum:23,q:'What is implied about sleeper ticket demand this year?',options:['A. Seats remain easy to buy at departure.','B. Travelers need to reserve early due to high demand.','C. Southern routes closed for track repair.','D. Prices fell below weekday commuter buses.'],ans:1,ansLetter:'B',explanation_vi:'Vé bán hết trước nhiều tháng (selling out months ahead) chứng tỏ cần đặt sớm.'}
          ]
        },
        {
          setId:'ind_cefr_b1_07', part:7, test:'CEFR B1 Health & Ergonomics', topic:'CEFR B1 · Sức khỏe Mắt & Tư thế', passageType:'single', qRange:'24-27', docType:'health leaflet',
          instruction:'Read the workplace wellness brochure on protecting eye comfort and answer the questions.',
          passageTitle:'The Simple 20-20-20 Habit for Screen Workers',
          passageContent:'<article><h3>Clinic Eye-Care Advisory</h3><p>Software analysts, accountants, and university students often blame blue-light glare alone for dry afternoon headaches. Yet eye specialists point out that our blinking rate drops sharply whenever eyes stay locked onto flat displays just fifty centimeters away.</p><p>Following the easy 20-20-20 guideline prevents strain reliably: every twenty minutes, pause briefly and look calmly toward a window corner or tree trunk roughly twenty feet away for twenty unhurried seconds while blinking normally.</p></article>',
          passage_vi:'TỜ RƠI CHĂM SÓC MẮT PHÒNG KHÁM\nLập trình viên, kế toán và sinh viên thường đổ lỗi hoàn toàn cho ánh sáng xanh khiến đầu khô mỏi vào buổi chiều. Nhưng bác sĩ nhãn khoa chỉ ra rằng tần suất chớp mắt giảm mạnh mỗi khi mắt dán chặt vào màn hình phẳng cách chỉ năm mươi xăng-ti-mét.\nThực hành quy tắc đơn giản 20-20-20 giúp ngừa mỏi mắt rõ rệt: cứ sau hai mươi phút, dừng nhẹ và nhìn thư thái về phía góc cửa sổ hoặc thân cây cách khoảng hai mươi bộ (sáu mét) trong hai mươi giây kết hợp chớp mắt tự nhiên.',
          questions:[
            {id:'ind_cb1_07_q24',qNum:24,q:'What overlooked factor often dries out eyes during computer work?',options:['A. Sitting too far from bright windows','B. Blinking noticeably less while staring close','C. Reading printed textbooks outdoors','D. Using large wall-mounted calendars'],ans:1,ansLetter:'B',explanation_vi:'Đoạn 1 nhấn mạnh tần suất chớp mắt giảm mạnh (blinking rate drops sharply) khi nhìn gần màn hình.'},
            {id:'ind_cb1_07_q25',qNum:25,q:'How far away should you look every twenty minutes under the rule?',options:['A. Roughly fifty centimeters','B. About twenty feet','C. Exactly two kilometers','D. Straight down at your keyboard'],ans:1,ansLetter:'B',explanation_vi:'Hướng dẫn khuyên nhìn vật cách khoảng 20 feet (~6m) trong 20 giây.'},
            {id:'ind_cb1_07_q26',qNum:26,q:'How long does each visual break last?',options:['A. Twenty seconds','B. Two full minutes','C. Twenty minutes','D. Five seconds'],ans:0,ansLetter:'A',explanation_vi:'Mỗi lần nghỉ nhìn xa kéo dài hai mươi giây (twenty unhurried seconds).'},
            {id:'ind_cb1_07_q27',qNum:27,q:'What should you remember to do while looking toward a distant tree?',options:['A. Close eyes completely shut','B. Keep blinking naturally','C. Adjust chair wheels downward','D. Increase screen brightness fully'],ans:1,ansLetter:'B',explanation_vi:'Cuối đoạn 2 nhắc nhớ chớp mắt bình thường (blinking normally).'}
          ]
        },
        {
          setId:'ind_cefr_b1_08', part:7, test:'CEFR B1 Media Literacy', topic:'CEFR B1 · Đọc tin tức tỉnh táo', passageType:'single', qRange:'28-31', docType:'library guide',
          instruction:'Read the library digital literacy handout and choose the best answer.',
          passageTitle:'Three Quick Checks Before Forwarding Viral Headlines',
          passageContent:'<article><h3>Public Library Digital Guide</h3><p>Eye-catching headlines shared rapidly across social messaging chats often rely on cropped photos taken years earlier at unrelated events. Before clicking forward, take thirty seconds to trace three reliable clues: inspect the actual publication date, verify whether any primary scientist or municipal office is quoted directly, and check if two independent newspapers report the same figures.</p><p>Pause briefly whenever a post pushes extreme fear or instant miracles—calm reporting explains messy limitations clearly.</p></article>',
          passage_vi:'HƯỚNG DẪN ĐỌC HIỂU SỐ THƯ VIỆN CÔNG CỘNG\nNhững dòng tít giật gân lan nhanh trên nhóm chat mạng xã hội thường dựa vào ảnh cắt cúp chụp từ nhiều năm trước tại sự kiện chẳng liên quan. Trước khi bấm chuyển tiếp, hãy dành ba mươi giây rà ba manh mối tin cậy: xem ngày xuất bản gốc, kiểm tra xem có trích dẫn trực tiếp nhà khoa học hay cơ quan thành phố nào không, và đối chiếu xem hai tờ báo độc lập có đưa cùng số liệu không.\nHãy dừng lại một nhịp mỗi khi bài đăng đẩy nỗi sợ cực đoan hoặc phép màu tức thì—bài báo điềm tĩnh luôn giải thích rõ cả những giới hạn thực tế.',
          questions:[
            {id:'ind_cb1_08_q28',qNum:28,q:'How are misleading viral posts often assembled?',options:['A. Using cropped older photographs out of context','B. Printing complex footnotes on page one','C. Consulting three neighborhood mayors','D. Translating poems from municipal archives'],ans:0,ansLetter:'A',explanation_vi:'Đoạn 1 nêu tin giả hay dùng ảnh cắt cúp chụp từ nhiều năm trước tại sự kiện khác.'},
            {id:'ind_cb1_08_q29',qNum:29,q:'Which habit does the guide recommend before sharing news?',options:['A. Checking the date and verifying two independent outlets','B. Asking classmates to forward faster','C. Skipping quotes from primary scientists','D. Judging accuracy solely by image color'],ans:0,ansLetter:'A',explanation_vi:'Cẩm nang khuyên kiểm tra ngày đăng, nguồn trích dẫn gốc và đối chiếu hai tờ báo độc lập.'},
            {id:'ind_cb1_08_q30',qNum:30,q:'What tone characterizes trustworthy reporting according to the guide?',options:['A. Urgent panic and extreme promises','B. Calm explanation acknowledging real limits','C. Short slogans without dates or names','D. Anonymous gossip from chat threads'],ans:1,ansLetter:'B',explanation_vi:'Câu cuối nói bài báo điềm tĩnh giải thích rõ các giới hạn thực tế (explains messy limitations clearly).'},
            {id:'ind_cb1_08_q31',qNum:31,q:'How long does the recommended pre-share verification take?',options:['A. Thirty seconds','B. Thirty minutes','C. Two whole days','D. Three hours'],ans:0,ansLetter:'A',explanation_vi:'Đoạn 1 gợi ý dành ba mươi giây (thirty seconds) để kiểm tra trước khi bấm chia sẻ.'}
          ]
        }
      ],
      cefr_b2: [
        {
          setId:'ind_cefr_b2_01', part:7, test:'CEFR B2 Urban Infrastructure', topic:'CEFR B2 · Thành phố thấm nước & Quy hoạch', passageType:'single', qRange:'1-4', docType:'policy analysis',
          instruction:'Read the urban engineering report on permeable pavement and answer the questions.',
          passageTitle:'Sponge Streets Ease Flash Flooding Without Giant Pipes',
          passageContent:'<article><h3>Municipal Resilience Review</h3><p>Traditional asphalt streets treat heavy rain as a nuisance to channel rapidly into underground storm sewers. During extreme cloudbursts, however, rigid concrete drains frequently back up, submerging intersections and overwhelming treatment plants.</p><p>By replacing conventional parking lanes with porous interlocking pavers laid over deep crushed-gravel beds, pilot wards in coastal Harbor City absorbed nearly sixty percent of seasonal storm runoff directly beneath sidewalks. Beyond reducing street puddles, stored subsurface moisture cooled neighboring brick buildings noticeably throughout dry July afternoons, cutting afternoon cooling demand without extra machinery.</p></article>',
          passage_vi:'BẢN TIN QUY HOẠCH ĐÔ THỊ BỀN VỮNG\nĐường nhựa truyền thống coi mưa lớn là thứ phiền toái cần đẩy thật nhanh xuống cống ngầm. Tuy nhiên trong các trận mưa trút đột ngột, hệ thống cống bê tông cứng thường bị trào ngược, làm ngập ngã tư và gây quá tải nhà máy xử lý.\nBằng cách thay thế làn đỗ xe thông thường bằng gạch lát rỗng liên kết đặt trên lớp đá dăm nghiền sâu, các phường thí điểm ở Thành phố Cảng đã thẩm thấu gần sáu mươi phần trăm lượng nước mưa mùa trực tiếp xuống dưới vỉa hè. Ngoài việc giảm ngập mặt đường, độ ẩm tích giữ dưới nền còn làm mát rõ rệt các tòa nhà gạch lân cận suốt những buổi chiều tháng Bảy khô nóng, giảm nhu cầu điều hòa mà không cần thêm máy móc.',
          questions:[
            {id:'ind_cb2_01_q1',qNum:1,q:'What drawback of traditional asphalt drainage is highlighted in paragraph 1?',options:['A. Treatment plants close every July.','B. Rigid underground sewers easily back up in fierce cloudbursts.','C. Asphalt melts under light morning drizzle.','D. Crushed gravel blocks neighborhood intersections.'],ans:1,ansLetter:'B',explanation_vi:'Đoạn 1 chỉ rõ cống bê tông cứng dễ trào ngược và quá tải trong trận mưa trút đột ngột.'},
            {id:'ind_cb2_01_q2',qNum:2,q:'How much storm runoff did porous sidewalk pavers capture in Harbor City pilots?',options:['A. About 15 percent','B. Roughly 30 percent','C. Nearly 60 percent','D. Exactly 95 percent'],ans:2,ansLetter:'C',explanation_vi:'Đoạn 2 ghi gần sáu mươi phần trăm (nearly sixty percent) nước mưa được hấp thụ.'},
            {id:'ind_cb2_01_q3',qNum:3,q:'What unexpected secondary benefit did stored ground moisture provide?',options:['A. Lower afternoon cooling needs in nearby buildings','B. Faster drying times for painted parking stripes','C. Elimination of regular street sweeping crews','D. Immediate revenue from gravel exports'],ans:0,ansLetter:'A',explanation_vi:'Độ ẩm giữ dưới đất giúp làm mát các tòa nhà gạch xung quanh và giảm nhu cầu điều hòa.'},
            {id:'ind_cb2_01_q4',qNum:4,q:'The word "conventional" in paragraph 2 is closest in meaning to -------.',options:['A. standard','B. temporary','C. ornamental','D. disputed'],ans:0,ansLetter:'A',explanation_vi:'Conventional = thông thường, theo lối chuẩn cũ (standard).'}
          ]
        },
        {
          setId:'ind_cefr_b2_02', part:7, test:'CEFR B2 Business Operations', topic:'CEFR B2 · Kiểm soát Chuỗi cung ứng', passageType:'single', qRange:'5-8', docType:'operations brief',
          instruction:'Read the logistics briefing on inventory resilience and choose the best answer.',
          passageTitle:'Moving Beyond Single-Source Fragility',
          passageContent:'<article><h3>Regional Trade Journal</h3><p>For over a decade, lean manufacturing consultants urged medium-sized appliance makers to hold barely three days of spare components and rely on one lowest-bid supplier per screw size. That formula lowered quarterly storage expenses dramatically—until a single blocked mountain railway stalled assembly lines across four provinces.</p><p>Forward-looking plants are now adopting an intentional "plus-one" buffer: keeping eighty percent of volume with a primary local vendor while qualifying one backup supplier in an adjacent corridor, despite marginally higher annual audit costs.</p></article>',
          passage_vi:'TẠP CHÍ THƯƠNG MẠI KHU VỰC\nSuốt hơn một thập kỷ, chuyên gia sản xuất tinh gọn từng khuyên các hãng thiết bị tầm trung chỉ dự trữ vỏn vẹn ba ngày linh kiện và phụ thuộc duy nhất một nhà cung cấp giá rẻ nhất cho từng cỡ ốc vít. Công thức đó hạ thấp chi phí lưu kho theo quý rất mạnh—cho tới khi chỉ một tuyến đường sắt vùng núi bị tắc đã làm tê liệt dây chuyền ở bốn tỉnh.\nCác nhà máy nhìn xa trông rộng hiện áp dụng vùng đệm chủ động "cộng một": giữ tám mươi phần trăm sản lượng ở nhà cung cấp nội địa chính đồng thời thẩm định sẵn một nhà cung cấp dự phòng ở hành lang khác, chấp nhận chi phí kiểm định thường niên nhỉnh hơn đôi chút.',
          questions:[
            {id:'ind_cb2_02_q5',qNum:5,q:'What vulnerability did ultra-lean single-supplier inventories expose?',options:['A. Warehouses overflowed with surplus packaging.','B. One transport blockage halted production over wide areas.','C. Component quality improved too quickly.','D. Audit fees dropped below realistic budgets.'],ans:1,ansLetter:'B',explanation_vi:'Chỉ một đoạn đường sắt núi tắc nghẽn đã làm đình trệ dây chuyền ở cả bốn tỉnh.'},
            {id:'ind_cb2_02_q6',qNum:6,q:'What does the "plus-one" buffer strategy involve?',options:['A. Closing primary factories for three months annually','B. Maintaining one pre-qualified backup vendor alongside a main supplier','C. Replacing all screw sizes with wooden pegs','D. Eliminating annual supplier safety audits'],ans:1,ansLetter:'B',explanation_vi:'Đoạn 2 giải thích chiến lược "plus-one" là duy trì 80% ở nhà cung ứng chính kèm 1 nguồn dự phòng đã thẩm định.'},
            {id:'ind_cb2_02_q7',qNum:7,q:'What trade-off do plants accept under the revised sourcing model?',options:['A. Slightly elevated yearly audit expenses','B. Longer shipping lead times from four oceans','C. Total loss of primary vendor discounts','D. Hiring double the assembly line supervisors'],ans:0,ansLetter:'A',explanation_vi:'Đoạn cuối nói các nhà máy chấp nhận chi phí kiểm định hàng năm cao hơn chút ít (marginally higher annual audit costs).'},
            {id:'ind_cb2_02_q8',qNum:8,q:'In paragraph 1, the word "stalled" is closest in meaning to -------.',options:['A. halted','B. accelerated','C. simplified','D. privatized'],ans:0,ansLetter:'A',explanation_vi:'Stall = làm đình trệ, dừng khựng lại (halted).'}
          ]
        },
        {
          setId:'ind_cefr_b2_03', part:7, test:'CEFR B2 Workplace Policy', topic:'CEFR B2 · Chính sách Đào tạo Nhân sự', passageType:'single', qRange:'9-12', docType:'HR memo',
          instruction:'Read the human resources policy update on apprenticeship stipends and answer the questions.',
          passageTitle:'Cross-Department Shadowing Program Opens for Fall',
          passageContent:'<article><h3>Boreal Robotics Internal Dispatch</h3><p>Staff surveys last winter revealed a consistent dilemma: talented junior technicians wanted exposure to quality engineering and supply analytics, yet managers hesitated to release capable team members for long full-time transfers.</p><p>Beginning October 1, full-time staff with twelve months of tenure may apply for paid Friday Shadowing—dedicating four Friday hours each week for one quarter to observing a partner unit while retaining core desk duties Monday through Thursday. Interested applicants require only a brief endorsement from their immediate lead before September 18.</p></article>',
          passage_vi:'THÔNG BÁO NỘI BỘ BOREAL ROBOTICS\nKhảo sát nhân viên mùa đông năm ngoái cho thấy một thế khó lặp lại: các kỹ thuật viên trẻ tài năng muốn tiếp xúc mảng kỹ thuật chất lượng và phân tích cung ứng, nhưng quản lý lại ngần ngại điều chuyển toàn thời gian những thành viên chủ lực.\nTừ ngày 1 tháng 10, nhân viên chính thức đủ mười hai tháng thâm niên có thể đăng ký chương trình Quan sát Thứ Sáu hưởng lương—dành bốn giờ mỗi thứ Sáu suốt một quý để học hỏi bộ phận đối tác mà vẫn giữ nguyên công việc chính từ thứ Hai đến thứ Năm. Ứng viên chỉ cần xác nhận ngắn gọn từ trưởng nhóm trực tiếp trước ngày 18 tháng 9.',
          questions:[
            {id:'ind_cb2_03_q9',qNum:9,q:'Why did department managers previously resist long internal transfers?',options:['A. Junior staff lacked paid overtime approval.','B. They were reluctant to lose skilled team contributors full-time.','C. Quality engineering banned visitors on Thursdays.','D. Friday shadowing reduced monthly salaries.'],ans:1,ansLetter:'B',explanation_vi:'Đoạn 1 giải thích quản lý ngại thả người giỏi đi biệt phái dài hạn toàn thời gian.'},
            {id:'ind_cb2_03_q10',qNum:10,q:'Who is eligible to apply for the Friday Shadowing program?',options:['A. Newly hired interns in week one','B. Outside logistics contractors','C. Permanent employees with at least one year of service','D. Only senior vice presidents'],ans:2,ansLetter:'C',explanation_vi:'Nhân viên chính thức có đủ 12 tháng thâm niên (twelve months of tenure) mới đủ điều kiện.'},
            {id:'ind_cb2_03_q11',qNum:11,q:'How much weekly time is dedicated to observing the partner team?',options:['A. Four hours on Fridays','B. Full shifts Monday through Thursday','C. Ninety minutes every evening','D. One entire semester unpaid'],ans:0,ansLetter:'A',explanation_vi:'Dành 4 tiếng mỗi thứ Sáu hằng tuần trong 1 quý (four Friday hours each week for one quarter).'},
            {id:'ind_cb2_03_q12',qNum:12,q:'What must candidates submit before September 18?',options:['A. A three-page cost-savings audit','B. Brief approval from their direct supervisor','C. A formal resignation notice','D. Two client reference letters'],ans:1,ansLetter:'B',explanation_vi:'Cuối đoạn 2 nêu chỉ cần sự chấp thuận ngắn của trưởng nhóm trực tiếp (endorsement from immediate lead).'}
          ]
        },
        {
          setId:'ind_cefr_b2_04', part:7, test:'CEFR B2 Energy & Grid', topic:'CEFR B2 · Lưu trữ Năng lượng Đảo', passageType:'single', qRange:'13-16', docType:'technology report',
          instruction:'Read the energy bulletin on microgrid battery stations and choose the correct answer.',
          passageTitle:'Second-Life Bus Batteries Power Island Microgrids',
          passageContent:'<article><h3>Clean Grid Monitor</h3><p>Electric city buses replace their lithium battery packs once total storage capacity declines to roughly seventy-five percent—the point at which steep hills become harder to climb between charges. Rather than shredding still-useful cells prematurely, engineers on Pine Island now mount retired bus modules inside climate-regulated harbor sheds.</p><p>Because stationary microgrid stations face gentle predictable discharge cycles compared with heavy street braking, those "second-life" packs store daytime coastal wind power reliably for another eight to ten years, saving island ratepayers costly diesel fuel deliveries.</p></article>',
          passage_vi:'BẢN TIN LƯỚI ĐIỆN SẠCH\nXe buýt điện thành phố thường thay bộ pin lithium khi dung lượng tích trữ giảm xuống khoảng bảy mươi lăm phần trăm—ngưỡng khiến việc leo dốc gắt giữa các lượt sạc trở nên chật vật hơn. Thay vì nghiền bỏ sớm các tế bào pin vẫn còn tốt, kỹ sư trên Đảo Thông hiện lắp các mô-đun pin xe buýt đã nghỉ hưu vào nhà kho cảng có điều hòa nhiệt độ.\nDo trạm lưới điện tĩnh chỉ trải qua chu kỳ xả nhẹ nhàng và dễ đoán hơn hẳn so với phanh gấp trên phố, các bộ pin "vòng đời hai" này lưu trữ điện gió ven biển ban ngày ổn định thêm tám đến mười năm nữa, giúp cư dân đảo tiết kiệm chi phí chở dầu diesel đắt đỏ.',
          questions:[
            {id:'ind_cb2_04_q13',qNum:13,q:'When are lithium packs normally removed from municipal transit buses?',options:['A. After holding zero electric charge','B. When storage capacity drops near 75 percent','C. Immediately after two winter storms','D. Whenever drivers replace front tires'],ans:1,ansLetter:'B',explanation_vi:'Đoạn 1 nói rõ pin được thay khi tổng dung lượng giảm về mốc 75% khiến xe khó leo dốc.'},
            {id:'ind_cb2_04_q14',qNum:14,q:'Why can retired transit batteries work smoothly in island stations for up to ten more years?',options:['A. Stationary storage avoids harsh stop-and-go street strain.','B. Island mechanics soak cells in cool seawater.','C. Harbor winds recharge packs at double voltage.','D. Diesel generators supply extra heat continuously.'],ans:0,ansLetter:'A',explanation_vi:'Đoạn 2 giải thích trạm tĩnh có chu kỳ xả êm đều hơn nhiều so với xe phanh gấp ngoài phố.'},
            {id:'ind_cb2_04_q15',qNum:15,q:'How do Pine Island residents benefit financially from the reuse program?',options:['A. Bus ticket fares dropped to zero.','B. Reliance on expensive imported diesel shipments declines.','C. Home solar panels are handed out free.','D. Battery shredding fees doubled county taxes.'],ans:1,ansLetter:'B',explanation_vi:'Pin vòng đời hai giúp dân đảo tiết kiệm chi phí vận chuyển nhiên liệu diesel đắt đỏ.'},
            {id:'ind_cb2_04_q16',qNum:16,q:'The phrase "climate-regulated harbor sheds" refers to structures that -------.',options:['A. control indoor temperature and humidity','B. generate tidal waves during high storms','C. burn retired battery casings safely','D. sit entirely beneath deep ocean sand'],ans:0,ansLetter:'A',explanation_vi:'Climate-regulated = được kiểm soát ổn định nhiệt độ/môi trường bên trong.'}
          ]
        },
        {
          setId:'ind_cefr_b2_05', part:7, test:'CEFR B2 Consumer Protection', topic:'CEFR B2 · Nhãn năng lượng & Bền vững', passageType:'single', qRange:'17-20', docType:'consumer digest',
          instruction:'Read the consumer engineering report on appliance repairability scores and answer the questions.',
          passageTitle:'Why Visible Screw Design Now Drives Buyer Loyalty',
          passageContent:'<article><h3>Consumer Standards Digest</h3><p>For years, sleek kitchen mixers and wireless vacuum cleaners relied on ultrasonic plastic welds and proprietary glue to shave millimeters off outer shells. When a tiny two-dollar rubber gasket wore out after warranty expiration, owners faced replacement bills nearly matching a brand-new machine.</p><p>Following new Right-to-Repair labeling rules, several leading appliance makers switched back to standardized stainless screws, modular clip-in switches, and downloadable part diagrams. Independent warranty analysts already note a surprising commercial side effect: shoppers gladly pay ten percent more upfront for brands displaying top repairability scores.</p></article>',
          passage_vi:'BẢN TIN TIÊU CHUẨN NGƯỜI TIÊU DÙNG\nNhiều năm liền, máy trộn bếp bóng bẩy và máy hút bụi không dây dùng mối hàn nhựa siêu âm cùng keo dán độc quyền để gọt bớt vài mi-li-mét vỏ ngoài. Khi chỉ một gioăng cao su hai đô-la mòn hỏng sau hạn bảo hành, chủ máy phải đối mặt hóa đơn thay cụm gần bằng tiền máy mới.\nTheo quy định dán nhãn Quyền Sửa Chữa mới, nhiều hãng gia dụng lớn đã quay lại dùng ốc thép tiêu chuẩn, công tắc mô-đun cài lẫy và sơ đồ linh kiện tải được miễn phí. Giới phân tích bảo hành độc lập ghi nhận hiệu ứng thương mại bất ngờ: người mua sẵn sàng trả cao hơn mười phần trăm ban đầu cho nhãn hàng đạt điểm dễ sửa chữa cao nhất.',
          questions:[
            {id:'ind_cb2_05_q17',qNum:17,q:'What problem did glued ultrasonic plastic shells create for owners?',options:['A. Mixers became too heavy for kitchen shelves.','B. Repairing minor worn seals cost almost as much as new units.','C. Stainless screws rusted within two weeks.','D. Vacuum motors emitted loud whistling noise.'],ans:1,ansLetter:'B',explanation_vi:'Đoạn 1 nêu khi hỏng gioăng nhỏ 2 đô-la, chi phí thay thế gần ngang mua máy mới do keo dán nguyên khối.'},
            {id:'ind_cb2_05_q18',qNum:18,q:'Which engineering change did manufacturers adopt under new rules?',options:['A. Standardized screws and modular clip-in switches','B. Sealed unopenable lithium batteries','C. Shorter three-month factory warranties','D. Thick ceramic outer cases without diagrams'],ans:0,ansLetter:'A',explanation_vi:'Hãng chuyển về ốc thép không gỉ chuẩn, công tắc cài lẫy và sơ đồ linh kiện tải về được.'},
            {id:'ind_cb2_05_q19',qNum:19,q:'How have consumers responded to transparent repairability ratings?',options:['A. Sales collapsed across all price levels.','B. Buyers are willing to pay modestly more for durable repairable models.','C. Almost nobody reads downloadable part diagrams.','D. Customers prefer glued plastic cases instead.'],ans:1,ansLetter:'B',explanation_vi:'Đoạn 2 cho biết khách sẵn lòng trả cao hơn 10% ban đầu cho hãng có điểm sửa chữa cao.'},
            {id:'ind_cb2_05_q20',qNum:20,q:'The word "proprietary" in paragraph 1 is closest in meaning to -------.',options:['A. company-exclusive','B. environmentally toxic','C. universally compatible','D. unexpectedly inexpensive'],ans:0,ansLetter:'A',explanation_vi:'Proprietary = độc quyền riêng của hãng, không tương thích đại trà (company-exclusive).'}
          ]
        },
        {
          setId:'ind_cefr_b2_06', part:7, test:'CEFR B2 Science & Preservation', topic:'CEFR B2 · Số hóa Di sản Thư viện', passageType:'single', qRange:'21-24', docType:'museum article',
          instruction:'Read the archival conservation article and answer the questions.',
          passageTitle:'Reading Fragile Rolled Maps Without Unrolling Them',
          passageContent:'<article><h3>Heritage Science Review</h3><p>Thousands of centuries-old maritime charts and tightly rolled merchant ledgers sit unopened in coastal museum vaults because brittle parchment cracks irreversibly if forced flat under camera lights. Traditional photography simply could not inspect ink buried inside compressed coils.</p><p>Using gentle hospital-grade micro-CT X-ray scanners, conservation teams now map microscopic differences between mineral iron-gall ink and dry animal skin layer by layer digitally. Custom software then "virtually unrolls" each three-dimensional coil onto widescreen monitors, allowing historians to translate faded port prices without touching a single fragile fold.</p></article>',
          passage_vi:'TẠP CHÍ KHOA HỌC BẢO TỒN DI SẢN\nHàng nghìn hải đồ cổ hàng thế kỷ và sổ cái thương nhân cuộn chặt vẫn nằm im lìm trong hầm bảo tàng ven biển vì giấy da giòn rụm sẽ nứt toác không thể cứu vãn nếu bị ép phẳng dưới đèn chụp. Nhiếp ảnh truyền thống hoàn toàn bó tay trước lớp mực nằm sâu bên trong lõi cuộn.\nSử dụng máy chụp cắt lớp vi tính X-quang độ phân giải cao chuẩn y khoa dịu nhẹ, đội bảo tồn nay lập bản đồ khác biệt vi mô giữa mực sắt khoáng và lớp da động vật khô theo từng tầng số hóa. Phần mềm chuyên dụng sau đó "mở cuộn ảo" khối ba chiều lên màn hình rộng, giúp sử gia dịch giá cả cảng cổ mờ nhòa mà không chạm tay vào bất kỳ nếp gấp mong manh nào.',
          questions:[
            {id:'ind_cb2_06_q21',qNum:21,q:'Why have many museum parchment scrolls remained unreadable for decades?',options:['A. Ink vanished completely from outer covers.','B. Physically unrolling brittle documents risks permanent tearing.','C. Museum lights faded every ink pigment instantly.','D. Historians lost interest in maritime trade ledgers.'],ans:1,ansLetter:'B',explanation_vi:'Giấy da giòn dễ gãy nứt không phục hồi được (cracks irreversibly) nếu ép mở phẳng bằng tay.'},
            {id:'ind_cb2_06_q22',qNum:22,q:'How do micro-CT scanners distinguish historical writing from parchment?',options:['A. By peeling coils gently with humidifiers','B. By detecting density contrast between mineral ink and parchment layers','C. By painting glowing dyes over faint corners','D. By slicing scroll edges into thin strips'],ans:1,ansLetter:'B',explanation_vi:'Đoạn 2 nói máy quét đo khác biệt vi mô giữa mực sắt khoáng và lớp giấy da theo từng lớp.'},
            {id:'ind_cb2_06_q23',qNum:23,q:'What does custom software enable historians to do?',options:['A. Flatten dried maps under warm iron plates','B. Read inner text digitally without touching physical folds','C. Print cheaper plastic souvenirs in gift shops','D. Erase water stains off oil paintings'],ans:1,ansLetter:'B',explanation_vi:'Phần mềm "mở cuộn ảo" giúp đọc văn bản bên trong mà không hề chạm tay vào nếp gấp.'},
            {id:'ind_cb2_06_q24',qNum:24,q:'The word "brittle" in paragraph 1 is closest in meaning to -------.',options:['A. easily broken','B. overly moist','C. freshly dyed','D. tightly sealed'],ans:0,ansLetter:'A',explanation_vi:'Brittle = giòn dễ gãy vỡ (easily broken).'}
          ]
        },
        {
          setId:'ind_cefr_b2_07', part:7, test:'CEFR B2 Language Acquisition', topic:'CEFR B2 · Phân tích Giao tiếp Chậm', passageType:'single', qRange:'25-28', docType:'research summary',
          instruction:'Read the applied linguistics brief on spoken pauses and comprehension and answer the questions.',
          passageTitle:'Why Fast Speakers Are Often Misheard Less Than Monotone Readers',
          passageContent:'<article><h3>Applied Speech Journal</h3><p>Learners struggling with intermediate listening frequently beg speakers simply to slow every syllable down uniformly. Yet laboratory comprehension tests reveal a surprising nuance: artificially stretched uniform speech often blurs natural phrase boundaries and tires short-term memory.</p><p>By contrast, maintaining natural conversational speed within meaningful chunks—such as "prior to the noon briefing"—while inserting brief crisp half-second pauses cleanly between clauses helps non-native listeners parse complex sentences far more accurately than slow robot-like delivery.</p></article>',
          passage_vi:'TẠP CHÍ NGÔN NGỮ HỌC ỨNG DỤNG\nNgười học đang chật vật với kỹ năng nghe trung cấp thường chỉ mong người nói đọc chậm đều mọi âm tiết xuống. Tuy nhiên các bài kiểm tra phòng thí nghiệm hé lộ một sắc thái bất ngờ: giọng đọc kéo chậm đều nhân tạo thường làm nhòe ranh giới cụm từ tự nhiên và làm mệt trí nhớ ngắn hạn.\nNgược lại, giữ tốc độ hội thoại tự nhiên bên trong từng cụm nghĩa trọn vẹn—như "trước cuộc họp trưa"—đồng thời chèn các khoảng nghỉ gọn nửa giây giữa hai mệnh đề giúp người nghe ngoại ngữ phân tách câu phức chuẩn xác hơn hẳn lối đọc chậm đều như rô-bốt.',
          questions:[
            {id:'ind_cb2_07_q25',qNum:25,q:'What surprising flaw occurs when speech is slowed evenly word by word?',options:['A. Listeners fall asleep after five seconds.','B. Phrase groupings blur and fatigue working memory.','C. Consonants turn louder than stressed vowels.','D. Native speakers refuse to record scripts.'],ans:1,ansLetter:'B',explanation_vi:'Đoạn 1 nêu giọng chậm đều làm nhòe ranh giới cụm từ tự nhiên và gây mỏi trí nhớ ngắn hạn.'},
            {id:'ind_cb2_07_q26',qNum:26,q:'What speaking technique improves non-native parsing of complex sentences?',options:['A. Stretching every vowel equally','B. Dropping all punctuation pauses','C. Grouping words naturally and pausing briefly between clauses','D. Repeating idioms three times softly'],ans:2,ansLetter:'C',explanation_vi:'Giữ nhịp tự nhiên theo cụm nghĩa kết hợp nghỉ gọn 0,5 giây giữa các mệnh đề giúp tách câu chính xác hơn.'},
            {id:'ind_cb2_07_q27',qNum:27,q:'Why is the phrase "prior to the noon briefing" cited?',options:['A. To illustrate a coherent multi-word meaning chunk','B. To show poor pronunciation among office managers','C. To highlight outdated TOEIC memo greetings','D. To warn against rapid noon meetings'],ans:0,ansLetter:'A',explanation_vi:'Cụm được dẫn làm ví dụ cho một "meaningful chunk" cần đọc liền mạch trước khi ngắt nhịp.'},
            {id:'ind_cb2_07_q28',qNum:28,q:'The word "parse" in paragraph 2 is closest in meaning to -------.',options:['A. break down and interpret','B. memorize word-for-word','C. imitate dramatically','D. translate clumsily'],ans:0,ansLetter:'A',explanation_vi:'Parse = phân tích cấu trúc câu để hiểu đúng ý (break down and interpret).'}
          ]
        },
        {
          setId:'ind_cefr_b2_08', part:7, test:'CEFR B2 Commercial Leasing', topic:'CEFR B2 · Hợp đồng & Điều khoản Thuê', passageType:'single', qRange:'29-32', docType:'business advisory',
          instruction:'Read the commercial tenant advisory on repair clauses and choose the best answer.',
          passageTitle:'Reading Maintenance Clauses Before Signing Shop Leases',
          passageContent:'<article><h3>Small Business Legal Desk</h3><p>Enthusiastic bakery founders negotiating first storefront leases often focus exclusively on monthly base rent and free move-in days. Yet overlooked maintenance paragraphs frequently determine whether unexpected roof leaks or aging rooftop cooling units become the tenant’s sudden expense.</p><p>Under standard "modified gross" agreements, structural walls remain the landlord’s duty, whereas minor plumbing clogs fall to tenants. Before signing, ask counsel to clarify dollar caps on major heating replacements so one aging compressor never wipes out seasonal profits.</p></article>',
          passage_vi:'BÀN TƯ VẤN PHÁP LÝ DOANH NGHIỆP NHỎ\nNhững người sáng lập tiệm bánh đầy nhiệt huyết khi đàm phán hợp đồng mặt bằng đầu tiên thường chỉ dán mắt vào tiền thuê cơ bản hằng tháng và số ngày miễn phí sửa sang ban đầu. Tuy nhiên các điều khoản bảo trì ít được chú ý lại thường quyết định liệu dột mái hay cụm làm mát trên nóc xuống cấp có trở thành khoản chi bất ngờ của người thuê hay không.\nTheo thỏa thuận "gộp điều chỉnh" tiêu chuẩn, kết cấu tường thuộc trách nhiệm chủ nhà, trong khi tắc nghẽn đường ống nhỏ do người thuê tự xử lý. Trước khi ký, hãy nhờ luật sư làm rõ trần chi phí tối đa cho việc thay máy sưởi lớn để chỉ một máy nén cũ kỹ không thổi bay toàn bộ lợi nhuận theo mùa.',
          questions:[
            {id:'ind_cb2_08_q29',qNum:29,q:'What mistake do eager small-shop founders commonly make during lease talks?',options:['A. Hiring outside electrical inspectors too early','B. Overlooking maintenance obligations while focusing solely on base rent','C. Paying full five-year deposits in cash','D. Selecting corners far from residential streets'],ans:1,ansLetter:'B',explanation_vi:'Đoạn 1 nêu người mới hay chỉ tập trung vào giá thuê gốc và ngày miễn phí mà bỏ qua mục bảo trì.'},
            {id:'ind_cb2_08_q30',qNum:30,q:'Under modified gross agreements, who handles exterior structural walls?',options:['A. The municipal fire department','B. The property landlord','C. Daytime bakery tenants','D. Outside cleaning vendors'],ans:1,ansLetter:'B',explanation_vi:'Đoạn 2 nói rõ tường kết cấu thuộc trách nhiệm của chủ nhà (the landlord’s duty).'},
            {id:'ind_cb2_08_q31',qNum:31,q:'Why should tenants negotiate explicit dollar caps on heating replacements?',options:['A. To shorten total lease length by two years','B. To avoid sudden costly equipment bills eroding seasonal profits','C. To compel landlords to buy commercial ovens','D. To transfer monthly utility bills to neighbors'],ans:1,ansLetter:'B',explanation_vi:'Để tránh trường hợp hỏng một cụm máy nén cũ làm tiêu tan hết lợi nhuận cả mùa.'},
            {id:'ind_cb2_08_q32',qNum:32,q:'The word "exclusively" in paragraph 1 is closest in meaning to -------.',options:['A. solely','B. recklessly','C. reluctantly','D. temporarily'],ans:0,ansLetter:'A',explanation_vi:'Exclusively = duy nhất, hoàn toàn chỉ tập trung vào (solely).'}
          ]
        },
        {
          setId:'ind_cefr_b2_09', part:7, test:'CEFR B2 Agriculture & Ecology', topic:'CEFR B2 · Nông nghiệp Tái sinh & Đất', passageType:'single', qRange:'33-36', docType:'science digest',
          instruction:'Read the agricultural research article on winter cover crops and answer the questions.',
          passageTitle:'Living Winter Cover Crops Outperform Bare Ploughed Fields',
          passageContent:'<article><h3>Agronomy Field Report</h3><p>Leaving harvested grain fields scraped bare through windy winter months was long accepted as tidy farm management. Field drainage monitors, however, proved that exposed topsoil loses crucial organic carbon rapidly during February snowmelt and March gales.</p><p>By sowing hardy crimson clover and winter rye immediately after October corn harvests, cooperating river farms reduced soil runoff by over seventy percent while pulling atmospheric nitrogen directly back into spring seedbeds—slashing synthetic fertilizer costs next April.</p></article>',
          passage_vi:'BÁO CÁO NGHIÊN CỨU NÔNG HỌC ĐỒNG RUỘNG\nĐể đồng ruộng sau thu hoạch trơ trụi đất qua những tháng mùa đông gió rét từ lâu vốn được coi là cách làm đồng gọn gàng. Tuy nhiên thiết bị quan trắc thoát nước đã chứng minh tầng đất mặt phơi trần mất lượng các-bon hữu cơ thiết yếu rất nhanh suốt đợt tuyết tan tháng Hai và gió lốc tháng Ba.\nBằng cách gieo cỏ ba lá đỏ chịu rét và lúa mạch đen mùa đông ngay sau vụ ngô tháng Mười, các trang trại hợp tác ven sông đã giảm trên bảy mươi phần trăm tình trạng rửa trôi đất đồng thời cố định trực tiếp đạm khí quyển về lại luống xuân—cắt giảm mạnh chi phí phân bón tổng hợp vào tháng Tư năm sau.',
          questions:[
            {id:'ind_cb2_09_q33',qNum:33,q:'What harm did monitoring equipment uncover about bare winter fields?',options:['A. Spring frost arrived three months early.','B. Exposed topsoil lost vital carbon from melting snow and wind.','C. October corn kernels failed to dry properly.','D. Field mice ruined buried water pipes.'],ans:1,ansLetter:'B',explanation_vi:'Thiết bị quan trắc chứng minh đất trống mất carbon hữu cơ nhanh do tuyết tan và gió mạnh.'},
            {id:'ind_cb2_09_q34',qNum:34,q:'When do cooperating farms sow crimson clover and winter rye?',options:['A. Directly following the October corn harvest','B. Late in rainy April afternoons','C. Just before summer fertilizer trucks arrive','D. Right after February snowmelt finishes'],ans:0,ansLetter:'A',explanation_vi:'Gieo ngay sau vụ thu hoạch ngô tháng Mười (immediately after October corn harvests).'},
            {id:'ind_cb2_09_q35',qNum:35,q:'Besides cutting soil erosion by 70 percent, what benefit do cover crops deliver?',options:['A. Doubling river ferry capacity','B. Enriching spring beds with nitrogen and lowering fertilizer bills','C. Eliminating harvest tractors completely','D. Turning winter snow into permanent lakes'],ans:1,ansLetter:'B',explanation_vi:'Cố định đạm cho luống đất xuân giúp cắt giảm mạnh chi phí phân bón tổng hợp tháng Tư.'},
            {id:'ind_cb2_09_q36',qNum:36,q:'The word "slashing" in paragraph 2 most nearly means -------.',options:['A. sharply cutting','B. carefully estimating','C. gradually doubling','D. publicly defending'],ans:0,ansLetter:'A',explanation_vi:'Slashing (costs) = cắt giảm mạnh, hạ sâu chi phí (sharply cutting).'}
          ]
        },
        {
          setId:'ind_cefr_b2_10', part:7, test:'CEFR B2 Engineering & Safety', topic:'CEFR B2 · Báo cáo Cải tiến An toàn', passageType:'single', qRange:'37-40', docType:'safety report',
          instruction:'Read the aviation ground-operations report on checklist design and answer the questions.',
          passageTitle:'Why Redesigning Paper Cards Cut Ramp Errors Nearly to Zero',
          passageContent:'<article><h3>Transport Safety Quarterly</h3><p>After minor tarmac tug errors persisted despite harsh penalty memos, safety engineers stopped blaming driver carelessness and observed night crews carrying tiny flashlights across loud ramps. They discovered laminated instruction cards held nineteen cramped bullet lines printed in low-contrast gray ink.</p><p>Splitting procedures into three color-coded action checks—never exceeding five short verbs per panel—reduced missed hitch latches by eighty-eight percent within two months. Clear visual design solved what strict disciplinary lectures never touched.</p></article>',
          passage_vi:'TẠP CHÍ AN TOÀN VẬN TẢI\nSau khi những sai sót nhỏ của xe kéo sân đỗ vẫn tái diễn dù văn bản nhắc nhở kỷ luật rất gắt, các kỹ sư an toàn ngừng đổ lỗi cho sự cẩu thả của tài xế mà trực tiếp quan sát ca đêm cầm đèn pin nhỏ băng qua đường băng ồn ào. Họ phát hiện thẻ hướng dẫn ép nhựa chứa tới mười chín dòng chữ nhỏ dày đặc in bằng mực xám tương phản thấp.\nChia nhỏ quy trình thành ba cụm kiểm tra mã hóa màu sắc—không vượt quá năm động từ ngắn mỗi khung—đã giảm tám mươi tám phần trăm lỗi quên gài chốt móc chỉ trong hai tháng. Thiết kế trực quan rõ ràng đã giải quyết dứt điểm điều mà hàng loạt buổi răn đe kỷ luật chưa từng chạm tới được.',
          questions:[
            {id:'ind_cb2_10_q37',qNum:37,q:'What changed safety engineers’ minds about why tarmac tug errors persisted?',options:['A. Observing night crews trying to read faint crowded cards in the dark','B. Discovering drivers lacked standard flashlight batteries','C. Listening to strict penalty speeches from regional mayors','D. Replacing tarmac tugs with manual wooden carts'],ans:0,ansLetter:'A',explanation_vi:'Kỹ sư phát hiện thẻ cũ có 19 dòng chữ nhỏ xíu in mực xám mờ rất khó đọc ban đêm dưới đèn pin.'},
            {id:'ind_cb2_10_q38',qNum:38,q:'How was the redesigned checklist structured?',options:['A. Three color-coded panels capped at five short verbs each','B. Nineteen detailed footnotes printed in gray ink','C. Oral warnings read aloud every hour','D. Waterproof maps listing highway distances'],ans:0,ansLetter:'A',explanation_vi:'Đoạn 2 nêu quy trình chia làm 3 khung màu, tối đa 5 động từ ngắn mỗi bảng.'},
            {id:'ind_cb2_10_q39',qNum:39,q:'What measurable improvement followed within sixty days?',options:['A. Missed hitch latches dropped by 88 percent.','B. Night shift staffing doubled immediately.','C. Penalty memos disappeared from HR archives.','D. Flashlight purchases fell to zero.'],ans:0,ansLetter:'A',explanation_vi:'Lỗi quên chốt móc giảm 88% trong hai tháng (within two months).'},
            {id:'ind_cb2_10_q40',qNum:40,q:'What broader lesson does the final sentence emphasize?',options:['A. Clear human-centered design often outperforms punitive lectures.','B. Laminated plastic always fades outdoors within weeks.','C. Night ramp lighting consumes excessive grid electricity.','D. Complex manuals require nineteen-step confirmation boxes.'],ans:0,ansLetter:'A',explanation_vi:'Câu kết nhấn mạnh thiết kế trực quan rõ ràng giải quyết hiệu quả vấn đề mà lời quở trách kỷ luật không làm nổi.'}
          ]
        }
      ],
      cefr_academic: cefrAcademic
    },
    getItemsForPractice(options = {}) {
      const requestedPart = String(options.part || '5');
      if (options.isEts2026 === true) return [];
      if (/^full_rc$/i.test(requestedPart)) {
        const seed = Math.max(0, (parseInt(options.testNum || options.stageId || 1, 10) || 1) - 1);
        const p5Out = [];
        if (q5.length > 0) {
          const p5Start = (seed * 30) % q5.length;
          for (let i = 0; i < 30; i++) {
            const item = q5[(p5Start + i) % q5.length];
            p5Out.push({ ...item, _renderPart: 5, qNum: 101 + i });
          }
        }
        const allP6 = [...p6Email, ...p6Notice];
        const p6Out = [];
        if (allP6.length > 0) {
          const p6Start = (seed * 4) % allP6.length;
          for (let i = 0; i < 4; i++) {
            const set = allP6[(p6Start + i) % allP6.length];
            p6Out.push({ ...set, _renderPart: 6 });
          }
        }
        const allP7 = [...p7Single, ...p7Double, ...p7Triple];
        const p7Out = [];
        if (allP7.length > 0) {
          const targetP7 = 54;
          const p7Start = (seed * 12) % allP7.length;
          let p7Count = 0;
          for (let i = 0; i < allP7.length && p7Count < targetP7; i++) {
            const s = allP7[(p7Start + i) % allP7.length];
            const len = Array.isArray(s.questions) ? s.questions.length : 0;
            if (len > 0 && p7Count + len <= targetP7 && (targetP7 - (p7Count + len) !== 1)) {
              let qCursor = 147 + p7Count;
              const clonedQs = s.questions.map(q => ({ ...q, qNum: qCursor++ }));
              p7Out.push({
                ...s,
                _renderPart: 7,
                qRange: `${147 + p7Count}-${147 + p7Count + len - 1}`,
                questions: clonedQs
              });
              p7Count += len;
            }
          }
        }
        return [...p5Out, ...p6Out, ...p7Out];
      }
      const part = parseInt(requestedPart, 10) || 5;
      const rawTopic = String(options.topic || '');
      const topic = rawTopic === 'collocations' ? 'vocabulary' : rawTopic;
      if (part === 5) {
        if (topic && Object.prototype.hasOwnProperty.call(this.subtopics_part5, topic)) {
          return this.subtopics_part5[topic];
        }
        return q5;
      }
      if (part === 6) {
        if (topic && Object.prototype.hasOwnProperty.call(this.subtopics_part6, topic)) {
          return this.subtopics_part6[topic];
        }
        return [...p6Email, ...p6Notice];
      }
      if (part === 7) {
        if (topic === 'inference_vocab') {
          const infRe = /\b(?:inferred|suggested|implied|closest in meaning|purpose|mainly about|not)\b/i;
          const matches = [...p7Single, ...p7Double, ...p7Triple].filter(s => (s.questions || []).some(q => infRe.test(q.q)));
          if (matches.length > 0) return matches;
        }
        if (topic && Object.prototype.hasOwnProperty.call(this.subtopics_part7, topic)) {
          return this.subtopics_part7[topic];
        }
        return [...p7Single, ...p7Double, ...p7Triple].sort((a, b) => {
          const startA = Number(String(a.qRange || '').match(/^\d+/)?.[0] || 0);
          const startB = Number(String(b.qRange || '').match(/^\d+/)?.[0] || 0);
          return startA - startB;
        });
      }
      return [];
    }
  };

  // Alias without enumerating twice in Object.values(subtopics_part5).
  Object.defineProperty(bank.subtopics_part5, 'collocations', {
    get() { return this.vocabulary; },
    enumerable: false
  });

  window.ReadingPracticeDatabase = bank;
})(typeof window !== 'undefined' ? window : global);
