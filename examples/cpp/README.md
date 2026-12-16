# Sketch Café (C++23)

Zero-dependency modern C++23 café project covering all three Sketch Café stages.

## Build & Run

```bash
# Quick compile with GCC or Clang (C++23)
g++ -std=c++23 -Wall -Wextra -Isrc src/main.cpp -o cafe

# Stage 1: print a receipt
./cafe

# Stage 2: run unit tests
./cafe test

# Stage 3: run Menu (8081) and Orders (8080)
./cafe menu
./cafe orders
```

Or with CMake:

```bash
cmake -B build && cmake --build build
./build/cafe
./build/cafe test
```
