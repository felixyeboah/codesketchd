import type { RustChapter } from './types'

export const core: RustChapter[] = [
  {
    title: 'Ownership and moves',
    description: 'Design tickets for a seaside fair. Follow who owns each ticket, when to make a copy and how Rust cleans up.',
    lessons: [
      {
        title: 'A String of your own',
        idea: 'The printer needs a ticket that can grow as you add details. A `String` owns the space that holds its text. Here the variable `ticket` owns that String.',
        labels: ['Start with “Pier”', 'Make a String', 'Add the seat'],
        board: ['page Pier', 'box Pier', 'screen Pier 4'],
        steps: [
          'The quoted words in your program are called a string literal. The text “Pier” is already in the program when it starts.',
          '`String::from("Pier")` copies that text into storage the new String manages. The double colon picks the function `from` that belongs to the String type.',
          '`mut` gives us permission to change the ticket. The method `push_str` adds text at the end. Even the space before 4 is part of the text we add.'
        ],
        code: `fn main() {
    let mut ticket = String::from("Pier");
    ticket.push_str(" 4");
    println!("{ticket}");
}`,
        output: 'Pier 4',
        task: 'Add a second call to `ticket.push_str` before printing. Make the ticket say “Pier 4 VIP”.',
        question: 'What happens if you remove mut and keep the call to push_str?',
        choices: ['Rust prints Pier', 'The compiler rejects the change', 'The ticket changes to 4'],
        answer: 1,
        why: 'Adding text changes the String. Rust requires permission to change it, and here that permission comes from `let mut`.'
      },
      {
        title: 'Hand over the ticket',
        idea: 'Imagine passing your only ticket from the ticket desk to a guest. Rust calls this transfer a move. The guest gets the same ticket, and the desk can no longer use it.',
        labels: ['Desk owns it', 'Move the ticket', 'Guest owns it'],
        board: ['box A7', 'pipe A7', 'box A7'],
        steps: [
          'At first, `desk` owns a String containing A7. The owner is responsible for cleaning up the String’s storage when the ticket is finished with.',
          '`let guest = desk` transfers ownership. The characters stay in the same storage. Rust now treats the name `desk` as empty until it gets a new value.',
          'The guest can show the ticket. If we try to use the old name as well, Rust spots the problem before the program runs. Only one owner needs to clean up.'
        ],
        code: `fn main() {
    let desk = String::from("A7");
    let guest = desk;
    println!("Seat {guest}");
}`,
        output: 'Seat A7',
        task: 'Change `{guest}` to `{desk}` and run. Find “moved value” in the error. Move that print line above the handover, then print the guest’s ticket below it.',
        question: 'Right after let guest = desk, which name owns the String?',
        choices: ['guest', 'desk', 'Both names'],
        answer: 0,
        why: 'Assignment moves a String. The name on the receiving side of the equals sign becomes its new owner.'
      },
      {
        title: 'Copy a number, clone a sign',
        idea: 'Two booths need the same price and slightly different signs. Integers are easy to duplicate. Making a second independent String takes an explicit step.',
        labels: ['Two prices', 'Clone “Tea”', 'Edit one sign'],
        board: ['array 3 3', 'array Tea Tea', 'screen Tea!'],
        steps: [
          'An integer has a property called `Copy`. Assigning `price` to `other_price` automatically makes a copy. Both variables still work.',
          'A String owns a separate area of memory for its text. Calling `sign.clone()` makes an independent String with a copy of those letters.',
          'Only `other` is mutable. Adding an exclamation mark to it leaves the first sign alone. Check the two lines of output.'
        ],
        code: `fn main() {
    let price = 3;
    let other_price = price;
    let sign = String::from("Tea");
    let mut other = sign.clone();
    other.push_str("!");
    println!("{sign} {price}");
    println!("{other} {other_price}");
}`,
        output: 'Tea 3\nTea! 3',
        task: 'Replace `"!"` with `" with ice"`. Predict which line changes. Then try removing `.clone()` and find the use of the moved value.',
        question: 'Which step lets us edit the second sign and keep the first?',
        choices: ['Printing both signs', 'Writing mut by itself', 'Calling sign.clone()'],
        answer: 2,
        why: 'Cloning this String makes independent storage. The word `mut` lets us edit the new copy.'
      },
      {
        title: 'When a name goes out of scope',
        idea: 'A special stamp is available only inside a booth. A block of code works much the same way. The part of the program where a name is available is its scope.',
        labels: ['Open the fair', 'Inside the booth', 'Leave the booth'],
        board: ['folder Fair', 'nested VIP', 'skip VIP'],
        steps: [
          'The name `fair` belongs to the outer block, the body of `main`. Code inside a smaller block can still use that name.',
          'The inner pair of braces creates a new block. Its local variable `stamp` owns a String. For this print call, both names are in scope.',
          'At the inner closing brace the stamp still owns its String, so Rust drops it and releases its storage. The outer String lasts until the end of `main`.'
        ],
        code: `fn main() {
    let fair = String::from("Pier");
    {
        let stamp = String::from("VIP");
        println!("{fair} {stamp}");
    }
    println!("{fair}");
}`,
        output: 'Pier VIP\nPier',
        task: 'Add `{stamp}` to the last print call. After reading the error, move the line that creates the stamp above the inner opening brace. Run again.',
        question: 'In the original example, when is the VIP String dropped?',
        choices: ['At the inner closing brace', 'As soon as it is printed', 'Before the first print call'],
        answer: 0,
        why: 'The inner block owns the local variable. Formatting the String for printing leaves it with that variable until the block ends.'
      },
      {
        title: 'Send a ticket through a function',
        idea: 'A stamping machine takes a ticket, adds a star and hands the ticket back. Watch the String move into a function and then out again.',
        labels: ['Send A7', 'Stamp the ticket', 'Get A7* back'],
        board: ['box A7', 'machine + *', 'box A7*'],
        steps: [
          'The input type in `stamp` is `String`. Calling `stamp(ticket)` moves the String from `ticket` to the parameter named `pass`.',
          'The parameter is mutable, so the machine can add a star. The arrow `-> String` promises the caller a String when the function finishes.',
          'The final expression `pass` has no semicolon. It returns the String to the caller. Now `ready` owns the stamped ticket.'
        ],
        code: `fn stamp(mut pass: String) -> String {
    pass.push_str("*");
    pass
}

fn main() {
    let ticket = String::from("A7");
    let ready = stamp(ticket);
    println!("{ready}");
}`,
        output: 'A7*',
        task: 'Send the ticket through twice by changing `stamp(ticket)` to `stamp(stamp(ticket))`. Follow the inner call first.',
        question: 'Which expression hands the stamped ticket back to main?',
        choices: ['pass.push_str("*")', 'The final pass', 'String::from("A7")'],
        answer: 1,
        why: 'The last expression is the return value. Moving it back lets the caller keep using the String after the function ends.'
      }
    ]
  },
  {
    title: 'Borrowing and slices',
    description: 'Let a friend inspect a ticket, edit a shared sign and borrow just the part of a list or message you need.',
    lessons: [
      {
        title: 'Look without taking ownership',
        idea: 'A helper needs to check how much space your ticket text uses. You can lend the helper access while keeping the ticket. Rust calls this borrowing.',
        labels: ['Own A72', 'Lend a reference', 'Still yours'],
        board: ['box A72', 'pointer A72', 'screen A72'],
        steps: [
          'The String belongs to `ticket`. Writing `&ticket` creates a reference, a way to reach the String while its owner keeps it.',
          'The parameter type `&String` says the helper takes a shared reference. It can read the text. The method `len()` counts bytes, the small units used to store the text.',
          'The returned count has type `usize`, a whole number Rust often uses for sizes and positions. All three symbols here take one byte each. We can print the original ticket too.'
        ],
        code: `fn size(pass: &String) -> usize {
    pass.len()
}

fn main() {
    let ticket = String::from("A72");
    let bytes = size(&ticket);
    println!("{ticket} uses {bytes} bytes");
}`,
        output: 'A72 uses 3 bytes',
        task: 'Try a ticket that says `"café"`. It has four letters. What byte count does the helper return?',
        question: 'Who owns the ticket while size is reading it?',
        choices: ['The helper', 'Both the helper and ticket', 'The ticket variable in main'],
        answer: 2,
        why: 'The helper receives a shared reference. The original variable keeps ownership throughout the call.'
      },
      {
        title: 'Borrow permission to edit',
        idea: 'The ticket needs a stamp. This time the helper can edit it in place using a mutable reference. The owner keeps the ticket throughout.',
        labels: ['Editable ticket', 'Lend &mut', 'See the stamp'],
        board: ['box B2', 'pointer B2', 'screen B2*'],
        steps: [
          'The owner declares `let mut ticket`. This permits changes to the String and lets the owner lend exclusive access.',
          'At the call, `&mut ticket` creates a mutable reference. The parameter type `&mut String` tells the helper it may change the borrowed String.',
          'The helper adds the star directly to the original ticket. Once the call finishes, the owner prints the updated value. There is no String to return.'
        ],
        code: `fn stamp(pass: &mut String) {
    pass.push_str("*");
}

fn main() {
    let mut ticket = String::from("B2");
    stamp(&mut ticket);
    println!("{ticket}");
}`,
        output: 'B2*',
        task: 'Call `stamp(&mut ticket)` a second time before printing. Now try changing both `&mut` references to shared references and inspect the error.',
        question: 'What should the caller pass so the helper can edit the original?',
        choices: ['&mut ticket', '&ticket', 'ticket.clone()'],
        answer: 0,
        why: 'A mutable reference lets the helper write to the original String while its owner waits.'
      },
      {
        title: 'Many readers or one writer',
        idea: 'Two people can read a notice together. To change the notice, wait until both have finished. Rust checks where each reference is still in use.',
        labels: ['Two readers', 'Last read', 'One writer'],
        board: ['parallel read', 'screen Open', 'lock edit'],
        steps: [
          'The two shared references `a` and `b` can overlap. Both are reading the same String.',
          'After the first print call, neither reference is used again. Rust can end their borrows here, even though the block continues.',
          'The mutable reference `pen` now has exclusive access. A later read through `a` or `b` would stretch a shared borrow across the edit, which the compiler rejects.'
        ],
        code: `fn main() {
    let mut sign = String::from("Open");
    let a = &sign;
    let b = &sign;
    println!("{a} / {b}");
    let pen = &mut sign;
    pen.push_str(" now");
    println!("{sign}");
}`,
        output: 'Open / Open\nOpen now',
        task: 'Print `{a}` instead of `{sign}` on the last line. Read the compiler’s clues about the two borrows, then switch back to `{sign}`.',
        question: 'What lets the mutable borrow begin here?',
        choices: ['The text is short', 'Both readers have finished', 'The variables have different names'],
        answer: 1,
        why: 'The shared borrows end after their last use. The writer can then borrow the same String exclusively.'
      },
      {
        title: 'Borrow a window into an array',
        idea: 'A ride has four seats. The operator wants to check the two in the middle. A slice gives a view of a continuous part of an array.',
        labels: ['Four seats', 'Take 1..3', 'Read the pair'],
        board: ['array 6 7 8 9', 'window 6 7 8 9', 'array 7 8'],
        steps: [
          'The array holds seat numbers 6, 7, 8 and 9. Their positions start at zero, so seat 7 lives at position 1.',
          'In `&seats[1..3]`, start at position 1 and stop just before position 3. The type `&[u32]` describes a borrowed slice of unsigned whole numbers.',
          'Inside the slice, positions start at zero again. That makes `pair[0]` the first borrowed seat, 7. The array still owns all four numbers.'
        ],
        code: `fn main() {
    let seats = [6, 7, 8, 9];
    let pair: &[u32] = &seats[1..3];
    println!("{} and {}", pair[0], pair[1]);
}`,
        output: '7 and 8',
        task: 'Change the range to `2..4` for the last two seats. Then try `..2` for the first two.',
        question: 'Which positions in the original array does 1..3 include?',
        choices: ['1 and 3', '1, 2 and 3', '1 and 2'],
        answer: 2,
        why: 'Two dots include the start and exclude the end. The original positions 1 and 2 become positions 0 and 1 in the slice.'
      },
      {
        title: 'Cut a word from a sign',
        idea: 'A string slice, written `&str`, lets you borrow text. It can point into a String you own, or to text written directly in the program.',
        labels: ['Read the sign', 'First 5 bytes', 'Print a badge'],
        board: ['page Café Pier', 'array C a f é', 'screen Café'],
        steps: [
          'Rust stores text using UTF-8, a way to represent characters with bytes. In “Café”, C, a and f take one byte each. The é here takes two.',
          'Text ranges use byte positions. The range `..5` includes the complete é. Stopping at 4 would cut through it and make this program stop with a panic, a runtime error.',
          'A parameter of type `&str` accepts the borrowed word and also the literal `"Pier"`. Both calls read text without making another String.'
        ],
        code: `fn badge(word: &str) {
    println!("[{word}]");
}

fn main() {
    let sign = String::from("Café Pier");
    badge(&sign[..5]);
    badge("Pier");
}`,
        output: '[Café]\n[Pier]',
        task: 'Replace the second argument `"Pier"` with `&sign[6..]`. The space after Café occupies byte position 5. Does the output change?',
        question: 'Why does the slice for Café end at byte position 5?',
        choices: ['The four letters use five bytes', 'Every word uses five bytes', 'The slice includes a space'],
        answer: 0,
        why: 'The first three letters use one byte each and é uses two. The slice stops just before the space.'
      }
    ]
  },
  {
    title: 'Structs and enums',
    description: 'Run a prize booth. Group facts about a prize, give it useful actions and decide what happens on each turn.',
    lessons: [
      {
        title: 'Design a prize card',
        idea: 'Every prize has a name and a price in stars. A struct lets you put both facts on one card and give each fact a name.',
        labels: ['Design the card', 'Fill it in', 'Read the cost'],
        board: ['page Prize', 'record Kite 4', 'screen 4 stars'],
        steps: [
          'The definition `struct Prize` describes a new type. Each named space is called a field. Here `name` holds text and `cost` holds a whole number.',
          'Inside `main`, we make one actual prize, called an instance. The colon in `cost: 4` pairs a field name with the value to put there.',
          'Use a dot to read a field. The printer fills the first blank with `prize.name` and the second with `prize.cost`. The field names tell us what those values mean.'
        ],
        code: `struct Prize {
    name: String,
    cost: u32,
}

fn main() {
    let prize = Prize {
        name: String::from("Kite"),
        cost: 4,
    };
    println!("{} costs {} stars", prize.name, prize.cost);
}`,
        output: 'Kite costs 4 stars',
        task: 'Change the prize to a drum that costs 7 stars. Swap the order of the two fields when making the prize and predict the output.',
        question: 'Which expression reads the price from this particular card?',
        choices: ['Prize', 'prize.cost', 'cost.prize'],
        answer: 1,
        why: 'Start with the value named prize, then use a dot and the name of the field you want to read.'
      },
      {
        title: 'Ask a prize what it costs',
        idea: 'A visitor wants three prizes of the same kind. Add a method to calculate the total. A method is a function you call on a value.',
        labels: ['Each costs 4', 'Order three', 'Total price'],
        board: ['box 4', 'math 4 × 3', 'screen 12 stars'],
        steps: [
          'The `impl Prize` block describes things a Prize can do. Here the method `total` takes a shared reference called `&self` and a quantity.',
          'In `kite.total(3)`, the value before the dot is the kite. Rust borrows it for `self` automatically. The 3 goes into `count`.',
          'Inside the method, `self.cost` reads the price of this kite. The last expression multiplies 4 by 3 and returns the result. The kite is still ours to use.'
        ],
        code: `struct Prize {
    cost: u32,
}

impl Prize {
    fn total(&self, count: u32) -> u32 {
        self.cost * count
    }
}

fn main() {
    let kite = Prize { cost: 4 };
    println!("{} stars", kite.total(3));
}`,
        output: '12 stars',
        task: 'Create a second Prize named `drum` with a cost of 7. Print the price of two drums using the same method.',
        question: 'What value does self refer to in kite.total(3)?',
        choices: ['The number 3', 'The final price', 'The kite'],
        answer: 2,
        why: 'The method borrows the value to the left of the dot. The quantity is a separate argument.'
      },
      {
        title: 'Update a score in place',
        idea: 'Players earn stars each time they hit a target. A method with `&mut self` borrows a score card and writes the new total onto it.',
        labels: ['Start at 2', 'Win 3 stars', 'Win 1 more'],
        board: ['coins 2', 'math 2 + 3', 'screen 6 stars'],
        steps: [
          'The score card has one field, `stars`. We write `let mut card` because the number on this card will change.',
          'Calling `card.earn(3)` gives the method a temporary mutable reference to the card. The shorthand `+=` adds the new stars to the existing two.',
          'The first borrow ends when the method returns. The next call can borrow the same card again. Its starting score is now 5, so adding one brings it to 6.'
        ],
        code: `struct Card {
    stars: u32,
}

impl Card {
    fn earn(&mut self, amount: u32) {
        self.stars += amount;
    }
}

fn main() {
    let mut card = Card { stars: 2 };
    card.earn(3);
    card.earn(1);
    println!("{} stars", card.stars);
}`,
        output: '6 stars',
        task: 'Add another call to earn before the print. Then try replacing `&mut self` with `&self` and read which line Rust flags.',
        question: 'Why does earn need a mutable reference?',
        choices: ['It changes a field on the card', 'It prints a whole number', 'It takes a second argument'],
        answer: 0,
        why: 'A shared reference can read the star count. Writing the new count requires permission to edit the card.'
      },
      {
        title: 'Choose a side with an enum',
        idea: 'A coin lands on either heads or tails. An enum lists the possible forms of a value. Each form is called a variant.',
        labels: ['Two sides', 'Check the side', 'Pick a prize'],
        board: ['array H T', 'test Heads?', 'screen Kite'],
        steps: [
          'The definition `enum Side` gives us two choices. We use `Side::Heads` for one flip and `Side::Tails` for another. Each flip has exactly one side.',
          'The `match` expression compares the side with each pattern in order. Each row is an arm. The arrow `=>` points from a pattern to the result for that case.',
          'The matching arm supplies the text stored in `prize`. Rust checks that every possible side has a result. Both arms here produce the same type of value, a piece of text.'
        ],
        code: `enum Side {
    Heads,
    Tails,
}

fn main() {
    for side in [Side::Heads, Side::Tails] {
        let prize = match side {
            Side::Heads => "Kite",
            Side::Tails => "Drum",
        };
        println!("{prize}");
    }
}`,
        output: 'Kite\nDrum',
        task: 'Delete the arm for Tails and run the program. Use the missing pattern in the error message to put it back with a new prize.',
        question: 'What does Rust check about the arms of this match?',
        choices: ['They are alphabetical', 'They cover every possible side', 'They print the same prize'],
        answer: 1,
        why: 'The match must produce a result for every possible Side. Leaving out Tails would leave a flip without a prize.'
      },
      {
        title: 'Open a mystery envelope',
        idea: 'Some envelopes hold stars. Others give you another turn. Each enum variant can carry its own data, and a pattern can take that data out.',
        labels: ['Stars or retry', 'Unpack Stars(n)', 'Read the number'],
        board: ['mail ?', 'nested 3', 'coins 3'],
        steps: [
          'The variant `Stars(u32)` carries a number. The variant `Retry` needs no extra information. Both are possible values of the type `Reward`.',
          'The first pattern looks for exactly zero stars. Rust tries this specific pattern first. If it matches, the search stops there.',
          'The pattern `Reward::Stars(n)` catches every remaining star reward and gives the number a local name, `n`. The last arm handles the envelope with no number.'
        ],
        code: `enum Reward {
    Stars(u32),
    Retry,
}

fn main() {
    let prizes = [Reward::Stars(3), Reward::Retry, Reward::Stars(0)];
    for prize in prizes {
        match prize {
            Reward::Stars(0) => println!("Empty"),
            Reward::Stars(n) => println!("{n} stars"),
            Reward::Retry => println!("Play again"),
        }
    }
}`,
        output: '3 stars\nPlay again\nEmpty',
        task: 'Insert a special arm for exactly one star. Add `Reward::Stars(1)` to the array and make sure the message uses the singular “star”.',
        question: 'Why does Stars(0) print Empty instead of 0 stars?',
        choices: ['Zero has no type', 'All matching arms run', 'The first matching arm wins'],
        answer: 2,
        why: 'Both star patterns could accept zero. Rust chooses the first match, so put the specific case above the general one.'
      }
    ]
  },
  {
    title: 'Options and errors',
    description: 'Help visitors book seats. Handle missing entries, turn text into numbers and explain why an order could fail.',
    lessons: [
      {
        title: 'A seat might be missing',
        idea: 'A visitor asks for the name on a seat. Sometimes that seat is missing from the list. Rust uses an enum called `Option` to describe a value that might be absent.',
        labels: ['Two seats', 'Look up a seat', 'Found or missing'],
        board: ['array Jo Kai', 'test get(1)', 'screen Kai'],
        steps: [
          'The first name in the list is at position 0 and the second is at position 1. Our visitors ask about positions 1 and 4.',
          'The method `get` returns `Some` holding a reference to the item if the position exists. Otherwise it returns `None`. This lets us ask about an uncertain position safely.',
          'In the first arm, `Some(name)` gives the borrowed item the name `name`. In the second arm, `None` has no item to unpack. We supply a helpful message instead.'
        ],
        code: `fn main() {
    let seats = ["Jo", "Kai"];
    for position in [1, 4] {
        match seats.get(position) {
            Some(name) => println!("{name}"),
            None => println!("No such seat"),
        }
    }
}`,
        output: 'Kai\nNo such seat',
        task: 'Ask about positions 0 and 2. Then add a third name to the list and run those same two requests again.',
        question: 'What does get return for a position past the end?',
        choices: ['None', 'Some(0)', 'The last name'],
        answer: 0,
        why: 'None represents the absence of an item. A real value, even zero or an empty string, would be wrapped in Some.'
      },
      {
        title: 'Print just the special tickets',
        idea: 'Only some guests have a discount code. When you want to act on one pattern and skip the rest, Rust offers a shorter form called `if let`.',
        labels: ['Three guests', 'Skip None', 'Print a code'],
        board: ['array 5 _ 2', 'skip None', 'screen Save 2'],
        steps: [
          'Each entry describes one guest. The first has a discount of 5, the second has no code and the last has a discount of 2.',
          'Read `if let Some(amount) = code` as “if this code contains a value, call it amount”. Rust tries to fit the pattern on the left to the value on the right.',
          'The name `amount` is available inside the braces. A guest with `None` skips that block entirely. The loop then checks the next guest.'
        ],
        code: `fn main() {
    let codes = [Some(5), None, Some(2)];
    for code in codes {
        if let Some(amount) = code {
            println!("Save {amount}");
        }
    }
}`,
        output: 'Save 5\nSave 2',
        task: 'Replace `None` with `Some(0)`. Predict how many lines will appear, then try adding an else block for missing codes.',
        question: 'Which entry skips the print call?',
        choices: ['Some(0)', 'Some(5)', 'None'],
        answer: 2,
        why: 'The pattern checks for the Some variant. Even a discount of zero is a present value.'
      },
      {
        title: 'Explain a rejected order',
        idea: 'A booking can succeed or fail for a reason. The enum `Result` holds either a success called `Ok` or a failure called `Err`.',
        labels: ['Ask for seats', 'Check the limit', 'Send a reason'],
        board: ['box 6', 'test 6 > 4', 'mail Limit 4'],
        steps: [
          'Read `Result<u32, String>` as two possible types. A successful order contains a whole number, and a failed order contains a message.',
          'The booth sells up to four tickets per order. The function returns `Err` with an explanation for too many tickets, or `Ok` with the accepted count.',
          'The caller uses `match` to decide what to display. A rejected order is a value the program can handle. The loop still reaches the next visitor.'
        ],
        code: `fn book(count: u32) -> Result<u32, String> {
    if count > 4 {
        Err(String::from("Limit 4"))
    } else {
        Ok(count)
    }
}

fn main() {
    for count in [6, 2] {
        match book(count) {
            Ok(n) => println!("Booked {n}"),
            Err(reason) => println!("{reason}"),
        }
    }
}`,
        output: 'Limit 4\nBooked 2',
        task: 'Add a check for zero tickets that returns `Err(String::from("Choose at least one"))`. Try orders of 0, 4 and 5.',
        question: 'What does book(6) return in the original program?',
        choices: ['Ok(4)', 'Err carrying the limit message', 'None'],
        answer: 1,
        why: 'Six exceeds the limit. The Err variant carries the reason so the caller can explain it to the visitor.'
      },
      {
        title: 'Turn a typed answer into a number',
        idea: 'A text box gives you the characters a visitor typed. To do arithmetic, first read those characters as a number. This conversion is called parsing.',
        labels: ['Read “ 3 ”', 'Trim and parse', 'Double the count'],
        board: ['page 3', 'machine u32', 'math 3 × 2'],
        steps: [
          'We try two possible answers. The method `trim()` borrows the part of the text without surrounding spaces. The first answer becomes the text “3”.',
          'The method `parse` needs to know which type to produce. The notation `::<u32>` asks it to read a nonnegative whole number that fits in 32 bits.',
          'Parsing produces a Result. We double the number inside `Ok`. The word “three” cannot be read as digits, so `Err(_)` handles the failure. The underscore ignores the error details.'
        ],
        code: `fn main() {
    for answer in [" 3 ", "three"] {
        match answer.trim().parse::<u32>() {
            Ok(count) => println!("{}", count * 2),
            Err(_) => println!("Use digits"),
        }
    }
}`,
        output: '6\nUse digits',
        task: 'Replace the answers with `"-2"` and `"12"`. Predict which one succeeds. Then try parsing as `i32`, a type that can also hold negative numbers.',
        question: 'What tells parse which number type you want here?',
        choices: ['::<u32>', 'trim()', 'The two quotes'],
        answer: 0,
        why: 'The type between the angle brackets tells parse what to build. The trim method only removes surrounding whitespace from the view of the text.'
      },
      {
        title: 'Pass a problem back with ?',
        idea: 'A visitor enters two seat numbers. Both must be readable before we can compare them. The question mark lets a helper send the first error back to its caller.',
        labels: ['Read two seats', 'Check each ?', 'Choose the lower'],
        board: ['array 7 3', 'test Both ok?', 'screen Seat 3'],
        steps: [
          'The line starting with `use` brings a type name into reach. `ParseIntError` describes a problem reading an integer. Our function promises either a seat number or that error.',
          'On `Ok`, the question mark takes out the number and lets the next line run. On `Err`, it returns the error from `lower` immediately. Try following the second pair of inputs.',
          'If both conversions succeed, `min` chooses the smaller seat and `Ok` wraps it. The caller handles the result and can move on to the next pair even after an error.'
        ],
        code: `use std::num::ParseIntError;

fn lower(a: &str, b: &str) -> Result<u32, ParseIntError> {
    let first = a.parse::<u32>()?;
    let second = b.parse::<u32>()?;
    Ok(first.min(second))
}

fn main() {
    for (a, b) in [("7", "3"), ("x", "5")] {
        match lower(a, b) {
            Ok(n) => println!("Seat {n}"),
            Err(_) => println!("Check the numbers"),
        }
    }
}`,
        output: 'Seat 3\nCheck the numbers',
        task: 'Print “First seat read” between the two parse calls. Run once, then swap `"x"` and `"5"` in the second pair. What does the new print tell you?',
        question: 'If the first parse fails, what happens to the second parse?',
        choices: ['It runs twice', 'It uses zero', 'It is skipped as lower returns an error'],
        answer: 2,
        why: 'The first question mark sends the error back to the caller right away. The remaining lines in that call to lower never run.'
      }
    ]
  }
]
