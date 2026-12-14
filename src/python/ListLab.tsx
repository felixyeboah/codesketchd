import {useState} from 'react'
import {RotateCcw,ShoppingBasket} from 'lucide-react'
import './listLab.css'

const actions=['jo = ama','jo = ama.copy()','jo.append("jam")','jo = ["tea"]','ama.append("bun")']
function baskets(history:number[]){
  const ama=['bread']
  let jo=ama
  for(const action of history){
    if(action===0)jo=ama
    if(action===1)jo=ama.slice()
    if(action===2)jo.push('jam')
    if(action===3)jo=['tea']
    if(action===4)ama.push('bun')
  }
  return {ama,jo}
}
function Bag({label,items}:{label:string,items:string[]}){
  return <div className="list-bag">
    <ShoppingBasket size={32}/><b>{label}</b>
    <div>{items.map((item,index)=><span key={index}>{item}</span>)}</div>
  </div>
}
export function ListLab(){
  const [history,set]=useState<number[]>([])
  const {ama,jo}=baskets(history)
  const shared=ama===jo
  const explanations=[
    'Jo now points at Ama’s basket again. Any old basket that nobody refers to can be cleaned up by Python.',
    'The items look the same right now. Try adding jam. The outer lists are separate even though their contents started equal.',
    shared?'Jo changed the shared basket, so Ama sees the jam too.':'Only Jo’s basket changed. Ama still has a different list.',
    'Assigning a fresh list redirects Jo’s name. It leaves the original basket alone.',
    shared?'The bun appears for Jo too because both names still refer to one list.':'Only Ama gets a bun. The append changed the list her name refers to.',
  ]
  return <section id="memory" tabIndex={-1}>
    <h2>How many baskets are there?</h2>
    <p>Ama has bread. Jo wants the same shopping list. Does giving Jo the name of that list create another basket? Add jam, make a copy, then add a bun to Ama’s basket.</p>
    <div className="list-lab dotted">
      <div className="basket-shelf">
        <Bag label={shared?'Ama + Jo':'Ama'} items={ama}/>
        {!shared&&<Bag label="Jo" items={jo}/>}
      </div>
      <pre>{['ama = ["bread"]','jo = ama',...history.map(i=>actions[i])].join('\n')}</pre>
      <div className="list-choices">{actions.map((line,i)=>
        <button key={line} disabled={history.length>=8} onClick={()=>set([...history,i])}>{line}</button>)}</div>
      <output><strong>ama is jo → {shared?'True':'False'}</strong> {history.length?explanations[history[history.length-1]]:'Both labels hang on a single basket.'}</output>
      <div className="list-choices">
        <button disabled={!history.length} onClick={()=>set(history.slice(0,-1))}>Undo</button>
        <button onClick={()=>set([])}><RotateCcw size={15}/>Reset baskets</button>
      </div>
    </div>
    <p>Use <code>is</code> to ask whether two names reach the very same object. Use <code>==</code> to compare the contents. A shallow copy makes a new outer list. If a basket holds another list inside it, that inner list can still be shared.</p>
  </section>
}
