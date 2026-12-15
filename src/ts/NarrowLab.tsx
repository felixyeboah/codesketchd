import {useState} from 'react'
import {Check, RotateCcw} from 'lucide-react'
import '../web/boxModelLab.css'

type InputSample = {label: string, code: string, kind: 'null' | 'number' | 'string', result: string}
const samples: InputSample[] = [
  {label: '"Mint Tea"', code: '"Mint Tea"', kind: 'string', result: 'Serving MINT TEA'},
  {label: '250', code: '250', kind: 'number', result: 'Price: 250 cents'},
  {label: 'null', code: 'null', kind: 'null', result: 'No order yet'},
]

export function NarrowLab() {
  const [sampleIdx, setSample] = useState(0)
  const [guardNull, setGuardNull] = useState(false)
  const [guardNum, setGuardNum] = useState(false)
  const sample = samples[sampleIdx]

  const remaining: string[] = ['string', 'number', 'null']
    .filter(t => !(guardNull && t === 'null'))
    .filter(t => !(guardNum && t === 'number'))

  const safeToUpper = remaining.length === 1 && remaining[0] === 'string'

  return <section id="memory" tabIndex={-1}>
    <h2>Watch TypeScript narrow a union</h2>
    <p>When a parameter has type <code>string | number | null</code>, TypeScript only lets you use operations safe for <em>every</em> possible type. Turn on each runtime check to watch the union shrink until <code>.toUpperCase()</code> becomes safe.</p>
    <div className="box-lab dotted">
      <div className="box-controls">
        <div className="box-group">
          <span>Sample input</span>
          {samples.map((s, i) => <button key={s.label} aria-pressed={sampleIdx === i} onClick={() => setSample(i)}>{s.label}</button>)}
        </div>
        <div className="box-group">
          <span>Type guards</span>
          <button aria-pressed={guardNull} onClick={() => setGuardNull(!guardNull)}>if (input === null) return</button>
          <button aria-pressed={guardNum} onClick={() => setGuardNum(!guardNum)}>if (typeof input === "number") return</button>
        </div>
        <button className="box-reset" onClick={() => {setSample(0); setGuardNull(false); setGuardNum(false)}}><RotateCcw size={15}/>Reset</button>
      </div>
      <div className="box-readout">
        <pre>{`function serve(input: string | number | null): string {\n${guardNull ? '  if (input === null) return "No order yet";\n' : ''}${guardNum ? '  if (typeof input === "number") return `Price: ${input} cents`;\n' : ''}  // Type of input here: ${remaining.join(' | ')}\n  return "Serving " + input.toUpperCase();\n}`}</pre>
        <output>
          <strong>Type at final line → <code>{remaining.join(' | ')}</code></strong>{' '}
          {safeToUpper
            ? <><Check size={15} style={{display:'inline',verticalAlign:'-2px'}}/> Safe! Only <code>string</code> remains, so <code>.toUpperCase()</code> compiles cleanly. Input <code>{sample.code}</code> produces <code>{sample.result}</code>.</>
            : <>TypeScript rejects <code>input.toUpperCase()</code> because <code>input</code> could still be <code>{remaining.filter(t => t !== 'string').join(' or ')}</code>.</>}
        </output>
      </div>
    </div>
    <p>Type narrowing is how TypeScript turns everyday JavaScript <code>if</code> checks into compile-time proof—zero extra runtime cost, zero surprise <code>TypeError: Cannot read properties of null</code> crashes.</p>
  </section>
}
