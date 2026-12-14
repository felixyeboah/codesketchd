import type { PythonChapter } from './types.ts'

export const applied: PythonChapter[] = [
  {
    title: 'Lists & tuples',
    description: 'Pack a picnic, unpack a ticket and find out how two people can change the same shopping list.',
    lessons: [
      {
        title: 'Pack a list',
        idea: 'You can put a whole picnic in one variable. A list keeps items in order and lets you add a late request.',
        labels: ['Two snacks', 'Add a pear', 'Pick the first'],
        steps: [
          'Square brackets around the snacks build a list. Each comma separates one item from the next.',
          '`append` asks this particular list to put the pear after the bun. Both original snacks stay put.',
          'Brackets after a name do another job. `bag[0]` reads the first item. `len(bag)` counts all three.'
        ],
        code: `bag = ["egg", "bun"]
bag.append("pear")
print(bag[0], len(bag))`,
        output: 'egg 3',
        task: 'Add a plum with a second append, then print the first snack, the last snack and the count.',
        question: 'What would `bag[2]` give you after the append?',
        choices: ['bun','pear','An error'],
        answer: 1,
        why: 'Start at the egg in slot 0. Move one place to the bun and one more to the pear in slot 2.',
        reading: [
          'Why does the first snack live at zero?',
          'Think of an index as the number of steps from the start. You can reach the egg without taking a step. A list keeps an ordered row of references, each pointing to a value. Python can go straight to a numbered slot, even if the list is huge. Appending gives the row another slot, so the length changes while the existing positions stay the same.',
          '`len(bag)` is 3, but `bag[3]` asks for a fourth item. Python raises `IndexError` when there is no such position.',
          'Which index keeps finding the newest snack, even if the list grows?',
          '`bag[-1]` starts at the right edge and takes one step back. The bag still needs at least one snack.'
        ],
        experiment: ['bag[0]','bag[-1]','The count stays at three. Reading from the end picks the pear that just went in.','pear 3'],
        notes: [
          ['Make a new list and give it the name `bag`.','bag','egg, bun','Order matters. Two equal snacks can occupy separate slots, so the bag can record what you packed twice.','Start with `["egg", "egg"]`. The count after adding the pear is still 3.'],
          ['Call the `append` method on the bag. A method is a function you reach through a value.','bag','egg, bun, pear','The dot selects an operation belonging to this list. Its job is to change the bag in place. Its return value is `None`.','Try `bag = bag.append("pear")`. Now the name holds `None` and the lookup fails. Remove the assignment to repair it.'],
          ['Read the first value and count the slots, then print both answers.','Output','egg 3','Looking up an item leaves the bag intact. Reading the first snack twice would give the same value.','Try `print(bag[1], len(bag))` to see the bun and the unchanged count.']
        ]
      },
      {
        title: 'Unpack a pair',
        idea: 'A café ticket always carries a drink and a quantity. A tuple keeps those fields together in a fixed order.',
        labels: ['One ticket', 'Two names', 'Read it out'],
        steps: [
          'The comma pairs a drink with a number. The parentheses make the pair easy to spot.',
          'Unpacking assigns the first field to `drink` and the second to `cups` in one line.',
          'The display puts the quantity first. Reading in a different order leaves the original ticket untouched.'
        ],
        code: `ticket = ("tea", 2)
drink, cups = ticket
print(cups, drink)`,
        output: '2 tea',
        task: 'Add a table number to the ticket and unpack all three fields. Show the table number first.',
        question: 'What happens if you unpack this ticket into three ordinary names?',
        choices: ['The third name gets zero','The last item repeats','Python raises ValueError'],
        answer: 2,
        why: 'Each name needs one item. The pair has only two, so Python cannot finish the assignment.',
        reading: [
          'Why use a tuple for a ticket?',
          'A list is handy for a growing queue. Each ticket inside that queue can be a tuple with a known layout. Once the tuple exists, its slots cannot be replaced. You can still make a corrected ticket and point the name at it. Unpacking makes the layout visible to a reader who might otherwise have to guess what `ticket[1]` means.',
          'Parentheses alone can just group an expression. `("tea")` is a string. The trailing comma in `("tea",)` makes a one-item tuple.',
          'Can Python tell if you put the right number of names in the wrong order?',
          'No. `cups, drink = ticket` gives the text to `cups`. Python follows positions even if the names sound wrong.'
        ],
        experiment: ['drink, cups = ticket','cups, drink = ticket','The same two values arrive in the same order. Swapping the names changes which value each name receives.','tea 2'],
        notes: [
          ['Build a tuple with a string in slot 0 and an integer in slot 1.','ticket','tea, 2','The comma separates fields. The two values can have different types because they play different roles.','Add `ticket[1] = 3` below this line. A tuple rejects item assignment. Make a new pair to correct it.'],
          ['Match each name on the left to one item on the right.','cups','2','Both names now work independently. Assigning a new number to `cups` cannot replace a slot in the original tuple.','Insert `cups = 4` after unpacking. Compare `print(cups, ticket[1])` to see 4 and 2.'],
          ['Print the quantity followed by the drink.','Output','2 tea','`print` turns each argument into readable text and puts a space between the two by default.','Use `print(drink, cups, sep=" × ")` to display `tea × 2`.']
        ]
      },
      {
        title: 'Two names, one list',
        idea: 'Jo adds jam to a shopping list. How can Ama see the jam without touching her own screen?',
        labels: ['One list', 'Share it', 'See the jam'],
        steps: [
          'Ama starts with one list containing bread.',
          'Assigning `ama` to `jo` gives a second name to the very same list.',
          'Jo changes the list through one name. Ama sees both items when she reads through the other.'
        ],
        code: `ama = ["bread"]
jo = ama
jo.append("jam")
print(ama)`,
        output: "['bread', 'jam']",
        task: 'Give Jo a copy. Add jam to Jo’s list and milk to Ama’s. Print both to check they can change independently.',
        question: 'Which line gives Jo a separate outer list?',
        choices: ['`jo = ama.copy()`','`jo = ama`','`ama = jo = ["bread"]`'],
        answer: 0,
        why: '`copy()` creates a new outer list. The other two assignments give both people one list.',
        reading: [
          'What does the equals sign actually copy?',
          'Draw one box around the bread. Now draw two arrows, one from Ama and one from Jo, into that box. The names are two ways to reach one object. This is called aliasing. A change to the box is visible through either arrow. Reassigning one name moves only that arrow.',
          '`copy()` is shallow. If a list contains smaller lists, the two outer lists still point at the same inner lists. Editing an inner list can still surprise both people.',
          'What if Jo uses `jo = ["jam"]` instead of appending?',
          'Jo now points to a fresh list. Ama’s arrow still reaches the original list containing only bread.'
        ],
        experiment: ['jo = ama','jo = ama.copy()','The new outer list starts with the same bread. Appending adds a slot to Jo’s copy alone.',"['bread']"],
        notes: [
          ['Create one list with one item.','ama','bread','Each evaluation of a list literal builds a fresh container. The name gives you a way to reach it later.','Start with `ama = []`. After Jo adds jam, Ama sees just the jam.'],
          ['Give Jo another way to reach Ama’s list.','Lists','1','`is` checks whether two names point at the very same object. `==` compares the contents of these lists.','Insert `print(ama is jo)` here, then try a copy. The identity check changes from `True` to `False`.'],
          ['Add a slot to the shared list.','Contents','bread, jam','Changing the object is called mutation. Neither name needs to be reassigned for the change to be visible.','Replace this line with `jo[0] = "rice"`. Ama sees the replacement too.'],
          ['Follow Ama’s name to the list as it looks now.','Output',"['bread', 'jam']",'Printing a whole list displays its brackets and puts quotes around string items. That helps you tell where each item ends.','Try `print(ama[1])` to display only `jam` without the list formatting.']
        ]
      }
    ]
  },
  {
    title: 'Dictionaries & sets',
    description: 'Look up menu prices by name, tally votes and count visitors who come back for seconds.',
    lessons: [
      {
        title: 'A menu with named keys',
        idea: 'Do you remember which shelf holds the tea? A dictionary lets you ask for a price by the name on the tin.',
        labels: ['Name a price', 'Add a drink', 'Look up tea'],
        steps: [
          'A colon pairs the key `"tea"` with the value 250, measured in cents.',
          'Assigning to a new key adds a second entry. The original tea price stays available.',
          'Inside the brackets, use the exact key you want. Python finds the matching value.'
        ],
        code: `menu = {"tea": 250}
menu["milk"] = 180
print(menu["tea"])`,
        output: '250',
        task: 'Add a bun for 120 cents. Print the combined cost of tea and a bun.',
        question: 'What happens if you assign a second price to the key `"tea"`?',
        choices: ['Tea gets two prices','The new price replaces the old one','Python rejects the change'],
        answer: 1,
        why: 'Each key has one current value. Two different keys can still have the same price.',
        reading: [
          'How does Python find the right tin?',
          'Imagine a coat check where each name points to a numbered hook. Python computes a number called a hash from the key. It uses that number to decide where to start looking, then checks that the key matches. That makes a lookup fast on average even when the menu is long. You can rearrange the printed menu without changing how you ask for tea.',
          '`menu["Tea"]` raises `KeyError` here. The capital T creates a different key, and the menu has no price for it.',
          'Could we store a list of ingredients as the value for each drink?',
          'Yes. Values can be lists. An ordinary list cannot serve as the key because its contents can change and Python lists are unhashable.'
        ],
        experiment: ['menu["milk"]','menu["tea"]','The second assignment finds an existing key, so it changes the price of tea to 180.','180'],
        notes: [
          ['Build a dictionary with one key and its price.','tea','250','The price is an integer so it can participate in arithmetic. Its unit is a choice we make for the whole program.','Use `"250"` instead. The display looks the same, but multiplying the price by two repeats the text.'],
          ['Store a price for milk alongside tea.','Entries','2','Brackets on the left of an assignment tell Python where to write. A missing key is fine when you are adding an entry.','Add `print(len(menu))` here. Try changing milk to tea and watch the entry count fall to one.'],
          ['Read the value currently paired with tea.','Output','250','Brackets on the right ask for a value that already exists. The lookup leaves the dictionary unchanged.','Print `menu["milk"]` instead to check the second entry.']
        ]
      },
      {
        title: 'Count votes from scratch',
        idea: 'The first vote for a snack arrives before it has a counter. Decide what a missing count means, then use one rule for every vote.',
        labels: ['Empty tally', 'Add each vote', 'Tea wins'],
        steps: [
          'Start with an empty dictionary. The first time we see a name its score should start at zero.',
          'For each vote, `get` reads the current score or supplies zero. Store one more under the same name.',
          'The second tea vote finds a score of one and turns it into two.'
        ],
        code: `votes = {}
for snack in ["tea", "bun", "tea"]:
    old = votes.get(snack, 0)
    votes[snack] = old + 1
print(votes["tea"])`,
        output: '2',
        task: 'Add a third tea vote and a vote for rice. Print the whole dictionary to check all three totals.',
        question: 'What does `votes.get("pie", 0)` do if nobody voted for pie?',
        choices: ['Adds a pie entry','Raises KeyError','Returns zero without adding a key'],
        answer: 2,
        why: '`get` only reads. The assignment inside the loop is what changes the dictionary.',
        reading: [
          'How does the tally remember the earlier tea?',
          'The loop reuses one dictionary for the entire election. The first tea vote writes one under tea. The bun vote reads a different key, so its score starts at zero. The last tea vote finds the earlier one. This read, calculate, write pattern is useful for counting words, visits and orders too.',
          'An absent key and an existing key with the value zero can both produce zero here. If you need to tell those cases apart, check `snack in votes` first.',
          'What if you create the empty dictionary inside the loop?',
          'Each turn throws away the earlier tally. Only the final tea vote survives, so the result is one.'
        ],
        experiment: ['get(snack, 0)','get(snack, 10)','Each new snack gets ten bonus points once. The second tea vote reads eleven and adds one.','12'],
        notes: [
          ['Create the tally before any votes arrive.','Entries','0','Empty braces build a dictionary. Keeping this line outside the loop gives the tally a lifetime longer than one vote.','Start with `{"tea": 5}`. The two tea votes now bring the total to seven.'],
          ['Visit one snack name at a time, including repeated names.','Order','tea, bun, tea','The colon opens a block. Both indented statements run for every vote before the loop moves on.','Append `"tea"` inside the list and the loop gets a fourth turn.'],
          ['Read a prior score, using zero for a new snack.','Old scores','0, 0, 1','The second argument is a fallback. Python uses it only when the key is absent.','Use `old = votes[snack]` instead. The first lookup raises `KeyError` before a counter can be created.'],
          ['Write back the score plus one.','Tea scores','1 → 2','The current snack chooses the destination. Updating the bun count leaves the tea count alone.','Change `old + 1` to `old + 2`. Every vote is now worth two points.'],
          ['Read the tea count once, after the loop has ended.','Output','2','Returning to the left margin ends the repeated block. All three votes have been processed by now.','Indent this print by four spaces to see the tea count after every vote.']
        ]
      },
      {
        title: 'One stamp per visitor',
        idea: 'Ama walks through the café door twice. A list tracks every visit. A set helps us count people once using their unique badge codes.',
        labels: ['Three visits', 'Keep unique codes', 'Check a badge'],
        steps: [
          'Record three arrivals in a list. Badge A7 appears twice.',
          'Build a set from the visits. Adding a code already in the set leaves its size unchanged.',
          'Count distinct codes and check whether B2 showed up.'
        ],
        code: `visits = ["A7", "B2", "A7"]
guests = set(visits)
print(len(guests), "B2" in guests)`,
        output: '2 True',
        task: 'Add two visits for C4. Compare `len(visits)` with `len(guests)`.',
        question: 'Which collection tells us who arrived first?',
        choices: ['The visits list','The guests set','Either collection'],
        answer: 0,
        why: 'The list remembers arrival order. A set keeps unique members without promising an order.',
        reading: [
          'How does a set spot a repeat?',
          'A set uses a hash to locate possible matches, much like a dictionary. It keeps the members themselves without a separate price or count. When Python meets the second A7, it finds an equal member already there. That makes sets useful for answering “Have we seen this before?” Use a dictionary instead when you need the number of visits for each code.',
          '`guests[0]` cannot give the first guest. Sets have no numbered slots for you to look up. Keep the original list if you need a timeline.',
          'What does `{}` make if there are no guests?',
          'It makes an empty dictionary. Write `set()` to start an empty set and use `guests.add("A7")` to admit someone.'
        ],
        experiment: ['"B2" in guests','"C4" in guests','Looking for a missing code returns False. The check itself never adds C4.','2 False'],
        notes: [
          ['Give every arrival its own place in a list.','Arrivals','3','A badge must identify a visitor consistently. Two different people sharing a code would be counted as one.','Change the last code to `"a7"`. Capitalization matters, so the set now contains three codes.'],
          ['Build a separate set of distinct badge codes.','Unique codes','2','The set is a snapshot of the codes at construction time. Later appends to the list do not automatically update it.','Add `visits.append("C4")` below this line. Print both lengths and compare.'],
          ['Count the members and ask a yes-or-no question about B2.','Output','2 True','`in` tests membership. The resulting Boolean can also drive an `if` statement at the door.','Replace `in` with `not in` to ask if B2 is missing.']
        ]
      }
    ]
  },
  {
    title: 'Functions & exceptions',
    description: 'Turn a pricing rule into a reusable recipe, add optional ingredients and recover from a broken order.',
    lessons: [
      {
        title: 'Give a calculation a name',
        idea: 'The cashier and the order screen need the same calculation. Write the rule once and hand each caller its own answer.',
        labels: ['Define cost', 'Call with 3', 'Get 750'],
        steps: [
          '`def` names a recipe and lists the input it needs. Python saves the instructions for later.',
          'Calling `cost(3)` starts a fresh run of the recipe with `cups` set to 3.',
          '`return` sends the total back to the line that called the function. That line stores the result for printing.'
        ],
        code: `def cost(cups):
    return cups * 250

bill = cost(3)
print(bill)`,
        output: '750',
        task: 'Calculate a two-cup order and a four-cup order with two calls. Print their combined cost.',
        question: 'Which expression gives you a number you can add to another bill?',
        choices: ['`cost`','`cost(2)`','`print(cost(2))`'],
        answer: 1,
        why: '`cost` alone names the function. Calling it gives 500. Printing 500 displays it and returns `None`.',
        reading: [
          'Where does Python go when you make a call?',
          'Pause at the assignment to bill. Python needs the value on the right before it can finish that line. It enters cost, gives the local name cups the value 3 and remembers where to resume. After the multiplication, return hands back 750. Imagine replacing the call with that number. Now the assignment can finish.',
          'If a function reaches its end without returning a value explicitly, its caller receives `None`. A number printed inside the function can make this easy to miss.',
          'If you call `cost(2)` next, will it remember the previous three cups?',
          'Each call gets a fresh set of local names. The new calculation uses two cups, so it returns 500.'
        ],
        experiment: ['return cups * 250','print(cups * 250)','The function displays 750 itself. It then reaches its end, so bill receives None and the outer print shows that too.','750\nNone'],
        notes: [
          ['Define a function with one parameter, the name waiting to receive an input.','Function','cost','The colon introduces an indented body. Python creates the function now and enters that body only when someone calls it.','Rename it to `price` without changing the call. Python cannot find `cost` when it gets to the assignment.'],
          ['During a call, multiply the local cup count by the price in cents.','For 3 cups','750','`return` ends the current call immediately. A statement placed after an unconditional return in this block cannot run.','Change 250 to 300. A three-cup call now returns 900.'],
          ['Pass the argument 3 into the function and keep the answer.','bill','750','The name `cups` belongs to the function call. The name `bill` belongs to the surrounding program and remains available afterward.','Call `cost()` without the argument. A `TypeError` explains that cups is missing.'],
          ['Display the value the function returned.','Output','750','The calculation and display are separate. A different caller can use the number for another calculation without printing anything.','Print `bill + cost(1)` to include a late order for one more cup.']
        ]
      },
      {
        title: 'Set a sensible default',
        idea: 'Most orders come in a paper bag. Let the cashier mention the packaging only when a customer requests something else.',
        labels: ['Default to paper', 'Use the default', 'Request a box'],
        steps: [
          'The function requires an item. Its second parameter already has a fallback value.',
          'The first call supplies only the item, so Python fills the missing packaging with paper.',
          'The next call labels its packaging argument by name. Only that order gets a box.'
        ],
        code: `def pack(item, wrap="paper"):
    return item + " in " + wrap

print(pack("bun"))
print(pack("cake", wrap="box"))`,
        output: 'bun in paper\ncake in box',
        task: 'Add a third order for toast after the cake. Leave off the packaging and check which wrap it gets.',
        question: 'What does `pack("pie", wrap="tin")` return?',
        choices: ['pie in paper','tin in pie','pie in tin'],
        answer: 2,
        why: 'The named argument supplies a value for wrap on this call. Python needs the default only when wrap is omitted.',
        reading: [
          'Which input goes where?',
          'A positional argument fills a slot by order. A keyword argument names its slot directly. Python checks that every required parameter has a value, then fills any remaining optional slots with their defaults. This lets the common order stay short and makes unusual choices visible to the next person reading the code.',
          'Python evaluates a default when it defines the function. A list used as a default can accidentally collect changes across calls. Text is immutable, so our paper label cannot accumulate orders.',
          'Would `pack(wrap="box", item="cake")` work?',
          'Yes. Both arguments are named, so their order can change without swapping their jobs.'
        ],
        experiment: ['wrap="paper"','wrap="cloth"','The bun uses the new default. The explicit box on the cake order still wins.','bun in cloth\ncake in box'],
        notes: [
          ['Define one required input and one optional input.','Default wrap','paper','The equals sign in the parameter list records a fallback for calls that leave this input out.','Remove `="paper"`. The bun order now needs a second argument.'],
          ['Join the two labels with a short piece of text.','Recipe','item in wrap','Here every input is text, so plus joins strings. The two spaces come from the middle string.','Change `" in "` to `" → "`. Both labels use the new separator.'],
          ['Call pack with a single positional argument.','First label','bun in paper','The inner call returns its finished label before the outer print displays it.','Try `pack("bun", "bag")`. The second positional argument fills wrap.'],
          ['Name the packaging explicitly for the cake.','Output','bun in paper\ncake in box','A keyword argument changes only this call. The function still holds paper as its default.','Try `pack("cake", item="pie")`. Python rejects two competing values for item.']
        ]
      },
      {
        title: 'Recover from a bad quantity',
        idea: 'A customer types “two” into a box expecting digits. Catch the conversion error and give them something useful to do next.',
        labels: ['Read text', 'Try converting', 'Give a hint'],
        steps: [
          'The form supplies text. To calculate a total we need an integer.',
          '`int` knows how to read digits such as `"2"`. The word `"two"` causes a `ValueError`.',
          'Python skips the rest of the try block and visits the matching handler. We can show a hint without inventing a quantity.'
        ],
        code: `text = "two"
try:
    cups = int(text)
except ValueError:
    print("Use digits")
else:
    print(cups * 250)`,
        output: 'Use digits',
        task: 'Try `"0"` and `"-3"`. Add a check in the else block so only positive orders get a total.',
        question: 'What happens when the text is `"4"`?',
        choices: ['The else block prints 1000','The handler prints Use digits','Both messages print'],
        answer: 0,
        why: 'The conversion succeeds, so Python skips the error handler and runs the else block.',
        reading: [
          'Why keep the risky part so small?',
          'An exception interrupts the usual sequence of instructions. Python looks for a matching handler. Here the only operation in the try block is turning text into a number, so a ValueError there has a clear meaning. Putting the calculation in else keeps a future error in checkout from being mistaken for a typing problem.',
          'Converting and checking a business rule are different tasks. `int("-3")` succeeds because negative three is an integer. The café still needs a rule about how many cups someone may buy.',
          'Why would `except TypeError` miss this mistake?',
          'The input has a type int can work with, a string. Its contents have the wrong form, so the exception is ValueError.'
        ],
        experiment: ['"two"','"2"','With digits, the conversion returns 2. The handler is skipped and the else block computes the bill.','500'],
        notes: [
          ['Keep the raw answer exactly as text.','text','two','A form may send digits or a word. Quoting the sample lets us test either case without waiting for keyboard input.','Try `" 3 "`. The conversion accepts spaces around digits.'],
          ['Start a protected block.','Attempt','Convert','Indentation sets the boundary. Only exceptions from inside this block are considered by the following handlers.','Move the conversion before `try` and put `pass` in its place. The handler is now too late.'],
          ['Ask Python to read the text as a whole number.','Raised','ValueError','The right side fails before assignment. In this fresh program there is no value named cups on the error path.','Use `"2.5"` as the input. A decimal point is invalid here too.'],
          ['Check whether the exception matches the handler.','Match','ValueError','A specific exception name leaves unrelated problems visible so a developer can fix them.','Replace `ValueError` with `KeyError`. The original error escapes.'],
          ['Tell the customer how to fix the input.','Hint','Use digits','A handled exception lets the program keep going. It does not automatically ask the user again.','Change the message to `"Try 2 instead"` to give a concrete example.'],
          ['Run the next block only if the try block finishes normally.','Else','Skipped','Keeping success work here prevents the calculation from using a quantity that failed to convert.','Change the input to `"1"`. This path is now selected.'],
          ['The total line is skipped on the original run. Only the hint is visible.','Output','Use digits','An indented print belongs to its branch. On a failed conversion the receipt line is never reached.','Use `"5"` to send five cups through this line and see 1250.']
        ]
      }
    ]
  },
  {
    title: 'Modules and classes',
    description: 'Borrow tools from a module, keep separate tabs for two tables and print an itemized receipt.',
    lessons: [
      {
        title: 'Borrow a tool from a module',
        idea: 'Ten eggs need cartons that hold six each. A half-full carton still takes up one space on the truck.',
        labels: ['Load math', 'Divide eggs', 'Round up'],
        steps: [
          'Import a module, a collection of useful names. Python includes the math module with its standard library.',
          'Divide ten eggs by six spaces per carton. We need more than one carton.',
          '`math.ceil` returns the smallest integer at least as large as that quotient. Two cartons will do.'
        ],
        code: `import math

eggs = 10
cartons = math.ceil(eggs / 6)
print(cartons)`,
        output: '2',
        task: 'Try 6, 7, 12 and 13 eggs. Find the exact moment a new carton becomes necessary.',
        question: 'How many cartons does `math.ceil(12 / 6)` give?',
        choices: ['1','2','3'],
        answer: 1,
        why: 'The quotient is already a whole number. Two full cartons fit all twelve eggs.',
        reading: [
          'Where does ceil come from?',
          'Importing math makes the module available under the name math. The dot searches that module for the named tool. Reading `math.ceil` tells a teammate where to look for the rounding rule. In a larger project you can group your own functions into modules in the same way. Python normally reuses a loaded module when another file imports it in the same run.',
          'Rounding to the nearest integer can leave eggs behind. With seven eggs, `round(7 / 6)` gives one, but there is still a seventh egg to carry.',
          'Could you use whole-number arithmetic instead?',
          'For a nonnegative number of eggs, `(eggs + 5) // 6` counts every partial carton. Adding five makes even a single leftover egg reach the next group of six.'
        ],
        experiment: ['eggs = 10','eggs = 13','Twelve eggs fit exactly in two cartons. One more egg needs a third carton.','3'],
        notes: [
          ['Load the standard library module named math.','Module','math','The imported name gives this file access to a group of functions while keeping their names together.','Remove the import. Python raises `NameError` when it reaches `math.ceil`.'],
          ['Record the number of eggs to ship.','eggs','10','Putting the input in a named variable means we can test the rule on a new delivery without rewriting the calculation.','Set `eggs = 0`. No cartons are needed for an empty delivery.'],
          ['Divide first, then round the result toward the next whole number if necessary.','cartons','2','Ordinary division preserves the fractional part for these small quantities. That fraction tells ceil that some eggs still need a home.','Use `eggs // 6` inside ceil. The fraction disappears too early and the answer drops to 1.'],
          ['Display the integer number of cartons.','Output','2','Multiplying this answer by six gives the available space. The difference from the egg count is unused capacity.','Try `print(cartons * 6 - eggs)` to see two spare spaces.']
        ]
      },
      {
        title: 'A class for café tabs',
        idea: 'Two tables order drinks. Both follow the same pricing rule, but a charge at one table must leave the other table’s bill alone.',
        labels: ['Define a tab', 'Open two tabs', 'Charge one'],
        steps: [
          'A class describes a kind of object. Our Tab gives each new instance its own starting total.',
          'Calling `Tab()` twice creates two separate objects. We name them red and blue after their tables.',
          'Calling `red.add(250)` makes red the receiver of the charge. The blue total stays zero.'
        ],
        code: `class Tab:
    def __init__(self):
        self.total = 0

    def add(self, cents):
        self.total += cents

red = Tab()
blue = Tab()
red.add(250)
print(red.total, blue.total)`,
        output: '250 0',
        task: 'Charge red another 120 cents and blue 300 cents. Predict both totals before you run.',
        question: 'In `blue.add(100)`, what does `self` refer to?',
        choices: ['The number 100','The red tab','The blue tab'],
        answer: 2,
        why: 'Python supplies the receiving object as the first argument to this method. The written argument 100 fills cents.',
        reading: [
          'Why group a number and a function?',
          'Imagine a small notebook on each table. Every notebook follows one rule for adding a charge. The class defines that rule once. An instance is one actual notebook with its own data. When Python looks up add on red, it pairs the method with that object. Calling `red.add(250)` works here like calling `Tab.add(red, 250)`. That is how the shared instructions know which notebook to update.',
          'Assigning `blue = red` creates another name for the same tab. For independent bills, call `Tab()` twice. This is the same aliasing you saw with shopping lists.',
          'Would a class help with just one multiplication?',
          'A plain function works well for a calculation that needs no memory. The tab earns its extra structure by keeping a changing total across several calls.'
        ],
        experiment: ['blue = Tab()','blue = red','Both names reach the same object. A single charge becomes visible through both names.','250 250'],
        notes: [
          ['Begin a description of a new kind of object called Tab.','Class','Tab','Python collects the definitions in the indented class body. Individual tabs appear later when we call the class.','Rename the class to `Bill` and change both constructor calls to match. The totals stay the same.'],
          ['Define the method Python calls to initialize a new tab.','Initializer','__init__','Python passes in the new object. The name `self` is the usual way to refer to that object inside a method.','Rename this method to `start`. It no longer runs automatically and the first charge finds no total.'],
          ['Give this object its own total in cents.','Starting total','0','The dot stores an attribute on the object. A plain local variable would disappear when initialization finishes.','Start at 50 to simulate a cover charge. Red ends at 300 and blue at 50.'],
          ['Define an operation that needs a tab and a charge.','Method','add','The method lives on the class. Each call gets the particular receiving object through self.','Give cents a default of 250 and try calling `red.add()`.'],
          ['Read the current total, add the new charge and store the result on the same tab.','After charge','250','The old integer does not change. The attribute now refers to the sum, ready for the next call.','Use `self.total = cents` and charge red twice. The second amount replaces the first.'],
          ['Create and initialize the red table’s tab.','red.total','0','The parentheses request a new object. The name red lets us return to this exact bill later.','Insert `red.add(100)` immediately afterward. The later charge brings red to 350.'],
          ['Create a separate tab for blue.','blue.total','0','Both objects start with equal totals, but they have different identities. Updating one attribute leaves the other object untouched.','Add `print(red is blue)` below this line to see `False`.'],
          ['Ask the red tab to record 250 cents.','red.total','250','The name before the dot chooses the receiver. Only the amount needs to go inside the parentheses.','Change the receiver to blue. The two displayed amounts trade places.'],
          ['Read the total attribute from each object in turn.','Output','250 0','Reading these attributes simply retrieves the numbers. No method adds a charge during the display.','Print `red.total + blue.total` to show the combined amount.']
        ]
      },
      {
        title: 'Print the breakfast receipt',
        idea: 'Bring the pieces together. The customer chooses items and quantities, the café owns the prices and one function prepares the bill.',
        labels: ['Menu and order', 'Price each row', 'Print the total'],
        steps: [
          'A dictionary stores unit prices in cents. Each pair in the order gives an item name and the number requested.',
          'The loop unpacks one pair at a time. It looks up the price, multiplies by the count and prints one line.',
          'The running total increases by each line amount. Return it after the loop so the cashier can display the whole bill.'
        ],
        code: `def receipt(menu, order):
    total = 0
    for item, count in order:
        cost = menu[item] * count
        print(item, cost)
        total += cost
    return total

prices = {"tea": 250, "bun": 120}
basket = [("tea", 2), ("bun", 1)]
bill = receipt(prices, basket)
print("Total", bill)`,
        output: 'tea 500\nbun 120\nTotal 620',
        task: 'Add an egg for 100 cents to the menu and two eggs to the basket. Check that the total becomes 820. Then try an empty basket.',
        question: 'Why is `return total` indented less than `total += cost`?',
        choices: ['The function should finish after all rows','The function should return once per row','It makes printing faster'],
        answer: 0,
        why: 'A return inside the loop would end the function on the first item. Moving it outside the loop also lets an empty basket return zero.',
        reading: [
          'How can we check the bill as it grows?',
          'Cover the last row with your finger. The total should equal the cost of everything you can see so far. Initially that is zero. After the tea row it is 500. Adding the bun brings it to 620. This rule stays true after every completed turn, even for a basket of a hundred items. A rule that remains true like this is called an invariant. It gives you a way to find the exact step where a wrong total first appears.',
          'This tiny checkout assumes known items and positive counts. A missing item raises `KeyError`. A negative count quietly lowers the bill. A public checkout should check the whole basket before printing or saving any of it.',
          'If the customer orders tea twice on separate rows, will one row replace the other?',
          'Both rows survive in the list. Each reads the same menu entry. The dictionary needs one price for tea, while the list can record as many requests for tea as the customer makes.'
        ],
        experiment: ['("tea", 2)','("tea", 3)','The extra cup adds 250 cents to the tea row and the final total. The bun line stays the same.','tea 750\nbun 120\nTotal 870'],
        notes: [
          ['Define a function that accepts a price list and an order.','Inputs','menu, order','Supplying both inputs lets us reuse the same calculation for a different menu or a breakfast special.','Try a second call with `receipt({"tea": 90}, [("tea", 1)])` to price one discounted tea.'],
          ['Start this particular bill at zero cents.','total','0','Zero is the starting point for addition. It also gives the function a sensible answer for an empty order.','Start at 50 to include a flat service fee. Even an empty basket now costs 50.'],
          ['Unpack each pair into an item name and its requested count.','Rows','tea × 2, bun × 1','The list decides the order of the printed lines. The dictionary supplies prices without controlling the sequence.','Reverse the pairs inside the basket. The printed rows swap places but the total stays the same.'],
          ['Look up one unit price and multiply by the count.','Line costs','500, 120','The customer specifies how many items they want. The café supplies the price independently, so changing one menu entry updates every matching line.','Remove `* count`. The two teas are now charged as one and the bill drops to 370.'],
          ['Show a line for the current item before moving on.','First line','tea 500','The print is inside the loop, so a customer can check each charge and see how the final amount was calculated.','Use `print(count, item, cost)` to include the quantity beside each charge.'],
          ['Add the line amount to everything already charged.','Running total','0 → 500 → 620','Keeping the running total separate from the current cost preserves the earlier tea charge when the bun is priced.','Try `total = cost`. The final number is only 120 because the previous charge was overwritten.'],
          ['Once the loop is done, give the total back to the caller.','Returned','620','This line belongs to the function but sits outside the loop. Its position controls when checkout ends.','Indent this line four more spaces. Only the tea gets billed before the function exits.'],
          ['Set the café’s current prices in whole cents.','Unit prices','250, 120','The key in the menu must match the spelling used on the order. Unit prices can change without rewriting the calculation.','Change tea to 300 cents. The two cups now cost 600 and the bill becomes 720.'],
          ['Build an ordered list of two tickets.','Items','2 teas, 1 bun','A tuple gives each row two predictable fields. A list lets customers add more rows without changing earlier tickets.','Replace the basket with `[]`. There are no rows to print and the bill is zero.'],
          ['Call receipt. Its loop prints each row before the assignment finishes.','bill','620','The variable bill receives only the returned number. The printed item lines have already gone to the screen.','Call the function twice to see the rows printed twice. Each call starts its own total at zero.'],
          ['Print the final label and amount below the item lines.','Output','tea 500\nbun 120\nTotal 620','The caller decides how to display the result. A second caller could instead compare the total with the customer’s budget.','Replace this line with `print(bill <= 600)`. The answer is `False` because breakfast exceeds the budget by 20 cents.']
        ]
      }
    ]
  }
]
