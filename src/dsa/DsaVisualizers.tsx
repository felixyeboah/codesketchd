import {useState} from 'react'
import {Cpu, GitBranch, Layers, RotateCcw, SkipForward, Sparkles} from 'lucide-react'

/* ── 1. Big-O Complexity & Latency Simulator ───────────────────────────────── */
function BigOSim() {
  const sizes = [10, 100, 1_000, 10_000, 100_000, 1_000_000]
  const [idx, setIdx] = useState(3)
  const n = sizes[idx]

  const rows = [
    {label: 'O(1)', name: 'Hash lookup / array index', ops: 1, color: '#1c8a4c'},
    {label: 'O(log n)', name: 'Binary search / BST', ops: Math.max(1, Math.ceil(Math.log2(n))), color: '#1c8a4c'},
    {label: 'O(n)', name: 'Single pass / sliding window', ops: n, color: '#2563eb'},
    {label: 'O(n log n)', name: 'Merge sort / Timsort / heap sort', ops: Math.round(n * Math.log2(n)), color: '#7c5cff'},
    {label: 'O(n²)', name: 'Nested loops / bubble sort', ops: n * n, color: '#dc2626'},
  ]

  const formatOps = (v: number) => {
    if (v >= 1e12) return `${(v / 1e12).toFixed(1)}T`
    if (v >= 1e9) return `${(v / 1e9).toFixed(1)}B`
    if (v >= 1e6) return `${(v / 1e6).toFixed(1)}M`
    if (v >= 1e3) return `${(v / 1e3).toFixed(1)}K`
    return String(v)
  }

  // Assume ~100M simple CPU ops/sec (10 ns per op)
  const formatTime = (ops: number) => {
    const ms = ops / 100_000
    if (ms < 0.01) return '<0.01 ms'
    if (ms < 1000) return `${ms < 10 ? ms.toFixed(2) : Math.round(ms)} ms`
    const s = ms / 1000
    if (s < 60) return `${s.toFixed(1)} s`
    if (s < 3600) return `${(s / 60).toFixed(1)} min`
    return `${(s / 3600).toFixed(1)} hrs`
  }

  return <div className="arch-sim">
    <div className="arch-sim-head">
      <strong>Big-O Scaling &amp; 100ms SLA Simulator</strong>
      <span>Pick input size N to compare operations and wall-clock latency at 100M ops/sec.</span>
    </div>
    <div className="arch-sim-controls">
      {sizes.map((s, i) => (
        <button key={s} aria-pressed={idx === i} onClick={() => setIdx(i)}>
          N = {s.toLocaleString()}
        </button>
      ))}
    </div>
    <div className="dsa-bars">
      {rows.map(r => {
        const logPct = Math.min(100, Math.max(4, (Math.log10(r.ops + 1) / 12) * 100))
        const ms = r.ops / 100_000
        const status = ms <= 100 ? 'OK' : ms <= 1000 ? 'Slow' : 'Timeout'
        return <div key={r.label} className="dsa-bar-row">
          <div className="dsa-bar-meta">
            <strong>{r.label}</strong>
            <span>{r.name}</span>
          </div>
          <div className="dsa-bar-track">
            <div className="dsa-bar-fill" style={{width: `${logPct}%`, background: r.color}}/>
          </div>
          <div className="dsa-bar-val">
            <span>{formatOps(r.ops)} ops</span>
            <em className={status === 'OK' ? 'ok' : status === 'Slow' ? 'warn' : 'bad'}>{formatTime(r.ops)} · {status}</em>
          </div>
        </div>
      })}
    </div>
    <p className="arch-sim-note">
      At <code>N = {n.toLocaleString()}</code>, replacing an <code>O(n²)</code> nested loop with an <code>O(n)</code> hash map or sliding window cuts work by <strong>{n.toLocaleString()}×</strong>.
    </p>
  </div>
}

/* ── 2. Sliding Window Stepper ─────────────────────────────────────────────── */
function SlidingWindowSim() {
  const arr = [2, 5, 1, 8, 2, 9, 1]
  const k = 3
  const maxStep = arr.length - k
  const [step, setStep] = useState(0)

  const left = step
  const right = step + k - 1
  const currentSum = arr.slice(left, right + 1).reduce((a, b) => a + b, 0)
  const bestSoFar = Math.max(
    ...Array.from({length: step + 1}, (_, i) => arr.slice(i, i + k).reduce((a, b) => a + b, 0))
  )
  const removed = step > 0 ? arr[step - 1] : null
  const added = step > 0 ? arr[right] : null

  return <div className="arch-sim">
    <div className="arch-sim-head">
      <strong>Sliding Window Stepper (Max Sum of k = 3)</strong>
      <span>Watch O(n) reuse the previous window sum instead of recounting all k elements.</span>
    </div>
    <div className="arch-sim-controls">
      <button onClick={() => setStep(s => Math.max(0, s - 1))} disabled={step === 0}>Prev</button>
      <button className="primary" onClick={() => setStep(s => Math.min(maxStep, s + 1))} disabled={step === maxStep}>
        <SkipForward size={14}/> Step right
      </button>
      <button onClick={() => setStep(0)}><RotateCcw size={14}/> Reset</button>
    </div>
    <div className="dsa-cells">
      {arr.map((v, i) => {
        const inWin = i >= left && i <= right
        return <div key={i} className={`dsa-cell ${inWin ? 'active' : ''}`}>
          <small>[{i}]</small>
          <strong>{v}</strong>
          <span className="dsa-ptr">{i === left ? 'L' : i === right ? 'R' : ''}</span>
        </div>
      })}
    </div>
    <div className="arch-sim-metrics">
      <div><span>Window</span><strong>[{left}..{right}]</strong></div>
      <div><span>Current Sum</span><strong>{currentSum}</strong></div>
      <div><span>Best Sum</span><strong>{bestSoFar}</strong></div>
    </div>
    <p className="arch-sim-note">
      {step === 0
        ? `Initial window [0..2]: 2 + 5 + 1 = ${currentSum}. Next steps only subtract arr[L-1] and add arr[R].`
        : `Slid +1: subtracted outgoing arr[${step - 1}] (${removed}) and added incoming arr[${right}] (${added}) → sum = ${currentSum}. Total ops stay O(n).`}
    </p>
  </div>
}

/* ── 3. Hash Table & Monotonic Stack Visualizer ────────────────────────────── */
function HashStackSim() {
  const [mode, setMode] = useState<'stack' | 'hash'>('stack')
  const temps = [73, 74, 75, 71, 69, 72, 76, 73]
  const [step, setStep] = useState(0)

  // Compute monotonic decreasing stack state up to `step`
  const stack: number[] = []
  const ans = Array(temps.length).fill(0)
  let popped: number[] = []
  for (let i = 0; i <= step; i++) {
    popped = []
    while (stack.length > 0 && temps[i] > temps[stack[stack.length - 1]]) {
      const prevIdx = stack.pop()!
      ans[prevIdx] = i - prevIdx
      popped.push(prevIdx)
    }
    stack.push(i)
  }

  const keys = ['user:42', 'cart:9', 'sess:7', 'auth:1', 'rate:8', 'item:3']
  const [hashCount, setHashCount] = useState(4)
  const buckets: string[][] = Array.from({length: 6}, () => [])
  const hashFn = (s: string) => s.split('').reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 6, 0)
  keys.slice(0, hashCount).forEach(k => buckets[hashFn(k)].push(k))

  return <div className="arch-sim">
    <div className="arch-sim-head">
      <strong>{mode === 'stack' ? 'Monotonic Stack: Daily Temperatures' : 'Hash Table Bucket Distribution'}</strong>
      <span>{mode === 'stack' ? 'Every index is pushed once and popped at most once → O(n) total.' : 'Keys hash to bucket = hash(key) % 6; collisions chain cleanly.'}</span>
    </div>
    <div className="arch-sim-controls">
      <button aria-pressed={mode === 'stack'} onClick={() => setMode('stack')}>Monotonic Stack</button>
      <button aria-pressed={mode === 'hash'} onClick={() => setMode('hash')}>Hash Buckets</button>
      {mode === 'stack' ? (
        <>
          <button onClick={() => setStep(s => Math.max(0, s - 1))} disabled={step === 0}>Prev day</button>
          <button onClick={() => setStep(s => Math.min(temps.length - 1, s + 1))} disabled={step === temps.length - 1}>Next day</button>
          <button onClick={() => setStep(0)}><RotateCcw size={14}/> Reset</button>
        </>
      ) : (
        <>
          <button onClick={() => setHashCount(c => Math.min(keys.length, c + 1))} disabled={hashCount >= keys.length}>Insert key</button>
          <button onClick={() => setHashCount(1)}><RotateCcw size={14}/> Reset</button>
        </>
      )}
    </div>

    {mode === 'stack' ? (
      <>
        <div className="dsa-cells">
          {temps.map((t, i) => (
            <div key={i} className={`dsa-cell ${i === step ? 'active' : stack.includes(i) ? 'queued' : i < step ? 'done' : ''}`}>
              <small>d{i}</small>
              <strong>{t}°</strong>
              <span className="dsa-ptr">{ans[i] > 0 ? `+${ans[i]}d` : stack.includes(i) ? 'wait' : '0'}</span>
            </div>
          ))}
        </div>
        <div className="arch-sim-metrics">
          <div><span>Active Day</span><strong>d{step} ({temps[step]}°)</strong></div>
          <div><span>Stack (waiting)</span><strong>[{stack.map(i => `d${i}:${temps[i]}°`).join(', ')}]</strong></div>
          <div><span>Resolved Now</span><strong>{popped.length ? popped.map(i => `d${i}→+${step - i}d`).join(', ') : 'none'}</strong></div>
        </div>
      </>
    ) : (
      <>
        <div className="dsa-buckets">
          {buckets.map((chain, bi) => (
            <div key={bi} className={`dsa-bucket ${chain.length > 1 ? 'warn' : ''}`}>
              <small>Bucket {bi}</small>
              <strong>{chain.length ? chain.join(' → ') : 'empty'}</strong>
            </div>
          ))}
        </div>
        <p className="arch-sim-note">
          Inserted {hashCount} / {keys.length} keys (load factor <code>{(hashCount / 6).toFixed(2)}</code>). When load factor exceeds <code>0.75</code>, production hash tables double bucket count and rehash to keep lookups O(1).
        </p>
      </>
    )}
  </div>
}

/* ── 4. O(1) LRU Cache Visualizer (Hash Map + Doubly Linked List) ──────────── */
function LruCacheSim() {
  const cap = 3
  const [list, setList] = useState<{k: string, v: string}[]>([
    {k: 'C', v: 'user:3'},
    {k: 'B', v: 'user:2'},
    {k: 'A', v: 'user:1'},
  ])
  const [log, setLog] = useState('Initialized capacity=3 cache. Left = Most Recently Used (MRU), Right = Least Recently Used (LRU).')

  const access = (k: string, v: string) => {
    const found = list.find(x => x.k === k)
    if (found) {
      setList([found, ...list.filter(x => x.k !== k)])
      setLog(`HIT get("${k}") → HashMap jumped straight to node in O(1) and moved "${k}" to MRU head.`)
      return
    }
    const evicted = list.length >= cap ? list[list.length - 1] : null
    const next = [{k, v}, ...list.slice(0, cap - 1)]
    setList(next)
    setLog(`MISS put("${k}") → Inserted at MRU head${evicted ? ` and evicted LRU tail "${evicted.k}" in O(1)` : ''}.`)
  }

  return <div className="arch-sim">
    <div className="arch-sim-head">
      <strong>O(1) LRU Cache (Hash Map + Doubly Linked List)</strong>
      <span>Capacity = 3. Click an operation to watch pointer rewiring and eviction live.</span>
    </div>
    <div className="arch-sim-controls">
      <button onClick={() => access('A', 'user:1')}>get/put("A")</button>
      <button onClick={() => access('B', 'user:2')}>get/put("B")</button>
      <button onClick={() => access('D', 'user:4')}>put("D")</button>
      <button onClick={() => access('E', 'user:5')}>put("E")</button>
      <button onClick={() => {
        setList([{k: 'C', v: 'user:3'}, {k: 'B', v: 'user:2'}, {k: 'A', v: 'user:1'}])
        setLog('Reset to [C (MRU) ↔ B ↔ A (LRU)].')
      }}><RotateCcw size={14}/> Reset</button>
    </div>
    <div className="dsa-lru-row">
      <span className="dsa-lru-end">MRU Head</span>
      {list.map((node, i) => (
        <div key={node.k} className="dsa-lru-node">
          <div className={`dsa-cell ${i === 0 ? 'active' : i === list.length - 1 ? 'warn' : ''}`}>
            <small>{i === 0 ? 'MRU' : i === list.length - 1 ? 'LRU' : 'mid'}</small>
            <strong>{node.k}</strong>
            <span className="dsa-ptr">{node.v}</span>
          </div>
          {i < list.length - 1 && <span className="dsa-dbl-arrow">↔</span>}
        </div>
      ))}
      <span className="dsa-lru-end">LRU Tail</span>
    </div>
    <p className="arch-sim-note">{log}</p>
  </div>
}

/* ── 5. Binary Search Tree Traversal & Search Visualizer ───────────────────── */
function BstTraversalSim() {
  const nodes: Record<number, {x: number, y: number, l?: number, r?: number}> = {
    12: {x: 180, y: 34, l: 7, r: 19},
    7: {x: 100, y: 88, l: 3, r: 9},
    19: {x: 260, y: 88, l: 15, r: 25},
    3: {x: 60, y: 146},
    9: {x: 140, y: 146},
    15: {x: 220, y: 146},
    25: {x: 300, y: 146},
  }
  const orders: Record<'inorder' | 'preorder' | 'bfs' | 'search15', {label: string, seq: number[], note: string}> = {
    inorder: {label: 'In-Order DFS (Sorted)', seq: [3, 7, 9, 12, 15, 19, 25], note: 'Left → Node → Right always visits a valid BST in ascending sorted order.'},
    preorder: {label: 'Pre-Order DFS', seq: [12, 7, 3, 9, 19, 15, 25], note: 'Node → Left → Right visits roots first—ideal for serializing or cloning a tree.'},
    bfs: {label: 'Level-Order BFS', seq: [12, 7, 19, 3, 9, 15, 25], note: 'Queue visits depth 0, then depth 1, then depth 2—ideal for shortest depth.'},
    search15: {label: 'BST Search (15)', seq: [12, 19, 15], note: '15 > 12 (go right) → 15 < 19 (go left) → found 15 in only 3 comparisons (O(log n))!'},
  }
  const [mode, setMode] = useState<'inorder' | 'preorder' | 'bfs' | 'search15'>('inorder')
  const [step, setStep] = useState(0)

  const current = orders[mode]
  const visited = current.seq.slice(0, step + 1)
  const active = current.seq[step]

  return <div className="arch-sim">
    <div className="arch-sim-head">
      <strong>Binary Search Tree Traversal &amp; Search</strong>
      <span>Compare DFS orders, BFS level-order, and O(log n) BST search on the same tree.</span>
    </div>
    <div className="arch-sim-controls">
      {(Object.keys(orders) as (keyof typeof orders)[]).map(k => (
        <button key={k} aria-pressed={mode === k} onClick={() => { setMode(k); setStep(0) }}>{orders[k].label}</button>
      ))}
      <button onClick={() => setStep(s => Math.min(current.seq.length - 1, s + 1))} disabled={step >= current.seq.length - 1}>
        <SkipForward size={14}/> Next node
      </button>
      <button onClick={() => setStep(0)}><RotateCcw size={14}/> Reset</button>
    </div>
    <svg className="dsa-svg-stage" viewBox="0 0 360 180" role="img" aria-label="Binary search tree traversal stage">
      {Object.entries(nodes).map(([val, n]) => (
        <g key={`e-${val}`}>
          {n.l && <line x1={n.x} y1={n.y} x2={nodes[n.l].x} y2={nodes[n.l].y} stroke="currentColor" strokeOpacity=".35" strokeWidth="2.5"/>}
          {n.r && <line x1={n.x} y1={n.y} x2={nodes[n.r].x} y2={nodes[n.r].y} stroke="currentColor" strokeOpacity=".35" strokeWidth="2.5"/>}
        </g>
      ))}
      {Object.entries(nodes).map(([val, n]) => {
        const num = Number(val)
        const isActive = num === active
        const isVisited = visited.includes(num)
        return <g key={val}>
          <circle
            cx={n.x}
            cy={n.y}
            r="19"
            fill={isActive ? '#ffdf73' : isVisited ? '#dff8e8' : '#fffef9'}
            stroke="#17232c"
            strokeWidth={isActive ? '3.4' : '2.4'}
          />
          <text x={n.x} y={n.y + 6} textAnchor="middle" fill="#17232c" fontSize="14" fontWeight="800" fontFamily="var(--mono)">{val}</text>
        </g>
      })}
    </svg>
    <div className="arch-sim-metrics">
      <div><span>Active Node</span><strong>{active}</strong></div>
      <div><span>Visited Sequence</span><strong>{visited.join(' → ')}</strong></div>
      <div><span>Step</span><strong>{step + 1} / {current.seq.length}</strong></div>
    </div>
    <p className="arch-sim-note">{current.note}</p>
  </div>
}

/* ── 6. Binary Min-Heap Visualizer (Tree + Backing Array) ──────────────────── */
function MinHeapSim() {
  const [heap, setHeap] = useState<number[]>([4, 9, 7, 15, 12, 11])
  const [lastMsg, setLastMsg] = useState('Min-Heap invariant: every parent heap[i] ≤ children heap[2i+1], heap[2i+2].')

  const pushVal = (val: number) => {
    if (heap.length >= 7) {
      setLastMsg('Heap full for this 7-node visual stage—click Pop Min first!')
      return
    }
    const next = [...heap, val]
    let i = next.length - 1
    let swaps = 0
    while (i > 0) {
      const p = Math.floor((i - 1) / 2)
      if (next[p] <= next[i]) break
      ;[next[p], next[i]] = [next[i], next[p]]
      i = p
      swaps++
    }
    setHeap(next)
    setLastMsg(`push(${val}) appended at end and bubbled up ${swaps} swap${swaps === 1 ? '' : 's'} to index ${i} in O(log n).`)
  }

  const popMin = () => {
    if (heap.length === 0) return
    const min = heap[0]
    if (heap.length === 1) {
      setHeap([])
      setLastMsg(`popMin() returned ${min}. Heap is now empty.`)
      return
    }
    const next = [...heap]
    next[0] = next.pop()!
    let i = 0
    let swaps = 0
    while (true) {
      const l = 2 * i + 1
      const r = 2 * i + 2
      let smallest = i
      if (l < next.length && next[l] < next[smallest]) smallest = l
      if (r < next.length && next[r] < next[smallest]) smallest = r
      if (smallest === i) break
      ;[next[i], next[smallest]] = [next[smallest], next[i]]
      i = smallest
      swaps++
    }
    setHeap(next)
    setLastMsg(`popMin() returned ${min}, moved last element to root, and sifted down ${swaps} swap${swaps === 1 ? '' : 's'}.`)
  }

  const coords = [
    {x: 180, y: 34},
    {x: 100, y: 88},
    {x: 260, y: 88},
    {x: 60, y: 144},
    {x: 140, y: 144},
    {x: 220, y: 144},
    {x: 300, y: 144},
  ]

  return <div className="arch-sim">
    <div className="arch-sim-head">
      <strong>Binary Min-Heap (Tree + Flat Array Sync)</strong>
      <span>Zero pointers needed—index math maps tree nodes directly into one cache-friendly array.</span>
    </div>
    <div className="arch-sim-controls">
      <button onClick={() => pushVal(2)}>Push 2</button>
      <button onClick={() => pushVal(6)}>Push 6</button>
      <button onClick={() => pushVal(1)}>Push 1</button>
      <button onClick={popMin} disabled={heap.length === 0}>Pop Min ({heap[0] ?? '—'})</button>
      <button onClick={() => { setHeap([4, 9, 7, 15, 12, 11]); setLastMsg('Reset to initial 6-element Min-Heap.') }}><RotateCcw size={14}/> Reset</button>
    </div>
    <svg className="dsa-svg-stage" viewBox="0 0 360 176" role="img" aria-label="Binary min-heap tree view">
      {heap.map((_, i) => {
        if (i === 0) return null
        const p = Math.floor((i - 1) / 2)
        return <line key={`e-${i}`} x1={coords[p].x} y1={coords[p].y} x2={coords[i].x} y2={coords[i].y} stroke="currentColor" strokeOpacity=".35" strokeWidth="2.5"/>
      })}
      {heap.map((v, i) => (
        <g key={`n-${i}`}>
          <circle cx={coords[i].x} cy={coords[i].y} r="19" fill={i === 0 ? '#ffdf73' : '#e3f4ff'} stroke="#17232c" strokeWidth="2.5"/>
          <text x={coords[i].x} y={coords[i].y + 5} textAnchor="middle" fill="#17232c" fontSize="14" fontWeight="800" fontFamily="var(--mono)">{v}</text>
        </g>
      ))}
    </svg>
    <div className="dsa-cells">
      {heap.map((v, i) => (
        <div key={i} className={`dsa-cell ${i === 0 ? 'active' : ''}`}>
          <small>idx {i}</small>
          <strong>{v}</strong>
          <span className="dsa-ptr">{i === 0 ? 'min' : `p=${Math.floor((i - 1) / 2)}`}</span>
        </div>
      ))}
    </div>
    <p className="arch-sim-note">{lastMsg}</p>
  </div>
}

/* ── 7. Graph BFS vs DFS Visualizer ────────────────────────────────────────── */
function GraphBfsDfsSim() {
  const pos: Record<string, {x: number, y: number}> = {
    A: {x: 60, y: 90},
    B: {x: 148, y: 42},
    C: {x: 148, y: 138},
    D: {x: 240, y: 42},
    E: {x: 240, y: 138},
    F: {x: 316, y: 90},
  }
  const edges: [string, string][] = [['A', 'B'], ['A', 'C'], ['B', 'D'], ['B', 'E'], ['C', 'E'], ['D', 'F'], ['E', 'F']]
  const bfsSteps = [
    {active: 'A', visited: ['A'], frontier: ['B', 'C'], note: 'BFS pops A from queue and enqueues depth-1 neighbors B, C.'},
    {active: 'B', visited: ['A', 'B'], frontier: ['C', 'D', 'E'], note: 'BFS pops B (FIFO) and enqueues D, E.'},
    {active: 'C', visited: ['A', 'B', 'C'], frontier: ['D', 'E'], note: 'BFS pops C. E is already seen, so no duplicate work.'},
    {active: 'D', visited: ['A', 'B', 'C', 'D'], frontier: ['E', 'F'], note: 'BFS pops D (depth 2) and discovers F at shortest distance 3.'},
    {active: 'E', visited: ['A', 'B', 'C', 'D', 'E'], frontier: ['F'], note: 'BFS pops E (depth 2). F is already queued.'},
    {active: 'F', visited: ['A', 'B', 'C', 'D', 'E', 'F'], frontier: [], note: 'BFS finishes! Every node was reached in minimum unweighted hops.'},
  ]
  const dfsSteps = [
    {active: 'A', visited: ['A'], frontier: ['C', 'B'], note: 'DFS pushes neighbors and dives immediately into B.'},
    {active: 'B', visited: ['A', 'B'], frontier: ['C', 'E', 'D'], note: 'DFS dives deep from B into D before ever touching C.'},
    {active: 'D', visited: ['A', 'B', 'D'], frontier: ['C', 'E', 'F'], note: 'DFS dives from D straight to F.'},
    {active: 'F', visited: ['A', 'B', 'D', 'F'], frontier: ['C', 'E'], note: 'DFS reaches F, then explores unvisited neighbor E.'},
    {active: 'E', visited: ['A', 'B', 'D', 'F', 'E'], frontier: ['C'], note: 'DFS visits E, then backtracks along stack to C.'},
    {active: 'C', visited: ['A', 'B', 'D', 'F', 'E', 'C'], frontier: [], note: 'DFS finishes! Ideal for cycle detection, backtracking, and topological sort.'},
  ]

  const [mode, setMode] = useState<'bfs' | 'dfs'>('bfs')
  const [step, setStep] = useState(0)
  const list = mode === 'bfs' ? bfsSteps : dfsSteps
  const cur = list[step]

  return <div className="arch-sim">
    <div className="arch-sim-head">
      <strong>Graph Traversal: BFS (Queue) vs DFS (Stack)</strong>
      <span>Same 6-node graph—one data structure swap changes wave-by-wave vs deep-dive exploration.</span>
    </div>
    <div className="arch-sim-controls">
      <button aria-pressed={mode === 'bfs'} onClick={() => { setMode('bfs'); setStep(0) }}>BFS (Queue)</button>
      <button aria-pressed={mode === 'dfs'} onClick={() => { setMode('dfs'); setStep(0) }}>DFS (Stack)</button>
      <button onClick={() => setStep(s => Math.min(list.length - 1, s + 1))} disabled={step >= list.length - 1}>
        <SkipForward size={14}/> Step
      </button>
      <button onClick={() => setStep(0)}><RotateCcw size={14}/> Reset</button>
    </div>
    <svg className="dsa-svg-stage" viewBox="0 0 360 180" role="img" aria-label="Graph BFS and DFS visualization">
      {edges.map(([u, v]) => (
        <line key={`${u}-${v}`} x1={pos[u].x} y1={pos[u].y} x2={pos[v].x} y2={pos[v].y} stroke="currentColor" strokeOpacity=".35" strokeWidth="2.6"/>
      ))}
      {Object.entries(pos).map(([id, p]) => {
        const isActive = cur.active === id
        const isVisited = cur.visited.includes(id)
        const isQueued = cur.frontier.includes(id)
        return <g key={id}>
          <circle
            cx={p.x}
            cy={p.y}
            r="19"
            fill={isActive ? '#ffdf73' : isVisited ? '#dff8e8' : isQueued ? '#e3f4ff' : '#fffef9'}
            stroke="#17232c"
            strokeWidth={isActive ? '3.4' : '2.4'}
          />
          <text x={p.x} y={p.y + 6} textAnchor="middle" fill="#17232c" fontSize="15" fontWeight="800" fontFamily="var(--mono)">{id}</text>
        </g>
      })}
    </svg>
    <div className="arch-sim-metrics">
      <div><span>Order</span><strong>{cur.visited.join(' → ')}</strong></div>
      <div><span>{mode === 'bfs' ? 'Queue' : 'Stack'}</span><strong>[{cur.frontier.join(', ') || 'empty'}]</strong></div>
      <div><span>Step</span><strong>{step + 1} / {list.length}</strong></div>
    </div>
    <p className="arch-sim-note">{cur.note}</p>
  </div>
}

/* ── 8. Dijkstra Weighted Shortest Path Visualizer ─────────────────────────── */
function DijkstraSim() {
  const pos: Record<string, {x: number, y: number}> = {
    A: {x: 56, y: 90},
    B: {x: 152, y: 40},
    C: {x: 152, y: 140},
    D: {x: 254, y: 40},
    E: {x: 254, y: 140},
    F: {x: 320, y: 90},
  }
  const edges: [string, string, number][] = [
    ['A', 'B', 2], ['A', 'C', 5], ['B', 'C', 1], ['B', 'D', 6], ['C', 'E', 2], ['D', 'F', 1], ['E', 'D', 1], ['E', 'F', 4],
  ]
  const steps: {settled: string[], active: string, dist: Record<string, string>, pathEdges: string[], note: string}[] = [
    {settled: ['A'], active: 'A', dist: {A: '0', B: '2', C: '5', D: '∞', E: '∞', F: '∞'}, pathEdges: [], note: 'Pop A (dist 0). Relax edges A→B (2) and A→C (5).'},
    {settled: ['A', 'B'], active: 'B', dist: {A: '0', B: '2', C: '3', D: '8', E: '∞', F: '∞'}, pathEdges: ['A-B'], note: 'Pop B (dist 2). Better path to C found: 2 + 1 = 3 < 5! Also D = 8.'},
    {settled: ['A', 'B', 'C'], active: 'C', dist: {A: '0', B: '2', C: '3', D: '8', E: '5', F: '∞'}, pathEdges: ['A-B', 'B-C'], note: 'Pop C (dist 3). Relax C→E: 3 + 2 = 5.'},
    {settled: ['A', 'B', 'C', 'E'], active: 'E', dist: {A: '0', B: '2', C: '3', D: '6', E: '5', F: '9'}, pathEdges: ['A-B', 'B-C', 'C-E'], note: 'Pop E (dist 5). Better path to D: 5 + 1 = 6 < 8! And F = 9.'},
    {settled: ['A', 'B', 'C', 'E', 'D'], active: 'D', dist: {A: '0', B: '2', C: '3', D: '6', E: '5', F: '7'}, pathEdges: ['A-B', 'B-C', 'C-E', 'E-D'], note: 'Pop D (dist 6). Relax D→F: 6 + 1 = 7 < 9!'},
    {settled: ['A', 'B', 'C', 'E', 'D', 'F'], active: 'F', dist: {A: '0', B: '2', C: '3', D: '6', E: '5', F: '7'}, pathEdges: ['A-B', 'B-C', 'C-E', 'E-D', 'D-F'], note: 'Pop F (dist 7). Optimal weighted path A→B→C→E→D→F = 7 (beats 3-hop A→B→D→F = 9)!'},
  ]
  const [step, setStep] = useState(0)
  const cur = steps[step]

  return <div className="arch-sim">
    <div className="arch-sim-head">
      <strong>Dijkstra Shortest-Path Stepper (A → F)</strong>
      <span>Watch the min-heap settle the cheapest unvisited node and relax better routes.</span>
    </div>
    <div className="arch-sim-controls">
      <button onClick={() => setStep(s => Math.max(0, s - 1))} disabled={step === 0}>Prev</button>
      <button onClick={() => setStep(s => Math.min(steps.length - 1, s + 1))} disabled={step === steps.length - 1}>
        <SkipForward size={14}/> Pop next min
      </button>
      <button onClick={() => setStep(0)}><RotateCcw size={14}/> Reset</button>
    </div>
    <svg className="dsa-svg-stage" viewBox="0 0 360 180" role="img" aria-label="Dijkstra shortest path graph">
      {edges.map(([u, v, w]) => {
        const key = `${u}-${v}`
        const hi = cur.pathEdges.includes(key)
        const mx = (pos[u].x + pos[v].x) / 2
        const my = (pos[u].y + pos[v].y) / 2
        return <g key={key}>
          <line x1={pos[u].x} y1={pos[u].y} x2={pos[v].x} y2={pos[v].y} stroke={hi ? '#1c8a4c' : 'currentColor'} strokeOpacity={hi ? 1 : .35} strokeWidth={hi ? 4 : 2.4}/>
          <rect x={mx - 10} y={my - 10} width="20" height="18" rx="5" fill="#fffef9" stroke="#17232c" strokeWidth="1.4"/>
          <text x={mx} y={my + 3} textAnchor="middle" fill="#17232c" fontSize="11" fontWeight="800" fontFamily="var(--mono)">{w}</text>
        </g>
      })}
      {Object.entries(pos).map(([id, p]) => {
        const isActive = cur.active === id
        const isSettled = cur.settled.includes(id)
        return <g key={id}>
          <circle cx={p.x} cy={p.y} r="19" fill={isActive ? '#ffdf73' : isSettled ? '#dff8e8' : '#fffef9'} stroke="#17232c" strokeWidth={isActive ? '3.4' : '2.4'}/>
          <text x={p.x} y={p.y + 5} textAnchor="middle" fill="#17232c" fontSize="14" fontWeight="800" fontFamily="var(--mono)">{id}</text>
        </g>
      })}
    </svg>
    <div className="dsa-cells">
      {Object.entries(cur.dist).map(([node, d]) => (
        <div key={node} className={`dsa-cell ${node === cur.active ? 'active' : cur.settled.includes(node) ? 'done' : ''}`}>
          <small>dist[{node}]</small>
          <strong>{d}</strong>
        </div>
      ))}
    </div>
    <p className="arch-sim-note">{cur.note}</p>
  </div>
}

/* ── 9. Dynamic Programming Table Visualizer (Coin Change) ─────────────────── */
function DpTableSim() {
  const coins = [1, 3, 4]
  const maxAmt = 8
  const [amt, setAmt] = useState(6)

  const dp: number[] = Array(maxAmt + 1).fill(Infinity)
  const choice: number[] = Array(maxAmt + 1).fill(0)
  dp[0] = 0
  for (let a = 1; a <= maxAmt; a++) {
    for (const c of coins) {
      if (a - c >= 0 && dp[a - c] + 1 < dp[a]) {
        dp[a] = dp[a - c] + 1
        choice[a] = c
      }
    }
  }

  const usedCoins: number[] = []
  let rem = amt
  while (rem > 0 && choice[rem] > 0) {
    usedCoins.push(choice[rem])
    rem -= choice[rem]
  }
  const deps = coins.filter(c => amt - c >= 0).map(c => amt - c)

  return <div className="arch-sim">
    <div className="arch-sim-head">
      <strong>Bottom-Up DP Table: Coin Change (coins = [1, 3, 4])</strong>
      <span>Click any target amount to inspect its subproblems dp[a - coin] and see why DP beats greedy at 6.</span>
    </div>
    <div className="arch-sim-controls">
      <button onClick={() => setAmt(a => Math.max(0, a - 1))} disabled={amt === 0}>Prev</button>
      <button onClick={() => setAmt(a => Math.min(maxAmt, a + 1))} disabled={amt === maxAmt}>
        <SkipForward size={14}/> Next amount
      </button>
      <button onClick={() => setAmt(6)}>Jump to 6 (Greedy Trap)</button>
    </div>
    <div className="dsa-cells">
      {dp.map((val, i) => (
        <button
          key={i}
          type="button"
          onClick={() => setAmt(i)}
          className={`dsa-cell dsa-cell-btn ${i === amt ? 'active' : deps.includes(i) ? 'queued' : i < amt ? 'done' : ''}`}
        >
          <small>dp[{i}]</small>
          <strong>{val}</strong>
          <span className="dsa-ptr">{i === 0 ? 'base' : `+${choice[i]}`}</span>
        </button>
      ))}
    </div>
    <div className="arch-sim-metrics">
      <div><span>Target</span><strong>{amt}</strong></div>
      <div><span>Min Coins</span><strong>{dp[amt]} ({usedCoins.join(' + ') || '0'})</strong></div>
      <div><span>Recurrence</span><strong>{amt === 0 ? 'base = 0' : `1 + min(${deps.map(d => `dp[${d}]`).join(', ')})`}</strong></div>
    </div>
    <p className="arch-sim-note">
      {amt === 6
        ? 'Greedy picks 4 first → 4 + 1 + 1 (3 coins). DP checks dp[6-4]=dp[2]=2, dp[6-3]=dp[3]=1, dp[6-1]=dp[5]=2 and picks 3 + 3 = 2 coins!'
        : `dp[${amt}] looks back only at ${deps.map(d => `dp[${d}]=${dp[d]}`).join(', ') || 'base case 0'}—each state is solved once in O(amount × coins).`}
    </p>
  </div>
}

export function DsaVisualizer({id}: {id: string}) {
  switch (id) {
    case 'big-o-complexity': return <BigOSim/>
    case 'arrays-two-pointers': return <SlidingWindowSim/>
    case 'hash-maps-stacks-queues': return <HashStackSim/>
    case 'linked-lists-lru': return <LruCacheSim/>
    case 'binary-trees-bst': return <BstTraversalSim/>
    case 'heaps-tries': return <MinHeapSim/>
    case 'graphs-bfs-dfs': return <GraphBfsDfsSim/>
    case 'shortest-paths-union-find': return <DijkstraSim/>
    case 'dynamic-programming': return <DpTableSim/>
    default: return <BigOSim/>
  }
}

export function DsaSummaryBanner() {
  return <div className="arch-compare-cards">
    <div className="arch-mini-card">
      <Cpu size={20}/>
      <strong>9 Interactive Steppers</strong>
      <p>Step forward and backward through pointers, heaps, graphs, LRU caches, and DP tables.</p>
    </div>
    <div className="arch-mini-card">
      <GitBranch size={20}/>
      <strong>5 Languages Side by Side</strong>
      <p>Switch every worked algorithm cleanly between Python, TypeScript, Go, Rust, and C++.</p>
    </div>
    <div className="arch-mini-card">
      <Layers size={20}/>
      <strong>Real Systems Case Studies</strong>
      <p>Connect every structure to Redis, Postgres B-Trees, Linux schedulers, and routing engines.</p>
    </div>
    <div className="arch-mini-card">
      <Sparkles size={20}/>
      <strong>Bug Hunts &amp; Mastery Checks</strong>
      <p>Spot subtle off-by-one, integer overflow, and O(n²) regressions before they hit production.</p>
    </div>
  </div>
}
