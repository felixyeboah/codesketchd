import type {ArchDeepStudy} from './studyTypes.ts'
import type {ArchTopic} from './topics.ts'

export const archCapstones: ArchTopic[] = [
  {
    id: 'backend-capstone-payments',
    step: '15',
    tier: 'backend',
    tierLabel: 'Backend System Design',
    title: 'End-to-End Case Study: Design a Payment & Order Platform',
    shortTitle: 'Capstone: Payment Platform',
    subtitle: 'Walk through capacity math for 5M orders/day, idempotent APIs, double-entry SQL ledgers, outbox events, and gateway circuit breakers.',
    readTime: '11 min',
    analogyTitle: 'A bank vault with numbered deposit slips and an armored courier',
    analogy: 'Every checkout carries a unique numbered slip (Idempotency-Key) so tapping Pay twice never withdraws money twice. The vault records every cent in an immutable two-column ledger (Double-Entry) and drops a dispatch ticket in the same lockbox (Transactional Outbox). If the outside bank’s phone line jams, a Circuit Breaker pauses calls instead of freezing every teller window.',
    summary: 'Designing a real payment and order platform pulls every backend pattern together: start with 5M orders/day capacity math, separate fast ACID database commits from slow external gateway calls, enforce idempotency end to end, persist immutable double-entry ledger lines alongside outbox events, and isolate payment gateways behind timeouts, retries, and circuit breakers.',
    concepts: [
      {
        name: 'Capacity Math (5M Orders/Day)',
        plain: '5,000,000 orders ÷ 86,400 sec ≈ 58 orders/sec average; a 10x flash-sale spike hits ~580 writes/sec.',
        detail: 'At ~1.5 KB across order, ledger, and outbox rows, 5M orders/day adds ~7.5 GB/day (~2.7 TB/year)—comfortably served by a well-indexed PostgreSQL primary with monthly table partitioning and PgBouncer.',
        number: '58 avg · 580 peak/s',
      },
      {
        name: 'End-to-End Idempotency & State Machine',
        plain: 'Clients send `Idempotency-Key`; your backend persists it atomically AND forwards a deterministic key to Stripe/banks.',
        detail: 'Orders move strictly forward (`PENDING → AUTHORIZED → CAPTURED → FULFILLED` or `FAILED`), preventing duplicate captures when clients retry or webhooks arrive out of order.',
        number: 'Zero double-charges',
      },
      {
        name: 'Double-Entry Ledger + Transactional Outbox',
        plain: 'Every money movement writes balanced debit/credit rows AND an `outbox_events` row inside one atomic SQL transaction.',
        detail: 'Never hold a SQL transaction open while calling Stripe over HTTP—commit `PENDING` first, call the gateway outside the lock, then record capture + outbox atomically.',
        number: 'Sum(entries) === 0',
      },
      {
        name: 'Gateway Circuit Breaker & Async Webhooks',
        plain: 'Wrap external bank/Stripe calls in strict timeouts + circuit breakers, and deliver merchant webhooks asynchronously via queues with HMAC signatures.',
        detail: 'If Primary Gateway latency explodes past 2s or errors pass 50%, fail fast or route to a secondary PSP without exhausting app worker pools; reconcile settlement files nightly.',
        number: '99.99% checkout SLA',
      },
    ],
    steps: [
      {
        title: '1. Size the workload & strict SLAs',
        body: '5M orders/day = ~58 RPS avg, ~580 RPS peak, ~2.7 TB/year. Hard invariants: zero double charges, zero oversold stock, p95 checkout < 300 ms (excluding third-party 3DS prompts), and 99.99% availability.',
      },
      {
        title: '2. Lock down the API contract & idempotency',
        body: 'Expose `POST /v1/orders` requiring `Idempotency-Key` and `amountMinor` (integer cents, never floating-point dollars!). Return `201 Created` on first write and replay the stored response on duplicate keys.',
      },
      {
        title: '3. Split DB commit from external gateway I/O',
        body: 'Txn 1 (5 ms): insert idempotency key, decrement stock with `WHERE stock >= qty`, insert `PENDING` order, commit. Next: call Stripe/Bank with deterministic `idempotencyKey` guarded by a 3s timeout and Circuit Breaker.',
      },
      {
        title: '4. Record Double-Entry Ledger + Outbox atomically',
        body: 'Txn 2 (5 ms): mark order `CAPTURED`, append balanced ledger rows (`-amount` buyer clearing, `+amount` merchant payable, `+fee` platform revenue), and insert `order.captured` into `outbox_events`.',
      },
      {
        title: '5. Fan out webhooks & reconcile nightly',
        body: 'Outbox relay workers publish events to SQS/Kafka for receipts, fulfillment, and HMAC-signed merchant webhooks with exponential backoff + DLQ. A nightly job diffs your ledger against bank settlement reports.',
      },
    ],
    tradeoffs: [
      {
        option: 'Two-phase local commit (DB → Gateway → DB)',
        bestFor: 'Keeping DB transactions under 10 ms so slow payment gateways never exhaust Postgres connections.',
        watchOut: 'Requires a reconciler job to resolve orders stuck in `PENDING` if your server crashes right after the gateway succeeds.',
      },
      {
        option: 'Double-Entry Append-Only Ledger',
        bestFor: 'Auditability, refunds, partial captures, chargebacks, and exact accounting reconciliation.',
        watchOut: 'More rows than overwriting a single `balance` column; compute cached account snapshots periodically for fast balance reads.',
      },
      {
        option: 'Multi-PSP Failover (Stripe + Adyen)',
        bestFor: 'High-volume platforms where 10 minutes of gateway downtime costs hundreds of thousands of dollars.',
        watchOut: 'Vaulted card tokens are gateway-specific unless you use a PCI network token vault.',
      },
    ],
    pitfalls: [
      'Storing currency as IEEE-754 floating point (`19.99 * 3 = 59.970000000000006`) instead of integer minor units (`1999` cents) plus ISO-4217 currency code.',
      'Calling the external payment gateway inside an open PostgreSQL `BEGIN ... COMMIT` block and exhausting the connection pool during a 3-second gateway hiccup.',
      'Trusting browser-sent prices or skipping webhook HMAC verification instead of pricing items on the server and verifying signatures with constant-time comparison.',
    ],
    quiz: {
      question: 'Why should your backend commit a `PENDING` order and close the SQL transaction BEFORE calling Stripe or a bank API?',
      choices: [
        'Because SQL databases cannot store `PENDING` strings',
        'Holding a DB transaction open across a 1–5 second external HTTP call pins connections and row locks, collapsing the database under load',
        'Because Stripe rejects requests made from servers that use PostgreSQL',
      ],
      answer: 1,
      why: 'Database connections and row locks are precious. Keep SQL transactions to a few milliseconds: commit `PENDING`, call the gateway outside the lock with an idempotency key, then commit `CAPTURED` + ledger + outbox.',
    },
  },
  {
    id: 'frontend-capstone-workspace',
    step: '16',
    tier: 'frontend',
    tierLabel: 'Frontend System Design',
    title: 'End-to-End Case Study: Design a Real-Time Collaborative App',
    shortTitle: 'Capstone: Collaborative App',
    subtitle: 'Architect a Linear/Notion-style workspace with SSR shell, normalized cache, offline IndexedDB queue, 50K-row virtualization, and WebSocket delta sync.',
    readTime: '11 min',
    analogyTitle: 'A local studio notebook synced silently with a shared master board',
    analogy: 'Instead of mailing every keystroke to headquarters and waiting for a photocopy back, your browser keeps a clean local index of your workspace in IndexedDB, flips cards on screen in 0 ms (Optimistic UI), shines a spotlight on only the 20 rows currently visible (Virtualization), and trades tiny postcard diffs over a shared WebSocket whenever teammates edit.',
    summary: 'High-craft collaborative web apps like Linear and Notion feel faster than native desktop software by combining five frontend architecture layers: an instant SSR shell (LCP < 1.2s, CLS 0), a normalized entity store backed by IndexedDB, optimistic mutations with an offline outbox, windowed virtualization for 50,000+ items at 60 FPS, and sequence-numbered WebSocket delta sync.',
    concepts: [
      {
        name: 'SSR Shell + Local-First Warm Boot',
        plain: 'Stream lightweight SSR HTML + CSS immediately for LCP < 1.2s and CLS 0.00, then hydrate directly from IndexedDB on repeat visits.',
        detail: 'First paint shows the real workspace chrome and cached issues in ~90 ms without waiting on a 60 MB API dump; a background `sinceSeq` request pulls only changes since the last visit.',
        number: 'LCP < 1.2s · CLS 0',
      },
      {
        name: 'Normalized Entity Store (`byId` + Indexes)',
        plain: 'Store each issue, user, and label ONCE in `entities.issues[id]` so editing a title updates the board, sidebar, and command palette simultaneously.',
        detail: 'Components subscribe to fine-grained selectors (`useIssue(id)`) instead of the entire workspace object, avoiding cascading re-renders on every keystroke or incoming packet.',
        number: 'Single source of truth',
      },
      {
        name: 'Optimistic Mutations + IndexedDB Outbox',
        plain: 'Generate client UUIDs, apply edits to the local store in 0 ms, and persist a mutation record in IndexedDB until the server ACKs it.',
        detail: 'If Wi-Fi drops on a train, users keep creating and dragging issues seamlessly; when `online` returns, the outbox drains in order using each mutation’s idempotency ID.',
        number: '0 ms local write',
      },
      {
        name: '50K-Row Virtualization + WS Delta Sync',
        plain: 'Mount only ~20 visible DOM rows at 60 FPS (`translateY`) and apply tiny WebSocket patches (`{seq, op, patch}`) batched per animation frame.',
        detail: 'On reconnect, send `lastSeq` to `GET /sync?sinceSeq=...` to fill every gap missed during disconnect—never refetch all 50,000 rows!',
        number: '60 FPS · 20 DOM rows',
      },
    ],
    steps: [
      {
        title: '1. Nail the first 1,200 ms (SSR + Bundle Budget)',
        body: 'Render the navigation shell and active view skeleton on the server with fixed dimensions (CLS = 0). Keep initial JS under 150 KB gzip by lazy-loading the rich-text editor, command palette, and charts.',
      },
      {
        title: '2. Normalize workspace state & persist to IndexedDB',
        body: 'Store entities in flat maps (`issuesById`, `usersById`) mirrored to IndexedDB in a Web Worker so parsing 50,000 rows never blocks main-thread input (INP < 100 ms).',
      },
      {
        title: '3. Wire optimistic mutations + offline queue',
        body: 'Every edit writes a mutation `{mutationId, entityId, patch, baseVersion}` to the local store immediately and queues it in IndexedDB. On 409 conflict or error, roll back or merge cleanly.',
      },
      {
        title: '4. Virtualize boards & tables for 50,000+ rows',
        body: 'Compute `[startIndex, endIndex]` from scroll offset + overscan of 5 rows. Animate drag-and-drop previews strictly with GPU `transform` so scrolling stays locked at 60/120 FPS.',
      },
      {
        title: '5. Sync deltas over one shared WebSocket',
        body: 'Maintain a single app-wide WebSocket (or SharedWorker across tabs), batch incoming deltas in a `requestAnimationFrame` queue, and catch up missed events using a monotonic `lastSeq` cursor on reconnect.',
      },
    ],
    tradeoffs: [
      {
        option: 'Field-Level LWW (Last-Write-Wins)',
        bestFor: 'Structured fields like issue status, priority, assignee, and due date.',
        watchOut: 'Not sufficient for two users typing simultaneously inside the same paragraph—use a CRDT (Yjs/Automerge) for rich-text bodies.',
      },
      {
        option: 'IndexedDB Local Sync Engine',
        bestFor: 'Power-user workspaces opened all day (Linear, Notion, Figma) with instant search and offline edits.',
        watchOut: 'Requires careful schema migrations, storage quota checks, and clearing sensitive data on logout.',
      },
      {
        option: 'SharedWorker WebSocket Multiplexing',
        bestFor: 'Users who open 8 tabs of the same workspace—cuts server connections by 8x.',
        watchOut: 'Needs a graceful fallback to per-tab WebSocket + `BroadcastChannel` on browsers without SharedWorker support.',
      },
    ],
    pitfalls: [
      'Refetching the entire `/api/issues` list on every incoming WebSocket event instead of applying the tiny delta patch.',
      'Running `JSON.parse()` on a 40 MB bootstrap payload on the main UI thread, freezing clicks and animations for 1.5 seconds.',
      'Forgetting to wipe IndexedDB on user sign-out, leaking Workspace A’s cached issues on a shared computer.',
    ],
    quiz: {
      question: 'In a Linear-style workspace storing 50,000 issues, why do we store entities in a normalized map (`issuesById[id]`) instead of nested arrays per view?',
      choices: [
        'JavaScript arrays cannot hold more than 10,000 elements',
        'Updating an issue once by ID instantly stays consistent across the board, sidebar, search, and detail view in O(1) time without duplicating data',
        'Normalized maps automatically encrypt data over HTTPS',
      ],
      answer: 1,
      why: 'In a normalized store, each entity lives in one canonical place. Patching `issuesById["ISS-42"]` takes O(1) time and guarantees every view displaying `ISS-42` reflects the update without stale copies.',
    },
  },
]

export const archDeepStudies: Record<string, ArchDeepStudy> = {
  'request-journey': {
    examples: [
      {
        title: 'CDN Edge & Browser Cache-Control Headers',
        language: 'http',
        why: 'Separates immutable fingerprinted static bundles (1-year cache) from semi-dynamic pages using stale-while-revalidate so users get sub-30 ms edge responses while the CDN refreshes in the background.',
        code: `# 1. Immutable hashed JS/CSS/image bundle (e.g. app.8f3a1c.js)
HTTP/2 200 OK
Cache-Control: public, max-age=31536000, immutable
Content-Encoding: br

# 2. Public storefront/catalog HTML (serve fast at edge, refresh silently)
HTTP/2 200 OK
Cache-Control: public, max-age=0, s-maxage=60, stale-while-revalidate=300
ETag: "menu-v42-9c81a"
Vary: Accept-Encoding

# 3. Private authenticated API response (NEVER cache on shared CDN)
HTTP/2 200 OK
Cache-Control: private, no-store`,
      },
      {
        title: 'PostgreSQL Connection Pool with Explicit Timeouts',
        language: 'typescript',
        why: 'Reuses warm TCP + TLS connections to PostgreSQL across thousands of HTTP requests instead of paying a ~15 ms handshake and exhausting `max_connections` on every request.',
        code: `import {Pool} from 'pg'

export const db = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 20,                        // Bound connections per app instance
  idleTimeoutMillis: 30_000,      // Recycle idle sockets cleanly
  connectionTimeoutMillis: 2_000, // Fail fast if pool is saturated
  statement_timeout: 5_000,       // Kill runaway SQL queries at 5s
})

export async function getProduct(id: string) {
  const {rows} = await db.query(
    'SELECT id, name, price_cents FROM products WHERE id = $1',
    [id],
  )
  return rows[0] ?? null
}`,
      },
    ],
    caseStudy: {
      title: 'Global Storefront Dropping TTFB from 620 ms to 32 ms',
      context: 'An e-commerce brand hosted solely in `us-east-1` launched in Europe and West Africa. Mobile shoppers saw 4-second page loads and high cart abandonment even though the origin database was only at 18% CPU.',
      numbers: [
        '18M pageviews/day (~208 req/s avg, ~1,250 req/s peak)',
        'Origin-to-Accra RTT: ~165 ms × 3 (DNS + TCP + TLS) = ~495 ms before first byte',
        '3.8 MB average assets/page = ~4.75 GB/s peak egress without CDN',
        'Origin DB pool: 20 connections/node across 4 stateless app nodes',
      ],
      bottleneck: 'Every HTML page, hero image, and JS bundle traveled across the Atlantic directly to origin app servers, while HTTP/1.1 non-pooled DB calls added another 120 ms on origin.',
      architectureFix: [
        'Placed Cloudflare CDN in front of the origin with HTTP/3 (QUIC) to collapse TCP + TLS handshakes to 1-RTT at the nearest edge.',
        'Marked fingerprinted JS/CSS/WebP assets `max-age=31536000, immutable` and catalog pages `s-maxage=60, stale-while-revalidate=300`.',
        'Moved uploads to object storage (R2/S3) served via edge instead of streaming files through Node app servers.',
        'Replaced per-request database clients with a bounded `pg.Pool` (`max: 20`) and enabled keep-alive between LB and origin.',
      ],
      outcome: '94% of traffic served from edge nodes in < 32 ms TTFB, origin egress bills dropped 88%, and international mobile checkout conversion rose 19%.',
    },
    flawChallenge: {
      title: 'The Per-Request Database Connection Storm',
      brokenScenario: 'A newly launched API works cleanly for 10 beta users, then completely crashes with `FATAL: sorry, too many clients already` 30 seconds after a Product Hunt post brings 180 concurrent requests.',
      brokenSnippet: `app.get('/api/orders/:id', async (req, res) => {
  const client = new pg.Client({ connectionString: process.env.DATABASE_URL })
  await client.connect() // Brand new TCP + TLS + Postgres backend process!
  const { rows } = await client.query('SELECT * FROM orders WHERE id = $1', [req.params.id])
  res.json(rows[0])
  // Bug 2: If query throws, client.end() never even runs!
  await client.end()
})`,
      hint: 'Count how many PostgreSQL processes get forked when 180 users hit this endpoint in the same 50 ms window—and what happens when a query throws an error.',
      whatBreaks: 'PostgreSQL defaults to `max_connections = 100`. Opening a fresh `pg.Client` per HTTP request spawns a new OS process (~5–10 MB RAM + ~15 ms handshake each). At 101 concurrent requests the database rejects every new connection, and any thrown error leaks the socket permanently.',
      productionFix: 'Create one shared `pg.Pool` (or place PgBouncer in transaction-pooling mode) at app startup with bounded `max`, `connectionTimeoutMillis`, and `statement_timeout`. Borrow and release pooled connections automatically via `pool.query(...)`.',
      takeaway: 'Never open a fresh database connection per HTTP request—pool connections at startup and put a hard ceiling on concurrency.',
    },
    extraQuiz: {
      question: 'What does `Cache-Control: public, s-maxage=60, stale-while-revalidate=300` tell a CDN edge node to do when a cached page is 90 seconds old?',
      choices: [
        'Immediately return the slightly stale cached copy in ~15 ms while quietly fetching a fresh copy from origin in the background',
        'Block the user for 300 seconds until the database finishes rebuilding the page',
        'Refuse to cache the response on the CDN and forward every request to origin',
      ],
      answer: 0,
      why: '`s-maxage=60` keeps the page fresh for 60s. Between 60s and 360s (`60 + 300`), the CDN serves the cached copy instantly while revalidating asynchronously so users never wait on an origin round-trip.',
    },
  },

  scaling: {
    examples: [
      {
        title: 'Nginx Load Balancer with Least-Connections & Health Checks',
        language: 'nginx',
        why: 'Routes traffic to the least-busy healthy app server, stops sending requests to a crashed node after 2 failed checks, and keeps upstream TCP sockets warm.',
        code: `upstream app_fleet {
  least_conn;                      # Route to server with fewest active requests
  server 10.0.1.11:8080 max_fails=2 fail_timeout=15s;
  server 10.0.1.12:8080 max_fails=2 fail_timeout=15s;
  server 10.0.1.13:8080 max_fails=2 fail_timeout=15s;
  keepalive 64;                    # Reuse TCP connections to app servers
}

server {
  listen 443 ssl http2;
  location / {
    proxy_pass http://app_fleet;
    proxy_http_version 1.1;
    proxy_set_header Connection "";
    proxy_connect_timeout 2s;
    proxy_read_timeout 10s;
    proxy_next_upstream error timeout http_502 http_503;
  }
}`,
      },
      {
        title: 'Stateless Redis Sessions + Liveness vs Readiness Probes',
        language: 'typescript',
        why: 'Stores sessions in Redis so any server can authenticate any request, and separates `/healthz` (process alive) from `/readyz` (ready to take traffic) so graceful deploys never drop in-flight requests.',
        code: `let isShuttingDown = false

// Liveness: ONLY checks if the event loop is alive (never query DB here!)
app.get('/healthz', (_req, res) => res.status(200).json({ ok: true }))

// Readiness: tells Load Balancer when to stop sending NEW traffic during deploy
app.get('/readyz', async (_req, res) => {
  if (isShuttingDown) return res.status(503).json({ ready: false })
  const pong = await redis.ping().catch(() => null)
  return res.status(pong === 'PONG' ? 200 : 503).json({ ready: pong === 'PONG' })
})

process.on('SIGTERM', () => {
  isShuttingDown = true // LB drains this node while in-flight requests finish
})`,
      },
    ],
    caseStudy: {
      title: 'Surviving a 36x Flash-Sale Spike Without Crashing the Database',
      context: 'A sneaker drop app normally handled 500 RPS on 2 servers. At 10:00 AM drop time, traffic jumped to 18,000 RPS in 45 seconds. Auto-scaling booted 30 pods—and immediately took down the primary database.',
      numbers: [
        'Baseline: 500 RPS · Flash peak: 18,000 RPS (36x in 45s)',
        'Cold container boot + warmup: ~110 seconds (too slow for a 45s spike)',
        '30 app pods × 25 DB connections = 750 connections (Postgres limit: 300)',
        'Target p95 during drop: < 180 ms with 0 dropped checkouts',
      ],
      bottleneck: 'Two compounding failures: reactive CPU auto-scaling arrived 2 minutes late, and scaling out to 30 app servers multiplied database connections past PostgreSQL’s ceiling.',
      architectureFix: [
        'Externalized all cart/session state to Redis Cluster so pods became 100% stateless and interchangeable.',
        'Inserted PgBouncer in transaction-pooling mode so 30 app pods multiplexed safely onto 60 real Postgres connections.',
        'Pre-scaled the fleet 15 minutes before scheduled drops and served the static drop catalog directly from CDN edge.',
        'Configured graceful `SIGTERM` draining via `/readyz` so rolling deploys and scale-downs dropped zero in-flight checkouts.',
      ],
      outcome: 'Handled 22,000 peak RPS at 95 ms p95 latency, zero 502 errors, and Postgres CPU stayed below 55%.',
    },
    flawChallenge: {
      title: 'The Sticky-Memory Logout & Health-Check Cascade',
      brokenScenario: 'After scaling from 1 server to 4 servers behind a Load Balancer, users randomly get logged out every second click—and whenever Postgres slows down for 4 seconds, Kubernetes restarts all 4 app servers simultaneously.',
      brokenSnippet: `const sessions = new Map<string, { userId: string }>() // In-process RAM!

app.post('/login', (req, res) => {
  const sid = crypto.randomUUID()
  sessions.set(sid, { userId: req.body.userId })
  res.cookie('sid', sid).json({ ok: true })
})

// Wired to Kubernetes livenessProbe every 5s!
app.get('/healthz', async (_req, res) => {
  await db.query('SELECT count(*) FROM orders') // Slow full-table scan!
  res.sendStatus(200)
})`,
      hint: 'Look at where `sessions` lives across 4 processes, and ask what happens if `/healthz` fails because of a slow database table scan.',
      whatBreaks: '1) Round-robin load balancing sends Request #2 to Server B, whose local `Map` does not contain `sid`, logging the user out. 2) Putting a heavy DB query inside a liveness probe causes a brief DB hiccup to fail `/healthz` on ALL 4 pods at once—triggering a full cluster restart storm.',
      productionFix: 'Store sessions in shared Redis (or signed short-lived JWT + Redis refresh token). Keep `/healthz` purely in-process (no external I/O) and use a fast lightweight check in `/readyz` only when needed.',
      takeaway: 'Keep app servers stateless, and never put slow downstream database queries inside a liveness probe.',
    },
    extraQuiz: {
      question: 'What is the key difference between a Liveness probe (`/healthz`) and a Readiness probe (`/readyz`) behind a Load Balancer?',
      choices: [
        'Liveness runs only in development; Readiness runs only in production',
        'Liveness encrypts traffic; Readiness compresses JSON responses',
        'A failed Liveness probe restarts the crashed process, whereas a failed Readiness probe simply stops routing new traffic to that server while it warms up or drains',
      ],
      answer: 2,
      why: 'Readiness lets a server opt out of traffic cleanly during startup, shutdown, or temporary overload without getting killed and restarted mid-request.',
    },
  },

  databases: {
    examples: [
      {
        title: 'Zero-Downtime Composite Partial Index & EXPLAIN ANALYZE',
        language: 'sql',
        why: 'Indexes equality columns first (`tenant_id`), sort columns second (`created_at DESC`), filters out archived rows with a partial `WHERE` clause, and uses `CONCURRENTLY` so production writes are never blocked.',
        code: `-- Before: Seq Scan on 45M rows -> 1,420 ms, 180,000 buffers read
EXPLAIN (ANALYZE, BUFFERS)
SELECT id, total_cents, created_at
FROM orders
WHERE tenant_id = 42 AND status = 'open'
ORDER BY created_at DESC
LIMIT 25;

-- Fix: Online composite partial index (does NOT lock writes)
CREATE INDEX CONCURRENTLY idx_orders_tenant_open_recent
ON orders (tenant_id, created_at DESC)
WHERE status = 'open';

-- After: Index Scan -> 1.8 ms, 6 buffers read (780x faster!)`,
      },
      {
        title: 'Read-Your-Own-Writes Replica Router',
        language: 'typescript',
        why: 'Routes 90% of read queries to Read Replicas while sticking a user to the Primary for 5 seconds right after they write, eliminating stale-profile bugs caused by replication lag.',
        code: `async function queryForUser<T>(userId: string, sql: string, params: unknown[]) {
  // Check if this user wrote in the last 5 seconds (stored in Redis)
  const recentlyWrote = await redis.exists(\`rw:primary:\${userId}\`)
  const pool = recentlyWrote ? primaryPool : replicaPool
  return pool.query<T>(sql, params)
}

async function updateProfile(userId: string, displayName: string) {
  await primaryPool.query(
    'UPDATE users SET display_name = $1 WHERE id = $2',
    [displayName, userId],
  )
  // Pin this user's reads to Primary for 5s (well above ~50 ms replica lag)
  await redis.set(\`rw:primary:\${userId}\`, '1', 'EX', 5)
}`,
      },
    ],
    caseStudy: {
      title: 'Scaling a 45M-Row SaaS Postgres Database Without Sharding',
      context: 'A B2B order management SaaS reached 45 million rows (650 GB). Dashboard loads stalled at 1.4 seconds during business hours, and the team considered an expensive 6-month sharding rewrite.',
      numbers: [
        '45M rows in `orders` (650 GB with indexes), growing 2M rows/month',
        'Traffic shape: 4,500 read QPS / 450 write QPS (10:1 read-heavy)',
        'Only 4% of orders have `status = \'open\'` (active working set: ~1.8M rows)',
        'Primary CPU pegged at 94% during peak reporting hours',
      ],
      bottleneck: 'Open-order dashboards scanned thousands of closed historical rows per tenant, while heavy CSV export queries ran on the same Primary handling live writes.',
      architectureFix: [
        'Added a composite partial index `(tenant_id, created_at DESC) WHERE status = \'open\'`—shrinking the hot index by 95% so it stayed 100% inside RAM.',
        'Deployed 2 Read Replicas for analytics, CSV exports, and general browsing, with a 5-second Primary stickiness cookie/Redis key after writes.',
        'Partitioned historical `orders` by month so old partitions could be vacuumed and archived cleanly without bloating live indexes.',
        'Added PgBouncer in transaction-pooling mode to cap active Primary connections at 80.',
      ],
      outcome: 'p99 dashboard query dropped from 1,420 ms to 11 ms, Primary CPU fell from 94% to 24%, and the team deferred sharding for 3+ years.',
    },
    flawChallenge: {
      title: 'The Production Migration That Froze Checkout for 8 Minutes',
      brokenScenario: 'An engineer notices slow lookups on a 120M-row `payments` table and runs a quick schema migration during Tuesday afternoon peak traffic. Immediately, every checkout across the site hangs and times out.',
      brokenSnippet: `-- Migration 042_add_indexes.sql (run on 120M-row live table!)
CREATE INDEX idx_payments_status ON payments (status);
CREATE INDEX idx_payments_user_created ON payments (created_at, user_id);`,
      hint: 'Check what lock a plain `CREATE INDEX` acquires in PostgreSQL, AND check the column order in the second index for `WHERE user_id = $1 ORDER BY created_at DESC`.',
      whatBreaks: '1) Standard `CREATE INDEX` takes a `SHARE` lock that blocks ALL `INSERT`, `UPDATE`, and `DELETE` statements on `payments` until the entire 120M-row index finishes building (8+ minutes!). 2) Putting `created_at` before `user_id` cannot efficiently satisfy `WHERE user_id = $1 ORDER BY created_at DESC`—the equality column must come first.',
      productionFix: 'Always use `CREATE INDEX CONCURRENTLY` in production (outside a transaction block), put equality columns before range/sort columns `(user_id, created_at DESC)`, and use a partial index instead of indexing a low-cardinality column like `status`.',
      takeaway: 'Online index builds (`CONCURRENTLY`) and leftmost-prefix column order prevent both self-inflicted outages and useless indexes.',
    },
    extraQuiz: {
      question: 'You frequently run `SELECT * FROM orders WHERE tenant_id = $1 ORDER BY created_at DESC LIMIT 20`. Which B-Tree composite index serves this query fastest?',
      choices: [
        '`(tenant_id, created_at DESC)` — equality filter first, sort column second',
        '`(created_at DESC, tenant_id)` — sort column first, equality filter second',
        'Two separate single-column indexes on `(tenant_id)` and `(created_at)`',
      ],
      answer: 0,
      why: 'A B-Tree sorts by the leftmost column first. Putting the equality column (`tenant_id`) first groups all of that tenant’s rows together, already pre-sorted by `created_at DESC`, letting Postgres read just 20 entries and stop.',
    },
  },

  caching: {
    examples: [
      {
        title: 'Cache-Aside with Singleflight Coalescing & TTL Jitter',
        language: 'typescript',
        why: 'Prevents a Cache Stampede (Thundering Herd): if 500 requests miss a hot key at the exact same millisecond, only ONE queries PostgreSQL while the other 499 await the same in-flight promise.',
        code: `const inFlight = new Map<string, Promise<Product | null>>()

export async function getProductCached(id: string): Promise<Product | null> {
  const key = \`product:v3:\${id}\`
  const hit = await redis.get(key)
  if (hit) return JSON.parse(hit)

  // Coalesce concurrent misses for the same key into ONE DB query
  if (!inFlight.has(key)) {
    const load = (async () => {
      const product = await db.findProduct(id)
      const jitter = Math.floor(Math.random() * 15) // 60s–75s prevents synchronized expiry
      await redis.set(key, JSON.stringify(product), 'EX', 60 + jitter)
      return product
    })().finally(() => inFlight.delete(key))
    inFlight.set(key, load)
  }
  return inFlight.get(key)!
}`,
      },
      {
        title: 'Write-Through Invalidation & Negative Caching',
        language: 'typescript',
        why: 'Updates the DB first and deletes the stale cache key so concurrent readers repopulate fresh data—and briefly caches missing IDs (`"__NULL__"`) to block cache-penetration bot attacks.',
        code: `export async function updateProductPrice(id: string, priceCents: number) {
  await db.query('UPDATE products SET price_cents = $1 WHERE id = $2', [priceCents, id])
  // Delete instead of blind SET so out-of-order writers don't leave stale JSON
  await redis.del(\`product:v3:\${id}\`)
}

export async function getProductSafe(id: string) {
  const key = \`product:v3:\${id}\`
  const raw = await redis.get(key)
  if (raw === '__NULL__') return null // Short negative cache blocks random-ID scans
  if (raw) return JSON.parse(raw)

  const row = await db.findProduct(id)
  await redis.set(key, row ? JSON.stringify(row) : '__NULL__', 'EX', row ? 90 : 15)
  return row
}`,
      },
    ],
    caseStudy: {
      title: 'Eliminating a 60-Second Cache Stampede on a Viral Product Launch',
      context: 'Every 60 seconds during a celebrity product drop, a storefront’s p99 latency spiked from 18 ms to 6.8 seconds and Postgres CPU hit 100%, even though Redis hit ratio averaged 98.5%.',
      numbers: [
        '120M product views/day · 8,000 peak RPS on 1 hot SKU',
        'Single hot key `sku:hoodie-01` expired every 60.0 seconds',
        '2,400 concurrent misses hit Postgres inside a 300 ms window on expiry',
        'Redis memory: 12 GB cluster · 99.3% hit rate after fix',
      ],
      bottleneck: 'Every app server saw a cache miss simultaneously when the hot SKU’s exact 60-second TTL expired, firing 2,400 identical `SELECT` queries at Postgres before the first response could repopulate Redis.',
      architectureFix: [
        'Added in-process Singleflight coalescing so each of the 10 app nodes sent at most 1 DB query on a miss instead of 240.',
        'Added randomized TTL jitter (`60 + random(0..15)s`) across all catalog keys to eliminate synchronized top-of-the-minute expiry waves.',
        'Implemented soft-TTL background refresh: serve the cached copy while one worker refreshes the key 10 seconds before hard expiry.',
        'Cached anonymous product HTML at the CDN edge (`s-maxage=30, stale-while-revalidate=60`), absorbing 92% of traffic before Redis.',
      ],
      outcome: 'Database QPS during drops fell by 96%, the 60-second latency spikes vanished completely, and p99 stayed flat at 14 ms.',
    },
    flawChallenge: {
      title: 'The Shared CDN Header That Leaked Customer Accounts',
      brokenScenario: 'To speed up the user dashboard, a developer adds a CDN caching header to `/api/account/summary`. Minutes later, support tickets flood in: users are seeing other strangers’ names and order histories!',
      brokenSnippet: `app.get('/api/account/summary', requireAuth, async (req, res) => {
  const summary = await db.getAccountSummary(req.user.id)
  // "Make the dashboard fast on Cloudflare!"
  res.setHeader('Cache-Control', 'public, max-age=300')
  res.json(summary)
})`,
      hint: 'What is the CDN cache key for `GET /api/account/summary` when `Cache-Control: public` is set without varying on user identity?',
      whatBreaks: 'CDN edges key cached objects by URL path by default. Marking a personalized endpoint `public, max-age=300` tells the edge server to store Alice’s JSON under `/api/account/summary` and serve that exact response to Bob, Carol, and everyone else in the same region for 5 minutes!',
      productionFix: 'Always set `Cache-Control: private, no-store` on user-specific API endpoints. If you want fast reads for per-user data, cache it in Redis keyed explicitly by user ID (`summary:v1:${req.user.id}`) behind your authenticated API server.',
      takeaway: 'Never put `Cache-Control: public` on authenticated or user-specific responses—shared caches key by URL, not by user.',
    },
    extraQuiz: {
      question: 'Why should you add a small random jitter (e.g. `TTL = 300s + random(0..30s)`) when caching thousands of items loaded together?',
      choices: [
        'To reduce the RAM size of each Redis value by 30%',
        'To encrypt cache keys against SQL injection',
        'To prevent thousands of keys from expiring at the exact same second and triggering a simultaneous database stampede',
      ],
      answer: 2,
      why: 'If a batch job warms 10,000 keys at 12:00:00 with an identical 300s TTL, all 10,000 expire at 12:05:00 sharp. Jitter spreads expirations smoothly across a 30-second window.',
    },
  },

  queues: {
    examples: [
      {
        title: 'Idempotent SQS Worker with Safe ACK Ordering',
        language: 'typescript',
        why: 'Uses an atomic DB guard (`INSERT ... ON CONFLICT DO NOTHING`) so redelivered jobs never send duplicate emails or charges, and only deletes the queue message AFTER durable work succeeds.',
        code: `export async function handleReceiptJob(msg: SQSMessage) {
  const { orderId, eventId } = JSON.parse(msg.Body)

  // Atomic idempotency claim: second delivery sees rowCount === 0 and exits safely
  const claim = await db.query(
    \`INSERT INTO processed_jobs (event_id, processed_at)
     VALUES ($1, NOW()) ON CONFLICT (event_id) DO NOTHING\`,
    [eventId],
  )
  if (claim.rowCount === 0) {
    await sqs.deleteMessage(msg.ReceiptHandle) // Already handled; ACK safely
    return
  }

  const order = await db.findOrder(orderId) // Fetch fresh state; don't trust stale payloads
  await emailProvider.sendReceipt(order)

  // ACK ONLY AFTER work completes! If we crash earlier, SQS redelivers after VisibilityTimeout
  await sqs.deleteMessage(msg.ReceiptHandle)
}`,
      },
      {
        title: 'Queue + Dead-Letter Queue (DLQ) & Backoff Policy',
        language: 'json',
        why: 'Bounds retries so a malformed "poison pill" job gets quarantined in the DLQ after 5 attempts instead of looping forever and starving healthy jobs.',
        code: `{
  "QueueName": "video-transcode-jobs",
  "VisibilityTimeout": 180,
  "MessageRetentionPeriod": 345600,
  "ReceiveMessageWaitTimeSeconds": 20,
  "RedrivePolicy": {
    "deadLetterTargetArn": "arn:aws:sqs:us-east-1:123456789012:video-transcode-dlq",
    "maxReceiveCount": 5
  },
  "ScalingRule": {
    "metric": "ApproximateAgeOfOldestMessage",
    "targetSeconds": 30,
    "minWorkers": 2,
    "maxWorkers": 60
  }
}`,
      },
    ],
    caseStudy: {
      title: 'Decoupling a 2M/Day Video & Invoice Pipeline for a Creator Platform',
      context: 'Creators uploaded recordings right after live classes ended. Because the upload endpoint synchronously generated thumbnails, PDFs, and 720p transcodes, API requests timed out after 30s and dropped 14% of uploads during evening peaks.',
      numbers: [
        '2M jobs/day (~23 jobs/sec avg, ~120 jobs/sec top-of-hour burst)',
        'Average transcode duration: 45s CPU per asset',
        'Peak compute demand: ~1,100 concurrent worker cores during burst',
        'Target API upload response: < 100 ms · Job SLA: < 3 min end-to-end',
      ],
      bottleneck: 'Running 45-second CPU-bound transcodes on synchronous HTTP web servers blocked every worker thread and caused clients to retry timed-out uploads—multiplying load 3x.',
      architectureFix: [
        'Switched uploads to direct browser-to-S3 presigned URLs so binary video bytes bypassed the API servers completely.',
        'Published a tiny `{assetId, s3Key}` message to SQS on upload completion, returning `202 Accepted` in 65 ms.',
        'Autoscaled a fleet of Spot GPU/CPU workers driven by `ApproximateAgeOfOldestMessage` rather than average CPU.',
        'Made workers idempotent via unique `asset_id` state transitions and routed corrupt files to a DLQ after 5 tries with Slack alerts.',
      ],
      outcome: 'API p95 dropped from 29,000 ms (timeouts) to 65 ms, upload failure rate hit 0.0%, and Spot worker scaling cut compute costs by 42%.',
    },
    flawChallenge: {
      title: 'The Early-ACK Data Loss & Poison-Pill Freeze',
      brokenScenario: 'A background worker consumes invoice jobs from RabbitMQ/SQS. After an unexpected OOM kill, 400 paid customers never receive their invoices—and one corrupted JSON payload later freezes all 10 workers at 100% CPU.',
      brokenSnippet: `async function consumeLoop() {
  while (true) {
    const msg = await queue.receive()
    await queue.ack(msg) // Bug 1: ACK before doing the work!
    try {
      const job = JSON.parse(msg.body) // Corrupt payload throws every time
      await generatePdfAndEmail(job)
    } catch (err) {
      // Bug 2: Re-enqueue immediately with zero retry limit or DLQ!
      await queue.publish(msg.body)
    }
  }
}`,
      hint: 'Trace two paths: (1) the process gets killed on line 6, and (2) `msg.body` is invalid JSON.',
      whatBreaks: '1) ACKing before `generatePdfAndEmail` succeeds means if the worker crashes mid-job, the message is gone forever (at-most-once loss). 2) Re-publishing failed messages without a max-attempt counter or backoff turns one malformed message into an infinite tight loop that consumes 100% of worker capacity.',
      productionFix: 'ACK only AFTER the job finishes durably, enforce idempotency for safe redelivery, apply exponential backoff on transient errors, and move messages that exceed `maxReceiveCount` (e.g., 5) to a Dead-Letter Queue.',
      takeaway: 'ACK after work succeeds, never before—and always cap retries with a Dead-Letter Queue so one poison pill cannot jam the whole fleet.',
    },
    extraQuiz: {
      question: 'In Amazon SQS (or similar work queues), why must the queue’s `VisibilityTimeout` be longer than the maximum time a worker takes to finish a job?',
      choices: [
        'If the worker is still running when `VisibilityTimeout` expires, the queue assumes the worker crashed and hands the exact same job to a second worker concurrently',
        'Because SQS deletes any message whose processing time is shorter than `VisibilityTimeout`',
        'Because `VisibilityTimeout` sets the maximum payload size in kilobytes',
      ],
      answer: 0,
      why: 'While a job is in flight, `VisibilityTimeout` hides it from other workers. If it expires too early, duplicate workers execute the same job at the same time (or you must extend the lease via heartbeat).',
    },
  },

  'apis-and-services': {
    examples: [
      {
        title: 'Backward-Compatible Internal gRPC Contract (.proto)',
        language: 'protobuf',
        why: 'Uses binary Protobuf over HTTP/2 for low-latency service-to-service RPCs and preserves field tag numbers so rolling deploys never break older callers.',
        code: `syntax = "proto3";
package inventory.v1;

service InventoryService {
  rpc ReserveStock (ReserveStockRequest) returns (ReserveStockResponse);
}

message ReserveStockRequest {
  string idempotency_key = 1;
  string sku_id = 2;
  int32 quantity = 3;
  // Additive evolution: NEVER reuse tag 4 if deprecated—mark it reserved!
  string warehouse_region = 5;
  reserved 4;
}

message ReserveStockResponse {
  bool reserved = 1;
  int32 remaining_stock = 2;
}`,
      },
      {
        title: 'Modular Monolith Public Boundary (Zero Direct Table Reach-In)',
        language: 'typescript',
        why: 'Enforces clean internal module boundaries inside a single deployable app: instant in-memory calls today, trivial to extract into a network service later if scaling demands it.',
        code: `// modules/billing/public.ts — the ONLY file other modules may import
export interface BillingApi {
  chargeOrder(input: {
    orderId: string
    amountCents: number
    idempotencyKey: string
  }): Promise<{ receiptId: string }>
}

// modules/orders/checkout.ts — talks to BillingApi, NEVER imports billing DB tables!
export async function completeCheckout(billing: BillingApi, order: Order) {
  const receipt = await billing.chargeOrder({
    orderId: order.id,
    amountCents: order.totalCents,
    idempotencyKey: \`order:\${order.id}\`,
  })
  return { orderId: order.id, receiptId: receipt.receiptId }
}`,
      },
    ],
    caseStudy: {
      title: 'Unwinding a 14-Microservice "Distributed Monolith" Back to a Modular Monolith',
      context: 'An 18-engineer logistics startup split its backend into 14 microservices early. A simple "Track Shipment" request hopped synchronously across 6 services, and changing one column broke 4 teams.',
      numbers: [
        '600K shipments/day · 18 backend engineers across 3 squads',
        '6 synchronous REST hops per checkout: p99 latency 1,920 ms',
        'Availability math: 0.995^6 = 97.0% end-to-end (21 hrs downtime/mo!)',
        '14 repos + 14 CI pipelines sharing 1 central Postgres database',
      ],
      bottleneck: 'Tightly coupled business domains were separated by unreliable network hops while still sharing database tables—delivering all the latency and failure modes of microservices with zero autonomy.',
      architectureFix: [
        'Consolidated 9 core domain services (Orders, Billing, Users, Dispatch) into one Modular Monolith with lint-enforced module import boundaries.',
        'Kept only 2 genuinely independent services: a Python GPU ETA-prediction service and a Go high-throughput GPS ingestion service.',
        'Replaced chatty internal JSON chains with in-memory module calls (inside monolith) and gRPC + async events to the 2 satellite services.',
        'Adopted additive-only API contract versioning tested via consumer contract checks in CI.',
      ],
      outcome: 'p99 latency plunged from 1,920 ms to 140 ms, end-to-end availability rose to 99.96%, and feature delivery speed quadrupled.',
    },
    flawChallenge: {
      title: 'The Shared-Database Microservice & Breaking JSON Rename',
      brokenScenario: 'The Billing microservice reads directly from the Orders microservice’s table for "speed", and the Orders team renames `price` to `totalCents` in their public REST API during a routine deploy.',
      brokenSnippet: `// Inside billing-service (reaches into orders-service's private DB!)
const { rows } = await sharedDb.query(
  'SELECT id, price FROM orders_schema.orders WHERE user_id = $1', [userId]
)

// Inside orders-service v1 API response (renamed in place!)
// Before: { "id": "ord_1", "price": 1999 }
// After:  { "id": "ord_1", "totalCents": 1999 } // Older iOS apps crash!`,
      hint: 'Check what happens when `orders-service` refactors its internal column name `price`, and what happens to users still running last week’s iOS app.',
      whatBreaks: '1) Reaching directly into another service’s database tables destroys service independence—any internal schema refactor breaks Billing silently in production. 2) Renaming or removing a JSON field in place immediately breaks every mobile client and partner webhook expecting `price`.',
      productionFix: 'Give each service private ownership of its tables and expose versioned APIs or domain events. Evolve API contracts additively: return BOTH `price` and `totalCents` during a deprecation window before retiring old fields in `/v2/`.',
      takeaway: 'Never share database tables across microservices, and always evolve live API schemas additively.',
    },
    extraQuiz: {
      question: 'You need to rename the field `cost` to `amountCents` in a public REST API used by mobile apps. What is the safest rollout strategy?',
      choices: [
        'Rename `cost` to `amountCents` immediately and tell users to update their app',
        'Add `amountCents` alongside `cost` (expand), migrate clients to read `amountCents`, and only remove `cost` in a new major version after old clients drop off (contract)',
        'Return `cost` on even minutes and `amountCents` on odd minutes',
      ],
      answer: 1,
      why: 'The Expand-and-Contract pattern keeps every older mobile app working seamlessly during the transition without forcing an impossible simultaneous global upgrade.',
    },
  },

  resilience: {
    examples: [
      {
        title: 'Bounded Timeout + Full-Jitter Exponential Backoff',
        language: 'typescript',
        why: 'Sets a hard per-attempt deadline, retries ONLY transient failures (5xx, 429, network), and spreads retries with full random jitter so recovering services never get hit by synchronized retry waves.',
        code: `export async function fetchWithRetry(url: string, opts: RequestInit = {}, maxAttempts = 3) {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const res = await fetch(url, {
        ...opts,
        signal: AbortSignal.timeout(2_000), // Hard 2s deadline per attempt
      })
      if (res.ok) return res
      // Never retry client bugs (400, 401, 403, 404)
      if (res.status < 500 && res.status !== 429) return res
      if (attempt === maxAttempts) return res
    } catch (err) {
      if (attempt === maxAttempts) throw err
    }
    const baseMs = Math.min(2_000, 100 * 2 ** (attempt - 1))
    const jitterMs = Math.random() * baseMs // Full jitter spreads retries smoothly
    await new Promise(r => setTimeout(r, jitterMs))
  }
  throw new Error('Unreachable')
}`,
      },
      {
        title: 'Circuit Breaker (Closed → Open → Half-Open) with Fallback',
        language: 'typescript',
        why: 'Trips Open after repeated failures so callers receive an instant fallback in < 1 ms instead of stacking up 2-second timeouts and exhausting server threads.',
        code: `class CircuitBreaker {
  private state: 'CLOSED' | 'OPEN' | 'HALF_OPEN' = 'CLOSED'
  private failures = 0
  private openedAt = 0

  async call<T>(fn: () => Promise<T>, fallback: () => T): Promise<T> {
    if (this.state === 'OPEN') {
      if (Date.now() - this.openedAt < 30_000) return fallback() // Fail fast!
      this.state = 'HALF_OPEN' // Allow one probe after 30s cooldown
    }
    try {
      const result = await fn()
      this.failures = 0
      this.state = 'CLOSED'
      return result
    } catch {
      this.failures++
      if (this.failures >= 5 || this.state === 'HALF_OPEN') {
        this.state = 'OPEN'
        this.openedAt = Date.now()
      }
      return fallback()
    }
  }
}`,
      },
    ],
    caseStudy: {
      title: 'Stopping a Third-Party Tax API Slowdown from Taking Down Checkout',
      context: 'During Black Friday, a third-party sales-tax API did not crash—it degraded from 80 ms to 28 seconds. Within 14 seconds, the entire storefront went 503 offline even for users just browsing.',
      numbers: [
        '3,000 checkouts/min (~50 req/s) · 400 worker threads across API fleet',
        'Hung dependency wait: 28s × 50 req/s = 1,400 blocked threads needed (> 400 max!)',
        'Timeout cap after fix: 1,500 ms · Breaker opens after 50% errors over 20 calls',
        'Fallback tax table accuracy: 99.6% (reconciled asynchronously if needed)',
      ],
      bottleneck: 'Slow failures are deadlier than fast errors: with no HTTP timeout or bulkhead isolation, waiting 28 seconds per tax request saturated every thread in the API server in under 15 seconds.',
      architectureFix: [
        'Enforced a strict 1,500 ms timeout on every outbound HTTP client call across the codebase.',
        'Wrapped the tax vendor inside a Circuit Breaker (30s open cooldown) that fell back to a cached state-level tax schedule.',
        'Isolated third-party calls in a dedicated concurrency bulkhead (max 40 in-flight tax requests) so catalog browsing could never be starved.',
        'Replaced naive multi-layer retries with a single edge retry budget (max 10% retry overhead).',
      ],
      outcome: 'Survived a 40-minute tax-vendor brownout two weeks later at 99.99% storefront availability and < 120 ms p95 checkout latency.',
    },
    flawChallenge: {
      title: 'The 81x Retry Storm & Infinite Default Timeout',
      brokenScenario: 'After a minor 3-second database blip in Service D, traffic to Service D mysteriously jumps 80x and stays crushed for 25 minutes even after the database recovers.',
      brokenSnippet: `// Repeated identically in Service A -> Service B -> Service C -> Service D!
async function callDownstream(url: string, body: unknown) {
  for (let i = 0; i < 3; i++) {
    // Bug 1: No timeout! Bug 2: No jitter! Bug 3: Retries non-idempotent POST & 400s!
    const res = await fetch(url, { method: 'POST', body: JSON.stringify(body) })
    if (res.ok) return res.json()
    await sleep(500) // Every caller retries at the exact same 500 ms mark
  }
  throw new Error('Failed after 3 attempts')
}`,
      hint: 'Multiply 3 attempts across 4 stacked services (`3 × 3 × 3 × 3`), and look at the fixed 500 ms sleep and missing `AbortSignal.timeout`.',
      whatBreaks: '1) Retry amplification: 3 retries at each of 4 layers turns 1 failing user click into `3^4 = 81` backend requests! 2) Fixed 500 ms sleep synchronizes thousands of clients into thundering waves. 3) Retrying a `POST` without an `Idempotency-Key` creates duplicate orders, and no timeout leaks sockets indefinitely.',
      productionFix: 'Retry only at ONE outer boundary (with a retry budget), use exponential backoff + random jitter, enforce strict per-attempt timeouts, and only retry idempotent or `Idempotency-Key`-guarded operations on 5xx/network errors.',
      takeaway: 'Never stack retries at every layer—and always pair timeouts with jittered backoff and idempotency.',
    },
    extraQuiz: {
      question: 'How does the Bulkhead pattern (named after watertight ship compartments) protect a backend server?',
      choices: [
        'It compresses database backups into smaller zip files',
        'It automatically retries failed SQL queries 10 times',
        'It gives each downstream dependency its own bounded thread/connection pool so one slow vendor cannot exhaust resources needed by healthy endpoints',
      ],
      answer: 2,
      why: 'Just as watertight ship bulkheads keep one flooded compartment from sinking the hull, capping concurrency per dependency prevents one slow external API from starving unrelated routes.',
    },
  },

  blueprints: {
    examples: [
      {
        title: 'Structured JSON Logging with Trace ID & Secret Redaction',
        language: 'typescript',
        why: 'Correlates logs across every microservice using W3C `traceparent` while guaranteeing passwords, tokens, and card numbers never leak into plaintext log aggregators.',
        code: `const REDACTED_KEYS = new Set(['password', 'authorization', 'token', 'cardNumber'])

export function logEvent(
  level: 'info' | 'warn' | 'error',
  msg: string,
  ctx: { traceId: string; route: string; durationMs: number; [k: string]: unknown },
) {
  const safe = Object.fromEntries(
    Object.entries(ctx).map(([k, v]) => [
      k,
      REDACTED_KEYS.has(k.toLowerCase()) ? '[REDACTED]' : v,
    ]),
  )
  console.log(JSON.stringify({ ts: new Date().toISOString(), level, msg, ...safe }))
}`,
      },
      {
        title: 'SLO Burn-Rate Alert Rule (Four Golden Signals)',
        language: 'yaml',
        why: 'Alerts engineers on real p99 latency and error-budget burn instead of noisy CPU spikes or misleading average latency.',
        code: `groups:
  - name: checkout-slo-alerts
    rules:
      - alert: CheckoutHighErrorBudgetBurn
        # 99.9% SLO -> error budget is 0.1% (0.001). Page if burning >14x faster!
        expr: |
          sum(rate(http_requests_total{service="checkout",status=~"5.."}[5m]))
          / sum(rate(http_requests_total{service="checkout"}[5m])) > 0.014
        for: 2m
        labels: { severity: page }
      - alert: CheckoutP99LatencyBreach
        expr: |
          histogram_quantile(0.99, sum(rate(http_duration_seconds_bucket{service="checkout"}[5m])) by (le)) > 0.4
        for: 5m
        labels: { severity: page }`,
      },
    ],
    caseStudy: {
      title: 'Blueprint in Action: Scaling a 10B-Click/Month URL Shortener',
      context: 'A link-shortening platform needed to handle 100M new short links per month and 10B redirects per month (100:1 read:write) with sub-30 ms redirects and accurate click analytics.',
      numbers: [
        'Writes: 100M/mo ÷ 2.6M sec ≈ 38 writes/sec · Storage: ~500 B × 1.2B/yr = 600 GB/yr',
        'Reads: 10B/mo ≈ 3,850 RPS avg, ~19,000 RPS peak (100:1 read-heavy)',
        'Base62 7-char key space: 62^7 = 3.52 trillion unique URLs',
        'Hot-set cache: top 20% links (~20M keys × 150 B) ≈ 3 GB in Redis',
      ],
      bottleneck: 'Running a synchronous `UPDATE links SET clicks = clicks + 1` in PostgreSQL on every redirect turned a 100:1 read workload into a write-locked hotspot that collapsed at 2,000 RPS.',
      architectureFix: [
        'Generated collision-free 7-character Base62 IDs from a distributed Snowflake/counter service (zero random-retry DB lookups).',
        'Placed Redis Cluster (99.1% hit rate) + CDN edge caching on `GET /:code` to serve redirects in 18 ms p99 without touching Postgres.',
        'Emitted click events asynchronously to Kafka/SQS so redirects never wait on analytics writes.',
        'Batch-aggregated click counts every 10 seconds (`clicks = clicks + $batch`) into Postgres and monitored p99 latency + error budget burn.',
      ],
      outcome: 'Sustained 25,000 peak redirects/sec on 3 modest nodes at 18 ms p99 latency with zero hot-row DB contention.',
    },
    flawChallenge: {
      title: 'The "45 ms Average" Dashboard & Plaintext Secret Logger',
      brokenScenario: 'Customers complain that checkout feels broken and slow, yet the team’s dashboard proudly shows `Avg Latency: 45 ms`. Worse, a security audit finds live customer JWTs inside Datadog logs.',
      brokenSnippet: `app.use((req, res, next) => {
  const start = Date.now()
  res.on('finish', () => {
    // Bug 1: Logs raw headers & body (leaks Authorization JWTs & passwords!)
    console.log('REQ', req.path, req.headers, req.body, Date.now() - start)
    // Bug 2: Dashboard only plots AVG(duration_ms) across all routes including /healthz!
    metrics.recordAvg('api_latency_ms', Date.now() - start)
  })
  next()
})`,
      hint: 'Check what `req.headers` contains on authenticated endpoints, and calculate what happens to an average when 99% of calls are 1 ms `/healthz` pings while real checkouts take 4,400 ms.',
      whatBreaks: '1) Logging raw `req.headers` and `req.body` dumps Bearer JWTs, session cookies, and plaintext passwords into third-party log storage—a major security incident. 2) Averaging fast `/healthz` checks with slow checkouts hides a 4.4-second p99 meltdown behind a comforting "45 ms average".',
      productionFix: 'Use structured JSON logging with explicit allowlists/redaction for headers and fields. Track p50, p95, and p99 latency histograms broken down per route (excluding health checks).',
      takeaway: 'Averages lie—always monitor p95/p99 latency per route, and never dump raw headers or request bodies into logs.',
    },
    extraQuiz: {
      question: 'Your team commits to a 99.95% monthly availability SLO. In a 30-day month (~43,200 minutes), roughly how much error budget (downtime) can you spend before pausing risky launches?',
      choices: [
        '~21.6 minutes per month',
        '~4.3 hours per month',
        '~2.2 days per month',
      ],
      answer: 0,
      why: '`0.05%` (0.0005) × `43,200` minutes = `21.6` minutes. Knowing your exact error budget turns reliability from guesswork into clear engineering math.',
    },
  },

  'backend-api-auth': {
    examples: [
      {
        title: 'Atomic Redis Lua Token Bucket Rate Limiter',
        language: 'lua',
        why: 'Executes refill + decrement atomically inside Redis in a single round-trip (~0.5 ms), eliminating the race condition where concurrent requests read the same count and bypass the limit.',
        code: `-- KEYS[1] = bucket key, ARGV = [capacity, refill_per_sec, now_sec, requested]
local cap = tonumber(ARGV[1])
local rate = tonumber(ARGV[2])
local now = tonumber(ARGV[3])
local cost = tonumber(ARGV[4])

local data = redis.call('HMGET', KEYS[1], 'tokens', 'ts')
local tokens = tonumber(data[1]) or cap
local last_ts = tonumber(data[2]) or now

-- Refill based on elapsed time, capped at bucket capacity
tokens = math.min(cap, tokens + (now - last_ts) * rate)
if tokens < cost then
  return {0, math.floor(tokens), math.ceil((cost - tokens) / rate)}
end

redis.call('HSET', KEYS[1], 'tokens', tokens - cost, 'ts', now)
redis.call('EXPIRE', KEYS[1], math.ceil(cap / rate) * 2)
return {1, math.floor(tokens - cost), 0}`,
      },
      {
        title: 'Keyset Cursor Pagination + Constant-Time Webhook HMAC Check',
        language: 'typescript',
        why: 'Replaces O(N) `OFFSET` scans with O(log N) keyset cursors, caps `limit <= 100`, enforces ownership (`tenant_id`), and verifies webhook signatures safely against timing attacks.',
        code: `import crypto from 'node:crypto'

export function verifyWebhookSignature(rawBody: Buffer, sigHeader: string, secret: string) {
  const expected = crypto.createHmac('sha256', secret).update(rawBody).digest()
  const actual = Buffer.from(sigHeader.replace(/^sha256=/, ''), 'hex')
  if (actual.length !== expected.length) return false
  return crypto.timingSafeEqual(actual, expected) // Constant-time comparison!
}

export async function listOrdersPage(tenantId: string, cursorId?: string, rawLimit = 25) {
  const limit = Math.min(Math.max(rawLimit, 1), 100) // Hard cap protects RAM
  const {rows} = await db.query(
    \`SELECT id, total_cents, created_at FROM orders
     WHERE tenant_id = $1 AND ($2::bigint IS NULL OR id < $2)
     ORDER BY id DESC LIMIT $3\`,
    [tenantId, cursorId ?? null, limit + 1],
  )
  const hasMore = rows.length > limit
  const items = hasMore ? rows.slice(0, limit) : rows
  return { items, nextCursor: hasMore ? items[items.length - 1].id : null }
}`,
      },
    ],
    caseStudy: {
      title: 'Stopping a Noisy-Neighbor Script from Starving 15,000 API Tenants',
      context: 'A B2B webhook & events API serving 50M requests/day suffered 15-minute brownouts whenever a single customer ran a buggy sync script polling deep history pages.',
      numbers: [
        '50M API requests/day (~580 RPS avg, ~4,200 RPS peak) across 15,000 tenants',
        'Runaway client query: `OFFSET 250000 LIMIT 500` × 300 RPS = 75M rows scanned/sec',
        'Per-tenant Token Bucket: 100 burst / 50 sustained RPS in Redis (< 0.8 ms overhead)',
        'Page size cap: `limit <= 100` with `(tenant_id, id DESC)` keyset index',
      ],
      bottleneck: 'Lack of per-tenant rate limiting combined with uncapped `OFFSET` pagination let one tenant’s script consume 100% of PostgreSQL IOPS and degrade every other customer.',
      architectureFix: [
        'Added an atomic Redis Lua Token Bucket limiter keyed by `tenantId`, returning `429 Too Many Requests` with `Retry-After` and `X-RateLimit-Remaining`.',
        'Enforced strict edge schema validation capping `limit <= 100` and rejecting malformed requests before touching the DB.',
        'Migrated `/v1/events` from `OFFSET` pagination to opaque base64 keyset cursors backed by `(tenant_id, id DESC)`.',
        'Switched long-lived browser JWTs out of `localStorage` into `HttpOnly; Secure; SameSite=Lax` cookies paired with 15-minute access tokens.',
      ],
      outcome: 'Zero noisy-neighbor outages since launch, `/v1/events` p99 latency fell from 2,100 ms to 19 ms, and DB CPU dropped by 64%.',
    },
    flawChallenge: {
      title: 'The Racy Rate Limiter & Missing Ownership Check (IDOR)',
      brokenScenario: 'Security testing finds two critical bugs in the same endpoint: (1) a burst of 40 parallel requests slips past a 10 req/min rate limit, and (2) Alice can read Bob’s private invoice just by changing the ID in the URL.',
      brokenSnippet: `app.get('/api/invoices/:id', requireLogin, async (req, res) => {
  // Bug 1: Non-atomic GET then INCR race condition!
  const count = Number(await redis.get(\`rl:\${req.user.id}\`) || 0)
  if (count >= 10) return res.status(429).send('Too many requests')
  await redis.incr(\`rl:\${req.user.id}\`)

  // Bug 2: Checks AuthN (logged in) but NEVER checks AuthZ (ownership)!
  const invoice = await db.query('SELECT * FROM invoices WHERE id = $1', [req.params.id])
  res.json(invoice.rows[0])
})`,
      hint: 'Ask what happens when 40 requests execute line 3 at the exact same millisecond, and check the `WHERE` clause on line 8.',
      whatBreaks: '1) Check-then-act across two separate Redis calls allows 40 concurrent requests to all read `count = 0` before any increments it, letting 4x the limit through. 2) Missing `AND user_id = $2` creates an IDOR (Insecure Direct Object Reference) vulnerability letting any logged-in user scrape every invoice in the database.',
      productionFix: 'Use a single atomic Redis Lua script (or `INCR` + `EXPIRE` atomically) for rate limiting, and ALWAYS scope queries by the authenticated owner (`WHERE id = $1 AND tenant_id = $2`).',
      takeaway: 'Rate limits must be atomic, and authentication (who you are) is never a substitute for authorization (what you own).',
    },
    extraQuiz: {
      question: 'Why must webhook HMAC-SHA256 signatures be checked with `crypto.timingSafeEqual` instead of standard `===` string equality?',
      choices: [
        'Because `===` only works on numbers in JavaScript',
        'Because `timingSafeEqual` automatically hashes the request body for you',
        'Because `===` exits early on the first mismatched byte, leaking timing clues that an attacker can measure to forge a valid signature byte-by-byte',
      ],
      answer: 2,
      why: 'Constant-time comparison inspects every byte regardless of where a mismatch occurs, closing timing side-channel attacks on cryptographic signatures.',
    },
  },

  'backend-data-consistency': {
    examples: [
      {
        title: 'Atomic Inventory + Idempotency + Double-Entry Ledger + Outbox',
        language: 'sql',
        why: 'Guarantees zero overselling, zero duplicate charges, an immutable accounting trail, and zero lost events—all inside ONE fast PostgreSQL transaction.',
        code: `BEGIN;
  -- 1. Enforce idempotency (fails fast on duplicate retry)
  INSERT INTO idempotency_keys (user_id, key, status)
  VALUES ($1, $2, 'processing');

  -- 2. Atomic conditional stock decrement (impossible to go below 0!)
  UPDATE products SET stock = stock - $3
  WHERE id = $4 AND stock >= $3
  RETURNING id; -- Abort & rollback if 0 rows returned!

  -- 3. Double-Entry Ledger: debits and credits ALWAYS sum to 0
  INSERT INTO ledger_entries (tx_id, account_id, amount_cents) VALUES
    ($5, 'customer_clearing', -$6),
    ($5, 'merchant_payable',   $6);

  -- 4. Transactional Outbox: committed atomically with the order
  INSERT INTO outbox_events (id, topic, payload)
  VALUES (gen_random_uuid(), 'order.paid', jsonb_build_object('txId', $5));
COMMIT;`,
      },
      {
        title: 'Parallel Outbox Relay Using `FOR UPDATE SKIP LOCKED`',
        language: 'sql',
        why: 'Lets 10 relay workers poll the `outbox_events` table concurrently without locking each other or publishing the same event twice.',
        code: `-- Each relay worker grabs its own non-overlapping batch of 50 unsent events
WITH batch AS (
  SELECT id, topic, payload
  FROM outbox_events
  WHERE published_at IS NULL
  ORDER BY created_at ASC
  LIMIT 50
  FOR UPDATE SKIP LOCKED
)
UPDATE outbox_events o
SET published_at = NOW()
FROM batch
WHERE o.id = batch.id
RETURNING o.id, o.topic, o.payload;`,
      },
    ],
    caseStudy: {
      title: 'Zero Oversells Across 250,000 Fans Rushing 10,000 Concert Seats',
      context: 'A ticketing platform oversold 84 VIP seats during a major tour drop and double-charged 31 customers who tapped "Pay" twice on shaky stadium LTE.',
      numbers: [
        '250,000 concurrent fans competing for 10,000 seats in 120 seconds',
        '4,000 checkout attempts/sec peak · ~200 ms average Stripe capture',
        'Holding a DB lock during Stripe calls would need 800 connections (> pool limit)',
        'Post-fix SQL lock duration: 4 ms average · DB connections peaked at 42',
      ],
      bottleneck: 'The checkout handler read seat availability in Node, waited 200 ms on Stripe while holding a DB transaction open, and updated inventory afterward—causing both check-then-act race oversells and pool exhaustion.',
      architectureFix: [
        'Moved seat reservation to a 4 ms atomic conditional SQL update (`WHERE status = \'open\'`) with a 10-minute `hold_expires_at` timestamp.',
        'Committed the seat hold and released the DB connection BEFORE calling Stripe with a deterministic `Idempotency-Key`.',
        'Recorded captured payments in an append-only Double-Entry Ledger + `outbox_events` table in a second 5 ms transaction.',
        'Added a background sweeper releasing expired holds and a nightly reconciliation job diffing ledger totals against Stripe settlements.',
      ],
      outcome: 'Next 10,000-seat sellout finished in 88 seconds with 0 oversold seats, 0 double charges, and $0.00 accounting discrepancy.',
    },
    flawChallenge: {
      title: 'The Read-Modify-Write Oversell & Transaction-Wrapped HTTP Call',
      brokenScenario: 'When 2 buyers purchase the very last limited-edition watch at the same instant, BOTH orders succeed and stock drops to `-1`. Worse, whenever the payment gateway slows to 4s, the entire database freezes.',
      brokenSnippet: `await db.transaction(async (tx) => {
  // Bug 1: Plain SELECT without FOR UPDATE or conditional UPDATE!
  const item = await tx.queryOne('SELECT stock FROM products WHERE id = $1', [itemId])
  if (item.stock < 1) throw new Error('Sold out')

  // Bug 2: External 3-second HTTP call INSIDE an open SQL transaction!
  await stripe.paymentIntents.create({ amount: 25000, currency: 'usd' })

  // Bug 3: Dual-write outside transaction guarantees lost events on crash
  await tx.query('UPDATE products SET stock = $1 WHERE id = $2', [item.stock - 1, itemId])
})
await kafka.publish('order.created', { itemId })`,
      hint: 'Trace two concurrent requests reaching line 3 simultaneously—and look at what happens to DB row locks while line 7 waits 3 seconds on the network.',
      whatBreaks: '1) Both transactions read `stock = 1`, both charge Stripe, and both overwrite `stock = 0`—overselling the watch. 2) Calling Stripe inside `db.transaction` pins a DB connection for 3+ seconds per checkout. 3) If the server crashes between `COMMIT` and `kafka.publish`, the customer is charged but fulfillment never hears about it.',
      productionFix: 'Use an atomic conditional `UPDATE products SET stock = stock - 1 WHERE id = $1 AND stock >= 1` in a tiny transaction, call Stripe OUTSIDE the DB transaction with an `Idempotency-Key`, and write `outbox_events` atomically inside SQL instead of dual-writing to Kafka.',
      takeaway: 'Never read-modify-write shared counters in app code, never call external APIs inside an open SQL transaction, and always use an Outbox for guaranteed events.',
    },
    extraQuiz: {
      question: 'Why do outbox relay workers use `SELECT ... FOR UPDATE SKIP LOCKED` when polling `outbox_events`?',
      choices: [
        'It deletes duplicate rows from the database automatically',
        'It lets multiple workers claim distinct batches in parallel without blocking on rows another worker is already processing',
        'It disables ACID transactions to make PostgreSQL run faster',
      ],
      answer: 1,
      why: 'Without `SKIP LOCKED`, Worker #2 stalls waiting on Worker #1’s row locks. `SKIP LOCKED` lets Worker #2 immediately grab the next unlocked batch for clean horizontal throughput.',
    },
  },

  'backend-feeds-search': {
    examples: [
      {
        title: 'Hybrid Fan-Out Feed (Push Regular Users, Pull Celebrities)',
        language: 'typescript',
        why: 'Gives ~5 ms Redis home-feed reads for everyday accounts while avoiding a 10M-write Redis explosion whenever a mega-celebrity publishes.',
        code: `const CELEBRITY_THRESHOLD = 10_000

export async function onPostPublished(post: { id: string; authorId: string; ts: number }) {
  // Always add to author's own recent timeline (used when pulling celebrities)
  await redis.zadd(\`author_posts:\${post.authorId}\`, post.ts, post.id)

  const followerCount = await db.countFollowers(post.authorId)
  if (followerCount > CELEBRITY_THRESHOLD) return // Skip write fan-out!

  const followers = await db.getFollowerIds(post.authorId)
  const pipe = redis.pipeline()
  for (const uid of followers) {
    pipe.zadd(\`feed:\${uid}\`, post.ts, post.id)       // Store ONLY post IDs, never JSON!
    pipe.zremrangebyrank(\`feed:\${uid}\`, 0, -501)     // Cap feed at latest 500 IDs
  }
  await pipe.exec()
}

export async function getHomeFeed(userId: string, celebrityIds: string[]) {
  const pushed = await redis.zrevrange(\`feed:\${userId}\`, 0, 29, 'WITHSCORES')
  const pulled = await Promise.all(
    celebrityIds.map(cid => redis.zrevrange(\`author_posts:\${cid}\`, 0, 9, 'WITHSCORES')),
  )
  return mergeTopByScore(pushed, pulled, 30) // Then hydrate 30 post bodies via MGET
}`,
      },
      {
        title: 'PostgreSQL Full-Text Search with Generated `tsvector` + GIN Index',
        language: 'sql',
        why: 'Replaces full-table-scanning `ILIKE \'%word%\'` with an inverted GIN index that searches millions of products with stemming and relevance ranking in < 15 ms.',
        code: `ALTER TABLE products
ADD COLUMN search_vec tsvector
GENERATED ALWAYS AS (
  setweight(to_tsvector('english', coalesce(title, '')), 'A') ||
  setweight(to_tsvector('english', coalesce(description, '')), 'B')
) STORED;

CREATE INDEX CONCURRENTLY idx_products_search_gin
ON products USING GIN (search_vec);

-- Sub-15 ms ranked search (matches "roasting", "roasted", "roast" automatically)
SELECT id, title, ts_rank(search_vec, q) AS score
FROM products, websearch_to_tsquery('english', 'matcha latte') AS q
WHERE search_vec @@ q
ORDER BY score DESC
LIMIT 20;`,
      },
    ],
    caseStudy: {
      title: 'Taming Celebrity Spikes & Slow Search on a 12M-DAU Social Store',
      context: 'A social commerce app pushed every new post into every follower’s Redis timeline. When an influencer with 8M followers posted a giveaway, background queues backed up for 22 minutes and search queries timed out.',
      numbers: [
        '12M DAU · 4M posts/day (~46 posts/sec avg)',
        'Median user: 180 followers (~8,300 Redis ZADD/sec — easy)',
        'Top 0.05% creators: 1M–8M followers (1 post = 8M writes = 22-min queue stall!)',
        'Catalog search: 14M listings · `ILIKE \'%...%\'` took 3.4s p95',
      ],
      bottleneck: 'Pure fan-out-on-write choked Redis whenever mega-accounts posted, while leading-wildcard SQL search (`ILIKE \'%term%\'`) bypassed every B-Tree index.',
      architectureFix: [
        'Switched to Hybrid Fan-Out: pushed normal authors (< 10K followers) to Redis ZSETs and merged followed celebrities’ latest posts at read time.',
        'Stored only 8-byte `postId` pointers in feeds and hydrated bodies in one batched `MGET` so edits/deletes reflected instantly everywhere.',
        'Capped per-user Redis timelines at 500 IDs and skipped fan-out for accounts inactive > 30 days (saving 70% Redis RAM).',
        'Indexed products asynchronously via Outbox into Postgres `GIN` / Meilisearch for typo-tolerant, sub-20 ms faceted search.',
      ],
      outcome: 'Home feed p99 dropped to 24 ms, celebrity posts appeared globally in < 1 second, search p95 fell from 3,400 ms to 18 ms, and Redis RAM dropped 68%.',
    },
    flawChallenge: {
      title: 'The Hydrated-JSON Feed & Leading-Wildcard Search Scan',
      brokenScenario: 'After an author fixes an embarrassing typo (or deletes a post), followers STILL see the old deleted post in their feed for hours. Meanwhile, typing 3 letters in the search bar pegs Postgres CPU at 100%.',
      brokenSnippet: `// Bug 1: Storing full hydrated JSON inside every follower's Redis list!
for (const followerId of followers) {
  await redis.lpush(\`feed:\${followerId}\`, JSON.stringify({
    id: post.id, text: post.text, authorAvatar: author.avatar, likes: 0
  }))
}

// Bug 2: Leading wildcard '%query%' CANNOT use a standard B-Tree index!
const hits = await db.query(
  'SELECT * FROM posts WHERE body ILIKE $1 ORDER BY created_at DESC LIMIT 20',
  [\`%\${q}%\`],
)`,
      hint: 'What happens if you need to update `likes` or delete `post.id` across 50,000 followers’ Redis lists? And why can’t a sorted phonebook (B-Tree) find `"*atcha*"`?',
      whatBreaks: '1) Denormalizing full post JSON into every follower’s feed causes massive RAM bloat and makes edits, deletes, and live like counts nearly impossible to propagate consistently. 2) `ILIKE \'%q%\'` forces a full sequential scan across millions of rows on every single keystroke.',
      productionFix: 'Store ONLY `postId` in Redis timelines and hydrate current post bodies from a shared cache/DB via batched `MGET`. Replace `ILIKE \'%q%\'` with a Postgres `tsvector` + `GIN` inverted index (or `pg_trgm` / Meilisearch for substring & typo search).',
      takeaway: 'Store pointers (IDs) in fan-out feeds so truth lives in one place, and always use inverted indexes for full-text search.',
    },
    extraQuiz: {
      question: 'Why do production social feeds store only `postId` (and timestamp) inside each follower’s Redis timeline rather than the full post JSON?',
      choices: [
        'It slashes Redis memory usage and guarantees that post edits, deletions, and live like counts appear consistently when hydrated from a single source',
        'Because Redis cannot store JSON strings longer than 64 bytes',
        'Because storing `postId` removes the need for cursor pagination',
      ],
      answer: 0,
      why: 'Hydrating 20 post IDs via one Redis `MGET` takes ~1 ms, keeps RAM tiny, and ensures deleting or editing a post never leaves stale ghosts in 100,000 follower feeds.',
    },
  },

  'frontend-rendering': {
    examples: [
      {
        title: 'LCP & CLS-Proof Hero Image + Route Code Splitting',
        language: 'tsx',
        why: 'Preloads the single LCP hero image with `fetchPriority="high"`, reserves exact box geometry (`width`/`height`) for CLS 0.00, and keeps heavy modals/charts out of the initial JS bundle.',
        code: `import {lazy, Suspense} from 'react'

// Heavy 280 KB chart chunk downloads ONLY when user opens Analytics
const RevenueChart = lazy(() => import('./RevenueChart'))

export function ProductHero({src, alt}: {src: string; alt: string}) {
  return (
    <section className="hero">
      <img
        src={src}
        alt={alt}
        width={1200}
        height={800}
        fetchPriority="high"  // Prioritize the ONE LCP image
        decoding="async"
        style={{aspectRatio: '3 / 2', width: '100%', height: 'auto'}}
      />
      <Suspense fallback={<div style={{height: 320}} aria-busy="true"/>}>
        <RevenueChart/>
      </Suspense>
    </section>
  )
}`,
      },
      {
        title: 'GPU-Composited Drawer Animation (Zero Layout Thrashing)',
        language: 'css',
        why: 'Animating `transform` and `opacity` runs purely on the GPU compositor at 60/120 FPS, whereas animating `width` or `left` forces full Layout + Paint on every frame.',
        code: `/* BAD: Triggers Layout + Paint every 16.6 ms -> jank on mobile
.drawer { transition: left 250ms ease, width 250ms ease; } */

/* GOOD: Compositor-only GPU properties -> locked 60/120 FPS */
.drawer {
  position: fixed;
  inset: 0 auto 0 0;
  width: 320px;
  transform: translate3d(-100%, 0, 0);
  opacity: 0;
  transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease;
}
.drawer[data-open="true"] {
  transform: translate3d(0, 0, 0);
  opacity: 1;
}`,
      },
    ],
    caseStudy: {
      title: 'Cutting Mobile LCP from 4.9s to 1.3s on an E-Commerce Storefront',
      context: '60% of a retailer’s 35M monthly visitors used mid-range Android phones on 4G. Their CSR React app had a 4.9s LCP, 0.31 CLS (jumping buttons), and 410 ms INP.',
      numbers: [
        '35M monthly visits · 60% mid-range Android on 4G (~4 Mbps, 120 ms RTT)',
        'Initial JS bundle: 480 KB gzip -> trimmed to 115 KB gzip via code splitting',
        'Hero image: 2.4 MB PNG fetched in `useEffect` -> 78 KB AVIF in SSR HTML',
        'Core Web Vitals: LCP 4.9s → 1.3s · CLS 0.31 → 0.00 · INP 410 ms → 75 ms',
      ],
      bottleneck: 'A 3-step client waterfall (download HTML → parse 480 KB JS → fetch product JSON → discover 2.4 MB hero image URL) delayed LCP by nearly 5 seconds while un-sized banners shifted the "Add to Cart" button mid-tap.',
      architectureFix: [
        'Switched product pages from CSR to SSR/ISR so the browser received real HTML and the hero `<img>` on byte one.',
        'Converted hero media to AVIF/WebP with responsive `srcset`, `fetchpriority="high"`, and explicit `width`/`height` attributes.',
        'Code-split the 3D product viewer, reviews widget, and checkout modal with dynamic `import()`, cutting initial JS by 76%.',
        'Reserved fixed-height slots for promo banners and replaced `height`/`top` animations with GPU `transform` transitions.',
      ],
      outcome: 'LCP improved 3.8x (to 1.3s), CLS hit 0.00, INP dropped to 75 ms, and mobile checkout conversion jumped 14%.',
    },
    flawChallenge: {
      title: 'The Client-Waterfall Hero & Layout-Shifting Banner',
      brokenScenario: 'Users on mobile complain the page stays blank for 3 seconds, then the Buy button jumps down right as they tap it—causing accidental taps on a promo ad.',
      brokenSnippet: `import _ from 'lodash' // Pulls 70 KB into initial bundle!

export function StorePage() {
  const [heroUrl, setHeroUrl] = useState('')
  const [promo, setPromo] = useState<string | null>(null)

  useEffect(() => {
    fetch('/api/hero').then(r => r.json()).then(d => setHeroUrl(d.url))
    fetch('/api/promo').then(r => r.json()).then(d => setPromo(d.banner))
  }, [])

  return <>
    {promo && <div className="promo-banner">{promo}</div>} {/* Pushes page down! */}
    {heroUrl && <img src={heroUrl} loading="lazy" />}    {/* Lazy-loading LCP! */}
  </>
}`,
      hint: 'Spot 4 performance/CLS bugs: the import at line 1, `loading="lazy"` on the hero image, missing image dimensions, and injecting `.promo-banner` above existing content.',
      whatBreaks: '1) Fetching the hero image URL inside `useEffect` creates a network waterfall after JS downloads, and `loading="lazy"` actively delays the LCP image! 2) Inserting `promo-banner` above content after load + omitting `width`/`height` on `<img>` causes huge CLS jumps. 3) Importing full `lodash` bloats initial JS parse time on mobile.',
      productionFix: 'Server-render the hero `<img width=... height=... fetchPriority="high">` without `loading="lazy"`, reserve fixed height for async banners (or render them in SSR), and use native JS or per-function imports.',
      takeaway: 'Never lazy-load your LCP hero image, never fetch hero URLs in a client waterfall, and always reserve space before async UI mounts.',
    },
    extraQuiz: {
      question: 'Why should you add `fetchpriority="high"` ONLY to your primary LCP hero image instead of putting it on all 20 images on the page?',
      choices: [
        'Browsers throw a JavaScript syntax error if more than one image has `fetchpriority="high"`',
        'High priority disables image compression on the CDN',
        'If everything is marked high priority, nothing is prioritized—all 20 images compete for the same early bandwidth and delay the visible hero',
      ],
      answer: 2,
      why: 'Priority hints work by telling the browser what to download FIRST over a limited network pipe. Elevating below-the-fold images steals bandwidth from the hero that determines LCP.',
    },
  },

  'frontend-state-cache': {
    examples: [
      {
        title: 'Race-Condition-Proof Search Hook with AbortController',
        language: 'tsx',
        why: 'Debounces typing AND cancels any superseded in-flight HTTP request so a slow earlier query ("ca") can never resolve late and overwrite newer results ("cafe").',
        code: `export function useSearch(query: string) {
  const [results, setResults] = useState<Item[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const trimmed = query.trim()
    if (!trimmed) { setResults([]); return }

    const controller = new AbortController()
    const timer = setTimeout(async () => {
      setLoading(true)
      try {
        const res = await fetch(\`/api/search?q=\${encodeURIComponent(trimmed)}\`, {
          signal: controller.signal,
        })
        if (res.ok) setResults(await res.json())
      } catch (err) {
        if ((err as Error).name !== 'AbortError') console.error(err)
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }, 200)

    return () => { clearTimeout(timer); controller.abort() }
  }, [query])

  return { results, loading }
}`,
      },
      {
        title: 'Optimistic Toggle with Snapshot Rollback',
        language: 'typescript',
        why: 'Updates the UI in 0 ms for native responsiveness while keeping an exact pre-mutation snapshot so server rejections roll back cleanly without leaving ghost state.',
        code: `export async function toggleBookmarkOptimistic(
  cache: QueryCache,
  postId: string,
) {
  const key = ['post', postId]
  const previous = cache.get<Post>(key)
  if (!previous) return

  // 1. Apply optimistic update immediately (0 ms feel)
  cache.set<Post>(key, { ...previous, bookmarked: !previous.bookmarked })

  try {
    await fetch(\`/api/posts/\${postId}/bookmark\`, { method: 'POST' })
  } catch {
    // 2. Roll back exact snapshot on network/server failure + notify user
    cache.set<Post>(key, previous)
    toast.error('Could not save bookmark. Reverted change.')
  }
}`,
      },
    ],
    caseStudy: {
      title: 'Eliminating Stale Views & 360 ms Input Lag in a B2B Issue Tracker',
      context: 'A SaaS dashboard with 400K daily users stored filters, modals, and fetched issues inside one giant React Context. Typing in the search bar lagged visibly and editing a ticket left the sidebar showing the old title.',
      numbers: [
        '400K DAU · 12 UI panels referencing the same `Issue` entity',
        'Keystroke INP before: 360 ms (entire 600-component tree re-rendered)',
        'Duplicate API calls cut by 78% via keyed SWR request deduplication',
        'Perceived status toggle latency: 420 ms → 0 ms with optimistic rollback',
      ],
      bottleneck: 'Mixing transient UI state, URL filters, and remote server data in one monolithic Context forced full-page re-renders on every keystroke and created multiple out-of-sync copies of the same issue.',
      architectureFix: [
        'Split state into 4 clean buckets: URL search params for filters/tabs, local `useState` for modals, tiny auth/theme context, and TanStack Query for server cache.',
        'Deduplicated concurrent fetches by cache key (`["issue", id]`) with stale-while-revalidate for 0 ms back-navigation.',
        'Added `AbortController` to typeahead and filter fetches to eliminate out-of-order stale overwrites.',
        'Implemented optimistic mutations with snapshot rollback for status, priority, and assignee changes.',
      ],
      outcome: 'Typing INP plunged from 360 ms to 55 ms, duplicate network traffic dropped 78%, and stale cross-panel UI bugs vanished.',
    },
    flawChallenge: {
      title: 'The Out-of-Order Search Flash & Derived-State Drift',
      brokenScenario: 'On a slow coffee-shop connection, a user types `"react"` quickly, sees the React results for half a second, and then watches the screen mysteriously replace them with results for `"re"`!',
      brokenSnippet: `export function UserPicker({ initialUsers, query }: Props) {
  // Bug 1: Copying prop into useState ignores future prop updates!
  const [users, setUsers] = useState(initialUsers)

  useEffect(() => {
    // Bug 2: No AbortController & no sequence guard!
    fetch(\`/api/users?q=\${query}\`)
      .then(r => r.json())
      .then(data => setUsers(data)) // Slow "re" resolves AFTER fast "react"!
  }, [query])

  return <List items={users}/>
}`,
      hint: 'Trace the arrival order when Request #1 (`?q=re`) takes 900 ms and Request #2 (`?q=react`) takes 120 ms.',
      whatBreaks: '1) Network responses do NOT arrive in the order they were sent: `?q=re` arrives 780 ms after `?q=react` and overwrites the screen with stale results. 2) Initializing `useState(initialUsers)` forks props into disconnected state that drifts whenever the parent updates.',
      productionFix: 'Create an `AbortController` inside `useEffect`, pass `signal` to `fetch`, and call `controller.abort()` in the cleanup function (or use a query cache library that handles cancellation and deduplication automatically). Derive UI values directly from cache/props instead of mirroring them into `useState`.',
      takeaway: 'Every async fetch tied to changing input MUST cancel or ignore superseded responses—otherwise slow requests overwrite fast ones.',
    },
    extraQuiz: {
      question: 'Why is it a best practice to store active search filters, sort order, and selected tabs in URL query parameters (`?status=open&sort=newest`) instead of only in React `useState`?',
      choices: [
        'Links become shareable, browser Back/Forward buttons work naturally, and refreshing the page preserves the user’s exact view',
        'URL query parameters are encrypted automatically by the browser',
        'React `useState` cannot store strings longer than 20 characters',
      ],
      answer: 0,
      why: 'URL state is the web’s built-in navigation store. Keeping filters in the URL lets teammates paste links into Slack and makes refresh/back-button behavior intuitive.',
    },
  },

  'frontend-scale-realtime': {
    examples: [
      {
        title: 'Fixed-Height Virtualized List Window Math (60 FPS for 100K Rows)',
        language: 'tsx',
        why: 'Mounts only the ~18 rows intersecting the scroll viewport plus a small overscan buffer, cutting DOM nodes by 99.9% while keeping native scrollbar proportions accurate.',
        code: `const ROW_H = 44
const OVERSCAN = 5

export function VirtualList({items, height}: {items: Row[]; height: number}) {
  const [scrollTop, setScrollTop] = useState(0)

  const start = Math.max(0, Math.floor(scrollTop / ROW_H) - OVERSCAN)
  const visibleCount = Math.ceil(height / ROW_H) + OVERSCAN * 2
  const end = Math.min(items.length, start + visibleCount)
  const slice = items.slice(start, end)

  return (
    <div style={{height, overflowY: 'auto'}} onScroll={e => setScrollTop(e.currentTarget.scrollTop)}>
      <div style={{height: items.length * ROW_H, position: 'relative'}}>
        <div style={{transform: \`translateY(\${start * ROW_H}px)\`}}>
          {slice.map(row => (
            <div key={row.id} style={{height: ROW_H}}>{row.title}</div>
          ))}
        </div>
      </div>
    </div>
  )
}`,
      },
      {
        title: 'Resilient WebSocket Client with Jittered Reconnect & Catch-Up',
        language: 'typescript',
        why: 'Prevents thundering-herd reconnect storms after a server deploy, detects half-open Wi-Fi drops with heartbeats, and replays every missed event via `lastEventId`.',
        code: `class LiveSocket {
  private ws: WebSocket | null = null
  private attempt = 0
  private lastEventId = 0

  connect(url: string, onEvent: (ev: DeltaEvent) => void) {
    this.ws = new WebSocket(\`\${url}?since=\${this.lastEventId}\`)
    this.ws.onopen = () => { this.attempt = 0 }
    this.ws.onmessage = (e) => {
      const ev: DeltaEvent = JSON.parse(e.data)
      this.lastEventId = Math.max(this.lastEventId, ev.seq)
      onEvent(ev)
    }
    this.ws.onclose = () => {
      // Exponential backoff + full random jitter protects gateway on restart
      const cap = Math.min(30_000, 500 * 2 ** this.attempt++)
      setTimeout(() => this.connect(url, onEvent), Math.random() * cap)
    }
  }
}`,
      },
    ],
    caseStudy: {
      title: 'Rendering 80,000 Live Telemetry Rows at 60 FPS With Offline Drafts',
      context: 'A real-time support & log console froze Chrome for 6.2 seconds whenever an enterprise workspace opened, crashed mobile Safari at 940 MB RAM, and wiped unsent agent replies whenever Wi-Fi flickered.',
      numbers: [
        '80,000 rows/workspace · 20 live WebSocket updates/sec',
        'DOM node count: 80,000 rows (~480K nodes) → 22 mounted rows (~130 nodes)',
        'Tab memory: 940 MB → 68 MB (13.8x reduction)',
        'Frame budget: 16.6 ms (60 FPS) preserved by 100 ms WS update batching',
      ],
      bottleneck: 'Mounting 80,000 DOM nodes exhausted layout/style memory, calling `setState` on every individual WebSocket frame triggered 20 full reconciliations/sec, and drafts lived only in volatile React state.',
      architectureFix: [
        'Replaced the flat `.map()` list with a windowed virtualizer mounting only visible rows + 5 overscan rows positioned with `translateY`.',
        'Maintained ONE singleton WebSocket per app and batched incoming deltas into a 100 ms `requestAnimationFrame` flush.',
        'Added jittered reconnect backoff plus `sinceSeq` catch-up so temporary tunnel drops never missed messages.',
        'Persisted unsent reply drafts and queued actions in IndexedDB so tab closes or offline spells lost zero user work.',
      ],
      outcome: 'Initial workspace mount dropped from 6,200 ms to 110 ms, scrolling stayed locked at 60 FPS, memory fell to 68 MB, and lost-draft complaints hit zero.',
    },
    flawChallenge: {
      title: 'The Per-Row WebSocket & Self-DDoS Reconnect Loop',
      brokenScenario: 'Every time the backend team deploys a new WebSocket gateway, the entire gateway immediately crashes 3 seconds later under 100% CPU—and browsers slow to a crawl on pages with 200 tickets.',
      brokenSnippet: `// Bug 1: Mounted inside EVERY <TicketRow> (200 open sockets per tab!)
function TicketRow({ ticketId }: { ticketId: string }) {
  useEffect(() => {
    function open() {
      const ws = new WebSocket(\`wss://api.app.com/tickets/\${ticketId}\`)
      // Bug 2: Immediate 0 ms reconnect with NO backoff, NO jitter, and NO cleanup!
      ws.onclose = () => open()
    }
    open()
  }, [ticketId])
  return <div>{ticketId}</div>
}`,
      hint: 'Count how many sockets open for 10,000 users × 200 rows, and trace what happens the instant the server closes connections during a deploy.',
      whatBreaks: '1) Opening one WebSocket per row multiplies connections 200x (2 million sockets for 10K users!) and hits browser per-origin limits. 2) `ws.onclose = () => open()` with zero backoff causes every client to hammer the restarting gateway in an infinite tight loop—self-DDoSing production. 3) Missing `useEffect` cleanup leaks sockets forever even after rows unmount.',
      productionFix: 'Share ONE multiplexed WebSocket connection at the app root (subscribe/unsubscribe to topics over that single socket), reconnect with exponential backoff + full jitter, and always close/unsubscribe in the cleanup function.',
      takeaway: 'Use one shared WebSocket per app, always clean up on unmount, and never reconnect without exponential backoff + jitter.',
    },
    extraQuiz: {
      question: 'A live trading or telemetry WebSocket pushes 60 updates per second. Why should the frontend buffer incoming packets and flush state on a `requestAnimationFrame` or ~100 ms interval instead of calling `setState` on every packet?',
      choices: [
        'Because WebSockets cannot deliver more than 10 messages per second',
        'Batching collapses dozens of redundant React reconciliations and browser layouts into one smooth paint per frame, keeping input responsive at 60 FPS',
        'Because `requestAnimationFrame` automatically persists messages into IndexedDB',
      ],
      answer: 1,
      why: 'The human eye and screen can only paint once per display frame (~16.6 ms). Flushing incoming bursts in batches avoids wasting CPU re-rendering states nobody will ever see.',
    },
  },

  'backend-capstone-payments': {
    examples: [
      {
        title: 'Idempotent Two-Phase Checkout Handler (Gateway Outside DB Lock)',
        language: 'typescript',
        why: 'Keeps both PostgreSQL transactions under 10 ms, forwards a deterministic idempotency key to Stripe, and guarantees safe retries even if the network drops mid-capture.',
        code: `export async function createAndChargeOrder(req: CheckoutRequest) {
  // Phase 1 (5 ms SQL txn): claim idempotency key, reserve stock, create PENDING order
  const order = await db.transaction(async (tx) => {
    const existing = await tx.findIdempotentOrder(req.userId, req.idempotencyKey)
    if (existing) return existing // Replay exact saved result on duplicate retry

    const reserved = await tx.query(
      'UPDATE products SET stock = stock - $1 WHERE id = $2 AND stock >= $1 RETURNING price_cents',
      [req.qty, req.productId],
    )
    if (reserved.rowCount === 0) throw new ConflictError('OUT_OF_STOCK')

    return tx.insertPendingOrder({
      userId: req.userId,
      idempotencyKey: req.idempotencyKey,
      amountMinor: reserved.rows[0].price_cents * req.qty, // Integer cents, server-priced!
      currency: 'USD',
    })
  })
  if (order.status !== 'PENDING') return order

  // Phase 2 (OUTSIDE DB lock!): call gateway guarded by timeout + circuit breaker
  const charge = await gatewayBreaker.call(() =>
    stripe.paymentIntents.create(
      { amount: order.amountMinor, currency: order.currency, confirm: true },
      { idempotencyKey: \`ord_charge_\${order.id}\`, timeout: 3_000 },
    ),
  )

  // Phase 3 (5 ms SQL txn): mark CAPTURED + append Double-Entry Ledger + Outbox
  return commitCaptureWithLedgerAndOutbox(order.id, charge.id, order.amountMinor)
}`,
      },
      {
        title: 'Double-Entry Ledger + Outbox Capture Transaction & Webhook HMAC',
        language: 'sql',
        why: 'Atomically transitions the order state (`WHERE status = \'PENDING\'`), writes balanced ledger entries summing to zero, and enqueues the async merchant webhook in one ACID commit.',
        code: `BEGIN;
  -- Guard state transition so concurrent webhook + API capture cannot double-post
  UPDATE orders
  SET status = 'CAPTURED', gateway_ref = $2, updated_at = NOW()
  WHERE id = $1 AND status = 'PENDING'
  RETURNING id;

  -- Immutable Double-Entry Ledger: customer clearing (-), merchant (+), platform fee (+)
  INSERT INTO ledger_entries (journal_id, account_id, amount_minor, currency) VALUES
    ($3, 'clearing:stripe_usd', -$4,          'USD'),
    ($3, $5,                     $4 - $6,     'USD'), -- Merchant payable
    ($3, 'revenue:platform_fee', $6,          'USD'); -- Platform 2.9% fee

  -- Transactional Outbox drives receipts, fulfillment & HMAC-signed webhooks
  INSERT INTO outbox_events (id, aggregate_id, topic, payload)
  VALUES (gen_random_uuid(), $1, 'payment.captured',
          jsonb_build_object('orderId', $1, 'amountMinor', $4, 'currency', 'USD'));
COMMIT;`,
      },
    ],
    caseStudy: {
      title: 'Operating a 5M-Orders/Day Payment Platform Through a Bank Gateway Outage',
      context: 'A multi-currency commerce platform processing $4.2B/year hit 5M orders/day. During a 25-minute acquiring-bank brownout, early prototypes lost $180K in timed-out checkouts and suffered 400 reconciliation mismatches.',
      numbers: [
        '5M orders/day = ~58 orders/sec avg · ~580 orders/sec peak (10x flash sale)',
        'Storage: ~1.5 KB/order (order + 3 ledger rows + outbox) ≈ 2.7 TB/year',
        'Gateway SLA: 3s hard timeout · Circuit Breaker trips at 50% failure over 20 calls',
        'Checkout p95: 215 ms · Reconciliation drift across $4.2B/yr: $0.00',
      ],
      bottleneck: 'Synchronous payment calls inside SQL transactions exhausted connection pools during gateway slowdowns, while missing gateway idempotency keys caused duplicate charges when retries succeeded late.',
      architectureFix: [
        'Split checkout into 3 phases: 5 ms `PENDING` + stock reservation commit, lock-free gateway call with deterministic `idempotencyKey`, and 5 ms `CAPTURED` + ledger + outbox commit.',
        'Wrapped the primary PSP behind a Circuit Breaker that automatically failed over new cards to a secondary PSP within 15 seconds of a brownout.',
        'Moved receipts, shipping labels, and HMAC-signed merchant webhooks off the request path onto outbox-fed SQS queues with exponential backoff + DLQ.',
        'Ran a reconciler every 5 minutes for stuck `PENDING` orders and a nightly automated settlement diff against bank payout CSVs.',
      ],
      outcome: 'Achieved 99.994% checkout availability, zero double charges, zero oversold SKUs, and $0.00 ledger drift across $4.2B in annual volume.',
    },
    flawChallenge: {
      title: 'The Floating-Point, Lock-Holding, Non-Idempotent Payment Endpoint',
      brokenScenario: 'On launch weekend, finance discovers three disasters: random 1-cent rounding errors, duplicate Stripe charges when mobile users retry on flaky 4G, and a full DB freeze whenever Stripe latency rises to 4s.',
      brokenSnippet: `app.post('/v1/pay', async (req, res) => {
  // Bug 1: Trusts client price AND uses floating-point dollars!
  const total = req.body.price * req.body.qty // e.g. 19.99 * 3 = 59.970000000000006
  await db.transaction(async (tx) => {
    // Bug 2: Calls Stripe INSIDE SQL txn AND passes NO Idempotency-Key!
    await stripe.charges.create({ amount: Math.round(total * 100), currency: 'usd' })
    // Bug 3: Mutates balance in place — zero audit trail!
    await tx.query('UPDATE wallets SET balance = balance + $1 WHERE id = $2', [total, req.body.merchantId])
  })
  res.json({ ok: true })
})`,
      hint: 'Count four classic payment bugs here: client-supplied floats, Stripe inside `db.transaction`, missing `idempotencyKey`, and in-place balance mutation.',
      whatBreaks: '1) Clients can tamper with `req.body.price` and floats introduce rounding drift. 2) Holding a SQL transaction open across Stripe exhausts DB connections during slowdowns. 3) Retries without an `Idempotency-Key` charge the card twice. 4) Overwriting `balance` in place destroys auditability for refunds and disputes.',
      productionFix: 'Compute integer minor-unit amounts (`amountMinor`) on the server, commit `PENDING` and close the DB transaction BEFORE calling Stripe with a deterministic `idempotencyKey`, and record captured money in an append-only Double-Entry Ledger + Transactional Outbox.',
      takeaway: 'Never trust client prices, never use floats for money, never hold DB locks across payment gateways, and always enforce idempotency end to end.',
    },
    extraQuiz: {
      question: 'Even if your backend validates the browser’s `Idempotency-Key` header in PostgreSQL, why must you ALSO pass a deterministic idempotency key to Stripe/Adyen?',
      choices: [
        'Because Stripe requires every HTTP header to be UUIDv4',
        'If your backend times out or crashes right after Stripe charges the card, retrying with the same deterministic gateway key returns Stripe’s original charge instead of billing the customer twice',
        'Because passing a key to Stripe skips PCI compliance automatically',
      ],
      answer: 1,
      why: 'Network timeouts are ambiguous: the gateway may have already charged the card even though your server never saw the 200 OK. End-to-end idempotency protects both the client→server hop AND the server→gateway hop.',
    },
  },

  'frontend-capstone-workspace': {
    examples: [
      {
        title: 'Normalized Entity Store + Optimistic IndexedDB Offline Queue',
        language: 'typescript',
        why: 'Updates one canonical entity map in 0 ms across every view while durably persisting mutations to IndexedDB so offline edits survive refreshes and sync in order when Wi-Fi returns.',
        code: `interface WorkspaceState {
  issuesById: Record<string, Issue>
  lastSeq: number
}

export async function updateIssueOptimistic(
  store: Store<WorkspaceState>,
  issueId: string,
  patch: Partial<Issue>,
) {
  const prev = store.getState().issuesById[issueId]
  if (!prev) return

  const mutation = {
    mutationId: crypto.randomUUID(), // Client idempotency key for safe offline retries
    issueId,
    patch,
    baseVersion: prev.version,
    createdAt: Date.now(),
  }

  // 1. Instant 0 ms local update across board, list, sidebar, and detail modal
  store.setState(s => ({
    ...s,
    issuesById: { ...s.issuesById, [issueId]: { ...prev, ...patch } },
  }))

  // 2. Persist durably in IndexedDB outbox so reloads/offline trips never lose edits
  await idb.put('outbox', mutation)
  void flushOutboxWhenOnline(store)
}`,
      },
      {
        title: 'WebSocket Delta Sync Engine with `rAF` Batching & `sinceSeq` Catch-Up',
        language: 'typescript',
        why: 'Coalesces bursty teammate edits into one paint frame per 16.6 ms and catches up any missed sequence numbers after sleep or disconnect without ever refetching all 50,000 issues.',
        code: `export class SyncEngine {
  private pending: DeltaOp[] = []
  private rafScheduled = false

  constructor(private store: Store<WorkspaceState>) {}

  // Called on every WebSocket message — batches into 1 render per animation frame
  enqueueDelta(op: DeltaOp) {
    this.pending.push(op)
    if (this.rafScheduled) return
    this.rafScheduled = true
    requestAnimationFrame(() => {
      const batch = this.pending.splice(0)
      this.rafScheduled = false
      this.applyBatch(batch)
    })
  }

  // Called on reconnect or warm boot from IndexedDB: pull ONLY missed deltas!
  async catchUp() {
    const since = this.store.getState().lastSeq
    const res = await fetch(\`/api/sync?sinceSeq=\${since}\`)
    const { ops, latestSeq } = await res.json()
    this.applyBatch(ops)
    this.store.setState(s => ({ ...s, lastSeq: Math.max(s.lastSeq, latestSeq) }))
  }

  private applyBatch(ops: DeltaOp[]) {
    this.store.setState(s => {
      const next = { ...s.issuesById }
      let seq = s.lastSeq
      for (const op of ops) {
        if (op.seq <= seq) continue // Idempotent dedupe
        next[op.id] = op.deleted ? undefined! : { ...next[op.id], ...op.patch }
        if (op.deleted) delete next[op.id]
        seq = op.seq
      }
      return { issuesById: next, lastSeq: seq }
    })
  }
}`,
      },
    ],
    caseStudy: {
      title: 'Keeping a 50,000-Issue Collaborative Workspace at 60 FPS & < 1.2s LCP',
      context: 'An enterprise engineering team grew their workspace to 50,000 issues with 150 teammates editing simultaneously. Loading the app took 7.4 seconds, scrolling janked at 14 FPS, and laptop sleep lost edits.',
      numbers: [
        '50,000 issues × 1.2 KB = 60 MB raw JSON · 2M DAU · 120K concurrent WebSockets',
        'Cold load LCP: 7.4s → 1.05s · Warm IndexedDB boot: 90 ms · CLS: 0.00',
        'Virtualized board DOM nodes: ~150,000 → ~22 visible rows (60 FPS locked)',
        'Reconnect catch-up payload: 60 MB full fetch → 14 KB delta (`sinceSeq`)',
      ],
      bottleneck: 'Downloading and JSON-parsing all 50,000 issues on every page load blocked the main thread for 2.8 seconds, unvirtualized columns mounted 150K DOM nodes, and every WebSocket message triggered a full list refetch.',
      architectureFix: [
        'Streamed a lightweight SSR workspace shell (LCP 1.05s, CLS 0.00) and code-split the rich-text editor and chart views.',
        'Moved workspace storage into a normalized IndexedDB cache hydrated in a Web Worker, booting repeat visits in ~90 ms.',
        'Applied optimistic local edits backed by an IndexedDB mutation outbox with client UUIDs for seamless offline work.',
        'Virtualized all list/Kanban columns (22 DOM rows) and replaced full refetches with `rAF`-batched WebSocket deltas + `sinceSeq` catch-up.',
      ],
      outcome: 'Cold LCP hit 1.05s, warm boot 90 ms, CLS stayed 0.00, scrolling stayed locked at 60 FPS with 50,000 issues, and offline edits synced with zero data loss.',
    },
    flawChallenge: {
      title: 'The Full-Workspace Refetch Loop & Top-Level Context Explosion',
      brokenScenario: 'Whenever 20 teammates triage issues during standup, every user’s browser fan spins up, typing freezes for 500 ms, and the backend gets slammed with massive `/api/issues` downloads.',
      brokenSnippet: `const WorkspaceContext = createContext<{ issues: Issue[] }>({ issues: [] })

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [issues, setIssues] = useState<Issue[]>([])

  useEffect(() => {
    const ws = new WebSocket('wss://app.example.com/ws')
    ws.onmessage = async () => {
      // Bug 1: Refetches ALL 50,000 issues on EVERY single teammate edit!
      const all = await fetch('/api/issues').then(r => r.json())
      setIssues(all) // Bug 2: New array in top-level Context re-renders EVERY row!
    }
    return () => ws.close()
  }, [])

  // Bug 3: Renders all 50,000 rows into DOM with zero virtualization
  return <WorkspaceContext.Provider value={{ issues }}>{children}</WorkspaceContext.Provider>
}`,
      hint: 'Calculate the bandwidth and DOM work when 20 teammates make 1 edit per second and every connected tab runs `fetch("/api/issues")` and re-renders 50,000 components.',
      whatBreaks: '1) Refetching 50,000 rows on every WebSocket event multiplies traffic by 50,000x (20 edits/sec × 100 tabs = 2,000 full 60 MB dumps/sec!). 2) Storing the whole array in one React Context forces every single consumer component to re-render on every update. 3) Mounting 50,000 DOM rows without virtualization freezes the browser.',
      productionFix: 'Apply small WebSocket delta patches (`{id, seq, patch}`) directly into a normalized `issuesById` store inside a `requestAnimationFrame` batch, subscribe each row only to its own ID, and virtualize lists so only ~20 rows exist in the DOM.',
      takeaway: 'Never refetch whole collections on real-time events—patch normalized entities with deltas, subscribe narrowly by ID, and virtualize large views.',
    },
    extraQuiz: {
      question: 'When a collaborative client wakes up from laptop sleep after 20 minutes offline, why does it call `GET /sync?sinceSeq=lastSeq` instead of only listening to the reconnected WebSocket?',
      choices: [
        'Because WebSockets cannot transmit JSON after a laptop wakes from sleep',
        'Because IndexedDB automatically deletes itself after 15 minutes of inactivity',
        'Because live WebSockets only broadcast new events happening right now—sending `lastSeq` fetches the exact delta of events missed during the 20-minute gap',
      ],
      answer: 2,
      why: 'Pub/Sub sockets are fire-and-forget streams. A monotonic sequence watermark (`lastSeq`) bridges any disconnect cleanly, guaranteeing the local store converges to the exact server state without refetching the entire workspace.',
    },
  },
}
