import type {ExtraLesson} from './more/types.ts'
import {moreGo} from './more/go.ts'
import { basics } from './basics.ts'
import { core } from './core.ts'
import { advanced } from './advanced.ts'
import { applied } from './applied.ts'
import type { Chapter, Lesson, Trio } from './types'

export type Language = 'go' | 'rust' | 'python' | 'html-css' | 'javascript' | 'typescript' | 'csharp' | 'cpp' | 'zig'
export type Entry = Lesson & Partial<Pick<ExtraLesson,"notes"|"reading"|"experiment">> & { chapter: number, index: number, id: string, board?: Trio }

// Chapter indexes are permanent URL and progress keys. A new topic can
// precede the capstone in reading order without taking over a saved lesson.
export function syllabus(chapters: Chapter[], capstone?:number) {
  const chapterOrder=chapters.map((_,i)=>i).filter(i=>i!==capstone)
  if(capstone!==undefined)chapterOrder.push(capstone)
  const lessons: Entry[] = chapterOrder.flatMap(chapter =>
    chapters[chapter].lessons.map((lesson, index) => ({ ...lesson, chapter, index, id: `${chapter+1}.${index+1}` }))
  )
  return {
    chapters, lessons, chapterOrder,
    findLesson: (id: string | null) => lessons.find(l => l.id === id),
    chapterLessons: (n: number) => lessons.filter(l => l.chapter === n)
  }
}

export const goCourse = syllabus([...basics, ...core, ...advanced, ...applied, ...moreGo],15)
export const {chapters, lessons} = goCourse
export const pad = (n: number) => String(n).padStart(2,'0')

export function hrefFor(language:Language, path='') {
  return '/'+language+(path ? '/'+path : '')
}

// Parts of a lesson page that a URL can open directly: /go/lesson/1.1/quiz (see vercel.json).
export const lessonSections = ['variables','memory','repair','lines','notes','inside','compare','quiz']

export function parseRoute(pathname:string) {
  const [first='', ...rest] = pathname.replace(/^\/+|\/+$/g,'').split('/')
  if (first === 'progress') {
    return {language: 'go' as Language, page: 'progress-hub', param: rest[0], ...(rest[1] ? {section: rest[1]} : {})}
  }
  if (first === 'architecture' || first === 'databases' || first === 'factories' || first === 'ai-engineering' || first === 'dsa' || first === 'security' || first === 'git' || first === 'cloud' || first === 'practice') {
    return {language: 'go' as Language, page: first, param: rest[0], ...(rest[1] ? {section: rest[1]} : {})}
  }
  const language:Language = first==='rust'||first==='python'||first==='html-css'||first==='javascript'||first==='typescript'||first==='csharp'||first==='cpp'||first==='zig' ? first : 'go'
  const [page='home', param, section] = first ? rest : ['languages']
  return {language, page, param, ...(section ? {section} : {})}
}

// Links shared before CodeSketch used paths: #lesson/1.2 (Go), #rust/chapter/3, #languages.
export function legacyPath(hash:string) {
  const route = hash.replace(/^#\/?/,'')
  if (!route || route==='languages') return '/'
  return /^(go|rust|python|html-css|javascript|typescript|csharp|cpp|zig)(\/|$)/.test(route) ? '/'+route : '/go/'+route
}
