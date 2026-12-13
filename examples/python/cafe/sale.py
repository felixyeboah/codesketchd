from dataclasses import dataclass


@dataclass(frozen=True)
class Order:
    cups: int
    total: int


def place(repo, cups, price):
    order = Order(cups, cups * price)
    return repo.save(order)
