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
  '#dff5ec', // backend-api-auth
  '#e8edff', // backend-data-consistency
  '#fff4d6', // backend-feeds-search
  '#f4e6ff', // frontend-rendering
  '#ffe9e3', // frontend-state-cache
  '#dff4ff', // frontend-scale-realtime
  '#e2f7eb', // backend-capstone-payments
  '#efe5ff', // frontend-capstone-workspace
]

const blue = '#9ac7c1', amber = '#e8c977', coral = '#dfa58c', green = '#adc79b', violet = '#b9adc9', white = '#fffdf6'

const diagrams: Record<string, React.JSX.Element> = {
  'request-journey': (
    <g>
      <rect x="10" y="34" width="32" height="36" rx="7" fill={blue}/>
      <path d="M10 46h32M42 52h18m-5-5 6 5-6 5" strokeWidth="2.02"/>
      <rect x="64" y="26" width="24" height="52" rx="7" fill={amber}/>
      <path d="M88 42h18m-5-5 6 5-6 5M88 64h18" strokeWidth="1.87"/>
      <rect x="108" y="24" width="22" height="24" rx="5" fill={green}/>
      <ellipse cx="119" cy="64" rx="11" ry="5" fill={violet}/>
      <path d="M108 64v14c0 4 22 4 22 0V64" fill={violet}/>
    </g>
  ),
  scaling: (
    <g>
      <rect x="12" y="32" width="32" height="42" rx="8" fill={amber}/>
      <path d="M22 53h12M44 45l24-15M44 53h24M44 61l24 15" strokeWidth="2.02"/>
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
      <path d="M20 44c0 8 44 8 44 0M20 59c0 8 44 8 44 0" strokeWidth="1.58"/>
      <path d="M68 42l20-12M68 58l20 12" strokeWidth="1.87" strokeDasharray="4 4"/>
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
      <path d="M78 53h18m-5-6 6 6-6 6" strokeWidth="2.02" strokeDasharray="4 4"/>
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
      <path d="M98 46l18-10M98 60l18 10" strokeWidth="1.87"/>
      <circle cx="122" cy="34" r="10" fill={green}/>
      <circle cx="122" cy="72" r="10" fill={green}/>
    </g>
  ),
  'apis-and-services': (
    <g>
      <rect x="14" y="22" width="44" height="62" rx="10" fill={blue}/>
      <path d="M22 38h28M22 52h28M22 66h20" strokeWidth="1.87"/>
      <path d="M62 53h16m-5-6 6 6-6 6" strokeWidth="1.87"/>
      <rect x="84" y="16" width="42" height="22" rx="6" fill={amber}/>
      <rect x="84" y="42" width="42" height="22" rx="6" fill={green}/>
      <rect x="84" y="68" width="42" height="22" rx="6" fill={violet}/>
    </g>
  ),
  resilience: (
    <g>
      <path d="M70 14L114 30v26c0 22-18 34-44 40-26-6-44-18-44-40V30Z" fill={green}/>
      <path d="M52 53l12 12 24-26" stroke={white} strokeWidth="4.32"/>
      <path d="M52 53l12 12 24-26" stroke="#263632" strokeWidth="1.73"/>
      <path d="M16 26l10 6m98-6-10 6" strokeWidth="1.73"/>
    </g>
  ),
  blueprints: (
    <g>
      <rect x="14" y="16" width="112" height="74" rx="10" fill={white}/>
      <rect x="24" y="26" width="26" height="22" rx="5" fill={blue}/>
      <rect x="60" y="26" width="26" height="22" rx="5" fill={amber}/>
      <rect x="96" y="26" width="20" height="22" rx="5" fill={coral}/>
      <rect x="42" y="58" width="56" height="22" rx="5" fill={green}/>
      <path d="M50 37h10M86 37h10M73 48v10" strokeWidth="1.73"/>
    </g>
  ),
  'backend-api-auth': (
    <g>
      <rect x="18" y="22" width="48" height="62" rx="10" fill={amber}/>
      <circle cx="42" cy="46" r="10" fill={white}/>
      <path d="M42 56v14M70 53h16m-5-6 6 6-6 6" strokeWidth="2.02"/>
      <rect x="90" y="24" width="36" height="58" rx="9" fill={green}/>
      <path d="M98 40h20M98 52h16M98 64h20" strokeWidth="1.87"/>
    </g>
  ),
  'backend-data-consistency': (
    <g>
      <rect x="14" y="24" width="48" height="58" rx="10" fill={blue}/>
      <path d="M24 44h28M24 58h20" strokeWidth="1.87"/>
      <path d="M64 46h16M64 60h16" strokeWidth="1.87"/>
      <rect x="82" y="20" width="44" height="66" rx="10" fill={violet}/>
      <path d="M94 52l8 8 14-16" stroke={white} strokeWidth="3.6"/>
      <path d="M94 52l8 8 14-16" stroke="#263632" strokeWidth="1.73"/>
    </g>
  ),
  'backend-feeds-search': (
    <g>
      <circle cx="30" cy="53" r="16" fill={amber}/>
      <path d="M46 43l24-15M46 53h24M46 63l24 15" strokeWidth="1.87"/>
      <rect x="74" y="16" width="50" height="20" rx="6" fill={blue}/>
      <rect x="74" y="43" width="50" height="20" rx="6" fill={green}/>
      <rect x="74" y="70" width="50" height="20" rx="6" fill={coral}/>
    </g>
  ),
  'frontend-rendering': (
    <g>
      <rect x="14" y="18" width="112" height="70" rx="10" fill={white}/>
      <path d="M14 34h112" strokeWidth="1.73"/>
      <rect x="24" y="42" width="42" height="36" rx="6" fill={violet}/>
      <rect x="74" y="42" width="42" height="15" rx="5" fill={amber}/>
      <rect x="74" y="63" width="42" height="15" rx="5" fill={green}/>
    </g>
  ),
  'frontend-state-cache': (
    <g>
      <rect x="16" y="24" width="46" height="58" rx="10" fill={coral}/>
      <path d="M39 42c-4-7-14-4-14 4 0 8 14 16 14 16s14-8 14-16c0-8-10-11-14-4Z" fill={white}/>
      <path d="M66 44h18m-5-5 6 5-6 5M84 62H66m5-5-6 5 6 5" strokeWidth="1.73"/>
      <rect x="88" y="24" width="36" height="58" rx="10" fill={blue}/>
      <path d="M96 42h20M96 54h14M96 66h18" strokeWidth="1.73"/>
    </g>
  ),
  'frontend-scale-realtime': (
    <g>
      <rect x="20" y="16" width="66" height="74" rx="10" fill={white}/>
      <rect x="28" y="24" width="50" height="14" rx="4" fill={blue} opacity=".45"/>
      <rect x="28" y="44" width="50" height="18" rx="4" fill={amber}/>
      <rect x="28" y="68" width="50" height="14" rx="4" fill={blue} opacity=".45"/>
      <path d="M92 38q14 15 0 30M102 30q20 23 0 46" stroke={green} strokeWidth="2.52"/>
    </g>
  ),
  'backend-capstone-payments': (
    <g>
      <rect x="12" y="22" width="46" height="62" rx="10" fill={amber}/>
      <path d="M22 44h26M22 58h18" strokeWidth="2.02"/>
      <path d="M60 53h16m-5-6 6 6-6 6" strokeWidth="2.02"/>
      <rect x="80" y="18" width="48" height="32" rx="8" fill={green}/>
      <rect x="80" y="56" width="48" height="32" rx="8" fill={blue}/>
    </g>
  ),
  'frontend-capstone-workspace': (
    <g>
      <rect x="14" y="16" width="112" height="74" rx="10" fill={white}/>
      <path d="M14 32h112" strokeWidth="1.73"/>
      <rect x="22" y="40" width="28" height="42" rx="5" fill={violet}/>
      <rect x="56" y="40" width="28" height="42" rx="5" fill={amber}/>
      <rect x="90" y="40" width="28" height="42" rx="5" fill={green}/>
    </g>
  ),
}

export function ModuleArt({id}: {id: string}) {
  const uid = useId()
  return <svg className="arch-mod-art" viewBox="0 0 140 106" fill="none" stroke="#263632" strokeWidth="2.16" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <defs>
      <filter id={uid} width="120%" height="120%" x="-10%" y="-10%">
        <feTurbulence type="fractalNoise" baseFrequency=".06" numOctaves="3" seed={id.length} result="texture"/>
        <feDisplacementMap in="SourceGraphic" in2="texture" scale="0.45" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
    </defs>
    <g filter={`url(#${uid})`}>{diagrams[id] ?? diagrams.blueprints}</g>
  </svg>
}
