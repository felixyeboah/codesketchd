import {useEffect,useState} from 'react'
import {ArrowRight, Coffee, Minus, Plus, ReceiptText, RotateCcw, Store, UserRound} from 'lucide-react'
import {Sparks,celebrate} from '../Sparks'
import {useProgress} from '../progress'

function Cups({cups,change}:{cups:number,change:(cups:number)=>void}){
  return <div className="cup-picker">
    <button aria-label="One less tea" disabled={cups<=1} onClick={()=>change(cups-1)}><Minus size={16}/></button>
    <strong>{cups} {cups===1?'tea':'teas'}</strong>
    <button aria-label="One more tea" disabled={cups>=5} onClick={()=>change(cups+1)}><Plus size={16}/></button>
  </div>
}

function Receipt({storage}:{storage:boolean}){
  const {language}=useProgress()
  const [cups,change]=useState(2)
  const [rows,save]=useState<number[]>([])
  const [id,lookup]=useState(1)
  const amount=rows[id-1]
  return <div className="receipt-demo">
    <div>
      <span className="chapter-num">{storage?'In memory':'250 cents per cup'}</span>
      <div className="tea-row" aria-hidden="true">{Array.from({length:cups},(_,i)=><Coffee key={i} size={32}/>)}</div>
      <Cups cups={cups} change={change}/>
      {storage && <button className="button primary" onClick={e=>{celebrate(e);save([...rows,cups*250]);lookup(rows.length+1)}}><Sparks><ReceiptText size={18}/></Sparks>Save order</button>}
    </div>
    {storage?<div className="paper-slip">
      <strong>Find a receipt</strong>
      <div className="slip-ids">{Array.from({length:rows.length+1},(_,i)=>
        <button key={i} aria-pressed={i+1===id} onClick={()=>lookup(i+1)}>#{i+1}</button>)}</div>
      <output>{amount ? 'Order '+id+' · '+amount+' cents' : (language==='go'?'found = false':language==='csharp'||language==='zig'?'null':language==='cpp'?'std::nullopt':'None')+' · No receipt yet'}</output>
      <small>Order {id} lives at index {id-1}. {rows.length} saved.</small>
      <button onClick={()=>{save([]);lookup(1)}}><RotateCcw size={14}/> Clear memory</button>
    </div>:<div className="paper-slip">
      <strong>Sketch Café</strong>
      <output>{cups} × 250 = {cups*250} cents</output>
      <code>{language==='python'?'cups = ':language==='go'?'cups := ':language==='csharp'||language==='cpp'?'int cups = ':language==='zig'?'const cups: u32 = ':'let cups = '}{cups}{language==='rust'||language==='csharp'||language==='cpp'||language==='zig'?';':''}</code>
      <small>Change the number of cups. Which part of the calculation stays the same?</small>
    </div>}
  </div>
}

function Services(){
  const [online,toggle]=useState(true)
  const [count,setCount]=useState(0)
  const [step,move]=useState(0)
  const busy=step>0 && step<4
  useEffect(()=>{
    if(!busy)return
    const tick=setTimeout(()=>move(step+1),1400)
    return ()=>clearTimeout(tick)
  },[busy,step])
  function send(){
    if(online)setCount(count+1)
    move(matchMedia('(prefers-reduced-motion: reduce)').matches?4:1)
  }
  const messages=[
    'Send a two-tea order, then switch Menu off and try again.',
    'You send POST /orders to the Orders service on port 8080.',
    'Orders asks Menu for the price with GET /tea on port 8081.',
    online?'Menu replies with 250. Orders multiplies by two and saves the receipt.':'Orders cannot get a price. It skips the save.',
    online?'201 Created · Order '+count+': 500 cents':'503 Menu unavailable · No order saved',
  ]
  return <div className="service-demo">
    <div className="cafe-flow">
      <div data-lit={step===1||step===4}><UserRound/><b>You</b><small>Terminal</small></div>
      <ArrowRight className={step===4?'returning':''}/>
      <div data-lit={step===1||step===3}><ReceiptText/><b>Orders</b><small>8080</small></div>
      <ArrowRight className={step===3?'returning':''}/>
      <div data-lit={step===2} className={online?'':'closed'}><Store/><b>Menu</b><small>{online?'8081':'Offline'}</small></div>
    </div>
    <output aria-live="polite">{messages[step]}</output>
    <div className="service-tools">
      <button className="button primary" disabled={busy} onClick={send}><Coffee size={18}/>{busy?'Ordering…':'Order two teas'}</button>
      <button className="button" disabled={busy} onClick={()=>{move(0);toggle(!online)}}>{online?'Stop Menu':'Restart Menu'}</button>
      <span>Saved orders <b>{count-(online && (step===1||step===2)?1:0)}</b></span>
    </div>
  </div>
}

export default function Counter({level}:{level:number}){
  return <div className="cafe-counter dotted">
    <span className="cafe-sim">Interactive sketch</span>
    {level===2?<Services/>:<Receipt storage={level===1}/>}
  </div>
}
