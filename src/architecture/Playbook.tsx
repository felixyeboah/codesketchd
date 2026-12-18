import {useState} from 'react'
import {ArrowLeft, ArrowRight, RotateCcw} from 'lucide-react'
import {RichText} from './RichText'

type Step = {title: string, body: string}

export function Playbook({title, steps}: {title: string, steps: Step[]}) {
  const [index, setIndex] = useState(0)
  const [all, setAll] = useState(false)
  const last = index === steps.length - 1
  return <section className="arch-section lesson-guide">
    <div className="guide-head">
      <h2>{title}</h2>
      <button className="guide-toggle" onClick={() => setAll(!all)}>{all ? 'One at a time' : 'All steps'}</button>
    </div>
    {!all && <div className="guide-track" role="group" aria-label="Choose a step">
      {steps.map((step,i) => <button key={i} aria-label={`Step ${i+1}`} aria-current={index===i ? 'step' : undefined}
        onClick={() => setIndex(i)}><span>{i+1}</span></button>)}
    </div>}
    <ol className="guide-list" aria-live="polite">
      {steps.map((step,i) => <li key={i} hidden={!all && i!==index}>
        <span className="guide-number">Step {i+1} of {steps.length}</span>
        <h3><RichText text={step.title.replace(/^\d+\.\s+/, '')}/></h3>
        <p><RichText text={step.body}/></p>
      </li>)}
    </ol>
    {!all && <div className="guide-actions">
      <button disabled={!index} onClick={() => setIndex(index-1)}><ArrowLeft size={16}/>Back</button>
      <button onClick={() => setIndex(last ? 0 : index+1)}>
        {last ? <>Start over <RotateCcw size={16}/></> : <>Next step <ArrowRight size={16}/></>}
      </button>
    </div>}
  </section>
}
