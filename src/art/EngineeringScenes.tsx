const ink='#202b42', paper='#fffaf0', gold='#ffcd48', green='#66dbab', blue='#81caff', coral='#ff805c', violet='#af90fa'

function face(x:number,y:number,s=1,look=2) {
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-12,12].map(a=><g key={a}>
      <ellipse cx={a} rx="9" ry="11" fill="white"/>
      <ellipse cx={a+look} cy="1" rx="5" ry="7" fill={ink} stroke="none"/>
      <circle cx={a+look-1} cy="-1" r="2" fill="white" stroke="none"/>
    </g>)}
    <path d="M-5 12q5 6 11-1"/>
    <path d="M-22 10h3m35 0" stroke="#fa9985" strokeWidth="4"/>
  </g>
}
function star(x:number,y:number) {
  return <path transform={`translate(${x} ${y})`} d="M0-10Q1-1 8 0Q1 1 0 10Q-1 1-8 0Q-1-1 0-10Z" fill={gold} strokeWidth="1.6"/>
}
function label(x:number,y:number,value:string,size=16){
  return <text x={x} y={y} dy=".34em" fontFamily="monospace" fontWeight="bold" textAnchor="middle" fontSize={size} stroke="none" fill={ink}>{value}</text>
}
function box(x:number,y:number,w:number,h:number,c=paper,r=6) {
  return <rect x={x} y={y} width={w} height={h} rx={r} fill={c}/>
}
function check(x:number,y:number){
  return <g transform={`translate(${x} ${y})`}><circle r="14" fill={green}/><path d="M-7 0l5 5 9-11" strokeWidth="3"/></g>
}
function letter(x:number,y:number,c=paper) {
  return <g transform={`translate(${x} ${y})`}>{box(-18,-12,36,24,c,3)}<path d="M-17-10L0 2l17-12"/></g>
}
function file(x:number,y:number,c=paper){
  return <g transform={`translate(${x} ${y})`}><path d="M0 0h40l16 16v57H0Z" fill={c}/><path d="M40 0v16h16" fill={gold}/><path d="M10 19h17M10 31h35M10 43h27m-27 12h32"/></g>
}
function server(x:number,y:number,c:string) {
  return <g transform={`translate(${x} ${y})`}>
    <path d="M0 0l13-12h64v70L64 70V0H0M64 0l13-12" fill={blue}/>
    {box(0,0,64,70,c)}{face(32,23,.94)}
    {box(8,48,48,12,ink)}<path d="M15 54h1m6 0h1m6 0h1" stroke={green}/>
  </g>
}
function Core(){
  return <>
    <path d="M103 75h35V35h32m-32 40v36h32" strokeDasharray="5 5"/>
    {server(158,42,green)}<g transform="translate(34 45) rotate(-7 30 30)">{server(0,0,gold)}</g>
    <path d="M39 86q-27-3-19-31m80 31q22-2 18-26" strokeWidth="5"/>
    {letter(27,40)}<g data-motion="">{letter(139,37,coral)}{letter(135,110,blue)}</g>
    <path d="M44 120v9h-9m52-9v9h10M174 115v14h-8m43-14v14h8" strokeWidth="4"/>
    {star(92,20)}
  </>
}
function Backend(){
  return <>
    {server(30,52,green)}
    <path d="M94 77q34 12 40-13m-99 26q-19 7-15 31" strokeWidth="6"/>
    {box(117,23,96,101,blue,12)}
    {box(125,31,80,85,paper)}
    <path d="M126 56h78M126 88h78M158 56v32"/>
    {label(165,44,'API',17)}{label(142,72,'{}')}{label(181,72,'<>')}
    <path d="M137 102h28" strokeWidth="5"/>{check(198,105)}
      <g data-motion="">
    <path d="M89 96l33-36" strokeWidth="11"/><path d="M89 96l33-36" stroke={gold} strokeWidth="7"/>
      <path d="M117 64q-13-19 8-24l-4 12 10 5 8-9q6 18-15 22Z" fill={paper}/>
      <circle cx="102" cy="82" r="7" fill={green}/>
    </g>
    {star(25,28)}
  </>
}
function Frontend(){
  return <>
    {box(24,25,152,98,ink,10)}{box(20,20,152,98,paper,10)}
    <path d="M20 40h152M32 30h1m7 0h1m7 0h1"/>
    {box(30,50,63,56,violet,10)}{face(62,75)}
    <path d="M104 86h51m-51 10h34"/>
    {box(103,51,57,23,gold)}
    <path d="M93 79q23 3 31-16" strokeWidth="4"/>
    <g transform="rotate(9 184 83)">
      {box(155,44,58,86,blue,9)}{box(161,51,46,70,paper)}
      {box(166,57,36,31,violet)}{face(184,71,.55,-2)}{box(166,94,36,12,gold)}
      <path d="M177 114h14"/>
    </g>
    <g data-motion=""><path d="M122 61l4 43 10-13 10 16 9-6-10-16 15-3Z" fill={coral}/></g>
    {star(198,24)}
  </>
}
function Sql(){
  return <>
    {[0,1].map(i=><g key={i} transform={`translate(${i?145:18} ${i?28:20})`}>
      {box(0,0,77,92)}{box(0,0,77,42,i?blue:green)}{face(39,19,.91,i?-3:3)}
      <path d="M0 67h77M25 42v50M35 55h31M35 79h25"/>
      <circle cx="13" cy="55" r="6" fill={gold}/>
      <path d="M16 92v10h-8m50-10v10h8" strokeWidth="4"/>
    </g>)}
    <path d="M95 58q23-12 26 8m24 5q-17 15-24-5" strokeWidth="5"/>
    <g data-motion=""><g transform="rotate(45 119 72)"><path d="M115 76v39h18v-9h-8v-7h8v-9h-8V76" fill={gold}/><circle cx="120" cy="63" r="15" fill={gold}/><circle cx="120" cy="62" r="6" fill={paper}/></g></g>
    {star(119,26)}
  </>
}
function Postgres(){
  return <>
    <path d="M100 49C4-41 11 128 68 100L111 85" fill="#6399da"/>
    <path d="M71 61C30 19 28 96 65 84" fill="#b5ccfb" stroke="none"/>
    <path d="M62 73Q53 15 108 17Q156 14 152 77C152 123 181 106 181 75L202 72C219 141 140 145 126 111H105v17H74V97Z" fill={blue}/>
    <path d="M76 45q5-11 18-14" stroke="white" strokeWidth="5"/>
    {face(112,64,1.23)}<path d="M111 93q14 23 27 9-17-5-15-14Z" fill={paper}/>
    <path d="M166 32v38c0 11 52 11 52 0V32" fill={gold}/><ellipse cx="192" cy="32" rx="26" ry="9" fill={paper}/>
    <path d="M166 44c0 11 52 11 52 0m-52 13c0 11 52 11 52 0M160 91l8-2m-4 11 7-3"/>
    <g data-motion="">{check(202,112)}</g>
  </>
}
function Sqlite(){
  return <>
    <g transform="rotate(-9 90 75)">
      <path d="M41 17h81l27 27v79H41Z" fill={paper}/><path d="M122 17v27h27" fill={green}/>
      {face(88,58,1.24)}{box(58,85,72,27,gold)}{label(94,98,'.db',21)}
    </g>
    <g data-motion=""><path d="M151 83C141 53 174 22 219 15Q221 47 198 58l-23 3 15 5-34 23" fill={blue}/></g>
    <g data-motion=""><path d="M123 127q44-68 82-98" strokeWidth="3"/></g><path d="M146 126q51-17 66 0" strokeWidth="3"/>
    <path d="M119 80q12 24 36 4" strokeWidth="5"/>
    {star(31,102)}
  </>
}
function Mongo(){
  return <>
    <path d="M56 99Q6 61 37 20Q97 35 73 102M175 103Q154 37 214 33Q233 98 175 103" fill={green}/>
    <path d="M49 46l26 54m124-39-26 42"/>
    <g transform="rotate(-14 110 80)">{file(66,24,violet)}</g>
    <g transform="rotate(12 135 70)">{file(124,18,gold)}</g>
    <path d="M80 78V29h62l16 16v32Z" fill={paper}/>{label(118,54,'{ }',23)}
    <path d="M48 70h146l-16 60H65Z" fill="#42c791"/>
    <g data-motion="">{face(119,95,1.1)}</g><path d="M48 70h146" strokeWidth="6"/>
    {star(185,22)}
  </>
}

function parcel(x:number,y:number,c=gold){
  return <g transform={`translate(${x} ${y})`}>
    <path d="M0 0l39-11 17 10v40L17 50 0 39Z" fill={c}/>
    <path d="M0 0l17 10L56-1M17 10v40"/>
    <path d="M16-5l17 11v13l10-3V3L26-8Z" fill={paper}/>
  </g>
}
function Platform(){
  return <>
    {box(19,93,204,35,blue,17)}
    {[38,70,102,134,166,198].map(x=><circle key={x} cx={x} cy="110" r="9" fill={paper}/>)}
    <g data-motion="">{parcel(151,42)}</g>
    <path d="M50 85L35 48l49-21 40 21" strokeWidth="17"/>
    <path d="M50 85L35 48l49-21 40 21" stroke={coral} strokeWidth="12"/>
    <circle cx="35" cy="48" r="10" fill={gold}/>
    {box(24,73,53,19,coral)}
    {box(67,15,50,39,paper,14)}{face(92,33,.78)}
    <path d="M117 50l-11 18 9 10m14-28 11 18-9 10" strokeWidth="4"/>
    <g data-motion="">{check(188,76)}</g>{star(145,23)}
  </>
}
function Agent(){
  return <>
    <path d="M73 57V22"/><circle cx="73" cy="21" r="7" fill={gold}/>
    {box(17,54,110,31,blue)}{box(32,35,81,63,violet,17)}
    {box(40,45,65,42,ink,15)}
    <path d="M60 58v8m24-8v8m-17 7q5 6 11 0" stroke={green} strokeWidth="4"/>
    <path d="M44 99l-9 27h79l-10-27" fill={blue}/>
    {box(142,36,79,93,paper)}
    <path d="M152 50h32m-32 11h55m-55 39h41m-41 13h53"/>
    {label(182,81,'{ }',22)}
    <path d="M91 110q18 22 49-8" strokeWidth="10"/>
      <g data-motion="">
    <path d="M128 115l45-84 12 7-46 84-14 8Z" fill={gold}/>
      <circle cx="133" cy="108" r="11" fill={violet}/></g>{star(205,20)}
  </>
}
function Verification(){
  return <>
    {parcel(19,80,green)}{check(54,104)}
    {parcel(163,80,coral)}
    <path d="M192 99l16 16m0-16-16 16" strokeWidth="5"/>
    {box(96,50,46,79,blue)}
    <path d="M119 62V20m-20 49H45m94 0h56" strokeWidth="6"/>
    <path d="M119 13l40 13q0 49-40 65-40-16-40-65Z" fill={gold}/>
    {face(118,44,1.08,-2)}
    <path d="M112 105h15m-15 9h15"/>
      <g data-motion="">
    <path d="M155 70l47-36" strokeWidth="13"/><path d="M155 70l47-36" stroke={paper} strokeWidth="9"/>
      <path d="M164 64l31-24" strokeDasharray="6 9" stroke={coral} strokeWidth="10"/>
    </g>
    {star(50,35)}
  </>
}
function Foundations(){
  return <>
    <path d="M77 86Q32 69 62 39q-2-25 29-22 21-13 35 4 25-12 37 11 30 2 23 28 10 26-24 30Z" fill="#ffa9bd"/>
    <path d="M62 39q23-5 19 15m45-33q-11 4-7 16m44-5q-15-1-15 11m38 17q-17-10-21 6"/>
    {face(119,56,1.3)}
    <path d="M52 96l18-16m87-2 21 17m-68 6V86" strokeWidth="4"/>
    <g data-motion="">{['rain','bow','!'].map((t,i)=><g key={t}>{box(21+i*69,97,61,34,[blue,gold,green][i])}{label(52+i*69,114,t,17)}</g>)}</g>
    {star(30,54)}{star(209,36)}
  </>
}
function Retrieval(){
  return <>
    {box(20,38,122,90,coral)}
    {[blue,gold,green].map((c,i)=><g key={c}>{box(27+i*34,25+i*8,32,92-i*8,c)}<path d={`M34 ${39+i*8}h18m-18 58h18`}/></g>)}
    <g transform="rotate(10 167 77)">{file(141,20)}</g>
      <g data-motion="">
    <path d="M168 94l40 32" strokeWidth="17"/><path d="M168 94l40 32" stroke={gold} strokeWidth="11"/>
      <circle cx="140" cy="73" r="44" fill={violet}/><circle cx="140" cy="73" r="36" fill={paper}/>
      {face(138,70,1.2,-3)}</g>{star(212,49)}
  </>
}
function Evaluate(){
  return <>
    <g transform="rotate(6 151 74)">
      {box(108,21,98,107,blue)}{box(114,28,86,94,paper)}
      {box(135,14,44,17,gold)}
      {[49,76,103].map(y=><path key={y} d={`M124 ${y}l6 6 10-13m9 7h37`}/>)}
    </g>
    <path d="M34 111L19 81l19 5Q15 41 65 30Q112 39 90 87l14 11-18 4-3 23H44Z" fill={gold}/>
    <path d="M52 34l-4-13 15 8 10-11 2 16" fill={coral}/>
    {face(64,62)}<path d="M55 79l12 9 14-10Z" fill={coral}/>
    <path d="M76 99q19 11 40-8" strokeWidth="5"/><g data-motion="">{check(113,90)}</g>
    {star(212,22)}
  </>
}
function Linear(){
  return <>
    <g data-motion=""><path d="M77 65V42h86v23"/></g>
    <g data-motion="">{box(87,12,66,43,green,17)}{face(120,31,.98)}</g>
    {[2,5,4,1].map((n,i)=><g key={n}>
      {box(21+i*51,69,45,47,i===1||i===2?gold:paper)}
      {label(43+i*51,92,String(n),24)}
    </g>)}
    <g data-motion=""><path d="M71 57l6 8 6-8m74 0 6 8 6-8" strokeWidth="3"/></g><path d="M74 121v8h92v-8" strokeWidth="3"/>
    {star(43,37)}{star(202,42)}
  </>
}
function Trees(){
  return <>
    <path d="M119 32L67 71 32 113m35-42 30 42m22-81 53 39-31 42m31-42 35 42" strokeWidth="6"/>
    <g data-motion=""><path d="M87 34Q59 5 44 26q9 23 43 8M160 37q17-33 43-19-4 28-43 19" fill={green}/></g>
    {[[67,71,4],[172,71,12],[32,113,2],[97,113,6],[141,113,10],[207,113,14]].map(([x,y,n],i)=><g key={x}><circle cx={x} cy={y} r="17" fill={i<2?blue:paper}/>{label(x,y,String(n))}</g>)}
    {box(87,13,64,41,gold,19)}{face(107,32,.75)}{label(137,34,'8',20)}
  </>
}
function Graphs(){
  return <>
    <path d="M18 49l66-22 75 18 61-17v83l-61 20-75-18-66 18Z" fill={paper}/>
    <path d="M84 28v85m75-68v84" stroke="#b5bad3"/>
    <path d="M46 99l77-8 60-24m-60 24L90 60" strokeDasharray="4 6"/>
    <path d="M46 99l44-39 93 7" stroke={ink} strokeWidth="8"/><path d="M46 99l44-39 93 7" stroke={gold} strokeWidth="4"/>
    {[[46,99],[90,60],[123,91]].map(([x,y])=><circle key={x} cx={x} cy={y} r="10" fill={y===91?blue:green}/>)}
    <g data-motion=""><path d="M183 69Q132 15 183 11Q234 15 183 69Z" fill={coral}/>{face(183,31,.76,-2)}</g>
    {star(118,24)}
  </>
}

function Crypto(){
  return <>
    {letter(40,49)}{letter(198,99,gold)}
    <path d="M35 74q-9 41 32 39m103-73q35-5 30 31" strokeDasharray="5 5"/>
    <path d="M89 69V47a31 31 0 0 1 62 0v22" strokeWidth="16"/>
    <path d="M89 69V47a31 31 0 0 1 62 0v22" stroke={blue} strokeWidth="11"/>
    {box(70,53,99,76,gold,14)}{face(119,79,1.2)}
    {box(86,103,66,19,ink)}<g data-motion=""><path d="M101 112h1m16 0h1m16 0h1" stroke="white" strokeWidth="6"/></g>
    {star(177,20)}
  </>
}
function Auth(){
  return <>
    {box(30,24,156,103,paper,10)}
    <path d="M30 46h156M43 35h1m9 0h1m9 0h1"/>
    <circle cx="76" cy="85" r="31" fill={violet}/>{face(76,82)}
    <path d="M120 63h50m-50 13h34"/>
      <g data-motion="">
    <g transform="rotate(-23 162 100)">
        <path d="M106 95h76v13h-57v12h-9v-12h-10Z" fill={gold}/>
        <circle cx="189" cy="101" r="23" fill={gold}/><circle cx="193" cy="101" r="10" fill={paper}/>
      </g>
    </g>
    {check(185,33)}{star(214,62)}
  </>
}
function Defense(){
  return <>
    {server(153,52,blue)}
    <path d="M19 52l46 18-20-26 34-3m-55 69 49-18" strokeDasharray="6 6"/>
    <g data-motion=""><path d="M37 56l12 12-16 1M37 96l13-13-17-1"/></g>
    <path d="M105 16l51 17q0 75-51 100Q54 108 54 33Z" fill={green}/>
    <path d="M68 42l37-12 36 12" stroke={paper} strokeWidth="5"/>
    {face(104,69,1.27,-3)}
    <path d="M79 48l14 6m24 0 12-6M20 74l13 13m0-13L20 87" strokeWidth="4"/>
    {star(189,23)}
  </>
}
function Networking(){
  return <>
    <circle cx="117" cy="74" r="57" fill={blue}/>
    <path d="M69 48q12-24 43-30l11 17-18 14-21-2-10 13ZM64 94l28 3 15 15-6 16q-26-8-37-34ZM142 24q34 21 31 51l-14-7-9-22-16-7Z" fill={green}/>
    {face(116,69,1.3)}
    <path d="M61 66C-65 148 190 121 215 51Q226 23 165 34" strokeDasharray="5 5"/>
    <g data-motion=""><g transform="rotate(-22 190 79)">{letter(190,79,gold)}</g></g>
    {star(36,39)}{star(191,120)}
  </>
}
function Containers(){
  return <>
    <path d="M27 96h158q5-32 39-38l-8 22 16 9-23 10q-49 44-137 30-33-3-45-33Z" fill={blue}/>
    {face(68,110,.78,-2)}
    <path d="M111 111q17 25 39 1" fill={blue}/><g data-motion=""><path d="M30 81Q5 57 20 55q12 0 10 26m6-7q0-42 14-29 6 7-14 29" fill={blue}/></g>
    {[green,gold,coral].map((c,i)=><g key={c} transform={`translate(${[47,114,82][i]} ${i===2?25:61})`}>
      {box(0,0,64,34,c,4)}<path d="M12 7v20m13-20v20m14-20v20m13-20v20"/>
    </g>)}
    {star(170,32)}
  </>
}
function Ops(){
  return <>
    <path d="M49 97C11 97 12 44 49 44c9-48 82-39 83 4 42-11 46 49 13 49Z" fill={paper}/>
    {face(86,64,1.3)}
    <g data-motion=""><path d="M49 104l-8 17m31-17-9 24m33-24-7 16" stroke="#388aca" strokeWidth="5"/></g>
    {box(112,69,106,55,ink,9)}
    <path d="M120 99h18l9-16 10 28 13-22 8 10h29" stroke={green} strokeWidth="4"/>
    <path d="M107 124h117l-10 9h-97Z" fill={blue}/>
    {star(183,32)}
  </>
}
function Practice(){
  return <>
    <path d="M77 48H40q0 54 57 44m66-44h37q0 54-57 44" strokeWidth="14"/>
    <path d="M77 48H40q0 54 57 44m66-44h37q0 54-57 44" stroke={gold} strokeWidth="9"/>
    <path d="M110 93h20v29h-20Z" fill={coral}/>
    <path d="M68 32h104q-3 73-52 73T68 32Z" fill={gold}/>
    {box(61,24,118,14,gold)}{face(119,64,1.4)}
    {box(77,114,86,19,violet)}
    <path d="M91 123h58"/>
    {check(184,108)}
    <g data-motion=""><path d="M23 82l6 12m22 15 4 9M180 30l11-13m20 60 10 7" stroke={coral} strokeWidth="5"/></g>
    {star(45,23)}{star(214,39)}{star(79,95)}
  </>
}

export const scenes = {
  core:Core, backend:Backend, frontend:Frontend,
  sql:Sql, postgresql:Postgres, sqlite:Sqlite, mongodb:Mongo,
  platform:Platform, agentic:Agent, verification:Verification,
  foundations:Foundations, 'rag-tools':Retrieval, 'agents-evals':Evaluate,
  linear:Linear, 'trees-heaps':Trees, 'graphs-dp':Graphs,
  crypto:Crypto, 'auth-browser':Auth, 'backend-defense':Defense,
  networking:Networking, 'containers-k8s':Containers, 'cloud-ops':Ops, practice:Practice,
}

export default function EngineeringScene({kind}:{kind:keyof typeof scenes}) {
  const Scene=scenes[kind]
  return <svg viewBox="0 0 240 150" fill="none" stroke={ink} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <ellipse cx="120" cy="131" rx="96" ry="7" stroke="none" fill={ink} opacity=".11"/>
    <path d="M21 132q90-2 198 0M39 137h25m106 0h22" strokeWidth="1.3"/>
    <Scene/>
  </svg>
}
