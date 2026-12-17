import type {FactoryModule} from './types'

export const agenticModules: FactoryModule[] = [
  {
    id: 'specs-and-context',
    step: '04',
    track: 'agentic',
    trackLabel: 'AI & Agentic Factory Floor',
    title: 'Spec-Driven Engineering & Context Packs',
    shortTitle: 'Specs & Context Packs',
    subtitle: 'Why vague prompts double your PR queue without doubling shipped software—and how specs, `AGENTS.md` maps, and tiny vertical slices fix it.',
    readTime: '11 min',
    paper: '#f0e8ff',
    analogyTitle: 'Architectural blueprints vs. napkin sketches at a prefab plant',
    analogy: 'Handing a high-speed CNC factory a napkin sketch that says “build a modern porch” does not make construction faster—it produces three truckloads of wrong lumber that your master carpenter spends all week rejecting. Handing the plant a **dimensioned blueprint** (the spec), a **site utility map** (`AGENTS.md`), and **one pre-approved wall panel at a time** (< 300 LOC slices) lets machines cut fast while inspectors approve in minutes.',
    summary: 'Coding agents make generating code almost free, which shifts the real bottleneck from **typing** to **specification and review**. High-performing agentic factories beat the AI Productivity Paradox by packing curated repo maps (`AGENTS.md`), writing machine-readable specs with explicit invariants, getting human approval on the plan *before* code generation, and capping every agent PR to one small vertical slice.',
    concepts: [
      {
        name: 'The AI Productivity Paradox',
        plain: 'Teams adopt coding agents, PR volume doubles overnight, yet weekly merged features barely move—or even drop.',
        detail: 'When prompts are underspecified, agents guess hidden business rules, touch unrelated files, and submit 1,200-line diffs. Senior engineers burn out doing forensic code archaeology on plausible-looking code that subtly violates domain invariants.',
        number: '2× PRs · flat merges',
      },
      {
        name: 'Machine-Readable Specs & Invariants',
        plain: 'Replace chatty tickets with a structured `spec.md` containing **inputs, outputs, non-negotiable invariants, out-of-scope boundaries, and runnable acceptance tests**.',
        detail: 'An agent cannot verify “make checkout smoother.” It *can* verify `POST /v1/invoices` returns `409 Conflict` on duplicate `Idempotency-Key`, leaves ledger balance at `0`, and passes `pnpm test billing/invoice.spec.ts`.',
        number: '100% testable criteria',
      },
      {
        name: 'Context Packs & `AGENTS.md` Maps',
        plain: 'Give every agent a compact, version-controlled map of your codebase so it stops grepping randomly or inventing duplicate helpers.',
        detail: 'A root `AGENTS.md` (plus scoped `AGENTS.md` files in complex packages) lists exact build/test commands, module ownership boundaries, canonical utilities, and “do not touch” zones—curated under ~12 KB so it stays sharp inside the context window.',
        number: '< 12 KB curated map',
      },
      {
        name: 'Small Vertical Slices & Upstream Gates',
        plain: 'Review and approve the **plan + contract** upstream, then execute in narrow end-to-end slices under 300 lines of diff.',
        detail: 'Catching a wrong data model in a 25-line spec takes 90 seconds. Catching the same mistake after an agent wrote 1,400 lines across 19 files wastes an hour of tokens and an afternoon of human review.',
        number: '< 300 LOC / PR',
      },
    ],
    examples: [
      {
        title: 'Machine-Readable Task Spec (`specs/042-seat-cap.spec.md`)',
        language: 'markdown',
        why: 'Turns a fuzzy product request into hard invariants, explicit non-goals, and executable acceptance commands an agent can self-verify before opening a PR.',
        code: `# SPEC-042: Enforce Workspace Seat Cap on Member Invites

## Goal
Reject new pending or active member invites when a workspace has reached its paid seat limit.

## Scope (Allowed Files)
- \`src/billing/seatGuard.ts\` (new)
- \`src/routes/invites.ts\` (wire guard before insert)
- \`tests/invites.seatCap.test.ts\` (new)

## Out of Scope (Do NOT Modify)
- Do NOT change Stripe webhook handlers or plan pricing tables.
- Do NOT refactor \`src/auth/middleware.ts\`.

## Invariants
1. \`activeMembers + pendingInvites <= workspace.seatLimit\` MUST hold under concurrent invites (use \`SELECT ... FOR UPDATE\` on \`workspaces\`).
2. Owners with \`plan === 'enterprise_unlimited'\` bypass the cap (\`seatLimit === null\`).
3. Rejected invites return HTTP \`402\` with JSON \`{ code: "SEAT_LIMIT_REACHED", limit, used }\`.

## Acceptance Verification (Must Pass Before PR)
- \`pnpm test tests/invites.seatCap.test.ts\` (includes 5-way concurrent invite race test)
- \`pnpm typecheck && pnpm lint\`
- Diff budget: <= 250 LOC across <= 4 files.`,
      },
      {
        title: 'Repository Context Pack (`AGENTS.md`)',
        language: 'markdown',
        why: 'Gives every coding worker deterministic commands, architectural boundaries, and domain rules on turn one—eliminating hallucinated scripts and style drift.',
        code: `# AGENTS.md — Billing & Workspace Core

## Canonical Commands (Always Run Before Completing a Task)
- Typecheck: \`pnpm --filter @app/api typecheck\`
- Unit & integration tests: \`pnpm --filter @app/api test <path>\`
- DB migration check: \`pnpm db:migrate:status\`

## Architecture Map
- \`src/routes/\`: Thin HTTP adapters only. Validate input with Zod, call \`src/services/\`. Never run raw SQL here.
- \`src/services/\`: Domain logic + transaction boundaries. Every money field uses integer minor units (\`amountCents: number\`).
- \`src/db/schema.ts\`: Drizzle schema (single source of truth). Never hand-edit generated SQL snapshots.

## Non-Negotiable Rules
- Never call external HTTP APIs inside a PostgreSQL transaction.
- Reuse \`src/lib/idempotency.ts\` for all mutating endpoints; do not invent new lock helpers.
- Keep PRs to a single vertical slice (< 300 LOC). If a task requires > 400 LOC, stop and propose a split plan first.`,
      },
    ],
    caseStudy: {
      title: 'Breaking the 2× PR Backlog at a 45-Engineer SaaS Team',
      context: 'After rolling out coding agents to every squad, a B2B workflow company celebrated a 2.1× jump in opened PRs—until release velocity flatlined and senior staff engineers spent 70% of their week reviewing sprawling, half-right diffs.',
      numbers: [
        'PR volume: 90 → 195 PRs/week',
        'Review wait: 4.5h → 29h median',
        'Avg AI PR size: 1,140 LOC',
        'After specs: 240 LOC · 2.1h wait',
      ],
      bottleneck: 'Engineers pasted 2-sentence Jira titles straight into agents with no repo map, no out-of-scope guardrail, and no plan checkpoint—flooding reviewers with 1,000-line PRs that mixed feature work with unasked-for refactors.',
      architectureFix: [
        'Added a root `AGENTS.md` plus 4 package-level architecture maps documenting canonical test commands, layer rules, and forbidden shortcuts.',
        'Instituted a 5-minute **Upstream Spec Gate**: every agent task starts with a 40-line `spec.md` (invariants, allowed paths, runnable tests) approved by a human before code generation.',
        'Enforced a CI diff-size warning at `> 300 LOC` and taught the planner agent to split large features into stacked vertical slices.',
        'Attached automated spec-compliance output (test results + invariant checklist) to every PR description so reviewers verify intent instead of reading raw boilerplate.',
      ],
      outcome: 'Median PR size dropped from 1,140 LOC to 240 LOC, first-pass approval rate climbed from 31% to 82%, review wait fell to 2.1 hours, and weekly shipped features rose 1.7×.',
    },
    flawChallenge: {
      title: 'The One-Line Prompt That Triggered a 1,600-LOC Drive-By Rewrite',
      brokenScenario: 'An engineer drops a vague ticket straight into an autonomous coding agent overnight. By morning, CI is green on the agent’s own mocked tests, but the PR touches 24 files and silently breaks webhook retries in production.',
      brokenSnippet: `# Nightly agent trigger (no spec, no AGENTS.md, no scope lock)
agent run \\
  --repo ./billing-api \\
  --prompt "Add workspace seat limits to billing and make sure invites respect it. Fix any messy code you see along the way."`,
      hint: 'Look at what is missing: explicit file scope, concurrency/domain invariants, and what “fix any messy code” invites an eager LLM to rewrite.',
      whatBreaks: 'Without an `AGENTS.md` map or out-of-scope list, the agent invents a parallel seat counter in Redis instead of locking `workspaces` in Postgres, rewrites `src/auth/middleware.ts` to “clean it up,” and writes unit tests that mock the very database race condition it introduced.',
      productionFix: 'Require a human-approved `spec.md` with explicit **Allowed Files**, **Out of Scope**, **Concurrency Invariants**, and **Real Integration Test Commands**. Point the worker at `AGENTS.md` and fail the pipeline automatically if the diff touches out-of-scope directories or exceeds 300 LOC.',
      takeaway: 'Ambiguity in a prompt compounds exponentially inside an agent loop—tighten the spec upstream so you never have to debug a sprawling diff downstream.',
    },
    steps: [
      {
        title: '1. Audit where agents get lost',
        body: 'Sample your last 10 rejected AI PRs and list every repeated mistake (wrong test command, duplicated helper, bypassed auth layer, giant diff). Those mistakes define your first `AGENTS.md`.',
      },
      {
        title: '2. Write a tight `AGENTS.md` (< 12 KB)',
        body: 'Document exact build/test commands, directory responsibilities, canonical shared utilities, and hard invariants. Keep it concise—bloated 80 KB manuals dilute attention and go stale fast.',
      },
      {
        title: '3. Shift human review upstream to `spec.md`',
        body: 'Before any agent writes implementation code, require a short machine-readable spec listing invariants, allowed files, out-of-scope rules, and exact test commands. Approve the blueprint first.',
      },
      {
        title: '4. Slice work into < 300 LOC vertical PRs',
        body: 'Break multi-day epics into narrow vertical slices (schema + migration, then service + race test, then API route + UI wiring) so every PR is fast to verify and trivial to revert.',
      },
    ],
    tradeoffs: [
      {
        option: 'One-shot chat prompting (no spec)',
        bestFor: 'Throwaway scripts, quick spikes, and 10-line local edits you verify immediately in your IDE.',
        watchOut: 'Collapses at team scale—produces inconsistent patterns, huge diffs, and severe reviewer fatigue.',
      },
      {
        option: 'Spec-driven vertical slices (`spec.md` + `AGENTS.md`)',
        bestFor: 'Production features, multi-file refactors, and delegating tasks to background or parallel agents.',
        watchOut: 'Adds 5–10 minutes of upfront thinking; requires keeping `AGENTS.md` synced as conventions evolve.',
      },
      {
        option: 'Exhaustive 20-page upfront RFCs',
        bestFor: 'Cross-org protocol changes, compliance-heavy ledgers, and irreversible public API launches.',
        watchOut: 'Overkill for routine features—long prose specs overflow context windows and discourage rapid iteration.',
      },
    ],
    pitfalls: [
      'Stuffing every Confluence doc and style guide into `AGENTS.md` until it hits 50,000 tokens and drowns out the actual rules that matter.',
      'Writing subjective acceptance criteria (“fast”, “clean UI”, “well-tested”) instead of runnable assertions and concrete thresholds.',
      'Letting agents write both the implementation *and* weak mocked tests without locking down invariants in the spec first.',
      'Allowing “while you’re there, clean up surrounding code” instructions that turn a 120-LOC feature into an unreviewable 1,500-LOC diff.',
    ],
    quizzes: [
      {
        question: 'Why does adopting coding agents without spec discipline often trigger the “AI Productivity Paradox”?',
        choices: [
          'Agents write syntax that compilers cannot parse',
          'Code generation becomes cheap, flooding senior engineers with large, under-specified PRs that stall review and merge throughput',
          'Git repositories slow down once they pass 100 pull requests',
        ],
        answer: 1,
        why: 'When prompts lack clear invariants and scope boundaries, PR volume surges while review effort skyrockets—moving the bottleneck from writing code to deciphering and fixing plausible-looking diffs.',
      },
      {
        question: 'Where does human engineering review deliver the highest leverage in a spec-driven agentic factory?',
        choices: [
          'Upstream on the concise `spec.md` (invariants, scope, and acceptance tests) before code generation starts',
          'Only after an agent has generated 2,000 lines across 25 files',
          'Never—humans should skip reviewing specs and rely only on syntax linting',
        ],
        answer: 0,
        why: 'Approving a 40-line spec catches architectural and domain errors in minutes, preventing wasted token spend and keeping generated PRs small, focused, and easy to verify.',
      },
    ],
  },

  {
    id: 'sandboxes-digital-twins',
    step: '05',
    track: 'agentic',
    trackLabel: 'AI & Agentic Factory Floor',
    title: 'Isolated Sandboxes & Digital Twin Universes',
    shortTitle: 'Sandboxes & Digital Twins',
    subtitle: 'Give every parallel agent its own clean container, seeded database, and local behavioral clones of Stripe, Slack, and GitHub.',
    readTime: '12 min',
    paper: '#e3f4ff',
    analogyTitle: 'Flight simulators on separate rigs instead of flying live airliners',
    analogy: 'You would never train 12 student pilots simultaneously inside the **same** live 747 cockpit while talking to real air traffic control. Instead, each pilot sits in an **identical, isolated simulator rig** (ephemeral sandbox + git worktree) flying through a **synthetic airspace** (Digital Twin Universe) where you can trigger an engine flameout or thunderstorm on command at zero cost and zero risk to real passengers.',
    summary: 'Agents only become trustworthy when they can **run the real app and prove their work end to end**—not just guess whether code works. That requires two foundations: **ephemeral per-task sandboxes** (container + git worktree + deterministic seeded DB) so parallel workers never collide, and **Digital Twin Universes**—fast local behavioral clones of external APIs like Stripe, Slack, GitHub, and Auth0 running at 0 ms and $0 with zero live production calls.',
    concepts: [
      {
        name: 'Ephemeral Sandboxes & Git Worktrees',
        plain: 'Every agent task boots its own isolated filesystem, git worktree, ports, and container runtime—then gets destroyed when the task ends.',
        detail: 'Using `git worktree add` plus a per-task Docker or microVM sandbox guarantees Agent A installing a package, resetting a database, or switching branches can never corrupt Agent B’s checkout.',
        number: '1 task = 1 sandbox',
      },
      {
        name: 'Deterministic Seeded State',
        plain: 'Boot every sandbox with an identical, versioned database snapshot (tmpfs Postgres/SQLite + fixed clock + deterministic IDs).',
        detail: 'When a test fails, you can reproduce the exact failure on any laptop or CI runner in under 2 seconds—no mystery residue left behind by yesterday’s staging run.',
        number: '< 2s clean DB reset',
      },
      {
        name: 'Digital Twin API Universes',
        plain: 'Run stateful local behavioral clones of Stripe, Slack, GitHub, and Auth0 inside the sandbox instead of calling real third-party sandboxes.',
        detail: 'Unlike brittle unit-test mocks that hardcode one JSON blob, a Digital Twin enforces real state machines (idempotency keys, webhook signatures, rate-limit headers, OAuth token expiry) at ~1 ms latency and $0 cost.',
        number: '0 ms · $0 · 0 prod calls',
      },
      {
        name: 'Default-Deny Network Egress',
        plain: 'Put agent sandboxes on an internal network that can reach **only** local services and Digital Twins—never production APIs or the open internet.',
        detail: 'Even if a prompt injection or buggy migration script tries to email real customers, charge a real card, or exfiltrate secrets, the sandbox network drops the packet at the kernel boundary.',
        number: 'Deny-all outside twin',
      },
    ],
    examples: [
      {
        title: 'Per-Task Ephemeral Sandbox Stack (`docker-compose.sandbox.yml`)',
        language: 'yaml',
        why: 'Spins up an isolated app worker, RAM-backed Postgres, and local Digital Twin services on a strictly internal network with zero public internet egress.',
        code: `name: agent-task-\${TASK_ID}

networks:
  sandbox_net:
    driver: bridge
    internal: true   # Blocks all outbound internet & production API calls

services:
  postgres:
    image: postgres:16-alpine
    tmpfs: ["/var/lib/postgresql/data"]  # RAM-backed: resets cleanly in < 1.5s
    environment:
      POSTGRES_USER: app
      POSTGRES_PASSWORD: sandbox_only_password
      POSTGRES_DB: app_test
    volumes:
      - ./seeds/deterministic.sql:/docker-entrypoint-initdb.d/01-seed.sql:ro
    networks: [sandbox_net]

  digital-twins:
    image: ghcr.io/acme/digital-twins:2026.04
    environment:
      TWIN_WEBHOOK_TARGET: http://worker:4000/webhooks/stripe
      TWIN_SEED_CLOCK: "2026-04-01T12:00:00Z"
    networks: [sandbox_net]

  worker:
    image: ghcr.io/acme/agent-runner:latest
    working_dir: /workspace
    volumes:
      - \${WORKTREE_PATH}:/workspace      # Dedicated git worktree for THIS task
    environment:
      DATABASE_URL: postgres://app:sandbox_only_password@postgres:5432/app_test
      STRIPE_API_BASE: http://digital-twins:9001
      SLACK_API_BASE: http://digital-twins:9002
      GITHUB_API_BASE: http://digital-twins:9003
    depends_on: [postgres, digital-twins]
    networks: [sandbox_net]`,
      },
      {
        title: 'Stateful Stripe Digital Twin with Fault Injection (`twins/stripe.ts`)',
        language: 'typescript',
        why: 'Behaves like real Stripe—enforcing `Idempotency-Key`, storing PaymentIntent state, firing signed webhooks, and simulating 429 rate limits on demand.',
        code: `import crypto from 'node:crypto'
import express from 'express'

interface Intent { id: string; amount: number; status: 'succeeded' | 'requires_payment_method' }
const intents = new Map<string, Intent>()
const idempotencyCache = new Map<string, { status: number; body: Intent }>()
const WEBHOOK_SECRET = 'whsec_twin_local_secret'

const app = express()
app.use(express.json())

app.post('/v1/payment_intents', async (req, res) => {
  // Deterministic chaos testing via request header—impossible against live Stripe!
  if (req.header('x-twin-fault') === 'rate_limit') {
    return res.status(429).set('Retry-After', '1').json({ error: { code: 'rate_limit' } })
  }

  const idemKey = req.header('idempotency-key')
  if (idemKey && idempotencyCache.has(idemKey)) {
    const cached = idempotencyCache.get(idemKey)!
    return res.status(cached.status).json(cached.body)
  }

  const declined = req.header('x-twin-fault') === 'card_declined'
  const intent: Intent = {
    id: \`pi_twin_\${intents.size + 1}\`,
    amount: Number(req.body.amount),
    status: declined ? 'requires_payment_method' : 'succeeded',
  }
  intents.set(intent.id, intent)
  if (idemKey) idempotencyCache.set(idemKey, { status: 200, body: intent })

  // Emit authentic HMAC-signed webhook to the worker under test
  if (!declined && process.env.TWIN_WEBHOOK_TARGET) {
    const payload = JSON.stringify({ type: 'payment_intent.succeeded', data: { object: intent } })
    const sig = crypto.createHmac('sha256', WEBHOOK_SECRET).update(payload).digest('hex')
    await fetch(process.env.TWIN_WEBHOOK_TARGET, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'stripe-signature': \`v1=\${sig}\` },
      body: payload,
    }).catch(() => undefined)
  }

  return res.status(200).json(intent)
})

app.post('/__twin/reset', (_req, res) => {
  intents.clear()
  idempotencyCache.clear()
  res.json({ ok: true })
})`,
      },
    ],
    caseStudy: {
      title: 'Eliminating Flaky Nightly Agent Runs with a Local Digital Twin',
      context: 'A fintech team scaled from 2 to 12 concurrent background coding agents. Almost immediately, 42% of agent runs failed randomly—not from bad code, but because workers fought over one shared staging database and tripped Stripe’s test-mode rate limits.',
      numbers: [
        '12 parallel agents · 1 shared DB',
        'Stripe test 429s: 34% of runs',
        'Twin latency: 480 ms → 1.4 ms',
        'Green-run pass rate: 58% → 97%',
      ],
      bottleneck: 'Every agent run fired ~180 live HTTP calls to shared Stripe, Slack, and Auth0 test tenants while reading and mutating the same staging Postgres schema—creating phantom failures that tricked agents into “fixing” working code.',
      architectureFix: [
        'Replaced shared checkouts with per-task `git worktree` mounts inside ephemeral Docker Compose sandboxes with RAM-backed (`tmpfs`) Postgres.',
        'Built lightweight stateful Digital Twins for Stripe, Slack, and Auth0 backed by OpenAPI contract tests verified nightly against real vendor schemas.',
        'Locked sandboxes onto an `internal: true` Docker network so zero real tokens or live URLs ever exist inside an agent environment.',
        'Exposed `/__twin/reset` and `x-twin-fault` headers so agents deterministically test `429` backoff, declined cards, and webhook retries in 1.4 ms.',
      ],
      outcome: 'Full integration test suites dropped from 6m 40s to 48 seconds, third-party rate-limit flakiness fell to 0%, and valid agent PRs passed verification on the first run 97% of the time.',
    },
    flawChallenge: {
      title: 'Two Parallel Agents Sharing One Checkout & Live Stripe Test Keys',
      brokenScenario: 'You launch two background agents at once—one adding invoice PDFs, one migrating refund webhooks. Five minutes later, git complains about `index.lock`, tests fail with Stripe `429 Too Many Requests`, and Agent A accidentally commits Agent B’s half-written migration.',
      brokenSnippet: `# Running 2 parallel agents in the SAME directory + shared .env.test
cp .env.staging .env.test   # Contains real sk_test_51... & shared staging DB URL!

agent-worker --task INV-104 --cwd /srv/app &
agent-worker --task REF-209 --cwd /srv/app &
wait`,
      hint: 'Count every shared mutable resource both processes touch at once: the git working tree, `node_modules`, staging Postgres rows, and the external Stripe test account.',
      whatBreaks: 'Both workers mutate the same `.git/index` and working directory, interleaving edits into corrupt commits. Simultaneously, their test suites truncate each other’s staging Postgres rows and exhaust shared Stripe test-mode concurrency limits, producing bogus error logs that send both agents into destructive retry spirals.',
      productionFix: 'Allocate a dedicated `git worktree` and ephemeral container stack per task (`agent-task-${TASK_ID}`), boot RAM-backed seeded Postgres, point `STRIPE_API_BASE` at a local Digital Twin, and enforce `internal: true` network isolation with zero real credentials.',
      takeaway: 'Parallelism without state isolation turns fast agents into a race-condition generator—every task owns its own worktree, database, and Digital Twin.',
    },
    steps: [
      {
        title: '1. Isolate the filesystem with `git worktree`',
        body: 'Never run two agents in one checkout. Spawn a fresh branch and directory via `git worktree add ../wt-${TASK_ID} -b agent/${TASK_ID} main`, and remove it cleanly when the job finishes.',
      },
      {
        title: '2. Containerize per-task state on `tmpfs`',
        body: 'Give each task its own Postgres/Redis container mounted on RAM (`tmpfs`) with a deterministic SQL seed so startup and resets finish in under 2 seconds.',
      },
      {
        title: '3. Stand up Digital Twins for top external APIs',
        body: 'Identify the 2–3 third-party services your integration tests hit most (usually Stripe, Auth0, Slack, or GitHub) and build small stateful local clones supporting idempotency, webhooks, and fault injection.',
      },
      {
        title: '4. Cut off outbound egress & validate twin fidelity',
        body: 'Disable outbound internet access inside worker containers (`internal: true`) and run a tiny nightly contract check against real vendor sandboxes to catch upstream API schema drift.',
      },
    ],
    tradeoffs: [
      {
        option: 'Static unit-test mocks (`vi.mock`)',
        bestFor: 'Fast pure-logic unit tests where external API state machines do not matter.',
        watchOut: 'Cannot catch broken HTTP serialization, missing headers, webhook HMAC bugs, or retry loops—agents easily game weak mocks.',
      },
      {
        option: 'Local Digital Twin Universe (stateful behavioral clones)',
        bestFor: 'High-concurrency agent factories needing fast, deterministic, zero-cost end-to-end verification and chaos testing.',
        watchOut: 'Requires upfront investment (~1–2 days per service) and periodic contract checks so twins stay faithful to real vendor APIs.',
      },
      {
        option: 'Shared vendor staging/sandbox APIs',
        bestFor: 'Final pre-release smoke tests once per deploy after PR merge.',
        watchOut: 'Slow (300–800 ms/call), rate-limited, flaky under parallel agent runs, and leaks shared state across branches.',
      },
    ],
    pitfalls: [
      'Mounting a real `.env` file containing staging or production API keys into an autonomous agent container.',
      'Reusing one Docker Compose project name across parallel workers so `docker compose down` from Task A kills Task B’s database.',
      'Forgetting to freeze time (`TWIN_SEED_CLOCK`) or random UUIDs in seeds, turning clock-boundary billing tests flaky at midnight.',
      'Letting Digital Twins drift silently from real vendor APIs instead of running a lightweight weekly contract verification against real schemas.',
    ],
    quizzes: [
      {
        question: 'Why are stateful Digital Twins far more effective for coding agents than calling real third-party test sandboxes like Stripe test mode?',
        choices: [
          'Real third-party sandboxes refuse to accept JSON payloads from Docker containers',
          'Digital Twins run locally at ~1 ms and $0 with zero rate limits, support deterministic fault injection (429s, declines), and never leak state across parallel workers',
          'Digital Twins automatically write your production business logic for you',
        ],
        answer: 1,
        why: 'Parallel agents hammer external APIs hard. Local stateful twins eliminate network flakiness, rate limits, and cross-task interference while exercising real HTTP, webhook signatures, and failure paths.',
      },
      {
        question: 'What happens if two parallel coding agents execute inside the same git working directory?',
        choices: [
          'Git automatically partitions uncommitted edits by process ID',
          'They collide on `.git/index.lock`, overwrite each other’s files, and mix unrelated changes into broken commits',
          'Both agents pause cleanly until the first PR is merged',
        ],
        answer: 1,
        why: 'A single git working tree is shared mutable state. Always give each concurrent agent its own `git worktree` and isolated container stack.',
      },
    ],
  },

  {
    id: 'agent-orchestration',
    step: '06',
    track: 'agentic',
    trackLabel: 'AI & Agentic Factory Floor',
    title: 'Multi-Agent Pipelines & Light vs. Dark Factories',
    shortTitle: 'Light vs Dark Factories',
    subtitle: 'Separate the orchestrator from the coding model, split roles across fresh contexts, enforce hard budgets, and serialize merges.',
    readTime: '12 min',
    paper: '#ffe7db',
    analogyTitle: 'Assembly line foreman vs. craftspeople at individual stations',
    analogy: 'You do not ask the welder on Station 2 to also schedule the factory floor, order steel, approve their own weld inspection, and drive the delivery truck. A **deterministic foreman** (the factory orchestrator) moves each chassis along a state machine—**Planner → Coder → Verifier → Adversarial Reviewer → Merge Queue**—enforcing budget caps and deciding which jobs need a human inspector (**Light Factory**) versus which routine jobs ship automatically once every sensor reads green (**Dark Factory**).',
    summary: 'A coding agent like Claude Code, Codex, or Devin is a **station worker**, not a factory. Production agentic factories separate a deterministic **Control Plane** (queues, state machine, token/dollar budgets, retry caps, merge queue) from stateless **Coding Workers**, assign adversarial verification to a *fresh* agent context, and graduate only low-risk, provably verifiable tasks to Lights-Out (Dark Factory) auto-merge.',
    concepts: [
      {
        name: 'Control Plane vs. Coding Workers',
        plain: 'Keep queues, state transitions, permissions, budgets, and retries in **deterministic code**—never inside the LLM’s prompt loop.',
        detail: 'Coding workers (Claude Code, Codex, Devin) are brilliant at editing code inside a bounded stage, but terrible at policing their own spend, deciding when to give up, or coordinating 20 parallel branches.',
        number: 'Orchestrator ≠ LLM',
      },
      {
        name: 'Role-Separated Pipeline Stages',
        plain: 'Split every task into four distinct passes with **fresh context windows**: `Planner → Coder → Verifier → Adversarial Reviewer`.',
        detail: 'Never ask the same conversation thread that wrote the code to rubber-stamp it. A fresh Adversarial Reviewer reads only the spec, the diff, and real test evidence, hunting specifically for edge cases, security flaws, and spec drift.',
        number: '4 specialized stages',
      },
      {
        name: 'Light vs. Dark (Lights-Out) Factories',
        plain: '**Light Factories** keep human checkpoints at spec approval and PR merge; **Dark Factories** auto-merge bounded tasks strictly on machine-verified proof.',
        detail: 'Autonomy is not all-or-nothing. Smart teams run Dark Factory pipelines for low-blast-radius tasks (dependency bumps, flaky test fixes, docs sync, lint codemods) while keeping Light Factory human gates on auth, billing, and schema changes.',
        number: 'Risk-tiered autonomy',
      },
      {
        name: 'Budget Caps, Retry Ceilings & Merge Queues',
        plain: 'Cap every job with hard ceilings (`maxRetries: 3`, `maxUsd: 8`, `timeout: 20m`) and serialize merges through a **Merge Queue**.',
        detail: 'When 10 agents finish green PRs against an older `main`, blind auto-merge creates logical conflicts that break production. A merge queue rebases and re-verifies each PR sequentially (or in speculative batches) before advancing `main`.',
        number: 'Max 3 retries · $8 cap',
      },
    ],
    examples: [
      {
        title: 'Bounded Multi-Agent State Machine Orchestrator (`orchestrator/runTask.ts`)',
        language: 'typescript',
        why: 'Enforces deterministic stage transitions, fresh contexts per role, hard USD and retry ceilings, and automatic human escalation when a worker stalls.',
        code: `type Stage = 'PLAN' | 'CODE' | 'VERIFY' | 'ADVERSARIAL_REVIEW' | 'MERGE_QUEUE' | 'ESCALATED'

interface TaskPolicy {
  maxRetries: number
  maxBudgetUsd: number
  tier: 'dark' | 'light'
}

export async function runFactoryPipeline(taskId: string, policy: TaskPolicy) {
  let stage: Stage = 'PLAN'
  let retries = 0
  let spentUsd = 0
  let lastErrorSignature = ''

  while (stage !== 'MERGE_QUEUE' && stage !== 'ESCALATED') {
    if (spentUsd >= policy.maxBudgetUsd) {
      return escalate(taskId, \`Budget cap hit ($\${spentUsd.toFixed(2)} / $\${policy.maxBudgetUsd})\`)
    }

    if (stage === 'PLAN') {
      const plan = await invokeWorker('planner', { taskId, freshContext: true })
      spentUsd += plan.costUsd
      if (policy.tier === 'light') await waitForHumanSpecApproval(taskId, plan.specPath)
      stage = 'CODE'
    } else if (stage === 'CODE') {
      const patch = await invokeWorker('coder', { taskId, freshContext: true })
      spentUsd += patch.costUsd
      stage = 'VERIFY'
    } else if (stage === 'VERIFY') {
      // Deterministic test + typecheck + Digital Twin suite (zero LLM involvement)
      const check = await runSandboxVerification(taskId)
      if (check.passed) {
        stage = 'ADVERSARIAL_REVIEW'
      } else {
        retries += 1
        const repeated = check.errorHash === lastErrorSignature
        lastErrorSignature = check.errorHash
        if (retries > policy.maxRetries || repeated) {
          return escalate(taskId, \`Verification failed after \${retries} attempts: \${check.summary}\`)
        }
        stage = 'CODE' // Feed compact failure diff back to Coder
      }
    } else if (stage === 'ADVERSARIAL_REVIEW') {
      // Fresh context reviewer tries to break the patch against spec invariants
      const review = await invokeWorker('adversarial-reviewer', { taskId, freshContext: true })
      spentUsd += review.costUsd
      if (review.blockingFindings.length === 0) {
        if (policy.tier === 'light') await waitForHumanMergeApproval(taskId)
        await enqueueForMerge(taskId)
        stage = 'MERGE_QUEUE'
      } else if (++retries > policy.maxRetries) {
        return escalate(taskId, \`Review blocked after max retries: \${review.blockingFindings[0]}\`)
      } else {
        stage = 'CODE'
      }
    }
  }
}`,
      },
      {
        title: 'Risk-Tiered Light vs. Dark Factory Policy (`factory.policy.yaml`)',
        language: 'yaml',
        why: 'Maps repository paths to explicit autonomy levels, budget caps, and serialized merge-queue rules so high-risk code always gets human eyes.',
        code: `version: 1
defaults:
  max_retries: 3
  max_budget_usd: 8.00
  stage_timeout_minutes: 15
  merge_queue:
    mode: speculative_batch   # Rebases on latest main + re-runs CI before advancing main
    max_batch_size: 4
    require_linear_history: true

tiers:
  dark_lights_out:
    description: "Autonomous merge when sandbox verification + adversarial review pass"
    paths: ["docs/**", "tests/fixtures/**", "scripts/codemods/**"]
    max_diff_loc: 200
    max_budget_usd: 3.00
    human_spec_gate: false
    human_merge_gate: false
    required_checks: ["typecheck", "unit", "digital-twin-smoke", "adversarial-review"]

  light_standard:
    description: "Human approves spec upstream and final PR before merge queue"
    paths: ["src/routes/**", "src/components/**", "src/services/**"]
    max_diff_loc: 300
    human_spec_gate: true
    human_merge_gate: true
    required_checks: ["typecheck", "integration", "digital-twin-full", "adversarial-review"]

  critical_locked:
    description: "Agents may draft specs & patches; 2 human staff reviewers required"
    paths: ["src/auth/**", "src/billing/**", "migrations/**"]
    human_spec_gate: true
    human_merge_gate: true
    required_human_approvals: 2
    auto_merge: false`,
      },
    ],
    caseStudy: {
      title: 'Graduating Low-Risk Maintenance to a Lights-Out Nightly Pipeline',
      context: 'A 90-engineer SaaS org faced 480 monthly maintenance tickets—dependency upgrades, deprecated SDK migrations, broken screenshot fixtures, and docs drift—while parallel agent PRs kept colliding on `main` and breaking builds.',
      numbers: [
        '480 tickets/month across 6 repos',
        'Dark tier: 38% auto-merged',
        'Avg cost/task: $1.85 (cap: $8)',
        'Merge conflicts cut: 41% → 4%',
      ],
      bottleneck: 'Every ticket went through the same manual review bottleneck, agents ran without cost/retry caps, and concurrent green PRs merged directly onto `main` without rebasing against each other.',
      architectureFix: [
        'Built a deterministic TypeScript control plane enforcing `PLAN → CODE → VERIFY → ADVERSARIAL_REVIEW → MERGE_QUEUE` with a strict `maxRetries: 3` and `$8` job cap.',
        'Classified repo paths into **Dark** (tests, docs, bounded codemods), **Light** (product features), and **Critical** (auth, billing, SQL migrations).',
        'Added a fresh-context Adversarial Reviewer stage that rejects patches lacking negative test cases or violating `spec.md` scope.',
        'Routed all approved PRs—human and agent alike—through a speculative Merge Queue that verifies every PR rebased on the latest `main`.',
      ],
      outcome: '38% of maintenance tickets now resolve autonomously overnight in the Dark tier at $1.85 average cost, broken `main` incidents from parallel merges fell from 41% to 4%, and engineers reclaimed ~14 hours per squad each week.',
    },
    flawChallenge: {
      title: 'The Unbounded Retry Loop That Burned $412 Overnight',
      brokenScenario: 'A team wires a coding agent into a cron job to fix failing CI builds automatically. At 11:15 PM, a missing environment variable breaks one test. By 8:00 AM, the agent is still looping, has burned $412 in API tokens, and left a 180-message garbage transcript.',
      brokenSnippet: `// Naive worker loop — NO retry ceiling, NO budget cap, NO duplicate-error detector
const messages = [{ role: 'user', content: \`Fix failing tests for \${taskId}\` }]

while (true) {
  const reply = await codingAgent.complete(messages) // Context grows every iteration!
  await applyPatch(reply.diff)
  const testResult = await runTests()
  if (testResult.exitCode === 0) break

  // Same missing env var fails forever — context balloons to 200k tokens per call!
  messages.push({ role: 'assistant', content: reply.text })
  messages.push({ role: 'user', content: \`Still failing, try again:\\n\${testResult.stderr}\` })
}`,
      hint: 'Check what happens on iteration #4 when the exact same test error keeps repeating, and calculate token cost as `messages` grows linearly inside an infinite `while (true)` loop.',
      whatBreaks: 'Because the failure is an environment bug (`MISSING_JWT_SECRET`) that code edits cannot fix, `while (true)` loops indefinitely. Worse, appending every full stderr log makes each prompt quadratically more expensive in total input tokens—burning hundreds of dollars overnight with zero progress.',
      productionFix: 'Move loop control into a deterministic orchestrator with hard ceilings (`maxRetries: 3`, `maxBudgetUsd: 8`, `timeoutMs: 900_000`), hash failure signatures to trip a circuit breaker immediately on repeated identical errors, and reset to a fresh bounded context containing only the spec plus the latest concise failure summary.',
      takeaway: 'Never let an LLM sit inside an unbounded retry loop—deterministic orchestrators own budgets, retry ceilings, and circuit breakers.',
    },
    steps: [
      {
        title: '1. Separate orchestrator code from agent prompts',
        body: 'Write a small deterministic state machine (`PLAN → CODE → VERIFY → REVIEW → MERGE`) in TypeScript or a workflow engine so retries, timeouts, and permissions live in testable code.',
      },
      {
        title: '2. Put hard ceilings on every run',
        body: 'Enforce `maxRetries <= 3`, per-task USD spend caps, wall-clock timeouts, and duplicate-failure circuit breakers that escalate cleanly to a human with a structured diagnostic packet.',
      },
      {
        title: '3. Add a fresh-context Adversarial Reviewer',
        body: 'Spawn a separate reviewer pass that never saw the coder’s chain of thought—feed it only `spec.md`, `git diff`, and sandbox test output to catch subtle spec gaps and shortcuts.',
      },
      {
        title: '4. Tier autonomy & enforce a Merge Queue',
        body: 'Start every repo in **Light Factory** mode, turn on a Merge Queue to serialize parallel branches, and only promote tightly bounded, high-proof path tiers to **Dark Factory** auto-merge once rejection rates stay near zero.',
      },
    ],
    tradeoffs: [
      {
        option: 'Light Factory (human spec + human merge gates)',
        bestFor: 'Product features, user-facing UX, and core business logic where intent and maintainability matter most.',
        watchOut: 'Throughput is bounded by human review bandwidth—pair with < 300 LOC slices to keep queues moving.',
      },
      {
        option: 'Dark / Lights-Out Factory (autonomous merge on proof)',
        bestFor: 'Bounded, high-volume maintenance (dependency updates, codemods, test/fixture repair, docs sync) with airtight automated checks.',
        watchOut: 'Dangerous if applied to underspecified product code or weak test suites—always cap blast radius by path and diff size.',
      },
      {
        option: 'Single mega-agent prompt vs. Role-separated pipeline',
        bestFor: 'Single agent works for interactive pair-programming; role-separated pipelines win for unattended background execution.',
        watchOut: 'Multi-stage pipelines add ~20–30% orchestration overhead, which pays for itself by catching bad patches before humans ever see them.',
      },
    ],
    pitfalls: [
      'Asking the same agent context that wrote the patch to review its own work—confirmation bias makes it miss its own blind spots.',
      'Skipping a Merge Queue when running 5+ parallel agents, causing individually green PRs to break `main` when combined.',
      'Turning on Dark Factory auto-merge across the entire repository instead of scoping it strictly to low-blast-radius path tiers.',
      'Swallowing escalation context when a task hits `maxRetries`—always hand the human the exact failing invariant, diff, and cost summary.',
    ],
    quizzes: [
      {
        question: 'Why should an Adversarial Reviewer agent run in a fresh context window separate from the Coder agent?',
        choices: [
          'Because fresh contexts run on faster GPUs',
          'Because the Coder’s conversation history creates confirmation bias toward its own shortcuts, whereas a fresh reviewer evaluates only the spec, diff, and real verification evidence',
          'Because git diffs cannot be read by the same model twice',
        ],
        answer: 1,
        why: 'Separating creation from adversarial verification removes self-justifying reasoning from the context window and dramatically improves detection of missed invariants and weak tests.',
      },
      {
        question: 'When 8 parallel agents finish green PRs based on an older commit of `main`, what stops them from breaking production when merged?',
        choices: [
          'A Merge Queue that rebases and re-runs verification against the latest `main` sequentially (or in speculative batches) before advancing `main`',
          'Increasing the coding agent’s temperature parameter',
          'Disabling branch protection so agents can force-push faster',
        ],
        answer: 0,
        why: 'Two PRs that each pass CI in isolation can still conflict semantically (e.g., one renames a field the other reads). A Merge Queue serializes verification against the true target tip of `main`.',
      },
    ],
  },
]
