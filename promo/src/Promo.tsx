import React from 'react'
import {AbsoluteFill, Sequence, staticFile} from 'remotion'
import {Audio} from '@remotion/media'
import {Dissolve, type Lang, Paper} from './lib'
import {Headline} from './parts'
import {BUG_SWAP, BugScene, CafeScene, CodeScene, Intro, Outro, PICK_CLICK, Picker, PillarsScene, PracticeScene, SketchScene, StepsScene, WalkScene} from './scenes'

type Sfx = [at: number, sound: string, volume: number]
type Scene = {name: string, duration: number, render: (d: number) => React.ReactNode, sfx: Sfx[]}

// A kinetic headline card: a whoosh in, a click as its cursor lands.
const head = (words: string[], mark: number, lang: Lang, duration = 66): Scene => ({
  name: words.join(' '), duration,
  render: d => <Dissolve duration={d}><Paper><Headline words={words} mark={mark} lang={lang} /></Paper></Dissolve>,
  sfx: [[0, 'whoosh', 0.35], [4 + mark * 5 + 20, 'mouse-click', 0.3]],
})

// Durations in frames at 30 fps; sound times are relative to each scene.
const scenes: Scene[] = [
  {name: 'Intro', duration: 150, render: d => <Intro duration={d} />, sfx: [[40, 'mouse-click', 0.5], [92, 'mouse-click', 0.35], [107, 'mouse-click', 0.35]]},
  head(['Pick', 'a', 'language.'], 2, 'html-css'),
  {name: 'Picker', duration: 190, render: d => <Picker duration={d} />, sfx: [[44, 'whoosh', 0.25], [88, 'whoosh', 0.22], [PICK_CLICK, 'mouse-click', 0.5], [PICK_CLICK + 22, 'whoosh', 0.3]]},
  head(['Plan', 'your', 'path.'], 2, 'go'),
  {name: 'Learning steps', duration: 170, render: d => <StepsScene duration={d} />, sfx: [[40, 'mouse-click', 0.45], [86, 'mouse-click', 0.45], [90, 'switch', 0.25]]},
  head(['See', 'it', 'drawn.'], 2, 'python'),
  {name: 'Sketch', duration: 122, render: d => <SketchScene duration={d} />, sfx: [[30, 'mouse-click', 0.35], [66, 'mouse-click', 0.35], [100, 'mouse-click', 0.35]]},
  head(['Tap', 'any', 'word.'], 2, 'csharp'),
  {name: 'Code', duration: 210, render: d => <CodeScene duration={d} />, sfx: [[50, 'mouse-click', 0.45], [100, 'mouse-click', 0.5], [104, 'switch', 0.25], [150, 'mouse-click', 0.5], [164, 'ding', 0.25]]},
  head(['Follow', 'every', 'line.'], 2, 'typescript', 70),
  {name: 'Walkthrough', duration: 150, render: d => <WalkScene duration={d} />, sfx: [[44, 'mouse-click', 0.45], [86, 'mouse-click', 0.45]]},
  head(['Break', 'it.', 'Fix', 'it.'], 2, 'rust', 70),
  {name: 'Bug hunt', duration: 150, render: d => <BugScene duration={d} />, sfx: [[30, 'mouse-click', 0.45], [BUG_SWAP, 'page-turn', 0.4], [BUG_SWAP + 4, 'mouse-click', 0.45], [BUG_SWAP + 40, 'mouse-click', 0.45], [BUG_SWAP + 48, 'ding', 0.25]]},
  head(['Go', 'beyond', 'syntax.'], 2, 'cpp', 64),
  {name: 'Pillars', duration: 156, render: d => <PillarsScene duration={d} />, sfx: [[38, 'switch', 0.25], [76, 'switch', 0.25], [114, 'switch', 0.25]]},
  head(['Drill', 'like', 'an', 'interview.'], 3, 'zig', 66),
  {name: 'Practice', duration: 150, render: d => <PracticeScene duration={d} />, sfx: [[44, 'mouse-click', 0.48], [92, 'mouse-click', 0.48], [98, 'ding', 0.28]]},
  head(['Then', 'build', 'something', 'real.'], 3, 'javascript', 74),
  {name: 'Café', duration: 120, render: d => <CafeScene duration={d} />, sfx: [[46, 'mouse-click', 0.45], [50, 'page-turn', 0.3]]},
  {name: 'Outro', duration: 166, render: d => <Outro duration={d} />, sfx: [[56, 'whoosh', 0.35], [100, 'ding', 0.3]]},
]

// Neighbouring scenes overlap by this much so each blur-dissolve hands over.
const OVERLAP = 10
const timeline = scenes.reduce<(Scene & {from: number})[]>((acc, s) => {
  const prev = acc[acc.length - 1]
  return [...acc, {...s, from: prev ? prev.from + prev.duration - OVERLAP : 0}]
}, [])
const last = timeline[timeline.length - 1]
export const PROMO_FRAMES = last.from + last.duration

export const Promo: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: '#fffef9'}}>
    {timeline.map(({name, from, duration, render}) => (
      <Sequence key={name} name={name} from={from} durationInFrames={duration}>{render(duration)}</Sequence>
    ))}
    {timeline.flatMap(({name, from, sfx}) => sfx.map(([at, s, v], i) => (
      <Sequence key={`${name}-${i}`} name={s} from={from + at} durationInFrames={60}>
        <Audio src={staticFile(`sfx/${s}.wav`)} volume={v} />
      </Sequence>
    )))}
  </AbsoluteFill>
)
