import React from 'react'
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion'
import {Cursor, ink, kf, type Lang, out, sans, yellow} from './lib'
import shots from './shots.json'

// Kinetic headline: words rise in one by one, one word gets the brush
// underline and the course cursor lands on it.
export const Headline: React.FC<{words: string[], mark?: number, lang?: Lang, size?: number, start?: number, color?: string}> = ({words, mark = -1, lang, size = 150, start = 4, color = yellow}) => {
  const f = useCurrentFrame()
  return (
    <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 120px'}}>
      <div style={{fontFamily: sans, fontWeight: 800, fontSize: size, letterSpacing: '-0.05em', lineHeight: 1.05, color: ink, textAlign: 'center', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: size * 0.26}}>
        {words.map((w, i) => {
          const t = start + i * 5
          const v = kf(f, [t, t + 14], [0, 1], out)
          const isMark = i === mark
          const drawn = kf(f, [t + 10, t + 26], [0, 1], out)
          return (
            <span key={i} style={{position: 'relative', display: 'inline-block', opacity: v, translate: `0 ${(1 - v) * size * 0.45}px`, filter: `blur(${(1 - v) * 8}px)`}}>
              {isMark && (
                <svg viewBox="0 0 100 30" preserveAspectRatio="none" style={{position: 'absolute', left: '-2%', width: '104%', bottom: -size * 0.07, height: size * 0.22, overflow: 'visible', zIndex: -1}}>
                  <path d="M2 18 C 30 10, 65 12, 98 13" stroke={color} strokeWidth={13} strokeLinecap="round" fill="none" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - drawn} />
                </svg>
              )}
              <span style={{position: 'relative'}}>{w}</span>
              {isMark && lang && (() => {
                const c = kf(f, [t - 6, t + 20], [0, 1], out)
                return <div style={{position: 'absolute', right: -size * 0.1, bottom: -size * 0.02, translate: `${(1 - c) * 520}px ${(1 - c) * 260}px`, opacity: c}}>
                  <Cursor lang={lang} x={0} y={0} press={kf(f, [t + 20, t + 24, t + 34], [0, 1, 0], out) * (f > t + 20 ? 1 : 0)} />
                </div>
              })()}
            </span>
          )
        })}
      </div>
    </AbsoluteFill>
  )
}

// Screenshots of the site (2880 px wide, 2×) and the measured centre of each
// control a cursor clicks. Both come from scripts/capture.mjs.
export type ShotName = keyof typeof shots
type Shots = Record<ShotName, {w: number, h: number, t: Record<string, number[]>}>
export function pt(shot: ShotName, target: string): [number, number] {
  const p = (shots as Shots)[shot].t[target]
  if (!p) throw new Error(`No target "${target}" in ${shot}`)
  return [p[0], p[1]]
}

// A camera over a screenshot. x/y is the image point at the centre of the
// frame, z the zoom (0.667 fits the width).
export type Cam = {at: number[], x: number[], y: number[], z: number[]}
export type View = {x: number, y: number, z: number}
export function camAt(frame: number, cam: Cam): View {
  return {x: kf(frame, cam.at, cam.x), y: kf(frame, cam.at, cam.y), z: kf(frame, cam.at, cam.z)}
}
export const toScreen = (c: View, [px, py]: [number, number]) => ({x: 960 + (px - c.x) * c.z, y: 540 + (py - c.y) * c.z})

// Layers share one scroll position, so they line up and can crossfade.
export type Layer = {src: ShotName, opacity?: number}
export const Shot: React.FC<{cam: Cam, layers: Layer[], children?: (c: View) => React.ReactNode}> = ({cam, layers, children}) => {
  const f = useCurrentFrame()
  const c = camAt(f, cam)
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      {layers.map((l, i) => {
        const {w, h} = (shots as Shots)[l.src]
        return <Img key={i} src={staticFile(`shots/${l.src}.png`)} style={{position: 'absolute', width: w * c.z, height: h * c.z, left: 960 - c.x * c.z, top: 540 - c.y * c.z, opacity: l.opacity ?? 1}} />
      })}
      {children?.(c)}
    </AbsoluteFill>
  )
}
