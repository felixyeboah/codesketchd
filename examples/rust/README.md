# Sketch Café in Rust

Use current stable Rust and Cargo. The first build downloads dependencies. Run these commands from the folder containing Cargo.toml.

1. Print the receipt with `cargo run --bin cafe`.
2. Test the in-memory repository with `cargo test`.
3. Run `cargo run --bin menu` in one terminal and `cargo run --bin orders` in another.
4. In a third terminal run `curl -i -X POST http://127.0.0.1:8080/orders`. An empty body orders two teas.
5. Stop Menu with Ctrl+C. Repeat the request to see a 503. Restart Menu and try again.

This is a local teaching project. Orders forgets its receipts when it stops.
Only run one language version at a time. Both use ports 8080 and 8081.

## Try the API

In a fresh session with both services running, try these one at a time.

```sh
curl -i -H 'Content-Type: text/plain' --data 3 http://127.0.0.1:8080/orders
curl -i http://127.0.0.1:8080/orders/1
curl -i -H 'Content-Type: text/plain' --data 0 http://127.0.0.1:8080/orders
curl -i http://127.0.0.1:8080/orders/2
```

Expect 201 with a Location header, 200 with the saved total, 400 for the invalid quantity and 404 for the missing receipt. A body must be empty or one digit from 1 through 5. Each successful POST creates a new order. Reading a receipt still works when Menu is down.
