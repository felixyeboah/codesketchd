import type {Language} from '../route.ts'
import type {Entry} from '../syllabus.ts'

export type Reason=[why:string,change:string]

function packageNote(path:string,lines:string[]):Reason {
  const name=path.split('/').at(-1)!
  const pattern=new RegExp('\\b'+name+'\\.\\w+')
  const use=lines.findIndex(raw=>pattern.test(raw)&&!raw.trim().startsWith('//'))
  const call=lines[use]?.match(pattern)?.[0]
  const where=call?'Look at `'+call+'` on line '+(use+1)+'. ':''
  if(name==='fmt')return [
    where+'The part before the dot names the package. The capital letter after the dot matters because Go uses capitals to mark names other packages can access. The quotes belong around the import path, but they disappear when you use the name.',
    'Remove the import and leave the calls in place. The compiler stops at `fmt` because this file no longer tells it what that name means. The reverse matters too. Keeping an ordinary import after removing its last use gives an unused import error.'
  ]
  return [
    where+'The path `'+path+'` tells Go where to find the package. Its name in this file is `'+name+'`. An import lets you use the published names in that package without copying their definitions into your own program.',
    'Put `tools` before the quoted path, as in `tools "'+path+'"`. That changes the local name. Each use of `'+name+'.` in this file now needs to begin with `tools.` instead. The package itself stays the same.'
  ]
}

function entryPoint(lines:string[],line:number,rust:boolean):Reason {
  const first=lines[line]?.trim()
  const statement=first && !first.includes('`')?'The first line inside the braces is `'+first+'`. ':''
  return rust?[
    statement+'A function definition gives a block of code a name. Most functions wait until another part of the program calls them. The startup code calls this one for you. The empty `()` describes the inputs, while the braces enclose the work.',
    'Rename `main` to `start`. Rust can still understand the function, but it cannot build this executable without an entry point. Add `fn main() { start(); }` below it to give the renamed function a caller.'
  ]:[
    statement+'The two uses of `main` answer different questions. The package name says you want an executable. The function name identifies the block to call after Go finishes setting up the packages. You never have to call it yourself.',
    'Rename just this function to `start`. The package is still called `main`, but there is no longer a starting function. Add `func main() { start() }` below the renamed function and the original instructions will run again.'
  ]
}

function closing(lines:string[],i:number):Reason{
  const depth=lines[i].length-lines[i].trimStart().length
  let start=i-1
  while(start>=0){
    const s=lines[start]
    if(s.length-s.trimStart().length===depth && /[({]$/.test(s.trim()))break
    start--
  }
  const open=lines[start]?.trim()??''
  const marker='Follow the indentation back to line '+(start+1)+'. '
  const end=lines[i].trim()
  if(open==='func main() {'||open==='fn main() {')return [
    marker+'These braces decide which instructions belong to `main`. Indenting the lines helps you see that boundary. The compiler uses the braces themselves. A closing brace adds no characters or line breaks to the output.',
    'Delete this last brace. The compiler reaches the end of the file still looking for the end of the block. If an error points past the last line you wrote, check the opening marks above it before changing the final statement.'
  ]
  if(end===')')return open==='import ('?[
    'Line '+(start+1)+' opened a list of package paths. The closing parenthesis lets the compiler resume reading top-level declarations. The list is a convenience, so grouping these paths does not make their functions run in that order.',
    'Replace the group with one `import` statement per path, all before the declarations. The names available to this file and the output will stay the same.'
  ]:[
    'The count belongs to the declaration group opened on line '+(start+1)+'. Each entry occupied one position even when its formula was left implicit.',
    'Add `const next = iota` just below the group and print `next`. It starts at zero. Move `next = iota` inside, after Wednesday, and it gets position three.'
  ]
  if(end==='}()')return open.startsWith('defer')?[
    marker+'A function without a name is still a value. The final parentheses turn that value into a call that `defer` can schedule. The recovery code needs to run while the failing function is leaving.',
    'Remove just `defer`. The call happens immediately, when there is no panic to recover from. The later panic now has no recovery handler waiting for it.'
  ]:[
    'The anonymous function beginning on line '+(start+1)+' becomes a call here. Each pass starts a worker, but launching a worker tells you nothing about when that worker will finish. That is why the code waits separately.',
    'Remove `go` at the start of the call. Each worker finishes before the loop starts the next one. In this counter example the total stays the same even though the workers no longer overlap.'
  ]
  if(end==='})')return [
    'Two jobs finish here. The brace closes the function that handles a request. The parenthesis closes the call that gives this function to the router. Saving a function to call later is how the router can respond to many requests.',
    'Delete only the last parenthesis. Even though the handler’s braces balance, the outer call is incomplete, so the compiler cannot accept the next statement.'
  ]
  if(end==='});')return [
    marker+'The closure, the call to `spawn`, and the statement that saves the handle all end here. The worker may still be busy while the next line on the main thread runs.',
    'Remove the semicolon. Rust still sees a finished call, but the `let` statement must end before the next statement begins. The compiler can point at that next statement even though the missing mark belongs here.'
  ]
  if(end==='};'){
    if(open.includes('Prize {'))return [
      'The type above describes the required fields. This expression finishes making one particular prize. The semicolon belongs to the statement that binds the whole record to `prize`.',
      'Remove the `cost` field from the value. Rust cannot finish constructing the prize because every required field needs an initial value.'
    ]
    if(open.includes('loop'))return [
      'The loop is an expression. The number after `break` becomes the result, then the completed statement names it `prize`.',
      'Change the exit to `break 99;`. The stopping condition still happens at six tokens, but the number assigned to `prize` becomes 99.'
    ]
    return [
      marker+'The branches produce a single value. That value becomes the right side of the assignment. The semicolon belongs to the enclosing `let` statement.',
      'Remove this semicolon and leave the next print in place. Rust cannot tell that you finished the declaration before starting the next statement.'
    ]
  }
  if(/^(for |while |loop )/.test(open))return [
    marker+'Reaching this brace normally sends control back to the loop. Names introduced inside the body belong to that trip. A counter created outside can remember its new value for the next trip.',
    'Imagine a counter initialized to zero and incremented once per visit. Put its initialization inside the block and every visit starts over at zero. Put it before the loop to keep a running total.'
  ]
  if(open.startsWith('if let '))return [
    marker+'The name extracted by the pattern exists only inside this branch. When the pattern fails there is no value for the name to stand for. The boundary lets the compiler enforce that distinction.',
    'Try using the name from inside `Some(...)` directly below this brace. Rust reports that the name is out of scope. Move the use inside the successful branch.'
  ]
  if(/^(if |} else)/.test(open))return [
    marker+'Code inside this branch needs its condition to choose it. A statement following the complete decision can run on any path that gets this far. An earlier return, break or continue can skip that statement.',
    'Imagine adding a print just inside this brace. It could run only on this branch. Place it just outside the decision and it could also run when this branch was skipped.'
  ]
  if(open.startsWith('match '))return [
    marker+'Once a pattern fits and its guard, if present, succeeds, the other arms are skipped. The surrounding code can rely on Rust having checked that some arm will handle every possible input.',
    'Imagine removing the only arm that handles one possible input. Rust would reject the incomplete match even if this particular run never supplied that input.'
  ]
  if(open.includes('=>'))return [
    'The brace opened on line '+(start+1)+' lets one match arm contain several instructions. The larger `match` still needs its own closing brace. Names bound in the pattern belong to their arm.',
    'Move a use of a pattern’s local name out of the arm and past the match. That name is no longer available there, since another arm could have run.'
  ]
  if(open.startsWith('switch')||open==='select {')return [
    marker+'The outer brace groups all of the alternatives. Finishing the chosen case normally continues below the group. There is no need for a final `break` to stop it running the next case.',
    'A print inside the final case depends on that case being chosen. Put the print below this brace and it can report whenever the whole decision finishes normally.'
  ]
  if(/^type .* interface/.test(open)||open.startsWith('trait '))return [
    marker+'This list describes requirements. A concrete type must meet those requirements where the program uses it. Closing the definition does not create an object or invoke a method.',
    'Imagine adding a required method with no default implementation. Existing types that lack it could no longer satisfy the new contract.'
  ]
  if(/^(type|struct|enum|impl|mod) /.test(open))return [
    marker+'The opening line gives this group its meaning. The compiler can now distinguish the names that belong inside the definition from the declarations that follow it.',
    'Move this brace above the last member. That member would be read outside its group. Even if its indentation stayed exactly the same, its relationship to the enclosing definition would change.'
  ]
  if(open.startsWith('return func('))return [
    'This is the end of the inner function. It keeps access to the counter created by its particular call to `machine`. The next brace finishes the function that made the counter.',
    'Move the counter initialization inside the returned function. Every call would start at zero and produce one, losing the running count.'
  ]
  if(open==='func init() {')return [
    'This finishes package initialization. The earlier assignment to `sign` has already happened, so the starting function can see the changed text.',
    'Rename `init` to `decorate`. Without a call to the new name, the extra exclamation mark disappears.'
  ]
  if(/^(pub )?(fn|func) /.test(open)){
    const name=open.match(/(?:fn|func) (?:\([^)]*\) )?(\w+)/)?.[1]
    return [
      marker+'This block belongs to `'+name+'`. Defining it tells the compiler what a call should do. Each call gets its own parameters and local names. A return can finish that call before the last brace is reached.',
      'Imagine the caller uses the same input twice. The local variables start fresh on each call, but work done outside the function, such as changing shared data, can still affect the second result.'
    ]
  }
  if(open==='{')return [
    marker+'This inner scope lets the program choose exactly where local names stop being available. Owned values still in the block are dropped as the scope ends.',
    'Try moving a use of the inner name below the brace. Rust can only find names that are still in scope there.'
  ]
  return [
    marker+'The entries form one value. The closing brace tells the compiler that the last entry is complete and the rest of the program can work with the collection.',
    'Remove the comma after the last entry while keeping the line break before the brace. Go will treat the newline as a statement ending and report a missing comma.'
  ]
}

export function sharedReason(lesson:Entry,language:Language,line:number):Reason|undefined{
  const lines=lesson.code.split('\n')
  const source=lines[line-1].trim()
  const rust=language==='rust'
  if(source==='package main'){
    const start=lines.findIndex(s=>s.trim()==='func main() {')+1
    return [
      'Think of a package as the files Go builds together. The name here tells Go what kind of thing to build. The matching name on line '+start+' tells Go where to begin the work once that program starts. Neither of these names appears on the screen.',
      'Change just the first line to `package greetings`. That is a valid package name, but the package now describes a library. Trying to run it as a command fails even though it still has a function called `main`.'
    ]
  }
  if(source==='import "fmt"')return packageNote('fmt',lines)
  if(source==='import (')return [
    'The compiler needs to know which packages the names in this file refer to. Each quoted path in the group names one dependency. Go gets dependencies ready before it runs your starting function.',
    'Remove the opening parenthesis but keep all of the paths. An ungrouped import expects one path, so the extra paths no longer form valid import declarations.'
  ]
  if(!rust && /^".*"$/.test(source))return packageNote(source.slice(1,-1),lines)
  if(source==='func main() {'||source==='fn main() {')return entryPoint(lines,line,rust)
  if(['}',')','};','}()','})','});'].includes(source))return closing(lines,line-1)
}
