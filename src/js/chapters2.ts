import type {ExtraChapter} from '../more/types.ts'

export const jsChapters2: ExtraChapter[] = [
  {
    title: 'Arrays & references',
    description: 'Keep an order queue in order, scan a tray with a loop and copy arrays without changing someone else’s ticket.',
    lessons: [
      {
        title: 'Line up the order queue',
        idea: 'Orders arrive one by one at the counter. An array keeps them in line so you can add new drinks and serve the latest one cleanly.',
        labels: ['Start queue', 'Push & pop', '3 items'],
        board: ['array tea bun', 'machine push/pop', 'screen 3 items'],
        steps: [
          'Square brackets create an array that holds values in numbered slots starting at `0`. Reading `.length` tells you how many items are queued.',
          'Calling `.push()` appends a new item to the end of the array, while `.pop()` removes the last item and hands it back so you can store it.',
          'Call `.join(", ")` to turn the updated array into one readable line alongside its final length and the drink you popped off.'
        ],
        code: `const queue = ["tea", "bun"];
queue.push("latte");
const last = queue.pop();
queue.push("scone");
console.log(queue.length, queue.join(", "));
console.log("Popped:", last);`,
        output: '3 tea, bun, scone\nPopped: latte',
        task: 'Push `"espresso"` right before the first `console.log`. Predict the new length and joined string before running the code.',
        question: 'After `const items = ["tea", "bun"]; items.push("cake"); items.pop();`, what is `items.length`?',
        choices: ['`1`', '`2`', '`3`'],
        answer: 1,
        why: 'Pushing `"cake"` grows the array to three items, and `.pop()` removes `"cake"` right back off the end, leaving two items.',
        reading: [
          'Why can a `const` array still change with `.push()` and `.pop()`?',
          'In JavaScript, `const` locks the binding between the variable name and the array, not the contents inside the array. You cannot reassign `queue = []`, because that tries to point `queue` at a brand-new array. Calling `queue.push("scone")` mutates the same array in place, so the binding stays valid while the list grows or shrinks.',
          'Forgetting that `.pop()` mutates the original array is a common surprise. If you only want to peek at the last item without removing it, read `queue[queue.length - 1]` instead.',
          'What does `.pop()` return if you call it on an empty array `[]`?',
          'It returns `undefined` and leaves the array empty with `.length` equal to `0`. Check `.length > 0` first when an empty queue should be handled specially.'
        ],
        experiment: [
          'queue.push("scone");',
          'queue.push("scone", "cake");',
          'Passing multiple arguments to `.push()` appends every item in order, so the queue length climbs to four.',
          '4 tea, bun, scone, cake\nPopped: latte'
        ],
        notes: [
          ['Create an array with two starting orders in slots `0` and `1`.', 'queue', 'tea, bun', 'Arrays preserve exact insertion order, which makes them the natural fit for a counter queue.', 'Start with `["tea"]` to see how a one-item queue behaves through the same steps.'],
          ['Append `"latte"` to the back of the queue.', 'queue', 'tea, bun, latte', '`.push()` edits the array in place and returns the new length, though here we ignore the return value.', 'Wrap this call in `console.log(queue.push("latte"))` to see it print `3`.'],
          ['Remove the final item from the queue and save it in `last`.', 'last', 'latte', '`.pop()` does two jobs at once: it shortens the array by one and returns the removed value.', 'Call `queue.pop()` a second time and watch `"bun"` leave the queue too.'],
          ['Add `"scone"` to the end of the two-item queue.', 'queue', 'tea, bun, scone', 'Because `"latte"` was popped off earlier, `"scone"` now takes index `2`.', 'Replace `"scone"` with `"muffin"` to put a different pastry at the end.'],
          ['Print the item count and join every element with a comma and space.', 'Line 1', '3 tea, bun, scone', '`.join(", ")` builds a clean string without modifying `queue`, so printing stays predictable.', 'Change `", "` to `" -> "` to format the queue like a flow of orders.'],
          ['Show which item `.pop()` returned earlier.', 'Output', '3 tea, bun, scone\nPopped: latte', 'Even though `"latte"` is no longer in `queue`, `last` still holds the string safely.', 'Print `queue[0]` here as well to confirm the front of the queue never moved.']
        ]
      },
      {
        title: 'Check the tray with a loop',
        idea: 'A tray holds several items for one table. Loop through every item in order and check whether a pastry made it onto the tray.',
        labels: ['Full tray', 'for...of', 'Found scone'],
        board: ['array tea scone', 'loop tea scone', 'check'],
        steps: [
          'Put three strings into `tray` and start an empty `lines` array ready to collect the formatted kitchen labels.',
          'A `for...of` loop visits each element of `tray` from first to last, uppercasing every item and pushing it into `lines`.',
          'Join the kitchen labels with `" | "` and call `tray.includes("scone")` to verify whether a scone is already on the tray.'
        ],
        code: `const tray = ["tea", "scone", "oat latte"];
const lines = [];
for (const item of tray) {
  lines.push(item.toUpperCase());
}
console.log(lines.join(" | "), tray.includes("scone"));`,
        output: 'TEA | SCONE | OAT LATTE true',
        task: 'Add `"bun"` to `tray` and check `tray.includes("bun")`. Then test `tray.includes("tea")` after removing `"tea"`.',
        question: 'What does `["tea", "bun"].includes("Tea")` return?',
        choices: ['`true`', '`false`', '`undefined`'],
        answer: 1,
        why: '`.includes()` checks for an exact match including letter case, so `"Tea"` does not match `"tea"`.',
        reading: [
          'Why choose `for...of` instead of a numbered `for` loop?',
          'When you care about each value rather than its index, `for...of` removes the counter variable and bounds check so off-by-one bugs cannot sneak in. On each turn of the loop, JavaScript binds `item` to the next element in `tray` and runs the block inside the braces. It works on arrays, strings, Sets and Maps alike.',
          'Do not confuse `for...of` with `for...in`. `for...in` walks property names (the string indexes `"0"`, `"1"`, `"2"`), whereas `for...of` hands you the actual items.',
          'What happens if you run a `for...of` loop on an empty array `[]`?',
          'The loop body runs zero times and execution continues straight to the line after the closing brace with no error.'
        ],
        experiment: [
          'tray.includes("scone")',
          'tray.includes("Scone")',
          '`.includes()` compares text case-sensitively, so `"Scone"` with a capital S does not match `"scone"` in the array.',
          'TEA | SCONE | OAT LATTE false'
        ],
        notes: [
          ['Store the three items sitting on the table’s tray.', 'tray', 'tea, scone, oat latte', 'Keeping raw order names in one array lets you format or search them without repeating literals.', 'Add `"cookie"` to the array and see the loop pick it up automatically.'],
          ['Prepare an empty array to collect uppercase kitchen labels.', 'lines', '(empty)', 'Declaring `lines` before the loop keeps it in scope after the loop finishes.', 'Start `lines` with `["ORDER"]` to put a header ahead of every item.'],
          ['Begin a `for...of` loop that visits each string in `tray` in order.', 'item', 'tea -> scone -> oat latte', 'Each pass gets a fresh `const item` binding, so you cannot accidentally mix values between turns.', 'Rename `item` to `orderItem` to see that the loop variable name is up to you.'],
          ['Convert the current item to uppercase and append it to `lines`.', 'lines', 'TEA, SCONE, OAT LATTE', '`.toUpperCase()` returns a new string without altering the original strings stored in `tray`.', 'Remove `.toUpperCase()` to keep the original lowercase text on the slip.'],
          ['Close the loop body so control returns to the header until every item is visited.', 'Loop', '3 turns', 'Once `"oat latte"` finishes, the loop exits and JavaScript moves to the print line below.', 'Add `if (item === "scone") continue;` above `lines.push(...)` to skip scones.'],
          ['Print the joined kitchen slip alongside the `.includes()` check.', 'Output', 'TEA | SCONE | OAT LATTE true', '`.includes("scone")` scans `tray` and returns a boolean, which prints as `true`.', 'Check `lines.includes("SCONE")` to search the formatted labels instead.']
        ]
      },
      {
        title: 'Copy a ticket before editing',
        idea: 'Two names can point to the exact same order array. Learn when a change leaks across variables and how spread builds a safe copy.',
        labels: ['Same array', 'Spread copy', 'Safe edit'],
        board: ['pointer order', 'machine ...copy', 'array tea bun cake'],
        steps: [
          'Assigning `const alias = order` does not copy the array. Both names hold references to the same list in memory.',
          'Wrapping `...order` inside new square brackets unpacks its elements into a separate array stored in `copy`.',
          'Pushing `"cake"` onto `copy` leaves both `order` and `alias` unchanged, proving the copy is independent.'
        ],
        code: `const order = ["tea", "bun"];
const alias = order;
const copy = [...order];
copy.push("cake");
console.log("order:", order.join(", "));
console.log("alias:", alias.join(", "));
console.log("copy:", copy.join(", "));`,
        output: 'order: tea, bun\nalias: tea, bun\ncopy: tea, bun, cake',
        task: 'Add `order.push("water");` after `copy.push("cake");`. Notice which of the three printed lines gain `"water"`.',
        question: 'After `const a = [1, 2]; const b = a; b.push(3);`, what is `a.length`?',
        choices: ['`2`', '`3`', '`4`'],
        answer: 1,
        why: '`a` and `b` reference the same array in memory, so pushing onto `b` increases `a.length` to `3` as well.',
        reading: [
          'Why does `=` copy a number but share an array?',
          'Primitive values like numbers and strings are small and immutable, so copying them is cheap and safe. Arrays and objects can hold thousands of entries, so JavaScript passes around a reference—like writing the same table number on two slips of paper. Using spread (`[...order]`) explicitly builds a brand-new array and copies each slot into it.',
          'Spread makes a shallow copy: top-level strings and numbers are safe, but if an array contains nested objects, both arrays still share those inner objects.',
          'Can you add extra items at the same time you spread-copy an array?',
          'Yes. Write `const copy = [...order, "cake"]` to build the new array with `"cake"` already included in one line.'
        ],
        experiment: [
          'copy.push("cake");',
          'alias.push("cake");',
          'Because `alias` points to the exact same array as `order`, pushing to `alias` changes `order` too while `copy` stays untouched.',
          'order: tea, bun, cake\nalias: tea, bun, cake\ncopy: tea, bun'
        ],
        notes: [
          ['Create the original two-item order array.', 'order', 'tea, bun', 'Every array literal `[]` allocates a fresh container in memory.', 'Add `"milk"` to `order` and watch all three lines start with three items.'],
          ['Bind `alias` to the exact same array reference as `order`.', 'alias', 'same as order', 'No new brackets appear on this line, so JavaScript creates no new array.', 'Change `alias = order` to `alias = [...order]` to break the shared link.'],
          ['Spread `order` into a fresh array literal so `copy` stands on its own.', 'copy', 'tea, bun (new)', 'The three dots `...` unpack each element of `order` into the new brackets.', 'Write `["water", ...order]` to prepend an item while copying.'],
          ['Add `"cake"` only to the independent `copy` array.', 'copy', 'tea, bun, cake', 'Mutating `copy` never touches `order` because they occupy separate memory.', 'Push `"cake"` onto `order` instead and notice `alias` changes with it.'],
          ['Print the original `order` array.', 'Line 1', 'order: tea, bun', 'The counter’s original ticket still holds just two items.', 'Check `order === alias` in a log to see JavaScript confirm they are identical.'],
          ['Print `alias` to show it still matches `order`.', 'Line 2', 'alias: tea, bun', 'Checking `alias` side by side with `order` makes shared references visible.', 'Log `order === copy` to see `false`, even when their elements match.'],
          ['Print `copy` with its extra pastry.', 'Output', 'order: tea, bun\nalias: tea, bun\ncopy: tea, bun, cake', 'Only the spread copy grew to three items, keeping the original safe.', 'Call `copy.pop()` before printing to see all three match again.']
        ]
      }
    ]
  },
  {
    title: 'Array transforms',
    description: 'Build new menus from old ones: reprice every item, pick only the deals you need and fold a list into one total.',
    lessons: [
      {
        title: 'Reprice the menu with map',
        idea: 'Prices change across the whole menu at once. Use map to turn every number in an array into a new value without touching the original.',
        labels: ['Old prices', 'map + 1', 'New prices'],
        board: ['array 3 4 5', 'machine map +1', 'array 4 5 6'],
        steps: [
          'Start with an array of base drink prices in coins.',
          'Call `.map()` with an arrow function `(price) => price + 1`. JavaScript runs that callback on every slot and collects the returned results into a new array.',
          'Print both arrays to verify that `withTax` holds the updated numbers while `prices` stays untouched.'
        ],
        code: `const prices = [3, 4, 5];
const withTax = prices.map((price) => price + 1);
console.log("Original:", prices.join(", "));
console.log("With tax:", withTax.join(", "));`,
        output: 'Original: 3, 4, 5\nWith tax: 4, 5, 6',
        task: 'Change the callback to format each price as a string like `"$3"` using `"$" + price`. Run it and check both lines.',
        question: 'What is always true about the array returned by `items.map(...)`?',
        choices: ['It has the same length as `items`', 'It mutates `items` in place', 'It removes `undefined` results'],
        answer: 0,
        why: '`.map()` produces one output element for every input element and always returns a brand-new array of the exact same length.',
        reading: [
          'When should you reach for `.map()` instead of a loop?',
          'Reach for `.map()` whenever you have an array of N items and want a new array of N transformed items—repricing a menu, formatting display labels or extracting one field from each order. Because `.map()` never mutates the input array, other parts of your program can keep using the original prices safely.',
          'If you write curly braces around an arrow function body—like `(price) => { price + 1 }`—you must include an explicit `return`. Without `return`, `.map()` fills the new array with `undefined`.',
          'Can `.map()` turn an array of numbers into an array of strings?',
          'Yes. The callback can return any type you want, so `[3, 4].map((p) => p + "c")` produces `["3c", "4c"]`.'
        ],
        experiment: [
          'price + 1',
          'price * 2',
          'The callback decides what each output slot receives. Multiplying by 2 doubles every price while keeping the original array untouched.',
          'Original: 3, 4, 5\nWith tax: 6, 8, 10'
        ],
        notes: [
          ['List three base drink prices in an array.', 'prices', '3, 4, 5', 'Keeping prices as numbers lets `.map()` run arithmetic directly on each entry.', 'Add `7` to `prices` and watch the mapped array grow to four entries too.'],
          ['Transform every price by adding `1` and store the new array in `withTax`.', 'withTax', '4, 5, 6', 'A concise arrow function without braces returns `price + 1` automatically for each item.', 'Try `(price) => price - 1` to model a one-coin happy-hour discount.'],
          ['Print the untouched original prices.', 'Line 1', 'Original: 3, 4, 5', 'Showing `prices` proves `.map()` built a fresh array rather than overwriting the input.', 'Log `prices === withTax` to confirm they are distinct arrays.'],
          ['Print the newly mapped prices.', 'Output', 'Original: 3, 4, 5\nWith tax: 4, 5, 6', 'Every slot shifted up by one while keeping the exact same order and length.', 'Chain `.map((p) => "$" + p)` onto `withTax` to add currency symbols.']
        ]
      },
      {
        title: 'Keep only the matches',
        idea: 'A customer asks for only the snacks under four coins. Filter walks an array and builds a shorter list with just the items that pass.',
        labels: ['All prices', 'Test <= 4', '2, 3, 4'],
        board: ['array 2 5 3 6', 'test <= 4', 'array 2 3 4'],
        steps: [
          'Store five menu prices in `menu`, mixing budget snacks and pricier drinks.',
          'Call `.filter()` with a test callback. Only elements where the test returns `true` make it into `deals`, while a second `.filter()` collects the higher prices into `big`.',
          'Print both filtered arrays—`menu` itself remains intact so you can filter it as many ways as you need.'
        ],
        code: `const menu = [2, 5, 3, 6, 4];
const deals = menu.filter((price) => price <= 4);
const big = menu.filter((price) => price > 4);
console.log("Deals:", deals.join(", "));
console.log("Premium:", big.join(", "));`,
        output: 'Deals: 2, 3, 4\nPremium: 5, 6',
        task: 'Add a price of `1` and a price of `8` to `menu`. Predict which array receives each new number before running.',
        question: 'What does `[2, 5, 3].filter((n) => n > 10)` return?',
        choices: ['`undefined`', '`[]`', '`[false, false, false]`'],
        answer: 1,
        why: 'When no item passes the test, `.filter()` still returns an array—just an empty one with length `0`.',
        reading: [
          'How does `.filter()` differ from `.map()`?',
          '`.map()` keeps the same length and changes each element’s value. `.filter()` keeps each passing element’s original value unchanged and may return a shorter array. Together they form a clean pipeline: filter down to the items you care about, then map those survivors into display strings.',
          'Make sure your callback returns a clear condition like `price <= 4`. Returning the number itself works only by truthiness—so a price of `0` (free water!) would accidentally be dropped because `0` is falsy.',
          'Does `.filter()` change the order of the items it keeps?',
          'Never. Every surviving item appears in the exact relative order it had in the original array.'
        ],
        experiment: [
          'price <= 4',
          'price < 4',
          'Replacing `<=` with `<` excludes items priced at exactly 4, so the deals array shrinks to two prices.',
          'Deals: 2, 3\nPremium: 5, 6'
        ],
        notes: [
          ['Hold five unsorted snack and drink prices in `menu`.', 'menu', '2, 5, 3, 6, 4', 'The mixed order makes it easy to see that `.filter()` preserves whichever items pass.', 'Add `4` a second time to confirm `.filter()` keeps duplicate matches too.'],
          ['Keep every price that is four coins or less.', 'deals', '2, 3, 4', 'The callback acts as a yes-or-no gate for each slot without altering `menu`.', 'Change `4` to `3` to narrow the deals list further.'],
          ['Run a second filter on the same `menu` for prices strictly above four.', 'big', '5, 6', 'Because the first `.filter()` left `menu` intact, you can partition it cleanly into two groups.', 'Combine `.filter((p) => p > 4).map((p) => p - 1)` to discount only premium items.'],
          ['Print the budget deals line.', 'Line 1', 'Deals: 2, 3, 4', 'Notice `2`, `3` and `4` stay in the same order they appeared in `menu`.', 'Log `deals.length` to count how many deals are available.'],
          ['Print the premium prices line.', 'Output', 'Deals: 2, 3, 4\nPremium: 5, 6', 'Every original price landed in either `deals` or `big` because `<= 4` and `> 4` cover all numbers.', 'Use `menu.find((p) => p > 4)` to grab just the first premium price (`5`).']
        ]
      },
      {
        title: 'Fold a bill down to one total',
        idea: 'A receipt lists four prices, but the till needs one total. Reduce folds an entire array down to a single summary value step by step.',
        labels: ['Four prices', 'reduce sum', 'Total 14'],
        board: ['array 3 4 2 5', 'machine reduce', 'screen 14'],
        steps: [
          'Start with an array of four item prices from one customer’s order.',
          'Call `.reduce((sum, price) => sum + price, 0)`. The accumulator `sum` begins at `0`, adds each `price` in turn, and hands the new total to the next step.',
          'Run a second `.reduce()` starting at `2` to include a two-coin tray fee, then print both totals side by side.'
        ],
        code: `const prices = [3, 4, 2, 5];
const subtotal = prices.reduce((sum, price) => sum + price, 0);
const withFee = prices.reduce((sum, price) => sum + price, 2);
console.log("Subtotal:", subtotal, "With fee:", withFee);`,
        output: 'Subtotal: 14 With fee: 16',
        task: 'Empty `prices` to `[]` and run the code. Notice why providing the initial value `0` prevents a crash.',
        question: 'In `nums.reduce((acc, n) => acc + n, 10)`, what is the value of `acc` on the very first step?',
        choices: ['The first element of `nums`', '`0`', '`10`'],
        answer: 2,
        why: 'The second argument to `.reduce()` sets the initial accumulator, so `acc` begins at `10` before the first element is added.',
        reading: [
          'How does the accumulator move through `.reduce()`?',
          'Picture a running subtotal written on a scratch pad. Before looking at the first price, you write the starting value—`0`—on the pad. For each element, your callback reads the current pad (`sum`) and the next item (`price`), computes a new number, and writes that result back onto the pad. After the last item, `.reduce()` returns whatever is on the pad.',
          'Always pass an initial value like `0`. If you omit it and call `.reduce()` on an empty array `[]`, JavaScript throws a `TypeError` because it has no starting value to return.',
          'Can `.reduce()` compute something other than a sum, like the highest price?',
          'Yes. Start at `0` (or the first price) and return `price > max ? price : max` on each step to fold the array down to its maximum.'
        ],
        experiment: [
          'sum + price, 2',
          'sum + price, 5',
          'The second argument to `.reduce()` sets the starting accumulator. Starting at 5 adds a 5-coin service fee before the first item is counted.',
          'Subtotal: 14 With fee: 19'
        ],
        notes: [
          ['Store the four item prices from the customer’s bill.', 'prices', '3, 4, 2, 5', 'Each element will visit the reducer callback once from left to right.', 'Add `6` to the array and check that both totals jump by `6`.'],
          ['Fold all four prices into `subtotal`, starting the running total at `0`.', 'subtotal', '14', 'The steps compute `0 + 3 = 3`, `3 + 4 = 7`, `7 + 2 = 9` and `9 + 5 = 14`.', 'Change `+` to `*` and the initial value to `1` to multiply every number instead.'],
          ['Run the same addition starting from `2` to include a flat tray fee.', 'withFee', '16', 'Choosing a non-zero initial value folds an upfront charge straight into the calculation.', 'Set the starting value to `0` to confirm both calls return `14`.'],
          ['Display the subtotal and fee-adjusted total together.', 'Output', 'Subtotal: 14 With fee: 16', 'Both calls leave `prices` unchanged, returning plain numbers ready to print.', 'Print `subtotal / prices.length` to display the average item price.']
        ]
      }
    ]
  },
  {
    title: 'Objects & destructuring',
    description: 'Group a drink’s details under named keys, unpack the fields you need and inspect nested orders without crashing.',
    lessons: [
      {
        title: 'Pack a drink into an object',
        idea: 'A drink order has a name, a size and a price. An object bundles those related facts under clear labels you can read with a dot.',
        labels: ['Object literal', 'Update fields', 'Read with dot'],
        board: ['record drink latte', 'box price 5', 'screen latte 5'],
        steps: [
          'Curly braces create an object literal made of `key: value` pairs, grouping a drink’s name, size and price into one value.',
          'Dot notation updates an existing property (`order.price = 5`) and adds a brand-new property (`order.iced = true`) on the same object.',
          'Read each field back by name with `order.drink`, `order.size`, `order.price` and `order.iced`.'
        ],
        code: `const order = { drink: "latte", size: "medium", price: 4 };
order.price = 5;
order.iced = true;
console.log(order.drink, order.size, order.price);
console.log("Iced:", order.iced);`,
        output: 'latte medium 5\nIced: true',
        task: 'Add an `extraShot: false` property to `order` and print it on a third line. Then read a missing key like `order.syrup` to see what appears.',
        question: 'What does reading a property that does not exist on an object return in JavaScript?',
        choices: ['`null`', '`undefined`', 'It throws an error'],
        answer: 1,
        why: 'Looking up a missing property on an object safely evaluates to `undefined` rather than throwing.',
        reading: [
          'When should you use an object instead of an array?',
          'Use an array when order matters and every item is the same kind of thing, like a queue of drinks. Use an object when one thing has several distinct named attributes—`drink`, `size`, `price`. Reading `order.price` tells every reader what the value means, whereas `order[2]` forces them to guess.',
          'Like arrays, a `const` object prevents reassigning `order = {}`, but still lets you update or add properties inside it. If a key contains spaces or comes from a variable `key`, use bracket notation `order[key]` instead of a dot.',
          'How do you check whether a key exists on an object when its value might be `0` or `false`?',
          'Use `"iced" in order`. It returns `true` whenever the key exists, even if the stored value is `false` or `0`.'
        ],
        experiment: [
          'order.price = 5;',
          'order.size = "large";',
          'Updating `size` instead of `price` leaves the original price at 4 while changing the cup size shown on the ticket.',
          'latte large 4\nIced: true'
        ],
        notes: [
          ['Build an object literal holding three labeled facts about one drink.', 'order', 'latte, medium, 4', 'Colons pair each key with its value, and commas separate the properties.', 'Change `"latte"` to `"matcha"` to start with a different drink.'],
          ['Overwrite the `price` property from `4` to `5`.', 'order.price', '5', 'Assigning to an existing key updates that slot in place without disturbing the other keys.', 'Use `order.price += 2;` to add two coins instead of hardcoding `5`.'],
          ['Attach a brand-new `iced` boolean property to `order`.', 'order.iced', 'true', 'Objects are dynamic: assigning to a new key creates that property immediately.', 'Change `true` to `false` for a hot drink.'],
          ['Read three properties with dot notation and print them on one line.', 'Line 1', 'latte medium 5', 'Dot notation accesses each named field directly without remembering numeric indexes.', 'Print `order.syrup` here to see JavaScript return `undefined` for an absent key.'],
          ['Print the newly added `iced` flag.', 'Output', 'latte medium 5\nIced: true', 'The boolean prints cleanly as `true` right after the label.', 'Check `"iced" in order` to test whether the property is present.']
        ]
      },
      {
        title: 'Unpack and clone with spread',
        idea: 'Grabbing the fields you need or updating one property should stay tidy. Destructuring unpacks keys and spread clones an object cleanly.',
        labels: ['Base order', 'Spread override', 'Destructure'],
        board: ['record mocha 4', 'machine ...order', 'record mocha 5'],
        steps: [
          'Start with a base `order` object containing `drink`, `price` and `milk`.',
          'Use `{ ...order, milk: "oat", price: 5 }` to copy every property into a fresh object and override just `milk` and `price`.',
          'Destructure `{ drink, price }` from `upgraded` into local variables, then print both the upgraded fields and the untouched original.'
        ],
        code: `const order = { drink: "mocha", price: 4, milk: "whole" };
const upgraded = { ...order, milk: "oat", price: 5 };
const { drink, price } = upgraded;
console.log(drink, price, upgraded.milk);
console.log("Original:", order.price, order.milk);`,
        output: 'mocha 5 oat\nOriginal: 4 whole',
        task: 'Destructure `milk` alongside `drink` and `price`, and add a default `size = "regular"` inside the destructuring braces.',
        question: 'In `const { drink, size = "medium" } = { drink: "tea" };`, what is `size`?',
        choices: ['`undefined`', '`"medium"`', '`"tea"`'],
        answer: 1,
        why: 'Because the object has no `size` property, destructuring falls back to the default value `"medium"`.',
        reading: [
          'Why copy an object with spread instead of mutating it?',
          'Keeping `order` untouched means you can show a before-and-after comparison, undo an upgrade or reuse a default template across many tickets. Spread copies all enumerable own properties into the new braces in left-to-right order, so any key written after `...order` cleanly overrides the copied one.',
          'Order inside `{ ... }` matters. If you write `{ price: 5, ...order }`, the spread comes last and silently overwrites your `5` back to `order.price` (`4`).',
          'Can you rename a variable while destructuring an object?',
          'Yes. Write `const { price: cost } = upgraded` to read `upgraded.price` into a variable named `cost`.'
        ],
        experiment: [
          '{ ...order, milk: "oat", price: 5 }',
          '{ milk: "oat", price: 5, ...order }',
          'Later properties win in an object literal. Putting `...order` last overwrites the upgraded milk and price with the original values.',
          'mocha 4 whole\nOriginal: 4 whole'
        ],
        notes: [
          ['Define the original mocha order with whole milk at 4 coins.', 'order', 'mocha, 4, whole', 'Keeping this object unedited lets us compare the upgrade against the base ticket.', 'Change `milk: "whole"` to `milk: "skim"` to adjust the base recipe.'],
          ['Clone `order` with `...order` and override `milk` and `price`.', 'upgraded', 'mocha, 5, oat', '`drink: "mocha"` comes along automatically while the later keys replace `milk` and `price`.', 'Add `iced: true` inside the braces to attach a brand-new field during the clone.'],
          ['Unpack `drink` and `price` directly into local `const` variables.', 'drink, price', 'mocha, 5', 'Object destructuring matches by property name, so the order inside `{ drink, price }` does not matter.', 'Try `const { price, drink } = upgraded;` to confirm key order makes no difference.'],
          ['Print the unpacked variables alongside `upgraded.milk`.', 'Line 1', 'mocha 5 oat', 'Destructured variables behave like ordinary `const` bindings everywhere below.', 'Also unpack `milk` on line 3 so this line reads `console.log(drink, price, milk);`.'],
          ['Print the original order’s price and milk.', 'Output', 'mocha 5 oat\nOriginal: 4 whole', 'Spread created a separate object, so `order` still remembers `4` and `"whole"`.', 'Log `order === upgraded` to see `false` confirm they are distinct objects.']
        ]
      },
      {
        title: 'Read nested orders safely',
        idea: 'Some café orders include delivery details and others do not. Optional chaining reads nested fields safely while entries lists every pair.',
        labels: ['Nested ticket', 'Optional ?.', 'List entries'],
        board: ['nested ticket', 'test delivery?.', 'screen tea=3, bun=2'],
        steps: [
          'Build a `ticket` object whose `menu` property is itself an object, with no `delivery` property attached yet.',
          'Use `ticket.delivery?.address` so JavaScript stops cleanly at `undefined` instead of crashing, then let `??` supply `"counter pickup"`.',
          'Call `Object.entries(ticket.menu)` to turn each key-value pair into `[item, price]`, format them with `.map()`, and print both lines.'
        ],
        code: `const ticket = { table: 4, menu: { tea: 3, bun: 2 } };
const note = ticket.delivery?.address ?? "counter pickup";
const rows = Object.entries(ticket.menu).map(([item, price]) => item + "=" + price);
console.log("Table", ticket.table, "-", note);
console.log(rows.join(", "));`,
        output: 'Table 4 - counter pickup\ntea=3, bun=2',
        task: 'Add `scone: 4` inside `ticket.menu` and run the code. Notice how `Object.entries` includes the new pair automatically.',
        question: 'What happens if you evaluate `ticket.delivery.address` when `ticket.delivery` is `undefined`?',
        choices: ['It returns `undefined`', 'It throws a `TypeError`', 'It returns an empty string'],
        answer: 1,
        why: 'Reading a property off `undefined` or `null` with a plain dot throws a `TypeError`. Optional chaining (`?.`) prevents that crash.',
        reading: [
          'Why pair optional chaining `?.` with nullish coalescing `??`?',
          'Optional chaining safely navigates missing branches by returning `undefined` as soon as the left side is `null` or `undefined`. Pairing it with `??` turns that `undefined` into a friendly default value in one expression. Meanwhile `Object.entries()` bridges objects and arrays so you can run `.map()`, `.filter()` or `.reduce()` over an object’s keys and values.',
          'Unlike `||`, the `??` operator only falls back for `null` or `undefined`. That matters when a real value might be `0`, `false` or `""`—with `??`, `0 ?? 5` keeps `0`.',
          'What does `Object.entries({ tea: 3, bun: 2 })` return before `.map()` runs?',
          'It returns an array of two-element arrays: `[["tea", 3], ["bun", 2]]`. Destructuring `[item, price]` inside `.map()` unpacks each pair cleanly.'
        ],
        experiment: [
          '{ table: 4, menu: { tea: 3, bun: 2 } }',
          '{ table: 4, delivery: { address: "22 Oak" }, menu: { tea: 3, bun: 2 } }',
          'Once `delivery` exists, `?.` reads `address` instead of short-circuiting to `undefined`, so `??` keeps `"22 Oak"` instead of the fallback.',
          'Table 4 - 22 Oak\ntea=3, bun=2'
        ],
        notes: [
          ['Create a ticket with a table number and a nested `menu` object.', 'ticket', 'table 4, menu', 'Objects can contain other objects, mirroring real order payloads from a web API.', 'Add `cake: 5` inside `menu` to see another entry appear in the output.'],
          ['Safely probe `delivery?.address` and fall back to `"counter pickup"` when absent.', 'note', 'counter pickup', 'Because `ticket.delivery` is `undefined`, `?.` short-circuits and `??` supplies the default text.', 'Remove the `?` in `?.` and run it to see the `TypeError` optional chaining prevents.'],
          ['Turn `ticket.menu` into `[item, price]` pairs and format each pair as text.', 'rows', 'tea=3, bun=2', '`Object.entries()` unlocks every array helper—like `.map()`—for plain objects.', 'Change `item + "=" + price` to `item + ": " + price` for a receipt-style label.'],
          ['Print the table header and pickup note.', 'Line 1', 'Table 4 - counter pickup', 'Combining strings and numbers in `console.log` separates each argument with a space.', 'Change `table: 4` to `table: 9` to update the printed table number.'],
          ['Join the formatted menu entries onto one line.', 'Output', 'Table 4 - counter pickup\ntea=3, bun=2', 'Each key-value pair from `ticket.menu` appears in insertion order.', 'Replace `Object.entries(ticket.menu)` with `Object.keys(ticket.menu)` and drop `.map()` to print just the names.']
        ]
      }
    ]
  },
  {
    title: 'Maps, Sets & JSON',
    description: 'Look up prices fast with Map, deduplicate order tags with Set and save receipts as portable JSON text.',
    lessons: [
      {
        title: 'Look up prices with a Map',
        idea: 'Your price board needs fast lookups by drink name and an exact count of entries. A Map stores key-value pairs in insertion order.',
        labels: ['New Map', 'Set & update', 'Get & has'],
        board: ['folder Map', 'record tea 4', 'screen size 2'],
        steps: [
          'Call `new Map()` to create an empty key-value collection built specifically for dynamic lookups.',
          'Store drink prices with `.set()`. Setting `"tea"` a second time updates its price from `3` to `4` without adding a duplicate entry.',
          'Read a value with `.get()`, count entries with `.size` and check whether `"cake"` exists with `.has()`.'
        ],
        code: `const prices = new Map();
prices.set("tea", 3);
prices.set("latte", 5);
prices.set("tea", 4);
console.log("Tea:", prices.get("tea"), "Size:", prices.size);
console.log("Has cake:", prices.has("cake"));`,
        output: 'Tea: 4 Size: 2\nHas cake: false',
        task: 'Add `"cake"` at `6` coins before the logs, then check `prices.get("latte")` and `prices.size`.',
        question: 'How do you find out how many entries are stored inside a `Map` named `prices`?',
        choices: ['`prices.length`', '`prices.size`', '`prices.count()`'],
        answer: 1,
        why: '`Map` (and `Set`) expose a `.size` property rather than `.length`, and it updates automatically on every `.set()` or `.delete()`.',
        reading: [
          'When is a `Map` better than a plain object?',
          'Plain objects shine for fixed shapes like `{ drink, size, price }`. A `Map` shines for dynamic dictionaries where keys come and go at runtime: `.size` is instant without calling `Object.keys()`, keys never collide with inherited names like `toString`, and any type—numbers, objects or strings—can serve as a key.',
          'Do not write `prices["tea"] = 3` on a `Map`. Bracket assignment attaches an ordinary object property instead of a Map entry, so `.get("tea")` stays `undefined` and `.size` stays `0`.',
          'What does `prices.get("cake")` return when `"cake"` is not in the Map?',
          'It returns `undefined`, just like reading a missing property on an object. Pair it with `?? 0` when you need a fallback price.'
        ],
        experiment: [
          'prices.set("tea", 4);',
          'prices.set("cake", 4);',
          'Using a new key adds a third entry instead of updating `"tea"`, so `"tea"` stays 3, `size` grows to 3 and `has("cake")` becomes `true`.',
          'Tea: 3 Size: 3\nHas cake: true'
        ],
        notes: [
          ['Construct an empty `Map` ready to store drink prices.', 'prices', 'Map(0)', '`new Map()` creates a clean lookup table with no inherited prototype keys.', 'Pass `[["tea", 3], ["latte", 5]]` directly into `new Map(...)` to seed it in one line.'],
          ['Insert `"tea"` mapped to `3`.', 'prices', 'tea -> 3', '`.set(key, value)` stores the pair and preserves insertion order.', 'Add a numeric key like `prices.set(101, 4)`—Maps keep number keys as real numbers.'],
          ['Insert `"latte"` mapped to `5`.', 'prices', 'size 2', 'The Map now holds two distinct entries.', 'Chain `.set("bun", 2)` directly onto the end of `.set("latte", 5)`.'],
          ['Update the existing `"tea"` key to `4`.', 'tea', '4', 'Calling `.set()` with an existing key overwrites its value while keeping `.size` at `2`.', 'Change `"tea"` to `"chai"` to insert a third drink instead.'],
          ['Look up `"tea"` with `.get()` and read `.size`.', 'Line 1', 'Tea: 4 Size: 2', '`.get()` fetches the latest price in constant time and `.size` reports `2`.', 'Replace `prices.get("tea")` with `prices.get("cake") ?? 0` to test a missing-key fallback.'],
          ['Check whether `"cake"` is on the board using `.has()`.', 'Output', 'Tea: 4 Size: 2\nHas cake: false', '`.has()` returns a clean boolean without pulling the value out.', 'Check `prices.has("latte")` to see it print `true`.']
        ]
      },
      {
        title: 'Keep every tag unique with Set',
        idea: 'Baristas tap dietary tags onto a ticket and sometimes tap the same tag twice. A Set keeps every value unique automatically.',
        labels: ['Repeated tags', 'Set dedupes', '3 unique'],
        board: ['array hot oat hot', 'machine Set', 'array hot oat decaf'],
        steps: [
          'Pass an array containing a duplicate `"hot"` into `new Set(...)`. The Set drops the extra `"hot"` immediately while keeping insertion order.',
          'Call `.add("decaf")` to insert a new tag, then call `.add("oat")`, which the Set silently ignores because `"oat"` is already present.',
          'Spread `[...tags]` back into an array to join the three unique tags, and check membership with `tags.has("decaf")`.'
        ],
        code: `const tags = new Set(["hot", "oat", "hot"]);
tags.add("decaf");
tags.add("oat");
console.log("Unique:", tags.size, [...tags].join(", "));
console.log("Decaf:", tags.has("decaf"));`,
        output: 'Unique: 3 hot, oat, decaf\nDecaf: true',
        task: 'Add `"soy"` and `"hot"` with two more `.add()` calls. Predict `tags.size` and the order of the joined tags before running.',
        question: 'What is `new Set(["tea", "bun", "tea", "bun"]).size`?',
        choices: ['`4`', '`2`', '`1`'],
        answer: 1,
        why: 'A `Set` stores each distinct value only once, so the duplicate `"tea"` and `"bun"` are ignored, leaving size `2`.',
        reading: [
          'Why use a `Set` instead of checking `.includes()` on an array?',
          'With an array, you have to guard every `.push()` with an `if (!list.includes(x))` check, and each `.includes()` scans the list from the start. A `Set` enforces uniqueness automatically and answers `.has()` lookups in constant time even with thousands of tags.',
          'Because a `Set` does not have `.join()` or `.map()`, spread it into an array with `[...tags]` whenever you want to format or transform its items.',
          'How can you deduplicate an existing array `items` in a single expression?',
          'Write `[...new Set(items)]`. Passing `items` into `new Set()` removes duplicates, and spreading turns the unique values right back into an array.'
        ],
        experiment: [
          'tags.add("oat");',
          'tags.add("iced");',
          'Unlike `"oat"`, which was already present and ignored, `"iced"` is a new tag so the Set grows to four unique items.',
          'Unique: 4 hot, oat, decaf, iced\nDecaf: true'
        ],
        notes: [
          ['Build a `Set` from an array with a duplicate `"hot"` tag.', 'tags', 'hot, oat', 'The second `"hot"` is dropped on arrival, leaving two unique tags in their first-seen order.', 'Add `"HOT"` in capitals to see that `Set` treats different casing as distinct strings.'],
          ['Add `"decaf"` to the Set.', 'tags', 'hot, oat, decaf', 'Because `"decaf"` is new, `.size` grows from `2` to `3`.', 'Call `tags.add("decaf")` twice in a row—the second call has no effect.'],
          ['Attempt to add `"oat"` even though it is already stored.', 'tags', 'still 3', 'A `Set` silently ignores duplicates rather than throwing an error.', 'Replace `"oat"` with `"iced"` to watch the size climb to `4`.'],
          ['Print the unique count and spread the Set into an array to join it.', 'Line 1', 'Unique: 3 hot, oat, decaf', 'Spreading `[...tags]` gives you a plain array so `.join(", ")` works cleanly.', 'Try `tags.delete("hot")` right above this line to remove a tag first.'],
          ['Check whether `"decaf"` is in the Set.', 'Output', 'Unique: 3 hot, oat, decaf\nDecaf: true', '`.has()` tests membership quickly without looping manually.', 'Check `tags.has("iced")` to confirm it returns `false`.']
        ]
      },
      {
        title: 'Save and reload receipts with JSON',
        idea: 'Memory disappears when a browser tab closes. JSON turns a JavaScript receipt into plain text for storage and parses it back later.',
        labels: ['Receipt object', 'JSON text', 'Parsed back'],
        board: ['record receipt 2', 'machine JSON', 'page text'],
        steps: [
          'Create a `receipt` object combining a number, an array of strings and a boolean.',
          'Call `JSON.stringify(receipt)` to serialize the object into a compact JSON string that can be saved to disk or sent over HTTP.',
          'Pass that text to `JSON.parse(text)` to reconstruct a fresh JavaScript object, then read its restored properties normally.'
        ],
        code: `const receipt = { table: 2, items: ["tea", "bun"], paid: true };
const text = JSON.stringify(receipt);
const restored = JSON.parse(text);
console.log(text);
console.log(restored.table, restored.items.join(" + "), restored.paid);`,
        output: '{"table":2,"items":["tea","bun"],"paid":true}\n2 tea + bun true',
        task: 'Add a `tip: 1` field to `receipt`, run the program, and verify that `restored.tip` comes back as a real number you can add to.',
        question: 'Which string is valid JSON?',
        choices: ['`{table: 2}`', '`{"table": 2}`', '`{\'table\': 2}`'],
        answer: 1,
        why: 'JSON requires double quotes around every property name and string value—unquoted keys and single quotes are invalid JSON.',
        reading: [
          'Why can’t you store or send a JavaScript object directly?',
          'Files, localStorage and network requests carry bytes of text, not live JavaScript memory structures. `JSON.stringify()` translates plain objects, arrays, strings, numbers, booleans and `null` into a standard text format that almost every language can read, and `JSON.parse()` rebuilds fresh values from that text.',
          'JSON only keeps data, not behavior: functions and `undefined` properties are silently omitted by `JSON.stringify()`, and broken JSON text makes `JSON.parse()` throw a `SyntaxError`.',
          'Is `restored` the same object reference as `receipt`?',
          'No. `JSON.parse()` constructs brand-new objects and arrays, so changing `restored.items` never mutates `receipt.items`.'
        ],
        experiment: [
          'paid: true',
          'paid: false',
          'The updated boolean travels cleanly through `JSON.stringify()` into the JSON text and comes back as a real boolean after `JSON.parse()`.',
          '{"table":2,"items":["tea","bun"],"paid":false}\n2 tea + bun false'
        ],
        notes: [
          ['Build a receipt object with a number, an array and a boolean.', 'receipt', 'table 2, paid', 'All three value types are native JSON types, so they survive a round trip cleanly.', 'Add `"scone"` to `items` and watch the JSON string include it inside `"items"`.'],
          ['Serialize `receipt` into a single JSON string.', 'text', '{"table":2,...}', 'Notice JSON wraps every key like `"table"` in double quotes even though JS did not require them.', 'Try `JSON.stringify(receipt, null, 2)` to format the JSON across indented lines.'],
          ['Parse the JSON text back into a live JavaScript object.', 'restored', 'new object', '`restored` has its own fresh object and array in memory, separate from `receipt`.', 'Log `typeof text` vs `typeof restored` to see `"string"` turn back into `"object"`.'],
          ['Print the raw JSON string.', 'Line 1', '{"table":2,"items":["tea","bun"],"paid":true}', 'This exact text can be saved in `localStorage` or sent in an API response body.', 'Check `text.length` to see how many characters the receipt takes as text.'],
          ['Read the restored fields to prove the array and boolean came back intact.', 'Output', '{"table":2,"items":["tea","bun"],"paid":true}\n2 tea + bun true', 'Calling `restored.items.join(" + ")` works because `JSON.parse()` rebuilt a real array.', 'Mutate `restored.table = 9` and print `receipt.table` to confirm the original stays `2`.']
        ]
      }
    ]
  }
]
