import {useState} from 'react'
import {ArrowRight, BookOpen, ChevronDown} from 'lucide-react'
import {useProgress} from '../progress'
import type {Entry} from '../syllabus'
import {Words} from '../Sketch'
import Editor from '../Editor'
import {packFor} from './pack'
import {Labels} from '../Labels'

export function ChapterExample({lesson}:{lesson:Entry}){
  const {language,chapters}=useProgress()
  const example=packFor(language).cases[lesson.chapter+1]
  const last=lesson.index===chapters[lesson.chapter].lessons.length-1
  const [open,setOpen]=useState(last)
  const [visited,setVisited]=useState(last)
  const [active,select]=useState(0)
  return <section className="chapter-example">
    <div className="ink-note"><BookOpen/>Chapter example</div>
    <h2><span>{example.title}</span></h2>
    <p><Words text={example.question}/></p>
    <button className="case-open" aria-expanded={open} onClick={()=>{setVisited(true);setOpen(!open)}}>
      <Labels current={open?'Close example':'Try both versions'} all={['Try both versions','Close example']}/><ChevronDown size={18}/>
    </button>
    {visited && <div hidden={!open}>
      <div role="group" aria-label="Choose a version" className="case-options">
        {[example.before,example.after].map((part,i)=><button key={i} onClick={()=>select(i)} aria-pressed={active===i}>
          <strong>{i?'With a change':'Original'}</strong><code>{part}</code>
        </button>)}
      </div>
      {example.versions.map((version,i)=><div key={i} hidden={active!==i}>
        <Editor lesson={version}/>
        <details className="case-answer">
          <summary>Explain the expected output</summary>
          <pre>{version.output}</pre>
          <p className="body-copy"><Words text={version.why}/></p>
          <button onClick={()=>select(1-i)}>{i?'Revisit the original':'Try the change'}<ArrowRight size={17}/></button>
        </details>
      </div>)}
    </div>}
  </section>
}
