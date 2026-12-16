import {ArrowUpRight, Check} from 'lucide-react'
import type {Language} from '../course'
import {useProgress} from '../progress'
import {useBrowserValue} from '../browserState'
import './path.css'

export const stages = [
  {id:'beginner',level:'Beginner',title:'Set up a repo',words:'project setup github git init commit staging gitignore folder layout terminal repository repositories command line cli'},
  {id:'intermediate',level:'Intermediate',title:'Store orders',words:'repository pattern model testing tests storage memory order'},
  {id:'advanced',level:'Advanced',title:'Microservices',words:'microservices http api monorepo workspace network timeout status service failure egg restaurant monolith idempotency retry trace endpoint'},
]

export function savedStages(language:Language){
  try{
    const saved=JSON.parse(localStorage.getItem('gosketch-'+language+'-cafe')??'[]')
    return stages.filter(s=>Array.isArray(saved)&&saved.includes(s.id)).map(s=>s.id)
  }catch{return []}
}

export function Cup(){
  return <svg className="cafe-cup" viewBox="0 0 126 102" fill="none" stroke="#182028" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <ellipse cx="62" cy="87" rx="53" ry="9" fill="#fffefa"/>
    <path d="M18 87q24 7 64 3"/>
    <g transform="rotate(-10 87 45)">
      <path d="M65 9h44l-1 55-6-5-5 5-6-5-6 5-5-6-7 6-7-4Z" fill="#fffefa"/>
      <path d="M74 19h24m-24 8h15m6 0h4m-24 8h11m8 0h5"/>
    </g>
    <path d="M81 47C119 28 120 79 80 74l2-10c23 2 23-18 2-8" fill="#ffcf4d"/>
    <path d="M14 39q2 47 37 48 33 0 37-48" fill="#ffcf4d"/>
    <ellipse cx="51" cy="39" rx="37" ry="9" fill="#fffefa"/>
    <path d="M21 43q25-14 60 0-30 10-60 0" fill="#b86a44" strokeWidth="1.6"/>
    <path className="cafe-steam" d="M35 26Q25 19 35 9m13 16C59 17 40 15 50 4"/>
    <path d="M37 59v3m27-3v3m-19 4q5 9 11 0"/>
    <path d="m10 14 2 6 5 1-5 2-2 6-2-6-6-2 6-1Z" fill="#ffcf4d" strokeWidth="1.6"/>
  </svg>
}

export const webStageTitles: Record<string, string> = {
  beginner: 'Set up a site',
  intermediate: 'Tokens & styles',
  advanced: 'Responsive layout',
}
export function stageTitle(language: Language, stage: {id: string, title: string}) {
  return language === 'html-css' ? webStageTitles[stage.id] ?? stage.title : stage.title
}

export function ProjectSteps({current,done=[]}:{current?:string,done?:string[]}) {
  const {href,language}=useProgress()
  return <div className="cafe-steps">{stages.map((s,i)=>
    <a key={s.id} aria-current={current===s.id?'step':undefined} href={href(s.id==='beginner'?'projects':'projects/'+s.id)}>
      <b>{done.includes(s.id)?<Check size={17} aria-label="Complete"/>:i+1}</b>
      <span><small>{s.level}</small>{stageTitle(language,s)}</span>
      {!current && <ArrowUpRight size={16}/>}
    </a>)}</div>
}

export function ProjectPath({term=''}:{term?:string}) {
  const {name,language}=useProgress()
  const search = ['sketch café cafe projects',name,language==='html-css'?'html css website responsive grid flexbox tokens stylesheet':language==='javascript'?'javascript node esm http fetch test promise':language==='typescript'?'typescript tsconfig interface node http strict types':language==='csharp'?'csharp c# dotnet csproj interface linq record http async':language==='cpp'?'cpp c++ cmake vector optional unique_ptr raii socket http':language==='zig'?'zig build allocator arraylist comptime defer error union socket http':language==='python'?'python unittest dictionary venv package list':language==='go'?'go mod interface':'cargo trait', ...stages.map(s=>s.level+' '+s.title+' '+s.words)].join(' ').toLowerCase()
  if(term && !search.includes(term))return null
  const [done]=useBrowserValue(()=>savedStages(language),[] as string[],[language])
  return <section className="project-finish">
    <h2>Put it all together</h2>
    <p>{language==='html-css'?'Ready to build with HTML & CSS? Start with semantic pages, organize design tokens, and ship a responsive café website.':'Ready to build with '+name+'? Start with a receipt, then turn the café into two services.'}</p>
    <div className="cafe-path dotted">
    <div className="cafe-label"><Cup/><div><span className="chapter-num">{name} project</span><h3>Sketch Café</h3>{done.length>0 && <small>{done.length} of 3 stages complete</small>}</div></div>
    <ProjectSteps done={done}/>
    </div>
  </section>
}
