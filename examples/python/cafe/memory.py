class Memory:
    def __init__(self):
        self.rows = []

    def save(self, order):
        self.rows.append(order)
        return len(self.rows)

    def find(self, ticket):
        if 1 <= ticket <= len(self.rows):
            return self.rows[ticket - 1]
        return None
