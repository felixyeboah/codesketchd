import {useState} from 'react'
import {ArrowRight,Check,ArrowLeftRight,Square} from 'lucide-react'
import {Back,useProgress} from '../progress'
import {Sparks,celebrate} from '../Sparks'
import {Cup,ProjectSteps,savedStages,stages} from './ProjectPath'
import {Command,DownloadProject,Explorer} from './Workbench'
import Counter from './Counter'
import './projects.css'

const lessons=[
  {
    title:'Your first café receipt',
    intro:'Two friends order tea. Make a tiny program that prints their bill, then put the project under version control so you can safely change it.',
    task:'Print a receipt for three teas, then save your first commit.',
    result:'3 teas for 750 cents',
  },{
    title:'Where do orders go?',
    intro:'A customer lost their receipt. Give each order a number and make it possible to look up the total. Then prove the café never invents a missing order.',
    task:'Add a test that saves two orders and reads the first one back.',
    result:'The first order still costs 500 cents. The second has its own ID.',
  },{
    title:'Two microservices, one café',
    intro:'The café now shares its menu with a second counter. Give prices their own service, then see what happens to an order when the menu goes offline.',
    task:'Stop Menu, place an order, then bring Menu back and retry.',
    result:'201 → 503 → 201. Only two orders were saved.',
  },
]

function Setup(){
  const {language}=useProgress()
  const go=language==='go'
  return <>
    <h2>Start with one folder</h2>
    <p>A Git repository keeps the history of a folder. A {go?'Go module':'Cargo package'} tells your build tool which code belongs together. We’ll keep both in the same folder so a teammate can get everything in one checkout.</p>
    <p>Install <a href="https://git-scm.com/downloads">Git</a> and {go?<a href="https://go.dev/doc/install">Go 1.22 or newer</a>:<a href="https://rustup.rs/">stable Rust with Cargo</a>}. Unzip the project, open a terminal inside <code>cafe-{language}</code> and look for <code>{go?'go.mod':'Cargo.toml'}</code>. Run these commands there.</p>
    <Command label="Check your tools and print a receipt">{go?'git --version\ngo version\ngo run ./cmd/cafe':'git --version\ncargo --version\ncargo run --bin cafe'}</Command>
    <p>{go?'The dot means the current directory. Go compiles the package inside cmd/cafe and runs its main function.':'Cargo downloads the dependencies on your first build. The --bin flag picks cafe from three programs and runs its main function.'} Look for <code>2 teas for 500 cents</code>. We use whole cents so we can multiply without rounding a fractional price.</p>
    <details><summary>How would I create this from scratch?</summary>
      <p>Try this in a separate empty parent folder. The download already includes the finished files.</p>
      <Command label="Create the skeleton in a Unix shell">{go?'mkdir cafe-go\ncd cafe-go\ngit init\ngo mod init example.com/cafe\nmkdir -p cmd/cafe cmd/menu cmd/orders internal/orders':'cargo new --lib --vcs git cafe-rust\ncd cafe-rust\nmkdir -p src/bin tests\ncargo add tiny_http@0.12\ncargo add ureq@3 --no-default-features'}</Command>
      <p>{go?'go mod init creates go.mod. Keep example.com/cafe for this exercise because the imports use that prefix. For a published module, use your own repository path and change the imports too.':'cargo new creates the manifest, Git repository and a starter library. Replace the generated library with the one below. Cargo writes its lockfile as it resolves dependencies.'} Copy the source files below to their matching paths. Start with the café command, then add the storage and service files as you progress.</p>
    </details>
  </>
}

function Storage(){
  const {language}=useProgress()
  const go=language==='go'
  return <>
    <h2>Give the counter a storage contract</h2>
    <p>Here “repository” means an object that saves and finds orders. Git tracks changes to your code. This <a href="https://martinfowler.com/eaaCatalog/repository.html">repository pattern</a> keeps the rules for calculating the bill separate from the details of storing a receipt.</p>
    <p>{go?<>The <code>Repository</code> interface lists two methods. Any type with those methods fits automatically. Passing <code>&amp;Memory{'{}'}</code> gives the counter a pointer to a store it can change.</>:<>The <code>Repository</code> trait names two operations. <code>impl Repository for Memory</code> supplies them. Passing <code>&amp;mut repo</code> lends the counter the store long enough to add a row.</>} The caller chooses the store. This is called dependency injection.</p>
    <p>Save two different orders in the sketch. Look up #1, then click the first unsaved number. IDs start at one, but the {go?'slice':'vector'} starts at zero. Subtracting one turns receipt #1 into index 0. A missing row gives {go?<code>found = false</code>:<code>None</code>} so we can tell it apart from a free drink.</p>
    <h2>Prove it without a server</h2>
    <p>Open the downloaded folder in your terminal. The receipt program from stage one still runs by itself. These tests call the new order logic directly.</p>
    <Command label="Run the tests">{go?'go test ./...':'cargo test'}</Command>
    <p>Find the two passing tests. One saves a bill and checks the total. The other asks an empty store for receipt #1. Try changing the expected total to 501 and run the tests again. The failure should point to the receipt test. Restore 500 before moving on.</p>
  </>
}

function Services(){
  const {language}=useProgress()
  const go=language==='go'
  const run=go?'go run ./cmd/':'cargo run --bin '
  return <>
    <h2>Draw the boundary</h2>
    <p>Menu owns prices. Orders owns receipts. They live in one Git repository, a <b>monorepo</b>, but run as separate processes with separate memory. Each listens at its own port, like two counters at the same street address.</p>
    <p>In a small café, a function call is simpler. A separate Menu becomes useful when several clients need one pricing rule or when its team needs to release it independently. The cost is a network call that can fail even while Orders is healthy.</p>
    <details><summary>Should each service have its own repository?</summary>
      <p>For this café, one change can update both services and their tests in the same review. We keep separate entry points so either program can be built and restarted alone. The repository boundary controls how people work together. The process boundary controls which program can fail independently.</p>
      <p>{go?<>Both commands belong to one module. Build them separately from its root. The output folder is ignored by Git.</>:<>Both binaries belong to one Cargo package. Build them separately from its root. Cargo puts the executables in <code>target/release</code>, which Git ignores.</>}</p>
      <Command label="Build separate executables">{go?'mkdir -p bin\ngo build -o bin/menu ./cmd/menu\ngo build -o bin/orders ./cmd/orders':'cargo build --locked --release --bin menu\ncargo build --locked --release --bin orders'}</Command>
      <p>If two teams need different release schedules and dependencies, they can keep one Git repository and use {go?<a href="https://go.dev/doc/tutorial/workspaces">a Go workspace with separate modules</a>:<a href="https://doc.rust-lang.org/cargo/reference/workspaces.html">a Cargo workspace with separate packages</a>}. Separate Git repositories can help when access and ownership differ, but a change to the shared route would then need coordinated reviews and compatible releases.</p>
    </details>
    <h2>Run both services locally</h2>
    <p>Open three terminal tabs in the unzipped folder. Use one language at a time because both projects use the same ports. Leave the first two commands running. A quiet terminal after the build is normal.</p>
    <Command label="Terminal 1 · Menu">{run+'menu'}</Command>
    <Command label="Terminal 2 · Orders">{run+'orders'}</Command>
    <Command label="Terminal 3 · Read the price, then place an order">{'curl -i http://127.0.0.1:8081/tea\ncurl -i -X POST http://127.0.0.1:8080/orders'}</Command>
    <p><code>GET /tea</code> reads a price of 250 cents. <code>POST /orders</code> asks for a new two-tea order. Orders makes its own GET, waits up to two seconds for Menu, then saves the receipt. Look for <code>201 Created</code> and <code>Order 1: 500 cents</code>.</p>
    <p>Press <kbd>Ctrl+C</kbd> in terminal 1. Repeat the POST in terminal 3. A <code>503</code> means Orders couldn’t get the price. Restart Menu and repeat the POST once more. Receipt #2 proves the failed attempt didn’t use an ID. Stop both services with <kbd>Ctrl+C</kbd> when finished.</p>
    <details><summary>Why is retrying a real order trickier?</summary>
      <p>In our outage, the failure happens before the save. If Orders saves successfully and its reply gets lost, a second POST could create a duplicate. A real client can send a unique key for one purchase. The service stores that key with the receipt and returns the original result on a retry.</p>
      <p>This demo listens only on your machine and forgets its data on restart. A public service also needs durable storage, request validation, access control and monitoring. Give each service control over its own data so changes to Menu’s storage don’t break Orders.</p>
    </details>
  </>
}

function Files({level}:{level:number}){
  const {language}=useProgress()
  const go=language==='go'
  return <>
    <h2>{['Read the project tree','Follow the save','Inside the two servers'][level]}</h2>
    <p>{level===0?(go?<>Each folder in <code>cmd/</code> builds a different executable. Code in <code>internal/</code> can be imported only from within its parent tree. These are common choices for a <a href="https://go.dev/doc/modules/layout">Go server layout</a>.</>:<>Cargo finds executable files under <code>src/bin/</code>. The library in <code>src/lib.rs</code> holds reusable logic. The <a href="https://doc.rust-lang.org/cargo/guide/project-layout.html">Cargo layout</a> also gives tests their own directory.</>):level===1?<>Open the order definition, the memory implementation and the tests in turn. Which file would you change to store data on disk? Keep the contract and the calculation, then supply a new implementation. For real disk writes, extend the contract to report storage failures.</>:<>Start with Orders, then open Menu. The only promise they share is an HTTP route and a price in cents. If the teams move to different Git repositories, keep testing that promise in both builds.</>}</p>
    <Explorer level={level}/>
    {level===0 && <>
      <h2>Save a checkpoint</h2>
      <p>Edit <code>{go?'cmd/cafe/main.go':'src/bin/cafe.rs'}</code> to serve three cups. Rerun the receipt command, then track your project. Review the staged files before committing. Keep source, tests, the README and {go?'go.mod':'Cargo.toml and Cargo.lock'}. Leave build outputs and secrets out.</p>
      <Command label="Prepare the first commit">{'git init\ngit add .gitignore README.md '+(go?'go.mod cmd internal':'Cargo.toml Cargo.lock src tests')+'\ngit status'}</Command>
      <Command label="Save the reviewed files">{'git commit -m "Serve three teas"'}</Command>
      <p>A commit saves a local snapshot. Later, start a change on a branch with <code>git switch -c add-coffee</code>. Run the tests before merging it back.</p>
    </>}
    {level===1 && <details><summary>Hint for your second order test</summary>
      <p>Copy the receipt test under a new test name. After saving the first ID, place a second order for one cup at 300 cents in the same store. Check that the IDs differ, then look up both. A bug that overwrites the first receipt would now be caught.</p>
    </details>}
    {level===2 && <p>For an extra challenge, change Menu’s price to 300 and restart only Menu. With Orders still running, the next receipt should show 600 cents. The running order service needs no rebuild because the HTTP contract stayed the same.</p>}
  </>
}

export default function Projects({stage}:{stage?:string}){
  const {language,href,name}=useProgress()
  const key='gosketch-'+language+'-cafe'
  const [done,setDone]=useState(()=>savedStages(language))
  const level=Math.max(0,stages.findIndex(s=>s.id===stage))
  const {id}=stages[level]
  const {title,intro,task,result}=lessons[level]
  const completed=done.includes(id)
  const next=stages[level+1]
  function toggle(){
    const updated=completed?done.filter(item=>item!==id):[...done,id]
    setDone(updated)
    try{localStorage.setItem(key,JSON.stringify(updated))}catch{/* Session only */}
  }
  return <div className="wrap narrow subpage workshop">
    <div className="cafe-top"><Back/><a className="back" href={(language==='go'?'#rust/':'#')+'projects/'+id}><ArrowLeftRight size={16}/>Try in {language==='go'?'Rust':'Go'}</a></div>
    <div className="cafe-title"><Cup/><div><span className="chapter-num">{name} project · Sketch Café</span><h1>{title}</h1></div></div>
    <ProjectSteps current={id} done={done}/>
    <div className="cafe-lesson" key={id}>
      <p className="project-intro">{intro}</p>
      <Counter level={level}/>
      <div className="project-download"><DownloadProject/><span>One ZIP for all three stages. {level===0?'Run it on your computer.':'Already started? Reuse your folder.'}</span></div>
      {level===0?<Setup/>:level===1?<Storage/>:<Services/>}
      <Files level={level}/>
      <div className="cafe-mission">
        <span className="chapter-num">Your challenge</span><h3>{task}</h3>
        <p>Expected result <strong>{result}</strong></p>
        <button className="button" aria-pressed={completed} onClick={e=>{if(!completed)celebrate(e);toggle()}}><Sparks>{completed?<Check size={18}/>:<Square size={18}/>}</Sparks>{completed?'Stage completed':'Mark stage complete'}</button>
      </div>
      <div className="cafe-end"><span>{done.length} of 3 stages complete</span>
        <a className="button primary" href={href(next?'projects/'+next.id:'path')}>{next?next.title:'Learning path'}<ArrowRight size={17}/></a></div>
    </div>
  </div>
}
