import type {ExtraChapter} from '../more/types.ts'

export const csharpChapters2: ExtraChapter[] = [
  {
    title: 'Collections & Memory',
    description: 'Store café orders in arrays, growable lists and fast lookup tables, and see why copying a value differs from copying a reference.',
    lessons: [
      {
        title: 'Arrays and growable lists',
        idea: 'A printed specials board has a fixed number of slots, while a morning order queue keeps growing. C# gives you fixed arrays for the first and `List<T>` for the second.',
        labels: ['Fixed array', 'Add Mocha', 'Queue of 3'],
        board: ['array Tea Latte', 'box +Mocha', 'screen Queue (3)'],
        steps: [
          '`string[] specials = ["Tea", "Latte"];` creates a fixed-size array with two items. You read its size with `.Length`, and you cannot append new slots to it.',
          '`new List<string>(specials)` copies those drinks into a growable `List<string>` from `System.Collections.Generic`, so `queue.Add("Mocha")` appends a third drink cleanly.',
          'Arrays use `.Length` while `List<T>` uses `.Count`. Printing both shows `specials` stayed at `2` while `queue` grew to `3`.',
        ],
        code: `using System;
using System.Collections.Generic;

string[] specials = ["Tea", "Latte"];
var queue = new List<string>(specials);
queue.Add("Mocha");
Console.WriteLine($"Specials: {specials.Length}");
Console.WriteLine($"Queue ({queue.Count}): {string.Join(", ", queue)}");`,
        output: 'Specials: 2\nQueue (3): Tea, Latte, Mocha',
        task: 'Add another drink with `queue.Add("Espresso");` right below `"Mocha"`, then try `queue.Remove("Tea");` to see `.Count` shrink as orders leave the counter.',
        question: 'Which property tells you how many items are currently inside a `List<string>`?',
        choices: ['`.Length`', '`.Count`', '`.Size`'],
        answer: 1,
        why: '`List<T>` exposes `.Count` for its current number of items. Arrays use `.Length`, and C# collections do not have a `.Size` property.',
        reading: [
          'When should you choose an array vs a `List<T>`?',
          'Use an array like `string[]` when the number of items is known up front and will not grow—such as the two daily specials on a chalkboard. Use `List<T>` whenever items arrive or leave over time, like an active drink queue. Under the hood, `List<T>` wraps an internal array and automatically allocates a larger one whenever `.Add(...)` runs out of room.',
          'Forgetting `using System.Collections.Generic;` causes a compiler error on `List<string>` because generic collections live in that namespace, not in `System`.',
          'Does adding `"Mocha"` to `queue` change `specials`?',
          'No. Passing `specials` into `new List<string>(specials)` copies the elements into a brand-new list, so `specials.Length` remains `2`.',
        ],
        experiment: [
          'queue.Add("Mocha");',
          'queue.AddRange(["Mocha", "Scone"]);',
          '`AddRange` appends multiple items to the `List<string>` in one call, growing `queue.Count` from 3 to 4 while leaving the fixed `specials` array untouched.',
          'Specials: 2\nQueue (4): Tea, Latte, Mocha, Scone',
        ],
        notes: [
          ['Import `System` so `Console.WriteLine` is available.', 'System', 'imported', 'Every C# file must bring namespaces into scope explicitly before calling types like `Console`.', 'Remove this line and the compiler will flag `Console` as an unknown name.'],
          ['Import `System.Collections.Generic` for `List<T>`.', 'Generics', 'imported', '`List<T>` and `Dictionary<TKey, TValue>` live in `System.Collections.Generic` rather than the root `System` namespace.', 'Delete this `using` to see the compiler suggest adding `System.Collections.Generic`.'],
          ['Create a fixed two-slot array of daily specials.', 'specials', '["Tea", "Latte"]', 'Collection expressions (`[...]`) let you initialize an array cleanly without writing `new string[]`.', 'Add `"Chai"` inside the brackets to make `specials.Length` equal `3`.'],
          ['Copy the specials into a growable `List<string>`.', 'queue', '["Tea", "Latte"]', 'A `List<string>` starts with the same items as `specials` but can grow or shrink freely.', 'Pass no arguments (`new List<string>()`) to start with an empty queue instead.'],
          ['Append `"Mocha"` to the end of the queue.', 'queue.Add', '3 items', 'Unlike arrays, `List<T>` lets you call `.Add(...)` at any time without rebuilding the collection manually.', 'Call `queue.Insert(0, "Mocha");` to put `"Mocha"` at the front of the line.'],
          ['Print how many items remain in the fixed array.', 'Line 1', 'Specials: 2', 'Arrays report their fixed slot count through `.Length`, which stayed at `2`.', 'Print `specials[0]` to verify the first special is still `"Tea"`.'],
          ['Print the queue count and all drinks joined by commas.', 'Output', 'Specials: 2\nQueue (3): Tea, Latte, Mocha', '`queue.Count` reflects the added drink and `string.Join` formats the list into one readable line.', 'Swap `", "` for `" -> "` to display the queue as an order pipeline.'],
        ],
      },
      {
        title: 'Fast lookups with Dictionary',
        idea: 'Scanning a list from top to bottom for a drink price wastes time during a rush. A `Dictionary<string, int>` maps each drink name straight to its price in cents.',
        labels: ['Price table', 'TryGetValue', 'Latte: 350'],
        board: ['folder Prices', 'test Latte?', 'screen Latte: 350'],
        steps: [
          '`new Dictionary<string, int>` pairs unique `string` keys with `int` values, initialized with `[key] = value` syntax.',
          '`prices["Mocha"] = 400;` adds a new entry—or overwrites the price if `"Mocha"` already exists.',
          '`prices.TryGetValue(pick, out int cents)` checks whether the key is present and fills `cents` in one safe lookup without crashing on missing drinks.',
        ],
        code: `using System;
using System.Collections.Generic;

var prices = new Dictionary<string, int> { ["Tea"] = 250, ["Latte"] = 350 };
prices["Mocha"] = 400;
string pick = "Latte";
if (prices.TryGetValue(pick, out int cents))
    Console.WriteLine($"{pick}: {cents}");
else
    Console.WriteLine($"{pick}: sold out");`,
        output: 'Latte: 350',
        task: 'Change `pick` to `"Mocha"` to read the newly inserted entry, then change it to `"Matcha"` to watch the `else` branch handle a missing key.',
        question: 'Why is `TryGetValue` usually safer than `prices[pick]` when looking up a drink?',
        choices: ['`TryGetValue` sorts the dictionary automatically', '`TryGetValue` returns `false` instead of throwing `KeyNotFoundException` if the key is missing', '`prices[pick]` only works with integer keys'],
        answer: 1,
        why: 'Indexing directly with `prices[pick]` throws a runtime `KeyNotFoundException` when a key is absent. `TryGetValue` lets you branch safely on a boolean result.',
        reading: [
          'How does a `Dictionary<TKey, TValue>` find prices so fast?',
          'Instead of checking every entry one by one, a `Dictionary` hashes each key into a bucket index so lookups take roughly constant time even with thousands of items. Every key must be unique: assigning `prices["Tea"] = 275` updates the existing price rather than creating a duplicate `"Tea"` entry.',
          'Dictionary keys are case-sensitive by default: `"latte"` will not match `"Latte"` unless you construct the dictionary with `StringComparer.OrdinalIgnoreCase`.',
          'What happens if you call `prices.Add("Tea", 300)` when `"Tea"` is already in the dictionary?',
          '`.Add` throws an `ArgumentException` for duplicate keys, whereas indexer assignment `prices["Tea"] = 300` quietly updates the value.',
        ],
        experiment: [
          'string pick = "Latte";',
          'string pick = "Matcha";',
          'Because `"Matcha"` is not in `prices`, `TryGetValue` returns `false` and sends execution to the `else` branch without throwing an exception.',
          'Matcha: sold out',
        ],
        notes: [
          ['Bring `Console` into scope from `System`.', 'System', 'imported', 'Explicit `using` directives tell the compiler where core runtime types live.', 'Remove this line to see `Console` fail to resolve.'],
          ['Import `System.Collections.Generic` for `Dictionary<TKey, TValue>`.', 'Generics', 'imported', 'Both `List<T>` and `Dictionary<TKey, TValue>` reside in this namespace.', 'Without this import, `Dictionary<string, int>` cannot be found by the compiler.'],
          ['Create a price lookup table with two starting drinks.', 'prices', 'Tea: 250, Latte: 350', 'Index initializer syntax (`["Tea"] = 250`) makes key-value pairs easy to read at a glance.', 'Add `["Scone"] = 300` inside the braces to stock a third menu item immediately.'],
          ['Insert `"Mocha"` with a price of `400` cents.', 'prices["Mocha"]', '400', 'Square-bracket assignment adds a new key if missing or updates it if it already exists.', 'Assign `prices["Tea"] = 275;` instead to raise the price of tea.'],
          ['Store the customer drink request in `pick`.', 'pick', '"Latte"', 'Putting the lookup key in a variable lets you test different drinks in one place.', 'Set `pick` to `"Tea"` to print `Tea: 250`.'],
          ['Look up `pick` safely and bind its price to `cents`.', 'TryGetValue', 'true (350)', 'Combining the check and the fetch in one `TryGetValue` call avoids hashing the key twice and prevents `KeyNotFoundException`.', 'Test `"latte"` in lowercase to see that default string keys are case-sensitive.'],
          ['Print the matched drink and its price.', 'Match', 'Latte: 350', 'This line runs only when `TryGetValue` returned `true`, guaranteeing `cents` holds the real menu price.', 'Divide `cents / 100.0` with `:F2` formatting to display dollars instead of cents.'],
          ['Provide the fallback branch when the drink is absent.', 'else', 'skipped', 'When `TryGetValue` returns `false`, control jumps here instead of crashing.', 'Change `pick` to `"Chai"` so execution enters this `else` branch.'],
          ['Print a friendly sold-out message for missing keys.', 'Output', 'Latte: 350', 'Even though this branch is skipped for `"Latte"`, keeping it ensures every unknown drink gets a clean response.', 'Replace `"sold out"` with `"not on menu"` to customize the fallback message.'],
        ],
      },
      {
        title: 'Value types vs reference types',
        idea: 'Handing a friend a photocopy of a cup count leaves your paper untouched, while handing them the shared café clipboard means every edit shows up for both of you.',
        labels: ['Copy int', 'Share List ref', 'Both see Scone'],
        board: ['box 2 | 3', 'pointer Tray', 'screen Tea, Scone'],
        steps: [
          '`int` is a value type, so `int cupsB = cupsA;` copies the number `2` into its own independent box. Bumping `cupsB` to `3` leaves `cupsA` at `2`.',
          '`List<string>` is a reference type, so `var trayB = trayA;` copies the address pointing to the same list in memory—not a second list.',
          'When `trayB.Add("Scone")` mutates that shared list, printing `trayA` shows `"Tea, Scone"` too.',
        ],
        code: `using System;
using System.Collections.Generic;

int cupsA = 2;
int cupsB = cupsA;
cupsB += 1;
var trayA = new List<string> { "Tea" };
var trayB = trayA;
trayB.Add("Scone");
Console.WriteLine($"Cups: {cupsA} vs {cupsB}");
Console.WriteLine($"Tray A: {string.Join(", ", trayA)}");`,
        output: 'Cups: 2 vs 3\nTray A: Tea, Scone',
        task: 'Use the interactive Value vs Reference lab below to compare `struct`, `class` and `record with`, then replace `var trayB = trayA;` with `var trayB = new List<string>(trayA);` to break the shared reference.',
        question: 'After `var trayB = trayA; trayB.Add("Scone");`, why does `trayA` contain `"Scone"`?',
        choices: ['`List<string>` is a reference type, so both variables point to the same list', 'C# always links any two variables whose names start with `tray`', '`.Add` copies items into every list in the program'],
        answer: 0,
        why: 'Assigning one `List<string>` variable to another copies the reference (memory address), not the elements. Both variables refer to the exact same object.',
        reading: [
          'Which C# types are value types and which are reference types?',
          'Built-in numeric types (`int`, `double`, `decimal`, `bool`, `char`) and any `struct` or `enum` are value types—assigning them copies the data itself. Every `class`, array, `List<T>`, `Dictionary<TKey, TValue>`, and `record` class is a reference type—assigning them copies a reference to the shared object on the heap.',
          '`string` is technically a reference type, yet it behaves like a value when reassigned because strings are immutable: changing `s2 = s2 + "!"` builds a brand-new string instead of mutating `s1`.',
          'How do you copy a `List<string>` without sharing the underlying list?',
          'Construct a new list from the old one—`new List<string>(trayA)` or `[..trayA]`—so each variable owns its own independent collection.',
        ],
        experiment: [
          'var trayB = trayA;',
          'var trayB = new List<string>(trayA);',
          'Constructing a new `List<string>` copies the elements into a separate object on the heap, so adding `"Scone"` to `trayB` no longer changes `trayA`.',
          'Cups: 2 vs 3\nTray A: Tea',
        ],
        notes: [
          ['Import `System` for console output.', 'System', 'imported', 'Brings `Console.WriteLine` into scope for printing the comparison.', 'Remove this line and `Console` will fail to compile.'],
          ['Import `System.Collections.Generic` for `List<string>`.', 'Generics', 'imported', 'Gives access to `List<T>`, which is a classic reference type.', 'Try using `string[]` instead—arrays are also reference types in C#.'],
          ['Store the value `2` in `cupsA`.', 'cupsA', '2', '`int` is a value type, so the variable holds the number directly.', 'Change `2` to `5` to start with a bigger order.'],
          ['Copy the value of `cupsA` into `cupsB`.', 'cupsB', '2 (copy)', 'Because `int` is a value type, `cupsA` and `cupsB` now occupy two separate storage slots.', 'Notice nothing links `cupsA` and `cupsB` after this assignment finishes.'],
          ['Increment `cupsB` by `1`.', 'cupsB', '3', 'Mutating `cupsB` touches only its own copy, leaving `cupsA` safely at `2`.', 'Add `cupsA += 10;` to see both integers change independently.'],
          ['Allocate a new `List<string>` containing `"Tea"`.', 'trayA', '["Tea"]', '`new List<string>` creates a list object on the heap and stores its reference in `trayA`.', 'Start with `{ "Tea", "Latte" }` to place two items on the initial tray.'],
          ['Assign `trayA` to `trayB`, copying the reference.', 'trayB', 'same list ref', 'No new list is created—`trayA` and `trayB` now point to the exact same list in memory.', 'Use `new List<string>(trayA)` if you want `trayB` to own an independent copy.'],
          ['Add `"Scone"` through `trayB`.', 'trayB.Add', '["Tea", "Scone"]', 'Because both variables share one list object, adding via `trayB` immediately updates what `trayA` sees.', 'Call `trayB.Clear();` instead and watch `trayA` become empty too.'],
          ['Print both integer variables side by side.', 'Line 1', 'Cups: 2 vs 3', 'Confirms that copying a value type kept `cupsA` at `2` even after `cupsB` became `3`.', 'Print `cupsA == cupsB` to see `False`.'],
          ['Print the items visible through `trayA`.', 'Output', 'Cups: 2 vs 3\nTray A: Tea, Scone', 'Confirms that modifying `trayB` mutated the shared list referenced by `trayA`.', 'Print `ReferenceEquals(trayA, trayB)` to verify both variables point to the same object.'],
        ],
      },
    ],
  },
  {
    title: 'Classes, Properties & Records',
    description: 'Model café orders with classes and auto-properties, clone receipts safely with records, and keep small values lightweight with structs.',
    lessons: [
      {
        title: 'Classes, constructors and properties',
        idea: 'Instead of juggling loose `drink` and `cups` variables for every ticket, bundle them into a `class` with a constructor and auto-properties.',
        labels: ['New Order', 'Update Cups', 'Latte x3'],
        board: ['record Drink Cups', 'machine +1', 'screen Latte x3'],
        steps: [
          '`class Order` defines a blueprint with two auto-properties—`Drink` and `Cups`—each supporting both reading (`get`) and updating (`set`).',
          'The constructor `public Order(string drink, int cups)` runs when you call `new Order("Latte", 2)`, guaranteeing every order starts with both fields filled.',
          '`order.Cups += 1;` updates the property in place, so the printed ticket reads `Latte x3`.',
        ],
        code: `using System;

var order = new Order("Latte", 2);
order.Cups += 1;
Console.WriteLine($"{order.Drink} x{order.Cups}");

class Order
{
    public string Drink { get; set; }
    public int Cups { get; set; }
    public Order(string drink, int cups) { Drink = drink; Cups = cups; }
}`,
        output: 'Latte x3',
        task: 'Create a second order `var tea = new Order("Tea", 1);` and print it alongside `order`. Then change `Cups` to `{ get; private set; }` to see why access modifiers guard state.',
        question: 'In a C# top-level program, where must a `class` declaration appear?',
        choices: ['Above `using System;`', 'After all top-level statements at the bottom of the file', 'Inside `Console.WriteLine(...)`'],
        answer: 1,
        why: 'C# requires all top-level executable statements to finish before any type declarations like `class`, `record`, `struct` or `interface`.',
        reading: [
          'Why use auto-properties (`{ get; set; }`) instead of public fields?',
          'An auto-property looks as short as a field, yet the compiler generates a hidden backing field and real getter/setter methods behind it. Later, if you need validation—like refusing negative cup counts—you can add logic inside `set` without breaking any caller that reads or writes `order.Cups`.',
          'In C# top-level files, placing `class Order` above `var order = new Order(...)` triggers a compiler error (`CS8803`): top-level statements must always precede type declarations.',
          'What happens if you omit the constructor on a class?',
          'C# provides a default parameterless constructor `new Order()`, leaving `Drink` uninitialized (`null`) and `Cups` at `0` unless you set them via an object initializer.',
        ],
        experiment: [
          'order.Cups += 1;',
          'order.Drink = "Mocha";',
          'Because `Drink` has a public `set` accessor, reassigning it changes the drink name while keeping `Cups` at its initial value of `2`.',
          'Mocha x2',
        ],
        notes: [
          ['Import `System` so `Console.WriteLine` is in scope.', 'System', 'imported', 'Top-level C# programs still need explicit `using` directives when implicit usings are off.', 'Remove this line to see `Console` become unrecognized.'],
          ['Instantiate a new `Order` via its constructor.', 'order', 'Latte, 2', '`new Order("Latte", 2)` allocates an object on the heap and runs the constructor to set its properties.', 'Pass `("Espresso", 4)` to build a different starting ticket.'],
          ['Increase `order.Cups` from `2` to `3`.', 'order.Cups', '3', 'The `set` accessor on `Cups` allows callers to mutate the property after construction.', 'Change `+= 1` to `*= 2` to double the order to four cups.'],
          ['Print the drink name and updated cup count.', 'Print', 'Latte x3', 'String interpolation reads both `order.Drink` and `order.Cups` through their `get` accessors.', 'Add `$" ({order.Cups * 300}c)"` to show a quick price estimate too.'],
          ['Begin the `Order` class blueprint below the top-level statements.', 'class Order', 'type', 'Type declarations always sit after top-level statements in a single-file C# program.', 'Rename `Order` to `Ticket` here and in the constructor to rename the type.'],
          ['Open the class body.', 'Order body', 'scope', 'Everything inside these braces belongs to every `Order` instance.', 'Keep properties and constructors grouped cleanly inside this block.'],
          ['Declare a readable and writable `Drink` auto-property.', 'Drink', 'string', 'Auto-properties give you clean encapsulation with a single line of syntax.', 'Change `set;` to `init;` to lock `Drink` once the order is created.'],
          ['Declare a readable and writable `Cups` auto-property.', 'Cups', 'int', 'Storing the count as `int` ensures arithmetic like `+= 1` is type-checked at compile time.', 'Default it with `= 1;` if you want a fallback starting count.'],
          ['Define the constructor that initializes both properties.', 'Constructor', 'Order(drink, cups)', 'A constructor enforces that nobody forgets to supply a drink name or cup count when calling `new Order(...)`.', 'Add `if (cups < 1) cups = 1;` inside the constructor to guard against zero-cup orders.'],
          ['Close the `Order` class definition.', 'Output', 'Latte x3', 'Defining the class runs no extra statements, so the final output of the program remains `Latte x3`.', 'Add a `public string Summary() => $"{Drink} x{Cups}";` method before this brace to bundle formatting inside the class.'],
        ],
      },
      {
        title: 'Immutable records and with expressions',
        idea: 'Once a café receipt is printed, you do not want stray code mutating it—and two receipts with the same drink and price should count as equal. That is what C# `record` types are built for.',
        labels: ['Two receipts', 'Clone with', 'Same: True'],
        board: ['record Tea 250', 'swap 250 350', 'screen Same: True'],
        steps: [
          '`record Receipt(string Drink, int Cents);` declares an immutable data type in one line, complete with constructor, read-only `init` properties, and value-based equality.',
          '`a == b` prints `True` because records compare their property values (`"Tea"` and `250`), whereas two separate `class` instances would report `False`.',
          '`a with { Cents = 350 }` creates a brand-new `Receipt` with the updated price while leaving `a` safely untouched at `250`.',
        ],
        code: `using System;

var a = new Receipt("Tea", 250);
var b = new Receipt("Tea", 250);
var upgraded = a with { Cents = 350 };
Console.WriteLine($"Same: {a == b}");
Console.WriteLine($"{a.Drink} {a.Cents} -> {upgraded.Cents}");

record Receipt(string Drink, int Cents);`,
        output: 'Same: True\nTea 250 -> 350',
        task: 'Try writing `a.Cents = 300;` and see the compiler refuse to mutate an `init`-only record property. Then create `var large = a with { Drink = "Large Tea", Cents = 350 };`.',
        question: 'What does `var upgraded = a with { Cents = 350 };` do?',
        choices: ['Mutates `a.Cents` to `350` in place', 'Creates a new `Receipt` copying `a.Drink` and setting `Cents` to `350`, leaving `a` unchanged', 'Deletes `a` from memory'],
        answer: 1,
        why: 'A `with` expression performs a non-destructive copy: `upgraded` is a separate `Receipt` with `Cents = 350`, while `a.Cents` stays `250`.',
        reading: [
          'How does a `record` differ from an ordinary `class`?',
          'Two `class` instances with the same fields are still unequal under `==` because classes compare memory references by default. A `record` generates value-based `Equals`, `==`, `GetHashCode`, and a helpful `ToString()` automatically. Positional records also make properties `init`-only so data cannot be mutated behind your back.',
          'Positional record properties cannot be reassigned after construction (`a.Cents = 300` fails with `CS8852`). Always use a `with` expression to derive an updated copy.',
          'Can you print a record directly with `Console.WriteLine(a)`?',
          'Yes! Records automatically generate a neat `ToString()`, so `Console.WriteLine(a)` prints `Receipt { Drink = Tea, Cents = 250 }` instead of just the type name.',
        ],
        experiment: [
          'var b = new Receipt("Tea", 250);',
          'var b = new Receipt("Tea", 300);',
          'Because records compare every property by value, changing `b`’s price to `300` makes `a == b` evaluate to `False`.',
          'Same: False\nTea 250 -> 350',
        ],
        notes: [
          ['Import `System` so `Console.WriteLine` is available.', 'System', 'imported', 'Needed for printing the equality result and upgraded receipt.', 'Remove this line and the compiler reports `Console` as missing.'],
          ['Create the first `Receipt` for a 250-cent tea.', 'a', 'Receipt(Tea, 250)', 'The positional record constructor sets both `Drink` and `Cents` as immutable `init`-only properties.', 'Change `"Tea"` to `"Chai"` and watch `a == b` turn `False`.'],
          ['Create a second `Receipt` with the exact same values.', 'b', 'Receipt(Tea, 250)', 'Even though `a` and `b` are distinct objects in memory, they hold identical data.', 'Change `250` to `275` to test how value equality spots any field difference.'],
          ['Clone `a` into `upgraded` with a higher price.', 'upgraded', 'Receipt(Tea, 350)', 'The `with` expression copies every unmodified property (`Drink`) and overrides only `Cents`.', 'Override both fields with `a with { Drink = "Iced Tea", Cents = 350 }`.'],
          ['Compare `a` and `b` using value equality.', 'Line 1', 'Same: True', 'Records override `==` to compare property values rather than object references.', 'Compare `a == upgraded` instead to see `False`.'],
          ['Show that `a` stayed at `250` while `upgraded` holds `350`.', 'Line 2', 'Tea 250 -> 350', 'Proves that `with` never mutates the original receipt.', 'Print `upgraded` directly with `Console.WriteLine(upgraded)` to see the auto-generated `ToString()`.'],
          ['Declare the positional `Receipt` record in one compact line.', 'Output', 'Same: True\nTea 250 -> 350', 'One line gives you constructor, `init`-only properties, value equality, `with` cloning and `ToString()`.', 'Add a third parameter `bool Iced = false` to give receipts an optional default flag.'],
        ],
      },
      {
        title: 'Lightweight structs and init properties',
        idea: 'Small measurements like a cup size and ounce count do not need heap allocation or shared references. A `struct` with `init`-only properties stays a fast, self-contained value.',
        labels: ['CupSpec struct', 'Copy with 12oz', 'Two values'],
        board: ['box 8oz', 'record Small 12oz', 'screen Small: 12oz'],
        steps: [
          '`struct CupSpec` is a value type—copying it copies the data directly instead of sharing a reference.',
          'Each property uses `{ get; init; }`, so you can set `Size` and `Ounces` inside an object initializer (`{ Size = "Small", Ounces = 8 }`) or a `with` expression, but never mutate them later.',
          '`first with { Ounces = 12 }` produces a second independent `CupSpec`, leaving `first` untouched at `8oz`.',
        ],
        code: `using System;

var first = new CupSpec { Size = "Small", Ounces = 8 };
var second = first with { Ounces = 12 };
Console.WriteLine($"{first.Size}: {first.Ounces}oz");
Console.WriteLine($"{second.Size}: {second.Ounces}oz");

struct CupSpec
{
    public string Size { get; init; }
    public int Ounces { get; init; }
}`,
        output: 'Small: 8oz\nSmall: 12oz',
        task: 'Try adding `first.Ounces = 16;` after line 3 to see `init` protect the value. Then add `public double Ml => Ounces * 29.57;` as a computed read-only property.',
        question: 'When can an `init`-only property (`{ get; init; }`) be assigned a value?',
        choices: ['At any time during the program', 'Only during object creation, initialization or a `with` expression', 'Never—it always stays at its default value'],
        answer: 1,
        why: '`init` allows setting properties cleanly in an object initializer or `with` clone, then locks them read-only for the rest of the value’s lifetime.',
        reading: [
          'Why choose a `struct` with `init` properties?',
          'A `struct` lives inline as a value rather than allocating a separate heap object, which makes tiny immutable data like coordinates, money amounts or cup dimensions very fast and memory-friendly. Marking its properties `init`-only also prevents the classic mutable-struct trap where mutating a copy accidentally leaves the original unchanged.',
          'Keep structs small and immutable. Large structs copied repeatedly across method calls can hurt performance instead of helping—use a `class` or `record` class for bigger domain objects.',
          'Can `with` expressions be used on a regular `struct` without the `record` keyword?',
          'Yes! Since C# 10, `with` works on any `struct` as well as on `record` types, making non-destructive copies effortless.',
        ],
        experiment: [
          'var second = first with { Ounces = 12 };',
          'var second = first with { Size = "Large", Ounces = 16 };',
          'A `with` expression on a `struct` can override as many `init` properties as you want in one step while keeping `first` unchanged.',
          'Small: 8oz\nLarge: 16oz',
        ],
        notes: [
          ['Import `System` for console printing.', 'System', 'imported', 'Brings `Console.WriteLine` into scope for this top-level file.', 'Remove this import to see a compile error on `Console`.'],
          ['Create a `CupSpec` value using an object initializer.', 'first', 'Small, 8oz', 'Object initializer syntax sets both `init` properties clearly by name without writing a custom constructor.', 'Change `8` to `10` to alter the first cup size.'],
          ['Copy `first` into `second` while changing only `Ounces`.', 'second', 'Small, 12oz', 'Because `CupSpec` is a `struct`, `with` copies the value and applies the new `Ounces` cleanly.', 'Try setting `Size = "Medium"` inside the `with` braces too.'],
          ['Print the original `CupSpec` value.', 'Line 1', 'Small: 8oz', 'Shows that `first` was never modified when `second` was created.', 'Print `first.Ounces + second.Ounces` to sum both cups.'],
          ['Print the copied `CupSpec` value.', 'Line 2', 'Small: 12oz', 'Shows the updated ounce count on the independent copy.', 'Add a third variable `var jumbo = second with { Ounces = 20 };` and print it.'],
          ['Declare `CupSpec` as a value-type `struct`.', 'struct CupSpec', 'value type', 'Using `struct` instead of `class` gives `CupSpec` value semantics and avoids heap allocation.', 'Add `readonly` before `struct` (`readonly struct CupSpec`) to tell the compiler the whole struct is guaranteed immutable.'],
          ['Open the `CupSpec` definition.', 'CupSpec body', 'scope', 'Holds the properties that make up each `CupSpec` value.', 'Every field or property inside a struct is copied when the struct is assigned.'],
          ['Define the `init`-only `Size` label property.', 'Size', 'string (init)', '`init` allows object-initializer assignment while blocking later mutation.', 'Try changing `init;` to `set;` to allow reassignment after creation.'],
          ['Define the `init`-only `Ounces` measurement property.', 'Ounces', 'int (init)', 'Keeps the numeric capacity strongly typed and immutable after setup.', 'Change `int` to `double` if you want half-ounce measurements like `8.5`.'],
          ['Close the `CupSpec` struct definition.', 'Output', 'Small: 8oz\nSmall: 12oz', 'Type declarations at the bottom define structure without printing anything extra.', 'Add `public override string ToString() => $"{Size} ({Ounces}oz)";` before this brace for one-step printing.'],
        ],
      },
    ],
  },
  {
    title: 'Interfaces & Generics',
    description: 'Write café code against shared contracts, build reusable generic helpers, and pass custom behavior cleanly with lambdas.',
    lessons: [
      {
        title: 'Share behavior with interfaces',
        idea: 'Drinks and pastries are built differently, yet the café printer only cares that every item knows how to describe itself. An `interface` defines that shared contract.',
        labels: ['IPriced contract', 'Mixed tray', 'Both print'],
        board: ['page IPriced', 'array Tea Scone', 'screen Tea: 250'],
        steps: [
          '`interface IPriced { string Label(); }` promises that any implementing type provides a `Label()` method returning a `string`.',
          'Both `Brew` and `Pastry` implement `: IPriced`, each supplying its own `Label()` format.',
          'Because both satisfy `IPriced`, they sit side by side in `IPriced[] tray`, and the `foreach` loop calls each item’s own `Label()` through polymorphism.',
        ],
        code: `using System;

IPriced[] tray = [new Brew("Tea", 250), new Pastry("Scone", 300)];
foreach (var item in tray)
    Console.WriteLine(item.Label());

interface IPriced { string Label(); }
class Brew(string name, int cents) : IPriced { public string Label() => $"{name}: {cents}"; }
class Pastry(string name, int cents) : IPriced { public string Label() => $"{name} (warm): {cents}"; }`,
        output: 'Tea: 250\nScone (warm): 300',
        task: 'Add a third class `class Combo(string name, int cents) : IPriced` and place one inside `tray` without changing a single line of the `foreach` loop.',
        question: 'What happens if a class declares `: IPriced` but forgets to implement `Label()`?',
        choices: ['C# returns an empty string at runtime', 'The C# compiler refuses to compile until `Label()` is implemented', 'The class silently drops the interface'],
        answer: 1,
        why: 'Interfaces are compile-time contracts. Missing a required member causes error `CS0535` before the program can ever run.',
        reading: [
          'Why code against an interface like `IPriced` instead of concrete classes?',
          'When a loop or method accepts `IPriced`, it does not care whether an item is a `Brew`, a `Pastry`, or a seasonal gift box added six months later. Each new type just implements `IPriced` and plugs straight into existing code. In C#, interface names start with a capital `I` by convention (like `IPriced` or `IComparable`).',
          'Interface members implemented in a class must be `public` (unless you use explicit interface implementation). Leaving off `public` on `Label()` will not satisfy `IPriced`.',
          'Can one C# class implement more than one interface?',
          'Yes! A class can only inherit from one base class, but it can implement as many interfaces as it needs, separated by commas (`class Brew : IPriced, IDiscountable`).',
        ],
        experiment: [
          'new Pastry("Scone", 300)',
          'new Brew("Mocha", 400)',
          'Because the array holds any `IPriced`, swapping the `Pastry` for another `Brew` works seamlessly and runs `Brew.Label()` for both items.',
          'Tea: 250\nMocha: 400',
        ],
        notes: [
          ['Import `System` for console output.', 'System', 'imported', 'Gives access to `Console.WriteLine` inside the loop.', 'Remove this line to see `Console` flagged by the compiler.'],
          ['Build a mixed `IPriced[]` tray holding both a `Brew` and a `Pastry`.', 'tray', '2 IPriced items', 'Typing the array as `IPriced[]` lets unrelated classes share one collection safely.', 'Add a third item `new Brew("Latte", 350)` inside the brackets to print three lines.'],
          ['Loop over every item in the tray through its `IPriced` contract.', 'foreach', 'item: IPriced', 'The loop only needs `item.Label()` and never has to check whether `item` is a `Brew` or `Pastry`.', 'Note that adding new `IPriced` types never forces you to edit this loop.'],
          ['Call each item’s own `Label()` method and print it.', 'Print', 'Tea: 250 / Scone', 'At runtime, C# dispatches `item.Label()` to `Brew` first and `Pastry` second—polymorphism in action.', 'Prefix the line with `"- "` to print a bulleted receipt.'],
          ['Define the `IPriced` interface contract.', 'IPriced', 'Label() -> string', 'An interface specifies *what* a type can do without dictating *how* it stores its data.', 'Add `int Cents { get; }` to the interface and watch the compiler ask both classes to supply it.'],
          ['Implement `IPriced` on `Brew` using a primary constructor.', 'Brew', 'implements IPriced', 'Primary constructor parameters (`name`, `cents`) stay available inside the class body, keeping short classes crisp.', 'Add `" hot"` inside `Brew`’s returned string to change only drink labels.'],
          ['Implement `IPriced` on `Pastry` with its own `(warm)` label format.', 'Output', 'Tea: 250\nScone (warm): 300', 'Even though `Pastry` formats text differently from `Brew`, it satisfies the exact same `IPriced` contract.', 'Change `"(warm)"` to `"(fresh)"` to update pastry labels everywhere.'],
        ],
      },
      {
        title: 'Generic methods and where constraints',
        idea: 'Writing `HighestInt` and `HighestString` duplicates the exact same comparison logic. A generic `<T>` method writes the rule once and works safely for any comparable type.',
        labels: ['Generic <T>', 'CompareTo', '350 & Tea'],
        board: ['box <T>', 'test >= 0?', 'screen 350 / Tea'],
        steps: [
          '`Highest<T>(T first, T second)` introduces a type parameter `T` that C# infers automatically from the arguments (`int` on line 3, `string` on line 4).',
          '`where T : IComparable<T>` promises the compiler that whatever type `T` becomes, it supports `.CompareTo(...)`.',
          'One helper compares `250` vs `350` to return `350`, then compares `"Latte"` vs `"Tea"` alphabetically to return `"Tea"`.',
        ],
        code: `using System;

Console.WriteLine(Highest(250, 350));
Console.WriteLine(Highest("Latte", "Tea"));

static T Highest<T>(T first, T second) where T : IComparable<T>
{
    return first.CompareTo(second) >= 0 ? first : second;
}`,
        output: '350\nTea',
        task: 'Call `Highest(2.5, 3.75)` with `double` values and see C# infer `T` as `double` automatically. Then try passing `Highest(250, "Tea")` to see type safety catch mixed types.',
        question: 'Why does `Highest<T>` need `where T : IComparable<T>`?',
        choices: ['So the compiler knows `T` has a `.CompareTo(...)` method', 'To force `T` to always be an `int`', 'To make `Highest` run on a background thread'],
        answer: 0,
        why: 'Without a constraint, `T` could be any type in C#, and most types do not have `.CompareTo`. The `where` clause guarantees `.CompareTo` exists at compile time.',
        reading: [
          'How do C# generics preserve both reuse and speed?',
          'Unlike `object`, which forces casts and loses type safety, a generic method `<T>` keeps exact types end to end: `Highest(250, 350)` returns an `int`, while `Highest("Latte", "Tea")` returns a `string`. Better yet, .NET specializes generic code for value types like `int`, avoiding boxing overhead at runtime.',
          'Both arguments to `Highest<T>(T first, T second)` must share the same `T`. Calling `Highest(250, "Tea")` fails at compile time because C# cannot unify `int` and `string` into one `T`.',
          'Do you have to write `Highest<int>(250, 350)` explicitly?',
          'No. C# type inference deduces `T` from the arguments automatically, so `Highest(250, 350)` is identical to `Highest<int>(250, 350)`.',
        ],
        experiment: [
          'Console.WriteLine(Highest(250, 350));',
          'Console.WriteLine(Highest(420, 350));',
          'When the first number is larger, `first.CompareTo(second) >= 0` is `true` and `Highest<int>` returns `first` (`420`).',
          '420\nTea',
        ],
        notes: [
          ['Import `System` for `Console` and `IComparable<T>`.', 'System', 'imported', 'Both `Console` and the `IComparable<T>` interface live in `System`.', 'Remove this line and both `Console` and `IComparable<T>` fail to compile.'],
          ['Call `Highest` with two `int` prices and print the winner.', 'Line 1', '350', 'C# infers `T` as `int`, compares `250` against `350`, and returns `350` as an `int`.', 'Pass `Highest(500, 350)` to pick the first argument instead.'],
          ['Reuse the exact same `Highest` method with two `string` drink names.', 'Line 2', 'Tea', 'C# infers `T` as `string`, and `"Tea"` sorts after `"Latte"` alphabetically.', 'Pass `Highest("Mocha", "Latte")` to return `"Mocha"`.'],
          ['Declare the generic local helper with an `IComparable<T>` constraint.', 'Highest<T>', 'where T : IComparable<T>', 'The `where` constraint tells the compiler only types supporting `.CompareTo` are allowed here.', 'Remove `where T : IComparable<T>` to see the compiler complain about `.CompareTo`.'],
          ['Open the generic method body.', 'Method body', 'scope', 'Inside this block, `first` and `second` are guaranteed to have the same type `T`.', 'Keep generic helpers short and focused on operations guaranteed by their constraints.'],
          ['Compare `first` to `second` and return whichever is greater.', 'CompareTo', 'first >= second', '`CompareTo` returns positive if `first` is greater, `0` if equal, and negative if smaller.', 'Flip `>= 0` to `<= 0` to turn `Highest` into a `Lowest` helper.'],
          ['Close the generic `Highest<T>` method.', 'Output', '350\nTea', 'Closing the local method ends the file; both calls above produced `350` and `Tea`.', 'Add a third call `Console.WriteLine(Highest(true, false));`—even `bool` implements `IComparable<bool>`!'],
        ],
      },
      {
        title: 'Pass behavior with Func and Action',
        idea: 'Sometimes a café helper should not hard-code a discount or how it logs a ticket. `Func<T, TResult>` and `Action<T>` let you pass small lambdas straight into a method.',
        labels: ['Lambda rules', 'Serve helper', 'Latte: 300'],
        board: ['pipe -50', 'machine Serve', 'screen Latte: 300'],
        steps: [
          '`Func<int, int> happyHour = cents => cents - 50;` stores a tiny lambda that takes an `int` and returns an `int`. The last type parameter of `Func` is always its return type.',
          '`Action<string> announce = msg => ...;` stores a lambda that takes a `string` and returns nothing (`void`).',
          '`Serve` accepts both delegates as parameters, applying `priceRule(cents)` and handing the formatted message to `log(...)`.',
        ],
        code: `using System;

Func<int, int> happyHour = cents => cents - 50;
Action<string> announce = msg => Console.WriteLine($"[Bar] {msg}");
Serve("Latte", 350, happyHour, announce);

void Serve(string drink, int cents, Func<int, int> priceRule, Action<string> log)
{
    log($"{drink}: {priceRule(cents)}");
}`,
        output: '[Bar] Latte: 300',
        task: 'Call `Serve` a second time passing an inline lambda `c => c * 2` for a double-size order without even storing it in a variable first.',
        question: 'In `Func<string, int, bool>`, what is the return type of the function?',
        choices: ['`string`', '`int`', '`bool`'],
        answer: 2,
        why: 'In C# `Func<...>` types, every type argument except the last is an input parameter, and the final type argument (`bool`) is always the return type.',
        reading: [
          'What is the difference between `Func` and `Action`?',
          'Both are built-in generic delegate types that hold references to methods or lambdas. Use `Func<...>` whenever the behavior computes and returns a value—the last type argument is always the return type. Use `Action<...>` when the behavior performs a side effect like logging or printing and returns `void`.',
          'Do not confuse `Func<int>` with `Action<int>`: `Func<int>` takes zero inputs and returns an `int`, whereas `Action<int>` takes one `int` input and returns nothing.',
          'Do you always have to store a lambda in a variable before passing it to `Serve`?',
          'No! You can pass lambdas inline—like `Serve("Tea", 250, c => c - 25, Console.WriteLine)`—and even pass existing methods like `Console.WriteLine` directly as an `Action<string>`.',
        ],
        experiment: [
          'Func<int, int> happyHour = cents => cents - 50;',
          'Func<int, int> happyHour = cents => cents + 25;',
          'Swapping the pricing lambda changes how `Serve` calculates the total without touching a single line inside `Serve` itself.',
          '[Bar] Latte: 375',
        ],
        notes: [
          ['Import `System` for `Func`, `Action` and `Console`.', 'System', 'imported', '`Func<...>` and `Action<...>` are built right into `System`, so no extra namespace is required.', 'Remove this line and `Func`, `Action` and `Console` will all fail to resolve.'],
          ['Store a discount rule as a `Func<int, int>` lambda.', 'happyHour', 'cents => cents - 50', '`Func<int, int>` means one `int` input and one `int` return value; `=>` separates parameters from the expression.', 'Change `cents - 50` to `cents / 2` for a half-price special.'],
          ['Store a formatted logger as an `Action<string>` lambda.', 'announce', 'prints [Bar]', '`Action<string>` accepts a `string` and returns `void`, ideal for side effects like printing.', 'Change `"[Bar]"` to `"[Pickup]"` to swap the counter banner.'],
          ['Call `Serve`, passing both behavior lambdas as arguments.', 'Serve call', '[Bar] Latte: 300', 'Passing delegates lets `Serve` stay reusable across different pricing rules and output channels.', 'Pass `Console.WriteLine` directly instead of `announce` to drop the `[Bar]` prefix.'],
          ['Declare `Serve` taking pricing and logging delegates.', 'Serve', 'Func + Action', 'Typing parameters as `Func<int, int>` and `Action<string>` keeps the method flexible and strictly type-checked.', 'Add a second call `Serve("Tea", 250, c => c, announce);` for a full-price drink.'],
          ['Open the `Serve` method body.', 'Serve body', 'scope', 'Inside `Serve`, `priceRule` and `log` can be called just like ordinary local functions.', 'Check that `Serve` never hard-codes a discount or `Console.WriteLine`.'],
          ['Compute the adjusted price and hand the message to `log`.', 'log(...)', '[Bar] Latte: 300', '`priceRule(350)` returns `300`, and `log(...)` runs `announce` with `"Latte: 300"`.', 'Call `log` twice to simulate printing both a kitchen slip and a customer receipt.'],
          ['Close the `Serve` local function.', 'Output', '[Bar] Latte: 300', 'After `Serve` finishes, the program exits with `[Bar] Latte: 300` on screen.', 'Return the calculated `int` from `Serve` if you also want the caller to track daily revenue.'],
        ],
      },
    ],
  },
  {
    title: 'Null Safety & Error Handling',
    description: 'Handle missing café notes without null crashes, recover cleanly from runtime errors, and use pattern checks that keep null safe.',
    lessons: [
      {
        title: 'Nullable types, ?. and ??',
        idea: 'A guest might leave the drink-note box blank. C# nullable annotations (`string?`) plus `?.` and `??` let you turn missing values into safe defaults without crashing.',
        labels: ['Nullable string?', '?. and ??', 'Safe fallback'],
        board: ['pointer nil', 'test ?? fallback', 'screen No special'],
        steps: [
          'The question mark in `string? note = null;` marks the variable as nullable—explicitly telling both readers and the compiler that `note` may be absent.',
          '`note?.Trim()` only calls `.Trim()` when `note` is not `null`; otherwise the whole expression evaluates to `null` instead of throwing `NullReferenceException`.',
          '`?? "No special request"` supplies a fallback whenever the left side is `null`, while `guest?.Length ?? 0` safely counts `"Ama"` as `3`.',
        ],
        code: `using System;

string? note = null;
string? guest = "Ama";
string label = note?.Trim() ?? "No special request";
int letters = guest?.Length ?? 0;
Console.WriteLine(label);
Console.WriteLine($"Guest letters: {letters}");`,
        output: 'No special request\nGuest letters: 3',
        task: 'Set `guest` to `null` as well and run the program to see `letters` drop cleanly to `0` instead of crashing.',
        question: 'What does `note?.Trim() ?? "None"` evaluate to when `note` is `null`?',
        choices: ['Throws `NullReferenceException`', '`null`', '`"None"`'],
        answer: 2,
        why: '`note?.Trim()` short-circuits to `null` safely, and then the null-coalescing operator `??` replaces that `null` with `"None"`.',
        reading: [
          'How do `?.` and `??` work together?',
          'The null-conditional operator `?.` guards member access: if the object on the left is `null`, C# skips the method or property call and evaluates to `null`. Pairing it with the null-coalescing operator `??` converts that `null` into a guaranteed non-null fallback value—so `label` becomes a plain `string` and `letters` becomes a plain `int`.',
          'Calling `note.Trim()` without `?.` when `note` is `null` throws a `NullReferenceException` at runtime. Always guard nullable values before calling methods on them.',
          'What is the difference between `??` and `??=`?',
          '`a ?? b` returns `b` when `a` is `null` without changing `a`. `a ??= b` assigns `b` into `a` only if `a` is currently `null`.',
        ],
        experiment: [
          'string? note = null;',
          'string? note = "  Oat milk  ";',
          'When `note` holds text, `note?.Trim()` runs `.Trim()` and returns `"Oat milk"`, so the `??` fallback is skipped.',
          'Oat milk\nGuest letters: 3',
        ],
        notes: [
          ['Import `System` for console output.', 'System', 'imported', 'Makes `Console.WriteLine` available for printing the results.', 'Remove this line to see `Console` become unrecognized.'],
          ['Declare a nullable string with no value yet.', 'note', 'null', 'Adding `?` signals that `null` is an expected state rather than an accident.', 'Change `null` to `"Extra hot"` to see `?.Trim()` run instead of the fallback.'],
          ['Declare a second nullable string that currently holds `"Ama"`.', 'guest', '"Ama"', 'A `string?` variable can hold either a real string or `null`.', 'Change `"Ama"` to `null` to see `letters` fall back to `0`.'],
          ['Trim `note` only if present, otherwise use a default label.', 'label', '"No special request"', '`?.` avoids crashing on `null`, and `??` guarantees `label` is always a non-null `string`.', 'Change the fallback text to `"Standard brew"` to customize blank tickets.'],
          ['Read `guest.Length` safely or fall back to `0`.', 'letters', '3', '`guest?.Length` produces a nullable `int?`, which `?? 0` turns into a regular `int`.', 'Replace `?? 0` with `?? -1` if you want to distinguish missing guests from empty names.'],
          ['Print the resolved drink note.', 'Line 1', 'No special request', 'Displays the fallback string supplied by `??` because `note` was `null`.', 'Print `note ?? "empty"` directly to compare the raw vs trimmed value.'],
          ['Print the safely computed guest name length.', 'Output', 'No special request\nGuest letters: 3', 'Because `guest` was `"Ama"`, `?.Length` returned `3` and skipped the `0` fallback.', 'Try `"  "` for `guest`—whitespace is non-null, so `.Length` will be `2` unless you trim first.'],
        ],
      },
      {
        title: 'Recover with try, catch, finally and throw',
        idea: 'When an order asks to pour zero cups, a helper can `throw` an exception to stop bad work. `try`, `catch` and `finally` let the caller recover gracefully and still clean the machine.',
        labels: ['Throw error', 'Catch safely', 'Always clean'],
        board: ['warn throw', 'machine catch', 'screen cleaned'],
        steps: [
          '`Pour(0)` checks `cups <= 0` and uses `throw new ArgumentException(...)` to signal invalid input right away.',
          'The `try` block runs `Pour(0)`, jumps straight into `catch (ArgumentException ex)` when it throws, and prints `ex.Message` instead of crashing the app.',
          'The `finally` block runs every single time—whether `Pour` succeeded or threw—guaranteeing `"Steam wand cleaned"` always appears.',
        ],
        code: `using System;

try { Console.WriteLine($"Poured {Pour(0)}"); }
catch (ArgumentException ex) { Console.WriteLine($"Error: {ex.Message}"); }
finally { Console.WriteLine("Steam wand cleaned"); }

int Pour(int cups)
{
    if (cups <= 0) throw new ArgumentException("Need at least 1 cup");
    return cups;
}`,
        output: 'Error: Need at least 1 cup\nSteam wand cleaned',
        task: 'Change `Pour(0)` to `Pour(2)` and verify that `catch` is skipped while `finally` still runs. Then try `Pour(-3)` to confirm negative orders are rejected too.',
        question: 'When does the `finally` block execute?',
        choices: ['Only when an exception is thrown', 'Only when the `try` block succeeds with no error', 'Always, whether an exception was thrown or not'],
        answer: 2,
        why: '`finally` is built for cleanup work—like closing files or wiping a steam wand—so .NET runs it on both normal and exceptional exits from `try`.',
        reading: [
          'When should you `throw` and `catch` exceptions?',
          'Throw an exception when a method cannot fulfill its contract—such as pouring zero cups or parsing corrupt data—using a specific exception type like `ArgumentException`. Catch only the exception types you know how to recover from, and put cleanup work that must never be skipped inside `finally` (or a `using` statement for disposable resources).',
          'Avoid writing a bare `catch { }` that silently swallows every exception. Always catch a specific exception type and log or handle the failure clearly.',
          'What happens if `try` throws an `InvalidOperationException`, but you only have `catch (ArgumentException)`?',
          'The `catch` block does not match, so `finally` still runs for cleanup and then the unhandled exception propagates outward.',
        ],
        experiment: [
          'Pour(0)',
          'Pour(2)',
          'With a valid count of `2`, `Pour` returns cleanly without throwing, skipping `catch` while still running `finally`.',
          'Poured 2\nSteam wand cleaned',
        ],
        notes: [
          ['Import `System` for `Console` and `ArgumentException`.', 'System', 'imported', 'Standard exception types like `ArgumentException` live directly in `System`.', 'Remove this line and both `Console` and `ArgumentException` fail to compile.'],
          ['Run `Pour(0)` inside a protected `try` block.', 'try', 'throws', 'Because `Pour(0)` throws before returning, `Console.WriteLine` inside `try` never executes.', 'Change `Pour(0)` to `Pour(3)` to see the happy path print `Poured 3`.'],
          ['Catch the `ArgumentException` and print its message.', 'catch', 'Error: Need at least 1 cup', 'Catching the specific exception type recovers gracefully instead of terminating the program with a stack trace.', 'Try printing `ex.GetType().Name` to see `"ArgumentException"`.'],
          ['Run cleanup unconditionally inside `finally`.', 'finally', 'Steam wand cleaned', 'No matter whether `try` succeeds or jumps to `catch`, `finally` always runs before moving on.', 'Verify this by testing both `Pour(0)` and `Pour(2)`—both print `"Steam wand cleaned"`.'],
          ['Declare the `Pour` helper that validates cup counts.', 'Pour', 'int -> int', 'Keeping validation at the entry of `Pour` prevents invalid states from spreading.', 'Add a second parameter `int maxCups` to reject overly large orders too.'],
          ['Open the `Pour` method body.', 'Pour body', 'scope', 'Validation happens first so the happy path below stays clean and indented flat.', 'Guard clauses at the top of methods keep error handling easy to read.'],
          ['Reject zero or negative counts by throwing `ArgumentException`.', 'throw', 'ArgumentException', '`throw` immediately unwinds to the nearest matching `catch` block with the helpful message attached.', 'Customize the message to `"Order 1 or more cups"` and watch `ex.Message` update.'],
          ['Return the valid cup count when validation passes.', 'return', 'cups', 'This line is only reachable when `cups > 0`, guaranteeing callers always receive a positive count.', 'Return `cups * 2` if you want a buy-one-get-one promotion on valid orders.'],
          ['Close the `Pour` local function.', 'Output', 'Error: Need at least 1 cup\nSteam wand cleaned', 'After `catch` and `finally` run, the program finishes cleanly with both lines printed.', 'Add another `try` call below `finally` to show the program keeps running after catching an error.'],
        ],
      },
      {
        title: 'Safe null checks with is null patterns',
        idea: 'Comparing with `== null` can be tricked if a custom type overrides the `==` operator. Modern C# uses `is null` and `is not null` patterns for crystal-clear, unbreakable null checks.',
        labels: ['Check is null', 'Check is not null', 'Safe ToUpper'],
        board: ['test is null?', 'check KOJO', 'screen Member: KOJO'],
        steps: [
          '`promo is null` checks whether `promo` holds no reference at all, choosing `"Promo: none"` when absent and `$"Promo: {promo}"` when present.',
          '`if (member is not null)` proves to both you and the C# compiler that `member` definitely points to a real `string`.',
          'Inside that branch, `member.ToUpper()` is completely safe and prints `Member: KOJO`.',
        ],
        code: `using System;

string? promo = null;
string? member = "Kojo";
Console.WriteLine(promo is null ? "Promo: none" : $"Promo: {promo}");
if (member is not null)
    Console.WriteLine($"Member: {member.ToUpper()}");`,
        output: 'Promo: none\nMember: KOJO',
        task: 'Set `member` to `null` and run the code to watch the second `Console.WriteLine` get skipped cleanly. Then add an `else` branch that prints `"Member: guest"`.',
        question: 'Why do C# developers prefer `x is null` over `x == null`?',
        choices: ['`is null` cannot be altered by a custom `==` operator overload and works cleanly with null-state analysis', '`== null` is illegal syntax in C#', '`is null` converts `null` into an empty string'],
        answer: 0,
        why: 'A class or record can overload `==`, potentially causing unexpected behavior or extra work. Pattern matching with `is null` and `is not null` always checks for true `null` directly.',
        reading: [
          'Why did C# add `is null` and `is not null` patterns?',
          'Pattern matching in C# reads almost like plain English and cannot be hijacked by user-defined `==` or `!=` operators. Even better, the compiler’s flow analysis tracks `is not null` checks and narrows the variable inside the `if` block—so calling `member.ToUpper()` produces zero nullable warnings.',
          'Remember that `is not null` checks only for `null`, not for an empty string `""` or spaces `"   "`. Use `string.IsNullOrWhiteSpace(promo)` when blank text should also count as missing.',
          'Can you bind a non-null value into a new variable with a pattern too?',
          'Yes! Writing `if (member is string name)` checks for non-null and binds the non-null string to `name` in one step.',
        ],
        experiment: [
          'string? promo = null;',
          'string? promo = "TEA10";',
          'With `"TEA10"` assigned, `promo is null` becomes `false`, taking the second branch of the conditional expression to print the promo code.',
          'Promo: TEA10\nMember: KOJO',
        ],
        notes: [
          ['Import `System` so `Console.WriteLine` is in scope.', 'System', 'imported', 'Brings `Console` into this top-level C# file.', 'Remove this import to see `Console` fail to resolve.'],
          ['Declare a nullable promo code starting as `null`.', 'promo', 'null', 'Using `string?` makes it explicit that a guest may not have a promo code.', 'Assign `"SAVE20"` here to take the non-null branch on line 5.'],
          ['Declare a nullable member name currently set to `"Kojo"`.', 'member', '"Kojo"', 'Even when initialized to a string, `string?` lets `member` later become `null`.', 'Change `"Kojo"` to `"Ama"` to print `Member: AMA`.'],
          ['Branch on `promo is null` to print either `"none"` or the code.', 'Line 1', 'Promo: none', '`is null` performs a direct null pattern check that no custom `==` operator can override.', 'Flip to `promo is not null ? $"Promo: {promo}" : "Promo: none"` for the equivalent positive check.'],
          ['Guard the next line with an `is not null` pattern check.', 'is not null', 'true ("Kojo")', 'This pattern proves `member` is non-null, letting the compiler narrow its type inside the `if` branch.', 'Set `member = null;` above to watch this entire branch get skipped safely.'],
          ['Format the proven non-null member name in uppercase.', 'Output', 'Promo: none\nMember: KOJO', 'Because the `is not null` guard already ran, calling `member.ToUpper()` cannot throw `NullReferenceException`.', 'Call `member.ToLower()` instead to print `Member: kojo`.'],
        ],
      },
    ],
  },
]
