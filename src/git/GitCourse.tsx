import {PracticeLab, labIds} from './Labs'
import {Concepts, Walkthrough, CaseStudy, Mastery} from './Study'
import {foundations} from './foundations'
import {teamwork} from './teamwork'
import {delivery} from './delivery'
import type {Study} from './studyTypes'
import {useEffect, useState} from 'react'
import {ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown, Coffee, GitBranch,
  GitPullRequest, Moon, Rocket, Sun, Terminal, X} from 'lucide-react'
import {useBrowserValue} from '../browserState'
import {useProgress} from '../progress'
import {SearchTrigger} from '../CommandPalette'
import {Mascot} from '../Mascot'
import {gitLessons,tracks} from './catalog'
import {track} from '../analytics'
import {CafeArt} from './CafeArt'
import {Graph} from './Graph'
import '../architecture/architecture.css'
import './git.css'

const studies:Record<string,Study>={...foundations,...teamwork,...delivery}
const chapterIcons = [Coffee, GitBranch, GitPullRequest, Rocket, Terminal]
const key='gosketch-git-done'
function read(){
  try {
    const data=JSON.parse(localStorage.getItem(key) || '[]')
    return gitLessons.filter(l=>Array.isArray(data)&&data.includes(l.id)).map(l=>l.id)
  } catch {return []}
}
const demo=[
  ['git log --oneline','Two commits on main. HEAD marks the commit you’re working from. The menu lists tea.'],
  ['git switch -c cocoa','Both names point to Menu. The dashed line shows where your next commit will go.'],
  ['echo "Cocoa 4" >> menu.txt\ngit add menu.txt && git commit -m "Add cocoa"','Only cocoa advances. The main menu still lists tea alone.'],
  ['git switch main\necho "8am" > hours.txt\ngit add hours.txt && git commit -m "New hours"','The branches diverge. Each has a change the other lacks.'],
  ['git merge cocoa','The merge has two parents. The café now has both cocoa and new hours.']
]
function Simulator(){
  const [phase,set]=useState(0)
  return <section className="git-demo dotted">
    <Graph phase={phase}/>
    <div>
      <span className="git-note">Branch lab · {phase+1} / 5</span>
      <h2>Watch two branches meet</h2>
      <div className="git-frames" aria-live="polite" aria-atomic="true">
        {demo.map(([command,description],i)=>
          <div key={command} aria-hidden={i!==phase}>
            <pre>{command}</pre><p>{description}</p>
          </div>
        )}
      </div>
      <div className="git-row">
        <button className="button" disabled={!phase} onClick={()=>set(phase-1)}>Back</button>
        <button className="button primary" onClick={()=>set((phase+1)%5)}>{phase===4?'Replay':'Next step'} <ArrowRight size={16}/></button>
      </div>
    </div>
  </section>
}

const sections=['Sketch','Example','Lab','Case study','Quiz']
function LessonGuide({lab}:{lab:boolean}){
  const [current,set]=useState('Sketch')
  useEffect(()=>{
    const targets=sections.map(label=>document.getElementById('git-'+label.split(' ')[0]))
    function update(){
      let visible='Sketch'
      targets.forEach((target,i)=>{
        if(target&&target.getBoundingClientRect().top<innerHeight*0.32)visible=sections[i]
      })
      set(innerHeight+scrollY>=document.documentElement.scrollHeight-2?'Quiz':visible)
    }
    update()
    window.addEventListener('scroll',update,{passive:true})
    return ()=>window.removeEventListener('scroll',update)
  },[])
  return <div className="git-guide" role="group" aria-label="Jump to a lesson section">
    <strong>In this lesson</strong>
    {sections.filter(label=>lab||label!=='Lab').map((label,i)=>
      <button key={label} aria-current={current===label?'location':undefined} onClick={()=>{
        const target=document.getElementById('git-'+label.split(' ')[0])
        target?.focus({preventScroll:true})
        target?.scrollIntoView()
      }}><span>{i+1}</span>{label}</button>
    )}
  </div>
}

export default function GitCourse({id}:{id?:string}){
  const {dark,setDark}=useProgress()
  const [done,save]=useBrowserValue(read,[])
  const [labOpen,showLab]=useState(false)
  function toggleLab(){
    showLab(!labOpen)
    requestAnimationFrame(()=>{
      const target=document.getElementById(labOpen?'lab-trigger':'branch-lab')
      target?.focus({preventScroll:true})
      target?.scrollIntoView({block:'nearest'})
    })
  }
  const [notice,warn]=useState(false)
  const index=gitLessons.findIndex(l=>l.id===id)
  const lesson=gitLessons[index]
  const study=lesson&&studies[lesson.id]
  const lab=lesson&&labIds.has(lesson.id)
  const next=gitLessons[index+1]
  const resume=gitLessons.find(l=>!done.includes(l.id))
  function complete(){
    if(done.includes(lesson.id))return
    const updated=[...done,lesson.id]
    save(updated)
    track('lesson_completed',{course:'git',lesson:lesson.id})
    try{localStorage.setItem(key,JSON.stringify(updated))}catch{warn(true)}
  }
  return <>
    <header><div className="wrap bar picker-bar">
      <div className="course-brand"><a className="brand" href="/"><Mascot src="/notebook.svg"/>CodeSketch</a>
        <a className="arch-crumb-pill" href="/git">Git</a></div>
      <div className="tools"><SearchTrigger/><a className="arch-progress-chip" href="/progress">{done.length}/{gitLessons.length}</a>
        <button className="icon-btn" aria-label="Toggle theme" onClick={()=>setDark(!dark)}>{dark?<Sun/>:<Moon/>}</button>
      </div>
    </div></header>
    {!lesson ? <main className="git-course">
      <section className="hero dotted"><div className="wrap hero-inner"><div className="hero-copy">
        <span className="git-note">{tracks.length} chapters · {gitLessons.length} lessons · {labIds.size} labs</span>
        <h1>Git <span>&amp;</span> GitHub</h1>
        <p>Build a café menu with a teammate. Practice on simulated files, review pull requests and solve a case in every lesson.</p>
        <div className="git-row">
          <a className="button primary" href={'/git/'+(resume??gitLessons[0]).id}>{!resume?'Review course':done.length?'Continue learning':'Start lesson one'} <ArrowRight size={18}/></a>
          <button className="button" id="lab-trigger" aria-controls="branch-lab" aria-expanded={labOpen} onClick={toggleLab}>
            <GitBranch size={17}/>{labOpen?'Hide branch lab':'Try branch lab'}
          </button>
        </div>
      </div><CafeArt/></div></section>
      <div className="wrap git-index">
        <div id="branch-lab" hidden={!labOpen} tabIndex={-1} role="region" aria-label="Branch lab">
          <button aria-label="Close lab" className="icon-btn" onClick={toggleLab}><X size={17}/></button>
          <Simulator/>
        </div>
        <div className="git-roadmap">
          <h2>Course outline</h2>
          <span>{done.length} of {gitLessons.length} complete</span>
        </div>
        {tracks.map((track,i)=>{
          const Icon=chapterIcons[i]
          const lessons=gitLessons.filter(l=>l.track===track)
          const completed=lessons.filter(l=>done.includes(l.id)).length
          return <details className="git-chapter" key={track} open={track===(resume??gitLessons[0]).track}>
            <summary>
              <span className="git-badge"><Icon size={23}/></span>
              <span><small>Chapter {i+1}</small>{track}</span>
              <span className="git-count">{completed===lessons.length?<Check aria-label="Completed"/>:completed+' / '+lessons.length}</span>
              <ChevronDown className="git-chevron" size={19}/>
            </summary>
            <div className="git-links">{lessons.map(l=>
              <a key={l.id} href={'/git/'+l.id} className={l===resume?'git-current':undefined}>
                <span className="git-number">{done.includes(l.id)?<Check size={17} aria-label="Completed"/>:String(gitLessons.indexOf(l)+1).padStart(2,'0')}</span>
                <span>{l.title}</span>
                {labIds.has(l.id)&&<small>Lab</small>}
                <ArrowRight size={17}/>
              </a>
            )}</div>
          </details>
        })}
        <details className="git-updates">
          <summary>What’s new on GitHub?<ChevronDown className="git-chevron" size={19}/></summary>
          <p>Features can depend on your plan, rollout and organization settings. Preview labels below describe the original announcements.</p>
        {[
          ['July 2026 · Stacked pull requests preview',gitLessons[11].source],
          ['October 2026 · Async merge API release','https://github.blog/changelog/2026-10-01-github-async-merge-api-generally-available/'],
          ['November 2026 · Repository boards preview',gitLessons[9].source],
          ['Read the latest GitHub changelog','https://github.blog/changelog/']
        ].map(([label,url])=><a key={url} className="git-source" href={url}>{label}<ArrowUpRight size={16}/></a>)}</details>
      </div>
    </main> : <main className="wrap subpage git-course git-lesson">
      <a className="back" href="/git"><ArrowLeft size={17}/>Git &amp; GitHub</a>
      <div className="git-layout">
        <LessonGuide lab={lab}/>
        <article>
          <div className="git-part" id="git-Sketch" tabIndex={-1}>
            <div className="git-note">Lesson {index+1} of {gitLessons.length} · {lesson.track}</div>
            <h1>{lesson.title}</h1>
            <Concepts study={study} id={lesson.id}/>
          </div>
          <div className="git-part" id="git-Example" tabIndex={-1}><Walkthrough study={study} lesson={lesson}/></div>
          {lab&&<div className="git-part" id="git-Lab" tabIndex={-1}>
            {lesson.id==='branches'?<Simulator/>:<PracticeLab id={lesson.id}/>}
          </div>}
          <div className="git-part" id="git-Case" tabIndex={-1}><CaseStudy study={study}/></div>
          <div className="git-part" id="git-Quiz" tabIndex={-1}>
            <Mastery lesson={lesson} study={study} complete={complete} done={done.includes(lesson.id)} notice={notice}/>
          </div>
          <a className="git-source" href={lesson.source}>Read the official guide <ArrowUpRight size={16}/></a>
          <div className="git-row git-pagination">
            {index>0&&<a className="button" href={'/git/'+gitLessons[index-1].id}><ArrowLeft size={16}/>Previous</a>}
            <a className="button primary" href={next?'/git/'+next.id:'/git'}>{next?'Next lesson':'Course overview'} <ArrowRight size={16}/></a>
          </div>
        </article>
      </div>
    </main>}
  </>
}
