import {useState} from 'react'
import {useProgress} from '../progress'
import {Wrench, Bug, Undo2} from 'lucide-react'
import {Words} from '../Sketch'
import Editor from '../Editor'
import type {Example} from './labs'
import {Labels} from '../Labels'
import {track} from '../analytics'

export function Repair({broken,fixed,cause}:{broken:Example,fixed:Example,cause:string}){
  const {language}=useProgress()
  const [solved,setSolved]=useState(false)
  return <div className="repair">
    <div className="repair-title"><Bug size={19}/>{broken.diagnostic?(language==='html-css'?'Try the broken markup':language==='python'?'Try the Python error':language==='javascript'?'Try the JavaScript error':'Try the compiler error'):'Find the bug'}</div>
    <Editor lesson={broken}/>
    <p className="body-copy"><Words text={cause}/></p>
    <button className="button solution" aria-expanded={solved} onClick={()=>{if(!solved) track('bug_fix_revealed');setSolved(!solved)}}>
      {solved?<Undo2 size={18}/>:<Wrench size={18}/>}<Labels current={solved?'Hide the fix':'Show the fix'} all={['Show the fix','Hide the fix']}/>
    </button>
    <div hidden={!solved}><Editor lesson={fixed}/></div>
  </div>
}
