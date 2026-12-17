import {useId} from 'react'
import {hand} from './hand'
/** A wise royal-blue owl wearing spectacles and writing TypeScript in a notebook. */
export default function TsArt({hero=false}:{hero?:boolean}) {
  const artId = useId()
  return <svg className={hero?'hero-art ts-art':'ts-art'} viewBox="0 0 640 420" fill="none" stroke="#273d43" strokeWidth="3.15" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="TypeScript field notes: Types that make your ideas explicit">
    <rect x="14" y="10" width="612" height="398" rx="20" fill="#fffdf8" stroke="#d4dcd7" strokeWidth="1.4"/>
    <path d="M34 48H606M34 376H606" stroke="#e1e5df" strokeWidth="1"/>
    <circle cx="320" cy="217" r="147" fill="#e5edf7" stroke="none"/>
    <text x="36" y="35" fill="#33494e" stroke="none" fontFamily="var(--mono)" fontSize="22" fontWeight="600">TypeScript</text>
    <text x="604" y="34" textAnchor="end" fill="#6d7c7c" stroke="none" fontFamily="var(--mono)" fontSize="15" letterSpacing="2">FIELD NOTES</text>
    <text x="320" y="398" textAnchor="middle" fill="#526669" stroke="none" fontFamily="DM Sans Variable, sans-serif" fontSize="20">Types that make your ideas explicit</text>
    <g transform="translate(45 32) scale(.86)">
    <defs>
      <pattern id={`${artId}-ts-hatch`} width="6" height="7" patternTransform="rotate(30)" patternUnits="userSpaceOnUse">
        <path d="M2 0v7" stroke="#273d43" strokeWidth="1.4" opacity=".17"/>
      </pattern>

    </defs>
    {/* Ground sketch lines */}
    <g stroke="#273d43" strokeWidth="2.4">
      <path d="M48 364Q314 358 594 365M64 372l74-1m30 8 76-2m198 3 92-2m-46-11 72 1"/>
      <path fill={`url(#${artId}-ts-hatch)`} stroke="none" d="M84 364L430 350L562 361L486 374L322 381L168 374Z"/>
    </g>
    {/* Owl ear tufts */}
    <path d="M206 106L176 58L246 84M374 106L404 58L334 84" fill="#6da8ff" strokeWidth="3.45"/>
    {/* Owl body */}
    <path d="M174 224C166 108 220 72 290 72C360 72 414 108 406 224C402 302 356 340 290 340C224 340 178 302 174 224Z" fill="#6da8ff" strokeWidth="3.75"/>
    <path d="M180 228Q204 330 344 324Q396 316 402 224Q404 332 306 338Q192 340 180 228" fill="#4b86eb" stroke="none"/>
    <path d="M182 236Q202 322 320 330Q364 330 394 306Q368 338 282 338Q192 336 182 236" fill={`url(#${artId}-ts-hatch)`} stroke="none"/>
    {/* Warm cream belly + feather scallops */}
    <path d="M222 236Q290 212 358 236Q358 320 290 324Q222 320 222 236Z" fill="#fff4d4" stroke="none"/>
    <path d="M250 256q12 10 24 0m14 0q12 10 24 0m-44 20q12 10 24 0m14 0q12 10 24 0" stroke="#7c98be" strokeWidth="2.8"/>
    {/* Left wing holding checkmark shield */}
    <path d="M184 206C124 216 106 274 150 298Q178 306 196 266" fill="#5e98f6"/>
    <g transform="translate(116 208) rotate(-10)">
      <path d="M0-38L34-24V4C34 26 18 42 0 48C-18 42-34 26-34 4V-24Z" fill="#72dcb2" strokeWidth="2.85"/>
      <path d="M-14 4l10 11 20-23" stroke="#273d43" strokeWidth="3.38"/>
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
        <circle r="44" fill="white" strokeWidth="3.45"/>
        <path d="M-38 14Q0 50 38 14Q28 40 0 41Q-28 40-38 14" fill="#e6eefc" stroke="none"/>
        <ellipse cx={i ? -6 : 6} cy="6" rx="15" ry="19" fill="#17232c" stroke="none"/>
        <circle cx={i ? -10 : 2} cy="-1" r="5.5" fill="white" stroke="none"/>
        <circle cx={i ? -1 : 11} cy="13" r="2.2" fill="white" stroke="none"/>
      </g>)}
      {/* Spectacles bridge & side arms */}
      <path d="M284 166q6-5 12 0M196 164l-14-5m202 5 14-5" strokeWidth="3.3"/>
    </g>
    {/* Amber beak */}
    <path d="M274 202L290 228L306 202Q290 194 274 202Z" fill="#ffb84d" strokeWidth="2.85"/>
    {/* Rosy cheeks */}
    <path d="M198 214l14 4m168-4-14 4" stroke="#ff948e" strokeWidth="9"/>
    {/* Open TS sketchbook */}
    <g transform="rotate(-2 294 332)">
      <path d="M148 352L194 298H404L452 352Q378 346 300 372Q222 346 148 352Z" fill="#2f6feb"/>
      <path d="M154 345L198 292Q250 282 300 308Q350 282 400 292L444 345Q376 338 300 364Q224 338 154 345Z" fill="#fffefa"/>
      <path d="M300 362V308M212 312h58m-58 13h44m-44 13h50" strokeWidth="3"/>
      <text x="370" y="338" textAnchor="middle" fill="#1d57c9" stroke="none" fontFamily={hand} fontSize="48" fontWeight="750">.ts</text>
    </g>
    </g>
  </svg>
}
