import {ArrowLeft,ArrowRight,Check,ArrowLeftRight,Square} from 'lucide-react'
import {hrefFor} from '../course'
import {Back,useProgress} from '../progress'
import {useBrowserValue} from '../browserState'
import {Sparks,celebrate} from '../Sparks'
import {Cup,ProjectSteps,savedStages,stages,stageTitle} from './ProjectPath'
import {getProject,getStage} from './catalog'
import {Command,DownloadProject,Explorer} from './Workbench'
import Counter from './Counter'
import './projects.css'
import SetupLab from './SetupLab'
import StorageLab from './StorageLab'
import EggShop from './EggShop'
import ApiLab from './ApiLab'
import Failures from './Failures'
import ServerSetup from './ServerSetup'
import {WebProjectStage} from './htmlCss'
import {NodeProjectStage} from './jsTs'
import {CSharpProjectStage} from './csharp'
import {CppProjectStage} from './cpp'
import {ZigProjectStage} from './zig'
import {Labels} from '../Labels'
import {track} from '../analytics'

function Setup(){
  const {language}=useProgress()
  const python=language==='python'
  const go=language==='go'
  return <>
    <h2>Start with one folder</h2>
    <p>A Git repository keeps the history of a folder. {python?'A Python package groups code you can run and import by name.':<>A {go?'Go module':'Cargo package'} tells your build tool which code belongs together.</>} We’ll keep both in the same folder so a teammate can get everything in one checkout.</p>
    <p>Install <a href="https://git-scm.com/downloads">Git</a> and {python?<a href="https://www.python.org/downloads/">Python 3.9 or newer</a>:go?<a href="https://go.dev/doc/install">Go 1.22 or newer</a>:<a href="https://rustup.rs/">stable Rust with Cargo</a>}. Unzip the project, open a terminal inside <code>cafe-{language}</code> and look for <code>{python?'cafe/__main__.py':go?'go.mod':'Cargo.toml'}</code>. Run these commands there.</p>
    <Command label="Check your tools and print a receipt">{python?'git --version\npython3 --version\npython3 -m cafe':go?'git --version\ngo version\ngo run ./cmd/cafe':'git --version\ncargo --version\ncargo run --bin cafe'}</Command>
    <p>{python?<>Python starts with <code>cafe/__main__.py</code>. All the tools we use come with Python. On Windows, replace <code>python3</code> with <code>py -3</code>.</>:go?'The dot means the current directory. Go compiles the package inside cmd/cafe and runs its main function.':'Cargo downloads the dependencies on your first build. The --bin flag picks cafe from three programs and runs its main function.'} Look for <code>2 teas for 500 cents</code>. We use whole cents so we can multiply without rounding a fractional price.</p>
    {python&&<details><summary>Do I need a virtual environment?</summary>
      <p>The café runs with a standard Python installation. When you start adding outside packages, a <a href="https://docs.python.org/3/library/venv.html">virtual environment</a> gives this project its own place to install them. Two projects can then use different versions of the same library.</p>
      <Command label="Optional · macOS or Linux">{'python3 -m venv .venv\nsource .venv/bin/activate\npython -m cafe\ndeactivate'}</Command>
      <p>Activation tells this terminal to look in the new environment first. Deactivation puts your normal commands back. Leave the environment directory out of Git.</p>
    </details>}
    <SetupLab/>
  </>
}

function Storage(){
  const {language}=useProgress()
  const python=language==='python'
  const go=language==='go'
  return <>
    <h2>Give the counter a storage contract</h2>
    <p>Here “repository” means an object that saves and finds orders. Git tracks changes to your code. This <a href="https://martinfowler.com/eaaCatalog/repository.html">repository pattern</a> keeps the rules for calculating the bill separate from the details of storing a receipt.</p>
    <p>{python?<>Python checks for the methods when you use them. Our counter calls <code>repo.save(order)</code> and the test calls <code>repo.find(ticket)</code>. Any object that provides these operations with the promised behavior can stand in for <code>Memory()</code>. Python programmers call this duck typing.</>:go?<>The <code>Repository</code> interface lists two methods. Any type with those methods fits automatically. Passing <code>&amp;Memory{'{}'}</code> gives the counter a pointer to a store it can change.</>:<>The <code>Repository</code> trait names two operations. <code>impl Repository for Memory</code> supplies them. Passing <code>&amp;mut repo</code> lends the counter the store long enough to add a row.</>} The caller chooses the store. This is called dependency injection.</p>
    <p>Save two different orders in the sketch. Look up #1, then click the first unsaved number. IDs start at one, but the {python?'list':go?'slice':'vector'} starts at zero. Subtracting one turns receipt #1 into index 0. A missing row gives {go?<code>found = false</code>:<code>None</code>} so we can tell it apart from a free drink.</p>
    <h2>Prove it without a server</h2>
    <p>Open the downloaded folder in your terminal. The receipt program from stage one still runs by itself. These tests call the new order logic directly.</p>
    <Command label="Run the tests">{python?'python3 -m unittest discover -s tests -v':go?'go test ./...':'cargo test'}</Command>
    <p>Find the two passing tests. One saves a bill and checks the total. The other asks an empty store for receipt #1. Try changing the expected total to 501 and run the tests again. The failure should point to the receipt test. Restore 500 before moving on.</p>
  </>
}

function Services(){
  const {language}=useProgress()
  const python=language==='python'
  const go=language==='go'
  const run=python?'python3 -m cafe.':go?'go run ./cmd/':'cargo run --bin '
  return <>
    <ServerSetup/>
    <h2>Organize the two programs</h2>
    <p>Menu owns prices. Orders owns receipts. They live in one Git repository, a <b>monorepo</b>, but run as separate processes with separate memory. Each listens at its own port, like two counters at the same street address.</p>
    <p>In a small café, a function call is simpler. A separate Menu becomes useful when several clients need one pricing rule or when its team needs to release it independently. The cost is a network call that can fail even while Orders is healthy.</p>
    <details><summary>Should each service have its own repository?</summary>
      <p>For this café, one change can update both services and their tests in the same review. We keep separate entry points so either program can be built and restarted alone. The repository boundary controls how people work together. The process boundary controls which program can fail independently.</p>
      <p>{python?<>Both programs live in one package. Import each service without starting it to check the file paths and imports. Each command should end quietly. We will use <code>-m</code> to start each one.</>:go?<>Both commands belong to one module. Build them separately from its root. The output folder is ignored by Git.</>:<>Both binaries belong to one Cargo package. Build them separately from its root. Cargo puts the executables in <code>target/release</code>, which Git ignores.</>}</p>
      <Command label={python?'Check the two service imports':'Build separate executables'}>{python?'python3 -c "import cafe.menu"\npython3 -c "import cafe.orders"':go?'mkdir -p bin\ngo build -o bin/menu ./cmd/menu\ngo build -o bin/orders ./cmd/orders':'cargo build --locked --release --bin menu\ncargo build --locked --release --bin orders'}</Command>
      <p>If two teams need different release schedules and dependencies, they can keep one Git repository and use {python?'separate Python packages and virtual environments':go?<a href="https://go.dev/doc/tutorial/workspaces">a Go workspace with separate modules</a>:<a href="https://doc.rust-lang.org/cargo/reference/workspaces.html">a Cargo workspace with separate packages</a>}. Separate Git repositories can help when access and ownership differ, but a change to the shared route would then need coordinated reviews and compatible releases.</p>
    </details>
    <h2>Rehearse the handoff</h2>
    <p>Place an order below and watch the direction of the arrows. Which program answers you? Which one only answers Orders?</p>
    <Counter level={2}/>
    <h2>Run both services locally</h2>
    <p>Open three terminal tabs in the unzipped folder. Use one language at a time because all versions use the same ports. Leave the first two commands running. A quiet terminal at startup is normal.</p>
    <Command label="Terminal 1 · Menu">{run+'menu'}</Command>
    <Command label="Terminal 2 · Orders">{run+'orders'}</Command>
    <Command label="Terminal 3 · Read the price, then place an order">{'curl -i http://127.0.0.1:8081/tea\ncurl -i -X POST http://127.0.0.1:8080/orders'}</Command>
    <p><code>GET /tea</code> reads a price of 250 cents. <code>POST /orders</code> asks for a new two-tea order. Orders makes its own GET {python?'with a two-second timeout for blocking network operations':'with a two-second timeout'}, then saves the receipt. Look for <code>201 Created</code> and <code>Order 1: 500 cents</code>.</p>
    <p>Press <kbd>Ctrl+C</kbd> in terminal 1. Repeat the POST in terminal 3. A <code>503</code> means Orders couldn’t get the price. Restart Menu and repeat the POST once more. Receipt #2 proves the failed attempt didn’t use an ID. Keep both programs running for the next experiment.</p>
    <details><summary>What if I can’t connect?</summary>
      <p>Test Menu alone with the GET above. If you see a connection error, look for an error in terminal 1. A port already in use can mean that another copy of the café is still running. Stop that copy in its own terminal before starting another. If Menu works but the POST returns 503, check the price and the URL in Orders.</p>
      <p>Use <code>curl -i</code> to see the response status and headers. An HTTP error means a server replied. A connection error means you never got that far.</p>
    </details>
  </>
}

function Files({level}:{level:number}){
  const {language}=useProgress()
  const python=language==='python'
  const go=language==='go'
  return <>
    <h2>{['Read the project tree','Follow the save','Inside the two servers'][level]}</h2>
    <p>{level===0?(python?<>Keep the programs together inside the <a href="https://docs.python.org/3/tutorial/modules.html#packages">cafe package</a>. Each <code>.py</code> file is a module. Keep the tests beside the package so they exercise the same imports as a customer of your code.</>:go?<>Each folder in <code>cmd/</code> builds a different executable. Code in <code>internal/</code> can be imported only from within its parent tree. These are common choices for a <a href="https://go.dev/doc/modules/layout">Go server layout</a>.</>:<>Cargo finds executable files under <code>src/bin/</code>. The library in <code>src/lib.rs</code> holds reusable logic. The <a href="https://doc.rust-lang.org/cargo/guide/project-layout.html">Cargo layout</a> also gives tests their own directory.</>):level===1?<>Open the order definition, the memory implementation and the tests in turn. Which file would you change to store data on disk? Keep the contract and the calculation, then supply a new implementation. For real disk writes, extend the contract to report storage failures.</>:<>Start with Orders, then open Menu. The only promise they share is an HTTP route and a price in cents. If the teams move to different Git repositories, keep testing that promise in both builds.</>}</p>
    <Explorer level={level}/>
    {level===0 && <>
      <h2>Save a checkpoint</h2>
      <p>Edit <code>{python?'cafe/__main__.py':go?'cmd/cafe/main.go':'src/bin/cafe.rs'}</code> to serve three cups. Rerun the receipt command, then track your project. Review the staged files before committing. Keep source, tests, the README and {python?'the .gitignore rules':go?'go.mod':'Cargo.toml and Cargo.lock'}. Leave build outputs and secrets out.</p>
      <Command label="Prepare the first commit">{'git init\ngit add .gitignore README.md '+(python?'cafe tests':go?'go.mod cmd internal':'Cargo.toml Cargo.lock src tests')+'\ngit status'}</Command>
      <Command label="Save the reviewed files">{'git commit -m "Serve three teas"'}</Command>
      <p>A commit saves a local snapshot. Later, start a change on a branch with <code>git switch -c add-coffee</code>. Run the tests before merging it back.</p>
    </>}
    {level===1 && <details><summary>Hint for your second order test</summary>
      <p>Copy the receipt test under a new test name. After saving the first ID, place a second order for one cup at 300 cents in the same store. Check that the IDs differ, then look up both. A bug that overwrites the first receipt would now be caught.</p>
    </details>}
    {level===2 && <p>For an extra challenge, change Menu’s price to 300 and restart only Menu. With Orders still running, the next receipt should show 600 cents. The order service can stay running because the HTTP contract stayed the same. Stop both servers with <kbd>Ctrl+C</kbd> when you finish. Restore 250 for the other exercises.</p>}
  </>
}

function PythonReportStage(){
  return <>
    <h2>Automate daily sales reports with the standard library</h2>
    <p>Python shines at turning raw files into clean answers in a few readable lines—no heavyweight servers or frameworks required. In this stage, you pair <code>csv</code>, <code>json</code>, <code>collections.Counter</code>, and <code>pathlib</code> to turn a café order log into a daily revenue report.</p>
    <Command label="Sample orders.csv">{'drink,cups,unit_cents\ntea,2,250\nlatte,1,450\ntea,3,250\nespresso,2,300'}</Command>
    <Command label="Create cafe/report.py">{`import csv, json
from collections import Counter
from pathlib import Path

def summarize(path: Path) -> dict:
    cups_by_drink: Counter[str] = Counter()
    revenue = 0
    orders = 0
    with path.open(newline="", encoding="utf-8") as f:
        for row in csv.DictReader(f):
            cups = int(row["cups"])
            cups_by_drink[row["drink"]] += cups
            revenue += cups * int(row["unit_cents"])
            orders += 1
    top_drink, top_cups = cups_by_drink.most_common(1)[0]
    return {
        "orders": orders,
        "revenue_cents": revenue,
        "average_cents": revenue // max(1, orders),
        "top_drink": {"name": top_drink, "cups": top_cups},
    }

if __name__ == "__main__":
    report = summarize(Path("orders.csv"))
    Path("summary.json").write_text(json.dumps(report, indent=2) + "\\n")
    print(json.dumps(report, indent=2))`}</Command>
    <Command label="Run the automation pipeline">{'python3 -m cafe.report'}</Command>
    <p>Everything uses whole cents so totals never drift from floating-point rounding. If you ever <em>do</em> want to split a café into networked microservices with strict concurrency and timeouts, jump over to the <a href="/go/projects/advanced">Go microservices track</a>—that’s where Go shines brightest.</p>
  </>
}

function RustSystemsStage(){
  return <>
    <h2>Fearless concurrency &amp; release binaries</h2>
    <p>Instead of splitting a tiny café into extra network hops, Rust excels at squeezing maximum speed and zero data races out of a <strong>single native binary</strong>. The compiler verifies at build time that shared state is locked safely and that every <code>Result</code> error is handled.</p>
    <Command label="Example: concurrent batch processor with std::thread::scope">{`use std::sync::Mutex;
use std::thread;

fn main() {
    let receipts = Mutex::new(Vec::new());
    let batches = [vec![2, 1, 3], vec![1, 2, 1], vec![4, 1]];

    thread::scope(|s| {
        for (worker, cups_list) in batches.iter().enumerate() {
            s.spawn(|| {
                for &cups in cups_list {
                    let total = cups * 250;
                    receipts.lock().unwrap().push((worker, cups, total));
                }
            });
        }
    });

    let all = receipts.into_inner().unwrap();
    let grand_total: u32 = all.iter().map(|r| r.2).sum();
    println!("Processed {} orders ({} cents total)", all.len(), grand_total);
}`}</Command>
    <p>Because <code>thread::scope</code> guarantees every spawned thread finishes before the scope ends, Rust lets threads borrow <code>receipts</code> safely without even reaching for <code>Arc</code>. Compile with <code>--release</code> to turn on LLVM optimizations:</p>
    <Command label="Run tests & build optimized release binary">{'cargo test --locked\ncargo build --locked --release\nls -lh target/release/cafe'}</Command>
    <p>Want to compare against the two-service network architecture? The <a href="/go/projects/advanced">Go microservices track</a> walks through splitting Menu and Orders across processes with live failure drills.</p>
  </>
}

const labels={go:'Go',rust:'Rust',python:'Python','html-css':'HTML & CSS',javascript:'JavaScript',typescript:'TypeScript',csharp:'C#',cpp:'C++',zig:'Zig'}
const parts=[
  {id:'',label:'Why split?'},
  {id:'/api',label:'API lab'},
  {id:'/build',label:'Build & run'},
  {id:'/failures',label:'Failures'},
]

export default function Projects({stage,section}:{stage?:string,section?:string}){
  const {language,href,name}=useProgress()
  const proj=getProject(language)
  const web=language==='html-css'
  const nodeLang=language==='javascript'||language==='typescript'
  const csharp=language==='csharp'
  const cpp=language==='cpp'
  const zig=language==='zig'
  const go=language==='go'
  const simple=!go
  const key='gosketch-'+language+'-cafe'
  const [done,setDone]=useBrowserValue(()=>savedStages(language),[] as string[])
  const level=Math.max(0,stages.findIndex(s=>s.id===stage))
  const {id}=stages[level]
  const part=go && level===2?Math.max(0,parts.findIndex(p=>p.id==='/'+section)):0
  const url=id==='beginner'?'projects':'projects/'+id
  const spec=getStage(language,id)
  const {lessonTitle:title,intro,task,result}=spec
  const completed=done.includes(id)
  const next=stages[level+1]
  function toggle(){
    if(!completed) track('cafe_stage_completed',{stage:id})
    const updated=completed?done.filter(item=>item!==id):[...done,id]
    setDone(updated)
    try{localStorage.setItem(key,JSON.stringify(updated))}catch{/* Session only */}
  }
  return <div className="wrap narrow subpage workshop">
    <div className="cafe-top">
      <Back/>
      <div className="cafe-switch"><ArrowLeftRight size={16}/>Try in
        {(['html-css','javascript','python','typescript','csharp','go','rust','cpp','zig'] as const).filter(l=>l!==language).map(l=>
          <a key={l} href={hrefFor(l,url)} aria-label={'Try in '+labels[l]}>{labels[l]}</a>)}
      </div>
    </div>
    <div className="cafe-title"><Cup/><div><span className="chapter-num">{name} · {proj.domain}</span><h1>{title}</h1></div></div>
    <ProjectSteps current={id} done={done}/>
    <div className="cafe-lesson" key={id+part}>
      {!simple && level===2 && <div className="service-parts" role="navigation" aria-label="Microservices lessons">
        {parts.map((p,i)=><a key={p.id} aria-current={i===part?'step':undefined} href={href(url+p.id)}><b>{i+1}</b>{p.label}</a>)}
      </div>}
      {(simple || level!==2) && <>
      {intro && <p className="project-intro">{intro}</p>}
      {!simple && <Counter level={level}/>}</>}
      {(simple || level!==2 || part===2) && <div className="project-download"><DownloadProject/><span>One ZIP for all three stages. {level===0?'Run it on your computer.':'Already started? Reuse your folder.'}</span></div>}
      {web ? <><WebProjectStage level={level}/><h2>Inspect the site files</h2><Explorer level={level}/></> :
        nodeLang ? <><NodeProjectStage level={level} ts={language==='typescript'}/><h2>Inspect the project files</h2><Explorer level={level}/></> :
        csharp ? <><CSharpProjectStage level={level}/><h2>Inspect the project files</h2><Explorer level={level}/></> :
        cpp ? <><CppProjectStage level={level}/><h2>Inspect the project files</h2><Explorer level={level}/></> :
        zig ? <><ZigProjectStage level={level}/><h2>Inspect the project files</h2><Explorer level={level}/></> :
        level===0?<Setup/>:level===1?<><Storage/><StorageLab/></>:
        language==='python'?<><PythonReportStage/><h2>Inspect the project files</h2><Explorer level={1}/></>:
        language==='rust'?<><RustSystemsStage/><h2>Inspect the project files</h2><Explorer level={1}/></>:
        part===0?<EggShop/>:part===1?<ApiLab/>:part===2?<Services/>:<Failures/>}
      {go && (level!==2||part===2)&&<Files level={level}/>}
      {(language==='python'||language==='rust') && level<2 && <Files level={level}/>}
      {!simple && level===2 && <div className="part-next">
        {part>0&&<a href={href(url+parts[part-1].id)}><ArrowLeft size={17}/>{parts[part-1].label}</a>}
        {part<3&&<a className="button primary" href={href(url+parts[part+1].id)}>{parts[part+1].label}<ArrowRight size={17}/></a>}
      </div>}
      {(simple || level!==2 || part===3)&&<>
      <div className="cafe-mission">
        <span className="chapter-num">Your challenge</span><h3>{task}</h3>
        <p>Expected result <strong>{result}</strong></p>
        <button data-sound={completed?'back':'finish'} className="button" aria-pressed={completed} onClick={e=>{if(!completed)celebrate(e);toggle()}}><Sparks>{completed?<Check size={18}/>:<Square size={18}/>}</Sparks><Labels current={completed?'Stage completed':'Mark stage complete'} all={['Mark stage complete','Stage completed']}/></button>
      </div>
      <div className="cafe-end"><span>{done.length} of 3 stages complete</span>
        <a className="button primary" href={href(next?'projects/'+next.id:'path')}>{next?stageTitle(language,next):'Learning path'}<ArrowRight size={17}/></a></div></>}
    </div>
  </div>
}
