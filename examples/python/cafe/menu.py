from http.server import BaseHTTPRequestHandler, HTTPServer


class Menu(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path != "/tea":
            self.send_error(404)
            return
        self.send_response(200)
        self.send_header("Content-Type", "text/plain")
        self.end_headers()
        self.wfile.write(b"250\n")


if __name__ == "__main__":
    with HTTPServer(("127.0.0.1", 8081), Menu) as server:
        server.serve_forever()
