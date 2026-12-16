#pragma once
#include <optional>
#include <string>

struct Order {
  std::string drink;
  int cups;
  int total_cents;
};

struct Repository {
  virtual ~Repository() = default;
  virtual int save(const Order& order) = 0;
  virtual std::optional<Order> find(int id) const = 0;
};

inline int place_order(Repository& repo, std::string drink, int cups, int unit_cents) {
  return repo.save(Order{std::move(drink), cups, cups * unit_cents});
}
