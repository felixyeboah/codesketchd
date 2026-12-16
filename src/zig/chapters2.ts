import type {ExtraChapter} from '../more/types.ts'

export const zigChapters2: ExtraChapter[] = [
  {
    title: 'Arrays & Slices',
    description: 'Store café orders in fixed-size arrays, pass flexible slice views without copying, and compare UTF-8 byte strings with `std.mem.eql`.',
    lessons: [
      {
        title: 'Fixed-size arrays and inferred length',
        idea: 'A printed menu board has a fixed number of slots known before the café opens. Zig arrays bake that exact length right into the type, or let `[_]` count the items for you at compile time.',
        labels: ['Fixed [3]u32', 'Inferred [_]u32', 'Loop & sum'],
        board: ['array 1 2 3', 'array 250 350 400 300', 'screen total=1300c'],
        steps: [
          '`[3]u32{ 1, 2, 3 }` creates a fixed-size array of three unsigned 32-bit integers. Its length `3` is part of the type itself and cannot grow at runtime.',
          '`[_]u32{ 250, 350, 400, 300 }` asks the compiler to count the elements for you, producing `[4]u32` automatically so you never miscount when editing the list.',
          'A `for (prices) |p|` loop visits each element in order without indexing mistakes, and `.len` reports the compile-time length of any array.',
        ],
        code: `const std = @import("std");

pub fn main() void {
    const shots = [3]u32{ 1, 2, 3 };
    const prices = [_]u32{ 250, 350, 400, 300 };
    var total: u32 = 0;
    for (prices) |p| {
        total += p;
    }
    std.debug.print("Shots: {} slots, first={}\\n", .{ shots.len, shots[0] });
    std.debug.print("Menu: {} items, total={}c\\n", .{ prices.len, total });
}`,
        output: 'Shots: 3 slots, first=1\nMenu: 4 items, total=1300c',
        task: 'Add a fifth price `450` inside `prices` and run again—notice `prices.len` automatically updates from `4` to `5` because of `[_]u32`.',
        question: 'What does the underscore in `[_]u32{ 250, 350, 400 }` tell the Zig compiler?',
        choices: ['Create a growable heap list that resizes at runtime', 'Infer the fixed array length from the number of elements at compile time', 'Fill every slot with zero automatically'],
        answer: 1,
        why: '`[_]T` tells the compiler to count the elements in the literal and give the array that exact fixed length (`[3]u32` here). It is still a fixed-size array, not a growable list.',
        reading: [
          'Why is the length part of an array type in Zig?',
          'In Zig, `[3]u32` and `[4]u32` are distinct types because the compiler lays out those exact bytes inline on the stack with zero hidden heap allocation. Writing `[_]u32` gives you the convenience of not counting by hand while keeping the exact same fixed-size representation.',
          'Indexing past `.len - 1` (like `shots[3]`) is a compile-time error when the index is known, and a safety-checked panic at runtime in Debug and ReleaseSafe builds.',
          'If you copy `const copy = shots;`, does editing a mutable copy change `shots`?',
          'No. Zig arrays are values, so assigning one array to another copies all its elements independently.',
        ],
        experiment: [
          'const prices = [_]u32{ 250, 350, 400, 300 };',
          'const prices = [_]u32{ 250, 350, 400, 300, 200 };',
          'Because `prices` uses `[_]u32`, adding `200` automatically makes it a `[5]u32`, bumping `prices.len` to `5` and adding `200` to `total`.',
          'Shots: 3 slots, first=1\nMenu: 5 items, total=1500c',
        ],
        notes: [
          ['Import the standard library as `std`.', 'std', 'imported', 'Every Zig file explicitly imports `@import("std")` to access printing and utilities.', 'Remove this line and `std.debug.print` fails to resolve.'],
          ['Declare the program entry point `main`.', 'main', 'void', '`pub fn main() void` is the standard entry point when a program cannot return an error.', 'Change `void` to `!void` if you later use `try` inside `main`.'],
          ['Create a 3-slot array of shot counts.', 'shots', '[3]u32', 'Spelling `[3]u32` locks the array to exactly three elements; supplying two or four is a compile error.', 'Add a fourth number inside the braces to see the compiler reject the length mismatch.'],
          ['Create a price array with inferred length.', 'prices', '[4]u32', '`[_]u32` lets the compiler count the four literals so you never maintain the count manually.', 'Remove `300` from the braces and `prices.len` drops to `3` automatically.'],
          ['Initialize a mutable accumulator for the sum.', 'total', '0', '`var` makes `total` mutable, and `: u32` gives it an explicit unsigned 32-bit integer type.', 'Change `var` to `const` to see Zig block reassigning `total` inside the loop.'],
          ['Loop over every price in `prices`, capturing each as `p`.', 'for loop', '4 iterations', 'Zig `for` loops capture each element between pipes (`|p|`) without manual index math.', 'Add a second array or `0..` capture to track each item index alongside `p`.'],
          ['Add the current drink price into `total`.', 'total', '1300', 'Runs once per element: `250 + 350 + 400 + 300 = 1300`.', 'Use `total += p + 25;` to simulate adding a 25-cent cup fee to every drink.'],
          ['Close the `for` loop body.', 'loop end', 'done', 'After the fourth item, `total` holds the complete menu sum.', 'Move the `std.debug.print` line inside this brace to watch `total` grow on every step.'],
          ['Print the length and first element of `shots`.', 'Line 1', 'Shots: 3 slots, first=1', 'Arrays are zero-indexed, so `shots[0]` is `1` and `shots.len` is `3`.', 'Change `shots[0]` to `shots[2]` to print the last slot instead.'],
          ['Print the inferred length and total of `prices`.', 'Output', 'Shots: 3 slots, first=1\nMenu: 4 items, total=1300c', '`prices.len` reflects the four inferred items and `total` holds their sum in cents.', 'Print `prices[prices.len - 1]` to inspect the final price on the menu.'],
          ['Close `main`.', 'end', 'done', 'All stack arrays are reclaimed automatically when `main` returns.', 'No cleanup is needed because fixed arrays live directly on the stack.'],
        ],
      },
      {
        title: 'Slices and sub-slicing',
        idea: 'You do not photocopy the whole menu just to show someone the two daily specials—you point at rows 1 and 2. A Zig slice `[]const u32` is a pointer plus a `.len` viewing part or all of an array.',
        labels: ['Slice fn', 'Sub-slice 1..3', 'Sum both'],
        board: ['pointer []const u32', 'array 350 400', 'screen 750c / 1300c'],
        steps: [
          '`items: []const u32` accepts a read-only slice of any length. Unlike `[4]u32`, one function handles 2 specials or all 4 menu prices without duplicating code.',
          '`prices[1..3]` creates a sub-slice starting at index `1` and stopping before index `3` (half-open), so it views `350` and `400` without copying memory.',
          'Passing `&prices` coerces a pointer-to-array (`*const [4]u32`) straight into a `[]const u32` slice, so `sumSlice` works on the full array too.',
        ],
        code: `const std = @import("std");

fn sumSlice(items: []const u32) u32 {
    var total: u32 = 0;
    for (items) |price| {
        total += price;
    }
    return total;
}

pub fn main() void {
    const prices = [_]u32{ 250, 350, 400, 300 };
    const specials: []const u32 = prices[1..3];
    std.debug.print("Specials ({}): {}c\\n", .{ specials.len, sumSlice(specials) });
    std.debug.print("All ({}): {}c\\n", .{ prices.len, sumSlice(&prices) });
}`,
        output: 'Specials (2): 750c\nAll (4): 1300c',
        task: 'Change `prices[1..3]` to `prices[0..2]` to sum the first two drinks, then try `prices[2..]` to slice from index `2` all the way to the end.',
        question: 'Which elements of `prices = [_]u32{ 250, 350, 400, 300 }` are included in `prices[1..3]`?',
        choices: ['`250` and `350`', '`350` and `400`', '`350`, `400`, and `300`'],
        answer: 1,
        why: 'Zig slice ranges `start..end` include `start` and exclude `end`. Index `1` is `350` and index `2` is `400`, giving a slice of length `2`.',
        reading: [
          'What is inside a Zig slice at runtime?',
          'A slice `[]const T` is just two words: a pointer (`ptr`) to the first element and a runtime length (`len`). Because it borrows a window into existing storage, slicing an array is instantaneous and performs zero heap allocation.',
          'If you omit `const` (`[]u32`), you can only slice a mutable `var` array. Slicing a `const` array into a mutable `[]u32` is rejected at compile time.',
          'Why did we pass `&prices` instead of `prices` to `sumSlice`?',
          'A plain array `prices` is a value `[4]u32`, while `&prices` is a pointer `*const [4]u32` that Zig coerces into a `[]const u32` slice automatically without copying the elements.',
        ],
        experiment: [
          'const specials: []const u32 = prices[1..3];',
          'const specials: []const u32 = prices[1..4];',
          'Extending the end index from `3` to `4` includes `prices[3]` (`300`), growing `specials.len` to `3` and raising its sum from `750c` to `1050c`.',
          'Specials (3): 1050c\nAll (4): 1300c',
        ],
        notes: [
          ['Import the standard library.', 'std', 'imported', 'Gives access to `std.debug.print` for formatted output.', 'Removing this breaks `std.debug.print` in `main`.'],
          ['Define `sumSlice` accepting any read-only `u32` slice.', 'sumSlice', 'fn([]const u32) u32', 'Using `[]const u32` instead of `[4]u32` lets the same function sum slices of any length.', 'Change `[]const u32` to `[2]u32` and notice `sumSlice(&prices)` stops compiling.'],
          ['Start the running sum at `0`.', 'total', '0', 'Each call to `sumSlice` gets its own fresh stack variable `total`.', 'Initialize `total` to `100` to add a flat service fee to every summed slice.'],
          ['Iterate over every element in the slice.', 'for loop', 'items.len steps', 'Slices carry their own `.len`, so `for` knows exactly where to stop.', 'Use `for (items, 0..) |price, i|` if you also want each element index.'],
          ['Accumulate each price into `total`.', 'total', '750 or 1300', 'Works identically whether `items` has 2 elements or 4.', 'Multiply `price * 2` here to compute double-sized drink totals.'],
          ['Close the `for` loop.', 'loop end', 'done', 'All elements in the slice have been added.', 'No bounds bugs are possible because `for` stops at `items.len`.'],
          ['Return the computed sum to the caller.', 'return', 'u32', 'Sends `total` back to `main` for printing.', 'Return `0` temporarily to confirm both printed lines read this return value.'],
          ['Close `sumSlice`.', 'fn end', 'defined', 'Helper functions can appear above or below `main` in Zig.', 'Move `sumSlice` below `main`—Zig resolves top-level declarations in any order.'],
          ['Enter `main`.', 'main', 'void', 'Execution begins here.', 'Keep `main` short by delegating logic to slice-accepting helpers like `sumSlice`.'],
          ['Declare the full four-drink price array.', 'prices', '[4]u32', 'All four prices live contiguously on the stack.', 'Add another price to the end and `All` will automatically include it.'],
          ['Take a half-open slice of indices `1` and `2`.', 'specials', '[350, 400]', '`prices[1..3]` borrows `350` and `400` with zero copying and `.len == 2`.', 'Write `prices[2..]` to slice from index `2` through the end of the array.'],
          ['Print the specials count and their summed price.', 'Line 1', 'Specials (2): 750c', '`specials.len` is `2` and `sumSlice(specials)` returns `350 + 400 = 750`.', 'Print `specials[0]` to see that index `0` of the slice is `prices[1]` (`350`).'],
          ['Print the full menu count and sum by coercing `&prices`.', 'Output', 'Specials (2): 750c\nAll (4): 1300c', '`&prices` coerces from `*const [4]u32` to `[]const u32` cleanly.', 'Try passing `prices[0..prices.len]`—it produces the exact same slice as `&prices`.'],
          ['Close `main`.', 'end', 'done', 'Program exits cleanly with status 0.', 'Slices never outlive the array they borrow from.'],
        ],
      },
      {
        title: 'Strings as byte slices (`[]const u8`)',
        idea: 'Zig has no separate `String` class—a string is simply a read-only slice of UTF-8 bytes (`[]const u8`). Because slices do not compare contents with `==`, you compare drink names with `std.mem.eql`.',
        labels: ['Menu of slices', 'Compare bytes', 'Match found'],
        board: ['array Tea Latte Mocha', 'test mem.eql', 'screen On menu: true'],
        steps: [
          '`[_][]const u8{ "Tea", "Latte", "Mocha" }` builds an array of three string slices, where each literal is a `[]const u8` view of UTF-8 bytes.',
          '`order.len` gives the byte count (`5` for `"Latte"`), and `{s}` tells `std.debug.print` to format a byte slice as text instead of raw numbers.',
          '`std.mem.eql(u8, drink, order)` compares two byte slices element by element—unlike `==`, which Zig forbids on slices so you never accidentally compare pointer addresses.',
        ],
        code: `const std = @import("std");

pub fn main() void {
    const menu = [_][]const u8{ "Tea", "Latte", "Mocha" };
    const order: []const u8 = "Latte";
    var found = false;
    for (menu) |drink| {
        if (std.mem.eql(u8, drink, order)) {
            found = true;
        }
    }
    std.debug.print("Order: {s} ({} bytes)\\n", .{ order, order.len });
    std.debug.print("On menu: {}\\n", .{found});
}`,
        output: 'Order: Latte (5 bytes)\nOn menu: true',
        task: 'Change `order` to `"Mocha"` to match the third item, then try `"latte"` (lowercase) to see that `std.mem.eql` is case-sensitive.',
        question: 'Why does Zig use `std.mem.eql(u8, a, b)` instead of `a == b` to compare two strings?',
        choices: ['Strings are `[]const u8` slices, and Zig forbids `==` on slices so you explicitly compare their bytes', '`==` only works on `u32` integers in Zig', '`std.mem.eql` ignores uppercase and lowercase letters automatically'],
        answer: 0,
        why: 'In Zig, strings are byte slices (`[]const u8`). Disallowing `==` on slices prevents the classic bug of comparing memory addresses instead of characters; `std.mem.eql` makes the byte-by-byte comparison explicit.',
        reading: [
          'What type is a string literal like `"Latte"` in Zig?',
          'A string literal has type `*const [5:0]u8`—a pointer to a null-terminated array of 5 bytes—which coerces automatically to `[]const u8`. That means every slice tool you just learned (`.len`, sub-slicing `order[0..3]`, and `for` loops over bytes) works on strings with zero extra APIs.',
          'Printing a string with `{}` instead of `{s}` prints the raw numeric byte values (like `{ 76, 97, 116, 116, 101 }`) rather than readable text. Always use `{s}` for strings.',
          'What does `"Latte".len` return vs `"☕".len`?',
          '`.len` counts UTF-8 bytes, not visual characters: `"Latte".len` is `5`, while the 3-byte UTF-8 coffee emoji `"☕".len` is `3`.',
        ],
        experiment: [
          'const order: []const u8 = "Latte";',
          'const order: []const u8 = "Matcha";',
          '`"Matcha"` is 6 bytes long and matches none of the three menu slices, so `std.mem.eql` returns `false` on every iteration and `found` stays `false`.',
          'Order: Matcha (6 bytes)\nOn menu: false',
        ],
        notes: [
          ['Import `std` for `std.mem.eql` and `std.debug.print`.', 'std', 'imported', '`std.mem` holds byte-slice helpers like `eql`, `startsWith`, and `splitScalar`.', 'Without `std`, neither `std.mem.eql` nor printing is available.'],
          ['Start `main`.', 'main', 'void', 'No allocator is needed because string literals live in static read-only memory.', 'String slices borrow those static bytes safely for the entire program.'],
          ['Create a 3-item array of drink name slices.', 'menu', '[3][]const u8', 'Each element is a `[]const u8` slice, so drink names can have different lengths.', 'Add `"Chai"` to the list and `[_]` grows the array to 4 items automatically.'],
          ['Store the customer order as a `[]const u8` slice.', 'order', '"Latte"', 'The string literal `"Latte"` coerces cleanly into `[]const u8`.', 'Slice `order[0..3]` to inspect the first three bytes `"Lat"`.'],
          ['Track whether the ordered drink appears on the menu.', 'found', 'false', 'Starts `false` and flips to `true` only if a byte-for-byte match is found.', 'Use `break;` after setting `found = true` to stop scanning early on big menus.'],
          ['Loop through each drink name in `menu`.', 'for loop', '3 drinks', 'Each iteration binds `drink` to one `[]const u8` slice.', 'Print `drink` with `{s}` inside the loop to list every menu item.'],
          ['Compare the bytes of `drink` and `order`.', 'std.mem.eql', 'true on "Latte"', 'First checks `.len`, then compares every `u8` byte in order.', 'Try `drink == order` to see the compiler refuse `==` on slices.'],
          ['Mark `found` as `true` when the names match.', 'found', 'true', 'Runs only on the `"Latte"` iteration.', 'You can add `break;` right after this line once the match is confirmed.'],
          ['Close the `if` branch.', 'if end', 'checked', 'Non-matching drinks skip this block and leave `found` untouched.', 'Use `std.ascii.eqlIgnoreCase` if you ever want case-insensitive matching.'],
          ['Close the `for` loop.', 'loop end', 'done', 'After checking all three drinks, `found` holds the final answer.', 'If `menu` were empty, the loop runs zero times and `found` stays `false`.'],
          ['Print the order name and its byte length.', 'Line 1', 'Order: Latte (5 bytes)', '`{s}` formats `order` as UTF-8 text, while `{}` prints `order.len` (`5`).', 'Replace `{s}` with `{any}` to see the underlying ASCII byte numbers.'],
          ['Print whether the drink was found on the menu.', 'Output', 'Order: Latte (5 bytes)\nOn menu: true', 'Booleans format as `true` or `false` with `{}`.', 'Change `order` to `"Tea"` to verify the first menu slot matches too.'],
          ['Close `main`.', 'end', 'done', 'Program completes cleanly.', 'No memory was allocated or freed.'],
        ],
      },
    ],
  },
  {
    title: 'Structs & Unions',
    description: 'Group drink fields and methods into structs, supply clean defaults with `@This()`, and model multi-shape café data with tagged unions.',
    lessons: [
      {
        title: 'Structs and methods with `self`',
        idea: 'An order ticket keeps the drink name, espresso shots, and base price together on one card. A Zig `struct` bundles those fields and attaches methods right inside the type.',
        labels: ['Define Cup', 'Mutate *Cup', 'Compute total'],
        board: ['record Drink Shots', 'machine addShot', 'screen 450c'],
        steps: [
          '`const Cup = struct { ... };` declares a value type with named fields (`drink`, `shots`, `cents`). In Zig, types are regular `const` values.',
          'Functions declared inside a `struct` become methods when their first parameter is `self: Cup` (read-only copy) or `self: *Cup` (mutable pointer).',
          'Calling `cup.addShot()` automatically passes `&cup` to `self: *Cup`, mutating `cup.shots` from `1` to `2` before `cup.total()` computes `450c`.',
        ],
        code: `const std = @import("std");

const Cup = struct {
    drink: []const u8,
    shots: u8,
    cents: u32,

    fn total(self: Cup) u32 {
        return self.cents + @as(u32, self.shots) * 50;
    }

    fn addShot(self: *Cup) void {
        self.shots += 1;
    }
};

pub fn main() void {
    var cup = Cup{ .drink = "Latte", .shots = 1, .cents = 350 };
    cup.addShot();
    std.debug.print("{s} ({} shots): {}c\\n", .{ cup.drink, cup.shots, cup.total() });
}`,
        output: 'Latte (2 shots): 450c',
        task: 'Change `var cup` to `const cup` to see Zig reject `cup.addShot()` because a `const` struct cannot be passed to `self: *Cup`.',
        question: 'Why does `addShot` take `self: *Cup` while `total` takes `self: Cup`?',
        choices: ['`self: *Cup` lets `addShot` modify the caller’s `Cup` in place, while `self: Cup` only reads its fields', '`*Cup` is required whenever a method returns `void`', 'Zig structs cannot have more than one method taking `self: Cup`'],
        answer: 0,
        why: 'Function parameters in Zig are immutable by default. Taking a pointer `self: *Cup` allows `addShot` to mutate `self.shots` on the original `cup`, whereas `total` only reads fields.',
        reading: [
          'How do Zig struct methods work under the hood?',
          'A method in Zig is just a normal namespaced function inside the `struct` body whose first parameter is the struct (or a pointer to it). Writing `cup.total()` is pure shorthand for `Cup.total(cup)`, and `cup.addShot()` is shorthand for `Cup.addShot(&cup)`.',
          'Notice `@as(u32, self.shots)` inside `total`: Zig never silently widens a `u8` to `u32` inside arithmetic if the types could mismatch, so explicit casts keep integer math predictable.',
          'What happens if you forget a field when writing `Cup{ .drink = "Latte", .shots = 1 }`?',
          'It is a compile-time error! Unless a field has a default value, Zig requires every field to be explicitly initialized so no struct ever starts with garbage memory.',
        ],
        experiment: [
          'cup.addShot();',
          'cup.addShot();\n    cup.addShot();',
          'Calling `cup.addShot()` twice increments `cup.shots` from `1` to `3`, adding another `50c` so `cup.total()` returns `500c`.',
          'Latte (3 shots): 500c',
        ],
        notes: [
          ['Import the standard library.', 'std', 'imported', 'Needed for `std.debug.print`.', 'Keep imports at the top of the file by convention.'],
          ['Start defining the `Cup` struct type.', 'Cup', 'type', 'In Zig, structs are assigned to a `const` name and end with a semicolon.', 'Rename `Cup` to `Beverage` everywhere to see how types are ordinary identifiers.'],
          ['Store the drink name as a byte slice.', 'drink', '[]const u8', 'Holds a read-only view of the drink name.', 'Every field in a struct declaration ends with a comma.'],
          ['Store the number of espresso shots as an 8-bit unsigned integer.', 'shots', 'u8', '`u8` fits 0–255 shots cleanly in a single byte.', 'Change `u8` to `u32` if you want to skip the `@as(u32, ...)` cast below.'],
          ['Store the base drink price in cents.', 'cents', 'u32', 'Using integer cents avoids floating-point rounding drift.', 'Try changing the starting price to `400` in `main` to see `total` adjust.'],
          ['Define a read-only method `total` on `Cup`.', 'total', 'fn(Cup) u32', 'Takes `self: Cup` by value because it only reads fields.', 'You can also call this as `Cup.total(cup)`.'],
          ['Compute base price plus 50 cents per shot.', 'return', '450', '`@as(u32, self.shots)` explicitly widens `u8` to `u32` before multiplying.', 'Change `50` to `75` to charge 75 cents per espresso shot.'],
          ['Close `total`.', 'fn end', 'defined', 'Methods live directly inside the `struct` namespace.', 'No `impl` block or `class` keyword is needed.'],
          ['Define a mutating method `addShot` taking a pointer `self: *Cup`.', 'addShot', 'fn(*Cup) void', 'A mutable pointer is required to change `self.shots` on the caller’s struct.', 'Remove the `*` and the compiler will reject `self.shots += 1`.'],
          ['Increment the shot count on the pointed-to cup.', 'self.shots', '2', 'Zig auto-dereferences `self.shots` on struct pointers, so you never write `self->shots`.', 'Change `+= 1` to `+= 2` to make `addShot` add a double shot.'],
          ['Close `addShot`.', 'fn end', 'defined', 'Returns nothing (`void`) after mutating `cup`.', 'Add a `removeShot` method with an `if (self.shots > 0)` guard.'],
          ['Close the `Cup` struct definition.', '};', 'struct end', 'The trailing semicolon terminates the `const Cup = ...;` declaration.', 'Forgetting `;` after a struct definition causes a syntax error.'],
          ['Enter `main`.', 'main', 'void', 'Constructs a `Cup` and calls its methods.', 'Struct values live right on the stack here.'],
          ['Construct a mutable `Cup` with all three fields.', 'cup', 'Latte, 1, 350', 'Every field starts with `.name = value`, and `var` allows `addShot` to mutate it.', 'Set `.shots = 2` initially to start with a double latte.'],
          ['Call `addShot()` to bump `shots` from `1` to `2`.', 'cup.addShot()', 'shots = 2', 'Zig automatically takes `&cup` because `addShot` expects `*Cup`.', 'Call `cup.addShot()` a second time to reach 3 shots.'],
          ['Print the drink name, shot count, and computed total.', 'Output', 'Latte (2 shots): 450c', '`cup.total()` returns `350 + 2 * 50 = 450`.', 'Print `cup.cents` alongside `cup.total()` to compare base vs final price.'],
          ['Close `main`.', 'end', 'done', 'Program exits cleanly.', 'The `cup` struct is popped off the stack automatically.'],
        ],
      },
      {
        title: 'Default field values and `@This()`',
        idea: 'Most café drinks default to a hot 12oz cup unless the customer asks for iced or large. Zig structs let you attach default field values and alias the struct itself with `const Self = @This();`.',
        labels: ['const Self', 'Field defaults', 'Override iced'],
        board: ['record 12oz hot', 'swap 16oz iced', 'screen Hot / Iced'],
        steps: [
          '`const Self = @This();` captures the enclosing struct type (`Order`) inside its own body, so constructors like `init` and methods stay clean even if you rename `Order`.',
          'Giving `size_oz: u8 = 12` and `iced: bool = false` default values lets callers specify only `.drink = "Latte"` and inherit the standard cup automatically.',
          'When a customer wants a 16oz iced tea, you override `.size_oz = 16` and `.iced = true` right in the struct literal.',
        ],
        code: `const std = @import("std");

const Order = struct {
    const Self = @This();

    drink: []const u8,
    size_oz: u8 = 12,
    iced: bool = false,

    fn init(drink: []const u8) Self {
        return .{ .drink = drink };
    }

    fn label(self: Self) []const u8 {
        return if (self.iced) "Iced" else "Hot";
    }
};

pub fn main() void {
    const hot = Order.init("Latte");
    const cold = Order{ .drink = "Tea", .size_oz = 16, .iced = true };
    std.debug.print("{s} {s} ({}oz)\\n", .{ hot.label(), hot.drink, hot.size_oz });
    std.debug.print("{s} {s} ({}oz)\\n", .{ cold.label(), cold.drink, cold.size_oz });
}`,
        output: 'Hot Latte (12oz)\nIced Tea (16oz)',
        task: 'Change `cold` to `Order{ .drink = "Tea", .iced = true }` (omitting `.size_oz`) and verify it still inherits the `12oz` default.',
        question: 'What does `const Self = @This();` return inside `const Order = struct { ... };`?',
        choices: ['A runtime pointer to the current struct instance', 'The enclosing struct type (`Order`) at compile time', 'The string name `"Order"`'],
        answer: 1,
        why: '`@This()` is a compile-time builtin that returns the innermost enclosing struct, enum, or union type—here `Order`. It is a type, not a runtime instance.',
        reading: [
          'Why do Zig programmers write `const Self = @This();` and `fn init(...) Self`?',
          'Zig has no special `constructor` keyword—a plain `fn init(...) Self` function is the universal convention. Aliasing `const Self = @This();` lets you refer to the struct type consistently across `init` and methods, and makes generic structs work smoothly too.',
          'The anonymous struct literal `.{ .drink = drink }` works in `return` because Zig infers the target type `Self` from the function’s return type.',
          'Can a caller omit `.drink` when constructing `Order`?',
          'No. `drink` has no default value, so the compiler still forces every `Order` to specify `.drink` while allowing `.size_oz` and `.iced` to be omitted.',
        ],
        experiment: [
          'size_oz: u8 = 12,',
          'size_oz: u8 = 8,',
          'Lowering the default `size_oz` to `8` changes `hot` (which relies on the default) to `8oz`, while `cold` keeps its explicit `16oz`.',
          'Hot Latte (8oz)\nIced Tea (16oz)',
        ],
        notes: [
          ['Import the standard library.', 'std', 'imported', 'Used for printing both orders in `main`.', 'Required for `std.debug.print`.'],
          ['Begin the `Order` struct definition.', 'Order', 'type', 'Represents a café drink order with sensible defaults.', 'Rename `Order` to `Ticket` and `Self` inside keeps working unchanged.'],
          ['Alias the enclosing struct type as `Self`.', 'Self', 'Order', '`@This()` evaluates at compile time to the innermost struct type.', 'Use `Self` in method signatures so renaming the struct requires fewer edits.'],
          ['Require every `Order` to provide a drink name.', 'drink', '[]const u8', 'No `= ...` default means the compiler enforces setting `.drink`.', 'Add `= "House Drip"` if you want even `.drink` to be optional.'],
          ['Default cup size to `12` ounces.', 'size_oz', 'default 12', 'Callers can omit `.size_oz` to get `12` automatically.', 'Change `12` to `8` to make small cups the café default.'],
          ['Default `iced` to `false` (hot).', 'iced', 'default false', 'Most espresso drinks start hot unless `.iced = true` is passed.', 'Flip this default to `true` for a summer cold-brew menu.'],
          ['Provide an `init` constructor returning `Self`.', 'init', 'fn([]const u8) Order', 'Idiomatic Zig constructor that builds a default hot 12oz order.', 'Add a second parameter `iced: bool` if you want `init` to accept temperature too.'],
          ['Return an `Order` using result-location syntax `.{ ... }`.', 'return', 'Order{ Latte, 12, false }', 'Zig infers the type `Self` from the return type and fills in both default fields.', 'Try `.{ .drink = drink, .size_oz = 16 }` to make `init` default to large.'],
          ['Close `init`.', 'fn end', 'defined', 'Called as `Order.init("Latte")` on the type itself.', 'Notice `init` has no `self` parameter because it creates a new value.'],
          ['Define `label` to return `"Iced"` or `"Hot"`.', 'label', 'fn(Order) []const u8', 'Takes `self: Self` by value to read `self.iced`.', 'Returns a static string slice with zero allocation.'],
          ['Use an `if` expression to pick the temperature label.', 'return', '"Hot" or "Iced"', 'In Zig, `if (cond) a else b` is an expression—there is no `? :` ternary operator.', 'Change `"Hot"` to `"Warm"` to customize the printed prefix.'],
          ['Close `label`.', 'fn end', 'defined', 'Methods can return slices just like any other type.', 'Add a `price` method that adds 50c when `self.size_oz >= 16`.'],
          ['Close the `Order` struct.', '};', 'struct end', 'Ends the `const Order = struct { ... };` declaration.', 'All fields and methods are now ready to use in `main`.'],
          ['Start `main`.', 'main', 'void', 'Creates one default order and one customized order.', 'Both structs are `const` because neither is mutated after creation.'],
          ['Build a hot 12oz Latte using `Order.init`.', 'hot', 'Latte, 12oz, false', 'Inherits both `.size_oz = 12` and `.iced = false` automatically.', 'Pass `"Mocha"` to `Order.init` to test another default drink.'],
          ['Build a 16oz Iced Tea by overriding both defaults.', 'cold', 'Tea, 16oz, true', 'Explicitly sets `.size_oz` and `.iced` in the struct literal.', 'Remove `.size_oz = 16,` to watch `cold` fall back to `12oz`.'],
          ['Print the hot default order.', 'Line 1', 'Hot Latte (12oz)', '`hot.label()` returns `"Hot"` and `hot.size_oz` is `12`.', 'Verify `hot.iced` is `false` by printing it with `{}`.'],
          ['Print the iced customized order.', 'Output', 'Hot Latte (12oz)\nIced Tea (16oz)', '`cold.label()` returns `"Iced"` and `cold.size_oz` is `16`.', 'Compare both lines to see defaults vs overrides side by side.'],
          ['Close `main`.', 'end', 'done', 'Program completes cleanly.', 'Both `Order` structs are cleaned up automatically on return.'],
        ],
      },
      {
        title: 'Tagged unions (`union(enum)`) in `switch`',
        idea: 'A customer pays with cash (an amount in cents), a card (last four digits), or a house comp (no data at all). A `union(enum)` stores exactly one active variant plus its tag, and `switch` unpacks the payload safely.',
        labels: ['union(enum)', 'Capture |val|', 'Exhaustive switch'],
        board: ['box cash|card|comp', 'test switch tag', 'screen 3 receipts'],
        steps: [
          '`const Payment = union(enum) { cash: u32, card: []const u8, comp };` declares a tagged union whose variants can each carry a different payload type—or no payload (`comp`, which is implicitly `void`).',
          'In `switch (p)`, each prong matches one tag and captures its payload with `|cents|` or `|last4|`. You can never accidentally read `.cash` when the active tag is `.card`.',
          '`switch` on a tagged union is exhaustive: if you later add a `.gift_card` variant, the compiler flags every `switch` that forgot to handle it.',
        ],
        code: `const std = @import("std");

const Payment = union(enum) {
    cash: u32,
    card: []const u8,
    comp,
};

fn describe(p: Payment) void {
    switch (p) {
        .cash => |cents| std.debug.print("Cash: {}c\\n", .{cents}),
        .card => |last4| std.debug.print("Card ending {s}\\n", .{last4}),
        .comp => std.debug.print("House comp\\n", .{}),
    }
}

pub fn main() void {
    describe(.{ .cash = 450 });
    describe(.{ .card = "4242" });
    describe(.comp);
}`,
        output: 'Cash: 450c\nCard ending 4242\nHouse comp',
        task: 'Add a `voucher: u32,` variant to `Payment`, then run before updating `switch` to see Zig’s exhaustiveness check catch the missing prong.',
        question: 'What happens if you add a new variant to `Payment` (`union(enum)`) and forget to add a prong for it in `switch (p)`?',
        choices: ['The `switch` silently skips the new variant at runtime', 'The Zig compiler refuses to compile until every variant is handled', 'It automatically runs the `.comp` branch'],
        answer: 1,
        why: 'Zig `switch` statements on enums and `union(enum)` types are strictly exhaustive—every variant must be covered (explicitly or via `else`), preventing forgotten cases at compile time.',
        reading: [
          'How is `union(enum)` different from a plain `struct`?',
          'A `struct` holds all its fields at the same time, whereas a `union(enum)` holds only one active field at a time alongside a hidden enum tag telling Zig which field is live. That makes impossible states—like a payment that is both `.comp` and `.cash`—unrepresentable.',
          'Notice `.comp` has no payload type (`comp,` is shorthand for `comp: void,`), so you construct it as `.comp` and match it without a `|payload|` capture.',
          'Can you mutate a tagged union’s payload inside a `switch`?',
          'Yes! Switch on a pointer or capture by pointer with `|*cents|` on a mutable union to modify the payload in place.',
        ],
        experiment: [
          'describe(.comp);',
          'describe(.{ .cash = 250 });',
          'Replacing `.comp` with `.{ .cash = 250 }` sends the third call into the `.cash => |cents|` prong instead of `.comp`.',
          'Cash: 450c\nCard ending 4242\nCash: 250c',
        ],
        notes: [
          ['Import the standard library.', 'std', 'imported', 'Provides `std.debug.print` for receipt output.', 'Always imported at the top of the file.'],
          ['Declare `Payment` as a tagged union (`union(enum)`).', 'Payment', 'union(enum)', 'Automatically generates an enum tag so Zig always knows which variant is active.', 'A plain `union` without `(enum)` cannot be switched on safely.'],
          ['Variant for cash payments carrying cents as `u32`.', 'cash', 'u32', 'Active only when the customer pays with cash.', 'Construct with `.{ .cash = 450 }`.'],
          ['Variant for card payments carrying the last four digits.', 'card', '[]const u8', 'Stores a byte slice only when paying by card.', 'Construct with `.{ .card = "4242" }`.'],
          ['Variant for complimentary drinks with no extra data.', 'comp', 'void', 'Omitting a type means `void`, so no payload is needed.', 'Construct simply as `.comp`.'],
          ['Close the `Payment` tagged union.', '};', 'union end', 'Terminates the `const Payment = ...;` declaration.', 'The union takes only as much space as its largest payload plus its tag.'],
          ['Define `describe` to print any `Payment` variant.', 'describe', 'fn(Payment) void', 'Accepts all three payment shapes through one clean parameter.', 'Because `Payment` is known, callers can use `.{ ... }` shorthand.'],
          ['Dispatch on the active tag of `p`.', 'switch', 'exhaustive', 'Zig checks at compile time that `.cash`, `.card`, and `.comp` are all handled.', 'Delete one prong to see the compiler report the missing enum tag.'],
          ['Match `.cash` and capture its `u32` payload as `cents`.', '.cash', '450c', '`|cents|` is only in scope on this prong and is guaranteed to be valid.', 'Divide `cents / 100` to print whole dollars if you prefer.'],
          ['Match `.card` and capture its `[]const u8` payload as `last4`.', '.card', '4242', 'Formats the captured string slice with `{s}`.', 'Try passing `"9876"` in `main` to see this line update.'],
          ['Match `.comp` with no payload capture.', '.comp', 'House comp', 'Void variants need no `|...|` capture in `switch`.', 'Change the message to `"On the house"` to customize comps.'],
          ['Close the `switch` expression.', 'switch end', 'done', 'Every possible `Payment` value has been handled.', 'No `break` statements are needed—Zig `switch` prongs never fall through.'],
          ['Close `describe`.', 'fn end', 'defined', 'Ready to be called from `main`.', 'Tagged unions pair naturally with helper functions like `describe`.'],
          ['Start `main`.', 'main', 'void', 'Tests all three variants of `Payment`.', 'Notice how concise each call is thanks to Zig’s inferred `.{ ... }` syntax.'],
          ['Pass a `.cash` payment of `450` cents.', 'Line 1', 'Cash: 450c', 'Zig infers `Payment` from `describe`’s parameter type.', 'You can also write `Payment{ .cash = 450 }` explicitly.'],
          ['Pass a `.card` payment ending in `"4242"`.', 'Line 2', 'Card ending 4242', 'Activates the `.card` tag with a `[]const u8` payload.', 'Swap `"4242"` for `"1111"` to print a different card.'],
          ['Pass a `.comp` payment.', 'Output', 'Cash: 450c\nCard ending 4242\nHouse comp', 'Void variants use bare `.comp` without braces.', 'Replace `.comp` with `.{ .cash = 250 }` to test another cash receipt.'],
          ['Close `main`.', 'end', 'done', 'All three receipts have been printed.', 'Program exits cleanly.'],
        ],
      },
    ],
  },
  {
    title: 'Optionals & Null Safety',
    description: 'Represent missing café items explicitly with `?T`, unwrap them safely with `orelse` and `if`, and drain streams with `while (next()) |item|`.',
    lessons: [
      {
        title: 'Optional types (`?T`) and `null`',
        idea: 'If a customer asks for Matcha and it is not on the menu, returning `0` would make it look free. Zig uses `?u32` so a price is either a real `u32` or explicitly `null`—and ordinary types can never be `null`.',
        labels: ['Return ?u32', 'Value or null', 'Print with {?}'],
        board: ['test lookup?', 'box 350 | null', 'screen 350 / null'],
        steps: [
          'Prefixing any type with `?` (like `?u32`) creates an optional type that can hold either a `u32` value or `null`. A plain `u32` can never be `null`.',
          '`lookupPrice` returns `250` for `"Tea"`, `350` for `"Latte"`, and `null` for anything missing—making "not on menu" impossible to confuse with a `0`-cent freebie.',
          'Printing an optional uses `{?}` in `std.debug.print`, which prints the inner value (`350`) when present or `null` when absent.',
        ],
        code: `const std = @import("std");

fn lookupPrice(drink: []const u8) ?u32 {
    if (std.mem.eql(u8, drink, "Tea")) return 250;
    if (std.mem.eql(u8, drink, "Latte")) return 350;
    return null;
}

pub fn main() void {
    const latte = lookupPrice("Latte");
    const matcha = lookupPrice("Matcha");
    std.debug.print("Latte: {?}\\n", .{latte});
    std.debug.print("Matcha: {?}\\n", .{matcha});
}`,
        output: 'Latte: 350\nMatcha: null',
        task: 'Add a third `if` inside `lookupPrice` for `"Mocha"` returning `400`, then look up `"Mocha"` in `main`.',
        question: 'Can a variable of type `u32` (without `?`) hold `null` in Zig?',
        choices: ['Yes, any integer defaults to `null` until assigned', 'No—only optional types written `?T` can hold `null`', 'Only if the variable is declared with `var`'],
        answer: 1,
        why: 'Zig eliminates null-pointer surprises by making non-optional types (`u32`, `*Cup`, `[]const u8`) strictly non-null. Only `?T` can hold `null`, and the compiler forces you to unwrap it before using the `T`.',
        reading: [
          'Why does Zig ban `null` on ordinary types and pointers?',
          'In C or Java, any pointer or object reference might secretly be `null`, causing crashes far from the bug. Zig flips the default: `*Cup` is guaranteed non-null, and you write `?*Cup` only when absence is genuinely possible—and even then, `?*Cup` has zero memory overhead because Zig uses address `0` as the `null` tag.',
          'You cannot do math directly on `?u32` (like `latte + 50`): the compiler requires you to unwrap it first with `orelse`, `if`, or `.?`.',
          'What happens if you force-unwrap a `null` optional with `matcha.?`?',
          '`.?` is shorthand for `orelse unreachable`—it crashes with a panic in Debug/ReleaseSafe builds if the value is `null`, so prefer safe unwrapping in the next lesson.',
        ],
        experiment: [
          'const matcha = lookupPrice("Matcha");',
          'const matcha = lookupPrice("Tea");',
          'Looking up `"Tea"` matches the first `if` branch and returns `250` instead of `null`, so `{?}` prints `250`.',
          'Latte: 350\nMatcha: 250',
        ],
        notes: [
          ['Import the standard library.', 'std', 'imported', 'Gives access to `std.mem.eql` and `std.debug.print`.', 'Used for string comparison and printing.'],
          ['Declare `lookupPrice` returning an optional `?u32`.', 'lookupPrice', 'fn([]const u8) ?u32', 'The `?` tells callers a drink might not exist on the menu.', 'Remove `?` and `return null;` immediately becomes a compile error.'],
          ['Return `250` when the drink is `"Tea"`.', '"Tea"', '250', 'A plain `u32` coerces automatically into `?u32`.', 'Change `250` to `275` to raise tea prices.'],
          ['Return `350` when the drink is `"Latte"`.', '"Latte"', '350', 'Matches our first lookup in `main`.', 'Add another `if` right below for `"Mocha"` returning `400`.'],
          ['Return `null` when no menu item matched.', 'fallback', 'null', 'Explicitly signals absence without inventing magic numbers like `-1` or `0`.', 'Because the return type is `?u32`, `null` is a valid return value here.'],
          ['Close `lookupPrice`.', 'fn end', 'defined', 'Every path returns either a `u32` or `null`.', 'Callers must handle the `?` before doing arithmetic on the result.'],
          ['Start `main`.', 'main', 'void', 'Tests both a present drink and a missing drink.', 'Both results have type `?u32`.'],
          ['Look up `"Latte"`, getting an optional holding `350`.', 'latte', '?u32 (350)', 'The type is still `?u32`, not plain `u32`.', 'Try `latte + 50` to see the compiler demand unwrapping first.'],
          ['Look up `"Matcha"`, getting `null`.', 'matcha', '?u32 (null)', 'Absent drinks cleanly produce `null` instead of crashing.', 'Change `"Matcha"` to `"Tea"` to receive `250`.'],
          ['Print `latte` using the optional format specifier `{?}`.', 'Line 1', 'Latte: 350', '`{?}` prints the inner value when non-null.', 'Using `{}` instead of `{?}` on an optional is a compile error in Zig 0.14.'],
          ['Print `matcha` using `{?}`.', 'Output', 'Latte: 350\nMatcha: null', 'When the optional is empty, `{?}` prints `null`.', 'Next lesson shows how to unwrap `?u32` into a real `u32` safely.'],
          ['Close `main`.', 'end', 'done', 'Program exits cleanly.', 'No null-pointer crashes are possible here.'],
        ],
      },
      {
        title: 'Safe unwrapping with `orelse` and `if`',
        idea: 'An optional `?u32` is a sealed envelope that might be empty. Zig gives you two clean ways to open it: `orelse` supplies a fallback value in one expression, and `if (opt) |val|` unwraps it into a guaranteed non-null variable.',
        labels: ['orelse fallback', 'if (opt) |val|', 'Safe unwrap'],
        board: ['box ?u32', 'test orelse / if', 'screen -50c'],
        steps: [
          '`findDiscount("NONE") orelse 0` unwraps the optional into a plain `u32`: if a discount exists you get it, and if it is `null` you get `0` instead.',
          '`if (findDiscount("MORNING")) |cents|` checks for non-null and binds the unwrapped `u32` to `cents` inside the `if` body—no separate null check needed.',
          'If the optional is `null`, execution jumps straight to the `else` branch where `cents` does not even exist in scope.',
        ],
        code: `const std = @import("std");

fn findDiscount(code: []const u8) ?u32 {
    if (std.mem.eql(u8, code, "MORNING")) return 50;
    return null;
}

pub fn main() void {
    const off = findDiscount("NONE") orelse 0;
    std.debug.print("Fallback off: {}c\\n", .{off});
    if (findDiscount("MORNING")) |cents| {
        std.debug.print("Promo applied: -{}c\\n", .{cents});
    } else {
        std.debug.print("No promo\\n", .{});
    }
}`,
        output: 'Fallback off: 0c\nPromo applied: -50c',
        task: 'Change `findDiscount("NONE") orelse 0` to `findDiscount("MORNING") orelse 0` to see `orelse` pass through `50` when the optional is present.',
        question: 'What is the type of `cents` inside `if (findDiscount("MORNING")) |cents|`?',
        choices: ['`?u32` (still optional)', '`u32` (unwrapped and guaranteed non-null)', '`bool`'],
        answer: 1,
        why: 'The payload capture `|cents|` strips the `?` wrapper, giving you a plain `u32` inside the `if` block that can be used directly in math or printing with `{}`.',
        reading: [
          'When should you use `orelse` vs `if (opt) |val|`?',
          'Use `orelse` when you have a simple fallback value (like `0` cents) or want to exit early (`orelse return`). Use `if (opt) |val|` when presence and absence need different behavior or messages, like applying a promo vs printing `"No promo"`.',
          'Because `orelse` can take a control-flow statement (`const d = findDiscount(code) orelse return;`), you can unwrap optionals with flat early returns instead of nested `if` blocks.',
          'What happens if you try to read `cents` inside the `else` branch?',
          'It is a compile-time error: `cents` is only in scope inside the non-null `if` branch, so you can never touch an uninitialized value.',
        ],
        experiment: [
          'if (findDiscount("MORNING")) |cents|',
          'if (findDiscount("EXPIRED")) |cents|',
          '`"EXPIRED"` returns `null`, so the `if` capture is skipped and control enters the `else` branch, printing `No promo`.',
          'Fallback off: 0c\nNo promo',
        ],
        notes: [
          ['Import the standard library.', 'std', 'imported', 'Needed for `std.mem.eql` and `std.debug.print`.', 'Standard top-of-file import.'],
          ['Declare `findDiscount` returning an optional `?u32`.', 'findDiscount', 'fn([]const u8) ?u32', 'Returns discount cents for valid promo codes, or `null` otherwise.', 'Try adding a second code like `"STUDENT"` returning `75`.'],
          ['Return `50` cents for the `"MORNING"` code.', '"MORNING"', '50', 'Valid code produces a non-null `?u32`.', 'Change `50` to `100` for a one-dollar morning special.'],
          ['Return `null` for any unrecognized code.', 'fallback', 'null', 'Signals no discount was found.', 'Never return `0` when you want callers to distinguish "no promo" from "$0 promo".'],
          ['Close `findDiscount`.', 'fn end', 'defined', 'Ready to be unwrapped in `main`.', 'Callers choose between `orelse` and `if (...) |...|`.'],
          ['Start `main`.', 'main', 'void', 'Demonstrates both `orelse` and `if` payload capture.', 'Notice both lines print plain `u32` values with `{}` instead of `{?}`.'],
          ['Unwrap `"NONE"` with `orelse 0` fallback.', 'off', '0 (u32)', 'Because `"NONE"` returns `null`, `orelse` evaluates to `0`, making `off` a plain `u32`.', 'Swap `"NONE"` for `"MORNING"` and `off` becomes `50`.'],
          ['Print the unwrapped fallback discount.', 'Line 1', 'Fallback off: 0c', '`off` is a plain `u32`, so `{}` formats it directly.', 'Use `350 - off` to compute the final latte price.'],
          ['Unwrap `"MORNING"` into `cents` if non-null.', 'if capture', 'cents = 50', 'Checks for non-null and binds the inner `u32` in one step.', 'Change `"MORNING"` to `"EXPIRED"` to enter the `else` branch.'],
          ['Print the applied promo discount.', 'Line 2', 'Promo applied: -50c', 'Runs only when `findDiscount` returned a non-null `u32`.', 'Inside this block, `cents` is guaranteed non-null.'],
          ['Start the `else` branch for `null` results.', 'else', 'skipped', 'Handles missing or invalid promo codes cleanly.', 'Omit `else` if you simply want to do nothing on `null`.'],
          ['Print a fallback message when no promo applies.', 'null branch', 'No promo', 'Skipped here because `"MORNING"` matched.', 'Change the promo code above to trigger this line.'],
          ['Close the `if`/`else` block.', 'if end', 'done', '`cents` goes out of scope here.', 'Trying to print `cents` below this brace is a compile error.'],
          ['Close `main`.', 'end', 'done', 'Output is `Fallback off: 0c` followed by `Promo applied: -50c`.', 'Both optionals were unwrapped with zero chance of a null crash.'],
        ],
      },
      {
        title: 'Draining optionals with `while (next()) |item|`',
        idea: 'A barista pulls orders off the ticket rail one by one until the rail is empty. Zig’s `while (queue.next()) |item|` loop keeps pulling values while `next()` returns non-null and stops the instant it returns `null`.',
        labels: ['Iterator struct', 'next() ?T', 'while |item|'],
        board: ['array Tea Latte Scone', 'machine next()', 'screen Serving: x3'],
        steps: [
          '`OrderQueue` holds a slice of drink names plus a mutable `index` starting at `0`.',
          '`next(self: *OrderQueue) ?[]const u8` returns the next drink slice and advances `index`, or returns `null` once `index` reaches `items.len`.',
          '`while (queue.next()) |item|` is Zig’s idiomatic iterator loop: each non-null return is unwrapped into `item`, and `null` terminates the loop cleanly.',
        ],
        code: `const std = @import("std");

const OrderQueue = struct {
    items: []const []const u8,
    index: usize = 0,

    fn next(self: *OrderQueue) ?[]const u8 {
        if (self.index >= self.items.len) return null;
        const item = self.items[self.index];
        self.index += 1;
        return item;
    }
};

pub fn main() void {
    const list = [_][]const u8{ "Tea", "Latte", "Scone" };
    var queue = OrderQueue{ .items = &list };
    while (queue.next()) |item| {
        std.debug.print("Serving: {s}\\n", .{item});
    }
}`,
        output: 'Serving: Tea\nServing: Latte\nServing: Scone',
        task: 'Add `"Mocha"` to `list` and run again—`while (queue.next()) |item|` automatically serves the fourth order without changing any loop bounds.',
        question: 'When does `while (queue.next()) |item|` stop looping?',
        choices: ['When `queue.next()` returns an empty string `""`', 'When `queue.next()` returns `null`', 'After exactly 3 iterations'],
        answer: 1,
        why: 'A `while (opt) |val|` loop unwraps an optional on every iteration and exits cleanly the first time the expression evaluates to `null`.',
        reading: [
          'Why is `while (iter.next()) |item|` everywhere in Zig’s standard library?',
          'Because Zig has no special iterator interface or `yield` keyword, any struct with a `fn next(self: *Self) ?T` method works directly with `while (iter.next()) |item|`. Standard library helpers like `std.mem.splitScalar` and directory walkers all follow this exact pattern.',
          'Notice `index` has type `usize`—Zig’s pointer-sized unsigned integer used for all slice lengths and array indices. Mixing `u32` and `usize` for indexing requires an explicit cast.',
          'What happens if you run a second `while (queue.next()) |item|` right after the first one?',
          'Nothing prints, because `queue.index` is already `3` (`items.len`), so `next()` returns `null` immediately unless you reset `queue.index = 0`.',
        ],
        experiment: [
          'var queue = OrderQueue{ .items = &list };',
          'var queue = OrderQueue{ .items = &list, .index = 1 };',
          'Starting `index` at `1` skips `"Tea"` (index `0`), so `while (queue.next()) |item|` drains only `"Latte"` and `"Scone"`.',
          'Serving: Latte\nServing: Scone',
        ],
        notes: [
          ['Import the standard library.', 'std', 'imported', 'Used for `std.debug.print`.', 'Standard top-of-file import.'],
          ['Define the `OrderQueue` iterator struct.', 'OrderQueue', 'type', 'Tracks a slice of orders and the current read cursor.', 'Follows Zig’s standard `next() ?T` iterator convention.'],
          ['Store a slice of order name slices.', 'items', '[]const []const u8', 'Borrows the caller’s array of drink strings without copying.', 'Can iterate over any slice length.'],
          ['Track the current position, defaulting to `0`.', 'index', 'usize = 0', '`usize` is Zig’s native type for array/slice lengths and indices.', 'Override `.index = 1` in `main` to skip the first order.'],
          ['Declare `next` returning an optional string slice.', 'next', 'fn(*OrderQueue) ?[]const u8', 'Takes `*OrderQueue` so it can advance `self.index` on each call.', 'Returns `null` to signal the queue is empty.'],
          ['Return `null` once all items have been served.', 'bounds check', 'null at end', 'Prevents ever indexing past `self.items.len`.', 'This `null` is what terminates the `while` loop in `main`.'],
          ['Grab the current drink at `self.index`.', 'item', 'Tea / Latte / Scone', 'Saved before incrementing `self.index` so we return the current slot.', 'Indexing a slice with `usize` is bounds-checked in Debug builds.'],
          ['Advance the cursor to the next slot.', 'self.index', '+1', 'Moves from `0 -> 1 -> 2 -> 3` across the three calls.', 'Forgetting this line would cause an infinite loop on `"Tea"`.'],
          ['Return the drink wrapped as `?[]const u8`.', 'return', '?[]const u8', 'Non-null slice coerces automatically into `?[]const u8`.', 'The caller’s `while` loop unwraps this into `item`.'],
          ['Close `next`.', 'fn end', 'defined', 'Every iterator in Zig’s stdlib uses this exact shape.', 'Add a `fn reset(self: *OrderQueue) void` method to rewind `index` to `0`.'],
          ['Close `OrderQueue`.', '};', 'struct end', 'Ends the struct definition.', 'Now ready to construct in `main`.'],
          ['Start `main`.', 'main', 'void', 'Creates a 3-item order list and drains it with `OrderQueue`.', 'Notice `queue` must be `var` because `next` mutates `index`.'],
          ['Create the fixed array of three orders.', 'list', '[3][]const u8', 'Lives on the stack with zero heap allocation.', 'Add `"Espresso"` here to see four lines printed.'],
          ['Initialize `queue` borrowing `&list` with default `index = 0`.', 'queue', 'OrderQueue', '`&list` coerces from `*const [3][]const u8` to `[]const []const u8`.', 'Set `.index = 1` to start from `"Latte"`.'],
          ['Pull and unwrap each order until `next()` returns `null`.', 'while loop', '3 iterations', 'Each iteration binds the non-null `[]const u8` to `item`.', 'Stops automatically on the fourth call when `index == 3`.'],
          ['Print the currently served item.', 'Output', 'Serving: Tea\nServing: Latte\nServing: Scone', '`item` is an unwrapped `[]const u8`, formatted with `{s}`.', 'Print `queue.index` alongside `item` to watch the cursor advance.'],
          ['Close the `while` loop.', 'loop end', 'queue empty', 'After `"Scone"`, `next()` returns `null` and exits the loop.', 'All three orders have now been drained cleanly.'],
          ['Close `main`.', 'end', 'done', 'Program finishes cleanly.', 'No manual index math was needed in `main`.'],
        ],
      },
    ],
  },
  {
    title: 'Error Unions',
    description: 'Model café failures explicitly with error sets and `!T`, propagate cleanly with `try`, recover with `catch`, and roll back partial work with `errdefer`.',
    lessons: [
      {
        title: 'Error sets and `!T` error unions',
        idea: 'When a customer tries to buy a drink, either they get their change back or something specific went wrong—sold out, or not enough cash. Zig combines those two outcomes into an error union `CafeError!u32`.',
        labels: ['error{ ... }', 'Return !u32', 'Print with {!}'],
        board: ['warn CafeError', 'box 150 | err', 'screen 150 / err'],
        steps: [
          '`const CafeError = error{ SoldOut, NotEnoughCash };` defines a named set of possible failure tags—lightweight, explicit, and checked at compile time.',
          '`fn buyDrink(...) CafeError!u32` returns an error union: either one of the errors in `CafeError` or a `u32` change amount.',
          'Printing an error union with `{!}` displays the success value (`150`) when it succeeded, or `error.NotEnoughCash` when it failed.',
        ],
        code: `const std = @import("std");

const CafeError = error{
    SoldOut,
    NotEnoughCash,
};

fn buyDrink(in_stock: bool, cash: u32) CafeError!u32 {
    if (!in_stock) return error.SoldOut;
    if (cash < 350) return error.NotEnoughCash;
    return cash - 350;
}

pub fn main() void {
    const ok = buyDrink(true, 500);
    const bad = buyDrink(true, 200);
    std.debug.print("Ok: {!}\\n", .{ok});
    std.debug.print("Bad: {!}\\n", .{bad});
}`,
        output: 'Ok: 150\nBad: error.NotEnoughCash',
        task: 'Change `buyDrink(true, 500)` to `buyDrink(true, 350)` to verify exact change returns `0` (not an error), then try `buyDrink(false, 200)` to see which check runs first.',
        question: 'What can a function with return type `CafeError!u32` return?',
        choices: ['Only a `u32`—errors throw an exception that skips return', 'Either an error from `CafeError` or a `u32` value', 'Both an error and a `u32` at the same time'],
        answer: 1,
        why: 'Zig has no exceptions. An error union `E!T` is a regular return value holding either one error from `E` or one payload value of type `T`.',
        reading: [
          'How do Zig error unions differ from exceptions?',
          'Exceptions unwind the stack invisibly and make it hard to see which calls can fail. Zig error unions `E!T` are ordinary return values—just like a tagged union of an error set and a success type—so every fallible call is visible in the type signature and cannot be silently ignored.',
          'If you write `!u32` without naming an error set, Zig infers the exact error set from all `return error.X` and `try` statements inside the function.',
          'What happens if you call `buyDrink(true, 500);` without assigning or handling its return value?',
          'The Zig compiler refuses to compile! Ignoring an error union is a compile error, forcing you to handle or propagate every possible failure.',
        ],
        experiment: [
          'const bad = buyDrink(true, 200);',
          'const bad = buyDrink(false, 500);',
          'Passing `in_stock = false` triggers the first guard before checking `cash`, returning `error.SoldOut` instead of `error.NotEnoughCash`.',
          'Ok: 150\nBad: error.SoldOut',
        ],
        notes: [
          ['Import the standard library.', 'std', 'imported', 'Used for `std.debug.print`.', 'Standard top-of-file import.'],
          ['Start defining the `CafeError` error set.', 'CafeError', 'error set', 'Error sets list every failure mode a function can return.', 'Error names use PascalCase by Zig convention.'],
          ['Add the `SoldOut` error tag.', 'SoldOut', 'error tag', 'Returned when the requested drink is out of stock.', 'Referenced as `error.SoldOut` inside functions.'],
          ['Add the `NotEnoughCash` error tag.', 'NotEnoughCash', 'error tag', 'Returned when the customer provides fewer than 350 cents.', 'Add `RegisterClosed,` to expand the error set.'],
          ['Close the `CafeError` error set.', '};', 'error set end', 'Terminates the `const CafeError = ...;` declaration.', 'Error tags are lightweight integers under the hood.'],
          ['Declare `buyDrink` returning `CafeError!u32`.', 'buyDrink', 'fn(bool, u32) CafeError!u32', 'The `!` joins the error set on the left with the success type `u32` on the right.', 'Replace `CafeError!u32` with `!u32` to let Zig infer the error set automatically.'],
          ['Fail early with `error.SoldOut` if out of stock.', 'stock check', 'error.SoldOut', 'Checked first so sold-out drinks fail even if the customer has plenty of cash.', 'Swap this line with the cash check to prioritize payment validation instead.'],
          ['Fail with `error.NotEnoughCash` if under 350 cents.', 'cash check', 'error.NotEnoughCash', 'Guards `cash - 350` from underflowing an unsigned `u32`.', 'Without this guard, `200 - 350` would panic on unsigned underflow.'],
          ['Return the customer’s change in cents.', 'return', '150', 'A plain `u32` coerces automatically into `CafeError!u32`.', 'Exact payment (`350`) returns `0` cleanly.'],
          ['Close `buyDrink`.', 'fn end', 'defined', 'Every path returns either a `CafeError` or a `u32`.', 'Callers must unwrap or print the error union explicitly.'],
          ['Start `main`.', 'main', 'void', 'Calls `buyDrink` twice—once succeeding, once failing.', 'Because `main` prints the error unions directly, `main` can stay `void`.'],
          ['Buy an in-stock drink with 500 cents.', 'ok', 'CafeError!u32 (150)', 'Succeeds and holds `150` cents of change.', 'Try `ok + 10` to see Zig require unwrapping with `try` or `catch` first.'],
          ['Try buying with only 200 cents.', 'bad', 'error.NotEnoughCash', 'Returns the error value without crashing the program.', 'Change `true, 200` to `false, 500` to receive `error.SoldOut`.'],
          ['Print `ok` using the error-union specifier `{!}`.', 'Line 1', 'Ok: 150', '`{!}` prints the inner `u32` when there is no error.', 'Plain `{}` fails to compile on error unions—always use `{!}` or unwrap first.'],
          ['Print `bad` using `{!}`.', 'Output', 'Ok: 150\nBad: error.NotEnoughCash', 'When an error union holds an error, `{!}` prints `error.<Name>`.', 'Next lesson shows how to unwrap error unions with `try` and `catch`.'],
          ['Close `main`.', 'end', 'done', 'Program exits cleanly.', 'Errors are values, not crashes.'],
        ],
      },
      {
        title: 'Propagate with `try` and recover with `catch`',
        idea: 'When billing two drinks, if either drink is unknown you want to hand the error straight back to the cashier (`try`). At the register, you decide on a safe fallback total (`catch`) so the line keeps moving.',
        labels: ['try propagates', 'catch recovers', 'Clean totals'],
        board: ['pipe try -> err', 'machine catch 350', 'screen 700c / 350c'],
        steps: [
          '`const a = try priceOf(first);` unwraps a successful `u32` or immediately returns the error from `billTwo`—exact shorthand for `catch |err| return err`.',
          'Because `billTwo` returns `OrderError!u32`, `try` works cleanly inside it without repetitive `if` boilerplate.',
          'In `main`, `billTwo(...) catch 350` unwraps the result into a plain `u32` by substituting `350` whenever an error comes back.',
        ],
        code: `const std = @import("std");

const OrderError = error{ UnknownDrink, TooCold };

fn priceOf(drink: []const u8) OrderError!u32 {
    if (std.mem.eql(u8, drink, "Latte")) return 350;
    return error.UnknownDrink;
}

fn billTwo(first: []const u8, second: []const u8) OrderError!u32 {
    const a = try priceOf(first);
    const b = try priceOf(second);
    return a + b;
}

pub fn main() void {
    const total = billTwo("Latte", "Latte") catch 0;
    const fallback = billTwo("Latte", "Matcha") catch 350;
    std.debug.print("Total: {}c\\n", .{total});
    std.debug.print("Fallback: {}c\\n", .{fallback});
}`,
        output: 'Total: 700c\nFallback: 350c',
        task: 'Add an `if` in `priceOf` for `"Tea"` returning `250`, then call `billTwo("Latte", "Tea") catch 0` to see `600c`.',
        question: 'What is `const a = try priceOf(first);` shorthand for in Zig?',
        choices: ['`const a = priceOf(first) catch 0;`', '`const a = priceOf(first) catch |err| return err;`', '`const a = priceOf(first) orelse 0;`'],
        answer: 1,
        why: '`try expr` unwraps the success value if `expr` succeeded, or immediately returns the error to the caller (`catch |err| return err`) if it failed.',
        reading: [
          'How do `try` and `catch` work together across a program?',
          'Helper functions like `billTwo` use `try` to propagate errors upward without burying the happy path in error-checking branches. At the boundary—like `main` or a request handler—you use `catch` to recover with a default value, log a message, or inspect the error.',
          'You can only use `try` inside a function whose return type is an error union (`!T` or `pub fn main() !void`). Using `try` inside `pub fn main() void` is a compile error.',
          'How are `orelse` (optionals) and `catch` (error unions) related?',
          'They are exact twins: `orelse` unwraps `?T` by handling `null`, while `catch` unwraps `E!T` by handling an error.',
        ],
        experiment: [
          'const fallback = billTwo("Latte", "Matcha") catch 350;',
          'const fallback = billTwo("Latte", "Latte") catch 350;',
          'When both drinks are `"Latte"`, `billTwo` succeeds with `700`, so `catch 350` is never triggered and `fallback` becomes `700c`.',
          'Total: 700c\nFallback: 700c',
        ],
        notes: [
          ['Import the standard library.', 'std', 'imported', 'Provides `std.mem.eql` and `std.debug.print`.', 'Top-level import.'],
          ['Define `OrderError` with two possible error tags.', 'OrderError', 'error set', 'Lists the failures `priceOf` and `billTwo` can return.', 'Both functions share this error set cleanly.'],
          ['Declare `priceOf` returning `OrderError!u32`.', 'priceOf', 'fn([]const u8) OrderError!u32', 'Looks up one drink price or fails with `error.UnknownDrink`.', 'Add `"Tea"` returning `250` to expand the menu.'],
          ['Return `350` when the drink is `"Latte"`.', '"Latte"', '350', 'Success path returns a `u32`.', 'Matches the first three calls in `main`.'],
          ['Return `error.UnknownDrink` for anything else.', 'error', 'UnknownDrink', 'Triggers when `"Matcha"` is passed.', 'Propagates up through `try` in `billTwo`.'],
          ['Close `priceOf`.', 'fn end', 'defined', 'Called twice inside `billTwo`.', 'Clean single-responsibility helper.'],
          ['Declare `billTwo` combining two fallible price lookups.', 'billTwo', 'fn -> OrderError!u32', 'Returns an error union so it can use `try` inside.', 'Change the return type to plain `u32` to see `try` become a compile error.'],
          ['Look up `first`, propagating any error immediately.', 'a', '350', '`try` unwraps `OrderError!u32` into a plain `u32` on success.', 'If `first` is unknown, `second` is never even checked.'],
          ['Look up `second`, propagating any error immediately.', 'b', '350 or err', 'Returns `error.UnknownDrink` early on `"Matcha"`.', 'The line below (`a + b`) only runs when both lookups succeeded.'],
          ['Return the combined price of both drinks.', 'return', '700', 'Both `a` and `b` are plain `u32` values here.', 'Add a bundle discount like `a + b - 50` for two-drink combos.'],
          ['Close `billTwo`.', 'fn end', 'defined', 'Notice how readable the happy path is with `try`.', 'Zero nested `if` blocks needed.'],
          ['Start `main`.', 'main', 'void', 'Uses `catch` to recover from errors so `main` stays `void`.', 'You could also write `pub fn main() !void` and use `try` here.'],
          ['Bill two Lattes with a `0` fallback on error.', 'total', '700', 'Both succeed, so `catch 0` is skipped and `total` is `700`.', 'Plain `u32`, ready to print with `{}`.'],
          ['Bill a Latte and unknown Matcha, recovering with `350`.', 'fallback', '350', '`billTwo` returns `error.UnknownDrink`, so `catch 350` supplies `350`.', 'Replace `"Matcha"` with `"Latte"` to see `700c` instead.'],
          ['Print the successful two-drink total.', 'Line 1', 'Total: 700c', 'Formats the unwrapped `u32` directly.', 'Compare with the recovered fallback on the next line.'],
          ['Print the recovered fallback total.', 'Output', 'Total: 700c\nFallback: 350c', '`catch 350` turned the error into a safe default price.', 'Next lesson shows `catch |err| switch (err)` to inspect which error happened.'],
          ['Close `main`.', 'end', 'done', 'Program completes cleanly.', 'Both error unions were safely unwrapped.'],
        ],
      },
      {
        title: 'Rollback with `errdefer` and `catch |err|`',
        idea: 'If you grind fresh espresso beans and then discover the café is out of milk, you need to compost the grounds—but only on failure, not when the latte succeeds. `errdefer` runs cleanup strictly on error returns, and `catch |err| switch (err)` handles each failure distinctly.',
        labels: ['errdefer cleanup', 'Fail on milk', 'switch (err)'],
        board: ['machine errdefer', 'warn OutOfMilk', 'screen Switched'],
        steps: [
          '`errdefer std.debug.print("Composting grounds\\n", .{});` schedules a rollback step right next to `"Grinding beans"`, but unlike `defer`, it runs ONLY if `makeLatte` exits with an error.',
          'When `has_milk` is `false`, `return error.OutOfMilk` triggers `errdefer` automatically before returning—printing `"Composting grounds"` on the way out.',
          'In `main`, `catch |err| switch (err)` captures the exact error tag and switches exhaustively over `BrewError` to pick the right recovery message.',
        ],
        code: `const std = @import("std");

const BrewError = error{ OutOfMilk, CupMissing };

fn makeLatte(has_milk: bool, has_cup: bool) BrewError![]const u8 {
    std.debug.print("Grinding beans\\n", .{});
    errdefer std.debug.print("Composting grounds\\n", .{});
    if (!has_milk) return error.OutOfMilk;
    if (!has_cup) return error.CupMissing;
    return "Latte ready";
}

pub fn main() void {
    const msg = makeLatte(false, true) catch |err| switch (err) {
        error.OutOfMilk => "Switched to Americano",
        error.CupMissing => "Paused for cups",
    };
    std.debug.print("Result: {s}\\n", .{msg});
}`,
        output: 'Grinding beans\nComposting grounds\nResult: Switched to Americano',
        task: 'Call `makeLatte(true, false)` to trigger `error.CupMissing` (and still see `errdefer` compost the grounds), then call `makeLatte(true, true)` to watch `errdefer` stay silent on success.',
        question: 'When does an `errdefer` statement execute?',
        choices: ['Every time the enclosing block exits, whether it succeeds or fails', 'Only when the enclosing function returns an error', 'Before the line directly above it runs'],
        answer: 1,
        why: '`defer` always runs on scope exit, whereas `errdefer` runs exclusively when the function exits via an error return—making it ideal for rolling back partial work or freeing allocations on failure.',
        reading: [
          'Why is `errdefer` such a superpower in Zig?',
          'When a function acquires a resource (grinding beans, allocating memory, opening a file) and later steps might fail, `errdefer` puts the rollback right next to the setup. If a later `try` or `return error.X` fails, Zig runs every registered `errdefer` in reverse order; if the function succeeds, none of them run.',
          'Because `catch |err| switch (err)` switches over `BrewError`, the compiler verifies you handled both `error.OutOfMilk` and `error.CupMissing`. Adding a new `BrewError` tag flags the `switch` immediately.',
          'What is the difference between `defer` and `errdefer` if `makeLatte(true, true)` succeeds?',
          '`defer` would still print `"Composting grounds"` even after making a good latte! `errdefer` stays completely quiet on success and runs only on error paths.',
        ],
        experiment: [
          'makeLatte(false, true)',
          'makeLatte(true, true)',
          'With both milk and a cup available, `makeLatte` returns `"Latte ready"` without error—so `errdefer` does not run and `catch` is skipped.',
          'Grinding beans\nResult: Latte ready',
        ],
        notes: [
          ['Import the standard library.', 'std', 'imported', 'Used for `std.debug.print`.', 'Standard top-of-file import.'],
          ['Define the two possible brewing errors.', 'BrewError', 'error set', 'Each tag represents a distinct failure the barista can recover from.', 'Try adding `NoWater` to watch `switch (err)` demand a new prong.'],
          ['Declare `makeLatte` returning `BrewError![]const u8`.', 'makeLatte', 'fn -> BrewError![]const u8', 'Returns a ready message on success or a `BrewError` on failure.', 'Error unions pair directly with `errdefer` inside the function body.'],
          ['Start the brew by grinding beans.', 'Line 1', 'Grinding beans', 'Runs unconditionally before checking milk or cups.', 'Think of this as acquiring a resource that needs rollback if brewing fails.'],
          ['Register a rollback that runs ONLY on error return.', 'errdefer', 'armed', 'Stays dormant if `makeLatte` returns `"Latte ready"`, but fires if any error is returned below.', 'Change `errdefer` to `defer` to see it run even on success.'],
          ['Fail with `error.OutOfMilk` if milk is missing.', 'milk check', 'error.OutOfMilk', 'Returning an error here triggers the armed `errdefer` (`Composting grounds`).', 'Pass `true` for `has_milk` to move past this guard.'],
          ['Fail with `error.CupMissing` if cups are out.', 'cup check', 'skipped', 'Would also trigger `errdefer` if reached with `has_cup == false`.', 'Try `makeLatte(true, false)` to hit this error instead.'],
          ['Return the success message when everything is ready.', 'return', '"Latte ready"', 'Returning a normal value disarms `errdefer` so grounds are NOT composted.', 'Reached when both `has_milk` and `has_cup` are `true`.'],
          ['Close `makeLatte`.', 'fn end', 'defined', 'Rollback logic stays right beside setup instead of duplicated on every error return.', 'Multiple `errdefer` lines run in reverse (LIFO) order.'],
          ['Start `main`.', 'main', 'void', 'Calls `makeLatte` and recovers cleanly using `catch |err| switch (err)`.', 'Every error is handled, so `main` returns `void`.'],
          ['Call `makeLatte(false, true)` and switch on any captured error.', 'catch |err|', 'error.OutOfMilk', '`|err|` binds the exact `BrewError` tag so `switch` can branch exhaustively.', 'Switch `false, true` to `true, true` to bypass `catch` completely.'],
          ['Handle `error.OutOfMilk` by offering an Americano.', 'OutOfMilk', '"Switched to Americano"', 'Evaluates to a `[]const u8` matching `makeLatte`’s success type.', 'Both prongs return `[]const u8`, so `msg` has type `[]const u8`.'],
          ['Handle `error.CupMissing` by pausing for cups.', 'CupMissing', '"Paused for cups"', 'Ensures the `switch` covers every tag in `BrewError`.', 'Call `makeLatte(true, false)` to see this recovery message.'],
          ['Close the `switch` and assign the resulting string to `msg`.', 'msg', '"Switched to Americano"', 'Because `switch` is an expression in Zig, it produces the value for `msg` directly.', 'Notice the trailing semicolon terminating `const msg = ...;`.'],
          ['Print the final customer-facing result.', 'Output', 'Grinding beans\nComposting grounds\nResult: Switched to Americano', '`errdefer` ran before `catch` produced `"Switched to Americano"`.', 'Notice the exact order: grind -> compost (on error) -> print result.'],
          ['Close `main`.', 'end', 'done', 'Program exits cleanly after rolling back and recovering.', 'Zero leaked resources and zero unhandled errors.'],
        ],
      },
    ],
  },
]
