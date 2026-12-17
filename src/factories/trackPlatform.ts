import type {FactoryModule} from './types'

export const platformModules: FactoryModule[] = [
  {
    id: 'foundations-assembly-line',
    step: '01',
    track: 'platform',
    trackLabel: 'Platform & CI/CD Assembly Line',
    title: 'From Craft Shop to Software Factory',
    shortTitle: 'Assembly Line & DORA',
    subtitle: 'Replace fragile laptop builds and release war rooms with a deterministic CI/CD assembly line, trunk-based flow, and DORA metrics.',
    readTime: '10 min',
    paper: '#e3f4ff',
    analogyTitle: 'A custom bicycle workshop vs. a Toyota assembly line',
    analogy: 'In a craft shop, one master mechanic hand-files each bolt on their workbench—it works for one bike a week, but no two bikes are identical and a single mistake ruins a whole batch. A software factory works like Toyota’s assembly line: every part is cut from the same locked jig (reproducible builds), moves quickly through short automated inspection stations (CI stages), gets measured by live throughput and defect gauges (DORA metrics), and hangs an overhead Andon cord so anyone stops the line the second `main` turns red.',
    summary: 'High-performing engineering orgs do not ship faster by skipping quality—they ship faster by turning every commit into a small, verifiable trip down a standardized assembly line. Reproducible builds eliminate "works on my machine", trunk-based development shrinks batch size, staged CI catches defects in minutes, and DORA metrics measure whether changes flow safely to production.',
    concepts: [
      {
        name: 'Reproducible Builds & Hermetic Inputs',
        plain: 'Running the same build command on the same Git commit must produce the exact same binary or container, whether on a laptop or in CI.',
        detail: 'Pin language runtimes, lockfiles (`npm ci`, `uv sync --frozen`, `go.sum`), and container base images so silent upstream dependency updates never break Friday deploys.',
        number: '100% locked deps',
      },
      {
        name: 'Trunk-Based Development (TBD)',
        plain: 'Every engineer—and coding agent—integrates small changes into `main` at least once a day instead of hiding on multi-week feature branches.',
        detail: 'Long-lived branches multiply merge conflicts and hide integration bugs until release night. Short-lived PRs (< 300 lines) keep reviews sharp and rollbacks trivial.',
        number: '< 24h branch life',
      },
      {
        name: 'CI/CD Assembly Line Stages',
        plain: 'Order checks from fastest to slowest: **lint & typecheck → build → unit → integration → artifact → deploy**.',
        detail: 'Run cheap checks in parallel so broken syntax fails in 45 seconds instead of wasting 12 minutes booting Postgres test containers. Cache dependencies by lockfile hash.',
        number: '< 15 min CI',
      },
      {
        name: 'DORA 4 Metrics & Toyota Andon Cord',
        plain: 'Measure flow (**Deployment Frequency**, **Lead Time for Changes**) together with stability (**Change Failure Rate**, **MTTR**).',
        detail: 'Treat a red `main` branch like Toyota’s Andon cord: halt new feature merges immediately, revert or fix forward within minutes, and never normalize "just re-run the flaky job".',
        number: '4 DORA KPIs',
      },
    ],
    examples: [
      {
        title: 'Staged GitHub Actions CI Pipeline with Merge Queue Support',
        language: 'yaml',
        why: 'Fails fast on lint/types in under 60 seconds, runs unit and real Postgres integration tests in parallel, cancels stale PR runs, and validates exact post-merge state via `merge_group`.',
        code: `name: Factory CI

on:
  pull_request:
    branches: [main]
  merge_group:
    branches: [main]

concurrency:
  group: ci-\${{ github.workflow }}-\${{ github.ref }}
  cancel-in-progress: \${{ github.event_name == 'pull_request' }}

jobs:
  lint-typecheck:
    runs-on: ubuntu-24.04
    timeout-minutes: 5
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version-file: .nvmrc
          cache: npm
      - run: npm ci
      - run: npm run lint && npm run typecheck

  unit-tests:
    needs: lint-typecheck
    runs-on: ubuntu-24.04
    timeout-minutes: 8
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version-file: .nvmrc
          cache: npm
      - run: npm ci
      - run: npm test -- --ci --reporter=junit

  integration-tests:
    needs: lint-typecheck
    runs-on: ubuntu-24.04
    timeout-minutes: 12
    services:
      postgres:
        image: postgres:16.4-alpine
        env:
          POSTGRES_PASSWORD: test
          POSTGRES_DB: app_test
        ports: ['5432:5432']
        options: >-
          --health-cmd="pg_isready -U postgres"
          --health-interval=5s --health-timeout=3s --health-retries=5
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version-file: .nvmrc
          cache: npm
      - run: npm ci
      - run: npm run db:migrate && npm run test:integration
        env:
          DATABASE_URL: postgres://postgres:test@localhost:5432/app_test

  build-artifact:
    needs: [unit-tests, integration-tests]
    runs-on: ubuntu-24.04
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version-file: .nvmrc
          cache: npm
      - run: npm ci && npm run build
      - uses: actions/upload-artifact@v4
        with:
          name: dist-\${{ github.sha }}
          path: dist/`,
      },
      {
        title: 'Deterministic Multi-Stage Dockerfile (Pinned Base + Lockfile)',
        language: 'dockerfile',
        why: 'Separates build tooling from the slim runtime image, pins the exact base image SHA-256 digest, installs strictly from the lockfile, and drops root privileges.',
        code: `# syntax=docker/dockerfile:1.7
FROM node:22.11.0-alpine3.20@sha256:931d7d57f8c1fd0e2179dbff7cc7da4c9dd100998bc2b32afc85142d8efbc213 AS builder
WORKDIR /app

# Copy only manifests first to maximize layer cache hits
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts

COPY tsconfig.json ./
COPY src ./src
RUN npm run build && npm prune --omit=dev

FROM node:22.11.0-alpine3.20@sha256:931d7d57f8c1fd0e2179dbff7cc7da4c9dd100998bc2b32afc85142d8efbc213 AS runtime
WORKDIR /app
ENV NODE_ENV=production

COPY --from=builder --chown=node:node /app/node_modules ./node_modules
COPY --from=builder --chown=node:node /app/dist ./dist
COPY --from=builder --chown=node:node /app/package.json ./package.json

USER node
EXPOSE 8080
CMD ["node", "dist/server.js"]`,
      },
    ],
    caseStudy: {
      title: 'Turning Bi-Weekly Release War Rooms into 9 Deploys/Day',
      context: 'A 45-engineer B2B FinTech maintained long-lived `release/*` branches merged every two weeks. Every release Thursday turned into a 6-hour war room debugging 140 bundled commits, and CI took 54 minutes because every job ran serially without caching.',
      numbers: [
        'Deploys: 2/mo → 9/day',
        'Lead time: 11 days → 38 min',
        'Change failure: 31% → 4.2%',
        'CI runtime: 54 min → 9 min',
      ],
      bottleneck: 'Massive batch sizes hid interacting bugs until release night, while 54-minute uncached CI runs incentivized engineers to pile even more commits onto each PR.',
      architectureFix: [
        'Switched to trunk-based development with short-lived PRs (< 300 lines) and a GitHub Merge Queue so every commit is tested against the exact tip of `main`.',
        'Split the monolithic 54-minute CI script into parallel lint, unit, and sharded integration stages with lockfile caching and fast-fail ordering.',
        'Instituted an Andon cord policy: any red build on `main` automatically pauses the merge queue and pages the commit author to revert within 10 minutes.',
        'Instrumented DORA 4 dashboards from GitHub webhooks and PagerDuty incidents so teams tracked lead time and failure rate weekly.',
      ],
      outcome: 'Bi-weekly release war rooms disappeared entirely. Engineers shipped 9 small production deploys per day with a 7x lower change failure rate and 14-minute median recovery.',
    },
    flawChallenge: {
      title: 'The Semantic Merge Conflict on Two Green PRs',
      brokenScenario: 'Branch protection requires CI to pass before merging, yet `main` breaks twice a week—and because stale PR runs never cancel and there is no merge queue, six more PRs merge on top of a broken `main` before anyone notices.',
      brokenSnippet: `on:
  pull_request:
    branches: [main]
# Missing: merge_group trigger & concurrency cancel-in-progress!

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm install   # Mutates lockfile & pulls fresh minor versions!
      - run: npm test      # Passes against Tuesday's stale main`,
      hint: 'Think about what happens when PR #1 renames a shared function and PR #2 calls the old name—both tested against the old `main`—and both hit Merge within 60 seconds.',
      whatBreaks: 'First, `npm install` ignores lockfile determinism and can silently resolve newer transitive packages. Second, testing only `pull_request` validates each PR against an outdated base commit: PR #1 and PR #2 are both green individually, yet their combined merge fails to compile on `main`. Without a merge queue or Andon cord, subsequent PRs pile onto red `main`.',
      productionFix: 'Use `npm ci` with pinned runners (`ubuntu-24.04`), add `concurrency` cancellation for stale PR pushes, enable a Merge Queue with `merge_group` CI triggers so combined commits are verified before landing on `main`, and enforce auto-revert when `main` goes red.',
      takeaway: 'A green PR tested against yesterday’s `main` is not proof that today’s `main` will build—verify the merged result in a queue and stop the line on red.',
    },
    steps: [
      {
        title: '1. Make builds hermetic first',
        body: 'Lock runtime versions (`.nvmrc`, `.python-version`, `rust-toolchain.toml`), enforce `npm ci` / `--frozen` installs, and pin Docker base images so CI and local builds match byte for byte.',
      },
      {
        title: '2. Build a fast-fail staged pipeline',
        body: 'Put 30-second lint/typecheck gates first, fan out unit and integration suites in parallel, and set a hard 15-minute CI budget so engineers stay in flow.',
      },
      {
        title: '3. Move to trunk + merge queue',
        body: 'Retire long-lived staging/release branches. Keep PRs small, merge daily to `main` through a merge queue, and hide unfinished features behind flags.',
      },
      {
        title: '4. Wire DORA metrics & pull the Andon cord',
        body: 'Track Deployment Frequency, Lead Time, Change Failure Rate, and MTTR automatically from Git and incident tools. Revert broken `main` commits immediately instead of patching forward for hours.',
      },
    ],
    tradeoffs: [
      {
        option: 'Trunk-Based Development + Merge Queue',
        bestFor: 'Continuous delivery teams (5–500+ engineers) and high-velocity AI-assisted PR streams.',
        watchOut: 'Requires disciplined feature flagging and a fast (< 15 min) reliable CI suite so the queue never backs up.',
      },
      {
        option: 'GitFlow (develop / release / hotfix branches)',
        bestFor: 'Packaged software with multiple supported customer versions (e.g., on-prem appliances or mobile SDKs).',
        watchOut: 'High merge-conflict tax, slow lead times, and painful cherry-picks back to `develop`.',
      },
      {
        option: 'Monorepo with Affected-Only CI (Nx / Bazel / Turborepo)',
        bestFor: 'Tightly coupled services and shared UI/type packages that evolve atomically in one PR.',
        watchOut: 'Needs remote build caching and strict dependency boundaries so a leaf edit does not rebuild the world.',
      },
    ],
    pitfalls: [
      'Using `npm install` or unpinned `:latest` runner/base tags in CI, causing Monday’s passing commit to fail on Wednesday with zero code changes.',
      'Treating flaky tests as background noise ("just click Re-run") until engineers stop trusting red builds and ignore real regressions.',
      'Optimizing Deployment Frequency alone while ignoring Change Failure Rate—shipping broken builds ten times a day is a conveyor belt to outages.',
      'Skipping the Andon cord when `main` breaks and letting 15 new PRs merge on top, turning a 5-minute revert into a 4-hour bisect.',
    ],
    quizzes: [
      {
        question: 'Why do DORA metrics pair Deployment Frequency and Lead Time with Change Failure Rate and MTTR?',
        choices: [
          'Because speed without stability just ships outages faster—measuring all four proves you have both high flow and high reliability',
          'Because Deployment Frequency only measures frontend apps while MTTR only measures databases',
          'Because GitHub Actions requires all four metrics before enabling branch protection',
        ],
        answer: 0,
        why: 'Throughput metrics (Deployment Frequency, Lead Time) and stability metrics (Change Failure Rate, MTTR) keep each other honest. Elite factories improve both simultaneously through smaller batches and automated verification.',
      },
      {
        question: 'Two PRs both show green CI checks, yet `main` fails to compile immediately after both merge. What is the cleanest structural fix?',
        choices: [
          'Ask developers to manually coordinate merges in Slack before clicking Merge',
          'Enable a Merge Queue with `merge_group` CI triggers so the combined commit is tested before landing on `main`',
          'Disable TypeScript checks on `main` so deploys are not blocked',
        ],
        answer: 1,
        why: 'A Merge Queue speculatively merges queued PRs onto the latest `main` and runs CI on the exact resulting tree, eliminating semantic merge conflicts without human traffic cops.',
      },
    ],
  },

  {
    id: 'golden-paths-idp',
    step: '02',
    track: 'platform',
    trackLabel: 'Platform & CI/CD Assembly Line',
    title: 'Golden Paths & Internal Developer Platforms',
    shortTitle: 'Golden Paths & IDP',
    subtitle: 'Design paved roads, self-service templates, and reusable IaC modules that cut cognitive load for both human teams and AI agents.',
    readTime: '11 min',
    paper: '#dff7ec',
    analogyTitle: 'A paved highway with guardrails vs. a 40-form tollbooth',
    analogy: 'If every product team has to hack its own dirt trail through the jungle—hand-writing VPC routes, IAM policies, CI YAML, TLS certs, and alert rules—months vanish into boilerplate and every service breaks in a unique way. A rigid central mandate is no better: it builds a concrete wall with a 3-week ticket queue. A Golden Path is a paved, well-lit highway: 90% of services cruise on it in 10 minutes with guardrails built in, while teams with exotic workloads can still take the off-ramp if they own the maintenance.',
    summary: 'An Internal Developer Platform (IDP) turns organizational best practices—security, observability, CI/CD, and cloud infrastructure—into self-service Golden Paths. By treating the platform as a product instead of a ticketing bottleneck, you cut developer cognitive load and give AI coding agents a narrow, predictable surface they can scaffold without hallucinating insecure configs.',
    concepts: [
      {
        name: 'Paved Roads vs. Rigid Mandates',
        plain: 'Make the right architectural path the **easiest** path, not a bureaucratic prison.',
        detail: 'Teams adopting the Golden Path get free upgrades, security patches, and dashboards automatically. Teams opting out are allowed to innovate—provided they carry their own pager for custom infrastructure.',
        number: '80–90% adoption',
      },
      {
        name: 'Self-Service Service Scaffolding (Backstage)',
        plain: 'Spin up a production-ready repo—with CI, OpenTelemetry, SLO alerts, and deployment manifests—from a single web form or CLI.',
        detail: 'Instead of copying a 2-year-old repo full of dead code, Backstage Software Templates generate clean, catalog-registered services with ownership metadata (`catalog-info.yaml`) baked in.',
        number: '< 10 min new repo',
      },
      {
        name: 'Reusable Terraform / IaC Modules',
        plain: 'Encapsulate networking, least-privilege IAM, encryption, and autoscaling inside versioned infrastructure modules.',
        detail: 'Product teams declare intent (`cpu`, `memory`, `database_size`, `alerts_channel`) in 15 lines of HCL instead of copy-pasting 600 lines of raw cloud resources that drift over time.',
        number: '1 module → 100+ svcs',
      },
      {
        name: 'Platform-as-a-Product & Agent Legibility',
        plain: 'Run your platform team like a product team: interview internal users, measure onboarding time, and publish crisp machine-readable contracts.',
        detail: 'Low cognitive load helps humans AND supercharges AI coding agents—when every service follows one documented Golden Path, agents stop guessing bespoke conventions and pass CI on the first try.',
        number: 'Zero ticket queues',
      },
    ],
    examples: [
      {
        title: 'Backstage Software Template (`template.yaml`) for a Golden Path API',
        language: 'yaml',
        why: 'Lets any developer or agent mint a compliant service repo with pinned CI workflows, Terraform module wiring, OpenTelemetry instrumentation, and catalog ownership in one self-service flow.',
        code: `apiVersion: scaffolder.backstage.io/v1beta3
kind: Template
metadata:
  name: golden-node-api
  title: Golden Path TypeScript API
  description: Production API with CI/CD, OTel tracing, SLO alerts, and Terraform module.
  tags: [typescript, golden-path, tier-1]
spec:
  owner: group:platform-engineering
  type: service
  parameters:
    - title: Service Identity
      required: [name, owner, tier]
      properties:
        name:
          title: Service Name
          type: string
          pattern: '^[a-z][a-z0-9-]{2,30}$'
        owner:
          title: Owning Squad
          type: string
          ui:field: OwnerPicker
        tier:
          title: Availability Tier
          type: string
          enum: [tier-1, tier-2]
          default: tier-2
        needsPostgres:
          title: Provision Managed PostgreSQL?
          type: boolean
          default: true
  steps:
    - id: fetch-skeleton
      name: Render Golden Path Skeleton
      action: fetch:template
      input:
        url: ./skeleton
        values:
          name: \${{ parameters.name }}
          owner: \${{ parameters.owner }}
          tier: \${{ parameters.tier }}
          needsPostgres: \${{ parameters.needsPostgres }}
    - id: publish-repo
      name: Create GitHub Repository & Branch Protection
      action: publish:github
      input:
        repoUrl: github.com?owner=acme-org&repo=\${{ parameters.name }}
        defaultBranch: main
        protectDefaultBranch: true
        requiredApprovingReviewCount: 1
    - id: register-catalog
      name: Register in IDP Service Catalog
      action: catalog:register
      input:
        repoContentsUrl: \${{ steps['publish-repo'].output.repoContentsUrl }}
        catalogInfoPath: /catalog-info.yaml`,
      },
      {
        title: 'Thin Product-Team Terraform Calling a Versioned Platform Module',
        language: 'hcl',
        why: 'Hides 500+ lines of VPC, KMS encryption, least-privilege IAM, health checks, and PagerDuty alarms inside an immutable tagged module so security updates roll out with a single version bump.',
        code: `module "billing_api" {
  # Pinned to an immutable semantic release tag from the Platform team
  source = "git::https://github.com/acme-org/tf-golden-modules.git//modules/web-service?ref=v4.8.2"

  service_name = "billing-api"
  owner_team   = "payments-squad"
  environment  = var.environment
  image_digest = var.image_digest # Immutable sha256 promoted from CI

  # Product team expresses intent, not raw cloud plumbing
  cpu_millicores = 1000
  memory_mb      = 2048
  min_replicas   = var.environment == "prod" ? 3 : 1
  max_replicas   = 18

  postgres = {
    enabled        = true
    instance_class = var.environment == "prod" ? "db.r6g.large" : "db.t4g.medium"
    backup_days    = 14
  }

  slo = {
    availability_target = 99.95
    p95_latency_ms      = 250
    pagerduty_service   = "payments-primary"
  }
}`,
      },
    ],
    caseStudy: {
      title: 'Eliminating an 18-Day Infra Ticket Queue Across 60 Microservices',
      context: 'A 120-engineer logistics company required product squads to file Jira tickets for a 4-person DevOps team whenever they needed a new service, RDS database, or CI pipeline. The DevOps team drowned in toil while squads waited nearly three weeks just to deploy "Hello World".',
      numbers: [
        'New service: 18 days → 14 min',
        'Infra tickets: -78% in 2 Qs',
        'Golden Path adoption: 89%',
        'Agent PR pass rate: 41% → 93%',
      ],
      bottleneck: 'Centralized ticket-driven provisioning made the DevOps team a human API, while 60 copy-pasted repos had 19 subtly different Dockerfile and CI setups that baffled new hires and AI coding assistants alike.',
      architectureFix: [
        'Reframed DevOps into a Platform Product team with quarterly adoption and developer-satisfaction (DevEx) targets.',
        'Published 3 Golden Path Backstage templates (TypeScript API, Python Worker, Next.js Web) backed by reusable GitHub Actions workflows (`workflow_call`).',
        'Replaced copy-pasted Terraform files with versioned `tf-golden-modules` enforcing KMS encryption, private subnets, OTel tracing, and SLO alerts automatically.',
        'Kept an explicit off-ramp: squads needing custom GPU or Rust runtimes could opt out by signing a lightweight ownership ADR.',
      ],
      outcome: 'Time to first production deploy dropped from 18 days to 14 minutes. Routine infra tickets fell 78%, freeing the platform team to invest in reliability, and AI agent PRs began passing CI on the first run 93% of the time.',
    },
    flawChallenge: {
      title: 'The Copy-Pasted Starter Repo That Drifts Forever',
      brokenScenario: 'A platform team builds a "Golden Starter Repo" and tells developers to clone it and copy-paste the `.github/workflows/ci.yml` and `infra/` Terraform folder into each new service. Twelve months later, a critical IAM vulnerability hits and needs fixing across 74 services.',
      brokenSnippet: `# Every service repo owns a forked copy of 450 lines of CI + Terraform!
$ git clone https://github.com/acme/starter-service.git payments-v2
$ rm -rf payments-v2/.git
$ cp -r starter-service/infra/* payments-v2/infra/
# 12 months later: 74 repos × 74 drifted copies of IAM & CI YAML`,
      hint: 'Ask what happens on Day 2 (month 6) when the platform team needs to patch a TLS cipher, upgrade Node 20 → 22, or rotate an OIDC provider across all 74 services.',
      whatBreaks: 'Scaffolding raw boilerplate only solves Day 1 (creation). On Day 2, every repo becomes an unmaintainable fork: engineers tweak lines locally, security patches require 74 separate manual PRs, and Renovate/Dependabot cannot upgrade shared platform behavior as a single versioned dependency.',
      productionFix: 'Keep generated repos razor-thin! Delegate CI logic to versioned GitHub Reusable Workflows (`uses: acme/platform-workflows/.github/workflows/node-ci.yml@v3`) and infrastructure to versioned Terraform modules (`ref=v4.8.2`) so Day-2 fleet upgrades are a 1-line automated version bump.',
      takeaway: 'A Golden Path is not a copy-paste starter repo—it is a thin, versioned abstraction you can upgrade safely across 100 services on Day 2.',
    },
    steps: [
      {
        title: '1. Audit friction before building tools',
        body: 'Shadow three product engineers shipping a new endpoint and count every manual ticket, wiki hunt, and broken YAML file. Build your Golden Path around the top 80% workload first.',
      },
      {
        title: '2. Package reusable Day-2 primitives',
        body: 'Before writing a portal UI, extract versioned Terraform/IaC modules and reusable CI workflows so improvements propagate via semantic version bumps instead of copy-paste.',
      },
      {
        title: '3. Expose self-service scaffolding + catalog',
        body: 'Wire a Backstage template or platform CLI that stamps out thin repos wired to those modules, registers service ownership, and provisions dev/staging environments automatically.',
      },
      {
        title: '4. Measure adoption & keep an escape hatch',
        body: 'Track Golden Path adoption, time-to-first-deploy, and developer NPS. Document a clear off-ramp for unusual workloads so the platform earns trust instead of resentment.',
      },
    ],
    tradeoffs: [
      {
        option: 'Thin Versioned Modules + Reusable Workflows',
        bestFor: 'Mid-to-large orgs (15+ services) needing fleet-wide security patches and consistent observability.',
        watchOut: 'Requires careful semantic versioning and migration guides so platform upgrades never break downstream teams.',
      },
      {
        option: 'Full IDP Portal (Backstage / Port / Humanitec)',
        bestFor: 'Organizations with 40+ engineers, multi-team service catalogs, and recurring onboarding/compliance needs.',
        watchOut: 'Overkill for a 6-person startup—start with a clean CLI + Terraform modules before running a dedicated portal.',
      },
      {
        option: 'Pure PaaS (Render / Fly.io / Railway / Cloud Run)',
        bestFor: 'Early-stage teams that want a Golden Path out of the box without staffing a platform engineering squad.',
        watchOut: 'Less custom networking or compliance control at huge enterprise scale.',
      },
    ],
    pitfalls: [
      'Building a massive Backstage portal in isolation for 9 months without a single product team testing it ("Field of Dreams" platform failure).',
      'Forcing every weird workload onto one rigid template instead of covering the common 85% and offering a clean, documented escape hatch.',
      'Scaffolding 800 lines of raw copy-pasted YAML and Terraform into every service repo, turning Day-2 maintenance into a nightmare.',
      'Hiding errors inside opaque wrapper scripts so when a deploy fails, neither humans nor AI agents can read the underlying Terraform or Kubernetes message.',
    ],
    quizzes: [
      {
        question: 'What is the core difference between a Golden Path (paved road) and a rigid central mandate?',
        choices: [
          'A Golden Path makes the compliant, supported option the fastest and easiest choice while preserving a documented escape hatch for edge cases',
          'A Golden Path bans teams from choosing their own programming libraries under any circumstance',
          'A Golden Path removes all automated security and observability checks to move faster',
        ],
        answer: 0,
        why: 'Golden Paths win adoption through superior developer experience—built-in CI, observability, and zero ticket waits—while allowing teams with genuine outlier needs to opt out and assume ownership.',
      },
      {
        question: 'Why should a Backstage template reference versioned Terraform modules and reusable CI workflows instead of generating 500 lines of raw config?',
        choices: [
          'Because Backstage cannot write files larger than 100 lines',
          'So Day-2 security patches and runtime upgrades roll out cleanly via version bumps instead of forcing manual edits across dozens of drifted repos',
          'Because Terraform does not support local `.tf` files in service repositories',
        ],
        answer: 1,
        why: 'Day-1 scaffolding is easy; Day-2 fleet maintenance is the real cost. Thin callers pinned to versioned modules keep drift near zero and let Dependabot/Renovate upgrade the entire fleet smoothly.',
      },
    ],
  },

  {
    id: 'progressive-delivery',
    step: '03',
    track: 'platform',
    trackLabel: 'Platform & CI/CD Assembly Line',
    title: 'Supply Chain, Artifacts & Progressive Delivery',
    shortTitle: 'Supply Chain & Canary',
    subtitle: 'Build immutable signed artifacts once, verify SBOM and SLSA provenance, decouple deploy from release, and automate canary rollbacks.',
    readTime: '11 min',
    paper: '#fff3d6',
    analogyTitle: 'Tamper-proof medicine bottles with a small clinical trial',
    analogy: 'Imagine a pharmacy that mixed a brand-new batch of medicine from scratch at every neighborhood clinic—you could never prove the pills patients swallowed matched what passed lab tests. A real factory seals each batch once with a tamper-evident stamp and full ingredient manifest (immutable digest + SBOM + SLSA provenance), stocks pharmacy shelves behind a locked counter (deploying code dark behind a feature flag), and releases it to 1% of clinics first while heart monitors automatically pull the batch if side effects spike (canary rollout).',
    summary: 'A software factory separates **building**, **deploying**, and **releasing**. Build a single immutable artifact in CI, sign its SBOM and SLSA provenance, promote that exact SHA-256 digest from staging to production, hide user-facing changes behind feature flags, and shift live traffic gradually (1% → 10% → 50% → 100%) with automated metric-driven rollback.',
    concepts: [
      {
        name: 'Build Once, Promote by Immutable Digest',
        plain: 'Compile and package your container **once** in CI, then deploy that exact `@sha256:...` digest to staging and production.',
        detail: 'Never rebuild per environment or deploy mutable tags like `:latest` or `:prod`. Environment differences belong strictly in runtime config and secrets—never baked into different binaries.',
        number: 'sha256 immutable',
      },
      {
        name: 'SBOM & SLSA Supply-Chain Provenance',
        plain: 'Attach a machine-readable ingredient list (**SBOM**) and cryptographic proof of which CI job built the artifact (**SLSA provenance**).',
        detail: 'When the next Log4j-style CVE hits, an SBOM answers "which production containers are affected?" in 10 seconds, while Sigstore/Cosign admission checks block unsigned or laptop-built images from production clusters.',
        number: 'SLSA L3 · Cosign',
      },
      {
        name: 'Feature Flags: Deploy ≠ Release',
        plain: '**Deploy** pushes code safely onto production servers; **Release** turns the feature on for users via a runtime flag.',
        detail: 'Decoupling the two lets you merge dark code continuously, test in production with internal staff first, and kill a misbehaving feature in under a second without waiting for a CI rollback.',
        number: '< 1s kill switch',
      },
      {
        name: 'Canary & Blue-Green Progressive Rollouts',
        plain: 'Expose the new version to **1% → 10% → 50% → 100%** of traffic while automated checks watch error rate and p99 latency.',
        detail: 'Blue-Green keeps two identical environments for instant full-fleet cutover; Canary shifts small traffic slices and auto-aborts on metric regression before 99% of customers ever notice.',
        number: '1% → 10% → 50% → 100%',
      },
    ],
    examples: [
      {
        title: 'Build-Once Signed Container with SBOM & SLSA Provenance',
        language: 'yaml',
        why: 'Builds the container once, emits an immutable SHA-256 digest, attaches an SPDX SBOM, and signs SLSA build provenance using keyless OIDC—zero long-lived signing keys to leak.',
        code: `name: Build, Sign & Attest Artifact

on:
  push:
    branches: [main]

permissions:
  contents: read
  packages: write
  id-token: write       # Keyless Sigstore OIDC identity
  attestations: write   # Publish SLSA provenance

jobs:
  build-and-attest:
    runs-on: ubuntu-24.04
    outputs:
      image_digest: \${{ steps.build.outputs.digest }}
    steps:
      - uses: actions/checkout@v4

      - uses: docker/login-action@v3
        with:
          registry: ghcr.io
          username: \${{ github.actor }}
          password: \${{ secrets.GITHUB_TOKEN }}

      - id: build
        uses: docker/build-push-action@v6
        with:
          context: .
          push: true
          sbom: true    # Embeds SPDX SBOM into OCI manifest
          tags: ghcr.io/acme/checkout-api:git-\${{ github.sha }}

      - name: Attest SLSA Build Provenance
        uses: actions/attest-build-provenance@v1
        with:
          subject-name: ghcr.io/acme/checkout-api
          subject-digest: \${{ steps.build.outputs.digest }}
          push-to-registry: true

      - name: Print Immutable Promotion Reference
        run: echo "Promote exact digest: ghcr.io/acme/checkout-api@\${{ steps.build.outputs.digest }}"`,
      },
      {
        title: 'Argo Rollouts Canary Strategy with Automated Prometheus Rollback',
        language: 'yaml',
        why: 'Gradually shifts traffic 1% → 10% → 50% → 100% and runs a live Prometheus error-rate & p99 latency gate at every step—automatically aborting and rolling back if errors cross 0.5%.',
        code: `apiVersion: argoproj.io/v1alpha1
kind: Rollout
metadata:
  name: checkout-api
spec:
  replicas: 20
  selector:
    matchLabels:
      app: checkout-api
  template:
    metadata:
      labels:
        app: checkout-api
    spec:
      containers:
        - name: api
          # Always pinned to the immutable SHA-256 promoted from staging
          image: ghcr.io/acme/checkout-api@sha256:4b825dc642cb6eb9a060e54bf8d69288fbee4904
          ports: [{ containerPort: 8080 }]
  strategy:
    canary:
      analysis:
        templates:
          - templateName: checkout-slo-gate
        startingStep: 1
      steps:
        - setWeight: 1
        - pause: { duration: 5m }
        - setWeight: 10
        - pause: { duration: 10m }
        - setWeight: 50
        - pause: { duration: 15m }
---
apiVersion: argoproj.io/v1alpha1
kind: AnalysisTemplate
metadata:
  name: checkout-slo-gate
spec:
  metrics:
    - name: http-5xx-rate
      interval: 1m
      failureLimit: 2
      successCondition: result[0] < 0.005  # Auto-rollback if 5xx >= 0.5%
      provider:
        prometheus:
          address: http://prometheus.monitoring:9090
          query: |
            sum(rate(http_requests_total{app="checkout-api",status=~"5.."}[2m]))
            /
            sum(rate(http_requests_total{app="checkout-api"}[2m]))`,
      },
    ],
    caseStudy: {
      title: 'Catching a Memory-Leak Regression at 1% Traffic Before 1.8M Users Felt It',
      context: 'A consumer streaming app shipped a Friday afternoon release that passed all unit tests and looked healthy in low-traffic staging. Under real production concurrency, a subtle WebSocket map leak caused pods to OOM-crash every 4 minutes.',
      numbers: [
        'Blast radius: 100% → 1% traffic',
        'Auto-rollback time: 3 min 40 s',
        'Incident MTTR: 48 min → 4 min',
        'Signed artifacts: 100% prod',
      ],
      bottleneck: 'Previously, the team used a single "all-at-once" rolling deploy triggered by rebuilding `:latest` for production, which exposed 100% of users simultaneously and left on-call engineers scrambling to reconstruct the previous working commit.',
      architectureFix: [
        'Moved to build-once OCI artifacts promoted by `@sha256` digest with Kyverno admission policies enforcing Sigstore SLSA signatures in production.',
        'Replaced all-at-once Kubernetes Deployments with Argo Rollouts ramping `1% → 10% → 50% → 100%` gated by Prometheus 5xx rate, p99 latency, and pod OOM-restart alerts.',
        'Wrapped high-risk player changes in runtime feature flags backed by a sub-second CDN config edge so PMs and on-call could flip features off without redeploying.',
        'Published CycloneDX SBOMs to an internal dependency index so security scanned every live production digest continuously.',
      ],
      outcome: 'When the WebSocket leak hit production, the 1% canary tripped the OOM + 5xx analysis gate in 3 minutes 40 seconds and rolled itself back automatically—99% of users never experienced a single playback drop.',
    },
    flawChallenge: {
      title: 'The Mutable `:latest` Tag & Rebuild-Per-Environment Trap',
      brokenScenario: 'Staging builds and deploys `ghcr.io/acme/api:latest`, QA approves the release, and then the production job runs `docker build` again and pushes `:latest`—suddenly production crashes with a library error never seen in staging, and re-running the old pipeline cannot roll back.',
      brokenSnippet: `# Staging job (Monday 10:00 AM)
docker build -t ghcr.io/acme/api:latest .
docker push ghcr.io/acme/api:latest
kubectl set image deploy/api api=ghcr.io/acme/api:latest -n staging

# Production job (Monday 3:00 PM) — REBUILDS FROM SCRATCH!
docker build --no-cache -t ghcr.io/acme/api:latest .
docker push ghcr.io/acme/api:latest
kubectl set image deploy/api api=ghcr.io/acme/api:latest -n prod`,
      hint: 'Compare what changed between 10:00 AM and 3:00 PM—both inside `docker build --no-cache` and inside the container registry when `:latest` gets overwritten.',
      whatBreaks: 'Rebuilding for production creates a **different binary** than the one QA tested (base image layers or unpinned packages can shift in those 5 hours). Even worse, overwriting `:latest` destroys the pointer to the previously known-good image, and Kubernetes nodes with `imagePullPolicy: IfNotPresent` may run mixed old and new code across pods.',
      productionFix: 'Build and sign the image **once** in CI, capture its immutable `ghcr.io/acme/api@sha256:...` digest, deploy that exact digest to staging, and promote the identical digest to production. Rollback simply points Kubernetes back to the previous `@sha256` digest.',
      takeaway: 'If you rebuild for production, you never actually tested what you shipped—always promote immutable `@sha256` digests.',
    },
    steps: [
      {
        title: '1. Lock down immutable build-once artifacts',
        body: 'Configure CI to build one container/bundle per commit, inject config purely via environment variables or secret stores at runtime, and deploy strictly by `@sha256` digest.',
      },
      {
        title: '2. Sign provenance & generate SBOMs',
        body: 'Emit an SPDX/CycloneDX SBOM and SLSA provenance attestation on every build, then enforce signature verification at your cluster admission controller.',
      },
      {
        title: '3. Decouple deploy from release with flags',
        body: 'Put risky code paths behind runtime feature flags with default-off safety, automated flag expiry reminders, and an instant kill switch.',
      },
      {
        title: '4. Automate canary gates & rollback',
        body: 'Roll out progressively (`1% → 10% → 50% → 100%`) using Argo Rollouts, Flagger, or traffic-splitting load balancers wired to live error-rate and latency SLOs.',
      },
    ],
    tradeoffs: [
      {
        option: 'Canary Rollouts (1% → 10% → 50% → 100%)',
        bestFor: 'High-traffic stateless APIs and consumer web apps where minimizing blast radius matters most.',
        watchOut: 'Requires enough traffic at 1% to be statistically meaningful, plus database migrations that stay backward-compatible across two live versions.',
      },
      {
        option: 'Blue-Green Deployments',
        bestFor: 'Instant full-fleet cutovers and one-click rollback when running two versions concurrently is awkward.',
        watchOut: 'Temporarily doubles compute cost during cutover and exposes 100% of traffic the moment the router flips.',
      },
      {
        option: 'Runtime Feature Flags',
        bestFor: 'Decoupling trunk merges from marketing launches, targeted beta cohorts, and sub-second kill switches.',
        watchOut: 'Stale flags accumulate branching tech debt fast—track flag owners and delete retired flags within 30 days.',
      },
    ],
    pitfalls: [
      'Running destructive database migrations (like `DROP COLUMN`) in the same deploy as code changes, making instant canary or blue-green rollback impossible—use expand-and-contract migrations instead.',
      'Deploying `:latest` or mutable environment tags (`:prod`) instead of `@sha256` digests, breaking reproducibility and audit trails.',
      'Shipping canary rollouts without automated metric analysis—if nobody watches the dashboard during the 10-minute pause, a canary just delays an outage.',
      'Leaving hundreds of permanent feature flags in production code until nobody can reason about which combinations of 2^N states are actually tested.',
    ],
    quizzes: [
      {
        question: 'Why must database schema changes use expand-and-contract migrations when you use Canary or Blue-Green deployments?',
        choices: [
          'Because Kubernetes refuses to start containers while PostgreSQL is running',
          'Because old (v1) and new (v2) code run simultaneously during a rollout—or during rollback—so the schema must remain compatible with both versions',
          'Because SBOM scanners reject SQL files containing `ALTER TABLE`',
        ],
        answer: 1,
        why: 'During a 10% canary (or an instant rollback from v2 back to v1), v1 pods still read and write the shared database. Dropping or renaming a column breaks v1 immediately; expand first, switch reads/writes, and contract in a later release.',
      },
      {
        question: 'What distinct security questions do an SBOM and SLSA build provenance answer?',
        choices: [
          'SBOM lists every software ingredient inside the artifact; SLSA provenance cryptographically proves which trusted CI pipeline and commit built it',
          'SBOM encrypts user passwords; SLSA provenance speeds up Docker layer caching',
          'They are identical synonyms for a Kubernetes health check',
        ],
        answer: 0,
        why: 'An SBOM gives you rapid CVE visibility into transitive libraries inside your artifact, while SLSA provenance proves the artifact was produced by your locked CI workflow rather than tampered with or built on a compromised laptop.',
      },
    ],
  },
]
