import {useState, useEffect, useLayoutEffect, useRef} from 'react'
import {ArrowDownToLine, ArrowUpFromLine, Eye, EyeOff, RotateCcw, Plus, Minus, Play, Pause} from 'lucide-react'
import {useProgress} from '../progress'
import {Words} from '../Sketch'

type Item={id:number,value:number}
type View={items:Item[],buffer:number}
const start:Item[]=[{id:1,value:10},{id:2,value:20}]
const tours={
  rust:['watch','push','watch','push','insert','pop'],
  go:['watch','remove','push','push','insert','watch']
} as const
const intro='Both slots are full. Add a number and watch the pointer, or remove one to see which counter changes.'

export function Memory(){
  const {language}=useProgress()
  const rust=language==='rust'
  const [step,setStep]=useState(0)
  const [playing,setPlaying]=useState(false)
  const tour=rust?tours.rust:tours.go
  const stage=useRef<HTMLDivElement>(null)
  const [items,setItems]=useState(start)
  const [capacity,setCapacity]=useState(2)
  const [buffer,setBuffer]=useState(1)
  const [held,setHeld]=useState<View>()
  const [next,setNext]=useState(3)
  const [note,setNote]=useState(intro)
  const [code,setCode]=useState('')
  const len=items.length
  const separate=held && held.buffer!==buffer
  const base=rust?'let mut v = vec![10, 20];':'v := []int{10, 20}'
  const borrow=rust?'let first = &v[0];':'old := v'
  const read=rust?'println!("{first}");':'fmt.Println(old)'
  // The first slot moves as the row grows or the page changes width.
  useLayoutEffect(()=>{
    const paper=stage.current!
    const arrow=paper.querySelector('path')!
    const place=()=>{
      const left=arrow.ownerSVGElement!.getBoundingClientRect().left
      const middle=(selector:string)=>{
        const box=paper.querySelector(selector)!.getBoundingClientRect()
        return box.left+box.width/2-left
      }
      const start=middle('.handle div'), end=middle('.slot')
      arrow.setAttribute('d',`M${start} 1C${start} 34 ${end} 8 ${end} 37l-7-9m7 9 7-9`)
    }
    const observer=new ResizeObserver(place)
    observer.observe(paper)
    place()
    return ()=>observer.disconnect()
  },[capacity])
  function reset(){
    setItems(start);setCapacity(2);setBuffer(1);setNext(3);setHeld(undefined);setCode('');setNote(intro)
  }
  function watch(){
    setHeld(held?undefined:{items,buffer})
    setCode(held?read:borrow)
    setNote(held
      ? rust?'That was the final use of the reference. Rust can now allow a change.':'We stop tracking the old slice. Its array can be collected when nothing still needs it.'
      : rust?'We plan to read the first element later. Try a push. Even a spare slot cannot give us an exclusive borrow while this shared one is still needed.':'A second slice remembers the same array and its own length. Edit the front, then grow past capacity. Watch which changes reach the old slice.')
  }
  function change(action:'push'|'pop'|'insert'|'remove'){
    const adding=action==='push'||action==='insert'
    const front=action==='insert'||action==='remove'
    const value=next*10
    const command=rust?{
      push:'v.push('+value+');', pop:'v.pop();',insert:'v.insert(0, '+value+');',remove:'v.remove(0);'
    }:{
      push:'v = append(v, '+value+')',pop:'v = v[:len(v)-1]',
      insert:'v = slices.Insert(v, 0, '+value+')', remove:'v = slices.Delete(v, 0, 1)'
    }
    setCode(command[action])
    if (rust && held){
      setNote('Rust stops here before running. This operation needs exclusive access to v. Read first now to end the loan, then try again.')
      return
    }
    const grow=adding && len===capacity
    const item={id:next,value}
    const changed=adding ? front?[item,...items]:[...items,item] : front?items.slice(1):items.slice(0,-1)
    if(adding)setNext(next+1)
    if(grow){
      setCapacity(capacity*2)
      setBuffer(buffer+1)
    } else if(held && !separate){
      // Modern slices.Delete shifts elements left and clears the obsolete tail.
      const written=action==='remove'?[...changed,{id:-1,value:0}]:changed
      setHeld({...held,items:held.items.map((old,i)=>written[i]??old)})
    }
    setItems(changed)
    const shifted=adding?len:len-1
    const movement=front && shifted ? (shifted===1?'One item shifts ':shifted+' items shift ')+(adding?'right. ':'left. ') : ''
    setNote(movement+(grow
      ? 'The old row ran out of space. This model doubles capacity and moves the live values to a new row.'+(held?' The old slice still points to its original row.':'')
      : adding?'There is room. Length increases by one and the pointer stays put.'
      : 'Length drops by one. The reserved space is still there.'+(!rust && front?' Delete also zeroes the old last slot.':'')))
  }
  function advance(){
    const move=tour[step]
    if(move==='watch')watch()
    else change(move)
    setStep(step+1)
    if(step===tour.length-1)setPlaying(false)
  }
  useEffect(()=>{
    if(!playing)return
    const timer=window.setTimeout(advance,3800)
    return ()=>clearTimeout(timer)
  },[playing,step])
  function play(){
    if(step===tour.length || !step){
      reset()
      // The first move always creates a reference to the initial row.
      setHeld({items:start,buffer:1});setCode(borrow)
      setNote(rust?'The first slot is on loan. What if a push needs that space to move?':'Two slice descriptions point to row A. Watch what a change to one does to the other.')
      setStep(1)
    }
    setPlaying(!playing)
  }
  return <div className="memory">
    <div className="tour">
      <button onClick={play}>{playing?<Pause size={16}/>:<Play size={16}/>}
        {playing?'Pause demo':step===tour.length?'Replay demo':step?'Resume demo':'Play demo'}</button>
      <div aria-hidden="true">{tour.map((_,i)=><i key={i} className={i<step?'seen':''}/>)}</div>
      <span>{step ? step+' / '+tour.length : '6 steps'}</span>
    </div>
    <div ref={stage} className="memory-stage dotted">
      <div className="handle"><span>v</span><div>pointer <b>→ {String.fromCharCode(64+buffer)}</b></div><div>length <b>{len}</b></div><div>capacity <b>{capacity}</b></div></div>
      <svg width="100%" height="40" aria-hidden="true"><path fill="none" stroke="#182028" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
      <div className="slots" key={buffer} aria-label={'Buffer '+buffer}>
        {Array.from({length:capacity},(_,i)=><div key={i} className={'slot'+(items[i]?' filled':'')+(rust&&held&&i===0?' lent':'')}>
          {items[i] && <b key={items[i].id}>{items[i].value}</b>}<small>{i}</small></div>)}
      </div>
      <div className="watch">{held ? <span>{rust?'first → '+held.items[0].value:'old → '+String.fromCharCode(64+held.buffer)+' ['+held.items.map(x=>x.value).join(', ')+']'}</span> : <span>{'Row '+String.fromCharCode(64+buffer)}</span>}</div>
    </div>
    <div className="commands" onClickCapture={()=>{setPlaying(false);setStep(0)}}>
      <button disabled={len===8} onClick={()=>change('push')}><Plus/>{rust?'Push':'Append'}</button>
      <button disabled={!len} onClick={()=>change('pop')}><Minus/>{rust?'Pop':'Drop last'}</button>
      <button disabled={len===8} onClick={()=>change('insert')}><ArrowDownToLine/>Insert first</button>
      <button disabled={!len} onClick={()=>change('remove')}><ArrowUpFromLine/>Remove first</button>
      <button disabled={!held && !len} aria-pressed={!!held} onClick={watch}>{held?<EyeOff/>:<Eye/>}{rust?held?'Read first':'Borrow first':held?'Hide old':'Keep old'}</button>
      <button onClick={reset} aria-label="Reset memory" title="Reset memory"><RotateCcw/></button>
    </div>
    <div className="memory-note" role="status">
      <code key={code}>{code||base}</code>
      <p><Words text={note}/></p>
      {len===8 && <p>All eight drawing slots are full. Remove an item or reset the sketch to play again.</p>}
    </div>
  </div>
}
