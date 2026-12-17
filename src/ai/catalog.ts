import type {AiModule, AiTrackId} from './types'
import {foundationsModules} from './trackFoundations'
import {ragToolsModules} from './trackRagTools'
import {agentsEvalsModules} from './trackAgentsEvals'

export const aiModules: AiModule[] = [
  ...foundationsModules,
  ...ragToolsModules,
  ...agentsEvalsModules,
]

export const aiTracks: {
  id: AiTrackId
  pill: string
  title: string
  badge: string
  paper: string
  description: string
  highlights: string[]
  note: string
}[] = [
  {
    id: 'foundations',
    pill: '01 · LLM Foundations & Context',
    title: 'LLM & Context',
    badge: 'Tokens & schemas',
    paper: '#ece4ff',
    description: 'Understand tokens, prefill vs. decode latency, KV prompt caching, context budgets, and schema-guaranteed structured outputs.',
    highlights: ['Tokens & KV Cache', 'Context Budgets', 'Structured JSON'],
    note: 'Master the mechanics underneath every LLM call before chaining retrieval, tools, or agents.',
  },
  {
    id: 'rag-tools',
    pill: '02 · RAG, Search & Tool Calling',
    title: 'RAG & MCP Tools',
    badge: 'Retrieval & tools',
    paper: '#fff3d6',
    description: 'Build production retrieval with smart chunking, BM25 + vector hybrid search, cross-encoder reranking, citations, and MCP tool servers.',
    highlights: ['Hybrid RAG & RRF', 'Rerank & Citations', 'Tool Calling & MCP'],
    note: 'Ground models in private, fresh data and connect them safely to real actions and APIs.',
  },
  {
    id: 'agents-evals',
    pill: '03 · Agents, Evals & Production',
    title: 'Agents & Evals',
    badge: 'Reliability & scale',
    paper: '#dff7ec',
    description: 'Design bounded agent loops, memory tiers, calibrated eval suites, OpenTelemetry traces, model routing, and prompt-injection guardrails.',
    highlights: ['Workflows & Loops', 'Calibrated Evals', 'Routing & Guardrails'],
    note: 'Ship AI features that stay accurate, fast, secure, and profitable under real production traffic.',
  },
]

export function findAiModule(id: string): AiModule | undefined {
  return aiModules.find(m => m.id === id)
}
