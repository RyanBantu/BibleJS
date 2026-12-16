#!/usr/bin/env python3
"""
Generate narration MP3s + subtitle files for every story, in every language it has.

    npm run audio                 # export stories, then run this (uv fetches edge-tts and ffmpeg)

Optional:  ONLY=noahs-ark,creation   LANGS=te,ta   (a subset)
           VOICE=en-GB-RyanNeural    (override the voice; use with LANGS)
           FORCE=1                   (redo narrations that are already up to date)
           TTS_PROVIDER=openai OPENAI_API_KEY=sk-...

Writes public/audio/<lang>/<id>.mp3, <id>.json ({durations:[...]}) and <id>.vtt.
The MP3 is laid out with the SAME timing rules as lib/engine/timeline.ts,
so the animation and the voice line up exactly. Narrations whose words, voice and
speed have not changed are skipped.
"""
import array, asyncio, hashlib, json, os, shutil, subprocess, sys, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = json.load(open(os.path.join(ROOT, 'data', 'stories.json'), encoding='utf-8'))
R = DATA['rules']
OUT = os.environ.get('AUDIO_OUT', os.path.join(ROOT, 'public', 'audio'))
PROVIDER = os.environ.get('TTS_PROVIDER', 'edge')
# One warm storyteller who speaks every language. Native alternatives: en-GB-RyanNeural,
# te-IN-ShrutiNeural, ta-IN-PallaviNeural, es-MX-DaliaNeural, id-ID-GadisNeural.
VOICES = {'edge': 'en-US-AvaMultilingualNeural', 'openai': 'fable'}
VOICE = os.environ.get('VOICE', VOICES[PROVIDER])
RATE = os.environ.get('RATE', '-13%')
csv = lambda k: set(filter(None, os.environ.get(k, '').split(',')))
ONLY, ONLY_LANGS, FORCE = csv('ONLY'), csv('LANGS'), bool(os.environ.get('FORCE'))
SR = 24000
BREATH = 0.3  # quiet moment added after each line, so the story is not rushed
SLOTS = asyncio.Semaphore(4)  # lines requested at once

def ffmpeg():
    exe = shutil.which('ffmpeg')
    if exe: return exe
    import imageio_ffmpeg
    return imageio_ffmpeg.get_ffmpeg_exe()

async def tts_edge(text, path):
    import edge_tts
    await edge_tts.Communicate(text, VOICE, rate=RATE).save(path)

def tts_openai(text, path):
    import urllib.request
    req = urllib.request.Request('https://api.openai.com/v1/audio/speech', method='POST',
        headers={'Authorization': 'Bearer ' + os.environ['OPENAI_API_KEY'], 'Content-Type': 'application/json'},
        data=json.dumps({'model': os.environ.get('OPENAI_TTS_MODEL', 'gpt-4o-mini-tts'), 'voice': VOICE, 'input': text,
                         'instructions': 'Warm, gentle storyteller reading a Bible story to children.'}).encode())
    with urllib.request.urlopen(req) as r, open(path, 'wb') as f:
        f.write(r.read())

def decode(path):
    """Clip -> mono 16-bit samples, with the service's leading and trailing silence trimmed."""
    trim = 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05'
    raw = subprocess.check_output([ffmpeg(), '-v', 'error', '-i', path, '-af', f'{trim},areverse,{trim},areverse',
                                   '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'])
    pcm = array.array('h', raw)
    if len(pcm) < SR * 0.3: raise RuntimeError('empty audio')
    return pcm + array.array('h', bytes(2 * int(SR * BREATH)))

def vtt_time(t):
    h, m = int(t // 3600), int(t % 3600 // 60)
    return f'{h:02d}:{m:02d}:{t % 60:06.3f}'

async def speak(text, path):
    clean = text.translate({ord(c): None for c in '“”"'})
    for attempt in range(5):
        try:
            if PROVIDER == 'openai': tts_openai(clean, path)
            else:
                async with SLOTS: await tts_edge(clean, path)
            return decode(path)
        except Exception as e:
            if attempt == 4: raise
            print('  retry:', str(e)[:80]); await asyncio.sleep(2 * 2 ** attempt)

async def do_story(st):
    out = os.path.join(OUT, st['lang']); os.makedirs(out, exist_ok=True)
    base = os.path.join(out, st['id'])
    texts = [x for scene in st['scenes'] for x in scene]
    key = hashlib.sha1(json.dumps([texts, VOICE, RATE, BREATH, PROVIDER, R]).encode()).hexdigest()[:12]
    name = f"{st['lang']}/{st['id']}"
    if not FORCE and os.path.exists(base + '.mp3') and os.path.exists(base + '.json') \
            and json.load(open(base + '.json')).get('key') == key:
        return print(f'= {name:<28} up to date')
    with tempfile.TemporaryDirectory() as tmp:
        clips = await asyncio.gather(*(speak(x, os.path.join(tmp, f'{i:03d}.mp3')) for i, x in enumerate(texts)))
    durs = [round(len(c) / SR, 3) for c in clips]
    # lay out on a timeline with the same rules as the player
    starts, t, k = [], 0.0, 0
    for si, scene in enumerate(st['scenes']):
        if si == 0: t += R['intro']
        t += R['lead']
        for _ in scene:
            starts.append(t); t += durs[k] + R['gap']; k += 1
        t += R['tail'] - R['gap']
    total = t + R['outro']
    bed = array.array('h', bytes(2 * int(total * SR)))
    for c, s in zip(clips, starts):
        a = int(s * SR); bed[a:a + len(c)] = c
    subprocess.run([ffmpeg(), '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-',
                    '-b:a', '64k', base + '.mp3'], input=bed.tobytes(), check=True)
    with open(base + '.vtt', 'w', encoding='utf-8') as f:
        f.write('WEBVTT\n\n')
        for n, (s, d, tx) in enumerate(zip(starts, durs, texts)):
            f.write(f'{n + 1}\n{vtt_time(s)} --> {vtt_time(s + d)}\n{tx}\n\n')
    json.dump({'durations': durs, 'voice': VOICE, 'provider': PROVIDER, 'duration': round(total, 2), 'key': key},
              open(base + '.json', 'w'))
    print(f'✓ {name:<28} {total:6.1f}s  ({len(clips)} lines)')

async def main():
    failed = []
    for st in DATA['stories']:
        if (ONLY and st['id'] not in ONLY) or (ONLY_LANGS and st['lang'] not in ONLY_LANGS): continue
        try: await do_story(st)
        except Exception as e: failed.append(f"{st['lang']}/{st['id']}: {e}")
    if failed: sys.exit('FAILED (run again to retry just these):\n  ' + '\n  '.join(failed))

if __name__ == '__main__':
    asyncio.run(main())
