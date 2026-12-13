package orders

type Order struct {
	Cups, Total int
}

type Repository interface {
	Save(Order) int
	Find(id int) (Order, bool)
}

func Place(repo Repository, cups, price int) int {
	order := Order{Cups: cups, Total: cups * price}
	return repo.Save(order)
}
