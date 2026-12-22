// Every language's study notes at once, for the build and the checks in scripts/.
// Lesson pages load one language through pack.ts.
import type {Language} from '../route.ts'
import {addPack, type Pack} from './pack.ts'
import python from './packs/python.ts'
import go from './packs/go.ts'
import rust from './packs/rust.ts'
import html from './packs/html-css.ts'
import javascript from './packs/javascript.ts'
import typescript from './packs/typescript.ts'
import csharp from './packs/csharp.ts'
import cpp from './packs/cpp.ts'
import zig from './packs/zig.ts'

export {chapterLab, collectionLesson} from './workshops.ts'

const packs:Record<Language,Pack> = {python, go, rust, 'html-css': html, javascript, typescript, csharp, cpp, zig}
for(const [language,pack] of Object.entries(packs)) addPack(language as Language,pack)

const pick = <K extends keyof Pack>(key:K) => Object.fromEntries(Object.entries(packs).map(([l,p])=>[l,p[key]])) as Record<Language,Pack[K]>
export const readings = pick('readings')
export const workshops = pick('workshops')
export const cases = pick('cases')
export const variableStories = pick('story')
