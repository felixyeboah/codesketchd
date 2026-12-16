import {useState,useEffect,useRef,useMemo} from 'react'
import {ArrowRight, BookOpen, Bug, Check, ChevronsUp, X, CircleHelp, FlaskConical, Lightbulb, Microscope, Play, Sparkles} from 'lucide-react'
import {useProgress} from '../progress'
import {track} from '../analytics'
import {Sparks,celebrate} from '../Sparks'
import Editor from '../Editor'
import Sketch,{Words} from '../Sketch'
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
import {ChapterExample} from './ChapterExample'
import {VariableLab} from './VariableLab'
import {Anatomy} from './Anatomy'
import './reading.css'
import {Mascot} from '../Mascot'
import {Labels} from '../Labels'

export function LessonTabs({lesson}:{lesson:Entry}){
  const {language}=useProgress()
  const [active,setActive]=useState('watch')
  const bar=useRef<HTMLDivElement>(null)
  const short:Record<string,string>={watch:'Sketch',variables:language==='html-css'?'Attrs':'Values',inside:'Why',notes:'Notes',compare:'Try it',memory:language==='html-css'?'Box':language==='typescript'?'Types':'Memory',repair:'Debug',quiz:'Quiz'}
  const links=[
    {id:'watch',text:'Watch & run',icon:Play},
    {id:'inside',text:'How it works',icon:Microscope},
    ...(lesson.id==='2.1'?[{id:'variables',text:language==='html-css'?'Attributes':'Variables',icon:Sparkles}]:[]),
    {id:'notes',text:'Line notes',icon:BookOpen},
    {id:'compare',text:'Experiment',icon:FlaskConical},
    ...(collectionLesson[language]===lesson.id ? [{id:'memory',text:language==='html-css'?'Box lab':language==='typescript'?'Narrowing lab':'Memory lab',icon:Sparkles}] :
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

function Guess({original,changed,reason}:{original:string,changed:string,reason:string}){
  const same=original===changed
  const before=original.split('\n')
  const after=changed.split('\n')
  const [answer,choose]=useState<boolean>()
  return <div className="guess">
    <h3>Does the output change?</h3>
    <div className="guess-options">{[true,false].map(value=><button key={String(value)} data-sound={value===same?'win':'retry'} aria-label={value?'Same output':'Different output'} aria-pressed={answer===value}
      onClick={event=>{if(value===same)celebrate(event);choose(value)}}>
      <Sparks>{answer===value && value===same?<Check size={17}/>: value?'=':'≠'}</Sparks>
      {value?'Same output':'Different output'}</button>)}</div>
    <p role="status">{answer!==undefined && <><strong>{answer===same?'You got it! ':same?'It stays the same. ':'It changes. '}</strong><Words text={reason}/></>}</p>
    {answer!==undefined && <div className="example-results">
      {[before,after].map((lines,v)=><div key={v}>
        <strong>{v?'After the edit':'Original output'}</strong>
        <pre>{lines.map((line,i)=><span key={i}>{i>0?'\n':''}{before[i]===after[i]?line:<mark>{line}</mark>}</span>)}</pre>
      </div>)}
    </div>}
  </div>
}

const essentials = {
 'html-css':[
   ['h1','p','<>','<!DOCTYPE html>'], ['class','id','href','alt'], ['ul','li','header','main'],
   ['table','form','label','input'], ['style','color','background','.'], ['hsl','font-size','line-height','rem'],
   ['padding','border','margin','box-sizing'], ['display','flex','gap','justify-content'], ['grid','grid-template-columns','fr','repeat'],
   ['position','relative','absolute','z-index'], ['@media','hover','focus-visible','var'], ['transition','transform','@keyframes','outline'],
 ],
 javascript:[
   ['console','log','``','()'], ['const','let','typeof','??'], ['if','else','===','&&'],
   ['for','function','return','=>'], ['[]','push','pop','...'], ['map','filter','reduce','=>'],
   ['{}','?.','...','Object'], ['Map','Set','JSON','stringify'], ['const','let','function','return'],
   ['class','constructor','try','catch'], ['Promise','async','await','all'], ['const','return','class','null'],
 ],
 typescript:[
   ['const','string','number',':'], ['let','number','[]','string'], ['interface','readonly','?','type'],
   ['function','number','return','=>'], ['|','typeof','in','string'], ['type','switch','never','case'],
   ['<>','extends','keyof','undefined'], ['Record','Partial','Pick','Omit'], ['class','implements','private','readonly'],
   ['null','unknown','typeof','Map'], ['Promise','async','await','void'], ['as','typeof','const','interface'],
 ],
 csharp:[
   ['using','System','Console','WriteLine'], ['int','string','var','decimal'], ['if','else','switch','=>'],
   ['for','foreach','return','=>'], ['List','Dictionary','Add','TryGetValue'], ['class','record','with','struct'],
   ['interface','where','Func','Action'], ['null','??','?.','try'], ['Where','Select','OrderBy','ToList'],
   ['StringBuilder','JsonSerializer','using','StringReader'], ['async','await','Task','WhenAll'], ['var','this','static','record'],
 ],
 cpp:[
   ['#include','std::cout','const','auto'], ['int','double','constexpr','struct'], ['if','switch','for','while'],
   ['return','const','&','auto'], ['std::vector','push_back','std::string_view','size'], ['std::map','std::set','std::optional','auto'],
   ['class','private','const','~'], ['&','*','std::unique_ptr','std::move'], ['template','typename','concept','requires'],
   ['auto','std::sort','std::views','filter'], ['virtual','override','std::variant','std::visit'], ['try','catch','std::expected','std::mutex'],
 ],
 zig:[
   ['@import','pub','fn','const'], ['u8','i32','enum','switch'], ['if','else','while','for'],
   ['fn','return','defer','*'], ['const','len','u8','std'], ['struct','union','switch','const'],
   ['?','null','orelse','if'], ['error','try','catch','errdefer'], ['*','const','&','undefined'],
   ['Allocator','ArrayList','StringHashMap','defer'], ['comptime','type','const','fn'], ['packed','@bitSizeOf','inline','for'],
 ],
 python:[
   ['print','interpreter','()','""'], ['variable','=','int','str'], ['if','else','elif','>='],
   ['for','range','while','in'], ['list','tuple','append','alias'], ['dict','set','get','len'],
   ['def','return','try','except'], ['class','import','module','self'],
   ['strip','casefold','split','join'],['slice','zip','list','comprehension'],['lambda','closure','decorator','return'],
   ['iter','next','yield','generator'],['with','seek','csv','json'],['class','self','dataclass','annotation'],['assert','re','fullmatch','test'],
 ],
 rust:[
   ['main','fn','println!','compiler'], ['let','mut','shadowing'], ['if','else','loop'], ['fn','return','tuple'],
   ['String','ownership','move','clone'], ['borrowing','&','reference','slice'],['struct','enum','match'],['Option','Result','?'],
   ['Vec','push','pop','Option'], ['T','trait','lifetime'],['mod','Box','thread'], ['HashMap','String','Vec'],
   ['pattern','match','let','else'],['Display','dyn','trait','Iterator'],['Rc','RefCell','Drop','clone'],
   ['Cursor','Read','Write','Result'],['Mutex','Arc','async','Future']
 ],
 go:[
   ['package','main','func','Println'], ['var',':=','int'], ['if','for','range'], ['func','return','closure'],
   ['append','len','cap','copy'], ['map','struct','delete'], ['pointer','&','*'], ['interface','any','nil'], ['error','defer','recover'],
   ['generics','any','comparable'], ['go','chan','<-'], ['module','package','import'], ['string','byte','error'],
   ['func','bool','return'], ['func','string','defer'], ['func','map','range'],
   ['io','Reader','ReadAll','TeeReader'],['time','Parse','Format','Duration'],['iterator','yield','Sorted','Chunk'],
   ['reflect','TypeOf','ValueOf','CanSet']
 ]
}
function useWords(l:Entry){
  const {language,terms}=useProgress()
  const tokens=[...termPositions(l.code,language).keys()]
  const basics=['fn','main','package','import','func','fmt','Println','println!','string','int']
  const rare=tokens.filter(t=>!basics.includes(t)&&/[a-zA-Z]/.test(t))
  const keyTerms=essentials[language][l.chapter]??[]
  const focus=collectionLesson[language]===l.id ? (language==='html-css'?['padding','border','margin','box-sizing','border-box']:language==='javascript'?['[]','...','push','===','const']:language==='typescript'?['|','typeof','null','string','number']:language==='csharp'?['struct','class','record','with','List']:language==='cpp'?['std::vector','std::string_view','const','&','std::unique_ptr']:language==='zig'?['const','u8','len','defer','Allocator']:language==='python'?['list','alias','copy','is','append']:language==='rust'?['Vec','len','capacity','push','pop','Option']:['slice','append','len','cap','copy']):[]
  return [...new Set([...focus,...(l.chapter===0?keyTerms:[]),...keyTerms.filter(k=>tokens.includes(k)),...rare,...keyTerms,...tokens])]
    .filter(w=>terms.has(w)).slice(0,focus.length||4)
}

function Vocabulary({words}:{words:string[]}){
  const {terms,href}=useProgress()
  return <section className="vocabulary">
    <h2>Words to keep</h2>
    <dl>{words.map(word=><div key={word}><dt>{word}</dt><dd>{terms.get(word)}</dd></div>)}</dl>
    <a href={href('reference')}>Explore the glossary <ArrowRight size={16}/></a>
  </section>
}

function Quiz({lesson:l,label,literal,hint}:{hint?:(pick:number)=>string,literal?:boolean,label:string,lesson: Pick<Entry,"answer"|"question"|"why"> & {choices:string[]}}) {
  const [pick,setPick]=useState<number>()
  const correct=pick===l.answer
  return <section className="quiz">
    <span className="chapter-num">{label}</span>
    <h2><Words text={l.question}/></h2>
    <div className="choices">
      {l.choices.map((text,i)=><button key={text} data-sound={i===l.answer?'win':'retry'} onClick={e=>{if(i===l.answer && !correct) celebrate(e);if(pick===undefined) track('quiz_answered',{quiz:label,correct:i===l.answer});setPick(i)}} aria-pressed={pick===i}
        className={pick===i ? correct?'right':'wrong' : ''}>
          <span className="letter"><Sparks>{pick===i
            ? correct ? <Check size={19}/> : <X size={18}/>
            : String.fromCharCode(65+i)}</Sparks></span>{literal?<span>{text}</span>:<Words text={text}/>}
      </button>)}
    </div>
    <div role="status" className="quiz-feedback">{pick!==undefined && <p key={pick}><strong>{correct?'That’s right! ':'Try again. '}</strong><Words text={!correct&&hint?hint(pick):l.why}/></p>}</div>
  </section>
}

export default function Reading({lesson:l}:{lesson:Entry}){
  const {language,mascot,href,findLesson,terms}=useProgress()
  const words=useWords(l)
  const [heading,body,gotcha,puzzle,answer]=readings[language][l.id]
  const variation=experiment(l,language)
  const output=l.experiment?.[3]??(language==='python'?pythonExperiments[l.id][3]:language==='go'||language==='rust'?(results[language] as Record<string,string>)[l.id]:'')
  const lab=workshops[language][l.id]
  const other=chapterLab(language,l.chapter+1)
  const [reveal,setReveal]=useState(false)
  const data=useMemo(()=>prepare(l,language),[l,language])
  const [position,move]=useState<{line?:number,name?:string}>({})
  const changedLine=l.code.slice(0,l.code.indexOf(variation.before)).split('\n').length
  const focus=l.id==='2.1'?(language==='go'?6:language==='csharp'?3:language==='rust'?2:1):changedLine
  const correct=(l.chapter+l.index+2)%3
  const candidates=[l.output===output?'No output':l.output,language==='html-css'?'The browser renders nothing':language==='javascript'?'JavaScript throws an error':language==='python'?'Python raises an exception':'The compiler rejects it']
  candidates.splice(correct,0,output)
  const word=words.find(w=>data.lines[focus-1].terms.some(t=>t.word===w))??words[l.index%words.length]
  const meanings=words.filter(w=>w!==word).slice(0,2)
  const wordIndex=(l.chapter+2*l.index+1)%(meanings.length+1)
  meanings.splice(wordIndex,0,word)
  return <article className="reading">
    <div id="watch" tabIndex={-1}>
      <Editor lesson={l}/>
      <Anatomy data={data} focus={focus}/>
      <Sketch lesson={l} auto/>
      <div className="experiment"><Lightbulb size={23}/><div><h3>Try it yourself</h3><p><Words text={l.task}/></p></div></div>
    </div>
    <section id="inside" tabIndex={-1}>
      <div className="ink-note"><Microscope/>Under the hood</div>
      <h2><Words text={heading}/></h2>
      <p><Words text={body}/></p>
      <Walkthrough data={data} openNote={line=>move({line})}/>
      <div className="notes">
        <h3>Three moments to remember</h3>
        <ol>{l.steps.map((step,i)=><li key={i}><strong>{l.labels[i]}</strong><p><Words text={step}/></p></li>)}</ol>
      </div>
      <aside className="gotcha">
        <Mascot src={mascot}/><div><h3>Watch out for this</h3><p><Words text={gotcha}/></p></div>
      </aside>
    </section>
    {l.id==='2.1' && <VariableLab/>}
    <LineNotes lesson={l} data={data} position={position} move={move}/>
    <section id="compare" tabIndex={-1}>
      <div className="ink-note"><FlaskConical/>A little experiment</div>
      <h2>Change one thing</h2>
      <p>Compare these lines. What will the new version print?</p>
      <div className="edits"><div><span>Original</span><code>{variation.before}</code></div><div><span>New</span><code>{variation.after||'Remove this part'}</code></div></div>
      <Guess original={l.output} changed={output} reason={variation.reason}/>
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
    <ChapterExample lesson={l}/>
    <Vocabulary words={words}/>
    <section id="quiz" className="puzzle" tabIndex={-1}>
      <div className="ink-note"><Lightbulb/>Your turn</div>
      <h2><Words text={puzzle}/></h2>
      <button className="button" aria-expanded={reveal} onClick={e=>{if(!reveal){celebrate(e);track('answer_revealed')};setReveal(!reveal)}}>
        <Sparks><Sparkles size={18}/></Sparks><Labels current={reveal?'Hide answer':'Reveal answer'} all={['Reveal answer','Hide answer']}/>
      </button>
      {reveal && <p><Words text={answer}/></p>}
    </section>
    <Quiz label="Quick check · 1 of 3" lesson={l}/>
    <Quiz literal label="Find the term · 2 of 3" hint={pick=>meanings[pick]+' — '+terms.get(meanings[pick])} lesson={{
      question:'Which term fits this description? '+terms.get(word),
      choices:meanings,answer:wordIndex,why:word+' — '+(data.lines.find(r=>r.terms.some(t=>t.word===word))?.text.trim()??terms.get(word))
    }}/>
    <Quiz literal label="Predict the result · 3 of 3" lesson={{
      question:(variation.after?'Replace `'+variation.before+'` with `'+variation.after+'`':'Remove `'+variation.before+'`')+' in the original example. What happens?',
      choices:candidates,answer:correct,why:variation.reason
    }}/>
    <div className="further">
      {other && other!==l.id && <a href={href('lesson/'+other+(collectionLesson[language]===other?'/memory':'/repair'))}><FlaskConical size={17}/>Chapter lab · {findLesson(other)?.title}<ArrowRight size={16}/></a>}
      <button onClick={()=>window.scrollTo(0,0)}>Back to top <ChevronsUp size={16}/></button>
    </div>
  </article>
}
