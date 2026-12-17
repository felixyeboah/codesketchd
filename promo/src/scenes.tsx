import React from 'react'
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion'
import {Cursor, Dissolve, hand, ink, kf, type Lang, langs, mono, muted, out, Paper, pressAt, sans, track, yellow} from './lib'
import {pt, Shot, type ShotName, toScreen, type View} from './parts'

// Screen point of a shot's measured target, with an optional image-pixel offset.
const at = (c: View, shot: ShotName, target: string, dx = 0, dy = 0): [number, number] => {
  const [x, y] = pt(shot, target)
  const p = toScreen(c, [x + dx, y + dy])
  return [p.x, p.y]
}
// A layer that fades in over six frames from `t`.
const fade = (f: number, t: number) => kf(f, [t, t + 6], [0, 1])

// 1 · Title drawn as a selection on the canvas
export const Intro: React.FC<{duration: number}> = ({duration}) => {
  const f = useCurrentFrame()
  const box = {x0: 400, y0: 318, x1: 1520, y1: 578}
  const drag = kf(f, [12, 40], [0, 1], out)
  const bx = box.x0 + (box.x1 - box.x0) * drag, by = box.y0 + (box.y1 - box.y0) * drag
  const lead = track(f, [[0, 140, -80], [12, box.x0 - 6, box.y0 - 6], [40, bx - 6, by - 6], [70, bx - 6, by - 6], [92, 1700, 980]])
  const boxOpacity = kf(f, [10, 14, 70, 82], [0, 1, 1, 0])
  const title = kf(f, [36, 54], [0, 1], out)
  const words = ['Learn', 'to', 'code', 'with', 'sketches.']
  const marks: Record<number, Lang> = {2: 'csharp', 4: 'typescript'}
  const selection = langs.python.color
  return (
    <Dissolve duration={duration} inFrames={0}>
      <Paper>
        <div style={{position: 'absolute', left: box.x0, top: box.y0, width: bx - box.x0, height: by - box.y0, border: `3px solid ${selection}`, background: 'rgba(43,185,141,.07)', opacity: boxOpacity}}>
          {[[0, 0], [1, 0], [0, 1], [1, 1]].map(([cx, cy], i) => <div key={i} style={{position: 'absolute', left: `calc(${cx * 100}% - 9px)`, top: `calc(${cy * 100}% - 9px)`, width: 14, height: 14, background: '#fff', border: `3px solid ${selection}`}} />)}
          <div style={{position: 'absolute', left: '50%', bottom: -54, translate: '-50% 0', background: selection, color: ink, fontFamily: mono, fontWeight: 700, fontSize: 22, padding: '4px 12px', borderRadius: 8, whiteSpace: 'nowrap'}}>
            {Math.round(bx - box.x0)} × {Math.round(by - box.y0)}
          </div>
        </div>
        <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 34, marginTop: -100, opacity: title, scale: String(0.92 + title * 0.08), filter: `blur(${(1 - title) * 10}px)`}}>
            <Img src={staticFile('art/notebook.svg')} style={{width: 150, height: 150, rotate: `${(1 - title) * -20}deg`}} />
            <div style={{fontFamily: sans, fontWeight: 800, fontSize: 176, letterSpacing: '-0.055em', color: ink}}>CodeSketch.</div>
          </div>
          <div style={{display: 'flex', gap: 22, marginTop: 70, fontFamily: hand, fontWeight: 700, fontSize: 92, color: ink}}>
            {words.map((w, i) => {
              const t = 78 + i * 5
              const v = kf(f, [t, t + 12], [0, 1], out)
              const lang = marks[i]
              const hi = lang ? kf(f, [t + 14, t + 26], [0, 1], out) : 0
              const c = lang ? kf(f, [t - 4, t + 16], [0, 1], out) : 0
              return (
                <span key={i} style={{position: 'relative', opacity: v, translate: `0 ${(1 - v) * 30}px`}}>
                  {lang && <span style={{position: 'absolute', inset: '8px -10px 4px', borderRadius: 14, background: langs[lang].color, opacity: hi * 0.35, scale: `${hi} 1`, transformOrigin: 'left'}} />}
                  <span style={{position: 'relative'}}>{w}</span>
                  {lang && <div style={{position: 'absolute', right: -18, bottom: -26, opacity: c, translate: `${(1 - c) * (i === 2 ? -420 : 420)}px ${(1 - c) * 220}px`}}><Cursor lang={lang} x={0} y={0} press={pressAt(f, t + 14)} /></div>}
                </span>
              )
            })}
          </div>
        </AbsoluteFill>
        <Cursor lang="python" x={lead.x} y={lead.y} press={pressAt(f, 40)} />
      </Paper>
    </Dissolve>
  )
}

// 2 · The picker: Beginner, Intermediate & Advanced (all 9 languages), where C# gets picked
export const PICK_CLICK = 128
export const Picker: React.FC<{duration: number}> = ({duration}) => {
  const f = useCurrentFrame()
  const cam = {at: [0, 44, 88, 118, 146, duration], x: [1440, 1440, 1440, 1440, 1440, 1440], y: [810, 1420, 4010, 2760, 2820, 3260], z: [0.667, 0.667, 0.667, 0.667, 0.74, 1.25]}
  // Each cursor rests on its own card's mascot, above the button.
  const visitor = (lang: Lang, card: string, from: [number, number], t: number, c: View) => {
    const p = track(f, [[t, ...from], [t + 26, ...at(c, 'picker', card, 90, -720)], [duration, ...at(c, 'picker', card, 90, -720)]])
    return <Cursor key={lang} lang={lang} x={p.x} y={p.y} opacity={kf(f, [t, t + 6], [0, 1])} />
  }
  return (
    <Dissolve duration={duration}>
      <Shot cam={cam} layers={[{src: 'picker'}]}>
        {c => {
          const cs = track(f, [[98, 960, 1300], [116, ...at(c, 'picker', 'C#', 70, 70)], [124, ...at(c, 'picker', 'C#')], [duration, ...at(c, 'picker', 'C#')]])
          return <>
            {visitor('html-css', 'HTML & CSS', [-200, 300], 4, c)}
            {visitor('javascript', 'JavaScript', [960, -150], 8, c)}
            {visitor('python', 'Python', [2100, 300], 12, c)}
            {visitor('rust', 'Rust', [-200, 1300], 54, c)}
            {visitor('cpp', 'C++', [960, 1300], 58, c)}
            {visitor('zig', 'Zig', [2150, 1300], 62, c)}
            {visitor('typescript', 'TypeScript', [-200, 1300], 96, c)}
            {visitor('go', 'Go', [2150, 1300], 100, c)}
            <Cursor lang="csharp" x={cs.x} y={cs.y} opacity={kf(f, [98, 104], [0, 1])} press={pressAt(f, PICK_CLICK)} />
          </>
        }}
      </Shot>
    </Dissolve>
  )
}

// 3 · Learning journey modal: two clicks build the recommended path
export const StepsScene: React.FC<{duration: number}> = ({duration}) => {
  const f = useCurrentFrame()
  const cam = {at: [0, 48, 96, duration], x: [1440, 1440, 1440, 1440], y: [900, 900, 900, 900], z: [0.88, 0.92, 0.96, 0.94]}
  return (
    <Dissolve duration={duration}>
      <Shot cam={cam} layers={[{src: 'steps1'}, {src: 'steps2', opacity: fade(f, 44)}, {src: 'steps3', opacity: fade(f, 90)}]}>
        {c => {
          const p = track(f, [[0, 1680, 1180], [30, ...at(c, 'steps1', 'code')], [48, ...at(c, 'steps1', 'code')], [74, ...at(c, 'steps2', 'web')], [96, ...at(c, 'steps2', 'web')], [130, ...at(c, 'steps3', 'start')], [duration, ...at(c, 'steps3', 'start')]])
          return <Cursor lang="go" x={p.x} y={p.y} press={Math.max(pressAt(f, 40), pressAt(f, 86))} />
        }}
      </Shot>
    </Dissolve>
  )
}

// 4 · A lesson's drawing
export const SketchScene: React.FC<{duration: number}> = ({duration}) => {
  const f = useCurrentFrame()
  const cam = {at: [0, duration], x: [1440, 1440], y: [700, 620], z: [0.95, 1.08]}
  return (
    <Dissolve duration={duration}>
      <Shot cam={cam} layers={[{src: 'sketch'}]}>
        {c => {
          const d = (n: number) => at(c, 'sketch', 'd' + n)
          const p = track(f, [[0, 300, 1200], [24, ...d(1)], [44, ...d(1)], [62, ...d(2)], [80, ...d(2)], [98, ...d(3)], [duration, ...d(3)]])
          return <Cursor lang="javascript" x={p.x} y={p.y} press={Math.max(pressAt(f, 30), pressAt(f, 66), pressAt(f, 100))} />
        }}
      </Shot>
    </Dissolve>
  )
}

// 5 · C#: open the explainer, tap a word, run it
export const CodeScene: React.FC<{duration: number}> = ({duration}) => {
  const f = useCurrentFrame()
  const cam = {at: [0, 40, 70, 96, 124, 150, 176, duration], x: [1440, 1440, 1300, 1150, 1150, 1440, 1440, 1500], y: [760, 760, 820, 860, 860, 760, 790, 820], z: [0.78, 0.82, 0.95, 1.05, 1.05, 0.85, 0.85, 0.9]}
  return (
    <Dissolve duration={duration}>
      <Shot cam={cam} layers={[{src: 'code1'}, {src: 'code2', opacity: fade(f, 54)}, {src: 'code3', opacity: fade(f, 104)}, {src: 'code4', opacity: fade(f, 162)}]}>
        {c => {
          const explain = at(c, 'code1', 'explain', -600, 0), word = at(c, 'code1', 'word'), run = at(c, 'code1', 'run')
          const p = track(f, [[0, 1500, 1200], [36, ...explain], [58, ...explain], [90, ...word], [118, ...word], [144, ...run], [duration, ...run]])
          return <Cursor lang="csharp" x={p.x} y={p.y} press={Math.max(pressAt(f, 50), pressAt(f, 100), pressAt(f, 150))} />
        }}
      </Shot>
    </Dissolve>
  )
}

// 6 · TypeScript, line by line
export const WalkScene: React.FC<{duration: number}> = ({duration}) => {
  const f = useCurrentFrame()
  const cam = {at: [0, 100, 116, duration], x: [1440, 1440, 1500, 1540], y: [700, 700, 740, 760], z: [1.0, 1.05, 1.08, 1.1]}
  return (
    <Dissolve duration={duration}>
      <Shot cam={cam} layers={[{src: 'walk1'}, {src: 'walk2', opacity: fade(f, 46)}, {src: 'walk3', opacity: fade(f, 88)}]}>
        {c => {
          const next = at(c, 'walk1', 'next')
          const p = track(f, [[0, 1700, 1200], [30, ...next], [duration, ...next]])
          return <Cursor lang="typescript" x={p.x} y={p.y} press={Math.max(pressAt(f, 44), pressAt(f, 86))} />
        }}
      </Shot>
    </Dissolve>
  )
}

// 7 · Rust: a compiler error, then the fix
export const BUG_SWAP = 72
export const BugScene: React.FC<{duration: number}> = ({duration}) => {
  const f = useCurrentFrame()
  const swap = BUG_SWAP
  const errCam = {at: [0, 44, swap], x: [1440, 1440, 1380], y: [740, 760, 1120], z: [0.84, 0.84, 1.0]}
  const fixCam = {at: [swap, duration], x: [1440, 1460], y: [640, 700], z: [0.95, 1.05]}
  const e = kf(f, [swap - 8, swap + 4], [1, 0]), x = 1 - e
  return (
    <Dissolve duration={duration}>
      <AbsoluteFill style={{opacity: e, filter: `blur(${x * 14}px)`}}>
        <Shot cam={errCam} layers={[{src: 'bug0'}, {src: 'bug1', opacity: fade(f, 36)}]}>
          {c => {
            const run = at(c, 'bug0', 'run')
            // "Show the fix" sits below the error, out of frame: head for it.
            const p = track(f, [[0, 1600, 1200], [26, ...run], [50, ...run], [swap, ...at(c, 'bug1', 'show')]])
            return <Cursor lang="rust" x={p.x} y={p.y} press={pressAt(f, 30)} />
          }}
        </Shot>
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: x, filter: `blur(${e * 14}px)`}}>
        <Shot cam={fixCam} layers={[{src: 'bug2'}, {src: 'bug3', opacity: fade(f, swap + 46)}]}>
          {c => {
            const toggle = at(c, 'bug2', 'toggle'), run = at(c, 'bug2', 'run')
            const p = track(f, [[swap, ...toggle], [swap + 12, ...toggle], [swap + 34, ...run], [duration, ...run]])
            return <Cursor lang="rust" x={p.x} y={p.y} press={Math.max(pressAt(f, swap + 4), pressAt(f, swap + 40))} />
          }}
        </Shot>
      </AbsoluteFill>
    </Dissolve>
  )
}

// 8 · Sketch Café in HTML & CSS: switch the live preview to the menu
export const CafeScene: React.FC<{duration: number}> = ({duration}) => {
  const f = useCurrentFrame()
  const cam = {at: [0, duration], x: [1440, 1440], y: [900, 1180], z: [0.72, 0.92]}
  return (
    <Dissolve duration={duration}>
      <Shot cam={cam} layers={[{src: 'cafe1'}, {src: 'cafe2', opacity: fade(f, 50)}]}>
        {c => {
          const menu = at(c, 'cafe1', 'menu')
          const p = track(f, [[0, 300, 1250], [40, ...menu], [duration, ...menu]])
          return <Cursor lang="html-css" x={p.x} y={p.y} press={pressAt(f, 46)} />
        }}
      </Shot>
    </Dissolve>
  )
}

// 8b · Engineering pillars sweep (Architecture → Visual DSA → Security → Cloud)
export const PillarsScene: React.FC<{duration: number}> = ({duration}) => {
  const f = useCurrentFrame()
  const cam = {at: [0, duration], x: [1440, 1440], y: [820, 740], z: [0.68, 0.78]}
  return (
    <Dissolve duration={duration}>
      <Shot
        cam={cam}
        layers={[
          {src: 'pillar_arch'},
          {src: 'pillar_dsa', opacity: fade(f, 38)},
          {src: 'pillar_security', opacity: fade(f, 76)},
          {src: 'pillar_cloud', opacity: fade(f, 114)},
        ]}
      >
        {() => {
          const p = track(f, [[0, 260, 1160], [30, 1380, 620], [70, 1420, 560], [110, 1340, 640], [duration, 1460, 580]])
          return <Cursor lang={f < 38 ? 'go' : f < 76 ? 'cpp' : f < 114 ? 'rust' : 'zig'} x={p.x} y={p.y} />
        }}
      </Shot>
    </Dissolve>
  )
}

// 8c · Practice Arena: open a scenario drill, pick an answer, read the debrief
export const PracticeScene: React.FC<{duration: number}> = ({duration}) => {
  const f = useCurrentFrame()
  const cam = {at: [0, 44, 52, 100, duration], x: [1440, 1440, 1440, 1440, 1440], y: [960, 960, 820, 1020, 1120], z: [0.78, 0.84, 0.86, 0.92, 0.94]}
  return (
    <Dissolve duration={duration}>
      <Shot cam={cam} layers={[{src: 'practice1'}, {src: 'practice2', opacity: fade(f, 48)}, {src: 'practice3', opacity: fade(f, 96)}]}>
        {c => {
          const p = track(f, [[0, 1680, 1200], [34, ...at(c, 'practice1', 'drill')], [50, ...at(c, 'practice1', 'drill')], [80, ...at(c, 'practice2', 'choice')], [100, ...at(c, 'practice2', 'choice')], [130, ...at(c, 'practice3', 'choice', 180, 300)], [duration, ...at(c, 'practice3', 'choice', 180, 300)]])
          return <Cursor lang="python" x={p.x} y={p.y} press={Math.max(pressAt(f, 44), pressAt(f, 92))} />
        }}
      </Shot>
    </Dissolve>
  )
}

// 9 · The whole path, then the end card with all nine courses
export const Outro: React.FC<{duration: number}> = ({duration}) => {
  const f = useCurrentFrame()
  const grid = kf(f, [48, 62], [1, 0])
  const card = kf(f, [56, 76], [0, 1], out)
  const url = kf(f, [92, 108], [0, 1], out)
  const meet = (lang: Lang, from: [number, number], to: [number, number], t: number) => {
    const p = track(f, [[t, ...from], [t + 26, ...to]])
    return <Cursor key={lang} lang={lang} x={p.x} y={p.y} opacity={kf(f, [t, t + 6], [0, 1])} />
  }
  return (
    <Dissolve duration={duration} outFrames={0}>
      <Paper>
        <AbsoluteFill style={{opacity: grid, filter: `blur(${(1 - grid) * 16}px)`}}>
          <Shot cam={{at: [0, 62], x: [1300, 1580], y: [780, 860], z: [0.8, 0.86]}} layers={[{src: 'path'}]} />
        </AbsoluteFill>
        <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', opacity: card}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 34, marginTop: -60, scale: String(0.94 + card * 0.06), filter: `blur(${(1 - card) * 10}px)`}}>
            <Img src={staticFile('art/notebook.svg')} style={{width: 150, height: 150}} />
            <div style={{fontFamily: sans, fontWeight: 800, fontSize: 176, letterSpacing: '-0.055em', color: ink}}>CodeSketch.</div>
          </div>
          <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', maxWidth: 1620, gap: 12, marginTop: 46}}>
            {(Object.keys(langs) as Lang[]).map((l, i) => {
              const v = kf(f, [70 + i * 2.5, 84 + i * 2.5], [0, 1], out)
              return (
                <div key={l} style={{display: 'flex', alignItems: 'center', gap: 9, padding: '7px 17px 7px 8px', borderRadius: 99, border: `3px solid ${ink}`, boxShadow: `0 4px 0 ${ink}`, background: langs[l].color, fontFamily: sans, fontWeight: 800, fontSize: 25, color: ink, whiteSpace: 'nowrap', opacity: v, translate: `0 ${(1 - v) * 24}px`}}>
                  <span style={{width: 38, height: 38, borderRadius: 99, background: '#fffef9', display: 'grid', placeItems: 'center'}}><Img src={staticFile(langs[l].art)} style={{width: 28, height: 28}} /></span>
                  {langs[l].name}
                </div>
              )
            })}
          </div>
          <div style={{marginTop: 28, fontFamily: hand, fontWeight: 700, fontSize: 44, color: ink, opacity: url}}>
            + 7 engineering pillars · 195 interview drills
          </div>
          <div style={{position: 'relative', marginTop: 28, fontFamily: mono, fontWeight: 600, fontSize: 40, color: muted, opacity: url}}>
            <span style={{position: 'absolute', inset: '30px -8px -2px', background: yellow, opacity: 0.6, borderRadius: 6, scale: `${url} 1`, transformOrigin: 'left'}} />
            <span style={{position: 'relative'}}>codesketchd.vercel.app</span>
          </div>
        </AbsoluteFill>
        {meet('html-css', [-200, 200], [240, 250], 70)}
        {meet('rust', [2100, 160], [1580, 240], 76)}
        {meet('csharp', [1000, 1250], [1400, 900], 82)}
        {meet('go', [-200, 1000], [380, 860], 88)}
      </Paper>
    </Dissolve>
  )
}
