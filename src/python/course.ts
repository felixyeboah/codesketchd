import {morePython} from '../more/python.ts'
import {syllabus} from '../syllabus.ts'
import type {Notes} from '../depth/lineGuide.ts'
import type {PythonLesson} from './types.ts'
import {basics} from './basics.ts'
import {applied} from './applied.ts'
import {boards} from './boards.ts'

const chapters=[...basics,...applied,...morePython]
export const pythonCourse=syllabus(chapters)
export const linesPython:Notes={}
export const whyPython:Record<string,[string,string]>={}
export const pythonReadings:Record<string,PythonLesson['reading']>={}
export const pythonExperiments:Record<string,PythonLesson['experiment']>={}

for(const lesson of pythonCourse.lessons){
  const {id,chapter,index,code}=lesson
  const {notes,reading,experiment}=chapters[chapter].lessons[index]
  lesson.board??=boards[id]
  pythonReadings[id]=reading
  pythonExperiments[id]=experiment
  let n=0
  code.split('\n').forEach((source,i)=>{
    if(!source.trim())return
    const [caption,label,value,why,change]=notes[n++]
    const key=id+':'+(i+1)
    linesPython[key+':'+source.trim()]=[caption,label,value]
    whyPython[key]=[why,change]
  })
}
