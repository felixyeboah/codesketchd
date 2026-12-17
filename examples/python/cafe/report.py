"""Generate a daily JSON sales summary from a CSV order log."""

import csv
import json
import sys
from collections import Counter
from pathlib import Path


def summarize(csv_path: Path) -> dict:
    cups_by_drink: Counter[str] = Counter()
    revenue_cents = 0
    orders = 0

    with csv_path.open(newline="", encoding="utf-8") as handle:
        for row in csv.DictReader(handle):
            drink = row["drink"].strip()
            cups = int(row["cups"])
            unit_cents = int(row["unit_cents"])
            cups_by_drink[drink] += cups
            revenue_cents += cups * unit_cents
            orders += 1

    top_drink = None
    if cups_by_drink:
        name, count = cups_by_drink.most_common(1)[0]
        top_drink = {"name": name, "cups": count}

    return {
        "orders": orders,
        "total_cups": sum(cups_by_drink.values()),
        "revenue_cents": revenue_cents,
        "average_cents": revenue_cents // orders if orders else 0,
        "top_drink": top_drink,
        "by_drink": dict(cups_by_drink.most_common()),
    }


def main(argv: list[str]) -> int:
    source = Path(argv[1]) if len(argv) > 1 else Path("orders.csv")
    output = Path(argv[2]) if len(argv) > 2 else Path("summary.json")
    report = summarize(source)
    rendered = json.dumps(report, indent=2) + "\n"
    output.write_text(rendered, encoding="utf-8")
    print(rendered, end="")
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
