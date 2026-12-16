import type {ExtraChapter} from '../more/types.ts'

export const cppChapters1: ExtraChapter[] = [
  {
    title: 'Hello, C++!',
    description: 'Open a tiny café with modern C++23. Print your first sign, stream text and numbers onto order tickets, and lock in values with const and auto.',
    lessons: [
      {
        title: 'Print your first line',
        idea: 'Plug in the glowing sign outside your café. Every C++ program starts inside `int main()`, and `std::cout` streams your greeting straight to the screen.',
        labels: ['Include iostream', 'Enter main', 'Stream sign'],
        board: ['page main.cpp', 'gear', 'screen Open for tea!'],
        steps: [
          'Add `#include <iostream>` at the top so C++ brings in its standard input/output stream tools.',
          'Define `int main() { ... }`—the required entry point where every C++ executable begins running.',
          'Stream `"Open for tea!\\n"` into `std::cout` with `<<`, then `return 0;` to report a clean exit.',
        ],
        code: `#include <iostream>

int main() {
  std::cout << "Open for tea!\\n";
  return 0;
}`,
        output: 'Open for tea!',
        task: 'Change `"Open for tea!\\n"` to your own café greeting and run it. Then remove the semicolon `;` after the `std::cout` line for a moment to see how the GCC compiler reports the missing punctuation.',
        question: 'Where does execution always begin in a standard C++ program?',
        choices: ['Inside `int main()`', 'At `#include <iostream>`', 'At the first `std::cout` line anywhere in the file'],
        answer: 0,
        why: 'Every C++ program starts running at `int main()`, and `#include <iostream>` is a preprocessor directive that brings in declarations before compilation.',
        reading: [
          'Why does `std::cout` have `std::` in front of it?',
          'C++ places its standard library tools inside the `std` namespace so they never collide with names you invent yourself. Writing `std::cout` means "the `cout` stream from the standard library." The `<<` operator pushes characters into that output stream, much like sliding an order slip onto a counter rail.',
          'Forgetting `#include <iostream>` or misspelling `std::cout` causes a compile-time error because C++ never guesses where undeclared symbols live.',
          'What does `\\n` at the end of `"Open for tea!\\n"` do?',
          'It writes a newline character so the cursor moves to the next line—without `\\n`, the next `std::cout` statement would print right against the exclamation mark.',
        ],
        experiment: [
          '"Open for tea!\\n"',
          '"Fresh coffee!\\n"',
          'Swapping the quoted string keeps valid C++ syntax and updates the café sign to `Fresh coffee!`.',
          'Fresh coffee!',
        ],
        notes: [
          [
            'Include the `<iostream>` header so `std::cout` is declared for this file.',
            '#include',
            'iostream ready',
            'C++ only compiles the standard library parts you ask for, keeping builds fast and dependencies explicit.',
            'Comment out this line with `//`—GCC immediately tells you `cout` is not a member of `std`.',
          ],
          [
            'Open the `main` function, the entry point that returns an integer status code.',
            'main()',
            'entry point',
            'The operating system starts your compiled program by calling `main` and reads its return value when it exits.',
            'Rename `main` to `start` to see the linker complain about an undefined reference to `main`.',
          ],
          [
            'Stream `"Open for tea!"` and a newline into standard output using `<<`.',
            'Output',
            'Open for tea!',
            'Using `\\n` ends the line cleanly without forcing an unnecessary stream flush like `std::endl` does.',
            'Add a second `std::cout << "Come on in!\\n";` right below to print a two-line welcome sign.',
          ],
          [
            'Return `0` from `main` to tell the operating system the program succeeded.',
            'return',
            '0 (success)',
            'By convention, `0` means no errors occurred, while non-zero codes signal failure to scripts and shells.',
            'Try returning `1`—the program still prints the sign, but its exit code signals an error.',
          ],
          [
            'Close the `main` function body with a matching curly brace `}`.',
            '}',
            'end of main',
            'Curly braces `{ ... }` delimit every function body and block scope in C++.',
            'Delete this closing brace to see how the compiler flags an unexpected end of input.',
          ],
        ],
      },
      {
        title: 'Store text and numbers',
        idea: 'Order tickets mix drink names with cup counts. Store text in `std::string`, whole numbers in `int`, and chain them into one `std::cout` line with `<<`.',
        labels: ['Store values', 'Chain streams', 'Print ticket'],
        board: ['box Matcha', 'cup 2', 'screen Order: 2 Matcha'],
        steps: [
          'Include `<string>` alongside `<iostream>` so you can store text in `std::string` variables.',
          'Declare `std::string drink = "Matcha";` and `int cups = 2;` inside `main()`.',
          'Chain multiple `<<` operators on `std::cout` to print `"Order: "`, `cups`, `" "`, `drink`, and `"\\n"`.',
        ],
        code: `#include <iostream>
#include <string>

int main() {
  std::string drink = "Matcha";
  int cups = 2;
  std::cout << "Order: " << cups << " " << drink << "\\n";
  return 0;
}`,
        output: 'Order: 2 Matcha',
        task: 'Change `drink` to `"Espresso"` and `cups` to `3`, then predict the printed ticket before running. Try streaming `cups + 1` to see expressions work directly after `<<`.',
        question: 'How do you print several values on one line with `std::cout`?',
        choices: ['Chain them with multiple `<<` operators', 'Separate them with commas inside `std::cout(...)`', 'Glue `int` and `std::string` directly with `+`'],
        answer: 0,
        why: 'Each `<<` returns `std::cout` itself, so you can chain strings, integers, and expressions left to right in one statement.',
        reading: [
          'Why does `std::cout << cups << " " << drink` work for both numbers and text?',
          'In C++, the `<<` operator is overloaded for every built-in type and for `std::string`. Each `<<` writes its right-hand value and hands back `std::cout`, letting you chain as many pieces as you want in one clean line.',
          'Unlike Python or JavaScript, `std::cout` does not insert spaces automatically between streamed values—if you omit `<< " "`, `cups` and `drink` print jammed together as `2Matcha`.',
          'Why do we `#include <string>` separately from `#include <iostream>`?',
          'Each standard header owns its own types; `<string>` guarantees `std::string` is always available instead of relying on accidental indirect includes.',
        ],
        experiment: [
          'int cups = 2;',
          'int cups = 4;',
          'Updating `cups` streams the new count into the same `std::cout` chain, printing `Order: 4 Matcha`.',
          'Order: 4 Matcha',
        ],
        notes: [
          [
            'Include `<iostream>` for standard output via `std::cout`.',
            '#include',
            'iostream ready',
            'Every file that streams output to the console declares its dependency on `<iostream>`.',
            'Keep headers grouped at the top so anyone reading the file sees its tools at a glance.',
          ],
          [
            'Include `<string>` so the `std::string` text type is available.',
            '#include',
            'string ready',
            'Explicitly including `<string>` guarantees portable compilation across GCC, Clang, and MSVC.',
            'Try changing `drink` to a longer phrase—`std::string` grows automatically to fit.',
          ],
          [
            'Begin the program inside `int main()`.',
            'main()',
            'entry point',
            'Local variables declared inside `main()` live until the closing brace of `main()`.',
            'Every runnable C++ snippet in these lessons starts right here.',
          ],
          [
            'Create a `std::string` variable named `drink` holding `"Matcha"`.',
            'drink',
            'Matcha',
            '`std::string` safely manages its own memory and knows its length, unlike raw C character arrays.',
            'Change `"Matcha"` to `"Oat Latte"` to see spaces inside a string preserved automatically.',
          ],
          [
            'Create an `int` variable named `cups` holding the whole number `2`.',
            'cups',
            '2',
            '`int` stores signed whole numbers so you can count items and do arithmetic.',
            'Change `2` to `5` to update the ticket count.',
          ],
          [
            'Stream the label, count, space, drink name, and newline to `std::cout`.',
            'Output',
            'Order: 2 Matcha',
            'Chaining `<<` formats each value according to its type without manual string conversions.',
            'Remove `<< " "` to see why explicit spaces matter in stream output.',
          ],
          [
            'Exit `main()` with status `0`.',
            'return',
            '0 (success)',
            'Returning `0` cleanly finishes the executable.',
            'In `main()`, omitting `return 0;` is allowed in C++, though writing it makes the exit explicit.',
          ],
          [
            'Close the `main()` function block.',
            '}',
            'end of main',
            'When `main()` ends, `drink` is automatically destroyed and its memory is freed.',
            'C++ cleans up stack variables deterministically at the closing brace.',
          ],
        ],
      },
      {
        title: 'Protect values with `const` and `auto`',
        idea: 'Menu prices should stay locked during a rush, and the compiler already knows the type of every expression. Combine `const` for safety with `auto` for clean declarations.',
        labels: ['Lock price', 'Infer types', 'Print total'],
        board: ['lock 250', 'box Chai', 'screen 3 Chai = 750c'],
        steps: [
          'Mark `const int price = 250;` so any accidental attempt to overwrite `price` becomes a compiler error.',
          'Use `auto drink = std::string("Chai");` and `auto total = price * 3;` to let the compiler deduce the exact types.',
          'Stream `drink` and `total` to print `3 Chai = 750c`.',
        ],
        code: `#include <iostream>
#include <string>

int main() {
  const int price = 250;
  auto drink = std::string("Chai");
  auto total = price * 3;
  std::cout << "3 " << drink << " = " << total << "c\\n";
  return 0;
}`,
        output: '3 Chai = 750c',
        task: 'Try adding `price = 300;` on a new line right after `const int price = 250;` and run it to see GCC protect the constant. Then remove that line and change `3` to `5`.',
        question: 'What does `auto total = price * 3;` do in C++?',
        choices: ['Makes `total` dynamically typed so it can hold strings later', 'Asks the compiler to deduce `total` as `int` at compile time', 'Skips type checking until the program runs'],
        answer: 1,
        why: '`auto` is still 100% statically typed—the compiler deduces `int` from `price * 3` at compile time and enforces that type everywhere.',
        reading: [
          'Does `auto` weaken C++ type safety?',
          'Not at all. `auto` only saves you from repeating a type the compiler already sees on the right-hand side of `=`. Because `price * 3` is an `int`, `total` is permanently an `int`—you can never assign a string to it later.',
          'Watch out for `auto name = "Chai";`: a bare string literal deduces as `const char*` (a C-style pointer), not `std::string`. Wrapping it in `std::string("Chai")` gives you a real `std::string`.',
          'Can you combine `const` and `auto` together, like `const auto total = price * 3;`?',
          'Yes! `const auto` is idiomatic modern C++—it deduces the type automatically while keeping the variable read-only.',
        ],
        experiment: [
          'const int price = 250;',
          'const int price = 300;',
          'Updating the constant menu price recalculates `total` to `900`, printing `3 Chai = 900c`.',
          '3 Chai = 900c',
        ],
        notes: [
          [
            'Include `<iostream>` for console output.',
            '#include',
            'iostream ready',
            'Brings `std::cout` into scope for printing the receipt line.',
            'Required whenever a file writes to `std::cout`.',
          ],
          [
            'Include `<string>` for `std::string`.',
            '#include',
            'string ready',
            'Lets us construct a `std::string("Chai")` object directly.',
            'Without `<string>`, `std::string` would be undefined.',
          ],
          [
            'Start program execution in `int main()`.',
            'main()',
            'entry point',
            'All local variables for this café calculation live inside `main()`.',
            'Every statement runs top to bottom inside these braces.',
          ],
          [
            'Declare a read-only `int` named `price` locked to `250` cents.',
            'price',
            '250 (const)',
            'Using `const` documents intent and lets the compiler reject accidental mutations.',
            'Try reassigning `price = 200;`—the compiler immediately stops you.',
          ],
          [
            'Deduce `drink` as `std::string` from the initializer `std::string("Chai")`.',
            'drink',
            'Chai (std::string)',
            '`auto` avoids writing `std::string` twice while keeping the exact type clear.',
            'Change `"Chai"` to `"Mocha"` to print a mocha receipt instead.',
          ],
          [
            'Deduce `total` as `int` by multiplying `price` by `3`.',
            'total',
            '750 (int)',
            'Because `price` and `3` are both `int`, the compiler deduces `total` as `int`.',
            'Add `const` before `auto total` to lock the computed total as well.',
          ],
          [
            'Print the formatted order total to standard output.',
            'Output',
            '3 Chai = 750c',
            'Streaming `"c\\n"` appends the cents suffix and moves to a new line.',
            'Change `3` in both `price * 3` and `"3 "` to `4` to price four cups.',
          ],
          [
            'Return `0` to indicate normal program completion.',
            'return',
            '0 (success)',
            'Signals to the OS that no errors occurred.',
            'Standard clean exit for `main()`.',
          ],
          [
            'Close `main()` and release local variables.',
            '}',
            'end of main',
            'Marks the end of the function scope.',
            'Every opening `{` needs a matching `}`.',
          ],
        ],
      },
    ],
  },
  {
    title: 'Numbers & Types',
    description: 'Keep café math honest with C++ types. Compare whole-number and decimal division, compute compile-time constants, and bundle menu data into structs and enums.',
    lessons: [
      {
        title: 'Exact integer and decimal math',
        idea: 'Splitting a bill with `int` drops the remainder, while `double` keeps the fraction. Know when C++ performs integer division versus floating-point division.',
        labels: ['Divide ints', 'Divide doubles', 'Compare results'],
        board: ['math 7 / 2', 'math 7.0 / 2.0', 'screen 3 vs 3.5'],
        steps: [
          'Compute `int whole = 7 / 2;`—because both operands are integers, C++ truncates the `.5` and stores `3`.',
          'Compute `double exact = 7.0 / 2.0;`—adding `.0` makes both operands `double`, preserving `3.5`.',
          'Print both values to see the difference side by side.',
        ],
        code: `#include <iostream>

int main() {
  int whole = 7 / 2;
  double exact = 7.0 / 2.0;
  std::cout << "Whole: " << whole << "\\n";
  std::cout << "Exact: " << exact << "\\n";
  return 0;
}`,
        output: 'Whole: 3\nExact: 3.5',
        task: 'Change `7.0 / 2.0` to `7 / 2` while keeping `double exact`—notice it prints `3`, not `3.5`, because the integer division happens before assignment! Then restore `.0`.',
        question: 'What value does `double share = 5 / 2;` store in C++?',
        choices: ['`2.5`', '`2` (converted to `2.0`)', 'A compiler error'],
        answer: 1,
        why: 'Both `5` and `2` are `int`, so `5 / 2` evaluates to integer `2` first and only then widens to `double` `2.0`.',
        reading: [
          'Why does `7 / 2` equal `3` instead of `3.5`?',
          'In C++, the `/` operator looks only at the types of its two operands, not at the variable on the left of `=`. When both operands are `int`, `/` performs whole-number division and discards any remainder toward zero.',
          'Writing `double exact = 7 / 2;` is a classic C++ bug: the division is already truncated to `3` before `exact` ever receives it. Make at least one operand a `double` (like `7.0 / 2` or `static_cast<double>(a) / b`).',
          'How do you get the leftover remainder of integer division, like splitting 7 pastries into boxes of 2?',
          'Use the modulo operator `%`: `7 % 2` gives `1`, the exact remainder left after `7 / 2` fills 3 boxes.',
        ],
        experiment: [
          '7.0 / 2.0',
          '9.0 / 4.0',
          'Dividing `9.0` by `4.0` keeps the fractional quarter, printing `Exact: 2.25` on the second line.',
          'Whole: 3\nExact: 2.25',
        ],
        notes: [
          [
            'Include `<iostream>` to print the math results.',
            '#include',
            'iostream ready',
            'Gives access to `std::cout`.',
            'Needed for all console output.',
          ],
          [
            'Enter the `main()` function.',
            'main()',
            'entry point',
            'Runs the two division calculations in sequence.',
            'Program execution starts here.',
          ],
          [
            'Divide integer `7` by integer `2`, truncating the result to `3`.',
            'whole',
            '3 (int)',
            'Integer division is ideal when counting full trays or whole boxes where fractions do not apply.',
            'Try `7 % 2` to see the `1` that integer division left behind.',
          ],
          [
            'Divide `double` `7.0` by `double` `2.0`, preserving `3.5`.',
            'exact',
            '3.5 (double)',
            'Floating-point literals with a decimal point tell C++ to perform fractional division.',
            'Change `7.0 / 2.0` to `7.0 / 2`—promoting just one side to `double` still yields `3.5`.',
          ],
          [
            'Print the truncated whole-number quotient.',
            'Output',
            'Whole: 3',
            'Shows clearly what integer division produced.',
            'Swap `7` for `9` in `whole` to see `Whole: 4`.',
          ],
          [
            'Print the decimal quotient on the next line.',
            'Output',
            'Exact: 3.5',
            '`std::cout` formats `double` values without trailing zeroes by default.',
            'Try `10.0 / 4.0` to see `2.5` printed cleanly.',
          ],
          [
            'Return `0` to finish cleanly.',
            'return',
            '0 (success)',
            'Reports a successful exit status.',
            'Standard end of `main()`.',
          ],
          [
            'Close the `main()` function body.',
            '}',
            'end of main',
            'Ends the program scope.',
            'Matches the opening `{` on `int main()`.',
          ],
        ],
      },
      {
        title: 'Compile-time constants with `constexpr`',
        idea: 'Why recalculate fixed café math every time the app launches? Mark values `constexpr` so the C++ compiler solves the arithmetic before your program ever runs.',
        labels: ['Fix cup price', 'Compute at compile', 'Print tray total'],
        board: ['lock 325', 'gear compile-time', 'screen Tray of 4: 1300c'],
        steps: [
          'Define `constexpr int cupCents = 325;` and `constexpr int traySize = 4;` as compile-time constants.',
          'Compute `constexpr int trayTotal = cupCents * traySize;`—the compiler folds `325 * 4` into `1300` during compilation.',
          'Print `traySize` and `trayTotal` inside `main()`.',
        ],
        code: `#include <iostream>

constexpr int cupCents = 325;
constexpr int traySize = 4;
constexpr int trayTotal = cupCents * traySize;

int main() {
  std::cout << "Tray of " << traySize << ": " << trayTotal << "c\\n";
  return 0;
}`,
        output: 'Tray of 4: 1300c',
        task: 'Change `cupCents` to `350` and `traySize` to `6`, then predict the printed total before running. Notice you only edited the inputs and `trayTotal` updated automatically at compile time.',
        question: 'How is `constexpr` stronger than `const` in C++?',
        choices: ['`constexpr` guarantees the value is known at compile time', '`constexpr` allows the variable to be changed once at runtime', '`constexpr` only works on `double` values'],
        answer: 0,
        why: 'A `const` variable can be initialized from runtime input, whereas `constexpr` requires the compiler to evaluate the value during compilation.',
        reading: [
          'When should you pick `constexpr` instead of `const`?',
          'Use `constexpr` for any constant whose value is known while compiling—prices, tax rates, tray capacities, or fixed formulas. Because the compiler computes `trayTotal` ahead of time, it has zero runtime cost and can even be used as an array size or template argument.',
          'Trying to initialize a `constexpr` variable with a runtime-only value (like user input from `std::cin`) will fail to compile—use plain `const` for values that are fixed only after the program starts.',
          'Can a C++ function also be marked `constexpr`?',
          'Yes! A `constexpr` function can run at compile time when given constant arguments, and still run normally at runtime when given dynamic values.',
        ],
        experiment: [
          'constexpr int traySize = 4;',
          'constexpr int traySize = 6;',
          'Increasing `traySize` to `6` makes the compiler recompute `trayTotal` as `1950`, printing `Tray of 6: 1950c`.',
          'Tray of 6: 1950c',
        ],
        notes: [
          [
            'Include `<iostream>` so `main()` can print the tray total.',
            '#include',
            'iostream ready',
            'Provides `std::cout`.',
            'No extra headers are needed for `constexpr`—it is built into the core language.',
          ],
          [
            'Set `cupCents` to `325` as a compile-time constant.',
            'cupCents',
            '325 (constexpr)',
            'Storing money in integer cents avoids floating-point rounding drift.',
            'Change `325` to `400` to see the tray total scale cleanly.',
          ],
          [
            'Set `traySize` to `4` cups per tray at compile time.',
            'traySize',
            '4 (constexpr)',
            'Naming the constant makes the formula self-documenting instead of using a magic number.',
            'Update `4` to `8` for a double-sized catering tray.',
          ],
          [
            'Compute `trayTotal` as `cupCents * traySize` during compilation.',
            'trayTotal',
            '1300 (constexpr)',
            'The compiled binary embeds `1300` directly with no runtime multiplication needed.',
            'Try dividing by `0` in a `constexpr`—the compiler catches the bug before the program ever runs.',
          ],
          [
            'Enter `main()` to display the precomputed result.',
            'main()',
            'entry point',
            'Uses the file-scope `constexpr` constants directly.',
            'Global `constexpr` values are safe because they can never be mutated.',
          ],
          [
            'Print the tray size and total in cents.',
            'Output',
            'Tray of 4: 1300c',
            'Streams both compile-time constants into a readable summary line.',
            'Add `" (" << cupCents << "c each)"` before `"\\n"` to show the unit price too.',
          ],
          [
            'Return `0` to exit cleanly.',
            'return',
            '0 (success)',
            'Reports successful completion.',
            'Standard exit status.',
          ],
          [
            'Close the `main()` function body.',
            '}',
            'end of main',
            'Ends program execution.',
            'Matches the opening `{`.',
          ],
        ],
      },
      {
        title: 'Group fields with `struct` and `enum class`',
        idea: 'Passing loose strings and numbers around a busy counter invites mix-ups. Bundle related fields into a `struct` and restrict choices to a strongly typed `enum class`.',
        labels: ['Define Size', 'Bundle Order', 'Read fields'],
        board: ['box Order', 'record Size::Large', 'screen Latte large=1 (450c)'],
        steps: [
          'Define `enum class Size { Small, Large };` so cup sizes are scoped and cannot accidentally mix with plain integers.',
          'Define `struct Order` with three named fields: `drink`, `size`, and `cents`.',
          'Initialize `Order ticket{"Latte", Size::Large, 450};` and read its fields with dot `.` notation.',
        ],
        code: `#include <iostream>
#include <string>

enum class Size { Small, Large };

struct Order {
  std::string drink;
  Size size;
  int cents;
};

int main() {
  Order ticket{"Latte", Size::Large, 450};
  bool big = (ticket.size == Size::Large);
  std::cout << ticket.drink << " large=" << big << " (" << ticket.cents << "c)\\n";
  return 0;
}`,
        output: 'Latte large=1 (450c)',
        task: 'Add a `Medium` choice to `enum class Size` and change `ticket` to use `Size::Medium` and `380` cents. Notice how `big` becomes `0` (`false`) automatically.',
        question: 'Why does modern C++ prefer `enum class Size` over a plain `enum Size`?',
        choices: ['`enum class` scopes its names (`Size::Large`) and prevents accidental conversion to `int`', '`enum class` automatically prints its name to `std::cout`', '`enum class` can hold `std::string` fields inside each option'],
        answer: 0,
        why: 'Scoped enums (`enum class`) keep enumerators inside `Size::` so names do not collide, and they refuse implicit conversion to integers.',
        reading: [
          'Why end a `struct` or `enum class` definition with a semicolon `;`?',
          'In C++, type definitions like `struct Order { ... };` and `enum class Size { ... };` are declarations, not function bodies, so they must end with `;`. Forgetting that semicolon is one of the most common early C++ syntax errors—and it often makes the compiler complain on the very next line (`int main()`).',
          'By default, `std::cout` prints `bool` values as `1` (true) or `0` (false). If you want the words `true` and `false`, stream `std::boolalpha` first.',
          'What happens if you try to compare `ticket.size == 1` with an `enum class`?',
          'The compiler rejects it! Because `enum class` does not implicitly convert to `int`, you can only compare `Size` values with other `Size` values.',
        ],
        experiment: [
          'Size::Large, 450',
          'Size::Small, 320',
          'Switching the ticket to `Size::Small` and `320` makes `big` evaluate to `0`, printing `Latte large=0 (320c)`.',
          'Latte large=0 (320c)',
        ],
        notes: [
          [
            'Include `<iostream>` for printing the ticket summary.',
            '#include',
            'iostream ready',
            'Provides `std::cout`.',
            'Required for console output.',
          ],
          [
            'Include `<string>` because `Order` stores a `std::string` field.',
            '#include',
            'string ready',
            'Every `Order` struct owns its own `drink` string.',
            'Removing `<string>` breaks the `Order` struct definition.',
          ],
          [
            'Declare a scoped enum `Size` with two valid options: `Small` and `Large`.',
            'Size',
            'Small | Large',
            '`enum class` prevents stray strings or numbers from sneaking in as cup sizes.',
            'Try adding `Medium` between `Small` and `Large` to expand the menu.',
          ],
          [
            'Open the `Order` struct definition to group related ticket fields.',
            'struct Order',
            'custom type',
            'In a `struct`, all members are `public` by default—perfect for plain data records.',
            'Structs let you pass a whole ticket as one value instead of three separate variables.',
          ],
          [
            'Store the drink name inside each `Order`.',
            'drink',
            'std::string field',
            'Named fields make `ticket.drink` self-explanatory everywhere it is read.',
            'Field order here matches the order in brace initialization `{"Latte", ...}`.',
          ],
          [
            'Store the cup size using the `Size` enum class.',
            'size',
            'Size field',
            'Guarantees every `Order` carries a valid `Size` value.',
            'You can never accidentally assign `"Large"` to this field.',
          ],
          [
            'Store the price in whole cents.',
            'cents',
            'int field',
            'Keeps currency exact without floating-point rounding surprises.',
            'You can update `ticket.cents` later with dot notation if needed.',
          ],
          [
            'Close the `Order` struct definition with `};`.',
            '};',
            'end of struct',
            'The trailing semicolon terminates the type declaration.',
            'Remove the `;` briefly to see the classic compiler error it produces on `int main()`.',
          ],
          [
            'Start `main()` to build and inspect an `Order`.',
            'main()',
            'entry point',
            'Creates a concrete `Order` value on the stack.',
            'Program execution begins here.',
          ],
          [
            'Aggregate-initialize `ticket` with `"Latte"`, `Size::Large`, and `450`.',
            'ticket',
            'Latte / Large / 450',
            'Brace initialization `{...}` fills each struct field in declaration order and prevents narrowing bugs.',
            'In C++20/23, you can also use designated initializers like `{.drink = "Latte", .size = Size::Large, .cents = 450}`.',
          ],
          [
            'Check whether `ticket.size` equals `Size::Large` and store the `bool` result.',
            'big',
            'true (1)',
            'Comparing two `Size` enum values is type-safe and clear.',
            'Change `Size::Large` to `Size::Small` to flip `big` to `false` (`0`).',
          ],
          [
            'Print the drink name, size flag, and price in cents.',
            'Output',
            'Latte large=1 (450c)',
            'Dot notation (`ticket.drink`, `ticket.cents`) reads individual fields out of the struct.',
            'Insert `std::boolalpha <<` before `big` to print `large=true` instead of `large=1`.',
          ],
          [
            'Return `0` to report success.',
            'return',
            '0 (success)',
            'Cleanly finishes the executable.',
            'Standard exit code.',
          ],
          [
            'Close `main()` and destroy `ticket`.',
            '}',
            'end of main',
            'Automatically frees `ticket.drink` when `ticket` goes out of scope.',
            'No manual cleanup needed.',
          ],
        ],
      },
    ],
  },
  {
    title: 'Decisions & Loops',
    description: 'Teach your café register to choose and repeat. Branch on order size, count through trays with for loops, and control while loops with break and continue.',
    lessons: [
      {
        title: 'Branch with `if`, `else if`, and `switch`',
        idea: 'Registers make two kinds of decisions: range checks like "at least 3 cups" (`if / else if`), and exact menu lookups like size codes (`switch`).',
        labels: ['Check cup tier', 'Match size code', 'Print result'],
        board: ['test cups >= 3', 'groups switch', 'screen Tier: Group'],
        steps: [
          'Use an `if / else if / else` chain on `cups` to pick the first matching order tier.',
          'Use `switch (size)` with `case \'S\':`, `case \'L\':`, and `default:` to match exact character codes.',
          'End each `case` with `break;` so execution stops after the matched branch.',
        ],
        code: `#include <iostream>

int main() {
  int cups = 4;
  if (cups >= 5) {
    std::cout << "Tier: Party\\n";
  } else if (cups >= 3) {
    std::cout << "Tier: Group\\n";
  } else {
    std::cout << "Tier: Solo\\n";
  }
  char size = 'L';
  switch (size) {
    case 'S': std::cout << "Price: 300c\\n"; break;
    case 'L': std::cout << "Price: 450c\\n"; break;
    default: std::cout << "Price: 375c\\n"; break;
  }
  return 0;
}`,
        output: 'Tier: Group\nPrice: 450c',
        task: 'Change `cups` to `2` and `size` to `\'M\'` so both the `else` branch and the `default:` case run. Then try removing `break;` from `case \'L\':` to see fallthrough in action.',
        question: 'What happens in a C++ `switch` if a matching `case` omits `break;`?',
        choices: ['The compiler stops with a syntax error', 'Execution falls through into the next `case` or `default`', 'Only the `default` case runs'],
        answer: 1,
        why: 'C++ `switch` cases fall through by default, so omitting `break;` causes the code in the following case to execute too.',
        reading: [
          'When should you use `if / else if` versus `switch`?',
          'Use `if / else if` for ranges and compound conditions (`cups >= 5`), because `switch` only compares a single integral or enum value against compile-time constants like `\'S\'` or `Size::Large`. When matching discrete codes, `switch` reads cleanly and lets the compiler optimize jumps.',
          'Notice single quotes `\'L\'` for a single `char` versus double quotes `"L"` for a string. `switch` works on `char`, `int`, and `enum class`, but not on `std::string`.',
          'If `cups` is `6`, does the `else if (cups >= 3)` branch also run?',
          'No! In an `if / else if / else` chain, only the first true branch executes—the rest of the chain is skipped.',
        ],
        experiment: [
          'int cups = 4;',
          'int cups = 6;',
          'Raising `cups` to `6` satisfies `cups >= 5`, switching the first line to `Tier: Party`.',
          'Tier: Party\nPrice: 450c',
        ],
        notes: [
          [
            'Include `<iostream>` for console output.',
            '#include',
            'iostream ready',
            'Allows each branch to print its chosen message.',
            'Required for `std::cout`.',
          ],
          [
            'Enter `main()` to run both decision structures.',
            'main()',
            'entry point',
            'Tests an `if` chain followed by a `switch`.',
            'Execution starts here.',
          ],
          [
            'Set `cups` to `4` to test the tier branches.',
            'cups',
            '4',
            'Falls between `3` and `4`, so it will match the `else if` branch.',
            'Change `4` to `1` to reach the `else` branch.',
          ],
          [
            'Test whether `cups` is at least `5`.',
            'if',
            '4 >= 5 (false)',
            'Conditions in C++ must be wrapped in parentheses `(...)`.',
            'Because `4 >= 5` is false, C++ skips this block.',
          ],
          [
            'Print `Tier: Party` only when `cups >= 5`.',
            'skipped',
            'not reached',
            'Only runs for orders of 5 or more cups.',
            'Set `cups = 5` to enter this line.',
          ],
          [
            'Otherwise, test whether `cups` is at least `3`.',
            'else if',
            '4 >= 3 (true)',
            'Evaluated only because the first `if` was false.',
            'Ordering from highest threshold to lowest prevents `>= 3` from swallowing `>= 5`.',
          ],
          [
            'Print `Tier: Group` for orders of 3 or 4 cups.',
            'Output',
            'Tier: Group',
            'This branch runs and skips the final `else`.',
            'Change the message to see the chosen branch update.',
          ],
          [
            'Fallback branch when neither condition matched.',
            'else',
            'skipped',
            'Catches any order smaller than 3 cups.',
            'Reached when `cups` is `1` or `2`.',
          ],
          [
            'Print `Tier: Solo` for small orders.',
            'skipped',
            'not reached',
            'Only executes if all earlier conditions were false.',
            'Set `cups = 2` to trigger `Tier: Solo`.',
          ],
          [
            'Close the `else` block.',
            '}',
            'end of if chain',
            'Execution continues right after the `if / else` chain.',
            'Every branch block closes cleanly here.',
          ],
          [
            'Store a single character `\'L\'` in `char size`.',
            'size',
            '\'L\' (char)',
            'Single quotes denote a `char` literal, which `switch` can match directly.',
            'Change `\'L\'` to `\'S\'` to match the first case.',
          ],
          [
            'Start a `switch` statement jumping on the value of `size`.',
            'switch',
            'size == \'L\'',
            'Compares `size` against each constant `case` label.',
            'Great for discrete codes and `enum class` values.',
          ],
          [
            'Handle `\'S\'` and exit the `switch` with `break;`.',
            'case \'S\'',
            'not matched',
            'Skipped because `size` is `\'L\'`.',
            'Set `size = \'S\'` to print `Price: 300c`.',
          ],
          [
            'Match `\'L\'`, print `Price: 450c`, and break out of the `switch`.',
            'Output',
            'Price: 450c',
            '`break;` stops execution from falling through into `default:`.',
            'Delete `break;` here to watch `Price: 375c` print right after `Price: 450c`.',
          ],
          [
            'Handle any size code other than `\'S\'` or `\'L\'`.',
            'default',
            'not reached',
            'Acts like the final `else` for unexpected codes such as `\'M\'`.',
            'Change `size` to `\'M\'` to trigger `Price: 375c`.',
          ],
          [
            'Close the `switch` block.',
            '}',
            'end of switch',
            'Control resumes here after `break;`.',
            'Always keep `default:` at the bottom for clarity.',
          ],
          [
            'Return `0` from `main()`.',
            'return',
            '0 (success)',
            'Exits cleanly after both decisions print.',
            'Standard exit code.',
          ],
          [
            'Close `main()`.',
            '}',
            'end of main',
            'Finishes the program.',
            'Matches `int main() {`.',
          ],
        ],
      },
      {
        title: 'Count with `for` loops',
        idea: 'Brewing three cups in a row should not take three copy-pasted blocks. A `for` loop bundles start, condition, and step into one header so your counter runs cleanly.',
        labels: ['Start at 1', 'Add 250c each', 'Print running total'],
        board: ['loop 1..3', 'math +250c', 'screen Cup 3: 750c'],
        steps: [
          'Initialize `int total = 0;` before the loop so the running sum survives across iterations.',
          'Write `for (int cup = 1; cup <= 3; ++cup)` to count from `1` through `3` inclusive.',
          'Inside the loop, add `250` to `total` with `total += 250;` and print each cup\'s running subtotal.',
        ],
        code: `#include <iostream>

int main() {
  int total = 0;
  for (int cup = 1; cup <= 3; ++cup) {
    total += 250;
    std::cout << "Cup " << cup << ": " << total << "c\\n";
  }
  return 0;
}`,
        output: 'Cup 1: 250c\nCup 2: 500c\nCup 3: 750c',
        task: 'Change `cup <= 3` to `cup <= 5` to brew five cups, or change `total += 250;` to `total += 300;` to adjust the price per cup.',
        question: 'In `for (int cup = 1; cup <= 3; ++cup)`, when does `++cup` run?',
        choices: ['Before the first check of `cup <= 3`', 'At the end of each loop body, right before re-checking `cup <= 3`', 'Only once after the entire loop finishes'],
        answer: 1,
        why: 'A `for` loop initializes `cup = 1` once, checks `cup <= 3`, runs the body, then executes `++cup` before checking the condition again.',
        reading: [
          'Why do C++ developers often write `++cup` instead of `cup++` in loops?',
          'For an `int`, `++cup` (prefix increment) and `cup++` (postfix increment) compile to the exact same machine code. C++ programmers prefer `++cup` as a habit because for richer types like iterators, prefix increment avoids creating a temporary copy of the old value.',
          'Be careful not to declare `int total = 0;` inside the loop body—if you do, `total` resets to `0` on every iteration and never accumulates.',
          'Can you access `cup` after the `for` loop\'s closing brace `}`?',
          'No! Because `int cup = 1` is declared inside the `for (...)` header, `cup` only exists inside that loop and disappears as soon as the loop ends.',
        ],
        experiment: [
          'cup <= 3',
          'cup <= 4',
          'Extending the bound to `cup <= 4` runs one extra iteration, adding `Cup 4: 1000c` at the bottom.',
          'Cup 1: 250c\nCup 2: 500c\nCup 3: 750c\nCup 4: 1000c',
        ],
        notes: [
          [
            'Include `<iostream>` for printing each iteration.',
            '#include',
            'iostream ready',
            'Provides `std::cout`.',
            'Required for output inside the loop.',
          ],
          [
            'Start `main()`.',
            'main()',
            'entry point',
            'Sets up the accumulator and runs the loop.',
            'Execution begins here.',
          ],
          [
            'Initialize `total` to `0` before the loop starts.',
            'total',
            '0 -> 750',
            'Declaring `total` outside the loop lets it keep its value across all 3 passes.',
            'Change `0` to `100` to include a 100c base delivery fee.',
          ],
          [
            'Loop `cup` from `1` to `3`, incrementing by `1` after each pass.',
            'for loop',
            'cup = 1, 2, 3',
            'Keeps initialization, stop condition, and step together in one readable line.',
            'Change `<=` to `<` to see the loop stop after `Cup 2`.',
          ],
          [
            'Add `250` cents to `total` on every pass.',
            'total += 250',
            '250, 500, 750',
            '`total += 250` is shorthand for `total = total + 250`.',
            'Change `250` to `350` to price specialty lattes.',
          ],
          [
            'Print the current cup number and running total.',
            'Output',
            'Cup 1..3: 250c..750c',
            'Runs once per iteration, producing three numbered lines.',
            'Move this `std::cout` below the closing `}` to print only the final total once.',
          ],
          [
            'Close the `for` loop body.',
            '}',
            'end of loop',
            'Jumps back to `++cup` until `cup <= 3` becomes false.',
            'After `cup` becomes `4`, execution moves to `return 0;`.',
          ],
          [
            'Return `0` to exit cleanly.',
            'return',
            '0 (success)',
            'Signals normal completion.',
            'Standard exit status.',
          ],
          [
            'Close `main()`.',
            '}',
            'end of main',
            'Ends the program.',
            'Matches `int main() {`.',
          ],
        ],
      },
      {
        title: 'Repeat with `while` and `break`/`continue`',
        idea: 'When an espresso queue can skip a cancelled ticket or close early at shift end, `while` paired with `continue` and `break` gives you exact control over every turn.',
        labels: ['Loop while < 5', 'Skip #2, stop #4', 'Print brewed'],
        board: ['loop while < 5', 'test skip / stop', 'screen Brew #1, #3, #4'],
        steps: [
          'Start `int ticket = 0;` and loop `while (ticket < 5)`—incrementing `++ticket;` at the top so the loop always advances.',
          'Use `if (ticket == 2) continue;` to skip the rest of iteration 2 and jump straight to the next check.',
          'Print the brewed ticket, then use `if (ticket == 4) break;` to exit the loop early before ticket 5.',
        ],
        code: `#include <iostream>

int main() {
  int ticket = 0;
  while (ticket < 5) {
    ++ticket;
    if (ticket == 2) continue;
    std::cout << "Brew #" << ticket << "\\n";
    if (ticket == 4) break;
  }
  return 0;
}`,
        output: 'Brew #1\nBrew #3\nBrew #4',
        task: 'Change `if (ticket == 4) break;` to `if (ticket == 5) break;` so ticket 5 also brews. Then try moving `++ticket;` below `continue;` in your head—why would that cause an infinite loop?',
        question: 'What is the difference between `continue` and `break` inside a `while` loop?',
        choices: ['`continue` skips to the next iteration; `break` exits the loop completely', '`continue` exits the whole program; `break` skips one line', 'They do the exact same thing in `while` loops'],
        answer: 0,
        why: '`continue` jumps back to the loop condition for the next turn, while `break` terminates the loop immediately.',
        reading: [
          'Why did we put `++ticket;` BEFORE `if (ticket == 2) continue;`?',
          'In a `while` loop, `continue` jumps straight back to the `while (ticket < 5)` check without running any lines below it. If `++ticket;` sat at the bottom of the loop, hitting `ticket == 2` would skip the increment forever and trap the program in an infinite loop!',
          'Always verify that every path through a `while` loop—including `continue` paths—makes progress toward the stopping condition.',
          'Does `break` exit `main()` or only the `while` loop?',
          'It only exits the innermost enclosing loop (or `switch`). Execution resumes on the very next statement after the loop\'s closing `}`.',
        ],
        experiment: [
          'if (ticket == 2) continue;',
          'if (ticket == 3) continue;',
          'Skipping ticket 3 instead of ticket 2 brews `#1`, `#2`, and `#4`.',
          'Brew #1\nBrew #2\nBrew #4',
        ],
        notes: [
          [
            'Include `<iostream>` for console output.',
            '#include',
            'iostream ready',
            'Provides `std::cout`.',
            'Required to print each brewed ticket.',
          ],
          [
            'Enter `main()`.',
            'main()',
            'entry point',
            'Runs the ticket queue loop.',
            'Execution begins here.',
          ],
          [
            'Start `ticket` at `0` before entering the `while` loop.',
            'ticket',
            '0 -> 4',
            'Will be incremented to `1` on the very first turn.',
            'Starting at `0` pairs cleanly with `++ticket;` at the top of the loop.',
          ],
          [
            'Repeat as long as `ticket < 5` is true.',
            'while',
            'runs for 1..4',
            'Checks the condition before every iteration.',
            'If `ticket` started at `5`, the loop body would run zero times.',
          ],
          [
            'Advance `ticket` to the next number at the start of the turn.',
            '++ticket',
            '1, 2, 3, 4',
            'Placing the increment first guarantees `continue` can never cause an infinite loop.',
            'Never put a `while` counter update only after a `continue`.',
          ],
          [
            'Skip printing when `ticket` is `2` by jumping to the next iteration.',
            'continue',
            'skips #2',
            'Models skipping a cancelled order without stopping the whole queue.',
            'Change `2` to `1` to skip the first ticket instead.',
          ],
          [
            'Print the brewed ticket number.',
            'Output',
            'Brew #1, #3, #4',
            'Skipped on `#2`, and never reached for `#5` because `#4` breaks out.',
            'Change `"Brew #"` to `"Served #"` to update the log text.',
          ],
          [
            'Stop the loop early once ticket `4` has been brewed.',
            'break',
            'stops at #4',
            'Exits the `while` loop immediately, leaving `#5` unbrewed.',
            'Remove this line to let `Brew #5` print before `ticket < 5` turns false.',
          ],
          [
            'Close the `while` loop body.',
            '}',
            'end of while',
            'Loops back to `while (ticket < 5)` unless `break` exited early.',
            'Control lands right after this brace when the loop ends.',
          ],
          [
            'Return `0` to finish cleanly.',
            'return',
            '0 (success)',
            'Reports normal completion.',
            'Standard exit code.',
          ],
          [
            'Close `main()`.',
            '}',
            'end of main',
            'Finishes the program.',
            'Matches `int main() {`.',
          ],
        ],
      },
    ],
  },
  {
    title: 'Functions & References',
    description: 'Build reusable café machines in C++. Write typed functions, borrow large values without copying via const&, and update callers directly with mutable references and overloads.',
    lessons: [
      {
        title: 'Write functions with typed parameters and returns',
        idea: 'Turn repeating register math into a named machine. A C++ function declares the exact type of every input parameter and the type of the value it returns.',
        labels: ['Define lineTotal', 'Pass 3 and 275', 'Print bill'],
        board: ['machine lineTotal', 'math 3 * 275', 'screen Bill: 825c'],
        steps: [
          'Define `int lineTotal(int cups, int cents)` above `main()` so `main()` can call it.',
          'Compute and hand back `return cups * cents;` as an `int`.',
          'Call `lineTotal(3, 275)` inside `main()`, store the result in `bill`, and print `Bill: 825c`.',
        ],
        code: `#include <iostream>

int lineTotal(int cups, int cents) {
  return cups * cents;
}

int main() {
  int bill = lineTotal(3, 275);
  std::cout << "Bill: " << bill << "c\\n";
  return 0;
}`,
        output: 'Bill: 825c',
        task: 'Call `lineTotal` twice in `main()`—for example `int bill = lineTotal(3, 275) + lineTotal(2, 150);`—and verify the combined total prints `Bill: 1125c`.',
        question: 'Why is `lineTotal` defined above `main()` in this file?',
        choices: ['C++ compiles top to bottom, so `main()` needs to know `lineTotal` exists before calling it', 'Helper functions can never appear below `main()` even with a declaration', 'Only functions above `main()` can return `int`'],
        answer: 0,
        why: 'C++ requires a function to be declared (or defined) before the line that calls it, so placing `lineTotal` above `main()` satisfies the compiler immediately.',
        reading: [
          'What does the `int` before `lineTotal` mean?',
          'It is the return type—a contract promising callers that `lineTotal` will hand back an `int`. If a non-`void` function forgets a `return` statement, GCC warns you with `-Wall` because reading an unreturned value is undefined behavior.',
          'Passing `3` and `275` passes them by value: `cups` and `cents` are fresh local copies inside `lineTotal`, which is super fast for small numbers like `int` and `double`.',
          'What if a function only prints something and has nothing to return?',
          'Give it the return type `void`, like `void printMenu()`, and omit the return value.',
        ],
        experiment: [
          'lineTotal(3, 275)',
          'lineTotal(4, 275)',
          'Passing `4` cups instead of `3` returns `1100`, printing `Bill: 1100c`.',
          'Bill: 1100c',
        ],
        notes: [
          [
            'Include `<iostream>` for printing the bill.',
            '#include',
            'iostream ready',
            'Provides `std::cout`.',
            'Required for console output.',
          ],
          [
            'Define `lineTotal`, taking two `int` parameters and returning an `int`.',
            'lineTotal',
            '(int, int) -> int',
            'Declaring explicit parameter and return types lets the compiler verify every call site.',
            'Try passing `"3"` instead of `3`—the compiler catches the type mismatch immediately.',
          ],
          [
            'Multiply `cups` by `cents` and return the result to the caller.',
            'return',
            'cups * cents',
            'Immediately hands `825` back to `main()`.',
            'Try adding a 50c cup fee: `return cups * cents + 50;`.',
          ],
          [
            'Close the `lineTotal` function body.',
            '}',
            'end of lineTotal',
            'Local parameters `cups` and `cents` go out of scope here.',
            'No semicolon is needed after a function body.',
          ],
          [
            'Start `main()` to call our helper function.',
            'main()',
            'entry point',
            'Program execution always starts in `main()`, even though `lineTotal` appears first in the file.',
            'Functions above `main()` only run when called.',
          ],
          [
            'Call `lineTotal(3, 275)` and save the returned `825` in `bill`.',
            'bill',
            '825',
            'Arguments are matched to parameters in order: `cups = 3`, `cents = 275`.',
            'Swap `275` for `300` to see `bill` become `900`.',
          ],
          [
            'Print the computed bill in cents.',
            'Output',
            'Bill: 825c',
            'Streams `bill` between `"Bill: "` and `"c\\n"`.',
            'You can even stream `lineTotal(3, 275)` directly without a temporary variable.',
          ],
          [
            'Return `0` to exit cleanly.',
            'return',
            '0 (success)',
            'Signals normal completion.',
            'Standard exit status.',
          ],
          [
            'Close `main()`.',
            '}',
            'end of main',
            'Finishes the program.',
            'Matches `int main() {`.',
          ],
        ],
      },
      {
        title: 'Borrow without copying using `const&`',
        idea: 'Copying a whole `std::string` just to read its letters wastes work. Pass `const std::string&` to borrow the original string with zero copying and full read-only protection.',
        labels: ['Hold order', 'Borrow const&', 'Print label'],
        board: ['box Oat Cortado', 'lock const&', 'screen 2x Oat Cortado'],
        steps: [
          'Write `void printLabel(const std::string& drink, int cups)`—the `&` borrows the caller\'s string without copying it, and `const` promises not to modify it.',
          'Keep `int cups` passed by value, because copying a tiny `int` is already as cheap as a reference.',
          'Call `printLabel(order, 2);` inside `main()` to print `2x Oat Cortado`.',
        ],
        code: `#include <iostream>
#include <string>

void printLabel(const std::string& drink, int cups) {
  std::cout << cups << "x " << drink << "\\n";
}

int main() {
  std::string order = "Oat Cortado";
  printLabel(order, 2);
  return 0;
}`,
        output: '2x Oat Cortado',
        task: 'Try calling `printLabel("Espresso", 1);` right below `printLabel(order, 2);`—a `const std::string&` can even bind to a temporary string! Then try modifying `drink` inside `printLabel` to see `const` stop you.',
        question: 'Why pass `std::string` as `const std::string&` instead of plain `std::string`?',
        choices: ['It avoids copying the string while still preventing the function from modifying it', 'It is the only way `std::cout` can print a `std::string`', 'It converts the string into a `const char*`'],
        answer: 0,
        why: 'The `&` binds directly to the caller\'s `std::string` without allocating a copy, and `const` guarantees the function only reads it.',
        reading: [
          'When should you pass by value vs. by `const&`?',
          'Rule of thumb in C++: pass small, cheap types (`int`, `double`, `bool`, `char`, `enum class`) by value, and pass larger owning types (`std::string`, `std::vector`, big `struct`s) by `const&` when you only need to read them.',
          'A `const&` parameter is extra flexible: it accepts named variables like `order`, `const` variables, and even temporary literals like `printLabel("Chai", 1)`.',
          'What happens if you try to write `drink += "!";` inside `printLabel`?',
          'The compiler refuses to compile it because `drink` is a `const` reference—read-only access is enforced at compile time.',
        ],
        experiment: [
          'printLabel(order, 2);',
          'printLabel(order, 5);',
          'Passing `5` cups borrows the same `order` string and prints `5x Oat Cortado`.',
          '5x Oat Cortado',
        ],
        notes: [
          [
            'Include `<iostream>` for printing the drink label.',
            '#include',
            'iostream ready',
            'Provides `std::cout`.',
            'Used inside `printLabel`.',
          ],
          [
            'Include `<string>` for `std::string`.',
            '#include',
            'string ready',
            'Needed for both the parameter type and `order` in `main()`.',
            'Explicit include keeps the file self-contained.',
          ],
          [
            'Define `printLabel` taking `drink` by `const&` and `cups` by value.',
            'printLabel',
            'const& + int -> void',
            '`void` means this function performs an action (printing) and returns no value.',
            'Notice `&` avoids copying `order`, while `const` locks it read-only.',
          ],
          [
            'Stream the cup count and borrowed drink name to standard output.',
            'Output',
            '2x Oat Cortado',
            'Reads directly from `order` in `main()` with zero extra memory allocation.',
            'Change `"x "` to `" cups of "` to reword the label.',
          ],
          [
            'Close the `printLabel` function body.',
            '}',
            'end of printLabel',
            'The borrowed reference ends here; `order` in `main()` stays intact.',
            'A `void` function does not need a `return;` line at the end.',
          ],
          [
            'Start `main()`.',
            'main()',
            'entry point',
            'Creates the string once and lends it to `printLabel`.',
            'Program execution starts here.',
          ],
          [
            'Create `order` holding `"Oat Cortado"`.',
            'order',
            'Oat Cortado',
            'Allocated once in `main()`, then borrowed by reference.',
            'Change `"Oat Cortado"` to `"Iced Matcha"` to test a different drink.',
          ],
          [
            'Call `printLabel`, lending `order` by `const&` and passing `2` by value.',
            'call',
            'printLabel(order, 2)',
            'No special syntax is needed at the call site—C++ binds the reference automatically.',
            'Add a second call `printLabel("Tea", 1);` right below to see `const&` accept a temporary.',
          ],
          [
            'Return `0` to exit cleanly.',
            'return',
            '0 (success)',
            'Reports normal completion.',
            'Standard exit code.',
          ],
          [
            'Close `main()` and destroy `order`.',
            '}',
            'end of main',
            'Frees `order` cleanly when `main()` ends.',
            'Matches `int main() {`.',
          ],
        ],
      },
      {
        title: 'Mutate through `&` references and overload functions',
        idea: 'Sometimes a helper should update the caller\'s variable directly—like adding a tip to an open bill. Drop `const` to take a mutable `int&`, and overload the same function name for different input types.',
        labels: ['Add flat tip', 'Add % tip', 'Print final bill'],
        board: ['box bill', 'machine addTip', 'screen Final: 1500c'],
        steps: [
          'Write `void addTip(int& bill, int cents)`—the mutable reference `int&` modifies the caller\'s `bill` variable directly.',
          'Overload `addTip` with a second signature `void addTip(int& bill, double percent)` so C++ picks the right version from the second argument\'s type.',
          'Call `addTip(bill, 200);` (flat 200c) and `addTip(bill, 0.25);` (25% of 1200c = 300c) to reach `1500c`.',
        ],
        code: `#include <iostream>

void addTip(int& bill, int cents) {
  bill += cents;
}

void addTip(int& bill, double percent) {
  bill += static_cast<int>(bill * percent);
}

int main() {
  int bill = 1000;
  addTip(bill, 200);
  addTip(bill, 0.25);
  std::cout << "Final: " << bill << "c\\n";
  return 0;
}`,
        output: 'Final: 1500c',
        task: 'Swap the order of `addTip(bill, 200);` and `addTip(bill, 0.25);` in `main()`—notice why the final bill drops to `1450c` (25% of `1000` is `250`, plus `200`).',
        question: 'How does C++ decide which `addTip` overload to call?',
        choices: ['By matching the argument types at compile time (`int` vs `double`)', 'By always running the first function defined in the file', 'By guessing at runtime based on the variable name'],
        answer: 0,
        why: 'Function overloading is resolved at compile time using the number and types of arguments—`200` (`int`) calls the `cents` version, while `0.25` (`double`) calls the `percent` version.',
        reading: [
          'What happens if you remove `&` from `int& bill`?',
          'Without `&`, `bill` is passed by value, so `addTip` only modifies its own private copy and throws it away when the function returns—`bill` in `main()` would stay `1000`! Adding `&` makes `bill` an alias for the caller\'s variable.',
          'Notice `static_cast<int>(bill * percent)`: converting `double` back to `int` explicitly tells both the compiler and human readers that you intend to drop any fractional cent, keeping `-Wall` clean.',
          'Can two overloaded functions differ ONLY by their return type?',
          'No! Overloads must differ in their parameter list (parameter types or count), because callers can ignore a return value and the compiler would not know which version to pick.',
        ],
        experiment: [
          'addTip(bill, 200);',
          'addTip(bill, 400);',
          'Adding a `400c` flat tip brings `bill` to `1400c`, then `25%` adds `350c`, printing `Final: 1750c`.',
          'Final: 1750c',
        ],
        notes: [
          [
            'Include `<iostream>` for printing the final bill.',
            '#include',
            'iostream ready',
            'Provides `std::cout`.',
            'Required for console output.',
          ],
          [
            'Define the first `addTip` overload accepting a mutable `int&` bill and whole `int` cents.',
            'addTip (int)',
            '(int&, int) -> void',
            'Selected automatically when the second argument is an `int` like `200`.',
            'Removing `&` would stop `bill` in `main()` from changing.',
          ],
          [
            'Add `cents` directly onto the caller\'s `bill`.',
            'bill += cents',
            '1000 -> 1200',
            'Mutates the original variable in `main()` through the reference.',
            'Try printing `bill` inside `addTip` to watch it update live.',
          ],
          [
            'Close the first `addTip` overload.',
            '}',
            'end of addTip',
            'Returns control to `main()` with `bill` updated.',
            'No return statement needed for `void`.',
          ],
          [
            'Define a second `addTip` overload taking a `double percent` instead of `int cents`.',
            'addTip (double)',
            '(int&, double) -> void',
            'Same name, different parameter type—C++ picks this version for `0.25`.',
            'Overloading keeps one clean verb (`addTip`) for both flat and percentage tips.',
          ],
          [
            'Compute `bill * percent`, cast to `int`, and add it to the caller\'s `bill`.',
            'bill += ...',
            '1200 -> 1500',
            '`static_cast<int>` makes the `double`-to-`int` conversion explicit and warning-free.',
            'Change `0.25` to `0.50` in `main()` to add a 50% tip instead.',
          ],
          [
            'Close the second `addTip` overload.',
            '}',
            'end of addTip',
            'Returns control to `main()` with `bill` now at `1500`.',
            'Matches the opening `{`.',
          ],
          [
            'Start `main()` to apply both tips to one bill.',
            'main()',
            'entry point',
            'Holds the single `bill` variable that both calls mutate.',
            'Execution begins here.',
          ],
          [
            'Initialize `bill` to `1000` cents ($10.00).',
            'bill',
            '1000',
            'Must be a non-`const` variable so it can bind to `int&`.',
            'Try adding `const` before `int bill`—the compiler refuses to pass it to `int&`.',
          ],
          [
            'Call the `int` overload of `addTip`, raising `bill` from `1000` to `1200`.',
            'call (int)',
            'bill = 1200',
            '`200` is an `int`, so C++ selects `addTip(int&, int)`.',
            'Notice how passing `200.0` would call the `double` overload instead!',
          ],
          [
            'Call the `double` overload of `addTip`, adding 25% (`300`) to reach `1500`.',
            'call (double)',
            'bill = 1500',
            '`0.25` is a `double`, so C++ selects `addTip(int&, double)`.',
            'Because `bill` was mutated by the first call, 25% is taken on `1200`.',
          ],
          [
            'Print the updated `bill` after both overloads ran.',
            'Output',
            'Final: 1500c',
            'Proves both `addTip` calls modified `main()`\'s `bill` in place.',
            'Swap the two `addTip` lines to see how order changes the percentage base.',
          ],
          [
            'Return `0` to exit cleanly.',
            'return',
            '0 (success)',
            'Reports normal completion.',
            'Standard exit code.',
          ],
          [
            'Close `main()`.',
            '}',
            'end of main',
            'Finishes the program.',
            'Matches `int main() {`.',
          ],
        ],
      },
    ],
  },
]
