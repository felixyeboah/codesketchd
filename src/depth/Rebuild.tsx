import {useState, type ReactNode} from 'react'
import {Check, Lightbulb, RotateCcw, Undo2} from 'lucide-react'
import {Sparks,celebrate} from '../Sparks'
import {Words} from '../Sketch'
import {useProgress} from '../progress'
import {Labels} from '../Labels'
import {track} from '../analytics'

// Seeded by the pieces, so the built page and the browser deal the same order.
function shuffle(parts:string[]){
  const order=parts.map((_,i)=>i)
  let seed=[...parts.join('')].reduce((h,c)=>Math.imul(h^c.charCodeAt(0),16777619)>>>0,2166136261)
  const random=()=>((seed=Math.imul(seed^seed>>>15,seed|1)+0x6d2b79f5>>>0)%1e6)/1e6
  for(let i=order.length-1;i>0;i--){
    const j=Math.floor(random()*(i+1))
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
  const [hintUsed,setHintUsed]=useState(false)
  const [miss,setMiss]=useState<number>()
  const next=parts[used.length]?.trim()
  const finished=used.length===parts.length
  const text=parts.slice(0,used.length).join('')
  const meaning=terms.get(next)
  const replies:Record<string,ReactNode>=finished?{done:<><Check size={18}/><strong>You rebuilt the line!</strong></>}:{
    pick:<span>Pick the next piece · {used.length} of {parts.length} placed</span>,
    hint:<span>Next comes <code>{next}</code>. {meaning}</span>,
    ...(miss!==undefined && {miss:<span><code>{parts[miss].trim()}</code> comes later. {meaning??'Try another piece or reveal a hint.'}</span>}),
  }
  const shown=finished?'done':hint?'hint':miss!==undefined?'miss':'pick'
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
          if(used.length+1===parts.length){celebrate(e);track('line_rebuilt',{hinted:hintUsed})}
          place([...used,id])
        }}><Sparks><code>{parts[id].trim()}</code></Sparks></button>)}
    </div>
    {/* Every reply this step can give shares one cell, so the box keeps the tallest one's
        height and the hint button under it stays put when the reply changes. */}
    <div className="piece-reply" role="status">
      {Object.entries(replies).map(([key,reply])=><div key={key} data-current={key===shown||undefined} aria-hidden={key!==shown||undefined}>{reply}</div>)}
    </div>
    <button className="line-action" onClick={()=>{if(finished){place([]);setHintUsed(false);return}if(!hint){track('hint_used');setHintUsed(true)}setHint(!hint)}}>
      {finished?<RotateCcw size={16}/>:<Lightbulb size={16}/>}
      <Labels current={finished?'Build again':hint?'Hide hint':'Give me a hint'} all={['Give me a hint','Hide hint','Build again']}/>
    </button>
  </div>
}
