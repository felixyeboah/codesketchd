package main

import (
	"fmt"
	"log"
	"net/http"
	"sync"
	"time"

	"example.com/cafe/internal/orders"
)

var client = &http.Client{Timeout: 2 * time.Second}

func teaPrice() (int, bool) {
	response, err := client.Get("http://127.0.0.1:8081/tea")
	if err != nil {
		return 0, false
	}
	defer response.Body.Close()
	var price int
	_, err = fmt.Fscan(response.Body, &price)
	return price, response.StatusCode == 200 && err == nil && price > 0 && price <= 10000
}

func main() {
	repo := &orders.Memory{}
	var counter sync.Mutex
	http.HandleFunc("POST /orders", func(w http.ResponseWriter, r *http.Request) {
		price, ok := teaPrice()
		if !ok {
			http.Error(w, "Menu unavailable", 503)
			return
		}

		// HTTP handlers may run together. Give each one a turn.
		counter.Lock()
		id := orders.Place(repo, 2, price)
		order, _ := repo.Find(id)
		counter.Unlock()
		w.WriteHeader(201)
		fmt.Fprintf(w, "Order %d: %d cents\n", id, order.Total)
	})
	log.Fatal(http.ListenAndServe("127.0.0.1:8080", nil))
}
