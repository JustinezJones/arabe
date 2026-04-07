#!/usr/bin/env python3
"""
Remap letter audio files:
- Remove ba, ta, tha (from intro section, segs 2-4)
- Shift everything up by 3 positions
- Cut new haa, waw, ya from extra segments at end of video
"""
import subprocess, os, shutil

DIR = "audio/letters"
SRC = "audio/source_alphabet.mp3"
PAD = 0.05

# Step 1: Cut new haa, waw, ya from extra segments at end of video
# Segment 29: 98.365s - 99.290s → haa
# Segment 30: 101.682s - 102.333s → waw
# Segment 31: 105.231s - 105.842s → ya
new_cuts = [
    ("haa_new", 98.365 - PAD,  (99.290  - 98.365) + PAD*2),
    ("waw_new", 101.682 - PAD, (102.333 - 101.682) + PAD*2),
    ("ya_new",  105.231 - PAD, (105.842 - 105.231) + PAD*2),
]

print("Cutting new haa, waw, ya from end of video...")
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

# Step 2: Rename existing files to temp names to avoid conflicts
# Mapping: current_name → new_name
remap = [
    # current    → new (shifted up 3)
    ("jim",    "ba"),
    ("ha",     "ta"),
    ("kha",    "tha"),
    ("dal",    "jim"),
    ("dhal",   "ha"),
    ("ra",     "kha"),
    ("zay",    "dal"),
    ("sin",    "dhal"),
    ("shin",   "ra"),
    ("sad",    "zay"),
    ("dad",    "sin"),
    ("taa",    "shin"),
    ("dhaa",   "sad"),
    ("ain",    "dad"),
    ("ghain",  "taa"),
    ("fa",     "dhaa"),
    ("qaf",    "ain"),
    ("kaf",    "ghain"),
    ("lam",    "fa"),
    ("mim",    "qaf"),
    ("nun",    "kaf"),
    ("haa",    "lam"),
    ("waw",    "mim"),
    ("ya",     "nun"),
]

print("\nRenaming existing files via temp names...")
# First pass: rename all to temp to avoid overwrite conflicts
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

# Step 3: Place new haa, waw, ya
for name, _, _ in new_cuts:
    base = name.replace("_new", "")
    src = f"{DIR}/{name}.mp3"
    dst = f"{DIR}/{base}.mp3"
    if os.path.exists(src):
        os.rename(src, dst)
        print(f"  {name}.mp3 → {base}.mp3")

# Step 4: Delete old ba, ta, tha (from intro) — they no longer exist after remap
# (they were overwritten by the shift), but clean up any remnants
for f in ["ba", "ta", "tha"]:
    tmp = f"{DIR}/_tmp_{f}.mp3"
    if os.path.exists(tmp):
        os.remove(tmp)

# Step 5: Update hamza to still copy from alif
shutil.copy(f"{DIR}/alif.mp3", f"{DIR}/hamza.mp3")
print("\n  hamza.mp3 ← copy of alif.mp3")

# Step 6: Verify final state
print("\nFinal audio/letters/ contents:")
files = sorted(os.listdir(DIR))
for f in files:
    if f.endswith(".mp3") and not f.startswith("_"):
        size = os.path.getsize(f"{DIR}/{f}")
        print(f"  {f:20s}  {size//1024}KB")

print(f"\nTotal: {len([f for f in files if f.endswith('.mp3') and not f.startswith('_')])} files")
