import {syllabus} from '../syllabus.ts'
import type {PythonLesson} from '../python/types.ts'
import {cppChapters1} from './chapters1.ts'
import {cppChapters2} from './chapters2.ts'
import {cppChapters3} from './chapters3.ts'

const chapters = [...cppChapters1, ...cppChapters2, ...cppChapters3]
export const cppCourse = syllabus(chapters)
export const cppReadings: Record<string, PythonLesson['reading']> = {}
export const cppExperiments: Record<string, PythonLesson['experiment']> = {}

for (const lesson of cppCourse.lessons) {
  const {id, chapter, index} = lesson
  const {reading, experiment} = chapters[chapter].lessons[index]
  cppReadings[id] = reading
  cppExperiments[id] = experiment
}
