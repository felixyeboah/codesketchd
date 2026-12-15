import { createServer, type IncomingMessage } from 'node:http'
import { MemoryRepo } from './memory.ts'
import { place } from './sale.ts'

const repo = new MemoryRepo()

async function readBody(req: IncomingMessage): Promise<string> {
  let out = ''
  for await (const chunk of req) out += String(chunk)
  return out.trim()
}

const server = createServer(async (req, res) => {
  if (req.method === 'GET' && req.url === '/ready') {
    res.writeHead(200).end('ok\n')
    return
  }
  if (req.method === 'GET' && req.url?.startsWith('/orders/')) {
    const id = Number(req.url.slice('/orders/'.length))
    const row = Number.isInteger(id) ? repo.find(id) : null
    if (!row) {
      res.writeHead(404).end('Order not found\n')
      return
    }
    res.writeHead(200).end(`Order ${id}: ${row.total} cents\n`)
    return
  }
  if (req.method === 'POST' && req.url === '/orders') {
    const raw = await readBody(req)
    const cups = raw === '' ? 2 : Number(raw)
    if (!Number.isInteger(cups) || cups < 1 || cups > 5) {
      res.writeHead(400).end('Send 1 to 5 cups\n')
      return
    }
    try {
      const reply = await fetch('http://127.0.0.1:8081/tea', { signal: AbortSignal.timeout(2000) })
      if (!reply.ok) throw new Error('Menu error')
      const price = Number((await reply.text()).trim())
      if (!Number.isInteger(price) || price < 1 || price > 10000) throw new Error('Bad price')
      const id = place(repo, cups, price)
      res.writeHead(201, { Location: `/orders/${id}` }).end(`Order ${id}: ${cups * price} cents\n`)
    } catch {
      res.writeHead(503).end('Menu unavailable\n')
    }
    return
  }
  res.writeHead(404).end('Not found\n')
})

server.listen(8080, '127.0.0.1')
