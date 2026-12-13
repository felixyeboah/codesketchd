// Only run the repository's reviewed Go examples. Browser edits never reach this script.
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { execFileSync } from 'node:child_process'
import assert from 'node:assert/strict'
import { lessons, chapters } from '../src/course.ts'

const dir = mkdtempSync(join(tmpdir(), 'gosketch-'))
const ids = new Set()
try {
  for (const l of lessons) {
    try {
      assert(!ids.has(l.id))
      ids.add(l.id)
      for (const key of ['steps', 'choices', 'labels']) {
        assert.equal(l[key].length, 3)
        assert(l[key].every(x=>x.trim().length))
      }
      assert([0, 1, 2].includes(l.answer))
      assert.equal(new Set(l.choices).size, 3)
      for (const key of ['idea', 'task', 'question', 'why', 'title']) assert(l[key].trim())
      writeFileSync(join(dir, 'main.go'), l.code)
      const out = execFileSync('go', ['run', 'main.go'], {
        cwd: dir, encoding: 'utf8', timeout: 60000,
        env: {...process.env, GOWORK: 'off', GOPROXY: 'off', CGO_ENABLED: '0'}
      })
      assert.equal(out.replace(/\n$/, ''), l.output)
    } catch (err) {
      console.error(l.id, l.title, err.message)
      process.exitCode = 1
    }
  }
  console.log(`Checked ${ids.size} Go programs in ${chapters.length} chapters`)
} finally {
  rmSync(dir, {recursive: true, force: true})
}
