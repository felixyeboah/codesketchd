import type {ExtraChapter} from '../more/types.ts'

export const csharpChapters1: ExtraChapter[] = [
  {
    title: 'Hello, C#!',
    description: 'Open a tiny café with .NET and C#. Print your first sign, weave values into text and see how top-level programs run.',
    lessons: [
      {
        title: 'Print your first line',
        idea: 'Plug in the glowing sign outside your café. One `Console.WriteLine` call sends your welcome message straight to the screen.',
        labels: ['Import System', 'Call WriteLine', 'Light sign'],
        board: ['page Program.cs', 'gear', 'screen Open for tea!'],
        steps: [
          'Start with `using System;` so C# knows where to find built-in tools like `Console`.',
          'Call `Console.WriteLine("Open for tea!");` with your message wrapped in double quotes.',
          'End each C# statement with a semicolon `;`, then run the program to see `Open for tea!` on the screen.',
        ],
        code: `using System;

Console.WriteLine("Open for tea!");`,
        output: 'Open for tea!',
        task: 'Change `"Open for tea!"` to your own café greeting inside double quotes and run it. Then remove the semicolon `;` for a second to see how clearly the C# compiler points to the missing punctuation.',
        question: 'Which line prints `Open for tea!` in C#?',
        choices: ['`Console.WriteLine("Open for tea!");`', '`Console.WriteLine(\'Open for tea!\');`', '`print("Open for tea!")`'],
        answer: 0,
        why: 'C# uses double quotes for strings (`"..."`), `Console.WriteLine` to print a line, and a semicolon `;` to end the statement.',
        reading: [
          'Why do we need `using System;` at the top?',
          'C# organizes its standard library into namespaces—think of them as labeled kitchen shelves. `Console` lives on the `System` shelf, so its full name is `System.Console`. Adding `using System;` at the top brings that shelf into reach so you can write the shorter `Console.WriteLine(...)` instead of spelling out `System.` every time.',
          'Use double quotes `"..."` for text strings in C#. Single quotes `\'A\'` are reserved for a single `char` character, so writing `\'Open!\'` causes a compiler error.',
          'What happens if you write two `Console.WriteLine` calls in a row?',
          'Each `WriteLine` adds a line break at the end, so the second message prints neatly on its own new line underneath the first.',
        ],
        experiment: [
          '"Open for tea!"',
          '"Fresh coffee!"',
          'Swapping the quoted string keeps valid C# syntax and updates the café sign to `Fresh coffee!`.',
          'Fresh coffee!',
        ],
        notes: [
          [
            'Bring the `System` namespace into scope so `Console` is directly available.',
            'using',
            'System in scope',
            'Declaring `using System;` explicitly guarantees this file compiles anywhere—even without project-wide implicit usings.',
            'Remove `using System;` and write `System.Console.WriteLine("Open for tea!");` instead—it prints the exact same line.',
          ],
          [
            'Send the text `"Open for tea!"` to standard output followed by a newline.',
            'Output',
            'Open for tea!',
            '`Console.WriteLine` prints the characters inside the quotes without displaying the quotation marks themselves.',
            'Duplicate this line with `"Come on in!"` underneath to print a two-line welcome sign.',
          ],
        ],
      },
      {
        title: 'Fill in text with string interpolation',
        idea: 'Hand-written order tickets blend fixed labels with changing numbers. Put `$` before a string so C# slots live values straight into the text.',
        labels: ['Store values', 'Fill slots', 'Print ticket'],
        board: ['box Matcha', 'cup 2', 'screen Order: 2 Matcha'],
        steps: [
          'Store `"Matcha"` in a `string` named `drink` and `2` in an `int` named `cups`.',
          'Start the output text with `$"..."` so curly braces `{cups}` and `{drink}` turn into live placeholders.',
          'Run `Console.WriteLine` to print the finished ticket `Order: 2 Matcha`.',
        ],
        code: `using System;

string drink = "Matcha";
int cups = 2;
Console.WriteLine($"Order: {cups} {drink}");`,
        output: 'Order: 2 Matcha',
        task: 'Change `drink` to `"Espresso"` and `cups` to `3`, then predict the ticket before running. Try putting `{cups + 1}` inside the braces to compute right inside the string.',
        question: 'What does the `$` before `$"Order: {cups} {drink}"` tell C# to do?',
        choices: ['Format the string as US dollars', 'Evaluate expressions inside `{...}` and insert their values', 'Mark the string as a comment'],
        answer: 1,
        why: 'The `$` prefix turns a regular string into an interpolated string, replacing every `{...}` hole with the formatted value of that expression.',
        reading: [
          'Why prefer `$"..."` over gluing strings with `+`?',
          'With `+`, you have to juggle spaces and quotes like `"Order: " + cups + " " + drink`, which gets messy as soon as a sentence grows. Interpolated strings let you read the whole sentence left to right in one pair of quotes while still letting the C# compiler verify every variable name inside `{...}`.',
          'If you forget the `$` prefix, C# treats `{cups}` as plain characters and literally prints `Order: {cups} {drink}`.',
          'Can you write math inside interpolation braces, like `{cups * 2}`?',
          'Yes! Any C# expression works inside `{...}`—for example `{cups * 2}` evaluates to `4` and inserts `4` into the text.',
        ],
        experiment: [
          'int cups = 2;',
          'int cups = 4;',
          'Updating `cups` automatically updates the `{cups}` slot inside the interpolated string, printing `Order: 4 Matcha`.',
          'Order: 4 Matcha',
        ],
        notes: [
          [
            'Import the `System` namespace so `Console` is ready to use.',
            'using',
            'System in scope',
            'Explicit `using` directives tell both the compiler and human readers which namespaces this file relies on.',
            'Try commenting out this line with `//`—the compiler immediately reports that `Console` does not exist in the current context.',
          ],
          [
            'Declare a `string` variable called `drink` holding `"Matcha"`.',
            'drink',
            'Matcha',
            'Storing the drink name in a variable lets you reuse it across receipts without retyping the text.',
            'Change `"Matcha"` to `"Chai"` to print a chai order instead.',
          ],
          [
            'Declare an `int` variable called `cups` holding the whole number `2`.',
            'cups',
            '2',
            '`int` stores whole numbers so you can both display the count and use it in math later.',
            'Change `2` to `5` to see the order ticket update immediately.',
          ],
          [
            'Interpolate `cups` and `drink` into one ticket line and print it.',
            'Output',
            'Order: 2 Matcha',
            'String interpolation converts `cups` to text automatically and places each value right where its braces sit.',
            'Remove the `$` before the opening quote to see the literal `{cups} {drink}` text printed instead.',
          ],
        ],
      },
      {
        title: 'Top-level statements and namespaces',
        idea: 'Modern C# skips ceremony—write statements right at the top of `Program.cs` and pull helpers like `Math.Max` from `System`.',
        labels: ['Open System', 'Pick larger', 'Print on one line'],
        board: ['folder System', 'math Max(3,5)', 'screen Top order: 5'],
        steps: [
          'Keep `using System;` at line 1 so both `Math` and `Console` are ready without extra prefixes.',
          'Call `Math.Max(3, 5)` directly at the top level—C# wraps top-level statements into a hidden entry method automatically.',
          'Use `Console.Write("Top order: ")` to stay on the same line, then finish it with `Console.WriteLine(best)`.',
        ],
        code: `using System;

int best = Math.Max(3, 5);
Console.Write("Top order: ");
Console.WriteLine(best);`,
        output: 'Top order: 5',
        task: 'Swap `Math.Max(3, 5)` for `Math.Min(3, 5)` to find the smallest order instead. Then change `Console.Write` to `Console.WriteLine` to see how the two printing methods differ.',
        question: 'How does `Console.Write` differ from `Console.WriteLine`?',
        choices: ['`Console.Write` only works with numbers', '`Console.Write` prints without starting a new line afterward', '`Console.Write` skips `using System;`'],
        answer: 1,
        why: '`Console.Write` leaves the cursor at the end of the text it printed, while `Console.WriteLine` appends a newline so the next print starts on a fresh line.',
        reading: [
          'Where did `class Program` and `static void Main` go?',
          'Older C# files wrapped every tiny script in a `Program` class and a `Main` method. Since C# 9, top-level statements let you write executable code directly in `Program.cs`, and the compiler generates that entry point behind the scenes for you. Only one file in a project can use top-level statements, keeping the starting point unmistakable.',
          'Top-level `using` directives must appear before any executable statements—putting `using System;` below `int best = ...` will not compile.',
          'What other helpers live inside `System.Math` besides `Max`?',
          '`Math.Min`, `Math.Abs`, `Math.Round`, and `Math.Sqrt` all live in `System.Math` and become immediately available once `using System;` is at the top.',
        ],
        experiment: [
          'Math.Max(3, 5)',
          'Math.Max(8, 5)',
          '`Math.Max` now sees `8` as the larger count and stores `8` in `best`, printing `Top order: 8`.',
          'Top order: 8',
        ],
        notes: [
          [
            'Import `System` so both `Math` and `Console` can be called by their short names.',
            'using',
            'System in scope',
            'Both `Math` and `Console` belong to the `System` namespace, so one `using` line unlocks both.',
            'Try calling `Math.Abs(-4)` in another line—it works with the same `using System;` import.',
          ],
          [
            'Compare `3` and `5` with `Math.Max` and store the larger number in `best`.',
            'best',
            '5',
            '`Math.Max` returns the bigger of two numbers, saving you from writing an `if` statement just to compare a pair.',
            'Change `Math.Max` to `Math.Min` to store `3` instead.',
          ],
          [
            'Print `"Top order: "` without ending the line.',
            'Write',
            'Top order: ',
            '`Console.Write` keeps the output cursor right after the trailing space so the next call continues on the same line.',
            'Change `Write` to `WriteLine` to push `5` onto a second line.',
          ],
          [
            'Print the value of `best` right after the label and finish the line.',
            'Output',
            'Top order: 5',
            'Pairing `Write` and `WriteLine` builds a single output line across multiple statements.',
            'Change `best` to `best + 1` to print `Top order: 6` without changing `best` itself.',
          ],
        ],
      },
    ],
  },
  {
    title: 'Variables & Types',
    description: 'Give every value a typed box. Let var infer types, lock constants with const, handle exact money with decimal and parse text safely.',
    lessons: [
      {
        title: 'Name and type your boxes',
        idea: 'Every order slot behind the counter has one clear job: a whole number for cups, text for the drink and a true/false switch for hot or iced.',
        labels: ['Label types', 'Fill boxes', 'Read order'],
        board: ['box 2', 'box Tea', 'screen 2 Tea (hot: True)'],
        steps: [
          'Declare `int cups = 2;` for a whole number and `string drink = "Tea";` for text.',
          'Add `bool isHot = true;`—a `bool` holds only `true` or `false`, never a number or string.',
          'Print all three values together with an interpolated string and notice C# formats `true` as `True`.',
        ],
        code: `using System;

int cups = 2;
string drink = "Tea";
bool isHot = true;
Console.WriteLine($"{cups} {drink} (hot: {isHot})");`,
        output: '2 Tea (hot: True)',
        task: 'Change `cups` to `3` and `isHot` to `false`, then run it. Try assigning `cups = "two";` to watch the C# compiler catch the type mismatch before the program runs.',
        question: 'Which variable declaration is valid in C#?',
        choices: ['`bool isHot = "true";`', '`int cups = 2;`', '`string drink = 42;`'],
        answer: 1,
        why: 'C# is statically typed: `int` expects a whole number, `bool` expects `true` or `false` without quotes, and `string` expects quoted text.',
        reading: [
          'Why does C# ask for the type before the name?',
          'Writing `int cups = 2;` puts the type up front so both you and the compiler know the exact shape of the box from the start. Because `cups` is permanently an `int`, C# can catch mistakes like `cups = "two";` at compile time and store the number efficiently in memory without extra runtime checks.',
          'In C# source code, boolean literals are lowercase (`true` and `false`), yet `Console.WriteLine` prints them capitalized (`True` and `False`) when turning them into text.',
          'Can you change the value inside `cups` later to another `int`?',
          'Yes! Ordinary variables are mutable—writing `cups = cups + 1;` updates `cups` to `3`, as long as the new value is still an `int`.',
        ],
        experiment: [
          'bool isHot = true;',
          'bool isHot = false;',
          'Switching `isHot` to `false` keeps the exact same `bool` type and updates the ticket to iced (`False`).',
          '2 Tea (hot: False)',
        ],
        notes: [
          [
            'Bring `System` into scope so `Console.WriteLine` can run.',
            'using',
            'System in scope',
            'Every C# file in this course declares its needed namespaces explicitly at the top.',
            'Add a blank line or keep it tight—C# ignores blank lines between statements.',
          ],
          [
            'Create an `int` variable named `cups` and initialize it to `2`.',
            'cups',
            '2',
            'An `int` holds whole numbers (32-bit signed integers), making it the go-to type for counts.',
            'Add `cups = cups + 1;` on the next line to see `cups` change from `2` to `3`.',
          ],
          [
            'Create a `string` variable named `drink` holding `"Tea"`.',
            'drink',
            'Tea',
            '`string` stores immutable text so drink labels stay safe and predictable.',
            'Change `"Tea"` to `"Cocoa"` to update the drink printed on the ticket.',
          ],
          [
            'Create a `bool` variable named `isHot` set to `true`.',
            'isHot',
            'True',
            'Using `bool` makes yes/no flags self-documenting and prevents typos like `"yes"` vs `"y"`.',
            'Try replacing `true` with `"true"` to see the compiler reject a `string` where a `bool` is required.',
          ],
          [
            'Format `cups`, `drink` and `isHot` into one readable order line.',
            'Output',
            '2 Tea (hot: True)',
            'C# calls `.ToString()` on each interpolated value, turning `true` into `True` automatically.',
            'Swap `{cups}` and `{drink}` to print `Tea 2 (hot: True)` instead.',
          ],
        ],
      },
      {
        title: 'Infer with var and lock const',
        idea: 'When a value makes its type obvious, `var` keeps the line clean. When a café price must never change mid-shift, `const` locks it down.',
        labels: ['Lock price', 'Infer types', 'Compute total'],
        board: ['lock 250', 'math 250*3', 'screen Total: 750c'],
        steps: [
          'Write `const int TeaCents = 250;` so the compiler bakes in `250` and forbids any code from reassigning it.',
          'Declare `var cups = 3;` and `var total = TeaCents * cups;`—C# infers `int` for both at compile time.',
          'Print the computed total `Total: 750c`.',
        ],
        code: `using System;

const int TeaCents = 250;
var cups = 3;
var total = TeaCents * cups;
Console.WriteLine($"Total: {total}c");`,
        output: 'Total: 750c',
        task: 'Try adding `TeaCents = 300;` below line 3 and watch Roslyn stop you with `CS0131`. Then try `cups = "three";` to confirm `var` is still strictly typed.',
        question: 'Does `var cups = 3;` allow you to assign `"three"` to `cups` on the next line?',
        choices: ['Yes, `var` means any type at runtime', 'No, the compiler locks `cups` to `int` from `3`', 'Only if you also add `const`'],
        answer: 1,
        why: '`var` is compile-time type inference, not dynamic typing. Once `3` gives `cups` the type `int`, it behaves identically to `int cups = 3;`.',
        reading: [
          'When should I use `var` vs an explicit type?',
          'Use `var` when the right-hand side makes the type obvious—like `var cups = 3;` or `var drink = "Tea";`—so your code stays clean and easy to scan. Write the explicit type when you want clarity at a glance (such as `decimal price = 2.50m;`) or whenever you declare a `const`, since `const` always requires an explicit type.',
          'A `const` must be known at compile time and cannot be reassigned later. C# developers usually name constants in `PascalCase` like `TeaCents`.',
          'Can you write `var total;` without an `=` value on the right?',
          'No! Because `var` infers the type from the initializer, C# requires an immediate value on the same line.',
        ],
        experiment: [
          'var cups = 3;',
          'var cups = 4;',
          'C# still infers `cups` and `total` as `int`, and four cups at 250 cents now total `1000c`.',
          'Total: 1000c',
        ],
        notes: [
          [
            'Import `System` so `Console.WriteLine` is in scope.',
            'using',
            'System in scope',
            'Keeping `using System;` explicit makes this snippet self-contained in any .NET project.',
            'Check the compiler output if you remove this line—it tells you `Console` lives in `System`.',
          ],
          [
            'Declare a compile-time constant `TeaCents` locked to `250`.',
            'TeaCents',
            '250',
            'Marking fixed values `const` prevents accidental overwrites during a busy café shift.',
            'Change `250` to `275` to raise the base tea price for every cup calculated below.',
          ],
          [
            'Declare `cups` with `var`, letting C# infer `int` from `3`.',
            'cups',
            '3',
            'Type inference saves keystrokes while keeping 100% of C#’s compile-time type checking.',
            'Replace `var` with `int`—the compiled program is completely identical.',
          ],
          [
            'Multiply `TeaCents * cups` and store the inferred `int` result in `total`.',
            'total',
            '750',
            'Because both operands are `int`, C# knows the product is also an `int` without an annotation.',
            'Add `+ 50` at the end for a pastry add-on, bringing `total` to `800`.',
          ],
          [
            'Print the formatted total in cents.',
            'Output',
            'Total: 750c',
            'Putting `c` right after `{total}` attaches the unit directly to the number with no extra space.',
            'Change `$"Total: {total}c"` to `$"Total: {cups} cups = {total}c"` to include the cup count.',
          ],
        ],
      },
      {
        title: 'Exact money with decimal and TryParse',
        idea: 'Cash registers hate rounding surprises and bad text input. Store prices in `decimal` and turn customer text into numbers safely with `int.TryParse`.',
        labels: ['Set decimal', 'Parse text', 'Print bill'],
        board: ['coins 2.75m', 'check TryParse', 'screen Bill: 8.25'],
        steps: [
          'Declare `decimal price = 2.75m;`—the `m` suffix marks an exact base-10 money literal instead of a binary `double`.',
          'Call `int.TryParse(input, out int cups)` inside `if (...)` so bad text returns `false` instead of crashing your program.',
          'When parsing succeeds, multiply `price * cups` and print the exact bill `Bill: 8.25`.',
        ],
        code: `using System;

decimal price = 2.75m;
string input = "3";
if (int.TryParse(input, out int cups)) {
    Console.WriteLine($"Bill: {price * cups}");
}`,
        output: 'Bill: 8.25',
        task: 'Change `input` to `"abc"` and run the program—notice it stays silent instead of crashing! Then add an `else` branch printing `"Enter a whole number"` to handle bad input.',
        question: 'Why does C# recommend `decimal` (with `m`) over `double` for money?',
        choices: ['`decimal` avoids binary floating-point rounding drift in base-10 currency', '`double` cannot store numbers with a decimal point', '`decimal` runs without `using System;`'],
        answer: 0,
        why: '`double` stores numbers in binary, where values like `0.1 + 0.2` drift slightly. `decimal` stores base-10 digits exactly so currency math stays penny-accurate.',
        reading: [
          'How does `out int cups` work inside `int.TryParse`?',
          'Normally a method returns just one value, but parsing needs two answers: did it succeed (`true` or `false`), and if so, what is the parsed number? `int.TryParse` returns the `bool` directly and fills the `out int cups` variable for you. Checking it in an `if` guarantees you only use `cups` when the text really held a valid integer.',
          'Forgetting the `m` suffix in `decimal price = 2.75;` fails to compile (`CS0664`), because `2.75` alone is a `double`. Add `m` (think “money”) to make it a `decimal`.',
          'What happens if you use `int.Parse("three")` instead of `int.TryParse`?',
          '`int.Parse` throws a `FormatException` and crashes unless caught, whereas `int.TryParse` calmly returns `false` and sets `cups` to `0`.',
        ],
        experiment: [
          'string input = "3";',
          'string input = "4";',
          '`int.TryParse` reads `"4"` into `cups`, and exact `decimal` multiplication preserves two decimal places (`11.00`).',
          'Bill: 11.00',
        ],
        notes: [
          [
            'Import `System` so `Console` and core types are directly available.',
            'using',
            'System in scope',
            '`decimal`, `int`, and `string` are C# keywords backed by `System` types, and `Console` needs this import.',
            'Leave `using System;` at the top so `Console.WriteLine` resolves cleanly.',
          ],
          [
            'Store the exact cup price `2.75` as a `decimal` using the `m` suffix.',
            'price',
            '2.75',
            '`decimal` keeps exact base-10 digits (including trailing cents), avoiding binary rounding surprises.',
            'Remove the `m` after `2.75` to see C# prevent an accidental `double`-to-`decimal` assignment.',
          ],
          [
            'Hold raw text input `"3"` as a `string`, just like data from a keyboard or web form.',
            'input',
            '3 (text)',
            'External input always arrives as text first and must be converted before doing arithmetic.',
            'Change `"3"` to `"five"` to see `TryParse` safely skip the `if` block without throwing.',
          ],
          [
            'Attempt to parse `input` into a new `int` variable `cups` and enter the block if it succeeds.',
            'cups',
            '3 (True)',
            '`int.TryParse` returns `true` for valid digits and fills `cups` via `out`, avoiding exceptions.',
            'Add `else { Console.WriteLine("Invalid"); }` after the closing brace to report bad input.',
          ],
          [
            'Multiply exact `decimal` price by `cups` and print the formatted bill.',
            'Bill',
            'Bill: 8.25',
            'C# automatically promotes `int` (`cups`) to `decimal` when multiplying by a `decimal`, keeping exact precision.',
            'Change `price * cups` to `price * cups + 0.50m` to include a fifty-cent cup deposit.',
          ],
          [
            'Close the `if` block after printing the bill.',
            'Output',
            'Bill: 8.25',
            'Everything inside the braces ran because `int.TryParse` returned `true`.',
            'Print `cups` on a new line below this brace—C# keeps `out` variables declared in the `if` header in scope too.',
          ],
        ],
      },
    ],
  },
  {
    title: 'Decisions & Pattern Matching',
    description: 'Teach your register to choose. Compare booleans with if/else, return values from switch expressions and match ranges with patterns.',
    lessons: [
      {
        title: 'Branch with if, else and bool',
        idea: 'Orders of three or more cups earn a bulk discount. Test a `bool` comparison with `if` and `else` so the register prints the right deal.',
        labels: ['Check cups', 'Pick branch', 'Print deal'],
        board: ['test cups >= 3', 'check True', 'screen Bulk discount!'],
        steps: [
          'Compute `bool getsDeal = cups >= 3;` so the condition has a clear name before the `if`.',
          'Write `if (getsDeal)` to run the discount line when the condition is `true`.',
          'Add `else` to handle every other order with `"Regular price"`.',
        ],
        code: `using System;

int cups = 4;
bool getsDeal = cups >= 3;
if (getsDeal) {
    Console.WriteLine("Bulk discount!");
} else {
    Console.WriteLine("Regular price");
}`,
        output: 'Bulk discount!',
        task: 'Change `cups` to `3` to check the boundary condition (`>=`), then change `>=` to `>` and run again to see how strict comparison behaves at `3`.',
        question: 'In C#, what type must the condition inside `if (...)` evaluate to?',
        choices: ['Any `int` where non-zero means true', 'Strictly a `bool` (`true` or `false`)', 'Any non-empty `string`'],
        answer: 1,
        why: 'Unlike JavaScript or C, C# does not have truthy numbers or strings—`if (...)` strictly requires a `bool` expression.',
        reading: [
          'Why is C# strict about `bool` inside `if`?',
          'In some languages, writing `if (cups = 3)` by mistake assigns `3` instead of comparing and quietly counts as true. Because C# requires a real `bool` inside `if (...)`, accidental assignment bugs and vague “truthy” values are caught immediately at compile time. Always use `==` for equality and `!=`, `<`, `<=`, `>`, `>=` for comparisons.',
          'Naming a comparison like `bool getsDeal = cups >= 3;` makes complex rules read like plain English when you revisit the file next month.',
          'Can you combine two `bool` checks in one `if`?',
          'Yes! Use `&&` (both must be true), `||` (at least one must be true), and `!` (flip true to false), like `if (cups >= 3 && isOpen)`.',
        ],
        experiment: [
          'int cups = 4;',
          'int cups = 2;',
          'With `2` cups, `cups >= 3` evaluates to `false`, so C# skips the `if` block and runs the `else` branch.',
          'Regular price',
        ],
        notes: [
          [
            'Import `System` so `Console.WriteLine` is available.',
            'using',
            'System in scope',
            'Every branch below uses `Console.WriteLine` from `System`.',
            'Keep this line first so all types in `System` resolve cleanly.',
          ],
          [
            'Set the order size `cups` to `4`.',
            'cups',
            '4',
            'This starting number drives the comparison on the very next line.',
            'Change `4` to `1` to test the non-discount path.',
          ],
          [
            'Evaluate `cups >= 3` and store the resulting `bool` in `getsDeal`.',
            'getsDeal',
            'True',
            'Because `4 >= 3` is true, `getsDeal` holds `true` and gives the condition a clear domain name.',
            'Change `>=` to `==` so only an exact order of `3` cups qualifies.',
          ],
          [
            'Test `getsDeal`; since it is `true`, enter the `if` block.',
            'if',
            'True branch',
            'C# executes only one of the two branches—never both.',
            'Negate the check with `if (!getsDeal)` to invert which branch runs.',
          ],
          [
            'Print `"Bulk discount!"` when the customer qualifies.',
            'Branch',
            'Bulk discount!',
            'This line runs only when `getsDeal` is `true`.',
            'Include the cup count with `Console.WriteLine($"Bulk discount on {cups} cups!");`.',
          ],
          [
            'Close the `if` block and declare the `else` fallback branch.',
            'else',
            'skipped',
            'Because the `if` branch already ran, C# skips straight past the `else` block.',
            'Add `else if (cups == 2)` before `else` to introduce a middle tier.',
          ],
          [
            'Fallback print statement for orders under three cups (skipped when `cups` is `4`).',
            'Fallback',
            'skipped',
            'The compiler still type-checks this branch even when it does not execute on this run.',
            'Set `cups = 2` above so this fallback line runs instead.',
          ],
          [
            'Close the `else` block and finish the decision.',
            'Output',
            'Bulk discount!',
            'After either branch completes, execution continues right after this closing brace.',
            'Add `Console.WriteLine("Thank you!");` below this line so both branches share a closing message.',
          ],
        ],
      },
      {
        title: 'Return values with switch expressions',
        idea: 'Skip long chains of `if / else if` when mapping one value to another. A `switch` expression matches cases with `=>` and hands back a result directly.',
        labels: ['Inspect size', 'Match arm', 'Print price'],
        board: ['test size', 'groups =>', 'screen large: 350c'],
        steps: [
          'Put the value to inspect before the keyword: `int cents = size switch { ... };`.',
          'List each pattern followed by `=>` and its result, separated by commas.',
          'Finish with the discard arm `_ => 300` so any unexpected size still gets a safe default price.',
        ],
        code: `using System;

string size = "large";
int cents = size switch {
    "small" => 250,
    "large" => 350,
    _ => 300
};
Console.WriteLine($"{size}: {cents}c");`,
        output: 'large: 350c',
        task: 'Add a `"jumbo" => 450,` arm before `_ => 300` and set `size` to `"jumbo"`. Notice how compact and readable the whole price table stays.',
        question: 'What does `_ => 300` mean inside a C# `switch` expression?',
        choices: ['Skip the next case', 'Match any remaining value as the fallback arm', 'Subtract 300 from the price'],
        answer: 1,
        why: 'The underscore `_` is the discard pattern. Placed last, it catches every value that did not match an earlier arm so the `switch` expression always produces a value.',
        reading: [
          'How is a `switch` expression different from a classic `switch` statement?',
          'A classic `switch` statement uses `case:`, `break;`, and assigns to a variable inside each branch. A C# `switch` expression evaluates directly to a single value (`int cents = size switch { ... };`), has no `break;` boilerplate, and warns you at compile time if your arms might miss a case.',
          'Every arm in a `switch` expression ends with a comma (not a semicolon), and the whole expression ends with `};` after the closing brace.',
          'What happens if you omit `_ => 300` and `size` is `"medium"`?',
          'The compiler warns that the switch is not exhaustive, and at runtime passing `"medium"` throws `SwitchExpressionException`.',
        ],
        experiment: [
          'string size = "large";',
          'string size = "medium";',
          '`"medium"` does not match `"small"` or `"large"`, so the discard arm `_ => 300` supplies the standard 300c price.',
          'medium: 300c',
        ],
        notes: [
          [
            'Import `System` so `Console.WriteLine` is ready.',
            'using',
            'System in scope',
            'Keeping `using System;` at line 1 ensures the program compiles with zero hidden dependencies.',
            'Keep this import at the top whenever you use `Console`.',
          ],
          [
            'Store the requested cup size `"large"` in `size`.',
            'size',
            'large',
            'This value is inspected by the `switch` expression on the next line.',
            'Change `"large"` to `"small"` to hit the first arm and print `250c`.',
          ],
          [
            'Start a `switch` expression on `size` whose matched value will initialize `cents`.',
            'switch',
            'matching "large"',
            'Because `switch` is an expression here, `cents` is guaranteed to receive a single `int` directly.',
            'Replace `int` with `var`—C# infers `int` because every arm returns an `int`.',
          ],
          [
            'First arm: match `"small"` and return `250` (not matched for `"large"`).',
            'arm 1',
            'no match',
            'C# checks arms from top to bottom and stops at the very first match.',
            'Change `250` to `225` to discount small cups.',
          ],
          [
            'Second arm: `"large"` matches, producing `350` for `cents`.',
            'cents',
            '350',
            'Once this arm matches, C# skips all remaining arms—no `break;` keyword needed.',
            'Change `350` to `375` to update the large cup price.',
          ],
          [
            'Discard arm `_` catches any other string and returns `300`.',
            'fallback',
            '300 (backup)',
            'Including `_` guarantees the expression handles unknown inputs safely without throwing.',
            'Set `size = "tall"` above to watch this fallback arm return `300`.',
          ],
          [
            'Close the `switch` expression and end the `cents` declaration with `;`.',
            'cents',
            '350',
            'Because the `switch` is part of a variable assignment, the closing brace needs a trailing semicolon.',
            'Remove the semicolon after `}` to see the syntax error reminding you the assignment statement is unfinished.',
          ],
          [
            'Print the chosen size alongside its matched price in cents.',
            'Output',
            'large: 350c',
            'Interpolating both `size` and `cents` confirms which arm the `switch` expression picked.',
            'Change `cents` inside the string to `cents / 100m` to display dollars instead of cents.',
          ],
        ],
      },
      {
        title: 'Match ranges with and, or, when',
        idea: 'Real café pricing uses ranges and perks, not just exact strings. Combine relational patterns with `and`, `or`, and a `when` guard right inside `switch`.',
        labels: ['Check range', 'Test when guard', 'Print tier'],
        board: ['test 6 & VIP', 'groups when', 'screen VIP bulk'],
        steps: [
          'Write relational range patterns like `>= 1 and <= 3` and alternatives like `4 or 5` without repeating the variable name.',
          'Add a `when isMember` guard onto `>= 6` so an extra boolean condition refines the pattern.',
          'Keep `_ => "Bulk"` last so non-members with 6+ cups still fall cleanly into the standard bulk tier.',
        ],
        code: `using System;

int cups = 6;
bool isMember = true;
string tier = cups switch {
    >= 1 and <= 3 => "Regular",
    4 or 5 => "Group",
    >= 6 when isMember => "VIP bulk",
    _ => "Bulk"
};
Console.WriteLine(tier);`,
        output: 'VIP bulk',
        task: 'Test all four arms by changing `cups` to `2`, `5`, and `6` (with `isMember` both `true` and `false`). Notice how cleanly each arm reads aloud.',
        question: 'Why does `>= 6 when isMember` have to appear BEFORE `_ => "Bulk"`?',
        choices: ['`when` only works on line 3', '`_` matches everything, so any arm placed after `_` is unreachable', '`and` must always come after `when`'],
        answer: 1,
        why: 'Pattern arms are checked top to bottom. Because `_` matches every possible value, more specific patterns must always come before `_`.',
        reading: [
          'Why write `and` / `or` instead of `&&` / `||` inside patterns?',
          'Inside C# patterns, `and`, `or`, and `not` are pattern combinators that operate on the value being matched (`cups`) without forcing you to repeat `cups >= 1 && cups <= 3`. Meanwhile, `when` introduces an ordinary boolean expression where you can check other variables like `isMember`.',
          'Watch arm order carefully! If you put `>= 6 => "Bulk"` above `>= 6 when isMember => "VIP bulk"`, the simpler arm swallows `6` first and the compiler flags the VIP arm as unreachable.',
          'How would you match any cup count that is zero or negative?',
          'Add `<= 0 => "None",` as the first arm—relational patterns support `<`, `<=`, `>`, and `>=` against constants.',
        ],
        experiment: [
          'bool isMember = true;',
          'bool isMember = false;',
          'With `isMember` set to `false`, the `when isMember` guard fails for `6` cups, so the switch falls through to `_ => "Bulk"`.',
          'Bulk',
        ],
        notes: [
          [
            'Import `System` so `Console.WriteLine` is in scope.',
            'using',
            'System in scope',
            'Explicit `using System;` keeps the file runnable on any .NET 10 setup.',
            'Keep `using` directives at the top of the file before any top-level statements.',
          ],
          [
            'Set the customer’s cup count `cups` to `6`.',
            'cups',
            '6',
            'This integer is matched against every relational pattern in the `switch` below.',
            'Change `6` to `4` to land on the `4 or 5` arm.',
          ],
          [
            'Record whether the customer is a café loyalty member (`true`).',
            'isMember',
            'True',
            'The `when` guard checks this separate boolean alongside the cup count.',
            'Change `true` to `false` to see the VIP guard reject the order.',
          ],
          [
            'Begin a pattern-matching `switch` expression over `cups` to compute `tier`.',
            'switch',
            'matching 6',
            'Pattern matching keeps multi-tier business rules compact and easy to audit.',
            'Swap `string` for `var`—C# still infers `string` from the arm values.',
          ],
          [
            'Match `1`, `2`, or `3` using a combined relational range (`>= 1 and <= 3`).',
            'arm 1',
            'no match',
            '`and` requires both bounds to hold on `cups` without repeating the variable name.',
            'Change `<= 3` to `<= 2` to make `3` cups fall into a higher tier.',
          ],
          [
            'Match either `4` or `5` using the `or` pattern combinator.',
            'arm 2',
            'no match',
            '`or` lets several discrete values share a single result cleanly.',
            'Extend this arm to `4 or 5 or 6`—notice how C# warns if a later arm becomes shadowed.',
          ],
          [
            'Match `>= 6` only when `isMember` is `true`, producing `"VIP bulk"`.',
            'tier',
            'VIP bulk',
            'Both the relational check (`6 >= 6`) and the `when isMember` guard pass, selecting this arm.',
            'Change `>= 6` to `>= 10` so `6` cups falls through to `"Bulk"` instead.',
          ],
          [
            'Catch every remaining case (including non-members with 6+ cups) as `"Bulk"`.',
            'fallback',
            'Bulk (backup)',
            'The discard arm guarantees `tier` always gets a valid string.',
            'Add a `<= 0 => "None",` arm at the top so zero cups never gets labeled `"Bulk"`.',
          ],
          [
            'Close the `switch` expression and assign `"VIP bulk"` to `tier`.',
            'tier',
            'VIP bulk',
            'The trailing semicolon completes the `string tier = ...;` statement.',
            'Check that every arm ends with a comma except the last one (though trailing commas are allowed too).',
          ],
          [
            'Print the matched pricing tier.',
            'Output',
            'VIP bulk',
            'Printing `tier` confirms both the range pattern and the `when` guard worked together.',
            'Print `Console.WriteLine($"{cups} cups: {tier}");` to show the input alongside the tier.',
          ],
        ],
      },
    ],
  },
  {
    title: 'Loops & Methods',
    description: 'Repeat café tasks without copy-pasting. Count with for and while, walk arrays with foreach and package reusable logic in local methods.',
    lessons: [
      {
        title: 'Count with for and while loops',
        idea: 'Call out ready tables in order, then clear dirty mugs until the sink is empty. Use `for` when you know the count and `while` when you loop until a condition flips.',
        labels: ['Count tables', 'Drain mugs', 'Print summary'],
        board: ['loop for 1..2', 'loop while > 0', 'screen Mugs left: 0'],
        steps: [
          'Write `for (int table = 1; table <= 2; table++)` to initialize, test, and increment a counter in one header.',
          'Start `mugs` at `2` and loop `while (mugs > 0)` to decrement `mugs--` until none remain.',
          'Print `Mugs left: 0` after the `while` loop finishes.',
        ],
        code: `using System;

for (int table = 1; table <= 2; table++) {
    Console.WriteLine($"Table {table} ready");
}
int mugs = 2;
while (mugs > 0) {
    mugs--;
}
Console.WriteLine($"Mugs left: {mugs}");`,
        output: 'Table 1 ready\nTable 2 ready\nMugs left: 0',
        task: 'Change `table <= 2` to `table < 2` to see the classic off-by-one difference between `<` and `<=`. Then change `mugs` to `5` and print `mugs` inside the `while` loop to watch it count down.',
        question: 'When is a `while` loop usually a better fit than a `for` loop?',
        choices: ['When you know the exact start and end count up front', 'When you want to repeat until a condition becomes `false`', 'When you only want the code to run zero times'],
        answer: 1,
        why: 'A `for` loop bundles a counter’s start, limit, and step in one header; a `while` loop shines when you keep working until some state (like `mugs > 0`) changes.',
        reading: [
          'What do the three parts of `for (int table = 1; table <= 2; table++)` do?',
          'First, `int table = 1` runs once before the loop starts. Second, `table <= 2` is checked before every turn—if it is `true`, the body runs; if `false`, the loop exits. Third, `table++` runs after each turn to add 1 before checking the condition again. Keeping all three pieces together makes counting bugs easy to spot.',
          'Every `while` loop must move toward making its condition `false`. Forgetting `mugs--;` inside `while (mugs > 0)` creates an infinite loop that never finishes!',
          'Can you access `table` after the `for` loop ends?',
          'No! Because `int table = 1` was declared inside the `for` header, `table` lives only inside that loop’s scope.',
        ],
        experiment: [
          'table <= 2',
          'table <= 3',
          'Raising the upper bound to `3` adds one more turn to the `for` loop, announcing Table 3 before clearing the mugs.',
          'Table 1 ready\nTable 2 ready\nTable 3 ready\nMugs left: 0',
        ],
        notes: [
          [
            'Import `System` so `Console.WriteLine` is available inside and after the loops.',
            'using',
            'System in scope',
            'One `using System;` covers every statement in the file.',
            'Keep imports at line 1 above any loop or declaration.',
          ],
          [
            'Start a `for` loop with `table` counting from `1` through `2` inclusive.',
            'for',
            'table = 1, 2',
            'Using `<= 2` includes table `2` itself, running the body exactly twice.',
            'Change `table++` to `table += 2` and `<= 5` to call only odd-numbered tables (`1`, `3`, `5`).',
          ],
          [
            'Announce the current table number on each turn of the `for` loop.',
            'Loop out',
            'Table 1, 2 ready',
            'Interpolating `{table}` prints a fresh number on every iteration without duplicating code.',
            'Change `"ready"` to `"served"` to update every announcement in one place.',
          ],
          [
            'Close the `for` loop body; after `table` reaches `3`, `table <= 2` is `false` and the loop exits.',
            'for end',
            '2 turns done',
            'Once the loop finishes, `table` goes out of scope so you can reuse that name later if needed.',
            'Add a second print line inside the braces before `}` to run two actions per table.',
          ],
          [
            'Set `mugs` to `2` before entering the `while` loop.',
            'mugs',
            '2',
            'Unlike a `for` loop, a `while` loop expects its state variable to be initialized beforehand.',
            'Change `2` to `0`—the `while` condition is immediately `false`, so its body runs zero times.',
          ],
          [
            'Keep looping as long as `mugs > 0` remains `true`.',
            'while',
            'mugs > 0',
            'The condition is tested before every iteration, protecting against negative counts.',
            'Change `>` to `>= 1`—it expresses the exact same stopping rule.',
          ],
          [
            'Subtract `1` from `mugs` on each turn so the loop makes progress toward `0`.',
            'mugs',
            '2 -> 1 -> 0',
            'Updating the condition’s variable inside the loop guarantees the `while` loop terminates.',
            'Add `Console.WriteLine($"Washing mug {mugs}");` right above `mugs--;` to watch each wash.',
          ],
          [
            'Close the `while` loop; once `mugs` hits `0`, `0 > 0` is `false` and execution moves on.',
            'while end',
            'mugs = 0',
            'At this point, you know with certainty that `mugs` is no longer greater than `0`.',
            'Try replacing `while` with `do { ... } while (mugs > 0);` when you always want at least one turn.',
          ],
          [
            'Print the remaining mug count after the `while` loop completes.',
            'Output',
            'Table 1 ready\nTable 2 ready\nMugs left: 0',
            'All three lines of output now appear in order: the two `for` turns followed by the final `while` summary.',
            'Change `mugs` back to `3` and stop at `while (mugs > 1)` to see `Mugs left: 1`.',
          ],
        ],
      },
      {
        title: 'Walk collections with foreach',
        idea: 'When you have a tray of drinks in an array, you do not need manual index numbers. `foreach` hands you each item in order from first to last.',
        labels: ['Hold menu', 'Visit each cup', 'Show total'],
        board: ['array 3 drinks', 'loop foreach', 'screen Total: 3'],
        steps: [
          'Create an array with a C# collection expression: `string[] drinks = ["Tea", "Latte", "Chai"];`.',
          'Loop with `foreach (string drink in drinks)` so C# visits `"Tea"`, `"Latte"`, and `"Chai"` in turn without index math.',
          'Increment `total++` on each cup and print `Total: 3` once the tray is finished.',
        ],
        code: `using System;

string[] drinks = ["Tea", "Latte", "Chai"];
int total = 0;
foreach (string drink in drinks) {
    total++;
    Console.WriteLine($"Pour {drink}");
}
Console.WriteLine($"Total: {total}");`,
        output: 'Pour Tea\nPour Latte\nPour Chai\nTotal: 3',
        task: 'Add `"Mocha"` to the `drinks` array and run it—notice the `foreach` loop and `Total` both adjust automatically without changing a single loop limit.',
        question: 'Why is `foreach` safer than a manual `for` index loop when you just want every item?',
        choices: ['`foreach` skips empty strings automatically', 'You cannot accidentally step past the end of the array with an off-by-one index', '`foreach` runs every item in random order'],
        answer: 1,
        why: '`foreach` automatically starts at the first element and stops after the last one, eliminating index-out-of-range mistakes.',
        reading: [
          'What is the `["Tea", "Latte", "Chai"]` syntax?',
          'Modern C# (C# 12 and .NET 10) supports collection expressions using square brackets `[...]`. Writing `string[] drinks = ["Tea", "Latte", "Chai"];` creates a strongly typed array of three strings with clean, minimal punctuation. The exact same `foreach` loop works on arrays, `List<T>`, and LINQ queries alike.',
          'Inside `foreach (string drink in drinks)`, the loop variable `drink` is read-only—you cannot reassign `drink = "Water";` to overwrite the array slot. Use a `for` loop with an index when you need to replace elements in place.',
          'Can you use `var` in a `foreach` header, like `foreach (var drink in drinks)`?',
          'Yes! Since `drinks` is a `string[]`, C# infers `drink` as `string` automatically.',
        ],
        experiment: [
          '["Tea", "Latte", "Chai"]',
          '["Tea", "Chai"]',
          'Removing `"Latte"` shrinks the array to two drinks, so `foreach` runs twice and `total` finishes at `2`.',
          'Pour Tea\nPour Chai\nTotal: 2',
        ],
        notes: [
          [
            'Import `System` so `Console.WriteLine` is in scope.',
            'using',
            'System in scope',
            'Arrays and `foreach` are built right into C#, while `Console` comes from `System`.',
            'Keep `using System;` at line 1 so printing works out of the box.',
          ],
          [
            'Create a `string[]` array holding three drink names using a collection expression.',
            'drinks',
            '3 items',
            'Every element in a `string[]` is guaranteed to be a `string`, checked at compile time.',
            'Add `"Espresso"` inside the brackets to pour a fourth drink.',
          ],
          [
            'Initialize `total` to `0` so we can count each drink as we pour it.',
            'total',
            '0',
            'Starting the counter outside the loop ensures its value survives after the loop ends.',
            'Remove `total` and print `drinks.Length` at the end for an even shorter count.',
          ],
          [
            'Walk every element of `drinks` in order, binding the current item to `drink`.',
            'foreach',
            'Tea, Latte, Chai',
            '`foreach` handles the start and end bounds for you, preventing off-by-one array errors.',
            'Replace `string drink` with `var drink`—C# infers `string` from `string[]`.',
          ],
          [
            'Increment `total` by `1` for each drink visited.',
            'total',
            '1 -> 2 -> 3',
            'By the end of the loop, `total` equals the number of items poured.',
            'Use `if (drink != "Latte") total++;` to count only non-milk drinks.',
          ],
          [
            'Print a pour line for the current drink.',
            'Pour',
            'Pour Tea / Latte / Chai',
            'Each turn of `foreach` substitutes the next element into `{drink}`.',
            'Include the running count with `Console.WriteLine($"{total}. Pour {drink}");`.',
          ],
          [
            'Close the `foreach` loop once every item in `drinks` has been visited.',
            'foreach end',
            '3 poured',
            'Execution resumes on the next line right after the last drink finishes.',
            'Add `if (drink == "Latte") break;` before the print to stop the loop early.',
          ],
          [
            'Print the final count of poured drinks.',
            'Output',
            'Pour Tea\nPour Latte\nPour Chai\nTotal: 3',
            'Because `total` was declared before `foreach`, its final count (`3`) is ready to print here.',
            'Change `$"Total: {total}"` to `$"Done: {total} drinks"` to customize the summary line.',
          ],
        ],
      },
      {
        title: 'Local methods and expression bodies',
        idea: 'Give a repeated recipe its own name so your main script stays clear. Write a block local method for multi-step work, or a one-line `=>` expression body for crisp calculations.',
        labels: ['Define method', 'Shorten with =>', 'Print receipt'],
        board: ['machine Label', 'pipe =>', 'screen 2x Tea = 500c'],
        steps: [
          'Define `string Label(string drink, int cups)` with a return type, parameter types, and a `return` statement.',
          'Write a one-line expression-bodied method `int Total(int cents, int cups) => cents * cups;`—no braces or `return` keyword needed.',
          'Call both methods inside `Console.WriteLine` to print `2x Tea = 500c`.',
        ],
        code: `using System;

string Label(string drink, int cups) {
    return $"{cups}x {drink}";
}
int Total(int cents, int cups) => cents * cups;

Console.WriteLine($"{Label("Tea", 2)} = {Total(250, 2)}c");`,
        output: '2x Tea = 500c',
        task: 'Rewrite `Label` as a one-line `=>` expression body just like `Total`, and run it to confirm the output stays identical. Then call `Label("Latte", 3)` on a second `Console.WriteLine`.',
        question: 'In `int Total(int cents, int cups) => cents * cups;`, what does `=>` do?',
        choices: ['Checks whether `cups` is greater than or equal to `cents`', 'Returns the result of the single expression `cents * cups` as the method body', 'Converts `cents` into a `string`'],
        answer: 1,
        why: 'An expression-bodied method uses `=>` as shorthand for `{ return ...; }` when the entire method is one clean expression.',
        reading: [
          'What is a local method in top-level C#?',
          'Inside a top-level `Program.cs`, any method you write—like `Label` or `Total`—is a local function belonging to the program’s entry point. You specify the return type on the left (`string` or `int`), the method name in `PascalCase`, and every parameter’s type in parentheses. If a method performs work without returning a value, its return type is `void`.',
          'Every path through a non-`void` C# method must return a value of the declared type. Leaving out `return` triggers compiler error `CS0161` right away.',
          'Do `=>` expression-bodied methods run any differently than `{ return ...; }` methods?',
          'No—they compile to the exact same machine code. `=>` is purely cleaner syntax for concise, single-expression methods.',
        ],
        experiment: [
          '250',
          '300',
          'Passing `300` cents per cup into `Total(300, 2)` returns `600`, updating the receipt line to `2x Tea = 600c`.',
          '2x Tea = 600c',
        ],
        notes: [
          [
            'Import `System` so `Console.WriteLine` is available at the bottom.',
            'using',
            'System in scope',
            'Explicit imports keep top-level programs portable across every .NET environment.',
            'Keep `using System;` above your local methods and statements.',
          ],
          [
            'Declare a local method `Label` taking a `string` and an `int` and returning a `string`.',
            'Label',
            'method defined',
            'Typing both parameters and the return value lets C# catch wrong-order arguments like `Label(2, "Tea")` before running.',
            'Try calling `Label(2, "Tea")` on the last line to see the compiler catch the swapped argument types.',
          ],
          [
            'Build and return the formatted label such as `"2x Tea"`.',
            'return',
            '"2x Tea"',
            '`return` sends the formatted string straight back to whichever line called `Label`.',
            'Change `$"{cups}x {drink}"` to `$"{cups} {drink}"` to drop the `x`.',
          ],
          [
            'Close the `Label` method body.',
            'Label end',
            'ready to call',
            'Defining the method does not run it yet—its body executes only when called below.',
            'Rewrite lines 3–5 on one line as `string Label(string drink, int cups) => $"{cups}x {drink}";`.',
          ],
          [
            'Define an expression-bodied method `Total` that multiplies `cents * cups` and returns the `int`.',
            'Total',
            'cents * cups',
            'The `=>` arrow replaces `{ return ...; }`, keeping short helper calculations crisp and readable.',
            'Add a 50c cup fee by changing `cents * cups` to `cents * cups + 50`.',
          ],
          [
            'Call `Label("Tea", 2)` and `Total(250, 2)` inside an interpolated string and print the receipt.',
            'Output',
            '2x Tea = 500c',
            'Both methods return values that slot directly into `{...}`, keeping the final print line clean and expressive.',
            'Add a second line calling `Label("Chai", 3)` and `Total(300, 3)` to reuse both helpers.',
          ],
        ],
      },
    ],
  },
]
