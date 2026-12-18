import type {ReactNode} from 'react'

export const ink='#243b40', paper='#fffdf5', blue='#8dd3ed', mint='#92ddbf', gold='#ffcf65', coral='#ff9981', lilac='#c4b3f6'

export function sketch(children: ReactNode) {
  return <svg className="arch-mod-art" viewBox="0 0 160 110" fill="none" stroke={ink} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <ellipse cx="80" cy="56" rx="73" ry="49" fill={paper} stroke="none" opacity=".7"/>
    {children}
  </svg>
}

export function tile(x:number,y:number,w:number,h:number,color=paper) {
  return <rect x={x} y={y} width={w} height={h} rx={Math.min(6,h/4)} fill={color}/>
}
export function mark(x:number,y:number,value:string,size=19) {
  return <text x={x} y={y} dy=".34em" textAnchor="middle" fontFamily="var(--mono)" fontWeight="700" fontSize={size} fill={ink} stroke="none">{value}</text>
}
export function node(x:number,y:number,color:string,value='',r=15) {
  return <g><circle cx={x} cy={y} r={r} fill={color}/>{value && mark(x,y,value,r*1.15)}</g>
}
export function seal(x:number,y:number,pass=true) {
  return <g transform={`translate(${x} ${y})`}>
    <circle r="17" fill={pass?mint:coral}/>
    <path d={pass?'M-8 0l6 6L9-7':'M-6-6 6 6M6-6-6 6'} strokeWidth="4"/>
  </g>
}
export function sheet(x:number,y:number,color=paper) {
  return <g transform={`translate(${x} ${y})`}>
    <path d="M0 0h44l16 16v57H0Z" fill={color}/>
    <path d="M44 0v16h16" fill={gold}/>
    <path d="M10 16h22M10 30h39m-39 12h30m-30 12h19"/>
  </g>
}
export function lock(x:number,y:number,color=gold) {
  return <g transform={`translate(${x} ${y})`}>
    <path d="M-14 0v-9a14 14 0 0 1 28 0v9" strokeWidth="5"/>
    {tile(-23,0,46,35,color)}
    <circle cy="13" r="4" fill={ink}/><path d="M0 14v10" strokeWidth="4"/>
  </g>
}
