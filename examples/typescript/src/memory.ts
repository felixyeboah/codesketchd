import type { Order, Repository } from './sale.ts'

export class MemoryRepo implements Repository {
  private readonly rows: Order[] = []

  save(order: Order): number {
    this.rows.push(order)
    return this.rows.length
  }

  find(id: number): Order | null {
    if (id < 1 || id > this.rows.length) return null
    return this.rows[id - 1]
  }
}
