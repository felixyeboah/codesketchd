import {hand} from '../hand'

/** Hand-drawn systems architecture blueprint: Client -> LB -> App Servers -> Cache & DB. */
export default function ArchHeroArt({compact = false}: {compact?: boolean}) {
  return <svg
    className={compact ? 'arch-card-art' : 'hero-art arch-hero-art'}
    viewBox="0 0 640 400"
    fill="none"
    stroke="#17232c"
    strokeWidth="3.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    role="img"
    aria-label="A hand-drawn systems architecture diagram showing Users connecting through a Load Balancer to App Servers, a fast Cache, a Queue, and a Database"
  >
    <defs>
      <pattern id="arch-hatch" width="7" height="7" patternTransform="rotate(35)" patternUnits="userSpaceOnUse">
        <path d="M2 0v7" stroke="#17232c" strokeWidth="1.2" opacity=".28"/>
      </pattern>
      <marker id="arch-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M1 1.5L8.5 5L1 8.5" fill="none" stroke="#17232c" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
      </marker>
    </defs>

    {/* Subtle blueprint paper frame */}
    <rect x="20" y="22" width="600" height="356" rx="22" fill="#fffef9" strokeWidth="3.8"/>
    <path d="M20 62H620" stroke="#17232c" strokeWidth="2.2" strokeDasharray="6 6" opacity=".35"/>
    <circle cx="46" cy="42" r="6" fill="#ff8f73" strokeWidth="2.2"/>
    <circle cx="68" cy="42" r="6" fill="#ffd254" strokeWidth="2.2"/>
    <circle cx="90" cy="42" r="6" fill="#7be0a5" strokeWidth="2.2"/>
    <text x="114" y="48" fill="#17232c" stroke="none" fontFamily={hand} fontSize="24" fontWeight="700">system-blueprint.sketch</text>

    {/* Users / Browser */}
    <g transform="translate(46 152)">
      <rect x="0" y="0" width="96" height="86" rx="14" fill="#d9f4ff"/>
      <path d="M0 24H96" strokeWidth="2.4"/>
      <circle cx="48" cy="48" r="10" fill="#fffef9" strokeWidth="2.6"/>
      <path d="M30 72c4-11 32-11 36 0" fill="#fffef9" strokeWidth="2.6"/>
      <text x="48" y="108" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="24" fontWeight="700">Users</text>
    </g>

    {/* Arrow: Users -> Load Balancer */}
    <path d="M148 195H188" strokeWidth="3.2" markerEnd="url(#arch-arrow)"/>

    {/* Load Balancer */}
    <g transform="translate(194 140)">
      <rect x="0" y="0" width="94" height="110" rx="16" fill="#ffdf73"/>
      <path d="M16 55h22l18-24h22M38 55l18 24h22" strokeWidth="3"/>
      <circle cx="20" cy="55" r="5" fill="#17232c"/>
      <circle cx="76" cy="31" r="5" fill="#17232c"/>
      <circle cx="76" cy="79" r="5" fill="#17232c"/>
      <text x="47" y="132" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="23" fontWeight="700">Load Balancer</text>
    </g>

    {/* Arrows: LB -> App Servers */}
    <path d="M292 172L334 134" strokeWidth="3" markerEnd="url(#arch-arrow)"/>
    <path d="M292 218L334 256" strokeWidth="3" markerEnd="url(#arch-arrow)"/>

    {/* App Server 1 */}
    <g transform="translate(340 94)">
      <rect x="0" y="0" width="102" height="74" rx="14" fill="#dff8e8"/>
      <path d="M16 24h70M16 40h46M16 54h56" strokeWidth="2.8"/>
      <circle cx="82" cy="40" r="5" fill="#32b86d" stroke="none"/>
      <text x="51" y="-8" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="22" fontWeight="700">App Servers</text>
    </g>

    {/* App Server 2 */}
    <g transform="translate(340 220)">
      <rect x="0" y="0" width="102" height="74" rx="14" fill="#dff8e8"/>
      <path d="M16 24h70M16 40h46M16 54h56" strokeWidth="2.8"/>
      <circle cx="82" cy="40" r="5" fill="#32b86d" stroke="none"/>
    </g>

    {/* Arrows: App -> Cache / DB / Queue */}
    <path d="M446 124L492 110" strokeWidth="2.8" markerEnd="url(#arch-arrow)"/>
    <path d="M446 146L492 192" strokeWidth="2.8" strokeDasharray="6 5" markerEnd="url(#arch-arrow)"/>
    <path d="M446 252L492 214" strokeWidth="2.8" markerEnd="url(#arch-arrow)"/>
    <path d="M446 270L492 296" strokeWidth="2.8" strokeDasharray="6 5" markerEnd="url(#arch-arrow)"/>

    {/* Cache (fast lightning pill) */}
    <g transform="translate(498 76)">
      <rect x="0" y="0" width="96" height="58" rx="14" fill="#ffe2d6"/>
      <path d="M26 14l-10 17h12l-6 15 16-20H26l6-12Z" fill="#ff9f43" strokeWidth="2.4"/>
      <text x="64" y="36" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="24" fontWeight="700">Cache</text>
    </g>

    {/* Database cylinder */}
    <g transform="translate(498 160)">
      <path d="M6 18v54c0 10 84 10 84 0V18" fill="#e6dcff"/>
      <ellipse cx="48" cy="18" rx="42" ry="12" fill="#f3eeff"/>
      <path d="M6 38c0 10 84 10 84 0M6 56c0 10 84 10 84 0" strokeWidth="2.4"/>
      <text x="48" y="102" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="23" fontWeight="700">Database</text>
    </g>

    {/* Queue */}
    <g transform="translate(498 280)">
      <rect x="0" y="0" width="96" height="52" rx="12" fill="#dceeff"/>
      <rect x="12" y="12" width="18" height="28" rx="4" fill="#fffef9" strokeWidth="2.4"/>
      <rect x="38" y="12" width="18" height="28" rx="4" fill="#fffef9" strokeWidth="2.4"/>
      <rect x="64" y="12" width="18" height="28" rx="4" fill="#ffd254" strokeWidth="2.4"/>
      <text x="48" y="72" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="23" fontWeight="700">Queue</text>
    </g>

    {/* Latency callout note */}
    <g transform="translate(46 312)">
      <rect x="0" y="0" width="244" height="44" rx="12" fill="#fff6d6" strokeWidth="2.4" strokeDasharray="5 4"/>
      <text x="122" y="29" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="22" fontWeight="700">Cache: 2ms · DB: 40ms · Queue: async</text>
    </g>
  </svg>
}
