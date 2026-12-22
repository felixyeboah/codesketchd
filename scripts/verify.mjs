// Only run the repository's reviewed course examples. Browser edits never reach this script.
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { execFileSync } from 'node:child_process'
import assert from 'node:assert/strict'
import { goCourse } from '../src/course.ts'
import { rustCourse } from '../src/rust/course.ts'
import {pythonCourse} from '../src/python/course.ts'
import {webCourse} from '../src/web/course.ts'
import {jsCourse} from '../src/js/course.ts'
import {tsCourse} from '../src/ts/course.ts'
import {csharpCourse} from '../src/csharp/course.ts'
import {runCSharp} from '../src/csharp/runtime.ts'
import {cppCourse} from '../src/cpp/course.ts'
import {runCpp} from '../src/cpp/runtime.ts'
import {zigCourse} from '../src/zig/course.ts'
import {runZig} from '../src/zig/runtime.ts'
import {inspectHtmlCss} from '../src/web/inspect.ts'
const web = process.argv.includes('--web')
const js = process.argv.includes('--js')
const ts = process.argv.includes('--ts')
const csharp = process.argv.includes('--csharp')
const cpp = process.argv.includes('--cpp')
const zig = process.argv.includes('--zig')
const python = process.argv.includes('--python')
const rust = process.argv.includes('--rust')
const tsc = resolve('node_modules/.bin/tsc')
const {lessons, chapters} = web ? webCourse : js ? jsCourse : ts ? tsCourse : csharp ? csharpCourse : cpp ? cppCourse : zig ? zigCourse : python ? pythonCourse : rust ? rustCourse : goCourse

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
      const options = { cwd: dir, encoding: 'utf8', timeout: 60000 }
      let out
      if (web) {
        const res = inspectHtmlCss(l.code)
        assert(res.ok, res.problem)
        assert(l.output.trim())
        out = l.output
      } else if (js) {
        writeFileSync(join(dir, 'main.js'), l.code)
        out = execFileSync(process.execPath, ['main.js'], options)
      } else if (ts) {
        writeFileSync(join(dir, 'main.ts'), l.code)
        execFileSync(tsc, ['--noEmit', '--strict', '--target', 'es2022', '--module', 'esnext', '--skipLibCheck', 'main.ts'], options)
        out = execFileSync(process.execPath, ['--experimental-strip-types', 'main.ts'], options)
      } else if (csharp) {
        const res = await runCSharp(l.code, AbortSignal.timeout(30000))
        assert(!res.problem, res.text)
        out = res.text
      } else if (cpp) {
        const res = await runCpp(l.code, AbortSignal.timeout(30000))
        assert(!res.problem, res.text)
        out = res.text
      } else if (zig) {
        const res = await runZig(l.code, AbortSignal.timeout(30000))
        assert(!res.problem, res.text)
        out = res.text
      } else if (python) {
        writeFileSync(join(dir,'main.py'),l.code)
        out = execFileSync('python3',['-I','main.py'],options)
      } else if (rust) {
        writeFileSync(join(dir,'main.rs'),l.code)
        execFileSync('rustc',['--edition=2024','main.rs','-o','example'],options)
        out = execFileSync(join(dir,'example'),[],options)
      } else {
        writeFileSync(join(dir, 'main.go'), l.code)
        out = execFileSync('go', ['run', 'main.go'], {
          ...options, env: {...process.env, GOWORK: 'off', GOPROXY: 'off', CGO_ENABLED: '0'}
        })
      }
      assert.equal(out.replace(/\n$/, ''), l.output)
    } catch (err) {
      console.error(l.id, l.title, err.message)
      process.exitCode = 1
    }
  }
  console.log(`Checked ${ids.size} ${web?"HTML & CSS":js?"JavaScript":ts?"TypeScript":csharp?"C#":cpp?"C++":zig?"Zig":python?"Python":rust?"Rust":"Go"} programs in ${chapters.length} chapters`)
} finally {
  rmSync(dir, {recursive: true, force: true})
}
