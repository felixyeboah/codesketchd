import {useId} from 'react'

export const archPaper = [
  '#e2f6fd', // request-journey
  '#fff3d1', // scaling
  '#f0e9ff', // databases
  '#ffe9df', // caching
  '#e1f7ea', // queues
  '#e5eeff', // apis-and-services
  '#ffebf1', // resilience
  '#e3f7f5', // blueprints
]

const blue = '#58d5f3', amber = '#ffcc52', coral = '#ff896c', green = '#79db9f', violet = '#bba0ff', white = '#fffefa'

const diagrams: Record<string, React.JSX.Element> = {
  'request-journey': (
    <g>
      <rect x="10" y="34" width="32" height="36" rx="7" fill={blue}/>
      <path d="M10 46h32M42 52h18m-5-5 6 5-6 5" strokeWidth="2.8"/>
      <rect x="64" y="26" width="24" height="52" rx="7" fill={amber}/>
      <path d="M88 42h18m-5-5 6 5-6 5M88 64h18" strokeWidth="2.6"/>
      <rect x="108" y="24" width="22" height="24" rx="5" fill={green}/>
      <ellipse cx="119" cy="64" rx="11" ry="5" fill={violet}/>
      <path d="M108 64v14c0 4 22 4 22 0V64" fill={violet}/>
    </g>
  ),
  scaling: (
    <g>
      <rect x="12" y="32" width="32" height="42" rx="8" fill={amber}/>
      <path d="M22 53h12M44 45l24-15M44 53h24M44 61l24 15" strokeWidth="2.8"/>
      <rect x="74" y="16" width="52" height="22" rx="6" fill={green}/>
      <rect x="74" y="42" width="52" height="22" rx="6" fill={green}/>
      <rect x="74" y="68" width="52" height="22" rx="6" fill={blue}/>
      <circle cx="116" cy="27" r="3" fill={white}/><circle cx="116" cy="53" r="3" fill={white}/><circle cx="116" cy="79" r="3" fill={white}/>
    </g>
  ),
  databases: (
    <g>
      <path d="M20 28v46c0 9 44 9 44 0V28" fill={violet}/>
      <ellipse cx="42" cy="28" rx="22" ry="8" fill={white}/>
      <path d="M20 44c0 8 44 8 44 0M20 59c0 8 44 8 44 0" strokeWidth="2.2"/>
      <path d="M68 42l20-12M68 58l20 12" strokeWidth="2.6" strokeDasharray="4 4"/>
      <path d="M92 22v22c0 5 34 5 34 0V22" fill={blue}/>
      <ellipse cx="109" cy="22" rx="17" ry="6" fill={white}/>
      <path d="M92 62v22c0 5 34 5 34 0V62" fill={green}/>
      <ellipse cx="109" cy="62" rx="17" ry="6" fill={white}/>
    </g>
  ),
  caching: (
    <g>
      <rect x="16" y="20" width="60" height="66" rx="12" fill={coral}/>
      <path d="M49 30L35 55h14l-5 21 20-28H50l5-18Z" fill={amber}/>
      <path d="M78 53h18m-5-6 6 6-6 6" strokeWidth="2.8" strokeDasharray="4 4"/>
      <path d="M98 34v38c0 6 30 6 30 0V34" fill={white}/>
      <ellipse cx="113" cy="34" rx="15" ry="6" fill={blue}/>
    </g>
  ),
  queues: (
    <g>
      <rect x="12" y="34" width="84" height="38" rx="10" fill={white}/>
      <rect x="20" y="42" width="18" height="22" rx="4" fill={blue}/>
      <rect x="44" y="42" width="18" height="22" rx="4" fill={amber}/>
      <rect x="68" y="42" width="18" height="22" rx="4" fill={coral}/>
      <path d="M98 46l18-10M98 60l18 10" strokeWidth="2.6"/>
      <circle cx="122" cy="34" r="10" fill={green}/>
      <circle cx="122" cy="72" r="10" fill={green}/>
    </g>
  ),
  'apis-and-services': (
    <g>
      <rect x="14" y="22" width="44" height="62" rx="10" fill={blue}/>
      <path d="M22 38h28M22 52h28M22 66h20" strokeWidth="2.6"/>
      <path d="M62 53h16m-5-6 6 6-6 6" strokeWidth="2.6"/>
      <rect x="84" y="16" width="42" height="22" rx="6" fill={amber}/>
      <rect x="84" y="42" width="42" height="22" rx="6" fill={green}/>
      <rect x="84" y="68" width="42" height="22" rx="6" fill={violet}/>
    </g>
  ),
  resilience: (
    <g>
      <path d="M70 14L114 30v26c0 22-18 34-44 40-26-6-44-18-44-40V30Z" fill={green}/>
      <path d="M52 53l12 12 24-26" stroke={white} strokeWidth="6"/>
      <path d="M52 53l12 12 24-26" stroke="#18232b" strokeWidth="2.4"/>
      <path d="M16 26l10 6m98-6-10 6" strokeWidth="2.4"/>
    </g>
  ),
  blueprints: (
    <g>
      <rect x="14" y="16" width="112" height="74" rx="10" fill={white}/>
      <rect x="24" y="26" width="26" height="22" rx="5" fill={blue}/>
      <rect x="60" y="26" width="26" height="22" rx="5" fill={amber}/>
      <rect x="96" y="26" width="20" height="22" rx="5" fill={coral}/>
      <rect x="42" y="58" width="56" height="22" rx="5" fill={green}/>
      <path d="M50 37h10M86 37h10M73 48v10" strokeWidth="2.4"/>
    </g>
  ),
}

export function ModuleArt({id}: {id: string}) {
  const uid = useId()
  return <svg className="arch-mod-art" viewBox="0 0 140 106" fill="none" stroke="#18232b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <defs>
      <filter id={uid} width="120%" height="120%" x="-10%" y="-10%">
        <feTurbulence type="fractalNoise" baseFrequency=".06" numOctaves="3" seed={id.length} result="texture"/>
        <feDisplacementMap in="SourceGraphic" in2="texture" scale="1.9" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
    </defs>
    <g filter={`url(#${uid})`}>{diagrams[id] ?? diagrams.blueprints}</g>
  </svg>
}
