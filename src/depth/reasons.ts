import type {Entry} from '../syllabus.ts'
import type {Language} from '../route.ts'
import {packFor} from './pack.ts'
import {sharedReason,type Reason} from './sharedReasons.ts'

export function reasonFor(lesson:Entry,language:Language,line:number):Reason {
  if(lesson.notes){
    const index=lesson.code.split('\n').slice(0,line-1).filter(s=>s.trim()).length
    const [,,,why,change]=lesson.notes[index]
    return [why,change]
  }
  const note=packFor(language).why?.(lesson)[lesson.id+':'+line]
  return language==='python'?note!:note??sharedReason(lesson,language,line)!
}
