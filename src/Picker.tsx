import {useEffect, useRef, useState} from 'react'
import {ArrowRight, BookOpen, ChartNoAxesColumn, ChevronRight, Compass, Layers, Moon, Sun, X} from 'lucide-react'
import Illustration from './Illustration'
import PythonArt from './PythonArt'
import Crab from './Crab'
import WebArt from './WebArt'
import {languages} from './languages'
import {hrefFor, type Language} from './course'
import {useProgress} from './progress'
import {SoundButton} from './SoundButton'
import './picker.css'

const options = ['go','rust','python','html-css'] as const
const descriptions = {
  python: 'Write your first scripts and turn everyday tasks into small programs.',
  go: 'Build web servers and useful tools with simple, readable code.',
  rust: 'Build fast, reliable programs and see how memory works up close.',
  'html-css': 'Design real webpages, responsive layouts and polished styles live in your browser.'
}
function Choice({language}:{language:Language}) {
  const {name,chapters,lessons}=languages[language]
  const {tracks}=useProgress()
  const count=tracks[language].completed.length
  return <a data-sound={language} className={'choice '+language} href={hrefFor(language)} aria-label={'Learn '+name}>
    <div className="scene">{language==='go'? <Illustration/> : language==='python'?<PythonArt/>: language==='html-css'?<WebArt/>:<Crab/>}</div>
    <div className="choice-info">
      <h2>{name}</h2>
      <div className="counts"><BookOpen/>{chapters.length} chapters<span className="count-dot">·</span><Layers/>{lessons.length} lessons</div>
      <p>{descriptions[language]}</p>
      <div className="learn-link">Learn {name}<ArrowRight size={21}/></div>
      {count>0 && <span className="score">{Math.floor(count/lessons.length*100)}% complete</span>}
    </div>
  </a>
}

function Guide({progress,close}:{progress:boolean,close:()=>void}) {
  const modal=useRef<HTMLDialogElement>(null)
  const {tracks}=useProgress()
  const [pick,setPick]=useState<Language>()
  useEffect(()=>{
    const el=modal.current!
    el.showModal()
    return ()=>el.close()
  },[])
  return <dialog className="guide" ref={modal} aria-labelledby="guide-heading" onCancel={close} onClick={e=>{if(e.target===e.currentTarget) close()}}>
    <div>
      <button aria-label="Close" className="icon-btn" onClick={close}><X size={21}/></button>
      <h2 id="guide-heading" aria-live="polite">{progress?'My progress':pick?'Try '+languages[pick].name+' first':'What sounds fun to you?'}</h2>
      {progress ? <>
        <p>Your place in each course is saved in this browser.</p>
        {options.map(key=>{
          const {name,mascot,lessons}=languages[key]
          const {completed,resume}=tracks[key]
          return <div className="track" key={key}>
            <a href={hrefFor(key,'progress')}><img src={mascot} alt=""/>{name}<span>{completed.length} / {lessons.length} complete</span><ChevronRight size={18}/></a>
            <a href={hrefFor(key,'lesson/'+resume.id)}>{completed.length===lessons.length?'Review':'Up next'} · {resume.title} <ArrowRight size={16}/></a>
          </div>
        })}
      </> : pick ? <div className="suggestion">
        <img src={languages[pick].mascot} alt=""/>
        <p>{pick==='html-css'?'HTML & CSS lets you see every edit come alive on screen right away. Start with a café heading, master the box model, and build responsive grids.':pick==='python'?'Python lets you start with one line. Give the café a sign, count the orders and write a program that prints receipts.':pick==='go'?'Go keeps the first steps short. Print a greeting, build a few tools, then try making a server that answers requests.':'Rust lets you follow a piece of data from one place to another. Start with a greeting, then learn who owns a value and who can borrow it.'}</p>
        <a className="button primary" href={hrefFor(pick)}>Learn {languages[pick].name} <ArrowRight size={18}/></a>
        <button onClick={()=>setPick(undefined)}>Choose again</button>
      </div> : <>
        <p>Pick a goal for a suggested starting point.</p>
        {(['Building a web service for an app','Exploring how a computer manages memory','Writing my first program with fewer new rules','Designing webpages, layouts and visual styles'] as const).map((label,i)=>
          <button key={label} className="answer" onClick={()=>setPick(options[i])}>{label}<ChevronRight size={18}/></button>)}
      </>}
    </div>
  </dialog>
}

export default function Picker(){
  const {dark,setDark}=useProgress()
  const [dialog,setDialog]=useState<'help'|'progress'>()
  return <>
    <header><div className="wrap bar picker-bar">
      <a className="brand" href="/"><img src="/notebook.svg" alt=""/>CodeSketch</a>
      <div className="tools">
        <button className="progress-link" aria-label="My progress" title="My progress" onClick={()=>setDialog('progress')}><ChartNoAxesColumn/><span className="progress-text">My progress</span></button>
        <SoundButton/>
        <button className="icon-btn" onClick={()=>setDark(!dark)} aria-label={dark?'Use light theme':'Use dark theme'}>{dark?<Sun/>:<Moon/>}</button>
      </div>
    </div></header>
    <main className="picker dotted">
      <div className="pick-heading">
        <h1>Pick your <span>language<svg viewBox="0 0 315 24" aria-hidden="true"><path d="M4 14Q135-10 308 9Q317 11 307 17Q125 5 7 23Q-2 22 4 14M70 20Q144 7 266 19L282 23Q140 14 70 23Z"/></svg></span></h1>
        <p>Learn to code with animated sketches and hands-on challenges.</p>
        {[false,true].map(right=><svg key={String(right)} className={'swoop'+(right?' flip':'')} viewBox="0 0 110 78" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M103 10Q70 0 56 20C38 47 84 44 67 23Q44 0 13 67m-6-19 5 22 21-9"/>
        </svg>)}
      </div>
      <div className="language-pair">{options.map(language=><Choice key={language} language={language}/>)}</div>
      <div className="need-help"><span>Not sure where to start?</span><button onClick={()=>setDialog('help')}><Compass size={18}/>Help me choose</button></div>
    </main>
    {dialog && <Guide progress={dialog==='progress'} close={()=>setDialog(undefined)}/>}
  </>
}
