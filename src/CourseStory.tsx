import {useState} from 'react'
import {ArrowRight, CheckCircle2, Clock, Compass, Lightbulb, Rocket, Sparkles} from 'lucide-react'
import {useProgress} from './progress'
import {pad} from './course'
import {courseStories} from './courseStories'
import {Words} from './Sketch'
import './courseStory.css'
import {Mascot} from './Mascot'

type Tab = 'history' | 'why' | 'uses'

export function CourseStory() {
  const {language, name, mascot, chapters, chapterOrder, href} = useProgress()
  const story = courseStories[language]
  const [tab, setTab] = useState<Tab>('history')
  const [beatIndex, setBeatIndex] = useState(0)
  const [gainIndex, setGainIndex] = useState(0)
  const [useIndex, setUseIndex] = useState(0)

  const beat = story.history[beatIndex] ?? story.history[0]
  const gain = story.gains[gainIndex] ?? story.gains[0]
  const useCase = story.uses[useIndex] ?? story.uses[0]

  return <section className="wrap story-wrap" aria-labelledby="course-story-heading">
    <div className="story-card">
      <div className="story-top">
        <div className="story-intro">
          <span className="story-kicker"><Compass size={15}/>Before you start · Meet {name}</span>
          <h2 id="course-story-heading">{story.tagline}</h2>
        </div>
        <div className="story-tabs" role="tablist" aria-label={`About ${name}`}>
          <button role="tab" aria-selected={tab === 'history'} onClick={() => setTab('history')}><Clock size={15}/>History</button>
          <button role="tab" aria-selected={tab === 'why'} onClick={() => setTab('why')}><Sparkles size={15}/>Why learn it</button>
          <button role="tab" aria-selected={tab === 'uses'} onClick={() => setTab('uses')}><Rocket size={15}/>What you can build</button>
        </div>
      </div>

      {tab === 'history' && (
        <div className="story-panel" role="tabpanel">
          <div className="timeline-years" role="group" aria-label={`${name} history timeline`}>
            {story.history.map((item, i) => (
              <button key={item.year} aria-pressed={beatIndex === i} onClick={() => setBeatIndex(i)}>
                <b>{item.year}</b>
                <span>{item.title}</span>
              </button>
            ))}
          </div>
          <div className="story-detail" aria-live="polite">
            <div className="story-copy">
              <span className="story-year-tag">{beat.year}</span>
              <h3>{beat.title}</h3>
              <p><Words text={beat.story}/></p>
            </div>
            <aside className="fun-fact">
              <Mascot src={mascot}/>
              <div>
                <strong><Lightbulb size={15}/>Did you know?</strong>
                <p><Words text={beat.fact}/></p>
              </div>
            </aside>
          </div>
        </div>
      )}

      {tab === 'why' && (
        <div className="story-panel" role="tabpanel">
          <div className="why-lead">
            <h3>{story.whyHeadline}</h3>
            <p>{story.whyBody}</p>
          </div>
          <div className="gain-grid" role="group" aria-label={`What you will gain from ${name}`}>
            {story.gains.map((item, i) => (
              <button key={item.title} className="gain-card" aria-pressed={gainIndex === i} onClick={() => setGainIndex(i)}>
                <CheckCircle2 size={18}/>
                <div>
                  <strong>{item.title}</strong>
                  <span>{item.summary}</span>
                </div>
              </button>
            ))}
          </div>
          <div className="story-callout" aria-live="polite">
            <strong>What this unlocks: {gain.title}</strong>
            <p><Words text={gain.example}/></p>
          </div>
        </div>
      )}

      {tab === 'uses' && (
        <div className="story-panel" role="tabpanel">
          <div className="use-grid" role="group" aria-label={`What you can build with ${name}`}>
            {story.uses.map((item, i) => (
              <button key={item.title} className="use-card" aria-pressed={useIndex === i} onClick={() => setUseIndex(i)}>
                <strong>{item.title}</strong>
                <span>{item.summary}</span>
              </button>
            ))}
          </div>
          <div className="story-callout use-detail" aria-live="polite">
            <div>
              <strong>In the real world · {useCase.title}</strong>
              <p><Words text={useCase.realWorld}/></p>
            </div>
            <div className="use-chapters">
              <span>Chapters that teach this:</span>
              <div>
                {useCase.chapters.map(chNum => {
                  const chapter = chapters[chNum - 1]
                  if (!chapter) return null
                  const orderNum = chapterOrder.indexOf(chNum - 1) + 1
                  return <a key={chNum} href={href('chapter/' + chNum)}>
                    Ch {pad(orderNum)} · {chapter.title} <ArrowRight size={14}/>
                  </a>
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  </section>
}
