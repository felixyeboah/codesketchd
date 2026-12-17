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
    <h2>Multi-threaded native engine &amp; -O3 benchmarks</h2>
    <p>Modern C++23 shines where raw speed, deterministic RAII cleanup, and predictable memory matter—engines, databases, and low-latency native tools. Because <code>MemoryRepo</code> already guards its <code>std::vector&lt;Order&gt;</code> with <code>std::mutex</code>, multiple OS threads can process thousands of orders concurrently with zero external dependencies.</p>
    <Command label="Save as bench.cpp and benchmark 4 worker threads">{`#include <chrono>
#include <iostream>
#include <thread>
#include <vector>
#include "memory_repo.hpp"
#include "sale.hpp"

int main() {
    MemoryRepo repo;
    auto start = std::chrono::steady_clock::now();
    std::vector<std::thread> workers;
    for (int w = 0; w < 4; ++w) {
        workers.emplace_back([&repo] {
            for (int i = 0; i < 25'000; ++i) place_order(repo, 2, 250);
        });
    }
    for (auto& t : workers) t.join();
    auto us = std::chrono::duration_cast<std::chrono::microseconds>(
        std::chrono::steady_clock::now() - start).count();
    auto last = repo.find(100'000);
    std::cout << "100,000 orders in " << us << " µs · last=" << (last ? last->total : -1) << "\\n";
}`}</Command>
    <Command label="Compile with -O3 and run">{'g++ -std=c++23 -O3 -pthread -Isrc bench.cpp -o bench && ./bench'}</Command>
    <p>Compare debug (<code>-O0</code>) vs optimized (<code>-O3</code>) timings to see the optimizer inline RAII wrappers down to tight machine code. Looking for networked microservices instead? Check out the <a href="/go/projects/advanced">Go microservices track</a>.</p>
  </>
}
