import {hand} from './hand'
export default function PythonArt({hero=false}:{hero?:boolean}){
  return <svg className={hero?'hero-art snake':'snake'} viewBox="0 0 640 420" fill="none" stroke="#273d43" strokeWidth="3.75" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="Python field notes: Small scripts. Useful automation.">
    <rect x="14" y="10" width="612" height="398" rx="20" fill="#fffdf8" stroke="#d4dcd7" strokeWidth="1.4"/>
    <path d="M34 48H606M34 376H606" stroke="#e1e5df" strokeWidth="1"/>
    <circle cx="320" cy="217" r="147" fill="#e3f0e7" stroke="none"/>
    <text x="36" y="35" fill="#33494e" stroke="none" fontFamily="var(--mono)" fontSize="22" fontWeight="600">Python</text>
    <text x="604" y="34" textAnchor="end" fill="#6d7c7c" stroke="none" fontFamily="var(--mono)" fontSize="15" letterSpacing="2">FIELD NOTES</text>
    <text x="320" y="398" textAnchor="middle" fill="#526669" stroke="none" fontFamily="DM Sans Variable, sans-serif" fontSize="20">Small scripts. Useful automation.</text>
    <g transform="translate(45 32) scale(.86)">
    <ellipse cx="320" cy="370" rx="242" ry="21" fill="#142b3a" stroke="none" opacity=".13"/>
    <path fill="#61cb9f" d="M253 299C328 195 465 346 543 215Q560 187 563 236C577 369 370 371 253 348Z"/>
    <path d="M519 243q23 6 34 36m-78-16q20 23 17 46" stroke="#238767" strokeWidth="15"/>
    <path fill="#72dcb2" d="M187 174C243 193 151 267 169 324L329 331C295 257 335 216 320 166Z"/>
    <path fill="#ffde74" d="M235 199Q260 234 218 314L293 319Q276 264 298 195Z"/>
    <path d="m241 244 46 7m-53 19 48 6" strokeWidth="3"/>
    <g transform="translate(390 85) rotate(5)">
      <rect width="154" height="126" rx="12" fill="#fffefa"/>
      <path d="M0 23h154M12 12h1m10 0h1m10 0h1M17 111h122"/>
      {[28,46,65].map((h,i)=><rect key={i} className="chart-bar" style={{animationDelay:i*.25+'s'}} x={26+i*39} y={109-h} width="24" height={h} rx="4" fill={['#ff987a','#ffda63','#6ed6ae'][i]}/>)}
    </g>
    <g className="snake-face">
      <path fill="#72dcb2" d="M126 127C112 60 181 26 251 42 364 27 394 146 326 195 265 236 119 227 126 127Z"/>
      <g className="study-eyes">
      <g fill="white"><ellipse cx="187" cy="114" rx="36" ry="48"/><ellipse cx="284" cy="110" rx="39" ry="52"/></g>
      <g fill="#182028"><ellipse cx="198" cy="122" rx="14" ry="22"/><ellipse cx="274" cy="119" rx="15" ry="23"/></g>
      <g fill="white" stroke="none"><circle cx="202" cy="113" r="6"/><circle cx="277" cy="110" r="6"/></g>
      </g>
      <path fill="#ff8b81" d="M217 183q16 54 40-1"/>
      <path d="M193 170q42 36 85-3"/>
      <path d="M157 162l17 3m122-3 16-3" stroke="#f49b8a" strokeWidth="12"/>
    </g>
    <g className="snake-pencil"><g transform="rotate(19 124 269)">
      <path fill="#ffd254" d="M108 178h30v154l-16 39-14-38Z"/>
      <path fill="#ff927a" d="M108 201v-23q14-10 30 0v23Z"/>
      <path d="M110 216h27m-13 13v94m-13 9h25m-16 26h6"/>
    </g>
    </g>
    <path fill="#64d3ad" d="M207 296C149 325 158 274 105 278C67 282 68 358 181 353L298 361 358 296Z"/>
    <g transform="rotate(3 348 326)">
      <path fill="#439ddb" d="M177 279H515V378L366 383 178 373Z"/>
      <path fill="#fffefa" d="M183 257Q264 235 348 280 444 230 509 250V362Q424 347 349 379 251 342 183 360Z"/>
      <path d="m348 280 1 97m-145-85q50-8 109 10m-104 15q51-5 93 8" strokeWidth="3.0"/>
      <text x="424" y="324" fill="#20755c" stroke="none" textAnchor="middle" fontFamily={hand} fontSize="55" fontWeight="700">.py</text>
    </g>
    <g strokeWidth="2.5">
      <path d="M74 376q239 7 503-1m-421 8 131 3m91-1 149-3M102 383l28-1m403-13 54 2"/>
      <path d="M187 356l55-5m-27-6 65-2m94 23q49-21 122-11M340 282l2 88m16-85-4 74"/>
      <path d="M154 342l-9 9m17-9-8 10m15-9-9 9m17-9-7 9m23-127-13 12m17-6-14 13m13-6-14 13m14-6-15 13M538 310l8-13m-17 17 15-24m-23 27 14-21"/>
    </g>
    </g>
  </svg>
}
