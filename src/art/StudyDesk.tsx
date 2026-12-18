// Props use the mascots' local 640 × 420 drawing space.
export function StudyEyes() {
  return <g className="study-eyes">
    {[247,334].map((x,i)=><g key={x} transform={`translate(${x} ${i?157:161})`}>
      <ellipse rx="43" ry="46" fill="white"/>
      <path d="M-39 10Q0 63 39 10Q34 42 0 44Q-33 42-39 10" fill="#e2edf3" stroke="none"/>
      <g className="study-gaze">
        <ellipse cx="6" cy="8" rx="15" ry="19" stroke="none" fill="#17232c"/>
        <circle cx="1" cy="1" r="5.6" fill="white" stroke="none"/>
        <circle cx="12" cy="14" r="2.6" fill="white" stroke="none"/>
      </g>
    </g>)}
  </g>
}

export function GameDesk(){
  return <>
    <path d="M168 311Q230 251 276 290T389 271L403 351H166Z" fill="#7946af"/>
    <g transform="rotate(4 465 225)">
      <rect x="384" y="112" width="192" height="154" rx="15" fill="#495e78"/>
      <rect x="381" y="105" width="192" height="154" rx="15" fill="#fffdf7"/>
      <rect x="392" y="118" width="170" height="114" rx="6" fill="#a2def8"/>
      <path d="M394 219h43v-14h45v-13h78v38H394Z" fill="#6ecf93"/>
      <path d="M539 190v-60l-36 12 36 11" fill="#ff8671"/>
      <g className="game-jump">
        <path d="M447 203v-22h20v22Z" fill="#ffce4a"/><path d="M457 188v5m6-5v5"/>
      </g>
      <path d="M471 258v23h-24l-12 13h92l-11-13h-23v-23" fill="#acbdd0"/>
      <circle cx="478" cy="245" r="4" fill="#68d3a0"/>
    </g>
    <path d="M233 281q21-24 53-7h35q32-16 52 8l21 63q0 32-27 18l-27-25h-68l-30 25q-30 10-27-19Z" fill="#faf8ff"/>
    <path d="M244 306h31m-16-16v32" strokeWidth="10"/>
    <circle className="game-key" cx="354" cy="296" r="9" fill="#ff8467"/>
    <circle cx="335" cy="314" r="8" fill="#ffd254"/>
    <path d="M191 235q-48 56 26 104 38 7 28-26l-30-35M389 228q55 57 1 104-34 14-28-18l15-36" fill="#9f63d6"/>
    <path d="M228 319l-3 13m10-6-1 9m144-21 4 12m-12-7 3 10" strokeWidth="2"/>
  </>
}

export function Gear({x,y,small=false}:{x:number,y:number,small?:boolean}){
  return <g transform={`translate(${x} ${y}) scale(${small ? .72 : 1})`}>
    <g className={small?'gear-reverse':'gear-turn'}>
      <path d="M-10-49h20l2 12 7 3 12-7 13 16-9 10 3 8 12 2v18l-14 2-3 7 7 10-15 12-9-8-8 3-2 12h-18l-3-14-7-3-12 7-12-15 9-10-3-8-12-2v-19l14-2 3-7-7-11 15-12 9 9 7-3Z" fill={small?'#9bcfee':'#ffd254'}/>
      <circle r="28" fill={small?'#67aadd':'#f5ac37'}/>
      <circle r="15" fill="#fffdf8"/>
      <path d="M-18-11q5-10 15-10" stroke="white" strokeWidth="3"/>
    </g>
  </g>
}

export function Circuit(){
  return <>
    <path d="M161 300l266-11 98 67-301 17Z" fill="#309975"/>
    <path d="M161 300v12l63 72 301-18v-10l-301 17Z" fill="#146d59"/>
    <path d="M202 310l53 42 153-9m-167-35 38 28 131-7 39 22m-29-49 27 17h14" stroke="#f7dc89" strokeWidth="3"/>
    {[0,1,2].map(n=><g key={n} transform={`translate(${260+n*53} 304) skewX(39) rotate(-3)`}>
      <path d="M5-5v30m9-30v30m9-30v30" stroke="#fff5c8" strokeWidth="4"/>
      <rect width="29" height="19" rx="3" fill="#354454"/>
    </g>)}
    {[0,1,2].map(n=><circle key={n} className="board-light" style={{animationDelay:n*.25+'s'}} cx={276+n*26} cy={359-n} r="6" fill="#fbff7a"/>)}
    <path d="M102 342l42-28 53 30-42 23Z" fill="#384755"/>
    <path d="M131 331l27 17m-17-22 27 17" stroke="#bedfeb"/>
  </>
}

export function Laptop(){
  return <>
    <path d="M192 345l139-34 227 19-30 34H198Z" fill="#c1d0d8"/>
    <path d="M308 343l37-134q3-12 19-12l202-10q18 0 13 17l-38 139q-5 17-18 17H304Z" fill="#9eafbf"/>
    <path d="M304 345l36-134q3-12 17-12l202-10q17 0 11 17l-39 139Z" fill="#e3eaf3"/>
    <path d="M311 333l34-120q2-8 14-8l165-9Z" fill="#f8fafc" stroke="none"/>
    <path d="M197 344h334l-4 14-306 2q-22 0-24-16Z" fill="#a3b3c0"/>
    <g transform="translate(438 269) skewX(-14)">
      <rect x="-33" y="-33" width="66" height="66" rx="9" stroke="white" strokeWidth="5" fill="#3476c7"/>
      <path d="M-23-6h22m-11 0v27M23-5q-19-8-18 5c1 7 21 3 18 15q-1 9-19 4" stroke="white" strokeWidth="5"/>
    </g>
    <path className="study-type" d="M202 259q24 37 60 41 41 3 36 29-7 16-51 9-54-9-72-52" fill="#6da8ff"/>
    <path d="M267 323l9 12m2-15 9 12M485 336l9-14m-1 14 10-16" strokeWidth="2"/>
  </>
}

export function Paints(){
  return <g transform="translate(470 273)">
    <path d="M3 12l10 72q31 11 63-1l8-71" fill="#85d8eb"/>
    <ellipse cx="43" cy="12" rx="41" ry="10" fill="#e3faff"/>
    <path d="M27 11L8-54l10-3 18 68m14 0 19-81 11 4-20 77" fill="#edb265"/>
    <path d="M8-54Q-4-56 3-87q24 22 15 30M69-70q-8-20 25-37-1 36-14 41" fill="#ff8473"/>
    <path d="M4 17q7 25 22 9t23 12q10 21 19-14l14-7" fill="#a68cf1"/>
    <path d="M25 56l6 19m2-16 5 13" stroke="#fff"/>
  </g>
}
