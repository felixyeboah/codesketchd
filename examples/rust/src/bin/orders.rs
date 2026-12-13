use cafe::{Repository, memory::Memory, place};
use std::time::Duration;
use tiny_http::{Method, Response, Server};

fn tea_price() -> Option<u32> {
    let mut response = ureq::get("http://127.0.0.1:8081/tea")
        .config()
        .timeout_global(Some(Duration::from_secs(2)))
        .build()
        .call()
        .ok()?;
    if response.status() != 200 {
        return None;
    }
    let text = response.body_mut().read_to_string().ok()?;
    let price = text.trim().parse().ok()?;
    (1..=10000).contains(&price).then_some(price)
}

fn main() {
    let server = Server::http("127.0.0.1:8080").expect("cannot open Orders");
    let mut repo = Memory::default();
    for request in server.incoming_requests() {
        if request.method() != &Method::Post || request.url() != "/orders" {
            let _ = request.respond(Response::from_string("Unknown route").with_status_code(404));
            continue;
        }
        let reply = match tea_price() {
            Some(price) => {
                let id = place(&mut repo, 2, price);
                let order = repo.find(id).expect("just saved");
                let body = format!("Order {id}: {} cents\n", order.total);
                Response::from_string(body).with_status_code(201)
            }
            None => Response::from_string("Menu unavailable\n").with_status_code(503),
        };
        let _ = request.respond(reply);
    }
}
