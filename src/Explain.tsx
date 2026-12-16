import { useCallback, useId, useLayoutEffect, useRef, useState } from 'react'
import { Decoration, EditorView, StateEffect, StateField, type ReactCodeMirrorRef, type Text, type ViewUpdate } from '@uiw/react-codemirror'
import { ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight, Highlighter } from 'lucide-react'
import {useProgress} from './progress'
import type {Language} from './course'
import { termPositions, type Positions } from './termPositions'
import {Mascot} from './Mascot'

type Selection = {word: string, index: number}
const select = StateEffect.define<Selection | null>()

function highlight(doc: Text, positions: Positions, selection: Selection) {
  const word = positions.has(selection.word) ? selection.word : positions.keys().next().value ?? ''
  const hits = positions.get(word) ?? []
  const index = selection.index < hits.length ? selection.index : 0
  const lines = new Set<number>()
  const marks = hits.flatMap((hit, i) => hit.map(({from, to}) => {
    if (i === index) lines.add(doc.lineAt(from).from)
    return Decoration.mark({class: i === index ? 'term-mark current' : 'term-mark'}).range(from, to)
  }))
  for (const start of lines) marks.push(Decoration.line({class:'term-line'}).range(start))
  return {
    word, index, positions, count:hits.length, marks:Decoration.set(marks, true),
    lineNumbers:[...lines].map(start=>doc.lineAt(start).number)
  }
}

type Highlight = ReturnType<typeof highlight> | null

// Decorations never change the document, the user's selection or the undo history.
function makeExtension(language: Language) {
  const exploration = StateField.define<Highlight>({
    create:()=>null,
    update(previous, transaction) {
      const action = transaction.effects.find(e=>e.is(select))
      if (!action && (!transaction.docChanged || !previous)) return previous
      const choice = action ? action.value : previous
      if (!choice) return null
      const doc = transaction.newDoc
      const positions = previous && !transaction.docChanged ? previous.positions : termPositions(doc.toString(),language)
      return highlight(doc, positions, choice)
    },
    provide:field=>EditorView.decorations.from(field, state=>state?.marks ?? Decoration.none)
  })

  const extension = [
    exploration,
    EditorView.domEventHandlers({
      click(event,view) {
        const state = view.state.field(exploration)
        if (!state || event.detail!==1 || !view.state.selection.main.empty || event.shiftKey ||
          event.metaKey || event.ctrlKey || event.altKey || !view.contentDOM.contains(event.target as Node)) return
        const point = view.posAndSideAtCoords({x:event.clientX,y:event.clientY})
        if (!point) return
        const at = point.assoc===1 ? point.pos : point.pos-1
        for (const [word,hits] of state.positions) {
          const index = hits.findIndex(hit=>hit.some(({from,to})=>at>=from && at<to))
          if (index>=0) {
            view.dispatch({effects:select.of({word,index})})
            break
          }
        }
      }
    })
  ]

  return {extension,exploration}
}

const configurations = {python:makeExtension('python'), go:makeExtension('go'), rust:makeExtension('rust'), 'html-css':makeExtension('html-css'), javascript:makeExtension('javascript'), typescript:makeExtension('typescript'), csharp:makeExtension('csharp'), cpp:makeExtension('cpp'), zig:makeExtension('zig')}

export function useExplanation() {
  const {language}=useProgress()
  const {extension,exploration}=configurations[language]
  const editor = useRef<ReactCodeMirrorRef>(null)
  const [active,setActive] = useState<Highlight>(null)
  const update = useCallback((change:ViewUpdate)=>{
    const next = change.state.field(exploration)
    if (next !== change.startState.field(exploration)) setActive(next)
  },[exploration])

  function show(choice:Selection | null) {
    const view = editor.current?.view
    if (!view) return
    view.dispatch({effects:select.of(choice)})
    const current = view.state.field(exploration)
    if (current) {
      const target = current.positions.get(current.word)?.[current.index]?.[0].from
      if (target!==undefined) view.dispatch({effects:EditorView.scrollIntoView(target,{y:'nearest',yMargin:28})})
    }
  }

  return {editor, extension, update, active, show}
}

function color(word:string,{keywords,symbols,names}:ReturnType<typeof useProgress>) {
  if (Object.hasOwn(keywords,word)) return 'sky'
  if (Object.hasOwn(symbols,word)) return 'lilac'
  if (Object.hasOwn(names,word)) return 'mint'
  return 'peach'
}

export function Explain({active,show}: Pick<ReturnType<typeof useExplanation>,'active'|'show'>) {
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
