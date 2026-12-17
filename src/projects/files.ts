/// <reference types="vite/client" />
import {strToU8, zipSync} from 'fflate'
import type {Language} from '../course'

// Only include the lesson files. Never bundle a learner's build output or environment.
const sources = import.meta.glob<string>([
  '../../examples/go/{go.mod,cmd/*/*.go,internal/orders/*.go}',
  '../../examples/rust/{Cargo.toml,Cargo.lock,src/*.rs,src/bin/*.rs,tests/*.rs}',
  '../../examples/python/{orders.csv,cafe/*.py,tests/*.py}',
  '../../examples/html-css/{*.html,styles/*.css}',
  '../../examples/javascript/{package.json,board.html,src/*.mjs,tests/*.mjs}',
  '../../examples/typescript/{package.json,tsconfig.json,src/*.ts,tests/*.ts}',
  '../../examples/csharp/{Cafe.csproj,src/*.cs}',
  '../../examples/cpp/{CMakeLists.txt,src/*.cpp,src/*.hpp}',
  '../../examples/zig/{build.zig,src/*.zig}',
  '../../examples/{go,rust,python,html-css,javascript,typescript,csharp,cpp,zig}/{.gitignore,README.md}',
], {eager:true,query:'?raw',import:'default'})

export function projectFiles(language:Language) {
  const root = '../../examples/'+language+'/'
  return Object.fromEntries(Object.entries(sources).filter(([path])=>path.startsWith(root))
    .map(([path,body])=>[path.slice(root.length),body]))
}

export function archive(language:Language) {
  return zipSync(Object.fromEntries(Object.entries(projectFiles(language))
    .map(([path,body])=>['cafe-'+language+'/'+path,strToU8(body)])))
}
