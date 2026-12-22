import {useMemo} from 'react'
import {Combobox} from '@base-ui/react/combobox'
import {Check, ChevronsUpDown, Search} from 'lucide-react'
import {useProgress} from './progress'
import {pad} from './route'
import type {Entry} from './syllabus'
import './example-picker.css'

type Group = {label:string, items:Entry[]}

export default function ExamplePicker({current,change}:{current:Entry,change:(entry:Entry)=>void}){
  const {chapters,chapterOrder,chapterLessons}=useProgress()
  const groups = useMemo(()=>chapterOrder.map((chapter,i)=>({
    label:pad(i+1)+' · '+chapters[chapter].title, items:chapterLessons(chapter)
  })),[chapters,chapterOrder,chapterLessons])
  const number=(item:Entry)=>(chapterOrder.indexOf(item.chapter)+1)+'.'+(item.index+1)
  return <div className="example-picker">
    <Combobox.Root<Entry> items={groups} value={current} autoHighlight
      itemToStringLabel={item=>item.title} itemToStringValue={item=>item.id}
      filter={(item,query)=>{
        const search=[item.title,chapters[item.chapter].title].join(' ').toLowerCase()
        return query.trim().toLowerCase().split(/\s+/).every(word=>number(item).startsWith(word)||search.includes(word))
      }}
      onValueChange={item=>{if(item && item!==current)change(item)}}>
      <Combobox.Label>Example</Combobox.Label>
      <Combobox.Trigger className="example-trigger" aria-label={'Choose example, '+current.title}>
        <span className="example-id">{number(current)}</span>
        <span>{current.title}</span><ChevronsUpDown size={19}/>
      </Combobox.Trigger>
      <Combobox.Portal>
        <Combobox.Positioner className="example-position" sideOffset={8}>
          <Combobox.Popup className="example-menu">
            <div className="example-search"><Search size={18}/>
              <Combobox.Input aria-label="Find an example" placeholder="Search lessons or chapters…" />
            </div>
            <Combobox.Empty className="example-empty">No matches. Try a topic or lesson number.</Combobox.Empty>
            <Combobox.List className="example-list">
              {(group:Group)=><Combobox.Group key={group.label} items={group.items}>
                <Combobox.GroupLabel className="example-chapter">{group.label}</Combobox.GroupLabel>
                <Combobox.Collection>{(item:Entry)=>
                  <Combobox.Item key={item.id} value={item} className="example-choice">
                    <span className="example-id">{number(item)}</span>{item.title}
                    <Combobox.ItemIndicator><Check size={18}/></Combobox.ItemIndicator>
                  </Combobox.Item>
                }</Combobox.Collection>
              </Combobox.Group>}
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
  </div>
}
