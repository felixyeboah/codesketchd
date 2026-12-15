import {useState} from 'react'
import {RotateCcw} from 'lucide-react'
import '../web/boxModelLab.css'

type Mode = 'struct' | 'class' | 'record'

const modes: {id: Mode, label: string}[] = [
  {id: 'struct', label: 'struct (value copy)'},
  {id: 'class', label: 'class (shared ref)'},
  {id: 'record', label: 'record with (new copy)'},
]

export function ValueRefLab() {
  const [mode, setMode] = useState<Mode>('struct')
  const [bumps, setBumps] = useState(0)

  const original = mode === 'class' ? 2 + bumps : 2
  const copy = 2 + bumps

  const snippet = mode === 'struct'
    ? `struct Ticket { public int Cups; }\nvar a = new Ticket { Cups = 2 };\nvar b = a;          // copies the value\n${bumps ? `b.Cups += ${bumps};       // only b changes` : '// Press "Add cup to b" to test'}\nConsole.WriteLine($"{a.Cups}, {b.Cups}"); // ${original}, ${copy}`
    : mode === 'class'
    ? `class Ticket { public int Cups; }\nvar a = new Ticket { Cups = 2 };\nvar b = a;          // copies the reference\n${bumps ? `b.Cups += ${bumps};       // both a and b see it!` : '// Press "Add cup to b" to test'}\nConsole.WriteLine($"{a.Cups}, {b.Cups}"); // ${original}, ${copy}`
    : `record Ticket(int Cups);\nvar a = new Ticket(2);\nvar b = a with { Cups = ${copy} }; // fresh immutable copy\nConsole.WriteLine($"{a.Cups}, {b.Cups}"); // ${original}, ${copy}`

  return <section id="memory" tabIndex={-1}>
    <h2>Value types vs reference types</h2>
    <p>In C#, assigning <code>var b = a</code> copies either the <strong>actual data</strong> (for a <code>struct</code> or <code>int</code>) or the <strong>address pointing to a shared object</strong> (for a <code>class</code> or <code>List&lt;T&gt;</code>). Switch between the three types and add a cup to <code>b</code> to see whether <code>a</code> changes too.</p>
    <div className="box-lab dotted">
      <div className="box-controls">
        <div className="box-group">
          <span>Type kind</span>
          {modes.map(m => (
            <button key={m.id} aria-pressed={mode === m.id} onClick={() => {setMode(m.id); setBumps(0)}}>{m.label}</button>
          ))}
        </div>
        <div className="box-group">
          <span>Action</span>
          <button onClick={() => setBumps(n => Math.min(n + 1, 5))}>Add cup to b (+1)</button>
        </div>
        <button className="box-reset" onClick={() => {setMode('struct'); setBumps(0)}}><RotateCcw size={15}/>Reset</button>
      </div>
      <div className="box-readout">
        <pre>{snippet}</pre>
        <output>
          <strong>a.Cups = <code>{original}</code> · b.Cups = <code>{copy}</code></strong>{' '}
          {mode === 'struct'
            ? <>Because <code>Ticket</code> is a <code>struct</code> (value type), <code>a</code> and <code>b</code> each own a separate box. Updating <code>b</code> leaves <code>a</code> untouched at <code>2</code>.</>
            : mode === 'class'
            ? <>Because <code>Ticket</code> is a <code>class</code> (reference type), <code>a</code> and <code>b</code> both point to the same object on the heap. Updating <code>b.Cups</code> changes <code>a.Cups</code> to <code>{original}</code> too!</>
            : <>A <code>record</code> is a reference type, but <code>with</code> clones it into a brand-new object with the updated property—so <code>a</code> stays safely at <code>2</code> while <code>b</code> becomes <code>{copy}</code>.</>}
        </output>
      </div>
    </div>
    <p>Knowing the difference between value types (<code>int</code>, <code>decimal</code>, <code>struct</code>) and reference types (<code>class</code>, <code>List&lt;T&gt;</code>, arrays) explains why mutating a list inside a method affects the caller, while changing an <code>int</code> parameter does not.</p>
  </section>
}
