import { createServer } from 'node:http'

const server = createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/ready') {
    res.writeHead(200).end('ok\n')
    return
  }
  if (req.method === 'GET' && req.url === '/tea') {
    res.writeHead(200, { 'Content-Type': 'text/plain' }).end('250\n')
    return
  }
  res.writeHead(404).end('Not found\n')
})

server.listen(8081, '127.0.0.1')
