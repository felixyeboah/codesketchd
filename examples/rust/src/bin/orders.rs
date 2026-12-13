use cafe::{Repository, memory::Memory, place};
use std::io::Read;
use std::time::Duration;
use tiny_http::{Header, Method, Request, Response, Server};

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

fn read_cups(request: &mut Request) -> Option<u32> {
    let mut data = Vec::new();
    request.as_reader().take(2).read_to_end(&mut data).ok()?;
    match data.as_slice() {
        [] => Some(2),
        [digit @ b'1'..=b'5'] => Some(u32::from(*digit - b'0')),
        _ => None,
    }
}

fn main() {
    let server = Server::http("127.0.0.1:8080").expect("cannot open Orders");
    let mut repo = Memory::default();
    for mut request in server.incoming_requests() {
        if request.method() == &Method::Get && request.url().starts_with("/orders/") {
            let id = request.url()["/orders/".len()..].parse().unwrap_or(0);
            let reply = match repo.find(id) {
                Some(order) => {
                    Response::from_string(format!("Order {id}: {} cents\n", order.total))
                }
                None => Response::from_string("Order not found\n").with_status_code(404),
            };
            let _ = request.respond(reply);
            continue;
        }
        if request.method() != &Method::Post || request.url() != "/orders" {
            let _ = request.respond(Response::from_string("Unknown route").with_status_code(404));
            continue;
        }
        let Some(cups) = read_cups(&mut request) else {
            let _ =
                request.respond(Response::from_string("Send 1 to 5 cups\n").with_status_code(400));
            continue;
        };
        let reply = match tea_price() {
            Some(price) => {
                let id = place(&mut repo, cups, price);
                let order = repo.find(id).expect("just saved");
                let body = format!("Order {id}: {} cents\n", order.total);
                let location = Header::from_bytes("Location", format!("/orders/{id}")).unwrap();
                Response::from_string(body)
                    .with_header(location)
                    .with_status_code(201)
            }
            None => Response::from_string("Menu unavailable\n").with_status_code(503),
        };
        let _ = request.respond(reply);
    }
}
