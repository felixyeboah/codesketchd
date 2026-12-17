import type {CloudModule} from './types'

export const containersK8sModules: CloudModule[] = [
  {
    id: 'linux-containers-docker',
    step: '04',
    track: 'containers-k8s',
    trackLabel: 'Docker & Kubernetes',
    title: 'Linux Namespaces, cgroups & Docker Layers',
    shortTitle: 'Docker & Linux',
    subtitle: 'Understand what a container really is under the hood (namespaces + cgroups + OverlayFS), write cache-friendly multi-stage Dockerfiles, and ship tiny non-root images.',
    readTime: '12 min',
    paper: '#ece4ff',
    analogyTitle: 'Separate apartments inside one building (containers) vs. separate standalone houses (VMs)',
    analogy: 'A Virtual Machine builds an entire separate house with its own plumbing and power plant (guest OS kernel)—heavy and slow to boot. A **container** is just a regular Linux process living in an apartment inside the host OS: **Namespaces** put walls around what it can *see* (its own PID 1, files, IP), and **cgroups** install meters capping how much CPU & RAM it can *use*—booting in milliseconds!',
    summary: 'Containers are NOT lightweight VMs—they are isolated Linux processes sharing the host kernel. Mastering **layer caching order** (`package.json` before `COPY . .`), **multi-stage builds**, and **non-root distroless runtime images** shrinks images from 1.2 GB down to <50 MB and turns 2-minute CI builds into 5 seconds.',
    concepts: [
      {
        name: 'Linux Namespaces (Visibility)',
        plain: 'Isolates what a process can see: `pid`, `net`, `mnt`, `uts`, `ipc`, and `user`.',
        detail: 'Inside the container, your Node/Go app thinks it is `PID 1` on `eth0` with its own root filesystem—while on the host `ps aux` shows it as a normal Linux process.',
        badge: 'Isolation',
      },
      {
        name: 'cgroups v2 (Resource Caps)',
        plain: 'Enforces hard CPU quotas and RAM limits so one noisy container cannot starve the whole host.',
        detail: 'Exceeding the cgroup RAM limit triggers the kernel **OOMKiller** (`Exit Code 137`), while exceeding CPU quota causes CPU throttling (latency spikes without crashing!).',
        badge: 'Exit 137 = OOM',
      },
      {
        name: 'OverlayFS & Build Layer Caching',
        plain: 'Every `RUN`/`COPY` instruction creates an immutable content-addressed layer; changing layer `k` invalidates every layer after `k`!',
        detail: 'Put rarely changing steps (OS packages, `package-lock.json` + `npm ci`) FIRST and frequently changing app source (`COPY . .`) LAST.',
        badge: 'Order matters',
      },
      {
        name: 'Multi-Stage & Non-Root Images',
        plain: 'Compile with compilers/SDKs in Stage 1, then copy ONLY the compiled artifact into a tiny Stage 2 runtime.',
        detail: 'Drops compilers, `curl`, `bash`, and source build tools from production—cutting image size 10–20× and shrinking CVE attack surface dramatically.',
        badge: '<50 MB image',
      },
    ],
    examples: [
      {
        title: 'Cache-Friendly Multi-Stage Dockerfile (Node/TS or Go)',
        language: 'Dockerfile',
        why: 'Preserves dependency layer cache across code edits, strips build tools, and runs strictly as a non-root user.',
        code: `# Stage 1: Build with full toolchain
FROM node:22-slim AS builder
WORKDIR /app
# Copy ONLY manifests first so npm ci stays cached on code-only edits!
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build && npm prune --omit=dev

# Stage 2: Minimal non-root runtime
FROM gcr.io/distroless/nodejs22-debian12:nonroot
WORKDIR /app
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
USER nonroot
EXPOSE 8080
CMD ["dist/server.js"]`,
      },
      {
        title: 'Always Ship a `.dockerignore` File',
        language: 'Text',
        why: 'Prevents uploading `node_modules`, `.git`, and local `.env` secrets into the Docker build context or final image.',
        code: `.git
node_modules
dist
.env
.env.*
*.log
coverage`,
      },
    ],
    caseStudy: {
      title: 'Shrinking a Production API Image From 1.4 GB to 38 MB and Cutting CI Builds by 90%',
      context: 'A Node/TypeScript service took 3 minutes to rebuild on every PR and 45 seconds to pull onto fresh Kubernetes autoscaled nodes.',
      numbers: ['1.4 GB → 38 MB', '180s → 12s build', '45s → 2s pod pull', '84 CVEs → 0 CVEs'],
      bottleneck: 'The Dockerfile started with `FROM node:22` (1.1 GB full Debian), ran `COPY . .` BEFORE `npm install` (busting cache on every 1-line edit), had no `.dockerignore` (copying `.git`!), and ran as `root`.',
      architectureFix: [
        'Added `.dockerignore` excluding `.git`, `node_modules`, and `.env` files.',
        'Reordered `COPY package*.json` + `RUN npm ci` ahead of `COPY . .` so dependency layers hit cache 98% of the time.',
        'Switched to a 2-stage build copying only `dist/` + prod deps into a non-root distroless image.',
      ],
      outcome: 'Image size dropped 97% (1.4 GB → 38 MB), CI image builds fell from 3 minutes to 12 seconds, and Kubernetes autoscaling spun up new pods 20× faster.',
    },
    flawChallenge: {
      title: 'The Secret Leaked Forever Inside an Earlier Docker Layer',
      brokenScenario: 'A Dockerfile copies an `.npmrc` private token to install private packages, then runs `rm -f .npmrc` on the next line thinking the secret is gone.',
      brokenSnippet: `COPY .npmrc ./
RUN npm ci
RUN rm -f .npmrc   # BUG: layer #1 STILL contains .npmrc forever!`,
      hint: 'Remember OverlayFS layers are immutable! Does deleting a file in layer #3 erase it from layer #1 inside the pushed image tarball?',
      whatBreaks: '`RUN rm -f .npmrc` only writes a whiteout marker in layer #3—the raw `.npmrc` token remains completely intact inside layer #1! Anyone who pulls the image can run `docker save` and extract the token in 5 seconds.',
      productionFix: `# Use BuildKit secret mounts — mounted in tmpfs during RUN only, NEVER written to any layer!
RUN --mount=type=secret,id=npmrc,target=/root/.npmrc npm ci`,
      takeaway: 'Never `COPY` build-time secrets into a Dockerfile layer (even if you `rm` them later)—use Docker BuildKit `RUN --mount=type=secret`!',
    },
    steps: [
      {title: 'Write `.dockerignore` before your Dockerfile', body: 'Keep `.git`, `.env`, and local build caches out of the build context.'},
      {title: 'Order Dockerfile lines from least-changing to most-changing', body: 'Base image → OS deps → lockfiles & install → app source code.'},
      {title: 'Use multi-stage builds + non-root runtime user', body: 'Keep compilers, shells, and devDependencies out of production containers.'},
      {title: 'Use BuildKit `--mount=type=secret` for private registries', body: 'Never pass secrets via `ARG`, `ENV`, or `COPY` + `rm`.'},
    ],
    tradeoffs: [
      {option: 'Distroless / Scratch Image', bestFor: 'Production Go/Rust/Node binaries—minimal size and near-zero OS CVEs', watchOut: 'No `bash` or `curl` inside; debug via `kubectl debug` ephemeral containers instead.'},
      {option: 'Alpine vs. Debian Slim', bestFor: 'Tiny general-purpose containers; `slim` uses standard `glibc` for Python/Node native wheels', watchOut: 'Alpine’s `musl` libc can break prebuilt Python/C++ wheels or cause subtle DNS/perf quirks.'},
      {option: 'Containers vs. MicroVMs (Firecracker)', bestFor: 'Trusted multi-service apps (containers); running untrusted user code/AI sandboxes (Firecracker MicroVMs)', watchOut: 'Containers share the host kernel, so untrusted tenant code needs hardware VM isolation.'},
    ],
    pitfalls: [
      'Running `COPY . .` before `npm ci` / `pip install`, busting Docker cache on every single commit.',
      'Deleting a secret in a later `RUN rm` layer (the secret stays inside the earlier layer permanently).',
      'Passing secrets via `docker build --build-arg`—`ARG` values are baked visibly into `docker history`!',
    ],
    quizzes: [
      {
        question: 'Why does `COPY package*.json ./` + `RUN npm ci` BEFORE `COPY . .` make Docker builds 10× faster?',
        choices: [
          'It skips installing dependencies',
          'Docker caches each layer by content hash—if lockfiles didn’t change, editing application source code reuses the cached `npm ci` layer',
          'It compresses `node_modules`',
          'It disables OverlayFS',
        ],
        answer: 1,
        why: 'Layer invalidation cascades downward: isolating stable dependency manifests above volatile app code maximizes cache hits.',
      },
      {
        question: 'If you copy a secret key in line 4 of a Dockerfile and delete it with `RUN rm key.pem` in line 6, is the key removed from the pushed image?',
        choices: [
          'Yes, `rm` permanently purges it',
          'No—Docker layers are immutable; line 6 only adds a whiteout file while line 4’s layer still holds the raw key',
          'Yes, if you use Alpine',
          'Only if you add `USER nonroot`',
        ],
        answer: 1,
        why: 'Use BuildKit `RUN --mount=type=secret` (or multi-stage isolation) so secrets never enter any layer.',
      },
      {
        question: 'What does `Exit Code 137` on a Linux container usually mean?',
        choices: [
          'Syntax error in Dockerfile',
          'The container exceeded its cgroup memory limit and was killed with `SIGKILL` (128 + 9 = 137) by the Linux OOMKiller',
          'Port 80 is already in use',
          'DNS lookup failed',
        ],
        answer: 1,
        why: 'Signal 9 (`SIGKILL`) adds `128 + 9 = 137`, the classic signature of a cgroup Out-Of-Memory kill.',
      },
    ],
  },
  {
    id: 'kubernetes-pods-services',
    step: '05',
    track: 'containers-k8s',
    trackLabel: 'Docker & Kubernetes',
    title: 'Kubernetes: Pods, Services & Reconciliation Loops',
    shortTitle: 'Kubernetes Core',
    subtitle: 'Understand Kubernetes as one big declarative state machine: etcd + API server + controllers continuously healing Pods behind stable Services and Ingress.',
    readTime: '13 min',
    paper: '#ffe7db',
    analogyTitle: 'A thermostat keeping a room at 22°C instead of manually flipping a heater switch',
    analogy: 'Imperative scripts say: "Start 3 servers." If server #2 catches fire at 3 AM, you stay at 2 servers until someone wakes up. **Kubernetes** is a thermostat: you declare desired state (`replicas: 3`), store it in `etcd`, and background **control loops** watch actual reality every second—automatically scheduling a replacement Pod and updating load balancer endpoints the moment one dies.',
    summary: 'Every Kubernetes concept clicks once you learn the **Reconciliation Loop**: `Deployment` manages `ReplicaSet`, `ReplicaSet` ensures `N` healthy `Pods`, `kube-scheduler` places Pods onto worker Nodes, and a **Service** gives ephemeral Pod IPs one stable DNS name (`orders.default.svc.cluster.local`).',
    concepts: [
      {
        name: 'Control Plane vs. Worker Nodes',
        plain: 'Control plane (`apiserver`, `etcd`, `scheduler`, `controller-manager`) decides; Worker nodes (`kubelet`, container runtime) execute.',
        detail: 'Everything talks ONLY through `kube-apiserver` (which persists cluster truth in `etcd`). Even the scheduler just watches for unscheduled Pods and writes `nodeName` back to the API!',
        badge: 'State machine',
      },
      {
        name: 'Pods Are Ephemeral (Cattle, Not Pets)',
        plain: 'A Pod is the smallest deployable unit (usually 1 app container + optional sidecar sharing localhost & volumes).',
        detail: 'Pod IPs change every restart or reschedule. Never hardcode a Pod IP—always route through a **Service** selector (`app: payments`).',
        badge: 'Dynamic IPs',
      },
      {
        name: 'Services (ClusterIP) & CoreDNS',
        plain: 'A Service maintains a live EndpointSlice of ONLY Ready Pods matching its label selector.',
        detail: '`kube-proxy` (via iptables/IPVS/eBPF) routes traffic to `http://payments:8080` across healthy Pods automatically, dropping crashing Pods within seconds.',
        badge: 'Stable VIP',
      },
      {
        name: 'Resource Requests vs. Limits',
        plain: '**Requests** reserve guaranteed space for scheduling; **Limits** cap peak usage.',
        detail: 'Set `memory.requests == memory.limits` for predictable stability (avoids surprise OOM eviction), while being careful with tight CPU limits that cause needless CFS throttling!',
        badge: 'QoS classes',
      },
    ],
    examples: [
      {
        title: 'Production Deployment + ClusterIP Service Manifest',
        language: 'YAML',
        why: 'Declares desired replica count, explicit resource requests/limits, non-root securityContext, and a stable Service selector.',
        code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: checkout-api
spec:
  replicas: 3
  selector:
    matchLabels: { app: checkout-api }
  template:
    metadata:
      labels: { app: checkout-api }
    spec:
      containers:
        - name: api
          image: ghcr.io/acme/checkout:v1.4.2 # Always pin immutable tag or @sha256!
          ports: [{ containerPort: 8080 }]
          resources:
            requests: { cpu: "250m", memory: "256Mi" }
            limits:   { memory: "256Mi" }
          securityContext:
            runAsNonRoot: true
            allowPrivilegeEscalation: false
---
apiVersion: v1
kind: Service
metadata:
  name: checkout-api
spec:
  selector: { app: checkout-api }
  ports: [{ port: 80, targetPort: 8080 }]`,
      },
      {
        title: 'The 4 Fastest `kubectl` Incident Triage Commands',
        language: 'Bash',
        why: 'Pinpoints `ImagePullBackOff`, `CrashLoopBackOff`, `OOMKilled`, or Pending scheduling issues in under 15 seconds.',
        code: `# 1. See Pod status, restarts, and assigned nodes
kubectl get pods -l app=checkout-api -o wide

# 2. Read scheduling/probe/OOM events at the bottom of describe
kubectl describe pod <pod-name>

# 3. Inspect logs from the PREVIOUS crashed container instance!
kubectl logs <pod-name> --previous --tail=100

# 4. Verify which healthy Pod IPs are actually backing the Service
kubectl get endpointslices -l kubernetes.io/service-name=checkout-api`,
      },
    ],
    caseStudy: {
      title: 'Why Tight CPU Limits Caused 900ms Tail Latency Spikes on a 20%-Loaded Cluster',
      context: 'A Node.js API ran smoothly at 30 ms average latency on VMs, but after migrating to Kubernetes with `cpu.limits: 500m`, p99 latency jumped to 900 ms even though cluster nodes were 80% idle!',
      numbers: ['cpu.limits: 500m', '100ms CFS period', '20% avg CPU', '900ms → 28ms p99'],
      bottleneck: 'Linux CFS CPU quotas meter CPU in 100 ms periods: a single 50 ms garbage-collection burst across 2 threads burned the entire 50 ms quota (`500m`) in 25 ms, freezing the Pod completely for the remaining 75 ms!',
      architectureFix: [
        'Kept accurate `requests.cpu: 500m` (guaranteeing fair share and smart scheduling) and removed hard `limits.cpu` on latency-sensitive web pods so bursts could use idle node CPU.',
        'Set `requests.memory == limits.memory` (`Guaranteed` / predictable memory ceiling) and matched Node `--max-old-space-size` below the cgroup limit.',
        'Added `PodDisruptionBudget` (`minAvailable: 2`) and topology spread constraints across 3 Availability Zones.',
      ],
      outcome: 'CPU throttling dropped to 0% and p99 latency fell immediately from 900 ms back to 28 ms.',
    },
    flawChallenge: {
      title: 'Deploying `:latest` Without Resource Requests or PodDisruptionBudget',
      brokenScenario: 'A production Deployment uses `image: myrepo/api:latest` with no `resources.requests` and all 3 replicas land on the same worker node.',
      brokenSnippet: `spec:
  replicas: 3
  template:
    spec:
      containers:
        - name: api
          image: myrepo/api:latest  # BUG 1: mutable tag!
          # BUG 2: no resources.requests -> BestEffort QoS (first evicted!)
          # BUG 3: no topologySpreadConstraints -> all 3 pods on 1 node!`,
      hint: 'What happens during a node upgrade or rollback when `:latest` has changed and all 3 `BestEffort` pods live on the same EC2 node?',
      whatBreaks: '(1) Rolling back or autoscaling pulls a DIFFERENT image under `:latest`, causing mixed versions; (2) `BestEffort` pods are the FIRST killed when node memory gets tight; (3) one node reboot takes all 3 replicas offline simultaneously!',
      productionFix: `spec:
  replicas: 3
  template:
    spec:
      topologySpreadConstraints:
        - maxSkew: 1
          topologyKey: topology.kubernetes.io/zone
          whenUnsatisfiable: ScheduleAnyway
          labelSelector: { matchLabels: { app: api } }
      containers:
        - name: api
          image: myrepo/api:sha-9f2a41c # Immutable digest/SHA tag!
          resources:
            requests: { cpu: "250m", memory: "256Mi" }
            limits:   { memory: "256Mi" }`,
      takeaway: 'Always deploy immutable image tags (`:sha-...` or `@sha256:...`), set explicit resource requests, and spread replicas across zones.',
    },
    steps: [
      {title: 'Never create standalone Pods in production', body: 'Always wrap workloads in a `Deployment` (stateless), `StatefulSet` (stateful), or `Job`/`CronJob`.'},
      {title: 'Pin immutable image digests or git SHA tags', body: 'Guarantees every replica and rollback runs the exact same bytes.'},
      {title: 'Spread replicas across Availability Zones + add a PodDisruptionBudget', body: 'Survives node drains, upgrades, and single-AZ failures with zero downtime.'},
      {title: 'Use `kubectl logs --previous` on CrashLoopBackOff', body: 'Shows the exact exception that killed the container right before restart.'},
    ],
    tradeoffs: [
      {option: 'Managed Kubernetes (EKS / GKE / AKS)', bestFor: 'Multi-service orgs needing unified networking, autoscaling, jobs, and portability', watchOut: 'Operational complexity (upgrades, IAM, ingress, RBAC)—overkill for a 1-service startup!'},
      {option: 'Managed Containers (Cloud Run / Fly.io / ECS)', bestFor: 'Small-to-mid teams wanting container benefits with zero cluster maintenance', watchOut: 'Less ecosystem extensibility than raw Kubernetes CRDs/Operators.'},
      {option: 'Deployment vs. StatefulSet', bestFor: 'Deployment for stateless APIs; StatefulSet for ordered persistent disks (Kafka, DBs)', watchOut: 'Running production databases inside K8s requires mature backup/operator discipline.'},
    ],
    pitfalls: [
      'Using `:latest` image tags in production manifests.',
      'Setting tiny `cpu.limits` on Node/JVM/Go apps and getting hit by invisible CFS CPU throttling.',
      'Omitting `topologySpreadConstraints`, letting all replicas land on one worker node.',
    ],
    quizzes: [
      {
        question: 'In Kubernetes, what is the core job of a **Service** (`ClusterIP`)?',
        choices: [
          'Building Docker images',
          'Providing a stable DNS name and virtual IP that load-balances traffic strictly to currently Ready Pods matching a label selector',
          'Storing database backups',
          'Replacing HTTPS',
        ],
        answer: 1,
        why: 'Because Pod IPs change on every reschedule or scale event, Services decouple callers from ephemeral Pod lifecycles.',
      },
      {
        question: 'Why do Kubernetes clusters store desired state in `etcd` and run continuous **reconciliation loops**?',
        choices: [
          'To make YAML files longer',
          'So controllers automatically detect drift (crashed pods, dead nodes) and heal actual state back toward desired state without human intervention',
          'To avoid using TCP',
          'To compress container logs',
        ],
        answer: 1,
        why: 'Declarative desired-state reconciliation makes self-healing automatic.',
      },
      {
        question: 'Which command shows why a container in `CrashLoopBackOff` died just before Kubernetes restarted it?',
        choices: [
          'kubectl get nodes',
          'kubectl logs <pod-name> --previous',
          'kubectl delete pod <pod-name>',
          'docker ps',
        ],
        answer: 1,
        why: '`--previous` fetches the terminated container’s stdout/stderr right before it crashed.',
      },
    ],
  },
  {
    id: 'deploys-probes-autoscaling',
    step: '06',
    track: 'containers-k8s',
    trackLabel: 'Docker & Kubernetes',
    title: 'Zero-Downtime Deploys, Probes & HPA Autoscaling',
    shortTitle: 'Probes & Rolling Deploys',
    subtitle: 'Distinguish Readiness, Liveness, and Startup probes, prevent 502 errors during rolling deploys with preStop + SIGTERM draining, and scale cleanly with HPA.',
    readTime: '12 min',
    paper: '#e3f4ff',
    analogyTitle: 'Locking the shop door before turning off the lights (graceful shutdown)',
    analogy: 'If a restaurant flips off the lights the exact millisecond closing time hits, customers mid-bite get thrown out in the dark (`502 Bad Gateway`). **Graceful shutdown** locks the front door first (fail Readiness probe + `preStop` wait so the load balancer stops sending new diners), finishes serving tables already seated (drain in-flight requests on `SIGTERM`), and THEN turns off the lights cleanly.',
    summary: 'Zero-downtime deploys require three synchronized pieces: (1) a **Readiness probe** so new Pods receive traffic only after warming up, (2) a **`preStop` sleep (~5–10s) + `SIGTERM` drain** because Kubernetes removes Service endpoints *asynchronously* while sending `SIGTERM`, and (3) a safe **Liveness probe** that NEVER checks downstream databases!',
    concepts: [
      {
        name: 'Readiness vs. Liveness vs. Startup Probes',
        plain: '**Readiness** controls traffic routing; **Liveness** restarts wedged containers; **Startup** protects slow-booting apps.',
        detail: 'CRITICAL RULE: NEVER check Postgres/Redis inside a **Liveness** probe! If Postgres blips for 10 seconds, a DB-checking liveness probe will restart EVERY healthy app Pod in a deadly restart storm!',
        badge: 'Don’t check DB in live',
      },
      {
        name: 'The Async Endpoint-Removal Race (`preStop`)',
        plain: 'When Kubernetes terminates a Pod, `kube-proxy` updates iptables AND `kubelet` sends `SIGTERM` in parallel!',
        detail: 'If your app closes its listening port in 1 ms on `SIGTERM`, packets still arriving from load balancers for the next 2–5 seconds fail with `502 Bad Gateway`. A `preStop: sleep 5` hook bridges that race cleanly!',
        badge: 'Zero 502s',
      },
      {
        name: 'Rolling Update Strategy (`maxSurge` / `maxUnavailable`)',
        plain: 'With `maxUnavailable: 0` and `maxSurge: 25%`, Kubernetes brings up new Ready `v2` Pods BEFORE terminating a single `v1` Pod.',
        detail: 'If `v2` crashes or fails its Readiness probe, the rollout pauses automatically while 100% of `v1` Pods keep serving customers!',
        badge: 'maxUnavailable: 0',
      },
      {
        name: 'HPA & KEDA Autoscaling',
        plain: 'Horizontal Pod Autoscaler scales replicas using CPU, memory, or custom metrics (HTTP RPS, queue depth).',
        detail: 'Always configure `stabilizationWindowSeconds` on scale-down (~300s) so traffic ripples don’t cause Pod thrashing.',
        badge: 'Scale smoothly',
      },
    ],
    examples: [
      {
        title: 'Zero-Downtime Probes, RollingUpdate & `preStop` Hook',
        language: 'YAML',
        why: 'Eliminates deploy-time 502s and separates shallow `/livez` (process alive) from `/readyz` (ready for traffic).',
        code: `strategy:
  type: RollingUpdate
  rollingUpdate:
    maxSurge: 1
    maxUnavailable: 0 # Never drop capacity below desired replicas!
template:
  spec:
    terminationGracePeriodSeconds: 35
    containers:
      - name: api
        livenessProbe:
          httpGet: { path: /livez, port: 8080 } # Shallow check ONLY (never DB!)
          periodSeconds: 10
        readinessProbe:
          httpGet: { path: /readyz, port: 8080 }
          periodSeconds: 5
        lifecycle:
          preStop:
            exec: { command: ["/bin/sh", "-c", "sleep 5"] } # Wait for LB/kube-proxy drain`,
      },
      {
        title: 'Graceful `SIGTERM` Server Drain (Node.js / TypeScript)',
        language: 'TypeScript',
        why: 'Stops accepting new sockets, finishes in-flight HTTP requests, and closes DB pools cleanly before exiting.',
        code: `let shuttingDown = false
app.get('/readyz', (_req, res) => res.status(shuttingDown ? 503 : 200).send(shuttingDown ? 'draining' : 'ok'))
app.get('/livez', (_req, res) => res.status(200).send('alive'))

process.on('SIGTERM', () => {
  shuttingDown = true
  // Stop new connections, wait for in-flight requests to finish
  server.close(async () => {
    await dbPool.end()
    process.exit(0)
  })
  setTimeout(() => process.exit(1), 25_000).unref()
})`,
      },
    ],
    caseStudy: {
      title: 'Eliminating 140 `502 Bad Gateway` Errors on Every Production Deploy',
      context: 'Every time a team deployed their API 15 times a day, synthetic monitors fired brief 502 alerts for 4–8 seconds.',
      numbers: ['15 deploys/day', '140 502s/deploy', 'preStop 5s + SIGTERM', '0 502s across 400 deploys'],
      bottleneck: 'The Node process exited immediately on `SIGTERM` (in 3 ms) while AWS ALB and `kube-proxy` took ~3 seconds to finish deregistering the Pod IP—causing hundreds of in-flight and newly routed requests to hit a closed port.',
      architectureFix: [
        'Added `preStop: sleep 5` plus a `SIGTERM` handler calling `server.close()` to drain all in-flight HTTP requests cleanly.',
        'Switched RollingUpdate to `maxUnavailable: 0` with a `/readyz` probe checking app warmup.',
        'Removed the Postgres `SELECT 1` from `/livez` so transient DB failovers stopped triggering cluster-wide Pod restarts.',
      ],
      outcome: 'Zero deploy-induced 502 errors across the next 400 consecutive production releases.',
    },
    flawChallenge: {
      title: 'The Liveness Probe That Turned a 5-Second DB Failover Into a 20-Minute Outage',
      brokenScenario: 'To be "thorough," an engineer uses the exact same `/health` endpoint (which runs `SELECT 1` on Postgres) for BOTH `readinessProbe` and `livenessProbe`.',
      brokenSnippet: `app.get('/health', async (_req, res) => {
  await db.query('SELECT 1') // BUG when used as livenessProbe!
  res.send('ok')
})`,
      hint: 'What does Kubernetes do when a **Liveness** probe fails 3 times during a brief 15-second Postgres primary failover?',
      whatBreaks: 'Kubernetes kills and restarts ALL 40 healthy API Pods simultaneously! When Postgres recovers 5 seconds later, 40 cold-booting Pods slam it with connection-pool storms and migrations—turning a 5-second blip into a 20-minute cascading outage!',
      productionFix: `// /livez = process event loop alive (NO external DB/API dependencies!)
app.get('/livez', (_req, res) => res.status(200).send('ok'))
// /readyz = can this pod serve traffic right now?
app.get('/readyz', (_req, res) => res.status(shuttingDown ? 503 : 200).send('ok'))`,
      takeaway: 'Keep **Liveness** probes strictly local (process not deadlocked)—never couple Liveness restarts to external databases or downstream APIs.',
    },
    steps: [
      {title: 'Split `/livez` and `/readyz` endpoints', body: '`/livez` checks only local process health; `/readyz` flips to 503 during startup warmup and shutdown draining.'},
      {title: 'Add a `preStop` sleep (5–10s) and handle `SIGTERM`', body: 'Gives load balancers and `kube-proxy` time to stop routing new connections before the socket closes.'},
      {title: 'Use `maxUnavailable: 0` for web APIs', body: 'Ensures full capacity stays online throughout every rolling update.'},
      {title: 'Verify zero-downtime deploys under synthetic load', body: 'Run `hey` or `k6` at 50 RPS across a real staging deploy and assert literally `0` non-200 responses.'},
    ],
    tradeoffs: [
      {option: 'Rolling Update (`maxUnavailable: 0`)', bestFor: 'Standard backwards-compatible stateless API deploys with zero extra infra cost', watchOut: 'Both `v1` and `v2` run side-by-side briefly—DB schema migrations must be expand-and-contract!'},
      {option: 'Blue/Green or Canary (Argo Rollouts)', bestFor: 'High-risk payment/checkout services needing instant traffic shift or 5% canary metrics', watchOut: 'Temporarily doubles compute during switchover and requires L7 traffic-splitting controller.'},
      {option: 'CPU HPA vs. Queue/RPS Scaling (KEDA)', bestFor: 'CPU HPA for compute-bound APIs; KEDA for async queue workers and event-driven spikes', watchOut: 'Scaling purely on CPU lags behind sudden I/O-bound traffic floods.'},
    ],
    pitfalls: [
      'Checking external databases or third-party APIs inside a `livenessProbe`.',
      'Ignoring `SIGTERM` (forcing Kubernetes to wait 30s and then brutally `SIGKILL` in-flight requests).',
      'Running breaking DB migrations (`DROP COLUMN`) before `v1` pods finish terminating during a rolling update.',
    ],
    quizzes: [
      {
        question: 'Why should a Kubernetes **Liveness Probe** NEVER check whether PostgreSQL or Redis is reachable?',
        choices: [
          'Liveness probes cannot use HTTP',
          'A brief DB blip would fail Liveness across every Pod, causing Kubernetes to kill and restart the entire healthy fleet simultaneously',
          'Postgres ignores `SELECT 1`',
          'Liveness probes run only once at startup',
        ],
        answer: 1,
        why: 'Restarting a healthy app container does NOT fix a remote database—it only adds a thundering-herd restart storm on top of the DB blip.',
      },
      {
        question: 'Why does adding a `preStop: sleep 5` hook eliminate `502 Bad Gateway` errors during Kubernetes rolling deploys?',
        choices: [
          'It speeds up container compilation',
          'Because Service endpoint removal (`kube-proxy`/ALB) happens asynchronously in parallel with `SIGTERM`; waiting ~5s lets load balancers stop routing new traffic before the app closes its port',
          'It increases CPU limits',
          'It disables TLS',
        ],
        answer: 1,
        why: 'Bridging the async endpoint propagation delay ensures zero packets arrive at an already-closed socket.',
      },
      {
        question: 'What happens if a new `v2` Pod crashes on startup during a RollingUpdate with `maxUnavailable: 0`?',
        choices: [
          'Kubernetes deletes all `v1` Pods anyway',
          'The new `v2` Pod never passes Readiness, so Kubernetes halts the rollout while 100% of `v1` Pods stay up serving traffic',
          'The Service redirects to localhost',
          'Kubernetes disables Readiness probes',
        ],
        answer: 1,
        why: '`maxUnavailable: 0` protects live capacity until replacement Pods prove themselves Ready.',
      },
    ],
  },
]
