import type {ExtraChapter} from '../more/types.ts'

export const jsChapters3: ExtraChapter[] = [
  {
    title: 'Scope & closures',
    description: 'Keep local variables neatly fenced, build counters that remember state, and pass functions as helpers.',
    lessons: [
      {
        title: 'Keep block variables fenced in',
        idea: 'During happy hour a café cuts its tea price inside one shift. Can an inner block use the same name without overwriting the menu outside?',
        labels: ['Outer price', 'Inner block', 'Back outside'],
        board: ['box 4', 'nested 2', 'screen 2 / 4'],
        steps: [
          'Declare `let price = 4` outside the braces. That binding belongs to the outer scope and stays visible to the rest of the script.',
          'Inside the `if` block, `const price = 2` creates a brand-new local binding with the same name. While JavaScript runs inside those braces, it sees the inner `price`.',
          'Once execution leaves the closing brace, the inner `price` disappears. The final `console.log` reads the untouched outer value `4`.',
        ],
        code: `let price = 4
if (true) {
  const price = 2
  console.log("Happy hour:", price)
}
console.log("Regular:", price)`,
        output: 'Happy hour: 2\nRegular: 4',
        task: 'Change the inner price to `3` and add a second `console.log` inside the block. Confirm the outer price still prints `4`.',
        question: 'What happens when a block declares `const price = 2` while an outer `let price = 4` already exists?',
        choices: ['The inner binding shadows the outer one only inside the block', 'JavaScript permanently overwrites the outer price with 2', 'JavaScript throws a syntax error because both use the same name'],
        answer: 0,
        why: '`const` and `let` are block-scoped. Declaring `price` inside `{ ... }` creates a separate local variable that hides the outer one until the block ends.',
        reading: [
          'Why did the outer price survive?',
          'Every pair of curly braces around an `if`, loop, or standalone block creates a fresh lexical scope for `let` and `const`. When JavaScript looks up a name, it checks the innermost active block first and walks outward only if it does not find a match. Because the inner block declared its own `price`, the lookup stopped right there and never touched the outer variable.',
          'Be careful not to drop `const` or `let` by mistake. Writing `price = 2` without a declaration keyword does not create a local variable—it walks outward, finds the outer `let price`, and mutates it.',
          'What would happen if you tried to read a variable declared only inside the `if` block after the closing brace?',
          'JavaScript throws a `ReferenceError` because block-scoped variables exist only between their opening and closing braces. Move the declaration above the block if outer code needs it.',
        ],
        experiment: [
          'const price = 2',
          'price = 2',
          'Without `const`, JavaScript assigns to the outer `price` instead of creating a local shadow. Both print calls now see `2`.',
          'Happy hour: 2\nRegular: 2',
        ],
        notes: [
          ['Create an outer variable `price` holding `4`.', 'outer price', '4', 'Starting with `let` makes the outer binding live for the whole script so later lines outside the block can still read it.', 'Change `4` to `5`. The inner happy-hour line stays `2`, while the regular line updates to `5`.'],
          ['Open an `if` block that always runs.', 'Block', 'entered', 'Curly braces introduce a new block scope where local `let` and `const` declarations stay contained.', 'Change `true` to `false`. The whole block is skipped and only `Regular: 4` prints.'],
          ['Declare a separate inner `price` set to `2`.', 'inner price', '2', 'Using `const` here shadows the outer name without altering it, keeping the happy-hour discount isolated to this block.', 'Rename this inner variable to `happyPrice` and log `happyPrice` on the next line to make both prices readable at once.'],
          ['Print the inner happy-hour price.', 'Output 1', 'Happy hour: 2', 'JavaScript resolves `price` to the nearest enclosing scope, so it finds `2` inside the block.', 'Log `price + 1` here. Only the happy-hour message changes.'],
          ['Close the block and discard its local bindings.', 'Scope', 'outer', 'Leaving the closing brace ends the lifetime of the inner `price`, exposing the outer binding again.', 'Try logging a variable created only inside the block right after this brace to observe a `ReferenceError`.'],
          ['Print the outer `price` after the block finishes.', 'Output', 'Happy hour: 2\nRegular: 4', 'Because the inner `const price` was a separate variable, the outer menu price remained `4` all along.', 'Add `price = 6` right above this line to see how outer reassignment works once back in the outer scope.'],
        ],
      },
      {
        title: 'Remember state with a closure',
        idea: 'Two counters at the café need their own ticket numbers. Write a factory function so each desk remembers its own count privately.',
        labels: ['Make counter', 'Call twice', 'Fresh desk'],
        board: ['machine counter', 'box 1 → 2', 'screen 1 2 1'],
        steps: [
          'Define `makeTicketCounter` with a local variable `next` starting at `0`. Normally a local variable vanishes when a function returns.',
          'Return an inner arrow function that increments and returns `next`. Because that inner function references `next`, JavaScript keeps `next` alive inside a closure.',
          'Calling `makeTicketCounter()` twice creates two independent counters. Advancing `frontDesk` twice leaves `patioDesk` starting cleanly at `1`.',
        ],
        code: `function makeTicketCounter() {
  let next = 0
  return () => {
    next += 1
    return next
  }
}
const frontDesk = makeTicketCounter()
const patioDesk = makeTicketCounter()
console.log(frontDesk(), frontDesk(), patioDesk())`,
        output: '1 2 1',
        task: 'Call `patioDesk()` a second time inside `console.log`. Then add a parameter `start = 0` to `makeTicketCounter` so a counter can start at `100`.',
        question: 'Why does `patioDesk()` print `1` instead of `3`?',
        choices: ['Each call to `makeTicketCounter()` creates its own separate `next` variable', 'Arrow functions reset all variables back to zero on every call', 'JavaScript shares `next` only during the first call'],
        answer: 0,
        why: 'Every invocation of `makeTicketCounter()` allocates a fresh local `next` binding. Each returned closure captures its own private copy.',
        reading: [
          'How can a function remember a variable after its creator returned?',
          'In JavaScript, functions carry a hidden link to the scope where they were created. That bundle of a function plus its remembered outer bindings is called a closure. When `makeTicketCounter` finishes, JavaScript notices the returned arrow function still needs `next`, so it keeps that variable alive instead of throwing it away. No outside code can read or overwrite `next` directly.',
          'Copying a closure variable with `const b = a` does not create a second counter—both names point to the same function and share the same captured `next`. Call the factory again whenever you want fresh state.',
          'Can a closure remember more than one variable?',
          'Yes. An inner function closes over every outer binding it references—whether that is a counter, a prefix like `"A-"`, or a maximum limit.',
        ],
        experiment: [
          'const patioDesk = makeTicketCounter()',
          'const patioDesk = frontDesk',
          'Copying the function reference shares the same closed-over counter. Calling `patioDesk()` now continues right where `frontDesk()` left off.',
          '1 2 3',
        ],
        notes: [
          ['Declare the factory function `makeTicketCounter`.', 'Factory', 'defined', 'A factory function builds and returns new configured functions on demand, each with isolated local state.', 'Add a parameter `start` so callers can choose where numbering begins.'],
          ['Initialize the private counter `next` to `0`.', 'next', '0', 'Because `next` lives inside `makeTicketCounter`, outside code cannot accidentally tamper with it.', 'Change `0` to `10`. Both desks now hand out tickets starting at `11`.'],
          ['Return an arrow function that captures `next`.', 'Closure', 'returned', 'Returning the inner function exposes a controlled way to advance `next` without exposing the variable itself.', 'Add a `prefix` parameter to the inner function if you want callers to tag each ticket.'],
          ['Add `1` to this counter’s captured `next`.', 'Update', 'next + 1', 'Each time the returned function runs, it mutates the same closed-over `next` binding from its own factory call.', 'Change `next += 1` to `next += 2` so each ticket jumps by two.'],
          ['Hand back the new ticket number.', 'Return', 'next', 'Returning the updated value lets the caller print it, store it, or combine it into a label.', 'Return `"#" + next` to format each ticket as a string.'],
          ['Close the inner arrow function.', 'Inner end', 'ready', 'Nothing inside the arrow function runs until someone actually invokes the returned function.', 'Add `console.log("tick")` before `return next` to watch each call happen.'],
          ['Close `makeTicketCounter`.', 'Factory end', 'ready', 'Defining the factory produces no output; work begins when we call it below.', 'Define a second factory with a different step size to compare independent closures.'],
          ['Create the first independent counter for `frontDesk`.', 'frontDesk', 'count = 0', 'This call creates the first `next` binding and stores its closure in `frontDesk`.', 'Call `frontDesk()` once before the `console.log` line and watch the printed sequence shift.'],
          ['Create a second independent counter for `patioDesk`.', 'patioDesk', 'count = 0', 'Calling the factory again allocates a brand-new `next` binding completely separate from `frontDesk`.', 'Assign `frontDesk` here instead to share one counter across both desks.'],
          ['Call `frontDesk` twice and `patioDesk` once, printing all three results.', 'Output', '1 2 1', 'JavaScript evaluates arguments left to right: `frontDesk()` produces `1`, then `2`, while `patioDesk()` produces its own `1`.', 'Swap the last two arguments to `frontDesk(), patioDesk(), frontDesk()` and predict the new order.'],
        ],
      },
      {
        title: 'Pass a helper as a callback',
        idea: 'The café formats drinks differently for the menu board and the kitchen slip. Hand a formatting function into one shared helper.',
        labels: ['Send helper', 'Run on item', 'Format text'],
        board: ['box tea', 'machine format', 'screen TEA!'],
        steps: [
          'Write `announce(drink, format)`. Because functions are ordinary values in JavaScript, `format` can be passed in just like a string or number.',
          'Create two small arrow functions, `shout` and `whisper`. Neither runs yet—we are just naming two different formatting recipes.',
          'Pass `shout` and then `whisper` into `announce`. One higher-order function now produces two styles without a single `if` statement.',
        ],
        code: `function announce(drink, format) {
  return format(drink)
}
const shout = (name) => name.toUpperCase() + "!"
const whisper = (name) => name.toLowerCase() + "..."
console.log(announce("Chai", shout))
console.log(announce("Chai", whisper))`,
        output: 'CHAI!\nchai...',
        task: 'Write a third callback `bracket` that wraps a name like `"[Chai]"` and pass it to `announce("Chai", bracket)`.',
        question: 'In `announce("Chai", shout)`, why do we write `shout` without parentheses?',
        choices: ['We want to pass the function itself so `announce` can call it later', 'Parentheses are forbidden inside `console.log`', 'Arrow functions cannot be called with parentheses'],
        answer: 0,
        why: 'Writing `shout()` would invoke the function immediately with `undefined`. Passing `shout` hands the function value to `announce`, which calls `format(drink)` internally.',
        reading: [
          'What makes a function “higher-order”?',
          'A higher-order function either accepts another function as an argument or returns a function as its result. Here `announce` accepts `format`, known as a callback because `announce` calls it back with `drink`. This is the exact same mechanism behind built-in array methods like `map`, `filter`, and `find`—you supply the small rule, and the outer function handles the structure around it.',
          'A very common slip is writing `announce("Chai", shout())`. That calls `shout` immediately with no argument, tries to run `undefined.toUpperCase()`, and crashes with a `TypeError`.',
          'Do callbacks always need a variable name first?',
          'No. You can pass an inline arrow function directly: `announce("Chai", (n) => "Hot " + n)`. Naming a callback helps when you reuse it or want the call site to read cleanly.',
        ],
        experiment: [
          'name.toUpperCase() + "!"',
          '"Order: " + name',
          'The higher-order function `announce` stays untouched. Changing only the `shout` callback alters the first line while `whisper` behaves the same.',
          'Order: Chai\nchai...',
        ],
        notes: [
          ['Define `announce` taking a `drink` string and a `format` function.', 'Function', 'announce', 'Accepting a callback lets `announce` delegate formatting decisions to whatever caller invokes it.', 'Add a second string check inside `announce`, such as trimming `drink` before calling `format`.'],
          ['Call the received callback `format` with `drink` and return its result.', 'Call', 'format(drink)', 'Inside `announce`, `format` behaves like any other function name—putting `(drink)` after it runs whichever helper was supplied.', 'Return `"[" + format(drink) + "]"` to wrap every callback’s output in brackets.'],
          ['Close the `announce` function.', 'End', 'defined', 'Nothing has been printed yet because we have only defined the higher-order helper.', 'Try passing an inline arrow function directly to `announce` instead of a named helper.'],
          ['Create the `shout` callback that uppercases text and adds `!`.', 'shout', 'function', 'Storing the arrow function in a `const` gives it a clear name we can pass into `announce`.', 'Replace `"!"` with `"!!!"` to make the shout louder.'],
          ['Create the `whisper` callback that lowercases text and adds `...`.', 'whisper', 'function', 'Both callbacks share the same shape—one string in, one string out—so they are interchangeable in `announce`.', 'Change `toLowerCase()` to `trim()` to keep the original casing.'],
          ['Call `announce` with `"Chai"` and `shout`, printing the result.', 'Line 1', 'CHAI!', '`announce` runs `shout("Chai")` and hands `"CHAI!"` back to `console.log`.', 'Pass `"Latte"` instead of `"Chai"` to reuse the same callback on another drink.'],
          ['Call `announce` with `"Chai"` and `whisper`, printing the result.', 'Output', 'CHAI!\nchai...', 'Passing a different function changes the behavior of `announce` without editing `announce` itself.', 'Pass `shout` here too to see both calls reuse the exact same callback.'],
        ],
      },
    ],
  },
  {
    title: 'Classes & errors',
    description: 'Bundle café state and methods into classes, raise clear errors when orders fail, and guard inputs early.',
    lessons: [
      {
        title: 'Bundle state in a class',
        idea: 'Each café loyalty card tracks a guest name and stamp count. A class puts the data and the actions that update it in one blueprint.',
        labels: ['Blueprint', 'Add stamps', 'Read status'],
        board: ['record Ada 0', 'machine stamp', 'screen Ada: 2'],
        steps: [
          'Define `class LoyaltyCard` with a `constructor`. Whenever you write `new LoyaltyCard("Ada")`, JavaScript creates a fresh object and runs the constructor to set `this.guest` and `this.stamps`.',
          'Methods like `add` and `summary` sit inside the class body. Inside any method, `this` refers to the specific card instance you called the method on.',
          'Create `card`, stamp it with `card.add(2)`, and print `card.summary()`. Data and behavior travel together neatly.',
        ],
        code: `class LoyaltyCard {
  constructor(guest) {
    this.guest = guest
    this.stamps = 0
  }
  add(count) { this.stamps += count }
  summary() { return \`\${this.guest}: \${this.stamps} stamps\` }
}
const card = new LoyaltyCard("Ada")
card.add(2)
console.log(card.summary())`,
        output: 'Ada: 2 stamps',
        task: 'Create a second card for `"Kofi"`, add `5` stamps to it, and print both summaries to confirm each instance keeps its own count.',
        question: 'Inside `add(count)`, what does `this` refer to when we run `card.add(2)`?',
        choices: ['The `card` instance created by `new LoyaltyCard("Ada")`', 'The number `2` passed into `add`', 'The `LoyaltyCard` class definition itself'],
        answer: 0,
        why: 'When you invoke a method as `card.add(2)`, JavaScript binds `this` to the object before the dot—the `card` instance.',
        reading: [
          'Why group properties and methods in a class?',
          'When many café objects share the same structure—loyalty cards, orders, or timers—a `class` acts as a clean blueprint. The `constructor` guarantees every instance starts with valid initial fields, while methods keep the rules for updating those fields right beside the data. Under the hood, all instances share the same method functions on the class prototype instead of copying them onto every object.',
          'Always use `new` when creating a class instance. Calling `LoyaltyCard("Ada")` without `new` throws a `TypeError` in JavaScript.',
          'Can a constructor accept a default value for `stamps`?',
          'Yes. Writing `constructor(guest, stamps = 0)` lets `new LoyaltyCard("Ada")` start at `0` while `new LoyaltyCard("Ada", 3)` starts with `3` bonus stamps.',
        ],
        experiment: [
          'card.add(2)',
          'card.add(2)\ncard.add(3)',
          'Each method call updates the same `this.stamps` property on `card`. Calling `add` a second time builds on the earlier total.',
          'Ada: 5 stamps',
        ],
        notes: [
          ['Start the `LoyaltyCard` class blueprint.', 'Class', 'LoyaltyCard', 'Class names use PascalCase by convention so readers can spot blueprints at a glance.', 'Add a second method like `isFreeDrink()` returning `this.stamps >= 5`.'],
          ['Define the `constructor` that initializes each new card.', 'Constructor', 'guest', 'JavaScript calls `constructor` automatically when you instantiate the class with `new`.', 'Add a second parameter `stamps = 0` so new cards can start with bonus stamps.'],
          ['Store the guest name on the new instance.', 'this.guest', 'Ada', 'Attaching `guest` to `this` keeps the name on the object after the constructor finishes.', 'Store `guest.trim()` here to guard against accidental leading or trailing spaces.'],
          ['Initialize this card’s stamp count to `0`.', 'this.stamps', '0', 'Setting an explicit starting number ensures `this.stamps += count` adds to a number rather than `undefined`.', 'Start `this.stamps` at `1` to give every new member a welcome stamp.'],
          ['Close the constructor method.', 'Init done', 'ready', 'Once the constructor ends, `new` automatically returns the populated `this` instance.', 'Log `"New card"` inside the constructor to verify it runs once per `new` call.'],
          ['Define the `add` method to increase `this.stamps`.', 'Method', 'add(count)', 'Encapsulating updates in a method gives you one place to add rules like rejecting negative numbers later.', 'Ignore negative numbers by writing `if (count > 0) this.stamps += count`.'],
          ['Define `summary` to format the card’s current state as text.', 'Method', 'summary()', 'A template literal reads both `this.guest` and `this.stamps` cleanly without mutating the card.', 'Change `"stamps"` to `"/ 5 stamps"` to show progress toward a free drink.'],
          ['Close the `LoyaltyCard` class body.', 'Class end', 'defined', 'Defining the class creates the blueprint; no card exists yet until `new` is called.', 'Check `typeof LoyaltyCard`—classes are special constructor functions in JavaScript.'],
          ['Create a concrete card instance for `"Ada"`.', 'card', 'Ada (0)', 'The `new` keyword allocates a fresh object, runs `constructor("Ada")`, and stores the instance in `card`.', 'Create a second instance `const other = new LoyaltyCard("Bo")` to see separate state.'],
          ['Add `2` stamps to `card`.', 'card.stamps', '2', 'Calling `card.add(2)` sets `this` to `card` and updates its `stamps` field from `0` to `2`.', 'Change `2` to `4` and watch the summary update accordingly.'],
          ['Print the formatted summary for `card`.', 'Output', 'Ada: 2 stamps', '`card.summary()` reads the updated `stamps` property and returns the string for `console.log`.', 'Print `card.guest` directly to verify properties are readable on the instance too.'],
        ],
      },
      {
        title: 'Throw and catch bad orders',
        idea: 'A customer asks for zero cups of espresso. Raise an Error when an order makes no sense, and catch it so the till stays open.',
        labels: ['Check cups', 'Throw Error', 'Catch safely'],
        board: ['test cups<1', 'warn', 'screen Caught!'],
        steps: [
          'Inside `charge(cups)`, check if `cups < 1`. When it fails, `throw new Error(...)` stops the function immediately and hands an Error object upward.',
          'Wrap the risky call inside a `try` block. Because `charge(0)` throws before returning, `console.log("Total:", ...)` never runs.',
          'Execution jumps straight into `catch (err)`. Reading `err.message` prints a clear explanation while keeping the rest of the program alive.',
        ],
        code: `function charge(cups) {
  if (cups < 1) throw new Error("Need at least 1 cup")
  return cups * 3
}
try {
  console.log("Total:", charge(0))
} catch (err) {
  console.log("Problem:", err.message)
}`,
        output: 'Problem: Need at least 1 cup',
        task: 'Call `charge(-2)` to see the same error path trigger, then try `charge(4)` to watch the `catch` block get skipped.',
        question: 'When `charge(0)` throws an error inside the `try` block, what happens to `console.log("Total:", ...)`?',
        choices: ['It is skipped because `charge(0)` threw before returning a value', 'It prints `Total: undefined` and then runs `catch`', 'It prints `Total: 0` and ignores the error'],
        answer: 0,
        why: 'Arguments are evaluated before `console.log` runs. As soon as `charge(0)` throws, JavaScript aborts the rest of the `try` block and jumps directly to `catch`.',
        reading: [
          'Why throw an `Error` instead of returning `-1`?',
          'Magic numbers like `-1` are easy for a caller to overlook—you might accidentally print `Total: -1` or add it to a daily revenue sum. Throwing `new Error(...)` forces the failure to be handled explicitly and attaches a human-readable `.message` plus a stack trace showing where things went wrong. Wrapping the boundary in `try` / `catch` lets your app recover gracefully instead of crashing.',
          'Always throw an actual `Error` object (`throw new Error("...")`) rather than a raw string (`throw "bad"`). Catch blocks and debugging tools expect `.message` and `.stack` properties.',
          'What happens if nobody catches a thrown error?',
          'The error bubbles all the way up and stops the script with an uncaught exception. Use `try` / `catch` where you have enough context to show a message, retry, or choose a fallback.',
        ],
        experiment: [
          'charge(0)',
          'charge(2)',
          'With two cups, the guard passes and `charge` returns `6`. No error is thrown, so JavaScript skips the `catch` block completely.',
          'Total: 6',
        ],
        notes: [
          ['Define `charge` to calculate the price for a number of cups.', 'Function', 'charge', 'Putting the pricing rule and its safety check together prevents bad totals from ever leaving this function.', 'Add a `unitPrice = 3` parameter if drinks can have different prices.'],
          ['Reject orders with fewer than one cup by throwing an `Error`.', 'Guard', 'throws on 0', 'Throwing immediately stops execution on the invalid path so `cups * 3` never runs for zero or negative counts.', 'Change `cups < 1` to `cups < 1 || cups > 20` to reject overly large orders too.'],
          ['Return the total price for a valid cup count.', 'Return', 'cups * 3', 'Any call that reaches this line is guaranteed to have at least `1` cup.', 'Change `3` to `4` and test with `charge(2)` to see the updated bill.'],
          ['Close the `charge` function.', 'End', 'defined', 'The check inside `charge` only runs when the function is invoked below.', 'Call `charge(1)` outside `try` to confirm valid calls need no error handling to succeed.'],
          ['Open a `try` block to guard the risky call.', 'Try', 'watching', 'JavaScript monitors every statement inside `try` and routes any thrown error to the matching `catch`.', 'Add `console.log("Checking...")` right after this line to see it print before the throw.'],
          ['Attempt to compute and print the total for `0` cups.', 'Call', 'throws Error', 'Because `charge(0)` throws while evaluating arguments, `console.log` never executes.', 'Replace `0` with `3` to take the happy path instead.'],
          ['Catch the thrown `Error` object in `err`.', 'Catch', 'err received', 'The parameter `err` holds the exact `Error` instance created by `throw new Error(...)`.', 'Print `err.name` alongside `err.message` to see `"Error"` as the error type.'],
          ['Log the readable error message safely.', 'Output', 'Problem: Need at least 1 cup', 'Reading `err.message` gives a clean explanation you can show to a cashier or customer.', 'Replace `err.message` with `"Please order at least one drink"` for a friendlier message.'],
          ['Close the `catch` block.', 'Output', 'Problem: Need at least 1 cup', 'After handling the error, the program finishes normally instead of crashing.', 'Add `console.log("Till ready")` after this brace to prove execution continues smoothly.'],
        ],
      },
      {
        title: 'Guard inputs with small helpers',
        idea: 'Before charging a table, verify the drink name and cup count. Small validation helpers keep bad data out of your pricing logic.',
        labels: ['Validate', 'Guard early', 'Safe bill'],
        board: ['test valid?', 'check', 'screen 2 x Tea = 6'],
        steps: [
          'Extract a tiny helper `cleanDrink(name)` to normalize raw text with `trim()`. Centralizing cleanup means every caller applies the exact same rule.',
          'At the top of `priceOrder`, use early guard clauses: if the cleaned drink is empty or `cups < 1`, return a clear message right away.',
          'Only valid orders reach the pricing line at the bottom. Calling `priceOrder` with `"  Tea "` succeeds, while `"   "` stops at the first guard.',
        ],
        code: `function cleanDrink(name) {
  return name.trim()
}
function priceOrder(name, cups) {
  const drink = cleanDrink(name)
  if (!drink) return "Invalid: missing drink"
  if (cups < 1) return "Invalid: need 1+ cups"
  return \`\${cups} x \${drink} = \${cups * 3}\`
}
console.log(priceOrder("  Tea ", 2))
console.log(priceOrder("   ", 2))`,
        output: '2 x Tea = 6\nInvalid: missing drink',
        task: 'Add a third guard rejecting orders with more than `10` cups, and test `priceOrder("Latte", 12)`.',
        question: 'Why do we call `cleanDrink(name)` before checking `if (!drink)`?',
        choices: ['So a string of only spaces becomes `""` and is caught as empty', 'Because `if` statements cannot check strings with spaces', 'Because `trim()` converts strings into numbers'],
        answer: 0,
        why: 'A string like `"   "` is truthy in JavaScript because its length is 3. Trimming first turns it into `""`, which is falsy and triggers the missing-drink guard.',
        reading: [
          'Why use guard clauses instead of nested `if` / `else` blocks?',
          'Deeply nested `if` statements hide the main calculation inside layers of indentation. Guard clauses flip that around: check each invalid condition at the top of the function and exit early with a clear result or error. By the time your eye reaches the bottom line, you know every precondition has been verified, so the happy path stays flat and easy to read.',
          'Whitespace-only strings like `"   "` are a classic validation trap because Boolean(`"   "`) is `true`. Always normalize text with `.trim()` before checking whether it is empty.',
          'When should a validation helper return a message versus throw an `Error`?',
          'Return a structured value or message when invalid user input is expected as part of normal flow—like a form field. Throw an `Error` when a programmer bug or broken invariant should halt the operation immediately.',
        ],
        experiment: [
          'priceOrder("   ", 2)',
          'priceOrder("Bun", 0)',
          'The drink name now passes the first guard, so execution reaches the second check. Zero cups triggers that guard and exits before any math runs.',
          '2 x Tea = 6\nInvalid: need 1+ cups',
        ],
        notes: [
          ['Define a small helper `cleanDrink` to normalize input text.', 'Helper', 'cleanDrink', 'Isolating input normalization into its own helper keeps validation rules consistent wherever drink names enter the app.', 'Also lowercase or capitalize the first letter inside `cleanDrink` to standardize menu labels.'],
          ['Trim whitespace from both ends of `name`.', 'Return', 'trimmed text', 'Strings are immutable, so `trim()` returns a cleaned copy without modifying the caller’s string.', 'Remove `.trim()` and watch `"   "` sneak past the empty-drink guard!'],
          ['Close `cleanDrink`.', 'End', 'defined', 'Small single-purpose helpers are easy to test on their own.', 'Test `cleanDrink("  Oat Tea  ")` directly with `console.log`.'],
          ['Define `priceOrder` to validate inputs and build a receipt line.', 'Function', 'priceOrder', 'Keeping validation right at the entry of `priceOrder` protects the pricing formula underneath.', 'Add a third parameter `unitPrice = 3` for flexible pricing.'],
          ['Normalize the incoming drink name using `cleanDrink`.', 'drink', '"Tea" / ""', 'Cleaning the value once at the start ensures both the guard check and the final receipt use the tidy version.', 'Log `drink.length` here to see `"   "` shrink to `0`.'],
          ['Guard against an empty drink name and exit early.', 'Guard 1', 'checks !drink', 'An empty string `""` is falsy, so `!drink` is `true` and returns immediately before touching `cups`.', 'Pass `""` as the drink name to confirm it hits this same guard.'],
          ['Guard against zero or negative cup counts.', 'Guard 2', 'checks cups < 1', 'Checking boundaries explicitly prevents nonsense receipts like `0 x Tea = 0` or negative bills.', 'Change `cups < 1` to `!Number.isInteger(cups) || cups < 1` to block decimals like `1.5`.'],
          ['Format and return the valid order summary.', 'Return', '2 x Tea = 6', 'Because both guards already ran, this line can safely assume `drink` is non-empty and `cups` is at least `1`.', 'Change `cups * 3` to `cups * 4` to update the unit price.'],
          ['Close `priceOrder`.', 'End', 'defined', 'Notice how flat the function stays—no nested `else` blocks needed.', 'Try rewriting this with nested `if/else` to compare readability.'],
          ['Run a valid order with extra spaces around `"Tea"`.', 'Line 1', '2 x Tea = 6', '`cleanDrink` strips the spaces so both guards pass and the formatted bill prints cleanly.', 'Try `"  Chai  "` and `3` cups to check another valid case.'],
          ['Run an order whose drink name is only spaces.', 'Output', '2 x Tea = 6\nInvalid: missing drink', 'Trimming turns `"   "` into `""`, triggering the first guard and returning the clear warning.', 'Change `"   "` to `"Bun"` and `2` to `-1` to hit the second guard instead.'],
        ],
      },
    ],
  },
  {
    title: 'Async & Promises',
    description: 'Handle café work that finishes later using Promises, async and await, and parallel batches with Promise.all.',
    lessons: [
      {
        title: 'Wait for a Promise with then',
        idea: 'An espresso shot takes a moment to pull. A Promise represents that future cup, and .then schedules what runs once it is ready.',
        labels: ['Start order', 'Promise', 'Cup ready'],
        board: ['cup', 'pipe Promise', 'screen Ready: Espresso'],
        steps: [
          'Create a fulfilled Promise with `Promise.resolve("Espresso")`. A Promise is a wrapper around a value that arrives asynchronously.',
          'JavaScript continues running synchronous lines right away, so `console.log("Ticket printed")` executes first.',
          'Register a callback with `order.then(...)`. Even for an already-resolved Promise, JavaScript runs `.then` after the current script finishes, printing `Ready: Espresso` second.',
        ],
        code: `const order = Promise.resolve("Espresso")
console.log("Ticket printed")
order.then((drink) => {
  console.log("Ready:", drink)
})`,
        output: 'Ticket printed\nReady: Espresso',
        task: 'Add a second `console.log("Waiting...")` after `order.then(...)`. Notice it still prints before `Ready: Espresso`!',
        question: 'Why does `Ticket printed` appear before `Ready: Espresso`, even though `Promise.resolve("Espresso")` is already settled?',
        choices: ['`.then` callbacks always run asynchronously after synchronous code finishes', '`console.log` sorts shorter strings first', '`Promise.resolve` waits one full second before settling'],
        answer: 0,
        why: 'By design, JavaScript always queues `.then` callbacks in the microtask queue so Promise timing stays consistent whether the value is ready immediately or arrives later.',
        reading: [
          'What is a Promise really holding?',
          'Think of a Promise as a café buzzer. You receive the buzzer immediately while the drink is still being made. A Promise starts `pending`, and eventually settles in one of two ways: `fulfilled` with a value, or `rejected` with an error. Calling `.then(fn)` tells JavaScript what to do once the buzzer rings with a fulfilled value, without freezing the rest of your program while waiting.',
          'Never expect code right after `order.then(...)` to see variables assigned inside the `.then` callback. That callback runs later in a microtask, after the surrounding lines have already finished.',
          'What happens if you attach `.then` to a Promise that already fulfilled earlier?',
          'It still works! A settled Promise remembers its value, so attaching `.then` later still invokes your callback with `"Espresso"` on the next microtask turn.',
        ],
        experiment: [
          'Promise.resolve("Espresso")',
          'Promise.resolve("Oat Latte")',
          'The Promise carries whatever value you resolve it with. `Ticket printed` still runs first because `.then` always waits for synchronous lines to finish.',
          'Ticket printed\nReady: Oat Latte',
        ],
        notes: [
          ['Create a Promise that resolves to `"Espresso"`.', 'order', 'Promise<"Espresso">', '`Promise.resolve` is a handy way to wrap a known value in a Promise when learning or testing async flows.', 'Resolve a number like `42` instead to see Promises work with any JavaScript value.'],
          ['Print `"Ticket printed"` immediately during synchronous execution.', 'Line 1', 'Ticket printed', 'JavaScript does not pause at line 1; it runs synchronous statements straight through before draining Promise callbacks.', 'Move this line below `order.then(...)`—it still prints before `Ready: Espresso`!'],
          ['Schedule a callback to run once `order` fulfills.', 'Callback', 'queued', 'Passing an arrow function to `.then` hands JavaScript work to run as soon as the Promise value is delivered.', 'Chain `.toUpperCase()` on `drink` inside the callback to format the announcement.'],
          ['Log the resolved drink when the microtask runs.', 'Line 2', 'Ready: Espresso', 'The parameter `drink` receives the unwrapped string `"Espresso"`, not the Promise wrapper itself.', 'Print `"Pick up:", drink` to customize the pickup call.'],
          ['Close the `.then` call and finish the script.', 'Output', 'Ticket printed\nReady: Espresso', 'Once the synchronous lines end, JavaScript drains the microtask queue and runs the `.then` callback.', 'Attach a second `order.then((d) => console.log("Done:", d))` below to see the same Promise deliver its value twice.'],
        ],
      },
      {
        title: 'Read async steps with await',
        idea: 'Chaining callbacks gets noisy fast. Mark a function async and use await to pause for each Promise as if it were a normal line.',
        labels: ['Async call', 'Await cup', 'Serve guest'],
        board: ['machine brew', 'pipe await', 'screen Served: Chai'],
        steps: [
          'Write `brew(drink)` returning `Promise.resolve(...)`. Any helper that returns a Promise can be awaited.',
          'Mark `run` with the `async` keyword so it can use `await`. Inside `run`, `await brew("Chai")` pauses only this function until the Promise resolves and hands back `"Hot Chai"`.',
          'Invoke `run()` to kick off the async workflow and print `Served: Hot Chai`.',
        ],
        code: `function brew(drink) {
  return Promise.resolve(\`Hot \${drink}\`)
}
async function run() {
  const cup = await brew("Chai")
  console.log("Served:", cup)
}
run()`,
        output: 'Served: Hot Chai',
        task: 'Change `brew` to add `" (oat)"` at the end of the drink string, and call `run()` to check the updated output.',
        question: 'Where are you allowed to use the `await` keyword in a standard script function?',
        choices: ['Inside a function declared with `async`', 'Inside any regular `function` without extra keywords', 'Only inside a `for` loop'],
        answer: 0,
        why: '`await` requires an `async` function (or top-level ES module). Marking `async function run()` tells JavaScript the function may suspend and always returns a Promise.',
        reading: [
          'How does `async` / `await` relate to Promises?',
          '`async` and `await` are clean syntax built directly on top of Promises—not a separate system. An `async` function always returns a Promise, and `await expr` pauses that function until the Promise settles, then unwraps its resolved value. Because the function reads from top to bottom, you can use ordinary `const` bindings, `if` statements, and `try` / `catch` blocks around asynchronous work.',
          'If you forget `await` and write `const cup = brew("Chai")`, `cup` holds the Promise object itself rather than the string `"Hot Chai"`. Always await a Promise when you need its resolved value.',
          'Does `await` freeze the entire browser or program while waiting?',
          'No. `await` pauses only the current `async` function and hands control back to the event loop so other work—like clicks, animations, or other Promises—can keep running.',
        ],
        experiment: [
          'brew("Chai")',
          'brew("Matcha")',
          '`brew` returns a Promise resolved with the new drink name. `await` unwraps that Promise and stores `"Hot Matcha"` directly in `cup`.',
          'Served: Hot Matcha',
        ],
        notes: [
          ['Define `brew`, an async-style helper that returns a Promise.', 'Helper', 'brew(drink)', 'Returning a Promise models work like fetching menu data or waiting for a timer.', 'Add `async` before `function brew(drink)` and return the string directly—`async` wraps it in a Promise automatically.'],
          ['Resolve the Promise with the prepared drink string.', 'Promise', 'Hot Chai', 'Template literals build the string before `Promise.resolve` wraps it into a fulfilled Promise.', 'Change `"Hot"` to `"Iced"` to switch the café to summer mode.'],
          ['Close the `brew` helper.', 'End', 'defined', 'Nothing runs yet until `run()` invokes `brew`.', 'Try returning a rejected Promise later and catching it with `try` / `catch` inside `run`.'],
          ['Declare `async function run()` so we can use `await` inside.', 'Async fn', 'run()', 'Wrapping async steps in an `async` function works identically in Node scripts and browser workers.', 'Remember that `run()` itself returns a Promise when called.'],
          ['Pause `run` until `brew("Chai")` settles and unwrap its value.', 'cup', 'Hot Chai', '`await` extracts the fulfilled string from the Promise so `cup` is plain text, ready to print or inspect.', 'Remove `await` temporarily to see `cup` turn into a Promise object instead of `"Hot Chai"`.'],
          ['Print the served cup once the `await` completes.', 'Served', 'Served: Hot Chai', 'Because `await` paused this function, this line is guaranteed to run only after `cup` is ready.', 'Print `cup.toUpperCase()` to transform the awaited string just like any synchronous value.'],
          ['Close `run`.', 'Async end', 'defined', 'Defining an `async` function does not execute it; you must call it to start the work.', 'Add a `return cup` statement before this brace if another caller wants the result.'],
          ['Start the `run` async workflow.', 'Output', 'Served: Hot Chai', 'Calling `run()` begins executing up to the first `await`, then resumes automatically when the Promise resolves.', 'Call `run()` a second time right below to serve two cups in a row.'],
        ],
      },
      {
        title: 'Run café tasks with Promise.all',
        idea: 'One barista steams milk while another toasts a bun. Promise.all runs several Promises together and hands back all results in order.',
        labels: ['Start both', 'Wait together', 'Serve tray'],
        board: ['parallel brew + toast', 'machine all', 'screen Tray: Tea + Bun'],
        steps: [
          'Write a helper `prepare(item)` that returns a Promise for each kitchen item.',
          'Pass an array of Promises into `Promise.all([...])`. All tasks start right away instead of waiting one by one, and `await` resumes once every single one has settled.',
          'The returned `tray` array preserves the exact order of the input array, so `tray.join(" + ")` prints `Tea + Bun`.',
        ],
        code: `function prepare(item) {
  return Promise.resolve(item)
}
async function run() {
  const tray = await Promise.all([
    prepare("Tea"),
    prepare("Bun"),
  ])
  console.log("Tray:", tray.join(" + "))
}
run()`,
        output: 'Tray: Tea + Bun',
        task: 'Swap the order of `prepare("Tea")` and `prepare("Bun")` in the array. Notice the output order follows the array positions.',
        question: 'What order are results placed in the array returned by `Promise.all([a, b, c])`?',
        choices: ['The exact order `[a, b, c]` you passed in, regardless of finish order', 'Whichever Promise finishes first goes at index 0', 'Alphabetical order by string value'],
        answer: 0,
        why: '`Promise.all` always maps each result back to its original input index, so you can safely destructure `const [tea, bun] = await Promise.all(...)`.',
        reading: [
          'Why use `Promise.all` instead of awaiting one line after another?',
          'If two tasks do not depend on each other—like fetching a menu and loading today’s specials—awaiting them sequentially makes the second wait unnecessarily for the first. `Promise.all` starts every task immediately and resolves with an array of all their results once the slowest one finishes. Even if the second task finishes first, its answer still lands at index `1`.',
          '`Promise.all` is all-or-nothing: if any single Promise in the array rejects, the combined Promise rejects immediately with that error. When you want partial results despite failures, use `Promise.allSettled` instead.',
          'Can you destructure the result of `Promise.all` right on the `await` line?',
          'Yes! Writing `const [tea, bun] = await Promise.all([prepare("Tea"), prepare("Bun")])` unpacks both results into named variables in one step.',
        ],
        experiment: [
          'prepare("Bun"),',
          'prepare("Bun"),\n    prepare("Cake"),',
          'Adding a third Promise to the array makes `Promise.all` wait for all three and return a three-item array in the same input order.',
          'Tray: Tea + Bun + Cake',
        ],
        notes: [
          ['Define `prepare(item)` to represent an async kitchen task.', 'Helper', 'prepare(item)', 'Returning a Promise lets `prepare` plug directly into `Promise.all` alongside any other async operation.', 'Return `Promise.resolve(item.toUpperCase())` to transform every item as it finishes.'],
          ['Resolve the Promise with the prepared item name.', 'Promise', 'item', 'Each call to `prepare` creates a fresh Promise carrying that specific item.', 'Prefix the item with `"Fresh "` to see every tray entry update.'],
          ['Close `prepare`.', 'End', 'defined', 'Separating each task into a helper keeps the `Promise.all` list easy to scan.', 'Try creating a second helper for drinks versus pastries and combining both in `Promise.all`.'],
          ['Declare `async function run()` to coordinate the parallel batch.', 'Async fn', 'run()', 'Using an `async` function lets us `await Promise.all(...)` cleanly without nested `.then` calls.', 'Wrap the body in `try` / `catch` if any task in the batch might reject.'],
          ['Start all Promises in the array and wait for the entire batch.', 'Promise.all', '2 tasks', '`Promise.all` takes an iterable of Promises and returns one combined Promise for the array of results.', 'Destructure `const [drink, snack] = await Promise.all([...])` to name each slot directly.'],
          ['Kick off the first kitchen task for `"Tea"`.', 'Slot 0', 'Tea', 'This Promise’s result is guaranteed to land at `tray[0]`, even if other tasks finish sooner.', 'Change `"Tea"` to `"Coffee"` to update slot `0`.'],
          ['Kick off the second kitchen task for `"Bun"`.', 'Slot 1', 'Bun', 'This task starts immediately alongside `"Tea"` rather than waiting for `"Tea"` to finish first.', 'Change `"Bun"` to `"Muffin"` to update slot `1`.'],
          ['Close the array and `Promise.all` call.', 'tray', '["Tea", "Bun"]', 'Once both Promises fulfill, `tray` holds the plain array `["Tea", "Bun"]`.', 'Check `tray.length` to confirm every input task produced one output slot.'],
          ['Join the completed tray items and print the order.', 'Tray', 'Tray: Tea + Bun', '`join(" + ")` turns the resolved array into a tidy string for the counter screen.', 'Change `" + "` to `", "` to print a comma-separated list instead.'],
          ['Close `run`.', 'Async end', 'defined', 'The async workflow ends once the tray has been printed.', 'Return `tray` from `run` if you want to inspect the resolved array later.'],
          ['Invoke `run()` to launch the parallel kitchen batch.', 'Output', 'Tray: Tea + Bun', 'Calling `run()` starts both Promises together and prints the combined tray once both resolve.', 'Add a third item to the array and verify `Promise.all` collects all three in order.'],
        ],
      },
    ],
  },
  {
    title: 'Modules & café patterns',
    description: 'Separate pure calculations from side effects, organize an in-memory store, and assemble a full café workflow.',
    lessons: [
      {
        title: 'Separate pure math from effects',
        idea: 'A price helper should give the same answer every time without touching outside state. Keep printing and mutations in their own step.',
        labels: ['Pure input', 'Same total', 'Log outside'],
        board: ['math 2×3+1', 'check', 'screen 7 / 7'],
        steps: [
          'Write `billTotal(cups, unitPrice, tip)` so it depends only on its parameters and never reads or mutates outside variables.',
          'Call `billTotal(2, 3, 1)` twice. A pure function always returns the exact same output for the same inputs, making it effortless to test and trust.',
          'Keep side effects like `console.log` at the outer edge of the script, after the pure calculations have produced their values.',
        ],
        code: `function billTotal(cups, unitPrice, tip) {
  return cups * unitPrice + tip
}
const first = billTotal(2, 3, 1)
const second = billTotal(2, 3, 1)
console.log("First:", first)
console.log("Second:", second)`,
        output: 'First: 7\nSecond: 7',
        task: 'Add a second pure helper `withTax(amount, rate)` that returns `amount + amount * rate`, and pass `first` into it before logging.',
        question: 'Which change would turn `billTotal` from a pure function into one with a side effect?',
        choices: ['Incrementing an outer `ordersCount` variable inside `billTotal`', 'Renaming the parameter `tip` to `gratuity`', 'Using parentheses around `(cups * unitPrice) + tip`'],
        answer: 0,
        why: 'Mutating state outside the function is a side effect. Calling `billTotal` would then change the rest of the program rather than just returning a number.',
        reading: [
          'Why do well-structured apps separate pure functions from side effects?',
          'A pure function has two traits: identical inputs always produce identical outputs, and running it changes nothing outside itself (no logging, no mutating shared arrays, no reading global clocks). When you keep business rules like pricing, discounts, and formatting pure, you can move them into their own module and test dozens of cases without setting up a database or fake screen.',
          'Even mutating an array or object passed in as an argument—like calling `items.push(...)` inside a helper—counts as a side effect because the caller’s data unexpectedly changes.',
          'Can a real program avoid side effects completely?',
          'No—printing receipts, saving files, and updating the screen are the whole reason we run programs! The goal is a clean split: a pure core that computes answers, and a thin outer shell that performs effects.',
        ],
        experiment: [
          'const second = billTotal(2, 3, 1)',
          'const second = billTotal(2, 3, 2)',
          'Passing a different tip changes only `second`. Because `billTotal` relies solely on its arguments, `first` stays `7` with zero surprises.',
          'First: 7\nSecond: 8',
        ],
        notes: [
          ['Define `billTotal` taking all three inputs explicitly as parameters.', 'Pure fn', 'billTotal', 'Passing `unitPrice` and `tip` in—rather than reading globals—makes every dependency obvious at the call site.', 'Give `tip = 0` a default value so callers can omit it for no-tip orders.'],
          ['Compute and return `cups * unitPrice + tip`.', 'Return', '7', 'This expression computes a brand-new number without modifying anything outside the function.', 'Multiply by `100` if you want to calculate bills in whole cents instead of dollars.'],
          ['Close `billTotal`.', 'End', 'defined', 'A pure helper like this is ideal to export from a pricing module and share across files.', 'Write a quick check like `console.log(billTotal(0, 3, 0) === 0)` to test an edge case.'],
          ['Compute the first bill total for two 3-dollar drinks plus a 1-dollar tip.', 'first', '7', 'Calling the pure helper stores the returned number without printing anything yet.', 'Change `cups` from `2` to `4` to compute a larger table’s bill.'],
          ['Call `billTotal` a second time with the exact same arguments.', 'second', '7', 'Repeatability is the hallmark of a pure function: calling it again always yields `7`.', 'Pass a different `tip` here to confirm the two calls never interfere with each other.'],
          ['Print the first result at the outer edge of the script.', 'Line 1', 'First: 7', 'Keeping `console.log` outside `billTotal` lets the helper be reused whether the caller prints to a terminal or renders HTML.', 'Log `first === second` to assert that both calls produced identical results.'],
          ['Print the second result to confirm both match.', 'Output', 'First: 7\nSecond: 7', 'Separating computation from output makes both halves simpler to read and maintain.', 'Combine both into one summary line: `console.log("Match:", first === second)`.'],
        ],
      },
      {
        title: 'Design an in-memory order store',
        idea: 'Wrap a Map inside a small store object with save and find methods. Callers ask for orders by ticket ID without touching the Map directly.',
        labels: ['Save order', 'Lookup ID', 'Found or null'],
        board: ['folder Map', 'pointer #101', 'screen Chai / Missing'],
        steps: [
          'Build `createOrderStore()` holding a private `new Map()`. Because `orders` lives inside the function, outside code cannot clear or corrupt it by accident.',
          'Return a plain object exposing just two focused methods: `save(id, item)` and `find(id)`. Inside `find`, `?? "Missing"` supplies a clear fallback when an ID is absent.',
          'Create `store`, save ticket `"101"`, and look up both `"101"` and `"999"`. The caller speaks the café’s language (`save` / `find`) instead of low-level Map details.',
        ],
        code: `function createOrderStore() {
  const orders = new Map()
  return {
    save(id, item) { orders.set(id, item) },
    find(id) { return orders.get(id) ?? "Missing" },
  }
}
const store = createOrderStore()
store.save("101", "Chai")
console.log(store.find("101"))
console.log(store.find("999"))`,
        output: 'Chai\nMissing',
        task: 'Add a `count()` method returning `orders.size` to the store object, then print `store.count()` after saving two tickets.',
        question: 'Why is `orders` declared inside `createOrderStore()` instead of directly on the returned object?',
        choices: ['So callers must use `save` and `find` instead of mutating the Map directly', 'Because JavaScript objects cannot hold a `Map` property', 'Because `Map` only works inside functions'],
        answer: 0,
        why: 'Closing over `orders` hides the storage detail behind a small API. Later you could swap the `Map` for local storage or a database without rewriting callers.',
        reading: [
          'Why wrap a `Map` in a tiny store module?',
          'In larger JavaScript apps, spreading `map.get` and `map.set` across ten files couples every file to one storage structure. Wrapping `orders` behind `save` and `find` creates a clean module boundary. Every rule—like defaulting missing lookups to `"Missing"` or normalizing IDs—lives in one place, and tests can spin up a fresh `createOrderStore()` for every run with zero leftover state.',
          'Using `??` (nullish coalescing) is safer than `||` for fallbacks: `??` only falls back on `null` or `undefined`, whereas `||` would accidentally replace valid falsy values like `0` or `""`.',
          'What happens if you call `store.save("101", "Matcha")` after saving `"Chai"`?',
          '`Map.set` overwrites the existing value for key `"101"`. Calling `store.find("101")` will now return `"Matcha"`.',
        ],
        experiment: [
          'store.save("101", "Chai")',
          'store.save("101", "Chai")\nstore.save("999", "Scone")',
          'Saving an entry under key `"999"` puts it into the private `Map`. The second `find` call now returns `"Scone"` instead of falling back to `"Missing"`.',
          'Chai\nScone',
        ],
        notes: [
          ['Define the store factory `createOrderStore`.', 'Factory', 'createOrderStore', 'A factory lets each part of an app or test suite create its own clean in-memory store.', 'Add a `remove(id)` method calling `orders.delete(id)` to support cancelling orders.'],
          ['Create a private `Map` to hold ticket IDs and items.', 'orders', 'Map(0)', 'A `Map` preserves insertion order and looks up keys reliably without colliding with built-in object properties.', 'Check that `store.orders` is `undefined` outside—the `Map` stays safely hidden.'],
          ['Return the public store interface object.', 'API', 'save / find', 'Returning only the intended methods forms the same encapsulation pattern used by ES modules.', 'Add `has(id)` returning `orders.has(id)` if callers need a boolean check.'],
          ['Define `save(id, item)` to store an order under its ticket ID.', 'Method', 'save(id, item)', 'Method shorthand keeps object APIs compact while delegating to `orders.set`.', 'Return `id` from `save` if callers want to chain or log the saved ticket key.'],
          ['Define `find(id)` to retrieve an order or return `"Missing"`.', 'Method', 'find(id)', 'Nullish coalescing `??` replaces `undefined` from a missed lookup with a predictable string.', 'Change `"Missing"` to `null` if callers prefer checking `if (!item)`.'],
          ['Close the returned store object.', 'Object end', 'ready', 'Both methods close over the exact same `orders` Map instance.', 'Expose a `list()` method returning `[...orders.values()]` to inspect all saved items.'],
          ['Close `createOrderStore`.', 'Factory end', 'defined', 'No Map exists yet until someone calls `createOrderStore()`.', 'Create two stores to confirm saving into one never affects the other.'],
          ['Create a fresh order store instance.', 'store', 'Map(0)', 'Calling the factory sets up an empty private `Map` ready for today’s shift.', 'Log `typeof store.find` to verify it is a function on the returned object.'],
          ['Save `"Chai"` under ticket `"101"`.', 'Saved', '101 => Chai', 'The caller never needs to know whether `store` uses a `Map`, an object, or an array underneath.', 'Save a second order under `"102"` and look it up too.'],
          ['Look up ticket `"101"` and print the result.', 'Line 1', 'Chai', '`orders.get("101")` returns `"Chai"`, which is not nullish, so `??` keeps it.', 'Overwrite `"101"` with `"Latte"` above this line to see `find` reflect the latest save.'],
          ['Look up an unknown ticket `"999"` and print the fallback.', 'Output', 'Chai\nMissing', '`orders.get("999")` returns `undefined`, so `?? "Missing"` steps in cleanly.', 'Change `"999"` to `"101"` to see the stored item print twice.'],
        ],
      },
      {
        title: 'Build a café receipt workflow',
        idea: 'Bring helpers, validation, and a store together. Save priced receipts by ticket number, then look up and print one clean summary.',
        labels: ['Price order', 'Store ticket', 'Print receipt'],
        board: ['math 2×4', 'folder #01', 'screen #01 Latte x2 = $8'],
        steps: [
          'Keep the café’s prices in a `menu` lookup object and saved receipts in a `Map`. Separating menu data from order logic makes price changes a one-line edit.',
          'Inside `placeOrder`, look up the unit price and guard against unknown items or invalid cup counts before formatting the receipt string.',
          'Save each formatted receipt into `receipts` by ticket ID, place two orders, and print receipt `"01"` from the store.',
        ],
        code: `const menu = { Latte: 4, Tea: 3, Bun: 2 }
const receipts = new Map()
function placeOrder(id, item, cups) {
  const unit = menu[item]
  if (!unit || cups < 1) throw new Error("Bad order")
  const text = \`#\${id} \${item} x\${cups} = $\${unit * cups}\`
  receipts.set(id, text)
  return text
}
placeOrder("01", "Latte", 2)
placeOrder("02", "Bun", 3)
console.log(receipts.get("01"))`,
        output: '#01 Latte x2 = $8',
        task: 'Add `Cake: 5` to `menu`, place order `"03"` for `2` cakes, and print `receipts.get("03")`.',
        question: 'What happens in `placeOrder("03", "Juice", 1)` when `"Juice"` is not in `menu`?',
        choices: ['`unit` is `undefined`, so `!unit` is `true` and `placeOrder` throws `Error("Bad order")`', '`placeOrder` charges `$0` and saves the receipt anyway', 'JavaScript adds `Juice: 1` to `menu` automatically'],
        answer: 0,
        why: 'Reading a missing property from `menu` returns `undefined`. The guard `if (!unit || cups < 1)` catches it immediately and throws before saving a broken receipt.',
        reading: [
          'How do small pieces turn into a maintainable JavaScript app?',
          'Notice that every idea from this course is working together in twelve lines: a `menu` object for data, a `Map` for stored records, a function with an early `throw new Error(...)` guard, and a template literal for formatting. When you split a larger program into files, `menu` might live in `menu.js`, `receipts` in `store.js`, and `placeOrder` in `orders.js`—the exact same boundaries, just across modules.',
          'Be careful with `if (!unit)` if your menu ever adds a free item priced at `0`, since `!0` is `true`. In that case check `unit === undefined` instead so free items are allowed.',
          'Why does `placeOrder` both save `text` into `receipts` and `return text`?',
          'Returning the created receipt lets a caller display it right away without needing a second lookup, while saving it keeps the record available later by ticket ID.',
        ],
        experiment: [
          'receipts.get("01")',
          'receipts.get("02")',
          'Both receipts were stored in the `Map` under their ticket IDs. Looking up `"02"` retrieves the second receipt without recalculating anything.',
          '#02 Bun x3 = $6',
        ],
        notes: [
          ['Define the café `menu` mapping item names to unit prices.', 'menu', '3 items', 'Keeping prices in one data table means changing `Latte` to `5` updates every future receipt automatically.', 'Add `Mocha: 5` to `menu` and place an order for it.'],
          ['Create a `Map` to store completed receipts by ticket ID.', 'receipts', 'Map(0)', 'Keying receipts by string ID `"01"` preserves leading zeros that a number would drop.', 'Log `receipts.size` at the end to verify both tickets were stored.'],
          ['Declare `placeOrder` to validate, price, format, and save an order.', 'Function', 'placeOrder', 'Bundling the workflow steps into one function guarantees no receipt can be saved without passing validation.', 'Accept a `store` parameter if you want `placeOrder` to work with different receipt stores.'],
          ['Look up the unit price for `item` in `menu`.', 'unit', '4 / 2', 'Bracket notation `menu[item]` looks up the property whose name matches the runtime string in `item`.', 'Check what `menu["Juice"]` returns (`undefined`) before the guard runs.'],
          ['Reject unknown menu items or cup counts below `1`.', 'Guard', 'validates order', 'Stopping bad inputs early keeps `NaN` totals and broken receipts out of the `receipts` Map.', 'Use `unit === undefined` instead of `!unit` if you ever add a `$0` free water item.'],
          ['Build the formatted receipt string with a template literal.', 'text', '#01 Latte x2 = $8', 'Computing `unit * cups` inside `${...}` formats the total directly into the human-readable ticket.', 'Change `"$"` to `"€"` to switch the receipt currency.'],
          ['Save the receipt in `receipts` under its ticket `id`.', 'Stored', '01 => receipt', 'Storing the finished text makes later lookups instant by ticket number.', 'Try saving an object `{ item, cups, total: unit * cups }` if you later need to sum daily revenue.'],
          ['Return the formatted receipt to the caller.', 'Return', 'text', 'Returning the value makes `placeOrder` useful both for its saved record and for immediate printing.', 'Print `console.log(placeOrder("01", "Latte", 2))` directly to use the return value.'],
          ['Close `placeOrder`.', 'End', 'defined', 'The entire café order workflow is now ready to accept tickets.', 'Wrap a bad call like `placeOrder("03", "Soup", 1)` in `try` / `catch` to test the error guard.'],
          ['Place ticket `"01"` for two lattes.', 'Order 01', '#01 Latte x2 = $8', 'Validation passes (`Latte` costs `4`, `cups` is `2`), and the receipt is stored under `"01"`.', 'Change `2` to `3` to see the total jump to `$12`.'],
          ['Place ticket `"02"` for three buns.', 'Order 02', '#02 Bun x3 = $6', 'The second ticket is stored under its own key without disturbing `"01"`.', 'Change `"Bun"` to `"Tea"` to update ticket `"02"` to `$9`.'],
          ['Look up ticket `"01"` from `receipts` and print it.', 'Output', '#01 Latte x2 = $8', 'Reading from `receipts` confirms the workflow validated, priced, formatted, and saved the order end to end.', 'Print `receipts.get("02")` on a new line to display both saved tickets.'],
        ],
      },
    ],
  },
]
