import React from 'react'
import {AbsoluteFill, Sequence, staticFile} from 'remotion'
import {Audio} from '@remotion/media'
import {Dissolve, Paper} from './lib'
import {Headline} from './parts'
import {BugScene, CafeScene, CodeScene, Intro, Outro, Picker, SketchScene, WalkScene} from './scenes'

// [start, duration] in frames at 30 fps. Neighbouring scenes overlap by 10
// frames so each blur-dissolve hands over to the next.
const head = (words: string[], mark: number, lang: 'go' | 'rust' | 'python') => (d: number) =>
  <Dissolve duration={d}><Paper><Headline words={words} mark={mark} lang={lang} /></Paper></Dissolve>

const timeline: [string, number, number, (d: number) => React.ReactNode][] = [
  ['Intro', 0, 150, d => <Intro duration={d} />],
  ['Pick a language', 140, 66, head(['Pick', 'a', 'language.'], 2, 'go')],
  ['Picker', 196, 132, d => <Picker duration={d} />],
  ['See it drawn', 318, 66, head(['See', 'it', 'drawn.'], 2, 'go')],
  ['Sketch', 374, 122, d => <SketchScene duration={d} />],
  ['Tap any word', 486, 66, head(['Tap', 'any', 'word.'], 2, 'go')],
  ['Code', 542, 184, d => <CodeScene duration={d} />],
  ['Follow every line', 716, 70, head(['Follow', 'every', 'line.'], 2, 'rust')],
  ['Walkthrough', 776, 150, d => <WalkScene duration={d} />],
  ['Break it. Fix it.', 916, 70, head(['Break', 'it.', 'Fix', 'it.'], 2, 'rust')],
  ['Bug hunt', 976, 150, d => <BugScene duration={d} />],
  ['Build something real', 1116, 74, head(['Then', 'build', 'something', 'real.'], 3, 'python')],
  ['Café', 1180, 104, d => <CafeScene duration={d} />],
  ['Outro', 1274, 166, d => <Outro duration={d} />],
]
export const PROMO_FRAMES = 1440

// [frame, sound, volume]
const sfx: [number, string, number][] = [
  [40, 'mouse-click', 0.5], [92, 'mouse-click', 0.35], [107, 'mouse-click', 0.35],
  ...[140, 318, 486, 716, 916, 1116].map(t => [t, 'whoosh', 0.35] as [number, string, number]),
  ...[140, 318, 486, 716, 916, 1116].map(t => [t + 39, 'mouse-click', 0.3] as [number, string, number]),
  [196 + 76, 'mouse-click', 0.5], [196 + 104, 'whoosh', 0.3],
  [374 + 30, 'mouse-click', 0.35], [374 + 66, 'mouse-click', 0.35], [374 + 100, 'mouse-click', 0.35],
  [542 + 74, 'mouse-click', 0.5], [542 + 78, 'switch', 0.25], [542 + 132, 'mouse-click', 0.5], [542 + 142, 'ding', 0.25],
  [776 + 44, 'mouse-click', 0.45], [776 + 86, 'mouse-click', 0.45],
  [976 + 30, 'mouse-click', 0.45], [976 + 76, 'page-turn', 0.4], [976 + 80, 'mouse-click', 0.45], [976 + 92, 'ding', 0.25],
  [1180 + 46, 'mouse-click', 0.45],
  [1274 + 56, 'whoosh', 0.35], [1274 + 96, 'ding', 0.3],
]

export const Promo: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: '#fffef9'}}>
    {timeline.map(([name, from, d, render]) => (
      <Sequence key={name} name={name} from={from} durationInFrames={d}>{render(d)}</Sequence>
    ))}
    {sfx.map(([at, s, v], i) => (
      <Sequence key={'sfx' + i} name={s} from={at} durationInFrames={60}>
        <Audio src={staticFile(`sfx/${s}.wav`)} volume={v} />
      </Sequence>
    ))}
  </AbsoluteFill>
)
