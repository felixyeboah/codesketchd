import {hand} from './hand'
/** A focused steel-blue wolf sketching modern C++ in a notebook with a ++ badge. */
export default function CppArt({hero=false}:{hero?:boolean}) {
  return <svg className={hero?'hero-art cpp-art':'cpp-art'} viewBox="0 0 640 420" fill="none" stroke="#17232c" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="A steel-blue wolf with a ++ badge, a pencil and a notebook says Hello, C++!">
    <defs>
      <pattern id="cpp-hatch" width="6" height="7" patternTransform="rotate(30)" patternUnits="userSpaceOnUse">
        <path d="M2 0v7" stroke="#17232c" strokeWidth="1.4" opacity=".4"/>
      </pattern>
      <path id="cpp-glint" d="M0-16Q1-2 13 0Q1 2 0 16Q-1 2-13 0Q-1-2 0-16Z" fill="#ffcf48" strokeWidth="2.5"/>
    </defs>
    {/* Ground sketch lines */}
    <g stroke="var(--ink)" strokeWidth="2.4">
      <path d="M48 364Q314 358 594 365M64 372l74-1m30 8 76-2m198 3 92-2m-46-11 72 1"/>
      <path fill="url(#cpp-hatch)" stroke="none" d="M84 364L430 350L562 361L486 374L322 381L168 374Z"/>
    </g>
    {/* Bushy wolf tail */}
    <path d="M188 310C104 316 64 260 94 214C116 182 162 194 176 238C184 266 170 288 198 292Z" fill="#4f83d1" strokeWidth="4.6"/>
    <path d="M94 214C112 186 148 192 164 220Q136 230 112 250Q88 240 94 214Z" fill="#eef4ff" stroke="none"/>
    <path d="M104 248q22-14 54-22" stroke="#17232c" strokeWidth="3.2"/>
    {/* Wolf ears */}
    <path d="M214 118L184 42L262 88M366 118L396 42L318 88" fill="#4f83d1" strokeWidth="4.6"/>
    <path d="M218 106L198 58L250 92M362 106L382 58L330 92" fill="#dce9ff" stroke="none"/>
    {/* Wolf body & head */}
    <path d="M184 234C178 134 218 82 290 82C362 82 402 134 396 234C392 308 352 340 290 340C228 340 188 308 184 234Z" fill="#4f83d1" strokeWidth="5"/>
    <path d="M190 238Q214 330 344 324Q388 316 392 234Q394 332 304 338Q202 340 190 238" fill="#2f62b0" stroke="none"/>
    <path d="M192 246Q212 322 320 330Q360 330 384 306Q360 338 282 338Q202 336 192 246" fill="url(#cpp-hatch)" stroke="none"/>
    {/* Forehead fur tuft */}
    <path d="M268 92l22 24 22-24" stroke="#dce9ff" strokeWidth="5"/>
    {/* Light muzzle & chest */}
    <path d="M198 186Q244 174 290 212Q336 174 382 186Q384 248 352 276Q324 322 290 324Q256 322 228 276Q196 248 198 186Z" fill="#eef4ff" stroke="none"/>
    <path d="M254 268q16 14 36 16q20-2 36-16" stroke="#8fb3e8" strokeWidth="2.8"/>
    {/* Left paw holding a ++ badge */}
    <path d="M190 228C136 234 118 278 156 298Q182 306 202 272" fill="#4f83d1"/>
    <g transform="translate(124 198) rotate(-10)">
      <rect x="-34" y="-32" width="68" height="64" rx="16" fill="#63d6f5" strokeWidth="3.8"/>
      <path d="M-15-10v20M-25 0h20M15-10v20M5 0h20" stroke="#17232c" strokeWidth="4.4"/>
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
      <path d="M390 226C446 232 466 274 428 296Q402 306 382 270" fill="#4f83d1"/>
    </g>
    {/* Wolf eyes */}
    <g className="wolf-eyes">
      {[244, 336].map((x, i) => <g key={x} transform={`translate(${x} 166)`}>
        <ellipse rx="20" ry="23" fill="white" strokeWidth="4"/>
        <ellipse cx={i ? -3 : 3} cy="3" rx="11" ry="14" fill="#17232c" stroke="none"/>
        <circle cx={i ? -6 : 0} cy="-3" r="4.4" fill="white" stroke="none"/>
        <circle cx={i ? 1 : 7} cy="9" r="2" fill="white" stroke="none"/>
      </g>)}
    </g>
    {/* Nose, smile & rosy cheeks */}
    <ellipse cx="290" cy="206" rx="14" ry="9.5" fill="#17232c" stroke="none"/>
    <path d="M290 215v8m-18-2q18 14 36 0" strokeWidth="3.6"/>
    <path d="M204 202l15 4m158-4-15 4" stroke="#ff948e" strokeWidth="9"/>
    {/* Open .cpp sketchbook */}
    <g transform="rotate(-2 294 332)">
      <path d="M148 352L194 298H404L452 352Q378 346 300 372Q222 346 148 352Z" fill="#1d4f9c"/>
      <path d="M154 345L198 292Q250 282 300 308Q350 282 400 292L444 345Q376 338 300 364Q224 338 154 345Z" fill="#fffefa"/>
      <path d="M300 362V308M212 312h58m-58 13h44m-44 13h50" strokeWidth="3"/>
      <text x="366" y="338" textAnchor="middle" fill="#1d4f9c" stroke="none" fontFamily={hand} fontSize="42" fontWeight="750">.cpp</text>
    </g>
    {/* Speech bubble */}
    <g className="bubble" transform="rotate(-5 496 86)">
      <path fill="#fffefa" strokeWidth="3.8" d="M394 76C390 34 446 24 516 30C596 38 604 116 524 124Q476 128 448 121L416 144L426 115Q400 104 394 76Z"/>
      <text x="496" y="90" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="37" fontWeight="750">Hello, C++!</text>
    </g>
    {/* Sparkles & doodles */}
    <use href="#cpp-glint" x="80" y="128"/>
    <use href="#cpp-glint" x="556" y="216"/>
    <use href="#cpp-glint" transform="translate(362 34) scale(.7)"/>
    <path d="M114 54q24-28 50-10t-12 22q-16-6 8-14 34-10 56 6" stroke="var(--ink)" strokeDasharray="5 7" strokeWidth="2.5"/>
    <path d="M524 282l14-4m-6-8 2 16M64 294l12-3m-6-5 1 13" stroke="var(--ink)" strokeWidth="2.8"/>
  </svg>
}
