import {useState, type ReactNode} from 'react'
import {ArrowRight, ChevronDown, ChevronRight, type LucideIcon} from 'lucide-react'
import {RichText} from './RichText'

type Note = {
  icon: LucideIcon
  label: string
  question: string
  answer: string
  example: string
  href: string
}

export function FieldNotes({title, notes, children}: {title: string, notes: Note[], children?: ReactNode}) {
  const [index, select] = useState(0)
  const note = notes[index]
  return <section className="wrap arch-cheatsheet field-notes">
    <h2>{title}</h2>
    <div className="field-layout">
      <div role="group" aria-label="Choose a topic" className="field-topics">
        {notes.map(({label,icon: Icon},i) =>
          <button key={label} aria-pressed={index===i} onClick={() => select(i)}>
            <span><Icon size={21}/></span>{label}<ChevronRight size={17}/>
          </button>
        )}
      </div>
      <article className="field-page dotted" aria-live="polite" aria-atomic="true">
        <h3>{note.question}</h3>
        <p><RichText text={note.answer}/></p>
        <div className="field-example"><RichText text={note.example}/></div>
        <a href={note.href}>Explore the lesson <ArrowRight size={17}/></a>
      </article>
    </div>
    {children && <details className="field-extra">
      <summary>What you’ll practice <ChevronDown size={18}/></summary>
      {children}
    </details>}
  </section>
}
