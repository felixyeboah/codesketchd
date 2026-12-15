import {useState} from 'react'
import {RotateCcw, ShoppingBasket} from 'lucide-react'
import '../python/listLab.css'

const actions = ['copy = order', 'copy = [...order]', 'copy.push("bun")', 'copy = ["cake"]', 'order.push("mint")']

function trays(history: number[]) {
  const order = ['tea']
  let copy = order
  for (const step of history) {
    if (step === 0) copy = order
    if (step === 1) copy = [...order]
    if (step === 2) copy.push('bun')
    if (step === 3) copy = ['cake']
    if (step === 4) order.push('mint')
  }
  return {order, copy}
}

function Tray({label, items}: {label: string, items: string[]}) {
  return <div className="list-bag">
    <ShoppingBasket size={32}/><b>{label}</b>
    <div>{items.map((item, i) => <span key={i}>{item}</span>)}</div>
  </div>
}

export function RefLab() {
  const [history, set] = useState<number[]>([])
  const {order, copy} = trays(history)
  const shared = order === copy
  const explanations = [
    'copy points straight back at order’s array—no new array was created.',
    'The spread syntax [...order] creates a brand-new outer array with the same items.',
    shared ? 'Pushing onto copy changed the shared array, so order sees "bun" too!' : 'Only copy got "bun". order stayed untouched because they are separate arrays.',
    'Reassigning copy points it at a fresh ["cake"] array, leaving order alone.',
    shared ? 'Both order and copy see "mint" because both variables still reference one array.' : 'Only order got "mint"—the two arrays are independent.',
  ]
  return <section id="memory" tabIndex={-1}>
    <h2>Two variables, one array?</h2>
    <p>In JavaScript, assigning an array copies its <strong>reference</strong>, not its items. Try pushing a bun before and after using spread syntax <code>[...order]</code>.</p>
    <div className="list-lab dotted">
      <div className="basket-shelf">
        <Tray label={shared ? 'order + copy' : 'order'} items={order}/>
        {!shared && <Tray label="copy" items={copy}/>}
      </div>
      <pre>{['const order = ["tea"];', 'let copy = order;', ...history.map(i => actions[i] + ';')].join('\n')}</pre>
      <div className="list-choices">{actions.map((line, i) =>
        <button key={line} disabled={history.length >= 8} onClick={() => set([...history, i])}>{line}</button>)}</div>
      <output><strong>order === copy → {shared ? 'true' : 'false'}</strong> {history.length ? explanations[history[history.length - 1]] : 'Both names hold a reference to the exact same array in memory.'}</output>
      <div className="list-choices">
        <button disabled={!history.length} onClick={() => set(history.slice(0, -1))}>Undo</button>
        <button onClick={() => set([])}><RotateCcw size={15}/>Reset trays</button>
      </div>
    </div>
    <p>Use <code>[...arr]</code> (or <code>arr.slice()</code>) to make a shallow copy of an array, and <code>{'{...obj}'}</code> for a shallow copy of an object. For deeply nested data, JavaScript provides <code>structuredClone(value)</code>.</p>
  </section>
}
