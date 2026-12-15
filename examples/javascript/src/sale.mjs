export function place(repo, cups, price) {
  const order = { cups, total: cups * price }
  return repo.save(order)
}
