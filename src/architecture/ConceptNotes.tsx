import {useState} from 'react'
import {ArrowLeft, ArrowRight, BookOpen, ChevronDown, Layers, RotateCcw} from 'lucide-react'
import {RichText} from './RichText'

type Concept = {
  name: string
  plain: string
  detail: string
  badge?: string
  number?: string
  complexity?: string
}

function Marker({index}: {index: number}) {
  return <span className="idea-marker" aria-hidden="true">
    <svg viewBox="0 0 48 48">
      <path d="M24 3 C50 1 52 42 26 45 C-2 49 -6 6 24 3Z" fill="var(--tint)" stroke="currentColor" strokeWidth="1.8"/>
      <path d="M5 19Q10 2 31 6M30 42Q38 40 41 31" fill="none" stroke="currentColor" strokeLinecap="round"/>
    </svg>
    {index+1}
  </span>
}

function Explanation({concept}: {concept: Concept}) {
  const hint = concept.badge || concept.number || concept.complexity
  return <div className="idea-detail">
    {hint && <strong><RichText text={hint}/></strong>}
    <p><RichText text={concept.detail}/></p>
  </div>
}

function Cards({items}: {items: Concept[]}) {
  const [index, setIndex] = useState(0)
  const [shown, setShown] = useState(false)
  const current = items[index]
  const last = index === items.length - 1
  function move(next: number) {
    setShown(false)
    setIndex(next)
  }
  return <div className="idea-deck dotted">
    <div aria-live="polite" aria-atomic="true">
      <div className="idea-count">Card {index+1} of {items.length}</div>
      <h3><RichText text={current.name}/></h3>
      {shown ? <p><RichText text={current.plain}/></p> : <p>How would you explain this to a friend?</p>}
    </div>
    <div className="idea-controls">
      <button aria-label="Previous card" disabled={!index} onClick={() => move(index-1)}><ArrowLeft size={18}/></button>
      <button aria-expanded={shown} onClick={() => setShown(!shown)}>{shown ? 'Hide answer' : 'Show answer'}</button>
      <button aria-label={last ? 'Restart flashcards' : 'Next card'} onClick={() => move(last ? 0 : index+1)}>
        {last ? <RotateCcw size={18}/> : <ArrowRight size={18}/>}
      </button>
    </div>
    {shown && <Explanation concept={current}/>}
  </div>
}

export function ConceptNotes({items, summary}: {items: Concept[], summary?: string}) {
  const [practice, setPractice] = useState(false)
  return <section id="concepts" className="arch-section idea-notes">
    <div className="idea-header">
      <h2>Key concepts</h2>
      <div className="idea-switch" role="group" aria-label="Study mode">
        <button aria-pressed={!practice} onClick={() => setPractice(false)}><BookOpen size={16}/>Notes</button>
        <button aria-pressed={practice} onClick={() => setPractice(true)}><Layers size={16}/>Flashcards</button>
      </div>
    </div>
    <div hidden={practice}>
      <ol className="idea-list">
        {items.map((item, index) => <li key={item.name}>
          <Marker index={index}/>
          <div>
            <h3><RichText text={item.name}/></h3>
            <p><RichText text={item.plain}/></p>
            <details>
              <summary><ChevronDown size={16}/>More detail</summary>
              <Explanation concept={item}/>
            </details>
          </div>
        </li>)}
      </ol>
      {summary && <details className="idea-recap">
        <summary><ChevronDown size={18}/>How it fits together</summary>
        <p><RichText text={summary}/></p>
      </details>}
    </div>
    {practice && <Cards items={items}/>}
  </section>
}
