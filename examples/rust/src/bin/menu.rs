use tiny_http::{Method, Response, Server};

fn main() {
    let server = Server::http("127.0.0.1:8081").expect("cannot open Menu");
    for request in server.incoming_requests() {
        let reply = match (request.method(), request.url()) {
            (&Method::Get, "/tea") => Response::from_string("250\n"),
            _ => Response::from_string("Unknown route").with_status_code(404),
        };
        let _ = request.respond(reply);
    }
}
