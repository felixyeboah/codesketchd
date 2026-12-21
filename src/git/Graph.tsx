export function Graph({phase=4}:{phase?:number}) {
  return <svg viewBox="0 0 520 282" style={{width:"100%"}} role="img" aria-label={['Two commits on main','Cocoa branches from main','A commit on cocoa','Both branches have new work','Cocoa merges into main'][phase]}>
    <rect width="520" height="282" rx="22" fill="#fffdf4"/>
    <g stroke="#222c36" strokeWidth="4" fill="none" strokeLinecap="round">
      <path d="M44 94 Q85 92 151 94"/>
      {phase>=3&&<path d="M151 94Q225 91 313 94"/>}
      {phase>=1&&<path d="M151 94C199 95 172 196 234 196H313" stroke="#8456ce" strokeDasharray={phase===1?'7 8':undefined}/>}
      {phase===4&&<path d="M313 94H460M313 196C399 196 393 94 460 94"/>}
      {[[44,94],[151,94],[313,196],[313,94],[460,94]].slice(0,Math.max(2,phase+1)).map(([x,y],i)=><g key={x+y}>
        <circle cx={x} cy={y} r="19" fill={i===2?'#c8adff':i===4?'#ffdb66':'#91e2c1'}/>
        <path d={`M${x-8} ${y}l6 6 11 -13`} strokeWidth="3"/>
      </g>)}
    </g>
    <g fill="#202a32" fontFamily="Kalam, Caveat, sans-serif" fontSize="23" textAnchor="middle" fontWeight="700">
      <text x="54" y="53">Start</text><text x="151" y="53">Menu</text>
      {phase>=1&&<text x="290" y="240">cocoa branch</text>}
      {phase>=3&&<text x="313" y="53">New hours</text>}
      {phase===4&&<text x="458" y="53">Merge</text>}
      <text x="77" y="145">main</text>
    </g>
  </svg>
}
