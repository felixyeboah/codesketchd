import {useState} from 'react'
import {ArrowRight, ArrowLeft, Send, RotateCcw, Check} from 'lucide-react'
import {useProgress} from '../progress'
import {Command} from './Workbench'
import {projectFiles} from './files'
import {send,type Request} from './api'
import {Question} from './EggShop'

const parts=[
  ['POST','The method says what to do. Our café uses POST to create an order. Repeating it normally makes two orders.'],
  ['/orders','The path picks a resource, the thing the API lets you work with. This path names the collection. Add /1 to address its first receipt.'],
  ['HTTP/1.1','The protocol version tells both sides how to read this message. This sketch shows a small HTTP/1.1 example.'],
  ['Host: 127.0.0.1:8080','The address 127.0.0.1 points back to your computer. Port 8080 selects Orders there. Menu listens on 8081.'],
  ['Content-Type: text/plain','Headers describe the message. This one says the body is plain text. Our teaching server checks the actual bytes. A public API may also reject unsupported content types.'],
  ['Content-Length: 1','The body is one byte long. This header counts bytes, not cups. The blank line after the headers tells the reader that the body comes next.'],
  ['3','The body carries the requested quantity. Send a number of cups. Let the server look up the price so customers cannot set their own total.'],
]

function Message(){
  const [selected,pick]=useState(0)
  return <div className="lesson-lab">
    <strong>Tap any part of the order</strong>
    <div className="request-parts">{parts.map(([text],i)=>
      <button key={i} aria-pressed={selected===i} onClick={()=>pick(i)}>{text}</button>)}</div>
    <output><b>{selected+1} / {parts.length}</b>　{parts[selected][1]}</output>
    <div className="trace-controls">
      <button className="lab-move" disabled={!selected} onClick={()=>pick(selected-1)}><ArrowLeft size={16}/>Back</button>
      <button className="lab-move" onClick={()=>pick((selected+1)%parts.length)}>{selected===6?'Start again':'Next part'}<ArrowRight size={16}/></button>
    </div>
  </div>
}

const states:Record<number,string>={200:'OK',201:'Created',400:'Bad Request',404:'Not Found',503:'Service Unavailable'}
const initial:Request={read:false,digit:3,online:true}
function TicketDesk(){
  const {language}=useProgress()
  const [draft,change]=useState(initial)
  const [result,show]=useState<ReturnType<typeof send>>()
  const [step,move]=useState(0)
  const [earned,remember]=useState<number[]>([])
  const rows=result?.rows??[]
  const {read,digit,online}=draft
  const path=read?'/orders/'+digit:'/orders'
  const file=language==='csharp'?'src/OrdersService.cs':language==='javascript'?'src/orders.mjs':language==='typescript'?'src/orders.ts':language==='python'?'cafe/orders.py':language==='go'?'cmd/orders/main.go':'src/bin/orders.rs'
  const lines=projectFiles(language)[file].split('\n')
  const frame=result?.trace[step]
  const key = language==='go'||language==='rust'||language==='python'||language==='javascript'||language==='typescript'||language==='csharp' ? language : 'python'
  const index=frame?lines.map(line=>line.includes(frame[key])).lastIndexOf(true):-1
  const current=result?.request===draft
  function submit(){
    const response=send(draft,rows)
    show(response)
    move(0)
    if(!earned.includes(response.status))remember([...earned,response.status])
  }
  return <>
    <div className="lesson-lab ticket-desk">
      <div className="api-head"><b>Practice server</b>
        <button onClick={()=>{show(undefined);change(initial);move(0);remember([])}}><RotateCcw size={15}/> Reset</button>
      </div>
      <p>This simulation starts empty. Send an order, then read it back. Can you collect all five responses?</p>
      <div className="lab-options">
        <button aria-pressed={!read} onClick={()=>change({...draft,read:false,digit:3})}>POST · Create</button>
        <button aria-pressed={read} onClick={()=>change({...draft,read:true,digit:1})}>GET · Read</button>
      </div>
      <div className="request-controls">
        <b>{read?'Receipt ID':'Cups'}</b>
        <div className="lab-options">{(read?[1,2,3,4,5,Math.max(6,rows.length)]:[0,1,2,3,4,5]).map(n=>
          <button key={n} aria-pressed={digit===n} onClick={()=>change({...draft,digit:n})}>{n}</button>)}</div>
        {read&&rows.length>6&&<label>Any receipt <input type="number" min={1} max={rows.length+1} value={digit} onChange={e=>change({...draft,digit:Math.min(rows.length+1,Math.max(1,Math.floor(+e.target.value)))})}/></label>}
      </div>
      <div className="lab-options">
        <button onClick={()=>change({...draft,online:!online})}>{online?'Stop Menu':'Restart Menu'}</button>
        <span className="server-state">Menu {online?'online':'offline'} · {rows.length} saved</span>
      </div>
      <div className="request-send"><strong>{read?'GET':'POST'} {path}{!read?'  ·  '+digit+(digit===1?' cup':' cups'):''}</strong><button className="lab-move primary" onClick={submit}><Send size={16}/>Send</button></div>
      <div className="earned-codes">{Object.keys(states).map(n=><span key={n} data-earned={earned.includes(+n)}>{earned.includes(+n)&&<Check aria-label="Collected" size={14}/>}{n}</span>)}</div>
      {earned.length===5&&<strong className="all-codes">All five replies collected!</strong>}
      <div aria-live="polite">{!current?'Press Send to see the reply.':result&&
        <div className="ticket-reply">
          <b>{result.status} {states[result.status]}</b>
          {result.status===201&&<code>Location: /orders/{rows.length}</code>}
          <div>{result.body}</div>
        </div>}
      </div>
      {current && frame && result&& <div className="api-trace">
        <div className="api-head"><span className="chapter-num">Trace your request</span><b>{step+1} / {result.trace.length}</b></div>
        <h3>{frame.title}</h3>
        <p>{frame.why}</p>
        <small>{file} · line {index+1}</small>
        <pre>{lines[index]?.trim()}</pre>
        <div className="trace-controls">
          <button className="lab-move" disabled={step===0} onClick={()=>move(step-1)}><ArrowLeft size={15}/>Back</button>
          <button className="lab-move" onClick={()=>move((step+1)%result.trace.length)}>{step===result.trace.length-1?'Replay trace':'Next line'}<ArrowRight size={15}/></button>
        </div>
      </div>}
    </div>
    <details><summary>Try this request against the downloaded café</summary>
      <p>Run both programs using the next part of the workshop. Your terminal has its own store. Place a new order there before trying to read it. The Menu switch above affects only the sketch.</p>
      <Command label="Terminal 3 · Current request">{'curl -i '+(read?'':"-H 'Content-Type: text/plain' --data "+digit+' ')+'http://127.0.0.1:8080'+path}</Command>
    </details>
  </>
}

export default function ApiLab(){
  return <>
    <h2>Design the conversation first</h2>
    <p>Imagine ordering breakfast through a little window. You need to know what to say and what the cook will hand back. You can order successfully without knowing which pan the cook uses. An API gives programs the same freedom.</p>
    <p>Our first client will be a terminal sending an order. The server is a program listening for messages. A client sends a <b>request</b> and the server sends a <b>response</b>. The same server can become a client when it asks another program for help.</p>
    <p>Before creating files, write down one exchange that should work and one that should fail. We’ll accept one to five teas. Three teas should create a 750-cent receipt. Zero should get an explanation and leave the stack of receipts untouched. These promises form the <b>contract</b>.</p>
    <h2>Read a request like a ticket</h2>
    <p>An endpoint pairs a method with a path on a server. Here’s the <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Messages">HTTP message</a> for three teas, with just the headers we need to study.</p>
    <Message/>
    <p>The response has a status code, headers and often a body. Our server answers with <code>201 Created</code>, a <code>Location</code> pointing to the new receipt, then its total. A client can follow that address without guessing how IDs are assigned.</p>
    <h2>Take a turn at the till</h2>
    <p>Send three teas. Step through the highlighted lines from the downloaded project to see how the answer came together. Replaying a trace simply reviews the same sale. Sending the same successful POST again creates another order.</p>
    <TicketDesk/>
    <h2>Five answers, five decisions</h2>
    <p><b>201 and 200.</b> A successful POST makes a new receipt. A GET for that receipt returns the saved total. If Menu raises prices tomorrow, the bill you paid today must stay the same. That’s why we store the total at checkout.</p>
    <p><b>400 and 404.</b> Set cups to zero. The request breaks a rule, so correct the quantity. Next, ask for a receipt you haven’t created. The ID is well formed, but the store has no matching order. Check the number before trying again.</p>
    <p><b>503.</b> Stop Menu and send three cups. Even a valid request can fail when a dependency is down. Now read an existing receipt. It works because Orders owns that information. Only creating orders depends on a fresh price.</p>
    <Question prompt="Menu is offline. You send zero cups. Which answer should come back first?" choices={[
      ['503 because Menu is down','Orders checks the quantity before making a network call. Try zero with Menu stopped.'],
      ['400 because the quantity is invalid','Rejecting bad input at the boundary saves a network call. The caller can fix this immediately.',true],
      ['201 with a zero bill','This café accepts one to five cups. A free receipt would hide the mistake.'],
    ]}/>
  </>
}
