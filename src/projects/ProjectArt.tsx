import type { Language } from '../course'

const gold='#ffce62', mint='#81d7b5', sky='#86cfeb', rose='#ff987c', lilac='#b5a4ed', paper='#fffdf5'

// Keep the silhouettes distinct even at the 64px project-header size.
const scenes = {
  'html-css': <g>
    <rect x="9" y="12" width="87" height="68" rx="7" fill={paper}/>
    <path d="M10 28H95M19 20h1m8 0h1m8 0h1"/>
    <rect x="18" y="36" width="64" height="16" rx="3" fill={lilac}/>
    <path d="M19 61h20v11H19zM47 61h20v11H47z" fill={sky}/>
    <g transform="rotate(6 93 61)">
      <rect x="74" y="32" width="38" height="59" rx="6" fill={paper}/>
      <path d="M82 42h22v12H82z" fill={lilac}/><path d="M82 61h22v12H82z" fill={sky}/>
      <path d="M90 82h6"/>
    </g>
  </g>,
  javascript: <g>
    <path d="M37 41V14l40-4v31" fill={paper}/><path d="M45 22l20-2m-20 11 12-1"/>
    <path d="M13 24h12l13 46h61"/>
    <path d="M30 38h78l-10 25H37Z" fill={gold}/>
    <path d="M49 46l2 9m13-9v9m15-9-2 9"/>
    <circle cx="49" cy="82" r="7" fill={paper}/><circle cx="89" cy="82" r="7" fill={paper}/>
    <circle cx="97" cy="27" r="17" fill={mint}/><path d="M89 27l6 6 10-12" strokeWidth="4"/>
  </g>,
  python: <g>
    <g transform="rotate(-7 55 50)">
      <path d="M22 10h62v78l-8-5-8 5-8-5-8 5-8-5-8 5-7-5-7 5Z" fill={paper}/>
      <path d="M33 23h20m12 0h7M33 33h12m20 0h7M33 44h39" strokeDasharray="9 4"/>
      <path d="M33 72V60h9v12zm15 0V52h9v20zm15 0V57h9v15z" fill={mint}/>
    </g>
    <circle cx="89" cy="64" r="23" fill={gold}/><path d="M89 41v23l20-11" fill={paper}/>
    <path d="M95 35v19l17-9q-6-9-17-10Z" fill={sky}/>
  </g>,
  typescript: <g>
    <rect x="25" y="14" width="69" height="74" rx="7" fill={paper}/>
    <rect x="43" y="8" width="33" height="13" rx="5" fill={sky}/>
    <path d="M47 34q-7 0-7 7v5l-6 5 6 5v5q0 7 7 7m25-34q7 0 7 7v5l6 5-6 5v5q0 7-7 7"/>
    <path d="M52 45h14m-14 12h8"/>
    <path d="M93 49l20 7v12q0 13-20 23-20-10-20-23V56Z" fill={sky}/>
    <path d="M84 69l6 6 11-13" strokeWidth="4"/>
  </g>,
  csharp: <g>
    {[58,39,20].map(y=><g key={y} transform={`translate(14 ${y})`}>
      <path d="M0 0v20c0 12 60 12 60 0V0" fill={lilac}/>
      <ellipse cx="30" cy="0" rx="30" ry="9" fill={paper}/>
      <path d="M10 13l5 1"/>
    </g>)}
    <path d="M57 27h59L95 53v22l-15 8V53Z" fill={gold}/><path d="M70 35h32"/>
    <circle cx="88" cy="16" r="5" fill={mint}/><circle cx="107" cy="12" r="4" fill={rose}/>
  </g>,
  go: <g>
    {[12,59].map((y,i)=><g key={y} transform={`translate(${i?46:9} ${y})`}>
      <rect width="70" height="30" rx="7" fill={i?mint:sky}/>
      <circle cx="14" cy="15" r="5" fill={paper}/><path d="M32 12h27m-27 7h17"/>
    </g>)}
    <path d="M89 26h11q6 0 6 6v18l-6-6m6 6 6-6M36 74H24q-5 0-5-6V51l-6 6m6-6 6 6"/>
  </g>,
  rust: <g>
    <path d="M16 49H32Q42 49 42 36V24Q42 18 50 18h46M33 49h63M32 49q10 0 10 14v11q0 7 8 7h46"/>
    {[18,49,81].map((y,i)=><g key={y} transform={`translate(0 ${y})`}>
      <rect x="54" y="-10" width="28" height="20" rx="4" fill={[rose,gold,mint][i]}/>
      <path d="M62-3h12m-12 7h7M91-6l6 6-6 6"/>
      <circle cx="108" r="8" fill={paper}/></g>)}
    <rect x="7" y="34" width="24" height="30" rx="4" fill={rose}/><path d="M14 43h10m-10 6h10m-10 6h5"/>
  </g>,
  cpp: <g>
    <path d="M15 72a48 48 0 1 1 96 0Z" fill={sky}/>
    <path d="M26 72a37 37 0 1 1 74 0Z" fill={paper}/>
    <path d="M33 57l5 2m4-16 4 5m17-13v7m28 15-5 2"/>
    <path d="M57 62l32-23-21 31Z" fill={rose}/><circle cx="63" cy="66" r="8" fill={gold}/>
    <path d="M24 81h56m7 0h12M40 89h27M14 25l9 7m0-16 7 9"/>
  </g>,
  zig: <g transform="rotate(-6 63 51)">
    <rect x="10" y="22" width="106" height="59" rx="7" fill={paper}/>
    {[0,1,2,3,4].map(i=><g key={i} transform={`translate(${18+i*19} 31)`}>
      <path d="M0 0h14v30H0Z" fill={i<3?gold:'#e2e8e5'}/><path d="M3 37v8m8-8v8"/>
    </g>)}
    <path d="M18 17v-6h52v6m-26-6v-5"/>
    <path d="M86 53l24 18-11 2 6 12-8 4-6-13-8 7Z" fill={rose}/>
  </g>,
} satisfies Record<Language, React.JSX.Element>

export function ProjectArt({language}: {language: Language}) {
  return <svg className="project-art" viewBox="0 0 126 102" fill="none" stroke="#233640" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <ellipse cx="63" cy="92" rx="46" ry="4" fill="#263632" opacity=".1" stroke="none"/>
    {scenes[language]}
  </svg>
}
