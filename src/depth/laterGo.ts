// A mechanism, a mistake to diagnose and a prediction for each example.
export const laterGo: Record<string, [string,string,string,string,string]> = {
  '9.1': [
    'Why does the till hand back two values?',
    'Imagine two shoppers leaving with empty pockets. One spent exactly five coins. The other came up short and left without a purchase. The number `0` fits both stories. Go gives the caller a second slot, `err`, for the outcome. Each `return` fills both slots in one step. The caller decides what to do with the pair.',
    'Printing `err` leaves the rest of `main` free to run. Remove the early `return` and the till announces change even after refusing the purchase. Keep that exit so only a successful sale reaches the receipt.',
    'A sale cuts the price to three. If you change only `coins < 5` to `coins < 3`, what happens to `buy(3)`?',
    'It prints `change -2`. The check accepts three coins, but the subtraction still charges five. Give the price one name and use it in both places.'
  ],
  '9.2': [
    'How can Go recognize an error wearing a disguise?',
    'Think of a ticket inside an envelope. The envelope says which show went wrong. Inside sits the original `ErrFull` value. The `%w` instruction gives the outer error an `Unwrap` method that can reveal what it holds. Here `errors.Is` checks the envelope, follows that link and finds the same error value that the ticket desk created.',
    'Calling `errors.New("sold out")` twice makes two distinct errors, even with identical spelling. Comparing a fresh one against the wrapped error will fail. Create the shared value once and use that same value for both wrapping and checking.',
    'Wrap `err` again with `fmt.Errorf("box office: %w", err)`. Can the desk still detect a full house?',
    'Yes. Both wrappers preserve the link, so `errors.Is` can reach `ErrFull` through two layers. The extra words help the reader without changing the cause.'
  ],
  '9.3': [
    'How does a sentence turn back into a seat count?',
    'The count never leaves the program. A value of type `Seats` carries the number in a field and satisfies Go’s `error` interface because it has an `Error() string` method. Printing asks for that sentence. Meanwhile `errors.As` searches the wrapped values for a compatible type and copies the first match into `detail`. No one has to find digits in the message.',
    'If the box office wraps `&Seats{2}` instead, a target declared as `var detail Seats` misses the pointer. Use `var detail *Seats` and keep passing `&detail` so Go can fill that pointer when it finds a match.',
    'If `Seats{0}` is wrapped, does the offer line disappear?',
    'It still prints `offer 0`. The type matches even when the field is zero. Add a separate positive-count check if you only want offers people can accept.'
  ],
  '9.4': [
    'Why does the lock remember room four?',
    'When Go reaches `defer fmt.Println("lock", room)`, it evaluates the arguments and saves the pending call. The number has already been copied. Later, assigning `5` changes the variable alone. On the way out, the most recent pending call runs first. This order lets you undo a sequence of actions in reverse, like taking off your shoes before your socks.',
    'A function literal such as `defer func() { fmt.Println(room) }()` reads the variable when the function runs. Here that prints `5`. To keep the original number, pass it as an argument when scheduling the deferred call.',
    'If you add `defer fmt.Println("lock", room)` just after the assignment to five, which room gets locked first?',
    'Room five. After `next 5` you get `lock 5`, then `lights off` and finally `lock 4`. Each scheduled call kept its own number.'
  ],
  '9.5': [
    'How does a panic travel back to the caller?',
    'Each active function call has a place in a chain. A panic interrupts ordinary instructions and starts working back through that chain, giving deferred calls their turn. Here the deferred function inside `run` calls `recover` directly. It receives the value `"bad state"` and stops the panic. Once the remaining cleanup finishes, `run` returns to its caller.',
    'An ordinary helper called by the deferred function cannot recover on its behalf. Its call to `recover()` returns `nil` and the panic continues. Put `recover` directly inside the deferred function, in the goroutine where the panic happened.',
    'Add `defer fmt.Println("sweep")` before the existing defer. Does the broom still get a turn?',
    'Yes. First comes `caught bad state`, then `sweep`, then `back in main`. Recovering still allows the earlier cleanup to run.'
  ],
  '10.1': [
    'How can one swap work for numbers and colors?',
    'Read `T` as a blank on a form. Every occurrence on that form must be filled with the same type for a given call. For the colors, the compiler infers `string` and checks a function taking two strings and returning two strings. The body works for every permitted type because passing values around requires no knowledge of how to add, compare or print them.',
    'A mixed call like `swap(7, "red")` gives the compiler conflicting clues for one blank. If mixing types is the goal, use two placeholders in `swap[A, B any](a A, b B) (B, A)` and keep the same return statement.',
    'If you call `swap[float64](2, 7)`, what type comes back with the first result?',
    'It is `float64`. Both number literals fit the chosen type. The returned value is seven, even if ordinary printing hides the fact that it is a floating-point number.'
  ],
  '10.2': [
    'Why does the compiler care about a comparison that might never run?',
    'Go checks the operations in `contains` using the promise made by its type constraint. Even an empty list must have a type for which the function body makes sense. With `comparable` the compiler can accept `item == want`. At run time the search walks from the beginning and returns at the first equal value. Each extra item only costs a comparison if the search reaches it.',
    'Passing a list of slices, such as `[][]int`, fails because two slices cannot be compared with `==`. For that search, accept an equality function as an extra input and use `slices.Equal` to compare each pair of slices.',
    'How many comparisons find Jo in `[]string{"Jo", "Ama", "Jo"}`?',
    'One. The first Jo causes an immediate return. A function that counts every Jo would need to keep searching after a match.'
  ],
  '10.3': [
    'Why does adding cups still give you cups?',
    'The declaration `type Cups int` creates a distinct type with the arithmetic of an integer. The tilde in `~int` includes types built on that same underlying representation. The vertical bar adds another family to the choices. Because both families support addition, Go accepts the body. The result type is still the specific `T` chosen for the call, which explains the label `main.Cups`.',
    'The two families are alternatives for a single type parameter. Calling `add(Cups(2), float64(3))` mixes two explicitly typed values. Pick one unit and convert deliberately before adding, checking first whether the conversion could lose a fraction.',
    'If you write `add(Cups(2), 3)`, does the plain three spoil the recipe?',
    'No. The untyped constant `3` fits in `Cups`, so the compiler can use that type throughout. You get five cups.'
  ],
  '10.4': [
    'What actually disappears when you pop blue?',
    'A slice keeps a starting address, a length and a capacity. Popping saves the last item and shortens the visible length. The underlying array can still have a slot containing blue. Another push can reuse that slot. The pointer receiver matters because changing the length has to update the slice description stored in the original stack.',
    'A stack that keeps a large backing array can keep removed objects alive through old references. After saving `x` and before shortening the slice, use `clear(s.items[n-1:])` to reset the last slot to its zero value.',
    'Pop blue, push green, then pop twice. Does blue ever come back?',
    'You get green and then red. The push writes at the current end of the visible slice. The old blue slot is available for reuse.'
  ],
  '10.5': [
    'How does Go know how much room the answers need?',
    'Every input gets exactly one output at the same position. The compiler learns `A` from the words and `B` from the return type of `size`. That gives `make` enough information to create two integer slots up front. The function can fill index zero and then index one directly. The original slice still contains the two words.',
    'Using `make([]B, 0, len(in))` reserves space but gives the result zero visible elements. Writing `out[0]` then panics for a nonempty input. Either keep the original length or grow the result with `out = append(out, f(item))`.',
    'Slip `"café"` into the word list. Does the new slot hold four or five?',
    'Five. The callback uses `len` on a string, which counts bytes. The letter é takes two bytes in UTF-8. To count Unicode code points, try `len([]rune(s))`.'
  ],
  '11.1': [
    'How does tea arrive if the kitchen starts late?',
    'The `go` keyword creates a goroutine, a task that Go can schedule independently. Either task might reach the channel first. This channel has no storage slots, so the first arrival waits for its partner. Go can run another task while it waits, even on a single processor. When the send and receive meet, the string crosses over to `drink`.',
    'Remove `go` and the call becomes an ordinary visit to `brew`. The only goroutine gets stuck sending the drink before it can reach the receive. Restore `go` so another task can meet the sender.',
    'If two cooks both call `brew` and you receive once, do you see two cups?',
    'Only one. Each receive takes one value. The other cook cannot complete its send, and returning from `main` ends the program without waiting for it.'
  ],
  '11.2': [
    'How can the same channel have two sets of rules?',
    'Passing `orders` copies a reference to the same channel. The parameter type narrows what the cook is allowed to do with that reference. The compiler enforces this permission when checking the function. No rice moves during the call itself. The later send from `main` meets the receive in `cook`, and a second channel carries the finished dish back.',
    'Receiving a plate before sending the order makes both sides wait. The cook needs rice before it can send a plate, and the customer wants a plate before ordering. Put the order first to break the cycle.',
    'What if you pass `orders` for both arguments of `cook` and receive the answer from `orders` too?',
    'This one exchange still prints `hot rice`. First the cook receives the order, then the two goroutines trade roles. Separate channels make it easier to keep orders and meals apart with more customers.'
  ],
  '11.3': [
    'Why can a closed shelf still serve cocoa?',
    'Imagine two pieces of information attached to the channel. One says how many drinks are waiting. The other says whether more can arrive. Closing changes the second one. The queue still hands out tea and then cocoa in the order they entered. Only when the queue is empty and closed does a receive produce the zero value with `ok` set to `false`.',
    'If you forget `close(shelf)`, the loop serves both drinks and waits for a possible third. An empty open channel could receive another drink. Have the sender close the channel once all its sends are finished.',
    'Replace tea with the empty string. Does that trick the loop into finishing early?',
    'No. The first drink is an actual empty string, so it prints a blank line. A successful receive has `ok == true` even when its value looks empty.'
  ],
  '11.4': [
    'Why does the second check see a quiet shop?',
    'A `select` asks which channel operations could finish right now. Here the first winning receive actually removes tea from the pickup queue. Each call makes a fresh decision. On the second call the two open channels are empty, so neither receive can finish immediately. The `default` branch lets this particular check finish without waiting for a future delivery.',
    'A closed, drained channel stays ready to receive. Reading it without checking `ok` can produce a stream of imaginary empty orders. Use the two-result receive and stop checking that channel once `ok` is false.',
    'Close `a` before either check while leaving tea in `b`. Can the shop ever print `quiet`?',
    'No. A receive from closed `a` can always finish. It might even win twice, leaving the tea waiting. The current code labels that empty value as a delivery.'
  ],
  '11.5': [
    'Why do the numbers appear in order if the workers race to finish?',
    'The workers each get an assigned seat in `slots`. Worker one can finish before worker zero without disturbing the layout. Each call to `Done` subtracts one from the count. Once `Wait` returns, the writes that the workers completed before reporting done are visible to `main`. Reading the slice in index order hides the order in which the workers finished.',
    'Moving `Add(1)` inside each goroutine leaves a moment when `Wait` can see zero scheduled jobs and return too soon. Register the jobs before launching them, then let each worker report its own completion.',
    'Change the assignment to `slots[pos] = len(slots) - pos`. Can an extra-fast worker turn the result back into `[1 2]`?',
    'No. The first slot gets two and the second gets one. They have separate destinations, so either finishing order produces `[2 1]`.'
  ],
  '11.6': [
    'How can two sales accidentally count as one?',
    'Picture both cashiers reading zero, each adding one on a scrap of paper, and each writing one back. That is a possible lost update when the counter is unprotected. Locking the same mutex keeps the whole read, change and write together. After the first unlock, the next cashier acquires the lock and sees the updated number. Waiting handles when to print.',
    'A new mutex inside each worker gives both cashiers their own key to different locks. Neither has to wait for the other. Keep one mutex next to the shared counter and use it for every concurrent access, including reads.',
    'The shop starts with ten sales. Each worker doubles the count once inside the lock. Could the final count be twenty?',
    'It must reach forty. The second worker reads the first worker’s twenty and doubles it again. The lock lets only one update happen at a time.'
  ],
  '11.7': [
    'Why does cancellation need a second signal?',
    'Closing `ctx.Done()` works like ringing a bell that every watcher can hear. Even a watcher that starts listening late will find the channel closed. That tells the worker to wind down. The separate `stopped` channel carries information in the opposite direction. Its send happens after printing the reason, so `main` can safely announce that the work is finished.',
    'A worker waiting forever on an unrelated input channel will miss the bell if it never checks the context. Use `select` with a receive from that input and another from `ctx.Done()` so cancellation can wake the worker.',
    'Ring the bell twice by calling `cancel()` again. Will the watcher announce two cancellations?',
    'Only one. Further calls to the same cancel function do nothing after the first cancellation. The watcher receives its signal and finishes its single trip through the function.'
  ],
  '11.8': [
    'How can two workers share jobs without doing the same job twice?',
    'Each receive takes one job out of the shared queue. A second worker can only take a remaining job. Nobody promises how evenly they split the work. The results might reach `main` in a different order from the inputs, but adding the four doubled numbers gives the same total in any order. That makes a sum a good fit for this pool.',
    'Changing the last loop to `for result := range results` introduces a new requirement. Someone must close `results` after both workers finish sending. Otherwise the loop waits forever. Keep the known count or arrange for a coordinator to close it.',
    'Shrink the jobs buffer to two without moving the worker launches. Which job gets stuck?',
    'The third job. The first two fill the buffer, and `main` cannot start the workers until it finishes sending. Start the workers earlier or keep enough room for this whole batch.'
  ],
  '12.1': [
    'Why does a one-file shop need a module address?',
    'A tiny standalone file can run on its own. The module path becomes useful as soon as your kiosk grows a second package. Go combines the path declared in `go.mod` with the folder of that package. A folder called `price` becomes `example.com/kiosk/price`. Go can resolve that path inside the local project even when the kiosk has never been published online.',
    'Running `go run main.go` names just one file. If you move `sign` into a second file in the same package, that command misses it. Run `go run .` inside the module so both files join the build.',
    'Rename `main.go` to `window.go`. Can the kiosk still open with `go run .`?',
    'Yes. The package is still called `main` and it still defines `func main()`. That pair identifies the entry point regardless of this file name.'
  ],
  '12.2': [
    'How does Go find the last dot without opening the file?',
    'The text in `"sales.week.csv"` is all `Ext` needs. It looks for the final dot within the last part of the path and returns the suffix beginning there. No file contents enter the calculation. This is why you can experiment with made-up names in the editor. Changing the local package nickname `fp` has no effect on how the name is examined.',
    'A dot in a folder name can fool a homemade split on `"."`. For `"archive.v2/sales"` the final file has no extension. Use `filepath.Ext` on a local path to keep the folder boundary in the calculation.',
    'A mischievous clerk names a file `"sales."`. Is the extension empty?',
    'The result is a single dot. The final component has a dot, with zero letters after it. An extension alone tells you very little about what a file contains.'
  ],
  '12.3': [
    'Why can a public function call a private helper?',
    'After the split, the code for `Total` still belongs to the price package, even when a customer in another package calls it. Go resolves the name `fee` where `Total` was written. The customer only has to know how to call `price.Total`. That leaves the shop free to reorganize its fee calculation without making every caller learn the new details.',
    'Saving `price.go` next to `main.go` while declaring `package price` puts two ordinary package names in the same folder. Go cannot build that folder as one package. Move the library file into its own `price` directory.',
    'The shop moves `fee` into `price/charges.go`, still marked `package price`. Can `Total` reach it?',
    'Yes. Both files belong to the same package. A lowercase helper can be shared across files within that package.'
  ],
  '12.4': [
    'Why can an import work without an entry in go.mod?',
    'The list of packages used to build your shop can be much longer than its list of module requirements. For example, `slices` comes with the Go toolchain. The compiler can use it to sort fruit without fetching a module. A third-party package can bring in several more packages, and one module version can supply multiple packages at once.',
    'Removing an import from the fruit program might leave another use in a test. If `go mod tidy` keeps a dependency, check which packages still need it. Run `go mod why -m` followed by its module path to investigate.',
    'If you add a second call to `slices.Sort(fruit)`, does the dependency list double?',
    'No. Both calls use the same package. The import relationships stay the same even though the program now performs an extra sort.'
  ],
  '12.5': [
    'Why can the shop print before main even starts?',
    'A package variable can have a real function call as its starting expression. To obtain the value for `sign`, Go has to run `prepare`, including its print instruction. The result becomes the initial value. The next stage, `init`, can now edit that stored string. By the time the doors open in `main`, both pieces of setup have already happened.',
    'Calling `init()` yourself to reopen the shop fails to compile. Go gives this name a special startup role. If an action must run again later, give it an ordinary function name and call that function wherever needed.',
    'Add `var copyOfSign = sign` above the declaration of `sign`. What does printing that copy in `main` show?',
    'It shows `Open`. Go initializes the dependency `sign` first. The copy gets its value before `init` replaces the original with `Open!`.'
  ],
  '13.1': [
    'How does a scanner know where the tea ends?',
    'The reader supplies bytes, and the scanner keeps some of them in a temporary buffer. Its default splitting rule looks for a newline. If the first batch ends halfway through milk, the scanner can ask for more and join the pieces. When a line is ready, `Text()` gives you its contents with the line ending removed.',
    'An unusually long line can exceed the scanner’s size limit. The loop stops, just as it does at the end of the menu. Check `scanner.Err()` afterward and, if larger lines are expected, set a suitable limit with `scanner.Buffer` before scanning.',
    'Put two consecutive newline characters between tea and milk. How many times does the printer say Item?',
    'Three. The gap between those two endings is a valid empty line. The final newline after milk ends that line without creating another item.'
  ],
  '13.2': [
    'How can one printer write to two different places?',
    'Think of `fmt.Fprintln` as a label maker with a replaceable paper roll. Its first argument supplies a `Write` method that accepts bytes. Here `&receipt` supplies that method, and each write grows a sequence of bytes in memory. Calling `String()` gets the accumulated text. Only the final `fmt.Print` sends that text to the usual output.',
    'Passing `receipt` instead of `&receipt` fails to compile. The buffer’s write method needs a pointer because it updates the buffer itself. Pass its address to let both calls add to the same receipt.',
    'Save `first := receipt.String()` just after tea. If you print `first` after writing milk, will it have grown?',
    'It still contains just the tea line. A string gives you an immutable snapshot. Call `receipt.String()` again for the longer receipt.'
  ],
  '13.3': [
    'How can a file exist without a disk?',
    'The first argument to `fs.ReadFile` tells it which file system to ask. This file system is a map in memory. It associates a path with a description of the file, including its bytes. The reading code can ask for the same name whether those bytes came from a test fixture or a directory. That separation makes a missing-file test easy to reproduce.',
    'Using `"/menu.txt"` looks natural if you imagine a disk, but the `fs.FS` convention uses names relative to its root. A leading slash makes this path invalid. Use `"menu.txt"` or a name like `"drinks/menu.txt"` for a nested file.',
    'Keep the file but replace its contents with `[]byte("")`. Do you get the missing-menu warning?',
    'No. Looking up the file succeeds and returns zero bytes. Printing the resulting empty string produces a blank line. A missing file would take the error path.'
  ],
  '13.4': [
    'Why does the comma in Tea, iced stay on the label?',
    'There are two readers at work. First Go interprets the backslash escapes in the source string and gives the CSV reader ordinary quote marks. Then the CSV reader tracks whether it is inside a quoted field. A comma inside belongs to the drink name. The comma after the closing quote starts the price field. Both fields arrive as strings.',
    'Writing `strings.Split(line, ",")` ignores the quoted region and invents a third column. A quoted value can even cross a line break. Give the CSV reader the whole input so it can track when each field really ends.',
    'Replace the price `4` with `004`. Does the receipt keep the extra zeros?',
    'Yes. CSV supplies text, so the price still reads `004`. Convert it to an integer separately if you intend to do arithmetic with it.'
  ],
  '13.5': [
    'How does JSON learn the name on the label?',
    'The tag beside `Cups` is extra information attached to the field’s type. Go’s JSON encoder can inspect that information at run time using reflection, a way for code to examine types and values. It uses the tag for the key and the integer field for the value. The resulting bytes spell a JSON object other programs can read.',
    'Changing the field itself to lowercase `cups` hides it from the encoder, even if the tag remains. Update the literal too and the program can compile while sending an empty object. Keep the field exported and choose the external spelling in its tag.',
    'Set the quantity to zero while leaving the original tag alone. Will the key vanish?',
    'The key stays, with the number zero. The current tag only supplies a name. Adding `omitempty` to the tag would let the encoder skip this zero-valued integer.'
  ],
  '13.6': [
    'Why is a missing quantity different from a broken message?',
    'The decoder matches object keys to fields and writes the supplied values through `&order`. Fields absent from the message keep their previous values. A freshly declared `Order` starts with zero cups, so an empty object still leaves a number for the shop to check. The decoder understands numbers and objects. Only the shop knows the minimum order size.',
    'Reusing a previous order for the next customer can carry an old quantity into a message that omits it. Declare a fresh `Order` for each request. Use a pointer field if you also need to distinguish an omitted quantity from an explicit zero.',
    'Start with `order := Order{Cups: 7}` and decode an empty object. What slips through?',
    'The previous seven cups survive. There is no incoming field to replace them, so the shop’s positive-count check passes.'
  ],
  '14.1': [
    'Why can a program print FAIL and still finish successfully?',
    'The editor runs an ordinary `main` function. Its `fmt.Println` sends characters to output, and `return` ends that function normally. The word `FAIL` has meaning to the reader. A real Go test has an extra participant, the test runner. The `*testing.T` argument lets the test record a failure that the runner can report to other tools.',
    'Putting `fmt.Println("FAIL")` inside a real test can leave the test marked as passing. Use `t.Errorf` to mark it failed and include the input, actual answer and expected answer so the next reader can reproduce it.',
    'A prankster replaces the entire calculation with `return 6`. Which order would expose the trick?',
    'The two-cup case still passes. Try three cups with an expected total of nine. The fixed answer now fails because the function ignored its input.'
  ],
  '14.2': [
    'Why does a rejected order get a passing grade?',
    'The program asks two separate yes-or-no questions. First, does nineteen qualify for free shipping? That answer is false. Second, does this answer match the expected result? Two false values are equal, so the check is true. Putting both answers in one row lets you test successful and unsuccessful orders with exactly the same comparison.',
    'If a test treats every `false` result as failure, it incorrectly rejects the nineteen case and might miss a shop giving everyone free delivery. Compare `got` with `row.want` so each row defines what correct behavior means.',
    'Suppose the rule accidentally reads `total == 20`. Which customer catches it?',
    'The customer spending twenty-one. Nineteen still gets charged and twenty still qualifies, but the higher order unexpectedly loses its free shipping.'
  ],
  '14.3': [
    'How does a fuzzer learn which numbers are interesting?',
    'The editor shows a handful of handpicked examples. During a real fuzz run, Go changes inputs and watches which parts of the program execute. A number that exercises a previously unexplored path can become a starting point for more experiments. The property stays simple enough to check automatically. Convert the number to text and back and expect the same number.',
    'Comparing only `value == n` can hide a conversion failure when the original number is zero. An invalid decimal string can return zero alongside an error. Keep the `err == nil` check so a failed conversion cannot pass by coincidence.',
    'Imagine a broken converter that removes the minus sign from every negative number. Would testing only zero and forty-two catch it?',
    'Both pass. Negative seven exposes the problem because the return trip produces positive seven. Keeping that input as a seed protects against the same bug coming back.'
  ],
  '14.4': [
    'Why repeat a word count thousands of times?',
    'One tiny call can finish so quickly that clock precision and other work on the machine distort the reading. A benchmark measures a batch of calls and divides the elapsed time by the number of operations. The result estimates the average cost for that input. The `b.Loop()` form also helps keep the compiler from removing the work being measured.',
    'Printing each answer in the timed loop makes the benchmark pay for formatting and output on every turn. Keep the word count inside the loop, check correctness in a separate test and compare several runs under similar conditions.',
    'Two lines each contain three words. One has a thousand spaces between words. Should their timings match?',
    'The counts match, but the timings need not. The splitter has more characters to inspect in the longer line. Equal output says little about the amount of work.'
  ],
  '14.5': [
    'How can a tool spot a bad label without selling any tea?',
    'The format string is visible in the source. The `printf` check in `go vet` can read its formatting instructions and compare them with the argument types the compiler worked out. Here `%s` takes the item string and `%d` takes the count. This kind of check can run without making a single call to `label`.',
    'A label like `"%s x %d0"` still accepts the right types but quietly adds a zero to every quantity. A formatting check can miss that shop disaster. Test the complete expected string for a known order as well.',
    'If a helper always returns `"Tea x 2"`, could a one-line function get full statement coverage and still be broken?',
    'Yes. Calling the helper once executes its only statement. An order for three coffees tests a different behavior and exposes the fixed label.'
  ],
  '15.1': [
    'How can one address carry two drink sizes?',
    'The question mark separates the destination from the extra information. Calling `Query()` parses the latter into a map where each name can hold a list of values. This is useful for repeated choices like toppings. A call to `Get("size")` picks the first value for that key. The path still identifies the same menu regardless of those choices.',
    'The empty string can mean either that the customer left out size or that the address contains `size=`. If the shop needs to tell them apart, use `r.URL.Query().Has("size")` before checking the value itself.',
    'What size comes back from `/menu?size=small&size=large`?',
    'Small wins because it appears first. Inspect `r.URL.Query()["size"]` to see both values and decide whether the shop should reject conflicting choices.'
  ],
  '15.2': [
    'How did the number 200 sneak onto the receipt?',
    'An HTTP reply starts with a status and headers before the body. The writer keeps track of whether those first decisions have been made. The first write of `"Open"` commits the ordinary success status automatically because the handler did not specify one. The recorder captures the reply in memory, so you can inspect what a client would receive without opening a network connection.',
    'Changing `w.Header()` after writing may make the local map look correct while the recorded reply still has its earlier headers. Set the headers first. Inspect `w.Result().Header` after the handler returns to check the actual response.',
    'Add `fmt.Fprint(w, " until six")` right after the first write. How many status codes get sent?',
    'One. The next write appends text to the same body. The resulting line is `200 Open until six`.'
  ],
  '15.3': [
    'How does the router put tea into a variable?',
    'Registering a handler teaches the router a pattern. During `ServeHTTP` it compares the method and path with registered patterns. The fixed part `/menu/` narrows the search. The wildcard captures a single segment, and the router makes that value available on the request before calling the handler. The handler looks it up by the name written inside the braces.',
    'Rename the wildcard to `{drink}` but keep `PathValue("item")` and the route still matches. The lookup quietly returns an empty string. Use the same name in the pattern and the handler to recover the missing drink.',
    'Which request reaches the counter, `/menu/tea?iced=yes` or `/menu/tea/iced`, both sent with GET?',
    'The query version reaches it and returns tea. The extra path segment in the second request has nowhere to fit, so this router returns 404.'
  ],
  '15.4': [
    'Why could a second order slip past this cashier?',
    'A decoder treats the request body as a stream. One call to `Decode` asks it for the next complete JSON value. That explains how the handler can fill `order` directly from the body without first building a string. It also means a successful first call tells you only about that first value. More input could still follow it.',
    'For an endpoint that accepts exactly one order, another object after the first should be rejected. Before sending success, try a second decode into a spare variable and require `io.EOF`. That result means the stream ended after any trailing whitespace.',
    'Send two valid objects back to back, one for two cups and one for five. How many cups appear on this handler’s receipt?',
    'Two. The single decode consumes the first order. Nothing in the current handler checks for or adds the five cups from the second one.'
  ],
  '15.5': [
    'Why does a successful read use up the message?',
    'The response body behaves like a roll of paper moving through a reader. Each read advances the position. `io.ReadAll` gathers what remains into a byte slice until the reader reaches the end. That slice belongs to your code and can be read repeatedly. The body itself still needs closing, even when its contents have been fully consumed.',
    'If a logging helper reads the entire body first, a later decoder sees the end of the stream and may report an empty response. Read once and share the saved bytes, or arrange to copy the data as it is read.',
    'Call `io.ReadAll(resp.Body)` a second time before closing this recorded response. Does tea appear again?',
    'The second call returns zero bytes and no error. This reader is already at the end. Printing the first saved slice again still gives `Tea in stock`.'
  ],
  '16.1': [
    'How do the flags remember Jo after parsing finishes?',
    'Registering a flag gives it a place to store a value and puts the default there immediately. The returned pointer lets your code look at that same place later. Parsing walks the argument list and updates the registered values it recognizes. Reading `*name` inside the loop therefore sees Jo, even though the pointer was created before Go saw the arguments.',
    'Saving `guest := *name` before parsing takes a copy of the default. If you print that copy later, Jo gets called friend. Wait until parsing succeeds before reading the name you plan to use in the greeting.',
    'Put a bare `"party"` at the front of the argument list. Who gets greeted?',
    'Friend gets one greeting. Go’s flag parser stops at the first ordinary positional argument. The later flags never update their defaults.'
  ],
  '16.2': [
    'Why do Go and GO! land in the same pile?',
    'The map gets to see the word only after the preparation steps. Lowercasing removes the difference in capitals. Splitting on whitespace produces chunks that can still carry punctuation. Trimming removes selected characters at the two ends. Once two chunks produce the same sequence of bytes, Go treats them as one key. Its first increment starts from the missing integer entry’s zero value.',
    'A string of punctuation like `"!!!"` can become empty after trimming. Incrementing that key would create a mysterious line with a number and no word. Keep the empty-word check after cleanup so it sees the final form.',
    'For the note `"Go,Go GO!"`, will the report show three uses of go?',
    'It shows two different keys with one use each. The comma in `go,go` sits inside a chunk and survives trimming. To split there too, define a separator rule with `strings.FieldsFunc`.'
  ],
  '16.3': [
    'How does finish change a task without returning the list?',
    'Passing a slice copies a small description that points to the same underlying array. The assignment through `tasks[number-1]` therefore reaches the original task. Later the counting loop reads a copy of each updated struct. Counting from the stored flags also means the report reflects the current state, even if a user clicks the same complete button several times.',
    'Copying `t := tasks[number-1]` and assigning `t.Done = true` edits a separate struct. The JSON report still shows the original task as unfinished. Write through the index or take the address of that element before editing.',
    'After finishing task two, swap the two tasks before counting. Which title carries the check mark?',
    'Code stays complete and moves to the first position. The flag is a field inside the struct, so it travels with its title when the values trade places.'
  ],
  '16.4': [
    'How can one handler answer two different requests?',
    'The anonymous function keeps access to the surrounding `terms` variable. Go calls this kind of function a closure. Registering it once gives the router a reusable lookup procedure. Each request supplies its own word and each recorder collects its own response. The shared dictionary can stay in memory across calls, while the response for map stays separate from the response for slice.',
    'Reusing one recorder for both requests can leave the first status in place and append the second message to the first body. Create a new recorder inside the loop so each visit starts with a clean response.',
    'In this sequential example, add `terms["slice"] = "A view into an array"` after registering the handler but before the loop. Does the second lookup still fail?',
    'It succeeds with status 200. The closure reads the dictionary when the request arrives. Registration did not freeze a copy of the original entries.'
  ]
}
