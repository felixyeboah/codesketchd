import {DiagramPaper} from '../art/DiagramPaper'
import type {FactoryTrackId} from './types'

const hand = 'var(--drawn)'

/** Hand-drawn sketchbook Software Factory blueprint (680×440, matching ArchHeroArt & DbHeroArt). */
export function FactoryHeroArt({compact = false}: {compact?: boolean}) {
  return <svg
    className={compact ? 'arch-card-art' : 'arch-hero-art'}
    viewBox="0 0 680 440"
    fill="none"
    stroke="#263632"
    strokeWidth="2.3"
    strokeLinecap="round"
    strokeLinejoin="round"
    role="img"
    aria-label="Hand-drawn Software Factory pipeline showing Spec Intake, Ephemeral Sandbox and Digital Twin, Agent Fleet, Holdout Verification Gates, and Canary Delivery"
  >
    <DiagramPaper title="From an idea to a safe release" number="06"/>

    {/* Station 1: Spec & Context */}
    <rect x="44" y="128" width="114" height="96" rx="16" fill="#ece9f1" strokeWidth="2.16"/>
    <path d="M64 156h56M64 176h74M64 196h46" strokeWidth="2.02"/>
    <circle cx="132" cy="196" r="8" fill="#e8c977" strokeWidth="1.58"/>
    <text x="101" y="249" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="22" fontWeight="600">Spec + Rules</text>

    {/* Arrow 1 -> 2 */}
    <path d="M164 176h30m-9-8 9 8-9 8" strokeWidth="2.16"/>

    {/* Station 2: Agent Fleet inside Isolated Sandbox */}
    <rect x="200" y="102" width="166" height="164" rx="18" fill="#e7efec" strokeDasharray="7 5" strokeWidth="1.87"/>
    <text x="283" y="126" textAnchor="middle" fill="#124e78" stroke="none" fontFamily={hand} fontSize="18" fontWeight="600">Sandbox + Twin</text>
    <rect x="218" y="138" width="130" height="46" rx="11" fill="#f6e9be" strokeWidth="1.87"/>
    <text x="283" y="167" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="20" fontWeight="600">Agent Fleet</text>
    <rect x="218" y="198" width="130" height="46" rx="11" fill="#e5eedf" strokeWidth="1.87"/>
    <text x="283" y="227" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="19" fontWeight="600">Twin APIs · 0ms</text>

    {/* Arrow 2 -> 3 */}
    <path d="M372 176h30m-9-8 9 8-9 8" strokeWidth="2.16"/>

    {/* Station 3: Holdout Verification Gates */}
    <rect x="408" y="114" width="112" height="128" rx="16" fill="#f2e2d5" strokeWidth="2.16"/>
    <path d="M442 152l14 14 28-28" stroke="#1c8a4c" strokeWidth="2.74"/>
    <rect x="424" y="184" width="80" height="14" rx="7" fill="#fffdf6" strokeWidth="1.44"/>
    <rect x="424" y="208" width="60" height="14" rx="7" fill="#fffdf6" strokeWidth="1.44"/>
    <text x="464" y="266" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="22" fontWeight="600">Holdout Gates</text>

    {/* Arrow 3 -> 4 */}
    <path d="M526 176h26m-9-8 9 8-9 8" strokeWidth="2.16"/>

    {/* Station 4: Canary Ship */}
    <rect x="558" y="128" width="84" height="96" rx="16" fill="#e5eedf" strokeWidth="2.16"/>
    <path d="M582 192v-22m18 22v-36m18 36v-48" stroke="#1c8a4c" strokeWidth="2.88"/>
    <text x="600" y="249" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="22" fontWeight="600">Canary</text>

    {/* Bottom conveyor metrics pill */}
    <path d="M60 324H620" stroke="#dcded3" strokeWidth="1.2"/>
    <text x="340" y="363" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="22" fontWeight="600">
      Golden Paths · Isolated Sandboxes · Hidden Holdouts · Auto-Rollback
    </text>
  </svg>
}

/** 3 Track cards for Picker Section 06 (viewBox 360×220 matching DbArt TrackCardArt). */
export function FactoryTrackArt({kind}: {kind: FactoryTrackId}) {
  if (kind === 'platform') {
    return <svg viewBox="0 0 360 220" fill="none" stroke="#263632" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="24" y="26" width="312" height="168" rx="8" fill="#fffdf6" stroke="#c9cdc3" strokeWidth="1.2"/>
      <rect x="44" y="64" width="76" height="66" rx="12" fill="#e7efec" strokeWidth="1.87"/>
      <text x="82" y="103" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="21" fontWeight="600">Build</text>
      <path d="M124 97h18m-6-6 6 6-6 6" strokeWidth="1.87"/>
      <rect x="146" y="64" width="76" height="66" rx="12" fill="#e8c977" strokeWidth="1.87"/>
      <text x="184" y="103" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="21" fontWeight="600">Verify</text>
      <path d="M226 97h18m-6-6 6 6-6 6" strokeWidth="1.87"/>
      <rect x="248" y="64" width="70" height="66" rx="12" fill="#e5eedf" strokeWidth="1.87"/>
      <text x="283" y="103" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="21" fontWeight="600">Canary</text>
      <text x="180" y="168" textAnchor="middle" fill="#124e78" stroke="none" fontFamily={hand} fontSize="21" fontWeight="600">Golden Paths · DORA · SLSA</text>
    </svg>
  }
  if (kind === 'agentic') {
    return <svg viewBox="0 0 360 220" fill="none" stroke="#263632" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="24" y="26" width="312" height="168" rx="8" fill="#fffdf6" stroke="#c9cdc3" strokeWidth="1.2"/>
      <rect x="44" y="48" width="96" height="100" rx="12" fill="#ece9f1" strokeWidth="1.87"/>
      <text x="92" y="84" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="20" fontWeight="600">Spec.md</text>
      <path d="M62 104h60M62 122h42" strokeWidth="1.73"/>
      <path d="M146 98h20m-6-6 6 6-6 6" strokeWidth="1.87"/>
      <rect x="172" y="48" width="144" height="100" rx="12" fill="#f6e9be" strokeDasharray="6 4" strokeWidth="1.87"/>
      <text x="244" y="80" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="19" fontWeight="600">Sandbox + Twin</text>
      <rect x="190" y="94" width="108" height="38" rx="9" fill="#e7efec" strokeWidth="1.58"/>
      <text x="244" y="119" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="18" fontWeight="600">Coder → Verify</text>
      <text x="180" y="177" textAnchor="middle" fill="#5b3cd6" stroke="none" fontFamily={hand} fontSize="21" fontWeight="600">Light &amp; Dark Factories</text>
    </svg>
  }
  return <svg viewBox="0 0 360 220" fill="none" stroke="#263632" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="24" y="26" width="312" height="168" rx="8" fill="#fffdf6" stroke="#c9cdc3" strokeWidth="1.2"/>
    {/* Shield */}
    <g transform="translate(0,-8)">
      <path d="M106 54l44 16v34c0 30-19 52-44 62-25-10-44-32-44-62V70l44-16Z" fill="#e5eedf" strokeWidth="2.02"/>
      <path d="M90 106l12 12 24-26" stroke="#1c8a4c" strokeWidth="2.59"/>
    </g>
    {/* Holdout + Proxy badges */}
    <rect x="172" y="54" width="144" height="40" rx="10" fill="#f2e2d5" strokeWidth="1.73"/>
    <text x="244" y="80" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="19" fontWeight="600">Hidden Holdouts</text>
    <rect x="172" y="108" width="144" height="40" rx="10" fill="#e7efec" strokeWidth="1.73"/>
    <text x="244" y="134" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="19" fontWeight="600">Zero-Trust Proxy</text>
    <text x="180" y="178" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="20" fontWeight="600">Audit · Egress · Risk Gates</text>
  </svg>
}

/** Compact hand-drawn card art per module (viewBox 160×110 matching ModuleArt). */
export function FactoryModuleArt({id}: {id: string}) {
  const wrap = (children: React.ReactNode) => (
    <svg className="arch-mod-art" viewBox="0 0 160 110" fill="none" stroke="#263632" strokeWidth="2.02" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  )
  if (id === 'foundations-assembly-line') {
    return wrap(<>
      <rect x="12" y="34" width="38" height="36" rx="8" fill="#e7efec"/>
      <rect x="61" y="34" width="38" height="36" rx="8" fill="#e8c977"/>
      <rect x="110" y="34" width="38" height="36" rx="8" fill="#e5eedf"/>
      <path d="M50 52h11M99 52h11"/>
      <path d="M16 84h128" strokeDasharray="5 5"/>
    </>)
  }
  if (id === 'golden-paths-idp') {
    return wrap(<>
      <path d="M24 92 58 24h44l34 68" fill="#f6e9be"/>
      <path d="M80 28v60" strokeDasharray="6 6"/>
      <circle cx="80" cy="24" r="10" fill="#e5eedf"/>
    </>)
  }
  if (id === 'progressive-delivery') {
    return wrap(<>
      <rect x="18" y="64" width="26" height="28" rx="6" fill="#e7efec"/>
      <rect x="52" y="48" width="26" height="44" rx="6" fill="#e8c977"/>
      <rect x="86" y="32" width="26" height="60" rx="6" fill="#e5eedf"/>
      <rect x="120" y="18" width="26" height="74" rx="6" fill="#7ee3a8"/>
    </>)
  }
  if (id === 'specs-and-context') {
    return wrap(<>
      <rect x="34" y="14" width="92" height="82" rx="12" fill="#ece9f1"/>
      <path d="M52 38h56M52 56h46M52 74h34"/>
      <circle cx="110" cy="74" r="11" fill="#e8c977"/>
      <path d="M105 74l4 4 7-8" stroke="#1c8a4c" strokeWidth="1.87"/>
    </>)
  }
  if (id === 'sandboxes-digital-twins') {
    return wrap(<>
      <rect x="14" y="18" width="132" height="74" rx="14" fill="#e7efec" strokeDasharray="6 4"/>
      <rect x="28" y="34" width="46" height="42" rx="8" fill="#f6e9be"/>
      <rect x="86" y="34" width="46" height="42" rx="8" fill="#e5eedf"/>
      <path d="M74 55h12"/>
    </>)
  }
  if (id === 'agent-orchestration') {
    return wrap(<>
      <circle cx="80" cy="26" r="14" fill="#e8c977"/>
      <circle cx="34" cy="82" r="14" fill="#e7efec"/>
      <circle cx="80" cy="82" r="14" fill="#ece9f1"/>
      <circle cx="126" cy="82" r="14" fill="#e5eedf"/>
      <path d="M72 38 42 70M80 40v28M88 38l30 32"/>
    </>)
  }
  if (id === 'verification-holdouts') {
    return wrap(<>
      <rect x="24" y="20" width="112" height="70" rx="14" fill="#f2e2d5"/>
      <circle cx="56" cy="55" r="18" fill="#fffdf6"/>
      <path d="M48 55l6 6 12-12" stroke="#1c8a4c" strokeWidth="2.3"/>
      <path d="M84 44h38M84 58h30M84 72h34"/>
    </>)
  }
  if (id === 'fleet-security-governance') {
    return wrap(<>
      <path d="M80 14l42 14v28c0 24-17 40-42 46-25-6-42-22-42-46V28l42-14Z" fill="#e5eedf"/>
      <rect x="66" y="52" width="28" height="22" rx="5" fill="#e8c977"/>
      <path d="M72 52v-8a8 8 0 0 1 16 0v8"/>
    </>)
  }
  return wrap(<>
    <rect x="14" y="22" width="132" height="66" rx="14" fill="#ece9f1"/>
    <circle cx="42" cy="55" r="12" fill="#e7efec"/>
    <circle cx="80" cy="55" r="12" fill="#e8c977"/>
    <circle cx="118" cy="55" r="12" fill="#e5eedf"/>
    <path d="M54 55h14M92 55h14"/>
  </>)
}
