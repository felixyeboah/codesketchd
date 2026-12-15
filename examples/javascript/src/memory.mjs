export class MemoryRepo {
  constructor() {
    this.rows = []
  }
  save(order) {
    this.rows.push(order)
    return this.rows.length
  }
  find(id) {
    if (id < 1 || id > this.rows.length) return null
    return this.rows[id - 1]
  }
}
