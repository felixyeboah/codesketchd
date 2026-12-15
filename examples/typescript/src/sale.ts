export interface Order {
  readonly cups: number
  readonly total: number
}

export interface Repository {
  save(order: Order): number
  find(id: number): Order | null
}

export function place(repo: Repository, cups: number, price: number): number {
  const order: Order = { cups, total: cups * price }
  return repo.save(order)
}
