// Reuse the same visual vocabulary whenever an object appears in a later lesson.
const paper='#fffefa', mint='#94ddbf', peach='#ff9969', gold='#ffda71', sky='#98d8f5', lilac='#cbb3ff'
const drawings={
  folder:<>
    <path d="M17 64 14 20Q14 15 20 15L42 14 51 23 99 21Q105 21 105 27L102 68Z" fill={gold}/>
    <path d="M26 45 28 26 89 27 90 53" fill={paper}/>
    <path d="M17 64 23 37Q23 33 30 33L105 32Q111 32 109 38L103 65Q102 69 96 69L23 70Q18 70 17 64Z" fill="#ffca62"/>
    <path d="M48 51 59 51 68 43M59 51 68 59" fill="none"/>
    {[ [47,51],[69,43],[69,59] ].map(([x,y])=><circle key={y} cx={x} cy={y} r="4" fill={paper}/>)}
  </>,
  tray:<>
    <path d="M15 55 31 28 87 27 104 53 99 69 19 68Z" fill={sky}/>
    <path d="M34 57 39 12 86 15 84 58Z" fill={paper}/>
    <path d="M48 25 74 27M47 33 68 35M46 41 64 42"/>
    <path d="M15 54 45 53 50 59 70 59 75 53 104 52 102 69 17 69Z" fill={mint}/>
    <path d="M92 16v20m-7-7 7 8 8-8" strokeWidth="3"/>
  </>,
  commit:<>
    <path d="M13 43Q55 39 108 42" strokeWidth="4"/>
    <circle cx="60" cy="41" r="26" fill={mint}/>
    <path d="M46 41 56 51 75 31" strokeWidth="5"/>
    <path d="M89 23 99 13M93 30 107 27M85 16 89 6"/>
  </>,
  file:<>
    <path d="M30 10 73 11 88 26 85 71 27 68Z" fill={paper}/>
    <path d="M73 11 72 27 88 26Z" fill={gold}/>
    <path d="M40 28h22M39 38l31 1M38 48h18M37 59h23"/>
    <path d="M63 61 66 49 96 16 105 24 74 58Z" fill={peach}/>
    <path d="M66 49 74 58 63 61ZM91 22l8 8" fill={gold}/>
  </>,
  history:<>
    <path d="M41 13 39 67" strokeWidth="4"/>
    {[peach,lilac,mint].map((color,i)=><g key={i} transform={'translate(0 '+(i*22)+')'}>
      <circle cx="40" cy="18" r="8" fill={color}/><path d="M58 15h34M58 21h21"/>
    </g>)}
  </>,
  search:<>
    <path d="M18 16 69 12 74 64 23 68Z" fill={paper}/>
    <path d="M31 29 57 26M32 39 59 36M33 49 52 47"/>
    <path d="M77 50 92 68Q103 73 101 61L82 44" fill={peach}/>
    <circle cx="67" cy="34" r="22" fill={sky}/>
    <path d="M54 29 75 27M55 38 80 36M59 45 69 44"/>
  </>,
  cloud:<>
    <path d="M26 63C3 60 6 31 29 32C31 5 67 5 73 25Q94 18 94 39C116 41 112 64 97 64Z" fill={sky}/>
    <path d="M51 56V32L42 41M51 32 60 41M71 35V56L63 48M71 56 79 48" strokeWidth="3"/>
  </>,
  branch:<>
    <path d="M17 55H103M23 55C51 56 36 22 64 22H95" strokeWidth="4"/>
    {[[20,55],[62,55],[99,55],[62,22],[96,22]].map(([x,y])=><circle key={x} cx={x} cy={y} r="9" fill={y===22?lilac:mint}/>)}
  </>,
  laptop:<>
    <path d="M23 57 26 16Q26 11 32 11L94 13Q99 13 98 19L96 57Z" fill={sky}/>
    <path d="M34 21 90 22 88 49 32 48Z" fill={paper}/>
    <path d="M12 57 107 57Q104 68 95 67L24 67Q14 66 12 57Z" fill={lilac}/>
    <path d="M45 28 52 35 45 41M59 41h14" strokeWidth="3"/>
  </>,
  board:<>
    <path d="M15 15 105 13 103 67 16 69Z" fill={paper}/>
    <path d="M45 16v51M74 15v51M16 26l87-1"/>
    <path d="M21 33h17v19H21Z" fill={peach}/><path d="M51 32h17v12H51Z" fill={gold}/>
    <path d="M81 32h16v19H81Z" fill={mint}/><path d="m84 42 4 4 6-9"/>
  </>,
  tag:<>
    <path d="M18 44 54 11 84 14 88 42 52 73Z" fill={gold}/>
    <circle cx="72" cy="28" r="6" fill={paper}/>
    <path d="M72 28C83 5 116 7 105 23Q97 35 86 32M37 42l17 16M46 34l10 9"/>
  </>,
  box:<>
    <path d="M22 26 60 10 98 24 97 58 59 71 23 58Z" fill={gold}/>
    <path d="M22 26 59 40 98 24 60 10Z" fill="#ffebbd"/>
    <path d="M59 40v31M34 21 72 35 72 48 83 44 83 31 44 17Z" fill={peach}/>
  </>,
  robot:<>
    <path d="M60 26V11"/><circle cx="60" cy="11" r="6" fill={gold}/>
    <rect x="15" y="35" width="90" height="19" rx="7" fill={sky}/>
    <rect x="24" y="23" width="72" height="42" rx="12" fill={lilac}/>
    <path d="M44 37v6M76 37v6" strokeWidth="5"/><path d="M51 51q9 10 18 0"/>
  </>
}
type Icon=keyof typeof drawings
const sets:Record<string,[Icon,Icon,Icon]>={
  'first-commit':['folder','tray','commit'],staging:['file','tray','commit'],ignore:['file','history','search'],
  remotes:['cloud','history','laptop'],branches:['branch','commit','history'],conflicts:['branch','file','commit'],
  rebase:['history','branch','commit'],undo:['tray','history','search'],forks:['cloud','branch','laptop'],
  issues:['file','history','board'],'pull-requests':['branch','search','commit'],stacks:['branch','history','commit'],
  actions:['file','laptop','search'],governance:['file','board','search'],releases:['tag','box','cloud'],
  copilot:['file','robot','search'],worktrees:['tray','folder','laptop'],bisect:['history','search','commit'],
  'large-repos':['folder','box','branch'],capstone:['branch','search','tag']
}
export function Sketch({id,index}:{id:string,index:number}){
  return <svg aria-hidden="true" viewBox="0 0 120 82" fill="none" stroke="#22313b" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4">
    <path d="M18 72Q54 76 101 72M33 77l30 1" opacity=".38" strokeWidth="1.5"/>
    {drawings[sets[id][index]]}
  </svg>
}
