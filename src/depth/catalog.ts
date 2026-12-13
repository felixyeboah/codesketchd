import {earlyGo} from './earlyGo.ts'
import {laterGo} from './laterGo.ts'
import {rust} from './rust.ts'
import {earlyLabs} from './earlyLabs.ts'
import {laterLabs} from './laterLabs.ts'
import {rustLabs} from './rustLabs.ts'
import type {Language} from '../course.ts'

export const readings={go:{...earlyGo,...laterGo},rust}
export const workshops={go:{...earlyLabs,...laterLabs},rust:rustLabs}
export const collectionLesson={go:'5.5',rust:'9.1'}
export function chapterLab(language:Language,chapter:number) {
  return [...Object.keys(workshops[language]),collectionLesson[language]].find(id=>id.startsWith(chapter+'.'))
}
