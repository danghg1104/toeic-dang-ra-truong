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
                    const audioUrl = set.audio_url || `/audio/listening/part3/p3-set${setIdx + 1}.mp3`;
                    set.questions.forEach((q, qIdx) => {
                        flat.push({
                            ...q,
                            part: 3,
                            setIndex: setIdx + 1,
                            audio_url: audioUrl,
                            audioScript: set.audioScript,
                            transcript: set.transcript,
                            passage: `<strong>🎧 Transcript Part 3 (Đoạn ${setIdx + 1}/13):</strong><br>` + set.transcript.replace(/\n/g, '<br>'),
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
                    const audioUrl = set.audio_url || `/audio/listening/part4/p4-set${setIdx + 1}.mp3`;
                    set.questions.forEach((q, qIdx) => {
                        flat.push({
                            ...q,
                            part: 4,
                            setIndex: setIdx + 1,
                            audio_url: audioUrl,
                            audioScript: set.audioScript,
                            transcript: set.transcript,
                            passage: `<strong>🎧 Transcript Part 4 (Bài ${setIdx + 1}/10):</strong><br>` + set.transcript.replace(/\n/g, '<br>'),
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
                const audioUrl = set.audio_url || `/audio/listening/part3/p3-set${set.setNumber}.mp3`;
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
                const audioUrl = set.audio_url || `/audio/listening/part4/p4-set${set.setNumber}.mp3`;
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
