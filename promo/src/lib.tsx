import React from 'react'
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion'
import {loadFont} from '@remotion/fonts'

// CodeSketch's own palette and type.
export const ink = '#182028'
export const paper = '#fffef9'
export const muted = '#49515a'
export const yellow = '#ffd04f'
// The seven courses, in the picker's order (Beginner → Intermediate → Advanced).
// Pill colours start from each mascot's fill, light enough for ink text.
// HTML & CSS leans blue-violet and C# orchid so the two purples stay apart.
export const langs = {
  'html-css': {name: 'HTML & CSS', color: '#a99bff', art: 'art/octopus.svg'},
  javascript: {name: 'JavaScript', color: '#ffd24c', art: 'art/duck.svg'},
  python: {name: 'Python', color: '#2bb98d', art: 'art/snake.svg'},
  typescript: {name: 'TypeScript', color: '#6da8ff', art: 'art/owl.svg'},
  csharp: {name: 'C#', color: '#d38bf2', art: 'art/fox.svg'},
  go: {name: 'Go', color: '#3fc5e6', art: 'art/gopher.svg'},
  rust: {name: 'Rust', color: '#f5793d', art: 'art/crab.svg'},
  cpp: {name: 'C++', color: '#7ea8ff', art: 'art/wolf.svg'},
  zig: {name: 'Zig', color: '#ffc966', art: 'art/iguana.svg'},
} as const
export type Lang = keyof typeof langs

export const sans = 'DM Sans'
export const hand = 'Caveat'
export const mono = 'JetBrains Mono'
export const fontsReady = Promise.all([
  loadFont({family: sans, url: staticFile('fonts/dm-sans.woff2'), weight: '100 1000'}),
  loadFont({family: hand, url: staticFile('fonts/caveat.woff2'), weight: '400 700'}),
  loadFont({family: mono, url: staticFile('fonts/jetbrains-mono.woff2'), weight: '100 800'}),
])

export const out = Easing.bezier(0.16, 1, 0.3, 1)
export const inOut = Easing.bezier(0.65, 0, 0.35, 1)

// Keyframes: kf(frame, [f0, f1, …], [v0, v1, …]) with smooth easing, clamped.
export function kf(frame: number, at: number[], values: number[], easing = inOut) {
  return interpolate(frame, at, values, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing})
}

// Paper with the dotted grid used across the site.
export const Paper: React.FC<{children?: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{backgroundColor: paper, backgroundImage: 'radial-gradient(circle, #e2e2da 1.6px, transparent 2px)', backgroundSize: '36px 36px', backgroundPosition: 'center'}}>
    {children}
  </AbsoluteFill>
)

// Blur-dissolve in and out at a scene's edges.
export const Dissolve: React.FC<{duration: number, inFrames?: number, outFrames?: number, children: React.ReactNode}> = ({duration, inFrames = 10, outFrames = 10, children}) => {
  const f = useCurrentFrame()
  const enter = inFrames ? kf(f, [0, inFrames], [0, 1], out) : 1
  const exit = outFrames ? kf(f, [duration - outFrames, duration], [1, 0]) : 1
  const v = Math.min(enter, exit)
  return <AbsoluteFill style={{opacity: v, filter: `blur(${(1 - v) * 18}px)`}}>{children}</AbsoluteFill>
}

// A cursor with a name tag, like a multiplayer canvas.
export const Cursor: React.FC<{lang: Lang, x: number, y: number, scale?: number, press?: number, opacity?: number}> = ({lang, x, y, scale = 1, press = 0, opacity = 1}) => {
  const {name, color, art} = langs[lang]
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity, scale: String(scale * (1 - press * 0.12)), transformOrigin: '0 0', pointerEvents: 'none'}}>
      {press > 0 && <div style={{position: 'absolute', left: -38, top: -38, width: 76, height: 76, borderRadius: 99, border: `4px solid ${color}`, opacity: 1 - press, scale: String(0.4 + press)}} />}
      <svg width="40" height="44" viewBox="0 0 40 44" style={{display: 'block', filter: 'drop-shadow(0 3px 0 rgba(24,32,40,.18))'}}>
        <path d="M4 3 L35 21 L21 24 L14 39 Z" fill={color} stroke={ink} strokeWidth="3.2" strokeLinejoin="round" />
      </svg>
      <div style={{position: 'absolute', left: 30, top: 34, display: 'flex', alignItems: 'center', gap: 8, padding: '6px 16px 6px 7px', borderRadius: 99, background: color, border: `3px solid ${ink}`, boxShadow: `0 3px 0 ${ink}`, fontFamily: sans, fontWeight: 800, fontSize: 26, letterSpacing: 0, lineHeight: 1, color: ink, whiteSpace: 'nowrap'}}>
        <span style={{width: 34, height: 34, borderRadius: 99, background: paper, display: 'grid', placeItems: 'center'}}>
          <Img src={staticFile(art)} style={{width: 28, height: 28}} />
        </span>
        {name}
      </div>
    </div>
  )
}

// Path-based cursor motion: points [frame, x, y] with eased travel between them.
export function track(frame: number, points: [number, number, number][]) {
  const at = points.map(p => p[0])
  return {x: kf(frame, at, points.map(p => p[1])), y: kf(frame, at, points.map(p => p[2]))}
}
// A press pulse that rises and settles around `at`.
export const pressAt = (frame: number, at: number) => kf(frame, [at, at + 4, at + 14], [0, 1, 0], out) * (frame >= at ? 1 : 0)

// A hand-drawn brush underline that draws on.
export const Brush: React.FC<{width: number, progress: number, color?: string, top?: number}> = ({width, progress, color = yellow, top = 0}) => (
  <svg width={width} height={36} viewBox={`0 0 ${width} 36`} style={{position: 'absolute', left: 0, top, overflow: 'visible'}}>
    <path d={`M6 22 C ${width * 0.3} 12, ${width * 0.65} 14, ${width - 6} 16`} stroke={color} strokeWidth="18" strokeLinecap="round" fill="none"
      pathLength={1} strokeDasharray="1" strokeDashoffset={1 - progress} />
  </svg>
)
