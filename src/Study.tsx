import { Sparks, celebrate } from './Sparks'
import {useState,useEffect,lazy} from 'react'
import {ArrowRight, ArrowLeft, Check, CircleCheck, X, Lightbulb, BookOpen} from 'lucide-react'
import {Back, Save, useProgress} from './progress'
import {pad, type Entry} from './course'
import Sketch, {Words} from './Sketch'
import Editor from './Editor'
import './study.css'
import Reading, {LessonTabs} from './depth/Reading'

const ExamplePicker=lazy(()=>import('./ExamplePicker'))

function Quiz({lesson:l}:{lesson: Entry}) {
  const [pick,setPick]=useState<number>()
  const correct=pick===l.answer
  return <section className="quiz">
    <span className="chapter-num">Quick check</span>
    <h2>{l.question}</h2>
    <div className="choices">
      {l.choices.map((text,i)=><button key={text} onClick={e=>{if(i===l.answer && !correct) celebrate(e);setPick(i)}} aria-pressed={pick===i}
        className={pick===i ? correct?'right':'wrong' : ''}>
          <span className="letter"><Sparks>{pick===i
            ? correct ? <Check size={19}/> : <X size={18}/>
            : String.fromCharCode(65+i)}</Sparks></span><Words text={text}/>
      </button>)}
    </div>
    <div role="status" className="quiz-feedback">{pick!==undefined && <p key={pick}><strong>{correct?'That’s right! ':'Try again. '}</strong><Words text={l.why}/></p>}</div>
  </section>
}

function Playground({lesson}: {lesson:Entry}) {
  const {name,href}=useProgress()
  const [current,setCurrent]=useState(lesson)
  const [dirty,setDirty]=useState(false)
  function change(item:Entry){
    if (dirty && !confirm('Replace your changes with the selected example?')) return
    setCurrent(item)
    setDirty(false)
  }
  return <div className="wrap subpage narrow playground">
    <Back/>
    <h1>{name} playground</h1>
    <p>Edit a program, run it and see what changes.</p>
    <ExamplePicker current={current} change={change}/>
    <Editor key={current.id} lesson={current} onChange={setDirty}/>
    <div className="end"><a className="button outline" href={href('lesson/'+current.id)}><BookOpen size={18}/> Open lesson</a></div>
  </div>
}

export default function Study({lesson:l,playground,section}: {lesson:Entry,playground:boolean,section?:string}){
  const {done, mark,chapters,lessons,chapterLessons,href,setup,install,name}=useProgress()
  useEffect(()=>{
    if(!section || !['memory','repair','lines','notes','inside','compare','quiz'].includes(section))return
    const frame=requestAnimationFrame(()=>{
      const el=document.getElementById(section)
      el?.focus({preventScroll:true})
      el?.scrollIntoView({block:'start'})
    })
    return ()=>cancelAnimationFrame(frame)
  },[section])
  if (playground) return <Playground lesson={l}/>
  const ch=chapters[l.chapter], pos=lessons.indexOf(l), prev=lessons[pos-1], next=lessons[pos+1]
  const finished=done.includes(l.id)
  const sections=chapterLessons(l.chapter)
  const count=sections.filter(item=>done.includes(item.id)).length
  return <div className="wrap subpage study">
    <div className="section-head">
      <Back to={'chapter/'+(l.chapter+1)}>{ch.title}</Back>
      <Save lesson={l}/>
    </div>
    <div className="lesson-heading">
      <span className="chapter-num">Chapter {pad(l.chapter+1)} · Lesson {l.index+1} of {ch.lessons.length}</span>
      <h1>{l.title}</h1>
      <p><Words text={l.idea}/></p>
      {l.id===setup && <a className="text-link" href={install} target="_blank" rel="noreferrer">{name} installation guide ↗</a>}
    </div>
    <LessonTabs lesson={l}/>
    <div className="workspace" id="watch" tabIndex={-1}>
      <div>
        <Sketch lesson={l} auto={!section}/>
        <div className="experiment"><Lightbulb size={23}/><div><h3>Try it yourself</h3><p><Words text={l.task}/></p></div></div>
      </div>
      <div className="editor-area">
        <Editor lesson={l}/>
        <button className="walk-jump" onClick={()=>{
          const guide=document.getElementById('lines')
          guide?.focus({preventScroll:true})
          guide?.scrollIntoView({block:'start'})
        }}><BookOpen size={17}/> Walk through the code line by line <ArrowRight size={16}/></button>
      </div>
    </div>
    <Reading lesson={l}/>
    <Quiz lesson={l}/>
    <div className="chapter-progress">
      <span role="status">{count===ch.lessons.length?'Chapter complete!':`${count} of ${ch.lessons.length} lessons complete`}</span>
      <div aria-hidden="true">{sections.map(lesson=><i className={done.includes(lesson.id)?'filled':''} key={lesson.title}/>)}</div>
    </div>
    <div className="lesson-nav">
      {prev && <a href={href('lesson/'+prev.id)} className="previous"><ArrowLeft size={17}/> Previous</a>}
      <button className="button outline complete" aria-pressed={finished} onClick={e=>{if(!finished) celebrate(e);mark(l.id)}}>
        <Sparks>{finished?<CircleCheck size={19}/>:<Check size={19}/>}</Sparks>{finished?'Completed':'Mark complete'}
      </button>
      <a className="button primary" href={href(next?'lesson/'+next.id:'progress')}>{next?'Next lesson':'My progress'}<ArrowRight size={17}/></a>
    </div>
  </div>
}
