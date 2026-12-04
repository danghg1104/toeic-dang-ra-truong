/**
 * =========================================================================
 * TOEIC LISTENING DATABASE V2 & ENGINE (ETS 2026 EDITION)
 * =========================================================================
 * Chuẩn 100 câu đề thi ETS TOEIC Listening:
 * - Part 1: Photographs (6 câu · hình ảnh thực tế · 4 options A-D)
 * - Part 2: Question-Response (25 câu · chuẩn 3 options A-C)
 * - Part 3: Conversations (13 sets × 3 = 39 câu · đa giọng · câu hỏi ý định & bảng biểu)
 * - Part 4: Short Talks (10 sets × 3 = 30 câu · độc thoại · câu hỏi ý định & biểu đồ)
 * =========================================================================
 */

(function(window) {
    'use strict';

    const RAW_DB = {
  "metadata": {
    "version": "2.0.0",
    "standard": "ETS TOEIC Listening 2026",
    "title": "Cùng Đăng Ra Trường - Ngân Hàng Luyện Nghe TOEIC Chuẩn ETS",
    "description": "100 câu luyện nghe chuẩn ETS (P1: 6 câu, P2: 25 câu, P3: 39 câu / 13 sets, P4: 30 câu / 10 sets) với giọng đọc đa accent (US, UK, AU, CA), phân tích bẫy, từ vựng IPA và lời giải tiếng Việt chất lượng cao.",
    "totalQuestions": 100,
    "parts": {
      "part1": {
        "count": 6,
        "sets": 6,
        "optionsPerQuestion": 4
      },
      "part2": {
        "count": 25,
        "sets": 25,
        "optionsPerQuestion": 3
      },
      "part3": {
        "count": 39,
        "sets": 13,
        "questionsPerSet": 3,
        "optionsPerQuestion": 4
      },
      "part4": {
        "count": 30,
        "sets": 10,
        "questionsPerSet": 3,
        "optionsPerQuestion": 4
      }
    },
    "generatedAt": "2026-10-24T05:14:50.264Z",
    "total_questions": 134,
    "part1_count": 40,
    "audio_format": "Authentic ETS 2026 Human Voice Recordings",
    "human_recorded": true,
    "updated_at": "2026-11-12T15:43:22.198Z"
  },
  "part1": [
    {
      "id": "p1_q01",
      "part": 1,
      "topic": "Tranh tả người",
      "subtopic": "Kiến trúc sư làm việc với bản vẽ",
      "difficulty": "A2",
      "accent": "US",
      "speakers": [
        {
          "name": "Jenny (US)",
          "accent": "en-US",
          "role": "Narrator"
        }
      ],
      "image": "assets/listening/part1/p1_sample_01_person.webp",
      "alt_text": "A professional female architect examining an architectural blueprint floor plan on a drafting table",
      "audioScript": "(A) The woman is carrying a tray  of food.  (B) The woman is wearing a  jacket.  (C) The woman is tying up her  hair.  (D) The woman is removing her  hat.",
      "transcript": "(A) The woman is carrying a tray  of food.  (B) The woman is wearing a  jacket.  (C) The woman is tying up her  hair.  (D) The woman is removing her  hat.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. The woman is carrying a tray of food.",
        "B. The woman is wearing a jacket.",
        "C. The woman is tying up her hair.",
        "D. The woman is removing her hat."
      ],
      "ans": 1,
      "ansLetter": "B",
      "question_type": "action",
      "trap_type": "bẫy hành động sai và trạng thái tiếp diễn",
      "correct_reason": "Người phụ nữ đang đứng cúi người đặt hai tay lên mặt bàn và chăm chú nhìn bản vẽ kiến trúc trải phẳng.",
      "explanation_vi": "Đáp án đúng là (B). Dịch nghĩa các phương án:\n(A) Người phụ nữ đang bưng  một khay thức ăn.\n(B) Người phụ nữ đang mặc  một chiếc áo khoác.\n(C) Người phụ nữ đang buộc  tóc.\n(D) Người phụ nữ đang cởi mũ.",
      "key_vocab": [
        {
          "word": "examine",
          "ipa": "/ɪɡˈzæm.ɪn/",
          "meaning": "quan sát kỹ, kiểm tra"
        },
        {
          "word": "blueprint",
          "ipa": "/ˈbluː.prɪnt/",
          "meaning": "bản vẽ thiết kế kiến trúc"
        },
        {
          "word": "drafting table",
          "ipa": "/ˈdrɑːf.tɪŋ ˌteɪ.bəl/",
          "meaning": "bàn vẽ kỹ thuật"
        }
      ],
      "exam_tip": "Với tranh tả người, hãy chú ý mắt nhìn vào đâu và tay đang làm hành động gì. Động từ 'examine' rất thường xuyên là đáp án đúng trong ETS.",
      "audio_url": "/audio/listening/part1/p1_q01.mp3",
      "voice_source": "human_performer",
      "gender": "Female",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p1_q02",
      "part": 1,
      "topic": "Tranh tả người",
      "subtopic": "Bác sĩ tại phòng khám",
      "difficulty": "A2",
      "accent": "US",
      "speakers": [
        {
          "name": "Guy (US)",
          "accent": "en-US",
          "role": "Narrator"
        }
      ],
      "image": "assets/listening/part1/p1_sample_05_doctor.webp",
      "alt_text": "A doctor examining a chest X-ray on an illuminated wall display",
      "audioScript": "(A) Some people are standing  next to a filing cabinet.  (B) Some people are searching  through a desk.  (C) Some people are watching a  presentation.  (D) Some people are looking at a  book.",
      "transcript": "(A) Some people are standing  next to a filing cabinet.  (B) Some people are searching  through a desk.  (C) Some people are watching a  presentation.  (D) Some people are looking at a  book.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. Some people are standing next to a filing cabinet.",
        "B. Some people are searching through a desk.",
        "C. Some people are watching a presentation.",
        "D. Some people are looking at a book."
      ],
      "ans": 3,
      "ansLetter": "D",
      "question_type": "action",
      "trap_type": "bẫy đối tượng không xuất hiện trong hình (no patient)",
      "correct_reason": "Bác sĩ mặc áo blouse trắng đang nhìn vào tấm phim X-quang gắn trên bảng đèn chiếu sáng trên tường.",
      "explanation_vi": "Đáp án đúng là (D). Dịch nghĩa các phương án:\n(A) Một số người đang đứng  cạnh tủ đựng hồ sơ.\n(B) Một số người đang tìm kiếm  đồ trong bàn làm việc.\n(C) Một số người đang xem  một bài thuyết trình.\n(D) Một số người đang nhìn  vào một cuốn sách.",
      "key_vocab": [
        {
          "word": "physician",
          "ipa": "/fɪˈzɪʃ.ən/",
          "meaning": "bác sĩ điều trị"
        },
        {
          "word": "review",
          "ipa": "/rɪˈvjuː/",
          "meaning": "xem xét, đánh giá"
        },
        {
          "word": "illuminated",
          "ipa": "/ɪˈluː.mɪ.neɪ.tɪd/",
          "meaning": "được chiếu sáng"
        }
      ],
      "exam_tip": "Khi nghe đáp án có danh từ chỉ người khác (patient, customer), hãy liếc thật nhanh xem trong ảnh có người đó hay không.",
      "audio_url": "/audio/listening/part1/p1_q02.mp3",
      "voice_source": "human_performer",
      "gender": "Male",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p1_q03",
      "part": 1,
      "topic": "Tranh tả người",
      "subtopic": "Thư viện & Sắp xếp sách",
      "difficulty": "B1",
      "accent": "UK",
      "speakers": [
        {
          "name": "Sonia (UK)",
          "accent": "en-GB",
          "role": "Narrator"
        }
      ],
      "image": "assets/listening/part1/p1_sample_06_librarian.webp",
      "alt_text": "A librarian reaching up to place books on a high wooden bookshelf",
      "audioScript": "(A) A woman is holding a phone  up to her ear.  (B) A woman is pouring a  beverage into a glass.  (C) Some light fixtures are  hanging from the ceiling.  (D) Some tiles are being installed  in a hallway.",
      "transcript": "(A) A woman is holding a phone  up to her ear.  (B) A woman is pouring a  beverage into a glass.  (C) Some light fixtures are  hanging from the ceiling.  (D) Some tiles are being installed  in a hallway.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. A woman is holding a phone up to her ear.",
        "B. A woman is pouring a beverage into a glass.",
        "C. Some light fixtures are hanging from the ceiling.",
        "D. Some tiles are being installed in a hallway."
      ],
      "ans": 2,
      "ansLetter": "C",
      "question_type": "action",
      "trap_type": "bẫy hành động thường gặp ở thư viện (checking out vs shelving)",
      "correct_reason": "Người phụ nữ đang với tay xếp những cuốn sách lên giá sách gỗ cao.",
      "explanation_vi": "Đáp án đúng là (C). Dịch nghĩa các phương án:\n(A) Một người phụ nữ đang áp  điện thoại vào tai.\n(B) Một người phụ nữ đang rót  đồ uống vào ly.\n(C) Một số đèn chiếu sáng  đang treo trên trần nhà.\n(D) Một số viên gạch đang  được lắp đặt ở hành lang.",
      "key_vocab": [
        {
          "word": "stack",
          "ipa": "/stæk/",
          "meaning": "xếp chồng, xếp lên giá"
        },
        {
          "word": "patron",
          "ipa": "/ˈpeɪ.trən/",
          "meaning": "độc giả, khách quen"
        },
        {
          "word": "carrel",
          "ipa": "/ˈkær.əl/",
          "meaning": "bàn học cá nhân có vách ngăn"
        }
      ],
      "exam_tip": "Động từ 'stack', 'shelve', 'arrange' là từ khóa ăn điểm kinh điển trong tranh thư viện và kho hàng.",
      "audio_url": "/audio/listening/part1/p1_q03.mp3",
      "voice_source": "human_performer",
      "gender": "Female",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p1_q04",
      "part": 1,
      "topic": "Tranh tả người",
      "subtopic": "Quán cà phê & Dọn dẹp",
      "difficulty": "A2",
      "accent": "UK",
      "speakers": [
        {
          "name": "Ryan (UK)",
          "accent": "en-GB",
          "role": "Narrator"
        }
      ],
      "image": "assets/listening/part1/p1_sample_07_barista.webp",
      "alt_text": "A barista wiping down a wooden coffee shop counter with a clean cloth",
      "audioScript": "(A) A wooden crate is filled with  vegetables.  (B) One of the men is putting  vegetables into a shopping bag.  (C) A backpack has been set on  the ground.  (D) One of the men is reaching  into a bucket.",
      "transcript": "(A) A wooden crate is filled with  vegetables.  (B) One of the men is putting  vegetables into a shopping bag.  (C) A backpack has been set on  the ground.  (D) One of the men is reaching  into a bucket.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. A wooden crate is filled with vegetables.",
        "B. One of the men is putting vegetables into a shopping bag.",
        "C. A backpack has been set on the ground.",
        "D. One of the men is reaching into a bucket."
      ],
      "ans": 0,
      "ansLetter": "A",
      "question_type": "action",
      "trap_type": "bẫy hành động phục vụ đồ uống (pouring coffee)",
      "correct_reason": "Nhân viên quán cầm khăn lau mặt quầy gỗ.",
      "explanation_vi": "Đáp án đúng là (A). Dịch nghĩa các phương án:\n(A) Một chiếc thùng gỗ chứa  đầy rau củ.\n(B) Một trong những người đàn  ông đang cho rau vào túi mua  hàng.\n(C) Một chiếc ba lô đã được đặt  trên mặt đất.\n(D) Một trong những người đàn  ông đang thò tay vào một cái  xô.  1",
      "key_vocab": [
        {
          "word": "wipe down",
          "ipa": "/waɪp daʊn/",
          "meaning": "lau sạch bề mặt"
        },
        {
          "word": "counter",
          "ipa": "/ˈkaʊn.tər/",
          "meaning": "quầy phục vụ, quầy thu ngân"
        },
        {
          "word": "stack",
          "ipa": "/stæk/",
          "meaning": "chồng lên nhau"
        }
      ],
      "exam_tip": "Hành động lau dọn ('wiping', 'cleaning', 'sweeping') thường xuất hiện trong tranh nhà hàng, khách sạn.",
      "audio_url": "/audio/listening/part1/p1_q04.mp3",
      "voice_source": "human_performer",
      "gender": "Male",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p1_q05",
      "part": 1,
      "topic": "Tranh tả người",
      "subtopic": "Công trường xây dựng",
      "difficulty": "B1",
      "accent": "AU",
      "speakers": [
        {
          "name": "Natasha (AU)",
          "accent": "en-AU",
          "role": "Narrator"
        }
      ],
      "image": "assets/listening/part1/p1_sample_08_construction.webp",
      "alt_text": "A construction engineer wearing a hardhat looking down at technical blueprints",
      "audioScript": "(A) Painting supplies have been  laid out on the floor.  (B) He's laying a brush down on a  windowsill.  (C) He's lifting a can of paint by  its handle.  (D) Cans of paint have been  placed on a step stool.",
      "transcript": "(A) Painting supplies have been  laid out on the floor.  (B) He's laying a brush down on a  windowsill.  (C) He's lifting a can of paint by  its handle.  (D) Cans of paint have been  placed on a step stool.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. Painting supplies have been laid out on the floor.",
        "B. He's laying a brush down on a windowsill.",
        "C. He's lifting a can of paint by its handle.",
        "D. Cans of paint have been placed on a step stool."
      ],
      "ans": 0,
      "ansLetter": "A",
      "question_type": "action",
      "trap_type": "bẫy hành động lái máy móc nặng (operating machinery)",
      "correct_reason": "Kỹ sư đội mũ bảo hộ đang cúi đầu xem tài liệu kỹ thuật trên tay.",
      "explanation_vi": "Đáp án đúng là (A). Dịch nghĩa các phương án:\n(A) Các dụng cụ sơn đã được  bày ra trên sàn nhà.\n(B) Anh ấy đang đặt một chiếc  chổi sơn xuống bậu cửa sổ.\n(C) Anh ấy đang nhấc một lon  sơn bằng tay cầm.\n(D) Những lon sơn đã được đặt  trên một cái ghế bậc thang.",
      "key_vocab": [
        {
          "word": "hardhat",
          "ipa": "/ˈhɑːd.hæt/",
          "meaning": "mũ bảo hộ lao động"
        },
        {
          "word": "scaffolding",
          "ipa": "/ˈskæf.əl.dɪŋ/",
          "meaning": "giàn giáo xây dựng"
        },
        {
          "word": "dismantle",
          "ipa": "/dɪsˈmæn.təl/",
          "meaning": "tháo dỡ"
        }
      ],
      "exam_tip": "Tranh công trường ETS rất hay bẫy hành động 'operating heavy machinery' khi thực tế nhân vật chỉ đang xem bản vẽ hoặc đo đạc.",
      "audio_url": "/audio/listening/part1/p1_q05.mp3",
      "voice_source": "human_performer",
      "gender": "Female",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p1_q06",
      "part": 1,
      "topic": "Tranh tả người",
      "subtopic": "Thuyết trình hội nghị",
      "difficulty": "B2",
      "accent": "AU",
      "speakers": [
        {
          "name": "William (AU)",
          "accent": "en-AU",
          "role": "Narrator"
        }
      ],
      "image": "assets/listening/part1/p1_sample_09_podium.webp",
      "alt_text": "A business executive delivering a presentation from behind a wooden lectern",
      "audioScript": "(A) A path is covered with fallen  branches.  (B) A tree is lying across a grassy  area.  (C) Some water has pooled on a  path.  (D) Some cyclists are riding  through a field.",
      "transcript": "(A) A path is covered with fallen  branches.  (B) A tree is lying across a grassy  area.  (C) Some water has pooled on a  path.  (D) Some cyclists are riding  through a field.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. A path is covered with fallen branches.",
        "B. A tree is lying across a grassy area.",
        "C. Some water has pooled on a path.",
        "D. Some cyclists are riding through a field."
      ],
      "ans": 2,
      "ansLetter": "C",
      "question_type": "action",
      "trap_type": "bẫy phân phát tài liệu (handing out agendas)",
      "correct_reason": "Diễn giả đứng sau bục phát biểu nói chuyện trước hội trường.",
      "explanation_vi": "Đáp án đúng là (C). Dịch nghĩa các phương án:\n(A) Con đường bị bao phủ bởi  những cành cây gãy.\n(B) Một cái cây đang nằm  ngang qua một bãi cỏ.\n(C) Có nước đọng thành vũng  trên đường.\n(D) Một số người đi xe đạp  đang đi qua một cánh đồng.",
      "key_vocab": [
        {
          "word": "address",
          "ipa": "/əˈdres/",
          "meaning": "phát biểu, diễn thuyết trước"
        },
        {
          "word": "podium",
          "ipa": "/ˈpəʊ.di.əm/",
          "meaning": "bục phát biểu (lectern)"
        },
        {
          "word": "attendee",
          "ipa": "/ə.tenˈdiː/",
          "meaning": "người tham dự"
        }
      ],
      "exam_tip": "Động từ 'address' trong TOEIC Listening thường mang nghĩa là phát biểu trước một cử tọa ('addressing a gathering/audience').",
      "audio_url": "/audio/listening/part1/p1_q06.mp3",
      "voice_source": "human_performer",
      "gender": "Male",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p1_q07",
      "part": 1,
      "topic": "Tranh tả người",
      "subtopic": "Kho hàng & Vận chuyển",
      "difficulty": "A2",
      "accent": "CA",
      "speakers": [
        {
          "name": "Clara (CA)",
          "accent": "en-CA",
          "role": "Narrator"
        }
      ],
      "image": "assets/listening/part1/p1_sample_10_warehouse_cart.webp",
      "alt_text": "A warehouse worker pushing a handcart stacked with cardboard boxes down an aisle",
      "audioScript": "(A) A man is closing a metal gate.   (B) A man is walking down a stone path.  (C) Some potted plants line a walkway.  (D) Some flags are hanging from  balconies.",
      "transcript": "(A) A man is closing a metal gate.   (B) A man is walking down a stone path.  (C) Some potted plants line a walkway.  (D) Some flags are hanging from  balconies.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. A man is closing a metal gate.",
        "B. A man is walking down a stone path.",
        "C. Some potted plants line a walkway.",
        "D. Some flags are hanging from balconies."
      ],
      "ans": 1,
      "ansLetter": "B",
      "question_type": "action",
      "trap_type": "bẫy niêm phong thùng hàng (sealing a carton)",
      "correct_reason": "Người đàn ông hai tay đẩy chiếc xe đẩy chở các thùng carton đi dọc lối đi trong kho.",
      "explanation_vi": "Đáp án đúng là (B). Dịch nghĩa các phương án:\n(A) Một người đàn ông đang đóng  cổng kim loại.\n(B) Một người đàn ông đang đi bộ  xuống lối đi đá.\n(C) Một số chậu cây xếp dọc lối đi.\n(D) Một số cờ đang treo từ ban công.",
      "key_vocab": [
        {
          "word": "handcart",
          "ipa": "/ˈhænd.kɑːt/",
          "meaning": "xe đẩy hàng bằng tay"
        },
        {
          "word": "aisle",
          "ipa": "/aɪl/",
          "meaning": "lối đi giữa các dãy kệ (chữ s câm)"
        },
        {
          "word": "merchandise",
          "ipa": "/ˈmɜː.tʃən.daɪs/",
          "meaning": "hàng hóa thương mại"
        }
      ],
      "exam_tip": "Chú ý phát âm từ 'aisle' (/aɪl/) có âm 's' câm, rất hay xuất hiện trong tranh kho hàng, siêu thị và máy bay.",
      "audio_url": "/audio/listening/part1/p1_q07.mp3",
      "voice_source": "human_performer",
      "gender": "Female",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p1_q08",
      "part": 1,
      "topic": "Tranh tả người",
      "subtopic": "Đầu bếp nhà hàng",
      "difficulty": "B1",
      "accent": "CA",
      "speakers": [
        {
          "name": "Liam (CA)",
          "accent": "en-CA",
          "role": "Narrator"
        }
      ],
      "image": "assets/listening/part1/p1_sample_11_chef.webp",
      "alt_text": "A professional chef in a white uniform preparing food in a frying pan over a stove",
      "audioScript": "(A) Some shopping bags have been  placed on a train platform.   (B) Some people are lined up to buy  train tickets.   (C) A woman is pulling her luggage  behind her.   (D) A man is leaning against a railing.",
      "transcript": "(A) Some shopping bags have been  placed on a train platform.   (B) Some people are lined up to buy  train tickets.   (C) A woman is pulling her luggage  behind her.   (D) A man is leaning against a railing.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. Some shopping bags have been placed on a train platform.",
        "B. Some people are lined up to buy train tickets.",
        "C. A woman is pulling her luggage behind her.",
        "D. A man is leaning against a railing."
      ],
      "ans": 3,
      "ansLetter": "D",
      "question_type": "action",
      "trap_type": "bẫy rửa bát đĩa (washing dishes)",
      "correct_reason": "Đầu bếp đứng trước bếp nấu đang đảo chảo thức ăn.",
      "explanation_vi": "Đáp án đúng là (D). Dịch nghĩa các phương án:\n(A) Một số túi mua sắm đã được đặt  trên sân ga tàu.\n(B) Một số người đang xếp hàng để  mua vé tàu.\n(C) Một người phụ nữ đang kéo hành  lý phía sau.\n(D) Một người đàn ông đang dựa vào  lan can.",
      "key_vocab": [
        {
          "word": "cook",
          "ipa": "/kʊk/",
          "meaning": "người nấu ăn, đầu bếp"
        },
        {
          "word": "stove",
          "ipa": "/stəʊv/",
          "meaning": "bếp nấu"
        },
        {
          "word": "stainless steel",
          "ipa": "/ˌsteɪn.ləs ˈstiːl/",
          "meaning": "thép không gỉ, inox"
        }
      ],
      "exam_tip": "'Cook' vừa là động từ nấu ăn vừa là danh từ chỉ người nấu. Tránh nhầm với 'cooker' (nồi cơm điện/bếp nấu).",
      "audio_url": "/audio/listening/part1/p1_q08.mp3",
      "voice_source": "human_performer",
      "gender": "Male",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p1_q09",
      "part": 1,
      "topic": "Tranh tả người",
      "subtopic": "Kỹ thuật viên sửa chữa xe",
      "difficulty": "A2",
      "accent": "US",
      "speakers": [
        {
          "name": "Jenny (US)",
          "accent": "en-US",
          "role": "Narrator"
        }
      ],
      "image": "assets/listening/part1/p1_sample_12_mechanic.webp",
      "alt_text": "An auto mechanic inspecting a car engine under the raised hood",
      "audioScript": "(A) Some wooden planks are leaning  against a wall.   (B) A vehicle is parked next to a  building.   (C) Some stones have been stacked on  a pallet.   (D) A package has been left near a  door.",
      "transcript": "(A) Some wooden planks are leaning  against a wall.   (B) A vehicle is parked next to a  building.   (C) Some stones have been stacked on  a pallet.   (D) A package has been left near a  door.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. Some wooden planks are leaning against a wall.",
        "B. A vehicle is parked next to a building.",
        "C. Some stones have been stacked on a pallet.",
        "D. A package has been left near a door."
      ],
      "ans": 1,
      "ansLetter": "B",
      "question_type": "action",
      "trap_type": "bẫy thay lốp xe (changing a tire)",
      "correct_reason": "Kỹ thuật viên đang cúi người kiểm tra động cơ dưới nắp capo mở.",
      "explanation_vi": "Đáp án đúng là (B). Dịch nghĩa các phương án:\n(A) Một số ván gỗ đang dựa vào  tường.\n(B) Một phương tiện đang đỗ bên  cạnh tòa nhà.\n(C) Một số viên đá đã được xếp  chồng lên pallet.\n(D) Một gói hàng đã được để lại gần  cửa.",
      "key_vocab": [
        {
          "word": "technician",
          "ipa": "/tekˈnɪʃ.ən/",
          "meaning": "kỹ thuật viên"
        },
        {
          "word": "inspect",
          "ipa": "/ɪnˈspekt/",
          "meaning": "kiểm tra, giám định"
        },
        {
          "word": "vehicle",
          "ipa": "/ˈvɪə.kəl/",
          "meaning": "phương tiện giao thông (chữ h câm)"
        }
      ],
      "exam_tip": "Từ 'vehicle' phát âm là /ˈvɪə.kəl/, chữ 'h' hoàn toàn câm. Đây là từ bẫy nghe rất phổ biến trong đề thi.",
      "audio_url": "/audio/listening/part1/p1_q09.mp3",
      "voice_source": "human_performer",
      "gender": "Female",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p1_q10",
      "part": 1,
      "topic": "Tranh tả người",
      "subtopic": "Lễ tân khách sạn",
      "difficulty": "A2",
      "accent": "US",
      "speakers": [
        {
          "name": "Guy (US)",
          "accent": "en-US",
          "role": "Narrator"
        }
      ],
      "image": "assets/listening/part1/p1_sample_13_receptionist.webp",
      "alt_text": "A hotel receptionist typing on a desktop keyboard behind the check-in desk",
      "audioScript": "(A) A man is holding up his phone.   (B) A man is pinning a note to a bulletin  board.   (C) A man is dropping an item into a bin.  (D) A man is washing some windows.",
      "transcript": "(A) A man is holding up his phone.   (B) A man is pinning a note to a bulletin  board.   (C) A man is dropping an item into a bin.  (D) A man is washing some windows.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. A man is holding up his phone.",
        "B. A man is pinning a note to a bulletin board.",
        "C. A man is dropping an item into a bin.",
        "D. A man is washing some windows."
      ],
      "ans": 0,
      "ansLetter": "A",
      "question_type": "action",
      "trap_type": "bẫy mang vác hành lý (carrying luggage)",
      "correct_reason": "Nhân viên lễ tân đặt tay gõ phím trên bàn quầy.",
      "explanation_vi": "Đáp án đúng là (A). Dịch nghĩa các phương án:\n(A) Một người đàn ông đang giơ điện  thoại lên.\n(B) Một người đàn ông đang ghim ghi  chú lên bảng thông báo.\n(C) Một người đàn ông đang thả vật  phẩm vào thùng.\n(D) Một người đàn ông đang rửa cửa  sổ.  1",
      "key_vocab": [
        {
          "word": "staff member",
          "ipa": "/stɑːf ˈmem.bər/",
          "meaning": "nhân viên"
        },
        {
          "word": "enter information",
          "ipa": "/ˈen.tər ˌɪn.fəˈmeɪ.ʃən/",
          "meaning": "nhập thông tin"
        },
        {
          "word": "flight of stairs",
          "ipa": "/flaɪt əv steəz/",
          "meaning": "dãy bậc cầu thang"
        }
      ],
      "exam_tip": "'Typing on a keyboard' thường được paraphrase thành 'entering information on a computer' hoặc 'inputting data'.",
      "audio_url": "/audio/listening/part1/p1_q10.mp3",
      "voice_source": "human_performer",
      "gender": "Male",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p1_q11",
      "part": 1,
      "topic": "Tranh tả vật",
      "subtopic": "Phòng họp & Bàn ghế",
      "difficulty": "A2",
      "accent": "UK",
      "speakers": [
        {
          "name": "Sonia (UK)",
          "accent": "en-GB",
          "role": "Narrator"
        }
      ],
      "image": "assets/listening/part1/p1_sample_02_object.webp",
      "alt_text": "An empty corporate conference room with modern office chairs arranged neatly around a polished oval conference table",
      "audioScript": "(A) She's tying the back of her apron.  (B) She's reaching for food on a shelf.  (C) She's working at a counter.   (D) She's putting food into a refrigerator.",
      "transcript": "(A) She's tying the back of her apron.  (B) She's reaching for food on a shelf.  (C) She's working at a counter.   (D) She's putting food into a refrigerator.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. She's tying the back of her apron.",
        "B. She's reaching for food on a shelf.",
        "C. She's working at a counter.",
        "D. She's putting food into a refrigerator."
      ],
      "ans": 2,
      "ansLetter": "C",
      "question_type": "state",
      "trap_type": "bẫy người trong tranh chỉ có đồ vật (People are seated)",
      "correct_reason": "Các ghế văn phòng được xếp ngay ngắn bao quanh chiếc bàn họp dài hình bầu dục, không có người trong phòng.",
      "explanation_vi": "Đáp án đúng là (C). Dịch nghĩa các phương án:\n(A) Cô ấy đang buộc dây tạp dề phía  sau.\n(B) Cô ấy đang với tay lấy thức ăn  trên kệ.\n(C) Cô ấy đang làm việc tại quầy.\n(D) Cô ấy đang đặt thức ăn vào tủ  lạnh.",
      "key_vocab": [
        {
          "word": "arrange",
          "ipa": "/əˈreɪndʒ/",
          "meaning": "sắp xếp, bài trí"
        },
        {
          "word": "conference table",
          "ipa": "/ˈkɒn.fər.əns ˌteɪ.bəl/",
          "meaning": "bàn hội nghị"
        },
        {
          "word": "scatter",
          "ipa": "/ˈskæt.ər/",
          "meaning": "rải rác bừa bãi"
        }
      ],
      "exam_tip": "Khi tranh KHÔNG CÓ NGƯỜI, hãy loại ngay lập tức các đáp án chứa 'being + V3/ed' (đang được làm) và các câu có chủ ngữ là người.",
      "audio_url": "/audio/listening/part1/p1_q11.mp3",
      "voice_source": "human_performer",
      "gender": "Female",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p1_q12",
      "part": 1,
      "topic": "Tranh tả vật",
      "subtopic": "Bàn làm việc máy tính",
      "difficulty": "A2",
      "accent": "UK",
      "speakers": [
        {
          "name": "Ryan (UK)",
          "accent": "en-GB",
          "role": "Narrator"
        }
      ],
      "image": "assets/listening/part1/p1_sample_14_desk.webp",
      "alt_text": "A tidy office desk with dual computer monitors and a desk lamp",
      "audioScript": "(A) He's setting up a buffet.   (B) He's putting plates on dining tables.  (C) He's watering some plants in a  garden.   (D) He's carrying food up a stairway.",
      "transcript": "(A) He's setting up a buffet.   (B) He's putting plates on dining tables.  (C) He's watering some plants in a  garden.   (D) He's carrying food up a stairway.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. He's setting up a buffet.",
        "B. He's putting plates on dining tables.",
        "C. He's watering some plants in a garden.",
        "D. He's carrying food up a stairway."
      ],
      "ans": 0,
      "ansLetter": "A",
      "question_type": "state",
      "trap_type": "bẫy bị động đang diễn ra (is being cleaned)",
      "correct_reason": "Hai màn hình máy tính được đặt ngay ngắn trên mặt bàn làm việc.",
      "explanation_vi": "Đáp án đúng là (A). Dịch nghĩa các phương án:\n(A) Anh ấy đang chuẩn bị bàn tiệc  buffet.\n(B) Anh ấy đang đặt đĩa lên bàn ăn.\n(C) Anh ấy đang tưới nước cho cây  trong vườn.\n(D) Anh ấy đang mang thức ăn lên  cầu thang.",
      "key_vocab": [
        {
          "word": "monitor",
          "ipa": "/ˈmɒn.ɪ.tər/",
          "meaning": "màn hình hiển thị"
        },
        {
          "word": "positioned",
          "ipa": "/pəˈzɪʃ.ənd/",
          "meaning": "được đặt ở vị trí"
        },
        {
          "word": "surface",
          "ipa": "/ˈsɜː.fɪs/",
          "meaning": "bề mặt"
        }
      ],
      "exam_tip": "Các cụm từ chỉ vị trí tĩnh như 'be positioned on', 'be placed on', 'rest on' rất hay là đáp án đúng cho tranh tĩnh vật.",
      "audio_url": "/audio/listening/part1/p1_q12.mp3",
      "voice_source": "human_performer",
      "gender": "Male",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p1_q13",
      "part": 1,
      "topic": "Tranh tả vật",
      "subtopic": "Xe đạp tựa tường",
      "difficulty": "A2",
      "accent": "AU",
      "speakers": [
        {
          "name": "Natasha (AU)",
          "accent": "en-AU",
          "role": "Narrator"
        }
      ],
      "image": "assets/listening/part1/p1_sample_15_bicycle.webp",
      "alt_text": "A vintage bicycle leaning against a red brick building exterior wall",
      "audioScript": "(A) He's fixing a file drawer.   (B) He's rolling up his sleeves.   (C) He's closing a laptop computer.  (D) He's drinking from a mug.",
      "transcript": "(A) He's fixing a file drawer.   (B) He's rolling up his sleeves.   (C) He's closing a laptop computer.  (D) He's drinking from a mug.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. He's fixing a file drawer.",
        "B. He's rolling up his sleeves.",
        "C. He's closing a laptop computer.",
        "D. He's drinking from a mug."
      ],
      "ans": 3,
      "ansLetter": "D",
      "question_type": "state",
      "trap_type": "bẫy giá đỡ xe đạp kinh điển (metal parking rack)",
      "correct_reason": "Chiếc xe đạp đang tựa nghiêng vào bức tường gạch đỏ bên ngoài tòa nhà.",
      "explanation_vi": "Đáp án đúng là (D). Dịch nghĩa các phương án:\n(A) Anh ấy đang sửa chữa một ngăn kéo  hồ sơ.\n(B) Anh ấy đang xắn tay áo lên.\n(C) Anh ấy đang đóng máy tính xách tay.\n(D) Anh ấy đang uống từ một chiếc cốc.",
      "key_vocab": [
        {
          "word": "lean against",
          "ipa": "/liːn əˈɡenst/",
          "meaning": "dựa vào, tựa vào"
        },
        {
          "word": "exterior",
          "ipa": "/ɪkˈstɪə.ri.ər/",
          "meaning": "bên ngoài"
        },
        {
          "word": "pedal",
          "ipa": "/ˈped.əl/",
          "meaning": "đạp bàn đạp xe"
        }
      ],
      "exam_tip": "Bẫy xe đạp: ETS hay ra tranh một chiếc xe tựa tường và cho đáp án nhiễu là 'locked to a rack' hoặc 'riding a bicycle'.",
      "audio_url": "/audio/listening/part1/p1_q13.mp3",
      "voice_source": "human_performer",
      "gender": "Female",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p1_q14",
      "part": 1,
      "topic": "Tranh tả vật",
      "subtopic": "Tủ hồ sơ văn phòng",
      "difficulty": "B1",
      "accent": "AU",
      "speakers": [
        {
          "name": "William (AU)",
          "accent": "en-AU",
          "role": "Narrator"
        }
      ],
      "image": "assets/listening/part1/p1_sample_16_cabinets.webp",
      "alt_text": "Metal office filing cabinets with one top drawer pulled open",
      "audioScript": "(A) Some bushes are covered with  snow.   (B) Some flowers are being planted.  (C) A person is walking in the road.  (D) A person is cleaning some  windows.",
      "transcript": "(A) Some bushes are covered with  snow.   (B) Some flowers are being planted.  (C) A person is walking in the road.  (D) A person is cleaning some  windows.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. Some bushes are covered with snow.",
        "B. Some flowers are being planted.",
        "C. A person is walking in the road.",
        "D. A person is cleaning some windows."
      ],
      "ans": 0,
      "ansLetter": "A",
      "question_type": "state",
      "trap_type": "bẫy người phân loại hồ sơ (filing folders)",
      "correct_reason": "Một ngăn kéo phía trên của tủ hồ sơ bằng kim loại đang được kéo mở ra.",
      "explanation_vi": "Đáp án đúng là (A). Dịch nghĩa các phương án:\n(A) Một số bụi cây được phủ tuyết.\n(B) Một số hoa đang được trồng.\n(C) Một người đang đi bộ trên đường.\n(D) Một người đang lau chùi một số cửa  sổ.",
      "key_vocab": [
        {
          "word": "drawer",
          "ipa": "/drɔːr/",
          "meaning": "ngăn kéo tủ"
        },
        {
          "word": "filing cabinet",
          "ipa": "/ˈfaɪ.lɪŋ ˌkæb.ɪ.nət/",
          "meaning": "tủ tài liệu"
        },
        {
          "word": "pulled open",
          "ipa": "/pʊld ˈəʊ.pən/",
          "meaning": "được kéo mở"
        }
      ],
      "exam_tip": "Từ 'drawer' phát âm là /drɔːr/, chỉ ngăn kéo. Hãy chú ý trạng thái 'left open' hoặc 'pulled open'.",
      "audio_url": "/audio/listening/part1/p1_q14.mp3",
      "voice_source": "human_performer",
      "gender": "Male",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p1_q15",
      "part": 1,
      "topic": "Tranh tả vật",
      "subtopic": "Giá treo quần áo cửa hàng",
      "difficulty": "A2",
      "accent": "CA",
      "speakers": [
        {
          "name": "Clara (CA)",
          "accent": "en-CA",
          "role": "Narrator"
        }
      ],
      "image": "assets/listening/part1/p1_sample_17_clothing_rack.webp",
      "alt_text": "Garments hanging neatly on display racks in a fashion retail boutique",
      "audioScript": "(A) A man is changing a tire on his  car.   (B) A man is opening a car door.   (C) A man is putting fuel into his car.  (D) A man is spreading out a map on  top of his car.",
      "transcript": "(A) A man is changing a tire on his  car.   (B) A man is opening a car door.   (C) A man is putting fuel into his car.  (D) A man is spreading out a map on  top of his car.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. A man is changing a tire on his car.",
        "B. A man is opening a car door.",
        "C. A man is putting fuel into his car.",
        "D. A man is spreading out a map on top of his car."
      ],
      "ans": 3,
      "ansLetter": "D",
      "question_type": "state",
      "trap_type": "bẫy khách thử áo trong phòng thay đồ (trying on a jacket)",
      "correct_reason": "Quần áo được treo ngay ngắn trên các thanh giá treo đồ trong cửa hàng thời trang.",
      "explanation_vi": "Đáp án đúng là (D). Dịch nghĩa các phương án:\n(A) Một người đàn ông đang thay lốp xe  hơi của mình.\n(B) Một người đàn ông đang mở cửa xe  hơi.\n(C) Một người đàn ông đang đổ nhiên  liệu vào xe hơi của mình.\n(D) Một người đàn ông đang trải bản đồ  lên trên nóc xe hơi của mình.",
      "key_vocab": [
        {
          "word": "garment",
          "ipa": "/ˈɡɑː.mənt/",
          "meaning": "quần áo, trang phục"
        },
        {
          "word": "display rack",
          "ipa": "/dɪˈspleɪ ræk/",
          "meaning": "giá trưng bày"
        },
        {
          "word": "neatly",
          "ipa": "/ˈniːt.li/",
          "meaning": "ngay ngắn, gọn gàng"
        }
      ],
      "exam_tip": "'Garment' là từ đồng nghĩa trang trọng của 'clothes/clothing', xuất hiện liên tục trong đề thi Part 1 và Part 7.",
      "audio_url": "/audio/listening/part1/p1_q15.mp3",
      "voice_source": "human_performer",
      "gender": "Female",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p1_q16",
      "part": 1,
      "topic": "Tranh tả vật",
      "subtopic": "Hành lý sân bay",
      "difficulty": "B1",
      "accent": "CA",
      "speakers": [
        {
          "name": "Liam (CA)",
          "accent": "en-CA",
          "role": "Narrator"
        }
      ],
      "image": "assets/listening/part1/p1_sample_18_luggage.webp",
      "alt_text": "Suitcases and luggage bags standing upright on the pavement",
      "audioScript": "(A) They're leaving a restaurant.   (B) They're seated next to each  other.   (C) One of the women is looking in  her handbag.   (D) One of the women is folding a  scarf.",
      "transcript": "(A) They're leaving a restaurant.   (B) They're seated next to each  other.   (C) One of the women is looking in  her handbag.   (D) One of the women is folding a  scarf.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. They're leaving a restaurant.",
        "B. They're seated next to each other.",
        "C. One of the women is looking in her handbag.",
        "D. One of the women is folding a scarf."
      ],
      "ans": 1,
      "ansLetter": "B",
      "question_type": "state",
      "trap_type": "bẫy băng chuyền hành lý (luggage carousel)",
      "correct_reason": "Nhiều vali hành lý đang dựng đứng trên vỉa hè lối ra sân bay.",
      "explanation_vi": "Đáp án đúng là (B). Dịch nghĩa các phương án:\n(A) Họ đang rời khỏi một nhà hàng.\n(B) Họ đang ngồi cạnh nhau.\n(C) Một trong những người phụ nữ đang  nhìn vào túi xách của mình.\n(D) Một trong những người phụ nữ đang  gấp khăn quàng cổ.  1",
      "key_vocab": [
        {
          "word": "luggage",
          "ipa": "/ˈlʌɡ.ɪdʒ/",
          "meaning": "hành lý (danh từ không đếm được)"
        },
        {
          "word": "pavement",
          "ipa": "/ˈpeɪv.mənt/",
          "meaning": "vỉa hè, mặt đường lát gạch"
        },
        {
          "word": "carousel",
          "ipa": "/ˌkær.əˈsel/",
          "meaning": "băng chuyền nhận hành lý"
        }
      ],
      "exam_tip": "'Luggage' và 'baggage' là danh từ không đếm được, thường dùng với đơn vị 'a piece of luggage' / 'pieces of luggage'.",
      "audio_url": "/audio/listening/part1/p1_q16.mp3",
      "voice_source": "human_performer",
      "gender": "Male",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p1_q17",
      "part": 1,
      "topic": "Tranh tả vật",
      "subtopic": "Bàn tiệc buffet",
      "difficulty": "B2",
      "accent": "US",
      "speakers": [
        {
          "name": "Jenny (US)",
          "accent": "en-US",
          "role": "Narrator"
        }
      ],
      "image": "assets/listening/part1/p1_sample_19_buffet.webp",
      "alt_text": "Silver chafing dishes with covers arranged along a banquet buffet table",
      "audioScript": "(A) A selection of luggage is on  display.   (B) A lamp and some papers are on  a desk.   (C) Some boxes are arranged under  some lamps. (D) Some wire has  been rolled up on the floor.",
      "transcript": "(A) A selection of luggage is on  display.   (B) A lamp and some papers are on  a desk.   (C) Some boxes are arranged under  some lamps. (D) Some wire has  been rolled up on the floor.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. A selection of luggage is on display.",
        "B. A lamp and some papers are on a desk.",
        "C. Some boxes are arranged under some lamps.",
        "D. Some wire has been rolled up on the floor."
      ],
      "ans": 2,
      "ansLetter": "C",
      "question_type": "state",
      "trap_type": "bẫy thực khách xếp hàng (diners lining up)",
      "correct_reason": "Các khay đựng thức ăn kim loại có nắp đậy được xếp thành hàng dọc theo bàn tiệc dài.",
      "explanation_vi": "Đáp án đúng là (C). Dịch nghĩa các phương án:\n(A) Một loạt hành lý đang được trưng  bày.\n(B) Một chiếc đèn và một số giấy tờ đang  ở trên bàn.\n(C) Một số hộp được sắp xếp dưới một  số đèn.\n(D) Một số dây đã được cuộn lại trên  sàn.",
      "key_vocab": [
        {
          "word": "serving dish",
          "ipa": "/ˈsɜː.vɪŋ dɪʃ/",
          "meaning": "khay/đĩa phục vụ thức ăn"
        },
        {
          "word": "buffet",
          "ipa": "/ˈbʊf.eɪ/",
          "meaning": "tiệc đứng, tiệc tự chọn"
        },
        {
          "word": "diner",
          "ipa": "/ˈdaɪ.nər/",
          "meaning": "người đi ăn nhà hàng"
        }
      ],
      "exam_tip": "'Diner' (/ˈdaɪ.nər/) là người ăn, tránh nhầm với 'dinner' (/ˈdɪn.ər/) là bữa tối.",
      "audio_url": "/audio/listening/part1/p1_q17.mp3",
      "voice_source": "human_performer",
      "gender": "Female",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p1_q18",
      "part": 1,
      "topic": "Tranh tả vật",
      "subtopic": "Máy in trong văn phòng",
      "difficulty": "A2",
      "accent": "US",
      "speakers": [
        {
          "name": "Guy (US)",
          "accent": "en-US",
          "role": "Narrator"
        }
      ],
      "image": "assets/listening/part1/p1_sample_20_copier.webp",
      "alt_text": "A commercial office photocopier with printed documents in the output tray",
      "audioScript": "(A) A cyclist is riding past a  pedestrian.   (B) A tent is set up next to a lake.  (C) Some people are resting on a  stone wall.   (D) Some people are swimming in a  lake.",
      "transcript": "(A) A cyclist is riding past a  pedestrian.   (B) A tent is set up next to a lake.  (C) Some people are resting on a  stone wall.   (D) Some people are swimming in a  lake.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. A cyclist is riding past a pedestrian.",
        "B. A tent is set up next to a lake.",
        "C. Some people are resting on a stone wall.",
        "D. Some people are swimming in a lake."
      ],
      "ans": 0,
      "ansLetter": "A",
      "question_type": "state",
      "trap_type": "bẫy kẹt giấy máy in (clearing a paper jam)",
      "correct_reason": "Các tập tài liệu giấy đã in xếp ngay ngắn trong khay giấy đầu ra của máy photocopy.",
      "explanation_vi": "Đáp án đúng là (A). Dịch nghĩa các phương án:\n(A) Một người đi xe đạp đang chạy qua  một người đi bộ.\n(B) Một chiếc lều được dựng lên bên  cạnh hồ.\n(C) Một số người đang nghỉ ngơi trên  bức tường đá.\n(D) Một số người đang bơi trong hồ.",
      "key_vocab": [
        {
          "word": "printer tray",
          "ipa": "/ˈprɪn.tər treɪ/",
          "meaning": "khay đựng giấy máy in"
        },
        {
          "word": "paper jam",
          "ipa": "/ˈpeɪ.pər dʒæm/",
          "meaning": "kẹt giấy máy in"
        },
        {
          "word": "toner cartridge",
          "ipa": "/ˈtəʊ.nər ˌkɑː.trɪdʒ/",
          "meaning": "hộp mực máy in laser"
        }
      ],
      "exam_tip": "Khi tranh tả máy móc văn phòng tĩnh, hãy để ý khay giấy ('tray') và các nút điều khiển ('control panel').",
      "audio_url": "/audio/listening/part1/p1_q18.mp3",
      "voice_source": "human_performer",
      "gender": "Male",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p1_q19",
      "part": 1,
      "topic": "Tranh tả vật",
      "subtopic": "Dù che hiên quán cà phê",
      "difficulty": "A2",
      "accent": "UK",
      "speakers": [
        {
          "name": "Sonia (UK)",
          "accent": "en-GB",
          "role": "Narrator"
        }
      ],
      "image": "assets/listening/part1/p1_sample_21_patio.webp",
      "alt_text": "Folded sun umbrellas over empty wooden tables on an outdoor restaurant patio",
      "audioScript": "(A) She's crossing a busy street.   (B) She's removing her eyeglasses.   (C) She's standing next to a bin.   (D) She's getting into a taxicab.",
      "transcript": "(A) She's crossing a busy street.   (B) She's removing her eyeglasses.   (C) She's standing next to a bin.   (D) She's getting into a taxicab.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. She's crossing a busy street.",
        "B. She's removing her eyeglasses.",
        "C. She's standing next to a bin.",
        "D. She's getting into a taxicab."
      ],
      "ans": 2,
      "ansLetter": "C",
      "question_type": "state",
      "trap_type": "bẫy người phục vụ dọn bàn (setting place mats)",
      "correct_reason": "Những chiếc ô che nắng lớn đang được xếp gập lại bên trên các bàn gỗ ngoài trời.",
      "explanation_vi": "Đáp án đúng là (C). Dịch nghĩa các phương án:\n(A) Cô ấy đang băng qua một con phố  đông đúc.\n(B) Cô ấy đang tháo kính mắt.\n(C) Cô ấy đang đứng bên cạnh một thùng  rác.\n(D) Cô ấy đang lên taxi.",
      "key_vocab": [
        {
          "word": "folded",
          "ipa": "/ˈfəʊl.dɪd/",
          "meaning": "được gấp lại, xếp lại"
        },
        {
          "word": "patio",
          "ipa": "/ˈpæt.i.əʊ/",
          "meaning": "sân hiên ngoài trời (lát gạch/gỗ)"
        },
        {
          "word": "overturned",
          "ipa": "/ˌəʊ.vəˈtɜːnd/",
          "meaning": "bị lật úp"
        }
      ],
      "exam_tip": "Từ 'folded' (được gấp lại) và 'unfolded' (được mở ra) thường dùng để miêu tả ô (umbrellas) hoặc ghế gấp (folding chairs).",
      "audio_url": "/audio/listening/part1/p1_q19.mp3",
      "voice_source": "human_performer",
      "gender": "Female",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p1_q20",
      "part": 1,
      "topic": "Tranh tả vật",
      "subtopic": "Pallet gỗ kho hàng",
      "difficulty": "B1",
      "accent": "UK",
      "speakers": [
        {
          "name": "Ryan (UK)",
          "accent": "en-GB",
          "role": "Narrator"
        }
      ],
      "image": "assets/listening/part1/p1_sample_22_pallets.webp",
      "alt_text": "Stacks of wooden shipping pallets stored in a warehouse bay",
      "audioScript": "(A) Some trucks have stopped at a  traffic signal.   (B) Some lights are being installed  above a garage door.   (C) A garden is being planted along a  fence.   (D) Several vehicles are parked outside  a building.",
      "transcript": "(A) Some trucks have stopped at a  traffic signal.   (B) Some lights are being installed  above a garage door.   (C) A garden is being planted along a  fence.   (D) Several vehicles are parked outside  a building.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. Some trucks have stopped at a traffic signal.",
        "B. Some lights are being installed above a garage door.",
        "C. A garden is being planted along a fence.",
        "D. Several vehicles are parked outside a building."
      ],
      "ans": 3,
      "ansLetter": "D",
      "question_type": "state",
      "trap_type": "bẫy xe nâng bốc hàng (forklift unloading cargo)",
      "correct_reason": "Các pallet gỗ kê hàng được xếp chồng gọn gàng theo từng cột trong nhà kho.",
      "explanation_vi": "Đáp án đúng là (D). Dịch nghĩa các phương án:\n(A) Một số xe tải đã dừng tại tín hiệu giao  thông.\n(B) Một số đèn đang được lắp đặt phía  trên cửa gara.\n(C) Một khu vườn đang được trồng dọc  theo hàng rào.\n(D) Một số phương tiện đang đậu ngoài  một tòa nhà.",
      "key_vocab": [
        {
          "word": "pallet",
          "ipa": "/ˈpæl.ət/",
          "meaning": "kệ kê hàng bằng gỗ/nhựa"
        },
        {
          "word": "storage facility",
          "ipa": "/ˈstɔː.rɪdʒ fəˌsɪl.ə.ti/",
          "meaning": "cơ sở lưu trữ, kho bãi"
        },
        {
          "word": "forklift",
          "ipa": "/ˈfɔːk.lɪft/",
          "meaning": "xe nâng hàng"
        }
      ],
      "exam_tip": "'Pallet' là vật phẩm xuất hiện trong hơn 60% tranh kho bãi của đề thi TOEIC. Hãy ghi nhớ từ này.",
      "audio_url": "/audio/listening/part1/p1_q20.mp3",
      "voice_source": "human_performer",
      "gender": "Male",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p1_q21",
      "part": 1,
      "topic": "Cảnh & bối cảnh",
      "subtopic": "Công viên & Lối đi bộ",
      "difficulty": "B1",
      "accent": "AU",
      "speakers": [
        {
          "name": "Natasha (AU)",
          "accent": "en-AU",
          "role": "Narrator"
        }
      ],
      "image": "assets/listening/part1/p1_sample_03_scene.webp",
      "alt_text": "A scenic outdoor public park with curved stone paving, green grass, autumn trees, and empty wooden benches alongside the path",
      "audioScript": "(A) A woman is following a man down a  corridor.   (B) A woman is putting together some  cardboard boxes.   (C) A man is emptying a large  container.   (D) A man is climbing up a ladder.",
      "transcript": "(A) A woman is following a man down a  corridor.   (B) A woman is putting together some  cardboard boxes.   (C) A man is emptying a large  container.   (D) A man is climbing up a ladder.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. A woman is following a man down a corridor.",
        "B. A woman is putting together some cardboard boxes.",
        "C. A man is emptying a large container.",
        "D. A man is climbing up a ladder."
      ],
      "ans": 0,
      "ansLetter": "A",
      "question_type": "state",
      "trap_type": "bẫy thì tiếp diễn bị động (are being swept / are being installed)",
      "correct_reason": "Những chiếc ghế băng gỗ ngoài trời được đặt dọc theo lối đi lát đá uốn lượn trong công viên.",
      "explanation_vi": "Đáp án đúng là (A). Dịch nghĩa các phương án:\n(A) Một người phụ nữ đang đi theo một  người đàn ông dọc hành lang.\n(B) Một người phụ nữ đang ghép các hộp  carton lại với nhau.\n(C) Một người đàn ông đang đổ rỗng một  thùng chứa lớn.\n(D) Một người đàn ông đang leo lên  thang.",
      "key_vocab": [
        {
          "word": "bench",
          "ipa": "/bentʃ/",
          "meaning": "ghế dài, ghế băng ngoài trời"
        },
        {
          "word": "walkway",
          "ipa": "/ˈwɔːk.weɪ/",
          "meaning": "đường dành cho người đi bộ, lối đi"
        },
        {
          "word": "sweep",
          "ipa": "/swiːp/",
          "meaning": "quét dọn (lá cây, rác)"
        }
      ],
      "exam_tip": "Khi tranh không có người, thể bị động hiện tại tiếp diễn 'are being + V3/ed' hầu như luôn là BẪY SAI vì không có ai đang thực hiện hành động đó.",
      "audio_url": "/audio/listening/part1/p1_q21.mp3",
      "voice_source": "human_performer",
      "gender": "Female",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p1_q22",
      "part": 1,
      "topic": "Cảnh & bối cảnh",
      "subtopic": "Sảnh sân bay",
      "difficulty": "B1",
      "accent": "AU",
      "speakers": [
        {
          "name": "William (AU)",
          "accent": "en-AU",
          "role": "Narrator"
        }
      ],
      "image": "assets/listening/part1/p1_sample_23_terminal.webp",
      "alt_text": "An airport departure concourse with digital flight information screens suspended from ceiling",
      "audioScript": "(A) He's clearing some snow off a path.  (B) He's pulling a cart on a walkway.  (C) He's leaning over to tie his shoe.  (D) He's taking some items out of a  basket.",
      "transcript": "(A) He's clearing some snow off a path.  (B) He's pulling a cart on a walkway.  (C) He's leaning over to tie his shoe.  (D) He's taking some items out of a  basket.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. He's clearing some snow off a path.",
        "B. He's pulling a cart on a walkway.",
        "C. He's leaning over to tie his shoe.",
        "D. He's taking some items out of a basket."
      ],
      "ans": 1,
      "ansLetter": "B",
      "question_type": "state",
      "trap_type": "bẫy máy bay lăn trên đường băng (taxiing on runway)",
      "correct_reason": "Các màn hình điện tử hiển thị chuyến bay được treo từ trần sảnh nhà ga sân bay.",
      "explanation_vi": "Đáp án đúng là (B). Dịch nghĩa các phương án:\n(A) Anh ấy đang dọn tuyết khỏi lối đi.\n(B) Anh ấy đang kéo một chiếc xe đẩy  trên lối đi bộ.\n(C) Anh ấy đang cúi xuống để buộc dây  giày.\n(D) Anh ấy đang lấy một số vật dụng ra  khỏi giỏ.  1     ETS 2026 LISTENING TEST 4",
      "key_vocab": [
        {
          "word": "suspend",
          "ipa": "/səˈspend/",
          "meaning": "treo lơ lửng"
        },
        {
          "word": "concourse",
          "ipa": "/ˈkɒŋ.kɔːs/",
          "meaning": "sảnh lớn nhà ga/sân bay"
        },
        {
          "word": "taxi",
          "ipa": "/ˈtæk.si/",
          "meaning": "(máy bay) di chuyển chậm trên đường băng"
        }
      ],
      "exam_tip": "'Suspend from' (được treo từ...) là cấu trúc chỉ vị trí rất hay gặp khi mô tả đèn chùm, màn hình hoặc biển báo trần.",
      "audio_url": "/audio/listening/part1/p1_q22.mp3",
      "voice_source": "human_performer",
      "gender": "Male",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p1_q23",
      "part": 1,
      "topic": "Cảnh & bối cảnh",
      "subtopic": "Ngã tư đường phố thành phố",
      "difficulty": "A2",
      "accent": "CA",
      "speakers": [
        {
          "name": "Clara (CA)",
          "accent": "en-CA",
          "role": "Narrator"
        }
      ],
      "image": "assets/listening/part1/p1_sample_24_crosswalk.webp",
      "alt_text": "A pedestrian crosswalk painted on the asphalt street between modern skyscrapers",
      "audioScript": "(A) One of the women is carrying a bag  on her shoulder.   (B) One of the women is placing her  luggage on a scale.   (C) Some suitcases have been lined up  against the wall.   (D) Some clothes are being packed in  a bag.",
      "transcript": "(A) One of the women is carrying a bag  on her shoulder.   (B) One of the women is placing her  luggage on a scale.   (C) Some suitcases have been lined up  against the wall.   (D) Some clothes are being packed in  a bag.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. One of the women is carrying a bag on her shoulder.",
        "B. One of the women is placing her luggage on a scale.",
        "C. Some suitcases have been lined up against the wall.",
        "D. Some clothes are being packed in a bag."
      ],
      "ans": 0,
      "ansLetter": "A",
      "question_type": "state",
      "trap_type": "bẫy trạm thu phí (toll plaza)",
      "correct_reason": "Vạch kẻ màu trắng dành cho người đi bộ qua đường được sơn rõ nét trên mặt đường nhựa.",
      "explanation_vi": "Đáp án đúng là (A). Dịch nghĩa các phương án:\n(A) Một trong những người phụ nữ đang  mang túi trên vai.\n(B) Một trong những người phụ nữ đang  đặt hành lý lên cân.\n(C) Một số vali đã được xếp dọc theo  tường.\n(D) Một số quần áo đang được đóng gói  vào túi.",
      "key_vocab": [
        {
          "word": "crosswalk",
          "ipa": "/ˈkrɒs.wɔːk/",
          "meaning": "vạch qua đường cho người đi bộ (zebra crossing)"
        },
        {
          "word": "stripe",
          "ipa": "/straɪp/",
          "meaning": "đường kẻ vạch, sọc"
        },
        {
          "word": "roadway",
          "ipa": "/ˈrəʊd.weɪ/",
          "meaning": "lòng đường, mặt đường xe chạy"
        }
      ],
      "exam_tip": "Khi tranh có đường phố, hãy chú ý các đặc điểm kẻ vạch ('lines painted on the street', 'crosswalk').",
      "audio_url": "/audio/listening/part1/p1_q23.mp3",
      "voice_source": "human_performer",
      "gender": "Female",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p1_q24",
      "part": 1,
      "topic": "Cảnh & bối cảnh",
      "subtopic": "Giảng đường đại học trống",
      "difficulty": "B1",
      "accent": "CA",
      "speakers": [
        {
          "name": "Liam (CA)",
          "accent": "en-CA",
          "role": "Narrator"
        }
      ],
      "image": "assets/listening/part1/p1_sample_25_auditorium.webp",
      "alt_text": "An empty university lecture auditorium with tiered wooden desks descending to stage",
      "audioScript": "(A) Some customers are drinking from  coffee cups.   (B) Some coffee cups have been  placed on a counter.   (C) Some aprons are hanging from  hooks.   (D) One of the workers is wiping down  a counter.",
      "transcript": "(A) Some customers are drinking from  coffee cups.   (B) Some coffee cups have been  placed on a counter.   (C) Some aprons are hanging from  hooks.   (D) One of the workers is wiping down  a counter.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. Some customers are drinking from coffee cups.",
        "B. Some coffee cups have been placed on a counter.",
        "C. Some aprons are hanging from hooks.",
        "D. One of the workers is wiping down a counter."
      ],
      "ans": 1,
      "ansLetter": "B",
      "question_type": "state",
      "trap_type": "bẫy người trong giảng đường trống (professor lecturing / students taking exam)",
      "correct_reason": "Các dãy bàn học gỗ xếp theo bậc thang thoai thoải hướng xuống phía bục giảng trung tâm.",
      "explanation_vi": "Đáp án đúng là (B). Dịch nghĩa các phương án:\n(A) Một số khách hàng đang uống từ cốc  cà phê.\n(B) Một số cốc cà phê đã được đặt trên  quầy.\n(C) Một số tạp dề đang treo trên móc.\n(D) Một trong những công nhân đang lau  chùi quầy.",
      "key_vocab": [
        {
          "word": "tiered",
          "ipa": "/tɪəd/",
          "meaning": "xếp theo bậc thang, tầng tầng lớp lớp"
        },
        {
          "word": "descend",
          "ipa": "/dɪˈsend/",
          "meaning": "dốc xuống, đi xuống"
        },
        {
          "word": "auditorium",
          "ipa": "/ˌɔː.dɪˈtɔː.ri.əm/",
          "meaning": "khán phòng, giảng đường lớn"
        }
      ],
      "exam_tip": "Động từ 'descend' (dốc xuống) và 'ascend' (dốc lên) thường dùng miêu tả cấu trúc bậc thang hoặc khán đài dốc.",
      "audio_url": "/audio/listening/part1/p1_q24.mp3",
      "voice_source": "human_performer",
      "gender": "Male",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p1_q25",
      "part": 1,
      "topic": "Cảnh & bối cảnh",
      "subtopic": "Bến cảng ven sông",
      "difficulty": "A2",
      "accent": "US",
      "speakers": [
        {
          "name": "Jenny (US)",
          "accent": "en-US",
          "role": "Narrator"
        }
      ],
      "image": "assets/listening/part1/p1_sample_26_pier.webp",
      "alt_text": "Small boats and yachts docked along a wooden waterfront pier",
      "audioScript": "(A) She's pushing a large container  down a hallway.   (B) She's looking at information on a  laptop screen.   (C) She's sorting through paper files.  (D) She's placing a hat on top of a file  cabinet.",
      "transcript": "(A) She's pushing a large container  down a hallway.   (B) She's looking at information on a  laptop screen.   (C) She's sorting through paper files.  (D) She's placing a hat on top of a file  cabinet.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. She's pushing a large container down a hallway.",
        "B. She's looking at information on a laptop screen.",
        "C. She's sorting through paper files.",
        "D. She's placing a hat on top of a file cabinet."
      ],
      "ans": 2,
      "ansLetter": "C",
      "question_type": "state",
      "trap_type": "bẫy hành khách rời phà (passengers disembarking)",
      "correct_reason": "Nhiều thuyền nhỏ đang neo đậu dọc theo mép cầu tàu gỗ.",
      "explanation_vi": "Đáp án đúng là (C). Dịch nghĩa các phương án:\n(A) Cô ấy đang đẩy một container lớn  xuống hành lang.\n(B) Cô ấy đang xem thông tin trên màn hình  laptop.\n(C) Cô ấy đang sắp xếp các tập hồ sơ giấy.\n(D) Cô ấy đang đặt một chiếc mũ lên trên tủ  hồ sơ.",
      "key_vocab": [
        {
          "word": "dock",
          "ipa": "/dɒk/",
          "meaning": "cập bến, neo đậu ở bến tàu"
        },
        {
          "word": "pier",
          "ipa": "/pɪər/",
          "meaning": "cầu tàu, bến tàu nhô ra biển"
        },
        {
          "word": "disembark",
          "ipa": "/ˌdɪs.ɪmˈbɑːk/",
          "meaning": "xuống tàu/máy bay"
        }
      ],
      "exam_tip": "'Dock' và 'moor' là hai động từ miêu tả thuyền bè neo đậu phổ biến nhất trong đề thi TOEIC.",
      "audio_url": "/audio/listening/part1/p1_q25.mp3",
      "voice_source": "human_performer",
      "gender": "Female",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p1_q26",
      "part": 1,
      "topic": "Cảnh & bối cảnh",
      "subtopic": "Khu vực chờ sảnh khách sạn",
      "difficulty": "A2",
      "accent": "US",
      "speakers": [
        {
          "name": "Guy (US)",
          "accent": "en-US",
          "role": "Narrator"
        }
      ],
      "image": "assets/listening/part1/p1_sample_27_lounge.webp",
      "alt_text": "A contemporary hotel lobby lounge with indoor green plants and comfortable sofas",
      "audioScript": "(A) A worker is painting lines on the  floor.   (B) A worker is using a machine to  move some boxes.   (C) A worker is sealing some  packages.   (D) A worker is repairing a motor.",
      "transcript": "(A) A worker is painting lines on the  floor.   (B) A worker is using a machine to  move some boxes.   (C) A worker is sealing some  packages.   (D) A worker is repairing a motor.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. A worker is painting lines on the floor.",
        "B. A worker is using a machine to move some boxes.",
        "C. A worker is sealing some packages.",
        "D. A worker is repairing a motor."
      ],
      "ans": 1,
      "ansLetter": "B",
      "question_type": "state",
      "trap_type": "bẫy hút bụi thảm (carpets being vacuumed)",
      "correct_reason": "Những chậu cây cảnh được đặt cạnh các bộ ghế bành bọc nệm trong sảnh.",
      "explanation_vi": "Đáp án đúng là (B). Dịch nghĩa các phương án:\n(A) Một công nhân đang vẽ/sơn các đường  kẻ trên sàn.\n(B) Một công nhân đang dùng máy để di  chuyển một số thùng hộp.\n(C) Một công nhân đang niêm phong/dán  kín một số gói hàng.\n(D) Một công nhân đang sửa chữa một  động cơ.",
      "key_vocab": [
        {
          "word": "potted plant",
          "ipa": "/ˈpɒt.ɪd plɑːnt/",
          "meaning": "cây trồng trong chậu"
        },
        {
          "word": "upholstered",
          "ipa": "/ʌpˈhəʊl.stəd/",
          "meaning": "bọc đệm/da (ghế sofa)"
        },
        {
          "word": "vacuum",
          "ipa": "/ˈvæk.juːm/",
          "meaning": "hút bụi"
        }
      ],
      "exam_tip": "'Potted plants' (cây trồng trong chậu) là đối tượng tĩnh xuất hiện cực kỳ thường xuyên ở sảnh khách sạn, văn phòng.",
      "audio_url": "/audio/listening/part1/p1_q26.mp3",
      "voice_source": "human_performer",
      "gender": "Male",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p1_q27",
      "part": 1,
      "topic": "Cảnh & bối cảnh",
      "subtopic": "Sân ga đường sắt",
      "difficulty": "A2",
      "accent": "UK",
      "speakers": [
        {
          "name": "Sonia (UK)",
          "accent": "en-GB",
          "role": "Narrator"
        }
      ],
      "image": "assets/listening/part1/p1_sample_28_platform.webp",
      "alt_text": "An outdoor railway platform alongside parallel steel train tracks",
      "audioScript": "(A) There are beverages available  inside a tent.   (B) There are some people riding in an  automobile.   (C) The man is reaching for a water  bottle.   (D) The woman is moving some  furniture.",
      "transcript": "(A) There are beverages available  inside a tent.   (B) There are some people riding in an  automobile.   (C) The man is reaching for a water  bottle.   (D) The woman is moving some  furniture.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. There are beverages available inside a tent.",
        "B. There are some people riding in an automobile.",
        "C. The man is reaching for a water bottle.",
        "D. The woman is moving some furniture."
      ],
      "ans": 0,
      "ansLetter": "A",
      "question_type": "state",
      "trap_type": "bẫy tàu hỏa đang tiến vào ga (train arriving at terminal)",
      "correct_reason": "Sân ga tàu hỏa chạy dài song song cạnh đường ray sắt đang trống, không có đoàn tàu nào.",
      "explanation_vi": "Đáp án đúng là (A). Dịch nghĩa các phương án:\n(A) Có đồ uống có sẵn bên trong một cái  lều.\n(B) Có một số người đang ngồi trong xe  hơi.\n(C) Người đàn ông đang với tay lấy một  chai nước.\n(D) Người phụ nữ đang di chuyển một số  đồ nội thất.",
      "key_vocab": [
        {
          "word": "railway platform",
          "ipa": "/ˈreɪl.weɪ ˌplæt.fɔːm/",
          "meaning": "sân ga xe lửa"
        },
        {
          "word": "track",
          "ipa": "/træk/",
          "meaning": "đường ray tàu hỏa"
        },
        {
          "word": "commuter",
          "ipa": "/kəˈmjuː.tər/",
          "meaning": "người đi làm bằng phương tiện công cộng"
        }
      ],
      "exam_tip": "Khi nhìn thấy đường ray trống, cảnh giác với đáp án có từ 'train arriving' hoặc 'boarding the train'.",
      "audio_url": "/audio/listening/part1/p1_q27.mp3",
      "voice_source": "human_performer",
      "gender": "Female",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p1_q28",
      "part": 1,
      "topic": "Cảnh & bối cảnh",
      "subtopic": "Văn phòng mở không người",
      "difficulty": "B1",
      "accent": "UK",
      "speakers": [
        {
          "name": "Ryan (UK)",
          "accent": "en-GB",
          "role": "Narrator"
        }
      ],
      "image": "assets/listening/part1/p1_sample_29_cubicles.webp",
      "alt_text": "An open corporate office layout with modular cubicle partitions and workstations",
      "audioScript": "(A) The door of a clothing store has  been propped open.   (B) Customers are waiting to enter a  clothing store.   (C) One of the customers is trying on a  jacket.   (D) Clothing is displayed outside on  racks.",
      "transcript": "(A) The door of a clothing store has  been propped open.   (B) Customers are waiting to enter a  clothing store.   (C) One of the customers is trying on a  jacket.   (D) Clothing is displayed outside on  racks.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. The door of a clothing store has been propped open.",
        "B. Customers are waiting to enter a clothing store.",
        "C. One of the customers is trying on a jacket.",
        "D. Clothing is displayed outside on racks."
      ],
      "ans": 3,
      "ansLetter": "D",
      "question_type": "state",
      "trap_type": "bẫy họp video nhóm (participating in video call)",
      "correct_reason": "Các vách ngăn ô làm việc phân chia không gian văn phòng thành các góc làm việc chuyên biệt.",
      "explanation_vi": "Đáp án đúng là (D). Dịch nghĩa các phương án:\n(A) Cửa của một cửa hàng quần áo đã  được chống mở (mở toang ra).\n(B) Khách hàng đang chờ để vào cửa hàng  quần áo.\n(C) Một trong những khách hàng đang thử  một chiếc áo khoác.\n(D) Quần áo đang được trưng bày bên  ngoài trên các giá treo.  1      ETS 2026 LISTENING TEST 5",
      "key_vocab": [
        {
          "word": "cubicle",
          "ipa": "/ˈkjuː.bɪ.kəl/",
          "meaning": "ô/vách ngăn góc làm việc văn phòng"
        },
        {
          "word": "partition",
          "ipa": "/pɑːˈtɪʃ.ən/",
          "meaning": "vách ngăn phân chia"
        },
        {
          "word": "blinds",
          "ipa": "/blaɪndz/",
          "meaning": "rèm sáo che cửa sổ"
        }
      ],
      "exam_tip": "'Partition' (vách ngăn) và 'cubicle' (ô làm việc) là bộ đôi từ vựng quen thuộc mô tả bố cục văn phòng hiện đại.",
      "audio_url": "/audio/listening/part1/p1_q28.mp3",
      "voice_source": "human_performer",
      "gender": "Male",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p1_q29",
      "part": 1,
      "topic": "Cảnh & bối cảnh",
      "subtopic": "Cầu vượt xa lộ",
      "difficulty": "A2",
      "accent": "AU",
      "speakers": [
        {
          "name": "Natasha (AU)",
          "accent": "en-AU",
          "role": "Narrator"
        }
      ],
      "image": "assets/listening/part1/p1_sample_30_overpass.webp",
      "alt_text": "A concrete highway overpass spanning across multiple lanes of road traffic",
      "audioScript": "(A) One of the men is lowering some  window shades.   (B) One of the men is writing on a  poster board.   (C) One of the women is putting on a  sweater.   (D) One of the women is reading from  a notebook.",
      "transcript": "(A) One of the men is lowering some  window shades.   (B) One of the men is writing on a  poster board.   (C) One of the women is putting on a  sweater.   (D) One of the women is reading from  a notebook.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. One of the men is lowering some window shades.",
        "B. One of the men is writing on a poster board.",
        "C. One of the women is putting on a sweater.",
        "D. One of the women is reading from a notebook."
      ],
      "ans": 1,
      "ansLetter": "B",
      "question_type": "state",
      "trap_type": "bẫy đèn đỏ ngã tư (intersection red light)",
      "correct_reason": "Cây cầu vượt bằng bê tông bắc ngang qua xa lộ cao tốc nhiều làn xe.",
      "explanation_vi": "Đáp án đúng là (B). Dịch nghĩa các phương án:\n(A) Một trong những người đàn ông đang  hạ một số rèm cửa sổ xuống.\n(B) Một trong những người đàn ông đang  viết lên bảng áp phích.\n(C) Một trong những người phụ nữ đang  mặc áo len.\n(D) Một trong những người phụ nữ đang  đọc từ cuốn sổ tay.",
      "key_vocab": [
        {
          "word": "overpass",
          "ipa": "/ˈəʊ.və.pɑːs/",
          "meaning": "cầu vượt đường bộ"
        },
        {
          "word": "span",
          "ipa": "/spæn/",
          "meaning": "bắc qua, trải rộng qua"
        },
        {
          "word": "lane",
          "ipa": "/leɪn/",
          "meaning": "làn đường xe chạy"
        }
      ],
      "exam_tip": "Động từ 'span' (bắc ngang qua) rất thường đi kèm với danh từ 'bridge', 'overpass' hoặc 'arch'.",
      "audio_url": "/audio/listening/part1/p1_q29.mp3",
      "voice_source": "human_performer",
      "gender": "Female",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p1_q30",
      "part": 1,
      "topic": "Cảnh & bối cảnh",
      "subtopic": "Lối đi siêu thị",
      "difficulty": "A2",
      "accent": "AU",
      "speakers": [
        {
          "name": "William (AU)",
          "accent": "en-AU",
          "role": "Narrator"
        }
      ],
      "image": "assets/listening/part1/p1_sample_31_supermarket.webp",
      "alt_text": "A clean supermarket grocery aisle with shelves stocked with packaged food items",
      "audioScript": "(A) One of the cars is stopped at a  stop sign.   (B) Some tires are stacked against a  building.   (C) Some vehicles are being washed.  (D) A motorcycle is going through a  gate.",
      "transcript": "(A) One of the cars is stopped at a  stop sign.   (B) Some tires are stacked against a  building.   (C) Some vehicles are being washed.  (D) A motorcycle is going through a  gate.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. One of the cars is stopped at a stop sign.",
        "B. Some tires are stacked against a building.",
        "C. Some vehicles are being washed.",
        "D. A motorcycle is going through a gate."
      ],
      "ans": 1,
      "ansLetter": "B",
      "question_type": "state",
      "trap_type": "bẫy người đẩy xe đẩy hàng (pushing a shopping cart)",
      "correct_reason": "Các dãy kệ kim loại trong lối đi siêu thị chứa đầy các mặt hàng đóng gói ngay ngắn.",
      "explanation_vi": "Đáp án đúng là (B). Dịch nghĩa các phương án:\n(A) Một trong những chiếc xe hơi đang  dừng lại ở biển báo dừng.\n(B) Một số lốp xe được xếp chồng vào  tường của một tòa nhà.\n(C) Một số phương tiện đang được rửa.\n(D) Một chiếc xe máy đang đi qua cổng.",
      "key_vocab": [
        {
          "word": "be stocked with",
          "ipa": "/stɒkt wɪð/",
          "meaning": "chứa đầy, chất đầy hàng"
        },
        {
          "word": "packaged goods",
          "ipa": "/ˈpæk.ɪdʒd ɡʊdz/",
          "meaning": "hàng hóa đóng gói sẵn"
        },
        {
          "word": "scale",
          "ipa": "/skeɪl/",
          "meaning": "cái cân điện tử"
        }
      ],
      "exam_tip": "'Be stocked with' (được chất đầy hàng hóa) là cụm động từ miêu tả trạng thái siêu thị, cửa hàng tạp hóa thường xuyên ra thi.",
      "audio_url": "/audio/listening/part1/p1_q30.mp3",
      "voice_source": "human_performer",
      "gender": "Male",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p1_q31",
      "part": 1,
      "topic": "Người & vật",
      "subtopic": "Thu ngân & Khách hàng",
      "difficulty": "B1",
      "accent": "CA",
      "speakers": [
        {
          "name": "Clara (CA)",
          "accent": "en-CA",
          "role": "Narrator"
        }
      ],
      "image": "assets/listening/part1/p1_sample_04_interaction.webp",
      "alt_text": "A friendly female cashier at a modern supermarket checkout counter handing a brown paper grocery shopping bag to an adult male customer",
      "audioScript": "(A) A restaurant buffet is filled with food.  (B) Cups are sitting in a sink.  (C) A dining area is empty.  (D) Some candles have been lit.",
      "transcript": "(A) A restaurant buffet is filled with food.  (B) Cups are sitting in a sink.  (C) A dining area is empty.  (D) Some candles have been lit.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. A restaurant buffet is filled with food.",
        "B. Cups are sitting in a sink.",
        "C. A dining area is empty.",
        "D. Some candles have been lit."
      ],
      "ans": 2,
      "ansLetter": "C",
      "question_type": "interaction",
      "trap_type": "bẫy hành động nhập hàng / bốc hàng (loaded onto truck)",
      "correct_reason": "Thu ngân đang cầm túi giấy đựng hàng đưa cho khách hàng qua quầy thanh toán.",
      "explanation_vi": "Đáp án đúng là (C). Dịch nghĩa các phương án:\n(A) Quầy buffet của nhà hàng được bày  đầy thức ăn.\n(B) Các cốc đang được đặt trong bồn  rửa.\n(C) Khu vực ăn uống thì trống trơn.\n(D) Một vài cây nến đã được thắp sáng.",
      "key_vocab": [
        {
          "word": "cashier",
          "ipa": "/kæˈʃɪər/",
          "meaning": "nhân viên thu ngân"
        },
        {
          "word": "hand",
          "ipa": "/hænd/",
          "meaning": "trao tay, đưa tận tay cho ai"
        },
        {
          "word": "checkout counter",
          "ipa": "/ˈtʃek.aʊt ˌkaʊn.tər/",
          "meaning": "quầy thu ngân thanh toán"
        }
      ],
      "exam_tip": "Hành động 'handing sth to sb' (đưa cái gì cho ai) rất hay xuất hiện trong tương tác giữa nhân viên và khách hàng.",
      "audio_url": "/audio/listening/part1/p1_q31.mp3",
      "voice_source": "human_performer",
      "gender": "Female",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p1_q32",
      "part": 1,
      "topic": "Người & vật",
      "subtopic": "Tiếp viên hàng không phục vụ",
      "difficulty": "A2",
      "accent": "CA",
      "speakers": [
        {
          "name": "Liam (CA)",
          "accent": "en-CA",
          "role": "Narrator"
        }
      ],
      "image": "assets/listening/part1/p1_sample_32_flight_attendant.webp",
      "alt_text": "A flight attendant serving a drinking cup to a passenger in an airplane cabin",
      "audioScript": "(A) He’s facing a machine.  (B) He’s lifting up a machine.  (C) He’s wiping down a machine.  (D) He’s repairing a machine with a tool.",
      "transcript": "(A) He’s facing a machine.  (B) He’s lifting up a machine.  (C) He’s wiping down a machine.  (D) He’s repairing a machine with a tool.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. He’s facing a machine.",
        "B. He’s lifting up a machine.",
        "C. He’s wiping down a machine.",
        "D. He’s repairing a machine with a tool."
      ],
      "ans": 0,
      "ansLetter": "A",
      "question_type": "interaction",
      "trap_type": "bẫy cất hành lý lên khoang trên (stowing luggage in bin)",
      "correct_reason": "Tiếp viên hàng không đang cúi người trao cốc nước uống cho hành khách ngồi trên ghế.",
      "explanation_vi": "Đáp án đúng là (A). Dịch nghĩa các phương án:\n(A) Người đàn ông đang đứng đối diện  một cái máy.\n(B) Người đàn ông đang nâng một cái  máy lên.\n(C) Người đàn ông đang lau chùi một  cái máy.\n(D) Người đàn ông đang sửa chữa một  cái máy bằng dụng cụ.",
      "key_vocab": [
        {
          "word": "attendant",
          "ipa": "/əˈten.dənt/",
          "meaning": "tiếp viên, người phục vụ"
        },
        {
          "word": "stow",
          "ipa": "/stəʊ/",
          "meaning": "cất gọn gàng (hành lý)"
        },
        {
          "word": "overhead bin",
          "ipa": "/ˌəʊ.və.hed ˈbɪn/",
          "meaning": "khoang chứa đồ phía trên đầu"
        }
      ],
      "exam_tip": "'Stow' là từ vựng TOEIC đặc thù chỉ hành động xếp hành lý vào khoang phía trên ('stowing carry-on bags in the overhead compartment').",
      "audio_url": "/audio/listening/part1/p1_q32.mp3",
      "voice_source": "human_performer",
      "gender": "Male",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p1_q33",
      "part": 1,
      "topic": "Người & vật",
      "subtopic": "Bắt tay hợp tác",
      "difficulty": "A2",
      "accent": "US",
      "speakers": [
        {
          "name": "Jenny (US)",
          "accent": "en-US",
          "role": "Narrator"
        }
      ],
      "image": "assets/listening/part1/p1_sample_33_handshake.webp",
      "alt_text": "Two business associates shaking hands across a meeting conference table",
      "audioScript": "(A) A man is tying his shoe.  (B) A woman is looking through her purse.  (C) They’re boarding a bus.  (D) They’re walking past a bench.",
      "transcript": "(A) A man is tying his shoe.  (B) A woman is looking through her purse.  (C) They’re boarding a bus.  (D) They’re walking past a bench.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. A man is tying his shoe.",
        "B. A woman is looking through her purse.",
        "C. They’re boarding a bus.",
        "D. They’re walking past a bench."
      ],
      "ans": 3,
      "ansLetter": "D",
      "question_type": "interaction",
      "trap_type": "bẫy ký hợp đồng (signing a contract)",
      "correct_reason": "Hai đối tác kinh doanh đang bắt tay nhau qua mặt bàn hội nghị.",
      "explanation_vi": "Đáp án đúng là (D). Dịch nghĩa các phương án:\n(A) Một người đàn ông đang buộc dây  giày.\n(B) Một người phụ nữ đang lục túi xách  của mình.\n(C) Họ đang lên xe buýt.\n(D) Họ đang đi ngang qua một chiếc  ghế dài (ghế băng).",
      "key_vocab": [
        {
          "word": "shake hands",
          "ipa": "/ʃeɪk hændz/",
          "meaning": "bắt tay chào hỏi/hợp tác"
        },
        {
          "word": "business card",
          "ipa": "/ˈbɪz.nɪs kɑːd/",
          "meaning": "danh thiếp"
        },
        {
          "word": "briefcase",
          "ipa": "/ˈbriːf.keɪs/",
          "meaning": "cặp tài liệu công sở"
        }
      ],
      "exam_tip": "'Shaking hands' là một trong những hành động tương tác phổ biến nhất trong tranh đàm phán, phỏng vấn.",
      "audio_url": "/audio/listening/part1/p1_q33.mp3",
      "voice_source": "human_performer",
      "gender": "Female",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p1_q34",
      "part": 1,
      "topic": "Người & vật",
      "subtopic": "Nạp giấy máy in",
      "difficulty": "B1",
      "accent": "US",
      "speakers": [
        {
          "name": "Guy (US)",
          "accent": "en-US",
          "role": "Narrator"
        }
      ],
      "image": "assets/listening/part1/p1_sample_34_loading_paper.webp",
      "alt_text": "An office worker inserting a stack of paper into the open side paper tray of a photocopier",
      "audioScript": "(A) She’s organizing a workstation.  (B) She’s holding a water bottle.  (C) She’s removing a book from a shelf.  (D) She’s reaching for a pen.",
      "transcript": "(A) She’s organizing a workstation.  (B) She’s holding a water bottle.  (C) She’s removing a book from a shelf.  (D) She’s reaching for a pen.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. She’s organizing a workstation.",
        "B. She’s holding a water bottle.",
        "C. She’s removing a book from a shelf.",
        "D. She’s reaching for a pen."
      ],
      "ans": 1,
      "ansLetter": "B",
      "question_type": "interaction",
      "trap_type": "bẫy tháo lắp động cơ máy in (disassembling the motor)",
      "correct_reason": "Nhân viên cầm xấp giấy trắng đặt vào khay nạp giấy mở bên hông máy photocopy.",
      "explanation_vi": "Đáp án đúng là (B). Dịch nghĩa các phương án:\n(A) Cô ấy đang sắp xếp khu vực làm  việc.\n(B) Cô ấy đang cầm một chai nước.\n(C) Cô ấy đang lấy một cuốn sách khỏi  kệ.\n(D) Cô ấy đang với tay lấy một cây bút.",
      "key_vocab": [
        {
          "word": "load",
          "ipa": "/ləʊd/",
          "meaning": "nạp vào, tải vào (giấy, hành lý)"
        },
        {
          "word": "collate",
          "ipa": "/kəˈleɪt/",
          "meaning": "đối chiếu, sắp xếp trang in theo thứ tự"
        },
        {
          "word": "wastebasket",
          "ipa": "/ˈweɪstˌbɑː.skɪt/",
          "meaning": "thùng rác văn phòng"
        }
      ],
      "exam_tip": "'Loading' (nạp vào/chất lên) trái nghĩa với 'unloading' (dỡ ra/lấy ra). Hãy nghe kỹ tiền tố 'un-'.",
      "audio_url": "/audio/listening/part1/p1_q34.mp3",
      "voice_source": "human_performer",
      "gender": "Male",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p1_q35",
      "part": 1,
      "topic": "Người & vật",
      "subtopic": "Làm thủ tục nhận phòng",
      "difficulty": "A2",
      "accent": "UK",
      "speakers": [
        {
          "name": "Sonia (UK)",
          "accent": "en-GB",
          "role": "Narrator"
        }
      ],
      "image": "assets/listening/part1/p1_sample_35_checkin.webp",
      "alt_text": "A hotel guest handing a credit card to the front-desk clerk at check-in",
      "audioScript": "(A) A woman is lifting a suitcase onto a  counter.  (B) A woman is writing on a piece of paper.  (C) A woman is leaning against a glass door.  (D) A woman is talking to a worker at a desk.",
      "transcript": "(A) A woman is lifting a suitcase onto a  counter.  (B) A woman is writing on a piece of paper.  (C) A woman is leaning against a glass door.  (D) A woman is talking to a worker at a desk.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. A woman is lifting a suitcase onto a counter.",
        "B. A woman is writing on a piece of paper.",
        "C. A woman is leaning against a glass door.",
        "D. A woman is talking to a worker at a desk."
      ],
      "ans": 3,
      "ansLetter": "D",
      "question_type": "interaction",
      "trap_type": "bẫy cân hành lý (weighing baggage on scale)",
      "correct_reason": "Vị khách đưa chiếc thẻ cho nhân viên lễ tân khách sạn qua mặt bàn quầy.",
      "explanation_vi": "Đáp án đúng là (D). Dịch nghĩa các phương án:\n(A) Một người phụ nữ đang nhấc vali  lên quầy.\n(B) Một người phụ nữ đang viết trên  một tờ giấy.\n(C) Một người phụ nữ đang tựa vào  cửa kính.\n(D) Một người phụ nữ đang nói chuyện  với một nhân viên tại bàn làm việc.",
      "key_vocab": [
        {
          "word": "guest",
          "ipa": "/ɡest/",
          "meaning": "khách thuê phòng, khách mời"
        },
        {
          "word": "front-desk agent",
          "ipa": "/ˌfrʌnt ˈdesk ˈeɪ.dʒənt/",
          "meaning": "nhân viên quầy lễ tân"
        },
        {
          "word": "baggage scale",
          "ipa": "/ˈbæɡ.ɪdʒ skeɪl/",
          "meaning": "cân hành lý"
        }
      ],
      "exam_tip": "'Front desk', 'reception desk', 'service counter' đều chỉ quầy lễ tân phục vụ khách hàng.",
      "audio_url": "/audio/listening/part1/p1_q35.mp3",
      "voice_source": "human_performer",
      "gender": "Female",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p1_q36",
      "part": 1,
      "topic": "Người & vật",
      "subtopic": "Giao nhận bưu kiện",
      "difficulty": "A2",
      "accent": "UK",
      "speakers": [
        {
          "name": "Ryan (UK)",
          "accent": "en-GB",
          "role": "Narrator"
        }
      ],
      "image": "assets/listening/part1/p1_sample_36_courier.webp",
      "alt_text": "A delivery courier in uniform handing a cardboard package and clipboard to a receptionist",
      "audioScript": "(A) Some paintings have been hung above a  sofa.  (B) Some wooden chairs are stacked in a  corner.",
      "transcript": "(A) Some paintings have been hung above a  sofa.  (B) Some wooden chairs are stacked in a  corner.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. Some paintings have been hung above a sofa.",
        "B. Some wooden chairs are stacked in a corner.",
        "C. There are lamps lighting some seating areas.",
        "D. There are curtains framing a doorway."
      ],
      "ans": 2,
      "ansLetter": "C",
      "question_type": "interaction",
      "trap_type": "bẫy rạch hộp bằng dao (opening with a utility knife)",
      "correct_reason": "Người giao hàng mặc đồng phục đang trao gói bưu phẩm cho nữ nhân viên văn phòng.",
      "explanation_vi": "Đáp án đúng là (C). Dịch nghĩa các phương án:\n(A) Một số bức tranh đã được treo phía  trên ghế sofa.\n(B) Một số ghế gỗ được xếp chồng ở  góc phòng.  1                         ETS 2026 LISTENING TEST 6\n(C) There are lamps lighting some seating  areas.\n(D) There are curtains framing a doorway.\n(C) Có những chiếc đèn đang chiếu  sáng một số khu vực ghế ngồi.\n(D) Có rèm cửa bao quanh khung cửa  ra vào.",
      "key_vocab": [
        {
          "word": "courier",
          "ipa": "/ˈkʊr.i.ər/",
          "meaning": "người chuyển phát nhanh, người giao hàng"
        },
        {
          "word": "freight",
          "ipa": "/freɪt/",
          "meaning": "hàng hóa chuyên chở"
        },
        {
          "word": "clipboard",
          "ipa": "/ˈklɪp.bɔːd/",
          "meaning": "bảng kẹp tài liệu"
        }
      ],
      "exam_tip": "'Courier' (/ˈkʊr.i.ər/) hoặc 'delivery driver' là từ vựng quen thuộc mô tả nhân vật giao nhận bưu phẩm.",
      "audio_url": "/audio/listening/part1/p1_q36.mp3",
      "voice_source": "human_performer",
      "gender": "Male",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p1_q37",
      "part": 1,
      "topic": "Người & vật",
      "subtopic": "Thử kính mắt tại cửa hàng",
      "difficulty": "B1",
      "accent": "AU",
      "speakers": [
        {
          "name": "Natasha (AU)",
          "accent": "en-AU",
          "role": "Narrator"
        }
      ],
      "image": "assets/listening/part1/p1_sample_37_optician.webp",
      "alt_text": "A customer trying on a pair of eyeglasses in front of a mirror with an optician standing nearby",
      "audioScript": "(A) She’s holding a water bottle.   (B) She’s looking at a newspaper.   (C) She’s reaching for a book.  (D) She’s standing next to a copier.",
      "transcript": "(A) She’s holding a water bottle.   (B) She’s looking at a newspaper.   (C) She’s reaching for a book.  (D) She’s standing next to a copier.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. She’s holding a water bottle.",
        "B. She’s looking at a newspaper.",
        "C. She’s reaching for a book.",
        "D. She’s standing next to a copier."
      ],
      "ans": 1,
      "ansLetter": "B",
      "question_type": "interaction",
      "trap_type": "bẫy đo thị lực bằng máy (performing an eye exam)",
      "correct_reason": "Khách hàng đeo thử gọng kính và nhìn vào gương nhỏ để ngắm.",
      "explanation_vi": "Đáp án đúng là (B). Dịch nghĩa các phương án:\n(A) Cô ấy đang cầm một chai nước.\n(B) Cô ấy đang nhìn một tờ báo.\n(C) Cô ấy đang với tay lấy một cuốn sách.\n(D) Cô ấy đang đứng cạnh một máy  photocopy.",
      "key_vocab": [
        {
          "word": "try on",
          "ipa": "/traɪ ɒn/",
          "meaning": "thử (quần áo, kính, giày dép)"
        },
        {
          "word": "eyewear",
          "ipa": "/ˈaɪ.weər/",
          "meaning": "kính mắt thời trang/cận thị"
        },
        {
          "word": "optician",
          "ipa": "/ɒpˈtɪʃ.ən/",
          "meaning": "chuyên viên nhãn khoa, người bán kính"
        }
      ],
      "exam_tip": "'Eyewear' là từ vựng chỉ chung cho kính mắt (glasses/spectacles/sunglasses).",
      "audio_url": "/audio/listening/part1/p1_q37.mp3",
      "voice_source": "human_performer",
      "gender": "Female",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p1_q38",
      "part": 1,
      "topic": "Người & vật",
      "subtopic": "Nghiên cứu trong phòng thí nghiệm",
      "difficulty": "B2",
      "accent": "AU",
      "speakers": [
        {
          "name": "William (AU)",
          "accent": "en-AU",
          "role": "Narrator"
        }
      ],
      "image": "assets/listening/part1/p1_sample_38_lab.webp",
      "alt_text": "Two researchers wearing protective lab coats examining a liquid flask together in a laboratory",
      "audioScript": "(A) A tire is leaning against a car.   (B) A chain has been left on the ground.   (C) A car is backing out of a garage.   (D) A box of tools has been set on top of a  car.",
      "transcript": "(A) A tire is leaning against a car.   (B) A chain has been left on the ground.   (C) A car is backing out of a garage.   (D) A box of tools has been set on top of a  car.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. A tire is leaning against a car.",
        "B. A chain has been left on the ground.",
        "C. A car is backing out of a garage.",
        "D. A box of tools has been set on top of a car."
      ],
      "ans": 0,
      "ansLetter": "A",
      "question_type": "interaction",
      "trap_type": "bẫy gõ ghi chú vào máy tính (typing notes on computer)",
      "correct_reason": "Hai nhà nghiên cứu mặc áo blouse trắng cùng quan sát bình chứa dung dịch thủy tinh.",
      "explanation_vi": "Đáp án đúng là (A). Dịch nghĩa các phương án:\n(A) Một chiếc lốp xe đang tựa vào ô tô.\n(B) Một sợi dây xích đã được để lại trên mặt  đất.\n(C) Một chiếc ô tô đang lùi ra khỏi gara.\n(D) Một hộp dụng cụ đã được đặt trên nóc ô  tô.",
      "key_vocab": [
        {
          "word": "flask",
          "ipa": "/flɑːsk/",
          "meaning": "bình tam giác thủy tinh thí nghiệm"
        },
        {
          "word": "beaker",
          "ipa": "/ˈbiː.kər/",
          "meaning": "cốc đong thủy tinh có mỏ"
        },
        {
          "word": "sterilization",
          "ipa": "/ˌster.ə.laɪˈzeɪ.ʃən/",
          "meaning": "khử trùng, tiệt trùng"
        }
      ],
      "exam_tip": "Tranh phòng thí nghiệm ETS thường xoay quanh các động từ 'inspecting', 'adjusting equipment' hoặc 'examining a sample'.",
      "audio_url": "/audio/listening/part1/p1_q38.mp3",
      "voice_source": "human_performer",
      "gender": "Male",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p1_q39",
      "part": 1,
      "topic": "Người & vật",
      "subtopic": "Tư vấn mua đồng hồ",
      "difficulty": "B1",
      "accent": "CA",
      "speakers": [
        {
          "name": "Clara (CA)",
          "accent": "en-CA",
          "role": "Narrator"
        }
      ],
      "image": "assets/listening/part1/p1_sample_39_watch_display.webp",
      "alt_text": "A jewelry sales associate holding a velvet display tray showing a luxury wristwatch to a shopper",
      "audioScript": "(A) He’s pushing a cart toward a doorway.   (B) He’s spraying cleaning liquid onto a  glass door.   (C) He’s mopping up a tiled floor.  (D) He’s setting up a bulletin board.",
      "transcript": "(A) He’s pushing a cart toward a doorway.   (B) He’s spraying cleaning liquid onto a  glass door.   (C) He’s mopping up a tiled floor.  (D) He’s setting up a bulletin board.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. He’s pushing a cart toward a doorway.",
        "B. He’s spraying cleaning liquid onto a glass door.",
        "C. He’s mopping up a tiled floor.",
        "D. He’s setting up a bulletin board."
      ],
      "ans": 0,
      "ansLetter": "A",
      "question_type": "interaction",
      "trap_type": "bẫy sửa quai đồng hồ (repairing watch strap)",
      "correct_reason": "Nhân viên bán hàng hai tay cầm khay nhung giới thiệu chiếc đồng hồ đeo tay cho khách.",
      "explanation_vi": "Đáp án đúng là (A). Dịch nghĩa các phương án:\n(A) Anh ấy đang đẩy một chiếc xe đẩy về  phía cửa ra vào.\n(B) Anh ấy đang xịt nước tẩy rửa lên cửa  kính.\n(C) Anh ấy đang lau sàn lát gạch.\n(D) Anh ấy đang lắp đặt một bảng thông  báo.",
      "key_vocab": [
        {
          "word": "salesperson",
          "ipa": "/ˈseɪlzˌpɜː.sən/",
          "meaning": "nhân viên bán hàng"
        },
        {
          "word": "display tray",
          "ipa": "/dɪˈspleɪ treɪ/",
          "meaning": "khay nhung trưng bày trang sức"
        },
        {
          "word": "strap",
          "ipa": "/stræp/",
          "meaning": "quai đeo (đồng hồ, túi xách)"
        }
      ],
      "exam_tip": "'Presenting' trong ngữ cảnh bán hàng có nghĩa là giới thiệu/đưa ra cho khách xem ('presenting merchandise to a buyer').",
      "audio_url": "/audio/listening/part1/p1_q39.mp3",
      "voice_source": "human_performer",
      "gender": "Female",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p1_q40",
      "part": 1,
      "topic": "Người & vật",
      "subtopic": "Bàn giao chìa khóa thuê xe",
      "difficulty": "A2",
      "accent": "CA",
      "speakers": [
        {
          "name": "Liam (CA)",
          "accent": "en-CA",
          "role": "Narrator"
        }
      ],
      "image": "assets/listening/part1/p1_sample_40_car_rental.webp",
      "alt_text": "A car rental agent handing automobile keys over the service counter to a customer",
      "audioScript": "(A) The woman is walking across the  street.   (B) The woman is repairing a bicycle.   (C) The woman is wearing a helmet.   (D) The woman is getting into a vehicle.",
      "transcript": "(A) The woman is walking across the  street.   (B) The woman is repairing a bicycle.   (C) The woman is wearing a helmet.   (D) The woman is getting into a vehicle.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. The woman is walking across the street.",
        "B. The woman is repairing a bicycle.",
        "C. The woman is wearing a helmet.",
        "D. The woman is getting into a vehicle."
      ],
      "ans": 2,
      "ansLetter": "C",
      "question_type": "interaction",
      "trap_type": "bẫy kiểm tra thân xe bên ngoài (inspecting the exterior)",
      "correct_reason": "Nhân viên dịch vụ đang đưa chùm chìa khóa qua quầy cho khách hàng.",
      "explanation_vi": "Đáp án đúng là (C). Dịch nghĩa các phương án:\n(A) Người phụ nữ đang đi bộ băng qua  đường.\n(B) Người phụ nữ đang sửa xe đạp.\n(C) Người phụ nữ đang đội mũ bảo hiểm.\n(D) Người phụ nữ đang bước vào một  phương tiện giao thông.",
      "key_vocab": [
        {
          "word": "hand over",
          "ipa": "/hænd ˈəʊ.vər/",
          "meaning": "trao tay, bàn giao"
        },
        {
          "word": "service desk",
          "ipa": "/ˈsɜː.vɪs desk/",
          "meaning": "bàn quầy làm thủ tục dịch vụ"
        },
        {
          "word": "unattended",
          "ipa": "/ˌʌn.əˈten.dɪd/",
          "meaning": "không có người trông coi/phục vụ"
        }
      ],
      "exam_tip": "'Unattended' (không có người trông coi) là tính từ bẫy cực kỳ phổ biến trong đề thi cho cả tranh tả người và tranh tả vật.",
      "audio_url": "/audio/listening/part1/p1_q40.mp3",
      "voice_source": "human_performer",
      "gender": "Male",
      "recording_type": "human_recording",
      "human_recorded": true
    }
  ],
  "part2": [
    {
      "id": "p2_q01",
      "part": 2,
      "topic": "Lịch họp & Thời gian",
      "difficulty": "A2",
      "accent": "US",
      "q": "Where is the conference being  held?",
      "audioScript": "Where is the conference being  held? A. A three-day vacation. B. At the Riverview Hotel. C. In the supply cabinet.",
      "transcript": "Where is the conference being  held? A. A three-day vacation. B. At the Riverview Hotel. C. In the supply cabinet.",
      "options": [
        "A. A three-day vacation.",
        "B. At the Riverview Hotel.",
        "C. In the supply cabinet."
      ],
      "ans": 1,
      "ansLetter": "B",
      "question_type": "when",
      "trap_type": "bẫy trả lời cho Where và bẫy đồng âm 'meeting/met'",
      "correct_reason": "Câu hỏi bắt đầu bằng 'When' (Khi nào) cần câu trả lời chỉ mốc thời gian: 'Next Tuesday at 10:00 A.M.'",
      "explanation_vi": "Đáp án đúng là (B).\nCâu hỏi: Hội nghị được tổ chức ở đâu?\n(A) Một kỳ nghỉ ba ngày.\n(B) Tại khách sạn Riverview.\n(C) Trong tủ vật tư.",
      "key_vocab": [
        {
          "word": "take place",
          "ipa": "/teɪk pleɪs/",
          "meaning": "diễn ra, tổ chức"
        }
      ],
      "exam_tip": "Câu hỏi Wh- tuyệt đối không bao giờ trả lời bằng Yes hoặc No.",
      "audio_url": "/audio/listening/part2/p2_q01.mp3",
      "voice_source": "human_performer",
      "gender": "Female",
      "speakers": [
        {
          "name": "Jenny (US)",
          "accent": "en-US",
          "role": "Narrator"
        }
      ],
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p2_q02",
      "part": 2,
      "topic": "Vị trí đồ vật văn phòng",
      "difficulty": "A2",
      "accent": "US",
      "q": "When does the warehouse  manager arrive?",
      "audioScript": "When does the warehouse  manager arrive? A. Sure, no problem. B. About twelve shipping boxes. C. Not until this afternoon.",
      "transcript": "When does the warehouse  manager arrive? A. Sure, no problem. B. About twelve shipping boxes. C. Not until this afternoon.",
      "options": [
        "A. Sure, no problem.",
        "B. About twelve shipping boxes.",
        "C. Not until this afternoon."
      ],
      "ans": 2,
      "ansLetter": "C",
      "question_type": "where",
      "trap_type": "bẫy lặp lại từ 'revised' và bẫy thời gian 'Friday'",
      "correct_reason": "Từ để hỏi 'Where' yêu cầu câu trả lời chỉ nơi chốn/vị trí: 'On the shelf in the copy room'.",
      "explanation_vi": "Đáp án đúng là (C).\nCâu hỏi: Khi nào quản lý kho hàng đến?\n(A) Chắc chắn rồi, không vấn đề gì.\n(B) Khoảng 12 thùng hàng.\n(C) Phải đến chiều nay.  2",
      "key_vocab": [
        {
          "word": "handbook",
          "ipa": "/ˈhændbʊk/",
          "meaning": "sổ tay hướng dẫn"
        }
      ],
      "exam_tip": "Đề thi ETS thường gài bẫy lặp lại chính xác động từ của câu hỏi trong đáp án sai.",
      "audio_url": "/audio/listening/part2/p2_q02.mp3",
      "voice_source": "human_performer",
      "gender": "Male",
      "speakers": [
        {
          "name": "Guy (US)",
          "accent": "en-US",
          "role": "Narrator"
        }
      ],
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p2_q03",
      "part": 2,
      "topic": "Lý do & Nguyên nhân",
      "difficulty": "B1",
      "accent": "UK",
      "q": "There's a nice park nearby, right?",
      "audioScript": "There's a nice park nearby, right? A. Did you order paper for the  copier? B. Yes-it's next to Greendale  Lake. C. They're in the parking garage.",
      "transcript": "There's a nice park nearby, right? A. Did you order paper for the  copier? B. Yes-it's next to Greendale  Lake. C. They're in the parking garage.",
      "options": [
        "A. Did you order paper for the copier?",
        "B. Yes-it's next to Greendale Lake.",
        "C. They're in the parking garage."
      ],
      "ans": 1,
      "ansLetter": "B",
      "question_type": "why",
      "trap_type": "bẫy đồng âm 'postponed - post' và 'presentation - present'",
      "correct_reason": "'Why' hỏi lý do trì hoãn, đáp án giải thích 'Because the projector was being repaired'.",
      "explanation_vi": "Đáp án đúng là (B).\nCâu hỏi: Có một công viên đẹp ở gần đây,  đúng không?\n(A) Bạn đã đặt giấy cho máy  photocopy chưa?\n(B) Đúng vậy - nó nằm cạnh hồ  Greendale.\n(C) Họ đang ở trong nhà để xe.",
      "key_vocab": [
        {
          "word": "postpone",
          "ipa": "/pəʊstˈpəʊn/",
          "meaning": "hoãn lại, dời lịch"
        }
      ],
      "exam_tip": "Cảnh giác với các từ phát âm na ná một phần của từ khóa chính trong câu hỏi.",
      "audio_url": "/audio/listening/part2/p2_q03.mp3",
      "voice_source": "human_performer",
      "gender": "Female",
      "speakers": [
        {
          "name": "Sonia (UK)",
          "accent": "en-GB",
          "role": "Narrator"
        }
      ],
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p2_q04",
      "part": 2,
      "topic": "Nhân sự & Phụ trách",
      "difficulty": "A2",
      "accent": "UK",
      "q": "Who sent the meeting minutes to  the accounting department?",
      "audioScript": "Who sent the meeting minutes to  the accounting department? A. Our office assistant. B. They have a savings account. C. Cash and credit cards.",
      "transcript": "Who sent the meeting minutes to  the accounting department? A. Our office assistant. B. They have a savings account. C. Cash and credit cards.",
      "options": [
        "A. Our office assistant.",
        "B. They have a savings account.",
        "C. Cash and credit cards."
      ],
      "ans": 0,
      "ansLetter": "A",
      "question_type": "who",
      "trap_type": "bẫy thời gian và bẫy lặp từ 'retired'",
      "correct_reason": "Câu hỏi 'Who' cần người chịu trách nhiệm: 'Sandra from Human Resources'.",
      "explanation_vi": "Đáp án đúng là (A).\nCâu hỏi: Ai đã gửi biên bản cuộc họp cho bộ  phận kế toán?\n(A) Trợ lý văn phòng của chúng tôi.\n(B) Họ có một tài khoản tiết kiệm.\n(C) Tiền mặt và thẻ tín dụng.",
      "key_vocab": [
        {
          "word": "be in charge of",
          "ipa": "/biː ɪn tʃɑːdʒ ɒv/",
          "meaning": "chịu trách nhiệm, phụ trách"
        }
      ],
      "exam_tip": "'Who' thường được trả lời bằng Tên riêng, Chức danh hoặc Tên phòng ban.",
      "audio_url": "/audio/listening/part2/p2_q04.mp3",
      "voice_source": "human_performer",
      "gender": "Male",
      "speakers": [
        {
          "name": "Ryan (UK)",
          "accent": "en-GB",
          "role": "Narrator"
        }
      ],
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p2_q05",
      "part": 2,
      "topic": "Lựa chọn phương tiện & Cách thức",
      "difficulty": "B1",
      "accent": "AU",
      "q": "I'd like to know what you think of  our new finance analyst.",
      "audioScript": "I'd like to know what you think of  our new finance analyst. A. I've prepared the decorations  for tomorrow. B. He seems very competent. C. It's finally stopped raining.",
      "transcript": "I'd like to know what you think of  our new finance analyst. A. I've prepared the decorations  for tomorrow. B. He seems very competent. C. It's finally stopped raining.",
      "options": [
        "A. I've prepared the decorations for tomorrow.",
        "B. He seems very competent.",
        "C. It's finally stopped raining."
      ],
      "ans": 1,
      "ansLetter": "B",
      "question_type": "how",
      "trap_type": "bẫy trả lời thời lượng 'How long' và mục đích 'Why'",
      "correct_reason": "'How will... travel' hỏi phương tiện đi lại -> 'By rented passenger van' (Bằng xe van chở khách thuê).",
      "explanation_vi": "Đáp án đúng là (B).\nCâu hỏi: Tôi muốn biết bạn nghĩ gì về nhà phân  tích tài chính mới.\n(A) Tôi đã chuẩn bị đồ trang trí cho  ngày mai.\n(B) Anh ấy có vẻ rất có năng lực.\n(C) Cuối cùng trời cũng tạnh mưa.",
      "key_vocab": [
        {
          "word": "inspection team",
          "ipa": "/ɪnˈspɛkʃən tiːm/",
          "meaning": "đội thanh tra"
        }
      ],
      "exam_tip": "'How + travel/get to' gần như luôn đi kèm câu trả lời chỉ phương tiện (by car, by train, take a taxi).",
      "audio_url": "/audio/listening/part2/p2_q05.mp3",
      "voice_source": "human_performer",
      "gender": "Female",
      "speakers": [
        {
          "name": "Natasha (AU)",
          "accent": "en-AU",
          "role": "Narrator"
        }
      ],
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p2_q06",
      "part": 2,
      "topic": "Ý kiến & Đánh giá",
      "difficulty": "B1",
      "accent": "AU",
      "q": "Let's go on the company retreat.",
      "audioScript": "Let's go on the company retreat. A. Oh, did he? B. Yes, that's a good idea. C. He tried to solve that problem.",
      "transcript": "Let's go on the company retreat. A. Oh, did he? B. Yes, that's a good idea. C. He tried to solve that problem.",
      "options": [
        "A. Oh, did he?",
        "B. Yes, that's a good idea.",
        "C. He tried to solve that problem."
      ],
      "ans": 1,
      "ansLetter": "B",
      "question_type": "opinion",
      "trap_type": "bẫy Yes/No cho câu hỏi Wh-",
      "correct_reason": "'What do you think of...' hỏi ý kiến/nhận xét cá nhân -> 'It sounds very catchy and modern' (Nghe rất bắt tai và hiện đại).",
      "explanation_vi": "Đáp án đúng là (B).\nCâu hỏi: Chúng ta hãy đi dã ngoại công ty đi.\n(A) Ồ, anh ấy đã làm vậy sao?\n(B) Vâng, đó là một ý kiến hay.\n(C) Anh ấy đã cố gắng giải quyết vấn  đề đó.",
      "key_vocab": [
        {
          "word": "catchy",
          "ipa": "/ˈkætʃi/",
          "meaning": "bắt tai, dễ nhớ"
        }
      ],
      "exam_tip": "Hỏi nhận xét thường trả lời bằng các tính từ đánh giá hoặc cụm 'I find it...'.",
      "audio_url": "/audio/listening/part2/p2_q06.mp3",
      "voice_source": "human_performer",
      "gender": "Male",
      "speakers": [
        {
          "name": "William (AU)",
          "accent": "en-AU",
          "role": "Narrator"
        }
      ],
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p2_q07",
      "part": 2,
      "topic": "Lựa chọn phương án",
      "difficulty": "B1",
      "accent": "CA",
      "q": "What time can I pick up my  glasses?",
      "audioScript": "What time can I pick up my  glasses? A. No, it's not very heavy. B. About twenty meters. C. We close at six o'clock.",
      "transcript": "What time can I pick up my  glasses? A. No, it's not very heavy. B. About twenty meters. C. We close at six o'clock.",
      "options": [
        "A. No, it's not very heavy.",
        "B. About twenty meters.",
        "C. We close at six o'clock."
      ],
      "ans": 2,
      "ansLetter": "C",
      "question_type": "choice",
      "trap_type": "bẫy trả lời Yes/No cho câu hỏi lựa chọn 'or' và đáp án gián tiếp",
      "correct_reason": "Đáp án gián tiếp loại trừ một vế: 'The cafeteria is closed for maintenance today' ngụ ý bắt buộc phải chọn vế đặt món từ bistro.",
      "explanation_vi": "Đáp án đúng là (C).\nCâu hỏi: Mấy giờ tôi có thể lấy kính của mình?\n(A) Không, nó không nặng lắm.\n(B) Khoảng 20 mét.\n(C) Chúng tôi đóng cửa lúc 6 giờ.  3",
      "key_vocab": [
        {
          "word": "cafeteria",
          "ipa": "/ˌkæfəˈtɪəriə/",
          "meaning": "quán ăn tự phục vụ"
        }
      ],
      "exam_tip": "Câu hỏi 'or' ngày nay ETS rất chuộng đáp án gián tiếp giải thích lý do loại trừ một trong hai lựa chọn.",
      "audio_url": "/audio/listening/part2/p2_q07.mp3",
      "voice_source": "human_performer",
      "gender": "Female",
      "speakers": [
        {
          "name": "Clara (CA)",
          "accent": "en-CA",
          "role": "Narrator"
        }
      ],
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p2_q08",
      "part": 2,
      "topic": "Đề nghị & Lời mời",
      "difficulty": "A2",
      "accent": "CA",
      "q": "The sales team knows how to use  the tracking software, don't they?",
      "audioScript": "The sales team knows how to use  the tracking software, don't they? A. It's on the lower shelf. B. A twelve-thirty departure. C. I haven't seen them using it  yet.",
      "transcript": "The sales team knows how to use  the tracking software, don't they? A. It's on the lower shelf. B. A twelve-thirty departure. C. I haven't seen them using it  yet.",
      "options": [
        "A. It's on the lower shelf.",
        "B. A twelve-thirty departure.",
        "C. I haven't seen them using it yet."
      ],
      "ans": 2,
      "ansLetter": "C",
      "question_type": "offer",
      "trap_type": "bẫy lặp lại từ 'press' và từ 'read'",
      "correct_reason": "Lời đề nghị giúp đỡ 'Would you like me to...' được đón nhận nồng nhiệt bằng 'That would be a huge help, thanks!'.",
      "explanation_vi": "Đáp án đúng là (C).\nCâu hỏi: Nhóm bán hàng biết cách sử dụng  phần mềm theo dõi, đúng không?\n(A) Nó ở ngăn dưới.\n(B) Chuyến khởi hành lúc 12:30.\n(C) Tôi vẫn chưa thấy họ sử dụng nó.",
      "key_vocab": [
        {
          "word": "proofread",
          "ipa": "/ˈpruːfriːd/",
          "meaning": "đọc và sửa lỗi bản in/văn bản"
        },
        {
          "word": "press release",
          "ipa": "/ˈprɛs rɪˌliːs/",
          "meaning": "thông cáo báo chí"
        }
      ],
      "exam_tip": "Lời đề nghị giúp đỡ thường được đáp lại bằng 'That would be great/helpful' hoặc 'No thanks, I can manage'.",
      "audio_url": "/audio/listening/part2/p2_q08.mp3",
      "voice_source": "human_performer",
      "gender": "Male",
      "speakers": [
        {
          "name": "Liam (CA)",
          "accent": "en-CA",
          "role": "Narrator"
        }
      ],
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p2_q09",
      "part": 2,
      "topic": "Thông báo thiết bị & Giải pháp",
      "difficulty": "B1",
      "accent": "US",
      "q": "Are you going to the hardware  store on Mill Street?",
      "audioScript": "Are you going to the hardware  store on Mill Street? A. That store hasn't opened yet. B. The blue package you sent  me. C. Some nails and a hammer.",
      "transcript": "Are you going to the hardware  store on Mill Street? A. That store hasn't opened yet. B. The blue package you sent  me. C. Some nails and a hammer.",
      "options": [
        "A. That store hasn't opened yet.",
        "B. The blue package you sent me.",
        "C. Some nails and a hammer."
      ],
      "ans": 0,
      "ansLetter": "A",
      "question_type": "statement",
      "trap_type": "bẫy đồng âm 'third' và từ gây nhiễu 'print'",
      "correct_reason": "Câu trần thuật thông báo máy in hết giấy được phản hồi bằng hành động giải quyết sự cố ngay lập tức.",
      "explanation_vi": "Đáp án đúng là (A).\nCâu hỏi: Bạn có định đến cửa hàng ngũ kim  trên phố Mill không?\n(A) Cửa hàng đó vẫn chưa mở cửa.\n(B) Gói hàng màu xanh bạn gửi cho  tôi.\n(C) Một vài chiếc đinh và một cái búa.",
      "key_vocab": [
        {
          "word": "supply room",
          "ipa": "/səˈplaɪ ruːm/",
          "meaning": "kho chứa văn phòng phẩm/vật tư"
        }
      ],
      "exam_tip": "Với câu trần thuật nêu trục trặc, người đáp lại thường đề xuất phương án khắc phục.",
      "audio_url": "/audio/listening/part2/p2_q09.mp3",
      "voice_source": "human_performer",
      "gender": "Female",
      "speakers": [
        {
          "name": "Jenny (US)",
          "accent": "en-US",
          "role": "Narrator"
        }
      ],
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p2_q10",
      "part": 2,
      "topic": "Câu hỏi đuôi xác nhận",
      "difficulty": "B1",
      "accent": "US",
      "q": "Would you be able to write the  introduction for the workshop?",
      "audioScript": "Would you be able to write the  introduction for the workshop? A. That was a great book. B. OK, I'd be happy to. C. He doesn't have any more.",
      "transcript": "Would you be able to write the  introduction for the workshop? A. That was a great book. B. OK, I'd be happy to. C. He doesn't have any more.",
      "options": [
        "A. That was a great book.",
        "B. OK, I'd be happy to.",
        "C. He doesn't have any more."
      ],
      "ans": 1,
      "ansLetter": "B",
      "question_type": "tag_question",
      "trap_type": "bẫy lặp lại từ 'travel' và 'online'",
      "correct_reason": "Câu hỏi đuôi xác nhận hành động nộp đơn -> 'Yes, earlier this morning' (Vâng, lúc sáng sớm nay).",
      "explanation_vi": "Đáp án đúng là (B).\nCâu hỏi: Bạn có thể viết lời giới thiệu cho hội  thảo được không?\n(A) Đó là một cuốn sách tuyệt vời.\n(B) Được chứ, tôi rất sẵn lòng.\n(C) Anh ấy không còn cái nào nữa.",
      "key_vocab": [
        {
          "word": "reimbursement",
          "ipa": "/ˌriːɪmˈbɜːsmənt/",
          "meaning": "khoản hoàn tiền/thanh toán lại chi phí"
        }
      ],
      "exam_tip": "Câu hỏi đuôi kiểm tra sự thật đã xảy ra hay chưa, câu trả lời thường đi kèm thời điểm xác thực.",
      "audio_url": "/audio/listening/part2/p2_q10.mp3",
      "voice_source": "human_performer",
      "gender": "Male",
      "speakers": [
        {
          "name": "Guy (US)",
          "accent": "en-US",
          "role": "Narrator"
        }
      ],
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p2_q11",
      "part": 2,
      "topic": "Số lượng & Quy mô",
      "difficulty": "B1",
      "accent": "UK",
      "q": "I picked up some flowers for  Tunji's retirement party.",
      "audioScript": "I picked up some flowers for  Tunji's retirement party. A. No, pick any day. B. That was thoughtful. C. A delivery driver.",
      "transcript": "I picked up some flowers for  Tunji's retirement party. A. No, pick any day. B. That was thoughtful. C. A delivery driver.",
      "options": [
        "A. No, pick any day.",
        "B. That was thoughtful.",
        "C. A delivery driver."
      ],
      "ans": 1,
      "ansLetter": "B",
      "question_type": "how_many",
      "trap_type": "đáp án gián tiếp qua số lượng người tham gia",
      "correct_reason": "'How many copies' hỏi số bản in -> cung cấp số học viên 'twelve participants' ngụ ý in 12 bản.",
      "explanation_vi": "Đáp án đúng là (B).\nCâu hỏi: Tôi đã mua một ít hoa cho tiệc nghỉ  hưu của Tunji.\n(A) Không, hãy chọn bất kỳ ngày nào.\n(B) Thật là chu đáo.\n(C) Một tài xế giao hàng.",
      "key_vocab": [
        {
          "word": "syllabus",
          "ipa": "/ˈsɪləbəs/",
          "meaning": "đề cương môn học/giáo trình"
        }
      ],
      "exam_tip": "Hỏi 'how many' không nhất thiết phải nói thẳng số bản, mà có thể nói gián tiếp số người nhận.",
      "audio_url": "/audio/listening/part2/p2_q11.mp3",
      "voice_source": "human_performer",
      "gender": "Female",
      "speakers": [
        {
          "name": "Sonia (UK)",
          "accent": "en-GB",
          "role": "Narrator"
        }
      ],
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p2_q12",
      "part": 2,
      "topic": "Câu hỏi phủ định",
      "difficulty": "B2",
      "accent": "UK",
      "q": "Which meeting room did you tell  the interns to go to?",
      "audioScript": "Which meeting room did you tell  the interns to go to? A. The Jefferson Room. B. The meeting was fun, thanks. C. Yes, it's a conference call.",
      "transcript": "Which meeting room did you tell  the interns to go to? A. The Jefferson Room. B. The meeting was fun, thanks. C. Yes, it's a conference call.",
      "options": [
        "A. The Jefferson Room.",
        "B. The meeting was fun, thanks.",
        "C. Yes, it's a conference call."
      ],
      "ans": 0,
      "ansLetter": "A",
      "question_type": "negative_question",
      "trap_type": "bẫy trả lời No lạc đề và bẫy lặp lại từ 'copies'",
      "correct_reason": "'Isn't the warranty still valid?' xác nhận bảo hành còn hạn không -> 'Yes, it expires at the end of next month'.",
      "explanation_vi": "Đáp án đúng là (A).\nCâu hỏi: Bạn đã bảo các thực tập sinh đi đến  phòng họp nào?\n(A) Phòng Jefferson.\n(B) Cuộc họp rất vui, cảm ơn.\n(C) Vâng, đó là một cuộc họp qua điện  thoại.",
      "key_vocab": [
        {
          "word": "warranty",
          "ipa": "/ˈwɒrənti/",
          "meaning": "phiếu bảo hành/thời hạn bảo hành"
        },
        {
          "word": "valid",
          "ipa": "/ˈvælɪd/",
          "meaning": "còn hiệu lực, hợp lệ"
        }
      ],
      "exam_tip": "Quy tắc câu hỏi phủ định tiếng Anh: Cứ sự thật là CÒN thì nói YES, HẾT thì nói NO.",
      "audio_url": "/audio/listening/part2/p2_q12.mp3",
      "voice_source": "human_performer",
      "gender": "Male",
      "speakers": [
        {
          "name": "Ryan (UK)",
          "accent": "en-GB",
          "role": "Narrator"
        }
      ],
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p2_q13",
      "part": 2,
      "topic": "Địa điểm sự kiện",
      "difficulty": "A2",
      "accent": "AU",
      "q": "Is your dental appointment next  Tuesday?",
      "audioScript": "Is your dental appointment next  Tuesday? A. You can borrow mine. B. I'll have to check my calendar. C. Yes, it was a good meeting.",
      "transcript": "Is your dental appointment next  Tuesday? A. You can borrow mine. B. I'll have to check my calendar. C. Yes, it was a good meeting.",
      "options": [
        "A. You can borrow mine.",
        "B. I'll have to check my calendar.",
        "C. Yes, it was a good meeting."
      ],
      "ans": 1,
      "ansLetter": "B",
      "question_type": "where",
      "trap_type": "bẫy thời gian 'At two o'clock' và đồng âm 'luncheon/lunch'",
      "correct_reason": "'Where' hỏi địa điểm tổ chức tiệc trưa -> 'At the Italian bistro across the street'.",
      "explanation_vi": "Đáp án đúng là (B).\nCâu hỏi: Cuộc hẹn nha khoa của bạn là vào  thứ Ba tới phải không?\n(A) Bạn có thể mượn cái của tôi.\n(B) Tôi sẽ phải kiểm tra lịch của mình.\n(C) Vâng, đó là một cuộc họp tốt.  4",
      "key_vocab": [
        {
          "word": "luncheon",
          "ipa": "/ˈlʌntʃən/",
          "meaning": "tiệc trưa thân mật/trang trọng"
        }
      ],
      "exam_tip": "'Where' luôn tìm cụm giới từ chỉ nơi chốn (at, in, on, across, opposite).",
      "audio_url": "/audio/listening/part2/p2_q13.mp3",
      "voice_source": "human_performer",
      "gender": "Female",
      "speakers": [
        {
          "name": "Natasha (AU)",
          "accent": "en-AU",
          "role": "Narrator"
        }
      ],
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p2_q14",
      "part": 2,
      "topic": "Người phê duyệt & Ký duyệt",
      "difficulty": "B1",
      "accent": "AU",
      "q": "Why aren't there any brochures in  the lobby?",
      "audioScript": "Why aren't there any brochures in  the lobby? A. No, I haven't received my  confirmation e-mail yet. B. My winter coat. C. Because someone just took  the last one.",
      "transcript": "Why aren't there any brochures in  the lobby? A. No, I haven't received my  confirmation e-mail yet. B. My winter coat. C. Because someone just took  the last one.",
      "options": [
        "A. No, I haven't received my confirmation e-mail yet.",
        "B. My winter coat.",
        "C. Because someone just took the last one."
      ],
      "ans": 2,
      "ansLetter": "C",
      "question_type": "who",
      "trap_type": "bẫy từ đồng nghĩa 'ad/advertisement' và tỷ lệ phần trăm",
      "correct_reason": "'Who approved' -> 'Mr. Henderson signed off on it' (Ông Henderson đã ký duyệt).",
      "explanation_vi": "Đáp án đúng là (C).\nCâu hỏi: Tại sao không có bất kỳ tập quảng  cáo nào ở sảnh?\n(A) Không, tôi vẫn chưa nhận được  email xác nhận.\n(B) Áo khoác mùa đông của tôi.\n(C) Vì ai đó vừa mới lấy cái cuối cùng  rồi.",
      "key_vocab": [
        {
          "word": "sign off on",
          "ipa": "/saɪn ɒf ɒn/",
          "meaning": "ký duyệt, chính thức phê chuẩn"
        }
      ],
      "exam_tip": "Học kỹ cụm 'sign off on' vì ETS rất hay dùng để paraphrase từ 'approve'.",
      "audio_url": "/audio/listening/part2/p2_q14.mp3",
      "voice_source": "human_performer",
      "gender": "Male",
      "speakers": [
        {
          "name": "William (AU)",
          "accent": "en-AU",
          "role": "Narrator"
        }
      ],
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p2_q15",
      "part": 2,
      "topic": "Khen ngợi & Phản hồi xã giao",
      "difficulty": "B1",
      "accent": "CA",
      "q": "What's the process for submitting  my expense report?",
      "audioScript": "What's the process for submitting  my expense report? A. You send it to the finance  department. B. The end of the day. C. That's correct.",
      "transcript": "What's the process for submitting  my expense report? A. You send it to the finance  department. B. The end of the day. C. That's correct.",
      "options": [
        "A. You send it to the finance department.",
        "B. The end of the day.",
        "C. That's correct."
      ],
      "ans": 0,
      "ansLetter": "A",
      "question_type": "compliment",
      "trap_type": "bẫy đồng âm 'newsletter/letter'",
      "correct_reason": "Khi nhận được lời khen về bài viết, phản hồi lịch sự nhất là cảm ơn và chia sẻ thêm nỗ lực.",
      "explanation_vi": "Đáp án đúng là (A).\nCâu hỏi: Quy trình nộp báo cáo chi phí của tôi  là gì?\n(A) Bạn gửi nó cho bộ phận tài chính.\n(B) Cuối ngày.\n(C) Đúng vậy.",
      "key_vocab": [
        {
          "word": "newsletter",
          "ipa": "/ˈnjuːzˌlɛtər/",
          "meaning": "bản tin nội bộ doanh nghiệp"
        }
      ],
      "exam_tip": "Trước lời khen ngợi, câu trả lời đúng 90% sẽ bắt đầu bằng 'Thank you' hoặc 'Thanks'.",
      "audio_url": "/audio/listening/part2/p2_q15.mp3",
      "voice_source": "human_performer",
      "gender": "Female",
      "speakers": [
        {
          "name": "Clara (CA)",
          "accent": "en-CA",
          "role": "Narrator"
        }
      ],
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p2_q16",
      "part": 2,
      "topic": "Bảo trì & Sự cố thang máy",
      "difficulty": "B1",
      "accent": "CA",
      "q": "Do you sell your products online  or in stores?",
      "audioScript": "Do you sell your products online  or in stores? A. About twenty percent off. B. A product demonstration. C. Only online.",
      "transcript": "Do you sell your products online  or in stores? A. About twenty percent off. B. A product demonstration. C. Only online.",
      "options": [
        "A. About twenty percent off.",
        "B. A product demonstration.",
        "C. Only online."
      ],
      "ans": 2,
      "ansLetter": "C",
      "question_type": "why",
      "trap_type": "bẫy nơi chốn và bẫy Yes/No",
      "correct_reason": "'Why hasn't... fixed' hỏi lý do chưa sửa xong -> 'They are waiting for a replacement part' (Họ đang chờ linh kiện thay thế).",
      "explanation_vi": "Đáp án đúng là (C).\nCâu hỏi: Bạn bán sản phẩm trực tuyến hay tại  cửa hàng?\n(A) Giảm giá khoảng 20%.\n(B) Một buổi trình diễn sản phẩm.\n(C) Chỉ bán trực tuyến.",
      "key_vocab": [
        {
          "word": "replacement part",
          "ipa": "/rɪˈpleɪsmənt pɑːt/",
          "meaning": "linh kiện/phụ tùng thay thế"
        }
      ],
      "exam_tip": "Lý do trì hoãn kỹ thuật trong đề TOEIC thường là 'waiting for parts' hoặc 'short on staff'.",
      "audio_url": "/audio/listening/part2/p2_q16.mp3",
      "voice_source": "human_performer",
      "gender": "Male",
      "speakers": [
        {
          "name": "Liam (CA)",
          "accent": "en-CA",
          "role": "Narrator"
        }
      ],
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p2_q17",
      "part": 2,
      "topic": "Đề xuất đi chung xe",
      "difficulty": "A2",
      "accent": "US",
      "q": "How often do you charge this  device?",
      "audioScript": "How often do you charge this  device? A. Whenever the light turns red. B. A wireless one. C. At the hardware store.",
      "transcript": "How often do you charge this  device? A. Whenever the light turns red. B. A wireless one. C. At the hardware store.",
      "options": [
        "A. Whenever the light turns red.",
        "B. A wireless one.",
        "C. At the hardware store."
      ],
      "ans": 0,
      "ansLetter": "A",
      "question_type": "suggestion",
      "trap_type": "bẫy lặp từ 'car' và 'opened'",
      "correct_reason": "Lời rủ đi chung xe 'carpool' được đồng ý với lý do 'That would save us gas and parking fees'.",
      "explanation_vi": "Đáp án đúng là (A).\nCâu hỏi: Bạn có thường xuyên sạc thiết bị này  không?\n(A) Bất cứ khi nào đèn chuyển sang  màu đỏ.\n(B) Một cái không dây.\n(C) Tại cửa hàng ngũ kim.",
      "key_vocab": [
        {
          "word": "carpool",
          "ipa": "/ˈkɑːpuːl/",
          "meaning": "đi chung một xe ô tô để tiết kiệm chi phí"
        }
      ],
      "exam_tip": "Khi được rủ đi chung xe, đáp án thường đề cập đến 'save money', 'share gas', hoặc 'meet at the parking lot'.",
      "audio_url": "/audio/listening/part2/p2_q17.mp3",
      "voice_source": "human_performer",
      "gender": "Female",
      "speakers": [
        {
          "name": "Jenny (US)",
          "accent": "en-US",
          "role": "Narrator"
        }
      ],
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p2_q18",
      "part": 2,
      "topic": "Hợp đồng & Bản thảo",
      "difficulty": "B1",
      "accent": "US",
      "q": "The tickets to Friday night's  concert cost ten dollars each.",
      "audioScript": "The tickets to Friday night's  concert cost ten dollars each. A. Actually, they're fifteen. B. No, I can't play the guitar. C. It's in aisle five.",
      "transcript": "The tickets to Friday night's  concert cost ten dollars each. A. Actually, they're fifteen. B. No, I can't play the guitar. C. It's in aisle five.",
      "options": [
        "A. Actually, they're fifteen.",
        "B. No, I can't play the guitar.",
        "C. It's in aisle five."
      ],
      "ans": 0,
      "ansLetter": "A",
      "question_type": "when",
      "trap_type": "bẫy độ dài văn bản và bẫy lặp từ 'draft'",
      "correct_reason": "'When' hỏi hạn hoàn thành -> 'By the end of business today' (Trước giờ tan làm hôm nay).",
      "explanation_vi": "Đáp án đúng là (A).\nCâu hỏi: Vé xem buổi hòa nhạc tối thứ Sáu giá  10 đô la mỗi vé.\n(A) Thực ra, chúng có giá 15 đô la.\n(B) Không, tôi không biết chơi ghi-ta.\n(C) Nó ở lối đi số 5.",
      "key_vocab": [
        {
          "word": "end of business",
          "ipa": "/ɛnd ɒv ˈbɪznɪs/",
          "meaning": "cuối ngày làm việc (khoảng 5h chiều)"
        }
      ],
      "exam_tip": "'By the end of business / day' là cụm thời gian kinh điển trong TOEIC Listening Part 2.",
      "audio_url": "/audio/listening/part2/p2_q18.mp3",
      "voice_source": "human_performer",
      "gender": "Male",
      "speakers": [
        {
          "name": "Guy (US)",
          "accent": "en-US",
          "role": "Narrator"
        }
      ],
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p2_q19",
      "part": 2,
      "topic": "Đấu thầu & Nhà cung cấp",
      "difficulty": "B2",
      "accent": "UK",
      "q": "Can't you update the database  today?",
      "audioScript": "Can't you update the database  today? A. I did it yesterday. B. That's an interesting movie. C. No, just me.",
      "transcript": "Can't you update the database  today? A. I did it yesterday. B. That's an interesting movie. C. No, just me.",
      "options": [
        "A. I did it yesterday.",
        "B. That's an interesting movie.",
        "C. No, just me."
      ],
      "ans": 0,
      "ansLetter": "A",
      "question_type": "which",
      "trap_type": "bẫy liên quan đến thức ăn 'delicious' và bẫy thời gian",
      "correct_reason": "'Which vendor submitted the lowest bid' hỏi nhà cung cấp giá thấp nhất -> 'Green Leaf Bakery offered the best price'.",
      "explanation_vi": "Đáp án đúng là (A).\nCâu hỏi: Bạn không thể cập nhật cơ sở dữ liệu  hôm nay sao?\n(A) Tôi đã làm việc đó hôm qua rồi.\n(B) Đó là một bộ phim thú vị.\n(C) Không, chỉ có tôi thôi.  5",
      "key_vocab": [
        {
          "word": "vendor",
          "ipa": "/ˈvɛndɔːr/",
          "meaning": "nhà cung cấp / đối tác bán hàng"
        },
        {
          "word": "lowest bid",
          "ipa": "/ˈləʊɪst bɪd/",
          "meaning": "mức giá dự thầu thấp nhất"
        }
      ],
      "exam_tip": "'Lowest bid' thường được paraphrase bằng 'most affordable', 'best rate' hoặc 'cheapest option'.",
      "audio_url": "/audio/listening/part2/p2_q19.mp3",
      "voice_source": "human_performer",
      "gender": "Female",
      "speakers": [
        {
          "name": "Sonia (UK)",
          "accent": "en-GB",
          "role": "Narrator"
        }
      ],
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p2_q20",
      "part": 2,
      "topic": "Tuyển dụng nhân sự",
      "difficulty": "B2",
      "accent": "UK",
      "q": "How are we going to fit the extra  supplies in that closet?",
      "audioScript": "How are we going to fit the extra  supplies in that closet? A. I've already read them. B. Natalie's in charge of supplies. C. It's the door at the end of the  hallway.",
      "transcript": "How are we going to fit the extra  supplies in that closet? A. I've already read them. B. Natalie's in charge of supplies. C. It's the door at the end of the  hallway.",
      "options": [
        "A. I've already read them.",
        "B. Natalie's in charge of supplies.",
        "C. It's the door at the end of the hallway."
      ],
      "ans": 1,
      "ansLetter": "B",
      "question_type": "choice",
      "trap_type": "đáp án né tránh / gián tiếp chưa thể quyết định",
      "correct_reason": "Đáp án gián tiếp: Chưa chốt ngân sách nên chưa biết thuê ai: 'We haven't finalized the department budget yet'.",
      "explanation_vi": "Đáp án đúng là (B).\nCâu hỏi: Làm thế nào để chúng ta xếp thêm vật  tư vào cái tủ đó?\n(A) Tôi đã đọc chúng rồi.\n(B) Natalie phụ trách vật tư.\n(C) Đó là cánh cửa ở cuối hành lang.",
      "key_vocab": [
        {
          "word": "finalize",
          "ipa": "/ˈfaɪnəlaɪz/",
          "meaning": "hoàn tất, chốt lần cuối"
        }
      ],
      "exam_tip": "Khi thấy câu trả lời có 'haven't decided / not sure yet / depends on budget', tỷ lệ đúng lên tới 99%.",
      "audio_url": "/audio/listening/part2/p2_q20.mp3",
      "voice_source": "human_performer",
      "gender": "Male",
      "speakers": [
        {
          "name": "Ryan (UK)",
          "accent": "en-GB",
          "role": "Narrator"
        }
      ],
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p2_q21",
      "part": 2,
      "topic": "Hỗ trợ công nghệ thông tin",
      "difficulty": "A2",
      "accent": "AU",
      "q": "Have all the new windows been  installed?",
      "audioScript": "Have all the new windows been  installed? A. Sure, I'll close the blinds. B. The construction crew is  almost finished. C. This isn't the tallest ladder  available.",
      "transcript": "Have all the new windows been  installed? A. Sure, I'll close the blinds. B. The construction crew is  almost finished. C. This isn't the tallest ladder  available.",
      "options": [
        "A. Sure, I'll close the blinds.",
        "B. The construction crew is almost finished.",
        "C. This isn't the tallest ladder available."
      ],
      "ans": 1,
      "ansLetter": "B",
      "question_type": "how",
      "trap_type": "bẫy đồng âm 'log' (đăng nhập vs khúc gỗ/nhật ký) và 'remotely'",
      "correct_reason": "'How do I log into...' hỏi cách đăng nhập -> hướng dẫn tìm email chào mừng của IT: 'IT sent instructions in your welcome email'.",
      "explanation_vi": "Đáp án đúng là (B).\nCâu hỏi: Tất cả các cửa sổ mới đã được lắp  đặt xong chưa?\n(A) Chắc chắn rồi, tôi sẽ đóng rèm.\n(B) Đội thi công gần như đã hoàn  thành.\n(C) Đây không phải là cái thang cao  nhất hiện có.",
      "key_vocab": [
        {
          "word": "remote working",
          "ipa": "/rɪˈməʊt ˈwɜːkɪŋ/",
          "meaning": "làm việc từ xa"
        }
      ],
      "exam_tip": "Hỏi cách làm cái gì thường được hướng dẫn xem tài liệu ('check the manual') hoặc hỏi bộ phận IT.",
      "audio_url": "/audio/listening/part2/p2_q21.mp3",
      "voice_source": "human_performer",
      "gender": "Female",
      "speakers": [
        {
          "name": "Natasha (AU)",
          "accent": "en-AU",
          "role": "Narrator"
        }
      ],
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p2_q22",
      "part": 2,
      "topic": "Dời lịch họp đại hội cổ đông",
      "difficulty": "B1",
      "accent": "AU",
      "q": "Would you rather go to lunch now  or at noon?",
      "audioScript": "Would you rather go to lunch now  or at noon? A. I'm taking a client to lunch. B. On the corner of Fourth and  Main. C. The daily special is soup and  a sandwich.",
      "transcript": "Would you rather go to lunch now  or at noon? A. I'm taking a client to lunch. B. On the corner of Fourth and  Main. C. The daily special is soup and  a sandwich.",
      "options": [
        "A. I'm taking a client to lunch.",
        "B. On the corner of Fourth and Main.",
        "C. The daily special is soup and a sandwich."
      ],
      "ans": 0,
      "ansLetter": "A",
      "question_type": "tag_question",
      "trap_type": "bẫy đồng âm 'meeting/met' và lặp từ 'shareholders'",
      "correct_reason": "Câu hỏi đuôi xác nhận việc đổi lịch -> 'Yes, it's now set for next Thursday' (Đúng vậy, giờ ấn định vào thứ Năm tuần sau).",
      "explanation_vi": "Đáp án đúng là (A).\nCâu hỏi: Bạn muốn đi ăn trưa bây giờ hay vào  buổi trưa?\n(A) Tôi đang đưa một khách hàng đi  ăn trưa.\n(B) Ở góc đường số 4 và phố Main.\n(C) Món đặc biệt hàng ngày là súp và  bánh mì kẹp.",
      "key_vocab": [
        {
          "word": "reschedule",
          "ipa": "/ˌriːˈʃɛdjuːl/",
          "meaning": "sắp xếp lại lịch trình"
        },
        {
          "word": "shareholder",
          "ipa": "/ˈʃeəˌhəʊldər/",
          "meaning": "cổ đông công ty"
        }
      ],
      "exam_tip": "'Reschedule' hay đi cùng cụm chỉ mốc mới như 'set for / moved to [Day/Date]'.",
      "audio_url": "/audio/listening/part2/p2_q22.mp3",
      "voice_source": "human_performer",
      "gender": "Male",
      "speakers": [
        {
          "name": "William (AU)",
          "accent": "en-AU",
          "role": "Narrator"
        }
      ],
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p2_q23",
      "part": 2,
      "topic": "Yêu cầu cung cấp thông tin",
      "difficulty": "B2",
      "accent": "CA",
      "q": "You're taking the training in the  afternoon, aren't you?",
      "audioScript": "You're taking the training in the  afternoon, aren't you? A. The new head of the  accounting department. B. No, I take my coffee black. C. Well, it depends on my  schedule.",
      "transcript": "You're taking the training in the  afternoon, aren't you? A. The new head of the  accounting department. B. No, I take my coffee black. C. Well, it depends on my  schedule.",
      "options": [
        "A. The new head of the accounting department.",
        "B. No, I take my coffee black.",
        "C. Well, it depends on my schedule."
      ],
      "ans": 2,
      "ansLetter": "C",
      "question_type": "indirect_question",
      "trap_type": "bẫy số liệu doanh số và bẫy nơi chốn",
      "correct_reason": "Câu hỏi gián tiếp chứa từ để hỏi 'who' -> 'That would be Ms. Chen from Finance'.",
      "explanation_vi": "Đáp án đúng là (C).\nCâu hỏi: Bạn sẽ tham gia đào tạo vào buổi  chiều, đúng không?\n(A) Trưởng bộ phận kế toán mới.\n(B) Không, tôi uống cà phê đen.\n(C) Chà, nó còn tùy thuộc vào lịch  trình của tôi.",
      "key_vocab": [
        {
          "word": "sales projection",
          "ipa": "/seɪlz prəˈdʒɛkʃən/",
          "meaning": "bản dự báo doanh số bán hàng"
        }
      ],
      "exam_tip": "Với câu hỏi gián tiếp 'Could you tell me + Wh-...', hãy tập trung vào từ để hỏi Wh- đứng sau.",
      "audio_url": "/audio/listening/part2/p2_q23.mp3",
      "voice_source": "human_performer",
      "gender": "Female",
      "speakers": [
        {
          "name": "Clara (CA)",
          "accent": "en-CA",
          "role": "Narrator"
        }
      ],
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p2_q24",
      "part": 2,
      "topic": "Đáp án né tránh thông minh",
      "difficulty": "C1",
      "accent": "CA",
      "q": "Shouldn't Ms. Ishida look over the  financial projections?",
      "audioScript": "Shouldn't Ms. Ishida look over the  financial projections? A. I just got this monitor. B. To the south entrance. C. I'm meeting with her at ten.",
      "transcript": "Shouldn't Ms. Ishida look over the  financial projections? A. I just got this monitor. B. To the south entrance. C. I'm meeting with her at ten.",
      "options": [
        "A. I just got this monitor.",
        "B. To the south entrance.",
        "C. I'm meeting with her at ten."
      ],
      "ans": 2,
      "ansLetter": "C",
      "question_type": "indirect_avoidance",
      "trap_type": "đáp án né tránh / chưa kiểm tra email",
      "correct_reason": "Đáp án né tránh thực tế: Người được hỏi chưa kịp mở hòm thư nên chưa rõ: 'I haven't had a chance to check my inbox yet'.",
      "explanation_vi": "Đáp án đúng là (C).\nCâu hỏi: Chẳng phải bà Ishida nên xem qua  các dự báo tài chính sao?\n(A) Tôi vừa mới nhận được cái màn  hình này.\n(B) Đến lối vào phía Nam.\n(C) Tôi sẽ họp với bà ấy lúc 10 giờ.  6",
      "key_vocab": [
        {
          "word": "proposal",
          "ipa": "/prəˈpəʊzəl/",
          "meaning": "bản đề xuất/bản kế hoạch dự án"
        }
      ],
      "exam_tip": "'I haven't checked my email / phone yet' là mẫu câu né tránh xuất hiện dày đặc ở các câu 25-31 của Part 2.",
      "audio_url": "/audio/listening/part2/p2_q24.mp3",
      "voice_source": "human_performer",
      "gender": "Male",
      "speakers": [
        {
          "name": "Liam (CA)",
          "accent": "en-CA",
          "role": "Narrator"
        }
      ],
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "id": "p2_q25",
      "part": 2,
      "topic": "Thắc mắc địa điểm chuyển phòng",
      "difficulty": "B2",
      "accent": "US",
      "q": "When are you going to choose a  new project manager?",
      "audioScript": "When are you going to choose a  new project manager? A. The projector's not working  correctly. B. Next to the front entrance. C. I'm really busy this week.",
      "transcript": "When are you going to choose a  new project manager? A. The projector's not working  correctly. B. Next to the front entrance. C. I'm really busy this week.",
      "options": [
        "A. The projector's not working correctly.",
        "B. Next to the front entrance.",
        "C. I'm really busy this week."
      ],
      "ans": 2,
      "ansLetter": "C",
      "question_type": "why",
      "trap_type": "bẫy mốc thời gian chuyển đồ và bẫy lặp từ 'accounting'",
      "correct_reason": "'Why' hỏi lý do chuyển văn phòng -> 'They need more space for new hires' (Họ cần thêm không gian cho nhân viên mới).",
      "explanation_vi": "Đáp án đúng là (C).\nCâu hỏi: Khi nào bạn định chọn quản lý dự án  mới?\n(A) Máy chiếu hoạt động không đúng  cách.\n(B) Cạnh lối vào phía trước.\n(C) Tuần này tôi thực sự rất bận.",
      "key_vocab": [
        {
          "word": "new hires",
          "ipa": "/njuː ˈhaɪərz/",
          "meaning": "nhân viên mới được tuyển dụng"
        }
      ],
      "exam_tip": "Các lý do chuyển văn phòng trong TOEIC thường xoay quanh 'expansion' (mở rộng) hoặc 'renovation' (sửa chữa).",
      "audio_url": "/audio/listening/part2/p2_q25.mp3",
      "voice_source": "human_performer",
      "gender": "Female",
      "speakers": [
        {
          "name": "Jenny (US)",
          "accent": "en-US",
          "role": "Narrator"
        }
      ],
      "recording_type": "human_recording",
      "human_recorded": true
    }
  ],
  "part3": [
    {
      "setId": "p3_set01",
      "part": 3,
      "setNumber": 1,
      "topic": "ETS 2026 Test 1 - Part 3 (Q32-34)",
      "accent": "US",
      "secondaryAccent": "UK",
      "speakers": [
        {
          "name": "Man",
          "accent": "en-US",
          "role": "Project Lead (David)"
        },
        {
          "name": "Woman",
          "accent": "en-GB",
          "role": "Software Developer (Rachel)"
        }
      ],
      "audioScript": "W: Hey, Oliver. Did you see the \nfocus group results for our new spicy \ncheddar cheese? Everyone really \nliked it. \n \nM: Yes. It should be a great addition \nto our company's line of cheeses. \n \nW: Several people mentioned that \nthey'd like to use it in recipes-to add \nto sauces, for example. \n \nM: So maybe we should consider \nselling a shredded version that \nwould melt easily when cooked. \n \nW: I'm sure we could do that. I'll get \nin touch with the production manager \nwith that request. \n \nNữ: Này Oliver. Anh đã thấy kết quả \nkhảo sát nhóm khách hàng mục tiêu \ncho loại phô mai cheddar cay mới của \nchúng ta chưa? Mọi người thực sự rất \nthích nó. \n \nNam: Vâng. Nó sẽ là một sự bổ sung \ntuyệt vời cho dòng phô mai của công \nty chúng ta. \n \nNữ: Một vài người đề cập rằng họ \nmuốn sử dụng nó trong các công thức \nnấu ăn - ví dụ như thêm vào nước sốt. \n \nNam: Vậy có lẽ chúng ta nên cân \nnhắc bán phiên bản dạng bào sợi để \nnó có thể tan chảy dễ dàng khi nấu. \n \nNữ: Tôi chắc chắn chúng ta có thể \nlàm được. Tôi sẽ liên lạc với quản lý \nsản xuất về yêu cầu đó. \n7 \n\n32- \n34",
      "transcript": "W: Hey, Oliver. Did you see the \nfocus group results for our new spicy \ncheddar cheese? Everyone really \nliked it. \n \nM: Yes. It should be a great addition \nto our company's line of cheeses. \n \nW: Several people mentioned that \nthey'd like to use it in recipes-to add \nto sauces, for example. \n \nM: So maybe we should consider \nselling a shredded version that \nwould melt easily when cooked. \n \nW: I'm sure we could do that. I'll get \nin touch with the production manager \nwith that request. \n \nNữ: Này Oliver. Anh đã thấy kết quả \nkhảo sát nhóm khách hàng mục tiêu \ncho loại phô mai cheddar cay mới của \nchúng ta chưa? Mọi người thực sự rất \nthích nó. \n \nNam: Vâng. Nó sẽ là một sự bổ sung \ntuyệt vời cho dòng phô mai của công \nty chúng ta. \n \nNữ: Một vài người đề cập rằng họ \nmuốn sử dụng nó trong các công thức \nnấu ăn - ví dụ như thêm vào nước sốt. \n \nNam: Vậy có lẽ chúng ta nên cân \nnhắc bán phiên bản dạng bào sợi để \nnó có thể tan chảy dễ dàng khi nấu. \n \nNữ: Tôi chắc chắn chúng ta có thể \nlàm được. Tôi sẽ liên lạc với quản lý \nsản xuất về yêu cầu đó. \n7 \n\n32- \n34",
      "translation_vi": "Nam: Chào Rachel, bạn đã có dịp kiểm thử mô-đun xử lý thanh toán cho khách hàng thương mại điện tử mới của chúng ta chưa?\nNữ: Rồi David, nhưng không may là tôi gặp sự cố tương thích với thẻ tín dụng quốc tế trong quá trình thử nghiệm.\nNam: Đáng lo ngại đấy vì khách hàng muốn kích hoạt nền tảng trên toàn cầu vào thứ Hai tới. Bạn có nghĩ mình sửa được mã nguồn trước thứ Sáu không?\nNữ: Nếu hôm nay tôi phối hợp với đội ngũ an ninh mạng, chúng tôi có thể xử lý lỗ hổng này và hoàn tất việc kiểm thử trước chiều mai.",
      "questions": [
        {
          "id": "ets26_t1_p3_q32",
          "q": "What type of food product does  the speakers' company sell?",
          "options": [
            "A. Candy",
            "B. Cheese",
            "C. Bread",
            "D. Pasta"
          ],
          "ans": 1,
          "ansLetter": "B",
          "question_type": "main_idea",
          "trap_type": "từ gây nhiễu công nghệ",
          "correct_reason": "Man: 'have you had a chance to test the payment processing module for our new e-commerce client?'",
          "explanation_vi": "Đáp án đúng: (B)",
          "audio_url": "/audio/listening/part3/p3_set01.mp3"
        },
        {
          "id": "ets26_t1_p3_q33",
          "q": "What does the man suggest?",
          "options": [
            "A. Lowering prices",
            "B. Hiring more workers",
            "C. Publishing a recipe",
            "D. Offering additional options"
          ],
          "ans": 3,
          "ansLetter": "D",
          "question_type": "detail",
          "trap_type": "paraphrase trực tiếp từ transcript",
          "correct_reason": "Woman: 'I encountered a compatibility issue with international credit cards'",
          "explanation_vi": "Đáp án đúng: (D)",
          "audio_url": "/audio/listening/part3/p3_set01.mp3"
        },
        {
          "id": "ets26_t1_p3_q34",
          "q": "What does the woman say she  will do?",
          "options": [
            "A. Send a schedule update",
            "B. Contact a production manager",
            "C. Visit the company headquarters",
            "D. Plan an advertising campaign"
          ],
          "ans": 1,
          "ansLetter": "B",
          "question_type": "next_action",
          "trap_type": "từ gây nhiễu hành động khác",
          "correct_reason": "Woman: 'If I collaborate with the cybersecurity team today, we should be able to resolve...'",
          "explanation_vi": "Đáp án đúng: (B)",
          "audio_url": "/audio/listening/part3/p3_set01.mp3"
        }
      ],
      "audio_url": "/audio/listening/part3/p3_set01.mp3",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "setId": "p3_set02",
      "part": 3,
      "setNumber": 2,
      "topic": "ETS 2026 Test 1 - Part 3 (Q35-37)",
      "accent": "UK",
      "secondaryAccent": "US",
      "speakers": [
        {
          "name": "Woman",
          "accent": "en-GB",
          "role": "Customer (Laura)"
        },
        {
          "name": "Man",
          "accent": "en-US",
          "role": "Customer Service Agent (Mark)"
        }
      ],
      "audioScript": "M: Hi. I'm calling to book three \ntickets for this Thursday's tennis \nmatch. Are there any seats left? \n \nW: Just a few! Tickets for Thursday's \nmatch have been selling quickly. \n \nM: I'm not surprised! After all, Ife \nRotimi won the regional \nchampionship tournament last \nmonth. Everyone wants to see her \nplay after her incredible \nperformance. \n \nW: Well, there's only one group of \nthree seats together. Advance \npayment is required to hold them. \n \nNam: Xin chào. Tôi gọi điện để đặt ba \nvé cho trận đấu quần vợt vào thứ Năm \nnày. Còn chỗ trống nào không? \n \nNữ: Chỉ còn vài chỗ thôi! Vé cho trận \nđấu thứ Năm đang bán rất nhanh. \n \nNam: Tôi không ngạc nhiên đâu! Suy \ncho cùng, Ife Rotimi đã giành chức vô \nđịch giải đấu khu vực vào tháng trước. \nMọi người đều muốn xem cô ấy thi \nđấu sau màn trình diễn đáng kinh \nngạc đó. \n \nNữ: Chà, chỉ còn duy nhất một cụm \nba ghế cạnh nhau. Cần phải thanh \ntoán trước để giữ chỗ. \n8 \n\n35- \n37",
      "transcript": "M: Hi. I'm calling to book three \ntickets for this Thursday's tennis \nmatch. Are there any seats left? \n \nW: Just a few! Tickets for Thursday's \nmatch have been selling quickly. \n \nM: I'm not surprised! After all, Ife \nRotimi won the regional \nchampionship tournament last \nmonth. Everyone wants to see her \nplay after her incredible \nperformance. \n \nW: Well, there's only one group of \nthree seats together. Advance \npayment is required to hold them. \n \nNam: Xin chào. Tôi gọi điện để đặt ba \nvé cho trận đấu quần vợt vào thứ Năm \nnày. Còn chỗ trống nào không? \n \nNữ: Chỉ còn vài chỗ thôi! Vé cho trận \nđấu thứ Năm đang bán rất nhanh. \n \nNam: Tôi không ngạc nhiên đâu! Suy \ncho cùng, Ife Rotimi đã giành chức vô \nđịch giải đấu khu vực vào tháng trước. \nMọi người đều muốn xem cô ấy thi \nđấu sau màn trình diễn đáng kinh \nngạc đó. \n \nNữ: Chà, chỉ còn duy nhất một cụm \nba ghế cạnh nhau. Cần phải thanh \ntoán trước để giữ chỗ. \n8 \n\n35- \n37",
      "translation_vi": "Nữ: Xin chào, tôi gọi điện về đơn hàng số 8421 gồm 20 chiếc ghế làm việc công thái học cho công ty luật của chúng tôi. Lẽ ra chúng phải được giao từ sáng hôm qua.\nNam: Để tôi tra cứu tài khoản của quý khách trên cơ sở dữ liệu vận chuyển. À vâng, có vẻ đơn vị vận chuyển bị trễ nghiêm trọng do bão tuyết gần kho trung chuyển khu vực.\nNữ: Ôi trời, các luật sư cộng tác mới của chúng tôi sẽ bắt đầu làm việc vào thứ Năm, nên chúng tôi rất cần số ghế đó được sắp đặt trước chiều thứ Tư.\nNam: Tôi hiểu rồi. Tôi sẽ đẩy nhanh tiến độ giao hàng qua dịch vụ chuyển phát ưu tiên mà công ty của bạn không phải trả thêm bất kỳ chi phí nào, đảm bảo giao tới trước 2 giờ chiều mai.",
      "questions": [
        {
          "id": "ets26_t1_p3_q35",
          "q": "Why is the man calling?",
          "options": [
            "A. To sign up for lessons",
            "B. To enter a competition",
            "C. To buy tickets to an event",
            "D. To ask about branded merchandise"
          ],
          "ans": 2,
          "ansLetter": "C",
          "question_type": "main_idea",
          "trap_type": "paraphrase 'twenty desk chairs' thành 'furniture'",
          "correct_reason": "Woman: 'They were supposed to arrive yesterday morning.'",
          "explanation_vi": "Đáp án đúng: (C)",
          "audio_url": "/audio/listening/part3/p3_set02.mp3"
        },
        {
          "id": "ets26_t1_p3_q36",
          "q": "What did Ife Rotimi do last  month?",
          "options": [
            "A. She won a regional tournament.",
            "B. She gave a television interview.",
            "C. She started an institute.",
            "D. She hired a new coach."
          ],
          "ans": 0,
          "ansLetter": "A",
          "question_type": "detail",
          "trap_type": "paraphrase 'snowstorm' thành 'severe winter weather'",
          "correct_reason": "Man: 'delays due to a snowstorm near the regional depot.'",
          "explanation_vi": "Đáp án đúng: (A)",
          "audio_url": "/audio/listening/part3/p3_set02.mp3"
        },
        {
          "id": "ets26_t1_p3_q37",
          "q": "What does the woman say is  required?",
          "options": [
            "A. A parking permit",
            "B. A photo ID",
            "C. Contact information",
            "D. Advance payment"
          ],
          "ans": 3,
          "ansLetter": "D",
          "question_type": "next_action",
          "trap_type": "từ gây nhiễu ưu đãi",
          "correct_reason": "Man: 'I will expedite the shipment via priority courier at no additional cost...'",
          "explanation_vi": "Đáp án đúng: (D)",
          "audio_url": "/audio/listening/part3/p3_set02.mp3"
        }
      ],
      "audio_url": "/audio/listening/part3/p3_set02.mp3",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "setId": "p3_set03",
      "part": 3,
      "setNumber": 3,
      "topic": "ETS 2026 Test 1 - Part 3 (Q38-40)",
      "accent": "AU",
      "secondaryAccent": "CA",
      "speakers": [
        {
          "name": "Man",
          "accent": "en-AU",
          "role": "Employee (Simon)"
        },
        {
          "name": "Woman",
          "accent": "en-CA",
          "role": "IT Support Manager (Jessica)"
        }
      ],
      "audioScript": "W: Thanks for agreeing to help me \norganize the library's annual \nfund-raising dinner, Klaus. We hope \nthe event brings in enough money to \nexpand our children's book section. \n \nM: What task would you like me to \nstart with? \n \nW: Well, I could use some help \nsending out the invitations. \n \nM: OK, I can take care of that. Is \nthere a list of attendees available? \n \nW: It's in my computer files. I'll e-mail \nit to you. \n \nNữ: Cảm ơn anh đã đồng ý giúp tôi tổ \nchức bữa tiệc tối gây quỹ thường niên \ncủa thư viện, Klaus. Chúng tôi hy vọng \nsự kiện sẽ mang lại đủ tiền để mở \nrộng phần sách dành cho thiếu nhi. \n \nNam: Tôi nên bắt đầu với công việc \nnào đây? \n \nNữ: Chà, tôi cần sự giúp đỡ trong việc \ngửi thư mời. \n \nNam: Được rồi, tôi có thể đảm nhận \nviệc đó. Có sẵn danh sách người \ntham dự không? \n \nNữ: Nó nằm trong tệp máy tính của \ntôi. Tôi sẽ gửi email cho anh. \n9 \n\n38- \n40",
      "transcript": "W: Thanks for agreeing to help me \norganize the library's annual \nfund-raising dinner, Klaus. We hope \nthe event brings in enough money to \nexpand our children's book section. \n \nM: What task would you like me to \nstart with? \n \nW: Well, I could use some help \nsending out the invitations. \n \nM: OK, I can take care of that. Is \nthere a list of attendees available? \n \nW: It's in my computer files. I'll e-mail \nit to you. \n \nNữ: Cảm ơn anh đã đồng ý giúp tôi tổ \nchức bữa tiệc tối gây quỹ thường niên \ncủa thư viện, Klaus. Chúng tôi hy vọng \nsự kiện sẽ mang lại đủ tiền để mở \nrộng phần sách dành cho thiếu nhi. \n \nNam: Tôi nên bắt đầu với công việc \nnào đây? \n \nNữ: Chà, tôi cần sự giúp đỡ trong việc \ngửi thư mời. \n \nNam: Được rồi, tôi có thể đảm nhận \nviệc đó. Có sẵn danh sách người \ntham dự không? \n \nNữ: Nó nằm trong tệp máy tính của \ntôi. Tôi sẽ gửi email cho anh. \n9 \n\n38- \n40",
      "translation_vi": "Nam: Jessica, bạn có chút thời gian không? Máy in màu kết nối mạng ở phòng Marketing sáng nay cứ để lại các vết mực đen loang lổ trên tất cả tờ gấp của khách hàng.\nNữ: Ồ, hiện tượng đó thường xảy ra khi trục cuốn mực bị bám bột mực thừa. Chúng tôi vừa nhận được một lô trục lăn thay thế vào tuần trước.\nNam: Tuyệt quá, vì Phó chủ tịch Miller cần 50 bản in báo cáo thường niên cho bài thuyết trình của ông ấy lúc 3 giờ chiều nay.\nNữ: Tôi sẽ cùng một kỹ thuật viên lên tầng trên ngay bây giờ. Chúng tôi chỉ mất chưa đầy 20 phút để thay trục lăn và in thử một bản kiểm tra.",
      "questions": [
        {
          "id": "ets26_t1_p3_q38",
          "q": "What event are the speakers  planning?",
          "options": [
            "A. A fund-raising dinner",
            "B. An art gallery opening",
            "C. An awards ceremony",
            "D. A children's book fair"
          ],
          "ans": 0,
          "ansLetter": "A",
          "question_type": "problem",
          "trap_type": "paraphrase 'leaving black smudges' thành 'smudged documents'",
          "correct_reason": "Man: 'leaving black smudges on all our client brochures'",
          "explanation_vi": "Đáp án đúng: (A)",
          "audio_url": "/audio/listening/part3/p3_set03.mp3"
        },
        {
          "id": "ets26_t1_p3_q39",
          "q": "What task does the woman ask  the man to help with?",
          "options": [
            "A. Arranging a shuttle service",
            "B. Choosing a catering firm",
            "C. Preparing a speech",
            "D. Sending out invitations"
          ],
          "ans": 3,
          "ansLetter": "D",
          "question_type": "detail",
          "trap_type": "bẫy số liệu thời gian",
          "correct_reason": "Man: 'Vice President Miller needs fifty printed copies... for his presentation at three o'clock today.'",
          "explanation_vi": "Đáp án đúng: (D)",
          "audio_url": "/audio/listening/part3/p3_set03.mp3"
        },
        {
          "id": "ets26_t1_p3_q40",
          "q": "What does the woman say she  will do?",
          "options": [
            "A. E-mail a list",
            "B. Speak with a colleague",
            "C. Provide a password",
            "D. Post a job opening"
          ],
          "ans": 0,
          "ansLetter": "A",
          "question_type": "next_action",
          "trap_type": "từ gây nhiễu hành động",
          "correct_reason": "Woman: 'I will head upstairs with a technician right away. It should take us less than twenty minutes to swap the roller...'",
          "explanation_vi": "Đáp án đúng: (A)",
          "audio_url": "/audio/listening/part3/p3_set03.mp3"
        }
      ],
      "audio_url": "/audio/listening/part3/p3_set03.mp3",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "setId": "p3_set04",
      "part": 3,
      "setNumber": 4,
      "topic": "ETS 2026 Test 1 - Part 3 (Q41-43)",
      "accent": "US",
      "secondaryAccent": "UK",
      "speakers": [
        {
          "name": "Woman",
          "accent": "en-US",
          "role": "Executive Assistant (Karen)"
        },
        {
          "name": "Man",
          "accent": "en-GB",
          "role": "Regional Sales Director (Greg)"
        }
      ],
      "audioScript": "W: Hey, Brian and Matteo. I found \nsome great pens to give away at the \ncommunity festival to promote our \nbusiness. \n \nM1: Great. Can we put our cleaning \nservice logo on them? \n \nW: Yes, for no extra charge. And \nthey're biodegradable. They're made \nfrom paper. \n \nM2: So when we hand them out, we \ncan mention that. \n \nM1: As well as talk about the organic \ncleaning supplies our company uses. \n \nW: OK. I'll go ahead and order \nseveral cases. \n \nNữ: Chào Brian và Matteo. Tôi đã tìm \nthấy một số chiếc bút rất tuyệt để phát \ntặng tại lễ hội cộng đồng nhằm quảng \nbá doanh nghiệp của chúng ta. \n \nNam 1: Tuyệt quá. Chúng ta có thể in \nlogo dịch vụ vệ sinh của mình lên đó \nkhông? \n \nNữ: Có chứ, không mất thêm phí đâu. \nVà chúng có thể phân hủy sinh học. \nChúng được làm từ giấy. \n \nNam 2: Vậy khi chúng ta phát bút, \nchúng ta có thể đề cập đến điều đó. \n \nNam 1: Cũng như nói về các vật dụng \nvệ sinh hữu cơ mà công ty chúng ta \nsử dụng. \n \nNữ: Được rồi. Tôi sẽ tiến hành đặt \nhàng vài thùng. \n10 \n\n41 - \n43",
      "transcript": "W: Hey, Brian and Matteo. I found \nsome great pens to give away at the \ncommunity festival to promote our \nbusiness. \n \nM1: Great. Can we put our cleaning \nservice logo on them? \n \nW: Yes, for no extra charge. And \nthey're biodegradable. They're made \nfrom paper. \n \nM2: So when we hand them out, we \ncan mention that. \n \nM1: As well as talk about the organic \ncleaning supplies our company uses. \n \nW: OK. I'll go ahead and order \nseveral cases. \n \nNữ: Chào Brian và Matteo. Tôi đã tìm \nthấy một số chiếc bút rất tuyệt để phát \ntặng tại lễ hội cộng đồng nhằm quảng \nbá doanh nghiệp của chúng ta. \n \nNam 1: Tuyệt quá. Chúng ta có thể in \nlogo dịch vụ vệ sinh của mình lên đó \nkhông? \n \nNữ: Có chứ, không mất thêm phí đâu. \nVà chúng có thể phân hủy sinh học. \nChúng được làm từ giấy. \n \nNam 2: Vậy khi chúng ta phát bút, \nchúng ta có thể đề cập đến điều đó. \n \nNam 1: Cũng như nói về các vật dụng \nvệ sinh hữu cơ mà công ty chúng ta \nsử dụng. \n \nNữ: Được rồi. Tôi sẽ tiến hành đặt \nhàng vài thùng. \n10 \n\n41 - \n43",
      "translation_vi": "Nữ: Greg, tôi vừa xem lại lịch trình chuyến đi của bạn tới triển lãm thiết bị y tế ở Chicago vào tuần tới. Vé máy bay đang đắt lên khá nhiều.\nNam: Vâng, tôi cũng nhận thấy điều đó Karen. Đại lý du lịch công ty chúng ta gợi ý những lựa chọn nào?\nNữ: À, bay vào sáng thứ Ba tốn gần 800 đô, nhưng nếu bạn khởi hành vào tối thứ Hai, giá vé giảm xuống chỉ còn 420 đô.\nNam: Vậy hãy đặt chuyến bay tối thứ Hai đi. Khoản tiết kiệm được là rất đáng kể, vả lại tôi sẽ có thêm thời gian gặp gỡ các đại diện bán hàng khu vực Trung Tây để ăn tối.",
      "questions": [
        {
          "id": "ets26_t1_p3_q41",
          "q": "What event are the speakers  preparing for?",
          "options": [
            "A. A new-employee orientation",
            "B. A grand opening",
            "C. A community festival",
            "D. A trade show"
          ],
          "ans": 2,
          "ansLetter": "C",
          "question_type": "main_idea",
          "trap_type": "paraphrase tổng quan",
          "correct_reason": "Woman: 'I was reviewing your travel itinerary for the medical equipment expo...'",
          "explanation_vi": "Đáp án đúng: (C)",
          "audio_url": "/audio/listening/part3/p3_set04.mp3"
        },
        {
          "id": "ets26_t1_p3_q42",
          "q": "What is mentioned about some  pens?",
          "options": [
            "A. They are available in multiple colors.",
            "B. They use permanent ink.",
            "C. They are preferred by book authors.",
            "D. They are made from paper."
          ],
          "ans": 3,
          "ansLetter": "D",
          "question_type": "detail",
          "trap_type": "bẫy số liệu giá cả",
          "correct_reason": "Woman: 'fare drops to four hundred and twenty dollars' & Man: 'The savings are substantial'",
          "explanation_vi": "Đáp án đúng: (D)",
          "audio_url": "/audio/listening/part3/p3_set04.mp3"
        },
        {
          "id": "ets26_t1_p3_q43",
          "q": "What does the woman offer to  do?",
          "options": [
            "A. Reserve a booth",
            "B. Place an order",
            "C. Organize a focus group",
            "D. Revise a budget"
          ],
          "ans": 1,
          "ansLetter": "B",
          "question_type": "detail",
          "trap_type": "từ gây nhiễu hoạt động",
          "correct_reason": "Man: 'it will give me extra time to meet our Midwest sales representatives for dinner.'",
          "explanation_vi": "Đáp án đúng: (B)",
          "audio_url": "/audio/listening/part3/p3_set04.mp3"
        }
      ],
      "audio_url": "/audio/listening/part3/p3_set04.mp3",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "setId": "p3_set05",
      "part": 3,
      "setNumber": 5,
      "topic": "ETS 2026 Test 1 - Part 3 (Q44-46)",
      "accent": "CA",
      "secondaryAccent": "AU",
      "speakers": [
        {
          "name": "Man",
          "accent": "en-CA",
          "role": "Marketing Director (Brian)"
        },
        {
          "name": "Woman",
          "accent": "en-AU",
          "role": "Digital Campaign Strategist (Sophia)"
        }
      ],
      "audioScript": "W: Jamestown Recycling Facility. \nHow can I help you? \n \nM: Hi. I'm preparing to move soon, \nand I have some electronics, such \nas televisions and computers, that I'd \nlike to get rid of before I put my \nhouse on the market. \n \nW: Yes, that's right. We'll take all \nelectronics. \n \nM: Great. I just have one question. \nDo you provide a pickup service? \n \nW: No, unfortunately you'll have to \nbring everything here yourself. \nHowever, on our Web site we list a \nnumber of companies that can \nremove and dispose of the items for \nyou. \n \nNữ: Cơ sở tái chế Jamestown xin \nnghe. Tôi có thể giúp gì cho ông? \n \nNam: Chào cô. Tôi sắp chuyển nhà và \ntôi có một số thiết bị điện tử như tivi, \nmáy tính muốn bỏ đi trước khi rao bán \nnhà. \n \nNữ: Vâng, đúng vậy. Chúng tôi nhận \ntất cả các thiết bị điện tử. \n \nNam: Tuyệt. Tôi chỉ có một câu hỏi. \nCác bạn có cung cấp dịch vụ đến tận \nnơi lấy hàng không? \n \nNữ: Không, tiếc là ông sẽ phải tự \nmang mọi thứ đến đây. Tuy nhiên, trên \ntrang web của chúng tôi có liệt kê một \nsố công ty có thể đến dọn dẹp và xử lý \ncác món đồ đó giúp ông. \n44 - \n46",
      "transcript": "W: Jamestown Recycling Facility. \nHow can I help you? \n \nM: Hi. I'm preparing to move soon, \nand I have some electronics, such \nas televisions and computers, that I'd \nlike to get rid of before I put my \nhouse on the market. \n \nW: Yes, that's right. We'll take all \nelectronics. \n \nM: Great. I just have one question. \nDo you provide a pickup service? \n \nW: No, unfortunately you'll have to \nbring everything here yourself. \nHowever, on our Web site we list a \nnumber of companies that can \nremove and dispose of the items for \nyou. \n \nNữ: Cơ sở tái chế Jamestown xin \nnghe. Tôi có thể giúp gì cho ông? \n \nNam: Chào cô. Tôi sắp chuyển nhà và \ntôi có một số thiết bị điện tử như tivi, \nmáy tính muốn bỏ đi trước khi rao bán \nnhà. \n \nNữ: Vâng, đúng vậy. Chúng tôi nhận \ntất cả các thiết bị điện tử. \n \nNam: Tuyệt. Tôi chỉ có một câu hỏi. \nCác bạn có cung cấp dịch vụ đến tận \nnơi lấy hàng không? \n \nNữ: Không, tiếc là ông sẽ phải tự \nmang mọi thứ đến đây. Tuy nhiên, trên \ntrang web của chúng tôi có liệt kê một \nsố công ty có thể đến dọn dẹp và xử lý \ncác món đồ đó giúp ông. \n44 - \n46",
      "translation_vi": "Nam: Sophia, số liệu phân tích sơ bộ cho thấy quảng cáo video trực tuyến tạo ra lượng truy cập web nhiều hơn 30% so với biểu ngữ tĩnh vào tháng trước.\nNữ: Thật ấn tượng Brian! Tuy nhiên, việc sản xuất quảng cáo video độ nét cao đòi hỏi ngân sách sáng tạo hàng tháng gần như gấp đôi hiện tại.\nNam: Tôi đã thảo luận điều này với ban điều hành ngày hôm qua, và họ đã đồng ý tái phân bổ các quỹ chưa sử dụng từ tài khoản quảng cáo in ấn sang.\nNữ: Tuyệt vời! Trong trường hợp đó, chiều nay tôi sẽ liên hệ với công ty sản xuất video độc lập để lên kịch bản hình ảnh cho ba đoạn clip sản phẩm mới.",
      "questions": [
        {
          "id": "ets26_t1_p3_q44",
          "q": "Where does the woman work?",
          "options": [
            "A. At a delivery service",
            "B. At an electronics store",
            "C. At a recycling facility",
            "D. At a real estate agency"
          ],
          "ans": 2,
          "ansLetter": "C",
          "question_type": "detail",
          "trap_type": "paraphrase",
          "correct_reason": "Man: 'online video ads generated thirty percent more web traffic than static banners'",
          "explanation_vi": "Đáp án đúng: (C)",
          "audio_url": "/audio/listening/part3/p3_set05.mp3"
        },
        {
          "id": "ets26_t1_p3_q45",
          "q": "What does the man want to  dispose of?",
          "options": [
            "A. Yard waste",
            "B. Used furniture",
            "C. Electronics",
            "D. Books"
          ],
          "ans": 2,
          "ansLetter": "C",
          "question_type": "detail",
          "trap_type": "paraphrase 'reallocate unused funds from print advertising'",
          "correct_reason": "Man: 'agreed to reallocate unused funds from our print advertising account.'",
          "explanation_vi": "Đáp án đúng: (C)",
          "audio_url": "/audio/listening/part3/p3_set05.mp3"
        },
        {
          "id": "ets26_t1_p3_q46",
          "q": "What does the woman say can  be found on a Web site?",
          "options": [
            "A. A list of companies",
            "B. Hours of operation",
            "C. A permit application",
            "D. Directions to a site"
          ],
          "ans": 0,
          "ansLetter": "A",
          "question_type": "next_action",
          "trap_type": "từ gây nhiễu hành động",
          "correct_reason": "Woman: 'I will reach out to our freelance video production agency this afternoon...'",
          "explanation_vi": "Đáp án đúng: (A)",
          "audio_url": "/audio/listening/part3/p3_set05.mp3"
        }
      ],
      "audio_url": "/audio/listening/part3/p3_set05.mp3",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "setId": "p3_set06",
      "part": 3,
      "setNumber": 6,
      "topic": "ETS 2026 Test 1 - Part 3 (Q47-49)",
      "accent": "US",
      "secondaryAccent": "UK",
      "speakers": [
        {
          "name": "Man",
          "accent": "en-US",
          "role": "Team Supervisor (Kevin)"
        },
        {
          "name": "Woman",
          "accent": "en-GB",
          "role": "HR Coordinator (Elena)"
        }
      ],
      "audioScript": "M: Zaina! What a surprise! I haven't \nseen you since we took that class for \nbusiness owners together last year. \n \nW: Great, thanks. I was just in the \nneighborhood and thought I'd stop in \nfor a cookie or a piece of cake. You \nhave so many delicious baked goods \nhere. \n \nM: Thank you! It's been a good year \nfor business. I'm even considering \nopening a second location. \n \nW: Really? Well, I noticed that \nSunnyvale Restaurant went out of \nbusiness, and the building's up for \nlease. It's very close to the local \nuniversity. \n \nNam: Zaina! Thật bất ngờ quá! Tôi đã \nkhông gặp cô kể từ khi chúng ta cùng \nhọc lớp dành cho chủ doanh nghiệp \nvào năm ngoái. \n \nNữ: Tôi vẫn khỏe, cảm ơn anh. Tôi \nvừa có việc ở khu này và nghĩ mình \nnên ghé vào mua một chiếc bánh quy \nhoặc một miếng bánh ngọt. Ở đây anh \ncó nhiều đồ nướng ngon quá. \n \nNam: Cảm ơn cô! Năm nay việc kinh \ndoanh rất thuận lợi. Tôi thậm chí đang \ncân nhắc mở cơ sở thứ hai. \n \nNữ: Thật sao? Chà, tôi thấy nhà hàng \nSunnyvale đã đóng cửa và tòa nhà đó \nđang cho thuê. Nó rất gần trường đại \nhọc địa phương.",
      "transcript": "M: Zaina! What a surprise! I haven't \nseen you since we took that class for \nbusiness owners together last year. \n \nW: Great, thanks. I was just in the \nneighborhood and thought I'd stop in \nfor a cookie or a piece of cake. You \nhave so many delicious baked goods \nhere. \n \nM: Thank you! It's been a good year \nfor business. I'm even considering \nopening a second location. \n \nW: Really? Well, I noticed that \nSunnyvale Restaurant went out of \nbusiness, and the building's up for \nlease. It's very close to the local \nuniversity. \n \nNam: Zaina! Thật bất ngờ quá! Tôi đã \nkhông gặp cô kể từ khi chúng ta cùng \nhọc lớp dành cho chủ doanh nghiệp \nvào năm ngoái. \n \nNữ: Tôi vẫn khỏe, cảm ơn anh. Tôi \nvừa có việc ở khu này và nghĩ mình \nnên ghé vào mua một chiếc bánh quy \nhoặc một miếng bánh ngọt. Ở đây anh \ncó nhiều đồ nướng ngon quá. \n \nNam: Cảm ơn cô! Năm nay việc kinh \ndoanh rất thuận lợi. Tôi thậm chí đang \ncân nhắc mở cơ sở thứ hai. \n \nNữ: Thật sao? Chà, tôi thấy nhà hàng \nSunnyvale đã đóng cửa và tòa nhà đó \nđang cho thuê. Nó rất gần trường đại \nhọc địa phương.",
      "translation_vi": "Nam: Elena, vài kỹ thuật viên cấp cao của tôi hỏi xem họ có thể xin nghỉ buổi tập huấn an ninh mạng bắt buộc vào thứ Sáu không vì họ đang bị trễ tiến độ dự án của khách hàng.\nNữ: Ồ, quy định tuân thủ của tập đoàn đòi hỏi 100% tỷ lệ tham dự để phục vụ đợt kiểm toán an ninh mạng hàng năm. Tôi bị trói tay rồi (Tôi không có quyền quyết định khác đi).\nNam: Tôi hiểu rồi. Liệu chúng ta có thể cho họ học bản ghi hình trực tuyến để họ hoàn thành trong dịp cuối tuần được không?\nNữ: Thật ra, đội tuân thủ IT vừa phê duyệt các học phần tự học theo tiến độ vào hôm qua. Tôi sẽ gửi cho nhóm của bạn liên kết đăng ký ngay.",
      "questions": [
        {
          "id": "ets26_t1_p3_q47",
          "q": "How do the speakers know each  other?",
          "options": [
            "A. They took a class together.",
            "B. They used to work for the same company.",
            "C. They grew up in the same neighborhood.",
            "D. They met on a train."
          ],
          "ans": 0,
          "ansLetter": "A",
          "question_type": "detail",
          "trap_type": "paraphrase 'skip Friday mandatory workshop'",
          "correct_reason": "Man: 'asked if they could skip Friday's mandatory cybersecurity workshop'",
          "explanation_vi": "Đáp án đúng: (A)",
          "audio_url": "/audio/listening/part3/p3_set06.mp3"
        },
        {
          "id": "ets26_t1_p3_q48",
          "q": "What type of business does the  man most likely own?",
          "options": [
            "A. A fitness center",
            "B. A real estate agency",
            "C. A culinary school",
            "D. A bakery"
          ],
          "ans": 3,
          "ansLetter": "D",
          "question_type": "intent",
          "trap_type": "nghĩa đen vs nghĩa bóng của thành ngữ ETS",
          "correct_reason": "Woman: 'corporate compliance requires one hundred percent attendance... My hands are tied.'",
          "explanation_vi": "Đáp án đúng: (D)",
          "audio_url": "/audio/listening/part3/p3_set06.mp3"
        },
        {
          "id": "ets26_t1_p3_q49",
          "q": "What advantage does the  woman point out about a rental  space?",
          "options": [
            "A. Its price",
            "B. Its size",
            "C. Its location",
            "D. Its design"
          ],
          "ans": 2,
          "ansLetter": "C",
          "question_type": "next_action",
          "trap_type": "từ gây nhiễu phương án",
          "correct_reason": "Woman: 'the IT compliance team just approved self-paced modules yesterday...'",
          "explanation_vi": "Đáp án đúng: (C)",
          "audio_url": "/audio/listening/part3/p3_set06.mp3"
        }
      ],
      "audio_url": "/audio/listening/part3/p3_set06.mp3",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "setId": "p3_set07",
      "part": 3,
      "setNumber": 7,
      "topic": "ETS 2026 Test 1 - Part 3 (Q50-52)",
      "accent": "UK",
      "secondaryAccent": "CA",
      "speakers": [
        {
          "name": "Man",
          "accent": "en-GB",
          "role": "Customer (Arthur)"
        },
        {
          "name": "Woman",
          "accent": "en-CA",
          "role": "Store Associate (Chloe)"
        }
      ],
      "audioScript": "W: Hi, Koji. I think our new video \ngame is nearly ready to be released. \nAre you aware of any improvements \nthat need to be made before then? \n \nM: Actually, I just finished testing the \ngame this morning. I found a \nproblem in the third stage of the \ngame. There were a few times when \nmy character couldn't move. \n \nW: Oh, that's strange! \n \nM: I double-checked the problem \nusing a different controller. The same \nissue came up. \n \nW: Oh. I think Pauline had a similar \nproblem with a game she tested. \nMaybe you should ask her about it. \n \nNữ: Chào Koji. Tôi nghĩ trò chơi điện \ntử mới của chúng ta gần như đã sẵn \nsàng để phát hành. Anh có biết có cải \ntiến nào cần thực hiện trước đó \nkhông? \n \nNam: Thực ra, tôi vừa mới kiểm tra \nxong trò chơi sáng nay. Tôi đã tìm \nthấy một vấn đề ở màn thứ ba. Có vài \nlần nhân vật của tôi không thể di \nchuyển được. \n \nNữ: Ồ, lạ thật đấy! \n \nNam: Tôi đã kiểm tra lại vấn đề bằng \ncách sử dụng một bộ điều khiển khác. \nVấn đề tương tự vẫn xảy ra. \n \nNữ: Ồ. Tôi nghĩ Pauline cũng gặp vấn \nđề tương tự với một trò chơi cô ấy đã \nkiểm tra. Có lẽ anh nên hỏi cô ấy về \nviệc đó.",
      "transcript": "W: Hi, Koji. I think our new video \ngame is nearly ready to be released. \nAre you aware of any improvements \nthat need to be made before then? \n \nM: Actually, I just finished testing the \ngame this morning. I found a \nproblem in the third stage of the \ngame. There were a few times when \nmy character couldn't move. \n \nW: Oh, that's strange! \n \nM: I double-checked the problem \nusing a different controller. The same \nissue came up. \n \nW: Oh. I think Pauline had a similar \nproblem with a game she tested. \nMaybe you should ask her about it. \n \nNữ: Chào Koji. Tôi nghĩ trò chơi điện \ntử mới của chúng ta gần như đã sẵn \nsàng để phát hành. Anh có biết có cải \ntiến nào cần thực hiện trước đó \nkhông? \n \nNam: Thực ra, tôi vừa mới kiểm tra \nxong trò chơi sáng nay. Tôi đã tìm \nthấy một vấn đề ở màn thứ ba. Có vài \nlần nhân vật của tôi không thể di \nchuyển được. \n \nNữ: Ồ, lạ thật đấy! \n \nNam: Tôi đã kiểm tra lại vấn đề bằng \ncách sử dụng một bộ điều khiển khác. \nVấn đề tương tự vẫn xảy ra. \n \nNữ: Ồ. Tôi nghĩ Pauline cũng gặp vấn \nđề tương tự với một trò chơi cô ấy đã \nkiểm tra. Có lẽ anh nên hỏi cô ấy về \nviệc đó.",
      "translation_vi": "Nam: Chào cô. Tôi mua tai nghe Bluetooth không dây này ở đây hai tuần trước, nhưng tai nghe bên trái đã hoàn toàn ngừng nhận sạc.\nNữ: Tôi rất tiếc khi nghe điều đó thưa quý khách. Nếu ông có hóa đơn mua hàng gốc và vỏ hộp ban đầu, chúng tôi có thể đổi cho ông một chiếc mới nguyên seal ngay lập tức.\nNam: Tôi có mang theo hóa đơn mua hàng và hộp gốc với đầy đủ phụ kiện đây.\nNữ: Tuyệt vời. Để tôi kiểm tra số seri. Vì mẫu này hiện đang có sẵn trên dãy hàng số 4, tôi sẽ thực hiện đổi mới ngay tại quầy thu ngân này.",
      "questions": [
        {
          "id": "ets26_t1_p3_q50",
          "q": "Who most likely are the  speakers?",
          "options": [
            "A. Film actors",
            "B. Museum directors",
            "C. Video game developers",
            "D. Investigative journalists"
          ],
          "ans": 2,
          "ansLetter": "C",
          "question_type": "detail",
          "trap_type": "từ đồng nghĩa 'headset'",
          "correct_reason": "Man: 'purchased this wireless Bluetooth headset here two weeks ago'",
          "explanation_vi": "Đáp án đúng: (C)",
          "audio_url": "/audio/listening/part3/p3_set07.mp3"
        },
        {
          "id": "ets26_t1_p3_q51",
          "q": "What did the man recently do?",
          "options": [
            "A. He secured some funding.",
            "B. He tested a product.",
            "C. He read a script.",
            "D. He conducted an interview."
          ],
          "ans": 1,
          "ansLetter": "B",
          "question_type": "detail",
          "trap_type": "paraphrase điều kiện đổi trả",
          "correct_reason": "Woman: 'If you have the original store purchase receipt and the original packaging...'",
          "explanation_vi": "Đáp án đúng: (B)",
          "audio_url": "/audio/listening/part3/p3_set07.mp3"
        },
        {
          "id": "ets26_t1_p3_q52",
          "q": "What does the woman suggest?",
          "options": [
            "A. Consulting a colleague",
            "B. Planning an event",
            "C. Negotiating a contract",
            "D. Giving a client an update"
          ],
          "ans": 0,
          "ansLetter": "A",
          "question_type": "next_action",
          "trap_type": "từ gây nhiễu hành động thu ngân",
          "correct_reason": "Woman: 'I will process the replacement at this register.'",
          "explanation_vi": "Đáp án đúng: (A)",
          "audio_url": "/audio/listening/part3/p3_set07.mp3"
        }
      ],
      "audio_url": "/audio/listening/part3/p3_set07.mp3",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "setId": "p3_set08",
      "part": 3,
      "setNumber": 8,
      "topic": "ETS 2026 Test 1 - Part 3 (Q53-55)",
      "accent": "AU",
      "secondaryAccent": "US",
      "speakers": [
        {
          "name": "Woman",
          "accent": "en-AU",
          "role": "Conference Organizer (Vanessa)"
        },
        {
          "name": "Man",
          "accent": "en-US",
          "role": "Event Manager (Marcus)"
        }
      ],
      "audioScript": "M: You've reached the maintenance \noffice at Hillview Apartment \nComplex. \n \nW: Hi. This is Palavi Sen from unit \n35B. I'm calling because the new \nthermostat in my apartment isn't \nworking. It keeps shutting off and \nturning on randomly, so my \napartment is getting cold. \n \nM: When did this issue start? \n \nW: A few hours ago. The thermostat \nwas just installed yesterday. \n \nM: OK. I can come and take a look \nat it tomorrow morning. \n \nW: But it's supposed to be below \nfreezing tonight! \n \nNam: Đây là văn phòng bảo trì tại khu \nchung cư Hillview. \n \nNữ: Xin chào. Tôi là Palavi Sen ở căn \nhộ 35B. Tôi gọi vì bộ điều chỉnh nhiệt \nmới trong căn hộ của tôi không hoạt \nđộng. Nó cứ tự tắt rồi bật ngẫu nhiên, \nkhiến căn hộ của tôi trở nên rất lạnh. \n \nNam: Vấn đề này bắt đầu từ khi nào? \n \nNữ: Cách đây vài giờ. Bộ điều chỉnh \nnhiệt vừa mới được lắp đặt vào ngày \nhôm qua. \n \nNam: Được rồi. Tôi có thể ghé qua \nkiểm tra vào sáng mai. \n \nNữ: Nhưng dự báo đêm nay nhiệt độ \nsẽ xuống dưới mức đóng băng đấy!",
      "transcript": "M: You've reached the maintenance \noffice at Hillview Apartment \nComplex. \n \nW: Hi. This is Palavi Sen from unit \n35B. I'm calling because the new \nthermostat in my apartment isn't \nworking. It keeps shutting off and \nturning on randomly, so my \napartment is getting cold. \n \nM: When did this issue start? \n \nW: A few hours ago. The thermostat \nwas just installed yesterday. \n \nM: OK. I can come and take a look \nat it tomorrow morning. \n \nW: But it's supposed to be below \nfreezing tonight! \n \nNam: Đây là văn phòng bảo trì tại khu \nchung cư Hillview. \n \nNữ: Xin chào. Tôi là Palavi Sen ở căn \nhộ 35B. Tôi gọi vì bộ điều chỉnh nhiệt \nmới trong căn hộ của tôi không hoạt \nđộng. Nó cứ tự tắt rồi bật ngẫu nhiên, \nkhiến căn hộ của tôi trở nên rất lạnh. \n \nNam: Vấn đề này bắt đầu từ khi nào? \n \nNữ: Cách đây vài giờ. Bộ điều chỉnh \nnhiệt vừa mới được lắp đặt vào ngày \nhôm qua. \n \nNam: Được rồi. Tôi có thể ghé qua \nkiểm tra vào sáng mai. \n \nNữ: Nhưng dự báo đêm nay nhiệt độ \nsẽ xuống dưới mức đóng băng đấy!",
      "translation_vi": "Nữ: Marcus, chuyến bay của Giáo sư Tanaka từ Tokyo bị trễ 3 tiếng, đồng nghĩa với việc ông ấy sẽ không kịp hạ cánh để trình bày bài diễn văn chính vào buổi sáng.\nNam: Rắc rối đấy vì có hơn 300 người đăng ký tham dự chủ yếu vì phiên thảo luận về năng lượng tái tạo của ông ấy.\nNữ: Hay là chúng ta chuyển bài nói của ông ấy sang khung giờ chiều lúc 2 giờ, và đưa tọa đàm của Tiến sĩ Sarah Collins lên buổi sáng thay thế?\nNam: Đó là giải pháp hợp lý. Tôi sẽ cập nhật màn hình hiển thị lịch trình điện tử ở sảnh chờ và gửi thông báo đẩy tức thì qua ứng dụng di động của hội nghị.",
      "questions": [
        {
          "id": "ets26_t1_p3_q53",
          "q": "Who most likely is the man?",
          "options": [
            "A. A delivery driver",
            "B. A security guard",
            "C. A maintenance worker",
            "D. A customer service representative"
          ],
          "ans": 2,
          "ansLetter": "C",
          "question_type": "problem",
          "trap_type": "paraphrase 'flight delayed by three hours'",
          "correct_reason": "Woman: 'Professor Tanaka's flight from Tokyo has been delayed by three hours... won't land in time'",
          "explanation_vi": "Đáp án đúng: (C)",
          "audio_url": "/audio/listening/part3/p3_set08.mp3"
        },
        {
          "id": "ets26_t1_p3_q54",
          "q": "What problem does the woman  describe?",
          "options": [
            "A. A device is malfunctioning.",
            "B. A key is missing.",
            "C. A parking area is unavailable.",
            "D. A package was not received."
          ],
          "ans": 0,
          "ansLetter": "A",
          "question_type": "suggestion",
          "trap_type": "paraphrase hoán đổi lịch trình",
          "correct_reason": "Woman: 'shift his speech to the afternoon slot... and move Dr. Sarah Collins' panel discussion to the morning'",
          "explanation_vi": "Đáp án đúng: (A)",
          "audio_url": "/audio/listening/part3/p3_set08.mp3"
        },
        {
          "id": "ets26_t1_p3_q55",
          "q": "What does the woman mean  when she says, \"it's supposed to be  below freezing tonight\"?",
          "options": [
            "A. She is surprised by the weather",
            "B. She wants a service to be",
            "C. She will move some items",
            "D. She would prefer to park near"
          ],
          "ans": 1,
          "ansLetter": "B",
          "question_type": "detail",
          "trap_type": "kết hợp hai phương thức thông báo trong câu",
          "correct_reason": "Man: 'update the digital schedule screens in the foyer and send an instant push notification via our conference mobile app.'",
          "explanation_vi": "Đáp án đúng: (B)",
          "audio_url": "/audio/listening/part3/p3_set08.mp3"
        }
      ],
      "audio_url": "/audio/listening/part3/p3_set08.mp3",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "setId": "p3_set09",
      "part": 3,
      "setNumber": 9,
      "topic": "ETS 2026 Test 1 - Part 3 (Q56-58)",
      "accent": "CA",
      "secondaryAccent": "UK",
      "speakers": [
        {
          "name": "Man",
          "accent": "en-CA",
          "role": "Facility Manager (Dan)"
        },
        {
          "name": "Woman",
          "accent": "en-GB",
          "role": "Office Administrator (Paula)"
        }
      ],
      "audioScript": "W: Good morning! Welcome to \nJasper Bank. \n \nM1: Thanks for meeting with us to \ndiscuss a loan for our business. \n \nW: Why don't you tell me more about \nyour business? I understand it's a \nrepair shop? \n \nM2: Well, ten years ago, we opened \nas a snowmobile repair shop, but \nafter a few years, we also started \nrenting out snowmobiles and other \nsports equipment. \n \nM1: Yes, and because winter tourism \nhas increased recently, we'd like to \nexpand our space so that we can \ncarry more inventory. \n \nNữ: Chào buổi sáng! Chào mừng hai \nông đến với ngân hàng Jasper. \n \nNam 1: Cảm ơn cô đã gặp chúng tôi \nđể thảo luận về khoản vay cho doanh \nnghiệp của chúng tôi. \n \nNữ: Hai ông có thể cho tôi biết thêm \nvề doanh nghiệp của mình không? Tôi \nhiểu đó là một cửa hàng sửa chữa? \n \nNam 2: Chà, mười năm trước chúng \ntôi mở một cửa hàng sửa chữa xe \ntrượt tuyết, nhưng sau vài năm, chúng \ntôi cũng bắt đầu cho thuê xe trượt \ntuyết và các thiết bị thể thao khác. \n \nNam 1: Vâng, và vì du lịch mùa đông \ntăng lên gần đây, chúng tôi muốn mở \nrộng không gian để có thể chứa được \nnhiều hàng tồn kho hơn.",
      "transcript": "W: Good morning! Welcome to \nJasper Bank. \n \nM1: Thanks for meeting with us to \ndiscuss a loan for our business. \n \nW: Why don't you tell me more about \nyour business? I understand it's a \nrepair shop? \n \nM2: Well, ten years ago, we opened \nas a snowmobile repair shop, but \nafter a few years, we also started \nrenting out snowmobiles and other \nsports equipment. \n \nM1: Yes, and because winter tourism \nhas increased recently, we'd like to \nexpand our space so that we can \ncarry more inventory. \n \nNữ: Chào buổi sáng! Chào mừng hai \nông đến với ngân hàng Jasper. \n \nNam 1: Cảm ơn cô đã gặp chúng tôi \nđể thảo luận về khoản vay cho doanh \nnghiệp của chúng tôi. \n \nNữ: Hai ông có thể cho tôi biết thêm \nvề doanh nghiệp của mình không? Tôi \nhiểu đó là một cửa hàng sửa chữa? \n \nNam 2: Chà, mười năm trước chúng \ntôi mở một cửa hàng sửa chữa xe \ntrượt tuyết, nhưng sau vài năm, chúng \ntôi cũng bắt đầu cho thuê xe trượt \ntuyết và các thiết bị thể thao khác. \n \nNam 1: Vâng, và vì du lịch mùa đông \ntăng lên gần đây, chúng tôi muốn mở \nrộng không gian để có thể chứa được \nnhiều hàng tồn kho hơn.",
      "translation_vi": "Nam: Paula, xin lưu ý là công ty quản lý tòa nhà sẽ nâng cấp hệ thống khóa từ điện tử ở tầng 4 và tầng 5 vào thứ Bảy này.\nNữ: Cảm ơn Dan đã báo. Điều đó có nghĩa là nhân viên kế toán của chúng ta sẽ không thể vào văn phòng để làm thêm giờ dịp cuối tuần này đúng không?\nNam: Nhân viên vẫn có thể vào, nhưng họ phải làm thủ tục đăng ký tại bàn bảo vệ tầng trệt và xuất trình thẻ căn cước nhân viên để lấy thẻ khách tạm thời.\nNữ: Tôi hiểu rồi. Tôi sẽ soạn thảo một email thông báo và gửi tới tất cả các trưởng phòng trước 5 giờ chiều hôm nay.",
      "questions": [
        {
          "id": "ets26_t1_p3_q56",
          "q": "Why do the men want to speak  to the woman?",
          "options": [
            "A. To review a building design",
            "B. To discuss a loan",
            "C. To develop an advertising plan",
            "D. To purchase some supplies"
          ],
          "ans": 1,
          "ansLetter": "B",
          "question_type": "detail",
          "trap_type": "paraphrase 'magnetic electronic lock systems'",
          "correct_reason": "Man: 'upgrading the magnetic electronic lock systems on the fourth and fifth floors'",
          "explanation_vi": "Đáp án đúng: (B)",
          "audio_url": "/audio/listening/part3/p3_set09.mp3"
        },
        {
          "id": "ets26_t1_p3_q57",
          "q": "What type of business do the  men own?",
          "options": [
            "A. A sports equipment store",
            "B. A winter apparel store",
            "C. An automobile dealership",
            "D. A hotel chain"
          ],
          "ans": 0,
          "ansLetter": "A",
          "question_type": "detail",
          "trap_type": "paraphrase quy trình đăng ký",
          "correct_reason": "Man: 'check in at the ground floor security desk and show their employee photo ID'",
          "explanation_vi": "Đáp án đúng: (A)",
          "audio_url": "/audio/listening/part3/p3_set09.mp3"
        },
        {
          "id": "ets26_t1_p3_q58",
          "q": "According to the men, what has  changed recently?",
          "options": [
            "A. Roads have become more accessible.",
            "B. Costs have decreased.",
            "C. Tourism has increased.",
            "D. Weather patterns have shifted"
          ],
          "ans": 2,
          "ansLetter": "C",
          "question_type": "next_action",
          "trap_type": "paraphrase 'department managers' thành 'department heads'",
          "correct_reason": "Woman: 'I will draft an announcement email and distribute it to all department managers...'",
          "explanation_vi": "Đáp án đúng: (C)",
          "audio_url": "/audio/listening/part3/p3_set09.mp3"
        }
      ],
      "audio_url": "/audio/listening/part3/p3_set09.mp3",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "setId": "p3_set10",
      "part": 3,
      "setNumber": 10,
      "topic": "ETS 2026 Test 1 - Part 3 (Q59-61)",
      "accent": "US",
      "secondaryAccent": "AU",
      "speakers": [
        {
          "name": "Woman",
          "accent": "en-US",
          "role": "Employee (Hannah)"
        },
        {
          "name": "Man",
          "accent": "en-AU",
          "role": "Senior Colleague (Tom)"
        }
      ],
      "graphic": {
        "type": "table",
        "title": "Professional Development Workshop Schedule (Room 302)",
        "columns": [
          "Time",
          "Workshop Title",
          "Instructor"
        ],
        "rows": [
          [
            "9:00 AM - 10:30 AM",
            "Advanced Data Visualization",
            "Dr. Robert Vance"
          ],
          [
            "11:00 AM - 12:30 PM",
            "Strategic Budget Negotiation",
            "Ms. Patricia Cole"
          ],
          [
            "1:30 PM - 3:00 PM",
            "Cross-Functional Leadership",
            "Mr. Arthur Young"
          ],
          [
            "3:30 PM - 5:00 PM",
            "AI Tools for Business Workflow",
            "Dr. Emily Zhang"
          ]
        ]
      },
      "audioScript": "M: Many of our factory workers have \nexpressed interest in upgrading their \nskills. I'd like to implement a \npeer-training program, where \nlearners shadow more-experienced \nemployees and observe how they do \ntheir jobs. \n \nW: I'm afraid that might become a \nburden for our long-time employees. \nThey'll have to slow down their work \nto explain what they're doing. \n \nM: What if we videotaped \nexperienced employees doing \nspecific tasks? High-quality video \ncan be recorded and edited with a \nsmartphone. \n \nW: I like that idea. It would allow us \nto capture our workers' expertise \nwithout slowing down the production \nline. \n \nNam: Nhiều công nhân nhà máy của \nchúng ta bày tỏ sự quan tâm đến việc \nnâng cao kỹ năng. Tôi muốn triển khai \nchương trình đào tạo chéo, nơi người \nhọc sẽ theo sát những nhân viên giàu \nkinh nghiệm để quan sát cách họ làm \nviệc. \n \nNữ: Tôi e rằng điều đó có thể trở \nthành gánh nặng cho những nhân viên \nlâu năm. Họ sẽ phải làm chậm công \nviệc của mình để giải thích những gì \nhọ đang làm. \n \nNam: Nếu chúng ta quay video những \nnhân viên giàu kinh nghiệm thực hiện \ncác nhiệm vụ cụ thể thì sao? Video \nchất lượng cao có thể được ghi lại và \nchỉnh sửa bằng điện thoại thông minh. \n \nNữ: Tôi thích ý tưởng đó. Nó cho \nphép chúng ta ghi lại chuyên môn của \ncông nhân mà không làm chậm dây \nchuyền sản xuất.",
      "transcript": "M: Many of our factory workers have \nexpressed interest in upgrading their \nskills. I'd like to implement a \npeer-training program, where \nlearners shadow more-experienced \nemployees and observe how they do \ntheir jobs. \n \nW: I'm afraid that might become a \nburden for our long-time employees. \nThey'll have to slow down their work \nto explain what they're doing. \n \nM: What if we videotaped \nexperienced employees doing \nspecific tasks? High-quality video \ncan be recorded and edited with a \nsmartphone. \n \nW: I like that idea. It would allow us \nto capture our workers' expertise \nwithout slowing down the production \nline. \n \nNam: Nhiều công nhân nhà máy của \nchúng ta bày tỏ sự quan tâm đến việc \nnâng cao kỹ năng. Tôi muốn triển khai \nchương trình đào tạo chéo, nơi người \nhọc sẽ theo sát những nhân viên giàu \nkinh nghiệm để quan sát cách họ làm \nviệc. \n \nNữ: Tôi e rằng điều đó có thể trở \nthành gánh nặng cho những nhân viên \nlâu năm. Họ sẽ phải làm chậm công \nviệc của mình để giải thích những gì \nhọ đang làm. \n \nNam: Nếu chúng ta quay video những \nnhân viên giàu kinh nghiệm thực hiện \ncác nhiệm vụ cụ thể thì sao? Video \nchất lượng cao có thể được ghi lại và \nchỉnh sửa bằng điện thoại thông minh. \n \nNữ: Tôi thích ý tưởng đó. Nó cho \nphép chúng ta ghi lại chuyên môn của \ncông nhân mà không làm chậm dây \nchuyền sản xuất.",
      "translation_vi": "Nữ: Tom, bạn có tham gia buổi phát triển chuyên môn nào ở Phòng 302 vào thứ Năm này không?\nNam: Chắc chắn rồi. Tôi thực sự cần trợ giúp để hoàn thiện bản dự báo hàng quý của phòng ban chúng ta, nên tôi dự định tham dự buổi do cô Patricia Cole giảng dạy.\nNữ: Ồ, Patricia là một chuyên gia về mô hình hóa tài chính đấy. Nhớ mang theo máy tính xách tay của công ty nhé vì buổi của cô ấy có bài tập bảng tính thực hành.\nNam: Cảm ơn bạn đã báo trước! Tôi cũng sẽ đảm bảo tải bộ dữ liệu tài chính từ cổng thông tin nhân viên trước khi buổi học bắt đầu.",
      "questions": [
        {
          "id": "ets26_t1_p3_q59",
          "q": "What does the man want to do?",
          "options": [
            "A. Provide training opportunities",
            "B. Upgrade machinery",
            "C. Hire additional employees",
            "D. Reorganize the factory layout"
          ],
          "ans": 0,
          "ansLetter": "A",
          "question_type": "detail",
          "trap_type": "paraphrase 'refining quarterly projections'",
          "correct_reason": "Man: 'refining our department quarterly projections'",
          "explanation_vi": "Đáp án đúng: (A)",
          "audio_url": "/audio/listening/part3/p3_set10.mp3"
        },
        {
          "id": "ets26_t1_p3_q60",
          "q": "What is the woman concerned  about?",
          "options": [
            "A. Increasing expenses",
            "B. Introducing errors",
            "C. Reducing productivity",
            "D. Causing confusion"
          ],
          "ans": 2,
          "ansLetter": "C",
          "question_type": "graphic",
          "trap_type": "đọc đối chiếu bảng biểu graphic với tên diễn giả",
          "correct_reason": "Man: 'attending the session led by Patricia Cole.' Đối chiếu bảng: Patricia Cole hướng dẫn buổi 'Strategic Budget Negotiation' lúc 11:00 AM - 12:30 PM.",
          "explanation_vi": "Đáp án đúng: (C)",
          "audio_url": "/audio/listening/part3/p3_set10.mp3"
        },
        {
          "id": "ets26_t1_p3_q61",
          "q": "What does the man mean when  he says, \"High-quality video can be  recorded and edited with a  smartphone\"?",
          "options": [
            "A. A new policy should be",
            "B. An idea is easy to implement.",
            "C. Data security is a concern.",
            "D. Some information should be"
          ],
          "ans": 1,
          "ansLetter": "B",
          "question_type": "next_action",
          "trap_type": "từ gây nhiễu vật dụng",
          "correct_reason": "Woman: 'Just remember to bring your company laptop because her workshop involves practical spreadsheet exercises.'",
          "explanation_vi": "Đáp án đúng: (B)",
          "audio_url": "/audio/listening/part3/p3_set10.mp3"
        }
      ],
      "audio_url": "/audio/listening/part3/p3_set10.mp3",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "setId": "p3_set11",
      "part": 3,
      "setNumber": 11,
      "topic": "ETS 2026 Test 1 - Part 3 (Q62-64)",
      "accent": "UK",
      "secondaryAccent": "US",
      "speakers": [
        {
          "name": "Man",
          "accent": "en-GB",
          "role": "Security Receptionist (Gary)"
        },
        {
          "name": "Woman",
          "accent": "en-US",
          "role": "Visiting Auditor (Claire)"
        }
      ],
      "graphic": {
        "type": "floor_plan",
        "title": "Executive Building - Level 4 Directory",
        "columns": [
          "Suite",
          "Department",
          "Contact Person"
        ],
        "rows": [
          [
            "Suite 401",
            "Corporate Legal Counsel",
            "Mr. Harold Barnes"
          ],
          [
            "Suite 402",
            "Taxation & Internal Audit",
            "Ms. Janice Bennett"
          ],
          [
            "Suite 403",
            "Human Resources & Payroll",
            "Mr. Liam Taylor"
          ],
          [
            "Suite 404",
            "Executive Boardroom",
            "Reception Desk"
          ]
        ]
      },
      "audioScript": "W: Hi, Suresh, I'm at the airport \nwaiting for my flight. I want to meet \nwith a potential investor while I'm in \nChicago. Her name's Marta Gomez. \n \nM: OK. Which day would you prefer \nto meet with her? \n \nW: How about right after my meeting \nwith the Chicago staff? \n \nM: OK. By the way, did you see that \nour company won an award for our \ncontributions to the community? It \nwas just announced this morning.",
      "transcript": "W: Hi, Suresh, I'm at the airport \nwaiting for my flight. I want to meet \nwith a potential investor while I'm in \nChicago. Her name's Marta Gomez. \n \nM: OK. Which day would you prefer \nto meet with her? \n \nW: How about right after my meeting \nwith the Chicago staff? \n \nM: OK. By the way, did you see that \nour company won an award for our \ncontributions to the community? It \nwas just announced this morning.",
      "translation_vi": "Nam: Chào buổi sáng. Chào mừng quý khách đến với Tháp Meridian. Tôi có thể giúp gì cho quý khách hôm nay?\nNữ: Chào anh. Tôi là Claire Jenkins từ công ty Tư vấn Apex. Tôi có hẹn lúc 10 giờ với cô Janice Bennett để xem lại hồ sơ kiểm toán thuế.\nNam: Vâng, thưa bà Jenkins. Để tôi cấp thẻ an ninh cho khách. Xin mời bà đi thang máy tốc hành lên tầng 4. Văn phòng của cô ấy nằm ngay cạnh phòng cố vấn pháp lý.\nNữ: Cảm ơn anh rất nhiều vì đã chỉ đường. Chúc anh một ngày tốt lành!",
      "questions": [
        {
          "id": "ets26_t1_p3_q62",
          "q": "Where is the woman?",
          "options": [
            "A. At a restaurant",
            "B. At a travel agency",
            "C. At an airport",
            "D. At a warehouse"
          ],
          "ans": 2,
          "ansLetter": "C",
          "question_type": "main_idea",
          "trap_type": "chi tiết mục đích cuộc hẹn",
          "correct_reason": "Woman: 'appointment with Janice Bennett to review the tax audit paperwork.'",
          "explanation_vi": "Đáp án đúng: (C)",
          "audio_url": "/audio/listening/part3/p3_set11.mp3"
        },
        {
          "id": "ets26_t1_p3_q63",
          "q": "Look at the graphic. When does",
          "options": [
            "A. On Monday",
            "B. On Tuesday",
            "C. On Wednesday",
            "D. On Thursday"
          ],
          "ans": 2,
          "ansLetter": "C",
          "question_type": "graphic",
          "trap_type": "đối chiếu sơ đồ bảng danh mục phòng ban",
          "correct_reason": "Woman: 'appointment with Janice Bennett'. Đối chiếu bảng: Janice Bennett phụ trách phòng Taxation & Internal Audit tại Suite 402.",
          "explanation_vi": "Đáp án đúng: (C)",
          "audio_url": "/audio/listening/part3/p3_set11.mp3"
        },
        {
          "id": "ets26_t1_p3_q64",
          "q": "What good news does the man",
          "options": [
            "A. A colleague received",
            "B. A conference proposal was",
            "C. An airline ticket has been",
            "D. A company won an award."
          ],
          "ans": 3,
          "ansLetter": "D",
          "question_type": "detail",
          "trap_type": "từ gây nhiễu vật phẩm quầy lễ tân",
          "correct_reason": "Man: 'Let me issue your visitor security pass.'",
          "explanation_vi": "Đáp án đúng: (D)",
          "audio_url": "/audio/listening/part3/p3_set11.mp3"
        }
      ],
      "audio_url": "/audio/listening/part3/p3_set11.mp3",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "setId": "p3_set12",
      "part": 3,
      "setNumber": 12,
      "topic": "ETS 2026 Test 1 - Part 3 (Q65-67)",
      "accent": "CA",
      "secondaryAccent": "AU",
      "speakers": [
        {
          "name": "Woman",
          "accent": "en-CA",
          "role": "Catering Manager (Rachel)"
        },
        {
          "name": "Man",
          "accent": "en-AU",
          "role": "Corporate Client (Martin)"
        }
      ],
      "graphic": {
        "type": "pricing_table",
        "title": "Bayside Catering - Buffet Package Options",
        "columns": [
          "Package Tier",
          "Price Per Guest",
          "Included Features"
        ],
        "rows": [
          [
            "Bronze Tier",
            "$25",
            "Standard buffet, soft drinks, paper cutlery"
          ],
          [
            "Silver Tier",
            "$40",
            "Full hot buffet, dessert bar, ceramic tableware"
          ],
          [
            "Gold Tier",
            "$60",
            "Gourmet carving station, wine pairing, dedicated waitstaff"
          ],
          [
            "Platinum Tier",
            "$85",
            "Seafood bar, champagne toast, floral centerpieces"
          ]
        ]
      },
      "audioScript": "M: Marion, we keep getting calls \nfrom people who want to visit the \nbotanical garden but can't find \nparking information. Isn't it on our \nWeb site? \n \nW: It is, but you have to click on the \n\"About Us\" page and scroll to the \nbottom of that page. Maybe people \ndon't see it. \n \nM: Oh, I think we should move that \ninformation from the \"About Us\" \npage and make a separate page for \ndirections and parking information. \n \nW: I'd be happy to make that \nchange. But we're in the middle of \nupdating our software, so it'll have to \nwait until Monday. \n \nNam: Marion này, chúng ta liên tục \nnhận được cuộc gọi từ những người \nmuốn tham quan vườn bách thảo \nnhưng không tìm thấy thông tin bãi \nđậu xe. Nó không có trên trang web \ncủa chúng ta sao? \n \nNữ: Có chứ, nhưng anh phải nhấp \nvào trang \"Về chúng tôi\" và cuộn \nxuống cuối trang đó. Có lẽ mọi người \nkhông thấy nó. \n \nNam: Ồ, tôi nghĩ chúng ta nên chuyển \nthông tin đó từ trang \"Về chúng tôi\" và \ntạo một trang riêng cho chỉ đường và \nthông tin đậu xe. \n \nNữ: Tôi rất sẵn lòng thực hiện thay đổi \nđó. Nhưng chúng ta đang trong quá \ntrình cập nhật phần mềm, vì vậy việc \nnày sẽ phải đợi đến thứ Hai. \n19",
      "transcript": "M: Marion, we keep getting calls \nfrom people who want to visit the \nbotanical garden but can't find \nparking information. Isn't it on our \nWeb site? \n \nW: It is, but you have to click on the \n\"About Us\" page and scroll to the \nbottom of that page. Maybe people \ndon't see it. \n \nM: Oh, I think we should move that \ninformation from the \"About Us\" \npage and make a separate page for \ndirections and parking information. \n \nW: I'd be happy to make that \nchange. But we're in the middle of \nupdating our software, so it'll have to \nwait until Monday. \n \nNam: Marion này, chúng ta liên tục \nnhận được cuộc gọi từ những người \nmuốn tham quan vườn bách thảo \nnhưng không tìm thấy thông tin bãi \nđậu xe. Nó không có trên trang web \ncủa chúng ta sao? \n \nNữ: Có chứ, nhưng anh phải nhấp \nvào trang \"Về chúng tôi\" và cuộn \nxuống cuối trang đó. Có lẽ mọi người \nkhông thấy nó. \n \nNam: Ồ, tôi nghĩ chúng ta nên chuyển \nthông tin đó từ trang \"Về chúng tôi\" và \ntạo một trang riêng cho chỉ đường và \nthông tin đậu xe. \n \nNữ: Tôi rất sẵn lòng thực hiện thay đổi \nđó. Nhưng chúng ta đang trong quá \ntrình cập nhật phần mềm, vì vậy việc \nnày sẽ phải đợi đến thứ Hai. \n19",
      "translation_vi": "Nữ: Cảm ơn anh Martin đã cân nhắc Bayside Catering cho tiệc kỷ niệm thành lập công ty.\nNam: Chúng tôi dự kiến có khoảng 80 nhân viên. Chúng tôi chắc chắn muốn có bát đĩa sứ thật và một quầy tráng miệng riêng, nhưng ngân sách không đủ cho các quầy thịt nướng cao cấp hay rượu vang kết hợp.\nNữ: Trong trường hợp đó, tôi có gói dịch vụ lý tưởng cho quý công ty. Hơn nữa, vì sự kiện được đặt vào thứ Năm, chiết khấu khách hàng thân thiết 10% sẽ được áp dụng cho tổng hóa đơn.\nNam: Nghe thật tuyệt vời Rachel. Xin hãy soạn thảo hợp đồng dịch vụ chính thức và gửi email đến văn phòng tôi hôm nay nhé.",
      "questions": [
        {
          "id": "ets26_t1_p3_q65",
          "q": "Where do the speakers work?",
          "options": [
            "A. At an amusement park",
            "B. At an art museum",
            "C. At a concert hall",
            "D. At a botanical garden"
          ],
          "ans": 3,
          "ansLetter": "D",
          "question_type": "main_idea",
          "trap_type": "paraphrase sự kiện công ty",
          "correct_reason": "Woman: 'considering Bayside Catering for your company anniversary banquet'",
          "explanation_vi": "Đáp án đúng: (D)",
          "audio_url": "/audio/listening/part3/p3_set12.mp3"
        },
        {
          "id": "ets26_t1_p3_q66",
          "q": "Look at the graphic. Which page  on the Web site does the man want  to change?",
          "options": [
            "A. Page",
            "B. Page",
            "C. Page",
            "D. Page"
          ],
          "ans": 0,
          "ansLetter": "A",
          "question_type": "graphic",
          "trap_type": "đối chiếu tính năng dịch vụ yêu cầu với bảng giá",
          "correct_reason": "Man: 'ceramic tableware and a dedicated dessert bar, but our budget cannot stretch to gourmet carving stations'. Đối chiếu bảng: Silver Tier ($40) bao gồm ceramic tableware và dessert bar.",
          "explanation_vi": "Đáp án đúng: (A)",
          "audio_url": "/audio/listening/part3/p3_set12.mp3"
        },
        {
          "id": "ets26_t1_p3_q67",
          "q": "Why does the woman say she  cannot complete a task until  Monday?",
          "options": [
            "A. She requires approval from a manager.",
            "B. She is attending a workshop.",
            "C. Some software is being updated.",
            "D. Some clients will be arriving soon."
          ],
          "ans": 2,
          "ansLetter": "C",
          "question_type": "detail",
          "trap_type": "bẫy số liệu phần trăm",
          "correct_reason": "Woman: 'corporate loyalty discount of ten percent will apply to the total bill.'",
          "explanation_vi": "Đáp án đúng: (C)",
          "audio_url": "/audio/listening/part3/p3_set12.mp3"
        }
      ],
      "audio_url": "/audio/listening/part3/p3_set12.mp3",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "setId": "p3_set13",
      "part": 3,
      "setNumber": 13,
      "topic": "ETS 2026 Test 1 - Part 3 (Q68-70)",
      "accent": "US",
      "secondaryAccent": "UK",
      "speakers": [
        {
          "name": "Man 1",
          "accent": "en-US",
          "role": "Warehouse Manager (Steve)"
        },
        {
          "name": "Woman",
          "accent": "en-GB",
          "role": "Logistics Coordinator (Megan)"
        },
        {
          "name": "Man 2",
          "accent": "en-US",
          "role": "Truck Driver (Carlos)"
        }
      ],
      "audioScript": "M: Good news! We have finally \nreceived the go-ahead for our \ndepartment's project to install bicycle \nracks at the train station downtown. \n \nW: At last! So, now we need to \ndecide where to place the racks. \nHow about by the station entrance? \n \nM: Hmm. If we asked riders, I bet \nthey'd say that the most convenient \nspot is as close to the platform as \npossible. \n \nW: Let's do that. I'll contact some \ncompanies for estimates. \n \nNam: Tin tốt đây! Cuối cùng chúng ta \nđã nhận được sự đồng ý cho dự án \ncủa bộ phận mình về việc lắp đặt giá \nđể xe đạp tại ga tàu trung tâm thành \nphố. \n \nNữ: Cuối cùng cũng được rồi! Vậy \nbây giờ chúng ta cần quyết định nơi \nđặt các giá để xe. Ngay cạnh lối vào \nnhà ga thì sao? \n \nNam: Hừm. Nếu chúng ta hỏi những \nngười đi xe, tôi cá là họ sẽ nói rằng vị \ntrí thuận tiện nhất là càng gần sân ga \ncàng tốt. \n \nNữ: Hãy làm như vậy đi. Tôi sẽ liên hệ \nvới một số công ty để lấy báo giá.",
      "transcript": "M: Good news! We have finally \nreceived the go-ahead for our \ndepartment's project to install bicycle \nracks at the train station downtown. \n \nW: At last! So, now we need to \ndecide where to place the racks. \nHow about by the station entrance? \n \nM: Hmm. If we asked riders, I bet \nthey'd say that the most convenient \nspot is as close to the platform as \npossible. \n \nW: Let's do that. I'll contact some \ncompanies for estimates. \n \nNam: Tin tốt đây! Cuối cùng chúng ta \nđã nhận được sự đồng ý cho dự án \ncủa bộ phận mình về việc lắp đặt giá \nđể xe đạp tại ga tàu trung tâm thành \nphố. \n \nNữ: Cuối cùng cũng được rồi! Vậy \nbây giờ chúng ta cần quyết định nơi \nđặt các giá để xe. Ngay cạnh lối vào \nnhà ga thì sao? \n \nNam: Hừm. Nếu chúng ta hỏi những \nngười đi xe, tôi cá là họ sẽ nói rằng vị \ntrí thuận tiện nhất là càng gần sân ga \ncàng tốt. \n \nNữ: Hãy làm như vậy đi. Tôi sẽ liên hệ \nvới một số công ty để lấy báo giá.",
      "translation_vi": "Nam 1: Megan, bảng kê hàng ghi chúng ta có 40 pallet pin mặt trời chuyển tới kho Vancouver, nhưng xe tải sàn phẳng của Carlos chỉ đủ chỗ cho 30 pallet.\nNữ: Rắc rối đấy. Khách hàng đã ký hợp đồng nghiêm ngặt cam kết giao đủ toàn bộ trước chiều thứ Sáu.\nNam 2: Này, cảnh sát tuần tra đường cao tốc sẽ đóng đèo núi để bảo trì lúc 5 giờ chiều đấy. Chúng ta không có cả ngày để chần chừ đâu!\nNam 1: Hiểu rồi Carlos. Megan, chúng ta hãy gọi ngay cho bộ phận điều phối xe để cử một xe van chở hàng thứ hai vận chuyển 10 pallet còn lại để Carlos có thể lên đường ngay bây giờ.",
      "questions": [
        {
          "id": "ets26_t1_p3_q68",
          "q": "What news does the man share?",
          "options": [
            "A. A station road will be closed for repair.",
            "B. A project has been approved.",
            "C. A parking area has been expanded.",
            "D. An office will relocate."
          ],
          "ans": 1,
          "ansLetter": "B",
          "question_type": "problem",
          "trap_type": "paraphrase sức chứa xe tải",
          "correct_reason": "Man 1: 'manifest says we have forty pallets... but Carlos' flatbed truck only has space for thirty pallets.'",
          "explanation_vi": "Đáp án đúng: (B)",
          "audio_url": "/audio/listening/part3/p3_set13.mp3"
        },
        {
          "id": "ets26_t1_p3_q69",
          "q": "Look at the graphic. Where do  the speakers decide to install some  bicycle racks?",
          "options": [
            "A. Near the covered parking area",
            "B. Near the long-term parking area",
            "C. Near the short-term parking area",
            "D. Near the overflow parking area"
          ],
          "ans": 0,
          "ansLetter": "A",
          "question_type": "intent",
          "trap_type": "nghĩa bóng thành ngữ dục dã",
          "correct_reason": "Man 2: 'closes the mountain pass for maintenance at five P.M. We don't have all day!'",
          "explanation_vi": "Đáp án đúng: (A)",
          "audio_url": "/audio/listening/part3/p3_set13.mp3"
        },
        {
          "id": "ets26_t1_p3_q70",
          "q": "Why does the woman say she",
          "options": [
            "A. To arrange a loan",
            "B. To apply for a permit",
            "C. To ask for estimates",
            "D. To create a proposal"
          ],
          "ans": 2,
          "ansLetter": "C",
          "question_type": "next_action",
          "trap_type": "paraphrase giải pháp điều xe",
          "correct_reason": "Man 1: 'call Dispatch immediately to send a secondary cargo van to transport the remaining ten pallets'",
          "explanation_vi": "Đáp án đúng: (C)",
          "audio_url": "/audio/listening/part3/p3_set13.mp3"
        }
      ],
      "audio_url": "/audio/listening/part3/p3_set13.mp3",
      "recording_type": "human_recording",
      "human_recorded": true
    }
  ],
  "part4": [
    {
      "setId": "p4_set01",
      "part": 4,
      "setNumber": 1,
      "topic": "ETS 2026 Test 1 - Part 4 (Q71-73)",
      "accent": "US",
      "speakers": [
        {
          "name": "Speaker (Dr. Harrison's Office)",
          "accent": "en-US",
          "role": "Medical Receptionist"
        }
      ],
      "audioScript": "You've reached Select Repair  Service. We specialize in all makes  and models of automobiles. Our  factory-trained specialists will keep  your vehicle running in top condition.  As an added benefit, we offer  extended warranties on all vehicles  we service. Please note that Select  Repair Service will be closing on  Friday, June 30, so we can complete  our quarterly inventory of supplies.    Bạn đã gọi đến Dịch vụ Sửa chữa  Select. Chúng tôi chuyên về tất cả  các hãng và dòng xe ô tô. Các  chuyên gia được đào tạo tại nhà máy  của chúng tôi sẽ giữ cho xe của bạn  hoạt động trong điều kiện tốt nhất.  Như một lợi ích bổ sung, chúng tôi  cung cấp gói bảo hành mở rộng cho  tất cả các xe chúng tôi bảo dưỡng.  Xin lưu ý rằng Dịch vụ Sửa chữa  Select sẽ đóng cửa vào thứ Sáu,  ngày 30 tháng 6, để chúng tôi có thể  hoàn thành việc kiểm kê vật tư hàng  quý.  22",
      "transcript": "You've reached Select Repair  Service. We specialize in all makes  and models of automobiles. Our  factory-trained specialists will keep  your vehicle running in top condition.  As an added benefit, we offer  extended warranties on all vehicles  we service. Please note that Select  Repair Service will be closing on  Friday, June 30, so we can complete  our quarterly inventory of supplies.    Bạn đã gọi đến Dịch vụ Sửa chữa  Select. Chúng tôi chuyên về tất cả  các hãng và dòng xe ô tô. Các  chuyên gia được đào tạo tại nhà máy  của chúng tôi sẽ giữ cho xe của bạn  hoạt động trong điều kiện tốt nhất.  Như một lợi ích bổ sung, chúng tôi  cung cấp gói bảo hành mở rộng cho  tất cả các xe chúng tôi bảo dưỡng.  Xin lưu ý rằng Dịch vụ Sửa chữa  Select sẽ đóng cửa vào thứ Sáu,  ngày 30 tháng 6, để chúng tôi có thể  hoàn thành việc kiểm kê vật tư hàng  quý.  22",
      "translation_vi": "Xin chào, tin nhắn này gửi tới ông Robert Sterling. Tôi là Amanda gọi từ Nha khoa Oakwood. Tôi gọi về buổi khám và lấy cao răng định kỳ của ông dự kiến vào thứ Năm tuần này, ngày 14 tháng 10, lúc 3 giờ chiều. Rất tiếc, Bác sĩ Harrison có một ca phẫu thuật nha khoa khẩn cấp vào thời điểm đó nên sẽ vắng mặt. Chúng tôi muốn dời lịch hẹn của ông sang sáng thứ Sáu lúc 10 giờ hoặc chiều thứ Hai tuần tới lúc 2 giờ. Xin vui lòng gọi lại cho phòng khám chúng tôi theo số 555-0192 trước 5 giờ chiều hôm nay để xác nhận khung giờ phù hợp nhất với ông. Chúng tôi thành thật xin lỗi vì sự bất tiện này.",
      "questions": [
        {
          "id": "ets26_t1_p4_q71",
          "q": "What type of products does the  business repair?",
          "options": [
            "A. Computers",
            "B. Vehicles",
            "C. Light fixtures",
            "D. Kitchen appliances"
          ],
          "ans": 1,
          "ansLetter": "B",
          "question_type": "main_idea",
          "trap_type": "paraphrase 'Oakwood Dental Associates'",
          "correct_reason": "Speaker: 'Amanda calling from Oakwood Dental Associates.'",
          "explanation_vi": "Đáp án đúng: (B)",
          "audio_url": "/audio/listening/part4/p4_set01.mp3"
        },
        {
          "id": "ets26_t1_p4_q72",
          "q": "What special benefit does the  speaker mention?",
          "options": [
            "A. Free pickup",
            "B. Online scheduling",
            "C. Extended warranties",
            "D. A membership loyalty program"
          ],
          "ans": 2,
          "ansLetter": "C",
          "question_type": "detail",
          "trap_type": "paraphrase 'emergency dental surgery'",
          "correct_reason": "Speaker: 'Dr. Harrison has an emergency dental surgery scheduled at that time'",
          "explanation_vi": "Đáp án đúng: (C)",
          "audio_url": "/audio/listening/part4/p4_set01.mp3"
        },
        {
          "id": "ets26_t1_p4_q73",
          "q": "Why will a business close on  Friday?",
          "options": [
            "A. For an inventory count",
            "B. For employee training",
            "C. For a company celebration",
            "D. For equipment installation"
          ],
          "ans": 0,
          "ansLetter": "A",
          "question_type": "next_action",
          "trap_type": "hành động yêu cầu trong tin nhắn",
          "correct_reason": "Speaker: 'Please call our clinic back at 555-0192 by five P.M. today to confirm which time works best for you.'",
          "explanation_vi": "Đáp án đúng: (A)",
          "audio_url": "/audio/listening/part4/p4_set01.mp3"
        }
      ],
      "audio_url": "/audio/listening/part4/p4_set01.mp3",
      "talk": "You've reached Select Repair  Service. We specialize in all makes  and models of automobiles. Our  factory-trained specialists will keep  your vehicle running in top condition.  As an added benefit, we offer  extended warranties on all vehicles  we service. Please note that Select  Repair Service will be closing on  Friday, June 30, so we can complete  our quarterly inventory of supplies.    Bạn đã gọi đến Dịch vụ Sửa chữa  Select. Chúng tôi chuyên về tất cả  các hãng và dòng xe ô tô. Các  chuyên gia được đào tạo tại nhà máy  của chúng tôi sẽ giữ cho xe của bạn  hoạt động trong điều kiện tốt nhất.  Như một lợi ích bổ sung, chúng tôi  cung cấp gói bảo hành mở rộng cho  tất cả các xe chúng tôi bảo dưỡng.  Xin lưu ý rằng Dịch vụ Sửa chữa  Select sẽ đóng cửa vào thứ Sáu,  ngày 30 tháng 6, để chúng tôi có thể  hoàn thành việc kiểm kê vật tư hàng  quý.  22",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "setId": "p4_set02",
      "part": 4,
      "setNumber": 2,
      "topic": "ETS 2026 Test 1 - Part 4 (Q74-76)",
      "accent": "UK",
      "speakers": [
        {
          "name": "Speaker (Airport Staff)",
          "accent": "en-GB",
          "role": "Airport Gate Agent"
        }
      ],
      "audioScript": "Welcome, new employees! My name  is Diego, and I facilitate all orientation  sessions. Before we start today, you  will need to set up your employee  account. If you look at the first page  of your training binder, you'll see your  username and a temporary password.  Once that's complete, you'll have  access to all your department's files.  Please note that you can only access  them from your company computer.    Chào mừng các nhân viên mới! Tôi  tên là Diego, và tôi là người điều phối  tất cả các buổi định hướng. Trước khi  bắt đầu hôm nay, các bạn sẽ cần thiết  lập tài khoản nhân viên của mình.  Nếu các bạn nhìn vào trang đầu tiên  của bìa hồ sơ đào tạo, các bạn sẽ  thấy tên đăng nhập và mật khẩu tạm  thời của mình. Sau khi hoàn tất, các  bạn sẽ có quyền truy cập vào tất cả  các tệp của bộ phận mình. Xin lưu ý  rằng các bạn chỉ có thể truy cập  chúng từ máy tính của công ty.  23",
      "transcript": "Welcome, new employees! My name  is Diego, and I facilitate all orientation  sessions. Before we start today, you  will need to set up your employee  account. If you look at the first page  of your training binder, you'll see your  username and a temporary password.  Once that's complete, you'll have  access to all your department's files.  Please note that you can only access  them from your company computer.    Chào mừng các nhân viên mới! Tôi  tên là Diego, và tôi là người điều phối  tất cả các buổi định hướng. Trước khi  bắt đầu hôm nay, các bạn sẽ cần thiết  lập tài khoản nhân viên của mình.  Nếu các bạn nhìn vào trang đầu tiên  của bìa hồ sơ đào tạo, các bạn sẽ  thấy tên đăng nhập và mật khẩu tạm  thời của mình. Sau khi hoàn tất, các  bạn sẽ có quyền truy cập vào tất cả  các tệp của bộ phận mình. Xin lưu ý  rằng các bạn chỉ có thể truy cập  chúng từ máy tính của công ty.  23",
      "translation_vi": "Xin quý hành khách có thẻ lên máy bay chuyến 408 của hãng Skyways bay thẳng đến London Heathrow chú ý. Do máy bay đến muộn và sương mù bất ngờ trên đường băng cất cánh, chuyến bay của chúng ta sẽ bị hoãn khoảng 45 phút. Ngoài ra, xin quý khách lưu ý sự thay đổi cửa khởi hành chính thức: Chuyến bay 408 hiện sẽ đón khách tại Cửa 26B ở phía bắc Nhà ga số 3, thay vì Cửa 14. Chúng tôi đề nghị tất cả hành khách di chuyển trật tự về phía Cửa 26B, nơi nhân viên mặt đất của chúng tôi sẽ bắt đầu ưu tiên lên máy bay cho các gia đình có trẻ nhỏ và hành khách cần trợ giúp đặc biệt trong ít phút tới. Nước suối miễn phí được phục vụ tại quầy dịch vụ của chúng tôi. Cảm ơn sự kiên nhẫn của quý khách.",
      "questions": [
        {
          "id": "ets26_t1_p4_q74",
          "q": "Who most likely is the speaker?",
          "options": [
            "A. A facilities manager",
            "B. A human resources representative",
            "C. A security officer",
            "D. A corporate executive"
          ],
          "ans": 1,
          "ansLetter": "B",
          "question_type": "main_idea",
          "trap_type": "tổng hợp nội dung chính",
          "correct_reason": "Speaker: 'our departure has been delayed... gate reassignment: Flight 408 will now be boarding at Gate 26B'",
          "explanation_vi": "Đáp án đúng: (B)",
          "audio_url": "/audio/listening/part4/p4_set02.mp3"
        },
        {
          "id": "ets26_t1_p4_q75",
          "q": "According to the speaker, what  will the listeners find in a binder?",
          "options": [
            "A. A map of the building",
            "B. An employment contract",
            "C. An identification badge",
            "D. Log-in credentials"
          ],
          "ans": 3,
          "ansLetter": "D",
          "question_type": "detail",
          "trap_type": "nguyên nhân kết hợp",
          "correct_reason": "Speaker: 'late arrival of the inbound aircraft and unexpected ground fog at the departure runway'",
          "explanation_vi": "Đáp án đúng: (D)",
          "audio_url": "/audio/listening/part4/p4_set02.mp3"
        },
        {
          "id": "ets26_t1_p4_q76",
          "q": "What does the speaker say about  department files?",
          "options": [
            "A. They are only accessible from company computers.",
            "B. They must be password protected.",
            "C. They must follow a specific naming convention.",
            "D. They must be archived annually."
          ],
          "ans": 0,
          "ansLetter": "A",
          "question_type": "detail",
          "trap_type": "đối tượng ưu tiên lên máy bay",
          "correct_reason": "Speaker: 'begin priority boarding for families with young children and passengers needing special assistance'",
          "explanation_vi": "Đáp án đúng: (A)",
          "audio_url": "/audio/listening/part4/p4_set02.mp3"
        }
      ],
      "audio_url": "/audio/listening/part4/p4_set02.mp3",
      "talk": "Welcome, new employees! My name  is Diego, and I facilitate all orientation  sessions. Before we start today, you  will need to set up your employee  account. If you look at the first page  of your training binder, you'll see your  username and a temporary password.  Once that's complete, you'll have  access to all your department's files.  Please note that you can only access  them from your company computer.    Chào mừng các nhân viên mới! Tôi  tên là Diego, và tôi là người điều phối  tất cả các buổi định hướng. Trước khi  bắt đầu hôm nay, các bạn sẽ cần thiết  lập tài khoản nhân viên của mình.  Nếu các bạn nhìn vào trang đầu tiên  của bìa hồ sơ đào tạo, các bạn sẽ  thấy tên đăng nhập và mật khẩu tạm  thời của mình. Sau khi hoàn tất, các  bạn sẽ có quyền truy cập vào tất cả  các tệp của bộ phận mình. Xin lưu ý  rằng các bạn chỉ có thể truy cập  chúng từ máy tính của công ty.  23",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "setId": "p4_set03",
      "part": 4,
      "setNumber": 3,
      "topic": "ETS 2026 Test 1 - Part 4 (Q77-79)",
      "accent": "US",
      "speakers": [
        {
          "name": "Speaker (Chief Financial Officer)",
          "accent": "en-US",
          "role": "CFO (Victor Ramos)"
        }
      ],
      "audioScript": "Hello. This is Heather Ross calling  from Denville Amusement Park.  About a month ago, I ordered one of  your new video-game machines,  Space Defenders. I'm really happy  with my purchase, since the game  has been incredibly popular with our  park guests! I heard you may be  releasing a new game soon. Could  you call me back and let me know if  that's true?    Xin chào. Tôi là Heather Ross gọi từ  Công viên Giải trí Denville. Khoảng  một tháng trước, tôi đã đặt mua một  trong những máy chơi game mới của  các bạn, Space Defenders. Tôi thực  sự hài lòng với đơn hàng này, vì trò  chơi này cực kỳ phổ biến với khách  ghé thăm công viên của chúng tôi! Tôi  nghe nói các bạn sắp phát hành một  trò chơi mới. Bạn có thể gọi lại và cho  tôi biết điều đó có đúng không?",
      "transcript": "Hello. This is Heather Ross calling  from Denville Amusement Park.  About a month ago, I ordered one of  your new video-game machines,  Space Defenders. I'm really happy  with my purchase, since the game  has been incredibly popular with our  park guests! I heard you may be  releasing a new game soon. Could  you call me back and let me know if  that's true?    Xin chào. Tôi là Heather Ross gọi từ  Công viên Giải trí Denville. Khoảng  một tháng trước, tôi đã đặt mua một  trong những máy chơi game mới của  các bạn, Space Defenders. Tôi thực  sự hài lòng với đơn hàng này, vì trò  chơi này cực kỳ phổ biến với khách  ghé thăm công viên của chúng tôi! Tôi  nghe nói các bạn sắp phát hành một  trò chơi mới. Bạn có thể gọi lại và cho  tôi biết điều đó có đúng không?",
      "translation_vi": "Xin chào các thành viên hội đồng quản trị và các trưởng phòng. Tôi rất vui mừng được trình bày bức tranh tổng quan tài chính quý ba của NexaCorp. Trong 3 tháng qua, doanh thu của chúng ta tăng trưởng 12% so với quý trước, vượt dự báo của Phố Wall. Động lực chính cho sự mở rộng vượt bậc này là mảng lưu trữ đám mây doanh nghiệp, đã đón thêm 35 khách hàng doanh nghiệp quốc tế mới. Tuy nhiên, chi phí vận hành cũng tăng 6%, chủ yếu do đầu tư vào hạ tầng máy chủ dữ liệu và tuyển dụng kỹ sư phần mềm. Để duy trì biên lợi nhuận vững mạnh bước vào quý 4, chúng ta sẽ áp dụng các quy chuẩn tiết kiệm năng lượng tại tất cả cơ sở dữ liệu và tinh gọn các gói đăng ký nhà cung cấp. Xin cảm ơn, và giờ tôi xin lắng nghe các câu hỏi của quý vị.",
      "questions": [
        {
          "id": "ets26_t1_p4_q77",
          "q": "Where does the speaker work?",
          "options": [
            "A. At a laundry facility",
            "B. At an amusement park",
            "C. At a sports stadium",
            "D. At a fitness center"
          ],
          "ans": 1,
          "ansLetter": "B",
          "question_type": "main_idea",
          "trap_type": "chủ đề báo cáo doanh nghiệp",
          "correct_reason": "Speaker: 'pleased to present our third-quarter financial overview for NexaCorp... revenue grew by twelve percent'",
          "explanation_vi": "Đáp án đúng: (B)",
          "audio_url": "/audio/listening/part4/p4_set03.mp3"
        },
        {
          "id": "ets26_t1_p4_q78",
          "q": "What does the speaker say about  an item she ordered a month ago?",
          "options": [
            "A. It arrived later than expected.",
            "B. It was damaged during delivery.",
            "C. She needs help assembling it.",
            "D. She is pleased with it."
          ],
          "ans": 3,
          "ansLetter": "D",
          "question_type": "detail",
          "trap_type": "bộ phận tạo doanh số chính",
          "correct_reason": "Speaker: 'primary driver of this outstanding expansion was our enterprise cloud storage division'",
          "explanation_vi": "Đáp án đúng: (D)",
          "audio_url": "/audio/listening/part4/p4_set03.mp3"
        },
        {
          "id": "ets26_t1_p4_q79",
          "q": "What does the speaker ask the",
          "options": [
            "A. Whether a new product will be",
            "B. When a replacement part will be",
            "C. How long a warranty lasts",
            "D. Who to contact about future"
          ],
          "ans": 0,
          "ansLetter": "A",
          "question_type": "next_action",
          "trap_type": "paraphrase biện pháp tối ưu chi phí",
          "correct_reason": "Speaker: 'implement energy efficiency protocols across all data facilities and streamline vendor subscriptions.'",
          "explanation_vi": "Đáp án đúng: (A)",
          "audio_url": "/audio/listening/part4/p4_set03.mp3"
        }
      ],
      "audio_url": "/audio/listening/part4/p4_set03.mp3",
      "talk": "Hello. This is Heather Ross calling  from Denville Amusement Park.  About a month ago, I ordered one of  your new video-game machines,  Space Defenders. I'm really happy  with my purchase, since the game  has been incredibly popular with our  park guests! I heard you may be  releasing a new game soon. Could  you call me back and let me know if  that's true?    Xin chào. Tôi là Heather Ross gọi từ  Công viên Giải trí Denville. Khoảng  một tháng trước, tôi đã đặt mua một  trong những máy chơi game mới của  các bạn, Space Defenders. Tôi thực  sự hài lòng với đơn hàng này, vì trò  chơi này cực kỳ phổ biến với khách  ghé thăm công viên của chúng tôi! Tôi  nghe nói các bạn sắp phát hành một  trò chơi mới. Bạn có thể gọi lại và cho  tôi biết điều đó có đúng không?",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "setId": "p4_set04",
      "part": 4,
      "setNumber": 4,
      "topic": "ETS 2026 Test 1 - Part 4 (Q80-82)",
      "accent": "AU",
      "speakers": [
        {
          "name": "Speaker (Radio Announcer)",
          "accent": "en-AU",
          "role": "Traffic & Weather Reporter"
        }
      ],
      "audioScript": "The first agenda item for our board  meeting is the annual sales report.  We're all disappointed by the drop in  our clothing sales. So I'm  recommending that we start  manufacturing some clothing locally. I  hired a consultant to put together a  list of locations we could use. He'll be  at our next board meeting to explain  the pros and cons of each.",
      "transcript": "The first agenda item for our board  meeting is the annual sales report.  We're all disappointed by the drop in  our clothing sales. So I'm  recommending that we start  manufacturing some clothing locally. I  hired a consultant to put together a  list of locations we could use. He'll be  at our next board meeting to explain  the pros and cons of each.",
      "translation_vi": "Chào buổi sáng quý thính giả đi lại trong thành phố. Tôi là Dave Lawson với bản tin giao thông và thời tiết giờ cao điểm trên kênh 88.5 FM. Nếu quý vị đang đi vào hướng trung tâm trên Cao tốc 101, hãy chuẩn bị cho việc trễ tới 40 phút. Một chiếc xe tải chở hàng bị lật gần cầu vượt Phố Maple đã chắn hai làn đường bên phải. Lực lượng cứu hộ và xe cứu hộ giao thông hiện đang có mặt tại hiện trường để dọn dẹp hiện trường. Người tham gia giao thông được khuyến cáo nên rẽ sớm ở đường River Road và đi đường Harbor Parkway làm tuyến đường thay thế. Về mặt thời tiết, bầu trời nhiều mây buổi sáng sẽ nhường chỗ cho những cơn mưa rào lớn vào đầu giờ chiều, vì vậy hãy giữ ô bên mình và giảm tốc độ lái xe trên những đoạn đường trơn trượt. Hãy tiếp tục theo dõi bản tin thể thao ngay sau đây.",
      "questions": [
        {
          "id": "ets26_t1_p4_q80",
          "q": "What type of product does the  speaker's company make?",
          "options": [
            "A. Furniture",
            "B. Luggage",
            "C. Bedding",
            "D. Clothing"
          ],
          "ans": 3,
          "ansLetter": "D",
          "question_type": "problem",
          "trap_type": "paraphrase nguyên nhân kẹt xe",
          "correct_reason": "Speaker: 'An overturned commercial delivery truck near the Maple Street overpass has blocked the two right lanes.'",
          "explanation_vi": "Đáp án đúng: (D)",
          "audio_url": "/audio/listening/part4/p4_set04.mp3"
        },
        {
          "id": "ets26_t1_p4_q81",
          "q": "What does the speaker  recommend doing?",
          "options": [
            "A. Manufacturing some products locally",
            "B. Offering free shipping",
            "C. Participating in a trade show",
            "D. Developing a new product line"
          ],
          "ans": 0,
          "ansLetter": "A",
          "question_type": "detail",
          "trap_type": "tên tuyến đường thay thế",
          "correct_reason": "Speaker: 'advised to exit early at River Road and take the Harbor Parkway as an alternate route.'",
          "explanation_vi": "Đáp án đúng: (A)",
          "audio_url": "/audio/listening/part4/p4_set04.mp3"
        },
        {
          "id": "ets26_t1_p4_q82",
          "q": "B   Mục đầu tiên trong chương trình nghị  sự cho cuộc họp hội đồng quản trị  của chúng ta là báo cáo doanh số  hàng năm. Tất cả chúng ta đều thất  vọng vì doanh số bán quần áo sụt  giảm. Vì vậy, tôi đề xuất chúng ta bắt  đầu sản xuất một số mặt hàng quần  áo tại địa phương. Tôi đã thuê một tư  vấn viên để lập danh sách các địa  điểm chúng ta có thể sử dụng. Anh ấy  sẽ có mặt trong cuộc họp tiếp theo để  giải thích ưu và nhược điểm của từng  nơi.",
          "options": [
            "A. ",
            "B. ",
            "C. ",
            "D. "
          ],
          "ans": 1,
          "ansLetter": "B",
          "question_type": "detail",
          "trap_type": "dự báo thời tiết buổi chiều",
          "correct_reason": "Speaker: 'overcast morning skies will give way to heavy rain showers by early afternoon'",
          "explanation_vi": "Đáp án đúng: (B)",
          "audio_url": "/audio/listening/part4/p4_set04.mp3"
        }
      ],
      "audio_url": "/audio/listening/part4/p4_set04.mp3",
      "talk": "The first agenda item for our board  meeting is the annual sales report.  We're all disappointed by the drop in  our clothing sales. So I'm  recommending that we start  manufacturing some clothing locally. I  hired a consultant to put together a  list of locations we could use. He'll be  at our next board meeting to explain  the pros and cons of each.",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "setId": "p4_set05",
      "part": 4,
      "setNumber": 5,
      "topic": "ETS 2026 Test 1 - Part 4 (Q83-85)",
      "accent": "CA",
      "speakers": [
        {
          "name": "Speaker (HR Vice President)",
          "accent": "en-CA",
          "role": "VP of Human Resources"
        }
      ],
      "audioScript": "Attention, passengers. All trains to  Midway Station are delayed for track  repairs. They expect to complete the  repair within the hour. A bus will be  departing for that destination in fifteen  minutes. Also, a reminder that the  station café opens at eight A.M., and  there are food kiosks on platform one.",
      "transcript": "Attention, passengers. All trains to  Midway Station are delayed for track  repairs. They expect to complete the  repair within the hour. A bus will be  departing for that destination in fifteen  minutes. Also, a reminder that the  station café opens at eight A.M., and  there are food kiosks on platform one.",
      "translation_vi": "Chào buổi sáng tất cả mọi người. Cảm ơn các bạn đã tập hợp nhanh chóng cho cuộc họp toàn thể nhân viên này. Sau các phản hồi thu thập từ khảo sát môi trường làm việc gần đây, ban lãnh đạo đã chính thức quyết định hiện đại hóa chính sách làm việc từ xa bắt đầu từ ngày đầu tiên của tháng tới. Theo quy định sửa đổi, tất cả nhân viên toàn thời gian sẽ đủ điều kiện làm việc từ xa tối đa 2 ngày mỗi tuần, với điều kiện họ phối hợp các ngày được chỉ định với người giám sát phòng ban. Ngoài ra, bộ phận IT của chúng ta sẽ chi trả khoản trợ cấp văn phòng tại nhà một lần trị giá 300 đô la để hỗ trợ mua sắm thiết bị bàn làm việc công thái học và kết nối internet tốc độ cao. Sổ tay chính sách toàn diện sẽ được đăng tải lên mạng nội bộ nhân viên trước 3 giờ chiều hôm nay. Cảm ơn sự cống hiến của các bạn cho văn hóa làm việc hợp tác của chúng ta.",
      "questions": [
        {
          "id": "ets26_t1_p4_q83",
          "q": "What is the announcement  mainly about?",
          "options": [
            "A. A promotional event",
            "B. A vacation package",
            "C. A building renovation",
            "D. A travel delay"
          ],
          "ans": 3,
          "ansLetter": "D",
          "question_type": "main_idea",
          "trap_type": "paraphrase chính sách làm việc",
          "correct_reason": "Speaker: 'decided to modernize our remote work policy starting on the first of next month.'",
          "explanation_vi": "Đáp án đúng: (D)",
          "audio_url": "/audio/listening/part4/p4_set05.mp3"
        },
        {
          "id": "ets26_t1_p4_q84",
          "q": "Why does the speaker say, \"A  bus will be departing for that  destination in fifteen minutes\"?",
          "options": [
            "A. To suggest an alternative arrangement",
            "B. To explain an extended wait time",
            "C. To recommend changing the travel date",
            "D. To inform customers about a new destination"
          ],
          "ans": 0,
          "ansLetter": "A",
          "question_type": "detail",
          "trap_type": "paraphrase 'subsidy' thành 'stipend'",
          "correct_reason": "Speaker: 'disburse a one-time home office subsidy of three hundred dollars'",
          "explanation_vi": "Đáp án đúng: (A)",
          "audio_url": "/audio/listening/part4/p4_set05.mp3"
        },
        {
          "id": "ets26_t1_p4_q85",
          "q": "What does the speaker remind  the listeners about?",
          "options": [
            "A. How to download a mobile",
            "B. Where a waiting area is located",
            "C. How to reserve tickets",
            "D. Where to buy food"
          ],
          "ans": 3,
          "ansLetter": "D",
          "question_type": "detail",
          "trap_type": "nơi đăng tải tài liệu",
          "correct_reason": "Speaker: 'comprehensive policy handbook will be posted to the employee intranet by three P.M. today.'",
          "explanation_vi": "Đáp án đúng: (D)",
          "audio_url": "/audio/listening/part4/p4_set05.mp3"
        }
      ],
      "audio_url": "/audio/listening/part4/p4_set05.mp3",
      "talk": "Attention, passengers. All trains to  Midway Station are delayed for track  repairs. They expect to complete the  repair within the hour. A bus will be  departing for that destination in fifteen  minutes. Also, a reminder that the  station café opens at eight A.M., and  there are food kiosks on platform one.",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "setId": "p4_set06",
      "part": 4,
      "setNumber": 6,
      "topic": "ETS 2026 Test 1 - Part 4 (Q86-88)",
      "accent": "UK",
      "speakers": [
        {
          "name": "Speaker (Museum Docent)",
          "accent": "en-GB",
          "role": "Tour Guide"
        }
      ],
      "audioScript": "I'm calling about the work my design  team's doing to update your company  logo. I've just e-mailed two versions  for you to review. Take your time to  think about which one you'd like to  choose. I'll be on vacation all next  week, but if you call the office, my  assistant will set up a meeting for  when I get back.",
      "transcript": "I'm calling about the work my design  team's doing to update your company  logo. I've just e-mailed two versions  for you to review. Take your time to  think about which one you'd like to  choose. I'll be on vacation all next  week, but if you call the office, my  assistant will set up a meeting for  when I get back.",
      "translation_vi": "Chào mừng quý khách đến với Bảo tàng Hàng hải Hoàng gia. Tôi tên là Julian, và tôi sẽ hướng dẫn quý vị đi tham quan triển lãm đặc biệt tôn vinh kỹ nghệ đóng tàu thế kỷ 19. Chuyến tham quan của chúng ta sẽ bắt đầu tại Phòng trưng bày A, nơi quý vị sẽ được chiêm ngưỡng các mô hình thu nhỏ nguyên bản và những chiếc la bàn định vị chạm khắc thủ công từng được sử dụng trong các chuyến thám hiểm xuyên Đại Tây Dương. Trước khi bước vào phòng trưng bày, xin quý vị lưu ý một vài quy định quan trọng của bảo tàng: để bảo tồn các hiện vật gỗ đánh vec-ni và đồ da cổ nhạy cảm, việc chụp ảnh có đèn flash bị nghiêm cấm trong tất cả các phòng triển lãm. Quý vị được thoải mái chụp ảnh không flash. Ngoài ra, xin vui lòng chuyển điện thoại sang chế độ im lặng. Vào cuối chuyến tham quan kéo dài 40 phút, quý vị có thể ghé thăm cửa hàng lưu niệm bảo tàng ở tầng trệt, nơi các bản sao và sách lưu niệm đang được giảm giá 10% hôm nay. Xin mời chúng ta cùng bước qua cửa đôi.",
      "questions": [
        {
          "id": "ets26_t1_p4_q86",
          "q": "Where does the speaker most  likely work?",
          "options": [
            "A. At a graphic design company",
            "B. At a law firm",
            "C. At a photography studio",
            "D. At a museum"
          ],
          "ans": 0,
          "ansLetter": "A",
          "question_type": "main_idea",
          "trap_type": "chủ đề bảo tàng hàng hải",
          "correct_reason": "Speaker: 'special exhibition commemorating nineteenth-century shipbuilding craftsmanship.'",
          "explanation_vi": "Đáp án đúng: (A)",
          "audio_url": "/audio/listening/part4/p4_set06.mp3"
        },
        {
          "id": "ets26_t1_p4_q87",
          "q": "What did the listener receive by  e-mail?",
          "options": [
            "A. A newsletter",
            "B. Some images",
            "C. An invoice",
            "D. Some contracts"
          ],
          "ans": 1,
          "ansLetter": "B",
          "question_type": "detail",
          "trap_type": "quy định cấm đèn flash",
          "correct_reason": "Speaker: 'flash photography is strictly prohibited inside all exhibition chambers.'",
          "explanation_vi": "Đáp án đúng: (B)",
          "audio_url": "/audio/listening/part4/p4_set06.mp3"
        },
        {
          "id": "ets26_t1_p4_q88",
          "q": "Why is the speaker unavailable  next week?",
          "options": [
            "A. She will be working at another branch.",
            "B. She will be with other clients.",
            "C. She will be on vacation.",
            "D. She will be at an industry conference."
          ],
          "ans": 2,
          "ansLetter": "C",
          "question_type": "detail",
          "trap_type": "ưu đãi cuối tour tham quan",
          "correct_reason": "Speaker: 'visit the museum gift shop on the ground floor where replicas and souvenir books are available with a ten percent discount today.'",
          "explanation_vi": "Đáp án đúng: (C)",
          "audio_url": "/audio/listening/part4/p4_set06.mp3"
        }
      ],
      "audio_url": "/audio/listening/part4/p4_set06.mp3",
      "talk": "I'm calling about the work my design  team's doing to update your company  logo. I've just e-mailed two versions  for you to review. Take your time to  think about which one you'd like to  choose. I'll be on vacation all next  week, but if you call the office, my  assistant will set up a meeting for  when I get back.",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "setId": "p4_set07",
      "part": 4,
      "setNumber": 7,
      "topic": "ETS 2026 Test 1 - Part 4 (Q89-91)",
      "accent": "US",
      "speakers": [
        {
          "name": "Speaker (Voice Actor)",
          "accent": "en-US",
          "role": "Commercial Voiceover"
        }
      ],
      "audioScript": "I've scheduled this press conference  to officially respond to your inquiries  regarding fuel-efficient engines. We  hired a firm to determine if this  upgrade would be feasible for our  trains. It reported that the upgrade  would be economical only for trains  less than five years old. All of ours  are at least ten years old. If you're  interested in more details, e-mail our  media relations department to receive  a summary of the findings.",
      "transcript": "I've scheduled this press conference  to officially respond to your inquiries  regarding fuel-efficient engines. We  hired a firm to determine if this  upgrade would be feasible for our  trains. It reported that the upgrade  would be economical only for trains  less than five years old. All of ours  are at least ten years old. If you're  interested in more details, e-mail our  media relations department to receive  a summary of the findings.",
      "translation_vi": "Doanh nghiệp đang phát triển của bạn có đang chật vật để giữ cho không gian văn phòng luôn sạch bóng và vệ sinh không? Xin giới thiệu PurePro Cleaners, dịch vụ vệ sinh thương mại thân thiện với môi trường hàng đầu khu vực. Khác với các công ty tạp vụ truyền thống dựa vào các hóa chất tẩy rửa mạnh độc hại, PurePro chỉ sử dụng các dung dịch khử khuẩn chiết xuất từ thực vật, không độc tố được chứng nhận an toàn cho cả nhân viên của bạn lẫn môi trường. Cho dù bạn quản lý một văn phòng luật nhỏ hay một trụ sở công nghệ nhiều tầng, đội ngũ vệ sinh có bảo hiểm và bảo lãnh của chúng tôi sẽ tùy chỉnh lịch trình phù hợp với nhu cầu vận hành của bạn, 7 đêm một tuần. Đăng ký hợp đồng vệ sinh 6 tháng trước cuối tháng này, và bạn sẽ nhận được 2 tuần đầu tiên dịch vụ dọn dẹp chuyên sâu hoàn toàn miễn phí! Hãy truy cập trang web của chúng tôi tại www.pureproclean.com hoặc gọi 1-800-555-PURE hôm nay để đặt lịch khảo sát và báo giá tận nơi miễn phí.",
      "questions": [
        {
          "id": "ets26_t1_p4_q89",
          "q": "Who most likely are the  listeners?",
          "options": [
            "A. Investors",
            "B. Government officials",
            "C. Engineers",
            "D. Journalists"
          ],
          "ans": 3,
          "ansLetter": "D",
          "question_type": "main_idea",
          "trap_type": "dịch vụ quảng cáo chính",
          "correct_reason": "Speaker: 'PurePro Cleaners, the region's leading eco-friendly commercial cleaning service.'",
          "explanation_vi": "Đáp án đúng: (D)",
          "audio_url": "/audio/listening/part4/p4_set07.mp3"
        },
        {
          "id": "ets26_t1_p4_q90",
          "q": "What does the speaker mean  when she says, \"All of ours are at  least ten years old\"?",
          "options": [
            "A. An event needs to be relocated.",
            "B. An upgrade is not feasible.",
            "C. A project team has a lot of experience.",
            "D. Some company policies are outdated."
          ],
          "ans": 1,
          "ansLetter": "B",
          "question_type": "detail",
          "trap_type": "điểm khác biệt sản phẩm",
          "correct_reason": "Speaker: 'exclusively uses plant-based, non-toxic sanitizing solutions'",
          "explanation_vi": "Đáp án đúng: (B)",
          "audio_url": "/audio/listening/part4/p4_set07.mp3"
        },
        {
          "id": "ets26_t1_p4_q91",
          "q": "According to the speaker, what  can be requested by e-mail?",
          "options": [
            "A. Some presentation slides",
            "B. Some product samples",
            "C. A report summary",
            "D. A discounted ticket"
          ],
          "ans": 2,
          "ansLetter": "C",
          "question_type": "detail",
          "trap_type": "chương trình khuyến mãi",
          "correct_reason": "Speaker: 'receive your first two weeks of deep cleaning service absolutely free!'",
          "explanation_vi": "Đáp án đúng: (C)",
          "audio_url": "/audio/listening/part4/p4_set07.mp3"
        }
      ],
      "audio_url": "/audio/listening/part4/p4_set07.mp3",
      "talk": "I've scheduled this press conference  to officially respond to your inquiries  regarding fuel-efficient engines. We  hired a firm to determine if this  upgrade would be feasible for our  trains. It reported that the upgrade  would be economical only for trains  less than five years old. All of ours  are at least ten years old. If you're  interested in more details, e-mail our  media relations department to receive  a summary of the findings.",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "setId": "p4_set08",
      "part": 4,
      "setNumber": 8,
      "topic": "ETS 2026 Test 1 - Part 4 (Q92-94)",
      "accent": "UK",
      "speakers": [
        {
          "name": "Speaker (Product Development Director)",
          "accent": "en-GB",
          "role": "Director (Gareth)"
        }
      ],
      "audioScript": "I want to explore the use of a more  modernized payment system in our  cosmetics stores. This system would  allow any sales associate to take  customer payments from a tablet  anywhere in the store. The main  complaint about shopping at our  stores is waiting in long lines to pay.  I've decided to conduct a trial run at  our store in the Center City Mall.",
      "transcript": "I want to explore the use of a more  modernized payment system in our  cosmetics stores. This system would  allow any sales associate to take  customer payments from a tablet  anywhere in the store. The main  complaint about shopping at our  stores is waiting in long lines to pay.  I've decided to conduct a trial run at  our store in the Center City Mall.",
      "translation_vi": "Cả đội, cảm ơn mọi người đã tham gia cuộc họp nhanh khẩn cấp về giai đoạn nước rút của sản phẩm này. Như các bạn đã biết, mục tiêu ra mắt chiếc vòng đeo tay thể dục thông minh FitTrack Pro của chúng ta ban đầu dự kiến vào cuối tháng 11. Tuy nhiên, sáng hôm qua đối thủ cạnh tranh chính của chúng ta trên thị trường đã công bố thiết bị đeo tay mùa lễ hội của họ. Đối thủ vừa mới ra mắt một thứ tương tự. Chúng ta không thể để mất thị phần trong dịp cuối tuần Black Friday. Do đó, tôi yêu cầu nhóm đảm bảo chất lượng phần cứng tối giản hóa các bài kiểm thử xác nhận và phê duyệt làm thêm giờ suốt dịp cuối tuần để chúng ta có thể bắt đầu đóng gói sản xuất vào thứ Hai tới. Để đền đáp sự cống hiến của mọi người, bữa trưa tự chọn nóng sốt sẽ được phục vụ tại nhà ăn mỗi ngày trong tuần này, cùng với ngày nghỉ bù có lương vào quý tới. Giờ chúng ta hãy cùng xem lại các mốc thời gian của đợt nước rút này.",
      "questions": [
        {
          "id": "ets26_t1_p4_q92",
          "q": "What does the speaker want to  do?",
          "options": [
            "A. Increase online sales",
            "B. Upgrade a payment system",
            "C. Create a new product line",
            "D. Add store locations"
          ],
          "ans": 1,
          "ansLetter": "B",
          "question_type": "detail",
          "trap_type": "sản phẩm công nghệ",
          "correct_reason": "Speaker: 'launch for the FitTrack Pro smart fitness band'",
          "explanation_vi": "Đáp án đúng: (B)",
          "audio_url": "/audio/listening/part4/p4_set08.mp3"
        },
        {
          "id": "ets26_t1_p4_q93",
          "q": "According to the speaker, what  is the customers' main complaint?",
          "options": [
            "A. Long lines",
            "B. High prices",
            "C. Unavailable items",
            "D. Unfriendly staff"
          ],
          "ans": 0,
          "ansLetter": "A",
          "question_type": "intent",
          "trap_type": "ngụ ý chiến lược trong câu nói",
          "correct_reason": "Speaker: 'Our competitor just launched something similar. We cannot afford to lose market share... streamline validation tests and authorize overtime'",
          "explanation_vi": "Đáp án đúng: (A)",
          "audio_url": "/audio/listening/part4/p4_set08.mp3"
        },
        {
          "id": "ets26_t1_p4_q94",
          "q": "Why does the speaker say,  \"that's our busiest location\"?",
          "options": [
            "A. To request some feedback",
            "B. To compliment some staff",
            "C. To express frustration",
            "D. To justify a choice"
          ],
          "ans": 3,
          "ansLetter": "D",
          "question_type": "detail",
          "trap_type": "phần thưởng đền đáp công sức",
          "correct_reason": "Speaker: 'a hot buffet lunch will be provided in the cafeteria every day this week, along with compensatory paid time off next quarter.'",
          "explanation_vi": "Đáp án đúng: (D)",
          "audio_url": "/audio/listening/part4/p4_set08.mp3"
        }
      ],
      "audio_url": "/audio/listening/part4/p4_set08.mp3",
      "talk": "I want to explore the use of a more  modernized payment system in our  cosmetics stores. This system would  allow any sales associate to take  customer payments from a tablet  anywhere in the store. The main  complaint about shopping at our  stores is waiting in long lines to pay.  I've decided to conduct a trial run at  our store in the Center City Mall.",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "setId": "p4_set09",
      "part": 4,
      "setNumber": 9,
      "topic": "ETS 2026 Test 1 - Part 4 (Q95-97)",
      "accent": "US",
      "speakers": [
        {
          "name": "Speaker (Conference Coordinator)",
          "accent": "en-US",
          "role": "Event Host"
        }
      ],
      "graphic": {
        "type": "table",
        "title": "TechNext 2026 Afternoon Breakout Sessions (East Wing)",
        "columns": [
          "Track",
          "Session Title",
          "Room",
          "Presenter"
        ],
        "rows": [
          [
            "Track 1",
            "Next-Gen Cyber Defense Architecture",
            "Room 101",
            "Marcus Bennett"
          ],
          [
            "Track 2",
            "Scalable Microservices on Cloud Platforms",
            "Room 102",
            "Elena Rostova"
          ],
          [
            "Track 3",
            "Data Privacy & Regulatory Compliance",
            "Room 103",
            "Jonathan Hayes"
          ],
          [
            "Track 4",
            "Applied Machine Learning for Retailers",
            "Room 104",
            "Dr. Aaliyah Patel"
          ]
        ]
      },
      "audioScript": "The downtown Reston Office Tower is  completed. The most extraordinary  feature of the building is its beautiful  garden, located in the lobby. We  interviewed the CEO of Barnum  Financial Services about its new  offices. He said he and his team are  excited to move in in January. A  recording of the full interview is  available on our Web site.",
      "transcript": "The downtown Reston Office Tower is  completed. The most extraordinary  feature of the building is its beautiful  garden, located in the lobby. We  interviewed the CEO of Barnum  Financial Services about its new  offices. He said he and his team are  excited to move in in January. A  recording of the full interview is  available on our Web site.",
      "translation_vi": "Chào buổi chiều các vị khách tham dự, và mừng các bạn quay trở lại sau bữa tiệc trưa. Tôi có một cập nhật quan trọng về lịch trình các phiên thảo luận chuyên đề buổi chiều được in trên tờ rơi chương trình của các bạn. Do sự cố rò rỉ đường ống nước bất ngờ ở hành lang phía đông, một trong các phòng hội thảo của chúng ta đã phải sơ tán để sửa chữa khẩn cấp. Do đó, bài thuyết trình về kiến trúc điện toán đám mây do cô Elena Rostova trình bày đã được chuyển từ địa điểm ban đầu sang Phòng khiêu vũ lớn (Grand Ballroom) ở tầng 2. Tất cả các phiên khác vẫn sẽ diễn ra theo đúng lịch trình đã in tại các phòng tương ứng. Nếu bạn dự định tham dự buổi nói chuyện của Elena, vui lòng đi thang cuốn trung tâm lên tầng trên. Micro sẽ được mở cho phần đặt câu hỏi trong 15 phút cuối của mỗi buổi hội thảo. Chúc các bạn có những buổi chiều bổ ích!",
      "questions": [
        {
          "id": "ets26_t1_p4_q95",
          "q": "According to the speaker, what  is special about the Reston Office  Tower?",
          "options": [
            "A. It features an indoor garden.",
            "B. It exhibits work from local artists.",
            "C. It runs on solar power.",
            "D. It has won many awards."
          ],
          "ans": 0,
          "ansLetter": "A",
          "question_type": "detail",
          "trap_type": "nguyên nhân đổi phòng hội thảo",
          "correct_reason": "Speaker: 'unexpected plumbing leak in the east corridor, one of our breakout chambers had to be evacuated for emergency repairs.'",
          "explanation_vi": "Đáp án đúng: (A)",
          "audio_url": "/audio/listening/part4/p4_set09.mp3"
        },
        {
          "id": "ets26_t1_p4_q96",
          "q": "Look at the graphic. Which  floors will be occupied in January?",
          "options": [
            "A. Floors 1-5",
            "B. Floors 6-10",
            "C. Floors 11-14",
            "D. Floors 15-17"
          ],
          "ans": 2,
          "ansLetter": "C",
          "question_type": "graphic",
          "trap_type": "đối chiếu tên diễn giả với số phòng ban đầu",
          "correct_reason": "Speaker: 'cloud computing architecture presentation delivered by Elena Rostova has been relocated from its original venue'. Tra bảng: Elena Rostova được xếp lịch ban đầu tại Room 102.",
          "explanation_vi": "Đáp án đúng: (C)",
          "audio_url": "/audio/listening/part4/p4_set09.mp3"
        },
        {
          "id": "ets26_t1_p4_q97",
          "q": "What does the speaker say is  available on a Web site?",
          "options": [
            "A. Some photographs",
            "B. An event schedule",
            "C. A floor layout",
            "D. A recorded interview"
          ],
          "ans": 3,
          "ansLetter": "D",
          "question_type": "detail",
          "trap_type": "địa điểm phòng họp mới",
          "correct_reason": "Speaker: 'relocated from its original venue to the Grand Ballroom on the second floor.'",
          "explanation_vi": "Đáp án đúng: (D)",
          "audio_url": "/audio/listening/part4/p4_set09.mp3"
        }
      ],
      "audio_url": "/audio/listening/part4/p4_set09.mp3",
      "talk": "The downtown Reston Office Tower is  completed. The most extraordinary  feature of the building is its beautiful  garden, located in the lobby. We  interviewed the CEO of Barnum  Financial Services about its new  offices. He said he and his team are  excited to move in in January. A  recording of the full interview is  available on our Web site.",
      "recording_type": "human_recording",
      "human_recorded": true
    },
    {
      "setId": "p4_set10",
      "part": 4,
      "setNumber": 10,
      "topic": "ETS 2026 Test 1 - Part 4 (Q98-100)",
      "accent": "CA",
      "speakers": [
        {
          "name": "Speaker (National Sales Director)",
          "accent": "en-CA",
          "role": "Sales Director (Monica)"
        }
      ],
      "graphic": {
        "type": "bar_chart",
        "title": "Annual Automotive Sales Targets vs Actual Units Sold",
        "columns": [
          "Sales Region",
          "Annual Target (Units)",
          "Actual Sold (Units)",
          "Variance"
        ],
        "rows": [
          [
            "Northern Territory",
            "15,000",
            "14,200",
            "-800"
          ],
          [
            "Eastern Coast",
            "22,000",
            "26,500",
            "+4,500"
          ],
          [
            "Central Prairies",
            "18,000",
            "17,100",
            "-900"
          ],
          [
            "Western Pacific",
            "20,000",
            "19,800",
            "-200"
          ]
        ]
      },
      "audioScript": "Thank you for attending this meeting  for prospective investors. ZZ Mining  has been planning to expand our  operations by opening an additional  silver mine. The site with 390 grams  per ton has a larger deposit, so that's  where we'll build the new mine. Our  next step is to apply for the necessary  permits. We'll do that next week.",
      "transcript": "Thank you for attending this meeting  for prospective investors. ZZ Mining  has been planning to expand our  operations by opening an additional  silver mine. The site with 390 grams  per ton has a larger deposit, so that's  where we'll build the new mine. Our  next step is to apply for the necessary  permits. We'll do that next week.",
      "translation_vi": "Chào buổi sáng các trưởng phòng bán hàng. Nhìn vào những con số bán xe ô tô cuối năm đã được chốt trên màn chiếu, tôi muốn khen ngợi mọi người vì một nỗ lực phi thường trong bối cảnh kinh tế đầy thách thức. Mặc dù sự gián đoạn chuỗi cung ứng chip bán dẫn đã gây ra sự thiếu hụt nhẹ ở ba trong số các khu vực hoạt động của chúng ta, một khu vực đã thể hiện xuất sắc phi thường bằng cách ký kết các hợp đồng xe đoàn với các chính quyền thành phố, vượt mục tiêu hàng năm hơn 20%. Nhờ thành tích xuất sắc này, tất cả các chuyên viên bán hàng từ khu vực dẫn đầu đó sẽ nhận được Giải thưởng Kim cương của Chủ tịch và một chuyến đi đài thọ toàn bộ chi phí đến hội nghị thượng đỉnh toàn cầu của chúng ta tại Honolulu vào mùa xuân này. Giờ chúng ta hãy cùng xem xét chiến lược hàng tồn kho cho việc triển khai xe điện trong các quý tới.",
      "questions": [
        {
          "id": "ets26_t1_p4_q98",
          "q": "Who most likely are the  listeners?",
          "options": [
            "A. Safety engineers",
            "B. Laboratory technicians",
            "C. Legal consultants",
            "D. Business investors"
          ],
          "ans": 3,
          "ansLetter": "D",
          "question_type": "detail",
          "trap_type": "thách thức chuỗi cung ứng",
          "correct_reason": "Speaker: 'supply chain disruptions in semiconductor chips caused slight shortfalls'",
          "explanation_vi": "Đáp án đúng: (D)",
          "audio_url": "/audio/listening/part4/p4_set10.mp3"
        },
        {
          "id": "ets26_t1_p4_q99",
          "q": "Look at the graphic. Where will  a new mine be built?",
          "options": [
            "A. At site",
            "B. At site",
            "C. At site",
            "D. At site"
          ],
          "ans": 2,
          "ansLetter": "C",
          "question_type": "graphic",
          "trap_type": "đối chiếu khu vực vượt chỉ tiêu doanh số",
          "correct_reason": "Speaker: 'beating its annual goal by over twenty percent... all sales account executives from that leading district will receive the President's Diamond Award.' Đối chiếu bảng: Eastern Coast đạt 26,500 so với chỉ tiêu 22,000 (+4,500 units ~ +20.5%).",
          "explanation_vi": "Đáp án đúng: (C)",
          "audio_url": "/audio/listening/part4/p4_set10.mp3"
        },
        {
          "id": "ets26_t1_p4_q100",
          "q": "What does the speaker say is  the next step?",
          "options": [
            "A. Applying for permits",
            "B. Installing equipment",
            "C. Hiring additional staff",
            "D. Updating a manual"
          ],
          "ans": 0,
          "ansLetter": "A",
          "question_type": "detail",
          "trap_type": "giải thưởng chuyến đi hội nghị",
          "correct_reason": "Speaker: 'all-expenses-paid trip to our global summit in Honolulu this spring.'",
          "explanation_vi": "Đáp án đúng: (A)",
          "audio_url": "/audio/listening/part4/p4_set10.mp3"
        }
      ],
      "audio_url": "/audio/listening/part4/p4_set10.mp3",
      "talk": "Thank you for attending this meeting  for prospective investors. ZZ Mining  has been planning to expand our  operations by opening an additional  silver mine. The site with 390 grams  per ton has a larger deposit, so that's  where we'll build the new mine. Our  next step is to apply for the necessary  permits. We'll do that next week.",
      "recording_type": "human_recording",
      "human_recorded": true
    }
  ]
};
    const SCORE_TABLE = [5,5,5,5,5,5,10,15,20,25,30,35,40,45,50,55,60,65,70,75,80,85,90,95,100,110,115,120,125,130,135,140,145,150,160,165,170,175,180,185,190,195,200,210,215,220,230,240,245,250,255,260,270,275,280,290,295,300,310,315,320,325,330,340,345,350,360,365,370,380,385,390,395,400,405,410,420,425,430,440,445,450,460,465,470,475,480,485,490,495,495,495,495,495,495,495,495,495,495,495,495];

    // Stage 3: Open-licensed TOEIC Listening expansion (kdeppaei/toeic-question-ocean, MIT License)
    const OCEAN_LISTENING_PACK = {
  "part1": [
    {
      "id": "ocean_p1_01",
      "part": 1,
      "topic": "Mô tả tranh (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "image": "assets/listening/part1/ocean/meeting-ai-v2.jpg",
      "alt_text": "Part 1 question photograph.",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "(A) A woman is writing on a whiteboard.  (B) Several people are gathered around a conference table.  (C) Some office chairs are being stacked.  (D) A man is repairing a computer.",
      "transcript": "(A) A woman is writing on a whiteboard.  (B) Several people are gathered around a conference table.  (C) Some office chairs are being stacked.  (D) A man is repairing a computer.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. A woman is writing on a whiteboard.",
        "B. Several people are gathered around a conference table.",
        "C. Some office chairs are being stacked.",
        "D. A man is repairing a computer."
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: (B) \"Several people are gathered around a conference table.\" — Mô tả chính xác hành động/trạng thái quan sát được trong ảnh."
    },
    {
      "id": "ocean_p1_02",
      "part": 1,
      "topic": "Mô tả tranh (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "image": "assets/listening/part1/ocean/warehouse.jpg",
      "alt_text": "Part 1 question photograph.",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "(A) Workers are standing between shelves of boxes.  (B) Boxes are being loaded onto a delivery truck.  (C) The warehouse shelves are completely empty.  (D) A worker is climbing a ladder.",
      "transcript": "(A) Workers are standing between shelves of boxes.  (B) Boxes are being loaded onto a delivery truck.  (C) The warehouse shelves are completely empty.  (D) A worker is climbing a ladder.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. Workers are standing between shelves of boxes.",
        "B. Boxes are being loaded onto a delivery truck.",
        "C. The warehouse shelves are completely empty.",
        "D. A worker is climbing a ladder."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"Workers are standing between shelves of boxes.\" — Mô tả chính xác hành động/trạng thái quan sát được trong ảnh."
    },
    {
      "id": "ocean_p1_03",
      "part": 1,
      "topic": "Mô tả tranh (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "image": "assets/listening/part1/ocean/airport.jpg",
      "alt_text": "Part 1 question photograph.",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "(A) Passengers are boarding a bus outdoors.  (B) The terminal seats have all been removed.  (C) Travelers are waiting in an airport terminal with luggage.  (D) A pilot is checking an aircraft engine.",
      "transcript": "(A) Passengers are boarding a bus outdoors.  (B) The terminal seats have all been removed.  (C) Travelers are waiting in an airport terminal with luggage.  (D) A pilot is checking an aircraft engine.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. Passengers are boarding a bus outdoors.",
        "B. The terminal seats have all been removed.",
        "C. Travelers are waiting in an airport terminal with luggage.",
        "D. A pilot is checking an aircraft engine."
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: (C) \"Travelers are waiting in an airport terminal with luggage.\" — Mô tả chính xác hành động/trạng thái quan sát được trong ảnh."
    },
    {
      "id": "ocean_p1_04",
      "part": 1,
      "topic": "Mô tả tranh (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "image": "assets/listening/part1/ocean/construction.jpg",
      "alt_text": "Part 1 question photograph.",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "(A) Customers are entering a supermarket.  (B) The workers are painting the side of a building.  (C) Several bicycles are parked beside the road.  (D) Construction workers are standing behind a roadside barrier.",
      "transcript": "(A) Customers are entering a supermarket.  (B) The workers are painting the side of a building.  (C) Several bicycles are parked beside the road.  (D) Construction workers are standing behind a roadside barrier.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. Customers are entering a supermarket.",
        "B. The workers are painting the side of a building.",
        "C. Several bicycles are parked beside the road.",
        "D. Construction workers are standing behind a roadside barrier."
      ],
      "ans": 3,
      "ansLetter": "D",
      "explanation_vi": "Đáp án đúng: (D) \"Construction workers are standing behind a roadside barrier.\" — Mô tả chính xác hành động/trạng thái quan sát được trong ảnh."
    },
    {
      "id": "ocean_p1_05",
      "part": 1,
      "topic": "Mô tả tranh (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "image": "assets/listening/part1/ocean/restaurant-ai-v2.jpg",
      "alt_text": "Part 1 question photograph.",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "(A) The dining room is being swept.  (B) A server is carrying a tray of food.  (C) Customers are reading menus at an empty table.  (D) A chef is washing dishes in a kitchen.",
      "transcript": "(A) The dining room is being swept.  (B) A server is carrying a tray of food.  (C) Customers are reading menus at an empty table.  (D) A chef is washing dishes in a kitchen.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. The dining room is being swept.",
        "B. A server is carrying a tray of food.",
        "C. Customers are reading menus at an empty table.",
        "D. A chef is washing dishes in a kitchen."
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: (B) \"A server is carrying a tray of food.\" — Mô tả chính xác hành động/trạng thái quan sát được trong ảnh."
    },
    {
      "id": "ocean_p1_06",
      "part": 1,
      "topic": "Mô tả tranh (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "image": "assets/listening/part1/ocean/printer-ai-v2.jpg",
      "alt_text": "Part 1 question photograph.",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "(A) A man is operating an office printer.  (B) A man is carrying a stack of folders.  (C) The printer is being moved through a doorway.  (D) Some documents are being posted on a wall.",
      "transcript": "(A) A man is operating an office printer.  (B) A man is carrying a stack of folders.  (C) The printer is being moved through a doorway.  (D) Some documents are being posted on a wall.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. A man is operating an office printer.",
        "B. A man is carrying a stack of folders.",
        "C. The printer is being moved through a doorway.",
        "D. Some documents are being posted on a wall."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"A man is operating an office printer.\" — Mô tả chính xác hành động/trạng thái quan sát được trong ảnh."
    },
    {
      "id": "ocean_p1_07",
      "part": 1,
      "topic": "Mô tả tranh (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "image": "assets/listening/part1/ocean/delivery.jpg",
      "alt_text": "Part 1 question photograph.",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "(A) A vehicle is being washed.  (B) The boxes have been placed beside the road.  (C) A worker is placing a box inside a van.  (D) A customer is signing for a package.",
      "transcript": "(A) A vehicle is being washed.  (B) The boxes have been placed beside the road.  (C) A worker is placing a box inside a van.  (D) A customer is signing for a package.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. A vehicle is being washed.",
        "B. The boxes have been placed beside the road.",
        "C. A worker is placing a box inside a van.",
        "D. A customer is signing for a package."
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: (C) \"A worker is placing a box inside a van.\" — Mô tả chính xác hành động/trạng thái quan sát được trong ảnh."
    },
    {
      "id": "ocean_p1_08",
      "part": 1,
      "topic": "Mô tả tranh (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "image": "assets/listening/part1/ocean/station.jpg",
      "alt_text": "Part 1 question photograph.",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "(A) The railway tracks are being repaired.  (B) A train is crossing a bridge.  (C) Every platform is completely empty.  (D) Passengers are waiting on a train platform.",
      "transcript": "(A) The railway tracks are being repaired.  (B) A train is crossing a bridge.  (C) Every platform is completely empty.  (D) Passengers are waiting on a train platform.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. The railway tracks are being repaired.",
        "B. A train is crossing a bridge.",
        "C. Every platform is completely empty.",
        "D. Passengers are waiting on a train platform."
      ],
      "ans": 3,
      "ansLetter": "D",
      "explanation_vi": "Đáp án đúng: (D) \"Passengers are waiting on a train platform.\" — Mô tả chính xác hành động/trạng thái quan sát được trong ảnh."
    },
    {
      "id": "ocean_p1_09",
      "part": 1,
      "topic": "Mô tả tranh (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "image": "assets/listening/part1/ocean/reception-ai-v3.jpg",
      "alt_text": "Part 1 question photograph.",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "(A) A visitor is signing a form.  (B) A woman is speaking on the phone at a reception desk.  (C) Some chairs are being carried through the lobby.  (D) A computer is being packed into a box.",
      "transcript": "(A) A visitor is signing a form.  (B) A woman is speaking on the phone at a reception desk.  (C) Some chairs are being carried through the lobby.  (D) A computer is being packed into a box.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. A visitor is signing a form.",
        "B. A woman is speaking on the phone at a reception desk.",
        "C. Some chairs are being carried through the lobby.",
        "D. A computer is being packed into a box."
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: (B) \"A woman is speaking on the phone at a reception desk.\" — Mô tả chính xác hành động/trạng thái quan sát được trong ảnh."
    },
    {
      "id": "ocean_p1_10",
      "part": 1,
      "topic": "Mô tả tranh (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "image": "assets/listening/part1/ocean/solar-ai-v3.jpg",
      "alt_text": "Part 1 question photograph.",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "(A) A technician is inspecting a row of solar panels.  (B) The panels are covered with snow.  (C) A worker is painting the roof.  (D) Some equipment is being loaded into a truck.",
      "transcript": "(A) A technician is inspecting a row of solar panels.  (B) The panels are covered with snow.  (C) A worker is painting the roof.  (D) Some equipment is being loaded into a truck.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. A technician is inspecting a row of solar panels.",
        "B. The panels are covered with snow.",
        "C. A worker is painting the roof.",
        "D. Some equipment is being loaded into a truck."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"A technician is inspecting a row of solar panels.\" — Mô tả chính xác hành động/trạng thái quan sát được trong ảnh."
    },
    {
      "id": "ocean_p1_11",
      "part": 1,
      "topic": "Mô tả tranh (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "image": "assets/listening/part1/ocean/barcode-ai-v3.jpg",
      "alt_text": "Part 1 question photograph.",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "(A) A worker is stacking some empty pallets.  (B) A package is being wrapped with a ribbon.  (C) A worker is scanning a label on a package.  (D) Some boxes are displayed in a refrigerator.",
      "transcript": "(A) A worker is stacking some empty pallets.  (B) A package is being wrapped with a ribbon.  (C) A worker is scanning a label on a package.  (D) Some boxes are displayed in a refrigerator.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. A worker is stacking some empty pallets.",
        "B. A package is being wrapped with a ribbon.",
        "C. A worker is scanning a label on a package.",
        "D. Some boxes are displayed in a refrigerator."
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: (C) \"A worker is scanning a label on a package.\" — Mô tả chính xác hành động/trạng thái quan sát được trong ảnh."
    },
    {
      "id": "ocean_p1_12",
      "part": 1,
      "topic": "Mô tả tranh (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "image": "assets/listening/part1/ocean/plants-ai-v3.jpg",
      "alt_text": "Part 1 question photograph.",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "(A) Some furniture is being polished.  (B) A tree is being planted outdoors.  (C) Several people are waiting for an elevator.  (D) A woman is watering potted plants in a lobby.",
      "transcript": "(A) Some furniture is being polished.  (B) A tree is being planted outdoors.  (C) Several people are waiting for an elevator.  (D) A woman is watering potted plants in a lobby.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. Some furniture is being polished.",
        "B. A tree is being planted outdoors.",
        "C. Several people are waiting for an elevator.",
        "D. A woman is watering potted plants in a lobby."
      ],
      "ans": 3,
      "ansLetter": "D",
      "explanation_vi": "Đáp án đúng: (D) \"A woman is watering potted plants in a lobby.\" — Mô tả chính xác hành động/trạng thái quan sát được trong ảnh."
    },
    {
      "id": "ocean_p1_13",
      "part": 1,
      "topic": "Mô tả tranh (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "image": "assets/listening/part1/ocean/ev-charging-ai-v4.jpg",
      "alt_text": "Part 1 question photograph.",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "(A) A charging cable is being connected to a vehicle.  (B) The windshield is being washed.  (C) A mechanic is replacing a tire.  (D) Some boxes are being unloaded from the trunk.",
      "transcript": "(A) A charging cable is being connected to a vehicle.  (B) The windshield is being washed.  (C) A mechanic is replacing a tire.  (D) Some boxes are being unloaded from the trunk.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. A charging cable is being connected to a vehicle.",
        "B. The windshield is being washed.",
        "C. A mechanic is replacing a tire.",
        "D. Some boxes are being unloaded from the trunk."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"A charging cable is being connected to a vehicle.\" — Mô tả chính xác hành động/trạng thái quan sát được trong ảnh."
    },
    {
      "id": "ocean_p1_14",
      "part": 1,
      "topic": "Mô tả tranh (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "image": "assets/listening/part1/ocean/housekeeping-ai-v4.jpg",
      "alt_text": "Part 1 question photograph.",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "(A) A bed is being moved through the hallway.  (B) A housekeeper is folding towels beside a cart.  (C) The cart has been loaded with cardboard boxes.  (D) Someone is vacuuming the carpet.",
      "transcript": "(A) A bed is being moved through the hallway.  (B) A housekeeper is folding towels beside a cart.  (C) The cart has been loaded with cardboard boxes.  (D) Someone is vacuuming the carpet.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. A bed is being moved through the hallway.",
        "B. A housekeeper is folding towels beside a cart.",
        "C. The cart has been loaded with cardboard boxes.",
        "D. Someone is vacuuming the carpet."
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: (B) \"A housekeeper is folding towels beside a cart.\" — Mô tả chính xác hành động/trạng thái quan sát được trong ảnh."
    },
    {
      "id": "ocean_p1_15",
      "part": 1,
      "topic": "Mô tả tranh (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "image": "assets/listening/part1/ocean/high-shelf-ai-v4.jpg",
      "alt_text": "Part 1 question photograph.",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "(A) The storage shelves are completely empty.  (B) A ladder has been folded against a wall.  (C) A worker is placing a box on a high shelf.  (D) Some boxes are being carried outdoors.",
      "transcript": "(A) The storage shelves are completely empty.  (B) A ladder has been folded against a wall.  (C) A worker is placing a box on a high shelf.  (D) Some boxes are being carried outdoors.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. The storage shelves are completely empty.",
        "B. A ladder has been folded against a wall.",
        "C. A worker is placing a box on a high shelf.",
        "D. Some boxes are being carried outdoors."
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: (C) \"A worker is placing a box on a high shelf.\" — Mô tả chính xác hành động/trạng thái quan sát được trong ảnh."
    },
    {
      "id": "ocean_p1_16",
      "part": 1,
      "topic": "Mô tả tranh (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "image": "assets/listening/part1/ocean/transit-map-ai-v4.jpg",
      "alt_text": "Part 1 question photograph.",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "(A) Passengers are boarding a train.  (B) A traveler is buying a ticket from a machine.  (C) The transit shelter is completely empty.  (D) Two commuters are comparing transit maps.",
      "transcript": "(A) Passengers are boarding a train.  (B) A traveler is buying a ticket from a machine.  (C) The transit shelter is completely empty.  (D) Two commuters are comparing transit maps.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. Passengers are boarding a train.",
        "B. A traveler is buying a ticket from a machine.",
        "C. The transit shelter is completely empty.",
        "D. Two commuters are comparing transit maps."
      ],
      "ans": 3,
      "ansLetter": "D",
      "explanation_vi": "Đáp án đúng: (D) \"Two commuters are comparing transit maps.\" — Mô tả chính xác hành động/trạng thái quan sát được trong ảnh."
    },
    {
      "id": "ocean_p1_17",
      "part": 1,
      "topic": "Mô tả tranh (Open TOEIC)",
      "difficulty": "700+",
      "accent": "US",
      "image": "assets/listening/part1/ocean/window-measure-ai-v4.jpg",
      "alt_text": "Part 1 question photograph.",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "(A) A worker is measuring the width of a window frame.  (B) Some curtains are being hung.  (C) The glass is being cleaned.  (D) The window frame is being painted.",
      "transcript": "(A) A worker is measuring the width of a window frame.  (B) Some curtains are being hung.  (C) The glass is being cleaned.  (D) The window frame is being painted.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. A worker is measuring the width of a window frame.",
        "B. Some curtains are being hung.",
        "C. The glass is being cleaned.",
        "D. The window frame is being painted."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"A worker is measuring the width of a window frame.\" — Mô tả chính xác hành động/trạng thái quan sát được trong ảnh."
    },
    {
      "id": "ocean_p1_18",
      "part": 1,
      "topic": "Mô tả tranh (Open TOEIC)",
      "difficulty": "700+",
      "accent": "US",
      "image": "assets/listening/part1/ocean/cafe-chairs-ai-v4.jpg",
      "alt_text": "Part 1 question photograph.",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "(A) Customers are being served at the tables.  (B) The tables have been covered with tablecloths.  (C) Several chairs have been stacked beside cafe tables.  (D) The awning has been folded above the entrance.",
      "transcript": "(A) Customers are being served at the tables.  (B) The tables have been covered with tablecloths.  (C) Several chairs have been stacked beside cafe tables.  (D) The awning has been folded above the entrance.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. Customers are being served at the tables.",
        "B. The tables have been covered with tablecloths.",
        "C. Several chairs have been stacked beside cafe tables.",
        "D. The awning has been folded above the entrance."
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: (C) \"Several chairs have been stacked beside cafe tables.\" — Mô tả chính xác hành động/trạng thái quan sát được trong ảnh."
    },
    {
      "id": "ocean_p1_19",
      "part": 1,
      "topic": "Mô tả tranh (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "image": "assets/listening/part1/ocean/access-badge-ai-v5.jpg",
      "alt_text": "Part 1 question photograph.",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "(A) A receptionist is arranging flowers on a counter.  (B) A woman is tapping an access card on a turnstile reader.  (C) The glass doors are being cleaned.  (D) Some luggage is being carried through the lobby.",
      "transcript": "(A) A receptionist is arranging flowers on a counter.  (B) A woman is tapping an access card on a turnstile reader.  (C) The glass doors are being cleaned.  (D) Some luggage is being carried through the lobby.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. A receptionist is arranging flowers on a counter.",
        "B. A woman is tapping an access card on a turnstile reader.",
        "C. The glass doors are being cleaned.",
        "D. Some luggage is being carried through the lobby."
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: (B) \"A woman is tapping an access card on a turnstile reader.\" — Mô tả chính xác hành động/trạng thái quan sát được trong ảnh."
    },
    {
      "id": "ocean_p1_20",
      "part": 1,
      "topic": "Mô tả tranh (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "image": "assets/listening/part1/ocean/package-tape-ai-v5.jpg",
      "alt_text": "Part 1 question photograph.",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "(A) The worker is scanning a shipping label.  (B) Several boxes are being placed on a shelf.  (C) A worker is sealing a package with tape.  (D) Packing material is being removed from a box.",
      "transcript": "(A) The worker is scanning a shipping label.  (B) Several boxes are being placed on a shelf.  (C) A worker is sealing a package with tape.  (D) Packing material is being removed from a box.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. The worker is scanning a shipping label.",
        "B. Several boxes are being placed on a shelf.",
        "C. A worker is sealing a package with tape.",
        "D. Packing material is being removed from a box."
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: (C) \"A worker is sealing a package with tape.\" — Mô tả chính xác hành động/trạng thái quan sát được trong ảnh."
    },
    {
      "id": "ocean_p1_21",
      "part": 1,
      "topic": "Mô tả tranh (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "image": "assets/listening/part1/ocean/thermostat-ai-v5.jpg",
      "alt_text": "Part 1 question photograph.",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "(A) A worker is adjusting a wall-mounted thermostat.  (B) A picture is being hung in a hallway.  (C) The wall is being painted.  (D) Some wiring is being removed from the ceiling.",
      "transcript": "(A) A worker is adjusting a wall-mounted thermostat.  (B) A picture is being hung in a hallway.  (C) The wall is being painted.  (D) Some wiring is being removed from the ceiling.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. A worker is adjusting a wall-mounted thermostat.",
        "B. A picture is being hung in a hallway.",
        "C. The wall is being painted.",
        "D. Some wiring is being removed from the ceiling."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"A worker is adjusting a wall-mounted thermostat.\" — Mô tả chính xác hành động/trạng thái quan sát được trong ảnh."
    },
    {
      "id": "ocean_p1_22",
      "part": 1,
      "topic": "Mô tả tranh (Open TOEIC)",
      "difficulty": "700+",
      "accent": "US",
      "image": "assets/listening/part1/ocean/training-room-ai-v5.jpg",
      "alt_text": "Part 1 question photograph.",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "(A) The chairs have been stacked beside the wall.  (B) Several people are watching a presentation.  (C) Tables are arranged around the edge of the room.  (D) Rows of chairs are facing a presentation screen.",
      "transcript": "(A) The chairs have been stacked beside the wall.  (B) Several people are watching a presentation.  (C) Tables are arranged around the edge of the room.  (D) Rows of chairs are facing a presentation screen.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. The chairs have been stacked beside the wall.",
        "B. Several people are watching a presentation.",
        "C. Tables are arranged around the edge of the room.",
        "D. Rows of chairs are facing a presentation screen."
      ],
      "ans": 3,
      "ansLetter": "D",
      "explanation_vi": "Đáp án đúng: (D) \"Rows of chairs are facing a presentation screen.\" — Mô tả chính xác hành động/trạng thái quan sát được trong ảnh."
    },
    {
      "id": "ocean_p1_23",
      "part": 1,
      "topic": "Mô tả tranh (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "image": "assets/listening/part1/ocean/bicycle-lock-ai-v5.jpg",
      "alt_text": "Part 1 question photograph.",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "(A) A bicycle is being loaded onto a vehicle.  (B) A commuter is fastening a bicycle to a rack.  (C) The bicycle's rear tire is being replaced.  (D) Several cyclists are riding past an office.",
      "transcript": "(A) A bicycle is being loaded onto a vehicle.  (B) A commuter is fastening a bicycle to a rack.  (C) The bicycle's rear tire is being replaced.  (D) Several cyclists are riding past an office.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. A bicycle is being loaded onto a vehicle.",
        "B. A commuter is fastening a bicycle to a rack.",
        "C. The bicycle's rear tire is being replaced.",
        "D. Several cyclists are riding past an office."
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: (B) \"A commuter is fastening a bicycle to a rack.\" — Mô tả chính xác hành động/trạng thái quan sát được trong ảnh."
    },
    {
      "id": "ocean_p1_24",
      "part": 1,
      "topic": "Mô tả tranh (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "image": "assets/listening/part1/ocean/library-cart-ai-v5.jpg",
      "alt_text": "Part 1 question photograph.",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "(A) A librarian is placing a book on a rolling cart.  (B) Books are being packed into cardboard boxes.  (C) A customer is reading at a table.  (D) The shelves are being moved across the room.",
      "transcript": "(A) A librarian is placing a book on a rolling cart.  (B) Books are being packed into cardboard boxes.  (C) A customer is reading at a table.  (D) The shelves are being moved across the room.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. A librarian is placing a book on a rolling cart.",
        "B. Books are being packed into cardboard boxes.",
        "C. A customer is reading at a table.",
        "D. The shelves are being moved across the room."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"A librarian is placing a book on a rolling cart.\" — Mô tả chính xác hành động/trạng thái quan sát được trong ảnh."
    },
    {
      "id": "ocean_p1_25",
      "part": 1,
      "topic": "Mô tả tranh (Open TOEIC)",
      "difficulty": "700+",
      "accent": "US",
      "image": "assets/listening/part1/ocean/cable-coil-ai-v5.jpg",
      "alt_text": "Part 1 question photograph.",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "(A) A technician is carrying a speaker onto a stage.  (B) The floor is being cleaned with a machine.  (C) A cable is being connected to a wall outlet.  (D) A technician is coiling an electrical cable.",
      "transcript": "(A) A technician is carrying a speaker onto a stage.  (B) The floor is being cleaned with a machine.  (C) A cable is being connected to a wall outlet.  (D) A technician is coiling an electrical cable.",
      "q": "Look at the picture and choose the statement that best describes what you see:",
      "options": [
        "A. A technician is carrying a speaker onto a stage.",
        "B. The floor is being cleaned with a machine.",
        "C. A cable is being connected to a wall outlet.",
        "D. A technician is coiling an electrical cable."
      ],
      "ans": 3,
      "ansLetter": "D",
      "explanation_vi": "Đáp án đúng: (D) \"A technician is coiling an electrical cable.\" — Mô tả chính xác hành động/trạng thái quan sát được trong ảnh."
    }
  ],
  "part2": [
    {
      "id": "ocean_p2_001",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Who will lead the presentation?",
      "audioScript": "Who will lead the presentation? A. Ms. Park from the sales department. B. It starts at ten. C. In the main auditorium.",
      "transcript": "Who will lead the presentation?\n(A) Ms. Park from the sales department.\n(B) It starts at ten.\n(C) In the main auditorium.",
      "options": [
        "A. Ms. Park from the sales department.",
        "B. It starts at ten.",
        "C. In the main auditorium."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"Ms. Park from the sales department.\" — [Câu hỏi Who (hỏi người)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_002",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Where did you put the signed contracts?",
      "audioScript": "Where did you put the signed contracts? A. On the top shelf beside the printer. B. Yes, I signed them. C. About twenty pages.",
      "transcript": "Where did you put the signed contracts?\n(A) On the top shelf beside the printer.\n(B) Yes, I signed them.\n(C) About twenty pages.",
      "options": [
        "A. On the top shelf beside the printer.",
        "B. Yes, I signed them.",
        "C. About twenty pages."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"On the top shelf beside the printer.\" — [Câu hỏi Where (hỏi địa điểm)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_003",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "When is the maintenance crew expected to arrive?",
      "audioScript": "When is the maintenance crew expected to arrive? A. Sometime before noon. B. They repaired the elevator. C. At the loading dock.",
      "transcript": "When is the maintenance crew expected to arrive?\n(A) Sometime before noon.\n(B) They repaired the elevator.\n(C) At the loading dock.",
      "options": [
        "A. Sometime before noon.",
        "B. They repaired the elevator.",
        "C. At the loading dock."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"Sometime before noon.\" — [Câu hỏi When (hỏi thời gian)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_004",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Why was the meeting postponed?",
      "audioScript": "Why was the meeting postponed? A. The director's flight was delayed. B. In Conference Room B. C. For about an hour.",
      "transcript": "Why was the meeting postponed?\n(A) The director's flight was delayed.\n(B) In Conference Room B.\n(C) For about an hour.",
      "options": [
        "A. The director's flight was delayed.",
        "B. In Conference Room B.",
        "C. For about an hour."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"The director's flight was delayed.\" — [Câu hỏi Why (hỏi lý do)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_005",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "How often is the equipment inspected?",
      "audioScript": "How often is the equipment inspected? A. Once every three months. B. By a certified technician. C. The inspection was thorough.",
      "transcript": "How often is the equipment inspected?\n(A) Once every three months.\n(B) By a certified technician.\n(C) The inspection was thorough.",
      "options": [
        "A. Once every three months.",
        "B. By a certified technician.",
        "C. The inspection was thorough."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"Once every three months.\" — [Câu hỏi How (hỏi cách thức/số lượng/thời lượng)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_006",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Would you mind sending me the revised schedule?",
      "audioScript": "Would you mind sending me the revised schedule? A. Not at all. I'll send it right away. B. Yes, the schedule changed. C. It was revised yesterday.",
      "transcript": "Would you mind sending me the revised schedule?\n(A) Not at all. I'll send it right away.\n(B) Yes, the schedule changed.\n(C) It was revised yesterday.",
      "options": [
        "A. Not at all. I'll send it right away.",
        "B. Yes, the schedule changed.",
        "C. It was revised yesterday."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"Not at all. I'll send it right away.\" — [Câu hỏi Yes/No hoặc đề nghị]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_007",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Haven't the invoices been mailed yet?",
      "audioScript": "Haven't the invoices been mailed yet? A. No, the printer stopped working. B. They were very expensive. C. At the post office.",
      "transcript": "Haven't the invoices been mailed yet?\n(A) No, the printer stopped working.\n(B) They were very expensive.\n(C) At the post office.",
      "options": [
        "A. No, the printer stopped working.",
        "B. They were very expensive.",
        "C. At the post office."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"No, the printer stopped working.\" — [Câu trần thuật / hỏi gián tiếp trong hội thoại ngắn]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_008",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Could you reserve a table for six tonight?",
      "audioScript": "Could you reserve a table for six tonight? A. Certainly. What time would you prefer? B. The table is made of wood. C. Six people attended yesterday.",
      "transcript": "Could you reserve a table for six tonight?\n(A) Certainly. What time would you prefer?\n(B) The table is made of wood.\n(C) Six people attended yesterday.",
      "options": [
        "A. Certainly. What time would you prefer?",
        "B. The table is made of wood.",
        "C. Six people attended yesterday."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"Certainly. What time would you prefer?\" — [Câu hỏi Yes/No hoặc đề nghị]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_009",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Which route should we take to the airport?",
      "audioScript": "Which route should we take to the airport? A. The expressway is usually faster. B. Our flight leaves at seven. C. I took a taxi yesterday.",
      "transcript": "Which route should we take to the airport?\n(A) The expressway is usually faster.\n(B) Our flight leaves at seven.\n(C) I took a taxi yesterday.",
      "options": [
        "A. The expressway is usually faster.",
        "B. Our flight leaves at seven.",
        "C. I took a taxi yesterday."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"The expressway is usually faster.\" — [Câu hỏi Wh- (xác định đối tượng/sự việc)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_010",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Do you know whether the cafeteria is still open?",
      "audioScript": "Do you know whether the cafeteria is still open? A. It closes at eight, so we still have time. B. The sandwiches are on the counter. C. I opened the window.",
      "transcript": "Do you know whether the cafeteria is still open?\n(A) It closes at eight, so we still have time.\n(B) The sandwiches are on the counter.\n(C) I opened the window.",
      "options": [
        "A. It closes at eight, so we still have time.",
        "B. The sandwiches are on the counter.",
        "C. I opened the window."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"It closes at eight, so we still have time.\" — [Câu hỏi Yes/No hoặc đề nghị]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_011",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Why don't we review the proposal after lunch?",
      "audioScript": "Why don't we review the proposal after lunch? A. That sounds like a good idea. B. The proposal was approved. C. Lunch is included.",
      "transcript": "Why don't we review the proposal after lunch?\n(A) That sounds like a good idea.\n(B) The proposal was approved.\n(C) Lunch is included.",
      "options": [
        "A. That sounds like a good idea.",
        "B. The proposal was approved.",
        "C. Lunch is included."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"That sounds like a good idea.\" — [Câu hỏi Why (hỏi lý do)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_012",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "How many copies of the report do we need?",
      "audioScript": "How many copies of the report do we need? A. Twenty should be enough. B. The copier is downstairs. C. I copied it this morning.",
      "transcript": "How many copies of the report do we need?\n(A) Twenty should be enough.\n(B) The copier is downstairs.\n(C) I copied it this morning.",
      "options": [
        "A. Twenty should be enough.",
        "B. The copier is downstairs.",
        "C. I copied it this morning."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"Twenty should be enough.\" — [Câu hỏi How (hỏi cách thức/số lượng/thời lượng)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_013",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Isn't Mr. Gomez attending the trade show?",
      "audioScript": "Isn't Mr. Gomez attending the trade show? A. No, he has another appointment. B. The trade show was successful. C. He works in marketing.",
      "transcript": "Isn't Mr. Gomez attending the trade show?\n(A) No, he has another appointment.\n(B) The trade show was successful.\n(C) He works in marketing.",
      "options": [
        "A. No, he has another appointment.",
        "B. The trade show was successful.",
        "C. He works in marketing."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"No, he has another appointment.\" — [Câu trần thuật / hỏi gián tiếp trong hội thoại ngắn]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_014",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Whose umbrella is this by the door?",
      "audioScript": "Whose umbrella is this by the door? A. I think it belongs to Ms. Lee. B. It's raining heavily. C. The door is locked.",
      "transcript": "Whose umbrella is this by the door?\n(A) I think it belongs to Ms. Lee.\n(B) It's raining heavily.\n(C) The door is locked.",
      "options": [
        "A. I think it belongs to Ms. Lee.",
        "B. It's raining heavily.",
        "C. The door is locked."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"I think it belongs to Ms. Lee.\" — [Câu trần thuật / hỏi gián tiếp trong hội thoại ngắn]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_015",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Could I get an aisle seat, please?",
      "audioScript": "Could I get an aisle seat, please? A. I'll check what is available. B. The flight was canceled. C. The aisle is narrow.",
      "transcript": "Could I get an aisle seat, please?\n(A) I'll check what is available.\n(B) The flight was canceled.\n(C) The aisle is narrow.",
      "options": [
        "A. I'll check what is available.",
        "B. The flight was canceled.",
        "C. The aisle is narrow."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"I'll check what is available.\" — [Câu hỏi Yes/No hoặc đề nghị]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_016",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "What do you think of the new office layout?",
      "audioScript": "What do you think of the new office layout? A. It's much easier to move around now. B. The office moved last month. C. On the third floor.",
      "transcript": "What do you think of the new office layout?\n(A) It's much easier to move around now.\n(B) The office moved last month.\n(C) On the third floor.",
      "options": [
        "A. It's much easier to move around now.",
        "B. The office moved last month.",
        "C. On the third floor."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"It's much easier to move around now.\" — [Câu hỏi Wh- (xác định đối tượng/sự việc)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_017",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Where can I find the warranty information?",
      "audioScript": "Where can I find the warranty information? A. It's printed on the last page. B. The warranty lasts two years. C. I bought it online.",
      "transcript": "Where can I find the warranty information?\n(A) It's printed on the last page.\n(B) The warranty lasts two years.\n(C) I bought it online.",
      "options": [
        "A. It's printed on the last page.",
        "B. The warranty lasts two years.",
        "C. I bought it online."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"It's printed on the last page.\" — [Câu hỏi Where (hỏi địa điểm)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_018",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Should I call the supplier now or wait until tomorrow?",
      "audioScript": "Should I call the supplier now or wait until tomorrow? A. Call now, in case the office closes early. B. The supplier called yesterday. C. Tomorrow is a holiday.",
      "transcript": "Should I call the supplier now or wait until tomorrow?\n(A) Call now, in case the office closes early.\n(B) The supplier called yesterday.\n(C) Tomorrow is a holiday.",
      "options": [
        "A. Call now, in case the office closes early.",
        "B. The supplier called yesterday.",
        "C. Tomorrow is a holiday."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"Call now, in case the office closes early.\" — [Câu hỏi lựa chọn (A or B)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_019",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "How was your interview this morning?",
      "audioScript": "How was your interview this morning? A. It went better than I expected. B. At the corporate office. C. The interviewer arrived early.",
      "transcript": "How was your interview this morning?\n(A) It went better than I expected.\n(B) At the corporate office.\n(C) The interviewer arrived early.",
      "options": [
        "A. It went better than I expected.",
        "B. At the corporate office.",
        "C. The interviewer arrived early."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"It went better than I expected.\" — [Câu hỏi How (hỏi cách thức/số lượng/thời lượng)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_020",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Has the finance department approved the budget?",
      "audioScript": "Has the finance department approved the budget? A. Not yet, but they expect to finish today. B. The budget meeting is upstairs. C. Yes, it was very costly.",
      "transcript": "Has the finance department approved the budget?\n(A) Not yet, but they expect to finish today.\n(B) The budget meeting is upstairs.\n(C) Yes, it was very costly.",
      "options": [
        "A. Not yet, but they expect to finish today.",
        "B. The budget meeting is upstairs.",
        "C. Yes, it was very costly."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"Not yet, but they expect to finish today.\" — [Câu hỏi Yes/No hoặc đề nghị]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_021",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "When will the new catalog be available?",
      "audioScript": "When will the new catalog be available? A. Early next month. B. At the front desk. C. It has a blue cover.",
      "transcript": "When will the new catalog be available?\n(A) Early next month.\n(B) At the front desk.\n(C) It has a blue cover.",
      "options": [
        "A. Early next month.",
        "B. At the front desk.",
        "C. It has a blue cover."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"Early next month.\" — [Câu hỏi When (hỏi thời gian)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_022",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Would you like me to make a copy of the receipt?",
      "audioScript": "Would you like me to make a copy of the receipt? A. Yes, that would be helpful. B. The copier was repaired. C. I paid by credit card.",
      "transcript": "Would you like me to make a copy of the receipt?\n(A) Yes, that would be helpful.\n(B) The copier was repaired.\n(C) I paid by credit card.",
      "options": [
        "A. Yes, that would be helpful.",
        "B. The copier was repaired.",
        "C. I paid by credit card."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"Yes, that would be helpful.\" — [Câu hỏi Yes/No hoặc đề nghị]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_023",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Didn't the technician replace this part yesterday?",
      "audioScript": "Didn't the technician replace this part yesterday? A. No, the replacement hasn't arrived yet. B. The part costs thirty dollars. C. Yesterday was very busy.",
      "transcript": "Didn't the technician replace this part yesterday?\n(A) No, the replacement hasn't arrived yet.\n(B) The part costs thirty dollars.\n(C) Yesterday was very busy.",
      "options": [
        "A. No, the replacement hasn't arrived yet.",
        "B. The part costs thirty dollars.",
        "C. Yesterday was very busy."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"No, the replacement hasn't arrived yet.\" — [Câu trần thuật / hỏi gián tiếp trong hội thoại ngắn]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_024",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Who should I contact about my travel reimbursement?",
      "audioScript": "Who should I contact about my travel reimbursement? A. Someone in the accounting department. B. For a three-day trip. C. The ticket was refundable.",
      "transcript": "Who should I contact about my travel reimbursement?\n(A) Someone in the accounting department.\n(B) For a three-day trip.\n(C) The ticket was refundable.",
      "options": [
        "A. Someone in the accounting department.",
        "B. For a three-day trip.",
        "C. The ticket was refundable."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"Someone in the accounting department.\" — [Câu hỏi Who (hỏi người)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_025",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Why don't we move the display closer to the entrance?",
      "audioScript": "Why don't we move the display closer to the entrance? A. That might attract more customers. B. The entrance closes at nine. C. The display was expensive.",
      "transcript": "Why don't we move the display closer to the entrance?\n(A) That might attract more customers.\n(B) The entrance closes at nine.\n(C) The display was expensive.",
      "options": [
        "A. That might attract more customers.",
        "B. The entrance closes at nine.",
        "C. The display was expensive."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"That might attract more customers.\" — [Câu hỏi Why (hỏi lý do)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_026",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "How long will the software installation take?",
      "audioScript": "How long will the software installation take? A. About forty-five minutes. B. On every office computer. C. The installer is experienced.",
      "transcript": "How long will the software installation take?\n(A) About forty-five minutes.\n(B) On every office computer.\n(C) The installer is experienced.",
      "options": [
        "A. About forty-five minutes.",
        "B. On every office computer.",
        "C. The installer is experienced."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"About forty-five minutes.\" — [Câu hỏi How (hỏi cách thức/số lượng/thời lượng)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_027",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Could you tell me where the orientation is being held?",
      "audioScript": "Could you tell me where the orientation is being held? A. In the auditorium on the first floor. B. It begins after lunch. C. The new employees attended.",
      "transcript": "Could you tell me where the orientation is being held?\n(A) In the auditorium on the first floor.\n(B) It begins after lunch.\n(C) The new employees attended.",
      "options": [
        "A. In the auditorium on the first floor.",
        "B. It begins after lunch.",
        "C. The new employees attended."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"In the auditorium on the first floor.\" — [Câu hỏi Yes/No hoặc đề nghị]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_028",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Shouldn't we order more printer paper before the holiday?",
      "audioScript": "Shouldn't we order more printer paper before the holiday? A. Yes, I'll add it to the supply order. B. The holiday lasts three days. C. The printer is near my desk.",
      "transcript": "Shouldn't we order more printer paper before the holiday?\n(A) Yes, I'll add it to the supply order.\n(B) The holiday lasts three days.\n(C) The printer is near my desk.",
      "options": [
        "A. Yes, I'll add it to the supply order.",
        "B. The holiday lasts three days.",
        "C. The printer is near my desk."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"Yes, I'll add it to the supply order.\" — [Câu trần thuật / hỏi gián tiếp trong hội thoại ngắn]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_029",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Which candidate has the most management experience?",
      "audioScript": "Which candidate has the most management experience? A. The one who worked in Toronto. B. At the interview tomorrow. C. About six years ago.",
      "transcript": "Which candidate has the most management experience?\n(A) The one who worked in Toronto.\n(B) At the interview tomorrow.\n(C) About six years ago.",
      "options": [
        "A. The one who worked in Toronto.",
        "B. At the interview tomorrow.",
        "C. About six years ago."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"The one who worked in Toronto.\" — [Câu hỏi Wh- (xác định đối tượng/sự việc)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_030",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Has the customer confirmed the delivery address?",
      "audioScript": "Has the customer confirmed the delivery address? A. Not yet, so I sent another e-mail. B. The delivery truck is outside. C. Yes, the package is heavy.",
      "transcript": "Has the customer confirmed the delivery address?\n(A) Not yet, so I sent another e-mail.\n(B) The delivery truck is outside.\n(C) Yes, the package is heavy.",
      "options": [
        "A. Not yet, so I sent another e-mail.",
        "B. The delivery truck is outside.",
        "C. Yes, the package is heavy."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"Not yet, so I sent another e-mail.\" — [Câu hỏi Yes/No hoặc đề nghị]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_031",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Where should I leave the completed forms?",
      "audioScript": "Where should I leave the completed forms? A. In the tray beside my desk. B. They were completed yesterday. C. About five pages.",
      "transcript": "Where should I leave the completed forms?\n(A) In the tray beside my desk.\n(B) They were completed yesterday.\n(C) About five pages.",
      "options": [
        "A. In the tray beside my desk.",
        "B. They were completed yesterday.",
        "C. About five pages."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"In the tray beside my desk.\" — [Câu hỏi Where (hỏi địa điểm)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_032",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Would it be possible to extend the deadline?",
      "audioScript": "Would it be possible to extend the deadline? A. I can ask the project manager. B. The deadline was printed clearly. C. We submitted three copies.",
      "transcript": "Would it be possible to extend the deadline?\n(A) I can ask the project manager.\n(B) The deadline was printed clearly.\n(C) We submitted three copies.",
      "options": [
        "A. I can ask the project manager.",
        "B. The deadline was printed clearly.",
        "C. We submitted three copies."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"I can ask the project manager.\" — [Câu hỏi Yes/No hoặc đề nghị]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_033",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Who approved the revised advertising budget?",
      "audioScript": "Who approved the revised advertising budget? A. The finance director did. B. It was revised twice. C. For the online campaign.",
      "transcript": "Who approved the revised advertising budget?\n(A) The finance director did.\n(B) It was revised twice.\n(C) For the online campaign.",
      "options": [
        "A. The finance director did.",
        "B. It was revised twice.",
        "C. For the online campaign."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"The finance director did.\" — [Câu hỏi Who (hỏi người)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_034",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Why hasn't the replacement part arrived?",
      "audioScript": "Why hasn't the replacement part arrived? A. The supplier shipped it to the wrong address. B. It fits this machine. C. We ordered two parts.",
      "transcript": "Why hasn't the replacement part arrived?\n(A) The supplier shipped it to the wrong address.\n(B) It fits this machine.\n(C) We ordered two parts.",
      "options": [
        "A. The supplier shipped it to the wrong address.",
        "B. It fits this machine.",
        "C. We ordered two parts."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"The supplier shipped it to the wrong address.\" — [Câu hỏi Why (hỏi lý do)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_035",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "How much does the express delivery service cost?",
      "audioScript": "How much does the express delivery service cost? A. An additional twelve dollars. B. It arrives tomorrow morning. C. At the service counter.",
      "transcript": "How much does the express delivery service cost?\n(A) An additional twelve dollars.\n(B) It arrives tomorrow morning.\n(C) At the service counter.",
      "options": [
        "A. An additional twelve dollars.",
        "B. It arrives tomorrow morning.",
        "C. At the service counter."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"An additional twelve dollars.\" — [Câu hỏi How (hỏi cách thức/số lượng/thời lượng)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_036",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Is there enough time to review the contract today?",
      "audioScript": "Is there enough time to review the contract today? A. Yes, if we start before lunch. B. The contract has ten pages. C. I reviewed the schedule.",
      "transcript": "Is there enough time to review the contract today?\n(A) Yes, if we start before lunch.\n(B) The contract has ten pages.\n(C) I reviewed the schedule.",
      "options": [
        "A. Yes, if we start before lunch.",
        "B. The contract has ten pages.",
        "C. I reviewed the schedule."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"Yes, if we start before lunch.\" — [Câu hỏi Yes/No hoặc đề nghị]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_037",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Didn't you reserve the conference room?",
      "audioScript": "Didn't you reserve the conference room? A. I tried, but it was already booked. B. The conference lasted two hours. C. The room is on the fifth floor.",
      "transcript": "Didn't you reserve the conference room?\n(A) I tried, but it was already booked.\n(B) The conference lasted two hours.\n(C) The room is on the fifth floor.",
      "options": [
        "A. I tried, but it was already booked.",
        "B. The conference lasted two hours.",
        "C. The room is on the fifth floor."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"I tried, but it was already booked.\" — [Câu trần thuật / hỏi gián tiếp trong hội thoại ngắn]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_038",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "When are the new interns starting?",
      "audioScript": "When are the new interns starting? A. On the first Monday in June. B. In the human resources office. C. There are four interns.",
      "transcript": "When are the new interns starting?\n(A) On the first Monday in June.\n(B) In the human resources office.\n(C) There are four interns.",
      "options": [
        "A. On the first Monday in June.",
        "B. In the human resources office.",
        "C. There are four interns."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"On the first Monday in June.\" — [Câu hỏi When (hỏi thời gian)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_039",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Why don't I send you the updated price list?",
      "audioScript": "Why don't I send you the updated price list? A. Thanks, that would be useful. B. Prices rose last month. C. The list is alphabetical.",
      "transcript": "Why don't I send you the updated price list?\n(A) Thanks, that would be useful.\n(B) Prices rose last month.\n(C) The list is alphabetical.",
      "options": [
        "A. Thanks, that would be useful.",
        "B. Prices rose last month.",
        "C. The list is alphabetical."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"Thanks, that would be useful.\" — [Câu hỏi Why (hỏi lý do)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_040",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Which elevator goes to the rooftop restaurant?",
      "audioScript": "Which elevator goes to the rooftop restaurant? A. The one on the far left. B. At seven o'clock. C. The restaurant is crowded.",
      "transcript": "Which elevator goes to the rooftop restaurant?\n(A) The one on the far left.\n(B) At seven o'clock.\n(C) The restaurant is crowded.",
      "options": [
        "A. The one on the far left.",
        "B. At seven o'clock.",
        "C. The restaurant is crowded."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"The one on the far left.\" — [Câu hỏi Wh- (xác định đối tượng/sự việc)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_041",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Could you check whether the client received our proposal?",
      "audioScript": "Could you check whether the client received our proposal? A. Sure, I'll call this afternoon. B. The proposal is well written. C. We received two packages.",
      "transcript": "Could you check whether the client received our proposal?\n(A) Sure, I'll call this afternoon.\n(B) The proposal is well written.\n(C) We received two packages.",
      "options": [
        "A. Sure, I'll call this afternoon.",
        "B. The proposal is well written.",
        "C. We received two packages."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"Sure, I'll call this afternoon.\" — [Câu hỏi Yes/No hoặc đề nghị]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_042",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "How did you hear about the job opening?",
      "audioScript": "How did you hear about the job opening? A. A former colleague told me. B. The interview is on Friday. C. It is a full-time position.",
      "transcript": "How did you hear about the job opening?\n(A) A former colleague told me.\n(B) The interview is on Friday.\n(C) It is a full-time position.",
      "options": [
        "A. A former colleague told me.",
        "B. The interview is on Friday.",
        "C. It is a full-time position."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"A former colleague told me.\" — [Câu hỏi How (hỏi cách thức/số lượng/thời lượng)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_043",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Should we print the handouts in color?",
      "audioScript": "Should we print the handouts in color? A. Only the charts need to be in color. B. The printer uses less paper. C. I handed them out yesterday.",
      "transcript": "Should we print the handouts in color?\n(A) Only the charts need to be in color.\n(B) The printer uses less paper.\n(C) I handed them out yesterday.",
      "options": [
        "A. Only the charts need to be in color.",
        "B. The printer uses less paper.",
        "C. I handed them out yesterday."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"Only the charts need to be in color.\" — [Câu hỏi Yes/No hoặc đề nghị]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_044",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Where can guests store their luggage?",
      "audioScript": "Where can guests store their luggage? A. At the reception desk. B. The suitcase is very heavy. C. They arrived by train.",
      "transcript": "Where can guests store their luggage?\n(A) At the reception desk.\n(B) The suitcase is very heavy.\n(C) They arrived by train.",
      "options": [
        "A. At the reception desk.",
        "B. The suitcase is very heavy.",
        "C. They arrived by train."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"At the reception desk.\" — [Câu hỏi Where (hỏi địa điểm)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_045",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Hasn't the maintenance inspection finished yet?",
      "audioScript": "Hasn't the maintenance inspection finished yet? A. No, it will continue for another hour. B. The inspector signed the form. C. Yes, the equipment is new.",
      "transcript": "Hasn't the maintenance inspection finished yet?\n(A) No, it will continue for another hour.\n(B) The inspector signed the form.\n(C) Yes, the equipment is new.",
      "options": [
        "A. No, it will continue for another hour.",
        "B. The inspector signed the form.",
        "C. Yes, the equipment is new."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"No, it will continue for another hour.\" — [Câu trần thuật / hỏi gián tiếp trong hội thoại ngắn]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_046",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "How many people registered for the workshop?",
      "audioScript": "How many people registered for the workshop? A. Nearly sixty. B. For two days. C. In the training center.",
      "transcript": "How many people registered for the workshop?\n(A) Nearly sixty.\n(B) For two days.\n(C) In the training center.",
      "options": [
        "A. Nearly sixty.",
        "B. For two days.",
        "C. In the training center."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"Nearly sixty.\" — [Câu hỏi How (hỏi cách thức/số lượng/thời lượng)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_047",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Would you prefer a printed receipt or an e-mail copy?",
      "audioScript": "Would you prefer a printed receipt or an e-mail copy? A. An e-mail copy, please. B. The payment was approved. C. I copied the document.",
      "transcript": "Would you prefer a printed receipt or an e-mail copy?\n(A) An e-mail copy, please.\n(B) The payment was approved.\n(C) I copied the document.",
      "options": [
        "A. An e-mail copy, please.",
        "B. The payment was approved.",
        "C. I copied the document."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"An e-mail copy, please.\" — [Câu hỏi lựa chọn (A or B)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_048",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Why is the front entrance closed?",
      "audioScript": "Why is the front entrance closed? A. The floor is being repaired. B. It closes at six. C. Use the front entrance.",
      "transcript": "Why is the front entrance closed?\n(A) The floor is being repaired.\n(B) It closes at six.\n(C) Use the front entrance.",
      "options": [
        "A. The floor is being repaired.",
        "B. It closes at six.",
        "C. Use the front entrance."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"The floor is being repaired.\" — [Câu hỏi Why (hỏi lý do)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_049",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "May I borrow your access card for a moment?",
      "audioScript": "May I borrow your access card for a moment? A. I'm sorry, cards can't be shared. B. The card reader is downstairs. C. I borrowed a laptop.",
      "transcript": "May I borrow your access card for a moment?\n(A) I'm sorry, cards can't be shared.\n(B) The card reader is downstairs.\n(C) I borrowed a laptop.",
      "options": [
        "A. I'm sorry, cards can't be shared.",
        "B. The card reader is downstairs.",
        "C. I borrowed a laptop."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"I'm sorry, cards can't be shared.\" — [Câu hỏi Yes/No hoặc đề nghị]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_050",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "What time does the customer service desk open?",
      "audioScript": "What time does the customer service desk open? A. At eight thirty. B. Near the main lobby. C. The representative was helpful.",
      "transcript": "What time does the customer service desk open?\n(A) At eight thirty.\n(B) Near the main lobby.\n(C) The representative was helpful.",
      "options": [
        "A. At eight thirty.",
        "B. Near the main lobby.",
        "C. The representative was helpful."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"At eight thirty.\" — [Câu hỏi When (hỏi thời gian)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_051",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Where is the visitor parking area?",
      "audioScript": "Where is the visitor parking area? A. Behind the main building. B. The visitor arrived early. C. Parking is free today.",
      "transcript": "Where is the visitor parking area?\n(A) Behind the main building.\n(B) The visitor arrived early.\n(C) Parking is free today.",
      "options": [
        "A. Behind the main building.",
        "B. The visitor arrived early.",
        "C. Parking is free today."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"Behind the main building.\" — [Câu hỏi Where (hỏi địa điểm)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_052",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Would you be able to review this estimate today?",
      "audioScript": "Would you be able to review this estimate today? A. I should have time after lunch. B. The estimate was accurate. C. It costs about two hundred dollars.",
      "transcript": "Would you be able to review this estimate today?\n(A) I should have time after lunch.\n(B) The estimate was accurate.\n(C) It costs about two hundred dollars.",
      "options": [
        "A. I should have time after lunch.",
        "B. The estimate was accurate.",
        "C. It costs about two hundred dollars."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"I should have time after lunch.\" — [Câu hỏi Yes/No hoặc đề nghị]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_053",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Who is responsible for updating the website?",
      "audioScript": "Who is responsible for updating the website? A. The digital marketing team. B. It was updated yesterday. C. On the company server.",
      "transcript": "Who is responsible for updating the website?\n(A) The digital marketing team.\n(B) It was updated yesterday.\n(C) On the company server.",
      "options": [
        "A. The digital marketing team.",
        "B. It was updated yesterday.",
        "C. On the company server."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"The digital marketing team.\" — [Câu hỏi Who (hỏi người)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_054",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Why was my membership renewal rejected?",
      "audioScript": "Why was my membership renewal rejected? A. The payment information was incomplete. B. Your membership lasts a year. C. The form is at the front desk.",
      "transcript": "Why was my membership renewal rejected?\n(A) The payment information was incomplete.\n(B) Your membership lasts a year.\n(C) The form is at the front desk.",
      "options": [
        "A. The payment information was incomplete.",
        "B. Your membership lasts a year.",
        "C. The form is at the front desk."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"The payment information was incomplete.\" — [Câu hỏi Why (hỏi lý do)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_055",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "How soon can the repairs be completed?",
      "audioScript": "How soon can the repairs be completed? A. By the end of the day. B. The repair shop is nearby. C. Two machines were damaged.",
      "transcript": "How soon can the repairs be completed?\n(A) By the end of the day.\n(B) The repair shop is nearby.\n(C) Two machines were damaged.",
      "options": [
        "A. By the end of the day.",
        "B. The repair shop is nearby.",
        "C. Two machines were damaged."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"By the end of the day.\" — [Câu hỏi How (hỏi cách thức/số lượng/thời lượng)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_056",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Haven't the conference badges been printed?",
      "audioScript": "Haven't the conference badges been printed? A. No, the final guest list just arrived. B. The badge has a blue border. C. They were on the conference table.",
      "transcript": "Haven't the conference badges been printed?\n(A) No, the final guest list just arrived.\n(B) The badge has a blue border.\n(C) They were on the conference table.",
      "options": [
        "A. No, the final guest list just arrived.",
        "B. The badge has a blue border.",
        "C. They were on the conference table."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"No, the final guest list just arrived.\" — [Câu trần thuật / hỏi gián tiếp trong hội thoại ngắn]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_057",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Which floor is the legal department on?",
      "audioScript": "Which floor is the legal department on? A. The seventh floor. B. The elevator is on the right. C. There are twelve departments.",
      "transcript": "Which floor is the legal department on?\n(A) The seventh floor.\n(B) The elevator is on the right.\n(C) There are twelve departments.",
      "options": [
        "A. The seventh floor.",
        "B. The elevator is on the right.",
        "C. There are twelve departments."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"The seventh floor.\" — [Câu hỏi Wh- (xác định đối tượng/sự việc)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_058",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Could I exchange this jacket for a larger size?",
      "audioScript": "Could I exchange this jacket for a larger size? A. Certainly, if you have the receipt. B. The jacket is on sale. C. The fitting room is occupied.",
      "transcript": "Could I exchange this jacket for a larger size?\n(A) Certainly, if you have the receipt.\n(B) The jacket is on sale.\n(C) The fitting room is occupied.",
      "options": [
        "A. Certainly, if you have the receipt.",
        "B. The jacket is on sale.",
        "C. The fitting room is occupied."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"Certainly, if you have the receipt.\" — [Câu hỏi Yes/No hoặc đề nghị]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_059",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "When will the replacement chairs be delivered?",
      "audioScript": "When will the replacement chairs be delivered? A. On Thursday afternoon. B. Near the loading dock. C. They are more comfortable.",
      "transcript": "When will the replacement chairs be delivered?\n(A) On Thursday afternoon.\n(B) Near the loading dock.\n(C) They are more comfortable.",
      "options": [
        "A. On Thursday afternoon.",
        "B. Near the loading dock.",
        "C. They are more comfortable."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"On Thursday afternoon.\" — [Câu hỏi When (hỏi thời gian)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_060",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Would you mind checking these figures once more?",
      "audioScript": "Would you mind checking these figures once more? A. Not at all. I'll review them now. B. The figures increased last year. C. There are twelve figures.",
      "transcript": "Would you mind checking these figures once more?\n(A) Not at all. I'll review them now.\n(B) The figures increased last year.\n(C) There are twelve figures.",
      "options": [
        "A. Not at all. I'll review them now.",
        "B. The figures increased last year.",
        "C. There are twelve figures."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"Not at all. I'll review them now.\" — [Câu hỏi Yes/No hoặc đề nghị]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_061",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Where did Ms. Ito leave the visitor passes?",
      "audioScript": "Where did Ms. Ito leave the visitor passes? A. At the reception counter. B. She left at five. C. The visitors signed in.",
      "transcript": "Where did Ms. Ito leave the visitor passes?\n(A) At the reception counter.\n(B) She left at five.\n(C) The visitors signed in.",
      "options": [
        "A. At the reception counter.",
        "B. She left at five.",
        "C. The visitors signed in."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"At the reception counter.\" — [Câu hỏi Where (hỏi địa điểm)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_062",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Why hasn't the advertising copy been approved?",
      "audioScript": "Why hasn't the advertising copy been approved? A. The legal team requested a revision. B. It was copied in color. C. The advertisement starts tomorrow.",
      "transcript": "Why hasn't the advertising copy been approved?\n(A) The legal team requested a revision.\n(B) It was copied in color.\n(C) The advertisement starts tomorrow.",
      "options": [
        "A. The legal team requested a revision.",
        "B. It was copied in color.",
        "C. The advertisement starts tomorrow."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"The legal team requested a revision.\" — [Câu hỏi Why (hỏi lý do)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_063",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "How often are the fire alarms tested?",
      "audioScript": "How often are the fire alarms tested? A. Twice a year. B. By the safety officer. C. On every floor.",
      "transcript": "How often are the fire alarms tested?\n(A) Twice a year.\n(B) By the safety officer.\n(C) On every floor.",
      "options": [
        "A. Twice a year.",
        "B. By the safety officer.",
        "C. On every floor."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"Twice a year.\" — [Câu hỏi How (hỏi cách thức/số lượng/thời lượng)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_064",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Should I reserve the larger meeting room?",
      "audioScript": "Should I reserve the larger meeting room? A. Yes, we expect about forty guests. B. The room is on the right. C. I attended the meeting.",
      "transcript": "Should I reserve the larger meeting room?\n(A) Yes, we expect about forty guests.\n(B) The room is on the right.\n(C) I attended the meeting.",
      "options": [
        "A. Yes, we expect about forty guests.",
        "B. The room is on the right.",
        "C. I attended the meeting."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"Yes, we expect about forty guests.\" — [Câu hỏi Yes/No hoặc đề nghị]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_065",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Who can authorize an international transfer?",
      "audioScript": "Who can authorize an international transfer? A. The finance manager. B. It takes three business days. C. At the downtown bank.",
      "transcript": "Who can authorize an international transfer?\n(A) The finance manager.\n(B) It takes three business days.\n(C) At the downtown bank.",
      "options": [
        "A. The finance manager.",
        "B. It takes three business days.",
        "C. At the downtown bank."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"The finance manager.\" — [Câu hỏi Who (hỏi người)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_066",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Didn't the courier pick up the package this morning?",
      "audioScript": "Didn't the courier pick up the package this morning? A. No, the pickup was rescheduled. B. The package is lightweight. C. This morning was busy.",
      "transcript": "Didn't the courier pick up the package this morning?\n(A) No, the pickup was rescheduled.\n(B) The package is lightweight.\n(C) This morning was busy.",
      "options": [
        "A. No, the pickup was rescheduled.",
        "B. The package is lightweight.",
        "C. This morning was busy."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"No, the pickup was rescheduled.\" — [Câu trần thuật / hỏi gián tiếp trong hội thoại ngắn]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_067",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Which version of the report should I print?",
      "audioScript": "Which version of the report should I print? A. The one marked final. B. At the copy center. C. About thirty pages.",
      "transcript": "Which version of the report should I print?\n(A) The one marked final.\n(B) At the copy center.\n(C) About thirty pages.",
      "options": [
        "A. The one marked final.",
        "B. At the copy center.",
        "C. About thirty pages."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"The one marked final.\" — [Câu hỏi Wh- (xác định đối tượng/sự việc)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_068",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Could we move the appointment to Friday morning?",
      "audioScript": "Could we move the appointment to Friday morning? A. Let me check the consultant's schedule. B. Friday is the fifth day. C. The appointment lasted an hour.",
      "transcript": "Could we move the appointment to Friday morning?\n(A) Let me check the consultant's schedule.\n(B) Friday is the fifth day.\n(C) The appointment lasted an hour.",
      "options": [
        "A. Let me check the consultant's schedule.",
        "B. Friday is the fifth day.",
        "C. The appointment lasted an hour."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"Let me check the consultant's schedule.\" — [Câu hỏi Yes/No hoặc đề nghị]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_069",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "When will the replacement sensor be delivered?",
      "audioScript": "When will the replacement sensor be delivered? A. The vendor said it would arrive by Friday. B. Yes, the meeting room is upstairs. C. I usually take the express train.",
      "transcript": "When will the replacement sensor be delivered?\n(A) The vendor said it would arrive by Friday.\n(B) Yes, the meeting room is upstairs.\n(C) I usually take the express train.",
      "options": [
        "A. The vendor said it would arrive by Friday.",
        "B. Yes, the meeting room is upstairs.",
        "C. I usually take the express train."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"The vendor said it would arrive by Friday.\" — [Câu hỏi When (hỏi thời gian)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_070",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Did you still need me to update the compliance report?",
      "audioScript": "Did you still need me to update the compliance report? A. No, I already sent the revised file. B. It is located near the service elevator. C. About twelve people attended.",
      "transcript": "Did you still need me to update the compliance report?\n(A) No, I already sent the revised file.\n(B) It is located near the service elevator.\n(C) About twelve people attended.",
      "options": [
        "A. No, I already sent the revised file.",
        "B. It is located near the service elevator.",
        "C. About twelve people attended."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"No, I already sent the revised file.\" — [Câu hỏi Yes/No hoặc đề nghị]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_071",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "700+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Why was the mobile-login launch delayed?",
      "audioScript": "Why was the mobile-login launch delayed? A. Because the encryption test took longer than expected. B. The new badge scanner is beside the entrance. C. I can reserve a larger room.",
      "transcript": "Why was the mobile-login launch delayed?\n(A) Because the encryption test took longer than expected.\n(B) The new badge scanner is beside the entrance.\n(C) I can reserve a larger room.",
      "options": [
        "A. Because the encryption test took longer than expected.",
        "B. The new badge scanner is beside the entrance.",
        "C. I can reserve a larger room."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"Because the encryption test took longer than expected.\" — [Câu hỏi Why (hỏi lý do)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_072",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Who is coordinating the AI ethics workshop?",
      "audioScript": "Who is coordinating the AI ethics workshop? A. Please ask Mia; she manages the training calendar. B. Yes, the tablet has a protective case. C. The dashboard was updated twice.",
      "transcript": "Who is coordinating the AI ethics workshop?\n(A) Please ask Mia; she manages the training calendar.\n(B) Yes, the tablet has a protective case.\n(C) The dashboard was updated twice.",
      "options": [
        "A. Please ask Mia; she manages the training calendar.",
        "B. Yes, the tablet has a protective case.",
        "C. The dashboard was updated twice."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"Please ask Mia; she manages the training calendar.\" — [Câu hỏi Who (hỏi người)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_073",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Did anyone restart the tablet at the registration desk?",
      "audioScript": "Did anyone restart the tablet at the registration desk? A. I reset the tablet this morning. B. The meeting room seats twelve people. C. Yes, the report was printed yesterday.",
      "transcript": "Did anyone restart the tablet at the registration desk?\n(A) I reset the tablet this morning.\n(B) The meeting room seats twelve people.\n(C) Yes, the report was printed yesterday.",
      "options": [
        "A. I reset the tablet this morning.",
        "B. The meeting room seats twelve people.",
        "C. Yes, the report was printed yesterday."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"I reset the tablet this morning.\" — [Câu hỏi Yes/No hoặc đề nghị]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_074",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "When should we begin the product-demo rehearsal?",
      "audioScript": "When should we begin the product-demo rehearsal? A. Not until the consultant arrives. B. It is made of recycled paper. C. The cafeteria is downstairs.",
      "transcript": "When should we begin the product-demo rehearsal?\n(A) Not until the consultant arrives.\n(B) It is made of recycled paper.\n(C) The cafeteria is downstairs.",
      "options": [
        "A. Not until the consultant arrives.",
        "B. It is made of recycled paper.",
        "C. The cafeteria is downstairs."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"Not until the consultant arrives.\" — [Câu hỏi When (hỏi thời gian)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_075",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "700+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Do all drafts have to be reviewed by legal?",
      "audioScript": "Do all drafts have to be reviewed by legal? A. Only the final version needs approval. B. I prefer the window seat. C. She bought it near the station.",
      "transcript": "Do all drafts have to be reviewed by legal?\n(A) Only the final version needs approval.\n(B) I prefer the window seat.\n(C) She bought it near the station.",
      "options": [
        "A. Only the final version needs approval.",
        "B. I prefer the window seat.",
        "C. She bought it near the station."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"Only the final version needs approval.\" — [Câu hỏi Yes/No hoặc đề nghị]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_076",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Could you send me the updated invoice template?",
      "audioScript": "Could you send me the updated invoice template? A. Sure, I can send it now. B. The shipment weighs two kilograms. C. No, the elevator is faster.",
      "transcript": "Could you send me the updated invoice template?\n(A) Sure, I can send it now.\n(B) The shipment weighs two kilograms.\n(C) No, the elevator is faster.",
      "options": [
        "A. Sure, I can send it now.",
        "B. The shipment weighs two kilograms.",
        "C. No, the elevator is faster."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"Sure, I can send it now.\" — [Câu hỏi Yes/No hoặc đề nghị]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_077",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Could you forward the updated agenda to the project team?",
      "audioScript": "Could you forward the updated agenda to the project team? A. Certainly. I will forward it this afternoon. B. The warranty lasts for two years. C. No, the lobby is on the first floor.",
      "transcript": "Could you forward the updated agenda to the project team?\n(A) Certainly. I will forward it this afternoon.\n(B) The warranty lasts for two years.\n(C) No, the lobby is on the first floor.",
      "options": [
        "A. Certainly. I will forward it this afternoon.",
        "B. The warranty lasts for two years.",
        "C. No, the lobby is on the first floor."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"Certainly. I will forward it this afternoon.\" — [Câu hỏi Yes/No hoặc đề nghị]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_078",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "When should we reopen the training room?",
      "audioScript": "When should we reopen the training room? A. After the safety inspection is complete. B. At the north entrance. C. It was printed in color.",
      "transcript": "When should we reopen the training room?\n(A) After the safety inspection is complete.\n(B) At the north entrance.\n(C) It was printed in color.",
      "options": [
        "A. After the safety inspection is complete.",
        "B. At the north entrance.",
        "C. It was printed in color."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"After the safety inspection is complete.\" — [Câu hỏi When (hỏi thời gian)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_079",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Where are the signed vendor agreements stored?",
      "audioScript": "Where are the signed vendor agreements stored? A. In the secure archive room. B. Because the contract was revised. C. She will call the supplier.",
      "transcript": "Where are the signed vendor agreements stored?\n(A) In the secure archive room.\n(B) Because the contract was revised.\n(C) She will call the supplier.",
      "options": [
        "A. In the secure archive room.",
        "B. Because the contract was revised.",
        "C. She will call the supplier."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"In the secure archive room.\" — [Câu hỏi Where (hỏi địa điểm)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_080",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "700+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Who has the latest revenue figures for the investor briefing?",
      "audioScript": "Who has the latest revenue figures for the investor briefing? A. I think Mr. Alvarez has the latest figures. B. Only two boxes were delivered. C. The cafeteria closes at seven.",
      "transcript": "Who has the latest revenue figures for the investor briefing?\n(A) I think Mr. Alvarez has the latest figures.\n(B) Only two boxes were delivered.\n(C) The cafeteria closes at seven.",
      "options": [
        "A. I think Mr. Alvarez has the latest figures.",
        "B. Only two boxes were delivered.",
        "C. The cafeteria closes at seven."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"I think Mr. Alvarez has the latest figures.\" — [Câu hỏi Who (hỏi người)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_081",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Is the webinar open to overseas employees?",
      "audioScript": "Is the webinar open to overseas employees? A. Yes, but only for registered attendees. B. The shuttle leaves from Gate 4. C. I downloaded the template yesterday.",
      "transcript": "Is the webinar open to overseas employees?\n(A) Yes, but only for registered attendees.\n(B) The shuttle leaves from Gate 4.\n(C) I downloaded the template yesterday.",
      "options": [
        "A. Yes, but only for registered attendees.",
        "B. The shuttle leaves from Gate 4.",
        "C. I downloaded the template yesterday."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"Yes, but only for registered attendees.\" — [Câu hỏi Yes/No hoặc đề nghị]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_082",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Should we book a larger conference room for the product demo?",
      "audioScript": "Should we book a larger conference room for the product demo? A. Good idea. I will reserve a larger one. B. It starts at 8:45 tomorrow. C. The receipt is in the envelope.",
      "transcript": "Should we book a larger conference room for the product demo?\n(A) Good idea. I will reserve a larger one.\n(B) It starts at 8:45 tomorrow.\n(C) The receipt is in the envelope.",
      "options": [
        "A. Good idea. I will reserve a larger one.",
        "B. It starts at 8:45 tomorrow.",
        "C. The receipt is in the envelope."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"Good idea. I will reserve a larger one.\" — [Câu hỏi Yes/No hoặc đề nghị]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_083",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Why is the warehouse tracking system offline?",
      "audioScript": "Why is the warehouse tracking system offline? A. Because several sensors are being replaced. B. At the west loading dock. C. No, the invoice was approved.",
      "transcript": "Why is the warehouse tracking system offline?\n(A) Because several sensors are being replaced.\n(B) At the west loading dock.\n(C) No, the invoice was approved.",
      "options": [
        "A. Because several sensors are being replaced.",
        "B. At the west loading dock.",
        "C. No, the invoice was approved."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"Because several sensors are being replaced.\" — [Câu hỏi Why (hỏi lý do)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_084",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "700+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Have the laboratory test results arrived?",
      "audioScript": "Have the laboratory test results arrived? A. Not yet, but I expect them before noon. B. The printer is next to the elevator. C. I chose the vegetarian option.",
      "transcript": "Have the laboratory test results arrived?\n(A) Not yet, but I expect them before noon.\n(B) The printer is next to the elevator.\n(C) I chose the vegetarian option.",
      "options": [
        "A. Not yet, but I expect them before noon.",
        "B. The printer is next to the elevator.",
        "C. I chose the vegetarian option."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"Not yet, but I expect them before noon.\" — [Câu hỏi Yes/No hoặc đề nghị]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_085",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Do you prefer the printed manual or the digital version?",
      "audioScript": "Do you prefer the printed manual or the digital version? A. The digital version is easier to update. B. It was installed last spring. C. I spoke with the technician.",
      "transcript": "Do you prefer the printed manual or the digital version?\n(A) The digital version is easier to update.\n(B) It was installed last spring.\n(C) I spoke with the technician.",
      "options": [
        "A. The digital version is easier to update.",
        "B. It was installed last spring.",
        "C. I spoke with the technician."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"The digital version is easier to update.\" — [Câu hỏi lựa chọn (A or B)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_086",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Isn't the marketing proposal due tomorrow?",
      "audioScript": "Isn't the marketing proposal due tomorrow? A. No, the deadline was extended to Friday. B. The client uses a different password. C. Yes, the projector is very bright.",
      "transcript": "Isn't the marketing proposal due tomorrow?\n(A) No, the deadline was extended to Friday.\n(B) The client uses a different password.\n(C) Yes, the projector is very bright.",
      "options": [
        "A. No, the deadline was extended to Friday.",
        "B. The client uses a different password.",
        "C. Yes, the projector is very bright."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"No, the deadline was extended to Friday.\" — [Câu trần thuật / hỏi gián tiếp trong hội thoại ngắn]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_087",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Who approved the revised travel policy?",
      "audioScript": "Who approved the revised travel policy? A. The trip takes about three hours. B. Ms. Delgado said she would. C. It is available on the intranet.",
      "transcript": "Who approved the revised travel policy?\n(A) The trip takes about three hours.\n(B) Ms. Delgado said she would.\n(C) It is available on the intranet.",
      "options": [
        "A. The trip takes about three hours.",
        "B. Ms. Delgado said she would.",
        "C. It is available on the intranet."
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: (B) \"Ms. Delgado said she would.\" — [Câu hỏi Who (hỏi người)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_088",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Why hasn't the courier arrived yet?",
      "audioScript": "Why hasn't the courier arrived yet? A. At the reception desk. B. Two large envelopes. C. The highway is closed for repairs.",
      "transcript": "Why hasn't the courier arrived yet?\n(A) At the reception desk.\n(B) Two large envelopes.\n(C) The highway is closed for repairs.",
      "options": [
        "A. At the reception desk.",
        "B. Two large envelopes.",
        "C. The highway is closed for repairs."
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: (C) \"The highway is closed for repairs.\" — [Câu hỏi Why (hỏi lý do)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_089",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Where should I store the replacement filters?",
      "audioScript": "Where should I store the replacement filters? A. On the shelf beside the maintenance office. B. They were replaced yesterday. C. The air conditioner is quieter now.",
      "transcript": "Where should I store the replacement filters?\n(A) On the shelf beside the maintenance office.\n(B) They were replaced yesterday.\n(C) The air conditioner is quieter now.",
      "options": [
        "A. On the shelf beside the maintenance office.",
        "B. They were replaced yesterday.",
        "C. The air conditioner is quieter now."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"On the shelf beside the maintenance office.\" — [Câu hỏi Where (hỏi địa điểm)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_090",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Could you send me the revised seating chart?",
      "audioScript": "Could you send me the revised seating chart? A. The auditorium seats two hundred. B. I'll attach it to an email now. C. No, the meeting starts at nine.",
      "transcript": "Could you send me the revised seating chart?\n(A) The auditorium seats two hundred.\n(B) I'll attach it to an email now.\n(C) No, the meeting starts at nine.",
      "options": [
        "A. The auditorium seats two hundred.",
        "B. I'll attach it to an email now.",
        "C. No, the meeting starts at nine."
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: (B) \"I'll attach it to an email now.\" — [Câu hỏi Yes/No hoặc đề nghị]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_091",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Isn't the copier warranty still valid?",
      "audioScript": "Isn't the copier warranty still valid? A. The copies are on my desk. B. A technician fixed the scanner. C. No, it expired last month.",
      "transcript": "Isn't the copier warranty still valid?\n(A) The copies are on my desk.\n(B) A technician fixed the scanner.\n(C) No, it expired last month.",
      "options": [
        "A. The copies are on my desk.",
        "B. A technician fixed the scanner.",
        "C. No, it expired last month."
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: (C) \"No, it expired last month.\" — [Câu trần thuật / hỏi gián tiếp trong hội thoại ngắn]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_092",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "How often are the laboratory scales recalibrated?",
      "audioScript": "How often are the laboratory scales recalibrated? A. Every six months. B. By a certified technician. C. In the equipment cabinet.",
      "transcript": "How often are the laboratory scales recalibrated?\n(A) Every six months.\n(B) By a certified technician.\n(C) In the equipment cabinet.",
      "options": [
        "A. Every six months.",
        "B. By a certified technician.",
        "C. In the equipment cabinet."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"Every six months.\" — [Câu hỏi How (hỏi cách thức/số lượng/thời lượng)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_093",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Which loading dock is the produce shipment going to?",
      "audioScript": "Which loading dock is the produce shipment going to? A. About forty crates. B. The one behind Warehouse B. C. It arrived before sunrise.",
      "transcript": "Which loading dock is the produce shipment going to?\n(A) About forty crates.\n(B) The one behind Warehouse B.\n(C) It arrived before sunrise.",
      "options": [
        "A. About forty crates.",
        "B. The one behind Warehouse B.",
        "C. It arrived before sunrise."
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: (B) \"The one behind Warehouse B.\" — [Câu hỏi Wh- (xác định đối tượng/sự việc)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_094",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "When will the auditors meet with the finance team?",
      "audioScript": "When will the auditors meet with the finance team? A. In the finance director's office. B. They reviewed the annual report. C. Right after lunch.",
      "transcript": "When will the auditors meet with the finance team?\n(A) In the finance director's office.\n(B) They reviewed the annual report.\n(C) Right after lunch.",
      "options": [
        "A. In the finance director's office.",
        "B. They reviewed the annual report.",
        "C. Right after lunch."
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: (C) \"Right after lunch.\" — [Câu hỏi When (hỏi thời gian)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_095",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "The east entrance will be closed during the renovation.",
      "audioScript": "The east entrance will be closed during the renovation. A. Then I'll use the parking-garage entrance. B. The contractor submitted an estimate. C. It closes at seven on weekdays.",
      "transcript": "The east entrance will be closed during the renovation.\n(A) Then I'll use the parking-garage entrance.\n(B) The contractor submitted an estimate.\n(C) It closes at seven on weekdays.",
      "options": [
        "A. Then I'll use the parking-garage entrance.",
        "B. The contractor submitted an estimate.",
        "C. It closes at seven on weekdays."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"Then I'll use the parking-garage entrance.\" — [Câu trần thuật / hỏi gián tiếp trong hội thoại ngắn]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_096",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Would you mind checking these sales figures again?",
      "audioScript": "Would you mind checking these sales figures again? A. Sales increased in the northern region. B. Sure, which quarter should I start with? C. The figures are printed in blue.",
      "transcript": "Would you mind checking these sales figures again?\n(A) Sales increased in the northern region.\n(B) Sure, which quarter should I start with?\n(C) The figures are printed in blue.",
      "options": [
        "A. Sales increased in the northern region.",
        "B. Sure, which quarter should I start with?",
        "C. The figures are printed in blue."
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: (B) \"Sure, which quarter should I start with?\" — [Câu hỏi Yes/No hoặc đề nghị]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_097",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "700+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Should we postpone the software demonstration?",
      "audioScript": "Should we postpone the software demonstration? A. The software license is renewable. B. It was demonstrated in the lobby. C. Let's wait for the client's reply first.",
      "transcript": "Should we postpone the software demonstration?\n(A) The software license is renewable.\n(B) It was demonstrated in the lobby.\n(C) Let's wait for the client's reply first.",
      "options": [
        "A. The software license is renewable.",
        "B. It was demonstrated in the lobby.",
        "C. Let's wait for the client's reply first."
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: (C) \"Let's wait for the client's reply first.\" — [Câu hỏi Yes/No hoặc đề nghị]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_098",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "How long is the conference room reserved for?",
      "audioScript": "How long is the conference room reserved for? A. Until four thirty. B. For the regional managers. C. On the twelfth floor.",
      "transcript": "How long is the conference room reserved for?\n(A) Until four thirty.\n(B) For the regional managers.\n(C) On the twelfth floor.",
      "options": [
        "A. Until four thirty.",
        "B. For the regional managers.",
        "C. On the twelfth floor."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"Until four thirty.\" — [Câu hỏi How (hỏi cách thức/số lượng/thời lượng)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_099",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "What time does the airport shuttle leave?",
      "audioScript": "What time does the airport shuttle leave? A. From the main hotel entrance. B. It holds twelve passengers. C. At a quarter past six.",
      "transcript": "What time does the airport shuttle leave?\n(A) From the main hotel entrance.\n(B) It holds twelve passengers.\n(C) At a quarter past six.",
      "options": [
        "A. From the main hotel entrance.",
        "B. It holds twelve passengers.",
        "C. At a quarter past six."
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: (C) \"At a quarter past six.\" — [Câu hỏi When (hỏi thời gian)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_100",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Who's giving the orientation to the new interns?",
      "audioScript": "Who's giving the orientation to the new interns? A. The session lasts all morning. B. Daniel from human resources is. C. In the training suite.",
      "transcript": "Who's giving the orientation to the new interns?\n(A) The session lasts all morning.\n(B) Daniel from human resources is.\n(C) In the training suite.",
      "options": [
        "A. The session lasts all morning.",
        "B. Daniel from human resources is.",
        "C. In the training suite."
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: (B) \"Daniel from human resources is.\" — [Câu hỏi Who (hỏi người)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_101",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Why don't we move tomorrow's training session online?",
      "audioScript": "Why don't we move tomorrow's training session online? A. That would solve the room shortage. B. The training manual is on my desk. C. Because the network was upgraded.",
      "transcript": "Why don't we move tomorrow's training session online?\n(A) That would solve the room shortage.\n(B) The training manual is on my desk.\n(C) Because the network was upgraded.",
      "options": [
        "A. That would solve the room shortage.",
        "B. The training manual is on my desk.",
        "C. Because the network was upgraded."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"That would solve the room shortage.\" — [Câu hỏi Why (hỏi lý do)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_102",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "700+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Haven't the revised invoices been sent to the clients?",
      "audioScript": "Haven't the revised invoices been sent to the clients? A. The clients requested itemized bills. B. They're still waiting for the director's signature. C. We sent three sales representatives.",
      "transcript": "Haven't the revised invoices been sent to the clients?\n(A) The clients requested itemized bills.\n(B) They're still waiting for the director's signature.\n(C) We sent three sales representatives.",
      "options": [
        "A. The clients requested itemized bills.",
        "B. They're still waiting for the director's signature.",
        "C. We sent three sales representatives."
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: (B) \"They're still waiting for the director's signature.\" — [Câu trần thuật / hỏi gián tiếp trong hội thoại ngắn]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_103",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "400+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Where did you put the inspection forms?",
      "audioScript": "Where did you put the inspection forms? A. The inspection took two hours. B. I filled out all six forms. C. In the top drawer of the filing cabinet.",
      "transcript": "Where did you put the inspection forms?\n(A) The inspection took two hours.\n(B) I filled out all six forms.\n(C) In the top drawer of the filing cabinet.",
      "options": [
        "A. The inspection took two hours.",
        "B. I filled out all six forms.",
        "C. In the top drawer of the filing cabinet."
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: (C) \"In the top drawer of the filing cabinet.\" — [Câu hỏi Where (hỏi địa điểm)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_104",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Can I borrow the barcode scanner for a few minutes?",
      "audioScript": "Can I borrow the barcode scanner for a few minutes? A. As soon as I finish this inventory check. B. The barcodes were printed yesterday. C. It takes only a few minutes.",
      "transcript": "Can I borrow the barcode scanner for a few minutes?\n(A) As soon as I finish this inventory check.\n(B) The barcodes were printed yesterday.\n(C) It takes only a few minutes.",
      "options": [
        "A. As soon as I finish this inventory check.",
        "B. The barcodes were printed yesterday.",
        "C. It takes only a few minutes."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"As soon as I finish this inventory check.\" — [Câu hỏi Yes/No hoặc đề nghị]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_105",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "700+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "The data migration will take two hours longer than expected.",
      "audioScript": "The data migration will take two hours longer than expected. A. The database contains customer records. B. It was expected by the technical team. C. Then let's notify the evening-shift staff.",
      "transcript": "The data migration will take two hours longer than expected.\n(A) The database contains customer records.\n(B) It was expected by the technical team.\n(C) Then let's notify the evening-shift staff.",
      "options": [
        "A. The database contains customer records.",
        "B. It was expected by the technical team.",
        "C. Then let's notify the evening-shift staff."
      ],
      "ans": 2,
      "ansLetter": "C",
      "explanation_vi": "Đáp án đúng: (C) \"Then let's notify the evening-shift staff.\" — [Câu trần thuật / hỏi gián tiếp trong hội thoại ngắn]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_106",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "550+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "How many candidates have confirmed their interview times?",
      "audioScript": "How many candidates have confirmed their interview times? A. The interviews begin on Monday. B. Six have confirmed so far. C. In the human resources office.",
      "transcript": "How many candidates have confirmed their interview times?\n(A) The interviews begin on Monday.\n(B) Six have confirmed so far.\n(C) In the human resources office.",
      "options": [
        "A. The interviews begin on Monday.",
        "B. Six have confirmed so far.",
        "C. In the human resources office."
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: (B) \"Six have confirmed so far.\" — [Câu hỏi How (hỏi cách thức/số lượng/thời lượng)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_107",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "700+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Didn't the supplier agree to cover the rush fee?",
      "audioScript": "Didn't the supplier agree to cover the rush fee? A. Only if we ordered before noon. B. At the loading dock. C. The invoice was printed yesterday.",
      "transcript": "Didn't the supplier agree to cover the rush fee?\n(A) Only if we ordered before noon.\n(B) At the loading dock.\n(C) The invoice was printed yesterday.",
      "options": [
        "A. Only if we ordered before noon.",
        "B. At the loading dock.",
        "C. The invoice was printed yesterday."
      ],
      "ans": 0,
      "ansLetter": "A",
      "explanation_vi": "Đáp án đúng: (A) \"Only if we ordered before noon.\" — [Câu trần thuật / hỏi gián tiếp trong hội thoại ngắn]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_108",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "700+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "Who's taking minutes while Lena presents the quarterly forecast?",
      "audioScript": "Who's taking minutes while Lena presents the quarterly forecast? A. The forecast was revised twice. B. I can, unless Martin has already volunteered. C. In the main conference room.",
      "transcript": "Who's taking minutes while Lena presents the quarterly forecast?\n(A) The forecast was revised twice.\n(B) I can, unless Martin has already volunteered.\n(C) In the main conference room.",
      "options": [
        "A. The forecast was revised twice.",
        "B. I can, unless Martin has already volunteered.",
        "C. In the main conference room."
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: (B) \"I can, unless Martin has already volunteered.\" — [Câu hỏi Who (hỏi người)]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    },
    {
      "id": "ocean_p2_109",
      "part": 2,
      "topic": "Hỏi & Đáp (Open TOEIC)",
      "difficulty": "700+",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "q": "The backup server still hasn't synchronized with the billing system.",
      "audioScript": "The backup server still hasn't synchronized with the billing system. A. The invoice includes tax. B. I'll postpone the switchover, then. C. It is stored in the supply cabinet.",
      "transcript": "The backup server still hasn't synchronized with the billing system.\n(A) The invoice includes tax.\n(B) I'll postpone the switchover, then.\n(C) It is stored in the supply cabinet.",
      "options": [
        "A. The invoice includes tax.",
        "B. I'll postpone the switchover, then.",
        "C. It is stored in the supply cabinet."
      ],
      "ans": 1,
      "ansLetter": "B",
      "explanation_vi": "Đáp án đúng: (B) \"I'll postpone the switchover, then.\" — [Câu trần thuật / hỏi gián tiếp trong hội thoại ngắn]. Chọn phương án phản hồi khớp ngữ cảnh và loại trừ bẫy lặp từ."
    }
  ],
  "part3": [
    {
      "setId": "ocean_p3_set01",
      "part": 3,
      "setNumber": 14,
      "topic": "Open TOEIC Part 3 · Hội thoại #1",
      "accent": "US",
      "secondaryAccent": "UK",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "W: Hi, Daniel. The client moved tomorrow's product presentation from 10 A.M. to 2 P.M. M: Thanks for letting me know. I'll update the room reservation and notify the design team. W: Great. Please ask them to bring the revised brochures.",
      "transcript": "W: Hi, Daniel. The client moved tomorrow's product presentation from 10 A.M. to 2 P.M. M: Thanks for letting me know. I'll update the room reservation and notify the design team. W: Great. Please ask them to bring the revised brochures.",
      "dialogue": "W: Hi, Daniel. The client moved tomorrow's product presentation from 10 A.M. to 2 P.M. M: Thanks for letting me know. I'll update the room reservation and notify the design team. W: Great. Please ask them to bring the revised brochures.",
      "questions": [
        {
          "id": "ocean_p3_set01_q1",
          "q": "What are the speakers mainly discussing?",
          "options": [
            "A. A change to a presentation",
            "B. A new product price",
            "C. A hiring decision",
            "D. A travel reimbursement"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) A change to a presentation — Ý chính / Mục đích cuộc trao đổi hoặc bài nói (nghe kỹ câu mở đầu).",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set01_q2",
          "q": "What will the man do?",
          "options": [
            "A. Reserve a room and contact a team",
            "B. Print employee badges",
            "C. Meet a supplier at the airport",
            "D. Cancel a product launch"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Reserve a room and contact a team — Hành động tiếp theo / Yêu cầu ở phần cuối đoạn nghe.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set01_q3",
          "q": "What does the woman ask the design team to bring?",
          "options": [
            "A. Revised brochures",
            "B. Expense reports",
            "C. Laptop warranties",
            "D. Customer surveys"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Revised brochures — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p3_set02",
      "part": 3,
      "setNumber": 15,
      "topic": "Open TOEIC Part 3 · Hội thoại #2",
      "accent": "US",
      "secondaryAccent": "UK",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "M: Good afternoon. I have a reservation under the name Chen, but my flight arrives after midnight. W: That's fine. I'll mark your reservation for late arrival. Would you also like us to arrange airport transportation? M: Yes, please. That would be very helpful.",
      "transcript": "M: Good afternoon. I have a reservation under the name Chen, but my flight arrives after midnight. W: That's fine. I'll mark your reservation for late arrival. Would you also like us to arrange airport transportation? M: Yes, please. That would be very helpful.",
      "dialogue": "M: Good afternoon. I have a reservation under the name Chen, but my flight arrives after midnight. W: That's fine. I'll mark your reservation for late arrival. Would you also like us to arrange airport transportation? M: Yes, please. That would be very helpful.",
      "questions": [
        {
          "id": "ocean_p3_set02_q1",
          "q": "Where most likely does the woman work?",
          "options": [
            "A. At a hotel",
            "B. At a factory",
            "C. At a bank",
            "D. At a museum"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) At a hotel — Câu hỏi suy luận / hàm ý dựa trên ngữ cảnh hội thoại.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set02_q2",
          "q": "What concern does the man mention?",
          "options": [
            "A. He will arrive very late",
            "B. His room is too small",
            "C. His payment was rejected",
            "D. His luggage is missing"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) He will arrive very late — Vấn đề / Trở ngại phát sinh được người nói nhắc tới.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set02_q3",
          "q": "What service does the man request?",
          "options": [
            "A. Airport transportation",
            "B. Laundry repair",
            "C. Conference catering",
            "D. Package delivery"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Airport transportation — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p3_set03",
      "part": 3,
      "setNumber": 16,
      "topic": "Open TOEIC Part 3 · Hội thoại #3",
      "accent": "US",
      "secondaryAccent": "UK",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "W: We received a message from our shipping company. The office chairs won't arrive until Friday because of a storm. M: That's a problem. The new employees start on Thursday. W: We can move some chairs from the training room temporarily.",
      "transcript": "W: We received a message from our shipping company. The office chairs won't arrive until Friday because of a storm. M: That's a problem. The new employees start on Thursday. W: We can move some chairs from the training room temporarily.",
      "dialogue": "W: We received a message from our shipping company. The office chairs won't arrive until Friday because of a storm. M: That's a problem. The new employees start on Thursday. W: We can move some chairs from the training room temporarily.",
      "questions": [
        {
          "id": "ocean_p3_set03_q1",
          "q": "Why will the delivery be late?",
          "options": [
            "A. Because of severe weather",
            "B. Because payment is missing",
            "C. Because the order was canceled",
            "D. Because the warehouse is full"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Because of severe weather — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set03_q2",
          "q": "What will happen on Thursday?",
          "options": [
            "A. New employees will begin work",
            "B. The chairs will be repaired",
            "C. A storm will reach the city",
            "D. The training room will close"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) New employees will begin work — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set03_q3",
          "q": "What does the woman suggest?",
          "options": [
            "A. Using chairs from another room",
            "B. Buying desks online",
            "C. Postponing employee training",
            "D. Calling every supplier"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Using chairs from another room — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p3_set04",
      "part": 3,
      "setNumber": 17,
      "topic": "Open TOEIC Part 3 · Hội thoại #4",
      "accent": "US",
      "secondaryAccent": "UK",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "M: Ms. Owens, your résumé shows extensive experience in international sales. Could you tell me about your work in Singapore? W: Certainly. I managed a team of twelve and helped increase regional revenue by eighteen percent. M: Impressive. The next step is a video interview with our vice president.",
      "transcript": "M: Ms. Owens, your résumé shows extensive experience in international sales. Could you tell me about your work in Singapore? W: Certainly. I managed a team of twelve and helped increase regional revenue by eighteen percent. M: Impressive. The next step is a video interview with our vice president.",
      "dialogue": "M: Ms. Owens, your résumé shows extensive experience in international sales. Could you tell me about your work in Singapore? W: Certainly. I managed a team of twelve and helped increase regional revenue by eighteen percent. M: Impressive. The next step is a video interview with our vice president.",
      "questions": [
        {
          "id": "ocean_p3_set04_q1",
          "q": "What is the purpose of the conversation?",
          "options": [
            "A. To conduct a job interview",
            "B. To negotiate a sales contract",
            "C. To revise a travel itinerary",
            "D. To inspect a branch office"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) To conduct a job interview — Ý chính / Mục đích cuộc trao đổi hoặc bài nói (nghe kỹ câu mở đầu).",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set04_q2",
          "q": "What did the woman accomplish in Singapore?",
          "options": [
            "A. She increased regional revenue",
            "B. She opened twelve stores",
            "C. She designed a new product",
            "D. She reduced travel costs"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) She increased regional revenue — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set04_q3",
          "q": "What will the woman most likely do next?",
          "options": [
            "A. Have another interview",
            "B. Submit an expense report",
            "C. Attend a trade show",
            "D. Train new employees"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Have another interview — Hành động tiếp theo / Yêu cầu ở phần cuối đoạn nghe.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p3_set05",
      "part": 3,
      "setNumber": 18,
      "topic": "Open TOEIC Part 3 · Hội thoại #5",
      "accent": "US",
      "secondaryAccent": "UK",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "W: The coffee machine in the employee lounge is leaking again. M: I'll call the repair company, but they may not come until tomorrow. W: In that case, let's put up a sign and move the smaller machine from the second floor.",
      "transcript": "W: The coffee machine in the employee lounge is leaking again. M: I'll call the repair company, but they may not come until tomorrow. W: In that case, let's put up a sign and move the smaller machine from the second floor.",
      "dialogue": "W: The coffee machine in the employee lounge is leaking again. M: I'll call the repair company, but they may not come until tomorrow. W: In that case, let's put up a sign and move the smaller machine from the second floor.",
      "questions": [
        {
          "id": "ocean_p3_set05_q1",
          "q": "What problem is mentioned?",
          "options": [
            "A. A machine is leaking",
            "B. A lounge is overcrowded",
            "C. A repair bill is missing",
            "D. A sign was printed incorrectly"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) A machine is leaking — Vấn đề / Trở ngại phát sinh được người nói nhắc tới.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set05_q2",
          "q": "What will the man probably do?",
          "options": [
            "A. Contact a repair company",
            "B. Order more coffee",
            "C. Clean the second floor",
            "D. Replace an employee"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Contact a repair company — Hành động tiếp theo / Yêu cầu ở phần cuối đoạn nghe.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set05_q3",
          "q": "What does the woman propose?",
          "options": [
            "A. Moving another machine",
            "B. Closing the building",
            "C. Canceling tomorrow's meeting",
            "D. Buying a refrigerator"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Moving another machine — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p3_set06",
      "part": 3,
      "setNumber": 19,
      "topic": "Open TOEIC Part 3 · Hội thoại #6",
      "accent": "US",
      "secondaryAccent": "UK",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "M: The online advertisement attracted more visitors than expected, but few of them completed a purchase. W: Perhaps the checkout process is too complicated. We should ask the Web team to review it. M: Agreed. I'll also compare our prices with those of our competitors.",
      "transcript": "M: The online advertisement attracted more visitors than expected, but few of them completed a purchase. W: Perhaps the checkout process is too complicated. We should ask the Web team to review it. M: Agreed. I'll also compare our prices with those of our competitors.",
      "dialogue": "M: The online advertisement attracted more visitors than expected, but few of them completed a purchase. W: Perhaps the checkout process is too complicated. We should ask the Web team to review it. M: Agreed. I'll also compare our prices with those of our competitors.",
      "questions": [
        {
          "id": "ocean_p3_set06_q1",
          "q": "What are the speakers concerned about?",
          "options": [
            "A. A low purchase rate",
            "B. A delayed advertisement",
            "C. A lack of website visitors",
            "D. A shortage of products"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) A low purchase rate — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set06_q2",
          "q": "What does the woman suggest?",
          "options": [
            "A. Reviewing the checkout process",
            "B. Hiring more salespeople",
            "C. Closing the online store",
            "D. Changing the company logo"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Reviewing the checkout process — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set06_q3",
          "q": "What will the man compare?",
          "options": [
            "A. Product prices",
            "B. Employee schedules",
            "C. Shipping routes",
            "D. Advertising images"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Product prices — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p3_set07",
      "part": 3,
      "setNumber": 20,
      "topic": "Open TOEIC Part 3 · Hội thoại #7",
      "accent": "US",
      "secondaryAccent": "UK",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "W: Hello, I'm calling about order 7615. We need thirty notebooks instead of twenty. M: I can update the quantity, but the delivery date may move from Tuesday to Wednesday. W: Wednesday is fine, as long as the boxes arrive before noon.",
      "transcript": "W: Hello, I'm calling about order 7615. We need thirty notebooks instead of twenty. M: I can update the quantity, but the delivery date may move from Tuesday to Wednesday. W: Wednesday is fine, as long as the boxes arrive before noon.",
      "dialogue": "W: Hello, I'm calling about order 7615. We need thirty notebooks instead of twenty. M: I can update the quantity, but the delivery date may move from Tuesday to Wednesday. W: Wednesday is fine, as long as the boxes arrive before noon.",
      "questions": [
        {
          "id": "ocean_p3_set07_q1",
          "q": "Why is the woman calling?",
          "options": [
            "A. To change an order quantity",
            "B. To report damaged notebooks",
            "C. To request a refund",
            "D. To apply for a job"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) To change an order quantity — Ý chính / Mục đích cuộc trao đổi hoặc bài nói (nghe kỹ câu mở đầu).",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set07_q2",
          "q": "What may change?",
          "options": [
            "A. The delivery date",
            "B. The product color",
            "C. The payment method",
            "D. The shipping address"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) The delivery date — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set07_q3",
          "q": "What does the woman require?",
          "options": [
            "A. Delivery before noon",
            "B. A lower price",
            "C. Separate invoices",
            "D. Tuesday delivery"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Delivery before noon — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p3_set08",
      "part": 3,
      "setNumber": 21,
      "topic": "Open TOEIC Part 3 · Hội thoại #8",
      "accent": "US",
      "secondaryAccent": "UK",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "M: I tested the projector in Conference Room C, but the image is still too dark. W: The larger projector is available in Room A. We could move the presentation there. M: Good idea. I'll tell the attendees about the room change.",
      "transcript": "M: I tested the projector in Conference Room C, but the image is still too dark. W: The larger projector is available in Room A. We could move the presentation there. M: Good idea. I'll tell the attendees about the room change.",
      "dialogue": "M: I tested the projector in Conference Room C, but the image is still too dark. W: The larger projector is available in Room A. We could move the presentation there. M: Good idea. I'll tell the attendees about the room change.",
      "questions": [
        {
          "id": "ocean_p3_set08_q1",
          "q": "What problem does the man mention?",
          "options": [
            "A. A projector image is too dark",
            "B. A presentation file is missing",
            "C. A conference room is locked",
            "D. Several attendees are late"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) A projector image is too dark — Vấn đề / Trở ngại phát sinh được người nói nhắc tới.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set08_q2",
          "q": "What does the woman suggest?",
          "options": [
            "A. Using another room",
            "B. Buying a new computer",
            "C. Printing the slides",
            "D. Postponing the meeting"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Using another room — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set08_q3",
          "q": "What will the man do?",
          "options": [
            "A. Notify the attendees",
            "B. Repair the projector",
            "C. Reserve a restaurant",
            "D. Cancel the presentation"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Notify the attendees — Hành động tiếp theo / Yêu cầu ở phần cuối đoạn nghe.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p3_set09",
      "part": 3,
      "setNumber": 22,
      "topic": "Open TOEIC Part 3 · Hội thoại #9",
      "accent": "US",
      "secondaryAccent": "UK",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "W: The customer service workshop is almost full. Should we add a second session next week? M: Yes. Wednesday afternoon is open in the training room. W: Great. I'll ask Human Resources to send another announcement.",
      "transcript": "W: The customer service workshop is almost full. Should we add a second session next week? M: Yes. Wednesday afternoon is open in the training room. W: Great. I'll ask Human Resources to send another announcement.",
      "dialogue": "W: The customer service workshop is almost full. Should we add a second session next week? M: Yes. Wednesday afternoon is open in the training room. W: Great. I'll ask Human Resources to send another announcement.",
      "questions": [
        {
          "id": "ocean_p3_set09_q1",
          "q": "What are the speakers discussing?",
          "options": [
            "A. Adding another training session",
            "B. Canceling a customer order",
            "C. Moving to a new office",
            "D. Hiring a workshop instructor"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Adding another training session — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set09_q2",
          "q": "When is the training room available?",
          "options": [
            "A. Wednesday afternoon",
            "B. Monday morning",
            "C. Friday evening",
            "D. Saturday afternoon"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Wednesday afternoon — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set09_q3",
          "q": "What will the woman ask Human Resources to do?",
          "options": [
            "A. Send another announcement",
            "B. Reserve a restaurant",
            "C. Interview a candidate",
            "D. Prepare customer invoices"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Send another announcement — Hành động tiếp theo / Yêu cầu ở phần cuối đoạn nghe.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p3_set10",
      "part": 3,
      "setNumber": 23,
      "topic": "Open TOEIC Part 3 · Hội thoại #10",
      "accent": "US",
      "secondaryAccent": "UK",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "M: The refrigerator in the restaurant kitchen isn't maintaining the correct temperature. W: I called the service company, but their technician cannot come until Friday. M: Then we should move the dairy products to the smaller refrigerator in the bakery.",
      "transcript": "M: The refrigerator in the restaurant kitchen isn't maintaining the correct temperature. W: I called the service company, but their technician cannot come until Friday. M: Then we should move the dairy products to the smaller refrigerator in the bakery.",
      "dialogue": "M: The refrigerator in the restaurant kitchen isn't maintaining the correct temperature. W: I called the service company, but their technician cannot come until Friday. M: Then we should move the dairy products to the smaller refrigerator in the bakery.",
      "questions": [
        {
          "id": "ocean_p3_set10_q1",
          "q": "What problem is mentioned?",
          "options": [
            "A. A refrigerator is not cold enough",
            "B. A bakery order is late",
            "C. A kitchen employee is absent",
            "D. A restaurant is overcrowded"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) A refrigerator is not cold enough — Vấn đề / Trở ngại phát sinh được người nói nhắc tới.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set10_q2",
          "q": "When can the technician come?",
          "options": [
            "A. On Friday",
            "B. This afternoon",
            "C. On Monday",
            "D. Tomorrow morning"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) On Friday — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set10_q3",
          "q": "What does the man suggest?",
          "options": [
            "A. Moving some food",
            "B. Buying new equipment immediately",
            "C. Closing the bakery",
            "D. Canceling a delivery"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Moving some food — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p3_set11",
      "part": 3,
      "setNumber": 24,
      "topic": "Open TOEIC Part 3 · Hội thoại #11",
      "accent": "US",
      "secondaryAccent": "UK",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "W: I found a morning flight to Osaka, but it leaves at six ten. M: That's early. Is there a later flight that arrives before the conference dinner? W: Yes, one leaves at nine and arrives at noon. It costs thirty dollars more.",
      "transcript": "W: I found a morning flight to Osaka, but it leaves at six ten. M: That's early. Is there a later flight that arrives before the conference dinner? W: Yes, one leaves at nine and arrives at noon. It costs thirty dollars more.",
      "dialogue": "W: I found a morning flight to Osaka, but it leaves at six ten. M: That's early. Is there a later flight that arrives before the conference dinner? W: Yes, one leaves at nine and arrives at noon. It costs thirty dollars more.",
      "questions": [
        {
          "id": "ocean_p3_set11_q1",
          "q": "What are the speakers arranging?",
          "options": [
            "A. A flight",
            "B. A dinner menu",
            "C. A product delivery",
            "D. A training schedule"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) A flight — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set11_q2",
          "q": "Why does the man prefer a later flight?",
          "options": [
            "A. The first flight leaves very early",
            "B. He needs a cheaper ticket",
            "C. The conference has been canceled",
            "D. He wants to arrive after dinner"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) The first flight leaves very early — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set11_q3",
          "q": "What is said about the nine o'clock flight?",
          "options": [
            "A. It costs more",
            "B. It arrives in the evening",
            "C. It has no available seats",
            "D. It requires two transfers"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) It costs more — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p3_set12",
      "part": 3,
      "setNumber": 25,
      "topic": "Open TOEIC Part 3 · Hội thoại #12",
      "accent": "US",
      "secondaryAccent": "UK",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "M: The product photos on our website look blurry on mobile phones. W: I can resize the image files this afternoon. We should also test the pages on several screen sizes. M: Good. Please finish before the online sale begins tomorrow.",
      "transcript": "M: The product photos on our website look blurry on mobile phones. W: I can resize the image files this afternoon. We should also test the pages on several screen sizes. M: Good. Please finish before the online sale begins tomorrow.",
      "dialogue": "M: The product photos on our website look blurry on mobile phones. W: I can resize the image files this afternoon. We should also test the pages on several screen sizes. M: Good. Please finish before the online sale begins tomorrow.",
      "questions": [
        {
          "id": "ocean_p3_set12_q1",
          "q": "What issue are the speakers discussing?",
          "options": [
            "A. Blurry website images",
            "B. Incorrect product prices",
            "C. A delayed shipment",
            "D. A missing customer review"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Blurry website images — Vấn đề / Trở ngại phát sinh được người nói nhắc tới.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set12_q2",
          "q": "What does the woman propose doing?",
          "options": [
            "A. Testing different screen sizes",
            "B. Replacing all products",
            "C. Hiring a photographer today",
            "D. Closing the website"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Testing different screen sizes — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set12_q3",
          "q": "When should the work be completed?",
          "options": [
            "A. Before tomorrow's online sale",
            "B. By the end of next month",
            "C. After a customer survey",
            "D. Before today's lunch"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Before tomorrow's online sale — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p3_set13",
      "part": 3,
      "setNumber": 26,
      "topic": "Open TOEIC Part 3 · Hội thoại #13",
      "accent": "US",
      "secondaryAccent": "UK",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "W: The accounting team is moving to the sixth floor on Monday. M: Then we need to update the directory in the lobby. W: I'll also send a message to our regular delivery companies.",
      "transcript": "W: The accounting team is moving to the sixth floor on Monday. M: Then we need to update the directory in the lobby. W: I'll also send a message to our regular delivery companies.",
      "dialogue": "W: The accounting team is moving to the sixth floor on Monday. M: Then we need to update the directory in the lobby. W: I'll also send a message to our regular delivery companies.",
      "questions": [
        {
          "id": "ocean_p3_set13_q1",
          "q": "What will happen on Monday?",
          "options": [
            "A. A team will move to another floor",
            "B. A directory will be printed for sale",
            "C. A delivery company will close",
            "D. The lobby will be renovated"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) A team will move to another floor — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set13_q2",
          "q": "What does the man say needs to be updated?",
          "options": [
            "A. The lobby directory",
            "B. The accounting software",
            "C. The delivery schedule",
            "D. The company website"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) The lobby directory — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set13_q3",
          "q": "Whom will the woman contact?",
          "options": [
            "A. Regular delivery companies",
            "B. New accounting applicants",
            "C. Building inspectors",
            "D. Conference attendees"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Regular delivery companies — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p3_set14",
      "part": 3,
      "setNumber": 27,
      "topic": "Open TOEIC Part 3 · Hội thoại #14",
      "accent": "US",
      "secondaryAccent": "UK",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "M: The photos for the winter catalog are scheduled for Thursday, but the sample coats haven't arrived. W: The supplier says they will be delivered tomorrow morning. M: Good. Please check every item as soon as the boxes arrive.",
      "transcript": "M: The photos for the winter catalog are scheduled for Thursday, but the sample coats haven't arrived. W: The supplier says they will be delivered tomorrow morning. M: Good. Please check every item as soon as the boxes arrive.",
      "dialogue": "M: The photos for the winter catalog are scheduled for Thursday, but the sample coats haven't arrived. W: The supplier says they will be delivered tomorrow morning. M: Good. Please check every item as soon as the boxes arrive.",
      "questions": [
        {
          "id": "ocean_p3_set14_q1",
          "q": "What are the speakers preparing for?",
          "options": [
            "A. A catalog photo session",
            "B. A winter conference",
            "C. A supplier interview",
            "D. A clothing sale today"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) A catalog photo session — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set14_q2",
          "q": "When should the coats arrive?",
          "options": [
            "A. Tomorrow morning",
            "B. Thursday evening",
            "C. Next winter",
            "D. This afternoon"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Tomorrow morning — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set14_q3",
          "q": "What does the man ask the woman to do?",
          "options": [
            "A. Inspect the delivered items",
            "B. Cancel the photo session",
            "C. Return all the coats",
            "D. Call a different photographer"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Inspect the delivered items — Hành động tiếp theo / Yêu cầu ở phần cuối đoạn nghe.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p3_set15",
      "part": 3,
      "setNumber": 28,
      "topic": "Open TOEIC Part 3 · Hội thoại #15",
      "accent": "US",
      "secondaryAccent": "UK",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "W: The brochures for Monday's event arrived, but the company logo is missing from the back page. M: I'll contact the printer immediately. Do we have time for a corrected delivery? W: Yes, as long as it arrives by Friday afternoon.",
      "transcript": "W: The brochures for Monday's event arrived, but the company logo is missing from the back page. M: I'll contact the printer immediately. Do we have time for a corrected delivery? W: Yes, as long as it arrives by Friday afternoon.",
      "dialogue": "W: The brochures for Monday's event arrived, but the company logo is missing from the back page. M: I'll contact the printer immediately. Do we have time for a corrected delivery? W: Yes, as long as it arrives by Friday afternoon.",
      "questions": [
        {
          "id": "ocean_p3_set15_q1",
          "q": "What problem is mentioned?",
          "options": [
            "A. A logo is missing from the brochures",
            "B. The event date is incorrect",
            "C. The printer is out of paper",
            "D. The company address changed"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) A logo is missing from the brochures — Vấn đề / Trở ngại phát sinh được người nói nhắc tới.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set15_q2",
          "q": "Whom will the man contact?",
          "options": [
            "A. The printer",
            "B. The event speaker",
            "C. A delivery customer",
            "D. The design applicant"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) The printer — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set15_q3",
          "q": "When must the corrected brochures arrive?",
          "options": [
            "A. By Friday afternoon",
            "B. Before Monday morning",
            "C. This afternoon",
            "D. After the event"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) By Friday afternoon — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p3_set16",
      "part": 3,
      "setNumber": 29,
      "topic": "Open TOEIC Part 3 · Hội thoại #16",
      "accent": "US",
      "secondaryAccent": "UK",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "M: The client wants us to demonstrate the reporting feature during tomorrow's video call. W: Then we should use the test account rather than real customer data. M: Agreed. I'll prepare a sample report and send you the login information.",
      "transcript": "M: The client wants us to demonstrate the reporting feature during tomorrow's video call. W: Then we should use the test account rather than real customer data. M: Agreed. I'll prepare a sample report and send you the login information.",
      "dialogue": "M: The client wants us to demonstrate the reporting feature during tomorrow's video call. W: Then we should use the test account rather than real customer data. M: Agreed. I'll prepare a sample report and send you the login information.",
      "questions": [
        {
          "id": "ocean_p3_set16_q1",
          "q": "What does the client want to see?",
          "options": [
            "A. A reporting feature",
            "B. A hiring plan",
            "C. A delivery schedule",
            "D. A new office location"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) A reporting feature — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set16_q2",
          "q": "Why does the woman suggest using a test account?",
          "options": [
            "A. To avoid using real customer data",
            "B. To lower the software price",
            "C. To shorten the video call",
            "D. To train a new employee"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) To avoid using real customer data — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set16_q3",
          "q": "What will the man send to the woman?",
          "options": [
            "A. Login information",
            "B. A printed contract",
            "C. Customer invoices",
            "D. A meeting recording"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Login information — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p3_set17",
      "part": 3,
      "setNumber": 30,
      "topic": "Open TOEIC Part 3 · Hội thoại #17",
      "accent": "US",
      "secondaryAccent": "UK",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "W: The summer display near the entrance is blocking the view of the new arrivals. M: We could move it beside the escalator. There's more space there. W: Good. I'll ask the evening staff to relocate it after closing.",
      "transcript": "W: The summer display near the entrance is blocking the view of the new arrivals. M: We could move it beside the escalator. There's more space there. W: Good. I'll ask the evening staff to relocate it after closing.",
      "dialogue": "W: The summer display near the entrance is blocking the view of the new arrivals. M: We could move it beside the escalator. There's more space there. W: Good. I'll ask the evening staff to relocate it after closing.",
      "questions": [
        {
          "id": "ocean_p3_set17_q1",
          "q": "What problem does the woman identify?",
          "options": [
            "A. A display blocks another area",
            "B. An escalator is not working",
            "C. New products arrived late",
            "D. The store entrance is locked"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) A display blocks another area — Vấn đề / Trở ngại phát sinh được người nói nhắc tới.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set17_q2",
          "q": "Where does the man suggest moving the display?",
          "options": [
            "A. Beside the escalator",
            "B. Into the storage room",
            "C. Outside the entrance",
            "D. Near the cash registers"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Beside the escalator — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set17_q3",
          "q": "When will the display be moved?",
          "options": [
            "A. After the store closes",
            "B. Before the evening shift",
            "C. During lunch",
            "D. Next summer"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) After the store closes — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p3_set18",
      "part": 3,
      "setNumber": 31,
      "topic": "Open TOEIC Part 3 · Hội thoại #18",
      "accent": "US",
      "secondaryAccent": "UK",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "M: Did the security update finish on the reception tablets?\nW: Not yet. The network team found a compatibility issue with the older models.\nM: We have visitors arriving at nine tomorrow. Can we use the backup login page?\nW: Yes, but I will ask the team to test it again this afternoon.",
      "transcript": "M: Did the security update finish on the reception tablets?\nW: Not yet. The network team found a compatibility issue with the older models.\nM: We have visitors arriving at nine tomorrow. Can we use the backup login page?\nW: Yes, but I will ask the team to test it again this afternoon.",
      "dialogue": "M: Did the security update finish on the reception tablets?\nW: Not yet. The network team found a compatibility issue with the older models.\nM: We have visitors arriving at nine tomorrow. Can we use the backup login page?\nW: Yes, but I will ask the team to test it again this afternoon.",
      "questions": [
        {
          "id": "ocean_p3_set18_q1",
          "q": "What problem are the speakers discussing?",
          "options": [
            "A. A delayed security update",
            "B. A missing visitor badge",
            "C. A broken delivery cart",
            "D. A canceled client lunch"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) A delayed security update — Vấn đề / Trở ngại phát sinh được người nói nhắc tới.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set18_q2",
          "q": "When are visitors expected to arrive?",
          "options": [
            "A. At nine tomorrow",
            "B. This afternoon",
            "C. Next Monday",
            "D. At noon today"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) At nine tomorrow — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set18_q3",
          "q": "What will the woman probably do this afternoon?",
          "options": [
            "A. Ask a team to test a backup page",
            "B. Order new reception desks",
            "C. Print visitor name tags",
            "D. Reschedule a client meeting"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Ask a team to test a backup page — Hành động tiếp theo / Yêu cầu ở phần cuối đoạn nghe.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p3_set19",
      "part": 3,
      "setNumber": 32,
      "topic": "Open TOEIC Part 3 · Hội thoại #19",
      "accent": "US",
      "secondaryAccent": "UK",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "M: Did the security update finish on the reception tablets?\nW: Not yet. The network team found a compatibility issue with the older models.\nM: We have visitors arriving at nine tomorrow. Can we use the backup login page?\nW: Yes, but I will ask the team to test it again this afternoon.",
      "transcript": "M: Did the security update finish on the reception tablets?\nW: Not yet. The network team found a compatibility issue with the older models.\nM: We have visitors arriving at nine tomorrow. Can we use the backup login page?\nW: Yes, but I will ask the team to test it again this afternoon.",
      "dialogue": "M: Did the security update finish on the reception tablets?\nW: Not yet. The network team found a compatibility issue with the older models.\nM: We have visitors arriving at nine tomorrow. Can we use the backup login page?\nW: Yes, but I will ask the team to test it again this afternoon.",
      "questions": [
        {
          "id": "ocean_p3_set19_q1",
          "q": "What is implied about some reception tablets?",
          "options": [
            "A. They are older models",
            "B. They were recently stolen",
            "C. They are used only outdoors",
            "D. They have no internet access"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) They are older models — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set19_q2",
          "q": "What temporary solution does the man suggest?",
          "options": [
            "A. Printing visitor badges in advance",
            "B. Replacing all of the tablets",
            "C. Using a backup login page",
            "D. Canceling tomorrow's appointments"
          ],
          "ans": 2,
          "ansLetter": "C",
          "explanation_vi": "Đáp án đúng: (C) Using a backup login page — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set19_q3",
          "q": "Why do the tablets need to be ready by tomorrow morning?",
          "options": [
            "A. A network audit will begin",
            "B. Visitors are expected at nine",
            "C. A delivery will be checked in",
            "D. The office will close at noon"
          ],
          "ans": 1,
          "ansLetter": "B",
          "explanation_vi": "Đáp án đúng: (B) Visitors are expected at nine — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p3_set20",
      "part": 3,
      "setNumber": 33,
      "topic": "Open TOEIC Part 3 · Hội thoại #20",
      "accent": "US",
      "secondaryAccent": "UK",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "M: The safety training video is ready, but the captions are not matching the audio.\nW: Thanks for checking. The vendor sent a corrected file this morning.\nM: Should I upload it to the learning portal now?\nW: Please do. The warehouse staff need to complete the course by Friday.",
      "transcript": "M: The safety training video is ready, but the captions are not matching the audio.\nW: Thanks for checking. The vendor sent a corrected file this morning.\nM: Should I upload it to the learning portal now?\nW: Please do. The warehouse staff need to complete the course by Friday.",
      "dialogue": "M: The safety training video is ready, but the captions are not matching the audio.\nW: Thanks for checking. The vendor sent a corrected file this morning.\nM: Should I upload it to the learning portal now?\nW: Please do. The warehouse staff need to complete the course by Friday.",
      "questions": [
        {
          "id": "ocean_p3_set20_q1",
          "q": "What are the speakers mainly discussing?",
          "options": [
            "A. A problem with a training video",
            "B. A delay in office furniture delivery",
            "C. A request for a new printer",
            "D. A change to lunch service"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) A problem with a training video — Ý chính / Mục đích cuộc trao đổi hoặc bài nói (nghe kỹ câu mở đầu).",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set20_q2",
          "q": "What did the vendor send?",
          "options": [
            "A. A corrected file",
            "B. A printed manual",
            "C. A warehouse schedule",
            "D. A new microphone"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) A corrected file — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set20_q3",
          "q": "What will the man probably do next?",
          "options": [
            "A. Upload a file to a learning portal",
            "B. Call the warehouse supervisor",
            "C. Record a new video",
            "D. Cancel the training course"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Upload a file to a learning portal — Hành động tiếp theo / Yêu cầu ở phần cuối đoạn nghe.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p3_set21",
      "part": 3,
      "setNumber": 34,
      "topic": "Open TOEIC Part 3 · Hội thoại #21",
      "accent": "US",
      "secondaryAccent": "UK",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "M: The webinar test looks clear, but the captions are appearing about five seconds late.\nW: I noticed that too. The streaming platform has a sync setting we can adjust.\nM: Good. Can you fix it before the Australian office joins the rehearsal?\nW: Yes, I will update it and run another test in ten minutes.",
      "transcript": "M: The webinar test looks clear, but the captions are appearing about five seconds late.\nW: I noticed that too. The streaming platform has a sync setting we can adjust.\nM: Good. Can you fix it before the Australian office joins the rehearsal?\nW: Yes, I will update it and run another test in ten minutes.",
      "dialogue": "M: The webinar test looks clear, but the captions are appearing about five seconds late.\nW: I noticed that too. The streaming platform has a sync setting we can adjust.\nM: Good. Can you fix it before the Australian office joins the rehearsal?\nW: Yes, I will update it and run another test in ten minutes.",
      "questions": [
        {
          "id": "ocean_p3_set21_q1",
          "q": "What problem do the speakers mention?",
          "options": [
            "A. The captions are delayed",
            "B. The presenter is late",
            "C. The registration link is broken",
            "D. The venue has changed"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) The captions are delayed — Vấn đề / Trở ngại phát sinh được người nói nhắc tới.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set21_q2",
          "q": "What will the woman adjust?",
          "options": [
            "A. A sync setting",
            "B. A seating chart",
            "C. A shipping address",
            "D. A hotel reservation"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) A sync setting — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set21_q3",
          "q": "What will happen in ten minutes?",
          "options": [
            "A. Another test will be run",
            "B. The office will close",
            "C. A presenter will be hired",
            "D. A report will be printed"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Another test will be run — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p3_set22",
      "part": 3,
      "setNumber": 35,
      "topic": "Open TOEIC Part 3 · Hội thoại #22",
      "accent": "US",
      "secondaryAccent": "UK",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "W: I just checked the support dashboard, and three tickets are missing customer names.\nM: That usually happens when the mobile form is submitted too quickly.\nW: Can you add a required-field warning before today's update goes live?\nM: Yes. I will add it and test the form within the hour.",
      "transcript": "W: I just checked the support dashboard, and three tickets are missing customer names.\nM: That usually happens when the mobile form is submitted too quickly.\nW: Can you add a required-field warning before today's update goes live?\nM: Yes. I will add it and test the form within the hour.",
      "dialogue": "W: I just checked the support dashboard, and three tickets are missing customer names.\nM: That usually happens when the mobile form is submitted too quickly.\nW: Can you add a required-field warning before today's update goes live?\nM: Yes. I will add it and test the form within the hour.",
      "questions": [
        {
          "id": "ocean_p3_set22_q1",
          "q": "What problem does the woman mention?",
          "options": [
            "A. Some tickets are missing customer names",
            "B. The help desk is closed",
            "C. A vendor changed its address",
            "D. The website is loading slowly"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Some tickets are missing customer names — Vấn đề / Trở ngại phát sinh được người nói nhắc tới.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set22_q2",
          "q": "What does the man say he will do?",
          "options": [
            "A. Add a required-field warning",
            "B. Call three customers",
            "C. Cancel a software release",
            "D. Print a dashboard report"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Add a required-field warning — Hành động tiếp theo / Yêu cầu ở phần cuối đoạn nghe.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set22_q3",
          "q": "When will the man test the form?",
          "options": [
            "A. Within the hour",
            "B. Tomorrow morning",
            "C. After the help desk closes",
            "D. During next month's audit"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Within the hour — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p3_set23",
      "part": 3,
      "setNumber": 36,
      "topic": "Open TOEIC Part 3 · Hội thoại #23",
      "accent": "US",
      "secondaryAccent": "UK",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "M: The analytics team is relocating to the fourth floor on Monday.\nW: I reserved twelve desks, but only eight monitors have arrived.\nM: We can borrow four from the training room until the shipment comes in.\nW: Great. I will label the desks and ask facilities to install the docking stations.",
      "transcript": "M: The analytics team is relocating to the fourth floor on Monday.\nW: I reserved twelve desks, but only eight monitors have arrived.\nM: We can borrow four from the training room until the shipment comes in.\nW: Great. I will label the desks and ask facilities to install the docking stations.",
      "dialogue": "M: The analytics team is relocating to the fourth floor on Monday.\nW: I reserved twelve desks, but only eight monitors have arrived.\nM: We can borrow four from the training room until the shipment comes in.\nW: Great. I will label the desks and ask facilities to install the docking stations.",
      "questions": [
        {
          "id": "ocean_p3_set23_q1",
          "q": "What are the speakers mainly discussing?",
          "options": [
            "A. Preparing desks for a relocated team",
            "B. Hiring temporary reception staff",
            "C. Ordering new security badges",
            "D. Rescheduling a training seminar"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Preparing desks for a relocated team — Ý chính / Mục đích cuộc trao đổi hoặc bài nói (nghe kỹ câu mở đầu).",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set23_q2",
          "q": "How many monitors still need to be provided?",
          "options": [
            "A. Four",
            "B. Eight",
            "C. Twelve",
            "D. Sixteen"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Four — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set23_q3",
          "q": "What will the woman probably do next?",
          "options": [
            "A. Contact the facilities department",
            "B. Cancel the monitor shipment",
            "C. Move to the fourth floor",
            "D. Revise the analytics dashboard"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Contact the facilities department — Hành động tiếp theo / Yêu cầu ở phần cuối đoạn nghe.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p3_set24",
      "part": 3,
      "setNumber": 37,
      "topic": "Open TOEIC Part 3 · Hội thoại #24",
      "accent": "US",
      "secondaryAccent": "UK",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "M: Hi, this is Daniel from Northstar Supplies. I cannot open the presentation file you sent.\nW: Sorry about that. It may be too large for your email server.\nM: Could you upload it to the vendor portal instead?\nW: Of course. I will upload it now and send you a temporary password.",
      "transcript": "M: Hi, this is Daniel from Northstar Supplies. I cannot open the presentation file you sent.\nW: Sorry about that. It may be too large for your email server.\nM: Could you upload it to the vendor portal instead?\nW: Of course. I will upload it now and send you a temporary password.",
      "dialogue": "M: Hi, this is Daniel from Northstar Supplies. I cannot open the presentation file you sent.\nW: Sorry about that. It may be too large for your email server.\nM: Could you upload it to the vendor portal instead?\nW: Of course. I will upload it now and send you a temporary password.",
      "questions": [
        {
          "id": "ocean_p3_set24_q1",
          "q": "Why is the man calling the woman?",
          "options": [
            "A. To ask about a presentation file",
            "B. To request a refund",
            "C. To confirm a dinner reservation",
            "D. To report a lost laptop"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) To ask about a presentation file — Ý chính / Mục đích cuộc trao đổi hoặc bài nói (nghe kỹ câu mở đầu).",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set24_q2",
          "q": "What does the man ask the woman to do?",
          "options": [
            "A. Upload the file to a portal",
            "B. Print several copies",
            "C. Schedule a factory tour",
            "D. Reduce the product price"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Upload the file to a portal — Hành động tiếp theo / Yêu cầu ở phần cuối đoạn nghe.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set24_q3",
          "q": "What will the woman send to the man?",
          "options": [
            "A. A temporary password",
            "B. A dinner invitation",
            "C. A shipping label",
            "D. A revised invoice"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) A temporary password — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p3_set25",
      "part": 3,
      "setNumber": 38,
      "topic": "Open TOEIC Part 3 · Hội thoại #25",
      "accent": "US",
      "secondaryAccent": "UK",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "W: Did you enable automatic transcription for tomorrow's client briefing?\nM: Not yet. The legal department says we need each guest's consent before recording.\nW: Then I'll add a consent notice to the invitation and ask the account manager to confirm with the guests.\nM: Good. Once she replies, I can set the assistant to delete the recording after thirty days.",
      "transcript": "W: Did you enable automatic transcription for tomorrow's client briefing?\nM: Not yet. The legal department says we need each guest's consent before recording.\nW: Then I'll add a consent notice to the invitation and ask the account manager to confirm with the guests.\nM: Good. Once she replies, I can set the assistant to delete the recording after thirty days.",
      "dialogue": "W: Did you enable automatic transcription for tomorrow's client briefing?\nM: Not yet. The legal department says we need each guest's consent before recording.\nW: Then I'll add a consent notice to the invitation and ask the account manager to confirm with the guests.\nM: Good. Once she replies, I can set the assistant to delete the recording after thirty days.",
      "questions": [
        {
          "id": "ocean_p3_set25_q1",
          "q": "Why has automatic transcription not been enabled?",
          "options": [
            "A. The briefing was postponed",
            "B. Guest consent is still required",
            "C. The assistant needs an update",
            "D. The invitation has already been sent"
          ],
          "ans": 1,
          "ansLetter": "B",
          "explanation_vi": "Đáp án đúng: (B) Guest consent is still required — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set25_q2",
          "q": "What will the woman do?",
          "options": [
            "A. Replace the meeting assistant",
            "B. Shorten the client briefing",
            "C. Revise the invitation and contact an account manager",
            "D. Delete an earlier recording"
          ],
          "ans": 2,
          "ansLetter": "C",
          "explanation_vi": "Đáp án đúng: (C) Revise the invitation and contact an account manager — Hành động tiếp theo / Yêu cầu ở phần cuối đoạn nghe.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set25_q3",
          "q": "What will happen after the account manager replies?",
          "options": [
            "A. A deletion schedule will be configured",
            "B. The briefing will move to another room",
            "C. The legal department will send invoices",
            "D. Guests will receive new devices"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) A deletion schedule will be configured — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p3_set26",
      "part": 3,
      "setNumber": 39,
      "topic": "Open TOEIC Part 3 · Hội thoại #26",
      "accent": "US",
      "secondaryAccent": "UK",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "M: The facilities dashboard shows that two chargers in the parking garage are offline.\nW: The contractor found water damage in the control cabinet. A replacement part will arrive Thursday morning.\nM: Our finance workshop starts at ten that day, and several visitors said they will drive electric cars.\nW: I'll reserve four spaces at the public charging lot across the street and include a map in the reminder.",
      "transcript": "M: The facilities dashboard shows that two chargers in the parking garage are offline.\nW: The contractor found water damage in the control cabinet. A replacement part will arrive Thursday morning.\nM: Our finance workshop starts at ten that day, and several visitors said they will drive electric cars.\nW: I'll reserve four spaces at the public charging lot across the street and include a map in the reminder.",
      "dialogue": "M: The facilities dashboard shows that two chargers in the parking garage are offline.\nW: The contractor found water damage in the control cabinet. A replacement part will arrive Thursday morning.\nM: Our finance workshop starts at ten that day, and several visitors said they will drive electric cars.\nW: I'll reserve four spaces at the public charging lot across the street and include a map in the reminder.",
      "questions": [
        {
          "id": "ocean_p3_set26_q1",
          "q": "What problem are the speakers discussing?",
          "options": [
            "A. Two vehicle chargers are not working",
            "B. A workshop room is unavailable",
            "C. A contractor sent the wrong invoice",
            "D. Visitors cannot find the parking garage"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Two vehicle chargers are not working — Vấn đề / Trở ngại phát sinh được người nói nhắc tới.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set26_q2",
          "q": "Why is the man concerned about Thursday morning?",
          "options": [
            "A. A repair estimate is due",
            "B. The parking garage will close",
            "C. Workshop visitors may need charging",
            "D. The dashboard will be replaced"
          ],
          "ans": 2,
          "ansLetter": "C",
          "explanation_vi": "Đáp án đúng: (C) Workshop visitors may need charging — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set26_q3",
          "q": "What will the woman probably do next?",
          "options": [
            "A. Cancel the finance workshop",
            "B. Inspect the control cabinet",
            "C. Order two electric cars",
            "D. Arrange spaces at another charging lot"
          ],
          "ans": 3,
          "ansLetter": "D",
          "explanation_vi": "Đáp án đúng: (D) Arrange spaces at another charging lot — Hành động tiếp theo / Yêu cầu ở phần cuối đoạn nghe.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p3_set27",
      "part": 3,
      "setNumber": 40,
      "topic": "Open TOEIC Part 3 · Hội thoại #27",
      "accent": "US",
      "secondaryAccent": "UK",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "W: Are the warehouse tablets ready for passkey sign-in?\nM: The pilot worked on the newer devices, but twelve older scanners cannot install the security update.\nW: The leased replacements are scheduled to arrive Tuesday. What should the night shift use until then?\nM: I'll issue temporary security keys and leave a sign-out sheet with the supervisor.",
      "transcript": "W: Are the warehouse tablets ready for passkey sign-in?\nM: The pilot worked on the newer devices, but twelve older scanners cannot install the security update.\nW: The leased replacements are scheduled to arrive Tuesday. What should the night shift use until then?\nM: I'll issue temporary security keys and leave a sign-out sheet with the supervisor.",
      "dialogue": "W: Are the warehouse tablets ready for passkey sign-in?\nM: The pilot worked on the newer devices, but twelve older scanners cannot install the security update.\nW: The leased replacements are scheduled to arrive Tuesday. What should the night shift use until then?\nM: I'll issue temporary security keys and leave a sign-out sheet with the supervisor.",
      "questions": [
        {
          "id": "ocean_p3_set27_q1",
          "q": "What problem does the man mention?",
          "options": [
            "A. New tablets were delivered late",
            "B. Some scanners cannot install an update",
            "C. The night supervisor lost a form",
            "D. The pilot program was canceled"
          ],
          "ans": 1,
          "ansLetter": "B",
          "explanation_vi": "Đáp án đúng: (B) Some scanners cannot install an update — Vấn đề / Trở ngại phát sinh được người nói nhắc tới.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set27_q2",
          "q": "What is expected to happen on Tuesday?",
          "options": [
            "A. A supervisor will start the night shift",
            "B. A pilot report will be published",
            "C. Replacement devices will arrive",
            "D. Employees will return security keys"
          ],
          "ans": 2,
          "ansLetter": "C",
          "explanation_vi": "Đáp án đúng: (C) Replacement devices will arrive — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set27_q3",
          "q": "What will the man provide?",
          "options": [
            "A. Temporary security keys",
            "B. New warehouse shelves",
            "C. A software training video",
            "D. Printed delivery labels"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Temporary security keys — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p3_set28",
      "part": 3,
      "setNumber": 41,
      "topic": "Open TOEIC Part 3 · Hội thoại #28",
      "accent": "US",
      "secondaryAccent": "UK",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "W: The visitor badges for tomorrow's supplier tour still show the old entrance.\nM: That's because the lobby scanners were moved while the security desk is being renovated. Guests should use the east entrance this week.\nW: I already sent the itinerary. Should I send a corrected version?\nM: Yes, and please add the temporary access code. It expires at noon, just after the tour ends.",
      "transcript": "W: The visitor badges for tomorrow's supplier tour still show the old entrance.\nM: That's because the lobby scanners were moved while the security desk is being renovated. Guests should use the east entrance this week.\nW: I already sent the itinerary. Should I send a corrected version?\nM: Yes, and please add the temporary access code. It expires at noon, just after the tour ends.",
      "dialogue": "W: The visitor badges for tomorrow's supplier tour still show the old entrance.\nM: That's because the lobby scanners were moved while the security desk is being renovated. Guests should use the east entrance this week.\nW: I already sent the itinerary. Should I send a corrected version?\nM: Yes, and please add the temporary access code. It expires at noon, just after the tour ends.",
      "questions": [
        {
          "id": "ocean_p3_set28_q1",
          "q": "Why should the visitors use the east entrance?",
          "options": [
            "A. The supplier tour will begin there",
            "B. The lobby scanners have been relocated",
            "C. The old entrance is reserved for employees",
            "D. The itinerary lists the wrong building"
          ],
          "ans": 1,
          "ansLetter": "B",
          "explanation_vi": "Đáp án đúng: (B) The lobby scanners have been relocated — Ý chính / Mục đích cuộc trao đổi hoặc bài nói (nghe kỹ câu mở đầu).",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set28_q2",
          "q": "What will the woman probably do next?",
          "options": [
            "A. Print new employee badges",
            "B. Move the security scanners",
            "C. Send an updated itinerary",
            "D. Extend the supplier tour"
          ],
          "ans": 2,
          "ansLetter": "C",
          "explanation_vi": "Đáp án đúng: (C) Send an updated itinerary — Hành động tiếp theo / Yêu cầu ở phần cuối đoạn nghe.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set28_q3",
          "q": "What is indicated about the temporary access code?",
          "options": [
            "A. It can be used for one week",
            "B. It will be printed on each badge",
            "C. It was created by a supplier",
            "D. It remains valid until after the tour"
          ],
          "ans": 3,
          "ansLetter": "D",
          "explanation_vi": "Đáp án đúng: (D) It remains valid until after the tour — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p3_set29",
      "part": 3,
      "setNumber": 42,
      "topic": "Open TOEIC Part 3 · Hội thoại #29",
      "accent": "US",
      "secondaryAccent": "UK",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "M: Have we confirmed live captions for Friday's product demonstration? Two clients will join from overseas.\nW: The captioning vendor is available, but its quote covers English only. One client requested Japanese translation.\nM: Our Tokyo office has an interpreter on staff. Could she join remotely for the question-and-answer session?\nW: I'll ask her. If she is available, we can keep the vendor for the main presentation and avoid changing the schedule.",
      "transcript": "M: Have we confirmed live captions for Friday's product demonstration? Two clients will join from overseas.\nW: The captioning vendor is available, but its quote covers English only. One client requested Japanese translation.\nM: Our Tokyo office has an interpreter on staff. Could she join remotely for the question-and-answer session?\nW: I'll ask her. If she is available, we can keep the vendor for the main presentation and avoid changing the schedule.",
      "dialogue": "M: Have we confirmed live captions for Friday's product demonstration? Two clients will join from overseas.\nW: The captioning vendor is available, but its quote covers English only. One client requested Japanese translation.\nM: Our Tokyo office has an interpreter on staff. Could she join remotely for the question-and-answer session?\nW: I'll ask her. If she is available, we can keep the vendor for the main presentation and avoid changing the schedule.",
      "questions": [
        {
          "id": "ocean_p3_set29_q1",
          "q": "What problem do the speakers discuss?",
          "options": [
            "A. A demonstration has been canceled",
            "B. A quote does not include a needed language",
            "C. Two clients cannot join the meeting",
            "D. The Tokyo office changed its schedule"
          ],
          "ans": 1,
          "ansLetter": "B",
          "explanation_vi": "Đáp án đúng: (B) A quote does not include a needed language — Vấn đề / Trở ngại phát sinh được người nói nhắc tới.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set29_q2",
          "q": "Why does the man mention the Tokyo office?",
          "options": [
            "A. It employs an interpreter",
            "B. It designed the new product",
            "C. It will host the demonstration",
            "D. It received a lower vendor quote"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) It employs an interpreter — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set29_q3",
          "q": "What does the woman imply about the schedule?",
          "options": [
            "A. It has already been sent to the vendor",
            "B. It includes a second demonstration",
            "C. It can remain unchanged if the interpreter is free",
            "D. It must be shortened for overseas clients"
          ],
          "ans": 2,
          "ansLetter": "C",
          "explanation_vi": "Đáp án đúng: (C) It can remain unchanged if the interpreter is free — Câu hỏi suy luận / hàm ý dựa trên ngữ cảnh hội thoại.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p3_set30",
      "part": 3,
      "setNumber": 43,
      "topic": "Open TOEIC Part 3 · Hội thoại #30",
      "accent": "US",
      "secondaryAccent": "UK",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "W: The phishing-simulation report says the finance team clicked fewer test links this month, but more employees entered passwords after clicking. M: So the click rate improved, but the risky behavior became more serious. Should we still end the pilot on Friday? W: Not yet. The report covers only two weeks, and several new hires have not taken the security workshop. M: I'll extend the pilot through the workshop next Wednesday and ask the analyst to separate new-hire results.",
      "transcript": "W: The phishing-simulation report says the finance team clicked fewer test links this month, but more employees entered passwords after clicking. M: So the click rate improved, but the risky behavior became more serious. Should we still end the pilot on Friday? W: Not yet. The report covers only two weeks, and several new hires have not taken the security workshop. M: I'll extend the pilot through the workshop next Wednesday and ask the analyst to separate new-hire results.",
      "dialogue": "W: The phishing-simulation report says the finance team clicked fewer test links this month, but more employees entered passwords after clicking. M: So the click rate improved, but the risky behavior became more serious. Should we still end the pilot on Friday? W: Not yet. The report covers only two weeks, and several new hires have not taken the security workshop. M: I'll extend the pilot through the workshop next Wednesday and ask the analyst to separate new-hire results.",
      "questions": [
        {
          "id": "ocean_p3_set30_q1",
          "q": "What concern does the man express about the report?",
          "options": [
            "A. It excludes the finance team",
            "B. A less frequent action now has more serious consequences",
            "C. The workshop results were published too early",
            "D. The analyst used last month's click rate"
          ],
          "ans": 1,
          "ansLetter": "B",
          "explanation_vi": "Đáp án đúng: (B) A less frequent action now has more serious consequences — Vấn đề / Trở ngại phát sinh được người nói nhắc tới.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set30_q2",
          "q": "Why does the woman recommend continuing the pilot?",
          "options": [
            "A. The observation period is limited",
            "B. The finance team requested another report",
            "C. The analyst missed Friday's deadline",
            "D. The workshop has been canceled"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) The observation period is limited — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p3_set30_q3",
          "q": "What will the man most likely ask the analyst to do?",
          "options": [
            "A. Remove all password data",
            "B. Compare two finance systems",
            "C. Report new employees as a separate group",
            "D. Schedule the security workshop"
          ],
          "ans": 2,
          "ansLetter": "C",
          "explanation_vi": "Đáp án đúng: (C) Report new employees as a separate group — Hành động tiếp theo / Yêu cầu ở phần cuối đoạn nghe.",
          "audio_url": ""
        }
      ]
    }
  ],
  "part4": [
    {
      "setId": "ocean_p4_set01",
      "part": 4,
      "setNumber": 11,
      "topic": "Open TOEIC Part 4 · Bài nói #1",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "Attention passengers. The 8:15 train to Riverside will depart twenty minutes late because maintenance crews are inspecting the tracks. Passengers may use their current tickets on the 8:30 express train at no additional charge.",
      "transcript": "Attention passengers. The 8:15 train to Riverside will depart twenty minutes late because maintenance crews are inspecting the tracks. Passengers may use their current tickets on the 8:30 express train at no additional charge.",
      "talk": "Attention passengers. The 8:15 train to Riverside will depart twenty minutes late because maintenance crews are inspecting the tracks. Passengers may use their current tickets on the 8:30 express train at no additional charge.",
      "questions": [
        {
          "id": "ocean_p4_set01_q1",
          "q": "What is the purpose of the announcement?",
          "options": [
            "A. To report a train delay",
            "B. To advertise a new station",
            "C. To explain a ticket price increase",
            "D. To recruit maintenance workers"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) To report a train delay — Ý chính / Mục đích cuộc trao đổi hoặc bài nói (nghe kỹ câu mở đầu).",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set01_q2",
          "q": "Why is the train delayed?",
          "options": [
            "A. The tracks are being inspected",
            "B. The driver is absent",
            "C. A ticket machine is broken",
            "D. Heavy rain flooded the station"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) The tracks are being inspected — Vấn đề / Trở ngại phát sinh được người nói nhắc tới.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set01_q3",
          "q": "What may passengers do?",
          "options": [
            "A. Take an express train without paying extra",
            "B. Request a hotel room",
            "C. Exchange tickets next week",
            "D. Board at a different city"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Take an express train without paying extra — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p4_set02",
      "part": 4,
      "setNumber": 12,
      "topic": "Open TOEIC Part 4 · Bài nói #2",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "Hello, this is Karen from Apex Office Supplies. I'm calling about order 5842. The blue folders are temporarily out of stock, so we can send green ones today or ship the blue folders next Monday. Please call me before 4 P.M. to let me know which option you prefer.",
      "transcript": "Hello, this is Karen from Apex Office Supplies. I'm calling about order 5842. The blue folders are temporarily out of stock, so we can send green ones today or ship the blue folders next Monday. Please call me before 4 P.M. to let me know which option you prefer.",
      "talk": "Hello, this is Karen from Apex Office Supplies. I'm calling about order 5842. The blue folders are temporarily out of stock, so we can send green ones today or ship the blue folders next Monday. Please call me before 4 P.M. to let me know which option you prefer.",
      "questions": [
        {
          "id": "ocean_p4_set02_q1",
          "q": "Why is the speaker calling?",
          "options": [
            "A. To discuss an order",
            "B. To schedule an interview",
            "C. To announce a store opening",
            "D. To collect a late payment"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) To discuss an order — Ý chính / Mục đích cuộc trao đổi hoặc bài nói (nghe kỹ câu mở đầu).",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set02_q2",
          "q": "What item is unavailable?",
          "options": [
            "A. Blue folders",
            "B. Green chairs",
            "C. Printer paper",
            "D. Desk lamps"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Blue folders — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set02_q3",
          "q": "What does the speaker request?",
          "options": [
            "A. A decision before 4 P.M.",
            "B. A new purchase order",
            "C. A delivery address",
            "D. A product brochure"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) A decision before 4 P.M. — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p4_set03",
      "part": 4,
      "setNumber": 13,
      "topic": "Open TOEIC Part 4 · Bài nói #3",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "Welcome to the City Design Museum. The photography exhibit on the second floor opens at 10:30. Guided tours begin every hour in the main lobby. Please note that food and beverages are not permitted inside the galleries.",
      "transcript": "Welcome to the City Design Museum. The photography exhibit on the second floor opens at 10:30. Guided tours begin every hour in the main lobby. Please note that food and beverages are not permitted inside the galleries.",
      "talk": "Welcome to the City Design Museum. The photography exhibit on the second floor opens at 10:30. Guided tours begin every hour in the main lobby. Please note that food and beverages are not permitted inside the galleries.",
      "questions": [
        {
          "id": "ocean_p4_set03_q1",
          "q": "Where is the announcement being made?",
          "options": [
            "A. At a museum",
            "B. At a restaurant",
            "C. At a factory",
            "D. At an airport"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) At a museum — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set03_q2",
          "q": "When does the photography exhibit open?",
          "options": [
            "A. At 10:30",
            "B. At 9:00",
            "C. At noon",
            "D. At 1:30"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) At 10:30 — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set03_q3",
          "q": "What is prohibited in the galleries?",
          "options": [
            "A. Food and drinks",
            "B. Photography",
            "C. Guided tours",
            "D. Children"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Food and drinks — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p4_set04",
      "part": 4,
      "setNumber": 14,
      "topic": "Open TOEIC Part 4 · Bài nói #4",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "This is a reminder that the west stairwell will be closed tomorrow from 9 A.M. until 1 P.M. for safety inspections. During that time, employees should use the elevators near the cafeteria or the east stairwell. Deliveries should enter through the loading dock on Pine Street.",
      "transcript": "This is a reminder that the west stairwell will be closed tomorrow from 9 A.M. until 1 P.M. for safety inspections. During that time, employees should use the elevators near the cafeteria or the east stairwell. Deliveries should enter through the loading dock on Pine Street.",
      "talk": "This is a reminder that the west stairwell will be closed tomorrow from 9 A.M. until 1 P.M. for safety inspections. During that time, employees should use the elevators near the cafeteria or the east stairwell. Deliveries should enter through the loading dock on Pine Street.",
      "questions": [
        {
          "id": "ocean_p4_set04_q1",
          "q": "What will be closed?",
          "options": [
            "A. A stairwell",
            "B. A cafeteria",
            "C. A loading dock",
            "D. An elevator"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) A stairwell — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set04_q2",
          "q": "What should employees use?",
          "options": [
            "A. The elevators or east stairwell",
            "B. The Pine Street entrance only",
            "C. The west stairwell",
            "D. The emergency exit"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) The elevators or east stairwell — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set04_q3",
          "q": "Where should deliveries enter?",
          "options": [
            "A. Through the loading dock",
            "B. Through the cafeteria",
            "C. Through the main lobby",
            "D. Through the west stairwell"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Through the loading dock — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p4_set05",
      "part": 4,
      "setNumber": 15,
      "topic": "Open TOEIC Part 4 · Bài nói #5",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "Good morning, shoppers. Beginning today, the home appliance department has moved from the third floor to the newly renovated second floor. To celebrate, all small kitchen appliances are fifteen percent off through Sunday. Please ask a sales associate for assistance.",
      "transcript": "Good morning, shoppers. Beginning today, the home appliance department has moved from the third floor to the newly renovated second floor. To celebrate, all small kitchen appliances are fifteen percent off through Sunday. Please ask a sales associate for assistance.",
      "talk": "Good morning, shoppers. Beginning today, the home appliance department has moved from the third floor to the newly renovated second floor. To celebrate, all small kitchen appliances are fifteen percent off through Sunday. Please ask a sales associate for assistance.",
      "questions": [
        {
          "id": "ocean_p4_set05_q1",
          "q": "What has changed?",
          "options": [
            "A. A department has moved",
            "B. The store has closed",
            "C. Parking fees have increased",
            "D. A product has been recalled"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) A department has moved — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set05_q2",
          "q": "What is discounted?",
          "options": [
            "A. Small kitchen appliances",
            "B. All furniture",
            "C. Delivery services",
            "D. Restaurant meals"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Small kitchen appliances — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set05_q3",
          "q": "Until when is the discount offered?",
          "options": [
            "A. Through Sunday",
            "B. Until noon today",
            "C. For one month",
            "D. Through Friday"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Through Sunday — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p4_set06",
      "part": 4,
      "setNumber": 16,
      "topic": "Open TOEIC Part 4 · Bài nói #6",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "Before we begin today's safety workshop, please sign the attendance sheet near the entrance and collect a training booklet. The morning session will end at eleven forty-five, followed by lunch in the cafeteria. The afternoon demonstration will take place outdoors, so please bring your identification badge.",
      "transcript": "Before we begin today's safety workshop, please sign the attendance sheet near the entrance and collect a training booklet. The morning session will end at eleven forty-five, followed by lunch in the cafeteria. The afternoon demonstration will take place outdoors, so please bring your identification badge.",
      "talk": "Before we begin today's safety workshop, please sign the attendance sheet near the entrance and collect a training booklet. The morning session will end at eleven forty-five, followed by lunch in the cafeteria. The afternoon demonstration will take place outdoors, so please bring your identification badge.",
      "questions": [
        {
          "id": "ocean_p4_set06_q1",
          "q": "What should listeners do first?",
          "options": [
            "A. Sign an attendance sheet",
            "B. Go to the cafeteria",
            "C. Put on safety equipment",
            "D. Watch an outdoor demonstration"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Sign an attendance sheet — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set06_q2",
          "q": "What happens after the morning session?",
          "options": [
            "A. Lunch is served",
            "B. A test is given",
            "C. The workshop ends",
            "D. A bus departs"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Lunch is served — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set06_q3",
          "q": "Why should listeners bring an identification badge?",
          "options": [
            "A. The afternoon activity is outdoors",
            "B. They need to borrow a booklet",
            "C. The cafeteria requires payment",
            "D. The entrance is being repaired"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) The afternoon activity is outdoors — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p4_set07",
      "part": 4,
      "setNumber": 17,
      "topic": "Open TOEIC Part 4 · Bài nói #7",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "Employees on the fourth floor should be aware that the water supply will be turned off tomorrow from ten A.M. until noon while a pipe is replaced. Restrooms on the third and fifth floors will remain available. Please direct any questions to the facilities department.",
      "transcript": "Employees on the fourth floor should be aware that the water supply will be turned off tomorrow from ten A.M. until noon while a pipe is replaced. Restrooms on the third and fifth floors will remain available. Please direct any questions to the facilities department.",
      "talk": "Employees on the fourth floor should be aware that the water supply will be turned off tomorrow from ten A.M. until noon while a pipe is replaced. Restrooms on the third and fifth floors will remain available. Please direct any questions to the facilities department.",
      "questions": [
        {
          "id": "ocean_p4_set07_q1",
          "q": "What will happen tomorrow?",
          "options": [
            "A. The water will be turned off temporarily",
            "B. The fourth floor will close permanently",
            "C. Employees will move offices",
            "D. A new restroom will open"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) The water will be turned off temporarily — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set07_q2",
          "q": "Which restrooms will remain available?",
          "options": [
            "A. Those on the third and fifth floors",
            "B. Only those on the fourth floor",
            "C. Those near the cafeteria",
            "D. Only those in the lobby"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Those on the third and fifth floors — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set07_q3",
          "q": "Whom should employees contact with questions?",
          "options": [
            "A. The facilities department",
            "B. The accounting department",
            "C. The security office",
            "D. The cafeteria manager"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) The facilities department — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p4_set08",
      "part": 4,
      "setNumber": 18,
      "topic": "Open TOEIC Part 4 · Bài nói #8",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "Thank you for attending the Regional Entrepreneurs Conference. The keynote speech will begin in the Grand Hall at nine thirty. After the speech, participants may choose from three smaller workshops. A schedule and room map are included inside your name badge holder.",
      "transcript": "Thank you for attending the Regional Entrepreneurs Conference. The keynote speech will begin in the Grand Hall at nine thirty. After the speech, participants may choose from three smaller workshops. A schedule and room map are included inside your name badge holder.",
      "talk": "Thank you for attending the Regional Entrepreneurs Conference. The keynote speech will begin in the Grand Hall at nine thirty. After the speech, participants may choose from three smaller workshops. A schedule and room map are included inside your name badge holder.",
      "questions": [
        {
          "id": "ocean_p4_set08_q1",
          "q": "Where will the keynote speech take place?",
          "options": [
            "A. In the Grand Hall",
            "B. In a hotel restaurant",
            "C. In the registration office",
            "D. In a small workshop room"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) In the Grand Hall — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set08_q2",
          "q": "What may participants do after the speech?",
          "options": [
            "A. Attend one of three workshops",
            "B. Leave for the airport",
            "C. Collect a refund",
            "D. Meet the keynote speaker privately"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Attend one of three workshops — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set08_q3",
          "q": "Where can participants find a room map?",
          "options": [
            "A. Inside the name badge holder",
            "B. At the parking entrance",
            "C. On the conference website only",
            "D. Under their seats"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Inside the name badge holder — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p4_set09",
      "part": 4,
      "setNumber": 19,
      "topic": "Open TOEIC Part 4 · Bài nói #9",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "Thank you for calling Martin's Furniture. Our showroom is open Monday through Saturday from nine to six. For information about an existing delivery, press one. To schedule a design consultation, press two. To speak with a billing representative, remain on the line.",
      "transcript": "Thank you for calling Martin's Furniture. Our showroom is open Monday through Saturday from nine to six. For information about an existing delivery, press one. To schedule a design consultation, press two. To speak with a billing representative, remain on the line.",
      "talk": "Thank you for calling Martin's Furniture. Our showroom is open Monday through Saturday from nine to six. For information about an existing delivery, press one. To schedule a design consultation, press two. To speak with a billing representative, remain on the line.",
      "questions": [
        {
          "id": "ocean_p4_set09_q1",
          "q": "When is the showroom closed?",
          "options": [
            "A. On Sunday",
            "B. On Saturday",
            "C. On Monday",
            "D. Every afternoon"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) On Sunday — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set09_q2",
          "q": "What should callers do to arrange a design consultation?",
          "options": [
            "A. Press two",
            "B. Press one",
            "C. Visit the showroom",
            "D. Remain on the line"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Press two — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set09_q3",
          "q": "Why should a caller remain on the line?",
          "options": [
            "A. To speak with a billing representative",
            "B. To change a delivery address",
            "C. To hear store hours again",
            "D. To order new furniture"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) To speak with a billing representative — Ý chính / Mục đích cuộc trao đổi hoặc bài nói (nghe kỹ câu mở đầu).",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p4_set10",
      "part": 4,
      "setNumber": 20,
      "topic": "Open TOEIC Part 4 · Bài nói #10",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "Passengers traveling on Flight 482 to Vancouver should proceed to Gate 16. Boarding will begin at five forty instead of five twenty because the aircraft arrived late. Passengers requiring assistance may speak with an agent at the service desk beside the gate.",
      "transcript": "Passengers traveling on Flight 482 to Vancouver should proceed to Gate 16. Boarding will begin at five forty instead of five twenty because the aircraft arrived late. Passengers requiring assistance may speak with an agent at the service desk beside the gate.",
      "talk": "Passengers traveling on Flight 482 to Vancouver should proceed to Gate 16. Boarding will begin at five forty instead of five twenty because the aircraft arrived late. Passengers requiring assistance may speak with an agent at the service desk beside the gate.",
      "questions": [
        {
          "id": "ocean_p4_set10_q1",
          "q": "Where should passengers go?",
          "options": [
            "A. Gate 16",
            "B. Gate 20",
            "C. The baggage office",
            "D. The ticket counter"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Gate 16 — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set10_q2",
          "q": "Why will boarding begin late?",
          "options": [
            "A. The aircraft arrived late",
            "B. The weather is severe",
            "C. The gate is being repaired",
            "D. The crew is in a meeting"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) The aircraft arrived late — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set10_q3",
          "q": "Where can passengers request assistance?",
          "options": [
            "A. At a service desk beside the gate",
            "B. At the parking office",
            "C. Inside the aircraft",
            "D. At the baggage carousel"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) At a service desk beside the gate — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p4_set11",
      "part": 4,
      "setNumber": 21,
      "topic": "Open TOEIC Part 4 · Bài nói #11",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "The main lobby information desk will close at four o'clock today for staff training. Visitors arriving after four should check in with the security officer at the south entrance. The information desk will reopen at its normal time tomorrow morning.",
      "transcript": "The main lobby information desk will close at four o'clock today for staff training. Visitors arriving after four should check in with the security officer at the south entrance. The information desk will reopen at its normal time tomorrow morning.",
      "talk": "The main lobby information desk will close at four o'clock today for staff training. Visitors arriving after four should check in with the security officer at the south entrance. The information desk will reopen at its normal time tomorrow morning.",
      "questions": [
        {
          "id": "ocean_p4_set11_q1",
          "q": "Why will the information desk close early?",
          "options": [
            "A. Staff members will attend training",
            "B. The lobby will be painted",
            "C. Security equipment is being replaced",
            "D. The building is closing"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Staff members will attend training — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set11_q2",
          "q": "Where should late visitors check in?",
          "options": [
            "A. At the south entrance",
            "B. At the parking office",
            "C. On the second floor",
            "D. At the main information desk"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) At the south entrance — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set11_q3",
          "q": "When will the desk reopen?",
          "options": [
            "A. Tomorrow morning",
            "B. At four today",
            "C. Next Monday",
            "D. After lunch today"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Tomorrow morning — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p4_set12",
      "part": 4,
      "setNumber": 22,
      "topic": "Open TOEIC Part 4 · Bài nói #12",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "Thank you for purchasing the CleanAir 500 purifier. Before first use, remove the protective covering from the filter and place the unit at least thirty centimeters from a wall. The indicator light will turn orange when the filter needs to be replaced. Replacement filters can be ordered through our website.",
      "transcript": "Thank you for purchasing the CleanAir 500 purifier. Before first use, remove the protective covering from the filter and place the unit at least thirty centimeters from a wall. The indicator light will turn orange when the filter needs to be replaced. Replacement filters can be ordered through our website.",
      "talk": "Thank you for purchasing the CleanAir 500 purifier. Before first use, remove the protective covering from the filter and place the unit at least thirty centimeters from a wall. The indicator light will turn orange when the filter needs to be replaced. Replacement filters can be ordered through our website.",
      "questions": [
        {
          "id": "ocean_p4_set12_q1",
          "q": "What should users do before first use?",
          "options": [
            "A. Remove a covering from the filter",
            "B. Order a replacement filter",
            "C. Place the unit against a wall",
            "D. Turn the indicator light orange"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Remove a covering from the filter — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set12_q2",
          "q": "How far should the unit be from a wall?",
          "options": [
            "A. At least thirty centimeters",
            "B. Exactly five centimeters",
            "C. More than three meters",
            "D. It may touch the wall"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) At least thirty centimeters — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set12_q3",
          "q": "What does an orange light indicate?",
          "options": [
            "A. The filter needs replacement",
            "B. The unit is too far from a wall",
            "C. The website is unavailable",
            "D. The covering is still attached"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) The filter needs replacement — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p4_set13",
      "part": 4,
      "setNumber": 23,
      "topic": "Open TOEIC Part 4 · Bài nói #13",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "The second-floor study area will be unavailable from one to three this afternoon while new lighting is installed. Visitors may use the quiet room on the first floor during that period. Group study rooms are not affected and will remain open.",
      "transcript": "The second-floor study area will be unavailable from one to three this afternoon while new lighting is installed. Visitors may use the quiet room on the first floor during that period. Group study rooms are not affected and will remain open.",
      "talk": "The second-floor study area will be unavailable from one to three this afternoon while new lighting is installed. Visitors may use the quiet room on the first floor during that period. Group study rooms are not affected and will remain open.",
      "questions": [
        {
          "id": "ocean_p4_set13_q1",
          "q": "Why will the study area be unavailable?",
          "options": [
            "A. New lighting is being installed",
            "B. A private event is being held",
            "C. The library is closing early",
            "D. Books are being moved"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) New lighting is being installed — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set13_q2",
          "q": "What may visitors use instead?",
          "options": [
            "A. The first-floor quiet room",
            "B. The employee cafeteria",
            "C. The outdoor reading garden only",
            "D. The second-floor hallway"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) The first-floor quiet room — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set13_q3",
          "q": "What will remain open?",
          "options": [
            "A. Group study rooms",
            "B. The entire second floor",
            "C. The lighting store",
            "D. The information desk only"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Group study rooms — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p4_set14",
      "part": 4,
      "setNumber": 24,
      "topic": "Open TOEIC Part 4 · Bài nói #14",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "Welcome to the Grand Meridian Hotel. Breakfast is served in the Garden Restaurant from six thirty to ten. Guests who have booked an airport shuttle should meet the driver in the east lobby ten minutes before departure. For late checkout requests, please contact the front desk before eleven A.M.",
      "transcript": "Welcome to the Grand Meridian Hotel. Breakfast is served in the Garden Restaurant from six thirty to ten. Guests who have booked an airport shuttle should meet the driver in the east lobby ten minutes before departure. For late checkout requests, please contact the front desk before eleven A.M.",
      "talk": "Welcome to the Grand Meridian Hotel. Breakfast is served in the Garden Restaurant from six thirty to ten. Guests who have booked an airport shuttle should meet the driver in the east lobby ten minutes before departure. For late checkout requests, please contact the front desk before eleven A.M.",
      "questions": [
        {
          "id": "ocean_p4_set14_q1",
          "q": "Where is breakfast served?",
          "options": [
            "A. In the Garden Restaurant",
            "B. In the east lobby",
            "C. At the front desk",
            "D. On the airport shuttle"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) In the Garden Restaurant — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set14_q2",
          "q": "When should shuttle passengers meet the driver?",
          "options": [
            "A. Ten minutes before departure",
            "B. At six thirty",
            "C. After checkout",
            "D. At eleven A.M."
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Ten minutes before departure — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set14_q3",
          "q": "What should guests do to request late checkout?",
          "options": [
            "A. Contact the front desk before eleven",
            "B. Meet the shuttle driver",
            "C. Visit the restaurant",
            "D. Call the airport"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Contact the front desk before eleven — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p4_set15",
      "part": 4,
      "setNumber": 25,
      "topic": "Open TOEIC Part 4 · Bài nói #15",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "This Friday's employee volunteer event will begin at eight thirty in the north parking lot. Buses will transport participants to the Riverside Park cleanup site. Gloves and trash bags will be provided, but volunteers should bring drinking water and wear comfortable shoes.",
      "transcript": "This Friday's employee volunteer event will begin at eight thirty in the north parking lot. Buses will transport participants to the Riverside Park cleanup site. Gloves and trash bags will be provided, but volunteers should bring drinking water and wear comfortable shoes.",
      "talk": "This Friday's employee volunteer event will begin at eight thirty in the north parking lot. Buses will transport participants to the Riverside Park cleanup site. Gloves and trash bags will be provided, but volunteers should bring drinking water and wear comfortable shoes.",
      "questions": [
        {
          "id": "ocean_p4_set15_q1",
          "q": "Where should participants meet?",
          "options": [
            "A. In the north parking lot",
            "B. At Riverside Park directly",
            "C. Inside the cafeteria",
            "D. At the train station"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) In the north parking lot — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set15_q2",
          "q": "What will be provided?",
          "options": [
            "A. Gloves and trash bags",
            "B. Drinking water",
            "C. Comfortable shoes",
            "D. Breakfast"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Gloves and trash bags — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set15_q3",
          "q": "What should volunteers bring?",
          "options": [
            "A. Drinking water",
            "B. A bus ticket",
            "C. Cleaning gloves",
            "D. A printed map"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Drinking water — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p4_set16",
      "part": 4,
      "setNumber": 26,
      "topic": "Open TOEIC Part 4 · Bài nói #16",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "Good morning. Beginning Monday, employees who visit the client center may use the company mobile app to check in at the lobby kiosk. After opening the app, select Client Center Visit and scan the code displayed on the kiosk screen. A printed badge will still be required, so please pick it up before entering the meeting area. If you have trouble with the app, ask the reception team for assistance.",
      "transcript": "Good morning. Beginning Monday, employees who visit the client center may use the company mobile app to check in at the lobby kiosk. After opening the app, select Client Center Visit and scan the code displayed on the kiosk screen. A printed badge will still be required, so please pick it up before entering the meeting area. If you have trouble with the app, ask the reception team for assistance.",
      "talk": "Good morning. Beginning Monday, employees who visit the client center may use the company mobile app to check in at the lobby kiosk. After opening the app, select Client Center Visit and scan the code displayed on the kiosk screen. A printed badge will still be required, so please pick it up before entering the meeting area. If you have trouble with the app, ask the reception team for assistance.",
      "questions": [
        {
          "id": "ocean_p4_set16_q1",
          "q": "What is the announcement mainly about?",
          "options": [
            "A. A new mobile check-in feature",
            "B. A change in parking fees",
            "C. A cafeteria renovation",
            "D. A cancelled software order"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) A new mobile check-in feature — Ý chính / Mục đích cuộc trao đổi hoặc bài nói (nghe kỹ câu mở đầu).",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set16_q2",
          "q": "What should employees scan?",
          "options": [
            "A. A code on a kiosk screen",
            "B. A paper parking pass",
            "C. A cafeteria receipt",
            "D. A visitor's passport"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) A code on a kiosk screen — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set16_q3",
          "q": "What is still required?",
          "options": [
            "A. A printed badge",
            "B. A parking receipt",
            "C. A signed lunch form",
            "D. A laptop password"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) A printed badge — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p4_set17",
      "part": 4,
      "setNumber": 27,
      "topic": "Open TOEIC Part 4 · Bài nói #17",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "Attention hotel guests. Due to construction near the main entrance, airport shuttle pickup will move to the north entrance beginning this evening. Please follow the blue signs through the lobby and arrive at least five minutes before your scheduled departure. Staff members will be available to assist guests with luggage.",
      "transcript": "Attention hotel guests. Due to construction near the main entrance, airport shuttle pickup will move to the north entrance beginning this evening. Please follow the blue signs through the lobby and arrive at least five minutes before your scheduled departure. Staff members will be available to assist guests with luggage.",
      "talk": "Attention hotel guests. Due to construction near the main entrance, airport shuttle pickup will move to the north entrance beginning this evening. Please follow the blue signs through the lobby and arrive at least five minutes before your scheduled departure. Staff members will be available to assist guests with luggage.",
      "questions": [
        {
          "id": "ocean_p4_set17_q1",
          "q": "What is the announcement mainly about?",
          "options": [
            "A. A change to shuttle pickup locations",
            "B. A discount at a coffee shop",
            "C. A lost identification card",
            "D. A new airport security rule"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) A change to shuttle pickup locations — Ý chính / Mục đích cuộc trao đổi hoặc bài nói (nghe kỹ câu mở đầu).",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set17_q2",
          "q": "Where should guests go?",
          "options": [
            "A. To the north entrance",
            "B. To the coffee shop",
            "C. To the parking office",
            "D. To the business center"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) To the north entrance — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set17_q3",
          "q": "What will staff members help with?",
          "options": [
            "A. Carrying luggage",
            "B. Printing boarding passes",
            "C. Changing room keys",
            "D. Booking restaurant tables"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Carrying luggage — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p4_set18",
      "part": 4,
      "setNumber": 28,
      "topic": "Open TOEIC Part 4 · Bài nói #18",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "Attention all employees. The lobby check-in kiosk will be offline tomorrow while a software patch is installed. During this time, visitors should check in at the security desk and show a photo ID. Employees expecting guests should send the guest list to reception by 5 P.M. today.",
      "transcript": "Attention all employees. The lobby check-in kiosk will be offline tomorrow while a software patch is installed. During this time, visitors should check in at the security desk and show a photo ID. Employees expecting guests should send the guest list to reception by 5 P.M. today.",
      "talk": "Attention all employees. The lobby check-in kiosk will be offline tomorrow while a software patch is installed. During this time, visitors should check in at the security desk and show a photo ID. Employees expecting guests should send the guest list to reception by 5 P.M. today.",
      "questions": [
        {
          "id": "ocean_p4_set18_q1",
          "q": "What is the announcement mainly about?",
          "options": [
            "A. A temporary change to visitor check-in",
            "B. A new cafeteria menu",
            "C. A quarterly sales contest",
            "D. A delay in payroll processing"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) A temporary change to visitor check-in — Ý chính / Mục đích cuộc trao đổi hoặc bài nói (nghe kỹ câu mở đầu).",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set18_q2",
          "q": "Where should visitors check in tomorrow?",
          "options": [
            "A. At the security desk",
            "B. At the cafeteria entrance",
            "C. In the training room",
            "D. On the fourth floor"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) At the security desk — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set18_q3",
          "q": "What are employees asked to do by 5 P.M.?",
          "options": [
            "A. Send a guest list to reception",
            "B. Install a software patch",
            "C. Move a kiosk to the lobby",
            "D. Print new identification cards"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) Send a guest list to reception — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p4_set19",
      "part": 4,
      "setNumber": 29,
      "topic": "Open TOEIC Part 4 · Bài nói #19",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "Hello, this is Marisa from BrightLine Office Equipment. I am calling to let you know that your color printer has been repaired and is ready for pickup. The technician also replaced the paper tray at no additional charge. Please bring your service receipt when you come to our store.",
      "transcript": "Hello, this is Marisa from BrightLine Office Equipment. I am calling to let you know that your color printer has been repaired and is ready for pickup. The technician also replaced the paper tray at no additional charge. Please bring your service receipt when you come to our store.",
      "talk": "Hello, this is Marisa from BrightLine Office Equipment. I am calling to let you know that your color printer has been repaired and is ready for pickup. The technician also replaced the paper tray at no additional charge. Please bring your service receipt when you come to our store.",
      "questions": [
        {
          "id": "ocean_p4_set19_q1",
          "q": "Why is the speaker calling?",
          "options": [
            "A. To confirm a repaired printer is ready",
            "B. To complain about a late payment",
            "C. To invite someone to a workshop",
            "D. To change a hotel reservation"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) To confirm a repaired printer is ready — Ý chính / Mục đích cuộc trao đổi hoặc bài nói (nghe kỹ câu mở đầu).",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set19_q2",
          "q": "What did the technician replace?",
          "options": [
            "A. The paper tray",
            "B. The power cable",
            "C. The printer stand",
            "D. The ink invoice"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) The paper tray — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set19_q3",
          "q": "What should the listener bring?",
          "options": [
            "A. A service receipt",
            "B. A warranty brochure",
            "C. A shipping label",
            "D. A guest badge"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) A service receipt — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p4_set20",
      "part": 4,
      "setNumber": 30,
      "topic": "Open TOEIC Part 4 · Bài nói #20",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "Registration is now open for the Saturday workshop, Managing Remote Project Teams. The session is designed for new project managers and will include practical exercises on scheduling, feedback, and conflict resolution. Register by Friday to receive a 15 percent discount and a digital workbook.",
      "transcript": "Registration is now open for the Saturday workshop, Managing Remote Project Teams. The session is designed for new project managers and will include practical exercises on scheduling, feedback, and conflict resolution. Register by Friday to receive a 15 percent discount and a digital workbook.",
      "talk": "Registration is now open for the Saturday workshop, Managing Remote Project Teams. The session is designed for new project managers and will include practical exercises on scheduling, feedback, and conflict resolution. Register by Friday to receive a 15 percent discount and a digital workbook.",
      "questions": [
        {
          "id": "ocean_p4_set20_q1",
          "q": "What is being advertised?",
          "options": [
            "A. A professional development workshop",
            "B. A new commuter train route",
            "C. A restaurant opening",
            "D. A software refund program"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) A professional development workshop — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set20_q2",
          "q": "Who is the workshop designed for?",
          "options": [
            "A. New project managers",
            "B. Experienced accountants",
            "C. Hotel receptionists",
            "D. Warehouse technicians"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) New project managers — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set20_q3",
          "q": "What is offered to people who register by Friday?",
          "options": [
            "A. A discount and a digital workbook",
            "B. A free hotel room",
            "C. A printed contract",
            "D. A private consulting session"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) A discount and a digital workbook — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p4_set21",
      "part": 4,
      "setNumber": 31,
      "topic": "Open TOEIC Part 4 · Bài nói #21",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "Speaker: Attention, distribution staff. Starting Monday, small indoor drones will scan shelf labels after the warehouse closes. Please keep the main aisles clear by eight thirty P.M. During the first week, technicians will be on site to monitor each flight. If a drone stops unexpectedly, do not move it. Submit an incident through the operations app. Manual cycle counts will continue in the refrigerated zone until its safety test is complete.",
      "transcript": "Speaker: Attention, distribution staff. Starting Monday, small indoor drones will scan shelf labels after the warehouse closes. Please keep the main aisles clear by eight thirty P.M. During the first week, technicians will be on site to monitor each flight. If a drone stops unexpectedly, do not move it. Submit an incident through the operations app. Manual cycle counts will continue in the refrigerated zone until its safety test is complete.",
      "talk": "Speaker: Attention, distribution staff. Starting Monday, small indoor drones will scan shelf labels after the warehouse closes. Please keep the main aisles clear by eight thirty P.M. During the first week, technicians will be on site to monitor each flight. If a drone stops unexpectedly, do not move it. Submit an incident through the operations app. Manual cycle counts will continue in the refrigerated zone until its safety test is complete.",
      "questions": [
        {
          "id": "ocean_p4_set21_q1",
          "q": "What is the purpose of the announcement?",
          "options": [
            "A. To recruit warehouse technicians",
            "B. To explain a new inventory procedure",
            "C. To announce an earlier closing time",
            "D. To report missing shelf labels"
          ],
          "ans": 1,
          "ansLetter": "B",
          "explanation_vi": "Đáp án đúng: (B) To explain a new inventory procedure — Ý chính / Mục đích cuộc trao đổi hoặc bài nói (nghe kỹ câu mở đầu).",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set21_q2",
          "q": "By what time should the main aisles be clear?",
          "options": [
            "A. By 8:30 P.M.",
            "B. By 9:00 A.M.",
            "C. Before Monday noon",
            "D. After the first week"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) By 8:30 P.M. — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set21_q3",
          "q": "Where will manual cycle counts continue?",
          "options": [
            "A. In the loading area",
            "B. Along the main aisles",
            "C. Near the operations office",
            "D. In the refrigerated zone"
          ],
          "ans": 3,
          "ansLetter": "D",
          "explanation_vi": "Đáp án đúng: (D) In the refrigerated zone — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p4_set22",
      "part": 4,
      "setNumber": 32,
      "topic": "Open TOEIC Part 4 · Bài nói #22",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "Speaker: This message is for suppliers enrolled in our reusable-packaging program. Beginning August first, eligible deliveries should arrive in the blue tracking totes. Scan the barcode on each tote when it is received, and return the empty container within ten business days. Report damaged containers through the supplier portal rather than sending them back. A packaging discount will appear on the invoice following each completed return.",
      "transcript": "Speaker: This message is for suppliers enrolled in our reusable-packaging program. Beginning August first, eligible deliveries should arrive in the blue tracking totes. Scan the barcode on each tote when it is received, and return the empty container within ten business days. Report damaged containers through the supplier portal rather than sending them back. A packaging discount will appear on the invoice following each completed return.",
      "talk": "Speaker: This message is for suppliers enrolled in our reusable-packaging program. Beginning August first, eligible deliveries should arrive in the blue tracking totes. Scan the barcode on each tote when it is received, and return the empty container within ten business days. Report damaged containers through the supplier portal rather than sending them back. A packaging discount will appear on the invoice following each completed return.",
      "questions": [
        {
          "id": "ocean_p4_set22_q1",
          "q": "Who is the message intended for?",
          "options": [
            "A. Customers awaiting refunds",
            "B. Drivers applying for jobs",
            "C. Suppliers in a packaging program",
            "D. Employees ordering office furniture"
          ],
          "ans": 2,
          "ansLetter": "C",
          "explanation_vi": "Đáp án đúng: (C) Suppliers in a packaging program — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set22_q2",
          "q": "What must be done within ten business days?",
          "options": [
            "A. An invoice must be paid",
            "B. An empty tote must be returned",
            "C. A barcode must be replaced",
            "D. A delivery route must be approved"
          ],
          "ans": 1,
          "ansLetter": "B",
          "explanation_vi": "Đáp án đúng: (B) An empty tote must be returned — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set22_q3",
          "q": "What benefit is mentioned?",
          "options": [
            "A. A discount on a following invoice",
            "B. Free delivery on weekends",
            "C. A longer return period",
            "D. Priority access to new products"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) A discount on a following invoice — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p4_set23",
      "part": 4,
      "setNumber": 33,
      "topic": "Open TOEIC Part 4 · Bài nói #23",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "Speaker: Please note that the MetroLink mobile ticketing app will be unavailable this Sunday from one to four A.M. while we install a security upgrade. Ticket kiosks at all stations will remain in service. Tickets purchased before the outage and saved on a device can still be displayed to station staff. Monthly-pass users do not need to take any action. When the updated app returns on Monday, it will also provide alerts when a train's departure platform changes.",
      "transcript": "Speaker: Please note that the MetroLink mobile ticketing app will be unavailable this Sunday from one to four A.M. while we install a security upgrade. Ticket kiosks at all stations will remain in service. Tickets purchased before the outage and saved on a device can still be displayed to station staff. Monthly-pass users do not need to take any action. When the updated app returns on Monday, it will also provide alerts when a train's departure platform changes.",
      "talk": "Speaker: Please note that the MetroLink mobile ticketing app will be unavailable this Sunday from one to four A.M. while we install a security upgrade. Ticket kiosks at all stations will remain in service. Tickets purchased before the outage and saved on a device can still be displayed to station staff. Monthly-pass users do not need to take any action. When the updated app returns on Monday, it will also provide alerts when a train's departure platform changes.",
      "questions": [
        {
          "id": "ocean_p4_set23_q1",
          "q": "Why will the mobile app be unavailable?",
          "options": [
            "A. Station staff will receive training",
            "B. Ticket prices are changing",
            "C. A new rail line is opening",
            "D. A security upgrade will be installed"
          ],
          "ans": 3,
          "ansLetter": "D",
          "explanation_vi": "Đáp án đúng: (D) A security upgrade will be installed — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set23_q2",
          "q": "How can passengers buy tickets during the outage?",
          "options": [
            "A. From station staff",
            "B. At station kiosks",
            "C. On the updated app",
            "D. By calling customer service"
          ],
          "ans": 1,
          "ansLetter": "B",
          "explanation_vi": "Đáp án đúng: (B) At station kiosks — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set23_q3",
          "q": "What feature will the updated app provide?",
          "options": [
            "A. Automatic monthly-pass renewal",
            "B. Live station video",
            "C. Departure-platform change alerts",
            "D. Discounts for early trains"
          ],
          "ans": 2,
          "ansLetter": "C",
          "explanation_vi": "Đáp án đúng: (C) Departure-platform change alerts — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p4_set24",
      "part": 4,
      "setNumber": 34,
      "topic": "Open TOEIC Part 4 · Bài nói #24",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "Speaker: Travelers arriving on Flight 482 should collect checked luggage at Carousel Six. Because one scanning station is being repaired, the airline's mobile app may show a baggage update several minutes late. Please rely on the display above the carousel for the most current information. Oversized items, including bicycles and musical instruments, will be delivered to the service counter beside Carousel Eight. Keep your baggage receipt until you have collected all of your items.",
      "transcript": "Speaker: Travelers arriving on Flight 482 should collect checked luggage at Carousel Six. Because one scanning station is being repaired, the airline's mobile app may show a baggage update several minutes late. Please rely on the display above the carousel for the most current information. Oversized items, including bicycles and musical instruments, will be delivered to the service counter beside Carousel Eight. Keep your baggage receipt until you have collected all of your items.",
      "talk": "Speaker: Travelers arriving on Flight 482 should collect checked luggage at Carousel Six. Because one scanning station is being repaired, the airline's mobile app may show a baggage update several minutes late. Please rely on the display above the carousel for the most current information. Oversized items, including bicycles and musical instruments, will be delivered to the service counter beside Carousel Eight. Keep your baggage receipt until you have collected all of your items.",
      "questions": [
        {
          "id": "ocean_p4_set24_q1",
          "q": "What is the purpose of the announcement?",
          "options": [
            "A. To explain where passengers should collect baggage",
            "B. To advertise an airline mobile application",
            "C. To report a change in a flight's departure time",
            "D. To request volunteers at a service counter"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) To explain where passengers should collect baggage — Ý chính / Mục đích cuộc trao đổi hoặc bài nói (nghe kỹ câu mở đầu).",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set24_q2",
          "q": "Why might information in the mobile app be delayed?",
          "options": [
            "A. A flight arrived early",
            "B. A scanning station is under repair",
            "C. The carousel display is being replaced",
            "D. The service counter has moved"
          ],
          "ans": 1,
          "ansLetter": "B",
          "explanation_vi": "Đáp án đúng: (B) A scanning station is under repair — Vấn đề / Trở ngại phát sinh được người nói nhắc tới.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set24_q3",
          "q": "Where should a passenger collect a bicycle?",
          "options": [
            "A. At Carousel Six",
            "B. Above the carousel display",
            "C. At the counter beside Carousel Eight",
            "D. At the scanning station"
          ],
          "ans": 2,
          "ansLetter": "C",
          "explanation_vi": "Đáp án đúng: (C) At the counter beside Carousel Eight — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p4_set25",
      "part": 4,
      "setNumber": 35,
      "topic": "Open TOEIC Part 4 · Bài nói #25",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "Speaker: Good morning, store managers. The energy-monitoring portal will be offline tonight from nine until midnight while technicians recalibrate the rooftop solar meters. This work will not interrupt electricity in any store. However, automated energy reports scheduled during that period will be generated tomorrow morning instead. Managers do not need to submit manual readings unless an alert remains visible after the portal returns. A short guide to the updated dashboard will be posted in the operations library on Friday.",
      "transcript": "Speaker: Good morning, store managers. The energy-monitoring portal will be offline tonight from nine until midnight while technicians recalibrate the rooftop solar meters. This work will not interrupt electricity in any store. However, automated energy reports scheduled during that period will be generated tomorrow morning instead. Managers do not need to submit manual readings unless an alert remains visible after the portal returns. A short guide to the updated dashboard will be posted in the operations library on Friday.",
      "talk": "Speaker: Good morning, store managers. The energy-monitoring portal will be offline tonight from nine until midnight while technicians recalibrate the rooftop solar meters. This work will not interrupt electricity in any store. However, automated energy reports scheduled during that period will be generated tomorrow morning instead. Managers do not need to submit manual readings unless an alert remains visible after the portal returns. A short guide to the updated dashboard will be posted in the operations library on Friday.",
      "questions": [
        {
          "id": "ocean_p4_set25_q1",
          "q": "Why will the monitoring portal be unavailable?",
          "options": [
            "A. New stores are being added",
            "B. Solar meters are being recalibrated",
            "C. Managers are entering manual readings",
            "D. The operations library is moving"
          ],
          "ans": 1,
          "ansLetter": "B",
          "explanation_vi": "Đáp án đúng: (B) Solar meters are being recalibrated — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set25_q2",
          "q": "What will happen to reports scheduled during the maintenance period?",
          "options": [
            "A. They will be canceled",
            "B. They will require manager approval",
            "C. They will be produced the next morning",
            "D. They will be sent to technicians"
          ],
          "ans": 2,
          "ansLetter": "C",
          "explanation_vi": "Đáp án đúng: (C) They will be produced the next morning — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set25_q3",
          "q": "Under what condition should managers submit manual readings?",
          "options": [
            "A. If a store loses electricity",
            "B. If a report arrives before midnight",
            "C. If the updated guide is unavailable",
            "D. If an alert remains after the portal is restored"
          ],
          "ans": 3,
          "ansLetter": "D",
          "explanation_vi": "Đáp án đúng: (D) If an alert remains after the portal is restored — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    },
    {
      "setId": "ocean_p4_set26",
      "part": 4,
      "setNumber": 36,
      "topic": "Open TOEIC Part 4 · Bài nói #26",
      "accent": "US",
      "audioMode": "speech",
      "audio_url": "",
      "audioScript": "Speaker: Attention, visitors to the Harbor Design Fair. Because the pedestrian tunnel beneath Central Avenue is closed for an inspection, the west entrance cannot be reached from the Metro station by the usual route. Complimentary shuttle buses will leave the station's north exit every twelve minutes and stop beside Hall C. The digital map in yesterday's confirmation e-mail still shows the tunnel route, so please disregard it. Visitors who already have printed tickets may board the shuttle without checking in at the information desk.",
      "transcript": "Speaker: Attention, visitors to the Harbor Design Fair. Because the pedestrian tunnel beneath Central Avenue is closed for an inspection, the west entrance cannot be reached from the Metro station by the usual route. Complimentary shuttle buses will leave the station's north exit every twelve minutes and stop beside Hall C. The digital map in yesterday's confirmation e-mail still shows the tunnel route, so please disregard it. Visitors who already have printed tickets may board the shuttle without checking in at the information desk.",
      "talk": "Speaker: Attention, visitors to the Harbor Design Fair. Because the pedestrian tunnel beneath Central Avenue is closed for an inspection, the west entrance cannot be reached from the Metro station by the usual route. Complimentary shuttle buses will leave the station's north exit every twelve minutes and stop beside Hall C. The digital map in yesterday's confirmation e-mail still shows the tunnel route, so please disregard it. Visitors who already have printed tickets may board the shuttle without checking in at the information desk.",
      "questions": [
        {
          "id": "ocean_p4_set26_q1",
          "q": "Why has the usual walking route changed?",
          "options": [
            "A. A fair has moved to another hall",
            "B. A tunnel is being inspected",
            "C. The Metro station is closing early",
            "D. Central Avenue is hosting a parade"
          ],
          "ans": 1,
          "ansLetter": "B",
          "explanation_vi": "Đáp án đúng: (B) A tunnel is being inspected — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set26_q2",
          "q": "What are visitors told to disregard?",
          "options": [
            "A. A printed ticket",
            "B. A sign beside Hall C",
            "C. A map in a confirmation e-mail",
            "D. A notice at the north exit"
          ],
          "ans": 2,
          "ansLetter": "C",
          "explanation_vi": "Đáp án đúng: (C) A map in a confirmation e-mail — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        },
        {
          "id": "ocean_p4_set26_q3",
          "q": "What is indicated about visitors with printed tickets?",
          "options": [
            "A. They may board the shuttle directly",
            "B. They must use the west entrance",
            "C. They receive priority seating in Hall C",
            "D. They should exchange them at the station"
          ],
          "ans": 0,
          "ansLetter": "A",
          "explanation_vi": "Đáp án đúng: (A) They may board the shuttle directly — Chi tiết cụ thể được nêu trực tiếp trong băng.",
          "audio_url": ""
        }
      ]
    }
  ]
};
    RAW_DB.part1.push(...OCEAN_LISTENING_PACK.part1);
    RAW_DB.part2.push(...OCEAN_LISTENING_PACK.part2);
    RAW_DB.part3.push(...OCEAN_LISTENING_PACK.part3);
    RAW_DB.part4.push(...OCEAN_LISTENING_PACK.part4);
    if (RAW_DB.metadata) {
        RAW_DB.metadata.total_questions = 436;
        RAW_DB.metadata.part1_count = 65;
    }

    const BAND850_LISTENING_PACK = {
      part2: [
        { id:'band850_p2_01', part:2, topic:'Bẫy Part 2 Gián tiếp (850+)', difficulty:'850+', accent:'US', audioMode:'speech', audio_url:'', q:"Didn't you review the revised quarterly budget yesterday?", audioScript:"Didn't you review the revised quarterly budget yesterday? A. Yes, I worked late on Tuesday. B. Ms. Cho took it to the print shop before noon. C. About fifteen pages long.", transcript:"Didn't you review the revised quarterly budget yesterday?\n(A) Yes, I worked late on Tuesday.\n(B) Ms. Cho took it to the print shop before noon.\n(C) About fifteen pages long.", options:['A. Yes, I worked late on Tuesday.','B. Ms. Cho took it to the print shop before noon.','C. About fifteen pages long.'], ans:1, ansLetter:'B', explanation_vi:'Đáp án đúng: (B) — [Bẫy câu hỏi phủ định + trả lời gián tiếp nêu lý do chưa xem được vì bà Cho đã mang đi in].' },
        { id:'band850_p2_02', part:2, topic:'Bẫy Part 2 Gián tiếp (850+)', difficulty:'850+', accent:'US', audioMode:'speech', audio_url:'', q:"The supply cabinet is locked again, isn't it?", audioScript:"The supply cabinet is locked again, isn't it? A. Check the spare key hook inside reception. B. Two boxes of paper clips. C. No, I haven't locked the warehouse.", transcript:"The supply cabinet is locked again, isn't it?\n(A) Check the spare key hook inside reception.\n(B) Two boxes of paper clips.\n(C) No, I haven't locked the warehouse.", options:['A. Check the spare key hook inside reception.','B. Two boxes of paper clips.','C. No, I haven’t locked the warehouse.'], ans:0, ansLetter:'A', explanation_vi:'Đáp án đúng: (A) — [Câu hỏi đuôi + phản hồi giải pháp thực tế: chỉ chỗ lấy chìa khóa dự phòng].' },
        { id:'band850_p2_03', part:2, topic:'Bẫy Part 2 Gián tiếp (850+)', difficulty:'850+', accent:'US', audioMode:'speech', audio_url:'', q:"I heard our Seattle flight was pushed back an hour.", audioScript:"I heard our Seattle flight was pushed back an hour. A. Good thing we haven't left for the airport yet. B. Seattle exports software globally. C. Push the button near gate four.", transcript:"I heard our Seattle flight was pushed back an hour.\n(A) Good thing we haven't left for the airport yet.\n(B) Seattle exports software globally.\n(C) Push the button near gate four.", options:['A. Good thing we haven’t left for the airport yet.','B. Seattle exports software globally.','C. Push the button near gate four.'], ans:0, ansLetter:'A', explanation_vi:'Đáp án đúng: (A) — [Câu trần thuật báo trễ chuyến bay; bẫy lặp từ Seattle & push ở B, C].' },
        { id:'band850_p2_04', part:2, topic:'Bẫy Part 2 Gián tiếp (850+)', difficulty:'850+', accent:'US', audioMode:'speech', audio_url:'', q:"Who authorized the overtime hours for Friday's maintenance shift?", audioScript:"Who authorized the overtime hours for Friday's maintenance shift? A. Every Friday afternoon at three. B. That must have gone through Facilities Director Lee. C. Yes, the system maintains backups.", transcript:"Who authorized the overtime hours for Friday's maintenance shift?\n(A) Every Friday afternoon at three.\n(B) That must have gone through Facilities Director Lee.\n(C) Yes, the system maintains backups.", options:['A. Every Friday afternoon at three.','B. That must have gone through Facilities Director Lee.','C. Yes, the system maintains backups.'], ans:1, ansLetter:'B', explanation_vi:'Đáp án đúng: (B) — [Câu hỏi Who nhưng trả lời phỏng đoán gián tiếp "That must have gone through..."].' },
        { id:'band850_p2_05', part:2, topic:'Bẫy Part 2 Gián tiếp (850+)', difficulty:'850+', accent:'US', audioMode:'speech', audio_url:'', q:"Should we mail the signed contract or scan it as a PDF?", audioScript:"Should we mail the signed contract or scan it as a PDF? A. Why not ask what the legal desk prefers? B. Yes, the printer needs ink. C. At the post office downstairs.", transcript:"Should we mail the signed contract or scan it as a PDF?\n(A) Why not ask what the legal desk prefers?\n(B) Yes, the printer needs ink.\n(C) At the post office downstairs.", options:['A. Why not ask what the legal desk prefers?','B. Yes, the printer needs ink.','C. At the post office downstairs.'], ans:0, ansLetter:'A', explanation_vi:'Đáp án đúng: (A) — [Câu hỏi lựa chọn (or) đáp bằng câu hỏi gợi ý hỏi lại bên Pháp chế].' },
        { id:'band850_p2_06', part:2, topic:'Bẫy Part 2 Gián tiếp (850+)', difficulty:'850+', accent:'US', audioMode:'speech', audio_url:'', q:"Where are the temporary security badges stored?", audioScript:"Where are the temporary security badges stored? A. Only temporary staff wear uniforms. B. Let me walk you to the guard booth. C. Since Monday morning.", transcript:"Where are the temporary security badges stored?\n(A) Only temporary staff wear uniforms.\n(B) Let me walk you to the guard booth.\n(C) Since Monday morning.", options:['A. Only temporary staff wear uniforms.','B. Let me walk you to the guard booth.','C. Since Monday morning.'], ans:1, ansLetter:'B', explanation_vi:'Đáp án đúng: (B) — [Hỏi Where và người đáp đề nghị dẫn thẳng tới bốt bảo vệ].' },
        { id:'band850_p2_07', part:2, topic:'Bẫy Part 2 Gián tiếp (850+)', difficulty:'850+', accent:'US', audioMode:'speech', audio_url:'', q:"Could you cover the front desk while I run upstairs for five minutes?", audioScript:"Could you cover the front desk while I run upstairs for five minutes? A. The desk cover is navy blue. B. Sure, just leave the visitor log open. C. Two flights of stairs.", transcript:"Could you cover the front desk while I run upstairs for five minutes?\n(A) The desk cover is navy blue.\n(B) Sure, just leave the visitor log open.\n(C) Two flights of stairs.", options:['A. The desk cover is navy blue.','B. Sure, just leave the visitor log open.','C. Two flights of stairs.'], ans:1, ansLetter:'B', explanation_vi:'Đáp án đúng: (B) — [Nhờ trông quầy giúp; A bẫy từ đồng âm/đa nghĩa "cover", C bẫy "stairs"].' },
        { id:'band850_p2_08', part:2, topic:'Bẫy Part 2 Gián tiếp (850+)', difficulty:'850+', accent:'US', audioMode:'speech', audio_url:'', q:"Why isn't the rooftop air conditioner running yet?", audioScript:"Why isn't the rooftop air conditioner running yet? A. Wait until the technician finishes testing the relay. B. On the twelfth floor roof. C. Yes, it ran well last summer.", transcript:"Why isn't the rooftop air conditioner running yet?\n(A) Wait until the technician finishes testing the relay.\n(B) On the twelfth floor roof.\n(C) Yes, it ran well last summer.", options:['A. Wait until the technician finishes testing the relay.','B. On the twelfth floor roof.','C. Yes, it ran well last summer.'], ans:0, ansLetter:'A', explanation_vi:'Đáp án đúng: (A) — [Câu hỏi Why phủ định không mở đầu bằng Because mà nêu tình huống kỹ thuật viên đang kiểm tra].' },
        { id:'band850_p2_09', part:2, topic:'Bẫy Part 2 Gián tiếp (850+)', difficulty:'850+', accent:'US', audioMode:'speech', audio_url:'', q:"How soon will the design agency send the updated logo proofs?", audioScript:"How soon will the design agency send the updated logo proofs? A. Not until their lead illustrator gets back tomorrow. B. Very spacious studio downtown. C. Yes, we designed it twice.", transcript:"How soon will the design agency send the updated logo proofs?\n(A) Not until their lead illustrator gets back tomorrow.\n(B) Very spacious studio downtown.\n(C) Yes, we designed it twice.", options:['A. Not until their lead illustrator gets back tomorrow.','B. Very spacious studio downtown.','C. Yes, we designed it twice.'], ans:0, ansLetter:'A', explanation_vi:'Đáp án đúng: (A) — [How soon hỏi bao lâu nữa, dùng cấu trúc phủ định "Not until..." rất phổ biến ở Part 2 nâng cao].' },
        { id:'band850_p2_10', part:2, topic:'Bẫy Part 2 Gián tiếp (850+)', difficulty:'850+', accent:'US', audioMode:'speech', audio_url:'', q:"I still haven't received reimbursement for my Berlin hotel.", audioScript:"I still haven't received reimbursement for my Berlin hotel. A. Accounting clears travel claims on the fifteenth. B. The hotel sits near Berlin station. C. You can receive packages at reception.", transcript:"I still haven't received reimbursement for my Berlin hotel.\n(A) Accounting clears travel claims on the fifteenth.\n(B) The hotel sits near Berlin station.\n(C) You can receive packages at reception.", options:['A. Accounting clears travel claims on the fifteenth.','B. The hotel sits near Berlin station.','C. You can receive packages at reception.'], ans:0, ansLetter:'A', explanation_vi:'Đáp án đúng: (A) — [Phàn nàn chưa nhận tiền hoàn công tác, đáp án giải thích lịch chi trả ngày 15 hàng tháng].' },
        { id:'band850_p2_11', part:2, topic:'Bẫy Part 2 Gián tiếp (850+)', difficulty:'850+', accent:'US', audioMode:'speech', audio_url:'', q:"Which warehouse handles urgent weekend dispatches?", audioScript:"Which warehouse handles urgent weekend dispatches? A. Only the harbor facility runs Saturday shifts. B. No, next weekend works better. C. Roughly three hundred cartons.", transcript:"Which warehouse handles urgent weekend dispatches?\n(A) Only the harbor facility runs Saturday shifts.\n(B) No, next weekend works better.\n(C) Roughly three hundred cartons.", options:['A. Only the harbor facility runs Saturday shifts.','B. No, next weekend works better.','C. Roughly three hundred cartons.'], ans:0, ansLetter:'A', explanation_vi:'Đáp án đúng: (A) — [Paraphrase khéo léo: Which warehouse -> "the harbor facility", weekend -> "Saturday shifts"].' },
        { id:'band850_p2_12', part:2, topic:'Bẫy Part 2 Gián tiếp (850+)', difficulty:'850+', accent:'US', audioMode:'speech', audio_url:'', q:"Do you happen to know if Conference Room B has a projector?", audioScript:"Do you happen to know if Conference Room B has a projector? A. I am projecting higher sales this quarter. B. I only booked Room A, actually. C. Yes, at two-thirty sharp.", transcript:"Do you happen to know if Conference Room B has a projector?\n(A) I am projecting higher sales this quarter.\n(B) I only booked Room A, actually.\n(C) Yes, at two-thirty sharp.", options:['A. I am projecting higher sales this quarter.','B. I only booked Room A, actually.','C. Yes, at two-thirty sharp.'], ans:1, ansLetter:'B', explanation_vi:'Đáp án đúng: (B) — [Tránh bẫy từ "projecting", (B) là câu trả lời "Tôi không biết vì tôi chỉ đặt Room A"].' },
        { id:'band850_p2_13', part:2, topic:'Bẫy Part 2 Gián tiếp (850+)', difficulty:'850+', accent:'US', audioMode:'speech', audio_url:'', q:"Wouldn't it save money to lease the delivery vans annually?", audioScript:"Wouldn't it save money to lease the delivery vans annually? A. Only if our mileage exceeds last year's cap. B. Yes, the lease apartment has two bedrooms. C. Every twelve months.", transcript:"Wouldn't it save money to lease the delivery vans annually?\n(A) Only if our mileage exceeds last year's cap.\n(B) Yes, the lease apartment has two bedrooms.\n(C) Every twelve months.", options:['A. Only if our mileage exceeds last year’s cap.','B. Yes, the lease apartment has two bedrooms.','C. Every twelve months.'], ans:0, ansLetter:'A', explanation_vi:'Đáp án đúng: (A) — [Đề xuất tài chính, phản hồi đưa điều kiện "Only if..." rất chuẩn Band 850+].' },
        { id:'band850_p2_14', part:2, topic:'Bẫy Part 2 Gián tiếp (850+)', difficulty:'850+', accent:'US', audioMode:'speech', audio_url:'', q:"Has anyone called back the caterer about vegetarian lunch trays?", audioScript:"Has anyone called back the caterer about vegetarian lunch trays? A. Didn't Maya promise to handle that at lunch? B. Vegetarian soup costs six dollars. C. Just put the trays over there.", transcript:"Has anyone called back the caterer about vegetarian lunch trays?\n(A) Didn't Maya promise to handle that at lunch?\n(B) Vegetarian soup costs six dollars.\n(C) Just put the trays over there.", options:['A. Didn’t Maya promise to handle that at lunch?','B. Vegetarian soup costs six dollars.','C. Just put the trays over there.'], ans:0, ansLetter:'A', explanation_vi:'Đáp án đúng: (A) — [Dùng câu hỏi ngược lại "Chẳng phải Maya hứa xử lý lúc trưa sao?"].' },
        { id:'band850_p2_15', part:2, topic:'Bẫy Part 2 Gián tiếp (850+)', difficulty:'850+', accent:'US', audioMode:'speech', audio_url:'', q:"I thought the audit team already cleared our tax filing.", audioScript:"I thought the audit team already cleared our tax filing. A. Yes, the sky cleared up quickly. B. Apparently two receipts lacked supplier stamps. C. Tax offices close at five.", transcript:"I thought the audit team already cleared our tax filing.\n(A) Yes, the sky cleared up quickly.\n(B) Apparently two receipts lacked supplier stamps.\n(C) Tax offices close at five.", options:['A. Yes, the sky cleared up quickly.','B. Apparently two receipts lacked supplier stamps.','C. Tax offices close at five.'], ans:1, ansLetter:'B', explanation_vi:'Đáp án đúng: (B) — [Bác bỏ suy nghĩ nhầm bằng chứng cứ: 2 biên lai thiếu dấu mộc nhà cung cấp].' }
      ],
      part3: [
        {
          setId:'band850_p3_set01', part:3, setNumber:44, topic:'Band 850+ Part 3 · Hội thoại 3 người (Ngân sách Sự kiện)', accent:'US', secondaryAccent:'UK', audioMode:'speech', audio_url:'',
          audioScript:"W1: Thanks for squeezing in this quick huddle, Ben and Priya. Catering quoted thirty-two dollars per guest for Tuesday's investor brunch, which pushes us above budget.\nM1: Thirty-two? Wait—did they include coffee service in that quote again? We already rented espresso machines from Harbor Roasters.\nW2: Good catch, Ben! Removing duplicate coffee dispensers saves six dollars per plate. Let me call Catering right after this.\nW1: Perfect. Once the revised quote comes in, send it directly to Accounting for same-day wire approval.",
          transcript:"W1: Thanks for squeezing in this quick huddle, Ben and Priya. Catering quoted thirty-two dollars per guest for Tuesday's investor brunch, which pushes us above budget.\nM1: Thirty-two? Wait—did they include coffee service in that quote again? We already rented espresso machines from Harbor Roasters.\nW2: Good catch, Ben! Removing duplicate coffee dispensers saves six dollars per plate. Let me call Catering right after this.\nW1: Perfect. Once the revised quote comes in, send it directly to Accounting for same-day wire approval.",
          dialogue:"W1: Thanks for squeezing in this quick huddle...",
          questions:[
            { id:'band850_p3_set01_q1', q:'Why is W1 concerned about the catering estimate?', options:['A. Harbor Roasters canceled its machine rental.','B. The per-guest cost exceeds the event budget.','C. Tuesday brunch attendance doubled unexpectedly.','D. Accounting rejected paper invoices.'], ans:1, ansLetter:'B', explanation_vi:'Đáp án đúng: (B) — W1 nói mức 32$/khách làm vượt ngân sách (pushes us above budget).', audio_url:'' },
            { id:'band850_p3_set01_q2', q:'What does Ben imply when he asks, "did they include coffee service in that quote again?"', options:['A. The catering company may be billing for an item already arranged elsewhere.','B. Guests prefer tea instead of coffee on Tuesday.','C. Harbor Roasters raised prices by six dollars.','D. Catering forgot to pack espresso cups.'], ans:0, ansLetter:'A', explanation_vi:'Đáp án đúng: (A) — Hàm ý bên catering tính trùng dịch vụ cà phê đã thuê của Harbor Roasters.', audio_url:'' },
            { id:'band850_p3_set01_q3', q:'What will Priya probably do right after the meeting?', options:['A. Request wire payment immediately at 32 dollars','B. Telephone the catering vendor to strip coffee service','C. Cancel the Harbor Roasters espresso delivery','D. Reschedule Tuesday investor brunch'],ans:1, ansLetter:'B', explanation_vi:'Đáp án đúng: (B) — Priya nói sẽ gọi cho bên Catering ngay để bỏ phần trùng lặp (tiết kiệm 6$/suất).', audio_url:'' }
          ]
        },
        {
          setId:'band850_p3_set02', part:3, setNumber:45, topic:'Band 850+ Part 3 · Hội thoại 3 người (Kỹ thuật Kho)', accent:'US', secondaryAccent:'UK', audioMode:'speech', audio_url:'',
          audioScript:"M1: Carlos and Elena, three barcode scanners on Dock 4 lost Wi-Fi signal twice this morning.\nW1: Really? Dock 4 sits right behind the refrigerated steel wall. Could that metal partition be blocking the router downstairs?\nM2: Actually, maintenance moved Dock 4's backup access point yesterday while painting ceiling beams. It is still sitting unplugged in Supervisor Chen's office!\nM1: Mystery solved. Carlos, grab a ladder and mount it back near pillar seven before the afternoon courier vans arrive.",
          transcript:"M1: Carlos and Elena, three barcode scanners on Dock 4 lost Wi-Fi signal twice this morning.\nW1: Really? Dock 4 sits right behind the refrigerated steel wall. Could that metal partition be blocking the router downstairs?\nM2: Actually, maintenance moved Dock 4's backup access point yesterday while painting ceiling beams. It is still sitting unplugged in Supervisor Chen's office!\nM1: Mystery solved. Carlos, grab a ladder and mount it back near pillar seven before the afternoon courier vans arrive.",
          dialogue:"M1: Carlos and Elena, three barcode scanners...",
          questions:[
            { id:'band850_p3_set02_q1', q:'What caused the Wi-Fi dropouts on Dock 4?', options:['A. Three barcode scanners ran out of battery.','B. A spare access point was unplugged and left inside an office.','C. Refrigerated walls damaged ceiling paint.','D. Courier vans parked too close to pillar seven.'], ans:1, ansLetter:'B', explanation_vi:'Đáp án đúng: (B) — Bộ phát phụ bị đội bảo trì tháo ra khi sơn trần và vẫn để trong phòng Supervisor Chen.', audio_url:'' },
            { id:'band850_p3_set02_q2', q:'What did Elena initially suspect caused the interference?', options:['A. Painting supplies near the office','B. A steel partition wall blocking signal','C. Broken scanner screens','D. Too many courier drivers'], ans:1, ansLetter:'B', explanation_vi:'Đáp án đúng: (B) — Elena ban đầu đoán vách thép lạnh chặn sóng router tầng dưới.', audio_url:'' },
            { id:'band850_p3_set02_q3', q:'What is Carlos instructed to do before the afternoon vans arrive?', options:['A. Repaint ceiling beams above Dock 4','B. Reinstall the backup router near pillar seven','C. Purchase three wired barcode guns','D. Relocate Supervisor Chen’s office'], ans:1, ansLetter:'B', explanation_vi:'Đáp án đúng: (B) — M1 bảo Carlos lấy thang gắn lại bộ phát cạnh cột số 7.', audio_url:'' }
          ]
        },
        {
          setId:'band850_p3_set03', part:3, setNumber:46, topic:'Band 850+ Part 3 · Hội thoại 3 người (Xuất bản Ấn phẩm)', accent:'US', secondaryAccent:'UK', audioMode:'speech', audio_url:'',
          audioScript:"W1: Team, our autumn travel catalog goes to press at 4:00 P.M., but the photography director says the cover bridge photo looks slightly cropped on print bleed.\nM1: Can't we scale it up two percent inside layout software?\nW2: Scaling a printed cover file lowers pixel sharpness below 300 DPI. Wait—Daniel shot three wider vertical frames on the exact same bridge morning!\nW1: Thank goodness. Linh, upload the raw wide frame within twenty minutes so the print house keeps our press slot tonight.",
          transcript:"W1: Team, our autumn travel catalog goes to press at 4:00 P.M., but the photography director says the cover bridge photo looks slightly cropped on print bleed.\nM1: Can't we scale it up two percent inside layout software?\nW2: Scaling a printed cover file lowers pixel sharpness below 300 DPI. Wait—Daniel shot three wider vertical frames on the exact same bridge morning!\nW1: Thank goodness. Linh, upload the raw wide frame within twenty minutes so the print house keeps our press slot tonight.",
          dialogue:"W1: Team, our autumn travel catalog goes to press...",
          questions:[
            { id:'band850_p3_set03_q1', q:'Why does W2 reject M1’s suggestion to scale the image up two percent?', options:['A. Print software cannot open raw bridge files.','B. Enlarging the image would reduce print resolution below 300 DPI.','C. The bridge was closed that autumn morning.','D. Print bleed marks cost extra money.'], ans:1, ansLetter:'B', explanation_vi:'Đáp án đúng: (B) — Phóng to ảnh in sẽ làm độ phân giải rơi xuống dưới mức 300 DPI.', audio_url:'' },
            { id:'band850_p3_set03_q2', q:'How does the team plan to solve the cropped cover issue?', options:['A. Postponing catalog printing until winter','B. Using one of Daniel’s wider original vertical shots','C. Changing the cover to a text-only layout','D. Hiring a new photography director'], ans:1, ansLetter:'B', explanation_vi:'Đáp án đúng: (B) — Daniel đã chụp sẵn 3 khung ảnh dọc góc rộng hơn vào sáng hôm đó.', audio_url:'' },
            { id:'band850_p3_set03_q3', q:'Why is the 20-minute deadline emphasized at the end?', options:['A. So the print shop retains the company’s press time tonight','B. Because the photography office locks at 4:00 P.M.','C. Because DPI checks take three hours manually','D. So Daniel can reshoot the bridge before sunset'], ans:0, ansLetter:'A', explanation_vi:'Đáp án đúng: (A) — Tải lên trong 20 phút để nhà in giữ suất chạy máy tối nay.', audio_url:'' }
          ]
        }
      ]
    };
    RAW_DB.part2.push(...BAND850_LISTENING_PACK.part2);
    RAW_DB.part3.push(...BAND850_LISTENING_PACK.part3);
    if (RAW_DB.metadata) {
        RAW_DB.metadata.total_questions = 460;
    }

    const ListeningDatabaseV2 = {
        metadata: RAW_DB.metadata,
        part1: RAW_DB.part1,
        part2: RAW_DB.part2,
        part3: RAW_DB.part3,
        part4: RAW_DB.part4,

        // Lấy danh sách câu hỏi theo Part (dạng Set nguyên bản cho Part 3 & 4)
        getPartQuestions(partNum) {
            const p = parseInt(partNum, 10);
            if (p === 1) return this.part1;
            if (p === 2) return this.part2;
            if (p === 3) return this.part3;
            if (p === 4) return this.part4;
            return [];
        },

        // Làm phẳng Part 3 & Part 4 thành danh sách từng câu hỏi độc lập (dành cho QuickQuiz & tương thích ngược)
        getFlattenedQuestions(partNum) {
            const p = parseInt(partNum, 10);
            if (p === 1) return this.part1;
            if (p === 2) return this.part2;

            if (p === 3) {
                const flat = [];
                this.part3.forEach((set, setIdx) => {
                    const audioUrl = set.audioMode === 'speech' ? '' : (set.audio_url || `/audio/listening/part3/p3-set${setIdx + 1}.mp3`);
                    set.questions.forEach((q, qIdx) => {
                        flat.push({
                            ...q,
                            part: 3,
                            setIndex: setIdx + 1,
                            audio_url: audioUrl,
                            audioScript: set.audioScript,
                            transcript: set.transcript,
                            passage: `<strong>🎧 Transcript Part 3 (Đoạn ${setIdx + 1}/${this.part3.length}):</strong><br>` + set.transcript.replace(/\n/g, '<br>'),
                            graphic: set.graphic || null,
                            translation_vi: set.translation_vi,
                            accent: set.accent
                        });
                    });
                });
                return flat;
            }

            if (p === 4) {
                const flat = [];
                this.part4.forEach((set, setIdx) => {
                    const audioUrl = set.audioMode === 'speech' ? '' : (set.audio_url || `/audio/listening/part4/p4-set${setIdx + 1}.mp3`);
                    set.questions.forEach((q, qIdx) => {
                        flat.push({
                            ...q,
                            part: 4,
                            setIndex: setIdx + 1,
                            audio_url: audioUrl,
                            audioScript: set.audioScript,
                            transcript: set.transcript,
                            passage: `<strong>🎧 Transcript Part 4 (Bài ${setIdx + 1}/${this.part4.length}):</strong><br>` + set.transcript.replace(/\n/g, '<br>'),
                            graphic: set.graphic || null,
                            translation_vi: set.translation_vi,
                            accent: set.accent
                        });
                    });
                });
                return flat;
            }

            return [];
        },

        // Lấy toàn bộ 100 câu cho Thi Thử Full Test (P1: 6, P2: 25, P3: 39, P4: 30)
        getAllMockTestQuestions() {
            return [
                ...this.getFlattenedQuestions(1),
                ...this.getFlattenedQuestions(2),
                ...this.getFlattenedQuestions(3),
                ...this.getFlattenedQuestions(4)
            ];
        },

        // Lấy 25 câu ngẫu nhiên cho Mini Test (P1: 2, P2: 6, P3: 9 [3 sets], P4: 8 [~3 sets])
        getMiniTestQuestions() {
            const p1 = [...this.part1].sort(() => 0.5 - Math.random()).slice(0, 2);
            const p2 = [...this.part2].sort(() => 0.5 - Math.random()).slice(0, 6);
            
            // Lấy 3 sets ngẫu nhiên từ Part 3 (9 câu)
            const p3Sets = [...this.part3].sort(() => 0.5 - Math.random()).slice(0, 3);
            const p3Flat = [];
            p3Sets.forEach((set, setIdx) => {
                const audioUrl = set.audioMode === 'speech' ? '' : (set.audio_url || `/audio/listening/part3/p3-set${set.setNumber}.mp3`);
                set.questions.forEach(q => {
                    p3Flat.push({
                        ...q,
                        part: 3,
                        audio_url: audioUrl,
                        audioScript: set.audioScript,
                        transcript: set.transcript,
                        graphic: set.graphic || null,
                        translation_vi: set.translation_vi
                    });
                });
            });

            // Lấy 3 sets từ Part 4 (hoặc 8 câu)
            const p4Sets = [...this.part4].sort(() => 0.5 - Math.random()).slice(0, 3);
            const p4Flat = [];
            p4Sets.forEach((set, setIdx) => {
                const audioUrl = set.audioMode === 'speech' ? '' : (set.audio_url || `/audio/listening/part4/p4-set${set.setNumber}.mp3`);
                set.questions.forEach(q => {
                    p4Flat.push({
                        ...q,
                        part: 4,
                        audio_url: audioUrl,
                        audioScript: set.audioScript,
                        transcript: set.transcript,
                        graphic: set.graphic || null,
                        translation_vi: set.translation_vi
                    });
                });
            });

            return [...p1, ...p2, ...p3Flat, ...p4Flat.slice(0, 8)];
        },

        // Quy đổi điểm thi TOEIC Listening chuẩn ETS (0 - 100 câu đúng -> Thang điểm 5 - 495)
        calculateScore(correctCount) {
            const count = Math.max(0, Math.min(100, parseInt(correctCount, 10) || 0));
            const scaledScore = SCORE_TABLE[count] || 5;

            // Đánh giá cấp độ CEFR
            let cefr = 'A1';
            let evaluation = 'Mức độ sơ cấp (Beginner)';
            if (scaledScore >= 400) {
                cefr = 'C1';
                evaluation = 'Xuất sắc: Tiệm cận người bản xứ (Advanced / Fluent)';
            } else if (scaledScore >= 300) {
                cefr = 'B2';
                evaluation = 'Tốt: Đủ điều kiện làm việc trong môi trường quốc tế (Upper-Intermediate)';
            } else if (scaledScore >= 200) {
                cefr = 'B1';
                evaluation = 'Trung bình khá: Giao tiếp cơ bản và xử lý công việc thường nhật (Intermediate)';
            } else if (scaledScore >= 110) {
                cefr = 'A2';
                evaluation = 'Sơ trung cấp: Hiểu được các câu giao tiếp cơ bản chậm và rõ (Elementary)';
            }

            return {
                correctCount: count,
                totalQuestions: 100,
                scaledScore,
                cefr,
                evaluation,
                accuracyPercent: Math.round((count / 100) * 100)
            };
        }
    };

    window.ListeningDatabaseV2 = ListeningDatabaseV2;

})(typeof window !== 'undefined' ? window : global);
