import { basics } from './basics.ts'
import { core } from './core.ts'
import { advanced } from './advanced.ts'
import { applied } from './applied.ts'

export const chapters = [...basics, ...core, ...advanced, ...applied]
export const lessons = chapters.flatMap((ch, chapter) =>
  ch.lessons.map((lesson, index) => ({ ...lesson, chapter, index, id: `${chapter+1}.${index+1}` }))
)
export type Entry = typeof lessons[number]
export const findLesson = (id: string | null) => lessons.find(l => l.id === id)
export const chapterLessons = (n: number) => lessons.filter(l => l.chapter === n)
export const pad = (n: number) => String(n).padStart(2,'0')
