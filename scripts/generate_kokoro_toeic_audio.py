import argparse
import json
import os
import re
import shutil
import subprocess
import tempfile
import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
DEFAULT_MODEL_DIR = os.path.join(os.path.expanduser('~'), '.cache', 'kokoro-onnx')

FEMALE_SPEAKER_HINTS = {
    'w', 'w1', 'w2', 'w3', 'woman', 'woman 1', 'woman 2', 'female', 'f', 'girl',
    'daughter', 'wife', 'mother', 'mom', 'sister', 'the big sister', 'young girl',
    'ann', 'alice', 'sara', 'sarah', 'jan', 'jane', 'jenny', 'berry', 'maria', 'diane',
    'emily', 'kelly', 'lucy', 'mary', 'brenda', 'ranae', 'priya', 'elena', 'lin',
}
MALE_SPEAKER_HINTS = {
    'm', 'm1', 'm2', 'm3', 'man', 'man 1', 'man 2', 'male', 'boy', 'son',
    'father', 'dad', 'husband', 'paul', 'carl', 'pancho', 'randall', 'joshua',
    'roger', 'steve', 'tom', 'jason', 'dave', 'tim', 'phil', 'ron', 'gavin',
    'ed', 'nick', 'shawn', 'henry', 'dan', 'nam', 'ming', 'sam', 'jim', 'nate',
    'norman', 'rocky', 'johnny', 'waiter', 'operator', 'dentist',
}
NON_SPEAKER_LABELS = {
    'time', 'date', 'tel', 'note', 'dep', 'arr', 'price', 'name', 'school',
    'grade', 'subjects', 'opening hours', 'address', 'cafe', 'adult', 'children',
    'helping the milkman', 'beijing duck. time', 'adoni maropis time', 'emma watson time',
    'american film director', 'chinese film director', 'cuaron starring',
}
LETTER_PH = {'A': 'ˈeɪ', 'B': 'bˈiː', 'C': 'sˈiː', 'D': 'dˈiː'}


def find_ffmpeg():
    exe = shutil.which('ffmpeg')
    if exe:
        return exe
    fallback = os.path.join(
        os.path.expanduser('~'),
        'AppData', 'Local', 'Programs', 'Python', 'Python312', 'Scripts', 'ffmpeg.exe'
    )
    if os.path.exists(fallback):
        return fallback
    raise RuntimeError('ffmpeg not found in PATH')


def build_voice_bank(kokoro):
    def b3(a, wa, b, wb, c, wc):
        return (
            kokoro.get_voice_style(a) * wa
            + kokoro.get_voice_style(b) * wb
            + kokoro.get_voice_style(c) * wc
        ).astype(np.float32)

    def b2(a, wa, b):
        return (
            kokoro.get_voice_style(a) * wa
            + kokoro.get_voice_style(b) * (1.0 - wa)
        ).astype(np.float32)

    return {
        'us_m': [
            b3('am_michael', 0.55, 'am_adam', 0.25, 'am_eric', 0.20),
            b3('am_fenrir', 0.50, 'am_puck', 0.30, 'am_michael', 0.20),
        ],
        'us_f': [
            b3('af_bella', 0.50, 'af_heart', 0.30, 'af_aoede', 0.20),
            b2('af_aoede', 0.55, 'af_bella'),
        ],
        'uk_m': [
            b2('bm_george', 0.55, 'bm_lewis'),
            b2('bm_daniel', 0.55, 'bm_lewis'),
        ],
        'uk_f': [
            b2('bf_emma', 0.60, 'bf_alice'),
            b2('bf_isabella', 0.55, 'bf_emma'),
        ],
    }


def is_uk_accent(accent):
    acc = (accent or 'US').upper()
    return acc in ('UK', 'GB', 'EN-GB', 'AU', 'EN-AU')


def pick_voice_slot(voices, role, accent, idx):
    is_uk = is_uk_accent(accent)
    prefix = 'uk' if is_uk else 'us'
    if role == 'F':
        group_key = f'{prefix}_f'
        slot = idx % len(voices[group_key])
    elif role == 'M':
        group_key = f'{prefix}_m'
        slot = idx % len(voices[group_key])
    else:
        cycle = [
            (f'{prefix}_m', 0),
            (f'{prefix}_f', 0),
            (f'{prefix}_m', 1),
            (f'{prefix}_f', 1),
        ]
        group_key, slot = cycle[idx % len(cycle)]
    lang = 'en-gb' if is_uk else 'en-us'
    return group_key, slot, voices[group_key][slot], lang


def extract_first_letter(audio, sr=24000):
    nz_all = np.flatnonzero(np.abs(audio) > 0.025)
    onset = int(nz_all[0]) if nz_all.size else int(sr * 0.20)
    win = int(sr * 0.010)
    a0 = min(len(audio) // win - 3, (onset + int(sr * 0.210)) // win)
    a1 = min(len(audio) // win - 1, (onset + int(sr * 0.455)) // win)
    if a1 <= a0:
        return audio.astype(np.float32)

    rms = [float(np.sqrt(np.mean(audio[i * win:(i + 1) * win] ** 2))) for i in range(a0, a1)]
    best_i = a0 + int(np.argmin(rms))
    for off in range(1, len(rms) - 1):
        if rms[off] < 0.012 and rms[off] <= rms[off - 1] and rms[off] <= rms[off + 1]:
            best_i = a0 + off
            break

    cut = (best_i + 1) * win
    s0 = max(0, onset - int(sr * 0.014))
    clip = audio[s0:cut].astype(np.float32).copy()
    nz = np.flatnonzero(np.abs(clip) > 0.008)
    if nz.size:
        end = min(len(clip), int(nz[-1]) + int(sr * 0.020))
        start = max(0, int(nz[0]) - int(sr * 0.010))
        clip = clip[start:end]

    fade_in = min(int(sr * 0.006), len(clip) // 6)
    fade_out = min(int(sr * 0.018), len(clip) // 4)
    if fade_in > 2:
        clip[:fade_in] *= np.sin(np.linspace(0.0, np.pi * 0.5, fade_in, dtype=np.float32))
    if fade_out > 2:
        clip[-fade_out:] *= np.cos(np.linspace(0.0, np.pi * 0.5, fade_out, dtype=np.float32))
    return clip


def build_letter_bank(kokoro, voices):
    bank = {}
    tails = {
        'en-us': [
            kokoro.tokenizer.phonemize('Tomorrow morning.', 'en-us'),
            kokoro.tokenizer.phonemize('Today matters.', 'en-us'),
        ],
        'en-gb': [
            kokoro.tokenizer.phonemize('Tomorrow morning.', 'en-gb'),
            kokoro.tokenizer.phonemize('Today matters.', 'en-gb'),
        ],
    }
    speeds = [0.90, 0.93]
    for group_key, pool in voices.items():
        lang = 'en-gb' if group_key.startswith('uk') else 'en-us'
        for slot_idx, style_vec in enumerate(pool):
            for letter in 'ABCD':
                takes = []
                for take_idx in range(2):
                    ph = f"{LETTER_PH[letter]}; {tails[lang][take_idx]}"
                    toks = kokoro.tokenizer.tokenize(ph)
                    audio, _ = kokoro._infer(toks, kokoro._style_for(style_vec, len(toks)), speeds[take_idx])
                    takes.append(extract_first_letter(audio))
                bank[(group_key, slot_idx, letter)] = takes
    return bank


def smooth_edges(samples, sr=24000, fade_ms=10):
    arr = samples.astype(np.float32).copy()
    n = min(int(sr * fade_ms / 1000), arr.shape[0] // 4)
    if n > 2:
        t = np.linspace(0.0, np.pi * 0.5, n, dtype=np.float32)
        arr[:n] *= np.sin(t)
        arr[-n:] *= np.cos(t)
    return arr


def room_pause(sec, sr=24000, level=0.00010, seed=None):
    rng = np.random.default_rng(seed)
    return (rng.standard_normal(int(sr * sec)).astype(np.float32)) * level


def clean_speaker_turn_prefix(txt):
    cleaned = txt.strip()
    for _ in range(2):
        match = re.match(r'^([A-Z][A-Za-z.\' ]{0,22})\s*:\s+(?=[A-Za-z0-9"\'$£€\[(])', cleaned)
        if not match:
            break
        label = match.group(1).strip()
        if label.lower() in NON_SPEAKER_LABELS:
            break
        cleaned = cleaned[match.end():].strip()
    return cleaned


def normalize_text(txt):
    t = txt.strip()
    t = re.sub(r'\[\s*:Zxxk\.Com\s*\]', '', t, flags=re.IGNORECASE)
    t = re.sub(
        r'\[(?:thunder|light rain|heavy rain|door shut|cough[^\]]*|bang[^\]]*)\]',
        ' ',
        t,
        flags=re.IGNORECASE
    )
    t = re.sub(r'\[([^\]]+)\]', r', \1, ', t)
    t = re.sub(r'([.?!])([A-Z])', r'\1 \2', t)
    t = re.sub(r'Dep\.="depart;"\s*leave\s*arr\.=arrive', 'Departure and arrival schedule.', t)
    t = re.sub(r'\bdep\.\s+', 'departing ', t, flags=re.IGNORECASE)
    t = re.sub(r'\barr\.\s+', 'arriving ', t, flags=re.IGNORECASE)
    t = re.sub(r'\bTel:\s*', 'Telephone ', t, flags=re.IGNORECASE)
    t = re.sub(r'\bMs\.\s*', 'Mizz ', t)
    t = re.sub(r'\bMr\.\s*', 'Mister ', t)
    t = re.sub(r'\bMrs\.\s*', 'Missus ', t)
    t = re.sub(r'\bDr\.\s*', 'Doctor ', t)
    t = re.sub(r'\bA\.M\.\b', 'AM', t, flags=re.IGNORECASE)
    t = re.sub(r'\bP\.M\.\b', 'PM', t, flags=re.IGNORECASE)
    t = re.sub(r'\$(\d[\d,]*)\.00(?:\s*dollars?)?\b', r'\1 dollars ', t, flags=re.IGNORECASE)
    t = re.sub(r'\$(\d[\d,]*)\.(\d{2})(?:\s*dollars?)?\b', r'\1 dollars and \2 cents ', t, flags=re.IGNORECASE)
    t = re.sub(r'\$(\d[\d,]*)(?:\s*dollars?)?\b', r'\1 dollars ', t, flags=re.IGNORECASE)
    t = re.sub(r'£(\d[\d,]*)\.00(?:\s*pounds?)?\b', r'\1 pounds ', t, flags=re.IGNORECASE)
    t = re.sub(r'£(\d[\d,]*)\.(\d{2})(?:\s*pounds?)?\b', r'\1 pounds and \2 pence ', t, flags=re.IGNORECASE)
    t = re.sub(r'£(\d[\d,]*)(?:\s*pounds?)?\b', r'\1 pounds ', t, flags=re.IGNORECASE)
    t = re.sub(r'€(\d[\d,]*)(?:\s*euros?)?\b', r'\1 euros ', t, flags=re.IGNORECASE)
    t = re.sub(r'(\d+(?:\.\d+)?)\s*%', r'\1 percent ', t)
    t = re.sub(r'\b(1[3-9]|2[0-3]):00\b', r'\1 hundred', t)
    t = re.sub(r'\b(0?\d|1[0-2]):00\b', r"\1 o'clock", t)
    t = re.sub(r'\b(\d{1,2}):0([1-9])\b', r'\1 oh \2', t)
    t = re.sub(r'\b(\d{1,2}):([1-5]\d)\b', r'\1 \2', t)
    t = re.sub(r'\bMm+\b(?!-)', 'Um', t, flags=re.IGNORECASE)
    t = re.sub(r'\b(?:Humm+|Hmm+|Hm+)\b', 'Um', t, flags=re.IGNORECASE)
    t = re.sub(r'\s*\*\s*', '. ', t)
    t = re.sub(r'\s+([.,?!;:])', r'\1', t)
    t = re.sub(r'\s{2,}', ' ', t).strip()
    return t


def parse_dialogue_turns(raw, part):
    # 1. Explicit W/M/W1/M1/F/Woman/Man markers anywhere in transcript
    std_pat = re.compile(
        r'(?:^|\n|\s)(W\d?|Woman(?:\s*\d+)?|Female|F|M\d?|Man(?:\s*\d+)?|Male)\s*:\s*',
        re.IGNORECASE
    )
    if std_pat.search(raw):
        parts = std_pat.split(raw)
        turns = []
        if parts[0].strip():
            turns.append(('N', parts[0].strip()))
        for i in range(1, len(parts), 2):
            lbl = parts[i].strip().lower()
            txt = clean_speaker_turn_prefix(parts[i + 1] if i + 1 < len(parts) else '')
            if txt:
                role = 'F' if lbl.startswith(('w', 'f')) else 'M'
                turns.append((role, txt, lbl))
        if turns:
            return turns

    # 2. Chat-log style "Jane 09:45:10 ... Jim 09:46:05 ..."
    ts_pat = re.compile(r'(?:^|\n|\s)([A-Z][a-z]{1,14})\s+\d{1,2}:\d{2}:\d{2}\s+')
    if len(ts_pat.findall(raw)) >= 2:
        parts = ts_pat.split(raw)
        turns = []
        if parts[0].strip():
            turns.append(('N', parts[0].strip(), 'narrator'))
        for i in range(1, len(parts), 2):
            lbl = parts[i].strip()
            txt = (parts[i + 1] or '').strip()
            if txt:
                low = lbl.lower()
                role = 'F' if low in FEMALE_SPEAKER_HINTS else ('M' if low in MALE_SPEAKER_HINTS else None)
                turns.append((role, txt, low))
        if len(turns) >= 2:
            return turns

    # 3. Named multi-turn dialogue in Part 3, or verified repeated/known dialogue turns in Part 4
    if part in (3, 4):
        named_pat = re.compile(r'(?:^|\n|\s)([A-Z][A-Za-z0-9]{0,15}(?:\s+[A-Z][A-Za-z]{1,12})?)\s*:\s*')
        matches = [m.group(1).strip() for m in named_pat.finditer(raw)]
        valid_speakers = [m for m in matches if m.lower() not in NON_SPEAKER_LABELS and not m.isdigit()]
        counts = {}
        for v in valid_speakers:
            counts[v.lower()] = counts.get(v.lower(), 0) + 1
        max_repeat = max(counts.values()) if counts else 0
        all_known_names = bool(counts) and all(k in (FEMALE_SPEAKER_HINTS | MALE_SPEAKER_HINTS) for k in counts)
        if len(counts) >= 2 and (part == 3 or max_repeat >= 2 or all_known_names):
            parts = named_pat.split(raw)
            turns = []
            if parts[0].strip():
                turns.append(('N', parts[0].strip(), 'narrator'))
            for i in range(1, len(parts), 2):
                lbl = parts[i].strip()
                txt = (parts[i + 1] or '').strip()
                if not txt:
                    continue
                low = lbl.lower()
                if low in NON_SPEAKER_LABELS:
                    turns.append(('N', f'{lbl}: {txt}', 'narrator'))
                else:
                    role = 'F' if low in FEMALE_SPEAKER_HINTS else ('M' if low in MALE_SPEAKER_HINTS else None)
                    turns.append((role, clean_speaker_turn_prefix(txt), low))
            if len([t for t in turns if t[2] != 'narrator']) >= 2:
                return turns

    return None


def split_segments(item, idx, voices):
    part = int(item.get('part') or 0)
    raw = (item.get('audioScript') or item.get('transcript') or '').strip()
    if not raw:
        return []
    accent = item.get('accent') or 'US'

    turns = parse_dialogue_turns(raw, part)
    if turns:
        role_map = {}
        next_toggle = idx % 2
        f_count = 0
        m_count = 0
        segments = []
        for entry in turns:
            if len(entry) == 2:
                role_hint, txt = entry
                lbl_key = f'__raw_{role_hint}'
            else:
                role_hint, txt, lbl_key = entry

            if not txt:
                continue
            if lbl_key not in role_map:
                if role_hint in ('F', 'M'):
                    assigned_role = role_hint
                else:
                    assigned_role = 'F' if (next_toggle % 2 == 0) else 'M'
                    next_toggle += 1
                if assigned_role == 'F':
                    slot = f_count % len(voices['us_f'])
                    f_count += 1
                else:
                    slot = m_count % len(voices['us_m'])
                    m_count += 1
                gk, sl, style_vec, lang = pick_voice_slot(voices, assigned_role, accent, slot)
                role_map[lbl_key] = (gk, sl, style_vec, lang)
            gk, sl, style_vec, lang = role_map[lbl_key]
            segments.append(('text', txt, gk, sl, style_vec, lang, 0.96, 0.36))
        if segments:
            return segments

    if part == 2:
        p2_pat = re.compile(r'\s*(?:\(([ABC])\)|(?:^|\s)([ABC])\.)\s*')
        pieces = p2_pat.split(raw)
        if len(pieces) > 1:
            q_gk, q_sl, q_v, q_lang = pick_voice_slot(voices, 'N', accent, idx)
            opt_role = 'M' if q_gk.endswith('_f') else 'F'
            o_gk, o_sl, o_v, o_lang = pick_voice_slot(voices, opt_role, accent, idx + 1)
            segments = []
            q_text = clean_speaker_turn_prefix(pieces[0])
            if q_text:
                segments.append(('text', q_text, q_gk, q_sl, q_v, q_lang, 0.96, 0.66))
            for take_n, i in enumerate(range(1, len(pieces), 3)):
                letter = (pieces[i] or pieces[i + 1] or '').strip()
                txt = clean_speaker_turn_prefix(pieces[i + 2] or '')
                if txt:
                    if letter:
                        segments.append(('letter', o_gk, o_sl, letter, take_n, 0.40))
                    segments.append(('text', txt, o_gk, o_sl, o_v, o_lang, 0.96, 0.56))
            if segments:
                return segments

    if part == 1:
        p1_pat = re.compile(r'\s*(?:\(([ABCD])\)|(?:^|\s)([ABCD])\.)\s*')
        pieces = p1_pat.split(raw)
        g_raw = str(item.get('gender', '')).lower()
        role = 'F' if g_raw.startswith('f') else ('M' if g_raw.startswith('m') else 'N')
        gk, sl, v, lang = pick_voice_slot(voices, role, accent, idx)
        if len(pieces) > 1:
            segments = []
            for take_n, i in enumerate(range(1, len(pieces), 3)):
                letter = (pieces[i] or pieces[i + 1] or '').strip()
                txt = (pieces[i + 2] or '').strip()
                if txt:
                    if letter:
                        segments.append(('letter', gk, sl, letter, take_n, 0.72))
                    segments.append(('text', txt, gk, sl, v, lang, 0.95, 0.88))
            if segments:
                return segments
        cleaned = re.sub(r'\(([A-D])\)', r'\1.', raw)
        return [('text', cleaned, gk, sl, v, lang, 0.95, 0.50)]

    # Part 4 monologue: strip leading "Speaker:" stage tag if present
    raw_clean = re.sub(r'^Speaker\s*:\s*', '', raw, flags=re.IGNORECASE).strip()
    g_raw = str(item.get('gender', '')).lower()
    role = 'F' if g_raw.startswith('f') else ('M' if g_raw.startswith('m') else 'N')
    gk, sl, v, lang = pick_voice_slot(voices, role, accent, idx)
    return [('text', raw_clean, gk, sl, v, lang, 0.96, 0.45)]


def parse_tests_arg(arg):
    out = []
    for token in str(arg).split(','):
        token = token.strip()
        if '-' in token:
            a, b = token.split('-', 1)
            out.extend(range(int(a), int(b) + 1))
        elif token:
            out.append(int(token))
    return sorted(set(out))


def main():
    parser = argparse.ArgumentParser(description='Generate Kokoro-82M Studio v2 MP3 audio for TOEIC listening items.')
    parser.add_argument('--tests', default='2', help='Test numbers or ranges, e.g. "2-10" or "11-20"')
    parser.add_argument('--model-dir', default=DEFAULT_MODEL_DIR)
    parser.add_argument('--overwrite', action='store_true', help='Regenerate even if Kokoro file already exists')
    parser.add_argument('--skip-index', action='store_true', help='Skip writing index.json')
    parser.add_argument('--only-items', default='', help='1-based item numbers to generate, e.g. "1,7"')
    parser.add_argument('--out-subdir', default='', help='Optional custom subfolder under audio/listening/kokoro/ (leaves JSON untouched)')
    parser.add_argument('--dry-run', action='store_true', help='Audit segmentation and text normalization across tests without rendering audio')
    args = parser.parse_args()
    only_set = set(parse_tests_arg(args.only_items)) if args.only_items else None

    index_path = os.path.join(ROOT, 'assets', 'toeic_tests', 'index.json')
    index_data = json.load(open(index_path, 'r', encoding='utf-8'))

    if args.dry_run:
        dummy_voices = {k: ['v0', 'v1'] for k in ('us_m', 'us_f', 'uk_m', 'uk_f')}
        total_items = 0
        total_segs = 0
        empty_segs = []
        for test_num in parse_tests_arg(args.tests):
            test_id = f'test_{test_num:02d}'
            json_path = os.path.join(ROOT, 'assets', 'toeic_tests', f'{test_id}.json')
            pack = json.load(open(json_path, 'r', encoding='utf-8'))
            for idx, item in enumerate(pack.get('listening', [])):
                total_items += 1
                segs = split_segments(item, idx, dummy_voices)
                if not segs:
                    empty_segs.append((test_id, idx + 1))
                for sg in segs:
                    if sg[0] == 'text':
                        nt = normalize_text(sg[1])
                        if not nt:
                            empty_segs.append((test_id, idx + 1, 'empty_norm'))
                total_segs += len(segs)
        print(f'DRY-RUN OK: tests={args.tests}, items={total_items}, segments={total_segs}, empty={empty_segs}')
        return

    model_path = os.path.join(args.model_dir, 'kokoro-v1.0.onnx')
    voices_path = os.path.join(args.model_dir, 'voices-v1.0.bin')
    if not os.path.exists(model_path) or not os.path.exists(voices_path):
        raise FileNotFoundError(f'Missing Kokoro model files in {args.model_dir}')

    ffmpeg_exe = find_ffmpeg()
    kokoro = Kokoro(model_path, voices_path)
    voices = build_voice_bank(kokoro)
    print('Building Studio v2 clear letter bank (32 voice-letter pairs)...', flush=True)
    letter_bank = build_letter_bank(kokoro, voices)
    print('Studio v2 letter bank ready!', flush=True)

    af = (
        'highpass=f=80,'
        'equalizer=f=185:t=q:w=1.1:g=2.2,'
        'equalizer=f=3200:t=q:w=1.8:g=-1.8,'
        'equalizer=f=6200:t=q:w=1.5:g=-2.8,'
        'lowpass=f=9200,'
        'aecho=0.8:0.88:9:0.04,'
        'loudnorm=I=-15.5:TP=-1.5:LRA=5.5'
    )

    with tempfile.TemporaryDirectory() as tmpdir:
        for test_num in parse_tests_arg(args.tests):
            test_id = f'test_{test_num:02d}'
            json_path = os.path.join(ROOT, 'assets', 'toeic_tests', f'{test_id}.json')
            pack = json.load(open(json_path, 'r', encoding='utf-8'))
            out_dir = os.path.join(ROOT, 'audio', 'listening', 'kokoro', args.out_subdir or test_id)
            os.makedirs(out_dir, exist_ok=True)

            generated = 0
            preserved_human = 0
            for idx, item in enumerate(pack.get('listening', [])):
                if only_set and (idx + 1) not in only_set:
                    continue
                existing_url = (item.get('audio_url') or '').strip()
                is_existing_kokoro = '/kokoro/' in existing_url
                if not args.out_subdir and existing_url and not is_existing_kokoro:
                    disk_file = os.path.join(ROOT, existing_url.lstrip('/'))
                    if os.path.exists(disk_file):
                        preserved_human += 1
                        continue

                part = int(item.get('part') or 0)
                fname = f'p{part}_item{idx + 1:02d}.mp3'
                rel_url = f'/audio/listening/kokoro/{test_id}/{fname}'
                mp3_path = os.path.join(out_dir, fname)

                if os.path.exists(mp3_path) and os.path.getsize(mp3_path) > 1000 and not args.overwrite:
                    if not args.out_subdir:
                        item['audio_url'] = rel_url
                        item['voice_source'] = 'kokoro_82m'
                        item['human_recorded'] = False
                        item['recording_type'] = 'neural_tts'
                        item.pop('audioMode', None)
                    generated += 1
                    continue

                segments = split_segments(item, idx, voices)
                if not segments:
                    continue

                wave_chunks = [room_pause(0.35, seed=idx + 1)]
                sr = 24000
                for seg_idx, seg in enumerate(segments):
                    if seg[0] == 'letter':
                        _, gk, sl, letter, take_n, pause_sec = seg
                        takes = letter_bank[(gk, sl, letter)]
                        wave_chunks.append(takes[take_n % len(takes)])
                        wave_chunks.append(room_pause(pause_sec, seed=idx * 31 + seg_idx))
                    else:
                        _, text_seg, _, _, style_vec, lang, spd, pause_sec = seg
                        norm_txt = normalize_text(text_seg)
                        if not norm_txt:
                            continue
                        samples, sr = kokoro.create(norm_txt, voice=style_vec, speed=spd, lang=lang, trim=True)
                        wave_chunks.append(smooth_edges(samples, sr))
                        wave_chunks.append(room_pause(pause_sec, sr, seed=idx * 37 + seg_idx))
                wave_chunks.append(room_pause(0.55, sr, seed=idx + 999))

                full_wave = np.concatenate(wave_chunks)
                rng = np.random.default_rng(idx + test_num * 100)
                full_wave = full_wave + (rng.standard_normal(full_wave.shape[0]).astype(np.float32) * 0.00010)
                peak = float(np.max(np.abs(full_wave))) if full_wave.size else 1.0
                if peak > 0.90:
                    full_wave = full_wave * (0.88 / peak)

                wav_path = os.path.join(tmpdir, f'{test_id}_{idx}.wav')
                sf.write(wav_path, full_wave, sr)
                subprocess.run(
                    [ffmpeg_exe, '-y', '-loglevel', 'error', '-i', wav_path, '-af', af, '-ar', '44100', '-ac', '1', '-b:a', '96k', mp3_path],
                    check=True
                )

                if not args.out_subdir:
                    item['audio_url'] = rel_url
                    item['voice_source'] = 'kokoro_82m'
                    item['human_recorded'] = False
                    item['recording_type'] = 'neural_tts'
                    item.pop('audioMode', None)
                generated += 1
                print(f'  [{test_id}] {idx + 1}/{len(pack.get("listening", []))} -> {fname}', flush=True)

            if not args.out_subdir:
                with open(json_path, 'w', encoding='utf-8') as f:
                    json.dump(pack, f, ensure_ascii=False, indent=2)

                src_tag = 'hybrid_human_kokoro' if (preserved_human > 0 and generated > 0) else ('kokoro' if generated > 0 else 'human')
                for entry in index_data.get('tests', []):
                    if entry.get('id') == test_id:
                        entry['audioSource'] = src_tag
                        break
                if not args.skip_index:
                    with open(index_path, 'w', encoding='utf-8') as f:
                        json.dump(index_data, f, ensure_ascii=False, indent=2)
                print(f'[{test_id}] preserved_human={preserved_human}, kokoro_generated={generated}, audioSource={src_tag}', flush=True)


if __name__ == '__main__':
    main()
