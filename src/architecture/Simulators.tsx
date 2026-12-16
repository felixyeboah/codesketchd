import {useState} from 'react'
import {ArrowRight, CheckCircle2, Cloud, Cpu, Database, HardDrive, Layers, Play, RotateCcw, Server, ShieldAlert, ShieldCheck, Zap} from 'lucide-react'

function RequestJourneySim() {
  const [mode, setMode] = useState<'cdn' | 'cache' | 'db'>('db')
  const [hop, setHop] = useState(0)

  const hops = mode === 'cdn'
    ? [
        {label: 'Browser', note: 'Requests /logo.svg', ms: 0},
        {label: 'DNS', note: 'Resolved in cache', ms: 4},
        {label: 'CDN Edge', note: 'Cache HIT 12 km away!', ms: 14},
      ]
    : mode === 'cache'
    ? [
        {label: 'Browser', note: 'GET /menu', ms: 0},
        {label: 'Load Balancer', note: 'Routes to App #2', ms: 18},
        {label: 'App Server', note: 'Checks Redis cache', ms: 24},
        {label: 'Redis Cache', note: 'Cache HIT in RAM!', ms: 26},
      ]
    : [
        {label: 'Browser', note: 'POST /orders', ms: 0},
        {label: 'Load Balancer', note: 'TLS + routes to App #1', ms: 20},
        {label: 'App Server', note: 'Validates & writes order', ms: 34},
        {label: 'Primary DB', note: 'ACID commit on disk', ms: 92},
      ]

  const totalMs = hops[hops.length - 1].ms
  const active = Math.min(hop, hops.length - 1)

  return <div className="arch-sim dotted">
    <div className="arch-sim-head">
      <strong>Interactive Request Tracer</strong>
      <span>Pick a request type and step through every hop</span>
    </div>
    <div className="arch-sim-controls">
      <button aria-pressed={mode === 'cdn'} onClick={() => {setMode('cdn'); setHop(2)}}>Static image (CDN)</button>
      <button aria-pressed={mode === 'cache'} onClick={() => {setMode('cache'); setHop(3)}}>Read menu (Cache hit)</button>
      <button aria-pressed={mode === 'db'} onClick={() => {setMode('db'); setHop(3)}}>Place order (Database)</button>
      <button className="arch-sim-action" onClick={() => setHop(h => (h + 1) % hops.length)}><Play size={14}/>Next hop</button>
    </div>
    <div className="arch-flow-track">
      {hops.map((h, i) => (
        <div key={h.label} className="arch-flow-item">
          <div className={`arch-node ${i <= active ? 'lit' : ''} ${i === active ? 'current' : ''}`}>
            <strong>{h.label}</strong>
            <small>{h.note}</small>
            <em>{h.ms} ms</em>
          </div>
          {i < hops.length - 1 && <ArrowRight className={`arch-arrow ${i < active ? 'lit' : ''}`} size={18}/>}
        </div>
      ))}
    </div>
    <output className="arch-sim-out">
      <strong>Total round-trip: <code>{totalMs} ms</code></strong> —{' '}
      {mode === 'cdn'
        ? 'The CDN Edge answered directly near the user. Your app servers and database did zero work.'
        : mode === 'cache'
        ? 'The Load Balancer routed to a healthy App Server, which read the menu from Redis RAM in 2 ms.'
        : 'Writes must reach the Primary Database for durable storage, so latency is higher (~92 ms) but the order is safely saved.'}
    </output>
  </div>
}

function ScalingSim() {
  const [rps, setRps] = useState(400)
  const [servers, setServers] = useState(2)
  const [crashed, setCrashed] = useState(false)

  const healthy = Math.max(1, servers - (crashed ? 1 : 0))
  const perServer = Math.round(rps / healthy)
  const loadPct = Math.min(100, Math.round(perServer / 3))
  const status = perServer <= 200 ? 'Healthy' : perServer <= 280 ? 'Busy' : 'Overloaded!'

  return <div className="arch-sim dotted">
    <div className="arch-sim-head">
      <strong>Traffic &amp; Load Balancer Lab</strong>
      <span>Simulate a traffic spike or kill a server to see horizontal scaling in action</span>
    </div>
    <div className="arch-sim-controls">
      <label className="arch-slider">
        <span>Traffic: <strong>{rps} req/s</strong></span>
        <input type="range" min={100} max={1200} step={100} value={rps} onChange={e => setRps(Number(e.target.value))}/>
      </label>
      <button onClick={() => setServers(s => Math.max(1, s - 1))} disabled={servers <= 1}>− Server</button>
      <button onClick={() => setServers(s => Math.min(6, s + 1))} disabled={servers >= 6}>+ Add server</button>
      <button aria-pressed={crashed} onClick={() => setCrashed(c => !c)} disabled={servers < 2}>
        {crashed ? 'Restore Server #1' : 'Crash Server #1'}
      </button>
    </div>
    <div className="arch-server-grid">
      {Array.from({length: servers}, (_, i) => {
        const down = crashed && i === 0
        return <div key={i} className={`arch-server-box ${down ? 'down' : perServer > 280 ? 'hot' : 'ok'}`}>
          <Server size={18}/>
          <strong>App #{i + 1}</strong>
          <span>{down ? 'Health check failed' : `${perServer} req/s (${loadPct}%)`}</span>
        </div>
      })}
    </div>
    <output className="arch-sim-out">
      <strong>Status: <code>{status}</code></strong> ({healthy} healthy server{healthy === 1 ? '' : 's'} handling {rps} req/s).{' '}
      {crashed
        ? 'The Load Balancer detected Server #1 failing /health and automatically shifted 100% of traffic to the surviving stateless servers!'
        : perServer > 280
        ? 'Each server is saturated (>280 req/s). Click "+ Add server" to scale horizontally and bring CPU back down.'
        : 'Traffic is evenly balanced with plenty of headroom for spikes.'}
    </output>
  </div>
}

function DatabaseSim() {
  const [indexed, setIndexed] = useState(true)
  const [replicas, setReplicas] = useState(2)
  const rows = 1_000_000
  const examined = indexed ? 20 : rows
  const queryMs = indexed ? 2 : 420
  const readLoadPerDb = Math.round(900 / (1 + replicas))

  return <div className="arch-sim dotted">
    <div className="arch-sim-head">
      <strong>Index &amp; Read-Replica Explorer</strong>
      <span>Compare a full table scan vs a B-Tree index across 1,000,000 orders</span>
    </div>
    <div className="arch-sim-controls">
      <button aria-pressed={indexed} onClick={() => setIndexed(v => !v)}>
        B-Tree Index: {indexed ? 'ON' : 'OFF'}
      </button>
      <button onClick={() => setReplicas(r => Math.max(0, r - 1))} disabled={replicas <= 0}>− Replica</button>
      <button onClick={() => setReplicas(r => Math.min(3, r + 1))} disabled={replicas >= 3}>+ Read Replica</button>
    </div>
    <div className="arch-db-row">
      <div className="arch-node lit">
        <Database size={18}/>
        <strong>Primary DB</strong>
        <small>100 writes/s + {replicas === 0 ? '900' : readLoadPerDb} reads/s</small>
      </div>
      {Array.from({length: replicas}, (_, i) => (
        <div key={i} className="arch-node lit">
          <HardDrive size={18}/>
          <strong>Replica #{i + 1}</strong>
          <small>{readLoadPerDb} reads/s · ~15 ms lag</small>
        </div>
      ))}
    </div>
    <output className="arch-sim-out">
      <strong>Lookup time: <code>{queryMs} ms</code></strong> (scanned <code>{examined.toLocaleString()}</code> of <code>{rows.toLocaleString()}</code> rows).{' '}
      {indexed
        ? 'The B-Tree index jumped straight to the matching order in ~20 comparisons (O(log N)).'
        : 'Without an index, Postgres had to read every single one of the 1,000,000 rows from disk!'}
      {' '}With {replicas} read replica{replicas === 1 ? '' : 's'}, each database only serves ~{readLoadPerDb} reads/s.
    </output>
  </div>
}

function CacheSim() {
  const [cache, setCache] = useState<string[]>(['Latte'])
  const [last, setLast] = useState<{item: string, hit: boolean} | null>(null)
  const items = ['Latte', 'Matcha', 'Espresso', 'Chai']

  function fetchItem(item: string) {
    const hit = cache.includes(item)
    setLast({item, hit})
    if (!hit) {
      setCache(prev => [item, ...prev.filter(x => x !== item)].slice(0, 2))
    } else {
      setCache(prev => [item, ...prev.filter(x => x !== item)])
    }
  }

  return <div className="arch-sim dotted">
    <div className="arch-sim-head">
      <strong>Cache-Aside &amp; LRU Lab (Capacity: 2 items)</strong>
      <span>Click drinks to watch Hits, Misses, and Least-Recently-Used eviction</span>
    </div>
    <div className="arch-sim-controls">
      {items.map(item => (
        <button key={item} onClick={() => fetchItem(item)}>GET /menu/{item.toLowerCase()}</button>
      ))}
      <button onClick={() => {setCache([]); setLast(null)}}><RotateCcw size={14}/>Expire TTL (Flush)</button>
    </div>
    <div className="arch-cache-slots">
      <span>Redis RAM (2 slots):</span>
      {[0, 1].map(i => (
        <div key={i} className={`arch-slot ${cache[i] ? 'filled' : ''}`}>
          {cache[i] ? <><Zap size={15}/><strong>{cache[i]}</strong><small>TTL 60s</small></> : <em>Empty slot</em>}
        </div>
      ))}
    </div>
    <output className="arch-sim-out">
      {last
        ? last.hit
          ? <><strong>Cache HIT for <code>{last.item}</code> · <code>2 ms</code></strong> — Returned straight from RAM without touching the database!</>
          : <><strong>Cache MISS for <code>{last.item}</code> · <code>68 ms</code></strong> — Fetched from the database, stored in slot #1, and evicted the oldest item if full.</>
        : <>Click any drink above. Request the same drink twice in a row to feel the jump from <code>68 ms</code> to <code>2 ms</code>.</>}
    </output>
  </div>
}

function QueueSim() {
  const [queued, setQueued] = useState(0)
  const [done, setDone] = useState(0)
  const [workers, setWorkers] = useState(2)

  function burst() {
    setQueued(q => q + 8)
  }
  function tick() {
    if (queued === 0) return
    const processed = Math.min(queued, workers)
    setQueued(q => q - processed)
    setDone(d => d + processed)
  }

  return <div className="arch-sim dotted">
    <div className="arch-sim-head">
      <strong>Queue &amp; Worker Burst Lab</strong>
      <span>Fire a spike of 8 orders and step workers through the queue</span>
    </div>
    <div className="arch-sim-controls">
      <button className="arch-sim-action" onClick={burst}>Fire 8-order spike</button>
      <button onClick={tick} disabled={queued === 0}><Play size={14}/>Process 1 second ({workers} workers)</button>
      <button onClick={() => setWorkers(w => Math.max(1, w - 1))} disabled={workers <= 1}>− Worker</button>
      <button onClick={() => setWorkers(w => Math.min(4, w + 1))} disabled={workers >= 4}>+ Worker</button>
      <button onClick={() => {setQueued(0); setDone(0)}}><RotateCcw size={14}/>Reset</button>
    </div>
    <div className="arch-flow-track">
      <div className="arch-node lit">
        <strong>API (Cashier)</strong>
        <small>Instant 25 ms reply</small>
      </div>
      <ArrowRight className="arch-arrow lit" size={18}/>
      <div className={`arch-node ${queued > 0 ? 'current' : 'lit'}`}>
        <Layers size={18}/>
        <strong>Queue: {queued} jobs</strong>
        <small>{queued > 10 ? 'Backpressure rising' : 'Buffering smoothly'}</small>
      </div>
      <ArrowRight className="arch-arrow lit" size={18}/>
      <div className="arch-node lit">
        <Cpu size={18}/>
        <strong>{workers} Worker{workers === 1 ? '' : 's'}</strong>
        <small>{done} finished</small>
      </div>
    </div>
    <output className="arch-sim-out">
      <strong>Queue depth: <code>{queued}</code> · Completed: <code>{done}</code></strong> — Even when 8 orders hit in 10 milliseconds, the API stayed fast (25 ms) and {workers} background worker{workers === 1 ? '' : 's'} drain the rail at {workers} jobs/sec.
    </output>
  </div>
}

function ApisSim() {
  const [style, setStyle] = useState<'monolith' | 'micro'>('monolith')
  const [proto, setProto] = useState<'rest' | 'grpc' | 'graphql'>('rest')

  const protoInfo = {
    rest: {format: 'JSON over HTTP', speed: 'Fast (~15 ms)', best: 'Public web APIs, webhooks, browser-friendly caching.'},
    grpc: {format: 'Binary Protobuf over HTTP/2', speed: 'Ultra-fast (~3 ms)', best: 'Internal service-to-service calls & strict typed contracts.'},
    graphql: {format: 'Typed query graph over HTTP', speed: 'Flexible (~20 ms)', best: 'Complex mobile/web screens fetching nested data in 1 round-trip.'},
  }[proto]

  return <div className="arch-sim dotted">
    <div className="arch-sim-head">
      <strong>Architecture &amp; API Trade-Off Explorer</strong>
      <span>Compare deployment style and API protocol side by side</span>
    </div>
    <div className="arch-sim-controls">
      <button aria-pressed={style === 'monolith'} onClick={() => setStyle('monolith')}>Modular Monolith</button>
      <button aria-pressed={style === 'micro'} onClick={() => setStyle('micro')}>Microservices</button>
      <span className="arch-divider">|</span>
      <button aria-pressed={proto === 'rest'} onClick={() => setProto('rest')}>REST</button>
      <button aria-pressed={proto === 'grpc'} onClick={() => setProto('grpc')}>gRPC</button>
      <button aria-pressed={proto === 'graphql'} onClick={() => setProto('graphql')}>GraphQL</button>
    </div>
    <div className="arch-compare-cards">
      <div className="arch-mini-card">
        <strong>{style === 'monolith' ? 'Modular Monolith' : 'Microservices'}</strong>
        <ul>
          <li><strong>Handoff cost:</strong> {style === 'monolith' ? '0.001 ms (in-memory call)' : '5–30 ms (network + serialization)'}</li>
          <li><strong>Best team size:</strong> {style === 'monolith' ? '1 – 30 engineers' : '50+ engineers across independent squads'}</li>
          <li><strong>Transactions:</strong> {style === 'monolith' ? 'Simple single-DB ACID' : 'Sagas / eventual consistency'}</li>
        </ul>
      </div>
      <div className="arch-mini-card">
        <strong>Protocol: {proto.toUpperCase()}</strong>
        <ul>
          <li><strong>Wire format:</strong> {protoInfo.format}</li>
          <li><strong>Typical overhead:</strong> {protoInfo.speed}</li>
          <li><strong>Sweet spot:</strong> {protoInfo.best}</li>
        </ul>
      </div>
    </div>
  </div>
}

function ResilienceSim() {
  const [downstreamOk, setDownstreamOk] = useState(true)
  const [state, setState] = useState<'CLOSED' | 'OPEN' | 'HALF-OPEN'>('CLOSED')
  const [failures, setFailures] = useState(0)
  const [log, setLog] = useState('Circuit is CLOSED. Requests flow normally to the Menu service.')

  function sendRequest() {
    if (state === 'OPEN') {
      setLog('Circuit is OPEN — failed fast in 1 ms with cached fallback menu (zero wasted timeouts!). Click "Cooldown → Half-Open" to test recovery.')
      return
    }
    if (downstreamOk) {
      setFailures(0)
      setState('CLOSED')
      setLog(state === 'HALF-OPEN'
        ? 'Probe request SUCCEEDED! Circuit returns to CLOSED and normal traffic resumes.'
        : '200 OK in 18 ms — Menu service answered cleanly.')
    } else {
      const nextFails = failures + 1
      setFailures(nextFails)
      if (state === 'HALF-OPEN' || nextFails >= 3) {
        setState('OPEN')
        setLog(`Failure #${nextFails}! Breaker tripped to OPEN to protect your app from 2,000 ms timeout pileups.`)
      } else {
        setLog(`Timeout failure #${nextFails}/3 (2,000 ms). Retrying with exponential backoff + jitter…`)
      }
    }
  }

  return <div className="arch-sim dotted">
    <div className="arch-sim-head">
      <strong>Circuit Breaker Lab</strong>
      <span>Break the Menu service, fire 3 requests, and watch the breaker trip &amp; recover</span>
    </div>
    <div className="arch-sim-controls">
      <button aria-pressed={!downstreamOk} onClick={() => setDownstreamOk(v => !v)}>
        Menu service: {downstreamOk ? 'Healthy' : 'Down (Timeout)'}
      </button>
      <button className="arch-sim-action" onClick={sendRequest}><Play size={14}/>Send request</button>
      <button onClick={() => {setState('HALF-OPEN'); setLog('Cooldown elapsed → HALF-OPEN. Next request is a single recovery probe.')}} disabled={state !== 'OPEN'}>
        Cooldown → Half-Open
      </button>
      <button onClick={() => {setDownstreamOk(true); setState('CLOSED'); setFailures(0); setLog('Reset to CLOSED.')}}><RotateCcw size={14}/>Reset</button>
    </div>
    <div className="arch-breaker-bar">
      <span className={`arch-pill ${state === 'CLOSED' ? 'ok' : state === 'HALF-OPEN' ? 'warn' : 'bad'}`}>
        {state === 'CLOSED' ? <ShieldCheck size={16}/> : <ShieldAlert size={16}/>}
        Circuit: {state}
      </span>
      <span>Consecutive failures: <strong>{failures} / 3</strong></span>
    </div>
    <output className="arch-sim-out">{log}</output>
  </div>
}

function BlueprintsSim() {
  const [bp, setBp] = useState<'url' | 'chat' | 'shop'>('url')
  const specs = {
    url: {
      name: 'URL Shortener (Bitly-style)',
      ratio: '100:1 Read-heavy · ~1,000 redirects/sec',
      chain: ['Browser', 'CDN / Edge', 'Redis Cache (99% hit)', 'Postgres (short_code -> url)', 'Async Click Queue'],
      key: 'Generate a unique Base62 short code, cache redirects aggressively in Redis, and push click analytics onto a queue so redirects stay under 10 ms.',
    },
    chat: {
      name: 'Real-Time Chat (WhatsApp / Slack)',
      ratio: '50:50 Read/Write · Persistent connections',
      chain: ['Client App', 'WebSocket Gateway', 'Redis Pub/Sub Fanout', 'Chat Service', 'Partitioned Message DB'],
      key: 'Keep open WebSocket connections on stateful gateways. When Alice texts Bob on another gateway, Redis Pub/Sub bridges the message in <15 ms while persisting to the DB.',
    },
    shop: {
      name: 'Global E-Commerce / Sketch Café Chain',
      ratio: '20:1 Browse-to-Buy · Strict money & stock',
      chain: ['Web/Mobile', 'CDN + Product Cache', 'Orders API (Idempotent)', 'ACID SQL Inventory', 'Queue → Email & Shipping'],
      key: 'Serve catalog pages from CDN/Redis, protect checkout with ACID inventory locks + Idempotency Keys, and push receipts/shipping to background queues.',
    },
  }[bp]

  return <div className="arch-sim dotted">
    <div className="arch-sim-head">
      <strong>Real-World Blueprint Explorer</strong>
      <span>Inspect how the exact same building blocks combine for 3 different workloads</span>
    </div>
    <div className="arch-sim-controls">
      <button aria-pressed={bp === 'url'} onClick={() => setBp('url')}>URL Shortener</button>
      <button aria-pressed={bp === 'chat'} onClick={() => setBp('chat')}>Real-Time Chat</button>
      <button aria-pressed={bp === 'shop'} onClick={() => setBp('shop')}>E-Commerce / Café</button>
    </div>
    <div className="arch-bp-meta"><Cloud size={16}/><strong>{specs.name}</strong> · <span>{specs.ratio}</span></div>
    <div className="arch-flow-track">
      {specs.chain.map((step, i) => (
        <div key={step} className="arch-flow-item">
          <div className="arch-node lit"><strong>{step}</strong></div>
          {i < specs.chain.length - 1 && <ArrowRight className="arch-arrow lit" size={16}/>}
        </div>
      ))}
    </div>
    <output className="arch-sim-out">
      <CheckCircle2 size={16}/> <strong>Key insight:</strong> {specs.key}
    </output>
  </div>
}

function BackendApiAuthSim() {
  const [tokens, setTokens] = useState(4)
  const [allowed, setAllowed] = useState(0)
  const [blocked, setBlocked] = useState(0)
  const [authMode, setAuthMode] = useState<'jwt' | 'session'>('jwt')
  const [revoked, setRevoked] = useState(false)

  function hitApi() {
    if (tokens > 0) {
      setTokens(t => t - 1)
      setAllowed(a => a + 1)
    } else {
      setBlocked(b => b + 1)
    }
  }

  return <div className="arch-sim dotted">
    <div className="arch-sim-head">
      <strong>Token Bucket Rate Limiter &amp; Auth Lab</strong>
      <span>Fire requests to drain the bucket, refill, and compare JWT vs Redis Session revocation</span>
    </div>
    <div className="arch-sim-controls">
      <button className="arch-sim-action" onClick={hitApi}><Play size={14}/>Send API Request</button>
      <button onClick={() => setTokens(t => Math.min(5, t + 2))}>Refill +2 tokens</button>
      <span className="arch-divider">|</span>
      <button aria-pressed={authMode === 'jwt'} onClick={() => {setAuthMode('jwt'); setRevoked(false)}}>Stateless JWT</button>
      <button aria-pressed={authMode === 'session'} onClick={() => {setAuthMode('session'); setRevoked(false)}}>Redis Session</button>
      <button aria-pressed={revoked} onClick={() => setRevoked(r => !r)}>{revoked ? 'User logged in' : 'Revoke / Log out'}</button>
    </div>
    <div className="arch-cache-slots">
      <span>Bucket ({tokens}/5 tokens):</span>
      {[0, 1, 2, 3, 4].map(i => (
        <div key={i} className={`arch-slot ${i < tokens ? 'filled' : ''}`} style={{minWidth: 52, justifyContent: 'center'}}>
          {i < tokens ? <Zap size={15}/> : <em>·</em>}
        </div>
      ))}
    </div>
    <output className="arch-sim-out">
      <strong>Allowed (200 OK): <code>{allowed}</code> · Rate-limited (429): <code>{blocked}</code></strong>.{' '}
      {revoked
        ? authMode === 'jwt'
          ? 'JWT caveat: even after clicking Log out, a stateless JWT stays valid until its 15m expiry unless you check a denylist!'
          : 'Redis Session win: deleting the session key in Redis blocks stolen cookies immediately (~1 ms lookup).'
        : tokens === 0
        ? 'Bucket is empty! Next request returns HTTP 429 Too Many Requests with a Retry-After header.'
        : 'Tokens available — requests pass through cleanly.'}
    </output>
  </div>
}

function BackendConsistencySim() {
  const [useKey, setUseKey] = useState(true)
  const [charges, setCharges] = useState(0)
  const [attempts, setAttempts] = useState(0)

  function pay() {
    setAttempts(a => a + 1)
    if (!useKey || charges === 0) setCharges(c => c + 1)
  }

  return <div className="arch-sim dotted">
    <div className="arch-sim-head">
      <strong>Idempotent Payment Retry Lab</strong>
      <span>Tap "Charge $12 (network retry)" multiple times with Idempotency-Key ON vs OFF</span>
    </div>
    <div className="arch-sim-controls">
      <button aria-pressed={useKey} onClick={() => {setUseKey(v => !v); setCharges(0); setAttempts(0)}}>
        Idempotency-Key: {useKey ? 'ON (pay_89a)' : 'OFF'}
      </button>
      <button className="arch-sim-action" onClick={pay}><Play size={14}/>Charge $12 (retry)</button>
      <button onClick={() => {setCharges(0); setAttempts(0)}}><RotateCcw size={14}/>Reset</button>
    </div>
    <div className="arch-breaker-bar">
      <span className={`arch-pill ${charges > 1 ? 'bad' : 'ok'}`}>
        {charges > 1 ? <ShieldAlert size={16}/> : <ShieldCheck size={16}/>}
        Card charged: {charges}× (${charges * 12})
      </span>
      <span>HTTP POST attempts: <strong>{attempts}</strong></span>
    </div>
    <output className="arch-sim-out">
      {charges > 1
        ? `BUG! Without an Idempotency Key, ${attempts} retries charged the customer $${charges * 12} instead of $12.`
        : useKey && attempts > 1
        ? `SAFE! Attempt #${attempts} matched key "pay_89a" in SQL and returned the original $12 receipt without charging again.`
        : 'Click "Charge $12 (retry)" 3 times in a row to simulate a shaky mobile connection retrying a checkout POST.'}
    </output>
  </div>
}

function BackendFeedsSim() {
  const [celebrity, setCelebrity] = useState(false)
  const [strategy, setStrategy] = useState<'push' | 'pull' | 'hybrid'>('hybrid')
  const followers = celebrity ? 10_000_000 : 250
  const writeMs = strategy === 'pull' ? 12 : strategy === 'push' ? (celebrity ? 45_000 : 18) : (celebrity ? 15 : 18)
  const readMs = strategy === 'push' ? 6 : strategy === 'pull' ? 180 : 14

  return <div className="arch-sim dotted">
    <div className="arch-sim-head">
      <strong>Social Feed Fan-Out Lab</strong>
      <span>Compare normal users vs a 10M-follower celebrity across Push, Pull, and Hybrid fan-out</span>
    </div>
    <div className="arch-sim-controls">
      <button aria-pressed={!celebrity} onClick={() => setCelebrity(false)}>Normal user (250 followers)</button>
      <button aria-pressed={celebrity} onClick={() => setCelebrity(true)}>Celebrity (10M followers)</button>
      <span className="arch-divider">|</span>
      <button aria-pressed={strategy === 'push'} onClick={() => setStrategy('push')}>Fan-Out-on-Write</button>
      <button aria-pressed={strategy === 'pull'} onClick={() => setStrategy('pull')}>Fan-Out-on-Read</button>
      <button aria-pressed={strategy === 'hybrid'} onClick={() => setStrategy('hybrid')}>Hybrid</button>
    </div>
    <div className="arch-compare-cards">
      <div className="arch-mini-card">
        <strong>Publish Latency ({followers.toLocaleString()} followers)</strong>
        <ul><li><strong>Write time:</strong> <code>{writeMs.toLocaleString()} ms</code></li><li><strong>Redis writes:</strong> <code>{strategy === 'pull' || (strategy === 'hybrid' && celebrity) ? '1' : followers.toLocaleString()}</code></li></ul>
      </div>
      <div className="arch-mini-card">
        <strong>Follower Feed Open Latency</strong>
        <ul><li><strong>Read time:</strong> <code>{readMs} ms</code></li><li><strong>Status:</strong> {writeMs > 5000 ? 'Write storm lag!' : readMs > 100 ? 'Slow feed open' : 'Fast read & write'}</li></ul>
      </div>
    </div>
  </div>
}

function FrontendRenderingSim() {
  const [mode, setMode] = useState<'csr' | 'ssr' | 'ssg'>('ssg')
  const stats = {
    csr: {ttfb: 40, fcp: 920, lcp: 1450, cls: '0.18 (spinner jump)', note: 'Browser downloads empty HTML + big JS bundle before painting content.'},
    ssr: {ttfb: 220, fcp: 310, lcp: 480, cls: '0.02', note: 'Server renders fresh HTML per request so users see content fast; TTFB depends on DB speed.'},
    ssg: {ttfb: 25, fcp: 110, lcp: 210, cls: '0.00', note: 'HTML is prebuilt at deploy time and cached on the CDN edge — instant paint with zero server wait!'},
  }[mode]

  return <div className="arch-sim dotted">
    <div className="arch-sim-head">
      <strong>Rendering &amp; Core Web Vitals Lab</strong>
      <span>Switch between CSR, SSR, and SSG to compare load timing and layout stability</span>
    </div>
    <div className="arch-sim-controls">
      <button aria-pressed={mode === 'csr'} onClick={() => setMode('csr')}>CSR (Client SPA)</button>
      <button aria-pressed={mode === 'ssr'} onClick={() => setMode('ssr')}>SSR (Server Render)</button>
      <button aria-pressed={mode === 'ssg'} onClick={() => setMode('ssg')}>SSG (Prerendered CDN)</button>
    </div>
    <div className="arch-flow-track">
      <div className="arch-node lit"><strong>TTFB</strong><em>{stats.ttfb} ms</em><small>First byte</small></div>
      <ArrowRight className="arch-arrow lit" size={16}/>
      <div className="arch-node lit"><strong>FCP</strong><em>{stats.fcp} ms</em><small>First paint</small></div>
      <ArrowRight className="arch-arrow lit" size={16}/>
      <div className="arch-node current"><strong>LCP</strong><em>{stats.lcp} ms</em><small>Main content</small></div>
      <ArrowRight className="arch-arrow lit" size={16}/>
      <div className="arch-node lit"><strong>CLS</strong><em>{stats.cls}</em><small>Visual shift</small></div>
    </div>
    <output className="arch-sim-out"><strong>{mode.toUpperCase()}:</strong> {stats.note}</output>
  </div>
}

function FrontendStateSim() {
  const [liked, setLiked] = useState(false)
  const [netOk, setNetOk] = useState(true)
  const [status, setStatus] = useState('Click "Toggle Like" to test optimistic UI + rollback.')

  function toggleLike() {
    const prev = liked
    const next = !prev
    setLiked(next)
    setStatus(next ? '0 ms: Heart lit up immediately! Sending POST /like in background…' : '0 ms: Unliked immediately! Syncing…')
    window.setTimeout(() => {
      if (netOk) {
        setStatus(`320 ms: Server confirmed 200 OK — UI stays ${next ? 'Liked' : 'Unliked'}.`)
      } else {
        setLiked(prev)
        setStatus('320 ms: Network failed (503)! Rolled back cleanly to previous state and showed retry toast.')
      }
    }, 360)
  }

  return <div className="arch-sim dotted">
    <div className="arch-sim-head">
      <strong>Optimistic UI &amp; Rollback Lab</strong>
      <span>Toggle network failures to see instant 0 ms feedback and automatic rollback</span>
    </div>
    <div className="arch-sim-controls">
      <button className="arch-sim-action" onClick={toggleLike}>{liked ? '♥ Liked (Click to unlike)' : '♡ Like post'}</button>
      <button aria-pressed={!netOk} onClick={() => setNetOk(v => !v)}>Network: {netOk ? 'Healthy (200 OK)' : 'Offline (503 Error)'}</button>
    </div>
    <output className="arch-sim-out">{status}</output>
  </div>
}

function FrontendScaleSim() {
  const [virtualized, setVirtualized] = useState(true)
  const total = 100_000
  const domNodes = virtualized ? 16 : total
  const ramMb = virtualized ? 18 : 490
  const fps = virtualized ? 60 : 8

  return <div className="arch-sim dotted">
    <div className="arch-sim-head">
      <strong>100,000-Row List Virtualization Lab</strong>
      <span>Compare mounting all 100,000 rows vs windowing only the visible viewport</span>
    </div>
    <div className="arch-sim-controls">
      <button aria-pressed={virtualized} onClick={() => setVirtualized(true)}>Virtualized Window (ON)</button>
      <button aria-pressed={!virtualized} onClick={() => setVirtualized(false)}>Plain .map() All Rows (OFF)</button>
    </div>
    <div className="arch-server-grid">
      <div className={`arch-server-box ${virtualized ? 'ok' : 'down'}`}><strong>Mounted DOM nodes</strong><span>{domNodes.toLocaleString()}</span></div>
      <div className={`arch-server-box ${virtualized ? 'ok' : 'hot'}`}><strong>Tab Memory</strong><span>{ramMb} MB</span></div>
      <div className={`arch-server-box ${virtualized ? 'ok' : 'down'}`}><strong>Scroll Frame Rate</strong><span>{fps} FPS</span></div>
    </div>
    <output className="arch-sim-out">
      {virtualized
        ? 'Only ~16 rows exist in the DOM at any instant (visible viewport + overscan). Memory stays flat at 18 MB and scrolling holds 60 FPS.'
        : 'Mounting 100,000 DOM rows freezes the main thread, burns ~490 MB of RAM, and drops scrolling to 8 FPS!'}
    </output>
  </div>
}

export function TopicSimulator({id}: {id: string}) {
  if (id === 'request-journey') return <RequestJourneySim/>
  if (id === 'scaling') return <ScalingSim/>
  if (id === 'databases') return <DatabaseSim/>
  if (id === 'caching') return <CacheSim/>
  if (id === 'queues') return <QueueSim/>
  if (id === 'apis-and-services') return <ApisSim/>
  if (id === 'resilience') return <ResilienceSim/>
  if (id === 'backend-api-auth') return <BackendApiAuthSim/>
  if (id === 'backend-data-consistency' || id === 'backend-capstone-payments') return <BackendConsistencySim/>
  if (id === 'backend-feeds-search') return <BackendFeedsSim/>
  if (id === 'frontend-rendering') return <FrontendRenderingSim/>
  if (id === 'frontend-state-cache') return <FrontendStateSim/>
  if (id === 'frontend-scale-realtime' || id === 'frontend-capstone-workspace') return <FrontendScaleSim/>
  return <BlueprintsSim/>
}
