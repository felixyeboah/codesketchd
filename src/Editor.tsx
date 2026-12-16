import { useCallback, useMemo, useEffect, useRef, useState } from 'react'
import CodeMirror from '@uiw/react-codemirror'
import { EditorView } from '@codemirror/view'
import { html } from '@codemirror/lang-html'
import { javascript } from '@codemirror/lang-javascript'
import { csharp } from '@replit/codemirror-lang-csharp'
import { cpp } from '@codemirror/lang-cpp'
import { zig } from './zig/highlight'
import { rust } from '@codemirror/lang-rust'
import { python } from '@codemirror/lang-python'
import { go } from '@codemirror/lang-go'
import { Play, RotateCcw, Copy, Check, LoaderCircle, SquareTerminal, CircleCheck, CircleAlert, Globe } from 'lucide-react'
import { Explain, useExplanation } from './Explain'
import type { Example } from './depth/labs'
import { useProgress } from './progress'
import { buildPreviewDoc, inspectHtmlCss } from './web/preview'
import {Labels} from './Labels'
import {track} from './analytics'

const setup = {foldGutter:false, highlightActiveLine:false, highlightActiveLineGutter:false, autocompletion:false, indentOnInput:false}
const practiceSetup = {...setup,highlightActiveLine:true}
type Output = {text: string, html?:string, problem?:boolean, example?:boolean}
interface Result {
  Errors: string
  Events: { Message: string, Kind: string }[] | null
  Status: number
}

export default function Editor({lesson, startLine, onChange}: {lesson:Example, startLine?:number, onChange?:(changed:boolean)=>void}) {
  const {editor, extension, update, active, show} = useExplanation()
  const {dark,language,name,file,playground} = useProgress()
  const web = language==='html-css'
  const extensions=useMemo(()=>[
    web?html():language==='javascript'?javascript():language==='typescript'?javascript({typescript:true}):language==='csharp'?csharp():language==='cpp'?cpp():language==='zig'?zig():language==='python'?python():language==='rust'?rust():go(), extension, EditorView.lineWrapping,
    EditorView.contentAttributes.of({'aria-label':name+' code'})
  ],[web,language,name,extension])
  const [source,setSource] = useState(lesson.code)
  const [result,setResult] = useState<Output>()
  const [running,setRunning] = useState(false)
  const [copied,setCopied] = useState('')
  const success=result && !result.problem && !result.example
  const compare=startLine!==undefined && lesson.output!==undefined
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
  // Measured from Run to the result, whichever way the language produces it.
  const runStart=useRef(0)
  useEffect(()=>{
    if(!result || !runStart.current) return
    track('code_run',{outcome:result.problem?'error':'success', edited:source!==lesson.code,
      practice:startLine!==undefined, duration_ms:Math.round(performance.now()-runStart.current)})
    runStart.current=0
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[result])
  async function run() {
    if (running) return
    runStart.current=performance.now()
    const abort=new AbortController()
    controller.current=abort
    setRunning(true)
    setResult(undefined)
    // A dynamic import can outlive its deadline. Release the editor even
    // when the browser is still waiting for the interpreter to download.
    if(language==='python')abort.signal.addEventListener('abort',()=>{
      if(controller.current===abort && abort.signal.reason==='timeout'){
        setRunning(false)
        setResult({text:'Stopped after 20 seconds. Check if your loop can finish.',problem:true})
      }
    },{once:true})
    const timer=setTimeout(()=>abort.abort('timeout'),20000)
    try {
      if (web) {
        const check = inspectHtmlCss(source)
        if (!check.ok) {
          setResult({text: check.problem ?? 'Check your HTML and CSS syntax.', problem: true})
          return
        }
        setResult({
          text: source === lesson.code && lesson.output ? lesson.output : 'Preview rendered.',
          html: buildPreviewDoc(source)
        })
        return
      }
      if (language==='javascript' || language==='typescript') {
        const {runJavaScript, runTypeScript}=await import('./js/runtime')
        const res=language==='javascript'?await runJavaScript(source,abort.signal):await runTypeScript(source,abort.signal)
        if(!abort.signal.aborted)setResult(res)
        return
      }
      if (language==='csharp') {
        const {runCSharp}=await import('./csharp/runtime')
        const res=await runCSharp(source,abort.signal)
        if(!abort.signal.aborted)setResult(res)
        return
      }
      if (language==='cpp') {
        const {runCpp}=await import('./cpp/runtime')
        const res=await runCpp(source,abort.signal)
        if(!abort.signal.aborted)setResult(res)
        return
      }
      if (language==='zig') {
        const {runZig}=await import('./zig/runtime')
        const res=await runZig(source,abort.signal)
        if(!abort.signal.aborted)setResult(res)
        return
      }
      if (language==='python') {
        const {runPython}=await import('./python/runtime')
        const result=await runPython(source,abort.signal)
        if(!abort.signal.aborted)setResult(result)
        return
      }
      if (language==='rust') {
        const res=await fetch('https://play.rust-lang.org/execute',{
          method:'POST', headers:{'Content-Type':'application/json'},
          body:JSON.stringify({channel:'stable',mode:'debug',edition:'2024',crateType:'bin',tests:false,backtrace:false,code:source}),
          credentials:'omit', referrerPolicy:'no-referrer',signal:abort.signal
        })
        if (!res.ok) throw Error('Unavailable')
        const data:{success:boolean,stdout:string,stderr:string}=await res.json()
        if (abort.signal.aborted) return
        const errors=data.success ? data.stderr.split(/Running .+\n/)[1] ?? '' : data.stderr
        const text=data.stdout+errors
        setResult({text:text || (data.success?'Program finished with no output.':'Program failed.'),problem:!data.success})
        return
      }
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
      if(controller.current!==abort)return
      if (!abort.signal.aborted || abort.signal.reason==='timeout') {
        if(language==='python'){
          if(!abort.signal.aborted)setResult({text:'Could not start Python. Reload the page and try again.',problem:true})
          return
        }
        setResult(source===lesson.code && lesson.output!==undefined
          ? {text:'Playground unavailable. Showing the verified example output.\n\n'+lesson.output,example:true}
          : {text:'Could not reach the '+name+' Playground. Check your connection and try running the program again.',problem:true})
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
        <span>{file}</span>
        <button className="icon-btn reset" aria-label="Reset code" title="Reset code" onClick={()=>change(lesson.code)}><RotateCcw size={17}/></button>
        <button data-sound="copy" className="icon-btn" aria-label="Copy code" title="Copy code" onClick={copy}>{copied==='Copied'?<Check size={17}/>:<Copy size={17}/>}</button>
        <button className="run" disabled={running} onClick={run}><span className="run-icon">{running?<LoaderCircle size={16}/>:<Play size={14} fill="currentColor"/>}</span><Labels current={running?'Running':'Run'} all={['Run','Running']}/></button>
      </div>
      {copied && <span className="copy-feedback" role="status">{copied}</span>}
      <div className="cm-host">
      {/* CodeMirror builds its editor in the browser. Until then this copy of the code,
          laid out with the editor's own classes, holds exactly the space the editor takes. */}
      <div className="cm-editor cm-static" aria-hidden="true" style={{maxHeight:active?'min(480px, 42svh)':'480px'}}>
        <div className="cm-scroller">
          <div className="cm-gutters"><div className="cm-gutter cm-lineNumbers">
            {source.split('\n').map((_,i)=><div className="cm-gutterElement" key={i}>{i+1}</div>)}
          </div></div>
          <div className="cm-content">{source.split('\n').map((line,i)=><div className="cm-line" key={i}>{line || <br/>}</div>)}</div>
        </div>
      </div>
      <CodeMirror ref={editor} onUpdate={update}
        onCreateEditor={startLine?view=>{
          const at=view.state.doc.line(startLine).to
          view.dispatch({selection:{anchor:at},effects:EditorView.scrollIntoView(at,{y:'center'})})
        }:undefined}
        value={source} onChange={change} theme={dark?'dark':'light'} extensions={extensions}
        basicSetup={startLine?practiceSetup:setup} minHeight='0px'
        maxHeight={active?"min(480px, 42svh)":"480px"} indentWithTab={false}/>
      </div>
      <Explain active={active} show={show}/>
      <div className={compare?'output-pair':undefined}>
      {compare && <div className="output">
        <div>{web?<Globe size={17}/>:<SquareTerminal size={17}/>}{web?'Original preview':'Original output'}</div>
        {web ? <iframe className="web-preview" sandbox="" srcDoc={buildPreviewDoc(lesson.code)} title="Original HTML and CSS preview"/> : <pre>{lesson.output}</pre>}
      </div>}
      <div className={`output ${!result&&!running?"idle":""} ${success ? "success" : result?.problem ? "problem" : ""}`} role="status">
        <div>{result?.problem ? <CircleAlert size={17}/> : web ? <Globe size={17}/> : <SquareTerminal size={17}/>}
          {result?.problem?'Error':compare?(web?'Your preview':'Your output'):(web?'Live preview':'Output')}
          {success && <span className="run-stamp"><CircleCheck size={16}/>
            {compare && source!==lesson.code
              ? (web ? 'Preview updated' : result.text.replace(/\r?\n$/,'')===lesson.output?'Same output':'Output changed')
              : (web ? 'Rendered preview' : 'Ran successfully')}
          </span>}
        </div>
        {result ? (result.html
          ? <><iframe className="web-preview" sandbox="" srcDoc={result.html} title="Live HTML and CSS preview"/>{result.text && <p className="preview-caption">{result.text}</p>}</>
          : <pre className={result.problem?'error':''}>{result.text}</pre>)
          : <div className="output-wait">
              <p>{running?(language==='python'?'Starting Python in your browser…':'Compiling…'):(web?'Press Run to render your HTML & CSS preview here.':'Run the code to see the output here.')}</p>
              {/* The expected output, invisible, holds the space the result will fill
                  (one line when the example has none, such as a bug to fix). */}
              {!web && <pre className="output-ghost" aria-hidden="true">{lesson.output ?? ' '}</pre>}
            </div>}
      </div>
      </div>
    </div>
    {web?<p className="privacy">HTML &amp; CSS renders directly inside a sandboxed preview in your browser. No scripts run.</p>:language==='javascript'||language==='typescript'?<p className="privacy">{name} runs locally inside an isolated browser worker with no network access.</p>:language==='python'?<p className="privacy">Python runs in your browser. The first run loads the interpreter. Use values in the code instead of keyboard input.</p>:language==='csharp'||language==='cpp'||language==='zig'?<p className="privacy">Run sends your code to <a target="_blank" rel="noreferrer" href={playground}>Compiler Explorer</a> ({language==='csharp'?'.NET 10':language==='cpp'?'GCC 15 · C++23':'Zig 0.14'}). Leave out private data.</p>:<p className="privacy">Run sends your code to the <a target="_blank" rel="noreferrer" href={playground}>{name} Playground</a>. Leave out private data.</p>}
  </section>
}
