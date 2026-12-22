import {syllabus} from '../syllabus.ts'
import type {PythonLesson} from '../python/types.ts'
import {tsChapters1} from './chapters1.ts'
import {tsChapters2} from './chapters2.ts'
import {tsChapters3} from './chapters3.ts'

const chapters = [...tsChapters1, ...tsChapters2, ...tsChapters3]
export const tsCourse = syllabus(chapters)
export const tsReadings: Record<string, PythonLesson['reading']> = {}
export const tsExperiments: Record<string, PythonLesson['experiment']> = {}

for (const lesson of tsCourse.lessons) {
  const {id, chapter, index} = lesson
  const {reading, experiment} = chapters[chapter].lessons[index]
  tsReadings[id] = reading
  tsExperiments[id] = experiment
}
