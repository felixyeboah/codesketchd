export const languageIds = ['go', 'rust', 'python', 'html-css', 'javascript', 'typescript', 'csharp', 'cpp', 'zig'] as const
export type Language = typeof languageIds[number]
export const isLanguage = (s: string): s is Language => (languageIds as readonly string[]).includes(s)

// Top-level pages outside the language courses.
export const sectionIds = ['architecture', 'databases', 'factories', 'ai-engineering', 'dsa', 'security', 'git', 'cloud', 'practice'] as const
const isSection = (s: string) => (sectionIds as readonly string[]).includes(s)

export const pad = (n: number) => String(n).padStart(2,'0')

export function hrefFor(language:Language, path='') {
  return '/'+language+(path ? '/'+path : '')
}

// Parts of a lesson page that a URL can open directly: /go/lesson/1.1/quiz (see vercel.json).
export const lessonSections = ['variables','memory','repair','lines','notes','inside','compare','quiz']

const segments = (pathname:string) => pathname.replace(/^\/+|\/+$/g,'').split('/')

export function parseRoute(pathname:string) {
  const [first='', ...rest] = segments(pathname)
  if (first === 'progress' || isSection(first)) {
    return {language: 'go' as Language, page: first === 'progress' ? 'progress-hub' : first, param: rest[0], ...(rest[1] ? {section: rest[1]} : {})}
  }
  const language:Language = isLanguage(first) ? first : 'go'
  const [page='home', param, section] = first ? rest : ['languages']
  return {language, page, param, ...(section ? {section} : {})}
}

/** The analytics labels for an address. Sections and languages come from the lists above,
 *  so a course added there is never reported as not-found. */
export function describeRoute(pathname:string): Record<string,string> {
  const [first=''] = segments(pathname)
  const {language, page, param, section} = parseRoute(pathname)
  if (!first) return {page: 'languages'}
  if (isLanguage(first)) return {language, page, ...(page === 'lesson' && param ? {lesson: param} : {})}
  if (first === 'progress') return {page}
  if (isSection(first)) return {page, course: page, ...(param ? {topic: section ? param+'/'+section : param} : {})}
  return {page: 'not-found'}
}

// Links shared before CodeSketch used paths: #lesson/1.2 (Go), #rust/chapter/3, #languages.
export function legacyPath(hash:string) {
  const route = hash.replace(/^#\/?/,'')
  if (!route || route==='languages') return '/'
  return isLanguage(route.split('/')[0]) ? '/'+route : '/go/'+route
}
