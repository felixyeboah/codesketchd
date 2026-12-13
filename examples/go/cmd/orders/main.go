package main

import (
	"fmt"
	"io"
	"log"
	"net/http"
	"strconv"
	"strings"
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
	data, err := io.ReadAll(io.LimitReader(response.Body, 32))
	if err != nil || len(data) == 32 {
		return 0, false
	}
	price, err := strconv.Atoi(strings.TrimSpace(string(data)))
	return price, response.StatusCode == 200 && err == nil && price > 0 && price <= 10000
}

func main() {
	repo := &orders.Memory{}
	var counter sync.Mutex
	http.HandleFunc("POST /orders", func(w http.ResponseWriter, r *http.Request) {
		data, err := io.ReadAll(io.LimitReader(r.Body, 2))
		cups := 2
		if len(data) > 0 {
			cups = int(data[0]) - '0'
		}
		if err != nil || len(data) > 1 || cups < 1 || cups > 5 {
			http.Error(w, "Send 1 to 5 cups", 400)
			return
		}
		price, ok := teaPrice()
		if !ok {
			http.Error(w, "Menu unavailable", 503)
			return
		}

		// HTTP handlers may run together. Give each one a turn.
		counter.Lock()
		id := orders.Place(repo, cups, price)
		order, _ := repo.Find(id)
		counter.Unlock()
		w.Header().Set("Location", fmt.Sprintf("/orders/%d", id))
		w.WriteHeader(201)
		fmt.Fprintf(w, "Order %d: %d cents\n", id, order.Total)
	})
	http.HandleFunc("GET /orders/{id}", func(w http.ResponseWriter, r *http.Request) {
		id, err := strconv.Atoi(r.PathValue("id"))
		counter.Lock()
		order, found := repo.Find(id)
		counter.Unlock()
		if err != nil || !found {
			http.Error(w, "Order not found", 404)
			return
		}
		fmt.Fprintf(w, "Order %d: %d cents\n", id, order.Total)
	})
	log.Fatal(http.ListenAndServe("127.0.0.1:8080", nil))
}
