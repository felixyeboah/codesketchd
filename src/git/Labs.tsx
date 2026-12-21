import {useState, type ReactNode} from 'react'
import {Check, GitCommitHorizontal, RotateCcw} from 'lucide-react'

function Lab({title,goal,children,reset}:{title:string,goal:string,children:ReactNode,reset:()=>void}) {
  return <section className="git-lab">
    <div className="git-lab-bar"><span className="git-note">Practice lab · Simulation</span>
      <button onClick={reset}><RotateCcw size={15}/>Reset</button></div>
    <h2>{title}</h2><p>{goal}</p>
    {children}
  </section>
}

function Feedback({success,children}:{success:boolean, children:ReactNode}) {
  return <div role="status" className="git-feedback" data-success={success}>
    {success&&<Check size={20}/>}<span>{children}</span>
  </div>
}

function Snapshots({items}:{items:[string,string][]}) {
  return <div className="git-snaps">{items.map(([title,body])=>
    <div key={title}><strong>{title}</strong><pre>{body}</pre></div>)}</div>
}

function FileLab({first,reset}:{first:boolean,reset:()=>void}) {
  const [work,edit]=useState(first?'Tea 3':'Tea 3\nCake 5')
  const [index,stage]=useState<string|null>(first?null:'Tea 3')
  const [history,record]=useState<string[]>(first?[]:['Tea 3'])
  const [message,say]=useState(first?'Here’s a new file. What happens if you try to commit it now?':'Cake is on disk. Try staging it, then add juice to the working file.')
  const head=history.at(-1)??null
  const solved=first ? head!==null&&head.trim()!==''&&head===index&&head===work : head==='Tea 3\nCake 5'&&work===head+'\nJuice 4'
  function commit(){
    if(index===null||index===head){
      say(index===null?'Git has no snapshot of this file yet. Use git add to stage it.':'Nothing new is staged. Compare the first two columns and stage the version you want.')
      return
    }
    record([...history,index])
    say('The staged version is now in history.'+(work!==index?' The newer edit stayed on disk.':' All three copies match.'))
  }
  return <Lab title={first?'Make your first snapshot':'Can you commit just the cake?'} reset={reset}
    goal={first?'Edit menu.txt, stage a drink and commit it. Then change its price and compare all three versions.':'Save tea and cake in history while keeping Juice 4 as an unfinished edit. Try the buttons in different orders.'}>
    <div className="git-snaps">
      <label><strong>Working file</strong><textarea aria-label="Edit menu.txt" value={work} spellCheck={false} maxLength={180}
        onChange={e=>{edit(e.target.value);say('Editing changes the working file. Look at the staged copy before committing.')}}/></label>
      <div><strong>Staged snapshot</strong><pre>{index??'No entry yet'}</pre></div>
      <div><strong>Last commit</strong><pre>{head??'No commits yet'}</pre></div>
    </div>
    <div className="git-buttons">
      <button onClick={()=>{stage(work);say('Git copied this version into the index. Later edits stay separate until you stage again.')}}>git add menu.txt</button>
      {!first&&<button disabled={work.includes('Juice 4')} onClick={()=>{edit(work+'\nJuice 4');say('Juice is only in the working file. Which version will Git record?')}}>Add juice to file</button>}
      <button onClick={commit}>git commit</button>
      {head!==null&&<button disabled={index===head} onClick={()=>{stage(head);say('The index matches the last commit again. Your working file is intact.')}}>git restore --staged</button>}
    </div>
    <Feedback success={solved}>{solved?(first?'Snapshot saved. Edit the first box again and watch the last commit stay put.':'You got it! The commit contains cake. Juice stayed on disk.'):message}</Feedback>
    {history.length>0&&<details><summary><GitCommitHorizontal size={18}/>Inspect history ({history.length})</summary>
      {history.map((text,i)=><pre key={i}>#{i+1}{'\n'}{text}</pre>)}</details>}
  </Lab>
}

function RemoteLab({reset}:{reset:()=>void}) {
  const [local,move]=useState(false)
  const [known,fetchTip]=useState(false)
  const [message,say]=useState('Your teammate just pushed commit B. This laptop last saw A.')
  return <Lab title="Bring the hours home" reset={reset} goal="Find out what changed on GitHub, then bring the new opening hours into your clean local branch.">
    <Snapshots items={[['main',local?'B · Open 8am':'A · Open 9am'],['origin/main',known?'B · Open 8am':'A · Open 9am'],['GitHub · main','B · Open 8am']]}/>
    <div className="git-buttons">
      <button onClick={()=>{fetchTip(true);say('Fetch updated your local record of GitHub. Your own main and files stayed put.')}}>git fetch origin</button>
      <button onClick={()=>say(known?'B adds the earlier hours. Your local A is its parent, so you can move straight to B.':'No new commits in your local record. Fetch first to check the server.')}>git log HEAD..origin/main</button>
      <button onClick={()=>{move(known);say('Already up to date with your last fetch. Does that record match GitHub?')}}>git merge --ff-only origin/main</button>
    </div>
    <Feedback success={local}>{local?'All three names point to B. A fast-forward moved main without creating a merge commit.':message}</Feedback>
  </Lab>
}

const markers='<<<<<<< HEAD\nTea 5\n=======\nTea 4\n>>>>>>> prices\nCake 5'
function ConflictLab({reset}:{reset:()=>void}) {
  const [text,edit]=useState(markers)
  const [staged,stage]=useState(false)
  const [done,finish]=useState(false)
  const [message,say]=useState('The top block is the current branch. The bottom block came from prices. Keep the cake line outside the markers.')
  function check(){
    if(/<<<<<<<|=======|>>>>>>>/.test(text))return say('Remove all three marker lines. Git can record them as text, so this exercise checks before staging.')
    if(text.trim()!=='Tea 4\nCake 5')return say('The team agreed on one Tea 4 line followed by Cake 5. Compare both lines with your edit.')
    stage(true)
    say('The index now holds one agreed version. Finish the merge to record both parents.')
  }
  return <Lab title="Repair menu.txt" reset={reset} goal="The café agreed on Tea 4. Edit the file to resolve the conflict and keep Cake 5.">
    <textarea aria-label="Resolve menu.txt" value={text} readOnly={done} rows={6} spellCheck={false} maxLength={350}
      onChange={e=>{edit(e.target.value);stage(false);say('Review your edit. This lab requires you to stage again after any change.')}}/>
    <div className="git-buttons">
      <button disabled={done} onClick={check}>git add menu.txt</button>
      <button disabled={done} onClick={()=>staged?finish(true):say('Git still sees an unresolved path. Edit the file and stage the resolution first.')}>git merge --continue</button>
    </div>
    <Feedback success={done}>{done?'Merged. Both branches are in history and the final menu has exactly two items.':message}</Feedback>
  </Lab>
}

function ReviewLab({reset}:{reset:()=>void}) {
  const [price,edit]=useState('6')
  const [check,test]=useState<boolean>()
  const [approval,approve]=useState(false)
  const [merged,merge]=useState(false)
  const [message,say]=useState('The existing test checks only for tea. Can it catch a toast pricing error?')
  const correct=price==='5'
  return <Lab title="Review a breakfast pull request" reset={reset}
    goal="A teammate wants to add Toast 5. Inspect the patch, push a correction, run the price check and get approval before merging.">
    <div className="git-patch">
      <strong>main ← breakfast · menu.txt</strong>
      <pre>  Tea 3{'\n'}<span>+ Toast {price}</span></pre>
      <label>Push a price change
        <select value={price} disabled={merged} onChange={e=>{edit(e.target.value);test(undefined);approve(false);say('New commit pushed. This repository requires fresh checks and approval on each revision.')}}>
          {['4','5','6'].map(p=><option key={p}>{p}</option>)}
        </select>
      </label>
    </div>
    <Snapshots items={[['Tea present','Passed'],['Toast price',check===undefined?'Pending':check?'Passed':'Failed'],['Owner review',approval?'Approved':'Pending']]}/>
    <div className="git-buttons">
      <button disabled={merged} onClick={()=>{test(correct);say(correct?'The price test found exactly Toast 5. Check the owner review before merging.':'Expected Toast 5. Found Toast '+price+'. Correct the price and rerun the check.')}}>Run price check</button>
      <button disabled={merged} onClick={()=>{approve(correct);say(correct?'Owner approved this revision. A passing check is also required.':'Changes requested. The price disagrees with issue #42.')}}>Request review</button>
      <button disabled={merged} onClick={()=>check&&approval?merge(true):say('Merge blocked. This team requires a passing price test and owner approval for the current commit.')}>Merge pull request</button>
    </div>
    <Feedback success={merged}>{merged?'Merged into main. The new menu matches issue #42. The old tea test alone would have let the wrong price through.':message}</Feedback>
  </Lab>
}

function LaunchLab({reset}:{reset:()=>void}){
  const changes=['menu.txt   − Tea 3   + Tea 4','menu.txt   + Toast 5','notes.txt  + Ask about summer prices']
  const [selected,stage]=useState([false,false,false])
  const [tested,test]=useState(false)
  const [shipped,ship]=useState(false)
  const [message,say]=useState('Select the changes you would stage with git add -p. Each box represents a separate hunk.')
  const [tea,toast,notes]=selected
  const menu=(tea?'Tea 4':'Tea 3')+(toast?'\nToast 5':'')
  function verify(){
    const issue=!toast?'The menu is missing Toast 5.':tea?'Tea must stay at 3. Leave that price edit out of the snapshot.':notes?'The menu passes, but notes.txt is outside the scope of issue #42.':''
    test(!issue)
    say(issue||'The staged menu meets the brief. Publish this tested snapshot through the simulated review.')
  }
  return <Lab title="Prepare the breakfast release" reset={reset}
    goal="Issue #42 asks for one new line, Toast 5. Keep tea at 3 and leave staff notes on your laptop.">
    <div className="git-hunks">{changes.map((change,i)=><label key={change}>
      <input type="checkbox" checked={selected[i]} disabled={shipped} onChange={()=>{
        stage(selected.map((v,n)=>n===i?!v:v))
        test(false)
        say('The staged snapshot changed. Check it before shipping.')
      }}/><code>{change}</code>
    </label>)}</div>
    <Snapshots items={[['Staged menu',menu],['Other staged files',notes?'notes.txt':'None'],['Live menu',shipped?menu:'Tea 3']]}/>
    <div className="git-buttons">
      <button disabled={shipped} onClick={verify}>Test snapshot</button>
      <button disabled={shipped} onClick={()=>tested?ship(true):say('Test the current selection before asking for review.')}>Review and deploy</button>
    </div>
    <Feedback success={shipped}>{shipped?'Approved and deployed. Guests see Toast 5 and Tea 3. The price draft and notes are still local.':message}</Feedback>
  </Lab>
}

function BisectLab({reset}:{reset:()=>void}) {
  const [good,markGood]=useState(0)
  const [bad,markBad]=useState(8)
  const [target]=useState(()=>1+Math.floor(Math.random()*8))
  const [tested,run]=useState(false)
  const [message,say]=useState('A passed. I failed. Run the same menu test on the middle commit.')
  const mid=Math.floor((good+bad)/2)
  const name=(i:number)=>'ABCDEFGHI'[i]
  const failed=mid>=target
  const solved=bad-good===1
  function mark(asBad:boolean){
    if(asBad!==failed)return say('Read the result again. Mark a missing tea line as bad and a present one as good.')
    if(asBad)markBad(mid)
    else markGood(mid)
    run(false)
    say(asBad?'The break happened here or earlier. Discard the later commits.':'This commit still works. Look at the commits after it.')
  }
  return <Lab title="Find the commit that lost tea" reset={reset} goal="One commit removed Tea 3 and it stayed missing. Test the midpoint and tell Git which half to search next. Reset for another run.">
    <div className="git-range">{Array.from('ABCDEFGHI',(c,i)=>
      <span key={c} data-mark={i<=good?'good':i>=bad?'bad':i===mid?'current':''}>{c}</span>)}</div>
    <p>Last good · {name(good)} &nbsp; First known bad · {name(bad)}</p>
    {!solved&&<div className="git-buttons">
      <button onClick={()=>{run(true);say(failed?'Test failed. Tea 3 is missing.':'Test passed. Tea 3 is present.')}}>Test {name(mid)}</button>
      <button disabled={!tested} onClick={()=>mark(false)}>git bisect good</button>
      <button disabled={!tested} onClick={()=>mark(true)}>git bisect bad</button>
    </div>}
    <Feedback success={solved}>{solved?'Commit '+name(bad)+' first lost tea. Its immediate parent passed. You isolated the change in three tests.':message}</Feedback>
  </Lab>
}

export const labIds=new Set(['first-commit','staging','remotes','branches','conflicts','rebase','pull-requests','actions','bisect','capstone'])

export function PracticeLab({id}:{id:string}){
  const [run,restart]=useState(0)
  const props={reset:()=>restart(run+1)}
  switch(id){
    case 'first-commit':
    case 'staging': return <FileLab key={run} first={id==='first-commit'} {...props}/>
    case 'remotes': return <RemoteLab key={run} {...props}/>
    case 'conflicts': return <ConflictLab key={run} {...props}/>
    case 'pull-requests': return <ReviewLab key={run} {...props}/>
    case 'capstone': return <LaunchLab key={run} {...props}/>
    case 'rebase': return <ReplayLab key={run} {...props}/>
    case 'actions': return <TestLab key={run} {...props}/>
    case 'bisect': return <BisectLab key={run} {...props}/>
    default: return null
  }
}

function ReplayLab({reset}:{reset:()=>void}){
  const [mode,set]=useState(0)
  const variants=[
    ['Starting point','A ── B           main\n ╲\n  C ── D         menu','Both branches started at A. B changed the hours, C added cake and D fixed a typo. Assume the edits are on different lines.'],
    ['Merge','A ── B ────┐     main at B\n ╲         ╲\n  C ── D ── M    menu','On menu, git merge main keeps C and D intact. M has two parents, D and B. A teammate who already has D can move forward to M.'],
    ['Rebase','A ── B ── C′ ── D′   menu\n ╲   main at B\n  C ── D             backup','On menu, git rebase main copies the two changes onto B. The parent of C′ changed, so its ID changes too. Use a private branch. Here we kept the old tip under backup.'],
    ['Cherry-pick','A ── B ── D′     release\n ╲   main at B\n  C ── D         menu','On release starting at B, git cherry-pick D applies only the typo fix. It can fail if that line depended on the cake change in C. Check the result before publishing.']
  ]
  return <Lab title="Which commits will move?" goal="Compare three independent operations on the same starting history. Each letter represents one commit." reset={reset}>
    <div className="git-buttons">{variants.map(([name],i)=>
      <button key={name} aria-pressed={mode===i} onClick={()=>set(i)}>{name}</button>)}</div>
    <div aria-live="polite"><pre>{variants[mode][1]}</pre><p>{variants[mode][2]}</p></div>
  </Lab>
}

function TestLab({reset}:{reset:()=>void}){
  const [rule,select]=useState(0)
  const [ran,run]=useState(false)
  const rules=['grep -q Tea menu.txt','grep -q Toast menu.txt','grep -Fxq "Toast 5" menu.txt']
  const cases=['Tea 3\nToast 5','Tea 3\nToast 6','Tea 3']
  return <Lab title="Make the check catch a bad price" reset={reset} goal="Your workflow must pass only the first menu. Choose a shell step, run it against all three files and inspect the exit codes.">
    <div className="git-buttons">{rules.map((command,i)=>
      <button key={command} aria-pressed={rule===i} onClick={()=>{select(i);run(false)}}>{command}</button>)}</div>
    <Snapshots items={cases.map((file,i)=>{
      const passes=rule===0||rule===1&&file.includes('Toast')||rule===2&&file.split('\n').includes('Toast 5')
      return ['File '+(i+1),file+(ran?'\n\n'+(passes?'Exit 0 · pass':'Exit 1 · fail'):'')]
    })}/>
    <button className="button primary" onClick={()=>run(true)}>Run checks</button>
    <Feedback success={ran&&rule===2}>{!ran?'Exit 0 means a line matched. Exit 1 means no match.':[
      'All three menus have tea, so they all pass. The test never reads the toast price.',
      'The second file still passes. Finding the name alone misses a wrong price.',
      'Only the correct file passes. -F reads the pattern literally, -x matches the entire line and -q keeps the output quiet.'
    ][rule]}</Feedback>
  </Lab>
}
