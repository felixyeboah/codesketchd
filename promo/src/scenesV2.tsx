import React from 'react'
import {AbsoluteFill, Easing, Img, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion'
import {hand, ink, kf, mono, muted, out, paper, sans, yellow} from './lib'

export const ALL_LANGS = [
  {id: 'html-css', name: 'HTML & CSS', color: '#a99bff', art: 'art/octopus.svg'},
  {id: 'javascript', name: 'JavaScript', color: '#ffd24c', art: 'art/duck.svg'},
  {id: 'python', name: 'Python', color: '#2bb98d', art: 'art/snake.svg'},
  {id: 'typescript', name: 'TypeScript', color: '#6da8ff', art: 'art/owl.svg'},
  {id: 'csharp', name: 'C#', color: '#d38bf2', art: 'art/fox.svg'},
  {id: 'go', name: 'Go', color: '#3fc5e6', art: 'art/gopher.svg'},
  {id: 'rust', name: 'Rust', color: '#f5793d', art: 'art/crab.svg'},
  {id: 'cpp', name: 'C++', color: '#7ea8ff', art: 'art/wolf.svg'},
  {id: 'zig', name: 'Zig', color: '#ffc966', art: 'art/iguana.svg'},
] as const

const PILLARS = [
  {step: '04', label: 'Systems Architecture', sub: 'Load balancers, caching, queues & circuit breakers', shot: 'shots-v2/pillar-arch.png', wash: '#e2f4ff', accent: '#007d99', url: 'codesketchd.vercel.app/architecture'},
  {step: '05', label: 'Databases', sub: 'SQL, PostgreSQL, SQLite & MongoDB in depth', shot: 'shots-v2/pillar-db.png', wash: '#dff7eb', accent: '#007658', url: 'codesketchd.vercel.app/databases'},
  {step: '06', label: 'Software Factories', sub: 'CI/CD golden paths, digital twins & holdout evals', shot: 'shots-v2/pillar-factories.png', wash: '#ffe7db', accent: '#b6431b', url: 'codesketchd.vercel.app/factories'},
  {step: '07', label: 'AI Engineering', sub: 'KV caches, hybrid RAG, MCP tools & bounded agents', shot: 'shots-v2/pillar-ai.png', wash: '#ece4ff', accent: '#5b3cd6', url: 'codesketchd.vercel.app/ai-engineering'},
  {step: '08', label: 'Visual DSA', sub: 'Interactive steppers in Python, TS, Go, Rust & C++', shot: 'shots-v2/pillar-dsa.png', wash: '#ffe4d3', accent: '#b6431b', url: 'codesketchd.vercel.app/dsa'},
  {step: '09', label: 'Web Security & Crypto', sub: 'TLS 1.3, passkeys, CSP, SQLi, SSRF & IDOR labs', shot: 'shots-v2/pillar-security.png', wash: '#d7f6e6', accent: '#007658', url: 'codesketchd.vercel.app/security'},
  {step: '10', label: 'Cloud, Docker & K8s', sub: 'TCP, HTTP/3, multi-stage builds, probes & OTel SLOs', shot: 'shots-v2/pillar-cloud.png', wash: '#d4f4ff', accent: '#007d99', url: 'codesketchd.vercel.app/cloud'},
] as const

const StudioBackdrop: React.FC<{bg?: string, glow?: string, dark?: boolean, children: React.ReactNode}> = ({
  bg = paper,
  glow = 'rgba(255, 208, 79, 0.28)',
  dark = false,
  children,
}) => (
  <AbsoluteFill
    style={{
      backgroundColor: bg,
      backgroundImage: dark
        ? `radial-gradient(ellipse 70% 55% at 50% 18%, ${glow}, transparent 70%), radial-gradient(circle, rgba(255,255,255,0.06) 1.4px, transparent 1.8px)`
        : `radial-gradient(ellipse 72% 55% at 50% 14%, ${glow}, transparent 70%), radial-gradient(circle, rgba(24,32,40,0.09) 1.4px, transparent 1.8px)`,
      backgroundSize: '100% 100%, 34px 34px',
      overflow: 'hidden',
    }}
  >
    {children}
  </AbsoluteFill>
)

const SceneFade: React.FC<{duration: number, inF?: number, outF?: number, children: React.ReactNode}> = ({
  duration,
  inF = 8,
  outF = 8,
  children,
}) => {
  const f = useCurrentFrame()
  const enter = inF > 0 ? kf(f, [0, inF], [0, 1], out) : 1
  const exit = outF > 0 ? kf(f, [duration - outF, duration], [1, 0], Easing.in(Easing.cubic)) : 1
  const v = Math.min(enter, exit)
  return (
    <AbsoluteFill style={{opacity: v, scale: String(0.985 + v * 0.015)}}>
      {children}
    </AbsoluteFill>
  )
}

const TopCaption: React.FC<{
  eyebrow: string
  title: string
  accentWord?: string
  accentColor?: string
  dark?: boolean
  start?: number
}> = ({eyebrow, title, accentWord, accentColor = yellow, dark = false, start = 0}) => {
  const f = useCurrentFrame()
  const v = kf(f, [start, start + 14], [0, 1], out)
  const drawn = kf(f, [start + 8, start + 24], [0, 1], out)
  const words = title.split(' ')
  return (
    <div
      style={{
        position: 'absolute',
        top: 52,
        left: 0,
        right: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 12,
        opacity: v,
        translate: `0px ${(1 - v) * 28}px`,
        zIndex: 10,
      }}
    >
      <span
        style={{
          fontFamily: mono,
          fontWeight: 800,
          fontSize: 17,
          letterSpacing: '0.09em',
          textTransform: 'uppercase',
          padding: '7px 18px',
          borderRadius: 999,
          background: dark ? 'rgba(255,255,255,0.09)' : '#ffffffd8',
          color: dark ? '#8be4ff' : '#006a82',
          border: `1.8px solid ${dark ? 'rgba(255,255,255,0.18)' : ink}`,
          boxShadow: dark ? 'none' : `2px 3px 0 ${ink}`,
        }}
      >
        {eyebrow}
      </span>
      <div
        style={{
          fontFamily: sans,
          fontWeight: 850,
          fontSize: 64,
          letterSpacing: '-0.04em',
          lineHeight: 1.06,
          color: dark ? '#f8fafc' : ink,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          columnGap: 16,
        }}
      >
        {words.map((w, i) => {
          const clean = w.replace(/[.,!?]/g, '').toLowerCase()
          const isAccent = accentWord && clean === accentWord.toLowerCase()
          return (
            <span key={i} style={{position: 'relative', display: 'inline-block'}}>
              {isAccent && (
                <svg
                  viewBox="0 0 100 24"
                  preserveAspectRatio="none"
                  style={{position: 'absolute', left: '-2%', width: '104%', bottom: -4, height: 18, zIndex: -1, overflow: 'visible'}}
                >
                  <path
                    d="M2 15 C 32 7, 68 9, 98 12"
                    stroke={accentColor}
                    strokeWidth={12}
                    strokeLinecap="round"
                    fill="none"
                    pathLength={1}
                    strokeDasharray="1"
                    strokeDashoffset={1 - drawn}
                  />
                </svg>
              )}
              {w}
            </span>
          )
        })}
      </div>
    </div>
  )
}

const BrowserFrame: React.FC<{
  url: string
  dark?: boolean
  width?: number
  height?: number
  top?: number
  rotateX?: number
  rotateY?: number
  scale?: number
  translateX?: number
  translateY?: number
  children: React.ReactNode
}> = ({
  url,
  dark = false,
  width = 1360,
  height = 800,
  top = 228,
  rotateX = 0,
  rotateY = 0,
  scale = 1,
  translateX = 0,
  translateY = 0,
  children,
}) => (
  <div
    style={{
      position: 'absolute',
      left: (1920 - width) / 2,
      top,
      width,
      height,
      perspective: 1800,
      zIndex: 5,
    }}
  >
    <div
      style={{
        width: '100%',
        height: '100%',
        borderRadius: 24,
        overflow: 'hidden',
        border: `3px solid ${dark ? 'rgba(255,255,255,0.2)' : ink}`,
        background: dark ? '#111821' : '#ffffff',
        boxShadow: dark
          ? '0 40px 100px rgba(0,0,0,0.65), 0 0 0 1px rgba(255,255,255,0.06)'
          : `0 36px 80px rgba(24,32,40,0.22), 10px 12px 0 ${ink}`,
        display: 'flex',
        flexDirection: 'column',
        transform: `translate3d(${translateX}px, ${translateY}px, 0) scale(${scale}) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transformOrigin: '50% 45%',
      }}
    >
      {/* Minimal macOS chrome bar */}
      <div
        style={{
          height: 44,
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          padding: '0 18px',
          gap: 9,
          background: dark ? '#17202b' : '#f4f4ee',
          borderBottom: `1.5px solid ${dark ? 'rgba(255,255,255,0.1)' : 'rgba(24,32,40,0.14)'}`,
        }}
      >
        <span style={{width: 12, height: 12, borderRadius: 99, background: '#ff605c', border: '1px solid rgba(0,0,0,0.2)'}} />
        <span style={{width: 12, height: 12, borderRadius: 99, background: '#ffbd44', border: '1px solid rgba(0,0,0,0.2)'}} />
        <span style={{width: 12, height: 12, borderRadius: 99, background: '#00ca4e', border: '1px solid rgba(0,0,0,0.2)'}} />
        <div
          style={{
            margin: '0 auto',
            padding: '4px 20px',
            borderRadius: 9,
            background: dark ? 'rgba(255,255,255,0.07)' : '#ffffff',
            border: `1px solid ${dark ? 'rgba(255,255,255,0.1)' : 'rgba(24,32,40,0.1)'}`,
            fontFamily: mono,
            fontSize: 13.5,
            fontWeight: 600,
            color: dark ? '#9fb0c2' : muted,
          }}
        >
          {url}
        </div>
        <span style={{width: 54}} />
      </div>
      <div style={{position: 'relative', flex: 1, overflow: 'hidden'}}>
        {children}
      </div>
    </div>
  </div>
)

// ACT 1: Kinetic Hook (105f = 3.5s)
export const Act1Hook: React.FC<{duration: number}> = ({duration}) => {
  const f = useCurrentFrame()
  const {fps} = useVideoConfig()
  const w1 = spring({frame: f - 4, fps, config: {damping: 18, stiffness: 180}})
  const w2 = spring({frame: f - 14, fps, config: {damping: 18, stiffness: 180}})
  const w3 = spring({frame: f - 24, fps, config: {damping: 18, stiffness: 180}})
  const brush = kf(f, [26, 46], [0, 1], out)
  const sub = kf(f, [36, 52], [0, 1], out)
  const zoomOut = kf(f, [duration - 16, duration], [1, 1.18], Easing.in(Easing.cubic))

  const badgePositions = [
    {x: 190, y: 180, rot: -8},
    {x: 1520, y: 170, rot: 7},
    {x: 130, y: 520, rot: -5},
    {x: 1645, y: 530, rot: 8},
    {x: 250, y: 830, rot: -6},
    {x: 1480, y: 820, rot: 6},
    {x: 560, y: 150, rot: -4},
    {x: 1180, y: 145, rot: 5},
    {x: 900, y: 865, rot: -2},
  ]

  return (
    <SceneFade duration={duration} inF={6} outF={10}>
      <StudioBackdrop bg={paper} glow="rgba(255, 208, 79, 0.42)">
        <AbsoluteFill style={{scale: String(zoomOut), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
          {/* Brand pill */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: '10px 24px',
              borderRadius: 999,
              background: '#ffffff',
              border: `2.5px solid ${ink}`,
              boxShadow: `3px 4px 0 ${ink}`,
              marginBottom: 34,
              opacity: w1,
              translate: `0px ${(1 - w1) * 24}px`,
            }}
          >
            <Img src={staticFile('art/notebook.svg')} style={{width: 36, height: 36}} />
            <span style={{fontFamily: sans, fontWeight: 850, fontSize: 28, letterSpacing: '-0.03em', color: ink}}>
              CodeSketch
            </span>
          </div>

          {/* Giant kinetic display headline */}
          <div
            style={{
              fontFamily: sans,
              fontWeight: 900,
              fontSize: 164,
              letterSpacing: '-0.055em',
              lineHeight: 0.96,
              color: ink,
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <div style={{display: 'flex', gap: 36}}>
              <span style={{opacity: w1, translate: `0px ${(1 - w1) * 56}px`}}>Learn</span>
              <span style={{position: 'relative', opacity: w2, translate: `0px ${(1 - w2) * 56}px`}}>
                <svg viewBox="0 0 100 24" preserveAspectRatio="none" style={{position: 'absolute', left: '-3%', width: '106%', bottom: -6, height: 30, zIndex: -1, overflow: 'visible'}}>
                  <path d="M2 15 C 32 5, 68 8, 98 11" stroke={yellow} strokeWidth={15} strokeLinecap="round" fill="none" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - brush} />
                </svg>
                software,
              </span>
            </div>
            <span style={{color: '#007d99', opacity: w3, translate: `0px ${(1 - w3) * 56}px`}}>visually.</span>
          </div>

          <p
            style={{
              marginTop: 34,
              fontFamily: sans,
              fontWeight: 600,
              fontSize: 32,
              color: muted,
              opacity: sub,
              translate: `0px ${(1 - sub) * 18}px`,
            }}
          >
            9 languages. 7 engineering pillars. 195 interview drills.
          </p>

          {/* 9 floating mascot pills orbiting the edges */}
          {ALL_LANGS.map((l, i) => {
            const p = badgePositions[i]
            const s = spring({frame: f - (18 + i * 3), fps, config: {damping: 14, stiffness: 170}})
            const drift = Math.sin(f * 0.08 + i * 1.3) * 8
            return (
              <div
                key={l.id}
                style={{
                  position: 'absolute',
                  left: p.x,
                  top: p.y + drift,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 9,
                  padding: '8px 16px 8px 10px',
                  borderRadius: 999,
                  background: l.color,
                  border: `2.5px solid ${ink}`,
                  boxShadow: `3px 4px 0 ${ink}`,
                  fontFamily: sans,
                  fontWeight: 800,
                  fontSize: 20,
                  color: ink,
                  opacity: s,
                  scale: String(0.6 + s * 0.4),
                  rotate: `${p.rot}deg`,
                }}
              >
                <span style={{width: 30, height: 30, borderRadius: 99, background: paper, display: 'grid', placeItems: 'center'}}>
                  <Img src={staticFile(l.art)} style={{width: 24, height: 24}} />
                </span>
                {l.name}
              </div>
            )
          })}
        </AbsoluteFill>
      </StudioBackdrop>
    </SceneFade>
  )
}

// ACT 2: All 9 Languages (120f = 4.0s)
export const Act2Languages: React.FC<{duration: number}> = ({duration}) => {
  const f = useCurrentFrame()
  const {fps} = useVideoConfig()
  const rise = spring({frame: f, fps, config: {damping: 20, stiffness: 130}})
  const swap = kf(f, [44, 58], [0, 1], out)
  const panY = kf(f, [58, duration], [0, -140], Easing.inOut(Easing.quad))

  return (
    <SceneFade duration={duration}>
      <StudioBackdrop bg="#f6fbff" glow="rgba(63, 197, 230, 0.28)">
        <TopCaption eyebrow="01–03 · 9 Programming Languages" title="From HTML to Rust, C++ & Zig." accentWord="Zig" accentColor={yellow} />
        <BrowserFrame
          url="codesketchd.vercel.app"
          top={228}
          height={750}
          translateY={(1 - rise) * 180}
          rotateX={(1 - rise) * 14 + 2}
          scale={0.94 + rise * 0.06}
        >
          <Img src={staticFile('shots-v2/picker-top.png')} style={{position: 'absolute', width: '100%', height: 'auto', opacity: 1 - swap}} />
          <Img src={staticFile('shots-v2/picker-langs.png')} style={{position: 'absolute', width: '100%', height: 'auto', opacity: swap, translate: `0px ${panY}px`}} />
        </BrowserFrame>

        {/* Bottom 9-language highlight ribbon */}
        <div
          style={{
            position: 'absolute',
            bottom: 30,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            gap: 10,
            zIndex: 12,
          }}
        >
          {ALL_LANGS.map((l, i) => {
            const active = Math.floor(kf(f, [18, duration - 12], [0, 8.99], Easing.linear)) === i
            return (
              <span
                key={l.id}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '6px 14px',
                  borderRadius: 999,
                  background: active ? l.color : '#ffffffe6',
                  border: `2px solid ${ink}`,
                  boxShadow: active ? `2px 3px 0 ${ink}` : 'none',
                  fontFamily: sans,
                  fontWeight: 800,
                  fontSize: 16,
                  color: ink,
                  scale: active ? '1.08' : '1',
                }}
              >
                <Img src={staticFile(l.art)} style={{width: 20, height: 20}} />
                {l.name}
              </span>
            )
          })}
        </div>
      </StudioBackdrop>
    </SceneFade>
  )
}

// ACT 3: On-Demand 3-Step Learning Journey Modal (120f = 4.0s)
export const Act3Journey: React.FC<{duration: number}> = ({duration}) => {
  const f = useCurrentFrame()
  const {fps} = useVideoConfig()
  const rise = spring({frame: f, fps, config: {damping: 20, stiffness: 135}})
  const swap = kf(f, [52, 64], [0, 1], out)
  const clickPulse = kf(f, [46, 52, 60], [0, 1, 0], out)
  const cx = kf(f, [16, 44], [1080, 560], out)
  const cy = kf(f, [16, 44], [580, 345], out)

  return (
    <SceneFade duration={duration}>
      <StudioBackdrop bg="#f4fcf8" glow="rgba(43, 185, 141, 0.25)">
        <TopCaption eyebrow="Guided Learning Journey" title="Your path. Two clicks. Zero clutter." accentWord="clicks" accentColor="#8cebc8" />
        <BrowserFrame
          url="codesketchd.vercel.app"
          top={232}
          height={780}
          translateY={(1 - rise) * 140}
          rotateY={(1 - rise) * -8}
          scale={0.95 + rise * 0.05 + kf(f, [40, 54], [0, 0.04], out)}
        >
          <Img src={staticFile('shots-v2/journey-step2.png')} style={{position: 'absolute', width: '100%', height: 'auto', opacity: 1 - swap}} />
          <Img src={staticFile('shots-v2/journey-step3.png')} style={{position: 'absolute', width: '100%', height: 'auto', opacity: swap}} />
          {/* Animated crisp pointer */}
          {f < 68 && (
            <div style={{position: 'absolute', left: cx, top: cy, pointerEvents: 'none', opacity: kf(f, [12, 20, 60, 68], [0, 1, 1, 0]), scale: String(1 - clickPulse * 0.14)}}>
              {clickPulse > 0 && (
                <div style={{position: 'absolute', left: -28, top: -28, width: 56, height: 56, borderRadius: 99, border: `3.5px solid #2bb98d`, opacity: 1 - clickPulse, scale: String(0.5 + clickPulse)}} />
              )}
              <svg width="34" height="38" viewBox="0 0 40 44">
                <path d="M4 3 L35 21 L21 24 L14 39 Z" fill={yellow} stroke={ink} strokeWidth="3.2" strokeLinejoin="round" />
              </svg>
            </div>
          )}
        </BrowserFrame>
      </StudioBackdrop>
    </SceneFade>
  )
}

// ACT 4: Interactive Lessons & Live Code (130f = 4.3s)
export const Act4Lessons: React.FC<{duration: number}> = ({duration}) => {
  const f = useCurrentFrame()
  const {fps} = useVideoConfig()
  const rise = spring({frame: f, fps, config: {damping: 20, stiffness: 135}})
  const swap = kf(f, [58, 70], [0, 1], out)
  const zoom = kf(f, [0, duration], [1.0, 1.07], Easing.inOut(Easing.sin))

  return (
    <SceneFade duration={duration}>
      <StudioBackdrop bg="#fffdf5" glow="rgba(255, 208, 79, 0.34)">
        <TopCaption eyebrow="533 Visual Lessons" title="Animated sketches. Runnable code." accentWord="Runnable" accentColor={yellow} />
        <BrowserFrame
          url="codesketchd.vercel.app/python/lesson/1.1"
          top={232}
          height={780}
          translateY={(1 - rise) * 140}
          rotateY={(1 - rise) * 8}
          scale={0.96 + rise * 0.04}
        >
          <Img src={staticFile('shots-v2/lesson-python.png')} style={{position: 'absolute', width: '100%', height: 'auto', opacity: 1 - swap, scale: String(zoom), transformOrigin: '50% 30%'}} />
          <Img src={staticFile('shots-v2/lesson-code.png')} style={{position: 'absolute', width: '100%', height: 'auto', opacity: swap, scale: String(zoom), transformOrigin: '50% 35%'}} />
        </BrowserFrame>
      </StudioBackdrop>
    </SceneFade>
  )
}

// ACT 5: 7 Engineering Pillars Rapid Snap Montage (196f = 6.5s, 28f each)
export const PILLAR_SLICE = 28
export const Act5Pillars: React.FC<{duration: number}> = ({duration}) => {
  const f = useCurrentFrame()
  const {fps} = useVideoConfig()
  const idx = Math.min(PILLARS.length - 1, Math.floor(f / PILLAR_SLICE))
  const localF = f - idx * PILLAR_SLICE
  const p = PILLARS[idx]
  const pop = spring({frame: localF, fps, config: {damping: 19, stiffness: 220}})
  const microZoom = kf(localF, [0, PILLAR_SLICE], [1.0, 1.045], Easing.out(Easing.quad))

  return (
    <SceneFade duration={duration} inF={6} outF={8}>
      <StudioBackdrop bg={p.wash} glow="rgba(255,255,255,0.65)">
        <div
          style={{
            position: 'absolute',
            top: 46,
            left: 0,
            right: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 10,
            zIndex: 10,
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
            <span style={{fontFamily: mono, fontWeight: 800, fontSize: 16, padding: '6px 14px', borderRadius: 999, background: ink, color: '#fff'}}>
              {p.step} / 10
            </span>
            <span style={{fontFamily: mono, fontWeight: 800, fontSize: 16, letterSpacing: '0.08em', textTransform: 'uppercase', color: p.accent}}>
              7 Engineering Pillars
            </span>
          </div>
          <div
            style={{
              fontFamily: sans,
              fontWeight: 900,
              fontSize: 62,
              letterSpacing: '-0.04em',
              lineHeight: 1.05,
              color: ink,
              opacity: kf(localF, [0, 6], [0, 1], out),
              translate: `0px ${(1 - pop) * 18}px`,
            }}
          >
            {p.label}
          </div>
          <div style={{fontFamily: sans, fontWeight: 600, fontSize: 23, color: muted, opacity: kf(localF, [2, 9], [0, 1], out)}}>
            {p.sub}
          </div>
        </div>

        <BrowserFrame
          url={p.url}
          top={246}
          height={740}
          scale={0.94 + pop * 0.06}
          translateY={(1 - pop) * 44}
        >
          <Img
            src={staticFile(p.shot)}
            style={{position: 'absolute', width: '100%', height: 'auto', scale: String(microZoom), transformOrigin: '50% 25%'}}
          />
        </BrowserFrame>

        {/* 7 rhythmic progress pills */}
        <div style={{position: 'absolute', bottom: 32, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 10, zIndex: 12}}>
          {PILLARS.map((item, i) => (
            <span
              key={item.step}
              style={{
                width: i === idx ? 48 : 14,
                height: 12,
                borderRadius: 999,
                background: i <= idx ? ink : 'rgba(24,32,40,0.2)',
                border: `1.5px solid ${ink}`,
              }}
            />
          ))}
        </div>
      </StudioBackdrop>
    </SceneFade>
  )
}

// ACT 6: Dark Mode Contrast Beat — ⌘K + Practice Arena (175f = 5.8s)
export const Act6DarkArena: React.FC<{duration: number}> = ({duration}) => {
  const f = useCurrentFrame()
  const {fps} = useVideoConfig()
  const rise = spring({frame: f, fps, config: {damping: 20, stiffness: 140}})
  const swap1 = kf(f, [58, 70], [0, 1], out)
  const swap2 = kf(f, [108, 120], [0, 1], out)
  const isCmd = f < 64
  const isDrill = f >= 114

  return (
    <SceneFade duration={duration} inF={6} outF={8}>
      <StudioBackdrop bg="#0d131a" glow="rgba(2, 175, 210, 0.28)" dark>
        <TopCaption
          dark
          eyebrow={isCmd ? '⌘K Instant Search' : 'Mock Interview & Drill Arena'}
          title={isCmd ? 'Jump anywhere in milliseconds.' : isDrill ? 'Real outages. Instant debrief.' : '195 drills across every pillar.'}
          accentWord={isCmd ? 'milliseconds' : isDrill ? 'debrief' : '195'}
          accentColor="#02afd2"
        />
        <BrowserFrame
          dark
          url={isCmd ? 'codesketchd.vercel.app · ⌘K' : 'codesketchd.vercel.app/practice'}
          top={232}
          height={780}
          translateY={(1 - rise) * 140}
          rotateX={(1 - rise) * 12}
          scale={0.95 + rise * 0.05}
        >
          <Img src={staticFile('shots-v2/cmd-dark.png')} style={{position: 'absolute', width: '100%', height: 'auto', opacity: 1 - swap1}} />
          <Img src={staticFile('shots-v2/practice-dark.png')} style={{position: 'absolute', width: '100%', height: 'auto', opacity: swap1 * (1 - swap2)}} />
          <Img src={staticFile('shots-v2/practice-drill-dark.png')} style={{position: 'absolute', width: '100%', height: 'auto', opacity: swap2, translate: `0px ${kf(f, [118, duration - 10], [-20, -110], Easing.inOut(Easing.quad))}px`}} />
        </BrowserFrame>
      </StudioBackdrop>
    </SceneFade>
  )
}

// ACT 7: Tailored Capstones & Progress Hub Twin Cards (120f = 4.0s)
export const Act7Capstones: React.FC<{duration: number}> = ({duration}) => {
  const f = useCurrentFrame()
  const {fps} = useVideoConfig()
  const leftSpring = spring({frame: f - 4, fps, config: {damping: 18, stiffness: 140}})
  const rightSpring = spring({frame: f - 14, fps, config: {damping: 18, stiffness: 140}})

  return (
    <SceneFade duration={duration}>
      <StudioBackdrop bg={paper} glow="rgba(169, 155, 255, 0.28)">
        <TopCaption eyebrow="Tailored Capstones & Progress" title="Build for what each language does best." accentWord="best" accentColor={yellow} />

        {/* Left card: Python capstone */}
        <BrowserFrame
          url="codesketchd.vercel.app/python/projects/advanced"
          width={830}
          height={580}
          top={295}
          translateX={-445 + (1 - leftSpring) * -120}
          translateY={(1 - leftSpring) * 120}
          rotateY={6}
          scale={0.92 + leftSpring * 0.08}
        >
          <Img src={staticFile('shots-v2/capstone-python.png')} style={{width: '100%', height: 'auto'}} />
        </BrowserFrame>

        {/* Right card: Progress Hub */}
        <BrowserFrame
          url="codesketchd.vercel.app/progress"
          width={830}
          height={580}
          top={295}
          translateX={445 + (1 - rightSpring) * 120}
          translateY={(1 - rightSpring) * 120}
          rotateY={-6}
          scale={0.92 + rightSpring * 0.08}
        >
          <Img src={staticFile('shots-v2/progress-hub.png')} style={{width: '100%', height: 'auto'}} />
        </BrowserFrame>

        <div style={{position: 'absolute', bottom: 48, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 180, fontFamily: hand, fontWeight: 700, fontSize: 34, color: ink}}>
          <span style={{opacity: leftSpring}}>↑ Downloadable, runnable ZIPs</span>
          <span style={{opacity: rightSpring}}>↑ JSON backup &amp; shareable card</span>
        </div>
      </StudioBackdrop>
    </SceneFade>
  )
}

// ACT 8: Finale / Outro (125f = 4.1s)
export const Act8Outro: React.FC<{duration: number}> = ({duration}) => {
  const f = useCurrentFrame()
  const {fps} = useVideoConfig()
  const pop = spring({frame: f - 8, fps, config: {damping: 16, stiffness: 150}})
  const brush = kf(f, [24, 46], [0, 1], out)
  const cta = kf(f, [34, 52], [0, 1], out)

  return (
    <SceneFade duration={duration} inF={10} outF={0}>
      <StudioBackdrop bg={paper} glow="rgba(255, 208, 79, 0.45)">
        <AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 28}}>
          {/* 9 Mascots row */}
          <div style={{display: 'flex', gap: 16, marginBottom: 4}}>
            {ALL_LANGS.map((l, i) => {
              const s = spring({frame: f - (2 + i * 2), fps, config: {damping: 14, stiffness: 200}})
              return (
                <div
                  key={l.id}
                  style={{
                    width: 66,
                    height: 66,
                    borderRadius: 20,
                    background: l.color,
                    border: `2.8px solid ${ink}`,
                    boxShadow: `3px 4px 0 ${ink}`,
                    display: 'grid',
                    placeItems: 'center',
                    scale: String(s),
                    rotate: `${(i % 2 === 0 ? -1 : 1) * 4}deg`,
                  }}
                >
                  <Img src={staticFile(l.art)} style={{width: 46, height: 46}} />
                </div>
              )
            })}
          </div>

          {/* Wordmark */}
          <div style={{display: 'flex', alignItems: 'center', gap: 26, opacity: pop, scale: String(0.88 + pop * 0.12)}}>
            <Img src={staticFile('art/notebook.svg')} style={{width: 112, height: 112}} />
            <span style={{position: 'relative', fontFamily: sans, fontWeight: 900, fontSize: 138, letterSpacing: '-0.055em', color: ink, lineHeight: 1}}>
              <svg viewBox="0 0 100 22" preserveAspectRatio="none" style={{position: 'absolute', left: '-2%', width: '104%', bottom: -10, height: 26, zIndex: -1, overflow: 'visible'}}>
                <path d="M2 14 C 30 5, 70 8, 98 11" stroke={yellow} strokeWidth={14} strokeLinecap="round" fill="none" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - brush} />
              </svg>
              CodeSketch
            </span>
          </div>

          {/* Stats row */}
          <div style={{display: 'flex', gap: 18, fontFamily: mono, fontWeight: 800, fontSize: 22, color: ink, opacity: cta, translate: `0px ${(1 - cta) * 16}px`}}>
            {['9 Languages', '7 Pillars', '533 Lessons', '195 Drills'].map(stat => (
              <span key={stat} style={{padding: '8px 18px', borderRadius: 12, background: '#ffffff', border: `2px solid ${ink}`, boxShadow: `2px 3px 0 ${ink}`}}>
                {stat}
              </span>
            ))}
          </div>

          {/* URL CTA */}
          <div
            style={{
              marginTop: 10,
              padding: '16px 38px',
              borderRadius: 999,
              background: ink,
              color: '#ffffff',
              fontFamily: mono,
              fontWeight: 800,
              fontSize: 30,
              letterSpacing: '-0.01em',
              boxShadow: '0 16px 40px rgba(24,32,40,0.28)',
              opacity: cta,
              translate: `0px ${(1 - cta) * 18}px`,
            }}
          >
            codesketchd.vercel.app
          </div>

          <span style={{fontFamily: sans, fontWeight: 600, fontSize: 24, color: muted, opacity: cta}}>
            Free. Interactive. Right in your browser.
          </span>
        </AbsoluteFill>
      </StudioBackdrop>
    </SceneFade>
  )
}
