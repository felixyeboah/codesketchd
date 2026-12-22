import {syllabus} from '../syllabus.ts'
import type {PythonLesson} from '../python/types.ts'
import {chapters1} from './chapters1.ts'
import {chapters2} from './chapters2.ts'
import {chapters3} from './chapters3.ts'

const chapters = [...chapters1, ...chapters2, ...chapters3]
export const webCourse = syllabus(chapters)
export const webReadings: Record<string, PythonLesson['reading']> = {}
export const webExperiments: Record<string, PythonLesson['experiment']> = {}

for (const lesson of webCourse.lessons) {
  const {id, chapter, index} = lesson
  const {reading, experiment} = chapters[chapter].lessons[index]
  webReadings[id] = reading
  webExperiments[id] = experiment
}
