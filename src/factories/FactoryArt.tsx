import type {FactoryTrackId} from './types'

const hand = 'var(--drawn)'

/** Hand-drawn sketchbook Software Factory blueprint (680×440, matching ArchHeroArt & DbHeroArt). */
export function FactoryHeroArt({compact = false}: {compact?: boolean}) {
  return <svg
    className={compact ? 'arch-card-art' : 'arch-hero-art'}
    viewBox="0 0 680 440"
    fill="none"
    stroke="#17232c"
    strokeWidth="3.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    role="img"
    aria-label="Hand-drawn Software Factory pipeline showing Spec Intake, Ephemeral Sandbox and Digital Twin, Agent Fleet, Holdout Verification Gates, and Canary Delivery"
  >
    {/* Outer blueprint frame */}
    <rect x="20" y="24" width="640" height="392" rx="24" fill="#fffef9"/>
    {/* Subtle dot grid */}
    <g fill="#19253118" stroke="none">
      {Array.from({length: 19}, (_, xi) =>
        Array.from({length: 10}, (_, yi) => (
          <circle key={`${xi}-${yi}`} cx={46 + xi * 32} cy={88 + yi * 32} r="1.7"/>
        ))
      )}
    </g>
    {/* Window chrome */}
    <circle cx="52" cy="52" r="7" fill="#ff9f7f"/>
    <circle cx="76" cy="52" r="7" fill="#ffd966"/>
    <circle cx="100" cy="52" r="7" fill="#7ee3a8"/>
    <text x="122" y="59" fill="#17232c" stroke="none" fontFamily={hand} fontSize="22" fontWeight="700">software-factory.sketch</text>
    <rect x="488" y="38" width="146" height="28" rx="14" fill="#dff8e8" strokeWidth="2.2"/>
    <circle cx="506" cy="52" r="4.5" fill="#1c8a4c" stroke="none"/>
    <text x="518" y="57" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="17" fontWeight="700">green gate · ship</text>
    <path d="M22 76h636" strokeDasharray="6 6" strokeOpacity=".26" strokeWidth="2"/>

    {/* Station 1: Spec & Context */}
    <rect x="44" y="128" width="114" height="96" rx="16" fill="#f0e8ff" strokeWidth="3"/>
    <path d="M64 156h56M64 176h74M64 196h46" strokeWidth="2.8"/>
    <circle cx="132" cy="196" r="8" fill="#ffd966" strokeWidth="2.2"/>
    <text x="101" y="249" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="22" fontWeight="700">Spec + Rules</text>

    {/* Arrow 1 -> 2 */}
    <path d="M164 176h30m-9-8 9 8-9 8" strokeWidth="3"/>

    {/* Station 2: Agent Fleet inside Isolated Sandbox */}
    <rect x="200" y="102" width="166" height="164" rx="18" fill="#e3f4ff" strokeDasharray="7 5" strokeWidth="2.6"/>
    <text x="283" y="126" textAnchor="middle" fill="#124e78" stroke="none" fontFamily={hand} fontSize="18" fontWeight="700">Sandbox + Twin</text>
    <rect x="218" y="138" width="130" height="46" rx="11" fill="#fff3c4" strokeWidth="2.6"/>
    <text x="283" y="167" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="20" fontWeight="700">Agent Fleet</text>
    <rect x="218" y="198" width="130" height="46" rx="11" fill="#dff8e8" strokeWidth="2.6"/>
    <text x="283" y="227" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="19" fontWeight="700">Twin APIs · 0ms</text>

    {/* Arrow 2 -> 3 */}
    <path d="M372 176h30m-9-8 9 8-9 8" strokeWidth="3"/>

    {/* Station 3: Holdout Verification Gates */}
    <rect x="408" y="114" width="112" height="128" rx="16" fill="#ffe7db" strokeWidth="3"/>
    <path d="M442 152l14 14 28-28" stroke="#1c8a4c" strokeWidth="3.8"/>
    <rect x="424" y="184" width="80" height="14" rx="7" fill="#fffef9" strokeWidth="2"/>
    <rect x="424" y="208" width="60" height="14" rx="7" fill="#fffef9" strokeWidth="2"/>
    <text x="464" y="266" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="22" fontWeight="700">Holdout Gates</text>

    {/* Arrow 3 -> 4 */}
    <path d="M526 176h26m-9-8 9 8-9 8" strokeWidth="3"/>

    {/* Station 4: Canary Ship */}
    <rect x="558" y="128" width="84" height="96" rx="16" fill="#dff8e8" strokeWidth="3"/>
    <path d="M582 192v-22m18 22v-36m18 36v-48" stroke="#1c8a4c" strokeWidth="4"/>
    <text x="600" y="249" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="22" fontWeight="700">Canary</text>

    {/* Bottom conveyor metrics pill */}
    <rect x="48" y="330" width="584" height="52" rx="14" fill="#fff8dc" strokeDasharray="6 5" strokeWidth="2.4"/>
    <text x="340" y="363" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="22" fontWeight="700">
      Golden Paths · Isolated Sandboxes · Hidden Holdouts · Auto-Rollback
    </text>
  </svg>
}

/** 3 Track cards for Picker Section 06 (viewBox 360×220 matching DbArt TrackCardArt). */
export function FactoryTrackArt({kind}: {kind: FactoryTrackId}) {
  if (kind === 'platform') {
    return <svg viewBox="0 0 360 220" fill="none" stroke="#17232c" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="24" y="26" width="312" height="168" rx="18" fill="#fffef9"/>
      <rect x="44" y="64" width="76" height="66" rx="12" fill="#d9f4ff" strokeWidth="2.6"/>
      <text x="82" y="103" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="21" fontWeight="700">Build</text>
      <path d="M124 97h18m-6-6 6 6-6 6" strokeWidth="2.6"/>
      <rect x="146" y="64" width="76" height="66" rx="12" fill="#ffdf73" strokeWidth="2.6"/>
      <text x="184" y="103" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="21" fontWeight="700">Verify</text>
      <path d="M226 97h18m-6-6 6 6-6 6" strokeWidth="2.6"/>
      <rect x="248" y="64" width="70" height="66" rx="12" fill="#dff8e8" strokeWidth="2.6"/>
      <text x="283" y="103" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="21" fontWeight="700">Canary</text>
      <text x="180" y="168" textAnchor="middle" fill="#124e78" stroke="none" fontFamily={hand} fontSize="21" fontWeight="700">Golden Paths · DORA · SLSA</text>
    </svg>
  }
  if (kind === 'agentic') {
    return <svg viewBox="0 0 360 220" fill="none" stroke="#17232c" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="24" y="26" width="312" height="168" rx="18" fill="#fffef9"/>
      <rect x="44" y="48" width="96" height="100" rx="12" fill="#f0e8ff" strokeWidth="2.6"/>
      <text x="92" y="84" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="20" fontWeight="700">Spec.md</text>
      <path d="M62 104h60M62 122h42" strokeWidth="2.4"/>
      <path d="M146 98h20m-6-6 6 6-6 6" strokeWidth="2.6"/>
      <rect x="172" y="48" width="144" height="100" rx="12" fill="#fff3c4" strokeDasharray="6 4" strokeWidth="2.6"/>
      <text x="244" y="80" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="19" fontWeight="700">Sandbox + Twin</text>
      <rect x="190" y="94" width="108" height="38" rx="9" fill="#d9f4ff" strokeWidth="2.2"/>
      <text x="244" y="119" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="18" fontWeight="700">Coder → Verify</text>
      <text x="180" y="177" textAnchor="middle" fill="#5b3cd6" stroke="none" fontFamily={hand} fontSize="21" fontWeight="700">Light &amp; Dark Factories</text>
    </svg>
  }
  return <svg viewBox="0 0 360 220" fill="none" stroke="#17232c" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="24" y="26" width="312" height="168" rx="18" fill="#fffef9"/>
    {/* Shield */}
    <g transform="translate(0,-8)">
      <path d="M106 54l44 16v34c0 30-19 52-44 62-25-10-44-32-44-62V70l44-16Z" fill="#dff8e8" strokeWidth="2.8"/>
      <path d="M90 106l12 12 24-26" stroke="#1c8a4c" strokeWidth="3.6"/>
    </g>
    {/* Holdout + Proxy badges */}
    <rect x="172" y="54" width="144" height="40" rx="10" fill="#ffe7db" strokeWidth="2.4"/>
    <text x="244" y="80" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="19" fontWeight="700">Hidden Holdouts</text>
    <rect x="172" y="108" width="144" height="40" rx="10" fill="#d9f4ff" strokeWidth="2.4"/>
    <text x="244" y="134" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="19" fontWeight="700">Zero-Trust Proxy</text>
    <text x="180" y="178" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="20" fontWeight="700">Audit · Egress · Risk Gates</text>
  </svg>
}

/** Compact hand-drawn card art per module (viewBox 160×110 matching ModuleArt). */
export function FactoryModuleArt({id}: {id: string}) {
  const wrap = (children: React.ReactNode) => (
    <svg className="arch-mod-art" viewBox="0 0 160 110" fill="none" stroke="#17232c" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  )
  if (id === 'foundations-assembly-line') {
    return wrap(<>
      <rect x="12" y="34" width="38" height="36" rx="8" fill="#d9f4ff"/>
      <rect x="61" y="34" width="38" height="36" rx="8" fill="#ffdf73"/>
      <rect x="110" y="34" width="38" height="36" rx="8" fill="#dff8e8"/>
      <path d="M50 52h11M99 52h11"/>
      <path d="M16 84h128" strokeDasharray="5 5"/>
    </>)
  }
  if (id === 'golden-paths-idp') {
    return wrap(<>
      <path d="M24 92 58 24h44l34 68" fill="#fff3c4"/>
      <path d="M80 28v60" strokeDasharray="6 6"/>
      <circle cx="80" cy="24" r="10" fill="#dff8e8"/>
    </>)
  }
  if (id === 'progressive-delivery') {
    return wrap(<>
      <rect x="18" y="64" width="26" height="28" rx="6" fill="#d9f4ff"/>
      <rect x="52" y="48" width="26" height="44" rx="6" fill="#ffdf73"/>
      <rect x="86" y="32" width="26" height="60" rx="6" fill="#dff8e8"/>
      <rect x="120" y="18" width="26" height="74" rx="6" fill="#7ee3a8"/>
    </>)
  }
  if (id === 'specs-and-context') {
    return wrap(<>
      <rect x="34" y="14" width="92" height="82" rx="12" fill="#f0e8ff"/>
      <path d="M52 38h56M52 56h46M52 74h34"/>
      <circle cx="110" cy="74" r="11" fill="#ffdf73"/>
      <path d="M105 74l4 4 7-8" stroke="#1c8a4c" strokeWidth="2.6"/>
    </>)
  }
  if (id === 'sandboxes-digital-twins') {
    return wrap(<>
      <rect x="14" y="18" width="132" height="74" rx="14" fill="#e3f4ff" strokeDasharray="6 4"/>
      <rect x="28" y="34" width="46" height="42" rx="8" fill="#fff3c4"/>
      <rect x="86" y="34" width="46" height="42" rx="8" fill="#dff8e8"/>
      <path d="M74 55h12"/>
    </>)
  }
  if (id === 'agent-orchestration') {
    return wrap(<>
      <circle cx="80" cy="26" r="14" fill="#ffdf73"/>
      <circle cx="34" cy="82" r="14" fill="#d9f4ff"/>
      <circle cx="80" cy="82" r="14" fill="#f0e8ff"/>
      <circle cx="126" cy="82" r="14" fill="#dff8e8"/>
      <path d="M72 38 42 70M80 40v28M88 38l30 32"/>
    </>)
  }
  if (id === 'verification-holdouts') {
    return wrap(<>
      <rect x="24" y="20" width="112" height="70" rx="14" fill="#ffe7db"/>
      <circle cx="56" cy="55" r="18" fill="#fffef9"/>
      <path d="M48 55l6 6 12-12" stroke="#1c8a4c" strokeWidth="3.2"/>
      <path d="M84 44h38M84 58h30M84 72h34"/>
    </>)
  }
  if (id === 'fleet-security-governance') {
    return wrap(<>
      <path d="M80 14l42 14v28c0 24-17 40-42 46-25-6-42-22-42-46V28l42-14Z" fill="#dff8e8"/>
      <rect x="66" y="52" width="28" height="22" rx="5" fill="#ffdf73"/>
      <path d="M72 52v-8a8 8 0 0 1 16 0v8"/>
    </>)
  }
  return wrap(<>
    <rect x="14" y="22" width="132" height="66" rx="14" fill="#f0e8ff"/>
    <circle cx="42" cy="55" r="12" fill="#d9f4ff"/>
    <circle cx="80" cy="55" r="12" fill="#ffdf73"/>
    <circle cx="118" cy="55" r="12" fill="#dff8e8"/>
    <path d="M54 55h14M92 55h14"/>
  </>)
}
