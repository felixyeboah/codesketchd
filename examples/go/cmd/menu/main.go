package main

import (
	"fmt"
	"log"
	"net/http"
)

func main() {
	http.HandleFunc("GET /tea", func(w http.ResponseWriter, r *http.Request) {
		fmt.Fprintln(w, 250)
	})
	log.Fatal(http.ListenAndServe("127.0.0.1:8081", nil))
}
