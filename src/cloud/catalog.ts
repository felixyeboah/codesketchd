import type {CloudModule, CloudTrackId} from './types'
import {networkingModules} from './trackNetworking'
import {containersK8sModules} from './trackContainersK8s'
import {cloudOpsModules} from './trackCloudOps'

export const cloudModules: CloudModule[] = [
  ...networkingModules,
  ...containersK8sModules,
  ...cloudOpsModules,
]

export const cloudTracks: {
  id: CloudTrackId
  pill: string
  title: string
  badge: string
  paper: string
  description: string
  highlights: string[]
  note: string
}[] = [
  {
    id: 'networking',
    pill: '01 · Networking, DNS & HTTP/3',
    title: 'Networking & HTTP',
    badge: 'TCP, DNS & HTTP/3',
    paper: '#e3f4ff',
    description: 'Trace TCP handshakes & congestion control, walk recursive DNS & BGP Anycast, and see why HTTP/3 (QUIC) beats TCP head-of-line blocking.',
    highlights: ['TCP & BBR', 'DNS & Anycast', 'HTTP/2 & QUIC'],
    note: 'Build crisp packet-level intuition for the network underneath every web request, API call, and database query.',
  },
  {
    id: 'containers-k8s',
    pill: '02 · Docker, Linux & Kubernetes',
    title: 'Docker & K8s',
    badge: 'Layers, Pods & HPA',
    paper: '#ece4ff',
    description: 'Understand Linux namespaces, cgroups, and fast multi-stage Docker builds, then master Kubernetes Pods, Services, probes, and zero-downtime deploys.',
    highlights: ['Multi-Stage Docker', 'Pods & Services', 'Probes & Rolling Deploys'],
    note: 'Master container internals and declarative Kubernetes orchestration so deploys ship smoothly with zero 502s.',
  },
  {
    id: 'cloud-ops',
    pill: '03 · IaC, Serverless & Observability',
    title: 'Cloud, IaC & OTel',
    badge: 'Terraform & SLOs',
    paper: '#dff7ec',
    description: 'Manage cloud state safely with Terraform & drift detection, match workloads to VMs/Containers/Edge, and ship OpenTelemetry traces + SLO budgets.',
    highlights: ['Terraform & Drift', 'Edge vs Containers', 'OTel & SLO Budgets'],
    note: 'Operate real production cloud infrastructure reliably with versioned IaC, right-sized runtimes, and noise-free observability.',
  },
]

export function findCloudModule(id: string): CloudModule | undefined {
  return cloudModules.find(m => m.id === id)
}
