export function Graph({phase=4}:{phase?:number}) {
  const [tipX,tipY] = [[151,94],[151,94],[313,196],[313,94],[460,94]][phase]
  return <svg viewBox="0 0 520 282" style={{width:"100%"}} role="img" aria-label={['Two commits on main','Cocoa branches from main','A commit on cocoa','Both branches have new work','Cocoa merges into main'][phase]}>
    <rect width="520" height="282" rx="22" fill="#fffdf4"/>
    <g stroke="#222c36" strokeWidth="4" fill="none" strokeLinecap="round">
      <path d="M44 94 Q85 92 151 94"/>
      {phase>=3&&<path className="git-draw" pathLength="1" d="M151 94Q225 91 313 94"/>}
      {phase>=1&&<path className={phase===2 ? "git-draw" : undefined} pathLength={phase===1?undefined:1} d="M151 94C199 95 172 196 234 196H313" stroke="#8456ce" strokeDasharray={phase===1?'7 8':undefined}/>}
      {phase===4&&<>
        <path className="git-draw" pathLength="1" d="M313 94H460"/>
        <path className="git-draw" pathLength="1" d="M313 196C399 196 393 94 460 94" stroke="#8456ce"/>
      </>}
      <circle cx={tipX} cy={tipY} r="27" stroke="#ce592d" strokeWidth="3"/>
      {[[44,94],[151,94],[313,196],[313,94],[460,94]].slice(0,Math.max(2,phase+1)).map(([x,y],i)=><g key={x+y} className={i>=2?"git-node":undefined}>
        <circle cx={x} cy={y} r="19" fill={i===2?'#c8adff':i===4?'#ffdb66':'#91e2c1'}/>
        <path d={`M${x-8} ${y}l6 6 11 -13`} strokeWidth="3"/>
      </g>)}
    </g>
    <g fill="#202a32" fontFamily="Kalam, Caveat, sans-serif" fontSize="23" textAnchor="middle" fontWeight="700">
      {phase===0&&<g transform="rotate(4 370 141)">
        <rect x="269" y="39" width="198" height="204" rx="9" fill="#fff1bd" stroke="#222c36" strokeWidth="2"/>
        <path d="M328 28h80l-4 25h-81z" fill="#abdacc" opacity=".86"/>
        <text x="368" y="100" fontSize="29">Café menu</text>
        <path d="M290 115q72-4 155 0M290 167h155M290 212h155" stroke="#dbb864" strokeWidth="2"/>
        <text x="322" y="153">Tea</text><text x="419" y="153">3</text>
      </g>}
      <text x="54" y="53">Start</text><text x="151" y="53">Menu</text>
      {phase>=1&&<text x="290" y="240">cocoa branch</text>}
      {phase>=3&&<text x="313" y="53">New hours</text>}
      {phase===4&&<text x="458" y="53">Merge</text>}
      <text x="77" y="145">main</text>
      <text x={tipX} y={tipY===196?152:149} fontSize="18" fill="#a33a1b">HEAD</text>
    </g>
  </svg>
}
