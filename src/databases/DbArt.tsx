import {cover, store, browserFrame, tableGrid} from '../art/TrackSketch'
import {paper, gold, blue, mint, lilac, tile, node, mark, sheet} from '../art/ModuleSketch'
import {DiagramPaper} from '../art/DiagramPaper'
import {hand} from '../hand'

/** Hand-drawn hero blueprint comparing Relational Tables (SQL/Postgres/SQLite) vs Non-Relational Documents (MongoDB). */
export function DbHeroArt() {
  return <svg
    className="hero-art arch-hero-art"
    viewBox="0 0 680 440"
    fill="none"
    stroke="#263632"
    strokeWidth="2.45"
    strokeLinecap="round"
    strokeLinejoin="round"
    role="img"
    aria-label="A hand-drawn diagram comparing Relational SQL tables (PostgreSQL and SQLite) with Non-Relational JSON documents (MongoDB)"
  >
    <defs>
      <pattern id="db-dots" width="18" height="18" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1.2" fill="#263632" opacity=".14"/>
      </pattern>
    </defs>

    <DiagramPaper title="Two ways to organize data" number="05"/>

    {/* Left panel: Relational Tables */}
    <g transform="translate(40 84)">
      <rect x="0" y="0" width="276" height="246" rx="18" fill="#e7efec" strokeWidth="2.16"/>
      <text x="138" y="32" textAnchor="middle" fill="#124e78" stroke="none" fontFamily={hand} fontSize="25" fontWeight="600">Relational (SQL)</text>
      {/* Table 1: customers */}
      <rect x="18" y="48" width="240" height="72" rx="10" fill="#fffdf6" strokeWidth="1.73"/>
      <path d="M18 72h240M72 48v72" strokeWidth="1.44"/>
      <text x="45" y="66" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="17" fontWeight="600">id</text>
      <text x="165" y="66" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="17" fontWeight="600">customers.name</text>
      <text x="45" y="96" textAnchor="middle" fill="#1d4f9c" stroke="none" fontFamily={hand} fontSize="18" fontWeight="600">#1</text>
      <text x="165" y="96" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="18" fontWeight="600">Ama · Accra</text>

      {/* Foreign key link arrow */}
      <path d="M45 120v24" stroke="#1d4f9c" strokeWidth="1.87" strokeDasharray="4 4"/>
      <text x="138" y="138" textAnchor="middle" fill="#1d4f9c" stroke="none" fontFamily={hand} fontSize="17" fontWeight="600">FOREIGN KEY JOIN</text>

      {/* Table 2: orders */}
      <rect x="18" y="148" width="240" height="78" rx="10" fill="#fffdf6" strokeWidth="1.73"/>
      <path d="M18 172h240M84 148v78" strokeWidth="1.44"/>
      <text x="51" y="166" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="17" fontWeight="600">cust_id</text>
      <text x="171" y="166" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="17" fontWeight="600">orders.drink</text>
      <text x="51" y="198" textAnchor="middle" fill="#1d4f9c" stroke="none" fontFamily={hand} fontSize="18" fontWeight="600">#1</text>
      <text x="171" y="198" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="18" fontWeight="600">2× Matcha · 800c</text>
    </g>

    {/* VS badge in middle */}
    <circle cx="334" cy="206" r="24" fill="#ffd254" strokeWidth="2.16"/>
    <text x="334" y="214" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="22" fontWeight="600">vs</text>

    {/* Right panel: Non-Relational Document */}
    <g transform="translate(352 84)">
      <rect x="0" y="0" width="276" height="246" rx="18" fill="#ffe9dc" strokeWidth="2.16"/>
      <text x="138" y="32" textAnchor="middle" fill="#8a3912" stroke="none" fontFamily={hand} fontSize="25" fontWeight="600">Non-Relational (NoSQL)</text>
      <rect x="18" y="48" width="240" height="178" rx="12" fill="#fffdf6" strokeWidth="1.73"/>
      <text x="34" y="76" fill="#8a3912" stroke="none" fontFamily={hand} fontSize="20" fontWeight="600">{'{'}</text>
      <text x="48" y="100" fill="#263632" stroke="none" fontFamily={hand} fontSize="19" fontWeight="600">customer: "Ama",</text>
      <text x="48" y="124" fill="#263632" stroke="none" fontFamily={hand} fontSize="19" fontWeight="600">items: [</text>
      <text x="64" y="148" fill="#1d6a3e" stroke="none" fontFamily={hand} fontSize="18" fontWeight="600">{'{ drink: "Matcha", cups: 2 }'}</text>
      <text x="64" y="172" fill="#1d6a3e" stroke="none" fontFamily={hand} fontSize="18" fontWeight="600">{'{ drink: "Bun", warm: true }'}</text>
      <text x="48" y="194" fill="#263632" stroke="none" fontFamily={hand} fontSize="19" fontWeight="600">]</text>
      <text x="34" y="214" fill="#8a3912" stroke="none" fontFamily={hand} fontSize="20" fontWeight="600">{'}'}</text>
    </g>

    {/* Bottom legend strip */}
    <g transform="translate(40 348)">
      <rect x="0" y="0" width="588" height="44" rx="13" fill="#fff8d6" strokeWidth="1.58" strokeOpacity=".18"/>
      <text x="294" y="29" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="21" fontWeight="600">SQL · PostgreSQL (Server) · SQLite (Embedded) · MongoDB (Documents)</text>
    </g>
  </svg>
}

/** Compact hand-drawn scene art for Picker cards (System Design & Databases). */
export function TrackCardArt({kind}: {kind: 'backend' | 'frontend' | 'sql' | 'postgresql' | 'sqlite' | 'mongodb'}) {
  if (kind === 'backend') return cover(<>
    <path d="M68 55h20V30h21M88 55v24h21" strokeDasharray="4 4"/>
    {tile(14,37,55,36,gold)}{mark(41,55,'API',18)}
    {[18,42,66].map(y=><g key={y}>{tile(106,y,58,21)}{node(116,y+10,mint,'',4)}<path d={`M130 ${y+10}h24`}/></g>)}
  </>)
  if (kind === 'frontend') return cover(<>
    {browserFrame()}{tile(32,40,33,39,blue)}{tile(72,40,66,16,gold)}
    <path d="M74 65h44M74 74h30"/>
    {tile(126,35,36,57)}{tile(132,44,24,13,gold)}{tile(132,62,24,18,blue)}
    <path d="M142 86h4"/>
  </>,lilac)
  if (kind === 'sql') return cover(<>
    {tableGrid(14,19,blue)}{tableGrid(109,34,gold)}
    <path d="M23 55H90V70h28" strokeWidth="3"/>
    {node(23,55,gold,'',5)}{node(118,70,gold,'',5)}
  </>,mint)
  if (kind === 'postgresql') return cover(<>
    {store(23,35,blue)}<path d="M71 58h28V29h21m-21 29v21h21M99 54h21"/>
    {[29,54,79].map(y=><g key={y}>{tile(120,y-10,39,20,y===54?gold:paper)}<path d={`M130 ${y}h19`}/></g>)}
  </>)
  if (kind === 'sqlite') return cover(<>
    <g transform="rotate(-7 80 55)">{sheet(46,15)}</g>
    {store(87,36,mint)}{tile(35,62,49,25,gold)}{mark(59,75,'.db',17)}
  </>,gold)
  return cover(<>
    <g transform="rotate(-9 62 54)">{sheet(29,17,lilac)}</g>
    {sheet(64,12)}{store(109,37,mint)}
    {tile(42,56,55,34,gold)}{mark(69,73,'{}',23)}
  </>,mint)

}
