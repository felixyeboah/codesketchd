import {syllabus} from '../syllabus.ts'
import type {PythonLesson} from '../python/types.ts'
import {jsChapters1} from './chapters1.ts'
import {jsChapters2} from './chapters2.ts'
import {jsChapters3} from './chapters3.ts'

const chapters = [...jsChapters1, ...jsChapters2, ...jsChapters3]
export const jsCourse = syllabus(chapters)
export const jsReadings: Record<string, PythonLesson['reading']> = {}
export const jsExperiments: Record<string, PythonLesson['experiment']> = {}

for (const lesson of jsCourse.lessons) {
  const {id, chapter, index} = lesson
  const {reading, experiment} = chapters[chapter].lessons[index]
  jsReadings[id] = reading
  jsExperiments[id] = experiment
}
