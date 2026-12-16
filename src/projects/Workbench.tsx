import {useState} from 'react'
import {Check,Copy,Download,FileCode2,FolderOpen,Terminal} from 'lucide-react'
import {useProgress} from '../progress'
import {track} from '../analytics'
import {pythonFiles} from './python'
import {htmlCssFiles} from './htmlCss'
import {jsFiles, tsFiles} from './jsTs'
import {csharpFiles} from './csharp'
import {cppFiles} from './cpp'
import {zigFiles} from './zig'
import {archive,projectFiles} from './files'

function CopyText({text,label}:{text:string,label:string}){
  const [status,show]=useState('')
  async function copy(){
    try{
      await navigator.clipboard.writeText(text)
      show('Copied')
    }catch{ show('Select text to copy') }
    setTimeout(()=>show(''),2200)
  }
  return <button aria-label={'Copy '+label} onClick={copy}><span className="copy-status" aria-live="polite">{status}</span>
    {status==='Copied'?<Check size={16}/>:<Copy size={16}/>}</button>
}

export function Command({label,children}:{label:string,children:string}){
  return <div className="project-code">
    <div><Terminal size={17}/>{label}<CopyText text={children} label={label}/></div>
    <pre tabIndex={0}>{children}</pre>
  </div>
}

export function DownloadProject(){
  const {language,name}=useProgress()
  function download(){
    track('project_downloaded')
    const data=archive(language)
    const url=URL.createObjectURL(new Blob([new Uint8Array(data)],{type:'application/zip'}))
    const link=document.createElement('a')
    link.download='cafe-'+language+'.zip'
    link.href=url
    link.click()
    setTimeout(()=>URL.revokeObjectURL(url),30000)
  }
  return <button className="button primary" onClick={download}><Download size={18}/>Download {name} project</button>
}

export function Explorer({level}:{level:number}){
  const {language}=useProgress()
  const go=language==='go'
  const files=projectFiles(language)
  const items=language==='html-css'?[...htmlCssFiles]:language==='javascript'?[...jsFiles]:language==='typescript'?[...tsFiles]:language==='csharp'?[...csharpFiles]:language==='cpp'?[...cppFiles]:language==='zig'?[...zigFiles]:language==='python'?[...pythonFiles]:go?[
    ['cmd/cafe/main.go','Start here. Go builds this main package as a command. Printf fills the two %d slots in order, first with the cup count and then with the total.'],
    ['go.mod','This module path gives local packages their import prefix. The go directive sets the minimum Go version. The café only uses the standard library.'],
    ['internal/orders/orders.go','The code that places an order defines the interface it needs. Place knows how to calculate the total. It delegates storage to the supplied repository and returns the new ID.'],
    ['internal/orders/memory.go','The pointer receiver lets Save update the caller’s slice. Append grows it, so its new length is a fresh ID as long as we never delete rows. Find checks bounds before subtracting one.'],
    ['internal/orders/orders_test.go','The test runner finds Test functions in files ending in _test.go. Each test starts with a fresh Memory, so test order cannot change the outcome.'],
    ['cmd/menu/main.go','The Go HTTP server routes GET /tea to this function. Writing to the response sends the price in cents as text. Only Menu owns the price.'],
    ['cmd/orders/main.go','The HTTP client limits the wait to two seconds. Each incoming request can run concurrently. The mutex gives one handler at a time access to the slice, after the network call finishes.'],
  ]:[
    ['src/bin/cafe.rs','Each file under src/bin becomes a separate program. The first placeholder reads cups by name. The empty placeholder displays the result of multiplying the two integers.'],
    ['Cargo.toml','Cargo reads the package name, language edition and dependency requirements here. The network examples use tiny_http for incoming requests and ureq for outgoing ones.'],
    ['src/lib.rs','The library exposes Order, the Repository trait and place. The mutable borrow gives place temporary write access to the caller’s repository. The caller gets an ID and keeps the repository.'],
    ['src/memory.rs','The vector owns each saved Order. checked_sub handles ID zero and get handles indices beyond the end. Both cases give None. A successful lookup borrows the order without copying it.'],
    ['tests/orders.rs','Each file under tests runs as a separate crate, like an outside user of the library. Importing Repository puts its find method in scope. Each test gets its own empty store.'],
    ['src/bin/menu.rs','The listener waits for requests. Matching the method and path together keeps the price on GET /tea. The reply carries a whole number of cents as text.'],
    ['src/bin/orders.rs','Every ? inside tea_price returns early on a missing result. The match converts None to a 503. This example handles one request at a time so only one save can happen at once.'],
    ['Cargo.lock','Cargo records the exact dependency versions chosen for this application. Commit this file so another developer can reproduce the build with cargo build --locked.'],
  ]
  items.push(
    ['.gitignore',language==='html-css'?'Ignore OS thumbnails and editor artifacts like .DS_Store, while committing every HTML page and CSS stylesheet.':language==='javascript'||language==='typescript'?'Ignore node_modules, build artifacts and local .env secrets while keeping package.json, source modules and tests in Git.':language==='csharp'?'Ignore .NET build folders (bin/ and obj/) while keeping Cafe.csproj, src/ files and README.md in Git.':language==='cpp'?'Ignore CMake build/ output and compiled binaries while keeping CMakeLists.txt, src/ headers and main.cpp in Git.':language==='zig'?'Ignore .zig-cache/ and zig-out/ build artifacts while keeping build.zig, src/ modules and README.md in Git.':language==='python'?'Keep the source files in Git. Python can recreate its bytecode cache, and each developer can set up a fresh virtual environment. Neither belongs in a commit.':go?'The slash at the front means the rule starts at the repository root. Ignore built executables in bin. Keep the source in cmd so anyone can build them again.':'Cargo writes build products to target. Ignore that directory but keep src/bin, where the programs are written, and Cargo.lock, which records the chosen dependency versions.'],
    ['README.md','This is the first file a teammate should open. It lists the tools, commands, ports and expected replies. Try following it in a fresh folder. If you need a step from memory, that step belongs here.'],
  )
  const [selected,select]=useState(Math.min([0,2,language==='html-css'?4:6][level],items.length-1))
  const [path,description]=items[selected]
  return <div className="cafe-explorer">
    <div className="cafe-files">
      <b><FolderOpen size={18}/>cafe-{language}/</b>
      {items.map(([file],i)=><button key={file} aria-pressed={selected===i} onClick={()=>select(i)}><FileCode2 size={15}/>{file}</button>)}
    </div>
    <div className="project-code" key={path}>
      <div>{path}<CopyText text={files[path]} label={path}/></div>
      <p>{description}</p>
      <pre tabIndex={0} aria-label={path}>{files[path]}</pre>
    </div>
  </div>
}
