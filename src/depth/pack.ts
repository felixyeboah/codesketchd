import type {Entry} from '../syllabus.ts'
import type {Language} from '../route.ts'
import type {Notes} from './lineGuide.ts'
import type {Workshop} from './workshops.ts'
import type {Case} from './cases.ts'
import type {Story} from './variables.ts'

export type Variation = readonly [before:string, after:string, reason:string, output?:string]
/** A language's study notes: everything a lesson page shows beyond the lesson itself. */
export type Pack = {
  readings: Record<string, readonly string[]>
  workshops: Record<string, Workshop>
  cases: Record<number, Case>
  story: Story
  experiments?: Record<string, Variation>
  // By lesson, because Go keeps its early and late chapters apart and their keys overlap.
  lines?: (lesson:Entry) => Notes
  why?: (lesson:Entry) => Record<string, [why:string, change:string]>
}

const loaded: Partial<Record<Language, Pack>> = {}
export const addPack = (language:Language, pack:Pack) => { loaded[language] = pack }
export function packFor(language:Language):Pack {
  const pack = loaded[language]
  if(!pack) throw Error(`Load the ${language} study notes before rendering a lesson`)
  return pack
}

const loaders:Record<Language,()=>Promise<{default:Pack}>> = {
  python: () => import('./packs/python.ts'),
  go: () => import('./packs/go.ts'),
  rust: () => import('./packs/rust.ts'),
  'html-css': () => import('./packs/html-css.ts'),
  javascript: () => import('./packs/javascript.ts'),
  typescript: () => import('./packs/typescript.ts'),
  csharp: () => import('./packs/csharp.ts'),
  cpp: () => import('./packs/cpp.ts'),
  zig: () => import('./packs/zig.ts'),
}
export async function loadPack(language:Language) {
  if(!loaded[language]) addPack(language, (await loaders[language]()).default)
}

export function experiment(lesson:Entry, language:Language) {
  const [before,after,reason] = lesson.experiment ?? packFor(language).experiments![lesson.id]
  return {before,after,reason,code:lesson.code.replace(before,()=>after)}
}
