export const rust: Record<string, [string,string,string,string,string]> = {
  "1.1": [
    "How does a file turn into a talking sign?",
    "There are two moments behind Run. First the compiler reads the recipe. It recognises `println!` as a macro, a tool that builds the code needed to format and display this particular message. Once the checks pass, the resulting program can start. Only then does `main` run and send the greeting to the stream of text you see in Output.",
    "A tiny missing quote can make Rust underline several lines. The compiler keeps looking for the end of your message and may swallow the closing braces as text. Pair up the quotes first, then check the brackets.",
    "What if the greeting itself says `2 + 3`?",
    "The sign reads `2 + 3`. Inside quotes those marks are characters. To see the sum, give Rust a calculation outside the quotes with `println!(\"{}\", 2 + 3);`."
  ],
  "1.2": [
    "How does Rust know where the 7 belongs?",
    "Imagine two strips of paper with a gap between them. Rust reads the format string at compile time and matches the gap `{}` to the next argument. When the program runs, it turns that number into printable digits. The final two calls share a line because a line break is another character that only `println!` adds automatically.",
    "An extra pair of braces needs another value. Even a call that will never run gets its slots checked. To put actual braces on the ticket, double each brace in the format string, as in `\"{{VIP}}\"`.",
    "What would `println!(\"Ticket {{}} {}\", 7);` print?",
    "`Ticket {} 7`. The doubled braces print literally. The final pair is the only slot that uses the number."
  ],
  "1.3": [
    "Why can a whole line of code disappear?",
    "When Rust reads a source file it groups characters into meaningful pieces called tokens. Outside a quoted message, `//` starts an ordinary line comment. Rust treats that note like space when building instructions. The running traffic light has no Amber instruction to skip, so there is no time spent checking whether Amber should light up.",
    "Typing `//` inside the message puts two slashes on the sign. To switch off a call, put the slashes before its name. Keep the final closing brace on another line so the comment leaves it alone.",
    "What if the Red and Green calls share one line, separated by a semicolon?",
    "Each still prints on its own line. Source lines organise the recipe. Each `println!` supplies a line break in the output."
  ],
  "1.4": [
    "Why does one typo silence the entire sign?",
    "Before a program can run, Rust has to connect each name to its meaning. The exclamation mark tells it to search for a macro named `println`. If the name is wrong, there is no instruction to generate for that call. Compilation stops, even if several perfectly good print calls came before the typo. This catches the mistake before the sign opens for business.",
    "A suggestion in a diagnostic is the compiler’s best guess. Deleting the exclamation mark asks for a function instead. Read the kind of item Rust expects and put the mark back if you meant the printing macro.",
    "A correct `println!(\"Welcome\");` comes before a misspelled macro. Does Welcome appear?",
    "No. Rust needs to build the whole program successfully before it starts executing the first instruction."
  ],
  "1.5": [
    "How does Cargo find the train to run?",
    "Cargo reads a project description called `Cargo.toml`. In a fresh application it knows to look in `src/main.rs` for the program. It tracks the ingredients used to build it. On a second run with the same ingredients, Cargo can reuse the executable it already made. The greeting still appears because running that executable is a separate step.",
    "Entering `cargo run` inside `main` mixes two audiences. Cargo commands belong in the terminal, in your project directory. The Rust file contains the instructions for the program itself. Here the Run button handles building and starting it.",
    "What happens if you run `cargo build` twice without editing the greeting?",
    "Neither build prints All aboard! Cargo may report a quick finish the second time. Ask for `cargo run` to actually start the program."
  ],
  "2.1": [
    "How can one name fill two blanks?",
    "The name `stars` is a label Rust connects to the value 5. During compilation the formatting macro looks up each name inside braces in the surrounding code. Both slots refer to the same binding, the connection between a name and a value. Displaying it leaves it available for the next slot. The plus sign in the middle is part of the printed design.",
    "A slot such as `{stars + stars}` cannot hold an arbitrary calculation. Give the expression to the macro as another argument instead. Try `println!(\"{}\", stars + stars);` to calculate the total and print it once.",
    "What does `println!(\"{stars}{stars}\");` show?",
    "`55`. The two copies of the digit land side by side. Rust inserts no space or addition between adjacent slots."
  ],
  "2.2": [
    "Why can a score appear on both sides of an equals sign?",
    "Read the first update from the right. Rust takes the current score of 4 and computes a fresh number, 7. Only when that calculation is ready does the assignment replace the old value. The doubling step reads 7. This sequence explains why each update has a clear starting point, even when the same name appears twice in the instruction.",
    "Writing `score == score + 3;` asks a yes-or-no question and throws away the answer. The score stays at 4 for the doubling step. Use a single equals sign to store the calculated result.",
    "Imagine the first update is `score = score + score;`. What reaches the scoreboard?",
    "`16`. Both reads see 4 before the new 8 is stored. The final doubling turns 8 into 16."
  ],
  "2.3": [
    "How do two calculations account for every apple?",
    "Whole-number division answers how many complete rounds of handing out apples will fit. The remainder tracks what still sits in the basket. You can check the accounting by rebuilding the starting pile with `friends * each + left`. Here, four piles of three plus one spare make thirteen. This same trick splits minutes into hours and leftover minutes.",
    "A guest count of zero makes both operations undefined. Rust can reject a visible division by zero during compilation. If a zero arrives while running, division panics. Check `friends > 0` before doing either calculation.",
    "Two apples, five friends. Does anyone get a whole apple under this rule?",
    "Each gets zero and two remain. There are too few apples to complete even one equal round."
  ],
  "2.4": [
    "Why does a single letter need a type?",
    "Values have jobs before they ever become printed text. A `bool` answers a question, a `char` represents a single Unicode scalar value such as N, and an `f64` stores a number in a binary format that can represent fractions. The compiler uses those distinctions to select valid operations and how to display each value. They can all appear on the same line.",
    "A north-east wind needs two letters. Writing `'NE'` fails because a character holds only one scalar value. For several letters use a text slice, as in `let wind: &str = \"NE\";`.",
    "Would `let rain: bool = \"false\";` work if the sign should say false?",
    "No. Quotes make text. Supply `false` directly so the program can also use the value to decide whether to open an umbrella."
  ],
  "2.5": [
    "How can a number turn into a ticket label?",
    "Think of three name tags handed out in sequence. Each new `let` first finishes the expression on its right, where the previous tag is still visible. Only then does the fresh tag take over. The first two values support arithmetic. The third owns the formatted words, so from there on Rust checks uses of `tickets` as text.",
    "After formatting, `tickets * 2` asks Rust to multiply a string by an integer. It cannot do that. Double the number before making the label, or keep the number under one name and the label under another.",
    "Add `let tickets = tickets + 1;` just before formatting. What appears?",
    "`6 tickets`. The extra binding sees the numeric value 5. The format call then sees the newest number, 6."
  ],
  "3.1": [
    "How does a ride choose one path?",
    "The comparison produces a temporary answer, `true` or `false`. The `if` uses that answer to choose which instructions run. With four coins the first block runs and control jumps past the second. Both paths then meet after the closing brace. This gives you a natural spot for anything every visitor should see, such as a sign pointing to the exit.",
    "A number alone cannot open the gate. Writing `if coins` leaves the rule ambiguous. Having a coin, having three and having exactly three are different tests. Write the comparison that expresses the price rule.",
    "If you add `println!(\"Next!\");` after the entire decision, who sees it?",
    "Everyone. The chosen branch runs first, then either path leads to the same Next! message."
  ],
  "3.2": [
    "Why can a decision live inside a variable?",
    "Here the decision is an expression, a piece of code that produces a value. Each winning block finishes with a piece of text. Rust can therefore give `prize` one predictable type before knowing anyone’s score. At the booth, only the chosen block supplies the value. The printer can use it without repeating the prize rules.",
    "An extra semicolon after `\"kite\"` throws away the text. That block now produces `()`, the empty value, while its neighbours produce text. Remove the inner semicolon and keep the one after the whole assignment.",
    "Could a losing score give the number `0` while the winners get words?",
    "Rust rejects that combination because the branches disagree on the type. A text label such as `\"0 prizes\"` fits the other branches."
  ],
  "3.3": [
    "How does the countdown know when to look again?",
    "Picture a finger pointing at the next instruction. At the end of the loop body it jumps back to the comparison. Rust evaluates `seconds > 0` again using the updated number. When the last pass subtracts one from 1, the next comparison fails. The finger finally moves past the loop to the launch message.",
    "Saving the initial test in `let running = seconds > 0;` and looping on `running` freezes the first answer. Updating seconds cannot update an already calculated Boolean. Keep the comparison in the loop header so it sees each new value.",
    "What numbers appear if you subtract one before printing, starting from 3?",
    "`2`, `1` and `0`. The last turn passed the test with 1, so the print still happens after the subtraction."
  ],
  "3.4": [
    "How does the usher keep moving past a broken seat?",
    "The range is a little number dispenser called an iterator. The loop asks it for one seat at a time. By the time the body sees 2, the dispenser has already handed that number over. A `continue` skips straight to requesting the next item. The range can count along without first building a list of every seat.",
    "Putting the print before the check still announces seat 2. A jump changes what happens next. It cannot take back text already sent to Output. Check the seat before doing anything that visitors can see.",
    "What would replacing `continue` with `break` announce?",
    "Only `Seat 1`. At seat 2 the loop ends altogether, so nobody requests seats 3 and 4."
  ],
  "3.5": [
    "Why can a five-token target pay out six?",
    "The machine adds two whole tokens before it looks at the total. Its reachable totals are 2, 4, 6 and so on. A threshold asks when you first reach or pass a mark. The value carried out by `break tokens` is the actual total at that instant. That becomes the result of the entire loop expression.",
    "An equality test for 5 can never succeed with this pattern of deposits. The machine keeps adding until interrupted or until arithmetic fails. Use `>=` so a jump across the target still counts as success.",
    "Keep the target at 5 but put `break 99;` inside the winning block. What prints?",
    "`99 tokens`. The counter reaches 6, but the value after `break` is the prize passed to the assignment."
  ],
  "4.1": [
    "How does one announcer handle different seats?",
    "A call gives the function a fresh set of local names for that visit. The first visit gives `seat` the value 3. When the function finishes, execution picks up just after that call in `main`. The second visit gives `seat` the value 8. The same instructions can serve both visitors without keeping a shared seat number between calls.",
    "Writing `println!(\"{seat}\");` inside `main` cannot reach into a finished call. A parameter belongs to the function that names it. If the caller needs that number too, name it in `main` and pass it along.",
    "Can you put the entire definition of `announce` below `main`?",
    "Yes. Rust resolves the function name across this module. The order of the calls inside `main` still decides which seat is announced first."
  ],
  "4.2": [
    "Why is returning a price different from showing it?",
    "The arrow in `-> i32` promises that each successful call will give its caller a whole number. You can mentally replace `cost(3, 4)` with 12 wherever it appears in a calculation. The function stays useful for a shopping cart, a receipt or a refund because the caller decides what to do with that number.",
    "Replacing the multiplication with `println!(\"{}\", tickets * price)` prints a number but gives the caller `()`. That breaks the promise in the signature. Keep the multiplication as the function’s result and print the final bill in `main`.",
    "If a customer pays `cost(2, cost(1, 4))` plus the snack, how many coins?",
    "Ten. The inner call supplies a price of 4, the outer call charges 8 for two rides, and the snack adds 2."
  ],
  "4.3": [
    "How does Rust find the right score?",
    "A block sets a boundary around the names introduced inside it. Rust works out which declaration each use belongs to while compiling. In the bonus calculation the right side can still see the outside score. Once the inner declaration is complete, that nearer name wins. After the block the original name is visible again, with its value untouched.",
    "Declaring `let bonus = score + 2;` inside the block and printing `bonus` outside fails. To send a value out, use `let bonus = { score + 2 };` so the outer declaration receives the result.",
    "Add another inner block with `let score = score * 2;` after the bonus print. What could it display?",
    "`20`. Its nearest visible score starts at 10. The two outer scores remain 10 and 8 in their respective blocks."
  ],
  "4.4": [
    "Why does the order on a ticket matter?",
    "A tuple gives each position a fixed job. Rust can tell that position zero contains a character and position one contains an integer before the program runs. The pattern on the left of `let` hands each position a local name. Both small values support copying, so unpacking this ticket still leaves the original pair usable.",
    "Writing `ticket[1]` treats the pair like a list of interchangeable values. Rust needs a fixed field number for tuple access because the types can differ. Write `ticket.1` or unpack the pair into meaningful names.",
    "Swap the names to `let (seat, gate) = ticket;` and keep the original print. What appears?",
    "`7B`. The names have no special power. The first receives the character and the second receives the number, then the print asks for gate first."
  ],
  "4.5": [
    "How can Rust jump straight to the middle score?",
    "Array elements sit side by side, each taking the same amount of space. An `i32` occupies four bytes. To find position 1, a program can start at the beginning and skip exactly four bytes. The length in the array type gives Rust a boundary for checking an index. Finding one score requires no tour through all the earlier scores.",
    "There are three scores but `scores[3]` goes one past the end. Rust can spot this fixed mistake before running. For positions supplied by a user, `scores.get(position)` gives you a way to handle a missing score.",
    "Swap the first and middle scores. Which printed number changes?",
    "The middle becomes 4. The total stays 15 because the loop still adds each of the same three numbers once."
  ],
  "5.1": [
    "How does a ticket make room for more letters?",
    "A `String` keeps track of three things. A pointer tells it where its bytes live, a length counts the bytes in use and a capacity describes the room available. `String::from(\"Pier\")` gives the ticket its own storage. Appending two bytes may need a larger allocation. Rust updates the details so the same name still finds the complete text.",
    "Replacing the first line with `let mut ticket = \"Pier\";` gives you a borrowed piece of text. The name can change, but that text has no growable buffer of its own. Keep the owned `String` for appending.",
    "What does `ticket.len()` report after adding `\" 4\"`?",
    "Six bytes. The space counts too. Spare capacity in the buffer never contributes to the length."
  ],
  "5.2": [
    "Why does the desk lose its ticket?",
    "The ticket’s text already lives in a buffer. Passing ownership to `guest` lets Rust keep using that buffer without duplicating its contents. If two independent owners both believed they should release the same storage, the second cleanup could damage memory. Rust prevents this at compile time by ending the desk’s access when the ticket moves.",
    "Making `desk` mutable cannot restore a moved value. That permission concerns changes to a value you still own. If the desk should only show the guest the text, try `let guest = &desk;` to lend a view instead.",
    "Would a thousand-letter ticket need a thousand letters copied during the handover?",
    "No. Moving a String transfers responsibility for its existing buffer. The amount of text in that buffer does not determine the work of moving the small handle."
  ],
  "5.3": [
    "Why is a second price cheaper than a second sign?",
    "A small integer carries its value directly. Copying the bits of 3 gives each variable everything it needs. A String also manages a separate buffer. Cloning it gives the second sign its own text storage, so appending an exclamation mark has no effect on the first. For a long menu, copying all those letters takes real work.",
    "Using `let mut other = &sign;` only makes the reference variable reassignable. It still points to shared text that cannot be edited through this reference. Use a clone when you genuinely need two independently editable signs.",
    "If you clone the finished second sign and add another exclamation mark to the clone, what do the three signs say?",
    "`Tea`, `Tea!` and `Tea!!`. Each clone starts with the letters present at the moment you make it."
  ],
  "5.4": [
    "How does Rust remember to clean up the stamp?",
    "A variable that still owns a String at the end of its block has a cleanup job. Rust arranges for that String to be dropped, which releases its text buffer. Nested blocks let you finish one job while the rest of the program continues. Here the stamp’s storage can be released even while the fair’s sign is still needed.",
    "The compiler usually rejects a reference to the stamp that would be read after this block. It would point into released storage. If you need the actual stamp later, let the block return its owned String to an outer variable.",
    "Suppose the block ends with the expression `stamp` and you assign the block to `let souvenir`. Can you display it later?",
    "Yes. The String moves into `souvenir`. The inner name disappears, but cleanup follows the owner that now holds the text."
  ],
  "5.5": [
    "How can the printer change an immutable ticket?",
    "The original `ticket` binding gives up its String at the call. The receiving function gets a new binding called `pass` and is free to declare it mutable. Rust checks permission to edit through that new binding. The final expression hands the String back to the caller. It can travel through several printers without a separate copy at every stop.",
    "Calling `stamp(ticket);` on its own discards the returned ticket, and the original has already moved. There is no ticket left to print under the old name. Save the result in `ready` or bind it to a fresh `ticket`.",
    "If you remove `mut` from the parameter and add it to the original ticket instead, can the printer still stamp it?",
    "No. The call creates a separate local binding. The permission needed by `push_str` must be present where that method is called."
  ],
  "6.1": [
    "How can a helper measure a ticket without taking it?",
    "A shared reference carries a way to reach the original String. The helper follows it to read the stored byte length. Counting the bytes is already done whenever the String changes, so asking for its length takes the same kind of quick lookup for a short ticket and a novel. Returning a number leaves the owner free to keep using the ticket.",
    "A string literal like `\"A72\"` is already borrowed text of type `&str`. The helper currently requires a reference to an owned String. Make its parameter `pass: &str` and it can accept the literal or a borrowed String.",
    "After measuring the ticket, could you call `drop(ticket);` and still print just `bytes`?",
    "Yes. The returned number is independent of the String. It needs no reference back to the text once the measurement is finished."
  ],
  "6.2": [
    "Why does a star survive the trip back from the helper?",
    "An exclusive reference gives the printer temporary permission to change the very String that `ticket` owns. Even if adding a star needs a larger buffer, the printer can update the original String’s pointer and length. When the call ends, the caller sees those changes directly. There is no replacement ticket to assign or return.",
    "Passing `&mut ticket.clone()` can look convincing. It stamps a temporary duplicate, which is then discarded, so the original ticket prints unchanged. Pass `&mut ticket` if the original must receive the star.",
    "Will `let receipt = stamp(&mut ticket);` put the new text in `receipt`?",
    "No. The helper has no return type written, so its result is the empty value `()`. Look at `ticket` to see the star."
  ],
  "6.3": [
    "How does Rust know when the last reader is finished?",
    "Rust examines where each reference can still be used. Here both readers finish at the first print, although their names remain in the surrounding block. This leaves an opening for the writer. Appending could even replace the text buffer. Keeping an old view alive across a change like that could leave a reader looking at the wrong storage.",
    "Taking a second `&mut sign` while planning to use the first pen again creates overlapping exclusive access. Rust rejects it even if each pen would add a different word. Finish using the first pen before borrowing another.",
    "What if the first print only uses `a`, and `b` is never used at all?",
    "The writer can still proceed. The unused reader may earn a warning, but it has no later use that would keep the borrow alive."
  ],
  "6.4": [
    "How can two seats become a tiny list without copying?",
    "A borrowed slice records where its first element lives and how many elements belong to the view. For `1..3` that starting point is the original 7 and the length is two. When you ask for `pair[0]`, Rust starts at that new beginning. It checks requests against the view’s length, even though the original row is longer.",
    "`pair[2]` is outside this window, even though an 8 exists at position 2 in the original array. A bad index can panic. Use `pair.get(2)` to check safely or widen the range if you need a third entry.",
    "What do you get from `&seats[2..2]`?",
    "An empty slice. The start is already at the stopping point, so its length is zero. You can measure it but cannot read a first seat."
  ],
  "6.5": [
    "Why is slicing a café sign trickier than slicing seats?",
    "A string slice promises that its bytes make valid UTF-8 text. Some letters occupy several bytes. In this sign the first three letters take one byte each, then é occupies positions 3 and 4 together. Rust checks that both ends of a requested range fall between complete characters. This lets later code trust the text without checking every letter again.",
    "`&sign[..4]` cuts through é and panics when the slice is made. If a cut comes from an uncertain measurement, use `sign.get(..4)` and handle the missing result. For the entire word use the boundary at 5.",
    "What does `badge(&sign[3..5]);` print?",
    "`[é]`. The range starts just before both bytes and stops just after them. The badge receives one complete character."
  ],
  "7.1": [
    "Why does the prize card have named fields?",
    "Each `Prize` value carries its own field values. Rust knows their types from the definition and can work out where each field sits in memory. Looking up `prize.cost` needs no search for the letters in the word cost. The label guides the compiler. The stored number is ready for arithmetic while the name still owns its text.",
    "A missing field such as `cost` does not automatically become zero. Rust prevents the unfinished card from being used. Supply both fields when constructing it, even if one of the prizes really is free.",
    "Can you give a second prize the same name with `name: prize.name` and then print both names?",
    "That moves the String to the second prize. Clone the name if both prizes should keep their own copy."
  ],
  "7.2": [
    "How does total know which prize to charge for?",
    "Method syntax hides one input in plain sight. The call `kite.total(3)` works here like `Prize::total(&kite, 3)`. Rust sees that the method expects a shared reference and borrows the kite automatically. The method reads this particular prize’s cost through that reference. Both the same kite and the same method remain available for another quote.",
    "A call like `Prize::total(3)` leaves out the receiver, the prize whose price you need. Use the dot form on an actual prize or pass the reference explicitly before the count in the longer form.",
    "What does `kite.total(2) + kite.total(1)` cost?",
    "Twelve stars. Two temporary shared borrows both read the same price of 4. Neither changes it."
  ],
  "7.3": [
    "How does the second call remember the first reward?",
    "There is one card and two short visits to it. Rust automatically lends the method exclusive access to that card for each call. The first visit reads 2 and writes 5 back into the same field. That borrow finishes, leaving the second visit free to start from 5. The method needs no separate memory of previous rewards.",
    "Changing the receiver to `mut self` lets the method edit a card it now owns. The first call consumes the card, leaving the next call with a moved value. Keep `&mut self` for repeated visits to one card.",
    "Can you add `card.earn(card.stars);` after both calls?",
    "Yes. Rust allows this short read while preparing the method arguments. It reads 6 before the update begins, so the card reaches 12."
  ],
  "7.4": [
    "Why can the compiler tell when a prize is missing?",
    "The enum definition gives Rust a complete catalogue of possible sides. You can picture each value as carrying a little label identifying its variant. During compilation Rust checks whether the patterns cover every possible label. At runtime only the matching branch supplies the prize. Adding a new variant can expose decisions throughout a program that need revisiting.",
    "A catch-all `_` covers even variants you add next year. That can silently give a new side an old prize. Write the two names explicitly when a future rule change deserves a reminder from the compiler.",
    "If the array contains only Heads, may you remove the Tails arm?",
    "No. Rust checks the full type of the value being matched, even when this particular supply of coins has only one side."
  ],
  "7.5": [
    "How does one envelope hold stars and another hold nothing?",
    "Each reward has a variant that tells the program how to interpret it. Only the Stars form carries a number. A pattern can examine that number directly, or give it a name for the chosen branch. This lets Rust ensure that `n` exists whenever the program prints it. The Retry branch has no invented star count to remember.",
    "Putting `Reward::Stars(n)` before the zero case accepts every star envelope, including zero. The special branch becomes unreachable and Rust can warn you. Check the special number first, then unpack everything else with the general pattern.",
    "Can the Retry branch print the `n` from a previous envelope?",
    "No. The name belongs to the Stars branch for one match. A fresh envelope must supply its own data."
  ],
  "8.1": [
    "How does Rust prevent reading a seat that isn’t there?",
    "A position is just a number. Before making a reference to an element, `get` checks whether that position fits within the list. On success the Some case holds a reference into the existing list. On failure the None case carries no reference. The match opens the successful case before the program gets a name it can display.",
    "Using `seats.get(position).unwrap()` promises that the seat exists. The second request breaks that promise and the program panics. Keep the match when visitors can ask for numbers outside your seating plan.",
    "What happens if the second name is an empty string?",
    "Position 1 still exists, so you get a blank line. The missing-seat message belongs only to a position that has no entry."
  ],
  "8.2": [
    "Why give a discount its own pattern?",
    "The pattern `Some(amount)` does two jobs together. It tests whether the value has the right shape and, on success, makes its contents available under a new name. You can read `if let` as a match with one interesting arm and a quiet fallback. The amount only exists inside the branch where the test succeeded.",
    "A plain `let Some(amount) = code;` needs a plan for None. Without one, Rust cannot guarantee that the next line has an amount to use. Keep `if let` when ignoring a missing code is intentional.",
    "Insert `Some(5)` twice in a row. Does the second coupon replace the first?",
    "No. The array stores each entry separately. The pattern succeeds once for each one, producing two matching lines."
  ],
  "8.3": [
    "How can a failed order be a useful answer?",
    "The two type names inside `Result<u32, String>` describe separate routes. A successful call provides a number ready for arithmetic. A failed one provides a message the booth can display. A rejection travels back through the same ordinary return path as a booking. The caller chooses to print it and continue accepting orders, so one big request cannot spoil the next visitor’s turn.",
    "Using `book(count).unwrap()` stops the program at the first rejected order. The next visitor never gets a turn. Match the result at the counter where you can explain the problem and decide what happens next.",
    "If the order list is `[4, 4]`, does the second order exceed the limit?",
    "Both succeed. Each call checks just one order. A daily limit would also need a stored running total."
  ],
  "8.4": [
    "How does a string become a number?",
    "The slice returned by `trim` points past any outside whitespace. Parsing then checks the characters against the requested number format and whether the value fits. An English word has no place in that sequence of decimal digits. A very long string of digits can fail too, because even a valid-looking number may exceed what a `u32` can hold.",
    "Calling `parse` directly on the original spaced answer rejects it. Trimming helps at the ends, but a space in the middle still spoils a number. Decide what inputs the ticket machine should accept before cleaning them up.",
    "What happens with `\"003\"` and `\"3.0\"`?",
    "The first becomes 3 and prints 6. The decimal point fails the whole-number format, even though the mathematical value is the same."
  ],
  "8.5": [
    "How does a question mark find the exit?",
    "Imagine a tiny match at each `?`. A success hands the number to the next part of the expression. A failure immediately returns an error from `lower`. Both parsers here already use the error type promised by `lower`, so they can pass it straight back. The surrounding loop in `main` gets a result either way and can try another pair.",
    "Moving `?` directly into this version of `main` fails because its return type is `()`. Keep a helper that returns a Result, then decide how to present the error in the caller.",
    "If both inputs are `\"9\"`, does the second question mark send an error back?",
    "No. Both parse successfully. The minimum of two equal numbers is that number, so the caller displays `Seat 9`."
  ],
  "9.1": [
    "Why is the last song easy to remove?",
    "The vector stores its entries side by side, so its length tells Rust exactly where the final entry lives. Here each entry is a borrowed view of a song title. Popping Sea hands that view back to you and shortens the occupied part of the list. Sun and Sky stay where they were. The now-unused space can welcome another song.",
    "Calling `songs.remove(0)` instead removes Sun and shifts every later entry towards the front. On an empty playlist that index would panic. Keep `pop` for undoing the most recent addition, especially when the playlist might be empty.",
    "If you push Moon immediately after removing Sea, does the vector need a bigger buffer?",
    "No. Popping left a spare slot, so Moon fits there. The playlist now has three titles again."
  ],
  "9.2": [
    "How does a vote find the right counter?",
    "A hash function uses the bytes of a flavour’s name to guide the map towards a possible storage spot. Rust also checks the actual key for equality, so two different names can still be told apart when their search paths overlap. The entry method lets you look up a counter and handle its absence together. You get exclusive access to the resulting number.",
    "Calling `votes.insert(flavor, 1)` for every vote replaces the existing value with 1. The final tally forgets earlier votes. Use `or_insert(0)` to initialise only a new entry, then increment the number in that slot.",
    "If the last vote becomes `\"Lime\"` with a capital letter, how many votes does `\"lime\"` get?",
    "One. These keys compare by their text, including case. They lead to two separate counters."
  ],
  "9.3": [
    "Why can one café have different measurements?",
    "UTF-8 uses small units called bytes to encode text. A string slice already carries its byte length, so `len` can answer immediately. Counting Unicode scalar values requires interpreting the sequence to find the individual values. Even that count can differ from what a reader sees, because separate marks can combine on screen into what looks like one letter.",
    "Trying `sign[3]` asks Rust to treat a string like an array of equal-size characters. It rejects that shortcut. For the fourth scalar value, use `sign.chars().nth(3)` and handle the possibility of a missing character.",
    "What would the sign `\"A🦀B\"` report?",
    "Six bytes and three chars. A and B each take one byte, while the crab needs four. The crab is one Unicode scalar value."
  ],
  "9.4": [
    "How does the reward remember a bonus?",
    "Think of the closure as a tiny object carrying the rule and whatever access the rule needs. Adding the bonus only requires reading it, so here Rust can capture a shared reference. Each call receives its own score while looking up the same bonus. The compiler figures out the capture from how the closure uses its surroundings.",
    "Trying to change a mutable bonus between these calls conflicts with the closure’s ongoing shared borrow. For a rule that should keep the original integer, write `move |score| score + bonus`. That captures a copy of this integer.",
    "Make the bonus mutable, use that move closure, and set the outside bonus to 100 after creating the rule. What does `reward(5)` return?",
    "Eight. The closure already captured the original 3. Changing the separate outside variable leaves the stored copy alone."
  ],
  "9.5": [
    "How does a chain of tiny rules process a whole list?",
    "Imagine the collector asking for one finished ticket. The mapping step asks the filter for an accepted score. The filter tries 3, rejects it, then accepts 5. Only that accepted number reaches the doubling step. The first ticket can therefore be produced before 8 has even been examined. These adapters describe how to fetch items without requiring a new list after every rule.",
    "Removing the destination type can leave `collect` unsure what to build, since many collections accept an iterator. Specify `Vec<i32>` on the binding or write `collect::<Vec<i32>>()` to request a growable list of whole numbers.",
    "Place `.take(1)` immediately after the filter. Which tickets are printed?",
    "`[10]`. The first acceptable score is 5. Once it has supplied one item, the new step ends the stream."
  ],
  "10.1": [
    "How can the same flip work on numbers and names?",
    "The compiler checks the function body using the promise that both arguments share a type. Swapping positions needs no knowledge of how to add or compare the values. When the program uses the function with numbers and with text, Rust can generate specialised versions for those concrete types. This process is called monomorphisation. Each call’s result type is known before it runs.",
    "Trying to print `a` inside the generic function introduces a new requirement. Some types have no ordinary text representation. Keep the display in the caller, or add a `Display` bound if printing is genuinely part of the job.",
    "Could this function flip two owned Strings even though it never calls `clone`?",
    "Yes. The function moves both Strings into the returned tuple in reverse order. It has no need for duplicate text."
  ],
  "10.2": [
    "Why can two parcels have different sizes?",
    "A generic struct is a plan for a family of types. Once Rust knows what `T` means for a particular parcel, it knows the size and alignment needed for its item. One parcel can store a borrowed text view, another a whole number. Both keep a `u32` identifier. Rust can check each field access without asking the parcel at runtime what it contains.",
    "Trying to put `gift` and `clue` into one ordinary array fails because their complete types differ. Use a tuple for two fixed positions or design an enum with a variant for each kind of cargo.",
    "Can the clue’s item change from 42 to `\"Map\"` if you make the clue mutable?",
    "No. Mutability lets you replace the item with another integer. This parcel’s type still fixes the kind of cargo it accepts."
  ],
  "10.3": [
    "How does Rust decide which sound to play?",
    "The trait describes a method that callers can count on. The implementations supply the details. Here Rust knows the exact type of each receiver, so it can select the correct method while compiling. A Drum with no fields still has its own type. That identity is enough to select boom even though the drum stores no recording or name.",
    "An implementation that returns a `String` where the trait promises `&str` breaks the agreement. One result owns text and the other borrows it. Return the borrowed sound literal directly to keep both instruments compatible with the trait.",
    "What would `println!(\"{} {}\", Bell.sound(), Bell.sound());` produce?",
    "`ding ding`. Both receivers have type Bell, so both expressions use the Bell implementation."
  ],
  "10.4": [
    "Why must the tag maker ask for permission to print?",
    "The compiler checks the generic function against the requirements written in its signature. It needs proof that every permitted item has a way to turn itself into ordinary display text. The `Display` bound supplies that proof. Each supported type controls its own formatting. As a result the tag maker can print both an integer and a name without knowing how either is stored.",
    "Switching to `{item:?}` requests the separate `Debug` formatting trait. A type may offer one style without the other. If you want diagnostic tags, import `std::fmt::Debug` and update the bound to match the new format.",
    "Will `tag(\"7\")` look different from `tag(7)`?",
    "Both show `Tag 7`. Display writes the string contents without quotation marks, while the integer’s formatter generates the digit."
  ],
  "10.5": [
    "Why must the map keep both trails open?",
    "A borrowed result needs a promise about how long it stays usable. The shared lifetime name lets Rust choose a stretch of time covered by both inputs and use that for the result. The strings can have different lifespans. The caller checks the contract on the signature, so it can reason about the returned reference without inspecting the route decision inside the function.",
    "Giving the returned reference a `'static` label cannot make these local Strings live forever. If a traveller needs to keep the selected name after the originals disappear, make an owned copy with `.to_string()` while the borrow is valid.",
    "May you drop both Strings after the last print of the borrowed choice?",
    "Yes. The borrow only has to remain valid through its last use. Once the traveller has read the sign, neither source is needed by that reference again."
  ],
  "11.1": [
    "Why can a private price still appear in a public bill?",
    "Rust checks access where a name is used. The code that reads `PRICE` lives inside the bakery, where that constant is visible. The customer outside only calls a public function and gets a number back. This gives the bakery room to change its recipe, for instance by adding a bulk discount, without asking callers to redo their arithmetic.",
    "Adding `use bakery::PRICE;` to the outer module asks for a shorter name, but it grants no new permission. The price remains private. For the price of one bun, ask the public function for `bakery::total(1)`.",
    "If you make the module public but remove `pub` from `total`, can the customer still call it?",
    "No. A module and the items it contains have separate visibility rules. The customer needs access to the function itself."
  ],
  "11.2": [
    "Why are two neighbouring ticket counts such a useful test?",
    "Think of the rule as a fence between two neighbouring numbers. A working discount must reject the last number before the fence and accept the first number after it. Checking only large purchases would miss a fence placed one step too far along. Each assertion runs the real function and compares the answer to an independently chosen expectation.",
    "An assertion like `assert_eq!(discount(10), discount(10))` passes even if the discount rule is wrong. Both sides repeat the same mistake. Put a known expected result on one side so the test captures the intended policy.",
    "Would both checks pass if the rule were `tickets == 10`?",
    "Yes. Nine still fails to qualify and ten qualifies. Add a check for a larger order to catch the accidental upper limit."
  ],
  "11.3": [
    "How can Rust fit a box inside itself?",
    "Rust needs a finite size for each Parcel. Storing another full Parcel directly inside a wrapper would require room for yet another wrapper inside that one, forever. A Box breaks the circle by storing a fixed-size pointer here and the next parcel in a separate allocation. Each extra wrapper adds another link while the type itself keeps a predictable size.",
    "Inside the Wrap branch, `inner` is still a box. Assigning it straight to `parcel` gives a type mismatch. The expression `*inner` lets you move the owned Parcel out of its box so the loop can examine it.",
    "Start with `let mut parcel = gift;` and remove the lines that wrap it. Does the loop run?",
    "It runs once. The Gift branch receives the name immediately, prints it and breaks. No wrapper is required."
  ],
  "11.4": [
    "Why does the answer stay the same when two threads race ahead?",
    "The operating system may give the worker a turn before or after the main thread calculates its own stack. Their totals are independent. The worker owns its vector and builds a private sum. The join handle gives the main thread a place to wait for the finished answer. Only after that meeting point does one thread combine the numbers and print them.",
    "Printing `stacks.len()` in the main thread after spawning the worker fails because the vector moved. If you only need its size, measure it first. The integer length can stay in the main thread independently of the vector.",
    "If each thread prints a greeting before the join, which greeting comes first?",
    "Either one can appear first. Joining guarantees the worker finishes before the combined total prints, but it gives no order to two earlier greetings."
  ],
  "11.5": [
    "How can soup arrive before the server starts waiting?",
    "The channel can keep a queue of messages. If the cook finishes first, the String can wait in that queue until the server calls `recv`. If the server arrives first, the receiving thread waits for a dish or for all senders to disappear. This coordination lets each side work at its own pace while the message has a clear owner.",
    "Keeping a spare sender alive can leave a second receive waiting indefinitely for a dish nobody plans to send. Drop unused sender handles once service ends so the receiver can discover that the kitchen has closed.",
    "Remove the send and let the worker finish, with the only sender captured and explicitly dropped inside it. What happens at the counter?",
    "The empty channel disconnects. The receive returns an error, and the example’s `expect` turns that error into a panic with the kitchen message."
  ],
  "12.1": [
    "How can a till remember a bill without saving every subtotal?",
    "After each pass the total should equal the cost of every order seen so far. That statement is a loop invariant, a fact you can check after any turn. Before the first order, zero is the correct bill. The tea changes it to 6 and the bun adds 4. Each new calculation needs just one order and the running sum.",
    "Writing `total = cost` overwrites the earlier purchases. A one-item test would still pass. Use two differently priced orders and check that both contribute. The `+=` update keeps what was already on the bill.",
    "Reverse the two orders. Which parts of the receipt change?",
    "The bun line appears first and the tea follows. The final bill is still 10 because the same two costs were added."
  ],
  "12.2": [
    "How can two counters remember an entire week?",
    "After each day, `current` measures a streak ending on that very day. The other number records the longest streak seen anywhere so far. Updating the record immediately after each successful read means a streak can win even on the final day. The function only needs those two numbers, however many days the borrowed calendar contains.",
    "Waiting for a missed day before updating the record loses a winning streak that reaches the end of the calendar. Try three reading days in a row with no gaps. Check the record whenever the current streak grows.",
    "Compare `[true, false, true, true]` with `[true, true, true, false]`. Do they earn the same badge?",
    "No. Both contain three reading days, but their longest runs are two and three. The gap resets the current streak in the first calendar."
  ],
  "12.3": [
    "Why can the checklist keep its names after printing?",
    "The vector owns the Items, and each Item owns its name. Walking through `&bag` lends the loop one item at a time. Reading its packed flag copies a tiny Boolean. Formatting the name only needs to borrow the text. This chain of short reads lets the program show reminders and still have a complete bag for a later check.",
    "Trying to tick each item inside the shared loop fails because readers cannot edit through those references. To tick everything, use a separate pass with `for item in &mut bag` and set `item.packed = true;` there.",
    "If you repeat the original reminder loop twice, how many reminders appear?",
    "Two identical Map reminders. The loop reads the flag without changing it, so the second inspection finds the same unpacked item."
  ],
  "12.4": [
    "Why should an unknown temperature never count as zero?",
    "A reading of zero is real evidence about the weather. A missing reading gives no temperature at all. The successful branch updates both the sum and the number of observations so those two measurements always describe the same data. The failure branch records a separate count. The final check also lets the report distinguish a zero average from an empty set of readings.",
    "Dividing by the total number of pieces would count the question mark as a zero and bring the average down to 13.3. Use the count of successfully parsed readings, and keep the empty-data check before division.",
    "What does the report `\"0   ?   10\"` show?",
    "`Average 5.0` and `Missing 1`. Splitting on whitespace ignores the extra spaces. The genuine zero counts as one of two valid temperatures."
  ],
  "12.5": [
    "How can one lookup both check out a book and record the loan?",
    "A successful `get_mut` gives exclusive access to the availability flag right inside the map. The guard reads the flag before committing to that match branch. Once the branch wins, the assignment writes back through the same reference. The reply is a fixed text literal stored independently of the map, so the next reader can immediately ask for another loan.",
    "Using `books.get(title)` gives only shared access, so the assignment fails. Copying the flag into a local variable would update only that copy. Keep the mutable reference and write through it to change the library’s actual record.",
    "Suppose Sun is already in the map with the value `false`. Which reply does Sun receive?",
    "`On loan`. The key exists, so the missing-title branch cannot match. Its flag fails the availability guard, leaving the final Some branch."
  ],
}
