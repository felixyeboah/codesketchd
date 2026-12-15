import {useState} from 'react'
import {ChevronLeft,ChevronRight} from 'lucide-react'
import {Words} from '../Sketch'
import {useProgress} from '../progress'
import type {prepare, Rows} from './noteTools'
import type {Span} from '../termPositions'

type Part={word:string,spans:Span[],meaning:string}

function pieces(row:Rows[number],lines:Rows,terms:Map<string,string>){
  const parts:Part[]=[]
  for(const {word,spans} of row.terms){
    const meaning=terms.get(word)
    if(meaning)parts.push({word,spans,meaning})
  }
  for(const mark of row.marks){
    const {word,from}=mark
    if(parts.some(p=>p.spans.some(s=>s.from<=from&&from<s.to)))continue
    const existing=parts.find(p=>p.word===word)
    if(existing){existing.spans.push(mark);continue}
    const other=lines.filter(r=>r!==row && r.marks.some(m=>m.word===word)).map(r=>r.line)
    const where=other.length?'Look for the same spelling on '+(other.length>1?'lines ':'line ')+other.join(', ')+'.':'This spelling occurs only on this line.'
    const role=/^\s*(:=|=(?!=|>))/.test(row.text.slice(mark.to))?'The name on the left receives the result from the right.':
      row.text.slice(0,from).endsWith('.')?'The dot picks this member from the value or package on its left.':
      /^\s*\(/.test(row.text.slice(mark.to))?'The parentheses after this name hold its inputs.':'This is a name in the program. Capital letters matter when you use it.'
    parts.push({word,spans:[mark],meaning:role+' '+where})
  }
  for(const [i,from] of row.starts.entries()){
    const word=row.text.slice(from,row.starts[i+1]).trim()
    if(!/^\d+(\.\d+)?$/.test(word)||parts.some(p=>p.word===word))continue
    parts.push({word,spans:[{from,to:from+word.length}],meaning:'A number written directly in the code is called a literal. With quotes around it, these digits would be text.'})
  }
  return parts.sort((a,b)=>a.spans[0].from-b.spans[0].from)
}

export function Anatomy({data,focus}:{data:ReturnType<typeof prepare>,focus:number}){
  const {terms}=useProgress()
  const rows=data.frames.map(({line,note})=>{
    const row=data.lines[line-1]
    return {row,note,parts:pieces(row,data.lines,terms)}
  }).filter(r=>r.parts.length>0)
  const [index,go]=useState(()=>Math.max(0,rows.findIndex(r=>r.row.line===focus)))
  const [piece,select]=useState(0)
  if(!rows.length)return null
  const {row,note}=rows[index]
  function visit(i:number){go(i);select(0)}
  return <section className="anatomy" aria-label="Take a line apart">
    <div className="part-nav">
      <h2>Unpack line {row.line}</h2>
      <button disabled={!index} aria-label="Previous line breakdown" onClick={()=>visit(index-1)}><ChevronLeft size={19}/></button>
      <button disabled={index===rows.length-1} aria-label="Next line breakdown" onClick={()=>visit(index+1)}><ChevronRight size={19}/></button>
    </div>
    <p className="sr-only" aria-live="polite"><Words text={note[0]}/></p>
    {/* Every line's breakdown shares one grid cell and only the current one shows, so the
        panel keeps the height of its tallest line and nothing below moves while stepping. */}
    <div className="anatomy-stage">
      {rows.map((r,i)=>{
        const current=i===index
        return <div key={i} className="anatomy-step" data-current={current||undefined} inert={!current} aria-hidden={!current||undefined}>
          <Breakdown {...r} piece={current?piece:0} select={select}/>
        </div>
      })}
    </div>
  </section>
}

function Breakdown({row,note,parts,piece,select}:{row:Rows[number],note:string[],parts:Part[],piece:number,select:(i:number)=>void}){
  let end=0
  return <>
    <p><Words text={note[0]}/></p>
    <code className="detail-strip">{parts[piece].spans.map(({from,to})=>{
      const before=row.text.slice(end,from)
      end=to
      return <span key={from}>{before}<mark>{row.text.slice(from,to)}</mark></span>
    })}{row.text.slice(end)}</code>
    <ul>{parts.map(({word,meaning},i)=><li key={word}>
      <button aria-pressed={piece===i} onClick={()=>select(i)}><code>{word}</code> {meaning}</button>
    </li>)}</ul>
  </>
}
