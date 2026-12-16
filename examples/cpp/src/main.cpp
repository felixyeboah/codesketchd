#include "menu_service.hpp"
#include "orders_service.hpp"
#include "tests.hpp"
#include <iostream>
#include <string_view>

int main(int argc, char* argv[]) {
  const std::string_view cmd = argc > 1 ? argv[1] : "";
  if (cmd == "test") return run_tests();
  if (cmd == "menu") return serve_menu();
  if (cmd == "orders") return serve_orders();

  constexpr int cups = 2;
  constexpr int price_cents = 250;
  std::cout << cups << " teas for " << (cups * price_cents) << " cents\n";
  return 0;
}
