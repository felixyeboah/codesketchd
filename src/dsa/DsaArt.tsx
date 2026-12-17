import type {DsaTrackId} from './types'

const hand = 'var(--drawn)'

/** Hand-drawn sketchbook Visual DSA blueprint (680×440, matching ArchHeroArt/AiHeroArt). */
export function DsaHeroArt({compact = false}: {compact?: boolean}) {
  return <svg
    className={compact ? 'arch-card-art' : 'arch-hero-art'}
    viewBox="0 0 680 440"
    fill="none"
    stroke="#17232c"
    strokeWidth="3.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    role="img"
    aria-label="Hand-drawn Data Structures and Algorithms sketchbook showing an array sliding window, a balanced binary search tree, and a weighted shortest-path graph"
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
    <text x="122" y="59" fill="#17232c" stroke="none" fontFamily={hand} fontSize="22" fontWeight="700">dsa-visual.sketch</text>
    <rect x="466" y="38" width="168" height="28" rx="14" fill="#ffe7db" strokeWidth="2.2"/>
    <circle cx="484" cy="52" r="4.5" fill="#e06224" stroke="none"/>
    <text x="496" y="57" fill="#8a3912" stroke="none" fontFamily={hand} fontSize="17" fontWeight="700">O(n log n) · 5 langs</text>
    <path d="M22 76h636" strokeDasharray="6 6" strokeOpacity=".26" strokeWidth="2"/>

    {/* Panel 1: Sliding Window Array */}
    <rect x="42" y="102" width="188" height="202" rx="16" fill="#e3f4ff" strokeWidth="2.8"/>
    <text x="136" y="128" textAnchor="middle" fill="#124e78" stroke="none" fontFamily={hand} fontSize="19" fontWeight="700">Sliding Window</text>
    <rect x="86" y="148" width="96" height="50" rx="10" fill="#fff3c4" stroke="#d97706" strokeDasharray="5 4" strokeWidth="2.4"/>
    {[
      {x: 54, v: '2', hi: false},
      {x: 92, v: '5', hi: true},
      {x: 130, v: '4', hi: true},
      {x: 168, v: '1', hi: false},
    ].map(c => (
      <g key={c.x}>
        <rect x={c.x} y="156" width="32" height="34" rx="7" fill={c.hi ? '#ffdf73' : '#fffef9'} strokeWidth="2.2"/>
        <text x={c.x + 16} y="179" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="19" fontWeight="700">{c.v}</text>
      </g>
    ))}
    <text x="108" y="220" textAnchor="middle" fill="#8a3912" stroke="none" fontFamily={hand} fontSize="18" fontWeight="700">L↑</text>
    <text x="146" y="220" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="18" fontWeight="700">R↑</text>
    <rect x="64" y="242" width="144" height="34" rx="10" fill="#fffef9" strokeWidth="2.2"/>
    <text x="136" y="265" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="18" fontWeight="700">sum = 9 · O(n)</text>

    {/* Panel 2: Binary Search Tree */}
    <rect x="246" y="102" width="188" height="202" rx="16" fill="#ece4ff" strokeWidth="2.8"/>
    <text x="340" y="128" textAnchor="middle" fill="#462bb0" stroke="none" fontFamily={hand} fontSize="19" fontWeight="700">Binary Tree · Heap</text>
    <path d="M340 166l-42 38M340 166l42 38M298 204l-24 40M298 204l24 40M382 204l24 40" strokeWidth="2.6"/>
    <circle cx="340" cy="164" r="19" fill="#ffdf73" strokeWidth="2.6"/>
    <text x="340" y="171" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="18" fontWeight="700">12</text>
    <circle cx="298" cy="208" r="17" fill="#dff8e8" strokeWidth="2.4"/>
    <text x="298" y="214" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="17" fontWeight="700">7</text>
    <circle cx="382" cy="208" r="17" fill="#fffef9" strokeWidth="2.4"/>
    <text x="382" y="214" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="17" fontWeight="700">19</text>
    <circle cx="274" cy="252" r="15" fill="#fffef9" strokeWidth="2.2"/>
    <text x="274" y="258" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="16" fontWeight="700">3</text>
    <circle cx="322" cy="252" r="15" fill="#dff8e8" strokeWidth="2.2"/>
    <text x="322" y="258" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="16" fontWeight="700">9</text>
    <circle cx="406" cy="252" r="15" fill="#fffef9" strokeWidth="2.2"/>
    <text x="406" y="258" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="16" fontWeight="700">25</text>

    {/* Panel 3: Weighted Graph & DP */}
    <rect x="450" y="102" width="188" height="202" rx="16" fill="#dff7ec" strokeWidth="2.8"/>
    <text x="544" y="128" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="19" fontWeight="700">Shortest Path · DP</text>
    <path d="M490 176l54-18M544 158l54 32M490 176l34 62M524 238l74-48" strokeWidth="2.4" strokeOpacity=".45"/>
    <path d="M490 176l54-18 54 32" stroke="#1c8a4c" strokeWidth="4"/>
    <circle cx="490" cy="176" r="17" fill="#ffdf73" strokeWidth="2.5"/>
    <text x="490" y="182" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="17" fontWeight="700">A</text>
    <circle cx="544" cy="158" r="17" fill="#dff8e8" strokeWidth="2.5"/>
    <text x="544" y="164" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="17" fontWeight="700">B</text>
    <circle cx="598" cy="190" r="17" fill="#ffdf73" strokeWidth="2.5"/>
    <text x="598" y="196" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="17" fontWeight="700">D</text>
    <circle cx="524" cy="238" r="16" fill="#fffef9" strokeWidth="2.3"/>
    <text x="524" y="244" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="16" fontWeight="700">C</text>
    <text x="515" y="156" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="16" fontWeight="700">2</text>
    <text x="574" y="165" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="16" fontWeight="700">3</text>
    <rect x="472" y="264" width="144" height="26" rx="8" fill="#fffef9" strokeWidth="2"/>
    <text x="544" y="282" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="16" fontWeight="700">A→B→D = 5</text>

    {/* Bottom strip */}
    <rect x="48" y="330" width="584" height="52" rx="14" fill="#fff8dc" strokeDasharray="6 5" strokeWidth="2.4"/>
    <text x="340" y="363" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="22" fontWeight="700">
      Interactive Steppers · Python · TS · Go · Rust · C++
    </text>
  </svg>
}

/** 3 Track cards for Picker Section 08 (viewBox 360×220). */
export function DsaTrackArt({kind}: {kind: DsaTrackId}) {
  if (kind === 'linear') {
    return <svg viewBox="0 0 360 220" fill="none" stroke="#17232c" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="24" y="26" width="312" height="168" rx="18" fill="#fffef9"/>
      <rect x="108" y="48" width="144" height="54" rx="11" fill="#fff3c4" stroke="#d97706" strokeDasharray="5 4" strokeWidth="2.4"/>
      {[
        {x: 48, v: '3', hi: false},
        {x: 116, v: '8', hi: true},
        {x: 184, v: '5', hi: true},
        {x: 252, v: '2', hi: false},
      ].map(c => (
        <g key={c.x}>
          <rect x={c.x} y="56" width="56" height="38" rx="8" fill={c.hi ? '#ffdf73' : '#e3f4ff'} strokeWidth="2.4"/>
          <text x={c.x + 28} y="82" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="22" fontWeight="700">{c.v}</text>
        </g>
      ))}
      <rect x="54" y="118" width="112" height="30" rx="8" fill="#dff8e8" strokeWidth="2.2"/>
      <text x="110" y="139" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="18" fontWeight="700">O(1) Lookup</text>
      <rect x="178" y="118" width="128" height="30" rx="8" fill="#ece4ff" strokeWidth="2.2"/>
      <text x="242" y="139" textAnchor="middle" fill="#462bb0" stroke="none" fontFamily={hand} fontSize="18" fontWeight="700">Window O(n)</text>
      <text x="180" y="177" textAnchor="middle" fill="#124e78" stroke="none" fontFamily={hand} fontSize="20" fontWeight="700">Big-O · Arrays · Hash Maps</text>
    </svg>
  }
  if (kind === 'trees-heaps') {
    return <svg viewBox="0 0 360 220" fill="none" stroke="#17232c" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="24" y="26" width="312" height="168" rx="18" fill="#fffef9"/>
      <path d="M132 72l-44 44M132 72l44 44" strokeWidth="2.8"/>
      <circle cx="132" cy="70" r="22" fill="#ffdf73" strokeWidth="2.6"/>
      <text x="132" y="77" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="20" fontWeight="700">10</text>
      <circle cx="88" cy="118" r="19" fill="#dff8e8" strokeWidth="2.4"/>
      <text x="88" y="124" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="19" fontWeight="700">4</text>
      <circle cx="176" cy="118" r="19" fill="#e3f4ff" strokeWidth="2.4"/>
      <text x="176" y="124" textAnchor="middle" fill="#124e78" stroke="none" fontFamily={hand} fontSize="19" fontWeight="700">15</text>
      <rect x="218" y="54" width="96" height="34" rx="9" fill="#ece4ff" strokeWidth="2.2"/>
      <text x="266" y="77" textAnchor="middle" fill="#462bb0" stroke="none" fontFamily={hand} fontSize="18" fontWeight="700">LRU O(1)</text>
      <rect x="218" y="98" width="96" height="34" rx="9" fill="#ffe7db" strokeWidth="2.2"/>
      <text x="266" y="121" textAnchor="middle" fill="#8a3912" stroke="none" fontFamily={hand} fontSize="18" fontWeight="700">Min-Heap</text>
      <text x="180" y="177" textAnchor="middle" fill="#462bb0" stroke="none" fontFamily={hand} fontSize="20" fontWeight="700">LRU · BST · Heaps · Tries</text>
    </svg>
  }
  return <svg viewBox="0 0 360 220" fill="none" stroke="#17232c" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="24" y="26" width="312" height="168" rx="18" fill="#fffef9"/>
    <path d="M74 96l52-28 56 32" stroke="#1c8a4c" strokeWidth="4"/>
    <path d="M74 96l52 34 56-30" strokeWidth="2.4" strokeOpacity=".45"/>
    <circle cx="74" cy="96" r="18" fill="#ffdf73" strokeWidth="2.5"/>
    <text x="74" y="102" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="18" fontWeight="700">S</text>
    <circle cx="126" cy="68" r="18" fill="#dff8e8" strokeWidth="2.5"/>
    <text x="126" y="74" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="18" fontWeight="700">B</text>
    <circle cx="182" cy="100" r="18" fill="#ffdf73" strokeWidth="2.5"/>
    <text x="182" y="106" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="18" fontWeight="700">T</text>
    <circle cx="126" cy="130" r="16" fill="#fffef9" strokeWidth="2.2"/>
    <text x="126" y="136" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="16" fontWeight="700">C</text>
    <rect x="218" y="54" width="96" height="34" rx="9" fill="#dff8e8" strokeWidth="2.2"/>
    <text x="266" y="77" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="18" fontWeight="700">Dijkstra</text>
    <rect x="218" y="98" width="96" height="34" rx="9" fill="#fff3c4" strokeWidth="2.2"/>
    <text x="266" y="121" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="18" fontWeight="700">DP Table</text>
    <text x="180" y="177" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="20" fontWeight="700">BFS/DFS · Shortest Path · DP</text>
  </svg>
}

/** Compact hand-drawn card art per DSA module (viewBox 160×110). */
export function DsaModuleArt({id}: {id: string}) {
  const wrap = (children: React.ReactNode) => (
    <svg className="arch-mod-art" viewBox="0 0 160 110" fill="none" stroke="#17232c" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  )
  if (id === 'big-o-complexity') {
    return wrap(<>
      <path d="M24 88h114M24 88V20" strokeWidth="2.6"/>
      <path d="M26 84c36-2 72-4 106-8" stroke="#1c8a4c" strokeWidth="3"/>
      <path d="M26 84c30-16 64-32 106-52" stroke="#2563eb" strokeWidth="3"/>
      <path d="M26 84c40-2 68-14 90-62" stroke="#dc2626" strokeWidth="3"/>
    </>)
  }
  if (id === 'arrays-two-pointers') {
    return wrap(<>
      <rect x="44" y="34" width="72" height="38" rx="9" fill="#fff3c4" stroke="#d97706" strokeDasharray="4 4"/>
      {[16, 48, 80, 112].map((x, i) => (
        <rect key={x} x={x} y="40" width="28" height="26" rx="6" fill={i === 1 || i === 2 ? '#ffdf73' : '#e3f4ff'}/>
      ))}
      <path d="M62 84v-12M94 84v-12" strokeWidth="2.6"/>
    </>)
  }
  if (id === 'hash-maps-stacks-queues') {
    return wrap(<>
      <rect x="16" y="24" width="52" height="26" rx="7" fill="#fff3c4"/>
      <rect x="16" y="60" width="52" height="26" rx="7" fill="#e3f4ff"/>
      <path d="M68 37h26M68 73h26"/>
      <rect x="94" y="20" width="50" height="70" rx="10" fill="#dff8e8"/>
      <path d="M104 42h30M104 58h30M104 74h30"/>
    </>)
  }
  if (id === 'linked-lists-lru') {
    return wrap(<>
      <rect x="14" y="38" width="34" height="32" rx="8" fill="#ece4ff"/>
      <rect x="64" y="38" width="34" height="32" rx="8" fill="#ffdf73"/>
      <rect x="114" y="38" width="34" height="32" rx="8" fill="#dff8e8"/>
      <path d="M48 54h16M98 54h16"/>
    </>)
  }
  if (id === 'binary-trees-bst') {
    return wrap(<>
      <path d="M80 30 46 60M80 30l34 30M46 60 30 86M46 60l18 26"/>
      <circle cx="80" cy="28" r="13" fill="#ffdf73"/>
      <circle cx="46" cy="60" r="12" fill="#dff8e8"/>
      <circle cx="114" cy="60" r="12" fill="#e3f4ff"/>
      <circle cx="30" cy="86" r="10" fill="#fffef9"/>
      <circle cx="64" cy="86" r="10" fill="#fffef9"/>
    </>)
  }
  if (id === 'heaps-tries') {
    return wrap(<>
      <polygon points="80,18 26,88 134,88" fill="#e3f4ff"/>
      <circle cx="80" cy="36" r="11" fill="#ffdf73"/>
      <circle cx="56" cy="70" r="10" fill="#dff8e8"/>
      <circle cx="104" cy="70" r="10" fill="#dff8e8"/>
    </>)
  }
  if (id === 'graphs-bfs-dfs') {
    return wrap(<>
      <path d="M40 55 80 28 122 55 80 84Z"/>
      <path d="M40 55h82" strokeDasharray="4 4"/>
      <circle cx="40" cy="55" r="12" fill="#ffdf73"/>
      <circle cx="80" cy="28" r="12" fill="#dff8e8"/>
      <circle cx="122" cy="55" r="12" fill="#e3f4ff"/>
      <circle cx="80" cy="84" r="12" fill="#ece4ff"/>
    </>)
  }
  if (id === 'shortest-paths-union-find') {
    return wrap(<>
      <path d="M30 74 74 34 130 46" stroke="#1c8a4c" strokeWidth="4"/>
      <path d="M30 74 96 84 130 46" strokeOpacity=".4"/>
      <circle cx="30" cy="74" r="11" fill="#ffdf73"/>
      <circle cx="74" cy="34" r="11" fill="#dff8e8"/>
      <circle cx="130" cy="46" r="11" fill="#ffdf73"/>
      <circle cx="96" cy="84" r="10" fill="#fffef9"/>
    </>)
  }
  return wrap(<>
    <rect x="24" y="20" width="112" height="70" rx="10" fill="#ece4ff"/>
    <path d="M62 20v70M98 20v70M24 55h112"/>
    <rect x="98" y="55" width="38" height="35" rx="6" fill="#ffdf73"/>
  </>)
}
