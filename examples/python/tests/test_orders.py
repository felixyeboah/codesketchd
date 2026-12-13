import unittest

from cafe.memory import Memory
from cafe.sale import place


class TestOrders(unittest.TestCase):
    def test_receipt(self):
        repo = Memory()
        ticket = place(repo, 2, 250)
        order = repo.find(ticket)
        self.assertEqual(order.total, 500)

    def test_missing_order(self):
        repo = Memory()
        self.assertIsNone(repo.find(1))
