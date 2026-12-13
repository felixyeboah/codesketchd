import type { Chapter, Lesson } from './types'

function example(body: string) {
  return 'package main\n\nimport "fmt"\n\nfunc main() {\n' +
    body.split('\n').map(line => '\t' + line).join('\n') + '\n}'
}

const first: Lesson[] = [
  {
    title: 'What is Go?',
    idea: 'A program is a set of instructions for a computer. Go is a language for writing those instructions. People use it to build things like the services behind a weather app, or a tool that counts the words in a book.',
    labels: ['Write Go', 'Compile', 'Hello, Go!'],
    steps: [
      'Imagine a digital sign with a blank screen. You want it to greet someone. You write a message and an instruction to display it. That text is your source code.',
      'A computer needs simpler instructions. A tool called the Go compiler checks the code and translates it into a program the computer can run.',
      'When the program runs, the instruction `fmt.Println("Hello, Go!")` displays the message. The text it produces is called output. Try changing the greeting below.'
    ],
    code: example('fmt.Println("Hello, Go!")'), output: 'Hello, Go!',
    task: 'Replace just the words Hello, Go! with your own greeting. Keep the double quotes, then press Run. Look for your words in the output.',
    question: 'What does a Go compiler do?',
    choices: ['Translates Go code into instructions the computer can run', 'Decides what your greeting should say', 'Displays every line of your code on the screen'],
    answer: 0, why: 'You choose the instructions. The compiler translates them. Running the resulting program produces the greeting.'
  },
  {
    title: 'Your first program',
    idea: 'A Go program has a starting point, much like the front door of a house. Read this small program from the top once. Then follow the instructions inside the curly braces.',
    labels: ['package main', 'import "fmt"', 'func main()'],
    steps: [
      'A package groups Go code that belongs together. The line `package main` says this code belongs to an executable program, something you can start.',
      'An import makes another package available. Go comes with a toolbox of packages called the standard library. Here `import "fmt"` brings in tools for formatting and printing.',
      'A function is a named set of instructions. After setup, Go calls the function named `main`. The braces `{ }` surround its instructions. Read the two print calls in order.'
    ],
    code: example('fmt.Println("Hello")\nfmt.Println("Goodbye")'), output: 'Hello\nGoodbye',
    task: 'Put a third fmt.Println("Welcome") between the two calls and predict the order of the three lines.',
    question: 'Where should you add another instruction for main to run?',
    choices: ['Before package main', 'Between the braces of func main()', 'Inside the quotes around fmt'],
    answer: 1, why: 'The braces define the body of the function. These instructions run from top to bottom.'
  },
  {
    title: 'Print words and numbers',
    idea: 'Picture a shop receipt. Some parts are words and some are calculations. Go can display both, and the little punctuation marks tell it which is which.',
    labels: ['"Tea"', '2 + 3', 'Tea 5'],
    steps: [
      'Double quotes tell Go to treat the contents as text. Programmers call a sequence of text like `"Tea"` a string. The quotes themselves stay out of the output.',
      'Without quotes, `2 + 3` is a calculation. Go evaluates it first, so the value passed to the printer is 5. In quotes, the same marks stay as written.',
      'The dot in `fmt.Println` selects a function from the fmt package. The parentheses hold the inputs, also called arguments. Println puts a space between arguments and starts a new line at the end.'
    ],
    code: example('fmt.Println("Tea", 2 + 3)\nfmt.Println("Tea", "2 + 3")'), output: 'Tea 5\nTea 2 + 3',
    task: 'Change both plus signs to * for multiplication. Which line shows 6?',
    question: 'What does fmt.Println("4", 1 + 1) display?',
    choices: ['6', '4 1 + 1', '4 2'], answer: 2, why: 'The first argument is the text 4. Go evaluates the second argument to 2 and Println separates them with a space.'
  },
  {
    title: 'Comments and compiler errors',
    idea: 'A comment is a margin note for another reader or your future self. It also gives you a quick way to switch off an instruction while you investigate a problem.',
    labels: ['// a note', 'skip a line', 'Ready'],
    steps: [
      'Outside a string, two slashes start a comment. Go ignores the rest of that line. You can also put a longer comment between `/*` and `*/`.',
      'The first print call is inside a comment, so it does nothing. The next one is active. A lowercase letter matters here. Writing `fmt.println` would give a compiler error.',
      'A message such as `undefined: fmt.println` means Go cannot find that name. Use the line number in the message to locate the spelling, fix the capital P, then run again.'
    ],
    code: example('// fmt.Println("Testing")\nfmt.Println("Ready") // show the final message'), output: 'Ready',
    task: 'Remove the first // to display both lines. Try a lowercase p in Println, read the error message, then fix it.',
    question: 'Which line will actually print a message?',
    choices: ['// fmt.Println("Hi")', 'fmt.Println("Hi") // greet', '/* fmt.Println("Hi") */'], answer: 1, why: 'The active call is before the slashes. Everything after those slashes is a note.'
  },
  {
    title: 'Format a message',
    idea: 'A format string works like a postcard with blanks. You choose the wording, and Go fills each blank with the value you supply.',
    labels: ['%s', '%d', 'Jo has 2'],
    steps: [
      'Use `fmt.Printf` when you want to choose exactly where text goes. Its first argument is a template. The mark `%s` asks for a string, here the name Jo.',
      'The next blank, `%d`, asks for a whole number written in decimal digits. The arguments after the template fill the blanks from left to right.',
      'Unlike Println, Printf only moves to the next line if you tell it to. Inside the string, `\\n` stands for a line break. Use `%%` for a literal percent sign.'
    ],
    code: example('fmt.Printf("%s has %d apples.\\n", "Jo", 2)'), output: 'Jo has 2 apples.',
    task: 'Add a second %s for a color before apples, and add "red" after the number as the last argument.',
    question: 'Which blank fits a whole number of apples?', choices: ['%d', '%s', '%%'], answer: 0, why: 'The d means decimal integer. A whole count like 2 fits this format.'
  },
  {
    title: 'Run Go on your computer',
    idea: 'You can finish these lessons in your browser. To keep a program of your own, install Go from go.dev/dl and use a text editor and a terminal. A terminal is a window where you type commands.',
    labels: ['go version', 'main.go', 'go run'],
    steps: [
      'After installing Go, open a fresh terminal and type `go version`. Press Enter. A version number means your terminal can find Go. Use a recent Go release for these lessons.',
      'Make a folder called hello and open it in your editor. Save the code below as a plain text file named `main.go`. Open a terminal in that same folder.',
      'Enter `go run main.go` to compile and run the file in one step. To keep an executable, use `go build main.go`. You can then run `./main` on macOS or Linux, or `.\\main.exe` in PowerShell.'
    ],
    code: example('fmt.Println("It works!")'), output: 'It works!',
    task: 'Change the message and run it here. If you installed Go, copy the program to main.go, save, and run it there too.',
    question: 'Which command both compiles and runs your file?', choices: ['go version', 'go build main.go', 'go run main.go'], answer: 2, why: 'The run command builds and starts the program. The build command leaves you an executable to start separately.'
  }
]

const values: Lesson[] = [
  {
    title: 'Variables are named places',
    idea: 'Imagine a box with a label on the front. A variable gives a name to one place where you can store a value. The label stays in place as the contents change.',
    labels: ['score', 'score := 3', 'score = 7'],
    steps: [
      'Choose a useful name such as `score`. Names are case sensitive. A short name like `x` works too, but it gives the next reader less help.',
      'Inside a function, `score := 3` creates the variable and puts 3 in it. The colon and equals sign together introduce the name. Go infers a whole number type called int.',
      'An equals sign on its own assigns a new value to an existing variable. After `score = 7`, reading score gives 7. The first print already happened, so its line stays 3.'
    ],
    code: example('score := 3\nfmt.Println(score)\nscore = 7\nfmt.Println(score)'), output: '3\n7',
    task: 'Replace 7 with score + 2. Follow the old value on the right before Go stores the new value on the left.',
    question: 'The variable score already exists here. How do you replace its value with 9?', choices: ['score := 9', 'score = 9', '"score = 9"'], answer: 1, why: 'Assignment with = updates the variable. Using := with just that existing name in the same block would introduce no new variable.'
  },
  {
    title: 'Types and zero values',
    idea: 'A type tells Go which values a variable can hold and what you can do with them. A light switch has two states, while a counter needs numbers.',
    labels: ['int → 0', 'string → ""', 'bool → false'],
    steps: [
      'Write `var count int` to declare a whole number. Without a starting value Go supplies the zero value for its type. For an int, that is 0.',
      'For a string, the zero value is empty text. The format `%q` shows a quoted string, so even an empty one is easy to see.',
      'A bool is a true or false value. Its zero value is false. Writing `on = "yes"` would mix types, and Go would flag the mistake before the program runs.'
    ],
    code: example('var count int\nvar name string\nvar on bool\nfmt.Printf("%d %q %t\\n", count, name, on)'), output: '0 "" false',
    task: 'Add on = true before the print call. Then try assigning the number 1 to on and read the type error.',
    question: 'What does var name string give you?', choices: ['An empty string', 'The text name', 'The number zero'], answer: 0, why: 'Each declared type has a zero value of its own. For strings that value contains no bytes.'
  },
  {
    title: 'Constants and iota',
    idea: 'Some facts should stay fixed. A constant gives a name to a value that can be worked out when the program is compiled.',
    labels: ['const', 'iota = 0', '1, 2, 3'],
    steps: [
      'Use `const` to label a fixed value such as the number of minutes in an hour. A group inside parentheses can hold several related constants.',
      'Inside each constant group, `iota` counts specifications starting at zero. In the first line here, adding 1 gives Monday the number 1.',
      'Omitting the expression on the next lines repeats the previous expression with the new iota value. Each day gets the next number. A new group starts over.'
    ],
    code: example('const minutes = 60\nconst (\n\tmonday = iota + 1\n\ttuesday\n\twednesday\n)\nfmt.Println(minutes, monday, tuesday, wednesday)'), output: '60 1 2 3',
    task: 'Remove + 1 and check which day becomes zero.',
    question: 'Can minutes = 30 change the constant later?', choices: ['Only in main', 'Yes', 'No'], answer: 2, why: 'A constant keeps its value. Use a variable when you want to change a value as a program runs.'
  },
  {
    title: 'Arithmetic and remainders',
    idea: 'Share 13 apples between four friends without cutting any. Each friend gets three apples. There is one left. Go has operators for both answers.',
    labels: ['13 apples', '13 / 4', '13 % 4'],
    steps: [
      'An operator is a symbol that combines values. Use `+`, `-` and `*` to add, subtract and multiply. Parentheses group calculations just as in math.',
      'When both operands are integers, division with `/` discards the fractional part toward zero. Dividing 13 by 4 gives three whole apples per person.',
      'The percent sign finds the remainder. Four groups of three account for 12 apples, leaving 1. A remainder of zero would mean the apples split evenly.'
    ],
    code: example('apples := 13\nfriends := 4\nfmt.Println(apples / friends)\nfmt.Println(apples % friends)'), output: '3\n1',
    task: 'Try 14, 15 and 16 apples. Watch when the remainder goes back to zero.',
    question: 'What is 11 % 3?', choices: ['2', '3', '3.67'], answer: 0, why: 'Three groups of three use nine. Eleven minus nine leaves two.'
  },
  {
    title: 'Decimals and conversion',
    idea: 'Sometimes you can share the last piece. A floating-point type like float64 can represent fractional quantities, usually with some rounding.',
    labels: ['5 / 2 = 2', 'float64(5)', '5.0 / 2 = 2.5'],
    steps: [
      'Go infers `int` for both whole-number variables here. Their quotient is 2. Converting that result afterward would keep the lost half out of reach.',
      'Write `float64(a)` to produce a decimal-capable copy of a. The original variable keeps its type. Convert both variables so their types match for division.',
      'The quotient is now 2.5. A format like `%.1f` prints one digit after the decimal point. Converting a fraction back to int drops the fractional part toward zero.'
    ],
    code: example('a, b := 5, 2\nfmt.Println(a / b)\nfmt.Printf("%.1f\\n", float64(a) / float64(b))'), output: '2\n2.5',
    task: 'Try 7 divided by 4. Change %.1f to %.2f to show both decimal places.',
    question: 'What does float64(a / b) produce for a = 5 and b = 2 as ints?', choices: ['2.5', '2', '3'], answer: 1, why: 'The integer division inside the parentheses runs first. Only its whole result gets converted.'
  },
  {
    title: 'Strings and joining text',
    idea: 'Think of strings as strips of printed paper. You can join two strips end to end. Go keeps the original strings unchanged and gives you a new one.',
    labels: ['"Hi"', '" " + "Jo"', '"Hi Jo"'],
    steps: [
      'A string can contain spaces, punctuation and letters. You can write special characters inside double quotes, such as `\\n` for a new line.',
      'Between two strings the plus sign joins them, a process called concatenation. Include a space yourself if you want one. Strings are immutable, so the original letters stay as they were.',
      'The variable `greeting` holds the joined result. You can assign a different string to a variable even though you cannot edit individual bytes of a string in place.'
    ],
    code: example('word := "Hi"\nname := "Jo"\ngreeting := word + " " + name\nfmt.Println(greeting)\nfmt.Println(word)'), output: 'Hi Jo\nHi',
    task: 'Replace the space with ", " and add + "!" after name. Check whether word changes.',
    question: 'What is "2" + "3"?', choices: ['5', '2 3', '23 as text'], answer: 2, why: 'Both values have quotes. The plus sign joins two strings without adding a space.'
  },
  {
    title: 'Bytes, runes and Unicode',
    idea: 'A byte is a small unit of storage. A string stores bytes. Text often uses UTF-8, a system that can use several bytes to encode one Unicode code point, called a rune in Go.',
    labels: ['"café"', '5 bytes', '4 runes'],
    steps: [
      'The built-in function `len` counts bytes in a string. The letters c, a and f each take one byte in UTF-8. This é takes two.',
      'A byte is another name for uint8, an unsigned 8-bit number. Indexing the string with `s[0]` gives the first byte. Counting starts at 0.',
      'Converting with `[]rune(s)` makes a list of decoded code points. There are four here. Some symbols you see as one character combine several code points, so even a rune count can differ from a visual count.'
    ],
    code: example('s := "café"\nfmt.Println(len(s))\nfmt.Println(len([]rune(s)))\nfmt.Printf("%c\\n", s[0])'), output: '5\n4\nc',
    task: 'Replace café with cafe and compare the two lengths. Then try a single smiling emoji.',
    question: 'What does len count on a Go string?', choices: ['Bytes', 'Words', 'Visible letters'], answer: 0, why: 'A string holds bytes. Measuring the decoded runes is a separate operation.'
  },
  {
    title: 'Comparisons and logic',
    idea: 'A comparison asks a yes-or-no question. A ride might require both a ticket and a minimum height. You can combine those conditions into one decision.',
    labels: ['125 >= 120', 'ticket = true', 'both true'],
    steps: [
      'Comparisons produce a bool. Read `>=` as greater than or equal to. Use `==` to compare two values for equality and `!=` to ask whether they differ.',
      'The operator `&&` means both conditions must be true. With `||`, either one is enough. A leading `!` flips true to false and false to true.',
      'Go stops as soon as the answer is clear. If the left side of && is false, it skips the right side. This lets you check a divisor is nonzero before dividing.'
    ],
    code: example('height := 125\nticket := true\nfmt.Println(height >= 120 && ticket)\nfmt.Println(!ticket)'), output: 'true\nfalse',
    task: 'Change height to 119. Compare the result with && and then with ||.',
    question: 'Which expression is true?', choices: ['false && true', '!true', 'true || false'], answer: 2, why: 'The OR operator needs at least one true condition. Its first condition is already true.'
  },
  {
    title: 'Several values at once',
    idea: 'Swapping name tags by hand is awkward if you have nowhere to put the first tag. Go can read both old values before it starts replacing them.',
    labels: ['A, B', 'read B, A', 'B, A'],
    steps: [
      'Use commas to declare two variables together. In `left, right := "A", "B"`, each name receives the value in the matching position.',
      'For an ordinary swap, Go evaluates both values on the right first. Here they are B and A. The old values are still available while it does this.',
      'Go then assigns B to left and A to right. A single equals sign is enough because both names already exist.'
    ],
    code: example('left, right := "A", "B"\nleft, right = right, left\nfmt.Println(left, right)'), output: 'B A',
    task: 'Replace the swap with two separate lines, left = right and then right = left. Look for the lost A.',
    question: 'Why does the one-line swap keep both values?', choices: ['Go sorts the letters', 'Both sources are read before assignment', 'The names change places'], answer: 1, why: 'By the time left receives B, the original A has already been read for right.'
  },
  {
    title: 'Integer sizes and bits',
    idea: 'A bit is one binary digit, either zero or one. Eight bits form a byte. Small on-off settings can live side by side in a single number.',
    labels: ['0001', '0010', '0011'],
    steps: [
      'Unsigned types like `uint8` hold nonnegative whole numbers. Eight bits provide 256 patterns, from 0 through 255. A signed int8 uses the same space for −128 through 127.',
      'The shift `1 << 1` moves a one left by one place, making 2. The bitwise OR operator `|` combines the two patterns. Use `%04b` to show at least four binary digits.',
      'Bitwise AND, written `&`, keeps bits that are on in both numbers. Comparing the result with zero tests whether a particular setting is on. Use `&^` to clear a bit and `^` to toggle it.'
    ],
    code: example('var read uint8 = 1\nvar write uint8 = 1 << 1\nflags := read | write\nfmt.Printf("%04b\\n", flags)\nfmt.Println(flags&write != 0)'), output: '0011\ntrue',
    task: 'Add flags = flags &^ write before printing. Look for the missing bit and a false result.',
    question: 'What is 1 << 2 in decimal?', choices: ['2', '4', '12'], answer: 1, why: 'Start at 1 and double twice as the bit moves two places left.'
  },
  {
    title: 'Defined types and aliases',
    idea: 'A distance in meters and a time in seconds can both be numbers. A distinct type helps Go catch an accidental mix-up before you run the program.',
    labels: ['int', 'type Meters', 'Meters(5)'],
    steps: [
      'The declaration `type Meters int` makes a new type with int underneath. A variable of type Meters can represent a whole distance.',
      'Writing `type Count = int` instead creates an alias, another spelling for exactly the same type. The equals sign makes a difference here.',
      'To deliberately use a Count as Meters, convert it with `Meters(n)`. The format `%T` reveals the type Go sees for each argument.'
    ],
    code: example('type Meters int\ntype Count = int\nvar n Count = 5\nd := Meters(n)\nfmt.Printf("%T %T\\n", n, d)'), output: 'int main.Meters',
    task: 'Turn Meters into an alias by adding = before int. Check the two type names again.',
    question: 'Which declaration creates a distinct type?', choices: ['type Age int', 'type Age = int', 'var age int'], answer: 0, why: 'A type definition gives Age an identity of its own. The alias simply gives int another name.'
  }
]

const flow: Lesson[] = [
  {
    title: 'Choose a path with if',
    idea: 'At a fork in a path, a sign tells you which way to go. An if statement chooses a block of code by checking whether a condition is true.',
    labels: ['coins := 5', 'coins >= 3?', 'Buy tea'],
    steps: [
      'A cup of tea costs three coins. We have five. The question after `if` must produce a bool. Go does not require parentheses around the condition.',
      'Five is at least three, so Go runs the instructions in the first pair of braces. An `else if` can check another condition when the first one fails.',
      'The final `else` gives a fallback. Only one branch runs here. Keep else on the same line as the preceding closing brace so Go reads them together.'
    ],
    code: example('coins := 5\nif coins >= 3 {\n\tfmt.Println("Buy tea")\n} else {\n\tfmt.Println("Save up")\n}'), output: 'Buy tea',
    task: 'Test the boundary with 3 coins, then with 2. Can you predict the message for both?',
    question: 'What happens with exactly three coins?', choices: ['Buy tea', 'Save up', 'Both messages'], answer: 0, why: 'The equals part of >= includes the price itself. The true branch runs once.'
  },
  {
    title: 'Keep names in scope',
    idea: 'A block of code has its own set of names. Think of a notebook kept inside a classroom. You can refer to it inside the room, but the name may mean something else outside.',
    labels: ['n = 8', 'inner n = 2', 'outer n = 8'],
    steps: [
      'The variable in main is visible from its declaration to the end of its block. That region is called its scope.',
      'Using `n := 2` inside the nested braces creates another n. The inner name temporarily hides the outer one. This is called shadowing.',
      'After the inner block ends, the outer n is visible again. For a short-lived check you can also declare a variable before the condition in an if statement, separated by a semicolon.'
    ],
    code: example('n := 8\nif n > 0 {\n\tn := 2\n\tfmt.Println(n)\n}\nfmt.Println(n)'), output: '2\n8',
    task: 'Use n = 2 inside the block instead. Does the second line of output still show 8?',
    question: 'Why is the last value still 8 in the original program?', choices: ['If always restores all values', 'The inner declaration creates a separate variable', 'Go skips the inner print'], answer: 1, why: 'The two variables share a spelling. The declaration inside the smaller block leaves the outer value alone.'
  },
  {
    title: 'Match cases with switch',
    idea: 'A switch works like the buttons on a vending machine. One choice selects one action. A default handles an unfamiliar choice.',
    labels: ['drink = tea', 'case "tea"', 'Hot'],
    steps: [
      'Put the value you want to inspect after `switch`. Each `case` lists one or more values that could match. A colon starts the action for that case.',
      'Cases are checked from top to bottom. The first match runs and normally ends the switch automatically. An explicit `fallthrough` can continue into the next case body without checking its condition.',
      'If nothing matches, the `default` branch runs when present. You can also leave off the switch value and give each case its own true-or-false condition.'
    ],
    code: example('drink := "tea"\nswitch drink {\ncase "tea", "coffee":\n\tfmt.Println("Hot")\ncase "juice":\n\tfmt.Println("Cold")\ndefault:\n\tfmt.Println("Ask first")\n}'), output: 'Hot',
    task: 'Try juice, then water. Add a new case that handles water.',
    question: 'Which value also selects Hot?', choices: ['water', 'juice', 'coffee'], answer: 2, why: 'The first case lists two possible matches separated by a comma.'
  },
  {
    title: 'Repeat with a for loop',
    idea: 'A loop repeats a block of instructions. To count three claps, decide where to start, when to keep going and how to move to the next clap.',
    labels: ['i := 1', 'i <= 3', '1, 2, 3'],
    steps: [
      'In the first part of the loop header, `i := 1` sets a counter once. The two semicolons divide the header into three parts.',
      'Before each pass, Go checks `i <= 3`. If true, the body prints the counter. Then `i++` increases it by one.',
      'The last print is 3. The counter becomes 4, so the next check fails and the loop ends. A single pass through a loop is called an iteration.'
    ],
    code: example('for i := 1; i <= 3; i++ {\n\tfmt.Println(i)\n}'), output: '1\n2\n3',
    task: 'Replace <= with <. Look at the last number printed and explain why it changed.',
    question: 'When does i++ run here?', choices: ['After each pass through the body', 'Before the first check', 'Only when the loop ends'], answer: 0, why: 'The last part of the header runs after a normal iteration, before the next condition check.'
  },
  {
    title: 'Loop until a condition changes',
    idea: 'You may know when a job is done without knowing how many attempts it will take. A loop with only a condition is a good fit.',
    labels: ['start at 1', 'double it', 'stop at 8'],
    steps: [
      'Start with one seed. While the count is below eight, keep doubling it. Go uses `for` for this kind of loop too.',
      'The shorthand `seeds *= 2` multiplies the current value by two and stores the result back. The values become 2, 4, then 8.',
      'The next check is false, so Go continues after the loop. A bare `for { }` has no stop condition. Give it a way out, such as a break, to avoid running forever.'
    ],
    code: example('seeds := 1\nfor seeds < 8 {\n\tseeds *= 2\n}\nfmt.Println(seeds)'), output: '8',
    task: 'Set the target to 10. Predict why the final count goes beyond the target.',
    question: 'If seeds starts at 8, how often does the body run?', choices: ['Once', 'Zero times', 'Eight times'], answer: 1, why: 'Go checks the condition before starting the body. Eight is already big enough.'
  },
  {
    title: 'Skip or stop',
    idea: 'When checking numbered tickets, you might skip an invalid ticket or stop once the room fills. Go has a separate instruction for each action.',
    labels: ['1, 2, 3, 4, 5', 'skip 2', 'stop at 4'],
    steps: [
      'When i reaches 2, `continue` skips the rest of this pass. The loop still performs its increment and checks the condition again.',
      'The next value is 3, so it prints normally. At 4, `break` exits the loop immediately. The print call never sees 4 or 5.',
      'Inside nested loops, a break targets the nearest surrounding loop or switch here. You can put a label like `outer:` before a loop and use `break outer` to exit that loop from deeper inside.'
    ],
    code: example('for i := 1; i <= 5; i++ {\n\tif i == 2 {\n\t\tcontinue\n\t}\n\tif i == 4 {\n\t\tbreak\n\t}\n\tfmt.Println(i)\n}'), output: '1\n3',
    task: 'Change break to continue and check whether 5 now reaches the printer.',
    question: 'Which keyword skips just the current pass?', choices: ['break', 'else', 'continue'], answer: 2, why: 'Continue goes on to the next iteration. Break exits the loop.'
  },
  {
    title: 'Walk through a range',
    idea: 'Use range when you want to visit a series of values one at a time. It can count off a number of turns or walk through text.',
    labels: ['"Aé!"', '0, 1, 3', '3 turns'],
    steps: [
      'On a string, `range` decodes one rune at a time. It gives you the byte position and the rune itself. Here `pos` and `letter` are names we chose.',
      'The letter é occupies two bytes. Its position is 1 and the next position is 3. Use `_` in place of a name to ignore a result you do not need.',
      'Since Go 1.22, range over the integer 3 gives three turns with values 0, 1 and 2. A counter declared with := in the loop header has a separate variable for each iteration in modern Go.'
    ],
    code: example('for pos, letter := range "Aé!" {\n\tfmt.Printf("%d %c\\n", pos, letter)\n}\nfor i := range 3 {\n\tfmt.Println(i)\n}'), output: '0 A\n1 é\n3 !\n0\n1\n2',
    task: 'Replace é with e and change the integer to 4. Which byte offset and final count change?',
    question: 'Why is the exclamation mark at offset 3?', choices: ['Positions start at 1', 'The two preceding runes take three bytes', 'Range skips punctuation'], answer: 1, why: 'A takes one byte and é takes two. The next byte position is 3 because positions start at zero.'
  }
]

export const basics: Chapter[] = [
  {title: 'Getting started', description: 'Meet Go, read your first program and make it say hello.', lessons: first},
  {title: 'Variables & types', description: 'Give values names and work with text, numbers and logic.', lessons: values},
  {title: 'Control flow', description: 'Make decisions, repeat actions and trace a program’s path.', lessons: flow}
]
