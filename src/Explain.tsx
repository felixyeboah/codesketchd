import { useId, useLayoutEffect, useRef } from 'react'
import { ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight, Highlighter } from 'lucide-react'
import {useProgress} from './progress'
import type {Highlight, Selection} from './editor/explanation'
import {Mascot} from './Mascot'

function color(word:string,{keywords,symbols,names}:ReturnType<typeof useProgress>) {
  if (Object.hasOwn(keywords,word)) return 'sky'
  if (Object.hasOwn(symbols,word)) return 'lilac'
  if (Object.hasOwn(names,word)) return 'mint'
  return 'peach'
}

export function Explain({active,show}: {active: Highlight, show: (choice: Selection | null) => void}) {
  const course = useProgress()
  const {name,terms,mascot,example,href} = course
  const panel = useId()
  const toggle = useRef<HTMLButtonElement>(null)
  const selected = useRef<HTMLButtonElement>(null)
  // A click in the editor may select a button outside a long list's visible rows.
  // Scroll only the list so the learner keeps their place in the code.
  useLayoutEffect(()=>{
    const button = selected.current
    const list = button?.parentElement
    if (!button || !list || list.scrollHeight<=list.clientHeight) return
    const {top,bottom} = button.getBoundingClientRect()
    const bounds = list.getBoundingClientRect()
    if (top<bounds.top+5) list.scrollTop+=top-bounds.top-5
    else if (bottom>bounds.bottom-5) list.scrollTop+=bottom-bounds.bottom+5
  },[active?.word])

  function advance(by:number) {
    if (active && active.count) show({word:active.word,index:(active.index+active.count+by)%active.count})
  }
  return <div className="plain-language" onKeyDown={e=>{
    if (active && e.key==='Escape') { show(null); toggle.current?.focus() }
  }}>
    <div className="explain-heading">
      <button className="explain-toggle" ref={toggle} aria-expanded={!!active} aria-controls={panel}
        onClick={()=>show(active ? null : {word:'',index:0})}>
        <Highlighter size={18}/>Explain this code<ChevronDown size={17}/>
      </button>
      {active && active.count>1 && <div className="match-nav">
        <button onClick={()=>advance(-1)} aria-label="Previous match"><ChevronLeft size={17}/></button>
        <span>{active.index+1} / {active.count}</span>
        <button onClick={()=>advance(1)} aria-label="Next match"><ChevronRight size={17}/></button>
      </div>}
    </div>
    <div id={panel} hidden={!active}>
      {active && <>
        <div className="terms" role="group" aria-label={name+' terms in this program'}>
          {[...active.positions.keys()].map(word=><button key={word} data-color={color(word,course)} aria-pressed={word===active.word}
            ref={word===active.word ? selected : null}
            onClick={()=>word===active.word ? advance(1) : show({word,index:0})}>
            <code>{word}</code>
          </button>)}
        </div>
        <div className="hint" role="status" aria-live="polite" aria-atomic="true">
          <Mascot src={mascot}/>
          {active.word ? <div>
            <strong><code>{active.word}</code><span>{active.lineNumbers.length>1?'Lines':'Line'} {active.lineNumbers.join(' & ')}</span></strong>
            <p>{terms.get(active.word)}</p>
          </div> : <p>Try typing <code>{example}</code> in the editor to get started.</p>}
        </div>
        <div className="explain-foot"><span>Pick a button or tap a term in the code.</span>
          <a href={href('reference')} aria-label="Explore the full glossary">Glossary <ArrowUpRight size={14}/></a>
        </div>
      </>}
    </div>
  </div>
}
