import {ArrowUpRight, Check} from 'lucide-react'
import type {Language} from '../course'
import {useProgress} from '../progress'
import {useBrowserValue} from '../browserState'
import {getProject, getStage, projectCatalog, type StageId} from './catalog'
import './path.css'

export const stages: {id: StageId, level: string, title: string}[] = [
  {id: 'beginner', level: 'Stage 1', title: 'Set up'},
  {id: 'intermediate', level: 'Stage 2', title: 'Core logic'},
  {id: 'advanced', level: 'Stage 3', title: 'Capstone'},
]

export function savedStages(language: Language) {
  try {
    const saved = JSON.parse(localStorage.getItem('gosketch-' + language + '-cafe') ?? '[]')
    return stages.filter(s => Array.isArray(saved) && saved.includes(s.id)).map(s => s.id)
  } catch { return [] }
}

export function Cup() {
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

export function stageTitle(language: Language, stage: {id: string, title?: string}) {
  return getStage(language, stage.id).title
}

export function stageLabel(language: Language, stage: {id: string, level?: string}) {
  return getStage(language, stage.id).label
}

export function ProjectSteps({current, done = []}: {current?: string, done?: string[]}) {
  const {href, language} = useProgress()
  const proj = getProject(language)
  return <div className="cafe-steps">{proj.stages.map((s, i) =>
    <a key={s.id} aria-current={current === s.id ? 'step' : undefined} href={href(s.id === 'beginner' ? 'projects' : 'projects/' + s.id)}>
      <b>{done.includes(s.id) ? <Check size={17} aria-label="Complete"/> : i + 1}</b>
      <span><small>{s.label}</small>{s.title}</span>
      {!current && <ArrowUpRight size={16}/>}
    </a>)}</div>
}

export function ProjectPath({term = ''}: {term?: string}) {
  const {name, language} = useProgress()
  const proj = projectCatalog[language]
  const search = [
    'sketch café cafe projects capstone',
    name,
    proj.domain,
    proj.tagline,
    ...proj.stages.map(s => `${s.label} ${s.title} ${s.words}`),
  ].join(' ').toLowerCase()
  if (term && !search.includes(term)) return null
  const [done] = useBrowserValue(() => savedStages(language), [] as string[], [language])
  return <section className="project-finish">
    <h2>Put it all together</h2>
    <p>{proj.tagline}</p>
    <div className="cafe-path dotted">
      <div className="cafe-label">
        <Cup/>
        <div>
          <span className="chapter-num">{proj.domain}</span>
          <h3>Sketch Café</h3>
          {done.length > 0 && <small>{done.length} of 3 stages complete</small>}
        </div>
      </div>
      <ProjectSteps done={done}/>
    </div>
  </section>
}
