import type {CloudModule} from './types'

export const cloudOpsModules: CloudModule[] = [
  {
    id: 'terraform-iac-state',
    step: '07',
    track: 'cloud-ops',
    trackLabel: 'Cloud, IaC & OTel',
    title: 'Infrastructure as Code, Terraform State & Drift',
    shortTitle: 'Terraform & IaC',
    subtitle: 'Treat cloud infrastructure like versioned Git code, lock remote Terraform state safely, catch Console ClickOps drift early, and prevent accidental database destruction.',
    readTime: '11 min',
    paper: '#dff7ec',
    analogyTitle: 'An architect’s blueprint compared against the real building before swinging a hammer',
    analogy: 'Clicking around the AWS Console ("ClickOps") is renovating a house without updating the blueprints—nobody knows which wall is load-bearing or how to rebuild staging to match prod. **Terraform / OpenTofu** keeps the blueprint in Git, tracks real cloud IDs in a locked **state file**, and shows you an exact `plan` diff (`+ create`, `~ update`, `- destroy`) BEFORE touching a single server.',
    summary: 'Declarative IaC (Terraform, OpenTofu, Pulumi) makes environments reproducible, reviewable in Pull Requests, and auditable. Three rules save teams from disaster: **remote encrypted state with locking**, **CI-only `apply` after PR `plan` review**, and **`prevent_destroy = true`** on stateful databases and storage buckets.',
    concepts: [
      {
        name: 'Remote Locked State',
        plain: 'NEVER store `terraform.tfstate` on a laptop or commit it to Git—it contains real IDs AND often plaintext secrets!',
        detail: 'Store state in an encrypted remote backend (S3 + native lockfile / DynamoDB, GCS, Terraform Cloud) so two teammates running `apply` at once never corrupt infrastructure.',
        badge: 'Encrypted + Locked',
      },
      {
        name: 'Plan Before Apply (Spot Destructive `- / +`)',
        plain: '`terraform plan` diffs Git code against real cloud state and flags in-place edits (`~`) vs. recreate (`-/+`)!',
        detail: 'Changing certain attributes (like an RDS subnet group or encryption flag) forces **destroy-and-recreate** (`-/+`). Always read every red `-` line in PR plan output!',
        badge: 'Review every -/+',
      },
      {
        name: 'Configuration Drift (ClickOps)',
        plain: 'Happens when someone manually tweaks a firewall rule or IAM role in the web console outside IaC.',
        detail: 'Scheduled read-only `terraform plan` drift checks alert Slack daily whenever production diverges from Git—catching accidental `0.0.0.0/0` SSH openings immediately.',
        badge: 'Drift detection',
      },
      {
        name: 'Lifecycle Guardrails (`prevent_destroy`)',
        plain: 'Add `lifecycle { prevent_destroy = true }` on production RDS databases, KMS keys, and S3 buckets.',
        detail: 'Forces Terraform to abort the plan with a hard error rather than ever deleting customer data during a refactor.',
        badge: 'Data guardrail',
      },
    ],
    examples: [
      {
        title: 'Remote Locked State + Protected Production Database (HCL)',
        language: 'HCL',
        why: 'Configures encrypted remote state locking and puts a hard `prevent_destroy` lock on the production database.',
        code: `terraform {
  required_version = ">= 1.10"
  backend "s3" {
    bucket       = "acme-tf-state-prod"
    key          = "core/network-db.tfstate"
    region       = "us-east-1"
    encrypt      = true
    use_lockfile = true # Native S3 state locking prevents concurrent apply races
  }
}

resource "aws_db_instance" "primary" {
  identifier              = "acme-prod-pg"
  engine                  = "postgres"
  instance_class          = "db.r7g.large"
  storage_encrypted       = true
  deletion_protection     = true # Cloud-level lock
  backup_retention_period = 14

  lifecycle {
    prevent_destroy = true       # Terraform-level lock
  }
}`,
      },
      {
        title: 'Safe Refactor Without Recreating Resources (`moved` Block)',
        language: 'HCL',
        why: 'Renames or moves a resource into a module cleanly without destroying and recreating the live cloud resource!',
        code: `# Tells Terraform: "this resource wasn't deleted — it simply moved into module.db"
moved {
  from = aws_db_instance.primary
  to   = module.database.aws_db_instance.primary
}`,
      },
    ],
    caseStudy: {
      title: 'How a Simple Module Rename Nearly Wiped a Production Database—and How `moved` + `prevent_destroy` Saved It',
      context: 'An engineer tidied up a sprawling `main.tf` by moving `aws_db_instance.prod` into a reusable `modules/postgres/` folder and opened a PR.',
      numbers: ['1 module refactor', '1.8 TB prod DB', 'prevent_destroy blocked', '0 downtime with moved{}'],
      bottleneck: 'Because Terraform identifies resources by address (`aws_db_instance.prod` ≠ `module.postgres.aws_db_instance.prod`), the plan showed `- destroy` + `+ create` for the live 1.8 TB database!',
      architectureFix: [
        'The existing `lifecycle { prevent_destroy = true }` and AWS `deletion_protection = true` flags immediately failed the CI plan with a loud red error.',
        'Added a declarative `moved { from = ... to = ... }` block so Terraform updated only the state address in-place (`0 to destroy`).',
        'Split monolithic state into blast-radius stacks (`network/`, `data/`, `app/`) so routine app deploys never touch database state.',
      ],
      outcome: 'The module refactor shipped with zero downtime and zero risk to production data.',
    },
    flawChallenge: {
      title: 'The Committed `terraform.tfstate` File & Concurrent Laptop Applies',
      brokenScenario: 'Two engineers keep `terraform.tfstate` locally and run `terraform apply` from their laptops at the same time during a launch.',
      brokenSnippet: `# No backend block -> local terraform.tfstate on developer laptops!
# Engineer A runs: terraform apply (adds Redis)
# Engineer B runs: terraform apply (adds S3 bucket, overwrites state without Redis!)`,
      hint: 'What happens to resource tracking AND embedded DB passwords when state lives locally or in Git without locking?',
      whatBreaks: '(1) Concurrent applies race and corrupt state—orphaning live cloud resources or deleting a teammate’s brand-new Redis cluster; (2) `tfstate` stores initial DB passwords and API tokens in plaintext, leaking secrets if committed to Git!',
      productionFix: `# Always configure an encrypted remote backend with locking AND run applies via CI/CD only:
terraform {
  backend "s3" {
    bucket       = "acme-tf-state-prod"
    key          = "app/terraform.tfstate"
    region       = "us-east-1"
    encrypt      = true
    use_lockfile = true
  }
}`,
      takeaway: 'Never commit `*.tfstate` to Git (add it to `.gitignore`)—always use an encrypted remote backend with state locking and CI-gated `plan`/`apply`.',
    },
    steps: [
      {title: 'Configure encrypted remote state with locking on Day 1', body: 'Add `*.tfstate*` and `.terraform/` to `.gitignore` immediately.'},
      {title: 'Split state by blast radius & change frequency', body: 'Keep slow-changing `network` and `databases` separate from fast-changing `app` stacks.'},
      {title: 'Require PR `terraform plan` review before CI `apply`', body: 'Scan every plan for unexpected red `-` or `-/+` destroy-recreate lines.'},
      {title: 'Lock stateful resources with BOTH `prevent_destroy` and cloud `deletion_protection`', body: 'Use `moved {}` blocks whenever refactoring resource addresses.'},
    ],
    tradeoffs: [
      {option: 'Terraform / OpenTofu (HCL)', bestFor: 'Industry-standard multi-cloud declarative IaC with massive provider ecosystem', watchOut: 'Complex loops/conditionals in HCL can get verbose compared to real programming languages.'},
      {option: 'Pulumi / AWS CDK', bestFor: 'Teams wanting TypeScript/Go/Python abstractions, type safety, and unit tests for infra', watchOut: 'Imperative code can accidentally make infra harder to audit at a glance than flat HCL.'},
      {option: 'Separate State Per Env vs. Workspaces', bestFor: 'Separate directories/state keys per env (`prod/` vs `staging/`) make blast-radius isolation explicit', watchOut: 'Shared workspaces make it dangerously easy to apply staging changes to `prod` by accident.'},
    ],
    pitfalls: [
      'Committing `terraform.tfstate` to Git (exposes plaintext secrets stored inside state attributes!).',
      'Refactoring a resource name without a `moved {}` block, accidentally scheduling a live database for destruction.',
      'Running `terraform apply -auto-approve` manually from laptops instead of PR-reviewed CI.',
    ],
    quizzes: [
      {
        question: 'Why must `terraform.tfstate` NEVER be committed to a Git repository?',
        choices: [
          'Git cannot store JSON files',
          'State files frequently contain sensitive attributes (initial DB passwords, private keys, tokens) in plaintext AND lack concurrent write locking',
          'Terraform deletes Git branches',
          'It breaks Docker builds',
        ],
        answer: 1,
        why: 'Use an encrypted, locked remote backend (S3, GCS, Terraform Cloud) with strict IAM access.',
      },
      {
        question: 'What does a `moved { from = ... to = ... }` block accomplish in Terraform/OpenTofu?',
        choices: [
          'Copies files to S3',
          'Safely renames or moves a resource’s IaC address in state WITHOUT destroying and recreating the live cloud resource',
          'Migrates AWS accounts',
          'Disables drift detection',
        ],
        answer: 1,
        why: 'Without `moved`, renaming a resource looks like deleting the old one and creating a brand-new one.',
      },
      {
        question: 'What is **infrastructure drift**?',
        choices: [
          'Servers running out of disk space',
          'When live cloud configuration diverges from your Git IaC code due to manual console edits ("ClickOps") or external scripts',
          'Network packet jitter',
          'Slow CI builds',
        ],
        answer: 1,
        why: 'Scheduled read-only `terraform plan` jobs detect drift early before an unexpected apply overwrites a hotfix or leaves a port exposed.',
      },
    ],
  },
  {
    id: 'serverless-edge-compute',
    step: '08',
    track: 'cloud-ops',
    trackLabel: 'Cloud, IaC & OTel',
    title: 'VMs, Containers, Serverless & Edge Workers',
    shortTitle: 'Serverless & Edge',
    subtitle: 'Match every workload to the right compute runtime—comparing VMs, managed containers, Lambda functions, and V8 Isolate Edge Workers on latency, cold starts, and cost.',
    readTime: '11 min',
    paper: '#fff3d6',
    analogyTitle: 'Owning a car (VM), leasing a fleet (Containers), calling a cab (Serverless), and a scooter on every corner (Edge)',
    analogy: 'If you drive 10 hours a day every day, owning a car (VM/container) is way cheaper than taking 100 cabs (Serverless). If you only need 3 rides a week—or sudden holiday spikes from 0 to 500 rides—cabs scale to zero effortlessly. **Edge Workers (V8 Isolates)** park a tiny electric scooter in 300 cities worldwide so auth checks and redirects finish in 5 ms right next to the user!',
    summary: 'There is no single "best" compute model. Pick by **traffic shape, execution duration, and geographic sensitivity**: **Edge Workers** (0–5 ms cold start, global), **Serverless Functions** (scale-to-zero spiky jobs), **Managed Containers** (steady web APIs & WebSockets), and **VMs/GPUs** (predictable high-volume compute & stateful DBs).',
    concepts: [
      {
        name: 'V8 Isolates vs. MicroVM Cold Starts',
        plain: 'Edge Workers (Cloudflare Workers) spin up a V8 Isolate in **<5 ms**; Lambda Firecracker MicroVMs cold-start in **100–800 ms**.',
        detail: 'Isolates trade full Linux binaries/filesystem access for instant global startup and near-zero memory overhead (~2 MB per isolate).',
        badge: '<5 ms Edge',
      },
      {
        name: 'The Serverless Database Connection Storm',
        plain: '1,000 concurrent Lambda invocations each opening 5 Postgres connections = **5,000 connections** → instant DB crash!',
        detail: 'Always front relational databases with a connection pooler (**PgBouncer**, RDS Proxy, Neon/Hyperdrive pooling) or HTTP/WebSocket serverless drivers when calling from Serverless/Edge.',
        badge: 'Pool or crash',
      },
      {
        name: 'Cost Inflection Point (Spiky vs. Steady)',
        plain: 'Serverless shines at low/spiky traffic (`$0` at idle); steady 24/7 high-RPS workloads cost 3–5× LESS on containers or reserved VMs.',
        detail: 'Watch out for "Serverless waiting on slow LLM/third-party HTTP APIs"—paying per wall-clock GB-second while idle on `await fetch()` burns money fast unless billed by CPU time!',
        badge: 'CPU vs Wall-Clock',
      },
      {
        name: 'Data Gravity Rule for Edge Compute',
        plain: 'Running an Edge Worker 5 ms from the user does NOT help if it makes 6 sequential round trips to a single US-East database!',
        detail: 'Keep Edge work local (JWT auth, A/B routing, KV/cache reads, HTML streaming) or use global read replicas / single-roundtrip batched queries.',
        badge: 'Mind DB hops',
      },
    ],
    examples: [
      {
        title: 'Global Edge Auth & Cache-Aside Worker (Cloudflare Workers / Web Standards)',
        language: 'TypeScript',
        why: 'Runs in <5 ms at 300+ global PoPs with zero cold starts, short-circuiting unauthenticated/cached traffic before hitting origin.',
        code: `export default {
  async fetch(req: Request, env: {CACHE: KVNamespace}): Promise<Response> {
    const url = new URL(req.url)
    if (req.method === 'GET' && url.pathname.startsWith('/api/catalog/')) {
      const cached = await env.CACHE.get(url.pathname)
      if (cached) {
        return new Response(cached, {
          headers: {'Content-Type': 'application/json', 'X-Cache': 'EDGE-HIT'},
        })
      }
    }
    return fetch(req) // Forward cache misses to regional container origin
  },
}`,
      },
      {
        title: 'Serverless Postgres Connection Hygiene (Keep Pool Outside Handler)',
        language: 'TypeScript',
        why: 'Reuses warm pooled connections across invocations via PgBouncer/Hyperdrive instead of opening fresh sockets per request.',
        code: `import {Pool} from 'pg'

// Initialize ONCE at module scope (reused across warm Lambda invocations!)
// Point DATABASE_URL at PgBouncer / RDS Proxy / Hyperdrive (transaction pooling)
const pool = new Pool({
  connectionString: process.env.POOLED_DATABASE_URL,
  max: 2, // Keep per-instance pool tiny in serverless!
  idleTimeoutMillis: 15_000,
})

export async function handler(event: {id: string}) {
  const {rows} = await pool.query('SELECT id, title FROM courses WHERE id = $1', [event.id])
  return rows[0] ?? null
}`,
      },
    ],
    caseStudy: {
      title: 'Why Moving a Chatty Edge API Closer to the Database Cut Latency From 640 ms to 55 ms',
      context: 'A team deployed a GraphQL API globally to Edge Workers while their single PostgreSQL primary stayed in `us-east-1`.',
      numbers: ['120ms Tokyo → US', '5 sequential queries', '640ms Edge latency', '55ms Co-located API'],
      bottleneck: 'For a user in Tokyo, the Edge Worker booted in 3 ms—and then made 5 sequential SQL queries across the Pacific (`5 × 120 ms = 600 ms`)!',
      architectureFix: [
        'Moved database-heavy GraphQL resolvers into regional containers co-located in the same VPC/AZ as PostgreSQL (`0.8 ms` per query → `5 × 0.8 = 4 ms` + 1 single Pacific hop = ~125 ms total!).',
        'Kept Edge Workers strictly for JWT verification, rate limiting, and cached public catalog responses (serving 78% of reads in <18 ms globally).',
        'Added PgBouncer transaction pooling for bursty webhook Lambdas.',
      ],
      outcome: 'Cached reads stayed under 18 ms globally, and uncached database-backed API requests dropped from 640 ms to ~125 ms (and 55 ms for US users).',
    },
    flawChallenge: {
      title: 'Opening a Fresh `new Pool()` Inside Every Serverless Handler Call',
      brokenScenario: 'A Lambda function creates a PostgreSQL connection pool inside the exported handler and never closes it—crashing Postgres at 80 concurrent users.',
      brokenSnippet: `export async function handler(event: any) {
  // BUG: creates a brand-new 10-connection pool on EVERY single request!
  const pool = new Pool({ connectionString: process.env.DIRECT_DB_URL })
  const {rows} = await pool.query('SELECT * FROM orders WHERE id = $1', [event.id])
  return rows
}`,
      hint: 'Multiply `10` connections × `50` requests on warm/concurrent Lambdas against a Postgres `max_connections = 100` limit!',
      whatBreaks: 'Every single request leaks new TCP connections straight to PostgreSQL (`DIRECT_DB_URL`), hitting `FATAL: sorry, too many clients already` within seconds and taking down the entire site!',
      productionFix: `// 1. Create ONE tiny pool outside the handler (module scope)
// 2. Connect through PgBouncer / RDS Proxy / Neon Pooler (transaction mode)
const pool = new Pool({ connectionString: process.env.POOLED_DB_URL, max: 1 })

export async function handler(event: any) {
  const {rows} = await pool.query('SELECT * FROM orders WHERE id = $1', [event.id])
  return rows
}`,
      takeaway: 'In serverless, always hoist tiny pools (`max: 1–2`) to module scope and route through a connection pooler—never connect 1,000 Lambdas directly to Postgres.',
    },
    steps: [
      {title: 'Match runtime to traffic & state', body: 'Edge = auth/cache/routing; Serverless = spiky webhooks/cron; Containers = steady APIs/WebSockets; VMs = stateful DBs & heavy GPU.'},
      {title: 'Co-locate multi-query APIs with your database', body: '1 long hop to the user + 5 tiny 1ms DB hops always beats 5 long cross-ocean DB hops.'},
      {title: 'Always pool database connections from serverless', body: 'Use PgBouncer, RDS Proxy, Cloudflare Hyperdrive, or HTTP DB drivers.'},
      {title: 'Check billing model for I/O waits', body: 'CPU-time billing (Workers) stays cheap while streaming LLMs; wall-clock GB-sec billing (Lambda) can surprise you on 60s streams.'},
    ],
    tradeoffs: [
      {option: 'Edge Workers (V8 Isolates)', bestFor: 'Auth gates, redirects, A/B tests, cached reads, LLM proxy streaming (CPU-billed)', watchOut: 'No native C++ binaries/local filesystem; watch cross-region DB chatty queries.'},
      {option: 'Serverless Functions (Lambda / Cloud Functions)', bestFor: 'Spiky webhooks, image/PDF pipelines, cron jobs, scale-to-zero APIs', watchOut: 'Cold starts (especially Java/.NET/VPC), 15m max duration, DB connection pooling required.'},
      {option: 'Managed Containers (Cloud Run / ECS / K8s)', bestFor: 'Steady production APIs, WebSockets, custom binaries, predictable cost at scale', watchOut: 'Idle minimum replicas cost money when set `minInstances >= 1`.'},
    ],
    pitfalls: [
      'Putting chatty multi-query APIs on global Edge nodes far away from a single-region database.',
      'Connecting serverless functions directly to PostgreSQL without a connection pooler.',
      'Creating `new Pool()` inside the serverless handler instead of module scope.',
    ],
    quizzes: [
      {
        question: 'Why can deploying an API globally to Edge Workers sometimes make it **slower** than running it in one region?',
        choices: [
          'Edge Workers don’t support HTTPS',
          'If each request runs 5 sequential queries against a single-region primary database far away, 5 cross-ocean round trips cost far more than 1 round trip to a co-located regional API',
          'V8 Isolates have 10-second cold starts',
          'Edge Workers cannot parse JSON',
        ],
        answer: 1,
        why: 'Data gravity matters: keep chatty DB reads co-located with the DB, and use Edge for cached/local work.',
      },
      {
        question: 'What happens when 500 concurrent Serverless Lambda functions connect directly to a PostgreSQL database with `max_connections = 100`?',
        choices: [
          'PostgreSQL auto-scales to 5,000 connections',
          'PostgreSQL exhausts its connection slots and rejects requests with `too many clients already`—you must use a transaction pooler like PgBouncer or RDS Proxy',
          'Lambda automatically shares one TCP socket across all containers',
          'Queries switch to SQLite',
        ],
        answer: 1,
        why: 'Each serverless instance is an isolated sandbox with its own sockets, making external connection pooling essential.',
      },
      {
        question: 'Why do Cloudflare Workers boot in <5 ms compared to ~200–600 ms for traditional container/VM cold starts?',
        choices: [
          'They skip TLS',
          'They run lightweight V8 Isolates inside an already-running runtime instead of booting a fresh OS/MicroVM per instance',
          'They never allocate memory',
          'They run on the user’s browser',
        ],
        answer: 1,
        why: 'Isolates share the host runtime process with sandboxed memory heaps, enabling near-instant global startup.',
      },
    ],
  },
  {
    id: 'observability-otel-slos',
    step: '09',
    track: 'cloud-ops',
    trackLabel: 'Cloud, IaC & OTel',
    title: 'Observability: Logs, Metrics, Traces & SLO Budgets',
    shortTitle: 'OTel & SLO Budgets',
    subtitle: 'Instrument distributed systems with structured JSON logs, p99 histograms, OpenTelemetry `traceparent` spans, and burn-rate SLO alerts that never wake you for noise.',
    readTime: '12 min',
    paper: '#ece4ff',
    analogyTitle: 'A car dashboard (Metrics), black-box flight recorder (Logs), and GPS trip replay (Traces)',
    analogy: '**Metrics** are your dashboard gauges ("engine temperature spiking to 98%"). **Traces** show the exact GPS timeline of one slow trip ("12 ms gateway → 4 ms auth → 1,840 ms Postgres lock"). **Structured Logs** are the black-box entries stamped with that exact `trace_id` so you jump straight to the error row without grepping 10 gigabytes of text.',
    summary: 'Good observability lets you debug **unknown unknowns** in minutes instead of hours. Pair **RED metrics** (Rate, Errors, p95/p99 Duration histograms—never plain averages!), **OpenTelemetry traces** propagated via W3C `traceparent`, and **SLO Error Budgets** so alerts fire only when real users are feeling pain.',
    concepts: [
      {
        name: 'Why Averages Lie (Use p95 / p99 Histograms)',
        plain: 'If 99 requests take 10 ms and 1 fails after a 10,000 ms timeout, the average looks "okay" at 110 ms while p99 is 10 seconds!',
        detail: 'Always record latency as **histograms** (`http_request_duration_seconds`) so Prometheus/OTel can aggregate accurate p95 & p99 across all pods.',
        badge: 'p99 > avg',
      },
      {
        name: 'High-Cardinality Metric Explosion',
        plain: 'NEVER put unbounded IDs (`user_id`, `request_id`, raw URL `/users/99482`) as Prometheus metric labels!',
        detail: 'Every unique label combination creates a new time series in RAM—1,000,000 users × 5 metrics = instant monitoring OOM! Put `user_id` in **structured logs & trace attributes**, keep metric labels low-cardinality (`route="/users/:id"`, `status="500"`).',
        badge: 'Low cardinality',
      },
      {
        name: 'OpenTelemetry Distributed Tracing (`traceparent`)',
        plain: 'Propagates one `trace_id` header across HTTP, gRPC, and queue messages so every service’s spans stitch into one waterfall.',
        detail: 'Stamp `trace_id` onto every structured JSON log line so clicking a slow span pulls up its exact logs in 1 click.',
        badge: 'W3C Trace',
      },
      {
        name: 'SLO & Error Budget Burn Rates',
        plain: 'A `99.9%` monthly SLO grants **43.2 minutes** of allowed failure ("error budget")—stop chasing impossible 100%!',
        detail: 'Alert on **burn rate** (e.g., "burning 2% of our 30-day budget in 1 hour"), not noisy single-pod CPU spikes. When budget hits 0%, pause risky features and invest in reliability.',
        badge: '99.9% = 43m/mo',
      },
    ],
    examples: [
      {
        title: 'Structured JSON Logging Correlated With OpenTelemetry `trace_id`',
        language: 'TypeScript',
        why: 'Emits machine-queryable JSON logs automatically stamped with active OTel `trace_id` and `span_id`—zero regex parsing needed.',
        code: `import {trace} from '@opentelemetry/api'

export function logEvent(level: 'info' | 'warn' | 'error', msg: string, fields: Record<string, unknown> = {}) {
  const spanCtx = trace.getActiveSpan()?.spanContext()
  const entry = {
    ts: new Date().toISOString(),
    level,
    msg,
    trace_id: spanCtx?.traceId, // Clickable link straight to Jaeger/Grafana/Honeycomb trace!
    span_id: spanCtx?.spanId,
    ...fields, // Safe high-cardinality context: orderId, orgId, durationMs
  }
  console.log(JSON.stringify(entry))
}`,
      },
      {
        title: 'RED Metrics & Multi-Window SLO Burn-Rate Alert (PromQL)',
        language: 'PromQL',
        why: 'Pages on-call ONLY when real customer error rate is burning through the 99.9% monthly error budget dangerously fast.',
        code: `# p99 latency across all checkout pods using normalized route template (low cardinality!)
histogram_quantile(0.99,
  sum by (le, route) (rate(http_request_duration_seconds_bucket{service="checkout"}[5m]))
)

# Page only if BOTH 1h AND 5m error rates exceed 14.4x the 0.1% SLO budget (burns 2% of month in 1h)
(
  sum(rate(http_requests_total{service="checkout",status=~"5.."}[1h]))
  / sum(rate(http_requests_total{service="checkout"}[1h])) > (14.4 * 0.001)
)
and
(
  sum(rate(http_requests_total{service="checkout",status=~"5.."}[5m]))
  / sum(rate(http_requests_total{service="checkout"}[5m])) > (14.4 * 0.001)
)`,
      },
    ],
    caseStudy: {
      title: 'Cutting On-Call Pager Fatigue 85% by Replacing CPU Alerts With SLO Burn-Rate Alerts',
      context: 'An 8-person backend team received 140 PagerDuty pages per month—mostly 3 AM alerts for "Pod CPU > 80%" when customers felt zero impact.',
      numbers: ['140 → 19 pages/mo', '99.9% SLO (43m)', '14.4× burn alert', 'MTTR 52m → 9m'],
      bottleneck: 'Symptom-blind infrastructure alerts woke engineers for harmless batch jobs while missing a silent 0.8% checkout failure rate that lasted 6 hours.',
      architectureFix: [
        'Defined 3 user-facing SLIs (`checkout success rate`, `checkout p99 < 400ms`, `login success rate`) with a 99.9% 30-day SLO.',
        'Replaced all noisy CPU/RAM pages with Google SRE multi-window error-budget burn-rate alerts.',
        'Wired OpenTelemetry SDK + W3C `traceparent` across gateway, Go services, and Postgres so every alert linked directly to failing traces and `trace_id`-correlated JSON logs.',
      ],
      outcome: 'On-call pages dropped 85% (140 → 19/month), every page reflected real customer pain, and Mean Time To Resolution fell from 52 minutes to 9 minutes.',
    },
    flawChallenge: {
      title: 'The High-Cardinality Metric Label That OOM-Killed Prometheus',
      brokenScenario: 'To debug which users are getting 500 errors, a developer adds `user_id` and raw `req.url` as labels on a Prometheus request counter.',
      brokenSnippet: `httpRequestsTotal.inc({
  method: req.method,
  path: req.url,         // BUG: "/orders/84912?ref=abc" -> millions of unique paths!
  user_id: req.user.id,  // BUG: unbounded cardinality!
  status: res.statusCode,
})`,
      hint: 'How many unique time series does Prometheus allocate in RAM when `500,000` users visit `20` unique order URLs each?',
      whatBreaks: 'Every distinct label tuple creates a permanent time series in Prometheus RAM (`10,000,000+` series!), crashing your entire monitoring stack right when you need it most!',
      productionFix: `// 1. Metrics get ONLY bounded low-cardinality labels (normalized route template!)
httpRequestsTotal.inc({
  method: req.method,
  route: req.route?.path ?? 'unmatched', // "/orders/:id" (bounded!)
  status: String(res.statusCode),
})
// 2. High-cardinality fields (user_id, order_id) go into structured logs & OTel trace spans!
span.setAttribute('app.user_id', req.user.id)`,
      takeaway: 'Keep metric labels strictly bounded (method, route template, status class); put unbounded IDs (`user_id`, `order_id`, `trace_id`) into structured logs and trace spans.',
    },
    steps: [
      {title: 'Emit structured JSON logs with `trace_id` on every line', body: 'Never log secrets, Authorization headers, or raw passwords—redact them centrally.'},
      {title: 'Instrument RED metrics with histograms and low-cardinality labels', body: 'Track Request Rate, Error Rate, and p95/p99 Duration per route template.'},
      {title: 'Propagate W3C `traceparent` across HTTP and async queues', body: 'Use head/tail sampling (e.g., 100% of errors & slow traces >500ms, 5% of fast 200s) to control cost.'},
      {title: 'Page on user-facing SLO burn rate, not raw CPU %', body: 'Keep infrastructure gauges on dashboards and reserve 3 AM pages for real user-impacting budget burn.'},
    ],
    tradeoffs: [
      {option: 'Head Sampling vs. Tail Sampling (Traces)', bestFor: 'Head sampling (simple, cheap); Tail sampling (keeps 100% of errors & slow p99 traces while dropping boring 200s)', watchOut: 'Tail sampling requires stateful collector routing so all spans of one `trace_id` hit the same collector.'},
      {option: '99.9% vs. 99.99% SLO', bestFor: '99.9% (43m/mo) fits most SaaS; 99.99% (4.3m/mo) for payments/auth core', watchOut: 'Each extra "9" roughly doubles engineering & multi-region infra cost—never promise 99.99% casually!'},
      {option: 'Metrics vs. Structured Logs / Wide Events', bestFor: 'Metrics for cheap long-term trends & fast alerts; Wide Events/Traces for slicing by arbitrary `org_id`/`version`', watchOut: 'Logging every health check at `DEBUG` level wastes huge storage—sample or drop noisy health probes.'},
    ],
    pitfalls: [
      'Putting `user_id`, `order_id`, or unnormalized URLs into Prometheus metric labels (cardinality explosion).',
      'Alerting on average latency instead of p95/p99 histograms.',
      'Logging sensitive Bearer tokens, cookies, or credit-card numbers in request-dump middleware.',
    ],
    quizzes: [
      {
        question: 'Why must you NEVER put `user_id` or raw unnormalized URLs (`/orders/98412`) as Prometheus metric labels?',
        choices: [
          'Prometheus only accepts numbers',
          'Each unique label combination creates a separate time series in memory, causing a cardinality explosion that OOM-kills your metrics backend',
          'It breaks HTTPS',
          'It slows down SQL queries',
        ],
        answer: 1,
        why: 'Keep metric labels low-cardinality (route templates like `/orders/:id`) and place `user_id` in structured logs or trace spans.',
      },
      {
        question: 'Roughly how much total monthly downtime does a **99.9% availability SLO** allow as its error budget?',
        choices: ['~4.3 minutes', '~43.2 minutes', '~7.2 hours', '0 seconds'],
        answer: 1,
        why: '`0.1% × 30 days × 24 hours × 60 minutes = 43.2 minutes` of monthly error budget (`99.99%` is `4.32` minutes).',
      },
      {
        question: 'Why is **p99 latency** far more useful than **average latency** for monitoring web APIs?',
        choices: [
          'Averages cannot be computed in Prometheus',
          'Averages hide severe slowdowns affecting 1% of users (often your biggest power users or checkout flows), whereas p99 exposes tail stalls immediately',
          'p99 is always lower than the average',
          'p99 measures CPU only',
        ],
        answer: 1,
        why: 'Even if 99% of requests finish in 10 ms, a 10-second timeout for 1% of requests barely budges the average while wrecking real user experience.',
      },
    ],
  },
]
