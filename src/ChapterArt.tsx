import type { Language } from './course'
import {hand} from './hand'

export const paper = ['#e2f6fd', '#fff3d1', '#e1f7ea', '#f0e9ff', '#ffe9df', '#e3f7f5', '#e5eeff', '#ffebf1']
const blue = '#58d5f3', amber = '#ffcc52', coral = '#ff896c', green = '#79db9f', violet = '#bba0ff', white = '#fffefa'
const art = {
  // Launch
  launch: <g>
    <path d="M52 70Q28 70 23 98Q44 96 59 80" fill={coral}/>
    <path d="M51 75Q36 80 32 91Q52 84 55 78" fill={amber} strokeWidth="1.5"/>
    <path d="M45 60Q49 34 25 56Q32 34 61 38L85 63Q89 90 67 97Q82 75 57 79Z" fill={coral}/>
    <path d="M42 59L53 54L70 71L62 84L38 64Z" fill="#bed6e2"/>
    <path d="M45 55Q61 13 115 8Q114 57 68 79Q53 72 45 55Z" fill={white}/>
    <path d="M59 72Q94 60 112 24Q106 58 68 77" stroke="none" fill="#bfefff"/>
    <path d="M86 14Q103 8 115 8Q115 24 109 36Q95 30 86 14Z" fill={blue}/>
    <circle cx="80" cy="42" r="13" fill={blue}/>
    <path d="M73 41q1 -5 7 -6" stroke="white" strokeWidth="3"/>
    <path d="M50 71L64 58M28 66l-14 7m54 16 -7 10m-13 -9 -10 9m-5 -39 -5 2" strokeWidth="2.1"/>
    <path d="M22 19q0 9 -8 10q8 1 8 9q2 -8 9 -10Q23 27 22 19ZM111 65q0 10 -8 11q8 1 8 10q2 -9 9 -11Q112 74 111 65Z" fill={amber} strokeWidth="2"/>
  </g>,
  // Named boxes
  boxes: <g>
    <g transform="rotate(-8 48 52)">
      <path d="M21 34L55 19L97 32L65 48Z" fill="#ffe5a4"/>
      <path d="M21 34L65 47L66 88L22 74Z" fill={amber}/>
      <path d="M65 47L97 32L96 72L66 88Z" fill="#f1a93c"/>
      <path d="M34 38L68 24L79 27L45 42L45 56L39 51L34 53Z" fill="#fff9e9" strokeWidth="2"/>
      <path d="M34 62l14 14m-1 -15L34 72M27 62l-1 5m5 -4 -1 6" strokeWidth="2.3"/>
    </g>
    <g transform="rotate(6 96 69)">
      <path d="M66 58L94 46L126 55L99 68Z" fill="#c0f3ff"/>
      <path d="M66 58L99 68L99 98L66 88Z" fill={blue}/>
      <path d="M99 68L126 55L126 84L99 98Z" fill="#20b0d6"/>
      <path d="M76 61L105 49L115 52L86 64L86 75L81 70L76 72Z" fill="white" strokeWidth="2"/>
      <path d="M108 71l-5 7m9 -9 -8 13m2 2 5 -8" strokeWidth="1.4"/>
    </g>
    <path d="M6 48l7 1m-8 -13 9 4m82 -23 5 -10m5 16 13 -9m-7 18 10 -1M16 87l34 5M22 94l14 1"/>
  </g>,
  // Conditional paths
  branch: <g>
    <path d="M43 96Q72 91 97 96" />
    <path d="M65 95L69 9L79 7L76 94Z" fill="#efb879"/>
    <path d="M58 34L56 15L15 14L4 25L17 36Z" fill={amber} transform="translate(19 4) rotate(-5)"/>
    <path d="M57 29L40 30m5 -5 -6 5 7 4"/>
    <path d="M59 41L110 35L125 45L113 59L60 64Z" fill={green}/>
    <path d="M85 51l24 -3m-8 -5 9 5 -7 7"/>
    <path d="M51 92q-6 -9 -17 -10m17 9 -3 -12m42 12 6 -10m1 12q7 -6 14 -5M22 39l-5 6m-2 -12 -7 3M104 20l3 -8m4 13 9 -5M69 91l3 -17" strokeWidth="2.2"/>
    <path d="M64 28h1m2 23h1" strokeWidth="4"/>
  </g>,
  // Function machine
  function: <g transform="rotate(-7 71 50)">
    <path d="M31 31L56 16L111 24L91 40Z" fill="#e2d4ff"/>
    <path d="M91 40L111 24L112 75L93 91Z" fill="#9678e5"/>
    <path d="M31 31L91 40L93 91L33 82Z" fill={violet}/>
    <path d="M10 54L43 57m-8 -9 9 9 -10 7M98 58l31 3m-7 -8 8 8 -9 7"/>
    <path d="M51 22V7L66 9L66 24Z" fill={amber}/>
    <path d="M8 53l-3 0m75 -36 6 -11m1 14 12 -8M43 89h20m-26 5h13m52 -29 -5 8m9 -7 -7 11" strokeWidth="2"/>
    <text x="50" y="71" fontFamily={hand} fontWeight="700" fontSize="26" strokeWidth=".8" fill="#17232c">f(x)</text>
  </g>,
  array: <g transform="rotate(-8 70 50)">
    <path d="M11 35H128V73H10Z" fill={white}/>
    <path d="M50 35H89L90 74H50Z" fill={coral}/>
    <path d="M53 25h31m-15 -3V7M62 15l7 7 7 -7M20 82h68m-35 6h27"/>
    <path d="M22 48q12 -9 12 0q0 4 -12 15h15M75 46L60 60H80m-8 -8v15m32 -20h13l-10 17"/>
  </g>,
  record: <g>
    <path d="M22 21L99 12L106 77L29 85Z" fill={green}/>
    <path d="M38 13L112 26L102 94L27 79Z" fill={white}/>
    <path d="M52 31q-6 -1 -6 7l-1 9 -6 2 5 4 -1 9q-2 7 4 9m50 -32q7 1 5 8l-1 9 4 4 -6 2 -1 9q-1 7 -7 6M58 42l29 6M55 55l25 5M54 65l35 6"/>
    <path d="M15 48l-9 -4m11 -7 -7 -9m110 36 11 -2m-12 12 7 5"/>
  </g>,
  pointer: <g>
    <path d="M16 71Q0 1 90 17L85 7L110 24L85 33L91 22Q21 16 24 70Z" fill={amber}/>
    <path d="M77 46L124 41L128 83L82 89Z" fill={blue}/>
    <path d="M90 75q15 -17 9 -20q-6 -2 -8 3m-1 18 12 -2m8 -18 1 17m-6 -6 14 -3"/>
    <circle cx="21" cy="78" r="11" fill={coral}/>
  </g>,
  interface: <g>
    <path d="M14 35h34v12q19 -11 17 6q-1 11 -16 6v17H14Z" fill={coral}/>
    <path d="M77 31V46Q91 43 91 55T77 64V81H122V31H106Q114 14 98 14Q86 12 91 31Z" fill={green}/>
    <path d="M56 23l6 10m12 43 -4 9m-2 -67 2 12"/>
  </g>,
  error: <g>
    <path d="M16 86L61 15Q67 5 74 16L122 85Q125 90 116 91H20Q12 91 16 86Z" fill={amber}/>
    <path d="M61 38l12 -1 -2 28 -7 1Z" fill="#243039"/>
    <circle cx="68" cy="77" r="4" fill="#243039"/>
    <path d="M24 40l13 2m-9 -15 14 10m60 -1 8 -9m-5 17 14 -5M26 81l14 -24"/>
  </g>,
  generic: <g>
    <path d="M16 65L43 13L71 64Z" fill={green}/>
    <circle cx="91" cy="39" r="22" fill={blue}/>
    <path d="M51 48L96 51L94 94L49 90Z" fill={amber}/>
    <path d="M60 60l26 2m-13 -1 -1 22m39 -14 14 4m-17 3 9 10m-98 -10 12 -2"/>
  </g>,
  parallel: <g>
    {[0,1,2].map(i=><g key={i} transform={`translate(${(i%2)*24} ${i*30})`}>
      <path d="M16 22h73m-13 -11 14 11 -15 12"/>
      <circle cx="32" cy="22" r="12" fill={[blue,amber,coral][i]}/>
    </g>)}
  </g>,
  folder: <g>
    <path d="M17 18L52 15L67 30L117 26L112 84L18 89Z" fill="#eea555"/>
    <path d="M38 10L105 18L97 72L31 66Z" fill={white}/>
    <path d="M48 25L88 30M46 36L75 39"/>
    <path d="M16 40L126 45L112 88H17Z" fill={amber}/>
    <path d="M56 55l-10 7 10 9m24 -15 12 8 -13 8m-6 -20 -10 25"/>
  </g>,
  file: <g>
    <path d="M32 9L88 11L111 36L106 94L29 90Z" fill={white}/>
    <path d="M88 11L87 36L111 36Z" fill={blue}/>
    <path d="M46 35H71M46 49H94M44 63H88M45 76H80"/>
    <path d="M12 34l9 5m-1 -19 5 9m93 35 11 -6m-12 14 8 1"/>
  </g>,
  tests: <g>
    <path d="M18 20L109 17L112 86L17 90Z" fill={white}/>
    <path d="M18 20L109 17V36L18 39Z" fill={violet}/>
    <path d="M27 29h1m7 0h1m7 -1h1M28 53l8 6 12 -14m-20 25 8 6 12 -14m8 -10h38m-38 18h23"/>
    <circle cx="102" cy="72" r="20" fill={green}/>
    <path d="M91 73l8 7 13 -17"/>
  </g>,
  web: <g>
    <circle cx="68" cy="51" r="41" fill={blue}/>
    <ellipse cx="68" cy="51" rx="19" ry="41"/>
    <path d="M29 51h79M36 27Q66 37 100 27M36 75Q66 66 100 75M68 11v78"/>
    <path d="M91 55l32 15 -12 3 10 16 -8 5 -10 -16 -9 9Z" fill={white}/>
  </g>,
  trophy: <g>
    <path d="M38 23Q0 10 24 43L59 58M99 22Q133 7 116 41L84 57" fill={amber}/>
    <path d="M38 14H101Q97 61 74 62V77L94 80L95 91H41V80L62 77V62Q39 59 38 14Z" fill={amber}/>
    <path d="M68 23L74 33L84 35L76 42L77 51L67 46L58 51L60 41L53 34L64 32Z" fill={white}/>
    <path d="M42 62l-10 12m1 -16 -16 6m85 1 9 10m-3 -18 12 3"/>
  </g>,
  stream: <g>
    <path fill={white} d="M23 16h70l18 19v55H23Z"/>
    <path d="M92 17v20h18M36 32h39M36 45h25"/>
    {[0,1,2].map(i=><path key={i} fill={[blue,green,amber][i]} d={`M${34+i*31} 58h20v20h-20z`}/>)}
    <path d="M11 68h14m3-4 4 4-4 4m82-4h18l-5-5m5 5-5 5"/>
  </g>,
  clock: <g transform="rotate(-8 70 54)">
    <path d="M58 19V9h23v10M31 21l11 12m57-2 10-10"/>
    <circle cx="70" cy="56" r="40" fill={blue}/><circle cx="70" cy="56" r="32" fill={white}/>
    <path d="M70 30v26l18 8M43 56h4m46 0h4M70 80v3"/>
    <circle cx="70" cy="56" r="4" fill={coral}/>
  </g>,
  iterate: <g>
    {[0,1,2].map(i=><g key={i} transform={`translate(${i*38+15} 32)`}>
      <rect width="32" height="40" rx="6" fill={[green,amber,coral][i]}/>
      <path d="M11 13l9 7-9 7"/>
    </g>)}
    <path d="M23 22q44-23 87 0l-5-11m5 11-13 3M108 82q-46 25-80 0l3 12m-3-12 12-1"/>
  </g>,
  inspect: <g>
    <path d="M73 60l38 31q12 5 12-10L85 50Z" fill={coral}/>
    <circle cx="57" cy="44" r="36" fill={blue}/><circle cx="57" cy="44" r="29" fill={white}/>
    <path d="M51 33 39 44l11 10m14-21 11 11-11 11M35 79l-8 11m-1-17-13 5"/>
  </g>,
  // CSS palette & brush
  palette: <g>
    <path d="M24 55C22 24 52 13 80 18C109 23 121 44 108 66C100 79 84 68 78 79C71 92 43 93 31 79Q24 70 24 55Z" fill={white}/>
    <circle cx="48" cy="42" r="9" fill={coral}/>
    <circle cx="72" cy="34" r="8" fill={amber}/>
    <circle cx="92" cy="48" r="8" fill={green}/>
    <circle cx="50" cy="67" r="7" fill={violet}/>
    <path d="M84 74L116 24l8 5L92 79Z" fill={amber}/>
    <path d="M84 74l8 5-12 12Z" fill={blue}/>
  </g>,
  // CSS Box Model layers
  boxModel: <g transform="rotate(-4 70 53)">
    <rect x="13" y="12" width="114" height="82" rx="8" fill={amber} strokeDasharray="6 5"/>
    <rect x="26" y="23" width="88" height="60" rx="6" fill={green}/>
    <rect x="39" y="34" width="62" height="38" rx="4" fill={blue}/>
    <rect x="49" y="43" width="42" height="20" rx="3" fill={white}/>
    <path d="M56 53h28" strokeWidth="2.4"/>
  </g>,
  grid: <g transform="rotate(-4 70 53)">
    <rect x="14" y="10" width="112" height="86" rx="9" fill={white}/>
    <path d="M23 19h94v17H23Z" fill={blue}/><path d="M23 43h27v44H23Z" fill={amber}/>
    <path d="M57 43h60v18H57Z" fill={green}/><path d="M57 68h26v19H57zm33 0h27v19H90Z" fill={violet}/>
  </g>,
  flex: <g>
    <rect x="10" y="27" width="120" height="57" rx="7" strokeDasharray="5 5"/>
    <path d="M19 36h18v39H19zm84 0h18v39h-18Z" fill={blue}/>
    <path d="M44 36h52v39H44Z" fill={amber}/><path d="M51 55h38m-31-7-7 7 7 7m24-14 7 7-7 7"/>
  </g>,
  layers: <g>
    {[green,blue,violet].map((color,i)=><path key={color} transform={`translate(0 ${-20*i})`} d="M14 73l56-24 56 24-56 24Z" fill={color}/>)}
    <path d="M53 32l14 6 21-9" stroke={white} strokeWidth="4"/>
  </g>,
  responsive: <g>
    <rect x="10" y="15" width="93" height="66" rx="6" fill={white}/>
    <path d="M10 29h93M19 22h2m6 0h2M48 82l-4 10h27l-4-10"/>
    <path d="M19 38h22v34H19zm29 0h45v34H48Z" fill={blue}/>
    <rect x="83" y="36" width="44" height="59" rx="7" fill={white}/>
    <path d="M91 44h28v12H91zm0 18h28v18H91Z" fill={blue}/><path d="M102 88h6"/>
  </g>,
  list: <g transform="rotate(5 70 53)">
    <rect x="23" y="9" width="94" height="88" rx="7" fill={white}/>
    {[blue,coral,green].map((color,i)=><g key={color} transform={`translate(39 ${30+23*i})`}>
      <circle r="6" fill={color}/><path d="M15-3h47M15 4h32"/>
    </g>)}
  </g>,
  scope: <g>
    <rect x="14" y="13" width="108" height="80" rx="12" fill={violet}/>
    <rect x="31" y="32" width="73" height="48" rx="9" fill={white}/>
    <circle cx="67" cy="56" r="12" fill={amber}/>
    <path d="M22 22h21m-3 19h9M126 18q-38-10-52 23m0-10v11l11-3"/>
  </g>,
  async: <g>
    <path d="M20 13h69v81H20Z" fill={white}/><path d="M28 21h53q0 22-22 31 22 10 22 33H28q0-24 21-33-21-8-21-31Z" fill="#dff5fb"/>
    <path d="M33 32h43Q55 66 33 32ZM30 85q25-29 49 0Z" fill={amber}/>
    <path d="M54 54v10" strokeDasharray="2 4"/>
    <circle cx="100" cy="68" r="24" fill={green}/><path d="M89 68l8 8 15-18" strokeWidth="5"/>
  </g>,
  filter: <g>
    <circle cx="36" cy="18" r="9" fill={blue}/><path d="M61 26l10-18 10 18Z" fill={coral}/><circle cx="103" cy="18" r="9" fill={green}/>
    <path d="M17 33h106L80 65v25l-20 7V65Z" fill={amber}/><path d="M40 42h60"/>
    <circle cx="104" cy="80" r="10" fill={blue}/>
  </g>,
  slice: <g>
    <path d="M10 34h120v41H10Z" fill={white}/><path d="M40 34h60v41H40Z" fill={green}/>
    <path d="M70 34v41M40 25v-9h60v9M40 82v9h60v-9"/>
    {[25,55,85,115].map(x=><circle key={x} cx={x} cy="55" r="6" fill={amber}/>)}
  </g>,
  memory: <g transform="rotate(-6 70 53)">
    <rect x="11" y="20" width="118" height="64" rx="6" fill={green}/>
    {[20,47,74,101].map((x,i)=><g key={x} transform={`translate(${x} 30)`}>
      <rect width="19" height="32" rx="3" fill={i===2?amber:white}/>
      <path d="M3 43v11m6-11v11m6-11v11"/>
    </g>)}
    <path d="M83 7v16l-7-7m7 7 7-7"/>
  </g>,
  bits: <g>
    <rect x="33" y="15" width="74" height="76" rx="9" fill={blue}/>
    {[26,44,62,80].map(n=><path key={n} d={`M19 ${n}h14m74 0h14M${n+17} 6v9m0 76v9`} strokeWidth="4"/>)}
    <rect x="42" y="26" width="56" height="54" rx="4" fill={white}/>
    <path d="M56 38h4v10m20 14h4v10" strokeWidth="4"/>
    <ellipse cx="83" cy="43" rx="6" ry="7" fill={amber}/><ellipse cx="58" cy="67" rx="6" ry="7" fill={amber}/>
  </g>,
  text: <g transform="rotate(-5 70 53)">
    <rect x="17" y="14" width="106" height="75" rx="6" fill={white}/>
    <path d="M26 69h85" stroke={amber} strokeWidth="11"/>
    <path d="M32 71l16-41 16 41M39 55h18M89 70V47q-18-3-18 12t18 6M100 30h12m-6 0v42m-6 0h12" strokeWidth="4"/>
  </g>,
  yield: <g>
    <path d="M12 24h52v56H12Z" fill={blue}/>
    <path d="M21 14h52v56H21Z" fill={white}/>
    <path d="M32 26h28M32 36h21M32 46h25"/>
    <path d="M45 80q20 17 43 0l-12-1m12 1-3 11"/>
    <rect x="89" y="32" width="38" height="42" rx="7" fill={amber}/>
    <path d="M102 47l7-6v23m-7 0h14" strokeWidth="4"/>
  </g>,
  shared: <g>
    <path d="M28 34l26 24m58-24L86 58M43 56l12 3-2-12m44 9-12 3 2-12"/>
    <circle cx="24" cy="23" r="14" fill={blue}/><circle cx="116" cy="23" r="14" fill={violet}/>
    <rect x="47" y="64" width="46" height="31" rx="5" fill={amber}/><path d="M65 64v12h10V64" fill={white}/>
  </g>,
  contract: <g>
    <path d="M24 10h71l16 16v66H24Z" fill={white}/><path d="M95 10v17h16" fill={blue}/>
    <path d="M35 28h39M35 42h55M35 55h29m-29 23q13-25 13-7t18-3"/>
    <path d="M97 47l26 9v12q0 15-26 29-26-14-26-29V56Z" fill={green}/><path d="M85 69l9 9 15-18" strokeWidth="4"/>
  </g>,
}

type Motif = keyof typeof art
// Match stable chapter indices, including Go's capstone at index 15.
const topics: Record<Language, Motif[]> = {
  go:['launch','boxes','branch','function','array','record','pointer','interface','error','generic','parallel','folder','file','tests','web','trophy','stream','clock','iterate','inspect'],
  'html-css':['launch','web','list','tests','palette','text','boxModel','flex','grid','layers','responsive','clock'],
  javascript:['launch','boxes','branch','function','array','filter','record','file','scope','error','async','folder'],
  python:['launch','boxes','branch','iterate','array','record','function','folder','text','slice','interface','yield','file','generic','tests'],
  typescript:['launch','array','record','function','filter','branch','generic','inspect','contract','error','async','layers'],
  csharp:['launch','boxes','branch','function','memory','record','interface','error','filter','stream','async','generic'],
  rust:['launch','boxes','branch','function','pointer','slice','record','error','iterate','generic','folder','trophy','inspect','interface','shared','stream','parallel'],
  cpp:['launch','boxes','branch','function','array','record','contract','pointer','generic','filter','interface','parallel'],
  zig:['launch','boxes','branch','function','slice','record','inspect','error','pointer','memory','generic','bits'],
}

export function ChapterArt({index,language}: {index: number, language:Language}) {
  return <svg className="chapter-art" viewBox="0 0 140 106" fill="none" stroke="#273d43" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <rect x="2" y="2" width="136" height="102" rx="16" fill="#fffdf8" stroke="#d4dcd7" strokeWidth="1"/>
    <g transform="translate(7 5) scale(.9)">{art[topics[language][index]]}</g>
  </svg>
}
