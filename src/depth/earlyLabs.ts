import type {Workshop} from './workshops'

function program(body:string, helper='') {
  const lines = body.split('\n').map(line=>'\t'+line).join('\n')
  return 'package main\n\nimport "fmt"\n\n'+helper+'func main() {\n'+lines+'\n}'
}

const race = 'fmt.Println("On your marks!")\n'
const fruit = 'prices := map[string]int{"lime": 0}\n'
const dial = 'fmt.Println(*p)\n*p = 4\nfmt.Println(*p)'
const fares = 'fmt.Println(fare(7), fare(13))'
const freeRide = 'func fare(age int) int {\n\tif age < 10 {\n\t\treturn 0\n\t}\n'

export const earlyLabs: Record<string, Workshop> = {
  '1.1': {
    title: 'Why is the starting line silent?',
    setup: 'You are in charge of the loudspeaker at a race. One line tells the runners to get ready and the next starts the race. The first line looks fine. Will the runners at least hear that one before anything goes wrong?',
    broken: program(race+'Println("Go!")'),
    diagnostic: 'undefined: Println',
    cause: 'Go checks the program before it lets either instruction run. The import makes a package available by the name `fmt`. A package groups related tools together. The dot tells Go to look inside that package for a particular tool. On the second line Go looks for a name called `Println` in the program itself and comes up empty.',
    fixed: program(race+'fmt.Println("Go!")'),
    output: 'On your marks!\nGo!',
    takeaway: 'A little extra typing makes the origin of the tool visible on every line. Two packages could even have a tool with the same name. Try removing the prefix from the first call only. The error moves with the typo and the whole race still waits for a successful build.'
  },
  '2.1': {
    title: 'Catch a missing bonus',
    setup: 'A treasure chest should pay out two extra gems. The player starts with six, and the program has a name for the bonus. Read the print line and trace which numbers actually make it to the scoreboard.',
    broken: program('gems := 6\nbonus := 2\nfmt.Println(gems)'),
    diagnostic: 'declared and not used: bonus',
    cause: 'Naming a number does nothing to the other variables in the room. The compiler can see that the function creates a local variable called `bonus` and never reads it. Rejecting unused local variables helps catch missing work like this before a player discovers the prize has vanished.',
    fixed: program('gems := 6\nbonus := 2\ngems = gems + bonus\nfmt.Println(gems)'),
    output: '8',
    takeaway: 'An easy way to fool yourself is to print `gems + bonus` without saving the result. You see eight gems on screen but still have six to spend. Try that version and add a second line that prints just `gems` to audit the wallet.'
  },
  '3.1': {
    title: 'Two gates at the water slide',
    setup: 'The blue slide admits riders from 120 through 150 centimeters tall. A sign at the entrance uses a single run of numbers and comparison signs. Can the computer read it in the same way as the person checking tickets?',
    broken: program('height := 135\nif 120 <= height <= 150 {\n\tfmt.Println("Blue slide!")\n}'),
    diagnostic: 'mismatched types untyped bool and untyped int',
    cause: 'Go groups the left comparison first. At 135 centimeters, `120 <= height` produces `true`. The next comparison would have to decide whether `true` is at most 150. A yes-or-no answer has no height, so the compiler rejects the expression. Give each gate its own complete question about the rider.',
    fixed: program('height := 135\nif 120 <= height && height <= 150 {\n\tfmt.Println("Blue slide!")\n}'),
    output: 'Blue slide!',
    takeaway: 'With `&&`, both gates must open. Try 119, 120, 150 and 151. Then try joining the checks with `||`. Even a rider who is too tall passes the lower check, so that rule would admit everyone.'
  },
  '4.2': {
    title: 'Find the missing fare',
    setup: 'A ferry carries children under ten for free. Everyone else pays three coins. Try following the function twice, once with a seven-year-old passenger and once with a teenager. Where does each price come from?',
    broken: program(fares, freeRide+'}\n\n'),
    diagnostic: 'missing return',
    cause: 'The final `int` in the heading promises a number to every caller that gets an answer. The child takes the early exit with zero. The teenager walks straight past that exit and reaches the closing brace with no answer. Go checks the function body itself. Even removing the teenage passenger from the call would leave the missing path.',
    fixed: program(fares, freeRide+'\treturn 3\n}\n\n'),
    output: '0 3',
    takeaway: 'Returning zero ends that call immediately. Only passengers who missed the first exit reach the three-coin fare. Try adding a one-coin fare for ages ten through twelve by placing a second check for `age < 13` between those exits. The order saves you a second check of the lower boundary.'
  },
  '6.2': {
    title: 'Where did the second answer go?',
    setup: 'The fruit stand is giving away limes. The cashier needs to distinguish a real price of zero from a missing price. The program saves the result of a lookup and then tries to unpack it into a price and a presence flag.',
    broken: program(fruit+'saved := prices["lime"]\nprice, listed := saved\nfmt.Println(price, listed)'),
    diagnostic: 'assignment mismatch: 2 variables but 1 value',
    cause: 'Go looks at the assignment containing the map lookup to decide which answers you want. A single destination asks for just an integer. By the time the next line runs, `saved` would hold only zero. Nothing inside that integer records which key produced it or whether the key existed.',
    fixed: program(fruit+'price, listed := prices["lime"]\nfmt.Println(price, listed)'),
    output: '0 true',
    takeaway: 'Ask for both pieces of information at the point where Go can still supply them. Look up `"plum"` instead and leave the map alone. The amount stays zero and the flag changes. Keeping both answers lets the cashier give away limes without accidentally giving away plums.'
  },
  '7.1': {
    title: 'Can a dial point at a calculation?',
    setup: 'A tiny radio starts on channel three. We calculate the starting channel by adding one and two, then want the tuning dial to switch it to four. The dial needs a pointer. What exactly should that pointer lead to?',
    broken: program('p := &(1 + 2)\n'+dial),
    diagnostic: 'cannot take address of',
    cause: 'The compiler can work out the value of `1 + 2` before the radio even starts. The expression describes a number without identifying a variable you can update. A pointer needs a particular storage location. Giving the computed result a home in `channel` creates a place that the dial can revisit.',
    fixed: program('channel := 1 + 2\np := &channel\n'+dial),
    output: '3\n4',
    takeaway: 'Two radios can start at the same number and still have separate dials. Add `other := channel` before the change, then print both variables afterward. Only `channel` moves to four. Its address identifies which three you wanted to replace.'
  },
  '8.6': {
    title: 'What kind of empty did you mean?',
    setup: 'A museum has two empty display cases. One has no label. The other has a label promising a pointer to an integer, though the pointer leads nowhere. Can a short variable declaration guess which sort of emptiness you wanted?',
    broken: program('exhibit := nil\nfmt.Println(exhibit == nil)'),
    diagnostic: 'use of untyped nil in assignment',
    cause: 'A short declaration needs enough information on the right to choose a type for the new variable. The word `nil` alone fits several types, each with its own operations. Go cannot decide whether you intend to follow a pointer, look up a map entry or carry a value in an interface. Declare the type to settle the question.',
    fixed: program('var exhibit any = nil\nvar label *int = nil\nfmt.Println(exhibit == nil, label == nil)\nexhibit = label\nfmt.Println(exhibit == nil, label == nil)'),
    output: 'true true\nfalse true',
    takeaway: 'The second line can feel like a magic trick. Assigning the pointer to the interface preserves the pointer’s type. The case now has a label, even though the pointer still leads nowhere. Add `fmt.Printf("%T", exhibit)` at the end to read that label directly.'
  }
}
