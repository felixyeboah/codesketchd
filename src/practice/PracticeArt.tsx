import {DiagramPaper} from '../art/DiagramPaper'
export function PracticeHeroArt({compact = false}: {compact?: boolean}) {
  return <svg
    viewBox="0 0 680 440"
    className={compact ? 'arch-compact-art' : 'arch-hero-art'}
    role="img"
    aria-label="Hand-drawn Mock Interview & Drill Arena board showing timed question cards, pillar tags, and scorecard"
  >
    <DiagramPaper title="Think it through. Then decide." number="11"/>

    {/* Left: active question card */}
    <rect x="64" y="110" width="352" height="252" rx="20" fill="#263632" opacity="0.14"/>
    <rect x="58" y="104" width="352" height="252" rx="20" fill="#ffffff" stroke="#263632" strokeWidth="2.16"/>

    {/* Scenario badge */}
    <rect x="76" y="120" width="142" height="26" rx="13" fill="#ece9f1" stroke="#263632" strokeWidth="1.44"/>
    <text x="88" y="137" fontFamily="DM Sans Variable, DM Sans, sans-serif" fontSize="11.5" fontWeight="800" fill="#263632">
      SCENARIO · CLOUD
    </text>

    {/* Question lines */}
    <text x="76" y="172" fontFamily="DM Sans Variable, DM Sans, sans-serif" fontSize="15.5" fontWeight="800" fill="#263632">
      Rolling K8s deploy triggers 502s.
    </text>
    <text x="76" y="193" fontFamily="DM Sans Variable, DM Sans, sans-serif" fontSize="14" fontWeight="600" fill="#49515a">
      What prevents the drain race?
    </text>

    {/* Choice A (dim) */}
    <rect x="76" y="210" width="316" height="36" rx="11" fill="#f7f7f2" stroke="#263632" strokeWidth="1.44"/>
    <circle cx="96" cy="228" r="10" fill="#ffffff" stroke="#263632" strokeWidth="1.3"/>
    <text x="92" y="232" fontFamily="JetBrains Mono Variable, JetBrains Mono, monospace" fontSize="11" fontWeight="800" fill="#263632">A</text>
    <text x="116" y="232" fontFamily="DM Sans Variable, DM Sans, sans-serif" fontSize="12.5" fontWeight="600" fill="#49515a">
      Delete the Service before rollout
    </text>

    {/* Choice B (highlighted right!) */}
    <rect x="76" y="254" width="316" height="40" rx="11" fill="#dff7eb" stroke="#263632" strokeWidth="1.8"/>
    <circle cx="96" cy="274" r="10.5" fill="#46c97c" stroke="#263632" strokeWidth="1.3"/>
    <path d="M91.5 274 L94.8 277.5 L101 270.5" fill="none" stroke="#263632" strokeWidth="1.58" strokeLinecap="round" strokeLinejoin="round"/>
    <text x="116" y="278" fontFamily="DM Sans Variable, DM Sans, sans-serif" fontSize="12.8" fontWeight="800" fill="#0e4727">
      Add preStop sleep before SIGTERM
    </text>

    {/* Choice C (dim) */}
    <rect x="76" y="302" width="316" height="36" rx="11" fill="#f7f7f2" stroke="#263632" strokeWidth="1.44"/>
    <circle cx="96" cy="320" r="10" fill="#ffffff" stroke="#263632" strokeWidth="1.3"/>
    <text x="92" y="324" fontFamily="JetBrains Mono Variable, JetBrains Mono, monospace" fontSize="11" fontWeight="800" fill="#263632">C</text>
    <text x="116" y="324" fontFamily="DM Sans Variable, DM Sans, sans-serif" fontSize="12.5" fontWeight="600" fill="#49515a">
      Set replicas: 1 during deploys
    </text>

    {/* Right top: Pillar readiness card */}
    <rect x="434" y="108" width="174" height="140" rx="18" fill="#263632" opacity="0.14"/>
    <rect x="428" y="104" width="174" height="140" rx="18" fill="#e2f4ff" stroke="#263632" strokeWidth="2.02"/>
    <text x="444" y="130" fontFamily="DM Sans Variable, DM Sans, sans-serif" fontSize="12.5" fontWeight="800" fill="#263632">
      7 PILLAR MIX
    </text>

    {/* Mini accuracy bars */}
    {[
      {label: 'Arch', pct: 86, y: 152, color: '#02afd2'},
      {label: 'DBs', pct: 74, y: 176, color: '#38b87c'},
      {label: 'Sec', pct: 92, y: 200, color: '#8b5cf6'},
      {label: 'K8s', pct: 80, y: 224, color: '#f59e0b'},
    ].map(row => (
      <g key={row.label}>
        <text x="444" y={row.y} fontFamily="JetBrains Mono Variable, JetBrains Mono, monospace" fontSize="11" fontWeight="600" fill="#263632">
          {row.label}
        </text>
        <rect x="480" y={row.y - 10} width="104" height="11" rx="5.5" fill="#ffffff" stroke="#263632" strokeWidth="1.2"/>
        <rect x="481.5" y={row.y - 8.5} width={Math.round(row.pct * 1.01)} height="8" rx="4" fill={row.color}/>
      </g>
    ))}

    {/* Right bottom: Weak spots + Score chip */}
    <rect x="434" y="264" width="174" height="96" rx="18" fill="#263632" opacity="0.14"/>
    <rect x="428" y="260" width="174" height="96" rx="18" fill="#fff1c2" stroke="#263632" strokeWidth="2.02"/>
    <text x="444" y="286" fontFamily="DM Sans Variable, DM Sans, sans-serif" fontSize="12" fontWeight="800" fill="#5c4200">
      LIVE DRILL SCORE
    </text>
    <text x="444" y="324" fontFamily="JetBrains Mono Variable, JetBrains Mono, monospace" fontSize="30" fontWeight="800" fill="#263632">
      90%
    </text>
    <text x="515" y="321" fontFamily="Caveat Variable, Caveat, cursive" fontSize="22" fontWeight="600" fill="#0e4727">
      9 / 10!
    </text>
    <text x="444" y="344" fontFamily="DM Sans Variable, DM Sans, sans-serif" fontSize="11.5" fontWeight="600" fill="#49515a">
      +1 weak spot cleared
    </text>
  </svg>
}
