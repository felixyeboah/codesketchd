import type { RustChapter } from './types'

function program(body: string) {
  return 'fn main() {\n' + body.split('\n').map(line => '    ' + line).join('\n') + '\n}'
}

export const basics: RustChapter[] = [
  {
    title: 'Hello, Rust!',
    description: 'Make the computer say hello, print a ticket, fix a typo and find out how to run Rust on your own machine.',
    lessons: [
      {
        title: 'What is Rust?',
        idea: 'A program is a set of instructions for a computer. Rust is a language for writing those instructions. People use it to build everything from games to parts of a web browser. Let’s start with one line of output.',
        labels: ['Write Rust', 'Compile', 'Say hello'],
        board: ['page .rs', 'gear', 'screen Hello, Rust!'],
        steps: [
          'Imagine a little screen at the entrance to a fair. What should it say? In a Rust file like `main.rs`, you can put your greeting between double quotes.',
          'Press Run. A tool called the Rust compiler checks your instructions and translates them into a program the computer can run.',
          'The program starts at `main`. It runs `println!("Hello, Rust!");` and the greeting appears under Output. The quotes mark the edges of the message.'
        ],
        code: program('println!("Hello, Rust!");'),
        output: 'Hello, Rust!',
        task: 'Change the words inside the quotes to greet a friend. Press Run and check for their name in the output.',
        question: 'What does the Rust compiler do?',
        choices: ['Chooses the greeting', 'Checks the code and translates it into a program', 'Prints every line from main.rs'],
        answer: 1,
        why: 'You write the instructions, the compiler translates them, and running the program displays your greeting.'
      },
      {
        title: 'Print a ticket',
        idea: 'A ticket machine needs to print the same words with a different number each time. Use a pair of curly braces as a blank to fill in.',
        labels: ['A blank', 'Ticket 7', 'Next line'],
        board: ['page Ticket {}', 'box 7', 'screen Seat A'],
        steps: [
          'A piece of text in double quotes is a string. In the first string, `{}` marks the spot where Rust should put a value. Look after the comma to find that value.',
          'The exclamation mark in `println!` tells Rust to use a macro, a shortcut that generates code. This one fills in the blank with 7, prints the ticket number and moves to a new line.',
          'The next shortcut, `print!`, leaves the cursor on the same line. That is why the final `println!` adds A right after the space in Seat.'
        ],
        code: program('println!("Ticket {}", 7);\nprint!("Seat ");\nprintln!("A");'),
        output: 'Ticket 7\nSeat A',
        task: 'Change 7 to 42. Then replace print! with println! on the Seat line. Predict how many lines you’ll see before pressing Run.',
        question: 'What would `println!("Row {}", 4);` display?',
        choices: ['Row {}', 'Row 4', 'Row {}, 4'],
        answer: 1,
        why: 'The braces reserve a space for the value after the comma. Rust inserts 4 there.'
      },
      {
        title: 'Read the shape of a program',
        idea: 'A function groups instructions under one name. Read the instructions inside the function called `main` to work out which lights will come on.',
        labels: ['Find main', 'Skip the note', 'Two lights'],
        board: ['folder main', 'skip Amber', 'array Red Green'],
        steps: [
          'The keyword `fn` introduces a function. Its name comes next. The empty parentheses in `main()` mean this function takes no inputs.',
          'The outer braces surround the instructions, called the function body. Rust runs these print statements from top to bottom. The semicolon at the end of each one marks its end.',
          'Two slashes start a comment outside a string. Rust ignores the rest of that line. The middle light stays off because its instruction is inside a comment.'
        ],
        code: program('println!("Red");\n// println!("Amber");\nprintln!("Green");'),
        output: 'Red\nGreen',
        task: 'Remove the two slashes before the middle instruction. Now try putting them in front of the first instruction instead.',
        question: 'Which edit would leave only Red in the original output?',
        choices: ['Remove the slashes before Amber', 'Put slashes before Red', 'Put slashes before Green'],
        answer: 2,
        why: 'Amber is already inside a comment. Commenting out Green leaves just the first print statement active.'
      },
      {
        title: 'Read a compiler message',
        idea: 'The compiler can help you find a tiny mistake in a big program. Start with a working sign, deliberately break it, then use the message to repair it.',
        labels: ['Open', 'Try a typo', 'Fix the name'],
        board: ['screen Open', 'warn', 'check'],
        steps: [
          'Run the example as written. Once the sign says Open, you have a working version to compare with your next experiment.',
          'Change `println!` to `printn!` and run again. The compiler looks for that exact macro name. A missing letter is enough to stop the build.',
          'Look for the first error and the line it points to. Compare the spelling on that line with `println!`. Put the missing lowercase L back and run again.'
        ],
        code: program('println!("Open");'),
        output: 'Open',
        task: 'Try a capital P in Println! and read the first error. Fix it, then try a capital letter inside the quotes instead. Which change affects only the sign?',
        question: 'The compiler says it cannot find the macro `printn`. What should you check first?',
        choices: ['The spelling before the exclamation mark', 'The text in quotes', 'The color of the sign'],
        answer: 0,
        why: 'The compiler names the missing macro. Correcting printn to println gives Rust the name it knows.'
      },
      {
        title: 'Meet Cargo',
        idea: 'You can do the whole course here. When you want to keep a project on your computer, Cargo is the tool Rust provides for creating, building and running it.',
        labels: ['cargo new', 'src/main.rs', 'cargo run'],
        board: ['folder fair', 'page .rs', 'screen All aboard!'],
        steps: [
          'After installing Rust, open a terminal, a window for typing commands. Type `cargo new fair` to create a project folder. Type `cd fair` to step inside it.',
          'Cargo creates `Cargo.toml` for the project settings and `src/main.rs` for the program. Open that second file in a text editor, replace its contents with this example and save.',
          'In the terminal, type `cargo run`. Cargo builds the program and starts it. For a quick check of your code without running the program, use `cargo check`.'
        ],
        code: program('println!("All aboard!");'),
        output: 'All aboard!',
        task: 'Press Run here first. If you have Cargo installed, follow the three steps on your computer and compare the last line of the terminal with the browser output.',
        question: 'Where does the Rust code for this new program go?',
        choices: ['In the terminal after cargo new', 'In Cargo.toml', 'In src/main.rs'],
        answer: 2,
        why: 'The terminal accepts commands, Cargo.toml holds settings, and the source file src/main.rs contains your instructions.'
      }
    ]
  },
  {
    title: 'Names and values',
    description: 'Give values names, keep a running score, divide up snacks and learn how Rust tells different kinds of data apart.',
    lessons: [
      {
        title: 'Give a value a name',
        idea: 'Imagine writing the prize count on a sticky note. A variable gives a value a name so you can use it again without retyping it.',
        labels: ['5 stars', 'Name it', 'Use it twice'],
        board: ['coins 5', 'box 5', 'screen 5 + 5'],
        steps: [
          'Read `let stars = 5;` as “give the name stars to the value 5”. The equals sign places the value on its right into the new variable.',
          'A variable made with plain `let` is immutable. Once it has a value, you can read that value as often as you like, but you cannot assign a new one to it.',
          'In a print message, `{stars}` fills a blank using the variable by name. Both blanks read the same value. The plus sign inside the quotes is just text.'
        ],
        code: program('let stars = 5;\nprintln!("{stars} + {stars}");'),
        output: '5 + 5',
        task: 'Change the starting value to 8. Run it, then remove the braces around the second stars and run again.',
        question: 'What would `println!("stars = {stars}");` display with the original value?',
        choices: ['5 = 5', 'stars = 5', 'stars = stars'],
        answer: 1,
        why: 'The first stars is plain text. The braces around the second one ask Rust to look up the variable.'
      },
      {
        title: 'Keep a running score',
        idea: 'The scoreboard needs to change after each round. Add `mut`, short for mutable, to a variable when you plan to update it.',
        labels: ['Start at 4', 'Add 3', 'Double it'],
        board: ['box 4', 'math 4 + 3', 'box 14'],
        steps: [
          'The line `let mut score = 4;` sets the starting score and allows the program to change it later.',
          'First Rust evaluates the right side of `score = score + 3;` using the old score. Then it saves 7 back into the same variable.',
          'The star means multiplication. The shorter instruction `score *= 2;` multiplies the current score by two and stores the result. The scoreboard now reads 14.'
        ],
        code: program('let mut score = 4;\nscore = score + 3;\nscore *= 2;\nprintln!("{score}");'),
        output: '14',
        task: 'Replace score = score + 3 with score += 3. Check that the output stays the same. Now swap the two updates and predict the new score.',
        question: 'What score do you get if you double 4 first and then add 3?',
        choices: ['11', '14', '10'],
        answer: 0,
        why: 'Doubling 4 gives 8. The addition reads that updated value and produces 11. The order of instructions matters.'
      },
      {
        title: 'Share a basket of apples',
        idea: 'Four friends share 13 apples. Find how many whole apples each person can have and how many stay in the basket.',
        labels: ['13 apples', '4 shares', '1 left'],
        board: ['fruit 13', 'groups', 'fruit 1'],
        steps: [
          'The numbers 13 and 4 are integers, which means whole numbers. Rust can usually work out the kind of a value, called its type, from the code around it.',
          'The slash means division. With two integers, Rust drops the fractional part of the answer. Each friend gets 3 whole apples.',
          'The percent sign asks for the remainder. Four groups of 3 use 12 apples. The calculation `13 % 4` gives the one apple still in the basket.'
        ],
        code: program('let apples = 13;\nlet friends = 4;\nlet each = apples / friends;\nlet left = apples % friends;\nprintln!("{each} each, {left} left");'),
        output: '3 each, 1 left',
        task: 'Try 16 apples, then 18. Predict the remainder each time. Keep the number of friends above zero so the division is defined.',
        question: 'What is `18 % 4`?',
        choices: ['4', '4.5', '2'],
        answer: 2,
        why: 'Four groups of 4 use 16 apples. Subtract 16 from 18 to find the remainder of 2.'
      },
      {
        title: 'Read type labels',
        idea: 'A weather station records several kinds of data. A temperature can have a fraction, a wind direction can be a single letter, and rain can be a yes or no.',
        labels: ['Temperature', 'Direction', 'Raining?'],
        board: ['box 21.5', 'box N', 'test false'],
        steps: [
          'A colon after a variable name introduces a type label. `f64` is a 64-bit floating-point type for numbers with a possible fractional part. For signed whole numbers you can use `i32`.',
          'A `char` holds one Unicode scalar value, such as the letter N. Put it in single quotes. Double quotes make a string, even for one letter.',
          'The type `bool` has two possible values, `true` and `false`. These are useful for decisions. Here the rain sensor gives us false.'
        ],
        code: program("let temp: f64 = 21.5;\nlet wind: char = 'N';\nlet rain: bool = false;\nprintln!(\"{temp} C, {wind}, rain = {rain}\");"),
        output: '21.5 C, N, rain = false',
        task: 'Turn the wind south and make it rain. Then replace 21.5 with 5.0 / 2.0 and compare this division with dividing whole numbers.',
        question: 'Which value can you give to a variable of type `bool`?',
        choices: ['true', '"true"', '1'],
        answer: 0,
        why: 'The unquoted word true is a Boolean value. The quoted version is a string and 1 is an integer.'
      },
      {
        title: 'Reuse a name with shadowing',
        idea: 'You have a pile of tickets to count. First the count is a number, then you want a printable label. Rust lets you reuse a name for a new variable.',
        labels: ['3 tickets', 'Add 2', 'Make text'],
        board: ['box 3', 'math 3 + 2', 'page 5 tickets'],
        steps: [
          'The first `let` names the integer 3. On the next line, Rust reads that integer and adds 2 before introducing the new variable called tickets.',
          'A fresh `let` with the same name hides the previous variable. This is called shadowing. From this point, the name tickets refers to 5.',
          'The macro `format!` builds a piece of text called a `String`. The third `let` lets tickets name that text. Reassigning an existing mutable variable would require keeping its type.'
        ],
        code: program('let tickets = 3;\nlet tickets = tickets + 2;\nlet tickets = format!("{tickets} tickets");\nprintln!("{tickets}");'),
        output: '5 tickets',
        task: 'Add a print line for tickets before each new let. Run the program to see all three stages of the transformation.',
        question: 'How can tickets start as an integer and end as text?',
        choices: ['Every integer can hold text', 'Each let introduces a new variable', 'The name tickets sets the type'],
        answer: 1,
        why: 'Each let creates a fresh binding. Rust checks the type of the new value independently of the previous variable.'
      }
    ]
  },
  {
    title: 'Choices and loops',
    description: 'Decide who can ride, count down to launch and teach the ticket machine when to skip a seat or stop.',
    lessons: [
      {
        title: 'Can you ride?',
        idea: 'The bumper cars cost three coins. The ticket machine needs to choose one of two messages based on how many coins you put in.',
        labels: ['Four coins', 'Enough?', 'Hop in!'],
        board: ['coins 4', 'test 4 ≥ 3', 'screen Hop in!'],
        steps: [
          'The comparison `coins >= 3` asks whether the number of coins is greater than or equal to three. The answer is a Boolean, either true or false.',
          'An `if` runs the instructions in the first pair of braces when the answer is true. Here four coins cover the price, so the machine displays Hop in!',
          'The `else` block runs only when the answer is false. Try two coins. The machine skips the first block and asks you to add coins.'
        ],
        code: program('let coins = 4;\nif coins >= 3 {\n    println!("Hop in!");\n} else {\n    println!("Add coins");\n}'),
        output: 'Hop in!',
        task: 'Try exactly three coins. Then change >= to > and try three again. Which sign lets someone pay the exact price?',
        question: 'With three coins, what does `coins >= 3` produce?',
        choices: ['false', 'true', '3'],
        answer: 1,
        why: 'The equals sign in >= includes an exact match. Three coins are enough.'
      },
      {
        title: 'Choose a prize with if',
        idea: 'A ring toss gives out prizes at two different scores. In Rust, an if can produce a value you can save and use later.',
        labels: ['Score 7', 'Check 10, then 5', 'A kite'],
        board: ['box 7', 'test 7 ≥ 5', 'screen kite'],
        steps: [
          'Start at the top. Seven is below ten, so Rust passes over the first prize. An `else if` adds another test for the scores still in play.',
          'Seven is at least five. That branch gives us the text kite. Rust stops checking as soon as a branch wins. The final `else` covers everyone who scored below five.',
          'The whole choice is an expression, a piece of code that produces a value. All three prizes are text. Leave the text inside each block without a semicolon and put one after the full assignment.'
        ],
        code: program('let score = 7;\nlet prize = if score >= 10 {\n    "bear"\n} else if score >= 5 {\n    "kite"\n} else {\n    "sticker"\n};\nprintln!("{prize}");'),
        output: 'kite',
        task: 'Test scores of 4, 5 and 10. Move the five-point test and its prize ahead of the ten-point test. Can anyone still win a bear?',
        question: 'Which prize does a score of 12 earn in the original program?',
        choices: ['sticker', 'kite', 'bear'],
        answer: 2,
        why: 'Twelve meets both targets, but Rust chooses the first true branch. The ten-point test comes first.'
      },
      {
        title: 'Count down with while',
        idea: 'The rocket ride needs a countdown. A loop repeats the same instructions, giving each trip through the loop a different number to announce.',
        labels: ['Start at 3', 'Print, subtract', 'Lift off!'],
        board: ['box 3', 'loop 3 2 1', 'screen Lift off!'],
        steps: [
          'Start with a number you can change. Before each trip through the loop, `while` checks whether the number is still greater than zero.',
          'Print the current number, then use `seconds -= 1;` to subtract one. The next check sees 2, then 1, then 0.',
          'At zero the condition becomes false. Rust skips the loop body and continues with the line after the closing brace. That line announces lift-off.'
        ],
        code: program('let mut seconds = 3;\nwhile seconds > 0 {\n    println!("{seconds}");\n    seconds -= 1;\n}\nprintln!("Lift off!");'),
        output: '3\n2\n1\nLift off!',
        task: 'Start at zero and predict the first line. Then start at six and subtract two each time. Keep the subtraction inside the loop so the countdown ends.',
        question: 'Why does the countdown skip printing zero?',
        choices: ['The condition is checked before printing', 'Rust skips all zero values', 'The print instruction subtracts one'],
        answer: 0,
        why: 'After printing 1, the program subtracts one. The next check asks whether 0 is greater than 0, so the loop ends.'
      },
      {
        title: 'Number seats with a range',
        idea: 'A row has four seats. Give Rust the first and last seat numbers and let a for loop visit each seat in turn.',
        labels: ['Seats 1 to 4', 'Skip seat 2', 'Ready seats'],
        board: ['array 1 2 3 4', 'skip 2', 'array 1 3 4'],
        steps: [
          'The range `1..=4` includes both ends. The loop `for seat in 1..=4` gives the name seat to each number in order. Rust handles moving to the next number.',
          'Seat 2 needs a repair. Two equals signs test whether the current seat equals 2. If so, `continue` skips the rest of this trip through the loop.',
          'The print instruction runs for seats 1, 3 and 4. If you use `1..4` instead, the range stops just before 4. The equals sign makes that last seat count.'
        ],
        code: program('for seat in 1..=4 {\n    if seat == 2 {\n        continue;\n    }\n    println!("Seat {seat}");\n}'),
        output: 'Seat 1\nSeat 3\nSeat 4',
        task: 'Change the range to 1..4. Then switch the broken seat from 2 to 3. Which two seats remain?',
        question: 'Which range visits 2, 3 and 4?',
        choices: ['2..4', '2..=4', '3..=4'],
        answer: 1,
        why: 'The range starts at 2 and the equals sign includes 4. Skipping a seat with continue is a separate decision inside the loop.'
      },
      {
        title: 'Stop at the first full basket',
        idea: 'A prize machine drops two tokens at a time. How many tokens will be in the basket when it first reaches a target of five?',
        labels: ['Two per turn', 'Reached five?', 'Stop at 6'],
        board: ['loop 2 4 6', 'test 6 ≥ 5', 'box 6'],
        steps: [
          'A plain `loop` repeats until something tells it to stop. Begin with an empty basket and add two tokens before each check.',
          'The totals are 2, 4 and 6. The first two checks fail. The third passes because six is at least five. Using an exact equality check would miss five forever.',
          'The instruction `break tokens;` ends the loop and gives its current total to the variable called prize. The program prints that total once, outside the loop.'
        ],
        code: program('let mut tokens = 0;\nlet prize = loop {\n    tokens += 2;\n    if tokens >= 5 {\n        break tokens;\n    }\n};\nprintln!("{prize} tokens");'),
        output: '6 tokens',
        task: 'Try a target of seven with the same two-token drop. Keep the >= check. Then try dropping three at a time.',
        question: 'Which instruction stops the loop and supplies the prize value?',
        choices: ['tokens += 2', 'continue', 'break tokens'],
        answer: 2,
        why: 'The comparison chooses when to stop. The break instruction actually leaves the loop and carries the current token count out with it.'
      }
    ]
  },
  {
    title: 'Functions and groups',
    description: 'Reuse a calculation, find where a name belongs and organize tickets and scores into tuples and arrays.',
    lessons: [
      {
        title: 'Call a function with an input',
        idea: 'Two riders need boarding announcements. Write the wording once in a function, then give it a different seat number each time.',
        labels: ['Define announce', 'Seat 3', 'Seat 8'],
        board: ['machine say', 'screen Seat 3', 'screen Seat 8'],
        steps: [
          'The program still starts in `main`. The definition above it describes what to do whenever someone calls `announce`.',
          'Inside the definition, `seat: i32` names an input and gives its type. That input slot is called a parameter. The call `announce(3)` fills the slot with 3, the argument.',
          'Once the function prints its message, execution returns to main. The second call gives seat a fresh value of 8. Both calls use the same print instruction.'
        ],
        code: `fn announce(seat: i32) {
    println!("Seat {seat}");
}

fn main() {
    announce(3);
    announce(8);
}`,
        output: 'Seat 3\nSeat 8',
        task: 'Add announce(12) with a semicolon inside main. Then change Seat to Board at seat in the function. How many messages change?',
        question: 'What is the argument in `announce(8)`?',
        choices: ['8', 'i32', 'seat'],
        answer: 0,
        why: 'The call supplies the value 8. Inside the function the parameter is named seat, and i32 describes the kind of value it accepts.'
      },
      {
        title: 'Return the cost of a ride',
        idea: 'A family buys three tickets at four coins each. Let one function calculate the cost so the checkout can decide what to do with the answer.',
        labels: ['Two inputs', 'Multiply', 'Add a snack'],
        board: ['array 3 4', 'math 3 × 4', 'screen 14 coins'],
        steps: [
          'Read `cost(3, 4)` from left to right. The first argument sets tickets to 3 and the second sets price to 4. The arrow `-> i32` promises a whole number back.',
          'The final expression `tickets * price` produces 12. Without a trailing semicolon, that value becomes the result of the function call.',
          'Back in main, rides holds 12. Now you can add two coins for a snack and print the full bill. A function can also send a value back early with `return`.'
        ],
        code: `fn cost(tickets: i32, price: i32) -> i32 {
    tickets * price
}

fn main() {
    let rides = cost(3, 4);
    let total = rides + 2;
    println!("{total} coins");
}`,
        output: '14 coins',
        task: 'Add a semicolon after tickets * price and read the compiler message. Put return before the multiplication, keeping that semicolon, and run again.',
        question: 'What value does `cost(2, 5)` give back before adding the snack?',
        choices: ['7', '12', '10'],
        answer: 2,
        why: 'The function multiplies two tickets by five coins each. The snack is a separate calculation in main.'
      },
      {
        title: 'Find the scope of a name',
        idea: 'A carnival booth gives a temporary bonus. A pair of braces can make a small workspace where names have their own meanings.',
        labels: ['Regular score', 'Inside booth', 'Back outside'],
        board: ['box 8', 'nested 10', 'box 8'],
        steps: [
          'A name’s scope is the part of the program where you can use it. The outer score is available after its declaration, including at the start of the inner block.',
          'The inner `let` reads the outer 8 and adds 2. It then introduces a second variable also called score. This inner name hides the outer one for the rest of the block.',
          'At the closing brace the inner variable goes out of scope. The outer score is visible again. Its value has stayed at 8 all along.'
        ],
        code: program('let score = 8;\n{\n    let score = score + 2;\n    println!("Bonus {score}");\n}\nprintln!("Regular {score}");'),
        output: 'Bonus 10\nRegular 8',
        task: 'Make the outer score mutable and remove let from the inner assignment. Predict both lines before pressing Run.',
        question: 'Why is the regular score still 8 in the original program?',
        choices: ['Printing resets the score', 'The inner let created a second variable', 'Rust subtracts every bonus automatically'],
        answer: 1,
        why: 'The inner declaration creates its own score. Assigning to a mutable outer score instead would make the change persist.'
      },
      {
        title: 'Pack a ticket into a tuple',
        idea: 'A ticket has a gate letter and a seat number. A tuple keeps a fixed set of related values together, even when they have different types.',
        labels: ['Gate and seat', 'Unpack', 'Find B7'],
        board: ['record B 7', 'array B 7', 'screen B7'],
        steps: [
          'Parentheses and a comma group the letter B and the number 7 into one tuple. Its first field holds a character and its second holds an integer.',
          'The pattern `let (gate, seat) = ticket;` unpacks the fields by position. The first name receives B and the second receives 7.',
          'You can also pick one field with a dot and its position, starting at zero. Here `ticket.0` gives B and `ticket.1` gives 7. The print line places the two values side by side.'
        ],
        code: program("let ticket = ('B', 7);\nlet (gate, seat) = ticket;\nprintln!(\"{gate}{seat}\");"),
        output: 'B7',
        task: 'Add println!("{}", ticket.1); after the first print statement. Then change the new line to use ticket.0 and compare the output.',
        question: 'Which expression reads the first field of ticket?',
        choices: ['ticket.1', 'ticket.2', 'ticket.0'],
        answer: 2,
        why: 'Field positions start at zero. A two-field tuple has positions 0 and 1.'
      },
      {
        title: 'Read an array by index',
        idea: 'Three players take turns at the hoop game. Record their scores in a fixed row and use a position number to find one player’s score.',
        labels: ['Three scores', 'Position 1', 'Total'],
        board: ['array 4 9 2', 'box 9', 'screen 15'],
        steps: [
          'Square brackets group the three scores into an array. Its type `[i32; 3]` tells you each item is an i32 and the length stays at three.',
          'An index is a position number. Count from zero to reach the middle player at index 1. The expression `scores[1]` reads 9. The last valid index here is 2.',
          'A for loop can visit the scores directly. It adds 4, then 9, then 2 to the running total. Visiting each item this way avoids asking for a position outside the array.'
        ],
        code: program('let scores: [i32; 3] = [4, 9, 2];\nprintln!("Middle {}", scores[1]);\nlet mut total = 0;\nfor score in scores {\n    total += score;\n}\nprintln!("Total {total}");'),
        output: 'Middle 9\nTotal 15',
        task: 'Print the last score using index 2. Then add a fourth player with 5 points and update the length in the type. Check the new total.',
        question: 'Which expression reads the 4 in the original array?',
        choices: ['scores[0]', 'scores[1]', 'scores[4]'],
        answer: 0,
        why: 'The brackets after scores contain the position. The value 4 sits at the very first position, index 0.'
      }
    ]
  }
]
