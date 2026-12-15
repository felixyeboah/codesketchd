import {hand} from './hand'
/** Original ink drawing. Hatching stays attached to each surface. */
export default function Illustration() {
  return <svg className="hero-art" viewBox="0 0 640 420" fill="none" stroke="#17232c" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="A blue gopher coding on a laptop and saying Hello, Go!">
    <defs>
      <pattern id="hatch" width="5" height="7" patternTransform="rotate(31)" patternUnits="userSpaceOnUse">
        <path d="M2 -1V8" strokeWidth="1.3" opacity=".48"/>
      </pattern>
      <pattern id="pencil" width="38" height="22" patternUnits="userSpaceOnUse">
        <path d="M-1 13L17 -3M1 18L23 0M18 22L37 5M34 21L39 17" strokeWidth="1.1" opacity=".1"/>
      </pattern>
      <g id="shine"><path d="M0 -18Q1 -2 14 0Q1 2 0 17Q-2 2 -14 0Q-1 -1 0 -18Z" fill="#ffcc48" strokeWidth="2.6"/></g>
    </defs>
    <g stroke="var(--ink)">
      <path d="M50 360C155 355 372 362 605 357M98 366H39M560 365l60 -2M232 381l125 1M483 387l52 -2" strokeWidth="2.3"/>
      <path d="M67 373l54 -2m-32 6 50 -2m20 -3 47 -1m-24 5 26 1m-99 8 12 -1m438 -10 23 1" strokeWidth="1.6"/>
      <path d="M67 359Q110 348 206 354L537 351L586 357L500 365L504 374Q454 380 406 376L212 373L157 365L82 367Z" fill="url(#hatch)" stroke="none"/>
    </g>
    {/* The plant */}
    <g strokeWidth="3">
      <path d="M534 292Q513 217 551 193Q571 236 544 288C558 236 591 239 600 238Q591 277 552 292Z" fill="#9bda9a"/>
      <path d="M537 287C518 270 501 237 515 219Q542 229 541 286M544 289Q568 256 602 273Q579 299 544 289" fill="#6abf83"/>
      <path d="M541 285Q540 252 548 218M551 282Q562 263 583 251M572 275l-18 10" strokeWidth="2"/>
      <path d="M504 295L518 351Q534 361 568 353L580 292Z" fill="#ffab79"/>
      <path d="M505 297L519 351L535 353L525 315H575L579 294Z" fill="url(#hatch)" stroke="none"/>
      <path d="M499 288Q524 285 584 286L581 303Q535 306 501 305Z" fill="#ffbe8a"/>
      <path d="M566 312l-1 7M561 313l-2 10m-8 -11 -1 4m-15 41 18 -1" strokeWidth="1.6"/>
    </g>
    {/* Ears and silhouette */}
    <path d="M165 153C116 160 114 78 168 88Q189 92 192 121M335 102C354 64 405 87 393 122Q386 139 367 139" fill="#64d9ee"/>
    <path d="M165 136C148 143 135 112 153 105Q166 100 177 118M355 107C364 91 389 105 373 122" fill="#2489a7" strokeWidth="3"/>
    <path d="M150 350C130 322 133 268 147 218L138 222L147 203L140 204Q139 111 230 83Q218 74 208 75Q219 63 248 76Q245 67 236 59Q263 61 271 77Q289 67 300 72L289 80Q364 82 380 166L385 193L380 190Q400 243 400 325L340 356Z" fill="#67d9ef" strokeWidth="4.6"/>
    <path d="M150 350Q128 308 152 212L145 215L152 196L146 197Q149 118 225 90Q164 131 173 195Q192 274 304 238L331 352Z" fill="#27b9da" stroke="none"/>
    <path d="M143 310Q132 297 153 213L145 215L152 199L145 198Q150 120 224 90Q162 118 161 202Q163 250 192 279L187 322Z" fill="url(#hatch)" stroke="none"/>
    <path d="M156 163C167 119 199 102 220 92M271 91Q301 84 322 94M151 241q-5 14-4 27M152 147l3 -8m9 8 6 -14M175 212l4 -7m-3 13 6 -8m0 12 4 -6" strokeWidth="1.6"/>
    <path d="M214 339Q208 251 292 244Q362 246 362 342Z" fill="#dcf7ec" stroke="none"/>
    <path d="M223 291Q231 263 260 252M275 249l9 -1" strokeWidth="2"/>
    {/* Face */}
    <g className="eyes">
      <path d="M195 168C188 101 281 94 286 159C290 223 200 227 195 168Z" fill="white" strokeWidth="4"/>
      <path d="M288 158C281 99 361 92 370 149C380 207 296 223 288 158Z" fill="white" strokeWidth="4"/>
      <path d="M201 172Q225 212 277 181Q256 217 217 196Q206 190 201 172M297 175Q340 199 366 163Q358 193 331 194Q310 195 297 175" fill="#e4f2f5" stroke="none"/>
      <g fill="#15212b" stroke="none">
        <ellipse cx="254" cy="170" rx="14" ry="17"/><ellipse cx="341" cy="165" rx="13" ry="16"/>
        <circle fill="white" cx="249" cy="163" r="5"/><circle fill="white" cx="337" cy="159" r="4.6"/>
        <circle fill="white" cx="259" cy="177" r="2"/><circle fill="white" cx="346" cy="171" r="2"/>
      </g>
    </g>
    <path d="M212 114q7 -10 21 -10m79 -4q12 -3 19 2" strokeWidth="4.6"/>
    <path fill="#18232a" d="M267 210Q282 257 312 226L321 204Z"/>
    <path fill="#fff" d="M278 211L280 229Q285 232 294 229Q304 230 308 226L307 206ZM294 218V228" strokeWidth="2.5"/>
    <path fill="#ffe1b4" d="M292 212C256 233 249 188 290 188C327 181 332 219 307 217Q298 217 292 212Z" strokeWidth="3"/>
    <path fill="#15212b" d="M275 192C275 183 306 181 308 189Q310 195 293 202Q278 202 275 192Z"/>
    <path stroke="white" d="M282 190l5 -1" strokeWidth="2.2"/>
    <path d="M293 203l-1 9m-40 -12q-11 -1-18 3m100 -5 10 -3" strokeWidth="2.3"/>
    <path d="M216 212l-4 8m12 -7 -4 8m13 -7 -4 7m127 -19 -3 6m10 -7 -3 7" stroke="#ff9481" strokeWidth="5"/>
    <path d="M185 211l-6 6m10 -4 -4 5m9 -4 -3 5m-24 -21 -29 -8m32 18 -37 1m38 9 -28 10m231 -31 23 -11m-20 20 17 -3" strokeWidth="2.2"/>
    {/* Computer base and keyboard */}
    <path d="M189 329L368 314L526 340L491 368L212 364Q191 363 189 353Z" fill="#acbac5"/>
    <path d="M189 332L345 314L528 331L510 352L193 350Z" fill="#ecf2f5" strokeWidth="3"/>
    <path d="M236 338l122 -13m-109 18 105 -9m-23 -7 14 8m-35 -6 16 9m-36 -6 14 8m-32 -6 9 6m-28 -5 11 7M211 357l18 1m9 -1 7 .5" strokeWidth="2.5"/>
    <g className="paw">
      <path d="M162 273Q149 324 186 337Q207 344 240 334L241 312Q204 306 211 275" fill="#67d9ef"/>
      <path d="M160 290Q159 338 229 325L226 336Q155 353 160 290" stroke="none" fill="url(#hatch)"/>
      <path d="M226 310Q246 299 267 317Q277 331 259 334Q251 343 230 334Q217 324 226 310Z" fill="#ffdbac" strokeWidth="3"/>
      <path d="M259 334q2 -8 -7 -12m-5 15q2 -6 -6 -12" strokeWidth="2.3"/>
      <path d="M206 289l-4 6m5 -1 -2 4m-32 -35 3 -7" strokeWidth="1.7"/>
    </g>
    {/* Lid */}
    <path d="M307 354L347 237Q350 224 363 224L550 220Q566 220 559 238L521 356Q519 368 505 368L299 365Z" fill="#8998a6" strokeWidth="4"/>
    <path d="M299 350L341 232Q344 222 354 221L541 216Q557 216 553 231L510 352Q509 359 500 359L305 358Q297 357 299 350Z" fill="#dfe7ef" strokeWidth="4"/>
    <path d="M310 338L349 231L535 225L414 261Z" fill="white" stroke="none" opacity=".66"/>
    <path d="M307 354L524 266L535 261L505 354Z" fill="#c8d5e1" stroke="none"/>
    <path d="M313 352L496 345L547 229L504 354Z" fill="url(#hatch)" stroke="none"/>
    <path d="M344 250l8 -21 36 -2m8 0h8m90 116 9 -19m-4 21 6 -11M321 346h14" strokeWidth="1.7"/>
    <g transform="translate(368 267) skewX(-16) rotate(-2)">
      <path d="M43 15C34 -5 8 16 20 30C26 37 39 35 43 25H31M44 25H48" stroke="white" strokeWidth="17"/>
      <circle cx="72" cy="21" r="16" stroke="white" strokeWidth="17"/>
      <path d="M43 15C34 -5 8 16 20 30C26 37 39 35 43 23H33" stroke="#00aad3" strokeWidth="9"/>
      <circle cx="72" cy="21" r="15.4" stroke="#00aad3" strokeWidth="9"/>
      <path d="M-7 13H6M-1 20H5M2 27H7" stroke="#00aad3" strokeWidth="3.4"/>
    </g>
    {/* Coffee */}
    <path d="M86 297C35 279 39 342 89 337L90 325C56 331 55 296 84 309Z" fill="#f7b939" strokeWidth="3.8"/>
    <path d="M73 286Q111 277 153 284L148 346Q143 361 114 360Q87 359 83 350Z" fill="#ffcf50" strokeWidth="4"/>
    <path d="M76 293Q100 299 151 291L147 345Q146 355 120 357Q151 351 136 301L91 302L96 354Q85 350 85 346Z" fill="#efaa33" stroke="none"/>
    <path d="M80 300L89 347L106 356L91 351L85 347Z" stroke="url(#hatch)" strokeWidth="5"/>
    <path d="M74 286Q87 276 147 282Q166 290 121 293Q82 294 74 286Z" fill="#fff0c4" strokeWidth="2.8"/>
    <path d="M83 288Q111 282 144 288Q115 295 83 288" fill="#6f462d" strokeWidth="1.6"/>
    <path d="M107 319l1 3m21 -5 -1 4m-18 9q9 9 16 -1" strokeWidth="3.5"/>
    <path className="steam" d="M97 265C104 257 83 248 96 235M115 269C131 250 99 249 120 223M133 262Q127 255 137 245" strokeWidth="2.8" stroke="var(--ink)"/>
    {/* Margin doodles */}
    <g className="bubble">
      <path d="M412 103C384 65 421 28 501 28Q579 28 587 69C596 120 535 146 457 132Q435 152 405 155Q424 138 424 117Z" fill="#fffefa" strokeWidth="3.5"/>
      <path d="M411 82Q400 54 452 40M574 94Q571 103 552 112" strokeWidth="1.6"/>
      <text x="493" y="94" transform="rotate(-5 493 94)" textAnchor="middle" strokeWidth=".45" fill="#17232c" fontFamily={hand} fontSize="47" fontWeight="700">Hello, Go!</text>
    </g>
    <g stroke="var(--ink)">
      <path d="M115 148q-13 -3-25 -15m21 27 -38 -2m43 13 -14 7" strokeWidth="4"/>
      <path d="M589 51l11 -11m-4 25 23 -6m-22 18 11 3"/>
      <path d="M38 195C9 140 76 112 73 82C69 57 29 83 53 101Q83 121 134 56" strokeDasharray="5 8" strokeWidth="2.4"/>
      <path d="M116 61l21 -11 -4 22" strokeWidth="3"/>
      <path d="M577 183q12 -3 9 -14q-4 -13 7 -16m-16 30q11 -3 13 9q2 11 13 5M629 169q-12 3 -10 14q3 14 -7 15m17 -29q-10 3 -13 -8q-2 -13 -13 -9" strokeWidth="3.5" transform="translate(-9 6)" stroke="#0aaecf"/>
      <use href="#shine" transform="translate(66 206) scale(.9)"/>
      <use href="#shine" transform="translate(348 48) scale(.68)"/>
      <use href="#shine" transform="translate(484 179) scale(.84)"/>
      <path d="M166 45l2 12m-7 -5 14 -2m192 4 9 1m-4 -5 -1 9m138 93 1 12m-6 -6 12 -1m-490 93 -2 12m-6 -7 15 2" strokeWidth="2.6"/>
    </g>
  </svg>
}
