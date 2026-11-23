"""Synthesize the soft instrumental background track for the app tour video.

Original and license-free: a warm pad, a soft bass and a slow plucked
arpeggio over a I-vi-IV-V style progression in C, about 72 BPM. Pure Python
(no numpy), written as 22.05 kHz mono; build.mjs widens it, adds reverb and
sets the level with ffmpeg.

Usage: python3 music.py <out.wav> [seconds]
"""

import math
import random
import struct
import sys
import wave

RATE = 22050
out = sys.argv[1]
seconds = float(sys.argv[2]) if len(sys.argv) > 2 else 115.0
n = int(RATE * seconds)
buf = [0.0] * n
random.seed(7)


def hz(midi):
    return 440.0 * 2 ** ((midi - 69) / 12)


# Cmaj9, Am7, Fmaj7, G6sus: 4 s each.
CHORDS = [
    [48, 55, 60, 64, 67, 74],
    [45, 52, 57, 60, 64, 67],
    [41, 48, 57, 60, 64, 69],
    [43, 50, 55, 60, 62, 64],
]
BAR = 4.0
TAU = 2 * math.pi


def add_tone(start, dur, freq, amp, attack, release, harmonics=(1.0,), detune=0.0):
    s0 = max(0, int(start * RATE))
    s1 = min(n, int((start + dur + release) * RATE))
    for i in range(s0, s1):
        t = i / RATE - start
        if t < attack:
            env = t / attack
        elif t < dur:
            env = 1.0
        else:
            env = max(0.0, 1.0 - (t - dur) / release)
        v = 0.0
        for k, h in enumerate(harmonics, start=1):
            v += h * math.sin(TAU * freq * k * t + detune * k)
        buf[i] += amp * env * v


def add_pluck(start, freq, amp, decay=2.6, length=2.2):
    s0 = int(start * RATE)
    s1 = min(n, int((start + length) * RATE))
    for i in range(s0, s1):
        t = i / RATE - start
        env = math.exp(-decay * t) * min(1.0, t / 0.006)
        buf[i] += amp * env * (math.sin(TAU * freq * t) + 0.25 * math.sin(TAU * 2 * freq * t))


bars = int(math.ceil(seconds / BAR))
for b in range(bars):
    chord = CHORDS[b % len(CHORDS)]
    start = b * BAR
    # Pad: upper voices, slow attack and overlapping release.
    for note in chord[1:]:
        for det in (-0.004, 0.004):
            add_tone(start, BAR, hz(note) * (1 + det), 0.018, 1.2, 1.4, (1.0, 0.18, 0.05))
    # Bass: root, one octave down.
    add_tone(start, BAR - 0.3, hz(chord[0] - 12), 0.06, 0.25, 0.8, (1.0, 0.3))
    # Arpeggio from the second bar on, eighth notes at 72 BPM (0.4167 s).
    if b >= 1:
        pattern = [2, 3, 4, 5, 4, 3, 4, 2]
        step = 60 / 72 / 2
        for k, idx in enumerate(pattern):
            if b % 4 == 3 and k >= 6:
                continue
            add_pluck(start + k * step, hz(chord[idx] + 12), 0.05 * random.uniform(0.75, 1.0))

peak = max(abs(v) for v in buf) or 1.0
with wave.open(out, "wb") as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(RATE)
    w.writeframes(b"".join(struct.pack("<h", int(v / peak * 0.85 * 32767)) for v in buf))
print(f"wrote {out}: {seconds:.0f} s")
