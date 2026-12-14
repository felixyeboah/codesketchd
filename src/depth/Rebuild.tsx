import {useState} from 'react'
import {Check, Lightbulb, RotateCcw, Undo2} from 'lucide-react'
import {Sparks,celebrate} from '../Sparks'
import {Words} from '../Sketch'
import {useProgress} from '../progress'

function shuffle(parts:string[]){
  const order=parts.map((_,i)=>i)
  for(let i=order.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[order[i],order[j]]=[order[j],order[i]]
  }
  if(order.every((id,i)=>parts[id].trim()===parts[i].trim()))order.reverse()
  return order
}

export function Rebuild({parts,clue}:{parts:string[],clue:string}){
  const {terms}=useProgress()
  const [order]=useState(()=>shuffle(parts))
  const [used,setUsed]=useState<number[]>([])
  const [hint,setHint]=useState(false)
  const [miss,setMiss]=useState<number>()
  const next=parts[used.length]?.trim()
  const finished=used.length===parts.length
  const text=parts.slice(0,used.length).join('')
  const meaning=terms.get(next)
  function place(indices:number[]){
    setUsed(indices)
    setMiss(undefined)
    setHint(false)
  }
  return <div className="rebuild">
    <p><Words text={clue}/></p>
    <div className="built-line"><code>{text}{!finished&&<span aria-hidden="true">▏</span>}</code>
      <button aria-label="Undo last piece" disabled={!used.length} onClick={()=>place(used.slice(0,-1))}><Undo2 size={16}/></button>
    </div>
    <div className="terms" role="group" aria-label="Code pieces">
      {order.map(id=><button key={id} disabled={used.includes(id)}
        data-sound={parts[id].trim()!==next?'retry':used.length+1===parts.length?'win':'pluck'}
        data-color={miss===id?'peach':used.includes(id)?'mint':'sky'}
        onClick={e=>{
          if(parts[id].trim()!==next){setMiss(id);return}
          if(used.length+1===parts.length)celebrate(e)
          place([...used,id])
        }}><Sparks><code>{parts[id].trim()}</code></Sparks></button>)}
    </div>
    <div className="piece-reply" role="status">
      {finished?<><Check size={18}/><strong>You rebuilt the line!</strong></>:
        hint?<span>Next comes <code>{next}</code>. {meaning}</span>:
        miss!==undefined?<span><code>{parts[miss].trim()}</code> comes later. {meaning??'Try another piece or reveal a hint.'}</span>:
        <span>Pick the next piece · {used.length} of {parts.length} placed</span>}
    </div>
    <button className="line-action" onClick={()=>finished?place([]):setHint(!hint)}>
      {finished?<RotateCcw size={16}/>:<Lightbulb size={16}/>}
      {finished?'Build again':hint?'Hide hint':'Give me a hint'}
    </button>
  </div>
}
