import {hand} from './hand'
/** A lavender octopus sketching tags and painting styles in an open notebook. */
export default function WebArt({hero=false}:{hero?:boolean}) {
  return <svg className={hero?'hero-art web-art':'web-art'} viewBox="0 0 640 420" fill="none" stroke="#17232c" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="A lavender octopus with a paintbrush and sketchbook says Hello, Web!">
    <defs>
      <pattern id="web-hatch" width="6" height="7" patternTransform="rotate(30)" patternUnits="userSpaceOnUse">
        <path d="M2 0v7" stroke="#17232c" strokeWidth="1.4" opacity=".42"/>
      </pattern>
      <path id="web-glint" d="M0-16Q1-2 13 0Q1 2 0 16Q-1 2-13 0Q-1-2 0-16Z" fill="#ffcf48" strokeWidth="2.5"/>
    </defs>
    {/* Ground sketch lines and shadow */}
    <g stroke="var(--ink)" strokeWidth="2.4">
      <path d="M46 362Q314 356 594 363M62 370l74-1m31 8 78-2m196 3 92-2m-46-11 72 1"/>
      <path fill="url(#web-hatch)" stroke="none" d="M74 364L426 350L570 361L490 374L324 381L168 374Z"/>
    </g>
    {/* Back tentacles */}
    <path d="M188 260C114 256 78 308 110 342Q138 364 176 322Q145 335 130 318Q120 296 184 287Z" fill="#9272f2"/>
    <path d="M388 258C464 252 508 296 484 338Q462 365 412 328Q444 334 456 314Q462 292 392 284Z" fill="#9272f2"/>
    {/* Left tentacle holding paintbrush */}
    <g className="brush-arm">
      <path d="M174 238C104 236 72 184 102 146Q122 126 135 152Q114 175 134 202Q152 214 184 208Z" fill="#a78bfa"/>
      <g transform="translate(106 168) rotate(-26)">
        <path d="M-9-64H9L7 96Q0 112-7 96Z" fill="#ff9472"/>
        <path d="M-11-66H11V-42H-11Z" fill="#dde6ec"/>
        <path d="M-11-66C-15-96-3-112 3-124C12-104 17-84 11-66Z" fill="#58d5f3"/>
        <path d="M-3-102q5-10 8-17q5 12 4 22q-6-2-12-5Z" fill="#ffd254" stroke="none"/>
        <path d="M-11-54h22M-3-30v108" strokeWidth="2.2"/>
      </g>
      <circle cx="88" cy="108" r="7" fill="#ff896c" strokeWidth="2.8"/>
      <circle cx="64" cy="128" r="5" fill="#72dcb2" strokeWidth="2.4"/>
    </g>
    {/* Right tentacle holding pencil */}
    <g className="pencil">
      <g transform="translate(476 238) rotate(28)">
        <path d="M-14-126H14V44L0 82L-14 44Z" fill="#ffd254"/>
        <path d="M-13-96H-3V44H-13Z" fill="#f3a235" stroke="none"/>
        <path d="M-14-126V-144Q0-154 14-144V-126Z" fill="#ff927a"/>
        <path d="M-16-128H16V-110H-16Z" fill="#dde5e9"/>
        <path d="M-14 44l9-4 9 4 10-4L0 82Z" fill="#ffddae"/>
        <path d="M-4 70h8L0 82Z" fill="#17232c"/>
        <path d="M-4-102v138m9-138v138" strokeWidth="2"/>
      </g>
      <path d="M394 234C452 246 492 214 494 174Q494 144 468 158Q474 188 450 202Q428 210 392 204Z" fill="#a78bfa"/>
    </g>
    {/* Octopus head & mantle */}
    <g className="octo-head">
      <path d="M168 212C154 98 228 60 288 60C354 60 424 102 410 212C402 274 354 300 288 300C224 300 176 274 168 212Z" fill="#a78bfa" strokeWidth="5"/>
      <path d="M174 216Q204 294 344 282Q398 274 406 210Q410 288 306 298Q184 302 174 216" fill="#8969ee" stroke="none"/>
      <path d="M176 220Q194 284 316 290Q364 290 396 266Q368 300 282 298Q184 296 176 220" fill="url(#web-hatch)" stroke="none"/>
      {/* Cute little beret / crown highlights */}
      <ellipse cx="222" cy="116" rx="18" ry="11" transform="rotate(-24 222 116)" fill="#cbb8ff" stroke="none"/>
      <circle cx="352" cy="108" r="10" fill="#c3aeff" stroke="none"/>
      <circle cx="372" cy="128" r="6" fill="#c3aeff" stroke="none"/>
      {/* Eyes */}
      <g className="octo-eyes">
        {[240, 336].map((x, i) => <g key={x} transform={`translate(${x} 174)`}>
          <ellipse rx="42" ry="50" fill="white"/>
          <path d="M-36 16Q0 60 36 15Q28 46 0 47Q-28 46-36 16" fill="#e5e8f8" stroke="none"/>
          <ellipse cx={i ? -6 : 6} cy="8" rx="15" ry="20" fill="#17232c" stroke="none"/>
          <circle cx={i ? -10 : 2} cy="1" r="5.5" fill="white" stroke="none"/>
          <circle cx={i ? -1 : 11} cy="14" r="2.3" fill="white" stroke="none"/>
        </g>)}
      </g>
      {/* Smile and cheeks */}
      <path d="M258 242Q288 268 318 242" strokeWidth="4.6"/>
      <path d="M202 222l14 4m158-4-14 4" stroke="#ff948e" strokeWidth="10"/>
    </g>
    {/* Front curled tentacles resting on the sketchbook */}
    <path d="M208 286C184 328 148 346 168 362Q192 374 222 336M368 286C392 328 428 346 408 362Q384 374 354 336" fill="#a78bfa"/>
    {/* Open web sketchbook */}
    <g transform="rotate(-2 292 330)">
      <path d="M144 352L192 298H402L452 352Q376 346 298 372Q218 346 144 352Z" fill="#58d5f3"/>
      <path d="M150 345L196 292Q248 282 298 308Q348 282 398 292L444 345Q374 338 298 364Q222 338 150 345Z" fill="#fffefa"/>
      <path d="M298 362V308" strokeWidth="3.2"/>
      {/* Left page: HTML tag </> */}
      <text x="234" y="338" textAnchor="middle" fill="#6b4de6" stroke="none" fontFamily={hand} fontSize="42" fontWeight="750">&lt;/&gt;</text>
      {/* Right page: CSS swatches + braces */}
      <rect x="316" y="308" width="22" height="16" rx="4" fill="#ff896c" strokeWidth="2.4"/>
      <rect x="344" y="308" width="22" height="16" rx="4" fill="#ffd254" strokeWidth="2.4"/>
      <rect x="372" y="308" width="22" height="16" rx="4" fill="#72dcb2" strokeWidth="2.4"/>
      <path d="M318 336h68m-68 10h44" strokeWidth="2.6"/>
    </g>
    {/* Speech bubble */}
    <g className="bubble" transform="rotate(-5 496 86)">
      <path fill="#fffefa" strokeWidth="3.8" d="M392 76C388 32 448 22 516 28C598 36 604 118 524 126Q476 130 450 123L418 145L427 116Q394 105 392 76Z"/>
      <text x="494" y="90" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="39" fontWeight="750">Hello, Web!</text>
    </g>
    {/* Margin doodles & sparkles */}
    <use href="#web-glint" x="78" y="218"/>
    <use href="#web-glint" x="556" y="214"/>
    <use href="#web-glint" transform="translate(358 34) scale(.72)"/>
    <path d="M138 54q24-30 50-12t-12 24q-16-6 8-14 34-10 56 6" stroke="var(--ink)" strokeDasharray="5 7" strokeWidth="2.5"/>
    <path d="M524 278l14-4m-6-8 2 16M50 286l12-3m-6-5 1 13" stroke="var(--ink)" strokeWidth="2.8"/>
  </svg>
}
