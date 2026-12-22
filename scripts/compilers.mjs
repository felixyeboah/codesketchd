// Runs the C#, C++ and Zig lesson programs. By default they go to Compiler Explorer, exactly as
// the site's Run button does. With LOCAL_COMPILERS=1 they use installed compilers instead, so
// CI doesn't send hundreds of programs to a free public service on every push.
import {spawnSync} from 'node:child_process'
import {mkdirSync, mkdtempSync, rmSync, writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {runCSharp as remoteCSharp} from '../src/csharp/runtime.ts'
import {runCpp as remoteCpp} from '../src/cpp/runtime.ts'
import {runZig as remoteZig} from '../src/zig/runtime.ts'

const local = !!process.env.LOCAL_COMPILERS
let root
function folder(name) {
  if (!root) {
    root = mkdtempSync(join(tmpdir(), 'codesketch-'))
    process.on('exit', () => rmSync(root, {recursive: true, force: true}))
  }
  const dir = join(root, name)
  mkdirSync(dir, {recursive: true})
  return dir
}
function run(cwd, command, ...args) {
  const result = spawnSync(command, args, {cwd, encoding: 'utf8', timeout: 120000,
    env: {...process.env, DOTNET_CLI_TELEMETRY_OPTOUT: '1', DOTNET_NOLOGO: '1', DOTNET_CLI_UI_LANGUAGE: 'en'}})
  if (result.error) throw result.error // the compiler isn't installed, or it hung
  return {ok: result.status === 0, text: [result.stdout, result.stderr].map(s => s.trimEnd()).filter(Boolean).join('\n')}
}
// The same shape the site's runtimes return: program output, or the compiler's complaint.
function compileAndRun(dir, compile, program) {
  const built = run(dir, ...compile)
  if (!built.ok) return {text: built.text || 'Compilation failed.', problem: true}
  const result = run(dir, ...program)
  return {text: result.text || 'Program finished with no output.', problem: !result.ok}
}

function localCpp(source) {
  const dir = folder('cpp')
  writeFileSync(join(dir, 'main.cpp'), source)
  return compileAndRun(dir, [process.env.CXX || 'g++', '-std=c++23', '-Wall', 'main.cpp', '-o', 'main'], ['./main'])
}
function localZig(source) {
  const dir = folder('zig')
  writeFileSync(join(dir, 'main.zig'), source)
  return compileAndRun(dir, ['zig', 'build-exe', 'main.zig', '-femit-bin=main'], ['./main'])
}
let restored = false
function localCSharp(source) {
  const dir = folder('csharp')
  writeFileSync(join(dir, 'Program.cs'), source)
  if (!restored) {
    writeFileSync(join(dir, 'main.csproj'), `<Project Sdk="Microsoft.NET.Sdk"><PropertyGroup>
<OutputType>Exe</OutputType><TargetFramework>net10.0</TargetFramework><Nullable>enable</Nullable>
</PropertyGroup></Project>`)
    const result = run(dir, 'dotnet', 'restore')
    if (!result.ok) throw Error(result.text)
    restored = true
  }
  return compileAndRun(dir, ['dotnet', 'build', '--no-restore', '-v', 'quiet', '-o', 'out'], ['dotnet', 'out/main.dll'])
}

export const runCSharp = local ? localCSharp : remoteCSharp
export const runCpp = local ? localCpp : remoteCpp
export const runZig = local ? localZig : remoteZig
