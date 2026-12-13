import {useState} from 'react'
import {ArrowLeft, ArrowRight, Check, Coffee, Database, ReceiptText, RotateCcw, X} from 'lucide-react'
import {useProgress} from '../progress'
import {projectFiles} from './files'
import {Command} from './Workbench'
import {extraPython,pythonTrace} from './python'
import './storageLab.css'

function receiptTrace(go:boolean) {
  const test=go?'internal/orders/orders_test.go':'tests/orders.rs'
  const rule=go?'internal/orders/orders.go':'src/lib.rs'
  const memory=go?'internal/orders/memory.go':'src/memory.rs'
  return [
    {
      file:test, anchor:go?'repo := &Memory':'let mut repo',
      title:'Open an empty drawer',
      why:go?'&Memory{} creates a store and gives the test its address. Its rows slice starts with length zero. The next test will get its own drawer, so it can run first or last.':
        'Memory::default() creates a store with an empty vector. The binding is mutable because we’ll lend it to code that adds a receipt. Every test gets its own store.',
    },
    {
      file:test, anchor:go?'id := Place':'let id = place',
      title:'Order two cups',
      why:go?'The test passes the store, 2 cups and 250 cents per cup. Pause at the call. We still need a receipt number before the assignment to id can finish.':
        'The test lends the store with &mut repo, then passes 2 cups and 250 cents per cup. The test must wait for place to return before it can use the store again.',
    },
    {
      file:rule, anchor:go?'order := Order':'total: cups',
      title:'Do the café maths',
      why:'Order groups the cup count and the total into one value. Two times 250 is 500 cents. The price rule belongs here so the terminal, a web page and a future mobile app can all use the same calculation. The drawer is still empty.',
    },
    {
      file:rule, anchor:go?'return repo.Save':'repo.save(order)',
      title:'Pass the bill to storage',
      why:go?'Place asks for a Repository. The test supplied a *Memory, so this call runs its Save method. That method receives a copy of the order. It never needs to know the price per cup.':
        'The repository supplied by this test is a Memory. Rust picks its implementation of save. Passing the order by value hands it over to storage. The pricing code no longer owns it.',
    },
    {
      file:memory, anchor:go?'m.rows = append':'self.rows.push',
      title:'Store the first receipt',
      why:go?'append returns the updated slice. Assigning it back through the pointer receiver updates the caller’s store, even if Go needed more space for the slice. The first receipt occupies slot 0.':
        'push moves the order into the vector at slot 0. The method has a mutable borrow of the store, so it can grow the vector. The test will still own the store when this call ends.',
    },
    {
      file:memory, anchor:go?'return len(m.rows)':'self.rows.len()',
      title:'Hand back ticket #1',
      why:'The drawer now holds one receipt. Its length travels back through the pricing function to the waiting test. This gives us a unique ticket only because we always add at the end and never remove an order.',
    },
    {
      file:test, anchor:go?'order, found :=':'let order = repo.find',
      title:'Ask for that exact ticket',
      why:go?'The test has the number 1. It asks the same store for the order. Find returns a pair so the caller can check whether the receipt exists even if its total is zero.':
        'The test can now borrow the store for reading. If find returns None, expect will stop this test with “missing receipt”. We’ll follow the successful lookup.',
    },
    {
      file:memory, anchor:go?'return m.rows[id-1]':'self.rows.get',
      title:'Turn the ticket into a slot',
      why:go?'The guard above refuses IDs below 1 or beyond the last row. Ticket 1 is valid. Subtracting one selects slot 0. Find returns a copy of that receipt and true.':
        'checked_sub(1) changes ticket 1 to slot 0. A zero ticket would make the ? return None early. get also returns None for a slot past the end. Here it gives us a reference to the first order.',
    },
    {
      file:test, anchor:go?'if !found':'assert_eq!',
      title:'Check against the promise',
      why:go?'found is true and the receipt total is exactly 500. Both failure conditions are false, so the test passes. Writing 500 explicitly gives us an independent check on the calculation.':
        'assert_eq! compares the stored total to the 500 cents we expected. It passes. Writing 500 explicitly gives us an independent check on the calculation.',
    },
  ]
}

function ReceiptTrace({go}:{go:boolean}){
  const [step,move]=useState(0)
  const {language}=useProgress()
  const frames=language==='python'?pythonTrace:receiptTrace(go)
  const {anchor,file,title,why}=frames[step]
  const lines=projectFiles(language)[file].trimEnd().split('\n')
  const active=lines.findIndex(line=>line.includes(anchor))
  const start=Math.max(0,Math.min(active-1,lines.length-3))
  const last=step===frames.length-1
  return <div className="receipt-trace">
    <div className="receipt-tools">
      <button aria-label="Previous receipt step" onClick={()=>move(step-1)} disabled={!step}><ArrowLeft size={18}/></button>
      <span>{step+1} of {frames.length}</span>
      <button className="trace-next" onClick={()=>move(last?0:step+1)}>
        {last?<>Replay <RotateCcw size={17}/></>:<>Next step <ArrowRight size={17}/></>}
      </button>
    </div>
    <div className="receipt-index" role="group" aria-label="Jump to a receipt step">
      {frames.map((frame,i)=><button key={frame.title} aria-label={(i+1)+' · '+frame.title} title={frame.title}
        aria-current={step===i?'step':undefined} data-done={i<step} onClick={()=>move(i)}/>)}
    </div>
    <div className="receipt-state dotted">
      <span data-active={step>=1 && step<4}><Coffee/>Order<b>{step===0?'Waiting':step===1?'2 × 250':'500 cents'}</b></span>
      <span data-active={step===4 || step===7}><Database/>Memory<b>{step<4?'Empty':'[0] 500¢'}</b></span>
      <span data-active={step===5 || step===6 || last}><ReceiptText/>Ticket<b>{last?'#1 ✓':step>=5?'#1':'—'}</b></span>
    </div>
    <div className="receipt-source">
      <strong>{file}</strong>
      {lines.slice(start,start+3).map((line,i)=><div key={i} data-current={start+i===active}>
        <span>{start+i+1}</span>{line}
      </div>)}
    </div>
    <div className="receipt-caption" aria-live="polite" aria-atomic="true">
      <h3>{title}</h3><p>{why}</p>
    </div>
  </div>
}

const extraGo=`func TestTwoOrders(t *testing.T) {
    repo := &Memory{}
    first := Place(repo, 2, 250)
    second := Place(repo, 1, 300)
    if first == second {
        t.Fatal("reused a ticket")
    }
    a, okA := repo.Find(first)
    b, okB := repo.Find(second)
    if !okA || !okB || a.Total != 500 || b.Total != 300 {
        t.Fatalf("wanted 500 then 300, got %v and %v", a, b)
    }
}`
const extraRust=`#[test]
fn two_orders() {
    let mut repo = Memory::default();
    let first = place(&mut repo, 2, 250);
    let second = place(&mut repo, 1, 300);
    assert_ne!(first, second);
    assert_eq!(repo.find(first).unwrap().total, 500);
    assert_eq!(repo.find(second).unwrap().total, 300);
}`

function LookupBug({go}:{go:boolean}){
  const [latest,setLatest]=useState(true)
  const [extra,addTest]=useState(false)
  const [ticket,find]=useState(1)
  const rows=[500,300]
  const index=latest?rows.length-1:ticket-1
  const result=rows[index]
  const failed=result!==rows[ticket-1]
  const python=useProgress().language==='python'
  const returnsLatest=python?'return self.rows[-1]':go?'return m.rows[len(m.rows)-1], true':'self.rows.last()'
  const returnsMatch=python?'return self.rows[ticket - 1]':go?'return m.rows[id-1], true':'self.rows.get(id.checked_sub(1)?)'
  const checks=[
    {label:'Ask an empty drawer for #1',pass:true},
    {label:'Save one order, then read it',pass:true},
    {label:'Save two orders, then check both',pass:!latest},
  ].slice(0,extra?3:2)
  return <>
    <h2>Both tests pass. Whose tea is this?</h2>
    <p>Ama pays 500 cents for two teas. Jo arrives later and pays 300 cents for a special blend. Ama asks for her bill. The clerk hands her Jo’s. How did a program that passed both tests get this wrong?</p>
    <p>Try both tickets below. This sketch starts with a deliberately broken lookup. The download keeps the working version.</p>
    <div className="receipt-bug">
      <div className="receipt-choice dotted">
        {rows.map((amount,i)=><button key={amount} onClick={()=>find(i+1)} aria-pressed={ticket===i+1}>
          <b>{i?'Jo':'Ama'} · #{i+1}</b> {amount} cents
        </button>)}
      </div>
      <output className="receipt-result">
        {failed?<X size={20}/>:<Check size={20}/>}
        Ticket #{ticket} gets {result} cents. {failed?'That’s Jo’s bill!':'Right bill.'}
      </output>
      <div className="receipt-checks">
        <span className="chapter-num">Simulated tests · {checks.filter(c=>c.pass).length} of {checks.length} pass</span>
        {checks.map(({label,pass})=><div key={label}>{label}<b data-pass={pass}>{pass?'Pass':'Fail'}</b></div>)}
        <button className="button" aria-pressed={extra} onClick={()=>addTest(!extra)}>{extra?'Remove the third test':'Add a two-order test'}</button>
      </div>
      <div className="receipt-patch">
        <h3>Choose the lookup line</h3>
        {[returnsLatest,returnsMatch].map((line,i)=>
          <button key={line} aria-pressed={latest===(i===0)} onClick={()=>setLatest(i===0)}>{line}</button>)}
        <div aria-live="polite">
          {latest?extra?'The new test catches the bug. Asking for #1 returns the last order, worth 300 cents. Try the line that uses the ticket number.':'With just one receipt, the first is also the last. An empty drawer has no receipt to mix up. Add a test where the difference matters.':
            extra?'All three tests pass. The lookup uses the ticket number. Pricing and saving stayed exactly the same. Switch back to the broken line to prove the test catches it.':'The lookup now uses the ticket number. Both original tests passed with the bug too. Add a third test, then switch back to see why that matters.'}
        </div>
      </div>
    </div>
    <p>A useful test can tell a correct solution from a plausible mistake. When a customer reports a bug, first write a small test that recreates it. Watch it fail, fix the cause, then keep the test to catch the same mistake later. This is a <b>regression test</b>.</p>
    <details>
      <summary>Try the third test in your project</summary>
      <p>First try writing your own. Then compare it with this example. Add the {python?'method inside TestOrders after the other methods':'function below the other tests'} in <code>{python?'tests/test_orders.py':go?'internal/orders/orders_test.go':'tests/orders.rs'}</code>.</p>
      <Command label="Two different receipts">{python?extraPython:go?extraGo:extraRust}</Command>
      <p>{python?'Keep the indentation of def aligned with the other two tests. The first assertion checks that the IDs differ. The next two check that looking up each ID returns the right bill.':go?'Each lookup reports whether it succeeded. A missing receipt fails the test even if an amount happens to match.':'unwrap makes a missing order fail the test immediately. A missing receipt is a bug in this test because we just saved both. In the café, an unknown ticket is ordinary and the caller should handle None.'}</p>
      <p>Run <code>{python?'python3 -m unittest discover -s tests -v':go?'go test ./...':'cargo test'}</code> from the project root. To reproduce the failure, open <code>{python?'cafe/memory.py':go?'internal/orders/memory.go':'src/memory.rs'}</code>, replace <code>{returnsMatch}</code> with <code>{returnsLatest}</code> and run again. Restore the original line and confirm all three pass.</p>
    </details>
  </>
}

export default function StorageLab(){
  const {language}=useProgress()
  const go=language==='go'
  return <>
    <h2>Follow one receipt through the code</h2>
    <p>Open the test called <code>{language==='python'?'test_receipt':go?'TestPlace':'saves_a_receipt'}</code> in the project or follow along here. The test plays the customer. The pricing function works out the bill. The memory store keeps the receipt. Step through the highlighted lines and watch when the ticket number appears.</p>
    <ReceiptTrace go={go}/>
    <p>Why split a tiny program across three files? Imagine the café offers a discount tomorrow. You can change the price calculation and its tests while the drawer still saves any total it receives. If you later change the drawer, the same test can check the customer still gets the right bill.</p>
    <LookupBug go={go}/>
  </>
}
