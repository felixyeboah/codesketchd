import {webVariableStory} from '../web/labs.ts'
import {jsVariableStory} from '../js/labs.ts'
import {tsVariableStory} from '../ts/labs.ts'
import {csharpVariableStory} from '../csharp/labs.ts'
import {cppVariableStory} from '../cpp/labs.ts'
import {zigVariableStory} from '../zig/labs.ts'
// These are complete programs. The same samples feed the editors and the
// local compiler checks, including the errors we want learners to recognize.
const rs=(body:string)=>'fn main() {\n    '+body.replaceAll('\n','\n    ')+'\n}'
const go=(body:string)=>'package main\n\nimport "fmt"\n\nfunc main() {\n\t'+body.replaceAll('\n','\n\t')+'\n}'

export const variableStories={
 rust:{
   name:'stars',start:5,
   heading:'Can the player earn another star?',
   intro:'Imagine the player just won a round. Reading `stars` twice worked, so we try writing a new score. Run this version. Even the first print stays silent. Why?',
   broken:{code:rs('let stars = 5;\nprintln!("{stars}");\nstars = stars + 1;\nprintln!("{stars}");'),diagnostic:'E0384'},
   cause:'Look for `E0384`. The first `let` creates an immutable binding. Rust has already given it the value 5, so the later assignment breaks a rule. The compiler checks the whole function before the program can start. The first print never gets a turn.',
   fixed:{code:rs('let mut stars = 5;\nprintln!("{stars}");\nstars = stars + 1;\nprintln!("{stars}");'),output:'5\n6'},
   lesson:'Add `mut` next to the name to allow updates. This signals to the next reader that the total can change. Keep fixed values like the number of stars needed for a prize immutable so a stray assignment is caught early.',
   initial:'let mut stars = 5;',update:'stars = stars + 1;',
   typeTitle:'How did Rust know it was a number?',
   typeIntro:'A type tells the compiler which operations make sense and what values will fit. With no other clues, the whole number 5 here defaults to `i32`, a signed 32-bit integer. That choice happens before the program runs. A type annotation lets you supply a different clue.',
   types:{code:rs('let stars: u32 = 5;\nlet goal: u32 = 8;\nlet remaining = goal - stars;\nprintln!("{remaining} to go");'),output:'3 to go'},
   typeWhy:'Read the colon as “has type”. Both inputs are `u32`, so subtraction gives another `u32`. The `u` means unsigned, so negative numbers cannot fit. Change the first 5 to `-1`. The compiler points at the minus sign. For a score that can go below zero, make both inputs signed.',
   nameTitle:'Which name can I use here?',
   nameIntro:'Use lowercase words separated by underscores, such as `bonus_stars`. An unused local name usually earns a warning. A leading underscore, as in `_round`, signals an intentionally unused name. A lone `_` is a pattern that binds no name at all.',
   names:{code:rs('let stars = 5;\nlet _round = 1;\n{\n    let bonus_stars = 2;\n    let stars = stars + bonus_stars;\n    println!("Preview {stars}");\n}\nprintln!("Saved {stars}");'),output:'Preview 7\nSaved 5'},
   nameWhy:'The inner braces make a smaller region called a scope. On the right of the second `let stars`, the outer five is still visible. Only after the addition does the new seven hide it. Leaving the braces uncovers the old five. Add `println!("{bonus_stars}");` inside the block, then move it outside. That name has gone out of scope.',
   lastTitle:'Shadowing can change the type',
   lastIntro:'The ticket machine sends the word “five” as the text `"5"`. We need a number before we can award a bonus. A second `let` lets us reuse the spelling while giving the converted value its own type. This is called shadowing.',
   last:{code:rs('let stars = "5";\nlet stars: i32 = stars.parse().expect("use digits");\nprintln!("{}", stars + 1);'),output:'6'},
   takeaway:'`parse` tries to read the text as the requested type. `expect` takes the number on success and stops with a message on failure. Try `"five"`. For real user input you would usually offer another try. Reassigning a mutable text variable to the integer would fail a type check even when parsing succeeds. Use `mut` to update a value of the same type and `let` to name a new result.'
 },
 go:{
   name:'score',start:3,
   heading:'Why did a second colon break the game?',
   intro:'A player earns one point. We copy the line that created the scoreboard, adjust the calculation and immediately get an error. Find the smallest difference between declaring a score and updating it.',
   broken:{code:go('score := 3\nscore := score + 1\nfmt.Println(score)'),diagnostic:'no new variables'},
   cause:'Read `:=` as “declare a variable here”. The second line has only one name on the left. This block already has a score, so Go sees no new variable to declare. The compiler stops before the program runs.',
   fixed:{code:go('score := 3\nscore = score + 1\nfmt.Println(score)'),output:'4'},
   lesson:'Remove the colon. Go can now calculate a result on the right and store it in the existing variable. To save both numbers, use a different name such as `next := score + 1` and print both.',
   initial:'score := 3',update:'score = score + 1',
   typeTitle:'Where did the first zero come from?',
   typeIntro:'Picture a fresh scoreboard before the first game. The board needs a number even before anyone earns a point. Declaring a variable with `var` and a type supplies a well-defined starting value.',
   types:{code:go('var score int\nvar player string\nvar ready bool\nfmt.Printf("%d %q %t\\n", score, player, ready)'),output:'0 "" false'},
   typeWhy:'The three slots display a decimal number, quoted text and a truth value. Quotes expose the empty string between the other two answers. These are the zero values for these types. With `score := 3`, the integer literal supplies enough information for Go to infer `int`.',
   nameTitle:'One score outside and another inside',
   nameIntro:'A preview should display a possible bonus without actually awarding it. An inner block can give a temporary variable the same spelling. Predict what the second print will see.',
   names:{code:go('score := 3\n{\n\tscore := score + 1\n\tfmt.Println("Preview", score)\n}\nfmt.Println("Saved", score)'),output:'Preview 4\nSaved 3'},
   nameWhy:'The inner declaration reads the outer three before creating a new variable called score. Inside the braces that name hides the older score. The older variable still holds three when the block ends. Replace the second `:=` with `=` to save the bonus.',
   lastTitle:'What if two names share a line?',
   lastIntro:'A game sometimes needs to update two counters together. A short declaration may reuse a name declared in the same block if at least one other non-blank name is new and the reused variable keeps its type.',
   last:{code:go('score := 3\nscore, previous := score + 1, score\nfmt.Println(previous, score)\nscore, previous = previous, score\nfmt.Println(previous, score)'),output:'3 4\n4 3'},
   takeaway:'The second line introduces previous. Both expressions on the right read the old score before either destination changes. The swap works for the same reason. Try replacing the swap with two separate assignments. The first write destroys one of the values the second one needs.'
 },
 python:{
   name:'eggs',start:2,
   heading:'Can we add one to an unknown order?',
   intro:'Our first customer wants an extra egg. We know how to add one, but the first line of the order has disappeared. Before running this example, point to the name Python will look up first.',
   broken:{code:'eggs = eggs + 1\nprint(eggs)',diagnostic:'NameError'},
   cause:'The equals sign waits for the expression on the right. Python needs a value for eggs before it can add one. The name has no value yet, so the first line raises `NameError` and the next line never runs.',
   fixed:{code:'eggs = 2\neggs = eggs + 1\nprint(eggs)',output:'3'},
   lesson:'Set the initial count before the update. Starting with zero is also a choice. It means an empty order, a different situation from a missing order.',
   initial:'eggs = 2',update:'eggs = eggs + 1',
   typeTitle:'A number wearing quotation marks',
   typeIntro:'An online form gives us text. The digits look familiar, but they obey text rules. Ask Python which kind of value it sees before you decide what the plus sign should do.',
   types:{code:'answer = "2"\nprint(type(answer))\nprint(answer + "1")\neggs = int(answer)\nprint(eggs + 1)',output:"<class 'str'>\n21\n3"},
   typeWhy:'The first plus joins two strings. The second adds two integers. `int` reads the digits and returns an integer. The original text is still available as answer. Try `"two"` and read the last line of the error. The name exists this time, but the conversion cannot use its value.',
   nameTitle:'Keeping yesterday’s count',
   nameIntro:'The café wants to compare two shifts. Use descriptive names with underscores, such as `first_shift`. Watch what happens when two names initially refer to the same integer.',
   names:{code:'eggs = 2\nfirst_shift = eggs\neggs += 1\nprint(first_shift, eggs)',output:'2 3'},
   nameWhy:'For integers, `eggs += 1` computes a sum and points eggs at the result. Integers are immutable, so the value 2 stays exactly as it was. The name first_shift still refers to it.',
   lastTitle:'Can a list behave differently?',
   lastIntro:'Now keep the actual order on a list. The cook and the cashier can have two names for one list. A change to its contents can be seen through either name.',
   last:{code:'order = ["egg"]\ncashier = order\norder.append("tea")\nprint(cashier)\norder = ["toast"]\nprint(cashier)',output:"['egg', 'tea']\n['egg', 'tea']"},
   takeaway:'`append` changes the shared list. The later assignment points order at a new list and leaves cashier on the old one. Try `cashier = order.copy()` on the second line. Now the cashier gets a separate list before the tea arrives.'
 },
 'html-css': webVariableStory,
 javascript: jsVariableStory,
 typescript: tsVariableStory,
 csharp: csharpVariableStory,
 cpp: cppVariableStory,
 zig: zigVariableStory,
}
