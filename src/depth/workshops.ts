import {earlyLabs} from './earlyLabs.ts'
import {laterLabs} from './laterLabs.ts'
import {rustLabs} from './rustLabs.ts'
import type {Language} from '../course.ts'

import {pythonLabs} from '../python/labs.ts'
import {webLabs} from '../web/labs.ts'
import {jsLabs} from '../js/labs.ts'
import {tsLabs} from '../ts/labs.ts'
import {csharpLabs} from '../csharp/labs.ts'
import {cppLabs} from '../cpp/labs.ts'
import {zigLabs} from '../zig/labs.ts'
import {goBugs,rustBugs,pythonBugs} from '../more/bugs.ts'
export const workshops:Record<Language,Record<string,Workshop>>={
  python:{...pythonLabs,...pythonBugs},
  go:{...earlyLabs,...laterLabs,...goBugs},
  rust:{...rustLabs,...rustBugs},
  'html-css':webLabs,
  javascript:jsLabs,
  typescript:tsLabs,
  csharp:csharpLabs,
  cpp:cppLabs,
  zig:zigLabs,
}
export const collectionLesson:Record<Language,string>={python:'5.3',go:'5.5',rust:'9.1','html-css':'7.1',javascript:'5.3',typescript:'5.3',csharp:'5.3',cpp:'5.3',zig:'5.3'}
export function chapterLab(language:Language,chapter:number) {
  return [collectionLesson[language],...Object.keys(workshops[language])].find(id=>id.startsWith(chapter+'.'))
}

export type Workshop = {
  title:string
  setup:string
  broken:string
  diagnostic:string
  cause:string
  fixed:string
  output:string
  takeaway:string
}
