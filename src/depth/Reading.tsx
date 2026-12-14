import {useState,useEffect,useRef,useMemo} from 'react'
import {ArrowRight, BookOpen, Bug, Check, ChevronsUp, ChevronDown, CircleHelp, FlaskConical, Lightbulb, Microscope, Play, Sparkles} from 'lucide-react'
import {useProgress} from '../progress'
import {Sparks,celebrate} from '../Sparks'
import Editor from '../Editor'
import {Words} from '../Sketch'
import type {Entry} from '../course'
import {termPositions} from '../termPositions'
import {pythonExperiments} from '../python/course'
import results from './results.json'
import {chapterLab, collectionLesson, readings, workshops} from './catalog'
import {experiment} from './experiments'
import {Collections} from './Collections'
import {Repair} from './Repair'
import Walkthrough from './Walkthrough'
import {prepare} from './noteTools'
import {LineNotes} from './LineNotes'
import './reading.css'

export function LessonTabs({lesson}:{lesson:Entry}){
  const {language}=useProgress()
  const [active,setActive]=useState('watch')
  const bar=useRef<HTMLDivElement>(null)
  const short:Record<string,string>={watch:'Sketch',inside:'Why',notes:'Notes',compare:'Try it',memory:'Memory',repair:'Debug',quiz:'Quiz'}
  const links=[
    {id:'watch',text:'Watch & run',icon:Play},
    {id:'inside',text:'How it works',icon:Microscope},
    {id:'notes',text:'Line notes',icon:BookOpen},
    {id:'compare',text:'Experiment',icon:FlaskConical},
    ...(collectionLesson[language]===lesson.id ? [{id:'memory',text:'Memory lab',icon:Sparkles}] :
      workshops[language][lesson.id] ? [{id:'repair',text:'Bug hunt',icon:Bug}]:[]),
    {id:'quiz',text:'Quiz',icon:CircleHelp}
  ]
  useEffect(()=>{
    const menu=bar.current!
    const buttons=Array.from(menu.querySelectorAll('button'))
    function scroll(){
      let current=buttons[0]
      for(const btn of buttons){
        const el=document.getElementById(btn.dataset.part!)
        if(el && el.getBoundingClientRect().top<=menu.offsetHeight+42) current=btn
      }
      if(window.innerHeight+scrollY>=document.documentElement.scrollHeight-3)current=buttons[buttons.length-1]
      setActive(current.dataset.part!)
    }
    scroll()
    window.addEventListener('scroll',scroll,{passive:true})
    return ()=>window.removeEventListener('scroll',scroll)
  },[])
  useEffect(()=>{
    const el=bar.current?.querySelector<HTMLElement>('[aria-current]')
    const row=el?.parentElement
    if(!row||!el)return
    if(el.offsetLeft<row.scrollLeft || el.offsetLeft+el.offsetWidth>row.scrollLeft+row.clientWidth)
      row.scrollLeft=el.offsetLeft-(row.clientWidth-el.offsetWidth)/2
  },[active])
  return <div className="lesson-tabs" ref={bar} role="navigation" aria-label="In this lesson">
    {links.map(({id,text,icon:Icon})=><button key={id} aria-label={text} data-part={id} aria-current={active===id?'location':undefined} onClick={()=>{
      const target=document.getElementById(id)
      target?.focus({preventScroll:true})
      target?.scrollIntoView({block:'start'})
    }}><Icon size={17}/><span>{text}</span><small>{short[id]}</small></button>)}
  </div>
}

function Guess({same,reason}:{same:boolean,reason:string}){
  const [answer,choose]=useState<boolean>()
  return <div className="guess">
    <h3>Does the output change?</h3>
    <div>{[true,false].map(value=><button key={String(value)} aria-pressed={answer===value}
      onClick={event=>{if(value===same)celebrate(event);choose(value)}}>
      <Sparks>{answer===value && value===same?<Check size={17}/>: value?'=':'≠'}</Sparks>
      {value?'Same output':'Different output'}</button>)}</div>
    <p role="status">{answer!==undefined && <><strong>{answer===same?'You got it! ':same?'It stays the same. ':'It changes. '}</strong><Words text={reason}/></>}</p>
  </div>
}

const essentials = {
 python:[
   ['print','interpreter','()','""'], ['variable','=','int','str'], ['if','else','elif','>='],
   ['for','range','while','in'], ['list','tuple','append','alias'], ['dict','set','get','len'],
   ['def','return','try','except'], ['class','import','module','self'],
 ],
 rust:[
   ['main','fn','println!','compiler'], ['let','mut','shadowing'], ['if','else','loop'], ['fn','return','tuple'],
   ['String','ownership','move','clone'], ['borrowing','&','reference','slice'],['struct','enum','match'],['Option','Result','?'],
   ['Vec','push','pop','Option'], ['T','trait','lifetime'],['mod','Box','thread'], ['HashMap','String','Vec']
 ],
 go:[
   ['package','main','func','Println'], ['var',':=','int'], ['if','for','range'], ['func','return','closure'],
   ['append','len','cap','copy'], ['map','struct','delete'], ['pointer','&','*'], ['interface','any','nil'], ['error','defer','recover'],
   ['generics','any','comparable'], ['go','chan','<-'], ['module','package','import'], ['string','byte','error'],
   ['func','bool','return'], ['func','string','defer'], ['func','map','range']
 ]
}
function Vocabulary({lesson:l}:{lesson:Entry}){
  const {language,terms,href}=useProgress()
  const tokens=[...termPositions(l.code,language).keys()]
  const basics=['fn','main','package','import','func','fmt','Println','println!','string','int']
  const rare=tokens.filter(t=>!basics.includes(t)&&/[a-zA-Z]/.test(t))
  const keyTerms=essentials[language][l.chapter]
  const focus=collectionLesson[language]===l.id ? (language==='python'?['list','alias','copy','is','append']:language==='rust'?['Vec','len','capacity','push','pop','Option']:['slice','append','len','cap','copy']):[]
  const words=[...new Set([...focus,...(l.chapter===0?keyTerms:[]),...keyTerms.filter(k=>tokens.includes(k)),...rare,...keyTerms,...tokens])]
    .filter(w=>terms.has(w)).slice(0,focus.length||4)
  return <section className="vocabulary">
    <h2>Words to keep</h2>
    <dl>{words.map(word=><div key={word}><dt>{word}</dt><dd>{terms.get(word)}</dd></div>)}</dl>
    <a href={href('reference')}>Explore the glossary <ArrowRight size={16}/></a>
  </section>
}

export default function Reading({lesson:l}:{lesson:Entry}){
  const {language,mascot,href,findLesson}=useProgress()
  const [heading,body,gotcha,puzzle,answer]=readings[language][l.id]
  const variation=experiment(l,language)
  const output=language==='python'?pythonExperiments[l.id][3]:(results[language] as Record<string,string>)[l.id]
  const lab=workshops[language][l.id]
  const other=chapterLab(language,l.chapter+1)
  const [reveal,setReveal]=useState(false)
  const data=useMemo(()=>prepare(l,language),[l,language])
  const [position,move]=useState<{line?:number,name?:string}>({})
  return <article className="reading">
    <section id="inside" tabIndex={-1}>
      <div className="ink-note"><Microscope/>Under the hood</div>
      <h2><Words text={heading}/></h2>
      <p><Words text={body}/></p>
      <Walkthrough data={data} openNote={line=>move({line})}/>
      <details className="notes">
        <summary><BookOpen size={19}/>Read the sketch step by step <ChevronDown size={17}/></summary>
        <ol>{l.steps.map((step,i)=><li key={i}><strong>{l.labels[i]}</strong><p><Words text={step}/></p></li>)}</ol>
      </details>
      <aside className="gotcha">
        <img src={mascot} alt=""/><div><h3>Watch out for this</h3><p><Words text={gotcha}/></p></div>
      </aside>
    </section>
    <LineNotes lesson={l} data={data} position={position} move={move}/>
    <section id="compare" tabIndex={-1}>
      <div className="ink-note"><FlaskConical/>A little experiment</div>
      <h2>Change one thing</h2>
      <p>Compare these lines. What will the new version print?</p>
      <div className="edits"><div><span>Original</span><code>{variation.before}</code></div><div><span>New</span><code>{variation.after}</code></div></div>
      <Guess same={l.output===output} reason={variation.reason}/>
      <Editor lesson={{code:variation.code,output}}/>
    </section>
    {collectionLesson[language]===l.id && <Collections/>}
    {lab && <section id="repair" tabIndex={-1}>
      <div className="ink-note"><Bug/>Bug hunt</div>
      <h2><Words text={lab.title}/></h2>
      <p><Words text={lab.setup}/></p>
      <Repair broken={{code:lab.broken,diagnostic:lab.diagnostic}} fixed={{code:lab.fixed,output:lab.output}} cause={lab.cause}/>
      <p><Words text={lab.takeaway}/></p>
    </section>}
    <Vocabulary lesson={l}/>
    <section id="quiz" className="puzzle" tabIndex={-1}>
      <div className="ink-note"><Lightbulb/>Your turn</div>
      <h2><Words text={puzzle}/></h2>
      <button className="button" aria-expanded={reveal} onClick={e=>{if(!reveal) celebrate(e);setReveal(!reveal)}}>
        <Sparks><Sparkles size={18}/></Sparks>{reveal?'Hide answer':'Reveal answer'}
      </button>
      {reveal && <p><Words text={answer}/></p>}
    </section>
    <div className="further">
      {other && other!==l.id && <a href={href('lesson/'+other+(collectionLesson[language]===other?'/memory':'/repair'))}><FlaskConical size={17}/>Chapter lab · {findLesson(other)?.title}<ArrowRight size={16}/></a>}
      <button onClick={()=>window.scrollTo(0,0)}>Back to top <ChevronsUp size={16}/></button>
    </div>
  </article>
}
