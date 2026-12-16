import {hand} from '../hand'

/** Hand-drawn systems architecture blueprint: Users -> LB -> App Servers -> Cache / DB / Queue. */
export default function ArchHeroArt({compact = false}: {compact?: boolean}) {
  return <svg
    className={compact ? 'arch-card-art' : 'hero-art arch-hero-art'}
    viewBox="0 0 680 440"
    fill="none"
    stroke="#17232c"
    strokeWidth="3.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    role="img"
    aria-label="A hand-drawn systems architecture blueprint showing Users connecting through a Load Balancer to two App Servers, a fast Cache, a Database, and an async Queue"
  >
    <defs>
      <pattern id="arch-dots" width="18" height="18" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1.2" fill="#17232c" opacity=".14"/>
      </pattern>
      <marker id="arch-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M1.2 1.6L8.4 5L1.2 8.4" fill="none" stroke="#17232c" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round"/>
      </marker>
    </defs>

    {/* Offset sketchbook shadow */}
    <rect x="26" y="28" width="636" height="394" rx="24" fill="#17232c" opacity=".12" stroke="none"/>

    {/* Main blueprint window */}
    <rect x="16" y="18" width="636" height="394" rx="24" fill="#fffef9" strokeWidth="3.6"/>
    <rect x="18" y="62" width="632" height="348" rx="22" fill="url(#arch-dots)" stroke="none"/>

    {/* Window titlebar */}
    <path d="M16 62H652" stroke="#17232c" strokeWidth="2.2" strokeDasharray="6 6" opacity=".32"/>
    <circle cx="44" cy="40" r="6.5" fill="#ff8f73" strokeWidth="2.2"/>
    <circle cx="67" cy="40" r="6.5" fill="#ffd254" strokeWidth="2.2"/>
    <circle cx="90" cy="40" r="6.5" fill="#7be0a5" strokeWidth="2.2"/>
    <text x="114" y="47" fill="#17232c" stroke="none" fontFamily={hand} fontSize="25" fontWeight="700">systems-blueprint.sketch</text>
    <rect x="518" y="27" width="114" height="26" rx="13" fill="#e1f7ea" strokeWidth="2"/>
    <circle cx="534" cy="40" r="4.5" fill="#22a85b" stroke="none"/>
    <text x="583" y="45" textAnchor="middle" fill="#124d2b" stroke="none" fontFamily={hand} fontSize="18" fontWeight="700">99.95% live</text>

    {/* Column 1: Users */}
    <g transform="translate(40 158)">
      <rect x="4" y="5" width="96" height="84" rx="15" fill="#17232c" opacity=".09" stroke="none"/>
      <rect x="0" y="0" width="96" height="84" rx="15" fill="#d9f4ff"/>
      <path d="M0 24H96" strokeWidth="2.4"/>
      <circle cx="48" cy="46" r="10" fill="#fffef9" strokeWidth="2.6"/>
      <path d="M30 70c4-11 32-11 36 0" fill="#fffef9" strokeWidth="2.6"/>
      <text x="48" y="109" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="24" fontWeight="700">Users</text>
    </g>

    {/* Arrow: Users -> LB */}
    <path d="M142 200H180" strokeWidth="3" markerEnd="url(#arch-arrow)"/>

    {/* Column 2: Load Balancer */}
    <g transform="translate(186 144)">
      <rect x="4" y="5" width="100" height="112" rx="16" fill="#17232c" opacity=".09" stroke="none"/>
      <rect x="0" y="0" width="100" height="112" rx="16" fill="#ffdf73"/>
      <path d="M18 56h22l18-24h24M40 56l18 24h24" strokeWidth="3"/>
      <circle cx="20" cy="56" r="5" fill="#17232c"/>
      <circle cx="80" cy="32" r="5" fill="#17232c"/>
      <circle cx="80" cy="80" r="5" fill="#17232c"/>
      <text x="50" y="136" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="23" fontWeight="700">Load Balancer</text>
    </g>

    {/* Arrows: LB -> App Servers */}
    <path d="M292 174L334 140" strokeWidth="2.8" markerEnd="url(#arch-arrow)"/>
    <path d="M292 224L334 258" strokeWidth="2.8" markerEnd="url(#arch-arrow)"/>

    {/* Column 3: App Servers */}
    <text x="394" y="96" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="23" fontWeight="700">App Servers</text>
    <g transform="translate(340 106)">
      <rect x="4" y="5" width="108" height="72" rx="14" fill="#17232c" opacity=".09" stroke="none"/>
      <rect x="0" y="0" width="108" height="72" rx="14" fill="#dff8e8"/>
      <path d="M16 24h56M16 40h42M16 54h52" strokeWidth="2.6"/>
      <circle cx="88" cy="24" r="5.5" fill="#27b364" stroke="none"/>
      <text x="88" y="56" textAnchor="middle" fill="#14522e" stroke="none" fontFamily={hand} fontSize="18" fontWeight="700">#1</text>
    </g>
    <g transform="translate(340 218)">
      <rect x="4" y="5" width="108" height="72" rx="14" fill="#17232c" opacity=".09" stroke="none"/>
      <rect x="0" y="0" width="108" height="72" rx="14" fill="#dff8e8"/>
      <path d="M16 24h56M16 40h42M16 54h52" strokeWidth="2.6"/>
      <circle cx="88" cy="24" r="5.5" fill="#27b364" stroke="none"/>
      <text x="88" y="56" textAnchor="middle" fill="#14522e" stroke="none" fontFamily={hand} fontSize="18" fontWeight="700">#2</text>
    </g>

    {/* Arrows: App -> Cache / DB / Queue */}
    <path d="M454 134L498 118" strokeWidth="2.6" markerEnd="url(#arch-arrow)"/>
    <path d="M454 156L498 198" strokeWidth="2.6" strokeDasharray="6 5" markerEnd="url(#arch-arrow)"/>
    <path d="M454 248L498 218" strokeWidth="2.6" markerEnd="url(#arch-arrow)"/>
    <path d="M454 268L498 302" strokeWidth="2.6" strokeDasharray="6 5" markerEnd="url(#arch-arrow)"/>

    {/* Column 4: Cache */}
    <g transform="translate(504 82)">
      <rect x="3" y="4" width="124" height="62" rx="14" fill="#17232c" opacity=".09" stroke="none"/>
      <rect x="0" y="0" width="124" height="62" rx="14" fill="#ffe4d6"/>
      <path d="M26 15l-9 17h11l-5 15 15-20H27l5-12Z" fill="#ff9f43" strokeWidth="2.2"/>
      <text x="80" y="30" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="24" fontWeight="700">Cache</text>
      <text x="80" y="50" textAnchor="middle" fill="#8c3b14" stroke="none" fontFamily={hand} fontSize="17" fontWeight="700">~2 ms RAM</text>
    </g>

    {/* Column 4: Database */}
    <g transform="translate(504 166)">
      <path d="M16 16v52c0 9 92 9 92 0V16" fill="#e6dcff"/>
      <ellipse cx="62" cy="16" rx="46" ry="11" fill="#f4efff"/>
      <path d="M16 35c0 9 92 9 92 0M16 52c0 9 92 9 92 0" strokeWidth="2.2"/>
      <text x="62" y="96" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="22" fontWeight="700">Database</text>
    </g>

    {/* Column 4: Queue */}
    <g transform="translate(504 282)">
      <rect x="3" y="4" width="124" height="54" rx="13" fill="#17232c" opacity=".09" stroke="none"/>
      <rect x="0" y="0" width="124" height="54" rx="13" fill="#dceeff"/>
      <rect x="14" y="13" width="24" height="28" rx="5" fill="#fffef9" strokeWidth="2.2"/>
      <rect x="50" y="13" width="24" height="28" rx="5" fill="#fffef9" strokeWidth="2.2"/>
      <rect x="86" y="13" width="24" height="28" rx="5" fill="#ffd254" strokeWidth="2.2"/>
      <text x="62" y="76" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="22" fontWeight="700">Async Queue</text>
    </g>

    {/* Bottom-left legend pill (generous width, zero overflow) */}
    <g transform="translate(40 344)">
      <rect x="0" y="0" width="388" height="44" rx="13" fill="#fff8d6" strokeWidth="2.2" strokeDasharray="6 5"/>
      <text x="194" y="29" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="21" fontWeight="700">Cache: 2 ms  ·  DB: 40 ms  ·  Queue: async</text>
    </g>
  </svg>
}
