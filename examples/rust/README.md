# Sketch Café in Rust

Use current stable Rust and Cargo. The first build downloads dependencies. Run these commands from the folder containing Cargo.toml.

1. Print the receipt with `cargo run --bin cafe`.
2. Test the in-memory repository with `cargo test`.
3. Run `cargo run --bin menu` in one terminal and `cargo run --bin orders` in another.
4. In a third terminal run `curl -i -X POST http://127.0.0.1:8080/orders`. Each request creates a two-tea order.
5. Stop Menu with Ctrl+C. Repeat the request to see a 503. Restart Menu and try again.

This is a local teaching project. Orders forgets its receipts when it stops.
Only run one language version at a time. Both use ports 8080 and 8081.
