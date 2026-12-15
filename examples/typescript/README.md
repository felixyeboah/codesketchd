# Sketch Café — TypeScript

Strict TypeScript workshop covering project setup, typed `Repository` interfaces with `node:test`, and two typed local HTTP microservices.

## Commands (Node 22+)

```sh
# Stage 1: print a receipt
node --experimental-strip-types src/cafe.ts

# Stage 2: run unit tests
node --experimental-strip-types --test

# Stage 3: run both microservices (two terminals)
node --experimental-strip-types src/menu.ts
node --experimental-strip-types src/orders.ts
```
