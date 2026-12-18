import type {ReactNode} from 'react'
import {ink, paper, gold, blue, mint, coral, lilac, tile, node} from './ModuleSketch'

// A wide sheet for the picker. Keep the silhouette legible at 116px in the course list.
export function cover(children: ReactNode, wash = blue) {
  return <svg viewBox="0 0 180 110" fill="none" stroke={ink} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M15 61Q10 19 75 13T163 42Q180 81 120 94T15 61" fill={wash} opacity=".35" stroke="none"/>
    <path d="M20 93q75 3 139-1M39 98h19m78-1h8" opacity=".48" strokeWidth="1.5"/>
    {children}
  </svg>
}

export function store(x:number,y:number,color=mint) {
  return <g transform={`translate(${x} ${y})`}>
    <path d="M0 0v46c0 11 48 11 48 0V0" fill={color}/>
    <ellipse cx="24" rx="24" ry="8" fill={paper}/>
    <path d="M0 15c0 11 48 11 48 0M0 30c0 11 48 11 48 0"/>
    {[13,28,43].map(y=><circle key={y} cx="9" cy={y} r="1"/>)}
  </g>
}

export function browserFrame() {
  return <g>{tile(24,16,124,71)}<path d="M24 32h124m-114-8h1m6 0h1m6 0h1" strokeWidth="3"/></g>
}

export function bot(x:number,y:number) {
  return <g transform={`translate(${x} ${y})`}>
    <path d="M0-22v-8"/>{node(0,-32,gold,'',4)}
    {tile(-33,-10,66,17,blue)}{tile(-27,-21,54,42,lilac)}
    <path d="M-10-6v6m20-6v6" strokeWidth="4"/><path d="M-6 8q6 5 12 0"/>
  </g>
}

export function shield(x:number,y:number,color=blue) {
  return <path transform={`translate(${x} ${y})`} d="M0-39l34 12v26q0 25-34 42Q-34 24-34-1v-26Z" fill={color}/>
}

export function tableGrid(x:number,y:number,color=coral) {
  return <g transform={`translate(${x} ${y})`}>
    {tile(0,0,57,57)}{tile(0,0,57,15,color)}
    <path d="M0 29h57M0 43h57M18 15v42M26 22h22M26 36h14M26 50h18"/>
  </g>
}
