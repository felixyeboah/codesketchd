import {moreRust} from '../more/rust.ts'
import {syllabus} from '../syllabus.ts'
import {basics} from './basics.ts'
import {core} from './core.ts'
import {applied} from './applied.ts'

export const rustCourse = syllabus([...basics, ...core, ...applied, ...moreRust],11)
