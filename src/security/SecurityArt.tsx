import type {SecurityTrackId} from './types'

const hand = 'var(--drawn)'

/** Hand-drawn sketchbook Web Security & Crypto blueprint (680×440). */
export function SecurityHeroArt({compact = false}: {compact?: boolean}) {
  return <svg
    className={compact ? 'arch-card-art' : 'arch-hero-art'}
    viewBox="0 0 680 440"
    fill="none"
    stroke="#17232c"
    strokeWidth="3.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    role="img"
    aria-label="Hand-drawn Web Security and Cryptography blueprint showing TLS 1.3 handshake, HttpOnly cookies and Passkeys, and Parameterized SQL plus CSP defense shields"
  >
    <rect x="20" y="24" width="640" height="392" rx="24" fill="#fffef9"/>
    <g fill="#19253118" stroke="none">
      {Array.from({length: 19}, (_, xi) =>
        Array.from({length: 10}, (_, yi) => (
          <circle key={`${xi}-${yi}`} cx={46 + xi * 32} cy={88 + yi * 32} r="1.7"/>
        ))
      )}
    </g>
    <circle cx="52" cy="52" r="7" fill="#ff9f7f"/>
    <circle cx="76" cy="52" r="7" fill="#ffd966"/>
    <circle cx="100" cy="52" r="7" fill="#7ee3a8"/>
    <text x="122" y="59" fill="#17232c" stroke="none" fontFamily={hand} fontSize="22" fontWeight="700">security-shield.sketch</text>
    <rect x="466" y="38" width="168" height="28" rx="14" fill="#dff8e8" strokeWidth="2.2"/>
    <circle cx="484" cy="52" r="4.5" fill="#1c8a4c" stroke="none"/>
    <text x="496" y="57" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="17" fontWeight="700">TLS 1.3 · Grade A+</text>
    <path d="M22 76h636" strokeDasharray="6 6" strokeOpacity=".26" strokeWidth="2"/>

    {/* Station 1: Browser + Passkey + CSP */}
    <rect x="42" y="108" width="150" height="190" rx="16" fill="#ece4ff" strokeWidth="2.8"/>
    <text x="117" y="135" textAnchor="middle" fill="#462bb0" stroke="none" fontFamily={hand} fontSize="19" fontWeight="700">Browser Origin</text>
    <rect x="58" y="150" width="118" height="36" rx="9" fill="#fff3c4" strokeWidth="2.2"/>
    <text x="117" y="174" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="17" fontWeight="700">Passkey · PKCE</text>
    <rect x="58" y="196" width="118" height="36" rx="9" fill="#fffef9" strokeWidth="2.2"/>
    <text x="117" y="220" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="17" fontWeight="700">HttpOnly Cookie</text>
    <rect x="58" y="242" width="118" height="36" rx="9" fill="#dff8e8" strokeWidth="2.2"/>
    <text x="117" y="266" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="17" fontWeight="700">Nonce CSP</text>

    {/* Encrypted TLS Tunnel arrow */}
    <path d="M198 202h58m-9-9 9 9-9 9" stroke="#1c8a4c" strokeWidth="3.2"/>
    <rect x="200" y="162" width="52" height="26" rx="8" fill="#ffdf73" strokeWidth="2"/>
    <text x="226" y="180" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="15" fontWeight="700">AEAD</text>

    {/* Station 2: Shield Center (TLS + AuthZ) */}
    <rect x="262" y="108" width="174" height="190" rx="16" fill="#e3f4ff" strokeWidth="2.8"/>
    <text x="349" y="135" textAnchor="middle" fill="#124e78" stroke="none" fontFamily={hand} fontSize="19" fontWeight="700">API Gateway</text>
    <path d="M349 148l46 16v34c0 28-20 46-46 56-26-10-46-28-46-56v-34l46-16Z" fill="#dff8e8" strokeWidth="2.8"/>
    <path d="M332 200l12 12 24-26" stroke="#1c8a4c" strokeWidth="4"/>
    <text x="349" y="282" textAnchor="middle" fill="#124e78" stroke="none" fontFamily={hand} fontSize="17" fontWeight="700">AuthZ · HMAC · Rate</text>

    {/* Arrow 2 -> 3 */}
    <path d="M442 202h38m-9-9 9 9-9 9" strokeWidth="3"/>

    {/* Station 3: Vault + Parameterized DB */}
    <rect x="486" y="108" width="152" height="190" rx="16" fill="#dff7ec" strokeWidth="2.8"/>
    <text x="562" y="135" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="19" fontWeight="700">Data &amp; Vault</text>
    <rect x="502" y="150" width="120" height="36" rx="9" fill="#fffef9" strokeWidth="2.2"/>
    <text x="562" y="174" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="17" fontWeight="700">Argon2id + Salt</text>
    <rect x="502" y="196" width="120" height="36" rx="9" fill="#fff3c4" strokeWidth="2.2"/>
    <text x="562" y="220" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="17" fontWeight="700">SQL $1 + RLS</text>
    <rect x="502" y="242" width="120" height="36" rx="9" fill="#ffe7db" strokeWidth="2.2"/>
    <text x="562" y="266" textAnchor="middle" fill="#8a3912" stroke="none" fontFamily={hand} fontSize="17" fontWeight="700">OIDC · KMS</text>

    {/* Bottom strip */}
    <rect x="48" y="330" width="584" height="52" rx="14" fill="#fff8dc" strokeDasharray="6 5" strokeWidth="2.4"/>
    <text x="340" y="363" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="22" fontWeight="700">
      Attack-vs-Defense Labs · Crypto · OAuth · CSP · SQLi · SSRF
    </text>
  </svg>
}

/** 3 Track cards for Picker Section 09 (viewBox 360×220). */
export function SecurityTrackArt({kind}: {kind: SecurityTrackId}) {
  if (kind === 'crypto') {
    return <svg viewBox="0 0 360 220" fill="none" stroke="#17232c" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="24" y="26" width="312" height="168" rx="18" fill="#fffef9"/>
      <rect x="48" y="64" width="66" height="68" rx="12" fill="#ffdf73" strokeWidth="2.6"/>
      <path d="M66 64V52a15 15 0 0 1 30 0v12" strokeWidth="2.8"/>
      <circle cx="81" cy="94" r="6" fill="#17232c" stroke="none"/>
      <path d="M81 100v12" strokeWidth="3"/>
      <rect x="134" y="50" width="180" height="36" rx="10" fill="#e3f4ff" strokeWidth="2.2"/>
      <text x="224" y="74" textAnchor="middle" fill="#124e78" stroke="none" fontFamily={hand} fontSize="19" fontWeight="700">Argon2id + AES-GCM</text>
      <rect x="134" y="98" width="180" height="36" rx="10" fill="#dff8e8" strokeWidth="2.2"/>
      <text x="224" y="122" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="19" fontWeight="700">TLS 1.3 · 1-RTT PFS</text>
      <text x="180" y="177" textAnchor="middle" fill="#124e78" stroke="none" fontFamily={hand} fontSize="20" fontWeight="700">Hashes · AEAD · Certificates</text>
    </svg>
  }
  if (kind === 'auth-browser') {
    return <svg viewBox="0 0 360 220" fill="none" stroke="#17232c" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="24" y="26" width="312" height="168" rx="18" fill="#fffef9"/>
      <rect x="44" y="50" width="124" height="40" rx="10" fill="#ece4ff" strokeWidth="2.4"/>
      <text x="106" y="76" textAnchor="middle" fill="#462bb0" stroke="none" fontFamily={hand} fontSize="19" fontWeight="700">PKCE + Passkey</text>
      <rect x="186" y="50" width="130" height="40" rx="10" fill="#fff3c4" strokeWidth="2.4"/>
      <text x="251" y="76" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="19" fontWeight="700">HttpOnly Cookie</text>
      <rect x="64" y="106" width="232" height="36" rx="10" fill="#dff8e8" strokeWidth="2.2"/>
      <text x="180" y="130" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="19" fontWeight="700">CSP Nonce · SameSite · CORS</text>
      <text x="180" y="177" textAnchor="middle" fill="#462bb0" stroke="none" fontFamily={hand} fontSize="20" fontWeight="700">Sessions · OAuth · Browser Defense</text>
    </svg>
  }
  return <svg viewBox="0 0 360 220" fill="none" stroke="#17232c" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="24" y="26" width="312" height="168" rx="18" fill="#fffef9"/>
    <path d="M90 52l38 13v28c0 22-16 36-38 44-22-8-38-22-38-44V65l38-13Z" fill="#dff8e8" strokeWidth="2.8"/>
    <path d="M76 96l10 10 20-22" stroke="#1c8a4c" strokeWidth="3.6"/>
    <rect x="148" y="50" width="166" height="38" rx="10" fill="#ffe7db" strokeWidth="2.2"/>
    <text x="231" y="75" textAnchor="middle" fill="#8a3912" stroke="none" fontFamily={hand} fontSize="19" fontWeight="700">SQL $1 · SSRF Guard</text>
    <rect x="148" y="100" width="166" height="38" rx="10" fill="#e3f4ff" strokeWidth="2.2"/>
    <text x="231" y="125" textAnchor="middle" fill="#124e78" stroke="none" fontFamily={hand} fontSize="19" fontWeight="700">Tenant RLS · OIDC CI</text>
    <text x="180" y="177" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="20" fontWeight="700">Injection · IDOR · Secrets</text>
  </svg>
}

/** Compact hand-drawn card art per Security module (viewBox 160×110). */
export function SecurityModuleArt({id}: {id: string}) {
  const wrap = (children: React.ReactNode) => (
    <svg className="arch-mod-art" viewBox="0 0 160 110" fill="none" stroke="#17232c" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  )
  if (id === 'hashing-passwords-hmac') {
    return wrap(<>
      <rect x="16" y="34" width="46" height="42" rx="9" fill="#fff3c4"/>
      <path d="M62 55h28m-8-8 8 8-8 8"/>
      <rect x="92" y="28" width="52" height="54" rx="10" fill="#e3f4ff"/>
      <text x="118" y="61" textAnchor="middle" fill="#124e78" stroke="none" fontFamily={hand} fontSize="22" fontWeight="700">#9f2a</text>
    </>)
  }
  if (id === 'encryption-aes-rsa') {
    return wrap(<>
      <rect x="48" y="46" width="64" height="46" rx="11" fill="#ffdf73"/>
      <path d="M62 46V34a18 18 0 0 1 36 0v12"/>
      <circle cx="80" cy="66" r="6" fill="#17232c" stroke="none"/>
      <path d="M80 72v10"/>
    </>)
  }
  if (id === 'https-tls-certificates') {
    return wrap(<>
      <circle cx="34" cy="55" r="16" fill="#e3f4ff"/>
      <circle cx="126" cy="55" r="16" fill="#dff8e8"/>
      <path d="M52 46h56m-8-7 8 7-8 7" stroke="#1c8a4c"/>
      <path d="M108 64H52m8-7-8 7 8 7" stroke="#2563eb"/>
    </>)
  }
  if (id === 'sessions-cookies-jwt') {
    return wrap(<>
      <rect x="14" y="32" width="38" height="44" rx="8" fill="#ffe7db"/>
      <rect x="60" y="32" width="40" height="44" rx="8" fill="#ece4ff"/>
      <rect x="108" y="32" width="38" height="44" rx="8" fill="#dff8e8"/>
      <circle cx="56" cy="54" r="3" fill="#17232c" stroke="none"/>
      <circle cx="104" cy="54" r="3" fill="#17232c" stroke="none"/>
    </>)
  }
  if (id === 'oauth2-oidc-passkeys') {
    return wrap(<>
      <circle cx="52" cy="55" r="22" fill="#ffdf73"/>
      <circle cx="52" cy="55" r="8" fill="#fffef9"/>
      <path d="M74 55h54m-16 0v14m14-14v10"/>
    </>)
  }
  if (id === 'xss-csrf-cors-csp') {
    return wrap(<>
      <path d="M80 18l44 16v28c0 24-18 36-44 42-26-6-44-18-44-42V34l44-16Z" fill="#e3f4ff"/>
      <text x="80" y="64" textAnchor="middle" fill="#124e78" stroke="none" fontFamily={hand} fontSize="22" fontWeight="700">CSP</text>
    </>)
  }
  if (id === 'injection-sqli-ssrf') {
    return wrap(<>
      <rect x="16" y="24" width="128" height="28" rx="8" fill="#dff8e8"/>
      <rect x="16" y="62" width="76" height="26" rx="8" fill="#fff3c4"/>
      <rect x="100" y="62" width="44" height="26" rx="8" fill="#ffe5e5"/>
      <text x="80" y="44" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="19" fontWeight="700">WHERE id = $1</text>
    </>)
  }
  if (id === 'authz-idor-rate-limits') {
    return wrap(<>
      <rect x="20" y="22" width="52" height="66" rx="10" fill="#dff8e8"/>
      <rect x="88" y="22" width="52" height="66" rx="10" fill="#ffe5e5"/>
      <path d="M36 56l8 8 16-18" stroke="#1c8a4c" strokeWidth="3.5"/>
      <path d="M104 46l20 20m0-20-20 20" stroke="#c63434" strokeWidth="3.5"/>
    </>)
  }
  return wrap(<>
    <rect x="22" y="20" width="116" height="70" rx="14" fill="#ece4ff"/>
    <text x="80" y="64" textAnchor="middle" fill="#462bb0" stroke="none" fontFamily={hand} fontSize="34" fontWeight="700">A+</text>
  </>)
}
