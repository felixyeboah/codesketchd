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
    <Counter level={2}/>
    <h2>Run Menu and Orders as two native Zig services</h2>
    <p>Menu (port <code>8081</code>) owns drink prices. Orders (port <code>8080</code>) connects to Menu with <code>std.net.tcpConnectToAddress</code>, parses the price, and saves receipts into <code>MemoryRepo</code>. If Menu is offline, Orders returns <code>503 Menu unavailable</code> without consuming an order ID.</p>
    <Command label="Terminal 1 · Menu service">{'zig build run -- menu'}</Command>
    <Command label="Terminal 2 · Orders service">{'zig build run -- orders'}</Command>
    <Command label="Terminal 3 · Read price, then place an order">{'curl -i http://127.0.0.1:8081/tea\ncurl -i -X POST http://127.0.0.1:8080/orders'}</Command>
    <p>Stop Menu with <kbd>Ctrl+C</kbd> in Terminal 1 and repeat the <code>POST</code>. You should see <code>503 Menu unavailable</code>. Restart Menu and place another order—it receives ID <code>2</code>.</p>
  </>
}
