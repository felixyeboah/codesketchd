import {cover, shield, browserFrame} from '../art/TrackSketch'
import {sketch, node, paper, tile, mark, seal, sheet, lock, ink, blue, gold, mint, coral} from '../art/ModuleSketch'
import {DiagramPaper} from '../art/DiagramPaper'
import type {SecurityTrackId} from './types'

const hand = 'var(--drawn)'

/** Hand-drawn sketchbook Web Security & Crypto blueprint (680×440). */
export function SecurityHeroArt({compact = false}: {compact?: boolean}) {
  return <svg
    className={compact ? 'arch-card-art' : 'arch-hero-art'}
    viewBox="0 0 680 440"
    fill="none"
    stroke="#263632"
    strokeWidth="2.3"
    strokeLinecap="round"
    strokeLinejoin="round"
    role="img"
    aria-label="Hand-drawn Web Security and Cryptography blueprint showing TLS 1.3 handshake, HttpOnly cookies and Passkeys, and Parameterized SQL plus CSP defense shields"
  >
    <DiagramPaper title="Trust has boundaries" number="09"/>

    {/* Station 1: Browser + Passkey + CSP */}
    <path d="M58 141h118" stroke="#dcded3" strokeWidth="1.2"/>
    <text x="117" y="135" textAnchor="middle" fill="#462bb0" stroke="none" fontFamily={hand} fontSize="19" fontWeight="600">Browser Origin</text>
    <rect x="58" y="150" width="118" height="36" rx="9" fill="#f6e9be" strokeWidth="1.58"/>
    <text x="117" y="174" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="17" fontWeight="600">Passkey · PKCE</text>
    <rect x="58" y="196" width="118" height="36" rx="9" fill="#fffdf6" strokeWidth="1.58"/>
    <text x="117" y="220" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="17" fontWeight="600">HttpOnly Cookie</text>
    <rect x="58" y="242" width="118" height="36" rx="9" fill="#e5eedf" strokeWidth="1.58"/>
    <text x="117" y="266" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="17" fontWeight="600">Nonce CSP</text>

    {/* Encrypted TLS Tunnel arrow */}
    <path d="M198 202h58m-9-9 9 9-9 9" stroke="#1c8a4c" strokeWidth="2.3"/>
    <rect x="200" y="162" width="52" height="26" rx="8" fill="#e8c977" strokeWidth="1.44"/>
    <text x="226" y="180" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="15" fontWeight="600">AEAD</text>

    {/* Station 2: Shield Center (TLS + AuthZ) */}
    <rect x="262" y="108" width="174" height="190" rx="16" fill="#e7efec" strokeWidth="2.02"/>
    <text x="349" y="135" textAnchor="middle" fill="#124e78" stroke="none" fontFamily={hand} fontSize="19" fontWeight="600">API Gateway</text>
    <path d="M349 148l46 16v34c0 28-20 46-46 56-26-10-46-28-46-56v-34l46-16Z" fill="#e5eedf" strokeWidth="2.02"/>
    <path d="M332 200l12 12 24-26" stroke="#1c8a4c" strokeWidth="2.88"/>
    <text x="349" y="282" textAnchor="middle" fill="#124e78" stroke="none" fontFamily={hand} fontSize="17" fontWeight="600">AuthZ · HMAC · Rate</text>

    {/* Arrow 2 -> 3 */}
    <path d="M442 202h38m-9-9 9 9-9 9" strokeWidth="2.16"/>

    {/* Station 3: Vault + Parameterized DB */}
    <path d="M502 141h120" stroke="#dcded3" strokeWidth="1.2"/>
    <text x="562" y="135" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="19" fontWeight="600">Data &amp; Vault</text>
    <rect x="502" y="150" width="120" height="36" rx="9" fill="#fffdf6" strokeWidth="1.58"/>
    <text x="562" y="174" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="17" fontWeight="600">Argon2id + Salt</text>
    <rect x="502" y="196" width="120" height="36" rx="9" fill="#f6e9be" strokeWidth="1.58"/>
    <text x="562" y="220" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="17" fontWeight="600">SQL $1 + RLS</text>
    <rect x="502" y="242" width="120" height="36" rx="9" fill="#f2e2d5" strokeWidth="1.58"/>
    <text x="562" y="266" textAnchor="middle" fill="#8a3912" stroke="none" fontFamily={hand} fontSize="17" fontWeight="600">OIDC · KMS</text>

    {/* Bottom strip */}
    <path d="M60 324H620" stroke="#dcded3" strokeWidth="1.2"/>
    <text x="340" y="363" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="22" fontWeight="600">
      Attack-vs-Defense Labs · Crypto · OAuth · CSP · SQLi · SSRF
    </text>
  </svg>
}

/** 3 Track cards for Picker Section 09 (viewBox 360×220). */
export function SecurityTrackArt({kind}: {kind: SecurityTrackId}) {
  if (kind === 'crypto') return cover(<>
    {shield(90,51,blue)}{lock(90,45)}
    <path d="M24 33h20M16 50h26M27 67h18m88-34h21m-17 17h27m-29 17h15"/>
  </>)
  if (kind === 'auth-browser') return cover(<>
    {browserFrame()}{node(56,52,blue,'',10)}<path d="M37 77q19-29 38 0Z" fill={blue}/>
    <path d="M90 49h44M90 62h27"/>{seal(142,74)}
  </>,mint)
  return cover(<>
    {sheet(28,16)}{shield(115,51,mint)}<path d="M99 50l11 12 21-24" strokeWidth="6"/>
  </>,gold)

}

/** Compact hand-drawn card art per Security module (viewBox 160×110). */
export function SecurityModuleArt({id}: {id: string}) {
  if (id === 'hashing-passwords-hmac') return sketch(<>
    {tile(9,34,57,42,blue)}{mark(37,56,'•••')}
    <path d="M72 55h19l-6-6m6 6-6 6"/>{tile(98,34,54,42,gold)}{mark(125,55,'a9f',20)}
  </>)
  if (id === 'encryption-aes-rsa') return sketch(<>
    {sheet(35,12,blue)}{lock(100,57)}
    <path d="M23 22l-8-7m7 21H10m107-8 9-9m-1 19 12-3"/>
  </>)
  if (id === 'https-tls-certificates') return sketch(<>
    {tile(13,17,134,77)}
    <path d="M14 36h132M25 27h2m9 0h2"/>{mark(61,64,'https',21)}
    <g transform="translate(115 61) scale(.66)">{lock(0,0,mint)}</g>
  </>)
  if (id === 'sessions-cookies-jwt') return sketch(<>
    <path d="M87 17q-5 18 16 19-4 18 17 20A42 42 0 1 1 87 17Z" fill={gold}/>
    {[[58,38],[87,55],[53,69],[79,82],[109,20],[127,36]].map(([x,y])=><g key={x}>{node(x,y,ink,'',4)}</g>)}
    {seal(118,80)}
  </>)
  if (id === 'oauth2-oidc-passkeys') return sketch(<>
    <g transform="rotate(-28 80 55)"><path d="M64 47h75v18h-11v13h-14V65h-12v9H89v-9H64" fill={gold}/>
    <circle cx="46" cy="56" r="29" fill={gold}/><circle cx="39" cy="56" r="10" fill={paper}/></g>{seal(116,78)}
  </>)
  if (id === 'xss-csrf-cors-csp') return sketch(<>
    {tile(14,19,106,70)}<path d="M14 36h106M24 28h2m8 0h2"/>{mark(54,63,'</>',24)}
    <path d="M115 34l31 11v18q0 23-31 35-31-12-31-35V45Z" fill={mint}/><path d="M101 64l10 10 17-22" strokeWidth="5"/>
  </>)
  if (id === 'injection-sqli-ssrf') return sketch(<>
    {tile(15,15,130,36,blue)}{mark(80,33,'id = $1',20)}
    <path d="M48 53v29h26l-7-7m7 7-7 7"/>{tile(83,66,52,30,gold)}{mark(109,81,'42')}
  </>)
  if (id === 'authz-idor-rate-limits') return sketch(<>
    {tile(15,22,108,69)}{node(42,46,blue,'',11)}
    <path d="M24 74q18-30 36 0Z" fill={blue}/><path d="M71 42h39m-39 12h28"/>{seal(118,76,false)}
  </>)
  if (id === 'secrets-supply-chain-headers') return sketch(<>
    <path d="M24 34l48-21 46 21-46 21Z" fill={paper}/><path d="M24 34l48 21v42L24 76Z" fill={gold}/>
    <path d="M72 55l46-21v42L72 97Z" fill={coral}/><path d="M42 26l46 22v15l12-5V42L54 21Z" fill={paper}/>
    <g transform="translate(118 63) scale(.85)">{lock(0,0,mint)}</g>
  </>)
  return sketch(node(80,55,paper,"?",22))
}
