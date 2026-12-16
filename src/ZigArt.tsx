import {hand} from './hand'
/** A bright amber-gold iguana sketching Zig in a notebook with a lightning Z badge. */
export default function ZigArt({hero=false}:{hero?:boolean}) {
  return <svg className={hero?'hero-art zig-art':'zig-art'} viewBox="0 0 640 420" fill="none" stroke="#17232c" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="An amber iguana with a lightning Z badge, a pencil and a notebook says Hello, Zig!">
    <defs>
      <pattern id="zig-hatch" width="6" height="7" patternTransform="rotate(30)" patternUnits="userSpaceOnUse">
        <path d="M2 0v7" stroke="#17232c" strokeWidth="1.4" opacity=".4"/>
      </pattern>
      <path id="zig-glint" d="M0-16Q1-2 13 0Q1 2 0 16Q-1 2-13 0Q-1-2 0-16Z" fill="#ffcf48" strokeWidth="2.5"/>
    </defs>
    {/* Ground sketch lines */}
    <g stroke="var(--ink)" strokeWidth="2.4">
      <path d="M48 364Q314 358 594 365M64 372l74-1m30 8 76-2m198 3 92-2m-46-11 72 1"/>
      <path fill="url(#zig-hatch)" stroke="none" d="M84 364L430 350L562 361L486 374L322 381L168 374Z"/>
    </g>
    {/* Curled iguana tail */}
    <path d="M188 308C104 324 58 272 86 226C106 194 148 202 154 236C158 258 134 268 122 252" fill="#f0a830" strokeWidth="4.6"/>
    <path d="M188 308C108 320 68 274 90 232" stroke="#d48414" strokeWidth="8"/>
    {/* Iguana dorsal crest spikes */}
    <path d="M236 94L250 54L272 84L290 46L310 84L332 54L344 94" fill="#ffd966" strokeWidth="4.2"/>
    {/* Iguana body & head */}
    <path d="M184 236C178 136 218 82 290 82C362 82 402 136 396 236C392 308 352 340 290 340C228 340 188 308 184 236Z" fill="#f0a830" strokeWidth="5"/>
    <path d="M190 238Q214 330 344 324Q388 316 392 234Q394 332 304 338Q202 340 190 238" fill="#d48414" stroke="none"/>
    <path d="M192 246Q212 322 320 330Q360 330 384 306Q360 338 282 338Q202 336 192 246" fill="url(#zig-hatch)" stroke="none"/>
    {/* Cream belly & jaw */}
    <path d="M204 202Q290 226 376 202Q380 264 348 296Q320 326 290 326Q260 326 232 296Q200 264 204 202Z" fill="#fff4cf" stroke="none"/>
    <path d="M248 258h84m-74 20h64" stroke="#e3b868" strokeWidth="2.8"/>
    {/* Left paw holding a lightning Z badge */}
    <path d="M190 228C136 234 118 278 156 298Q182 306 202 272" fill="#f0a830"/>
    <g transform="translate(124 198) rotate(-10)">
      <rect x="-32" y="-32" width="64" height="64" rx="16" fill="#ffdf6b" strokeWidth="3.8"/>
      <path d="M-14-14h28L-14 14h28" stroke="#17232c" strokeWidth="5.2"/>
    </g>
    {/* Right paw holding yellow sketching pencil */}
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
      <path d="M390 226C446 232 466 274 428 296Q402 306 382 270" fill="#f0a830"/>
    </g>
    {/* Iguana eyes */}
    <g className="iguana-eyes">
      {[240, 340].map((x, i) => <g key={x} transform={`translate(${x} 162)`}>
        <ellipse rx="22" ry="24" fill="white" strokeWidth="4"/>
        <ellipse cx={i ? -3 : 3} cy="3" rx="11" ry="14" fill="#17232c" stroke="none"/>
        <circle cx={i ? -6 : 0} cy="-3" r="4.6" fill="white" stroke="none"/>
        <circle cx={i ? 1 : 7} cy="9" r="2.2" fill="white" stroke="none"/>
      </g>)}
    </g>
    {/* Nostrils, big grin & rosy cheeks */}
    <circle cx="276" cy="200" r="3.6" fill="#17232c" stroke="none"/>
    <circle cx="304" cy="200" r="3.6" fill="#17232c" stroke="none"/>
    <path d="M254 222q36 18 72 0" strokeWidth="3.8"/>
    <path d="M204 202l15 4m158-4-15 4" stroke="#ff948e" strokeWidth="9"/>
    {/* Open .zig sketchbook */}
    <g transform="rotate(-2 294 332)">
      <path d="M148 352L194 298H404L452 352Q378 346 300 372Q222 346 148 352Z" fill="#b86d0b"/>
      <path d="M154 345L198 292Q250 282 300 308Q350 282 400 292L444 345Q376 338 300 364Q224 338 154 345Z" fill="#fffefa"/>
      <path d="M300 362V308M212 312h58m-58 13h44m-44 13h50" strokeWidth="3"/>
      <text x="368" y="338" textAnchor="middle" fill="#b86d0b" stroke="none" fontFamily={hand} fontSize="44" fontWeight="750">.zig</text>
    </g>
    {/* Speech bubble */}
    <g className="bubble" transform="rotate(-5 496 86)">
      <path fill="#fffefa" strokeWidth="3.8" d="M396 76C392 34 448 24 516 30C594 38 602 116 524 124Q476 128 448 121L416 144L426 115Q400 104 396 76Z"/>
      <text x="494" y="90" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="39" fontWeight="750">Hello, Zig!</text>
    </g>
    {/* Sparkles & doodles */}
    <use href="#zig-glint" x="80" y="128"/>
    <use href="#zig-glint" x="556" y="216"/>
    <use href="#zig-glint" transform="translate(362 34) scale(.7)"/>
    <path d="M114 54q24-28 50-10t-12 22q-16-6 8-14 34-10 56 6" stroke="var(--ink)" strokeDasharray="5 7" strokeWidth="2.5"/>
    <path d="M524 282l14-4m-6-8 2 16M64 294l12-3m-6-5 1 13" stroke="var(--ink)" strokeWidth="2.8"/>
  </svg>
}
