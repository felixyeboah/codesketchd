import type {Chapter, Lesson, Trio} from '../types'

export interface RustChapter extends Omit<Chapter,'lessons'> {
  lessons: (Lesson & {board: Trio})[]
}
