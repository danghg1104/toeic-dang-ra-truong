#!/usr/bin/env python3
"""
Giai doan H4 Dataset Builder: Generate verified HSK 1-9 Placement Test,
5-Axis Skill Radar mapping, Split-Screen Graded Reading Passages, and
Sentence Reordering / Translation Drills into data/hsk/exams_hsk.json.
"""

import json
import os

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HSK_DIR = os.path.join(ROOT_DIR, "data", "hsk")


def load_json(name: str):
    with open(os.path.join(HSK_DIR, name), "r", encoding="utf-8") as f:
        return json.load(f)


def verify_audio_word(word_map: dict, word: str) -> str:
    item = word_map.get(word)
    if item and item.get("audio"):
        return item["audio"]
    raise ValueError(f"Expected verified native audio for placement word: {word}")


def main() -> None:
    vocab_by_s = {}
    for fn in ("vocab_h1.json", "vocab_h2.json", "vocab_h3.json", "vocab_h4.json", "vocab_h5.json", "vocab_h6.json", "vocab_h7_9.json"):
        for item in load_json(fn):
            vocab_by_s.setdefault(item["s"], item)

    chars_by_c = {c["c"]: c for c in load_json("chars_hsk1_9.json")}
    hsk0 = load_json("hsk0_pinyin.json")
    assert "ma1.mp3" in hsk0["syllables"]["ma"]
    assert "zh" in hsk0["initials"]

    placement_questions = [
        # 3 Listening (verified real human MP3s)
        {
            "id": "p_listen_1", "skill": "listen", "lv": 1,
            "prompt": "Nghe âm tiết Pinyin và chọn đúng thanh điệu vừa nghe:",
            "pinyinAudio": "ma3.mp3",
            "options": ["mā (Thanh 1)", "má (Thanh 2)", "mǎ (Thanh 3)", "mà (Thanh 4)"],
            "answer": 2,
            "explain": "ma3 đọc trầm xuống rồi vút nhẹ lên (Thanh 3 · Thượng thanh)."
        },
        {
            "id": "p_listen_2", "skill": "listen", "lv": 2,
            "prompt": "Nghe từ vựng bản xứ và chọn nghĩa đúng:",
            "wordAudio": verify_audio_word(vocab_by_s, "高兴"),
            "options": ["vui vẻ, phấn khởi (高兴 gāoxìng)", "lo lắng (担心 dānxīn)", "mệt mỏi (累 lèi)", "tức giận (生气 shēngqì)"],
            "answer": 0,
            "explain": "高兴 (gāoxìng · cao hứng) nghĩa là vui mừng, hài lòng."
        },
        {
            "id": "p_listen_3", "skill": "listen", "lv": 4,
            "prompt": "Nghe từ trung cấp HSK 4 và chọn mặt chữ + nghĩa đúng:",
            "wordAudio": verify_audio_word(vocab_by_s, "坚持"),
            "options": ["支持 (zhīchí · ủng hộ)", "坚持 (jiānchí · kiên trì)", "解释 (jiěshì · giải thích)", "经验 (jīngyàn · kinh nghiệm)"],
            "answer": 1,
            "explain": "坚持 (jiānchí · kiên trì) mang nghĩa kiên quyết giữ vững, không bỏ cuộc."
        },
        # 3 Hanzi / Radicals / Han-Viet
        {
            "id": "p_hanzi_1", "skill": "hanzi", "lv": 1,
            "prompt": f"Chữ 「学」 (Hán-Việt: {chars_by_c['学']['hv']}) gồm phần trên là đầu chữ học và bộ dưới nào?",
            "options": ["Bộ 子 (tử — đứa trẻ)", "Bộ 木 (mộc — cây)", "Bộ 水 (thủy — nước)", "Bộ 心 (tâm — tim)"],
            "answer": 0,
            "explain": "学 (học) có bộ 子 (tử) ở phía dưới: đứa trẻ dưới mái nhà chăm chỉ học tập."
        },
        {
            "id": "p_hanzi_2", "skill": "hanzi", "lv": 3,
            "prompt": "Từ cặp chữ đồng thanh bộ thủ: bộ 氵 (ba chấm thủy) thường xuất hiện trong nhóm chữ nào?",
            "options": ["河 (sông), 海 (biển), 洗 (rửa)", "树 (cây), 林 (rừng), 桥 (cầu)", "吃 (ăn), 喝 (uống), 叫 (gọi)", "想 (nghĩ), 忘 (quên), 忙 (bận)"],
            "answer": 0,
            "explain": "Bộ 氵 (thủy) luôn liên quan tới nước: 河 (hà), 海 (hải), 洗 (tẩy/rửa)."
        },
        {
            "id": "p_hanzi_3", "skill": "hanzi", "lv": 6,
            "prompt": f"Âm Hán-Việt của chữ 「爱」 (tổng {chars_by_c['爱']['sc']} nét) và chữ 「国」 là gì?",
            "options": ["Ái & Quốc", "An & Gia", "Ân & Đức", "Ái & Dân"],
            "answer": 0,
            "explain": "爱 (ài) = Ái (yêu thương); 国 (guó) = Quốc (nước nhà)."
        },
        # 4 Vocabulary HSK 1 -> 9 ladder
        {
            "id": "p_vocab_1", "skill": "vocab", "lv": 1,
            "prompt": "Từ 「天气」 (tiānqì) mang nghĩa nào sau đây?",
            "options": ["thời tiết", "thời gian", "không khí", "mùa xuân"],
            "answer": 0,
            "explain": "天气 (tiānqì · thiên khí) = thời tiết (HSK 1)."
        },
        {
            "id": "p_vocab_2", "skill": "vocab", "lv": 3,
            "prompt": "Chọn từ điền hợp lý: 我已经______去北京出差了，下个月才回来。",
            "options": ["决定 (juédìng · quyết định)", "以为 (yǐwéi · tưởng rằng)", "发现 (fāxiàn · phát hiện)", "希望 (xīwàng · hy vọng)"],
            "answer": 0,
            "explain": "决定 (quyết định đi công tác Bắc Kinh, tháng sau mới về)."
        },
        {
            "id": "p_vocab_3", "skill": "vocab", "lv": 5,
            "prompt": "Trong văn cảnh HSK 5, từ 「尽管」 (jǐnguǎn) tương đương liên từ tiếng Việt nào?",
            "options": ["mặc dù / cho dù", "bởi vì", "chỉ cần", "vì vậy"],
            "answer": 0,
            "explain": "尽管……，但是/还是…… = Mặc dù ..., nhưng/vẫn ..."
        },
        {
            "id": "p_vocab_4", "skill": "vocab", "lv": 8,
            "prompt": "Ở trình độ HSK 7–9, thành ngữ 「循序渐进」 (xúnxù jiànjìn) chỉ phương pháp học nào?",
            "options": ["Tuần tự từng bước một, chắc chắn tiến lên", "Học nhồi nhét cấp tốc qua đêm", "Học vẹt không cần hiểu bản chất", "Bỏ qua nền tảng làm ngay đề khó"],
            "answer": 0,
            "explain": "循序渐进 (tuần tự tiệm tiến): đi đúng thứ tự từ gốc lên ngọn để tiến bộ bền vững."
        },
        # 3 Grammar & Sentence Structure
        {
            "id": "p_gram_1", "skill": "grammar", "lv": 2,
            "prompt": "Chọn câu đúng ngữ pháp dùng từ 「正在」 (đang diễn ra):",
            "options": ["我正在看书呢。", "我把看书正在。", "我看书了正在。", "正在看我书。"],
            "answer": 0,
            "explain": "Cấu trúc: Chủ ngữ + 正在 + Động từ + Tân ngữ + (呢)."
        },
        {
            "id": "p_gram_2", "skill": "grammar", "lv": 4,
            "prompt": "Điền đúng câu chữ 「把」 (bǎ): 请你______桌子上的那本书拿给我。",
            "options": ["把", "被", "给", "对"],
            "answer": 0,
            "explain": "Câu chữ 把 đưa tân ngữ xác định (桌子上的那本书) lên trước động từ tác động (拿给我)."
        },
        {
            "id": "p_gram_3", "skill": "grammar", "lv": 7,
            "prompt": "Hoàn thành cặp liên từ trang trọng HSK 7–9: ______半途而废，______再咬牙坚持一下。",
            "options": ["与其……不如……", "哪怕……也……", "既然……就……", "除非……才……"],
            "answer": 0,
            "explain": "与其 A，不如 B (Thà bỏ giữa chừng thì không bằng cố thêm một chút nữa)."
        },
        # 2 Reading & Translation
        {
            "id": "p_read_1", "skill": "read", "lv": 4,
            "prompt": "Đọc đoạn ngắn: 「每天花二十分钟大声朗读课文，坚持三个月后，你会发现自己的语感明显提高了。」 Ý chính của câu là gì?",
            "options": ["Đọc to 20 phút mỗi ngày trong 3 tháng sẽ cải thiện rõ cảm thụ ngôn ngữ.", "Mỗi tuần chỉ cần đọc thầm 20 phút trước khi đi ngủ.", "Nghe nhạc tiếng Trung 3 ngày là nói lưu loát ngay.", "Không nên đọc thành tiếng vì dễ mệt."],
            "answer": 0,
            "explain": "每天二十分钟 (20 phút mỗi ngày) + 大声朗读 (đọc to) + 坚持三个月 (kiên trì 3 tháng) -> 语感明显提高."
        },
        {
            "id": "p_read_2", "skill": "read", "lv": 8,
            "prompt": "Dịch chuẩn câu học thuật HSK 7–9: 「语言学习不仅在于掌握词汇量，更在于在真实语境中灵活运用。」",
            "options": [
                "Việc học ngôn ngữ không chỉ nằm ở số lượng từ vựng mà quan trọng hơn là vận dụng linh hoạt trong ngữ cảnh thật.",
                "Chỉ cần nhớ thật nhiều từ đơn là đủ để giao tiếp chuyên sâu mọi chủ đề.",
                "Ngữ pháp quan trọng hơn từ vựng nhưng không cần luyện trong đời sống.",
                "Học ngoại ngữ chỉ cần dịch từng chữ một từ từ điển."
            ],
            "answer": 0,
            "explain": "不仅在于 A，更在于 B = không chỉ nằm ở A, mà quan trọng hơn ở B (vận dụng linh hoạt trong ngữ cảnh thực tế)."
        }
    ]

    split_passages = [
        {
            "id": "hsk_read_1_2",
            "level": "HSK 1–2 · Sơ cấp",
            "lvNum": 2,
            "title": "Kế hoạch cuối tuần của Tiểu Minh",
            "subtitle": "Chia đôi màn hình · Chạm từng chữ tra Pinyin & Hán-Việt · Bấm xem dẫn chứng",
            "sentences": [
                {"sid": "s1", "zh": "今天是星期六，天气非常晴朗，一点儿也不冷。"},
                {"sid": "s2", "zh": "早上八点，小明跟妈妈一起去超市买水果和牛奶。"},
                {"sid": "s3", "zh": "下午两点，他坐公共汽车去图书馆学习汉语，复习了三十个生词。"},
                {"sid": "s4", "zh": "晚上七点回家后，他用手机听音频练习发音，十点半就睡觉了。"}
            ],
            "questions": [
                {
                    "id": "q1",
                    "prompt": "Thứ Bảy, Tiểu Minh đi siêu thị cùng ai vào lúc 8 giờ sáng?",
                    "options": ["Đi cùng mẹ (妈妈)", "Đi cùng thầy giáo", "Đi một mình", "Đi cùng bạn cùng lớp"],
                    "answer": 0,
                    "evidenceSid": "s2",
                    "explain": "Câu [2] ghi rõ: 小明跟妈妈一起去超市买水果和牛奶 (Tiểu Minh cùng mẹ đi siêu thị mua trái cây và sữa)."
                },
                {
                    "id": "q2",
                    "prompt": "Buổi chiều Tiểu Minh tới thư viện bằng phương tiện gì và làm gì?",
                    "options": ["Đi xe đạp chơi thể thao", "Đi xe buýt, học tiếng Trung & ôn 30 từ mới", "Đi tàu điện ngầm mua sách", "Đi bộ thăm bạn"],
                    "answer": 1,
                    "evidenceSid": "s3",
                    "explain": "Câu [3]: 坐公共汽车 (đi xe buýt) 去图书馆学习汉语，复习了三十个生词 (ôn 30 từ mới)."
                },
                {
                    "id": "q3",
                    "prompt": "Thời tiết hôm Thứ Bảy được mô tả ra sao?",
                    "options": ["Trời mưa rất to", "Nắng đẹp, không lạnh chút nào", "Rất lạnh có tuyết", "Gió lớn âm u"],
                    "answer": 1,
                    "evidenceSid": "s1",
                    "explain": "Câu [1]: 天气非常晴朗，一点儿也不冷 (Thời tiết cực kỳ quang đãng, không lạnh chút nào)."
                }
            ]
        },
        {
            "id": "hsk_read_3_4",
            "level": "HSK 3–4 · Trung cấp",
            "lvNum": 4,
            "title": "Bí quyết ghi nhớ chữ Hán bền vững",
            "subtitle": "Phương pháp chiết tự bộ thủ + Sổ nhắc ôn SRS 1–3–7",
            "sentences": [
                {"sid": "s1", "zh": "很多刚开始学中文的朋友觉得汉字又多又难记，写完很快就忘了。"},
                {"sid": "s2", "zh": "其实，大部分汉字都是由常用的偏旁部首组合而成的，并不是乱画的线条。"},
                {"sid": "s3", "zh": "例如“明”字由太阳的“日”和月亮的“月”组成，合起来就表示光明和明白。"},
                {"sid": "s4", "zh": "只要按照正确的笔顺练习，再配合隔天复习的方法，你的记忆效率一定会提高。"}
            ],
            "questions": [
                {
                    "id": "q1",
                    "prompt": "Tác giả giải thích phần lớn chữ Hán được cấu tạo như thế nào?",
                    "options": ["Vẽ ngẫu hứng các nét tùy ý", "Ghép từ các thiên bàng & bộ thủ thông dụng", "Chỉ dựa vào âm đọc Latin", "Mượn hoàn toàn từ chữ Latin"],
                    "answer": 1,
                    "evidenceSid": "s2",
                    "explain": "Câu [2]: 大部分汉字都是由常用的偏旁部首组合而成的 (phần lớn được ghép từ thiên bàng/bộ thủ quen thuộc)."
                },
                {
                    "id": "q2",
                    "prompt": "Ví dụ chữ 「明」 trong đoạn văn mang logic ghép nghĩa nào?",
                    "options": ["Nhật (日) + Nguyệt (月) cùng tỏa sáng", "Sơn (山) + Thủy (水) tạo phong cảnh", "Nhân (人) + Mộc (木) để nghỉ ngơi", "Khẩu (口) + Điền (田) chỉ ruộng vườn"],
                    "answer": 0,
                    "evidenceSid": "s3",
                    "explain": "Câu [3] giải thích ghép 日 (mặt trời) và 月 (mặt trăng) thành 明 (quang minh, hiểu rõ)."
                },
                {
                    "id": "q3",
                    "prompt": "Để tăng hiệu quả ghi nhớ, câu cuối khuyên người học kết hợp 2 yếu tố nào?",
                    "options": ["Viết đúng bút thuận + ôn tập ngắt quãng", "Đọc thầm không viết bao giờ", "Chỉ học thuộc mặt chữ phồn thể", "Học 100 chữ một lúc không cần ôn lại"],
                    "answer": 0,
                    "evidenceSid": "s4",
                    "explain": "Câu [4]: 按照正确的笔顺练习 (luyện đúng bút thuận) + 隔天复习 (ôn lại cách ngày)."
                }
            ]
        },
        {
            "id": "hsk_read_5_6",
            "level": "HSK 5–6 · Cao trung cấp",
            "lvNum": 6,
            "title": "Thói quen đọc chậm trong thời đại video ngắn",
            "subtitle": "Văn nghị luận xã hội · Tách từ thông minh 42.000 mục từ",
            "sentences": [
                {"sid": "s1", "zh": "在短视频盛行的今天，人们每天习惯用几十秒获取一条信息，注意力变得越来越分散。"},
                {"sid": "s2", "zh": "然而，真正能够培养深度思考能力的，往往是静下心来阅读完整文章的过程。"},
                {"sid": "s3", "zh": "虽然慢阅读在短期内看似耗时，但它能帮助大脑建立严密的逻辑框架。"},
                {"sid": "s4", "zh": "因此，每天留出半小时远离手机屏幕，坚持深度阅读，对个人成长格外重要。"}
            ],
            "questions": [
                {
                    "id": "q1",
                    "prompt": "Theo đoạn [1], video ngắn gây ra hệ quả gì đối với người xem hằng ngày?",
                    "options": ["Tăng khả năng tập trung sâu", "Khiến sự chú ý ngày càng bị phân tán", "Giúp ghi nhớ kiến thức lâu gấp đôi", "Loại bỏ nhu cầu đọc chữ"],
                    "answer": 1,
                    "evidenceSid": "s1",
                    "explain": "Câu [1]: 注意力变得越来越分散 (sự chú ý ngày càng phân tán)."
                },
                {
                    "id": "q2",
                    "prompt": "Dù đọc chậm tưởng tốn thời gian ngắn hạn, lợi ích thật sự được nêu ở câu [3] là gì?",
                    "options": ["Giúp não bộ xây dựng khung tư duy logic chặt chẽ", "Giúp lướt mạng xã hội nhanh hơn", "Thay thế hoàn toàn việc nghe nói", "Giảm lượng từ vựng phải học"],
                    "answer": 0,
                    "evidenceSid": "s3",
                    "explain": "Câu [3]: 帮助大脑建立严密的逻辑框架 (giúp não thiết lập khung logic chặt chẽ)."
                }
            ]
        },
        {
            "id": "hsk_read_7_9",
            "level": "HSK 7–9 · Cao cấp & Học thuật",
            "lvNum": 7,
            "title": "Chuyển đổi số và gìn giữ bản sắc văn hóa",
            "subtitle": "Văn phong học thuật HSK 3.0 bậc cao + câu dịch Việt ↔ Trung",
            "sentences": [
                {"sid": "s1", "zh": "随着人工智能与数字化技术的飞速发展，传统文化遗产的保护迎来了前所未有的机遇。"},
                {"sid": "s2", "zh": "通过高精度三维建模与开源数据库，濒危古籍和民间工艺得以永久保存并面向公众免费开放。"},
                {"sid": "s3", "zh": "值得注意的是，技术只是手段而非目的，如何让年轻一代产生文化认同才是核心所在。"}
            ],
            "questions": [
                {
                    "id": "q1",
                    "prompt": "Cơ sở dữ liệu mở và dựng hình 3D độ nét cao giúp ích gì cho di sản ở câu [2]?",
                    "options": [
                        "Bảo tồn vĩnh viễn cổ thư, nghề truyền thống & mở miễn phí cho công chúng",
                        "Thương mại hóa toàn bộ bảo tàng với giá cao",
                        "Xóa bỏ sách giấy truyền thống hoàn toàn",
                        "Chỉ phục vụ nghiên cứu nội bộ không công khai"
                    ],
                    "answer": 0,
                    "evidenceSid": "s2",
                    "explain": "Câu [2]: 永久保存并面向公众免费开放 (lưu giữ vĩnh viễn và mở miễn phí cho công chúng)."
                },
                {
                    "id": "q2",
                    "prompt": "Câu [3] nhấn mạnh điều gì là 'trọng tâm cốt lõi' (核心所在)?",
                    "options": [
                        "Mua phần cứng đắt tiền nhất",
                        "Công nghệ là mục đích cuối cùng",
                        "Làm sao khơi gợi được sự đồng cảm, bản sắc văn hóa ở thế hệ trẻ",
                        "Hạn chế công chúng tiếp cận tư liệu cổ"
                    ],
                    "answer": 2,
                    "evidenceSid": "s3",
                    "explain": "Câu [3]: 技术只是手段而非目的 (công nghệ chỉ là phương tiện), 让年轻一代产生文化认同才是核心所在 (tạo sự gắn kết bản sắc nơi thế hệ trẻ mới là cốt lõi)."
                }
            ]
        }
    ]

    sentence_drills = [
        {
            "id": "ord_1", "lv": 1,
            "viPrompt": "Xếp câu: Ngày mai tôi đi Bắc Kinh học tiếng Hán.",
            "tokens": ["我", "明天", "去", "北京", "学习", "汉语。"],
            "answer": "我明天去北京学习汉语。",
            "explain": "Trật tự chuẩn: Chủ ngữ (我) + Thời gian (明天) + Động từ hướng (去北京) + Mục đích (学习汉语)."
        },
        {
            "id": "ord_2", "lv": 3,
            "viPrompt": "Xếp câu chữ 把: Bạn hãy dọn sạch căn phòng một chút nhé.",
            "tokens": ["你", "把", "房间", "打扫", "干净", "吧。"],
            "answer": "你把房间打扫干净吧。",
            "explain": "Câu chữ 把: Chủ ngữ + 把 + Tân ngữ (房间) + Động từ (打扫) + Bổ ngữ kết quả (干净)."
        },
        {
            "id": "ord_3", "lv": 5,
            "viPrompt": "Xếp câu: Mặc dù nhiệm vụ lần này rất khó, chúng tôi vẫn kiên trì hoàn thành.",
            "tokens": ["虽然", "这次任务", "很难，", "但是", "我们还是", "坚持完成了。"],
            "answer": "虽然这次任务很难，但是我们还是坚持完成了。",
            "explain": "Cặp quan hệ từ nhượng bộ: 虽然……，但是……还是……"
        },
        {
            "id": "ord_4", "lv": 8,
            "viPrompt": "Luyện dịch Việt → Trung (HSK 7–9): Công nghệ chỉ là phương tiện chứ không phải mục đích cuối cùng.",
            "tokens": ["技术", "只是", "手段", "而非", "最终", "目的。"],
            "answer": "技术只是手段而非最终目的。",
            "explain": "Cấu trúc trang trọng: ……只是 A 而非 B (…chỉ là A chứ không phải B)."
        }
    ]

    out = {
        "schemaVersion": "1.0.0",
        "placementTest": placement_questions,
        "splitPassages": split_passages,
        "sentenceDrills": sentence_drills
    }
    out_fp = os.path.join(HSK_DIR, "exams_hsk.json")
    with open(out_fp, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, separators=(",", ":"))
    print(f"EXAMS_HSK_COMPILED: placement={len(placement_questions)} passages={len(split_passages)} drills={len(sentence_drills)} size={os.path.getsize(out_fp)}B")


if __name__ == "__main__":
    main()
