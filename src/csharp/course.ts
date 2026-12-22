import {syllabus} from '../syllabus.ts'
import type {PythonLesson} from '../python/types.ts'
import {csharpChapters1} from './chapters1.ts'
import {csharpChapters2} from './chapters2.ts'
import {csharpChapters3} from './chapters3.ts'

const chapters = [...csharpChapters1, ...csharpChapters2, ...csharpChapters3]
export const csharpCourse = syllabus(chapters)
export const csharpReadings: Record<string, PythonLesson['reading']> = {}
export const csharpExperiments: Record<string, PythonLesson['experiment']> = {}

for (const lesson of csharpCourse.lessons) {
  const {id, chapter, index} = lesson
  const {reading, experiment} = chapters[chapter].lessons[index]
  csharpReadings[id] = reading
  csharpExperiments[id] = experiment
}
