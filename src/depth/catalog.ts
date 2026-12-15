import {earlyGo} from './earlyGo.ts'
import {laterGo} from './laterGo.ts'
import {rust} from './rust.ts'
export {workshops,chapterLab,collectionLesson} from './workshops.ts'

import {pythonReadings} from '../python/course.ts'
import {webReadings} from '../web/course.ts'
import {goCourse,type Entry} from '../course.ts'
import {rustCourse} from '../rust/course.ts'
function included(lessons:Entry[]){
  return Object.fromEntries(lessons.flatMap(l=>l.reading?[[l.id,l.reading] as const]:[]))
}
export const readings={'html-css':webReadings,python:pythonReadings,go:{...earlyGo,...laterGo,...included(goCourse.lessons)},rust:{...rust,...included(rustCourse.lessons)}}
