import {whyPython} from '../python/course.ts'
import type {Entry,Language} from '../course.ts'
import {sharedReason,type Reason} from './sharedReasons.ts'
import {whyGoFirst} from './whyGoFirst.ts'
import {whyGoLast} from './whyGoLast.ts'
import {whyRust} from './whyRust.ts'

export function reasonFor(lesson:Entry,language:Language,line:number):Reason {
  if(language==='python')return whyPython[lesson.id+':'+line]
  const notes=language==='rust'?whyRust:lesson.chapter<8?whyGoFirst:whyGoLast
  return notes[lesson.id+':'+line]??sharedReason(lesson,language,line)!
}
