import type {DbId, DbLesson} from './types'
import {sqlLessons} from './sqlCourse'
import {postgresLessons} from './postgresCourse'
import {sqliteLessons} from './sqliteCourse'
import {mongoLessons} from './mongoCourse'

export type DbCategory = 'relational' | 'non-relational'

export interface DbExample {
  title: string
  why: string
  code: string
}

export interface DbTopic {
  id: 'sql' | 'postgresql' | 'sqlite' | 'mongodb'
  step: string
  name: string
  category: DbCategory
  categoryLabel: string
  badge: string
  tagline: string
  description: string
  highlights: string[]
  readTime: string
  paper: string
  analogyTitle: string
  analogy: string
  summary: string
  concepts: {name: string, plain: string, detail: string, number?: string}[]
  examples: DbExample[]
  steps: {title: string, body: string}[]
  tradeoffs: {option: string, bestFor: string, watchOut: string}[]
  pitfalls: string[]
  quiz: {
    question: string
    choices: string[]
    answer: number
    why: string
  }
}

export const dbComparison = [
  {
    feature: 'Mental model',
    relational: 'Structured tables with rows, columns, and strict foreign-key links (like connected spreadsheets).',
    nonRelational: 'Flexible JSON-like documents, key-value pairs, wide columns, or graphs (like self-contained folders).',
  },
  {
    feature: 'Schema rules',
    relational: 'Schema-on-write: the database enforces column types, NOT NULL, and uniqueness before saving.',
    nonRelational: 'Schema-on-read (or optional validators): documents in one collection can evolve without table locks.',
  },
  {
    feature: 'Relationships',
    relational: 'Normalize once and combine on the fly with `JOIN` — zero duplicated customer names.',
    nonRelational: 'Embed related data inside one document so a single read returns everything with zero joins.',
  },
  {
    feature: 'Transactions (ACID)',
    relational: 'Rock-solid multi-row, multi-table ACID transactions built into the core.',
    nonRelational: 'Atomic single-document writes by default; multi-document transactions exist but cost more.',
  },
  {
    feature: 'Best fit',
    relational: 'Payments, orders, SaaS, inventories, users, analytics, and 90% of general web apps.',
    nonRelational: 'Catalogs with varying attributes, content/CMS, IoT telemetry, real-time profiles, rapid iteration.',
  },
]

export const dbTopics: DbTopic[] = [
  {
    id: 'sql',
    step: '01',
    name: 'SQL',
    category: 'relational',
    categoryLabel: 'Relational · Language',
    badge: 'Relational core',
    tagline: 'The universal language for tables, joins, aggregations, and ACID transactions.',
    description: 'Master tables, primary & foreign keys, normalization, INNER/LEFT JOINs, CTEs, window functions, and ACID transactions.',
    highlights: ['Tables & Foreign Keys', 'JOINs & Window Functions', 'ACID Transactions'],
    readTime: '8 min',
    paper: '#dceeff',
    analogyTitle: 'Connected ledger sheets with strict rules',
    analogy: 'Think of SQL as a tidy set of linked spreadsheets: one sheet lists Customers (`id`, `name`), another lists Orders (`id`, `customer_id`, `cents`). Instead of copying Alice’s email onto 500 receipts, every order points to Customer `#1`. When you need a full receipt, `JOIN` stitches the two sheets together cleanly in milliseconds.',
    summary: 'SQL (Structured Query Language) is declarative: you describe *what* rows you want, and the database’s query planner figures out *how* to fetch them fast using indexes. Learning SQL deeply pays off across PostgreSQL, SQLite, MySQL, DuckDB, and BigQuery.',
    concepts: [
      {name: 'Primary Keys & Foreign Keys', plain: 'A Primary Key uniquely identifies every row (`id`); a Foreign Key (`customer_id`) guarantees an order can never point to a nonexistent customer.', detail: 'Foreign keys enforce referential integrity inside the database itself, catching orphan-row bugs before bad data is ever saved.', number: 'Zero orphan rows'},
      {name: 'Normalization (1NF → 3NF)', plain: 'Store each fact in one canonical place so updating a drink’s price or a customer’s email updates it everywhere automatically.', detail: 'Avoid duplicating mutable data across tables; denormalize selectively only after measuring a real read bottleneck.', number: 'Single source of truth'},
      {name: 'Logical Query Execution Order', plain: 'Even though you write `SELECT` first, SQL executes `FROM` → `JOIN` → `WHERE` → `GROUP BY` → `HAVING` → `SELECT` → `ORDER BY` → `LIMIT`.', detail: 'Knowing this order immediately explains why `WHERE` filters raw rows while `HAVING` filters grouped totals, and why column aliases work in `ORDER BY` but not `WHERE`.', number: '7 exact stages'},
      {name: 'JOINs, CTEs & Window Functions', plain: '`INNER JOIN` keeps matching pairs; `LEFT JOIN` keeps every left row even with no match; Window functions (`ROW_NUMBER() OVER (...)`) rank rows without collapsing them.', detail: 'CTEs (`WITH recent AS (...)`) break complicated reports into readable named steps just like helper variables in code.', number: 'Zero N+1 loops'},
      {name: 'ACID Transactions', plain: '`BEGIN` ... `COMMIT` wraps multiple SQL statements into one indivisible unit—either every statement succeeds or `ROLLBACK` undoes all of them.', detail: 'Atomicity, Consistency, Isolation, and Durability guarantee that transferring $50 never deducts from Alice without crediting Bob.', number: 'All or nothing'},
    ],
    examples: [
      {
        title: 'Clean relational schema with constraints',
        why: 'Foreign keys and CHECK constraints protect data quality regardless of which service writes to the database.',
        code: `CREATE TABLE customers (
  id   INTEGER PRIMARY KEY,
  name TEXT NOT NULL
);

CREATE TABLE orders (
  id          INTEGER PRIMARY KEY,
  customer_id INTEGER NOT NULL REFERENCES customers(id),
  drink       TEXT NOT NULL,
  cents       INTEGER NOT NULL CHECK (cents > 0)
);`,
      },
      {
        title: 'LEFT JOIN + GROUP BY revenue per customer',
        why: 'LEFT JOIN keeps customers who have 0 orders yet, turning NULL totals into 0 with COALESCE.',
        code: `SELECT
  c.name,
  COUNT(o.id) AS order_count,
  COALESCE(SUM(o.cents), 0) AS total_cents
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
GROUP BY c.id, c.name
ORDER BY total_cents DESC;`,
      },
      {
        title: 'CTE + Window Function (top drink per customer)',
        why: 'Window functions compute rankings per group while preserving every individual row.',
        code: `WITH ranked AS (
  SELECT
    customer_id, drink, cents,
    ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY cents DESC) AS rn
  FROM orders
)
SELECT customer_id, drink, cents
FROM ranked
WHERE rn = 1;`,
      },
    ],
    steps: [
      {title: '1. Sketch entities and relationships first', body: 'Identify 1-to-many (Customer → Orders) and many-to-many (Orders ↔ Drinks via a join table `order_items`).'},
      {title: '2. Push invariants into constraints', body: 'Use `NOT NULL`, `UNIQUE`, `CHECK`, and `FOREIGN KEY` so corrupt data cannot sneak in.'},
      {title: '3. Filter early and fetch in one query', body: 'Replace loops of 50 individual `SELECT` calls (the N+1 bug) with one `JOIN` or `WHERE id IN (...)`.'},
      {title: '4. Wrap multi-step mutations in a transaction', body: 'Any time two rows must stay in sync (ledger debit + credit, order + inventory), wrap them in `BEGIN` / `COMMIT`.'},
    ],
    tradeoffs: [
      {option: 'Normalized tables + JOINs', bestFor: 'Clean updates, zero duplicate facts, strict integrity.', watchOut: 'Very deep 7-table joins on hot paths may need composite indexes or a cache.'},
      {option: 'CTEs + Window Functions', bestFor: 'Readable analytics, leaderboards, running totals inside the DB.', watchOut: 'Always index the `PARTITION BY` / `ORDER BY` columns on huge tables.'},
    ],
    pitfalls: [
      'Writing `WHERE note = NULL` instead of `WHERE note IS NULL` — in SQL, `NULL = NULL` evaluates to UNKNOWN (false)!',
      'The N+1 Query Problem: fetching 100 orders, then running 100 separate `SELECT * FROM customers WHERE id = ?` inside a loop.',
      'Running `UPDATE` or `DELETE` without testing the `WHERE` clause in a `SELECT` first (or inside a transaction).',
    ],
    quiz: {
      question: 'You want a list of ALL café customers, including brand-new customers who have not placed an order yet, along with their total spend. Which join should you use?',
      choices: [
        '`INNER JOIN` between `customers` and `orders`',
        '`LEFT JOIN` from `customers` to `orders` with `COALESCE(SUM(cents), 0)`',
        '`CROSS JOIN` between `customers` and `orders`',
      ],
      answer: 1,
      why: '`INNER JOIN` drops customers who have zero matching orders. `LEFT JOIN` keeps every row from `customers` and fills missing order columns with `NULL`, which `COALESCE` turns into `0`.',
    },
  },
  {
    id: 'postgresql',
    step: '02',
    name: 'PostgreSQL',
    category: 'relational',
    categoryLabel: 'Relational · Production Server',
    badge: 'Production default',
    tagline: 'The world’s most advanced open-source relational database — MVCC, JSONB, GIN indexes, and rock-solid reliability.',
    description: 'Deep dive into Postgres internals: MVCC snapshots, Write-Ahead Logging (WAL), B-Tree vs GIN indexes, JSONB, EXPLAIN ANALYZE, and pooling.',
    highlights: ['MVCC & WAL Recovery', 'B-Tree, GIN & JSONB', 'EXPLAIN ANALYZE & Pooling'],
    readTime: '8 min',
    paper: '#e3eaff',
    analogyTitle: 'A commercial bank vault where readers never block writers',
    analogy: 'In an old ledger book, if the accountant is writing a new entry, everyone else has to stand in line and wait. PostgreSQL uses MVCC (Multi-Version Concurrency Control): writers create a brand-new timestamped version of a row while readers smoothly read the consistent snapshot from a moment ago—nobody blocks anybody.',
    summary: 'PostgreSQL is the gold-standard production database for modern backends. It combines strict ACID SQL with semi-structured `JSONB`, rich index types (`B-Tree`, `GIN`, `GiST`, Partial), full-text search, geospatial (`PostGIS`), and vector embeddings (`pgvector`) in one rock-solid engine.',
    concepts: [
      {name: 'MVCC (Multi-Version Concurrency Control)', plain: 'Readers never block writers, and writers never block readers—each transaction sees a consistent point-in-time snapshot.', detail: 'When you `UPDATE` a row, Postgres writes a new row version and marks the old one expired; background `VACUUM` later reclaims dead tuples.', number: 'Zero read locks'},
      {name: 'WAL (Write-Ahead Log)', plain: 'Every change is appended sequentially to the WAL on disk *before* updating table pages—making crashes 100% recoverable.', detail: 'Postgres also streams those exact WAL records to Read Replicas for near-instant replication and point-in-time backups.', number: 'Crash-safe durability'},
      {name: 'B-Tree, GIN & Partial Indexes', plain: 'B-Tree handles `=`, `<`, `>`, `ORDER BY`; GIN indexes inside `JSONB`, arrays, and full-text search; Partial indexes only index rows matching a `WHERE` filter.', detail: 'A Partial Index like `CREATE INDEX ... WHERE status = \'open\'` can be 50x smaller and faster than indexing millions of archived rows.', number: '100x faster queries'},
      {name: 'JSONB (Best of Relational + Document)', plain: 'Store flexible metadata (like drink customizations or webhook payloads) in binary `JSONB` columns and index them with `GIN`.', detail: 'Lets you keep core orders/users strictly relational while giving product attributes document-style flexibility without running two databases.', number: 'Hybrid power'},
      {name: 'EXPLAIN ANALYZE & PgBouncer', plain: '`EXPLAIN ANALYZE` shows the exact query plan (`Seq Scan` vs `Index Scan`) and real millisecond cost; PgBouncer pools thousands of app connections into ~50 Postgres workers.', detail: 'Each native Postgres connection is an OS process (~5–10 MB RAM), so transaction pooling is essential for serverless or high-concurrency apps.', number: '5000 → 50 conns'},
    ],
    examples: [
      {
        title: 'Atomic Upsert (INSERT ... ON CONFLICT)',
        why: 'Avoids check-then-insert race conditions by handling duplicates atomically in a single statement.',
        code: `INSERT INTO daily_sales (day, drink, cups)
VALUES (CURRENT_DATE, 'matcha', 1)
ON CONFLICT (day, drink)
DO UPDATE SET cups = daily_sales.cups + EXCLUDED.cups
RETURNING *;`,
      },
      {
        title: 'Partial Index + JSONB GIN Index',
        why: 'Keep indexes tiny by indexing only active orders, and query JSONB options at index speed.',
        code: `-- Only index pending orders (tiny & ultra-fast!)
CREATE INDEX idx_orders_open
  ON orders (created_at)
  WHERE status = 'open';

-- Index nested JSONB metadata with GIN
CREATE INDEX idx_orders_opts_gin
  ON orders USING GIN (options);

SELECT * FROM orders WHERE options @> '{"milk": "oat"}';`,
      },
      {
        title: 'Inspecting real performance with EXPLAIN ANALYZE',
        why: 'Never guess why a query is slow—read whether Postgres chose Seq Scan or Index Scan.',
        code: `EXPLAIN (ANALYZE, BUFFERS)
SELECT id, drink, cents
FROM orders
WHERE customer_id = 42
ORDER BY created_at DESC
LIMIT 20;`,
      },
    ],
    steps: [
      {title: '1. Pick native Postgres types', body: 'Use `BIGINT` / `UUID`, `TIMESTAMPTZ` (always with timezone!), `NUMERIC` (or integer cents) for money, and `JSONB` (never plain `JSON`).'},
      {title: '2. Index foreign keys & common WHERE/ORDER BY pairs', body: 'Postgres does NOT auto-index foreign key columns—add composite indexes matching your real queries.'},
      {title: '3. Put a connection pooler in front', body: 'Use PgBouncer or Supabase/Neon pooled URLs so serverless spikes never hit `max_connections`.'},
      {title: '4. Read EXPLAIN ANALYZE on slow endpoints', body: 'Watch for `Seq Scan` on large tables and `rows removed by filter`—those scream for a better index.'},
    ],
    tradeoffs: [
      {option: 'PostgreSQL', bestFor: 'Almost every production web app, SaaS, fintech, e-commerce, and hybrid SQL+JSON workloads.', watchOut: 'Requires a running server, connection pooling at scale, and tuning autovacuum on huge write tables.'},
      {option: 'Postgres JSONB vs MongoDB', bestFor: 'Use Postgres JSONB when 80% of your data is relational and 20% has flexible attributes.', watchOut: 'Huge deeply nested document updates rewrite the full row version in Postgres MVCC.'},
    ],
    pitfalls: [
      'Opening a fresh Postgres connection per serverless function call and crashing with `FATAL: sorry, too many clients already`.',
      'Using `TIMESTAMP` instead of `TIMESTAMPTZ` and suffering painful timezone bugs across regions.',
      'Forgetting that `CREATE INDEX` locks writes unless you use `CREATE INDEX CONCURRENTLY` in production!',
    ],
    quiz: {
      question: 'Why should you use `CREATE INDEX CONCURRENTLY` when adding an index to a busy production PostgreSQL table?',
      choices: [
        'It makes the index take half as much disk space',
        'A plain `CREATE INDEX` blocks INSERT/UPDATE/DELETE writes while building, whereas `CONCURRENTLY` builds the index without locking out writes',
        'It automatically backs up the table to S3',
      ],
      answer: 1,
      why: 'Building a normal index on a multi-million-row table can lock writes for minutes and cause an outage. `CONCURRENTLY` builds it online while live traffic continues.',
    },
  },
  {
    id: 'sqlite',
    step: '03',
    name: 'SQLite',
    category: 'relational',
    categoryLabel: 'Relational · Embedded Engine',
    badge: 'Zero-latency file',
    tagline: 'The world’s most deployed database — a complete ACID SQL engine living right inside your app as a single file.',
    description: 'Understand in-process zero-network queries, single-file portability, WAL concurrency, STRICT tables, FTS5 search, and edge/local-first apps.',
    highlights: ['Single Portable .db File', '0.05 ms In-Process Reads', 'WAL Mode & FTS5'],
    readTime: '7 min',
    paper: '#d9f6ec',
    analogyTitle: 'A pocket ledger right on the counter instead of calling a bank across town',
    analogy: 'PostgreSQL is a separate building you phone across the network (1–15 ms per round-trip). SQLite is a crisp, durable ledger sitting right next to your hands inside your own app process: reading a page takes 0.05 milliseconds, there is zero server to install, and backing up your entire database is literally copying one `.db` file.',
    summary: 'SQLite is an embedded, serverless relational database built directly into your application binary. Because there is zero network latency, you can run dozens of tiny SQL queries in under 1 millisecond—making it unbeatable for mobile apps, desktop tools, CLIs, IoT, and single-node/edge web apps.',
    concepts: [
      {name: 'Serverless In-Process Architecture', plain: 'No background daemon, no TCP port, no connection pooler—your app calls SQLite C functions directly on a local file.', detail: 'Eliminates network serialization completely! That means the classic N+1 query overhead practically vanishes locally (100 queries can finish in ~3 ms).', number: '~0.05 ms / query'},
      {name: 'Single Cross-Platform `.db` File', plain: 'Every table, index, trigger, and view lives inside one atomic, portable file that works identically on macOS, Linux, Windows, iOS, and Android.', detail: 'Testing is a dream: open `:memory:` for instant, isolated unit tests in milliseconds.', number: '1 single file'},
      {name: 'WAL Mode (`PRAGMA journal_mode = WAL`)', plain: 'Default rollback journal locks readers during writes; WAL (Write-Ahead Log) lets unlimited readers run concurrently alongside one writer.', detail: 'Always enable `PRAGMA journal_mode = WAL`, `PRAGMA synchronous = NORMAL`, `PRAGMA foreign_keys = ON`, and `PRAGMA busy_timeout = 5000` in production!', number: 'Many readers + 1 writer'},
      {name: 'Type Affinity & `STRICT` Tables', plain: 'Historically SQLite allowed putting text into an `INTEGER` column; adding `STRICT` enforces real column types like Postgres.', detail: 'Combine `STRICT` with `PRAGMA foreign_keys = ON` (which is OFF by default for legacy reasons!) to get tight relational safety.', number: 'Add STRICT'},
      {name: 'FTS5 & Edge Replication (Litestream / Turso)', plain: 'SQLite ships with built-in full-text search (`FTS5`) and JSON functions; tools like Litestream stream WAL frames continuously to S3/R2.', detail: 'Lets small-to-medium web apps run blazing fast on one VPS with near-zero cost and instant S3 disaster recovery.', number: 'Built-in search'},
    ],
    examples: [
      {
        title: 'Essential production PRAGMAs on startup',
        why: 'Unlock concurrent WAL reads, enforce foreign keys, and prevent transient SQLITE_BUSY errors.',
        code: `PRAGMA journal_mode = WAL;
PRAGMA synchronous = NORMAL;
PRAGMA foreign_keys = ON;
PRAGMA busy_timeout = 5000;
PRAGMA cache_size = -64000; -- 64 MB page cache`,
      },
      {
        title: 'STRICT table + built-in FTS5 full-text search',
        why: 'STRICT rejects wrong column types, while FTS5 gives you instant ranked keyword search with zero extra services.',
        code: `CREATE TABLE menu (
  id    INTEGER PRIMARY KEY,
  name  TEXT NOT NULL,
  cents INTEGER NOT NULL
) STRICT;

CREATE VIRTUAL TABLE menu_search
  USING fts5(name, content='menu', content_rowid='id');

SELECT name FROM menu_search WHERE menu_search MATCH 'oat OR matcha';`,
      },
      {
        title: 'Batch writes in one transaction (1000x faster!)',
        why: 'Each individual auto-committed INSERT syncs disk (~10 ms); grouping 10,000 inserts in BEGIN/COMMIT runs in ~20 ms total.',
        code: `BEGIN IMMEDIATE;
INSERT INTO menu (name, cents) VALUES ('Espresso', 250);
INSERT INTO menu (name, cents) VALUES ('Matcha', 400);
INSERT INTO menu (name, cents) VALUES ('Chai', 350);
COMMIT;`,
      },
    ],
    steps: [
      {title: '1. Configure WAL & foreign_keys on every connection', body: 'SQLite disables foreign-key checks by default—turn them ON immediately when opening the DB.'},
      {title: '2. Use STRICT tables', body: 'Prevent subtle type bugs where `"250"` sneaks into an integer price column.'},
      {title: '3. Group bulk writes in transactions', body: 'Use `BEGIN IMMEDIATE` for write transactions so contention resolves cleanly via `busy_timeout`.'},
      {title: '4. Know when to stay vs upgrade to Postgres', body: 'Stay on SQLite for mobile, desktop, CLI, and single-node/read-heavy web apps; move to Postgres when multiple app servers need heavy concurrent writes.'},
    ],
    tradeoffs: [
      {option: 'SQLite (WAL Mode)', bestFor: 'Mobile/desktop apps, local-first tools, CLI apps, read-heavy single-server web apps, edge replicas.', watchOut: 'Single writer at a time; cannot natively share a `.db` file across multiple stateless containers without a replication layer.'},
      {option: 'SQLite vs PostgreSQL', bestFor: 'SQLite wins on simplicity, zero ops, and microsecond read latency; Postgres wins on multi-node writes, rich types, and huge teams.', watchOut: 'Never put an SQLite file on an ephemeral container disk (like Vercel/Fly without a persistent volume) or deploys will wipe your data.'},
    ],
    pitfalls: [
      'Forgetting `PRAGMA foreign_keys = ON;` and silently inserting broken foreign-key IDs.',
      'Skipping WAL mode and `busy_timeout`, causing `SQLITE_BUSY: database is locked` under mild concurrency.',
      'Running 5,000 `INSERT` statements outside a transaction (takes 40 seconds instead of 15 milliseconds!).',
    ],
    quiz: {
      question: 'Why does enabling `PRAGMA journal_mode = WAL;` dramatically improve concurrency in SQLite?',
      choices: [
        'It splits SQLite across 10 cloud servers automatically',
        'It allows concurrent readers to read snapshots without blocking while a write transaction is in progress',
        'It turns SQLite into a NoSQL document store',
      ],
      answer: 1,
      why: 'In WAL (Write-Ahead Logging) mode, writes append to a separate `-wal` file so readers continue reading consistent pages without waiting for the writer to finish.',
    },
  },
  {
    id: 'mongodb',
    step: '04',
    name: 'MongoDB',
    category: 'non-relational',
    categoryLabel: 'Non-Relational · Document Store',
    badge: 'Flexible BSON docs',
    tagline: 'Store rich, nested JSON-like documents together so one fast read returns the whole object—no joins required.',
    description: 'Master BSON documents, Embedding vs Referencing, Aggregation Pipelines, Compound & Multikey indexes, Replica Sets, and Sharding.',
    highlights: ['BSON Documents', 'Embed vs Reference', 'Aggregation & Sharding'],
    readTime: '8 min',
    paper: '#ffe7d9',
    analogyTitle: 'Self-contained manila folders instead of cross-referenced spreadsheets',
    analogy: 'Instead of splitting one café order across `orders`, `order_items`, and `drink_modifiers` tables, MongoDB puts the entire order—customer info, line items, milk choices, and tip—into one self-contained folder (a BSON Document). Opening one folder gives you the complete receipt in a single disk read.',
    summary: 'MongoDB is the leading non-relational document database. It stores data as binary JSON (`BSON`) documents grouped into collections. Its golden modeling rule is simple: **data that is accessed together should be stored together**—giving you ultra-fast single-document reads and effortless horizontal sharding.',
    concepts: [
      {name: 'Collections & BSON Documents', plain: 'A Collection is like a folder; each Document is a rich JSON-like object stored in binary BSON (supporting `ObjectId`, `Date`, `Decimal128`, nested arrays).', detail: 'Documents in the same collection do not need identical fields, making polymorphic catalogs (books vs shoes vs drinks) natural without sparse NULL columns.', number: 'Max 16 MB / doc'},
      {name: 'Embedding vs Referencing (The #1 Rule)', plain: 'Embed 1-to-few data read together (order items, shipping address); Reference 1-to-many or unbounded data (a user’s 50,000 audit logs).', detail: 'Embedding gives atomic single-doc writes and zero joins; referencing keeps documents small and avoids duplicating frequently updated shared data.', number: 'Design around reads'},
      {name: 'Aggregation Pipeline', plain: 'Chain clear transformation stages—`$match` → `$unwind` → `$group` → `$sort` → `$project`—like Unix pipes inside the database.', detail: 'Put `$match` and `$sort` first so MongoDB uses your indexes before transforming millions of documents in memory.', number: 'Stage-by-stage pipes'},
      {name: 'Compound & Multikey Indexes (ESR Rule)', plain: 'Multikey indexes index elements *inside* arrays automatically! For compound indexes, follow the ESR rule: **E**quality fields first, **S**ort fields second, **R**ange fields last.', detail: 'Just like SQL, an unindexed `find()` performs a slow `COLLSCAN` across the whole collection.', number: 'ESR index rule'},
      {name: 'Replica Sets & Horizontal Sharding', plain: 'A 3-node Replica Set gives automatic Primary failover in seconds; Sharding partitions huge collections across multiple machines by a Shard Key.', detail: 'Built-in horizontal sharding is a major reason teams pick MongoDB for multi-terabyte event, IoT, or global catalog workloads.', number: 'Built-in sharding'},
    ],
    examples: [
      {
        title: 'Embedded Order Document (zero joins on read!)',
        why: 'Line items and drink options belong to one receipt and are always read together, so embedding them makes reading 1 lookup.',
        code: `{
  "_id": ObjectId("675f9a1c8e2b4a001c9d1101"),
  "customerId": "cust_42",
  "status": "paid",
  "items": [
    { "drink": "Matcha", "cups": 2, "milk": "oat", "cents": 400 },
    { "drink": "Bun",    "cups": 1, "warm": true,  "cents": 250 }
  ],
  "totalCents": 1050,
  "createdAt": ISODate("2026-12-16T09:15:00Z")
}`,
      },
      {
        title: 'Aggregation Pipeline: top-selling drinks',
        why: '$match filters early using an index, $unwind expands the items array, and $group sums revenue per drink.',
        code: `db.orders.aggregate([
  { $match: { status: "paid" } },
  { $unwind: "$items" },
  { $group: {
      _id: "$items.drink",
      cupsSold: { $sum: "$items.cups" },
      revenue:  { $sum: { $multiply: ["$items.cups", "$items.cents"] } }
  }},
  { $sort: { revenue: -1 } },
  { $limit: 5 }
])`,
      },
      {
        title: 'Compound ESR Index + Schema Validation',
        why: 'Equality (status) -> Sort (createdAt) -> Range (totalCents) lets MongoDB satisfy filter and sort in one index walk.',
        code: `db.orders.createIndex({
  status: 1,       // Equality
  createdAt: -1,   // Sort
  totalCents: 1    // Range
})`,
      },
    ],
    steps: [
      {title: '1. List your app’s screens and queries first', body: 'Unlike SQL (model entities first), in MongoDB you design document shapes around your top read/write access patterns.'},
      {title: '2. Embed bounded sub-objects; reference unbounded lists', body: 'Embed 5 order items or 3 addresses; NEVER embed an unbounded array of comments or logs that grows forever.'},
      {title: '3. Add ESR compound indexes & check `.explain("executionStats")`', body: 'Confirm queries hit `IXSCAN` instead of `COLLSCAN`.'},
      {title: '4. Add JSON Schema validation for critical fields', body: 'Flexible schema does not mean messy schema—validate required fields like `totalCents` and `status` at the collection level.'},
    ],
    tradeoffs: [
      {option: 'MongoDB (Document Store)', bestFor: 'Product catalogs with varying fields, CMS/articles, user profiles, real-time telemetry, horizontally sharded workloads.', watchOut: 'Complex many-to-many reporting or heavy multi-collection joins (`$lookup`) are cleaner and faster in PostgreSQL.'},
      {option: 'Embedding vs Referencing', bestFor: 'Embed for 1-to-few data read together; Reference for shared entities updated often (like a product’s live price).', watchOut: 'Unbounded embedded arrays hit the 16 MB document limit and slow down writes.'},
    ],
    pitfalls: [
      'Modeling MongoDB like normalized SQL tables and sprinkling `$lookup` joins everywhere—losing the main benefit of document storage.',
      'Pushing every user click or chat message into an array on the User document until it explodes past 16 MB.',
      'Skipping indexes and letting `COLLSCAN` quietly scan 2 million documents on every API request.',
    ],
    quiz: {
      question: 'You are modeling a blog post in MongoDB. A viral post could receive 500,000 comments. Should you embed all comments inside the Post document or store them in a separate `comments` collection referencing `postId`?',
      choices: [
        'Embed all 500,000 comments inside the Post document so it loads in one read',
        'Store comments in a separate `comments` collection referencing `postId` (optionally embedding only the latest 3 preview comments)',
        'Put the comments into the User document instead',
      ],
      answer: 1,
      why: 'Unbounded arrays (like comments on a viral post) can exceed MongoDB’s 16 MB document limit and cause huge rewrites. Reference unbounded lists—and optionally use the Subset Pattern to embed just the top 3 previews.',
    },
  },
]

export const dbLessons: Record<DbId, DbLesson[]> = {
  sql: sqlLessons,
  postgresql: postgresLessons,
  sqlite: sqliteLessons,
  mongodb: mongoLessons,
}

export function findDbTopic(id?: string): DbTopic | undefined {
  return dbTopics.find(t => t.id === id)
}

export function findDbLesson(dbId: DbId, lessonParam?: string): DbLesson | undefined {
  if (!lessonParam) return undefined
  return dbLessons[dbId].find(l => l.id === lessonParam || l.slug === lessonParam)
}
