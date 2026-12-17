import {DiagramPaper} from '../art/DiagramPaper'
import type {CloudTrackId} from './types'

const hand = 'var(--drawn)'

/** Hand-drawn sketchbook Cloud, Containers & Networking blueprint (680×440). */
export function CloudHeroArt({compact = false}: {compact?: boolean}) {
  return <svg
    className={compact ? 'arch-card-art' : 'arch-hero-art'}
    viewBox="0 0 680 440"
    fill="none"
    stroke="#263632"
    strokeWidth="2.3"
    strokeLinecap="round"
    strokeLinejoin="round"
    role="img"
    aria-label="Hand-drawn Cloud, Containers and Networking blueprint showing DNS Anycast and HTTP/3 Edge, Kubernetes Pods behind a Service, and Terraform IaC plus OpenTelemetry SLOs"
  >
    <DiagramPaper title="From the edge to your cluster" number="10"/>

    {/* Station 1: DNS Anycast + HTTP/3 Edge */}
    <path d="M58 141h118" stroke="#dcded3" strokeWidth="1.2"/>
    <text x="117" y="135" textAnchor="middle" fill="#124e78" stroke="none" fontFamily={hand} fontSize="19" fontWeight="600">Global Edge</text>
    <rect x="58" y="150" width="118" height="36" rx="9" fill="#f6e9be" strokeWidth="1.58"/>
    <text x="117" y="174" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="17" fontWeight="600">DNS · Anycast</text>
    <rect x="58" y="196" width="118" height="36" rx="9" fill="#fffdf6" strokeWidth="1.58"/>
    <text x="117" y="220" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="17" fontWeight="600">HTTP/3 (QUIC)</text>
    <rect x="58" y="242" width="118" height="36" rx="9" fill="#e5eedf" strokeWidth="1.58"/>
    <text x="117" y="266" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="17" fontWeight="600">Edge Workers</text>

    {/* Arrow 1 -> 2 */}
    <path d="M198 202h38m-9-9 9 9-9 9" strokeWidth="2.16"/>

    {/* Station 2: Kubernetes Cluster (Service -> 3 Pods) */}
    <rect x="242" y="108" width="194" height="190" rx="16" fill="#ece9f1" strokeDasharray="7 5" strokeWidth="1.87"/>
    <text x="339" y="134" textAnchor="middle" fill="#462bb0" stroke="none" fontFamily={hand} fontSize="19" fontWeight="600">Kubernetes · Pods</text>
    <rect x="262" y="148" width="154" height="34" rx="9" fill="#e8c977" strokeWidth="1.73"/>
    <text x="339" y="171" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="17" fontWeight="600">Service · Ingress</text>
    <path d="M339 182v16M286 198h106M286 198v12M339 198v12M392 198v12" strokeWidth="1.58"/>
    {[
      {x: 262, label: 'Pod 1'},
      {x: 315, label: 'Pod 2'},
      {x: 368, label: 'Pod 3'},
    ].map(p => (
      <g key={p.label}>
        <rect x={p.x} y="212" width="48" height="44" rx="9" fill="#e5eedf" strokeWidth="1.58"/>
        <text x={p.x + 24} y="239" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="15" fontWeight="600">{p.label}</text>
      </g>
    ))}
    <text x="339" y="282" textAnchor="middle" fill="#462bb0" stroke="none" fontFamily={hand} fontSize="16" fontWeight="600">0-Downtime · HPA</text>

    {/* Arrow 2 -> 3 */}
    <path d="M442 202h38m-9-9 9 9-9 9" strokeWidth="2.16"/>

    {/* Station 3: Terraform IaC + OTel */}
    <path d="M502 141h120" stroke="#dcded3" strokeWidth="1.2"/>
    <text x="562" y="135" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="19" fontWeight="600">IaC &amp; OTel</text>
    <rect x="502" y="150" width="120" height="36" rx="9" fill="#fffdf6" strokeWidth="1.58"/>
    <text x="562" y="174" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="17" fontWeight="600">Terraform Plan</text>
    <rect x="502" y="196" width="120" height="36" rx="9" fill="#f6e9be" strokeWidth="1.58"/>
    <text x="562" y="220" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="17" fontWeight="600">OTel Traces</text>
    <rect x="502" y="242" width="120" height="36" rx="9" fill="#f2e2d5" strokeWidth="1.58"/>
    <text x="562" y="266" textAnchor="middle" fill="#8a3912" stroke="none" fontFamily={hand} fontSize="17" fontWeight="600">SLO Budgets</text>

    {/* Bottom strip */}
    <path d="M60 324H620" stroke="#dcded3" strokeWidth="1.2"/>
    <text x="340" y="363" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="22" fontWeight="600">
      TCP · DNS · HTTP/3 · Docker · Kubernetes · Terraform · OTel
    </text>
  </svg>
}

/** 3 Track cards for Picker Section 10 (viewBox 360×220). */
export function CloudTrackArt({kind}: {kind: CloudTrackId}) {
  if (kind === 'networking') {
    return <svg viewBox="0 0 360 220" fill="none" stroke="#263632" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="24" y="26" width="312" height="168" rx="8" fill="#fffdf6" stroke="#c9cdc3" strokeWidth="1.2"/>
      <circle cx="80" cy="92" r="26" fill="#e8c977" strokeWidth="1.87"/>
      <text x="80" y="99" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="19" fontWeight="600">DNS</text>
      <path d="M108 82h42m-8-7 8 7-8 7" stroke="#1c8a4c" strokeWidth="2.02"/>
      <path d="M150 102h-42m8-7-8 7 8 7" stroke="#2563eb" strokeWidth="2.02"/>
      <rect x="158" y="50" width="156" height="38" rx="10" fill="#e7efec" strokeWidth="1.58"/>
      <text x="236" y="75" textAnchor="middle" fill="#124e78" stroke="none" fontFamily={hand} fontSize="19" fontWeight="600">TCP SYN · ACK · BBR</text>
      <rect x="158" y="98" width="156" height="38" rx="10" fill="#e5eedf" strokeWidth="1.58"/>
      <text x="236" y="123" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="19" fontWeight="600">HTTP/3 QUIC · 0-RTT</text>
      <text x="180" y="177" textAnchor="middle" fill="#124e78" stroke="none" fontFamily={hand} fontSize="20" fontWeight="600">Packets · Anycast · Multiplexing</text>
    </svg>
  }
  if (kind === 'containers-k8s') {
    return <svg viewBox="0 0 360 220" fill="none" stroke="#263632" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="24" y="26" width="312" height="168" rx="8" fill="#fffdf6" stroke="#c9cdc3" strokeWidth="1.2"/>
      <rect x="46" y="50" width="84" height="84" rx="12" fill="#e7efec" strokeWidth="1.73"/>
      <rect x="56" y="62" width="64" height="18" rx="5" fill="#fffdf6" strokeWidth="1.44"/>
      <rect x="56" y="85" width="64" height="18" rx="5" fill="#f6e9be" strokeWidth="1.44"/>
      <rect x="56" y="108" width="64" height="18" rx="5" fill="#e5eedf" strokeWidth="1.44"/>
      <path d="M134 92h22m-7-7 7 7-7 7" strokeWidth="1.87"/>
      <rect x="160" y="50" width="154" height="38" rx="10" fill="#ece9f1" strokeWidth="1.58"/>
      <text x="237" y="75" textAnchor="middle" fill="#462bb0" stroke="none" fontFamily={hand} fontSize="19" fontWeight="600">K8s Pods &amp; Service</text>
      <rect x="160" y="98" width="154" height="38" rx="10" fill="#e5eedf" strokeWidth="1.58"/>
      <text x="237" y="123" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="19" fontWeight="600">Probes · preStop</text>
      <text x="180" y="177" textAnchor="middle" fill="#462bb0" stroke="none" fontFamily={hand} fontSize="20" fontWeight="600">Docker Layers &amp; Zero-Downtime</text>
    </svg>
  }
  return <svg viewBox="0 0 360 220" fill="none" stroke="#263632" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="24" y="26" width="312" height="168" rx="8" fill="#fffdf6" stroke="#c9cdc3" strokeWidth="1.2"/>
    <rect x="46" y="50" width="124" height="38" rx="10" fill="#ece9f1" strokeWidth="1.58"/>
    <text x="108" y="75" textAnchor="middle" fill="#462bb0" stroke="none" fontFamily={hand} fontSize="19" fontWeight="600">Terraform Plan</text>
    <rect x="186" y="50" width="128" height="38" rx="10" fill="#f6e9be" strokeWidth="1.58"/>
    <text x="250" y="75" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="19" fontWeight="600">Edge &amp; Lambda</text>
    <rect x="64" y="102" width="232" height="38" rx="10" fill="#e5eedf" strokeWidth="1.58"/>
    <text x="180" y="127" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="19" fontWeight="600">OTel Traces · 99.9% SLO</text>
    <text x="180" y="177" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="20" fontWeight="600">IaC · Serverless · Observability</text>
  </svg>
}

/** Compact hand-drawn card art per Cloud module (viewBox 160×110). */
export function CloudModuleArt({id}: {id: string}) {
  const wrap = (children: React.ReactNode) => (
    <svg className="arch-mod-art" viewBox="0 0 160 110" fill="none" stroke="#263632" strokeWidth="2.02" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  )
  if (id === 'tcp-ip-packets-congestion') {
    return wrap(<>
      <rect x="16" y="28" width="34" height="24" rx="6" fill="#e8c977"/>
      <rect x="62" y="28" width="34" height="24" rx="6" fill="#e7efec"/>
      <rect x="108" y="28" width="34" height="24" rx="6" fill="#e5eedf"/>
      <path d="M24 72h112m-10-8 10 8-10 8" stroke="#1c8a4c"/>
    </>)
  }
  if (id === 'dns-bgp-anycast') {
    return wrap(<>
      <circle cx="80" cy="28" r="13" fill="#e8c977"/>
      <circle cx="38" cy="76" r="13" fill="#e7efec"/>
      <circle cx="80" cy="76" r="13" fill="#e5eedf"/>
      <circle cx="122" cy="76" r="13" fill="#ece9f1"/>
      <path d="M80 41v22M70 37 46 65M90 37l24 28"/>
    </>)
  }
  if (id === 'http2-http3-quic') {
    return wrap(<>
      <rect x="18" y="20" width="124" height="20" rx="6" fill="#e7efec"/>
      <rect x="18" y="46" width="124" height="20" rx="6" fill="#e8c977"/>
      <rect x="18" y="72" width="124" height="20" rx="6" fill="#e5eedf"/>
    </>)
  }
  if (id === 'linux-containers-docker') {
    return wrap(<>
      <rect x="26" y="18" width="108" height="22" rx="6" fill="#e5eedf"/>
      <rect x="26" y="45" width="108" height="22" rx="6" fill="#f6e9be"/>
      <rect x="26" y="72" width="108" height="22" rx="6" fill="#ece9f1"/>
    </>)
  }
  if (id === 'kubernetes-pods-services') {
    return wrap(<>
      <rect x="44" y="16" width="72" height="26" rx="8" fill="#e8c977"/>
      <path d="M80 42v14M40 56h80M40 56v12M80 56v12M120 56v12"/>
      <rect x="22" y="68" width="36" height="26" rx="7" fill="#e5eedf"/>
      <rect x="62" y="68" width="36" height="26" rx="7" fill="#e5eedf"/>
      <rect x="102" y="68" width="36" height="26" rx="7" fill="#e5eedf"/>
    </>)
  }
  if (id === 'deploys-probes-autoscaling') {
    return wrap(<>
      <circle cx="52" cy="55" r="22" fill="#e7efec"/>
      <circle cx="108" cy="55" r="22" fill="#e5eedf"/>
      <path d="M74 55h12m-5-6 5 6-5 6"/>
      <path d="M98 55l7 7 14-15" stroke="#1c8a4c" strokeWidth="2.3"/>
    </>)
  }
  if (id === 'terraform-iac-state') {
    return wrap(<>
      <rect x="20" y="22" width="52" height="66" rx="10" fill="#ece9f1"/>
      <rect x="88" y="22" width="52" height="66" rx="10" fill="#e5eedf"/>
      <path d="M72 55h16m-6-6 6 6-6 6"/>
      <text x="46" y="62" textAnchor="middle" fill="#462bb0" stroke="none" fontFamily={hand} fontSize="22" fontWeight="600">HCL</text>
      <text x="114" y="62" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="22" fontWeight="600">±0</text>
    </>)
  }
  if (id === 'serverless-edge-compute') {
    return wrap(<>
      <polygon points="86,18 46,60 76,60 68,94 114,48 84,48" fill="#e8c977"/>
    </>)
  }
  return wrap(<>
    <rect x="18" y="22" width="124" height="66" rx="12" fill="#ece9f1"/>
    <path d="M32 68 54 48 76 58 102 36 128 44" stroke="#462bb0" strokeWidth="2.52"/>
    <circle cx="102" cy="36" r="5" fill="#e8c977"/>
  </>)
}
