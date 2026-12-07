#!/usr/bin/env python3
"""
Giai doan H1 Compiler: Compile curated HSK 0-9 data from data/hsk_raw/
into compact, lazy-loadable production JSON bundles in data/hsk/.
"""

import csv
import json
import os
import re
import unicodedata

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW_DIR = os.path.join(ROOT_DIR, "data", "hsk_raw")
OUT_DIR = os.path.join(ROOT_DIR, "data", "hsk")

TONE_MAP = {
    "ā": ("a", "1"), "á": ("a", "2"), "ǎ": ("a", "3"), "à": ("a", "4"),
    "ē": ("e", "1"), "é": ("e", "2"), "ě": ("e", "3"), "è": ("e", "4"),
    "ī": ("i", "1"), "í": ("i", "2"), "ǐ": ("i", "3"), "ì": ("i", "4"),
    "ō": ("o", "1"), "ó": ("o", "2"), "ǒ": ("o", "3"), "ò": ("o", "4"),
    "ū": ("u", "1"), "ú": ("u", "2"), "ǔ": ("u", "3"), "ù": ("u", "4"),
    "ǖ": ("v", "1"), "ǘ": ("v", "2"), "ǚ": ("v", "3"), "ǜ": ("v", "4"),
    "ü": ("v", ""), "ń": ("n", "2"), "ň": ("n", "3"), "ǹ": ("n", "4"),
}

CEDICT_RE = re.compile(r"^(\S+)\s+(\S+)\s+\[([^\]]+)\]\s+/(.+)/\s*$")
CJK_RE = re.compile(r"[\u4e00-\u9fff\u3400-\u4dbf]")


def strip_pinyin_tones(pinyin: str) -> str:
    out = []
    for ch in pinyin.lower():
        if ch in TONE_MAP:
            out.append(TONE_MAP[ch][0])
        elif ch.isalpha():
            out.append(ch)
    return "".join(out)


def cedict_num_norm(num_py: str) -> str:
    return re.sub(r"[^a-z0-9]+", "", num_py.lower().replace("u:", "v"))


def is_cjk_char(ch: str) -> bool:
    return bool(CJK_RE.match(ch))


def parse_level(raw_val) -> int:
    s = str(raw_val or "").strip()
    if not s:
        return 0
    if "7" in s:
        return 7
    m = re.search(r"\d+", s)
    return int(m.group(0)) if m else 0


def load_hanviet_map() -> dict[str, str]:
    hv_map: dict[str, str] = {}

    # 1. Official Unicode Unihan_Readings.txt (kVietnamese)
    unihan_fp = os.path.join(RAW_DIR, "dict", "unihan", "Unihan_Readings.txt")
    with open(unihan_fp, "r", encoding="utf-8") as f:
        for line in f:
            if "\tkVietnamese\t" not in line:
                continue
            parts = line.rstrip("\n").split("\t")
            if len(parts) < 3 or not parts[0].startswith("U+"):
                continue
            cp = int(parts[0][2:], 16)
            ch = chr(cp)
            val = parts[2].split()[0].strip()
            if val:
                hv_map[ch] = val

    # 2. xue-hanzi kVietnamese + curated overrides
    kv_json = os.path.join(RAW_DIR, "dict", "xue-hanzi", "src", "data", "kVietnamese.json")
    if os.path.isfile(kv_json):
        with open(kv_json, "r", encoding="utf-8") as f:
            kv_data = json.load(f)
        for ch, readings in kv_data.items():
            if ch not in hv_map and isinstance(readings, list) and readings:
                hv_map[ch] = readings[0].strip()

    ov_json = os.path.join(RAW_DIR, "dict", "xue-hanzi", "src", "data", "sinoViet-overrides.json")
    if os.path.isfile(ov_json):
        with open(ov_json, "r", encoding="utf-8") as f:
            ov_data = json.load(f)
        for ch, readings in ov_data.items():
            if isinstance(readings, list) and readings:
                hv_map[ch] = readings[0].strip()
            elif isinstance(readings, str) and readings.strip():
                hv_map[ch] = readings.strip()

    return hv_map


def clean_glosses(raw_slash: str, max_items: int = 3) -> str:
    items = []
    seen = set()
    skip_prefixes = (
        "variant of ", "old variant of ", "see ", "used in ",
        "Biến thể của ", "xem ", "dùng trong ", "họ ", "surname "
    )
    for part in raw_slash.split("/"):
        s = re.sub(r"\s+", " ", part).strip()
        if not s:
            continue
        low = s.lower()
        if any(low.startswith(p.lower()) for p in skip_prefixes):
            continue
        if len(s) > 120:
            s = s[:117].rstrip() + "..."
        if low not in seen:
            seen.add(low)
            items.append(s)
        if len(items) >= max_items:
            break
    if not items:
        fallback = [re.sub(r"\s+", " ", p).strip() for p in raw_slash.split("/") if p.strip()]
        items = fallback[:max_items]
    return "; ".join(items)


def load_dict_file(fp: str) -> tuple[dict[tuple[str, str], str], dict[str, tuple[str, str, str]]]:
    """Return {(simp, num_norm): gloss} and {simp: (trad, pinyin_num, gloss)} strictly preferring common words over surnames/bound uses."""
    by_exact_flagged: dict[tuple[str, str], tuple[bool, str]] = {}
    by_simp: dict[str, tuple[str, str, str]] = {}
    by_simp_flagged: dict[str, bool] = {}

    with open(fp, "r", encoding="utf-8", errors="replace") as f:
        for line in f:
            if not line or line[0] == "#":
                continue
            m = CEDICT_RE.match(line)
            if not m:
                continue
            trad, simp, py_num, raw_gloss = m.groups()
            gloss = clean_glosses(raw_gloss)
            if not gloss:
                continue
            low_g = gloss.lower()
            is_proper = py_num[:1].isupper() or low_g.startswith(("họ ", "surname ", "dùng trong ", "used in ", "variant of ", "biến thể của "))

            key_num = cedict_num_norm(py_num)
            key_plain = re.sub(r"[1-5]", "", key_num)
            for k in ((simp, key_num), (simp, key_plain)):
                prev = by_exact_flagged.get(k)
                if prev is None or (prev[0] and not is_proper):
                    by_exact_flagged[k] = (is_proper, gloss)

            prev_is_proper = by_simp_flagged.get(simp, True)
            if simp not in by_simp or (prev_is_proper and not is_proper):
                by_simp[simp] = (trad, py_num, gloss)
                by_simp_flagged[simp] = is_proper

    by_exact = {k: v[1] for k, v in by_exact_flagged.items()}
    return by_exact, by_simp


def word_hanviet(simp: str, trad: str, hv_map: dict[str, str]) -> str:
    sylls = []
    # Match char-by-char so Simplified maps cleanly through its Traditional pair
    for idx, ch in enumerate(simp):
        if not is_cjk_char(ch):
            continue
        t_ch = trad[idx] if idx < len(trad) else ch
        reading = hv_map.get(ch) or hv_map.get(t_ch)
        if reading:
            sylls.append(reading)
    return " ".join(sylls)


def build_audio_index() -> dict[str, str]:
    idx: dict[str, str] = {}
    cmn_dir = os.path.join(RAW_DIR, "audio", "audio-cmn-64k", "64k")
    if os.path.isdir(cmn_dir):
        for fn in os.listdir(cmn_dir):
            if fn.startswith("cmn-") and fn.endswith(".mp3"):
                word = fn[4:-4]
                idx.setdefault(word, fn)
        hsk_dir = os.path.join(cmn_dir, "hsk")
        if os.path.isdir(hsk_dir):
            for fn in os.listdir(hsk_dir):
                if fn.startswith("cmn-") and fn.endswith(".mp3"):
                    word = fn[4:-4]
                    idx.setdefault(word, f"hsk/{fn}")
    return idx


def compile_hsk0_pinyin() -> dict:
    py_dir = os.path.join(RAW_DIR, "audio", "mp3-chinese-pinyin", "mp3")
    avail_mp3 = sorted(fn for fn in os.listdir(py_dir) if fn.endswith(".mp3")) if os.path.isdir(py_dir) else []
    syll_map: dict[str, list[str]] = {}
    for fn in avail_mp3:
        m = re.match(r"^([a-züv]+)([1-5])\.mp3$", fn, re.I)
        if not m:
            continue
        base, tone = m.group(1).lower(), m.group(2)
        syll_map.setdefault(base, []).append(f"{base}{tone}.mp3")

    cmn_syll_dir = os.path.join(RAW_DIR, "audio", "audio-cmn-64k", "64k", "syllabs")
    cmn_syll_count = len([fn for fn in os.listdir(cmn_syll_dir) if fn.endswith(".mp3")]) if os.path.isdir(cmn_syll_dir) else 0

    return {
        "title": "HSK 0 · Nhập môn Pinyin & Thanh điệu Quan Thoại",
        "initials": ["b", "p", "m", "f", "d", "t", "n", "l", "g", "k", "h", "j", "q", "x", "zh", "ch", "sh", "r", "z", "c", "s", "y", "w"],
        "finals": ["a", "o", "e", "i", "u", "ü", "ai", "ei", "ao", "ou", "an", "en", "ang", "eng", "ong", "ia", "ie", "iao", "iou", "ian", "in", "iang", "ing", "iong", "ua", "uo", "uai", "ui", "uan", "un", "uang", "ueng", "üe", "üan", "ün", "er"],
        "tones": [
            {"id": 1, "name": "Thanh 1 (Âm bình)", "mark": "ˉ", "contour": "55", "desc": "Cao và ngang đều như tiếng ngân (mā — mẹ)"},
            {"id": 2, "name": "Thanh 2 (Dương bình)", "mark": "ˊ", "contour": "35", "desc": "Đi lên dứt khoát gần giống dấu sắc/hỏi (má — cây gai)"},
            {"id": 3, "name": "Thanh 3 (Thượng thanh)", "mark": "ˇ", "contour": "214", "desc": "Hạ thấp xuống rồi cong lên nhẹ (mǎ — con ngựa)"},
            {"id": 4, "name": "Thanh 4 (Khứ thanh)", "mark": "ˋ", "contour": "51", "desc": "Rơi nhanh từ cao xuống thấp dứt khoát (mà — mắng)"},
            {"id": 5, "name": "Khinh thanh (Thanh nhẹ)", "mark": "", "contour": "0", "desc": "Đọc rất nhẹ và ngắn không dấu (ma — trợ từ nghi vấn)"}
        ],
        "confusionPairs": [
            {"id": "zh_z", "label": "Cong lưỡi (zh/ch/sh/r) vs Đầu lưỡi (z/c/s)", "pairs": [["zhi1", "zi1"], ["chi1", "ci1"], ["shi1", "si1"], ["zhao3", "zao3"], ["chang2", "cang2"], ["shan1", "san1"]]},
            {"id": "jqx", "label": "Nhóm mặt lưỡi bật hơi (j/q/x)", "pairs": [["ji1", "qi1", "xi1"], ["jia1", "qia1", "xia1"], ["ju1", "qu1", "xu1"]]},
            {"id": "asp", "label": "Bật hơi vs Không bật hơi (b/p · d/t · g/k)", "pairs": [["ba1", "pa1"], ["da4", "ta4"], ["ge1", "ke1"], ["bo1", "po1"]]},
            {"id": "t2_t3", "label": "Bẫy Thanh 2 vs Thanh 3", "pairs": [["ma2", "ma3"], ["yi2", "yi3"], ["mai2", "mai3"], ["hao2", "hao3"], ["shui2", "shui3"]]}
        ],
        "syllableCount": len(syll_map),
        "audioFileCount": len(avail_mp3),
        "cmnSyllabsExtraCount": cmn_syll_count,
        "syllables": {k: sorted(v) for k, v in sorted(syll_map.items())},
    }


def compile_hsk_vocab_and_2025(cv_exact, cv_simp, ce_exact, ce_simp, hv_map, audio_idx):
    # Map simplified -> New HSK 2025 tier (1..7 where 7 = HSK 7-9)
    lv25_map: dict[str, int] = {}
    all_2025_fp = os.path.join(RAW_DIR, "vocab", "HSK-3.0-krmanik", "New HSK (2025)", "hsk_all_words.json")
    with open(all_2025_fp, "r", encoding="utf-8") as f:
        data_25 = json.load(f)
    for k, words in data_25.items():
        tier = 7 if "7" in k else int(re.search(r"\d+", k).group(0))
        for w in words:
            lv25_map.setdefault(w, tier)

    # Frequency lookup from complete-hsk-vocabulary
    freq_map: dict[str, int] = {}
    comp_fp = os.path.join(RAW_DIR, "vocab", "complete-hsk-vocabulary", "complete.json")
    with open(comp_fp, "r", encoding="utf-8") as f:
        comp_list = json.load(f)
    for item in comp_list:
        s = item.get("simplified")
        fr = item.get("frequency")
        if s and isinstance(fr, int):
            freq_map[s] = fr

    tiers: dict[str, list[dict]] = {f"h{i}": [] for i in range(1, 7)}
    tiers["h7_9"] = []
    hsk_dict_entries: dict[str, list] = {}

    csv_fp = os.path.join(RAW_DIR, "vocab", "hsk30-ivankra", "hsk30.csv")
    with open(csv_fp, "r", encoding="utf-8") as f:
        for row in csv.DictReader(f):
            raw_s = (row.get("Simplified") or "").strip()
            raw_t = (row.get("Traditional") or raw_s).strip()
            raw_p = (row.get("Pinyin") or "").strip()
            if not raw_s:
                continue

            s_parts = [x.strip() for x in raw_s.split("|") if x.strip()]
            t_parts = [x.strip() for x in raw_t.split("|") if x.strip()]
            p_parts = [x.strip() for x in raw_p.split("|") if x.strip()]

            head_s = s_parts[0]
            head_t = t_parts[0] if t_parts else head_s
            head_p = p_parts[0] if p_parts else raw_p
            clean_s = re.sub(r"[（(][^）)]*[）)]", "", head_s).strip() or head_s
            clean_t = re.sub(r"[（(][^）)]*[）)]", "", head_t).strip() or head_t

            lv_int = parse_level(row["Level"])
            tier_key = "h7_9" if lv_int >= 7 else f"h{lv_int}"
            p_plain = strip_pinyin_tones(head_p)

            # Lookup Vietnamese gloss (exact -> plain -> headword -> CVDICT)
            vi = (
                cv_exact.get((clean_s, p_plain))
                or (cv_simp[clean_s][2] if clean_s in cv_simp else "")
            )
            en = (
                ce_exact.get((clean_s, p_plain))
                or (ce_simp[clean_s][2] if clean_s in ce_simp else "")
            )
            hv = word_hanviet(clean_s, clean_t, hv_map)
            audio = audio_idx.get(clean_s) or audio_idx.get(head_s) or ""

            entry = {
                "id": row["ID"],
                "s": clean_s,
                "t": clean_t if clean_t != clean_s else "",
                "p": head_p,
                "pos": (row.get("POS") or "").strip(),
                "lv": lv_int,
                "lv25": lv25_map.get(clean_s, 0),
                "hv": hv,
                "vi": vi,
                "en": en,
            }
            if len(s_parts) > 1:
                entry["vars"] = s_parts[1:]
            if audio:
                entry["audio"] = audio
            if clean_s in freq_map:
                entry["freq"] = freq_map[clean_s]

            tiers[tier_key].append(entry)
            if clean_s not in hsk_dict_entries:
                hsk_dict_entries[clean_s] = [head_p, hv, vi or en, lv_int]
            for v in s_parts[1:]:
                v_clean = re.sub(r"[（(][^）)]*[）)]", "", v).strip()
                if v_clean and v_clean not in hsk_dict_entries:
                    hsk_dict_entries[v_clean] = [p_parts[1] if len(p_parts) > 1 else head_p, word_hanviet(v_clean, v_clean, hv_map), vi or en, lv_int]

    return tiers, hsk_dict_entries


def compile_chars_and_strokes(hv_map: dict[str, str], audio_idx: dict[str, str]) -> tuple[list[dict], dict[str, dict]]:
    mmh_dict: dict[str, dict] = {}
    mmh_fp = os.path.join(RAW_DIR, "strokes", "makemeahanzi", "dictionary.txt")
    with open(mmh_fp, "r", encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if not line:
                continue
            obj = json.loads(line)
            ch = obj.get("character")
            if ch:
                mmh_dict[ch] = obj

    stroke_dir = os.path.join(RAW_DIR, "strokes", "hanzi-writer-data", "data")
    chars_out: list[dict] = []
    stroke_bundles: dict[str, dict] = {f"h{i}": {} for i in range(1, 7)}
    stroke_bundles["h7_9"] = {}

    csv_fp = os.path.join(RAW_DIR, "vocab", "hsk30-ivankra", "hsk30-chars.csv")
    with open(csv_fp, "r", encoding="utf-8") as f:
        for row in csv.DictReader(f):
            ch = row["Hanzi"].strip()
            trad = (row.get("Traditional") or ch).strip()
            lv = parse_level(row["Level"])
            wlv = parse_level(row["WritingLevel"])
            freq = int(row.get("Freq") or 0)
            ex = [e.strip() for e in (row.get("Examples") or "").split() if e.strip()]

            mmh = mmh_dict.get(ch) or mmh_dict.get(trad) or {}
            hv = hv_map.get(ch) or hv_map.get(trad) or ""
            py = (mmh.get("pinyin") or [""])[0]
            rad = mmh.get("radical") or ""
            decomp = mmh.get("decomposition") or ""
            def_en = mmh.get("definition") or ""

            hw_fp = os.path.join(stroke_dir, f"{ch}.json")
            if not os.path.isfile(hw_fp) and trad != ch:
                hw_fp = os.path.join(stroke_dir, f"{trad}.json")

            stroke_cnt = 0
            rad_strokes = []
            tier_key = "h7_9" if lv >= 7 else f"h{lv}"
            if os.path.isfile(hw_fp):
                with open(hw_fp, "r", encoding="utf-8") as sf:
                    s_obj = json.load(sf)
                stroke_cnt = len(s_obj.get("strokes") or [])
                rad_strokes = s_obj.get("radStrokes") or []
                stroke_bundles[tier_key][ch] = {
                    "strokes": s_obj.get("strokes") or [],
                    "medians": s_obj.get("medians") or [],
                    **({"radStrokes": rad_strokes} if rad_strokes else {}),
                }

            rec = {
                "c": ch,
                "lv": lv,
                "wlv": wlv,
                "hv": hv,
                "p": py,
                "rad": rad,
                "dec": decomp,
                "sc": stroke_cnt,
                "hasStroke": stroke_cnt > 0,
                "freq": freq,
                "ex": ex[:4],
            }
            if trad != ch:
                rec["t"] = trad
            if def_en:
                rec["en"] = def_en
            if ch in audio_idx:
                rec["audio"] = audio_idx[ch]
            etym = mmh.get("etymology")
            if isinstance(etym, dict) and etym.get("hint"):
                rec["hint"] = etym.get("hint")
            chars_out.append(rec)

    return chars_out, stroke_bundles


def compile_grammar() -> list[dict]:
    grammar_fp = os.path.join(RAW_DIR, "vocab", "hsk30-ivankra", "hsk30-grammar.csv")
    out = []
    with open(grammar_fp, "r", encoding="utf-8") as f:
        for row in csv.DictReader(f):
            out.append({
                "no": int(row["No"]),
                "lv": parse_level(row["Level"]),
                "group": row["Group"].strip(),
                "category": row["Category"].strip(),
                "details": row["Details"].strip(),
                "content": row["Content"].strip(),
            })
    return out


def compile_trie_dictionary(hsk_dict: dict[str, list], cv_simp: dict, ce_simp: dict, hv_map: dict, max_total: int = 42000) -> dict[str, list]:
    """Combine all HSK terms + top clean Chinese-Vietnamese entries for zero-API longest-match segmentation."""
    combined = dict(hsk_dict)
    # Add frequent/clean 1-4 char CJK words from CVDICT that don't have junk ASCII/slang tags
    for simp, (trad, py_num, gloss) in cv_simp.items():
        if len(combined) >= max_total:
            break
        if simp in combined:
            continue
        if not (1 <= len(simp) <= 4):
            continue
        if not all(is_cjk_char(ch) for ch in simp):
            continue
        if "(tên riêng)" in gloss.lower() or "tên họ" in gloss.lower():
            continue
        hv = word_hanviet(simp, trad, hv_map)
        combined[simp] = [py_num, hv, gloss, 0]
    return combined


def write_json(fp: str, payload) -> int:
    with open(fp, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, separators=(",", ":"))
    return os.path.getsize(fp)


def main() -> None:
    os.makedirs(OUT_DIR, exist_ok=True)
    print("[H1] Loading Hán-Việt Unihan + overrides...", flush=True)
    hv_map = load_hanviet_map()
    print(f"[H1] Hán-Việt chars loaded: {len(hv_map)}", flush=True)

    print("[H1] Indexing CVDICT & CC-CEDICT...", flush=True)
    cv_exact, cv_simp = load_dict_file(os.path.join(RAW_DIR, "dict", "CVDICT", "CVDICT.u8"))
    ce_exact, ce_simp = load_dict_file(os.path.join(RAW_DIR, "dict", "cc-cedict", "cedict_ts.u8"))
    audio_idx = build_audio_index()
    print(f"[H1] CVDICT={len(cv_simp)} words | CC-CEDICT={len(ce_simp)} words | Audio words={len(audio_idx)}", flush=True)

    sizes = {}
    hsk0 = compile_hsk0_pinyin()
    sizes["hsk0_pinyin.json"] = write_json(os.path.join(OUT_DIR, "hsk0_pinyin.json"), hsk0)

    tiers, hsk_dict = compile_hsk_vocab_and_2025(cv_exact, cv_simp, ce_exact, ce_simp, hv_map, audio_idx)
    total_vocab = 0
    vi_covered = 0
    hv_covered = 0
    audio_covered = 0
    tier_stats = {}
    for t_key, items in tiers.items():
        fn = f"vocab_{t_key}.json"
        sizes[fn] = write_json(os.path.join(OUT_DIR, fn), items)
        total_vocab += len(items)
        vi_covered += sum(1 for x in items if x["vi"])
        hv_covered += sum(1 for x in items if x["hv"])
        audio_covered += sum(1 for x in items if x.get("audio"))
        tier_stats[t_key] = len(items)

    chars_out, stroke_bundles = compile_chars_and_strokes(hv_map, audio_idx)
    sizes["chars_hsk1_9.json"] = write_json(os.path.join(OUT_DIR, "chars_hsk1_9.json"), chars_out)
    stroke_total_chars = 0
    for s_key, bundle in stroke_bundles.items():
        fn = f"strokes_{s_key}.json"
        sizes[fn] = write_json(os.path.join(OUT_DIR, fn), bundle)
        stroke_total_chars += len(bundle)

    grammar_out = compile_grammar()
    sizes["grammar_h1_9.json"] = write_json(os.path.join(OUT_DIR, "grammar_h1_9.json"), grammar_out)

    trie_dict = compile_trie_dictionary(hsk_dict, cv_simp, ce_simp, hv_map)
    sizes["dict_zh_vi.json"] = write_json(os.path.join(OUT_DIR, "dict_zh_vi.json"), trie_dict)

    meta = {
        "schemaVersion": "1.0.0",
        "standard": "HSK 3.0 (GF0025-2021) + New HSK 2025 cross-tag",
        "hsk0Syllables": hsk0["syllableCount"],
        "hsk0AudioFiles": hsk0["audioFileCount"],
        "vocabTotal": total_vocab,
        "vocabByTier": tier_stats,
        "vocabCoverage": {
            "vietnameseGloss": vi_covered,
            "hanViet": hv_covered,
            "nativeAudio": audio_covered,
        },
        "charsTotal": len(chars_out),
        "charsWithStrokeData": stroke_total_chars,
        "grammarPoints": len(grammar_out),
        "dictionaryEntries": len(trie_dict),
        "bundleBytes": sizes,
        "totalCompiledMb": round(sum(sizes.values()) / (1024 * 1024), 2),
        "attributions": [
            {"source": "complete-hsk-vocabulary & ivankra/hsk30 & krmanik/HSK-3.0", "license": "MIT"},
            {"source": "CC-CEDICT & CVDICT", "license": "CC BY-SA 4.0"},
            {"source": "Make Me a Hanzi & hanzi-writer-data", "license": "Arphic Public License + LGPL-3.0"},
            {"source": "mp3-chinese-pinyin-sound", "license": "Unlicense (Public Domain)"},
            {"source": "hugolpz/audio-cmn (64k native Mandarin audio)", "license": "CC BY-SA"},
        ],
    }
    sizes["meta.json"] = write_json(os.path.join(OUT_DIR, "meta.json"), meta)
    print(json.dumps(meta, indent=2, ensure_ascii=False))


if __name__ == "__main__":
    main()
