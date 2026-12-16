import {hand} from '../hand'

/** Hand-drawn hero blueprint comparing Relational Tables (SQL/Postgres/SQLite) vs Non-Relational Documents (MongoDB). */
export function DbHeroArt() {
  return <svg
    className="hero-art arch-hero-art"
    viewBox="0 0 680 440"
    fill="none"
    stroke="#17232c"
    strokeWidth="3.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    role="img"
    aria-label="A hand-drawn diagram comparing Relational SQL tables (PostgreSQL and SQLite) with Non-Relational JSON documents (MongoDB)"
  >
    <defs>
      <pattern id="db-dots" width="18" height="18" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1.2" fill="#17232c" opacity=".14"/>
      </pattern>
    </defs>

    {/* Offset shadow & frame */}
    <rect x="26" y="28" width="636" height="394" rx="24" fill="#17232c" opacity=".12" stroke="none"/>
    <rect x="16" y="18" width="636" height="394" rx="24" fill="#fffef9" strokeWidth="3.6"/>
    <rect x="18" y="62" width="632" height="348" rx="22" fill="url(#db-dots)" stroke="none"/>

    {/* Window top bar */}
    <path d="M16 62H652" stroke="#17232c" strokeWidth="2.2" strokeDasharray="6 6" opacity=".32"/>
    <circle cx="44" cy="40" r="6.5" fill="#ff8f73" strokeWidth="2.2"/>
    <circle cx="67" cy="40" r="6.5" fill="#ffd254" strokeWidth="2.2"/>
    <circle cx="90" cy="40" r="6.5" fill="#7be0a5" strokeWidth="2.2"/>
    <text x="114" y="47" fill="#17232c" stroke="none" fontFamily={hand} fontSize="25" fontWeight="700">databases-map.sketch</text>

    {/* Left panel: Relational Tables */}
    <g transform="translate(40 84)">
      <rect x="0" y="0" width="276" height="246" rx="18" fill="#e6f2ff" strokeWidth="3"/>
      <text x="138" y="32" textAnchor="middle" fill="#124e78" stroke="none" fontFamily={hand} fontSize="25" fontWeight="700">Relational (SQL)</text>
      {/* Table 1: customers */}
      <rect x="18" y="48" width="240" height="72" rx="10" fill="#fffef9" strokeWidth="2.4"/>
      <path d="M18 72h240M72 48v72" strokeWidth="2"/>
      <text x="45" y="66" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="17" fontWeight="700">id</text>
      <text x="165" y="66" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="17" fontWeight="700">customers.name</text>
      <text x="45" y="96" textAnchor="middle" fill="#1d4f9c" stroke="none" fontFamily={hand} fontSize="18" fontWeight="700">#1</text>
      <text x="165" y="96" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="18" fontWeight="700">Ama · Accra</text>

      {/* Foreign key link arrow */}
      <path d="M45 120v24" stroke="#1d4f9c" strokeWidth="2.6" strokeDasharray="4 4"/>
      <text x="138" y="138" textAnchor="middle" fill="#1d4f9c" stroke="none" fontFamily={hand} fontSize="17" fontWeight="700">FOREIGN KEY JOIN</text>

      {/* Table 2: orders */}
      <rect x="18" y="148" width="240" height="78" rx="10" fill="#fffef9" strokeWidth="2.4"/>
      <path d="M18 172h240M84 148v78" strokeWidth="2"/>
      <text x="51" y="166" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="17" fontWeight="700">cust_id</text>
      <text x="171" y="166" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="17" fontWeight="700">orders.drink</text>
      <text x="51" y="198" textAnchor="middle" fill="#1d4f9c" stroke="none" fontFamily={hand} fontSize="18" fontWeight="700">#1</text>
      <text x="171" y="198" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="18" fontWeight="700">2× Matcha · 800c</text>
    </g>

    {/* VS badge in middle */}
    <circle cx="334" cy="206" r="24" fill="#ffd254" strokeWidth="3"/>
    <text x="334" y="214" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="22" fontWeight="700">vs</text>

    {/* Right panel: Non-Relational Document */}
    <g transform="translate(352 84)">
      <rect x="0" y="0" width="276" height="246" rx="18" fill="#ffe9dc" strokeWidth="3"/>
      <text x="138" y="32" textAnchor="middle" fill="#8a3912" stroke="none" fontFamily={hand} fontSize="25" fontWeight="700">Non-Relational (NoSQL)</text>
      <rect x="18" y="48" width="240" height="178" rx="12" fill="#fffef9" strokeWidth="2.4"/>
      <text x="34" y="76" fill="#8a3912" stroke="none" fontFamily={hand} fontSize="20" fontWeight="700">{'{'}</text>
      <text x="48" y="100" fill="#17232c" stroke="none" fontFamily={hand} fontSize="19" fontWeight="700">customer: "Ama",</text>
      <text x="48" y="124" fill="#17232c" stroke="none" fontFamily={hand} fontSize="19" fontWeight="700">items: [</text>
      <text x="64" y="148" fill="#1d6a3e" stroke="none" fontFamily={hand} fontSize="18" fontWeight="700">{'{ drink: "Matcha", cups: 2 }'}</text>
      <text x="64" y="172" fill="#1d6a3e" stroke="none" fontFamily={hand} fontSize="18" fontWeight="700">{'{ drink: "Bun", warm: true }'}</text>
      <text x="48" y="194" fill="#17232c" stroke="none" fontFamily={hand} fontSize="19" fontWeight="700">]</text>
      <text x="34" y="214" fill="#8a3912" stroke="none" fontFamily={hand} fontSize="20" fontWeight="700">{'}'}</text>
    </g>

    {/* Bottom legend strip */}
    <g transform="translate(40 348)">
      <rect x="0" y="0" width="588" height="44" rx="13" fill="#fff8d6" strokeWidth="2.2" strokeDasharray="6 5"/>
      <text x="294" y="29" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="21" fontWeight="700">SQL · PostgreSQL (Server) · SQLite (Embedded) · MongoDB (Documents)</text>
    </g>
  </svg>
}

/** Compact hand-drawn scene art for Picker cards (System Design & Databases). */
export function TrackCardArt({kind}: {kind: 'backend' | 'frontend' | 'sql' | 'postgresql' | 'sqlite' | 'mongodb'}) {
  if (kind === 'backend') {
    return <svg viewBox="0 0 360 220" fill="none" stroke="#17232c" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="20" y="24" width="320" height="172" rx="18" fill="#fffef9"/>
      <path d="M20 56h320" strokeWidth="2" strokeDasharray="5 5" opacity=".35"/>
      <text x="38" y="45" fill="#17232c" stroke="none" fontFamily={hand} fontSize="20" fontWeight="700">backend-design.sketch</text>
      <rect x="36" y="76" width="76" height="96" rx="12" fill="#ffdf73"/>
      <text x="74" y="114" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="19" fontWeight="700">API</text>
      <text x="74" y="138" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="16" fontWeight="700">Auth·429</text>
      <path d="M114 106h24M114 142h24" strokeWidth="2.6"/>
      <rect x="140" y="76" width="84" height="44" rx="10" fill="#dff8e8"/>
      <text x="182" y="104" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="18" fontWeight="700">Idempotent</text>
      <rect x="140" y="130" width="84" height="42" rx="10" fill="#dceeff"/>
      <text x="182" y="157" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="18" fontWeight="700">Outbox</text>
      <path d="M226 98h20M226 151h20" strokeWidth="2.6"/>
      <rect x="248" y="76" width="76" height="96" rx="12" fill="#e6dcff"/>
      <text x="286" y="116" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="19" fontWeight="700">Fan-out</text>
      <text x="286" y="140" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="16" fontWeight="700">&amp; Search</text>
    </svg>
  }
  if (kind === 'frontend') {
    return <svg viewBox="0 0 360 220" fill="none" stroke="#17232c" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="20" y="24" width="320" height="172" rx="18" fill="#fffef9"/>
      <path d="M20 56h320" strokeWidth="2" strokeDasharray="5 5" opacity=".35"/>
      <circle cx="42" cy="40" r="5" fill="#ff8f73" strokeWidth="2"/><circle cx="60" cy="40" r="5" fill="#ffd254" strokeWidth="2"/><circle cx="78" cy="40" r="5" fill="#7be0a5" strokeWidth="2"/>
      <text x="98" y="45" fill="#17232c" stroke="none" fontFamily={hand} fontSize="20" fontWeight="700">frontend-design.sketch</text>
      <rect x="36" y="72" width="136" height="106" rx="12" fill="#f0e9ff"/>
      <rect x="48" y="84" width="112" height="22" rx="6" fill="#fffef9" strokeWidth="2.2"/>
      <rect x="48" y="114" width="52" height="52" rx="6" fill="#ffdf73" strokeWidth="2.2"/>
      <rect x="108" y="114" width="52" height="52" rx="6" fill="#dff8e8" strokeWidth="2.2"/>
      <rect x="186" y="72" width="138" height="48" rx="10" fill="#ffe4d6"/>
      <text x="255" y="102" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="19" fontWeight="700">LCP · CLS · INP</text>
      <rect x="186" y="130" width="138" height="48" rx="10" fill="#d9f4ff"/>
      <text x="255" y="160" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="19" fontWeight="700">Optimistic · 60 FPS</text>
    </svg>
  }
  if (kind === 'sql') {
    return <svg viewBox="0 0 360 220" fill="none" stroke="#17232c" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="24" y="26" width="312" height="168" rx="18" fill="#fffef9"/>
      <rect x="40" y="44" width="126" height="100" rx="10" fill="#d9f4ff" strokeWidth="2.6"/>
      <path d="M40 70h126M40 96h126M40 120h126M84 44v100" strokeWidth="2"/>
      <text x="103" y="63" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="18" fontWeight="700">customers</text>
      <rect x="194" y="44" width="126" height="100" rx="10" fill="#ffdf73" strokeWidth="2.6"/>
      <path d="M194 70h126M194 96h126M194 120h126M238 44v100" strokeWidth="2"/>
      <text x="257" y="63" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="18" fontWeight="700">orders</text>
      <path d="M168 94h24" stroke="#1d4f9c" strokeWidth="3.5"/>
      <text x="180" y="177" textAnchor="middle" fill="#1d4f9c" stroke="none" fontFamily={hand} fontSize="24" fontWeight="700">SELECT · JOIN · ACID</text>
    </svg>
  }
  if (kind === 'postgresql') {
    return <svg viewBox="0 0 360 220" fill="none" stroke="#17232c" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="24" y="26" width="312" height="168" rx="18" fill="#fffef9"/>
      {/* Cylinder */}
      <path d="M56 66v74c0 12 84 12 84 0V66" fill="#9bc2ff"/>
      <ellipse cx="98" cy="66" rx="42" ry="13" fill="#dceaff"/>
      <path d="M56 92c0 12 84 12 84 0M56 116c0 12 84 12 84 0" strokeWidth="2.4"/>
      {/* Feature badges */}
      <rect x="164" y="48" width="150" height="32" rx="9" fill="#e6dcff" strokeWidth="2.4"/>
      <text x="239" y="70" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="19" fontWeight="700">MVCC · Zero Read Lock</text>
      <rect x="164" y="90" width="150" height="32" rx="9" fill="#dff8e8" strokeWidth="2.4"/>
      <text x="239" y="112" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="19" fontWeight="700">B-Tree + GIN + JSONB</text>
      <rect x="164" y="132" width="150" height="32" rx="9" fill="#ffdf73" strokeWidth="2.4"/>
      <text x="239" y="154" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="19" fontWeight="700">WAL Crash Recovery</text>
    </svg>
  }
  if (kind === 'sqlite') {
    return <svg viewBox="0 0 360 220" fill="none" stroke="#17232c" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="24" y="26" width="312" height="168" rx="18" fill="#fffef9"/>
      {/* Single .db file */}
      <path d="M62 48h64l24 24v94H62Z" fill="#7ee3b8"/>
      <path d="M126 48v24h24" fill="#d9f6ec"/>
      <text x="106" y="118" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="30" fontWeight="700">.db</text>
      <text x="106" y="146" textAnchor="middle" fill="#124e35" stroke="none" fontFamily={hand} fontSize="18" fontWeight="700">1 file</text>
      <rect x="174" y="54" width="140" height="44" rx="11" fill="#fff4c4" strokeWidth="2.4"/>
      <text x="244" y="82" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="20" fontWeight="700">0.05 ms in-process</text>
      <rect x="174" y="112" width="140" height="44" rx="11" fill="#d9f4ff" strokeWidth="2.4"/>
      <text x="244" y="140" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="20" fontWeight="700">WAL + STRICT + FTS5</text>
    </svg>
  }
  // mongodb
  return <svg viewBox="0 0 360 220" fill="none" stroke="#17232c" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="24" y="26" width="312" height="168" rx="18" fill="#fffef9"/>
    {/* Document card */}
    <rect x="40" y="44" width="150" height="132" rx="12" fill="#ffe4d6" strokeWidth="2.6"/>
    <text x="54" y="72" fill="#8a3912" stroke="none" fontFamily={hand} fontSize="19" fontWeight="700">{'{ _id: "675f...",'}</text>
    <text x="62" y="98" fill="#17232c" stroke="none" fontFamily={hand} fontSize="18" fontWeight="700">items: [ ... ],</text>
    <text x="62" y="124" fill="#17232c" stroke="none" fontFamily={hand} fontSize="18" fontWeight="700">total: 1050</text>
    <text x="54" y="152" fill="#8a3912" stroke="none" fontFamily={hand} fontSize="19" fontWeight="700">{'}'}</text>
    {/* Leaf & pipeline */}
    <rect x="204" y="50" width="116" height="50" rx="11" fill="#dff8e8" strokeWidth="2.4"/>
    <text x="262" y="81" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="19" fontWeight="700">BSON Docs</text>
    <rect x="204" y="114" width="116" height="52" rx="11" fill="#e6dcff" strokeWidth="2.4"/>
    <text x="262" y="146" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="16.5" fontWeight="700">$match → $group</text>
  </svg>
}
