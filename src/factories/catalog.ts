import type {FactoryModule, FactoryTrackId} from './types'
import {platformModules} from './trackPlatform'
import {agenticModules} from './trackAgentic'
import {verificationModules} from './trackVerification'

export const factoryModules: FactoryModule[] = [
  ...platformModules,
  ...agenticModules,
  ...verificationModules,
]

export const factoryTracks: {
  id: FactoryTrackId
  pill: string
  title: string
  badge: string
  paper: string
  description: string
  highlights: string[]
  note: string
}[] = [
  {
    id: 'platform',
    pill: '01 · Platform & CI/CD Assembly Line',
    title: 'Platform & CI/CD',
    badge: 'Assembly line',
    paper: '#e3f4ff',
    description: 'Replace manual deployments with reproducible builds, DORA metrics, Golden Paths, immutable artifacts, and automated canary rollbacks.',
    highlights: ['CI/CD & DORA', 'Golden Paths', 'Canary Rollouts'],
    note: 'The deterministic delivery foundation every high-velocity engineering org—and every coding agent—runs on.',
  },
  {
    id: 'agentic',
    pill: '02 · AI & Agentic Factory Floor',
    title: 'AI Agent Floor',
    badge: 'Agentic pipeline',
    paper: '#f0e8ff',
    description: 'Move from ad-hoc prompts to orchestrated agent pipelines with strict specs, ephemeral sandboxes, Digital Twins, and Light vs. Dark factory gates.',
    highlights: ['Specs & Context', 'Digital Twins', 'Light vs Dark'],
    note: 'Turn fleets of coding agents from noisy PR generators into reliable, spec-driven production lines.',
  },
  {
    id: 'verification',
    pill: '03 · Verification, Security & Operations',
    title: 'Trust & Governance',
    badge: 'Holdouts & zero-trust',
    paper: '#dff7ec',
    description: 'Stop reward hacking with immutable holdout scenarios, lock down agent credentials with proxies and egress rules, and design a full factory.',
    highlights: ['Holdout Evals', 'Fleet Security', 'Full Capstone'],
    note: 'Make autonomous delivery safe enough for real production traffic, compliance audits, and high-stakes systems.',
  },
]

export function findFactoryModule(id: string): FactoryModule | undefined {
  return factoryModules.find(m => m.id === id)
}
