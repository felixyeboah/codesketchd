import { useCallback, useEffect, useRef, useState } from 'react'
import CodeMirror from '@uiw/react-codemirror'
import { EditorView } from '@codemirror/view'
import { go } from '@codemirror/lang-go'
import { Play, RotateCcw, Copy, Check, LoaderCircle, SquareTerminal, CircleCheck, CircleAlert } from 'lucide-react'
import { Explain, explainExtension, useExplanation } from './Explain'
import type { Entry } from './course'
import { useProgress } from './progress'

const extensions = [go(), explainExtension, EditorView.lineWrapping, EditorView.contentAttributes.of({'aria-label':'Go code'})]
const setup = {foldGutter:false, highlightActiveLine:false, highlightActiveLineGutter:false, autocompletion:false, indentOnInput:false}
type Output = {text: string, problem?:boolean, example?:boolean}
interface Result {
  Errors: string
  Events: { Message: string, Kind: string }[] | null
  Status: number
}

export default function Editor({lesson, onChange}: {lesson:Entry, onChange?:(changed:boolean)=>void}) {
  const {editor, update, active, show} = useExplanation()
  const [source,setSource] = useState(lesson.code)
  const [result,setResult] = useState<Output>()
  const [running,setRunning] = useState(false)
  const [copied,setCopied] = useState('')
  const success=result && !result.problem && !result.example
  const {dark} = useProgress()
  const controller=useRef<AbortController|null>(null)
  const copyTimer=useRef<number>(0)
  useEffect(()=>()=>{controller.current?.abort();clearTimeout(copyTimer.current)},[])

  const change = useCallback((value:string) => {
    controller.current?.abort()
    setSource(value)
    onChange?.(value!==lesson.code)
    setResult(undefined)
    setRunning(false)
  },[lesson.code, onChange])
  async function run() {
    if (running) return
    const abort=new AbortController()
    controller.current=abort
    setRunning(true)
    setResult(undefined)
    const timer=setTimeout(()=>abort.abort('timeout'),20000)
    try {
      const res=await fetch('https://play.golang.org/compile',{
        method:'POST', body:new URLSearchParams({version:'2', body:source}),
        credentials:'omit', referrerPolicy:'no-referrer', signal:abort.signal
      })
      if (!res.ok) throw Error('Unavailable')
      const data:Result=await res.json()
      if (abort.signal.aborted) return
      const output = data.Errors || data.Events?.map(e=>e.Message).join('') || ''
      setResult({text:output || (data.Status?'Program exited with an error.':'Program finished with no output.'), problem:!!data.Errors || data.Status!==0})
    } catch {
      if (!abort.signal.aborted || abort.signal.reason==='timeout') {
        setResult(source===lesson.code
          ? {text:'Playground unavailable. Showing the verified example output.\n\n'+lesson.output,example:true}
          : {text:'Could not reach the Go Playground. Check your connection and try running the program again.',problem:true})
      }
    } finally {
      clearTimeout(timer)
      if (controller.current===abort) setRunning(false)
    }
  }
  async function copy() {
    try { await navigator.clipboard.writeText(source);setCopied('Copied') }
    catch { setCopied('Select the code to copy it manually') }
    clearTimeout(copyTimer.current)
    copyTimer.current=window.setTimeout(()=>setCopied(''),1900)
  }
  return <section className="editor-area">
    <div className="editor">
      <div className="editor-bar">
        <span>main.go</span>
        <button className="icon-btn reset" aria-label="Reset code" title="Reset code" onClick={()=>change(lesson.code)}><RotateCcw size={17}/></button>
        <button className="icon-btn" aria-label="Copy code" title="Copy code" onClick={copy}>{copied==='Copied'?<Check size={17}/>:<Copy size={17}/>}</button>
        <button className="run" disabled={running} onClick={run}>{running?<LoaderCircle size={16}/>:<Play size={14} fill="currentColor"/>}{running?'Running':'Run'}</button>
      </div>
      {copied && <span className="copy-feedback" role="status">{copied}</span>}
      <CodeMirror ref={editor} onUpdate={update} value={source} onChange={change} theme={dark?'dark':'light'} extensions={extensions} basicSetup={setup} minHeight="213px" maxHeight={active?"min(480px, 42svh)":"480px"} indentWithTab={false}/>
      <Explain active={active} show={show}/>
      <div className={`output ${success ? "success" : result?.problem ? "problem" : ""}`} role="status">
        <div>{result?.problem ? <CircleAlert size={17}/> : <SquareTerminal size={17}/>}
          {result?.problem?'Error':'Output'}
          {success && <span className="run-stamp"><CircleCheck size={16}/> Ran successfully</span>}
        </div>
        {result?<pre className={result.problem?'error':''}>{result.text}</pre>:<p>{running?'Compiling…':'Run the code to see the output here.'}</p>}
      </div>
    </div>
    <p className="privacy">Run sends your code to the <a target="_blank" rel="noreferrer" href="https://go.dev/play/">Go Playground</a>. Leave out private data.</p>
  </section>
}
