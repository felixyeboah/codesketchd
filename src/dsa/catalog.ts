import type {DsaModule, DsaTrackId} from './types'
import {linearModules} from './trackLinear'
import {treesHeapsModules} from './trackTreesHeaps'
import {graphsDpModules} from './trackGraphsDp'

export const dsaModules: DsaModule[] = [
  ...linearModules,
  ...treesHeapsModules,
  ...graphsDpModules,
]

export const dsaTracks: {
  id: DsaTrackId
  pill: string
  title: string
  badge: string
  paper: string
  description: string
  highlights: string[]
  note: string
}[] = [
  {
    id: 'linear',
    pill: '01 · Big-O, Arrays & Hash Maps',
    title: 'Linear & Hashing',
    badge: 'Foundations & O(n)',
    paper: '#e3f4ff',
    description: 'See how Big-O curves separate milliseconds from timeouts, then master sliding windows, two pointers, binary search, hash maps, and monotonic stacks.',
    highlights: ['Big-O & Memory', 'Two Pointers & Windows', 'Hash Maps & Stacks'],
    note: 'Build rock-solid linear-time intuition before moving to recursive trees, heaps, graphs, and dynamic programming.',
  },
  {
    id: 'trees-heaps',
    pill: '02 · Linked Lists, Trees & Heaps',
    title: 'Lists, Trees & Heaps',
    badge: 'Pointers & O(log n)',
    paper: '#ece4ff',
    description: 'Visualize pointer rewiring in LRU caches, trace DFS/BFS tree traversals and BST invariants, and watch binary heaps and prefix tries operate in real time.',
    highlights: ['LRU Cache & Pointers', 'Binary Trees & BSTs', 'Min-Heaps & Tries'],
    note: 'Master pointer structures and logarithmic hierarchies that power databases, schedulers, and autocomplete engines.',
  },
  {
    id: 'graphs-dp',
    pill: '03 · Graphs, Shortest Paths & DP',
    title: 'Graphs & DP',
    badge: 'Networks & tables',
    paper: '#dff7ec',
    description: 'Step through BFS/DFS graph traversal, topological sort, Dijkstra shortest paths, Union-Find disjoint sets, and 1D/2D dynamic programming tables.',
    highlights: ['BFS, DFS & Topo Sort', 'Dijkstra & Union-Find', 'Memoization & DP'],
    note: 'Solve dependency ordering, routing, connectivity, and optimization problems visually instead of memorizing tricks.',
  },
]

export function findDsaModule(id: string): DsaModule | undefined {
  return dsaModules.find(m => m.id === id)
}
