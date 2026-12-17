import {useId} from 'react'
import {hand} from './hand'
/** A clever plum-purple fox sketching modern C# in a notebook with a # badge. */
export default function CSharpArt({hero=false}:{hero?:boolean}) {
  const artId = useId()
  return <svg className={hero?'hero-art cs-art':'cs-art'} viewBox="0 0 640 420" fill="none" stroke="#273d43" strokeWidth="3.15" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="C# field notes: Games, applications &amp; the .NET ecosystem">
    <rect x="14" y="10" width="612" height="398" rx="20" fill="#fffdf8" stroke="#d4dcd7" strokeWidth="1.4"/>
    <path d="M34 48H606M34 376H606" stroke="#e1e5df" strokeWidth="1"/>
    <circle cx="320" cy="217" r="147" fill="#eee6f4" stroke="none"/>
    <text x="36" y="35" fill="#33494e" stroke="none" fontFamily="var(--mono)" fontSize="22" fontWeight="600">C#</text>
    <text x="604" y="34" textAnchor="end" fill="#6d7c7c" stroke="none" fontFamily="var(--mono)" fontSize="15" letterSpacing="2">FIELD NOTES</text>
    <text x="320" y="398" textAnchor="middle" fill="#526669" stroke="none" fontFamily="DM Sans Variable, sans-serif" fontSize="20">Games, applications &amp; the .NET ecosystem</text>
    <g transform="translate(45 32) scale(.86)">
    <defs>
      <pattern id={`${artId}-cs-hatch`} width="6" height="7" patternTransform="rotate(30)" patternUnits="userSpaceOnUse">
        <path d="M2 0v7" stroke="#273d43" strokeWidth="1.4" opacity=".17"/>
      </pattern>

    </defs>
    {/* Ground sketch lines */}
    <g stroke="#273d43" strokeWidth="2.4">
      <path d="M48 364Q314 358 594 365M64 372l74-1m30 8 76-2m198 3 92-2m-46-11 72 1"/>
      <path fill={`url(#${artId}-cs-hatch)`} stroke="none" d="M84 364L430 350L562 361L486 374L322 381L168 374Z"/>
    </g>
    {/* Fluffy curled fox tail behind left side */}
    <path d="M188 310C106 318 68 262 96 218C118 186 164 196 176 238C184 266 170 288 198 292Z" fill="#9f63d6" strokeWidth="3.45"/>
    <path d="M96 218C114 190 150 194 166 222Q138 232 114 252Q90 242 96 218Z" fill="#fff4d4" stroke="none"/>
    <path d="M104 248q22-14 54-22" stroke="#273d43" strokeWidth="2.4"/>
    {/* Fox pointed ears */}
    <path d="M214 118L178 44L260 88M366 118L402 44L320 88" fill="#9f63d6" strokeWidth="3.45"/>
    <path d="M218 106L194 60L248 92M362 106L386 60L332 92" fill="#fff4d4" stroke="none"/>
    {/* Fox body & head */}
    <path d="M184 234C178 134 218 82 290 82C362 82 402 134 396 234C392 308 352 340 290 340C228 340 188 308 184 234Z" fill="#9f63d6" strokeWidth="3.75"/>
    <path d="M190 238Q214 330 344 324Q388 316 392 234Q394 332 304 338Q202 340 190 238" fill="#7d3fb8" stroke="none"/>
    <path d="M192 246Q212 322 320 330Q360 330 384 306Q360 338 282 338Q202 336 192 246" fill={`url(#${artId}-cs-hatch)`} stroke="none"/>
    {/* Cream cheeks & chest fluff */}
    <path d="M196 184Q244 172 290 214Q336 172 384 184Q386 248 352 276Q324 322 290 324Q256 322 228 276Q194 248 196 184Z" fill="#fff4d4" stroke="none"/>
    <path d="M254 268q16 14 36 16q20-2 36-16" stroke="#c89ee8" strokeWidth="2.8"/>
    {/* Left paw holding a mint # badge */}
    <path d="M190 228C136 234 118 278 156 298Q182 306 202 272" fill="#9f63d6"/>
    <g transform="translate(124 198) rotate(-10)">
      <rect x="-32" y="-32" width="64" height="64" rx="16" fill="#72dcb2" strokeWidth="2.85"/>
      <path d="M-8-16l-4 32M12-16l-4 32M-18-6h36M-20 8h36" stroke="#273d43" strokeWidth="3.15"/>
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
      <path d="M390 226C446 232 466 274 428 296Q402 306 382 270" fill="#9f63d6"/>
    </g>
    {/* Fox eyes */}
    <g className="fox-eyes">
      {[244, 336].map((x, i) => <g key={x} transform={`translate(${x} 166)`}>
        <ellipse rx="20" ry="23" fill="white" strokeWidth="3.0"/>
        <ellipse cx={i ? -3 : 3} cy="3" rx="11" ry="14" fill="#17232c" stroke="none"/>
        <circle cx={i ? -6 : 0} cy="-3" r="4.4" fill="white" stroke="none"/>
        <circle cx={i ? 1 : 7} cy="9" r="2" fill="white" stroke="none"/>
      </g>)}
    </g>
    {/* Nose, smile & rosy cheeks */}
    <ellipse cx="290" cy="206" rx="13" ry="9" fill="#17232c" stroke="none"/>
    <path d="M290 215v8m-16-2q16 14 32 0" strokeWidth="2.7"/>
    <path d="M204 202l15 4m158-4-15 4" stroke="#ff948e" strokeWidth="9"/>
    {/* Open .cs sketchbook */}
    <g transform="rotate(-2 294 332)">
      <path d="M148 352L194 298H404L452 352Q378 346 300 372Q222 346 148 352Z" fill="#7c24a8"/>
      <path d="M154 345L198 292Q250 282 300 308Q350 282 400 292L444 345Q376 338 300 364Q224 338 154 345Z" fill="#fffefa"/>
      <path d="M300 362V308M212 312h58m-58 13h44m-44 13h50" strokeWidth="3"/>
      <text x="370" y="338" textAnchor="middle" fill="#7c24a8" stroke="none" fontFamily={hand} fontSize="48" fontWeight="750">.cs</text>
    </g>
    </g>
  </svg>
}
