# Sketch Café (Zig 0.14)

Zero-dependency Zig café project covering all three Sketch Café stages.

## Build & Run

```bash
# Stage 1: print a receipt
zig build run

# Stage 2: run unit tests with leak detection
zig build test

# Stage 3: run Menu (8081) and Orders (8080)
zig build run -- menu
zig build run -- orders
```
