import type { Chapter } from './types'

export const core: Chapter[] = [
  {
    title: 'Functions',
    description: 'Name a task, feed it inputs, and use its results.',
    lessons: [
      {
        title: 'Give a task a name',
        idea: 'Imagine a doorbell with a name display. Every visitor triggers the same greeting with a different name. A function lets you write that greeting once and call it whenever a visitor arrives.',
        steps: [
          'The word `func` starts a function definition. In `greet(name string)`, the parameter `name` is a local name for a piece of text the caller supplies.',
          'Execution starts in `main`. The call `greet("Ama")` gives the parameter the value "Ama", runs the lines inside the braces, then comes back.',
          'The next call gives `name` a fresh value, "Jo". Both calls use the same instructions, so changing the greeting in one place changes both lines.',
        ],
        labels: ['greet(name)', 'Hello Ama', 'Hello Jo'],
        code: `package main

import "fmt"

func greet(name string) {
	fmt.Println("Hello", name)
}

func main() {
	greet("Ama")
	greet("Jo")
}`,
        output: 'Hello Ama\nHello Jo',
        task: 'Add a third call with your own name. Then change "Hello" to "Welcome" inside greet and check all three lines.',
        question: 'How often does the greeting run if you define greet but never call it?',
        choices: ['Once when Go reads the file', 'Zero times', 'Once per parameter'],
        answer: 1,
        why: 'A definition describes a task. Each call asks Go to perform it once.',
      },
      {
        title: 'Return a result',
        idea: 'A calculator hands back a number so you can keep calculating. A function can hand a value back to the line that called it using `return`.',
        steps: [
          'Read `count, price int` as two whole-number inputs. The final `int` after the parentheses promises one whole-number result.',
          'The call supplies 3 for count and 4 for price, in that order. The expression `count * price` gives 12, and `return` ends this call.',
          'The caller stores the returned 12 in `cost`. Adding a delivery fee of 2 gives 14, which is the only value we print.',
        ],
        labels: ['3 items × 4', 'return 12', '12 + 2 = 14'],
        code: `package main

import "fmt"

func total(count, price int) int {
	return count * price
}

func main() {
	cost := total(3, 4)
	fmt.Println(cost + 2)
}`,
        output: '14',
        task: 'Change the order to five items at 4 each. Keep the delivery fee and check that you get 22.',
        question: 'What value does total(2, 5) hand back?',
        choices: ['7', '12', '10'],
        answer: 2,
        why: 'The function multiplies 2 by 5. Only the caller adds the delivery fee.',
      },
      {
        title: 'Get two answers at once',
        idea: 'Pack eleven biscuits into bags of four. You want to know both how many bags you filled and how many biscuits are left. Go can return both answers from one call.',
        steps: [
          'The pair `(int, int)` after the inputs describes two whole-number results. We assume each bag holds at least one biscuit.',
          'Integer division `11 / 4` gives 2 full bags. The remainder operator `11 % 4` gives the 3 biscuits left over.',
          'The assignment takes the results in order. The first goes into `bags` and the second into `left`. Use `_` in either position to discard that result.',
        ],
        labels: ['11 biscuits', '2 full bags', '3 left over'],
        code: `package main

import "fmt"

func pack(items, size int) (int, int) {
	return items / size, items % size
}

func main() {
	bags, left := pack(11, 4)
	fmt.Println(bags, left)
}`,
        output: '2 3',
        task: 'Try pack(12, 4) for an exact fit. Then replace left with _ in the assignment and print just bags.',
        question: 'With bags, left := pack(17, 5), what goes into left?',
        choices: ['2', '3', '5'],
        answer: 0,
        why: 'Three bags use 15 biscuits. The second result holds the remaining 2.',
      },
      {
        title: 'Accept any number of inputs',
        idea: 'A checkout can add two prices or twenty. A variadic function accepts a changing number of inputs of the same type, even none at all.',
        steps: [
          'The three dots in `prices ...int` let the caller supply as many integers as needed. Only the last parameter can work this way.',
          'Inside the function, `prices` is a list called a slice. `range` gives each position and price in turn. We skip the position with `_` and add 2, then 5, then 3.',
          'The first call returns 10. Calling `sum()` gives the loop nothing to visit, so the new total stays at its starting value of 0.',
        ],
        labels: ['2, 5, 3', '2 → 7 → 10', 'sum() = 0'],
        code: `package main

import "fmt"

func sum(prices ...int) int {
	total := 0
	for _, price := range prices {
		total += price
	}
	return total
}

func main() {
	fmt.Println(sum(2, 5, 3))
	fmt.Println(sum())
}`,
        output: '10\n0',
        task: 'Add 4 as a fourth price in the first call. Check which of the two totals changes.',
        question: 'Which call is valid for a parameter named prices of type ...int?',
        choices: ['sum("2")', 'sum(true, false)', 'sum(7, 8)'],
        answer: 2,
        why: 'The dots relax the number of inputs. The int part still requires whole numbers.',
      },
      {
        title: 'Pass a function as a value',
        idea: 'Imagine a machine that performs the same operation twice. You can choose the operation by handing it a function, just as you would hand it a number.',
        steps: [
          'The parameter `f` has type `func(int) int`. Any function with one integer input and one integer result fits here.',
          'We pass `double` by name so twice can call it later. Inside twice, the inner call `f(x)` changes 3 into 6.',
          'The outer call takes that 6 and doubles it again. The result of `f(f(x))` goes back to main for printing.',
        ],
        labels: ['double', '3 → 6', '6 → 12'],
        code: `package main

import "fmt"

func double(x int) int {
	return x * 2
}

func twice(x int, f func(int) int) int {
	return f(f(x))
}

func main() {
	fmt.Println(twice(3, double))
}`,
        output: '12',
        task: 'Rename double to addOne in both places and return x + 1. Check whether twice now gives 5.',
        question: 'Which expression hands the function itself to twice?',
        choices: ['twice(3, double(3))', 'twice(3, 6)', 'twice(3, double)'],
        answer: 2,
        why: 'The name double refers to the function. Adding parentheses with an argument calls it and produces a number.',
      },
      {
        title: 'Functions that remember',
        idea: 'Two ticket machines can use the same design while keeping separate counts. A function that carries access to variables from the place where it was created is called a closure.',
        steps: [
          'Each call to `machine()` creates its own `n` starting at zero. Its result type `func() int` means a function that takes no inputs and returns an integer.',
          'The function inside `machine` has no name. We return it for later, then call it twice through `a`. Both calls use the same n, so we get 1 and then 2.',
          'Creating `b` calls machine again. This time the inner function has access to a different n, so its first ticket is 1.',
        ],
        labels: ['n := 0', 'a → 1, 2', 'b → 1'],
        code: `package main

import "fmt"

func machine() func() int {
	n := 0
	return func() int {
		n++
		return n
	}
}

func main() {
	a := machine()
	fmt.Println(a())
	fmt.Println(a())
	b := machine()
	fmt.Println(b())
}`,
        output: '1\n2\n1',
        task: 'Replace b := machine() with b := a. Predict the last ticket when both names refer to the same function.',
        question: 'In the original program, what would one more call to a() return?',
        choices: ['1', '3', '4'],
        answer: 1,
        why: 'The first machine issued two tickets. A call to the second machine leaves the first count alone.',
      },
      {
        title: 'Solve a smaller copy',
        idea: 'A staircase has three blocks on its bottom row, two on the next and one on top. Counting one row and asking the same question about the smaller staircase is recursion.',
        steps: [
          'The call `blocks(3)` needs the bottom row of 3 plus the answer from `blocks(2)`. That second call needs 2 plus the answer from `blocks(1)`.',
          'Each call moves toward the stopping rule, also called the base case. With zero rows we return 0 immediately, so no further call is needed.',
          'Now finish the waiting additions in reverse order. One plus zero gives 1, two plus one gives 3, and three plus three gives 6.',
        ],
        labels: ['3 + blocks(2)', 'blocks(0) = 0', '1 → 3 → 6'],
        code: `package main

import "fmt"

func blocks(rows int) int {
	if rows <= 0 {
		return 0
	}
	return rows + blocks(rows-1)
}

func main() {
	fmt.Println(blocks(3))
}`,
        output: '6',
        task: 'Try four rows, then zero rows. Look for the extra four blocks in the first run and an immediate stop in the second.',
        question: 'Which change lets each call get closer to the stopping rule?',
        choices: ['Pass rows - 1', 'Pass rows', 'Pass rows + 1'],
        answer: 0,
        why: 'From a positive number of rows, repeatedly subtracting one reaches zero. Each waiting call can then finish.',
      },
    ],
  },
  {
    title: 'Arrays & slices',
    description: 'Store a row of values, pick a section, and grow it.',
    lessons: [
      {
        title: 'Number the slots in an array',
        idea: 'Picture a tray with exactly three spaces for eggs. An array keeps a fixed number of values of one type. A slot number, called an index, tells Go which value you mean.',
        steps: [
          'The type `[3]int` describes three whole numbers. Braces supply the first values. Go fills the unused third slot with the zero value for int, which is 0.',
          'The slots are numbered 0, 1 and 2. Assigning to `tray[2]` replaces the last value with 5. Index 3 would be outside the tray.',
          'Assigning the array to `other` copies all three numbers. Setting the first number in other to 9 leaves the original first number at 2.',
        ],
        labels: ['[2 4 0]', 'tray[2] = 5', 'other[0] = 9'],
        code: `package main

import "fmt"

func main() {
	tray := [3]int{2, 4}
	tray[2] = 5
	other := tray
	other[0] = 9
	fmt.Println(tray)
	fmt.Println(other)
}`,
        output: '[2 4 5]\n[9 4 5]',
        task: 'Change the type to [4]int. Check what appears in the new last slot of both arrays.',
        question: 'Which expression reads the second slot of tray?',
        choices: ['tray[0]', 'tray[1]', 'tray[2]'],
        answer: 1,
        why: 'The first slot has index 0, so the second has index 1. For a nonempty array the last index is len(tray) - 1.',
      },
      {
        title: 'Open a window with a slice',
        idea: 'A slice is a window onto a row of values. You can move the edges of the window without copying everything you see through it.',
        steps: [
          'Start with four seats numbered 0 through 3. In `seats[1:3]`, the left number is the first index to include and the right number is the first to leave out.',
          'The slice sees seats 1 and 2. Its own numbering starts at 0, so `pair[0]` and `seats[1]` reach the very same seat.',
          'Changing the first name through pair also changes the array. The slice type is `[]string`, with no fixed length written inside the brackets.',
        ],
        labels: ['A B C D', '[1:3] → B C', 'A X C D'],
        code: `package main

import "fmt"

func main() {
	seats := [4]string{"A", "B", "C", "D"}
	pair := seats[1:3]
	fmt.Println(pair)
	pair[0] = "X"
	fmt.Println(seats)
}`,
        output: '[B C]\n[A X C D]',
        task: 'Try seats[2:] instead. An omitted right edge means the end. Predict which seat X will replace.',
        question: 'Using the original seats, what does seats[:2] contain?',
        choices: ['A and B', 'B and C', 'A, B and C'],
        answer: 0,
        why: 'Leaving out the left edge starts at zero. The right edge 2 stops the slice just before C.',
      },
      {
        title: 'Visit each element with range',
        idea: 'Think of walking past price tags with a notebook. You can write down the position of each tag and a copy of its price. To change the tag on the shelf, use its position.',
        steps: [
          'The literal `[]int{3, 7, 9}` creates a slice with three prices. A loop with `range` visits the indices from 0 up to 2.',
          'On each visit, `i` is the index and `price` holds a copy of the number at that index. Adding 1 to the copy alone would leave the shelf unchanged.',
          'The assignment writes each new number back to `prices[i]`. If you need only the position, use `for i := range prices`.',
        ],
        labels: ['3 7 9', 'i = 0, p = 3', '4 8 10'],
        code: `package main

import "fmt"

func main() {
	prices := []int{3, 7, 9}
	for i, price := range prices {
		prices[i] = price + 1
	}
	fmt.Println(prices)
}`,
        output: '[4 8 10]',
        task: 'Replace the assignment with price++ followed by fmt.Println(i, price). Compare the printed copies with the final slice.',
        question: 'What does the single variable in for i := range prices receive?',
        choices: ['Each price', 'The slice length', 'Each index'],
        answer: 2,
        why: 'For a slice the first range result is the index. A second variable receives a copy of the element.',
      },
      {
        title: 'Start empty or reserve space',
        idea: 'A notebook can have room for six entries while only two lines are in use. A slice tracks both the length you can use now and the capacity available before it needs more space.',
        steps: [
          'A declaration like `var scores []int` has the zero value called `nil`. It has length 0 and capacity 0. An empty literal `[]int{}` also has length 0 but is distinct from nil.',
          'The call `make([]int, 2, 6)` prepares six spaces and makes two of them part of the slice. Those first two integers start at zero.',
          'Use `len` to count the entries and `cap` to count the available slots including those entries. Only indices 0 and 1 are ready to read or write.',
        ],
        labels: ['nil → 0', '[0 0] + room', 'len 2, cap 6'],
        code: `package main

import "fmt"

func main() {
	var scores []int
	fmt.Println(scores == nil, len(scores))
	scores = make([]int, 2, 6)
	fmt.Println(scores)
	fmt.Println(len(scores), cap(scores))
}`,
        output: 'true 0\n[0 0]\n2 6',
        task: 'Change the length in make to 0 while keeping capacity 6. Add a final print of scores == nil and check the result.',
        question: 'With make([]int, 2, 6), which is the highest index you may read immediately?',
        choices: ['5', '1', '2'],
        answer: 1,
        why: 'The current length governs indexing. With two elements, the final index is 1 even though there is room to grow.',
      },
      {
        title: 'Grow a slice with append',
        idea: 'When a notebook fills up, you can move its entries into a bigger notebook. The built-in function `append` handles that move for a slice and returns the updated view.',
        steps: [
          'The slice `a` starts with one item and room for one more. Assigning `b := append(a, 6)` uses the spare slot. Now b has length 2 while a still has length 1.',
          'Both slices still look at the same storage. Changing `b[0]` to 8 changes the entry seen by a too.',
          'Appending 9 to the full b requires new storage. Go copies the existing entries there, so changing the first entry of c leaves b alone.',
        ],
        labels: ['a = [4]', 'b = [8 6]', 'c = [1 6 9]'],
        code: `package main

import "fmt"

func main() {
	a := make([]int, 1, 2)
	a[0] = 4
	b := append(a, 6)
	b[0] = 8
	fmt.Println(a, b)
	c := append(b, 9)
	c[0] = 1
	fmt.Println(b, c)
}`,
        output: '[8] [8 6]\n[8 6] [1 6 9]',
        task: 'Raise the starting capacity to 3. Watch the second line for a change to b after c[0] = 1.',
        question: 'Why do you usually write s = append(s, value)?',
        choices: ['To keep the new length and any new storage', 'To sort the elements', 'To clear the slice first'],
        answer: 0,
        why: 'Append returns a slice with the updated length. It can even point at a new array, so you need to keep its result.',
      },
      {
        title: 'Copy into independent storage',
        idea: 'Suppose you want to try a new route without changing the original itinerary. A second name for the same slice still shares its stops. Prepare fresh space and copy the entries into it.',
        steps: [
          'The call `make([]string, len(route))` gives the draft three ready-to-fill slots in a new array.',
          'The built-in `copy(draft, route)` takes the destination first and the source second. It returns how many entries fit, which is the smaller of their lengths.',
          'Replacing the middle stop in the draft leaves the original route intact. Copy works one level deep, so entries that are themselves slices can still share storage.',
        ],
        labels: ['A B C', '3 copied', 'A X C'],
        code: `package main

import "fmt"

func main() {
	route := []string{"A", "B", "C"}
	draft := make([]string, len(route))
	n := copy(draft, route)
	draft[1] = "X"
	fmt.Println(n)
	fmt.Println(route, draft)
}`,
        output: '3\n[A B C] [A X C]',
        task: 'Make the draft length 2. Predict both the number copied and the missing stop.',
        question: 'How many entries can copy write into a slice of length 0 and capacity 4?',
        choices: ['Four', 'All the source entries', 'Zero'],
        answer: 2,
        why: 'Copy uses the lengths of the two slices and never extends the destination. Append can grow a slice.',
      },
      {
        title: 'Build a shortlist',
        idea: 'A race organizer needs the scores of everyone who qualified. Combine a loop, a decision and a growing slice to collect only the scores that meet the cutoff.',
        steps: [
          'The function accepts a slice and an integer cutoff. Its result type `[]int` tells the caller to expect a slice of whole numbers.',
          'Start with an empty result. Each score at least as high as the cutoff is appended to the result. Appending to a nil slice works too.',
          'The return hands back the selected scores in their original order. The input still contains every score, so we can try a different cutoff later.',
        ],
        labels: ['4 8 7 3', 'score >= 7', '[8 7]'],
        code: `package main

import "fmt"

func qualify(scores []int, cutoff int) []int {
	var result []int
	for _, score := range scores {
		if score >= cutoff {
			result = append(result, score)
		}
	}
	return result
}

func main() {
	scores := []int{4, 8, 7, 3}
	fmt.Println(qualify(scores, 7))
}`,
        output: '[8 7]',
        task: 'Change >= to > and run again. Then raise the cutoff to 10 and see how an empty result prints.',
        question: 'With the original >= rule, which scores qualify at a cutoff of 4?',
        choices: ['[8 7]', '[4 8 7]', '[4 7 8]'],
        answer: 1,
        why: 'The comparison includes a score equal to the cutoff. The loop preserves the order it visits.',
      },
    ],
  },
  {
    title: 'Maps & structs',
    description: 'Look up values by key and group related details.',
    lessons: [
      {
        title: 'Look up a value by name',
        idea: 'At a fruit stall, you usually ask for the price of an apple by name. A map connects each key, like "apple", to one value, like its price.',
        steps: [
          'Read `map[string]int` from the inside out. Each key is a string and its value is an integer. The braces give the starting prices.',
          'Use the key in brackets to look up a price. Assigning to a key that already exists replaces its old value.',
          'Assigning to a new key adds an entry. The built-in `len` counts different keys, so two apple prices entered one after the other still give one apple entry.',
        ],
        labels: ['apple → 2', 'apple → 3', 'pear → 4'],
        code: `package main

import "fmt"

func main() {
	prices := map[string]int{"apple": 2}
	fmt.Println(prices["apple"])
	prices["apple"] = 3
	prices["pear"] = 4
	fmt.Println(prices["apple"], len(prices))
}`,
        output: '2\n3 2',
        task: 'Set prices["pear"] to 6 after the existing assignment, then print the pear price and map length.',
        question: 'What happens when you assign a second value to the same map key?',
        choices: ['A duplicate key appears', 'Go adds both values', 'The new value replaces the old one'],
        answer: 2,
        why: 'A map keeps one value for each distinct key. To add numbers instead, use an operation like +=.',
      },
      {
        title: 'Tell missing from zero',
        idea: 'A shop can carry tea and have zero tins left, or it can have no listing for tea at all. A map lookup can tell you which situation you have.',
        steps: [
          'The key "tea" exists with a count of 0. A lookup in the form `n, ok := stock["tea"]` also gives a true or false answer about the key.',
          'The built-in `delete` removes the entire entry. Deleting a key that is already absent is safe.',
          'Now the lookup supplies the zero value for int and false for the presence check. Both variables already exist, so we update them with `=`.',
        ],
        labels: ['0, true', 'delete tea', '0, false'],
        code: `package main

import "fmt"

func main() {
	stock := map[string]int{"tea": 0}
	n, ok := stock["tea"]
	fmt.Println(n, ok)
	delete(stock, "tea")
	n, ok = stock["tea"]
	fmt.Println(n, ok)
}`,
        output: '0 true\n0 false',
        task: 'Replace delete(stock, "tea") with stock["tea"] = 0. Check the two presence flags.',
        question: 'Which test tells you whether a key exists, even if its count is zero?',
        choices: ['Read the second lookup result', 'Check whether the count is positive', 'Check if the map has any entries'],
        answer: 0,
        why: 'The second result answers the question for this exact key. The count alone can mean two different things.',
      },
      {
        title: 'Count repeated items',
        idea: 'To tally votes, give each candidate a box and drop a token in it whenever you read that name. A map can start a new tally automatically the first time you increase a count.',
        steps: [
          'The call `make(map[string]int)` creates an empty map ready for writes. A `var counts map[string]int` declaration alone would leave it nil, and writing to a nil map causes a panic.',
          'For a new name the lookup starts at 0. Each `counts[name]++` stores one more vote for that name.',
          'The second loop visits all map values and adds them. Go leaves map iteration order unspecified, so we print the separate counts by key in a chosen order.',
        ],
        labels: ['Ana Bo Ana', 'Ana 2, Bo 1', 'total 3'],
        code: `package main

import "fmt"

func main() {
	votes := []string{"Ana", "Bo", "Ana"}
	counts := make(map[string]int)
	for _, name := range votes {
		counts[name]++
	}
	total := 0
	for _, n := range counts {
		total += n
	}
	fmt.Println(counts["Ana"], counts["Bo"], total)
}`,
        output: '2 1 3',
        task: 'Add a vote for "Jo". Compare total with len(counts) by printing the length on a new line.',
        question: 'Why does the total stay reliable if Go visits the map keys in a different order?',
        choices: ['Keys always come alphabetically', 'Adding these counts gives the same sum in any order', 'Only the first key counts'],
        answer: 1,
        why: 'Both 2 + 1 and 1 + 2 give 3. A task like printing a sorted list of names would need a separate ordering step.',
      },
      {
        title: 'Design a record with struct',
        idea: 'A library card has labeled spaces for different kinds of information. A struct groups fields under one type, with a name and a type for each field.',
        steps: [
          'The definition `type Book struct` gives this record a name. Each Book has a text field called Title and a true-or-false field called Loaned.',
          'Braces create a Book. We only fill in the title, so Loaned gets the zero value for bool, which is false. A dot selects a field.',
          'Assigning the book to `copyBook` copies both fields. We mark just the second book as loaned and compare the records.',
        ],
        labels: ['Book', 'Loaned false', 'copy → true'],
        code: `package main

import "fmt"

type Book struct {
	Title  string
	Loaned bool
}

func main() {
	book := Book{Title: "Sea"}
	copyBook := book
	copyBook.Loaned = true
	fmt.Println(book.Title, book.Loaned)
	fmt.Println(copyBook.Title, copyBook.Loaned)
}`,
        output: 'Sea false\nSea true',
        task: 'Add a Pages int field to Book. Print book.Pages before setting its value and see what Go supplies.',
        question: 'What does book.Title select?',
        choices: ['A field of this particular book', 'The title of every book', 'A map entry with key "Title"'],
        answer: 0,
        why: 'The dot chooses a named field on the value to its left. Every Book value has its own Title field.',
      },
      {
        title: 'Store records in a map',
        idea: 'Put a collection of player records behind a lookup by player ID. Reading a struct from a map gives you a copy you can edit and put back.',
        steps: [
          'Here `map[int]Player` pairs a whole-number ID with a Player record. We store Kai under key 7 with a starting score of 2.',
          'The lookup copies the record into `p`. We can update p.Score there. Go disallows an assignment directly to the field `team[7].Score` because a map entry has no stable address we can use this way.',
          'The map still shows 2 until we store the updated record under key 7. A fresh lookup now finds the new score.',
        ],
        labels: ['7 → Kai, 2', 'p.Score = 3', '7 → Kai, 3'],
        code: `package main

import "fmt"

type Player struct {
	Name  string
	Score int
}

func main() {
	team := make(map[int]Player)
	team[7] = Player{Name: "Kai", Score: 2}
	p := team[7]
	p.Score++
	fmt.Println(team[7].Score)
	team[7] = p
	fmt.Println(team[7].Name, team[7].Score)
}`,
        output: '2\nKai 3',
        task: 'Remove the line team[7] = p. Check whether increasing the copied score has any effect on the last print.',
        question: 'Which line updates the record stored in the map?',
        choices: ['p := team[7]', 'p.Score++', 'team[7] = p'],
        answer: 2,
        why: 'Only the assignment back into the map replaces the stored Player. Until then the two records have separate Score fields.',
      },
      {
        title: 'Build a struct from smaller parts',
        idea: 'A concert ticket contains a seat location and a show name. Embedding lets you put one named type inside another and reach its fields with a shorter path.',
        steps: [
          'Define Seat first with a Row and a Number. The Ticket definition lists `Seat` on its own, so Go uses the type name as the field name.',
          'Build a Seat for row B, number 6. Then put that Seat into the Ticket along with the show name.',
          'The full path `t.Seat.Row` works. Go also accepts `t.Row` because it can find that field unambiguously through the embedded Seat. This shortcut is called promotion.',
        ],
        labels: ['Seat B 6', 'Ticket + Seat', 't.Row → B'],
        code: `package main

import "fmt"

type Seat struct {
	Row    string
	Number int
}

type Ticket struct {
	Seat
	Show string
}

func main() {
	s := Seat{Row: "B", Number: 6}
	t := Ticket{Seat: s, Show: "Jazz"}
	fmt.Println(t.Show, t.Seat.Row, t.Number)
	fmt.Println(t.Row)
}`,
        output: 'Jazz B 6\nB',
        task: 'Add t.Row = "C" before the prints. Check both forms of the path and print s.Row too.',
        question: 'Which path names the same field as t.Number?',
        choices: ['t.Show.Number', 't.Seat.Number', 's.Ticket.Number'],
        answer: 1,
        why: 'Promotion gives a shorter way to reach the Number within the embedded Seat. The ticket stores just one such field.',
      },
    ],
  },
  {
    title: 'Pointers & methods',
    description: 'Follow addresses and give your types their own actions.',
    lessons: [
      {
        title: 'Follow a pointer',
        idea: 'A note can tell you the score, or it can tell you where to find the scoreboard. A pointer holds the address of a variable, so you can follow it to the current value.',
        steps: [
          'The variable `score` holds 7. Prefix its name with `&` to get its address. Go gives `p` the type `*int`, meaning a pointer to an integer.',
          'In an expression, `*p` means “follow p to the variable there.” Reading through the pointer gets us 7. This is called dereferencing.',
          'We can write through the same pointer. Assigning 9 to `*p` changes the number in score, and both ways of reading it now give 9.',
        ],
        labels: ['score = 7', 'p → score', '*p = 9'],
        code: `package main

import "fmt"

func main() {
	score := 7
	p := &score
	fmt.Println(*p)
	*p = 9
	fmt.Println(score, *p)
}`,
        output: '7\n9 9',
        task: 'Replace *p = 9 with score = 12. Check whether the pointer sees the new value too.',
        question: 'Which expression gives you the address of score?',
        choices: ['*score', '&score', 'score + 1'],
        answer: 1,
        why: 'The ampersand takes the address. The star in an expression follows a pointer back to the variable.',
      },
      {
        title: 'Let a function update a variable',
        idea: 'Go copies each argument into its parameter. You can send a copy of a number or a copy of its address. Two copies of the address can still lead to one shared number.',
        steps: [
          'Calling `tryAdd(tips)` puts 5 in a local parameter. That local number rises to 6 and disappears when the function finishes.',
          'The call `add(&tips)` copies the address into p. We use `*p` on the right to read the current value of tips.',
          'On the left of the assignment, `*p` chooses where the result goes. The new 6 lands in the original tips variable in main.',
        ],
        labels: ['copy → 6', 'p → tips', 'tips = 6'],
        code: `package main

import "fmt"

func tryAdd(n int) {
	n++
}

func add(p *int) {
	*p = *p + 1
}

func main() {
	tips := 5
	tryAdd(tips)
	fmt.Println(tips)
	add(&tips)
	fmt.Println(tips)
}`,
        output: '5\n6',
        task: 'Call each function twice before its corresponding print. Predict which line changes.',
        question: 'What exactly does add receive?',
        choices: ['A copy of the address of tips', 'A copy of the number 5', 'The name "tips" as text'],
        answer: 0,
        why: 'The address itself is copied. Following it allows the function to write to the caller’s variable.',
      },
      {
        title: 'Check for a missing pointer',
        idea: 'An empty address line on a form gives you nowhere to deliver a letter. A pointer with the value `nil` points nowhere. That can be useful when “no reading yet” differs from a reading of zero.',
        steps: [
          'The zero value of `*int` is nil. We check for it before reading through p. Following a nil pointer would cause a runtime panic.',
          'The call `new(int)` sets aside an integer initialized to 0 and returns its address. The pointer now leads to a real reading of zero.',
          'Assigning through the pointer replaces 0 with 18. The same display function can now handle both missing and present readings.',
        ],
        labels: ['p = nil', 'p → 0', 'p → 18'],
        code: `package main

import "fmt"

func display(p *int) {
	if p == nil {
		fmt.Println("no reading")
		return
	}
	fmt.Println(*p)
}

func main() {
	var p *int
	display(p)
	p = new(int)
	display(p)
	*p = 18
	display(p)
}`,
        output: 'no reading\n0\n18',
        task: 'After the last call, add p = nil and display(p). Check how the message changes.',
        question: 'What is true immediately after p = new(int)?',
        choices: ['p is nil', 'Reading *p will fail', 'p points to an integer equal to zero'],
        answer: 2,
        why: 'A pointer to the number zero is a valid address. A nil pointer has no target at all.',
      },
      {
        title: 'Reach fields through a pointer',
        idea: 'A team might share one shopping list instead of keeping separate copies. A pointer to a struct lets two parts of your program work with the same record.',
        steps: [
          'The expression `&List{Items: 2}` builds a List and takes its address. We give that pointer to `addItem`.',
          'Go gives us a shortcut for struct fields. With a pointer p, `p.Items` here means `(*p).Items`. The function increments that field on the shared record.',
          'The assignment to `snapshot` follows the pointer and copies the resulting struct. Changing the copied count leaves the shared record at 3.',
        ],
        labels: ['list → 2', 'p.Items → 3', 'snapshot → 0'],
        code: `package main

import "fmt"

type List struct {
	Items int
}

func addItem(p *List) {
	p.Items++
}

func main() {
	list := &List{Items: 2}
	addItem(list)
	snapshot := *list
	snapshot.Items = 0
	fmt.Println(list.Items, snapshot.Items)
}`,
        output: '3 0',
        task: 'Remove the star in snapshot := *list. Compare the printed counts when both variables hold a pointer.',
        question: 'Given a pointer p to this List, what does p.Items mean?',
        choices: ['The address of Items', '(*p).Items', 'A new copy of the entire list'],
        answer: 1,
        why: 'For a pointer to a struct, Go follows the pointer automatically when you select a field.',
      },
      {
        title: 'Give a type a method',
        idea: 'A rectangle knows its width and height. You can attach a function to the rectangle type so that asking for its area reads like an action on that specific shape. This is a method.',
        steps: [
          'Define a Rect with two integer fields. The line `Width, Height int` is a short way to give both fields the same type.',
          'In `func (r Rect) Area() int`, the extra pair of parentheses introduces the receiver. It names the Rect value the method works on.',
          'The call `tile.Area()` supplies tile as the receiver. This value receiver gets a copy of tile, multiplies its dimensions, and returns 12.',
        ],
        labels: ['Rect 3 × 4', '(r Rect)', 'Area() → 12'],
        code: `package main

import "fmt"

type Rect struct {
	Width, Height int
}

func (r Rect) Area() int {
	return r.Width * r.Height
}

func main() {
	tile := Rect{Width: 3, Height: 4}
	fmt.Println(tile.Area())
}`,
        output: '12',
        task: 'Add a Perimeter method on Rect that returns 2 * (r.Width + r.Height). Call it on tile and check for 14.',
        question: 'In tile.Area(), which value supplies the receiver?',
        choices: ['tile', 'The returned 12', 'The Width field alone'],
        answer: 0,
        why: 'The value before the dot supplies the receiver. Inside the method the receiver has the local name r.',
      },
      {
        title: 'Choose a pointer receiver',
        idea: 'A counter needs to keep its new count after a click. A method with a pointer receiver can update the original counter, while a method with a value receiver works on a copy.',
        steps: [
          'A fresh `Counter{}` starts at 0. The method `Try` gets a copy of the struct and increases only the count on that copy.',
          'The receiver of `Click` is `*Counter`. Go can take the address of the local variable c, so the call `c.Click()` is shorthand here for `(&c).Click()`.',
          'Both Click calls update the same field. The first raises it to 1 and the second raises it to 2.',
        ],
        labels: ['Try → copy', 'Click → 1', 'Click → 2'],
        code: `package main

import "fmt"

type Counter struct {
	N int
}

func (c Counter) Try() {
	c.N++
}

func (c *Counter) Click() {
	c.N++
}

func main() {
	c := Counter{}
	c.Try()
	fmt.Println(c.N)
	c.Click()
	c.Click()
	fmt.Println(c.N)
}`,
        output: '0\n2',
        task: 'Add a star before Counter in the receiver of Try. Predict the new first and last counts.',
        question: 'Which receiver lets the method change the original integer field?',
        choices: ['(c Counter)', '(c int)', '(c *Counter)'],
        answer: 2,
        why: 'A copied pointer reaches the original struct. Updating the integer in a copied struct affects only that copy.',
      },
      {
        title: 'Save a method for later',
        idea: 'A button can remember what to do when someone clicks it. Taking a method by name, without calling it, creates a function that remembers the receiver. Go calls this a method value.',
        steps: [
          'The declaration `type Score int` defines a distinct type based on int. Go lets you attach methods to types you define locally, including a numeric type like Score.',
          'The expression `s.Double` saves the method together with a copy of its value receiver, 4. The parentheses in `later()` will run it when we are ready.',
          'We change s to 7. The saved function still doubles 4, while a fresh call on s doubles 7. A pointer receiver would save a pointer instead.',
        ],
        labels: ['Score(4)', 'save s.Double', '8 and 14'],
        code: `package main

import "fmt"

type Score int

func (s Score) Double() Score {
	return s * 2
}

func main() {
	s := Score(4)
	later := s.Double
	s = 7
	fmt.Println(later(), s.Double())
}`,
        output: '8 14',
        task: 'Change the receiver to (s *Score) and the return line to return *s * 2. Check which value the saved method now doubles.',
        question: 'What does later := s.Double store?',
        choices: ['The number 8', 'A function with a receiver already supplied', 'A second Score variable'],
        answer: 1,
        why: 'The parentheses are missing on purpose. Go saves the method and receiver and waits for the call.',
      },
    ],
  },
]
