# Sketch Café — C#

Modern C# (.NET 8+) workshop covering project setup, `IRepository` contracts with unit tests, and two local HTTP microservices using only the .NET standard library.

## Commands (.NET 8+)

```sh
# Stage 1: print a receipt
dotnet run

# Stage 2: run unit tests
dotnet run -- test

# Stage 3: run both microservices (two terminals)
dotnet run -- menu
dotnet run -- orders
```
