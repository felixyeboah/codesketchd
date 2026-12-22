import type {Language} from '../route.ts'
export const collectionLesson:Record<Language,string>={python:'5.3',go:'5.5',rust:'9.1','html-css':'7.1',javascript:'5.3',typescript:'5.3',csharp:'5.3',cpp:'5.3',zig:'5.3'}
export function chapterLab(language:Language,chapter:number,workshops:Record<string,Workshop>) {
  return [collectionLesson[language],...Object.keys(workshops)].find(id=>id.startsWith(chapter+'.'))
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
