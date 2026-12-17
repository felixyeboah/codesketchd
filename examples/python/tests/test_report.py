from pathlib import Path
import tempfile
import unittest

from cafe.report import summarize


class TestReport(unittest.TestCase):
    def test_summarize_csv(self):
        sample = "drink,cups,unit_cents\ntea,2,250\nlatte,1,450\ntea,3,250\n"
        with tempfile.TemporaryDirectory() as tmp:
            csv_file = Path(tmp) / "orders.csv"
            csv_file.write_text(sample, encoding="utf-8")
            result = summarize(csv_file)
        self.assertEqual(result["orders"], 3)
        self.assertEqual(result["total_cups"], 6)
        self.assertEqual(result["revenue_cents"], 1700)
        self.assertEqual(result["average_cents"], 566)
        self.assertEqual(result["top_drink"], {"name": "tea", "cups": 5})


if __name__ == "__main__":
    unittest.main()
