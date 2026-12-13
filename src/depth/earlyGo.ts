export const earlyGo: Record<string, [string,string,string,string,string]> = {
  '1.1': [
    "How do your words reach the screen?",
    "The compiler recognizes two very different jobs on the greeting line. The quoted letters are data, the message you choose. The call to `fmt.Println` is an instruction to display that message. When the program runs, that function writes the message and a line ending to a stream called standard output. The playground collects the stream and shows it below the editor.",
    "Delete both quotes and Go tries to read the greeting as code. You can get several errors from that one slip. Start at the first error and put double quotes around the whole greeting, including its punctuation.",
    "What would `fmt.Println(\"2 + 2\")` put on the sign?",
    "You get `2 + 2` exactly. The quotes tell Go to keep even the plus sign as part of the message."
  ],
  '1.2': [
    "How does Go know where to begin?",
    "The word `main` does two jobs. In the package line it marks the package that builds into a runnable program. In `func main()` it names the starting function. Before calling that function, Go gets imported packages such as `fmt` ready. Once inside, it finishes the first print call before starting the second. Each call adds its own line ending.",
    "Putting a print call directly below the import, outside the braces, causes a syntax error. At that level Go expects declarations that introduce things. Move the instruction inside `main` so it has a place in the running program.",
    "Slip `fmt.Println()` between the greetings. Does anything appear?",
    "A blank line appears between Hello and Goodbye. Even with no message to display, `Println` writes its line ending."
  ],
  '1.3': [
    "Why does the receipt have a space?",
    "Each comma separates inputs to `Println`. Go works out each input before the printer sees it, so the first call hands over the text Tea and the number 5. The printer chooses a display for each value based on its type and puts one space between them. In the second call the spaces inside the quoted sum belong to the text itself.",
    "Trying `\"Tea\" + 5` mixes text and a number. Go has no addition rule for that pair. Pass them as separate inputs with a comma and let the printer handle the two types.",
    "How many spaces appear before 5 in `fmt.Println(\"Tea \", 5)`?",
    "Two. One travels inside the quoted label and the printer supplies another between the inputs."
  ],
  '1.4': [
    "How can broken code hide in a comment?",
    "Go reads a file in small pieces called tokens. A name like `Println` and a pair of parentheses give the compiler pieces to assemble into an instruction. Once the reader reaches `//` outside quotes, it skips the remaining text on that line. Even a misspelled function there never reaches the stage where Go checks which functions exist.",
    "Comment out every print call and you may see an error pointing at the import. Nothing uses `fmt` anymore. Go checks unused imports to catch abandoned code. Restore a print call or remove the import too.",
    "What happens if the active line reads `fmt.Println(\"Ready // Go!\")`?",
    "It prints `Ready // Go!`. Inside a quoted string the two slashes are ordinary characters."
  ],
  '1.5': [
    "How does the printer fill each blank?",
    "Imagine a finger moving along the first string. Ordinary letters go straight to the output. At `%s` the printer takes the next input, Jo, and writes it as text. At `%d` it takes 2 and prints its decimal digits. Go has already translated the two characters `\\n` in the source into one line ending before the printer starts.",
    "A single percent sign starts a formatting instruction. To put a sale sticker reading 20% on your receipt, write `20%%` in the format string. That pair prints one percent sign without taking another input.",
    "What does changing `%d` to `%03d` do to the apple count?",
    "It prints `002`. The 3 asks for at least three places and the 0 asks for leading zeros. Jo still has two apples."
  ],
  '1.6': [
    "Why save the file before running it?",
    "Your editor may be holding a newer version of the message than the file on disk. When you run `go run main.go`, the Go tool reads the saved file, builds an executable and starts it. The terminal shows what that running program writes. Editing the source afterward changes the recipe for the next build. The program already built has its own instructions.",
    "If the terminal cannot find `main.go`, check which folder the terminal is in. A bare filename sends the tool looking in that folder. Open the terminal in the folder containing your saved file and try again.",
    "You save a new greeting in `hello.go`. Can `go run hello.go` still find `main`?",
    "Yes. The command names the source file. Inside it, the package and function names tell Go where the program starts."
  ],
  '2.1': [
    "Why can the score change without rewriting history?",
    "The name `score` lets the program find its current integer. When `Println` runs, it receives the value available at that moment. Once the printer has written 3, the output contains the digit itself. Assigning 7 changes what the next read of `score` will produce. Nothing goes back through the output to change the earlier digit.",
    "Writing `score := 7` again in the same block causes a complaint about no new variables. The short declaration needs at least one new name. You already have a place for the score, so use `score = 7`.",
    "Save `best := score` before the update. What does printing `best` at the end show?",
    "It shows 3. The new variable got a copy of the integer that was current when you saved it."
  ],
  '2.2': [
    "How can an empty name already have a value?",
    "Every Go type comes with a starting value called its zero value. Declaring a variable without an initial value gives you that predictable starting point, even if the computer previously used the same storage for something else. For a string it means a length of zero bytes. The `%q` instruction draws quotes around the name so you can see the empty space between them.",
    "A zero count could mean nobody showed up or nobody counted yet. The integer alone loses that distinction. Keep a second variable such as `var counted bool` and set it to true once a count has been taken.",
    "Set `name = \" \"`. Does `len(name)` still give zero?",
    "It gives 1. An ordinary space occupies one byte, even when a printed name looks blank."
  ],
  '2.3': [
    "How does Tuesday get a new number?",
    "When you leave out the expression for Tuesday, Go repeats the previous expression, `iota + 1`. It evaluates that expression again using Tuesday’s position in the group. The first position counts as zero. This all happens while the program is being built, so there is no running counter to update each time the days are printed.",
    "Inserting another entry before Tuesday changes the numbers of later days. If you save these numbers in a file, an old 2 could now name a different day. Give permanent codes explicit values when their meaning must stay fixed.",
    "Put `const first = iota` after the group. Does it pick up where Wednesday stopped?",
    "It starts at 0. Each new constant declaration gets its own sequence."
  ],
  '2.4': [
    "Why do division and remainder fit together?",
    "Think of handing one apple to every friend in a round. Three full rounds use 12 apples. You need four apples to start another full round, but only one remains. The division counts whole rounds and the remainder counts leftovers. You can check the answer by rebuilding the original pile with `3 * 4 + 1`.",
    "If `friends` holds zero, dividing by it stops the running program with a panic. The remainder operation has the same problem. Check that the number of friends is positive before you try either calculation.",
    "Two apples and four friends. What do the two lines say?",
    "First 0, then 2. There are no complete rounds and the entire pile remains."
  ],
  '2.5': [
    "Why does the conversion have to come first?",
    "The types on either side of the slash decide which division happens. With two integer variables, dividing 5 by 2 leaves you with 2. Changing that result into a decimal afterward gives you 2.0. You already lost the half during division. Converting both inputs first means the division itself can keep the half, giving the printer 2.5 to work with.",
    "Converting just `a` leaves you dividing a `float64` value by an `int` variable. Go requires matching numeric types here. Convert both and use the format string to decide how many digits to show.",
    "If the second line uses `%.3f`, do you get a different share?",
    "The display becomes `2.500`. The format changes how the result looks while the division still gives two and a half."
  ],
  '2.6': [
    "How does a greeting keep its original words?",
    "A string in Go is an unchangeable sequence of bytes. Joining `word`, a space and `name` produces the sequence for Hi Jo. The program saves that result in `greeting`. There is no instruction inside the result that says to look up Jo again. This makes a greeting useful as a snapshot, even if the next visitor has a different name.",
    "Trying `word[0] = 'B'` asks Go to overwrite a byte inside a string. The compiler rejects it. Build a fresh string instead, for example `word = \"B\" + word[1:]` for this two-letter English word.",
    "Change `name` to `\"Sam\"` just before printing. Who gets greeted?",
    "Jo. To greet Sam, join the parts again after changing the name."
  ],
  '2.7': [
    "Why does one accent cost an extra byte?",
    "The text in this example uses UTF-8, a way to represent characters with sequences of bytes. The letters c, a and f fit in one byte each. The single code point é needs two. A code point is a number identifying a character or text component. Converting the string to runes decodes each sequence into one such number, so five bytes produce four runes.",
    "Printing `s[3]` with `%c` treats the first byte of é as a complete character number. You get the wrong character. Decode the text first and print `[]rune(s)[3]` to give the printer the full number.",
    "What lengths would `\"éé\"` give the first two printers?",
    "Four bytes and two runes. Each of these two identical code points takes two bytes in UTF-8."
  ],
  '2.8': [
    "How does Go know when to stop checking?",
    "With `&&`, both checks have to succeed. If the rider is too short, looking at the ticket cannot rescue the result. Go skips that second check entirely. This behavior is called short-circuit evaluation. With `||`, one success is enough, so the second check runs only when the first check fails. The order can matter if a check does work.",
    "Reading `!ticket` as an instruction to cancel the ticket is tempting. It produces the opposite answer for that expression and leaves the variable alone. To actually flip it, put the result back with `ticket = !ticket`.",
    "A rider is exactly 120 tall and lost their ticket. What do both lines print?",
    "First false, then true. The height passes, but the missing ticket blocks entry. The second line asks whether the ticket is absent."
  ],
  '2.9': [
    "How can two values trade places safely?",
    "Picture taking a photo of both hands before moving anything. Go evaluates the values on the right first, so it has B and A ready. Only then does it assign them to the destinations on the left, from left to right. By the time the first write covers up A, its original value is already available for the second write.",
    "Using `left, right := right, left` here tries to declare two names that already exist in the same block. Use the plain equals sign. A swap changes the contents while keeping the same two names.",
    "What would `left, right = right, right` do instead?",
    "Both become B. Go reads the old right side twice, then puts those two answers into the destinations."
  ],
  '2.10': [
    "How can one number hold two switches?",
    "A `uint8` has eight binary places, each either on or off. Read uses the place worth 1 and write uses the place worth 2. Combining them with `|` turns on every place that either input has on. The result is 3. To inspect just write, `&` keeps the places that are on in both numbers, leaving 2 in this example.",
    "Comparing `flags & write` with 1 misses an enabled write switch because that switch is worth 2. Compare with zero using `!= 0` to ask whether the selected bit survived, wherever it sits.",
    "If you grant read twice with `read | read`, do you get write?",
    "No. The same place stays on and the result is 1. Addition would have carried into the next place."
  ],
  '2.11': [
    "Why give a distance its own type?",
    "The compiler can catch a mix-up between a number of steps and a distance if they have distinct types. Defining `Meters` gives the integer a new identity while keeping integer arithmetic. The alias `Count` gives an existing type another spelling. That explains the printer’s `int` and `main.Meters`. The package name helps distinguish types defined in different packages.",
    "Adding `n + d` directly fails because the variables have different types. Check the units before writing `Meters(n) + d`. A type conversion here keeps the number 5 and cannot know how long a step actually is.",
    "Can you add `1` directly to `d`?",
    "Yes. The literal 1 has no fixed type here and fits in Meters, so Go uses it as one meter."
  ],
  '3.1': [
    "How does a comparison steer the program?",
    "The expression `coins >= 3` produces one of two values, true or false. The program uses that answer to decide which group of instructions to run. After the chosen group finishes, execution continues below the entire choice. The check only reads the balance. Even though the message says Buy tea, the computer still has five coins recorded.",
    "Writing `if coins` asks Go to treat a number as a yes or no. Go requires a Boolean condition. Decide whether you mean having any money, `coins > 0`, or enough to pay, `coins >= 3`.",
    "Spend three coins inside the first branch with `coins -= 3`. Does Save up print too?",
    "No. The branch was already chosen. The next balance check would see 2."
  ],
  '3.2': [
    "How can one spelling mean two things?",
    "When Go reads a name, it looks for its declaration in the closest enclosing block first, then works outward. The condition sees the outer `n` because it sits outside the inner braces. The print inside finds the closer declaration. This hiding of an outer name is called shadowing. Once the block ends, the outer variable is visible again, still holding 8.",
    "A new inner variable can hide the very value you meant to update. If the result needs to survive the block, give a temporary calculation a different name, then deliberately assign its result to the outer `n`.",
    "Use `n := n + 1` inside the braces. Which number gets the extra point?",
    "Inside you see 9 and outside you see 8. The new name takes effect after the declaration, so the right side reads the outer 8."
  ],
  '3.3': [
    "Why does one drink produce one label?",
    "Go evaluates the expression after `switch` once and compares that result with the cases in order. The comma between tea and coffee gives a single branch two ways to match. Once a matching branch runs, the ordinary path leads out of the switch. The default branch is available only when none of the listed drinks matches.",
    "The spelling `\"Tea\"` misses the lowercase case. Go compares strings byte for byte and the capital letter has a different value. Include both spellings in the case or standardize the spelling before the switch.",
    "Move `default` above the tea case. What label does tea get?",
    "Still Hot. Go keeps default as the fallback wherever it appears."
  ],
  '3.4': [
    "Why does the counter reach four in a three-turn loop?",
    "The starting value is set once. After each print, the update runs and sends the program back to the test. Even the turn that prints 3 ends with `i++`, so the next test sees 4. That test fails and the body gets no fourth turn. This loop runs its check four times to do three prints.",
    "A print of `i` after the closing brace fails because the name belongs to the loop. To inspect the final 4 yourself, declare `i` before the loop and leave the starting part of the loop header empty.",
    "Replace `i++` with `i += 2`. Which numbers make it through?",
    "1 and 3. The next jump lands on 5, which fails the check."
  ],
  '3.5': [
    "How does the seed machine know it is done?",
    "Each turn reads the current count, doubles it and stores the result for the next test. Starting with one seed, the changes go from 1 to 2 to 4 to 8. The target is a stopping rule. It never sets the number of seeds directly. The loop can even finish without doing any work if the first check fails.",
    "Starting at zero traps the machine. Doubling zero always gives zero, so `seeds < 8` stays true and the run can time out. Make sure you start with a positive seed count before using this growth rule.",
    "Starting with three seeds, how many turns until the machine stops?",
    "Two turns. Three becomes six, then twelve. Twelve already clears the target."
  ],
  '3.6': [
    "Where do the two shortcuts land?",
    "The shortcut at 2 leads to the update part of this loop. That still increments the counter, which is how 3 gets its chance. The shortcut at 4 jumps out past the closing brace. The update never gets another turn. You can trace these jumps by drawing one arrow back to `i++` and another beyond the entire loop.",
    "Moving the print above both checks makes even the skipped and stopping numbers visible. A jump only affects instructions still ahead. Put a check before any work you want that check to prevent.",
    "What if both checks use `i == 2`?",
    "You see 1, 3, 4 and 5. At 2 the first jump skips the second check. Every other turn misses both."
  ],
  '3.7': [
    "Why does the position jump from one to three?",
    "A string loop gives you two views in one turn. The position tells you where decoding started in the original bytes. The letter gives the decoded code point. Reading é uses bytes 1 and 2, so the next turn begins at byte 3. The integer loop below has no text to decode. Its values advance by one each time.",
    "Using `pos + 1` as a count of letters will label the third letter as number four here. Keep a separate counter and add one per turn when you need letter numbers rather than byte positions.",
    "Put é first in `\"éA!\"`. Which positions does the loop report?",
    "0, 2 and 3. The two-byte letter now takes up the first two byte positions."
  ],
  '4.1': [
    "How does the same greeting work for different guests?",
    "The function definition describes a job and names an input slot, `name`. Each call gets its own parameter value. The first call places Ama there, runs the printer and returns control to the next line in `main`. The second call starts with Jo in its own slot. This is why you can reuse a function without clearing out the previous visitor.",
    "Writing `greet(Ama)` sends Go looking for a name declared somewhere in your program. Without such a declaration the build fails. Use `greet(\"Ama\")` when you mean the literal letters of the guest’s name.",
    "Move the entire definition of `greet` below `main`. Who gets greeted first?",
    "Ama. Go can find functions declared later in the file. The order of calls inside main determines the queue."
  ],
  '4.2': [
    "How does a calculation travel back to the caller?",
    "The final `int` in the function heading promises a whole-number result. While `main` is evaluating `total(3, 4)`, the call supplies 12 where that expression appeared. The assignment saves it in `cost`. Keeping the delivery fee outside the function means you can reuse the same calculation at a counter where customers collect the goods themselves.",
    "Replacing `return count * price` with a print leaves the function without the promised answer. Printing sends characters to output. Use return to give the caller a number it can still add a fee to.",
    "What does `fmt.Println(total(2, total(3, 4)))` charge for two identical orders?",
    "24. The inner call supplies 12 as the price for the outer call. Neither call adds delivery."
  ],
  '4.3': [
    "How does Go keep both answers straight?",
    "The pair in the function heading describes two separate result positions. The first takes the number of full bags, the second the leftovers. The assignment in `main` matches each position to a name. The compiler checks the number and types of values. Since both results are integers, deciding which one means bags is up to you.",
    "Swapping the names to `left, bags := pack(11, 4)` still compiles. A label can quietly end up on the wrong result. Check your packing by seeing whether `bags * 4 + left` rebuilds the original 11.",
    "What does `pack(3, 5)` return when the bag is bigger than the order?",
    "0 and 3. No bag fills completely and all three items remain loose."
  ],
  '4.4': [
    "How can a function accept an empty shopping basket?",
    "The three dots say that the last parameter can take a changing number of entries. Inside `sum`, Go presents them as a slice, a view of a sequence of integers. Passing no entries gives a nil slice with length zero. The loop has nothing to visit, so the starting value of the total becomes the answer immediately.",
    "Starting the total with `prices[0]` would crash on the empty order because there is no first entry. Start at zero and include every supplied price in the loop. Zero leaves the price of any order unchanged when added.",
    "Can `sum(5, -2, 5)` handle a coupon in the middle?",
    "Yes. The total goes 0, 5, 3, 8. The negative price works like any other integer."
  ],
  '4.5': [
    "How do you hand over a job without doing it yet?",
    "The name `double` by itself is a function value. Its type tells `twice` that it can take one integer and produce one integer. That matching shape lets `twice` feed the answer straight back in. Read from the middle of `f(f(x))` outward. The inner call produces 6 and that 6 becomes the input to the next call.",
    "Passing `double(3)` as the second argument hands over 6. The compiler refuses because 6 cannot be called. Remove the parentheses and the input there so the function itself travels to `twice`.",
    "If `f` squares its input, what comes out for a starting value of 3?",
    "81. The first square is 9. The second call squares that new value."
  ],
  '4.6': [
    "Where does a ticket number live after the function returns?",
    "The returned function still uses `n`, a variable created by the surrounding call. Go keeps that variable available as long as the function needs it. A function with access to surrounding variables is a closure. Calling `machine` again creates a fresh variable, so the second dispenser can issue ticket 1 while the first dispenser is already at 2.",
    "Putting `n := 0` inside the returned function resets the count on every press. Every customer gets 1. Create the counter in the outer function so each dispenser gets one counter when built and reuses it on each press.",
    "After the three original prints, call `a()` one more time. What ticket appears?",
    "3. The press on b changed only b’s counter."
  ],
  '4.7': [
    "How does the tower remember unfinished additions?",
    "Each call has its own row count. The call for three rows needs the result for two rows, so its addition waits. The waiting calls form a stack, with the newest request on top. When zero returns, the additions finish in reverse order. One plus zero gives 1, two plus one gives 3, and three plus three gives 6.",
    "Changing the smaller call to `blocks(rows)` repeats the same request forever for a positive input. The stack can eventually run out of space. Make sure each call gets closer to a case that returns directly.",
    "Change only the stopping answer from 0 to 1. How tall is `blocks(3)` now?",
    "7. The extra block enters once at the bottom and gets carried through every waiting addition."
  ],
  '5.1': [
    "Why does the spare tray stay independent?",
    "An array value includes all its elements. Assigning `tray` to `other` copies the three integers as they stand at that moment, including the 5 you placed in the last slot. Go knows exactly how many integers the assignment covers because the length is part of the type. Later writes to either array affect only that array.",
    "The declaration `[3]int` can make slot 3 look tempting. The three positions are 0, 1 and 2. A fixed index of 3 is rejected at build time. Use `len(tray)-1` for the last position here.",
    "Move `other := tray` above `tray[2] = 5`. What ends up in the spare tray?",
    "It holds `[9 4 0]`. The last slot still contained its starting zero when the copy happened."
  ],
  '5.2': [
    "How does seat zero become seat one?",
    "A slice keeps a starting position in an array, a length and a capacity. For `seats[1:3]`, the start is B, the length is two and the capacity is three because D is still within reach. Positions inside the slice count from its own start. Adding zero to the start leads straight to B in the original array.",
    "Reading `pair[2]` panics even though D exists in the array. An index must fit the current length. Expand the window with `pair = pair[:3]` before reading that third seat.",
    "After X replaces B, what does `pair[1:]` show?",
    "Just `[C]`. This smaller window starts one place past X and ends at the original window’s edge."
  ],
  '5.3': [
    "How does the loop find the next price?",
    "The loop takes a copy of the slice description when it starts. That fixes the number of turns, but the description still leads to the same array. On each turn Go reads the current element into `price`. A change to a later slot can therefore affect what a future turn reads. There is no frozen copy of all the prices.",
    "Appending an extra price during this loop will leave it without a markup because the number of turns was already set. Finish gathering prices first, then start the loop that raises them.",
    "Set `prices[1] = 20` on the first turn only. What is the final list?",
    "`[4 21 10]`. The second turn picks up 20 from the shared array and adds one."
  ],
  '5.4': [
    "Why reserve six spaces for two scores?",
    "Length counts entries you can read today. Capacity counts how many will fit before growth needs a different array. Creating the slice with length two gives you two real scores, both starting at zero. The remaining four spaces can take new scores later. Reserving room helps when you already have a good estimate of the final count.",
    "Appending the first real score to a length-two slice puts it after both zeros. If the scoreboard should start blank, make the length zero and reserve six spaces. Then the first append fills position zero.",
    "Set `scores[1] = 9`. What happens to length and capacity?",
    "They stay 2 and 6. Replacing a score uses a slot that already counted toward the length."
  ],
  '5.5': [
    "Why can two lists suddenly stop sharing?",
    "The first append has a free slot, so `a` and `b` point into the same array with different lengths. The second append needs three places and only two fit. Go allocates a larger array, copies the two existing integers across and adds 9. The returned `c` leads to this new storage. The earlier slices keep their original array alive.",
    "A second append to `a` can overwrite the 6 visible through `b`. Both appends start writing just past the length of `a`. To extend the latest list, keep appending to the returned slice.",
    "After both prints, set `a[0] = 5`. What do `b[0]` and `c[0]` show?",
    "5 and 1. The original pair still shares its first slot. The longer list has its own."
  ],
  '5.6': [
    "How does copying a route give you a safe draft?",
    "The call to `make` creates separate slots for the draft. The call to `copy` fills those slots with the string values from the route. The underlying letters can safely be shared because Go strings are immutable. Replacing one draft stop changes which text that slot refers to, leaving the corresponding route slot alone.",
    "Giving the draft zero length and enough capacity still copies zero entries. The next write to position 1 would panic. Make the destination long enough for the stops you want before calling `copy`.",
    "Copy just `route[1:]` into the original three-slot draft. What is there before the edit?",
    "B, C and an empty string. Only two entries come across, so the last slot keeps its zero value."
  ],
  '5.7': [
    "Why do the winners keep their finishing order?",
    "The loop reads each score in its original order and adds a passing score to the end of a separate result. There is no comparison between two players, only between each player and the cutoff. That makes the work grow with the number of scores inspected, even when nobody earns a place on the shortlist.",
    "Starting with `make([]int, len(scores))` puts four zeros on the list before anyone qualifies. Reserve space with `make([]int, 0, len(scores))` instead. Now the list grows only when a score passes.",
    "Try the scores `7, 8, 7, 3` with the same cutoff. Who makes it?",
    "`[7 8 7]`. Both sevens pass. The filter keeps repeated entries and leaves the eight in the middle."
  ],
  '6.1': [
    "How does a map find an apple so quickly?",
    "Go uses a calculation called a hash to turn the key’s bytes into a number that guides the search to likely storage locations. Different keys can lead to the same area, so Go also checks the actual keys for equality. Finding apple again lets Go replace its price in the existing entry. Pear needs an entry of its own.",
    "Looking up `\"Apple\"` gets zero here. The capital letter makes it a different key. Agree on one spelling when adding and reading prices, and check the presence flag if a free item is possible.",
    "Set `prices[\"apple\"] = 0`. How many fruits are listed now?",
    "Two. A free apple still has an entry. Removing it takes `delete(prices, \"apple\")`."
  ],
  '6.2': [
    "How can two identical stock counts mean different things?",
    "A lookup can report both a value and whether a matching key exists. The printer sees zero before deletion because that is the recorded count. After deletion there is no count to read, so Go supplies the zero value for the map’s element type. The extra Boolean tells a shopkeeper whether to restock tea or check the catalog.",
    "Testing `n == 0` to decide whether a product exists sends both cases down the same path. Check `ok` first. Once you know the product is listed, use its count to decide whether it sold out.",
    "Delete tea twice. Does the second deletion cause a panic?",
    "No. Deleting a missing key leaves the map unchanged."
  ],
  '6.3': [
    "How does the first vote create its own counter?",
    "Think of `counts[name]++` as reading a number, adding one and writing it back under the same key. The first read for Ana gives the zero value of an integer. Writing 1 creates her entry. The next vote for Ana finds that existing number. The slice preserves individual votes while the map compresses them into totals by name.",
    "Changing the setup to `var counts map[string]int` gives a nil map. Reading a missing key still works, but the first write panics. Use `make` or an empty map literal before counting votes.",
    "Reverse the votes or shuffle them. Could the total change?",
    "No. Each vote adds one. Even the unspecified order of the final map walk leaves this sum unchanged."
  ],
  '6.4': [
    "How does Go find the right field in a book?",
    "A struct type describes the fields each value contains. The compiler knows where to find the loan flag within a Book, so `book.Loaned` can go straight to that field. A struct assignment copies the fields, including the current Boolean. The two copies can describe different lending decisions even though both display the same title.",
    "Misspell `Loaned` in the literal and the compiler reports an unknown field. Even capitalization matters. Use the exact field name in the type declaration so Go can check the value against the correct field type.",
    "Set the original loan flag to true immediately before copying it. What starts out in the copy?",
    "True. A copy takes the current field value, including changes made since the original was built."
  ],
  '6.5': [
    "Why does an extra point need a trip back to the map?",
    "The map owns the storage for its entries and can rearrange it as the map grows. Go lets you read a Player value but gives you no permanent address for the entry itself. Reading into `p` creates an ordinary variable whose fields you can edit. Writing the whole updated Player back replaces the record under key 7.",
    "Trying `team[7].Score++` fails because that field belongs to a struct retrieved from a map. Use the read, edit and replace sequence here. Check the presence flag first if the player might be absent.",
    "Save the updated `p` under key 8 instead. What score does key 7 have?",
    "Still 2. Key 8 now holds a separate Player with score 3."
  ],
  '6.6': [
    "How does a ticket know its row?",
    "Writing `Seat` by itself inside Ticket creates an embedded field named Seat. When you ask for `t.Row`, Go first looks for Row directly on Ticket. Finding a unique Row through the embedded Seat lets the compiler use that path. This shortcut is called promotion. Both ways of spelling the path lead to one stored row.",
    "Adding a separate `Row string` directly to Ticket changes what the shortcut means. Now `t.Row` finds that outer field first. Use `t.Seat.Row` when you need the row recorded on the embedded seat.",
    "Change `s.Number` to 9 after making the ticket. Which seat number appears?",
    "6. The ticket received a copy of the Seat value when it was created."
  ],
  '7.1': [
    "Why can a single write change both readings?",
    "There is one integer in this example. The value in `p` tells Go where that integer lives. Reading `*p` follows that address to fetch the current number. Putting `*p` on the left of an assignment takes the same trip to find a destination. The address stays the same even as the score there changes.",
    "Writing `p = 9` tries to replace an address with an integer. The types disagree. Use `*p = 9` to change the number, or assign another integer’s address to `p` to follow a different score.",
    "Save `q := p` before the update. What would `*q` show afterward?",
    "9. Both pointers hold copies of the same address, so they lead to the same updated score."
  ],
  '7.2': [
    "How can a copy still change the original?",
    "Both functions receive copies of their inputs. For `tryAdd`, the copied input is the number 5. Increasing it only changes a local number. For `add`, the copied input is the address of `tips`. The copy of the address still leads back to the original number. Following it lets the function write where the caller will look later.",
    "Reassigning `p` inside the function only changes the local pointer. For instance, `p = new(int)` would send the update to fresh storage. Keep the incoming address and write through it to update the caller’s total.",
    "Can you save `jar := &tips` and call `add(jar)`?",
    "Yes. The saved pointer already has the address the function needs. A single call raises 5 to 6."
  ],
  '7.3': [
    "Why is a missing reading different from zero?",
    "An integer can hold zero, but a pointer can also express that there is no integer to inspect. The nil check happens before Go tries to follow the address. Once `new(int)` provides a real integer initialized to zero, the same check passes. That distinction lets a thermometer report freezing weather separately from a disconnected sensor.",
    "Removing the early `return` lets the first call print a warning and then keep going. Following the nil pointer causes a panic. Keep the return or put the read inside an else branch.",
    "What if you call `display(new(int))` after the final 18?",
    "It prints 0. That call gets a fresh integer with its own starting value."
  ],
  '7.4': [
    "How can a dot follow an address?",
    "The compiler sees that `p` points to a List and Items belongs to that struct. It reads `p.Items` as `(*p).Items`. The update therefore lands on the original list. Later, `snapshot := *list` reads the entire struct into a separate variable. Its integer field starts at 3 and can change without affecting the original.",
    "Writing `*p.Items` puts the operations in the wrong order. Go selects the integer field first and then tries to follow that integer as a pointer. Use `p.Items` or make the order explicit with `(*p).Items`.",
    "What happens if you call `addItem(&snapshot)` after setting its count to zero?",
    "The final counts are 3 and 1. The address you supplied belongs to the snapshot."
  ],
  '7.5': [
    "How does Area get dimensions from empty parentheses?",
    "The rectangle before the dot supplies an input called the receiver. When you call `tile.Area()`, the method receives a copy of the tile as `r`. It has both dimensions available even though the ordinary input list is empty. Grouping this behavior with Rect lets different shapes have their own Area methods with their own calculations.",
    "Trying to print `tile.Area` leaves off the call. That expression gives you a function value. Add the parentheses to perform the calculation and get an integer you can print or multiply.",
    "What area would `Rect{Width: 8}.Area()` give?",
    "Zero. The missing height starts at zero, so the calculation is eight times zero."
  ],
  '7.6': [
    "Why do two identical increments behave differently?",
    "A receiver is an input to the method. The value receiver gets a Counter with a copied N field. The pointer receiver gets a way back to the original Counter. Since the variable `c` has an address, Go lets you write `c.Click()` as a shortcut for `(&c).Click()`. Both clicks reach the same field.",
    "Calling `Counter{}.Click()` fails because the pointer method needs an addressable receiver for that shortcut. Save the counter in a variable first. You then have a stable place to collect clicks and read the total.",
    "Run `c.Try()` once more between the two clicks. Does it steal a point?",
    "The real counter still reaches 2. Try increments a fresh copy and discards it."
  ],
  '7.7': [
    "How can a saved method remember yesterday’s score?",
    "When Go evaluates `s.Double` it saves the receiver with the method. Here the receiver type is Score, so the saved value is 4. Calling `later()` supplies that stored 4 even after the variable changes. A fresh call through `s` takes the receiver available at that moment, which explains why the same multiplication gives 14.",
    "Writing `later := s.Double()` performs the multiplication immediately and stores 8. A later `later()` then tries to call a number. Leave out the first pair of parentheses to keep the job for later.",
    "Save `again := s.Double` after assigning 7. Does that replace the receiver inside `later`?",
    "No. Each saved method keeps its own receiver. The two calls give 8 and 14."
  ],
  '8.1': [
    "How does a bell know which sound to play?",
    "Think of each Bell value as carrying a concrete value and information about its actual type. At build time Go checks that both Door and Bike have the required Ring method. When the loop calls `b.Ring()`, the concrete type determines which implementation runs. This selection is called dynamic dispatch. The loop can stay the same when a new bell joins.",
    "A method named Ring that prints a sound directly and returns nothing fails the Bell contract. The required result is a string. Return the sound and let the loop decide how to display it.",
    "If Bike starts returning `\"honk\"`, do you need to edit the loop?",
    "No. The method still has the required shape. The second call simply produces the new sound."
  ],
  '8.2': [
    "Why can a desk issue tickets but fail the interface check?",
    "Go lets you call a pointer method on a variable by automatically taking its address. Assigning to an interface follows a different rule. Go checks the methods belonging to the exact type being stored. The pointer type `*Desk` has Next. A plain Desk value lacks that pointer method. Storing the address also lets each request update one shared counter.",
    "Changing Next to a value receiver makes a plain Desk fit, but the count then resets on every call because each increment changes a copy. Keep the pointer receiver when tickets must have different numbers.",
    "After the two calls, what ticket does `desk.Next()` issue directly?",
    "3. The interface held the address of this very desk, so the first two tickets already changed its count."
  ],
  '8.3': [
    "How do two tiny contracts make one controller?",
    "Embedding Starter and Stopper collects their method requirements in Control. A value qualifies when it supplies both methods with matching inputs and results. The Lamp type can serve three roles without declaring a list of interfaces anywhere. A function that only needs to turn something on can ask for Starter and accept a wider range of devices.",
    "A device with `Start()` and `Shutdown()` fails the Control check even if shutting down has exactly the desired effect. Go checks names and signatures. Add a Stop method that calls Shutdown to provide the expected controls.",
    "Call `c.Stop()` first. Does Control enforce the order?",
    "No. It guarantees the available methods. This Lamp just prints off and then on because it keeps no state."
  ],
  '8.4': [
    "How can a type check fail safely?",
    "Putting 42 into `any` gives that whole number a concrete type, `int`. A type assertion asks whether the stored value has the requested type. The two-result form gives a failed check its own path. Asking for a string yields an empty string and false. The parcel remains intact for the later integer check.",
    "Writing `text := parcel.(string)` alone tells Go you are certain of the type. That certainty is misplaced here and the program panics. Ask for both results and check the Boolean before using the answer.",
    "Pack `int64(42)` instead. Does the `int` check still succeed?",
    "No. The value is numerically equal but its type is int64. The failed assertion gives zero, so the addition prints 1 alongside false."
  ],
  '8.5': [
    "How does a type switch unlock arithmetic?",
    "The loop variable has type `any`, which makes no promise that multiplication is possible. The type switch checks the concrete type carried by the current item. Inside the branch for just `int`, Go knows `v` is an integer and allows `v * 2`. Inside the string branch it knows `v` is text instead.",
    "Combining `case int, float64` makes the multiplication fail here. With several possible types in one case, `v` keeps the original interface type. Give each number type its own branch to use its arithmetic.",
    "Replace 3 with `3.0`. Will you still see total 6?",
    "No. The decimal literal enters the interface as a float64, so the existing switch sends it to default."
  ],
  '8.6': [
    "How can an empty pointer fill a box?",
    "Imagine two spaces on the box label, one for a concrete type and one for its value. Initially both are empty. Assigning `p` fills the type space with `*int` even though the pointer value is nil. That type is enough to make the interface unequal to nil. The `%T` printer lets you see the type that survived.",
    "Checking `box != nil` alone cannot protect a later pointer read. Recover the pointer with `q, ok := box.(*int)` and check `ok && q != nil` before reading `*q`. That checks both the label and its contents.",
    "With the original typed pointer still inside, what does `box == (*int)(nil)` report?",
    "True. The right side now carries the same pointer type and the same nil pointer value as the contents of the box."
  ]
}
