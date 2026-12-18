import {ProjectArt} from './ProjectArt'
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
        <ProjectArt language={language}/>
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
