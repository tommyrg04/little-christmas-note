#!/usr/bin/env python3
"""
Genera la campanita mágica de la sorpresa final: un glissando de cajita musical
con cascabeles. Salida: assets/audio/magia.mp3
Uso: python3 tools/make_chime.py
"""
import os
import subprocess
import sys
import wave

import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
from make_music import SR, freq, reverb, tine  # noqa: E402


def sleigh_bells(dur, rng):
    n = int(SR * dur)
    t = np.arange(n) / SR
    out = np.zeros(n)
    for start in np.arange(0, dur - 0.3, 0.11):
        k = int(start * SR)
        m = int(0.25 * SR)
        tt = np.arange(m) / SR
        noise = rng.standard_normal(m)
        # filtro paso-alto sencillo: diferencia de muestras
        noise = np.diff(noise, prepend=0)
        ring = sum(np.sin(2 * np.pi * f * tt) for f in (5200, 6900, 8300)) / 3
        env = np.exp(-tt * 28)
        out[k:k + m] += (0.5 * noise + ring) * env * 0.16
    fade = np.minimum(1, (dur - t) / 0.6)
    return out * np.clip(fade, 0, 1)


def main():
    rng = np.random.default_rng(3)
    dur = 3.6
    out = np.zeros(int(SR * (dur + 3)))
    notes = ["C5", "E5", "G5", "C6", "E6", "G6", "C7"]
    for i, name in enumerate(notes):
        s = tine(freq(name), 1.2, 0.5 - i * 0.03, 0.8)
        k = int(i * 0.065 * SR)
        out[k:k + len(s)] += s[: len(out) - k]
    # acorde final brillante
    for name in ["C6", "E6", "G6"]:
        s = tine(freq(name), 2.0, 0.28, 0.6)
        k = int(0.55 * SR)
        out[k:k + len(s)] += s[: len(out) - k]
    bells = sleigh_bells(dur, rng)
    out[: len(bells)] += bells
    out = reverb(out, 2.0, 0.35)
    out = out[: int(SR * (dur + 1.5))]
    fade = int(SR * 1.2)
    out[-fade:] *= np.linspace(1, 0, fade)
    out = out / np.max(np.abs(out)) * 0.8
    pcm = (out * 32767).astype(np.int16)
    tmp = "assets/audio/_chime.wav"
    with wave.open(tmp, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", tmp, "-c:a", "libmp3lame",
                    "-b:a", "96k", "assets/audio/magia.mp3"], check=True)
    os.remove(tmp)
    print("assets/audio/magia.mp3 listo")


if __name__ == "__main__":
    main()
