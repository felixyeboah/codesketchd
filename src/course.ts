import { basics } from './basics.ts'
import { core } from './core.ts'
import { advanced } from './advanced.ts'
import { applied } from './applied.ts'
import type { Chapter, Lesson, Trio } from './types'

export type Language = 'go' | 'rust' | 'python'
export type Entry = Lesson & { chapter: number, index: number, id: string, board?: Trio }

export function syllabus(chapters: Chapter[]) {
  const lessons: Entry[] = chapters.flatMap((ch, chapter) =>
    ch.lessons.map((lesson, index) => ({ ...lesson, chapter, index, id: `${chapter+1}.${index+1}` }))
  )
  return {
    chapters, lessons,
    findLesson: (id: string | null) => lessons.find(l => l.id === id),
    chapterLessons: (n: number) => lessons.filter(l => l.chapter === n)
  }
}

export const goCourse = syllabus([...basics, ...core, ...advanced, ...applied])
export const {chapters, lessons} = goCourse
export const pad = (n: number) => String(n).padStart(2,'0')

// Published Go lesson hashes keep working. Rust uses its own namespace.
export function hrefFor(language:Language, path='') {
  if (!path) return '#'+language
  return (language==='go' ? '#' : '#'+language+'/')+path
}

export function parseRoute(hash:string) {
  const [first, ...rest] = hash.replace(/^#/,'').split('/')
  const language:Language = first==='rust'||first==='python' ? first : 'go'
  const [page='home', param, section] = first===language ? rest : [first,...rest]
  return {language, page: page || 'languages', param, ...(section ? {section} : {})}
}
