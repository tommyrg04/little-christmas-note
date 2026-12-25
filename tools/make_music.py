#!/usr/bin/env python3
"""
Genera una cajita musical de "Noche de Paz" (Franz Gruber, 1818 — dominio público).
Salida: assets/audio/noche-de-paz.mp3  (necesita numpy y ffmpeg)

Uso: python3 tools/make_music.py
"""
import subprocess
import wave

import numpy as np

SR = 44100
BPM = 64
BEAT = 60.0 / BPM

NOTE = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}


def freq(name):
    n, octave = name[:-1], int(name[-1])
    semis = NOTE[n[0]] + (1 if "#" in n else 0) + (octave - 4) * 12 - 9
    return 440.0 * 2 ** (semis / 12)


# (nota, duración en negras) — compás de 3/4
MELODY = [
    ("G4", 1.5), ("A4", .5), ("G4", 1), ("E4", 3),
    ("G4", 1.5), ("A4", .5), ("G4", 1), ("E4", 3),
    ("D5", 2), ("D5", 1), ("B4", 3),
    ("C5", 2), ("C5", 1), ("G4", 3),
    ("A4", 2), ("A4", 1), ("C5", 1.5), ("B4", .5), ("A4", 1),
    ("G4", 1.5), ("A4", .5), ("G4", 1), ("E4", 3),
    ("A4", 2), ("A4", 1), ("C5", 1.5), ("B4", .5), ("A4", 1),
    ("G4", 1.5), ("A4", .5), ("G4", 1), ("E4", 3),
    ("D5", 2), ("D5", 1), ("F5", 1.5), ("D5", .5), ("B4", 1),
    ("C5", 3), ("E5", 3),
    ("C5", 1.5), ("G4", .5), ("E4", 1), ("G4", 1.5), ("F4", .5), ("D4", 1),
    ("C4", 6),
]

CHORDS = {
    "C": ["C3", "G3", "E4"], "F": ["F2", "C3", "A3"], "G7": ["G2", "F3", "B3"],
    "G": ["G2", "D3", "B3"],
}
BARS = ["C", "C", "C", "C", "G7", "G", "C", "C", "F", "F", "C", "C",
        "F", "F", "C", "C", "G7", "G7", "C", "C", "C", "G7", "C", "C"]


def tine(f, dur, vel=1.0, bright=1.0):
    n = int(SR * (dur + 2.6))
    t = np.arange(n) / SR
    decay = np.exp(-t * (2.2 + f / 900))
    s = (np.sin(2 * np.pi * f * t)
         + 0.32 * bright * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 5)
         + 0.10 * bright * np.sin(2 * np.pi * 5.43 * f * t) * np.exp(-t * 16))
    attack = np.minimum(t / 0.004, 1.0)
    return s * decay * attack * vel


def render(octave_shift=0, mel_vel=0.55, acc_vel=0.20):
    total = sum(d for _, d in MELODY) * BEAT + 4
    out = np.zeros(int(SR * total))

    def add(sig, start):
        i = int(start * SR)
        j = min(i + len(sig), len(out))
        out[i:j] += sig[: j - i]

    t = 0.0
    for name, d in MELODY:
        f = freq(name) * (2 ** octave_shift)
        add(tine(f, d * BEAT, mel_vel), t)
        # una octava suave encima para que brille
        add(tine(f * 2, d * BEAT, mel_vel * 0.12, 0.4), t + 0.012)
        t += d * BEAT

    for b, chord in enumerate(BARS):
        root, fifth, third = CHORDS[chord]
        start = b * 3 * BEAT
        for k, note in enumerate([root, fifth, third]):
            add(tine(freq(note), BEAT, acc_vel * (1.15 if k == 0 else 0.85), 0.5), start + k * BEAT)
    return out


def reverb(x, seconds=2.4, mix=0.32):
    rng = np.random.default_rng(7)
    n = int(SR * seconds)
    t = np.arange(n) / SR
    ir = rng.standard_normal(n) * np.exp(-t / 0.55)
    ir[: int(0.012 * SR)] = 0
    ir /= np.sqrt(np.sum(ir ** 2))
    size = 1 << int(np.ceil(np.log2(len(x) + n)))
    wet = np.fft.irfft(np.fft.rfft(x, size) * np.fft.rfft(ir, size), size)[: len(x) + n]
    dry = np.concatenate([x, np.zeros(n)])
    return dry * (1 - mix) + wet * mix * 0.9


def main():
    a = render(0, 0.55, 0.20)
    b = render(1, 0.42, 0.17)  # segunda vuelta una octava arriba, más delicada
    gap = np.zeros(int(SR * 0.4))
    song = np.concatenate([a[: -int(SR * 2.2)], gap, b])
    song = reverb(song)
    fade = int(SR * 3)
    song[-fade:] *= np.linspace(1, 0, fade)
    song = song / np.max(np.abs(song)) * 0.85
    pcm = (song * 32767).astype(np.int16)

    wav_path = "assets/audio/_tmp.wav"
    with wave.open(wav_path, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", wav_path, "-c:a", "libmp3lame",
                    "-b:a", "96k", "assets/audio/noche-de-paz.mp3"], check=True)
    subprocess.run(["rm", wav_path], check=True)
    print("assets/audio/noche-de-paz.mp3 listo,", round(len(song) / SR), "segundos")


if __name__ == "__main__":
    main()
