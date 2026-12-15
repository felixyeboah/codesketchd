import {hand} from './hand'
/** A wise royal-blue owl wearing spectacles and writing TypeScript in a notebook. */
export default function TsArt({hero=false}:{hero?:boolean}) {
  return <svg className={hero?'hero-art ts-art':'ts-art'} viewBox="0 0 640 420" fill="none" stroke="#17232c" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="A blue owl with spectacles, a pencil and a notebook says Hello, TS!">
    <defs>
      <pattern id="ts-hatch" width="6" height="7" patternTransform="rotate(30)" patternUnits="userSpaceOnUse">
        <path d="M2 0v7" stroke="#17232c" strokeWidth="1.4" opacity=".4"/>
      </pattern>
      <path id="ts-glint" d="M0-16Q1-2 13 0Q1 2 0 16Q-1 2-13 0Q-1-2 0-16Z" fill="#ffcf48" strokeWidth="2.5"/>
    </defs>
    {/* Ground sketch lines */}
    <g stroke="var(--ink)" strokeWidth="2.4">
      <path d="M48 364Q314 358 594 365M64 372l74-1m30 8 76-2m198 3 92-2m-46-11 72 1"/>
      <path fill="url(#ts-hatch)" stroke="none" d="M84 364L430 350L562 361L486 374L322 381L168 374Z"/>
    </g>
    {/* Owl ear tufts */}
    <path d="M206 106L176 58L246 84M374 106L404 58L334 84" fill="#6da8ff" strokeWidth="4.6"/>
    {/* Owl body */}
    <path d="M174 224C166 108 220 72 290 72C360 72 414 108 406 224C402 302 356 340 290 340C224 340 178 302 174 224Z" fill="#6da8ff" strokeWidth="5"/>
    <path d="M180 228Q204 330 344 324Q396 316 402 224Q404 332 306 338Q192 340 180 228" fill="#4b86eb" stroke="none"/>
    <path d="M182 236Q202 322 320 330Q364 330 394 306Q368 338 282 338Q192 336 182 236" fill="url(#ts-hatch)" stroke="none"/>
    {/* Warm cream belly + feather scallops */}
    <path d="M222 236Q290 212 358 236Q358 320 290 324Q222 320 222 236Z" fill="#fff4d4" stroke="none"/>
    <path d="M250 256q12 10 24 0m14 0q12 10 24 0m-44 20q12 10 24 0m14 0q12 10 24 0" stroke="#7c98be" strokeWidth="2.8"/>
    {/* Left wing holding checkmark shield */}
    <path d="M184 206C124 216 106 274 150 298Q178 306 196 266" fill="#5e98f6"/>
    <g transform="translate(116 208) rotate(-10)">
      <path d="M0-38L34-24V4C34 26 18 42 0 48C-18 42-34 26-34 4V-24Z" fill="#72dcb2" strokeWidth="3.8"/>
      <path d="M-14 4l10 11 20-23" stroke="#17232c" strokeWidth="4.5"/>
    </g>
    {/* Right wing holding yellow pencil */}
    <g className="pencil">
      <g transform="translate(466 232) rotate(26)">
        <path d="M-14-122H14V44L0 80L-14 44Z" fill="#ffd254"/>
        <path d="M-13-94H-3V44H-13Z" fill="#f3a235" stroke="none"/>
        <path d="M-14-122V-140Q0-150 14-140V-122Z" fill="#ff927a"/>
        <path d="M-16-124H16V-106H-16Z" fill="#dde5e9"/>
        <path d="M-14 44l9-4 9 4 10-4L0 80Z" fill="#ffddae"/>
        <path d="M-4 68h8L0 80Z" fill="#17232c"/>
        <path d="M-4-98v134m9-134v134" strokeWidth="2"/>
      </g>
      <path d="M396 206C452 216 474 266 432 292Q406 304 388 264" fill="#5e98f6"/>
    </g>
    {/* Owl eyes with round spectacles */}
    <g className="owl-eyes">
      {[240, 340].map((x, i) => <g key={x} transform={`translate(${x} 168)`}>
        <circle r="44" fill="white" strokeWidth="4.6"/>
        <path d="M-38 14Q0 50 38 14Q28 40 0 41Q-28 40-38 14" fill="#e6eefc" stroke="none"/>
        <ellipse cx={i ? -6 : 6} cy="6" rx="15" ry="19" fill="#17232c" stroke="none"/>
        <circle cx={i ? -10 : 2} cy="-1" r="5.5" fill="white" stroke="none"/>
        <circle cx={i ? -1 : 11} cy="13" r="2.2" fill="white" stroke="none"/>
      </g>)}
      {/* Spectacles bridge & side arms */}
      <path d="M284 166q6-5 12 0M196 164l-14-5m202 5 14-5" strokeWidth="4.4"/>
    </g>
    {/* Amber beak */}
    <path d="M274 202L290 228L306 202Q290 194 274 202Z" fill="#ffb84d" strokeWidth="3.8"/>
    {/* Rosy cheeks */}
    <path d="M198 214l14 4m168-4-14 4" stroke="#ff948e" strokeWidth="9"/>
    {/* Open TS sketchbook */}
    <g transform="rotate(-2 294 332)">
      <path d="M148 352L194 298H404L452 352Q378 346 300 372Q222 346 148 352Z" fill="#2f6feb"/>
      <path d="M154 345L198 292Q250 282 300 308Q350 282 400 292L444 345Q376 338 300 364Q224 338 154 345Z" fill="#fffefa"/>
      <path d="M300 362V308M212 312h58m-58 13h44m-44 13h50" strokeWidth="3"/>
      <text x="370" y="338" textAnchor="middle" fill="#1d57c9" stroke="none" fontFamily={hand} fontSize="48" fontWeight="750">.ts</text>
    </g>
    {/* Speech bubble */}
    <g className="bubble" transform="rotate(-5 498 86)">
      <path fill="#fffefa" strokeWidth="3.8" d="M402 76C398 34 452 24 514 30C590 38 596 116 522 124Q476 128 450 121L418 144L428 115Q404 104 402 76Z"/>
      <text x="498" y="91" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="42" fontWeight="750">Hello, TS!</text>
    </g>
    {/* Sparkles & doodles */}
    <use href="#ts-glint" x="80" y="128"/>
    <use href="#ts-glint" x="556" y="216"/>
    <use href="#ts-glint" transform="translate(362 34) scale(.7)"/>
    <path d="M114 54q24-28 50-10t-12 22q-16-6 8-14 34-10 56 6" stroke="var(--ink)" strokeDasharray="5 7" strokeWidth="2.5"/>
    <path d="M524 282l14-4m-6-8 2 16M64 294l12-3m-6-5 1 13" stroke="var(--ink)" strokeWidth="2.8"/>
  </svg>
}
