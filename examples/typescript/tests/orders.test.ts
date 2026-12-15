import test from 'node:test'
import assert from 'node:assert/strict'
import { MemoryRepo } from '../src/memory.ts'
import { place } from '../src/sale.ts'

test('saves a typed receipt and looks it up by ID', () => {
  const repo = new MemoryRepo()
  const id = place(repo, 2, 250)
  assert.equal(id, 1)
  assert.deepEqual(repo.find(1), { cups: 2, total: 500 })
})

test('returns null for a missing receipt', () => {
  const repo = new MemoryRepo()
  assert.equal(repo.find(1), null)
})
