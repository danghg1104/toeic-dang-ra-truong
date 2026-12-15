import argparse
import asyncio
import hashlib
import json
import os
import re
import shutil
import subprocess
import tempfile
import numpy as np
import soundfile as sf
import edge_tts

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
HSK_DATA_DIR = os.path.join(ROOT, 'data', 'hsk')
HSK_AUDIO_DIR = os.path.join(ROOT, 'audio', 'hsk')
STUDIO_MAP_PATH = os.path.join(HSK_DATA_DIR, 'studio_audio_map.json')

FEMALE_VOICES = ['zh-CN-XiaoxiaoNeural', 'zh-CN-XiaoyiNeural']
MALE_VOICES = ['zh-CN-YunxiNeural', 'zh-CN-YunjianNeural', 'zh-CN-YunyangNeural']
MIXED_VOICES = [
    'zh-CN-XiaoxiaoNeural',
    'zh-CN-YunxiNeural',
    'zh-CN-XiaoyiNeural',
    'zh-CN-YunjianNeural',
]

MASTER_AF = (
    'highpass=f=75,'
    'equalizer=f=180:t=q:w=1.2:g=2.0,'
    'equalizer=f=3400:t=q:w=1.8:g=-1.2,'
    'equalizer=f=6800:t=q:w=1.5:g=-2.2,'
    'lowpass=f=11500,'
    'aecho=0.8:0.88:8:0.03,'
    'loudnorm=I=-16.0:TP=-1.5:LRA=5.5'
)

HSKK_STATIC_SENTENCES = [
    ('我是越南人，我在学汉语。', 3),
    ('请问，去火车站怎么走？', 3),
    ('今天天气很好，我们去公园吧。', 3),
    ('我每天早上七点起床吃早饭。', 3),
    ('谢谢你的帮助，祝你工作顺利！', 3),
    ('我叫…，我是越南人，今年…岁。', 3),
    ('我家有四口人：爸爸、妈妈、哥哥和我。', 3),
    ('我爸爸是医生，我妈妈是老师，我是学生。', 3),
    ('周末我常常在家休息、看书。', 3),
    ('有时候我和朋友一起去喝茶、看电影。', 3),
    ('晚上我还用手机复习汉语。', 3),
    ('只要坚持每天练习，你的汉语水平就会提高。', 4),
    ('虽然工作很忙，但是我每天都会抽出半小时看书。', 4),
    ('与人交流时，认真倾听别人的意见非常重要。', 4),
    ('无论遇到什么困难，我们都应该保持积极的心态。', 4),
    ('我学汉语已经一年多了，刚开始觉得声调最难。', 4),
    ('后来我每天坚持听录音、跟读，并且多用中文造句。', 4),
    ('现在我不仅能看懂短文，还能和中国朋友交流。', 4),
    ('去年夏天，我和家人一起去了海边城市旅游。', 4),
    ('那里的风景非常漂亮，海鲜也特别新鲜好吃。', 4),
    ('那次旅行让我放松了心情，留下了美好的回忆。', 4),
    ('这个周末我和朋友一起去图书馆复习汉语。', 3),
    ('我回家以后先把书包和手机放在桌子上。', 3),
    ('每天坚持跑步不仅能增强体质，而且可以缓解工作压力，让我白天学习更有精神。', 4),
    ('学习汉语无论遇到什么困难都别放弃，只要每天多听多说，几个月后一定会看到明显进步。', 4),
    ('在碎片化信息时代，坚持深度阅读显得尤为重要。养成每天睡前读书半小时的习惯，不仅能拓宽知识面，还能帮助我们提升专注力与思考效率，避免盲目焦虑。', 5),
    ('面对数字化浪潮，传统文化的保护不能停留在被动展览，而应坚持守正创新。在保留核心技艺与历史脉络的同时，兼顾现代审美与传播形式，方能让古老智慧真正融入当代生活，实现可持续的传承。', 6),
]

VI_DIACRITICS_RE = re.compile(r'[àáạảãâầấậẩẫăằắặẳẵđèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹ]', re.IGNORECASE)
HANZI_RE = re.compile(r'[\u4e00-\u9fff]')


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


def rate_for_level(lv):
    try:
        n = int(lv)
    except (TypeError, ValueError):
        n = 3
    if n <= 2:
        return '-8%'
    if n <= 4:
        return '-4%'
    return '+0%'


def clean_zh_for_tts(text):
    t = str(text or '').strip()
    t = re.sub(r'[…]{1,}', ' ', t)
    t = re.sub(r'\.{3,}', ' ', t)
    t = re.sub(r'（_+）|\(_+\)|_+', '，', t)
    t = re.sub(r'^[（(](?:一|二|三)[）)]\s*', '', t)
    t = re.sub(r'\s{2,}', ' ', t).strip()
    if not HANZI_RE.search(t):
        return ''
    return t


def text_hash(text):
    return hashlib.sha1(str(text).strip().encode('utf-8')).hexdigest()[:12]


def parse_chinese_turns(raw_text, seed_idx=0):
    raw = str(raw_text or '').strip()
    turn_pat = re.compile(r'(?:^|\s)([AB男女甲乙])\s*[:：]\s*')
    if turn_pat.search(raw):
        parts = turn_pat.split(raw)
        speaker_voices = {}
        turns = []
        f_voice = FEMALE_VOICES[seed_idx % len(FEMALE_VOICES)]
        m_voice = MALE_VOICES[seed_idx % len(MALE_VOICES)]
        if parts[0].strip():
            c0 = clean_zh_for_tts(parts[0])
            if c0:
                turns.append((MIXED_VOICES[seed_idx % len(MIXED_VOICES)], c0))
        for i in range(1, len(parts), 2):
            lbl = parts[i].strip()
            txt = clean_zh_for_tts(parts[i + 1] if i + 1 < len(parts) else '')
            if not txt:
                continue
            if lbl not in speaker_voices:
                if lbl in ('B', '男', '乙'):
                    speaker_voices[lbl] = m_voice
                else:
                    speaker_voices[lbl] = f_voice
            turns.append((speaker_voices[lbl], txt))
        if turns:
            return turns

    cleaned = clean_zh_for_tts(raw)
    if not cleaned:
        return []
    return [(MIXED_VOICES[seed_idx % len(MIXED_VOICES)], cleaned)]


async def synthesize_clip_pcm(text, voice, rate, tmpdir, tag):
    mp3_tmp = os.path.join(tmpdir, f'{tag}.mp3')
    wav_tmp = os.path.join(tmpdir, f'{tag}.wav')
    last_err = None
    for attempt in range(3):
        try:
            comm = edge_tts.Communicate(text, voice, rate=rate)
            await comm.save(mp3_tmp)
            if os.path.exists(mp3_tmp) and os.path.getsize(mp3_tmp) > 200:
                break
        except Exception as exc:
            last_err = exc
            await asyncio.sleep(1.5 * (attempt + 1))
    else:
        raise RuntimeError(f'edge_tts failed for {text[:30]!r}: {last_err}')

    ffmpeg_exe = find_ffmpeg()
    subprocess.run(
        [ffmpeg_exe, '-y', '-loglevel', 'error', '-i', mp3_tmp, '-ar', '24000', '-ac', '1', wav_tmp],
        check=True
    )
    data, sr = sf.read(wav_tmp, dtype='float32')
    if data.ndim > 1:
        data = np.mean(data, axis=1).astype(np.float32)
    nz = np.flatnonzero(np.abs(data) > 0.004)
    if nz.size:
        s0 = max(0, int(nz[0]) - int(sr * 0.045))
        s1 = min(len(data), int(nz[-1]) + int(sr * 0.085))
        data = data[s0:s1].copy()
    fade_in = min(int(sr * 0.006), len(data) // 6)
    fade_out = min(int(sr * 0.012), len(data) // 5)
    if fade_in > 2:
        data[:fade_in] *= np.sin(np.linspace(0.0, np.pi * 0.5, fade_in, dtype=np.float32))
    if fade_out > 2:
        data[-fade_out:] *= np.cos(np.linspace(0.0, np.pi * 0.5, fade_out, dtype=np.float32))
    return data, sr


async def render_turns_to_mp3(turns, out_mp3_path, rate='-4%', gap_sec=0.38, seed=1, ffmpeg_exe='ffmpeg'):
    if not turns:
        return False
    os.makedirs(os.path.dirname(out_mp3_path), exist_ok=True)
    tmp_out = f'{out_mp3_path}.tmp.{os.getpid()}.mp3'
    with tempfile.TemporaryDirectory() as tmpdir:
        sr = 24000
        parts = [np.zeros(int(sr * 0.22), dtype=np.float32)]
        for idx, (voice, txt) in enumerate(turns):
            pcm, sr = await synthesize_clip_pcm(txt, voice, rate, tmpdir, f's{idx}')
            parts.append(pcm)
            if idx < len(turns) - 1:
                parts.append(np.zeros(int(sr * gap_sec), dtype=np.float32))
        parts.append(np.zeros(int(sr * 0.25), dtype=np.float32))

        full = np.concatenate(parts)
        rng = np.random.default_rng(seed)
        full = full + (rng.standard_normal(len(full)).astype(np.float32) * 0.00010)
        peak = float(np.max(np.abs(full))) if full.size else 1.0
        if peak > 0.90:
            full = full * (0.88 / peak)

        wav_full = os.path.join(tmpdir, 'master_in.wav')
        sf.write(wav_full, full, sr)
        subprocess.run(
            [ffmpeg_exe, '-y', '-loglevel', 'error', '-i', wav_full, '-af', MASTER_AF, '-ar', '44100', '-ac', '1', '-b:a', '64k', tmp_out],
            check=True
        )
    os.replace(tmp_out, out_mp3_path)
    return True


def parse_level_from_str(s, default=3):
    m = re.search(r'(\d)', str(s or ''))
    return int(m.group(1)) if m else default


def collect_core_jobs():
    jobs = []
    # 1. Dialogues HSK 1..6 (both full 2-actor track and matching single-line tracks)
    for lv in range(1, 7):
        p = os.path.join(HSK_DATA_DIR, f'dialogues_h{lv}.json')
        arr = json.load(open(p, encoding='utf-8'))
        for idx, dlg in enumerate(arr):
            did = dlg['id']
            f_v = FEMALE_VOICES[idx % len(FEMALE_VOICES)]
            m_v = MALE_VOICES[idx % len(MALE_VOICES)]
            full_turns = []
            for li, ln in enumerate(dlg.get('lines', [])):
                zh = clean_zh_for_tts(ln.get('zh', ''))
                if not zh:
                    continue
                voice = m_v if str(ln.get('speaker', '')).upper() == 'B' else f_v
                full_turns.append((voice, zh))
                rel_line = f'/audio/hsk/dialogues/{did}_l{li}.mp3'
                jobs.append({
                    'kind': 'dlg_line',
                    'file': p,
                    'key': (did, li),
                    'out': os.path.join(ROOT, rel_line.lstrip('/')),
                    'url': rel_line,
                    'text': ln.get('zh', ''),
                    'turns': [(voice, zh)],
                    'rate': rate_for_level(lv),
                    'gap': 0.30,
                    'seed': lv * 100 + idx * 10 + li,
                })
            if full_turns:
                rel_full = f'/audio/hsk/dialogues/{did}.mp3'
                jobs.append({
                    'kind': 'dlg_full',
                    'file': p,
                    'key': did,
                    'out': os.path.join(ROOT, rel_full.lstrip('/')),
                    'url': rel_full,
                    'text': ' '.join(ln.get('zh', '') for ln in dlg.get('lines', [])),
                    'turns': full_turns,
                    'rate': rate_for_level(lv),
                    'gap': 0.38,
                    'seed': lv * 100 + idx,
                })

    # 2. Mock Exams Listening (all 3 files, 48 questions)
    for fn in ['mock_exams_h1_4.json', 'mock_exams_h5_6.json', 'mock_exams_set2.json']:
        p = os.path.join(HSK_DATA_DIR, fn)
        md = json.load(open(p, encoding='utf-8'))
        for lv_key, obj in md.items():
            lv = parse_level_from_str(lv_key, 3)
            for qi, q in enumerate(obj.get('questions', [])):
                if q.get('sec') != 'listening' or not q.get('audioText'):
                    continue
                turns = parse_chinese_turns(q['audioText'], seed_idx=lv * 20 + qi)
                if not turns:
                    continue
                rel_mock = f'/audio/hsk/mock/{q["id"]}.mp3'
                jobs.append({
                    'kind': 'mock_q',
                    'file': p,
                    'key': (lv_key, q['id']),
                    'out': os.path.join(ROOT, rel_mock.lstrip('/')),
                    'url': rel_mock,
                    'text': q['audioText'],
                    'turns': turns,
                    'rate': rate_for_level(lv),
                    'gap': 0.38,
                    'seed': lv * 100 + qi,
                })

    # 3. Exams Split Passages (30 full passages + 119 sentences) & 30 Sentence Drills
    exams_p = os.path.join(HSK_DATA_DIR, 'exams_hsk.json')
    exams = json.load(open(exams_p, encoding='utf-8'))
    for pi, pas in enumerate(exams.get('splitPassages', [])):
        lv = int(pas.get('lvNum') or 3)
        voice = MIXED_VOICES[pi % len(MIXED_VOICES)]
        full_turns = []
        for si, s_obj in enumerate(pas.get('sentences', [])):
            zh = clean_zh_for_tts(s_obj.get('zh', ''))
            if not zh:
                continue
            full_turns.append((voice, zh))
            sid = s_obj.get('sid') or f's{si+1}'
            rel_s = f'/audio/hsk/passages/{pas["id"]}_{sid}.mp3'
            jobs.append({
                'kind': 'passage_sent',
                'file': exams_p,
                'key': (pas['id'], sid),
                'out': os.path.join(ROOT, rel_s.lstrip('/')),
                'url': rel_s,
                'text': s_obj.get('zh', ''),
                'turns': [(voice, zh)],
                'rate': rate_for_level(lv),
                'gap': 0.32,
                'seed': pi * 50 + si,
            })
        if full_turns:
            rel_p = f'/audio/hsk/passages/{pas["id"]}.mp3'
            jobs.append({
                'kind': 'passage_full',
                'file': exams_p,
                'key': pas['id'],
                'out': os.path.join(ROOT, rel_p.lstrip('/')),
                'url': rel_p,
                'text': '。'.join(s.get('zh', '') for s in pas.get('sentences', [])),
                'turns': full_turns,
                'rate': rate_for_level(lv),
                'gap': 0.35,
                'seed': pi + 500,
            })

    for di, dr in enumerate(exams.get('sentenceDrills', [])):
        ans = clean_zh_for_tts(dr.get('answer', ''))
        if not ans:
            continue
        lv = int(dr.get('lv') or 3)
        h = text_hash(ans)
        rel = f'/audio/hsk/by_text/{h}.mp3'
        jobs.append({
            'kind': 'by_text',
            'file': None,
            'key': dr.get('answer', ''),
            'out': os.path.join(ROOT, rel.lstrip('/')),
            'url': rel,
            'text': dr.get('answer', ''),
            'turns': [(MIXED_VOICES[di % len(MIXED_VOICES)], ans)],
            'rate': rate_for_level(lv),
            'gap': 0.30,
            'seed': di + 700,
        })

    # 4. Static HSKK + Writing Prompts sentences
    for hi, (h_txt, h_lv) in enumerate(HSKK_STATIC_SENTENCES):
        cleaned = clean_zh_for_tts(h_txt)
        if not cleaned:
            continue
        h = text_hash(h_txt)
        rel = f'/audio/hsk/by_text/{h}.mp3'
        jobs.append({
            'kind': 'by_text',
            'file': None,
            'key': h_txt,
            'out': os.path.join(ROOT, rel.lstrip('/')),
            'url': rel,
            'text': h_txt,
            'turns': [(FEMALE_VOICES[hi % len(FEMALE_VOICES)], cleaned)],
            'rate': rate_for_level(h_lv),
            'gap': 0.30,
            'seed': hi + 900,
        })

    # 5. Clean Mandarin Grammar Examples (skip mixed Vietnamese templates)
    gr_p = os.path.join(HSK_DATA_DIR, 'grammar_h1_9.json')
    gr = json.load(open(gr_p, encoding='utf-8'))
    for gi, g in enumerate(gr):
        ex = g.get('example') if isinstance(g.get('example'), dict) else None
        if not ex or not ex.get('zh'):
            continue
        raw_zh = ex['zh'].strip()
        if VI_DIACRITICS_RE.search(raw_zh):
            continue
        cleaned = clean_zh_for_tts(raw_zh)
        if not cleaned:
            continue
        lv = int(g.get('lv') or 3)
        h = text_hash(raw_zh)
        rel = f'/audio/hsk/by_text/{h}.mp3'
        jobs.append({
            'kind': 'grammar_ex',
            'file': gr_p,
            'key': gi,
            'out': os.path.join(ROOT, rel.lstrip('/')),
            'url': rel,
            'text': raw_zh,
            'turns': [(MIXED_VOICES[gi % len(MIXED_VOICES)], cleaned)],
            'rate': rate_for_level(lv),
            'gap': 0.30,
            'seed': gi + 1200,
        })

    return jobs


def collect_vocab_jobs(tiers):
    files = []
    if 'vocab16' in tiers or 'all' in tiers:
        files.extend([f'vocab_h{i}.json' for i in range(1, 7)])
    if 'vocab79' in tiers or 'all' in tiers:
        files.append('vocab_h7_9.json')

    jobs = []
    for fn in files:
        p = os.path.join(HSK_DATA_DIR, fn)
        arr = json.load(open(p, encoding='utf-8'))
        for idx, it in enumerate(arr):
            if it.get('audio'):
                continue
            word_zh = clean_zh_for_tts(it.get('s', ''))
            if not word_zh:
                continue
            wid = re.sub(r'[^a-zA-Z0-9_-]', '_', str(it.get('id') or f'v_{idx}'))
            rel = f'/audio/hsk/vocab/{wid}.mp3'
            lv = int(it.get('lv') or 3)
            jobs.append({
                'kind': 'vocab_word',
                'file': p,
                'key': idx,
                'out': os.path.join(ROOT, rel.lstrip('/')),
                'url': rel,
                'text': it.get('s', ''),
                'turns': [(MIXED_VOICES[idx % 2], word_zh)],  # Alternate Xiaoxiao / Yunxi
                'rate': rate_for_level(min(lv, 3)),  # Single words are slightly clearer at -8%..-4%
                'gap': 0.25,
                'seed': idx + 5000,
            })
    return jobs


def apply_job_updates(jobs):
    by_file = {}
    studio_map = {}
    if os.path.exists(STUDIO_MAP_PATH):
        try:
            studio_map = json.load(open(STUDIO_MAP_PATH, encoding='utf-8'))
        except Exception:
            studio_map = {}

    for j in jobs:
        if os.path.exists(j['out']) and os.path.getsize(j['out']) > 500:
            raw_key = str(j['text']).strip()
            if raw_key:
                studio_map[raw_key] = j['url']
            if j['file']:
                by_file.setdefault(j['file'], []).append(j)

    for fp, fjobs in by_file.items():
        data = json.load(open(fp, encoding='utf-8'))
        base = os.path.basename(fp)
        if base.startswith('dialogues_'):
            lookup = {it['id']: it for it in data}
            for j in fjobs:
                if j['kind'] == 'dlg_full':
                    lookup[j['key']]['audioUrl'] = j['url']
                elif j['kind'] == 'dlg_line':
                    did, li = j['key']
                    lookup[did]['lines'][li]['audioUrl'] = j['url']
        elif base.startswith('mock_exams_'):
            for j in fjobs:
                lv_key, qid = j['key']
                for q in data.get(lv_key, {}).get('questions', []):
                    if q.get('id') == qid:
                        q['audioUrl'] = j['url']
        elif base == 'exams_hsk.json':
            pas_map = {p['id']: p for p in data.get('splitPassages', [])}
            for j in fjobs:
                if j['kind'] == 'passage_full':
                    pas_map[j['key']]['audioUrl'] = j['url']
                elif j['kind'] == 'passage_sent':
                    pid, sid = j['key']
                    for s in pas_map[pid].get('sentences', []):
                        if (s.get('sid') or '') == sid:
                            s['audioUrl'] = j['url']
        elif base == 'grammar_h1_9.json':
            for j in fjobs:
                data[j['key']]['example']['audioUrl'] = j['url']
        elif base.startswith('vocab_'):
            for j in fjobs:
                data[j['key']]['audioUrl'] = j['url']

        with open(fp, 'w', encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False, indent=2)

    with open(STUDIO_MAP_PATH, 'w', encoding='utf-8') as f:
        json.dump(studio_map, f, ensure_ascii=False, indent=2)
    return len(studio_map)


async def run_batch(jobs, overwrite=False, concurrency=1):
    ffmpeg_exe = find_ffmpeg()
    pending = []
    seen_pending = set()
    for j in jobs:
        if j['out'] in seen_pending:
            continue
        if overwrite or not (os.path.exists(j['out']) and os.path.getsize(j['out']) > 500):
            seen_pending.add(j['out'])
            pending.append(j)
    done_before = len(jobs) - len(pending)
    print(f'Total jobs={len(jobs)}, already_done={done_before}, to_render={len(pending)}', flush=True)
    if not pending:
        return

    sem = asyncio.Semaphore(max(1, concurrency))
    completed = 0
    failed = 0

    async def worker(idx, job):
        nonlocal completed, failed
        async with sem:
            try:
                await render_turns_to_mp3(
                    job['turns'],
                    job['out'],
                    rate=job['rate'],
                    gap_sec=job['gap'],
                    seed=job['seed'],
                    ffmpeg_exe=ffmpeg_exe,
                )
                completed += 1
                if completed % 20 == 0 or completed == len(pending):
                    print(f'  [{completed}/{len(pending)}] ({job["kind"]}) -> {os.path.basename(job["out"])}', flush=True)
            except Exception as exc:
                failed += 1
                print(f'  [ERR {job["kind"]}] {job["text"][:30]!r}: {exc}', flush=True)

    await asyncio.gather(*(worker(i, j) for i, j in enumerate(pending)))
    print(f'Batch finished: rendered={completed}, failed={failed}', flush=True)


def main():
    parser = argparse.ArgumentParser(description='Generate Studio Mandarin MP3 audio for HSK curriculum.')
    parser.add_argument('--tier', default='core', choices=['core', 'vocab16', 'vocab79', 'all'])
    parser.add_argument('--overwrite', action='store_true')
    parser.add_argument('--concurrency', type=int, default=1)
    parser.add_argument('--dry-run', action='store_true')
    parser.add_argument('--one-text', default='', help='Synthesize a single Mandarin text/dialogue on demand')
    parser.add_argument('--out', default='', help='Output MP3 path for --one-text')
    parser.add_argument('--rate', default='-4%', help='Edge TTS rate for --one-text')
    parser.add_argument('--voice-idx', type=int, default=0)
    args = parser.parse_args()

    if args.one_text:
        if not args.out:
            raise ValueError('--out is required with --one-text')
        turns = parse_chinese_turns(args.one_text, seed_idx=args.voice_idx)
        if not turns:
            raise ValueError('No Chinese text to synthesize')
        ffmpeg_exe = find_ffmpeg()
        asyncio.run(render_turns_to_mp3(turns, args.out, rate=args.rate, gap_sec=0.36, seed=args.voice_idx + 1, ffmpeg_exe=ffmpeg_exe))
        return

    jobs = []
    if args.tier in ('core', 'all'):
        jobs.extend(collect_core_jobs())
    if args.tier in ('vocab16', 'vocab79', 'all'):
        jobs.extend(collect_vocab_jobs({args.tier}))

    # Deduplicate same output path if text hashes collide identically
    seen_out = set()
    unique_jobs = []
    for j in jobs:
        if j['out'] in seen_out:
            # Keep additional metadata binding for same output path (e.g., grammar duplicates)
            if j['file']:
                unique_jobs.append(j)
            continue
        seen_out.add(j['out'])
        unique_jobs.append(j)

    if args.dry_run:
        counts = {}
        for j in unique_jobs:
            counts[j['kind']] = counts.get(j['kind'], 0) + 1
        print(f'DRY-RUN HSK tier={args.tier}: total_jobs={len(unique_jobs)}, breakdown={counts}')
        return

    asyncio.run(run_batch(unique_jobs, overwrite=args.overwrite, concurrency=args.concurrency))
    map_count = apply_job_updates(unique_jobs)
    print(f'Synced studio_audio_map.json ({map_count} entries) and HSK JSON files.', flush=True)


if __name__ == '__main__':
    main()
