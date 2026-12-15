import {useState} from 'react'
import {ArrowRight,Check,RotateCcw,Store,Smartphone} from 'lucide-react'
import {celebrate,Sparks} from '../Sparks'
import './labs.css'
import {Labels} from '../Labels'

export function Question({prompt,choices}:{prompt:string,choices:[label:string,why:string,correct?:boolean][]}){
  const [pick,choose]=useState<number>()
  return <div className="cafe-check">
    <span className="chapter-num">Your call</span>
    <h3>{prompt}</h3>
    <div className="lab-options">{choices.map(([label,,right],i)=>
      <button key={i} data-sound={right?'win':'retry'} aria-pressed={pick===i} onClick={e=>{choose(i);if(right)celebrate(e)}}>
        <Sparks>{right&&pick===i?<Check size={16}/>:String.fromCharCode(65+i)}</Sparks>{label}
      </button>)}</div>
    <output>{pick!==undefined && <><strong>{choices[pick][2]?'Exactly. ':'Take another look. '}</strong>{choices[pick][1]}</>}</output>
  </div>
}

function Egg({open}:{open:boolean}){
  return <svg className="breakfast-egg" viewBox="0 0 130 116" aria-hidden="true" stroke="#182028" strokeWidth="2.6" fill="none" strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx="64" cy="99" rx="54" ry="10" fill="#acdfee"/>
    <path d="M16 99Q62 108 113 98"/>
    <path d="M21 93Q4 83 20 66C42 50 18 9 61 9Q86 7 92 39C96 62 133 54 113 87Q92 105 21 93Z" fill="#fffefa"/>
    <circle cx="65" cy="62" r="31" fill="#ffca44"/>
    <path d="M45 53q6-14 18-15" stroke="white" strokeWidth="5"/>
    <path d={open?'M52 57v6m26-6v6m-20 7q7 11 14 0':'M49 59l6 3-6 3m33-6-6 3 6 3M60 76q5-9 11 0'} strokeWidth="3"/>
    <path d="M18 14v12m-6-6h12M102 26l3 6 6 2-6 2-2 6-2-6-7-2 6-2Z" fill="#f6b286"/>
  </svg>
}

export default function EggShop(){
  const [mode,setMode]=useState(0)
  const [price,setPrice]=useState(100)
  const [open,toggle]=useState(true)
  const [app,update]=useState(100)
  const stale=mode===0 && price!==app
  const unavailable=mode===2&&!open
  const quote=(n:number)=>unavailable?'No quote':n+'¢'
  const description=[
    stale?'Two customers see different prices for the same egg. You changed the counter’s copy. The app is still using yesterday’s price.':'Both counters have a separate price list. Change the counter price. Does the app find out?',
    'Both screens ask the same program. Its order code calls a pricing function in memory. A single price change reaches both screens, with no extra network trip inside the program.',
    unavailable?'The Orders program is still running, but it cannot quote a new egg. A separate deployment gave Menu independence. It also gave Orders a new way to fail.':'Both screens use Orders. Orders asks a separate Menu program for today’s price. You can replace Menu while Orders stays running. Try stopping Menu.',
  ]
  function reset(){setPrice(100);update(100);toggle(true);setMode(0)}
  return <>
    <p className="project-intro">An egg costs 100 cents. At lunchtime the café raises the price to 150. A customer at the counter pays 150, but their friend on the app still pays 100. Where did the second price come from?</p>
    <div className="lesson-lab dotted">
      <div className="lab-options">{['Two copies','One program','Two services'].map((name,i)=><button key={name} aria-pressed={mode===i} onClick={()=>{setMode(i);toggle(true)}}>{name}</button>)}</div>
      <div className="breakfast-scene">
        <div><Store/><b>Counter</b><strong>{quote(price)}</strong></div>
        <Egg open={!unavailable}/>
        <div><Smartphone/><b>App</b><strong>{quote(mode===0?app:price)}</strong></div>
      </div>
      <div className="breakfast-path">{mode===0?'Paper list  ·  App copy':mode===1?'Orders calls price()':<>Orders <ArrowRight size={19}/>{open?'Menu':'Menu offline'}</>}</div>
      <div className="lab-options">
        <button className="primary" onClick={()=>setPrice(price===100?150:100)}><Labels current={`Set ${mode===0?'counter':'egg'} price to ${price===100?150:100}¢`} all={[`Set ${mode===0?'counter':'egg'} price to 100¢`,`Set ${mode===0?'counter':'egg'} price to 150¢`]}/></button>
        {mode===0 && <button disabled={!stale} onClick={()=>update(price)}>Update app copy</button>}
        {mode===2 && <button onClick={()=>toggle(!open)}><Labels current={open?'Stop Menu':'Restart Menu'} all={['Stop Menu','Restart Menu']}/></button>}
        <button aria-label="Reset egg shop" onClick={reset}><RotateCcw size={17}/></button>
      </div>
      <output key={mode+description[mode]}>{description[mode]}</output>
    </div>
    <h2>Did we need a microservice?</h2>
    <p>Try <b>One program</b> and change the price again. Both customers agree. The original problem was having two places to change the same fact. Giving one part of the code responsibility for the price solves it.</p>
    <p>That part can start as a function. Put related functions in a module and let the checkout call it. When you build and release the whole application together, people call it a <b>monolith</b>. It can have tidy, separately tested parts. For one small café, I’d start here.</p>
    <h2>What changes when we split?</h2>
    <p>Now imagine the bakery and four cafés all sell breakfast. A menu team publishes specials every morning. Checkout changes only once a month. Rebuilding every checkout to release a new pricing rule takes hours. Could the menu team release its own program?</p>
    <p>A <a href="https://martinfowler.com/articles/microservices.html">microservice</a> is a program responsible for a focused part of a product that can be released independently. Here Menu answers price questions. Orders sells tea and keeps receipts. Running each program starts a <b>process</b>, with its own memory. A variable inside Menu is invisible to Orders.</p>
    <p>So the two agree on a message. Orders asks for the price of tea and Menu returns a number of cents. That agreement is an <b>API</b>, short for application programming interface. We’ll send these messages using HTTP, the same protocol browsers use to request pages.</p>
    <p>Choose <b>Two services</b> and stop Menu. We gained independent releases but introduced a wait and a possible outage on every sale. Before you split, name the problem that pays for that cost. Sometimes a shared price table in one program is enough.</p>
    <Question prompt="A new cook wants a separate service for boiling, peeling and slicing each egg. What would you try first?" choices={[
      ['Three services','Every handoff would need a message and a plan for failure. The same cook changes all three steps together.'],
      ['Three functions in one kitchen','They have one owner and change together. Separate functions let you test each step without three network calls.',true],
      ['One service per customer','Each customer needs their own order data. They can share the same program.'],
    ]}/>
  </>
}
