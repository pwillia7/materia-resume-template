"""Render the site's original 16-bar chiptune loop to public/music/theme.wav.

Placeholder music: replace public/music/theme.wav with any track you have the rights to.
Run: python3 scripts/render_theme.py
"""

import math
import struct
import wave
from pathlib import Path

RATE = 22050
BPM = 88
STEP = 60 / BPM / 2
STEPS_PER_BAR = 8

CHORDS = {
    "Am": (45, (57, 60, 64)),
    "F": (41, (53, 57, 60)),
    "C": (48, (55, 60, 64)),
    "G": (43, (55, 59, 62)),
    "Dm": (38, (53, 57, 62)),
    "E": (40, (56, 59, 64)),
    "Em": (40, (55, 59, 64)),
}
PROGRESSION = ["Am", "F", "C", "G", "Am", "F", "Dm", "E", "F", "G", "Em", "Am", "Dm", "G", "E", "E"]
MELODY = [
    [(0, 76, 3), (3, 74, 1), (4, 72, 2), (6, 71, 2)],
    [(0, 72, 4), (4, 69, 4)],
    [(0, 67, 2), (2, 72, 2), (4, 76, 3), (7, 74, 1)],
    [(0, 74, 6)],
    [(0, 76, 2), (2, 77, 2), (4, 79, 3), (7, 77, 1)],
    [(0, 76, 4), (4, 72, 4)],
    [(0, 74, 2), (2, 72, 2), (4, 69, 2), (6, 71, 2)],
    [(0, 68, 6)],
    [(0, 69, 2), (2, 72, 2), (4, 77, 4)],
    [(0, 79, 3), (3, 77, 1), (4, 74, 4)],
    [(0, 76, 4), (4, 71, 4)],
    [(0, 72, 3), (3, 71, 1), (4, 69, 4)],
    [(0, 77, 2), (2, 76, 2), (4, 74, 4)],
    [(0, 74, 2), (2, 72, 2), (4, 71, 4)],
    [(0, 71, 4), (4, 68, 4)],
    [(0, 64, 6)],
]
ARP = [0, 1, 2, 1, 3, 2, 1, 2]


def hz(midi):
    return 440 * 2 ** ((midi - 69) / 12)


def wave_fn(kind, phase):
    p = phase % 1.0
    if kind == "sine":
        return math.sin(2 * math.pi * p)
    if kind == "triangle":
        return 4 * abs(p - 0.5) - 1
    return 1.0 if p < 0.5 else -1.0


def render():
    total_steps = len(PROGRESSION) * STEPS_PER_BAR
    length = int(total_steps * STEP * RATE)
    buf = [0.0] * length

    def voice(freq, start, dur, kind, peak, attack, soften=False):
        begin = int(start * RATE)
        release = dur * 0.25
        end = min(length, begin + int((dur + release * 3) * RATE))
        lp = 0.0
        for i in range(begin, end):
            t = (i - begin) / RATE
            if t < attack:
                env = peak * t / attack
            elif t < max(attack, dur * 0.6):
                env = peak
            else:
                env = peak * math.exp(-(t - max(attack, dur * 0.6)) / release)
            s = wave_fn(kind, freq * t) * env
            if soften:
                lp += 0.35 * (s - lp)
                s = lp
            # Notes that ring past the loop point wrap to the start, so the loop is seamless.
            buf[i % length] += s

    for step in range(total_steps):
        t = step * STEP
        bar, beat = divmod(step, STEPS_PER_BAR)
        root, pad = CHORDS[PROGRESSION[bar]]
        if beat == 0:
            for n in pad:
                voice(hz(n), t, STEP * STEPS_PER_BAR, "sine", 0.035, 0.25)
            voice(hz(root), t, STEP * 3, "triangle", 0.22, 0.01)
        if beat == 4:
            voice(hz(root + 7), t, STEP * 3, "triangle", 0.18, 0.01)
        tones = list(pad) + [pad[0] + 12]
        voice(hz(tones[ARP[beat]] + 12), t, STEP * 0.9, "square", 0.018, 0.005, soften=True)
        for at, midi, steps in MELODY[bar]:
            if at == beat:
                voice(hz(midi), t, STEP * steps * 0.95, "triangle", 0.11, 0.02)

    peak = max(abs(s) for s in buf) or 1.0
    gain = 0.8 / peak
    return b"".join(struct.pack("<h", int(max(-1, min(1, s * gain)) * 32767)) for s in buf)


if __name__ == "__main__":
    out = Path(__file__).resolve().parent.parent / "public" / "music" / "theme.wav"
    out.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(out), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(RATE)
        w.writeframes(render())
    print(f"wrote {out}")
