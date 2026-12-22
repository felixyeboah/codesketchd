import {Decoration, EditorView, StateEffect, StateField, type Text} from '@uiw/react-codemirror'
import type {Language} from '../route'
import {termPositions, type Positions} from '../termPositions'

export type Selection = {word: string, index: number}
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

export type Highlight = ReturnType<typeof highlight> | null

// Decorations never change the document, the user's selection or the undo history.
export function makeExtension(language: Language) {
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

type Exploration = ReturnType<typeof makeExtension>['exploration']
export function showTerm(view: EditorView, exploration: Exploration, choice: Selection | null) {
  view.dispatch({effects:select.of(choice)})
  const current = view.state.field(exploration)
  const target = current?.positions.get(current.word)?.[current.index]?.[0].from
  if (target!==undefined) view.dispatch({effects:EditorView.scrollIntoView(target,{y:'nearest',yMargin:28})})
}
