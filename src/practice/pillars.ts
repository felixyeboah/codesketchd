import type {PillarId, PillarMeta} from './types'

export const PILLARS: PillarMeta[] = [
  {
    id: 'architecture',
    label: 'Systems Architecture',
    shortLabel: 'Arch',
    href: '/architecture',
    paper: '#e2f4ff',
    accent: '#007d99',
    description: 'DNS, CDNs, caching, queues, backend & frontend system design',
  },
  {
    id: 'databases',
    label: 'Databases',
    shortLabel: 'Databases',
    href: '/databases',
    paper: '#dff7eb',
    accent: '#007658',
    description: 'SQL, PostgreSQL MVCC & indexes, SQLite WAL, MongoDB sharding',
  },
  {
    id: 'factories',
    label: 'Software Factories',
    shortLabel: 'Factories',
    href: '/factories',
    paper: '#ffe7db',
    accent: '#b6431b',
    description: 'CI/CD golden paths, digital twins, agentic orchestration & holdouts',
  },
  {
    id: 'ai',
    label: 'AI Engineering',
    shortLabel: 'AI Systems',
    href: '/ai-engineering',
    paper: '#ece4ff',
    accent: '#5b3cd6',
    description: 'Tokens & KV cache, structured outputs, hybrid RAG, MCP & evals',
  },
  {
    id: 'dsa',
    label: 'Visual DSA',
    shortLabel: 'Visual DSA',
    href: '/dsa',
    paper: '#ffe4d3',
    accent: '#b6431b',
    description: 'Big-O, sliding window, LRU, BSTs, heaps, graphs & dynamic programming',
  },
  {
    id: 'security',
    label: 'Web Security',
    shortLabel: 'Security',
    href: '/security',
    paper: '#d7f6e6',
    accent: '#007658',
    description: 'Argon2id, AES-GCM, TLS 1.3, OAuth2/PKCE, CSP, SQLi, SSRF & IDOR',
  },
  {
    id: 'cloud',
    label: 'Cloud & K8s',
    shortLabel: 'Cloud & K8s',
    href: '/cloud',
    paper: '#d4f4ff',
    accent: '#007d99',
    description: 'TCP, DNS, HTTP/3, Docker layers, Kubernetes probes, Terraform & OTel',
  },
]

export const PILLAR_MAP: Record<PillarId, PillarMeta> = Object.fromEntries(
  PILLARS.map(p => [p.id, p])
) as Record<PillarId, PillarMeta>
