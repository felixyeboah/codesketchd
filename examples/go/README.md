# Sketch Café in Go

Use Go 1.22 or newer. Run these commands from the folder containing go.mod.

1. Print the receipt with `go run ./cmd/cafe`.
2. Test the in-memory repository with `go test ./...`.
3. Run `go run ./cmd/menu` in one terminal and `go run ./cmd/orders` in another.
4. In a third terminal run `curl -i -X POST http://127.0.0.1:8080/orders`. Each request creates a two-tea order.
5. Stop Menu with Ctrl+C. Repeat the request to see a 503. Restart Menu and try again.

This is a local teaching project. Orders forgets its receipts when it stops.
Only run one language version at a time. Both use ports 8080 and 8081.
