#!/usr/bin/env python3
"""
Download & verify open-licensed (CC-BY / CC0) human English audio recordings
from Tatoeba for CEFR A1-B2 listening practice.
Strict license gate: rejects missing, unknown, or non-commercial (NC) licenses.
"""

import bz2
import hashlib
import json
import os
import re
import time
import urllib.request
from datetime import datetime, timezone

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AUDIO_DIR = os.path.join(ROOT, "assets", "cefr", "audio")
MANIFEST_PATH = os.path.join(ROOT, "assets", "cefr", "open_audio_manifest.json")
EXPORT_URL = "https://downloads.tatoeba.org/exports/per_language/eng/eng_sentences_with_audio.tsv.bz2"
SENTENCE_API = "https://tatoeba.org/en/api_v0/sentence/{sid}"
AUDIO_DL_URL = "https://tatoeba.org/audio/download/{aid}"
UA = "StudyStudio-OpenAudioImporter/1.0 (+https://vient-u.onrender.com)"

LICENSE_RE = re.compile(r"^(?:CC[- ]?BY(?:\s+\d\.\d(?:\s+[A-Z]{2})?)?|CC0(?:\s+\d\.\d)?)$", re.IGNORECASE)
SAFE_TEXT_RE = re.compile(r"^[A-Za-z0-9 ,.;:?!'\"()-]+$")
BLOCKED_TERMS_RE = re.compile(
    r"\b(?:globasa|esperanto|transgender|hormone|trans\s+women|dumb|idiot|stupid|beer|alcohol|wine|drunk|smoking|smoke|cigarette|gluteus|cheekiest|bomb|atomic|kill|murder|died|death|dead|gun|weapon|suicide|sex|naked|drug|prison|blood|war|nazi|racist|hate|swear|hell|damn|prostitut\w*|ass)\b",
    re.IGNORECASE,
)
TARGET_PER_LEVEL = 6
LEVELS = ("A1", "A2", "B1", "B2")


def fetch_bytes(url: str, timeout: int = 25) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read()


def is_commercial_open_license(lic: str) -> bool:
    clean = (lic or "").strip()
    if not clean or clean in ("\\N", "null", "None"):
        return False
    if "NC" in clean.upper() or "ND" in clean.upper():
        return False
    return bool(LICENSE_RE.match(clean))


def is_valid_mp3(data: bytes) -> bool:
    if len(data) < 2500:
        return False
    if data[:3] == b"ID3":
        return True
    if len(data) >= 2 and data[0] == 0xFF and (data[1] & 0xE0) == 0xE0:
        return True
    return False


def classify_cefr_level(text: str) -> str | None:
    if not text or not SAFE_TEXT_RE.match(text) or "..." in text:
        return None
    if BLOCKED_TERMS_RE.search(text):
        return None
    words = re.findall(r"[A-Za-z]+(?:'[A-Za-z]+)?", text)
    n = len(words)
    if n < 5 or n > 28:
        return None
    avg_len = sum(len(w) for w in words) / n
    if 5 <= n <= 8 and avg_len <= 4.4:
        return "A1"
    if 7 <= n <= 11 and avg_len <= 4.9:
        return "A2"
    if 9 <= n <= 15 and avg_len <= 5.4:
        return "B1"
    if n >= 12 and avg_len >= 4.5:
        return "B2"
    return None


def main() -> None:
    os.makedirs(AUDIO_DIR, exist_ok=True)
    print(f"[open-audio] Downloading {EXPORT_URL}...")
    raw_bz2 = fetch_bytes(EXPORT_URL, timeout=60)
    tsv_text = bz2.decompress(raw_bz2).decode("utf-8", errors="replace")

    candidates = []
    seen_aid = set()
    for line in tsv_text.splitlines():
        parts = line.split("\t")
        if len(parts) < 4:
            continue
        sid = parts[0].strip()
        aid = parts[1].strip() if len(parts) >= 2 else ""
        author = parts[2].strip() if len(parts) >= 3 else ""
        lic = parts[3].strip() if len(parts) >= 4 else ""
        attr_url = parts[4].strip() if len(parts) >= 5 else ""
        if not sid.isdigit() or not aid.isdigit():
            continue
        if not is_commercial_open_license(lic):
            continue
        if aid in seen_aid:
            continue
        seen_aid.add(aid)
        candidates.append({
            "sid": int(sid),
            "aid": int(aid),
            "author": author or "TatoebaContributor",
            "license": lic,
            "attributionUrl": "" if attr_url in ("", "\\N", "null") else attr_url,
        })

    print(f"[open-audio] Commercial CC-BY/CC0 audio candidates found: {len(candidates)}")
    if len(candidates) < 24:
        raise RuntimeError(f"Too few open-licensed Tatoeba audio candidates: {len(candidates)}")

    # Clean old MP3s so disk matches manifest 1-to-1
    for existing in os.listdir(AUDIO_DIR):
        if existing.endswith(".mp3"):
            try:
                os.remove(os.path.join(AUDIO_DIR, existing))
            except OSError:
                pass

    buckets = {lvl: [] for lvl in LEVELS}
    author_counts = {}
    used_sentences = set()

    def try_ingest(cand, allowed_levels=None):
        if author_counts.get(cand["author"], 0) >= 12:
            return
        if cand["sid"] in used_sentences:
            return
        try:
            sent_raw = fetch_bytes(SENTENCE_API.format(sid=cand["sid"]), timeout=12)
            sent_json = json.loads(sent_raw.decode("utf-8"))
        except Exception:
            return
        text = re.sub(r"\s+", " ", str(sent_json.get("text") or "").strip())
        lvl = classify_cefr_level(text)
        if not lvl:
            return
        if allowed_levels and lvl not in allowed_levels:
            return
        if len(buckets[lvl]) >= TARGET_PER_LEVEL:
            return

        mp3_name = f"tatoeba_{cand['aid']}.mp3"
        mp3_rel = f"assets/cefr/audio/{mp3_name}"
        mp3_abs = os.path.join(AUDIO_DIR, mp3_name)
        try:
            audio_bytes = fetch_bytes(AUDIO_DL_URL.format(aid=cand["aid"]), timeout=15)
        except Exception:
            return
        if not is_valid_mp3(audio_bytes):
            return

        with open(mp3_abs, "wb") as f:
            f.write(audio_bytes)

        sha256 = hashlib.sha256(audio_bytes).hexdigest()
        attr_url = cand["attributionUrl"] or f"https://tatoeba.org/en/sentences/show/{cand['sid']}"
        short_title = text if len(text) <= 58 else text[:55].rstrip() + "..."

        buckets[lvl].append({
            "key": f"open_{lvl.lower()}_tatoeba_{cand['aid']}",
            "level": lvl,
            "title": short_title,
            "blurb": f"Giọng người thật bản xứ (Tatoeba · {cand['license']}) — Nghe & Shadowing chuẩn {lvl}.",
            "audioFile": mp3_rel,
            "audioUrl": "/" + mp3_rel,
            "transcript": [text],
            "humanRecorded": True,
            "neuralTts": False,
            "author": cand["author"],
            "license": cand["license"],
            "attributionUrl": attr_url,
            "sentenceId": cand["sid"],
            "audioId": cand["aid"],
            "bytes": len(audio_bytes),
            "sha256": sha256,
        })
        used_sentences.add(cand["sid"])
        author_counts[cand["author"]] = author_counts.get(cand["author"], 0) + 1
        print(f"  + [{lvl}] sid={cand['sid']} aid={cand['aid']} ({cand['license']}, {len(audio_bytes)} B): {short_title}", flush=True)
        time.sleep(0.03)

    # Pass 1: forward sparse sample for A1/A2/B1
    fwd_step = max(1, len(candidates) // 160)
    for cand in candidates[::fwd_step]:
        if all(len(buckets[l]) >= TARGET_PER_LEVEL for l in ("A1", "A2", "B1")):
            break
        try_ingest(cand)

    # Pass 2: reverse sparse sample (newer/longer Tatoeba sentences) for B2 and any gaps
    rev_cands = list(reversed(candidates))
    for step_div in (3, 1):
        if all(len(buckets[l]) >= TARGET_PER_LEVEL for l in LEVELS):
            break
        missing = {l for l in LEVELS if len(buckets[l]) < TARGET_PER_LEVEL}
        for cand in rev_cands[::step_div]:
            if all(len(buckets[l]) >= TARGET_PER_LEVEL for l in LEVELS):
                break
            missing = {l for l in LEVELS if len(buckets[l]) < TARGET_PER_LEVEL}
            if not missing:
                break
            try_ingest(cand, allowed_levels=missing)

    tracks = []
    by_level = {}
    for lvl in LEVELS:
        by_level[lvl] = len(buckets[lvl])
        tracks.extend(buckets[lvl])

    if any(by_level[lvl] < TARGET_PER_LEVEL for lvl in LEVELS):
        raise RuntimeError(f"Incomplete bucket counts: {by_level}")

    manifest = {
        "schemaVersion": 1,
        "generatedAt": datetime.now(timezone.utc).isoformat().replace("+00:00", "Z"),
        "source": "Tatoeba Open Human Audio (CC-BY / CC0)",
        "summary": {
            "totalFiles": len(tracks),
            "humanRecordedFiles": len(tracks),
            "neuralTtsFiles": 0,
            "byLevel": by_level,
        },
        "tracks": tracks,
    }
    with open(MANIFEST_PATH, "w", encoding="utf-8") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=2)
    print(f"[open-audio] Done! Wrote {len(tracks)} open human audio tracks to {MANIFEST_PATH}")


if __name__ == "__main__":
    main()
