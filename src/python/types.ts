import type {Chapter,Lesson} from '../types.ts'

export type PythonLesson=Lesson & {
  reading:[heading:string,body:string,gotcha:string,puzzle:string,answer:string]
  experiment:[from:string,to:string,explanation:string,changedOutput:string]
  notes:[caption:string,label:string,value:string,why:string,whatIf:string][]
}
export type PythonChapter=Omit<Chapter,'lessons'> & {lessons:PythonLesson[]}
