import type { RustChapter } from './types'

export const applied: RustChapter[] = [
  {
    title: 'Collections & iterators',
    description: 'Grow a playlist, count votes and teach Rust a rule it can apply to every item in a collection.',
    lessons: [
      {
        title: 'Grow a playlist with Vec',
        idea: 'Your friends keep adding songs. A vector is an ordered list of one kind of value that can grow and shrink as the program runs.',
        labels: ['Two songs', 'Push one', 'Pop the last'],
        board: ['array Sun Sky', 'array Sun Sky Sea', 'screen Sea'],
        steps: [
          'The `vec!` macro makes a vector with two song titles. The type here is `Vec<&str>`, a list of borrowed pieces of text. We use `mut` so we can change the list.',
          '`push` adds Sea at the end. The list now has three items at positions 0, 1 and 2.',
          '`pop` removes the last item. It gives us `Some("Sea")` this time, or `None` for an empty list. After the removal, `len()` counts the two songs left.'
        ],
        code: `fn main() {
    let mut songs = vec!["Sun", "Sky"];
    songs.push("Sea");

    if let Some(last) = songs.pop() {
        println!("Removed {last}");
    }
    println!("{} left", songs.len());
}`,
        output: 'Removed Sea\n2 left',
        task: 'Push a fourth song just before the if let. Predict which song will disappear and how many will remain.',
        question: 'What does pop return on an empty vector?',
        choices: ['An empty song title', 'None', 'The number 0'],
        answer: 1, why: 'There is no last item to give back. The Option returned by pop lets you handle that case explicitly.'
      },
      {
        title: 'Count votes with a HashMap',
        idea: 'A vote box needs one running count per flavor. A hash map pairs each unique key, such as lime, with a value, such as its vote count.',
        labels: ['Read votes', 'Find lime', 'Add a vote'],
        board: ['array lime fig lime', 'record lime 1', 'record lime 2'],
        steps: [
          '`use` brings the standard library’s `HashMap` name into this file. We start with an empty map and read one vote per loop.',
          '`entry(flavor)` finds the spot for this flavor. `or_insert(0)` puts a zero there only if the flavor is new, then lends us the count for editing.',
          'The star in `*count` reaches the number through that mutable reference. We add one each time. Lime appears twice, so looking up its key gives 2.'
        ],
        code: `use std::collections::HashMap;

fn main() {
    let mut votes = HashMap::new();
    for flavor in ["lime", "fig", "lime"] {
        let count = votes.entry(flavor).or_insert(0);
        *count += 1;
    }

    if let Some(n) = votes.get("lime") {
        println!("Lime won {n} votes");
    }
}`,
        output: 'Lime won 2 votes',
        task: 'Replace both lime votes with fig. Give the if let an else block that prints "No lime votes" when the key is missing.',
        question: 'When lime appears again, what happens to its previous count?',
        choices: ['It resets to zero', 'It becomes a second lime key', 'It is reused and increased'],
        answer: 2, why: 'or_insert keeps the existing value when it finds the key. The next line increments that same value.'
      },
      {
        title: 'Count text in two ways',
        idea: 'A café sign looks four letters long. If you are saving the sign to a file, you may need a different measurement.',
        labels: ['Write café', 'Five bytes', 'Four chars'],
        board: ['page café', 'array 63 61 66 c3 a9', 'array c a f é'],
        steps: [
          'Rust stores text using a system called UTF-8. Each character value takes one to four bytes, the small units used to store data.',
          '`len()` counts bytes. The first three letters use one byte each. This é uses two, shown as c3 and a9 in base sixteen.',
          '`chars()` gives us one Unicode scalar value at a time. `count()` totals them. Here we get four. Some visible symbols, including many emoji, combine several such values.'
        ],
        code: `fn main() {
    let sign = "café";
    println!("{} bytes", sign.len());
    println!("{} chars", sign.chars().count());
}`,
        output: '5 bytes\n4 chars',
        task: 'Try "cafe" and then "🦀". Compare both measurements for each new sign.',
        question: 'Which expression measures the storage used by the text itself?',
        choices: ['sign.len()', 'sign.chars().count()', 'sign.is_empty()'],
        answer: 0, why: 'The length of a Rust string slice is its number of UTF-8 bytes. A char count describes a different unit.'
      },
      {
        title: 'Capture a bonus in a closure',
        idea: 'Every player earns the same bonus this round. A closure is a little function that can use values from the place where you create it.',
        labels: ['Bonus', 'Add three', 'New scores'],
        board: ['box 3', 'machine +3', 'array 8 11'],
        steps: [
          'Set `bonus` to 3 before creating the closure. The closure can read this nearby value. Rust calls this capturing a variable.',
          'The bars in `|score|` name the input. The expression after them adds the captured bonus. We store this rule in `reward`.',
          'Call `reward` with 5 and then 8. Both calls read the same bonus. Rust infers the type of score from how we use the closure.'
        ],
        code: `fn main() {
    let bonus = 3;
    let reward = |score| score + bonus;

    println!("{}", reward(5));
    println!("{}", reward(8));
}`,
        output: '8\n11',
        task: 'Make the rule double the score before adding the bonus. Check both players’ results.',
        question: 'Which value does reward capture from its surroundings?',
        choices: ['score', 'bonus', 'The first answer'],
        answer: 1, why: 'The caller supplies score between the parentheses. The closure reads bonus from outside its own body.'
      },
      {
        title: 'Filter and transform a list',
        idea: 'At the arcade, scores of five or more earn double tickets. An iterator offers items one at a time, so you can describe each step of the rule.',
        labels: ['Scores', 'Keep 5 or more', 'Double each'],
        board: ['array 3 5 8', 'array 5 8', 'array 10 16'],
        steps: [
          '`into_iter()` takes the vector and offers its scores by value. `filter` tests a reference to each one. We use `*score` to read the number and keep 5 and 8.',
          '`map` applies a closure to each surviving score. Here it receives the number itself. Together filter and map describe work that waits for someone to request items.',
          '`collect()` requests the results and builds a new collection. `Vec<i32>` tells it to make a vector of integers. The `:?` in the print format shows the whole list for inspection.'
        ],
        code: `fn main() {
    let scores = vec![3, 5, 8];
    let tickets: Vec<i32> = scores
        .into_iter()
        .filter(|score| *score >= 5)
        .map(|score| score * 2)
        .collect();

    println!("{tickets:?}");
}`,
        output: '[10, 16]',
        task: 'Switch the map and filter lines. The score of 3 now reaches the test as 6. Which ticket amounts print?',
        question: 'Which call asks this chain for all its results?',
        choices: ['filter()', 'map()', 'collect()'],
        answer: 2, why: 'The filter and map steps wait for a request. Collect drives the iterator until it runs out of items.'
      }
    ]
  },
  {
    title: 'Generics & traits',
    description: 'Reuse an idea across types, ask for specific abilities and follow a borrowed value back to its owner.',
    lessons: [
      {
        title: 'Swap any matching pair',
        idea: 'You can swap two numbers or two names with exactly the same instructions. A generic function leaves a spot for a type to be chosen at each call.',
        labels: ['One rule', 'Numbers', 'Names'],
        board: ['swap T T', 'swap 4 9', 'swap Bo Jo'],
        steps: [
          'The `<T>` after the function name introduces a type parameter. Imagine writing a type in every spot marked T. Within one call, all those spots must agree.',
          'The first call uses two integers. The return type `(T, T)` describes a tuple, a pair here. Returning `(b, a)` puts the second value first.',
          'The next call uses two pieces of text. Rust checks the same rule with this new type. Swapping only moves the values, so we never need to copy them.'
        ],
        code: `fn flip<T>(a: T, b: T) -> (T, T) {
    (b, a)
}

fn main() {
    println!("{:?}", flip(4, 9));
    println!("{:?}", flip("Bo", "Jo"));
}`,
        output: '(9, 4)\n("Jo", "Bo")',
        task: 'Call flip with true and false. Then try a number and a word together. Read which input Rust expected to match the first one.',
        question: 'Why can flip accept two names after accepting two numbers?',
        choices: ['Each call can choose a new T', 'T changes type halfway through a call', 'Rust converts the names into numbers'],
        answer: 0, why: 'The two arguments to any one call must have the same type. Different calls can use different types.'
      },
      {
        title: 'Give a parcel a type',
        idea: 'A parcel has a destination and some contents. A generic struct lets us reuse this layout while specifying what kind of item each parcel carries.',
        labels: ['Parcel', 'A book', 'A number'],
        board: ['record id T', 'record 1 Book', 'record 2 42'],
        steps: [
          '`Parcel<T>` declares a struct with a flexible type for its item. Its destination identifier, `id`, always uses the unsigned integer type `u32`.',
          'For the first parcel, the word Book lets Rust infer `Parcel<&str>`. You can still access the two fields with a dot.',
          'The second parcel uses `Parcel<i32>`. This annotation requires an integer in the item field. Both parcels can exist at once with their own types.'
        ],
        code: `struct Parcel<T> {
    id: u32,
    item: T,
}

fn main() {
    let gift = Parcel { id: 1, item: "Book" };
    let clue: Parcel<i32> = Parcel { id: 2, item: 42 };
    println!("{} carries {}", gift.id, gift.item);
    println!("{} carries {}", clue.id, clue.item);
}`,
        output: '1 carries Book\n2 carries 42',
        task: 'Make a third parcel with a true or false value. Try the type Parcel<bool> and print its two fields.',
        question: 'In Parcel<bool>, which field must contain a boolean?',
        choices: ['id', 'Both fields', 'item'],
        answer: 2, why: 'Only item uses the type parameter T. The declaration fixes id as u32 for every parcel.'
      },
      {
        title: 'Teach instruments a trait',
        idea: 'A drum and a bell make different sounds. A trait gives them a common ability so a musician can ask either one to play.',
        labels: ['Ask for sound', 'Drum', 'Bell'],
        board: ['page sound', 'screen boom', 'screen ding'],
        steps: [
          'The `Sound` trait states what a type must provide. Here it needs a method called `sound` that borrows the instrument through `&self` and returns text.',
          '`struct Drum;` creates a type with no fields. Its `impl Sound for Drum` block supplies the method body that returns boom.',
          'Bell implements the same trait with a different body. Calling `.sound()` on each instrument runs the matching implementation.'
        ],
        code: `trait Sound {
    fn sound(&self) -> &str;
}

struct Drum;
struct Bell;

impl Sound for Drum {
    fn sound(&self) -> &str { "boom" }
}

impl Sound for Bell {
    fn sound(&self) -> &str { "ding" }
}

fn main() {
    println!("{} {}", Drum.sound(), Bell.sound());
}`,
        output: 'boom ding',
        task: 'Create a Whistle type with no fields. Implement Sound for it and add its sound to the line of music.',
        question: 'What do Drum and Bell agree on?',
        choices: ['The text they return', 'The method name, inputs and return type', 'The number of times they play'],
        answer: 1, why: 'The trait declares the method signature. Each type supplies its own instructions for making a sound.'
      },
      {
        title: 'Require a printable value',
        idea: 'A label maker can accept many types, but it needs a way to turn each one into readable text. A trait bound states that requirement.',
        labels: ['Bring a value', 'Can it display?', 'Print a tag'],
        board: ['box 7', 'test Display?', 'screen Tag 7'],
        steps: [
          '`Display` is the standard trait used by an empty pair of formatting braces. We bring its name into scope with `use std::fmt::Display`.',
          'Read `T: Display` as “T must implement Display.” That promise lets the compiler check the print instruction for every type we allow.',
          'Integers and text both meet the requirement. A vector of numbers can be printed with debug formatting, but it lacks Display, so it cannot be passed to this version of tag.'
        ],
        code: `use std::fmt::Display;

fn tag<T: Display>(item: T) {
    println!("Tag {item}");
}

fn main() {
    tag(7);
    tag("Moon");
}`,
        output: 'Tag 7\nTag Moon',
        task: 'Try tag(vec![1, 2]). Read the compiler message, then replace the vector with a boolean and run it again.',
        question: 'What would happen if we removed the Display bound and kept the same print instruction?',
        choices: ['The function would fail to compile', 'Rust would print every value as zero', 'The function would accept only numbers'],
        answer: 0, why: 'Rust checks the generic function itself. Without the bound it cannot guarantee that all possible inputs support this format.'
      },
      {
        title: 'Link borrows with a lifetime',
        idea: 'A function chooses one of two borrowed trail names. How long can its caller keep using the answer? A lifetime describes how long a reference remains valid.',
        labels: ['Two owners', 'Pick a trail', 'Borrow Hill'],
        board: ['array Lake Hill', 'test sunny?', 'pointer Hill'],
        steps: [
          'The two String values in main own their text. We lend both names to the function. It returns a slice pointing into one of them without copying the letters.',
          "Read `'a` as “lifetime a.” Both input references and the output share that label. The caller must be able to borrow both names for the time it uses the answer.",
          'With sunny set to true we get Hill. The label describes the link between the borrows. It cannot keep a String alive after its owner drops it.'
        ],
        code: `fn trail<'a>(lake: &'a str, hill: &'a str, sunny: bool) -> &'a str {
    if sunny { hill } else { lake }
}

fn main() {
    let a = String::from("Lake");
    let b = String::from("Hill");
    let choice = trail(&a, &b, true);
    println!("{choice}");
}`,
        output: 'Hill',
        task: 'Try false to choose the lake. Then insert drop(b) before the print. Why must both possible sources still be available at that point?',
        question: "What does the shared `'a` tell Rust here?",
        choices: ['Both names have equal length', 'The function copies both names', 'Both borrows must cover the use of the result'],
        answer: 2, why: 'The caller can rely on either borrowed input being valid while it uses the result. The function signature leaves the choice of trail open.'
      }
    ]
  },
  {
    title: 'Bigger programs',
    description: 'Organize and check your code, put data behind a pointer and let workers send messages to each other.',
    lessons: [
      {
        title: 'Give a shop its own module',
        idea: 'A bakery can share a price calculator while keeping its recipe private. A module groups related names and controls what other code can reach.',
        labels: ['Bakery', 'Price per bun', 'Pay for three'],
        board: ['folder bakery', 'lock 2', 'math 3 × 2'],
        steps: [
          'The braces after `mod bakery` enclose a module. We give it a constant for the price and a function that computes a bill.',
          'The function can read `PRICE` because both live in the module. The constant is private by default. Code in main, outside the bakery, cannot read it directly.',
          'The word `pub` makes total public. The path `bakery::total` tells Rust where to find it. The caller supplies three buns and gets back a bill of six coins.'
        ],
        code: `mod bakery {
    const PRICE: u32 = 2;

    pub fn total(buns: u32) -> u32 {
        PRICE * buns
    }
}

fn main() {
    let coins = bakery::total(3);
    println!("Pay {coins} coins");
}`,
        output: 'Pay 6 coins',
        task: 'Try printing bakery::PRICE from main. Read the compiler message, then remove that line and change the price inside the bakery.',
        question: 'What lets main call the total function?',
        choices: ['Its name is lowercase', 'It returns a number', 'It is marked pub in a module main can reach'],
        answer: 2, why: 'The module is visible to main and pub exposes the function. The private price can still change without changing how customers call total.'
      },
      {
        title: 'Test the edge of a discount',
        idea: 'Customers get a discount starting at ten tickets. A one-character mistake in a comparison could overcharge every customer buying exactly ten.',
        labels: ['Nine tickets', 'Ten tickets', 'Both pass'],
        board: ['test 9 ≥ 10', 'test 10 ≥ 10', 'check'],
        steps: [
          'Pick two examples with known answers. Nine tickets should miss the discount. Ten should qualify. These numbers sit on opposite sides of the rule.',
          'Each `assert_eq!` compares the actual answer with the expected one. A mismatch stops this run with a message showing both values. A passing check stays quiet.',
          'Here main calls the checks so Run can show them. The final print is reached only if both pass. In a Cargo project you can mark a check function with `#[test]` and run it with `cargo test`.'
        ],
        code: `fn discount(tickets: u32) -> bool {
    tickets >= 10
}

fn main() {
    assert_eq!(discount(9), false);
    assert_eq!(discount(10), true);
    println!("Both checks passed");
}`,
        output: 'Both checks passed',
        task: 'Change >= to > and run again. Find the failing comparison. Restore the rule and add a third check for eleven tickets.',
        question: 'Which input catches a change from >= 10 to > 10?',
        choices: ['10', '9', '11'],
        answer: 0, why: 'The two comparisons disagree only at ten. Checking a value exactly at a boundary catches a mistake that nearby examples can miss.'
      },
      {
        title: 'Nest a box inside a box',
        idea: 'A parcel can contain a gift or another parcel. Rust needs to know how much room one parcel takes, even before you decide how many layers to wrap.',
        labels: ['Gift', 'Wrap once', 'Wrap twice'],
        board: ['box Kite', 'nested Kite', 'stack Kite Box Box'],
        steps: [
          'The enum has two possibilities. Gift holds a name. Wrap holds the next parcel. Storing another Parcel directly inside Wrap would make its required size depend on itself forever.',
          '`Box::new` puts a parcel in a separate area of memory called the heap. A Box owns that value through a pointer of known size. Each wrapper now has a size Rust can calculate.',
          'The loop follows one pointer per turn. The star in `*inner` moves the next parcel out of its Box. Reaching a Gift prints its name and ends the loop.'
        ],
        code: `enum Parcel {
    Gift(String),
    Wrap(Box<Parcel>),
}

fn main() {
    let gift = Parcel::Gift(String::from("Kite"));
    let once = Parcel::Wrap(Box::new(gift));
    let mut parcel = Parcel::Wrap(Box::new(once));

    loop {
        match parcel {
            Parcel::Wrap(inner) => parcel = *inner,
            Parcel::Gift(name) => {
                println!("Found a {name}!");
                break;
            }
        }
    }
}`,
        output: 'Found a Kite!',
        task: 'Print "Unwrap" inside the Wrap arm before assigning the next parcel. Use braces to group the two instructions. How many times does the message appear?',
        question: 'What does each Wrap store directly?',
        choices: ['Every layer of the gift', 'A Box pointing to the next parcel', 'The number of layers left'],
        answer: 1, why: 'Each Box owns one parcel on the heap. Its pointer takes a predictable amount of space even when that parcel has another layer.'
      },
      {
        title: 'Give a worker its own thread',
        idea: 'Two people can count separate stacks of tickets and combine their results. A thread is a sequence of instructions that can make progress alongside another one.',
        labels: ['Split tickets', 'Count apart', 'Combine'],
        board: ['array 3 4 5', 'parallel count', 'math 7 + 5'],
        steps: [
          '`thread::spawn` starts a worker and gives main a handle to it. The empty bars in `move ||` introduce a closure with no inputs. It takes ownership of the vector.',
          'The worker adds 3 and 4 while main handles a separate stack of 5. The system chooses which thread runs first. Neither thread needs to change the other’s tickets.',
          '`join()` waits for the worker to finish and returns a Result. A successful worker gives us its total. If it panics, expect stops main with our message. Only main prints the combined count.'
        ],
        code: `use std::thread;

fn main() {
    let stacks = vec![3, 4];
    let worker = thread::spawn(move || {
        let mut sum = 0;
        for tickets in stacks {
            sum += tickets;
        }
        sum
    });

    let my_stack = 5;
    let other = worker.join().expect("Worker failed");
    println!("{} tickets", my_stack + other);
}`,
        output: '12 tickets',
        task: 'Put another stack of 8 in the vector. Predict the worker’s total and the combined total before you run it.',
        question: 'What makes main wait for the worker’s result?',
        choices: ['move', 'thread::spawn', 'worker.join()'],
        answer: 2, why: 'Spawn starts the work. Join waits for it to finish, so main has the count before it adds the two results.'
      },
      {
        title: 'Send a message through a channel',
        idea: 'A kitchen sends an order to a server when the food is ready. A channel gives each side one end of a route for moving values between threads.',
        labels: ['Kitchen', 'Send soup', 'Serve'],
        board: ['cup', 'pipe Soup', 'screen Soup ready'],
        steps: [
          '`mpsc::channel()` returns a pair. The sender can put messages into the channel. The receiver takes them out. The letters mpsc stand for multiple producers and a single consumer.',
          'The worker owns the sender. Calling `send` hands over the String. If the receiver has already gone away, send returns an error. Here we expect the server to stay.',
          'The receiver waits in `recv()` until a message arrives or all senders disconnect. We print the dish and join the worker so it has finished before main exits.'
        ],
        code: `use std::sync::mpsc;
use std::thread;

fn main() {
    let (sender, receiver) = mpsc::channel();
    let cook = thread::spawn(move || {
        let dish = String::from("Soup");
        sender.send(dish).expect("Server left");
    });

    let meal = receiver.recv().expect("Kitchen closed");
    println!("{meal} ready");
    cook.join().expect("Cook failed");
}`,
        output: 'Soup ready',
        task: 'Send a second String containing "Bread" from the same worker. Add another receive and print before the join. Which dish comes first?',
        question: 'Why can’t the cook use dish after passing it to send?',
        choices: ['Sending moves the String', 'All threads lose access to text', 'Printing deletes the message'],
        answer: 0, why: 'The sender hands ownership of the String to the channel. On success the receiver can take ownership of that same value.'
      }
    ]
  },
  {
    title: 'Five little projects',
    description: 'Combine familiar Rust tools to make a receipt, a streak tracker, a checklist, a weather reader and a lending desk.',
    lessons: [
      {
        title: 'Print a snack stand receipt',
        idea: 'A snack stand needs an itemized bill. Store each order as a name, a quantity and a price in whole coins. Then let one loop handle every line.',
        labels: ['Read an order', 'Multiply', 'Add to bill'],
        board: ['record Tea 2', 'math 2 × 3', 'screen Total 10'],
        steps: [
          'Each tuple keeps three related values together. The first customer order asks for two teas at three coins each. The next asks for one bun at four coins.',
          'The pattern `(name, count, price)` unpacks each tuple into three local names. Multiply the quantity by the unit price to find the cost of that line.',
          'Add each cost to a running total. Printing inside the loop gives us a line for each snack. The final print outside the loop shows the bill once.'
        ],
        code: `fn main() {
    let orders = [("Tea", 2, 3), ("Bun", 1, 4)];
    let mut total = 0;

    for (name, count, price) in orders {
        let cost = count * price;
        println!("{count} x {name} = {cost}");
        total += cost;
    }
    println!("Total {total}");
}`,
        output: '2 x Tea = 6\n1 x Bun = 4\nTotal 10',
        task: 'Add three apples at two coins each. Print the change due from a payment of twenty coins.',
        question: 'Where should the running total start at zero?',
        choices: ['Inside each pass of the loop', 'Once before the loop', 'After printing the receipt'],
        answer: 1, why: 'Starting once keeps all the earlier costs. Resetting the total inside the loop would lose the previous orders.'
      },
      {
        title: 'Track a reading streak',
        idea: 'How many days in a row did you read? Keep a count for the current run of days and a separate record for the longest run so far.',
        labels: ['Two days', 'Take a break', 'New record'],
        board: ['loop 1 2', 'box 0', 'screen Best 3'],
        steps: [
          'Each true means you read that day. When the first two days are true, current climbs to two. Best grows whenever current beats it.',
          'A missed day resets current to zero. Leave best alone so it remembers the earlier run. The next reading day starts a fresh streak.',
          'Three more reading days raise the record to three. The last missed day changes current again. The function returns best so the record survives the break.'
        ],
        code: `fn longest(days: &[bool]) -> usize {
    let mut current = 0;
    let mut best = 0;
    for &read in days {
        if read {
            current += 1;
            if current > best {
                best = current;
            }
        } else {
            current = 0;
        }
    }
    best
}

fn main() {
    let week = [true, true, false, true, true, true, false];
    println!("Best {} days", longest(&week));
}`,
        output: 'Best 3 days',
        task: 'Replace the first missed day with true. Then call longest with &[] to see how the tracker handles an empty calendar.',
        question: 'Why keep best when we already have current?',
        choices: ['Today might end a streak that set a record', 'Best counts all the missed days', 'The loop must run twice'],
        answer: 0, why: 'At the end of this week current is zero. Best still remembers the three consecutive reading days.'
      },
      {
        title: 'Make a packing checklist',
        idea: 'You have packed a hat and still need a map. A useful checklist should remember each item’s status and show only what is left.',
        labels: ['Make a list', 'Pack the hat', 'Still needed'],
        board: ['array Hat Map', 'check', 'screen Map'],
        steps: [
          'Each Item stores a name it owns and a boolean that says whether it is packed. Both items start with packed set to false.',
          'The list is mutable. Position zero holds the hat, so assigning true to `bag[0].packed` checks off the hat without replacing its name.',
          'Borrow the list in a loop. The exclamation mark flips the boolean. Only items whose packed field is false reach the print instruction.'
        ],
        code: `struct Item {
    name: String,
    packed: bool,
}

fn main() {
    let mut bag = vec![
        Item { name: String::from("Hat"), packed: false },
        Item { name: String::from("Map"), packed: false },
    ];
    bag[0].packed = true;

    for item in &bag {
        if !item.packed {
            println!("Pack {}", item.name);
        }
    }
}`,
        output: 'Pack Map',
        task: 'Add a bottle to the list. Mark the map as packed too. Run the program and check that only the bottle remains.',
        question: 'What does !item.packed mean when packed is false?',
        choices: ['The item is removed', 'The field changes permanently', 'The condition evaluates to true'],
        answer: 2, why: 'The exclamation mark computes the opposite boolean. The stored field keeps its original value.'
      },
      {
        title: 'Read a noisy weather report',
        idea: 'A thermometer sends one reading per hour as text. Sometimes a reading goes missing. Build a report that adds up the valid temperatures and counts the gaps.',
        labels: ['Read text', 'Skip a gap', 'Find the mean'],
        board: ['array 18 ? 22', 'skip ?', 'math 40 ÷ 2'],
        steps: [
          'Split the report at whitespace. Each piece is still text. The type in `parse::<f64>()` asks Rust to try turning each piece into a floating-point number.',
          'Match both possible outcomes. A valid number contributes to both sum and count. A question mark fails to parse and increases only the missing count.',
          'With no valid readings there is no average to report. Otherwise divide by the valid count converted to a floating-point number. The format `{mean:.1}` shows one digit after the decimal point.'
        ],
        code: `fn main() {
    let report = "18 ? 22";
    let mut sum = 0.0;
    let mut count = 0;
    let mut missing = 0;

    for part in report.split_whitespace() {
        match part.parse::<f64>() {
            Ok(value) => {
                sum += value;
                count += 1;
            }
            Err(_) => missing += 1,
        }
    }

    if count == 0 {
        println!("No readings");
    } else {
        let mean = sum / count as f64;
        println!("Average {mean:.1}");
    }
    println!("Missing {missing}");
}`,
        output: 'Average 20.0\nMissing 1',
        task: 'Try a report containing only question marks. Then add 15.5 and 17.5 and check the mean.',
        question: 'Why does the original program divide by two?',
        choices: ['There are two digits in 18', 'Only two readings parsed as numbers', 'The question mark counts as zero'],
        answer: 1, why: 'The question mark did not supply a temperature. Including it in the divisor would pull the average down.'
      },
      {
        title: 'Run a library lending desk',
        idea: 'A reader asks to borrow a book. The desk needs to find the title, check whether the book is available and update the record for the next reader.',
        labels: ['Find Moon', 'Lend it', 'Check again'],
        board: ['record Moon true', 'record Moon false', 'screen On loan'],
        steps: [
          'Start with a map from titles to booleans. True means a book is available. The desk borrows the whole map mutably so its changes carry over to the next request.',
          '`get_mut` returns an optional mutable reference. None means the title is unknown. For an existing title, the extra test after `if` checks whether the book is available.',
          'On the first request we write false through the reference and approve the loan. The next request finds the same book already on loan. The replies are string literals that last the whole program, so their type is `&\'static str`.'
        ],
        code: `use std::collections::HashMap;

fn lend(books: &mut HashMap<String, bool>, title: &str) -> &'static str {
    match books.get_mut(title) {
        None => "Unknown title",
        Some(free) if *free => {
            *free = false;
            "Enjoy!"
        }
        Some(_) => "On loan",
    }
}

fn main() {
    let mut books = HashMap::new();
    books.insert(String::from("Moon"), true);

    for title in ["Moon", "Moon", "Sun"] {
        let reply = lend(&mut books, title);
        println!("{title} - {reply}");
    }
}`,
        output: 'Moon - Enjoy!\nMoon - On loan\nSun - Unknown title',
        task: 'Add Sun to the map. After the loop, return Moon by setting its value back to true. Ask to borrow Moon again and print the response.',
        question: 'Why does the second reader get a different reply for Moon?',
        choices: ['The first loan changed the stored value', 'The first loan removed Moon', 'The second request uses a new map'],
        answer: 0, why: 'Both requests use the same map. The first call writes false into the record, so the next call finds a known title that is unavailable.'
      }
    ]
  }
]
