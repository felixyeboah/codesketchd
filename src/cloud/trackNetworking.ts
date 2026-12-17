import type {CloudModule} from './types'

export const networkingModules: CloudModule[] = [
  {
    id: 'tcp-ip-packets-congestion',
    step: '01',
    track: 'networking',
    trackLabel: 'Networking & HTTP',
    title: 'TCP/IP, Handshakes & Congestion Control',
    shortTitle: 'TCP/IP & Congestion',
    subtitle: 'See how IP routes packets across hops, how TCP guarantees ordered delivery via SYN/ACK and sliding windows, and why connection pooling & timeouts save microservices.',
    readTime: '12 min',
    paper: '#e3f4ff',
    analogyTitle: 'Numbered postcards with delivery receipts over an unpredictable postal system',
    analogy: 'IP is the postcard network: fast and simple, but cards can arrive out of order or vanish in transit. **TCP** numbers every card ("bytes 1–1460"), asks the receiver to mail back receipts (`ACK`), resends missing cards, and slows down smoothly whenever the highway backs up (congestion control).',
    summary: 'Every HTTP request, database query, and SSH shell rides over **IP packets** wrapped in **TCP** (reliable ordered byte stream) or **UDP** (fire-and-forget datagrams). Understanding the 3-way handshake, slow start, and socket reuse explains why opening a fresh TCP socket per request kills backend throughput.',
    concepts: [
      {
        name: '3-Way Handshake (SYN · SYN-ACK · ACK)',
        plain: 'Costs 1 full Round-Trip Time (RTT) before a single byte of application data can flow.',
        detail: 'On a 60 ms transcontinental link, TCP (1 RTT) + TLS 1.3 (1 RTT) adds 120 ms BEFORE your API even sees `GET /`. Keep-alive HTTP connection pools pay this once and reuse the socket thousands of times.',
        badge: '1 RTT setup',
      },
      {
        name: 'Congestion Control (Slow Start & BBR)',
        plain: 'New connections start small (`cwnd = 10` packets ≈ 14 KB) and probe network capacity upward.',
        detail: 'Loss-based algorithms (`CUBIC`) cut sending speed drastically on any dropped packet; Google’s **BBR** estimates actual bottleneck bandwidth + min RTT to keep high throughput even on lossy mobile links.',
        badge: 'cwnd · BBR',
      },
      {
        name: 'TCP Head-of-Line (HoL) Blocking',
        plain: 'Because TCP exposes ONE strict byte stream, losing packet #3 stalls delivery of already-arrived packets #4–#10.',
        detail: 'The OS kernel buffers #4–#10 and refuses to hand them to your app until #3 is retransmitted—even if #4 belongs to a completely unrelated HTTP/2 request!',
        badge: 'Ordered stream',
      },
      {
        name: 'Ephemeral Ports & TIME_WAIT',
        plain: 'Closing a TCP socket keeps its 4-tuple in `TIME_WAIT` for ~60s to catch stray delayed packets.',
        detail: 'If a service creates 1,000+ brand-new outbound connections/sec without keep-alive pooling, it burns through all ~28,000 ephemeral ports and fails with `EADDRNOTAVAIL`!',
        badge: 'Reuse sockets',
      },
    ],
    examples: [
      {
        title: 'Production HTTP Keep-Alive Pool & Explicit Timeouts (Go)',
        language: 'Go',
        why: 'Avoids Go’s default infinite HTTP timeout and reuses warm TCP/TLS connections across concurrent goroutines.',
        code: `var httpClient = &http.Client{
    Timeout: 5 * time.Second, // Hard end-to-end ceiling
    Transport: &http.Transport{
        DialContext: (&net.Dialer{
            Timeout:   1500 * time.Millisecond, // Fast TCP connect timeout
            KeepAlive: 30 * time.Second,
        }).DialContext,
        MaxIdleConns:        200,
        MaxIdleConnsPerHost: 50,  // Default is only 2 — huge perf trap!
        IdleConnTimeout:     90 * time.Second,
    },
}`,
      },
      {
        title: 'Diagnosing Live Sockets & Bottlenecks From Linux CLI',
        language: 'Bash',
        why: 'Inspect live TCP state counts (`ESTABLISHED`, `TIME_WAIT`, `SYN-RECV`) and real RTTs in seconds during an incident.',
        code: `# Count TCP connections by state (spot TIME_WAIT storms immediately)
ss -tan | awk 'NR>1 {print $1}' | sort | uniq -c | sort -rn

# Trace per-hop latency and packet loss to an API endpoint
mtr --report --report-cycles 20 api.codesketch.dev`,
      },
    ],
    caseStudy: {
      title: 'Fixing a `TIME_WAIT` Port Exhaustion Outage in a Go API Gateway',
      context: 'An internal Go gateway proxied 4,000 req/s to a downstream billing service and began throwing `cannot assign requested address` during peak traffic.',
      numbers: ['4,000 req/s', '28,232 ephemeral ports', 'MaxIdleConnsPerHost: 2', 'p99 420ms → 14ms'],
      bottleneck: 'Go’s default `http.Transport` keeps only `2` idle connections per host (`DefaultMaxIdleConnsPerHost = 2`), so 3,998 requests/sec opened and closed brand-new TCP+TLS sockets, saturating all ephemeral ports in `TIME_WAIT`.',
      architectureFix: [
        'Configured a shared `http.Transport` with `MaxIdleConnsPerHost: 100` and `MaxIdleConns: 500`.',
        'Ensured every handler drained and closed `resp.Body` (`io.Copy(io.Discard, resp.Body); resp.Body.Close()`) so connections actually returned to the idle pool.',
        'Added explicit `DialContext` and overall request timeouts plus `tcp_congestion_control=bbr` on Linux edge nodes.',
      ],
      outcome: 'Active `TIME_WAIT` sockets dropped from 28,000 to <40, TLS handshake CPU fell 82%, and p99 latency dropped from 420 ms to 14 ms.',
    },
    flawChallenge: {
      title: 'The Leaked HTTP Response Body That Quietly Kills Connection Pooling',
      brokenScenario: 'A Go/Node service configures a keep-alive HTTP agent, yet every request still pays a fresh TCP + TLS handshake.',
      brokenSnippet: `resp, err := httpClient.Get("https://inventory.internal/stock/42")
if err != nil { return err }
if resp.StatusCode != 200 {
    return fmt.Errorf("bad status: %d", resp.StatusCode) // BUG: never drained or closed resp.Body!
}`,
      hint: 'Can an HTTP/1.1 keep-alive connection be reused if unread bytes from the previous response are still sitting in the TCP receive buffer?',
      whatBreaks: 'Leaving `resp.Body` unread/unclosed forces the HTTP client to tear down the TCP socket instead of returning it to the idle pool—leaking file descriptors AND causing `TIME_WAIT` exhaustion under load!',
      productionFix: `resp, err := httpClient.Get("https://inventory.internal/stock/42")
if err != nil { return err }
defer func() {
    _, _ = io.Copy(io.Discard, io.LimitReader(resp.Body, 64*1024))
    _ = resp.Body.Close()
}()`,
      takeaway: 'Always drain and close HTTP response bodies (even on non-200 error paths!) so warm TCP/TLS connections return to the pool.',
    },
    steps: [
      {title: 'Reuse one shared HTTP/DB connection pool per process', body: 'Never construct a new `http.Client` or DB pool inside a per-request handler.'},
      {title: 'Always set connect, read, and total timeouts', body: 'A hung TCP peer with no timeout silently locks worker goroutines/threads until the whole service crashes.'},
      {title: 'Size `MaxIdleConnsPerHost` to match concurrency', body: 'Check your language runtime’s default (Go’s default of 2 is notoriously tiny for microservice fan-out).'},
      {title: 'Enable Linux BBR on public-facing load balancers', body: 'Improves throughput dramatically on lossy cellular and long-distance user connections.'},
    ],
    tradeoffs: [
      {option: 'TCP', bestFor: 'Web APIs, databases, file transfers—guaranteed ordered delivery out of the box', watchOut: '1-RTT setup + Head-of-Line blocking on packet loss.'},
      {option: 'UDP', bestFor: 'Video/voice calls, multiplayer games, DNS, and building QUIC/HTTP/3 in user space', watchOut: 'No built-in reliability, ordering, or congestion control unless layered on top.'},
      {option: 'Long-Lived Connection Pool vs. Fresh Sockets', bestFor: 'Pools slash p99 latency, TLS CPU, and port exhaustion by 10×+', watchOut: 'Must handle stale half-open sockets via idle timeouts and idempotent retries.'},
    ],
    pitfalls: [
      'Creating a brand-new HTTP client or Postgres pool inside every request handler.',
      'Leaving `Timeout: 0` (infinite) on outbound network calls.',
      'Forgetting to close/drain error response bodies, silently breaking keep-alive reuse.',
    ],
    quizzes: [
      {
        question: 'Why does opening a brand-new TCP connection for every microservice request hurt p99 latency?',
        choices: [
          'TCP only works on port 80',
          'Every new socket pays a 1-RTT TCP handshake + TLS handshake + TCP slow start, and can exhaust ephemeral ports in `TIME_WAIT`',
          'New connections cannot carry JSON',
          'Linux limits processes to 10 sockets total',
        ],
        answer: 1,
        why: 'Warm keep-alive connection pools amortize handshakes and keep congestion windows already ramped up.',
      },
      {
        question: 'What is **TCP Head-of-Line (HoL) blocking**?',
        choices: [
          'Blocking DNS lookups',
          'When one lost TCP packet forces the kernel to hold back all subsequent already-arrived packets until the missing packet is retransmitted',
          'Dropping packets at a firewall',
          'Running out of RAM on the server',
        ],
        answer: 1,
        why: 'TCP enforces a single strictly ordered byte stream, so one dropped segment stalls everything behind it.',
      },
      {
        question: 'Why did Go’s default `http.Transport` cause `TIME_WAIT` port exhaustion at 4,000 req/s to a single upstream?',
        choices: [
          'Go does not support keep-alive',
          '`DefaultMaxIdleConnsPerHost` is only `2`, so almost all concurrent connections were closed instead of pooled',
          'Go uses UDP by default',
          'TLS disables keep-alive',
        ],
        answer: 1,
        why: 'Raising `MaxIdleConnsPerHost` to match peak upstream concurrency keeps sockets pooled and warm.',
      },
    ],
  },
  {
    id: 'dns-bgp-anycast',
    step: '02',
    track: 'networking',
    trackLabel: 'Networking & HTTP',
    title: 'DNS Resolution, TTLs, Anycast & BGP',
    shortTitle: 'DNS & Anycast',
    subtitle: 'Trace every hop of a recursive DNS lookup, understand A/AAAA/CNAME/CAA records and TTL migration math, and see how BGP Anycast routes users to the nearest edge.',
    readTime: '11 min',
    paper: '#dff7ec',
    analogyTitle: 'A layered global directory plus franchised coffee shops sharing one phone number',
    analogy: 'DNS is a cached global phonebook: your ISP’s recursive resolver asks Root (".") → TLD (".com") → Authoritative ("codesketch.dev") and caches the answer for `TTL` seconds. **BGP Anycast** is like every city having a local store answering the exact same toll-free number (`1.1.1.1`)—routers automatically send you to the nearest healthy data center!',
    summary: 'DNS is the first dependency of almost every request—and the cause of half the internet’s most famous outages. Master **hierarchical caching**, **TTL lowering before cutovers**, **CNAME flattening at apex domains**, and **Anycast failover**.',
    concepts: [
      {
        name: 'Recursive vs. Authoritative DNS',
        plain: 'Recursive resolvers (ISP, 1.1.1.1, 8.8.8.8) chase the hierarchy on your behalf and cache answers; Authoritative NS hold your zone’s ground truth.',
        detail: 'When a record is warm in a nearby resolver cache, lookup takes ~2–8 ms; a cold recursive walk across Root → TLD → Auth takes ~40–150 ms.',
        badge: '4-step walk',
      },
      {
        name: 'TTL Cutover Math',
        plain: 'Changing DNS does NOT take effect globally until the OLD `TTL` expires in every resolver cache.',
        detail: 'If your old `A` record had `TTL = 86400` (24 hours), lower it to `60s` AT LEAST 24 hours BEFORE your server migration so cutover and rollback happen within 1 minute!',
        badge: 'Lower TTL first',
      },
      {
        name: 'Negative Caching (NXDOMAIN)',
        plain: 'Resolvers cache "domain does NOT exist" (`NXDOMAIN`) too—for up to the zone SOA minimum TTL!',
        detail: 'Querying a brand-new subdomain BEFORE creating its DNS record can poison `NXDOMAIN` in your resolver cache for 5–60 minutes.',
        badge: 'SOA neg TTL',
      },
      {
        name: 'BGP Anycast Routing',
        plain: 'Multiple global edge PoPs announce the EXACT same IP prefix over BGP; internet routers pick the closest healthy PoP.',
        detail: 'Powers Cloudflare, Fastly, AWS Global Accelerator, and DNS roots—delivering instant geographic routing and DDoS absorption without slow DNS TTL failover.',
        badge: 'Global edge',
      },
    ],
    examples: [
      {
        title: 'Clean Production DNS Zone Records (Apex ALIAS, CAA & Zero-Downtime TTL)',
        language: 'DNS Zone',
        why: 'Uses `ALIAS/ANAME` flattening at the root domain (since RFC forbids raw CNAME at apex), pins Let’s Encrypt via `CAA`, and adds `SPF/DMARC`.',
        code: `; Root apex uses provider CNAME-flattening / ALIAS (keeps MX & NS valid!)
codesketch.dev.       300   IN  ALIAS  cname.vercel-dns.com.
www.codesketch.dev.   300   IN  CNAME  cname.vercel-dns.com.
api.codesketch.dev.    60   IN  A      203.0.113.42
api.codesketch.dev.    60   IN  AAAA   2001:db8::42

; Restrict which Certificate Authorities may issue TLS certs for your domain
codesketch.dev.      3600   IN  CAA    0 issue "letsencrypt.org"`,
      },
      {
        title: 'Tracing Real DNS Resolution & Checking Propagation With `dig`',
        language: 'Bash',
        why: 'Separates what your local cache says from what your authoritative nameservers actually serve.',
        code: `# Walk the full Root -> TLD -> Authoritative chain live (ignores local cache)
dig +trace api.codesketch.dev A

# Query Cloudflare (1.1.1.1) and Google (8.8.8.8) directly for TTL + answer
dig @1.1.1.1 api.codesketch.dev A +noall +answer
dig @8.8.8.8 api.codesketch.dev A +noall +answer`,
      },
    ],
    caseStudy: {
      title: 'Why a "5-Minute" Cloud Migration Split Traffic Across Old & New Databases for 24 Hours',
      context: 'A team migrated `api.shop.com` from a legacy cloud region to a new load balancer and flipped the DNS `A` record at midnight.',
      numbers: ['Old TTL: 86,400s', 'Split-brain writes', '24h stale caches', '60s pre-lowered TTL'],
      bottleneck: 'The old `A` record carried a 24-hour TTL (`86400s`). Half of customers’ ISP resolvers kept sending traffic to the old load balancer for up to 24 hours, causing orders to split across two disconnected databases.',
      architectureFix: [
        'Adopted a strict migration runbook: lower DNS TTL to `60s` at least `2 × old_TTL` before any cutover.',
        'Configured the old load balancer to reverse-proxy remaining straggler traffic straight to the new cluster during the drain window.',
        'Moved public traffic behind a BGP Anycast CDN edge so origin swaps happen in <3 seconds without waiting for DNS caches at all.',
      ],
      outcome: 'Subsequent regional migrations completed cleanly in under 2 minutes with zero split-brain writes.',
    },
    flawChallenge: {
      title: 'The JVM / Container Infinite DNS Cache Trap',
      brokenScenario: 'A backend talks to an AWS RDS Aurora cluster endpoint whose underlying IP changes during an automatic failover—yet the app stays stuck connecting to the dead IP until restarted!',
      brokenSnippet: `// App resolves DB hostname ONCE at startup and caches IP forever:
const dbIp = (await dns.lookup('prod-db.cluster-xyz.rds.amazonaws.com')).address
const pool = createPool({ host: dbIp }) // BUG: ignores DNS failover updates!`,
      hint: 'What happens when AWS RDS fails over to the standby instance and updates the DNS `A` record with a 5-second TTL?',
      whatBreaks: 'Resolving a managed database or load balancer DNS name once at startup freezes the old IP forever. During failover or auto-scaling IP rotation, your app keeps dialing a dead IP until someone restarts every pod!',
      productionFix: `// Pass the hostname to the pool so reconnects re-resolve DNS obeying TTLs
const pool = createPool({
  host: 'prod-db.cluster-xyz.rds.amazonaws.com',
  connectionTimeoutMillis: 3000,
  maxLifetimeSeconds: 300, // Periodically recycle connections across new IPs
})`,
      takeaway: 'Never cache resolved IP addresses past their DNS TTL—always connect via hostname and configure connection max-lifetime so failovers recover automatically.',
    },
    steps: [
      {title: 'Lower TTLs before every DNS migration', body: 'Drop TTL to `60s` at least `old_TTL` ahead of time, then restore to `300s` after stabilizing.'},
      {title: 'Add a `CAA` record to lock down TLS cert issuance', body: 'Prevents unauthorized CAs from minting certificates for your domain.'},
      {title: 'Never put a raw CNAME on a zone apex (`example.com`)', body: 'Use your DNS provider’s `ALIAS` / `ANAME` / CNAME flattening so `MX` and `NS` records don’t break.'},
      {title: 'Respect DNS TTLs inside backend pools & proxies', body: 'Use dynamic resolvers in Nginx/Envoy and max-connection lifetimes in DB pools.'},
    ],
    tradeoffs: [
      {option: 'Low TTL (60s) vs. High TTL (3600s+)', bestFor: '60–300s for agile APIs/failover; 3600s+ for rarely changing static records', watchOut: 'Ultra-low TTLs (5s) increase DNS query volume and hurt latency when authoritative DNS is slow.'},
      {option: 'DNS Geo-Routing vs. BGP Anycast', bestFor: 'Anycast for instant edge failover & DDoS absorption; Geo-DNS for simple origin steering', watchOut: 'Geo-DNS relies on resolver IP (not always user location) and is bounded by TTL caches.'},
      {option: 'DNSSEC', bestFor: 'Cryptographically signing DNS zones to prevent cache poisoning', watchOut: 'Misconfigured key rollovers (DS record mismatch) can take your entire domain offline instantly.'},
    ],
    pitfalls: [
      'Forgetting to lower a 24-hour TTL before switching servers or load balancers.',
      'Caching resolved DNS IPs permanently inside Nginx (`proxy_pass` without a variable/resolver) or app startup code.',
      'Triggering `NXDOMAIN` negative caching by hitting a brand-new hostname before DNS records exist.',
    ],
    quizzes: [
      {
        question: 'Your `api.app.com` DNS record currently has a TTL of `3600` seconds (1 hour). When should you lower the TTL to `60` seconds before a server cutover?',
        choices: [
          '1 minute before cutover',
          'At least 1 hour (the old TTL) BEFORE the cutover so cached 3600s entries expire first',
          'Right after the cutover',
          'TTL doesn’t affect recursive resolvers',
        ],
        answer: 1,
        why: 'Resolvers holding the old 3600s record won’t check back until their existing timer expires.',
      },
      {
        question: 'How does **BGP Anycast** route a user in Accra to a nearby edge server while using the exact same IP (`1.1.1.1`) as a user in Tokyo?',
        choices: [
          'The browser picks a random IP',
          'Multiple global PoPs advertise the exact same IP prefix via BGP, and internet routers forward packets along the shortest path to the nearest healthy PoP',
          'DNS returns a different IP every millisecond',
          'TCP negotiates the city during SYN',
        ],
        answer: 1,
        why: 'BGP routing tables naturally steer packets toward the topologically closest announcing PoP and withdraw unhealthy PoPs within seconds.',
      },
      {
        question: 'Why does a `CAA` DNS record strengthen your domain’s security?',
        choices: [
          'It encrypts DNS queries',
          'It specifies exactly which Certificate Authorities (e.g. `letsencrypt.org`) are permitted to issue TLS certificates for your domain',
          'It blocks SQL injection',
          'It speeds up TLS handshakes',
        ],
        answer: 1,
        why: 'All public CAs are required to check `CAA` records before signing a certificate.',
      },
    ],
  },
  {
    id: 'http2-http3-quic',
    step: '03',
    track: 'networking',
    trackLabel: 'Networking & HTTP',
    title: 'HTTP/1.1, HTTP/2 Multiplexing & HTTP/3 (QUIC)',
    shortTitle: 'HTTP/2 & HTTP/3',
    subtitle: 'See why HTTP/2 multiplexed streams over one TCP connection, why packet loss still stalled HTTP/2, and how QUIC over UDP fixes both with 0-RTT and mobile connection migration.',
    readTime: '11 min',
    paper: '#fff3d6',
    analogyTitle: '6 checkout lanes (HTTP/1.1) → 1 conveyor belt (HTTP/2) → independent drone lanes (HTTP/3)',
    analogy: 'HTTP/1.1 forced browsers to open 6 parallel checkout lanes (`TCP` connections) because one slow item blocked the whole lane. **HTTP/2** put all requests onto 1 fast multiplexed conveyor belt—great until ONE dropped packet stopped the entire belt! **HTTP/3 (QUIC)** runs independent streams over UDP so losing a packet in image #3 never delays your API JSON in stream #1.',
    summary: 'HTTP evolved specifically to crush latency: **HTTP/2** introduced binary framing, header compression (`HPACK`), and stream multiplexing over 1 TCP socket; **HTTP/3 (QUIC)** moved reliability + TLS 1.3 into UDP to eliminate **TCP Head-of-Line blocking** and survive Wi-Fi → 5G switches without reconnecting.',
    concepts: [
      {
        name: 'HTTP/1.1 Connection Limits',
        plain: 'Browsers cap HTTP/1.1 to ~6 TCP connections per origin—forcing old hacks like domain sharding and CSS sprites.',
        detail: 'Each connection repeats TCP + TLS handshakes and uncompressed text headers (`Cookie`, `User-Agent`) on every single request.',
        badge: '6 sockets max',
      },
      {
        name: 'HTTP/2 Multiplexing & HPACK',
        plain: 'Interleaves dozens of request/response streams over ONE TCP socket and compresses repeated headers.',
        detail: 'On clean fiber networks, HTTP/2 is dramatically faster than HTTP/1.1—and makes old HTTP/1.1 domain-sharding anti-patterns actively harmful!',
        badge: '1 TCP · Streams',
      },
      {
        name: 'HTTP/3 (QUIC Over UDP)',
        plain: 'Integrates TLS 1.3 directly into the QUIC handshake (1-RTT cold, 0-RTT repeat) with truly independent streams.',
        detail: 'Under 2–5% cellular packet loss, HTTP/3 routinely beats HTTP/2 by 20–50% because one lost UDP datagram only pauses its own stream.',
        badge: 'Zero TCP HoL',
      },
      {
        name: 'QUIC Connection Migration',
        plain: 'Identifies connections by a 64-bit `Connection ID`, NOT the `(clientIP, port)` 4-tuple!',
        detail: 'Walk out of your house as your phone switches from Wi-Fi to 5G: TCP connections die and must re-handshake, while QUIC keeps streaming smoothly without dropping a single call!',
        badge: 'Wi-Fi → 5G',
      },
    ],
    examples: [
      {
        title: 'Enabling HTTP/2 & HTTP/3 (QUIC) Advertising on Nginx / Edge',
        language: 'Nginx',
        why: 'Serves HTTP/3 over UDP 443 and advertises `Alt-Svc` so browsers seamlessly upgrade from HTTP/2.',
        code: `server {
  listen 443 quic reuseport;  # HTTP/3 over UDP 443
  listen 443 ssl;             # HTTP/2 fallback over TCP 443
  http2 on;
  http3 on;

  ssl_protocols TLSv1.3;      # QUIC mandates TLS 1.3
  # Tell browsers they can upgrade future visits to HTTP/3 for 24h
  add_header Alt-Svc 'h3=":443"; ma=86400' always;
}`,
      },
      {
        title: 'Inspecting Negotiated Protocol & Timing Breakdown With `curl`',
        language: 'Bash',
        why: 'Measures exact DNS, TCP/QUIC connect, TLS, and Time-To-First-Byte (TTFB) milliseconds in one command.',
        code: `curl -sS -o /dev/null --http3-only -w \
  "proto=%{http_version} dns=%{time_namelookup}s connect=%{time_connect}s tls=%{time_appconnect}s ttfb=%{time_starttransfer}s\n" \
  https://codesketchd.vercel.app/`,
      },
    ],
    caseStudy: {
      title: 'Cutting Mobile Checkout Tail Latency 34% by Turning On HTTP/3 (QUIC)',
      context: 'A commerce app saw desktop p99 load times at 220 ms, while commuters on 4G/5G networks suffered 1.4-second stalls.',
      numbers: ['3% mobile packet loss', 'HTTP/2 HoL stalls', 'HTTP/3 QUIC enabled', 'p99 −34% faster'],
      bottleneck: 'Every time a commuter’s phone lost 1 packet loading a product image over HTTP/2, TCP paused the entire shared connection—stalling the critical `/api/cart` JSON response sitting right behind it.',
      architectureFix: [
        'Enabled HTTP/3 (QUIC) + `Alt-Svc: h3=":443"` on the CDN edge while keeping HTTP/2 over TCP as an automatic fallback for corporate firewalls blocking UDP 443.',
        'Removed legacy `img1.`, `img2.` domain sharding so all assets coalesced cleanly onto one QUIC connection.',
        'Kept `0-RTT` strictly limited to safe idempotent `GET` requests (never `POST /charge`, since 0-RTT early data is replayable!).',
      ],
      outcome: 'Mobile p99 TTFB dropped 34% and connection drops during Wi-Fi ↔ cellular handoffs dropped by over 60%.',
    },
    flawChallenge: {
      title: 'Allowing Non-Idempotent `POST` Requests Inside QUIC 0-RTT Early Data',
      brokenScenario: 'An engineer enables `ssl_early_data on` (TLS 1.3 / QUIC 0-RTT) across all API routes to shave off one round trip—including `POST /api/transfer`.',
      brokenSnippet: `location /api/ {
  ssl_early_data on; # BUG: enables replayable 0-RTT on mutating POST routes!
  proxy_pass http://payments_backend;
}`,
      hint: 'Because 0-RTT data is sent BEFORE the server replies with a fresh handshake nonce, what can a network attacker do with that first packet?',
      whatBreaks: 'TLS 1.3 / QUIC 0-RTT early data lacks replay protection! An active network attacker can duplicate and replay the encrypted 0-RTT packet—triggering `POST /api/transfer` twice unless rejected!',
      productionFix: `location /api/ {
  ssl_early_data on;
  proxy_set_header Early-Data $ssl_early_data;
  # Inside backend: reject non-GET/HEAD requests with 425 Too Early when Early-Data: 1!
  proxy_pass http://payments_backend;
}`,
      takeaway: 'Only allow 0-RTT early data on strictly safe, idempotent `GET` requests—return `425 Too Early` if a mutating `POST/DELETE` arrives with `Early-Data: 1`.',
    },
    steps: [
      {title: 'Serve HTTP/3 over UDP 443 with HTTP/2 TCP fallback', body: 'Some corporate firewalls block UDP 443—browsers automatically race TCP + QUIC ("Happy Eyeballs") and fall back cleanly.'},
      {title: 'Stop domain sharding', body: 'Consolidate assets onto your primary origin so HTTP/2 and HTTP/3 share one warm connection and header table.'},
      {title: 'Guard 0-RTT against replays', body: 'Return `425 Too Early` for any non-idempotent method carrying `Early-Data: 1`.'},
      {title: 'Remember internal gRPC uses HTTP/2', body: 'Watch out for L4 TCP load balancers pinning all HTTP/2 RPCs from one client onto a single backend pod—use L7 load balancing (Envoy/gRPC LB)!'},
    ],
    tradeoffs: [
      {option: 'HTTP/2 (Over TCP)', bestFor: 'Clean fiber networks, universal firewall traversal, gRPC streaming', watchOut: 'Suffers TCP Head-of-Line blocking under packet loss; L4 TCP LBs don’t balance individual streams.'},
      {option: 'HTTP/3 (Over QUIC/UDP)', bestFor: 'Mobile users, lossy networks, Wi-Fi ↔ 5G handoffs, fastest cold-start TLS', watchOut: 'Slightly higher server CPU for UDP packet pacing; ~3–5% enterprise networks block UDP 443.'},
      {option: 'HTTP/1.1', bestFor: 'Simple debugging (`telnet`/`nc`) and ultra-legacy proxies', watchOut: 'High connection overhead and 6-connection browser bottleneck.'},
    ],
    pitfalls: [
      'Putting gRPC (HTTP/2) behind an L4 TCP load balancer—all multiplexed requests stick to one pod forever instead of load balancing across replicas!',
      'Enabling TLS 1.3 / QUIC `0-RTT` on mutating `POST` endpoints without `425 Too Early` replay guards.',
      'Forgetting to open UDP port 443 in cloud security groups when turning on HTTP/3.',
    ],
    quizzes: [
      {
        question: 'Why did HTTP/3 move from TCP to **QUIC over UDP**?',
        choices: [
          'UDP is encrypted by default',
          'To eliminate TCP Head-of-Line blocking across independent streams, merge TLS 1.3 into a 1-RTT/0-RTT handshake, and support Connection ID migration',
          'TCP cannot run on port 443',
          'Browsers removed TCP support',
        ],
        answer: 1,
        why: 'Building stream-aware reliability in user-space QUIC lets one lost packet affect only its own stream while surviving IP changes.',
      },
      {
        question: 'Why does putting **gRPC (HTTP/2)** behind a plain L4 (TCP) load balancer often overload a single backend pod?',
        choices: [
          'gRPC doesn’t use TLS',
          'HTTP/2 multiplexes thousands of RPCs over ONE persistent TCP connection, and an L4 load balancer only balances per new TCP socket',
          'L4 load balancers drop POST requests',
          'HTTP/2 cannot pass through ports',
        ],
        answer: 1,
        why: 'Use an L7 HTTP/2-aware load balancer (Envoy, ALB gRPC mode, Linkerd) or client-side load balancing so individual RPC streams distribute evenly.',
      },
      {
        question: 'Why must servers reject mutating `POST` requests sent in QUIC / TLS 1.3 `0-RTT` early data?',
        choices: [
          '0-RTT packets are unencrypted',
          '0-RTT early data can be captured and replayed by a network attacker before the server completes the handshake',
          '0-RTT only supports HTML',
          '0-RTT disables CORS',
        ],
        answer: 1,
        why: 'Return `425 Too Early` on mutating requests with `Early-Data: 1` so the client retries safely after the handshake completes.',
      },
    ],
  },
]
