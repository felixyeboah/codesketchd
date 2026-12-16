import {useProgress} from '../progress'
import Editor from '../Editor'
import {ListLab} from '../python/ListLab'
import {BoxModelLab} from '../web/BoxModelLab'
import {RefLab} from '../js/RefLab'
import {NarrowLab} from '../ts/NarrowLab'
import {ValueRefLab} from '../csharp/ValueRefLab'
import {MemoryLab} from '../cpp/MemoryLab'
import {AllocatorLab} from '../zig/AllocatorLab'
import {Memory} from './Memory'
import {labs} from './labs'
import {Repair} from './Repair'

export function Collections(){
  const {language}=useProgress()
  const rust=language==='rust'
  if(language==='html-css')return <BoxModelLab/>
  if(language==='javascript')return <RefLab/>
  if(language==='typescript')return <NarrowLab/>
  if(language==='csharp')return <ValueRefLab/>
  if(language==='cpp')return <MemoryLab/>
  if(language==='zig')return <AllocatorLab/>
  if(language==='python')return <ListLab/>
  const samples=labs[language]
  return <>
    {rust && <section>
      <h2>How does Rust know what fits?</h2>
      <p>A playlist can grow as people request songs. An array has a fixed length in its type. A vector lets you decide the length as you go. One rule makes the trick work. Every slot must hold the same type of value.</p>
      <p>Our playlist uses <code>vec!</code> to start with titles. The exclamation mark signals a macro. Rust expands that shorthand into code that builds the vector. What if we start with no titles at all?</p>
      <Repair broken={labs.rust.typeError} fixed={labs.rust.typeFixed}
        cause="Look for E0282. The compiler sees a vector of something, but taking the length works for every element type. There is no clue to fill the gap. Try spelling it out with `let queue: Vec<String> = Vec::new();` or see how a later push can tell Rust the type."/>
      <p>In the fix, the compiler sees the <code>String</code> passed to <code>push</code> and works backwards to infer <code>Vec&lt;String&gt;</code>. The vector takes ownership of the string. Try printing <code>song</code> after pushing it. The name is no longer yours to use, even though its text is still in the queue.</p>
      <p>Compare this with the original playlist. Its elements are borrowed text references of type <code>&amp;str</code>. Copying one of those references gives you another way to read the title without copying the text.</p>
    </section>}
    <section id="memory" tabIndex={-1}>
      <h2>{rust?'Inside a vector':'Inside a slice'}</h2>
      <p>Imagine a sound engineer queuing beats in numbered slots. The computer needs three facts to find them. A <strong>pointer</strong> locates the first slot. <strong>Length</strong> counts the beats you can play now. <strong>Capacity</strong> counts the slots available before growth is necessary.</p>
      {rust?<p>Picture the small handle for a local <code>Vec&lt;i32&gt;</code> on the stack, where a function keeps local work. Its numbers sit side by side in separately allocated memory called the heap. An empty <code>Vec::new()</code> of these numbers starts with no allocation. Dropping the vector drops its live elements and frees its allocation.</p>
      :<p>A slice is a small description of a window into a backing array. The compiler decides where storage can live. Even when a local array needs to survive its function, the slices that refer to it remain valid. One slice can keep a whole large array alive long after you stop using most of it.</p>}
      <p>{rust?'Choose Borrow first, then Push. Read the borrowed value and try Push again.':'Choose Keep old, then Remove first. Compare the two views. Append twice to cross the capacity boundary.'}</p>
      <Memory/>
      <p>The drawing uses letters for storage locations and doubles the space when full. This is one possible run, with a limit of eight slots for the drawing. <strong>The growth factor is not a promise.</strong> {rust?'An allocator may even grow the space in place.':'Go must use another backing array if the result exceeds the old capacity.'}</p>
      <h2>Why reserve empty space?</h2>
      <p>Start with room for three beats and add seven. Before pressing Run, predict the first line where the second number changes. Then reserve seven slots instead. Do the numbers on the left change too?</p>
      <Editor lesson={samples.reserve}/>
      <p>Adding the fourth beat forces growth. The next capacity depends on the implementation. Moving a large row costs time, but leaving spare slots makes the next few additions cheap. With geometric growth the cost spread across many additions is roughly constant per addition. That average across a sequence is called <strong>amortized cost</strong>.</p>
    </section>
    <section>
      <h2>When the listener asks for a missing track</h2>
      <p>Index zero means “move zero slots from the start.” So the final valid index of a two-song queue is one. Directly indexing position two would panic, even if spare capacity exists. What should a music player do when the last song ends?</p>
      <Editor lesson={samples.lookup}/>
      {rust?<p>For an ordinary index, <code>get</code> returns <code>Some</code> holding a reference if the song exists. Otherwise it returns <code>None</code>. The two match arms turn those possibilities into different messages. Try replacing the loop inputs with <code>[1, 4, 0]</code>. A missing song does not stop the next request.</p>
      :<p>The check rejects both negative positions and positions at or beyond the length. The <code>continue</code> skips the unsafe read for this request. Try <code>[]int{'{'}1, -1, 0{'}'}</code>. A bad request leaves the next one free to succeed.</p>}
    </section>
    {rust ? <>
      <section id="repair" tabIndex={-1}>
        <h2>Why can’t I push while looking?</h2>
        <p>Take a reference to the first beat. Adding a beat could move the entire buffer, leaving a reference pointing into yesterday’s storage. Rust checks for a conflicting loan before any of these instructions run.</p>
        <Repair broken={labs.rust.borrowError} fixed={labs.rust.borrowFixed}
          cause="E0502 connects three places. Line 3 borrows a slot. Line 4 needs exclusive access to the vector. Line 5 still needs the first borrow, so the two uses overlap. Even reserving extra space cannot make the call legal. The signature of push requires exclusive access."/>
        <p>The fix copies a small integer. That independent value needs no loan. Another way out is to print the reference <em>before</em> the push, so the reference has no later use. For a large value, finishing the read first can save a costly clone.</p>
      </section>
      <section>
        <h2>Three loops, three different promises</h2>
        <p>Imagine listening to the playlist, remixing it, then handing it over to a DJ. Look at the expression after each <code>in</code>. It decides what the loop can do.</p>
        <Editor lesson={labs.rust.loops}/>
        <ol>
          <li><code>&amp;beats</code> lends each number for reading. The loop leaves the collection untouched.</li>
          <li><code>&amp;mut beats</code> lends one slot at a time for editing. The star in <code>*n</code> reaches the number in that slot.</li>
          <li><code>beats</code> gives the vector to its consuming iterator. Each turn receives an owned number. Try printing <code>beats.len()</code> after this loop. E0382 points back to the move, even though integers themselves are easy to copy.</li>
        </ol>
      </section>
    </> : <section id="repair" tabIndex={-1}>
      <h2>Who replaced the last song?</h2>
      <p>Someone sent a two-track preview of a three-track album. A listener appended a bonus. The album changed too. Run this small mystery, then check the two slice bounds.</p>
      <Repair broken={labs.go.overlap} fixed={labs.go.limit}
        cause="The preview starts at zero and ends before slot two. Its capacity still reaches through the third track. The append writes there, overwriting 30. Try changing the second bound into a full slice expression that limits capacity."/>
      <p>In <code>tracks[:2:2]</code> the last number caps the window at two slots. The next append must use new storage. This only protects you against growth through the original window. A write to <code>preview[0]</code> before the append would still reach the album. For an independent copy from the start, use <code>slices.Clone</code> for this list of integers.</p>
      <p>When you call <code>append</code>, always keep its result. The function receives a copy of the slice description. It can write values through that copy, but only the returned description knows the updated length and potentially the new address.</p>
    </section>}
    <section>
      <h2>The cost of skipping a song</h2>
      <p>Removing the last song only shortens the live row. Remove one from the middle and its neighbors must close the hole. Use the drawing above to compare adding at the end with inserting at the front.</p>
      <Editor lesson={samples.shift}/>
      {rust?<p>Sorting puts 30 at index one. Removing it slides 40 left. Inserting 5 at zero slides every remaining item right. The final search compares values until it finds a match. If order does not matter, try <code>swap_remove</code> on a longer queue. It fills the gap with the last item. For frequent changes at both ends, explore <code>VecDeque</code>.</p>
      :<p>The overlapping <code>copy</code> moves 30 and 40 one slot left. Look for two copies of 40 before the final reslice. For elements holding references, a stale last slot can retain unwanted memory. Modern Go’s <code>slices.Delete</code> handles the shift and clears the obsolete tail. Keep its returned slice.</p>}
      <a className="source" href={rust?'https://doc.rust-lang.org/std/vec/struct.Vec.html#guarantees':'https://go.dev/ref/spec#Appending_and_copying_slices'} target="_blank" rel="noreferrer">{rust?'Rust’s vector guarantees':'Go’s rules for append and copy'} ↗</a>
    </section>
  </>
}
