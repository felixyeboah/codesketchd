package orders

import "testing"

func TestPlace(t *testing.T) {
	repo := &Memory{}
	id := Place(repo, 2, 250)
	order, found := repo.Find(id)
	if !found || order.Total != 500 {
		t.Fatalf("wanted 500 cents, got %v (found %v)", order, found)
	}
}

func TestMissing(t *testing.T) {
	repo := &Memory{}
	if _, found := repo.Find(1); found {
		t.Fatal("empty cafe returned an order")
	}
}
