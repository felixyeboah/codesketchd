import {earlyGo} from './earlyGo.ts'
import {laterGo} from './laterGo.ts'
import {rust} from './rust.ts'
export {workshops,chapterLab,collectionLesson} from './workshops.ts'

export const readings={go:{...earlyGo,...laterGo},rust}
