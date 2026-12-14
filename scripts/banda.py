"""Vuelta por la plaza · marcha original en 2/4 para la recreación de Oruro.

Instalar numpy, scipy, tinysoundfont e imageio-ffmpeg. Ejecutar
python scripts/banda.py /ruta/a/GeneralUser-GS.sf2
con GeneralUser GS de S. Christian Collins (https://schristiancollins.com/generaluser.php).
No requiere un dispositivo MIDI ni una tarjeta de sonido.
"""
from pathlib import Path
from collections import defaultdict
import random
import subprocess
import sys

import imageio_ffmpeg
import numpy as np
from scipy import signal
import tinysoundfont

RATE = 44100
BEAT = 60 / 128
BARS = 64
FRAMES = round(RATE * BEAT * BARS * 2)
FONT = Path(sys.argv[1] if len(sys.argv) > 1 else 'band.sf2')
OUTPUT = Path(__file__).resolve().parents[1] / 'public' / 'banda.mp3'
rng = random.Random(2101)
score = defaultdict(list)

# Timbre General MIDI, panorama, afinación en semitonos.
parts = [
    (56, 48, 0.01), (56, 83, -0.06), (61, 60, 0.05), (71, 37, 0.04),
    (57, 82, -0.02), (60, 46, 0.01), (66, 92, 0.07), (58, 63, -0.01),
    (58, 75, 0.05), (48, 62, 0), (8, 76, 0), (0, 47, -0.16),
]

# Cada nota ocupa una o más semicorcheas. Los tresillos ocupan un pulso.
def play(group, chan, pitch, pos, length, velocity):
    start = (pos / 4 * BEAT + rng.uniform(-0.008, 0.008)) * RATE
    end = start + length / 4 * BEAT * RATE
    volume = max(1, min(126, round(velocity) + rng.randrange(-4, 5)))
    score[group].append((round(start), chan, pitch, volume))
    score[group].append((round(end), chan, pitch, 0))


# Motivos originales. Las letras minúsculas están una octava por encima.
notes = dict(zip("FGABCDEfgabcde", [65,67,69,70,72,74,75,77,79,81,82,84,86,87]))
thirds = {n: p for n, p in zip(notes.values(), [62,63,65,67,69,70,72,74,75,77,79,81,82,84])}
notes.update({"X":66, "x":78})  # sensible de sol menor
thirds.update({66:62, 78:74})
main = [
    ("B", "D3 C1 B2 D2"), ("B", "f4 D2 f2"),
    ("G", "g3 f1 D2 B2"), ("G", "G4 -2 G1 B1"),
    ("E", "E2 E1 D1 E2 g2"), ("B", "f3 D1 B2 D2"),
    ("F", "C2 C2 AFC"), ("F", "A4 -2 B1 C1"),
]
answer = [
    ("B", "D3 C1 B2 D2"), ("B", "f2 f1 g1 f2 D2"),
    ("G", "g3 f1 D2 B2"), ("G", "G4 BCD"),
    ("E", "E3 D1 E2 g2"), ("B", "f2 D2 B2 D2"),
    ("F", "C3 B1 A2 C2"), ("B", "B5 -1 F1 A1"),
]
middle = [
    ("G", "G2 B2 D3 C1"), ("G", "B2 G2 -2 G2"),
    ("E", "B2 E2 g3 f1"), ("E", "E4 GBE"),
    ("C", "g2 g1 f1 E2 C2"), ("G", "D3 C1 B2 G2"),
    ("D", "A2 A2 DXA"), ("D", "X4 -2 A1 X1"),
]
rise = [
    ("G", "G2 B2 D3 C1"), ("G", "B2 G2 D2 B2"),
    ("E", "E2 g2 b3 g1"), ("E", "E4 -2 E2"),
    ("C", "g2 E2 CEG"), ("G", "D3 C1 B2 G2"),
    ("D", "A3 G1 X2 A2"), ("G", "G4 -2 B1 C1"),
]
final = [
    ("B", "f2 f1 D1 B2 D2"), ("B", "f3 g1 f2 D2"),
    ("G", "g2 g2 b3 g1"), ("G", "D4 B2 D2"),
    ("E", "E2 g2 b2 g2"), ("B", "f3 D1 B2 D2"),
    ("F", "C2 A2 FAC"), ("F", "f3 -1 -2 B1 C1"),
]

# Fundamental, quinta y notas interiores para los metales graves.
chords = {
    'B': (34,41,53,58,62), 'G': (31,38,50,55,58),
    'F': (29,36,53,57,60), 'E': (39,34,51,55,58),
    'C': (36,31,51,55,60), 'D': (38,33,50,54,57),
}


def arrange(bar, chord, phrase):
    section, row = divmod(bar, 8)
    t = bar * 8
    forte = [4, 3, -5, 0, -8, -2, 4, 7][section]
    rests = row == 7
    low, fifth, p, q, r = chords[chord]
    for step in (0, 4):
        if rests and step == 4:
            continue
        bass = low if step == 0 or row == 6 else fifth
        play('bass', 7, bass, t+step, 3.05, 111+forte)
        play('bass', 8, bass+12, t+step+0.07, 2.14, 86+forte)
        play('offbeat', 4, p, t+step+2, 1.55, 95+forte)
        play('offbeat', 5, q, t+step+2, 1.46, 96+forte)
        play('offbeat', 6, r, t+step+2, 1.34, 82+forte)
    cursor = 0
    for atom in phrase.split():
        triplet = len(atom) == 3
        length = 4/3 if triplet else int(atom[-1])
        for mark in atom if triplet else atom[0]:
            if mark != '-':
                n = notes[mark]
                accent = (8 if cursor == 0 else 3 if cursor == 4 else -2)
                v = 101 + forte + accent
                gate = length * (0.91 if length > 2 else 0.78)
                start = t + cursor
                # Pregunta de trompetas, respuesta de maderas y trombones.
                if section != 4 or row > 3:
                    play('melody', 0, n, start, gate, v)
                    play('melody', 1, n, start+0.085, gate*0.97, v-11)
                if section in (2,3,4,5,7):
                    play('melody', 3, n+12 if n < 80 else n, start, gate, v-13)
                if section in (1,3,6,7) or length >= 3:
                    harmony = n-5 if n%12 == low%12 else thirds[n]
                    play('melody', 2, harmony, start, gate, v-18)
                if section in (0,2,4,6,7) or row in (3,7):
                    play('melody', 4, n-12, start+0.05, gate, v-8)
                if section == 4 or (row in (3,7) and cursor > 3):
                    play('melody', 6, n-12, start, gate, v+1)
            cursor += length
    assert abs(cursor-8) < 1e-6, phrase

    def hit(stem, chan, key, at, velocity, length=1.8):
        play(stem, chan, key, t+at, length, velocity+forte)

    # El bombo sostiene el paso, los platillos marcan el contratiempo.
    hit('drum', 9, 36, 0, 112, 4)
    hit('drum', 10, 35, 0, 108, 3)
    if not rests:
        hit('drum', 9, 35, 4, 110, 3)
        hit('drum', 10, 35, 4, 92)
    if row in (1,3,5):
        hit('drum', 10, 41, 7, 85)
    if row in (0,4) or rests:
        hit('cymbal', 11, 49, 0, 105, 8)
    if not rests:
        hit('cymbal', 11, 57, 2, 78, 2.1)
        hit('cymbal', 11, 49, 6, 75, 2.1)
    if row == 7:
        strikes = [(0,110),(2,76)] + [(4+i/2, 55+7*i) for i in range(8)]
    elif row == 3:
        strikes = [(0,95),(2,73),(3,79),(4,109),(5.33,83),(6.67,90)]
    elif row % 2:
        strikes = [(0,94),(1,57),(2,82),(4,104),(6,76),(7,83)]
    else:
        strikes = [(0,97),(2,82),(3,69),(4,108),(5,65),(6,80)]
    for index, (at, strength) in enumerate(strikes):
        hit('snare', 9, 38 if index%2 == 0 else 40, at, strength, 0.78)
        if strength > 90:
            hit('snare', 10, 38, at+0.12, strength-22, 1.1)


def render(events):
    synth = tinysoundfont.Synth(samplerate=RATE, gain=-9)
    bank = synth.sfload(str(FONT))
    for chan, (program, pan, fine) in enumerate(parts):
        synth.program_select(chan, bank, 0, program, chan >= 9)
        synth.control_change(chan, 10, pan)
        synth.set_tuning(chan, fine)
    # Preceder el primer compás con el final para conservar las colas.
    pad = 4*RATE
    audio = np.zeros((pad+FRAMES, 2), dtype=np.float32)
    stream = memoryview(audio).cast('B')
    pointer = 0
    for time, chan, pitch, velocity in sorted(events):
        frame = time + pad
        if frame > pointer:
            synth.generate_simple(frame-pointer, stream[pointer*8:frame*8])
            pointer = frame
        synth.noteon(chan, pitch, velocity)
    if pointer < len(audio):
        synth.generate_simple(len(audio)-pointer, stream[pointer*8:])
    return audio[pad:]


def mix():
    audio = np.zeros((FRAMES, 2), dtype=np.float32)
    for stem, level in [('bass',-20),('offbeat',-23),('melody',-17),
                        ('drum',-19),('cymbal',-30),('snare',-24)]:
        events = [(t%FRAMES,c,n,v) for t,c,n,v in score[stem]]
        events += [(t-FRAMES,c,n,v) for t,c,n,v in events if t > FRAMES-4*RATE]
        track = render(events)
        gain = 10**(level/20) / track.std()
        print(stem, len(events), 'pico dBFS', round(20*np.log10(abs(track).max()*gain), 2))
        audio += track * gain
    # Reflexiones breves y distintas por canal para evocar la calle.
    room = np.random.default_rng(21)
    time = np.arange(RATE) / RATE
    for channel in (0, 1):
        impulse = room.normal(size=RATE) * np.exp(-time*8.5) * (time>0.032)
        impulse = signal.sosfilt(signal.butter(2, [300,5200], fs=RATE, btype='bandpass', output='sos'), impulse)
        impulse *= 0.26 / np.linalg.norm(impulse)
        impulse[int((0.037 + 0.014*channel)*RATE)] += 0.16
        impulse[int((0.089 - 0.012*channel)*RATE)] += 0.09
        wet = signal.fftconvolve(audio[:,channel], impulse.astype(np.float32))
        audio[:,channel] += wet[:FRAMES]
        audio[:len(wet)-FRAMES,channel] += wet[FRAMES:]
    # Saturación suave y margen para la conversión MP3.
    audio = np.tanh(audio*1.18)
    return audio * (0.56 / np.max(np.abs(audio)))


if __name__ == '__main__':
    for i, measure in enumerate(main+answer+middle+rise+main+answer+final+answer):
        arrange(i, *measure)
    output = mix()
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
    subprocess.run([ffmpeg, '-v', 'error', '-y', '-f', 'f32le', '-ar', str(RATE),
                    '-ac', '2', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '224k',
                    '-metadata', 'title=Vuelta por la plaza', str(OUTPUT)],
                   input=output.astype('<f4').tobytes(), check=True)
    decoded = subprocess.check_output([ffmpeg, '-v', 'error', '-i', str(OUTPUT),
                                       '-f', 'f32le', '-'])
    pcm = np.frombuffer(decoded, dtype='<f4').reshape((-1, 2))
    assert len(pcm) == FRAMES and np.max(np.abs(pcm)) < 1
    print('segundos', len(pcm)/RATE, 'pico', np.abs(pcm).max(),
          'RMS dBFS', 20*np.log10(pcm.std()), 'salto', np.abs(pcm[0]-pcm[-1]))
