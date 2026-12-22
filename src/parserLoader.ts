import type {LRParser} from '@lezer/lr'
import type {Language} from './route.ts'

// Lessons colour and explain code while they render, so they need a parser for their language
// but not the editor. Each parser is its own download.
const rust = () => import('./parsers/rust.ts')
const loaders: Record<Language, () => Promise<{default: LRParser}>> = {
  python: () => import('./parsers/python.ts'),
  go: () => import('./parsers/go.ts'),
  rust,
  'html-css': () => import('./parsers/html-css.ts'),
  javascript: () => import('./parsers/javascript.ts'),
  typescript: () => import('./parsers/typescript.ts'),
  csharp: () => import('./parsers/csharp.ts'),
  cpp: () => import('./parsers/cpp.ts'),
  zig: rust, // close enough to read Zig's tokens; no Zig grammar is published
}
const loaded: Partial<Record<Language, LRParser>> = {}

/** Fetches a language's parser. Call before rendering a lesson or explaining code. */
export async function loadParser(language: Language) {
  return loaded[language] ??= (await loaders[language]()).default
}
export function parserFor(language: Language): LRParser {
  const parser = loaded[language]
  if (!parser) throw Error(`Load the ${language} parser before reading its code`)
  return parser
}
