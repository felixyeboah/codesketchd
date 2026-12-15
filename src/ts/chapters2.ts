import type {ExtraChapter} from '../more/types.ts'

export const tsChapters2: ExtraChapter[] = [
  {
    title: 'Unions & narrowing',
    description: 'Let one café ticket hold several shapes, lock choices to exact words and narrow types before you act.',
    lessons: [
      {
        title: 'Combine types with unions',
        idea: 'A café order tag might arrive as a table number or a guest name. A union type lets one value accept both without turning off safety.',
        labels: ['string | number', 'Format tag', 'Both print'],
        board: ['box 4 | Ama', 'machine label', 'screen Table 4'],
        steps: [
          'The vertical bar `|` builds a union type. `OrderTag` means a value can be a `string` or a `number`, and nothing else.',
          'Inside `formatTag`, `typeof tag === "number"` checks which member arrived so each branch formats the right café label.',
          'Both `4` and `"Ama"` fit `OrderTag`. Passing a boolean or an object would be rejected before the program ever runs.',
        ],
        code: `type OrderTag = string | number
function formatTag(tag: OrderTag): string {
  return typeof tag === "number" ? \`Table \${tag}\` : \`Guest \${tag}\`
}
const dineIn: OrderTag = 4
const pickup: OrderTag = "Ama"
console.log(formatTag(dineIn))
console.log(formatTag(pickup))`,
        output: 'Table 4\nGuest Ama',
        task: 'Add a third tag `const patio: OrderTag = 12` and log `formatTag(patio)`. Then try assigning `true` to an `OrderTag` to see why the union guards the boundary.',
        question: 'Which value is valid for `type OrderTag = string | number`?',
        choices: ['`true`', '`"Counter"`', '`[4]`'],
        answer: 1,
        why: '`"Counter"` is a `string`, which is one of the two allowed members of `OrderTag`. Booleans and arrays are outside the union.',
        reading: [
          'Why use a union instead of `any`?',
          'An `any` value turns off type checking across every line that touches it. A union like `string | number` keeps the list of possibilities small and explicit. TypeScript only lets you use operations that work on every member until you narrow the value down. That way a guest name never gets multiplied by two, and a table number never has `.toUpperCase()` called on it.',
          'You cannot call `tag.toUpperCase()` directly on `string | number` because numbers do not have that method. Check the type first before calling type-specific methods.',
          'Can a union combine more than two types?',
          'Yes. Write `string | number | null` to allow a missing tag too. Every extra member adds another case your code must handle safely.',
        ],
        experiment: [
          'const dineIn: OrderTag = 4',
          'const dineIn: OrderTag = "Patio"',
          'Because `OrderTag` accepts either a number or a string, switching `dineIn` to `"Patio"` stays type-safe and takes the guest branch instead.',
          'Guest Patio\nGuest Ama',
        ],
        notes: [
          ['Name a union type that allows either text or a number.', 'OrderTag', 'string | number', 'A type alias lets you reuse the same union across parameters and variables without repeating `string | number`.', 'Add `| null` to `OrderTag` and see how `formatTag` would need another check.'],
          ['Accept any `OrderTag` and promise a `string` back.', 'formatTag', 'tag: OrderTag', 'Annotating the parameter tells callers both table numbers and guest names are welcome here.', 'Change the parameter to `string` only and `formatTag(dineIn)` stops type-checking.'],
          ['Branch on `typeof tag === "number"` to pick the right prefix.', 'Branch', 'Table / Guest', 'In the true branch TypeScript knows `tag` is a number; in the false branch only `string` remains.', 'Swap `"Table"` for `"Booth"` to rename dine-in labels without touching the type.'],
          ['Close the helper function.', 'formatTag', 'ready', 'Keeping formatting in one function ensures every ticket uses the same rule.', 'Try returning `tag` directly and notice TypeScript complains because `tag` could be a number.'],
          ['Store a numeric table tag.', 'dineIn', '4', 'The annotation `: OrderTag` lets this variable represent the broader union rather than only `number`.', 'Change `4` to `11` to print `Table 11`.'],
          ['Store a guest name tag.', 'pickup', 'Ama', 'The same `OrderTag` type accepts a string value with zero extra boilerplate.', 'Change `"Ama"` to `"Kojo"` to print a different pickup name.'],
          ['Format and print the dine-in tag.', 'Line 1', 'Table 4', 'Passing `4` satisfies `typeof tag === "number"` and returns `"Table 4"`.', 'Call `formatTag(0)`—zero is still a valid number, so it prints `Table 0`.'],
          ['Format and print the pickup tag.', 'Output', 'Table 4\nGuest Ama', 'Passing `"Ama"` misses the number check and takes the string branch.', 'Pass `formatTag("VIP")` to see another guest label on the second line.'],
        ],
      },
      {
        title: 'Exact choices with literal unions',
        idea: 'A cup size cannot be just any string—only small, medium or large fits the shelf. A literal union locks a type to those exact words.',
        labels: ['CupSize', 'Pick price', '350 coins'],
        board: ['cup', 'test size?', 'screen large: 350'],
        steps: [
          '`CupSize` joins three string literal types with `|`. Instead of allowing any string, TypeScript only allows `"small"`, `"medium"` or `"large"`.',
          'Each `if` checks one exact spelling. By the final `return`, TypeScript knows only `"large"` can be left.',
          'Assigning `"large"` to `order` succeeds and prints `large: 350`. A typo like `"lareg"` would be caught immediately.',
        ],
        code: `type CupSize = "small" | "medium" | "large"
function cupPrice(size: CupSize): number {
  if (size === "small") return 250
  if (size === "medium") return 300
  return 350
}
const order: CupSize = "large"
console.log(\`\${order}: \${cupPrice(order)}\`)`,
        output: 'large: 350',
        task: 'Change `order` to `"medium"` and run it. Then add `"tall"` to `CupSize` and add a branch for it in `cupPrice`.',
        question: 'Why is `type CupSize = "small" | "medium" | "large"` safer than `string`?',
        choices: ['It makes the program run faster', 'It rejects typos like `"larg"` at compile time', 'It turns strings into numbers'],
        answer: 1,
        why: 'A literal union narrows the allowed set of strings to the exact options listed, so misspelled sizes fail type checking before the code runs.',
        reading: [
          'How can a single word be a type?',
          'In TypeScript, `"small"` in a type position is a literal type whose only valid value is that exact string. Joining several literal types with `|` creates a finite menu of choices. Editors can autocomplete the valid options, and the compiler catches capitalization mistakes and typos without any extra runtime code.',
          'Literal unions are case-sensitive. `"Large"` does not match `"large"`, so normalize external text before validating it against a literal union.',
          'Can you make a literal union of numbers too?',
          'Yes. `type SugarLevel = 0 | 1 | 2` allows only those three numbers and rejects `3` or `-1` at compile time.',
        ],
        experiment: [
          'const order: CupSize = "large"',
          'const order: CupSize = "small"',
          'Switching to another valid member of `CupSize` passes the type check and hits the first branch for the smaller cup price.',
          'small: 250',
        ],
        notes: [
          ['Define a literal union with the three valid cup sizes.', 'CupSize', '"small" | "medium" | "large"', 'Only these three exact strings are accepted anywhere a `CupSize` is expected.', 'Add `| "jumbo"` to allow a fourth size across the café.'],
          ['Accept a `CupSize` and return its price in coins.', 'cupPrice', 'size: CupSize', 'Restricting the parameter removes the need for a fallback error for unknown sizes.', 'Try calling `cupPrice("tiny")` to see why the literal union protects the function.'],
          ['Return 250 coins for a small cup.', 'Small', '250', 'Checking the literal narrows the remaining possibilities for the lines below.', 'Change `250` to `200` for a morning discount on small cups.'],
          ['Return 300 coins for a medium cup.', 'Medium', '300', 'Once `"small"` and `"medium"` have returned, only `"large"` can reach the next line.', 'Swap the order of the two `if` lines—both produce the exact same prices.'],
          ['Return 350 coins for the remaining large size.', 'Large', '350', 'Because `CupSize` has only three members, this final return handles `"large"` cleanly.', 'Change `350` to `400` to raise the large cup price.'],
          ['Finish the pricing function.', 'cupPrice', 'ready', 'All paths return a `number`, matching the declared return type.', 'Remove the final `return 350` and strict TypeScript will flag a missing return.'],
          ['Choose `"large"` as the customer order.', 'order', 'large', 'Annotating `: CupSize` checks the value against the allowed literal union.', 'Change `"large"` to `"medium"` to look up the middle price.'],
          ['Print the chosen size alongside its price.', 'Output', 'large: 350', 'The template literal reads `order` and calls `cupPrice(order)` in one line.', 'Log `cupPrice("small") + cupPrice("large")` to total two cups.'],
        ],
      },
      {
        title: 'Narrow types with typeof and in',
        idea: 'When a café payment can be cash, a card or a voucher, TypeScript waits until you prove which shape you hold before reading its fields.',
        labels: ['3 shapes', 'typeof & in', 'Safe receipt'],
        board: ['test typeof?', 'machine receipt', 'screen Card *4242'],
        steps: [
          '`Payment` combines a primitive `number` with two distinct object shapes: `Card` and `Voucher`.',
          '`typeof pay === "number"` peels off cash payments first. Next, `"last4" in pay` checks whether the remaining object carries a card field.',
          'Once both checks pass by, TypeScript knows `pay` must be a `Voucher`, so `pay.code` is completely safe to read.',
        ],
        code: `type Card = { last4: string }
type Voucher = { code: string }
type Payment = number | Card | Voucher
function receipt(pay: Payment): string {
  if (typeof pay === "number") return \`Cash \${pay}\`
  if ("last4" in pay) return \`Card *\${pay.last4}\`
  return \`Voucher \${pay.code}\`
}
console.log(receipt(500))
console.log(receipt({ last4: "4242" }))
console.log(receipt({ code: "TEA10" }))`,
        output: 'Cash 500\nCard *4242\nVoucher TEA10',
        task: 'Pass a second cash payment of `250` to `receipt`. Then think about what happens if you read `pay.last4` above the `in` check.',
        question: 'Which check narrows a union of two object types that share no common tag?',
        choices: ['`typeof pay === "object"`', '`"last4" in pay`', '`pay !== null`'],
        answer: 1,
        why: 'Both `Card` and `Voucher` have `typeof` equal to `"object"` and neither is `null`. The `in` operator checks for a property name that distinguishes them.',
        reading: [
          'Why do we need both `typeof` and `in`?',
          '`typeof` distinguishes JavaScript primitives like `"number"`, `"string"` and `"boolean"`, but every plain object reports `"object"`. Once `typeof` rules out numbers, the `in` operator inspects whether a property key exists on the object. TypeScript follows both checks along your control flow and narrows the type inside each branch automatically.',
          'Do not run `"last4" in pay` while `pay` might still be a `number` or `null`—the `in` operator throws a runtime `TypeError` on primitives.',
          'What happens if both object types have an optional `last4?: string` property?',
          'Then `"last4" in pay` may not uniquely separate them. When object shapes grow similar, add an explicit tag field—which is what discriminated unions solve next.',
        ],
        experiment: [
          'receipt({ last4: "4242" })',
          'receipt({ code: "FREE5" })',
          'Passing a voucher object skips both `typeof` and `"last4" in pay`, so TypeScript narrows `pay` to `Voucher` and reads `pay.code`.',
          'Cash 500\nVoucher FREE5\nVoucher TEA10',
        ],
        notes: [
          ['Describe a card payment holding its last four digits.', 'Card', '{ last4: string }', 'Giving each payment shape its own alias keeps the union easy to read.', 'Add `brand: string` to `Card` and include it in the card receipt.'],
          ['Describe a voucher payment holding a promo code.', 'Voucher', '{ code: string }', 'Having a distinct property name (`code`) lets `in` separate vouchers from cards.', 'Rename `code` to `promo` across the snippet and see how narrowing still works.'],
          ['Combine all three payment forms into one union.', 'Payment', 'number | Card | Voucher', 'One union type lets the till accept cash, cards and vouchers through a single parameter.', 'Remove `| Voucher` and the last `receipt` call will fail type checking.'],
          ['Format any `Payment` into a short receipt line.', 'receipt', 'pay: Payment', 'At the top of the function `pay` could be any of the three union members.', 'Hover or trace `pay` line by line to watch its type shrink at each guard.'],
          ['Handle cash first with `typeof`.', 'Cash guard', 'typeof === "number"', 'Peeling off the primitive guarantees `pay` is an object before using the `in` operator below.', 'Return `\`Cash \${pay}c\`` to append a currency mark.'],
          ['Check for `last4` to prove `pay` is a `Card`.', 'Card guard', '"last4" in pay', 'Inside this branch TypeScript narrows `pay` to `Card`, unlocking `pay.last4`.', 'Change `*` to `ending ` for a wordier receipt line.'],
          ['Read `pay.code` now that only `Voucher` remains.', 'Voucher', 'pay.code', 'Eliminating `number` and `Card` leaves `Voucher` as the sole remaining member.', 'Return `\`Voucher \${pay.code.toLowerCase()}\`` to format the code in lowercase.'],
          ['Close the receipt formatter.', 'receipt', 'ready', 'Every union member returns a `string`, so no case slips through.', 'Check that all three branches return consistent labels for your café till.'],
          ['Print a cash receipt.', 'Cash', 'Cash 500', 'Passing `500` hits the `typeof pay === "number"` branch immediately.', 'Try `receipt(0)` to see a zero-coin cash receipt.'],
          ['Print a card receipt.', 'Card', 'Card *4242', 'The object has `last4`, so the `in` guard matches and formats the masked digits.', 'Change `"4242"` to `"9876"` to simulate a different card.'],
          ['Print a voucher receipt.', 'Output', 'Cash 500\nCard *4242\nVoucher TEA10', 'The voucher skips the first two checks and lands on the narrowed `Voucher` return.', 'Change `"TEA10"` to `"BUN5"` to test another promo code.'],
        ],
      },
    ],
  },
  {
    title: 'Discriminated unions',
    description: 'Tag every café state clearly, prove your switch misses nothing with never and return typed outcomes without throwing.',
    lessons: [
      {
        title: 'Tag states with a kind field',
        idea: 'An order moves from brewing to ready with different details at each step. A shared kind tag lets TypeScript unlock each shape cleanly.',
        labels: ['Tagged state', 'Check kind', 'Read fields'],
        board: ['record kind ready', 'test kind?', 'screen Counter 2'],
        steps: [
          'Every member of `OrderState` shares a literal `kind` property: `"brewing"` or `"ready"`. That shared tag is called a discriminant.',
          'Checking `state.kind === "brewing"` narrows `state` so `state.minutes` is guaranteed to exist.',
          'After the early return, only `{ kind: "ready"; counter: number }` remains, so `state.counter` is unlocked safely.',
        ],
        code: `type OrderState =
  | { kind: "brewing"; minutes: number }
  | { kind: "ready"; counter: number }
function banner(state: OrderState): string {
  if (state.kind === "brewing") {
    return \`Wait \${state.minutes}m\`
  }
  return \`Counter \${state.counter}\`
}
console.log(banner({ kind: "brewing", minutes: 3 }))
console.log(banner({ kind: "ready", counter: 2 }))`,
        output: 'Wait 3m\nCounter 2',
        task: 'Add a third member `{ kind: "pickedUp"; by: string }` to `OrderState`, handle it in `banner`, and log an example.',
        question: 'What makes a union a discriminated union?',
        choices: ['Every member has a shared property with unique literal types', 'Every member has the exact same fields', 'Every member is a string'],
        answer: 0,
        why: 'A common property such as `kind` holding distinct literal values lets TypeScript narrow the entire object shape with one equality check.',
        reading: [
          'Why prefer a `kind` tag over optional fields on one object?',
          'If you put `minutes?: number` and `counter?: number` on one interface, impossible states become legal—like an order that is both brewing and ready, or has neither field. A discriminated union makes impossible states unrepresentable. Each state carries only the data that actually makes sense for that stage.',
          'The discriminant must use literal types like `"brewing"` and `"ready"`, not plain `string`. If `kind` is typed as `string`, TypeScript cannot tell the branches apart.',
          'Does the tag field have to be named `kind`?',
          'No. `type`, `status`, or `ok` work just as well. Pick whatever name reads most naturally in your domain and stay consistent across the union.',
        ],
        experiment: [
          '{ kind: "brewing", minutes: 3 }',
          '{ kind: "ready", counter: 5 }',
          'Changing `kind` to `"ready"` requires `counter` instead of `minutes`, and `banner` routes straight to the pickup counter message.',
          'Counter 5\nCounter 2',
        ],
        notes: [
          ['Start a discriminated union for café order stages.', 'OrderState', 'union', 'Splitting stages into separate variants keeps each stage’s fields honest.', 'Think of what fields a `"cancelled"` stage would carry.'],
          ['Define the brewing variant with its wait time.', 'brewing', 'minutes: number', 'Only a brewing order has `minutes`; ready orders never carry a stale timer.', 'Change `minutes` to `seconds` and update line 6 to match.'],
          ['Define the ready variant with its pickup counter.', 'ready', 'counter: number', 'Only a ready order has a counter number for the customer board.', 'Add `name: string` to the ready variant to announce who should collect it.'],
          ['Take any `OrderState` and produce a display banner.', 'banner', 'state: OrderState', 'Before inspecting `state.kind`, only `state.kind` is shared across both variants.', 'Try reading `state.minutes` on the next line without the `if` to see why the tag matters.'],
          ['Inspect the shared `kind` discriminant.', 'Check kind', '=== "brewing"', 'Comparing the literal tag narrows `state` inside the block to the brewing shape.', 'Flip the check to `state.kind === "ready"` and swap the two return lines.'],
          ['Format the wait time from the narrowed brewing state.', 'Brewing', 'Wait 3m', 'TypeScript now knows `state.minutes` is a `number`, never `undefined`.', 'Add `"in "` to print `Wait in 3m`.'],
          ['Close the brewing branch.', 'Branch end', 'narrowed', 'Because this branch returns early, the code below only sees non-brewing states.', 'Remove the `return` and notice TypeScript can no longer narrow the line below.'],
          ['Format the counter from the remaining ready state.', 'Ready', 'Counter 2', 'With `"brewing"` ruled out, `state` is narrowed to the `"ready"` variant.', 'Change `Counter` to `Window` for a drive-through layout.'],
          ['Finish the banner helper.', 'banner', 'ready', 'Both order stages produce a clean message with zero type assertions.', 'Add a third variant and notice the final return would stop being uniquely `"ready"`.'],
          ['Print a brewing order banner.', 'Line 1', 'Wait 3m', 'The literal `"brewing"` matches the first variant and requires `minutes`.', 'Change `minutes: 3` to `minutes: 1` for a quick espresso.'],
          ['Print a ready order banner.', 'Output', 'Wait 3m\nCounter 2', 'The literal `"ready"` matches the second variant and requires `counter`.', 'Change `counter: 2` to `counter: 4` to send the guest to counter 4.'],
        ],
      },
      {
        title: 'Exhaustive switch checks with never',
        idea: 'When you add a new café alert later, a forgotten branch can slip by quietly. Routing the default case to never makes TypeScript catch it.',
        labels: ['Alert union', 'switch + never', 'All handled'],
        board: ['test kind?', 'lock never', 'screen Milk 2L'],
        steps: [
          '`fail(x: never)` only accepts the impossible `never` type. If every case in a `switch` is handled, TypeScript narrows `a` in `default` to `never`.',
          'Each `case` matches one `kind` tag and unlocks that alert’s specific field (`left` or `temp`).',
          'If someone adds `{ kind: "beans"; grams: number }` to `Alert` without adding a `case`, `fail(a)` fails to compile right away.',
        ],
        code: `type Alert = { kind: "milk"; left: number } | { kind: "oven"; temp: number }
function fail(x: never): never { throw new Error(String(x)) }
function readAlert(a: Alert): string {
  switch (a.kind) {
    case "milk": return \`Milk \${a.left}L\`
    case "oven": return \`Oven \${a.temp}C\`
    default: return fail(a)
  }
}
console.log(readAlert({ kind: "milk", left: 2 }))
console.log(readAlert({ kind: "oven", temp: 210 }))`,
        output: 'Milk 2L\nOven 210C',
        task: 'Add `| { kind: "beans"; grams: number }` to `Alert` and see how adding a matching `case "beans"` keeps `default: return fail(a)` happy.',
        question: 'Why does `default: return fail(a)` compile when every union member has a `case`?',
        choices: ['Because `never` accepts any object', 'Because all members were narrowed away, leaving `a` with type `never`', 'Because `switch` disables type checking in `default`'],
        answer: 1,
        why: 'After every union variant is matched by a `case`, no possible type remains in `default`, so TypeScript narrows `a` to `never`—which matches `fail(x: never)`.',
        reading: [
          'What is the `never` type?',
          '`never` represents a value that cannot exist at runtime—like a branch that is unreachable or a function that always throws. Because no ordinary value can be assigned to `never`, passing the leftover variable from `default` into a `never` parameter turns the compiler into a permanent checklist for your union.',
          'Do not write `default: return "Unknown"` when you want exhaustiveness checking. A fallback string silently swallows new union variants instead of warning you.',
          'Why does `fail` have a return type of `never` too?',
          'Because `fail` always throws, returning `never` tells TypeScript the `default` branch never produces a stray `undefined`, keeping `readAlert`’s `: string` return type valid.',
        ],
        experiment: [
          '{ kind: "oven", temp: 210 }',
          '{ kind: "milk", left: 0 }',
          'Both calls now match the `"milk"` branch; `fail(a)` stays unreachable and still guarantees every union member has a `case`.',
          'Milk 2L\nMilk 0L',
        ],
        notes: [
          ['Declare two kitchen alerts distinguished by `kind`.', 'Alert', 'milk | oven', 'Each alert carries its own measurement: liters for milk, degrees for the oven.', 'Add a third alert variant and watch where TypeScript asks for a new `case`.'],
          ['Write an exhaustiveness helper that accepts only `never`.', 'fail', 'x: never', 'Nothing except an unreachable `never` value can be passed to `fail` under strict checking.', 'Rename `fail` to `assertNever`—a common name you will see in real codebases.'],
          ['Start a formatter that handles every `Alert`.', 'readAlert', 'a: Alert', 'Promising `: string` ensures every branch produces a message or throws.', 'Try removing `: string` and TypeScript still infers `string` because `fail` returns `never`.'],
          ['Switch directly on the discriminant `a.kind`.', 'switch', 'a.kind', 'A `switch` reads cleanly once a union has two, three or ten variants.', 'Think how much cleaner this is than a long chain of `if / else if` checks.'],
          ['Format low-milk alerts using `a.left`.', 'milk', 'Milk 2L', 'Matching `"milk"` narrows `a` so `a.left` is known to be a number.', 'Change `L` to ` liters` for a friendlier kitchen display.'],
          ['Format hot-oven alerts using `a.temp`.', 'oven', 'Oven 210C', 'Matching `"oven"` narrows `a` so `a.temp` is available here and nowhere else.', 'Change `210` in the call below to `180` to test another oven reading.'],
          ['Pass any leftover case to `fail(a)`.', 'default', 'a: never', 'If a future variant is missed, `a` is not `never` here and compilation stops with a clear error.', 'Comment out `case "oven"` mentally—`a` would be `{ kind: "oven"; temp: number }`, rejected by `fail`.'],
          ['Close the `switch` statement.', 'switch', 'exhaustive', 'Every variant of `Alert` has been proven covered at compile time.', 'Remember: exhaustiveness checks protect future edits just as much as today’s code.'],
          ['Close `readAlert`.', 'readAlert', 'ready', 'With the `default` guard in place, callers can trust every alert produces text.', 'Use `readAlert` inside a loop over an `Alert[]` array to print a full dashboard.'],
          ['Log a low-milk alert.', 'Line 1', 'Milk 2L', 'The object’s `kind: "milk"` sends it straight into the first case.', 'Try `{ kind: "milk", left: 5 }` to log a fuller jug.'],
          ['Log an oven-temperature alert.', 'Output', 'Milk 2L\nOven 210C', 'The second call hits `case "oven"` and completes the output.', 'Try `{ kind: "oven", temp: 195 }` to check a cooler bake.'],
        ],
      },
      {
        title: 'Return typed Result objects',
        idea: 'Throwing an exception hides failure from a function signature. A discriminated Result union forces callers to check ok before reading data.',
        labels: ['Result union', 'Check ok', 'Value or error'],
        board: ['test ok?', 'check', 'screen Paid 250'],
        steps: [
          '`Result` uses a boolean literal discriminant: `ok: true` carries `total`, while `ok: false` carries `error`.',
          '`charge` returns a failure object when stock is empty instead of throwing an invisible exception.',
          'Inside `show`, checking `res.ok` unlocks `res.total` on the true side and `res.error` on the false side.',
        ],
        code: `type Result = { ok: true; total: number } | { ok: false; error: string }
function charge(stock: number, price: number): Result {
  if (stock <= 0) return { ok: false, error: "Sold out" }
  return { ok: true, total: price }
}
function show(res: Result): string {
  return res.ok ? \`Paid \${res.total}\` : \`Error: \${res.error}\`
}
console.log(show(charge(3, 250)))
console.log(show(charge(0, 250)))`,
        output: 'Paid 250\nError: Sold out',
        task: 'Add a check in `charge` so a negative `price` returns `{ ok: false, error: "Bad price" }`, then log `show(charge(2, -10))`.',
        question: 'What happens if you read `res.total` before checking `res.ok`?',
        choices: ['TypeScript defaults it to `0`', 'TypeScript reports an error because `total` does not exist on the failure branch', 'JavaScript automatically throws `"Sold out"`'],
        answer: 1,
        why: 'Only the `{ ok: true; total: number }` variant has a `total` property, so TypeScript blocks access until `res.ok` narrows the union.',
        reading: [
          'Why return a `Result` object instead of throwing?',
          'TypeScript function signatures do not list which errors a function might `throw`. A caller can easily forget `try / catch` and crash the whole café till. Returning a discriminated `Result` makes failure part of the return type itself, so the compiler nudges every caller to handle both success and error paths.',
          'Keep `ok` typed as the literal `true` or `false`, never plain `boolean`. A plain `boolean` would stop TypeScript from knowing which fields belong to which branch.',
          'Can `Result` be made reusable for any success type, not just `number`?',
          'Yes! In the next chapter you will use generics to write `type Result<T> = { ok: true; value: T } | { ok: false; error: string }` once and reuse it everywhere.',
        ],
        experiment: [
          'charge(0, 250)',
          'charge(1, 300)',
          'With one item left in stock, the guard passes and `charge` returns `{ ok: true, total: 300 }`, so `show` prints the paid amount.',
          'Paid 250\nPaid 300',
        ],
        notes: [
          ['Model success and failure as a boolean-tagged union.', 'Result', 'ok: true | false', 'Boolean literals make `if (res.ok)` feel natural while giving full compile-time narrowing.', 'Notice neither variant needs optional fields like `error?: string`.'],
          ['Declare `charge` so its signature advertises possible failure.', 'charge', '-> Result', 'Callers immediately see from `: Result` that charging an item can fail.', 'Compare this with `: number`, which hides the out-of-stock case.'],
          ['Return a typed error when stock has run out.', 'Sold out', 'ok: false', 'No exception unwinds the stack—the caller receives a plain object it can inspect.', 'Change `"Sold out"` to `"Empty shelf"` to customize the failure message.'],
          ['Return the charged total when stock is available.', 'Success', 'ok: true', 'Returning `{ ok: true, total: price }` satisfies the success branch of `Result`.', 'Try returning `price + 20` to include a cup deposit.'],
          ['Close the `charge` helper.', 'charge', 'ready', 'Both returns match one of the two `Result` variants.', 'Try omitting `error` on line 3—TypeScript immediately catches the missing field.'],
          ['Format a `Result` into a message for the café screen.', 'show', 'res: Result', 'Handling both branches in one helper keeps display logic consistent.', 'You could return a numeric status code here just as easily as text.'],
          ['Narrow on `res.ok` to read `total` or `error` safely.', 'Narrow', 'res.ok ? ...', 'On the left of `:` TypeScript knows `res.total` exists; on the right it knows `res.error` exists.', 'Swap the ternary for an `if (res.ok)` block if you want multi-line handling.'],
          ['Close the `show` helper.', 'show', 'ready', 'Every caller gets a guaranteed `string` without risking `undefined`.', 'Notice there is not a single `try / catch` needed for expected business errors.'],
          ['Charge an in-stock item and display the result.', 'Line 1', 'Paid 250', '`stock` is 3, so `charge` returns `{ ok: true, total: 250 }`.', 'Change `250` to `400` to charge a specialty drink.'],
          ['Charge an out-of-stock item and display the error.', 'Output', 'Paid 250\nError: Sold out', '`stock` is 0, so `charge` returns `{ ok: false, error: "Sold out" }`.', 'Try `charge(-1, 250)`—the `<= 0` check catches negative stock too.'],
        ],
      },
    ],
  },
  {
    title: 'Generics',
    description: 'Write reusable café helpers and containers that preserve the exact type of every drink, price or ticket.',
    lessons: [
      {
        title: 'Write a generic function',
        idea: 'Copying a helper for strings and again for numbers wastes effort. A type parameter T lets one function keep the exact type you pass in.',
        labels: ['first<T>', 'Infer T', 'Exact type'],
        board: ['array tea latte', 'machine first<T>', 'screen TEA 250'],
        steps: [
          '`<T>` introduces a type placeholder on `first`. Whatever element type the array holds becomes `T`, and the return type is `T | undefined`.',
          'When you pass `["tea", "latte"]`, TypeScript infers `T` as `string`, so `drink?.toUpperCase()` type-checks automatically.',
          'For an empty array `[]`, passing `<string>` explicitly tells TypeScript what `T` should be.',
        ],
        code: `function first<T>(items: T[]): T | undefined {
  return items[0]
}
const drink = first(["tea", "latte"])
const price = first([250, 350])
const empty = first<string>([])
console.log(drink?.toUpperCase(), price)
console.log(empty ?? "none")`,
        output: 'TEA 250\nnone',
        task: 'Call `first([true, false])` and print the result. Then try `first([])` without `<string>` to see what type TypeScript infers.',
        question: 'What type does TypeScript infer for `price` in `const price = first([250, 350])`?',
        choices: ['`unknown`', '`number | undefined`', '`number[]`'],
        answer: 1,
        why: 'TypeScript infers `T` as `number` from `[250, 350]` and plugs `number` into the return type `T | undefined`.',
        reading: [
          'How is `<T>` different from `unknown`?',
          'If `first` accepted `unknown[]` and returned `unknown`, you would lose track of the element type on every call and have to narrow the result by hand. With `<T>`, `first` remembers the relationship between input and output: put `string[]` in and `string | undefined` comes out; put `number[]` in and `number | undefined` comes out.',
          'Do not forget `| undefined` when indexing an array that might be empty. Returning plain `T` would promise a value even for `first([])`.',
          'Do you always have to write `<string>` when calling a generic function?',
          'No. Most of the time TypeScript infers `T` from the arguments you pass. Write explicit angle brackets only when inference has nothing to go on, such as an empty array `[]`.',
        ],
        experiment: [
          'first(["tea", "latte"])',
          'first(["chai", "tea"])',
          'TypeScript still infers `T` as `string`, and `first` picks index 0 from the new menu list before uppercasing it.',
          'CHAI 250\nnone',
        ],
        notes: [
          ['Declare a generic function whose type parameter `T` matches the array elements.', 'first<T>', 'T[] -> T | undefined', 'The placeholder `T` links the input element type directly to the return type.', 'Rename `T` to `Item`—type parameter names are your choice, just like variable names.'],
          ['Return the element at index 0, or `undefined` if empty.', 'Index 0', 'items[0]', 'The runtime code is ordinary JavaScript; `<T>` disappears after type checking.', 'Return `items[items.length - 1]` to build a `last<T>` helper instead.'],
          ['Close the generic helper.', 'first', 'ready', 'One tiny function now works for arrays of strings, numbers, booleans or objects.', 'Notice zero duplicate `firstString` or `firstNumber` functions are needed.'],
          ['Call `first` with strings so TypeScript infers `T` as `string`.', 'drink', 'string | undefined', 'Type inference reads the array literal and fills in `T = string` for you.', 'Add `"mocha"` at the start of the array to change what `first` returns.'],
          ['Call `first` with numbers so TypeScript infers `T` as `number`.', 'price', 'number | undefined', 'The exact same function now yields a `number | undefined` without losing type info.', 'Compute `(price ?? 0) + 50` to prove TypeScript knows `price` is numeric.'],
          ['Provide `<string>` explicitly for an empty array.', 'empty', 'undefined', 'An empty `[]` carries no elements to infer from, so `<string>` supplies `T`.', 'Pass `["cocoa"]` inside `first<string>(["cocoa"])` to see the fallback vanish.'],
          ['Use optional chaining on `drink` and print `price`.', 'Line 1', 'TEA 250', '`drink?.toUpperCase()` compiles because TypeScript knows `drink` is `string | undefined`.', 'Try removing `?.` and strict mode will warn that `drink` might be `undefined`.'],
          ['Fall back to `"none"` when `empty` is `undefined`.', 'Output', 'TEA 250\nnone', 'The nullish coalescing operator `??` supplies a default only for `null` or `undefined`.', 'Change `"none"` to `"sold out"` to update the empty-shelf message.'],
        ],
      },
      {
        title: 'Build generic interfaces',
        idea: 'A café tray can hold a mug or a receipt without forgetting what is inside. A generic interface wraps any value while keeping its type.',
        labels: ['Box<T>', 'Wrap value', 'Unwrap safely'],
        board: ['nested Mint Tea', 'machine wrap<T>', 'screen Mug: Mint Tea'],
        steps: [
          '`interface Box<T>` describes a labeled container whose `value` has whatever type `T` you plug in.',
          '`wrap<T>` builds a `Box<T>` and lets TypeScript infer `T` from the value argument.',
          '`cup` becomes `Box<string>` and `bill` becomes `Box<number>`, so `bill.value + 50` compiles with full arithmetic safety.',
        ],
        code: `interface Box<T> {
  label: string
  value: T
}
function wrap<T>(label: string, value: T): Box<T> {
  return { label, value }
}
const cup = wrap("Mug", "Mint Tea")
const bill = wrap("Bill", 450)
console.log(\`\${cup.label}: \${cup.value}\`)
console.log(\`\${bill.label}: \${bill.value + 50}\`)`,
        output: 'Mug: Mint Tea\nBill: 500',
        task: 'Create `const paid = wrap("Paid", true)` and print `${paid.label}: ${paid.value}`. What type does `paid` have?',
        question: 'In `const bill = wrap("Bill", 450)`, what is the type of `bill.value`?',
        choices: ['`string`', '`number`', '`Box<number>`'],
        answer: 1,
        why: '`wrap` infers `T` as `number` and returns `Box<number>`, whose `value` property has type `T`—which is `number`.',
        reading: [
          'Where do generic interfaces show up in real TypeScript?',
          'Everywhere you wrap data in a shared envelope: API responses (`Response<User>`), pagination (`Page<Order>`), results (`Result<Receipt>`) and built-in types like `Array<T>` and `Promise<T>`. You describe the wrapper once, and every screen gets exact types for the payload inside.',
          'Passing the wrong value into an explicitly typed box like `const b: Box<number> = { label: "Age", value: "5" }` fails immediately—the type argument enforces the inner shape.',
          'Can a generic interface take more than one type parameter?',
          'Yes. `interface Pair<A, B> { first: A; second: B }` lets the two slots hold completely different types, such as `Pair<string, number>`.',
        ],
        experiment: [
          'wrap("Bill", 450)',
          'wrap("Bill", 600)',
          '`bill` keeps type `Box<number>` with the new value, so adding the 50-coin service fee prints 650.',
          'Mug: Mint Tea\nBill: 650',
        ],
        notes: [
          ['Define a generic container interface parameterized by `T`.', 'Box<T>', 'generic interface', 'Putting `<T>` on the interface lets callers plug in any payload type.', 'Compare `Box<string>` with `Array<string>`—both use the same angle-bracket syntax.'],
          ['Give every box a text label.', 'label', 'string', 'Not every field in a generic interface needs to use `T`; `label` is always a `string`.', 'Make `label` `readonly` if trays should never be relabeled after packing.'],
          ['Type the payload field using the placeholder `T`.', 'value', 'T', 'Whatever type replaces `T` becomes the exact type of `value`.', 'Imagine wrapping an object `{ drink: "Tea", qty: 2 }` inside `Box`.'],
          ['Close the `Box<T>` interface.', 'Box<T>', 'ready', 'Interfaces exist purely for checking types and emit zero runtime JavaScript.', 'You can also write `type Box<T> = { label: string; value: T }` for the same shape.'],
          ['Create a generic factory function returning `Box<T>`.', 'wrap<T>', '-> Box<T>', 'Pairing a generic interface with a helper function gives you automatic type inference.', 'Try writing `const b: Box<number> = { label: "Tip", value: 50 }` directly without `wrap`.'],
          ['Construct and return the labeled box object.', 'Return', '{ label, value }', 'Shorthand object syntax fills both properties from the parameters.', 'Add `console.log(label)` before returning to trace every box you create.'],
          ['Close the `wrap` helper.', 'wrap', 'ready', 'Every call now returns a strongly typed `Box` matched to its argument.', 'Pass an array like `wrap("Queue", ["Tea", "Bun"])` to get `Box<string[]>`.'],
          ['Wrap a drink name into a `Box<string>`.', 'cup', 'Box<string>', 'TypeScript infers `T` as `string`, so `cup.value` supports string methods.', 'Try `cup.value.toUpperCase()` inside the first log call.'],
          ['Wrap a coin total into a `Box<number>`.', 'bill', 'Box<number>', 'TypeScript infers `T` as `number`, keeping arithmetic available on `bill.value`.', 'Change `450` to `300` and predict the printed bill total.'],
          ['Print the drink box.', 'Line 1', 'Mug: Mint Tea', 'Both `cup.label` and `cup.value` are strings and slot neatly into the template.', 'Change `"Mug"` to `"Cup"` to update the label.'],
          ['Add 50 coins to `bill.value` and print it.', 'Output', 'Mug: Mint Tea\nBill: 500', 'Adding `50` works cleanly because `bill.value` kept its `number` type through `Box<T>`.', 'Replace `+ 50` with `* 2` to double the wrapped bill.'],
        ],
      },
      {
        title: 'Constrain generics with extends and keyof',
        idea: 'Unconstrained generics accept anything, so you cannot safely read a property. Combining extends and keyof guarantees the key exists.',
        labels: ['K extends keyof T', 'Pick field', 'Safe lookup'],
        board: ['record name Chai', 'lock keyof T', 'screen CHAI'],
        steps: [
          '`keyof T` produces a union of all valid property names on `T`—for `drink`, that union is `"name" | "price" | "hot"`.',
          '`K extends keyof T` constrains `key` so callers can only ask for a real key on `item`, rejecting typos before runtime.',
          'The indexed return type `T[K]` preserves the exact property type: `"name"` returns `string` and `"price"` returns `number`.',
        ],
        code: `function pluck<T, K extends keyof T>(item: T, key: K): T[K] {
  return item[key]
}
const drink = { name: "Chai", price: 300, hot: true }
const title = pluck(drink, "name")
const cost = pluck(drink, "price")
console.log(title.toUpperCase())
console.log(cost * 2)`,
        output: 'CHAI\n600',
        task: 'Call `pluck(drink, "hot")` and log it. Then try `pluck(drink, "size")` in your head—why does `K extends keyof T` reject it?',
        question: 'For `const drink = { name: "Chai", price: 300, hot: true }`, what is `keyof typeof drink`?',
        choices: ['`string`', '`"name" | "price" | "hot"`', '`string | number | boolean`'],
        answer: 1,
        why: '`keyof` produces a union of the property names (`"name" | "price" | "hot"`), not their value types.',
        reading: [
          'What does `extends` mean inside angle brackets?',
          'Inside `<K extends keyof T>`, `extends` does not mean class inheritance—it means "must fit inside." You are adding a rule to the placeholder `K`: whatever key a caller picks must belong to `keyof T`. You can also constrain `T` itself, such as `<T extends { price: number }>` to guarantee every input has a numeric price.',
          'Watch out for `T[keyof T]` versus `T[K]`. Returning `T[keyof T]` would collapse the answer to `string | number | boolean`, whereas `T[K]` keeps the exact type of the one key you requested.',
          'Can `pluck` work on an object with completely different keys?',
          'Yes. Pass `{ table: 4, paid: false }` and `K extends keyof T` automatically switches to `"table" | "paid"`, with zero changes to `pluck`.',
        ],
        experiment: [
          'pluck(drink, "price")',
          'pluck(drink, "hot") ? 100 : 0',
          'Swapping the key to `"hot"` is checked against `keyof typeof drink` and returns a `boolean`, letting the ternary pick a hot-cup fee.',
          'CHAI\n200',
        ],
        notes: [
          ['Constrain `K` to the keys of `T` and return the indexed type `T[K]`.', 'pluck', 'K extends keyof T', 'Two linked type parameters guarantee the key exists and keep the exact property type.', 'Try changing the return type to `T[keyof T]` mentally—`title.toUpperCase()` would stop compiling.'],
          ['Read and return the property from `item`.', 'Lookup', 'item[key]', 'Because `K extends keyof T`, indexing `item[key]` is guaranteed safe under strict mode.', 'This single line handles any property on any object shape.'],
          ['Close the `pluck` helper.', 'pluck', 'ready', 'TypeScript checks every call site against that specific object’s keys.', 'Try calling `pluck(drink, "ice")`—the compiler flags `"ice"` immediately.'],
          ['Create a café drink object with three typed fields.', 'drink', 'name, price, hot', 'TypeScript infers `{ name: string; price: number; hot: boolean }` from the literal.', 'Add `size: "large"` to expand `keyof typeof drink` to four keys.'],
          ['Pluck `"name"` and get a `string` back.', 'title', 'Chai', 'Here `K` is `"name"`, so `T[K]` resolves to `string`.', 'Change `"Chai"` to `"Matcha"` and predict the first output line.'],
          ['Pluck `"price"` and get a `number` back.', 'cost', '300', 'Here `K` is `"price"`, so `T[K]` resolves to `number`.', 'Change `300` to `250` to see the doubled price become `500`.'],
          ['Call `.toUpperCase()` on `title` and print it.', 'Line 1', 'CHAI', '`.toUpperCase()` compiles because `T["name"]` preserved the `string` type.', 'Try `title.slice(0, 2)` to print just the first two letters.'],
          ['Double `cost` and print it.', 'Output', 'CHAI\n600', 'Multiplying by 2 proves `T["price"]` stayed a `number`, not a wide union.', 'Change `cost * 2` to `cost + 50` to add a topping fee.'],
        ],
      },
    ],
  },
  {
    title: 'Utility types',
    description: 'Reshape existing café types on the fly—build lookup tables, patch drafts, freeze records and slice focused views.',
    lessons: [
      {
        title: 'Map keys cleanly with Record',
        idea: 'A café price board needs one price for every cup size, with nothing missing. Record builds an object type that checks every key and value.',
        labels: ['Size keys', 'Record<K, V>', 'Full board'],
        board: ['array S M L', 'record small 250', 'screen total 600'],
        steps: [
          '`Record<Size, number>` builds an object type requiring every member of `Size` as a key, each mapped to a `number`.',
          'If you forget `medium` or spell `large` wrong in `prices`, TypeScript flags the board right away.',
          'Because `order` holds `Size` values, looking up `prices[order[0]]` always returns a `number` with no `undefined` surprises.',
        ],
        code: `type Size = "small" | "medium" | "large"
const prices: Record<Size, number> = {
  small: 250,
  medium: 300,
  large: 350,
}
const order: Size[] = ["small", "large"]
const total = prices[order[0]] + prices[order[1]]
console.log(\`\${order[0]} + \${order[1]} = \${total}\`)`,
        output: 'small + large = 600',
        task: 'Add `"mini"` to `Size`, add its price to `prices`, and replace `"small"` in `order` with `"mini"`.',
        question: 'What happens if you remove `medium: 300` from `const prices: Record<Size, number>`?',
        choices: ['TypeScript fills in `0` automatically', 'TypeScript reports a compile error for the missing `"medium"` key', 'Only `prices.medium` becomes a string'],
        answer: 1,
        why: '`Record<Size, number>` requires every member of the `Size` union to be present as a property.',
        reading: [
          'When should you use `Record<K, V>` instead of an interface?',
          'When every key in a lookup table shares the same value type—like prices by cup size, stock counts by drink name, or labels by status code. Pairing `Record` with a union of string literals gives you an exhaustive table: add a new option to the union and TypeScript points straight to every table that needs updating.',
          'With `Record<string, number>`, any string key is allowed, so accessing an unknown key at runtime can still produce `undefined` even though TypeScript types it as `number` unless `noUncheckedIndexedAccess` is enabled. Prefer a literal union key when the keys are known.',
          'Can the value type `V` in `Record<K, V>` be an object?',
          'Yes. `Record<Size, { price: number; ml: number }>` maps every size to both its price and its volume.',
        ],
        experiment: [
          '["small", "large"]',
          '["medium", "large"]',
          'Every `Size` key is guaranteed to exist in `prices`, so indexing with `"medium"` safely looks up 300 and adds it to 350.',
          'medium + large = 650',
        ],
        notes: [
          ['List the three valid cup sizes as a literal union.', 'Size', 'small | medium | large', 'Keeping the keys in one union lets `Record` and `order` share the exact same choices.', 'Add `| "tall"` and watch TypeScript remind you to price it.'],
          ['Declare `prices` as a `Record<Size, number>` lookup table.', 'prices', 'Record<Size, number>', '`Record` enforces both completeness of keys and consistency of value types.', 'Try changing `number` to `string` if you wanted formatted labels like `"$2.50"`.'],
          ['Set the price for `"small"`.', 'small', '250', 'Every literal key from `Size` must appear once in the table.', 'Change `250` to `220` for an early-bird price.'],
          ['Set the price for `"medium"`.', 'medium', '300', 'Omitting this key would fail compilation because `Record<Size, number>` requires all three.', 'Try `"300"` in quotes—TypeScript rejects it because values must be numbers.'],
          ['Set the price for `"large"`.', 'large', '350', 'Having all prices in one object avoids repeating `if` branches across the codebase.', 'Change `350` to `380` to update large drinks everywhere.'],
          ['Close the price board object.', 'prices', 'complete', 'All three `Size` keys are now accounted for and typed as `number`.', 'Log `Object.keys(prices).length` to see how many sizes the board tracks.'],
          ['Store a two-cup customer order typed as `Size[]`.', 'order', 'small, large', 'Typing the array as `Size[]` ensures every element is a valid key for `prices`.', 'Change `"large"` to `"small"` to order two small cups.'],
          ['Look up both prices and add them together.', 'total', '600', 'Because `order[0]` and `order[1]` are `Size`, indexing `prices` returns numbers directly.', 'Add a third cup to `order` and sum all three with `reduce`.'],
          ['Print the summary equation for the order.', 'Output', 'small + large = 600', 'Template interpolation displays both chosen sizes and their combined cost.', 'Swap `order[0]` and `order[1]` to see the order of labels flip while the total stays 600.'],
        ],
      },
      {
        title: 'Patch and freeze with Partial and Readonly',
        idea: 'Updating one café drink field should not force you to resend every field, and the finished menu should resist edits. Partial and Readonly help.',
        labels: ['Base item', 'Partial patch', 'Readonly lock'],
        board: ['record Tea 250', 'machine Partial', 'lock Readonly'],
        steps: [
          '`Partial<Drink>` makes every property of `Drink` optional, so callers can pass just `{ iced: true, price: 280 }` instead of every field.',
          '`Readonly<Drink>` blocks property reassignment at compile time, keeping `tea` and `summer` safe from accidental mutation.',
          'Spreading `{ ...base, ...patch }` returns a fresh frozen drink while leaving the original `tea` untouched.',
        ],
        code: `interface Drink {
  name: string
  price: number
  iced: boolean
}
function updateDrink(base: Readonly<Drink>, patch: Partial<Drink>): Readonly<Drink> {
  return { ...base, ...patch }
}
const tea: Readonly<Drink> = { name: "Tea", price: 250, iced: false }
const summer = updateDrink(tea, { iced: true, price: 280 })
console.log(summer.name, summer.price, summer.iced)`,
        output: 'Tea 280 true',
        task: 'Create `const winter = updateDrink(tea, { name: "Spiced Tea" })` and log its three fields. Notice `tea.name` stays `"Tea"`.',
        question: 'What does `Partial<Drink>` do to the properties of `Drink`?',
        choices: ['Removes all properties', 'Makes every property optional (`?`)', 'Makes every property read-only'],
        answer: 1,
        why: '`Partial<T>` transforms every property of `T` into an optional property, while `Readonly<T>` is the utility that prevents reassignment.',
        reading: [
          'Why derive `Partial<Drink>` instead of writing a second `DrinkPatch` interface?',
          'If you write a second interface by hand, adding a new field like `size` to `Drink` leaves `DrinkPatch` out of sync. Utility types compute the new shape straight from `Drink`, so every change to the base model flows automatically to patches and read-only views.',
          '`Readonly<T>` is checked at compile time and is shallow: it blocks `tea.price = 100`, but if a field holds a nested array or object, that inner value is not frozen unless marked `readonly` too.',
          'What utility type reverses `Partial<T>`?',
          '`Required<T>` turns every optional property back into a mandatory one—useful after you fill in defaults for a café configuration.',
        ],
        experiment: [
          '{ iced: true, price: 280 }',
          '{ price: 220 }',
          '`Partial<Drink>` makes every field optional, so patching only `price` leaves `name` and `iced` copied unchanged from `tea`.',
          'Tea 220 false',
        ],
        notes: [
          ['Define the core `Drink` shape once.', 'Drink', 'interface', 'Having one source of truth lets utility types derive variants without duplication.', 'Add a new field later and both `Partial<Drink>` and `Readonly<Drink>` pick it up automatically.'],
          ['Store the drink name as text.', 'name', 'string', 'Required on `Drink`, optional inside `Partial<Drink>`.', 'Notice we do not have to pass `name` when patching only price and ice.'],
          ['Store the price in coins.', 'price', 'number', 'Both base drinks and patches still check that `price` is a `number`.', 'Passing `{ price: "280" }` in `patch` is still caught as a type error.'],
          ['Track whether the drink is served over ice.', 'iced', 'boolean', 'A boolean flag flips cleanly between hot and iced menus.', 'Try patching `{ iced: false }` on an already iced drink.'],
          ['Close the `Drink` interface.', 'Drink', 'ready', 'Now utility types can transform `Drink` into read-only and patch shapes.', 'Think of `Drink` as the blueprint and utility types as lenses over it.'],
          ['Take a read-only base drink and a partial patch, returning a read-only drink.', 'updateDrink', 'Readonly + Partial', '`Readonly<Drink>` proves `updateDrink` will not mutate `base`; `Partial<Drink>` allows sparse updates.', 'Try writing `base.price = 0` inside this function—TypeScript blocks it immediately.'],
          ['Merge `base` and `patch` into a brand-new object.', 'Merge', '{ ...base, ...patch }', 'Properties in `patch` overwrite matching fields from `base`, leaving untouched fields intact.', 'Reverse the spread to `{ ...patch, ...base }` and `base` would overwrite your patch!'],
          ['Close `updateDrink`.', 'updateDrink', 'ready', 'Returning a fresh object keeps old menu snapshots safe.', 'Pass `{}` as the patch to make an unchanged copy of `base`.'],
          ['Create the original hot tea as a `Readonly<Drink>`.', 'tea', 'Tea 250 false', 'Because `tea` is `Readonly`, accidental writes like `tea.price = 1` fail type checking.', 'Change `250` to `240` to adjust the base tea price.'],
          ['Build the iced summer version by patching two fields.', 'summer', 'Tea 280 true', 'Only `iced` and `price` are supplied; `name` carries over from `tea`.', 'Patch `{ name: "Iced Tea", iced: true }` to keep the original price of 250.'],
          ['Print the updated drink’s fields.', 'Output', 'Tea 280 true', '`summer` holds the patched price and ice flag while keeping `"Tea"` as its name.', 'Log `tea.price` on a new line to confirm the original stayed 250.'],
        ],
      },
      {
        title: 'Focus views with Pick and Omit',
        idea: 'The menu board only needs a drink name and price, while a new-item form leaves out the server id. Pick and Omit carve those views for you.',
        labels: ['Full Drink', 'Pick & Omit', 'Focused views'],
        board: ['page Drink', 'window id name price note', 'screen Chai: 320'],
        steps: [
          '`Pick<Drink, "name" | "price">` builds a focused type containing only the two fields shown on the public menu board.',
          '`Omit<Drink, "id">` keeps every field of `Drink` except `id`, matching what a form collects before a database assigns an id.',
          'Both derived types stay linked to `Drink`: if `price` changes type in `Drink`, `MenuCard` and `NewDrink` update in lockstep.',
        ],
        code: `interface Drink {
  id: number
  name: string
  price: number
  secretNote: string
}
type MenuCard = Pick<Drink, "name" | "price">
type NewDrink = Omit<Drink, "id">
const draft: NewDrink = { name: "Chai", price: 320, secretNote: "extra ginger" }
const card: MenuCard = { name: draft.name, price: draft.price }
console.log(\`\${card.name}: \${card.price} (\${draft.secretNote})\`)`,
        output: 'Chai: 320 (extra ginger)',
        task: 'Define `type PublicDrink = Omit<Drink, "secretNote">` and create a valid `PublicDrink` object with `id: 7`.',
        question: 'Which properties belong to `Pick<Drink, "name" | "price">`?',
        choices: ['`id` and `secretNote`', '`name` and `price`', 'All four properties of `Drink`'],
        answer: 1,
        why: '`Pick<T, K>` keeps only the keys listed in `K` (`"name"` and `"price"`), dropping the rest.',
        reading: [
          'How do you decide between `Pick` and `Omit`?',
          'Use `Pick` when you want a small whitelist of fields—like a menu card that must never accidentally leak `secretNote` even if new internal fields get added to `Drink` later. Use `Omit` when you want almost the entire record minus one or two exclusions, such as dropping a server-generated `id` on creation forms.',
          'Watch out when using `Omit` for security boundaries: adding a new sensitive field to `Drink` automatically adds it to `Omit<Drink, "id">` too. For public views, `Pick` is the safer default.',
          'Can you combine `Pick` or `Omit` with `Partial`?',
          'Yes! `Partial<Omit<Drink, "id">>` lets a caller patch any editable drink field while still forbidding changes to `id`.',
        ],
        experiment: [
          '{ name: "Chai", price: 320, secretNote: "extra ginger" }',
          '{ name: "Cocoa", price: 290, secretNote: "oat milk" }',
          '`NewDrink` omits `id` while requiring the other three fields, and `card` picks only `name` and `price` for the public board.',
          'Cocoa: 290 (oat milk)',
        ],
        notes: [
          ['Define the complete internal `Drink` record.', 'Drink', '4 fields', 'The full model holds database ids, public menu info and kitchen notes together.', 'Think about which parts belong on the wall board versus the kitchen slip.'],
          ['Give each saved drink a numeric database id.', 'id', 'number', 'New drinks do not have an id yet until saved.', 'This is the field `Omit<Drink, "id">` strips out for drafts.'],
          ['Store the public display name.', 'name', 'string', 'Shared by both the menu board (`MenuCard`) and the draft form (`NewDrink`).', 'Changing `name` here updates both derived types at once.'],
          ['Store the drink price in coins.', 'price', 'number', 'Keeping one definition ensures the board and draft always agree on the price type.', 'Notice neither `Pick` nor `Omit` can drift out of sync with `Drink`.'],
          ['Keep a private kitchen note off the public board.', 'secretNote', 'string', 'The kitchen needs this note, while customers only see `MenuCard`.', 'Try adding `card.secretNote` below—TypeScript blocks it because `Pick` excluded it.'],
          ['Close the full `Drink` interface.', 'Drink', 'ready', 'Now we can slice two specialized views straight from `Drink`.', 'Check how much cleaner this is than repeating three separate interfaces.'],
          ['Create a public view keeping only `name` and `price`.', 'MenuCard', 'Pick<Drink, ...>', '`Pick` whitelists exact keys, protecting the board from leaking internal fields.', 'Try `Pick<Drink, "name">` if you only need a list of drink titles.'],
          ['Create a draft type dropping only `id`.', 'NewDrink', 'Omit<Drink, "id">', '`Omit` keeps `name`, `price` and `secretNote` while removing `id`.', 'Drop two keys at once with `Omit<Drink, "id" | "secretNote">`.'],
          ['Construct a new drink draft without needing an `id`.', 'draft', 'NewDrink', 'Supplying `name`, `price` and `secretNote` satisfies `NewDrink` cleanly.', 'Try adding `id: 1` here—TypeScript flags it as an excess property on `NewDrink`.'],
          ['Build the public `MenuCard` from the draft’s public fields.', 'card', 'MenuCard', 'Only `name` and `price` cross into `card`, leaving `secretNote` behind.', 'Change `draft.price` to `draft.price + 30` to test a special-edition board price.'],
          ['Print the public card alongside the kitchen note.', 'Output', 'Chai: 320 (extra ginger)', '`card` provides the board label while `draft` still holds the kitchen note.', 'Print just `${card.name}: ${card.price}` to see the customer-facing line alone.'],
        ],
      },
    ],
  },
]
