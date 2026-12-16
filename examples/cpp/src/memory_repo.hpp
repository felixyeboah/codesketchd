#pragma once
#include "sale.hpp"
#include <mutex>
#include <vector>

class MemoryRepo : public Repository {
  mutable std::mutex mu_;
  std::vector<Order> rows_;

public:
  int save(const Order& order) override {
    std::lock_guard lock(mu_);
    rows_.push_back(order);
    return static_cast<int>(rows_.size());
  }

  std::optional<Order> find(int id) const override {
    std::lock_guard lock(mu_);
    if (id < 1 || id > static_cast<int>(rows_.size())) {
      return std::nullopt;
    }
    return rows_[static_cast<std::size_t>(id - 1)];
  }
};
