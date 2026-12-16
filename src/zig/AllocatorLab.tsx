import {useState} from 'react'
import {RotateCcw} from 'lucide-react'
import '../web/boxModelLab.css'

type Mode = 'fixed' | 'arena' | 'gpa'

const modes: {id: Mode, label: string}[] = [
  {id: 'fixed', label: 'FixedBuffer (stack)'},
  {id: 'arena', label: 'ArenaAllocator (bulk)'},
  {id: 'gpa', label: 'GeneralPurpose (leak check)'},
]

export function AllocatorLab() {
  const [mode, setMode] = useState<Mode>('fixed')
  const [items, setItems] = useState(2)

  const bytes = items * 4
  const snippet = mode === 'fixed'
    ? `var buf: [64]u8 = undefined;\nvar fba = std.heap.FixedBufferAllocator.init(&buf);\nconst alloc = fba.allocator();\nconst cups = try alloc.alloc(i32, ${items}); // ${bytes} / 64 bytes on stack`
    : mode === 'arena'
    ? `var arena = std.heap.ArenaAllocator.init(backing);\ndefer arena.deinit(); // frees all ${items} allocations at once\nconst alloc = arena.allocator();\nconst cups = try alloc.alloc(i32, ${items}); // ${bytes} bytes in arena`
    : `var gpa = std.heap.GeneralPurposeAllocator(.{}){};\ndefer _ = gpa.deinit(); // reports leaks at scope exit\nconst alloc = gpa.allocator();\nconst cups = try alloc.alloc(i32, ${items});\ndefer alloc.free(cups); // returns ${bytes} bytes cleanly`

  return <section id="memory" tabIndex={-1}>
    <h2>Explicit allocators &amp; defer</h2>
    <p>Zig never hides heap allocations behind a global allocator. Every function that allocates takes a <code>std.mem.Allocator</code>, so you can swap a stack buffer, an arena, or a leak-checking allocator without changing your logic.</p>
    <div className="box-lab dotted">
      <div className="box-controls">
        <div className="box-group">
          <span>Allocator strategy</span>
          {modes.map(m => (
            <button key={m.id} aria-pressed={mode === m.id} onClick={() => setMode(m.id)}>{m.label}</button>
          ))}
        </div>
        <div className="box-group">
          <span>Slice size</span>
          <button onClick={() => setItems(n => n >= 8 ? 2 : n + 2)}>Grow slice (+2)</button>
        </div>
        <button className="box-reset" onClick={() => {setMode('fixed'); setItems(2)}}><RotateCcw size={15}/>Reset</button>
      </div>
      <div className="box-readout">
        <pre>{snippet}</pre>
        <output>
          <strong>Allocated: <code>{items}</code> × <code>i32</code> (<code>{bytes}</code> bytes)</strong>{' '}
          {mode === 'fixed'
            ? <>Zero syscalls: <code>FixedBufferAllocator</code> hands out slices straight from your 64-byte stack array and returns <code>error.OutOfMemory</code> if full.</>
            : mode === 'arena'
            ? <>Perfect for per-request work: allocate freely while handling an order, then one <code>defer arena.deinit()</code> reclaims everything in bulk.</>
            : <>Ideal for development and tests: pair each allocation with <code>defer alloc.free(...)</code> and <code>gpa.deinit()</code> verifies zero leaked bytes.</>}
        </output>
      </div>
    </div>
    <p>Because the allocator is just a parameter, the exact same data structures work on servers, CLI tools, and bare-metal microcontrollers.</p>
  </section>
}
