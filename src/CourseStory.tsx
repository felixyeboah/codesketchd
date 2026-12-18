import {useState} from 'react'
import {ArrowRight, Clock, Lightbulb, Minus, Plus, Rocket, Sparkles} from 'lucide-react'
import {useProgress} from './progress'
import {pad} from './course'
import {courseStories} from './courseStories'
import {Words} from './Sketch'
import './courseStory.css'

const sections = [
  {id:'history', title:'History', icon:Clock},
  {id:'gains', title:'Why learn it', icon:Sparkles},
  {id:'uses', title:'What you can build', icon:Rocket},
] as const

type Section = typeof sections[number]['id']

export function CourseStory() {
  const {language, name, chapters, chapterOrder, href} = useProgress()
  const story = courseStories[language]
  const [section, select] = useState<Section>('history')
  const [open, setOpen] = useState({history:0, gains:0, uses:0})
  const current = open[section]

  return <section className="wrap story-wrap" aria-labelledby="course-story-heading">
    <div className="story-intro">
      <span className="story-kicker">Before you start</span>
      <h2 id="course-story-heading">Meet {name}</h2>
      <p>{story.tagline}</p>
      <div className="story-nav" role="group" aria-label={`About ${name}`}>
        {sections.map(({id,title,icon:Icon}) =>
          <button key={id} aria-pressed={section===id} aria-controls="story-content" onClick={()=>select(id)}>
            <Icon size={17}/><span>{title}</span>
          </button>)}
      </div>
    </div>
    <div className="story-content" data-section={section} id="story-content">
      {section==='gains' && <div className="story-lead">
        <h3>{story.whyHeadline}</h3><p><Words text={story.whyBody}/></p>
      </div>}
      {story[section].map((item,i)=>{
        const expanded = i===current
        const id = `story-${section}-${i}`
        return <div className="story-entry" key={id}>
          <h3>
            <button aria-expanded={expanded} aria-controls={id} onClick={()=>setOpen({...open,[section]:expanded?-1:i})}>
              <span className="story-marker">{'year' in item?item.year:pad(i+1)}</span>
              <span>{item.title}</span>
              {expanded?<Minus size={18}/>:<Plus size={18}/>}
            </button>
          </h3>
          <div id={id} hidden={!expanded} className="story-body">
            {'year' in item ? <>
              <p><Words text={item.story}/></p>
              <aside><Lightbulb size={18}/><p><Words text={item.fact}/></p></aside>
            </> : <>
              <p><Words text={item.summary}/></p>
              <p><Words text={'example' in item?item.example:item.realWorld}/></p>
              {'chapters' in item && <div className="story-links">
                {item.chapters.map(n=>{
                  const chapter=chapters[n-1]
                  return chapter && <a key={n} href={href('chapter/'+n)}>
                    Ch {pad(chapterOrder.indexOf(n-1)+1)} · {chapter.title} <ArrowRight size={14}/>
                  </a>
                })}
              </div>}
            </>}
          </div>
        </div>
      })}
    </div>
  </section>
}
