import {useState} from 'react'
import {Activity, Box, Cloud, Network, RotateCcw, SkipForward} from 'lucide-react'
import {RichText} from '../architecture/RichText'

/* ── 1. TCP 3-Way Handshake & Packet Loss Simulator ────────────────────────── */
function TcpHandshakeSim() {
  const [step, setStep] = useState(0)
  const [loss, setLoss] = useState(false)
  const steps = [
    {label: '1. SYN (seq=100)', dir: 'Client → Server', rtt: '0.5 RTT', note: 'Client proposes initial sequence number `seq=100` and TCP window options.'},
    {label: '2. SYN-ACK (seq=500, ack=101)', dir: 'Server → Client', rtt: '1.0 RTT', note: 'Server acknowledges `101` and sends its own sequence number `seq=500`.'},
    {label: '3. ACK (ack=501) + First Data', dir: 'Client → Server', rtt: '1.0 RTT', note: 'Handshake done! First application bytes ride immediately on the final `ACK`.'},
    {label: '4. Data Stream (Pkts #1–#4)', dir: 'Both Ways', rtt: loss ? '2.5 RTT (Stalled!)' : '1.5 RTT', note: loss ? 'Packet `#2` dropped! Even though `#3` and `#4` arrived cleanly, TCP Head-of-Line blocking stalls delivery until `#2` is retransmitted!' : 'All 4 packets arrive in order; receiver ACKs `seq+len` and congestion window `cwnd` grows smoothly.'},
  ]
  const cur = steps[step]

  return <div className="arch-sim">
    <div className="arch-sim-head">
      <strong>TCP 3-Way Handshake &amp; Head-of-Line Simulator</strong>
      <span>Step through TCP connection setup, then toggle packet loss to see why one lost segment stalls the stream.</span>
    </div>
    <div className="arch-sim-controls">
      <button onClick={() => setStep(s => (s + 1) % steps.length)}><SkipForward size={14}/> Next Flight ({step + 1}/4)</button>
      <button aria-pressed={loss} onClick={() => { setLoss(v => !v); setStep(3) }}>Packet #2 Loss: {loss ? 'ON' : 'OFF'}</button>
      <button onClick={() => { setStep(0); setLoss(false) }}><RotateCcw size={14}/> Reset</button>
    </div>
    <div className="arch-sim-metrics">
      <div><span>Active Flight</span><strong>{cur.label}</strong></div>
      <div><span>Direction</span><strong>{cur.dir}</strong></div>
      <div><span>Elapsed RTT</span><strong>{cur.rtt}</strong></div>
    </div>
    <p className="arch-sim-note"><RichText text={cur.note}/></p>
  </div>
}

/* ── 2. DNS Recursive Resolution & Cache Simulator ─────────────────────────── */
function DnsResolverSim() {
  const [warm, setWarm] = useState(false)
  const [hop, setHop] = useState(0)
  const coldHops = [
    {server: '1. Recursive Resolver (1.1.1.1)', answer: 'Cache MISS → asking Root (.)', ms: '4 ms'},
    {server: '2. Root Nameserver (.)', answer: 'Referral → .dev TLD servers', ms: '26 ms'},
    {server: '3. TLD Nameserver (.dev)', answer: 'Referral → ns1.codesketch.dev', ms: '54 ms'},
    {server: '4. Authoritative NS (codesketch.dev)', answer: 'A = 76.76.21.21 (TTL 300s)', ms: '82 ms (Cached 300s!)'},
  ]

  return <div className="arch-sim">
    <div className="arch-sim-head">
      <strong>Recursive DNS Resolution &amp; TTL Cache Stepper</strong>
      <span>Compare a cold 4-hop hierarchy walk against a warm resolver cache hit.</span>
    </div>
    <div className="arch-sim-controls">
      <button aria-pressed={!warm} onClick={() => { setWarm(false); setHop(0) }}>Cold Cache Walk</button>
      <button aria-pressed={warm} onClick={() => setWarm(true)}>Warm Cache Hit</button>
      {!warm && <button onClick={() => setHop(h => (h + 1) % coldHops.length)}><SkipForward size={14}/> Next Hop ({hop + 1}/4)</button>}
    </div>
    <div className="arch-sim-metrics">
      <div><span>Queried Server</span><strong>{warm ? 'Local / 1.1.1.1 Cache' : coldHops[hop].server}</strong></div>
      <div><span>Response</span><strong>{warm ? 'A = 76.76.21.21 (TTL 248s left)' : coldHops[hop].answer}</strong></div>
      <div><span>Cumulative Latency</span><strong>{warm ? '3 ms' : coldHops[hop].ms}</strong></div>
    </div>
    <p className="arch-sim-note"><RichText text={
      warm
        ? 'Warm hit! Because the answer is cached for `TTL = 300s`, the next 100,000 visitors resolve `codesketch.dev` in ~3 ms—remember to lower TTL BEFORE migrating servers!'
        : 'Cold recursive walk traverses Root → TLD → Authoritative once, then caches the `A` record for its declared `TTL` seconds.'
    }/></p>
  </div>
}

/* ── 3. HTTP/1.1 vs HTTP/2 vs HTTP/3 (QUIC) Simulator ─────────────────────── */
function HttpProtocolSim() {
  const [cond, setCond] = useState<'clean' | 'loss' | 'handoff'>('loss')
  const rows = {
    clean: {
      h1: '6 TCP sockets · ~210 ms',
      h2: '1 TCP socket (multiplexed) · ~95 ms',
      h3: '1 QUIC/UDP (1-RTT) · ~75 ms',
      note: 'On clean fiber, both `HTTP/2` and `HTTP/3` crush `HTTP/1.1` by multiplexing all streams over one connection.',
    },
    loss: {
      h1: 'Only 1 of 6 lanes stalls · ~340 ms',
      h2: 'ALL streams stall on 1 lost TCP pkt! · ~480 ms',
      h3: 'Only lost stream stalls; JSON finishes! · ~140 ms',
      note: 'At 2% mobile packet loss, `HTTP/2` suffers TCP Head-of-Line blocking across every stream, while `HTTP/3 (QUIC)` keeps unrelated streams flowing!',
    },
    handoff: {
      h1: 'All 6 TCP sockets drop & re-handshake',
      h2: 'Shared TCP socket drops & re-handshakes',
      h3: 'Connection ID migrates seamlessly (0 drops!)',
      note: 'Switching from home Wi-Fi to 5G changes your client IP—TCP breaks, whereas QUIC identifies the session by `Connection ID` and keeps streaming!',
    },
  }[cond]

  return <div className="arch-sim">
    <div className="arch-sim-head">
      <strong>HTTP/1.1 vs. HTTP/2 vs. HTTP/3 (QUIC) Network Simulator</strong>
      <span>Switch network conditions to see when QUIC’s independent UDP streams and Connection ID win.</span>
    </div>
    <div className="arch-sim-controls">
      <button aria-pressed={cond === 'clean'} onClick={() => setCond('clean')}>Clean Fiber (0% Loss)</button>
      <button aria-pressed={cond === 'loss'} onClick={() => setCond('loss')}>2% Mobile Packet Loss</button>
      <button aria-pressed={cond === 'handoff'} onClick={() => setCond('handoff')}>Switch Wi-Fi → 5G</button>
    </div>
    <div className="arch-sim-metrics">
      <div><span>HTTP/1.1</span><strong>{rows.h1}</strong></div>
      <div><span>HTTP/2 (TCP)</span><strong>{rows.h2}</strong></div>
      <div><span>HTTP/3 (QUIC)</span><strong>{rows.h3}</strong></div>
    </div>
    <p className="arch-sim-note"><RichText text={rows.note}/></p>
  </div>
}

/* ── 4. Dockerfile Layer Cache & Multi-Stage Simulator ─────────────────────── */
function DockerLayerSim() {
  const [good, setGood] = useState(true)

  return <div className="arch-sim">
    <div className="arch-sim-head">
      <strong>Dockerfile Layer Cache &amp; Image Size Simulator</strong>
      <span>Compare rebuilding after a 1-line edit to <code>src/server.ts</code> with bad vs. multi-stage layer order.</span>
    </div>
    <div className="arch-sim-controls">
      <button aria-pressed={!good} onClick={() => setGood(false)}>Bad Order (COPY . . first)</button>
      <button aria-pressed={good} onClick={() => setGood(true)}>Smart Multi-Stage + Non-Root</button>
    </div>
    <pre className="study-code"><code>{good
      ? `1. FROM node:22-slim          [CACHED ✓]
2. COPY package*.json ./      [CACHED ✓]
3. RUN npm ci                 [CACHED ✓ — skipped 80s install!]
4. COPY . . && npm run build  [REBUILT: 4s]
5. FROM distroless:nonroot    [FINAL IMAGE: 38 MB · 0 root · 0 bash]`
      : `1. FROM node:22               [CACHED ✓]
2. COPY . .                   [BUSTED ✗ — src/server.ts changed!]
3. RUN npm install            [REBUILT ✗ — re-downloads 400 pkgs: 84s!]
4. RUN npm run build          [REBUILT ✗ — 8s]
   [FINAL IMAGE: 1,180 MB · runs as ROOT · ships gcc/curl/bash]`}</code></pre>
    <div className="arch-sim-metrics">
      <div><span>1-Line Code Edit Rebuild</span><strong>{good ? '4 seconds' : '92 seconds (23× slower)'}</strong></div>
      <div><span>Pushed Image Size</span><strong>{good ? '38 MB' : '1.18 GB'}</strong></div>
      <div><span>Container User</span><strong>{good ? 'nonroot (Hardened)' : 'root (Risky)'}</strong></div>
    </div>
  </div>
}

/* ── 5. Kubernetes Reconciliation Loop Simulator ───────────────────────────── */
function K8sReconcileSim() {
  const [desired, setDesired] = useState(3)
  const [pods, setPods] = useState<{id: string, state: 'Ready' | 'Terminating' | 'Creating'}[]>([
    {id: 'api-7f9a', state: 'Ready'},
    {id: 'api-3c2d', state: 'Ready'},
    {id: 'api-8b1e', state: 'Ready'},
  ])
  const [note, setNote] = useState('Desired = 3, Ready = 3. Service EndpointSlice routes traffic evenly across all 3 Ready Pods.')

  const killOne = () => {
    const next = pods.map((p, i) => i === 1 ? {...p, state: 'Terminating' as const} : p)
    const replacement = `api-${Math.random().toString(16).slice(2, 6)}`
    setPods([...next.filter(p => p.state !== 'Terminating'), {id: replacement, state: 'Ready'}])
    setNote(`Pod #2 crashed! ReplicaSet controller saw Actual (${pods.length - 1}) < Desired (${desired}), immediately dropped the dead IP from Service endpoints, and scheduled replacement \`${replacement}\`.`)
  }

  const scaleTo = (n: number) => {
    setDesired(n)
    const next = Array.from({length: n}, (_, i) => pods[i] ?? {id: `api-${(i + 1) * 19}f`, state: 'Ready' as const})
    setPods(next)
    setNote(`Updated Deployment \`replicas: ${n}\` in \`etcd\`. Controller reconciled actual Ready Pods to ${n} and updated Service EndpointSlice.`)
  }

  return <div className="arch-sim">
    <div className="arch-sim-head">
      <strong>Kubernetes Desired-vs-Actual Reconciliation Loop</strong>
      <span>Kill a Pod or change <code>replicas</code> to watch the controller self-heal automatically.</span>
    </div>
    <div className="arch-sim-controls">
      <button onClick={killOne}>Kill Pod #2</button>
      <button aria-pressed={desired === 3} onClick={() => scaleTo(3)}>Scale: 3 Pods</button>
      <button aria-pressed={desired === 5} onClick={() => scaleTo(5)}>Scale: 5 Pods</button>
    </div>
    <div className="dsa-cells">
      {pods.map(p => (
        <div key={p.id} className="dsa-cell done">
          <small>Pod</small>
          <strong>{p.id}</strong>
          <span className="dsa-ptr">{p.state}</span>
        </div>
      ))}
    </div>
    <div className="arch-sim-metrics">
      <div><span>etcd Desired Replicas</span><strong>{desired}</strong></div>
      <div><span>Service Ready Endpoints</span><strong>{pods.length} / {desired}</strong></div>
    </div>
    <p className="arch-sim-note"><RichText text={note}/></p>
  </div>
}

/* ── 6. Zero-Downtime Rolling Deploy Simulator ─────────────────────────────── */
function RollingDeploySim() {
  const [safe, setSafe] = useState(true)
  const [phase, setPhase] = useState(0)
  const phases = safe
    ? [
        {title: '1. Start v2 Pod (maxSurge: 1)', pods: '3× v1 Ready + 1× v2 Starting', errs: '0', note: '`v2` boots without receiving traffic until `/readyz` returns `200 OK`.'},
        {title: '2. v2 Ready → Mark 1× v1 Draining', pods: '2× v1 + 1× v2 Ready · 1× v1 preStop(5s)', errs: '0', note: 'Service removes the draining `v1` IP; `preStop: sleep 5` lets load balancers finish updating while `SIGTERM` drains in-flight requests.'},
        {title: '3. Rollout Complete (100% v2)', pods: '3× v2 Ready', errs: '0', note: 'Zero-downtime deploy finished! Not a single customer saw a `502 Bad Gateway`.'},
      ]
    : [
        {title: '1. Kill v1 Immediately (No preStop)', pods: '2× v1 + 1× v2 Cold Booting', errs: '85 × 502', note: 'App exited in 3 ms on `SIGTERM` while `kube-proxy`/ALB was still routing traffic to that Pod IP → instant `502 Bad Gateway` wave!'},
        {title: '2. Send Traffic Before v2 Warmed Up', pods: '1× v1 + 2× v2 (No Readiness Probe)', errs: '140 × 502', note: 'Without a `/readyz` probe, Kubernetes sent live user traffic before `v2` even opened port 8080!'},
        {title: '3. Rollout Done (With Alert Storm)', pods: '3× v2 Running', errs: '225 total 502s', note: 'Adding `readinessProbe`, `maxUnavailable: 0`, `preStop: sleep 5`, and `SIGTERM` drain drops this to literally `0`.'},
      ]
  const cur = phases[phase]

  return <div className="arch-sim">
    <div className="arch-sim-head">
      <strong>Zero-Downtime Rolling Deploy Stepper (v1 → v2)</strong>
      <span>Compare a naive deploy against <code>readinessProbe</code> + <code>preStop</code> + <code>maxUnavailable: 0</code>.</span>
    </div>
    <div className="arch-sim-controls">
      <button aria-pressed={safe} onClick={() => { setSafe(true); setPhase(0) }}>Hardened (Probes + preStop)</button>
      <button aria-pressed={!safe} onClick={() => { setSafe(false); setPhase(0) }}>Naive (No Drain / Probes)</button>
      <button onClick={() => setPhase(p => (p + 1) % phases.length)}><SkipForward size={14}/> Next Phase ({phase + 1}/3)</button>
    </div>
    <div className="arch-sim-metrics">
      <div><span>Deploy Phase</span><strong>{cur.title}</strong></div>
      <div><span>Active Pods</span><strong>{cur.pods}</strong></div>
      <div><span>502 Errors</span><strong>{cur.errs}</strong></div>
    </div>
    <p className="arch-sim-note"><RichText text={cur.note}/></p>
  </div>
}

/* ── 7. Terraform Drift & Plan Simulator ───────────────────────────────────── */
function TerraformDriftSim() {
  const [drifted, setDrifted] = useState(true)

  return <div className="arch-sim">
    <div className="arch-sim-head">
      <strong>Terraform Drift Detection &amp; Plan Simulator</strong>
      <span>Someone manually opened SSH port 22 (<code>0.0.0.0/0</code>) in the AWS Console (“ClickOps”). Run <code>apply</code> to reconcile!</span>
    </div>
    <div className="arch-sim-controls">
      <button aria-pressed={drifted} onClick={() => setDrifted(true)}>Simulate Console ClickOps Drift</button>
      <button aria-pressed={!drifted} onClick={() => setDrifted(false)}>Run terraform apply (Reconcile)</button>
    </div>
    <pre className="study-code"><code>{drifted
      ? `$ terraform plan
  # aws_security_group.api_sg has been changed outside Terraform!
  ~ resource "aws_security_group" "api_sg" {
      - ingress { port = 22, cidr_blocks = ["0.0.0.0/0"] } # DRIFT: unauthorized ClickOps!
        ingress { port = 443, cidr_blocks = ["0.0.0.0/0"] }
    }
Plan: 0 to add, 1 to change, 0 to destroy.`
      : `$ terraform plan
No changes. Your infrastructure matches the Git configuration.
Plan: 0 to add, 0 to change, 0 to destroy.`}</code></pre>
    <p className="arch-sim-note"><RichText text={
      drifted
        ? 'Daily scheduled `terraform plan` drift checks catch unauthorized console changes before attackers find the open SSH port!'
        : 'Reconciled! Live cloud firewall rules once again match the peer-reviewed Git blueprint 100%.'
    }/></p>
  </div>
}

/* ── 8. Compute Runtime & Cost Advisor ─────────────────────────────────────── */
function ComputeAdvisorSim() {
  const [workload, setWorkload] = useState<'edge' | 'spiky' | 'steady' | 'gpu'>('edge')
  const map = {
    edge: {
      best: 'Edge Workers (V8 Isolates)',
      cold: '< 5 ms globally',
      why: 'Auth checks, redirects, A/B routing, and cached reads execute in 300+ cities right next to users with CPU-time billing.',
    },
    spiky: {
      best: 'Serverless Functions (Lambda / Cloud Run)',
      cold: '100–400 ms (scale-to-zero)',
      why: 'Webhooks, PDF generation, and nightly cron jobs cost `$0` while idle and burst to 500 concurrent workers automatically (use PgBouncer if touching Postgres!).',
    },
    steady: {
      best: 'Managed Containers (ECS / Cloud Run / K8s)',
      cold: '0 ms (always warm)',
      why: 'Steady 24/7 high-RPS APIs and WebSockets run 3–5× cheaper on warm containers than per-request Lambda billing, co-located next to your primary DB.',
    },
    gpu: {
      best: 'Dedicated VMs / Batch GPU Workers',
      cold: 'Reserved / Autoscaled pool',
      why: 'Long-running video transcoding, ML training, and stateful databases need attached NVMe, full GPU access, and zero 15-minute execution caps.',
    },
  }[workload]

  return <div className="arch-sim">
    <div className="arch-sim-head">
      <strong>Cloud Compute Runtime Advisor</strong>
      <span>Pick a workload shape to match it to the best runtime by latency, cold start, and cost.</span>
    </div>
    <div className="arch-sim-controls">
      <button aria-pressed={workload === 'edge'} onClick={() => setWorkload('edge')}>Global Edge Auth / Cache</button>
      <button aria-pressed={workload === 'spiky'} onClick={() => setWorkload('spiky')}>Spiky Webhooks / Cron</button>
      <button aria-pressed={workload === 'steady'} onClick={() => setWorkload('steady')}>Steady 2K RPS API</button>
      <button aria-pressed={workload === 'gpu'} onClick={() => setWorkload('gpu')}>Long Video / GPU Jobs</button>
    </div>
    <div className="arch-sim-metrics">
      <div><span>Best Runtime</span><strong>{map.best}</strong></div>
      <div><span>Cold Start Profile</span><strong>{map.cold}</strong></div>
    </div>
    <p className="arch-sim-note"><RichText text={map.why}/></p>
  </div>
}

/* ── 9. SLO & Error Budget Calculator ──────────────────────────────────────── */
function SloBudgetSim() {
  const targets = [
    {label: '99.0%', budgetMin: 432},
    {label: '99.9%', budgetMin: 43.2},
    {label: '99.95%', budgetMin: 21.6},
    {label: '99.99%', budgetMin: 4.32},
  ]
  const [tIdx, setTIdx] = useState(1)
  const [outageMin, setOutageMin] = useState(15)

  const cur = targets[tIdx]
  const remaining = Math.max(0, Number((cur.budgetMin - outageMin).toFixed(1)))
  const burnedPct = Math.min(100, Math.round((outageMin / cur.budgetMin) * 100))
  const exhausted = outageMin >= cur.budgetMin

  return <div className="arch-sim">
    <div className="arch-sim-head">
      <strong>30-Day SLO &amp; Error Budget Calculator</strong>
      <span>Compare reliability targets against a simulated incident duration to see your error-budget burn.</span>
    </div>
    <div className="arch-sim-controls">
      {targets.map((t, i) => (
        <button key={t.label} aria-pressed={tIdx === i} onClick={() => setTIdx(i)}>SLO {t.label}</button>
      ))}
      <button aria-pressed={outageMin === 10} onClick={() => setOutageMin(10)}>Incident: 10m</button>
      <button aria-pressed={outageMin === 15} onClick={() => setOutageMin(15)}>Incident: 15m</button>
      <button aria-pressed={outageMin === 45} onClick={() => setOutageMin(45)}>Incident: 45m</button>
    </div>
    <div className="arch-sim-metrics">
      <div><span>30-Day Allowed Budget</span><strong>{cur.budgetMin} min</strong></div>
      <div><span>Budget Burned</span><strong>{burnedPct}% ({outageMin}m)</strong></div>
      <div><span>Policy Action</span><strong>{exhausted ? 'BUDGET EXHAUSTED → Freeze Features!' : `${remaining}m left → Ship Safely`}</strong></div>
    </div>
    <p className="arch-sim-note"><RichText text={
      exhausted
        ? `A ${outageMin}-minute outage blew past the entire ${cur.label} monthly error budget (${cur.budgetMin}m). Pause risky feature launches and prioritize reliability fixes!`
        : `Under a ${cur.label} SLO (${cur.budgetMin}m/month), a ${outageMin}-minute incident leaves ${remaining} minutes of error budget—alert on fast burn rates, not single-pod CPU blips.`
    }/></p>
  </div>
}

export function CloudLab({id}: {id: string}) {
  switch (id) {
    case 'tcp-ip-packets-congestion': return <TcpHandshakeSim/>
    case 'dns-bgp-anycast': return <DnsResolverSim/>
    case 'http2-http3-quic': return <HttpProtocolSim/>
    case 'linux-containers-docker': return <DockerLayerSim/>
    case 'kubernetes-pods-services': return <K8sReconcileSim/>
    case 'deploys-probes-autoscaling': return <RollingDeploySim/>
    case 'terraform-iac-state': return <TerraformDriftSim/>
    case 'serverless-edge-compute': return <ComputeAdvisorSim/>
    case 'observability-otel-slos': return <SloBudgetSim/>
    default: return <TcpHandshakeSim/>
  }
}

export function CloudSummaryBanner() {
  return <div className="arch-compare-cards">
    <div className="arch-mini-card">
      <Network size={20}/>
      <strong>Packets to HTTP/3</strong>
      <p>Master TCP congestion control, DNS Anycast, and why QUIC beats mobile packet loss.</p>
    </div>
    <div className="arch-mini-card">
      <Box size={20}/>
      <strong>Docker &amp; Kubernetes</strong>
      <p>Multi-stage non-root builds, Pods &amp; Services, Readiness probes, and zero-502 rolling deploys.</p>
    </div>
    <div className="arch-mini-card">
      <Cloud size={20}/>
      <strong>IaC &amp; Right-Sized Compute</strong>
      <p>Locked Terraform state, drift detection, and choosing cleanly between Edge, Lambda, and containers.</p>
    </div>
    <div className="arch-mini-card">
      <Activity size={20}/>
      <strong>OTel &amp; SLO Budgets</strong>
      <p>Structured <code>trace_id</code> logs, p99 histograms, and burn-rate alerting that kills pager fatigue.</p>
    </div>
  </div>
}
