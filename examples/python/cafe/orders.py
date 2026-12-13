from http.client import HTTPException
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.request import urlopen

from .memory import Memory
from .sale import place


def tea_price():
    try:
        with urlopen("http://127.0.0.1:8081/tea", timeout=2) as reply:
            price = int(reply.read(32))
            if reply.status == 200 and 1 <= price <= 10_000:
                return price
    except (OSError, ValueError, HTTPException):
        return None
    return None


class Orders(BaseHTTPRequestHandler):
    repo = Memory()  # Shared by the handlers for this single-threaded server.

    def respond(self, status, message, location=None):
        self.send_response(status)
        self.send_header("Content-Type", "text/plain")
        if location:
            self.send_header("Location", location)
        self.end_headers()
        self.wfile.write((message + "\n").encode())

    def do_POST(self):
        if self.path != "/orders":
            return self.respond(404, "Unknown route")

        length = self.headers.get("Content-Length", "0")
        if length not in ("0", "1") or "Transfer-Encoding" in self.headers:
            return self.respond(400, "Send 1 to 5 cups")
        data = self.rfile.read(int(length))
        if length == "0":
            cups = 2
        elif data in (b"1", b"2", b"3", b"4", b"5"):
            cups = int(data)
        else:
            return self.respond(400, "Send 1 to 5 cups")

        price = tea_price()
        if price is None:
            return self.respond(503, "Menu unavailable")
        ticket = place(self.repo, cups, price)
        order = self.repo.find(ticket)
        self.respond(201, f"Order {ticket}: {order.total} cents", f"/orders/{ticket}")

    def do_GET(self):
        prefix = "/orders/"
        number = self.path.removeprefix(prefix)
        if not self.path.startswith(prefix) or not number.isascii() or not number.isdigit() or len(number) > 12:
            return self.respond(404, "Unknown route")
        ticket = int(number)
        order = self.repo.find(ticket)
        if order is None:
            return self.respond(404, "Order not found")
        self.respond(200, f"Order {ticket}: {order.total} cents")


if __name__ == "__main__":
    with HTTPServer(("127.0.0.1", 8080), Orders) as server:
        server.serve_forever()
