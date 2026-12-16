#pragma once
#include "memory_repo.hpp"
#include <iostream>
#include <stdexcept>

inline int run_tests() {
  MemoryRepo repo;
  if (repo.find(1).has_value()) {
    throw std::runtime_error("empty repo should return std::nullopt");
  }
  const int id = place_order(repo, "tea", 2, 250);
  if (id != 1) {
    throw std::runtime_error("first order should get id 1");
  }
  const auto saved = repo.find(id);
  if (!saved || saved->total_cents != 500) {
    throw std::runtime_error("expected saved total of 500 cents");
  }
  std::cout << "PASS: 2 tests passed (saved order #1 = 500 cents, missing = nullopt)\n";
  return 0;
}
