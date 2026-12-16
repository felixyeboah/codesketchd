import type {ExtraChapter} from '../more/types.ts'

export const zigChapters1: ExtraChapter[] = [
  {
    title: 'Hello, Zig!',
    description: 'Open a tiny café with Zig. Print your first sign, format values into order tickets, and choose between fixed constants and changeable variables.',
    lessons: [
      {
        title: 'Print your first line',
        idea: 'Plug in the glowing sign outside your café. Import Zig\'s standard library and call `std.debug.print` inside `pub fn main() void`.',
        labels: ['Import std', 'Enter main', 'Light sign'],
        board: ['page main.zig', 'gear', 'screen Open for tea!'],
        steps: [
          'Bring in the standard library at the top with `const std = @import("std");`.',
          'Define `pub fn main() void` as the entry point where Zig starts running your program.',
          'Call `std.debug.print("Open for tea!\\n", .{});` with `\\n` for a newline and `.{}` for an empty arguments tuple.',
        ],
        code: `const std = @import("std");

pub fn main() void {
    std.debug.print("Open for tea!\\n", .{});
}`,
        output: 'Open for tea!',
        task: 'Change `"Open for tea!\\n"` to your own café greeting inside double quotes and run it. Then remove `.{}` for a second to see how Zig reminds you that `print` always expects a format-arguments tuple.',
        question: 'Why does `std.debug.print("Open for tea!\\n", .{});` end with `.{}`?',
        choices: ['`print` always takes a tuple of format arguments, even when empty', '`.{}` adds a newline automatically', '`.{}` imports the `std` library'],
        answer: 0,
        why: 'Zig\'s `std.debug.print` requires two arguments: a compile-time format string and an anonymous tuple of values to substitute, which is `.{}` when there are none.',
        reading: [
          'Why is `main` marked `pub fn main() void`?',
          'In Zig, every file is a struct whose top-level declarations are private by default. Marking `main` with `pub` exposes it to the Zig startup code so the runtime can call it when your program launches. The return type `void` means `main` does not return a value or an error.',
          'Forgetting `\\n` at the end of the format string means `std.debug.print` does not start a new line—unlike `println` in other languages, Zig makes newlines explicit.',
          'What does the `@` prefix on `@import("std")` mean?',
          'Names starting with `@` are built-in compiler functions provided directly by Zig itself, rather than ordinary functions defined in a library.',
        ],
        experiment: [
          '"Open for tea!\\n"',
          '"Fresh coffee!\\n"',
          'Replacing the string literal keeps valid Zig syntax and updates the café sign to `Fresh coffee!`.',
          'Fresh coffee!',
        ],
        notes: [
          [
            'Import Zig\'s standard library and bind it to the constant `std`.',
            'std',
            'standard library',
            '`@import("std")` gives you access to printing, math, memory tools, and collections without extra setup.',
            'Try renaming `std` to `lib` and calling `lib.debug.print(...)`—the name is just an ordinary constant.',
          ],
          [
            'Declare the public entry point `main` that returns nothing (`void`).',
            'main',
            'entry point',
            'Zig looks for a `pub fn main` to know where execution begins.',
            'Remove `pub` to see the compiler explain that `main` must be public.',
          ],
          [
            'Print `"Open for tea!"` followed by a newline using an empty `.{}` argument tuple.',
            'Output',
            'Open for tea!',
            '`std.debug.print` checks your format string against the tuple at compile time so mismatches never slip into production.',
            'Duplicate this line with `"Come on in!\\n"` underneath to print a two-line welcome sign.',
          ],
          [
            'Close the `main` function block.',
            'block',
            'end main',
            'Curly braces `{ ... }` group the statements that belong to `main`.',
            'Add a second `std.debug.print` call just above this closing brace to print a closing note.',
          ],
        ],
      },
      {
        title: 'Format values into text',
        idea: 'Hand-written order tickets blend fixed labels with changing numbers. Use `{d}` for numbers and `{s}` for strings inside `std.debug.print`.',
        labels: ['Store values', 'Fill slots', 'Print ticket'],
        board: ['box Matcha', 'cup 2', 'screen Order: 2 Matcha'],
        steps: [
          'Bind `"Matcha"` to `drink` and `2` to `cups` using `const`.',
          'Write `"Order: {d} {s}\\n"` so `{d}` formats the decimal number and `{s}` formats the string.',
          'Pass `.{ cups, drink }` in the exact same left-to-right order as the placeholders.',
        ],
        code: `const std = @import("std");

pub fn main() void {
    const drink = "Matcha";
    const cups = 2;
    std.debug.print("Order: {d} {s}\\n", .{ cups, drink });
}`,
        output: 'Order: 2 Matcha',
        task: 'Change `drink` to `"Espresso"` and `cups` to `3`, then run it. Next, swap `cups` and `drink` inside `.{ ... }` for a moment to see Zig catch the `{d}` vs `{s}` type mismatch at compile time.',
        question: 'Which format specifier prints a string slice like `"Matcha"` in `std.debug.print`?',
        choices: ['`{d}`', '`{s}`', '`{t}`'],
        answer: 1,
        why: '`{s}` formats string slices (`[]const u8`), while `{d}` formats decimal numbers like integers and floats.',
        reading: [
          'Why does Zig separate `{d}` and `{s}` instead of guessing?',
          'Zig validates format strings at compile time. Because a string in Zig is really a slice of bytes (`u8`), writing `{s}` tells the formatter to print those bytes as text instead of a list of raw byte numbers. Writing `{d}` tells it to format a number in base 10.',
          'If the number of `{...}` placeholders does not match the number of items in `.{ ... }`, Zig refuses to compile—you cannot accidentally leave an unused argument behind.',
          'Can you format an expression like `cups * 2` directly inside `.{ ... }`?',
          'Yes! Writing `.{ cups * 2, drink }` computes `4` and slots `4` into `{d}` without needing an extra variable.',
        ],
        experiment: [
          'const cups = 2;',
          'const cups = 4;',
          'Updating `cups` feeds `4` into the `{d}` slot of `std.debug.print`, printing `Order: 4 Matcha`.',
          'Order: 4 Matcha',
        ],
        notes: [
          [
            'Import the Zig standard library so `std.debug.print` is available.',
            'std',
            'standard library',
            'Every Zig file explicitly imports what it needs, keeping dependencies obvious.',
            'Nothing else is needed at the top of the file for formatted printing.',
          ],
          [
            'Start the `main` function where the order ticket is built.',
            'main',
            'entry point',
            'Code inside `main` runs from top to bottom.',
            'You can declare as many local constants inside `main` as you use.',
          ],
          [
            'Store the string literal `"Matcha"` in an immutable constant `drink`.',
            'drink',
            'Matcha',
            'String literals are UTF-8 byte arrays that coerce cleanly to `[]const u8` for `{s}`.',
            'Change `"Matcha"` to `"Chai"` to print a chai order.',
          ],
          [
            'Store the whole number `2` in an immutable constant `cups`.',
            'cups',
            '2',
            'Integer literals without a type annotation are `comptime_int` and work seamlessly with `{d}`.',
            'Change `2` to `5` to print a five-cup ticket.',
          ],
          [
            'Format `cups` into `{d}` and `drink` into `{s}`, then print the line.',
            'Output',
            'Order: 2 Matcha',
            'Positional matching pairs the first tuple item with the first placeholder and the second with the second.',
            'Try `{s} x{d}` with `.{ drink, cups }` to put the drink name first.',
          ],
          [
            'End the `main` function.',
            'block',
            'end main',
            'Zig checks that every declared constant in this block was actually used before finishing compilation.',
            'Try commenting out `drink` from the print call to see Zig\'s unused-constant error.',
          ],
        ],
      },
      {
        title: 'Immutable `const` vs mutable `var`',
        idea: 'Menu prices stay fixed while the cup counter ticks upward. Use `const` by default and reach for `var` only when a value must change.',
        labels: ['Lock price', 'Bump cups', 'Print bill'],
        board: ['lock 250', 'math 3*250', 'screen 3 cups = 750c'],
        steps: [
          'Lock the unit price with `const price: u32 = 250;` so it can never be overwritten by mistake.',
          'Declare `var cups: u32 = 2;` with an explicit `u32` type so Zig knows how much memory to reserve for a changing count.',
          'Increment `cups += 1;` and print the updated count and total `cups * price`.',
        ],
        code: `const std = @import("std");

pub fn main() void {
    const price: u32 = 250;
    var cups: u32 = 2;
    cups += 1;
    std.debug.print("{d} cups = {d}c\\n", .{ cups, cups * price });
}`,
        output: '3 cups = 750c',
        task: 'Change `var cups` to `const cups` for a second and run it—Zig immediately blocks the reassignment. Then switch it back and add a second `cups += 1;` to order four cups.',
        question: 'What happens in Zig if you declare a `var` and never modify it?',
        choices: ['Zig silently converts it to `const`', 'Zig raises a compile error telling you to use `const` instead', 'The program crashes at runtime'],
        answer: 1,
        why: 'Zig enforces `const` whenever a variable is never mutated, catching accidental mutability at compile time.',
        reading: [
          'Why did `var cups: u32 = 2;` need an explicit `: u32` type?',
          'A bare number like `2` is a `comptime_int` with arbitrary precision, which only exists at compile time. A runtime `var` needs a concrete machine size—like `u32` (an unsigned 32-bit integer)—so Zig knows how many bytes to allocate on the stack.',
          'Zig treats both unused variables and never-mutated `var` bindings as compile errors. If a value does not change, declare it `const`.',
          'What does `u32` mean in `const price: u32 = 250;`?',
          'The `u` stands for unsigned (zero or positive only), and `32` means 32 bits of storage—holding whole numbers from `0` up to `4,294,967,295`.',
        ],
        experiment: [
          'cups += 1;',
          'cups += 2;',
          'Adding `2` instead of `1` raises `cups` from `2` to `4`, multiplying `4 * 250` to print `4 cups = 1000c`.',
          '4 cups = 1000c',
        ],
        notes: [
          [
            'Import the standard library for `std.debug.print`.',
            'std',
            'standard library',
            'Keeping imports at line 1 makes dependencies easy to scan.',
            'This line stays the same across almost every Zig program.',
          ],
          [
            'Enter the `main` function.',
            'main',
            'entry point',
            'Local `const` and `var` bindings live on `main`\'s stack frame.',
            'All statements inside execute sequentially.',
          ],
          [
            'Bind an immutable unsigned 32-bit integer `price` to `250` cents.',
            'price',
            '250',
            'Using `const` guarantees the unit price cannot accidentally change mid-order.',
            'Change `250` to `300` to see the total rise to `900c`.',
          ],
          [
            'Declare a mutable unsigned 32-bit integer `cups` starting at `2`.',
            'cups',
            '2',
            'Using `var` grants permission to update `cups` on the next line.',
            'Change the starting count to `1` so `cups += 1` produces `2 cups = 500c`.',
          ],
          [
            'Add `1` to `cups`, changing its value from `2` to `3`.',
            'cups',
            '3',
            '`cups += 1` is shorthand for `cups = cups + 1`.',
            'Try `cups *= 2;` to double the order to `4` cups.',
          ],
          [
            'Print the final cup count and the product `cups * price`.',
            'Output',
            '3 cups = 750c',
            'Both `cups` and `price` are `u32`, so multiplying them produces a `u32` total cleanly.',
            'Print `price` too by adding `" @ {d}c"` and `price` to the tuple.',
          ],
          [
            'Close the `main` function.',
            'block',
            'end main',
            'Everything declared inside `main` was used and `cups` was mutated, so the compiler is happy.',
            'Try deleting `cups += 1;` to see Zig insist that `cups` should be `const`.',
          ],
        ],
      },
    ],
  },
  {
    title: 'Numbers & Values',
    description: 'Pick exact integer widths, work with decimals, switch exhaustively over enums, and bundle mixed fields into anonymous tuples.',
    lessons: [
      {
        title: 'Sized integers and floats',
        idea: 'Every number on a café ticket has a natural shape: small cup counts (`u8`), temperatures that can go below zero (`i32`), list positions (`usize`), and decimal prices (`f64`).',
        labels: ['Pick widths', 'Format float', 'Print ticket'],
        board: ['box u8/i32', 'coins 3.50', 'screen #1: 3 cups @ 3.50 (-4C)'],
        steps: [
          'Choose `u8` for a small non-negative cup count, `i32` for a signed temperature that can be negative, and `usize` for an index.',
          'Store the decimal price in an `f64` floating-point constant.',
          'Format the float to two decimal places with `{d:.2}` so `3.5` prints cleanly as `3.50`.',
        ],
        code: `const std = @import("std");

pub fn main() void {
    const cups: u8 = 3;
    const temp: i32 = -4;
    const idx: usize = 1;
    const price: f64 = 3.50;
    std.debug.print("#{d}: {d} cups @ {d:.2} ({d}C)\\n", .{ idx, cups, price, temp });
}`,
        output: '#1: 3 cups @ 3.50 (-4C)',
        task: 'Try setting `cups` to `-1` or `300` to see Zig reject values outside `u8` (`0..255`) at compile time. Then change `{d:.2}` to `{d:.1}` to format the price with one decimal place.',
        question: 'Which Zig integer type can store negative numbers like `-4`?',
        choices: ['`u8`', '`usize`', '`i32`'],
        answer: 2,
        why: 'Signed integer types start with `i` (like `i32`), allowing both negative and positive values; `u8` and `usize` are unsigned (`0` and up).',
        reading: [
          'Why does Zig let you pick exact bit widths like `u8` and `i32`?',
          'Systems code cares about memory layout and range. `u8` fits in a single byte (`0` to `255`), `i32` uses 4 bytes and handles negatives, `usize` matches the machine\'s pointer width for indexing slices and arrays, and `f64` gives standard double-precision decimals.',
          'Zig never silently truncates or mixes signed and unsigned integers. If you try to store `-4` in a `u8`, the compiler stops you right away.',
          'What does `.2` inside `{d:.2}` control?',
          'It sets the precision to exactly 2 digits after the decimal point, so `3.50` prints as `3.50` instead of `3.5` or scientific notation.',
        ],
        experiment: [
          'const temp: i32 = -4;',
          'const temp: i32 = 68;',
          'Changing `temp` to a positive `i32` updates the temperature in the printout to `68C`.',
          '#1: 3 cups @ 3.50 (68C)',
        ],
        notes: [
          [
            'Import the standard library for `std.debug.print`.',
            'std',
            'standard library',
            'Formatting specs like `{d:.2}` are built right into `std.fmt`, which `std.debug.print` uses.',
            'No extra math or formatting import is needed.',
          ],
          [
            'Start the `main` function.',
            'main',
            'entry point',
            'We declare four typed numeric constants inside `main`.',
            'Notice each type annotation follows `name: Type = value;`.',
          ],
          [
            'Store `3` in an unsigned 8-bit integer (`u8`, range `0..255`).',
            'cups',
            '3',
            '`u8` is compact and makes negative cup counts impossible.',
            'Try `const cups: u8 = 255;`—the highest value a `u8` can hold.',
          ],
          [
            'Store `-4` in a signed 32-bit integer (`i32`) for an iced drink temperature.',
            'temp',
            '-4',
            'Signed types start with `i` so negative values are valid.',
            'Change `-4` to `-10` to make the drink extra frosty.',
          ],
          [
            'Store `1` in `usize`, the pointer-sized unsigned type used for indexing.',
            'idx',
            '1',
            'Zig uses `usize` for array lengths and indices so code works identically on 32-bit and 64-bit machines.',
            'Change `1` to `7` to print ticket `#7`.',
          ],
          [
            'Store `3.50` in a 64-bit floating-point number (`f64`).',
            'price',
            '3.50',
            '`f64` represents fractional numbers with high precision.',
            'Change `3.50` to `4.25` to update the printed price.',
          ],
          [
            'Print all four values, formatting `price` with two decimal places via `{d:.2}`.',
            'Output',
            '#1: 3 cups @ 3.50 (-4C)',
            'Using `{d:.2}` keeps currency-like floats readable without trailing scientific notation.',
            'Try `{d:.3}` to display `3.500`.',
          ],
          [
            'Close the `main` function.',
            'block',
            'end main',
            'Every constant was used in the `print` tuple, so compilation succeeds cleanly.',
            'Zig checks all four types at compile time.',
          ],
        ],
      },
      {
        title: 'Booleans, enums, and `switch`',
        idea: 'Cup sizes belong to a fixed menu: `small`, `medium`, or `large`. Pair an `enum` with an exhaustive `switch` expression so you can never forget a size.',
        labels: ['Define enum', 'Switch size', 'Print price'],
        board: ['test size', 'groups =>', 'screen iced=true price=350c'],
        steps: [
          'Define `const Size = enum { small, medium, large };` above `main`.',
          'Store a `bool` flag `iced` and pick `Size.large` as the ordered size.',
          'Compute `cents` directly from a `switch (size)` expression that handles every enum variant.',
        ],
        code: `const std = @import("std");

const Size = enum { small, medium, large };

pub fn main() void {
    const iced: bool = true;
    const size = Size.large;
    const cents: u32 = switch (size) {
        .small => 250,
        .medium => 300,
        .large => 350,
    };
    std.debug.print("iced={} price={d}c\\n", .{ iced, cents });
}`,
        output: 'iced=true price=350c',
        task: 'Comment out the `.medium => 300,` arm and run it to see Zig enforce exhaustive `switch` coverage. Then restore it and add a `.tall` variant to `Size` along with its own price.',
        question: 'What happens if a `switch` on a Zig `enum` omits one of its variants and has no `else` branch?',
        choices: ['It defaults to `0` at runtime', 'The compiler rejects the program with a missing-case error', 'It falls through to the last branch'],
        answer: 1,
        why: 'Zig requires `switch` to be exhaustive: every possible `enum` value must be handled explicitly (or via `else`), preventing forgotten cases.',
        reading: [
          'Why do the `switch` arms write `.small` instead of `Size.small`?',
          'Because Zig already knows `size` has type `Size`, it lets you use enum literal shorthand `.small`, `.medium`, and `.large`. And because `switch` is an expression in Zig, it produces a value you can assign directly to `const cents: u32`.',
          'Unlike C or JavaScript, Zig `switch` arms never fall through to the next case—there is no `break` keyword needed.',
          'How does `{}` format a `bool` in `std.debug.print`?',
          'The default `{}` specifier prints `bool` values as `true` or `false`.',
        ],
        experiment: [
          'const size = Size.large;',
          'const size = Size.small;',
          'Switching `size` to `Size.small` takes the `.small => 250` arm, printing `iced=true price=250c`.',
          'iced=true price=250c',
        ],
        notes: [
          [
            'Import the standard library for printing.',
            'std',
            'standard library',
            'Top-level imports sit alongside top-level type definitions like `Size`.',
            'Enums are defined with `const` just like imports because types are compile-time values in Zig.',
          ],
          [
            'Define an `enum` named `Size` with three allowed cup sizes.',
            'Size',
            'enum (3 cases)',
            'Using an `enum` prevents typos like `"larg"` that plain strings would allow.',
            'Add `extra` to the list and give it a branch in `switch` to support a fourth size.',
          ],
          [
            'Enter the `main` function.',
            'main',
            'entry point',
            'Inside `main`, we inspect a `bool` and a `Size` value.',
            'Notice how `Size` defined above is visible everywhere in this file.',
          ],
          [
            'Store the boolean `true` in `iced` to track whether the drink has ice.',
            'iced',
            'true',
            'A `bool` can only ever be `true` or `false`.',
            'Change `true` to `false` to print `iced=false`.',
          ],
          [
            'Pick `Size.large` as the current order\'s cup size.',
            'size',
            'Size.large',
            'Zig infers the type `Size` from `Size.large`.',
            'Change `Size.large` to `Size.medium` to print `price=300c`.',
          ],
          [
            'Begin a `switch` expression on `size` whose result initializes `cents`.',
            'switch',
            'Size.large',
            'Assigning directly from `switch` lets `cents` stay `const` instead of declaring an uninitialized `var`.',
            'Remember the semicolon after the closing `};` because this is a `const` declaration.',
          ],
          [
            'Return `250` cents when `size` is `.small`.',
            '.small',
            '250',
            'The leading dot `.small` uses Zig\'s inferred enum syntax.',
            'Raise `.small` to `275` to test a price bump.',
          ],
          [
            'Return `300` cents when `size` is `.medium`.',
            '.medium',
            '300',
            'Each arm maps cleanly with `=>` and ends with a comma.',
            'Change `size` to `Size.medium` to hit this branch.',
          ],
          [
            'Return `350` cents when `size` is `.large` (the matching arm here).',
            '.large',
            '350',
            'Because `size` is `Size.large`, `cents` receives `350`.',
            'Change `350` to `400` to see the printed price jump to `400c`.',
          ],
          [
            'End the `switch` expression and finish declaring `cents`.',
            'cents',
            '350',
            'Every `Size` variant is covered, so Zig confirms the `switch` is exhaustive.',
            'If you remove one arm, the compiler names the exact missing tag.',
          ],
          [
            'Print both the `iced` boolean and the switched `cents` price.',
            'Output',
            'iced=true price=350c',
            '`{}` formats the `bool` while `{d}` formats the `u32`.',
            'Try printing `@tagName(size)` with `{s}` to include `"large"` in the line.',
          ],
          [
            'Close `main`.',
            'block',
            'end main',
            'All values are immutable and verified at compile time.',
            'Enums + `switch` are one of Zig\'s cleanest ways to model state.',
          ],
        ],
      },
      {
        title: 'Anonymous tuples and compile-time indexing',
        idea: 'Need a quick tray holding a drink name, a cup count, and a to-go flag without defining a whole struct? Pack them into an anonymous tuple `.{ ... }` and index by position.',
        labels: ['Pack tuple', 'Read slots', 'Print order'],
        board: ['box .{...}', 'cup order[1]', 'screen 2x Oat Latte (to_go=true)'],
        steps: [
          'Create `const order = .{ "Oat Latte", 2, true };` to group three different types in one value.',
          'Read each field by its compile-time position: `order[0]`, `order[1]`, and `order[2]`.',
          'Print all three unpacked fields with `std.debug.print`.',
        ],
        code: `const std = @import("std");

pub fn main() void {
    const order = .{ "Oat Latte", 2, true };
    const drink = order[0];
    const cups = order[1];
    const to_go = order[2];
    std.debug.print("{d}x {s} (to_go={})\\n", .{ cups, drink, to_go });
}`,
        output: '2x Oat Latte (to_go=true)',
        task: 'Add a fourth element `350` (the price in cents) to `order`, read it via `order[3]`, and print it at the end of the line. Notice you already used `.{ ... }` every time you called `std.debug.print`!',
        question: 'Why must the index in `order[0]` be known at compile time for a mixed-type tuple?',
        choices: ['Because each slot can have a different type, so Zig must know which slot you mean at compile time', 'Because Zig tuples can only hold strings', 'Because runtime indices are forbidden in Zig arrays too'],
        answer: 0,
        why: 'In `.{ "Oat Latte", 2, true }`, slot `0` is a string, slot `1` is a number, and slot `2` is a `bool`. Zig resolves `order[0]` at compile time so the resulting type is known statically.',
        reading: [
          'Wait—is `.{ cups, drink, to_go }` in `std.debug.print` also a tuple?',
          'Yes! Anonymous tuples `.{ ... }` are the exact same feature you have been passing to `std.debug.print` since Lesson 1.1. A tuple is simply an anonymous struct whose fields are numbered `"0"`, `"1"`, `"2"`, and so on, which you can index with `[0]`, `[1]`, `[2]`.',
          'Because tuple elements can have different types, you cannot index a mixed tuple with a runtime `var i: usize`. Use a compile-time constant index (or an `inline for`) instead.',
          'How do you find out how many items are in a tuple?',
          'Read `order.len`—it evaluates at compile time to `3` for our three-item order tuple.',
        ],
        experiment: [
          'const order = .{ "Oat Latte", 2, true };',
          'const order = .{ "Chai", 3, false };',
          'Swapping the three tuple elements updates `order[0]`, `order[1]`, and `order[2]` together, printing `3x Chai (to_go=false)`.',
          '3x Chai (to_go=false)',
        ],
        notes: [
          [
            'Import `std` for formatted printing.',
            'std',
            'standard library',
            'Tuples are a core language feature—no import is needed to build them.',
            'We only need `std` for `std.debug.print`.',
          ],
          [
            'Enter `main`.',
            'main',
            'entry point',
            'All tuple packing and indexing happens inside `main`.',
            'The compiler resolves the tuple\'s exact field types here.',
          ],
          [
            'Pack a string, a number, and a boolean into an anonymous tuple `order`.',
            'order',
            '.{ "Oat Latte", 2, true }',
            'The leading dot `.{ ... }` tells Zig to infer an anonymous tuple type from the elements.',
            'Try changing `"Oat Latte"` to `"Cold Brew"` to update slot `0`.',
          ],
          [
            'Read slot `0` (`"Oat Latte"`) from `order` at compile time.',
            'drink',
            'Oat Latte',
            'Zero-based indexing means `order[0]` is always the first element.',
            'Notice `drink` automatically gets the string literal type from slot `0`.',
          ],
          [
            'Read slot `1` (`2`) from `order` at compile time.',
            'cups',
            '2',
            'Slot `1` holds the cup count without needing to cast or unwrap anything.',
            'Change `2` in `order` to `5` and `cups` becomes `5`.',
          ],
          [
            'Read slot `2` (`true`) from `order` at compile time.',
            'to_go',
            'true',
            'Slot `2` is a `bool`, living right next to a string and an integer in the same tuple.',
            'Flip `true` to `false` for a dine-in mug.',
          ],
          [
            'Print the unpacked tuple fields in one formatted order line.',
            'Output',
            '2x Oat Latte (to_go=true)',
            'Notice `.{ cups, drink, to_go }` is itself another anonymous tuple passed to `print`.',
            'Try printing `order.len` with `{d}` to confirm the tuple has `3` fields.',
          ],
          [
            'Close `main`.',
            'block',
            'end main',
            'Every unpacked constant was used, keeping the compiler satisfied.',
            'For larger records with named fields, you will upgrade to a `struct` later.',
          ],
        ],
      },
    ],
  },
  {
    title: 'Control Flow',
    description: 'Steer your café logic with value-producing `if` expressions, `while` loops with continue clauses, and `for` loops over ranges and slices.',
    lessons: [
      {
        title: '`if` / `else` statements and expressions',
        idea: 'Small orders go by hand, big orders need a tray. In Zig, `if` / `else` works both to choose a value inline and to branch between blocks of statements.',
        labels: ['Pick carrier', 'Branch block', 'Print order'],
        board: ['test cups >= 3', 'check true', 'screen Bulk order: tray'],
        steps: [
          'Use `if (cups >= 3) "tray" else "hand"` as an expression to initialize `const carrier`.',
          'Use an `if (cups >= 3) { ... } else { ... }` statement to choose which message to print.',
          'Run the program to see `Bulk order: tray`.',
        ],
        code: `const std = @import("std");

pub fn main() void {
    const cups: u32 = 4;
    const carrier = if (cups >= 3) "tray" else "hand";
    if (cups >= 3) {
        std.debug.print("Bulk order: {s}\\n", .{carrier});
    } else {
        std.debug.print("Single order: {s}\\n", .{carrier});
    }
}`,
        output: 'Bulk order: tray',
        task: 'Change `cups` to `1` and run it to take the `else` branch. Then add an `else if (cups == 2)` branch that prints `"Pair order: {s}\\n"`.',
        question: 'How do you write a ternary-style conditional value in Zig?',
        choices: ['`cups >= 3 ? "tray" : "hand"`', '`if (cups >= 3) "tray" else "hand"`', '`match cups >= 3 => "tray"`'],
        answer: 1,
        why: 'Zig has no `? :` ternary operator—instead, `if (cond) a else b` is an expression that produces a value directly.',
        reading: [
          'Why does Zig not have a `? :` ternary operator?',
          'Zig aims for one clear way to do things. Because `if (cond) a else b` already evaluates to a value, you use the same readable `if` / `else` syntax whether you are choosing a single value for a `const` or branching between multi-line blocks.',
          'The condition inside `if (...)` must be an actual `bool`—Zig does not treat `0` or non-empty strings as truthy or falsy.',
          'Why did `const carrier = if (...) "tray" else "hand";` need an `else` branch?',
          'When `if` is used as a value expression, both outcomes must supply a value so `carrier` is guaranteed to be initialized.',
        ],
        experiment: [
          'const cups: u32 = 4;',
          'const cups: u32 = 2;',
          'Setting `cups` to `2` makes `cups >= 3` false, so `carrier` becomes `"hand"` and the `else` block prints `Single order: hand`.',
          'Single order: hand',
        ],
        notes: [
          [
            'Import `std` for printing.',
            'std',
            'standard library',
            'Control flow keywords like `if` and `else` are built into Zig.',
            'We only import `std` for `std.debug.print`.',
          ],
          [
            'Start `main`.',
            'main',
            'entry point',
            'We evaluate the order size inside `main`.',
            'Every `if` condition here must evaluate to a `bool`.',
          ],
          [
            'Set `cups` to `4` as an unsigned 32-bit integer.',
            'cups',
            '4',
            '`4 >= 3` is `true`, so both `if` checks below will take their first branch.',
            'Try `3`—since `>=` includes equality, `3` still counts as a bulk order.',
          ],
          [
            'Evaluate an `if` / `else` expression to pick `"tray"` or `"hand"` for `carrier`.',
            'carrier',
            'tray',
            'Because `if` produces a value, `carrier` stays `const` without needing a mutable `var`.',
            'Change `>= 3` to `>= 5` to see `carrier` flip to `"hand"`.',
          ],
          [
            'Test `cups >= 3` in an `if` statement to choose which line to print.',
            'if',
            'true (4 >= 3)',
            'Parentheses around the condition are required in Zig.',
            'Try `cups > 0 and cups < 3` to combine conditions with `and`.',
          ],
          [
            'Print the bulk order message using `carrier`.',
            'Output',
            'Bulk order: tray',
            'This branch runs when `cups >= 3` is `true`.',
            'Add `cups` to the format string to print `"Bulk order (4): tray"`.',
          ],
          [
            'Close the `if` block and start the `else` block for smaller orders.',
            'else',
            'skipped',
            'Zig skips this block whenever the `if` condition is `true`.',
            'Lower `cups` to `1` to watch this branch execute instead.',
          ],
          [
            'Print the single order message when `cups < 3`.',
            'else body',
            'not run',
            'Only one of the two `std.debug.print` calls executes on any run.',
            'Change `"Single order"` to `"Quick order"` and set `cups` to `1` to see it.',
          ],
          [
            'Close the `else` block.',
            'block',
            'end if/else',
            'Both branches are cleanly scoped inside braces.',
            'Notice no semicolon is needed after a statement block `}`.',
          ],
          [
            'Close `main`.',
            'block',
            'end main',
            'Control flow finishes cleanly after printing one line.',
            'Next, you will repeat work with `while` loops.',
          ],
        ],
      },
      {
        title: '`while` loops with continue expressions',
        idea: 'Brewing three cups in a row repeats the same step while advancing the counter. Zig\'s `while (cond) : (step)` puts the loop increment right in the header so `continue` can never skip it.',
        labels: ['Start counter', 'Brew loop', 'Print total'],
        board: ['cup i = 1', 'loop while < 4', 'screen Done: 3 ready'],
        steps: [
          'Start a mutable counter `var i: u32 = 1;`.',
          'Write `while (i < 4) : (i += 1)` so `i += 1` runs automatically at the end of every iteration.',
          'Print each cup inside the loop, then print the finished count `i - 1` afterward.',
        ],
        code: `const std = @import("std");

pub fn main() void {
    var i: u32 = 1;
    while (i < 4) : (i += 1) {
        std.debug.print("Brew cup {d}\\n", .{i});
    }
    std.debug.print("Done: {d} ready\\n", .{i - 1});
}`,
        output: 'Brew cup 1\nBrew cup 2\nBrew cup 3\nDone: 3 ready',
        task: 'Add `if (i == 2) continue;` at the top of the loop body and run it. Notice that cup 2 is skipped, yet `i += 1` still runs so the loop never gets stuck!',
        question: 'In `while (i < 4) : (i += 1)`, when does `(i += 1)` execute?',
        choices: ['Only once before the loop begins', 'At the end of every iteration, including when `continue` is used', 'Only after the loop exits'],
        answer: 1,
        why: 'The `: (i += 1)` continue expression runs after each iteration finishes—even if the body jumps early with `continue`—preventing accidental infinite loops.',
        reading: [
          'Why does Zig put `: (i += 1)` in the `while` header instead of using a C-style `for (int i = 0; i < 4; i++)`?',
          'Zig reserves `for` for iterating over collections and ranges, and gives `while` an optional `: (continue_expr)` clause for counted loops. Putting `i += 1` in the header guarantees that an early `continue` inside the loop body still advances `i`.',
          'Watch the stop condition: `while (i < 4)` stops as soon as `i` reaches `4`, which is why the final line prints `i - 1` (`3`) cups brewed.',
          'Is the `: (continue_expr)` part required on every `while` loop?',
          'No—it is completely optional. You can write a plain `while (running) { ... }` whenever you do not need a step expression.',
        ],
        experiment: [
          'while (i < 4) : (i += 1)',
          'while (i < 3) : (i += 1)',
          'Lowering the bound to `i < 3` runs the loop for cups `1` and `2`, then prints `Done: 2 ready`.',
          'Brew cup 1\nBrew cup 2\nDone: 2 ready',
        ],
        notes: [
          [
            'Import `std` for printing each cup as it brews.',
            'std',
            'standard library',
            'Each loop iteration will call `std.debug.print`.',
            'Nothing extra is required for loops.',
          ],
          [
            'Start `main`.',
            'main',
            'entry point',
            'The loop counter lives inside `main`.',
            'Execution flows into the `while` loop from top to bottom.',
          ],
          [
            'Initialize mutable counter `i` to `1` for the first cup.',
            'i',
            '1',
            '`i` must be `var` because the loop\'s continue expression increments it.',
            'Start at `0` if you prefer zero-based cup numbering.',
          ],
          [
            'Repeat while `i < 4`, running `i += 1` at the end of every iteration.',
            'while',
            'i = 1, 2, 3',
            'The `: (i += 1)` clause runs even if the body hits `continue`.',
            'Change `i += 1` to `i += 2` to brew odd-numbered cups `1` and `3`.',
          ],
          [
            'Print the current cup number on its own line.',
            'Output',
            'Brew cup 1..3',
            'This line runs three times with `i` equal to `1`, `2`, and `3`.',
            'Add `"!"` after `{d}` to cheer each brewed cup.',
          ],
          [
            'End the `while` loop body—this triggers `i += 1` and re-checks `i < 4`.',
            'step',
            'i += 1',
            'When `i` becomes `4`, `i < 4` is `false` and the loop exits.',
            'If you ever hit `break;` inside the body, the loop exits immediately without running `i += 1`.',
          ],
          [
            'Print the total number of cups brewed using `i - 1`.',
            'Output',
            'Done: 3 ready',
            'Because `i` stopped at `4`, subtracting `1` gives the exact count of brewed cups (`3`).',
            'Print `{d}` with plain `i` to see that `i` is `4` after the loop ends.',
          ],
          [
            'Close `main`.',
            'block',
            'end main',
            'All four lines have been printed cleanly.',
            'Next, you will use `for` loops to walk slices and ranges directly.',
          ],
        ],
      },
      {
        title: '`for` loops over ranges and slices',
        idea: 'Walk your café menu one drink at a time with `for (menu, 0..) |item, index|`, or repeat a fixed number of steps with a range `for (0..4) |_|`.',
        labels: ['Build menu', 'Walk slice', 'Count range'],
        board: ['array 3 drinks', 'loop for 0..4', 'screen Checked 4 slots'],
        steps: [
          'Store three drink names in a fixed-size array `const menu = [_][]const u8{ "Tea", "Latte", "Mocha" };`.',
          'Loop over `menu` together with `0..` using captures `|item, index|` to get each drink and its position.',
          'Loop over the range `0..4` with `|_|` to discard the unused index while counting `stars`.',
        ],
        code: `const std = @import("std");

pub fn main() void {
    const menu = [_][]const u8{ "Tea", "Latte", "Mocha" };
    for (menu, 0..) |item, index| {
        std.debug.print("{d}: {s}\\n", .{ index + 1, item });
    }
    var stars: u32 = 0;
    for (0..4) |_| {
        stars += 1;
    }
    std.debug.print("Checked {d} slots\\n", .{stars});
}`,
        output: '1: Tea\n2: Latte\n3: Mocha\nChecked 4 slots',
        task: 'Add `"Espresso"` to `menu` and watch `[_]` automatically infer length `4`. Then replace `|_|` with `|slot|` and print `slot` inside the second loop.',
        question: 'Why does the second loop write `for (0..4) |_|` with an underscore?',
        choices: ['`|_|` makes the loop run backwards', 'Zig forbids unused loop captures, so `_` explicitly discards the value', '`|_|` is required on every range loop'],
        answer: 1,
        why: 'Every `for` loop in Zig must capture each input, and Zig rejects unused variables—so `|_|` explicitly tells the compiler you are intentionally ignoring the index.',
        reading: [
          'How does `for (menu, 0..) |item, index|` work?',
          'Zig\'s `for` loop can iterate over multiple inputs in lockstep! Pairing `menu` with the unbounded range `0..` gives you each element as `item` and its `0, 1, 2` position as `index`, stopping automatically when `menu` ends.',
          'Notice `0..4` is half-open: it visits `0`, `1`, `2`, and `3` (four iterations total) and stops before `4`.',
          'What does `[_][]const u8` mean on `menu`?',
          '`[_]` tells Zig to count the array elements (`3`) for you, and `[]const u8` is the slice type for each UTF-8 string in the array.',
        ],
        experiment: [
          'for (0..4) |_|',
          'for (0..6) |_|',
          'Extending the range to `0..6` runs the second loop six times, printing `Checked 6 slots` at the end.',
          '1: Tea\n2: Latte\n3: Mocha\nChecked 6 slots',
        ],
        notes: [
          [
            'Import `std` for printing the menu and slot count.',
            'std',
            'standard library',
            'We use `std.debug.print` inside and after the loops.',
            'No extra import is needed for arrays, slices, or ranges.',
          ],
          [
            'Start `main`.',
            'main',
            'entry point',
            'We will run two `for` loops inside `main`.',
            'Both loops finish cleanly before `main` returns.',
          ],
          [
            'Create a 3-element array of string slices (`[]const u8`) with inferred length `[_]`.',
            'menu',
            '3 drinks',
            '`[_]` lets Zig count the items so you do not have to update `[3]` every time the menu grows.',
            'Add `"Chai"` inside the braces to print a 4-item menu.',
          ],
          [
            'Iterate over `menu` alongside `0..`, capturing each drink in `item` and its zero-based position in `index`.',
            'for',
            '|item, index|',
            'The open-ended range `0..` matches `menu`\'s length automatically.',
            'Start the range at `1..` and print `{d}` with plain `index` to avoid `+ 1`.',
          ],
          [
            'Print the 1-based menu number and drink name.',
            'Output',
            '1: Tea .. 3: Mocha',
            '`index + 1` turns `0, 1, 2` into human-friendly `1, 2, 3`.',
            'Try changing `": "` to `". "` for a numbered list style.',
          ],
          [
            'End the first `for` loop.',
            'block',
            'end menu loop',
            'After `"Mocha"`, the loop finishes automatically with no manual bounds check.',
            'Zig guarantees `index` never goes out of bounds of `menu`.',
          ],
          [
            'Initialize mutable counter `stars` to `0`.',
            'stars',
            '0',
            'We will increment `stars` once per iteration of the range loop.',
            'Change `0` to `10` to start counting from `10`.',
          ],
          [
            'Loop four times over the half-open range `0..4`, discarding each value with `|_|`.',
            'for',
            '0, 1, 2, 3',
            '`0..4` runs for `0`, `1`, `2`, and `3`, stopping before `4`.',
            'Replace `|_|` with `|n|` and add `stars += @intCast(n);` to sum the indices instead.',
          ],
          [
            'Increment `stars` by `1` on each pass through the range.',
            'stars',
            '1 -> 4',
            'After four passes, `stars` reaches `4`.',
            'Try `stars += 2;` to count `8` slots.',
          ],
          [
            'Close the range `for` loop.',
            'block',
            'end range loop',
            'The loop exits after its fourth iteration.',
            'Notice how concise a fixed-count loop is with `for (0..4) |_|`.',
          ],
          [
            'Print the final `stars` count.',
            'Output',
            'Checked 4 slots',
            'Confirms the range `0..4` executed exactly 4 times.',
            'Print `menu.len` alongside `stars` to compare both counts.',
          ],
          [
            'Close `main`.',
            'block',
            'end main',
            'Every variable and loop capture was either used or explicitly discarded with `_`.',
            'Next chapter, you will package reusable café logic into functions.',
          ],
        ],
      },
    ],
  },
  {
    title: 'Functions & Defer',
    description: 'Package reusable café math into typed functions, guarantee reverse-order cleanup with `defer`, and choose between copying values or mutating through pointers.',
    lessons: [
      {
        title: 'Write typed functions',
        idea: 'Stop retyping `cups * cents` on every receipt. Wrap the calculation in a typed function `fn total(cups: u32, cents: u32) u32` and call it whenever you need a bill.',
        labels: ['Define total', 'Call total', 'Print bill'],
        board: ['machine total', 'math 3*250', 'screen Total: 750c'],
        steps: [
          'Declare `fn total(cups: u32, cents: u32) u32` with explicit parameter types and a `u32` return type.',
          'Return `cups * cents` from `total`.',
          'Call `total(3, 250)` inside `main` and print `Total: 750c`.',
        ],
        code: `const std = @import("std");

fn total(cups: u32, cents: u32) u32 {
    return cups * cents;
}

pub fn main() void {
    const bill = total(3, 250);
    std.debug.print("Total: {d}c\\n", .{bill});
}`,
        output: 'Total: 750c',
        task: 'Call `total` a second time for a `2`-cup order at `300` cents and print the combined sum. Then remove a parameter from the return expression to see Zig flag an unused parameter.',
        question: 'In `fn total(cups: u32, cents: u32) u32`, what does the final `u32` specify?',
        choices: ['The maximum number of times `total` can be called', 'The return type of `total`', 'The default value of `cents`'],
        answer: 1,
        why: 'In Zig, a function\'s return type comes directly after the parameter list and before the opening `{`.',
        reading: [
          'Why is `total` written `fn total(...)` without `pub`?',
          'Functions without `pub` are private to the current file, which is ideal for internal helpers. Only `main` (or functions you want other files to `@import`) needs `pub`.',
          'Just like local variables, every function parameter in Zig is immutable (`const`) and must be used—leaving an unused parameter is a compile error.',
          'Can `total` be defined below `main` in the same file?',
          'Yes! Zig resolves top-level declarations regardless of order, so `main` can call `total` whether `total` is written above or below it.',
        ],
        experiment: [
          'const bill = total(3, 250);',
          'const bill = total(5, 250);',
          'Passing `5` cups instead of `3` makes `total` return `1250`, printing `Total: 1250c`.',
          'Total: 1250c',
        ],
        notes: [
          [
            'Import `std` so `main` can print the computed bill.',
            'std',
            'standard library',
            'Helper functions like `total` do not even touch `std`—they are pure math.',
            'Pure helper functions are easy to test and reuse.',
          ],
          [
            'Define a private function `total` taking two `u32` parameters and returning a `u32`.',
            'fn total',
            '(u32, u32) -> u32',
            'Every parameter and the return value have explicit types checked at compile time.',
            'Add a third parameter `tip: u32` and return `cups * cents + tip`.',
          ],
          [
            'Multiply `cups` by `cents` and hand the result back to the caller.',
            'return',
            '750',
            '`return` exits `total` immediately with the computed `u32` value.',
            'Try returning `cups * cents + 50` to include a flat 50c cup fee.',
          ],
          [
            'Close the `total` function body.',
            'block',
            'end total',
            'Because `total` promises to return `u32`, every path through it must return a `u32`.',
            'Try removing the `return` line to see the compiler catch the missing return.',
          ],
          [
            'Enter `main`.',
            'main',
            'entry point',
            'Zig starts execution here, not at `total`.',
            'Even though `total` appears first in the file, it only runs when called.',
          ],
          [
            'Call `total(3, 250)` and bind its return value `750` to `bill`.',
            'bill',
            '750',
            'Zig infers `bill`\'s type as `u32` directly from `total`\'s return type.',
            'Change `250` to `400` to print `Total: 1200c`.',
          ],
          [
            'Print the formatted bill.',
            'Output',
            'Total: 750c',
            'Format `bill` into `{d}` followed by `c` for cents.',
            'Call `total(2, 300)` inline inside `.{ ... }` to print another order.',
          ],
          [
            'Close `main`.',
            'block',
            'end main',
            'Clean, typed helpers keep `main` short and easy to read.',
            'Next, you will learn how `defer` guarantees cleanup when a scope exits.',
          ],
        ],
      },
      {
        title: 'Guaranteed cleanup with `defer`',
        idea: 'When you unlock the café in the morning, you write down the closing chores right next to the opening step. Zig\'s `defer` runs those cleanup lines automatically when the scope exits—in reverse order.',
        labels: ['Schedule defer', 'Serve tea', 'Unwind LIFO'],
        board: ['lock Open shop', 'pipe defer', 'screen Lock door'],
        steps: [
          'Print `"Open shop"` immediately when `main` begins.',
          'Register two `defer` statements: first `"Lock door"`, then `"Wipe bar"`.',
          'Print `"Serve tea"` and watch `main` exit by running `"Wipe bar"` first and `"Lock door"` last.',
        ],
        code: `const std = @import("std");

pub fn main() void {
    std.debug.print("Open shop\\n", .{});
    defer std.debug.print("Lock door\\n", .{});
    defer std.debug.print("Wipe bar\\n", .{});
    std.debug.print("Serve tea\\n", .{});
}`,
        output: 'Open shop\nServe tea\nWipe bar\nLock door',
        task: 'Add a third `defer std.debug.print("Turn off kettle\\n", .{});` right after `"Wipe bar"` and predict the exact four-line order before running.',
        question: 'In what order do multiple `defer` statements in the same block execute?',
        choices: ['Top to bottom (first registered runs first)', 'Reverse order (last registered runs first, LIFO)', 'In random order'],
        answer: 1,
        why: 'Zig runs `defer` statements in LIFO (last-in, first-out) order, unwinding resources in the exact opposite order they were acquired.',
        reading: [
          'Why does `defer` run in reverse (LIFO) order?',
          'Resources often depend on each other: you unlock the door, then turn on the espresso bar, then brew. When closing up, you must wipe the bar *before* locking the door. LIFO unwinding means you write each cleanup right next to its setup and Zig tears everything down in the safe reverse sequence.',
          '`defer` runs whenever the enclosing block exits—whether normally at `}`, via `return`, or via `break` inside a loop.',
          'Can a `defer` run more than one statement?',
          'Yes! Write `defer { ... }` with a block of statements whenever cleanup takes multiple steps.',
        ],
        experiment: [
          'std.debug.print("Serve tea\\n", .{});',
          'std.debug.print("Serve chai\\n", .{});',
          'Updating the main action prints `Serve chai` while both deferred chores still unwind in reverse order afterward.',
          'Open shop\nServe chai\nWipe bar\nLock door',
        ],
        notes: [
          [
            'Import `std` for printing each step of the café shift.',
            'std',
            'standard library',
            'Printing makes the exact `defer` execution order easy to see.',
            'In real programs, `defer` commonly closes files or frees memory.',
          ],
          [
            'Enter `main`, which defines the scope that our `defer` statements attach to.',
            'main',
            'entry point',
            'Every `defer` in this block runs right before `main` returns.',
            'A `defer` inside an `if` or loop block runs when *that* inner block exits.',
          ],
          [
            'Print `"Open shop"` right away as the first line of output.',
            'Output',
            'Open shop',
            'Normal statements run immediately in top-to-bottom order.',
            'This happens before any `defer` is registered.',
          ],
          [
            'Schedule `"Lock door"` to run when `main` exits—it does not print yet.',
            'defer #1',
            'runs last',
            'Because this `defer` is registered first, it will execute last (LIFO).',
            'Swap the two `defer` lines to see `"Lock door"` print before `"Wipe bar"`.',
          ],
          [
            'Schedule `"Wipe bar"` to run when `main` exits—ahead of `"Lock door"`.',
            'defer #2',
            'runs first',
            'The most recently registered `defer` always unwinds first.',
            'Add a `return;` right after this line to verify both defers still run.',
          ],
          [
            'Print `"Serve tea"` before `main` reaches its closing brace.',
            'Output',
            'Serve tea',
            'All normal work finishes before the deferred cleanups begin.',
            'Try adding a second service line like `"Serve scone\\n"` right underneath.',
          ],
          [
            'Exit `main`, triggering `"Wipe bar"` and then `"Lock door"` automatically.',
            'Output',
            'Wipe bar, Lock door',
            'Zig inserts the deferred calls at every exit point of the block for you.',
            'No matter how complex a function grows, cleanup next to setup is never forgotten.',
          ],
        ],
      },
      {
        title: 'Pass by value vs mutate through pointers `*T`',
        idea: 'Handing someone a photocopy of your order slip leaves your original unchanged. Handing them the slip\'s address (`&cups`) as a pointer `*u32` lets them update the real count in place.',
        labels: ['Copy value', 'Pass &cups', 'Mutate n.*'],
        board: ['box cups=2', 'pipe *u32', 'screen after ptr: cups=3'],
        steps: [
          'Call `previewNext(cups)` by value—`cups` stays `2` while `next` gets `3`.',
          'Pass the address `&cups` to `addCup(n: *u32)`, which mutates the original via `n.* += 1`.',
          'Print `cups` before and after `addCup` to see the difference clearly.',
        ],
        code: `const std = @import("std");

fn previewNext(n: u32) u32 {
    return n + 1;
}

fn addCup(n: *u32) void {
    n.* += 1;
}

pub fn main() void {
    var cups: u32 = 2;
    const next = previewNext(cups);
    std.debug.print("after copy: cups={d} next={d}\\n", .{ cups, next });
    addCup(&cups);
    std.debug.print("after ptr: cups={d}\\n", .{cups});
}`,
        output: 'after copy: cups=2 next=3\nafter ptr: cups=3',
        task: 'Call `addCup(&cups);` a second time before the last `print` to bump `cups` to `4`. Then try changing `var cups` to `const cups` to see Zig block taking a mutable `*u32` pointer to a constant.',
        question: 'In `fn addCup(n: *u32) void`, what does `n.*` mean?',
        choices: ['Multiply `n` by itself', 'Dereference the pointer `n` to read or modify the `u32` it points to', 'Create a new pointer to `n`'],
        answer: 1,
        why: 'Zig uses postfix `.*` to dereference a pointer, so `n.* += 1` adds `1` directly to the `u32` stored at the address `n`.',
        reading: [
          'Why does Zig write `n.*` instead of `*n` like C?',
          'Postfix `.*` reads smoothly from left to right and chains cleanly with field access and indexing—no awkward parentheses like `(*p).field`. In types, `*u32` means a single-item pointer to a mutable `u32`; `&cups` takes the address of `cups`.',
          'You can only pass `&cups` to `*u32` when `cups` is declared `var`. Taking `&` of a `const` gives a `*const u32`, which forbids mutation at compile time.',
          'Can `addCup` modify `n` if the parameter type were `n: *const u32`?',
          'No—`*const u32` is a read-only pointer, so `n.* += 1` would be rejected by the compiler.',
        ],
        experiment: [
          'n.* += 1;',
          'n.* += 2;',
          'Adding `2` through the pointer `n.*` increases `cups` from `2` to `4`, printing `after ptr: cups=4`.',
          'after copy: cups=2 next=3\nafter ptr: cups=4',
        ],
        notes: [
          [
            'Import `std` for printing the before-and-after cup counts.',
            'std',
            'standard library',
            'Pointers (`&`, `*T`, `.*`) are core Zig syntax.',
            'We only need `std` for `std.debug.print`.',
          ],
          [
            'Define `previewNext`, which receives `n` by value (an immutable `u32`).',
            'previewNext',
            'by value',
            'Because `n` is passed by value, `previewNext` cannot alter the caller\'s `cups`.',
            'Try writing `n += 1;` inside here—Zig refuses because parameters are immutable.',
          ],
          [
            'Return `n + 1` without touching the caller\'s variable.',
            'return',
            '3',
            'Computes the next cup count cleanly and hands it back.',
            'Change `n + 1` to `n + 5` to preview a 5-cup bump without changing `cups`.',
          ],
          [
            'Close `previewNext`.',
            'block',
            'end previewNext',
            'The caller\'s `cups` remains completely untouched.',
            'Use pass-by-value whenever a function only needs to read a value.',
          ],
          [
            'Define `addCup`, which takes a mutable pointer `n: *u32` and returns `void`.',
            'addCup',
            'pointer *u32',
            'The `*u32` type makes mutation explicit right in the function signature.',
            'Change `*u32` to `*const u32` to see Zig block the write on the next line.',
          ],
          [
            'Dereference `n` with `n.*` and add `1` directly to the caller\'s variable.',
            'n.*',
            '2 -> 3',
            '`n.*` follows the address back to `cups` in `main` and updates it in place.',
            'Try `n.* *= 2;` to double `cups` in place.',
          ],
          [
            'Close `addCup`.',
            'block',
            'end addCup',
            'No `return` value is needed because `cups` was updated through its pointer.',
            'Explicit pointers make it obvious at every call site which functions can mutate state.',
          ],
          [
            'Enter `main`.',
            'main',
            'entry point',
            'We will compare calling `previewNext(cups)` vs `addCup(&cups)`.',
            'Watch how `&cups` signals mutation right at the call site.',
          ],
          [
            'Declare mutable `cups` starting at `2`.',
            'cups',
            '2',
            '`var` is required so `&cups` produces a mutable `*u32` pointer.',
            'Change `2` to `10` to see `next=11` and `cups=11`.',
          ],
          [
            'Call `previewNext(cups)` by value and save the result `3` in `next`.',
            'next',
            '3',
            '`cups` is still `2` because `previewNext` only received its value.',
            'Passing by value keeps data flow easy to reason about.',
          ],
          [
            'Print `cups` and `next` to confirm `cups` is still `2`.',
            'Output',
            'after copy: cups=2 next=3',
            'Proves `previewNext` left `cups` unchanged.',
            'Notice both values are printed on the first line.',
          ],
          [
            'Pass the address `&cups` to `addCup` so it can increment `cups` in place.',
            '&cups',
            '*u32 -> 3',
            'Seeing `&cups` at the call site warns every reader that `addCup` may modify `cups`.',
            'Call `addCup(&cups);` a second time right below to reach `4`.',
          ],
          [
            'Print `cups` again to confirm the pointer mutated it to `3`.',
            'Output',
            'after ptr: cups=3',
            '`cups` now holds `3` directly in `main`.',
            'Compare the two output lines to see copy vs pointer side by side.',
          ],
          [
            'Close `main`.',
            'block',
            'end main',
            'You now have the core tools of Zig: types, control flow, functions, `defer`, and pointers.',
            'Next chapters build on these with slices, structs, and error unions.',
          ],
        ],
      },
    ],
  },
]
