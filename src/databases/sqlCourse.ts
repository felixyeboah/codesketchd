import type {DbLesson} from './types'

export const sqlLessons: DbLesson[] = [
  // =========================================================================
  // 1.1 · Tables, Data Types & Constraints
  // =========================================================================
  {
    id: '1.1',
    slug: 'tables-and-constraints',
    title: 'Tables, Data Types & Constraints',
    subtitle: 'Design strict, bug-proof schemas with keys, exact types, CHECK rules, and 1NF–3NF normalization.',
    readTime: '12 min',
    analogyTitle: 'Airport customs and numbered boarding passes',
    analogy:
      'Think of a SQL table like a flight manifest guarded by airport customs. Every column has a strict passport rule (data type + constraints) checked at the border before a row is allowed inside. A Primary Key is the unique seat-and-ticket ID, and a Foreign Key is a boarding pass verified against the official passenger registry—nobody can board a flight under a passenger ID that does not exist.',
    concepts: [
      {
        name: 'Exact Data Types (Especially for Money & Time)',
        plain:
          'Every column declares one exact type—`INTEGER` or `BIGINT` for IDs and cents, `NUMERIC(10,2)` for fixed-point decimals, `TEXT` for strings, `BOOLEAN` for flags, and `TIMESTAMPTZ` for timezone-aware timestamps.',
        detail:
          'Never store currency in `FLOAT` or `DOUBLE PRECISION`: binary floating-point cannot represent `0.10` or `0.20` cleanly, so `0.1 + 0.2` drifts to `0.30000000000000004` and breaks accounting reconciliation. Storing minor units (`amount_cents BIGINT`) or `NUMERIC(12,2)` keeps penny-accurate math.',
        badge: 'Schema-on-write',
      },
      {
        name: 'Primary Keys & Foreign Keys',
        plain:
          'A `PRIMARY KEY` uniquely identifies every row (`id`) and is never `NULL`. A `FOREIGN KEY` (`REFERENCES customers(id)`) links a child row to an existing parent row.',
        detail:
          'Foreign keys enforce referential integrity inside the database engine itself. Choose the deletion rule intentionally: `ON DELETE RESTRICT` blocks deleting a customer who still has invoices (safe default), `ON DELETE CASCADE` deletes child rows automatically (good for session tokens), and `ON DELETE SET NULL` keeps historical records while unlinking the deleted parent.',
        badge: 'Zero orphan rows',
      },
      {
        name: 'Constraints: NOT NULL, UNIQUE, CHECK & DEFAULT',
        plain:
          'Constraints act as always-on bouncers at the database door—blocking missing emails (`NOT NULL`), duplicate usernames (`UNIQUE`), impossible prices (`CHECK (price_cents > 0)`), and filling safe defaults (`DEFAULT NOW()`).',
        detail:
          'Application-level validation is great for friendly UI errors, but it can be bypassed by background workers, admin scripts, migrations, or concurrent requests. Putting constraints directly in `CREATE TABLE` guarantees every writer obeys the exact same invariants.',
        badge: 'Database bouncers',
      },
      {
        name: 'Normalization (1NF → 2NF → 3NF)',
        plain:
          'Store every fact in exactly one canonical place so updating a customer email or product name never leaves stale copies scattered across 500 old rows.',
        detail:
          '1NF requires atomic cells (one value per column—no `"coffee,tea,cake"` CSV strings). 2NF removes partial dependencies on composite primary keys (every non-key column must depend on the *whole* key). 3NF removes transitive dependencies (non-key columns should not depend on other non-key columns, like storing `city_tax_rate` on every order instead of a `cities` table).',
        badge: '1NF · 2NF · 3NF',
      },
    ],
    examples: [
      {
        title: 'Creating guarded customers & orders tables',
        goal: 'Define two linked tables where invalid emails, negative totals, and orphan customer IDs are rejected automatically.',
        code: `CREATE TABLE customers (
  id         BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email      TEXT NOT NULL UNIQUE,
  full_name  TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE orders (
  id          BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  customer_id BIGINT NOT NULL REFERENCES customers(id) ON DELETE RESTRICT,
  status      TEXT NOT NULL DEFAULT 'pending'
              CHECK (status IN ('pending', 'paid', 'shipped', 'cancelled')),
  total_cents INTEGER NOT NULL CHECK (total_cents > 0)
);`,
        inputTable: {
          title: 'Incoming INSERT attempts (customers already has id=1 Ada, id=2 Ben)',
          columns: ['attempt', 'customer_id', 'status', 'total_cents', 'expected_outcome'],
          rows: [
            ['#1', '1', 'paid', '4200', 'PASS (valid FK + CHECK)'],
            ['#2', '999', 'paid', '1500', 'REJECT (FK: customer 999 missing)'],
            ['#3', '2', 'paid', '-500', 'REJECT (CHECK: total_cents <= 0)'],
            ['#4', '2', 'shipped', '8900', 'PASS (valid FK + CHECK)'],
          ],
        },
        outputTable: {
          title: 'Resulting rows saved in orders',
          columns: ['id', 'customer_id', 'status', 'total_cents'],
          rows: [
            ['1', '1', 'paid', '4200'],
            ['2', '2', 'shipped', '8900'],
          ],
        },
        walkthrough: [
          'Attempt #1 and #4 satisfy every rule: `customer_id` exists in `customers`, `status` is in the allowed list, and `total_cents > 0`.',
          'Attempt #2 fails immediately with a foreign-key violation because customer `999` does not exist—preventing an orphan order.',
          'Attempt #3 fails the `CHECK (total_cents > 0)` constraint, stopping a negative-charge bug before it ever touches disk.',
        ],
      },
      {
        title: 'Multi-column CHECK constraints for exact pricing',
        goal: 'Ensure discounts can never exceed the item price and quantities are strictly positive using integer cents.',
        code: `CREATE TABLE line_items (
  id             BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  sku            TEXT NOT NULL,
  quantity       INTEGER NOT NULL CHECK (quantity > 0),
  unit_cents     INTEGER NOT NULL CHECK (unit_cents > 0),
  discount_cents INTEGER NOT NULL DEFAULT 0,
  CONSTRAINT valid_discount CHECK (
    discount_cents >= 0 AND discount_cents <= unit_cents * quantity
  )
);

-- Query net line totals with exact integer math
SELECT id, sku, quantity,
       (unit_cents * quantity - discount_cents) AS net_cents
FROM line_items;`,
        inputTable: {
          title: 'Attempted line_items payloads',
          columns: ['sku', 'quantity', 'unit_cents', 'discount_cents'],
          rows: [
            ['BEAN-ETH', '2', '1800', '400'],
            ['MUG-CER', '1', '2400', '3000'],
            ['GRIND-PRO', '0', '9500', '0'],
            ['FILT-V60', '3', '700', '0'],
          ],
        },
        outputTable: {
          title: 'Accepted line_items with exact net_cents',
          columns: ['id', 'sku', 'quantity', 'net_cents'],
          rows: [
            ['1', 'BEAN-ETH', '2', '3200'],
            ['2', 'FILT-V60', '3', '2100'],
          ],
        },
        walkthrough: [
          '`MUG-CER` is blocked by the table-level `valid_discount` constraint because `3000 > 2400 * 1` would create a negative line total.',
          '`GRIND-PRO` is blocked by `CHECK (quantity > 0)`—zero-item rows never pollute inventory or revenue reports.',
          'Because prices are stored as integer cents, `2 * 1800 - 400 = 3200` (`$32.00`) has zero floating-point rounding drift.',
        ],
      },
      {
        title: 'Normalizing a messy spreadsheet (1NF → 3NF)',
        goal: 'Eliminate comma-separated columns and repeated customer contact details by splitting into normalized tables.',
        code: `-- Before: messy_orders violates 1NF (CSV items) and 3NF (customer_email repeated)
-- After: 3NF split keeps customers canonical and items atomic
CREATE TABLE customers (
  id    INTEGER PRIMARY KEY,
  email TEXT NOT NULL UNIQUE
);

CREATE TABLE order_items (
  order_id    INTEGER NOT NULL,
  customer_id INTEGER NOT NULL REFERENCES customers(id),
  item_sku    TEXT NOT NULL,
  PRIMARY KEY (order_id, item_sku)
);

SELECT order_id, customer_id, item_sku
FROM order_items
ORDER BY order_id, item_sku;`,
        inputTable: {
          title: 'Before: messy_orders (unnormalized — violates 1NF & 3NF)',
          columns: ['order_id', 'customer_email', 'items_csv'],
          rows: [
            ['101', 'ada@shop.dev', 'LATTE,MUFFIN'],
            ['102', 'ada@shop.dev', 'ESPRESSO'],
            ['103', 'ben@shop.dev', 'MATCHA,MUFFIN'],
          ],
        },
        outputTable: {
          title: 'After: order_items (3NF — customers holds 1=ada@shop.dev, 2=ben@shop.dev)',
          columns: ['order_id', 'customer_id', 'item_sku'],
          rows: [
            ['101', '1', 'LATTE'],
            ['101', '1', 'MUFFIN'],
            ['102', '1', 'ESPRESSO'],
            ['103', '2', 'MATCHA'],
            ['103', '2', 'MUFFIN'],
          ],
        },
        walkthrough: [
          '1NF fix: `"LATTE,MUFFIN"` is split into one atomic row per `(order_id, item_sku)` so SQL can count, index, and join individual items.',
          '3NF fix: `ada@shop.dev` is moved to `customers` (`id = 1`); if Ada changes her email, one single `UPDATE` fixes every order.',
          'Composite primary key `(order_id, item_sku)` guarantees the same SKU cannot accidentally be duplicated on the same order.',
        ],
      },
    ],
    caseStudy: {
      title: 'Stopping the $42,000 Negative-Quantity Checkout Bug',
      scenario:
        'A fast-growing online retailer validated cart quantities only in React and a Node.js middleware. During a holiday sale, a mobile app retry bug plus a tampered API request sent `quantity = -3` and re-submitted identical checkout payloads twice—issuing store credits instead of charges and creating duplicate shipments.',
      metricsBefore: '147 corrupt ledger rows/month · $42,180 reconciliation loss · 6 hrs/week manual DB cleanup',
      metricsAfter: '0 corrupt rows · 0 duplicate orders · 100% invalid writes blocked in <0.4 ms at the DB layer',
      rootCause:
        'The `orders` and `order_items` tables had zero `CHECK` constraints on `quantity` or `total_cents`, no `UNIQUE` idempotency key, and no foreign key linking `order_items.order_id` to `orders.id`.',
      solutionSteps: [
        'Audit and clean existing corrupt rows so new constraints can be validated cleanly.',
        'Add `CHECK (quantity > 0)` and `CHECK (unit_cents >= 0)` directly onto `order_items`.',
        'Add a `UNIQUE (idempotency_key)` constraint on `orders` so retried HTTP requests never create duplicate orders.',
        'Attach `FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE RESTRICT` to eliminate orphan line items.',
      ],
      solutionCode: `ALTER TABLE orders
  ADD COLUMN idempotency_key TEXT NOT NULL,
  ADD CONSTRAINT uq_orders_idempotency UNIQUE (idempotency_key),
  ADD CONSTRAINT chk_orders_total_positive CHECK (total_cents > 0);

ALTER TABLE order_items
  ADD CONSTRAINT fk_items_order
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE RESTRICT,
  ADD CONSTRAINT chk_items_qty_positive CHECK (quantity > 0),
  ADD CONSTRAINT chk_items_price_nonneg CHECK (unit_cents >= 0);`,
    },
    bugHunt: {
      title: 'The Always-True Discount Constraint',
      prompt:
        'An engineer added a `CHECK` constraint so coupons only allow discounts between 1% and 100%, yet someone just inserted `-50` and `500` without any error. Spot the bug!',
      brokenCode: `CREATE TABLE coupons (
  id          BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  code        TEXT NOT NULL UNIQUE,
  percent_off INTEGER NOT NULL
              CHECK (percent_off > 0 OR percent_off <= 100)
);`,
      hint: 'Test `percent_off = -50` and `percent_off = 500` against that boolean expression.',
      whyBroken:
        'Using `OR` instead of `AND` makes the condition true for *every possible integer*! `-50` satisfies `<= 100`, and `500` satisfies `> 0`, so the constraint silently accepts all numbers.',
      fixedCode: `CREATE TABLE coupons (
  id          BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  code        TEXT NOT NULL UNIQUE,
  percent_off INTEGER NOT NULL
              CHECK (percent_off > 0 AND percent_off <= 100)
);`,
      takeaway:
        'Bounded range checks always use `AND` (or `CHECK (percent_off BETWEEN 1 AND 100)`). Always test your constraints with one failing `INSERT` right after creating them.',
    },
    practice: {
      prompt:
        'Write a `CREATE TABLE invoices` statement with: `id` as a `BIGINT PRIMARY KEY`, `customer_id` (`BIGINT NOT NULL`) referencing `customers(id)`, `invoice_number` (`TEXT NOT NULL UNIQUE`), and `amount_cents` (`INTEGER NOT NULL`) with a `CHECK` requiring `amount_cents > 0`.',
      starterCode: `CREATE TABLE invoices (
  -- Add id, customer_id FK, invoice_number UNIQUE, and amount_cents CHECK
);`,
      expectedKeywords: ['create table', 'primary key', 'references', 'not null', 'unique', 'check'],
      sampleOutput: `Table "invoices" created.
Columns: id (PK), customer_id (FK -> customers.id), invoice_number (UNIQUE NOT NULL), amount_cents (CHECK > 0)`,
      hint: 'Use `REFERENCES customers(id)` for the foreign key, `UNIQUE` on `invoice_number`, and `CHECK (amount_cents > 0)` on `amount_cents`.',
      solutionCode: `CREATE TABLE invoices (
  id             BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  customer_id    BIGINT NOT NULL REFERENCES customers(id) ON DELETE RESTRICT,
  invoice_number TEXT NOT NULL UNIQUE,
  amount_cents   INTEGER NOT NULL CHECK (amount_cents > 0)
);`,
      explanation:
        'Every invariant lives in the schema: `PRIMARY KEY` identifies each invoice, `REFERENCES customers(id)` blocks orphan bills, `UNIQUE` prevents duplicate invoice numbers, and `CHECK (amount_cents > 0)` guarantees positive totals.',
    },
    quizzes: [
      {
        question: 'Why should currency values be stored as `INTEGER` cents or `NUMERIC(10,2)` instead of `FLOAT`?',
        choices: [
          '`FLOAT` cannot be indexed in SQL databases.',
          'Binary floating-point introduces tiny rounding errors (like `0.1 + 0.2 = 0.30000000000000004`) that break financial totals.',
          '`FLOAT` only supports positive numbers and rejects refunds.',
        ],
        answer: 1,
        why: 'IEEE-754 binary floats approximate base-10 decimals, causing penny drift when summing thousands of transactions. Integer cents and `NUMERIC` keep exact decimal precision.',
      },
      {
        question: 'A `subscriptions` table stores `(id, user_id, plan_id, plan_monthly_price)` where `plan_monthly_price` depends on `plan_id`, not `id`. Which normal form does this violate?',
        choices: [
          'First Normal Form (1NF)',
          'Third Normal Form (3NF)',
          'None—repeating prices on every row is always required by SQL',
        ],
        answer: 1,
        why: 'This is a transitive dependency (`id → plan_id → plan_monthly_price`), which violates 3NF. Storing `plan_monthly_price` once in a `plans` table prevents update anomalies when prices change.',
      },
    ],
  },

  // =========================================================================
  // 1.2 · Filtering, Sorting & Keyset Pagination
  // =========================================================================
  {
    id: '1.2',
    slug: 'filtering-sorting-pagination',
    title: 'Filtering, Sorting & Keyset Pagination',
    subtitle: 'Master WHERE logic, three-valued NULL traps, deterministic ORDER BY, and fast O(1) cursor pagination.',
    readTime: '11 min',
    analogyTitle: 'Bookmarking a shelf instead of counting from book #1',
    analogy:
      'Using `LIMIT 20 OFFSET 50000` is like walking into a library, counting 50,000 books one by one from the front door, tossing them aside, and handing you the next 20. Keyset pagination (`WHERE id < 84210 LIMIT 20`) hands you a bookmark so you jump straight to the exact shelf in milliseconds—even on page 2,500.',
    concepts: [
      {
        name: 'WHERE Predicates & Operator Precedence',
        plain:
          '`WHERE` tests every row using `=`, `<>`, `IN (...)`, `BETWEEN`, and `LIKE`. Crucially, `AND` binds tighter than `OR`—just like multiplication beats addition in math.',
        detail:
          'Always wrap mixed `OR` clauses in parentheses: `WHERE (status = \'paid\' OR status = \'shipped\') AND total_cents >= 2000`. Also remember `BETWEEN a AND b` is *inclusive* on both ends, which makes `>= start AND < next_day` far safer for timestamps so midnight rows are never double-counted.',
        badge: 'Row filtering',
      },
      {
        name: 'Three-Valued Logic: IS NULL vs = NULL',
        plain:
          'In SQL, `NULL` means "unknown"—not zero and not an empty string. Comparing anything with `= NULL` or `!= NULL` returns `UNKNOWN` (never `TRUE`), so `WHERE deleted_at = NULL` always returns zero rows.',
        detail:
          'Always test missing values with `IS NULL` or `IS NOT NULL`. When comparing two nullable columns (or checking "not equal including NULL"), use `IS DISTINCT FROM` (standard SQL) so `NULL IS DISTINCT FROM \'active\'` cleanly evaluates to `TRUE`.',
        badge: 'NULL != NULL',
      },
      {
        name: 'Deterministic ORDER BY with Tie-Breakers',
        plain:
          'Without `ORDER BY`, SQL gives zero guarantee of row order. Even *with* `ORDER BY created_at DESC`, two rows created in the same millisecond can flip positions between requests.',
        detail:
          'Always add a unique column as the final tie-breaker, such as `ORDER BY created_at DESC, id DESC`. You can also control where `NULL` values sort using `NULLS LAST` or `NULLS FIRST` so uncompleted tasks or unranked items stay where users expect them.',
        badge: 'Stable ordering',
      },
      {
        name: 'LIMIT/OFFSET vs Keyset (Cursor) Pagination',
        plain:
          '`OFFSET N` forces the database to scan and discard `N` rows on every deep page, and newly inserted rows shift the list so users see duplicate items on the next page.',
        detail:
          'Keyset (cursor) pagination remembers the last row\'s sort key (`last_created_at`, `last_id`) and asks for `WHERE (created_at, id) < ($1, $2) ORDER BY created_at DESC, id DESC LIMIT 20`. Backed by a composite index on `(created_at DESC, id DESC)`, page 50,000 is just as fast as page 1.',
        badge: 'O(1) seek',
      },
    ],
    examples: [
      {
        title: 'Filtering with IN, BETWEEN, and safe parentheses',
        goal: 'Fetch paid or shipped orders between $20.00 and $100.00 placed in March 2025, sorted highest total first.',
        code: `SELECT id, status, total_cents, created_at
FROM orders
WHERE status IN ('paid', 'shipped')
  AND total_cents BETWEEN 2000 AND 10000
  AND created_at >= '2025-03-01'
  AND created_at <  '2025-04-01'
ORDER BY total_cents DESC, id ASC;`,
        inputTable: {
          title: 'Input: orders',
          columns: ['id', 'status', 'total_cents', 'created_at'],
          rows: [
            ['101', 'paid', '4500', '2025-03-04'],
            ['102', 'cancelled', '6000', '2025-03-05'],
            ['103', 'shipped', '12500', '2025-03-08'],
            ['104', 'shipped', '8000', '2025-03-11'],
            ['105', 'paid', '8000', '2025-03-14'],
            ['106', 'paid', '3000', '2025-04-01'],
          ],
        },
        outputTable: {
          title: 'Output: Matching March orders (deterministic tie-break)',
          columns: ['id', 'status', 'total_cents', 'created_at'],
          rows: [
            ['104', 'shipped', '8000', '2025-03-11'],
            ['105', 'paid', '8000', '2025-03-14'],
            ['101', 'paid', '4500', '2025-03-04'],
          ],
        },
        walkthrough: [
          'Row `102` is dropped by `IN (\'paid\', \'shipped\')`, row `103` exceeds `10000`, and row `106` is excluded by `< \'2025-04-01\'` (half-open date range).',
          'Rows `104` and `105` tie at `8000` cents, so the secondary sort `id ASC` guarantees `104` always appears before `105`.',
          'Using `IN (...)` is both shorter and less error-prone than chaining multiple `OR` conditions.',
        ],
      },
      {
        title: 'Handling NULL safely with IS NULL and NULLS LAST',
        goal: 'List all unfinished tasks (`completed_at IS NULL`) and sort urgent due dates first while pushing undated tasks to the bottom.',
        code: `SELECT id, title, due_date
FROM tasks
WHERE completed_at IS NULL
ORDER BY due_date ASC NULLS LAST, id ASC;`,
        inputTable: {
          title: 'Input: tasks',
          columns: ['id', 'title', 'due_date', 'completed_at'],
          rows: [
            ['1', 'Ship onboarding email', '2025-03-12', '2025-03-10'],
            ['2', 'Rotate API keys', '2025-03-15', 'NULL'],
            ['3', 'Draft Q2 roadmap', 'NULL', 'NULL'],
            ['4', 'Fix billing webhook', '2025-03-11', 'NULL'],
          ],
        },
        outputTable: {
          title: 'Output: Open tasks sorted by urgency',
          columns: ['id', 'title', 'due_date'],
          rows: [
            ['4', 'Fix billing webhook', '2025-03-11'],
            ['2', 'Rotate API keys', '2025-03-15'],
            ['3', 'Draft Q2 roadmap', 'NULL'],
          ],
        },
        walkthrough: [
          'Task #1 has a `completed_at` timestamp, so `WHERE completed_at IS NULL` excludes it immediately.',
          'Writing `completed_at = NULL` instead would have evaluated to `UNKNOWN` on every row and returned an empty table.',
          '`ORDER BY due_date ASC NULLS LAST` keeps `2025-03-11` at the top and prevents the undated roadmap task (`NULL`) from jumping ahead of real deadlines.',
        ],
      },
      {
        title: 'Keyset (Cursor) Pagination on a live event feed',
        goal: 'Fetch page 2 (next 2 events) directly after page 1\'s last cursor `(2025-03-10 14:00, id = 104)` without OFFSET drift.',
        code: `-- Page 1 returned rows 106 and 104; client sends cursor ('2025-03-10 14:00', 104)
SELECT id, event_type, created_at
FROM events
WHERE (created_at, id) < ('2025-03-10 14:00', 104)
ORDER BY created_at DESC, id DESC
LIMIT 2;`,
        inputTable: {
          title: 'Input: events (note row 104 and 103 share the exact same timestamp!)',
          columns: ['id', 'event_type', 'created_at'],
          rows: [
            ['106', 'login', '2025-03-10 14:05'],
            ['104', 'purchase', '2025-03-10 14:00'],
            ['103', 'signup', '2025-03-10 14:00'],
            ['102', 'logout', '2025-03-10 13:55'],
            ['101', 'login', '2025-03-10 13:40'],
          ],
        },
        outputTable: {
          title: 'Output: Page 2 (zero skipped or duplicated rows)',
          columns: ['id', 'event_type', 'created_at'],
          rows: [
            ['103', 'signup', '2025-03-10 14:00'],
            ['102', 'logout', '2025-03-10 13:55'],
          ],
        },
        walkthrough: [
          'Row-value comparison `(created_at, id) < (\'2025-03-10 14:00\', 104)` means: either `created_at` is earlier, OR `created_at` is equal and `id < 104`.',
          'Because `103 < 104`, row `103` (which shares the exact `14:00` timestamp with `104`) is cleanly included as the first item of Page 2.',
          'Even if 50 brand-new events arrive at `14:06`, Page 2 never shifts or duplicates row `104`.',
        ],
      },
    ],
    caseStudy: {
      title: 'Fixing a 4.8-Second Audit Log on Page 500',
      scenario:
        'A B2B SaaS compliance portal paginated organization audit logs using `LIMIT 50 OFFSET (page - 1) * 50`. Customers exporting deep history experienced 5-second timeouts, and live background events caused rows to appear twice across page boundaries.',
      metricsBefore: 'p99 latency: 4,820 ms on page 500 · 25,050 rows scanned per request · frequent duplicate rows',
      metricsAfter: 'p99 latency: 4.2 ms on page 500 (1,147× faster) · 50 rows scanned per request · zero drift',
      rootCause:
        '`OFFSET 25000` forced the database to walk 25,050 index entries in order just to throw away the first 25,000, and live inserts shifted row positions between page fetches.',
      solutionSteps: [
        'Create a composite B-tree index matching the exact filter and sort order: `(org_id, created_at DESC, id DESC)`.',
        'Encode the last returned row\'s `(created_at, id)` into an opaque base64 `next_cursor` token returned by the API.',
        'Replace `OFFSET` with a tuple cursor predicate `WHERE org_id = $1 AND (created_at, id) < ($2, $3)`.',
        'Fetch `LIMIT 51` (page size + 1) to know cheaply whether a next page exists without running a slow `COUNT(*)`.',
      ],
      solutionCode: `CREATE INDEX idx_audit_org_cursor
  ON audit_logs (org_id, created_at DESC, id DESC);

SELECT id, actor_id, action, created_at
FROM audit_logs
WHERE org_id = $1
  AND (created_at, id) < ($2, $3)
ORDER BY created_at DESC, id DESC
LIMIT 51;`,
    },
    bugHunt: {
      title: 'The Leaked Deleted Admins & Missing Staff Bug',
      prompt:
        'This query is supposed to list active admins and staff members (`deleted_at` is missing), but in production it returns deleted admins and ZERO staff members. Find BOTH bugs!',
      brokenCode: `SELECT id, email, role
FROM users
WHERE role = 'admin' OR role = 'staff'
  AND deleted_at = NULL
ORDER BY id;`,
      hint: 'Check operator precedence between `OR` and `AND`, then look closely at `= NULL`.',
      whyBroken:
        'Bug 1: `AND` binds tighter than `OR`, so SQL parses this as `role = \'admin\' OR (role = \'staff\' AND deleted_at = NULL)`—returning *every* admin even if deleted! Bug 2: `deleted_at = NULL` always evaluates to `UNKNOWN`, so the staff branch is always false.',
      fixedCode: `SELECT id, email, role
FROM users
WHERE role IN ('admin', 'staff')
  AND deleted_at IS NULL
ORDER BY id;`,
      takeaway:
        'Never compare against `NULL` with `=` or `!=`—always use `IS NULL` / `IS NOT NULL`. And replace chained `OR` equality checks with `IN (...)` (or wrap `OR` in explicit parentheses).',
    },
    practice: {
      prompt:
        'Write a query on `tickets(id, status, priority, archived_at)` that returns the next `20` non-archived (`archived_at IS NULL`) tickets whose status is `\'open\'` or `\'pending\'` with keyset cursor `id < 500`, sorted newest first (`id DESC`).',
      starterCode: `SELECT id, status, priority
FROM tickets
-- Filter status IN (...), archived_at IS NULL, cursor id < 500, sort & limit`,
      expectedKeywords: ['select', 'where', 'in', 'is null', 'order by', 'limit'],
      sampleOutput: `id  | status  | priority
----+---------+---------
498 | open    | high
495 | pending | normal
491 | open    | low`,
      hint: 'Combine `status IN (\'open\', \'pending\')`, `archived_at IS NULL`, and `id < 500` with `AND`, then finish with `ORDER BY id DESC LIMIT 20`.',
      solutionCode: `SELECT id, status, priority
FROM tickets
WHERE status IN ('open', 'pending')
  AND archived_at IS NULL
  AND id < 500
ORDER BY id DESC
LIMIT 20;`,
      explanation:
        'Using `IN` keeps the status filter readable, `IS NULL` safely matches active tickets, `id < 500` jumps straight to the cursor position in `O(log N)` via the primary key index, and `ORDER BY id DESC LIMIT 20` fetches the exact next page.',
    },
    quizzes: [
      {
        question: 'A row has `deleted_at = NULL`. Does `WHERE deleted_at != \'2025-01-01\'` include that row?',
        choices: [
          'Yes, because `NULL` is different from `\'2025-01-01\'`.',
          'No, because any `=` or `!=` comparison with `NULL` evaluates to `UNKNOWN`, and `WHERE` only keeps `TRUE` rows.',
          'It throws a syntax error at parse time.',
        ],
        answer: 1,
        why: 'SQL uses three-valued logic (`TRUE`, `FALSE`, `UNKNOWN`). `NULL != \'2025-01-01\'` yields `UNKNOWN`, which `WHERE` filters out. Use `IS DISTINCT FROM` or `(deleted_at IS NULL OR deleted_at != \'2025-01-01\')` instead.',
      },
      {
        question: 'Why can `LIMIT 20 OFFSET 20` show duplicate items when a user scrolls through a live social feed?',
        choices: [
          '`OFFSET` automatically sorts rows in random order.',
          'If new posts are inserted at the top before page 2 loads, older rows shift down into positions 21–40 and reappear.',
          '`LIMIT` ignores `ORDER BY` whenever `OFFSET` is greater than zero.',
        ],
        answer: 1,
        why: '`OFFSET` counts by row position rather than row identity. Keyset pagination (`WHERE id < last_seen_id`) anchors to a specific row so new inserts never shift the next page.',
      },
    ],
  },

  // =========================================================================
  // 1.3 · Aggregations, GROUP BY & HAVING
  // =========================================================================
  {
    id: '1.3',
    slug: 'grouping-and-aggregates',
    title: 'Aggregations, GROUP BY & HAVING',
    subtitle: 'Summarize millions of rows accurately, handle NULLs with COALESCE, and internalize SQL\'s 7-stage execution order.',
    readTime: '12 min',
    analogyTitle: 'Sorting laundry into baskets before weighing',
    analogy:
      'Imagine sorting a pile of clothes. `WHERE` tosses out damaged items *before* you sort anything. `GROUP BY` separates the remaining clothes into labeled baskets (whites, darks, towels). Aggregate functions (`COUNT`, `SUM`, `AVG`) weigh and count each basket. Finally, `HAVING` keeps only the baskets heavy enough to justify running a wash cycle.',
    concepts: [
      {
        name: 'Aggregate Functions & NULL Math',
        plain:
          '`COUNT(*)` counts every row in a group (even rows with `NULL`s), while `COUNT(col)`, `SUM(col)`, `AVG(col)`, `MIN(col)`, and `MAX(col)` quietly skip `NULL` values.',
        detail:
          'That distinction matters hugely for averages: on values `(100, 200, NULL, 300)`, `AVG(col)` returns `200` (`600 / 3`), NOT `150` (`600 / 4`). If missing values should count as zero, write `AVG(COALESCE(col, 0))`. Use `COUNT(DISTINCT user_id)` when you need unique people rather than total events.',
        badge: 'COUNT · SUM · AVG',
      },
      {
        name: 'GROUP BY Rules & COALESCE Safety',
        plain:
          '`GROUP BY` collapses all rows sharing the same key into one summary row. Every non-aggregated column in `SELECT` must appear in `GROUP BY`.',
        detail:
          'If all values in a group are `NULL` (or no rows match), `SUM(col)` returns `NULL` instead of `0`. Wrapping aggregates in `COALESCE(SUM(tip_cents), 0)` guarantees clean numeric outputs so charts and API JSON serializers never blow up on `null`.',
        badge: 'Clean buckets',
      },
      {
        name: 'WHERE vs HAVING',
        plain:
          '`WHERE` filters individual raw rows *before* grouping; `HAVING` filters whole groups *after* aggregates like `COUNT(*)` or `SUM(...)` are computed.',
        detail:
          'Never put a plain row filter (like `status = \'paid\'` or `created_at >= \'2025-01-01\'`) inside `HAVING`. Putting it in `WHERE` lets the database use indexes and shrink the dataset *before* spending CPU and RAM building hash groups.',
        badge: 'Pre vs post group',
      },
      {
        name: 'The Exact 7-Stage SQL Execution Order',
        plain:
          'Even though you type `SELECT` first, SQL logically executes: 1. `FROM` (& `JOIN`) → 2. `WHERE` → 3. `GROUP BY` → 4. `HAVING` → 5. `SELECT` (& `DISTINCT`) → 6. `ORDER BY` → 7. `LIMIT / OFFSET`.',
        detail:
          'Memorizing these 7 stages unlocks SQL debugging overnight: it immediately explains why a column alias defined in `SELECT` (stage 5) works in `ORDER BY` (stage 6) but throws "column does not exist" inside `WHERE` (stage 2) or `HAVING` (stage 4).',
        badge: '7 exact stages',
      },
    ],
    examples: [
      {
        title: 'Category revenue rollup with COALESCE',
        goal: 'Compute order count, total revenue, and total tips per product category while turning NULL tips into 0.',
        code: `SELECT category,
       COUNT(*)                    AS item_count,
       SUM(price_cents)            AS revenue_cents,
       COALESCE(SUM(tip_cents), 0) AS tips_cents
FROM order_lines
GROUP BY category
ORDER BY revenue_cents DESC;`,
        inputTable: {
          title: 'Input: order_lines',
          columns: ['id', 'category', 'price_cents', 'tip_cents'],
          rows: [
            ['1', 'coffee', '500', '100'],
            ['2', 'coffee', '650', 'NULL'],
            ['3', 'pastry', '450', 'NULL'],
            ['4', 'pastry', '400', 'NULL'],
            ['5', 'beans', '1800', '200'],
          ],
        },
        outputTable: {
          title: 'Output: Summarized by category',
          columns: ['category', 'item_count', 'revenue_cents', 'tips_cents'],
          rows: [
            ['beans', '1', '1800', '200'],
            ['coffee', '2', '1150', '100'],
            ['pastry', '2', '850', '0'],
          ],
        },
        walkthrough: [
          '`GROUP BY category` forms three buckets: `beans`, `coffee`, and `pastry`.',
          'In `pastry`, every row has `tip_cents = NULL`, so bare `SUM(tip_cents)` would return `NULL`; `COALESCE(..., 0)` cleanly converts it to `0`.',
          '`ORDER BY revenue_cents DESC` works with the alias because stage 6 (`ORDER BY`) runs right after stage 5 (`SELECT`).',
        ],
      },
      {
        title: 'Combining WHERE and HAVING to find VIP customers',
        goal: 'Exclude refunded orders first, group by customer, and return only customers who spent at least $100 (`10000` cents).',
        code: `SELECT customer_id,
       COUNT(*)         AS paid_orders,
       SUM(total_cents) AS total_spent_cents
FROM orders
WHERE status = 'paid'
GROUP BY customer_id
HAVING SUM(total_cents) >= 10000
ORDER BY total_spent_cents DESC;`,
        inputTable: {
          title: 'Input: orders',
          columns: ['id', 'customer_id', 'status', 'total_cents'],
          rows: [
            ['1', '10', 'paid', '6000'],
            ['2', '10', 'paid', '5500'],
            ['3', '11', 'refunded', '15000'],
            ['4', '11', 'paid', '4000'],
            ['5', '12', 'paid', '12000'],
            ['6', '13', 'paid', '3500'],
          ],
        },
        outputTable: {
          title: 'Output: VIP customers (>= $100 net paid)',
          columns: ['customer_id', 'paid_orders', 'total_spent_cents'],
          rows: [
            ['12', '1', '12000'],
            ['10', '2', '11500'],
          ],
        },
        walkthrough: [
          'Stage 2 (`WHERE status = \'paid\'`) discards row #3 (`refunded`, `15000`) before grouping—so customer `11` only has `4000` cents left.',
          'Stage 3 (`GROUP BY customer_id`) totals customer `10` (`11500`), `11` (`4000`), `12` (`12000`), and `13` (`3500`).',
          'Stage 4 (`HAVING SUM(total_cents) >= 10000`) keeps only customers `12` and `10`.',
        ],
      },
      {
        title: 'Single-pass dashboard metrics with conditional aggregation',
        goal: 'Count unique accounts, active vs churned subscriptions, and active MRR per plan in one table scan.',
        code: `SELECT plan,
       COUNT(DISTINCT account_id)                              AS accounts,
       SUM(CASE WHEN status = 'active'  THEN 1 ELSE 0 END)     AS active_cnt,
       SUM(CASE WHEN status = 'churned' THEN 1 ELSE 0 END)     AS churned_cnt,
       COALESCE(SUM(CASE WHEN status = 'active' THEN mrr_cents END), 0) AS active_mrr
FROM subscriptions
GROUP BY plan
ORDER BY active_mrr DESC;`,
        inputTable: {
          title: 'Input: subscriptions',
          columns: ['id', 'account_id', 'plan', 'status', 'mrr_cents'],
          rows: [
            ['1', 'A1', 'pro', 'active', '4900'],
            ['2', 'A2', 'pro', 'active', '4900'],
            ['3', 'A2', 'pro', 'churned', '4900'],
            ['4', 'A3', 'team', 'active', '19900'],
            ['5', 'A4', 'starter', 'churned', '1500'],
          ],
        },
        outputTable: {
          title: 'Output: Plan health breakdown',
          columns: ['plan', 'accounts', 'active_cnt', 'churned_cnt', 'active_mrr'],
          rows: [
            ['team', '1', '1', '0', '19900'],
            ['pro', '2', '2', '1', '9800'],
            ['starter', '1', '0', '1', '0'],
          ],
        },
        walkthrough: [
          '`COUNT(DISTINCT account_id)` counts `A2` only once for `pro` even though `A2` appears in two subscription rows.',
          'Conditional `SUM(CASE WHEN ...)` acts like a pivot table inside a single scan—no need to run three separate queries.',
          'For `starter`, zero rows are active, so `COALESCE(..., 0)` turns `NULL` into `0` cleanly.',
        ],
      },
    ],
    caseStudy: {
      title: '18× Faster Analytics by Pushing Filters from HAVING to WHERE',
      scenario:
        'A SaaS executive dashboard summarized active tenants from a 42-million-row `usage_events` table spanning 3 years. Every morning the query timed out and spiked database memory.',
      metricsBefore: 'Runtime: 34.6 seconds · Peak hash memory: 2.4 GB · 42M rows aggregated',
      metricsAfter: 'Runtime: 1.9 seconds (18.2× faster) · Peak memory: 110 MB · 2.5M rows aggregated',
      rootCause:
        'The query grouped by `(tenant_id, event_date)` first and put `event_date >= \'2025-01-01\'` inside `HAVING`, forcing the database to scan and hash all 3 years of history before discarding 94% of the groups.',
      solutionSteps: [
        'Inspect the execution plan (`EXPLAIN ANALYZE`) and spot the full sequential scan feeding a massive `HashAggregate` node.',
        'Move non-aggregate predicates (`event_date >= \'2025-01-01\'` and `event_type = \'api_call\'`) from `HAVING` into `WHERE`.',
        'Keep only true post-aggregation predicates (`HAVING COUNT(*) >= 100`) in `HAVING`.',
        'Support the `WHERE` filter with a covering index on `(event_date, tenant_id)`.',
      ],
      solutionCode: `-- Fast: index filters 94% of rows BEFORE grouping
SELECT tenant_id,
       COUNT(*)                AS api_calls,
       COUNT(DISTINCT user_id) AS active_users
FROM usage_events
WHERE event_date >= '2025-01-01'
  AND event_type = 'api_call'
GROUP BY tenant_id
HAVING COUNT(*) >= 100
ORDER BY api_calls DESC;`,
    },
    bugHunt: {
      title: 'Aggregate Function Inside WHERE',
      prompt:
        'A developer tried to find paying customers who spent at least $50, but the database immediately threw an error: `aggregate functions are not allowed in WHERE`. Why did it fail and how do we fix it?',
      brokenCode: `SELECT customer_id,
       SUM(amount_cents) AS total_spent
FROM payments
WHERE status = 'paid'
  AND SUM(amount_cents) >= 5000
GROUP BY customer_id
ORDER BY total_spent DESC;`,
      hint: 'Recall the 7-stage execution order: when does `WHERE` run relative to `GROUP BY`?',
      whyBroken:
        '`WHERE` executes in stage 2 on individual rows *before* `GROUP BY` (stage 3) has even created groups, so `SUM(amount_cents)` does not exist yet! (Note: writing `WHERE total_spent >= 5000` also fails because aliases are defined in stage 5 `SELECT`.)',
      fixedCode: `SELECT customer_id,
       SUM(amount_cents) AS total_spent
FROM payments
WHERE status = 'paid'
GROUP BY customer_id
HAVING SUM(amount_cents) >= 5000
ORDER BY total_spent DESC;`,
      takeaway:
        'Filter raw rows in `WHERE`, aggregate in `GROUP BY`, and filter aggregated group results in `HAVING`.',
    },
    practice: {
      prompt:
        'Write a query on `orders(id, region, status, total_cents)` that excludes `\'cancelled\'` orders (`WHERE`), groups by `region`, selects `region`, `COUNT(*) AS order_count`, and `COALESCE(SUM(total_cents), 0) AS revenue_cents`, keeps only regions with at least 2 orders (`HAVING`), and sorts by `revenue_cents DESC`.',
      starterCode: `SELECT region,
       COUNT(*) AS order_count,
       -- Add COALESCE(SUM(...), 0) AS revenue_cents
FROM orders
-- Filter out cancelled, group by region, filter count >= 2, sort`,
      expectedKeywords: ['where', 'group by', 'having', 'coalesce', 'sum', 'order by'],
      sampleOutput: `region | order_count | revenue_cents
-------+-------------+--------------
us-east| 4           | 28400
eu-west| 3           | 19200`,
      hint: 'Use `WHERE status <> \'cancelled\'`, `GROUP BY region`, `HAVING COUNT(*) >= 2`, and `ORDER BY revenue_cents DESC`.',
      solutionCode: `SELECT region,
       COUNT(*)                    AS order_count,
       COALESCE(SUM(total_cents), 0) AS revenue_cents
FROM orders
WHERE status <> 'cancelled'
GROUP BY region
HAVING COUNT(*) >= 2
ORDER BY revenue_cents DESC;`,
      explanation:
        '`WHERE` drops cancelled rows first, `GROUP BY region` aggregates each territory, `COALESCE` shields against `NULL` sums, `HAVING COUNT(*) >= 2` removes single-order regions, and `ORDER BY` ranks highest revenue first.',
    },
    quizzes: [
      {
        question: 'A table has 4 rows with `bonus` values `(100, 200, NULL, 300)`. What do `COUNT(*)` and `AVG(bonus)` return?',
        choices: [
          '`COUNT(*) = 3`, `AVG(bonus) = 200`',
          '`COUNT(*) = 4`, `AVG(bonus) = 150`',
          '`COUNT(*) = 4`, `AVG(bonus) = 200`',
        ],
        answer: 2,
        why: '`COUNT(*)` counts all 4 rows regardless of `NULL`s, whereas `AVG(bonus)` ignores the `NULL` row and computes `(100 + 200 + 300) / 3 = 200`.',
      },
      {
        question: 'Why does `SELECT price * 1.1 AS taxed FROM items WHERE taxed > 50;` fail with an error in standard SQL?',
        choices: [
          'Arithmetic is forbidden in `SELECT`.',
          '`WHERE` executes before `SELECT`, so the alias `taxed` does not exist yet when `WHERE` runs.',
          'Column aliases can only be used with `GROUP BY`.',
        ],
        answer: 1,
        why: 'In SQL\'s logical execution order, `WHERE` (stage 2) runs before `SELECT` (stage 5). Repeat `price * 1.1 > 50` in `WHERE`, or wrap the projection in a CTE.',
      },
    ],
  },

  // =========================================================================
  // 1.4 · Mastering All JOINs & Many-to-Many Modeling
  // =========================================================================
  {
    id: '1.4',
    slug: 'mastering-joins',
    title: 'Mastering All JOINs & Many-to-Many Modeling',
    subtitle: 'Stitch normalized tables cleanly with INNER, LEFT, FULL & Self-Joins, junction tables, and zero N+1 query loops.',
    readTime: '13 min',
    analogyTitle: 'Claim slips at a restaurant coat check',
    analogy:
      'Think of two tables like guests and their coats. An `INNER JOIN` only returns guests who checked a coat. A `LEFT JOIN` lists *every* guest at the party—showing their coat if they checked one, or `NULL` if they arrived without a jacket. When one guest checks multiple bags and shared lockers hold multiple guests\' items, a numbered claim slip (`order_items` junction table) maps both sides cleanly.',
    concepts: [
      {
        name: 'INNER, LEFT, RIGHT & FULL OUTER JOIN',
        plain:
          '`INNER JOIN` keeps only matched pairs. `LEFT JOIN` keeps every row from the left table and fills unmatched right columns with `NULL`. `FULL OUTER JOIN` keeps every row from both sides.',
        detail:
          '`RIGHT JOIN` is just a mirror image of `LEFT JOIN`—most teams standardize on `LEFT JOIN` so queries read naturally from top to bottom. `FULL OUTER JOIN` shines in financial reconciliation when you need to spot missing invoices on *either* side (e.g., Stripe vs your ledger).',
        badge: '4 join types',
      },
      {
        name: 'Many-to-Many Junction Tables (order_items)',
        plain:
          'One order can contain many products, and one product appears in many orders. Model that with a middle junction table `order_items(order_id, product_id, quantity, unit_cents)`.',
        detail:
          'Notice `unit_cents` is copied onto `order_items` at checkout time: even if a product\'s catalog price changes next month, historical receipts stay 100% accurate. Always index both foreign keys (`order_id` and `product_id`) for fast bidirectional lookups.',
        badge: 'M:N modeling',
      },
      {
        name: 'Self-Joins for Hierarchies & Trees',
        plain:
          'A table can join to *itself* by giving it two different aliases—like `employees e LEFT JOIN employees m ON e.manager_id = m.id` to pair each employee with their manager.',
        detail:
          'Self-joins cleanly model org charts, comment reply threads (`parent_comment_id`), referral chains (`referred_by_id`), and category trees without creating duplicate tables.',
        badge: 'Table aliases',
      },
      {
        name: 'Eliminating the N+1 Query Bug',
        plain:
          'Fetching 100 orders in 1 query and then looping in application code to run `SELECT * FROM customers WHERE id = ?` 100 times triggers 101 database round trips.',
        detail:
          'Even if each single query takes only 4 ms, 101 sequential round trips add 404 ms of pure latency and starve the connection pool under load. A single SQL `JOIN` (or batched `WHERE id IN (...)`) collapses 101 trips into 1.',
        badge: '1 query > 101',
      },
    ],
    examples: [
      {
        title: 'LEFT JOIN to include customers with zero orders',
        goal: 'List every customer and their paid order count without dropping new signups who have not purchased yet.',
        code: `SELECT c.id,
       c.name,
       COUNT(o.id)                   AS paid_orders,
       COALESCE(SUM(o.total_cents), 0) AS total_cents
FROM customers c
LEFT JOIN orders o
  ON o.customer_id = c.id
 AND o.status = 'paid'
GROUP BY c.id, c.name
ORDER BY c.id;`,
        inputTable: {
          title: 'Input: orders (customers table contains 1=Ada, 2=Ben, 3=Cleo)',
          columns: ['id', 'customer_id', 'status', 'total_cents'],
          rows: [
            ['501', '1', 'paid', '4200'],
            ['502', '1', 'paid', '1800'],
            ['503', '2', 'cancelled', '3500'],
          ],
        },
        outputTable: {
          title: 'Output: Every customer preserved (including Ben & Cleo with 0)',
          columns: ['id', 'name', 'paid_orders', 'total_cents'],
          rows: [
            ['1', 'Ada', '2', '6000'],
            ['2', 'Ben', '0', '0'],
            ['3', 'Cleo', '0', '0'],
          ],
        },
        walkthrough: [
          'Because `o.status = \'paid\'` lives inside the `ON` clause (not `WHERE`), Ben\'s cancelled order does not match, yet Ben stays in the output with `o.id = NULL`.',
          '`COUNT(o.id)` counts non-NULL order IDs—returning `0` for Ben and Cleo instead of `1` (which `COUNT(*)` would mistakenly return!).',
          '`COALESCE(SUM(o.total_cents), 0)` converts their `NULL` sum into `0` cents.',
        ],
      },
      {
        title: 'Many-to-Many receipt query across order_items',
        goal: 'Join `orders`, the junction table `order_items`, and `products` to render a full itemized receipt for order #900.',
        code: `SELECT o.id AS order_id,
       p.name AS product,
       oi.quantity,
       oi.unit_cents,
       (oi.quantity * oi.unit_cents) AS line_total_cents
FROM orders o
INNER JOIN order_items oi ON oi.order_id = o.id
INNER JOIN products    p  ON p.id = oi.product_id
WHERE o.id = 900
ORDER BY oi.product_id;`,
        inputTable: {
          title: 'Input: order_items (products: 10=Espresso, 11=Croissant, 12=Matcha)',
          columns: ['order_id', 'product_id', 'quantity', 'unit_cents'],
          rows: [
            ['900', '10', '2', '400'],
            ['900', '11', '1', '550'],
            ['901', '12', '3', '600'],
          ],
        },
        outputTable: {
          title: 'Output: Itemized receipt for order #900',
          columns: ['order_id', 'product', 'quantity', 'unit_cents', 'line_total_cents'],
          rows: [
            ['900', 'Espresso', '2', '400', '800'],
            ['900', 'Croissant', '1', '550', '550'],
          ],
        },
        walkthrough: [
          'Starting from `orders` (`WHERE o.id = 900`), the first `INNER JOIN` pulls only order #900\'s rows from `order_items` (ignoring #901).',
          'The second `INNER JOIN` looks up each `product_id` in `products` to attach human-readable product names.',
          'Each line uses `oi.unit_cents` (the historical checkout price saved on the junction row) so past receipts never change when menu prices increase.',
        ],
      },
      {
        title: 'Self-Join for an employee org chart',
        goal: 'Display each employee alongside their manager\'s name, keeping the CEO (`manager_id IS NULL`) in the result.',
        code: `SELECT e.id,
       e.name AS employee,
       COALESCE(m.name, '(Top Level)') AS manager
FROM employees e
LEFT JOIN employees m
  ON e.manager_id = m.id
ORDER BY e.id;`,
        inputTable: {
          title: 'Input: employees',
          columns: ['id', 'name', 'role', 'manager_id'],
          rows: [
            ['1', 'Maya', 'CEO', 'NULL'],
            ['2', 'Liam', 'VP Eng', '1'],
            ['3', 'Nora', 'Staff Eng', '2'],
            ['4', 'Omar', 'Design Lead', '1'],
          ],
        },
        outputTable: {
          title: 'Output: Employee-to-manager directory',
          columns: ['id', 'employee', 'manager'],
          rows: [
            ['1', 'Maya', '(Top Level)'],
            ['2', 'Liam', 'Maya'],
            ['3', 'Nora', 'Liam'],
            ['4', 'Omar', 'Maya'],
          ],
        },
        walkthrough: [
          'The same `employees` table is referenced twice: `e` represents the subordinate and `m` represents the manager.',
          'Using `LEFT JOIN` instead of `INNER JOIN` ensures Maya (`manager_id IS NULL`) is kept rather than silently dropped.',
          '`COALESCE(m.name, \'(Top Level)\')` turns Maya\'s unmatched `NULL` manager into a friendly label.',
        ],
      },
    ],
    caseStudy: {
      title: 'Crushing an N+1 Order History Endpoint (201 Queries → 1 Query)',
      scenario:
        'An e-commerce API rendered the last 100 orders on the merchant dashboard. The ORM fetched 100 orders in 1 query, then lazily fetched each order\'s customer (100 queries) and line item counts (100 more queries) inside a JavaScript loop.',
      metricsBefore: '201 SQL queries per page load · p95 latency: 840 ms · DB connection pool at 92% saturation',
      metricsAfter: '1 SQL query per page load · p95 latency: 14 ms (60× faster) · connection pool at 11%',
      rootCause:
        'Lazy-loaded ORM relations executed inside a per-row loop created a classic N+1 (actually 2N+1) round-trip storm.',
      solutionSteps: [
        'Enable SQL query logging in staging and count queries emitted by `GET /api/orders`.',
        'Replace the loop with a single SQL query joining `orders`, `customers`, and aggregated `order_items`.',
        'Add indexes on `orders(created_at DESC, id DESC)` and `order_items(order_id)` so the join runs via fast index probes.',
        'Add an automated CI assertion capping queries per request on critical endpoints.',
      ],
      solutionCode: `SELECT o.id,
       o.status,
       o.total_cents,
       c.full_name           AS customer_name,
       COUNT(oi.product_id)  AS distinct_items,
       COALESCE(SUM(oi.quantity), 0) AS total_units
FROM orders o
INNER JOIN customers   c  ON c.id = o.customer_id
LEFT  JOIN order_items oi ON oi.order_id = o.id
GROUP BY o.id, o.status, o.total_cents, c.full_name
ORDER BY o.created_at DESC, o.id DESC
LIMIT 100;`,
    },
    bugHunt: {
      title: 'The Accidental INNER JOIN Disguised as a LEFT JOIN',
      prompt:
        'This report is supposed to show ALL customers, including those with 0 paid orders, so marketing can send a win-back email. Yet every zero-order customer vanished from the output!',
      brokenCode: `SELECT c.id,
       c.name,
       COUNT(o.id) AS paid_orders
FROM customers c
LEFT JOIN orders o
  ON o.customer_id = c.id
WHERE o.status = 'paid'
GROUP BY c.id, c.name
ORDER BY c.id;`,
      hint: 'What is the value of `o.status` for a customer who has no matching row in `orders`?',
      whyBroken:
        'For a customer with no orders, `LEFT JOIN` sets `o.status` to `NULL`. Then `WHERE o.status = \'paid\'` evaluates `NULL = \'paid\'` (`UNKNOWN`) and deletes the row—silently converting the `LEFT JOIN` into an `INNER JOIN`!',
      fixedCode: `SELECT c.id,
       c.name,
       COUNT(o.id) AS paid_orders
FROM customers c
LEFT JOIN orders o
  ON o.customer_id = c.id
 AND o.status = 'paid'
GROUP BY c.id, c.name
ORDER BY c.id;`,
      takeaway:
        'In a `LEFT JOIN`, put filters on the right-hand table inside the `ON` clause—not `WHERE`—unless you intentionally want to filter for unmatched rows (`WHERE o.id IS NULL`).',
    },
    practice: {
      prompt:
        'Write a `LEFT JOIN` query listing every customer (`c.id`, `c.name`) alongside their count of `\'paid\'` orders (`COUNT(o.id) AS paid_orders`), preserving customers with zero paid orders, grouped by `c.id, c.name` and sorted by `paid_orders DESC`.',
      starterCode: `SELECT c.id,
       c.name,
       COUNT(o.id) AS paid_orders
FROM customers c
-- Add LEFT JOIN orders o with status filter in ON, then GROUP BY and ORDER BY`,
      expectedKeywords: ['left join', 'on', 'count', 'group by', 'order by'],
      sampleOutput: `id | name | paid_orders
---+------+------------
1  | Ada  | 2
2  | Ben  | 0
3  | Cleo | 0`,
      hint: 'Place `AND o.status = \'paid\'` inside the `LEFT JOIN ... ON` clause so zero-order customers are not eliminated.',
      solutionCode: `SELECT c.id,
       c.name,
       COUNT(o.id) AS paid_orders
FROM customers c
LEFT JOIN orders o
  ON o.customer_id = c.id
 AND o.status = 'paid'
GROUP BY c.id, c.name
ORDER BY paid_orders DESC, c.id ASC;`,
      explanation:
        'Filtering `o.status = \'paid\'` inside `ON` preserves every customer from `c`, and `COUNT(o.id)` counts only real matched paid orders (ignoring `NULL`s) so unmatched customers cleanly report `0`.',
    },
    quizzes: [
      {
        question: 'What happens when you filter a right-side table column (`WHERE o.status = \'paid\'`) after a `LEFT JOIN`?',
        choices: [
          'Unmatched left rows keep `0` for `o.status`.',
          'Unmatched left rows have `o.status = NULL` and get dropped, silently turning the `LEFT JOIN` into an `INNER JOIN`.',
          'The query runs twice as fast with identical results.',
        ],
        answer: 1,
        why: '`WHERE` runs after `JOIN`. Because unmatched rows have `NULL` in every right-table column, `o.status = \'paid\'` fails and removes them. Put right-table predicates inside `ON` instead.',
      },
      {
        question: 'Why does a Many-to-Many relationship (like `students` and `courses`) require a junction table (`enrollments`)?',
        choices: [
          'SQL tables cannot have more than two columns.',
          'A single foreign key column can only point to one parent row, so a junction table stores one row per `(student_id, course_id)` pair plus relationship attributes like `enrolled_at`.',
          'Junction tables eliminate the need for primary keys.',
        ],
        answer: 1,
        why: 'A junction table cleanly models M:N links in 1NF–3NF, enforces foreign keys on both sides, prevents duplicate enrollments via a composite primary key, and gives relationship metadata (like grade or quantity) a natural home.',
      },
    ],
  },

  // =========================================================================
  // 1.5 · CTEs & Window Functions
  // =========================================================================
  {
    id: '1.5',
    slug: 'ctes-and-window-functions',
    title: 'CTEs & Window Functions',
    subtitle: 'Build readable multi-step queries with WITH and compute leaderboards, top-N per group, MoM deltas, and running totals without collapsing rows.',
    readTime: '14 min',
    analogyTitle: 'Pinning medals onto runners while everyone stays in line',
    analogy:
      '`GROUP BY` melts a team of 5 runners into a single summary row showing only the team average. A Window Function (`OVER (...)`) leaves all 5 runners standing in line and pins a badge onto each runner\'s bib showing their team rank, running total, and exact gap behind the runner right ahead of them.',
    concepts: [
      {
        name: 'Common Table Expressions (WITH)',
        plain:
          'A CTE (`WITH clean_orders AS (...) SELECT ... FROM clean_orders`) names an intermediate query step so complex SQL reads top-to-bottom like clean code instead of inside-out nested subqueries.',
        detail:
          'You can chain multiple CTEs separated by commas (`WITH step1 AS (...), step2 AS (...)`) where `step2` reads from `step1`. CTEs also pair naturally with window functions because SQL lets you filter computed window columns in the outer query.',
        badge: 'Readable pipelines',
      },
      {
        name: 'ROW_NUMBER(), RANK() & DENSE_RANK()',
        plain:
          'All three number rows inside an `OVER (PARTITION BY ... ORDER BY ...)` window, differing only on how they treat ties: for scores `(100, 100, 90)`, `ROW_NUMBER` gives `1, 2, 3`, `RANK` gives `1, 1, 3`, and `DENSE_RANK` gives `1, 1, 2`.',
        detail:
          'Use `ROW_NUMBER()` when you need exactly N rows per group (like "latest 1 order per customer" or pagination). Use `DENSE_RANK()` when tied winners share a podium spot and the next distinct score should be 2nd place, not 3rd.',
        badge: 'Tie-handling',
      },
      {
        name: 'Offset Functions: LAG() & LEAD()',
        plain:
          '`LAG(val, 1) OVER (ORDER BY month)` peeks at the previous row\'s value; `LEAD(val, 1)` peeks at the next row—eliminating painful self-joins for time-series diffs.',
        detail:
          'Perfect for month-over-month revenue growth (`mrr - LAG(mrr) OVER (...)`), time between user clicks, and detecting status transitions in event logs. Pass a 3rd argument (`LAG(mrr, 1, 0)`) to supply a fallback default for the very first row.',
        badge: 'Row-to-row diffs',
      },
      {
        name: 'Running Totals & Window Frames',
        plain:
          'Adding `OVER (PARTITION BY account_id ORDER BY created_at)` to `SUM()`, `AVG()`, or `COUNT()` turns it into a cumulative running calculation while keeping every individual row.',
        detail:
          'Control the exact sliding window with a frame clause—for example, a 7-day moving average uses `AVG(revenue) OVER (ORDER BY day ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)`. Leaving `ORDER BY` out (`SUM(sales) OVER ()`) computes the grand total on every row for instant `% of total` math.',
        badge: 'OVER (PARTITION BY)',
      },
    ],
    examples: [
      {
        title: 'Top-N per group with a CTE and ROW_NUMBER()',
        goal: 'Find the top 2 highest-paid employees inside each department without losing names or salaries.',
        code: `WITH ranked AS (
  SELECT department,
         name,
         salary,
         ROW_NUMBER() OVER (
           PARTITION BY department
           ORDER BY salary DESC, id ASC
         ) AS rn
  FROM employees
)
SELECT department, name, salary, rn
FROM ranked
WHERE rn <= 2
ORDER BY department, rn;`,
        inputTable: {
          title: 'Input: employees',
          columns: ['id', 'department', 'name', 'salary'],
          rows: [
            ['1', 'Eng', 'Ada', '190000'],
            ['2', 'Eng', 'Ben', '175000'],
            ['3', 'Eng', 'Cleo', '160000'],
            ['4', 'Design', 'Dan', '155000'],
            ['5', 'Design', 'Eva', '165000'],
            ['6', 'Design', 'Fay', '140000'],
          ],
        },
        outputTable: {
          title: 'Output: Top 2 earners per department',
          columns: ['department', 'name', 'salary', 'rn'],
          rows: [
            ['Design', 'Eva', '165000', '1'],
            ['Design', 'Dan', '155000', '2'],
            ['Eng', 'Ada', '190000', '1'],
            ['Eng', 'Ben', '175000', '2'],
          ],
        },
        walkthrough: [
          '`PARTITION BY department` resets the counter independently for `Design` and `Eng`—just like separate mini-tables.',
          '`ORDER BY salary DESC, id ASC` ranks top salaries first with a deterministic tie-breaker.',
          'Because SQL forbids window functions inside `WHERE`, the CTE computes `rn` first and the outer query cleanly filters `WHERE rn <= 2`.',
        ],
      },
      {
        title: 'Comparing ROW_NUMBER, RANK, and DENSE_RANK on ties',
        goal: 'See side-by-side how all three ranking functions behave when two players tie for 1st place.',
        code: `SELECT player,
       score,
       ROW_NUMBER() OVER (ORDER BY score DESC, player ASC) AS row_num,
       RANK()       OVER (ORDER BY score DESC)             AS rnk,
       DENSE_RANK() OVER (ORDER BY score DESC)             AS dense_rnk
FROM leaderboard
ORDER BY score DESC, player ASC;`,
        inputTable: {
          title: 'Input: leaderboard',
          columns: ['player', 'score'],
          rows: [
            ['Kai', '950'],
            ['Mia', '950'],
            ['Leo', '880'],
            ['Zoe', '820'],
          ],
        },
        outputTable: {
          title: 'Output: Tie behavior compared row by row',
          columns: ['player', 'score', 'row_num', 'rnk', 'dense_rnk'],
          rows: [
            ['Kai', '950', '1', '1', '1'],
            ['Mia', '950', '2', '1', '1'],
            ['Leo', '880', '3', '3', '2'],
            ['Zoe', '820', '4', '4', '3'],
          ],
        },
        walkthrough: [
          'Kai and Mia tie at `950`: `ROW_NUMBER()` forces them into `1` and `2`, while `RANK()` and `DENSE_RANK()` award both `1`.',
          'For Leo (`880`), `RANK()` skips `2` and jumps to `3` (Olympic-medal style), whereas `DENSE_RANK()` assigns `2` with zero gaps.',
          'Pick `DENSE_RANK()` for "top 3 distinct scores" and `ROW_NUMBER()` for strict row caps.',
        ],
      },
      {
        title: 'Month-over-Month growth with LAG() and running SUM()',
        goal: 'Compute previous month MRR, monthly change (`mom_delta`), and cumulative YTD revenue in a single pass.',
        code: `SELECT month,
       mrr_usd,
       LAG(mrr_usd) OVER (ORDER BY month)                  AS prev_mrr,
       mrr_usd - LAG(mrr_usd) OVER (ORDER BY month)        AS mom_delta,
       SUM(mrr_usd) OVER (ORDER BY month)                  AS ytd_revenue
FROM monthly_mrr
ORDER BY month;`,
        inputTable: {
          title: 'Input: monthly_mrr',
          columns: ['month', 'mrr_usd'],
          rows: [
            ['2025-01', '10000'],
            ['2025-02', '12500'],
            ['2025-03', '11900'],
            ['2025-04', '15000'],
          ],
        },
        outputTable: {
          title: 'Output: MoM delta and cumulative YTD total',
          columns: ['month', 'mrr_usd', 'prev_mrr', 'mom_delta', 'ytd_revenue'],
          rows: [
            ['2025-01', '10000', 'NULL', 'NULL', '10000'],
            ['2025-02', '12500', '10000', '2500', '22500'],
            ['2025-03', '11900', '12500', '-600', '34400'],
            ['2025-04', '15000', '11900', '3100', '49400'],
          ],
        },
        walkthrough: [
          'In `2025-01`, there is no prior month, so `LAG(mrr_usd)` returns `NULL` and `mom_delta` is `NULL`.',
          'In `2025-03`, `11900 - 12500 = -600` immediately flags a revenue dip without joining `monthly_mrr` to itself.',
          '`SUM(mrr_usd) OVER (ORDER BY month)` accumulates `10000 → 22500 → 34400 → 49400` in one linear `O(N)` pass.',
        ],
      },
    ],
    caseStudy: {
      title: 'Replacing a 9.4-Second Correlated Subquery with One Window Pass',
      scenario:
        'A fintech customer portal displayed a bank-statement view showing each transaction alongside the running account balance. As accounts grew to 180,000 ledger entries, opening the statement page timed out.',
      metricsBefore: 'Runtime: 9,400 ms · O(N²) correlated subquery scanning ~16B row comparisons',
      metricsAfter: 'Runtime: 42 ms (224× faster) · Single O(N) ordered index scan via window function',
      rootCause:
        'The legacy query ran a correlated subquery (`SELECT SUM(amount_cents) FROM ledger l2 WHERE l2.account_id = l1.account_id AND l2.id <= l1.id`) for *every single row* in the outer query.',
      solutionSteps: [
        'Create a composite index on `ledger(account_id, created_at, id)` so partition rows stream in exact chronological order.',
        'Replace the correlated subquery with `SUM(amount_cents) OVER (PARTITION BY account_id ORDER BY created_at, id)`.',
        'Wrap the window query in a CTE when filtering to the latest 50 rows so the running balance still reflects full account history.',
      ],
      solutionCode: `WITH statement AS (
  SELECT id,
         created_at,
         description,
         amount_cents,
         SUM(amount_cents) OVER (
           PARTITION BY account_id
           ORDER BY created_at ASC, id ASC
           ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
         ) AS running_balance_cents
  FROM ledger
  WHERE account_id = $1
)
SELECT id, created_at, description, amount_cents, running_balance_cents
FROM statement
ORDER BY created_at DESC, id DESC
LIMIT 50;`,
    },
    bugHunt: {
      title: 'Filtering a Window Function Directly in WHERE',
      prompt:
        'An analyst tried to fetch the top 3 best-selling products per category in one query, but SQL threw `window functions are not allowed in WHERE`. Fix it cleanly!',
      brokenCode: `SELECT product_id,
       category,
       revenue_cents,
       ROW_NUMBER() OVER (
         PARTITION BY category
         ORDER BY revenue_cents DESC
       ) AS rn
FROM product_sales
WHERE ROW_NUMBER() OVER (
  PARTITION BY category
  ORDER BY revenue_cents DESC
) <= 3;`,
      hint: 'When in SQL\'s 7-stage execution order are window functions evaluated?',
      whyBroken:
        'Window functions are evaluated during stage 5 (`SELECT`), *after* `WHERE` (stage 2) and `GROUP BY` (stage 3) have already finished. Putting a window function in `WHERE` is impossible in standard SQL.',
      fixedCode: `WITH ranked_products AS (
  SELECT product_id,
         category,
         revenue_cents,
         ROW_NUMBER() OVER (
           PARTITION BY category
           ORDER BY revenue_cents DESC
         ) AS rn
  FROM product_sales
)
SELECT product_id, category, revenue_cents, rn
FROM ranked_products
WHERE rn <= 3
ORDER BY category, rn;`,
      takeaway:
        'Always compute window functions inside a CTE (or subquery), then filter on the alias (`WHERE rn <= 3`) in the outer query.',
    },
    practice: {
      prompt:
        'Using a CTE (`WITH`) and `ROW_NUMBER() OVER (PARTITION BY ... ORDER BY ...)`, write a query on `orders(id, customer_id, total_cents, created_at)` that returns only the single most recent order (`rn = 1`) for every `customer_id`.',
      starterCode: `WITH ranked_orders AS (
  SELECT id,
         customer_id,
         total_cents,
         created_at,
         -- Add ROW_NUMBER() OVER (...) AS rn
  FROM orders
)
-- Select only rn = 1 from ranked_orders`,
      expectedKeywords: ['with', 'row_number', 'over', 'partition by', 'order by', 'where'],
      sampleOutput: `id  | customer_id | total_cents | created_at
----+-------------+-------------+-----------
204 | 1           | 7500        | 2025-03-18
209 | 2           | 3200        | 2025-03-20`,
      hint: 'Partition by `customer_id`, order by `created_at DESC, id DESC`, alias it as `rn`, then `SELECT ... FROM ranked_orders WHERE rn = 1`.',
      solutionCode: `WITH ranked_orders AS (
  SELECT id,
         customer_id,
         total_cents,
         created_at,
         ROW_NUMBER() OVER (
           PARTITION BY customer_id
           ORDER BY created_at DESC, id DESC
         ) AS rn
  FROM orders
)
SELECT id, customer_id, total_cents, created_at
FROM ranked_orders
WHERE rn = 1
ORDER BY customer_id;`,
      explanation:
        '`PARTITION BY customer_id` resets numbering for each customer, `ORDER BY created_at DESC, id DESC` puts their latest order at `rn = 1`, and the outer `WHERE rn = 1` keeps exactly one latest order per customer.',
    },
    quizzes: [
      {
        question: 'Given three descending scores `(95, 95, 88)`, what values do `RANK()` and `DENSE_RANK()` assign to the score `88`?',
        choices: [
          '`RANK()` assigns `2` and `DENSE_RANK()` assigns `3`.',
          '`RANK()` assigns `3` and `DENSE_RANK()` assigns `2`.',
          'Both assign `3`.',
        ],
        answer: 1,
        why: 'Because two rows tie at rank `1`, `RANK()` leaves a gap and jumps to `3`, while `DENSE_RANK()` never skips numbers and assigns `2`.',
      },
      {
        question: 'What is the fundamental difference between `GROUP BY` and a Window Function (`OVER (PARTITION BY ...)`)?',
        choices: [
          '`GROUP BY` collapses each group into a single summary row; a Window Function preserves every original row while attaching group-level values.',
          'Window functions cannot use `SUM()` or `AVG()`.',
          '`GROUP BY` runs after `ORDER BY`, while Window Functions run before `WHERE`.',
        ],
        answer: 0,
        why: 'Window functions compute aggregates, ranks, or offsets across a partition *without* collapsing rows—letting you keep row-level detail alongside totals or rankings.',
      },
    ],
  },

  // =========================================================================
  // 1.6 · ACID Transactions & Isolation Levels
  // =========================================================================
  {
    id: '1.6',
    slug: 'transactions-and-acid',
    title: 'ACID Transactions & Isolation Levels',
    subtitle: 'Protect money, inventory, and multi-step writes with BEGIN/COMMIT/ROLLBACK, row locking, and isolation guarantees.',
    readTime: '13 min',
    analogyTitle: 'A sealed armored pouch inside a bank vault',
    analogy:
      'An ACID transaction is like moving cash between two bank drawers inside a locked vault. Either $50 leaves Alice\'s drawer AND lands in Bob\'s drawer before the vault door opens (`COMMIT`), or the entire move is canceled and both drawers return untouched (`ROLLBACK`). Nobody peering through the window ever catches money floating in mid-air.',
    concepts: [
      {
        name: 'ACID: Atomicity, Consistency, Isolation, Durability',
        plain:
          'Wrapping statements in `BEGIN` ... `COMMIT` makes them indivisible (Atomicity), constraint-valid (Consistency), shielded from half-finished concurrent edits (Isolation), and safely flushed to the Write-Ahead Log on disk (Durability).',
        detail:
          'Without `BEGIN`, most SQL clients run in auto-commit mode—meaning every single `UPDATE` commits immediately on its own. If your server crashes between debiting Alice and crediting Bob, $50 vanishes permanently.',
        badge: 'All or nothing',
      },
      {
        name: 'Safe Concurrency: Guards & SELECT ... FOR UPDATE',
        plain:
          'Reading a balance in your app (`SELECT balance`), checking `>= 50` in code, and running `UPDATE` later creates a race condition where two concurrent requests spend the same dollar twice.',
        detail:
          'Fix it either with an atomic conditional update (`UPDATE accounts SET balance_cents = balance_cents - 5000 WHERE id = 1 AND balance_cents >= 5000`) or by locking rows inside a transaction via `SELECT ... FOR UPDATE`. When locking two accounts, always lock in deterministic `ORDER BY id ASC` so two opposite transfers never deadlock!',
        badge: 'Zero double-spends',
      },
      {
        name: 'Three Classic Read Anomalies',
        plain:
          'Concurrent transactions can interfere in three famous ways: Dirty Reads (seeing uncommitted data), Non-Repeatable Reads (re-reading a row and getting a new value), and Phantom Reads (a range query suddenly finding newly inserted rows).',
        detail:
          'Dirty reads are catastrophic because the other transaction may `ROLLBACK`, leaving you acting on data that never existed. Non-repeatable and phantom reads matter most in financial reports, inventory reservations, and billing runs that read the same rows twice.',
        badge: '3 read hazards',
      },
      {
        name: 'The 4 SQL Isolation Levels',
        plain:
          'SQL lets you trade concurrency speed for strictness across four levels: `READ UNCOMMITTED`, `READ COMMITTED` (PostgreSQL default), `REPEATABLE READ` (snapshot isolation), and `SERIALIZABLE` (strictly as if one-by-one).',
        detail:
          '`READ COMMITTED` prevents dirty reads and works well for most CRUD endpoints when paired with atomic `UPDATE` guards or `FOR UPDATE`. Use `REPEATABLE READ` for consistent multi-query reports, and `SERIALIZABLE` for complex multi-row invariants (always implementing a retry loop for SQLSTATE `40001` serialization failures).',
        badge: 'Isolation ladder',
      },
    ],
    examples: [
      {
        title: 'Atomic money transfer with balance guard & audit log',
        goal: 'Move $50 (`5000` cents) from Alice (`id = 1`) to Bob (`id = 2`) and record an audit row so all three changes commit together.',
        code: `BEGIN;

UPDATE accounts
SET balance_cents = balance_cents - 5000
WHERE id = 1
  AND balance_cents >= 5000;

UPDATE accounts
SET balance_cents = balance_cents + 5000
WHERE id = 2;

INSERT INTO transfers (from_id, to_id, amount_cents)
VALUES (1, 2, 5000);

COMMIT;`,
        inputTable: {
          title: 'Input: accounts (before BEGIN)',
          columns: ['id', 'owner', 'balance_cents'],
          rows: [
            ['1', 'Alice', '12000'],
            ['2', 'Bob', '3000'],
          ],
        },
        outputTable: {
          title: 'Output: accounts (after COMMIT — total money stays 15000)',
          columns: ['id', 'owner', 'balance_cents'],
          rows: [
            ['1', 'Alice', '7000'],
            ['2', 'Bob', '8000'],
          ],
        },
        walkthrough: [
          'Before `COMMIT`, other database sessions still see Alice at `12000` and Bob at `3000`—never an intermediate state where total money is `10000`.',
          'Checking `balance_cents >= 5000` (plus verifying 1 row was updated) prevents overdrafts inside the database itself.',
          'Once `COMMIT` succeeds, both balances and the `transfers` audit entry are durably written to the WAL.',
        ],
      },
      {
        title: 'ROLLBACK when an overdraft trips a CHECK constraint',
        goal: 'Show how a `CHECK (balance_cents >= 0)` failure aborts the entire transaction so Bob never receives phantom money.',
        code: `BEGIN;

-- Credit Bob first (tentative inside transaction)
UPDATE accounts
SET balance_cents = balance_cents + 5000
WHERE id = 2;

-- Debit Alice (3000 - 5000 = -2000 -> FAILS CHECK balance_cents >= 0!)
UPDATE accounts
SET balance_cents = balance_cents - 5000
WHERE id = 1;

-- Transaction is aborted -> ROLLBACK undoes Bob's credit too
ROLLBACK;`,
        inputTable: {
          title: 'Input: accounts (Alice only has $30.00 = 3000 cents)',
          columns: ['id', 'owner', 'balance_cents'],
          rows: [
            ['1', 'Alice', '3000'],
            ['2', 'Bob', '4000'],
          ],
        },
        outputTable: {
          title: 'Output: accounts (after ROLLBACK — zero partial state)',
          columns: ['id', 'owner', 'balance_cents'],
          rows: [
            ['1', 'Alice', '3000'],
            ['2', 'Bob', '4000'],
          ],
        },
        walkthrough: [
          'Even though Bob\'s `+5000` update succeeded first, it is strictly tentative until `COMMIT`.',
          'Alice\'s debit violates `CHECK (balance_cents >= 0)` and raises an error.',
          '`ROLLBACK` cleanly reverses Bob\'s credit—guaranteeing Atomicity and Consistency with zero manual cleanup.',
        ],
      },
      {
        title: 'Preventing overselling the last item with atomic locking',
        goal: 'Handle two concurrent buyers clicking "Buy Now" at the exact same millisecond when only 1 GPU remains in stock.',
        code: `-- Both Buyer A and Buyer B run this exact transaction concurrently:
BEGIN;

SELECT sku, stock
FROM inventory
WHERE sku = 'GPU-4090'
FOR UPDATE;  -- Buyer B blocks here until Buyer A commits!

-- Only proceeds if stock > 0
UPDATE inventory
SET stock = stock - 1
WHERE sku = 'GPU-4090'
  AND stock > 0;

COMMIT;`,
        inputTable: {
          title: 'Input: inventory (2 buyers race for 1 remaining unit)',
          columns: ['sku', 'stock', 'concurrent_buyers'],
          rows: [
            ['GPU-4090', '1', 'Buyer A & Buyer B simultaneously'],
          ],
        },
        outputTable: {
          title: 'Output: inventory after both transactions finish',
          columns: ['sku', 'stock', 'outcome'],
          rows: [
            ['GPU-4090', '0', 'Buyer A: 1 row updated (Success) · Buyer B: 0 rows (Out of stock)'],
          ],
        },
        walkthrough: [
          'Buyer A acquires the row lock on `GPU-4090` via `FOR UPDATE`; Buyer B pauses cleanly at the lock without burning CPU.',
          'Buyer A decrements `stock` from `1` to `0` and commits, releasing the lock.',
          'Buyer B resumes, reads the fresh committed value `stock = 0`, updates `0` rows, and cleanly returns "Sold out" instead of overselling to `-1`.',
        ],
      },
    ],
    caseStudy: {
      title: 'Stopping Double-Spends During a 600 Req/s Flash Sale',
      scenario:
        'A digital wallet app checked `SELECT balance_cents FROM wallets WHERE id = $1` in Node.js, verified `balance >= price` in JavaScript, and then ran `UPDATE wallets SET balance_cents = balance_cents - $2`. During a flash sale, users double-tapping "Pay" raced past the check simultaneously and drove wallets negative.',
      metricsBefore: '23 overdraft double-spends per sale · $6,800 direct loss · inconsistent ledger totals',
      metricsAfter: '0 double-spends across 400,000+ flash-sale checkouts · deterministic 409 Conflict on duplicates',
      rootCause:
        'Classic Time-of-Check to Time-of-Use (TOCTOU) race: two concurrent requests read the same balance under `READ COMMITTED` before either wrote back, and the table lacked both row locking and a `CHECK (balance_cents >= 0)` guardrail.',
      solutionSteps: [
        'Add `CHECK (balance_cents >= 0)` on `wallets` as a hard database safety net.',
        'Lock source and destination rows inside `BEGIN ... COMMIT` using `SELECT ... FOR UPDATE` sorted by `ORDER BY id ASC` (preventing deadlocks).',
        'Add a `UNIQUE (idempotency_key)` column on `transfers` so network retries or double-taps are safely deduplicated.',
        'Return `409 Conflict` when the guarded debit affects `0` rows or hits the idempotency key.',
      ],
      solutionCode: `BEGIN;

-- Lock both accounts in ascending ID order to prevent deadlocks
SELECT id, balance_cents
FROM wallets
WHERE id IN ($1, $2)
ORDER BY id ASC
FOR UPDATE;

UPDATE wallets
SET balance_cents = balance_cents - $3
WHERE id = $1 AND balance_cents >= $3;

UPDATE wallets
SET balance_cents = balance_cents + $3
WHERE id = $2;

INSERT INTO transfers (idempotency_key, from_id, to_id, amount_cents)
VALUES ($4, $1, $2, $3);

COMMIT;`,
    },
    bugHunt: {
      title: 'The Auto-Commit Vanishing $50 Transfer',
      prompt:
        'This transfer script runs cleanly in local tests, yet twice a month customers report $50 disappearing from their account without arriving at the recipient. What is missing?',
      brokenCode: `-- Executed without a transaction wrapper or balance guard!
UPDATE accounts
SET balance_cents = balance_cents - 5000
WHERE id = 1;

UPDATE accounts
SET balance_cents = balance_cents + 5000
WHERE id = 2;`,
      hint: 'What happens if the database connection drops right after the first `UPDATE`, or if account `1` only has `$10`?',
      whyBroken:
        'Without `BEGIN ... COMMIT`, each `UPDATE` auto-commits independently! If the app crashes, restarts, or hits an error before statement 2 runs, $50 is permanently gone from account 1 and never reaches account 2. Worse, missing `AND balance_cents >= 5000` allows silent overdrafts.',
      fixedCode: `BEGIN;

UPDATE accounts
SET balance_cents = balance_cents - 5000
WHERE id = 1
  AND balance_cents >= 5000;

UPDATE accounts
SET balance_cents = balance_cents + 5000
WHERE id = 2;

COMMIT;`,
      takeaway:
        'Whenever two or more writes must succeed or fail together, always wrap them in `BEGIN ... COMMIT` (and check affected row counts before committing).',
    },
    practice: {
      prompt:
        'Write an ACID transaction (`BEGIN` ... `COMMIT`) that transfers `2500` cents from account `1` to account `2` with a balance guard (`WHERE id = 1 AND balance_cents >= 2500`) and inserts a record into `ledger(from_id, to_id, amount_cents)`.',
      starterCode: `-- Start transaction
-- 1. Debit account 1 only if balance_cents >= 2500
-- 2. Credit account 2
-- 3. Insert into ledger (from_id, to_id, amount_cents)
-- Commit transaction`,
      expectedKeywords: ['begin', 'update', 'where', 'insert into', 'commit'],
      sampleOutput: `BEGIN
UPDATE 1
UPDATE 1
INSERT 0 1
COMMIT`,
      hint: 'Wrap both `UPDATE accounts` statements and the `INSERT INTO ledger` statement between `BEGIN;` and `COMMIT;`.',
      solutionCode: `BEGIN;

UPDATE accounts
SET balance_cents = balance_cents - 2500
WHERE id = 1
  AND balance_cents >= 2500;

UPDATE accounts
SET balance_cents = balance_cents + 2500
WHERE id = 2;

INSERT INTO ledger (from_id, to_id, amount_cents)
VALUES (1, 2, 2500);

COMMIT;`,
      explanation:
        'Wrapping the debit, credit, and ledger entry inside `BEGIN ... COMMIT` makes all three statements atomic—either all three land durably on disk together, or none of them take effect.',
    },
    quizzes: [
      {
        question: 'Transaction A reads `price = 20`. Transaction B updates `price = 25` and commits. Inside the same transaction, Transaction A reads that exact row again and now sees `25`. Which anomaly occurred?',
        choices: [
          'Dirty Read',
          'Non-Repeatable Read',
          'Lost Update',
        ],
        answer: 1,
        why: 'A Non-Repeatable Read happens when re-reading the same row within one transaction yields a different *committed* value. (`REPEATABLE READ` and `SERIALIZABLE` prevent this.)',
      },
      {
        question: 'Why should two concurrent money transfers locking accounts `(A, B)` and `(B, A)` always acquire `FOR UPDATE` locks in ascending `id` order?',
        choices: [
          'To prevent deadlocks where Tx 1 holds A waiting for B while Tx 2 holds B waiting for A.',
          'Because `FOR UPDATE` only works on primary keys sorted ascending.',
          'To bypass `CHECK` constraints during transfers.',
        ],
        answer: 0,
        why: 'Locking rows in a consistent global order (`ORDER BY id ASC`) breaks circular wait conditions, eliminating transfer deadlocks completely.',
      },
    ],
  },
]
