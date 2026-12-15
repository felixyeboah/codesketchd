import {Command} from './Workbench'
import Counter from './Counter'

export const csharpFiles: [string, string][] = [
  ['src/Program.cs', 'Start here. Top-level statements print the café receipt by default and dispatch test, menu and orders modes.'],
  ['Cafe.csproj', 'SDK-style .NET project file targeting net8.0 with Nullable and ImplicitUsings enabled—zero external NuGet packages needed.'],
  ['src/Sale.cs', 'Defines the immutable Order record, the IRepository contract, and Sale.Place() so pricing stays decoupled from storage.'],
  ['src/MemoryRepo.cs', 'Thread-safe in-memory IRepository backed by a List<Order>. Ticket #1 maps to index 0, and missing IDs return null cleanly.'],
  ['src/Tests.cs', 'Self-contained unit tests verifying both saved receipts and missing-order null lookups with zero extra frameworks.'],
  ['src/MenuService.cs', 'Minimal HttpListener service on port 8081 using a switch expression to serve GET /tea (250 cents) and GET /ready.'],
  ['src/OrdersService.cs', 'HttpListener service on port 8080 with cup validation (1–5), a 2-second HttpClient timeout to Menu, and 200/201/400/404/503 replies.'],
]

export function CSharpProjectStage({level}: {level: number}) {
  if (level === 0) {
    return <>
      <Counter level={0}/>
      <h2>Start with one clean .NET folder</h2>
      <p>Install <a href="https://git-scm.com/downloads" target="_blank" rel="noreferrer">Git</a> and the <a href="https://dotnet.microsoft.com/en-us/download" target="_blank" rel="noreferrer">.NET 8 SDK or newer</a>. Unzip <code>cafe-csharp.zip</code> and run your first receipt straight from the terminal—zero NuGet packages required.</p>
      <Command label="Check .NET and print a receipt">{'git --version\ndotnet --version\ndotnet run'}</Command>
      <p><code>dotnet run</code> reads <code>Cafe.csproj</code>, compiles every <code>.cs</code> file under <code>src/</code> and runs the top-level statements in <code>src/Program.cs</code>. Look for <code>2 teas for 500 cents</code>.</p>
      <Command label="Save your first Git commit">{'git init\ngit add .gitignore README.md Cafe.csproj src\ngit commit -m "Serve three teas"'}</Command>
    </>
  }
  if (level === 1) {
    return <>
      <Counter level={1}/>
      <h2>Give the counter a storage contract</h2>
      <p>In <code>src/Sale.cs</code>, <code>interface IRepository</code> declares <code>Save(Order order)</code> and <code>Find(int id)</code>. <code>MemoryRepo : IRepository</code> satisfies that contract with a <code>List&lt;Order&gt;</code> and returns <code>Order?</code> (<code>null</code>) when a receipt ID does not exist. Passing the store into <code>Sale.Place()</code> is dependency injection.</p>
      <Command label="Run the unit tests">{'dotnet run -- test'}</Command>
      <p>The tests verify that saving an order returns ID <code>1</code> with total <code>500</code> cents and that asking an empty store for receipt <code>#1</code> returns <code>null</code>. Try changing <code>500</code> to <code>501</code> in <code>src/Tests.cs</code>, watch the assertion fail, then restore <code>500</code>.</p>
    </>
  }
  return <>
    <Counter level={2}/>
    <h2>Run Menu and Orders as two .NET services</h2>
    <p>Menu (port <code>8081</code>) owns drink prices. Orders (port <code>8080</code>) validates cup counts, fetches the tea price with a 2-second <code>HttpClient</code> timeout, and saves receipts through <code>IRepository</code>. If Menu goes offline, Orders catches the failure and returns <code>503 Menu unavailable</code> without wasting an order ID.</p>
    <Command label="Terminal 1 · Menu service">{'dotnet run -- menu'}</Command>
    <Command label="Terminal 2 · Orders service">{'dotnet run -- orders'}</Command>
    <Command label="Terminal 3 · Read price, then place & look up an order">{'curl -i http://127.0.0.1:8081/tea\ncurl -i -X POST http://127.0.0.1:8080/orders\ncurl -i http://127.0.0.1:8080/orders/1'}</Command>
    <p>Stop Menu with <kbd>Ctrl+C</kbd> in Terminal 1 and repeat the <code>POST</code>. You should see <code>503 Menu unavailable</code> while <code>GET /orders/1</code> still returns <code>200 OK</code>. Restart Menu and place another order—it receives ID <code>2</code>.</p>
  </>
}
