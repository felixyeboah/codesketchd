import {useState} from 'react'
import {ArrowRight, ArrowLeft, Check, CircleCheck, Lightbulb, BookOpen} from 'lucide-react'
import {Back, Save, useProgress} from './progress'
import {chapters, lessons, pad, type Entry} from './course'
import Sketch, {Words} from './Sketch'
import Editor from './Editor'
import './study.css'

function Quiz({lesson:l}:{lesson: Entry}) {
  const [pick,setPick]=useState<number>()
  const correct=pick===l.answer
  return <section className="quiz">
    <span className="chapter-num">Quick check</span>
    <h2>{l.question}</h2>
    <div className="choices">
      {l.choices.map((text,i)=><button key={text} onClick={()=>setPick(i)} aria-pressed={pick===i}
        className={pick===i ? correct?'right':'wrong' : ''}>
          <span>{String.fromCharCode(65+i)}</span><Words text={text}/>
      </button>)}
    </div>
    <div role="status">{pick!==undefined && <p><strong>{correct?'That’s right! ':'Try again. '}</strong><Words text={l.why}/></p>}</div>
  </section>
}

function Playground({lesson}: {lesson:Entry}) {
  const [current,setCurrent]=useState(lesson)
  const [dirty,setDirty]=useState(false)
  function change(id:string){
    if (dirty && !confirm('Replace your changes with the selected example?')) return
    setCurrent(lessons.find(l=>l.id===id)!)
    setDirty(false)
  }
  return <div className="wrap subpage narrow playground">
    <Back/>
    <h1>Go playground</h1>
    <p>Edit a program, run it and see what changes.</p>
    <label>Example
      <select value={current.id} onChange={e=>change(e.target.value)}>
        {chapters.map((ch,i)=><optgroup label={ch.title} key={ch.title}>
          {lessons.filter(l=>l.chapter===i).map(l=><option value={l.id} key={l.id}>{l.title}</option>)}
        </optgroup>)}
      </select>
    </label>
    <Editor key={current.id} lesson={current} onChange={setDirty}/>
    <div className="end"><a className="button outline" href={'#lesson/'+current.id}><BookOpen size={18}/> Open lesson</a></div>
  </div>
}

export default function Study({lesson:l,playground}: {lesson:Entry,playground:boolean}){
  const {done, mark}=useProgress()
  if (playground) return <Playground lesson={l}/>
  const ch=chapters[l.chapter], pos=lessons.indexOf(l), prev=lessons[pos-1], next=lessons[pos+1]
  const finished=done.includes(l.id)
  return <div className="wrap subpage study">
    <div className="section-head">
      <Back to={'#chapter/'+(l.chapter+1)}>{ch.title}</Back>
      <Save lesson={l}/>
    </div>
    <div className="lesson-heading">
      <span className="chapter-num">Chapter {pad(l.chapter+1)} · Lesson {l.index+1} of {ch.lessons.length}</span>
      <h1>{l.title}</h1>
      <p><Words text={l.idea}/></p>
      {l.id==='1.6' && <a className="text-link" href="https://go.dev/doc/install" target="_blank" rel="noreferrer">Go installation guide ↗</a>}
    </div>
    <div className="workspace">
      <div>
        <Sketch lesson={l} auto/>
        <div className="experiment"><Lightbulb size={23}/><div><h3>Try it yourself</h3><p><Words text={l.task}/></p></div></div>
      </div>
      <Editor lesson={l}/>
    </div>
    <Quiz lesson={l}/>
    <div className="lesson-nav">
      {prev && <a href={'#lesson/'+prev.id} className="previous"><ArrowLeft size={17}/> Previous</a>}
      <button className="button outline" aria-pressed={finished} onClick={()=>mark(l.id)}>
        {finished?<CircleCheck size={19}/>:<Check size={19}/>}{finished?'Completed':'Mark complete'}
      </button>
      <a className="button primary" href={next?'#lesson/'+next.id:'#progress'}>{next?'Next lesson':'My progress'}<ArrowRight size={17}/></a>
    </div>
  </div>
}
