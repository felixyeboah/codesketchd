import {syllabus} from '../syllabus.ts'
import type {PythonLesson} from '../python/types.ts'
import {zigChapters1} from './chapters1.ts'
import {zigChapters2} from './chapters2.ts'
import {zigChapters3} from './chapters3.ts'

const chapters = [...zigChapters1, ...zigChapters2, ...zigChapters3]
export const zigCourse = syllabus(chapters)
export const zigReadings: Record<string, PythonLesson['reading']> = {}
export const zigExperiments: Record<string, PythonLesson['experiment']> = {}

for (const lesson of zigCourse.lessons) {
  const {id, chapter, index} = lesson
  const {reading, experiment} = chapters[chapter].lessons[index]
  zigReadings[id] = reading
  zigExperiments[id] = experiment
}
