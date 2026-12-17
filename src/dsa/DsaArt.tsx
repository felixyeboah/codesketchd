import {DiagramPaper} from '../art/DiagramPaper'
import type {DsaTrackId} from './types'

const hand = 'var(--drawn)'

/** Hand-drawn sketchbook Visual DSA blueprint (680×440, matching ArchHeroArt/AiHeroArt). */
export function DsaHeroArt({compact = false}: {compact?: boolean}) {
  return <svg
    className={compact ? 'arch-card-art' : 'arch-hero-art'}
    viewBox="0 0 680 440"
    fill="none"
    stroke="#263632"
    strokeWidth="2.3"
    strokeLinecap="round"
    strokeLinejoin="round"
    role="img"
    aria-label="Hand-drawn Data Structures and Algorithms sketchbook showing an array sliding window, a balanced binary search tree, and a weighted shortest-path graph"
  >
    <DiagramPaper title="Find the path. See the pattern." number="08"/>

    {/* Panel 1: Sliding Window Array */}
    <path d="M56 140h160" stroke="#dcded3" strokeWidth="1.2"/>
    <text x="136" y="128" textAnchor="middle" fill="#124e78" stroke="none" fontFamily={hand} fontSize="19" fontWeight="600">Sliding Window</text>
    <rect x="86" y="148" width="82" height="50" rx="10" fill="#f6e9be" stroke="#d97706" strokeDasharray="5 4" strokeWidth="1.73"/>
    {[
      {x: 54, v: '2', hi: false},
      {x: 92, v: '5', hi: true},
      {x: 130, v: '4', hi: true},
      {x: 168, v: '1', hi: false},
    ].map(c => (
      <g key={c.x}>
        <rect x={c.x} y="156" width="32" height="34" rx="7" fill={c.hi ? '#e8c977' : '#fffdf6'} strokeWidth="1.58"/>
        <text x={c.x + 16} y="179" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="19" fontWeight="600">{c.v}</text>
      </g>
    ))}
    <text x="108" y="220" textAnchor="middle" fill="#8a3912" stroke="none" fontFamily={hand} fontSize="18" fontWeight="600">L↑</text>
    <text x="146" y="220" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="18" fontWeight="600">R↑</text>
    <rect x="64" y="242" width="144" height="34" rx="10" fill="#fffdf6" strokeWidth="1.58"/>
    <text x="136" y="265" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="18" fontWeight="600">sum = 9 · O(n)</text>

    {/* Panel 2: Binary Search Tree */}
    <path d="M260 140h160" stroke="#dcded3" strokeWidth="1.2"/>
    <text x="340" y="128" textAnchor="middle" fill="#462bb0" stroke="none" fontFamily={hand} fontSize="19" fontWeight="600">Binary search tree</text>
    <path d="M340 166l-42 38M340 166l42 38M298 204l-24 40M298 204l24 40M382 204l24 40" strokeWidth="1.87"/>
    <circle cx="340" cy="164" r="19" fill="#e8c977" strokeWidth="1.87"/>
    <text x="340" y="171" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="18" fontWeight="600">12</text>
    <circle cx="298" cy="208" r="17" fill="#e5eedf" strokeWidth="1.73"/>
    <text x="298" y="214" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="17" fontWeight="600">7</text>
    <circle cx="382" cy="208" r="17" fill="#fffdf6" strokeWidth="1.73"/>
    <text x="382" y="214" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="17" fontWeight="600">19</text>
    <circle cx="274" cy="252" r="15" fill="#fffdf6" strokeWidth="1.58"/>
    <text x="274" y="258" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="16" fontWeight="600">3</text>
    <circle cx="322" cy="252" r="15" fill="#e5eedf" strokeWidth="1.58"/>
    <text x="322" y="258" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="16" fontWeight="600">9</text>
    <circle cx="406" cy="252" r="15" fill="#fffdf6" strokeWidth="1.58"/>
    <text x="406" y="258" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="16" fontWeight="600">25</text>

    {/* Panel 3: Weighted Graph & DP */}
    <path d="M464 140h160" stroke="#dcded3" strokeWidth="1.2"/>
    <text x="544" y="128" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="19" fontWeight="600">Shortest path</text>
    <path d="M490 176l54-18M544 158l54 32M490 176l34 62M524 238l74-48" strokeWidth="1.73" strokeOpacity=".45"/>
    <path d="M490 176l54-18 54 32" stroke="#1c8a4c" strokeWidth="2.88"/>
    <circle cx="490" cy="176" r="17" fill="#e8c977" strokeWidth="1.8"/>
    <text x="490" y="182" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="17" fontWeight="600">A</text>
    <circle cx="544" cy="158" r="17" fill="#e5eedf" strokeWidth="1.8"/>
    <text x="544" y="164" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="17" fontWeight="600">B</text>
    <circle cx="598" cy="190" r="17" fill="#e8c977" strokeWidth="1.8"/>
    <text x="598" y="196" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="17" fontWeight="600">D</text>
    <circle cx="524" cy="238" r="16" fill="#fffdf6" strokeWidth="1.66"/>
    <text x="524" y="244" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="16" fontWeight="600">C</text>
    <text x="515" y="156" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="16" fontWeight="600">2</text>
    <text x="574" y="165" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="16" fontWeight="600">3</text>
    <rect x="472" y="264" width="144" height="26" rx="8" fill="#fffdf6" strokeWidth="1.44"/>
    <text x="544" y="282" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="16" fontWeight="600">A→B→D = 5</text>

    {/* Bottom strip */}
    <path d="M60 324H620" stroke="#dcded3" strokeWidth="1.2"/>
    <text x="340" y="363" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="22" fontWeight="600">
      Interactive Steppers · Python · TS · Go · Rust · C++
    </text>
  </svg>
}

/** 3 Track cards for Picker Section 08 (viewBox 360×220). */
export function DsaTrackArt({kind}: {kind: DsaTrackId}) {
  if (kind === 'linear') {
    return <svg viewBox="0 0 360 220" fill="none" stroke="#263632" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="24" y="26" width="312" height="168" rx="8" fill="#fffdf6" stroke="#c9cdc3" strokeWidth="1.2"/>
      <rect x="108" y="48" width="144" height="54" rx="11" fill="#f6e9be" stroke="#d97706" strokeDasharray="5 4" strokeWidth="1.73"/>
      {[
        {x: 48, v: '3', hi: false},
        {x: 116, v: '8', hi: true},
        {x: 184, v: '5', hi: true},
        {x: 252, v: '2', hi: false},
      ].map(c => (
        <g key={c.x}>
          <rect x={c.x} y="56" width="56" height="38" rx="8" fill={c.hi ? '#e8c977' : '#e7efec'} strokeWidth="1.73"/>
          <text x={c.x + 28} y="82" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="22" fontWeight="600">{c.v}</text>
        </g>
      ))}
      <rect x="54" y="118" width="112" height="30" rx="8" fill="#e5eedf" strokeWidth="1.58"/>
      <text x="110" y="139" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="18" fontWeight="600">O(1) Lookup</text>
      <rect x="178" y="118" width="128" height="30" rx="8" fill="#ece9f1" strokeWidth="1.58"/>
      <text x="242" y="139" textAnchor="middle" fill="#462bb0" stroke="none" fontFamily={hand} fontSize="18" fontWeight="600">Window O(n)</text>
      <text x="180" y="177" textAnchor="middle" fill="#124e78" stroke="none" fontFamily={hand} fontSize="20" fontWeight="600">Big-O · Arrays · Hash Maps</text>
    </svg>
  }
  if (kind === 'trees-heaps') {
    return <svg viewBox="0 0 360 220" fill="none" stroke="#263632" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="24" y="26" width="312" height="168" rx="8" fill="#fffdf6" stroke="#c9cdc3" strokeWidth="1.2"/>
      <path d="M132 72l-44 44M132 72l44 44" strokeWidth="2.02"/>
      <circle cx="132" cy="70" r="22" fill="#e8c977" strokeWidth="1.87"/>
      <text x="132" y="77" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="20" fontWeight="600">10</text>
      <circle cx="88" cy="118" r="19" fill="#e5eedf" strokeWidth="1.73"/>
      <text x="88" y="124" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="19" fontWeight="600">4</text>
      <circle cx="176" cy="118" r="19" fill="#e7efec" strokeWidth="1.73"/>
      <text x="176" y="124" textAnchor="middle" fill="#124e78" stroke="none" fontFamily={hand} fontSize="19" fontWeight="600">15</text>
      <rect x="218" y="54" width="96" height="34" rx="9" fill="#ece9f1" strokeWidth="1.58"/>
      <text x="266" y="77" textAnchor="middle" fill="#462bb0" stroke="none" fontFamily={hand} fontSize="18" fontWeight="600">LRU O(1)</text>
      <rect x="218" y="98" width="96" height="34" rx="9" fill="#f2e2d5" strokeWidth="1.58"/>
      <text x="266" y="121" textAnchor="middle" fill="#8a3912" stroke="none" fontFamily={hand} fontSize="18" fontWeight="600">Min-Heap</text>
      <text x="180" y="177" textAnchor="middle" fill="#462bb0" stroke="none" fontFamily={hand} fontSize="20" fontWeight="600">LRU · BST · Heaps · Tries</text>
    </svg>
  }
  return <svg viewBox="0 0 360 220" fill="none" stroke="#263632" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="24" y="26" width="312" height="168" rx="8" fill="#fffdf6" stroke="#c9cdc3" strokeWidth="1.2"/>
    <path d="M74 96l52-28 56 32" stroke="#1c8a4c" strokeWidth="2.88"/>
    <path d="M74 96l52 34 56-30" strokeWidth="1.73" strokeOpacity=".45"/>
    <circle cx="74" cy="96" r="18" fill="#e8c977" strokeWidth="1.8"/>
    <text x="74" y="102" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="18" fontWeight="600">S</text>
    <circle cx="126" cy="68" r="18" fill="#e5eedf" strokeWidth="1.8"/>
    <text x="126" y="74" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="18" fontWeight="600">B</text>
    <circle cx="182" cy="100" r="18" fill="#e8c977" strokeWidth="1.8"/>
    <text x="182" y="106" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="18" fontWeight="600">T</text>
    <circle cx="126" cy="130" r="16" fill="#fffdf6" strokeWidth="1.58"/>
    <text x="126" y="136" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="16" fontWeight="600">C</text>
    <rect x="218" y="54" width="96" height="34" rx="9" fill="#e5eedf" strokeWidth="1.58"/>
    <text x="266" y="77" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="18" fontWeight="600">Dijkstra</text>
    <rect x="218" y="98" width="96" height="34" rx="9" fill="#f6e9be" strokeWidth="1.58"/>
    <text x="266" y="121" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="18" fontWeight="600">DP Table</text>
    <text x="180" y="177" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="20" fontWeight="600">BFS/DFS · Shortest path</text>
  </svg>
}

/** Compact hand-drawn card art per DSA module (viewBox 160×110). */
export function DsaModuleArt({id}: {id: string}) {
  const wrap = (children: React.ReactNode) => (
    <svg className="arch-mod-art" viewBox="0 0 160 110" fill="none" stroke="#263632" strokeWidth="2.02" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  )
  if (id === 'big-o-complexity') {
    return wrap(<>
      <path d="M24 88h114M24 88V20" strokeWidth="1.87"/>
      <path d="M26 84c36-2 72-4 106-8" stroke="#1c8a4c" strokeWidth="2.16"/>
      <path d="M26 84c30-16 64-32 106-52" stroke="#2563eb" strokeWidth="2.16"/>
      <path d="M26 84c40-2 68-14 90-62" stroke="#dc2626" strokeWidth="2.16"/>
    </>)
  }
  if (id === 'arrays-two-pointers') {
    return wrap(<>
      <rect x="44" y="34" width="72" height="38" rx="9" fill="#f6e9be" stroke="#d97706" strokeDasharray="4 4"/>
      {[16, 48, 80, 112].map((x, i) => (
        <rect key={x} x={x} y="40" width="28" height="26" rx="6" fill={i === 1 || i === 2 ? '#e8c977' : '#e7efec'}/>
      ))}
      <path d="M62 84v-12M94 84v-12" strokeWidth="1.87"/>
    </>)
  }
  if (id === 'hash-maps-stacks-queues') {
    return wrap(<>
      <rect x="16" y="24" width="52" height="26" rx="7" fill="#f6e9be"/>
      <rect x="16" y="60" width="52" height="26" rx="7" fill="#e7efec"/>
      <path d="M68 37h26M68 73h26"/>
      <rect x="94" y="20" width="50" height="70" rx="10" fill="#e5eedf"/>
      <path d="M104 42h30M104 58h30M104 74h30"/>
    </>)
  }
  if (id === 'linked-lists-lru') {
    return wrap(<>
      <rect x="14" y="38" width="34" height="32" rx="8" fill="#ece9f1"/>
      <rect x="64" y="38" width="34" height="32" rx="8" fill="#e8c977"/>
      <rect x="114" y="38" width="34" height="32" rx="8" fill="#e5eedf"/>
      <path d="M48 54h16M98 54h16"/>
    </>)
  }
  if (id === 'binary-trees-bst') {
    return wrap(<>
      <path d="M80 30 46 60M80 30l34 30M46 60 30 86M46 60l18 26"/>
      <circle cx="80" cy="28" r="13" fill="#e8c977"/>
      <circle cx="46" cy="60" r="12" fill="#e5eedf"/>
      <circle cx="114" cy="60" r="12" fill="#e7efec"/>
      <circle cx="30" cy="86" r="10" fill="#fffdf6"/>
      <circle cx="64" cy="86" r="10" fill="#fffdf6"/>
    </>)
  }
  if (id === 'heaps-tries') {
    return wrap(<>
      <polygon points="80,18 26,88 134,88" fill="#e7efec"/>
      <circle cx="80" cy="36" r="11" fill="#e8c977"/>
      <circle cx="56" cy="70" r="10" fill="#e5eedf"/>
      <circle cx="104" cy="70" r="10" fill="#e5eedf"/>
    </>)
  }
  if (id === 'graphs-bfs-dfs') {
    return wrap(<>
      <path d="M40 55 80 28 122 55 80 84Z"/>
      <path d="M40 55h82" strokeDasharray="4 4"/>
      <circle cx="40" cy="55" r="12" fill="#e8c977"/>
      <circle cx="80" cy="28" r="12" fill="#e5eedf"/>
      <circle cx="122" cy="55" r="12" fill="#e7efec"/>
      <circle cx="80" cy="84" r="12" fill="#ece9f1"/>
    </>)
  }
  if (id === 'shortest-paths-union-find') {
    return wrap(<>
      <path d="M30 74 74 34 130 46" stroke="#1c8a4c" strokeWidth="2.88"/>
      <path d="M30 74 96 84 130 46" strokeOpacity=".4"/>
      <circle cx="30" cy="74" r="11" fill="#e8c977"/>
      <circle cx="74" cy="34" r="11" fill="#e5eedf"/>
      <circle cx="130" cy="46" r="11" fill="#e8c977"/>
      <circle cx="96" cy="84" r="10" fill="#fffdf6"/>
    </>)
  }
  return wrap(<>
    <rect x="24" y="20" width="112" height="70" rx="10" fill="#ece9f1"/>
    <path d="M62 20v70M98 20v70M24 55h112"/>
    <rect x="98" y="55" width="38" height="35" rx="6" fill="#e8c977"/>
  </>)
}
