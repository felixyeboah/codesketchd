import type {Language} from './route.ts'
import type {languages} from './languages.ts'

export type FullCourse = typeof languages[Language]
const loaders: Record<Language, () => Promise<{default: FullCourse}>> = {
  python: () => import('./courses/python.ts'),
  go: () => import('./courses/go.ts'),
  rust: () => import('./courses/rust.ts'),
  'html-css': () => import('./courses/html-css.ts'),
  javascript: () => import('./courses/javascript.ts'),
  typescript: () => import('./courses/typescript.ts'),
  csharp: () => import('./courses/csharp.ts'),
  cpp: () => import('./courses/cpp.ts'),
  zig: () => import('./courses/zig.ts'),
}
const loaded: Partial<Record<Language, FullCourse>> = {}

/** Fetches a language's lessons and glossary. Call before rendering any of its pages. */
export async function loadCourse(language: Language) {
  return loaded[language] ??= (await loaders[language]()).default
}
export const addCourse = (language: Language, course: FullCourse) => { loaded[language] = course }
export const loadedCourse = (language: Language) => loaded[language]
