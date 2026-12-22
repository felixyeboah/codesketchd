import type {Entry} from '../syllabus.ts'

export function included(lessons:Entry[]){
  return Object.fromEntries(lessons.flatMap(l=>l.reading?[[l.id,l.reading] as const]:[]))
}
