import React from 'react'
import {AbsoluteFill, Sequence, staticFile} from 'remotion'
import {Audio} from '@remotion/media'
import {
  Act1Hook,
  Act2Languages,
  Act3Journey,
  Act4Lessons,
  Act5Pillars,
  Act6DarkArena,
  Act7Capstones,
  Act8Outro,
  PILLAR_SLICE,
} from './scenesV2'

type Sfx = [at: number, sound: string, volume: number]
type Act = {name: string, duration: number, render: (d: number) => React.ReactNode, sfx: Sfx[]}

const acts: Act[] = [
  {
    name: 'Act 1 · Hook',
    duration: 105,
    render: d => <Act1Hook duration={d} />,
    sfx: [[2, 'whoosh', 0.3], [28, 'switch', 0.25], [96, 'whoosh', 0.32]],
  },
  {
    name: 'Act 2 · 9 Languages',
    duration: 120,
    render: d => <Act2Languages duration={d} />,
    sfx: [[46, 'page-turn', 0.32]],
  },
  {
    name: 'Act 3 · Learning Journey',
    duration: 120,
    render: d => <Act3Journey duration={d} />,
    sfx: [[0, 'whoosh', 0.28], [46, 'mouse-click', 0.48], [52, 'switch', 0.28]],
  },
  {
    name: 'Act 4 · Visual Lessons',
    duration: 130,
    render: d => <Act4Lessons duration={d} />,
    sfx: [[0, 'whoosh', 0.28], [58, 'mouse-click', 0.4], [66, 'ding', 0.25]],
  },
  {
    name: 'Act 5 · 7 Pillars Montage',
    duration: PILLAR_SLICE * 7,
    render: d => <Act5Pillars duration={d} />,
    sfx: Array.from({length: 7}, (_, i): Sfx => [i * PILLAR_SLICE, i === 0 ? 'whoosh' : 'switch', i === 0 ? 0.32 : 0.26]),
  },
  {
    name: 'Act 6 · Dark Mode & Practice',
    duration: 175,
    render: d => <Act6DarkArena duration={d} />,
    sfx: [[0, 'whoosh', 0.38], [58, 'mouse-click', 0.42], [108, 'mouse-click', 0.45], [118, 'ding', 0.28]],
  },
  {
    name: 'Act 7 · Capstones & Progress',
    duration: 120,
    render: d => <Act7Capstones duration={d} />,
    sfx: [[0, 'page-turn', 0.34], [14, 'switch', 0.24]],
  },
  {
    name: 'Act 8 · Outro',
    duration: 125,
    render: d => <Act8Outro duration={d} />,
    sfx: [[0, 'whoosh', 0.32], [28, 'ding', 0.36]],
  },
]

const OVERLAP = 8
const timeline = acts.reduce<(Act & {from: number})[]>((acc, a) => {
  const prev = acc[acc.length - 1]
  return [...acc, {...a, from: prev ? prev.from + prev.duration - OVERLAP : 0}]
}, [])

const last = timeline[timeline.length - 1]
export const PROMO_V2_FRAMES = last.from + last.duration

export const PromoV2: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: '#fffef9'}}>
    {/* Subtle synthesized ambient pluck/pad bed */}
    <Audio src={staticFile('sfx/bed.wav')} volume={0.18} />

    {timeline.map(({name, from, duration, render}) => (
      <Sequence key={name} name={name} from={from} durationInFrames={duration}>
        {render(duration)}
      </Sequence>
    ))}

    {timeline.flatMap(({name, from, sfx}) =>
      sfx.map(([at, s, v], i) => (
        <Sequence key={`${name}-${i}`} name={`${s}`} from={from + at} durationInFrames={45}>
          <Audio src={staticFile(`sfx/${s}.wav`)} volume={v} />
        </Sequence>
      ))
    )}
  </AbsoluteFill>
)
