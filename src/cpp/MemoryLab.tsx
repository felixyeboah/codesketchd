import {useState} from 'react'
import {RotateCcw} from 'lucide-react'
import '../web/boxModelLab.css'

type Mode = 'value' | 'ref' | 'unique'

const modes: {id: Mode, label: string}[] = [
  {id: 'value', label: 'Value copy (stack)'},
  {id: 'ref', label: 'Reference (& alias)'},
  {id: 'unique', label: 'unique_ptr (move)'},
]

export function MemoryLab() {
  const [mode, setMode] = useState<Mode>('value')
  const [bumps, setBumps] = useState(0)

  const original = mode === 'ref' ? 2 + bumps : 2
  const copy = 2 + bumps

  const snippet = mode === 'value'
    ? `struct Ticket { int cups; };\nTicket a{2};\nTicket b = a;       // independent stack copy\n${bumps ? `b.cups += ${bumps};       // only b changes` : '// Press "Add cup to b" to test'}\nstd::cout << a.cups << ", " << b.cups; // ${original}, ${copy}`
    : mode === 'ref'
    ? `struct Ticket { int cups; };\nTicket a{2};\nTicket& b = a;      // alias to the same stack object\n${bumps ? `b.cups += ${bumps};       // updates a and b together!` : '// Press "Add cup to b" to test'}\nstd::cout << a.cups << ", " << b.cups; // ${original}, ${copy}`
    : `auto a = std::make_unique<Ticket>(2);\nauto b = std::move(a); // ownership moves; a is now nullptr\n${bumps ? `b->cups += ${bumps};      // b owns the heap Ticket` : '// Press "Add cup to b" to test'}\nstd::cout << (a == nullptr) << ", " << b->cups; // 1, ${copy}`

  return <section id="memory" tabIndex={-1}>
    <h2>Stack values, references &amp; unique ownership</h2>
    <p>In C++, you choose whether a variable holds a <strong>copy on the stack</strong>, a <strong>reference alias</strong> to an existing object, or a <strong>single-owner heap handle</strong> via <code>std::unique_ptr</code>. Switch modes and add a cup to <code>b</code> to see what happens to <code>a</code>.</p>
    <div className="box-lab dotted">
      <div className="box-controls">
        <div className="box-group">
          <span>Passing mode</span>
          {modes.map(m => (
            <button key={m.id} aria-pressed={mode === m.id} onClick={() => {setMode(m.id); setBumps(0)}}>{m.label}</button>
          ))}
        </div>
        <div className="box-group">
          <span>Action</span>
          <button onClick={() => setBumps(n => Math.min(n + 1, 5))}>Add cup to b (+1)</button>
        </div>
        <button className="box-reset" onClick={() => {setMode('value'); setBumps(0)}}><RotateCcw size={15}/>Reset</button>
      </div>
      <div className="box-readout">
        <pre>{snippet}</pre>
        <output>
          <strong>{mode === 'unique' ? <>a = <code>nullptr</code> · b-&gt;cups = <code>{copy}</code></> : <>a.cups = <code>{original}</code> · b.cups = <code>{copy}</code></>}</strong>{' '}
          {mode === 'value'
            ? <>C++ defaults to value semantics: <code>b</code> gets its own stack copy, so mutating <code>b</code> never touches <code>a</code>.</>
            : mode === 'ref'
            ? <><code>Ticket&amp; b = a</code> creates an alias with zero copy cost. Changing <code>b.cups</code> immediately changes <code>a.cups</code> to <code>{original}</code>.</>
            : <><code>std::move(a)</code> transfers heap ownership to <code>b</code> and sets <code>a</code> to <code>nullptr</code>. When <code>b</code> leaves scope, RAII frees the memory automatically.</>}
        </output>
      </div>
    </div>
    <p>Choosing between stack values, <code>const T&amp;</code> borrows, and <code>std::unique_ptr&lt;T&gt;</code> gives you zero-overhead speed without manual <code>delete</code> calls.</p>
  </section>
}
