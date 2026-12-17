// Generates a clean, minimal, warm ambient pluck-and-pad background WAV (38s, 44.1kHz stereo).
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'

const out = path.join(fileURLToPath(new URL('..', import.meta.url)), 'public/sfx/bed.wav')
const SR = 44100
const DURATION = 38
const N = SR * DURATION
const left = new Float32Array(N)
const right = new Float32Array(N)

// Warm uplifting progression (Fmaj7 -> Cmaj7 -> G6 -> Am7), 120 BPM (0.5s/beat, 2s/bar)
const chords = [
  [174.61, 220.00, 261.63, 329.63, 392.00], // Fmaj9
  [130.81, 196.00, 246.94, 329.63, 392.00], // Cmaj7
  [196.00, 246.94, 293.66, 329.63, 440.00], // G6/9
  [220.00, 261.63, 329.63, 392.00, 493.88], // Am9
]

const arpSteps = [1, 2, 3, 4, 2, 3, 4, 3] // gentle eighth-note plucks

for (let i = 0; i < N; i++) {
  const t = i / SR
  const bar = Math.floor(t / 2.0)
  const chord = chords[bar % chords.length]
  const barT = t - bar * 2.0

  // Soft warm pad swell per bar
  const padEnv = Math.sin(Math.min(1, barT / 0.35) * Math.PI * 0.5) * Math.min(1, (2.0 - barT) / 0.25)
  let padL = 0
  let padR = 0
  for (let c = 0; c < 4; c++) {
    const f = chord[c]
    const w = c === 0 ? 0.28 : 0.14
    const s1 = Math.sin(2 * Math.PI * f * t)
    const s2 = Math.sin(2 * Math.PI * (f * 1.0025) * t + 0.7)
    padL += (s1 * 0.65 + s2 * 0.35) * w
    padR += (s1 * 0.35 + s2 * 0.65) * w
  }
  padL *= padEnv * 0.22
  padR *= padEnv * 0.22

  // Crisp subtle marimba-like eighth-note pluck
  const stepDur = 0.25
  const stepIdx = Math.floor(t / stepDur)
  const stepT = t - stepIdx * stepDur
  const noteFreq = chord[arpSteps[stepIdx % arpSteps.length]] * 2
  const pluckEnv = Math.exp(-stepT * 11.5) * Math.min(1, stepT / 0.008)
  const pluck = (Math.sin(2 * Math.PI * noteFreq * t) + 0.22 * Math.sin(4 * Math.PI * noteFreq * t)) * pluckEnv * 0.11
  const pan = 0.5 + 0.28 * Math.sin(stepIdx * 1.1)

  // Soft sub pulse on beats 0 and 2 of each bar
  const beatT = barT % 1.0
  const pulse = Math.sin(2 * Math.PI * (chord[0] * 0.5) * t) * Math.exp(-beatT * 4.5) * 0.18

  // Smooth fade in (1.0s) and fade out (2.2s)
  const fade = Math.min(1, t / 1.0) * Math.min(1, (DURATION - t) / 2.2)

  left[i] = Math.max(-0.95, Math.min(0.95, (padL + pluck * (1 - pan) + pulse) * fade))
  right[i] = Math.max(-0.95, Math.min(0.95, (padR + pluck * pan + pulse) * fade))
}

// Write 16-bit PCM WAV
const dataBytes = N * 4
const buf = Buffer.alloc(44 + dataBytes)
buf.write('RIFF', 0)
buf.writeUInt32LE(36 + dataBytes, 4)
buf.write('WAVE', 8)
buf.write('fmt ', 12)
buf.writeUInt32LE(16, 16)
buf.writeUInt16LE(1, 20)
buf.writeUInt16LE(2, 22)
buf.writeUInt32LE(SR, 24)
buf.writeUInt32LE(SR * 4, 28)
buf.writeUInt16LE(4, 32)
buf.writeUInt16LE(16, 34)
buf.write('data', 36)
buf.writeUInt32LE(dataBytes, 40)

for (let i = 0; i < N; i++) {
  buf.writeInt16LE(Math.round(left[i] * 32767), 44 + i * 4)
  buf.writeInt16LE(Math.round(right[i] * 32767), 46 + i * 4)
}

fs.writeFileSync(out, buf)
console.log(`Generated ${out} (${(buf.length / 1024 / 1024).toFixed(2)} MB)`)
