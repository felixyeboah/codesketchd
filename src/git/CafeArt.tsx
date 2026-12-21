// Keep this drawing self-contained so the static social card also gets the final pose.
export function CafeArt() {
  const ink = '#23313b'
  const fur = '#f48648'
  const cream = '#fff3d9'
  return <svg className="cafe-panda" viewBox="0 0 560 320" role="img" aria-label="A red panda works on the café menu as two Git branches merge">
    <g fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path fill="#ffe3bb" stroke="none" d="M101 275C38 207 100 63 191 29C270-2 333 62 392 68C527 75 546 249 447 282Z"/>
      <path strokeWidth="2" d="M18 280Q250 276 543 281M69 289l63-1m-31 8h34m295-8h75m-113 8 55-1"/>
      <g strokeWidth="1.3" strokeOpacity=".2">
        {Array.from({length:66},(_,i)=><path key={i} d={`M${63+i*6} 281l-8 ${5+Math.sin(i/65*Math.PI)*12}`}/>)}
      </g>
      {/* Ringed tail */}
      <g className="panda-tail">
        <path fill={fur} d="M168 256C90 277 13 225 29 152C37 114 81 114 88 155Q94 204 160 189Z"/>
        <path fill="#983f2c" d="M27 179Q54 152 89 161L99 181Q59 176 37 210ZM58 232Q65 201 108 189L129 193Q92 215 92 249Z"/>
        <path d="M39 154q6-15 20-17" stroke={cream} strokeWidth="5"/>
      </g>
      {/* Apron and shoulders */}
      <path fill="#b45836" d="M108 275Q94 185 162 156L248 163Q302 182 301 274Z"/>
      <path fill="#5cb997" d="M134 195L146 175L172 218L220 219L247 178L267 197L244 276L149 275Z"/>
      <path fill="#ffd364" d="M161 226a5 5 0 1 0 10 0a5 5 0 1 0-10 0"/>
      <g className="panda-head">
        <path d="M113 118Q76 89 100 37Q110 17 162 65M241 67Q280 15 294 34Q318 79 288 121" fill={cream}/>
        <path d="M116 96Q102 82 111 50Q131 58 142 74M257 75Q270 54 284 50Q295 80 277 100" fill="#783f39"/>
        <path fill={fur} d="M103 119Q112 66 180 55L168 46Q188 42 199 53Q201 44 222 42L215 55Q271 57 289 117L298 134L289 133L298 149L288 147C276 227 126 222 104 155L93 159L100 144L91 146Z"/>
        <path fill={cream} stroke="none" d="M105 141Q122 118 140 112Q169 58 193 107Q166 104 164 138Q177 137 186 152Q211 134 234 150Q247 135 252 136Q254 110 225 104Q251 67 275 116L290 139L281 139L288 146Q279 194 210 202Q126 207 106 151L102 152L108 142Z"/>
        <path fill="#98402b" stroke="none" d="M139 130Q169 100 195 132L180 160L156 176Q142 156 139 130M228 126Q259 100 273 133L261 172L244 159Z"/>
        {[167,246].map((x,i)=><g key={x} transform={`translate(${x} ${130-i*4})`}>
          <g className="panda-eye">
            <ellipse rx={i?25:29} ry="31" fill="white" strokeWidth="2.6"/>
            <ellipse cx="7" cy="6" rx="13" ry="17" fill={ink}/>
            <circle cx="3" cy="1" r="5" fill="white" stroke="none"/>
            <circle cx="12" cy="11" r="2" fill="white" stroke="none"/>
          </g>
          <path d="M-13-38Q-6-45 3-42" strokeWidth="3.5"/>
        </g>)}
        <path fill={ink} d="M199 151Q211 145 223 151Q224 157 212 163Q201 159 199 151Z"/>
        <path d="M212 163v4q-9 12-19 1m19-1q10 11 18-1" strokeWidth="2.4"/>
        <path d="M122 159l-3 6m10-5-2 6m146-16-2 6m8-7-1 5" stroke="#f88f87" strokeWidth="4"/>
        <path strokeWidth="1.6" d="M123 135l-18-5m19 11-21 2m174-15 18-5m-12 11 18 2M133 86l9-7m-4 13 7-6"/>
      </g>
      {/* Laptop and typing paw */}
      <path fill="#b7c8cf" d="M164 254L433 254L429 280H182Q160 278 164 254Z"/>
      <path d="M178 264h52m-36-9 9 9m16-9 9 9" strokeWidth="2"/>
      <g className="panda-paw">
        <path fill="#7a4135" d="M135 222Q126 266 206 259Q236 258 219 236Q206 223 176 228L169 213"/>
        <path d="M211 257q3-7-7-13m-6 14q1-7-7-12" strokeWidth="2.2"/>
      </g>
      <path fill="#8599aa" d="M229 263L275 165L481 150Q504 152 493 174L452 270Q449 281 433 280L223 279Z"/>
      <path fill="#dce7ef" d="M224 263L269 165Q273 151 286 152L475 147Q492 147 485 163L443 261Q439 270 428 270L232 270Q220 270 224 263Z"/>
      <path fill="#f6fbff" stroke="none" d="M234 260L277 165Q280 159 287 159L458 154Q316 184 234 260"/>
      <path strokeWidth="2" d="M287 166l31-1m110 95 8-18m1 15 4-9"/>
      <g transform="translate(362 210) skewX(-18) rotate(-2)">
        <rect x="-27" y="-27" width="54" height="54" rx="7" transform="rotate(45)" fill="#f3613c" stroke="white" strokeWidth="4"/>
        <path d="M-19-19L15 15M-7-7V17" stroke="white" strokeWidth="4"/>
        <g fill="white" stroke="none">{[[-7,-7],[15,15],[-7,17]].map(([x,y])=><circle key={y} cx={x} cy={y} r="6"/>)}</g>
      </g>
      {/* Mug */}
      <g className="panda-steam" strokeWidth="2.4" strokeOpacity=".7">
        <path d="M86 207c8-12-14-16-2-29m13 29c10-8-9-14 0-21"/>
      </g>
      <path fill="#ffce55" fillRule="evenodd" d="M64 225Q20 214 34 249Q40 262 69 265ZM62 235Q39 229 45 245Q50 253 68 254Z"/>
      <path d="M57 222L64 270Q65 280 95 279Q123 280 125 269L130 222Z" fill="#ffce55"/>
      <ellipse cx="93.5" cy="222" rx="36.5" ry="6" fill="#874f33"/>
      <path d="M94 265C64 245 90 236 94 246C106 234 120 248 94 265" fill="#fff" stroke="none"/>
      {/* A fork, two independent commits, one merge */}
      <g className="panda-route">
        <path d="M345 95L496 95" strokeWidth="4"/>
        <path className="panda-fork" pathLength="1" d="M345 95C377 95 369 45 399 45H443C474 45 466 95 496 95" stroke="#8044bd" strokeWidth="4"/>
        {[345,420,496].map((x,i)=><circle key={x} cx={x} cy="95" r={i===2?17:10} fill={i===2?'#89dfb4':'#fffef9'}/>)}
        <circle className="panda-commit" cx="420" cy="45" r="12" fill="#caa7ff"/>
        <path className="panda-check" pathLength="1" d="M488 95l6 6 10-13" strokeWidth="4"/>
        <path className="panda-rays" d="M508 65l7-14m4 23 14-9m-10 21 12-1"/>
      </g>
      <path fill="#ffce55" strokeWidth="2" d="M57 63Q60 83 73 83Q60 86 57 102Q54 85 41 83Q55 80 57 63ZM509 194Q511 207 521 209Q510 211 509 225Q507 212 497 209Q507 207 509 194Z"/>
    </g>
  </svg>
}
