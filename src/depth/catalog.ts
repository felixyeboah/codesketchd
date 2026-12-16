import {earlyGo} from './earlyGo.ts'
import {laterGo} from './laterGo.ts'
import {rust} from './rust.ts'
export {workshops,chapterLab,collectionLesson} from './workshops.ts'

import {pythonReadings} from '../python/course.ts'
import {webReadings} from '../web/course.ts'
import {jsReadings} from '../js/course.ts'
import {tsReadings} from '../ts/course.ts'
import {csharpReadings} from '../csharp/course.ts'
import {cppReadings} from '../cpp/course.ts'
import {zigReadings} from '../zig/course.ts'
import {goCourse,type Entry} from '../course.ts'
import {rustCourse} from '../rust/course.ts'
function included(lessons:Entry[]){
  return Object.fromEntries(lessons.flatMap(l=>l.reading?[[l.id,l.reading] as const]:[]))
}
export const readings={'html-css':webReadings,javascript:jsReadings,typescript:tsReadings,csharp:csharpReadings,cpp:cppReadings,zig:zigReadings,python:pythonReadings,go:{...earlyGo,...laterGo,...included(goCourse.lessons)},rust:{...rust,...included(rustCourse.lessons)}}
