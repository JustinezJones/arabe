#!/usr/bin/env python3
"""
Parse ffmpeg silencedetect output and cut individual letter audio files.
Letters in DLI shape-family order matching data.js IDs.
"""
import subprocess, os

# Letter IDs in Arabic alphabet order (matching data.js)
LETTER_IDS = [
    'alif',   # ا
    'ba',     # ب
    'ta',     # ت
    'tha',    # ث
    'jim',    # ج
    'ha',     # ح
    'kha',    # خ
    'dal',    # د
    'dhal',   # ذ
    'ra',     # ر
    'zay',    # ز
    'sin',    # س
    'shin',   # ش
    'sad',    # ص
    'dad',    # ض
    'taa',    # ط
    'dhaa',   # ظ
    'ain',    # ع
    'ghain',  # غ
    'fa',     # ف
    'qaf',    # ق
    'kaf',    # ك
    'lam',    # ل
    'mim',    # م
    'nun',    # ن
    'haa',    # ه
    'waw',    # و
    'ya',     # ي
]

# Silence segments from ffmpeg silencedetect output
# Format: (silence_start, silence_end)
RAW_SILENCES = [
    (0,        1.2057),
    (4.1713,   4.7134),
    (4.7135,   5.0179),
    (7.2950,   7.8633),
    (9.5324,   10.0213),
    (13.0543,  13.8774),
    (14.4754,  17.2599),  # big gap
    (18.1047,  18.5990),
    (18.6007,  20.7814),  # big gap
    (21.2566,  24.3373),  # big gap
    (24.8953,  27.7146),  # big gap
    (28.3853,  31.0838),  # big gap
    (31.6480,  34.4511),  # big gap
    (35.2276,  37.9946),  # big gap
    (38.6276,  41.5665),  # big gap
    (42.1511,  45.0025),  # big gap
    (45.5987,  48.4275),  # big gap
    (48.9011,  51.9461),  # big gap
    (52.7300,  55.2938),  # big gap
    (56.3149,  60.0221),  # big gap
    (60.8712,  63.5168),  # big gap
    (64.0860,  67.0218),  # big gap
    (67.4661,  70.4736),  # big gap
    (71.0547,  73.8936),  # big gap
    (74.5716,  77.2944),  # big gap
    (78.5616,  80.8221),  # big gap
    (81.3966,  84.2007),  # big gap
    (84.8539,  85.4387),
    (85.4936,  87.6066),  # big gap
    (88.4294,  89.0205),
    (89.0390,  91.2964),  # big gap
    (92.2183,  94.5248),  # big gap
    (94.5454,  94.8461),
    (95.5428,  95.9254),
    (95.9461,  98.0159),  # big gap
    (98.0397,  98.3645),
    (99.2899,  101.6817), # big gap
    (102.3331, 105.2310), # big gap
    (105.8422, 106.4723),
    (106.4742, 108.8321), # big gap
    (109.3971, 113.4337), # big gap
    (114.3439, 116.3143), # big gap
    (122.2551, 122.8877),
    (127.4480, 128.4209),
    (129.9048, 130.2872),
]

TOTAL_DURATION = 130.287

def merge_close_silences(silences, gap=0.1):
    """Merge silence segments that are very close together."""
    merged = []
    for s, e in silences:
        if merged and s - merged[-1][1] < gap:
            merged[-1] = (merged[-1][0], e)
        else:
            merged.append([s, e])
    return merged

def find_sound_segments(silences, total):
    """Find sound segments between silence periods."""
    segments = []
    for i, (s_start, s_end) in enumerate(silences):
        # Sound starts when silence ends
        sound_start = s_end
        # Sound ends when next silence begins (or end of file)
        if i + 1 < len(silences):
            sound_end = silences[i + 1][0]
        else:
            sound_end = total
        duration = sound_end - sound_start
        if duration > 0.15:  # filter out noise
            segments.append((sound_start, sound_end, duration))
    return segments

merged = merge_close_silences(RAW_SILENCES, gap=0.08)
segments = find_sound_segments(merged, TOTAL_DURATION)

print(f"Found {len(segments)} sound segments:")
for i, (start, end, dur) in enumerate(segments):
    letter = LETTER_IDS[i] if i < len(LETTER_IDS) else f"extra_{i}"
    print(f"  {i+1:2d}. {letter:8s}  {start:7.3f}s – {end:7.3f}s  ({dur:.3f}s)")

print(f"\nMapping {len(segments)} segments to {len(LETTER_IDS)} letters")

# Cut each segment with a tiny pad on each side
OUT_DIR = "audio/letters"
os.makedirs(OUT_DIR, exist_ok=True)
SRC = "audio/source_alphabet.mp3"
PAD = 0.05  # 50ms padding

for i, (start, end, dur) in enumerate(segments):
    if i >= len(LETTER_IDS):
        break
    letter_id = LETTER_IDS[i]
    out_path = f"{OUT_DIR}/{letter_id}.mp3"
    t_start = max(0, start - PAD)
    t_dur = (end - start) + PAD * 2

    cmd = [
        "ffmpeg", "-y",
        "-ss", str(t_start),
        "-t", str(t_dur),
        "-i", SRC,
        "-af", "afade=t=in:st=0:d=0.03,afade=t=out:st=" + str(t_dur - 0.05) + ":d=0.05",
        "-q:a", "2",
        out_path
    ]
    result = subprocess.run(cmd, capture_output=True)
    status = "✓" if result.returncode == 0 else "✗"
    print(f"  {status} {letter_id}.mp3  ({t_start:.2f}s, {t_dur:.2f}s duration)")

print("\nDone! Audio files written to audio/letters/")
