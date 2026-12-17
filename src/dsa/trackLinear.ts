import type {DsaModule} from './types'

export const linearModules: DsaModule[] = [
  {
    id: 'big-o-complexity',
    step: '01',
    track: 'linear',
    trackLabel: 'Linear & Hashing',
    title: 'Big-O, Memory & Why Algorithms Matter',
    shortTitle: 'Big-O & Memory',
    subtitle: 'Read growth curves before writing code, separate time from space complexity, and spot O(n²) latency cliffs before they take down production.',
    readTime: '11 min',
    paper: '#e3f4ff',
    analogyTitle: 'Finding a name in a phone book vs. a shuffled pile of index cards',
    analogy: 'If 1,000,000 contacts sit in a shuffled box, finding one name takes up to 1,000,000 checks—O(n). Put them in alphabetical order and open the middle page each time: 20 flips find any name on Earth—O(log n). Stick a tab for every exact ID on a giant board: 1 jump—O(1). Big-O measures how badly your code hurts when data grows 100×.',
    summary: 'Big-O drops constant factors to expose the dominant scaling term as input size **n** grows. In real backends, both asymptotic complexity and CPU cache locality decide whether an endpoint answers in 2 ms or times out at 30 seconds.',
    concepts: [
      {
        name: 'Time vs. Space Complexity',
        plain: 'Time counts primitive steps; space counts extra memory allocated beyond the input.',
        detail: 'Often you trade extra `O(n)` RAM (a hash map or DP table) to drop time from `O(n²)` down to `O(n)`—almost always a huge win on modern servers.',
        complexity: 'Trade-off',
      },
      {
        name: 'Amortized O(1)',
        plain: 'Occasional expensive resizes averaged across many cheap operations.',
        detail: 'Dynamic arrays (`list`, `Vec`, `std::vector`, Go slices) double capacity when full. Copying `n` items happens rarely enough that `n` appends cost `< 2n` total writes—`O(1)` amortized per push.',
        complexity: 'O(1)*',
      },
      {
        name: 'Logarithmic Halving',
        plain: 'Every step throws away half of the remaining search space.',
        detail: 'Because `log₂(1,000,000) ≈ 20` and `log₂(1,000,000,000) ≈ 30`, an `O(log n)` algorithm barely notices a 1,000× jump in data volume.',
        complexity: 'O(log n)',
      },
      {
        name: 'Cache Locality & Hidden Costs',
        plain: 'Contiguous memory arrays beat pointer-chasing linked structures at the same Big-O.',
        detail: 'Reading sequential bytes fills 64-byte CPU cache lines (~1 ns), while random pointer dereferences stall on main RAM (~80 ns). Also watch hidden `O(n)` calls inside loops like string concatenation or `array.includes()`.',
        complexity: 'L1 ~1ns',
      },
    ],
    examples: [
      {
        title: 'Two Sum: Turning O(n²) Nested Loops into O(n) Single Pass',
        goal: 'Given an array of integers and a target, return indices of two numbers that add up to target without scanning pairs quadratically.',
        time: 'O(n)',
        space: 'O(n)',
        code: {
          python: `def two_sum(nums: list[int], target: int) -> list[int]:
    seen: dict[int, int] = {}
    for i, x in enumerate(nums):
        need = target - x
        if need in seen:
            return [seen[need], i]
        seen[x] = i
    return []`,
          typescript: `function twoSum(nums: number[], target: number): [number, number] | [] {
  const seen = new Map<number, number>()
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i]
    const prev = seen.get(need)
    if (prev !== undefined) return [prev, i]
    seen.set(nums[i], i)
  }
  return []
}`,
          go: `func twoSum(nums []int, target int) []int {
    seen := make(map[int]int, len(nums))
    for i, x := range nums {
        if j, ok := seen[target-x]; ok {
            return []int{j, i}
        }
        seen[x] = i
    }
    return nil
}`,
          rust: `use std::collections::HashMap;

pub fn two_sum(nums: &[i32], target: i32) -> Option<(usize, usize)> {
    let mut seen = HashMap::with_capacity(nums.len());
    for (i, &x) in nums.iter().enumerate() {
        if let Some(&j) = seen.get(&(target - x)) {
            return Some((j, i));
        }
        seen.insert(x, i);
    }
    None
}`,
          cpp: `#include <unordered_map>
#include <vector>

std::vector<int> twoSum(const std::vector<int>& nums, int target) {
    std::unordered_map<int, int> seen;
    seen.reserve(nums.size());
    for (int i = 0; i < static_cast<int>(nums.size()); ++i) {
        int need = target - nums[i];
        if (auto it = seen.find(need); it != seen.end()) {
            return {it->second, i};
        }
        seen[nums[i]] = i;
    }
    return {};
}`,
        },
        walkthrough: [
          'A naive nested loop checks every pair `(i, j)`—at `n = 100,000`, that is 5 billion iterations.',
          'For each element `x`, compute its exact complement `need = target - x` and probe the hash map in `O(1)` average time.',
          'Insert `seen[x] = i` AFTER checking so an element can never pair with itself.',
          'Pre-sizing (`with_capacity`, `reserve`, `make(map, len)`) avoids repeated hash-table rehashes along the way.',
        ],
      },
      {
        title: 'Binary Search Lower Bound: O(log n) Over Sorted Data',
        goal: 'Find the first index where `nums[i] >= target` in a sorted array without overflowing `(left + right) / 2`.',
        time: 'O(log n)',
        space: 'O(1)',
        code: {
          python: `def lower_bound(nums: list[int], target: int) -> int:
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = lo + (hi - lo) // 2
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid
    return lo`,
          typescript: `function lowerBound(nums: number[], target: number): number {
  let lo = 0, hi = nums.length
  while (lo < hi) {
    const mid = lo + ((hi - lo) >> 1)
    if (nums[mid] < target) lo = mid + 1
    else hi = mid
  }
  return lo
}`,
          go: `func lowerBound(nums []int, target int) int {
    lo, hi := 0, len(nums)
    for lo < hi {
        mid := lo + (hi-lo)/2
        if nums[mid] < target {
            lo = mid + 1
        } else {
            hi = mid
        }
    }
    return lo
}`,
          rust: `pub fn lower_bound(nums: &[i32], target: i32) -> usize {
    let (mut lo, mut hi) = (0, nums.len());
    while lo < hi {
        let mid = lo + (hi - lo) / 2;
        if nums[mid] < target {
            lo = mid + 1;
        } else {
            hi = mid;
        }
    }
    lo
}`,
          cpp: `#include <vector>

int lowerBound(const std::vector<int>& nums, int target) {
    int lo = 0, hi = static_cast<int>(nums.size());
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] < target) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}`,
        },
        walkthrough: [
          'Use the half-open interval `[lo, hi)` with `hi = len(nums)` so empty arrays and insert-at-end work uniformly.',
          'Loop invariant: every index `< lo` is strictly `< target`, and every index `>= hi` is `>= target`.',
          'Compute `mid = lo + (hi - lo) / 2` to avoid 32-bit signed integer overflow when arrays are huge.',
          'When `lo == hi`, both point to the exact insertion point in at most `⌈log₂(n)⌉` steps.',
        ],
      },
    ],
    caseStudy: {
      title: 'Eliminating a 14-Second Checkout Freeze During a Flash Sale',
      context: 'An e-commerce promotions service validated each shopping cart item against a list of 40,000 active SKU discounts on every checkout request.',
      numbers: ['40,000 SKUs', '250 items/cart', '14.2s p99 before', '3.8ms p99 after'],
      bottleneck: 'The service called `discounts.find(d => d.sku === item.sku)` inside a nested loop over cart items and coupon rules—doing `O(items × discounts)` scans per request plus repeated string allocations.',
      architectureFix: [
        'Indexed active discounts into an in-memory `Map<sku, Discount>` once per minute on cache refresh (`O(m)` build).',
        'Changed every per-item lookup from linear scan `O(m)` to `O(1)` hash lookup.',
        'Replaced `O(n²)` string concatenation when building the invoice digest with a single buffered join (`O(n)`).',
      ],
      outcome: 'p99 latency dropped from 14.2 seconds to 3.8 ms (3,700× faster) and CPU utilization fell from 98% to 7% on the same pods.',
    },
    flawChallenge: {
      title: 'The Hidden O(n²) Inside a Single For-Loop',
      brokenScenario: 'This deduplication helper looks like a single `O(n)` loop, yet it freezes whenever a customer uploads 120,000 rows.',
      brokenSnippet: `function uniqueIds(ids: string[]): string[] {
  const out: string[] = []
  for (const id of ids) {
    if (!out.includes(id)) {
      out.push(id)
    }
  }
  return out
}`,
      hint: 'Count how many elements `out.includes(id)` scans on iteration `k`.',
      whatBreaks: '`Array.prototype.includes` performs a linear `O(k)` scan on every iteration. Across `n = 120,000` unique IDs, `1 + 2 + … + n = n(n+1)/2 ≈ 7.2 billion` comparisons—blocking the Node.js event loop for tens of seconds.',
      productionFix: `function uniqueIds(ids: string[]): string[] {
  const seen = new Set<string>()
  const out: string[] = []
  for (const id of ids) {
    if (!seen.has(id)) {
      seen.add(id)
      out.push(id)
    }
  }
  return out
}`,
      takeaway: 'Never ignore helper methods inside a loop: `includes`, `indexOf`, `shift`, `splice`, and immutable string `+=` can silently turn an `O(n)` loop into `O(n²)`.',
    },
    steps: [
      {title: 'Read the input bounds first', body: 'If `n ≤ 20`, even `O(2ⁿ)` passes; at `n = 10⁵`, you need `O(n log n)` or `O(n)`; at `n = 10⁹`, only `O(log n)` or `O(1)` survives.'},
      {title: 'Count work per element, not loop depth', body: 'Two nested loops can still be `O(n)` if a pointer only moves forward (sliding window), while one loop calling `shift()` or `includes()` is `O(n²)`.'},
      {title: 'Check space and allocation churn', body: 'Track auxiliary RAM, recursion stack depth (`O(height)`), and whether slices/strings are copied inside the hot path.'},
      {title: 'Benchmark on realistic worst-case inputs', body: 'Test already-sorted, reverse-sorted, duplicate-heavy, and adversarial inputs—not just tiny random arrays.'},
    ],
    tradeoffs: [
      {option: 'O(1) / O(log n) Index', bestFor: 'Hot read paths, auth lookups, primary-key queries, rate limits', watchOut: 'Requires upfront preprocessing, sorting, or extra RAM for index structures.'},
      {option: 'O(n) Single Pass', bestFor: 'Streaming logs, rolling metrics, deduplication, sliding windows', watchOut: 'Verify no hidden O(n) helpers or unbounded hash map growth lurk inside.'},
      {option: 'O(n log n) Sort + Scan', bestFor: 'Intervals, top-K batch analytics, deduplicating without huge hash overhead', watchOut: 'Sorting mutates input unless copied and cannot easily run on infinite streams.'},
    ],
    pitfalls: [
      'Calling `arr.shift()` in a loop in JS/Python (`list.pop(0)`) shifts every remaining element left—making a queue loop `O(n²)` instead of `O(n)`.',
      'Assuming `O(n log n)` is always slower than `O(n)` for small `n`—cache-friendly sorting on contiguous arrays often beats pointer-heavy hash maps below a few thousand items.',
      'Forgetting recursion stack space: a recursive DFS on a skewed 100,000-node tree uses `O(n)` stack frames and crashes with a stack overflow.',
    ],
    quizzes: [
      {
        question: 'Your API processes `n = 200,000` events per request and has a 50 ms budget. Which complexity class is virtually guaranteed to time out?',
        choices: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
        answer: 2,
        why: 'At `n = 200,000`, `n² = 40 billion` operations—minutes of CPU time—whereas `O(n)` and `O(n log n)` finish in single-digit milliseconds.',
      },
      {
        question: 'Why does `mid = lo + (hi - lo) / 2` matter in languages like Go, Rust, C++, and Java?',
        choices: [
          'It makes binary search O(1) instead of O(log n)',
          'It prevents signed 32-bit integer overflow when `lo + hi` exceeds `INT_MAX`',
          'It works on unsorted arrays',
          'It avoids using division',
        ],
        answer: 1,
        why: 'When `lo` and `hi` are both near `1.5 × 10⁹`, `lo + hi` overflows a 32-bit signed integer into a negative number, causing an out-of-bounds crash.',
      },
      {
        question: 'Why is appending to a dynamic array (`Vec::push`, `list.append`) considered amortized O(1)?',
        choices: [
          'Arrays never resize in memory',
          'Doubling capacity makes total copy work across `n` pushes bounded by `2n`, averaging `< 2` writes per push',
          'Each push only grows capacity by 1 slot',
          'The OS maps infinite virtual RAM to every array',
        ],
        answer: 1,
        why: 'Geometric growth (`1 + 2 + 4 + … + n < 2n`) spreads occasional `O(n)` reallocations across exponentially more cheap `O(1)` pushes.',
      },
    ],
  },
  {
    id: 'arrays-two-pointers',
    step: '02',
    track: 'linear',
    trackLabel: 'Linear & Hashing',
    title: 'Arrays, Two Pointers & Sliding Windows',
    shortTitle: 'Arrays & Windows',
    subtitle: 'Collapse quadratic subarray scans into crisp O(n) single passes using opposite-end pointers, fast/slow pointers, prefix sums, and sliding windows.',
    readTime: '12 min',
    paper: '#dff7ec',
    analogyTitle: 'A glowing picture frame sliding across a wall of photos',
    analogy: 'To find the brightest 3 consecutive photos on a 1,000-photo wall, you do not re-add all 3 from scratch every step. Slide the frame right by one: subtract the photo that just left the left edge and add the new photo entering the right edge. Every photo enters once and leaves once—2 operations per step, forever.',
    summary: 'Whenever a problem asks about **contiguous subarrays, substrings, or sorted pairs**, brute force tries every `(left, right)` pair in `O(n²)`. Maintaining an incremental window invariant with `left` and `right` pointers cuts that to `O(n)` time and `O(1)` or `O(k)` space.',
    concepts: [
      {
        name: 'Fixed & Variable Sliding Window',
        plain: 'Expand `right` to include new elements; shrink `left` while the window violates a constraint.',
        detail: 'Because neither `left` nor `right` ever moves backward, the inner `while` loop executes at most `n` times across the ENTIRE run—so total work is strictly `O(n)`, not `O(n²)`.',
        complexity: 'O(n)',
      },
      {
        name: 'Opposite-End Two Pointers',
        plain: 'Start `L = 0` and `R = n - 1` on sorted data and eliminate one full row/column per step.',
        detail: 'In Two Sum II or Container With Most Water, moving the pointer that limits the answer discards impossible pairs safely without missing the optimum.',
        complexity: 'O(n) / O(1)',
      },
      {
        name: 'Prefix Sums',
        plain: 'Precompute `pref[i+1] = pref[i] + a[i]` so any range sum `[l..r]` answers in one subtraction.',
        detail: 'Combined with a hash map of seen prefix sums, you can count subarrays summing to `k` even when negative numbers break monotonic sliding windows!',
        complexity: 'O(1) query',
      },
      {
        name: 'Fast / Slow In-Place Compaction',
        plain: 'Use `read` to scan every item and `write` to overwrite kept items in place.',
        detail: 'Removes duplicates, filters zeros, or partitions arrays with zero extra heap allocations—critical in systems code and hot loops.',
        complexity: 'O(n) / O(1)',
      },
    ],
    examples: [
      {
        title: 'Longest Substring Without Repeating Characters (Variable Window)',
        goal: 'Find the maximum length of a contiguous substring with all unique characters in a single O(n) pass.',
        time: 'O(n)',
        space: 'O(min(n, Σ))',
        code: {
          python: `def length_of_longest_substring(s: str) -> int:
    last_seen: dict[str, int] = {}
    left = best = 0
    for right, ch in enumerate(s):
        if ch in last_seen and last_seen[ch] >= left:
            left = last_seen[ch] + 1
        last_seen[ch] = right
        best = max(best, right - left + 1)
    return best`,
          typescript: `function lengthOfLongestSubstring(s: string): number {
  const lastSeen = new Map<string, number>()
  let left = 0, best = 0
  for (let right = 0; right < s.length; right++) {
    const ch = s[right]
    const prev = lastSeen.get(ch)
    if (prev !== undefined && prev >= left) {
      left = prev + 1
    }
    lastSeen.set(ch, right)
    best = Math.max(best, right - left + 1)
  }
  return best
}`,
          go: `func lengthOfLongestSubstring(s string) int {
    lastSeen := make(map[rune]int)
    left, best := 0, 0
    for right, ch := range []rune(s) {
        if prev, ok := lastSeen[ch]; ok && prev >= left {
            left = prev + 1
        }
        lastSeen[ch] = right
        if cur := right - left + 1; cur > best {
            best = cur
        }
    }
    return best
}`,
          rust: `use std::collections::HashMap;

pub fn length_of_longest_substring(s: &str) -> usize {
    let mut last_seen: HashMap<char, usize> = HashMap::new();
    let (mut left, mut best) = (0usize, 0usize);
    for (right, ch) in s.chars().enumerate() {
        if let Some(&prev) = last_seen.get(&ch) {
            if prev >= left {
                left = prev + 1;
            }
        }
        last_seen.insert(ch, right);
        best = best.max(right - left + 1);
    }
    best
}`,
          cpp: `#include <algorithm>
#include <string>
#include <unordered_map>

int lengthOfLongestSubstring(const std::string& s) {
    std::unordered_map<char, int> lastSeen;
    int left = 0, best = 0;
    for (int right = 0; right < static_cast<int>(s.size()); ++right) {
        char ch = s[right];
        if (auto it = lastSeen.find(ch); it != lastSeen.end() && it->second >= left) {
            left = it->second + 1;
        }
        lastSeen[ch] = right;
        best = std::max(best, right - left + 1);
    }
    return best;
}`,
        },
        walkthrough: [
          'Track the last index where each character appeared in `lastSeen`.',
          'When `s[right]` was seen inside the current window (`prev >= left`), jump `left` directly to `prev + 1` instead of stepping one-by-one.',
          'Crucial guard: `prev >= left` ensures stale indices to the left of `left` never move `left` backward.',
          'Update `best` with the valid window length `right - left + 1`.',
        ],
      },
      {
        title: 'Subarray Sum Equals K (Prefix Sum + Hash Map for Negative Numbers)',
        goal: 'Count contiguous subarrays whose elements sum to `k`, even when negative numbers are present.',
        time: 'O(n)',
        space: 'O(n)',
        code: {
          python: `def subarray_sum(nums: list[int], k: int) -> int:
    counts = {0: 1}
    prefix = total = 0
    for x in nums:
        prefix += x
        total += counts.get(prefix - k, 0)
        counts[prefix] = counts.get(prefix, 0) + 1
    return total`,
          typescript: `function subarraySum(nums: number[], k: number): number {
  const counts = new Map<number, number>([[0, 1]])
  let prefix = 0, total = 0
  for (const x of nums) {
    prefix += x
    total += counts.get(prefix - k) ?? 0
    counts.set(prefix, (counts.get(prefix) ?? 0) + 1)
  }
  return total
}`,
          go: `func subarraySum(nums []int, k int) int {
    counts := map[int]int{0: 1}
    prefix, total := 0, 0
    for _, x := range nums {
        prefix += x
        total += counts[prefix-k]
        counts[prefix]++
    }
    return total
}`,
          rust: `use std::collections::HashMap;

pub fn subarray_sum(nums: &[i32], k: i32) -> i32 {
    let mut counts = HashMap::from([(0, 1)]);
    let (mut prefix, mut total) = (0, 0);
    for &x in nums {
        prefix += x;
        total += counts.get(&(prefix - k)).copied().unwrap_or(0);
        *counts.entry(prefix).or_insert(0) += 1;
    }
    total
}`,
          cpp: `#include <unordered_map>
#include <vector>

int subarraySum(const std::vector<int>& nums, int k) {
    std::unordered_map<int, int> counts{{0, 1}};
    int prefix = 0, total = 0;
    for (int x : nums) {
        prefix += x;
        if (auto it = counts.find(prefix - k); it != counts.end()) {
            total += it->second;
        }
        counts[prefix]++;
    }
    return total;
}`,
        },
        walkthrough: [
          'A subarray `(i..j]` sums to `k` if and only if `prefix[j] - prefix[i] == k`, i.e., `prefix[i] == prefix[j] - k`.',
          'Seed `counts[0] = 1` so any subarray starting at index `0` that equals `k` is counted immediately.',
          'Unlike sliding window, this works with negative numbers and zeros because it never assumes sums grow monotonically.',
        ],
      },
    ],
    caseStudy: {
      title: 'Real-Time API Rate Limiter & Rolling Error-Rate Alerting',
      context: 'An API gateway tracked error rates across the last 60 seconds of requests (up to 50,000 req/sec per edge node) to trip circuit breakers automatically.',
      numbers: ['50,000 req/s', '60s rolling window', 'O(1) per request', '0 GC pauses'],
      bottleneck: 'Storing raw timestamps in an array and filtering `ts > now - 60_000` on every request allocated megabytes of garbage per second and spiked tail latency during traffic bursts.',
      architectureFix: [
        'Replaced dynamic timestamp filtering with a fixed-size 60-bucket ring buffer (sliding window over 1-second buckets).',
        'Maintained a running `windowErrors` and `windowTotal` sum: advancing 1 second subtracts the expiring bucket and zeroes it in `O(1)`.',
        'Pre-allocated the 60-slot struct array once at startup so hot-path memory allocation dropped to literally 0 bytes.',
      ],
      outcome: 'Edge gateway memory stayed flat at 4 KB per route, p99 overhead dropped under 50 microseconds, and circuit breakers tripped cleanly during upstream brownouts.',
    },
    flawChallenge: {
      title: 'Using Sliding Window When Negative Numbers Exist',
      brokenScenario: 'Someone used a variable sliding window to find the longest subarray with sum `<= k`, assuming shrinking `left` always reduces `sum`.',
      brokenSnippet: `// Input: nums = [5, -4, 3], k = 2
let left = 0, sum = 0, best = 0
for (let right = 0; right < nums.length; right++) {
  sum += nums[right]
  while (sum > k) {
    sum -= nums[left++] // BUG when nums has negatives!
  }
  best = Math.max(best, right - left + 1)
}`,
      hint: 'Trace what happens at `right = 0` (`nums[0] = 5 > 2`): `left` skips `5`, so the valid window `[5, -4]` (sum = 1) is permanently lost!',
      whatBreaks: 'Sliding windows require **monotonicity**: expanding `right` must push the metric one way and shrinking `left` must push it the other. Negative numbers break monotonicity—a window that is currently `> k` could become `<= k` once a negative number arrives later.',
      productionFix: `// For arbitrary (positive + negative) numbers, use Prefix Sums + Monotonic Deque (or Hash Map for exact sum == k):
// Exact sum == k:
const firstIdx = new Map<number, number>([[0, -1]])
let prefix = 0, best = 0
for (let i = 0; i < nums.length; i++) {
  prefix += nums[i]
  if (firstIdx.has(prefix - k)) best = Math.max(best, i - firstIdx.get(prefix - k)!)
  if (!firstIdx.has(prefix)) firstIdx.set(prefix, i)
}`,
      takeaway: 'Before picking sliding window, always check the monotonicity rule: does shrinking `left` strictly move the window closer to valid? If negative numbers break it, switch to prefix sums.',
    },
    steps: [
      {title: 'Check whether the target is contiguous', body: 'Contiguous subarray/substring → sliding window or prefix sum. Non-contiguous subsequence → DP or sorting + two pointers.'},
      {title: 'Verify monotonicity', body: 'All non-negative values or character frequency constraints → sliding window. Negative numbers in sum constraints → prefix sums + hash map or deque.'},
      {title: 'Write the window invariant explicitly', body: 'State what must be true after the `while` shrink loop (e.g., "window has ≤ k distinct chars") before updating `best`.'},
      {title: 'Never slice inside the loop', body: '`arr.slice(left, right)` inside an `O(n)` loop secretly allocates `O(n)` per step, turning your window right back into `O(n²)`.'},
    ],
    tradeoffs: [
      {option: 'Sliding Window', bestFor: 'Contiguous subarrays/substrings with monotonic validity', watchOut: 'Fails silently when negative weights break monotonicity.'},
      {option: 'Prefix Sum + Hash Map', bestFor: 'Exact target sum `== k` or divisibility with negative numbers', watchOut: 'Uses `O(n)` extra space for prefix frequencies.'},
      {option: 'Opposite-End Pointers', bestFor: 'Sorted arrays (2Sum/3Sum), palindromes, trapped rainwater', watchOut: 'Requires sorted input (`O(n log n)` first) unless symmetry already holds.'},
    ],
    pitfalls: [
      'Forgetting `prev >= left` in jump-ahead sliding windows moves `left` backward and produces overcounted lengths.',
      'Forgetting to seed `prefixCounts[0] = 1` misses every valid subarray that starts at index `0`.',
      'Updating `best` inside the invalid state instead of after the `while` loop restores the invariant.',
    ],
    quizzes: [
      {
        question: 'Why is a variable sliding window with a `while` loop inside a `for` loop still `O(n)` time?',
        choices: [
          'Because `while` loops always run once',
          'Because `left` only moves forward (`0 → n`), so across the entire run both `left` and `right` take at most `2n` steps combined',
          'Because arrays are O(1) to slice',
          'Because JavaScript optimizes nested loops automatically',
        ],
        answer: 1,
        why: 'Each element enters the window once (when `right` passes it) and exits at most once (when `left` passes it), bounding total inner iterations by `n`.',
      },
      {
        question: 'Which technique correctly counts subarrays summing to `k` when the array contains negative integers?',
        choices: [
          'Variable sliding window shrinking whenever sum > k',
          'Sorting the array first and using two pointers',
          'Prefix sum + Hash Map counting occurrences of `prefix - k`',
          'Binary search on the unsorted array',
        ],
        answer: 2,
        why: 'Negative numbers break sliding window monotonicity and sorting destroys contiguous subarray order, whereas prefix sums preserve indices and handle any sign.',
      },
      {
        question: 'In `lengthOfLongestSubstring`, why do we check `lastSeen[ch] >= left` before updating `left`?',
        choices: [
          'To skip uppercase letters',
          'To ignore duplicates that appeared BEFORE the current window started so `left` never moves backward',
          'To ensure the map stays empty',
          'To save memory',
        ],
        answer: 1,
        why: 'If `"a"` appeared at index 0 and `left` already advanced to 4, seeing `"a"` again at index 6 must NOT pull `left` back to 1.',
      },
    ],
  },
  {
    id: 'hash-maps-stacks-queues',
    step: '03',
    track: 'linear',
    trackLabel: 'Linear & Hashing',
    title: 'Hash Maps, Stacks, Queues & Monotonic Deques',
    shortTitle: 'Hash Maps & Stacks',
    subtitle: 'Master O(1) hash tables under the hood, LIFO/FIFO workflows, and monotonic stacks that solve "next greater element" problems in linear time.',
    readTime: '12 min',
    paper: '#fff3d6',
    analogyTitle: 'Coat check tickets, pancake stacks, and tallest-building skylines',
    analogy: 'A hash map is a coat check: hand over your ticket number and the attendant walks straight to hook #42 without checking hooks 1–41. A stack is a pile of cafeteria trays (last in, first out). A monotonic stack keeps trays strictly sorted by size: whenever a bigger tray arrives, every smaller tray underneath it has finally met its match and gets popped for good.',
    summary: 'Hash maps deliver amortized `O(1)` lookup by hashing keys into array buckets. Stacks (`LIFO`) and queues (`FIFO`) control processing order—and **monotonic stacks/deques** eliminate redundant comparisons in range-min/max and span problems.',
    concepts: [
      {
        name: 'Hash Buckets & Load Factor',
        plain: 'Compute `bucket = hash(key) % capacity` and handle collisions via chaining or open addressing.',
        detail: 'When `size / capacity` crosses the load factor (~0.75), the table allocates 2× buckets and rehashes. Good hash functions (SipHash in Rust, SwissTable in Go/C++) defeat collision DoS attacks.',
        complexity: 'O(1) avg',
      },
      {
        name: 'Ring-Buffer Queue / Deque',
        plain: 'True `O(1)` push and pop at both ends using head/tail wrap-around indices.',
        detail: 'Use `collections.deque` (Python), `VecDeque` (Rust), `std::deque` (C++), or an index-pointer queue in JS/Go instead of `shift()`/`pop(0)` to avoid `O(n)` element shifting.',
        complexity: 'O(1)',
      },
      {
        name: 'Monotonic Stack',
        plain: 'Maintain elements in strictly increasing or decreasing order; pop whenever the new element breaks order.',
        detail: 'Solves Next Greater Element, Daily Temperatures, Stock Span, and Largest Rectangle in Histogram in `O(n)` because every element is pushed once and popped at most once.',
        complexity: 'O(n)',
      },
      {
        name: 'Sliding Window Max (Monotonic Deque)',
        plain: 'Keep a deque of candidate indices whose values decrease from front to back.',
        detail: 'Pop smaller values from the back (they can never win while the newer, larger value is in the window) and drop expired indices from the front. Front is always the window max in `O(1)`.',
        complexity: 'O(n)',
      },
    ],
    examples: [
      {
        title: 'Daily Temperatures (Monotonic Decreasing Stack)',
        goal: 'For each day, return how many days you must wait until a warmer temperature (or 0 if none).',
        time: 'O(n)',
        space: 'O(n)',
        code: {
          python: `def daily_temperatures(temps: list[int]) -> list[int]:
    ans = [0] * len(temps)
    stack: list[int] = []  # indices waiting for a warmer day
    for i, t in enumerate(temps):
        while stack and temps[stack[-1]] < t:
            prev = stack.pop()
            ans[prev] = i - prev
        stack.append(i)
    return ans`,
          typescript: `function dailyTemperatures(temps: number[]): number[] {
  const ans = new Array<number>(temps.length).fill(0)
  const stack: number[] = []
  for (let i = 0; i < temps.length; i++) {
    while (stack.length > 0 && temps[stack[stack.length - 1]] < temps[i]) {
      const prev = stack.pop()!
      ans[prev] = i - prev
    }
    stack.push(i)
  }
  return ans
}`,
          go: `func dailyTemperatures(temps []int) []int {
    ans := make([]int, len(temps))
    stack := make([]int, 0, len(temps))
    for i, t := range temps {
        for len(stack) > 0 && temps[stack[len(stack)-1]] < t {
            prev := stack[len(stack)-1]
            stack = stack[:len(stack)-1]
            ans[prev] = i - prev
        }
        stack = append(stack, i)
    }
    return ans
}`,
          rust: `pub fn daily_temperatures(temps: &[i32]) -> Vec<usize> {
    let mut ans = vec![0; temps.len()];
    let mut stack: Vec<usize> = Vec::with_capacity(temps.len());
    for (i, &t) in temps.iter().enumerate() {
        while let Some(&prev) = stack.last() {
            if temps[prev] < t {
                stack.pop();
                ans[prev] = i - prev;
            } else {
                break;
            }
        }
        stack.push(i);
    }
    ans
}`,
          cpp: `#include <vector>

std::vector<int> dailyTemperatures(const std::vector<int>& temps) {
    int n = static_cast<int>(temps.size());
    std::vector<int> ans(n, 0), stack;
    stack.reserve(n);
    for (int i = 0; i < n; ++i) {
        while (!stack.empty() && temps[stack.back()] < temps[i]) {
            int prev = stack.back();
            stack.pop_back();
            ans[prev] = i - prev;
        }
        stack.push_back(i);
    }
    return ans;
}`,
        },
        walkthrough: [
          'Store **indices** (not raw temperatures) on the stack so you can compute the distance `i - prev` immediately upon popping.',
          'Whenever today `temps[i]` is warmer than the day on top of the stack, today is the FIRST warmer day for that stacked day.',
          'Any index remaining on the stack at the end has no warmer future day, so its pre-filled `0` is already right.',
        ],
      },
      {
        title: 'Valid Balanced Brackets (LIFO Stack)',
        goal: 'Validate nested delimiters `()[]{}` in one pass, catching mismatched types and unclosed openers.',
        time: 'O(n)',
        space: 'O(n)',
        code: {
          python: `def is_valid_brackets(s: str) -> bool:
    pairs = {')': '(', ']': '[', '}': '{'}
    stack: list[str] = []
    for ch in s:
        if ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
        else:
            stack.append(ch)
    return not stack`,
          typescript: `function isValidBrackets(s: string): boolean {
  const pairs: Record<string, string> = {')': '(', ']': '[', '}': '{'}
  const stack: string[] = []
  for (const ch of s) {
    if (ch in pairs) {
      if (stack.pop() !== pairs[ch]) return false
    } else {
      stack.push(ch)
    }
  }
  return stack.length === 0
}`,
          go: `func isValidBrackets(s string) bool {
    pairs := map[rune]rune{')': '(', ']': '[', '}': '{'}
    stack := make([]rune, 0, len(s))
    for _, ch := range s {
        if open, isClose := pairs[ch]; isClose {
            if len(stack) == 0 || stack[len(stack)-1] != open {
                return false
            }
            stack = stack[:len(stack)-1]
        } else {
            stack = append(stack, ch)
        }
    }
    return len(stack) == 0
}`,
          rust: `pub fn is_valid_brackets(s: &str) -> bool {
    let mut stack = Vec::new();
    for ch in s.chars() {
        match ch {
            '(' | '[' | '{' => stack.push(ch),
            ')' => if stack.pop() != Some('(') { return false; },
            ']' => if stack.pop() != Some('[') { return false; },
            '}' => if stack.pop() != Some('{') { return false; },
            _ => {}
        }
    }
    stack.is_empty()
}`,
          cpp: `#include <string>
#include <unordered_map>
#include <vector>

bool isValidBrackets(const std::string& s) {
    static const std::unordered_map<char, char> pairs{{')', '('}, {']', '['}, {'}', '{'}};
    std::vector<char> stack;
    for (char ch : s) {
        if (auto it = pairs.find(ch); it != pairs.end()) {
            if (stack.empty() || stack.back() != it->second) return false;
            stack.pop_back();
        } else {
            stack.push_back(ch);
        }
    }
    return stack.empty();
}`,
        },
        walkthrough: [
          'The most recently opened bracket must be the first one closed—exact LIFO stack behavior.',
          'On every closing bracket, check both stack emptiness (handles stray `")"`) and exact top match.',
          'At the end, `stack.is_empty()` catches unclosed openers like `"((("`.',
        ],
      },
    ],
    caseStudy: {
      title: 'Surviving a Hash-Flooding DoS Attack on a Public API',
      context: 'An HTTP server parsed incoming JSON query parameters into a C++ `std::unordered_map` using a deterministic non-salted hash function.',
      numbers: ['65,000 crafted keys', '1 bucket collision', '100% CPU spike', 'SipHash / randomized seed'],
      bottleneck: 'An attacker pre-computed 65,000 keys that all hashed to bucket #0. Every `insert` walked a 65,000-node chain, turning `O(n)` request parsing into `O(n²)` and pegging all 32 cores with tiny 1 MB payloads.',
      architectureFix: [
        'Switched untrusted-input maps to a keyed/randomized hash function (SipHash / random per-process seed) so attackers cannot predict bucket collisions.',
        'Capped maximum request parameter keys at 500 at the reverse proxy layer.',
        'Adopted flat open-addressing hash tables (SwissTable / Abseil `flat_hash_map`) for internal hot paths to slash cache misses.',
      ],
      outcome: 'Malicious payloads dropped from 18 seconds of CPU down to 1.2 ms, completely neutralizing hash-flooding DoS.',
    },
    flawChallenge: {
      title: 'The Mutable Key That Vanishes Inside a Hash Map',
      brokenScenario: 'A developer keys a lookup cache by a mutable object or relies on `shift()` to drain a 100,000-item BFS queue.',
      brokenSnippet: `// Draining a 100k-item job queue in JS/TS
const queue = [...initialJobs]
while (queue.length > 0) {
  const job = queue.shift()! // O(n) every single dequeue!
  process(job)
}`,
      hint: 'What happens to indices `1..99,999` in memory every time you remove index `0` from a contiguous array?',
      whatBreaks: '`queue.shift()` copies every remaining element one slot to the left. Draining `100,000` jobs performs `~5 billion` element moves (`O(n²)`), stalling the worker thread.',
      productionFix: `// O(1) amortized head-pointer queue (or ring buffer / deque)
const queue = [...initialJobs]
let head = 0
while (head < queue.length) {
  const job = queue[head++]
  process(job)
  if (head > 4096 && head * 2 >= queue.length) {
    queue.splice(0, head)
    head = 0
  }
}`,
      takeaway: 'Never use array `shift()` or Python `list.pop(0)` as a queue on large inputs—use a real deque, ring buffer, or advancing head index.',
    },
    steps: [
      {title: 'Reach for a Hash Map when you need O(1) membership or counting', body: 'Frequency counts, deduplication, grouping anagrams, and complement lookups all collapse from `O(n²)` to `O(n)`.'},
      {title: 'Reach for a Stack for nesting, undo, or "nearest previous/next greater"', body: 'Store indices on monotonic stacks whenever you need distances or rectangle widths.'},
      {title: 'Use a real O(1) Deque for BFS and sliding-window min/max', body: 'Check your language standard library: `collections.deque`, `VecDeque`, `std::deque`, or a ring buffer.'},
      {title: 'Guard untrusted hash keys', body: 'Use randomized hash seeds (default in Rust, Python, Go) and bound input sizes at API boundaries.'},
    ],
    tradeoffs: [
      {option: 'Hash Map (Unordered)', bestFor: 'O(1) exact lookups, counting, caching, grouping', watchOut: 'No sorted range queries (`BETWEEN`), higher memory overhead than arrays.'},
      {option: 'Sorted Array / TreeMap', bestFor: 'Range queries, predecessor/successor, ordered iteration', watchOut: 'O(log n) per lookup/update instead of O(1).'},
      {option: 'Monotonic Stack / Deque', bestFor: 'Next greater/smaller element, rolling window min/max in O(n)', watchOut: 'Only tracks extrema—cannot query arbitrary medians (use two heaps for median).'},
    ],
    pitfalls: [
      'Mutating a key after inserting it into a hash map changes its hash, making the entry unreachable forever.',
      'Forgetting to check `stack.length > 0` before peeking or popping on closing delimiters or monotonic pops.',
      'Using `Object` instead of `Map` in JavaScript for untrusted string keys—keys like `"__proto__"` or `"constructor"` can collide with prototype properties.',
    ],
    quizzes: [
      {
        question: 'In Daily Temperatures, why do we push array **indices** instead of raw temperature values onto the monotonic stack?',
        choices: [
          'Indices take less memory than numbers',
          'You can look up `temps[idx]` AND compute the waiting distance `i - idx` in O(1)',
          'Stacks cannot hold temperatures',
          'It sorts the temperatures in place',
        ],
        answer: 1,
        why: 'Storing indices gives you both the value (`temps[idx]`) and the exact position needed to write `ans[idx] = i - idx`.',
      },
      {
        question: 'What happens to a hash table when its load factor exceeds ~0.75?',
        choices: [
          'It rejects all new inserts',
          'It allocates a larger bucket array (usually 2×) and rehashes existing entries to keep lookups O(1)',
          'It converts itself into a binary search tree permanently',
          'It deletes the oldest keys automatically',
        ],
        answer: 1,
        why: 'Rehashing into a larger table keeps average chain length / probe length small so lookups remain amortized `O(1)`.',
      },
      {
        question: 'Why is `queue.shift()` dangerous in a BFS loop over 100,000 graph nodes?',
        choices: [
          'It visits nodes in DFS order',
          'Each `shift()` moves all remaining elements left in `O(n)`, turning an `O(V + E)` BFS into `O(V²)`',
          'It skips visited nodes',
          'It leaks memory permanently',
        ],
        answer: 1,
        why: 'Removing from index 0 of a contiguous array shifts every trailing item, destroying linear-time queue performance.',
      },
    ],
  },
]
