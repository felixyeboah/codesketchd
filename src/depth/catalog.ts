import {earlyGo} from './earlyGo.ts'
import {laterGo} from './laterGo.ts'
import {rust} from './rust.ts'
export {workshops,chapterLab,collectionLesson} from './workshops.ts'

import {pythonReadings} from '../python/course.ts'
export const readings={python:pythonReadings,go:{...earlyGo,...laterGo},rust}
