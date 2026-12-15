// Model only the requests offered by the browser exercise. Real servers are in examples/.
export type Request = {read:boolean, digit:number, online:boolean}
export type TraceStep = {title:string, why:string, go:string, rust:string, python:string, javascript:string, typescript:string, csharp:string}
export function send(request:Request, receipts:number[]) {
  const {read,digit,online}=request
  const trace:TraceStep[]=[]
  function step(title:string,why:string,go:string,rust:string,python:string,js:string,csharp:string){
    trace.push({title,why,go,rust,python,javascript:js,typescript:js,csharp})
  }
  function finish(status:number,body:string,rows=receipts){
    return {status,body,rows,trace,request}
  }
  const receipt=(id:number,total:number)=>'Order '+id+': '+total+' cents'
  if(read){
    step('Route to a read','GET asks for a saved receipt. The last part of the path gives us order number '+digit+'.','"GET /orders/{id}"','request.method() == &Method::Get','def do_GET',"req.url?.startsWith('/orders/')",'path.StartsWith("/orders/")')
    step('Ask the repository','Look for receipt #'+digit+' at index '+(digit-1)+'. We already stored the total when the customer paid. Repricing it today would rewrite yesterday’s bill.','order, found := repo.Find','let reply = match repo.find','order = self.repo.find','repo.find(id)','Repo.Find(id)')
    const amount=receipts[digit-1]
    if(amount===undefined){
      step('No such receipt','The server understood the question. There is no order with that ID in this store. No new receipt is created.','"Order not found','"Order not found','"Order not found',"'Order not found",'"Order not found')
      return finish(404,'Order not found')
    }
    step('Return the stored total','The saved amount is '+amount+' cents. We never called Menu, so this works even if Menu is offline.','fmt.Fprintf(w, "Order','Response::from_string(format!("Order','self.respond(200','res.writeHead(200).end(`Order','ReplyAsync(ctx.Response, 200, $"Order')
    return finish(200,receipt(digit,amount))
  }
  step('Choose a handler','The server compares the method and path with the routes it knows. A handler is the code that takes care of a matching request.','"POST /orders"','request.method() != &Method::Post','def do_POST',"req.method === 'POST' && req.url === '/orders'",'method == "POST" && path == "/orders"')
  step('Check the body','A single digit is enough. If the body contains more than one byte, reject it. An empty body keeps the original two-tea shortcut.','io.LimitReader(r.Body','request.as_reader()','data = self.rfile.read','await readBody(req)','reader.ReadToEndAsync()')
  if(digit<1||digit>5){
    step('Reject it early','Zero cups breaks the one-to-five rule. Orders returns before asking for a price or touching storage. Even an offline Menu cannot change this answer.','"Send 1 to 5 cups','"Send 1 to 5 cups','"Send 1 to 5 cups',"'Send 1 to 5 cups",'"Send 1 to 5 cups')
    return finish(400,'Send 1 to 5 cups')
  }
  step('Ask Menu for a price','Orders now becomes a client. It sends a second request, GET /tea, to port 8081. Only Menu gets to decide the price.','client.Get(','ureq::get(','urlopen("http',"fetch('http://127.0.0.1:8081/tea'",'Client.GetStringAsync("http://127.0.0.1:8081/tea")')
  if(!online){
    step('No price, no sale','Menu cannot be reached. The two-second time limit also protects us from a slow reply. No receipt was saved, so its ID is still available.','"Menu unavailable','"Menu unavailable','"Menu unavailable',"'Menu unavailable",'"Menu unavailable')
    return finish(503,'Menu unavailable')
  }
  step('Check the reply','Menu says 250. Orders accepts a successful response with a price from 1 to 10,000 cents. Even another program can send broken data.','price > 0','1..=10000','1 <= price','price < 1 || price > 10000','price < 1 || price > 10000')
  const id=receipts.length+1, total=digit*250
  step('Save once','The order function multiplies '+digit+' × 250 and saves '+total+' cents. The repository hands back the next ID, '+id+'.','id := orders.Place','let id = place','ticket = place','const id = place(repo','int id = Sale.Place(Repo')
  step('Send the receipt','201 tells the customer a resource was created. The Location header points at /orders/'+id+', where a GET can retrieve it.','Header().Set("Location"','Header::from_bytes("Location"','self.respond(201','res.writeHead(201, { Location:','Headers.Add("Location"')
  return finish(201,receipt(id,total),[...receipts,total])
}
