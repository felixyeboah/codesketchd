import {useState} from 'react'
import {ArrowRight,ReceiptText,RotateCcw} from 'lucide-react'
import {Question} from './EggShop'

function RetryLab(){
  const [protectedSale,protect]=useState(false)
  const [attempt,advance]=useState(0)
  const count=protectedSale?Math.min(attempt,1):attempt
  const caption=attempt===0?'Place a real-looking order in the sketch. We’ll lose the first reply on purpose.':attempt===1?
    'Orders saved receipt #1. The reply got lost. The customer only sees a timeout. Try again with the same request.':protectedSale?
    'Orders recognizes ticket A7 and returns receipt #1 again. Two attempts made one purchase.':
    'The second POST created receipt #2. The kitchen would make four teas. Switch on a purchase key and repeat the experiment.'
  return <div className="lesson-lab dotted">
    <div className="lab-options">{['Ordinary POST','With purchase key'].map((name,i)=>
      <button key={name} aria-pressed={protectedSale===!!i} onClick={()=>{protect(!!i);advance(0)}}>{name}</button>)}</div>
    <div className="retry-scene">
      <div><b>Customer</b><small>{attempt===0?'Ready':attempt===1?'No reply':'Receipt #'+count}</small></div>
      <div><small>{protectedSale?'A7':'POST'}</small><ArrowRight/></div>
      <div><b>Kitchen</b><small>{count*2} teas</small></div>
    </div>
    <div className="retry-stack">{count===0?'No receipts':Array.from({length:count},(_,i)=>
      <span key={i}><ReceiptText size={19}/>#{i+1} · 500¢</span>)}</div>
    <div className="lab-options">
      <button className="primary" disabled={attempt===2} onClick={()=>advance(attempt+1)}>{attempt===0?'Order two teas':attempt===1?'Retry the order':'Retry complete'}</button>
      <button onClick={()=>advance(0)}><RotateCcw size={16}/>Reset</button>
    </div>
    <output>{caption}</output>
  </div>
}

export default function Failures(){
  return <>
    <h2>Did the kitchen get my order?</h2>
    <p>Imagine the cashier takes your order, writes it down and shouts your number just as a blender starts. You hear nothing. Would you order again? A <b>timeout</b> means you stopped waiting. It tells you very little about what happened at the other end.</p>
    <p>In the previous outage, Orders told us it had no price and stopped before saving. This time the sale succeeds and the <em>reply</em> disappears. Try both designs. The purchase key is an experiment here, beyond the downloaded servers.</p>
    <RetryLab/>
    <h2>Give one purchase a stable identity</h2>
    <p>Generate a unique label before sending the first request. Keep using it for retries of that purchase. Start a genuinely new purchase with a fresh label. Same drinks, same customer and same minute can still mean two different orders.</p>
    <p>Teams call this an <b>idempotency key</b>. The server checks for the key in the customer’s records. A match with the same order gives back the original receipt. A different quantity with the same key should trigger a conflict. Otherwise a changed request could get an old bill.</p>
    <p>Two copies can arrive together. A separate “look, then save” can let both through. A durable store can enforce one record per customer and key, and save the key and receipt together in one transaction. That means both changes succeed together or neither does.</p>
    <Question prompt="Jo orders two teas, then comes back for two more. What should the app send?" choices={[
      ['Reuse the first key','That would ask for the original receipt again. Jo wants a second purchase.'],
      ['Use a fresh key for the second pair','Reuse a key only when retrying the same purchase. A new sale needs a new identity.',true],
    ]}/>
    <h2>How long should a customer wait?</h2>
    <Budget/>
    <p>A deadline is a time by which we need an answer. Every call spends some of the same allowance. Leave room to save the receipt and reply. Our café uses a simple two-second limit on the Menu call. A larger service may pass the remaining time along to each dependency.</p>
    <p>Retrying every request immediately can pile more work onto a struggling kitchen. Limit retries, space them out and retry only when another attempt is safe. A bad quantity needs fixing first. Waiting a second won’t turn zero cups into three.</p>
    <h2>How would you investigate a slow sale?</h2>
    <p>Give the request a tracking number and pass it to Menu. A log records one event. A trace connects events for that sale. Metrics count how often a problem happens across sales. The tracking number ties this story together. It serves a different purpose from the purchase key.</p>
    <Incident/>
    <h2>Before serving real customers</h2>
    <p>The two café programs run on your machine. Restart Orders and the receipts vanish. Running a second copy creates another empty drawer and another receipt #1. A real shop needs durable order storage shared by its Orders instances. Menu should still own pricing.</p>
    <p>Suppose a new Menu starts returning “$2.50” instead of 250. It looks fine to a person but breaks both clients. Keep the old format working while clients migrate. Check the contract in automated tests before deploying the new version.</p>
    <p>Keep this exercise local. A real checkout also needs to verify who is asking, check that a receipt belongs to them, protect communications and handle shutdowns without abandoning accepted work. Each change solves a specific problem. A second service alone solves none of them.</p>
  </>
}

function Budget(){
  const [delay,change]=useState(600)
  const left=2000-delay
  return <div className="lesson-lab time-budget">
    <label>Menu response time <strong>{delay} ms</strong>
      <input type="range" min={100} max={3000} step={100} value={delay} onChange={e=>change(+e.target.value)}/>
    </label>
    <div className="budget-meter"><span style={{width:100*delay/3000+'%'}}/></div>
    <small>2,000 ms limit</small>
    <output>{left>0?'Menu replies with '+left+' ms left on its timer. Orders can save the receipt.':left===0?'Right at the deadline. Scheduling and network delays can tip the result either way.':'Orders gives up '+(-left)+' ms before the answer arrives. It returns 503 and skips the save.'}</output>
  </div>
}

function Incident(){
  const [selected,select]=useState(0)
  const events=[
    ['0 ms','Orders','POST /orders','Orders assigns trace T42, reads three cups and starts its clock.'],
    ['4 ms','Menu','GET /tea','Menu sees the same tracking number. We know the call reached it, so check how long the price lookup took.'],
    ['2,004 ms','Orders','503 returned','The two-second wait expired. The code never reached the save. Inspect Menu before changing receipt storage.'],
    ['2,304 ms','Menu','250 ready','Menu found the right price 300 ms too late. A success in Menu’s log can still be a failure for the customer.'],
  ]
  return <div className="lesson-lab">
    <span className="chapter-num">Example trace T42 · Pick an event</span>
    <div className="incident-list">{events.map(([time,source,event],i)=>
      <button key={event} aria-pressed={i===selected} onClick={()=>select(i)}><small>{time}</small><strong>{source}</strong>{event}</button>)}</div>
    <output>{events[selected][3]}</output>
  </div>
}
