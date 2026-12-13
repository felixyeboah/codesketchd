import {useState} from 'react'
import {ArrowLeft,ArrowRight} from 'lucide-react'
import {useProgress} from '../progress'
import {projectFiles} from './files'
import {pythonServer} from './python'
import {Question} from './EggShop'

export default function ServerSetup(){
  const {language}=useProgress()
  const python=language==='python'
  const go=language==='go'
  const [index,move]=useState(0)
  const file=python?'cafe/menu.py':go?'cmd/menu/main.go':'src/bin/menu.rs'
  const source=projectFiles(language)[file].trimEnd().split('\n')
  const stages=python?pythonServer:[
    {name:'Tools',from:1,to:go?7:1,title:'Choose the smallest useful tools',
      why:go?'Go includes an HTTP server in net/http. fmt writes text to the response and log reports a startup failure. Keeping this program in package main makes it runnable on its own.':'Cargo.toml declares tiny_http. The use statement brings its method, reply and server types into scope. Orders also needs ureq to make outgoing requests. Menu only has to answer them.'},
    {name:'Start',from:go?9:3,to:go?9:3,title:'Start a separate program',
      why:go?'Go calls main when the executable starts. We set the routes up once, before opening the port. Registering a function tells the server what to call later. It does not run the function yet.':'Rust calls main once. Startup work belongs outside the loop so the same listener can serve many customers. The Orders program also creates its repository here. Creating it inside the loop would erase every previous sale.'},
    {name:'Route',from:go?10:5,to:go?10:7,title:'Decide which requests belong here',
      why:go?'The pattern pairs GET with /tea. Go picks the matching handler. The request r holds information from the caller. The writer w is where this handler builds the reply. We can ignore r because every cup costs the same.':'The loop receives one request at a time. The match checks a pair, the method and the path. A GET for /tea selects the price. Giving each endpoint a clear job makes it easy to test in isolation.'},
    {name:'Reply',from:go?11:7,to:go?12:10,title:'Send cents back as text',
      why:go?'Fprintln writes 250 and a newline to w. The first write sends a success status of 200 by default. Changing w to the terminal would show a price to the developer while leaving the customer without an answer.':'The two match arms build responses. One has the price and the other has status 404. respond sends the selected reply. This example discards a send error if the caller has left. A real team would record unexpected failures.'},
    {name:'Listen',from:go?13:4,to:go?13:4,title:'Open the port and keep listening',
      why:go?'ListenAndServe opens 127.0.0.1:8081 and waits for requests. nil selects the default set of routes we just filled. If a second copy tries to use the same port, startup fails and log.Fatal prints the error.':'Server::http opens port 8081 on this computer before the loop runs. expect ends the program with a message if the port is already taken. That is a startup error. A missing receipt is an ordinary request that deserves a response.'},
  ]
  const step=stages[index]
  return <>
    <h2>Build Menu from a blank file</h2>
    <p>Use the {python?'Python package':go?'module':'Cargo package'} from stage one. Open <code>{file}</code> in your editor. In a fresh project, copy the complete file from the explorer below. Our one job is to answer <code>GET /tea</code> with a price. Before adding Orders, walk through the five decisions in that tiny server.</p>
    <div className="lesson-lab menu-build">
      <div className="lab-options">{stages.map(({name},i)=><button key={name} aria-pressed={index===i} onClick={()=>move(i)}>{name}</button>)}</div>
      <pre aria-label={file}>{source.map((line,i)=><span key={i} className={i+1>=step.from&&i+1<=step.to?'lit':''}><small>{i+1}</small>{line}</span>)}</pre>
      <h3>{step.title}</h3>
      <p>{step.why}</p>
      <div className="trace-controls">
        <button className="lab-move" disabled={!index} onClick={()=>move(index-1)}><ArrowLeft size={16}/>Back</button>
        <button className="lab-move" onClick={()=>move((index+1)%stages.length)}>{index===4?'Start again':'Next decision'}<ArrowRight size={16}/></button>
      </div>
    </div>
    <p>{python?'Python defines the Menu class before it starts listening. The HTTP server constructs a handler for each connection.':go?'Go registers the route before starting the listener. Once listening, the HTTP server can run several handlers at the same time.':'Rust opens the listener first, then matches requests inside its loop. The decisions above describe the design. Read down the file to see the execution order.'} Menu has no receipt state, so we can test it with one GET and change it without touching storage.</p>
    <h2>Why Orders needs a different shape</h2>
    <p>Imagine two cashiers both reaching for receipt #1. If both count the same empty stack, both might promise the customer the same number. The code needs a rule about who gets a turn.</p>
    <p>{python?<>Our <code>HTTPServer</code> processes requests one at a time. Every handler sees the same <code>repo</code> on the Orders class. Only one handler writes at a time, but a slow price request also makes unrelated receipt lookups wait.</>:go?<>A <b>mutex</b> is like a single key to the receipt drawer. Between <code>Lock()</code> and <code>Unlock()</code>, one handler can update or read the store. Notice how Orders asks Menu <em>before</em> taking the key. A slow price check should never stop another customer from reading a receipt.</>:<>This Rust program takes one request at a time. Only one turn can change <code>repo</code>, so two customers cannot write the same slot at once. The tradeoff is waiting. While a slow Menu holds up a sale, an unrelated receipt lookup waits in line too.</>}</p>
    <Question prompt="A teammate creates a new empty store inside every POST handler. What does the second sale look like?" choices={[
      ['Receipt #2 as usual','The ID comes from the number of saved orders. A brand-new store always starts at zero.'],
      ['Another receipt #1','Keep one store alive across requests. Each handler needs access to the same receipt history.',true],
    ]}/>
  </>
}
