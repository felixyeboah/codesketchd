import {Command} from './Workbench'
import Counter from './Counter'

export const zigFiles: [string, string][] = [
  ['src/main.zig', 'Start here. Uses GeneralPurposeAllocator with defer deinit() to print the café receipt or dispatch menu and orders modes.'],
  ['build.zig', 'Zig build script defining the cafe executable, zig build run, and zig build test—zero external packages needed.'],
  ['src/sale.zig', 'Defines the Order struct and generic placeOrder(repo: anytype, ...) so pricing stays decoupled from storage.'],
  ['src/memory_repo.zig', 'In-memory repository backed by std.ArrayList(Order) with explicit std.mem.Allocator ownership and ?Order lookups.'],
  ['src/tests.zig', 'Built-in Zig test blocks using std.testing.allocator, which automatically fails the test if any memory leaks.'],
  ['src/menu_service.zig', 'Minimal std.net TCP HTTP server on port 8081 serving GET /tea (250 cents) and 404 for unknown paths.'],
  ['src/orders_service.zig', 'HTTP server on port 8080 calling Menu over std.net, returning 201 Created or 503 Menu unavailable without wasting an ID.'],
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
    <p>Zig’s superpower is explicit control with zero hidden allocations, zero macros, and a built-in cross-compiler. Because <code>MemoryRepo</code> accepts <em>any</em> <code>std.mem.Allocator</code>, you can swap in a fast <code>ArenaAllocator</code> for batch jobs and free every single allocation in one O(1) call.</p>
    <Command label="Swap in an ArenaAllocator for instant bulk cleanup">{`var arena = std.heap.ArenaAllocator.init(std.heap.page_allocator);
defer arena.deinit(); // frees every order in the batch at once!

var repo = MemoryRepo.init(arena.allocator());
for (0..10_000) |_| {
    _ = try sale.placeOrder(&repo, 2, 250);
}`}</Command>
    <p>Next, build an optimized static binary—and even cross-compile for Linux straight from macOS or Windows with zero Docker containers or extra toolchains:</p>
    <Command label="Verify leaks, build ReleaseFast & cross-compile">{'zig build test\nzig build -Doptimize=ReleaseFast\nls -lh zig-out/bin/cafe\nzig build -Doptimize=ReleaseSmall -Dtarget=x86_64-linux-musl'}</Command>
    <p>Notice how tiny the resulting executable is with <code>ReleaseSmall</code> and zero hidden runtime. Want to explore networked microservices instead? Head over to the <a href="/go/projects/advanced">Go microservices track</a>.</p>
  </>
}
