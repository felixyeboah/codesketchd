export type ArchTier = 'foundations' | 'scale' | 'resilience' | 'backend' | 'frontend'

export interface ArchConcept {
  name: string
  plain: string
  detail: string
  number?: string
}

export interface ArchTradeoff {
  option: string
  bestFor: string
  watchOut: string
}

export interface ArchTopic {
  id: string
  step: string
  tier: ArchTier
  tierLabel: string
  title: string
  shortTitle: string
  subtitle: string
  readTime: string
  analogyTitle: string
  analogy: string
  summary: string
  concepts: ArchConcept[]
  steps: {title: string, body: string}[]
  tradeoffs: ArchTradeoff[]
  pitfalls: string[]
  quiz: {
    question: string
    choices: string[]
    answer: number
    why: string
  }
}

export const archTiers: {id: ArchTier, group: 'core' | 'backend' | 'frontend', label: string, note: string}[] = [
  {id: 'foundations', group: 'core', label: '01 · Core Foundations', note: 'Follow a single click from a browser to a database and see how systems grow.'},
  {id: 'scale', group: 'core', label: '02 · Data & Speed', note: 'Keep apps fast at millions of users with indexes, replicas, caches and queues.'},
  {id: 'resilience', group: 'core', label: '03 · Services, Safety & Blueprints', note: 'Split code cleanly, survive outages, and walk through complete production systems.'},
  {id: 'backend', group: 'backend', label: '04 · Backend System Design', note: 'Design resilient APIs, auth, rate limiters, idempotent payments, search, and high-scale feeds.'},
  {id: 'frontend', group: 'frontend', label: '05 · Frontend System Design', note: 'Master browser rendering, Core Web Vitals, client state caching, optimistic UI, virtualization, and real-time sync.'},
]

export const archTopics: ArchTopic[] = [
  {
    id: 'request-journey',
    step: '01',
    tier: 'foundations',
    tierLabel: 'Foundations',
    title: 'How a Request Travels Across the Internet',
    shortTitle: 'Request Journey',
    subtitle: 'What actually happens in the 120 milliseconds after you tap a button in an app.',
    readTime: '6 min',
    analogyTitle: 'Think of ordering from a café chain',
    analogy: 'DNS is the phonebook that gives you the café’s street address. A CDN is a neighborhood kiosk holding ready-made menus. A Load Balancer is the host at the door who seats you at a free table. The App Server is the barista making your order, and the Database is the ledger in the back office recording every receipt.',
    summary: 'Every web or mobile app follows the same backbone: find the server’s address (DNS), grab static files nearby (CDN), route dynamic work to a healthy server (Load Balancer), run your code (App Server), and read or save durable state (Database).',
    concepts: [
      {name: 'DNS (Domain Name System)', plain: 'Turns a human name like codesketch.dev into a numeric IP address like 76.76.21.21.', detail: 'Your browser and ISP cache DNS answers for minutes or hours (TTL) so you do not look them up on every click.', number: '~10–40 ms (cached: 0 ms)'},
      {name: 'CDN (Content Delivery Network)', plain: 'Copies images, CSS, JS, and static HTML onto servers close to every user around the world.', detail: 'Instead of fetching a logo from Virginia for a user in Accra or Tokyo, the nearest edge node replies in a few milliseconds.', number: '~10–25 ms'},
      {name: 'TLS & Reverse Proxy / Load Balancer', plain: 'Decrypts HTTPS traffic and forwards each request to an available backend server.', detail: 'Clients only talk to the Load Balancer’s public IP; your real app servers stay safely behind it on a private network.', number: '~1–3 ms hop'},
      {name: 'App Server vs Database', plain: 'App servers run your business rules (stateless); databases store your lasting data (stateful).', detail: 'Keeping them separate lets you restart or add app servers freely without risking customer data.', number: 'App: 5–20 ms · DB: 5–50 ms'},
    ],
    steps: [
      {title: '1. Address lookup (DNS)', body: 'The browser checks its cache, then asks a DNS resolver for the server’s IP address.'},
      {title: '2. Secure handshake (TCP + TLS)', body: 'The browser opens a connection and negotiates HTTPS encryption so nobody on the Wi-Fi can read or alter the data.'},
      {title: '3. Edge shortcut (CDN)', body: 'If you asked for an image, video, or static page, the CDN returns it immediately without ever waking up your backend.'},
      {title: '4. Routing & execution (LB → App → DB)', body: 'For dynamic actions like “Place order”, the Load Balancer picks a healthy App Server, which validates the request, reads or writes the Database, and sends back JSON or HTML.'},
    ],
    tradeoffs: [
      {option: 'Direct single server', bestFor: 'Prototypes, side projects, and early MVPs under ~100 req/s.', watchOut: 'One crash or deploy takes the entire site offline.'},
      {option: 'CDN + Load Balancer + App + DB', bestFor: 'Production web apps serving global users reliably.', watchOut: 'Slightly more moving parts to configure and monitor.'},
    ],
    pitfalls: [
      'Serving giant uncached images directly from your app server instead of a CDN.',
      'Opening a brand-new database connection on every HTTP request instead of using a connection pool.',
      'Forgetting that cross-continent round trips cost ~150 ms of pure physics (speed of light in fiber).',
    ],
    quiz: {
      question: 'Why does placing a CDN in front of your app make pages feel much faster for users far away?',
      choices: [
        'It makes your database execute SQL queries faster',
        'It serves static files from an edge server physically close to the user, skipping the long trip to your origin',
        'It removes the need for HTTPS encryption',
      ],
      answer: 1,
      why: 'Distance adds unavoidable network latency. A CDN caches static assets at edge locations near users so the bytes travel a few miles instead of across an ocean.',
    },
  },
  {
    id: 'scaling',
    step: '02',
    tier: 'foundations',
    tierLabel: 'Foundations',
    title: 'Scaling Up vs Scaling Out',
    shortTitle: 'Scaling & Load Balancing',
    subtitle: 'How to handle 10x or 100x more users without rewriting your app from scratch.',
    readTime: '6 min',
    analogyTitle: 'One giant espresso machine vs five baristas',
    analogy: 'Vertical scaling (scaling up) is buying a bigger, faster espresso machine. It is dead simple—no coordination needed—until you hit the biggest machine money can buy. Horizontal scaling (scaling out) is hiring four more baristas and putting a host at the door to split the line evenly.',
    summary: 'Start by scaling vertically (bigger CPU/RAM) because it requires zero code changes. When you need high availability or outgrow one machine, make your app servers stateless and scale horizontally behind a Load Balancer.',
    concepts: [
      {name: 'Vertical Scaling (Scale Up)', plain: 'Give your single server more CPU cores, RAM, or faster NVMe storage.', detail: 'Zero distributed-systems bugs, but has a hard hardware ceiling and still has a single point of failure.', number: 'Up to ~128 cores / 1 TB RAM'},
      {name: 'Horizontal Scaling (Scale Out)', plain: 'Run many identical copies of your app server side by side.', detail: 'If one server crashes or restarts for a deploy, the others keep serving traffic with zero downtime.', number: '2 → 1,000+ nodes'},
      {name: 'Stateless App Servers', plain: 'Never store a user’s login session or uploaded file only on one server’s local RAM/disk.', detail: 'Put shared state in a database, Redis, or object storage (S3/R2) so ANY server can handle ANY user’s next request.', number: 'Required for auto-scaling'},
      {name: 'Health Checks & Load Balancing', plain: 'The Load Balancer pings /health every few seconds and stops sending traffic to sick servers.', detail: 'Common strategies: Round Robin (take turns), Least Connections (pick the least busy), or IP Hash.', number: 'Every 5–10 sec'},
    ],
    steps: [
      {title: '1. Measure before scaling', body: 'Check whether the bottleneck is CPU, RAM, disk I/O, or slow database queries. Adding app servers will not fix an unindexed SQL query!'},
      {title: '2. Externalize state', body: 'Move sessions to Redis or signed tokens, and move file uploads to object storage (S3/R2) so servers are interchangeable.'},
      {title: '3. Add a Load Balancer + 2+ servers', body: 'Now you have both higher capacity and zero-downtime rolling deploys.'},
      {title: '4. Auto-scale on real signals', body: 'Automatically add servers when CPU or request queue depth climbs, and scale back down at night to save money.'},
    ],
    tradeoffs: [
      {option: 'Vertical Scaling (Scale Up)', bestFor: 'Databases, early-stage apps, and keeping operations simple.', watchOut: 'Hardware ceiling and single point of failure.'},
      {option: 'Horizontal Scaling (Scale Out)', bestFor: 'Stateless web/API servers, spiky traffic, and zero-downtime deploys.', watchOut: 'Requires externalizing sessions/files and managing a Load Balancer.'},
    ],
    pitfalls: [
      'Storing user sessions in server memory, then wondering why users get logged out whenever the Load Balancer sends them to Server #2.',
      'Auto-scaling too slowly during a viral spike because servers take 3 minutes to boot.',
      'Scaling app servers from 2 to 20 and accidentally crushing your single database with 10x more connections.',
    ],
    quiz: {
      question: 'What must be true about your app servers before horizontal scaling behind a Load Balancer works cleanly?',
      choices: [
        'Each server must store its own separate copy of the database',
        'App servers must be stateless—storing sessions and uploads in shared stores like Redis, SQL, or S3',
        'Every server must run a different programming language',
      ],
      answer: 1,
      why: 'Because the Load Balancer can route a user’s next click to any server, no server can be the only place holding that user’s session or files.',
    },
  },
  {
    id: 'databases',
    step: '03',
    tier: 'scale',
    tierLabel: 'Data & Speed',
    title: 'Databases, Indexes, Replicas & Sharding',
    shortTitle: 'Databases & Storage',
    subtitle: 'Why databases are usually the real bottleneck—and the four tools that keep them fast.',
    readTime: '7 min',
    analogyTitle: 'A library book’s index vs reading every page',
    analogy: 'Searching a million-row table without an index is like reading a 1,000-page cookbook from page 1 just to find “Matcha”. Adding a B-Tree index is like flipping straight to the back index—it takes 4 jumps instead of 1,000 pages. Read replicas are photocopies of the book for readers; sharding is splitting A–M and N–Z into two separate rooms.',
    summary: 'Choosing the right database and indexing strategy solves 90% of backend performance problems. Scale reads with indexes and Read Replicas first; only reach for Sharding when a single primary truly cannot fit your writes or storage.',
    concepts: [
      {name: 'SQL (Relational) vs NoSQL', plain: 'SQL (Postgres, MySQL) excels at structured data, joins, and strict ACID transactions; NoSQL (MongoDB, DynamoDB, Redis) trades joins for flexible schemas or massive key-value scale.', detail: 'When in doubt, start with PostgreSQL—modern Postgres handles JSON, full-text search, and millions of rows effortlessly.', number: 'ACID vs BASE'},
      {name: 'B-Tree Indexes', plain: 'A sorted lookup structure that finds 1 row out of 1,000,000 in ~20 comparisons instead of scanning all 1,000,000.', detail: 'Indexes speed up reads dramatically, but every INSERT/UPDATE must also update the index—so only index columns you actually filter or join on.', number: 'O(log N) vs O(N)'},
      {name: 'Read Replicas', plain: 'One Primary database handles writes and streams changes to Read Replicas that handle SELECT queries.', detail: 'Most apps are 90% reads and 10% writes. Watch out for replication lag (a few milliseconds where a replica has not seen a brand-new write yet).', number: '10–100 ms lag'},
      {name: 'Sharding (Horizontal Partitioning)', plain: 'Split rows across multiple independent database servers by a shard key (e.g., user_id % 4).', detail: 'Unlocks virtually unlimited write scale, but cross-shard joins and rebalancing data are notoriously complex—treat it as a last resort.', number: 'Last resort'},
    ],
    steps: [
      {title: '1. Model cleanly & add indexes', body: 'Inspect slow queries with EXPLAIN ANALYZE. Adding a composite index often turns a 900 ms query into a 2 ms query.'},
      {title: '2. Use connection pooling', body: 'Tools like PgBouncer let 5,000 app requests safely share 50 database connections without running out of RAM.'},
      {title: '3. Offload reads to Replicas', body: 'Send analytics, search, and product browsing to Read Replicas while keeping writes (and read-your-own-writes) on the Primary.'},
      {title: '4. Partition or Shard only when needed', body: 'When a single primary hits disk or write-IOPS limits even on large hardware, partition old tables by date or shard by tenant/user.'},
    ],
    tradeoffs: [
      {option: 'PostgreSQL + Indexes + Replicas', bestFor: '95% of web apps, financial ledgers, SaaS, and e-commerce.', watchOut: 'Single primary write limit (though very high on modern hardware).'},
      {option: 'Key-Value / Document NoSQL', bestFor: 'Massive key lookups (shopping carts, sessions, IoT telemetry).', watchOut: 'Weaker multi-record transactions and awkward ad-hoc joins.'},
      {option: 'Sharded Databases', bestFor: 'Global social networks, chat history, or multi-terabyte write firehoses.', watchOut: 'No easy cross-shard joins; hot shards if one celebrity gets all the traffic.'},
    ],
    pitfalls: [
      'Reading a newly created order from a Read Replica 5 ms later and getting “404 Not Found” due to replication lag.',
      'Adding 15 indexes to a write-heavy table and making every INSERT 5x slower.',
      'Picking a bad shard key (like “country”) that puts 80% of users on one overloaded shard.',
    ],
    quiz: {
      question: 'A user updates their profile name, refreshes the page 10 ms later, and briefly sees their old name. What is the most likely cause?',
      choices: [
        'The B-Tree index deleted their row',
        'Replication lag: the write went to the Primary DB, but the refresh read from a Read Replica that had not caught up yet',
        'DNS expired during the refresh',
      ],
      answer: 1,
      why: 'Async replication takes a few milliseconds. For “read-your-own-writes” flows like profile edits, read from the Primary right after a user writes.',
    },
  },
  {
    id: 'caching',
    step: '04',
    tier: 'scale',
    tierLabel: 'Data & Speed',
    title: 'Caching & Edge Delivery',
    shortTitle: 'Caching & CDNs',
    subtitle: 'How to make reads 40x faster—and avoid serving stale or broken data.',
    readTime: '6 min',
    analogyTitle: 'Keeping today’s top 3 drinks on the front counter',
    analogy: 'Walking to the basement freezer takes 60 seconds (Database). Keeping a mini-fridge right under the espresso counter takes 2 seconds (Redis Cache). You cannot fit the whole warehouse in the mini-fridge, so you stock the most popular items and set an expiration label (TTL) so nothing goes stale.',
    summary: 'Caching stores expensive answers in ultra-fast RAM (like Redis or Memcached) or at CDN edges. It cuts latency from ~50 ms to ~1–2 ms and shields your database from traffic spikes—at the cost of managing freshness.',
    concepts: [
      {name: 'Cache-Aside (Lazy Loading)', plain: 'Check the cache first. On a Miss, read the DB, store the result in the cache with a TTL, and return it.', detail: 'The most popular pattern because the cache only fills with data people actually request, and if Redis restarts, the app still works (just slower).', number: 'Hit: ~1–2 ms'},
      {name: 'TTL (Time To Live) & LRU Eviction', plain: 'Every cached key expires after a set time (TTL), and when RAM is full, Least Recently Used (LRU) keys are evicted.', detail: 'Never cache without a TTL unless you have rock-solid explicit invalidation—otherwise stale bugs live forever.', number: 'e.g. 60s – 15m'},
      {name: 'Write-Through vs Write-Back', plain: 'Write-Through updates cache and DB together; Write-Back updates cache fast and flushes to DB later.', detail: 'Write-Through keeps reads fresh; Write-Back is ultra-fast for counters/likes but risks losing recent writes if the cache crashes.', number: 'Freshness vs Speed'},
      {name: 'Cache Stampede (Thundering Herd)', plain: 'When a hot key (like the homepage) expires, 5,000 requests miss simultaneously and slam the DB at once.', detail: 'Prevent it with request coalescing (singleflight), short random jitter on TTLs, or background refresh before expiry.', number: 'Classic outage cause'},
    ],
    steps: [
      {title: '1. Cache read-heavy, slowly changing data', body: 'Menus, product pages, user profiles, and public feeds are goldmines. Never cache bank balances where being 1 second stale breaks money.'},
      {title: '2. Pick a clear key & TTL', body: 'Use versioned keys like menu:v2:accra with a sensible TTL (e.g. 60 seconds) plus a small random jitter.'},
      {title: '3. Watch your Hit Ratio', body: 'A healthy cache hits 85–99% of the time. If hit ratio is below 50%, you are caching the wrong keys or evicting too fast.'},
      {title: '4. Always survive a cold cache', body: 'Make sure your database can survive a cache flush (or warm the cache gradually) without collapsing.'},
    ],
    tradeoffs: [
      {option: 'In-process memory cache', bestFor: 'Tiny read-only config or feature flags (~0.01 ms, zero network).', watchOut: 'Every server has its own copy, so values can drift across servers.'},
      {option: 'Shared Redis / Valkey cluster', bestFor: 'Sessions, rate limits, and shared query results across all servers.', watchOut: 'Adds a network hop (~1 ms) and another service to operate.'},
      {option: 'CDN Edge Cache', bestFor: 'Images, static pages, and public API responses.', watchOut: 'Purging global edge caches can take seconds.'},
    ],
    pitfalls: [
      'Caching personalized user data in a shared CDN without a Vary header—accidentally showing Alice’s dashboard to Bob!',
      'Using cache as your only database: Redis RAM can flush or evict keys at any moment.',
      'Forgetting jitter on TTLs so 10,000 keys all expire at the exact top of the hour.',
    ],
    quiz: {
      question: 'In the Cache-Aside pattern, what happens when the app gets a “Cache Miss”?',
      choices: [
        'It returns a 404 error to the user immediately',
        'It reads the value from the database, writes it into the cache with a TTL, and returns it to the user',
        'It restarts the database server',
      ],
      answer: 1,
      why: 'Cache-Aside lazily populates the cache on misses so the very next request for that key becomes a fast Cache Hit.',
    },
  },
  {
    id: 'queues',
    step: '05',
    tier: 'scale',
    tierLabel: 'Data & Speed',
    title: 'Message Queues & Event-Driven Systems',
    shortTitle: 'Queues & Async Work',
    subtitle: 'Decouple slow background work so your app stays snappy even during massive spikes.',
    readTime: '6 min',
    analogyTitle: 'Order tickets clipped to the kitchen rail',
    analogy: 'Imagine if a café cashier refused to take the next customer’s order until the first person’s latte was steamed, poured, and handed over. Instead, the cashier clips a ticket onto the rail (Message Queue) and immediately greets the next customer. Three baristas (Workers) pull tickets off the rail at their own steady pace.',
    summary: 'Whenever work does not need to finish before the user sees “Order Confirmed” (sending emails, resizing videos, generating PDFs, charging webhooks), push a job onto a Message Queue and let background Workers process it.',
    concepts: [
      {name: 'Producer, Queue & Consumer (Worker)', plain: 'Your API (Producer) drops a small JSON job into a Queue (SQS, RabbitMQ, BullMQ); background Workers pull and run jobs.', detail: 'Your API responds in 30 ms even if generating a PDF or transcoding a video takes 15 seconds.', number: '30 ms API reply'},
      {name: 'Peak Shaving (Buffering Spikes)', plain: 'If 10,000 users click “Buy” in one second, the queue absorbs the burst while workers drain it steadily.', detail: 'Without a queue, the sudden spike would overwhelm your database or email provider and drop orders.', number: 'Smooths 100x spikes'},
      {name: 'Point-to-Point Queue vs Pub/Sub', plain: 'A Queue delivers each job to ONE worker; Pub/Sub (Kafka, SNS) broadcasts an event to MANY independent subscribers.', detail: 'When an OrderPlaced event fires, Pub/Sub lets Billing, Analytics, and Notifications each react without the Order service knowing about them.', number: '1-to-1 vs 1-to-Many'},
      {name: 'At-Least-Once Delivery & Dead-Letter Queues', plain: 'Queues retry failed jobs automatically, and move permanently broken jobs to a Dead-Letter Queue (DLQ) for inspection.', detail: 'Because a job might run twice if a worker crashes right before acknowledging it, make consumers idempotent (safe to run twice).', number: 'Always idempotent'},
    ],
    steps: [
      {title: '1. Spot slow or flaky side effects', body: 'Emails, push notifications, AI generation, video encoding, and third-party webhooks belong off the HTTP request path.'},
      {title: '2. Enqueue a minimal payload', body: 'Put `{orderId: 42}` in the queue rather than a 5 MB blob—workers can fetch fresh data when they run.'},
      {title: '3. Make workers idempotent', body: 'Check “have we already sent receipt #42?” before sending so a retry never emails a customer twice.'},
      {title: '4. Monitor queue depth & DLQ', body: 'If queue length grows faster than workers drain it, scale up workers—and alert when jobs land in the Dead-Letter Queue.'},
    ],
    tradeoffs: [
      {option: 'Synchronous HTTP call', bestFor: 'Things the user must see right now (login check, payment authorization).', watchOut: 'Caller blocks and fails if the downstream service is slow or down.'},
      {option: 'Work Queue (SQS / RabbitMQ / Redis)', bestFor: 'Background jobs, retries, and smoothing sudden traffic bursts.', watchOut: 'Result is eventual—UI must show “Processing…” or notify later.'},
      {option: 'Event Log / Pub-Sub (Kafka)', bestFor: 'High-throughput event streams consumed by multiple teams/services.', watchOut: 'Heavier operational complexity than a simple queue.'},
    ],
    pitfalls: [
      'Forgetting idempotency and charging a credit card twice when a worker crashes before sending its ACK.',
      'Letting a poison-pill job retry forever in an infinite loop instead of moving it to a Dead-Letter Queue after 3–5 tries.',
      'Putting huge binary files directly inside queue messages instead of storing them in S3 and queuing the file URL.',
    ],
    quiz: {
      question: 'Why must background queue workers be “idempotent”?',
      choices: [
        'So they run faster on single-core CPUs',
        'Because queues use at-least-once delivery, meaning the same job can occasionally be delivered more than once after a crash or timeout',
        'So they never need to connect to a database',
      ],
      answer: 1,
      why: 'If a worker finishes a job but crashes before telling the queue “done”, the queue redelivers it. Idempotency guarantees running it twice produces the same safe result as running it once.',
    },
  },
  {
    id: 'apis-and-services',
    step: '06',
    tier: 'resilience',
    tierLabel: 'Services & Safety',
    title: 'Monoliths, Microservices & APIs',
    shortTitle: 'Monoliths & APIs',
    subtitle: 'When to keep everything in one clean app, when to split services, and how they talk.',
    readTime: '7 min',
    analogyTitle: 'One well-organized kitchen vs separate food trucks',
    analogy: 'A Modular Monolith is one kitchen with clearly labeled stations (Espresso, Bakery, Cashier)—handing a plate across the counter is instant and free. Microservices are separate food trucks parked on the same block: each truck can change its menu independently, but every handoff requires a runner walking through rain and traffic (the network).',
    summary: 'Start with a clean Modular Monolith—it is faster to build, easier to debug, and has zero network hops. Split out a Microservice only when a component has genuinely different scaling needs, hardware (like GPU workers), or an independent team.',
    concepts: [
      {name: 'Modular Monolith', plain: 'One deployable codebase organized into strict internal modules with clean boundaries.', detail: 'Gives you fast in-memory function calls, simple ACID transactions, and one-command local dev while staying ready to split later.', number: 'Best default'},
      {name: 'Microservices', plain: 'Independent services with their own code, deploys, and private databases communicating over APIs/events.', detail: 'Great for 50+ engineers or isolating heavy workloads (like video transcoding), but turns simple function calls into fallible network calls.', number: 'Team/scale tool'},
      {name: 'REST vs gRPC vs GraphQL', plain: 'REST uses HTTP verbs & JSON; gRPC uses fast binary Protobuf for internal services; GraphQL lets clients request exact fields.', detail: 'REST is universal for public APIs; gRPC shines for low-latency service-to-service calls; GraphQL reduces over-fetching for complex mobile/web UIs.', number: 'JSON vs Binary'},
      {name: 'API Gateway', plain: 'A single front door that handles auth, rate limiting, logging, and routes requests to the right backend service.', detail: 'Keeps mobile and web apps from having to know the addresses of 12 different internal microservices.', number: 'Single entry'},
    ],
    steps: [
      {title: '1. Start modular, not distributed', body: 'Keep clear folders and interfaces (like Repository in Sketch Café) inside one repo and one deployable app.'},
      {title: '2. Split only for a concrete reason', body: 'Extract a service when it needs different scaling (e.g. PDF/AI worker), different release cadence, or strict failure isolation.'},
      {title: '3. Give each microservice its own data', body: 'Two services sharing the exact same database tables creates a “distributed monolith”—all the pain of microservices with none of the independence.'},
      {title: '4. Version your API contracts', body: 'Add new fields instead of renaming or deleting existing ones so older mobile apps and partner services never break on deploy.'},
    ],
    tradeoffs: [
      {option: 'Modular Monolith', bestFor: 'Startups, small-to-medium teams (1–30 devs), fast iteration.', watchOut: 'Everyone shares one release pipeline and runtime.'},
      {option: 'Microservices', bestFor: 'Large orgs with independent teams or isolated heavy workloads.', watchOut: 'Network latency, distributed debugging, and partial failures.'},
      {option: 'REST / gRPC / GraphQL', bestFor: 'REST for public APIs, gRPC for internal speed, GraphQL for rich UIs.', watchOut: 'GraphQL needs query-depth limits; gRPC needs a proxy for browsers.'},
    ],
    pitfalls: [
      'Splitting a 3-person startup into 12 microservices on day one and spending 80% of time on YAML and networking.',
      'Letting Service A reach directly into Service B’s database tables instead of calling Service B’s API.',
      'Chaining 6 synchronous microservice calls in a row so one slow service makes the whole chain time out.',
    ],
    quiz: {
      question: 'Why do experienced architects recommend starting with a Modular Monolith instead of Microservices?',
      choices: [
        'Monoliths cannot run on cloud servers',
        'A Modular Monolith gives clean boundaries with instant in-memory calls and simple transactions, avoiding distributed network complexity until team or scaling needs truly justify it',
        'Microservices do not support HTTPS',
      ],
      answer: 1,
      why: 'Every network boundary adds latency, partial failures, and operational overhead. Clean module boundaries inside one app let you move fast now and extract services later if needed.',
    },
  },
  {
    id: 'resilience',
    step: '07',
    tier: 'resilience',
    tierLabel: 'Services & Safety',
    title: 'Reliability, Retries & Circuit Breakers',
    shortTitle: 'Designing for Failure',
    subtitle: 'Networks drop packets and servers crash. Here is how great systems bend instead of breaking.',
    readTime: '7 min',
    analogyTitle: 'A café’s electrical circuit breaker',
    analogy: 'If the espresso machine short-circuits, the wall breaker trips open immediately so the whole café does not catch fire. You do not keep slamming the switch 100 times a second—you wait a minute, test it once cautiously (Half-Open), and only restore full power when it works cleanly again.',
    summary: 'In distributed systems, failures are normal. Five simple patterns—Timeouts, Exponential Backoff with Jitter, Circuit Breakers, Rate Limiting, and Idempotency—stop a single flaky dependency from cascading into a full site outage.',
    concepts: [
      {name: 'Timeouts', plain: 'Never wait forever for a network call—set an explicit deadline (e.g. 2 seconds).', detail: 'Without a timeout, one hung dependency holds open every thread/socket in your server until your entire app freezes.', number: 'Always set one'},
      {name: 'Exponential Backoff + Jitter', plain: 'Wait longer between each retry (100 ms → 200 ms → 400 ms) plus a random wiggle (jitter).', detail: 'Without jitter, 10,000 clients retry at the exact same millisecond and create a “retry storm” that kills the recovering server.', number: '2^n + random'},
      {name: 'Circuit Breaker (Closed → Open → Half-Open)', plain: 'If a dependency fails repeatedly, trip Open and fail fast for 30s instead of piling up slow timeouts.', detail: 'After a cooldown, Half-Open lets one probe request through: if it succeeds, close the circuit; if it fails, stay Open.', number: '3 states'},
      {name: 'Rate Limiting & Idempotency Keys', plain: 'Rate limiters cap requests per user/IP (Token Bucket); Idempotency Keys let clients safely retry POST /pay without double-charging.', detail: 'Stripe’s Idempotency-Key header is the gold standard: retrying the same key returns the original receipt instead of creating a second charge.', number: 'Safe retries'},
    ],
    steps: [
      {title: '1. Put a timeout on every outbound call', body: 'HTTP clients, DB queries, and Redis calls all need bounded timeouts.'},
      {title: '2. Retry only transient, safe failures', body: 'Retry 503/timeouts with backoff + jitter; never retry a 400 Bad Request or 401 Unauthorized.'},
      {title: '3. Add a Circuit Breaker & Fallback', body: 'When recommendations are down, trip the breaker and show “Popular items” instead of crashing the whole checkout page.'},
      {title: '4. Protect your front door with Rate Limits', body: 'Stop one runaway script or bot from starving every other customer.'},
    ],
    tradeoffs: [
      {option: 'Fail fast (Circuit Open)', bestFor: 'Protecting your app from cascading slowdowns during an outage.', watchOut: 'Users see a fallback or error immediately until the probe succeeds.'},
      {option: 'Graceful degradation', bestFor: 'Non-critical features (recommendations, badges, analytics).', watchOut: 'Requires designing sensible fallback UI states.'},
    ],
    pitfalls: [
      'Retrying 3 times at every layer of a 4-service chain: 3 × 3 × 3 × 3 = 81x traffic amplification during an outage!',
      'Using infinite default HTTP timeouts (many libraries default to no timeout at all).',
      'Retrying non-idempotent POST requests without an Idempotency Key and creating duplicate orders.',
    ],
    quiz: {
      question: 'Why do we add random “jitter” to exponential backoff retries?',
      choices: [
        'To encrypt the HTTP body',
        'To spread retries out over time so thousands of clients do not slam a recovering server at the exact same millisecond',
        'To make the retry wait shorter than 1 millisecond',
      ],
      answer: 1,
      why: 'Synchronized retries create waves of traffic spikes that knock a recovering server right back down. Random jitter smooths those retries into a gentle stream.',
    },
  },
  {
    id: 'blueprints',
    step: '08',
    tier: 'resilience',
    tierLabel: 'Services, Safety & Blueprints',
    title: 'Observability & Real-World Blueprints',
    shortTitle: 'Blueprints & Observability',
    subtitle: 'See how Logs, Metrics, and Traces keep systems healthy—and walk through 3 complete architectures.',
    readTime: '8 min',
    analogyTitle: 'A car’s dashboard, black box, and GPS route',
    analogy: 'Metrics are your speedometer and fuel gauge (fast numbers you watch at a glance). Logs are the mechanic’s detailed notes when a warning light turns on. Distributed Traces are the GPS breadcrumb trail showing exactly which street (service) caused a 2-second traffic jam.',
    summary: 'Great architects do not just draw boxes—they make systems observable and verify designs with simple back-of-the-envelope math. Explore three classic end-to-end blueprints below: a URL Shortener, a Real-Time Chat App, and a Global E-Commerce Platform.',
    concepts: [
      {name: 'Metrics, Logs & Traces (The 3 Pillars)', plain: 'Metrics alert you THAT something is slow; Traces show WHERE it is slow; Logs explain WHY it failed.', detail: 'Track the Four Golden Signals: Latency (p95/p99), Traffic, Errors, and Saturation (CPU/DB pool).', number: 'p95 / p99 latency'},
      {name: 'SLIs, SLOs & Error Budgets', plain: 'An SLI is a measurement (99.95% requests < 200 ms); an SLO is your target (99.9% = 43 min downtime/month).', detail: 'When your error budget is healthy, ship features fast; when it runs low, pause and invest in reliability.', number: '99.9% = 43m/mo'},
      {name: 'Back-of-the-Envelope Math', plain: 'Quickly estimate requests/sec and storage before building: 1M daily users ≈ 12 req/s average (60 req/s peak).', detail: 'Useful rule of thumb: 1 day ≈ 86,400 seconds (~100K). 1 million events/day is only ~12/sec—a single Postgres server handles that easily!', number: '1 day ≈ 100K sec'},
      {name: 'Designing for Read vs Write Shape', plain: 'A URL Shortener is 100:1 read-heavy (cache everything); a Chat App needs persistent WebSockets; E-Commerce needs strict inventory transactions.', detail: 'Always ask “what is the read-to-write ratio and consistency requirement?” before picking components.', number: 'Shape drives design'},
    ],
    steps: [
      {title: '1. Clarify the workload first', body: 'How many users? Read-heavy or write-heavy? Is 2 seconds of stale data okay (social feed) or unacceptable (bank balance)?'},
      {title: '2. Sketch the simplest working core', body: 'Client → Load Balancer → App → Database. Only add a cache, queue, or WebSocket tier to solve a specific bottleneck.'},
      {title: '3. Identify single points of failure', body: 'Ask “what happens if this box dies right now?” for every box in your diagram.'},
      {title: '4. Instrument before launch', body: 'Add structured JSON logs, p95 latency metrics, and trace IDs so you can debug production in minutes, not hours.'},
    ],
    tradeoffs: [
      {option: 'URL Shortener (Read-heavy)', bestFor: 'Extreme caching (Redis + CDN) with Base62 short keys.', watchOut: 'Analytics click-counting should be buffered via a queue, not synchronous DB writes.'},
      {option: 'Real-Time Chat (Stateful)', bestFor: 'Persistent WebSocket gateways + Redis Pub/Sub fanout + message DB.', watchOut: 'Sticky connections mean graceful reconnects when a gateway restarts.'},
      {option: 'E-Commerce (Transactional)', bestFor: 'ACID SQL inventory + idempotent payment calls + async email/shipping queues.', watchOut: 'Overselling the last item without atomic DB row locking or conditional updates.'},
    ],
    pitfalls: [
      'Watching only “average” latency (50 ms) while p99 latency is 4,500 ms—meaning 1 in 100 customers has a terrible experience.',
      'Over-engineering a 10-req/s app with Kafka, Kubernetes, and 8 microservices before product-market fit.',
      'Logging sensitive data (passwords, tokens, credit cards) into plaintext log aggregators.',
    ],
    quiz: {
      question: 'Your app gets 1,000,000 requests per day. Roughly how many requests per second is that on average (using 1 day ≈ 100,000 seconds)?',
      choices: [
        '~10 requests per second',
        '~1,000 requests per second',
        '~100,000 requests per second',
      ],
      answer: 0,
      why: '1,000,000 ÷ 86,400 ≈ 11.6 req/s (about 10/s). Back-of-the-envelope math saves you from over-building complex distributed systems when a clean single database is plenty!',
    },
  },
  {
    id: 'backend-api-auth',
    step: '09',
    tier: 'backend',
    tierLabel: 'Backend System Design',
    title: 'Backend API Design, Auth & Rate Limiting',
    shortTitle: 'APIs, Auth & Limits',
    subtitle: 'Design clean HTTP APIs that stay fast, secure, and abuse-proof from day one to millions of requests.',
    readTime: '7 min',
    analogyTitle: 'A café loyalty card, velvet rope, and numbered menu',
    analogy: 'Authentication is checking a member’s wristband at the door (a signed JWT wristband needs no lookup, while a clipboard list in Redis lets you revoke a lost pass instantly). Cursor pagination is saying “hand me the 20 orders AFTER receipt #402” instead of recounting from #1. Rate limiting is giving each guest 5 drink tokens per minute so one person cannot hog the espresso machine.',
    summary: 'Great backend APIs are predictable, versioned, paginated with cursors instead of slow offsets, protected by clear authentication and RBAC authorization, and guarded by a Token Bucket or Sliding Window rate limiter.',
    concepts: [
      {name: 'Cursor vs Offset Pagination', plain: 'OFFSET 50000 forces the database to count and throw away 50,000 rows; Cursor pagination (`WHERE id > 402 LIMIT 20`) jumps straight there via an index.', detail: 'Cursors also prevent duplicate or skipped rows when new items are inserted while a user scrolls.', number: 'O(log N) vs O(N)'},
      {name: 'JWT vs Opaque Sessions (Redis)', plain: 'JWTs carry signed claims inside the token (stateless); Opaque Session IDs look up user state in Redis (instant logout/revocation).', detail: 'Best hybrid: short-lived access JWT (10–15 min) + revocable refresh token stored in the database or Redis.', number: '15m access + refresh'},
      {name: 'Token Bucket Rate Limiting', plain: 'Each user or IP gets a bucket of tokens that refills steadily; each request spends 1 token, and an empty bucket returns HTTP 429 Too Many Requests.', detail: 'Allows short friendly bursts (e.g. loading 5 widgets at once) while capping sustained abuse. Store counters atomically in Redis.', number: 'HTTP 429'},
      {name: 'Webhooks & Signature Verification', plain: 'When Stripe or GitHub notifies your backend, verify the HMAC-SHA256 signature header before trusting the payload.', detail: 'Always return 200 OK quickly and push heavy webhook processing onto a background queue so retries do not pile up.', number: 'HMAC-SHA256'},
    ],
    steps: [
      {title: '1. Keep URLs noun-based and predictable', body: 'Use POST /orders, GET /orders/:id, and consistent error JSON (`{code, message, requestId}`) across every endpoint.'},
      {title: '2. Validate at the edge', body: 'Reject malformed payloads with 400 Bad Request using a strict schema before touching your database.'},
      {title: '3. Separate AuthN (who you are) from AuthZ (what you can do)', body: 'Always check ownership (`order.userId === currentUser.id`) so User A cannot read User B’s receipts by guessing an ID.'},
      {title: '4. Enforce rate limits & pagination caps', body: 'Cap page sizes (`limit <= 100`) and return `Retry-After` headers when rate limits trigger.'},
    ],
    tradeoffs: [
      {option: 'Stateless JWT', bestFor: 'Short-lived API tokens verified across many services with zero DB lookup.', watchOut: 'Cannot easily revoke before expiry without a denylist.'},
      {option: 'Redis Session Cookie', bestFor: 'Web apps needing instant “Log out all devices” and HttpOnly cookie safety.', watchOut: 'Requires a ~1 ms Redis lookup per request.'},
      {option: 'Cursor Pagination', bestFor: 'Infinite scroll feeds, logs, and large tables.', watchOut: 'Cannot jump directly to “Page 47” like offset pagination.'},
    ],
    pitfalls: [
      'Returning raw database error strings or stack traces to clients (leaks internal schema details).',
      'Storing long-lived JWTs in `localStorage` where any XSS script can steal them instead of `HttpOnly; Secure; SameSite` cookies.',
      'Forgetting an upper limit on `?limit=9999999` and letting one request dump an entire table into RAM.',
    ],
    quiz: {
      question: 'Why does cursor pagination (`WHERE id > last_id LIMIT 20`) outperform `OFFSET 100000 LIMIT 20` on large tables?',
      choices: [
        'Cursors compress the JSON response automatically',
        'Cursors jump straight to `last_id` using an index instead of scanning and discarding 100,000 earlier rows',
        'Offset pagination does not work in SQL',
      ],
      answer: 1,
      why: 'With `OFFSET 100000`, the database still has to walk past 100,000 rows on every page turn. A cursor seeks directly to the exact spot in O(log N) time.',
    },
  },
  {
    id: 'backend-data-consistency',
    step: '10',
    tier: 'backend',
    tierLabel: 'Backend System Design',
    title: 'Payments, Idempotency & Data Consistency',
    shortTitle: 'Payments & Consistency',
    subtitle: 'Prevent double charges, oversold inventory, and lost events when networks retry or crash mid-flight.',
    readTime: '7 min',
    analogyTitle: 'Numbered receipt books & atomic cash drawers',
    analogy: 'Imagine tapping “Pay” in an elevator with spotty Wi-Fi—your phone sends the request twice. With an Idempotency Key (a unique sticker `#pay_89a` on the request), the cashier checks the ledger, sees `#pay_89a` was already paid, and hands back the same receipt instead of charging your card twice.',
    summary: 'Backend bugs around money and inventory almost always come from retries and concurrent writes. Combine Idempotency Keys, atomic SQL updates (`WHERE stock >= 1`), Double-Entry Ledgers, and the Transactional Outbox pattern to make state transitions bulletproof.',
    concepts: [
      {name: 'Idempotency Keys', plain: 'The client generates a unique UUID per user action (`Idempotency-Key: pay_89a`) and sends it on retries.', detail: 'The server stores the key + response in a unique DB column inside the same transaction so duplicate requests return the exact saved outcome.', number: 'Zero double-charges'},
      {name: 'Optimistic vs Pessimistic Locking', plain: 'Pessimistic (`SELECT ... FOR UPDATE`) locks the row up front; Optimistic (`WHERE version = 3`) checks nobody changed it before committing.', detail: 'For inventory, an atomic conditional update (`UPDATE items SET stock = stock - 1 WHERE id = $1 AND stock >= 1`) is fast and race-free.', number: 'Prevents overselling'},
      {name: 'Double-Entry Ledger', plain: 'Never just overwrite `balance = 500`. Append immutable rows (`-500 from Alice`, `+500 to Café`) that always sum to zero.', detail: 'Gives you a complete audit trail for refunds, disputes, and financial reconciliation.', number: 'Immutable history'},
      {name: 'Transactional Outbox Pattern', plain: 'Write your order AND an `outbox_events` row in the SAME SQL transaction; a worker relays outbox rows to your queue.', detail: 'Solves the classic dual-write bug where the DB saves the order, then the server crashes before publishing to Kafka/SQS.', number: 'Zero lost events'},
    ],
    steps: [
      {title: '1. Require an Idempotency-Key on every mutating payment/order POST', body: 'Store a UNIQUE constraint on `(user_id, idempotency_key)` in your database.'},
      {title: '2. Guard inventory atomically inside SQL', body: 'Use `WHERE stock >= qty` or `SELECT ... FOR UPDATE` instead of reading stock in JS/Go and writing back 20 ms later.'},
      {title: '3. Use the Transactional Outbox for async events', body: 'Commit business state and the event record together atomically, then publish asynchronously.'},
      {title: '4. Reconcile external gateways nightly', body: 'Compare your ledger against Stripe/bank settlement reports automatically so any drift is caught within hours.'},
    ],
    tradeoffs: [
      {option: 'Pessimistic Lock (`FOR UPDATE`)', bestFor: 'High-contention rows like hot concert tickets or wallets.', watchOut: 'Holds row locks; keep transactions tiny to avoid deadlocks.'},
      {option: 'Optimistic Lock (`version`)', bestFor: 'Low-contention edits like documents or settings.', watchOut: 'Callers must retry if a concurrent update wins.'},
      {option: 'Transactional Outbox', bestFor: 'Guaranteed event delivery after DB commits.', watchOut: 'Adds one small table and a background relay poller.'},
    ],
    pitfalls: [
      'Doing `const stock = await db.get(); if (stock > 0) await db.set(stock - 1)` — two concurrent buyers both read `1` and oversell!',
      'Calling an external payment API *inside* an open SQL transaction (holds DB locks while waiting 3 seconds on the network!).',
      'Updating balances in place without an append-only ledger table, making bugs impossible to audit.',
    ],
    quiz: {
      question: 'Why does the Transactional Outbox pattern store the outgoing event in a database table inside the same transaction as the order?',
      choices: [
        'Because databases are faster than message queues',
        'To guarantee atomic all-or-nothing persistence so you never save an order while crashing before publishing its event',
        'To replace HTTP with SQL',
      ],
      answer: 1,
      why: 'Writing to two separate systems (DB + Queue) without a shared transaction can fail in the middle. Committing both to the DB atomically and relaying from the outbox ensures events are never lost.',
    },
  },
  {
    id: 'backend-feeds-search',
    step: '11',
    tier: 'backend',
    tierLabel: 'Backend System Design',
    title: 'Feeds, Search & Fan-Out at Scale',
    shortTitle: 'Feeds & Search',
    subtitle: 'How social feeds, notifications, and instant search handle millions of posts and celebrity spikes.',
    readTime: '7 min',
    analogyTitle: 'Delivering newspapers vs checking a billboard',
    analogy: 'If a local writer has 200 readers, dropping a copy into each reader’s mailbox when they publish is fast (Fan-out-on-Write). If a global celebrity has 50 million followers, stuffing 50 million mailboxes takes minutes—so readers simply glance at the celebrity’s billboard when they open the app and merge it in (Hybrid Fan-out).',
    summary: 'Designing feeds and search teaches the most important backend mindset: pre-compute expensive work for the common case (regular users), compute on the fly for extreme outliers (celebrities), and use inverted indexes for sub-50 ms search.',
    concepts: [
      {name: 'Fan-Out-on-Write (Push Model)', plain: 'When Alice posts, background workers push that post ID into the Redis timeline list of every follower.', detail: 'Opening the home feed is an instant O(1) Redis read (~5 ms), but posting by someone with 10M followers causes massive write amplification.', number: 'Fast reads (~5 ms)'},
      {name: 'Fan-Out-on-Read (Pull Model)', plain: 'When Bob opens the app, fetch recent posts from everyone he follows and merge/sort them live.', detail: 'Zero work on publish, but slow if Bob follows 2,000 accounts.', number: 'Zero write fan-out'},
      {name: 'Hybrid Fan-Out (The Production Answer)', plain: 'Push normal users (<10K followers) to Redis timelines; merge celebrity posts at read time.', detail: 'Used by Twitter/X, Instagram, and TikTok to keep both posting and reading fast.', number: 'Best of both'},
      {name: 'Inverted Index (Full-Text Search)', plain: 'Maps every word (`"matcha"`) to the sorted list of document IDs containing it—just like a textbook’s back index.', detail: 'Use Postgres `tsvector` + `GIN` index up to tens of millions of rows; move to Elasticsearch/Meilisearch when you need typo tolerance, facets, and custom ranking.', number: 'Sub-30 ms search'},
    ],
    steps: [
      {title: '1. Start with a simple SQL query + index', body: 'Up to ~100K users, `WHERE author_id IN (...) ORDER BY created_at DESC LIMIT 20` with a composite index is fast and simple.'},
      {title: '2. Add Redis timeline caching when reads dominate', body: 'Store only post IDs (not full JSON) in per-user Redis sorted sets, then hydrate post bodies from a shared cache.'},
      {title: '3. Detect hot accounts (>10K followers) for Hybrid Fan-Out', body: 'Skip write fan-out for celebrities and merge their latest 10 posts on read.'},
      {title: '4. Sync search asynchronously via queue/outbox', body: 'Never block `POST /product` waiting on a search cluster; index documents in the background within ~1 second.'},
    ],
    tradeoffs: [
      {option: 'Fan-Out-on-Write', bestFor: 'Instant feed loads for users with typical follower counts.', watchOut: 'Hot-celebrity lag and storage for inactive users’ feeds.'},
      {option: 'Hybrid Fan-Out', bestFor: 'Social networks with both everyday users and mega-accounts.', watchOut: 'Two code paths to merge and rank at read time.'},
      {option: 'Postgres FTS vs Search Engine', bestFor: 'Postgres `GIN` for simple apps; Meilisearch/Elasticsearch for typo-tolerant commerce search.', watchOut: 'External search engines must be kept in sync with your primary DB.'},
    ],
    pitfalls: [
      'Storing full hydrated post JSON inside every follower’s feed—if the author edits a typo, you have to update 500,000 copies!',
      'Using `LIKE \'%matcha%\'` in SQL—leading wildcards cannot use a standard B-Tree index and trigger full table scans.',
      'Skipping cursor pagination on feeds, causing duplicate posts to appear as new items arrive at the top.',
    ],
    quiz: {
      question: 'Why do large social apps use Hybrid Fan-Out instead of pure Fan-Out-on-Write?',
      choices: [
        'Because Redis cannot store more than 100 items',
        'Pure Fan-Out-on-Write slows to a crawl when a celebrity with millions of followers posts, so merging celebrity posts at read time avoids massive write spikes',
        'Because Hybrid Fan-Out removes the need for a database',
      ],
      answer: 1,
      why: 'Pushing to 200 followers takes milliseconds; pushing to 20 million takes minutes. Hybrid Fan-Out pushes regular users and pulls celebrities on read.',
    },
  },
  {
    id: 'frontend-rendering',
    step: '12',
    tier: 'frontend',
    tierLabel: 'Frontend System Design',
    title: 'Browser Rendering, SSR & Core Web Vitals',
    shortTitle: 'Rendering & Vitals',
    subtitle: 'How browsers turn HTML, CSS, and JS into pixels—and how to hit instant loads with zero layout shift.',
    readTime: '7 min',
    analogyTitle: 'Serving a printed menu vs assembling a blank binder at the table',
    analogy: 'Client-Side Rendering (CSR) hands the customer an empty binder and a box of loose pages to assemble at the table before they can read anything. Server-Side Rendering (SSR) or Static Prerendering (SSG) hands them a finished printed menu the instant they sit down, then quietly attaches interactive bells afterward (Hydration).',
    summary: 'Frontend performance starts with how pixels reach the screen: pick the right rendering strategy (SSG, SSR, CSR, or Streaming), ship less JavaScript via code splitting, and protect the three Core Web Vitals: LCP, CLS, and INP.',
    concepts: [
      {name: 'Critical Rendering Path', plain: 'HTML → DOM, CSS → CSSOM, combine into Render Tree → Layout (geometry) → Paint (pixels) → Composite (GPU layers).', detail: 'Animating `transform` and `opacity` skips Layout & Paint and runs at 60/120 FPS on the GPU; animating `width` or `top` triggers costly reflows.', number: '16.6 ms = 60 FPS'},
      {name: 'CSR vs SSR vs SSG / ISR', plain: 'CSR builds HTML in the browser; SSR builds HTML per request on a server; SSG prebuilds HTML at deploy time (like CodeSketch!).', detail: 'Use SSG for docs/blogs/courses, SSR for personalized SEO pages, and CSR for private logged-in dashboards.', number: 'SSG = fastest TTFB'},
      {name: 'Core Web Vitals (LCP, CLS, INP)', plain: 'LCP = how fast the main content appears (<2.5s); CLS = how much the page jumps (<0.1); INP = how snappy clicks feel (<200ms).', detail: 'Always set `width` and `height` on images and reserve space for async widgets so CLS stays at 0.00.', number: 'LCP · CLS · INP'},
      {name: 'Code Splitting & Lazy Hydration', plain: 'Split heavy editors, charts, and modals into separate JS chunks downloaded only when the user visits that route.', detail: 'Less initial JavaScript means faster parsing on mid-range mobile phones and far snappier INP.', number: 'Keep initial JS small'},
    ],
    steps: [
      {title: '1. Choose rendering by page type', body: 'Prerender public marketing/content pages (SSG); stream dynamic feeds (SSR); lazy-load heavy interactive tools.'},
      {title: '2. Reserve every box before load', body: 'Set image dimensions, font fallbacks (`font-display: optional/swap`), and fixed skeleton heights so nothing shifts (CLS = 0).'},
      {title: '3. Split routes and heavy dependencies', body: 'Dynamic `import()` keeps CodeMirror, video players, and charting libraries out of your landing page bundle.'},
      {title: '4. Keep the main thread free', body: 'Break up long JS loops, offload heavy parsing to Web Workers, and animate only `transform`/`opacity`.'},
    ],
    tradeoffs: [
      {option: 'Static Prerendering (SSG)', bestFor: 'Courses, blogs, marketing, docs (instant CDN cache hits).', watchOut: 'Must rebuild or use ISR when content changes.'},
      {option: 'Server-Side Rendering (SSR)', bestFor: 'Dynamic e-commerce, user-specific SEO pages.', watchOut: 'Higher server cost and TTFB depends on backend speed.'},
      {option: 'Client-Side SPA (CSR)', bestFor: 'Rich logged-in tools (Figma, Linear, dashboards).', watchOut: 'Blank/spinner first paint until JS bundle downloads.'},
    ],
    pitfalls: [
      'Loading a 4 MB unoptimized hero PNG without `fetchpriority="high"` or modern WebP/AVIF compression.',
      'Injecting banners or async widgets above existing content after load, causing frustrating layout shifts (CLS).',
      'Shipping an entire icon library or date library in the root bundle instead of tree-shaking or code-splitting.',
    ],
    quiz: {
      question: 'Which CSS properties animate smoothly on the GPU without triggering expensive Layout or Paint recalculations?',
      choices: [
        '`width`, `height`, and `top`',
        '`transform` and `opacity`',
        '`margin`, `padding`, and `border-width`',
      ],
      answer: 1,
      why: '`transform` and `opacity` are handled directly by the browser compositor on the GPU, avoiding main-thread layout thrashing.',
    },
  },
  {
    id: 'frontend-state-cache',
    step: '13',
    tier: 'frontend',
    tierLabel: 'Frontend System Design',
    title: 'Client State, Caching & Optimistic UI',
    shortTitle: 'State & Optimistic UI',
    subtitle: 'Structure frontend state cleanly so UIs feel instant, never go out of sync, and recover gracefully from errors.',
    readTime: '6 min',
    analogyTitle: 'Checking off your own shopping list before the cashier prints the receipt',
    analogy: 'When you tap “Like” on a post, waiting 400 ms for a server round-trip feels sluggish. Optimistic UI lights up the heart in 0 ms—assuming success—while sending the request quietly in the background. If the network fails, it smoothly un-lights the heart and tells you why.',
    summary: 'Most messy frontend code mixes URL state, local UI state, and remote server data into one giant global store. Separate them clearly, normalize or cache server queries with stale-while-revalidate, cancel stale requests, and use optimistic updates for crisp UX.',
    concepts: [
      {name: 'The 4 Kinds of Frontend State', plain: 'URL state (filters/routes), Local UI state (modal open), Shared client state (theme/auth), and Server cache (fetched API data).', detail: 'Put search/filters in the URL so links are shareable, keep modals local, and manage API responses in a dedicated cache layer (TanStack Query / SWR).', number: '4 clean buckets'},
      {name: 'Stale-While-Revalidate (SWR)', plain: 'Show the cached data immediately (0 ms) while silently fetching fresh data in the background and updating if changed.', detail: 'Eliminates repetitive loading spinners when navigating back and forth between pages.', number: '0 ms repeat view'},
      {name: 'Optimistic Updates + Rollback', plain: 'Snapshot current state, update the UI immediately, send the mutation, and restore the snapshot if the server rejects it.', detail: 'Makes likes, checkboxes, and drag-and-drop feel native even on slow 3G mobile networks.', number: 'Instant feel'},
      {name: 'Race Conditions & AbortController', plain: 'If a user types “te” then “tea”, the slower “te” response might arrive AFTER “tea” and overwrite the newer results!', detail: 'Pass an `AbortController` signal to `fetch()` and abort the previous request whenever the input changes.', number: 'No stale overwrites'},
    ],
    steps: [
      {title: '1. Lift state only as high as needed', body: 'Keep state close to the component that owns it; avoid dumping transient form inputs into global stores.'},
      {title: '2. Treat server responses as a cache, not source of truth', body: 'Deduplicate in-flight requests by cache key (e.g. `["order", id]`) and refetch on window focus or mutation.'},
      {title: '3. Cancel superseded requests', body: 'Always guard async effects with `AbortController` so out-of-order responses never corrupt the screen.'},
      {title: '4. Add optimistic updates for high-frequency actions', body: 'Apply the update immediately, track pending state, and roll back cleanly with a clear toast on error.'},
    ],
    tradeoffs: [
      {option: 'Optimistic UI', bestFor: 'Likes, bookmarks, toggles, checklists, chat sends.', watchOut: 'Avoid for irreversible money transfers—show a clear pending state instead.'},
      {option: 'Normalized Cache (by ID)', bestFor: 'Complex collaborative apps where one entity appears in 5 views at once.', watchOut: 'More setup complexity than simple key-based query caching.'},
    ],
    pitfalls: [
      'Copying props or server data into `useState` and forgetting to keep it synchronized when the server updates.',
      'Not aborting stale search fetches, causing old search results to flash over what the user just typed.',
      'Re-rendering the entire page on every keystroke because a single giant React Context holds unrelated values.',
    ],
    quiz: {
      question: 'A user types quickly into a search box, firing Request A ("ca") and Request B ("cafe"). Request A is slow and finishes AFTER Request B. How do you prevent Request A from overwriting the newer results?',
      choices: [
        'Use `setTimeout` to delay every request by 5 seconds',
        'Cancel Request A with `AbortController` (or ignore responses from outdated request IDs) when Request B starts',
        'Store the search results in `localStorage`',
      ],
      answer: 1,
      why: 'Aborting in-flight requests with `AbortController` (or checking a request sequence token) guarantees an older slow response can never clobber a newer one.',
    },
  },
  {
    id: 'frontend-scale-realtime',
    step: '14',
    tier: 'frontend',
    tierLabel: 'Frontend System Design',
    title: 'Large Lists, Real-Time & Offline-First UIs',
    shortTitle: 'Scale, Real-Time & Offline',
    subtitle: 'Render 100,000 rows at 60 FPS, pick WebSockets vs SSE, and keep apps usable when Wi-Fi drops.',
    readTime: '7 min',
    analogyTitle: 'A theater spotlight on a 10,000-row seating chart',
    analogy: 'You do not need to light up all 10,000 seats when the camera only sees 15 rows at a time. List virtualization only mounts the ~15 DOM rows currently inside the viewport and recycles them as you scroll—keeping memory tiny and scrolling silky smooth.',
    summary: 'Scaling a frontend is about bounding DOM work, picking the lightest real-time transport that fits your needs, protecting input handlers with debounce/throttle, and storing drafts/queues in IndexedDB for resilient offline support.',
    concepts: [
      {name: 'Windowed List Virtualization', plain: 'Instead of rendering 50,000 DOM nodes, render only the ~15 visible rows plus a small overscan buffer positioned with `translateY`.', detail: 'Cuts DOM nodes by 99.9%, drops memory by 10x+, and keeps scrolling locked at 60/120 FPS.', number: '15 vs 50,000 DOM nodes'},
      {name: 'Polling vs SSE vs WebSockets', plain: 'Polling checks every N seconds; SSE (Server-Sent Events) streams server→browser over plain HTTP; WebSockets allow full two-way chat.', detail: 'Use SSE for AI streaming, live notifications, and stock tickers—it auto-reconnects over standard HTTP. Use WebSockets for multiplayer/chat.', number: 'Pick the simplest'},
      {name: 'Debounce vs Throttle', plain: 'Debounce waits until typing pauses for 250 ms (search box); Throttle runs at most once every 100 ms (scroll/resize).', detail: 'Prevents hammering your backend API or choking the main thread on rapid user events.', number: '250 ms / 100 ms'},
      {name: 'Offline-First & IndexedDB Sync', plain: 'Save edits locally in IndexedDB with a client-generated ID and an outbox queue; sync automatically when `navigator.onLine` returns.', detail: 'Powers local-first apps like Linear, Notion, and mobile field tools that never lose user work on trains or spotty connections.', number: 'Zero lost drafts'},
    ],
    steps: [
      {title: '1. Virtualize any list over ~200 complex rows', body: 'Use windowing so DOM count stays constant whether the dataset has 500 or 500,000 items.'},
      {title: '2. Choose the right live update transport', body: 'Start with SSE for one-way streams (AI tokens, live feeds); upgrade to WebSockets only when the client also streams high-frequency events.'},
      {title: '3. Build resilient reconnects', body: 'Always reconnect sockets with exponential backoff + jitter, and catch up missed events using a `lastEventId` cursor.'},
      {title: '4. Persist drafts locally', body: 'Write unsaved forms/notes to `localStorage` or IndexedDB so an accidental tab close or subway tunnel never wipes work.'},
    ],
    tradeoffs: [
      {option: 'Server-Sent Events (SSE)', bestFor: 'Live feeds, notifications, AI token streaming.', watchOut: 'One-way only (client sends updates via normal POST).'},
      {option: 'WebSockets', bestFor: 'Real-time chat, collaborative cursors, multiplayer games.', watchOut: 'Stateful connections require sticky load balancers and heartbeat pings.'},
      {option: 'Virtualization', bestFor: 'Large data grids, log viewers, chat histories.', watchOut: 'Slightly trickier with browser Ctrl+F find-in-page and dynamic row heights.'},
    ],
    pitfalls: [
      'Mounting 10,000 rows into the DOM at once and freezing the browser tab for 4 seconds.',
      'Opening a separate WebSocket connection in every React component instead of sharing one connection per app.',
      'Listening to `scroll` without throttling or `{passive: true}`, causing janky scrolling on mobile.',
    ],
    quiz: {
      question: 'You are building an AI chat interface that streams tokens from the server to the browser after each user prompt. Which real-time transport is the simplest, most standard fit?',
      choices: [
        'Short polling every 50 milliseconds',
        'Server-Sent Events (SSE) over standard HTTP',
        'Opening a raw TCP socket from JavaScript',
      ],
      answer: 1,
      why: 'Prompt submission is a normal HTTP POST, and streaming tokens back is one-way server→client. SSE runs over standard HTTP, works cleanly through proxies, and auto-reconnects.',
    },
  },
]

export function findArchTopic(id?: string): ArchTopic | undefined {
  return archTopics.find(t => t.id === id)
}
