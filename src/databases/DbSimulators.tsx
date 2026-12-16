import {useState} from 'react'
import {ArrowRight, CheckCircle2, Database, FileCode2, Layers, Play, Zap} from 'lucide-react'

function SqlJoinSim() {
  const [join, setJoin] = useState<'INNER' | 'LEFT' | 'RIGHT' | 'FULL'>('LEFT')

  const rows: {customer: string, drink: string, cents: string}[] =
    join === 'INNER'
      ? [
          {customer: 'Ama (#1)', drink: 'Matcha', cents: '400'},
          {customer: 'Kojo (#2)', drink: 'Espresso', cents: '250'},
        ]
      : join === 'LEFT'
      ? [
          {customer: 'Ama (#1)', drink: 'Matcha', cents: '400'},
          {customer: 'Kojo (#2)', drink: 'Espresso', cents: '250'},
          {customer: 'Esi (#3)', drink: 'NULL', cents: 'NULL (0 with COALESCE)'},
        ]
      : join === 'RIGHT'
      ? [
          {customer: 'Ama (#1)', drink: 'Matcha', cents: '400'},
          {customer: 'Kojo (#2)', drink: 'Espresso', cents: '250'},
          {customer: 'NULL (walk-in)', drink: 'Chai', cents: '350'},
        ]
      : [
          {customer: 'Ama (#1)', drink: 'Matcha', cents: '400'},
          {customer: 'Kojo (#2)', drink: 'Espresso', cents: '250'},
          {customer: 'Esi (#3)', drink: 'NULL', cents: 'NULL'},
          {customer: 'NULL (walk-in)', drink: 'Chai', cents: '350'},
        ]

  return <div className="arch-sim dotted">
    <div className="arch-sim-head">
      <strong>Visual SQL JOIN Lab</strong>
      <span>Switch JOIN types on customers (Ama, Kojo, Esi) × orders (Ama, Kojo, Walk-in)</span>
    </div>
    <div className="arch-sim-controls">
      {(['INNER', 'LEFT', 'RIGHT', 'FULL'] as const).map(j => (
        <button key={j} aria-pressed={join === j} onClick={() => setJoin(j)}>{j} JOIN</button>
      ))}
    </div>
    <pre className="db-code-mini">{`SELECT c.name, o.drink, o.cents\nFROM customers c\n${join} JOIN orders o ON o.customer_id = c.id;`}</pre>
    <div className="arch-table-wrap">
      <table className="arch-table">
        <thead><tr><th>c.name</th><th>o.drink</th><th>o.cents</th></tr></thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}><td><strong>{r.customer}</strong></td><td><code>{r.drink}</code></td><td><code>{r.cents}</code></td></tr>
          ))}
        </tbody>
      </table>
    </div>
    <output className="arch-sim-out">
      <strong>{rows.length} rows returned:</strong>{' '}
      {join === 'INNER'
        ? 'Only customers who have a matching order appear (Esi and the walk-in order are excluded).'
        : join === 'LEFT'
        ? 'Every customer is kept! Esi has no orders yet, so her order columns are NULL.'
        : join === 'RIGHT'
        ? 'Every order is kept, including the walk-in Chai with no customer record.'
        : 'Every row from BOTH tables is kept, filling unmatched sides with NULL.'}
    </output>
  </div>
}

function PostgresPlanSim() {
  const [plan, setPlan] = useState<'none' | 'btree' | 'partial' | 'gin'>('btree')

  const data = {
    none: {
      node: 'Seq Scan on orders',
      scanned: '1,000,000 rows',
      time: '340 ms',
      size: '0 MB index',
      explain: 'Seq Scan on orders (actual time=0.04..340.12 rows=18)\n  Filter: (status = \'open\')\n  Rows Removed by Filter: 999,982',
      note: 'Without an index, Postgres must read every single disk page of the 1,000,000-row table!',
    },
    btree: {
      node: 'Index Scan using idx_orders_status',
      scanned: '18 rows',
      time: '0.8 ms',
      size: '38 MB index',
      explain: 'Index Scan using idx_orders_status on orders (actual time=0.05..0.81 rows=18)\n  Index Cond: (status = \'open\')',
      note: 'B-Tree jumps directly to open orders in under 1 ms, though it still indexes all 999,982 closed rows too.',
    },
    partial: {
      node: 'Index Scan using idx_orders_open (Partial)',
      scanned: '18 rows',
      time: '0.2 ms',
      size: '0.4 MB index (95× smaller!)',
      explain: 'Index Scan using idx_orders_open on orders (actual time=0.02..0.21 rows=18)\n  WHERE status = \'open\'  -- stays 100% in RAM',
      note: 'A Partial Index skips archived rows completely—making it 95× smaller, faster on writes, and permanently warm in RAM.',
    },
    gin: {
      node: 'Bitmap Index Scan on idx_orders_opts_gin',
      scanned: '42 matching JSONB docs',
      time: '1.4 ms',
      size: '22 MB GIN index',
      explain: 'Bitmap Index Scan on idx_orders_opts_gin (actual time=0.41..1.42 rows=42)\n  Index Cond: (options @> \'{"milk": "oat"}\'::jsonb)',
      note: 'GIN indexes inside binary JSONB keys and arrays—giving Postgres MongoDB-style flexible attribute queries at index speed.',
    },
  }[plan]

  return <div className="arch-sim dotted">
    <div className="arch-sim-head">
      <strong>PostgreSQL EXPLAIN ANALYZE Lab (1,000,000 orders)</strong>
      <span>Compare how different Postgres index types transform query cost and index size</span>
    </div>
    <div className="arch-sim-controls">
      <button aria-pressed={plan === 'none'} onClick={() => setPlan('none')}>No Index (Seq Scan)</button>
      <button aria-pressed={plan === 'btree'} onClick={() => setPlan('btree')}>B-Tree Index</button>
      <button aria-pressed={plan === 'partial'} onClick={() => setPlan('partial')}>Partial Index</button>
      <button aria-pressed={plan === 'gin'} onClick={() => setPlan('gin')}>GIN on JSONB</button>
    </div>
    <div className="arch-server-grid">
      <div className={`arch-server-box ${plan === 'none' ? 'down' : 'ok'}`}><strong>Execution time</strong><span>{data.time}</span></div>
      <div className="arch-server-box ok"><strong>Rows touched</strong><span>{data.scanned}</span></div>
      <div className="arch-server-box ok"><strong>Index footprint</strong><span>{data.size}</span></div>
    </div>
    <pre className="db-code-mini">{data.explain}</pre>
    <output className="arch-sim-out"><strong>{data.node}:</strong> {data.note}</output>
  </div>
}

function SqliteWalSim() {
  const [mode, setMode] = useState<'delete' | 'wal'>('wal')
  const [readers, setReaders] = useState(4)
  const [writing, setWriting] = useState(true)

  const blocked = mode === 'delete' && writing

  return <div className="arch-sim dotted">
    <div className="arch-sim-head">
      <strong>SQLite Journal Mode &amp; Concurrency Lab</strong>
      <span>Compare legacy DELETE rollback journal vs WAL mode when a writer is active</span>
    </div>
    <div className="arch-sim-controls">
      <button aria-pressed={mode === 'delete'} onClick={() => setMode('delete')}>Default (DELETE journal)</button>
      <button aria-pressed={mode === 'wal'} onClick={() => setMode('wal')}>Production (WAL mode)</button>
      <button aria-pressed={writing} onClick={() => setWriting(w => !w)}>Writer: {writing ? 'Writing transaction' : 'Idle'}</button>
      <button onClick={() => setReaders(r => r >= 8 ? 2 : r + 2)}>Readers: {readers}</button>
    </div>
    <div className="arch-flow-track">
      <div className={`arch-node ${writing ? 'current' : 'lit'}`}>
        <Database size={16}/><strong>1 Writer</strong>
        <small>{writing ? (mode === 'wal' ? 'Appending to cafe.db-wal' : 'Holds EXCLUSIVE lock') : 'Idle'}</small>
      </div>
      <ArrowRight className="arch-arrow lit" size={16}/>
      <div className={`arch-node ${blocked ? '' : 'lit'}`}>
        <Zap size={16}/><strong>{readers} Concurrent Readers</strong>
        <small>{blocked ? 'BLOCKED (SQLITE_BUSY risk!)' : 'Reading snapshot in ~0.05 ms'}</small>
      </div>
      <ArrowRight className="arch-arrow lit" size={16}/>
      <div className="arch-node lit">
        <FileCode2 size={16}/><strong>cafe.db</strong>
        <small>0 network hops · single file</small>
      </div>
    </div>
    <output className="arch-sim-out">
      {blocked
        ? 'In legacy DELETE mode, an active writer locks the entire file—all 4 readers must wait! Switch to WAL mode.'
        : mode === 'wal'
        ? `In WAL mode, all ${readers} readers read consistent snapshots at ~0.05 ms/query with ZERO blocking while the writer appends to cafe.db-wal.`
        : 'With no active writer, readers run smoothly in-process at microsecond speed.'}
    </output>
  </div>
}

function MongoModelSim() {
  const [model, setModel] = useState<'embed' | 'ref'>('embed')
  const [stage, setStage] = useState(0)
  const stages = [
    {op: '$match: { status: "paid" }', docs: '4,200 → 3,800 docs', why: 'Uses ESR index immediately to filter out unpaid/cancelled drafts.'},
    {op: '$unwind: "$items"', docs: '3,800 orders → 7,900 line items', why: 'Turns each nested items array into individual item rows for grouping.'},
    {op: '$group: { _id: "$items.drink", total: { $sum: ... } }', docs: '7,900 → 6 drinks', why: 'Aggregates revenue per drink inside MongoDB without shipping raw rows to your app.'},
    {op: '$sort: { total: -1 } → $limit: 3', docs: 'Top 3 drinks returned', why: 'Returns only the final 3 leaderboard objects in ~4 ms.'},
  ]

  return <div className="arch-sim dotted">
    <div className="arch-sim-head">
      <strong>MongoDB Embed vs Reference &amp; Pipeline Lab</strong>
      <span>Compare document modeling strategies and step through an Aggregation Pipeline</span>
    </div>
    <div className="arch-sim-controls">
      <button aria-pressed={model === 'embed'} onClick={() => setModel('embed')}>Embed items (Order receipt)</button>
      <button aria-pressed={model === 'ref'} onClick={() => setModel('ref')}>Reference by ID (Viral comments)</button>
      <span className="arch-divider">|</span>
      <button className="arch-sim-action" onClick={() => setStage(s => (s + 1) % stages.length)}><Play size={14}/>Next pipeline stage ({stage + 1}/4)</button>
    </div>
    <div className="arch-compare-cards">
      <div className="arch-mini-card">
        <strong>{model === 'embed' ? 'Embedded Document (1-to-few)' : 'Referenced Collection (1-to-many)'}</strong>
        <ul>
          <li><strong>Reads to load page:</strong> <code>{model === 'embed' ? '1 single lookup (no join!)' : '2 indexed queries (paginated)'}</code></li>
          <li><strong>16 MB limit risk:</strong> {model === 'embed' ? 'Safe (orders have 1–10 items)' : 'Safe (even 1M comments never bloat the parent doc)'}</li>
          <li><strong>Atomicity:</strong> {model === 'embed' ? 'Single-document atomic write' : 'Independent updates per child doc'}</li>
        </ul>
      </div>
      <div className="arch-mini-card">
        <strong><Layers size={15}/> Pipeline Stage {stage + 1}: <code>{stages[stage].op}</code></strong>
        <ul>
          <li><strong>Shape:</strong> <code>{stages[stage].docs}</code></li>
          <li><strong>Why:</strong> {stages[stage].why}</li>
        </ul>
      </div>
    </div>
  </div>
}

export function DbPickerHelper() {
  const [need, setNeed] = useState<'saas' | 'local' | 'flexible' | 'learn'>('saas')
  const pick = {
    saas: {db: 'PostgreSQL', link: '/databases/postgresql', reason: 'Strict ACID transactions, MVCC concurrency, B-Tree + GIN indexes, and JSONB handle 90% of SaaS, fintech, and web backends.'},
    local: {db: 'SQLite (WAL mode)', link: '/databases/sqlite', reason: 'Zero-setup single file running in-process at 0.05 ms/query — unbeatable for mobile, desktop, CLI tools, and single-node apps.'},
    flexible: {db: 'MongoDB', link: '/databases/mongodb', reason: 'Nested BSON documents let you load complex catalogs, CMS content, or polymorphic profiles in 1 read and shard horizontally.'},
    learn: {db: 'SQL Foundations', link: '/databases/sql', reason: 'Start with tables, foreign keys, JOINs, window functions, and ACID transactions — the transferable foundation behind Postgres and SQLite.'},
  }[need]

  return <div className="arch-sim dotted">
    <div className="arch-sim-head">
      <strong>Which database fits your project?</strong>
      <span>Pick your primary workload to see the recommended engine and why</span>
    </div>
    <div className="arch-sim-controls">
      <button aria-pressed={need === 'learn'} onClick={() => setNeed('learn')}>Learning data modeling</button>
      <button aria-pressed={need === 'saas'} onClick={() => setNeed('saas')}>Multi-user Web / SaaS / Payments</button>
      <button aria-pressed={need === 'local'} onClick={() => setNeed('local')}>Mobile, CLI, Desktop or Edge</button>
      <button aria-pressed={need === 'flexible'} onClick={() => setNeed('flexible')}>Flexible Catalog / CMS / High-scale Docs</button>
    </div>
    <output className="arch-sim-out">
      <CheckCircle2 size={16}/> <strong>Recommended: <a href={pick.link}>{pick.db}</a></strong> — {pick.reason}
    </output>
  </div>
}

export function DbSimulator({id}: {id: string}) {
  if (id === 'sql') return <SqlJoinSim/>
  if (id === 'postgresql') return <PostgresPlanSim/>
  if (id === 'sqlite') return <SqliteWalSim/>
  return <MongoModelSim/>
}
