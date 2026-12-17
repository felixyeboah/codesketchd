import type {DsaModule} from './types'

export const treesHeapsModules: DsaModule[] = [
  {
    id: 'linked-lists-lru',
    step: '04',
    track: 'trees-heaps',
    trackLabel: 'Lists, Trees & Heaps',
    title: 'Linked Lists, Pointer Tricks & LRU Cache',
    shortTitle: 'Linked Lists & LRU',
    subtitle: 'Master sentinel dummy nodes, fast/slow cycle detection, in-place reversal, and combining a Hash Map with a Doubly Linked List for an O(1) LRU cache.',
    readTime: '12 min',
    paper: '#ece4ff',
    analogyTitle: 'A conga line where anyone can step out and jump to the front in 1 second',
    analogy: 'In an array (numbered theater seats), moving seat #500 to seat #1 forces 499 people to stand up and shuffle over. In a doubly linked list, everyone just holds hands with the person ahead and behind. If a Hash Map tells you exactly where person #500 stands, they let go of two hands and grab the front—4 pointer swaps, O(1), even with 10 million people.',
    summary: 'Linked lists trade `O(1)` random indexing for **`O(1)` splice/unlink once you already hold a pointer to the node**. Pair a doubly linked list with a hash map and you get the backbone of Redis, CPU page caches, and browser history: an `O(1)` LRU cache.',
    concepts: [
      {
        name: 'Sentinel (Dummy) Head & Tail',
        plain: 'Two permanent fake boundary nodes eliminate 90% of null-pointer edge cases.',
        detail: 'When `head` and `tail` always exist, inserting at front or unlinking any middle/end node uses the exact same 4 lines of pointer rewiring—no `if (node == head)` bugs.',
        complexity: 'O(1)',
      },
      {
        name: 'Fast & Slow Pointers (Floyd’s Tortoise & Hare)',
        plain: 'Advance `slow` by 1 step and `fast` by 2 steps.',
        detail: 'Finds the exact middle of a list in one pass, detects cycles in `O(1)` space (if a loop exists, `fast` laps `slow`), and locates the cycle entry point mathematically.',
        complexity: 'O(n) / O(1)',
      },
      {
        name: 'In-Place Pointer Reversal',
        plain: 'Walk forward keeping `prev`, `curr`, and `next` so you never lose the rest of the list.',
        detail: 'Save `next = curr.next` BEFORE flipping `curr.next = prev`. Reverses any list or sublist in `O(1)` extra memory.',
        complexity: 'O(n) / O(1)',
      },
      {
        name: 'LRU Cache Composition',
        plain: 'Hash Map (`key → Node*`) + Doubly Linked List (`MRU ↔ … ↔ LRU`).',
        detail: 'Hash map gives `O(1)` lookup by key; doubly linked list gives `O(1)` move-to-front and `O(1)` tail eviction. Remember to store `key` inside the node so tail eviction can delete it from the map!',
        complexity: 'O(1) get/put',
      },
    ],
    examples: [
      {
        title: 'In-Place Linked List Reversal + Cycle Detection',
        goal: 'Reverse a singly linked list iteratively in O(1) extra space without dropping pointers.',
        time: 'O(n)',
        space: 'O(1)',
        code: {
          python: `class Node:
    def __init__(self, val: int, nxt: "Node | None" = None):
        self.val = val
        self.next = nxt

def reverse_list(head: Node | None) -> Node | None:
    prev, curr = None, head
    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev`,
          typescript: `interface ListNode {
  val: number
  next: ListNode | null
}

function reverseList(head: ListNode | null): ListNode | null {
  let prev: ListNode | null = null
  let curr = head
  while (curr !== null) {
    const nxt = curr.next
    curr.next = prev
    prev = curr
    curr = nxt
  }
  return prev
}`,
          go: `type ListNode struct {
    Val  int
    Next *ListNode
}

func reverseList(head *ListNode) *ListNode {
    var prev *ListNode
    for curr := head; curr != nil; {
        nxt := curr.Next
        curr.Next = prev
        prev = curr
        curr = nxt
    }
    return prev
}`,
          rust: `pub struct ListNode {
    pub val: i32,
    pub next: Option<Box<ListNode>>,
}

pub fn reverse_list(mut head: Option<Box<ListNode>>) -> Option<Box<ListNode>> {
    let mut prev = None;
    while let Some(mut node) = head {
        head = node.next.take();
        node.next = prev;
        prev = Some(node);
    }
    prev
}`,
          cpp: `struct ListNode {
    int val;
    ListNode* next;
};

ListNode* reverseList(ListNode* head) {
    ListNode* prev = nullptr;
    ListNode* curr = head;
    while (curr != nullptr) {
        ListNode* nxt = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nxt;
    }
    return prev;
}`,
        },
        walkthrough: [
          'Maintain `prev` (the already-reversed prefix) and `curr` (the remaining unreversed suffix).',
          'Step 1: Save `nxt = curr.next` so you do not orphan the rest of the list.',
          'Step 2: Reverse the link (`curr.next = prev`), then slide both pointers forward (`prev = curr; curr = nxt`).',
          'When `curr` becomes `null`, `prev` is the new head.',
        ],
      },
      {
        title: 'O(1) LRU Cache (Hash Map + Doubly Linked List)',
        goal: 'Support `get(key)` and `put(key, val)` in strict O(1) time, evicting the least recently used key when capacity is exceeded.',
        time: 'O(1)',
        space: 'O(cap)',
        code: {
          python: `from collections import OrderedDict

class LRUCache:
    def __init__(self, cap: int):
        self.cap = cap
        self.cache: OrderedDict[int, int] = OrderedDict()

    def get(self, key: int) -> int:
        if key not in self.cache:
            return -1
        self.cache.move_to_end(key)  # mark most-recently used
        return self.cache[key]

    def put(self, key: int, val: int) -> None:
        if key in self.cache:
            self.cache.move_to_end(key)
        self.cache[key] = val
        if len(self.cache) > self.cap:
            self.cache.popitem(last=False)  # evict LRU front`,
          typescript: `class LRUCache<K, V> {
  private map = new Map<K, V>() // JS Map preserves insertion order in O(1)
  constructor(private cap: number) {}

  get(key: K): V | undefined {
    if (!this.map.has(key)) return undefined
    const val = this.map.get(key)!
    this.map.delete(key)
    this.map.set(key, val) // refresh as MRU
    return val
  }

  put(key: K, val: V): void {
    if (this.map.has(key)) this.map.delete(key)
    this.map.set(key, val)
    if (this.map.size > this.cap) {
      const oldest = this.map.keys().next().value!
      this.map.delete(oldest)
    }
  }
}`,
          go: `import "container/list"

type entry struct{ k, v int }
type LRUCache struct {
    cap int
    ll  *list.List
    m   map[int]*list.Element
}

func (c *LRUCache) Get(k int) int {
    el, ok := c.m[k]
    if !ok { return -1 }
    c.ll.MoveToFront(el)
    return el.Value.(*entry).v
}

func (c *LRUCache) Put(k, v int) {
    if el, ok := c.m[k]; ok {
        el.Value.(*entry).v = v
        c.ll.MoveToFront(el)
        return
    }
    c.m[k] = c.ll.PushFront(&entry{k, v})
    if c.ll.Len() > c.cap {
        old := c.ll.Back()
        c.ll.Remove(old)
        delete(c.m, old.Value.(*entry).k)
    }
}`,
          rust: `use std::collections::HashMap;

// Arena-indexed doubly linked list avoids unsafe pointers & Rc<RefCell> cycles
struct Node { key: i32, val: i32, prev: Option<usize>, next: Option<usize> }
pub struct LRUCache {
    cap: usize,
    map: HashMap<i32, usize>,
    nodes: Vec<Node>,
    head: Option<usize>,
    tail: Option<usize>,
}
// Move-to-front & tail-evict unlink/link in O(1) using Vec indices as handles!`,
          cpp: `#include <list>
#include <unordered_map>

class LRUCache {
    size_t cap_;
    std::list<std::pair<int, int>> dll_; // front = MRU, back = LRU
    std::unordered_map<int, std::list<std::pair<int, int>>::iterator> map_;
public:
    explicit LRUCache(size_t cap) : cap_(cap) {}

    int get(int key) {
        auto it = map_.find(key);
        if (it == map_.end()) return -1;
        dll_.splice(dll_.begin(), dll_, it->second); // O(1) move to front
        return it->second->second;
    }

    void put(int key, int val) {
        if (auto it = map_.find(key); it != map_.end()) {
            it->second->second = val;
            dll_.splice(dll_.begin(), dll_, it->second);
            return;
        }
        dll_.emplace_front(key, val);
        map_[key] = dll_.begin();
        if (map_.size() > cap_) {
            map_.erase(dll_.back().first);
            dll_.pop_back();
        }
    }
};`,
        },
        walkthrough: [
          'Every `get` promotes the touched node to the MRU end in `O(1)` without shifting any other entries.',
          'Every `put` either updates + promotes an existing node, or inserts at MRU and evicts the LRU tail if `size > capacity`.',
          'Notice how C++ `std::list::splice`, Go `container/list.MoveToFront`, Python `OrderedDict`, and JS `Map` all implement this exact Hash Map + Doubly Linked List pairing under the hood.',
          'In Rust, prefer arena-indexed slots (`Vec<Node>`) over `Rc<RefCell<Node>>` to avoid reference cycles and keep memory cache-local.',
        ],
      },
    ],
    caseStudy: {
      title: 'Why Redis Approximates LRU Instead of Storing Full Pointer Lists',
      context: 'An in-memory cache holding 50 million tiny 32-byte keys needs eviction without wasting 16+ bytes per key on `prev`/`next` 64-bit pointers.',
      numbers: ['50M keys', '16B/key saved = 800MB', '5 random samples', '99% identical hit rate'],
      bottleneck: 'A textbook doubly linked list adds two 8-byte pointers per entry plus severe CPU cache-miss churn on every read lock, consuming 800 MB of pure pointer overhead and bottlenecking concurrency.',
      architectureFix: [
        'Stored a compact 24-bit LRU timestamp inside each Redis object header (0 pointer overhead).',
        'On eviction, sampled 5–10 random keys from the hash table and evicted the oldest one (approximated LRU / LFU).',
        'For smaller bounded caches (HTTP metadata, DNS, ORM query plans), kept exact Hash Map + Doubly Linked List LRU where 100% deterministic eviction matters.',
      ],
      outcome: 'Saved 800 MB RAM per node while matching exact LRU hit rates within 1% under real Zipfian web traffic.',
    },
    flawChallenge: {
      title: 'The Orphaned Key Leak in a Custom LRU Cache',
      brokenScenario: 'This custom LRU cache evicts the tail node from the doubly linked list, yet memory grows until OOM after a few hours.',
      brokenSnippet: `evictTail() {
  const oldest = this.tail.prev
  this.unlink(oldest)
  // BUG: forgot to delete oldest.key from this.map!
  this.size--
}`,
      hint: 'After `unlink(oldest)`, what still holds a strong reference to `oldest`?',
      whatBreaks: 'Because `this.map.delete(oldest.key)` was omitted, the hash map keeps growing forever, leaks evicted nodes in memory, AND returns stale evicted values if a caller later calls `get(oldest.key)`!',
      productionFix: `evictTail() {
  const oldest = this.tail.prev
  if (oldest === this.head) return
  this.unlink(oldest)
  this.map.delete(oldest.key) // node must store its own key!
  this.size--
}`,
      takeaway: 'In a Hash Map + Doubly Linked List cache, every list node MUST store its own `key` so tail eviction can delete from the hash map in `O(1)`.',
    },
    steps: [
      {title: 'Draw 3 boxes and arrows before coding', body: 'Pointer bugs happen in your head, not on paper. Always trace the 0-node, 1-node, and 2-node cases.'},
      {title: 'Use a dummy sentinel node whenever the head can change', body: 'Merging lists, deleting nodes, and LRU caches become half the code and zero special cases.'},
      {title: 'Check `fast && fast.next` in Floyd’s loop', body: 'Advancing `fast = fast.next.next` crashes on odd-length lists if you only check `while (fast)`.'},
      {title: 'Prefer contiguous arrays unless you truly need O(1) middle splice', body: 'For plain iteration or stacks/queues, arrays/deques beat linked lists by 5–10× due to CPU cache locality.'},
    ],
    tradeoffs: [
      {option: 'Dynamic Array / Ring Buffer', bestFor: 'Iteration, indexing, stacks, queues, cache-friendly workloads', watchOut: 'O(n) insert/delete in the middle.'},
      {option: 'Doubly Linked List + Hash Map', bestFor: 'Exact O(1) LRU/LFU caches, text editor rope/line cursors, OS run queues', watchOut: 'Extra pointer memory and poor spatial cache locality.'},
      {option: 'Singly Linked List', bestFor: 'Persistent immutable structures, lock-free Treiber stacks, tiny memory footprint', watchOut: 'Cannot unlink a node without knowing its predecessor.'},
    ],
    pitfalls: [
      'Modifying `curr.next` before saving `nxt = curr.next` drops the rest of the list.',
      'Creating an accidental self-cycle when rewiring nodes in an LRU cache of capacity 1.',
      'Checking `while (fast)` instead of `while (fast && fast.next)` causes a null dereference on `fast.next.next`.',
    ],
    quizzes: [
      {
        question: 'Why does an O(1) LRU cache require a **doubly** linked list instead of a **singly** linked list?',
        choices: [
          'Singly linked lists cannot store strings',
          'Unlinking an arbitrary middle node in O(1) requires updating `node.prev.next`, which a singly linked list cannot access without an O(n) scan',
          'Doubly linked lists use less memory',
          'Hash maps only accept doubly linked list pointers',
        ],
        answer: 1,
        why: 'When `get(key)` finds a node in the middle via the hash map, you need its `prev` pointer immediately to splice it out and move it to the MRU front in `O(1)`.',
      },
      {
        question: 'In Floyd’s cycle detection, what loop condition safely prevents null-pointer crashes?',
        choices: [
          'while (slow != null)',
          'while (fast != null)',
          'while (fast != null && fast.next != null)',
          'while (slow != fast)',
        ],
        answer: 2,
        why: 'Because `fast` jumps two steps (`fast.next.next`), both `fast` and `fast.next` must be non-null before dereferencing.',
      },
      {
        question: 'Why do modern high-performance engines often prefer contiguous `Vec`/arrays over linked lists for small collections?',
        choices: [
          'Arrays have O(1) middle deletion',
          'Sequential memory fills CPU cache lines, avoiding ~80 ns random RAM stalls per pointer hop',
          'Linked lists cannot hold integers',
          'Arrays never allocate heap memory',
        ],
        answer: 1,
        why: 'CPU prefetchers stream contiguous arrays at L1/L2 cache speed, whereas chasing scattered heap pointers stalls the CPU pipeline.',
      },
    ],
  },
  {
    id: 'binary-trees-bst',
    step: '05',
    track: 'trees-heaps',
    trackLabel: 'Lists, Trees & Heaps',
    title: 'Binary Trees, Traversals & Balanced BSTs',
    shortTitle: 'Binary Trees & BSTs',
    subtitle: 'Think recursively on subtrees, distinguish DFS vs. BFS traversal orders, validate BST bounds properly, and understand why balance keeps searches O(log n).',
    readTime: '13 min',
    paper: '#ffe7db',
    analogyTitle: 'A company org chart where every manager routes requests left or right',
    analogy: 'Imagine a company where every manager holds an account number: all smaller accounts sit somewhere in their left department, all larger accounts in their right department. Searching for account #15 starts at the CEO and eliminates HALF the entire company on every single step—unless one manager hires a 10,000-person single-file chain (an unbalanced tree), which slows search back to O(n).',
    summary: 'Trees model hierarchies—DOM trees, AST compilers, file systems, and database B-Trees. Master **recursion invariants** (what each subtree returns to its parent) and **level-order BFS** to solve almost every tree problem cleanly.',
    concepts: [
      {
        name: 'DFS Orders (Pre, In, Post)',
        plain: 'Same recursion—only the moment you process `node.val` changes.',
        detail: '**Pre-order** (node first) clones/serializes; **In-order** (left → node → right) yields sorted order on a BST; **Post-order** (children first) computes bottom-up properties like height, diameter, or freeing memory.',
        complexity: 'O(n) / O(h)',
      },
      {
        name: 'BFS Level-Order Traversal',
        plain: 'Use a FIFO queue and snapshot `levelSize = queue.length` per layer.',
        detail: 'Visits depth 0, then depth 1, then depth 2. Essential for shortest tree depth, zigzag views, and right-side views.',
        complexity: 'O(n) / O(w)',
      },
      {
        name: 'True BST Invariant (Range Bounds)',
        plain: 'EVERY node in the left subtree must be `< node.val`, not just the immediate left child.',
        detail: 'Pass `(minBound, maxBound)` down recursively: going left narrows `maxBound = node.val`; going right narrows `minBound = node.val`.',
        complexity: 'O(log n)*',
      },
      {
        name: 'Self-Balancing (AVL, Red-Black, B-Tree)',
        plain: 'Rotations or multi-way splits guarantee height stays `O(log n)` even on sorted inserts.',
        detail: 'Without balancing, inserting `1, 2, 3, 4, 5` creates a linked list of height `n`. `std::map` / Java `TreeMap` use Red-Black trees; PostgreSQL & SQLite use disk-friendly B+Trees.',
        complexity: 'h = O(log n)',
      },
    ],
    examples: [
      {
        title: 'Validate Binary Search Tree (Strict Min/Max Range Propagation)',
        goal: 'Verify that every node in a binary tree satisfies the global BST ordering invariant in O(n) time.',
        time: 'O(n)',
        space: 'O(h)',
        code: {
          python: `def is_valid_bst(root, lo=float("-inf"), hi=float("inf")) -> bool:
    if root is None:
        return True
    if not (lo < root.val < hi):
        return False
    return (
        is_valid_bst(root.left, lo, root.val)
        and is_valid_bst(root.right, root.val, hi)
    )`,
          typescript: `interface TreeNode {
  val: number
  left: TreeNode | null
  right: TreeNode | null
}

function isValidBST(node: TreeNode | null, lo = -Infinity, hi = Infinity): boolean {
  if (!node) return true
  if (node.val <= lo || node.val >= hi) return false
  return isValidBST(node.left, lo, node.val) && isValidBST(node.right, node.val, hi)
}`,
          go: `func isValidBST(node *TreeNode, lo, hi *int) bool {
    if node == nil {
        return true
    }
    if (lo != nil && node.Val <= *lo) || (hi != nil && node.Val >= *hi) {
        return false
    }
    return isValidBST(node.Left, lo, &node.Val) &&
        isValidBST(node.Right, &node.Val, hi)
}`,
          rust: `pub fn is_valid_bst(node: Option<&TreeNode>, lo: Option<i64>, hi: Option<i64>) -> bool {
    let Some(n) = node else { return true };
    let v = n.val as i64;
    if lo.is_some_and(|l| v <= l) || hi.is_some_and(|h| v >= h) {
        return false;
    }
    is_valid_bst(n.left.as_deref(), lo, Some(v))
        && is_valid_bst(n.right.as_deref(), Some(v), hi)
}`,
          cpp: `#include <limits>

bool isValidBST(TreeNode* node, long long lo = std::numeric_limits<long long>::min(),
                long long hi = std::numeric_limits<long long>::max()) {
    if (!node) return true;
    if (node->val <= lo || node->val >= hi) return false;
    return isValidBST(node->left, lo, node->val) &&
           isValidBST(node->right, node->val, hi);
}`,
        },
        walkthrough: [
          'Checking only `left.val < node.val < right.val` is a famous bug: a deep right grandchild inside the left subtree could exceed the root!',
          'Propagate strict `(lo, hi)` bounds downward so every ancestor constrains every descendant.',
          'Notice Go (`*int`), Rust (`Option<i64>`), and C++ (`long long`) avoid edge-case bugs when a node holds `INT_MIN` or `INT_MAX`.',
        ],
      },
      {
        title: 'BFS Level-Order Traversal (Grouped by Depth)',
        goal: 'Return node values grouped level by level from root to leaves using an O(1) queue.',
        time: 'O(n)',
        space: 'O(w)',
        code: {
          python: `from collections import deque

def level_order(root) -> list[list[int]]:
    if not root:
        return []
    out, q = [], deque([root])
    while q:
        level = []
        for _ in range(len(q)):
            node = q.popleft()
            level.append(node.val)
            if node.left: q.append(node.left)
            if node.right: q.append(node.right)
        out.append(level)
    return out`,
          typescript: `function levelOrder(root: TreeNode | null): number[][] {
  if (!root) return []
  const out: number[][] = []
  let queue: TreeNode[] = [root]
  while (queue.length > 0) {
    const level: number[] = []
    const next: TreeNode[] = []
    for (const node of queue) {
      level.push(node.val)
      if (node.left) next.push(node.left)
      if (node.right) next.push(node.right)
    }
    out.push(level)
    queue = next
  }
  return out
}`,
          go: `func levelOrder(root *TreeNode) [][]int {
    if root == nil { return nil }
    var out [][]int
    q := []*TreeNode{root}
    for len(q) > 0 {
        level := make([]int, 0, len(q))
        next := make([]*TreeNode, 0, len(q)*2)
        for _, node := range q {
            level = append(level, node.Val)
            if node.Left != nil { next = append(next, node.Left) }
            if node.Right != nil { next = append(next, node.Right) }
        }
        out = append(out, level)
        q = next
    }
    return out
}`,
          rust: `use std::collections::VecDeque;

pub fn level_order(root: Option<&TreeNode>) -> Vec<Vec<i32>> {
    let mut out = Vec::new();
    let mut q = VecDeque::new();
    if let Some(r) = root { q.push_back(r); }
    while !q.is_empty() {
        let mut level = Vec::with_capacity(q.len());
        for _ in 0..q.len() {
            let n = q.pop_front().unwrap();
            level.push(n.val);
            if let Some(l) = n.left.as_deref() { q.push_back(l); }
            if let Some(r) = n.right.as_deref() { q.push_back(r); }
        }
        out.push(level);
    }
    out
}`,
          cpp: `#include <queue>
#include <vector>

std::vector<std::vector<int>> levelOrder(TreeNode* root) {
    if (!root) return {};
    std::vector<std::vector<int>> out;
    std::queue<TreeNode*> q;
    q.push(root);
    while (!q.empty()) {
        size_t sz = q.size();
        std::vector<int> level;
        level.reserve(sz);
        for (size_t i = 0; i < sz; ++i) {
            TreeNode* n = q.front(); q.pop();
            level.push_back(n->val);
            if (n->left) q.push(n->left);
            if (n->right) q.push(n->right);
        }
        out.push_back(std::move(level));
    }
    return out;
}`,
        },
        walkthrough: [
          'Snapshot `sz = q.size()` (or build a `next` layer slice) BEFORE pushing children so levels never bleed together.',
          'Each node is enqueued once and dequeued once → `O(n)` time.',
          'Peak space is the widest level `O(w)`—for a balanced binary tree, the bottom level holds up to `n / 2` nodes.',
        ],
      },
    ],
    caseStudy: {
      title: 'Why Databases Use B+Trees (Branching Factor 500) Instead of Binary Trees',
      context: 'A 100-million-row Postgres index needs to locate any row from NVMe SSD in under 1 millisecond.',
      numbers: ['100M rows', 'Binary tree: ~27 hops', 'B+Tree (fanout 500): 3 hops', '<0.4ms lookup'],
      bottleneck: 'A balanced binary tree over 100M keys has height `log₂(100M) ≈ 27`. Even if each node sits in a different 8 KB disk page, 27 random disk reads take 15–30 ms and thrash the buffer pool.',
      architectureFix: [
        'Packed ~500 sorted keys per 8 KB page (B+Tree node), shrinking tree height from 27 down to just **3 levels** (`500³ = 125M`).',
        'Kept root and level-1 internal pages pinned in RAM, leaving at most 1 SSD read per point lookup.',
        'Linked leaf pages horizontally so `WHERE created_at BETWEEN ...` range scans stream sequentially without climbing back up the tree.',
      ],
      outcome: '100-million-row indexed lookups drop from 27 random page fetches to 1 cached page fetch in under 0.4 ms.',
    },
    flawChallenge: {
      title: 'The Local-Only BST Validation Bug',
      brokenScenario: 'This BST validator passes most unit tests, yet returns `true` for a tree rooted at `10` with left child `5` whose right child is `12`.',
      brokenSnippet: `function isValidBST(node: TreeNode | null): boolean {
  if (!node) return true
  if (node.left && node.left.val >= node.val) return false
  if (node.right && node.right.val <= node.val) return false
  return isValidBST(node.left) && isValidBST(node.right)
}`,
      hint: 'Check node `12`: is `12 > 5`? Yes. Is `12 < 10`? NO—yet it lives in `10`’s left subtree!',
      whatBreaks: 'Checking only immediate parent-child edges misses ancestor constraints. Searching for `12` in this tree starts at `10`, goes RIGHT (`12 > 10`), and never finds the `12` hidden on the left side!',
      productionFix: `function isValidBST(node: TreeNode | null, lo = -Infinity, hi = Infinity): boolean {
  if (!node) return true
  if (node.val <= lo || node.val >= hi) return false
  return isValidBST(node.left, lo, node.val) && isValidBST(node.right, node.val, hi)
}`,
      takeaway: 'BST ordering is a **subtree-wide** invariant, not a local parent-child check. Always pass `(lo, hi)` bounds—or verify that in-order traversal is strictly increasing.',
    },
    steps: [
      {title: 'Decide top-down vs. bottom-up recursion', body: 'Need ancestor info (path sum, BST bounds)? Pass parameters top-down. Need subtree aggregates (height, diameter, LCA)? Return values bottom-up.'},
      {title: 'Write the null base case first', body: 'Define what an empty subtree returns (`0` for height, `true` for valid BST, `null` for LCA) so leaves fall out naturally.'},
      {title: 'Use BFS when the question mentions "minimum depth" or "level"', body: 'BFS stops at the very first leaf it sees, whereas DFS may dive down a 10,000-node branch first.'},
      {title: 'Watch worst-case height on unbalanced trees', body: 'Recursive DFS uses `O(h)` stack frames; on a skewed `10⁵`-node tree, convert to an explicit iterative stack.'},
    ],
    tradeoffs: [
      {option: 'DFS (Recursive / Stack)', bestFor: 'Path problems, subtree aggregates, low memory on balanced trees `O(log n)`', watchOut: 'Can hit stack overflow on skewed trees if recursive.'},
      {option: 'BFS (Queue)', bestFor: 'Shortest depth, level grouping, nearest target', watchOut: 'Uses `O(n/2)` memory on wide complete binary trees.'},
      {option: 'Balanced BST vs. Hash Map', bestFor: 'Ordered range queries (`min`, `max`, `>= x`, sorted iteration)', watchOut: '`O(log n)` instead of `O(1)` for exact key lookups.'},
    ],
    pitfalls: [
      'Validating BSTs using only `node.left.val < node.val` instead of global `(lo, hi)` bounds.',
      'Forgetting that `O(log n)` BST performance vanishes on sorted inserts unless the tree self-balances.',
      'Recomputing subtree height inside a recursive function on every node, accidentally turning `O(n)` into `O(n²)`.',
    ],
    quizzes: [
      {
        question: 'Which traversal of a valid Binary Search Tree ALWAYS outputs keys in sorted ascending order?',
        choices: ['Pre-Order (Node, Left, Right)', 'In-Order (Left, Node, Right)', 'Post-Order (Left, Right, Node)', 'Level-Order BFS'],
        answer: 1,
        why: 'In-Order visits every smaller key in the left subtree first, then the current node, then every larger key in the right subtree.',
      },
      {
        question: 'What happens if you insert `1, 2, 3, …, 10,000` in order into an **unbalanced** BST?',
        choices: [
          'Height stays `~14`',
          'It degenerates into a right-skewed linked list of height `10,000`, making searches `O(n)`',
          'It automatically converts into a hash table',
          'Duplicates are dropped',
        ],
        answer: 1,
        why: 'Every larger key appends to the right child of the previous node, giving height `n` unless rotations (AVL/Red-Black) rebalance it.',
      },
      {
        question: 'To compute the height or diameter of a tree in `O(n)` time, which recursion pattern should you use?',
        choices: [
          'Top-down pre-order calling `height()` repeatedly at every node',
          'Bottom-up post-order where each node computes its height from its children in one pass',
          'Sorting all node values first',
          'Random sampling',
        ],
        answer: 1,
        why: 'Post-order visits each node once, returning each subtree’s height upward in `O(1)` work per node → `O(n)` total.',
      },
    ],
  },
  {
    id: 'heaps-tries',
    step: '06',
    track: 'trees-heaps',
    trackLabel: 'Lists, Trees & Heaps',
    title: 'Heaps, Priority Queues & Prefix Tries',
    shortTitle: 'Heaps & Tries',
    subtitle: 'Track top-K streams and priority schedulers in O(log n) with array-backed binary heaps, and build instant prefix autocomplete with Tries.',
    readTime: '12 min',
    paper: '#e3f4ff',
    analogyTitle: 'An ER triage board and a shared-prefix dictionary book',
    analogy: 'A priority queue (heap) is an ER triage desk: you do not sort all 200 patients by arrival time—you only care who is MOST urgent right now (`O(1)` peek) and promote the next most urgent in `O(log n)`. A Trie is a branching street-sign tree: `"cat"`, `"car"`, and `"cart"` share the `"c → a"` path once, so typing `"ca"` narrows a million words in just 2 hops.',
    summary: 'Binary heaps store a complete tree inside a flat array with **zero pointers** (`parent = (i-1)/2`, `children = 2i+1, 2i+2`), powering Top-K, Dijkstra, and job timers. Tries index strings character-by-character so prefix queries run in `O(prefix_len)`, independent of dictionary size.',
    concepts: [
      {
        name: 'Flat Array Heap Math',
        plain: 'Complete binary tree packed left-to-right into a contiguous array.',
        detail: 'Root sits at index `0`. Parent of `i` is `(i - 1) >> 1`; children are `2i + 1` and `2i + 2`. Zero pointer allocations + great CPU cache performance!',
        complexity: 'O(1) peek',
      },
      {
        name: 'Top-K With a Size-K Min-Heap',
        plain: 'Keep a **min-heap** of size `k` to find the **k largest** elements in `O(n log k)`.',
        detail: 'Push each item; whenever heap size exceeds `k`, pop the smallest! The root acts as the "gatekeeper" threshold—beats full `O(n log n)` sorting whenever `k ≪ n` and works on infinite streams.',
        complexity: 'O(n log k)',
      },
      {
        name: 'Floyd’s O(n) Heapify',
        plain: 'Building a heap from an existing array bottom-up takes `O(n)`, NOT `O(n log n)`.',
        detail: 'Half the nodes are leaves (0 swaps), a quarter sift down at most 1 level—the geometric sum converges to `< 2n` operations.',
        complexity: 'O(n) build',
      },
      {
        name: 'Prefix Trie (Radix / Autocomplete Tree)',
        plain: 'Each edge is a character; each path from root spells a prefix.',
        detail: 'Checking if ANY of 5 million words starts with `"dock"` takes 4 character hops (`O(L)`), whereas a hash map cannot answer prefix queries without scanning every key.',
        complexity: 'O(L) lookup',
      },
    ],
    examples: [
      {
        title: 'Kth Largest Element in a Stream (Size-K Min-Heap)',
        goal: 'Find the `k`th largest value across a stream of `n` numbers in O(n log k) time and O(k) memory.',
        time: 'O(n log k)',
        space: 'O(k)',
        code: {
          python: `import heapq

def kth_largest(nums: list[int], k: int) -> int:
    heap: list[int] = []  # min-heap of size <= k
    for x in nums:
        if len(heap) < k:
            heapq.heappush(heap, x)
        elif x > heap[0]:
            heapq.heapreplace(heap, x)
    return heap[0]`,
          typescript: `// Compact MinHeap helper (JS has no built-in PriorityQueue)
class MinHeap {
  a: number[] = []
  push(v: number) {
    this.a.push(v)
    for (let i = this.a.length - 1; i > 0;) {
      const p = (i - 1) >> 1
      if (this.a[p] <= this.a[i]) break
      ;[this.a[p], this.a[i]] = [this.a[i], this.a[p]]
      i = p
    }
  }
  pop(): number {
    const top = this.a[0], last = this.a.pop()!
    if (this.a.length) {
      this.a[0] = last
      for (let i = 0;;) {
        let s = i, l = 2 * i + 1, r = 2 * i + 2
        if (l < this.a.length && this.a[l] < this.a[s]) s = l
        if (r < this.a.length && this.a[r] < this.a[s]) s = r
        if (s === i) break
        ;[this.a[i], this.a[s]] = [this.a[s], this.a[i]]
        i = s
      }
    }
    return top
  }
}`,
          go: `import "container/heap"

type MinHeap []int
func (h MinHeap) Len() int           { return len(h) }
func (h MinHeap) Less(i, j int) bool { return h[i] < h[j] }
func (h MinHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *MinHeap) Push(x any)        { *h = append(*h, x.(int)) }
func (h *MinHeap) Pop() any {
    old := *h; n := len(old); x := old[n-1]; *h = old[:n-1]; return x
}

func kthLargest(nums []int, k int) int {
    h := &MinHeap{}
    for _, x := range nums {
        heap.Push(h, x)
        if h.Len() > k { heap.Pop(h) }
    }
    return (*h)[0]
}`,
          rust: `use std::cmp::Reverse;
use std::collections::BinaryHeap;

pub fn kth_largest(nums: &[i32], k: usize) -> i32 {
    // Rust BinaryHeap is a max-heap by default; Reverse<T> turns it into a min-heap
    let mut heap: BinaryHeap<Reverse<i32>> = BinaryHeap::with_capacity(k + 1);
    for &x in nums {
        heap.push(Reverse(x));
        if heap.len() > k {
            heap.pop();
        }
    }
    heap.peek().unwrap().0
}`,
          cpp: `#include <functional>
#include <queue>
#include <vector>

int kthLargest(const std::vector<int>& nums, int k) {
    std::priority_queue<int, std::vector<int>, std::greater<int>> minHeap;
    for (int x : nums) {
        minHeap.push(x);
        if (static_cast<int>(minHeap.size()) > k) {
            minHeap.pop();
        }
    }
    return minHeap.top();
}`,
        },
        walkthrough: [
          'Counter-intuitive insight: to keep the `k` **largest** values, use a **min-heap** so the weakest member of the top-`k` club sits at the root ready to be evicted.',
          'Every new candidate compares against the root in `O(1)`; only winners trigger an `O(log k)` sift.',
          'Notice language defaults: Python `heapq` is a min-heap, while Rust `BinaryHeap` and C++ `priority_queue` default to max-heaps (invert with `Reverse` / `std::greater`).',
        ],
      },
      {
        title: 'Prefix Trie (Insert, Search & StartsWith)',
        goal: 'Support O(L) exact word lookup and prefix matching independent of how many words are stored.',
        time: 'O(L)',
        space: 'O(Σ · nodes)',
        code: {
          python: `class TrieNode:
    def __init__(self):
        self.children: dict[str, TrieNode] = {}
        self.end = False

class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word: str) -> None:
        cur = self.root
        for ch in word:
            cur = cur.children.setdefault(ch, TrieNode())
        cur.end = True

    def starts_with(self, prefix: str) -> bool:
        cur = self.root
        for ch in prefix:
            if ch not in cur.children:
                return False
            cur = cur.children[ch]
        return True`,
          typescript: `class TrieNode {
  children = new Map<string, TrieNode>()
  isEnd = false
}

class Trie {
  private root = new TrieNode()
  insert(word: string) {
    let cur = this.root
    for (const ch of word) {
      if (!cur.children.has(ch)) cur.children.set(ch, new TrieNode())
      cur = cur.children.get(ch)!
    }
    cur.isEnd = true
  }
  startsWith(prefix: string): boolean {
    let cur = this.root
    for (const ch of prefix) {
      const next = cur.children.get(ch)
      if (!next) return false
      cur = next
    }
    return true
  }
}`,
          go: `type TrieNode struct {
    children map[rune]*TrieNode
    isEnd    bool
}

type Trie struct{ root *TrieNode }

func (t *Trie) Insert(word string) {
    cur := t.root
    for _, ch := range word {
        if cur.children[ch] == nil {
            cur.children[ch] = &TrieNode{children: map[rune]*TrieNode{}}
        }
        cur = cur.children[ch]
    }
    cur.isEnd = true
}`,
          rust: `use std::collections::HashMap;

#[derive(Default)]
struct TrieNode {
    children: HashMap<char, TrieNode>,
    is_end: bool,
}

impl TrieNode {
    pub fn insert(&mut self, word: &str) {
        let mut cur = self;
        for ch in word.chars() {
            cur = cur.children.entry(ch).or_default();
        }
        cur.is_end = true;
    }
    pub fn starts_with(&self, prefix: &str) -> bool {
        let mut cur = self;
        for ch in prefix.chars() {
            match cur.children.get(&ch) { Some(n) => cur = n, None => return false }
        }
        true
    }
}`,
          cpp: `#include <string>
#include <unordered_map>

struct TrieNode {
    std::unordered_map<char, TrieNode*> next;
    bool isEnd = false;
};

class Trie {
    TrieNode root;
public:
    void insert(const std::string& word) {
        TrieNode* cur = &root;
        for (char ch : word) {
            if (!cur->next[ch]) cur->next[ch] = new TrieNode();
            cur = cur->next[ch];
        }
        cur->isEnd = true;
    }
    bool startsWith(const std::string& prefix) const {
        const TrieNode* cur = &root;
        for (char ch : prefix) {
            auto it = cur->next.find(ch);
            if (it == cur->next.end()) return false;
            cur = it->second;
        }
        return true;
    }
};`,
        },
        walkthrough: [
          'Every character step moves one level deeper; common prefixes (`"app"`, `"apple"`, `"apply"`) share the exact same nodes.',
          '`search(word)` checks `cur.isEnd === true` at the final node, while `startsWith(prefix)` only requires that the path exists.',
          'For HTTP route tables or IP routing, compress single-child chains into a **Radix Tree (Patricia Trie)** to cut node allocations dramatically.',
        ],
      },
    ],
    caseStudy: {
      title: 'Merging 64 Sorted Log Shards in Real Time With a K-Way Min-Heap',
      context: 'An observability backend needed to return the latest 1,000 log lines merged across 64 distributed storage shards sorted by timestamp.',
      numbers: ['64 shards', '640K candidate rows', 'O(N log 64) = 6 ops/row', '18ms query latency'],
      bottleneck: 'Pulling all 640,000 rows into the coordinator and calling `sort()` burned 120 ms of CPU and 400 MB RAM per dashboard refresh—even when the user only scrolled the top 1,000 lines.',
      architectureFix: [
        'Opened a streaming cursor to each of the 64 already-sorted shards and pushed just the head item of each shard into a 64-element Min-Heap.',
        'Popped the global next log line (`O(log 64) = 6` comparisons), emitted it, and pushed the next line from that same shard.',
        'Stopped immediately after emitting 1,000 lines—never even reading the remaining 639,000 rows from disk!',
      ],
      outcome: 'Coordinator memory dropped from 400 MB to 32 KB per query and p99 latency fell from 120 ms to 18 ms.',
    },
    flawChallenge: {
      title: 'The Max-Heap Trap When Finding Top-K Largest Items',
      brokenScenario: 'To find the top 10 slowest API endpoints out of 5,000,000 log events, an engineer pushes every event into a Max-Heap and pops 10 times.',
      brokenSnippet: `// Finding top 10 from 5,000,000 events
const maxHeap = new MaxHeap()
for (const ev of fiveMillionEvents) {
  maxHeap.push(ev) // stores ALL 5,000,000 events in RAM!
}
return Array.from({length: 10}, () => maxHeap.pop())`,
      hint: 'Compare memory usage (`O(n)` vs `O(k)`) and heap depth (`log₂(5,000,000) ≈ 22` vs `log₂(10) ≈ 3.3`).',
      whatBreaks: 'A Max-Heap forces you to keep all `5,000,000` events in RAM (`O(n)` memory, risking OOM) and pays `O(n log n)` sift work instead of `O(n log k)`.',
      productionFix: `// Size-10 Min-Heap keeps ONLY 10 items in RAM!
const topK = new MinHeap()
for (const ev of fiveMillionEvents) {
  if (topK.size() < 10) topK.push(ev)
  else if (ev.ms > topK.peek().ms) { topK.pop(); topK.push(ev) }
}`,
      takeaway: 'Use a **size-k Min-Heap** for Top-K Largest (and a size-k Max-Heap for Top-K Smallest) to keep memory strictly `O(k)` even on unbounded streams.',
    },
    steps: [
      {title: 'Reach for a Heap whenever you repeatedly need the min or max', body: 'Top-K, K-way merge, median-of-stream (two heaps), task timers, and Dijkstra all run on heaps.'},
      {title: 'Remember the Top-K inversion rule', body: 'Top-K **largest** → **min**-heap of size `k`. Top-K **smallest** → **max**-heap of size `k`.'},
      {title: 'Use lazy deletion when keys change priority', body: 'Instead of searching a heap in `O(n)` to decrease a key, push the updated `(newPriority, id)` and skip stale popped entries.'},
      {title: 'Use a Trie / Radix Tree for prefix matching & routers', body: 'Autocomplete, spell-checkers, IP CIDR routing, and Go/Rust HTTP routers all rely on compressed tries.'},
    ],
    tradeoffs: [
      {option: 'Binary Heap (Priority Queue)', bestFor: 'O(1) min/max peek, O(log n) push/pop, K-way merge, Dijkstra', watchOut: 'Searching for an arbitrary element or iterating sorted takes `O(n)` / `O(n log n)`.'},
      {option: 'Balanced BST (TreeSet / BTreeMap)', bestFor: 'Need min, max, arbitrary deletion, AND predecessor/range queries', watchOut: 'Higher memory per node and slower constants than an array-backed heap.'},
      {option: 'Trie / Radix Tree', bestFor: 'Prefix search, autocomplete, longest-prefix routing in `O(L)`', watchOut: 'Can use lots of RAM if every node allocates a 26-slot array on sparse alphabets.'},
    ],
    pitfalls: [
      'Assuming a heap array is completely sorted—only the parent ≤ children invariant holds; siblings have no order between them.',
      'Forgetting that `heapq` in Python is a min-heap (negate numbers for max-heap) while C++ `priority_queue` and Rust `BinaryHeap` are max-heaps.',
      'Forgetting the `isEnd` boolean in a Trie causes `search("app")` to falsely return `true` when only `"apple"` was inserted.',
    ],
    quizzes: [
      {
        question: 'In a 0-indexed flat-array binary heap, where are the left and right children of index `i` stored?',
        choices: ['`i + 1` and `i + 2`', '`2i + 1` and `2i + 2`', '`2i` and `2i + 1`', '`i * i` and `i * i + 1`'],
        answer: 1,
        why: 'For 0-based indexing, root `0` has children `1` and `2`; node `1` has children `3` and `4` (`2*1+1`, `2*1+2`).',
      },
      {
        question: 'Which heap keeps memory at `O(k)` when finding the **10 largest** numbers in a stream of 100 million items?',
        choices: [
          'A Max-Heap holding all 100 million items',
          'A Min-Heap capped at size `k = 10`',
          'A Max-Heap capped at size `k = 10`',
          'A singly linked list',
        ],
        answer: 1,
        why: 'A size-10 Min-Heap keeps the smallest of the top 10 at the root, so any smaller incoming number is rejected in `O(1)` and any larger one evicts the old 10th place.',
      },
      {
        question: 'Why does a Trie beat a Hash Map for building a search-box autocomplete?',
        choices: [
          'Tries use less memory for random UUIDs',
          'A Hash Map can only match exact full keys, while a Trie walks down a prefix in `O(prefix_len)` and enumerates all words beneath it',
          'Hash Maps cannot store strings',
          'Tries sort numbers in O(1)',
        ],
        answer: 1,
        why: 'Hashing `"doc"` scatters it completely apart from `"docker"` and `"document"`, whereas a Trie places them under the exact same `"d→o→c"` subtree.',
      },
    ],
  },
]
