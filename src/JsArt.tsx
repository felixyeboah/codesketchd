import {useId} from 'react'
import {hand} from './hand'
/** A cheerful golden rubber duck sketching JavaScript in an open notebook. */
export default function JsArt({hero=false}:{hero?:boolean}) {
  const artId = useId()
  return <svg className={hero?'hero-art js-art':'js-art'} viewBox="0 0 640 420" fill="none" stroke="#273d43" strokeWidth="3.15" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="JavaScript field notes: Events, interactions &amp; everyday logic">
    <rect x="14" y="10" width="612" height="398" rx="20" fill="#fffdf8" stroke="#d4dcd7" strokeWidth="1.4"/>
    <path d="M34 48H606M34 376H606" stroke="#e1e5df" strokeWidth="1"/>
    <circle cx="320" cy="217" r="147" fill="#f8eed1" stroke="none"/>
    <text x="36" y="35" fill="#33494e" stroke="none" fontFamily="var(--mono)" fontSize="22" fontWeight="600">JavaScript</text>
    <text x="604" y="34" textAnchor="end" fill="#6d7c7c" stroke="none" fontFamily="var(--mono)" fontSize="15" letterSpacing="2">FIELD NOTES</text>
    <text x="320" y="398" textAnchor="middle" fill="#526669" stroke="none" fontFamily="DM Sans Variable, sans-serif" fontSize="20">Events, interactions &amp; everyday logic</text>
    <g transform="translate(45 32) scale(.86)">
    <defs>
      <pattern id={`${artId}-js-hatch`} width="6" height="7" patternTransform="rotate(30)" patternUnits="userSpaceOnUse">
        <path d="M2 0v7" stroke="#273d43" strokeWidth="1.4" opacity=".17"/>
      </pattern>

    </defs>
    {/* Ground sketch lines */}
    <g stroke="#273d43" strokeWidth="2.4">
      <path d="M48 364Q314 358 594 365M64 372l74-1m30 8 76-2m198 3 92-2m-46-11 72 1"/>
      <path fill={`url(#${artId}-js-hatch)`} stroke="none" d="M84 364L430 350L562 361L486 374L322 381L168 374Z"/>
    </g>
    {/* Cute tail feathers on right */}
    <path d="M402 256C456 244 486 208 468 186Q444 210 418 206Q446 176 426 164Q396 184 384 218Z" fill="#ffd24c"/>
    {/* Duck body & head */}
    <g className="duck-bob">
      {/* Head feather tuft */}
      <path d="M248 64Q254 34 276 52Q284 28 302 56Q316 42 320 64" fill="#ffd24c" strokeWidth="3.3"/>
      {/* Main body + head */}
      <path d="M166 254C162 204 182 178 192 162C176 92 224 56 286 56C352 56 398 98 384 168C406 196 420 226 416 266C410 318 358 342 288 342C216 342 170 314 166 254Z" fill="#ffd24c" strokeWidth="3.75"/>
      {/* Warm golden belly shadow */}
      <path d="M174 260Q206 332 346 324Q398 316 410 258Q412 332 308 340Q188 342 174 260" fill="#f0a824" stroke="none"/>
      <path d="M178 266Q204 326 322 332Q366 332 396 310Q368 340 282 340Q190 338 178 266" fill={`url(#${artId}-js-hatch)`} stroke="none"/>
      {/* Left wing holding pencil */}
      <g className="pencil">
        <g transform="translate(132 232) rotate(-24)">
          <path d="M-14-116H14V44L0 80L-14 44Z" fill="#58d5f3"/>
          <path d="M-13-88H-3V44H-13Z" fill="#23b3d6" stroke="none"/>
          <path d="M-14-116V-134Q0-144 14-134V-116Z" fill="#ff927a"/>
          <path d="M-16-118H16V-100H-16Z" fill="#dde5e9"/>
          <path d="M-14 44l9-4 9 4 10-4L0 80Z" fill="#ffddae"/>
          <path d="M-4 68h8L0 80Z" fill="#17232c"/>
          <path d="M-4-92v128m9-128v128" strokeWidth="2"/>
        </g>
        <path d="M196 226C142 224 114 252 134 282Q156 300 206 266" fill="#ffd24c"/>
      </g>
      {/* Right folded wing */}
      <path d="M366 226C416 228 430 274 388 296Q358 308 342 276" fill="#f7be38"/>
      {/* Eyes */}
      <g className="duck-eyes">
        {[240, 332].map((x, i) => <g key={x} transform={`translate(${x} 148)`}>
          <ellipse rx="38" ry="46" fill="white"/>
          <path d="M-32 14Q0 54 32 14Q24 42 0 43Q-24 42-32 14" fill="#eef3f7" stroke="none"/>
          <ellipse cx={i ? -5 : 5} cy="7" rx="14" ry="18" fill="#17232c" stroke="none"/>
          <circle cx={i ? -9 : 1} cy="0" r="5" fill="white" stroke="none"/>
          <circle cx={i ? 0 : 10} cy="13" r="2.2" fill="white" stroke="none"/>
        </g>)}
      </g>
      {/* Orange duck bill */}
      <path d="M234 212C242 186 330 186 338 212C344 236 312 254 286 254C260 254 228 236 234 212Z" fill="#ff894c" strokeWidth="3.3"/>
      <path d="M246 218Q286 236 326 218" strokeWidth="2.4"/>
      {/* Rosy cheeks */}
      <path d="M196 196l14 4m162-4-14 4" stroke="#ff948e" strokeWidth="10"/>
    </g>
    <g transform="translate(470 267) rotate(-6)">
      <rect width="104" height="98" rx="12" fill="#fffdf8"/>
      <path d="M0 22h104M12 11h1m9 0h1m9 0h1"/>
      <rect className="game-key" x="15" y="37" width="74" height="34" rx="10" fill="#78deb4"/>
      <path className="click-hand" d="M55 53l7 50 12-15 12 17 11-8-15-16 19-4Z" fill="#fff"/>
    </g>
    {/* Open JS sketchbook */}
    <g transform="rotate(2 308 332)">
      <path d="M164 352L210 298H422L470 352Q394 346 316 372Q238 346 164 352Z" fill="#3a90e8"/>
      <path d="M170 345L214 292Q266 282 316 308Q366 282 416 292L462 345Q392 338 316 364Q240 338 170 345Z" fill="#fffefa"/>
      <path d="M316 362V308M226 312h58m-58 13h48m-48 13h36" strokeWidth="3"/>
      <text x="386" y="338" textAnchor="middle" fill="#b86b00" stroke="none" fontFamily={hand} fontSize="48" fontWeight="750">.js</text>
    </g>
    </g>
  </svg>
}
