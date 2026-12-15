import {hand} from './hand'
/** A crab annotating a notebook with a pencil tucked in its claw. */
export default function Crab({hero=false}:{hero?:boolean}) {
  return <svg className={hero?'hero-art crab':'crab'} viewBox="0 0 640 420" fill="none" stroke="#17232c" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="An orange crab with a pencil, a notebook and a stack of books says Hello, Rust!">
    <defs>
      <pattern id="shading" width="6" height="7" patternTransform="rotate(30)" patternUnits="userSpaceOnUse"><path d="M2 0v7" strokeWidth="1.5" opacity=".45"/></pattern>
      <path id="glint" d="M0-17Q0-3 14 0Q1 1 0 17Q-2 1-14 0Q-1-2 0-17Z" fill="#ffcf46" strokeWidth="2.6"/>
      <g id="leg">
        <path d="M0 0Q-57 -11 -72 21Q-80 39 -77 65Q-54 18 -8 36Z" fill="#ff8548"/>
        <path d="M-73 52Q-60 22 -14 29L-7 19Q-51 14 -73 52" fill="#dd4f2b" stroke="none"/>
        <path d="M-65 13l13 7m-3-13 10 7" strokeWidth="2"/>
      </g>
    </defs>
    <g stroke="var(--ink)" strokeWidth="2.5">
      <path d="M31 355Q306 351 612 356M38 363l69-1m21 9 63-2m-89 6 27 1m291 3 65-1m41-14 62 1m-45 6 18 1"/>
      <path fill="url(#shading)" stroke="none" d="M58 359L410 344L587 353L514 366L368 365L272 382L198 369Z"/>
    </g>
    {/* Legs and arms */}
    <use href="#leg" transform="translate(188 256) rotate(7)"/>
    <use href="#leg" transform="translate(215 279) rotate(-8)"/>
    <use href="#leg" transform="translate(406 250) scale(-1 1)"/>
    <use href="#leg" transform="translate(390 273) scale(-1 1) rotate(-9)"/>
    <path d="M173 261Q104 286 76 219L100 199Q119 248 171 224M404 253Q458 227 477 187L496 207Q478 267 412 278" fill="#eb6231"/>
    <g className="claw">
      <path d="M106 228C17 236 15 147 64 121L83 172L112 126Q154 180 106 228Z" fill="#ff8445"/>
      <path d="M38 161Q35 225 114 213L105 226Q30 228 38 161" fill="#e85729" stroke="none"/>
      <path d="M43 168q3-15 15-28m5 62 8 4m-1-10 12 7m26-59q13 22 8 36" strokeWidth="2.2"/>
      <path d="M25 140l-13-8m28-8-10-19m25 6-1-11" stroke="var(--ink)" strokeWidth="3"/>
    </g>
    {/* Shell */}
    <path d="M152 229L139 209L155 205L148 188L167 190Q190 137 271 132L263 119L292 128L316 114L315 133Q390 139 423 186L441 181L433 201L449 207L435 222Q458 303 356 322Q281 340 205 312Q132 288 152 229Z" fill="#ff8747" strokeWidth="5"/>
    <path d="M154 229Q188 322 352 293Q422 282 434 222Q458 307 333 324Q140 344 154 229" fill="#f46433" stroke="none"/>
    <path d="M157 230Q174 306 320 313Q368 314 411 291Q382 326 288 326Q148 320 157 230" fill="url(#shading)" stroke="none"/>
    <path d="M175 194Q186 168 211 160m-20 92 9 7m-18-14 1 1m14-4 8 6m160-87q19 4 28 17m10 6 4 6" strokeWidth="2"/>
    <g className="crab-eyes">
      {[236,335].map((x,i)=><g key={x} transform={'translate('+x+' '+(i?177:181)+')'}>
        <ellipse rx="49" ry="54" fill="white"/>
        <path d="M-43 14Q0 71 44 13Q35 49 0 51Q-35 49-43 14" fill="#e1f2f4" stroke="none"/>
        <ellipse cx="5" cy="9" rx="17" ry="21" fill="#16232b" stroke="none"/>
        <circle cx="0" cy="2" r="6" fill="#fff" stroke="none"/><circle cx="12" cy="15" r="2.5" fill="#fff" stroke="none"/>
      </g>)}
    </g>
    <path d="M259 249Q291 260 319 245C315 285 265 288 259 249Z" fill="#18232b"/>
    <path d="M272 268Q294 252 309 266Q289 286 272 268" fill="#ff948e" strokeWidth="2.4"/>
    <path d="M220 246l-5 9m15-8-4 9m14-9-3 6m109-10-5 9m15-10-5 9m14-10-4 8" stroke="#ba4224" strokeWidth="3"/>
    {/* Pencil */}
    <g className="pencil">
      <g transform="translate(391 339) rotate(35)">
        <path d="M0 0L-17-41V-282Q-17-293 -6-293H8Q18-293 18-282V-41Z" fill="#ffcd45"/>
        <path d="M-16-254H-5V-41L-16-39" fill="#f39d31" stroke="none"/>
        <path d="M-16-268V-282Q-16-293-5-293H8Q18-293 18-282V-268" fill="#fa897c"/>
        <path d="M-19-271H20V-254H-19Z" fill="#dde5e9"/>
        <path d="M-17-42l12-5 10 5 12-6v7L0 0Z" fill="#ffddae"/>
        <path d="M-4-13h8L0 0Z" fill="#17232c"/>
        <path d="M-6-249v195m13-200v197m-23-207h21" strokeWidth="2"/>
      </g>
      <path d="M473 231C433 219 418 171 452 145L477 182L525 161Q551 210 490 231Z" fill="#ff8747"/>
      <path d="M450 166q-8 26 13 40m52-14-9 8m12-1-7 6" strokeWidth="2.2"/>
    </g>
    {/* Books */}
    <path d="M476 320Q454 337 476 353H588V321Z" fill="#9a9dfa"/>
    <path d="M588 328H483Q473 337 483 346H588Z" fill="#fffef8"/>
    <g transform="rotate(4 529 308)">
      <path d="M471 282H575Q597 300 575 318H471Z" fill="#71d5b1"/>
      <path d="M471 290H565Q577 300 565 310H471Z" fill="#fffef8"/>
      <path d="M481 296l45 1m10 4 26 2" strokeWidth="2"/>
    </g>
    <path d="M136 351L194 300L416 299L471 353Q396 345 305 374Q213 345 136 351Z" fill="#65d3f1"/>
    <path d="M141 345L195 294Q245 285 305 310Q355 282 408 293L465 346Q394 337 305 365Q225 340 141 345Z" fill="white"/>
    <path d="M305 363V311M157 336Q259 329 297 357M316 356Q382 327 450 337M215 307l52 8m-71 1 64 8m-62 2 39 5m112-17 41-9m-47 22 34-5" strokeWidth="2.3"/>
    <path d="M231 339l-10 27 13-4 10 8 6-28Z" fill="#ffce46" strokeWidth="3"/>
    <g className="bubble" transform="rotate(-4 211 61)">
      <path d="M137 94C91 64 124 12 214 12S335 61 289 93Q265 109 250 105L264 128L221 108Q172 111 137 94Z" fill="#fffefa" strokeWidth="3.6"/>
      <text x="211" y="76" transform="rotate(-4 211 76)" fontSize="43" fontFamily={hand} textAnchor="middle" strokeWidth=".5" fontWeight="700" fill="#17232c">Hello, Rust!</text>
    </g>
    <use href="#glint" x="81" y="65"/><use href="#glint" x="437" y="93"/><use href="#glint" x="560" y="245"/>
    <path d="M372 51q14-33 35-14t-11 27q-15 1-6-10t22-3q39 29 80-14m-10-4 14-1-1 16" stroke="var(--ink)" strokeDasharray="6 7" strokeWidth="2.6"/>
    <path d="M328 53l13-5m-18-8 11-10m244 135 14-1m-6-7v14M69 294l12-3m-6-5 1 14" stroke="var(--ink)" strokeWidth="3"/>
  </svg>
}
