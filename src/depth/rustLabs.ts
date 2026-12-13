import type {Workshop} from './workshops'

const curtain = `fn welcome() {
    println!("The show begins!");
}`

const moon = `fn main() {
    let fuel = 10;
    fuel -= 4;
    println!("{fuel} units left");
}`

const puzzle = `fn main() {
    let pieces = 12;
    let status = if pieces == 12 {
        "Complete!"
    };
    println!("{status}");
}`

const halves = `fn share(apples: i32, friends: i32) -> f64 {
    apples / friends
}

fn main() {
    println!("{} apples", share(5, 2));
}`

const parcel = `fn main() {
    let label = String::from("Mars");
    let rocket = label;
    let rover = label;
    println!("Rocket to {rocket}, rover to {rover}");
}`

const pens = `fn main() {
    let mut page = String::from("Once");
    let red = &mut page;
    let blue = &mut page;
    red.push_str(" upon");
    blue.push_str(" a time");
    println!("{page}");
}`

const lights = `enum Light {
    Red,
    Green,
    Flashing,
}

fn main() {
    let signal = Light::Flashing;
    let action = match signal {
        Light::Red => "Stop",
        Light::Green => "Go",
    };
    println!("{action}");
}`

const chips = `fn prize(text: &str) -> u32 {
    let chips = text.parse::<u32>()?;
    chips / 5
}

fn main() {
    for entry in ["15", "oops"] {
        println!("{}", prize(entry));
    }
}`

const menu = `fn special<'a>() -> &'a str {
    let dish = String::from("Mango ice");
    &dish
}

fn main() {
    let order = special();
    println!("{order}");
}`

const worker = `use std::thread;

fn main() {
    let banner = String::from("Final round");
    let job = thread::spawn(|| banner.len());
    let size = job.join().expect("Worker failed");
    println!("{size} bytes");
}`

const costumes = `struct Costume {
    name: String,
}

fn main() {
    let rack = vec![Costume { name: String::from("Dragon") }];
    for costume in &rack {
        let tag = costume.name;
        println!("Wear {tag}");
    }
    println!("{} on display", rack.len());
}`

export const rustLabs: Record<string, Workshop> = {
  '1.1': {
    title:'The curtain never opens',
    setup:'The theatre has one instruction, a welcome message. The spelling, quotation marks and brackets all look right. Try running this tiny program. Which name would tell Rust where to begin if we added another set of instructions tomorrow?',
    broken:curtain,
    diagnostic:'E0601',
    cause:'Read `fn` as “here is a recipe”. We have named the recipe `welcome`, which is a perfectly good name. To build a program you can start, Rust also needs an entry point, a recipe with the special name `main`. It never chooses a recipe just because it happens to come first.',
    fixed:curtain+'\n\nfn main() {\n    welcome();\n}',
    output:'The show begins!',
    takeaway:'The new pair of parentheses after `welcome` tells the program to carry out that recipe. Add a second `welcome();` inside `main` to give the crowd an encore. You can now change the greeting once and both performances will follow the edit.'
  },
  '2.2': {
    title:'A rocket with a stubborn fuel gauge',
    setup:'A launch costs four units of fuel. We know the starting amount and the subtraction is legal. Why would Rust still refuse to update the gauge? Track every place that puts a value under the name `fuel`.',
    broken:moon,
    diagnostic:'E0384',
    cause:'The declaration stores 10. The short form `-=` reads the current amount, subtracts four and tries to store the result under that same name. That last step counts as a second assignment. Rust makes names immutable by default, so an unexpected write like this earns a compiler error.',
    fixed:moon.replace('let fuel', 'let mut fuel'),
    output:'6 units left',
    takeaway:'Choose `mut` for a gauge you plan to update after each burn. If the flight log needs the original amount too, keep `fuel` immutable and calculate `let remaining = fuel - 4;`. The two names let you report both readings.'
  },
  '3.2': {
    title:'The puzzle with a missing ending',
    setup:'A twelve-piece puzzle gets a label as soon as it is complete. The box really does contain all twelve pieces. Can Rust still spot a missing answer in this program? Follow the path a box with eleven pieces would take.',
    broken:puzzle,
    diagnostic:'E0317',
    cause:'The program asks the decision to supply text for `status`. When the test fails, an `if` without an `else` produces the empty value `()`. Rust checks both possible paths, even for our full box. Text on one path and an empty value on the other cannot satisfy the same assignment.',
    fixed:puzzle.replace('    };', '    } else {\n        "Keep looking"\n    };'),
    output:'Complete!',
    takeaway:'Try eleven pieces to visit the new path. If the design calls for silence until the puzzle is finished, put the print call inside the original `if` and remove the assignment. Then no later instruction needs a label from the missing path.'
  },
  '4.2': {
    title:'Rescue half an apple',
    setup:'Five apples can give two friends two and a half apples each if somebody has a knife. The return type promises a number that can hold a fraction. Look closely at the types of the two inputs to the division.',
    broken:halves,
    diagnostic:'E0308',
    cause:'Rust chooses the division operation from the operands. Here both are whole numbers, so the result is another whole number. The compiler sees that this result disagrees with the promised `f64`. Waiting until after division to convert the answer would already have lost the half.',
    fixed:halves.replace('apples / friends','apples as f64 / friends as f64'),
    output:'2.5 apples',
    takeaway:'The word `as` converts each input before the division happens. Compare with `(apples / friends) as f64`. Both versions compile, but only one preserves that half. This is a good reason to test a function with numbers that do not divide evenly.'
  },
  '5.2': {
    title:'One address, two spacecraft',
    setup:'Both vehicles need a destination. The rocket will keep its label and the rover needs its own copy in case its route changes. At which line does the original label stop being available for a second handover?',
    broken:parcel,
    diagnostic:'E0382',
    cause:'The rocket takes ownership of the String, including responsibility for releasing its storage. The next assignment tries to take the same value again. The compiler traces both uses back to the first move and blocks the second one before either vehicle can launch.',
    fixed:parcel.replace('rocket = label;', 'rocket = label.clone();'),
    output:'Rocket to Mars, rover to Mars',
    takeaway:'Clone while the original is still available. The rocket gets a duplicate and the rover gets the original. That costs a copy of the text. If both vehicles only need a quick look, borrowing with `&label` twice is another design to try.'
  },
  '6.3': {
    title:'Two pens, one page',
    setup:'The red pen will add a word and the blue pen will finish the sentence. We plan to write one word at a time, but we hand both pens permission to edit before either one starts. Can you picture where those permissions overlap?',
    broken:pens,
    diagnostic:'E0499',
    cause:'The first exclusive loan must stay active until the red pen writes. The blue pen requests a second exclusive loan before that point. Each loan promises sole access to the same String. Rust checks the span of that access, even when the actual writes happen on different lines.',
    fixed:pens.replace('    let blue = &mut page;\n','').replace('    blue.push_str', '    let blue = &mut page;\n    blue.push_str'),
    output:'Once upon a time',
    takeaway:'Finish with the red pen before lending the page again. The compiler can now see the handoff without extra braces. Add one last `red.push_str("!");` after the blue pen writes and watch which line the compiler identifies as the later use.'
  },
  '7.4': {
    title:'A new light on the toy railway',
    setup:'The signal maker just added a flashing light. The old driver code knows how to stop and go. Find the point where Rust forces the driver to decide what a flashing signal should mean in this game.',
    broken:lights,
    diagnostic:'E0004',
    cause:'The signal’s type supplies a complete list of possibilities. Rust compares that list against the patterns before it lets the program run. Flashing is a real value with no matching action. Guessing a default could let a newly added signal pass unnoticed every time the game starts.',
    fixed:lights.replace('        Light::Green => "Go",','        Light::Green => "Go",\n        Light::Flashing => "Ring bell",'),
    output:'Ring bell',
    takeaway:'Try adding `Blue` to the enum and leave the signal set to Flashing. The compiler will still ask about Blue. A fallback pattern such as `_` can cover future signals too, so choose one only if every remaining case deserves the same action.'
  },
  '8.5': {
    title:'Lost in the prize machine',
    setup:'Five chips earn a prize. The machine reads a string and calculates a count, but someone feeds it a slip saying “oops”. Where could the question mark send the parsing error when the function has promised a plain number?',
    broken:chips,
    diagnostic:'E0277',
    cause:'The question mark needs an exit route for a failed parse. The type `u32` can represent a prize count, including zero, but it has no place to put the parsing failure. A Result lets us preserve both possibilities without pretending a damaged slip earned zero prizes.',
    fixed:`use std::num::ParseIntError;

fn prize(text: &str) -> Result<u32, ParseIntError> {
    let chips = text.parse::<u32>()?;
    Ok(chips / 5)
}

fn main() {
    for entry in ["15", "oops"] {
        match prize(entry) {
            Ok(n) => println!("{n} prizes"),
            Err(_) => println!("Try another slip"),
        }
    }
}`,
    output:'3 prizes\nTry another slip',
    takeaway:'Try a slip marked `"3"`. It earns zero prizes but still reaches the successful branch. That difference matters to a visitor who needs to know whether to collect more chips or replace an unreadable slip.'
  },
  '10.5': {
    title:'The souvenir that disappears at checkout',
    setup:'The café writes a special on a fresh sign inside a helper. The caller wants to read the sign after the helper finishes. A lifetime label looks promising, but which variable actually pays for the sign’s storage?',
    broken:menu,
    diagnostic:'E0515',
    cause:'The String named `dish` owns the text buffer. Returning a reference would leave that owner behind. At the end of the function the String would be dropped and the caller would receive a view into released storage. A lifetime name describes a validity requirement. It cannot postpone cleanup.',
    fixed:menu.replace("special<'a>() -> &'a str", 'special() -> String').replace('    &dish','    dish'),
    output:'Mango ice',
    takeaway:'Returning the String transfers the buffer to the caller. This also works for names assembled from fresh ingredients at runtime. For a menu that literally never changes, you could instead return the text literal directly with a return type of `&\'static str`.'
  },
  '11.4': {
    title:'Who keeps the tournament banner?',
    setup:'A worker counts the bytes on a banner while the organiser waits for the result. The organiser promises to call join immediately. Why does Rust still worry about the worker reading a local String?',
    broken:worker,
    diagnostic:'E0373',
    cause:'The closure only reads the banner, so it normally borrows it. The regular spawn function must allow for a worker that outlives the current function. Its contract applies at the point of spawning, independently of the later join. A loan from this local variable cannot meet that requirement.',
    fixed:worker.replace('spawn(||','spawn(move ||'),
    output:'11 bytes',
    takeaway:'The worker now owns the String for as long as it needs it. Try printing the banner in the organiser after the join. Getting the number back never transferred the String back. A worker could return both pieces together in a tuple.'
  },
  '12.3': {
    title:'Keep the dragon on the rack',
    setup:'The costume parade needs a list of names. We walk past each costume with a shared reference to keep the display intact. A quick attempt to give the name a shorter label turns out to ask for something much bigger.',
    broken:costumes,
    diagnostic:'E0507',
    cause:'Assigning the String field directly to `tag` tries to move its ownership out of the costume. That would leave a missing name inside a rack we only borrowed for reading. Rust refuses the move. The printer only needs a view of the letters, so the tag can borrow them too.',
    fixed:costumes.replace('tag = costume.name;', 'tag = &costume.name;'),
    output:'Wear Dragon\n1 on display',
    takeaway:'Add a second costume to the vector. Each pass gets a short loan for the matching name and the rack keeps both originals. If you need to take labels home after the rack disappears, make owned copies with `clone` instead.'
  }
}
