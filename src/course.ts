// Go's lessons. Browser code takes helpers from route.ts and syllabus.ts, and lessons from
// courseLoader.ts: a value import from here would put the whole Go course in the main bundle.
import {moreGo} from './more/go.ts'
import { basics } from './basics.ts'
import { core } from './core.ts'
import { advanced } from './advanced.ts'
import { applied } from './applied.ts'
import {syllabus} from './syllabus.ts'
export {syllabus, type Entry} from './syllabus.ts'
export {pad, hrefFor, lessonSections, parseRoute, legacyPath, type Language} from './route.ts'

export const goCourse = syllabus([...basics, ...core, ...advanced, ...applied, ...moreGo],15)
export const {chapters, lessons} = goCourse
