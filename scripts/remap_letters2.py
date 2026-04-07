#!/usr/bin/env python3
"""
Remap letter audio files (second pass):
- Remove intro alif (seg 1 of video)
- Shift everything up by 1 position (ba→alif, ta→ba, tha→ta, ..., ya→waw)
- Cut new ya from next short segment at end of video (~108.83s)
- Update hamza as copy of new alif
"""
import subprocess, os, shutil

DIR = "audio/letters"
SRC = "audio/source_alphabet.mp3"
PAD = 0.05

# Step 1: Cut new ya from the short segment right after the current ya in the video
# After merged silences: 105.8422–108.8321 → next sound is 108.8321–109.3971 (0.565s)
new_cuts = [
    ("ya_new2", 108.8321 - PAD, (109.3971 - 108.8321) + PAD * 2),
]

print("Cutting new ya from end of video (~108.83s)...")
for name, t_start, t_dur in new_cuts:
    out = f"{DIR}/{name}.mp3"
    fade_out_start = max(0, t_dur - 0.05)
    cmd = [
        "ffmpeg", "-y", "-ss", str(max(0, t_start)), "-t", str(t_dur),
        "-i", SRC,
        "-af", f"afade=t=in:st=0:d=0.03,afade=t=out:st={fade_out_start}:d=0.05",
        "-q:a", "2", out
    ]
    r = subprocess.run(cmd, capture_output=True)
    print(f"  {'✓' if r.returncode==0 else '✗'} {name}.mp3")

# Step 2: Shift all letters up by 1 (intro alif disappears, ba becomes alif, etc.)
# current_name → new_name
remap = [
    ("ba",    "alif"),
    ("ta",    "ba"),
    ("tha",   "ta"),
    ("jim",   "tha"),
    ("ha",    "jim"),
    ("kha",   "ha"),
    ("dal",   "kha"),
    ("dhal",  "dal"),
    ("ra",    "dhal"),
    ("zay",   "ra"),
    ("sin",   "zay"),
    ("shin",  "sin"),
    ("sad",   "shin"),
    ("dad",   "sad"),
    ("taa",   "dad"),
    ("dhaa",  "taa"),
    ("ain",   "dhaa"),
    ("ghain", "ain"),
    ("fa",    "ghain"),
    ("qaf",   "fa"),
    ("kaf",   "qaf"),
    ("lam",   "kaf"),
    ("mim",   "lam"),
    ("nun",   "mim"),
    ("haa",   "nun"),
    ("waw",   "haa"),
    ("ya",    "waw"),
]

print("\nRenaming existing files via temp names (shift +1)...")
# First pass: rename to temp
for old, new in remap:
    src = f"{DIR}/{old}.mp3"
    tmp = f"{DIR}/_tmp_{old}.mp3"
    if os.path.exists(src):
        os.rename(src, tmp)
        print(f"  {old}.mp3 → _tmp_{old}.mp3")

# Second pass: rename temp to final
for old, new in remap:
    tmp = f"{DIR}/_tmp_{old}.mp3"
    dst = f"{DIR}/{new}.mp3"
    if os.path.exists(tmp):
        os.rename(tmp, dst)
        print(f"  _tmp_{old}.mp3 → {new}.mp3")

# Step 3: Delete old intro alif (no longer needed)
old_alif = f"{DIR}/alif.mp3"
if os.path.exists(old_alif):
    # alif.mp3 was just overwritten by ba's content via the remap above — good
    pass

# Step 4: Place new ya
for name, _, _ in new_cuts:
    base = name.replace("_new2", "")
    src = f"{DIR}/{name}.mp3"
    dst = f"{DIR}/{base}.mp3"
    if os.path.exists(src):
        os.rename(src, dst)
        print(f"  {name}.mp3 → {base}.mp3")

# Step 5: Update hamza as copy of new alif
shutil.copy(f"{DIR}/alif.mp3", f"{DIR}/hamza.mp3")
print("\n  hamza.mp3 ← copy of new alif.mp3")

# Step 6: Verify final state
print("\nFinal audio/letters/ contents:")
files = sorted(os.listdir(DIR))
for f in files:
    if f.endswith(".mp3") and not f.startswith("_"):
        size = os.path.getsize(f"{DIR}/{f}")
        print(f"  {f:20s}  {size//1024}KB")

print(f"\nTotal: {len([f for f in files if f.endswith('.mp3') and not f.startswith('_')])} files")
