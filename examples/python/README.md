# Sketch Café in Python

Use Python 3.9 or newer. The café uses only the standard library. Run these commands from the folder containing cafe/ and tests/. On Windows you can replace python3 with py -3.

1. Print the receipt with `python3 -m cafe`.
2. Test the in-memory repository with `python3 -m unittest discover -s tests -v`.
3. Run `python3 -m cafe.menu` in one terminal and `python3 -m cafe.orders` in another.
4. In a third terminal run `curl -i -X POST http://127.0.0.1:8080/orders`. An empty body orders two teas.
5. Stop Menu with Ctrl+C. Repeat the request to see a 503. Restart Menu and try again.

These single-threaded servers are for local learning only. A keyboard interruption can print a traceback as the server stops. Orders forgets receipts when it stops. Run only one language version at a time because all three use ports 8080 and 8081.

## Try the API

With both servers freshly started, run each command in order.

```sh
curl -i -H 'Content-Type: text/plain' --data 3 http://127.0.0.1:8080/orders
curl -i http://127.0.0.1:8080/orders/1
curl -i -H 'Content-Type: text/plain' --data 0 http://127.0.0.1:8080/orders
curl -i http://127.0.0.1:8080/orders/2
```

Expect 201 with a Location header, 200 with the saved total, 400 for the invalid quantity and 404 for the missing receipt. A body must be empty or one digit from 1 through 5. Each successful POST creates a new order. Reading a receipt still works when Menu is down.
