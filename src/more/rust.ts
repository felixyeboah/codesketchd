import type {ExtraChapter, ExtraLesson} from './types.ts'

// Keep each explanation beside its source. Imports and helper definitions
// precede main, so their line numbers stay aligned in both players.
type Row = [source: string, ...ExtraLesson['notes'][number]]
function program(output:string, body:Row[], definitions:Row[]=[]){
  const rows:Row[]=[
    ...definitions,
    ['fn main() {','Start the executable part of the example here.','Entry','main()','Rust checks the whole file before calling this function. A definition above it only describes something the program can use.','Put `println!("Start");` just inside this brace. It becomes the first line on screen.'],
    ...body.map(([code,...note]):Row=>['    '+code,...note]),
    ['}','Leave the main function. The output so far stays on screen.','Output',output,'Any local owners still alive here release their values in reverse declaration order. A last owner may have cleanup work of its own.','Add `println!("Done");` before this brace to mark the end of the instructions in main.']
  ]
  return {
    code:rows.map(row=>row[0]).join('\n'),
    notes:rows.map(([, ...note])=>note),
    output
  }
}

export const moreRust:ExtraChapter[] = [
  {
    title:'Patterns that unpack data',
    description:'Pull a value out of a record, choose a branch by shape and turn a failed match into an early exit.',
    lessons:[
      {
        title:'Open a parcel by field name',
        idea:'A café receives a delivery. You need the number of jars to plan shelf space. The parcel label lists a lot more. A pattern lets you name just the parts you plan to use.',
        labels:['Parcel','Open by name','Shelf count'],
        board:['record jars 6','machine let','screen 6 jars'],
        steps:[
          'The delivery is a `Parcel` with two fields. A field is a named part of a record. The label says six jars and a total mass of 900 grams.',
          'The left side of `let` can describe a shape. Read `jars: count` as “take the jars field and call its value count here.” The dots leave the other fields alone.',
          'The count is a small integer, so Rust copies it. The parcel is still usable. The print call can read its grams even though the pattern skipped them.'
        ],
        ...program('6 jars, 900 g',[
          ['let parcel = Parcel { jars: 6, grams: 900 };','Construct the record using named fields.','parcel','6 jars, 900 g','The field names tie each number to its meaning. Swapping the order of the two entries leaves the record unchanged.','Try `grams: 900, jars: 6`. The order on the screen still comes from the print call.'],
          ['let Parcel { jars: count, .. } = parcel;','Match the record and introduce the name count.','count','6','Rust already knows a Parcel has that field. This pattern always fits, so there is no failure branch to write.','Remove `, ..`. The compiler asks what to do with the unmentioned grams field.'],
          ['println!("{count} jars, {} g", parcel.grams);','Show the new name beside a field from the original record.','Receipt','6 jars, 900 g','The named slot reads count. The empty slot takes the expression after the comma. Skipping grams did not erase it.','Change `parcel.grams` to `parcel.jars` and the second number becomes 6 as well.']
        ],[
          ['struct Parcel { jars: u32, grams: u32 }','Define a shape with two unsigned whole numbers.','Type','Parcel','The names keep units visible. Both fields are u32, so Rust can catch a misspelled name but cannot spot a mix-up between jars and grams.','Rename jars to bottles here alone. The construction and the pattern still ask for jars and will fail to compile.']
        ]),
        task:'Use the shorthand `let Parcel { jars, grams } = parcel;`. Update both slots in the message to use those names.',
        reading:[
          'Why does the colon seem to change direction?',
          'A record expression builds a parcel. In `Parcel { jars: 6, grams: 900 }`, information flows in. A record pattern opens one. In `Parcel { jars: count, .. }`, information flows out. Rust checks the field names in both directions. You can add a field later and leave this pattern alone because the dots explicitly accept the rest.',
          'A pattern can move a field that owns data. With `String` instead of `u32`, moving the field would prevent using the whole parcel afterwards. Match against `&parcel` to borrow its fields.',
          'What does `let Parcel { jars, .. } = parcel;` name?',
          'It creates a local called `jars`. That is shorthand for `jars: jars`. There is no local called count in that version.'
        ],
        experiment:['jars: 6','jars: 12','Only the jar field changes. The pattern finds it by name and copies the new count. The weight stays at 900.','12 jars, 900 g'],
        question:'Which pattern names only the weight as `mass`?',
        choices:['`Parcel { mass, .. }`','`Parcel { grams: mass, .. }`','`Parcel { mass: grams, .. }`'],answer:1,
        why:'The field already present in the type goes on the left of the colon. The new local name goes on the right.'
      },
      {
        title:'Keep the number that matched',
        idea:'At closing time there are seven buns left. Offer a deal only on small batches of two to eight buns, and only if the shop is closing.',
        labels:['Seven buns','Check two rules','Offer the deal'],
        board:['box 7','test 2…8','screen Deal 7'],
        steps:[
          'A `match` can ask if a value lies in a range. The equals in `2..=8` includes the upper endpoint.',
          'The `@` gives the matched number a local name. A guard is the extra `if` after the pattern. Rust checks that condition only when the shape fits.',
          'The first arm wins because both checks pass. If either check fails, the underscore arm accepts whatever is left.'
        ],
        ...program('Deal 7',[
          ['let buns = 7;','Set the size of the batch.','buns','7','This is the number matched against the range. The pattern tests the number without subtracting any buns.','Try 8 and then 9. The first fits the inclusive range and the second falls through.'],
          ['let closing = true;','The second condition describes the shop.','closing','true','A range alone cannot express a fact about the time of day. A guard can use values from the surrounding scope.','Set this to false. Seven still fits the range, but the first arm loses.'],
          ['match buns {','Try the arms in source order.','Candidate','7','The input expression is evaluated once. A failed guard lets matching continue with that same input.','Match `buns + 2` instead. The value being checked becomes 9.'],
          ['    n @ 2..=8 if closing => println!("Deal {n}"),','Capture the number, check the range and require closing time.','n','7','The name n exists inside this arm, including its guard. It is the actual value that matched, not a range of values.','Change the guard to `if closing && n % 2 == 0`. Seven now fails the even-number rule.'],
          ['    _ => println!("Regular"),','Handle every remaining case.','Fallback','skipped','Guards can be false. Even a pattern covering every possible number needs a fallback when its guard might reject one.','Remove this arm and Rust points out that some inputs have no answer.'],
          ['}','Finish the match after exactly one arm.','Output','Deal 7','There is no need to break out of this match. The selected arm has already completed.','Print `buns` after this brace. The original 7 is still available.']
        ]),
        task:'Try the boundaries 1, 2, 8 and 9. Then move the deal to batches of ten through twelve.',
        reading:[
          'Why have both a pattern and a guard?',
          'Think of a tray with cutouts. A pattern says what fits through a cutout and names useful pieces. A guard asks a further question about those pieces or the outside world. This separation lets the compiler reason about which shapes you covered, even when the test in a guard depends on a value you will learn only at runtime.',
          'Writing `n if closing` alone accepts any number at closing time, including zero. The `@` preserves the restriction while still letting you print the number.',
          'If closing is true, can `8` get a deal with `2..8`?',
          'No. That range stops before 8. The original `2..=8` includes 8.'
        ],
        experiment:['closing = true','closing = false','With the same seven buns, the range still fits. The guard now fails, so Rust continues to the fallback.','Regular'],
        question:'What happens to a batch of 1 at closing time?',
        choices:['It prints Deal 1','It prints both messages','It prints Regular'],answer:2,
        why:'One never fits the pattern. A true guard cannot rescue a failed pattern.'
      },
      {
        title:'Leave early with let else',
        idea:'The kitchen can cook only when the ticket contains a meal. Deal with the missing ticket immediately, then keep the rest of the instructions easy to read.',
        labels:['Read a ticket','Unwrap the meal','Start cooking'],
        board:['mail','machine Some','screen Cook soup'],
        steps:[
          'The outer value is an `Option`. `Some("soup")` means a meal is present. `None` means no meal was entered.',
          '`let Some(meal) = ticket else { ... };` gives the successful path a name. The other path must leave this point in the program.',
          'After the statement, only the successful path can still be running. The final print can use meal as text directly.'
        ],
        ...program('Cook soup',[
          ['let ticket: Option<&str> = Some("soup");','Wrap the meal in the present case of Option.','ticket','Some("soup")','The type says that any meal inside will be borrowed text. It also gives the empty case a type if you change the example.','Use `None` on the right. The program has enough type information to understand the change.'],
          ['let Some(meal) = ticket else {','Try to pull out the text.','meal','"soup"','The pattern can fail because Option has another shape. An ordinary let without an else would have no plan for None.','Try `Some("tea")` as the pattern and remove the later use of meal. Only that exact text would pass.'],
          ['    println!("No ticket");','Explain the missing case to the cook.','Missing case','skipped','The else body runs only when the pattern fails. A message is helpful, but printing alone cannot prevent a later use of an absent meal.','Move this print above the let statement. Now every order claims to be missing.'],
          ['    return;','End main if there was no meal.','Exit','skipped','Rust requires this branch to leave the current path. That is how it guarantees a usable meal on the following line.','Delete return. Rust rejects an else branch that could simply continue.'],
          ['};','Close the else block and end the let statement.','Next step','meal available','The semicolon belongs to the full binding. The name meal stays in scope for the rest of main.','Remove the semicolon and read the syntax error before the next print.'],
          ['println!("Cook {meal}");','Use the text without another presence test.','Kitchen','Cook soup','The failed path has already left. There is no extra Option layer on meal.','Try `meal.len()` in an empty formatting slot. The four ASCII letters occupy four bytes.']
        ]),
        task:'Replace `Some("soup")` with `None`. Add a second successful instruction below the last print and see whether the missing case reaches it.',
        reading:[
          'When is this clearer than match?',
          'Use a match when both outcomes deserve a full response. When one outcome simply ends a job, let else moves that interruption to the top. A long recipe can then stay at the same indentation level. The bound name lives after the guard, which is handy if several later steps need it.',
          'Returning from main ends this example. In a helper, return ends only that helper. In a loop, a missing ticket might call for `continue` so the next customer still gets served.',
          'Does `Some("")` take the missing path?',
          'No. An empty string is still a value inside Some. A café that requires nonempty text must check that rule separately.'
        ],
        experiment:['Some("soup")','None','The empty ticket fails the pattern, so main prints the message and returns before cooking.','No ticket'],
        question:'Why can the last line safely use `meal`?',
        choices:['The failure branch cannot reach it','Rust invents an empty string','Option always contains a value'],answer:0,
        why:'Control can reach the final print only after a successful match.'
      }
    ]
  },
  {
    title:'Design with traits',
    description:'Give a type a printed form, mix different kinds of items behind one interface and read an associated type.',
    lessons:[
      {
        title:'Teach a price to print itself',
        idea:'The till keeps whole cents for arithmetic. A customer would rather see $2.05 than 205. We can teach the price type one consistent way to display itself.',
        labels:['205 cents','Split at 100','Format'],
        board:['box 205','math 205 ÷ 100','screen $2.05'],
        steps:[
          'A tuple struct called `Price` wraps one whole number. The wrapper keeps the formatting decision local to prices.',
          '`Display` is the trait used by a plain `{}` slot. Its fmt method receives the value and a writer supplied by the caller.',
          'Divide by 100 for dollars. Use the remainder for cents and give it two digits so 5 cents reads 05.'
        ],
        ...program('$2.05',[
          ['let total = Price(205);','Put 205 cents inside a Price.','total','Price(205)','The wrapper gives the number its own type, so formatting a price never changes how an ordinary u32 prints.','Use `Price(7)` to test a bill smaller than a dollar.'],
          ['println!("{total}");','Ask for the ordinary display of the price.','Output','$2.05','The formatting machinery selects the Display implementation for Price. The print macro adds the final newline.','Change the slot to `{:?}` and supply total after a comma. Rust asks for a separate Debug implementation.']
        ],[
          ['use std::fmt;','Bring the formatting module into scope.','Module','fmt','The module groups the trait, the writer type and the result type used by its method.','Remove the import and the short paths beginning with fmt stop resolving.'],
          ['struct Price(u32);','Wrap cents in a type our program owns.','Field','0','This struct has one unnamed field. The number in .0 is a field position.','Change the field type to u64. The integer operations still work.'],
          ['impl fmt::Display for Price {','Give Price the behavior expected by a plain format slot.','Trait','Display','We own Price, so we can implement a standard library trait for it.','Try implementing the same trait directly for u32. Rust forbids replacing the library’s own behavior.'],
          ['    fn fmt(&self, f: &mut fmt::Formatter<\'_>) -> fmt::Result {','Borrow the price and take temporary write access to the output.','Writer','f','The formatter carries both the destination and formatting options. The inferred lifetime describes a borrow tied to that destination.','Remove mut from the formatter reference. The signature no longer matches Display.'],
          ['        write!(f, "${}.{:02}", self.0 / 100, self.0 % 100)','Write dollars and a two-digit remainder.','Parts','2 and 05','The zero requests padding and 2 is the minimum width. The expression returns the result of writing, including any failure.','Change `{:02}` to `{}`. Five cents now looks like five tenths of a dollar.'],
          ['    }','Return the writer’s result.','Result','fmt::Result','Leaving the last expression without a semicolon passes the result through to the caller.','Add a semicolon after the macro call. Rust now sees a missing return value.'],
          ['}','End the Display implementation.','Available','Price formatting','All plain formatting slots for this type can now use the method.','Remove the whole impl block and the last print in main reports that Display is missing.']
        ]),
        task:'Try 0, 5, 99, 100 and 101 cents. Check that each result shows exactly two digits after the decimal point.',
        reading:[
          'Where does the text actually go?',
          'The caller supplies a formatter. With println the destination is standard output. With `format!("{total}")` the destination is a new String. The same method works for both because it writes into the supplied formatter. No extra formatted price string needs to be built inside fmt.',
          'Printing `self` through its own Display implementation would call fmt again. Read the inner number with `self.0` to avoid that recursion.',
          'What happens to 1,005 cents?',
          'Whole-number division gives 10. The remainder is 5, which the second slot pads to 05. The result is $10.05.'
        ],
        experiment:['Price(205)','Price(250)','The dollars stay at two. A remainder of 50 already occupies both positions, so no zero is inserted.','$2.50'],
        question:'What does `self.0` retrieve?',
        choices:['The first field of Price','The cents after division','An empty formatter'],answer:0,
        why:'The field stores the entire count of cents. Division and remainder happen afterwards.'
      },
      {
        title:'One shelf, several types',
        idea:'A chalkboard lists an order number and a dish. Numbers and words have different types. What kind of shelf can hold both?',
        labels:['Two values','Shared ability','Print both'],
        board:['array 7 soup','machine Display','screen 7 soup'],
        steps:[
          'Start with an integer and an owned string. Each already knows how to display itself.',
          'Borrow both through `&dyn Display`. These references share a type even though they point to different kinds of values.',
          'The loop sees the common ability. At runtime each call reaches the right formatting method for its particular value.'
        ],
        ...program('7\nsoup',[
          ['let number = 7;','Store a whole number.','number','7','The ordinary integer type already implements Display.','Use a negative number. The integer formatter adds the minus sign.'],
          ['let dish = String::from("soup");','Make an owned name for the dish.','dish','soup','Keeping this value in a local gives the borrowed entry a clear owner that stays alive throughout the loop.','Change the text to rice. The array type stays the same.'],
          ['let shelf: [&dyn Display; 2] = [&number, &dish];','Build an array of two borrowed trait objects.','shelf','2 references','Each reference points at a value and carries information about how its type implements Display. The original values stay where they are.','Remove the explicit type. Rust tries to give both references the same concrete target and finds a mismatch.'],
          ['for item in shelf {','Visit each reference in order.','item','number, then dish','Every trip through the loop can use the same instructions because both entries promise the same trait.','Reverse the two references inside the array. The output reverses too.'],
          ['    println!("{item}");','Choose the formatting behavior for this particular entry.','Messages','7, soup','Dynamic dispatch means using the method information carried by the reference to find the right implementation at runtime.','Try calling `item.len()`. Display alone does not promise a length.'],
          ['}','Finish after two displays.','Visits','2','The loop has used the references. The owned String is still available.','Print dish again after this brace. Borrowing it did not consume it.']
        ],[
          ['use std::fmt::Display;','Import the trait for human-readable formatting.','Trait','Display','The array declaration needs this trait’s name in scope.','Use `dyn std::fmt::Display` in the array and the import becomes optional.']
        ]),
        task:'Add `let ready = true;`, change the length to 3 and add `&ready` to the array. Which method prints the final item?',
        reading:[
          'How does one reference carry several possibilities?',
          'Picture an exhibit with a label telling the guide how to describe it. A reference to a trait object holds a pointer to the value and a pointer to a table of operations called a vtable. The table belongs to the concrete type and trait combination. Rust can put these references side by side without making the original number and String occupy equal space.',
          'A generic array of T still chooses one T for all its elements. Use a trait object when the concrete types must vary within the collection. For a small closed list of possibilities, an enum can make each case explicit.',
          'Does `dyn Display` mean every method on String is available?',
          'No. The caller sees the promised interface. A method specific to String would make no sense on the number beside it.'
        ],
        experiment:['number = 7','number = true','A Boolean also implements Display. The compiler builds a reference to that implementation and the loop works unchanged.','true\nsoup'],
        question:'Which part decides how to print an entry at runtime?',
        choices:['Its position in the array','The length of the text','The implementation reached through its trait object'],answer:2,
        why:'The reference carries the method information. Moving it to another position changes only the order of the calls.'
      },
      {
        title:'What comes out of an iterator?',
        idea:'Imagine a dispenser that releases one thing each time you press a button. Rust’s Iterator trait gives the kind of thing it releases a name, Item.',
        labels:['Choose a source','Ask for one','Receive 12'],
        board:['array 12 18','machine next','screen 12'],
        steps:[
          'An associated type is a type chosen by an implementation of a trait. For Iterator it tells us the type of one item.',
          'Our helper accepts any iterator whose items are whole numbers of type `u32`. It asks for the next item exactly once.',
          'The source contains 12 followed by 18. The first call succeeds, so the empty-source message stays unused.'
        ],
        ...program('12',[
          ['first([12, 18].into_iter());','Turn an array into an iterator and pass it in.','Input','12, 18','In Rust 2024 this method takes the array by value and yields its elements. A borrowed iterator would yield references instead.','Try `first(5..9);`. A range of u32 works without an array.']
        ],[
          ['fn first<I: Iterator<Item = u32>>(mut source: I) {','Require an iterator whose chosen item type is u32.','Item','u32','The outer brackets introduce I. The inner brackets constrain its associated type. Mutability lets next advance the iterator.','Remove mut. Calling next now needs mutable access that the binding does not allow.'],
          ['    match source.next() {','Request a single item.','Result','Some(12)','An iterator can run out, so next returns Option even when the particular input looks full.','Call `source.next();` just before this match. The match then sees 18.'],
          ['        Some(n) => println!("{n}"),','Take the present number out of its wrapper.','n','12','The bound on Item guarantees a u32 in this branch. A caller cannot pass an iterator of strings.','Print `n + 1` using an empty slot to see 13.'],
          ['        None => println!("Empty"),','Handle an exhausted dispenser.','Missing','skipped','The type constraint guarantees what each item looks like. It makes no promise about how many exist.','Pass `std::iter::empty()` from main. This branch runs without an array.'],
          ['    }','Finish the two-way choice.','Calls to next','1','A match consumes one answer. It never asks for the rest on its own.','Replace the match with a for loop over source to visit all remaining values.'],
          ['}','Drop the iterator when the helper returns.','Remaining','18 unused','The caller passed ownership to first. To continue using the same iterator, the caller could instead pass a mutable reference to it.','Bind the iterator to a mutable variable and call `first(&mut it)` twice. The second call sees 18.']
        ]),
        task:'Replace the argument with `0..0`. Now change it to `0..1`. Why does the second version print a number rather than Empty?',
        reading:[
          'Why write Item next to Iterator?',
          'A generic parameter lets the caller choose a source. Its Iterator implementation already specifies what comes out of next. Writing `Item = u32` asks the compiler to check that existing choice. It does not convert anything. Both a range and an array iterator fit if they produce values of that type.',
          '`[12, 18].iter()` produces references to the numbers. Use `.iter().copied()` when you need values and the elements support Copy.',
          'Could an iterator of u32 be empty?',
          'Yes. The associated type describes a value that might arrive, even when no value ever does.'
        ],
        experiment:['[12, 18].into_iter()','0..0','The range stops before its starting point can be yielded. The first next call returns None.','Empty'],
        question:'What is the return type of next inside this helper?',
        choices:['`u32`','`Option<u32>`','`Vec<u32>`'],answer:1,
        why:'The Item constraint fills in the inside type. Option still carries the possibility of exhaustion.'
      }
    ]
  },
  {
    title:'Shared ownership and cleanup',
    description:'Count owners, watch a borrow end and see exactly when Rust runs cleanup code.',
    lessons:[
      {
        title:'Two owners of one menu',
        idea:'The counter and the kitchen both need a menu. Either can close first. Who keeps the shared menu alive?',
        labels:['One owner','Share a menu','Close one desk'],
        board:['pointer menu','record owners 2','screen tea 1'],
        steps:[
          '`Rc` stands for reference counted. The first handle keeps one allocation alive on behalf of the counter.',
          'Cloning this handle adds another owner of the same menu. Each handle can read the stored value.',
          'Closing the counter drops one handle. The kitchen still owns the menu, so its text remains available.'
        ],
        ...program('2\ntea 1',[
          ['let counter = Rc::new(String::from("tea"));','Put an owned name behind a counted handle.','Owners','1','The allocation contains the String value and bookkeeping. Rust can now keep the menu until the last strong handle disappears.','Use `String::from("cocoa")` and both desks see cocoa.'],
          ['let kitchen = Rc::clone(&counter);','Add an owner without cloning the text.','Owners','2','Cloning a counted handle increments a counter. The second variable reaches the very same allocation.','Replace the right side with `counter`. That moves the handle, so later uses of counter fail to compile.'],
          ['println!("{}", Rc::strong_count(&kitchen));','Read the number of strong owners.','Output','2','Passing a shared reference to the handle lets the function inspect it without adding another owner.','Read the count through counter instead. Both handles report the same number.'],
          ['drop(counter);','Give up the counter’s ownership early.','Owners','1','drop takes this handle by value. Destroying it subtracts one from the count. The kitchen still keeps the text alive.','Remove this line. Both handles remain until main ends and the last count stays at two.'],
          ['println!("{kitchen} {}", Rc::strong_count(&kitchen));','Read the menu from the remaining handle.','Kitchen','tea 1','Displaying the handle forwards formatting to its contents. The last strong owner will release the String when it goes away.','Try to print counter here. Its handle was consumed by drop.']
        ],[
          ['use std::rc::Rc;','Import the single-threaded shared owner.','Tool','Rc','An ordinary borrow requires an existing owner to outlive the borrower. Rc helps when several parts of one thread should independently own a value.','Try sending Rc to a separate thread. Rust directs you toward a thread-safe owner such as Arc.']
        ]),
        task:'Add a third desk with `let till = Rc::clone(&kitchen);` before the first print. Predict both counts.',
        reading:[
          'What is being shared?',
          'Two keys open the same cupboard. Losing one key does not remove what is inside. Rc tracks the number of strong handles and drops the stored value when that number reaches zero. A weak handle can observe whether the cupboard still exists without keeping its contents alive.',
          'A cycle of strong handles can keep its own count above zero forever. A back link that need not keep its target alive is a good candidate for `Weak`.',
          'Does a third shared reference such as `let view = &kitchen;` raise the count?',
          'No. That borrows an existing key. Only another strong handle adds an owner.'
        ],
        experiment:['drop(counter);','let _view = &counter;','Borrowing the counter keeps its original handle in place. Both strong handles still exist at the second print.','2\ntea 2'],
        question:'Why can the kitchen read the menu after the counter closes?',
        choices:['Strings never get dropped','The kitchen owns a strong handle','drop copies the text'],answer:1,
        why:'The strong count falls from two to one. It has to reach zero before the stored String is dropped.'
      },
      {
        title:'A borrow checked while you run',
        idea:'A cashier is reading the current stock. Can another operation edit that stock at the same instant? RefCell lets us ask and handle the answer while the program runs.',
        labels:['Read stock','Try an edit','Release and edit'],
        board:['box 4','lock read','screen 5'],
        steps:[
          'A `RefCell` keeps track of active readers and writers. You can ask it for access through a shared reference.',
          'While a read guard lives, a write would conflict. `try_borrow_mut` reports the problem as a Result.',
          'Dropping the reader ends its claim. An exclusive borrow now succeeds and lets us add one.'
        ],
        ...program('true\n5',[
          ['let stock = RefCell::new(4);','Put the starting stock in a cell.','Stock','4','The binding can stay immutable. The cell supplies a checked way to mutate its contents through shared access.','Replace 4 with 10. The conflict stays the same, but the final stock reaches 11.'],
          ['let reader = stock.borrow();','Keep the read guard alive under a name.','Readers','1','The guard records its borrow until it is dropped. Another read is fine, but writing must wait.','Also bind `let second = stock.borrow();`. You will need to drop both guards before the edit.'],
          ['println!("{}", stock.try_borrow_mut().is_err());','Ask whether an exclusive borrow failed.','Conflict','true','The active reader prevents a writer. The try method returns an error that our code can inspect rather than panicking.','Ask `stock.try_borrow().is_err()` instead. A second reader is permitted, so this gives false.'],
          ['drop(reader);','Release the guard explicitly.','Readers','0','Dropping the guard updates the cell’s borrow state. The number stays inside the cell.','Move this below the edit. The edit panics because the guard is still alive.'],
          ['*stock.borrow_mut() += 1;','Borrow exclusively and add one through the guard.','Stock','5','The star reaches the integer. This temporary guard ends at the semicolon, so a later read can succeed.','Delete the star. The attempted addition now targets the guard itself.'],
          ['println!("{}", stock.borrow());','Take a fresh read for display.','Output','5','A guard provides access for as long as needed, then gives up its borrow. This read starts after the temporary writer is gone.','Replace this expression with `stock.into_inner()`. It takes the number out and consumes the cell.']
        ],[
          ['use std::cell::RefCell;','Import a cell with dynamic borrow checks.','Tool','RefCell','The same many-readers-or-one-writer rule still applies. The cell checks requests when they happen.','Use a plain mutable integer for this simple example if you do not need shared access. The borrow methods then disappear.']
        ]),
        task:'Move `drop(reader);` above the first print. Explain why the first output changes but the last stays the same.',
        reading:[
          'Why make a check at runtime?',
          'An ordinary mutable reference is usually easiest. Sometimes shared owners need a small piece of editable state and the safe order of operations becomes clear only while running. A RefCell stores the current borrowing state with the value. Methods return guards that update this state when dropped.',
          '`borrow_mut()` panics on a conflict. Use `try_borrow_mut()` when a busy cell is a possibility you want to handle. RefCell itself is for a single thread.',
          'Can the read guard be ignored once you have finished looking at it?',
          'A named guard still holds the dynamic borrow until it is dropped. Use a short inner block or drop it explicitly before requesting a writer.'
        ],
        experiment:['try_borrow_mut()','try_borrow()','The new request is another read. It succeeds alongside the existing reader, so is_err reports false.','false\n5'],
        question:'What changes when the read guard is dropped?',
        choices:['The cell vanishes','The stock resets','The reader count falls'],answer:2,
        why:'The guard ends access. The cell still owns the same stock value.'
      },
      {
        title:'Watch a value say goodbye',
        idea:'Two stands open for the fair. We can attach a little closing announcement to each value and listen to the order Rust puts things away.',
        labels:['Open A','Open B','Close B then A'],
        board:['box A','stack A B','screen B then A'],
        steps:[
          'Implement `Drop` to specify work that should run when a value is destroyed.',
          'Create the first stand, then the second. Their named bindings keep them alive to the end of the same block.',
          'Local variables in that block are dropped in reverse order of declaration. The last one opened closes first.'
        ],
        ...program('Open\nClose B\nClose A',[
          ['let _a = Stand("A");','Open stand A and keep its value.','Open','A','The underscore prefix quiets an unused-variable warning. The name still owns its value.','Use `let _ = Stand("A");` instead. This temporary is dropped right away.'],
          ['let _b = Stand("B");','Open B in the same scope.','Open','A, B','B is the more recently declared local. It will normally be the first of these two locals to be dropped.','Put this line inside its own pair of braces. B closes before the Open message.'],
          ['println!("Open");','Announce the start of business.','Display','Open','Neither named owner has left its scope yet. Look at the lines printed after this instruction to see the automatic calls.','Insert `drop(_a);` before this print. A now closes early and will not close twice.']
        ],[
          ['struct Stand(&\'static str);','Keep a label borrowed from a string literal.','Type','Stand','The static lifetime works because these labels are part of the program and remain valid for its whole run.','A reference to a local String cannot replace this literal without changing the type’s lifetime requirement.'],
          ['impl Drop for Stand {','Attach a cleanup operation to the type.','Trait','Drop','Every owned Stand gets this behavior automatically. Callers do not have to remember a separate close instruction.','Remove this implementation block to see only the Open message.'],
          ['    fn drop(&mut self) {','Receive exclusive access just before destruction.','Receiver','&mut self','The fields are still available during cleanup, so the method can inspect the stand’s name.','Changing this to a shared reference no longer matches the Drop signature.'],
          ['        println!("Close {}", self.0);','Announce the label on this particular stand.','Closing','B then A','The code appears once, yet Rust calls it separately for each stand. The label comes from the single tuple field.','Use a constant message without the field to see two identical closing lines.'],
          ['    }','Finish the custom cleanup.','Next','fields','After the custom method, Rust also handles the fields. This field is a borrowed reference to static text.','Add a second print before the brace. Both messages run for B before either runs for A.'],
          ['}','End the trait implementation.','Rule','ready','The rule is associated with the type. Defining it creates no stands yet.','Try calling `_a.drop()` in main. Rust reserves direct destructor calls and provides `drop(_a)` for early cleanup.']
        ]),
        task:'Swap the declarations of A and B. Now move B to a smaller scope and predict all three output lines.',
        reading:[
          'Why does scope matter for cleanup?',
          'Imagine taking a key to a cupboard and putting it back automatically when you leave the room. Rust uses this pattern for resources such as lock guards. A shorter scope can let another task proceed sooner. Attaching cleanup to the owner also handles ordinary early returns.',
          'A final message must be printed by the destructor in this demonstration. In a real program, do critical work that can fail explicitly, so the caller has a chance to handle errors.',
          'Does moving A to a new owner call drop immediately?',
          'Moving transfers responsibility. The old binding no longer owns the value. The new owner determines when cleanup happens.'
        ],
        experiment:['let _b = Stand("B");','let _ = Stand("B");','The wildcard does not keep the temporary Stand alive. B closes before the Open message. A survives until the end.','Close B\nOpen\nClose A'],
        question:'With the original two named bindings, which closes first?',
        choices:['B','A','Both at exactly the same time'],answer:0,
        why:'The two local owners share a scope. B was declared last, so its destructor runs first.'
      }
    ]
  },
  {
    title:'Text, bytes and streams',
    description:'Check messy order lines, read from a movable cursor and write receipts to a memory buffer.',
    lessons:[
      {
        title:'Read an order without guessing',
        idea:'The café receives an order as one line of text. A missing separator, an extra space and a quantity written in letters are three different problems.',
        labels:['Raw order','Separate fields','Check the count'],
        board:['page tea:2','array tea 2','screen tea 2'],
        steps:[
          'Split the ticket at its first colon. The original text stays in place. Two smaller views point into it.',
          'Trim the outside whitespace on each view. Ask the quantity part to become a whole number.',
          'A missing separator takes the early exit. An invalid number takes the error branch. A valid one reaches the printer.'
        ],
        ...program('tea 2',[
          ['let line = " tea : 2 ";','Keep the spaces that arrive from the till.','Input','" tea : 2 "','User-entered text often includes harmless whitespace. Preserving the original line makes it possible to report exactly what arrived.','Use `" tea 2 "` to try a line with no separator.'],
          ['let Some((item, raw)) = line.split_once(\':\') else {','Unpack the pair only when a colon exists.','Parts','" tea ", " 2 "','The outside pattern handles Option. The two inside names receive the left and right string slices. No second String allocation is required.','Use `"tea:2:3"`. The second colon stays inside raw, making the quantity invalid.'],
          ['    println!("Missing colon");','Describe an order that has no divider.','Format check','passed','A malformed ticket needs a different correction from a malformed number.','Use another separator in split_once but leave the example ticket alone to trigger this branch.'],
          ['    return;','Leave before touching missing fields.','Exit','skipped','This guarantees that both slices exist on the next successful line.','Remove return. The let else branch would be able to continue without fields.'],
          ['};','End the binding with two usable slices.','Available','item and raw','Both slices borrow the original text and can be examined independently.','Print raw with `{:?}` to make the leading and trailing spaces visible.'],
          ['match raw.trim().parse::<u32>() {','Trim whitespace and attempt an unsigned conversion.','Quantity','Ok(2)','The type after the double colon tells parse which rules to use. A negative value or text that exceeds the u32 range gives an error.','Drop trim. The spaces in this exact ticket prevent an integer parse.'],
          ['    Ok(n) => println!("{} {n}", item.trim()),','Print the clean name and the accepted count.','Order','tea 2','Trimming the name leaves any internal spaces alone. A two-word dish such as hot tea keeps its middle space.','Use `" hot tea : 02 "`. The name stays intact and the number prints as 2.'],
          ['    Err(_) => println!("Bad count"),','Handle any integer conversion error.','Error','skipped','The wildcard ignores the detailed parsing error. The program still makes an explicit decision about failure.','Bind the error with `Err(e)` and add `{e}` to the message to see the reason.'],
          ['}','Finish the two possible parse outcomes.','Status','handled','Both arms produce a message. Only the success arm has an integer in scope.','Try printing n after the match. That name belongs to the success arm.']
        ]),
        task:'Run four tickets in turn. Try `"egg:3"`, `"egg"`, `"egg:three"` and `"egg:0"`. Decide whether the café should accept the last one.',
        reading:[
          'What makes text valid?',
          'A parser answers several questions in order. First, is the message shaped like an order? Next, can the right-hand field be read as an integer? Finally, does the café accept that many items? This example checks the first two. A third check belongs to the business rule, which might change tomorrow.',
          '`":2"` passes these checks. It has a colon and a valid count, yet no item. Test `item.trim().is_empty()` before accepting a real ticket.',
          'How can you reject zero separately from bad digits?',
          'Add an arm such as `Ok(0) => println!("Choose at least one"),` before `Ok(n)`. An unsigned integer can be zero.'
        ],
        experiment:[' tea : 2 ',' tea : two ','The split succeeds because the colon is present. Trimming removes the spaces but cannot turn letters into digits.','Bad count'],
        question:'What happens with `"bun:3:4"`?',
        choices:['It orders 3 buns','It reports Bad count','It reports Missing colon'],answer:1,
        why:'Only the first colon is consumed. The remaining text 3:4 cannot be parsed as one u32.'
      },
      {
        title:'Move a reading cursor',
        idea:'Imagine a bookmark in a roll of numbered tickets. Reading moves the bookmark. A second read picks up where the first one stopped.',
        labels:['Start at zero','Read two bytes','Find the tail'],
        board:['array A B C D','window A B C D','screen 2 CD'],
        steps:[
          'A `Cursor` wraps bytes and remembers the next position to read. We can use it as a stand-in for a small file.',
          'Read exactly two bytes into a fixed-size array. The cursor now points at byte number two, the third byte.',
          'Read the rest as UTF-8 text. CD reaches the output because A and B have already been consumed.'
        ],
        ...program('2 CD',[
          ['let mut file = Cursor::new(b"ABCD");','Wrap four bytes in a reader.','Position','0','The b prefix makes a byte string. Cursor starts at offset zero and keeps track of progress between calls.','Try `b"12345"`. The first two bytes will be consumed, leaving 345.'],
          ['let mut head = [0u8; 2];','Reserve two writable byte positions.','head','[0, 0]','The suffix u8 gives each zero a byte-sized type. The array length tells read_exact how much data to request.','Change 2 to 1. The first read will leave BCD.'],
          ['file.read_exact(&mut head).unwrap();','Fill every slot in head or report failure.','head','[65, 66]','The reader can need several low-level reads to fill a destination. Here all four bytes are in memory, so we know two exist.','Try a five-byte head. The four-byte input ends early, and unwrap panics.'],
          ['let offset = file.position();','Remember the first unread byte’s position.','offset','2','The copied integer is a snapshot. Future reads will change the cursor but leave this saved number alone.','Call position after reading the tail instead to observe offset 4.'],
          ['let mut tail = String::new();','Prepare a destination for the remaining text.','tail','""','The next call appends to this string. Starting empty makes it contain just the bytes we have yet to read.','Start it with `String::from("rest=")` to see the original prefix preserved.'],
          ['file.read_to_string(&mut tail).unwrap();','Read up to the end and check for valid UTF-8.','tail','CD','Only the unread portion is decoded. For arbitrary binary data use read_to_end with a byte vector instead.','Call `file.set_position(0);` immediately before this line. The tail then contains all four letters.'],
          ['println!("{offset} {tail}");','Display the earlier bookmark next to the remaining text.','Output','2 CD','The cursor itself now sits at the end. The saved offset explains where the final read started.','Replace offset with a formatting slot for `file.position()` and the number changes to 4.']
        ],[
          ['use std::io::{Cursor, Read};','Import both the reader type and its reading methods.','Trait','Read','Read defines operations that work on many byte sources. Cursor supplies a concrete source with a predictable position.','Remove Read and the trait methods no longer resolve by name.']
        ]),
        task:'Read exactly three bytes. Then set the position to 1 before saving the offset. Predict the new tail.',
        reading:[
          'Why use a cursor in a file lesson?',
          'An order parser can accept a reader instead of opening a particular file itself. A test can hand it four known bytes through Cursor. A real program can pass an opened file. Both provide Read, so your code exercises the same reading logic without depending on a file path or a working directory.',
          'The position counts bytes. Cutting into the middle of a multibyte character can leave a tail that is invalid UTF-8. Use error handling when the input comes from outside your test.',
          'What does another read_to_string at the end append?',
          'Nothing. The reader is at the end. The destination keeps its previous text, and the successful call reports zero bytes read.'
        ],
        experiment:['[0u8; 2]','[0u8; 3]','The larger destination consumes A, B and C. The next offset is 3 and only D is left.','3 D'],
        question:'Why is the first unread letter C at position 2?',
        choices:['The first byte has position zero','Cursor skips vowels','The final letter is invisible'],answer:0,
        why:'A and B occupy positions 0 and 1. Each byte read advances the cursor by one.'
      },
      {
        title:'Write a receipt into memory',
        idea:'A printer test should not use a roll of paper. Send the receipt to a byte vector and inspect exactly what the printer would receive.',
        labels:['Empty paper','Write a line','Read the bytes'],
        board:['box 0','machine write','screen tea 250'],
        steps:[
          'A vector of bytes implements the Write trait. The writer can accept data from the same formatting macros that know how to print numbers.',
          '`writeln!` adds a newline to the formatted order. The vector grows as the bytes arrive.',
          'Convert the bytes into a String, checking the encoding. Print that text without adding another newline.'
        ],
        ...program('tea 250',[
          ['let mut paper = Vec::<u8>::new();','Create an empty byte vector.','Bytes','0','A byte vector is a convenient output destination because the program can inspect its exact contents after writing.','Remove mut. The writer needs mutable access to grow the vector.'],
          ['writeln!(paper, "tea {}", 250).unwrap();','Append a formatted line to the vector.','Bytes','8','Three letters, one space, three digits and a newline make eight ASCII bytes. The Write interface reports failures because some destinations can fail.','Change the price to 50. The shorter message occupies seven bytes.'],
          ['let text = String::from_utf8(paper).unwrap();','Take ownership of the buffer and interpret the bytes as UTF-8.','Text','tea 250 + newline','The conversion checks validity and can reuse the allocation. We know these particular bytes came from formatted text.','Try using paper again after this line. The vector has moved into the conversion.'],
          ['print!("{text}");','Send the text to standard output.','Output','tea 250','The stored text already ends with a newline. Using print makes the final output match the receipt.','Use println instead. That adds a second line break.']
        ],[
          ['use std::io::Write;','Bring the byte-writing trait into scope.','Writer','Write','The macro calls the formatting method provided by this trait for a byte vector.','Import `std::fmt::Write` instead. That trait is meant for text destinations like String, so this vector needs the original import.']
        ]),
        task:'Add a second writeln for a bun before converting the vector. Use `assert_eq!` to check the complete two-line string.',
        reading:[
          'Why separate making output from displaying it?',
          'A receipt has two jobs. Choose the text, then deliver it. If the formatter accepts any writer, the same recipe can send bytes to a test buffer or to a file. A test can catch a missing newline, a wrong amount or an extra space before a customer sees it.',
          'An in-memory example can use unwrap to keep the writing step visible. A file may run out of space. In a file-writing helper, return `std::io::Result<()>` and pass errors back with `?`.',
          'How could a test check the bytes without converting them?',
          'Before the conversion, compare `paper.as_slice()` to `b"tea 250\\n"` with `assert_eq!`. A byte comparison checks the exact line ending too.'
        ],
        experiment:['"tea {}", 250','"bun {}", 120','Changing the recipe changes the written bytes. The vector, conversion and final print need no special case for a different item.','bun 120'],
        question:'Which operation actually displays the receipt?',
        choices:['Creating the vector','Writing into paper','Calling print with the finished text'],answer:2,
        why:'Until the last step, the message exists only in the program’s memory.'
      }
    ]
  },
  {
    title:'Threads and futures',
    description:'Lend data to a worker, share a counter safely and see when an async task starts doing work.',
    lessons:[
      {
        title:'Lend a list to a scoped worker',
        idea:'A helper needs to total a shelf of orders. Can the café lend out its list and still use it after the helper finishes?',
        labels:['Three orders','Add in a worker','Keep the list'],
        board:['array 2 4 6','machine sum','screen 12 3'],
        steps:[
          'The main thread owns a vector of order sizes. Copying all its values just to read them would be extra work.',
          'A scoped thread runs inside a boundary. Rust guarantees all workers started through the scope have finished before it returns.',
          'The helper borrows the list and returns its sum. The original owner can still ask for its length.'
        ],
        ...program('12 3',[
          ['let cups = vec![2, 4, 6];','Own the three order sizes in main.','cups','2, 4, 6','The owner exists before the scope begins and survives after it ends. A worker can safely borrow from that longer-lived owner.','Add 8 to the end of the vector. The sum and the length both change.'],
          ['let total = thread::scope(|s| {','Create a boundary and give the closure a scope handle.','Scope','s','The value returned by this closure becomes the result of thread::scope. The handle starts threads tied to this boundary.','Move the final print inside the scope before the result is ready. The binding total is not in scope yet.'],
          ['    let worker = s.spawn(|| cups.iter().sum::<i32>());','Start a thread that borrows cups and adds its entries.','Worker','2 + 4 + 6','The closure needs only shared access. The type on sum selects a signed integer result.','Put move before the inner closure. It takes the vector, so the length check after the scope no longer compiles.'],
          ['    worker.join().unwrap()','Wait for the worker and retrieve its answer.','Sum','12','Joining returns a Result because a worker could panic. The successful result becomes the last expression of the closure.','Add a semicolon after unwrap. The closure now returns the unit value instead of the total.'],
          ['});','Finish the scope and assign the answer.','total','12','Even if you omit an explicit join, the scope waits for its unfinished workers. An explicit join is how we collect this particular answer.','Replace the join expression with a fixed 0. The worker still finishes but the total is discarded.'],
          ['println!("{total} {}", cups.len());','Display the result beside the original list length.','Output','12 3','The list never moved. Once the scope ends, none of its threads can still be borrowing this list.','Print the list with `{:?}` to confirm its contents are unchanged.']
        ],[
          ['use std::thread;','Import the thread tools.','Module','thread','A thread is a separate path of execution. A scoped one can rely on an enclosing lifetime.','Use the full path `std::thread::scope` instead and leave out this import.']
        ]),
        task:'Change the worker to compute `cups.iter().product::<i32>()`. Predict the result and check that the length stays three.',
        reading:[
          'Why does a scope change what the worker can borrow?',
          'An ordinary spawned thread can outlive its caller. Its closure cannot rely on a short borrow of a local vector. A scoped thread has a guaranteed finishing point. The compiler can compare that point with the owner’s lifetime and allow the borrow without copying the entries.',
          'Thread creation has a cost. For three numbers the regular sum is simpler and usually faster. This tiny example isolates the lifetime rule.',
          'Can two scoped workers both read cups?',
          'Yes. Both can take shared borrows. A worker wanting to change the same items would need a different plan.'
        ],
        experiment:['2, 4, 6','3, 3, 3','The worker adds nine cups. Main still owns a list of three orders.','9 3'],
        question:'What makes the local borrow safe?',
        choices:['The numbers are small','The worker must finish before the scope returns','Every thread receives a copied vector'],answer:1,
        why:'The list outlives the entire scope, including all the workers started through it.'
      },
      {
        title:'Share one counter across threads',
        idea:'Two cashiers each sell a cup. We need both sales counted even when the cashiers work at the same time.',
        labels:['One counter','Take turns','Two sales'],
        board:['box 0','lock 1','screen 2'],
        steps:[
          '`Arc` is a shared owner with a count safe to update across threads. It lets both cashiers reach the same allocation.',
          '`Mutex` protects the number inside. Each cashier must obtain a guard before changing it.',
          'A cashier releases the guard after the increment. Main waits for the worker, then reads the final number.'
        ],
        ...program('2',[
          ['let sales = Arc::new(Mutex::new(0));','Put the counter behind a lock, then share ownership of the lock.','sales','0','The two layers solve separate problems. Arc controls how long the value lives. Mutex controls which thread can access it now.','Start at 10. The two additions now produce 12.'],
          ['let till = Arc::clone(&sales);','Give the worker another handle to this exact lock.','Handles','2','Cloning Arc adds an owner while leaving the protected integer in one location.','Construct a second Arc with its own Mutex instead. The worker then increments a different number.'],
          ['let worker = thread::spawn(move || {','Transfer the till handle into a worker.','Worker','owns till','A move closure can keep its handle even after the creating function leaves. Main retains its other handle.','Remove move and the closure tries to borrow a local that could disappear too soon.'],
          ['    *till.lock().unwrap() += 1;','Take the lock, reach the number and increment it.','Worker sale','+1','The guard lives through the entire update. Another thread cannot read the old value between this read and write.','Change the worker sale to 3. The other cashier still adds one.'],
          ['});','End the worker closure.','Handle','worker','Main gets a handle immediately. The worker may complete before or after the next instruction in main.','Join the worker right here instead of after the next line. The answer stays two.'],
          ['*sales.lock().unwrap() += 1;','Record the main cashier’s sale using the same lock.','Main sale','+1','Only one guard can be held at once. If the other cashier holds it, this thread waits. The temporary guard ends at the semicolon.','Add a second identical line. Three sales are now recorded.'],
          ['worker.join().unwrap();','Wait until the other cashier has finished.','Complete','both sales','Locking protects a single operation. Joining makes sure the worker’s operation has happened before we print.','Skip the join and the display could run before the worker records its sale.'],
          ['println!("{}", *sales.lock().unwrap());','Acquire access once more to display the counter.','Output','2','The star reads the integer through the guard. Both possible cashier orders produce the same final sum.','Print the value before starting the worker as well. That first line always shows zero.']
        ],[
          ['use std::{sync::{Arc, Mutex}, thread};','Bring in the shared owner, lock and thread module.','Tools','Arc + Mutex','Arc uses atomic operations for its reference count. That is why its handles can travel between threads when the inner value supports it.','An Rc cannot stand in for Arc here because its reference count is single-threaded.']
        ]),
        task:'Give one cashier three sales and the other two. Run several times and explain why the sum stays fixed.',
        reading:[
          'What could go wrong between reading and writing?',
          'Imagine both cashiers reading zero, adding one on paper and each writing back one. A sale disappears. A lock around the whole update forces the second cashier to start from the first cashier’s new total. There is no promise about which cashier arrives first.',
          'Avoid waiting for a worker while holding a lock the worker needs. You might both wait forever. Here the temporary guard ends before join. A real program also needs a policy for a lock poisoned by a panic.',
          'Would Arc alone let both cashiers edit a plain integer?',
          'No. It keeps the integer alive for both of them. A mutex or an atomic counter can supply coordinated updates.'
        ],
        experiment:['*till.lock().unwrap() += 1','*till.lock().unwrap() += 3','Three sales in the worker plus one in main make four in either order.','4'],
        question:'Which operation makes sure the worker finishes before the final print?',
        choices:['Arc::clone','Mutex::new','join'],answer:2,
        why:'Each lock guards one access. The join waits for the worker’s entire job.'
      },
      {
        title:'Wake up a future',
        idea:'Writing an order on a ticket does not cook the meal. An async block produces a future, a value representing work that can be driven towards a result.',
        labels:['Make a future','Ask for progress','Result ready'],
        board:['page async','machine poll','screen Ready(5)'],
        steps:[
          'Creating the async block stores a future. The print inside it has yet to run.',
          'Polling asks the future to make progress. Normally an executor, a tool that schedules tasks, makes this call for you.',
          'Our task has no waiting step. It prints Work, adds two and three, and returns Ready with five on its first poll.'
        ],
        ...program('Made\nWork\nReady(5)',[
          ['let task = async {','Create a future without running the body yet.','task','waiting for poll','The compiler generates a type that can hold progress between polls. This block has no suspension points, so its job is especially short.','Remove async and the block runs immediately. The resulting number cannot be polled.'],
          ['    println!("Work");','Show the moment the task actually starts.','During poll','Work','This print belongs to the future’s body. It runs only when something polls that future.','Move the print above the async block. It now happens before Made.'],
          ['    2 + 3','Finish the body with a value.','Answer','5','The last expression gives the output type of this future. No waiting operation interrupts the addition.','Add a semicolon after the sum. The block now completes with the unit value.'],
          ['};','Store the future in task.','Work done','none yet','The future has been constructed. The two instructions inside it have not executed.','Drop task instead of polling it and remove the last two lines. The inner message disappears.'],
          ['println!("Made");','Show that the future already exists.','First line','Made','The surrounding main function runs normally. This is the first print that actually executes.','Move this print after the poll to reverse the order of the messages.'],
          ['let mut cx = Context::from_waker(Waker::noop());','Prepare the context that poll requires.','Waker','no action','A waker normally tells a scheduler when to try again. A no-op waker is enough here because the result is immediately available.','Remove mut. The poll call can no longer borrow the context mutably.'],
          ['let state = pin!(task).poll(&mut cx);','Keep the task in place and ask it for progress.','state','Ready(5)','Some futures depend on a stable memory location. Pin supplies that guarantee. Poll returns either Pending or Ready with a result.','Skip polling and print only Made. Constructing a future alone never runs the body.'],
          ['println!("{state:?}");','Show the full state with debug formatting.','Final line','Ready(5)','Ready wraps the five so a caller can distinguish success from work that must resume later.','Use a plain slot without the question mark. Poll does not provide Display formatting here.']
        ],[
          ['use std::{future::Future, pin::pin, task::{Context, Waker}};','Import the pieces normally used behind an async runtime.','Tools','Future, pin, Context','Future defines poll. Context carries a waker. The pin macro gives poll a stable place to work. This example uses Rust 1.85 or newer.','Leave out the pin macro import and Rust asks where the macro comes from.']
        ]),
        task:'Predict the message order, then replace the sum with a string such as `"served"`. Compare the new Ready value.',
        reading:[
          'Where does await fit?',
          'Inside another async block, `task.await` drives the inner future. If it returns Pending, the surrounding future can suspend and give the executor a chance to run other work. When a resource becomes ready, its waker can arrange another poll. This is how one thread can juggle many waits.',
          'The no-op waker here would ignore a real wake-up. Use an executor for work that can actually wait. Never assume a future will finish on its first poll or poll it again after Ready.',
          'Did this example create a thread?',
          'No. The original thread made the future and polled it. Async work can share a thread, while a separate thread is another way to schedule work.'
        ],
        experiment:['2 + 3','2 * 3','Only the final arithmetic changes. Creating the future still prints nothing and its first poll still completes the work.','Made\nWork\nReady(6)'],
        question:'Why does Made appear before Work?',
        choices:['The async body waits for a poll','Rust sorts messages alphabetically','A second thread starts late'],answer:0,
        why:'Constructing the future and executing its body are different events. The poll drives the body after Made has printed.'
      }
    ]
  }
]
