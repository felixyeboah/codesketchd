import type {Language} from '../course'

const ink = '#202b42', cream = '#fffaf0', sun = '#ffcd48', mint = '#69dbad', red = '#ff785b', sky = '#81caff'

function Eye({x,y,r=15,look=4}:{x:number,y:number,r?:number,look?:number}) {
  return <g transform={`translate(${x} ${y}) scale(${r/15})`}>
    <ellipse rx="15" ry="18" fill="white" strokeWidth="2.4"/>
    <ellipse cx={look} cy="3" rx="8" ry="11" fill={ink} stroke="none"/>
    <circle cx={look-2} r="3" fill="white" stroke="none"/>
  </g>
}

function Gleam({x,y}:{x:number,y:number}) {
  return <path transform={`translate(${x} ${y})`} d="M0-12Q1-2 10 0Q1 2 0 12Q-1 2-10 0Q-1-2 0-12Z" fill={sun} strokeWidth="2"/>
}

function Cog({x,y,r=1}:{x:number,y:number,r?:number}) {
  return <g transform={`translate(${x} ${y}) scale(${r})`}>
    <path d="M-6-26h12l2 8 9-4 7 10-7 6 9 3v11l-9 1 4 9-10 6-5-7-3 10H-8l-1-9-10 4-6-11 8-5-9-4v-11l9-1-3-9 10-5 4 7Z" fill={sun}/>
    <circle r="10" fill={cream}/>
  </g>
}

function Web() {
  return <>
    <path d="M124 152Q38 173 31 109M121 141Q79 159 54 66M136 162Q97 221 62 189Q41 167 65 163M142 154Q222 235 242 155M143 134Q195 130 209 61" strokeWidth="23"/>
    <path d="M124 152Q38 173 31 109M121 141Q79 159 54 66M136 162Q97 221 62 189Q41 167 65 163M142 154Q222 235 242 155M143 134Q195 130 209 61" stroke="#9972ed" strokeWidth="17"/>
    <g transform="rotate(5 261 125)">
      <rect x="190" y="61" width="139" height="125" rx="11" fill={ink}/>
      <rect x="186" y="55" width="139" height="125" rx="11" fill={cream}/>
      <path d="M186 79h139M198 67h1m8 0h1m8 0h1"/>
      <rect x="199" y="90" width="112" height="31" rx="5" strokeDasharray="4 6" strokeWidth="2"/>
      <rect x="199" y="132" width="44" height="36" rx="5" fill={mint}/>
      <path d="M255 138h54m-54 11h42m-42 11h48"/>
    </g>
    <g transform="rotate(-10 249 70)">
      <rect x="197" y="40" width="97" height="39" rx="6" fill={red}/>
      <path d="M231 51l-10 8 10 8m26-16 10 8-10 8m-10-17-7 18"/>
    </g>
    <path d="M89 149C54 111 75 42 129 41C188 38 202 109 166 149Q131 172 89 149" fill="#a688ff"/>
    <path d="M78 114Q105 158 176 126Q153 173 95 151Z" fill="#8058d7" stroke="none"/>
    <path d="M91 76q7-14 24-18" stroke="white" strokeWidth="7"/>
    <Eye x={119} y={97}/><Eye x={154} y={94}/>
    <path d="M101 120l6 1m53-4 6-2" stroke="#ff9dab" strokeWidth="6"/>
    <path d="M132 120q8 10 17-1"/>
    <path d="M100 145Q61 180 37 124M165 140Q185 151 207 81M138 154Q126 207 172 194" strokeWidth="24"/>
    <path d="M100 145Q61 180 37 124M165 140Q185 151 207 81M138 154Q126 207 172 194" stroke="#a688ff" strokeWidth="18"/>
    <g transform="rotate(-19 42 94)">
      <path d="M35 72h14l-4 64q-3 7-6 0Z" fill={sun}/>
      <path d="M35 72Q25 62 43 40Q42 52 50 59Q55 67 49 72Z" fill={sky}/>
      <path d="M35 80h13"/>
    </g>
    <Gleam x={314} y={34}/>
  </>
}

function Duck() {
  return <>
    <path d="M37 168q-21-8-23-42l40 11Q36 65 93 48l-8-16 25 9q33-20 22 1 52 12 39 83 48 60-39 73-79 11-95-30Z" fill={sun}/>
    <path d="M31 150Q73 196 173 163Q167 201 89 197Q49 194 31 150" fill="#f4a838" stroke="none"/>
    <path d="M71 88q2-15 16-23" stroke={cream} strokeWidth="8"/>
    <Eye x={117} y={87} r={17}/><Eye x={154} y={88} r={14}/>
    <path d="M124 112Q140 100 161 108Q196 108 178 126Q143 152 119 124Q114 116 124 112Z" fill="#ff8441"/>
    <path d="M119 117q29 13 63 0" strokeWidth="2"/>
    <path d="M62 146q17 37 60 17l-12-9q20-18-29-19" fill="#ffe485"/>
    <path d="M154 148q30-18 66-7 20 12-9 20l-40 7" fill={sun}/>
    <g transform="rotate(-6 263 132)">
      <rect x="209" y="104" width="110" height="60" rx="21" fill={ink}/>
      <rect x="208" y="95" width="110" height="58" rx="21" fill={red}/>
      <path d="M222 110l10-4" stroke="white" strokeWidth="5"/>
      <path d="M254 110v29l24-15Z" fill={cream}/>
      <path d="M276 137l6 59 14-17 14 20 12-9-15-19 23-4Z" fill="white"/>
    </g>
    <path d="M223 86l-17-16m41 5-3-20m48 21 11-13m20 32 15-5" strokeWidth="4"/>
    <Gleam x={210} y={41}/><Gleam x={272} y={40}/>
    <path d="M37 65q-16 17-10 40m17-22-3 14"/>
  </>
}

function Snake() {
  return <>
    <path d="M99 175C47 106 113 69 63 48C6 26-4 133 48 109Q21 190 99 175" fill="#38af86"/>
    <rect x="159" y="49" width="161" height="122" rx="10" fill={ink}/>
    <rect x="153" y="43" width="161" height="122" rx="10" fill={cream}/>
    {[33,47,35,69].map((h,i)=><rect key={i} x={177+i*31} y={146-h} width="19" height={h} rx="3" fill={[sky,mint,red,sun][i]}/>)}
    <path d="M171 148h131M181 97l36-26 32 11 41-26m-15 1 15-1-4 14" strokeWidth="4"/>
    <path d="M76 173Q64 147 89 115l62-5q-60 60 21 62l-28 23Z" fill={mint}/>
    <path d="M100 164q-2-28 31-43l20-11q-49 57 9 60" fill={sun}/>
    <path d="M55 91C52 30 131 13 161 74C202 89 171 132 115 129Q53 126 55 91Z" fill={mint}/>
    <path d="M60 103q55 23 112-1-8 25-58 25-42-1-54-24" fill="#fff3b5" stroke="none"/>
    <Eye x={104} y={77} r={17}/><Eye x={141} y={77} r={14}/>
    <path d="M74 69l10-11" stroke="white" strokeWidth="7"/>
    <path d="M98 100q19 18 67-1m-10-9h1m9-2h1"/>
    <path d="M49 185Q32 155 95 155C155 155 157 181 226 159Q250 147 243 166C224 211 75 210 49 185Z" fill={mint}/>
    <path d="M60 185q69 14 173-9-46 36-173 9" fill="#2cab82" stroke="none"/>
    <path d="M90 158l-9 18m40-14-8 18m42-11-6 14" stroke="#238266" strokeWidth="8"/>
    <Cog x={285} y={174}/><Cog x={326} y={152} r={.64}/><Gleam x={148} y={28}/>
  </>
}

function Owl() {
  return <>
    <g transform="rotate(8 255 120)">
      <rect x="201" y="44" width="114" height="144" rx="9" fill={cream}/>
      <path d="M220 62h36m9 0h26m-55 17h44m-58 16h68m-71 19h23m-23 17h62m-48 17h51m-54 18h38" strokeWidth="6" stroke="#647eb9"/>
    </g>
    <path d="M60 79L39 27l56 23q26-7 48 0l45-20-15 52q42 115-55 115Q15 200 60 79Z" fill="#669df7"/>
    <path d="M55 127Q26 133 33 178Q66 171 69 140" fill="#4166be"/>
    <ellipse cx="121" cy="152" rx="47" ry="40" fill={cream} stroke="none"/>
    <path d="M92 154q6 8 12 0m8 0q6 8 12 0m-21 14q6 8 12 0" stroke="#78a3eb"/>
    <path d="M85 195q9-17 19 0m22 0q9-17 19 0" stroke={ink} fill={sun}/>
    <Eye x={100} y={101} r={24}/><Eye x={153} y={99} r={23}/>
    <path d="M116 120l22-1-12 19Z" fill={sun}/>
    <path d="M65 64l32 9m46-4 22-11"/>
    <path d="M183 164l38-37" strokeWidth="20"/><path d="M183 164l38-37" stroke={sun} strokeWidth="13"/>
    <path d="M147 148q40-31 49-4 4 17-35 35" fill="#669df7"/>
    <circle cx="237" cy="96" r="43" fill={sky}/>
    <circle cx="237" cy="96" r="35" fill={cream}/>
    <path d="M229 80q-9 0-8 10l-6 6 6 6q-1 10 8 10m16-32q9 0 8 10l6 6-6 6q1 10-8 10" strokeWidth="4"/>
    <path d="M288 128l33 10q0 41-33 58-33-17-33-58Z" fill={mint}/>
    <path d="M273 157l11 10 18-22" strokeWidth="5"/>
    <Gleam x={214} y={28}/>
  </>
}

function Fox() {
  return <>
    <path d="M115 181C45 231 2 162 33 103Q44 136 90 133Z" fill="#9a60dc"/>
    <path d="M32 104q7 21 34 27l-13 9 12 6-25 6 10 13-25 3q-10-35 7-64Z" fill={cream}/>
    <path d="M83 120Q43 198 114 198Q174 201 155 135Z" fill="#9954d5"/>
    <path d="M60 93Q45 62 55 19L98 50Q124 42 147 51L185 27 173 92 185 110Q153 150 114 150Q63 150 46 112Z" fill="#b476eb"/>
    <path d="M64 39l6 33 16-13Zm108 7-18 15 10 11Z" fill="#ffaaa1" stroke="none"/>
    <path d="M53 112q33-31 77 1 35-26 50-3-58 75-127 2" fill={cream} stroke="none"/>
    <Eye x={109} y={92} r={13}/><Eye x={149} y={90} r={12}/>
    <path d="M125 112q10-5 19-1-7 14-19 1" fill={ink}/>
    <path d="M122 123q7 5 12-3 4 7 11 0"/>
    <path d="M200 114l75-31 64 26-76 35Z" fill={mint}/>
    <path d="M200 114v50l63 33v-53Z" fill="#ab76df"/>
    <path d="M263 144l76-35v49l-76 39Z" fill="#8357b9"/>
    <path d="M200 114l63 30 76-35v14l-76 36-63-31Z" fill="#38be84"/>
    <path d="M284 108V37l41 13-41 16" fill={red}/>
    <ellipse cx="243" cy="89" rx="14" ry="20" fill={sun}/>
    <path d="M243 80v17"/>
    <path d="M122 150q17-8 27 0h26q21-13 30 10l7 28q-3 22-28-3h-40q-33 31-33 4Z" fill={cream}/>
    <path d="M132 167h15m-8-8v16" strokeWidth="5"/>
    <circle cx="180" cy="171" r="5" fill={red}/><circle cx="193" cy="162" r="5" fill={sky}/>
    <path d="M85 151q44-4 41 24-10 17-37 0" fill="#b476eb"/>
    <Gleam x={217} y={60}/><Gleam x={314} y={84}/>
  </>
}

function Gophers() {
  return <>
    <path d="M138 115h64V53h48m-48 62h48m-48 0v62h48" strokeWidth="4"/>
    {[53,115,177].map((y,i)=><g key={y} transform={`translate(279 ${y})`}>
      <path d="M-44-7l8 7-8 7"/>
      <circle cx="-26" cy="-17" r="8" fill={sky}/><circle cx="26" cy="-17" r="8" fill={sky}/>
      <rect x="-29" y="-24" width="58" height="49" rx="22" fill="#50c8e5"/>
      <Eye x={-13} y={-7} r={8} look={-3}/><Eye x={8} y={-7} r={8} look={-3}/>
      <path d="M-10 5v12H1V5" fill="white"/><ellipse cx="-5" cy="4" rx="6" ry="4" fill={ink}/>
      <rect x="11" y="1" width="32" height="26" rx="4" fill={[sun,mint,red][i]}/>
      <path d="M23 2v9h8V2" fill={cream} strokeWidth="2"/>
    </g>)}
    <circle cx="47" cy="66" r="18" fill={sky}/><circle cx="146" cy="60" r="18" fill={sky}/>
    <path d="M41 108Q31 43 95 43Q157 41 156 104L164 164Q162 204 99 198Q24 205 35 149Z" fill="#50c8e5"/>
    <path d="M41 119q9 79 116 59-10 22-83 17-52-1-33-76" stroke="none" fill="#289ccb"/>
    <Eye x={86} y={88} r={20}/><Eye x={133} y={86} r={19}/>
    <path d="M102 115v20h22v-20m-11 4v15" fill="white"/>
    <ellipse cx="113" cy="113" rx="18" ry="9" fill="#ffdfac"/>
    <ellipse cx="113" cy="106" rx="10" ry="6" fill={ink}/>
    <path d="M54 150q20 18 41 15" strokeWidth="18"/><path d="M54 150q20 18 41 15" stroke="#50c8e5" strokeWidth="12"/>
    <path d="M91 153l47-15 4 40-49-5Z" fill={sun}/>
    <path d="M140 132l5 52" strokeWidth="8"/>
    <path d="M157 143l12-9m-10 22h20m-21 12 12 7"/>
    <Gleam x={188} y={35}/>
  </>
}

function Rust() {
  return <>
    {[1,-1].map(side=><g key={side} transform={`translate(180 0) scale(${side} 1)`}>
      <path d="M54 136q70-9 64 56l-19-25-40-6M58 158q35 1 27 45l-18-24-42-6M62 117q39 9 47-31l21 3q-2 56-62 55" fill="#ef623c"/>
      <path d="M114 103Q58 82 100 22l13 44 37-25q24 58-36 62Z" fill="#ff8653"/>
      <path d="M91 69q22 39 65 2-11 43-49 26Z" fill="#f46238" stroke="none"/>
    </g>)}
    <path d="M92 123l-9-16 18 2Q125 63 179 71Q242 64 259 108l17-6-9 23q22 52-86 54Q80 180 92 123Z" fill="#ff8751"/>
    <path d="M107 139q76 39 148-3-14 44-100 38Z" fill="#ed5a37" stroke="none"/>
    <Eye x={147} y={75} r={22}/><Eye x={212} y={75} r={22} look={-4}/>
    <path d="M166 101q14 11 28-1"/>
    <path d="M180 112l61 16q-2 60-61 85-59-25-61-85Z" fill={cream}/>
    <path d="M180 122l50 14q-4 46-50 67-45-21-50-67Z" fill={mint}/>
    <rect x="148" y="143" width="64" height="26" rx="5" fill={ink}/>
    {[155,172,189].map(x=><path key={x} d={`M${x} 149h12v12h-12Z`} fill={sun} stroke="none"/>)}
    <path d="M161 168v6m10-6v6m10-6v6m10-6v6m10-6v6"/>
    <Gleam x={179} y={31}/>
  </>
}

function Wolf() {
  return <>
    <path d="M91 124Q47 150 57 194h104l-9-77Z" fill="#597dc3"/>
    <path d="M48 93L51 19l53 28 21-8-4 9 15 4 42-31-7 68 20 24-22 1 7 14-62 31-71-33 12-7-21-5Z" fill="#638ddd"/>
    <path d="M62 37l27 21-21 20ZM165 41l-20 20 13 13Z" fill="#bedffe"/>
    <path d="M52 109q33-23 78 4 26-29 49-5l-17 5 5 12-53 31-59-30 11-7Z" fill={cream} stroke="none"/>
    <Eye x={105} y={93} r={14}/><Eye x={146} y={89} r={13}/>
    <path d="M121 113q10-7 23-2-4 18-23 2" fill={ink}/>
    <path d="M116 128q12 7 17-6m-47-53 19 7m32-4 14-9"/>
    <path d="M61 140l49 21-6 12-51-19-27 22 14-36Z" fill={red}/>
    <path d="M114 178L196 77Q190 49 218 47L207 63 221 73 235 56Q241 84 211 89L135 193Z" fill="#dbe9f3"/>
    <path d="M75 170q49-26 63-4 17 23-48 27" fill="#749feb"/>
    <path d="M197 142v-26h22v19h59v-28h24v37Z" fill="#7e91ab"/>
    <path d="M229 133V94h31v39M225 94h39V77h-39Z" fill={cream}/>
    <path d="M184 131h134v62H184Z" fill="#849bc3"/>
    <path d="M191 194h130m-132-53h124" strokeWidth="6"/>
    <Cog x={223} y={162} r={1.2}/><Cog x={278} y={165} r={.9}/>
    <path d="M251 59l-4-14m16 18 10-20m2 30 18-8"/>
    <Gleam x={311} y={85}/>
  </>
}

function Iguana() {
  return <>
    <path d="M114 187C-23 239-8 92 54 109C96 122 59 167 43 146Q59 174 112 149Z" fill="#ffb841"/>
    <path d="M30 166l-8 9m27 3-6 14m29-12-2 16" stroke="#dc7324" strokeWidth="8"/>
    <path d="M66 149l-15-25 21-2-11-30 24-1-10-32 26 7 1-39 27 20 19-27 14 32" fill={red}/>
    <path d="M79 192Q54 164 81 109Q88 38 148 43Q196 43 198 84Q237 119 185 129L155 133Q137 157 166 189Z" fill="#ffbb42"/>
    <path d="M199 112q-65 6-79-7 18 21 3 48l-13 36h55q-23-38-6-56 45-4 47-21Z" fill="#ffedab" stroke="none"/>
    <Eye x={157} y={84} r={21}/>
    <path d="M115 72q6-10 16-12" stroke={cream} strokeWidth="6"/>
    <path d="M146 110q17 13 58 0m-8-12h1"/>
    <circle cx="108" cy="96" r="6" fill="#ed832c" stroke="none"/>
    <path d="M138 149l138-19 64 52-151 26Z" fill="#39b191"/>
    <path d="M184 178l34-5 19 13 62-12m-127-11 62-9 15 11 36-5" stroke="#ffef9b"/>
    {[0,1,2].map(i=><g key={i} transform={`translate(${205+i*39} ${i===0?84:154-i*6}) rotate(-9)`}>
      <rect width="33" height="30" rx="4" fill={[sky,red,sun][i]}/>
      <path d="M7 30v6m9-6v6m9-6v6M9 9h15"/>
    </g>)}
    <path d="M208 161l31-5 4 25-31 5Z" strokeDasharray="4 5" fill="#268672" strokeWidth="2"/>
    <path d="M222 129v21l-7-7m7 7 7-7" strokeDasharray="4 4"/>
    <path d="M120 149q36 37 81-40 13-17 19 2-29 85-97 69" fill="#ffb941"/>
    <path d="M250 72l11-13m-5 29 21-4"/><Gleam x={229} y={49}/>
  </>
}

export const scenes = {'html-css':Web, javascript:Duck, python:Snake, typescript:Owl, csharp:Fox, go:Gophers, rust:Rust, cpp:Wolf, zig:Iguana}

export default function LanguageScene({language}:{language:Language}) {
  const Scene = scenes[language]
  return <svg viewBox="0 0 360 230" fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <ellipse cx="180" cy="198" rx="142" ry="10" fill={ink} opacity=".11" stroke="none"/>
    <path d="M28 199q120-3 304 0M61 206h42m167-1h33" strokeWidth="1.8"/>
    <Scene/>
  </svg>
}
