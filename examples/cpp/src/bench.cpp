#include <chrono>
#include <iostream>
#include <thread>
#include <vector>

#include "memory_repo.hpp"
#include "sale.hpp"

int main() {
  constexpr int kWorkers = 4;
  constexpr int kPerWorker = 25'000;
  constexpr int kTotalOrders = kWorkers * kPerWorker;

  MemoryRepo repo;
  auto start = std::chrono::steady_clock::now();

  std::vector<std::thread> workers;
  workers.reserve(kWorkers);
  for (int w = 0; w < kWorkers; ++w) {
    workers.emplace_back([&repo] {
      for (int i = 0; i < kPerWorker; ++i) {
        place_order(repo, "tea", 2, 250);
      }
    });
  }
  for (auto& worker : workers) {
    worker.join();
  }

  auto elapsed_us = std::chrono::duration_cast<std::chrono::microseconds>(
      std::chrono::steady_clock::now() - start).count();
  auto last = repo.find(kTotalOrders);
  std::cout << kTotalOrders << " orders across " << kWorkers << " threads in "
            << elapsed_us << " us (last total="
            << (last ? last->total_cents : -1) << " cents)\n";
  return last && last->total_cents == 500 ? 0 : 1;
}
