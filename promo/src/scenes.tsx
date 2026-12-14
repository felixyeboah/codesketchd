import React from 'react'
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion'
import {Cursor, Dissolve, hand, ink, kf, langs, mono, muted, out, Paper, pressAt, sans, track, yellow} from './lib'
import {Shot, toScreen} from './parts'

// 1 · Title drawn as a selection on the canvas
export const Intro: React.FC<{duration: number}> = ({duration}) => {
  const f = useCurrentFrame()
  const box = {x0: 400, y0: 318, x1: 1520, y1: 578}
  const drag = kf(f, [12, 40], [0, 1], out)
  const bx = box.x0 + (box.x1 - box.x0) * drag, by = box.y0 + (box.y1 - box.y0) * drag
  const go = track(f, [[0, 140, -80], [12, box.x0 - 6, box.y0 - 6], [40, bx - 6, by - 6], [70, bx - 6, by - 6], [92, 1700, 980]])
  const boxOpacity = kf(f, [10, 14, 70, 82], [0, 1, 1, 0])
  const title = kf(f, [36, 54], [0, 1], out)
  const words = ['Learn', 'to', 'code', 'with', 'sketches.']
  const marks: Record<number, 'rust' | 'python'> = {2: 'rust', 4: 'python'}
  return (
    <Dissolve duration={duration} inFrames={0}>
      <Paper>
        <div style={{position: 'absolute', left: box.x0, top: box.y0, width: bx - box.x0, height: by - box.y0, border: `3px solid ${langs.go.color}`, background: 'rgba(63,197,230,.07)', opacity: boxOpacity}}>
          {[[0, 0], [1, 0], [0, 1], [1, 1]].map(([cx, cy], i) => <div key={i} style={{position: 'absolute', left: `calc(${cx * 100}% - 9px)`, top: `calc(${cy * 100}% - 9px)`, width: 14, height: 14, background: '#fff', border: `3px solid ${langs.go.color}`}} />)}
          <div style={{position: 'absolute', left: '50%', bottom: -54, translate: '-50% 0', background: langs.go.color, color: ink, fontFamily: mono, fontWeight: 700, fontSize: 22, padding: '4px 12px', borderRadius: 8, whiteSpace: 'nowrap'}}>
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
        <Cursor lang="go" x={go.x} y={go.y} press={pressAt(f, 40)} />
      </Paper>
    </Dissolve>
  )
}

// 2 · The real language picker
export const Picker: React.FC<{duration: number}> = ({duration}) => {
  const f = useCurrentFrame()
  const cam = {at: [0, 80, 96, duration], x: [1440, 1440, 1440, 1440], y: [860, 940, 980, 1071], z: [0.7, 0.78, 0.78, 1.5]}
  return (
    <Dissolve duration={duration}>
      <Shot cam={cam} layers={[{src: 'picker.png'}]}>
        {c => {
          const goP = track(f, [[0, -200, 1200], [30, ...xy(toScreen(c, 700, 980))], [duration, ...xy(toScreen(c, 760, 1020))]])
          const pyP = track(f, [[6, 2200, 1250], [36, ...xy(toScreen(c, 2180, 990))], [duration, ...xy(toScreen(c, 2120, 1030))]])
          const target = toScreen(c, 1460, 1450)
          const ru = track(f, [[10, 960, 1300], [40, target.x + 60, target.y + 120], [70, target.x, target.y], [duration, target.x, target.y]])
          return <>
            <Cursor lang="go" x={goP.x} y={goP.y} />
            <Cursor lang="python" x={pyP.x} y={pyP.y} />
            <Cursor lang="rust" x={ru.x} y={ru.y} press={pressAt(f, 76)} />
          </>
        }}
      </Shot>
    </Dissolve>
  )
}
const xy = (p: {x: number, y: number}): [number, number] => [p.x, p.y]

// 3 · A lesson's drawing
export const SketchScene: React.FC<{duration: number}> = ({duration}) => {
  const f = useCurrentFrame()
  const cam = {at: [0, duration], x: [1440, 1440], y: [700, 620], z: [0.95, 1.08]}
  return (
    <Dissolve duration={duration}>
      <Shot cam={cam} layers={[{src: 'sketch.png'}]}>
        {c => {
          const a = toScreen(c, 960, 560), b = toScreen(c, 1440, 560), m = toScreen(c, 1960, 560)
          const p = track(f, [[0, 300, 1200], [24, a.x, a.y], [44, a.x, a.y], [62, b.x, b.y], [80, b.x, b.y], [98, m.x, m.y], [duration, m.x, m.y]])
          return <Cursor lang="go" x={p.x} y={p.y} press={Math.max(pressAt(f, 30), pressAt(f, 66), pressAt(f, 100))} />
        }}
      </Shot>
    </Dissolve>
  )
}

// 4 · Tap a word, see every match, run it
export const CodeScene: React.FC<{duration: number}> = ({duration}) => {
  const f = useCurrentFrame()
  const cam = {at: [0, 50, 100, 124, duration], x: [1440, 1440, 1160, 1440, 1440], y: [960, 1060, 1250, 1480, 1545], z: [0.74, 0.8, 1.18, 0.86, 0.82]}
  const hl = kf(f, [76, 84], [0, 1])
  const run = kf(f, [136, 144], [0, 1])
  return (
    <Dissolve duration={duration}>
      <Shot cam={cam} layers={[{src: 'lesson.png'}, {src: 'highlight.png', dy: 780, clipTop: 100, opacity: hl}, {src: 'run.png', dy: 780, clipTop: 100, opacity: run}]}>
        {c => {
          const word = toScreen(c, 1000, 1345), btn = toScreen(c, 2060, 975)
          const p = track(f, [[0, 1500, 1200], [40, 1200, 900], [70, word.x, word.y], [104, word.x, word.y], [128, btn.x, btn.y], [duration, btn.x, btn.y]])
          return <Cursor lang="go" x={p.x} y={p.y} press={Math.max(pressAt(f, 74), pressAt(f, 132))} />
        }}
      </Shot>
    </Dissolve>
  )
}

// 5 · The line-by-line player
export const WalkScene: React.FC<{duration: number}> = ({duration}) => {
  const f = useCurrentFrame()
  const cam = {at: [0, 100, 116, duration], x: [1440, 1440, 1700, 1990], y: [660, 650, 700, 740], z: [1.0, 1.1, 1.2, 1.7]}
  const s3 = kf(f, [46, 52], [0, 1]), s4 = kf(f, [88, 94], [0, 1])
  return (
    <Dissolve duration={duration}>
      <Shot cam={cam} layers={[{src: 'walk1.png'}, {src: 'walk3.png', opacity: s3}, {src: 'walk4.png', opacity: s4}]}>
        {c => {
          const next = toScreen(c, 2125, 1020)
          const p = track(f, [[0, 1700, 1200], [30, next.x, next.y], [duration, next.x, next.y]])
          return <Cursor lang="rust" x={p.x} y={p.y} press={Math.max(pressAt(f, 44), pressAt(f, 86))} />
        }}
      </Shot>
    </Dissolve>
  )
}

// 6 · A compiler error, then the fix
export const BugScene: React.FC<{duration: number}> = ({duration}) => {
  const f = useCurrentFrame()
  const swap = 76
  const errCam = {at: [0, 34, swap], x: [1440, 1440, 1330], y: [700, 700, 1120], z: [0.84, 0.84, 1.08]}
  const fixCam = {at: [swap, duration], x: [1440, 1440], y: [600, 640], z: [1.0, 1.1]}
  const e = kf(f, [swap - 8, swap + 4], [1, 0]), x = 1 - e
  return (
    <Dissolve duration={duration}>
      <AbsoluteFill style={{opacity: e, filter: `blur(${x * 14}px)`}}>
        <Shot cam={errCam} layers={[{src: 'error.png'}]}>
          {c => {
            const r = toScreen(c, 2060, 333)
            const p = track(f, [[0, 1600, 1200], [26, r.x, r.y], [swap, r.x, r.y]])
            return <Cursor lang="rust" x={p.x} y={p.y} press={pressAt(f, 30)} />
          }}
        </Shot>
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: x, filter: `blur(${e * 14}px)`}}>
        <Shot cam={fixCam} layers={[{src: 'fix.png'}]}>
          {c => {
            const r = toScreen(c, 2060, 342), ok = toScreen(c, 2000, 885)
            const p = track(f, [[swap, r.x, r.y], [swap + 40, ok.x, ok.y], [duration, ok.x, ok.y]])
            return <Cursor lang="rust" x={p.x} y={p.y} press={pressAt(f, swap + 4)} />
          }}
        </Shot>
      </AbsoluteFill>
    </Dissolve>
  )
}

// 7 · Sketch Café
export const CafeScene: React.FC<{duration: number}> = ({duration}) => {
  const f = useCurrentFrame()
  const cam = {at: [0, duration], x: [1440, 1440], y: [760, 1080], z: [0.72, 0.96]}
  return (
    <Dissolve duration={duration}>
      <Shot cam={cam} layers={[{src: 'cafe.png'}]}>
        {c => {
          const egg = toScreen(c, 1500, 1470)
          const p = track(f, [[0, 300, 1250], [40, egg.x, egg.y], [duration, egg.x, egg.y]])
          return <Cursor lang="python" x={p.x} y={p.y} press={pressAt(f, 46)} />
        }}
      </Shot>
    </Dissolve>
  )
}

// 8 · The whole path, then the end card
export const Outro: React.FC<{duration: number}> = ({duration}) => {
  const f = useCurrentFrame()
  const grid = kf(f, [48, 62], [1, 0])
  const card = kf(f, [56, 76], [0, 1], out)
  const sub = kf(f, [74, 90], [0, 1], out)
  const url = kf(f, [88, 104], [0, 1], out)
  const meet = (lang: 'go' | 'rust' | 'python', from: [number, number], to: [number, number], t: number) => {
    const p = track(f, [[t, ...from], [t + 26, ...to]])
    return <Cursor lang={lang} x={p.x} y={p.y} opacity={kf(f, [t, t + 6], [0, 1])} />
  }
  return (
    <Dissolve duration={duration} outFrames={0}>
      <Paper>
        <AbsoluteFill style={{opacity: grid, filter: `blur(${(1 - grid) * 16}px)`}}>
          <Shot cam={{at: [0, 62], x: [1300, 1580], y: [780, 860], z: [0.8, 0.86]}} layers={[{src: 'path.png'}]} />
        </AbsoluteFill>
        <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', opacity: card}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 34, marginTop: -60, scale: String(0.94 + card * 0.06), filter: `blur(${(1 - card) * 10}px)`}}>
            <Img src={staticFile('art/notebook.svg')} style={{width: 150, height: 150}} />
            <div style={{fontFamily: sans, fontWeight: 800, fontSize: 176, letterSpacing: '-0.055em', color: ink}}>CodeSketch.</div>
          </div>
          <div style={{display: 'flex', gap: 22, marginTop: 52, opacity: sub, translate: `0 ${(1 - sub) * 24}px`}}>
            {(['go', 'rust', 'python'] as const).map(l => (
              <div key={l} style={{display: 'flex', alignItems: 'center', gap: 12, padding: '10px 26px 10px 12px', borderRadius: 99, border: `3px solid ${ink}`, boxShadow: `0 4px 0 ${ink}`, background: langs[l].color, fontFamily: sans, fontWeight: 800, fontSize: 40, color: ink}}>
                <span style={{width: 52, height: 52, borderRadius: 99, background: '#fffef9', display: 'grid', placeItems: 'center'}}><Img src={staticFile(langs[l].art)} style={{width: 42, height: 42}} /></span>
                {langs[l].name}
              </div>
            ))}
          </div>
          <div style={{position: 'relative', marginTop: 56, fontFamily: mono, fontWeight: 600, fontSize: 40, color: muted, opacity: url}}>
            <span style={{position: 'absolute', inset: '30px -8px -2px', background: yellow, opacity: 0.6, borderRadius: 6, scale: `${url} 1`, transformOrigin: 'left'}} />
            <span style={{position: 'relative'}}>codesketch-eight.vercel.app</span>
          </div>
        </AbsoluteFill>
        {meet('go', [-200, 200], [330, 300], 70)}
        {meet('rust', [2100, 160], [1560, 250], 76)}
        {meet('python', [1000, 1250], [1330, 860], 82)}
      </Paper>
    </Dissolve>
  )
}
