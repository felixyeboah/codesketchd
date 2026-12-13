import {useState} from 'react'
import {Search, X} from 'lucide-react'
import {useProgress} from './progress'

export function Lookup() {
  const {groups,terms,name:language,reference,referenceName,hints}=useProgress()
  const [query,setQuery]=useState('')
  const term=query.trim().toLowerCase()
  const matches=Object.entries(groups).map(([name,group])=>({
    name, words:Object.keys(group).filter(word=>word.toLowerCase().includes(term)||
      (term.length>2 && terms.get(word)?.toLowerCase().includes(term)))
  })).filter(g=>g.words.length>0)
  return <div className="reference">
    <h1>{language} in plain English</h1>
    <p>Look up a keyword, symbol or everyday {language} concept. For the formal rules, see the <a className="source" href={reference} target="_blank" rel="noreferrer">{referenceName}</a>.</p>
    <div className="search"><Search size={19}/><input type="text" aria-label={'Look up a '+language+' term'} placeholder={hints} value={query} onChange={e=>setQuery(e.target.value)}/>
      {query && <button aria-label="Clear lookup" onClick={()=>setQuery('')}><X size={16}/></button>}
    </div>
    {matches.length===0 && <p>No matching terms. Try searching for one word or symbol.</p>}
    {matches.map(({name, words})=><section key={name}>
      <h2>{name}</h2>
      <dl>{words.map(w=><div key={w}><dt><code>{w}</code></dt><dd>{terms.get(w)}</dd></div>)}</dl>
    </section>)}
  </div>
}
