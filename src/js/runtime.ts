import {typescriptLanguage} from '@codemirror/lang-javascript'

export type RunResult = {text: string, problem?: boolean}

const workerSource = `
const format = (v, nested = false) => {
  if (typeof v === 'string') return nested ? JSON.stringify(v) : v
  if (v === null) return 'null'
  if (v === undefined) return 'undefined'
  if (typeof v === 'number' || typeof v === 'boolean' || typeof v === 'bigint') return String(v)
  if (typeof v === 'function') return '[Function' + (v.name ? ': ' + v.name : '') + ']'
  if (v instanceof Map) return 'Map(' + v.size + ') { ' + [...v.entries()].map(([k, val]) => format(k, true) + ' => ' + format(val, true)).join(', ') + ' }'
  if (v instanceof Set) return 'Set(' + v.size + ') { ' + [...v.values()].map(val => format(val, true)).join(', ') + ' }'
  if (Array.isArray(v)) return '[ ' + v.map(x => format(x, true)).join(', ') + ' ]'
  if (typeof v === 'object') {
    const entries = Object.entries(v).map(([k, val]) => k + ': ' + format(val, true))
    return entries.length ? '{ ' + entries.join(', ') + ' }' : '{}'
  }
  return String(v)
}

self.onmessage = async ({data: {code}}) => {
  const lines = []
  let chars = 0
  const write = (...args) => {
    const line = args.map(a => format(a, false)).join(' ')
    chars += line.length + 1
    if (chars > 30000) throw new Error('Output stopped after 30,000 characters.')
    lines.push(line)
  }
  const fakeConsole = { log: write, info: write, warn: write, error: write }
  try {
    const AsyncFunction = Object.getPrototypeOf(async function(){}).constructor
    const fn = new AsyncFunction(
      'console', 'fetch', 'XMLHttpRequest', 'WebSocket', 'importScripts', 'EventSource', 'indexedDB',
      '"use strict";\\n' + code
    )
    await fn(fakeConsole, undefined, undefined, undefined, undefined, undefined, undefined)
    await new Promise(r => setTimeout(r, 0))
    self.postMessage({ text: lines.join('\\n') || 'Program finished with no output.', problem: false })
  } catch (err) {
    const msg = err && err.name ? err.name + ': ' + err.message : String(err)
    const out = lines.length ? lines.join('\\n') + '\\n' + msg : msg
    self.postMessage({ text: out, problem: true })
  }
}
`

let workerBlobUrl: string | undefined

function executeInWorker(jsCode: string, signal?: AbortSignal): Promise<RunResult> {
  return new Promise(resolve => {
    if (!workerBlobUrl) {
      workerBlobUrl = URL.createObjectURL(new Blob([workerSource], {type: 'application/javascript'}))
    }
    const worker = new Worker(workerBlobUrl)
    let settled = false
    const finish = (res: RunResult) => {
      if (settled) return
      settled = true
      clearTimeout(timer)
      signal?.removeEventListener('abort', onAbort)
      worker.terminate()
      resolve(res)
    }
    const onAbort = () => finish({text: 'Stopped. Check if your loop can finish.', problem: true})
    const timer = setTimeout(() => finish({text: 'Stopped after 5 seconds. Check if your loop can finish.', problem: true}), 5000)
    signal?.addEventListener('abort', onAbort, {once: true})
    worker.onmessage = e => finish(e.data as RunResult)
    worker.onerror = e => finish({text: e.message || 'Runtime error.', problem: true})
    worker.postMessage({code: jsCode})
  })
}

export async function runJavaScript(source: string, signal?: AbortSignal): Promise<RunResult> {
  return executeInWorker(source, signal)
}

// Lightweight static check for common TypeScript mistakes in browser lessons
// before Sucrase strips types and runs the program in the isolated worker.
export function checkTypeScript(source: string): string | null {
  const tree = typescriptLanguage.parser.parse(source)
  let syntaxErr: string | null = null
  tree.iterate({
    enter(node) {
      if (syntaxErr) return false
      if (node.type.isError) {
        const line = source.slice(0, node.from).split('\n').length
        syntaxErr = `TS1005 (line ${line}): Check the TypeScript syntax near "${source.slice(node.from, Math.min(source.length, node.to + 16)).trim()}".`
        return false
      }
    }
  })
  if (syntaxErr) return syntaxErr

  // Check simple primitive annotation mismatches, e.g. `let cups: number = "two"`
  const declared = new Map<string, {type: string, isConst: boolean}>()
  const inferLiteral = (expr: string): string | null => {
    const t = expr.trim().replace(/;$/, '').trim()
    if (/^["'`][\s\S]*["'`]$/.test(t)) return 'string'
    if (/^-?\d+(\.\d+)?$/.test(t)) return 'number'
    if (t === 'true' || t === 'false') return 'boolean'
    if (t === 'null') return 'null'
    if (t === 'undefined') return 'undefined'
    return null
  }
  const lines = source.split('\n')
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].replace(/\/\/.*$/, '').trim()
    const decl = line.match(/^(const|let)\s+(\w+)\s*:\s*(string|number|boolean)\s*=\s*(.+)$/)
    if (decl) {
      const [, kind, name, type, rhs] = decl
      declared.set(name, {type, isConst: kind === 'const'})
      const got = inferLiteral(rhs)
      if (got && got !== type) {
        return `TS2322 (line ${i + 1}): Type '${got}' is not assignable to type '${type}' for '${name}'.`
      }
      continue
    }
    const assign = line.match(/^(\w+)\s*=\s*(.+)$/)
    if (assign) {
      const [, name, rhs] = assign
      const info = declared.get(name)
      if (info) {
        if (info.isConst) return `TS2588 (line ${i + 1}): Cannot assign to '${name}' because it is a constant.`
        const got = inferLiteral(rhs)
        if (got && got !== info.type) {
          return `TS2322 (line ${i + 1}): Type '${got}' is not assignable to type '${info.type}' for '${name}'.`
        }
      }
    }
  }
  return null
}

export async function runTypeScript(source: string, signal?: AbortSignal): Promise<RunResult> {
  const err = checkTypeScript(source)
  if (err) return {text: err, problem: true}
  const {transform} = await import('sucrase')
  try {
    const compiled = transform(source, {transforms: ['typescript']}).code
    return await executeInWorker(compiled, signal)
  } catch (e) {
    return {text: e instanceof Error ? e.message : String(e), problem: true}
  }
}
