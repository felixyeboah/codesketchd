import type {ExtraChapter} from '../more/types.ts'

export const cppChapters2: ExtraChapter[] = [
  {
    title: 'Vectors & Strings',
    description: 'Store café orders in growable std::vector lists, iterate cleanly without copies, and borrow zero-copy slices with std::string_view and std::span.',
    lessons: [
      {
        title: 'Growable lists with std::vector',
        idea: 'A morning café queue never stays one fixed length—orders keep arriving. `std::vector<T>` is a contiguous, growable list that manages its own memory and grows as you `push_back` new drinks.',
        labels: ['Start with 2', 'Push Mocha', 'Count: 3'],
        board: ['array Tea Latte', 'box +Mocha', 'screen Count: 3'],
        steps: [
          '`std::vector<std::string> queue{"Tea", "Latte"};` creates a growable list initialized with two drinks on the heap, automatically freed when `queue` leaves scope.',
          '`queue.push_back("Mocha");` appends a third drink at the end, expanding the vector’s capacity automatically if needed.',
          '`.size()` reports the current count (`3`), `[0]` reads the first item (`"Tea"`), and `.back()` reads the newest item (`"Mocha"`).',
        ],
        code: `#include <iostream>
#include <string>
#include <vector>

int main() {
    std::vector<std::string> queue{"Tea", "Latte"};
    queue.push_back("Mocha");
    std::cout << "Count: " << queue.size() << "\\n";
    std::cout << "First: " << queue[0] << ", Last: " << queue.back() << "\\n";
}`,
        output: 'Count: 3\nFirst: Tea, Last: Mocha',
        task: 'Add another drink with `queue.push_back("Espresso");` and try `queue.pop_back();` to see `.size()` and `.back()` update as orders leave the counter.',
        question: 'Which method appends a new item to the end of a `std::vector`?',
        choices: ['`.append(...)`', '`.push_back(...)`', '`.add(...)`'],
        answer: 1,
        why: '`std::vector` uses `.push_back(...)` (or `.emplace_back(...)`) to append at the end. C++ vectors do not have `.append` or `.add`.',
        reading: [
          'Why is `std::vector` the default sequence container in modern C++?',
          'A `std::vector<T>` stores its elements back-to-back in one contiguous block of memory, so indexing with `queue[i]` is instant and CPU-cache friendly. When `push_back` runs out of room, the vector allocates a larger buffer, moves the existing items over, and frees the old buffer automatically—giving you both array speed and dynamic sizing.',
          'Indexing past the end with `queue[99]` is undefined behavior because `[]` does not check bounds. Use `queue.at(i)` when you want bounds checking that throws `std::out_of_range`.',
          'What does `queue.size()` return if you construct `std::vector<std::string> queue;` with no items?',
          'It returns `0` (as an unsigned `std::size_t`), and `queue.empty()` returns `true`.',
        ],
        experiment: [
          'queue.push_back("Mocha");',
          'queue.push_back("Mocha");\n    queue.push_back("Espresso");',
          'Calling `push_back` a second time appends `"Espresso"` to the end, increasing `queue.size()` to `4` and updating `queue.back()`.',
          'Count: 4\nFirst: Tea, Last: Espresso',
        ],
        notes: [
          ['Include `<iostream>` for `std::cout`.', 'iostream', 'included', 'Standard output streams live in `<iostream>`.', 'Remove this header and `std::cout` will not compile.'],
          ['Include `<string>` for `std::string`.', 'string', 'included', 'Our vector holds `std::string` drink names, so we need `<string>`.', 'Swap `std::string` for `int` to store drink prices instead.'],
          ['Include `<vector>` for `std::vector`.', 'vector', 'included', 'Dynamic arrays live in the `<vector>` standard header.', 'Delete this include to see the compiler report `std::vector` as unknown.'],
          ['Start the program at `main()`.', 'main', 'entry', 'Every C++ executable begins running inside `int main()`.', 'C++ implicitly returns `0` when control reaches the end of `main()`.'],
          ['Create a `std::vector` initialized with two drinks.', 'queue', '["Tea", "Latte"]', 'Brace initialization populates the vector immediately with two `std::string` elements.', 'Add `"Chai"` inside the braces to start with three drinks.'],
          ['Append `"Mocha"` to the end of `queue`.', 'push_back', '3 items', '`push_back` grows the vector by one element and manages any needed reallocation.', 'Call `queue.pop_back();` right after to remove `"Mocha"` again.'],
          ['Print how many drinks are currently in `queue`.', 'Line 1', 'Count: 3', '`.size()` returns the current element count as `std::size_t`.', 'Print `queue.empty()` to see `0` (false) when items are present.'],
          ['Print the first and last drinks in the queue.', 'Output', 'Count: 3\nFirst: Tea, Last: Mocha', '`queue[0]` accesses index zero while `.back()` grabs the final element cleanly.', 'Replace `queue[0]` with `queue.front()` for an even clearer pair with `.back()`.'],
          ['Close `main()` and automatically free `queue`.', 'cleanup', '0', 'When `queue` leaves scope, its destructor releases all heap memory automatically.', 'No manual `delete` is ever needed for a `std::vector`.'],
        ],
      },
      {
        title: 'Range-based for loops',
        idea: 'Writing `for (size_t i = 0; i < drinks.size(); ++i)` invites off-by-one bugs and noise. A range-based `for (const auto& item : list)` walks every drink cleanly without copying a single string.',
        labels: ['Drink list', 'Borrow each', '1. Tea ...'],
        board: ['array Tea Latte Mocha', 'loop Tea Latte Mocha', 'screen 1. Tea'],
        steps: [
          '`std::vector<std::string> drinks{"Tea", "Latte", "Mocha"};` holds three strings we want to print in order.',
          '`for (const auto& drink : drinks)` binds `drink` as a read-only reference to each element in turn—no index math and no string copies.',
          '`num++` numbers each printed line (`1.`, `2.`, `3.`) while `drink` stays safely read-only.',
        ],
        code: `#include <iostream>
#include <string>
#include <vector>

int main() {
    std::vector<std::string> drinks{"Tea", "Latte", "Mocha"};
    int num = 1;
    for (const auto& drink : drinks) {
        std::cout << num++ << ". " << drink << "\\n";
    }
}`,
        output: '1. Tea\n2. Latte\n3. Mocha',
        task: 'Change `const auto& drink` to `auto& drink` and append `drink += " (hot)";` inside the loop to modify every item in place.',
        question: 'Why do C++ developers prefer `for (const auto& item : list)` over `for (auto item : list)` for a vector of strings?',
        choices: ['`const auto&` avoids copying each `std::string` and prevents accidental edits', '`for (auto item : list)` is a syntax error in C++23', '`const auto&` automatically sorts the vector before looping'],
        answer: 0,
        why: '`auto item` makes a full copy of every `std::string` on each iteration. `const auto&` borrows each element directly with zero copy cost and read-only safety.',
        reading: [
          'When should you write `auto`, `auto&`, or `const auto&` in a range-based `for` loop?',
          'Use `const auto&` by default for strings, structs, and objects you only want to read—it avoids copying and documents that the loop will not mutate the container. Use `auto&` when you intentionally want to modify elements in place, and plain `auto` for tiny types like `int` or `double` where copying a register is as cheap as a reference.',
          'Never call `drinks.push_back(...)` or `drinks.erase(...)` on the same vector while iterating over it in a range-based `for` loop—reallocation invalidates the hidden iterators and causes undefined behavior.',
          'If you remove `const` and `&` to write `for (auto drink : drinks)` and change `drink` inside the loop, does `drinks` change?',
          'No. `auto drink` copies each element into a local variable, so edits only touch the temporary copy and leave `drinks` untouched.',
        ],
        experiment: [
          'std::vector<std::string> drinks{"Tea", "Latte", "Mocha"};',
          'std::vector<std::string> drinks{"Tea", "Latte", "Mocha", "Chai"};',
          'Adding `"Chai"` to the vector makes the range-based `for` loop automatically run a fourth iteration without changing any loop bounds.',
          '1. Tea\n2. Latte\n3. Mocha\n4. Chai',
        ],
        notes: [
          ['Include `<iostream>` for console output.', 'iostream', 'included', 'Provides `std::cout` for printing the numbered menu.', 'Without this header, `std::cout` is undeclared.'],
          ['Include `<string>` for `std::string`.', 'string', 'included', 'Each element of `drinks` is a `std::string`.', 'Needed whenever you construct or print `std::string` values.'],
          ['Include `<vector>` for `std::vector`.', 'vector', 'included', 'Range-based `for` works on any type with `begin()` and `end()`, including `std::vector`.', 'You can also range-loop over `std::array`, `std::string`, or `std::span`.'],
          ['Begin execution in `main()`.', 'main', 'entry', 'All statements inside run top to bottom.', 'Keep loop setup concise inside `main()` for small demos.'],
          ['Initialize a vector of three café drinks.', 'drinks', '3 strings', 'Brace initialization builds all three strings in contiguous storage.', 'Reorder the names to see the loop print them in the new order.'],
          ['Create a 1-based counter for menu numbering.', 'num', '1', 'Range-based `for` does not expose an index, so a simple counter tracks line numbers.', 'Start `num` at `10` to number orders starting from `10.`.'],
          ['Loop over every element by `const` reference.', 'for', 'const auto&', 'Borrowing each `std::string` by `const auto&` avoids heap copies on every turn.', 'Switch to `auto&` if you want to edit the strings in place.'],
          ['Print the current number and drink, then increment `num`.', 'Output', '1. Tea\n2. Latte\n3. Mocha', '`num++` prints the current value first, then bumps it for the next drink.', 'Use `++num` instead to see numbering start at `2` instead of `1`.'],
          ['End the loop body.', 'loop end', 'done', 'After the final element (`"Mocha"`), control exits the loop cleanly.', 'Statements placed after this brace run once after all drinks print.'],
          ['End `main()`.', 'exit', '0', 'The vector and its three strings are destroyed cleanly on exit.', 'No extra cleanup code is required.'],
        ],
      },
      {
        title: 'Zero-copy slices with string_view and span',
        idea: 'Slicing a string or passing half a price list shouldn’t allocate new memory. `std::string_view` borrows a slice of characters, and `std::span` borrows a slice of any contiguous sequence—with zero copies.',
        labels: ['Borrow text', 'Slice 2 items', 'Latte | 600'],
        board: ['window I c e d', 'window 250 350 400', 'screen Latte | 600'],
        steps: [
          '`sum_cents(std::span<const int> prices)` accepts a non-owning view of contiguous `int`s—whether they came from a `std::vector`, a `std::array`, or a sub-slice.',
          '`std::string_view(label).substr(5)` points directly at `"Latte"` inside `label` without allocating a new `std::string`.',
          '`std::span{tray}.first(2)` slices the first two prices (`250` and `350`) with zero copying, summing to `600`.',
        ],
        code: `#include <iostream>
#include <span>
#include <string>
#include <string_view>
#include <vector>

int sum_cents(std::span<const int> prices) {
    int total = 0;
    for (int p : prices) total += p;
    return total;
}

int main() {
    std::string label = "Iced Latte";
    std::string_view drink = std::string_view(label).substr(5);
    std::vector<int> tray{250, 350, 400};
    std::cout << drink << " | Slice total: " << sum_cents(std::span{tray}.first(2)) << "\\n";
}`,
        output: 'Latte | Slice total: 600',
        task: 'Try `std::span{tray}.last(2)` to sum the last two prices (`350 + 400`), or change `.substr(5)` to `.substr(0, 4)` to borrow `"Iced"` instead.',
        question: 'What does `std::string_view` store under the hood?',
        choices: ['A full heap copy of the characters', 'A non-owning pointer and length into existing character data', 'A linked list of individual `char` nodes'],
        answer: 1,
        why: '`std::string_view` (and `std::span`) only store a pointer and a length—never owning or copying the underlying bytes.',
        reading: [
          'Why pass `std::string_view` and `std::span` by value instead of `const&`?',
          'Both `std::string_view` and `std::span<T>` are tiny two-word structs holding just a pointer and a length. Passing them by value fits in two CPU registers, avoids an extra pointer indirection, and lets callers pass string literals, `std::string`, `std::vector`, `std::array`, or C arrays to the exact same function.',
          'Because views do not own memory, never let a `std::string_view` or `std::span` outlive the `std::string` or `std::vector` it points into—that creates a dangling view!',
          'Does `std::span{tray}.first(2)` allocate a new `std::vector` of two ints?',
          'No. `.first(2)` simply returns a `std::span` with the same pointer as `tray.data()` and length `2`, performing zero allocations.',
        ],
        experiment: [
          'sum_cents(std::span{tray}.first(2))',
          'sum_cents(tray)',
          'Passing `tray` directly converts the entire `std::vector<int>` into a `std::span<const int>` with zero copying, summing all three prices (`250 + 350 + 400 = 1000`).',
          'Latte | Slice total: 1000',
        ],
        notes: [
          ['Include `<iostream>` for printing output.', 'iostream', 'included', 'Gives access to `std::cout`.', 'Remove it and `std::cout` will fail to compile.'],
          ['Include `<span>` for `std::span`.', 'span', 'included', '`std::span` is a C++20/23 non-owning view over contiguous elements.', 'Works seamlessly with `std::vector`, `std::array`, and raw arrays.'],
          ['Include `<string>` for the owning `std::string`.', 'string', 'included', '`label` owns the characters `"Iced Latte"` that our view borrows.', 'Views always need an owning string or literal to point into.'],
          ['Include `<string_view>` for `std::string_view`.', 'string_view', 'included', 'Provides zero-copy slicing over any contiguous character sequence.', '`.substr(...)` on `string_view` is O(1) with no allocation.'],
          ['Include `<vector>` for the owning price list.', 'vector', 'included', '`tray` owns the three `int` prices in contiguous memory.', '`std::span` can borrow any subrange of `tray`.'],
          ['Define a helper that accepts any contiguous slice of `const int`.', 'sum_cents', 'span<const int>', 'Taking `std::span<const int>` by value works for whole vectors and sub-slices alike.', 'Pass a `std::array<int, 2>{100, 200}` and it compiles without changes.'],
          ['Start an accumulator at zero.', 'total', '0', 'Local `int` holds the running sum of cents.', 'Initialize it to `50` to add a flat 50-cent service fee.'],
          ['Add every price in the borrowed span to `total`.', 'loop', '250 + 350', '`std::span` supports range-based `for` just like `std::vector`.', 'Because `int` is tiny, iterating by value (`int p`) is ideal.'],
          ['Return the computed sum to the caller.', 'return', '600', 'The helper finishes without ever touching or mutating `tray`.', 'Returning `total` hands back an independent `int` value.'],
          ['Close `sum_cents`.', 'end fn', 'done', 'Marks the end of the helper function.', 'Helpers taking `std::span` stay decoupled from the caller’s container type.'],
          ['Enter `main()`.', 'main', 'entry', 'Program execution begins here.', 'We create the owning data here so views stay valid while used.'],
          ['Create the owning string `"Iced Latte"`.', 'label', '"Iced Latte"', '`label` owns the character buffer for the rest of `main()`.', 'Change `"Iced Latte"` to `"Cold Mocha"` to slice `"Mocha"` instead.'],
          ['Borrow a zero-copy view starting at index `5`.', 'drink', '"Latte"', '`std::string_view::substr(5)` just shifts a pointer and shortens the length.', 'Change `5` to `0` to view the entire `"Iced Latte"` string.'],
          ['Create a vector of three drink prices in cents.', 'tray', '[250, 350, 400]', '`tray` owns the three integers contiguously in memory.', 'Add `500` to the end and slice `.last(2)` to sum `400 + 500`.'],
          ['Print the sliced drink name and the sum of the first two prices.', 'Output', 'Latte | Slice total: 600', '`std::span{tray}.first(2)` borrows `[250, 350]` with zero allocations.', 'Replace `.first(2)` with `.subspan(1, 2)` to sum `350 + 400`.'],
          ['Exit `main()` and release `tray` and `label`.', 'exit', '0', 'The owning containers clean up after all views are done.', 'Never return a `string_view` pointing to a local `std::string`.'],
        ],
      },
    ],
  },
  {
    title: 'Maps, Sets & Optionals',
    description: 'Look up menu prices in sorted std::map tables, deduplicate orders with std::set and structured bindings, and model missing items safely with std::optional.',
    lessons: [
      {
        title: 'Key-value lookups with std::map',
        idea: 'Scanning a vector for a drink price wastes time during a rush. `std::map<Key, Value>` keeps keys sorted and lets you check membership cleanly with `.contains()` before reading.',
        labels: ['Price map', 'Check Latte', 'Latte: 350'],
        board: ['folder Prices', 'test Latte?', 'screen Latte: 350'],
        steps: [
          '`std::map<std::string, int> prices{{"Tea", 250}, {"Latte", 350}};` builds an ordered key-value table mapping drink names to cents.',
          '`prices["Mocha"] = 400;` inserts a new key-value pair—or updates `"Mocha"` if it already exists.',
          '`prices.contains(pick)` checks whether the drink is on the menu without accidentally inserting a `0` entry, then `prices.at(pick)` reads its price safely.',
        ],
        code: `#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<std::string, int> prices{{"Tea", 250}, {"Latte", 350}};
    prices["Mocha"] = 400;
    std::string pick = "Latte";
    if (prices.contains(pick)) {
        std::cout << pick << ": " << prices.at(pick) << "\\n";
    } else {
        std::cout << pick << ": sold out\\n";
    }
}`,
        output: 'Latte: 350',
        task: 'Change `pick` to `"Mocha"` to read the newly added drink, then try `"Matcha"` to watch `.contains()` route cleanly to the `else` branch.',
        question: 'What happens if you read `prices["Matcha"]` on a `std::map` when `"Matcha"` is not present?',
        choices: ['It throws an exception immediately', 'It silently inserts `"Matcha"` with a default value of `0`', 'It returns `std::nullopt`'],
        answer: 1,
        why: '`operator[]` on `std::map` inserts a default-constructed value (`0` for `int`) if the key is missing. Checking `.contains()` first or using `.find()` / `.at()` avoids accidental insertions.',
        reading: [
          'When should you use `std::map` vs `std::unordered_map`?',
          '`std::map` stores entries in a balanced binary search tree sorted by key, giving O(log n) lookups and predictable alphabetical iteration. `std::unordered_map` uses a hash table for average O(1) lookups when you do not need sorted order. Both support `.contains(key)` in C++20 and C++23.',
          'Avoid using `prices[key]` just to check if a key exists—if the key is absent, `operator[]` mutates the map by inserting a `0` entry! Use `.contains(key)` or `.find(key)` instead.',
          'What does `prices.at("Matcha")` do if you call it without checking `.contains("Matcha")` first?',
          'Unlike `operator[]`, `.at()` does not insert anything—it throws `std::out_of_range` when the key is missing.',
        ],
        experiment: [
          'std::string pick = "Latte";',
          'std::string pick = "Matcha";',
          'Because `"Matcha"` is not in `prices`, `.contains(pick)` returns `false` and runs the `else` branch without mutating the map.',
          'Matcha: sold out',
        ],
        notes: [
          ['Include `<iostream>` for `std::cout`.', 'iostream', 'included', 'Used to print the matched price or sold-out notice.', 'Removing this breaks `std::cout`.'],
          ['Include `<map>` for `std::map`.', 'map', 'included', 'Provides the ordered key-value container `std::map`.', 'Use `<unordered_map>` if you want hash-table lookups instead.'],
          ['Include `<string>` for `std::string` keys.', 'string', 'included', 'Drink names are stored as `std::string` keys.', 'Keys in `std::map` must support `<` ordering, which `std::string` does.'],
          ['Start `main()`.', 'main', 'entry', 'Execution starts at the top of `main()`.', 'All map objects created inside are freed on exit.'],
          ['Create a `std::map` with two starting menu items.', 'prices', 'Latte: 350, Tea: 250', 'Each brace pair `{key, value}` inserts an entry kept in sorted key order.', 'Add `{"Scone", 300}` inside the outer braces to start with three items.'],
          ['Insert `"Mocha"` with price `400`.', 'prices["Mocha"]', '400', 'Bracket assignment inserts `"Mocha"` if absent or updates it if already present.', 'Assign `prices["Tea"] = 275;` to update an existing price.'],
          ['Store the requested drink name in `pick`.', 'pick', '"Latte"', 'Keeping the lookup key in a variable makes testing other drinks easy.', 'Change `"Latte"` to `"Tea"` to print `Tea: 250`.'],
          ['Check whether `pick` exists in `prices` without inserting anything.', 'contains', 'true', 'C++20/23 `.contains()` reads cleanly and never mutates the map.', 'Test `"latte"` (lowercase) to see that map keys are case-sensitive.'],
          ['Print the drink and its price using `.at()`.', 'Output', 'Latte: 350', 'Because `.contains(pick)` was `true`, `prices.at(pick)` is guaranteed to succeed.', 'Print `prices.size()` to verify the map holds `3` entries.'],
          ['Begin the fallback branch for missing drinks.', 'else', 'skipped', 'Only executes when `.contains(pick)` returns `false`.', 'Set `pick = "Chai"` to trigger this branch.'],
          ['Print a sold-out message for unknown drinks.', 'fallback', 'skipped', 'Gives a clean user-facing message instead of crashing or inserting `0`.', 'Customize `"sold out"` to `"not on menu"`.'],
          ['Close the `if`/`else` block.', 'end if', 'done', 'Control resumes here after either branch finishes.', 'Both branches leave `prices` unchanged.'],
          ['End `main()`.', 'exit', '0', '`prices` cleans up all its tree nodes automatically.', 'No manual cleanup is needed.'],
        ],
      },
      {
        title: 'Unique items with std::set and structured bindings',
        idea: 'When baristas log every roast used today, duplicates pile up. `std::set` keeps only unique values in sorted order, while structured bindings `auto [key, val]` unpack map pairs into readable names.',
        labels: ['Dedupe set', 'Unpack pairs', 'Latte=2, Tea=4'],
        board: ['box House Decaf', 'record drink cups', 'screen Latte=2'],
        steps: [
          '`std::set<std::string> roasts{"House", "Decaf", "House"};` automatically drops the duplicate `"House"`, leaving `2` unique sorted entries.',
          '`for (const auto& [drink, cups] : stock)` uses a C++17+ structured binding to unpack each map entry directly into `drink` and `cups` instead of `.first` and `.second`.',
          'Because `std::map` keeps keys sorted alphabetically, `Latte=2` prints before `Tea=4`.',
        ],
        code: `#include <iostream>
#include <map>
#include <set>
#include <string>

int main() {
    std::set<std::string> roasts{"House", "Decaf", "House"};
    std::map<std::string, int> stock{{"Tea", 4}, {"Latte", 2}};
    std::cout << "Unique roasts: " << roasts.size() << "\\n";
    for (const auto& [drink, cups] : stock) {
        std::cout << drink << "=" << cups << "\\n";
    }
}`,
        output: 'Unique roasts: 2\nLatte=2\nTea=4',
        task: 'Call `roasts.insert("Espresso");` before printing `roasts.size()`, and add `{"Chai", 5}` to `stock` to see it appear first alphabetically.',
        question: 'Why did `Latte=2` print before `Tea=4` even though `"Tea"` was written first in `stock`?',
        choices: ['`std::map` sorts keys alphabetically, and `"Latte"` comes before `"Tea"`', '`std::map` always iterates in reverse insertion order', 'Structured bindings sort values from smallest to largest'],
        answer: 0,
        why: '`std::map` orders entries by key (`"Latte" < "Tea"`), not by insertion order or value size.',
        reading: [
          'How do `std::set` and structured bindings make container code cleaner?',
          '`std::set<T>` guarantees every element is unique and kept in sorted order—inserting a duplicate is simply ignored. Structured bindings (`const auto& [drink, cups]`) let you unpack any `std::pair`, `std::tuple`, or simple `struct` directly into meaningful variable names instead of cryptic `entry.first` and `entry.second`.',
          'Elements inside a `std::set` are always immutable (const) because changing an element in place could break the tree’s sorted order. To change an entry, erase the old value and insert the new one.',
          'If you insert `"Decaf"` into `roasts` a second time with `roasts.insert("Decaf")`, what happens to `roasts.size()`?',
          'Nothing changes—`roasts.size()` stays `2`, and `.insert(...)` returns a pair whose `.second` boolean is `false` to tell you it was already there.',
        ],
        experiment: [
          'std::set<std::string> roasts{"House", "Decaf", "House"};',
          'std::set<std::string> roasts{"House", "Decaf", "SingleOrigin"};',
          'Replacing the duplicate `"House"` with a third distinct roast `"SingleOrigin"` grows `roasts.size()` from `2` to `3`.',
          'Unique roasts: 3\nLatte=2\nTea=4',
        ],
        notes: [
          ['Include `<iostream>` for printing output.', 'iostream', 'included', 'Provides `std::cout`.', 'Remove it and printing fails to compile.'],
          ['Include `<map>` for `std::map`.', 'map', 'included', 'Holds the `stock` drink-to-count table.', 'Map entries are `std::pair<const std::string, int>`.'],
          ['Include `<set>` for `std::set`.', 'set', 'included', 'Provides an ordered container of unique elements.', 'Use `<unordered_set>` when you do not need sorted iteration.'],
          ['Include `<string>` for `std::string`.', 'string', 'included', 'Used for both roast names and stock keys.', 'Strings compare lexicographically by default.'],
          ['Enter `main()`.', 'main', 'entry', 'Program starts here.', 'Both containers live on the stack and clean up on exit.'],
          ['Build a set from three strings, one of which is a duplicate.', 'roasts', '{"Decaf", "House"}', '`std::set` deduplicates `"House"` automatically and sorts the remaining two.', 'Insert `"House"` again with `roasts.insert("House");`—the size stays `2`.'],
          ['Create a stock map with `"Tea"` and `"Latte"`.', 'stock', '{Latte: 2, Tea: 4}', 'Even though `"Tea"` is listed first, `std::map` stores `"Latte"` before `"Tea"`.', 'Add `{"Mocha", 3}` to see it slot right between `"Latte"` and `"Tea"`.'],
          ['Print how many unique roasts are in the set.', 'Line 1', 'Unique roasts: 2', 'Confirms the duplicate `"House"` was ignored.', 'Loop over `roasts` to see `"Decaf"` prints before `"House"`.'],
          ['Unpack each map entry into `drink` and `cups` by const reference.', 'binding', '[drink, cups]', 'Structured bindings avoid `.first`/`.second` noise and copy nothing with `const auto&`.', 'Use `auto& [drink, cups]` if you want to increment `cups` in place.'],
          ['Print each drink and its cup count.', 'Output', 'Unique roasts: 2\nLatte=2\nTea=4', 'Runs once per map entry in alphabetical key order.', 'Change `"="` to `": "` to format the inventory as a list.'],
          ['Close the `for` loop.', 'loop end', 'done', 'All map entries have been visited.', 'Statements below run once after the table prints.'],
          ['End `main()`.', 'exit', '0', 'Both `stock` and `roasts` free their nodes automatically.', 'Zero manual memory management required.'],
        ],
      },
      {
        title: 'Safe missing values with std::optional',
        idea: 'Returning `-1` or `0` when a drink isn’t found mixes real numbers with error codes. `std::optional<int>` makes “either a price or nothing (`std::nullopt`)” explicit in the type system.',
        labels: ['Lookup Matcha', 'Empty optional', 'Fallback: 0'],
        board: ['machine find_price', 'test has value?', 'screen Fallback: 0'],
        steps: [
          '`std::optional<int> find_price(std::string_view drink)` promises either an `int` price or `std::nullopt` when the drink is missing.',
          '`if (price)` checks whether a value is present—just like testing a boolean—before dereferencing `*price`.',
          'When `price` is empty, `price.value_or(0)` supplies a safe fallback (`0`) without risking undefined behavior.',
        ],
        code: `#include <iostream>
#include <optional>
#include <string_view>

std::optional<int> find_price(std::string_view drink) {
    if (drink == "Tea") return 250;
    if (drink == "Latte") return 350;
    return std::nullopt;
}

int main() {
    auto price = find_price("Matcha");
    if (price) {
        std::cout << "Price: " << *price << "\\n";
    } else {
        std::cout << "Fallback: " << price.value_or(0) << "\\n";
    }
}`,
        output: 'Fallback: 0',
        task: 'Add `if (drink == "Mocha") return 400;` inside `find_price`, then look up `"Mocha"` in `main()` to see the `if (price)` branch run.',
        question: 'What is the safest way to read a `std::optional<int>` with a default if it might be empty?',
        choices: ['Dereference `*price` directly without checking', 'Call `price.value_or(defaultVal)`', 'Cast `price` to `int`'],
        answer: 1,
        why: '`.value_or(defaultVal)` returns the stored value when present or `defaultVal` when empty. Dereferencing `*price` on an empty optional is undefined behavior.',
        reading: [
          'Why use `std::optional<T>` instead of a sentinel value like `-1`?',
          'A sentinel like `-1` is easy to forget to check—nothing stops a caller from accidentally adding `-1` to a bill total. `std::optional<int>` forces every caller to unwrap it with `if (opt)`, `*opt`, `.value()`, or `.value_or(...)`, making the “might be missing” contract impossible to miss.',
          'Never dereference `*price` before checking `if (price)` (or `price.has_value()`). If you want a checked access that throws `std::bad_optional_access` when empty, call `price.value()`.',
          'Does `std::optional<int>` allocate memory on the heap?',
          'No! `std::optional<T>` stores the `T` value and a tiny boolean flag directly inline on the stack with zero heap allocation.',
        ],
        experiment: [
          'auto price = find_price("Matcha");',
          'auto price = find_price("Latte");',
          'Because `"Latte"` matches inside `find_price`, `price` holds `350`, `if (price)` evaluates to `true`, and `*price` prints `Price: 350`.',
          'Price: 350',
        ],
        notes: [
          ['Include `<iostream>` for console output.', 'iostream', 'included', 'Provides `std::cout`.', 'Remove it and printing will fail to compile.'],
          ['Include `<optional>` for `std::optional` and `std::nullopt`.', 'optional', 'included', 'Standard header for optional values since C++17.', 'Also defines `std::bad_optional_access`.'],
          ['Include `<string_view>` for zero-copy string parameters.', 'string_view', 'included', 'Lets `find_price` accept string literals or `std::string` without copying.', 'Pairs naturally with lookup functions.'],
          ['Declare `find_price` returning `std::optional<int>`.', 'find_price', 'optional<int>', 'The return type tells every caller that a drink might not exist.', 'You can return `std::optional<std::string>` or any other type too.'],
          ['Return `250` wrapped automatically in `std::optional<int>` for `"Tea"`.', 'Tea', '250', 'An `int` converts implicitly into a populated `std::optional<int>`.', 'Change `250` to `275` to update Tea’s price.'],
          ['Return `350` for `"Latte"`.', 'Latte', '350', 'Matches `"Latte"` and exits the function early.', 'Add another `if` line for `"Mocha"` returning `400`.'],
          ['Return `std::nullopt` when no drink matched.', 'nullopt', 'empty', '`std::nullopt` explicitly represents “no value”.', 'Much clearer than returning a magic `-1`.'],
          ['Close `find_price`.', 'end fn', 'done', 'All paths return either a valid price or `std::nullopt`.', 'The compiler warns if any path forgets to return.'],
          ['Enter `main()`.', 'main', 'entry', 'Execution starts here.', 'We call `find_price` and handle both cases.'],
          ['Look up `"Matcha"`, which is not on the menu.', 'price', 'std::nullopt', '`auto` deduces `std::optional<int>`, currently empty.', 'Change `"Matcha"` to `"Tea"` to get a populated optional.'],
          ['Test whether `price` contains a value.', 'if (price)', 'false', '`std::optional` converts to `bool` (`true` if populated, `false` if empty).', 'Equivalent to `if (price.has_value())`.'],
          ['Print the unwrapped price when present.', 'found', 'skipped', 'Only safe to dereference `*price` inside a checked `if (price)` block.', 'Runs when looking up `"Tea"` or `"Latte"`.'],
          ['Handle the missing-drink case.', 'else', 'entered', 'Control lands here because `price` is `std::nullopt`.', 'Prevents accidental use of an empty optional.'],
          ['Print a fallback price using `.value_or(0)`.', 'Output', 'Fallback: 0', '`.value_or(0)` returns `0` when empty, or the real price if populated.', 'Change `0` to `300` to use a default $3.00 placeholder.'],
          ['Close the `if`/`else` block.', 'end if', 'done', 'Both present and absent cases are handled cleanly.', 'No exceptions or sentinel values needed.'],
          ['End `main()`.', 'exit', '0', 'Program exits cleanly.', 'All stack variables are destroyed automatically.'],
        ],
      },
    ],
  },
  {
    title: 'Classes & RAII',
    description: 'Bundle café state and behavior into classes with member initializer lists, protect invariants with private fields and const methods, and automate cleanup with RAII destructors.',
    lessons: [
      {
        title: 'Classes and member initializer lists',
        idea: 'An order pairs a drink name with its price and knows how to print itself. A `class` bundles data and methods together, and a constructor’s member initializer list builds each field directly with zero wasted work.',
        labels: ['Define Order', 'Init fields', 'Latte - 350 cents'],
        board: ['record Latte 350', 'machine Order()', 'screen Latte - 350 cents'],
        steps: [
          '`class Order` groups `drink`, `cents`, a constructor, and a `print()` method under `public:` so callers can construct and use it.',
          '`Order(std::string d, int c) : drink(std::move(d)), cents(c) {}` uses a member initializer list (`: field(value)`) to construct fields directly instead of default-initializing and reassigning them.',
          '`Order morning("Latte", 350);` runs the constructor, and `morning.print();` prints `Latte - 350 cents`.',
        ],
        code: `#include <iostream>
#include <string>
#include <utility>

class Order {
public:
    std::string drink;
    int cents;

    Order(std::string d, int c) : drink(std::move(d)), cents(c) {}

    void print() {
        std::cout << drink << " - " << cents << " cents\\n";
    }
};

int main() {
    Order morning("Latte", 350);
    morning.print();
}`,
        output: 'Latte - 350 cents',
        task: 'Construct a second order `Order afternoon("Tea", 250);` right below `morning` and call `afternoon.print();` to see each object keep its own fields.',
        question: 'Why is a member initializer list (`: drink(std::move(d)), cents(c)`) preferred over assigning fields inside the constructor body?',
        choices: ['It initializes each member directly once instead of default-constructing and then assigning', 'Assignments inside a constructor body are forbidden in C++23', 'Initializer lists make all fields `static`'],
        answer: 0,
        why: 'Member initializer lists construct each field directly with its final value—faster for `std::string` and required for `const` members and references.',
        reading: [
          'What is the difference between `struct` and `class` in C++?',
          'In C++, `struct` and `class` are nearly identical—the only difference is default visibility. Members of a `struct` are `public` by default, while members of a `class` are `private` by default. By convention, use `struct` for plain data bundles and `class` when you want constructors, methods, and private invariants.',
          'Always list members in your initializer list in the exact same order they are declared in the class! C++ initializes members in declaration order regardless of initializer-list order, and `-Wall` warns if they disagree.',
          'Why did the constructor write `std::move(d)` after taking `std::string d` by value?',
          'Because `d` is already a local copy owned by the constructor, `std::move(d)` transfers its internal buffer into `drink` without making a second heap copy.',
        ],
        experiment: [
          'Order morning("Latte", 350);',
          'Order morning("Mocha", 425);',
          'Passing different constructor arguments initializes `morning.drink` to `"Mocha"` and `morning.cents` to `425`.',
          'Mocha - 425 cents',
        ],
        notes: [
          ['Include `<iostream>` for `std::cout`.', 'iostream', 'included', 'Used inside `Order::print()` to write to the console.', 'Remove it and `std::cout` fails to compile.'],
          ['Include `<string>` for `std::string`.', 'string', 'included', 'Needed for the `drink` member field.', 'Stores the order’s drink name safely.'],
          ['Include `<utility>` for `std::move`.', 'utility', 'included', '`std::move` lives in `<utility>`.', 'Lets the constructor move `d` into `drink` without copying.'],
          ['Start defining the `Order` class.', 'Order', 'class', 'Members of a `class` are `private` until a `public:` section begins.', 'A class definition always ends with a semicolon `};`.'],
          ['Open the `public:` section so callers can access fields and methods.', 'public', 'visible', 'Without `public:`, `main()` could not call the constructor or `print()`.', 'In the next lesson we will keep fields `private` for safety.'],
          ['Declare the `drink` field.', 'drink', 'std::string', 'Each `Order` instance gets its own `drink` string.', 'Declared first, so it is initialized first in the initializer list.'],
          ['Declare the `cents` field.', 'cents', 'int', 'Stores the price in integer cents to avoid floating-point rounding bugs.', 'Declared second, matching the initializer list order.'],
          ['Define the constructor with a member initializer list.', 'Order(...)', 'Latte, 350', 'Constructs `drink` and `cents` directly before the `{}` body runs.', 'You can also give `c` a default like `int c = 300`.'],
          ['Declare the `print()` member function.', 'print', 'method', 'Member functions have direct access to `drink` and `cents` on the object.', 'Adding `const` here lets `const Order` objects call `print()` too.'],
          ['Print the order’s drink and price.', 'Output', 'Latte - 350 cents', 'Reads `this->drink` and `this->cents` implicitly.', 'Format dollars with `cents / 100.0` if you prefer `$3.50`.'],
          ['Close the `print()` method.', 'end method', 'done', 'Returns control to the caller in `main()`.', 'Methods inside a class body are implicitly `inline`.'],
          ['Close the `Order` class definition with a semicolon.', '};', 'end class', 'Forgetting the trailing semicolon after a class is a classic C++ syntax error.', 'The compiler will report an error on `int main()` if `;` is missing.'],
          ['Enter `main()`.', 'main', 'entry', 'Program execution begins here.', 'We construct and use an `Order` object on the stack.'],
          ['Construct an `Order` named `morning` on the stack.', 'morning', 'Order("Latte", 350)', 'Invokes the constructor with `"Latte"` and `350`.', 'Brace syntax `Order morning{"Latte", 350};` works too.'],
          ['Call `morning.print()` to display the order.', 'call', 'Latte - 350 cents', 'Dot syntax calls a method on a stack object.', 'Change `"Latte"` to `"Espresso"` to see the output update.'],
          ['End `main()` and destroy `morning`.', 'exit', '0', '`morning` and its `drink` string are cleaned up automatically.', 'Stack objects require no manual `delete`.'],
        ],
      },
      {
        title: 'Private fields and const methods',
        idea: 'If anyone could write `till.total_ = -500`, your café register would go negative. Keeping `total_` `private` enforces every rule inside `ring_up()`, and marking `total() const` guarantees reading never changes state.',
        labels: ['Lock total_', 'Reject -100', 'Total: 350'],
        board: ['lock total_', 'test > 0?', 'screen Total: 350'],
        steps: [
          '`int total_ = 0;` sits above `public:`, so it is `private` by default—external code cannot corrupt it directly.',
          '`ring_up(int cents)` only adds positive amounts, quietly ignoring `-100` so the register invariant holds.',
          '`int total() const` promises not to mutate the object, which lets a read-only `const Register& view` call `view.total()`.',
        ],
        code: `#include <iostream>

class Register {
    int total_ = 0;

public:
    void ring_up(int cents) {
        if (cents > 0) total_ += cents;
    }

    int total() const {
        return total_;
    }
};

int main() {
    Register till;
    till.ring_up(350);
    till.ring_up(-100);
    const Register& view = till;
    std::cout << "Total: " << view.total() << "\\n";
}`,
        output: 'Total: 350',
        task: 'Try adding `till.total_ = -50;` in `main()` to see the compiler block direct access to a `private` field, then remove it and ring up a valid `200`-cent tea.',
        question: 'Why can `view.total()` be called on `const Register& view`?',
        choices: ['Because `total()` is marked `const`, promising it will not modify any member fields', 'Because `total_` is `private`', 'Because references ignore `const` in C++'],
        answer: 0,
        why: 'On a `const` object or `const` reference, C++ only permits calling member functions marked `const`. Calling `view.ring_up(100)` would fail to compile.',
        reading: [
          'Why is `const`-correctness such a big deal in C++?',
          'Marking read-only methods `const` (`int total() const`) lets the compiler verify that getters never accidentally mutate state—and allows callers holding a `const Register&` to inspect the object safely. It turns “this function only reads” from a comment into a compiler-enforced rule.',
          'If you forget `const` on a getter like `total()`, you will not notice until someone passes `const Register&` to a helper function and the compiler refuses to call `total()`.',
          'What happens if you try to write `view.ring_up(250);` using `const Register& view`?',
          'The compiler rejects it with an error because `ring_up` is not a `const` method and `view` is read-only.',
        ],
        experiment: [
          'till.ring_up(-100);',
          'till.ring_up(250);',
          'Replacing the invalid `-100` with a positive `250` passes the `cents > 0` guard in `ring_up`, bringing the register total from `350` to `600`.',
          'Total: 600',
        ],
        notes: [
          ['Include `<iostream>` for console output.', 'iostream', 'included', 'Provides `std::cout`.', 'Required for printing the register total.'],
          ['Begin defining the `Register` class.', 'Register', 'class', 'Everything before `public:` is automatically `private`.', 'Encapsulation keeps invariants inside the class.'],
          ['Declare `private` field `total_` initialized to `0`.', 'total_', '0 (private)', 'Default member initializer `= 0` ensures a fresh register never holds garbage.', 'External code like `till.total_` is blocked by the compiler.'],
          ['Expose the public interface of `Register`.', 'public', 'interface', 'Callers interact only through `ring_up` and `total`.', 'Lets you change internal representation later without breaking callers.'],
          ['Define `ring_up` to add a sale to the register.', 'ring_up', 'mutator', 'Not marked `const` because it intentionally updates `total_`.', 'Cannot be called through a `const Register&`.'],
          ['Guard against negative or zero amounts before adding.', 'guard', 'cents > 0', 'Enforces the invariant that sales can never subtract from the till.', 'Remove the `if` to see `-100` corrupt the total to `250`.'],
          ['Close `ring_up`.', 'end method', 'done', 'Completes the mutating method.', 'All state changes go through this single choke point.'],
          ['Define a `const` getter to read the current total.', 'total()', 'const', 'Trailing `const` promises this method never modifies `Register`.', 'Remove `const` and `view.total()` below will fail to compile.'],
          ['Return a copy of `total_`.', 'return', '350', 'Returning by value gives callers the number without exposing the private field.', 'Callers can inspect the amount without mutating the register.'],
          ['Close `total()`.', 'end method', 'done', 'Completes the read-only getter.', 'Mark every non-mutating method `const` by habit.'],
          ['Close the `Register` class definition.', '};', 'end class', 'Semicolon ends the class declaration.', 'Ready to instantiate in `main()`.'],
          ['Enter `main()`.', 'main', 'entry', 'Program starts here.', 'We test both valid and invalid sales.'],
          ['Create a `Register` with `total_` starting at `0`.', 'till', 'total_ = 0', 'Uses the default member initializer without needing a custom constructor.', 'Create a second register to track pastry sales separately.'],
          ['Ring up a `350`-cent Latte.', 'ring_up(350)', 'total_ = 350', '`350 > 0` passes the guard and adds to `total_`.', 'Ring up another `350` to double the total.'],
          ['Attempt to ring up `-100`, which the guard ignores.', 'ring_up(-100)', 'ignored', 'Because `-100 > 0` is `false`, `total_` stays safely at `350`.', 'This proves the class protects its own invariant.'],
          ['Bind a read-only `const` reference `view` to `till`.', 'view', 'const Register&', 'No copy is made—`view` is a read-only alias to `till`.', 'Trying `view.ring_up(50);` here will produce a compiler error.'],
          ['Read and print the total through the `const` reference.', 'Output', 'Total: 350', 'Compiles only because `total()` is marked `const`.', 'Print `till.total()` directly to see the exact same result.'],
          ['End `main()`.', 'exit', '0', '`till` leaves scope cleanly.', 'Program finishes with status `0`.'],
        ],
      },
      {
        title: 'Destructors and RAII guards',
        idea: 'Forgetting to close a file, unlock a mutex, or shut down an espresso bar causes leaks. C++’s signature pattern—RAII—ties cleanup to a destructor `~ClassName()` that runs automatically the moment an object leaves scope.',
        labels: ['Construct bar', 'Serve drinks', 'Auto ~ShiftGuard'],
        board: ['box Open Bar', 'cup', 'lock Close Bar'],
        steps: [
          '`ShiftGuard(std::string name)` runs when `bar` is created inside the inner `{ ... }` block, printing `Open Espresso Bar`.',
          '`std::cout << "Serving...\\n";` runs while the guard is alive inside the scope.',
          'The instant execution hits the closing `}`, C++ automatically invokes `~ShiftGuard()`, printing `Close Espresso Bar` before `Done`.',
        ],
        code: `#include <iostream>
#include <string>
#include <utility>

class ShiftGuard {
    std::string name_;

public:
    explicit ShiftGuard(std::string name) : name_(std::move(name)) {
        std::cout << "Open " << name_ << "\\n";
    }
    ~ShiftGuard() {
        std::cout << "Close " << name_ << "\\n";
    }
};

int main() {
    {
        ShiftGuard bar("Espresso Bar");
        std::cout << "Serving...\\n";
    }
    std::cout << "Done\\n";
}`,
        output: 'Open Espresso Bar\nServing...\nClose Espresso Bar\nDone',
        task: 'Create a second guard `ShiftGuard oven("Pastry Oven");` right after `bar` inside the inner `{ ... }` block to see destructors run in reverse (LIFO) order!',
        question: 'When does `~ShiftGuard()` run for the local object `bar`?',
        choices: ['Only if you remember to call `bar.close()`', 'Automatically when execution exits the `{ ... }` block where `bar` was declared', 'At random later when a garbage collector runs'],
        answer: 1,
        why: 'C++ destructors are deterministic: as soon as a stack object leaves its enclosing `{ ... }` scope—even via `return` or an exception—its destructor runs immediately.',
        reading: [
          'What does RAII stand for, and why is it the heart of modern C++?',
          'RAII stands for “Resource Acquisition Is Initialization.” You acquire a resource (memory, a file handle, a lock, a socket) in a constructor and release it in the destructor `~T()`. Because C++ guarantees destructors run deterministically whenever a scope ends—including early returns and exceptions—resources never leak.',
          'That is why `std::vector`, `std::string`, `std::fstream`, `std::lock_guard`, and `std::unique_ptr` never need manual `close()` or `free()` calls: they are all RAII wrappers.',
          'If you declare two guards `a` then `b` in the same block, which destructor runs first?',
          '`b` is destroyed first, then `a`—C++ always destroys local objects in exact reverse order of construction (LIFO).',
        ],
        experiment: [
          'std::cout << "Serving...\\n";',
          'std::cout << "Serving 2 drinks...\\n";',
          'Updating the work inside the guarded scope changes the middle line while `ShiftGuard` still opens before and closes right after automatically.',
          'Open Espresso Bar\nServing 2 drinks...\nClose Espresso Bar\nDone',
        ],
        notes: [
          ['Include `<iostream>` for console output.', 'iostream', 'included', 'Used in both constructor and destructor to trace lifecycle.', 'Shows the exact moment RAII runs.'],
          ['Include `<string>` for `std::string`.', 'string', 'included', 'Stores the station name inside `ShiftGuard`.', '`name_` is itself an RAII object that frees its buffer on exit.'],
          ['Include `<utility>` for `std::move`.', 'utility', 'included', 'Moves `name` into `name_` cleanly in the initializer list.', 'Avoids an extra string copy during construction.'],
          ['Define the `ShiftGuard` RAII class.', 'ShiftGuard', 'RAII class', 'Pairs setup in the constructor with guaranteed cleanup in the destructor.', 'Real code uses this pattern for files, locks, and timers.'],
          ['Store the station name in a private field.', 'name_', 'std::string', 'Kept `private` so nothing can rename the guard mid-shift.', 'Destroyed automatically right after `~ShiftGuard()` finishes.'],
          ['Start the `public:` interface.', 'public', 'visible', 'Both constructor and destructor must be `public` for callers to use `ShiftGuard`.', 'Private destructors prevent stack allocation.'],
          ['Define an `explicit` constructor that opens the station.', 'ShiftGuard(...)', 'acquire', '`explicit` prevents accidental implicit conversions from `std::string` to `ShiftGuard`.', 'Runs immediately when `bar` is declared.'],
          ['Log that the station opened.', 'Line 1', 'Open Espresso Bar', 'Simulates acquiring a resource like opening a file or locking a mutex.', 'Runs before any work inside the scope.'],
          ['Close the constructor.', 'end ctor', 'done', 'The guard is now live and owns its resource.', 'From this point on, C++ guarantees `~ShiftGuard()` will run.'],
          ['Define the destructor `~ShiftGuard()`.', '~ShiftGuard()', 'release', 'Tilde `~` plus the class name marks the destructor; it takes no parameters.', 'Never throw exceptions out of a destructor.'],
          ['Log that the station closed automatically.', 'Line 3', 'Close Espresso Bar', 'Runs deterministically when `bar` leaves scope.', 'Even an early `return` triggers this line.'],
          ['Close the destructor.', 'end dtor', 'done', 'After this brace, `name_` is also destroyed automatically.', 'That is why RAII composes cleanly across nested members.'],
          ['Close the `ShiftGuard` class.', '};', 'end class', 'Semicolon ends the class definition.', 'Ready to test in `main()`.'],
          ['Enter `main()`.', 'main', 'entry', 'Program starts here.', 'We use an inner block to show scope-based cleanup clearly.'],
          ['Open an inner `{ ... }` scope block.', 'scope {', 'enter', 'Local variables declared inside live only until the matching `}`.', 'Great for limiting how long a lock or guard stays active.'],
          ['Construct `bar`, immediately printing `Open Espresso Bar`.', 'bar', 'constructed', 'Resource acquisition happens right at initialization.', 'Rename `"Espresso Bar"` to `"Tea Bar"` to see both open and close update.'],
          ['Do work while the guard is active.', 'Line 2', 'Serving...', 'Executes between construction and destruction.', 'Add another print statement here to see it stay bracketed by Open/Close.'],
          ['Exit the inner scope, automatically triggering `~ShiftGuard()`.', '} scope', 'Close Espresso Bar', 'No manual `.close()` call—the closing brace runs the destructor immediately.', 'This happens before `Done` prints on the next line.'],
          ['Print `Done` after the guard has already closed.', 'Output', 'Open Espresso Bar\nServing...\nClose Espresso Bar\nDone', 'Proves cleanup happened deterministically at `}`, not at program exit.', 'Notice `Close Espresso Bar` appears strictly before `Done`.'],
          ['End `main()`.', 'exit', '0', 'Program exits cleanly.', 'Zero leaked resources.'],
        ],
      },
    ],
  },
  {
    title: 'Pointers & Smart Pointers',
    description: 'Inspect memory addresses with raw pointers, manage single-owner heap objects automatically with std::unique_ptr, and transfer ownership cleanly with std::move.',
    lessons: [
      {
        title: 'Addresses with & and dereferencing *',
        idea: 'Every variable lives at a numbered address in memory. The address-of operator `&` hands you that address in a pointer (`int*`), and dereferencing with `*ptr` reads or edits the original value right where it lives.',
        labels: ['Take &cups', 'Write *ptr = 5', 'cups=5, *ptr=5'],
        board: ['box cups=2', 'pointer cups', 'screen cups=5, *ptr=5'],
        steps: [
          '`int* ptr = &cups;` stores the memory address of `cups` inside `ptr`—no copy of `cups` is made.',
          '`*ptr = 5;` follows the arrow to `cups` and overwrites it in place, so both `cups` and `*ptr` now read `5`.',
          '`(ptr == &cups)` evaluates to `1` (`true`), confirming `ptr` points directly at `cups`.',
        ],
        code: `#include <iostream>

int main() {
    int cups = 2;
    int* ptr = &cups;
    *ptr = 5;
    std::cout << "Same address: " << (ptr == &cups) << "\\n";
    std::cout << "cups=" << cups << ", *ptr=" << *ptr << "\\n";
}`,
        output: 'Same address: 1\ncups=5, *ptr=5',
        task: 'Add `int other = 9; ptr = &other;` after `*ptr = 5;` and print `cups` and `*ptr` again to see how a pointer can be reseated to a different variable.',
        question: 'In `int* ptr = &cups;`, what does the `&` operator do?',
        choices: ['It doubles the value of `cups`', 'It takes the memory address of `cups`', 'It allocates a new `int` on the heap'],
        answer: 1,
        why: 'When placed before a variable in an expression, `&cups` evaluates to the memory address of `cups` (type `int*`).',
        reading: [
          'How do raw pointers (`int*`) differ from references (`int&`) in C++?',
          'A reference (`int&`) must bind to a valid object at creation and can never be reseated or null. A pointer (`int*`) can hold `nullptr` (pointing at nothing) and can be reassigned to point at different variables over time. In modern C++, raw pointers are used only for non-owning observation—never for owning heap memory.',
          'Dereferencing a `nullptr` or a pointer to a destroyed local variable is undefined behavior and usually crashes immediately. Always check `if (ptr != nullptr)` before `*ptr` when null is possible.',
          'Does `*ptr = 5;` change the address stored inside `ptr`, or the value stored at that address?',
          'It changes the value stored at that address (`cups` becomes `5`). The address inside `ptr` still equals `&cups`.',
        ],
        experiment: [
          '*ptr = 5;',
          '*ptr = 8;',
          'Writing `8` through `*ptr` updates `cups` directly at its memory address, so both `cups` and `*ptr` now print `8`.',
          'Same address: 1\ncups=8, *ptr=8',
        ],
        notes: [
          ['Include `<iostream>` for `std::cout`.', 'iostream', 'included', 'Used to print the address comparison and values.', 'Remove it and `std::cout` fails to compile.'],
          ['Enter `main()`.', 'main', 'entry', 'Execution starts here.', 'All local variables live on the stack.'],
          ['Create an `int` variable `cups` holding `2`.', 'cups', '2', '`cups` sits at a fixed stack address for the rest of `main()`.', 'Change `2` to `10`—`*ptr = 5` will still overwrite it to `5`.'],
          ['Store the address of `cups` in pointer `ptr`.', 'ptr', '&cups', '`&` takes the address of `cups`; `int*` means “pointer to `int`”.', 'Initialize unused pointers to `nullptr`, never leave them uninitialized.'],
          ['Follow `ptr` and overwrite `cups` with `5`.', '*ptr', '5', 'Unary `*` dereferences the pointer to access the `int` it points to.', 'Try `*ptr += 1;` to increment `cups` through the pointer.'],
          ['Verify that `ptr` still holds the exact address of `cups`.', 'Line 1', 'Same address: 1', 'In C++, `true` prints as `1` by default (use `std::boolalpha` for `true`).', 'Reassign `ptr = nullptr;` first to see this print `0`.'],
          ['Print both `cups` and `*ptr` to show they read the same slot.', 'Output', 'Same address: 1\ncups=5, *ptr=5', 'Because `ptr` points directly at `cups`, both expressions evaluate to `5`.', 'Change `cups = 7;` right before this line to see `*ptr` become `7` too.'],
          ['End `main()`.', 'exit', '0', 'Both `cups` and `ptr` leave the stack cleanly.', 'Never return `&cups` from a function—that creates a dangling pointer!'],
        ],
      },
      {
        title: 'Heap ownership with std::unique_ptr',
        idea: 'Raw `new` and `delete` make memory leaks and double-frees painfully easy. `std::unique_ptr<T>` gives you single-owner heap memory via `std::make_unique`, and RAII frees it automatically the moment the pointer leaves scope.',
        labels: ['make_unique', 'Bump cups', 'Latte x3'],
        board: ['pointer Ticket', 'box cups=3', 'screen Latte x3'],
        steps: [
          '`std::make_unique<Ticket>("Latte", 2)` allocates one `Ticket` on the heap and wraps it in a `std::unique_ptr<Ticket>`—no raw `new` needed.',
          '`order->cups += 1;` uses the arrow operator `->` to reach fields through the smart pointer, bumping `cups` from `2` to `3`.',
          'When `main()` ends, `order`’s destructor deletes the heap `Ticket` automatically—zero memory leaks and zero `delete` calls.',
        ],
        code: `#include <iostream>
#include <memory>
#include <string>

struct Ticket {
    std::string drink;
    int cups;
};

int main() {
    auto order = std::make_unique<Ticket>("Latte", 2);
    order->cups += 1;
    std::cout << order->drink << " x" << order->cups << "\\n";
}`,
        output: 'Latte x3',
        task: 'Try writing `auto copy = order;` in `main()` to see the compiler refuse to copy a `std::unique_ptr`—enforcing single ownership at compile time!',
        question: 'Why does `auto copy = order;` fail to compile when `order` is a `std::unique_ptr<Ticket>`?',
        choices: ['`std::unique_ptr` forbids copying so only one owner ever deletes the heap object', '`auto` cannot deduce smart pointer types', '`Ticket` has a `std::string` field'],
        answer: 0,
        why: 'If two `unique_ptr`s owned the same object, both would try to `delete` it on exit (a double-free bug). Deleting the copy constructor makes single ownership a compile-time guarantee.',
        reading: [
          'Why should you prefer `std::make_unique<T>(...)` over `std::unique_ptr<T>(new T(...))`?',
          '`std::make_unique` avoids repeating the type name, eliminates raw `new` from your codebase, and is exception-safe when multiple arguments are evaluated in the same call. Even better, `std::unique_ptr` has zero runtime overhead compared to a raw pointer—same size, same speed, automatic cleanup.',
          'Only reach for heap allocation (`std::unique_ptr`) when you actually need dynamic lifetime, polymorphism, or a very large object. Plain stack values (`Ticket order{"Latte", 2};`) are even faster when an object’s lifetime fits a single scope.',
          'What does the `->` operator do on `order->cups`?',
          '`order->cups` is shorthand for `(*order).cups`—it dereferences the smart pointer and accesses the `cups` field of the heap `Ticket`.',
        ],
        experiment: [
          'order->cups += 1;',
          'order->drink = "Mocha";\n    order->cups = 4;',
          'Both `order->drink` and `order->cups` mutate the single heap `Ticket` in place through the `->` operator.',
          'Mocha x4',
        ],
        notes: [
          ['Include `<iostream>` for console output.', 'iostream', 'included', 'Provides `std::cout`.', 'Remove it and printing fails to compile.'],
          ['Include `<memory>` for `std::unique_ptr` and `std::make_unique`.', 'memory', 'included', 'All C++ smart pointers (`unique_ptr`, `shared_ptr`, `weak_ptr`) live in `<memory>`.', 'Without `<memory>`, `std::make_unique` is unknown.'],
          ['Include `<string>` for `std::string`.', 'string', 'included', 'Used for the `drink` field inside `Ticket`.', 'Needed whenever a struct holds `std::string`.'],
          ['Define a simple `Ticket` struct.', 'Ticket', 'struct', 'Struct members are `public` by default, ideal for plain data bundles.', 'C++20/23 lets `make_unique<Ticket>("Latte", 2)` initialize aggregates directly.'],
          ['Store the drink name in `Ticket`.', 'drink', 'std::string', 'Lives inside the heap-allocated `Ticket` object.', 'Destroyed automatically when `Ticket` is freed.'],
          ['Store the cup count in `Ticket`.', 'cups', 'int', 'Tracks how many cups are on this ticket.', 'Initialized to `2` by `make_unique`.'],
          ['Close the `Ticket` struct definition.', '};', 'end struct', 'Semicolon terminates the struct declaration.', 'Ready to allocate with `std::make_unique`.'],
          ['Enter `main()`.', 'main', 'entry', 'Program starts here.', 'We allocate and manage one heap `Ticket`.'],
          ['Allocate a `Ticket` on the heap owned exclusively by `order`.', 'order', 'unique_ptr<Ticket>', '`auto` deduces `std::unique_ptr<Ticket>` cleanly without repeating the type.', 'Change `2` to `5` to start with 5 cups.'],
          ['Increment `cups` on the heap `Ticket` via `->`.', 'order->cups', '3', '`->` dereferences `order` and accesses `cups` in one step.', 'Try `order->cups *= 2;` to double the order.'],
          ['Print the drink name and updated cup count.', 'Output', 'Latte x3', 'Reads both fields from the heap object through `order->`.', 'Check `order != nullptr` to verify ownership is active.'],
          ['End `main()` and free the heap `Ticket` automatically.', 'exit', 'freed', '`~unique_ptr()` calls `delete` once—no manual `delete` and no leak.', 'Zero runtime cost compared to a raw pointer.'],
        ],
      },
      {
        title: 'Transfer ownership with std::move',
        idea: 'When a barista finishes a Latte and sets it on the pickup counter, only the counter holds the cup now. `std::move` transfers a `std::unique_ptr`’s ownership to a new variable and leaves the old handle safely set to `nullptr`.',
        labels: ['Barista owns', 'Move to counter', 'barista empty: 1'],
        board: ['pointer Latte', 'pipe std::move', 'screen counter: Latte'],
        steps: [
          '`auto barista = std::make_unique<std::string>("Latte");` gives `barista` sole ownership of the heap string.',
          '`auto counter = std::move(barista);` transfers the underlying pointer to `counter` and sets `barista` to `nullptr`—zero string copying happens.',
          '`barista == nullptr` prints `1` (`true`), while `*counter` prints `Latte`, proving ownership moved cleanly.',
        ],
        code: `#include <iostream>
#include <memory>
#include <string>
#include <utility>

int main() {
    auto barista = std::make_unique<std::string>("Latte");
    auto counter = std::move(barista);
    std::cout << "barista empty: " << (barista == nullptr) << "\\n";
    std::cout << "counter holds: " << *counter << "\\n";
}`,
        output: 'barista empty: 1\ncounter holds: Latte',
        task: 'Use the Memory Lab below to compare stack value copies, `&` references, and `std::unique_ptr` moves, then try adding `barista = std::make_unique<std::string>("Tea");` after the move to reuse the empty handle.',
        question: 'After `auto counter = std::move(barista);`, what does `barista` hold?',
        choices: ['A copy of `"Latte"`', '`nullptr` (empty, no longer owning the heap object)', 'A shared reference to the same `"Latte"`'],
        answer: 1,
        why: 'Moving a `std::unique_ptr` transfers ownership to the destination and leaves the source pointer guaranteed to be `nullptr`.',
        reading: [
          'What does `std::move` actually do at runtime?',
          'Surprisingly, `std::move(barista)` does not move any bytes by itself—it is a zero-cost cast to an rvalue reference (`std::unique_ptr<std::string>&&`) that signals “you are allowed to take ownership from `barista`.” The move constructor of `counter` then copies the raw pointer and nulls out `barista` in two machine instructions.',
          'Never dereference `*barista` after moving from it! Because `barista` is now `nullptr`, dereferencing it causes undefined behavior. You can safely check `if (barista)` or assign a brand-new `unique_ptr` to it.',
          'Does moving a `std::unique_ptr<std::string>` copy the characters of `"Latte"`?',
          'No. Only the pointer address changes hands; the heap string itself never moves or copies.',
        ],
        experiment: [
          'auto barista = std::make_unique<std::string>("Latte");',
          'auto barista = std::make_unique<std::string>("Espresso");',
          'Creating `"Espresso"` on the heap and moving ownership to `counter` still leaves `barista` empty (`1`) while `counter` now holds `Espresso`.',
          'barista empty: 1\ncounter holds: Espresso',
        ],
        notes: [
          ['Include `<iostream>` for console output.', 'iostream', 'included', 'Provides `std::cout`.', 'Needed to display ownership state after the move.'],
          ['Include `<memory>` for `std::unique_ptr` and `std::make_unique`.', 'memory', 'included', 'Defines single-owner smart pointers.', 'Move semantics make `std::unique_ptr` transferable across functions.'],
          ['Include `<string>` for `std::string`.', 'string', 'included', 'We allocate a `std::string` on the heap to track ownership.', 'Works with any type `T`, including your own classes.'],
          ['Include `<utility>` for `std::move`.', 'utility', 'included', '`std::move` is declared in `<utility>`.', 'Always include `<utility>` explicitly when calling `std::move`.'],
          ['Enter `main()`.', 'main', 'entry', 'Execution starts here.', 'We create one heap string and hand it off cleanly.'],
          ['Create a `unique_ptr` owned by `barista`.', 'barista', 'owns "Latte"', '`barista` is the sole owner of the heap `"Latte"`.', 'Writing `auto counter = barista;` without `std::move` will not compile.'],
          ['Transfer ownership from `barista` to `counter`.', 'std::move', 'barista -> counter', '`counter` takes the heap pointer and `barista` becomes `nullptr`.', 'Zero bytes of `"Latte"` are copied during the transfer.'],
          ['Confirm that `barista` is now `nullptr`.', 'Line 1', 'barista empty: 1', '`barista == nullptr` is `true` (`1`), guaranteeing only one owner exists.', 'You can safely assign a new `make_unique` to `barista` afterwards.'],
          ['Dereference `counter` to print the moved string.', 'Output', 'barista empty: 1\ncounter holds: Latte', '`counter` now owns the heap `"Latte"` and will free it at the end of `main()`.', 'Never write `*barista` after moving—it is `nullptr`!'],
          ['End `main()` and free `"Latte"` via `counter`.', 'exit', 'freed', '`~unique_ptr()` on `counter` deletes `"Latte"`; `barista` is `nullptr` so it does nothing.', 'Guaranteed single delete—no double-free possible.'],
        ],
      },
    ],
  },
]
