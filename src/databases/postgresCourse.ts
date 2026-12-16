import type { DbLesson } from './types'

export const postgresLessons: DbLesson[] = [
  {
    id: '2.1',
    slug: 'types-and-modeling',
    title: 'Postgres Types, TIMESTAMPTZ, Arrays & Upserts',
    subtitle: 'Pick exact data types so Postgres prevents bugs at write time, avoids silent rounding drift, and executes race-free atomic upserts.',
    readTime: '12 min',
    analogyTitle: 'A precision warehouse with labeled bins and an atomic receiving dock',
    analogy: 'Think of PostgreSQL column types as custom-molded bins on a warehouse shelf. Putting money in a floating-point bin (`DOUBLE PRECISION`) is like weighing coins on a bathroom scale — tiny rounding errors leak into every total. Storing timestamps without time zones (`TIMESTAMP`) is like writing "3:00 PM" on a shipping label without saying whether it is Tokyo or New York. And `INSERT ... ON CONFLICT DO UPDATE` is an atomic receiving dock: if the package ID is already on the shelf, update its count in one locked motion instead of two clerks checking the shelf at the same time and double-counting.',
    concepts: [
      {
        name: 'BIGINT Identity vs UUIDv7 Primary Keys',
        plain: 'Use `BIGINT GENERATED ALWAYS AS IDENTITY` for compact 8-byte sequential keys, or time-ordered `UUIDv7` when services must generate globally unique IDs before hitting the database.',
        detail: 'Random `UUIDv4` keys scatter inserts across every leaf page of a B-Tree index, causing constant page splits, random disk I/O, and 2–3x index bloat. `BIGINT` identity keys and monotonic `UUIDv7` keys append cleanly to the right edge of the B-Tree, keeping the hot working set inside `shared_buffers`.',
        badge: '8 bytes vs 16 bytes',
      },
      {
        name: 'TIMESTAMPTZ & Exact NUMERIC(p, s)',
        plain: 'Always use `TIMESTAMPTZ` for instants in time and `NUMERIC(10, 2)` (or integer minor units like cents) for money — never `TIMESTAMP` or `FLOAT`/`DOUBLE PRECISION`.',
        detail: 'Despite its name, `TIMESTAMPTZ` does not store a timezone offset on disk; it stores UTC microseconds since 2000-01-01 and converts on input/output using the session `TimeZone`. `NUMERIC` performs exact base-10 arithmetic, eliminating classic IEEE-754 surprises like `0.1 + 0.2 = 0.30000000000000004`.',
        badge: 'Zero DST or penny bugs',
      },
      {
        name: 'Native TEXT[] Arrays & Generated Columns',
        plain: 'Postgres natively stores typed arrays (`TEXT[]`, `INT[]`) with containment operators (`@>`, `&&`) and computes derived columns automatically with `GENERATED ALWAYS AS (...) STORED`.',
        detail: 'For small, bounded multi-valued attributes like tags or feature flags, `TEXT[]` avoids an extra join table and can be indexed directly with GIN. Stored generated columns materialize deterministic expressions (like `subtotal_cents + tax_cents` or normalized lowercase emails) on write so they can be indexed and constrained with `UNIQUE`.',
        badge: 'First-class collections',
      },
      {
        name: 'Atomic Upserts with ON CONFLICT ... RETURNING',
        plain: '`INSERT ... ON CONFLICT (key) DO UPDATE SET ... RETURNING *` inserts a new row or updates the existing row in one atomic round-trip, returning the final persisted state.',
        detail: 'The naive app pattern (`SELECT` then `INSERT` or `UPDATE`) breaks under concurrency with `23505 unique_violation` errors or lost updates. Postgres resolves conflicts against a `UNIQUE` index or `PRIMARY KEY`, exposes the proposed row via the `EXCLUDED` pseudo-table, and returns server-generated columns immediately.',
        badge: 'Race-free writes',
      },
    ],
    examples: [
      {
        title: 'Production-grade schema with Identity/UUIDv7, TIMESTAMPTZ, NUMERIC & Generated Column',
        goal: 'Model an invoice line item table with exact currency math, UTC timestamps, native tags, and an automatically computed line total.',
        code: `CREATE TABLE invoice_items (
  id             BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  external_id    UUID NOT NULL UNIQUE, -- Generated as UUIDv7 in app or pg_uuidv7
  sku            TEXT NOT NULL,
  quantity       INTEGER NOT NULL CHECK (quantity > 0),
  unit_price     NUMERIC(10, 2) NOT NULL CHECK (unit_price >= 0),
  line_total     NUMERIC(12, 2) GENERATED ALWAYS AS (quantity * unit_price) STORED,
  tags           TEXT[] NOT NULL DEFAULT '{}',
  created_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);

INSERT INTO invoice_items (external_id, sku, quantity, unit_price, tags)
VALUES
  ('0193a2b0-7c10-7a40-9e12-11aa22bb3301', 'PRO-SEAT', 3, 29.99, ARRAY['saas', 'recurring']),
  ('0193a2b0-7c11-7b82-8f01-11aa22bb3302', 'ONBOARD-HR', 2, 149.50, ARRAY['services', 'one-time'])
RETURNING id, sku, line_total, tags, created_at AT TIME ZONE 'UTC' AS created_utc;`,
        outputTable: {
          title: 'Inserted invoice_items returned via RETURNING',
          columns: ['id', 'sku', 'line_total', 'tags', 'created_utc'],
          rows: [
            ['1', 'PRO-SEAT', '89.97', '{saas,recurring}', '2026-03-14 15:20:04.112'],
            ['2', 'ONBOARD-HR', '299.00', '{services,one-time}', '2026-03-14 15:20:04.112'],
          ],
        },
        walkthrough: [
          '`BIGINT GENERATED ALWAYS AS IDENTITY` follows the SQL standard and prevents accidental manual ID overrides unless `OVERRIDING SYSTEM VALUE` is specified.',
          '`line_total` is computed by Postgres on every `INSERT` and `UPDATE` using exact `NUMERIC` arithmetic, so application bugs can never write a mismatched total.',
          '`created_at` stores an unambiguous UTC instant; converting with `AT TIME ZONE` only happens at presentation time.',
        ],
      },
      {
        title: 'Querying and unnesting native TEXT[] arrays',
        goal: 'Filter rows containing all required tags using the `@>` array containment operator and aggregate tag counts cleanly.',
        code: `-- 1. Find items tagged with BOTH 'saas' AND 'recurring'
SELECT sku, line_total, tags
FROM invoice_items
WHERE tags @> ARRAY['saas', 'recurring'];

-- 2. Explode arrays into rows to count tag usage across the table
SELECT
  tag,
  COUNT(*) AS item_count,
  SUM(line_total) AS tagged_revenue
FROM invoice_items,
     LATERAL unnest(tags) AS tag
GROUP BY tag
ORDER BY tagged_revenue DESC;`,
        outputTable: {
          title: 'Aggregated revenue by tag via unnest()',
          columns: ['tag', 'item_count', 'tagged_revenue'],
          rows: [
            ['services', '1', '299.00'],
            ['one-time', '1', '299.00'],
            ['saas', '1', '89.97'],
            ['recurring', '1', '89.97'],
          ],
        },
        walkthrough: [
          '`@>` ("contains") checks that every element on the right exists in the left array and can leverage a GIN index on `tags`.',
          'Avoid storing comma-separated strings like `\'saas,recurring\'` — `LIKE \'%saas%\'` breaks on partial matches and cannot use normal indexes.',
          '`LATERAL unnest(tags)` expands each row’s array into individual rows so standard `GROUP BY` and `SUM` work seamlessly.',
        ],
      },
      {
        title: 'Idempotent webhook & metrics ingestion with ON CONFLICT DO UPDATE',
        goal: 'Upsert daily API usage counters safely under concurrent workers and return the updated row in a single query.',
        code: `CREATE TABLE daily_api_usage (
  org_id       BIGINT NOT NULL,
  usage_date   DATE NOT NULL,
  requests     BIGINT NOT NULL DEFAULT 0,
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, usage_date)
);

INSERT INTO daily_api_usage (org_id, usage_date, requests)
VALUES
  (42, '2026-03-14', 120),
  (42, '2026-03-14', 35)  -- Pretend second batch arrives concurrently
ON CONFLICT (org_id, usage_date)
DO UPDATE SET
  requests   = daily_api_usage.requests + EXCLUDED.requests,
  updated_at = now()
RETURNING org_id, usage_date, requests, updated_at;`,
        inputTable: {
          title: 'Existing daily_api_usage row before batch',
          columns: ['org_id', 'usage_date', 'requests', 'updated_at'],
          rows: [
            ['42', '2026-03-14', '845', '2026-03-14 14:58:10+00'],
          ],
        },
        outputTable: {
          title: 'Returned row after atomic increment (single-row batch of 120)',
          columns: ['org_id', 'usage_date', 'requests', 'updated_at'],
          rows: [
            ['42', '2026-03-14', '965', '2026-03-14 15:02:19+00'],
          ],
        },
        walkthrough: [
          'Postgres checks the composite `PRIMARY KEY (org_id, usage_date)` atomically; if row `(42, 2026-03-14)` exists, it locks that tuple and runs the `DO UPDATE` branch.',
          '`EXCLUDED.requests` refers to the incoming value (`120`), while `daily_api_usage.requests` refers to the currently stored value (`845`).',
          'Note: a single `INSERT` statement cannot affect the same conflict key twice in one `VALUES` list — deduplicate or pre-aggregate duplicate keys within the same batch first.',
        ],
      },
    ],
    caseStudy: {
      title: 'Eliminating random UUIDv4 index thrashing and $412/month billing drift at a SaaS fintech',
      scenario: 'A B2B invoicing platform stored ledger entries with `UUIDv4` primary keys, `DOUBLE PRECISION` prices, and naive `TIMESTAMP` columns. At 90 million rows, write latency spiked every 15 minutes during checkpoints and monthly reconciliation showed recurring penny discrepancies.',
      metricsBefore: 'p99 INSERT latency: 185 ms · PK index size: 6.4 GB · Shared buffer cache hit ratio: 71% · Monthly reconciliation drift: $412.18',
      metricsAfter: 'p99 INSERT latency: 4.2 ms · PK index size: 2.9 GB · Shared buffer cache hit ratio: 99.4% · Monthly reconciliation drift: $0.00',
      rootCause: 'Random `UUIDv4` values forced every insert to dirty a random B-Tree leaf page across 6.4 GB of index pages, saturating disk IOPS and WAL full-page writes. Meanwhile, IEEE-754 `DOUBLE PRECISION` accumulated binary rounding errors across thousands of tax calculations, and `TIMESTAMP` broke during Daylight Saving Time transitions.',
      solutionSteps: [
        'Migrated new ledger partitions to `BIGINT GENERATED ALWAYS AS IDENTITY` internal keys with a separate `UUIDv7` external API identifier.',
        'Replaced `DOUBLE PRECISION` columns with `NUMERIC(12, 2)` and added a `STORED` generated column for `gross_amount`.',
        'Converted all naive `TIMESTAMP` columns to `TIMESTAMPTZ` using explicit `AT TIME ZONE \'UTC\'` casts.',
        'Replaced application-side read-then-write webhook handlers with atomic `INSERT ... ON CONFLICT (idempotency_key) DO NOTHING RETURNING id`.',
      ],
      solutionCode: `CREATE TABLE ledger_entries_v2 (
  id              BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  public_id       UUID NOT NULL UNIQUE, -- UUIDv7 time-ordered
  idempotency_key TEXT NOT NULL UNIQUE,
  net_amount      NUMERIC(12, 2) NOT NULL,
  tax_amount      NUMERIC(12, 2) NOT NULL,
  gross_amount    NUMERIC(12, 2) GENERATED ALWAYS AS (net_amount + tax_amount) STORED,
  recorded_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Idempotent ingestion from payment webhooks
INSERT INTO ledger_entries_v2 (public_id, idempotency_key, net_amount, tax_amount)
VALUES ($1, $2, $3, $4)
ON CONFLICT (idempotency_key) DO NOTHING
RETURNING id, public_id, gross_amount, recorded_at;`,
    },
    bugHunt: {
      title: 'The disappearing hour: naive TIMESTAMP + floating-point totals',
      prompt: 'A booking service runs in `America/New_York` on one worker and `UTC` on another. Customers complain about 4-hour shifted reminders and totals showing `$19.990000000000002`. Spot both schema bugs.',
      brokenCode: `CREATE TABLE bookings (
  id         SERIAL PRIMARY KEY,
  starts_at  TIMESTAMP NOT NULL,
  price      DOUBLE PRECISION NOT NULL,
  tax        DOUBLE PRECISION NOT NULL
);

INSERT INTO bookings (starts_at, price, tax)
VALUES ('2026-03-08 02:30:00', 19.99, 1.60);`,
      hint: 'Check what happens when two servers with different session time zones read `TIMESTAMP`, and how binary floats represent `19.99`.',
      whyBroken: '`TIMESTAMP` (without time zone) discards timezone context, so a value inserted by a New York worker is misread by 4 or 5 hours by a UTC worker — and `2026-03-08 02:30:00` does not even exist in US Eastern DST spring-forward! Worse, `DOUBLE PRECISION` stores binary approximations of base-10 decimals, causing rounding drift in sums and equality checks. `SERIAL` also caps out at 2.1B rows (32-bit `INT`).',
      fixedCode: `CREATE TABLE bookings (
  id         BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  starts_at  TIMESTAMPTZ NOT NULL,
  price      NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
  tax        NUMERIC(10, 2) NOT NULL CHECK (tax >= 0),
  total      NUMERIC(10, 2) GENERATED ALWAYS AS (price + tax) STORED
);

INSERT INTO bookings (starts_at, price, tax)
VALUES ('2026-03-08 07:30:00+00', 19.99, 1.60)
RETURNING id, starts_at, total;`,
      takeaway: 'Default to `BIGINT GENERATED ALWAYS AS IDENTITY`, `TIMESTAMPTZ`, and `NUMERIC(p, s)` for every transactional Postgres table.',
    },
    practice: {
      prompt: 'Write an atomic PostgreSQL upsert into `feature_flags (flag_key TEXT PRIMARY KEY, enabled BOOLEAN, tags TEXT[], updated_at TIMESTAMPTZ)` that inserts or updates `\'dark_mode\'`, merges the new `enabled` status and `tags`, refreshes `updated_at = now()`, and returns the resulting row.',
      starterCode: `INSERT INTO feature_flags (flag_key, enabled, tags)
VALUES ('dark_mode', true, ARRAY['ui', 'beta'])
-- Add atomic upsert + RETURNING here
;`,
      expectedKeywords: ['ON CONFLICT', 'DO UPDATE', 'EXCLUDED', 'RETURNING'],
      sampleOutput: ` flag_key  | enabled |   tags    |          updated_at
-----------+---------+-----------+-------------------------------
 dark_mode | t       | {ui,beta} | 2026-03-14 15:42:11.804112+00
(1 row)`,
      hint: 'Target `(flag_key)` with `ON CONFLICT`, read the proposed values from `EXCLUDED.enabled` and `EXCLUDED.tags`, and finish with `RETURNING *`.',
      solutionCode: `INSERT INTO feature_flags (flag_key, enabled, tags)
VALUES ('dark_mode', true, ARRAY['ui', 'beta'])
ON CONFLICT (flag_key)
DO UPDATE SET
  enabled    = EXCLUDED.enabled,
  tags       = EXCLUDED.tags,
  updated_at = now()
RETURNING *;`,
      explanation: '`ON CONFLICT (flag_key) DO UPDATE` executes atomically against the primary key index, referencing incoming row values via `EXCLUDED` and returning the updated tuple in one network round-trip.',
    },
    quizzes: [
      {
        question: 'Why do high-write PostgreSQL tables often degrade when using random UUIDv4 as a PRIMARY KEY compared to BIGINT identity or UUIDv7?',
        choices: [
          'PostgreSQL cannot create B-Tree indexes on the UUID data type.',
          'Random UUIDv4 values scatter inserts across the entire B-Tree, causing frequent page splits, random I/O, and poor buffer cache locality.',
          'UUIDv4 values are stored as variable-length TEXT strings that require TOAST compression.',
        ],
        answer: 1,
        why: 'UUID is a fixed 16-byte binary type and supports B-Tree indexes, but random UUIDv4 breaks locality: every insert hits a random leaf page, dirtying far more pages and ballooning WAL full-page writes. Sequential BIGINT or time-ordered UUIDv7 appends cleanly to the rightmost leaf pages.',
      },
      {
        question: 'What does PostgreSQL actually store on disk for a TIMESTAMPTZ column?',
        choices: [
          'A UTC microsecond timestamp, converted to the session TimeZone on display.',
          'The local wall-clock timestamp plus a 2-byte IANA timezone name string.',
          'An ISO-8601 string with the client’s original offset preserved verbatim.',
        ],
        answer: 0,
        why: 'TIMESTAMPTZ occupies 8 bytes storing microseconds since 2000-01-01 00:00:00 UTC. It never stores the original timezone string; Postgres converts input strings to UTC on write and formats them according to the reader’s session TimeZone on read.',
      },
    ],
  },
  {
    id: '2.2',
    slug: 'mvcc-and-vacuum',
    title: 'MVCC, WAL & Vacuum Under the Hood',
    subtitle: 'Understand how PostgreSQL lets readers never block writers using versioned tuples, why dead rows accumulate, and how WAL guarantees crash survival.',
    readTime: '13 min',
    analogyTitle: 'An append-only courthouse ledger with an overnight archivist',
    analogy: 'Imagine a courthouse property ledger where clerks are forbidden to erase ink. When Alice sells a house to Bob, the clerk writes a brand-new line ("Owner: Bob, valid from Ticket #501") and stamps an expiration number ("superseded at Ticket #501") on the old line. Anyone reading the book with Ticket #500 still sees Alice cleanly without waiting for the clerk to finish! Every night, an archivist (`AUTOVACUUM`) sweeps through expired lines that no active ticket can see anymore and frees those blank margins for future entries. Meanwhile, before touching the big ledger book, every clerk jots the change in a fast sequential pocket diary (`WAL`) so if the power cuts out mid-page, the courthouse recovers every committed sale on reboot.',
    concepts: [
      {
        name: 'MVCC Snapshots (Readers Never Block Writers)',
        plain: 'Multi-Version Concurrency Control (MVCC) keeps multiple versions of a row simultaneously so `SELECT` queries read a consistent point-in-time snapshot without taking read locks against writers.',
        detail: 'Every transaction gets a monotonic 32-bit Transaction ID (`xid`) on its first write and a visibility snapshot listing active `xid`s. Under default `READ COMMITTED`, each statement takes a fresh snapshot; under `REPEATABLE READ`, the entire transaction shares one snapshot.',
        badge: 'Zero reader locks',
      },
      {
        name: 'xmin, xmax & Copy-on-Write Updates',
        plain: 'Every Postgres row carries hidden header fields `xmin` (creating transaction ID) and `xmax` (deleting/updating transaction ID). An `UPDATE` is physically a `DELETE` + `INSERT` of a new tuple.',
        detail: 'Because `UPDATE` writes a new tuple version and leaves the old tuple behind with `xmax` set, heavy update workloads generate dead tuples rapidly. When an update changes no indexed columns and free space exists on the same 8 KB heap page, Postgres performs a **HOT (Heap-Only Tuple)** update that skips modifying any indexes.',
        badge: 'Hidden row headers',
      },
      {
        name: 'Dead Tuples, Bloat & AUTOVACUUM',
        plain: 'Once no running transaction can still see an old row version, it becomes a **dead tuple**. `AUTOVACUUM` marks that space reusable in the Free Space Map and updates the Visibility Map.',
        detail: 'Regular `VACUUM` does NOT shrink the OS file size back to disk (unless trailing pages are completely empty); it prevents bloat by making space reusable for future writes. It also freezes old `xmin` values to prevent catastrophic 32-bit Transaction ID wraparound (2 billion transactions).',
        badge: 'Prevents bloat & wraparound',
      },
      {
        name: 'Write-Ahead Logging (WAL) & Crash Recovery',
        plain: 'Before modified 8 KB data pages are flushed to disk, Postgres appends the change sequentially to the Write-Ahead Log (`pg_wal`) and `fsync`s it on `COMMIT`.',
        detail: 'Sequential WAL appends are orders of magnitude faster than random heap page flushes while still providing ACID Durability. Periodically, a `CHECKPOINT` flushes dirty buffers from `shared_buffers` to data files so crash recovery only replays WAL since the last checkpoint. WAL also powers streaming replication and Point-in-Time Recovery (PITR).',
        badge: 'ACID Durability',
      },
    ],
    examples: [
      {
        title: 'Inspecting hidden MVCC system columns (xmin, xmax, ctid)',
        goal: 'See with your own eyes how an `UPDATE` creates a brand-new physical row location (`ctid`) and stamps a new `xmin`.',
        code: `CREATE TABLE wallets (
  id      BIGINT PRIMARY KEY,
  owner   TEXT NOT NULL,
  balance NUMERIC(10, 2) NOT NULL
);

INSERT INTO wallets VALUES (1, 'Maya', 500.00);
SELECT ctid, xmin, xmax, id, owner, balance FROM wallets;

-- Now update Maya's balance
UPDATE wallets SET balance = 420.00 WHERE id = 1;
SELECT ctid, xmin, xmax, id, owner, balance FROM wallets;`,
        inputTable: {
          title: 'Before UPDATE (first SELECT)',
          columns: ['ctid', 'xmin', 'xmax', 'id', 'owner', 'balance'],
          rows: [
            ['(0,1)', '74102', '0', '1', 'Maya', '500.00'],
          ],
        },
        outputTable: {
          title: 'After UPDATE (new physical tuple at slot 2 on page 0)',
          columns: ['ctid', 'xmin', 'xmax', 'id', 'owner', 'balance'],
          rows: [
            ['(0,2)', '74103', '0', '1', 'Maya', '420.00'],
          ],
        },
        walkthrough: [
          '`ctid` is `(page_number, tuple_offset)`. Notice it moved from `(0,1)` to `(0,2)` — Postgres did not overwrite the bytes at `(0,1)` in place!',
          'The old tuple at `(0,1)` still sits on page 0 with `xmax = 74103` so any concurrent snapshot opened before transaction `74103` still reads `500.00`.',
          'Once all snapshots older than `74103` finish, `AUTOVACUUM` can reclaim slot `(0,1)` for reuse.',
        ],
      },
      {
        title: 'Monitoring dead tuples, autovacuum health, and HOT updates',
        goal: 'Query `pg_stat_user_tables` to spot tables accumulating dead tuples faster than `AUTOVACUUM` can clean them.',
        code: `SELECT
  relname AS table_name,
  n_live_tup AS live_rows,
  n_dead_tup AS dead_rows,
  ROUND(100.0 * n_dead_tup / NULLIF(n_live_tup + n_dead_tup, 0), 1) AS dead_pct,
  n_tup_upd AS total_updates,
  n_tup_hot_upd AS hot_updates,
  last_autovacuum
FROM pg_stat_user_tables
ORDER BY n_dead_tup DESC
LIMIT 4;`,
        outputTable: {
          title: 'pg_stat_user_tables diagnostic snapshot',
          columns: ['table_name', 'live_rows', 'dead_rows', 'dead_pct', 'total_updates', 'hot_updates', 'last_autovacuum'],
          rows: [
            ['job_queue', '84200', '1920400', '95.8', '4810200', '12400', '2026-03-14 09:11:02+00'],
            ['user_sessions', '410500', '18900', '4.4', '692100', '641800', '2026-03-14 15:18:40+00'],
            ['orders', '5420000', '31200', '0.6', '140500', '128000', '2026-03-14 14:55:12+00'],
            ['wallets', '120000', '410', '0.3', '92400', '91900', '2026-03-14 15:05:09+00'],
          ],
        },
        walkthrough: [
          '`job_queue` has 95.8% dead tuples (1.92M dead vs 84k live) — a classic red flag that scans are wading through 20x bloat.',
          'Notice `user_sessions` achieves 92.7% HOT updates (`641,800 / 692,100`), whereas `job_queue` only gets 0.25% because an indexed `status` or `updated_at` column is mutated on every poll.',
          'Check `pg_stat_activity` for long-running `idle in transaction` sessions: a single 6-hour open transaction pins the global `xmin` horizon and prevents `VACUUM` from reclaiming ANY dead tuples created after it started.',
        ],
      },
      {
        title: 'Tuning per-table autovacuum and fillfactor for update-heavy tables',
        goal: 'Configure aggressive per-table `AUTOVACUUM` thresholds and reserve 20% page free space (`fillfactor = 80`) to unlock fast HOT updates.',
        code: `-- Default autovacuum waits for 20% of the table to churn (too slow for big tables!)
ALTER TABLE job_queue SET (
  fillfactor = 80,
  autovacuum_vacuum_scale_factor = 0.02,   -- trigger at 2% dead rows instead of 20%
  autovacuum_vacuum_threshold = 500,
  autovacuum_vacuum_cost_limit = 1000,     -- let vacuum work faster
  autovacuum_analyze_scale_factor = 0.01
);

-- Inspect WAL generation & check if any long transaction is blocking vacuum
SELECT
  pid,
  state,
  now() - xact_start AS xact_age,
  LEFT(query, 60) AS query_preview
FROM pg_stat_activity
WHERE xact_start IS NOT NULL
ORDER BY xact_age DESC
LIMIT 3;`,
        outputTable: {
          title: 'Active long transactions holding back vacuum horizon',
          columns: ['pid', 'state', 'xact_age', 'query_preview'],
          rows: [
            ['18422', 'idle in transaction', '04:17:33.412', 'SELECT * FROM job_queue WHERE id = 99210'],
            ['19015', 'active', '00:00:01.104', 'UPDATE job_queue SET attempts = attempts + 1 WHERE id = $1'],
            ['19102', 'active', '00:00:00.019', 'SELECT id, payload FROM job_queue WHERE status = \'queued\''],
          ],
        },
        walkthrough: [
          'Setting `fillfactor = 80` leaves 20% free space on every new 8 KB page so subsequent non-indexed updates stay on the same page as HOT updates.',
          'Lowering `autovacuum_vacuum_scale_factor` from the default `0.20` (20%) to `0.02` (2%) prevents massive 50M-row tables from waiting for 10M dead tuples before cleaning up.',
          'PID `18422` sitting `idle in transaction` for 4+ hours explains why `job_queue` stopped reclaiming space; configure `idle_in_transaction_session_timeout = \'5min\'` to auto-terminate leaked transactions.',
        ],
      },
    ],
    caseStudy: {
      title: 'Rescuing a 48 GB bloated job queue table caused by a leaked analytics transaction',
      scenario: 'A logistics startup used a Postgres `dispatch_jobs` table holding only 60,000 active rows. Over 10 days, table size exploded from 45 MB to 48 GB and queue polling latency climbed from 3 ms to 2.8 seconds.',
      metricsBefore: 'Table size on disk: 48.2 GB (60k live rows) · Queue poll p95: 2,840 ms · Dead tuples: 41.6 million',
      metricsAfter: 'Table size on disk: 62 MB (60k live rows) · Queue poll p95: 2.1 ms · Dead tuples: < 4,000',
      rootCause: 'A BI dashboard script opened `BEGIN`, ran a `SELECT`, and stayed `idle in transaction` for 9 days without committing. Because that snapshot pinned Postgres’s oldest `xmin`, `AUTOVACUUM` ran hundreds of times yet could remove zero dead tuples. Every worker update appended to new heap pages until the table bloated 1,000x.',
      solutionSteps: [
        'Identified the 9-day `idle in transaction` session in `pg_stat_activity` and terminated it via `pg_terminate_backend(pid)`.',
        'Set `idle_in_transaction_session_timeout = \'2min\'` globally so no client can ever pin the MVCC horizon indefinitely again.',
        'Rebuilt the bloated table online without locking reads/writes using `pg_repack` (avoiding `VACUUM FULL`, which takes an `ACCESS EXCLUSIVE` lock).',
        'Tuned `fillfactor = 75` and `autovacuum_vacuum_scale_factor = 0.01` on `dispatch_jobs` and switched workers to `FOR UPDATE SKIP LOCKED`.',
      ],
      solutionCode: `-- 1. Terminate the leaked transaction blocking vacuum
SELECT pg_terminate_backend(pid)
FROM pg_stat_activity
WHERE state = 'idle in transaction'
  AND now() - xact_start > INTERVAL '1 hour';

-- 2. Guard the entire database against future leaked transactions
ALTER DATABASE production SET idle_in_transaction_session_timeout = '2min';

-- 3. Tune high-churn queue table for fast vacuum + HOT updates
ALTER TABLE dispatch_jobs SET (
  fillfactor = 75,
  autovacuum_vacuum_scale_factor = 0.01,
  autovacuum_vacuum_threshold = 200
);`,
    },
    bugHunt: {
      title: 'Running VACUUM FULL during peak traffic to reclaim disk space',
      prompt: 'An engineer notices `orders` has 12 GB of bloat and runs a maintenance script during business hours. Seconds later, every checkout request hangs and API pods crash with connection timeouts. What went wrong?',
      brokenCode: `-- Scheduled in a midday cron job to "shrink disk usage"
VACUUM FULL ANALYZE orders;`,
      hint: 'Compare the lock level taken by `VACUUM` vs `VACUUM FULL`.',
      whyBroken: 'Plain `VACUUM` runs concurrently with reads and writes, marking dead tuple space reusable. `VACUUM FULL` rewrites the entire table into a new file while holding an `ACCESS EXCLUSIVE` lock for the entire duration — blocking every `SELECT`, `INSERT`, `UPDATE`, and `DELETE` on `orders` until the 12 GB rewrite finishes.',
      fixedCode: `-- Safe online cleanup (marks space reusable + updates planner stats, zero read/write blocking)
VACUUM (VERBOSE, ANALYZE) orders;

-- If you truly must shrink the physical OS file online, use the pg_repack extension from CLI:
-- pg_repack --table orders --no-order -d production`,
      takeaway: 'Never run `VACUUM FULL` on a live production table; tune `AUTOVACUUM` to prevent bloat, or use `pg_repack` to reclaim disk space online.',
    },
    practice: {
      prompt: 'Write a SQL query against `pg_stat_user_tables` that returns `relname`, `n_live_tup`, and `n_dead_tup` for tables with more than `10000` dead tuples, ordered by `n_dead_tup DESC`.',
      starterCode: `-- Find tables accumulating heavy dead tuple bloat
SELECT
  relname,
  n_live_tup,
  n_dead_tup
FROM ...`,
      expectedKeywords: ['pg_stat_user_tables', 'n_dead_tup', 'WHERE', 'ORDER BY'],
      sampleOutput: `  relname   | n_live_tup | n_dead_tup
------------+------------+------------
 job_queue  |      84200 |    1920400
 orders     |    5420000 |      31200
(2 rows)`,
      hint: 'Query `pg_stat_user_tables`, filter with `WHERE n_dead_tup > 10000`, and sort with `ORDER BY n_dead_tup DESC`.',
      solutionCode: `SELECT
  relname,
  n_live_tup,
  n_dead_tup
FROM pg_stat_user_tables
WHERE n_dead_tup > 10000
ORDER BY n_dead_tup DESC;`,
      explanation: '`pg_stat_user_tables` exposes live and dead tuple estimates maintained by the stats collector, letting you catch autovacuum lag or pinned MVCC horizons early.',
    },
    quizzes: [
      {
        question: 'Why does a single long-running "idle in transaction" session cause table bloat on unrelated active tables?',
        choices: [
          'It holds an ACCESS EXCLUSIVE lock on every table in the database.',
          'It pins the global oldest transaction snapshot (xmin), preventing VACUUM from removing dead tuples created after that transaction began.',
          'It disables Write-Ahead Logging (WAL) until the session commits.',
        ],
        answer: 1,
        why: 'MVCC must preserve any row version that an open transaction might still legally read. Even an idle transaction holds its snapshot open, blocking VACUUM from reclaiming newer dead tuples across the cluster.',
      },
      {
        question: 'What is a HOT (Heap-Only Tuple) update in PostgreSQL?',
        choices: [
          'An update kept purely in RAM without writing to the WAL.',
          'An update that writes a new tuple version on the same 8 KB page without modifying any indexes because no indexed columns changed.',
          'An in-place byte overwrite that skips creating an MVCC row version.',
        ],
        answer: 1,
        why: 'Postgres never skips MVCC versioning or WAL for normal logged tables. A HOT update still creates a new tuple version on the same heap page, linked via a chain from the old tuple, avoiding costly index entry updates when no indexed columns changed.',
      },
    ],
  },
  {
    id: '2.3',
    slug: 'indexing-mastery',
    title: 'Indexing Mastery: B-Tree, Composite, Partial & Covering',
    subtitle: 'Design surgical PostgreSQL indexes that turn full-table scans into sub-millisecond Index Only Scans without locking production writes.',
    readTime: '14 min',
    analogyTitle: 'A library card catalog sorted by Shelf, then Author, with the summary printed right on the card',
    analogy: 'A composite B-Tree index on `(tenant_id, created_at DESC)` is a library catalog sorted first by Department (`tenant_id`) and within each department by Date (`created_at`). Looking up "Department 7, newest first" jumps straight to one drawer and reads cards in exact order. Looking up only by Date without knowing the Department forces you to check every drawer! A **partial index** (`WHERE status = \'open\'`) only indexes the 2% of books currently checked out instead of the whole 10-million-book archive. And a **covering index** (`INCLUDE (total_cents)`) prints the answer right on the index card so you never even walk into the book stacks (the heap).',
    concepts: [
      {
        name: 'Composite B-Tree & The Leftmost-Prefix Rule',
        plain: 'Order composite index columns with **equality filters first**, then **sort/range columns** (`(tenant_id, status, created_at DESC)`).',
        detail: 'A B-Tree on `(a, b, c)` accelerates lookups on `(a)`, `(a, b)`, and `(a, b, c)` — plus range/sort on `c` when `a` and `b` are fixed with `=`. Put a range column (`created_at > ...`) first and Postgres can no longer jump directly to a specific `tenant_id` inside that date range.',
        badge: 'Equality → Range → Sort',
      },
      {
        name: 'Covering Indexes (INCLUDE) & Index Only Scans',
        plain: 'Add non-filter columns to `INCLUDE (...)` so Postgres answers the entire `SELECT` straight from the index without touching the main table heap.',
        detail: 'Heap fetches are random 8 KB page reads. With `CREATE INDEX ... ON orders (customer_id, created_at DESC) INCLUDE (total_cents, status)`, Postgres executes an `Index Only Scan` — reading only the Visibility Map bit and the compact index leaf pages. Columns in `INCLUDE` do not bloat internal B-Tree branch nodes.',
        badge: 'Zero heap fetches',
      },
      {
        name: 'Partial Indexes (WHERE ...)',
        plain: 'Index only the tiny active slice of rows you actually query, such as `WHERE status = \'open\'` or `WHERE deleted_at IS NULL`.',
        detail: 'If 98% of support tickets are `closed`, a full-table index wastes 98% of RAM and write I/O maintaining entries nobody queries. A partial index shrinks the index by 50x, fits permanently in `shared_buffers`, and speeds up `UPDATE`s on closed rows. Your query’s `WHERE` clause must logically imply the index predicate.',
        badge: 'Up to 50x smaller',
      },
      {
        name: 'CREATE INDEX CONCURRENTLY (Zero-Downtime Builds)',
        plain: 'Always add `CONCURRENTLY` when creating or dropping indexes on live production tables so `INSERT`, `UPDATE`, and `DELETE` never freeze.',
        detail: 'Standard `CREATE INDEX` acquires a `SHARE` lock that allows reads (`SELECT`) but blocks all writes until the index finishes building (minutes or hours on large tables). `CREATE INDEX CONCURRENTLY` performs two table scans without blocking writes. Note: it cannot run inside a `BEGIN ... COMMIT` transaction block, and if it fails, you must `DROP INDEX CONCURRENTLY` the `INVALID` index left behind.',
        badge: 'Non-blocking DDL',
      },
    ],
    examples: [
      {
        title: 'Composite index column order: Equality before Range + Sort',
        goal: 'Serve a multi-tenant dashboard feed (`WHERE tenant_id = $1 AND created_at >= $2 ORDER BY created_at DESC LIMIT 20`) with zero in-memory sorting.',
        code: `-- Optimal order: equality column (tenant_id) FIRST, range/sort column (created_at DESC) SECOND
CREATE INDEX CONCURRENTLY idx_events_tenant_created
  ON audit_events (tenant_id, created_at DESC);

SELECT id, actor_id, action, created_at
FROM audit_events
WHERE tenant_id = 108
  AND created_at >= now() - INTERVAL '7 days'
ORDER BY created_at DESC
LIMIT 20;`,
        outputTable: {
          title: 'Top rows fetched directly in index order (0 Sort nodes)',
          columns: ['id', 'actor_id', 'action', 'created_at'],
          rows: [
            ['9841204', '44', 'api_key.rotated', '2026-03-14 15:19:02+00'],
            ['9841189', '12', 'role.updated', '2026-03-14 15:14:47+00'],
            ['9841102', '44', 'webhook.created', '2026-03-14 14:59:11+00'],
          ],
        },
        walkthrough: [
          'Postgres seeks directly to `tenant_id = 108` at the top of the newest `created_at` leaf page and stops after reading just 20 entries.',
          'Because the index is already sorted by `created_at DESC` within each `tenant_id`, Postgres eliminates the expensive `Sort` node completely.',
          'Had we indexed `(created_at DESC, tenant_id)` instead, Postgres would scan every tenant’s events from the last 7 days and discard 99% of them.',
        ],
      },
      {
        title: 'Partial index on the active 1.5% of rows',
        goal: 'Accelerate an order fulfillment worker that polls pending shipments out of a 20-million-row `shipments` table.',
        code: `-- Only index pending shipments (300k rows instead of 20M rows)
CREATE INDEX CONCURRENTLY idx_shipments_pending_priority
  ON shipments (priority DESC, created_at ASC)
  WHERE status = 'pending';

-- Query predicate matches WHERE status = 'pending' exactly
SELECT id, order_id, priority, created_at
FROM shipments
WHERE status = 'pending'
ORDER BY priority DESC, created_at ASC
LIMIT 10;`,
        outputTable: {
          title: 'Index footprint comparison on 20M-row shipments table',
          columns: ['index_design', 'rows_indexed', 'index_size', 'poll_p95_ms'],
          rows: [
            ['Full index (status, priority, created_at)', '20,000,000', '940 MB', '38.4 ms'],
            ['Partial index WHERE status = \'pending\'', '300,000', '14 MB', '0.6 ms'],
          ],
        },
        walkthrough: [
          'The partial index drops from 940 MB to 14 MB — staying 100% resident in RAM even on modest database instances.',
          'When a shipment changes from `\'pending\'` to `\'delivered\'`, Postgres deletes its tiny index entry; future updates to delivered rows pay zero index maintenance cost.',
          'Partial unique indexes like `CREATE UNIQUE INDEX ON users (email) WHERE deleted_at IS NULL` also let soft-deleted users re-register cleanly!',
        ],
      },
      {
        title: 'Covering index with INCLUDE for Index Only Scans',
        goal: 'Compute a customer’s recent order summary without touching the main `orders` heap table at all.',
        code: `-- Put filter/sort keys in () and payload columns in INCLUDE ()
CREATE INDEX CONCURRENTLY idx_orders_customer_covering
  ON orders (customer_id, created_at DESC)
  INCLUDE (status, total_cents);

-- Every column in SELECT and WHERE is present in the index!
SELECT created_at, status, total_cents
FROM orders
WHERE customer_id = 77412
ORDER BY created_at DESC
LIMIT 5;`,
        outputTable: {
          title: 'Index Only Scan result (Heap Fetches: 0)',
          columns: ['created_at', 'status', 'total_cents'],
          rows: [
            ['2026-03-14 11:02:18+00', 'paid', '14900'],
            ['2026-03-09 18:45:03+00', 'paid', '8900'],
            ['2026-02-27 09:12:41+00', 'refunded', '4500'],
          ],
        },
        walkthrough: [
          'Unlike adding `status` and `total_cents` as key columns, `INCLUDE` stores them only in leaf pages, keeping upper B-Tree levels compact and allowing `UNIQUE` constraints on the key columns alone.',
          'Postgres checks the Visibility Map for each leaf entry; if the page is marked all-visible by `VACUUM`, `Heap Fetches` drops to `0`.',
          'Watch out: adding 10 wide `TEXT` columns to `INCLUDE` bloats the index and hurts write throughput — include only small, frequently read columns.',
        ],
      },
    ],
    caseStudy: {
      title: 'Slashing support inbox latency from 640 ms to 1.8 ms with a partial covering index',
      scenario: 'A helpdesk SaaS had 42 million rows in `tickets`, of which only 480,000 had `status = \'open\'`. Agents loading their team’s open inbox waited over 600 ms while CPU hovered at 88%.',
      metricsBefore: 'Inbox load p95: 640 ms · Index size: 3.1 GB · Heap pages read/query: 1,420 · DB CPU: 88%',
      metricsAfter: 'Inbox load p95: 1.8 ms · Index size: 42 MB · Heap pages read/query: 0 (Index Only Scan) · DB CPU: 19%',
      rootCause: 'The existing index was `(created_at DESC, team_id, status)`. Because the range/sort column `created_at` came first, Postgres scanned tens of thousands of closed tickets across all teams just to find 25 open tickets for one team, then jumped to 1,420 random heap pages to fetch `subject` and `priority`.',
      solutionSteps: [
        'Checked query patterns in `pg_stat_statements` and confirmed 94% of agent queries filtered `WHERE status = \'open\' AND team_id = $1 ORDER BY updated_at DESC LIMIT 25`.',
        'Built a partial covering index online with `CREATE INDEX CONCURRENTLY` filtered to `WHERE status = \'open\'` and including `(priority, assignee_id, subject)`.',
        'Verified `Index Only Scan` and `Heap Fetches: 0` via `EXPLAIN (ANALYZE, BUFFERS)`.',
        'Dropped the bloated 3.1 GB legacy index via `DROP INDEX CONCURRENTLY` to recover RAM and cut write amplification.',
      ],
      solutionCode: `-- 1. Build compact partial covering index online (zero write locks)
CREATE INDEX CONCURRENTLY idx_tickets_open_team_inbox
  ON tickets (team_id, updated_at DESC)
  INCLUDE (priority, assignee_id, subject)
  WHERE status = 'open';

-- 2. Remove unused redundant index safely after verifying plan adoption
DROP INDEX CONCURRENTLY IF EXISTS idx_tickets_created_team_status;`,
    },
    bugHunt: {
      title: 'Two silent killers: wrong composite column order and a table-locking index build',
      prompt: 'A migration runs during a weekday deploy to speed up `WHERE account_id = $1 AND created_at >= $2`. Deploy stalls checkout writes for 6 minutes — and afterward the query is STILL slow! Find both bugs.',
      brokenCode: `-- Inside a standard migration transaction
BEGIN;
CREATE INDEX idx_payments_created_account
  ON payments (created_at, account_id);
COMMIT;`,
      hint: 'Check what lock `CREATE INDEX` holds without `CONCURRENTLY`, and check whether equality (`account_id`) or range (`created_at`) should come first.',
      whyBroken: 'First, `CREATE INDEX` without `CONCURRENTLY` takes a `SHARE` lock on `payments`, blocking every `INSERT`, `UPDATE`, and `DELETE` until the build finishes. Second, putting the range column `created_at` before the equality column `account_id` violates the equality-before-range rule — Postgres must scan every account’s payments in that time window.',
      fixedCode: `-- Must run OUTSIDE a transaction block!
CREATE INDEX CONCURRENTLY idx_payments_account_created
  ON payments (account_id, created_at DESC);`,
      takeaway: 'Always put equality columns before range/sort columns, and always run `CREATE INDEX CONCURRENTLY` outside a transaction block on live tables.',
    },
    practice: {
      prompt: 'Create a non-blocking partial covering index named `idx_jobs_active_queue` on `jobs` for queries filtering `WHERE state = \'queued\' AND queue_name = $1 ORDER BY run_at ASC` that also selects `id` and `priority` without heap fetches.',
      starterCode: `-- Build a partial covering index online (no write locks)
CREATE INDEX ...`,
      expectedKeywords: ['CONCURRENTLY', 'queue_name', 'run_at', 'INCLUDE', 'WHERE'],
      sampleOutput: `CREATE INDEX
-- Index size: 8.4 MB (vs 1.9 GB full table index)
-- Plan: Index Only Scan using idx_jobs_active_queue on jobs`,
      hint: 'Use `CREATE INDEX CONCURRENTLY idx_jobs_active_queue ON jobs (queue_name, run_at ASC) INCLUDE (id, priority) WHERE state = \'queued\';`.',
      solutionCode: `CREATE INDEX CONCURRENTLY idx_jobs_active_queue
  ON jobs (queue_name, run_at ASC)
  INCLUDE (id, priority)
  WHERE state = 'queued';`,
      explanation: '`CONCURRENTLY` avoids blocking writes, `(queue_name, run_at ASC)` matches equality-then-sort order, `INCLUDE (id, priority)` enables an `Index Only Scan`, and `WHERE state = \'queued\'` excludes completed history.',
    },
    quizzes: [
      {
        question: 'You have a composite B-Tree index on (org_id, status, created_at DESC). Which query CANNOT efficiently seek into this index using the leftmost-prefix rule?',
        choices: [
          'WHERE org_id = 12 AND status = \'active\' ORDER BY created_at DESC',
          'WHERE org_id = 12',
          'WHERE created_at >= now() - INTERVAL \'1 day\'',
        ],
        answer: 2,
        why: 'The index is sorted first by org_id, then status, then created_at. Filtering only by created_at skips the leading org_id column, so Postgres cannot jump to a single contiguous B-Tree range.',
      },
      {
        question: 'Why can you NOT wrap CREATE INDEX CONCURRENTLY inside a BEGIN ... COMMIT migration transaction?',
        choices: [
          'PostgreSQL requires CONCURRENTLY index builds to commit multiple internal phases across snapshots so writers are never blocked.',
          'CREATE INDEX CONCURRENTLY only works on UNLOGGED temporary tables.',
          'PostgreSQL does not allow any DDL statements inside transactions.',
        ],
        answer: 0,
        why: 'PostgreSQL actually supports transactional DDL for normal commands, but CONCURRENTLY performs a two-phase scan waiting for concurrent transactions to finish between phases, which is impossible inside a single outer transaction block.',
      },
    ],
  },
  {
    id: '2.4',
    slug: 'jsonb-gin-and-fts',
    title: 'JSONB, GIN Indexes & Full-Text Search',
    subtitle: 'Combine relational rigor with flexible JSONB documents, lightning-fast GIN inverted indexes, and built-in ranked Full-Text Search without standing up Elasticsearch.',
    readTime: '14 min',
    analogyTitle: 'The back-of-the-book index that knows every word and tag inside every folder',
    analogy: 'A B-Tree index is like a phone book sorted alphabetically by last name — great when you know the exact column value, useless when you want every product whose specs folder mentions `"waterproof": true` or every article containing the root word "index" ("indexing", "indexed", "indexes"). A **GIN (Generalized Inverted Index)** is the index at the back of a textbook: every single key, tag, or stemmed word points directly to the list of pages (rows) containing it. You get semi-structured flexibility and ranked search right inside ACID Postgres with zero sync lag.',
    concepts: [
      {
        name: 'JSONB Operators: -> vs ->> vs @>',
        plain: '`->` extracts a nested **JSONB** value, `->>` extracts a plain **TEXT** value, and `@>` checks deep JSONB **containment** (`metadata @> \'{"plan":"pro"}\'`).',
        detail: 'Always store `JSONB` (binary decomposed) rather than `JSON` (raw text): `JSONB` strips whitespace, deduplicates keys, supports indexing, and avoids reparsing on every read. Crucial trap: `metadata->>\'plan\' = \'pro\'` does NOT use a generic GIN index on `metadata`, whereas `metadata @> \'{"plan":"pro"}\'` DOES!',
        badge: 'Use @> for GIN',
      },
      {
        name: 'Atomic Nested Updates with jsonb_set & ||',
        plain: 'Merge top-level keys with `metadata || \'{"beta":true}\'::jsonb`, delete keys with `-`, and patch deeply nested paths with `jsonb_set(...)`.',
        detail: 'Mutating JSONB directly inside SQL avoids fetching a 20 KB blob to your app server, editing one flag, and racing another writer on overwrite. Remember that `jsonb_set` returns `NULL` if any argument is `NULL` (wrap with `COALESCE` or use `jsonb_set_lax` in Postgres 13+).',
        badge: 'In-DB JSON patching',
      },
      {
        name: 'GIN Indexes: jsonb_ops vs jsonb_path_ops',
        plain: 'Create `USING GIN (metadata)` for general key-existence (`?`) and containment (`@>`) queries, or `USING GIN (metadata jsonb_path_ops)` for a 3x smaller, faster index dedicated to `@>`.',
        detail: 'Default `jsonb_ops` indexes every key and every value separately. `jsonb_path_ops` hashes each full path+value into a single 4-byte entry, cutting index size dramatically and speeding up `@>` queries, at the cost of not supporting `?`, `?|`, or `?&` existence operators. Trade-off: GIN indexes are slower to update than B-Trees (mitigated by `fastupdate` pending lists).',
        badge: '3x smaller with path_ops',
      },
      {
        name: 'Built-in Full-Text Search (tsvector, tsquery & ts_rank)',
        plain: 'Store a generated `TSVECTOR` column indexed with GIN, parse user queries safely with `websearch_to_tsquery` or `plainto_tsquery`, match with `@@`, and rank with `ts_rank`.',
        detail: '`to_tsvector(\'english\', text)` normalizes words into lexemes ("running" → `run`), strips stop words ("the", "and"), and records word positions for phrase matching. Combine `setweight(to_tsvector(..., title), \'A\') || setweight(to_tsvector(..., body), \'B\')` so title matches outrank body matches automatically.',
        badge: 'No external search cluster',
      },
    ],
    examples: [
      {
        title: 'Indexing and querying JSONB with @> and jsonb_path_ops',
        goal: 'Query heterogeneous product attributes in milliseconds using a compact `jsonb_path_ops` GIN index.',
        code: `CREATE TABLE products (
  id       BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name     TEXT NOT NULL,
  price    NUMERIC(10, 2) NOT NULL,
  attrs    JSONB NOT NULL DEFAULT '{}'::jsonb
);

CREATE INDEX CONCURRENTLY idx_products_attrs_gin
  ON products USING GIN (attrs jsonb_path_ops);

-- Fast GIN lookup using containment (@>) + extracting scalar text (->>)
SELECT
  name,
  price,
  attrs->>'brand' AS brand,
  attrs->'battery'->>'hours' AS battery_hours
FROM products
WHERE attrs @> '{"category": "audio", "features": ["anc"]}'::jsonb
ORDER BY price ASC;`,
        outputTable: {
          title: 'Products matched via GIN jsonb_path_ops (@>)',
          columns: ['name', 'price', 'brand', 'battery_hours'],
          rows: [
            ['Studio Pods Pro', '229.00', 'AcmeAudio', '30'],
            ['QuietWave Max', '349.00', 'SoundCraft', '42'],
          ],
        },
        walkthrough: [
          '`attrs @> \'{"category": "audio", "features": ["anc"]}\'` matches both the scalar field AND checks that the nested JSON array contains `"anc"`, using one GIN index lookup.',
          '`->` navigates into the nested `"battery"` JSONB object while `->>` unwraps `"hours"` as plain `TEXT` (no surrounding quotes).',
          'For a single hot scalar key filtered with range comparisons (like `(attrs->>\'rating\')::numeric >= 4.5`), add a targeted B-Tree expression index instead of relying on GIN.',
        ],
      },
      {
        title: 'Atomic nested JSONB patching with jsonb_set and ||',
        goal: 'Update a deeply nested preference and merge a feature flag without overwriting concurrent edits to other keys.',
        code: `UPDATE user_profiles
SET settings = jsonb_set(
  settings || '{"last_migrated": 2}'::jsonb,
  '{notifications,email_digest}',
  '"weekly"'::jsonb,
  true
)
WHERE user_id = 501
RETURNING user_id, settings;`,
        outputJson: `{
  "user_id": 501,
  "settings": {
    "theme": "dark",
    "last_migrated": 2,
    "notifications": {
      "push": true,
      "email_digest": "weekly"
    }
  }
}`,
        walkthrough: [
          '`settings || \'{"last_migrated": 2}\'` shallow-merges top-level keys, preserving existing `"theme"` and `"notifications"` untouched.',
          '`jsonb_set(target, \'{notifications,email_digest}\', \'"weekly"\'::jsonb, true)` updates the nested path and creates the final key if missing (`create_if_missing = true`).',
          'Because the entire transformation runs inside a single `UPDATE` statement, concurrent updates to unrelated keys wait on the row lock instead of clobbering each other.',
        ],
      },
      {
        title: 'Weighted Full-Text Search with Generated TSVECTOR + ts_rank',
        goal: 'Build instant, ranked documentation search that prioritizes title matches over body matches and handles stemming automatically.',
        code: `CREATE TABLE docs (
  id          BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  title       TEXT NOT NULL,
  body        TEXT NOT NULL,
  search_vec  TSVECTOR GENERATED ALWAYS AS (
    setweight(to_tsvector('english', coalesce(title, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(body, '')), 'B')
  ) STORED
);

CREATE INDEX CONCURRENTLY idx_docs_search_gin ON docs USING GIN (search_vec);

-- Search with websearch_to_tsquery (handles quotes, OR, and -negation safely!)
WITH q AS (
  SELECT websearch_to_tsquery('english', 'postgres vacuum -full') AS query
)
SELECT
  d.id,
  d.title,
  ROUND(ts_rank(d.search_vec, q.query)::numeric, 3) AS rank
FROM docs d, q
WHERE d.search_vec @@ q.query
ORDER BY rank DESC
LIMIT 5;`,
        outputTable: {
          title: 'Ranked full-text results (stemming + title boost)',
          columns: ['id', 'title', 'rank'],
          rows: [
            ['14', 'Tuning PostgreSQL Autovacuum for High-Churn Tables', '0.842'],
            ['29', 'MVCC Snapshots and Dead Tuple Cleanup', '0.517'],
            ['41', 'Preventing Bloat in Postgres Worker Queues', '0.388'],
          ],
        },
        walkthrough: [
          'The `STORED` generated `TSVECTOR` column updates automatically on every `INSERT`/`UPDATE` — zero triggers needed and zero stale search indexes.',
          '`setweight(..., \'A\')` gives title matches higher weight than body matches (`\'B\'`), so `ts_rank` naturally floats the most relevant docs to the top.',
          '`websearch_to_tsquery` safely parses raw user input (never throws syntax errors on stray punctuation) and supports Google-style syntax like `"exact phrase"` and `-excluded`.',
        ],
      },
    ],
    caseStudy: {
      title: 'Retiring a $2,400/month Elasticsearch cluster for a 1.8M-article SaaS knowledge base',
      scenario: 'A B2B SaaS maintained an external Elasticsearch cluster solely to search 1.8 million help articles and filter by nested JSON metadata. Dual-writing caused frequent drift when updates failed mid-flight.',
      metricsBefore: 'Search p95: 112 ms (network hop + ES) · Infra cost: $2,400/mo · Sync lag bugs: 3–5 incidents/month',
      metricsAfter: 'Search p95: 14 ms (in-DB GIN FTS) · Infra cost: $0 extra · Sync lag bugs: 0 (ACID transactional)',
      rootCause: 'The dataset (1.8M short docs, ~4.2 GB raw text) was well within Postgres GIN Full-Text Search capacity, yet the team paid the operational tax of a distributed search engine and CDC pipeline.',
      solutionSteps: [
        'Added a `STORED` generated `search_vec` column weighting `title` (`A`), `tags` (`B`), and `body` (`C`) with `to_tsvector(\'english\', ...)`.',
        'Created a GIN index on `search_vec` and a `jsonb_path_ops` GIN index on `custom_fields`.',
        'Switched API search endpoints to `websearch_to_tsquery` + `ts_rank_cd` with `ts_headline` snippet highlighting.',
        'Decommissioned the CDC worker and Elasticsearch cluster after 2 weeks of shadow traffic parity.',
      ],
      solutionCode: `ALTER TABLE articles
  ADD COLUMN search_vec TSVECTOR GENERATED ALWAYS AS (
    setweight(to_tsvector('english', coalesce(title, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(body, '')), 'C')
  ) STORED;

CREATE INDEX CONCURRENTLY idx_articles_search_gin ON articles USING GIN (search_vec);
CREATE INDEX CONCURRENTLY idx_articles_meta_gin   ON articles USING GIN (custom_fields jsonb_path_ops);

SELECT
  id,
  title,
  ts_headline('english', body, q, 'MaxWords=18, MinWords=8') AS snippet,
  ts_rank_cd(search_vec, q) AS score
FROM articles, websearch_to_tsquery('english', $1) AS q
WHERE tenant_id = $2
  AND custom_fields @> $3::jsonb
  AND search_vec @@ q
ORDER BY score DESC
LIMIT 20;`,
    },
    bugHunt: {
      title: 'The GIN index Postgres completely ignores',
      prompt: 'An engineer created a GIN index on `events(payload)` (JSONB), yet a simple filter on `event_type` still triggers a 4.5-second `Seq Scan` over 12 million rows. Why did Postgres ignore the GIN index?',
      brokenCode: `CREATE INDEX idx_events_payload_gin ON events USING GIN (payload);

-- Still runs a slow Seq Scan!
SELECT id, created_at
FROM events
WHERE payload->>'event_type' = 'checkout.completed';`,
      hint: 'Compare the `->>` text extraction operator with the `@>` JSONB containment operator.',
      whyBroken: 'A GIN index on a `JSONB` column only supports JSONB operators (`@>`, `?`, `?|`, `?&`, `@?`, `@@`). Calling `payload->>\'event_type\'` extracts a plain `TEXT` value and compares it with `=`, which a JSONB GIN index cannot satisfy.',
      fixedCode: `-- Fix Option A: Rewrite query to use @> so the GIN index is used
SELECT id, created_at
FROM events
WHERE payload @> '{"event_type": "checkout.completed"}'::jsonb;

-- Fix Option B: If you always filter this one exact key, build a tiny B-Tree expression index
CREATE INDEX CONCURRENTLY idx_events_type_btree
  ON events ((payload->>'event_type'));`,
      takeaway: 'With a JSONB GIN index, query with `@>` containment — or create a focused B-Tree expression index for a single hot key.',
    },
    practice: {
      prompt: 'Write a ranked Full-Text Search query on `posts (id, title, search_vec TSVECTOR)` matching the user input `\'postgres indexing\'` via `plainto_tsquery(\'english\', ...)`, filtering with `@@`, computing `ts_rank`, and returning the top 10 results ordered by rank descending.',
      starterCode: `SELECT
  id,
  title,
  -- Compute ts_rank here
FROM posts
-- Filter with @@ and sort by rank DESC
LIMIT 10;`,
      expectedKeywords: ['plainto_tsquery', '@@', 'ts_rank', 'ORDER BY'],
      sampleOutput: ` id  |               title                |  rank
-----+------------------------------------+--------
 104 | PostgreSQL Composite Indexing Deep Dive | 0.7812
  88 | Partial Indexes in Postgres        | 0.6079
(2 rows)`,
      hint: 'Use `WHERE search_vec @@ plainto_tsquery(\'english\', \'postgres indexing\')` and `ts_rank(search_vec, plainto_tsquery(\'english\', \'postgres indexing\')) AS rank`.',
      solutionCode: `SELECT
  id,
  title,
  ts_rank(search_vec, plainto_tsquery('english', 'postgres indexing')) AS rank
FROM posts
WHERE search_vec @@ plainto_tsquery('english', 'postgres indexing')
ORDER BY rank DESC
LIMIT 10;`,
      explanation: '`plainto_tsquery` turns raw words into an AND-ed lexeme query, `@@` leverages the GIN index on `search_vec`, and `ts_rank` scores how strongly each matching row fits the query.',
    },
    quizzes: [
      {
        question: 'When should you prefer a GIN index with the jsonb_path_ops operator class over the default jsonb_ops?',
        choices: [
          'When your queries mainly use containment (@>) and you want a significantly smaller, faster index.',
          'When you need to check top-level key existence using the ? or ?& operators.',
          'When you want to enforce UNIQUE constraints on a nested JSONB field.',
        ],
        answer: 0,
        why: 'jsonb_path_ops hashes full path-value pairs, making the index roughly 2–3x smaller and faster for @> containment queries, but it does not support key-existence operators (?, ?|, ?&).',
      },
      {
        question: 'Why is websearch_to_tsquery() or plainto_tsquery() safer than to_tsquery() for raw user search boxes?',
        choices: [
          'to_tsquery() requires an external Elasticsearch plugin.',
          'to_tsquery() throws a SQL syntax error if user input contains unescaped spaces or punctuation, whereas plainto_tsquery and websearch_to_tsquery safely parse arbitrary human text.',
          'plainto_tsquery() bypasses GIN indexes so queries always finish in O(1) time.',
        ],
        answer: 1,
        why: 'to_tsquery() expects strict boolean syntax like \'postgres & index\'; passing "postgres index!" crashes the query. websearch_to_tsquery() safely parses natural input plus quotes and -exclusions.',
      },
    ],
  },
  {
    id: '2.5',
    slug: 'explain-analyze',
    title: 'Reading EXPLAIN ANALYZE Like a Pro',
    subtitle: 'Stop guessing why queries are slow — decode scan nodes, join strategies, row misestimates, and BUFFERS I/O to cut a 920 ms query down to 1.4 ms.',
    readTime: '15 min',
    analogyTitle: 'An X-ray + stopwatch for every step of a factory assembly line',
    analogy: 'Running `EXPLAIN` alone shows you the factory’s *blueprint* (what the planner *guesses* will happen). Running `EXPLAIN (ANALYZE, BUFFERS)` actually turns the machines on with a stopwatch and an electric meter attached to every station. You immediately see whether a station that was *estimated* to inspect 50 parts actually inspected 1.2 million parts (`rows`), threw away 99.9% of them (`Rows Removed by Filter`), or walked out to the cold warehouse (`shared read`) instead of grabbing from the warm workbench (`shared hit`).',
    concepts: [
      {
        name: 'Scan Nodes: Seq, Index, Index Only & Bitmap Heap',
        plain: '`Seq Scan` reads the whole table; `Index Scan` jumps to matching rows via index + heap; `Index Only Scan` skips the heap; `Bitmap Heap Scan` batches scattered index matches into sequential page reads.',
        detail: 'A `Seq Scan` is NOT always bad — on tiny tables or when reading >15–20% of rows, sequential disk reads beat random index jumps! `Bitmap Index Scan` + `Bitmap Heap Scan` is Postgres’s secret weapon for medium selectivity or combining two separate indexes (`BitmapAnd` / `BitmapOr`).',
        badge: '4 core scan types',
      },
      {
        name: 'Join Algorithms: Nested Loop, Hash Join & Merge Join',
        plain: '`Nested Loop` shines when the outer side has few rows and the inner side has an index; `Hash Join` wins for large unsorted joins; `Merge Join` streams two already-sorted inputs.',
        detail: 'Performance disasters happen when stale statistics trick the planner into expecting `rows=10` on the outer side, so it picks a `Nested Loop` — and at runtime `actual rows=250,000` causes 250,000 inner probes! Running `ANALYZE table_name` refreshes `pg_statistic` so the planner picks a `Hash Join` instead.',
        badge: 'Outer × Inner math',
      },
      {
        name: 'Reading actual time, loops & Rows Removed by Filter',
        plain: 'Always read plans **bottom-up, inside-out**, multiply `actual time` and `actual rows` by `loops`, and hunt for huge `Rows Removed by Filter` counts.',
        detail: '`actual time=0.045..1.120` means first row arrived at 0.045 ms and the last row finished at 1.120 ms (per loop). A node showing `Rows Removed by Filter: 984,120` means Postgres fetched almost a million rows from disk only to throw them in the trash — a blazing signal that a filter column is missing from your index.',
        badge: 'Multiply by loops!',
      },
      {
        name: 'BUFFERS: The True Cost Metric (8 KB Pages)',
        plain: 'Always pass `EXPLAIN (ANALYZE, BUFFERS)`. `shared hit` counts 8 KB pages served from RAM; `shared read` counts pages pulled from OS cache/disk.',
        detail: 'Wall-clock milliseconds fluctuate with noisy neighbors and warm caches, but buffer counts are deterministic: a query touching 115,000 buffers (~900 MB of pages) will never scale, whereas optimizing it down to 14 buffers (~112 KB) guarantees sub-2 ms latency even under heavy concurrency.',
        badge: '1 buffer = 8 KB',
      },
    ],
    examples: [
      {
        title: 'Diagnosing a 920 ms query with EXPLAIN (ANALYZE, BUFFERS)',
        goal: 'Read a real slow plan and pinpoint the exact two bottlenecks killing latency.',
        code: `-- Note: Wrap write queries in BEGIN; EXPLAIN ANALYZE ...; ROLLBACK;
EXPLAIN (ANALYZE, BUFFERS)
SELECT o.id, o.total_cents, o.created_at
FROM orders o
WHERE o.merchant_id = 4092
  AND o.status = 'paid'
  AND o.created_at >= '2026-02-01'::timestamptz
ORDER BY o.created_at DESC
LIMIT 25;`,
        outputJson: `Limit  (cost=184210.42..184210.48 rows=25 width=24) (actual time=918.41..918.43 rows=25 loops=1)
  Buffers: shared hit=12840 read=98312
  ->  Sort  (cost=184210.42..184245.10 rows=13872 width=24) (actual time=918.39..918.40 rows=25 loops=1)
        Sort Key: created_at DESC
        Sort Method: top-N heapsort  Memory: 27kB
        Buffers: shared hit=12840 read=98312
        ->  Seq Scan on orders o  (cost=0.00..183819.00 rows=13872 width=24) (actual time=0.22..904.11 rows=14210 loops=1)
              Filter: ((merchant_id = 4092) AND (status = 'paid') AND (created_at >= '2026-02-01 00:00:00+00'))
              Rows Removed by Filter: 8412990
              Buffers: shared hit=12840 read=98312
Planning Time: 0.42 ms
Execution Time: 920.18 ms`,
        walkthrough: [
          'Start at the innermost leaf (`Seq Scan on orders o`): Postgres scanned 8,427,200 rows and threw away `8,412,990` of them (`Rows Removed by Filter`).',
          'Look at `Buffers: shared hit=12840 read=98312` — it churned through `111,152` 8 KB pages (**868 MB** of table data!) just to return 25 rows.',
          'Above the scan, an extra `Sort` node had to collect all 14,210 matching rows before emitting the top 25.',
        ],
      },
      {
        title: 'Fixing the 920 ms query down to 1.4 ms (Index Only Scan)',
        goal: 'Add a partial covering index matching equality, range/sort, and `SELECT` payload, then verify the dramatic drop in buffers.',
        code: `CREATE INDEX CONCURRENTLY idx_orders_merchant_paid_covering
  ON orders (merchant_id, created_at DESC)
  INCLUDE (id, total_cents)
  WHERE status = 'paid';

EXPLAIN (ANALYZE, BUFFERS)
SELECT o.id, o.total_cents, o.created_at
FROM orders o
WHERE o.merchant_id = 4092
  AND o.status = 'paid'
  AND o.created_at >= '2026-02-01'::timestamptz
ORDER BY o.created_at DESC
LIMIT 25;`,
        outputJson: `Limit  (cost=0.43..2.18 rows=25 width=24) (actual time=0.052..1.341 rows=25 loops=1)
  Buffers: shared hit=5 read=1
  ->  Index Only Scan using idx_orders_merchant_paid_covering on orders o
        (cost=0.43..962.10 rows=13872 width=24) (actual time=0.051..1.335 rows=25 loops=1)
        Index Cond: ((merchant_id = 4092) AND (created_at >= '2026-02-01 00:00:00+00'))
        Heap Fetches: 0
        Buffers: shared hit=5 read=1
Planning Time: 0.31 ms
Execution Time: 1.41 ms`,
        walkthrough: [
          'Buffers plunged from **111,152 pages (868 MB)** to **6 pages (48 KB)** — an 18,500x reduction in I/O!',
          'The `Sort` node vanished completely because the index already stores each merchant’s paid orders sorted by `created_at DESC`, so `Limit` stops after 25 index entries.',
          '`Heap Fetches: 0` proves Postgres answered the entire query straight from the index without visiting a single heap page.',
        ],
      },
      {
        title: 'Spotting a bad Nested Loop caused by stale row estimates vs Hash Join',
        goal: 'Compare estimated `rows=` vs `actual rows=` to catch planner misestimates and verify how `ANALYZE` unlocks a fast `Hash Join`.',
        code: `-- Before ANALYZE: planner thinks filtered orders has rows=4, picks Nested Loop!
-- After ANALYZE orders: planner sees rows=48,000, switches to Hash Join.
ANALYZE orders;

EXPLAIN (ANALYZE, BUFFERS)
SELECT c.tier, SUM(o.total_cents) AS revenue_cents
FROM orders o
JOIN customers c ON c.id = o.customer_id
WHERE o.created_at >= '2026-03-01'::timestamptz
GROUP BY c.tier;`,
        outputTable: {
          title: 'Plan comparison before vs after ANALYZE on bulk-loaded table',
          columns: ['state', 'join_node', 'est_vs_actual_outer_rows', 'buffers_touched', 'exec_time_ms'],
          rows: [
            ['Stale stats (bulk load)', 'Nested Loop', 'est=4 vs actual=48,200', '194,100', '412.6 ms'],
            ['Fresh stats (after ANALYZE)', 'Hash Join', 'est=47,910 vs actual=48,200', '4,820', '28.4 ms'],
          ],
        },
        walkthrough: [
          'Whenever `estimated rows` and `actual rows` differ by 10x–1000x, stop blaming indexes and inspect table statistics first.',
          'With stale stats (`est=4`), Postgres assumed 4 random index probes into `customers` would be cheap — running that loop 48,200 times instead exploded I/O to 194,100 buffers.',
          'After `ANALYZE`, Postgres built an in-memory hash table of `customers` once (`Hash Join`) and streamed `orders` through it in 28.4 ms.',
        ],
      },
    ],
    caseStudy: {
      title: 'Fixing a correlated 2-column selectivity trap that turned a 1.4 ms endpoint into 920 ms',
      scenario: 'An analytics dashboard filtered `events` by both `country = \'US\'` AND `currency = \'USD\'`. Even with fresh `ANALYZE`, Postgres multiplied their probabilities independently (`0.40 * 0.40 = 0.16` instead of `0.40`), misestimating rows by 30x on skewed tenants and picking catastrophic nested loops.',
      metricsBefore: 'Query p95: 920 ms · Row estimate error: 34x off · Disk temp spill in Sort: 18 MB',
      metricsAfter: 'Query p95: 1.4 ms · Row estimate error: 1.04x · Disk temp spill: 0 KB',
      rootCause: 'Standard Postgres statistics assume every column is statistically independent. Correlated columns (`country` + `currency`, or `city` + `zip_code`) fool the planner’s cardinality estimator, leading to wrong join strategies and undersized `work_mem` hash tables.',
      solutionSteps: [
        'Ran `EXPLAIN (ANALYZE, BUFFERS)` and spotted the 34x mismatch between `rows=320` and `actual rows=10,880` on the multi-column filter.',
        'Created extended multivariate statistics (`CREATE STATISTICS`) tracking functional dependencies and MCV combinations between `country` and `currency`.',
        'Ran `ANALYZE events` to populate the extended statistics object.',
        'Verified the new plan chose the right composite index and eliminated disk spills (`Sort Method: external merge Disk`).',
      ],
      solutionCode: `-- Teach the Postgres planner that country and currency are correlated
CREATE STATISTICS stts_events_country_currency (dependencies, mcv)
  ON country, currency
  FROM events;

ANALYZE events;

-- Re-verify estimated rows now match actual rows closely
EXPLAIN (ANALYZE, BUFFERS)
SELECT id, amount_cents
FROM events
WHERE country = 'US' AND currency = 'USD'
ORDER BY created_at DESC
LIMIT 25;`,
    },
    bugHunt: {
      title: 'Why did EXPLAIN ANALYZE just delete 50,000 production rows?!',
      prompt: 'An engineer wanted to inspect the query plan of a cleanup `DELETE` statement on production before running it, so they prefixed it with `EXPLAIN ANALYZE`. Seconds later, customer rows disappeared! Why?',
      brokenCode: `-- Intended only to "preview" the query plan!
EXPLAIN ANALYZE
DELETE FROM invoices
WHERE status = 'draft'
  AND created_at < now() - INTERVAL '30 days';`,
      hint: 'What is the difference between `EXPLAIN` and `EXPLAIN ANALYZE`?',
      whyBroken: '`EXPLAIN` alone only plans the query without executing it. `EXPLAIN ANALYZE` **actually executes the statement** to measure real timings and row counts — so running `EXPLAIN ANALYZE DELETE` commits the deletion unless wrapped in a rolled-back transaction!',
      fixedCode: `-- Always wrap write statements inside BEGIN ... ROLLBACK when profiling!
BEGIN;

EXPLAIN (ANALYZE, BUFFERS)
DELETE FROM invoices
WHERE status = 'draft'
  AND created_at < now() - INTERVAL '30 days';

ROLLBACK;`,
      takeaway: '`EXPLAIN ANALYZE` runs the query for real. Always wrap `INSERT`, `UPDATE`, or `DELETE` plans inside `BEGIN; ... ROLLBACK;` (and prefer testing on a clone or staging).',
    },
    practice: {
      prompt: 'Write the `EXPLAIN` command that executes the query, reports real execution times AND 8 KB page cache/disk I/O statistics (`BUFFERS`), for finding the 10 largest orders for `customer_id = 42`.',
      starterCode: `-- Measure real execution time AND buffer hits/reads
...
SELECT id, total_cents
FROM orders
WHERE customer_id = 42
ORDER BY total_cents DESC
LIMIT 10;`,
      expectedKeywords: ['EXPLAIN', 'ANALYZE', 'BUFFERS', 'SELECT'],
      sampleOutput: `Limit  (actual time=0.041..0.068 rows=10 loops=1)
  Buffers: shared hit=4
  ->  Index Scan using idx_orders_cust_total on orders
        Index Cond: (customer_id = 42)
Execution Time: 0.089 ms`,
      hint: 'Prefix the `SELECT` with `EXPLAIN (ANALYZE, BUFFERS)`.',
      solutionCode: `EXPLAIN (ANALYZE, BUFFERS)
SELECT id, total_cents
FROM orders
WHERE customer_id = 42
ORDER BY total_cents DESC
LIMIT 10;`,
      explanation: 'Combining `ANALYZE` and `BUFFERS` reveals both wall-clock time and exact 8 KB page reads (`shared hit` vs `shared read`), exposing hidden I/O bottlenecks that timing alone can mask.',
    },
    quizzes: [
      {
        question: 'In an EXPLAIN (ANALYZE, BUFFERS) output, what does "Rows Removed by Filter: 950,000" inside a Scan node usually indicate?',
        choices: [
          'AUTOVACUUM deleted 950,000 dead tuples during the query.',
          'PostgreSQL had to read 950,000 rows from the table or index only to discard them after applying the WHERE filter — signaling a missing or poorly ordered index.',
          'The LIMIT clause truncated the output after 950,000 rows.',
        ],
        answer: 1,
        why: 'Rows Removed by Filter counts live tuples fetched and evaluated against a non-indexed Filter predicate before being thrown away. Moving that filter into an Index Cond eliminates the wasted reads.',
      },
      {
        question: 'A plan shows "Index Scan ... actual time=0.05..0.12 rows=3 loops=50000". Roughly how much total time did that node spend?',
        choices: [
          '0.12 ms total across the whole query.',
          'Roughly 6,000 ms (0.12 ms × 50,000 loops), because actual time is reported as an average per loop.',
          '0.05 ms, because only the startup cost matters inside a Nested Loop.',
        ],
        answer: 1,
        why: 'In Postgres EXPLAIN ANALYZE, actual time and actual rows are per-loop averages. Always multiply by loops (0.12 ms × 50,000 ≈ 6 seconds) to find the true hotspot inside Nested Loops.',
      },
    ],
  },
  {
    id: '2.6',
    slug: 'pooling-partitioning-scale',
    title: 'Connection Pooling, Partitioning & Read Replicas',
    subtitle: 'Scale PostgreSQL to tens of thousands of app connections, multi-terabyte time-series tables, read-heavy analytics, and zero-downtime schema migrations.',
    readTime: '15 min',
    analogyTitle: 'A busy restaurant with a host stand, monthly filing cabinets, and photocopy stations',
    analogy: 'Each direct PostgreSQL connection spawns its own heavyweight OS process (~5–10 MB RAM + context switching). Letting 2,000 serverless functions connect directly is like letting 2,000 diners storm into a kitchen built for 40 chefs — everyone trips over each other and nobody gets fed. **PgBouncer** is the host stand multiplexing 2,000 guests cleanly across 40 active kitchen slots per transaction. **Range Partitioning** splits a 5-year receipt pile into monthly drawers so dropping 2024 data is tossing one folder (`DROP TABLE`) instead of erasing 50 million lines. **WAL Streaming Read Replicas** are photocopy desks serving reports without disturbing the main chefs.',
    concepts: [
      {
        name: 'PgBouncer Transaction Pooling',
        plain: 'Place PgBouncer (or Supavisor/RDS Proxy) in `pool_mode = transaction` so 5,000 app connections share 40–100 backend Postgres processes safely.',
        detail: 'Postgres scales CPU throughput best when active backend processes stay near `2x–4x` vCPU cores; thousands of idle or contending connections crush performance via snapshot array scanning and lock contention. In transaction mode, a server connection returns to the pool immediately on `COMMIT`/`ROLLBACK` — meaning session-level features (`SET`, `LISTEN/NOTIFY`, session advisory locks) require care, and PgBouncer 1.21+ now supports protocol-level prepared statements via `max_prepared_statements`.',
        badge: '5,000 clients → 60 backends',
      },
      {
        name: 'Declarative Range Partitioning & Instant Retention',
        plain: 'Split huge append-only tables (`PARTITION BY RANGE (created_at)`) into monthly or daily child tables so queries prune irrelevant months and retention becomes an instant `DROP TABLE`.',
        detail: 'Partitioning keeps active hot indexes small enough to stay in RAM even when total historical data exceeds terabytes. Even better: purging 90-day-old logs with `DELETE` causes massive WAL spikes and vacuum storms, whereas `ALTER TABLE logs DETACH PARTITION logs_2025_11 CONCURRENTLY; DROP TABLE logs_2025_11;` finishes in milliseconds with zero bloat.',
        badge: 'Instant O(1) drops',
      },
      {
        name: 'WAL Streaming Read Replicas & Replication Lag',
        plain: 'Offload heavy reporting, search, and read-mostly endpoints to streaming replicas that continuously replay the primary’s WAL bytes.',
        detail: 'Asynchronous streaming replication adds zero commit latency to the primary, typically lagging by 5–50 ms. Beware **read-after-write consistency**: after a user updates their profile on the primary, routing their immediate next `GET` to a lagging replica can show stale data! Route post-write reads to the primary for a short window or wait for the LSN (`pg_last_wal_replay_lsn()`) to catch up.',
        badge: 'Scale reads horizontally',
      },
      {
        name: 'Zero-Downtime Schema Migrations (Lock Hygiene)',
        plain: 'Always set `lock_timeout` before DDL! In Postgres 11+, `ADD COLUMN ... DEFAULT <const>` is instant, and `NOT NULL` can be added online via a `NOT VALID` check constraint.',
        detail: 'Even a 1 ms `ALTER TABLE` takes an `ACCESS EXCLUSIVE` lock. If a 30-second analytics query is running, `ALTER TABLE` waits behind it — and **every new `SELECT`/`INSERT` queues up behind `ALTER TABLE`**, causing a total outage! Setting `SET lock_timeout = \'2s\'` fails fast instead of blocking traffic. Adding `CHECK (col IS NOT NULL) NOT VALID` + `VALIDATE CONSTRAINT` scans the table under a lighter `SHARE UPDATE EXCLUSIVE` lock that never blocks reads or writes.',
        badge: 'Zero lock-queue outages',
      },
    ],
    examples: [
      {
        title: 'Declarative monthly range partitioning with partition pruning',
        goal: 'Create a time-partitioned `webhook_logs` table where queries only scan the relevant month and old data drops cleanly.',
        code: `CREATE TABLE webhook_logs (
  id           BIGINT GENERATED ALWAYS AS IDENTITY,
  org_id       BIGINT NOT NULL,
  status_code  SMALLINT NOT NULL,
  created_at   TIMESTAMPTZ NOT NULL,
  PRIMARY KEY (id, created_at) -- Partition key MUST be part of PK/UNIQUE
) PARTITION BY RANGE (created_at);

CREATE TABLE webhook_logs_2026_02 PARTITION OF webhook_logs
  FOR VALUES FROM ('2026-02-01 00:00:00+00') TO ('2026-03-01 00:00:00+00');

CREATE TABLE webhook_logs_2026_03 PARTITION OF webhook_logs
  FOR VALUES FROM ('2026-03-01 00:00:00+00') TO ('2026-04-01 00:00:00+00');

-- Index on parent automatically creates matching indexes on every partition
CREATE INDEX idx_webhook_logs_org_time ON webhook_logs (org_id, created_at DESC);

-- Instant, bloat-free retention cleanup when February expires:
ALTER TABLE webhook_logs DETACH PARTITION webhook_logs_2026_02 CONCURRENTLY;
DROP TABLE webhook_logs_2026_02;`,
        outputTable: {
          title: 'Partition pruning effect on 12-month (600M-row) webhook_logs',
          columns: ['query_filter', 'partitions_scanned', 'index_size_touched', 'retention_cleanup'],
          rows: [
            ['Single unpartitioned table', '1 (600M rows)', '18.4 GB', 'DELETE: 42 min + vacuum storm'],
            ['Monthly partitioned + created_at filter', '1 of 12 (50M rows)', '1.5 GB', 'DETACH + DROP: 18 ms'],
          ],
        },
        walkthrough: [
          'Every `PRIMARY KEY` or `UNIQUE` constraint on a partitioned table must include the partition key (`created_at`) so Postgres can enforce uniqueness locally per partition.',
          'Always include the partition key (`created_at >= ...`) in your `WHERE` clause so Postgres prunes untouched months at planning time.',
          '`DETACH PARTITION ... CONCURRENTLY` (Postgres 14+) removes an expired month safely without blocking active reads or writes on other partitions.',
        ],
      },
      {
        title: 'PgBouncer transaction pooling config & live connection audit',
        goal: 'Configure PgBouncer to funnel 4,000 app sockets into 50 Postgres backends and inspect active vs idle backend counts.',
        code: `-- /etc/pgbouncer/pgbouncer.ini (reference config)
-- [pgbouncer]
-- pool_mode = transaction
-- max_client_conn = 4000
-- default_pool_size = 50
-- reserve_pool_size = 10
-- max_prepared_statements = 200   -- Supported in PgBouncer 1.21+

-- Run on Postgres to audit how many backends are active vs sitting idle
SELECT
  state,
  COUNT(*) AS connections,
  MAX(now() - state_change) AS longest_in_state
FROM pg_stat_activity
WHERE datname = current_database()
GROUP BY state
ORDER BY connections DESC;`,
        outputTable: {
          title: 'Healthy connection breakdown behind PgBouncer',
          columns: ['state', 'connections', 'longest_in_state'],
          rows: [
            ['idle', '34', '00:00:12.408'],
            ['active', '16', '00:00:00.019'],
            ['idle in transaction', '0', '00:00:00.000'],
          ],
        },
        walkthrough: [
          'With `pool_mode = transaction`, 4,000 serverless/container clients reuse just 50 server connections, saving gigabytes of RAM and avoiding process scheduler thrashing.',
          'Only 16 connections are simultaneously `active` — right in the sweet spot for an 8-vCPU primary database.',
          'Keep `idle in transaction` at or near `0`; any app doing slow HTTP calls inside an open SQL transaction hogs a precious pooled server connection.',
        ],
      },
      {
        title: 'Zero-downtime NOT NULL migration + replica lag check',
        goal: 'Enforce `NOT NULL` on a 40M-row table without blocking traffic, and monitor streaming replica lag in bytes and milliseconds.',
        code: `-- 1. Safe zero-downtime NOT NULL enforcement with lock_timeout guard
SET lock_timeout = '2s';

-- Instant metadata-only constraint (does NOT scan existing rows!)
ALTER TABLE users
  ADD CONSTRAINT users_email_not_null CHECK (email IS NOT NULL) NOT VALID;

-- Scans table online under SHARE UPDATE EXCLUSIVE (reads & writes continue!)
ALTER TABLE users VALIDATE CONSTRAINT users_email_not_null;

-- Now Postgres sees the validated CHECK and upgrades SET NOT NULL with zero table scan!
ALTER TABLE users ALTER COLUMN email SET NOT NULL;
ALTER TABLE users DROP CONSTRAINT users_email_not_null;

-- 2. Check streaming replica lag from the primary
SELECT
  application_name,
  state,
  pg_wal_lsn_diff(pg_current_wal_lsn(), replay_lsn) AS lag_bytes,
  replay_lag
FROM pg_stat_replication;`,
        outputTable: {
          title: 'pg_stat_replication live lag telemetry',
          columns: ['application_name', 'state', 'lag_bytes', 'replay_lag'],
          rows: [
            ['replica_us_east_1b', 'streaming', '16384', '00:00:00.014'],
            ['replica_analytics_01', 'streaming', '4194304', '00:00:00.285'],
          ],
        },
        walkthrough: [
          'Running `ALTER TABLE users ALTER COLUMN email SET NOT NULL` directly scans the entire table under an `ACCESS EXCLUSIVE` lock, freezing the app; the `NOT VALID` + `VALIDATE CONSTRAINT` two-step keeps the app 100% online.',
          '`SET lock_timeout = \'2s\'` ensures that if a slow report is holding a conflicting lock, the migration aborts cleanly instead of piling up a lock queue behind it.',
          'Monitoring `lag_bytes` and `replay_lag` lets your router automatically fail over read traffic to the primary if an analytics replica falls behind.',
        ],
      },
    ],
    caseStudy: {
      title: 'Surviving a 10x traffic launch by adding PgBouncer and monthly partitioning',
      scenario: 'A consumer finance app launched on Product Hunt and jumped from 120 to 1,400 serverless API workers. Direct Postgres connections hit `max_connections = 500`, throwing `FATAL: sorry, too many clients already`, while a nightly `DELETE` job on a 1.2B-row `telemetry` table stalled checkpoints.',
      metricsBefore: 'Connection errors: 38% of requests · DB RAM: 98% (OOM risk) · Nightly purge: 3.5 hrs + p99 spike to 4.1s',
      metricsAfter: 'Connection errors: 0% (3,200 clients → 45 backends) · DB RAM: 41% · Nightly purge: 22 ms (`DROP TABLE`)',
      rootCause: 'Serverless functions opened dedicated TCP connections per lambda instance, exhausting Postgres’s process limit and wasting 4+ GB of RAM on idle backends. Simultaneously, deleting 40M old telemetry rows nightly generated 35 GB of WAL and flooded `AUTOVACUUM`.',
      solutionSteps: [
        'Deployed PgBouncer in `transaction` pooling mode (`default_pool_size = 45`, `max_client_conn = 5000`) between all serverless workers and Postgres.',
        'Migrated `telemetry` to declarative daily/monthly `PARTITION BY RANGE (recorded_at)` managed by `pg_partman`.',
        'Replaced the nightly `DELETE FROM telemetry WHERE recorded_at < ...` cron with `DETACH PARTITION CONCURRENTLY` + `DROP TABLE`.',
        'Added one WAL streaming read replica dedicated to admin exports and BI dashboards so analytical scans never evicted hot OLTP pages from primary `shared_buffers`.',
      ],
      solutionCode: `-- Declarative partitioned telemetry table for instant retention
CREATE TABLE telemetry (
  id          BIGINT GENERATED ALWAYS AS IDENTITY,
  device_id   BIGINT NOT NULL,
  metric_val  DOUBLE PRECISION NOT NULL,
  recorded_at TIMESTAMPTZ NOT NULL,
  PRIMARY KEY (id, recorded_at)
) PARTITION BY RANGE (recorded_at);

-- Drop expired partition cleanly without DELETE or VACUUM overhead
SET lock_timeout = '2s';
ALTER TABLE telemetry DETACH PARTITION telemetry_2025_12 CONCURRENTLY;
DROP TABLE telemetry_2025_12;`,
    },
    bugHunt: {
      title: 'The 1-millisecond migration that took down production for 4 minutes',
      prompt: 'A team deploys a "tiny" Postgres 16 `ADD COLUMN ... DEFAULT` migration that normally finishes in 2 ms. Instead, every API endpoint freezes for 4 minutes and throws 504 timeouts! Why did a 2 ms metadata change cause an outage?',
      brokenCode: `-- Run without lock_timeout while a 4-minute BI query is reading orders!
ALTER TABLE orders
  ADD COLUMN gift_wrap BOOLEAN NOT NULL DEFAULT false;`,
      hint: 'What happens to incoming `SELECT` and `INSERT` queries while `ALTER TABLE` waits for a long-running reader to finish?',
      whyBroken: 'Even though `ADD COLUMN ... DEFAULT false` is instant in Postgres 11+, it still requires an `ACCESS EXCLUSIVE` lock for 1 ms. Because a 4-minute BI query held an `ACCESS SHARE` lock on `orders`, `ALTER TABLE` queued behind it — and Postgres’s fair lock queue then **blocked every single new `SELECT`, `INSERT`, and `UPDATE`** behind the waiting `ALTER TABLE` for the entire 4 minutes!',
      fixedCode: `-- Always guard DDL with lock_timeout and retry with backoff in your migration runner
SET lock_timeout = '2s';

ALTER TABLE orders
  ADD COLUMN gift_wrap BOOLEAN NOT NULL DEFAULT false;

RESET lock_timeout;`,
      takeaway: 'An instant DDL statement can still cause a lock-queue outage if a long query is running. Always set `lock_timeout = \'2s\'` (and route heavy BI queries to a read replica).',
    },
    practice: {
      prompt: 'Write a zero-downtime migration script that sets a `2s` `lock_timeout`, adds a `NOT VALID` check constraint `orders_currency_not_null` ensuring `currency IS NOT NULL` on `orders`, and then validates it online.',
      starterCode: `-- Guard against lock queues and validate NOT NULL online
...`,
      expectedKeywords: ['lock_timeout', 'NOT VALID', 'VALIDATE CONSTRAINT', 'ALTER TABLE'],
      sampleOutput: `SET
ALTER TABLE
ALTER TABLE
-- 0 blocked reads/writes during 40M-row validation scan`,
      hint: 'Start with `SET lock_timeout = \'2s\';`, add `CHECK (currency IS NOT NULL) NOT VALID`, then run `ALTER TABLE orders VALIDATE CONSTRAINT orders_currency_not_null;`.',
      solutionCode: `SET lock_timeout = '2s';

ALTER TABLE orders
  ADD CONSTRAINT orders_currency_not_null
  CHECK (currency IS NOT NULL) NOT VALID;

ALTER TABLE orders
  VALIDATE CONSTRAINT orders_currency_not_null;`,
      explanation: '`NOT VALID` enforces the check on all new writes immediately without scanning old rows, and `VALIDATE CONSTRAINT` scans historical rows under a `SHARE UPDATE EXCLUSIVE` lock that allows concurrent reads and writes.',
    },
    quizzes: [
      {
        question: 'Why does PgBouncer in transaction pooling mode dramatically improve PostgreSQL stability under 2,000+ serverless app instances?',
        choices: [
          'It caches SQL SELECT results in Redis so Postgres never executes queries.',
          'It multiplexes thousands of short-lived client connections onto a small fixed pool of Postgres backend processes, preventing RAM exhaustion and CPU/lock contention.',
          'It automatically converts all SQL tables into range-partitioned tables.',
        ],
        answer: 1,
        why: 'Each direct Postgres connection forks a separate backend process with its own memory and snapshot overhead. Transaction pooling returns server backends to the pool on every COMMIT, letting dozens of backends serve thousands of clients.',
      },
      {
        question: 'What is the biggest operational advantage of range-partitioning a 500M-row log table by created_at when expiring 90-day-old data?',
        choices: [
          'You can detach and DROP an expired month’s partition in milliseconds with zero dead tuples or VACUUM overhead.',
          'Partitioned tables automatically compress rows 10x smaller than regular tables.',
          'Partitioned tables never require indexes for WHERE filters.',
        ],
        answer: 0,
        why: 'Bulk DELETEs rewrite millions of tuples, flood WAL, and trigger massive autovacuum cycles. Dropping an expired partition unlinks its files in O(1) time with zero table bloat.',
      },
    ],
  },
]
