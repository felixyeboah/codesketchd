export type RunResult = {text: string, problem?: boolean}

type Line = {text: string}
interface GodboltResponse {
  code: number
  didExecute?: boolean
  timedOut?: boolean
  stdout?: Line[]
  stderr?: Line[]
  buildResult?: {
    code: number
    stdout?: Line[]
    stderr?: Line[]
  }
}

const ENDPOINT = 'https://godbolt.org/api/compiler/g152/compile'
const ANSI = /\x1b\[[0-9;]*[mK]/g

function cleanLines(lines?: Line[]): string {
  if (!lines?.length) return ''
  return lines
    .map(l => l.text.replace(ANSI, '').replaceAll('<source>', 'main.cpp').replaceAll('/app/example.cpp', 'main.cpp'))
    .join('\n')
    .trimEnd()
}

export async function runCpp(source: string, signal?: AbortSignal): Promise<RunResult> {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: {'Content-Type': 'application/json', Accept: 'application/json'},
    body: JSON.stringify({
      source,
      options: {
        userArguments: '-std=c++23 -Wall',
        compilerOptions: {executorRequest: true},
      },
    }),
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
    signal,
  })
  if (!res.ok) throw Error('Unavailable')
  const data: GodboltResponse = await res.json()
  if (signal?.aborted) return {text: '', problem: true}

  if (data.timedOut) {
    return {text: 'Stopped after the time limit. Check if your loop can finish.', problem: true}
  }

  const buildFailed = !data.didExecute || (data.buildResult && data.buildResult.code !== 0)
  if (buildFailed) {
    const buildOut = [cleanLines(data.buildResult?.stdout), cleanLines(data.buildResult?.stderr)]
      .filter(Boolean)
      .join('\n')
    const fallback = cleanLines(data.stderr)
    return {text: buildOut || fallback || 'Compilation failed.', problem: true}
  }

  const out = cleanLines(data.stdout)
  const err = cleanLines(data.stderr)
  const combined = [out, err].filter(Boolean).join('\n')
  const problem = data.code !== 0
  return {
    text: combined || (problem ? 'Program exited with an error.' : 'Program finished with no output.'),
    problem,
  }
}
