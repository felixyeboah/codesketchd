import {cover, store} from '../art/TrackSketch'
import {sketch, lilac, node, paper, tile, mark, seal, sheet, blue, gold, mint} from '../art/ModuleSketch'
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
  if (kind === 'networking') return cover(<>
    <circle cx="90" cy="53" r="38" fill={blue}/><ellipse cx="90" cy="53" rx="17" ry="38"/>
    <path d="M52 53h76M59 32q31 10 62 0M59 74q31-10 62 0"/>
    <path d="M26 76Q77 87 154 24" strokeWidth="4" strokeDasharray="4 6"/>
    {node(26,76,gold,'',11)}{node(154,24,mint,'',11)}
  </>)
  if (kind === 'containers-k8s') return cover(<>
    {[ [28,58,blue],[92,58,mint],[61,20,gold] ].map(([x,y,c])=><g key={x} transform={`translate(${x} ${y})`}>
      {tile(0,0,60,34,String(c))}<path d="M10 7v20M20 7v20M30 7v20M40 7v20M50 7v20"/>
    </g>)}
  </>,mint)
  return cover(<>
    <path d="M42 62a18 18 0 0 1 0-36 25 25 0 0 1 48 8 14 14 0 0 1 0 28Z" fill={paper}/>
    <path d="M60 62v17h44l-7-7m7 7-7 7"/>{store(111,36,lilac)}
    {mark(63,43,'</>',20)}
  </>)

}

/** Compact hand-drawn card art per Cloud module (viewBox 160×110). */
export function CloudModuleArt({id}: {id: string}) {
  if (id === 'tcp-ip-packets-congestion') return sketch(<>
    {[1,2,3].map((n,i)=><g key={n}>{tile(14+46*i,25,39,33,i===1?gold:blue)}{mark(34+46*i,42,String(n))}</g>)}
    <path d="M18 71h121l-9-8m9 8-9 8M98 87H24l7-7m-7 7 7 7"/>
  </>)
  if (id === 'dns-bgp-anycast') return sketch(<>
    <circle cx="77" cy="55" r="41" fill={blue}/><ellipse cx="77" cy="55" rx="19" ry="41"/>
    <path d="M36 55h82M42 33q37 14 70 0M42 77q37-14 70 0"/>
    <path d="M21 72Q52 5 128 35" strokeDasharray="4 6" strokeWidth="4"/>
    {node(22,72,gold,'',10)}{node(129,35,mint,'',10)}
  </>)
  if (id === 'http2-http3-quic') return sketch(<>
    {tile(12,17,135,77)}
    {[31,55,79].map((y,i)=><g key={y}><path d={`M22 ${y}h114l-6-6m6 6-6 6`}/>{tile(27+[21,58,0][i],y-8,31,16,[blue,gold,mint][i])}</g>)}
  </>)
  if (id === 'linux-containers-docker') return sketch(<>
    <path d="M19 37l36-21h82l-33 21Z" fill={paper}/><path d="M104 37l33-21v54l-33 22Z" fill={gold}/>
    <path d="M19 37h85v55H19Z" fill={blue}/><path d="M31 48v33m14-33v33m15-33v33m15-33v33m15-33v33m25-42v33m11-41v33"/>
  </>)
  if (id === 'kubernetes-pods-services') return sketch(<>
    <path d="M80 33v22H31v20m49-20v20m0-20h49v20"/>
    {tile(43,10,74,30,blue)}{mark(80,25,'svc')}
    {[31,80,129].map(x=><g key={x}>{tile(x-18,68,36,30,mint)}{node(x,83,paper,'',7)}</g>)}
  </>)
  if (id === 'deploys-probes-autoscaling') return sketch(<>
    {tile(12,26,136,59)}
    <path d="M22 55h22l10-16 12 32 12-39 10 23h13" strokeWidth="4"/>
    {seal(122,56)}
  </>)
  if (id === 'terraform-iac-state') return sketch(<>
    {sheet(13,14,blue)}{tile(47,60,43,30,gold)}{mark(68,76,'.tf',16)}
    <path d="M80 39h27l-7-7m7 7-7 7M117 80H99l6-6m-6 6 6 6"/>
    <path d="M114 29v31c0 10 32 10 32 0V29Z" fill={mint}/><ellipse cx="130" cy="29" rx="16" ry="7" fill={paper}/>
  </>)
  if (id === 'serverless-edge-compute') return sketch(<>
    <path d="M39 80a24 24 0 0 1 0-48 34 34 0 0 1 65 6 22 22 0 1 1 10 42Z" fill={blue}/>
    <path d="M75 31h28L84 53h22L61 99l10-34H51Z" fill={gold}/>
  </>)
  if (id === 'observability-otel-slos') return sketch(<>
    {tile(17,15,126,78)}
    <path d="M18 32h124m-113-9h2m8 0h2M30 80V44m0 36h99"/>
    <path d="M32 66l21-8 21 10 26-24 27 9" strokeWidth="4"/>{node(100,44,gold,'',7)}
  </>)
  return sketch(node(80,55,paper,"?",22))
}
