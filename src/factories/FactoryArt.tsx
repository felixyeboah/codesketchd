import {cover, bot, shield} from '../art/TrackSketch'
import {sketch, node, paper, tile, mark, seal, sheet, lock, blue, gold, mint, lilac, coral} from '../art/ModuleSketch'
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
  if (kind === 'platform') return cover(<>
    {tile(16,63,148,28,blue)}
    {[30,60,90,120,150].map(x=><g key={x}>{node(x,77,paper,'',8)}</g>)}
    {tile(23,22,39,39,gold)}{mark(42,42,'<>',20)}{seal(90,42)}
    <path d="M118 60V23h37v37Z" fill={mint}/><path d="M131 23v14h11V23" fill={paper}/>
  </>)
  if (kind === 'agentic') return cover(<>
    {bot(48,59)}<path d="M82 56h16l-6-6m6 6-6 6"/>{sheet(104,17)}
    {tile(114,52,40,29,gold)}{mark(134,67,'{}',18)}
  </>,lilac)
  return cover(<>
    {shield(90,51,mint)}{lock(90,45)}
    {seal(34,53)}{seal(146,53,false)}
  </>,gold)

}

/** Compact hand-drawn card art per module (viewBox 160×110 matching ModuleArt). */
export function FactoryModuleArt({id}: {id: string}) {
  if (id === 'foundations-assembly-line') return sketch(<>
    {tile(12,65,136,26,blue)}
    {[29,63,97,131].map(x=><g key={x}>{node(x,78,paper,'',7)}</g>)}
    {tile(22,28,33,32,gold)}{mark(38,44,'<>')}{seal(79,44)}
    <path d="M103 59V33h34v26Z" fill={mint}/><path d="M116 33v12h8V33" fill={paper}/>
  </>)
  if (id === 'golden-paths-idp') return sketch(<>
    <path d="M23 95Q132 60 55 39L91 16Q68 41 115 49Q161 67 94 95Z" fill={gold}/>
    <path d="M58 95q77-38 27-44" strokeDasharray="6 7"/>
    <path d="M92 33V8l35 9-35 8Z" fill={coral}/>
  </>)
  if (id === 'progressive-delivery') return sketch(<>
    {[0,1,2,3].map((i)=><g key={i}>{tile(19+32*i,70-i*15,24,21+i*15,i===3?mint:blue)}</g>)}
    <path d="M21 51l66-36-14-2m14 2-4 14"/>
  </>)
  if (id === 'specs-and-context') return sketch(<>
    {sheet(30,18,blue)}{sheet(50,26)}
    <path d="M79 71l42-59 14 10-42 59-20 11Z" fill={gold}/><path d="M79 71l14 10-20 11Z" fill={paper}/><path d="M114 22l14 10"/>
  </>)
  if (id === 'sandboxes-digital-twins') return sketch(<>
    <rect x="11" y="14" width="138" height="82" rx="13" strokeDasharray="6 6" fill={paper}/>
    {[21,91].map(x=><g key={x}>{tile(x,29,48,51,x===21?blue:lilac)}<path d={`M${x+9} 41h30m-30 13h30m-30 13h18`}/></g>)}
    <path d="M80 24v61" strokeDasharray="3 6"/>
  </>)
  if (id === 'agent-orchestration') return sketch(<>
    <path d="M80 41v12H30v15m50-15v15m0-15h50v15"/>
    {node(80,25,gold,'',16)}<path d="M74 23v4m12-4v4" strokeWidth="4"/>
    {[30,80,130].map((x,i)=><g key={x}>{tile(x-19,68,38,27,[lilac,blue,mint][i])}<path d={`M${x-6} 79v5m12-5v5`} strokeWidth="4"/></g>)}
  </>)
  if (id === 'verification-holdouts') return sketch(<>
    {sheet(26,17)}{tile(77,23,53,68,lilac)}
    <path d="M88 37h28M88 49h19"/>{seal(120,78)}
  </>)
  if (id === 'fleet-security-governance') return sketch(<>
    <path d="M80 8l47 17v26q0 33-47 51-47-18-47-51V25Z" fill={mint}/>{lock(80,43)}
  </>)
  if (id === 'capstone-factory') return sketch(<>
    <path d="M20 92V22h22v31l31-21v21l32-21v60Z" fill={blue}/>
    <path d="M32 66h15v14H32zm25 0h15v14H57Z" fill={paper}/>
    <path d="M28 14q10-11 25-4m9 3h12"/>{seal(118,73)}
  </>)
  return sketch(node(80,55,paper,"?",22))
}
