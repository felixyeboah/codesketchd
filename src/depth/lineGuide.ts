import type {Language} from '../route.ts'
import type {Entry} from '../syllabus.ts'

export type Note = [explanation:string, label:string, value:string]
export type Notes = Record<string,Note>
export type Frame = {line:number,note:Note}

const imports:Record<string,string>={
  fmt:'Print values and format text. The dot in `fmt.Println` picks a function from this package.',
  errors:'Create errors and look for a particular cause, even inside a wrapped error.',
  sync:'Coordinate goroutines, for example by waiting for work to finish or protecting a shared value.',
  context:'Carry a cancellation signal or deadline to work that may need to stop early.',
  slices:'Use helpers that operate on slices, such as sorting values in place.',
  bufio:'Read or write in batches. Its scanner can give the program one line at a time.',
  strings:'Work with text. This package includes tools to split, join and search strings.',
  bytes:'Work with sequences of bytes. A buffer collects pieces in memory as you write them.',
  'io/fs':'Use the same file operations with different file systems.',
  'testing/fstest':'Build a tiny file system in memory so an example can read files without touching your disk.',
  'encoding/csv':'Read or write rows of fields, including fields that contain a comma inside quotes.',
  'encoding/json':'Turn Go values into JSON text and decode JSON back into typed Go values.',
  strconv:'Convert between numbers and their written forms, such as the text `"42"` and the number `42`.',
  'net/http/httptest':'Make test requests and capture responses without needing a live server.',
  'net/http':'Use the request, response and routing tools that speak HTTP, the language of the web.',
  io:'Move data between readers and writers without needing to know where the bytes came from.',
  flag:'Read named options from command line arguments and convert their text into typed values.'
}

// These lessons indent nested blocks. Find the matching opener at the same depth,
// ignoring case labels which Go aligns with switch/select.
function closer(lines:string[],i:number,output:string,rust:boolean):Note {
  const end=lines[i].trim()
  const depth=lines[i].length-lines[i].trimStart().length
  const open=lines.slice(0,i).reverse().find(s=>s.length-s.trimStart().length===depth && /[({]$/.test(s.trim()))?.trim() ?? ''
  if(open==='func main() {' || open==='fn main() {')
    return [rust?'This brace ends `main`. Rust drops the values it still owns as their scopes close. Compare the complete output with the lines you followed.':'This brace closes `main`. When that function returns, the program ends. The lines on the screen came from the print calls along the way.', 'Final output',output]
  if(end===')')return open==='import ('?
    ['This closes the list of packages. Each imported name is now available in this file. No function has been called yet.','Imports','ready']:
    ['This ends the group of constants. A new group would start its own count at zero.','Constants','defined']
  if(end==='}()')return open.startsWith('defer')?
    ['The parentheses make this a call. The earlier `defer` schedules it for when the surrounding function exits, even during a panic.','Deferred call','on exit']:
    ['The brace finishes the anonymous function. The parentheses call it, and the earlier `go` lets that call run independently.','Goroutine','launched']
  if(end==='})')return ['The brace ends the handler and the parenthesis finishes registering it. The handler body runs when a matching request arrives.','Handler','registered']
  if(end==='});')return ['This closes the worker’s code and finishes the call to `spawn`. The handle lets the main thread wait for that worker later.','Thread','spawned']
  if(end==='};')return ['The chosen branch supplies a value. The semicolon finishes the statement that gives this value a name.','Result','assigned']
  if(/^(for |while |loop )/.test(open))return ['An ordinary trip through the body ends here. Go back to the loop header to decide whether another trip starts. A `break` would leave the loop instead.','Control','↶ loop']
  if(/^(if |} else)/.test(open))return ['This ends the decision. A path that reaches this point continues after the block. Names created only inside it go out of scope.','Control','after branch']
  if(/^(switch|select|match)/.test(open))return ['This ends the choice. After a matching branch finishes normally, control continues below this block.','Control','after choice']
  if(open.includes('=>'))return ['This closes one arm of the match. Once this arm has supplied its result, Rust skips the other alternatives.','Match','arm complete']
  if(/^(pub )?(fn|func) /.test(open))return ['This brace marks the boundary of the function. When a call finishes, the caller picks up where it left off with any result.','Control','↩ caller']
  if(/^(type|enum|struct|trait|mod|impl) /.test(open))return ['This closes the definition. Other lines can now use what was described between these braces. Defining it alone produces no output.','Definition',open.split(' ')[1]]
  if(open.startsWith('return func('))return ['This ends the function being returned. Its captured variables stay available, so the next call can pick up the count where this one left off.','Closure','remembers count']
  if(open==='{')return ['This closes the inner scope. Its local names disappear, so later lines can only reach values that survive outside it.','Scope','outer block']
  return ['This closes the collection of entries. The program can now use the complete value instead of building one entry at a time.','Collection','ready']
}

function common(lines:string[],i:number,lesson:Entry,language:Language):Note|undefined{
  const source=lines[i].trim()
  if(source==='package main')return ['Go groups related files in a package. The special name `main` tells the compiler to build a program you can start. Look for `func main` to find where its work begins.','Package','main']
  if(source==='import "fmt"')return ['The quoted path tells Go which package to load. This file can now use `fmt` to turn values into readable text. Importing it alone prints nothing.','Available','fmt']
  if(source==='import (')return ['These parentheses group several imports. Each path gives this file access to another package’s tools.','Setup','imports']
  if(source==='func main() {')return ['After package setup, Go calls `main`. The empty parentheses mean it takes no arguments. The opening brace starts the instructions that run when it is called.','Start','main()']
  if(source==='fn main() {')return ['The word `fn` defines a function. Rust starts your program’s work in `main`, with no arguments between the parentheses. Follow the opening brace into its body.','Start','main()']
  if(language==='go' && /^".*"$/.test(source)){
    const path=source.slice(1,-1)
    if(imports[path])return [imports[path],'Package',path.split('/').at(-1)!]
  }
  if(['}',')','};','}()','})','});'].includes(source))return closer(lines,i,lesson.output,language==='rust')
}

export function guide(lesson:Entry,language:Language,notes:Notes):Frame[]{
  const lines=lesson.code.split('\n')
  let lastNonEmpty=-1
  for(let j=lines.length-1;j>=0;j--)if(lines[j].trim()!==''){lastNonEmpty=j;break}
  let n=0
  return lines.flatMap((raw,i)=>{
    const line=i+1
    const key=raw.trim()
    if(!key)return []
    if(lesson.notes){
      const [caption,label,value]=lesson.notes[n++]
      if(i===lastNonEmpty && (language==='cpp'||language==='zig') && value!==lesson.output){
        return [{line,note:[caption,'Final output',lesson.output] as Note}]
      }
      return [{line,note:[caption,label,value] as Note}]
    }
    const note=notes[lesson.id+':'+line+':'+key] ?? notes[lesson.id+':'+key] ?? notes[key] ?? common(lines,i,lesson,language)
    if(!note)return []
    return [{line,note}]
  })
}
