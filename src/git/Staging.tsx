import {useState} from 'react'

const menu = ['Tea 3','Cake 5','Juice 4']
export function Staging(){
  const [disk,edit] = useState(2)
  const [index,stage] = useState(1)
  const [head,commit] = useState(1)
  return <section className="arch-section git-staging">
    <span className="git-note">Staging lab · menu.txt</span>
    <h2>Can you commit just the cake?</h2>
    <p>Keep juice in the working file and leave it out of the commit. Try the buttons in different orders.</p>
    <div aria-live="polite">
      <div className="git-files">
        {['Working file','Staged snapshot','Last commit'].map((title,i)=>
          <div key={title}><strong>{title}</strong><pre>{menu.slice(0,[disk,index,head][i]).join('\n')}</pre></div>)}
      </div>
      <p>{head===3?'Juice was staged too. Reset and try staging before the last edit.':
        head===2&&disk===3?'You got it! Cake is in history and juice is still a local edit.':
        index!==head?'A commit will save the middle snapshot.':disk!==index?'The working file has unstaged edits.':'Everything matches. Add juice to the file.'}</p>
    </div>
    <div className="git-row">
      <button className="button" disabled={disk===3} onClick={()=>edit(3)}>Add juice to file</button>
      <button className="button" disabled={disk===index} onClick={()=>stage(disk)}>git add menu.txt</button>
      <button className="button primary" disabled={index===head} onClick={()=>commit(index)}>git commit</button>
      <button className="button" onClick={()=>{edit(2);stage(1);commit(1)}}>Reset lab</button>
    </div>
  </section>
}
