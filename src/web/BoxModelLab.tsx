import {useState} from 'react'
import {RotateCcw} from 'lucide-react'
import './boxModelLab.css'

export function BoxModelLab(){
  const [borderBox,setBorderBox]=useState(false)
  const [padding,setPadding]=useState(16)
  const [border,setBorder]=useState(4)
  const [margin,setMargin]=useState(12)
  const declared=200
  const renderedWidth=borderBox?declared:declared+padding*2+border*2
  const contentWidth=borderBox?declared-padding*2-border*2:declared
  return <section id="memory" tabIndex={-1}>
    <h2>Inside a CSS box</h2>
    <p>Every HTML element is a rectangle made of four layers: content, padding, border and margin. Switch <code>box-sizing</code> and change the layers to see why <code>width: 200px</code> behaves so differently.</p>
    <div className="box-lab dotted">
      <div className="box-stage">
        <div className="layer-margin" style={{padding:margin}}>
          <span className="layer-tag">margin · {margin}px</span>
          <div className="layer-border" style={{borderWidth:border}}>
            <div className="layer-padding" style={{padding}}>
              <span className="layer-tag pad-tag">padding · {padding}px</span>
              <div className="layer-content">
                <strong>Tea card</strong>
                <small>content {contentWidth}px</small>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="box-readout">
        <pre>{`.card {\n  box-sizing: ${borderBox?'border-box':'content-box'};\n  width: ${declared}px;\n  padding: ${padding}px;\n  border: ${border}px solid #182028;\n  margin: ${margin}px;\n}`}</pre>
        <output>
          <strong>Visible box width → {renderedWidth}px</strong>{' '}
          {borderBox
            ? `With border-box, padding (${padding*2}px) and border (${border*2}px) fit inside 200px, leaving ${contentWidth}px for content.`
            : `With content-box, padding (${padding*2}px) and border (${border*2}px) add onto 200px, pushing the box to ${renderedWidth}px.`}
        </output>
      </div>
      <div className="box-controls">
        <div className="box-group">
          <span>box-sizing</span>
          <button aria-pressed={!borderBox} onClick={()=>setBorderBox(false)}>content-box</button>
          <button aria-pressed={borderBox} onClick={()=>setBorderBox(true)}>border-box</button>
        </div>
        <div className="box-group">
          <span>padding</span>
          {[0,16,28].map(v=><button key={v} aria-pressed={padding===v} onClick={()=>setPadding(v)}>{v}px</button>)}
        </div>
        <div className="box-group">
          <span>border</span>
          {[0,4,8].map(v=><button key={v} aria-pressed={border===v} onClick={()=>setBorder(v)}>{v}px</button>)}
        </div>
        <div className="box-group">
          <span>margin</span>
          {[0,12,24].map(v=><button key={v} aria-pressed={margin===v} onClick={()=>setMargin(v)}>{v}px</button>)}
        </div>
        <button className="box-reset" onClick={()=>{setBorderBox(false);setPadding(16);setBorder(4);setMargin(12)}}><RotateCcw size={15}/>Reset box</button>
      </div>
    </div>
    <p>Margin sits outside the border, so it pushes neighboring boxes away without changing the visible width of the card itself. Most stylesheets start with <code>* {'{'} box-sizing: border-box; {'}'}</code> so every width stays predictable.</p>
  </section>
}
