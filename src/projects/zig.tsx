import {Command} from './Workbench'
import Counter from './Counter'

export const zigFiles: [string, string][] = [
  ['src/main.zig', 'Start here. Uses GeneralPurposeAllocator with defer deinit() to print the café receipt or dispatch menu and orders modes.'],
  ['build.zig', 'Zig build script defining the cafe executable, zig build run, and zig build test—zero external packages needed.'],
  ['src/sale.zig', 'Defines the Order struct and generic placeOrder(repo: anytype, ...) so pricing stays decoupled from storage.'],
  ['src/memory_repo.zig', 'In-memory repository backed by std.ArrayList(Order) with explicit std.mem.Allocator ownership and ?Order lookups.'],
  ['src/tests.zig', 'Built-in Zig test blocks using std.testing.allocator, which automatically fails the test if any memory leaks.'],
  ['src/arena_batch.zig', 'Stage 3 capstone. Processes 10,000 orders using a single std.heap.ArenaAllocator and frees every byte at once with defer arena.deinit().'],
]

export function ZigProjectStage({level}: {level: number}) {
  if (level === 0) {
    return <>
      <Counter level={0}/>
      <h2>Start with one clean Zig folder</h2>
      <p>Install <a href="https://git-scm.com/downloads" target="_blank" rel="noreferrer">Git</a> and <a href="https://ziglang.org/download/" target="_blank" rel="noreferrer">Zig 0.14</a>. Unzip <code>cafe-zig.zip</code> and build your first native receipt executable with <code>zig build run</code>.</p>
      <Command label="Check Zig and print a receipt">{'git --version\nzig version\nzig build run'}</Command>
      <p><code>zig build run</code> compiles <code>src/main.zig</code> via <code>build.zig</code> and prints <code>2 teas for 500 cents</code>.</p>
      <Command label="Save your first Git commit">{'git init\ngit add .gitignore README.md build.zig src\ngit commit -m "Serve three teas"'}</Command>
    </>
  }
  if (level === 1) {
    return <>
      <Counter level={1}/>
      <h2>Give the counter an allocator-backed store</h2>
      <p>In <code>src/memory_repo.zig</code>, <code>MemoryRepo</code> takes an explicit <code>std.mem.Allocator</code> and stores orders in a <code>std.ArrayList(Order)</code>. <code>find(id)</code> returns an optional <code>?Order</code> (<code>null</code> when missing). Tests use <code>std.testing.allocator</code>, which fails automatically if you forget <code>defer repo.deinit()</code>.</p>
      <Command label="Run the leak-checked unit tests">{'zig build test'}</Command>
      <p>Try commenting out <code>defer repo.deinit();</code> in <code>src/tests.zig</code> and run <code>zig build test</code> to watch Zig catch the memory leak immediately, then restore it.</p>
    </>
  }
  return <>
    <h2>Arenas, comptime &amp; one-flag cross-compilation</h2>
    <p>Zig’s superpower is explicit control with zero hidden allocations, zero macros, and a built-in cross-compiler. Because <code>MemoryRepo</code> accepts <em>any</em> <code>std.mem.Allocator</code>, the included <code>src/arena_batch.zig</code> swaps in a fast <code>ArenaAllocator</code> to process 10,000 orders and frees every allocation in one <code>O(1)</code> <code>defer arena.deinit()</code> call.</p>
    <Command label="Run leak tests, arena batch, ReleaseFast & cross-compile">{'zig build test\nzig build run -- batch\nzig build -Doptimize=ReleaseFast\nls -lh zig-out/bin/cafe\nzig build -Doptimize=ReleaseSmall -Dtarget=x86_64-linux-musl'}</Command>
    <p>Inspect <code>src/arena_batch.zig</code> below in the file explorer, and notice how tiny the resulting <code>ReleaseSmall</code> static binary is with zero hidden runtime. Want to explore networked microservices instead? Head over to the <a href="/go/projects/advanced">Go microservices track</a>.</p>
  </>
}
