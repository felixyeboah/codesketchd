import {useRef, useState} from 'react'
import {ArrowRight, Check, ChevronDown, Lightbulb, RotateCcw, X} from 'lucide-react'
import {RichText} from '../architecture/RichText'
import type {Study} from './studyTypes'
import type {gitLessons} from './catalog'
import {Sketch} from './Sketch'

type Lesson = typeof gitLessons[number]

export function Concepts({study,id}:{study:Study,id:string}) {
  const [active,set]=useState(0)
  return <section className="git-intro">
    <p><RichText text={study.opener}/></p>
    <div className="git-map">
      <div className="git-diagram dotted">
        <div className="git-note">Explore the sketch</div>
        <div className="git-nodes" role="group" aria-label="Explore the three concepts">
          {study.map.map(([label],i)=><button key={label} aria-pressed={active===i} onClick={()=>set(i)}>
            <Sketch id={id} index={i}/>
            <span><RichText text={label}/></span>
          </button>)}
        </div>
      </div>
      <div className="git-caption" aria-live="polite">
        <strong><RichText text={study.map[active][0]}/></strong>
        <p><RichText text={study.map[active][1]}/></p>
      </div>
    </div>
  </section>
}

export function Walkthrough({lesson,study}:{lesson:Lesson,study:Study}){
  return <section className="git-steps">
    <h2>Follow the example</h2>
    <p>{lesson.goal}</p>
    <details className="git-setup">
      <summary>What do I need to try this?<ChevronDown size={16} className="git-chevron"/></summary>
      <p>Everything on this page works in the browser. The examples below show what you could do on your own machine. They use independent starting points.</p>
      <p>For local practice, <a href="https://git-scm.com/downloads">install Git</a> and open Terminal or Git Bash. Check <code>git --version</code> and use a new practice folder. Start with <a href="/git/first-commit">your first commit</a> to create the menu. Run commands one line at a time.</p>
      <p>Commands starting with <code>gh</code> use the separate <a href="https://cli.github.com/">GitHub CLI</a>. Use a test repository you control, replace names like OWNER and check the destination before publishing. Arrows show where to click on GitHub.</p>
    </details>
    <div className="git-timeline">
      {lesson.steps.map(([code,body,heading],i)=><details key={heading} open={i===0}>
        <summary>
          <span className="git-number">{i+1}</span>{heading}
          <ChevronDown className="git-chevron" size={18}/>
        </summary>
        <pre><code>{code}</code></pre>
        <div className="git-result"><strong>Example result</strong><pre>{study.results[i]}</pre></div>
        <p><RichText text={body}/></p>
      </details>)}
    </div>
    <aside className="arch-analogy">
      <strong className="arch-analogy-title"><Lightbulb size={19}/>Watch out</strong>
      <p><RichText text={lesson.trap}/></p>
    </aside>
  </section>
}

// Rotate by prompt so server markup and the hydrated buttons have the same order.
function Choices({labels,prompt,answer,correct,choose}:{
  labels:string[],prompt:string,answer:number|undefined,correct:number,choose:(value:number)=>void
}){
  const offset=Array.from(prompt).reduce((sum,ch)=>sum+ch.charCodeAt(0),0)%labels.length
  return <div className="git-answers" role="group" aria-label={prompt}>
    {labels.map((_,position)=>{
      const i=(position+offset)%labels.length
      return <button key={i} aria-pressed={i===answer} disabled={answer===correct}
        data-result={i!==answer?undefined:i===correct?'right':'wrong'} onClick={()=>choose(i)}>
        <span className="git-number">{i!==answer?'ABC'[position]:i===correct?<Check size={16}/>:<X size={16}/>}</span>
        <span><RichText text={labels[i]}/></span>
      </button>
    })}
  </div>
}

function useRound(){
  const [index,set]=useState(0)
  const [answer,pick]=useState<number>()
  const start=useRef<HTMLHeadingElement>(null)
  function go(next:number){
    pick(undefined)
    set(next)
    requestAnimationFrame(()=>{
      start.current?.focus({preventScroll:true})
      start.current?.scrollIntoView({block:'nearest'})
    })
  }
  return {index,answer,pick,go,start}
}

export function CaseStudy({study}:{study:Study}){
  const {index,answer,pick,go,start}=useRound()
  const round=study.rounds[index]
  const solved=answer===0
  const last=index===study.rounds.length-1
  return <section className="git-case">
    <div className="git-note">Café case study</div>
    <h2>{study.caseTitle}</h2>
    <p><RichText text={study.situation}/></p>
    <div className="git-round">
      <h3 tabIndex={-1} ref={start}>Decision {index+1} of {study.rounds.length}</h3>
      <pre>{round.evidence}</pre>
      <h4><RichText text={round.task}/></h4>
      <Choices labels={round.actions.map(a=>a[0])} prompt={round.task} answer={answer} correct={0} choose={pick}/>
      <div role="status">{answer!==undefined&&<div className="git-feedback" data-success={solved}>
        <div><strong>{solved?'Good call. ':'Try again. '}</strong><RichText text={round.actions[answer][1]}/>
          {solved&&last&&<p><RichText text={study.takeaway}/></p>}
        </div>
      </div>}</div>
      {solved&&<button className="button" onClick={()=>go(last?0:index+1)}>
        {last?<>Replay case <RotateCcw size={16}/></>:<>Next decision <ArrowRight size={16}/></>}
      </button>}
    </div>
  </section>
}

export function Mastery({study,lesson,complete,done,notice}:{
  study:Study,lesson:Lesson,complete:()=>void,done:boolean,notice:boolean
}){
  const {index,answer,pick,go,start}=useRound()
  const questions=[
    {prompt:lesson.question,labels:lesson.choices,correct:lesson.answer,why:lesson.why},
    ...study.checks.map(([prompt,right,b,c,why])=>({prompt,labels:[right,b,c],correct:0,why}))
  ]
  const {prompt,labels,correct,why}=questions[index]
  const solved=answer===correct
  const last=index===questions.length-1
  return <section className="arch-quiz git-quiz">
    <span className="git-note">Knowledge check · {index+1} / {questions.length}</span>
    <h2 ref={start} tabIndex={-1}><RichText text={prompt}/></h2>
    <Choices labels={labels} prompt={prompt} answer={answer} correct={correct} choose={i=>{
      pick(i)
      if(i===correct&&last)complete()
    }}/>
    <p role="status">{answer===undefined?(done?'Lesson complete. Practice again anytime.':'Answer all three correctly to finish this lesson.'):
      <><strong>{solved?last?'Lesson complete! ':'Correct! ':'Try again. '}</strong><RichText text={why}/></>}</p>
    {notice&&<p>Storage unavailable. Progress will only last on this page.</p>}
    {solved&&<button className="button" onClick={()=>go(last?0:index+1)}>
      {last?<>Practice again <RotateCcw size={16}/></>:<>Next question <ArrowRight size={16}/></>}
    </button>}
  </section>
}
