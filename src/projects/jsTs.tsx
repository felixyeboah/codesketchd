import {Command} from './Workbench'
import Counter from './Counter'

export const jsFiles: [string, string][] = [
  ['src/cafe.mjs', 'Start here. A tiny ES module script that multiplies cups by whole cents and logs the café receipt.'],
  ['package.json', 'Sets "type": "module" so Node treats .mjs/.js files as ES modules and lists npm scripts for every stage.'],
  ['src/sale.mjs', 'Holds the order calculation. place() takes any repository object with a save(order) method—dependency injection in plain JavaScript.'],
  ['src/memory.mjs', 'In-memory repository storing orders in an array. Ticket #1 maps to index 0, and out-of-range IDs return null cleanly.'],
  ['tests/orders.test.mjs', 'Uses Node’s built-in node:test runner—zero extra packages needed. Each test creates a fresh MemoryRepo so tests stay isolated.'],
  ['src/menu.mjs', 'Minimal node:http service listening on port 8081. Only Menu knows the price of tea (250 cents).'],
  ['src/orders.mjs', 'Listens on port 8080, validates cup counts (1–5), fetches the price from Menu with a 2-second AbortSignal.timeout, and returns 201 or 503.'],
]

export const tsFiles: [string, string][] = [
  ['src/cafe.ts', 'Start here. Explicit number annotations check the cup count and price before printing the receipt.'],
  ['tsconfig.json', 'Enables strict mode and erasableSyntaxOnly so Node 22+ can execute .ts files directly while tsc checks every type.'],
  ['package.json', 'Declares ES modules and convenient scripts for running the CLI, unit tests, and both microservices.'],
  ['src/sale.ts', 'Defines the readonly Order and Repository interfaces. place() depends only on the Repository contract, not on how orders are stored.'],
  ['src/memory.ts', 'Implements Repository with a private rows array. TypeScript verifies save() and find() signatures at compile time.'],
  ['tests/orders.test.ts', 'Runs with Node’s built-in node:test runner, checking both saved receipts and missing-order null lookups.'],
  ['src/menu.ts', 'Typed node:http service on port 8081 serving GET /tea and GET /ready.'],
  ['src/orders.ts', 'Typed node:http service on port 8080 with IncomingMessage body parsing, 1–5 cup validation, 2-second timeout fetch, and 200/201/400/404/503 responses.'],
]

export function NodeProjectStage({level, ts}: {level: number, ts: boolean}) {
  const run = ts ? 'node --experimental-strip-types ' : 'node '
  const ext = ts ? 'ts' : 'mjs'
  if (level === 0) {
    return <>
      <Counter level={0}/>
      <h2>Start with one clean Node folder</h2>
      <p>Install <a href="https://git-scm.com/downloads" target="_blank" rel="noreferrer">Git</a> and <a href="https://nodejs.org/" target="_blank" rel="noreferrer">Node.js 22 or newer</a>. Unzip <code>cafe-{ts ? 'typescript' : 'javascript'}.zip</code> and run your first receipt straight from the terminal—zero npm dependencies to install.</p>
      <Command label="Check Node and print a receipt">{`git --version\nnode --version\n${run}src/cafe.${ext}`}</Command>
      <p>{ts
        ? <>Node 22+ strips erasable TypeScript annotations directly with <code>--experimental-strip-types</code>, while <code>tsconfig.json</code> keeps strict type-checking ready for your editor or <code>tsc --noEmit</code>.</>
        : <>The <code>.mjs</code> extension and <code>"type": "module"</code> in <code>package.json</code> turn on modern ES module <code>import</code> and <code>export</code> syntax cleanly.</>} Look for <code>2 teas for 500 cents</code>.</p>
      <Command label="Save your first Git commit">{`git init\ngit add .gitignore README.md package.json ${ts ? 'tsconfig.json ' : ''}src tests\ngit commit -m "Serve three teas"`}</Command>
    </>
  }
  if (level === 1) {
    return <>
      <Counter level={1}/>
      <h2>Give the counter a storage contract</h2>
      <p>{ts
        ? <>In <code>src/sale.ts</code>, <code>interface Repository</code> declares <code>save(order: Order): number</code> and <code>find(id: number): Order | null</code>. <code>MemoryRepo implements Repository</code> proves at compile time that both methods match.</>
        : <>In <code>src/sale.mjs</code>, <code>place(repo, cups, price)</code> only expects <code>repo.save(order)</code>. Passing <code>new MemoryRepo()</code> keeps pricing logic decoupled from where receipts live.</>} Passing the store into <code>place()</code> is dependency injection.</p>
      <Command label="Run unit tests with Node’s built-in runner">{`${run}--test`}</Command>
      <p>Node’s built-in <code>node:test</code> runner finds <code>tests/orders.test.{ext}</code> automatically—no Jest or Vitest setup needed to verify your business rules. Try changing the expected total from <code>500</code> to <code>501</code>, watch the failure point to the exact assertion, then restore <code>500</code>.</p>
    </>
  }
  if (!ts) {
    return <>
      <h2>Wire your modules into an interactive browser board</h2>
      <p>JavaScript’s true home is the browser. Because <code>src/sale.mjs</code> and <code>src/memory.mjs</code> are pure ES modules with zero Node-only imports, you can load them straight inside an HTML page with <code>&lt;script type="module"&gt;</code> and persist orders in <code>localStorage</code>—no backend or build step needed.</p>
      <Command label="Save as board.html in cafe-javascript/">{`<!doctype html>
<meta charset="utf-8" />
<title>Sketch Café · Live Order Board</title>
<body style="font-family:system-ui;max-width:520px;margin:2rem auto;padding:0 1rem">
  <h1>Sketch Café Order Board</h1>
  <form id="order-form">
    <input id="cups" type="number" min="1" max="5" value="2" required />
    <button>Add tea order ($2.50/cup)</button>
  </form>
  <p id="summary"></p>
  <ul id="list"></ul>
  <script type="module">
    import { MemoryRepo } from './src/memory.mjs'
    import { place } from './src/sale.mjs'
    const KEY = 'sketch-cafe-board'
    const repo = new MemoryRepo()
    for (const saved of JSON.parse(localStorage.getItem(KEY) || '[]')) repo.save(saved)
    const render = () => {
      const rows = JSON.parse(localStorage.getItem(KEY) || '[]')
      const total = rows.reduce((n, r) => n + r.total, 0)
      document.getElementById('summary').textContent = rows.length + ' orders · ' + total + ' cents'
      document.getElementById('list').innerHTML = rows.map((r, i) => '<li>Order #' + (i + 1) + ' — ' + r.cups + ' tea(s) (' + r.total + '¢)</li>').join('')
    }
    document.getElementById('order-form').addEventListener('submit', e => {
      e.preventDefault()
      const cups = Number(document.getElementById('cups').value)
      const id = place(repo, cups, 250)
      const rows = JSON.parse(localStorage.getItem(KEY) || '[]')
      rows.push(repo.find(id))
      localStorage.setItem(KEY, JSON.stringify(rows))
      render()
    })
    render()
  </script>
</body>`}</Command>
      <Command label="Serve locally and open in your browser">{'npx serve . -l 3000\n# then visit http://localhost:3000/board.html'}</Command>
      <p>Notice how the exact same tested <code>place()</code> and <code>MemoryRepo</code> functions now drive live UI state and survive page refreshes. Want to try server-side microservices instead? Jump over to the <a href="/go/projects/advanced">Go microservices track</a>.</p>
    </>
  }
  return <>
    <Counter level={2}/>
    <h2>Share one strict contract across Menu and Orders</h2>
    <p>TypeScript’s superpower is turning wire formats into compiler-checked contracts. Menu (port <code>8081</code>) owns drink prices, while Orders (port <code>8080</code>) validates untrusted request bodies (<code>1–5</code> cups), calls Menu with <code>AbortSignal.timeout(2000)</code>, and narrows every response into strict <code>201</code>, <code>400</code>, or <code>503</code> outcomes.</p>
    <Command label="Verify strict types before running">{'npx tsc --noEmit'}</Command>
    <Command label="Terminal 1 · Menu service">{`${run}src/menu.${ext}`}</Command>
    <Command label="Terminal 2 · Orders service">{`${run}src/orders.${ext}`}</Command>
    <Command label="Terminal 3 · Test valid, invalid, and offline calls">{'curl -i -X POST http://127.0.0.1:8080/orders\ncurl -i -X POST -d 9 http://127.0.0.1:8080/orders\ncurl -i http://127.0.0.1:8080/orders/1'}</Command>
    <p>Stop Menu with <kbd>Ctrl+C</kbd> in Terminal 1 and repeat the first <code>POST</code>. Orders returns <code>503 Menu unavailable</code> without wasting an order ID, while <code>GET /orders/1</code> stays <code>200 OK</code>.</p>
  </>
}
