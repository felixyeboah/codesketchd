export type ArchTier = 'foundations' | 'scale' | 'resilience' | 'blueprints'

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

export const archTiers: {id: ArchTier, label: string, note: string}[] = [
  {id: 'foundations', label: '01 · Foundations', note: 'Follow a single click from a browser to a database and see how systems grow.'},
  {id: 'scale', label: '02 · Data & Speed', note: 'Keep apps fast at millions of users with indexes, replicas, caches and queues.'},
  {id: 'resilience', label: '03 · Services & Safety', note: 'Split code cleanly and stay online when networks slow down or crash.'},
  {id: 'blueprints', label: '04 · Real-World Blueprints', note: 'See how every piece comes together in famous production architectures.'},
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
    tier: 'blueprints',
    tierLabel: 'Real-World Blueprints',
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
]

export function findArchTopic(id?: string): ArchTopic | undefined {
  return archTopics.find(t => t.id === id)
}
