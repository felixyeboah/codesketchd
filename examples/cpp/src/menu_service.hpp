#pragma once
#include <arpa/inet.h>
#include <netinet/in.h>
#include <sys/socket.h>
#include <unistd.h>
#include <iostream>
#include <string>

inline int serve_menu(int port = 8081) {
  int server = socket(AF_INET, SOCK_STREAM, 0);
  int opt = 1;
  setsockopt(server, SOL_SOCKET, SO_REUSEADDR, &opt, sizeof(opt));
  sockaddr_in addr{};
  addr.sin_family = AF_INET;
  addr.sin_addr.s_addr = htonl(INADDR_LOOPBACK);
  addr.sin_port = htons(static_cast<uint16_t>(port));
  bind(server, reinterpret_cast<sockaddr*>(&addr), sizeof(addr));
  listen(server, 8);
  std::cout << "Menu service listening on http://127.0.0.1:" << port << "\n";
  for (;;) {
    int client = accept(server, nullptr, nullptr);
    char buf[1024]{};
    ssize_t n = read(client, buf, sizeof(buf) - 1);
    std::string req(buf, n > 0 ? static_cast<std::size_t>(n) : 0);
    std::string reply = req.starts_with("GET /tea ")
      ? "HTTP/1.1 200 OK\r\nContent-Type: text/plain\r\nContent-Length: 3\r\n\r\n250"
      : "HTTP/1.1 404 Not Found\r\nContent-Length: 9\r\n\r\nNot found";
    send(client, reply.data(), reply.size(), 0);
    close(client);
  }
}
