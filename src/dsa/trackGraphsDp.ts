import type {DsaModule} from './types'

export const graphsDpModules: DsaModule[] = [
  {
    id: 'graphs-bfs-dfs',
    step: '07',
    track: 'graphs-dp',
    trackLabel: 'Graphs & Dynamic Prog.',
    title: 'Graphs, BFS, DFS & Topological Sort',
    shortTitle: 'Graphs & Topo Sort',
    subtitle: 'Model networks, grids, and dependency DAGs with adjacency lists, find shortest unweighted hops with BFS, detect cycles with DFS, and schedule tasks with Kahn’s algorithm.',
    readTime: '13 min',
    paper: '#dff7ec',
    analogyTitle: 'Ripples on a pond (BFS) vs. exploring a maze with chalk (DFS)',
    analogy: 'Drop a stone in a pond and ripples reach every point 1 meter away before touching anything 2 meters away—that is BFS, guaranteeing the shortest number of unweighted hops. Walk a maze following one corridor until you hit a dead end, marking chalk so you never loop, then backtrack—that is DFS, ideal for finding cycles and ordering prerequisites.',
    summary: 'Almost every real-world dependency, map, social graph, or 2D grid is a graph `G = (V, E)`. Represent sparse graphs as **adjacency lists** (`O(V + E)` memory), always track `visited` on enqueue/entry to stop infinite loops, and use **Kahn’s Topological Sort** to order DAG dependencies.',
    concepts: [
      {
        name: 'Adjacency List vs. Matrix',
        plain: 'Adjacency list stores only real edges (`O(V + E)`); matrix allocates `V × V` (`O(V²)`).',
        detail: 'Real networks (roads, packages, social follows) are sparse (`E ≪ V²`). An adjacency matrix for 100,000 nodes eats 10 GB of zeros, while an adjacency list takes a few megabytes.',
        complexity: 'O(V + E)',
      },
      {
        name: 'BFS Shortest Unweighted Path',
        plain: 'FIFO queue explores nodes in non-decreasing distance from the start.',
        detail: 'Mark nodes `visited` **at enqueue time** (not when dequeued!), otherwise a diamond graph enqueues the same node exponentially many times.',
        complexity: 'O(V + E)',
      },
      {
        name: '3-Color DFS Cycle Detection',
        plain: 'Track `0 = unvisited`, `1 = visiting (on active stack)`, `2 = done`.',
        detail: 'In a directed graph, hitting a `done` node is just a harmless shared dependency (diamond), whereas hitting a `visiting` node proves a **cycle** (deadlock / circular import)!',
        complexity: 'O(V + E)',
      },
      {
        name: 'Kahn’s Topological Sort (DAGs)',
        plain: 'Enqueue every node with `inDegree == 0`, pop it, and decrement its neighbors’ in-degrees.',
        detail: 'Powers `npm`/`cargo`/`bazel` build graphs, database migrations, and course schedules. If the output has `< V` nodes, a cycle exists!',
        complexity: 'O(V + E)',
      },
    ],
    examples: [
      {
        title: 'Kahn’s Topological Sort (Dependency Build Order + Cycle Check)',
        goal: 'Given `n` tasks and prerequisite edges `[prereq, task]`, return a valid build order or empty list if a cycle exists.',
        time: 'O(V + E)',
        space: 'O(V + E)',
        code: {
          python: `from collections import deque

def topo_sort(n: int, edges: list[tuple[int, int]]) -> list[int]:
    adj: list[list[int]] = [[] for _ in range(n)]
    indeg = [0] * n
    for u, v in edges:
        adj[u].append(v)
        indeg[v] += 1

    q = deque(i for i in range(n) if indeg[i] == 0)
    order: list[int] = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)
    return order if len(order) == n else []`,
          typescript: `function topoSort(n: number, edges: [number, number][]): number[] {
  const adj: number[][] = Array.from({length: n}, () => [])
  const indeg = new Int32Array(n)
  for (const [u, v] of edges) {
    adj[u].push(v)
    indeg[v]++
  }
  const queue: number[] = []
  for (let i = 0; i < n; i++) if (indeg[i] === 0) queue.push(i)

  const order: number[] = []
  for (let head = 0; head < queue.length; head++) {
    const u = queue[head]
    order.push(u)
    for (const v of adj[u]) {
      if (--indeg[v] === 0) queue.push(v)
    }
  }
  return order.length === n ? order : []
}`,
          go: `func topoSort(n int, edges [][2]int) []int {
    adj := make([][]int, n)
    indeg := make([]int, n)
    for _, e := range edges {
        adj[e[0]] = append(adj[e[0]], e[1])
        indeg[e[1]]++
    }
    q := make([]int, 0, n)
    for i := 0; i < n; i++ {
        if indeg[i] == 0 { q = append(q, i) }
    }
    order := make([]int, 0, n)
    for head := 0; head < len(q); head++ {
        u := q[head]
        order = append(order, u)
        for _, v := range adj[u] {
            indeg[v]--
            if indeg[v] == 0 { q = append(q, v) }
        }
    }
    if len(order) != n { return nil }
    return order
}`,
          rust: `use std::collections::VecDeque;

pub fn topo_sort(n: usize, edges: &[(usize, usize)]) -> Option<Vec<usize>> {
    let mut adj = vec![Vec::new(); n];
    let mut indeg = vec![0usize; n];
    for &(u, v) in edges {
        adj[u].push(v);
        indeg[v] += 1;
    }
    let mut q: VecDeque<usize> = (0..n).filter(|&i| indeg[i] == 0).collect();
    let mut order = Vec::with_capacity(n);
    while let Some(u) = q.pop_front() {
        order.push(u);
        for &v in &adj[u] {
            indeg[v] -= 1;
            if indeg[v] == 0 { q.push_back(v); }
        }
    }
    (order.len() == n).then_some(order)
}`,
          cpp: `#include <queue>
#include <vector>

std::vector<int> topoSort(int n, const std::vector<std::pair<int, int>>& edges) {
    std::vector<std::vector<int>> adj(n);
    std::vector<int> indeg(n, 0);
    for (auto [u, v] : edges) {
        adj[u].push_back(v);
        indeg[v]++;
    }
    std::queue<int> q;
    for (int i = 0; i < n; ++i) if (indeg[i] == 0) q.push(i);

    std::vector<int> order;
    order.reserve(n);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        order.push_back(u);
        for (int v : adj[u]) {
            if (--indeg[v] == 0) q.push(v);
        }
    }
    return static_cast<int>(order.size()) == n ? order : std::vector<int>{};
}`,
        },
        walkthrough: [
          'Count how many prerequisites (`indeg[v]`) must finish before each task `v` can start.',
          'Every task with `indeg == 0` is ready immediately—bonus: you can even run all tasks in the current queue wave in parallel!',
          'Each edge is relaxed once and each vertex popped once → `O(V + E)`.',
          'If `order.length < n`, remaining nodes still have `indeg > 0`, which mathematically guarantees a dependency cycle.',
        ],
      },
      {
        title: 'Multi-Source Grid BFS (Shortest Distance to Nearest Target)',
        goal: 'Compute shortest unweighted steps from every open cell to the nearest exit/server on a 2D grid simultaneously.',
        time: 'O(R × C)',
        space: 'O(R × C)',
        code: {
          python: `from collections import deque

def multi_source_bfs(grid: list[list[int]]) -> list[list[int]]:
    rows, cols = len(grid), len(grid[0])
    dist = [[-1] * cols for _ in range(rows)]
    q = deque()
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 0:  # source
                dist[r][c] = 0
                q.append((r, c))
    while q:
        r, c = q.popleft()
        for dr, dc in ((1,0), (-1,0), (0,1), (0,-1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and dist[nr][nc] == -1:
                dist[nr][nc] = dist[r][c] + 1
                q.append((nr, nc))
    return dist`,
          typescript: `function multiSourceBfs(grid: number[][]): number[][] {
  const rows = grid.length, cols = grid[0].length
  const dist = Array.from({length: rows}, () => Array(cols).fill(-1))
  const queue: [number, number][] = []
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === 0) { dist[r][c] = 0; queue.push([r, c]) }
    }
  }
  const dirs = [[1,0], [-1,0], [0,1], [0,-1]]
  for (let head = 0; head < queue.length; head++) {
    const [r, c] = queue[head]
    for (const [dr, dc] of dirs) {
      const nr = r + dr, nc = c + dc
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && dist[nr][nc] === -1) {
        dist[nr][nc] = dist[r][c] + 1
        queue.push([nr, nc])
      }
    }
  }
  return dist
}`,
          go: `func multiSourceBfs(grid [][]int) [][]int {
    rows, cols := len(grid), len(grid[0])
    dist := make([][]int, rows)
    q := make([][2]int, 0, rows*cols)
    for r := 0; r < rows; r++ {
        dist[r] = make([]int, cols)
        for c := 0; c < cols; c++ {
            if grid[r][c] == 0 {
                q = append(q, [2]int{r, c})
            } else {
                dist[r][c] = -1
            }
        }
    }
    dirs := [4][2]int{{1,0}, {-1,0}, {0,1}, {0,-1}}
    for head := 0; head < len(q); head++ {
        r, c := q[head][0], q[head][1]
        for _, d := range dirs {
            nr, nc := r+d[0], c+d[1]
            if nr >= 0 && nr < rows && nc >= 0 && nc < cols && dist[nr][nc] == -1 {
                dist[nr][nc] = dist[r][c] + 1
                q = append(q, [2]int{nr, nc})
            }
        }
    }
    return dist
}`,
          rust: `use std::collections::VecDeque;

pub fn multi_source_bfs(grid: &[Vec<i32>]) -> Vec<Vec<i32>> {
    let (rows, cols) = (grid.len(), grid[0].len());
    let mut dist = vec![vec![-1; cols]; rows];
    let mut q = VecDeque::new();
    for r in 0..rows {
        for c in 0..cols {
            if grid[r][c] == 0 { dist[r][c] = 0; q.push_back((r, c)); }
        }
    }
    while let Some((r, c)) = q.pop_front() {
        for (dr, dc) in [(1isize,0), (-1,0), (0,1), (0,-1)] {
            let (nr, nc) = (r as isize + dr, c as isize + dc);
            if nr >= 0 && nr < rows as isize && nc >= 0 && nc < cols as isize {
                let (ur, uc) = (nr as usize, nc as usize);
                if dist[ur][uc] == -1 {
                    dist[ur][uc] = dist[r][c] + 1;
                    q.push_back((ur, uc));
                }
            }
        }
    }
    dist
}`,
          cpp: `#include <queue>
#include <vector>

std::vector<std::vector<int>> multiSourceBfs(const std::vector<std::vector<int>>& grid) {
    int rows = grid.size(), cols = grid[0].size();
    std::vector<std::vector<int>> dist(rows, std::vector<int>(cols, -1));
    std::queue<std::pair<int, int>> q;
    for (int r = 0; r < rows; ++r)
        for (int c = 0; c < cols; ++c)
            if (grid[r][c] == 0) { dist[r][c] = 0; q.emplace(r, c); }
    const int dirs[4][2] = {{1,0}, {-1,0}, {0,1}, {0,-1}};
    while (!q.empty()) {
        auto [r, c] = q.front(); q.pop();
        for (auto [dr, dc] : dirs) {
            int nr = r + dr, nc = c + dc;
            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && dist[nr][nc] == -1) {
                dist[nr][nc] = dist[r][c] + 1;
                q.emplace(nr, nc);
            }
        }
    }
    return dist;
}`,
        },
        walkthrough: [
          'Instead of running a separate BFS from every cell (`O((R×C)²)`), seed ALL sources into the queue at distance `0` simultaneously.',
          'The expanding wavefront guarantees the very first time a cell is reached is its true minimum distance to ANY source.',
          'Setting `dist[nr][nc]` immediately upon enqueueing doubles as the `visited` set and avoids duplicate pushes.',
        ],
      },
    ],
    caseStudy: {
      title: 'Parallelizing a 1,400-Package Monorepo Build With Layered Kahn’s Sort',
      context: 'A TypeScript + Go monorepo took 24 minutes in CI because packages compiled serially in a hand-maintained script.',
      numbers: ['1,400 packages', '4,800 dep edges', '9 parallel waves', '24m → 3.5m CI'],
      bottleneck: 'Every time a team added an internal package import, someone forgot to update the build order—causing broken builds and undetected circular imports.',
      architectureFix: [
        'Parsed `package.json` / `go.mod` imports into a directed adjacency list in 80 ms.',
        'Ran layered Kahn’s Topological Sort: every `inDegree == 0` frontier launched concurrently across 16 CI workers.',
        'When `builtCount < totalPackages`, ran a quick 3-color DFS to print the exact circular dependency chain (`A → B → C → A`) and fail fast in 1 second.',
      ],
      outcome: 'CI build time dropped from 24 minutes to 3.5 minutes, and circular imports are now caught automatically on every PR.',
    },
    flawChallenge: {
      title: 'Marking Visited on Dequeue Instead of Enqueue (Exponential Queue Blowup)',
      brokenScenario: 'This grid BFS works on 10×10 grids but runs out of memory on a 200×200 open room.',
      brokenSnippet: `while (queue.length > 0) {
  const [r, c] = queue.shift()!
  visited.add(\`\${r},\${c}\`) // BUG: marked too late!
  for (const [nr, nc] of neighbors(r, c)) {
    if (!visited.has(\`\${nr},\${nc}\`)) queue.push([nr, nc])
  }
}`,
      hint: 'Count how many times cell `(1, 1)` gets pushed into `queue` before it is popped: once from `(0, 1)` AND once from `(1, 0)`… and `(2, 2)` gets pushed 6 times…',
      whatBreaks: 'Because `visited` is only updated when popping, every diagonal cell gets pushed by BOTH its top and left neighbors, multiplying duplicates as `2^depth` (Pascal’s triangle)—exploding queue size to millions of entries on a tiny grid!',
      productionFix: `visited.add(\`\${startR},\${startC}\`)
queue.push([startR, startC])
for (let head = 0; head < queue.length; head++) {
  const [r, c] = queue[head]
  for (const [nr, nc] of neighbors(r, c)) {
    const key = \`\${nr},\${nc}\`
    if (!visited.has(key)) {
      visited.add(key) // mark BEFORE pushing!
      queue.push([nr, nc])
    }
  }
}`,
      takeaway: 'In BFS, ALWAYS mark a node `visited` the exact instant you enqueue it—never wait until dequeue.',
    },
    steps: [
      {title: 'Clarify directed vs. undirected and weighted vs. unweighted', body: 'Unweighted shortest path → BFS. Positive weights → Dijkstra. Dependencies → Topological sort.'},
      {title: 'Mark visited at enqueue time', body: 'Prevents exponential duplicate pushes in grids and dense graphs.'},
      {title: 'Handle disconnected components', body: 'Loop over `for v in 0..n` so isolated islands are never missed.'},
      {title: 'Distinguish tree edges from cycles in directed graphs', body: 'A single `visited` boolean fails on directed DAGs—use 3-state coloring or Kahn’s in-degree count.'},
    ],
    tradeoffs: [
      {option: 'BFS (Queue)', bestFor: 'Shortest unweighted paths, multi-source wavefronts, level-by-level search', watchOut: 'Uses more memory on wide, high-branching graphs than DFS.'},
      {option: 'DFS (Recursion / Stack)', bestFor: 'Cycle detection, connected components, backtracking, path existence', watchOut: 'Does NOT guarantee shortest path; deep graphs can overflow call stack.'},
      {option: 'Kahn’s BFS vs. DFS Topo Sort', bestFor: 'Kahn’s naturally detects cycles and exposes parallel execution waves', watchOut: 'Requires precomputing `inDegree` array upfront (`O(E)`).'},
    ],
    pitfalls: [
      'Marking `visited` on dequeue in BFS causes exponential duplicate entries.',
      'Using 2-state `visited` (boolean) to detect cycles in a **directed** graph falsely flags harmless diamonds (`A→B→D` and `A→C→D`) as cycles.',
      'Forgetting `0 <= nr < rows && 0 <= nc < cols` bounds checks on grid neighbors.',
    ],
    quizzes: [
      {
        question: 'When must you mark a node as `visited` during a Breadth-First Search (BFS)?',
        choices: [
          'Only after visiting all its neighbors',
          'The moment you enqueue it into the queue',
          'After the queue becomes empty',
          'BFS never needs a visited set',
        ],
        answer: 1,
        why: 'Marking at enqueue prevents other nodes on the same frontier from enqueuing the exact same neighbor over and over.',
      },
      {
        question: 'How does Kahn’s Topological Sort know that a directed graph contains a cycle?',
        choices: [
          'The queue throws an exception',
          'The produced topological ordering contains fewer than `V` vertices',
          'An edge weight becomes negative',
          'A vertex has out-degree 0',
        ],
        answer: 1,
        why: 'Nodes inside a cycle always depend on each other, so their `inDegree` never drops to `0` and they are never added to `order`.',
      },
      {
        question: 'Why does a 2-state boolean `visited` fail for directed cycle detection?',
        choices: [
          'Booleans take too much memory',
          'Reaching an already-finished node via a second path in a DAG (diamond) is NOT a cycle—you must distinguish "currently on active recursion stack" from "finished"',
          'Directed graphs cannot have cycles',
          'DFS skips unvisited nodes',
        ],
        answer: 1,
        why: 'In `A → B → D` and `A → C → D`, `D` is visited twice, but it is NOT on the active call stack when reached from `C`, so no cycle exists.',
      },
    ],
  },
  {
    id: 'shortest-paths-union-find',
    step: '08',
    track: 'graphs-dp',
    trackLabel: 'Graphs & Dynamic Prog.',
    title: 'Shortest Paths (Dijkstra) & Union-Find',
    shortTitle: 'Dijkstra & Union-Find',
    subtitle: 'Route across weighted maps with Dijkstra + Min-Heap, know when negative edges require Bellman-Ford, and track dynamic connectivity in near-O(1) with Disjoint Set Union.',
    readTime: '13 min',
    paper: '#fff3d6',
    analogyTitle: 'Water flooding pipes of different lengths, and merging club badges',
    analogy: 'Dijkstra is water pouring from node `A` through pipes whose lengths equal edge weights: the first moment water touches any junction is GUARANTEED to be the shortest weighted route (assuming no pipe teleports time backward—no negative weights!). Union-Find tracks friend groups: every group elects one leader, and path compression points every member straight to the top leader so checking "same group?" takes ~1 hop.',
    summary: 'When edges have costs (latency, distance, toll fees), BFS fails because fewer hops can cost more. **Dijkstra** uses a min-heap to greedily settle the cheapest frontier node in `O((V + E) log V)`. For dynamic grouping and minimum spanning trees (Kruskal), **Union-Find (DSU)** with path compression + union by rank runs in amortized `O(α(n)) ≈ O(1)`.',
    concepts: [
      {
        name: 'Edge Relaxation',
        plain: 'If `dist[u] + weight(u, v) < dist[v]`, update `dist[v]` and push `(newDist, v)` to the min-heap.',
        detail: 'Think of relaxing as tightening an elastic band until no shorter detour exists through any settled vertex.',
        complexity: 'O(log V)',
      },
      {
        name: 'Lazy-Deletion Stale Guard',
        plain: 'When popping `(d, u)` from the heap, immediately skip if `d > dist[u]`.',
        detail: 'Because standard binary heaps lack `decreaseKey`, pushing a better distance leaves an older, worse entry in the heap. One line (`if d > dist[u]: continue`) discards stale copies cleanly.',
        complexity: 'O((V+E) log V)',
      },
      {
        name: 'Non-Negative Weight Requirement',
        plain: 'Dijkstra assumes settling the minimum-distance node is permanent—negative edges break that proof!',
        detail: 'If negative weights exist (arbitrage, currency exchange, penalized paths), switch to **Bellman-Ford** (`O(V·E)`), which also detects negative cycles.',
        complexity: 'w ≥ 0 only',
      },
      {
        name: 'Union-Find (Path Compression + Rank)',
        plain: '`find(x)` flattens parent pointers directly to the root; `union(a, b)` attaches the shorter tree under the taller.',
        detail: 'Together, amortized time per operation is `O(α(n))`—inverse Ackermann—which is `≤ 4` for every input smaller than the number of atoms in the universe.',
        complexity: 'O(α(n)) ≈ O(1)',
      },
    ],
    examples: [
      {
        title: 'Dijkstra’s Shortest Path With Min-Heap & Lazy Deletion',
        goal: 'Compute shortest distance from `src` to all reachable nodes in a non-negative weighted graph.',
        time: 'O((V + E) log V)',
        space: 'O(V + E)',
        code: {
          python: `import heapq

def dijkstra(n: int, adj: list[list[tuple[int, int]]], src: int) -> list[int]:
    INF = 10**18
    dist = [INF] * n
    dist[src] = 0
    pq = [(0, src)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:  # stale heap entry
            continue
        for v, w in adj[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(pq, (dist[v], v))
    return dist`,
          typescript: `function dijkstra(n: number, adj: [number, number][][], src: number): number[] {
  const dist = Array<number>(n).fill(Infinity)
  dist[src] = 0
  // Using a MinHeap of [distance, node]
  const pq: [number, number][] = [[0, src]]
  const popMin = () => {
    pq.sort((a, b) => a[0] - b[0]) // replace with binary MinHeap in production!
    return pq.shift()!
  }
  while (pq.length > 0) {
    const [d, u] = popMin()
    if (d > dist[u]) continue // stale entry guard
    for (const [v, w] of adj[u]) {
      if (d + w < dist[v]) {
        dist[v] = d + w
        pq.push([dist[v], v])
      }
    }
  }
  return dist
}`,
          go: `type Edge struct{ To, W int }
type Item struct{ D, U int }

// Using container/heap MinHeap of Item ordered by D:
func dijkstra(n int, adj [][]Edge, src int) []int {
    const inf = 1 << 60
    dist := make([]int, n)
    for i := range dist { dist[i] = inf }
    dist[src] = 0
    pq := &ItemHeap{{0, src}}
    heap.Init(pq)
    for pq.Len() > 0 {
        cur := heap.Pop(pq).(Item)
        if cur.D > dist[cur.U] { continue }
        for _, e := range adj[cur.U] {
            if nd := cur.D + e.W; nd < dist[e.To] {
                dist[e.To] = nd
                heap.Push(pq, Item{nd, e.To})
            }
        }
    }
    return dist
}`,
          rust: `use std::cmp::Reverse;
use std::collections::BinaryHeap;

pub fn dijkstra(n: usize, adj: &[Vec<(usize, u64)>], src: usize) -> Vec<u64> {
    let mut dist = vec![u64::MAX; n];
    dist[src] = 0;
    let mut pq = BinaryHeap::from([Reverse((0u64, src))]);
    while let Some(Reverse((d, u))) = pq.pop() {
        if d > dist[u] { continue; }
        for &(v, w) in &adj[u] {
            if d + w < dist[v] {
                dist[v] = d + w;
                pq.push(Reverse((dist[v], v)));
            }
        }
    }
    dist
}`,
          cpp: `#include <limits>
#include <queue>
#include <vector>

std::vector<long long> dijkstra(int n, const std::vector<std::vector<std::pair<int, int>>>& adj, int src) {
    const long long INF = std::numeric_limits<long long>::max() / 4;
    std::vector<long long> dist(n, INF);
    dist[src] = 0;
    using P = std::pair<long long, int>;
    std::priority_queue<P, std::vector<P>, std::greater<P>> pq;
    pq.emplace(0, src);
    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d > dist[u]) continue;
        for (auto [v, w] : adj[u]) {
            if (d + w < dist[v]) {
                dist[v] = d + w;
                pq.emplace(dist[v], v);
            }
        }
    }
    return dist;
}`,
        },
        walkthrough: [
          'Initialize `dist[src] = 0` and all other nodes to `∞`.',
          'Pop the unsettled node `u` with the smallest tentative distance `d`. If `d > dist[u]`, skip it—a shorter route already settled `u`.',
          'Relax every outgoing edge `(u → v, w)`: if `d + w < dist[v]`, record the better distance and push `(dist[v], v)`.',
          'For early exit to a single target `dst`, you can `return d` the instant `u == dst` is popped from the min-heap!',
        ],
      },
      {
        title: 'Disjoint Set Union (Union-Find with Path Compression & Rank)',
        goal: 'Merge dynamic connected components and detect undirected cycles in amortized O(α(n)) ≈ O(1) per query.',
        time: 'O(α(n))',
        space: 'O(n)',
        code: {
          python: `class DSU:
    def __init__(self, n: int):
        self.parent = list(range(n))
        self.rank = [0] * n

    def find(self, x: int) -> int:
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]  # path halving
            x = self.parent[x]
        return x

    def union(self, a: int, b: int) -> bool:
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False  # already connected (cycle!)
        if self.rank[ra] < self.rank[rb]:
            ra, rb = rb, ra
        self.parent[rb] = ra
        if self.rank[ra] == self.rank[rb]:
            self.rank[ra] += 1
        return True`,
          typescript: `class DSU {
  parent: Int32Array
  rank: Int32Array
  constructor(n: number) {
    this.parent = Int32Array.from({length: n}, (_, i) => i)
    this.rank = new Int32Array(n)
  }
  find(x: number): number {
    while (this.parent[x] !== x) {
      this.parent[x] = this.parent[this.parent[x]]
      x = this.parent[x]
    }
    return x
  }
  union(a: number, b: number): boolean {
    let ra = this.find(a), rb = this.find(b)
    if (ra === rb) return false
    if (this.rank[ra] < this.rank[rb]) [ra, rb] = [rb, ra]
    this.parent[rb] = ra
    if (this.rank[ra] === this.rank[rb]) this.rank[ra]++
    return true
  }
}`,
          go: `type DSU struct{ parent, rank []int }

func NewDSU(n int) *DSU {
    p := make([]int, n)
    for i := range p { p[i] = i }
    return &DSU{parent: p, rank: make([]int, n)}
}

func (d *DSU) Find(x int) int {
    for d.parent[x] != x {
        d.parent[x] = d.parent[d.parent[x]]
        x = d.parent[x]
    }
    return x
}

func (d *DSU) Union(a, b int) bool {
    ra, rb := d.Find(a), d.Find(b)
    if ra == rb { return false }
    if d.rank[ra] < d.rank[rb] { ra, rb = rb, ra }
    d.parent[rb] = ra
    if d.rank[ra] == d.rank[rb] { d.rank[ra]++ }
    return true
}`,
          rust: `pub struct Dsu { parent: Vec<usize>, rank: Vec<u8> }

impl Dsu {
    pub fn new(n: usize) -> Self { Self { parent: (0..n).collect(), rank: vec![0; n] } }
    pub fn find(&mut self, mut x: usize) -> usize {
        while self.parent[x] != x {
            self.parent[x] = self.parent[self.parent[x]];
            x = self.parent[x];
        }
        x
    }
    pub fn union(&mut self, a: usize, b: usize) -> bool {
        let (mut ra, mut rb) = (self.find(a), self.find(b));
        if ra == rb { return false; }
        if self.rank[ra] < self.rank[rb] { std::mem::swap(&mut ra, &mut rb); }
        self.parent[rb] = ra;
        if self.rank[ra] == self.rank[rb] { self.rank[ra] += 1; }
        true
    }
}`,
          cpp: `#include <numeric>
#include <utility>
#include <vector>

struct DSU {
    std::vector<int> parent, rank;
    explicit DSU(int n) : parent(n), rank(n, 0) { std::iota(parent.begin(), parent.end(), 0); }
    int find(int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
    bool unite(int a, int b) {
        int ra = find(a), rb = find(b);
        if (ra == rb) return false;
        if (rank[ra] < rank[rb]) std::swap(ra, rb);
        parent[rb] = ra;
        if (rank[ra] == rank[rb]) rank[ra]++;
        return true;
    }
};`,
        },
        walkthrough: [
          'Iterative path halving (`parent[x] = parent[parent[x]]`) flattens trees in `O(1)` stack space without recursion overhead.',
          '`union(a, b)` returns `false` when `a` and `b` already share a root—immediately detecting redundant edges / undirected cycles.',
          'Sort edges by weight and call `dsu.union(u, v)` to get **Kruskal’s Minimum Spanning Tree** in 10 lines of code!',
        ],
      },
    ],
    caseStudy: {
      title: 'Deduplicating 12 Million User Accounts Into Households With Union-Find',
      context: 'A fraud-prevention pipeline needed to cluster 12 million accounts sharing a phone number, credit-card hash, or device fingerprint into connected fraud rings.',
      numbers: ['12M accounts', '38M shared links', '4.1s total runtime', '192 MB RAM'],
      bottleneck: 'Running SQL recursive CTEs or repeated BFS queries over 38M edges took 45+ minutes and timed out warehouse workers.',
      architectureFix: [
        'Mapped each account ID to a dense integer `0..12M` and allocated two flat `Int32Array`s (`parent` + `rank`, 96 MB total).',
        'Streamed all 38M shared-attribute edges in a single pass calling `dsu.union(acctA, acctB)`.',
        'Grouped accounts by `dsu.find(id)` in one final linear pass to score cluster risk.',
      ],
      outcome: 'Entire 12M-node identity graph clustered in 4.1 seconds on a single worker node—650× faster than SQL recursive traversal.',
    },
    flawChallenge: {
      title: 'Running Dijkstra on a Graph With Negative Edge Weights',
      brokenScenario: 'A routing tool models toll roads as positive weights and promotional rebates as negative weights (`-5`), then runs standard Dijkstra.',
      brokenSnippet: `// Edges: A -> B (4), A -> C (5), C -> B (-3)
// Dijkstra pops B (dist 4) FIRST and marks B finalized!
// Later it pops C (dist 5) and sees C -> B = 5 + (-3) = 2 < 4!`,
      hint: 'Once Dijkstra assumes a popped node’s distance is final (or stops early at target `B`), can a later longer node + negative edge beat it?',
      whatBreaks: 'Dijkstra’s greedy proof requires `d + w >= d` (`w >= 0`). With a negative edge `C → B (-3)`, a node popped later (`C` at 5) can produce a shorter path (`2`) to an already-settled node (`B` at 4)—returning wrong routes or spinning exponentially if re-queued.',
      productionFix: `// Use Bellman-Ford when negative edges can occur (O(V * E)):
dist[src] = 0
for (let i = 0; i < V - 1; i++) {
  let changed = false
  for (const [u, v, w] of edges) {
    if (dist[u] + w < dist[v]) { dist[v] = dist[u] + w; changed = true }
  }
  if (!changed) break
}`,
      takeaway: 'Check edge weights first: unweighted → BFS, non-negative → Dijkstra, negative weights → Bellman-Ford (or Johnson’s algorithm).',
    },
    steps: [
      {title: 'Check edge weights before picking the shortest-path algorithm', body: 'All weights `1` → BFS. `0` or `1` → 0-1 BFS (deque). `w ≥ 0` → Dijkstra. Any `w < 0` → Bellman-Ford.'},
      {title: 'Always write the `if (d > dist[u]) continue` guard', body: 'Without it, stale heap entries re-relax every outgoing edge and degrade Dijkstra to `O(E²)`.'},
      {title: 'Use Union-Find for incremental undirected connectivity', body: 'Network cables, account clustering, Kruskal MST, and dynamic island counts are all 20-line DSU problems.'},
      {title: 'Add a heuristic `h(u)` to turn Dijkstra into A*', body: 'On road maps and game grids, ordering the heap by `dist[u] + heuristic(u, goal)` explores 10× fewer nodes.'},
    ],
    tradeoffs: [
      {option: 'Dijkstra + Min-Heap', bestFor: 'Non-negative weighted shortest paths (maps, network latency, routing)', watchOut: 'Fails on negative edge weights.'},
      {option: 'Bellman-Ford', bestFor: 'Graphs with negative weights or negative-cycle detection (arbitrage)', watchOut: '`O(V·E)` is much slower than Dijkstra on large sparse graphs.'},
      {option: 'Union-Find (DSU)', bestFor: 'Dynamic undirected grouping, Kruskal MST, equivalence classes', watchOut: 'Cannot easily "un-merge" (delete edges) or model directed reachability.'},
    ],
    pitfalls: [
      'Forgetting `if (d > dist[u]) continue` causes redundant neighbor scans and TLE on dense graphs.',
      'Implementing Union-Find without BOTH path compression AND union by rank/size can still degrade toward `O(n)` per `find`.',
      'Using Union-Find to detect cycles in a **directed** graph—DSU only tracks undirected connectivity.',
    ],
    quizzes: [
      {
        question: 'In Dijkstra’s algorithm with a standard binary heap, why do we write `if (d > dist[u]) continue` after popping `(d, u)`?',
        choices: [
          'To skip negative edges',
          'To ignore outdated heap entries pushed before a shorter path to `u` was discovered',
          'To break ties alphabetically',
          'To stop the loop after `V` iterations',
        ],
        answer: 1,
        why: 'Pushing a new shorter `(newDist, u)` leaves the older `(oldDist, u)` in the heap; checking `d > dist[u]` skips stale work in `O(1)`.',
      },
      {
        question: 'Which two optimizations together make Union-Find run in near-constant `O(α(n))` amortized time?',
        choices: [
          'Sorting and binary search',
          'Path compression (in `find`) and union by rank/size (in `union`)',
          'Memoization and BFS',
          'Hashing and linked lists',
        ],
        answer: 1,
        why: 'Union by rank keeps trees shallow and path compression flattens every traversed path straight toward the root.',
      },
      {
        question: 'Why does Dijkstra fail when an edge has weight `-5`?',
        choices: [
          'Heaps cannot store negative numbers',
          'A node popped later with a larger distance can relax a negative edge and beat a node Dijkstra already assumed was permanently settled',
          'Adjacency lists ignore negative weights',
          'Integer overflow always occurs',
        ],
        answer: 1,
        why: 'Dijkstra’s greedy invariant relies on path lengths never decreasing when adding more edges.',
      },
    ],
  },
  {
    id: 'dynamic-programming',
    step: '09',
    track: 'graphs-dp',
    trackLabel: 'Graphs & Dynamic Prog.',
    title: 'Dynamic Programming: Memoization & Tables',
    shortTitle: 'Dynamic Programming',
    subtitle: 'Turn exponential backtracking into crisp polynomial tables by defining state, transition, and base cases—then compress memory from O(n²) down to O(n).',
    readTime: '14 min',
    paper: '#ece4ff',
    analogyTitle: 'Writing sub-answers on sticky notes instead of re-solving the same math 10,000 times',
    analogy: 'Ask someone "What is 1+1+1+1+1?" They count: 5. Now write "+1" at the end and ask again. They do NOT recount from the start—they glance at "5" and say "6"! Dynamic programming is just recursion with a notebook: solve each smaller state once, write it in a table, and build bigger answers from the answers you already saved.',
    summary: 'Dynamic programming solves problems with **overlapping subproblems** and **optimal substructure**. Never jump straight to clever 1D tricks: (1) define the state `dp[i]` in plain English, (2) write the recurrence transition, (3) fill base cases, and (4) optimize space last.',
    concepts: [
      {
        name: 'State & Recurrence Relation',
        plain: 'Name what `dp[i]` (or `dp[i][j]`) means in one exact sentence before writing a loop.',
        detail: 'For Coin Change: "`dp[a]` = minimum coins to make exact amount `a`." Once the sentence is crystal clear, the recurrence `dp[a] = 1 + min(dp[a - c])` writes itself.',
        complexity: 'States × Trans',
      },
      {
        name: 'Top-Down Memoization vs. Bottom-Up Tabulation',
        plain: 'Top-down caches recursive calls; bottom-up fills a table iteratively from base cases upward.',
        detail: 'Top-down only computes reachable states and mirrors the recurrence directly; bottom-up avoids recursion stack limits and unlocks row-rolling space compression.',
        complexity: 'Same Big-O',
      },
      {
        name: 'Why Greedy Fails Without Proof',
        plain: 'Taking the locally biggest/cheapest choice right now can trap you in a worse global solution.',
        detail: 'With coins `[1, 3, 4]` and target `6`, greedy takes `4 + 1 + 1` (3 coins), while DP tests every choice and discovers `3 + 3` (2 coins).',
        complexity: 'Global Opt',
      },
      {
        name: 'Rolling-Row Space Compression',
        plain: 'When row `i` only reads row `i - 1`, discard older rows to shrink `O(n·m)` RAM to `O(m)`.',
        detail: 'In 0/1 Knapsack, iterating capacity **backwards** (`w = W down to weight`) ensures each item is used at most once using a single 1D array!',
        complexity: 'O(m) space',
      },
    ],
    examples: [
      {
        title: 'Coin Change (Bottom-Up 1D DP Table)',
        goal: 'Find the minimum number of coins needed to make `amount` (or `-1` if impossible) in O(amount × coins) time.',
        time: 'O(A × C)',
        space: 'O(A)',
        code: {
          python: `def coin_change(coins: list[int], amount: int) -> int:
    INF = amount + 1
    dp = [INF] * (amount + 1)
    dp[0] = 0
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a and dp[a - c] + 1 < dp[a]:
                dp[a] = dp[a - c] + 1
    return -1 if dp[amount] == INF else dp[amount]`,
          typescript: `function coinChange(coins: number[], amount: number): number {
  const INF = amount + 1
  const dp = new Int32Array(amount + 1).fill(INF)
  dp[0] = 0
  for (let a = 1; a <= amount; a++) {
    for (const c of coins) {
      if (c <= a && dp[a - c] + 1 < dp[a]) {
        dp[a] = dp[a - c] + 1
      }
    }
  }
  return dp[amount] === INF ? -1 : dp[amount]
}`,
          go: `func coinChange(coins []int, amount int) int {
    inf := amount + 1
    dp := make([]int, amount+1)
    for i := 1; i <= amount; i++ { dp[i] = inf }
    for a := 1; a <= amount; a++ {
        for _, c := range coins {
            if c <= a && dp[a-c]+1 < dp[a] {
                dp[a] = dp[a-c] + 1
            }
        }
    }
    if dp[amount] == inf { return -1 }
    return dp[amount]
}`,
          rust: `pub fn coin_change(coins: &[usize], amount: usize) -> i32 {
    let inf = amount + 1;
    let mut dp = vec![inf; amount + 1];
    dp[0] = 0;
    for a in 1..=amount {
        for &c in coins {
            if c <= a {
                dp[a] = dp[a].min(dp[a - c] + 1);
            }
        }
    }
    if dp[amount] == inf { -1 } else { dp[amount] as i32 }
}`,
          cpp: `#include <algorithm>
#include <vector>

int coinChange(const std::vector<int>& coins, int amount) {
    const int INF = amount + 1;
    std::vector<int> dp(amount + 1, INF);
    dp[0] = 0;
    for (int a = 1; a <= amount; ++a) {
        for (int c : coins) {
            if (c <= a) dp[a] = std::min(dp[a], dp[a - c] + 1);
        }
    }
    return dp[amount] == INF ? -1 : dp[amount];
}`,
        },
        walkthrough: [
          'Use `INF = amount + 1` instead of `INT_MAX` so `dp[a - c] + 1` can NEVER overflow a 32-bit integer.',
          'Base case: `dp[0] = 0` (zero coins needed to make amount `0`).',
          'For each amount `a`, try every coin `c <= a` as the "last coin added" and take the minimum.',
        ],
      },
      {
        title: 'Longest Common Subsequence (2D DP → Space-Optimized 1D Row)',
        goal: 'Compute the length of the longest common subsequence (backbone of `git diff`) between two strings.',
        time: 'O(m × n)',
        space: 'O(min(m, n))',
        code: {
          python: `def lcs(a: str, b: str) -> int:
    if len(a) < len(b):
        a, b = b, a
    prev = [0] * (len(b) + 1)
    for ch_a in a:
        curr = [0] * (len(b) + 1)
        for j, ch_b in enumerate(b, 1):
            if ch_a == ch_b:
                curr[j] = prev[j - 1] + 1
            else:
                curr[j] = max(prev[j], curr[j - 1])
        prev = curr
    return prev[-1]`,
          typescript: `function lcs(a: string, b: string): number {
  if (a.length < b.length) [a, b] = [b, a]
  let prev = new Int32Array(b.length + 1)
  for (let i = 0; i < a.length; i++) {
    const curr = new Int32Array(b.length + 1)
    for (let j = 1; j <= b.length; j++) {
      curr[j] = a[i] === b[j - 1]
        ? prev[j - 1] + 1
        : Math.max(prev[j], curr[j - 1])
    }
    prev = curr
  }
  return prev[b.length]
}`,
          go: `func lcs(a, b string) int {
    if len(a) < len(b) { a, b = b, a }
    prev := make([]int, len(b)+1)
    curr := make([]int, len(b)+1)
    for i := 0; i < len(a); i++ {
        for j := 1; j <= len(b); j++ {
            if a[i] == b[j-1] {
                curr[j] = prev[j-1] + 1
            } else {
                curr[j] = max(prev[j], curr[j-1])
            }
        }
        prev, curr = curr, prev
        clear(curr)
    }
    return prev[len(b)]
}`,
          rust: `pub fn lcs(a: &str, b: &str) -> usize {
    let (a, b) = if a.len() < b.len() { (b.as_bytes(), a.as_bytes()) } else { (a.as_bytes(), b.as_bytes()) };
    let mut prev = vec![0usize; b.len() + 1];
    let mut curr = vec![0usize; b.len() + 1];
    for &ca in a {
        for (j, &cb) in b.iter().enumerate() {
            curr[j + 1] = if ca == cb { prev[j] + 1 } else { prev[j + 1].max(curr[j]) };
        }
        std::mem::swap(&mut prev, &mut curr);
        curr.fill(0);
    }
    prev[b.len()]
}`,
          cpp: `#include <algorithm>
#include <string>
#include <vector>

int lcs(const std::string& a, const std::string& b) {
    const std::string& x = a.size() >= b.size() ? a : b;
    const std::string& y = a.size() >= b.size() ? b : a;
    std::vector<int> prev(y.size() + 1, 0), curr(y.size() + 1, 0);
    for (char cx : x) {
        for (size_t j = 1; j <= y.size(); ++j) {
            curr[j] = (cx == y[j - 1]) ? prev[j - 1] + 1 : std::max(prev[j], curr[j - 1]);
        }
        std::swap(prev, curr);
        std::fill(curr.begin(), curr.end(), 0);
    }
    return prev[y.size()];
}`,
        },
        walkthrough: [
          '2D recurrence: if `a[i] == b[j]`, extend the diagonal `dp[i-1][j-1] + 1`; otherwise take the better of skipping `a[i]` (`prev[j]`) or skipping `b[j]` (`curr[j-1]`).',
          'Because row `i` only ever reads `prev` (row `i - 1`) and `curr[j - 1]`, we keep just two 1D arrays of size `min(m, n) + 1`.',
          'Note: if you need to reconstruct the actual diff lines (not just the length), keep the full 2D table (or use Hirschberg’s divide-and-conquer).',
        ],
      },
    ],
    caseStudy: {
      title: 'How `git diff` & Text Editors Compare 50,000-Line Files in Milliseconds',
      context: 'A code review tool compared two 15,000-line source files to highlight inserted, deleted, and unchanged lines.',
      numbers: ['15,000 lines/file', 'Full 2D table: 900 MB', 'Trim + Myers DP: 12 ms', '4 MB RAM'],
      bottleneck: 'Allocating a naive `15,000 × 15,000` 32-bit LCS matrix consumed `900 MB` per diff request and OOM-killed worker pods under concurrent PR loads.',
      architectureFix: [
        'Stripped matching common prefix and suffix lines first (`O(n)`), shrinking typical PR diffs from 15,000 lines down to the ~80 changed lines.',
        'Hashed each line to a 64-bit integer so equality checks became single integer compares instead of string compares.',
        'Used Myers’ O(N·D) diff DP (parameterized by edit distance `D` rather than full `N²`), falling back to patience/histogram diff on huge rewrites.',
      ],
      outcome: 'PR diff rendering dropped from 2.4 seconds + 900 MB RAM down to 12 ms + 4 MB RAM.',
    },
    flawChallenge: {
      title: 'The Forward-Loop Bug That Turns 0/1 Knapsack Into Unbounded Knapsack',
      brokenScenario: 'You are allowed to pick each item AT MOST ONCE (0/1 Knapsack), yet this space-optimized 1D loop returns an impossibly high value.',
      brokenSnippet: `// BUG: iterating capacity forward lets the SAME item be picked twice!
for (const [weight, value] of items) {
  for (let w = weight; w <= capacity; w++) {
    dp[w] = Math.max(dp[w], dp[w - weight] + value)
  }
}`,
      hint: 'Trace `items = [[3, 10]]`, `capacity = 6`: at `w = 3`, `dp[3]` becomes `10`. What happens when the same inner loop reaches `w = 6`?',
      whatBreaks: 'At `w = 6`, `dp[6 - 3]` reads the ALREADY-UPDATED `dp[3] = 10` from the CURRENT item—counting the exact same item twice (`dp[6] = 20`)! Forward iteration implements **unbounded** knapsack (like Coin Change).',
      productionFix: `// Iterate capacity BACKWARDS so dp[w - weight] always reads the PREVIOUS item's row!
for (const [weight, value] of items) {
  for (let w = capacity; w >= weight; w--) {
    dp[w] = Math.max(dp[w], dp[w - weight] + value)
  }
}`,
      takeaway: 'In 1D space-optimized knapsack: **backward** loop = 0/1 (each item used at most once); **forward** loop = unbounded (items reusable).',
    },
    steps: [
      {title: 'Check for overlapping subproblems first', body: 'Draw the tiny recursion tree for `n = 4`. If the same `(state)` node appears multiple times, DP turns exponential `O(2ⁿ)` into polynomial time.'},
      {title: 'Write the state sentence before any code', body: 'Clearly define what `dp[i]` or `dp[i][j]` represents, including whether index `i` is inclusive or prefix length.'},
      {title: 'Verify transition order & sentinel overflow', body: 'Make sure every state read on the right-hand side is already computed, and use `amount + 1` (not `INT_MAX`) when adding `+ 1`.'},
      {title: 'Optimize space only AFTER the full table passes tests', body: 'A correct 2D table is easy to verify and debug; compressing to 1D is a mechanical final polish.'},
    ],
    tradeoffs: [
      {option: 'Top-Down Memoization', bestFor: 'Sparse state spaces, complex DAG/tree DP, fast prototyping', watchOut: 'Recursion stack overhead and harder to compress memory.'},
      {option: 'Bottom-Up Tabulation', bestFor: 'Dense grids/knapsacks, zero stack overflow risk, 1D rolling-row optimization', watchOut: 'Computes every table cell even if some states are unreachable.'},
      {option: 'Greedy Algorithm', bestFor: 'Interval scheduling, Huffman coding, MST—when exchange argument holds', watchOut: 'Produces subtly wrong answers on Coin Change, 0/1 Knapsack, and general shortest paths.'},
    ],
    pitfalls: [
      'Initializing `dp` with `INT_MAX` and computing `dp[i] + 1`, which silently wraps around to `-2147483648` in C++/Go/Java.',
      'Looping capacity forward in 1D 0/1 Knapsack and accidentally reusing the same item multiple times.',
      'Jumping into greedy without testing a tiny counterexample like coins `[1, 3, 4]` for target `6`.',
    ],
    quizzes: [
      {
        question: 'With coins `[1, 3, 4]` and target `6`, what does a greedy algorithm return vs. Dynamic Programming?',
        choices: [
          'Both return 2 coins',
          'Greedy returns 3 coins (`4 + 1 + 1`), while DP finds the true optimum of 2 coins (`3 + 3`)',
          'Greedy returns 2 coins, while DP returns 3 coins',
          'Neither can solve target 6',
        ],
        answer: 1,
        why: 'Greedy commits to the largest coin (`4`) and gets stuck needing two `1`s, while DP explores `dp[6-3] + 1 = 2`.',
      },
      {
        question: 'In space-optimized 1D 0/1 Knapsack, why MUST the inner capacity loop run **backwards** (`capacity` down to `weight`)?',
        choices: [
          'Backwards loops are faster on CPUs',
          'So `dp[w - weight]` reads the previous item’s row instead of reusing the current item multiple times',
          'To handle negative capacities',
          'To sort the items by weight',
        ],
        answer: 1,
        why: 'Updating larger indices first leaves smaller indices (`w - weight`) untouched from the previous outer iteration, enforcing at-most-once usage.',
      },
      {
        question: 'What is the time complexity of any Dynamic Programming solution?',
        choices: [
          'Always O(n)',
          '(Number of unique states) × (Work per state transition)',
          'Always O(2ⁿ)',
          'Always O(n log n)',
        ],
        answer: 1,
        why: 'Each unique DP state is computed once, so total time equals `|states| × cost_per_transition` (e.g., `O(amount × coins)` for Coin Change).',
      },
    ],
  },
]
