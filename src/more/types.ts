import type {Trio} from '../types.ts'
import type {PythonLesson} from '../python/types.ts'

export type ExtraLesson=PythonLesson & {board:Trio}
export type ExtraChapter={title:string,description:string,lessons:ExtraLesson[]}
