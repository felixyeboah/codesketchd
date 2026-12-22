import { Sparks, celebrate } from './Sparks'
import {useState,useEffect} from 'react'
import {preloadable} from './preloadable'
import {ArrowRight, ArrowLeft, Check, CircleCheck, BookOpen} from 'lucide-react'
import {Back, Save, useProgress} from './progress'
import {pad, lessonSections} from './route'
import type {Entry} from './syllabus'
import {ownsScroll} from './browserState'
import {track} from './analytics'
import {Words} from './Sketch'
import Editor from './Editor'
import './study.css'
import Reading, {LessonTabs} from './depth/Reading'
import './depth/book.css'
import {Labels} from './Labels'

const ExamplePicker=preloadable(()=>import('./ExamplePicker'))
export const preloadPlayground=()=>ExamplePicker.preload()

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
  const {done, mark,chapterOrder,chapters,lessons,chapterLessons,href,setup,install,name}=useProgress()
  useEffect(()=>{
    if(!section || !lessonSections.includes(section))return
    const scroll=ownsScroll()
    const frame=requestAnimationFrame(()=>{
      const el=document.getElementById(section)
      el?.focus({preventScroll:true})
      if(scroll) el?.scrollIntoView({block:'start'})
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
      <span className="chapter-num">Chapter {pad(chapterOrder.indexOf(l.chapter)+1)} · Lesson {l.index+1} of {ch.lessons.length}</span>
      <h1>{l.title}</h1>
      <p><Words text={l.idea}/></p>
      {l.id===setup && <a className="text-link" href={install} target="_blank" rel="noreferrer">{name} installation guide ↗</a>}
    </div>
    <LessonTabs lesson={l}/>
    <Reading lesson={l}/>
    <div className="chapter-progress">
      <span role="status">{count===ch.lessons.length?'Chapter complete!':`${count} of ${ch.lessons.length} lessons complete`}</span>
      <div aria-hidden="true">{sections.map(lesson=><i className={done.includes(lesson.id)?'filled':''} key={lesson.title}/>)}</div>
    </div>
    <div className="lesson-nav">
      {prev && <a href={href('lesson/'+prev.id)} className="previous"><ArrowLeft size={17}/> Previous</a>}
      <button data-sound={finished?'back':'finish'} className="button outline complete" aria-pressed={finished} onClick={e=>{if(!finished){celebrate(e);track('lesson_completed',{lesson:l.id,chapter:chapterOrder.indexOf(l.chapter)+1})};mark(l.id)}}>
        <Sparks>{finished?<CircleCheck size={19}/>:<Check size={19}/>}</Sparks><Labels current={finished?'Completed':'Mark complete'} all={['Mark complete','Completed']}/>
      </button>
      <a className="button primary" href={href(next?'lesson/'+next.id:'progress')}>{next?'Next lesson':'My progress'}<ArrowRight size={17}/></a>
    </div>
  </div>
}
