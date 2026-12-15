# Sketch Café — JavaScript

Zero-dependency Node.js workshop covering project setup, the repository pattern with `node:test`, and two local HTTP microservices.

## Commands (Node 22+)

```sh
# Stage 1: print a receipt
node src/cafe.mjs

# Stage 2: run unit tests
node --test

# Stage 3: run both microservices (two terminals)
node src/menu.mjs
node src/orders.mjs
```
