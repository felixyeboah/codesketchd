import {Command} from './Workbench'
import Counter from './Counter'

export const cppFiles: [string, string][] = [
  ['src/main.cpp', 'Start here. Prints the café receipt by default and dispatches test, menu, and orders modes using std::string_view.'],
  ['CMakeLists.txt', 'Modern CMake 3.20 configuration targeting C++23 with zero external library dependencies.'],
  ['src/sale.hpp', 'Defines the Order struct, the abstract Repository interface, and place_order() so pricing stays decoupled from storage.'],
  ['src/memory_repo.hpp', 'Thread-safe in-memory Repository backed by std::vector<Order> and std::mutex. Missing IDs return std::nullopt.'],
  ['src/tests.hpp', 'Self-contained unit tests verifying saved receipts and missing-order std::nullopt lookups with zero extra frameworks.'],
  ['src/menu_service.hpp', 'Minimal POSIX socket HTTP server on port 8081 serving GET /tea (250 cents) and 404 for unknown routes.'],
  ['src/orders_service.hpp', 'HTTP server on port 8080 with a 2-second socket timeout to Menu, returning 201 Created, 200 OK, or 503 Menu unavailable.'],
]

export function CppProjectStage({level}: {level: number}) {
  if (level === 0) {
    return <>
      <Counter level={0}/>
      <h2>Start with one clean C++23 folder</h2>
      <p>Install <a href="https://git-scm.com/downloads" target="_blank" rel="noreferrer">Git</a> and a C++23 compiler (<a href="https://gcc.gnu.org/" target="_blank" rel="noreferrer">GCC 13+</a> or <a href="https://clang.llvm.org/" target="_blank" rel="noreferrer">Clang 17+</a>). Unzip <code>cafe-cpp.zip</code> and compile your first receipt straight from the terminal—zero external dependencies required.</p>
      <Command label="Compile and print a receipt">{'git --version\ng++ --version\ng++ -std=c++23 -Wall -Wextra -Isrc src/main.cpp -o cafe\n./cafe'}</Command>
      <p>The compiler builds a native executable <code>cafe</code> from <code>src/main.cpp</code>. Look for <code>2 teas for 500 cents</code>.</p>
      <Command label="Save your first Git commit">{'git init\ngit add .gitignore README.md CMakeLists.txt src\ngit commit -m "Serve three teas"'}</Command>
    </>
  }
  if (level === 1) {
    return <>
      <Counter level={1}/>
      <h2>Give the counter a storage contract</h2>
      <p>In <code>src/sale.hpp</code>, <code>struct Repository</code> declares pure virtual methods <code>save(const Order&amp;)</code> and <code>find(int id)</code>. <code>MemoryRepo</code> implements them with a <code>std::vector&lt;Order&gt;</code> guarded by <code>std::mutex</code> and returns <code>std::optional&lt;Order&gt;</code> so missing receipts return <code>std::nullopt</code>.</p>
      <Command label="Run the unit tests">{'./cafe test'}</Command>
      <p>The tests verify that saving an order returns ID <code>1</code> with total <code>500</code> cents and that asking an empty store for receipt <code>#1</code> returns <code>std::nullopt</code>. Try changing <code>500</code> to <code>501</code> in <code>src/tests.hpp</code>, rebuild, watch the test throw, then restore <code>500</code>.</p>
    </>
  }
  return <>
    <Counter level={2}/>
    <h2>Run Menu and Orders as two native C++ services</h2>
    <p>Menu (port <code>8081</code>) owns drink prices. Orders (port <code>8080</code>) fetches the tea price over TCP with a 2-second <code>SO_RCVTIMEO</code> timeout and saves receipts through <code>Repository</code>. If Menu goes offline, Orders catches the failure and returns <code>503 Menu unavailable</code> without wasting an order ID.</p>
    <Command label="Terminal 1 · Menu service">{'./cafe menu'}</Command>
    <Command label="Terminal 2 · Orders service">{'./cafe orders'}</Command>
    <Command label="Terminal 3 · Read price, then place & look up an order">{'curl -i http://127.0.0.1:8081/tea\ncurl -i -X POST http://127.0.0.1:8080/orders\ncurl -i http://127.0.0.1:8080/orders/1'}</Command>
    <p>Stop Menu with <kbd>Ctrl+C</kbd> in Terminal 1 and repeat the <code>POST</code>. You should see <code>503 Menu unavailable</code> while <code>GET /orders/1</code> still returns <code>200 OK</code>. Restart Menu and place another order—it receives ID <code>2</code>.</p>
  </>
}
