package orders

// One counter, serving one customer at a time.
type Memory struct {
	rows []Order
}

func (m *Memory) Save(order Order) int {
	m.rows = append(m.rows, order)
	return len(m.rows)
}

func (m *Memory) Find(id int) (Order, bool) {
	if id < 1 || id > len(m.rows) {
		return Order{}, false
	}
	return m.rows[id-1], true
}
