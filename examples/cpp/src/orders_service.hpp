#pragma once
#include "memory_repo.hpp"
#include <arpa/inet.h>
#include <netinet/in.h>
#include <sys/socket.h>
#include <unistd.h>
#include <iostream>
#include <optional>
#include <string>

inline std::optional<int> fetch_tea_price(int menu_port = 8081) {
  int fd = socket(AF_INET, SOCK_STREAM, 0);
  timeval tv{2, 0};
  setsockopt(fd, SOL_SOCKET, SO_RCVTIMEO, &tv, sizeof(tv));
  sockaddr_in addr{};
  addr.sin_family = AF_INET;
  addr.sin_addr.s_addr = htonl(INADDR_LOOPBACK);
  addr.sin_port = htons(static_cast<uint16_t>(menu_port));
  if (connect(fd, reinterpret_cast<sockaddr*>(&addr), sizeof(addr)) != 0) {
    close(fd);
    return std::nullopt;
  }
  const std::string req = "GET /tea HTTP/1.1\r\nHost: 127.0.0.1\r\nConnection: close\r\n\r\n";
  send(fd, req.data(), req.size(), 0);
  char buf[512]{};
  ssize_t n = read(fd, buf, sizeof(buf) - 1);
  close(fd);
  std::string raw(buf, n > 0 ? static_cast<std::size_t>(n) : 0);
  auto pos = raw.find("\r\n\r\n");
  if (pos == std::string::npos) return std::nullopt;
  try { return std::stoi(raw.substr(pos + 4)); } catch (...) { return std::nullopt; }
}

inline int serve_orders(int port = 8080) {
  MemoryRepo repo;
  int server = socket(AF_INET, SOCK_STREAM, 0);
  int opt = 1;
  setsockopt(server, SOL_SOCKET, SO_REUSEADDR, &opt, sizeof(opt));
  sockaddr_in addr{};
  addr.sin_family = AF_INET;
  addr.sin_addr.s_addr = htonl(INADDR_LOOPBACK);
  addr.sin_port = htons(static_cast<uint16_t>(port));
  bind(server, reinterpret_cast<sockaddr*>(&addr), sizeof(addr));
  listen(server, 8);
  std::cout << "Orders service listening on http://127.0.0.1:" << port << "\n";
  for (;;) {
    int client = accept(server, nullptr, nullptr);
    char buf[1024]{};
    ssize_t n = read(client, buf, sizeof(buf) - 1);
    std::string req(buf, n > 0 ? static_cast<std::size_t>(n) : 0);
    std::string status = "404 Not Found";
    std::string body = "Not found";
    if (req.starts_with("POST /orders ")) {
      if (auto price = fetch_tea_price()) {
        int id = place_order(repo, "tea", 2, *price);
        status = "201 Created";
        body = "Order " + std::to_string(id) + ": " + std::to_string(2 * *price) + " cents";
      } else {
        status = "503 Service Unavailable";
        body = "Menu unavailable";
      }
    } else if (req.starts_with("GET /orders/")) {
      try {
        int id = std::stoi(req.substr(12));
        if (auto found = repo.find(id)) {
          status = "200 OK";
          body = "Order " + std::to_string(id) + ": " + std::to_string(found->total_cents) + " cents";
        }
      } catch (...) {}
    }
    std::string reply = "HTTP/1.1 " + status + "\r\nContent-Type: text/plain\r\nContent-Length: "
      + std::to_string(body.size()) + "\r\n\r\n" + body;
    send(client, reply.data(), reply.size(), 0);
    close(client);
  }
}
