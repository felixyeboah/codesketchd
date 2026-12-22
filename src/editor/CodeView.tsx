import {useEffect, useMemo} from 'react'
import CodeMirror, {EditorView, type Extension, type ViewUpdate} from '@uiw/react-codemirror'
import type {Language} from '../route'
import {makeExtension, showTerm, type Highlight, type Selection} from './explanation'

const setup = {foldGutter:false, highlightActiveLine:false, highlightActiveLineGutter:false, autocompletion:false, indentOnInput:false}
const practiceSetup = {...setup,highlightActiveLine:true}

export type EditorHandle = {show: (choice:Selection|null)=>void, focusAt: (point:{x:number,y:number})=>void}
export type CodeViewProps = {
  language:Language, support:Extension, label:string, dark:boolean, source:string, onChange:(value:string)=>void
  startLine?:number, maxHeight:string, onReady:(handle:EditorHandle|null)=>void, onHighlight:(highlight:Highlight)=>void
}

/** CodeMirror and everything that needs it. Reached only through load.ts, so lessons can open without it. */
export default function CodeView({language,support,label,dark,source,onChange,startLine,maxHeight,onReady,onHighlight}:CodeViewProps) {
  const {extension,exploration} = useMemo(()=>makeExtension(language),[language])
  const extensions = useMemo(()=>[support, extension, EditorView.lineWrapping, EditorView.contentAttributes.of({'aria-label':label})],[support,extension,label])
  useEffect(()=>()=>onReady(null),[onReady])
  function update(change:ViewUpdate) {
    const next = change.state.field(exploration,false)
    if (next!==undefined && next!==change.startState.field(exploration,false)) onHighlight(next)
  }
  function created(view:EditorView) {
    if (startLine) {
      const at = view.state.doc.line(startLine).to
      view.dispatch({selection:{anchor:at},effects:EditorView.scrollIntoView(at,{y:'center'})})
    }
    onReady({
      show:choice=>showTerm(view,exploration,choice),
      focusAt:point=>{
        const at = view.posAtCoords(point)
        if (at!==null) view.dispatch({selection:{anchor:at}})
        view.focus()
      },
    })
  }
  return <CodeMirror value={source} onChange={onChange} onUpdate={update} onCreateEditor={created}
    theme={dark?'dark':'light'} extensions={extensions} basicSetup={startLine?practiceSetup:setup}
    minHeight="0px" maxHeight={maxHeight} indentWithTab={false}/>
}
