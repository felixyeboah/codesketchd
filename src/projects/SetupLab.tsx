import {useState} from 'react'
import {ArrowLeft,ArrowRight,Check,FileText,FolderOpen,GitCommitHorizontal,RotateCcw} from 'lucide-react'
import {useProgress} from '../progress'
import {Command} from './Workbench'
import {pythonSetup} from './python'
import type {Language} from '../course'
import type {ReactNode} from 'react'
import './setupLab.css'

type FolderStep = {
  title:string,command:string,files:string[],why:ReactNode,snag:ReactNode,
  write?:ReactNode,check?:string,built?:string[],
}

function setupSteps(language:Language):FolderStep[]{
  const go=language==='go'
  const root='cafe-'+language
  const shared=[
    {
      title:'Pick a home for the café',
      command:'mkdir '+root+'\ncd '+root+'\npwd',
      files:[],
      why:<>A terminal keeps track of one current folder. <code>mkdir</code> makes the directory. <code>cd</code> steps inside. Check the last part of the path printed by <code>pwd</code>. It should be <code>{root}</code>. Every short path we type from here starts in that folder.</>,
      snag:<>Forgot the second line? You’re still one level above the café. Run <code>cd {root}</code> before continuing, or Git could start tracking changes across several unrelated projects.</>,
    },
    {
      title:'Give the folder a memory',
      command:'git init\ngit status',
      files:['.git/'],
      why:<>Git creates a hidden <code>.git</code> folder to store history and remember which version you’re editing. You can take a snapshot even without an internet connection. Sharing it online is a separate step.</>,
      snag:<>If you see an old project’s branch and files, check <code>git rev-parse --show-toplevel</code>. That prints the root Git is using. Switch to a fresh folder outside the other project before starting this exercise.</>,
    },
  ]
  if(language==='python')return [...shared,...pythonSetup]
  return [
    ...shared,
    {
      title:go?'Name your Go module':'Name your Cargo package',
      command:go?'go mod init example.com/cafe':'cargo init --lib --name cafe --edition 2024 --vcs none',
      files:go?['go.mod']:['Cargo.toml','src/lib.rs'],
      why:go?<><code>go.mod</code> tells Go where the module begins and how to name its packages. When a file imports <code>example.com/cafe/internal/orders</code>, Go matches our module prefix and looks in <code>internal/orders</code> here on disk. You don’t need a website at that address.</>:<>The manifest <code>Cargo.toml</code> names the package <code>cafe</code> so other files can refer to the library as <code>cafe</code>. We choose the 2024 edition for the language rules and skip a second Git setup with <code>--vcs none</code>. <code>--lib</code> starts a library in <code>src/lib.rs</code> for shared order logic.</>,
      snag:go?<>The Go version in the generated file can differ from the download because it reflects your installed tools. Keep Go 1.22 or newer for the route syntax in the servers. If you rename the module, update the import prefix in Orders, too.</>:<>Omit the name and Cargo will infer <code>cafe-rust</code> from the folder. The default library name becomes <code>cafe_rust</code>, so the project’s <code>use cafe</code> imports break. Set the package name to <code>"cafe"</code> in the manifest.</>,
    },
    {
      title:'Keep what a teammate needs',
      command:"(set -C\nprintf '"+(go?'/bin/':'/target/')+"\\n' > .gitignore\nprintf '# Sketch Café\\n' > README.md)",
      files:['.gitignore','README.md'],
      why:<>These commands create two new files. <code>set -C</code> tells the shell to protect existing files from accidental replacement. The parentheses keep this setting local to these commands. <code>printf</code> writes text and <code>&gt;</code> sends it to the named file. We ask Git to ignore the {go?'bin folder where we’ll put built programs':'target folder Cargo fills with compiled code'}. Teammates can rebuild those files. Give them a README with instructions to do that.</>,
      snag:<>The leading slash anchors the ignore rule to the folder containing this <code>.gitignore</code>. {go?'A directory called bin in a subfolder would still be visible to Git.':'The src/bin folder contains hand-written code, so it belongs in Git.'} If the shell reports a file already exists, open it in an editor and keep your original work.</>,
    },
    {
      title:'Make an entry point',
      command:go?'mkdir -p cmd/cafe':'mkdir -p src/bin',
      files:[go?'cmd/cafe/main.go':'src/bin/cafe.rs'],
      why:go?<>One small app could put <code>main.go</code> at the root. We plan three commands, each with its own <code>main</code> function. Separate folders let Go build one command at a time. The name <code>cmd</code> is a convention. The package name <code>main</code> is what marks a program.</>:<>One app could use <code>src/main.rs</code>. With three programs we put each in its own file under <code>src/bin</code>. Cargo uses the file name to choose a program. <code>cafe.rs</code> becomes the executable named <code>cafe</code>.</>,
      write:<>The <code>-p</code> flag creates any missing parent folders. Now copy the receipt program from the download to the highlighted path. Save it before running.</>,
      check:go?'go run ./cmd/cafe':'cargo run --bin cafe',
      built:go?[]:['Cargo.lock','target/'],
      snag:go?<>Running <code>go run .</code> asks for a program at the root. Our root has no Go source files. Point at <code>./cmd/cafe</code> to get the receipt. Go runs a temporary executable, so no binary appears in the tree.</>:<>If Cargo can’t find a binary named cafe, check the path. The library in <code>src/lib.rs</code> supplies reusable code. The program that prints the receipt lives in <code>src/bin/cafe.rs</code>. Building also generates a lockfile and the target folder.</>,
    },
    {
      title:'Separate the recipe from the counter',
      command:go?'mkdir -p internal/orders':'mkdir -p tests',
      files:go?['internal/orders/orders.go','internal/orders/memory.go','internal/orders/orders_test.go']:['src/lib.rs','src/memory.rs','tests/orders.rs'],
      write:<>Copy the three highlighted source files from the download. {!go && <>Replace Cargo’s sample <code>src/lib.rs</code> with the café version. </>}Run the tests before adding a network.</>,
      check:go?'go test ./...':'cargo test --test orders',
      why:go?<>Put the calculation and storage in one package so both tests and Orders can use them. Go treats files ending in <code>_test.go</code> as test code and excludes them from ordinary builds. The dots in <code>./...</code> ask Go to check packages throughout this tree.</>:<>The library names the memory module with <code>pub mod memory</code>. Rust looks in <code>src/memory.rs</code> for the implementation. A test under <code>tests/</code> is a separate user of the library. It can check the public functions without reaching into private storage.</>,
      snag:go?<>If the order package says “no test files”, check that the name ends in <code>_test.go</code>. A file called <code>test_orders.go</code> looks similar to us but counts as regular source to Go.</>:<>An error about a missing module named memory means the library declared the module but Rust couldn’t find its code. Check that <code>memory.rs</code> sits beside <code>lib.rs</code>, outside the bin folder.</>,
    },
    {
      title:'Give each server a front door',
      command:go?'mkdir -p cmd/menu cmd/orders':'cargo add tiny_http@0.12\ncargo add ureq@3 --no-default-features',
      files:go?['cmd/menu/main.go','cmd/orders/main.go']:['src/bin/menu.rs','src/bin/orders.rs'],
      write:<>Copy the two highlighted programs into place. Build them now and leave starting them for the microservices stage.</>,
      check:go?'go build ./cmd/...':'cargo build --locked --bins',
      why:go?<>The Menu and Orders programs each start their own web server using Go’s built-in <code>net/http</code> package. Building all the commands together checks whether they compile. Because this build targets multiple packages, it leaves no executable files in your folder.</>:<>Only now do we need outside libraries. <code>tiny_http</code> receives requests. <code>ureq</code> sends one to Menu. Plain HTTP on this machine is enough, so we can skip its default extras. Cargo updates the manifest and lockfile. <code>--locked</code> checks the build can use the recorded versions without changing them.</>,
      snag:go?<>Two main functions in one package conflict. If Go reports a redeclaration, check that each server has its own folder under <code>cmd</code>. Their file names can match because their package paths differ.</>:<>Two files with the same name can’t share a folder. Keep separate names for menu and orders. Use <code>cargo run --bin menu</code> to start just Menu once you’re ready.</>,
    },
  ]
}

function FolderLab(){
  const {language}=useProgress()
  const steps=setupSteps(language)
  const [index,setIndex]=useState(0)
  const step=steps[index]
  const paths=[...new Set(steps.slice(0,index+1).flatMap(s=>[...s.files,...(s.built??[])]))]
  return <div className="setup-lab">
    <div className="setup-steps" role="group" aria-label="Project setup steps">
      {steps.map((s,i)=><button key={s.title} aria-current={i===index?'step':undefined} onClick={()=>setIndex(i)} aria-label={'Step '+(i+1)+' · '+s.title} title={s.title}>{i+1}</button>)}
    </div>
    <div className="setup-heading" aria-live="polite"><span className="chapter-num">Step {index+1} of {steps.length}</span><h3>{step.title}</h3></div>
    <div className="setup-grid">
      <div className="setup-tree dotted">
        <b><FolderOpen size={18}/>cafe-{language}/</b>
        {!paths.length && <em>Empty for now</em>}
        {paths.map(path=><span key={path} data-lit={step.files.includes(path)||step.built?.includes(path)}>{path.endsWith('/')?<FolderOpen size={14}/>:<FileText size={14}/>}{path}</span>)}
      </div>
      <div key={index}>
        <Command label="Terminal">{step.command}</Command>
        {step.write && <p>{step.write}</p>}
        {step.check && <Command label="Check your work">{step.check}</Command>}
        <p>{step.why}</p>
        <details><summary>What could trip me up?</summary><p>{step.snag}</p></details>
      </div>
    </div>
    <div className="setup-tools">
      <button disabled={!index} onClick={()=>setIndex(index-1)}><ArrowLeft size={16}/> Back</button>
      <button className="primary" onClick={()=>setIndex((index+1)%steps.length)}>{index===steps.length-1?<>Start again <RotateCcw size={16}/></>:<>Next step <ArrowRight size={16}/></>}</button>
    </div>
  </div>
}

function StageLab(){
  const {language}=useProgress()
  const path=language==='python'?'cafe/__main__.py':language==='go'?'cmd/cafe/main.go':'src/bin/cafe.rs'
  const [cups,edit]=useState(2)
  const [staged,stage]=useState<number>()
  const [saved,commit]=useState<number>()
  const pending=cups!==staged
  const ready=staged!==saved
  const status=staged===undefined?'??':(ready?(saved===undefined?'A':'M'):' ')+(pending?'M':' ')
  const message=staged===undefined?'Untracked. Git sees the new file. Add it to choose the version to save.'
    :pending && ready?'Two versions! A commit now will save '+staged+' cups. Add again to include the edit to '+cups+'.'
    :pending?'The saved receipt still says '+saved+' cups. Add the new version to prepare the next snapshot.'
    :ready?'Ready to commit. The left letter means '+(saved===undefined?'a new file':'a change')+' is staged.'
    :'Clean. All three copies agree. This commit lives on your computer.'
  return <div className="setup-lab">
    <div className="setup-receipts">
      {['Working file','Staging area','Last commit'].map((title,i)=>{
        const count=[cups,staged,saved][i]
        return <div key={title}><b>{title}</b><strong>{count?count+' cups':'Empty'}</strong><small>{count?count*250+' cents':'No snapshot'}</small></div>
      })}
    </div>
    <div className="setup-tools">
      <button onClick={()=>edit(cups===2?3:2)}>Edit to {cups===2?3:2} cups</button>
      <button disabled={!pending} onClick={()=>stage(cups)}>git add</button>
      <button disabled={!ready} onClick={()=>commit(staged)}><GitCommitHorizontal size={18}/>git commit</button>
      <button aria-label="Reset Git exercise" onClick={()=>{edit(2);stage(undefined);commit(undefined)}}><RotateCcw size={16}/></button>
    </div>
    <div className="setup-status" aria-live="polite">
      <code>$ git status --short -uall{'\n'}{pending||ready?status+' '+path:'(no output)'}</code>
      <p>{message}</p>
      {saved===3 && !pending && !ready && <strong><Check size={16}/> Three teas saved in Git!</strong>}
    </div>
  </div>
}

export default function SetupLab(){
  return <>
    <h2>Build the folder, one decision at a time</h2>
    <p>Imagine opening a second café. What would you need to bring from the first one? Walk through this simulation to see where the files come from. Highlighted paths show what we add or replace.</p>
    <p>To follow along on your computer, use a fresh parent folder and a Unix shell. Keep the unzipped project nearby for the source files. The steps use the same layout, even if your tools generate slightly different versions.</p>
    <FolderLab/>
    <h2>Which receipt does Git save?</h2>
    <p>Imagine handing a copy of the recipe to a teammate. Changing your original won’t change their copy. In Git, <code>git add</code> takes a copy for the next snapshot. A commit saves what you staged.</p>
    <p>Try it with the receipt file alone. Stage two cups, edit to three, then commit. What got saved? Now get three cups into the last commit.</p>
    <StageLab/>
    <p>Read the two columns from <code>git status --short -uall</code>. The flag <code>-uall</code> shows untracked files inside new folders. The left compares the staging area with your last commit. The right compares the working file with the staging area. <code>AM</code> means you staged a new file and then edited it again. <code>??</code> marks an untracked file.</p>
  </>
}
