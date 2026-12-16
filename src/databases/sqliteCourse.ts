import type {DbLesson} from './types'

export const sqliteLessons: DbLesson[] = [
  {
    id: '3.1',
    slug: 'single-file-architecture',
    title: 'In-Process Architecture & Single-File Internals',
    subtitle: 'Why running the database library inside your app turns 50 SQL queries into a 2-millisecond function call.',
    readTime: '9 min',
    analogyTitle: 'A workbench binder vs. calling a warehouse across town',
    analogy:
      'A client-server database like PostgreSQL is a staffed warehouse across town: even grabbing one bolt requires dialing the phone (TCP), waiting for a clerk to walk the aisle, and shipping it back across the street. SQLite is a precision organizer binder sitting right on your desk. Your code opens the binder directly with a C function call—no network socket, no separate server process, no serialization over the wire. Flipping to 50 different tabs in your own binder takes less time than making a single phone call across town.',
    concepts: [
      {
        name: 'In-Process Library (Zero Network Hops)',
        plain: 'SQLite is not a server you connect to over TCP—it is a compiled C library linked directly into your app process.',
        detail:
          'Every query is a local function call reading pages from the OS file cache instead of crossing a TCP loopback or LAN socket. A warm point-lookup takes ~0.03–0.05 ms instead of 0.5–2.0 ms of network round-trip latency, which completely changes what query patterns are fast.',
        badge: '~0.05 ms reads',
      },
      {
        name: 'Single-File 4 KB B-Tree Page Layout',
        plain: 'Your entire database—tables, indexes, triggers, and schema—lives inside one portable `.db` file sliced into fixed 4 KB pages.',
        detail:
          'Page 1 begins with a 100-byte file header (`SQLite format 3\\0`) followed by the root of `sqlite_schema`. Table data lives in B+Trees keyed by 64-bit `rowid`, where leaf pages hold row payloads and interior pages hold only keys and child page numbers, so finding 1 row among 10 million takes just 3–4 page hops.',
        badge: '4096-byte pages',
      },
      {
        name: 'Why 50 Queries Run in ~2 ms',
        plain: 'The dreaded "N+1 query problem" is mostly a network round-trip problem—when latency is 0.04 ms, dozens of small queries are cheap.',
        detail:
          'In a client-server database, 50 sequential queries × 1.5 ms RTT = 75 ms wasted on the wire alone. In SQLite, 50 indexed lookups against warm OS page cache finish in ~2 ms total. Even sqlite.org routinely runs 200+ queries per HTTP request with sub-10 ms response times.',
        badge: 'Zero RTT tax',
      },
      {
        name: 'Instant `:memory:` Databases for Tests',
        plain: 'Opening `:memory:` creates a full, private SQLite database in RAM with zero disk I/O that vanishes the instant the connection closes.',
        detail:
          'Because `:memory:` runs the exact same SQL parser, query planner, constraints, and triggers as your on-disk `.db` file, you can spin up a fresh isolated database per unit test in <0.5 ms—no Docker containers, no shared test fixtures, and no flaky state leaking between specs.',
        badge: '<0.5 ms test DB',
      },
    ],
    examples: [
      {
        title: 'Inspecting the Single-File Page Architecture',
        goal: 'Query SQLite internal metadata to see page size, file page count, and where each table and index B-tree starts inside one `.db` file.',
        code: `-- Inspect physical storage parameters of app.db
PRAGMA page_size;
PRAGMA page_count;
PRAGMA freelist_count;

-- Every table and index has a rootpage inside the same single file
SELECT type, name, tbl_name, rootpage
FROM sqlite_schema
WHERE type IN ('table', 'index')
ORDER BY rootpage;`,
        outputTable: {
          title: 'sqlite_schema B-Tree Root Pages (page_size = 4096)',
          columns: ['type', 'name', 'tbl_name', 'rootpage'],
          rows: [
            ['table', 'users', 'users', '2'],
            ['index', 'sqlite_autoindex_users_1', 'users', '3'],
            ['table', 'notes', 'notes', '4'],
            ['index', 'idx_notes_user_updated', 'notes', '5'],
          ],
        },
        walkthrough: [
          'Page 1 is reserved for the 100-byte database header plus the `sqlite_schema` catalog itself, so your first user table starts on `rootpage = 2`.',
          'Both tables (`users`, `notes`) and secondary indexes (`idx_notes_user_updated`) are separate B-trees interleaved inside the exact same `.db` file—copying one file copies the whole database.',
          '`page_count × page_size` gives the exact file size on disk, while `freelist_count` tells you how many deleted pages are waiting to be reused or reclaimed with `VACUUM`.',
        ],
      },
      {
        title: 'Measuring 50 Indexed Queries in One Local Request',
        goal: 'See how SQLite executes a page-assembly workload (1 user + 10 projects + 40 task counts) without paying a single network round-trip.',
        code: `-- Create a compact schema with a composite covering index
CREATE TABLE projects (
  id       INTEGER PRIMARY KEY,
  owner_id INTEGER NOT NULL,
  name     TEXT NOT NULL
);

CREATE TABLE tasks (
  id         INTEGER PRIMARY KEY,
  project_id INTEGER NOT NULL,
  done       INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX idx_tasks_proj_done ON tasks(project_id, done);

-- Verify each small lookup hits only the index B-tree (no table scan)
EXPLAIN QUERY PLAN
SELECT COUNT(*) FROM tasks WHERE project_id = 14 AND done = 0;`,
        outputTable: {
          title: 'In-Process Query Plan & 50-Query Budget',
          columns: ['metric', 'sqlite_in_process', 'remote_db_1_5ms_rtt'],
          rows: [
            ['Query plan', 'SEARCH tasks USING COVERING INDEX idx_tasks_proj_done', 'Index Only Scan'],
            ['1 lookup latency', '0.04 ms (OS page cache)', '1.55 ms (TCP + scan)'],
            ['50 sequential queries', '~2.1 ms total', '~77.5 ms total'],
          ],
        },
        walkthrough: [
          '`USING COVERING INDEX` means SQLite counts matching entries straight from `idx_tasks_proj_done` leaf pages without ever reading the `tasks` table pages.',
          'Because there is no TCP socket or wire protocol, each prepared query costs ~40 microseconds of CPU time rather than ~1.5 ms of network wait.',
          'You still want proper indexes (a full table scan over 1M rows is slow anywhere), but you no longer need contorted mega-JOINs purely to dodge network round-trips.',
        ],
      },
      {
        title: 'Zero-Flake Test Isolation with `:memory:` Connections',
        goal: 'Bootstrap a fresh, schema-identical in-memory SQLite database per test case using Node `better-sqlite3` (or `node:sqlite`).',
        code: `import Database from 'better-sqlite3'

function createTestDb() {
  // Private RAM-only database: created in ~0.3 ms, gone on .close()
  const db = new Database(':memory:')
  db.exec(\`
    CREATE TABLE invoices (
      id     INTEGER PRIMARY KEY,
      email  TEXT NOT NULL,
      cents  INTEGER NOT NULL CHECK (cents > 0)
    );
  \`)
  return db
}

// Each parallel test gets an isolated database with zero disk cleanup
const db = createTestDb()
const insert = db.prepare('INSERT INTO invoices (email, cents) VALUES (?, ?)')
insert.run('ada@codesketch.dev', 4900)
const row = db.prepare('SELECT id, email, cents FROM invoices').get()`,
        outputTable: {
          title: 'Isolated `:memory:` Test Row',
          columns: ['id', 'email', 'cents'],
          rows: [['1', 'ada@codesketch.dev', '4900']],
        },
        walkthrough: [
          'Every call to `new Database(\':memory:\')` allocates an independent in-RAM database—two concurrent tests can never collide on rows or primary keys.',
          'Constraints like `CHECK (cents > 0)` and real SQL query plans execute identically to production, catching real SQL bugs that hand-written mocks miss.',
          'Calling `db.close()` immediately frees all memory with no temporary files left behind on CI runners.',
        ],
      },
    ],
    caseStudy: {
      title: 'Cutting Dashboard Latency 18x by Moving Read-Heavy Catalog Data In-Process',
      scenario:
        'A documentation and component-gallery SaaS rendered each page by issuing 64 small queries (breadcrumbs, permissions, tags, related guides, version metadata) to a managed cloud database in the same region. Even though every query was indexed, p95 page generation sat at 142 ms and spiked to 380 ms during traffic bursts.',
      metricsBefore: 'p95 render: 142 ms (64 queries × ~1.8 ms network RTT + connection-pool queueing)',
      metricsAfter: 'p95 render: 7.8 ms (64 in-process SQLite queries in 2.6 ms + 5.2 ms HTML render)',
      rootCause:
        'The database CPU was only 8% busy—over 85% of request latency was pure TCP round-trip time and connection-pool checkout overhead multiplied across 64 sequential queries.',
      solutionSteps: [
        'Compiled the read-heavy catalog snapshot into a single 48 MB SQLite `.db` file stored on the app server’s local NVMe disk.',
        'Opened one persistent read connection per worker process with `PRAGMA mmap_size = 268435456` so hot B-tree pages stayed memory-mapped.',
        'Kept the clean, readable helper queries instead of rewriting everything into brittle 9-table JOINs, verifying each helper used a covering index via `EXPLAIN QUERY PLAN`.',
        'Ran the entire 420-test integration suite against `:memory:` databases, shrinking CI time from 4m 10s to 11 seconds.',
      ],
      solutionCode: `// Open once at process startup — reuse the handle across requests
import Database from 'better-sqlite3'

export const catalogDb = new Database('/var/lib/app/catalog.db', {
  readonly: true,
  fileMustExist: true,
})

// Map up to 256 MiB directly into process address space for ~0.03 ms reads
catalogDb.pragma('mmap_size = 268435456')
catalogDb.pragma('temp_store = MEMORY')

const getGuide = catalogDb.prepare('SELECT id, title, body FROM guides WHERE slug = ?')
const getTags  = catalogDb.prepare('SELECT tag FROM guide_tags WHERE guide_id = ?')

export function loadGuidePage(slug: string) {
  const guide = getGuide.get(slug) as {id: number; title: string; body: string} | undefined
  if (!guide) return null
  const tags = getTags.all(guide.id)
  return {guide, tags}
}`,
    },
    bugHunt: {
      title: 'The Disappearing `:memory:` Tables',
      prompt:
        'A developer switched their test helpers to `:memory:` SQLite to speed up CI, but every test immediately crashes with `SqliteError: no such table: users` even though `setupSchema()` just succeeded on the previous line. Spot the bug.',
      brokenCode: `import Database from 'better-sqlite3'

function openDb() {
  return new Database(':memory:')
}

export function setupSchema() {
  const db = openDb()
  db.exec('CREATE TABLE users (id INTEGER PRIMARY KEY, email TEXT NOT NULL)')
  db.close()
}

export function createUser(email: string) {
  const db = openDb()
  return db.prepare('INSERT INTO users (email) VALUES (?)').run(email)
}`,
      hint: 'Ask yourself what happens to the lifetime and identity of `:memory:` every time `new Database(\':memory:\')` is called.',
      whyBroken:
        'Each `new Database(\':memory:\')` call creates a brand-new, private, empty database in RAM—and `db.close()` destroys it immediately. So `setupSchema()` builds `users` in one temporary database and throws it away, while `createUser()` opens a second, completely empty `:memory:` database.',
      fixedCode: `import Database from 'better-sqlite3'

export function createTestDb() {
  const db = new Database(':memory:')
  db.exec('CREATE TABLE users (id INTEGER PRIMARY KEY, email TEXT NOT NULL)')
  return db
}

export function createUser(db: Database.Database, email: string) {
  return db.prepare('INSERT INTO users (email) VALUES (?)').run(email)
}

// Usage in test: share ONE handle for the life of the test, then close it
const db = createTestDb()
createUser(db, 'grace@codesketch.dev')
db.close()`,
      takeaway:
        'Always pass and reuse one open SQLite connection handle instead of opening and closing per query—for `:memory:` it prevents wiping your DB, and for file DBs it keeps your prepared statements and page cache warm.',
    },
    practice: {
      prompt:
        'Write SQLite SQL to: (1) check the database `page_size` and `page_count`, (2) create a `bookmarks` table (`id`, `url`, `tag`), (3) add a covering index on `(tag, url)`, and (4) inspect the query plan for selecting `url` filtered by `tag = \'sqlite\'`.',
      starterCode: `-- 1. Inspect file page settings
PRAGMA ...;
PRAGMA ...;

-- 2. Create bookmarks table
CREATE TABLE bookmarks (
  ...
);

-- 3. Add covering index on (tag, url)
CREATE INDEX ...;

-- 4. Verify the query plan uses the covering index
EXPLAIN QUERY PLAN
SELECT url FROM bookmarks WHERE tag = 'sqlite';`,
      expectedKeywords: ['PRAGMA', 'page_size', 'page_count', 'CREATE TABLE', 'CREATE INDEX', 'EXPLAIN QUERY PLAN'],
      sampleOutput: `page_size: 4096 | page_count: 3
QUERY PLAN: SEARCH bookmarks USING COVERING INDEX idx_bookmarks_tag_url (tag=?)`,
      hint: 'Use `PRAGMA page_size;` and `PRAGMA page_count;`, define `CREATE INDEX idx_bookmarks_tag_url ON bookmarks(tag, url);`, and prefix your `SELECT` with `EXPLAIN QUERY PLAN`.',
      solutionCode: `PRAGMA page_size;
PRAGMA page_count;

CREATE TABLE bookmarks (
  id  INTEGER PRIMARY KEY,
  url TEXT NOT NULL,
  tag TEXT NOT NULL
);

CREATE INDEX idx_bookmarks_tag_url ON bookmarks(tag, url);

EXPLAIN QUERY PLAN
SELECT url FROM bookmarks WHERE tag = 'sqlite';`,
      explanation:
        'Putting `(tag, url)` in the index lets SQLite satisfy both `WHERE tag = \'sqlite\'` and `SELECT url` directly from the index B-tree pages (`USING COVERING INDEX`) in ~0.04 ms without touching the table pages.',
    },
    quizzes: [
      {
        question: 'Why can a web app backed by SQLite execute 50 small indexed queries per page in ~2 ms, whereas the same pattern over a remote Postgres server often takes 60–100 ms?',
        choices: [
          'SQLite runs in-process as a library with zero TCP network round-trips per query.',
          'SQLite skips B-tree lookups and stores every table as a flat unsorted CSV in RAM.',
          'SQLite automatically batches all 50 queries into a single parallel GPU thread.',
        ],
        answer: 0,
        why: 'Eliminating the ~1–2 ms TCP round-trip per query means 50 warm indexed reads cost ~50 × 0.04 ms ≈ 2 ms instead of waiting on network latency 50 times.',
      },
      {
        question: 'Inside a single SQLite `.db` file (default 4 KB page size), what lives on Page 1?',
        choices: [
          'Only the temporary rollback journal frames.',
          'The 100-byte database header followed by the root of `sqlite_schema`.',
          'A copy of every secondary index concatenated together.',
        ],
        answer: 1,
        why: 'Page 1 always starts with the 100-byte SQLite format header (containing page size, encoding, and `user_version`) followed immediately by the B-tree root for `sqlite_schema`.',
      },
    ],
  },

  {
    id: '3.2',
    slug: 'wal-mode-and-pragmas',
    title: 'WAL Mode & Essential Production PRAGMAs',
    subtitle: 'Flip SQLite from conservative 2000s defaults into a fast, concurrent production engine with six lines of configuration.',
    readTime: '10 min',
    analogyTitle: 'Sticky-note amendment log vs. locking the whole ledger book',
    analogy:
      'In SQLite’s default rollback-journal mode, whenever one clerk edits a ledger, they lock the entire book shut so nobody can read until the rewrite finishes. In WAL (Write-Ahead Logging) mode, the main ledger stays open on the table for every reader while the writer jots new changes onto an append-only notepad beside it (`-wal`). Readers keep reading a clean snapshot without waiting, and every few hundred pages a librarian neatly copies the notepad back into the main book (checkpointing).',
    concepts: [
      {
        name: 'WAL Mode (`journal_mode = WAL`)',
        plain: 'Writers append changed pages to a sidecar `-wal` file instead of overwriting the main `.db` file, letting readers and one writer run simultaneously.',
        detail:
          'WAL mode creates two temporary companion files next to `app.db`: `app.db-wal` (append-only frames) and `app.db-shm` (a memory-mapped shared-memory hash index so readers locate the latest frame in O(1)). Unlike most PRAGMAs, `journal_mode = WAL` is persisted in the database header once set.',
        badge: 'Concurrent reads + writes',
      },
      {
        name: '`synchronous = NORMAL` & `busy_timeout`',
        plain: '`synchronous = NORMAL` cuts fsync overhead in WAL mode without risking corruption, and `busy_timeout = 5000` makes writers wait politely instead of failing instantly.',
        detail:
          'With `WAL` + `NORMAL`, SQLite syncs the WAL only on checkpoints rather than every commit—it can never corrupt the database on crash, though the last fraction of a second of commits could roll back on sudden power loss. `busy_timeout = 5000` instructs SQLite to retry for up to 5 seconds when another connection holds the write lock instead of throwing `SQLITE_BUSY` immediately.',
        badge: 'Zero instant BUSY',
      },
      {
        name: '`foreign_keys = ON` (Per-Connection Gotcha!)',
        plain: 'SQLite ignores `FOREIGN KEY` constraints unless you explicitly enable `PRAGMA foreign_keys = ON` on every connection you open.',
        detail:
          'For backward compatibility with schemas created before SQLite 3.6.19 (2009), foreign-key enforcement defaults to `OFF` and is NOT stored in the database file. Every connection factory must run `PRAGMA foreign_keys = ON;` right after opening the handle.',
        badge: 'Per-connection required',
      },
      {
        name: 'Cache Sizing & WAL Checkpointing',
        plain: '`PRAGMA cache_size = -64000` dedicates ~64 MB of RAM to hot pages, while checkpoints merge `-wal` frames back into the main `.db` file.',
        detail:
          'A negative `cache_size` specifies kibibytes (`-64000` ≈ 64 MiB); a positive number specifies page count. SQLite auto-checkpoints every 1,000 WAL pages (~4 MB), but a forgotten long-running read transaction pins an old snapshot and prevents the WAL from resetting—causing `-wal` to grow gigabytes until readers finish and a checkpoint runs.',
        badge: 'Watch WAL growth',
      },
    ],
    examples: [
      {
        title: 'The Production SQLite Connection Bootstrap',
        goal: 'Apply the essential production PRAGMAs on every connection startup and verify each active setting.',
        code: `-- Persistent (stored in .db header, safe to run idempotently)
PRAGMA journal_mode = WAL;

-- Per-connection settings (run every time you open a handle)
PRAGMA synchronous = NORMAL;
PRAGMA foreign_keys = ON;
PRAGMA busy_timeout = 5000;
PRAGMA cache_size = -64000;      -- ~64 MiB page cache
PRAGMA temp_store = MEMORY;

-- Verify the live configuration
SELECT
  (SELECT journal_mode FROM pragma_journal_mode) AS journal_mode,
  (SELECT synchronous  FROM pragma_synchronous)  AS synchronous,
  (SELECT foreign_keys FROM pragma_foreign_keys) AS foreign_keys,
  (SELECT timeout      FROM pragma_busy_timeout) AS busy_timeout_ms,
  (SELECT cache_size   FROM pragma_cache_size)   AS cache_size_kib;`,
        outputTable: {
          title: 'Verified Production PRAGMA State',
          columns: ['journal_mode', 'synchronous', 'foreign_keys', 'busy_timeout_ms', 'cache_size_kib'],
          rows: [['wal', '1 (NORMAL)', '1 (ON)', '5000', '-64000']],
        },
        walkthrough: [
          'SQLite exposes most PRAGMAs as table-valued functions (`pragma_journal_mode`, `pragma_foreign_keys`), letting you inspect all active settings in one startup health check.',
          '`synchronous = 1` corresponds to `NORMAL` (`0 = OFF`, `1 = NORMAL`, `2 = FULL`, `3 = EXTRA`); paired with `WAL`, it multiplies write throughput dramatically.',
          'Running these 6 lines in a single shared `openDatabase()` helper guarantees no background worker or API route ever opens an unconfigured handle.',
        ],
      },
      {
        title: 'Watching WAL Frames & Running an Explicit Checkpoint',
        goal: 'Inspect how many pages sit in `-wal` and merge + truncate the WAL cleanly during maintenance or graceful shutdown.',
        code: `-- Check current auto-checkpoint threshold (default: 1000 pages ≈ 4 MB)
PRAGMA wal_autocheckpoint;

-- Merge committed WAL frames back into app.db and shrink app.db-wal to 0 bytes
PRAGMA wal_checkpoint(TRUNCATE);`,
        outputTable: {
          title: 'PRAGMA wal_checkpoint(TRUNCATE) Result',
          columns: ['busy', 'log_pages', 'checkpointed_pages'],
          rows: [['0', '0', '0']],
        },
        walkthrough: [
          '`busy = 0` confirms no active reader blocked the truncation; if `busy = 1`, a long-lived read transaction was still holding an older WAL snapshot.',
          'During normal traffic, SQLite runs `PASSIVE` checkpoints automatically every 1,000 pages without blocking anyone—you rarely need manual checkpoints except on clean shutdown or before copying files.',
          'Never delete `-wal` or `-shm` files by hand while a database is open or uncheckpointed—doing so permanently destroys uncommitted or uncheckpointed transactions!',
        ],
      },
      {
        title: 'Verifying `foreign_keys = ON` Blocks Orphan Rows',
        goal: 'Demonstrate the exact behavior difference before and after enabling `PRAGMA foreign_keys = ON`.',
        code: `PRAGMA foreign_keys = ON;

CREATE TABLE teams (
  id   INTEGER PRIMARY KEY,
  name TEXT NOT NULL
);

CREATE TABLE members (
  id      INTEGER PRIMARY KEY,
  team_id INTEGER NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
  email   TEXT NOT NULL
);

INSERT INTO teams (id, name) VALUES (1, 'Core');
INSERT INTO members (team_id, email) VALUES (1, 'lin@codesketch.dev');

-- Rejected immediately because team_id = 999 does not exist:
-- INSERT INTO members (team_id, email) VALUES (999, 'ghost@codesketch.dev');
-- Error: FOREIGN KEY constraint failed

DELETE FROM teams WHERE id = 1;
SELECT COUNT(*) AS remaining_members FROM members;`,
        outputTable: {
          title: 'Post-CASCADE Integrity Check',
          columns: ['remaining_members'],
          rows: [['0']],
        },
        walkthrough: [
          'With `foreign_keys = ON`, inserting `team_id = 999` raises `SQLITE_CONSTRAINT_FOREIGNKEY` before the bad row can ever enter the table.',
          '`ON DELETE CASCADE` also relies on `foreign_keys = ON`—if that PRAGMA is off, deleting team `1` silently leaves orphan rows behind in `members`.',
          'Because `foreign_keys` is per-connection, always run a startup assertion (`if (!db.pragma(\'foreign_keys\', {simple: true})) throw ...`) in production.',
        ],
      },
    ],
    caseStudy: {
      title: 'Eliminating `SQLITE_BUSY` 500 Errors on a High-Traffic Webhook Service',
      scenario:
        'A billing webhook processor built on a single VPS with SQLite began returning HTTP 500 `SQLITE_BUSY: database is locked` whenever Stripe delivered bursts of 20+ webhooks per second while the admin dashboard ran reporting queries.',
      metricsBefore: '8.4% HTTP 500 error rate during webhook bursts; p99 write latency: 620 ms (failures)',
      metricsAfter: '0.00% `SQLITE_BUSY` errors across 50,000 burst webhooks; p99 write latency: 6.4 ms',
      rootCause:
        'The database was left in default `DELETE` journal mode with `busy_timeout = 0`. Every dashboard `SELECT` blocked incoming webhook `INSERT`s, and concurrent webhook handlers immediately threw `SQLITE_BUSY` on the very first millisecond of lock contention.',
      solutionSteps: [
        'Switched the database to `PRAGMA journal_mode = WAL` so dashboard reads never blocked webhook writes.',
        'Configured `PRAGMA busy_timeout = 5000` and `PRAGMA synchronous = NORMAL` on every opened connection.',
        'Added `PRAGMA foreign_keys = ON` and `PRAGMA cache_size = -64000` to the shared connection factory.',
        'Monitored `-wal` size via a lightweight `/health` metric and ensured dashboard reads closed cursors promptly so auto-checkpoints stayed under 8 MB.',
      ],
      solutionCode: `import Database from 'better-sqlite3'

export function openAppDb(filePath: string) {
  const db = new Database(filePath)
  db.pragma('journal_mode = WAL')
  db.pragma('synchronous = NORMAL')
  db.pragma('foreign_keys = ON')
  db.pragma('busy_timeout = 5000')
  db.pragma('cache_size = -64000')
  db.pragma('temp_store = MEMORY')

  // Guard rail: verify WAL + foreign_keys are truly active
  if (db.pragma('journal_mode', {simple: true}) !== 'wal') {
    throw new Error('Failed to enable SQLite WAL mode')
  }
  if (db.pragma('foreign_keys', {simple: true}) !== 1) {
    throw new Error('Failed to enable SQLite foreign_keys')
  }
  return db
}`,
    },
    bugHunt: {
      title: 'The "Silent Orphan Rows & Random Lockouts" Connection Setup',
      prompt:
        'An API server runs `PRAGMA foreign_keys = ON` inside its one-time migration script, then serves requests with plain `new Database(dbPath)` handles. In production, deleting a customer leaves orphan orders behind AND concurrent POST requests crash with `SQLITE_BUSY`. Find both bugs.',
      brokenCode: `// migrate.ts (runs once on deploy)
const migDb = new Database('/data/app.db')
migDb.pragma('foreign_keys = ON')
migDb.exec(\`
  CREATE TABLE IF NOT EXISTS customers (id INTEGER PRIMARY KEY, name TEXT);
  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY,
    customer_id INTEGER REFERENCES customers(id) ON DELETE CASCADE
  );
\`)
migDb.close()

// server.ts (handles live HTTP traffic)
export const db = new Database('/data/app.db')
// No PRAGMAs set here — developer assumed migrate.ts persisted them!`,
      hint: 'Which PRAGMAs are persisted in the `.db` file header versus reset to defaults on every new connection?',
      whyBroken:
        '1) `PRAGMA foreign_keys = ON` is **per-connection**, not stored in the file—so `server.ts` opens with `foreign_keys = OFF`, silently ignoring `ON DELETE CASCADE` and allowing invalid `customer_id`s. 2) Neither file enabled `journal_mode = WAL` or `busy_timeout`, so reads block writes and writers fail immediately with `SQLITE_BUSY`.',
      fixedCode: `// db.ts — single shared factory used by BOTH migrations and server
import Database from 'better-sqlite3'

export function openDb(path = '/data/app.db') {
  const db = new Database(path)
  db.pragma('journal_mode = WAL')    // Persisted in header, idempotent
  db.pragma('synchronous = NORMAL')  // Per-connection
  db.pragma('foreign_keys = ON')     // Per-connection!
  db.pragma('busy_timeout = 5000')   // Per-connection!
  db.pragma('cache_size = -64000')   // Per-connection (~64 MiB)
  return db
}`,
      takeaway:
        'Only `journal_mode = WAL` persists in the database file; `foreign_keys`, `busy_timeout`, `synchronous`, and `cache_size` must be applied on every new connection.',
    },
    practice: {
      prompt:
        'Write a SQLite startup PRAGMA block that enables WAL mode, sets `NORMAL` durability, enforces foreign keys, configures a 5-second busy timeout, sets a ~64 MiB page cache, and then runs a `TRUNCATE` WAL checkpoint.',
      starterCode: `-- Configure SQLite for concurrent production traffic
PRAGMA ...;
PRAGMA ...;
PRAGMA ...;
PRAGMA ...;
PRAGMA ...;

-- Checkpoint and truncate the WAL file
PRAGMA ...;`,
      expectedKeywords: ['journal_mode', 'WAL', 'synchronous', 'NORMAL', 'foreign_keys', 'busy_timeout', 'cache_size', 'wal_checkpoint'],
      sampleOutput: `journal_mode: wal | busy: 0, log: 0, checkpointed: 0`,
      hint: 'Remember: negative `cache_size` values are in kibibytes (`-64000` ≈ 64 MiB), and `busy_timeout` is in milliseconds (`5000`).',
      solutionCode: `PRAGMA journal_mode = WAL;
PRAGMA synchronous = NORMAL;
PRAGMA foreign_keys = ON;
PRAGMA busy_timeout = 5000;
PRAGMA cache_size = -64000;

PRAGMA wal_checkpoint(TRUNCATE);`,
      explanation:
        'Together, these PRAGMAs allow non-blocking concurrent reads alongside writes, eliminate instant `SQLITE_BUSY` errors, enforce relational integrity, keep hot B-tree pages in RAM, and cleanly reset the `-wal` file when checkpointed.',
    },
    quizzes: [
      {
        question: 'Which PRAGMA must be executed on EVERY newly opened SQLite connection because it is NOT persisted in the database file?',
        choices: [
          'PRAGMA page_size = 4096;',
          'PRAGMA journal_mode = WAL;',
          'PRAGMA foreign_keys = ON;',
        ],
        answer: 2,
        why: '`journal_mode = WAL` and `page_size` are saved inside the `.db` file header, whereas `foreign_keys = ON` resets to `OFF` on every new connection.',
      },
      {
        question: 'What can cause a SQLite `-wal` file to grow indefinitely to gigabytes even though `wal_autocheckpoint` is enabled?',
        choices: [
          'A forgotten long-running read transaction holding open an old WAL snapshot.',
          'Setting `PRAGMA synchronous = NORMAL` instead of `FULL`.',
          'Having more than 3 indexes on the same table.',
        ],
        answer: 0,
        why: 'SQLite cannot overwrite WAL frames that an active reader might still need; keeping read transactions short allows auto-checkpoints to recycle the `-wal` file continuously.',
      },
    ],
  },

  {
    id: '3.3',
    slug: 'strict-tables-and-migrations',
    title: 'Type Affinity, STRICT Tables & Schema Migrations',
    subtitle: 'Understand SQLite’s 5 dynamic storage classes, lock down columns with STRICT tables, and ship safe zero-downtime migrations.',
    readTime: '10 min',
    analogyTitle: 'Labeled bins vs. spring-loaded coin sorters',
    analogy:
      'Classic SQLite tables are like labeled cardboard bins: a bin labeled "Coins" politely suggests you drop coins in, and if you hand it `"50"` on a slip of paper it converts it to a coin—but if someone tosses a banana inside, it shrugs and stores the banana anyway. Adding `STRICT` turns that bin into a mechanical coin sorter: anything that is not a genuine coin gets rejected at the slot before it can jam your accounting.',
    concepts: [
      {
        name: 'SQLite’s 5 Storage Classes',
        plain: 'Every individual value stored in SQLite has one of exactly 5 concrete types: `NULL`, `INTEGER`, `REAL`, `TEXT`, or `BLOB`.',
        detail:
          'SQLite has no separate native `BOOLEAN` or `TIMESTAMP` storage class: booleans are stored as `INTEGER` (`0` or `1`), and timestamps are stored as either ISO-8601 UTC `TEXT` (`\'2026-12-16T10:00:00Z\'`, which sorts lexicographically!) or Unix epoch `INTEGER` seconds/milliseconds.',
        badge: '5 storage classes',
      },
      {
        name: 'Type Affinity vs. `STRICT` Tables',
        plain: 'Legacy tables use flexible Type Affinity that quietly stores text inside an `INTEGER` column; `STRICT` tables (SQLite 3.37+) enforce real types.',
        detail:
          'With `CREATE TABLE (...) STRICT;`, columns must declare one of `INT`, `INTEGER`, `REAL`, `TEXT`, `BLOB`, or `ANY`. Inserting `\'free\'` into an `INTEGER` column immediately fails with `SQLITE_CONSTRAINT_DATATYPE` instead of corrupting downstream `SUM()` or `ORDER BY` queries.',
        badge: 'SQLite 3.37+ STRICT',
      },
      {
        name: 'Versioned Migrations with `PRAGMA user_version`',
        plain: 'SQLite reserves a 32-bit integer inside the file header (`PRAGMA user_version`) specifically for tracking your schema migration version.',
        detail:
          'You don’t even need a separate migrations table to start: read `PRAGMA user_version`, run every pending migration step inside a transaction, and bump `PRAGMA user_version = N` in the same transaction so the schema change and version bump succeed or roll back atomically.',
        badge: 'Built-in version slot',
      },
      {
        name: 'The Safe 12-Step Table Rebuild Pattern',
        plain: 'When a migration changes a column type, adds `STRICT`, or modifies constraints beyond `ALTER TABLE`, rebuild the table cleanly inside a transaction.',
        detail:
          'SQLite’s `ALTER TABLE` supports adding/renaming/dropping columns, but not altering column constraints in place. The safe pattern disables `foreign_keys` outside the transaction, begins `IMMEDIATE`, creates `tbl_new`, copies rows, drops `tbl`, renames `tbl_new` → `tbl`, recreates indexes/triggers, runs `PRAGMA foreign_key_check`, commits, and re-enables `foreign_keys`.',
        badge: 'Atomic table rebuild',
      },
    ],
    examples: [
      {
        title: 'Catching Bad Data Early with `STRICT` + `CHECK`',
        goal: 'Contrast legacy Type Affinity with a `STRICT` table that rejects malformed types and invalid states.',
        code: `-- STRICT enforces real column datatypes at write time
CREATE TABLE products (
  id         INTEGER PRIMARY KEY,
  sku        TEXT NOT NULL UNIQUE,
  price_cents INTEGER NOT NULL CHECK (price_cents >= 0),
  in_stock   INTEGER NOT NULL DEFAULT 1 CHECK (in_stock IN (0, 1)),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
) STRICT;

INSERT INTO products (sku, price_cents) VALUES ('SKU-101', 2900);

-- In a legacy non-STRICT table, this would silently succeed as TEXT!
-- In a STRICT table, it fails cleanly with:
-- Error: cannot store TEXT value in INTEGER column products.price_cents
-- INSERT INTO products (sku, price_cents) VALUES ('SKU-102', 'free');

SELECT sku, price_cents, typeof(price_cents) AS storage_class, created_at
FROM products;`,
        outputTable: {
          title: 'Verified STRICT Storage Classes',
          columns: ['sku', 'price_cents', 'storage_class', 'created_at'],
          rows: [['SKU-101', '2900', 'integer', '2026-12-16T19:20:00.124Z']],
        },
        walkthrough: [
          'Adding `STRICT` after the closing parenthesis forces SQLite to validate every inserted value against `INTEGER`, `REAL`, `TEXT`, `BLOB`, or `ANY`.',
          'Pairing `INTEGER` with `CHECK (in_stock IN (0, 1))` gives rock-solid booleans even without a dedicated `BOOLEAN` storage class.',
          '`typeof(col)` is SQLite’s built-in inspection function—use it when auditing legacy tables for mixed `text` and `integer` rows before converting them to `STRICT`.',
        ],
      },
      {
        title: 'Atomic Schema Migrations with `PRAGMA user_version`',
        goal: 'Track and apply sequential migrations atomically using SQLite’s header-stored `user_version` integer.',
        code: `import Database from 'better-sqlite3'

const migrations: string[] = [
  // v1: initial schema
  \`CREATE TABLE users (
     id INTEGER PRIMARY KEY,
     email TEXT NOT NULL UNIQUE
   ) STRICT;\`,
  // v2: add role with constrained values
  \`ALTER TABLE users
     ADD COLUMN role TEXT NOT NULL DEFAULT 'member'
     CHECK (role IN ('member', 'admin'));\`,
]

export function migrate(db: Database.Database) {
  const current = db.pragma('user_version', {simple: true}) as number
  for (let i = current; i < migrations.length; i++) {
    const nextVersion = i + 1
    db.exec('BEGIN IMMEDIATE')
    try {
      db.exec(migrations[i])
      db.pragma(\`user_version = \${nextVersion}\`)
      db.exec('COMMIT')
    } catch (err) {
      db.exec('ROLLBACK')
      throw err
    }
  }
}`,
        outputTable: {
          title: 'Migration State Progression',
          columns: ['run', 'user_version_before', 'applied_sql', 'user_version_after'],
          rows: [
            ['Fresh DB boot', '0', 'v1 (CREATE TABLE), v2 (ALTER TABLE)', '2'],
            ['Second boot', '2', '(none — already up to date)', '2'],
          ],
        },
        walkthrough: [
          'Because DDL (`CREATE TABLE`, `ALTER TABLE`) is fully transactional in SQLite, a syntax or constraint error rolls back both the schema edit and `user_version`.',
          '`BEGIN IMMEDIATE` acquires the write lock up front so two processes starting at the same second cannot race through the same migration twice.',
          '`PRAGMA user_version` reads straight from byte offset 60 of Page 1 with zero extra catalog tables to maintain.',
        ],
      },
      {
        title: 'Safe Table Rebuild to Upgrade a Legacy Table to `STRICT`',
        goal: 'Convert an existing non-`STRICT` `orders` table (with foreign keys and an index) into a `STRICT` table without losing rows or breaking references.',
        code: `-- 1. Toggle foreign_keys OFF outside the transaction (SQLite requires this)
PRAGMA foreign_keys = OFF;

BEGIN IMMEDIATE;

-- 2. Create the upgraded STRICT table
CREATE TABLE orders_new (
  id          INTEGER PRIMARY KEY,
  customer_id INTEGER NOT NULL REFERENCES customers(id),
  total_cents INTEGER NOT NULL CHECK (total_cents > 0)
) STRICT;

-- 3. Copy and coerce existing data cleanly
INSERT INTO orders_new (id, customer_id, total_cents)
SELECT id, customer_id, CAST(total_cents AS INTEGER)
FROM orders;

-- 4. Swap tables and recreate indexes
DROP TABLE orders;
ALTER TABLE orders_new RENAME TO orders;
CREATE INDEX idx_orders_customer ON orders(customer_id);

-- 5. Verify zero broken foreign keys before committing
PRAGMA foreign_key_check;

COMMIT;

-- 6. Re-enable foreign key enforcement immediately
PRAGMA foreign_keys = ON;`,
        outputTable: {
          title: 'PRAGMA foreign_key_check Output (Healthy)',
          columns: ['table', 'rowid', 'parent', 'fkid'],
          rows: [['(0 rows returned — all foreign keys valid)', '-', '-', '-']],
        },
        walkthrough: [
          '`PRAGMA foreign_keys = OFF` is a no-op inside an active transaction, so it must run right before `BEGIN IMMEDIATE` and be turned back `ON` immediately after `COMMIT`.',
          'Because `DROP TABLE orders` destroys all indexes and triggers attached to `orders`, always recreate them on the renamed table before `COMMIT`.',
          '`PRAGMA foreign_key_check` scans for any broken references before commit—if it returns even one row, abort and `ROLLBACK` so production never sees corrupt links.',
        ],
      },
    ],
    caseStudy: {
      title: 'Fixing Silent Revenue Drift Caused by Mixed `TEXT` and `INTEGER` Prices',
      scenario:
        'An indie SaaS storing invoices in SQLite noticed its monthly revenue dashboard was $4,200 lower than Stripe payouts, and sorting invoices by `amount_cents DESC` put `$9.00` (`"900"`) above `$1,200.00` (`120000`).',
      metricsBefore: '$4,200 reporting discrepancy; 1,140 rows stored with `typeof(amount_cents) = "text"` or `"free"`',
      metricsAfter: '$0.00 discrepancy; 100% strict integer storage enforced at the database layer',
      rootCause:
        'The table lacked `STRICT`. A JavaScript webhook handler passed `req.body.amount` as a string (`"free"` on 100% coupon orders and `"900"` on form updates). SQLite’s legacy affinity silently stored `"free"` as `TEXT` (counted as `0` in `SUM()`, sorted *higher* than any integer in `ORDER BY DESC` because `TEXT > INTEGER` in SQLite sort order!).',
      solutionSteps: [
        'Audited bad rows with `SELECT id, amount_cents, typeof(amount_cents) FROM invoices WHERE typeof(amount_cents) != \'integer\'`.',
        'Cleaned `"free"` strings to `0` and cast numeric strings to real integers during an atomic table rebuild.',
        'Rebuilt `invoices` with `STRICT` and `CHECK (amount_cents >= 0)` so future string bugs fail loudly in tests and staging.',
        'Bumped `PRAGMA user_version` in the same migration transaction.',
      ],
      solutionCode: `-- Audit mixed storage classes first
SELECT typeof(amount_cents) AS kind, COUNT(*) AS rows
FROM invoices
GROUP BY kind;

-- Rebuild into a STRICT table that rejects non-integer amounts forever
PRAGMA foreign_keys = OFF;
BEGIN IMMEDIATE;

CREATE TABLE invoices_new (
  id           INTEGER PRIMARY KEY,
  customer_id  INTEGER NOT NULL REFERENCES customers(id),
  amount_cents INTEGER NOT NULL CHECK (amount_cents >= 0)
) STRICT;

INSERT INTO invoices_new (id, customer_id, amount_cents)
SELECT
  id,
  customer_id,
  CASE WHEN amount_cents = 'free' THEN 0 ELSE CAST(amount_cents AS INTEGER) END
FROM invoices;

DROP TABLE invoices;
ALTER TABLE invoices_new RENAME TO invoices;
CREATE INDEX idx_invoices_customer ON invoices(customer_id);
PRAGMA foreign_key_check;
PRAGMA user_version = 7;

COMMIT;
PRAGMA foreign_keys = ON;`,
    },
    bugHunt: {
      title: 'The `"100"` Beats `9999` Sorting Bug',
      prompt:
        'A leaderboard query `ORDER BY score DESC LIMIT 3` puts a brand-new player with score `"50"` in 1st place ahead of a champion with score `9500`. Why did SQLite allow that row and sort it first?',
      brokenCode: `CREATE TABLE scores (
  id     INTEGER PRIMARY KEY,
  player TEXT NOT NULL,
  score  INTEGER NOT NULL
);

INSERT INTO scores (player, score) VALUES ('Ada', 9500);
INSERT INTO scores (player, score) VALUES ('Lin', 8200);
-- Bug in client code sent score with a trailing space / suffix:
INSERT INTO scores (player, score) VALUES ('Newbie', '50 pts');

SELECT player, score FROM scores ORDER BY score DESC LIMIT 3;
-- Returns: Newbie ('50 pts'), Ada (9500), Lin (8200)!`,
      hint: 'Check SQLite’s storage-class sort order (`NULL < INTEGER/REAL < TEXT < BLOB`) and what a table without `STRICT` does when `' + "'50 pts'" + '` cannot convert cleanly to an integer.',
      whyBroken:
        'Without `STRICT`, SQLite’s `INTEGER` affinity fails to convert `\'50 pts\'` to a number and silently stores it as `TEXT`. Because SQLite’s sort order places every `TEXT` value *greater than* every `INTEGER`/`REAL` value, `\'50 pts\'` sorts above `9500` in `DESC` order!',
      fixedCode: `CREATE TABLE scores (
  id     INTEGER PRIMARY KEY,
  player TEXT NOT NULL,
  score  INTEGER NOT NULL CHECK (score >= 0)
) STRICT;

INSERT INTO scores (player, score) VALUES ('Ada', 9500);
INSERT INTO scores (player, score) VALUES ('Lin', 8200);
-- Now rejected immediately with: cannot store TEXT value in INTEGER column scores.score
-- Fix the caller to send an integer:
INSERT INTO scores (player, score) VALUES ('Newbie', 50);

SELECT player, score FROM scores ORDER BY score DESC LIMIT 3;
-- Returns: Ada (9500), Lin (8200), Newbie (50)`,
      takeaway:
        'Declare every new SQLite table with `STRICT` so malformed strings are rejected at the write boundary instead of silently corrupting math and sort order.',
    },
    practice: {
      prompt:
        'Create a `STRICT` table named `subscriptions` with `id` (primary key), `email` (`TEXT NOT NULL UNIQUE`), `plan` (`TEXT` checked to be `\'free\'` or `\'pro\'`), and `seats` (`INTEGER` > 0). Then bump `PRAGMA user_version` to `1` inside an atomic `BEGIN IMMEDIATE ... COMMIT` block.',
      starterCode: `BEGIN IMMEDIATE;

CREATE TABLE subscriptions (
  ...
) ...;

PRAGMA ...;

COMMIT;`,
      expectedKeywords: ['BEGIN IMMEDIATE', 'CREATE TABLE', 'subscriptions', 'CHECK', 'STRICT', 'user_version', 'COMMIT'],
      sampleOutput: `user_version: 1 | Table subscriptions created with STRICT datatype enforcement`,
      hint: 'Add `STRICT` after the closing `)` of `CREATE TABLE`, constrain `plan IN (\'free\', \'pro\')` and `seats > 0`, and set `PRAGMA user_version = 1;`.',
      solutionCode: `BEGIN IMMEDIATE;

CREATE TABLE subscriptions (
  id    INTEGER PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  plan  TEXT NOT NULL CHECK (plan IN ('free', 'pro')),
  seats INTEGER NOT NULL CHECK (seats > 0)
) STRICT;

PRAGMA user_version = 1;

COMMIT;`,
      explanation:
        'Wrapping `CREATE TABLE ... STRICT` and `PRAGMA user_version = 1` inside `BEGIN IMMEDIATE ... COMMIT` ensures both the schema and its version stamp succeed atomically.',
    },
    quizzes: [
      {
        question: 'In a SQLite table created WITH `STRICT`, what happens if you execute `INSERT INTO items (price_cents) VALUES (\'not-a-number\')` on an `INTEGER` column?',
        choices: [
          'SQLite silently stores `0` as a fallback.',
          'SQLite raises a `SQLITE_CONSTRAINT_DATATYPE` error and rejects the write.',
          'SQLite silently stores `\'not-a-number\'` as `TEXT` using Type Affinity.',
        ],
        answer: 1,
        why: '`STRICT` disables SQLite’s permissive fallback to `TEXT` and enforces strict column types at insert/update time.',
      },
      {
        question: 'During a safe 12-step table rebuild migration, where must `PRAGMA foreign_keys = OFF;` be executed?',
        choices: [
          'Inside the `BEGIN IMMEDIATE` transaction right before `DROP TABLE`.',
          'Outside the transaction, before `BEGIN IMMEDIATE`, and re-enabled after `COMMIT`.',
          'It is unnecessary because `DROP TABLE` automatically suspends foreign keys.',
        ],
        answer: 1,
        why: 'SQLite ignores changes to `PRAGMA foreign_keys` while a transaction is active, so it must be toggled off before `BEGIN` and restored immediately after `COMMIT`.',
      },
    ],
  },

  {
    id: '3.4',
    slug: 'transactions-and-speed',
    title: 'Batched Transactions, Locking & Tuning',
    subtitle: 'Turn a 40-second bulk import into 18 milliseconds, eliminate `DEFERRED` lock deadlocks, and tune with covering indexes.',
    readTime: '10 min',
    analogyTitle: 'One FedEx truck vs. 10,000 individual bike couriers',
    analogy:
      'Running 10,000 bare `INSERT` statements without a transaction is like shipping 10,000 sticky notes in 10,000 separate overnight courier vans, waiting for a signed delivery receipt (`fsync`) before sending the next note. Wrapping all 10,000 inserts in `BEGIN IMMEDIATE ... COMMIT` loads every note into one box and drives a single truck across town—same data, 2,000× faster.',
    concepts: [
      {
        name: 'Autocommit Tax vs. Batched Transactions',
        plain: 'Without an explicit `BEGIN ... COMMIT`, every single `INSERT` triggers its own commit and disk sync—capping throughput to disk `fsync` speed.',
        detail:
          'A consumer SSD handles roughly 200–300 durable `fsync()` barriers per second, so 10,000 bare inserts can take 35–50 seconds. Grouping those 10,000 rows into one explicit transaction writes sequentially in memory and flushes once at `COMMIT`, finishing in ~15–25 ms (400,000+ rows/sec).',
        badge: '40s → 18ms (2,000×)',
      },
      {
        name: '`BEGIN DEFERRED` vs. `BEGIN IMMEDIATE`',
        plain: 'Plain `BEGIN` starts as a reader and can fail immediately with `SQLITE_BUSY` when upgrading to a write; `BEGIN IMMEDIATE` takes the write lock up front.',
        detail:
          'In `BEGIN DEFERRED`, if two connections both `SELECT` and then try to `UPDATE`, the second connection cannot wait for `busy_timeout` because its snapshot is already stale—SQLite immediately throws `SQLITE_BUSY` to prevent deadlock. `BEGIN IMMEDIATE` reserves the write lock at line 1 and honors `busy_timeout` cleanly.',
        badge: 'Always BEGIN IMMEDIATE',
      },
      {
        name: 'Prepared Statements & Bytecode Reuse',
        plain: 'Prepare a parameterized SQL statement once and execute it thousands of times instead of re-parsing SQL strings inside a loop.',
        detail:
          'Every `prepare()` parses SQL text, consults `sqlite_schema`, runs the query planner, and compiles VDBE bytecode. Reusing one prepared statement inside a transaction cuts CPU overhead by 3–5× while automatically blocking SQL injection.',
        badge: 'Compile once, run 10k×',
      },
      {
        name: 'Covering Indexes & `EXPLAIN QUERY PLAN`',
        plain: 'An index that contains every column your query filters, sorts, and returns lets SQLite skip reading the main table entirely.',
        detail:
          'Run `EXPLAIN QUERY PLAN` before shipping hot queries: look for `SEARCH ... USING COVERING INDEX` and eliminate `SCAN table` or `USE TEMP B-TREE FOR ORDER BY` on large tables. Remember to run `PRAGMA optimize;` periodically so SQLite refreshes planner statistics.',
        badge: 'Zero table hops',
      },
    ],
    examples: [
      {
        title: 'Batching 10,000 Inserts Inside `BEGIN IMMEDIATE`',
        goal: 'Compare bare autocommit inserts against a single prepared-statement transaction in `better-sqlite3`.',
        code: `import Database from 'better-sqlite3'

const db = new Database('events.db')
db.pragma('journal_mode = WAL')
db.pragma('synchronous = NORMAL')

db.exec(\`
  CREATE TABLE IF NOT EXISTS events (
    id      INTEGER PRIMARY KEY,
    user_id INTEGER NOT NULL,
    kind    TEXT NOT NULL,
    ts      INTEGER NOT NULL
  ) STRICT;
\`)

const insertStmt = db.prepare(
  'INSERT INTO events (user_id, kind, ts) VALUES (?, ?, ?)'
)

// Wrap the batch in an IMMEDIATE transaction + reuse ONE prepared statement
const insertBatch = db.transaction((rows: [number, string, number][]) => {
  for (const row of rows) {
    insertStmt.run(row[0], row[1], row[2])
  }
})

// .immediate() emits BEGIN IMMEDIATE ... COMMIT
insertBatch.immediate(tenThousandRows)`,
        outputTable: {
          title: '10,000-Row Insert Benchmark (NVMe SSD)',
          columns: ['strategy', 'transactions', 'elapsed_time', 'throughput'],
          rows: [
            ['Bare loop (DELETE + FULL)', '10,000', '~41,200 ms', '~240 rows/sec'],
            ['Bare loop (WAL + NORMAL)', '10,000', '~890 ms', '~11,200 rows/sec'],
            ['1 BEGIN IMMEDIATE + prepared stmt', '1', '~18 ms', '~555,000 rows/sec'],
          ],
        },
        walkthrough: [
          'Even in WAL mode, 10,000 separate implicit transactions still pay 10,000 WAL frame-commit cycles—batching into one transaction is ~50× faster than WAL autocommit and ~2,000× faster than default `DELETE` mode.',
          'Calling `.immediate(...)` guarantees SQLite acquires the write lock up front and waits politely up to `busy_timeout` if another writer is finishing.',
          'For multi-million-row imports, chunk into batches of 5,000–25,000 rows per transaction so concurrent readers and checkpoints stay smooth.',
        ],
      },
      {
        title: 'Why `BEGIN DEFERRED` Ignores `busy_timeout` on Read→Write Upgrade',
        goal: 'Trace the exact lock sequence that causes sudden `SQLITE_BUSY` errors under `DEFERRED` and fix it with `BEGIN IMMEDIATE`.',
        code: `-- SAFE write transaction: acquires RESERVED write lock immediately
BEGIN IMMEDIATE;

SELECT balance_cents FROM wallets WHERE user_id = 42;
-- Imagine app logic verifies balance_cents >= 1500 here

UPDATE wallets
SET balance_cents = balance_cents - 1500
WHERE user_id = 42 AND balance_cents >= 1500;

INSERT INTO ledger (user_id, delta_cents) VALUES (42, -1500);

COMMIT;`,
        outputTable: {
          title: 'Lock Upgrade Comparison (2 Concurrent Writers)',
          columns: ['mode', 'when_write_lock_taken', 'honors_busy_timeout', 'outcome'],
          rows: [
            ['BEGIN DEFERRED', 'At UPDATE (after SELECT)', 'No (deadlock risk)', 'Instant SQLITE_BUSY error'],
            ['BEGIN IMMEDIATE', 'At BEGIN (before SELECT)', 'Yes (waits up to 5s)', 'Both transfers succeed cleanly'],
          ],
        },
        walkthrough: [
          'Under `BEGIN DEFERRED`, Transaction A and B both read `balance_cents = 2000`. When A commits first, B’s snapshot is stale, so SQLite has no safe choice except to fail B immediately with `SQLITE_BUSY`.',
          'Under `BEGIN IMMEDIATE`, Transaction B waits at `BEGIN` until A commits, then reads the fresh updated balance and commits cleanly without errors.',
          'Keep transactions strictly short—never make outbound HTTP calls (like Stripe or OpenAI) while holding an open `BEGIN IMMEDIATE` write lock.',
        ],
      },
      {
        title: 'Eliminating Full Scans & Temp Sorts with a Covering Index',
        goal: 'Use `EXPLAIN QUERY PLAN` to turn a slow `SCAN` + `TEMP B-TREE` query into a single covering-index range scan.',
        code: `-- Query: latest 20 events for one user, returning only kind and ts
-- BEFORE: only an index on (user_id) exists -> fetches table rows + sorts in temp B-tree
-- AFTER: composite covering index matches WHERE + ORDER BY + SELECT
CREATE INDEX idx_events_user_ts_kind
  ON events(user_id, ts DESC, kind);

EXPLAIN QUERY PLAN
SELECT kind, ts
FROM events
WHERE user_id = 42
ORDER BY ts DESC
LIMIT 20;

-- Refresh lightweight planner stats before closing long-lived apps
PRAGMA optimize;`,
        outputTable: {
          title: 'EXPLAIN QUERY PLAN Before vs. After',
          columns: ['phase', 'plan_detail', 'pages_read_on_1m_rows'],
          rows: [
            ['Before (no composite idx)', 'SCAN events + USE TEMP B-TREE FOR ORDER BY', '~14,200 pages (185 ms)'],
            ['After (covering index)', 'SEARCH events USING COVERING INDEX idx_events_user_ts_kind (user_id=?)', '3 pages (0.04 ms)'],
          ],
        },
        walkthrough: [
          'Putting equality filter (`user_id`) first, sort key (`ts DESC`) second, and projected column (`kind`) last lets SQLite jump straight to `user_id = 42` and walk 20 pre-sorted leaf entries.',
          'Because every column in `SELECT kind, ts` is inside the index, SQLite never hops back to the `events` table B-tree (`USING COVERING INDEX`).',
          '`PRAGMA optimize;` runs a fast, low-cost `ANALYZE` only on tables whose row counts changed significantly, keeping query plans sharp automatically.',
        ],
      },
    ],
    caseStudy: {
      title: 'Speeding Up a Nightly Analytics Sync from 19 Minutes to 1.4 Seconds',
      scenario:
        'A desktop-and-CLI finance tracker synced 250,000 ledger rows from a bank API into local SQLite. Users complained the app froze for nearly 20 minutes during initial onboarding.',
      metricsBefore: '250,000 rows imported in 19m 12s (~217 rows/sec); UI completely unresponsive',
      metricsAfter: '250,000 rows imported in 1.42s (~176,000 rows/sec); UI stays 60 fps',
      rootCause:
        'The importer executed one standalone `db.exec(\`INSERT INTO ...\`)` per row inside a `for` loop—paying 250,000 SQL re-parses and 250,000 individual disk `fsync()` commits.',
      solutionSteps: [
        'Switched the sync loop to reuse a single parameterized prepared statement (`INSERT OR REPLACE INTO ... VALUES (?, ?, ?, ?)`).',
        'Chunked rows into batches of 10,000 wrapped in `BEGIN IMMEDIATE ... COMMIT` so the UI could update a progress bar between chunks.',
        'Deferred secondary index creation on initial empty-DB bootstrap until after the bulk load, then built indexes once in sorted order.',
        'Added `PRAGMA optimize` after bulk import so subsequent dashboard queries picked the ideal index.',
      ],
      solutionCode: `const upsert = db.prepare(\`
  INSERT INTO ledger (ext_id, account_id, cents, posted_at)
  VALUES (?, ?, ?, ?)
  ON CONFLICT(ext_id) DO UPDATE SET
    cents = excluded.cents,
    posted_at = excluded.posted_at
\`)

const writeChunk = db.transaction((chunk: LedgerRow[]) => {
  for (const r of chunk) {
    upsert.run(r.extId, r.accountId, r.cents, r.postedAt)
  }
})

// Process 250,000 rows in 25 smooth 10k-row IMMEDIATE transactions (~55 ms each)
for (let i = 0; i < allRows.length; i += 10_000) {
  writeChunk.immediate(allRows.slice(i, i + 10_000))
}
db.pragma('optimize')`,
    },
    bugHunt: {
      title: 'The 40-Second CSV Import Loop',
      prompt:
        'A backend engineer wrote an async CSV importer for 10,000 product rows. Locally on a 10-row sample it felt instant, but in staging with 10,000 rows it times out after 42 seconds. Spot what is killing throughput.',
      brokenCode: `export function importProducts(db: Database.Database, rows: Product[]) {
  for (const p of rows) {
    // Runs in autocommit mode + reparses SQL 10,000 times!
    db.exec(\`
      INSERT INTO products (sku, title, cents)
      VALUES ('\${p.sku}', '\${p.title}', \${p.cents})
    \`)
  }
}`,
      hint: 'Count how many implicit transactions (`fsync` barriers) and SQL string parses happen for 10,000 rows—and notice the security hole too!',
      whyBroken:
        'Three compounding bugs: 1) No explicit `BEGIN IMMEDIATE ... COMMIT` means 10,000 separate autocommit disk syncs (~40s). 2) Re-compiling SQL inside the loop wastes CPU. 3) String interpolation exposes the query to SQL injection and breaks whenever a product title contains an apostrophe (`O\'Reilly`).',
      fixedCode: `export function importProducts(db: Database.Database, rows: Product[]) {
  const stmt = db.prepare(
    'INSERT INTO products (sku, title, cents) VALUES (?, ?, ?)'
  )
  const runBatch = db.transaction((items: Product[]) => {
    for (const p of items) {
      stmt.run(p.sku, p.title, p.cents)
    }
  })
  runBatch.immediate(rows)
}`,
      takeaway:
        'Whenever you insert or update more than one row, wrap the work in `BEGIN IMMEDIATE ... COMMIT` and reuse a single parameterized prepared statement.',
    },
    practice: {
      prompt:
        'Write SQLite SQL that: (1) wraps two `INSERT` statements into `orders` inside a `BEGIN IMMEDIATE ... COMMIT` transaction, (2) creates a covering index `idx_orders_user_created` on `(user_id, created_at DESC, total_cents)`, and (3) verifies the query plan for fetching the latest 10 `total_cents` values for `user_id = 7`.',
      starterCode: `-- 1. Atomic write transaction with IMMEDIATE lock
BEGIN ...;
INSERT INTO orders (user_id, total_cents, created_at) VALUES (7, 1900, '2026-12-15T10:00:00Z');
INSERT INTO orders (user_id, total_cents, created_at) VALUES (7, 4500, '2026-12-16T12:30:00Z');
...;

-- 2. Covering index matching WHERE + ORDER BY + SELECT
CREATE INDEX ...;

-- 3. Verify the covering index plan
EXPLAIN QUERY PLAN
SELECT total_cents, created_at
FROM orders
WHERE user_id = 7
ORDER BY created_at DESC
LIMIT 10;`,
      expectedKeywords: ['BEGIN IMMEDIATE', 'INSERT INTO', 'COMMIT', 'CREATE INDEX', 'EXPLAIN QUERY PLAN', 'ORDER BY'],
      sampleOutput: `QUERY PLAN: SEARCH orders USING COVERING INDEX idx_orders_user_created (user_id=?)`,
      hint: 'Start with `BEGIN IMMEDIATE;`, end with `COMMIT;`, and order index columns as `(user_id, created_at DESC, total_cents)`.',
      solutionCode: `BEGIN IMMEDIATE;
INSERT INTO orders (user_id, total_cents, created_at) VALUES (7, 1900, '2026-12-15T10:00:00Z');
INSERT INTO orders (user_id, total_cents, created_at) VALUES (7, 4500, '2026-12-16T12:30:00Z');
COMMIT;

CREATE INDEX idx_orders_user_created
  ON orders(user_id, created_at DESC, total_cents);

EXPLAIN QUERY PLAN
SELECT total_cents, created_at
FROM orders
WHERE user_id = 7
ORDER BY created_at DESC
LIMIT 10;`,
      explanation:
        '`BEGIN IMMEDIATE` prevents read-to-write lock upgrade deadlocks, and the composite covering index satisfies filtering, descending order, and column projection in a single 3-page B-tree lookup.',
    },
    quizzes: [
      {
        question: 'Why should write transactions in SQLite use `BEGIN IMMEDIATE` instead of plain `BEGIN` (`DEFERRED`)?',
        choices: [
          '`BEGIN IMMEDIATE` acquires the write lock up front and waits for `busy_timeout`, avoiding instant `SQLITE_BUSY` errors on read-to-write lock upgrades.',
          '`BEGIN IMMEDIATE` lets 100 threads write to the same B-tree page at the exact same microsecond.',
          '`BEGIN IMMEDIATE` disables ACID durability so writes stay in RAM forever.',
        ],
        answer: 0,
        why: 'When a `DEFERRED` transaction reads first and later tries to write while another writer committed, SQLite must reject it immediately without honoring `busy_timeout` to avoid deadlock.',
      },
      {
        question: 'What is the main reason 10,000 bare `INSERT` statements outside a transaction take ~40 seconds while the same 10,000 inserts inside one transaction take ~18 ms?',
        choices: [
          'SQLite intentionally adds a 4 ms sleep between bare inserts.',
          'Each bare insert runs its own autocommit transaction and disk sync barrier instead of committing once for the batch.',
          'Indexes are only updated after `COMMIT`, so bare inserts skip writing to disk.',
        ],
        answer: 1,
        why: 'Autocommit forces a separate transaction commit and `fsync()` flush per row; wrapping all rows in one transaction amortizes the flush across the entire batch.',
      },
    ],
  },

  {
    id: '3.5',
    slug: 'fts5-and-json1',
    title: 'Built-In Superpowers: FTS5 Full-Text Search & JSON1',
    subtitle: 'Ship sub-millisecond ranked search snippets and indexed JSON queries right inside your single `.db` file—no Elasticsearch needed.',
    readTime: '11 min',
    analogyTitle: 'A book’s back-of-the-book index plus transparent pockets',
    analogy:
      'Running `LIKE \'%sqlite%\'` is flipping through every single page of a 1,000-page book hoping to spot a word. FTS5 builds a proper back-of-the-book index that maps every word stem straight to matching pages, ranks the best matches with BM25, and even prints highlighted preview quotes. Meanwhile, JSON1 + `GENERATED` columns let you tuck flexible semi-structured payloads into transparent pockets where key fields stay visible and fast to index.',
    concepts: [
      {
        name: 'FTS5 Virtual Tables & `MATCH`',
        plain: 'FTS5 builds a full inverted text index inside SQLite with stemming (`porter`), prefix wildcards (`migrat*`), phrases (`"wal mode"`), and boolean logic.',
        detail:
          'Created via `CREATE VIRTUAL TABLE docs_fts USING fts5(title, body, tokenize = \'porter unicode61\')`, FTS5 searches tens of thousands of documents in ~1–3 ms—turning `LIKE \'%term%\'` full table scans into instant inverted-index lookups without running an external search cluster.',
        badge: 'Built-in search engine',
      },
      {
        name: '`bm25()` Ranking & `snippet()` Previews',
        plain: 'Rank results by relevance with `bm25()` (including per-column weights) and extract highlighted context excerpts using `snippet()`.',
        detail:
          'Crucial SQLite quirk: `bm25(docs_fts, 10.0, 1.0)` returns **negative** floats where a *more negative* score means a stronger match—so always sort `ORDER BY bm25(...) ASC` (never `DESC`!). `snippet()` trims long bodies down to a crisp N-token excerpt wrapped in `<mark>` tags.',
        badge: 'Lower bm25 = better!',
      },
      {
        name: 'External-Content FTS5 + Sync Triggers',
        plain: 'Link an FTS5 index to a normal `STRICT` table using `content=\'articles\'` so you never store duplicate copies of large text bodies.',
        detail:
          'An external-content FTS5 table stores only the inverted index tokens while reading text from `articles`. Three tiny `AFTER INSERT`, `AFTER UPDATE`, and `AFTER DELETE` triggers keep search results 100% transactional and in sync with the source table.',
        badge: 'Zero duplicate text',
      },
      {
        name: 'JSON1 + Indexed `GENERATED` Columns',
        plain: 'Query nested JSON with `json_extract` or `->>`, and promote hot JSON paths into indexed `GENERATED` columns for B-tree speed.',
        detail:
          'SQLite ships JSON1 built in: `payload -> \'$.plan\'` returns JSON text while `payload ->> \'$.plan\'` unwraps a native SQL value (`TEXT`/`INTEGER`). Adding `plan TEXT GENERATED ALWAYS AS (meta ->> \'$.plan\') VIRTUAL` plus `CREATE INDEX` gives you flexible JSON storage with 0.04 ms relational index lookups.',
        badge: 'Indexed JSON paths',
      },
    ],
    examples: [
      {
        title: 'Ranked Full-Text Search with Weighted `bm25()` and `snippet()`',
        goal: 'Create an FTS5 table with Porter stemming, weight title matches 5× higher than body matches, and return highlighted previews.',
        code: `CREATE VIRTUAL TABLE docs_fts USING fts5(
  title,
  body,
  tokenize = 'porter unicode61'
);

INSERT INTO docs_fts (title, body) VALUES
  ('SQLite WAL Mode Guide', 'Enable WAL mode and busy_timeout for concurrent reads and writes.'),
  ('Backup Strategies', 'Litestream streams WAL frames continuously to S3 or Cloudflare R2.'),
  ('Indexing Basics', 'Covering indexes avoid touching table pages during queries.');

-- Weight title 5.0 vs body 1.0; ASC puts the most-negative (best) score first!
SELECT
  title,
  ROUND(bm25(docs_fts, 5.0, 1.0), 3) AS score,
  snippet(docs_fts, 1, '<mark>', '</mark>', '...', 10) AS preview
FROM docs_fts
WHERE docs_fts MATCH 'wal OR stream*'
ORDER BY bm25(docs_fts, 5.0, 1.0) ASC;`,
        outputTable: {
          title: 'Ranked FTS5 Search Results',
          columns: ['title', 'score', 'preview'],
          rows: [
            ['SQLite WAL Mode Guide', '-4.812', 'Enable <mark>WAL</mark> mode and busy_timeout for concurrent reads...'],
            ['Backup Strategies', '-1.425', 'Litestream <mark>streams</mark> <mark>WAL</mark> frames continuously to S3...'],
          ],
        },
        walkthrough: [
          '`tokenize = \'porter unicode61\'` stems English words automatically, so `stream*` or `streaming` matches `"streams"` cleanly.',
          'Passing `(docs_fts, 5.0, 1.0)` to `bm25()` boosts title hits 5× over body hits; sorting `ASC` places `-4.812` ahead of `-1.425`.',
          '`snippet(docs_fts, 1, \'<mark>\', \'</mark>\', \'...\', 10)` targets column `1` (`body`, 0-indexed) and returns a 10-token window around the matched terms.',
        ],
      },
      {
        title: 'Keeping External-Content FTS5 Synced with Triggers',
        goal: 'Index a `STRICT` `articles` table without duplicating article bodies on disk.',
        code: `CREATE TABLE articles (
  id    INTEGER PRIMARY KEY,
  title TEXT NOT NULL,
  body  TEXT NOT NULL
) STRICT;

-- External-content FTS5 reads text from articles without duplicating it
CREATE VIRTUAL TABLE articles_fts USING fts5(
  title,
  body,
  content='articles',
  content_rowid='id',
  tokenize='porter unicode61'
);

CREATE TRIGGER articles_ai AFTER INSERT ON articles BEGIN
  INSERT INTO articles_fts(rowid, title, body)
  VALUES (new.id, new.title, new.body);
END;

CREATE TRIGGER articles_ad AFTER DELETE ON articles BEGIN
  INSERT INTO articles_fts(articles_fts, rowid, title, body)
  VALUES ('delete', old.id, old.title, old.body);
END;

CREATE TRIGGER articles_au AFTER UPDATE ON articles BEGIN
  INSERT INTO articles_fts(articles_fts, rowid, title, body)
  VALUES ('delete', old.id, old.title, old.body);
  INSERT INTO articles_fts(rowid, title, body)
  VALUES (new.id, new.title, new.body);
END;`,
        outputTable: {
          title: 'Sync Trigger Behavior',
          columns: ['operation_on_articles', 'fts5_index_action', 'transactional'],
          rows: [
            ['INSERT', 'Indexes new title & body under rowid = new.id', 'Yes (same commit)'],
            ['UPDATE', 'Removes old tokens via delete command, indexes new tokens', 'Yes (same commit)'],
            ['DELETE', 'Removes old tokens using old.id / old.title / old.body', 'Yes (same commit)'],
          ],
        },
        walkthrough: [
          'External-content FTS5 cuts storage size dramatically because raw article text lives once in `articles` while `articles_fts` stores only the inverted token index.',
          'Deletes and updates use the special FTS5 `\'delete\'` command inserted into the eponymous `articles_fts` column so FTS5 knows which exact tokens to remove.',
          'Because triggers execute inside the same SQLite transaction as the table write, your search index can never drift out of sync with your primary data.',
        ],
      },
      {
        title: 'JSON1 Extraction + Indexed `GENERATED` Columns',
        goal: 'Store flexible webhook payloads as validated JSON while indexing hot paths (`event_type`, `amount_cents`) at native B-tree speed.',
        code: `CREATE TABLE webhooks (
  id         INTEGER PRIMARY KEY,
  payload    TEXT NOT NULL CHECK (json_valid(payload)),
  -- Virtual generated columns: zero extra table space, fully indexable!
  event_type TEXT GENERATED ALWAYS AS (payload ->> '$.type') VIRTUAL,
  cents      INTEGER GENERATED ALWAYS AS (CAST(payload ->> '$.data.amount' AS INTEGER)) VIRTUAL
) STRICT;

CREATE INDEX idx_webhooks_type_cents ON webhooks(event_type, cents);

INSERT INTO webhooks (payload) VALUES
  ('{"type":"invoice.paid","data":{"amount":4900,"currency":"usd"}}'),
  ('{"type":"invoice.paid","data":{"amount":9900,"currency":"usd"}}'),
  ('{"type":"customer.created","data":{"amount":0,"currency":"usd"}}');

-- Uses idx_webhooks_type_cents instead of parsing every JSON row!
SELECT id, event_type, cents
FROM webhooks
WHERE event_type = 'invoice.paid' AND cents >= 5000;`,
        outputTable: {
          title: 'Indexed JSON Query Result',
          columns: ['id', 'event_type', 'cents'],
          rows: [['2', 'invoice.paid', '9900']],
        },
        walkthrough: [
          '`CHECK (json_valid(payload))` guarantees no malformed JSON string can ever enter the table.',
          '`VIRTUAL` generated columns take zero extra space inside the table rows, yet creating `idx_webhooks_type_cents` materializes just those extracted values inside a tiny B-tree index.',
          'Querying `WHERE event_type = \'invoice.paid\'` performs an index seek in ~0.04 ms instead of calling `json_extract()` on every row in the table.',
        ],
      },
    ],
    caseStudy: {
      title: 'Replacing a $180/mo Hosted Search Cluster with Built-In FTS5',
      scenario:
        'A note-taking and knowledge-base SaaS with 140,000 markdown documents paid $180/month for a managed search service and fought weekly sync bugs whenever background indexing jobs dropped updates.',
      metricsBefore: '$180/mo search bill; p95 search latency: 115 ms; 2–30s indexing lag after edits',
      metricsAfter: '$0/mo extra infra; p95 search latency: 2.8 ms; 0 ms indexing lag (atomic triggers)',
      rootCause:
        'Maintaining a separate search service for a 140k-document corpus added network latency, dual-write race conditions, and operational cost that SQLite’s built-in FTS5 handles in-process in under 3 ms.',
      solutionSteps: [
        'Created an external-content FTS5 virtual table (`notes_fts`) with `tokenize = \'porter unicode61\'` linked to `notes`.',
        'Added `AFTER INSERT`, `AFTER UPDATE`, and `AFTER DELETE` triggers so every edit updated the search index in the same transaction.',
        'Weighted title matches 8× higher than body matches via `bm25(notes_fts, 8.0, 1.0)` and returned `snippet()` highlights directly from SQL.',
        'Wrapped user search input in a safe tokenizer/escaper before passing to `MATCH` so stray quotes or hyphens never threw FTS5 syntax errors.',
      ],
      solutionCode: `-- Safe query helper: returns top 20 ranked notes with highlighted snippets
SELECT
  n.id,
  n.title,
  snippet(notes_fts, 1, '<mark>', '</mark>', '...', 14) AS excerpt,
  bm25(notes_fts, 8.0, 1.0) AS rank
FROM notes_fts
JOIN notes n ON n.id = notes_fts.rowid
WHERE notes_fts MATCH :safeQuery
  AND n.workspace_id = :workspaceId
ORDER BY rank ASC
LIMIT 20;`,
    },
    bugHunt: {
      title: 'The Upside-Down FTS5 Search Rankings',
      prompt:
        'Users complain that searching `"sqlite wal"` puts documents that barely mention `"wal"` once at the top of the list, while the exact guide titled `"SQLite WAL Mode"` is buried on page 4. Spot the subtle FTS5 bug.',
      brokenCode: `SELECT
  title,
  bm25(docs_fts, 5.0, 1.0) AS score,
  snippet(docs_fts, 1, '<b>', '</b>', '...', 12) AS preview
FROM docs_fts
WHERE docs_fts MATCH 'sqlite wal'
ORDER BY score DESC
LIMIT 10;`,
      hint: 'Check the numeric sign of values returned by SQLite’s `bm25()` auxiliary function.',
      whyBroken:
        'Unlike Elasticsearch (where higher positive BM25 is better), SQLite’s `bm25()` returns **negative** numbers so that default ascending `ORDER BY rank` puts the strongest match first. Writing `ORDER BY score DESC` literally reverses the ranking and serves the *worst* matches first!',
      fixedCode: `SELECT
  title,
  bm25(docs_fts, 5.0, 1.0) AS score,
  snippet(docs_fts, 1, '<b>', '</b>', '...', 12) AS preview
FROM docs_fts
WHERE docs_fts MATCH 'sqlite wal'
ORDER BY score ASC
LIMIT 10;`,
      takeaway:
        'In SQLite FTS5, a more negative `bm25()` score means higher relevance—always order by `bm25(...) ASC` (or `ORDER BY rank`).',
    },
    practice: {
      prompt:
        'Write SQLite SQL to: (1) create an FTS5 virtual table `help_fts(title, body)` using `porter unicode61`, (2) query it with `MATCH \'backup\'` sorted best-first with `bm25()` and a `snippet()`, and (3) create a `STRICT` `events` table with a validated JSON `meta` column and a `VIRTUAL` generated column `plan` extracted via `json_extract` plus an index on `plan`.',
      starterCode: `-- 1. FTS5 virtual table
CREATE VIRTUAL TABLE help_fts USING ...;

-- 2. Ranked search query with bm25 + snippet
SELECT title, bm25(...), snippet(...)
FROM help_fts
WHERE ...
ORDER BY ...;

-- 3. STRICT table with indexed generated JSON column
CREATE TABLE events (
  id   INTEGER PRIMARY KEY,
  meta TEXT NOT NULL CHECK (...),
  plan TEXT GENERATED ALWAYS AS (...) VIRTUAL
) STRICT;

CREATE INDEX ...;`,
      expectedKeywords: ['USING fts5', 'MATCH', 'bm25', 'snippet', 'ASC', 'json_valid', 'GENERATED ALWAYS AS', 'CREATE INDEX'],
      sampleOutput: `title: Automated Backups | score: -3.21 | preview: Configure continuous <mark>backup</mark> streams...
Index idx_events_plan ready for B-tree JSON lookups`,
      hint: 'Remember `ORDER BY bm25(help_fts) ASC`, `CHECK (json_valid(meta))`, and `GENERATED ALWAYS AS (json_extract(meta, \'$.plan\')) VIRTUAL`.',
      solutionCode: `CREATE VIRTUAL TABLE help_fts USING fts5(
  title,
  body,
  tokenize = 'porter unicode61'
);

SELECT
  title,
  bm25(help_fts, 5.0, 1.0) AS score,
  snippet(help_fts, 1, '<mark>', '</mark>', '...', 12) AS preview
FROM help_fts
WHERE help_fts MATCH 'backup'
ORDER BY score ASC;

CREATE TABLE events (
  id   INTEGER PRIMARY KEY,
  meta TEXT NOT NULL CHECK (json_valid(meta)),
  plan TEXT GENERATED ALWAYS AS (json_extract(meta, '$.plan')) VIRTUAL
) STRICT;

CREATE INDEX idx_events_plan ON events(plan);`,
      explanation:
        'FTS5 handles ranked full-text search and snippets natively, while a `VIRTUAL` generated column + B-tree index gives relational query speed over semi-structured JSON payloads.',
    },
    quizzes: [
      {
        question: 'Two FTS5 rows match your query with `bm25()` scores of `-6.4` and `-1.2`. Which row is the stronger match, and how should you order results?',
        choices: [
          '`-1.2` is stronger; use `ORDER BY bm25(...) DESC`.',
          '`-6.4` is stronger; use `ORDER BY bm25(...) ASC`.',
          'Both scores are invalid because `bm25()` only returns positive integers.',
        ],
        answer: 1,
        why: 'SQLite FTS5 negates BM25 scores specifically so ascending order (`ASC`) puts the strongest relevance match at the top.',
      },
      {
        question: 'What is the main advantage of indexing a `VIRTUAL` generated column over `json_extract(meta, \'$.plan\')`?',
        choices: [
          'It lets SQLite jump directly to matching JSON values via a B-tree index without storing a duplicate column in the main table rows.',
          'It automatically converts the entire database from SQLite to MongoDB BSON format.',
          'It removes the need for `CHECK (json_valid(meta))` because indexes parse invalid JSON automatically.',
        ],
        answer: 0,
        why: 'A `VIRTUAL` generated column occupies zero space in the table itself, while its secondary index materializes only the extracted key for fast `SEARCH ... USING INDEX` lookups.',
      },
    ],
  },

  {
    id: '3.6',
    slug: 'local-first-and-production',
    title: 'Local-First Apps, Litestream & When to Move to Postgres',
    subtitle: 'Run SQLite offline on millions of devices, back up single-VPS web apps continuously to S3/R2, and know the exact moment to graduate to Postgres.',
    readTime: '10 min',
    analogyTitle: 'A personal notebook with an automatic cloud scanner',
    analogy:
      'Think of local-first SQLite as carrying your own fast notebook everywhere—it works on airplanes with zero Wi-Fi and updates the instant your pen hits paper. On a web server, adding Litestream is like placing a silent overhead scanner above that notebook: every second a new page is written, a crisp copy is streamed to S3 or R2. You get the simplicity of one notebook until you actually need a 20-person newsroom writing simultaneously on one shared whiteboard—that is when you graduate to PostgreSQL.',
    concepts: [
      {
        name: 'Local-First Offline Architecture',
        plain: 'Mobile apps (iOS/Android), Electron desktop tools, and CLIs embed SQLite directly on-device for 0 ms reads and full offline capability.',
        detail:
          'User actions write immediately to local SQLite and enqueue compact deltas in a `sync_outbox` table. When online, a background worker flushes outbox changes to the server and merges remote updates—making apps feel instantaneous even on flaky subway connections.',
        badge: '0 ms offline UX',
      },
      {
        name: 'Single-VPS Web Apps + Litestream Replication',
        plain: 'Run your web app and SQLite on one fast NVMe VPS while Litestream streams `-wal` changes every ~1 second to S3 or Cloudflare R2.',
        detail:
          'Litestream runs alongside your app as a lightweight sidecar process, reading committed WAL frames without blocking writes and uploading compressed snapshots + WAL segments to object storage. If the server dies, `litestream restore` reconstructs your database to within ~1 second of the crash for pennies per month.',
        badge: '~1s RPO to S3/R2',
      },
      {
        name: 'Edge Reads with Turso / libSQL Replicas',
        plain: 'Need sub-millisecond reads across multiple global regions? Embedded libSQL replicas keep a local SQLite copy on each app server synced from one primary.',
        detail:
          'Every read executes locally against the embedded SQLite file (0.05 ms) while writes forward transparently to the primary region and stream WAL frames back to replicas. You keep SQLite’s local-read speed without abandoning multi-region deployment.',
        badge: 'Global embedded reads',
      },
      {
        name: 'Clear Thresholds: When to Move to PostgreSQL',
        plain: 'Stay on SQLite for single-node apps, read-heavy SaaS, and per-tenant DBs; move to Postgres when concurrent write volume or multi-server architecture demands it.',
        detail:
          'Switch to PostgreSQL when you hit: (1) sustained >500–1,000 concurrent write transactions/sec across many workers, (2) multiple horizontally scaled app servers that all need direct read/write access to one shared database (never put SQLite on NFS/EFS!), or (3) Postgres-only features like Row-Level Security, PostGIS, `pgvector`, or multi-TB clusters.',
        badge: 'Pragmatic cutover rules',
      },
    ],
    examples: [
      {
        title: 'Local-First Offline Outbox Pattern in SQLite',
        goal: 'Record user edits locally with instant UI feedback while queueing an atomic sync outbox for when connectivity returns.',
        code: `CREATE TABLE tasks (
  id         TEXT PRIMARY KEY,
  title      TEXT NOT NULL,
  done       INTEGER NOT NULL DEFAULT 0 CHECK (done IN (0, 1)),
  updated_at INTEGER NOT NULL
) STRICT;

CREATE TABLE sync_outbox (
  seq        INTEGER PRIMARY KEY AUTOINCREMENT,
  entity_id  TEXT NOT NULL,
  op         TEXT NOT NULL CHECK (op IN ('upsert', 'delete')),
  payload    TEXT NOT NULL CHECK (json_valid(payload)),
  created_at INTEGER NOT NULL
) STRICT;

-- One atomic local commit updates the UI AND queues the sync delta
BEGIN IMMEDIATE;
INSERT INTO tasks (id, title, done, updated_at)
VALUES ('t_91', 'Ship Litestream backup', 0, 1797450000);

INSERT INTO sync_outbox (entity_id, op, payload, created_at)
VALUES ('t_91', 'upsert', '{"title":"Ship Litestream backup","done":0}', 1797450000);
COMMIT;`,
        outputTable: {
          title: 'Pending Local Outbox Queue',
          columns: ['seq', 'entity_id', 'op', 'payload'],
          rows: [['1', 't_91', 'upsert', '{"title":"Ship Litestream backup","done":0}']],
        },
        walkthrough: [
          'Because the domain write (`tasks`) and the queue write (`sync_outbox`) commit in the same `BEGIN IMMEDIATE` transaction, an offline edit can never be saved without also being queued for sync.',
          'The UI reads straight from `tasks` in ~0.04 ms with zero loading spinners, whether the device is on Gigabit fiber or in airplane mode.',
          'Once the background worker receives HTTP 200 from the sync API, it deletes acknowledged rows `WHERE seq <= ?` from `sync_outbox`.',
        ],
      },
      {
        title: 'Continuous Disaster Recovery with Litestream (`/etc/litestream.yml`)',
        goal: 'Configure Litestream to continuously replicate a production SQLite WAL to Cloudflare R2 / AWS S3 and verify the one-command restore flow.',
        code: `# /etc/litestream.yml — streams WAL frames every 1s to object storage
dbs:
  - path: /var/lib/app/production.db
    replicas:
      - type: s3
        bucket: codesketch-prod-backups
        path: sqlite/production.db
        endpoint: https://<account-id>.r2.cloudflarestorage.com
        region: auto
        sync-interval: 1s
        retention: 168h   # 7 days of point-in-time recovery

# Restore on a brand-new server before booting the app:
# litestream restore -if-db-not-exists -o /var/lib/app/production.db s3://codesketch-prod-backups/sqlite/production.db`,
        outputTable: {
          title: 'Single-VPS + Litestream Operational Profile',
          columns: ['property', 'value', 'operational_impact'],
          rows: [
            ['Storage backend', 'Local NVMe volume (mounted persistent disk)', 'Sub-millisecond reads & writes'],
            ['Backup cadence', '1-second WAL streaming to S3/R2', 'Max ~1s data loss on total VPS failure'],
            ['Monthly backup cost', '~$0.50–$2/mo for a 5 GB DB', 'Zero managed-DB cluster overhead'],
          ],
        },
        walkthrough: [
          'Litestream reads directly from the WAL file in the background—your application code needs zero Litestream SDKs or changes.',
          '`-if-db-not-exists` makes startup scripts idempotent: on normal restarts it boots instantly from disk, and on a brand-new replacement VPS it pulls the latest backup automatically.',
          'Test `litestream restore` in CI or staging monthly—an untested backup is only a wish.',
        ],
      },
      {
        title: 'SQLite vs. PostgreSQL Architecture Decision Matrix',
        goal: 'Evaluate concrete quantitative thresholds to decide whether to stay on SQLite or migrate to PostgreSQL.',
        code: `-- Quick health diagnostic on your live SQLite server before deciding to migrate
SELECT
  (SELECT journal_mode FROM pragma_journal_mode) AS mode,
  (SELECT page_count FROM pragma_page_count) *
  (SELECT page_size  FROM pragma_page_size) / 1048576.0 AS size_mb,
  (SELECT freelist_count FROM pragma_freelist_count) AS free_pages;

-- Also track app-level p99 write transaction wait time (ms) and writes/sec:
-- If writes/sec < 300 and single-node vertical headroom remains -> SQLite thrives!`,
        outputTable: {
          title: 'Production Decision Thresholds: SQLite vs. PostgreSQL',
          columns: ['dimension', 'stay_on_sqlite', 'move_to_postgresql'],
          rows: [
            ['App topology', '1 VPS, mobile/desktop/CLI, or per-tenant DBs', 'Multiple stateless servers writing 1 shared DB'],
            ['Write concurrency', 'Up to ~300–500 write tx/sec (batched)', 'Sustained >1,000 concurrent writers/sec'],
            ['Dataset & features', 'Up to ~100 GB, FTS5 + JSON1 sufficient', 'Multi-TB, RLS, PostGIS, pgvector, fine-grained RBAC'],
            ['Network filesystem', 'Local NVMe SSD only (never NFS/EFS)', 'Managed network DB over TCP'],
          ],
        },
        walkthrough: [
          'Most SaaS apps and internal tools are 95% reads and under 50 writes/sec—a single modern NVMe server running WAL-mode SQLite handles that effortlessly with tiny latency and cost.',
          'Never try to scale SQLite horizontally by mounting one `.db` file over NFS, AWS EFS, or SMB: network filesystem locking is unreliable and will corrupt WAL mode.',
          'Because SQLite speaks standard SQL, migrating cleanly to PostgreSQL later is straightforward if you keep schemas `STRICT`, use ISO-8601 timestamps, and isolate SQL behind a repository layer.',
        ],
      },
    ],
    caseStudy: {
      title: 'Running a $40k MRR SaaS on One NVMe VPS + SQLite + Litestream',
      scenario:
        'A two-founder SaaS serving 18,000 daily active users was spending $640/month on multi-AZ managed database instances and Redis caches while still battling 90 ms p95 API latency from cross-AZ hops.',
      metricsBefore: '$640/mo DB + cache infra; p95 API latency: 92 ms; 4 moving services to monitor',
      metricsAfter: '$48/mo single NVMe VPS + $1.80/mo R2 Litestream backups; p95 API latency: 8.5 ms',
      rootCause:
        'Their workload was 94% reads and only 35 writes/sec at peak—far below SQLite’s single-writer ceiling—yet they were paying the latency, complexity, and billing tax of a distributed database stack.',
      solutionSteps: [
        'Provisioned a dedicated 8-vCPU NVMe VPS with a persistent block volume mounted at `/var/lib/app` for `prod.db`.',
        'Enabled the standard production PRAGMAs (`WAL`, `synchronous = NORMAL`, `foreign_keys = ON`, `busy_timeout = 5000`, `cache_size = -128000`).',
        'Configured Litestream as a systemd sidecar streaming WAL frames every 1 second to Cloudflare R2 with 14-day point-in-time recovery.',
        'Set explicit graduation alerts: if peak write queue wait ever crosses 50 ms p99 or writes exceed 400 tx/sec, trigger the pre-tested Postgres migration plan.',
      ],
      solutionCode: `# systemd startup guard: restore from R2 if booting on a fresh volume,
# then run app + Litestream continuous WAL replication together
litestream restore -if-db-not-exists -o /var/lib/app/prod.db \\
  s3://saas-prod-r2/sqlite/prod.db

# Execute the app under Litestream supervision so WAL checkpoints & R2 sync
# stay coordinated and flush cleanly on SIGTERM
exec litestream replicate -exec "node /srv/app/dist/server.js"`,
    },
    bugHunt: {
      title: 'The Redeploy That Wiped Every Production User',
      prompt:
        'A team containerized their Node + SQLite app and deployed it to a cloud container host. Everything worked great for two days—then they pushed a one-line CSS fix, the container restarted, and every single customer account vanished! Spot the deployment bug.',
      brokenCode: `# Dockerfile
FROM node:22-slim
WORKDIR /app
COPY . .
RUN npm ci && npm run build

# Writes SQLite inside the container's ephemeral layer!
ENV DATABASE_PATH=/app/data/prod.db
CMD ["node", "dist/server.js"]`,
      hint: 'What happens to files written inside `/app/data/` inside a container when a new image is deployed—and where are the off-host backups?',
      whyBroken:
        'Container filesystems are **ephemeral**: deploying a new image throws away the old container layer and starts from a blank `/app/data/prod.db`. Worse, without a mounted persistent volume and off-host WAL replication (like Litestream to S3/R2), a host disk failure also causes total permanent data loss.',
      fixedCode: `# Dockerfile — store DB on an externally mounted persistent volume (/data)
# and pair with Litestream continuous replication to S3/R2
FROM node:22-slim
WORKDIR /app
COPY . .
RUN npm ci && npm run build

# Mount a persistent local NVMe volume at /data in your platform config!
ENV DATABASE_PATH=/data/prod.db
VOLUME ["/data"]

# Restore from S3/R2 if /data/prod.db is empty, then replicate WAL continuously
CMD ["sh", "-c", "litestream restore -if-db-not-exists -o /data/prod.db $REPLICA_URL && exec litestream replicate -exec 'node dist/server.js'"]`,
      takeaway:
        'Never store a production SQLite file on an ephemeral container disk or a shared network drive (NFS/EFS)—always mount a local persistent volume and stream WAL backups off-host with Litestream.',
    },
    practice: {
      prompt:
        'Write SQLite SQL for a local-first offline note edit: (1) create a `STRICT` `notes` table and `STRICT` `sync_outbox` table (with `CHECK (json_valid(payload))`), and (2) insert a new note and its corresponding outbox event atomically inside `BEGIN IMMEDIATE ... COMMIT`.',
      starterCode: `-- 1. Local domain table + offline sync outbox
CREATE TABLE notes (
  ...
) STRICT;

CREATE TABLE sync_outbox (
  ...
) STRICT;

-- 2. Atomic local write + outbox enqueue
BEGIN ...;
INSERT INTO notes ...;
INSERT INTO sync_outbox ...;
...;`,
      expectedKeywords: ['CREATE TABLE', 'notes', 'sync_outbox', 'json_valid', 'STRICT', 'BEGIN IMMEDIATE', 'INSERT INTO', 'COMMIT'],
      sampleOutput: `1 note saved locally in 0.05 ms | 1 outbox delta queued atomically for background sync`,
      hint: 'Validate `payload` with `CHECK (json_valid(payload))`, mark both tables `STRICT`, and wrap both `INSERT` statements in `BEGIN IMMEDIATE; ... COMMIT;`.',
      solutionCode: `CREATE TABLE notes (
  id         TEXT PRIMARY KEY,
  body       TEXT NOT NULL,
  updated_at INTEGER NOT NULL
) STRICT;

CREATE TABLE sync_outbox (
  seq        INTEGER PRIMARY KEY AUTOINCREMENT,
  note_id    TEXT NOT NULL,
  op         TEXT NOT NULL CHECK (op IN ('upsert', 'delete')),
  payload    TEXT NOT NULL CHECK (json_valid(payload)),
  created_at INTEGER NOT NULL
) STRICT;

BEGIN IMMEDIATE;
INSERT INTO notes (id, body, updated_at)
VALUES ('note_1', 'Works offline on flights', 1797450100);

INSERT INTO sync_outbox (note_id, op, payload, created_at)
VALUES ('note_1', 'upsert', '{"body":"Works offline on flights"}', 1797450100);
COMMIT;`,
      explanation:
        'Committing both the local table update and the `sync_outbox` record in one `BEGIN IMMEDIATE` transaction guarantees zero lost offline edits and instant 0 ms UI responsiveness.',
    },
    quizzes: [
      {
        question: 'Why must you NEVER host a live WAL-mode SQLite database on a shared network filesystem like NFS or AWS EFS across multiple app servers?',
        choices: [
          'Network filesystems cannot store files larger than 4 MB.',
          'SQLite WAL mode relies on local POSIX file locking and shared memory (`-shm`), which do not work reliably across machines on NFS/EFS and risk database corruption.',
          'Litestream refuses to run on Linux servers.',
        ],
        answer: 1,
        why: 'WAL’s `-shm` shared-memory index requires all processes to share the same OS kernel on one host; sharing a SQLite file over NFS/EFS breaks locking guarantees and causes corruption.',
      },
      {
        question: 'Which workload is the clearest signal to migrate from a single-VPS SQLite database to PostgreSQL?',
        choices: [
          'A mobile app that needs to read 5,000 rows offline on a plane.',
          'A single-server SaaS serving 200 reads/sec and 15 writes/sec.',
          'An API cluster of 8 horizontally scaled app servers all needing direct concurrent write access to one shared database at >1,500 write tx/sec.',
        ],
        answer: 2,
        why: 'Multi-server concurrent write scaling (>1,000 write tx/sec across multiple hosts) is PostgreSQL’s home turf, whereas offline apps and read-heavy single-node SaaS apps are SQLite’s sweet spot.',
      },
    ],
  },
]
