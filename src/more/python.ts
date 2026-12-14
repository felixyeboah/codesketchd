import type {ExtraChapter} from './types.ts'

export const morePython: ExtraChapter[] = [
  {
    title: 'Clean and format text',
    description: 'Turn a messy order into a reliable menu lookup, a kitchen list and a neat printed ticket.',
    lessons: [
      {
        title: 'Recognise tea in disguise',
        idea: 'The menu says tea. A customer types it with capitals and a few stray spaces. Can the till recognise the drink without changing what the customer typed?',
        labels: ['Raw order', 'Trim edges', 'Compare'],
        board: ['box TeA','machine strip','screen True'],
        steps: [
          'Spaces between quotes are real characters. The raw order has two before the T and two after the A.',
          '`strip()` returns text with whitespace removed at both ends. `casefold()` takes that result and prepares it for comparison without case distinctions.',
          'Compare the cleaned text with the menu key. The original spelling is still available if you need to show the customer what they entered.'
        ],
        code: `raw = "  TeA  "
key = raw.strip().casefold()
print(key == "tea")
print(len(raw), len(key))`,
        output: 'True\n7 3',
        task: 'Add a space between e and A. Predict both lengths, then run it. Which spaces survive?',
        question: 'What does `"  Hot Tea  ".strip().casefold()` return?',
        choices: ['hottea','hot tea','Hot Tea'], answer: 1,
        why: 'The two methods handle separate jobs. Strip removes the outer spaces and casefold keeps the space between words.',
        reading: [
          'Why do we keep two names for one order?',
          'A receipt can preserve what someone typed while the lookup uses a consistent spelling. Strings are immutable. Each method supplies a result without changing its input. Read the chain from left to right. The second dot selects a method on the result of the first call. Apply the same cleaning rule to menu keys and incoming orders so the comparison is fair.',
          'Cleaning can merge different labels. For a case-sensitive code like `Tea7`, decide whether `tea7` really should count as the same code before folding.',
          'Does case folding always preserve length?',
          'Try `print("Straße".casefold())`. The German letter ß becomes two s characters. The result is `strasse`. Count after cleaning if you need the length of the key.'
        ],
        experiment: ['raw.strip().casefold()', 'raw.casefold()', 'Changing the case leaves all four spaces. Equality checks those characters too, so the comparison fails and both strings have length seven.', 'False\n7 7'],
        notes: [
          ['Store the order exactly as received.','raw','"  TeA  "','The quotes mark boundaries. Everything inside them, including whitespace, contributes to the text.','Print `repr(raw)` to see quotes around the spaces.'],
          ['Remove outer whitespace, then fold the case.','key','tea','The temporary result of `strip()` is `"TeA"`. The second call receives that value.','Keep only `raw.strip()`. Length becomes three, but the capitals still matter.'],
          ['Compare the cleaned order with the menu spelling.','Match','True','Two equal strings have the same sequence of characters. Python does no automatic trimming here.','Compare with `"Tea"`. That capital T makes the answer false.'],
          ['Count both versions.','Output','True\n7 3','The original still contains seven characters. A method call on a string leaves other users of the string untouched.','Replace `len(raw)` with `len(raw.strip())`. Both counts become three.']
        ]
      },
      {
        title: 'Break an order into words',
        idea: 'The front desk sends one line of text. The kitchen wants a list of items with a clear divider between them.',
        labels: ['One line','Three words','Kitchen slip'],
        board: ['page order','array tea bun egg','screen tea/bun/egg'],
        steps: [
          'Start with a single string. The space between tea and bun has been typed twice.',
          'Call `split()` without a separator. Each run of whitespace serves as one boundary and the result is a list of words.',
          'The slash string supplies `join`. It slips between neighbouring items as Python builds a new string.'
        ],
        code: `order = "tea  bun egg"
items = order.split()
slip = "/".join(items)
print(len(items), slip)`,
        output: '3 tea/bun/egg',
        task: 'Change the separator to `" + "`. Then try an order consisting of only spaces. How many items reach the kitchen?',
        question: 'How many slashes appear when you join four words with `"/"`?',
        choices: ['Three','Four','Five'], answer: 0,
        why: 'Four words leave three gaps. The first and last words have no extra separator on the outer edges.',
        reading: [
          'Why does the separator come first?',
          'The separator knows what belongs in each gap. Pass it any sequence of strings, such as a list or tuple, and it can build the result. The empty string works too. Joining with `""` puts the words directly next to each other. Keeping the words in a separate list means you can reuse them for a shopping list and a receipt.',
          'A quantity like the integer 2 cannot go straight into a string join. Decide how to display it first. Try `"/".join(["tea", str(2)])`.',
          'Can we reconstruct the exact order by joining with one space?',
          'No. The default split forgets where there were multiple spaces. Keep the original text if that spacing matters.'
        ],
        experiment: ['order.split()', 'order.split(" ")', 'An explicit space marks each individual break. The two adjacent spaces leave an empty string between them. The kitchen now sees four fields.', '4 tea//bun/egg'],
        notes: [
          ['Put all three items in one string.','order','tea  bun egg','At this point an index refers to one character. The order has no idea where a word ends.','Print `order[0]`. It gives the single letter t.'],
          ['Create a list of words.','items','tea, bun, egg','Default splitting also recognises tabs and line breaks, making it useful for casually typed lists.','Print `items[0]` to see the whole word tea.'],
          ['Join the words with slashes.','slip','tea/bun/egg','The join returns text. The list keeps the same three elements for other uses.','Try `"\\n".join(items)` to give each snack its own line.'],
          ['Show the item count and the finished slip.','Output','3 tea/bun/egg','Counting the list gives an item count. Counting the slip would include its letters and separators.','Replace `len(items)` with `len(slip)`. It counts eleven characters.']
        ]
      },
      {
        title: 'Print a numbered ticket',
        idea: 'A small printer needs numbers like 007 and 105 to occupy the same width. An f-string lets you choose how each value should look.',
        labels: ['Ticket 7','Pad to 3','Print total'],
        board: ['box 7','machine 03d','screen #007 | 750'],
        steps: [
          'Keep the ticket number as an integer. You still want to add one when the next customer arrives.',
          'The `f` before a quoted message tells Python to evaluate the expressions in braces. A colon introduces display instructions.',
          'Print the padded ticket beside a freshly calculated total. The padding exists in the message alone.'
        ],
        code: `ticket = 7
cups = 3
label = f"#{ticket:03d} | {cups * 250} cents"
print(label)
print(ticket + 1)`,
        output: '#007 | 750 cents\n8',
        task: 'Change the width to four digits and serve five cups. Try a ticket with five digits too.',
        question: 'What is `f"{1234:03d}"`?',
        choices: ['"123"','"234"','"1234"'], answer: 2,
        why: 'Three is a minimum width. Formatting leaves all four digits available so the ticket keeps its identity.',
        reading: [
          'What happens inside the braces?',
          'Look at `{ticket:03d}` in two pieces. Python looks up the expression on the left of the colon. It asks that value to format itself using the instructions on the right. Here `0` fills missing places with zeros, `3` sets the minimum width and `d` asks for decimal integer digits. The next pair of braces can contain a calculation because it gets its own evaluation.',
          'The letter `d` expects an integer. If the ticket came in as the text `"7"`, decide whether to convert it to an integer before printing.',
          'If the ticket number changes later, will the label update itself?',
          'The f-string has already produced ordinary text. Change `ticket` and print the old label to check. Build another label when the next order arrives.'
        ],
        experiment: [':03d', ':05d', 'Two more zeros fill the extra positions. The integer and the cost are unchanged, so the next number is still 8.', '#00007 | 750 cents\n8'],
        notes: [
          ['Keep the ticket as a number.','ticket','7','A display format can change independently of the arithmetic.','Start at 99. The label reads 099 and the next ticket is 100.'],
          ['Count the drinks.','cups','3','Giving quantity a name makes the pricing calculation easier to read and change.','Set cups to zero. The label still has a ticket number, but the total is zero.'],
          ['Build the message from text, a formatted number and a calculation.','label','#007 | 750 cents','Python evaluates the expressions when it reaches this assignment. The literal words and punctuation stay in place.','Remove the `f` prefix. The braces and expressions appear as ordinary text.'],
          ['Send one finished string to the printer.','Printed','#007 | 750 cents','Print receives the completed label. It has no knowledge of the original format instructions.','Insert `cups = 4` immediately above this print. The label still shows 750.'],
          ['Use the original ticket in arithmetic.','Output','#007 | 750 cents\n8','Adding one works because the original number never acquired those leading zeros.','Format that result too with `print(f"{ticket + 1:03d}")`.']
        ]
      }
    ]
  },
  {
    title: 'Slice and reshape',
    description: 'Cut out part of a queue, build a fresh list from a rule and pair two collections without counting positions by hand.',
    lessons: [
      {
        title: 'Cut a slice from a queue',
        idea: 'The first sandwich is already packed. Which three tickets come next? A slice takes a stretch of a sequence in one operation.',
        labels: ['Five orders','Take B to D','Step by two'],
        board: ['array A B C D E','array B C D','array A C E'],
        steps: [
          'Count the five positions from zero. Ticket B occupies position 1.',
          'In `queue[1:4]`, start at index 1 and stop just before index 4. The result contains B, C and D.',
          'A second slice uses a step of two. Starting from index 0, it visits positions 0, 2 and 4.'
        ],
        code: `queue = ["A", "B", "C", "D", "E"]
batch = queue[1:4]
print(batch)
print(queue[::2])`,
        output: "['B', 'C', 'D']\n['A', 'C', 'E']",
        task: 'Get the last two tickets with `queue[-2:]`. Then reverse the queue with `queue[::-1]`. Print the original to check its order.',
        question: 'Which slice gives C and D?',
        choices: ['`queue[2:3]`','`queue[3:5]`','`queue[2:4]`'], answer: 2,
        why: 'C is at 2 and D is at 3. Stop before E at 4.',
        reading: [
          'Why is the stop position outside the slice?',
          'Picture cuts between five ticket stubs. Cut once just before B and once just before E. Those boundaries are 1 and 4. Their difference tells you how many stubs you lifted. Two adjacent slices, `queue[:2]` and `queue[2:]`, fit back together without losing or repeating a ticket. A list slice copies the selected references into a new outer list.',
          'Slices tolerate a stop beyond the end. A single index past the end raises `IndexError`. A step of zero raises `ValueError` because the position could never advance.',
          'Would taking a batch remove the orders from the queue?',
          'No. To serve the first two and keep the rest, assign `queue = queue[2:]`. Other names that pointed at the old list can still see all five.'
        ],
        experiment: ['queue[1:4]', 'queue[1:4:2]', 'The third number sets the stride. Starting at one, the next position is three. Five is already beyond the stop.', "['B', 'D']\n['A', 'C', 'E']"],
        notes: [
          ['Put the tickets in arrival order.','queue','A B C D E','A list records order, so the position tells us who arrived first.','Put X at the front. Index 1 now selects A.'],
          ['Copy the tickets from positions one through three.','batch','B C D','The slice allocates a new list. Replacing one of its slots does not replace a slot in the queue.','Set `batch[0] = "Z"` after this line. Then check `queue[1]`.'],
          ['Display the three selected tickets.','Printed','B C D','The brackets and commas are how Python displays a list. They are separate from the ticket values.','Try `print(*batch)` to pass the three strings to print separately.'],
          ['Take every second ticket starting at the beginning.','Output',"['B', 'C', 'D']\n['A', 'C', 'E']",'The two empty positions around the first colon leave the start and stop at their defaults. The final 2 controls the spacing.','Use `queue[1::2]` to see the other two tickets.']
        ]
      },
      {
        title: 'Make a list with one rule',
        idea: 'Some tables have already paid. Turn the remaining cup counts into bills using a list comprehension.',
        labels: ['Four counts','Keep positive','Price each'],
        board: ['array 2 0 1 3','test n>0','array 500 250 750'],
        steps: [
          'Read the counts from left to right. Each number becomes `n` for one turn.',
          'Keep a turn only when `n > 0`. The zero never reaches the multiplication.',
          'For each kept number, calculate its bill and put that result in a fresh list.'
        ],
        code: `counts = [2, 0, 1, 3]
bills = [n * 250 for n in counts if n > 0]
print(bills)
print(sum(bills))`,
        output: '[500, 250, 750]\n1500',
        task: 'Write a second comprehension that lists only cup counts of at least two. Print it beside the bills.',
        question: 'Which expression controls whether an item gets into the result?',
        choices: ['`n * 250`','`if n > 0`','`sum(bills)`'], answer: 1,
        why: 'The condition is the admission rule. The multiplication decides what to store for an admitted count.',
        reading: [
          'Why does the calculation appear first?',
          'A comprehension begins by describing the shape of one output. To trace it, start in the middle at `for n in counts`. Check the condition at the end, then return to the expression at the front. The first turn contributes 500. The second contributes nothing. This is the same pattern as starting with an empty list and appending inside an if statement in a loop.',
          'Removing a zero also removes its position. If the cashier needs one bill per table, keep the zero or store a table number with every result.',
          'What is the bill list when all four tables have paid?',
          'Every turn fails the condition. The comprehension produces `[]` and `sum([])` gives zero. No special branch is needed.'
        ],
        experiment: ['if n > 0','if n >= 2','The table with one cup now stays out too. The two remaining bills add up to 1,250 cents.', '[500, 750]\n1250'],
        notes: [
          ['Record a count for each table, including the paid one.','counts','2, 0, 1, 3','Keeping the input separate lets you try different rules against the same customers.','Change the zero to one. Four bills now qualify.'],
          ['Filter each count and calculate its cost.','bills','500, 250, 750','The square brackets create the complete list immediately. The temporary name n belongs to the comprehension.','Remove `if n > 0`. The list gains a zero but the total stays the same.'],
          ['Check the individual charges.','Printed','[500, 250, 750]','Looking at the intermediate result helps you spot missing tables even when the final sum seems right.','Print `counts` here too. Its zero is still there.'],
          ['Add the charges and print the total.','Output','[500, 250, 750]\n1500','The sum uses cents because each input has already been converted from cups to cents.','Compare `sum(counts)`. It gives six cups, a different unit.']
        ]
      },
      {
        title: 'Match labels with prices',
        idea: 'One clerk wrote down drinks. A second clerk wrote down prices in the same order. Use zip to bring corresponding entries together.',
        labels: ['Two rows','Pair in order','Print menu'],
        board: ['array tea milk','array 250 180','record tea 250'],
        steps: [
          'Keep names and prices in two rows. Position zero on one row goes with position zero on the other.',
          'Each turn of `zip` asks both rows for their next item. The loop unpacks that pair into a drink and a price.',
          'After the last price, there is no complete pair left. The loop ends.'
        ],
        code: `names = ["tea", "milk"]
prices = [250, 180]
for name, price in zip(names, prices):
    print(name, price)`,
        output: 'tea 250\nmilk 180',
        task: 'Give cocoa a price by extending both rows. Then swap only the names and see who gets the wrong price.',
        question: 'How many pairs come from two names and four prices by default?',
        choices: ['Two','Four','Six'], answer: 0,
        why: 'A complete pair needs a value from each row. When names run out, zip stops.',
        reading: [
          'Does zip know which price belongs to tea?',
          'It knows only the order in which the two inputs produce values. It creates an iterator, a source of items you can request one at a time. On each turn it builds one tuple, such as `("tea", 250)`. Unpacking assigns the two fields before the body runs. This works well when both rows come from the same form. If two people sorted their rows differently, match records by a shared key instead.',
          'Extra items can disappear silently. On Python 3.10 or later, `zip(names, prices, strict=True)` raises an error when the loop reaches a mismatch. On earlier versions compare the lengths of these lists first.',
          'How can we look up a price later without searching every pair?',
          'Build `menu = dict(zip(names, prices))`. Then `menu["milk"]` gives 180. Repeated names would share a key, with the last price taking its place.'
        ],
        experiment: ['[250, 180]', '[250]', 'One price yields one pair. The second name is still present in the input, but it never reaches the loop body.', 'tea 250'],
        notes: [
          ['Record drinks in menu order.','names','tea, milk','The first drink will get the first price regardless of how the words sort alphabetically.','Try `["milk", "tea"]` without changing the prices.'],
          ['Give each position a price.','prices','250, 180','The two lists have equal lengths. That is a useful property to check when importing a menu.','Append 99 to this list alone. No third line is printed.'],
          ['Request and unpack the next pair.','First pair','tea, 250','The comma in the loop target lets Python bind one name to each field of the tuple.','Use `for pair in zip(names, prices):` and print `pair` in the body to inspect the tuple.'],
          ['Print one row per complete pair.','Output','tea 250\nmilk 180','The indented instruction runs twice. Each call uses the values provided on its own turn.','Swap the print arguments to put the price first.']
        ]
      }
    ]
  },
  {
    title: 'Functions as tools',
    description: 'Pass a rule into a sorter, build a custom price calculator and wrap a function to give it an extra job.',
    lessons: [
      {
        title: 'Give a sorter its own rule',
        idea: 'There is room for three short names on the chalkboard. Arrange the menu by word length, even if alphabetical order would put bread first.',
        labels: ['Read words','Measure each','Shortest first'],
        board: ['array bread tea pie','array 5 3 3','array tea pie bread'],
        steps: [
          'Start with bread, tea and pie. The normal order for strings compares their characters.',
          'Hand the function `len` to `sorted` as its key. Python measures each word and uses the resulting number for comparisons.',
          'Tea and pie tie. The sorter preserves their original order and places bread last.'
        ],
        code: `menu = ["bread", "tea", "pie"]
short = sorted(menu, key=len)
print(short)
print(menu[0])`,
        output: "['tea', 'pie', 'bread']\nbread",
        task: 'Add `reverse=True` after the key argument. Which word comes first? Do the tied words trade places?',
        question: 'Why write `key=len` without parentheses?',
        choices: ['To measure the whole menu now','To pass the function so sorted can call it','To skip every tied item'], answer: 1,
        why: 'The sorter needs a rule it can apply to each word. The name len supplies that rule.',
        reading: [
          'How can a function travel as an argument?',
          'A function is a value. You can store it under a second name or give it to another function. Here sorted calls the supplied key function once for each item. It rearranges the original words using the keys 5, 3 and 3. The result still contains the words. A sort that leaves equal-key items in their original relative order is called stable.',
          '`key=len(menu)` computes the number 3 immediately. The sorter cannot call that integer to measure a word, so Python raises a TypeError.',
          'How would you sort by the last letter?',
          'Define `def last(word):` with an indented `return word[-1]`, then pass `key=last`. All three names have at least one letter to read.'
        ],
        experiment: [', key=len', '', 'Without a key function, sorted compares the words themselves. Bread comes first and pie moves before tea.', "['bread', 'pie', 'tea']\nbread"],
        notes: [
          ['Keep three words in their original order.','menu','bread, tea, pie','The tie between the last two words lets us see if the sorter respects their earlier order.','Put pie before tea. The tie now favours pie.'],
          ['Make a fresh list using length as the comparison key.','Lengths','5, 3, 3','A named argument tells sorted precisely which job len will do. The function gets one word on each call.','Use `key=str.upper` to compare uppercase spellings while keeping the original words.'],
          ['Display the sorted list.','short','tea, pie, bread','The shorter words stay together, and their shared length never replaces the text.','Print `[len(w) for w in short]` to see the keys in order.'],
          ['Check the original first item.','Output',"['tea', 'pie', 'bread']\nbread",'The new list and the original have separate orders. This is useful when two displays need the same menu in different arrangements.','Try `menu.sort(key=len)` before this print. That method rearranges the original list.']
        ]
      },
      {
        title: 'A function that remembers',
        idea: 'Two stalls sell the same drink at different prices. Create a calculator for each stall and give both exactly the same order.',
        labels: ['Set a price','Keep the rule','Ask for two'],
        board: ['box 250','machine cost','screen 500 600'],
        steps: [
          'Each call to `stall` receives a unit price. An inner function uses that price when calculating an order.',
          'Returning the inner function gives the caller a ready-to-use calculator. The function keeps access to the price from its own call.',
          'Give both calculators two cups. Each uses its own remembered price.'
        ],
        code: `def stall(price):
    def cost(cups):
        return price * cups
    return cost

east = stall(250)
west = stall(300)
print(east(2), west(2))`,
        output: '500 600',
        task: 'Create a third calculator for a stall that charges 180 cents. Compare three-cup totals at all three stalls.',
        question: 'What does `east(3)` give after creating west?',
        choices: ['900','550','750'], answer: 2,
        why: 'Creating west starts a separate call with its own price. East still multiplies by 250.',
        reading: [
          'How can price survive after stall returns?',
          'The inner function reads a name from its enclosing function. Python keeps that binding available as long as the returned function needs it. This combination is called a closure. Each call to stall creates a separate binding. Later, calling east supplies a fresh cup count while its saved price is still accessible. No shared price variable needs to change when you switch stalls.',
          'A closure keeps access to a binding. If the enclosing function changes that binding before returning, the inner function sees the changed value. Think of a labelled slot rather than a photograph.',
          'How could a third name use the exact same calculator as east?',
          'Write `extra = east`. No call is made. Both names refer to the same function, so `extra(2)` also gives 500.'
        ],
        experiment: ['stall(250)', 'stall(200)', 'Only the east calculator was made with the new price. The west stall still charges 300 cents per cup.', '400 600'],
        notes: [
          ['Define a function that builds calculators.','Factory','stall','The parameter price is bound when a caller chooses a stall price. A definition alone sells nothing.','Rename price to rate in both the header and the multiplication.'],
          ['Create a local function for this call to stall.','Inner rule','cost','Each visit to the outer function makes a new inner function. The inner body waits until a cup count arrives.','Try `def cost(cups=1):` and later call `east()`.'],
          ['Multiply one remembered price by the current quantity.','East total','250 × 2','Python looks inside cost for cups and in the surrounding stall call for price. The two values come from different times.','Add 10 after the multiplication to charge one packaging fee per order.'],
          ['Hand the function itself out to the caller.','Returned','cost','The outer return belongs to stall because it lines up with the inner definition.','Return `cost(2)` here instead. East becomes an integer and the later call fails.'],
          ['Create a calculator at 250 cents per cup.','east','250 per cup','East is a callable value. You can ask it for many quantities without building it again.','Try `print(east(1), east(4))`.'],
          ['Make a second calculator.','west','300 per cup','The first calculator is still reachable through east, so its remembered price remains available.','Set `west = east`. Both totals become 500.'],
          ['Call each calculator once and display the answers.','Output','500 600','Each pair of parentheses supplies a quantity. Print receives the two completed numbers.','Use `west(0)` to see the cost of an empty order.']
        ]
      },
      {
        title: 'Wrap a greeting with a decorator',
        idea: 'Several shops need the same receipt border. Wrap a message function once so the people calling it can keep asking for the usual greeting.',
        labels: ['Original','Wrap once','Decorated'],
        board: ['box Hi','machine border','screen [Hi]'],
        steps: [
          'A decorator receives a function and can return a replacement. Our border makes a new function called wrapped.',
          'The `@border` line applies that rule as soon as Python creates the greeting function.',
          'Calling greet now reaches the wrapper. It asks the original for text and adds brackets to the answer.'
        ],
        code: `def border(fn):
    def wrapped():
        return "[" + fn() + "]"
    return wrapped

@border
def greet():
    return "Hi"

print(greet())`,
        output: '[Hi]',
        task: 'Change the border to stars. Apply the same decorator to a second function that returns "Bye".',
        question: 'When does the original greeting body run?',
        choices: ['When wrapped calls fn()','As soon as Python sees @border','When border returns wrapped'], answer: 0,
        why: 'Decoration builds a replacement. The call to fn inside that replacement asks for the actual message.',
        reading: [
          'What does the @ line save us from writing?',
          'Remove `@border` and insert `greet = border(greet)` below the definition. This describes the same handover. The wrapper keeps the original function under the name fn, then the public name greet points to the wrapper. You can package a rule like adding a border in one place and apply it to several messages without copying the rule into each body.',
          'Our wrapper accepts no arguments and expects a string result. A function like `greet(name)` needs a wrapper that receives and forwards the name. A general decorator also needs to preserve details such as the original function name.',
          'What happens if the same decorator appears twice?',
          'The inner wrapper produces `[Hi]`. The outer wrapper surrounds that text again to give `[[Hi]]`.'
        ],
        experiment: ['@border', '@border\n@border', 'Each application receives a function and returns a new wrapper. The outer call adds a second pair of brackets.', '[[Hi]]'],
        notes: [
          ['Define the border rule with a function as its input.','Rule','border','The name fn will point to the original greeting. Passing a function lets the rule work for messages it has never seen before.','Rename fn to message in both places.'],
          ['Create the function that callers will use.','Replacement','wrapped','The wrapper has the same no-argument calling style as the greeting. Callers need no extra information about the border.','Give wrapped a required parameter and observe why the final call can no longer work.'],
          ['Ask for the original text and join it with two brackets.','Text','[Hi]','The call to fn returns a string. Adding strings puts them end to end in that order.','Try `return fn() + "!"` for a different effect.'],
          ['Return the replacement for later use.','Return','wrapped','No parentheses follow wrapped, so the function can be called again for every receipt.','Return `fn` here to pass the greeting through untouched.'],
          ['Apply border to the function defined below.','Decorator','@border','The decorator runs during definition. Its result becomes the value attached to the name greet.','Delete this line and the plain greeting comes back.'],
          ['Create the original greeting function.','Original','greet','Before the public name is assigned, Python passes this function to border. The original stays reachable inside the closure.','Rename greet and update its final call too.'],
          ['Supply a string to the wrapper.','Message','Hi','Returning the message lets the wrapper add the border before anything is displayed.','Return an integer instead. Joining that with strings raises TypeError.'],
          ['Call the decorated name and print its result.','Output','[Hi]','Print gets the finished message. There is one output line because the original and wrapper both return values quietly.','Try `print(greet(), greet())` to produce two bordered greetings.']
        ]
      }
    ]
  },
  {
    title: 'Iterators and generators',
    description: 'Pull tickets one at a time, pause a function between drinks and total a stream without storing every result.',
    lessons: [
      {
        title: 'Pull the next ticket',
        idea: 'A paper roll remembers which ticket comes next. In Python an iterator keeps track of how far you have travelled through a source.',
        labels: ['Load tickets','Pull twice','Empty roll'],
        board: ['array A B','loop A B','screen done'],
        steps: [
          'The list holds two ticket labels. Calling `iter` creates a traveller positioned before the first one.',
          'Each call to `next` returns one label and advances that same traveller.',
          'Once both labels have been seen, a fallback lets the counter say done. The original list still holds its labels.'
        ],
        code: `tickets = ["A", "B"]
roll = iter(tickets)
print(next(roll))
print(next(roll))
print(next(roll, "done"))`,
        output: 'A\nB\ndone',
        task: 'Pull one ticket with next, then loop over roll. Compare that with looping over tickets.',
        question: 'After pulling A, what does `list(roll)` produce?',
        choices: ['`["A", "B"]`','`["B"]`','`[]`'], answer: 1,
        why: 'The iterator has already supplied A. Building a list uses everything it can still supply.',
        reading: [
          'Where does a for loop get its next item?',
          'A loop asks its input for an iterator. It requests values until that iterator signals the end with an exception called StopIteration. The loop recognises the signal and finishes quietly. By calling next directly, you take charge of that interaction. A list can supply new iterators from its beginning, while the iterator itself remembers its current place.',
          'Calling `next(roll)` on an exhausted roll raises StopIteration. Choose a fallback that cannot be mistaken for a valid ticket if you need to distinguish the end.',
          'Can two counters pull tickets independently?',
          'Two calls to `iter(tickets)` create independent travellers. Giving both counters the same roll instead means that every pull advances the shared position.'
        ],
        experiment: ['["A", "B"]','["A", "B", "C"]','The last request finds one more ticket. The fallback is used only when there is no value left.', 'A\nB\nC'],
        notes: [
          ['Build the reusable source.','tickets','A, B','The list stores both labels. Reading a label from an iterator over it does not remove that label.','Print tickets at the end to confirm.'],
          ['Create the roll at the start of the list.','Next up','A','The iterator holds the state needed for this particular trip through the list.','Create `spare = iter(tickets)` here. It will have its own position.'],
          ['Pull the first available ticket.','Served','A','The value goes to print. The roll now waits at the second ticket.','Replace this call with `print(tickets[0])`. The next pull now gives A again.'],
          ['Pull from the same roll again.','Served','B','No letters remain after this turn. The next request will discover the end.','Call `next(iter(tickets))` here to start a fresh trip and see A.'],
          ['Give the final request a fallback.','Output','A\nB\ndone','The second argument substitutes for the end signal. It leaves the iterator exhausted.','Remove the fallback and inspect the last line of the error.']
        ]
      },
      {
        title: 'Pause a function with yield',
        idea: 'A cook prepares one batch when asked and waits before preparing another. A generator can pause in the middle of its work and resume later.',
        labels: ['Call once','First tray','Second tray'],
        board: ['machine trays','box 2','box 5'],
        steps: [
          'A function containing `yield` creates a generator when called. The instructions in the body wait for a request.',
          'The first request starts the function. Yield hands back the starting amount and pauses the work.',
          'A second request resumes just after the first yield. The local count is still available for the addition.'
        ],
        code: `def trays(start):
    yield start
    yield start + 3

batch = trays(2)
print("Ready")
print(next(batch))
print(next(batch))`,
        output: 'Ready\n2\n5',
        task: 'Add a print above each yield. Which appears first, Ready or the first message inside trays?',
        question: 'What would a third `next(batch, 0)` return?',
        choices: ['5','8','0'], answer: 2,
        why: 'The function reaches its end after the second yield. There is no third value, so next supplies the fallback.',
        reading: [
          'What stays alive during a pause?',
          'Imagine leaving a bookmark next to the recipe and a note with the current count. A generator retains its position and local bindings when it yields. A later request resumes that same work. This is helpful when you might use only part of a sequence. If the customer leaves after the first tray, there is no need to calculate the next one.',
          'Returning ends the generator. A return in place of the first yield would end this generator before it produced a single item.',
          'Can you serve two customers from the beginning?',
          'Call `trays(2)` twice and keep the two generators under separate names. Each pauses and resumes independently.'
        ],
        experiment: ['trays(2)', 'trays(7)', 'The generator keeps the starting value supplied to that call. Seven comes out first and the later addition gives ten.', 'Ready\n7\n10'],
        notes: [
          ['Define a generator function with one input.','Recipe','trays','Python sees yield in the body, so calling this function will supply a generator object.','Add a second parameter for the increment and use it instead of 3.'],
          ['Offer the initial number and pause.','First tray','2','The caller receives one value while the generator retains its place in the function.','Try `yield start * 2`. That changes the first result without assigning a new start.'],
          ['When asked again, add three and offer the sum.','Second tray','5','The original input is still bound to start. The previous yield never replaced it.','Insert `start += 1` above this line. The second tray now holds six.'],
          ['Create a generator for this order.','batch','waiting','No arithmetic inside trays has run yet. A consumer must ask for a value.','Use `list(trays(2))` here to request everything immediately. Print that list directly.'],
          ['Print a message before the first request.','Sign','Ready','This lets us place the moment the caller asks for work on a timeline.','Move this line after the first pull to change the order of messages.'],
          ['Advance as far as the first yield.','Output so far','Ready, 2','The call to next begins the function body. Control returns to this print at the first yield.','Print `list(batch)` here and remove the final pull. You get both numbers together.'],
          ['Resume the generator at the second expression.','Output','Ready\n2\n5','A later request would resume after this yield and reach the end.','Add `print(next(batch, "finished"))` to see the end handled explicitly.']
        ]
      },
      {
        title: 'Total a stream once',
        idea: 'A supervisor wants one daily total. A generator expression can feed the bill for each table directly to sum.',
        labels: ['Cup counts','One bill at a time','One total'],
        board: ['array 2 1 3','loop 500 250 750','screen 1500'],
        steps: [
          'The source holds three counts. Each table pays 250 cents for every cup.',
          'Parentheses around the expression create a generator. A bill is calculated when the next value is requested.',
          'The first sum requests every bill. A second sum over that same generator finds no remaining values.'
        ],
        code: `counts = [2, 1, 3]
bills = (n * 250 for n in counts)
print(sum(bills))
print(sum(bills))`,
        output: '1500\n0',
        task: 'Pull the first bill with `next(bills)` before computing the two sums. Predict how much is left.',
        question: 'Which change lets you add the same prepared bills twice?',
        choices: ['Use a list comprehension','Call next once more','Rename bills to totals'], answer: 0,
        why: 'A list stores each answer and provides a fresh iterator on each pass. A new name for the same generator still refers to its current state.',
        reading: [
          'Where does the memory saving come from?',
          'A list comprehension would keep all three calculated bills. With a generator expression, sum asks for one, adds it to the running total and requests another. A separate list of bills never needs to exist. The counts list still takes space, so the saving comes specifically from avoiding that second collection. For three tables the difference is tiny. For a long stream of orders it can matter.',
          'A second total of zero may look like a real business result. If you need two reports, save the bills in a collection or make a fresh generator from a reusable source.',
          'Would `list(bills)` after the first sum recover the bills?',
          'It would produce an empty list. To keep a copy, collect the generator before any operation consumes it.'
        ],
        experiment: ['(n * 250 for n in counts)', '[n * 250 for n in counts]', 'Square brackets store the completed results. Each call to sum gets to start from the first bill.', '1500\n1500'],
        notes: [
          ['Keep the cup counts in a list.','counts','2, 1, 3','This source is reusable. The next line decides how to transform it into charges.','Add another table with four cups to increase the first total by 1,000.'],
          ['Prepare a generator expression.','bills','ready','The loop variable takes its next value when the generator advances. The multiplication waits for that moment.','Use `n * 300` to change the price.'],
          ['Ask sum to consume all three bills.','First sum','1500','The running totals are 500, 750 and 1,500. The generator then reaches the end.','Replace this sum with `next(bills)`. The second sum gets only 250 and 750.'],
          ['Try summing the same generator again.','Output','1500\n0','Sum starts at zero. Without new input, zero is also the final result.','Use `sum(counts)` here to check that the source still contains six cups.']
        ]
      }
    ]
  },
  {
    title: 'Files and data',
    description: 'Practise reading text files in memory, rescue a comma inside a CSV field and exchange an order as JSON.',
    lessons: [
      {
        title: 'Move the reading position',
        idea: 'A file remembers how much you have read. Use a text stream in memory so you can try file operations without creating anything on disk.',
        labels: ['Open stream','Read twice','Close it'],
        board: ['page tea','loop tea bun','lock closed'],
        steps: [
          'StringIO creates a text stream from a string. The newline escape inside the string separates two rows.',
          'Each call to `readline()` reads from the current position through the next newline or the end of the text.',
          'Leaving the indented block closes this stream. Its `closed` flag lets you check that cleanup happened.'
        ],
        code: `from io import StringIO

with StringIO("tea\\nbun") as menu:
    print(menu.readline().strip())
    print(menu.readline().strip())
print(menu.closed)`,
        output: 'tea\nbun\nTrue',
        task: 'Add `menu.seek(0)` inside the block between the two reads. Which item appears twice?',
        question: 'When does this stream close?',
        choices: ['When the first print runs','When execution leaves the with block','Only when Python exits'], answer: 1,
        why: 'The with statement asks this stream to clean up on the way out, including when an exception leaves the block.',
        reading: [
          'How does this become a real file reader?',
          'A stream is an object you read from or write to in stages. For a real file on your computer, save two lines in menu.txt and replace the with line with `with open("menu.txt", encoding="utf-8") as menu:`. The remaining code works because both objects offer the same reading operations. The encoding tells Python how to turn the bytes on disk into characters. StringIO already holds text.',
          'Reading past the end returns the empty string. A blank line containing a newline also looks empty after strip. Check the raw line first if the difference matters.',
          'Can you save the last drink name for use after closing?',
          'Yes. Store a line in a variable inside the block and use it outside. The string survives independently. Asking the closed stream for more data raises ValueError.'
        ],
        experiment: ['tea\\nbun','tea\\nmilk\\nbun','The second read now reaches milk. The stream closes on leaving the block even though bun was never read.', 'tea\nmilk\nTrue'],
        notes: [
          ['Bring the text stream constructor into this file.','Tool','StringIO','The standard library includes io. Using from lets us call StringIO directly.','Use `import io` and spell the constructor `io.StringIO`.'],
          ['Open a temporary stream for the indented block.','First row','tea','The two characters backslash and n in the code produce one newline in the actual string. The stream begins at position zero.','Swap tea and bun to reverse the reading order.'],
          ['Read through the first newline, then trim it from the displayed text.','First read','tea','Print adds its own newline. Removing the newline already on the first row avoids an extra blank line.','Remove the first `.strip()` and watch the spacing.'],
          ['Resume from the character after that newline.','Second read','bun','There is no trailing newline here. Reaching the end still hands back the remaining text.','Read once more inside the block using `print(repr(menu.readline()))` to see an empty string.'],
          ['Check the flag outside the block.','Output','tea\nbun\nTrue','The decrease in indentation is the boundary where cleanup runs. The closed stream still has a readable status flag.','Indent the last print by four spaces. It now checks the flag before cleanup and gives False.']
        ]
      },
      {
        title: 'A comma inside a CSV field',
        idea: 'The new snack is called “Bun, large”. How can a spreadsheet use commas to divide columns when a name already contains one?',
        labels: ['Raw row','Quoted field','Two columns'],
        board: ['page CSV','box "Bun, large"','record name 150'],
        steps: [
          'A CSV row uses commas to separate fields. A quoted field can carry an inner comma as part of its value.',
          'The reader keeps track of whether it is inside quotes. Only the comma outside the name starts a new field.',
          'Unpack the two fields, then convert the price text to a number before multiplying.'
        ],
        code: `import csv

row = '"Bun, large",150'
reader = csv.reader([row])
name, cents = next(reader)
print(name)
print(int(cents) * 2)`,
        output: 'Bun, large\n300',
        task: 'Change the product to "Tea, hot, large" and the price to 225. Check that you still get exactly two fields.',
        question: 'What kind of value is cents before int runs?',
        choices: ['An integer','A floating-point number','A string'], answer: 2,
        why: 'The default CSV reader returns text fields, even when every character in a field is a digit.',
        reading: [
          'Why not split every row at the commas?',
          'A simple split sees two commas and gives three pieces. The CSV format gives those commas different jobs. The quotes around the name tell the reader where the first field really ends. A reader accepts an iterable of text lines. Here a list supplies one line. For a real spreadsheet export, open the file with `newline=""` and pass the file to csv.reader so it can handle line endings itself.',
          'Unpacking checks the number of fields. A third column or a missing price causes ValueError. Check the row layout before treating a messy export as a bill.',
          'Would the price be ready to multiply without conversion?',
          'Try `cents * 2`. String multiplication repeats the text, so 150 becomes 150150. Convert only the columns you intend to calculate with.'
        ],
        experiment: ['int(cents) * 2','cents * 2','The reader delivered text. Without conversion the star repeats that text twice, producing a very expensive-looking bill.', 'Bun, large\n150150'],
        notes: [
          ['Load the CSV tools.','Module','csv','The reader already knows common rules for quoting and separators. That saves you from writing those rules by hand.','Try `from csv import reader` and change the later call to `reader([row])`.'],
          ['Keep the double quotes around the product inside the string.','row','"Bun, large",150','The outer single quotes belong to Python. The inner double quotes belong to the CSV format.','Remove the inner quotes. The reader now finds three fields.'],
          ['Give the reader a sequence containing one line.','Rows','1','Wrapping row in a list lets iteration deliver the complete line. A bare string would supply one character per turn.','Try `csv.reader([row, row])` and request a second record.'],
          ['Read the first record and unpack its fields.','Fields','Bun, large | 150','The CSV quoting marks have served their purpose. The name now contains the comma without the surrounding quotes.','Replace the assignment with `print(next(reader))` and remove the later prints to inspect the list.'],
          ['Show the full product name.','Name','Bun, large','The name occupies a single field, even though it contains a comma and a space.','Try `print(len(name))` to count the ten characters.'],
          ['Turn the price into cents and calculate two portions.','Output','Bun, large\n300','Converting at the boundary lets later calculations work with numbers. A price like 1.50 would need a different conversion rule.','Try a price of 200 and order three portions.']
        ]
      },
      {
        title: 'Send an order as JSON',
        idea: 'A Python dictionary lives in one running program. JSON gives the café a text format another program can read, even if it uses a different language.',
        labels: ['Dictionary','JSON text','New object'],
        board: ['record cups 2','page JSON','screen 2 3'],
        steps: [
          'Make an order with a numeric quantity and a Boolean flag.',
          'Encode it as JSON text, then decode that text to build a second dictionary.',
          'Add a cup to the second order. The first order still records the quantity at the moment of sending.'
        ],
        code: `import json

order = {"cups": 2, "hot": True}
message = json.dumps(order)
print(message)
copy = json.loads(message)
copy["cups"] += 1
print(order["cups"], copy["cups"])`,
        output: '{"cups": 2, "hot": true}\n2 3',
        task: 'Add a list of toppings to the dictionary. Print the text and then read the first topping from the decoded copy.',
        question: 'Which expression produces text for another program?',
        choices: ['`json.dumps(order)`','`json.loads(message)`','`copy["cups"]`'], answer: 0,
        why: 'Dumps turns supported Python values into JSON text. Loads reads the text to reconstruct values.',
        reading: [
          'Why does True change its spelling?',
          'JSON and Python have separate rules for writing values. The Boolean in Python is spelled True. Its JSON equivalent is lowercase true. The encoder takes care of that translation, including quotes and escapes in strings. The decoder reads the text and allocates new objects. That is why changing the received order does not edit the original dictionary in another program.',
          'Successful decoding means the message is valid JSON. A syntactically valid message can still contain a negative cup count or omit the cups field. Check the shape and business rules before taking payment.',
          'Will every Python type make the round trip unchanged?',
          'Try `json.loads(json.dumps((1, 2)))`. JSON stores the pair as an array. The default decoder builds a list, so it cannot recover the original tuple type.'
        ],
        experiment: ['"hot": True','"hot": False','The flag becomes lowercase false in the message. Changing a Boolean leaves both quantities unchanged.', '{"cups": 2, "hot": false}\n2 3'],
        notes: [
          ['Load the standard JSON encoder and decoder.','Module','json','The module provides paired operations for text and files. The functions ending in s here work with a string.','Try `print(json.loads("42"))` and inspect the type of the result.'],
          ['Create an order with two named fields.','cups','2','The quantity is a number so the receiving program can do arithmetic. The flag stores a yes or no answer.','Put quotation marks around 2. The later addition now receives text.'],
          ['Encode the dictionary into a string.','message','JSON text','The text is a snapshot. Later changes to the source do not rewrite the string.','Add `order["cups"] = 9` after encoding. Compare the printed message and the final counts.'],
          ['Inspect the text that would travel between programs.','hot','true','JSON uses double quotes for object names. Printing a Python dictionary directly can produce different punctuation.','Print order beside message to compare their spellings.'],
          ['Parse the message into a fresh dictionary.','copy','2 cups','Decoding builds another container. The two names now reach separate objects.','Try `copy = order` instead. That shares one dictionary.'],
          ['Increase the quantity on the received order.','copy','3 cups','The update reads the decoded integer, adds one and replaces that entry.','Add two instead and check which quantity reaches four.'],
          ['Compare the two quantities.','Output','{"cups": 2, "hot": true}\n2 3','Different counts show that the change stayed on the receiving side.','Use `print(order is copy)` to check the identity of the two dictionaries.']
        ]
      }
    ]
  },
  {
    title: 'Design objects',
    description: 'Describe the inputs to a function, build a record with named fields and reuse behaviour across related classes.',
    lessons: [
      {
        title: 'Read a type hint',
        idea: 'A colleague is adding a total to a receipt. Does the price function take the words “two cups” or a whole number? You can put the answer right in the function header.',
        labels: ['Expected type','Calculate','Cents'],
        board: ['box int','math 2 × 250','screen 500'],
        steps: [
          'Read `cups: int` as “cups should be an integer”. The arrow promises an integer result. Neither annotation does any arithmetic.',
          'A cup costs 250 cents. Multiplying integer quantities by integer cents keeps the result in cents with no rounding step.',
          'The caller supplies the quantity. Return hands the cost back to the caller and print lets you inspect it.'
        ],
        code: `def cost(cups: int) -> int:
    return cups * 250

print(cost(2))`,
        output: '500',
        task: 'Pass 1.5 cups. Look at the decimal point in the result. Did either hint convert the value?',
        question: 'What does the arrow in `def cost(cups: int) -> int:` describe?',
        choices: ['The number of arguments','The unit price','The expected return type'], answer: 2,
        why: 'The argument has its own hint inside the parentheses. The arrow describes what callers should expect back.',
        reading: [
          'Who actually reads these hints?',
          'Imagine calling `cost` from ten different places. A type checker can read the header and point to calls that pass text. It can also compare the return expression with the promised type. This check is a separate step that an editor or build tool can run. Ordinary Python execution still uses the objects you actually supplied.',
          'A hint cannot tell whether someone sent a negative quantity. Add an explicit condition such as `if cups < 0:` inside the function when your shop needs to reject that order.',
          'What happens if a till sends the text `"2"`?',
          'The multiplication repeats a string 250 times. Try `print(len(cost("2")))`. Convert text to a number at the point where the order arrives and handle invalid input before calculating a total.'
        ],
        experiment: ['cost(2)','cost(1.5)','A floating-point number times an integer produces a floating-point number here. The annotation leaves both the argument and the result alone.','375.0'],
        notes: [
          ['Make a function with two type hints.','cost','int → int','The colon after cups attaches a hint to that name. The final colon introduces the indented function body.','Remove both annotations. A valid call still works, but a reader has fewer clues.'],
          ['Calculate a cost when someone calls.','Price','500 cents','The call binds cups to 2. Multiplication produces a new integer. Return ends the call and supplies that integer.','Return 250 alone and compare bills for two and three cups.'],
          ['Pass a quantity and display the returned cost.','Output','500','Python resolves the inner call first. Print receives the resulting integer as its argument.','Try `print(type(cost(2)))` to inspect the actual result type.']
        ]
      },
      {
        title: 'Give a receipt a shape',
        idea: 'Two numbers in a row might mean two eggs at 80 cents each. Which one is the price? Give the fields names and let a data class write the routine setup.',
        labels: ['Name fields','One order','Total'],
        board: ['page Order','record cups 2','screen 500'],
        steps: [
          'The data class decorator reads field annotations. It can create the setup method that stores the supplied values on each new order.',
          'The first field needs a quantity. The second has a default, so a normal order can omit the price.',
          'Look up each field through this specific receipt. A second order could have a different quantity without changing the first.'
        ],
        code: `from dataclasses import dataclass

@dataclass
class Order:
    cups: int
    cents: int = 250

tea = Order(cups=2)
print(tea.cups * tea.cents)`,
        output: '500',
        task: 'Make a second order called cocoa with one cup at 350 cents. Print the sum of the two orders.',
        question: 'Which call buys three cups at the usual price?',
        choices: ['Order(cups=3)','Order(cents=3)','Order()'], answer: 0,
        why: 'Only cents has a default. You still need to supply cups, even when you provide a custom price.',
        reading: [
          'Where did the setup method come from?',
          'With an ordinary class you might write `__init__` by hand, accepting two values and assigning each to a field on `self`. After the class body finishes, `@dataclass` inspects the fields and generates that method for you. It also creates a readable representation. Try `print(tea)` to see the class name and both field names alongside their values.',
          'A default belongs after the required fields in this example. If a list of extras belongs to each receipt, use `field(default_factory=list)` from dataclasses so every new receipt gets a fresh list.',
          'Will two separate orders for two cups compare equal?',
          'Try `print(tea == Order(2))` followed by `print(tea is Order(2))`. The generated equality method compares the fields of orders of the same class. Identity asks whether both names lead to the very same object.'
        ],
        experiment: ['Order(cups=2)','Order(cups=2, cents=300)','An explicit price takes the place of the default on this receipt. Other orders still start at 250 cents per cup.','600'],
        notes: [
          ['Bring in the decorator.','Tool','dataclass','This import makes the function available under its short name. The module is included with Python.','Try `import dataclasses` and use `@dataclasses.dataclass` below.'],
          ['Apply the decorator once the class is built.','Setup','generated','The decorator reads field names and adds methods. This happens before the first order is made.','Remove the decorator. The plain class has no constructor accepting cups.'],
          ['Define the kind of object to create.','Class','Order','The body describes the fields shared by the design of every receipt. Each call later makes an individual instance.','Make another instance and print each receipt separately.'],
          ['Declare a required quantity.','cups','required','The annotation provides the field name and intended type. There is no equals sign to supply a fallback.','Try `Order()` to see which argument is missing.'],
          ['Supply a standard price.','cents','250','Callers can leave out this field. The generated setup method uses the default in that case.','Change the default to 200. Which receipts will use it?'],
          ['Create one particular order.','tea','2 cups','The keyword cups names the destination for 2. The generated method also fills in the standard price.','Try `Order(2, 300)`. Positional values follow the field order.'],
          ['Read both fields on this receipt.','Output','500','Each dot looks up one attribute. Multiplication combines the count and unit price.','Print `tea` itself and compare the field values with the total.']
        ]
      },
      {
        title: 'Specialise a delivery price',
        idea: 'A bicycle courier and a rush courier share a base fee. A rush delivery adds a fixed extra charge. Where can the two rules live so a change to the base fee reaches both?',
        labels: ['Base fee','Rush fee','Compare'],
        board: ['box 300','math 300 + 100','screen 300 400'],
        steps: [
          'Give Delivery a method that returns the standard fee. A method is a function accessed through an object.',
          'Rush inherits from Delivery. Its own fee method takes priority when the caller asks a Rush object for a price.',
          'Inside that method, `super()` starts the next lookup after Rush. Get the base fee and add the extra charge just once.'
        ],
        code: `class Delivery:
    def fee(self):
        return 300

class Rush(Delivery):
    def fee(self):
        return super().fee() + 100

print(Delivery().fee(), Rush().fee())`,
        output: '300 400',
        task: 'Change the base price to 350. Predict the two printed amounts before running it.',
        question: 'What if the rush method calls `self.fee()` instead of `super().fee()`?',
        choices: ['The parent method runs','It keeps calling itself until Python stops it','The surcharge disappears'], answer: 1,
        why: 'Looking up fee on the Rush instance finds the overriding method again. Each unfinished call starts another call.',
        reading: [
          'How does Python choose the method?',
          'Follow `Rush().fee()` from left to right. The first pair of parentheses makes an instance. Python looks for the method on Rush and finds the override. The call supplies the new object as `self`. The next lookup via `super()` continues along the class search order and finds Delivery. Both methods receive the same object. Only the starting point of the lookup changes.',
          'Use inheritance when the specialised object can serve everywhere the ordinary one can. A delivery might have a customer, but treating a delivery as a kind of customer would make the relationship hard to understand.',
          'Do you need to override every method?',
          'Replace the entire indented body of Rush with `pass`. Python finds no fee method there, so the search continues to Delivery. Both objects now report 300.'
        ],
        experiment: ['return 300','return 350','Both prices include the base fee. Keeping that number in one place makes the change reach the specialised delivery too.','350 450'],
        notes: [
          ['Start with the general delivery type.','Class','Delivery','The class provides a place to keep the common pricing rule.','Add a second method giving a delivery label. Can Rush use it?'],
          ['Give each delivery a way to report its fee.','Method','fee','Python supplies the receiver as self when you call the method on an instance.','Try `Delivery.fee(Delivery())` to pass the receiver explicitly.'],
          ['Return a fixed amount for ordinary deliveries.','Base','300','Keeping the base amount in this method gives other methods a single place to look it up.','Change it to zero for a free delivery day. Is rush delivery also free?'],
          ['Declare Rush as a kind of Delivery.','Parent','Delivery','The parentheses here list the base class. The body can reuse its methods.','Remove the parent. The later call via super can no longer find a fee method.'],
          ['Give Rush its own version of fee.','Override','fee','An identically named method in the child takes priority for Rush instances.','Rename this method to rush_fee. What does the existing call to fee find?'],
          ['Ask for the base fee before adding the surcharge.','Rush','400','The base call returns 300. The addition runs once control comes back to this method.','Change only the surcharge. The ordinary delivery price stays fixed.'],
          ['Call the same method on two different objects.','Output','300 400','Both calls have the same spelling after the dot, yet their receivers select different implementations.','Swap the argument order and check that each amount travels with its object.']
        ]
      }
    ]
  },
  {
    title: 'Check your work',
    description: 'Validate ticket codes, test your assumptions and teach Python to report a broken rule.',
    lessons: [
      {
        title: 'Check the whole ticket code',
        idea: 'The kitchen accepts tickets with one capital letter and exactly two digits. A customer hands over A07x. Part of the ticket looks right. Should the whole ticket pass?',
        labels: ['Pattern','Try A07','Try A07x'],
        board: ['page pattern','check','warn'],
        steps: [
          'A regular expression is a pattern for matching text. A bracketed range picks one character. The count after the digit range asks for exactly two digits.',
          'A complete match returns an object with details about the match. Comparing it with `None` gives us a simple yes or no.',
          'The x has no place in the pattern. Requiring a full match prevents a valid beginning from hiding an invalid ending.'
        ],
        code: `import re

pattern = r"[A-Z][0-9]{2}"
for ticket in ["A07", "A07x", "B4"]:
    match = re.fullmatch(pattern, ticket)
    print(ticket, match is not None)`,
        output: 'A07 True\nA07x False\nB4 False',
        task: 'Allow one or two digits by changing the count to `{1,2}`. Which tickets change their result?',
        question: 'Which ticket matches the original pattern?',
        choices: ['C20','C200','c20'], answer: 0,
        why: 'C is in the capital letter range. Two digits follow it and the string ends there.',
        reading: [
          'What work does the pattern save?',
          'You could check length, inspect the first character and then check each remaining digit. Here those rules fit into a short sequence. Read `[A-Z]` as one English capital letter and `[0-9]{2}` as two decimal digits chosen from 0 through 9. The prefix `r` tells Python to treat backslashes in a string literally, which is handy when you later write patterns with backslashes.',
          'Matching the shape of a ticket tells you nothing about whether that ticket was issued. Check the code against your actual list of open orders before handing over lunch.',
          'What if there is one space after the final digit?',
          'The match fails. If the desk accepts accidental spaces, clean the ends with `ticket.strip()` before matching. Keep the original text if you need to show the customer exactly what arrived.'
        ],
        experiment: ['{2}','{1,2}','A single digit is now allowed, so B4 passes. The extra letter on A07x still has no matching position.','A07 True\nA07x False\nB4 True'],
        notes: [
          ['Load the regular expression module.','Module','re','The module supplies functions to check text against a pattern.','Import `fullmatch` directly and remove the module prefix below.'],
          ['Describe three required positions.','Shape','A00','The count applies to the preceding digit range alone. The first character has its own rule.','Try `[A-Za-z]` to include lowercase English letters.'],
          ['Take one ticket at a time.','Trials','3','The cases include a valid code, a valid prefix with an extra character and a short code.','Add `"007"`. Can a digit fill the first position?'],
          ['Check the entire string.','A07','match','The result is either a match object or None. On the next iteration, a new result replaces this one.','Try `re.search` to look for a matching section anywhere in the ticket.'],
          ['Show one yes or no beside each ticket.','Output','A07 True\nA07x False\nB4 False','The identity check distinguishes a match object from the special value None.','Print `match` instead to inspect the details of a successful match.']
        ]
      },
      {
        title: 'Catch a missing egg',
        idea: 'Thirteen eggs go into boxes of six. After packing them, you ought to be able to count every egg again. Turn that promise into a check that runs with the code.',
        labels: ['Count eggs','Pack boxes','Count again'],
        board: ['box 13','record boxes 2','math 12 + 1'],
        steps: [
          'Start with a known total. A full box takes six eggs. The number of boxes and the number left over answer different questions.',
          'One call to `divmod` supplies both answers. Unpack them in order so each part has a useful name.',
          'An assertion checks a claim while the program runs normally. If the claim is false, an AssertionError points to the failed check.'
        ],
        code: `eggs = 13
boxes, loose = divmod(eggs, 6)
count = boxes * 6 + loose
assert count == eggs, "Check the packing"
print(boxes, loose)`,
        output: '2 1',
        task: 'Leave out `+ loose` and run the program. Read the error, then try 12 eggs with that same bug. Why does it hide?',
        question: 'Which starting total exposes a missing remainder in the count?',
        choices: ['6','12','14'], answer: 2,
        why: 'Fourteen leaves two loose eggs. With an exact multiple of six, omitting a zero remainder happens to give the right count.',
        reading: [
          'Why check a calculation backwards?',
          'An invariant is a rule that should stay true even while the data changes shape. Packing changes the arrangement of the eggs. It should preserve their total. Counting the contents again gives a check that works on many inputs without writing down a separate expected answer for every possible order.',
          'Python can skip assertions in optimised mode. Use a real condition and raise an exception for required checks on incoming orders. Reserve assertions for assumptions you want to catch during development and testing.',
          'Could a wrong packing plan still pass?',
          'Yes. One full box and seven loose eggs also total thirteen. A second assertion, `assert 0 <= loose < 6`, checks that enough eggs for another full box never remain loose.'
        ],
        experiment: ['eggs = 13','eggs = 12','The two boxes hold every egg. A zero remainder is a useful boundary case because it tests an exact fit.','2 0'],
        notes: [
          ['Remember how many eggs arrived.','eggs','13','Keep this value available for comparison after packing.','Try zero eggs. What should both numbers be?'],
          ['Split the delivery into boxes and leftovers.','Packed','2 and 1','Integer division gives 2. The remainder is 1. Unpacking binds the answers from left to right.','Swap the two names and see whether the check catches the mix-up.'],
          ['Reconstruct the total from the two parts.','count','13','Multiplication runs first, so two full boxes contribute twelve. The single loose egg completes the count.','Try using five for the recount while still packing in sixes.'],
          ['Check that the two counts agree.','Claim','True','If equality fails, Python raises an AssertionError carrying the message after the comma. A successful assertion is silent.','Try changing equality to inequality. Where does execution stop?'],
          ['Display full boxes and leftover eggs.','Output','2 1','This line is reached after the check succeeds in a normal run. The two numbers tell a packer what to set aside.','Use a labelled f-string so someone reading the result knows which number is which.']
        ]
      },
      {
        title: 'Run a repeatable test',
        idea: 'A tray holds six eggs. A seventh egg needs another tray. If someone changes the packing rule next week, how can the program remind them about that seventh egg?',
        labels: ['Pack seven','Expect two','Test report'],
        board: ['box 7','test 2 == 2','screen True'],
        steps: [
          'Compute the trays required, including a partly filled last tray. Seven eggs are just past the first boundary.',
          'Write a test that calls the function and compares the actual result with the number a packer expects.',
          'Run the named test. The result object remembers whether the check succeeded, failed or ran into an unexpected error.'
        ],
        code: `import unittest

def trays(eggs):
    return (eggs + 5) // 6

class Packing(unittest.TestCase):
    def test_seventh(self):
        self.assertEqual(trays(7), 2)

case = Packing("test_seventh")
result = case.run()
print(result.wasSuccessful())`,
        output: 'True',
        task: 'Add checks inside the method for zero eggs and exactly six. Then remove the `+ 5` and see which case breaks.',
        question: 'Why give the expected number as a literal 2?',
        choices: ['The test framework requires integers','It records the answer independently of the formula','It makes the function run twice'], answer: 1,
        why: 'A person can count the trays for seven eggs. If the test repeated the formula, a mistake in both places could pass unnoticed.',
        reading: [
          'Why add five before dividing by six?',
          'For nonnegative whole eggs, `// 6` counts complete groups. We need to round a partly filled tray up. Adding five moves inputs 1 through 6 into the range 6 through 11. Integer division now gives one for that entire group. Seven moves to twelve and gives two. Zero moves to five and still gives zero. Check both sides of a boundary when writing tests for a rule like this.',
          'One passing case says very little about other inputs. A function that always returns two passes this test. Add a case for thirteen eggs and a case for an empty delivery to catch that shortcut.',
          'How can you read the reason for a failure?',
          'Change the expected answer to three. Then print `result.failures[0][1]` to see the first failure report. The runner collects failed comparisons in `failures` and unexpected exceptions in `errors`. Inspect those lists before indexing them in general code.'
        ],
        experiment: ['(eggs + 5) // 6','eggs // 6','Counting only full trays leaves the seventh egg without a place. The comparison fails and the result records that failure.','False'],
        notes: [
          ['Load the standard test framework.','Module','unittest','The framework supplies a base class with comparison helpers and a way to collect results.','Print `unittest.TestCase.__name__` to inspect the base class name.'],
          ['Define the calculation separately.','Function','trays','The test will call the same function a real packing program could use.','What other examples would you give someone implementing this rule?'],
          ['Round up to include a partly filled tray.','For 7','2','When the test calls this line, seven plus five gives twelve. Two groups of six fit into twelve.','Try six eggs. Adding five gives eleven, still short of the second group.'],
          ['Inherit the testing tools.','Class','Packing','A subclass of TestCase gets methods such as assertEqual and run.','Use a plain class instead. Which inherited methods disappear?'],
          ['Name one test after the boundary it covers.','Test','test_seventh','The method body waits for the runner. Test names beginning with test also support automatic test loading.','If you rename the method, update the name passed to Packing too.'],
          ['Compare the actual count with the expected count.','Check','2 == 2','The first argument calls the function. The second states the answer independently. A mismatch produces a failure report.','Change the expected value to three and examine the report.'],
          ['Choose the method to run.','Case','test_seventh','Passing its name lets this small example run one specific test without scanning a project folder.','Add a second test method and pass its name here to run it instead.'],
          ['Run the case and collect its result.','Tests run','1','The runner invokes the chosen method and keeps any failure details for later inspection.','Print `result.testsRun` to verify how many tests ran.'],
          ['Ask whether the run succeeded.','Output','True','A failed comparison makes this answer false. An unexpected exception in the test also makes it false.','Print `len(result.failures)` beside `len(result.errors)` to tell those outcomes apart.']
        ]
      }
    ]
  }
]
