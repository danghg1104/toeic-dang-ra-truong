// js/textbook-curriculum-database.js
// =========================================================================
// BỘ DỮ LIỆU SÁCH GIÁO KHOA TIẾNG ANH CHUẨN BỘ GIÁO DỤC & ĐÀO TẠO (LỚP 1 - LỚP 12)
// Hệ thống nhận diện tự động mọi tài liệu scan SGK (Global Success, Friends Plus, Smart World)
// =========================================================================

(function() {
    'use strict';

    const TEXTBOOK_CURRICULUM_DATA = {
        // =====================================================================
        // TIẾNG ANH 3 — GLOBAL SUCCESS (TẬP 1)
        // =====================================================================
        'sgk_lop_3_global_success_tap_1': {
            id: 'sgk_lop_3_global_success_tap_1',
            title: 'Sách Giáo Khoa Tiếng Anh 3 — Global Success (Tập 1)',
            shortTitle: 'Tiếng Anh 3 - Tập 1 (Global Success)',
            grade: 3,
            series: 'Global Success',
            volume: 1,
            level: 'A1',
            badge: 'Bộ Giáo Dục & Đào Tạo',
            description: 'Chương trình chuẩn Unit 1 đến Unit 10 của Bộ GD&ĐT & Pearson.',
            aliases: [
                'thuvienhoclieu.com-sgk-tieng-anh-3-global-success-tap-1',
                'sgk-tieng-anh-3-global-success-tap-1',
                'tieng-anh-3-global-success-tap-1',
                'tieng-anh-3-global-success-tap1',
                'tieng anh 3 tap 1 global success',
                'tieng anh 3 global success tap 1',
                'sgk tieng anh 3 tap 1',
                'tiếng anh 3 tập 1 global success',
                'sách tiếng anh 3 tập 1',
                'tieng anh 3 tap 1'
            ],
            units: [
                'Unit 1: Hello',
                'Unit 2: Our names',
                'Unit 3: Our friends',
                'Unit 4: Our school',
                'Unit 5: My hobbies',
                'Unit 6: Our school things',
                'Unit 7: Classroom instructions',
                'Unit 8: My friends\' ages',
                'Unit 9: Our colours',
                'Unit 10: Break time activities'
            ],
            words: [
                // Unit 1: Hello
                { word: 'hello', meaning: 'xin chào', phonetic: '/həˈləʊ/', level: 'A1', unit: 'Unit 1: Hello' },
                { word: 'hi', meaning: 'chào bạn', phonetic: '/haɪ/', level: 'A1', unit: 'Unit 1: Hello' },
                { word: 'fine', meaning: 'khỏe, tốt đẹp', phonetic: '/faɪn/', level: 'A1', unit: 'Unit 1: Hello' },
                { word: 'thank', meaning: 'cảm ơn', phonetic: '/θæŋk/', level: 'A1', unit: 'Unit 1: Hello' },
                { word: 'thanks', meaning: 'lời cảm ơn', phonetic: '/θæŋks/', level: 'A1', unit: 'Unit 1: Hello' },
                { word: 'goodbye', meaning: 'tạm biệt', phonetic: '/ˌɡʊdˈbaɪ/', level: 'A1', unit: 'Unit 1: Hello' },
                { word: 'bye', meaning: 'chào tạm biệt', phonetic: '/baɪ/', level: 'A1', unit: 'Unit 1: Hello' },
                { word: 'nice', meaning: 'vui vẻ, tốt đẹp', phonetic: '/naɪs/', level: 'A1', unit: 'Unit 1: Hello' },
                { word: 'meet', meaning: 'gặp gỡ', phonetic: '/miːt/', level: 'A1', unit: 'Unit 1: Hello' },
                { word: 'again', meaning: 'lại, gặp lại lần nữa', phonetic: '/əˈɡen/', level: 'A1', unit: 'Unit 1: Hello' },

                // Unit 2: Our names
                { word: 'name', meaning: 'tên gọi', phonetic: '/neɪm/', level: 'A1', unit: 'Unit 2: Our names' },
                { word: 'what', meaning: 'cái gì, là gì', phonetic: '/wɒt/', level: 'A1', unit: 'Unit 2: Our names' },
                { word: 'your', meaning: 'của bạn', phonetic: '/jɔːr/', level: 'A1', unit: 'Unit 2: Our names' },
                { word: 'my', meaning: 'của tôi', phonetic: '/maɪ/', level: 'A1', unit: 'Unit 2: Our names' },
                { word: 'spell', meaning: 'đánh vần chữ cái', phonetic: '/spel/', level: 'A1', unit: 'Unit 2: Our names' },
                { word: 'how', meaning: 'như thế nào, ra sao', phonetic: '/haʊ/', level: 'A1', unit: 'Unit 2: Our names' },
                { word: 'friend', meaning: 'người bạn bè', phonetic: '/frend/', level: 'A1', unit: 'Unit 2: Our names' },
                { word: 'classmate', meaning: 'bạn cùng lớp', phonetic: '/ˈklɑːsmeɪt/', level: 'A1', unit: 'Unit 2: Our names' },

                // Unit 3: Our friends
                { word: 'this', meaning: 'đây, người này', phonetic: '/ðɪs/', level: 'A1', unit: 'Unit 3: Our friends' },
                { word: 'that', meaning: 'kia, người kia', phonetic: '/ðæt/', level: 'A1', unit: 'Unit 3: Our friends' },
                { word: 'yes', meaning: 'vâng, đúng vậy', phonetic: '/jes/', level: 'A1', unit: 'Unit 3: Our friends' },
                { word: 'no', meaning: 'không, không phải', phonetic: '/nəʊ/', level: 'A1', unit: 'Unit 3: Our friends' },
                { word: 'he', meaning: 'cậu ấy, anh ấy', phonetic: '/hiː/', level: 'A1', unit: 'Unit 3: Our friends' },
                { word: 'she', meaning: 'cô ấy, bạn nữ ấy', phonetic: '/ʃiː/', level: 'A1', unit: 'Unit 3: Our friends' },
                { word: 'they', meaning: 'họ, các bạn ấy', phonetic: '/ðeɪ/', level: 'A1', unit: 'Unit 3: Our friends' },
                { word: 'teacher', meaning: 'thầy cô giáo', phonetic: '/ˈtiːtʃər/', level: 'A1', unit: 'Unit 3: Our friends' },
                { word: 'who', meaning: 'ai, là người nào', phonetic: '/huː/', level: 'A1', unit: 'Unit 3: Our friends' },

                // Unit 4: Our school
                { word: 'school', meaning: 'ngôi trường học', phonetic: '/skuːl/', level: 'A1', unit: 'Unit 4: Our school' },
                { word: 'classroom', meaning: 'phòng học lớp học', phonetic: '/ˈklɑːsruːm/', level: 'A1', unit: 'Unit 4: Our school' },
                { word: 'library', meaning: 'thư viện đọc sách', phonetic: '/ˈlaɪbrəri/', level: 'A1', unit: 'Unit 4: Our school' },
                { word: 'playground', meaning: 'sân chơi trường học', phonetic: '/ˈpleɪɡraʊnd/', level: 'A1', unit: 'Unit 4: Our school' },
                { word: 'computer room', meaning: 'phòng máy vi tính', phonetic: '/kəmˈpjuːtər ruːm/', level: 'A1', unit: 'Unit 4: Our school' },
                { word: 'gym', meaning: 'phòng tập thể dục', phonetic: '/dʒɪm/', level: 'A1', unit: 'Unit 4: Our school' },
                { word: 'art room', meaning: 'phòng học mỹ thuật', phonetic: '/ɑːt ruːm/', level: 'A1', unit: 'Unit 4: Our school' },
                { word: 'music room', meaning: 'phòng học âm nhạc', phonetic: '/ˈmjuːzɪk ruːm/', level: 'A1', unit: 'Unit 4: Our school' },
                { word: 'big', meaning: 'to lớn, khang trang', phonetic: '/bɪɡ/', level: 'A1', unit: 'Unit 4: Our school' },
                { word: 'small', meaning: 'nhỏ nhắn, bé xinh', phonetic: '/smɔːl/', level: 'A1', unit: 'Unit 4: Our school' },
                { word: 'new', meaning: 'mới toanh', phonetic: '/njuː/', level: 'A1', unit: 'Unit 4: Our school' },
                { word: 'old', meaning: 'cũ, lâu năm', phonetic: '/əʊld/', level: 'A1', unit: 'Unit 4: Our school' },
                { word: 'look', meaning: 'nhìn ngắm', phonetic: '/lʊk/', level: 'A1', unit: 'Unit 4: Our school' },

                // Unit 5: My hobbies
                { word: 'hobby', meaning: 'sở thích cá nhân', phonetic: '/ˈhɒbi/', level: 'A1', unit: 'Unit 5: My hobbies' },
                { word: 'hobbies', meaning: 'các sở thích', phonetic: '/ˈhɒbiz/', level: 'A1', unit: 'Unit 5: My hobbies' },
                { word: 'sing', meaning: 'ca hát', phonetic: '/sɪŋ/', level: 'A1', unit: 'Unit 5: My hobbies' },
                { word: 'dance', meaning: 'khiêu vũ, nhảy múa', phonetic: '/dɑːns/', level: 'A1', unit: 'Unit 5: My hobbies' },
                { word: 'draw', meaning: 'vẽ tranh nét', phonetic: '/drɔː/', level: 'A1', unit: 'Unit 5: My hobbies' },
                { word: 'swim', meaning: 'bơi lội', phonetic: '/swɪm/', level: 'A1', unit: 'Unit 5: My hobbies' },
                { word: 'cook', meaning: 'nấu nướng món ăn', phonetic: '/kʊk/', level: 'A1', unit: 'Unit 5: My hobbies' },
                { word: 'read', meaning: 'đọc sách truyện', phonetic: '/riːd/', level: 'A1', unit: 'Unit 5: My hobbies' },
                { word: 'paint', meaning: 'vẽ tô màu nước', phonetic: '/peɪnt/', level: 'A1', unit: 'Unit 5: My hobbies' },
                { word: 'run', meaning: 'chạy bộ nhanh', phonetic: '/rʌn/', level: 'A1', unit: 'Unit 5: My hobbies' },
                { word: 'walk', meaning: 'đi dạo, đi bộ', phonetic: '/wɔːk/', level: 'A1', unit: 'Unit 5: My hobbies' },

                // Unit 6: Our school things
                { word: 'pen', meaning: 'cây bút mực', phonetic: '/pen/', level: 'A1', unit: 'Unit 6: Our school things' },
                { word: 'pencil', meaning: 'cây bút chì', phonetic: '/ˈpensl/', level: 'A1', unit: 'Unit 6: Our school things' },
                { word: 'ruler', meaning: 'cây thước kẻ', phonetic: '/ˈruːlər/', level: 'A1', unit: 'Unit 6: Our school things' },
                { word: 'rubber', meaning: 'cục gôm tẩy', phonetic: '/ˈrʌbər/', level: 'A1', unit: 'Unit 6: Our school things' },
                { word: 'eraser', meaning: 'cục tẩy gôm', phonetic: '/ɪˈreɪzər/', level: 'A1', unit: 'Unit 6: Our school things' },
                { word: 'school bag', meaning: 'cặp sách đi học', phonetic: '/ˈskuːl bæɡ/', level: 'A1', unit: 'Unit 6: Our school things' },
                { word: 'pencil case', meaning: 'hộp đựng bút', phonetic: '/ˈpensl keɪs/', level: 'A1', unit: 'Unit 6: Our school things' },
                { word: 'book', meaning: 'quyển sách bài tập', phonetic: '/bʊk/', level: 'A1', unit: 'Unit 6: Our school things' },
                { word: 'notebook', meaning: 'cuốn vở viết bài', phonetic: '/ˈnəʊtbʊk/', level: 'A1', unit: 'Unit 6: Our school things' },
                { word: 'desk', meaning: 'bàn học tập', phonetic: '/desk/', level: 'A1', unit: 'Unit 6: Our school things' },
                { word: 'sharpener', meaning: 'gọt bút chì', phonetic: '/ˈʃɑːpnər/', level: 'A1', unit: 'Unit 6: Our school things' },

                // Unit 7: Classroom instructions
                { word: 'stand up', meaning: 'đứng lên', phonetic: '/stænd ʌp/', level: 'A1', unit: 'Unit 7: Classroom instructions' },
                { word: 'sit down', meaning: 'ngồi xuống', phonetic: '/sɪt daʊn/', level: 'A1', unit: 'Unit 7: Classroom instructions' },
                { word: 'open', meaning: 'mở ra', phonetic: '/ˈəʊpən/', level: 'A1', unit: 'Unit 7: Classroom instructions' },
                { word: 'close', meaning: 'gấp lại, đóng lại', phonetic: '/kləʊz/', level: 'A1', unit: 'Unit 7: Classroom instructions' },
                { word: 'come in', meaning: 'đi vào lớp', phonetic: '/kʌm ɪn/', level: 'A1', unit: 'Unit 7: Classroom instructions' },
                { word: 'go out', meaning: 'xin phép ra ngoài', phonetic: '/ɡəʊ aʊt/', level: 'A1', unit: 'Unit 7: Classroom instructions' },
                { word: 'speak', meaning: 'phát biểu, nói chuyện', phonetic: '/spiːk/', level: 'A1', unit: 'Unit 7: Classroom instructions' },
                { word: 'ask', meaning: 'hỏi bài, nêu thắc mắc', phonetic: '/ɑːsk/', level: 'A1', unit: 'Unit 7: Classroom instructions' },
                { word: 'question', meaning: 'câu hỏi cần giải đáp', phonetic: '/ˈkwestʃən/', level: 'A1', unit: 'Unit 7: Classroom instructions' },
                { word: 'answer', meaning: 'câu trả lời đáp án', phonetic: '/ˈɑːnsər/', level: 'A1', unit: 'Unit 7: Classroom instructions' },
                { word: 'please', meaning: 'làm ơn, xin vui lòng', phonetic: '/pliːz/', level: 'A1', unit: 'Unit 7: Classroom instructions' },
                { word: 'quiet', meaning: 'giữ trật tự, yên lặng', phonetic: '/ˈkwaɪət/', level: 'A1', unit: 'Unit 7: Classroom instructions' },
                { word: 'listen', meaning: 'chú ý lắng nghe', phonetic: '/ˈlɪsn/', level: 'A1', unit: 'Unit 7: Classroom instructions' },

                // Unit 8: My friends' ages
                { word: 'age', meaning: 'tuổi tác đời người', phonetic: '/eɪdʒ/', level: 'A1', unit: 'Unit 8: My friends\' ages' },
                { word: 'years old', meaning: 'tuổi đời', phonetic: '/jɪəz əʊld/', level: 'A1', unit: 'Unit 8: My friends\' ages' },
                { word: 'one', meaning: 'số 1', phonetic: '/wʌn/', level: 'A1', unit: 'Unit 8: My friends\' ages' },
                { word: 'two', meaning: 'số 2', phonetic: '/tuː/', level: 'A1', unit: 'Unit 8: My friends\' ages' },
                { word: 'three', meaning: 'số 3', phonetic: '/θriː/', level: 'A1', unit: 'Unit 8: My friends\' ages' },
                { word: 'four', meaning: 'số 4', phonetic: '/fɔːr/', level: 'A1', unit: 'Unit 8: My friends\' ages' },
                { word: 'five', meaning: 'số 5', phonetic: '/faɪv/', level: 'A1', unit: 'Unit 8: My friends\' ages' },
                { word: 'six', meaning: 'số 6', phonetic: '/sɪks/', level: 'A1', unit: 'Unit 8: My friends\' ages' },
                { word: 'seven', meaning: 'số 7', phonetic: '/ˈsevn/', level: 'A1', unit: 'Unit 8: My friends\' ages' },
                { word: 'eight', meaning: 'số 8', phonetic: '/eɪt/', level: 'A1', unit: 'Unit 8: My friends\' ages' },
                { word: 'nine', meaning: 'số 9', phonetic: '/naɪn/', level: 'A1', unit: 'Unit 8: My friends\' ages' },
                { word: 'ten', meaning: 'số 10', phonetic: '/ten/', level: 'A1', unit: 'Unit 8: My friends\' ages' },
                { word: 'eleven', meaning: 'số 11', phonetic: '/ɪˈlevn/', level: 'A1', unit: 'Unit 8: My friends\' ages' },
                { word: 'twelve', meaning: 'số 12', phonetic: '/twelv/', level: 'A1', unit: 'Unit 8: My friends\' ages' },
                { word: 'boy', meaning: 'cậu bé nam', phonetic: '/bɔɪ/', level: 'A1', unit: 'Unit 8: My friends\' ages' },
                { word: 'girl', meaning: 'cô bé nữ', phonetic: '/ɡɜːl/', level: 'A1', unit: 'Unit 8: My friends\' ages' },

                // Unit 9: Our colours
                { word: 'colour', meaning: 'màu sắc', phonetic: '/ˈkʌlər/', level: 'A1', unit: 'Unit 9: Our colours' },
                { word: 'color', meaning: 'màu sắc rực rỡ', phonetic: '/ˈkʌlər/', level: 'A1', unit: 'Unit 9: Our colours' },
                { word: 'red', meaning: 'màu đỏ tươi', phonetic: '/red/', level: 'A1', unit: 'Unit 9: Our colours' },
                { word: 'blue', meaning: 'màu xanh da trời', phonetic: '/bluː/', level: 'A1', unit: 'Unit 9: Our colours' },
                { word: 'yellow', meaning: 'màu vàng óng', phonetic: '/ˈjeləʊ/', level: 'A1', unit: 'Unit 9: Our colours' },
                { word: 'green', meaning: 'màu xanh lá cây', phonetic: '/ɡriːn/', level: 'A1', unit: 'Unit 9: Our colours' },
                { word: 'orange', meaning: 'màu cam quả quýt', phonetic: '/ˈɒrɪndʒ/', level: 'A1', unit: 'Unit 9: Our colours' },
                { word: 'pink', meaning: 'màu hồng dễ thương', phonetic: '/pɪŋk/', level: 'A1', unit: 'Unit 9: Our colours' },
                { word: 'brown', meaning: 'màu nâu đất', phonetic: '/braʊn/', level: 'A1', unit: 'Unit 9: Our colours' },
                { word: 'black', meaning: 'màu đen huyền', phonetic: '/blæk/', level: 'A1', unit: 'Unit 9: Our colours' },
                { word: 'white', meaning: 'màu trắng tinh', phonetic: '/waɪt/', level: 'A1', unit: 'Unit 9: Our colours' },
                { word: 'purple', meaning: 'màu tím thuỷ chung', phonetic: '/ˈpɜːpl/', level: 'A1', unit: 'Unit 9: Our colours' },
                { word: 'grey', meaning: 'màu xám tro', phonetic: '/ɡreɪ/', level: 'A1', unit: 'Unit 9: Our colours' },

                // Unit 10: Break time activities
                { word: 'break time', meaning: 'giờ ra chơi giải lao', phonetic: '/ˈbreɪk taɪm/', level: 'A1', unit: 'Unit 10: Break time activities' },
                { word: 'football', meaning: 'môn bóng đá', phonetic: '/ˈfʊtbɔːl/', level: 'A1', unit: 'Unit 10: Break time activities' },
                { word: 'badminton', meaning: 'môn cầu lông', phonetic: '/ˈbædmɪntən/', level: 'A1', unit: 'Unit 10: Break time activities' },
                { word: 'basketball', meaning: 'môn bóng rổ', phonetic: '/ˈbɑːskɪtbɔːl/', level: 'A1', unit: 'Unit 10: Break time activities' },
                { word: 'chess', meaning: 'môn cờ vua trí tuệ', phonetic: '/tʃes/', level: 'A1', unit: 'Unit 10: Break time activities' },
                { word: 'volleyball', meaning: 'môn bóng chuyền', phonetic: '/ˈvɒlibɔːl/', level: 'A1', unit: 'Unit 10: Break time activities' },
                { word: 'table tennis', meaning: 'môn bóng bàn', phonetic: '/ˈteɪbl ˈtenɪs/', level: 'A1', unit: 'Unit 10: Break time activities' },
                { word: 'skipping', meaning: 'trò chơi nhảy dây', phonetic: '/ˈskɪpɪŋ/', level: 'A1', unit: 'Unit 10: Break time activities' },
                { word: 'hide-and-seek', meaning: 'trò chơi trốn tìm', phonetic: '/ˌhaɪd n ˈsiːk/', level: 'A1', unit: 'Unit 10: Break time activities' },
                { word: 'chat', meaning: 'trò chuyện tâm sự', phonetic: '/tʃæt/', level: 'A1', unit: 'Unit 10: Break time activities' },
                { word: 'together', meaning: 'cùng nhau, sum vầy', phonetic: '/təˈɡeðər/', level: 'A1', unit: 'Unit 10: Break time activities' },
                { word: 'play', meaning: 'chơi đùa thi đấu', phonetic: '/pleɪ/', level: 'A1', unit: 'Unit 10: Break time activities' },
                { word: 'game', meaning: 'trò chơi giải trí', phonetic: '/ɡeɪm/', level: 'A1', unit: 'Unit 10: Break time activities' }
            ]
        },

        // =====================================================================
        // TIẾNG ANH 3 — GLOBAL SUCCESS (TẬP 2)
        // =====================================================================
        'sgk_lop_3_global_success_tap_2': {
            id: 'sgk_lop_3_global_success_tap_2',
            title: 'Sách Giáo Khoa Tiếng Anh 3 — Global Success (Tập 2)',
            shortTitle: 'Tiếng Anh 3 - Tập 2 (Global Success)',
            grade: 3,
            series: 'Global Success',
            volume: 2,
            level: 'A1',
            badge: 'Bộ Giáo Dục & Đào Tạo',
            description: 'Chương trình chuẩn Unit 11 đến Unit 20 của Bộ GD&ĐT & Pearson.',
            aliases: [
                'sgk-tieng-anh-3-global-success-tap-2',
                'tieng-anh-3-global-success-tap-2',
                'tieng-anh-3-global-success-tap2',
                'tieng anh 3 tap 2 global success',
                'tieng anh 3 global success tap 2',
                'sgk tieng anh 3 tap 2',
                'tiếng anh 3 tập 2 global success',
                'sách tiếng anh 3 tập 2',
                'tieng anh 3 tap 2'
            ],
            units: [
                'Unit 11: My family',
                'Unit 12: My house',
                'Unit 13: My room',
                'Unit 14: My bedroom',
                'Unit 15: At the dining table',
                'Unit 16: My pets',
                'Unit 17: Our toys',
                'Unit 18: Playing sports',
                'Unit 19: Outdoor activities',
                'Unit 20: At the zoo'
            ],
            words: [
                // Unit 11: My family
                { word: 'family', meaning: 'gia đình yêu thương', phonetic: '/ˈfæməli/', level: 'A1', unit: 'Unit 11: My family' },
                { word: 'father', meaning: 'bố, người cha', phonetic: '/ˈfɑːðər/', level: 'A1', unit: 'Unit 11: My family' },
                { word: 'mother', meaning: 'mẹ, người má', phonetic: '/ˈmʌðər/', level: 'A1', unit: 'Unit 11: My family' },
                { word: 'brother', meaning: 'anh em trai', phonetic: '/ˈbrʌðər/', level: 'A1', unit: 'Unit 11: My family' },
                { word: 'sister', meaning: 'chị em gái', phonetic: '/ˈsɪstər/', level: 'A1', unit: 'Unit 11: My family' },
                { word: 'grandfather', meaning: 'ông nội, ông ngoại', phonetic: '/ˈɡrænfɑːðər/', level: 'A1', unit: 'Unit 11: My family' },
                { word: 'grandmother', meaning: 'bà nội, bà ngoại', phonetic: '/ˈɡrænmʌðər/', level: 'A1', unit: 'Unit 11: My family' },
                { word: 'parents', meaning: 'bố mẹ, cha mẹ', phonetic: '/ˈpeərənts/', level: 'A1', unit: 'Unit 11: My family' },
                { word: 'baby', meaning: 'em bé nhỏ', phonetic: '/ˈbeɪbi/', level: 'A1', unit: 'Unit 11: My family' },
                { word: 'photo', meaning: 'bức ảnh kỉ niệm', phonetic: '/ˈfəʊtəʊ/', level: 'A1', unit: 'Unit 11: My family' },
                { word: 'young', meaning: 'trẻ trung', phonetic: '/jʌŋ/', level: 'A1', unit: 'Unit 11: My family' },

                // Unit 12: My house
                { word: 'house', meaning: 'ngôi nhà ấm cúng', phonetic: '/haʊs/', level: 'A1', unit: 'Unit 12: My house' },
                { word: 'living room', meaning: 'phòng khách', phonetic: '/ˈlɪvɪŋ ruːm/', level: 'A1', unit: 'Unit 12: My house' },
                { word: 'bedroom', meaning: 'phòng ngủ', phonetic: '/ˈbedruːm/', level: 'A1', unit: 'Unit 12: My house' },
                { word: 'kitchen', meaning: 'nhà bếp nấu ăn', phonetic: '/ˈkɪtʃɪn/', level: 'A1', unit: 'Unit 12: My house' },
                { word: 'bathroom', meaning: 'phòng tắm vệ sinh', phonetic: '/ˈbɑːθruːm/', level: 'A1', unit: 'Unit 12: My house' },
                { word: 'garden', meaning: 'khu vườn hoa quả', phonetic: '/ˈɡɑːdn/', level: 'A1', unit: 'Unit 12: My house' },
                { word: 'yard', meaning: 'khoảng sân trước nhà', phonetic: '/jɑːd/', level: 'A1', unit: 'Unit 12: My house' },
                { word: 'gate', meaning: 'cổng vào nhà', phonetic: '/ɡeɪt/', level: 'A1', unit: 'Unit 12: My house' },
                { word: 'door', meaning: 'cửa ra vào', phonetic: '/dɔːr/', level: 'A1', unit: 'Unit 12: My house' },
                { word: 'window', meaning: 'cửa sổ thoáng mát', phonetic: '/ˈwɪndəʊ/', level: 'A1', unit: 'Unit 12: My house' },
                { word: 'tree', meaning: 'cây xanh bóng mát', phonetic: '/triː/', level: 'A1', unit: 'Unit 12: My house' },

                // Unit 13: My room
                { word: 'room', meaning: 'căn phòng', phonetic: '/ruːm/', level: 'A1', unit: 'Unit 13: My room' },
                { word: 'bed', meaning: 'chiếc giường ngủ', phonetic: '/bed/', level: 'A1', unit: 'Unit 13: My room' },
                { word: 'chair', meaning: 'chiếc ghế ngồi', phonetic: '/tʃeər/', level: 'A1', unit: 'Unit 13: My room' },
                { word: 'table', meaning: 'chiếc bàn lớn', phonetic: '/ˈteɪbl/', level: 'A1', unit: 'Unit 13: My room' },
                { word: 'wardrobe', meaning: 'tủ quần áo', phonetic: '/ˈwɔːdrəʊb/', level: 'A1', unit: 'Unit 13: My room' },
                { word: 'lamp', meaning: 'đèn bàn học', phonetic: '/læmp/', level: 'A1', unit: 'Unit 13: My room' },
                { word: 'fan', meaning: 'quạt điện mát', phonetic: '/fæn/', level: 'A1', unit: 'Unit 13: My room' },
                { word: 'near', meaning: 'ở gần sát bên', phonetic: '/nɪər/', level: 'A1', unit: 'Unit 13: My room' },
                { word: 'here', meaning: 'ở đây, chỗ này', phonetic: '/hɪər/', level: 'A1', unit: 'Unit 13: My room' },
                { word: 'there', meaning: 'ở đó, đằng kia', phonetic: '/ðeər/', level: 'A1', unit: 'Unit 13: My room' },

                // Unit 14: My bedroom
                { word: 'picture', meaning: 'bức tranh treo tường', phonetic: '/ˈpɪktʃər/', level: 'A1', unit: 'Unit 14: My bedroom' },
                { word: 'poster', meaning: 'tấm áp phích poster', phonetic: '/ˈpəʊstər/', level: 'A1', unit: 'Unit 14: My bedroom' },
                { word: 'mirror', meaning: 'tấm gương soi', phonetic: '/ˈmɪrər/', level: 'A1', unit: 'Unit 14: My bedroom' },
                { word: 'ball', meaning: 'quả bóng tròn', phonetic: '/bɔːl/', level: 'A1', unit: 'Unit 14: My bedroom' },
                { word: 'teddy bear', meaning: 'chú gấu bông', phonetic: '/ˈtedi beər/', level: 'A1', unit: 'Unit 14: My bedroom' },
                { word: 'coat', meaning: 'áo khoác giữ ấm', phonetic: '/kəʊt/', level: 'A1', unit: 'Unit 14: My bedroom' },
                { word: 'clock', meaning: 'đồng hồ treo tường', phonetic: '/klɒk/', level: 'A1', unit: 'Unit 14: My bedroom' },
                { word: 'wall', meaning: 'bức tường phòng', phonetic: '/wɔːl/', level: 'A1', unit: 'Unit 14: My bedroom' },
                { word: 'under', meaning: 'ở phía dưới', phonetic: '/ˈʌndər/', level: 'A1', unit: 'Unit 14: My bedroom' },
                { word: 'on', meaning: 'ở trên bề mặt', phonetic: '/ɒn/', level: 'A1', unit: 'Unit 14: My bedroom' },
                { word: 'behind', meaning: 'ở phía sau', phonetic: '/bɪˈhaɪnd/', level: 'A1', unit: 'Unit 14: My bedroom' },

                // Unit 15: At the dining table
                { word: 'food', meaning: 'thức ăn đồ ăn', phonetic: '/fuːd/', level: 'A1', unit: 'Unit 15: At the dining table' },
                { word: 'bread', meaning: 'ổ bánh mì', phonetic: '/bred/', level: 'A1', unit: 'Unit 15: At the dining table' },
                { word: 'rice', meaning: 'hạt gạo, cơm trắng', phonetic: '/raɪs/', level: 'A1', unit: 'Unit 15: At the dining table' },
                { word: 'fish', meaning: 'con cá biển', phonetic: '/fɪʃ/', level: 'A1', unit: 'Unit 15: At the dining table' },
                { word: 'meat', meaning: 'miếng thịt tươi', phonetic: '/miːt/', level: 'A1', unit: 'Unit 15: At the dining table' },
                { word: 'chicken', meaning: 'thịt gà rán luộc', phonetic: '/ˈtʃɪkɪn/', level: 'A1', unit: 'Unit 15: At the dining table' },
                { word: 'egg', meaning: 'quả trứng gà', phonetic: '/eɡ/', level: 'A1', unit: 'Unit 15: At the dining table' },
                { word: 'milk', meaning: 'sữa tươi bổ dưỡng', phonetic: '/mɪlk/', level: 'A1', unit: 'Unit 15: At the dining table' },
                { word: 'water', meaning: 'nước uống tinh khiết', phonetic: '/ˈwɔːtər/', level: 'A1', unit: 'Unit 15: At the dining table' },
                { word: 'juice', meaning: 'nước ép trái cây', phonetic: '/dʒuːs/', level: 'A1', unit: 'Unit 15: At the dining table' },
                { word: 'drink', meaning: 'uống đồ nước', phonetic: '/drɪŋk/', level: 'A1', unit: 'Unit 15: At the dining table' },
                { word: 'eat', meaning: 'ăn uống ngon miệng', phonetic: '/iːt/', level: 'A1', unit: 'Unit 15: At the dining table' },
                { word: 'hungry', meaning: 'đói bụng', phonetic: '/ˈhʌŋɡri/', level: 'A1', unit: 'Unit 15: At the dining table' },
                { word: 'thirsty', meaning: 'khát nước', phonetic: '/ˈθɜːsti/', level: 'A1', unit: 'Unit 15: At the dining table' },

                // Unit 16: My pets
                { word: 'pet', meaning: 'thú cưng nuôi trong nhà', phonetic: '/pet/', level: 'A1', unit: 'Unit 16: My pets' },
                { word: 'pets', meaning: 'các loài thú cưng', phonetic: '/pets/', level: 'A1', unit: 'Unit 16: My pets' },
                { word: 'dog', meaning: 'chú chó trung thành', phonetic: '/dɒɡ/', level: 'A1', unit: 'Unit 16: My pets' },
                { word: 'cat', meaning: 'chú mèo con đáng yêu', phonetic: '/kæt/', level: 'A1', unit: 'Unit 16: My pets' },
                { word: 'bird', meaning: 'chú chim hót líu lo', phonetic: '/bɜːd/', level: 'A1', unit: 'Unit 16: My pets' },
                { word: 'rabbit', meaning: 'chú thỏ trắng', phonetic: '/ˈræbɪt/', level: 'A1', unit: 'Unit 16: My pets' },
                { word: 'goldfish', meaning: 'chú cá vàng óng', phonetic: '/ˈɡəʊldfɪʃ/', level: 'A1', unit: 'Unit 16: My pets' },
                { word: 'parrot', meaning: 'chú vẹt biết nói', phonetic: '/ˈpærət/', level: 'A1', unit: 'Unit 16: My pets' },
                { word: 'cute', meaning: 'dễ thương kháu khỉnh', phonetic: '/kjuːt/', level: 'A1', unit: 'Unit 16: My pets' },
                { word: 'cage', meaning: 'chiếc lồng nhốt chim', phonetic: '/keɪdʒ/', level: 'A1', unit: 'Unit 16: My pets' },
                { word: 'tank', meaning: 'bể nuôi cá cảnh', phonetic: '/tæŋk/', level: 'A1', unit: 'Unit 16: My pets' },

                // Unit 17: Our toys
                { word: 'toy', meaning: 'món đồ chơi trẻ em', phonetic: '/tɔɪ/', level: 'A1', unit: 'Unit 17: Our toys' },
                { word: 'toys', meaning: 'những món đồ chơi', phonetic: '/tɔɪz/', level: 'A1', unit: 'Unit 17: Our toys' },
                { word: 'doll', meaning: 'búp bê xinh xắn', phonetic: '/dɒl/', level: 'A1', unit: 'Unit 17: Our toys' },
                { word: 'car', meaning: 'xe ô tô đồ chơi', phonetic: '/kɑːr/', level: 'A1', unit: 'Unit 17: Our toys' },
                { word: 'truck', meaning: 'xe tải chở hàng', phonetic: '/trʌk/', level: 'A1', unit: 'Unit 17: Our toys' },
                { word: 'train', meaning: 'đoàn tàu hỏa dài', phonetic: '/treɪn/', level: 'A1', unit: 'Unit 17: Our toys' },
                { word: 'plane', meaning: 'máy bay đồ chơi', phonetic: '/pleɪn/', level: 'A1', unit: 'Unit 17: Our toys' },
                { word: 'ship', meaning: 'con tàu thủy lướt sóng', phonetic: '/ʃɪp/', level: 'A1', unit: 'Unit 17: Our toys' },
                { word: 'kite', meaning: 'con diều bay no gió', phonetic: '/kaɪt/', level: 'A1', unit: 'Unit 17: Our toys' },
                { word: 'robot', meaning: 'người máy rô-bốt', phonetic: '/ˈrəʊbɒt/', level: 'A1', unit: 'Unit 17: Our toys' },
                { word: 'yo-yo', meaning: 'con quay yo-yo', phonetic: '/ˈjəʊ jəʊ/', level: 'A1', unit: 'Unit 17: Our toys' },

                // Unit 18: Playing sports
                { word: 'sport', meaning: 'thể dục thể thao', phonetic: '/spɔːt/', level: 'A1', unit: 'Unit 18: Playing sports' },
                { word: 'sports', meaning: 'các môn thể thao', phonetic: '/spɔːts/', level: 'A1', unit: 'Unit 18: Playing sports' },
                { word: 'tennis', meaning: 'môn quần vợt', phonetic: '/ˈtenɪs/', level: 'A1', unit: 'Unit 18: Playing sports' },
                { word: 'swimming', meaning: 'hoạt động bơi lội', phonetic: '/ˈswɪmɪŋ/', level: 'A1', unit: 'Unit 18: Playing sports' },
                { word: 'running', meaning: 'hoạt động chạy bộ', phonetic: '/ˈrʌnɪŋ/', level: 'A1', unit: 'Unit 18: Playing sports' },
                { word: 'cycling', meaning: 'đạp xe đạp thể dục', phonetic: '/ˈsaɪklɪŋ/', level: 'A1', unit: 'Unit 18: Playing sports' },
                { word: 'match', meaning: 'trận đấu gay cấn', phonetic: '/mætʃ/', level: 'A1', unit: 'Unit 18: Playing sports' },
                { word: 'stadium', meaning: 'sân vận động lớn', phonetic: '/ˈsteɪdiəm/', level: 'A1', unit: 'Unit 18: Playing sports' },
                { word: 'park', meaning: 'công viên xanh', phonetic: '/pɑːk/', level: 'A1', unit: 'Unit 18: Playing sports' },

                // Unit 19: Outdoor activities
                { word: 'outdoor', meaning: 'ngoài trời mát mẻ', phonetic: '/ˌaʊtˈdɔːr/', level: 'A1', unit: 'Unit 19: Outdoor activities' },
                { word: 'activity', meaning: 'hoạt động vui chơi', phonetic: '/ækˈtɪvəti/', level: 'A1', unit: 'Unit 19: Outdoor activities' },
                { word: 'walking', meaning: 'đi bộ thong thả', phonetic: '/ˈwɔːkɪŋ/', level: 'A1', unit: 'Unit 19: Outdoor activities' },
                { word: 'skating', meaning: 'trượt băng patin', phonetic: '/ˈskeɪtɪŋ/', level: 'A1', unit: 'Unit 19: Outdoor activities' },
                { word: 'picnic', meaning: 'chuyến dã ngoại', phonetic: '/ˈpɪknɪk/', level: 'A1', unit: 'Unit 19: Outdoor activities' },
                { word: 'sunny', meaning: 'trời nắng ấm áp', phonetic: '/ˈsʌni/', level: 'A1', unit: 'Unit 19: Outdoor activities' },
                { word: 'rainy', meaning: 'trời mưa rơi', phonetic: '/ˈreɪni/', level: 'A1', unit: 'Unit 19: Outdoor activities' },
                { word: 'cloudy', meaning: 'trời nhiều mây', phonetic: '/ˈklaʊdi/', level: 'A1', unit: 'Unit 19: Outdoor activities' },
                { word: 'windy', meaning: 'trời lộng gió', phonetic: '/ˈwɪndi/', level: 'A1', unit: 'Unit 19: Outdoor activities' },
                { word: 'weekend', meaning: 'ngày cuối tuần', phonetic: '/ˌwiːkˈend/', level: 'A1', unit: 'Unit 19: Outdoor activities' },

                // Unit 20: At the zoo
                { word: 'zoo', meaning: 'vườn bách thú', phonetic: '/zuː/', level: 'A1', unit: 'Unit 20: At the zoo' },
                { word: 'animal', meaning: 'con vật động vật', phonetic: '/ˈænɪml/', level: 'A1', unit: 'Unit 20: At the zoo' },
                { word: 'monkey', meaning: 'chú khỉ tinh nghịch', phonetic: '/ˈmʌŋki/', level: 'A1', unit: 'Unit 20: At the zoo' },
                { word: 'tiger', meaning: 'chú hổ dũng mãnh', phonetic: '/ˈtaɪɡər/', level: 'A1', unit: 'Unit 20: At the zoo' },
                { word: 'lion', meaning: 'chú sư tử bờm rậm', phonetic: '/ˈlaɪən/', level: 'A1', unit: 'Unit 20: At the zoo' },
                { word: 'elephant', meaning: 'chú voi to lớn', phonetic: '/ˈelɪfənt/', level: 'A1', unit: 'Unit 20: At the zoo' },
                { word: 'bear', meaning: 'chú gấu béo', phonetic: '/beər/', level: 'A1', unit: 'Unit 20: At the zoo' },
                { word: 'zebra', meaning: 'chú ngựa vằn sọc trắng', phonetic: '/ˈzebrə/', level: 'A1', unit: 'Unit 20: At the zoo' },
                { word: 'giraffe', meaning: 'chú hươu cao cổ', phonetic: '/dʒəˈrɑːf/', level: 'A1', unit: 'Unit 20: At the zoo' },
                { word: 'kangaroo', meaning: 'chú chuột túi bật nhảy', phonetic: '/ˌkæŋɡəˈruː/', level: 'A1', unit: 'Unit 20: At the zoo' },
                { word: 'crocodile', meaning: 'con cá sấu hung dữ', phonetic: '/ˈkrɒkədaɪl/', level: 'A1', unit: 'Unit 20: At the zoo' },
                { word: 'peacock', meaning: 'chú công xòe đuôi', phonetic: '/ˈpiːkɒk/', level: 'A1', unit: 'Unit 20: At the zoo' },
                { word: 'beautiful', meaning: 'xinh đẹp kiều diễm', phonetic: '/ˈbjuːtɪfl/', level: 'A1', unit: 'Unit 20: At the zoo' },
                { word: 'scary', meaning: 'đáng sợ hãi', phonetic: '/ˈskeəri/', level: 'A1', unit: 'Unit 20: At the zoo' },
                { word: 'jump', meaning: 'bật nhảy cao', phonetic: '/dʒʌmp/', level: 'A1', unit: 'Unit 20: At the zoo' }
            ]
        },

        // =====================================================================
        // TIẾNG ANH 1 (GLOBAL SUCCESS / BỘ GD&ĐT)
        // =====================================================================
        'sgk_lop_1_global_success': {
            id: 'sgk_lop_1_global_success',
            title: 'Sách Giáo Khoa Tiếng Anh 1 — Global Success',
            shortTitle: 'Tiếng Anh 1 (Global Success)',
            grade: 1,
            series: 'Global Success',
            level: 'A1',
            badge: 'Lớp 1 (Sơ cấp)',
            aliases: ['tieng anh 1', 'sgk tieng anh 1', 'lop 1', 'grade 1'],
            units: ['Unit 1: In the school playground', 'Unit 2: In the dining room', 'Unit 3: At the street market', 'Unit 4: In the bedroom', 'Unit 5: At the fish and chip shop', 'Unit 6: In the classroom'],
            words: [
                { word: 'ball', meaning: 'quả bóng', phonetic: '/bɔːl/', level: 'A1' },
                { word: 'book', meaning: 'quyển sách', phonetic: '/bʊk/', level: 'A1' },
                { word: 'bike', meaning: 'chiếc xe đạp', phonetic: '/baɪk/', level: 'A1' },
                { word: 'boy', meaning: 'cậu bé', phonetic: '/bɔɪ/', level: 'A1' },
                { word: 'cat', meaning: 'con mèo', phonetic: '/kæt/', level: 'A1' },
                { word: 'car', meaning: 'xe hơi', phonetic: '/kɑːr/', level: 'A1' },
                { word: 'cake', meaning: 'chiếc bánh', phonetic: '/keɪk/', level: 'A1' },
                { word: 'cup', meaning: 'cái chén, tách', phonetic: '/kʌp/', level: 'A1' },
                { word: 'duck', meaning: 'con vịt', phonetic: '/dʌk/', level: 'A1' },
                { word: 'dog', meaning: 'chú cún', phonetic: '/dɒɡ/', level: 'A1' },
                { word: 'door', meaning: 'cánh cửa', phonetic: '/dɔːr/', level: 'A1' },
                { word: 'desk', meaning: 'bàn học', phonetic: '/desk/', level: 'A1' },
                { word: 'apple', meaning: 'quả táo', phonetic: '/ˈæpl/', level: 'A1' },
                { word: 'hat', meaning: 'cái mũ nón', phonetic: '/hæt/', level: 'A1' },
                { word: 'hand', meaning: 'bàn tay', phonetic: '/hænd/', level: 'A1' },
                { word: 'eye', meaning: 'đôi mắt', phonetic: '/aɪ/', level: 'A1' },
                { word: 'nose', meaning: 'chiếc mũi', phonetic: '/nəʊz/', level: 'A1' },
                { word: 'one', meaning: 'số một', phonetic: '/wʌn/', level: 'A1' },
                { word: 'two', meaning: 'số hai', phonetic: '/tuː/', level: 'A1' },
                { word: 'three', meaning: 'số ba', phonetic: '/θriː/', level: 'A1' },
                { word: 'four', meaning: 'số bốn', phonetic: '/fɔːr/', level: 'A1' },
                { word: 'five', meaning: 'số năm', phonetic: '/faɪv/', level: 'A1' }
            ]
        },

        // =====================================================================
        // TIẾNG ANH 2 (GLOBAL SUCCESS / BỘ GD&ĐT)
        // =====================================================================
        'sgk_lop_2_global_success': {
            id: 'sgk_lop_2_global_success',
            title: 'Sách Giáo Khoa Tiếng Anh 2 — Global Success',
            shortTitle: 'Tiếng Anh 2 (Global Success)',
            grade: 2,
            series: 'Global Success',
            level: 'A1',
            badge: 'Lớp 2 (Sơ cấp)',
            aliases: ['tieng anh 2', 'sgk tieng anh 2', 'lop 2', 'grade 2'],
            units: ['Unit 1: At my birthday party', 'Unit 2: In the backyard', 'Unit 3: At the seaside', 'Unit 4: In the countryside'],
            words: [
                { word: 'pizza', meaning: 'bánh pizza', phonetic: '/ˈpiːtsə/', level: 'A1' },
                { word: 'pasta', meaning: 'mì ống Ý', phonetic: '/ˈpæstə/', level: 'A1' },
                { word: 'popcorn', meaning: 'bắp rang bơ', phonetic: '/ˈpɒpkɔːn/', level: 'A1' },
                { word: 'kite', meaning: 'con diều giấy', phonetic: '/kaɪt/', level: 'A1' },
                { word: 'bike', meaning: 'xe đạp', phonetic: '/baɪk/', level: 'A1' },
                { word: 'kitten', meaning: 'mèo con', phonetic: '/ˈkɪtn/', level: 'A1' },
                { word: 'sun', meaning: 'mặt trời', phonetic: '/sʌn/', level: 'A1' },
                { word: 'sea', meaning: 'biển cả', phonetic: '/siː/', level: 'A1' },
                { word: 'sand', meaning: 'bờ cát vàng', phonetic: '/sænd/', level: 'A1' },
                { word: 'sail', meaning: 'cánh buồm', phonetic: '/seɪl/', level: 'A1' },
                { word: 'rainbow', meaning: 'cầu vồng', phonetic: '/ˈreɪnbəʊ/', level: 'A1' },
                { word: 'river', meaning: 'dòng sông', phonetic: '/ˈrɪvər/', level: 'A1' },
                { word: 'road', meaning: 'con đường', phonetic: '/rəʊd/', level: 'A1' },
                { word: 'six', meaning: 'số sáu', phonetic: '/sɪks/', level: 'A1' },
                { word: 'seven', meaning: 'số bảy', phonetic: '/ˈsevn/', level: 'A1' },
                { word: 'eight', meaning: 'số tám', phonetic: '/eɪt/', level: 'A1' },
                { word: 'nine', meaning: 'số chín', phonetic: '/naɪn/', level: 'A1' },
                { word: 'ten', meaning: 'số mười', phonetic: '/ten/', level: 'A1' }
            ]
        },

        // =====================================================================
        // TIẾNG ANH 4 (GLOBAL SUCCESS / BỘ GD&ĐT)
        // =====================================================================
        'sgk_lop_4_global_success': {
            id: 'sgk_lop_4_global_success',
            title: 'Sách Giáo Khoa Tiếng Anh 4 — Global Success',
            shortTitle: 'Tiếng Anh 4 (Global Success)',
            grade: 4,
            series: 'Global Success',
            level: 'A1',
            badge: 'Lớp 4 (Tiểu học)',
            aliases: ['tieng anh 4', 'sgk tieng anh 4', 'lop 4', 'grade 4'],
            units: ['Unit 1: My friends', 'Unit 2: Time and daily routines', 'Unit 3: My week', 'Unit 4: My birthday party', 'Unit 5: Things we can do'],
            words: [
                { word: 'Australia', meaning: 'nước Úc', phonetic: '/ɒˈstreɪliə/', level: 'A1' },
                { word: 'America', meaning: 'nước Mỹ', phonetic: '/əˈmerɪkə/', level: 'A1' },
                { word: 'England', meaning: 'nước Anh', phonetic: '/ˈɪŋɡlənd/', level: 'A1' },
                { word: 'Japan', meaning: 'nước Nhật Bản', phonetic: '/dʒəˈpæn/', level: 'A1' },
                { word: 'Malaysia', meaning: 'nước Ma-lai-xi-a', phonetic: '/məˈleɪʒə/', level: 'A1' },
                { word: 'Viet Nam', meaning: 'nước Việt Nam', phonetic: '/ˌvjet ˈnæm/', level: 'A1' },
                { word: 'morning', meaning: 'buổi sáng', phonetic: '/ˈmɔːnɪŋ/', level: 'A1' },
                { word: 'afternoon', meaning: 'buổi chiều', phonetic: '/ˌɑːftəˈnuːn/', level: 'A1' },
                { word: 'evening', meaning: 'buổi tối', phonetic: '/ˈiːvnɪŋ/', level: 'A1' },
                { word: 'Monday', meaning: 'thứ Hai', phonetic: '/ˈmʌndeɪ/', level: 'A1' },
                { word: 'Tuesday', meaning: 'thứ Ba', phonetic: '/ˈtjuːzdeɪ/', level: 'A1' },
                { word: 'Wednesday', meaning: 'thứ Tư', phonetic: '/ˈwenzdeɪ/', level: 'A1' },
                { word: 'Thursday', meaning: 'thứ Năm', phonetic: '/ˈθɜːzdeɪ/', level: 'A1' },
                { word: 'Friday', meaning: 'thứ Sáu', phonetic: '/ˈfraɪdeɪ/', level: 'A1' },
                { word: 'Saturday', meaning: 'thứ Bảy', phonetic: '/ˈsætədeɪ/', level: 'A1' },
                { word: 'Sunday', meaning: 'Chủ Nhật', phonetic: '/ˈsʌndeɪ/', level: 'A1' },
                { word: 'January', meaning: 'tháng Một', phonetic: '/ˈdʒænjuəri/', level: 'A1' },
                { word: 'February', meaning: 'tháng Hai', phonetic: '/ˈfebruəri/', level: 'A1' },
                { word: 'March', meaning: 'tháng Ba', phonetic: '/mɑːtʃ/', level: 'A1' },
                { word: 'April', meaning: 'tháng Tư', phonetic: '/ˈeɪprəl/', level: 'A1' },
                { word: 'May', meaning: 'tháng Năm', phonetic: '/meɪ/', level: 'A1' },
                { word: 'June', meaning: 'tháng Sáu', phonetic: '/dʒuːn/', level: 'A1' },
                { word: 'doctor', meaning: 'bác sĩ khám bệnh', phonetic: '/ˈdɒktər/', level: 'A1' },
                { word: 'nurse', meaning: 'y tá chăm sóc', phonetic: '/nɜːs/', level: 'A1' },
                { word: 'farmer', meaning: 'bác nông dân', phonetic: '/ˈfɑːmər/', level: 'A1' },
                { word: 'driver', meaning: 'bác tài xế', phonetic: '/ˈdraɪvər/', level: 'A1' },
                { word: 'factory', meaning: 'nhà máy công xưởng', phonetic: '/ˈfæktri/', level: 'A1' },
                { word: 'hospital', meaning: 'bệnh viện cứu chữa', phonetic: '/ˈhɒspɪtl/', level: 'A1' }
            ]
        },

        // =====================================================================
        // TIẾNG ANH 5 (GLOBAL SUCCESS / BỘ GD&ĐT)
        // =====================================================================
        'sgk_lop_5_global_success': {
            id: 'sgk_lop_5_global_success',
            title: 'Sách Giáo Khoa Tiếng Anh 5 — Global Success',
            shortTitle: 'Tiếng Anh 5 (Global Success)',
            grade: 5,
            series: 'Global Success',
            level: 'A1',
            badge: 'Lớp 5 (Tiểu học)',
            aliases: ['tieng anh 5', 'sgk tieng anh 5', 'lop 5', 'grade 5'],
            units: ['Unit 1: All about me', 'Unit 2: Our homes', 'Unit 3: My foreign friends', 'Unit 4: Our free-time activities'],
            words: [
                { word: 'address', meaning: 'địa chỉ nhà ở', phonetic: '/əˈdres/', level: 'A1' },
                { word: 'street', meaning: 'con đường phố xá', phonetic: '/striːt/', level: 'A1' },
                { word: 'avenue', meaning: 'đại lộ thênh thang', phonetic: '/ˈævənjuː/', level: 'A1' },
                { word: 'village', meaning: 'ngôi làng quê', phonetic: '/ˈvɪlɪdʒ/', level: 'A1' },
                { word: 'tower', meaning: 'tòa tháp cao tầng', phonetic: '/ˈtaʊər/', level: 'A1' },
                { word: 'countryside', meaning: 'vùng nông thôn yên bình', phonetic: '/ˈkʌntrisaɪd/', level: 'A1' },
                { word: 'always', meaning: 'luôn luôn', phonetic: '/ˈɔːlweɪz/', level: 'A1' },
                { word: 'usually', meaning: 'thường xuyên', phonetic: '/ˈjuːʒuəli/', level: 'A1' },
                { word: 'often', meaning: 'thường hay', phonetic: '/ˈɒfn/', level: 'A1' },
                { word: 'sometimes', meaning: 'thỉnh thoảng đôi khi', phonetic: '/ˈsʌmtaɪmz/', level: 'A1' },
                { word: 'never', meaning: 'không bao giờ', phonetic: '/ˈnevər/', level: 'A1' },
                { word: 'holiday', meaning: 'kỳ nghỉ lễ dài', phonetic: '/ˈhɒlədeɪ/', level: 'A1' },
                { word: 'island', meaning: 'hòn đảo biển', phonetic: '/ˈaɪlənd/', level: 'A1' },
                { word: 'ancient', meaning: 'cổ kính rêu phong', phonetic: '/ˈeɪnʃənt/', level: 'A1' },
                { word: 'headache', meaning: 'cơn đau đầu', phonetic: '/ˈhedeɪk/', level: 'A1' },
                { word: 'toothache', meaning: 'cơn đau răng', phonetic: '/ˈtuːθeɪk/', level: 'A1' },
                { word: 'fever', meaning: 'cơn sốt cao', phonetic: '/ˈfiːvər/', level: 'A1' },
                { word: 'cough', meaning: 'cơn ho khan', phonetic: '/kɒf/', level: 'A1' },
                { word: 'dentist', meaning: 'bác sĩ nha khoa', phonetic: '/ˈdentɪst/', level: 'A1' }
            ]
        },

        // =====================================================================
        // TIẾNG ANH 6 (GLOBAL SUCCESS / BỘ GD&ĐT)
        // =====================================================================
        'sgk_lop_6_global_success': {
            id: 'sgk_lop_6_global_success',
            title: 'Sách Giáo Khoa Tiếng Anh 6 — Global Success',
            shortTitle: 'Tiếng Anh 6 (Global Success)',
            grade: 6,
            series: 'Global Success',
            level: 'A2',
            badge: 'Lớp 6 (THCS - A2)',
            aliases: ['tieng anh 6', 'sgk tieng anh 6', 'lop 6', 'grade 6'],
            units: ['Unit 1: My new school', 'Unit 2: My home', 'Unit 3: My friends', 'Unit 4: My neighbourhood', 'Unit 5: Natural wonders of Viet Nam'],
            words: [
                { word: 'compass', meaning: 'cái com-pa vẽ hình', phonetic: '/ˈkʌmpəs/', level: 'A2' },
                { word: 'calculator', meaning: 'máy tính bỏ túi', phonetic: '/ˈkælkjuleɪtər/', level: 'A2' },
                { word: 'uniform', meaning: 'bộ đồng phục học sinh', phonetic: '/ˈjuːnɪfɔːm/', level: 'A2' },
                { word: 'boarding school', meaning: 'trường học nội trú', phonetic: '/ˈbɔːdɪŋ skuːl/', level: 'A2' },
                { word: 'creative', meaning: 'sáng tạo độc đáo', phonetic: '/kriˈeɪtɪv/', level: 'A2' },
                { word: 'confident', meaning: 'tự tin vững vàng', phonetic: '/ˈkɒnfɪdənt/', level: 'A2' },
                { word: 'patient', meaning: 'kiên nhẫn nhẫn nại', phonetic: '/ˈpeɪʃnt/', level: 'A2' },
                { word: 'reliable', meaning: 'đáng tin cậy', phonetic: '/rɪˈlaɪəbl/', level: 'A2' },
                { word: 'neighbourhood', meaning: 'khu phố lân cận', phonetic: '/ˈneɪbəhʊd/', level: 'A2' },
                { word: 'waterfall', meaning: 'thác nước hùng vĩ', phonetic: '/ˈwɔːtəfɔːl/', level: 'A2' },
                { word: 'desert', meaning: 'sa mạc hoang vắng', phonetic: '/ˈdezət/', level: 'A2' },
                { word: 'island', meaning: 'hòn đảo giữa biển', phonetic: '/ˈaɪlənd/', level: 'A2' },
                { word: 'television', meaning: 'vô tuyến truyền hình', phonetic: '/ˈtelɪvɪʒn/', level: 'A2' },
                { word: 'comedy', meaning: 'vở kịch hài hước', phonetic: '/ˈkɒmədi/', level: 'A2' },
                { word: 'champion', meaning: 'nhà vô địch giải đấu', phonetic: '/ˈtʃæmpiən/', level: 'A2' },
                { word: 'equipment', meaning: 'dụng cụ trang thiết bị', phonetic: '/ɪˈkwɪpmənt/', level: 'A2' }
            ]
        },

        // =====================================================================
        // TIẾNG ANH 7 (GLOBAL SUCCESS / BỘ GD&ĐT)
        // =====================================================================
        'sgk_lop_7_global_success': {
            id: 'sgk_lop_7_global_success',
            title: 'Sách Giáo Khoa Tiếng Anh 7 — Global Success',
            shortTitle: 'Tiếng Anh 7 (Global Success)',
            grade: 7,
            series: 'Global Success',
            level: 'A2',
            badge: 'Lớp 7 (THCS - A2)',
            aliases: ['tieng anh 7', 'sgk tieng anh 7', 'lop 7', 'grade 7'],
            units: ['Unit 1: Hobbies', 'Unit 2: Healthy living', 'Unit 3: Community service', 'Unit 4: Music and arts'],
            words: [
                { word: 'origami', meaning: 'nghệ thuật gấp giấy Nhật', phonetic: '/ˌɒrɪˈɡɑːmi/', level: 'A2' },
                { word: 'pottery', meaning: 'nghề làm gốm sứ', phonetic: '/ˈpɒtəri/', level: 'A2' },
                { word: 'sunburn', meaning: 'cháy nắng sạm da', phonetic: '/ˈsʌnbɜːn/', level: 'A2' },
                { word: 'allergy', meaning: 'chứng dị ứng', phonetic: '/ˈælədʒi/', level: 'A2' },
                { word: 'donate', meaning: 'quyên góp từ thiện', phonetic: '/dəʊˈneɪt/', level: 'A2' },
                { word: 'volunteer', meaning: 'tình nguyện viên', phonetic: '/ˌvɒlənˈtɪər/', level: 'A2' },
                { word: 'exhibition', meaning: 'cuộc triển lãm nghệ thuật', phonetic: '/ˌeksɪˈbɪʃn/', level: 'A2' },
                { word: 'composer', meaning: 'nhà soạn nhạc tài ba', phonetic: '/kəmˈpəʊzər/', level: 'A2' },
                { word: 'ingredient', meaning: 'nguyên liệu nấu ăn', phonetic: '/ɪnˈɡriːdiənt/', level: 'A2' },
                { word: 'pedestrian', meaning: 'người đi bộ qua đường', phonetic: '/pəˈdestriən/', level: 'A2' },
                { word: 'renewable', meaning: 'năng lượng tái tạo', phonetic: '/rɪˈnjuːəbl/', level: 'A2' }
            ]
        },

        // =====================================================================
        // TIẾNG ANH 8 (GLOBAL SUCCESS / BỘ GD&ĐT)
        // =====================================================================
        'sgk_lop_8_global_success': {
            id: 'sgk_lop_8_global_success',
            title: 'Sách Giáo Khoa Tiếng Anh 8 — Global Success',
            shortTitle: 'Tiếng Anh 8 (Global Success)',
            grade: 8,
            series: 'Global Success',
            level: 'B1',
            badge: 'Lớp 8 (THCS - B1)',
            aliases: ['tieng anh 8', 'sgk tieng anh 8', 'lop 8', 'grade 8'],
            units: ['Unit 1: Leisure time', 'Unit 2: Life in the countryside', 'Unit 3: Teenagers', 'Unit 4: Ethnic groups of Viet Nam'],
            words: [
                { word: 'harvest', meaning: 'mùa thu hoạch nông sản', phonetic: '/ˈhɑːvɪst/', level: 'B1' },
                { word: 'hospitable', meaning: 'hiếu khách nồng hậu', phonetic: '/hɒˈspɪtəbl/', level: 'B1' },
                { word: 'paddy field', meaning: 'cánh đồng lúa chín', phonetic: '/ˈpædi fiːld/', level: 'B1' },
                { word: 'peer pressure', meaning: 'áp lực bạn bè đồng trang lứa', phonetic: '/pɪər ˈpreʃər/', level: 'B1' },
                { word: 'heritage', meaning: 'di sản văn hóa quý báu', phonetic: '/ˈherɪtɪdʒ/', level: 'B1' },
                { word: 'communal house', meaning: 'nhà rông sinh hoạt chung', phonetic: '/ˈkɒmjənl haʊs/', level: 'B1' },
                { word: 'costume', meaning: 'trang phục truyền thống', phonetic: '/ˈkɒstjuːm/', level: 'B1' },
                { word: 'superstition', meaning: 'sự mê tín dị đoan', phonetic: '/ˌsuːpəˈstɪʃn/', level: 'B1' },
                { word: 'biodiversity', meaning: 'sự đa dạng sinh học', phonetic: '/ˌbaɪəʊdaɪˈvɜːsəti/', level: 'B1' },
                { word: 'disaster', meaning: 'thảm họa thiên tai', phonetic: '/dɪˈzɑːstər/', level: 'B1' }
            ]
        },

        // =====================================================================
        // TIẾNG ANH 9 (GLOBAL SUCCESS / BỘ GD&ĐT)
        // =====================================================================
        'sgk_lop_9_global_success': {
            id: 'sgk_lop_9_global_success',
            title: 'Sách Giáo Khoa Tiếng Anh 9 — Global Success',
            shortTitle: 'Tiếng Anh 9 (Global Success)',
            grade: 9,
            series: 'Global Success',
            level: 'B1',
            badge: 'Lớp 9 (Luyện thi vào 10 - B1)',
            aliases: ['tieng anh 9', 'sgk tieng anh 9', 'lop 9', 'grade 9'],
            units: ['Unit 1: Local community', 'Unit 2: City life', 'Unit 3: Healthy living for teens', 'Unit 4: Remembering the past'],
            words: [
                { word: 'artisan', meaning: 'nghệ nhân lành nghề', phonetic: '/ˌɑːtɪˈzæn/', level: 'B1' },
                { word: 'handicraft', meaning: 'sản phẩm thủ công mỹ nghệ', phonetic: '/ˈhændikrɑːft/', level: 'B1' },
                { word: 'lacquerware', meaning: 'đồ sơn mài truyền thống', phonetic: '/ˈlækəweər/', level: 'B1' },
                { word: 'cosmopolitan', meaning: 'thuộc về quốc tế phồn hoa', phonetic: '/ˌkɒzməˈpɒlɪtən/', level: 'B1' },
                { word: 'congested', meaning: 'ùn tắc giao thông nghiêm trọng', phonetic: '/kənˈdʒestɪd/', level: 'B1' },
                { word: 'counsellor', meaning: 'chuyên viên tư vấn tâm lý', phonetic: '/ˈkaʊnsələ/', level: 'B1' },
                { word: 'astounding', meaning: 'đáng kinh ngạc sửng sốt', phonetic: '/əˈstaʊndɪŋ/', level: 'B1' },
                { word: 'citadel', meaning: 'thành quách kiên cố cổ xưa', phonetic: '/ˈsɪtədəl/', level: 'B1' },
                { word: 'bilingual', meaning: 'người thông thạo song ngữ', phonetic: '/ˌbaɪˈlɪŋɡwəl/', level: 'B1' },
                { word: 'destination', meaning: 'điểm đến du lịch', phonetic: '/ˌdestɪˈneɪʃn/', level: 'B1' }
            ]
        },

        // =====================================================================
        // TIẾNG ANH 10 (GLOBAL SUCCESS / BỘ GD&ĐT - ĐỦ 10 UNITS)
        // =====================================================================
        'sgk_lop_10_global_success': {
            id: 'sgk_lop_10_global_success',
            title: 'Sách Giáo Khoa Tiếng Anh 10 — Global Success',
            shortTitle: 'Tiếng Anh 10 (Global Success)',
            grade: 10,
            series: 'Global Success',
            level: 'B1–B2',
            badge: 'Lớp 10 (THPT - Nền Tảng 10 Units)',
            description: 'Trọn bộ 10 Units Tiếng Anh 10 Global Success của Bộ GD&ĐT (Gia đình, Môi trường, Âm nhạc, Cộng đồng, Phát minh, Bình đẳng giới, Tổ chức quốc tế, Học tập số & Du lịch sinh thái).',
            aliases: ['tieng anh 10', 'sgk tieng anh 10', 'lop 10', 'grade 10'],
            units: [
                'Unit 1: Family life',
                'Unit 2: Humans and the environment',
                'Unit 3: Music',
                'Unit 4: For a better community',
                'Unit 5: Inventions',
                'Unit 6: Gender equality',
                'Unit 7: Viet Nam and international organisations',
                'Unit 8: New ways to learn',
                'Unit 9: Protecting the environment',
                'Unit 10: Ecotourism'
            ],
            words: [
                // Unit 1: Family life
                { word: 'breadwinner', meaning: 'trụ cột kinh tế gia đình', phonetic: '/ˈbredwɪnər/', level: 'B1', unit: 'Unit 1: Family life' },
                { word: 'homemaker', meaning: 'người nội trợ quán xuyến gia đình', phonetic: '/ˈhəʊmmeɪkər/', level: 'B1', unit: 'Unit 1: Family life' },
                { word: 'household chores', meaning: 'việc vặt trong gia đình', phonetic: '/ˈhaʊshəʊld tʃɔːrz/', level: 'B1', unit: 'Unit 1: Family life' },
                { word: 'heavy lifting', meaning: 'công việc khuân vác nặng nhọc', phonetic: '/ˌhevi ˈlɪftɪŋ/', level: 'B1', unit: 'Unit 1: Family life' },
                { word: 'gratitude', meaning: 'lòng biết ơn trân trọng', phonetic: '/ˈɡrætɪtjuːd/', level: 'B2', unit: 'Unit 1: Family life' },
                { word: 'strengthen', meaning: 'củng cố, thắt chặt (gắn kết)', phonetic: '/ˈstreŋθn/', level: 'B2', unit: 'Unit 1: Family life' },
                { word: 'responsibility', meaning: 'trách nhiệm, bổn phận', phonetic: '/rɪˌspɒnsəˈbɪləti/', level: 'B1', unit: 'Unit 1: Family life' },
                { word: 'character', meaning: 'tính cách, phẩm chất đạo đức', phonetic: '/ˈkærəktər/', level: 'B1', unit: 'Unit 1: Family life' },
                { word: 'supportive', meaning: 'luôn ủng hộ, khích lệ', phonetic: '/səˈpɔːtɪv/', level: 'B2', unit: 'Unit 1: Family life' },
                { word: 'bond', meaning: 'mối liên kết tình cảm gắn bó', phonetic: '/bɒnd/', level: 'B2', unit: 'Unit 1: Family life' },

                // Unit 2: Humans and the environment
                { word: 'carbon footprint', meaning: 'dấu chân các-bon (lượng khí thải)', phonetic: '/ˌkɑːbən ˈfʊtprɪnt/', level: 'B1', unit: 'Unit 2: Humans and the environment' },
                { word: 'eco-friendly', meaning: 'thân thiện với môi trường', phonetic: '/ˌiːkəʊ ˈfrendli/', level: 'B1', unit: 'Unit 2: Humans and the environment' },
                { word: 'appliance', meaning: 'thiết bị gia dụng', phonetic: '/əˈplaɪəns/', level: 'B1', unit: 'Unit 2: Humans and the environment' },
                { word: 'litter', meaning: 'rác vứt bừa bãi; xả rác', phonetic: '/ˈlɪtər/', level: 'B1', unit: 'Unit 2: Humans and the environment' },
                { word: 'adopt', meaning: 'áp dụng (lối sống xanh)', phonetic: '/əˈdɒpt/', level: 'B2', unit: 'Unit 2: Humans and the environment' },
                { word: 'emission', meaning: 'khí thải, sự phát thải', phonetic: '/ɪˈmɪʃn/', level: 'B2', unit: 'Unit 2: Humans and the environment' },
                { word: 'raw material', meaning: 'nguyên liệu thô', phonetic: '/rɔː məˈtɪəriəl/', level: 'B2', unit: 'Unit 2: Humans and the environment' },
                { word: 'energy-saving', meaning: 'tiết kiệm năng lượng', phonetic: '/ˈenədʒi ˌseɪvɪŋ/', level: 'B1', unit: 'Unit 2: Humans and the environment' },
                { word: 'organic', meaning: 'hữu cơ, không hóa chất độc hại', phonetic: '/ɔːˈɡænɪk/', level: 'B1', unit: 'Unit 2: Humans and the environment' },
                { word: 'calculate', meaning: 'tính toán, ước lượng', phonetic: '/ˈkælkjuleɪt/', level: 'B1', unit: 'Unit 2: Humans and the environment' },

                // Unit 3: Music
                { word: 'audition', meaning: 'buổi thử giọng biểu diễn', phonetic: '/ɔːˈdɪʃn/', level: 'B1', unit: 'Unit 3: Music' },
                { word: 'judge', meaning: 'giám khảo chấm thi; đánh giá', phonetic: '/dʒʌdʒ/', level: 'B1', unit: 'Unit 3: Music' },
                { word: 'perform', meaning: 'biểu diễn trước công chúng', phonetic: '/pəˈfɔːm/', level: 'B1', unit: 'Unit 3: Music' },
                { word: 'runner-up', meaning: 'á quân (hạng nhì cuộc thi)', phonetic: '/ˌrʌnər ˈʌp/', level: 'B2', unit: 'Unit 3: Music' },
                { word: 'talented', meaning: 'có tài năng bẩm sinh', phonetic: '/ˈtæləntɪd/', level: 'B1', unit: 'Unit 3: Music' },
                { word: 'single', meaning: 'đĩa đơn ca nhạc', phonetic: '/ˈsɪŋɡl/', level: 'B1', unit: 'Unit 3: Music' },
                { word: 'audience', meaning: 'khán giả theo dõi', phonetic: '/ˈɔːdiəns/', level: 'B1', unit: 'Unit 3: Music' },
                { word: 'trumpet', meaning: 'kèn đồng trumpet', phonetic: '/ˈtrʌmpɪt/', level: 'B1', unit: 'Unit 3: Music' },
                { word: 'upload', meaning: 'tải lên mạng internet', phonetic: '/ˌʌpˈləʊd/', level: 'B1', unit: 'Unit 3: Music' },
                { word: 'traditional', meaning: 'mang tính truyền thống', phonetic: '/trəˈdɪʃənl/', level: 'B1', unit: 'Unit 3: Music' },

                // Unit 4: For a better community
                { word: 'disadvantaged', meaning: 'thiệt thòi, hoàn cảnh khó khăn', phonetic: '/ˌdɪsədˈvɑːntɪdʒd/', level: 'B2', unit: 'Unit 4: For a better community' },
                { word: 'donate', meaning: 'quyên góp, hiến tặng', phonetic: '/dəʊˈneɪt/', level: 'B1', unit: 'Unit 4: For a better community' },
                { word: 'orphanage', meaning: 'trại trẻ mồ côi', phonetic: '/ˈɔːfənɪdʒ/', level: 'B1', unit: 'Unit 4: For a better community' },
                { word: 'remote', meaning: 'xa xôi hẻo lánh', phonetic: '/rɪˈməʊt/', level: 'B1', unit: 'Unit 4: For a better community' },
                { word: 'benefit', meaning: 'lợi ích; hưởng lợi từ', phonetic: '/ˈbenɪfɪt/', level: 'B1', unit: 'Unit 4: For a better community' },
                { word: 'charity', meaning: 'tổ chức từ thiện, lòng nhân ái', phonetic: '/ˈtʃærəti/', level: 'B1', unit: 'Unit 4: For a better community' },
                { word: 'non-profit', meaning: 'phi lợi nhuận', phonetic: '/ˌnɒn ˈprɒfɪt/', level: 'B2', unit: 'Unit 4: For a better community' },
                { word: 'access', meaning: 'tiếp cận; quyền truy cập', phonetic: '/ˈækses/', level: 'B2', unit: 'Unit 4: For a better community' },
                { word: 'delivery', meaning: 'sự giao phát, phân phối hàng', phonetic: '/dɪˈlɪvəri/', level: 'B1', unit: 'Unit 4: For a better community' },
                { word: 'hardship', meaning: 'sự gian khổ, thiếu thốn', phonetic: '/ˈhɑːdʃɪp/', level: 'B2', unit: 'Unit 4: For a better community' },

                // Unit 5: Inventions
                { word: 'artificial intelligence', meaning: 'trí tuệ nhân tạo', phonetic: '/ˌɑːtɪˈfɪʃl ɪnˈtelɪdʒəns/', level: 'B2', unit: 'Unit 5: Inventions' },
                { word: 'device', meaning: 'thiết bị, dụng cụ công nghệ', phonetic: '/dɪˈvaɪs/', level: 'B1', unit: 'Unit 5: Inventions' },
                { word: 'experiment', meaning: 'thí nghiệm; làm thử nghiệm', phonetic: '/ɪkˈsperɪmənt/', level: 'B1', unit: 'Unit 5: Inventions' },
                { word: 'hardware', meaning: 'phần cứng máy tính', phonetic: '/ˈhɑːdweər/', level: 'B1', unit: 'Unit 5: Inventions' },
                { word: 'processor', meaning: 'bộ vi xử lý', phonetic: '/ˈprəʊsesər/', level: 'B2', unit: 'Unit 5: Inventions' },
                { word: 'storage space', meaning: 'dung lượng lưu trữ', phonetic: '/ˈstɔːrɪdʒ speɪs/', level: 'B1', unit: 'Unit 5: Inventions' },
                { word: 'valuable', meaning: 'có giá trị cao, hữu ích', phonetic: '/ˈvæljuəbl/', level: 'B1', unit: 'Unit 5: Inventions' },
                { word: 'communicate', meaning: 'giao tiếp, truyền đạt', phonetic: '/kəˈmjuːnɪkeɪt/', level: 'B1', unit: 'Unit 5: Inventions' },
                { word: 'driverless', meaning: 'tự hành không người lái', phonetic: '/ˈdraɪvələs/', level: 'B2', unit: 'Unit 5: Inventions' },
                { word: 'apply', meaning: 'ứng dụng vào thực tế; nộp đơn', phonetic: '/əˈplaɪ/', level: 'B1', unit: 'Unit 5: Inventions' },

                // Unit 6: Gender equality
                { word: 'gender equality', meaning: 'bình đẳng giới tính', phonetic: '/ˈdʒendər iˈkwɒləti/', level: 'B2', unit: 'Unit 6: Gender equality' },
                { word: 'surgeon', meaning: 'bác sĩ phẫu thuật', phonetic: '/ˈsɜːdʒən/', level: 'B2', unit: 'Unit 6: Gender equality' },
                { word: 'parachutist', meaning: 'vận động viên / lính nhảy dù', phonetic: '/ˈpærəʃuːtɪst/', level: 'B2', unit: 'Unit 6: Gender equality' },
                { word: 'persuasion', meaning: 'sự thuyết phục', phonetic: '/pəˈsweɪʒn/', level: 'B2', unit: 'Unit 6: Gender equality' },
                { word: 'medical', meaning: 'thuộc về y học, y tế', phonetic: '/ˈmedɪkl/', level: 'B1', unit: 'Unit 6: Gender equality' },
                { word: 'equal', meaning: 'bình đẳng, ngang bằng', phonetic: '/ˈiːkwəl/', level: 'B1', unit: 'Unit 6: Gender equality' },
                { word: 'promote', meaning: 'thúc đẩy; thăng chức', phonetic: '/prəˈməʊt/', level: 'B2', unit: 'Unit 6: Gender equality' },
                { word: 'discrimination', meaning: 'sự phân biệt đối xử', phonetic: '/dɪˌskrɪmɪˈneɪʃn/', level: 'B2', unit: 'Unit 6: Gender equality' },
                { word: 'domestic violence', meaning: 'bạo lực gia đình', phonetic: '/dəˈmestɪk ˈvaɪələns/', level: 'B2', unit: 'Unit 6: Gender equality' },
                { word: 'career', meaning: 'sự nghiệp lâu dài', phonetic: '/kəˈrɪər/', level: 'B1', unit: 'Unit 6: Gender equality' },

                // Unit 7: Viet Nam and international organisations
                { word: 'peacekeeping', meaning: 'gìn giữ hòa bình quốc tế', phonetic: '/ˈpiːskiːpɪŋ/', level: 'B2', unit: 'Unit 7: Viet Nam and international organisations' },
                { word: 'poverty', meaning: 'sự nghèo đói, thiếu thốn', phonetic: '/ˈpɒvəti/', level: 'B1', unit: 'Unit 7: Viet Nam and international organisations' },
                { word: 'commit', meaning: 'cam kết thực hiện (+ to)', phonetic: '/kəˈmɪt/', level: 'B2', unit: 'Unit 7: Viet Nam and international organisations' },
                { word: 'essential', meaning: 'thiết yếu, cốt lõi', phonetic: '/ɪˈsenʃl/', level: 'B1', unit: 'Unit 7: Viet Nam and international organisations' },
                { word: 'economic', meaning: 'thuộc nền kinh tế', phonetic: '/ˌekəˈnɒmɪk/', level: 'B2', unit: 'Unit 7: Viet Nam and international organisations' },
                { word: 'investor', meaning: 'nhà đầu tư tài chính', phonetic: '/ɪnˈvestər/', level: 'B2', unit: 'Unit 7: Viet Nam and international organisations' },
                { word: 'competitive', meaning: 'có sức cạnh tranh cao', phonetic: '/kəmˈpetətɪv/', level: 'B2', unit: 'Unit 7: Viet Nam and international organisations' },
                { word: 'vaccinate', meaning: 'tiêm phòng vắc-xin', phonetic: '/ˈvæksɪneɪt/', level: 'B2', unit: 'Unit 7: Viet Nam and international organisations' },
                { word: 'enter', meaning: 'gia nhập, tham gia thị trường', phonetic: '/ˈentər/', level: 'B1', unit: 'Unit 7: Viet Nam and international organisations' },
                { word: 'respect', meaning: 'tôn trọng; khía cạnh', phonetic: '/rɪˈspekt/', level: 'B1', unit: 'Unit 7: Viet Nam and international organisations' },

                // Unit 8: New ways to learn
                { word: 'blended learning', meaning: 'học tập kết hợp trực tiếp & trực tuyến', phonetic: '/ˌblendɪd ˈlɜːnɪŋ/', level: 'B2', unit: 'Unit 8: New ways to learn' },
                { word: 'face-to-face', meaning: 'trực tiếp mặt đối mặt', phonetic: '/ˌfeɪs tə ˈfeɪs/', level: 'B1', unit: 'Unit 8: New ways to learn' },
                { word: 'original', meaning: 'nguyên bản, độc đáo sáng tạo', phonetic: '/əˈrɪdʒənl/', level: 'B1', unit: 'Unit 8: New ways to learn' },
                { word: 'distraction', meaning: 'yếu tố gây sao nhãng mất tập trung', phonetic: '/dɪˈstrækʃn/', level: 'B2', unit: 'Unit 8: New ways to learn' },
                { word: 'strategy', meaning: 'chiến lược học tập hiệu quả', phonetic: '/ˈstrætədʒi/', level: 'B2', unit: 'Unit 8: New ways to learn' },
                { word: 'focus', meaning: 'tập trung chú ý (+ on)', phonetic: '/ˈfəʊkəs/', level: 'B1', unit: 'Unit 8: New ways to learn' },
                { word: 'exchange', meaning: 'trao đổi ý kiến / thông tin', phonetic: '/ɪksˈtʃeɪndʒ/', level: 'B1', unit: 'Unit 8: New ways to learn' },
                { word: 'voice recognition', meaning: 'nhận diện giọng nói', phonetic: '/vɔɪs ˌrekəɡˈnɪʃn/', level: 'B2', unit: 'Unit 8: New ways to learn' },
                { word: 'download', meaning: 'tải dữ liệu về máy', phonetic: '/ˌdaʊnˈləʊd/', level: 'B1', unit: 'Unit 8: New ways to learn' },
                { word: 'teamwork', meaning: 'làm việc nhóm phối hợp', phonetic: '/ˈtiːmwɜːk/', level: 'B1', unit: 'Unit 8: New ways to learn' },

                // Unit 9: Protecting the environment
                { word: 'biodiversity', meaning: 'đa dạng sinh học tự nhiên', phonetic: '/ˌbaɪəʊdaɪˈvɜːsəti/', level: 'B2', unit: 'Unit 9: Protecting the environment' },
                { word: 'climate change', meaning: 'biến đổi khí hậu toàn cầu', phonetic: '/ˈklaɪmət tʃeɪndʒ/', level: 'B1', unit: 'Unit 9: Protecting the environment' },
                { word: 'deforestation', meaning: 'nạn chặt phá rừng', phonetic: '/ˌdiːˌfɒrɪˈsteɪʃn/', level: 'B2', unit: 'Unit 9: Protecting the environment' },
                { word: 'endangered', meaning: 'đang bị đe dọa tuyệt chủng', phonetic: '/ɪnˈdeɪndʒəd/', level: 'B2', unit: 'Unit 9: Protecting the environment' },
                { word: 'ecosystem', meaning: 'hệ sinh thái tự nhiên', phonetic: '/ˈiːkəʊsɪstəm/', level: 'B2', unit: 'Unit 9: Protecting the environment' },
                { word: 'habitat', meaning: 'môi trường sống bản địa', phonetic: '/ˈhæbɪtæt/', level: 'B2', unit: 'Unit 9: Protecting the environment' },
                { word: 'respiratory', meaning: 'thuộc về đường hô hấp', phonetic: '/rəˈspɪrətri/', level: 'C1', unit: 'Unit 9: Protecting the environment' },
                { word: 'illegal hunting', meaning: 'săn bắt động vật trái phép', phonetic: '/ɪˈliːɡl ˈhʌntɪŋ/', level: 'B2', unit: 'Unit 9: Protecting the environment' },
                { word: 'global warming', meaning: 'hiện tượng nóng lên toàn cầu', phonetic: '/ˌɡləʊbl ˈwɔːmɪŋ/', level: 'B1', unit: 'Unit 9: Protecting the environment' },
                { word: 'upset', meaning: 'làm xáo trộn (cân bằng sinh thái)', phonetic: '/ʌpˈset/', level: 'B2', unit: 'Unit 9: Protecting the environment' },

                // Unit 10: Ecotourism
                { word: 'sustainable', meaning: 'phát triển bền vững lâu dài', phonetic: '/səˈsteɪnəbl/', level: 'B2', unit: 'Unit 10: Ecotourism' },
                { word: 'ecotourism', meaning: 'du lịch sinh thái bảo tồn', phonetic: '/ˈiːkəʊtʊərɪzəm/', level: 'B2', unit: 'Unit 10: Ecotourism' },
                { word: 'mass tourism', meaning: 'du lịch đại trà gây quá tải', phonetic: '/mæs ˈtʊərɪzəm/', level: 'B2', unit: 'Unit 10: Ecotourism' },
                { word: 'brochure', meaning: 'tờ gấp quảng cáo du lịch', phonetic: '/ˈbrəʊʃər/', level: 'B1', unit: 'Unit 10: Ecotourism' },
                { word: 'craft', meaning: 'đồ thủ công mỹ nghệ', phonetic: '/krɑːft/', level: 'B1', unit: 'Unit 10: Ecotourism' },
                { word: 'stalactite', meaning: 'thạch nhũ hang động', phonetic: '/ˈstæləktaɪt/', level: 'C1', unit: 'Unit 10: Ecotourism' },
                { word: 'profit', meaning: 'lợi nhuận kinh tế', phonetic: '/ˈprɒfɪt/', level: 'B1', unit: 'Unit 10: Ecotourism' },
                { word: 'impact', meaning: 'tác động ảnh hưởng (+ on)', phonetic: '/ˈɪmpækt/', level: 'B2', unit: 'Unit 10: Ecotourism' },
                { word: 'destination', meaning: 'điểm đến du lịch', phonetic: '/ˌdestɪˈneɪʃn/', level: 'B1', unit: 'Unit 10: Ecotourism' },
                { word: 'aware', meaning: 'nhận thức rõ về (+ of)', phonetic: '/əˈweər/', level: 'B1', unit: 'Unit 10: Ecotourism' }
            ]
        },

        // =====================================================================
        // TIẾNG ANH 11 (GLOBAL SUCCESS / BỘ GD&ĐT - ĐỦ 10 UNITS)
        // =====================================================================
        'sgk_lop_11_global_success': {
            id: 'sgk_lop_11_global_success',
            title: 'Sách Giáo Khoa Tiếng Anh 11 — Global Success',
            shortTitle: 'Tiếng Anh 11 (Global Success)',
            grade: 11,
            series: 'Global Success',
            level: 'B2',
            badge: 'Lớp 11 (THPT - Chuẩn 10 Units)',
            description: 'Trọn bộ 10 Units Tiếng Anh 11 Global Success của Bộ GD&ĐT (Sức khỏe, Thế hệ, Đô thị tương lai, ASEAN, Nóng lên toàn cầu, Di sản, Hướng nghiệp, Tự lập, Vấn đề xã hội & Hệ sinh thái).',
            aliases: ['tieng anh 11', 'sgk tieng anh 11', 'lop 11', 'grade 11'],
            units: [
                'Unit 1: A long and healthy life',
                'Unit 2: The generation gap',
                'Unit 3: Cities of the future',
                'Unit 4: ASEAN and Viet Nam',
                'Unit 5: Global warming',
                'Unit 6: Preserving our heritage',
                'Unit 7: Education options for school-leavers',
                'Unit 8: Becoming independent',
                'Unit 9: Social issues',
                'Unit 10: The ecosystem'
            ],
            words: [
                // Unit 1: A long and healthy life
                { word: 'longevity', meaning: 'tuổi thọ cao, sự sống lâu', phonetic: '/lɒnˈdʒevəti/', level: 'C1', unit: 'Unit 1: A long and healthy life' },
                { word: 'immune system', meaning: 'hệ thống miễn dịch cơ thể', phonetic: '/ɪˈmjuːn ˌsɪstəm/', level: 'B2', unit: 'Unit 1: A long and healthy life' },
                { word: 'life expectancy', meaning: 'tuổi thọ trung bình', phonetic: '/laɪf ɪkˈspektənsi/', level: 'B2', unit: 'Unit 1: A long and healthy life' },
                { word: 'antibiotic', meaning: 'thuốc kháng sinh', phonetic: '/ˌæntibaɪˈɒtɪk/', level: 'B2', unit: 'Unit 1: A long and healthy life' },
                { word: 'bacteria', meaning: 'vi khuẩn gây bệnh', phonetic: '/bækˈtɪəriə/', level: 'B2', unit: 'Unit 1: A long and healthy life' },
                { word: 'infectious', meaning: 'dễ lây nhiễm', phonetic: '/ɪnˈfekʃəs/', level: 'B2', unit: 'Unit 1: A long and healthy life' },
                { word: 'ingredient', meaning: 'thành phần, nguyên liệu', phonetic: '/ɪnˈɡriːdiənt/', level: 'B1', unit: 'Unit 1: A long and healthy life' },
                { word: 'nutrient', meaning: 'chất dinh dưỡng nuôi cơ thể', phonetic: '/ˈnjuːtriənt/', level: 'B2', unit: 'Unit 1: A long and healthy life' },
                { word: 'star jump', meaning: 'động tác bật nhảy dang tay chân', phonetic: '/ˈstɑː dʒʌmp/', level: 'B1', unit: 'Unit 1: A long and healthy life' },
                { word: 'work out', meaning: 'tập luyện thể dục thể thao', phonetic: '/wɜːk aʊt/', level: 'B1', unit: 'Unit 1: A long and healthy life' },

                // Unit 2: The generation gap
                { word: 'generation gap', meaning: 'khoảng cách giữa các thế hệ', phonetic: '/ˌdʒenəˈreɪʃn ɡæp/', level: 'B2', unit: 'Unit 2: The generation gap' },
                { word: 'nuclear family', meaning: 'gia đình hạt nhân hai thế hệ', phonetic: '/ˌnjuːkliər ˈfæməli/', level: 'B2', unit: 'Unit 2: The generation gap' },
                { word: 'extended family', meaning: 'đại gia đình nhiều thế hệ', phonetic: '/ɪkˌstendɪd ˈfæməli/', level: 'B2', unit: 'Unit 2: The generation gap' },
                { word: 'characteristic', meaning: 'đặc điểm nổi bật', phonetic: '/ˌkærəktəˈrɪstɪk/', level: 'B2', unit: 'Unit 2: The generation gap' },
                { word: 'conflict', meaning: 'xung đột, bất đồng quan điểm', phonetic: '/ˈkɒnflɪkt/', level: 'B2', unit: 'Unit 2: The generation gap' },
                { word: 'curious', meaning: 'tò mò muốn tìm hiểu', phonetic: '/ˈkjʊəriəs/', level: 'B1', unit: 'Unit 2: The generation gap' },
                { word: 'digital native', meaning: 'thế hệ sinh ra trong kỷ nguyên số', phonetic: '/ˌdɪdʒɪtl ˈneɪtɪv/', level: 'C1', unit: 'Unit 2: The generation gap' },
                { word: 'individualism', meaning: 'chủ nghĩa cá nhân đề cao bản sắc riêng', phonetic: '/ˌɪndɪˈvɪdʒuəlɪzəm/', level: 'C1', unit: 'Unit 2: The generation gap' },
                { word: 'limit', meaning: 'giới hạn, hạn chế', phonetic: '/ˈlɪmɪt/', level: 'B1', unit: 'Unit 2: The generation gap' },
                { word: 'value', meaning: 'giá trị sống; coi trọng', phonetic: '/ˈvæljuː/', level: 'B1', unit: 'Unit 2: The generation gap' },

                // Unit 3: Cities of the future
                { word: 'infrastructure', meaning: 'cơ sở hạ tầng đô thị', phonetic: '/ˈɪnfrəstrʌktʃər/', level: 'B2', unit: 'Unit 3: Cities of the future' },
                { word: 'liveable', meaning: 'đáng sống, tiện nghi an toàn', phonetic: '/ˈlɪvəbl/', level: 'B2', unit: 'Unit 3: Cities of the future' },
                { word: 'skyscraper', meaning: 'tòa nhà chọc trời', phonetic: '/ˈskaɪskreɪpər/', level: 'B2', unit: 'Unit 3: Cities of the future' },
                { word: 'pedestrian zone', meaning: 'phố đi bộ không xe cơ giới', phonetic: '/pəˈdestriən zəʊn/', level: 'B2', unit: 'Unit 3: Cities of the future' },
                { word: 'sensor', meaning: 'cảm biến thông minh', phonetic: '/ˈsensər/', level: 'B2', unit: 'Unit 3: Cities of the future' },
                { word: 'privacy', meaning: 'quyền riêng tư cá nhân', phonetic: '/ˈprɪvəsi/', level: 'B2', unit: 'Unit 3: Cities of the future' },
                { word: 'traffic jam', meaning: 'nạn ùn tắc giao thông', phonetic: '/ˈtræfɪk dʒæm/', level: 'B1', unit: 'Unit 3: Cities of the future' },
                { word: 'interact', meaning: 'tương tác qua lại (+ with)', phonetic: '/ˌɪntərˈækt/', level: 'B2', unit: 'Unit 3: Cities of the future' },
                { word: 'efficiency', meaning: 'hiệu suất cao ít lãng phí', phonetic: '/ɪˈfɪʃnsi/', level: 'B2', unit: 'Unit 3: Cities of the future' },
                { word: 'urban centre', meaning: 'khu trung tâm đô thị', phonetic: '/ˈɜːbən ˈsentər/', level: 'B2', unit: 'Unit 3: Cities of the future' },

                // Unit 4: ASEAN and Viet Nam
                { word: 'contribution', meaning: 'sự đóng góp (+ to)', phonetic: '/ˌkɒntrɪˈbjuːʃn/', level: 'B2', unit: 'Unit 4: ASEAN and Viet Nam' },
                { word: 'cultural exchange', meaning: 'giao lưu trao đổi văn hóa', phonetic: '/ˈkʌltʃərəl ɪksˈtʃeɪndʒ/', level: 'B2', unit: 'Unit 4: ASEAN and Viet Nam' },
                { word: 'eye-opening', meaning: 'mở mang tầm mắt', phonetic: '/ˈaɪ əʊpnɪŋ/', level: 'B2', unit: 'Unit 4: ASEAN and Viet Nam' },
                { word: 'leadership skill', meaning: 'kỹ năng lãnh đạo điều phối', phonetic: '/ˈliːdəʃɪp skɪl/', level: 'B2', unit: 'Unit 4: ASEAN and Viet Nam' },
                { word: 'qualify', meaning: 'đủ điều kiện, đạt chuẩn (+ for)', phonetic: '/ˈkwɒlɪfaɪ/', level: 'B2', unit: 'Unit 4: ASEAN and Viet Nam' },
                { word: 'represent', meaning: 'đại diện thay mặt cho', phonetic: '/ˌreprɪˈzent/', level: 'B2', unit: 'Unit 4: ASEAN and Viet Nam' },
                { word: 'volunteer', meaning: 'tình nguyện tham gia', phonetic: '/ˌvɒlənˈtɪər/', level: 'B1', unit: 'Unit 4: ASEAN and Viet Nam' },
                { word: 'prosperity', meaning: 'sự phồn vinh thịnh vượng', phonetic: '/prɒˈsperəti/', level: 'C1', unit: 'Unit 4: ASEAN and Viet Nam' },
                { word: 'solidarity', meaning: 'tinh thần đoàn kết gắn bó', phonetic: '/ˌsɒlɪˈdærəti/', level: 'C1', unit: 'Unit 4: ASEAN and Viet Nam' },
                { word: 'scholarship', meaning: 'học bổng du học/nghiên cứu', phonetic: '/ˈskɒləʃɪp/', level: 'B1', unit: 'Unit 4: ASEAN and Viet Nam' },

                // Unit 5: Global warming
                { word: 'carbon neutral', meaning: 'trung hòa lượng khí thải các-bon', phonetic: '/ˌkɑːbən ˈnjuːtrəl/', level: 'B2', unit: 'Unit 5: Global warming' },
                { word: 'deforestation', meaning: 'nạn phá rừng làm suy thoái đất', phonetic: '/ˌdiːˌfɒrɪˈsteɪʃn/', level: 'B2', unit: 'Unit 5: Global warming' },
                { word: 'fossil fuel', meaning: 'nhiên liệu hóa thạch (than/dầu)', phonetic: '/ˈfɒsl ˈfjuːəl/', level: 'B2', unit: 'Unit 5: Global warming' },
                { word: 'greenhouse gas', meaning: 'khí gây hiệu ứng nhà kính', phonetic: '/ˌɡriːnhaʊs ˈɡæs/', level: 'B2', unit: 'Unit 5: Global warming' },
                { word: 'heat-trapping', meaning: 'giữ nhiệt lại trong khí quyển', phonetic: '/hiːt ˈtræpɪŋ/', level: 'B2', unit: 'Unit 5: Global warming' },
                { word: 'methane', meaning: 'khí mê-tan gây nóng toàn cầu', phonetic: '/ˈmiːθeɪn/', level: 'B2', unit: 'Unit 5: Global warming' },
                { word: 'pollutant', meaning: 'chất gây ô nhiễm môi trường', phonetic: '/pəˈluːtənt/', level: 'B2', unit: 'Unit 5: Global warming' },
                { word: 'renewable energy', meaning: 'năng lượng tái tạo sạch', phonetic: '/rɪˈnjuːəbl ˈenədʒi/', level: 'B2', unit: 'Unit 5: Global warming' },
                { word: 'consequence', meaning: 'hậu quả, hệ lụy kéo theo', phonetic: '/ˈkɒnsɪkwəns/', level: 'B2', unit: 'Unit 5: Global warming' },
                { word: 'release', meaning: 'thải ra, giải phóng vào không khí', phonetic: '/rɪˈliːs/', level: 'B2', unit: 'Unit 5: Global warming' },

                // Unit 6: Preserving our heritage
                { word: 'intangible', meaning: 'phi vật thể (di sản văn hóa)', phonetic: '/ɪnˈtændʒəbl/', level: 'C1', unit: 'Unit 6: Preserving our heritage' },
                { word: 'heritage', meaning: 'di sản lịch sử văn hóa', phonetic: '/ˈherɪtɪdʒ/', level: 'B2', unit: 'Unit 6: Preserving our heritage' },
                { word: 'monument', meaning: 'tượng đài, di tích lịch sử', phonetic: '/ˈmɒnjumənt/', level: 'B2', unit: 'Unit 6: Preserving our heritage' },
                { word: 'restore', meaning: 'trùng tu, phục hồi nguyên trạng', phonetic: '/rɪˈstɔːr/', level: 'B2', unit: 'Unit 6: Preserving our heritage' },
                { word: 'preserve', meaning: 'bảo tồn, giữ gìn cẩn thận', phonetic: '/prɪˈzɜːv/', level: 'B2', unit: 'Unit 6: Preserving our heritage' },
                { word: 'imperial', meaning: 'thuộc về hoàng gia, cố đô', phonetic: '/ɪmˈpɪəriəl/', level: 'C1', unit: 'Unit 6: Preserving our heritage' },
                { word: 'folk singing', meaning: 'lối hát dân ca truyền thống', phonetic: '/fəʊk ˈsɪŋɪŋ/', level: 'B1', unit: 'Unit 6: Preserving our heritage' },
                { word: 'appreciate', meaning: 'trân trọng, đánh giá cao giá trị', phonetic: '/əˈpriːʃieɪt/', level: 'B2', unit: 'Unit 6: Preserving our heritage' },
                { word: 'trending', meaning: 'đang thành xu hướng mạng xã hội', phonetic: '/ˈtrendɪŋ/', level: 'B2', unit: 'Unit 6: Preserving our heritage' },
                { word: 'citadel', meaning: 'hoàng thành, thành lũy cổ', phonetic: '/ˈsɪtədəl/', level: 'B2', unit: 'Unit 6: Preserving our heritage' },

                // Unit 7: Education options for school-leavers
                { word: 'vocational school', meaning: 'trường dạy nghề thực hành', phonetic: '/vəʊˈkeɪʃənl skuːl/', level: 'B2', unit: 'Unit 7: Education options for school-leavers' },
                { word: 'apprenticeship', meaning: 'chương trình học việc có hướng dẫn', phonetic: '/əˈprentɪsʃɪp/', level: 'C1', unit: 'Unit 7: Education options for school-leavers' },
                { word: 'bachelor', meaning: 'bằng cử nhân đại học', phonetic: '/ˈbætʃələr/', level: 'B2', unit: 'Unit 7: Education options for school-leavers' },
                { word: 'academic', meaning: 'mang tính học thuật hàn lâm', phonetic: '/ˌækəˈdemɪk/', level: 'B2', unit: 'Unit 7: Education options for school-leavers' },
                { word: 'entrance exam', meaning: 'kỳ thi tuyển sinh đầu vào', phonetic: '/ˈentrəns ɪɡˈzæm/', level: 'B1', unit: 'Unit 7: Education options for school-leavers' },
                { word: 'graduation', meaning: 'lễ / sự tốt nghiệp ra trường', phonetic: '/ˌɡrædʒuˈeɪʃn/', level: 'B1', unit: 'Unit 7: Education options for school-leavers' },
                { word: 'hands-on', meaning: 'trực tiếp thực hành sát thực tế', phonetic: '/ˌhændz ˈɒn/', level: 'B2', unit: 'Unit 7: Education options for school-leavers' },
                { word: 'institution', meaning: 'cơ sở giáo dục, học viện', phonetic: '/ˌɪnstɪˈtjuːʃn/', level: 'B2', unit: 'Unit 7: Education options for school-leavers' },
                { word: 'mechanic', meaning: 'thợ cơ khí sửa chữa máy móc', phonetic: '/məˈkænɪk/', level: 'B1', unit: 'Unit 7: Education options for school-leavers' },
                { word: 'qualification', meaning: 'chứng chỉ, bằng cấp chuyên môn', phonetic: '/ˌkwɒlɪfɪˈkeɪʃn/', level: 'B2', unit: 'Unit 7: Education options for school-leavers' },

                // Unit 8: Becoming independent
                { word: 'independent', meaning: 'tự lập, tự chủ không dựa dẫm', phonetic: '/ˌɪndɪˈpendənt/', level: 'B2', unit: 'Unit 8: Becoming independent' },
                { word: 'self-motivated', meaning: 'có ý thức tự thúc đẩy bản thân', phonetic: '/ˌself ˈməʊtɪveɪtɪd/', level: 'B2', unit: 'Unit 8: Becoming independent' },
                { word: 'time-management', meaning: 'kỹ năng quản lý thời gian', phonetic: '/taɪm ˈmænɪdʒmənt/', level: 'B2', unit: 'Unit 8: Becoming independent' },
                { word: 'decision-making', meaning: 'kỹ năng ra quyết định sáng suốt', phonetic: '/dɪˈsɪʒn ˌmeɪkɪŋ/', level: 'B2', unit: 'Unit 8: Becoming independent' },
                { word: 'get around', meaning: 'đi lại vòng quanh bằng phương tiện', phonetic: '/ɡet əˈraʊnd/', level: 'B1', unit: 'Unit 8: Becoming independent' },
                { word: 'carry out', meaning: 'tiến hành thực hiện kế hoạch', phonetic: '/ˈkæri aʊt/', level: 'B2', unit: 'Unit 8: Becoming independent' },
                { word: 'make use of', meaning: 'tận dụng tối đa nguồn lực', phonetic: '/meɪk juːs əv/', level: 'B2', unit: 'Unit 8: Becoming independent' },
                { word: 'self-study', meaning: 'khả năng tự học chủ động', phonetic: '/ˌself ˈstʌdi/', level: 'B1', unit: 'Unit 8: Becoming independent' },
                { word: 'trust', meaning: 'sự tin tưởng; tín nhiệm', phonetic: '/trʌst/', level: 'B1', unit: 'Unit 8: Becoming independent' },
                { word: 'achieve', meaning: 'đạt được mục tiêu đặt ra', phonetic: '/əˈtʃiːv/', level: 'B1', unit: 'Unit 8: Becoming independent' },

                // Unit 9: Social issues
                { word: 'peer pressure', meaning: 'áp lực từ bạn bè đồng trang lứa', phonetic: '/pɪər ˈpreʃər/', level: 'B2', unit: 'Unit 9: Social issues' },
                { word: 'cyberbullying', meaning: 'hành vi bắt nạt qua mạng', phonetic: '/ˈsaɪbəbʊliɪŋ/', level: 'B2', unit: 'Unit 9: Social issues' },
                { word: 'body shaming', meaning: 'chế giễu ngoại hình người khác', phonetic: '/ˈbɒdi ˌʃeɪmɪŋ/', level: 'B2', unit: 'Unit 9: Social issues' },
                { word: 'depression', meaning: 'chứng trầm cảm tâm lý', phonetic: '/dɪˈpreʃn/', level: 'B2', unit: 'Unit 9: Social issues' },
                { word: 'sympathy', meaning: 'sự cảm thông thấu hiểu', phonetic: '/ˈsɪmpəθi/', level: 'B2', unit: 'Unit 9: Social issues' },
                { word: 'campaign', meaning: 'chiến dịch tuyên truyền cộng đồng', phonetic: '/kæmˈpeɪn/', level: 'B2', unit: 'Unit 9: Social issues' },
                { word: 'offensive', meaning: 'gây xúc phạm, khó chịu', phonetic: '/əˈfensɪv/', level: 'B2', unit: 'Unit 9: Social issues' },
                { word: 'victim', meaning: 'nạn nhân chịu tổn thương', phonetic: '/ˈvɪktɪm/', level: 'B2', unit: 'Unit 9: Social issues' },
                { word: 'poverty', meaning: 'cảnh nghèo đói xã hội', phonetic: '/ˈpɒvəti/', level: 'B2', unit: 'Unit 9: Social issues' },
                { word: 'struggle', meaning: 'chật vật, vật lộn với khó khăn', phonetic: '/ˈstrʌɡl/', level: 'B2', unit: 'Unit 9: Social issues' },

                // Unit 10: The ecosystem
                { word: 'food chain', meaning: 'chuỗi thức ăn trong tự nhiên', phonetic: '/fuːd tʃeɪn/', level: 'B2', unit: 'Unit 10: The ecosystem' },
                { word: 'flora and fauna', meaning: 'hệ động thực vật bản địa', phonetic: '/ˌflɔːrə ænd ˈfɔːnə/', level: 'C1', unit: 'Unit 10: The ecosystem' },
                { word: 'native', meaning: 'loài bản địa tự nhiên', phonetic: '/ˈneɪtɪv/', level: 'B2', unit: 'Unit 10: The ecosystem' },
                { word: 'tropical forest', meaning: 'rừng mưa nhiệt đới', phonetic: '/ˈtrɒpɪkl ˈfɒrɪst/', level: 'B1', unit: 'Unit 10: The ecosystem' },
                { word: 'conservation', meaning: 'công tác bảo tồn thiên nhiên', phonetic: '/ˌkɒnsəˈveɪʃn/', level: 'B2', unit: 'Unit 10: The ecosystem' },
                { word: 'mammal', meaning: 'động vật có vú', phonetic: '/ˈmæml/', level: 'B2', unit: 'Unit 10: The ecosystem' },
                { word: 'national park', meaning: 'vườn quốc gia bảo hộ sinh vật', phonetic: '/ˌnæʃnəl ˈpɑːk/', level: 'B1', unit: 'Unit 10: The ecosystem' },
                { word: 'natural resource', meaning: 'tài nguyên thiên nhiên', phonetic: '/ˌnætʃrəl rɪˈzɔːs/', level: 'B2', unit: 'Unit 10: The ecosystem' },
                { word: 'overuse', meaning: 'lạm dụng quá mức cho phép', phonetic: '/ˌəʊvəˈjuːz/', level: 'B2', unit: 'Unit 10: The ecosystem' },
                { word: 'wetland', meaning: 'vùng đất ngập nước sinh thái', phonetic: '/ˈwetlənd/', level: 'B2', unit: 'Unit 10: The ecosystem' }
            ]
        },

        // =====================================================================
        // TIẾNG ANH 12 (GLOBAL SUCCESS / BỘ GD&ĐT - ĐỦ 10 UNITS ÔN THI THPT)
        // =====================================================================
        'sgk_lop_12_global_success': {
            id: 'sgk_lop_12_global_success',
            title: 'Sách Giáo Khoa Tiếng Anh 12 — Global Success',
            shortTitle: 'Tiếng Anh 12 (Global Success)',
            grade: 12,
            series: 'Global Success',
            level: 'B2–C1',
            badge: 'Lớp 12 (Thi Tốt Nghiệp THPT - 10 Units)',
            description: 'Trọn bộ 10 Units Tiếng Anh 12 Global Success sát nhất đề thi THPT 2025–2026 (Danh nhân, Đa văn hóa, Sống xanh, Đô thị hóa, Thế giới việc làm, AI, Truyền thông đại chúng, Bảo tồn hoang dã, Nghề nghiệp & Học tập suốt đời).',
            aliases: ['tieng anh 12', 'sgk tieng anh 12', 'lop 12', 'grade 12'],
            units: [
                'Unit 1: Life stories we admire',
                'Unit 2: A multicultural world',
                'Unit 3: Green living',
                'Unit 4: Urbanisation',
                'Unit 5: The world of work',
                'Unit 6: Artificial intelligence',
                'Unit 7: The world of mass media',
                'Unit 8: Wildlife conservation',
                'Unit 9: Career paths',
                'Unit 10: Lifelong learning'
            ],
            words: [
                // Unit 1: Life stories we admire
                { word: 'perseverance', meaning: 'sự kiên trì bền bỉ vượt khó', phonetic: '/ˌpɜːsɪˈvɪərəns/', level: 'C1', unit: 'Unit 1: Life stories we admire' },
                { word: 'influential', meaning: 'có tầm ảnh hưởng sâu rộng', phonetic: '/ˌɪnfluˈenʃl/', level: 'B2', unit: 'Unit 1: Life stories we admire' },
                { word: 'admire', meaning: 'khâm phục, ngưỡng mộ (+ for)', phonetic: '/ədˈmaɪər/', level: 'B1', unit: 'Unit 1: Life stories we admire' },
                { word: 'achievement', meaning: 'thành tựu đáng tự hào', phonetic: '/əˈtʃiːvmənt/', level: 'B1', unit: 'Unit 1: Life stories we admire' },
                { word: 'devote', meaning: 'cống hiến trọn đời (+ to)', phonetic: '/dɪˈvəʊt/', level: 'B2', unit: 'Unit 1: Life stories we admire' },
                { word: 'visionary', meaning: 'có tầm nhìn xa trông rộng', phonetic: '/ˈvɪʒənri/', level: 'C1', unit: 'Unit 1: Life stories we admire' },
                { word: 'biological', meaning: 'thuộc về huyết thống, sinh học', phonetic: '/ˌbaɪəˈlɒdʒɪkl/', level: 'B2', unit: 'Unit 1: Life stories we admire' },
                { word: 'cutting-edge', meaning: 'tiên tiến hiện đại nhất', phonetic: '/ˌkʌtɪŋ ˈedʒ/', level: 'C1', unit: 'Unit 1: Life stories we admire' },
                { word: 'diagnose', meaning: 'chẩn đoán bệnh (+ with)', phonetic: '/ˌdaɪəɡˈnəʊz/', level: 'C1', unit: 'Unit 1: Life stories we admire' },
                { word: 'resistance', meaning: 'cuộc kháng chiến; sức đề kháng', phonetic: '/rɪˈzɪstəns/', level: 'B2', unit: 'Unit 1: Life stories we admire' },

                // Unit 2: A multicultural world
                { word: 'multiculturalism', meaning: 'chủ nghĩa đa văn hóa', phonetic: '/ˌmʌltiˈkʌltʃərəlɪzəm/', level: 'C1', unit: 'Unit 2: A multicultural world' },
                { word: 'assimilation', meaning: 'sự đồng hóa văn hóa', phonetic: '/əˌsɪməˈleɪʃn/', level: 'C1', unit: 'Unit 2: A multicultural world' },
                { word: 'diversity', meaning: 'tính đa dạng sắc tộc văn hóa', phonetic: '/daɪˈvɜːsəti/', level: 'B2', unit: 'Unit 2: A multicultural world' },
                { word: 'cuisine', meaning: 'nền ẩm thực đặc trưng', phonetic: '/kwɪˈziːn/', level: 'B2', unit: 'Unit 2: A multicultural world' },
                { word: 'identity', meaning: 'bản sắc văn hóa riêng', phonetic: '/aɪˈdentəti/', level: 'B2', unit: 'Unit 2: A multicultural world' },
                { word: 'origin', meaning: 'nguồn gốc xuất xứ', phonetic: '/ˈɒrɪdʒɪn/', level: 'B2', unit: 'Unit 2: A multicultural world' },
                { word: 'cross-cultural', meaning: 'giao thoa liên văn hóa', phonetic: '/ˌkrɒs ˈkʌltʃərəl/', level: 'C1', unit: 'Unit 2: A multicultural world' },
                { word: 'globalisation', meaning: 'quá trình toàn cầu hóa', phonetic: '/ˌɡləʊbəlaɪˈzeɪʃn/', level: 'B2', unit: 'Unit 2: A multicultural world' },
                { word: 'custom', meaning: 'phong tục tập quán địa phương', phonetic: '/ˈkʌstəm/', level: 'B1', unit: 'Unit 2: A multicultural world' },
                { word: 'festivity', meaning: 'hoạt động lễ hội rộn ràng', phonetic: '/feˈstɪvəti/', level: 'C1', unit: 'Unit 2: A multicultural world' },

                // Unit 3: Green living
                { word: 'biodegradable', meaning: 'có khả năng phân hủy sinh học', phonetic: '/ˌbaɪəʊdɪˈɡreɪdəbl/', level: 'B2', unit: 'Unit 3: Green living' },
                { word: 'compost', meaning: 'phân hữu cơ ủ từ rác thải', phonetic: '/ˈkɒmpɒst/', level: 'B2', unit: 'Unit 3: Green living' },
                { word: 'decompose', meaning: 'phân hủy tự nhiên', phonetic: '/ˌdiːkəmˈpəʊz/', level: 'C1', unit: 'Unit 3: Green living' },
                { word: 'landfill', meaning: 'bãi chôn lấp rác thải', phonetic: '/ˈlændfɪl/', level: 'B2', unit: 'Unit 3: Green living' },
                { word: 'packaging', meaning: 'bao bì đóng gói sản phẩm', phonetic: '/ˈpækɪdʒɪŋ/', level: 'B2', unit: 'Unit 3: Green living' },
                { word: 'reusable', meaning: 'có thể tái sử dụng nhiều lần', phonetic: '/ˌriːˈjuːzəbl/', level: 'B2', unit: 'Unit 3: Green living' },
                { word: 'single-use', meaning: 'đồ nhựa dùng một lần', phonetic: '/ˌsɪŋɡl ˈjuːs/', level: 'B2', unit: 'Unit 3: Green living' },
                { word: 'leftover', meaning: 'thức ăn dư thừa sau bữa', phonetic: '/ˈleftəʊvər/', level: 'B1', unit: 'Unit 3: Green living' },
                { word: 'contaminated', meaning: 'bị nhiễm độc, ô nhiễm hóa chất', phonetic: '/kənˈtæmɪneɪtɪd/', level: 'C1', unit: 'Unit 3: Green living' },
                { word: 'greenwashing', meaning: 'chiêu trò đánh bóng giả xanh', phonetic: '/ˈɡriːnwɒʃɪŋ/', level: 'C1', unit: 'Unit 3: Green living' },

                // Unit 4: Urbanisation
                { word: 'urbanisation', meaning: 'quá trình đô thị hóa', phonetic: '/ˌɜːbənaɪˈzeɪʃn/', level: 'B2', unit: 'Unit 4: Urbanisation' },
                { word: 'afford', meaning: 'đủ khả năng tài chính chi trả', phonetic: '/əˈfɔːd/', level: 'B2', unit: 'Unit 4: Urbanisation' },
                { word: 'colonial', meaning: 'mang kiến trúc thời thuộc địa', phonetic: '/kəˈləʊniəl/', level: 'C1', unit: 'Unit 4: Urbanisation' },
                { word: 'crowded', meaning: 'đông đúc chật chội', phonetic: '/ˈkraʊdɪd/', level: 'B1', unit: 'Unit 4: Urbanisation' },
                { word: 'expand', meaning: 'mở rộng quy mô (+ into)', phonetic: '/ɪkˈspænd/', level: 'B2', unit: 'Unit 4: Urbanisation' },
                { word: 'housing', meaning: 'nhà ở dân sinh đô thị', phonetic: '/ˈhaʊzɪŋ/', level: 'B2', unit: 'Unit 4: Urbanisation' },
                { word: 'modernise', meaning: 'hiện đại hóa hạ tầng', phonetic: '/ˈmɒdənaɪz/', level: 'B2', unit: 'Unit 4: Urbanisation' },
                { word: 'reliable', meaning: 'đáng tin cậy, vận hành ổn định', phonetic: '/rɪˈlaɪəbl/', level: 'B2', unit: 'Unit 4: Urbanisation' },
                { word: 'unemployment', meaning: 'tình trạng thất nghiệp', phonetic: '/ˌʌnɪmˈplɔɪmənt/', level: 'B2', unit: 'Unit 4: Urbanisation' },
                { word: 'sprawl', meaning: 'sự mở rộng đô thị thiếu kiểm soát', phonetic: '/sprɔːl/', level: 'C1', unit: 'Unit 4: Urbanisation' },

                // Unit 5: The world of work
                { word: 'qualification', meaning: 'văn bằng chứng chỉ chuyên môn', phonetic: '/ˌkwɒlɪfɪˈkeɪʃn/', level: 'B2', unit: 'Unit 5: The world of work' },
                { word: 'challenging', meaning: 'đầy thử thách, đòi hỏi năng lực', phonetic: '/ˈtʃælɪndʒɪŋ/', level: 'B1', unit: 'Unit 5: The world of work' },
                { word: 'rewarding', meaning: 'xứng đáng, mang lại nhiều giá trị', phonetic: '/rɪˈwɔːdɪŋ/', level: 'B2', unit: 'Unit 5: The world of work' },
                { word: 'demanding', meaning: 'đòi hỏi khắt khe về sức/trình độ', phonetic: '/dɪˈmɑːndɪŋ/', level: 'B2', unit: 'Unit 5: The world of work' },
                { word: 'bonus', meaning: 'tiền thưởng thêm thành tích', phonetic: '/ˈbəʊnəs/', level: 'B1', unit: 'Unit 5: The world of work' },
                { word: 'employ', meaning: 'tuyển dụng, thuê nhân viên', phonetic: '/ɪmˈplɔɪ/', level: 'B1', unit: 'Unit 5: The world of work' },
                { word: 'flexible', meaning: 'linh hoạt về giờ giấc/cách làm', phonetic: '/ˈfleksəbl/', level: 'B2', unit: 'Unit 5: The world of work' },
                { word: 'supervise', meaning: 'giám sát điều hành công việc', phonetic: '/ˈsuːpəvaɪz/', level: 'B2', unit: 'Unit 5: The world of work' },
                { word: 'vacancy', meaning: 'vị trí việc làm đang tuyển trống', phonetic: '/ˈveɪkənsi/', level: 'B2', unit: 'Unit 5: The world of work' },
                { word: 'overtime', meaning: 'làm thêm ngoài giờ hành chính', phonetic: '/ˈəʊvətaɪm/', level: 'B1', unit: 'Unit 5: The world of work' },

                // Unit 6: Artificial intelligence
                { word: 'automation', meaning: 'sự tự động hóa quy trình', phonetic: '/ˌɔːtəˈmeɪʃn/', level: 'B2', unit: 'Unit 6: Artificial intelligence' },
                { word: 'algorithm', meaning: 'thuật toán xử lý dữ liệu', phonetic: '/ˈælɡərɪðəm/', level: 'C1', unit: 'Unit 6: Artificial intelligence' },
                { word: 'chatbot', meaning: 'trợ lý hội thoại tự động', phonetic: '/ˈtʃætbɒt/', level: 'B2', unit: 'Unit 6: Artificial intelligence' },
                { word: 'facial recognition', meaning: 'công nghệ nhận dạng khuôn mặt', phonetic: '/ˈfeɪʃl ˌrekəɡˈnɪʃn/', level: 'B2', unit: 'Unit 6: Artificial intelligence' },
                { word: 'hands-on', meaning: 'mang tính tương tác thực hành', phonetic: '/ˌhændz ˈɒn/', level: 'B2', unit: 'Unit 6: Artificial intelligence' },
                { word: 'human-like', meaning: 'giống con người (robot/AI)', phonetic: '/ˈhjuːmən laɪk/', level: 'B2', unit: 'Unit 6: Artificial intelligence' },
                { word: 'personalised', meaning: 'được cá nhân hóa theo người dùng', phonetic: '/ˈpɜːsənəlaɪzd/', level: 'B2', unit: 'Unit 6: Artificial intelligence' },
                { word: 'virtual reality', meaning: 'công nghệ thực tế ảo (VR)', phonetic: '/ˌvɜːtʃuəl riˈæləti/', level: 'B2', unit: 'Unit 6: Artificial intelligence' },
                { word: 'milestone', meaning: 'cột mốc tiến bộ công nghệ', phonetic: '/ˈmaɪlstəʊn/', level: 'B2', unit: 'Unit 6: Artificial intelligence' },
                { word: 'imitate', meaning: 'bắt chước, mô phỏng hành vi', phonetic: '/ˈɪmɪteɪt/', level: 'B2', unit: 'Unit 6: Artificial intelligence' },

                // Unit 7: The world of mass media
                { word: 'bias', meaning: 'thiên kiến một chiều (báo chí)', phonetic: '/ˈbaɪəs/', level: 'C1', unit: 'Unit 7: The world of mass media' },
                { word: 'credible', meaning: 'đáng tin cậy, có kiểm chứng', phonetic: '/ˈkredəbl/', level: 'C1', unit: 'Unit 7: The world of mass media' },
                { word: 'fake news', meaning: 'tin giả lan truyền trên mạng', phonetic: '/ˌfeɪk ˈnjuːz/', level: 'B2', unit: 'Unit 7: The world of mass media' },
                { word: 'fact-check', meaning: 'kiểm chứng tính xác thực thông tin', phonetic: '/ˈfækt tʃek/', level: 'C1', unit: 'Unit 7: The world of mass media' },
                { word: 'interactive', meaning: 'có tính tương tác đa chiều', phonetic: '/ˌɪntərˈæktɪv/', level: 'B2', unit: 'Unit 7: The world of mass media' },
                { word: 'mass media', meaning: 'truyền thông đại chúng', phonetic: '/ˌmæs ˈmiːdiə/', level: 'B2', unit: 'Unit 7: The world of mass media' },
                { word: 'broadcast', meaning: 'phát sóng chương trình rộng rãi', phonetic: '/ˈbrɔːdkɑːst/', level: 'B2', unit: 'Unit 7: The world of mass media' },
                { word: 'publicity', meaning: 'sự chú ý của dư luận đại chúng', phonetic: '/pʌbˈlɪsəti/', level: 'B2', unit: 'Unit 7: The world of mass media' },
                { word: 'anonymous', meaning: 'ẩn danh không lộ danh tính', phonetic: '/əˈnɒnɪməs/', level: 'C1', unit: 'Unit 7: The world of mass media' },
                { word: 'misleading', meaning: 'gây hiểu nhầm lệch lạc', phonetic: '/ˌmɪsˈliːdɪŋ/', level: 'C1', unit: 'Unit 7: The world of mass media' },

                // Unit 8: Wildlife conservation
                { word: 'extinct', meaning: 'tuyệt chủng hoàn toàn', phonetic: '/ɪkˈstɪŋkt/', level: 'B2', unit: 'Unit 8: Wildlife conservation' },
                { word: 'critically endangered', meaning: 'cực kỳ nguy cấp (sắp tuyệt chủng)', phonetic: '/ˌkrɪtɪkli ɪnˈdeɪndʒəd/', level: 'C1', unit: 'Unit 8: Wildlife conservation' },
                { word: 'captivity', meaning: 'tình trạng bị nuôi nhốt', phonetic: '/kæpˈtɪvəti/', level: 'C1', unit: 'Unit 8: Wildlife conservation' },
                { word: 'poach', meaning: 'săn trộm động vật hoang dã', phonetic: '/pəʊtʃ/', level: 'C1', unit: 'Unit 8: Wildlife conservation' },
                { word: 'habitat loss', meaning: 'sự mất môi trường sống tự nhiên', phonetic: '/ˈhæbɪtæt lɒs/', level: 'B2', unit: 'Unit 8: Wildlife conservation' },
                { word: 'reintroduce', meaning: 'tái thả về môi trường tự nhiên', phonetic: '/ˌriːɪntrəˈdjuːs/', level: 'C1', unit: 'Unit 8: Wildlife conservation' },
                { word: 'vulnerable', meaning: 'dễ bị tổn thương/suy giảm số lượng', phonetic: '/ˈvʌlnərəbl/', level: 'C1', unit: 'Unit 8: Wildlife conservation' },
                { word: 'coral reef', meaning: 'rạn san hô đại dương', phonetic: '/ˈkɒrəl riːf/', level: 'B2', unit: 'Unit 8: Wildlife conservation' },
                { word: 'spawning ground', meaning: 'bãi đẻ sinh sản tự nhiên', phonetic: '/ˈspɔːnɪŋ ɡraʊnd/', level: 'C1', unit: 'Unit 8: Wildlife conservation' },
                { word: 'marine', meaning: 'thuộc về biển và đại dương', phonetic: '/məˈriːn/', level: 'B2', unit: 'Unit 8: Wildlife conservation' },

                // Unit 9: Career paths
                { word: 'adaptable', meaning: 'dễ thích nghi với thay đổi', phonetic: '/əˈdæptəbl/', level: 'B2', unit: 'Unit 9: Career paths' },
                { word: 'automate', meaning: 'tự động hóa công việc', phonetic: '/ˈɔːtəmeɪt/', level: 'B2', unit: 'Unit 9: Career paths' },
                { word: 'barista', meaning: 'nhân viên pha chế đồ uống chuyên nghiệp', phonetic: '/bəˈriːstə/', level: 'B2', unit: 'Unit 9: Career paths' },
                { word: 'curriculum vitae', meaning: 'hồ sơ lý lịch ứng tuyển (CV)', phonetic: '/kəˌrɪkjələm ˈviːtaɪ/', level: 'B2', unit: 'Unit 9: Career paths' },
                { word: 'obsolete', meaning: 'lỗi thời, không còn được sử dụng', phonetic: '/ˌɒbsəˈliːt/', level: 'C1', unit: 'Unit 9: Career paths' },
                { word: 'passionate', meaning: 'say mê nhiệt huyết (+ about)', phonetic: '/ˈpæʃənət/', level: 'B2', unit: 'Unit 9: Career paths' },
                { word: 'pursue', meaning: 'theo đuổi con đường sự nghiệp', phonetic: '/pəˈsjuː/', level: 'B2', unit: 'Unit 9: Career paths' },
                { word: 'speciality', meaning: 'chuyên môn sở trường riêng', phonetic: '/ˌspeʃiˈæləti/', level: 'C1', unit: 'Unit 9: Career paths' },
                { word: 'keep up with', meaning: 'bắt kịp xu thế mới', phonetic: '/kiːp ʌp wɪð/', level: 'B2', unit: 'Unit 9: Career paths' },
                { word: 'in demand', meaning: 'đang được thị trường săn đón cao', phonetic: '/ɪn dɪˈmɑːnd/', level: 'B2', unit: 'Unit 9: Career paths' },

                // Unit 10: Lifelong learning
                { word: 'lifelong learning', meaning: 'việc học tập suốt đời', phonetic: '/ˌlaɪflɒŋ ˈlɜːnɪŋ/', level: 'B2', unit: 'Unit 10: Lifelong learning' },
                { word: 'brush up on', meaning: 'ôn lại, trau dồi lại kiến thức cũ', phonetic: '/brʌʃ ʌp ɒn/', level: 'C1', unit: 'Unit 10: Lifelong learning' },
                { word: 'boost', meaning: 'tăng cường, thúc đẩy mạnh', phonetic: '/buːst/', level: 'B2', unit: 'Unit 10: Lifelong learning' },
                { word: 'well-rounded', meaning: 'phát triển toàn diện nhiều mặt', phonetic: '/ˌwel ˈraʊndɪd/', level: 'C1', unit: 'Unit 10: Lifelong learning' },
                { word: 'imprisoned', meaning: 'bị giam cầm (trí óc/thân thể)', phonetic: '/ɪmˈprɪznd/', level: 'C1', unit: 'Unit 10: Lifelong learning' },
                { word: 'widen', meaning: 'mở rộng tầm hiểu biết/tầm nhìn', phonetic: '/ˈwaɪdn/', level: 'B2', unit: 'Unit 10: Lifelong learning' },
                { word: 'night school', meaning: 'lớp bổ túc ban đêm cho người đi làm', phonetic: '/ˈnaɪt skuːl/', level: 'B2', unit: 'Unit 10: Lifelong learning' },
                { word: 'self-directed', meaning: 'tự định hướng lộ trình học', phonetic: '/ˌself dɪˈrektɪd/', level: 'C1', unit: 'Unit 10: Lifelong learning' },
                { word: 'relevant', meaning: 'liên quan sát thực tế công việc', phonetic: '/ˈreləvənt/', level: 'B2', unit: 'Unit 10: Lifelong learning' },
                { word: 'hardship', meaning: 'trở ngại khó khăn cần vượt qua', phonetic: '/ˈhɑːdʃɪp/', level: 'B2', unit: 'Unit 10: Lifelong learning' }
            ]
        }
    };

    // =========================================================================
    // ENGINE NHẬN DIỆN THÔNG MINH SÁCH GIÁO KHOA TỪ FILE UPLOAD
    // =========================================================================
    const TextbookCurriculumEngine = {
        data: TEXTBOOK_CURRICULUM_DATA,

        /**
         * Nhận diện file sách giáo khoa từ Tên file hoặc Mẫu văn bản
         * @param {string} fileName - Tên file (VD: 'thuvienhoclieu.com-SGK-Tieng-anh-3-Global-Success-Tap-1.pdf')
         * @param {string} textSample - Mẫu trích xuất văn bản (nếu có)
         */
        matchTextbook(fileName, textSample = '') {
            if (!fileName) return null;
            const normName = fileName.toLowerCase().replace(/[^a-z0-9]/g, ' ').replace(/\s+/g, ' ').trim();
            const rawLower = fileName.toLowerCase();

            // 1. Quét theo aliases chính xác của từng cuốn sách
            for (const key of Object.keys(TEXTBOOK_CURRICULUM_DATA)) {
                const book = TEXTBOOK_CURRICULUM_DATA[key];
                for (const alias of book.aliases) {
                    const normAlias = alias.toLowerCase().replace(/[^a-z0-9]/g, ' ').replace(/\s+/g, ' ').trim();
                    if (normName.includes(normAlias) || rawLower.includes(alias.toLowerCase())) {
                        return { matched: true, book: book, key: key };
                    }
                }
            }

            // 2. Nhận diện theo mẫu: Grade 1-12 + Series + Tập 1/2
            const gradeMatch = rawLower.match(/(?:sgk|tieng[-_\s]?anh|lop|grade)[-_\s]*([1-9]|1[0-2])\b/i) ||
                               rawLower.match(/\b([1-9]|1[0-2])\b.*(?:global[-_\s]?success|sgk)/i);
            
            if (gradeMatch) {
                const gradeNum = parseInt(gradeMatch[1], 10);
                const isTap2 = rawLower.includes('tap-2') || rawLower.includes('tap 2') || rawLower.includes('vol-2') || rawLower.includes('vol 2');
                
                if (gradeNum === 3) {
                    const key = isTap2 ? 'sgk_lop_3_global_success_tap_2' : 'sgk_lop_3_global_success_tap_1';
                    return { matched: true, book: TEXTBOOK_CURRICULUM_DATA[key], key: key };
                }

                // Tìm sách theo Grade
                for (const key of Object.keys(TEXTBOOK_CURRICULUM_DATA)) {
                    const book = TEXTBOOK_CURRICULUM_DATA[key];
                    if (book.grade === gradeNum) {
                        return { matched: true, book: book, key: key };
                    }
                }
            }

            return null;
        },

        getCurriculum(key) {
            return TEXTBOOK_CURRICULUM_DATA[key] || null;
        },

        getAllCurriculums() {
            return Object.values(TEXTBOOK_CURRICULUM_DATA);
        },

        getCurriculumByGrade(grade, vol = 1) {
            for (const key of Object.keys(TEXTBOOK_CURRICULUM_DATA)) {
                const b = TEXTBOOK_CURRICULUM_DATA[key];
                if (b.grade === grade && (!b.volume || b.volume === vol)) {
                    return b;
                }
            }
            return null;
        }
    };

    window.TEXTBOOK_CURRICULUM_DATA = TEXTBOOK_CURRICULUM_DATA;
    window.TextbookCurriculumEngine = TextbookCurriculumEngine;
    console.log('📚 TextbookCurriculumEngine initialized with 12 Grades (Global Success & MoET standard).');
})();
