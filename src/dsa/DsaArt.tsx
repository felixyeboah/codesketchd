import {cover, tableGrid} from '../art/TrackSketch'
import {sketch, node, paper, tile, mark, blue, gold, mint} from '../art/ModuleSketch'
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
  if (kind === 'linear') return cover(<>
    {tableGrid(105,26,blue)}
    {[26,48,70].map((y,i)=><g key={y}>{tile(17,y,43,19,i===1?gold:paper)}{mark(39,y+10,String(i),14)}</g>)}
    <path d="M60 58h19V48h26m-6-6 6 6-6 6"/>
  </>,mint)
  if (kind === 'trees-heaps') return cover(<>
    <path d="M26 81l28-30 36-31 36 31 28 30M54 51l21 30m51-30-21 30"/>
    {node(90,20,gold,'8')}{node(54,51,blue,'4')}{node(126,51,mint,'12')}
    {[2,6,10,14].map((n,i)=> <g key={n}>{node([26,75,105,154][i],81,paper,String(n),12)}</g>)}
  </>)
  return cover(<>
    <path d="M24 59l41-32 49 54 40-41-89-13 1 55-42-23m42 23 48-1" strokeDasharray="4 4"/>
    <path d="M24 59l41-32 89 13" strokeWidth="5"/>
    {node(24,59,gold,'S')}{node(65,27,mint,'A')}{node(66,82,paper,'B',12)}
    {node(114,81,paper,'C',12)}{node(154,40,blue,'T')}
  </>,gold)

}

/** Compact hand-drawn card art per DSA module (viewBox 160×110). */
export function DsaModuleArt({id}: {id: string}) {
  if (id === 'big-o-complexity') return sketch(<>
    <path d="M22 13v79h117M16 20l6-7 6 7m104 66 7 6-7 6"/>
    <path d="M23 80h109" stroke="#24715b" strokeWidth="4"/><path d="M23 89l107-62" stroke="#207ba2" strokeWidth="4"/>
    <path d="M23 89Q98 87 107 12" stroke="#c55436" strokeWidth="4"/>{mark(81,24,'n²')}{mark(137,44,'n')}
  </>)
  if (id === 'arrays-two-pointers') return sketch(<>
    {[2,5,4,1].map((v,i)=><g key={v}>{tile(11+i*35,34,32,39,i===1||i===2?gold:paper)}{mark(27+i*35,54,String(v))}</g>)}
    <path d="M62 98V80l-6 7m6-7 6 7m29 11V80l-6 7m6-7 6 7M46 27V15h67v12"/>
  </>)
  if (id === 'hash-maps-stacks-queues') return sketch(<>
    {['A','B','C'].map((v,i)=><g key={v}>{tile(24,11+i*32,36,25,[mint,gold,blue][i])}{mark(42,23+i*32,v)}
    {tile(99,11+i*32,36,25)}{mark(117,23+i*32,String([4,7,2][i]))}</g>)}
    <path d="M60 23l39 32M60 55l39-32M60 87h39"/>
  </>)
  if (id === 'linked-lists-lru') return sketch(<>
    <path d="M42 53h20l-6-6m6 6-6 6m41-6h20l-6-6m6 6-6 6"/>
    {node(25,53,blue,'A',17)}{node(80,53,gold,'B',17)}{node(135,53,mint,'C',17)}
    <path d="M135 77q-55 37-110 0l4 12m-4-12 13-1" strokeDasharray="5 5"/>
  </>)
  if (id === 'binary-trees-bst') return sketch(<>
    <path d="M79 22L43 55 22 87m21-32 24 32m12-65 40 33 19 32"/>
    {node(79,22,gold,'8')}{node(43,55,blue,'4')}{node(22,87,paper,'2',13)}{node(67,87,paper,'6',13)}
    {node(119,55,mint,'10')}{node(138,87,paper,'12',13)}
  </>)
  if (id === 'heaps-tries') return sketch(<>
    <path d="M22 88L48 55 84 21 123 55"/>
    {node(84,21,gold,'1',17)}{node(48,55,mint,'5')}{node(123,55,mint,'3')}{node(22,88,paper,'9',13)}
  </>)
  if (id === 'graphs-bfs-dfs') return sketch(<>
    <path d="M25 55l52-33 57 33-57 33-52-33m52-33v66"/>
    {node(25,55,gold,'1')}{node(77,22,blue,'2')}{node(77,88,blue,'3')}{node(134,55,mint,'4')}
  </>)
  if (id === 'shortest-paths-union-find') return sketch(<>
    <path d="M22 56l60 31 55-31" strokeDasharray="5 5"/>
    <path d="M22 56l60-32 55 32" stroke="#248059" strokeWidth="6"/>
    {node(22,56,gold,'A')}{node(82,24,mint,'B')}{node(137,56,gold,'D')}{node(82,87,paper,'C')}
    {mark(44,22,'2',16)}{mark(119,22,'3',16)}{mark(44,88,'6',16)}{mark(119,88,'4',16)}
  </>)
  if (id === 'dynamic-programming') return sketch(<>
    {[1,1,1,1,2,3,1,3,6].map((v,i)=>{
      const x=21+41*(i%3),y=9+31*Math.floor(i/3)
      return <g key={i}>{tile(x,y,36,28,i===8?gold:v===3?mint:paper)}{mark(x+18,y+14,String(v))}</g>
    })}
  </>)
  return sketch(node(80,55,paper,"?",22))
}
