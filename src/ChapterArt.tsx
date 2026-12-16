import { useId } from 'react'
import type { Language } from './course'
import {hand} from './hand'

export const paper = ['#e2f6fd', '#fff3d1', '#e1f7ea', '#f0e9ff', '#ffe9df', '#e3f7f5', '#e5eeff', '#ffebf1']
const blue = '#58d5f3', amber = '#ffcc52', coral = '#ff896c', green = '#79db9f', violet = '#bba0ff', white = '#fffefa'
const art = [
  // Launch
  <g>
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
  <g>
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
  <g>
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
  <g transform="rotate(-7 71 50)">
    <path d="M31 31L56 16L111 24L91 40Z" fill="#e2d4ff"/>
    <path d="M91 40L111 24L112 75L93 91Z" fill="#9678e5"/>
    <path d="M31 31L91 40L93 91L33 82Z" fill={violet}/>
    <path d="M10 54L43 57m-8 -9 9 9 -10 7M98 58l31 3m-7 -8 8 8 -9 7"/>
    <path d="M51 22V7L66 9L66 24Z" fill={amber}/>
    <path d="M8 53l-3 0m75 -36 6 -11m1 14 12 -8M43 89h20m-26 5h13m52 -29 -5 8m9 -7 -7 11" strokeWidth="2"/>
    <text x="50" y="71" fontFamily={hand} fontWeight="700" fontSize="26" strokeWidth=".8" fill="#17232c">f(x)</text>
  </g>,
  <g transform="rotate(-8 70 50)">
    <path d="M11 35H128V73H10Z" fill={white}/>
    <path d="M50 35H89L90 74H50Z" fill={coral}/>
    <path d="M53 25h31m-15 -3V7M62 15l7 7 7 -7M20 82h68m-35 6h27"/>
    <path d="M22 48q12 -9 12 0q0 4 -12 15h15M75 46L60 60H80m-8 -8v15m32 -20h13l-10 17"/>
  </g>,
  <g>
    <path d="M22 21L99 12L106 77L29 85Z" fill={green}/>
    <path d="M38 13L112 26L102 94L27 79Z" fill={white}/>
    <path d="M52 31q-6 -1 -6 7l-1 9 -6 2 5 4 -1 9q-2 7 4 9m50 -32q7 1 5 8l-1 9 4 4 -6 2 -1 9q-1 7 -7 6M58 42l29 6M55 55l25 5M54 65l35 6"/>
    <path d="M15 48l-9 -4m11 -7 -7 -9m110 36 11 -2m-12 12 7 5"/>
  </g>,
  <g>
    <path d="M16 71Q0 1 90 17L85 7L110 24L85 33L91 22Q21 16 24 70Z" fill={amber}/>
    <path d="M77 46L124 41L128 83L82 89Z" fill={blue}/>
    <path d="M90 75q15 -17 9 -20q-6 -2 -8 3m-1 18 12 -2m8 -18 1 17m-6 -6 14 -3"/>
    <circle cx="21" cy="78" r="11" fill={coral}/>
  </g>,
  <g>
    <path d="M14 35h34v12q19 -11 17 6q-1 11 -16 6v17H14Z" fill={coral}/>
    <path d="M77 31V46Q91 43 91 55T77 64V81H122V31H106Q114 14 98 14Q86 12 91 31Z" fill={green}/>
    <path d="M56 23l6 10m12 43 -4 9m-2 -67 2 12"/>
  </g>,
  <g>
    <path d="M16 86L61 15Q67 5 74 16L122 85Q125 90 116 91H20Q12 91 16 86Z" fill={amber}/>
    <path d="M61 38l12 -1 -2 28 -7 1Z" fill="#243039"/>
    <circle cx="68" cy="77" r="4" fill="#243039"/>
    <path d="M24 40l13 2m-9 -15 14 10m60 -1 8 -9m-5 17 14 -5M26 81l14 -24"/>
  </g>,
  <g>
    <path d="M16 65L43 13L71 64Z" fill={green}/>
    <circle cx="91" cy="39" r="22" fill={blue}/>
    <path d="M51 48L96 51L94 94L49 90Z" fill={amber}/>
    <path d="M60 60l26 2m-13 -1 -1 22m39 -14 14 4m-17 3 9 10m-98 -10 12 -2"/>
  </g>,
  <g>
    {[0,1,2].map(i=><g key={i} transform={`translate(${(i%2)*24} ${i*30})`}>
      <path d="M16 22h73m-13 -11 14 11 -15 12"/>
      <circle cx="32" cy="22" r="12" fill={[blue,amber,coral][i]}/>
    </g>)}
  </g>,
  <g>
    <path d="M17 18L52 15L67 30L117 26L112 84L18 89Z" fill="#eea555"/>
    <path d="M38 10L105 18L97 72L31 66Z" fill={white}/>
    <path d="M48 25L88 30M46 36L75 39"/>
    <path d="M16 40L126 45L112 88H17Z" fill={amber}/>
    <path d="M56 55l-10 7 10 9m24 -15 12 8 -13 8m-6 -20 -10 25"/>
  </g>,
  <g>
    <path d="M32 9L88 11L111 36L106 94L29 90Z" fill={white}/>
    <path d="M88 11L87 36L111 36Z" fill={blue}/>
    <path d="M46 35H71M46 49H94M44 63H88M45 76H80"/>
    <path d="M12 34l9 5m-1 -19 5 9m93 35 11 -6m-12 14 8 1"/>
  </g>,
  <g>
    <path d="M18 20L109 17L112 86L17 90Z" fill={white}/>
    <path d="M18 20L109 17V36L18 39Z" fill={violet}/>
    <path d="M27 29h1m7 0h1m7 -1h1M28 53l8 6 12 -14m-20 25 8 6 12 -14m8 -10h38m-38 18h23"/>
    <circle cx="102" cy="72" r="20" fill={green}/>
    <path d="M91 73l8 7 13 -17"/>
  </g>,
  <g>
    <circle cx="68" cy="51" r="41" fill={blue}/>
    <ellipse cx="68" cy="51" rx="19" ry="41"/>
    <path d="M29 51h79M36 27Q66 37 100 27M36 75Q66 66 100 75M68 11v78"/>
    <path d="M91 55l32 15 -12 3 10 16 -8 5 -10 -16 -9 9Z" fill={white}/>
  </g>,
  <g>
    <path d="M38 23Q0 10 24 43L59 58M99 22Q133 7 116 41L84 57" fill={amber}/>
    <path d="M38 14H101Q97 61 74 62V77L94 80L95 91H41V80L62 77V62Q39 59 38 14Z" fill={amber}/>
    <path d="M68 23L74 33L84 35L76 42L77 51L67 46L58 51L60 41L53 34L64 32Z" fill={white}/>
    <path d="M42 62l-10 12m1 -16 -16 6m85 1 9 10m-3 -18 12 3"/>
  </g>,
  <g>
    <path fill={white} d="M23 16h70l18 19v55H23Z"/>
    <path d="M92 17v20h18M36 32h39M36 45h25"/>
    {[0,1,2].map(i=><path key={i} fill={[blue,green,amber][i]} d={`M${34+i*31} 58h20v20h-20z`}/>)}
    <path d="M11 68h14m3-4 4 4-4 4m82-4h18l-5-5m5 5-5 5"/>
  </g>,
  <g transform="rotate(-8 70 54)">
    <path d="M58 19V9h23v10M31 21l11 12m57-2 10-10"/>
    <circle cx="70" cy="56" r="40" fill={blue}/><circle cx="70" cy="56" r="32" fill={white}/>
    <path d="M70 30v26l18 8M43 56h4m46 0h4M70 80v3"/>
    <circle cx="70" cy="56" r="4" fill={coral}/>
  </g>,
  <g>
    {[0,1,2].map(i=><g key={i} transform={`translate(${i*38+15} 32)`}>
      <rect width="32" height="40" rx="6" fill={[green,amber,coral][i]}/>
      <path d="M11 13l9 7-9 7"/>
    </g>)}
    <path d="M23 22q44-23 87 0l-5-11m5 11-13 3M108 82q-46 25-80 0l3 12m-3-12 12-1"/>
  </g>,
  <g>
    <path d="M73 60l38 31q12 5 12-10L85 50Z" fill={coral}/>
    <circle cx="57" cy="44" r="36" fill={blue}/><circle cx="57" cy="44" r="29" fill={white}/>
    <path d="M51 33 39 44l11 10m14-21 11 11-11 11M35 79l-8 11m-1-17-13 5"/>
  </g>,
  // CSS palette & brush
  <g>
    <path d="M24 55C22 24 52 13 80 18C109 23 121 44 108 66C100 79 84 68 78 79C71 92 43 93 31 79Q24 70 24 55Z" fill={white}/>
    <circle cx="48" cy="42" r="9" fill={coral}/>
    <circle cx="72" cy="34" r="8" fill={amber}/>
    <circle cx="92" cy="48" r="8" fill={green}/>
    <circle cx="50" cy="67" r="7" fill={violet}/>
    <path d="M84 74L116 24l8 5L92 79Z" fill={amber}/>
    <path d="M84 74l8 5-12 12Z" fill={blue}/>
  </g>,
  // CSS Box Model layers
  <g transform="rotate(-4 70 53)">
    <rect x="13" y="12" width="114" height="82" rx="8" fill={amber} strokeDasharray="6 5"/>
    <rect x="26" y="23" width="88" height="60" rx="6" fill={green}/>
    <rect x="39" y="34" width="62" height="38" rx="4" fill={blue}/>
    <rect x="49" y="43" width="42" height="20" rx="3" fill={white}/>
    <path d="M56 53h28" strokeWidth="2.4"/>
  </g>
]
const rustArt = [0,1,2,3,6,4,5,8,10,9,11,15,19,14,7,16,17]
const webArt = [0,14,11,13,20,9,21,4,16,5,18,17]
const jsArt = [0,1,2,3,4,5,18,12,8,10,14,15]
const tsArt = [0,1,5,9,3,7,19,8,13,10,11,15]
const csArt = [0,1,2,3,4,5,7,8,18,12,10,15]
const cppArt = [0,1,2,3,4,5,7,6,9,18,14,10]
const zigArt = [0,1,2,3,4,5,8,9,6,11,19,15]
export function ChapterArt({index,language}: {index: number, language:Language}) {
  const id = useId()
  return <svg className="chapter-art" viewBox="0 0 140 106" fill="none" stroke="#18232b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <defs>
      <filter id={id} width="120%" height="120%" x="-10%" y="-10%">
        <feTurbulence type="fractalNoise" baseFrequency=".064" numOctaves="3" seed={index} result="texture" />
        <feDisplacementMap in="SourceGraphic" in2="texture" scale="2.3" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </defs>
    <g filter={`url(#${id})`}>{art[language==='cpp' ? cppArt[index] : language==='zig' ? zigArt[index] : language==='csharp' ? csArt[index] : language==='javascript' ? jsArt[index] : language==='typescript' ? tsArt[index] : language==='html-css' ? webArt[index] : language==='python' ? [0,1,2,10,4,5,3,11,12,18,7,17,16,9,19][index] : language==='rust' ? rustArt[index] : index]}</g>
  </svg>
}
