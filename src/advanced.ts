import type { Chapter } from './types'

export const advanced: Chapter[] = [
  {
    title: 'Interfaces',
    description: 'Give different types the same job and see how Go chooses a method.',
    lessons: [
      {
        title: 'One job, many types',
        idea: 'A doorbell and a bicycle bell make different sounds. If you only want to ring one, both will do. An interface lists the methods a value needs for a job.',
        steps: [
          'Read `Bell` as a requirement. A value must have a method named `Ring` that takes no arguments and returns a string.',
          'Both `Door` and `Bike` have that method. Go checks the match automatically, so neither type has to declare that it implements `Bell`.',
          'The loop holds one bell at a time. Calling `b.Ring()` runs the method for the actual value inside `b`, first a doorbell, then a bike bell.',
        ],
        labels: ['Ring() string', 'Door, Bike', 'ding / tring'],
        code: `package main

import "fmt"

type Bell interface {
	Ring() string
}

type Door struct{}
type Bike struct{}

func (Door) Ring() string { return "ding" }
func (Bike) Ring() string { return "tring" }

func main() {
	bells := []Bell{Door{}, Bike{}}
	for _, b := range bells {
		fmt.Println(b.Ring())
	}
}`,
        output: 'ding\ntring',
        task: 'Add another Door{} at the end of the slice. Predict the third line before you run it.',
        question: 'Which method lets a new type satisfy Bell?',
        choices: ['Ring() int', 'Ring() string', 'Sound() string'],
        answer: 1,
        why: 'Go checks the method name, its input types and its result types. Only Ring() string matches all three.',
      },
      {
        title: 'When a pointer fits',
        idea: 'A ticket dispenser needs to remember how many tickets it has handed out. A method that updates the dispenser needs access to the original. That changes which value you can hand to an interface.',
        steps: [
          'The `Issuer` interface asks for `Next() int`. The receiver `d *Desk` means the method works through a pointer to a desk.',
          'The methods on `*Desk` include `Next`. A plain `Desk` does not have that pointer method in its method set, so the interface needs `&desk`.',
          'Both calls reach the same desk. The first increases its number to 1 and the second increases it to 2.',
        ],
        labels: ['Next() int', '&desk', '1 then 2'],
        code: `package main

import "fmt"

type Issuer interface {
	Next() int
}

type Desk struct{ number int }

func (d *Desk) Next() int {
	d.number++
	return d.number
}

func main() {
	desk := Desk{}
	var tickets Issuer = &desk
	fmt.Println(tickets.Next())
	fmt.Println(tickets.Next())
}`,
        output: '1\n2',
        task: 'Replace &desk with desk. Read the compiler message about the pointer receiver, then restore the ampersand.',
        question: 'Why can desk.Next() work even though assigning desk to Issuer fails?',
        choices: ['Interfaces cannot store structs', 'The method runs on a copy', 'Go can take the address for a direct method call'],
        answer: 2,
        why: 'For a direct call on an addressable variable, Go can interpret desk.Next() as (&desk).Next(). Interface assignment requires the supplied type itself to satisfy the interface.',
      },
      {
        title: 'Combine small interfaces',
        idea: 'A light switch might only turn a lamp on. A controller needs to turn it off too. Embedding interfaces lets you combine several small requirements in one place.',
        steps: [
          'Each small interface describes one button. `Starter` requires `Start` and `Stopper` requires `Stop`.',
          'Writing both names inside `Control` brings in both requirements. A value must provide both methods to fit.',
          'A `Lamp` provides the two methods. The controller calls them in order, printing the change each time.',
        ],
        labels: ['Start + Stop', 'Control', 'on then off'],
        code: `package main

import "fmt"

type Starter interface{ Start() }
type Stopper interface{ Stop() }

type Control interface {
	Starter
	Stopper
}

type Lamp struct{}

func (Lamp) Start() { fmt.Println("on") }
func (Lamp) Stop()  { fmt.Println("off") }

func main() {
	var c Control = Lamp{}
	c.Start()
	c.Stop()
}`,
        output: 'on\noff',
        task: 'Change the type of c from Control to Starter. See which call the compiler rejects, even though Lamp has both methods.',
        question: 'What does a value need to satisfy Control?',
        choices: ['Either Start or Stop', 'A field called Control', 'Both Start and Stop'],
        answer: 2,
        why: 'Each embedded interface adds requirements. Code using a Control can safely call both methods.',
      },
      {
        title: 'Look inside any',
        idea: 'Imagine a parcel with its contents written on a hidden tag. A variable of type `any` can carry a value of any Go type. A type assertion checks the tag before you use what is inside.',
        steps: [
          '`any` is another name for `interface{}`, an interface with no required methods. This parcel holds the integer 42.',
          'The expression `parcel.(string)` asks whether the parcel holds a string. With two results, a mismatch gives the zero value for that type and `false`.',
          'Asking for `int` succeeds. The two results are now a usable integer and `true`, so arithmetic is available.',
        ],
        labels: ['any = 42', 'string? no', 'int? yes'],
        code: `package main

import "fmt"

func main() {
	var parcel any = 42
	_, ok := parcel.(string)
	fmt.Println(ok)
	n, ok := parcel.(int)
	fmt.Println(n+1, ok)
}`,
        output: 'false\n43 true',
        task: 'Change 42 to "42". Watch the checks reverse and explain why adding 1 now prints 1.',
        question: 'What does a failed two-result assertion to int produce?',
        choices: ['The original value and false', '0 and false', 'A converted integer and true'],
        answer: 1,
        why: 'A type assertion checks the existing type. When the check fails, the integer result defaults to zero. The one-result form would panic on a mismatch.',
      },
      {
        title: 'Sort by type',
        idea: 'A checkout scanner can encounter a word, a quantity or something unexpected. A type switch gives each kind of value its own path.',
        steps: [
          'A slice of `any` holds three different types. The loop picks up one value at a time.',
          'Inside this special switch, `item.(type)` checks the actual type. In `case int`, Go knows that `v` is an integer, so multiplying it is safe.',
          'The string case adds a label. The boolean has no matching case, so `default` catches it.',
        ],
        labels: ['tea, 3, true', 'check type', 'label / total'],
        code: `package main

import "fmt"

func main() {
	for _, item := range []any{"tea", 3, true} {
		switch v := item.(type) {
		case string:
			fmt.Println("item", v)
		case int:
			fmt.Println("total", v*2)
		default:
			fmt.Println("unknown")
		}
	}
}`,
        output: 'item tea\ntotal 6\nunknown',
        task: 'Add a case bool branch that prints "in stock" and v. Check what replaces the last line.',
        question: 'Which branch handles the string "3"?',
        choices: ['case int', 'default', 'case string'],
        answer: 2,
        why: 'A type switch uses the actual type. The characters between quotes form a string, even when they look like a number.',
      },
      {
        title: 'The typed nil surprise',
        idea: 'Think of an interface as a type tag plus a value. A newly declared interface variable with no initial value has neither. A nil pointer can still bring along a type tag, which explains a common surprise when checking for nil.',
        steps: [
          'The first variable has no assigned type inside it or stored value. Comparing it with `nil` gives true.',
          'The pointer `p` is nil, but its type is `*int`. Assigning it to `box` records both the pointer type and its nil value.',
          'The interface now has a type, so the equality check gives false. The format verb `%T` reveals the stored type.',
        ],
        labels: ['nil, nil', '*int, nil', 'box != nil'],
        code: `package main

import "fmt"

func main() {
	var box any
	fmt.Println(box == nil)
	var p *int
	box = p
	fmt.Println(box == nil)
	fmt.Printf("%T\\n", box)
}`,
        output: 'true\nfalse\n*int',
        task: 'Insert box = nil before the second comparison. Check the result and the type that %T prints.',
        question: 'When does an interface compare equal to nil?',
        choices: ['When it holds no type and no value', 'Whenever its stored pointer is nil', 'Whenever it holds an empty string'],
        answer: 0,
        why: 'A typed nil pointer supplies a type tag. This also matters when returning an error interface, where success should normally return nil directly.',
      },
    ],
  },
  {
    title: 'Errors & recovery',
    description: 'Handle failed operations, keep useful clues and clean up safely.',
    lessons: [
      {
        title: 'Return a result and an error',
        idea: 'A ticket machine may give you a ticket or explain why it could not. Many Go functions return a result alongside an error. The caller checks the error before trusting the result.',
        steps: [
          'The two return types in `(int, error)` promise a number and a way to report trouble. Here the number is the change from a five-coin ticket.',
          'Three coins are too few. `errors.New` creates an error with a message, and the function returns immediately.',
          'The caller sees `err != nil`, displays the message and leaves. With enough coins, `nil` signals success and the caller can use the change.',
        ],
        labels: ['pay 3', '3 < 5', 'need 5 coins'],
        code: `package main

import (
	"errors"
	"fmt"
)

func buy(coins int) (int, error) {
	if coins < 5 {
		return 0, errors.New("need 5 coins")
	}
	return coins - 5, nil
}

func main() {
	change, err := buy(3)
	if err != nil {
		fmt.Println(err)
		return
	}
	fmt.Println("change", change)
}`,
        output: 'need 5 coins',
        task: 'Try buy(5) and buy(8). Notice that zero change can be a successful result.',
        question: 'Why check err instead of checking whether change is zero?',
        choices: ['Zero always means failure', 'Exact payment also leaves zero change', 'Go cannot compare numbers to zero'],
        answer: 1,
        why: 'The error tells you whether the transaction worked. Exact payment and a rejected payment both return zero in the first position.',
      },
      {
        title: 'Wrap errors and find a cause',
        idea: 'A message like “sold out” becomes more useful when it tells you which show failed to book. Wrapping adds that detail while keeping the original error available for another part of the program to inspect.',
        steps: [
          'Create one shared error for a sold-out show. This known value is sometimes called a sentinel error.',
          'The special `%w` in `fmt.Errorf` wraps the original error inside a new one. Printing the wrapper shows both the show name and the cause.',
          'Use `errors.Is` to look through the wrapper for the shared error. This still works if the show name changes.',
        ],
        labels: ['sold out', 'wrap with %w', 'Is? true'],
        code: `package main

import (
	"errors"
	"fmt"
)

var ErrFull = errors.New("sold out")

func main() {
	err := fmt.Errorf("Friday show: %w", ErrFull)
	fmt.Println(err)
	fmt.Println(errors.Is(err, ErrFull))
}`,
        output: 'Friday show: sold out\ntrue',
        task: 'Replace %w with %v. Compare the first line and the result of errors.Is.',
        question: 'Why does %v change the second line?',
        choices: ['It formats the message without wrapping the error', 'It erases all printed text', 'It changes ErrFull itself'],
        answer: 0,
        why: 'Matching text does not establish a link to the original error. The %w verb preserves that link for errors.Is.',
      },
      {
        title: 'Carry details in a custom error',
        idea: 'A ticket app might need the number of seats left to suggest a smaller booking. Give the error a field for that number. This saves the caller from having to read digits out of a sentence.',
        steps: [
          'The built-in `error` interface asks for `Error() string`. Adding that method lets `Seats` carry both a message and a count.',
          'Wrap a `Seats` value with a label for the event. A person can read the complete message when it prints.',
          '`errors.As` searches for a matching type. We give it `&detail` so it can fill the variable on a match, then read `detail.Left`.',
        ],
        labels: ['Seats{2}', 'wrap error', 'Left = 2'],
        code: `package main

import (
	"errors"
	"fmt"
)

type Seats struct{ Left int }

func (s Seats) Error() string {
	return fmt.Sprintf("only %d left", s.Left)
}

func main() {
	err := fmt.Errorf("concert: %w", Seats{2})
	fmt.Println(err)
	var detail Seats
	if errors.As(err, &detail) {
		fmt.Println("offer", detail.Left)
	}
}`,
        output: 'concert: only 2 left\noffer 2',
        task: 'Change Seats{2} to Seats{4}. Verify that the message and the suggested offer both update.',
        question: 'What does &detail give errors.As?',
        choices: ['A place to store the matching error', 'A copy of the error message', 'The number of seats requested'],
        answer: 0,
        why: 'The address lets errors.As assign the matched Seats value to detail. Check its boolean result before you rely on that value.',
      },
      {
        title: 'Schedule cleanup with defer',
        idea: 'When you enter a room, you can plan to switch off the light and lock the door as you leave. A deferred call runs on the way out of its function, even when you return early.',
        steps: [
          'The first `defer` schedules a call for later. Go evaluates its arguments now, so the call remembers room 4.',
          'Next we schedule the light switch. Changing the room variable affects the ordinary print that runs immediately.',
          'When `visit` returns, the most recently scheduled call runs first. We switch off the light, then lock the original room.',
        ],
        labels: ['lock 4 later', 'lights later', 'lights / lock'],
        code: `package main

import "fmt"

func visit() {
	room := 4
	defer fmt.Println("lock", room)
	defer fmt.Println("lights off")
	room = 5
	fmt.Println("next", room)
}

func main() {
	visit()
}`,
        output: 'next 5\nlights off\nlock 4',
        task: 'Swap the two defer lines. Predict which action now happens last.',
        question: 'Why does the final print still say lock 4?',
        choices: ['The assignment to room was ignored', 'The argument was evaluated when defer ran', 'defer always subtracts one'],
        answer: 1,
        why: 'Go evaluated room when it scheduled the call. A deferred function that reads room from inside its own body could instead see the later value.',
      },
      {
        title: 'Panic and recover',
        idea: 'A panic interrupts the current chain of calls when something has gone badly wrong. Deferred functions still get a turn to clean up. Reserve panic for exceptional failures and use ordinary errors for expected problems.',
        steps: [
          'The call to `run` schedules an unnamed function for cleanup. The parentheses at its end make it a deferred call.',
          '`panic` interrupts the normal path. The deferred function calls `recover()` directly, in the same running task, to catch the panic value.',
          'The deferred function prints the problem and returns normally. The interrupted function finishes and its caller continues after `run()`.',
        ],
        labels: ['defer ready', 'panic!', 'caller resumes'],
        code: `package main

import "fmt"

func run() {
	defer func() {
		problem := recover()
		if problem != nil {
			fmt.Println("caught", problem)
		}
	}()
	panic("bad state")
}

func main() {
	run()
	fmt.Println("back in main")
}`,
        output: 'caught bad state\nback in main',
        task: 'Replace panic("bad state") with fmt.Println("all good"). Check whether the deferred function reports a problem.',
        question: 'Where does normal execution continue after this recovery?',
        choices: ['At the start of run', 'At the panic call', 'In main after run returns'],
        answer: 2,
        why: 'Recovery stops the panic as run finishes. It does not retry the interrupted operation. Without recovery an unhandled panic terminates the program.',
      },
    ],
  },
  {
    title: 'Generics',
    description: 'Write a function once and keep type checks across many kinds of data.',
    lessons: [
      {
        title: 'A placeholder for a type',
        idea: 'Swapping two chairs and swapping two ticket numbers follow the same steps. Generics let one function describe both jobs. The compiler still checks the types for every call.',
        steps: [
          'The square brackets introduce a type parameter. Read `[T any]` as “pick a type and call it T.” Both inputs and both results use that same T.',
          'In `swap[int]` we choose the type ourselves. The function receives 2 and 7, then returns them in reverse order.',
          'For the second call Go infers `string` from the arguments. Type inference saves us from writing `swap[string]`.',
        ],
        labels: ['T, T', '7, 2', 'blue, red'],
        code: `package main

import "fmt"

func swap[T any](a, b T) (T, T) {
	return b, a
}

func main() {
	fmt.Println(swap[int](2, 7))
	fmt.Println(swap("red", "blue"))
}`,
        output: '7 2\nblue red',
        task: 'Remove [int] from the first call. Run the program to see whether Go can infer both choices.',
        question: 'What does T mean in swap[T any]?',
        choices: ['A type chosen for this call', 'The first value of the pair', 'A third result'],
        answer: 0,
        why: 'T names a type. Once a call chooses int, for example, every T in that function signature stands for int.',
      },
      {
        title: 'Require equality with comparable',
        idea: 'To find a name on a guest list you need to ask whether two entries are equal. Go permits that question for some types, including strings and integers. A constraint tells the compiler what operations your function needs.',
        steps: [
          'The constraint `comparable` permits `==` and `!=` on values of type T. A constraint of `any` alone would also admit slices, which cannot be compared to one another with `==`.',
          'The slice elements and the target both use T. The loop checks one element at a time and returns immediately on a match.',
          'The first list contains Ama. In the second call, Go chooses `int` and the loop reaches the end without finding 5.',
        ],
        labels: ['T comparable', 'item == want', 'true / false'],
        code: `package main

import "fmt"

func contains[T comparable](list []T, want T) bool {
	for _, item := range list {
		if item == want {
			return true
		}
	}
	return false
}

func main() {
	fmt.Println(contains([]string{"Jo", "Ama"}, "Ama"))
	fmt.Println(contains([]int{2, 4, 6}, 5))
}`,
        output: 'true\nfalse',
        task: 'Change comparable to any. Find the operation the compiler can no longer promise is valid.',
        question: 'Which operation does comparable allow here?',
        choices: ['Sorting with <', 'Testing equality with ==', 'Adding with +'],
        answer: 1,
        why: 'Equality is enough for this search. Some comparable types, including booleans, support neither ordering with < nor addition with +.',
      },
      {
        title: 'Build a numeric constraint',
        idea: 'A café adds whole cups and fractional litres using the same arithmetic. A constraint can list the types that support the operation. You can also include your own units.',
        steps: [
          'The vertical bar in `~int | ~float64` means either family is allowed. The tilde includes named types with that underlying type, such as `Cups`.',
          'Every allowed type supports addition. Both values in a call use the same T, and the sum keeps that type.',
          'The first call adds cups. The format verb `%T` shows that we kept the unit. The next call adds two fractional quantities as float64 values.',
        ],
        labels: ['int | float64', '2 + 3 cups', '5 cups / 2.5'],
        code: `package main

import "fmt"

type Cups int

type Quantity interface {
	~int | ~float64
}

func add[T Quantity](a, b T) T {
	return a + b
}

func main() {
	total := add(Cups(2), Cups(3))
	fmt.Printf("%d %T\\n", total, total)
	fmt.Println(add(1.25, 1.25))
}`,
        output: '5 main.Cups\n2.5',
        task: 'Remove the tilde before int. Look at the message for Cups, then restore the tilde.',
        question: 'What lets Cups satisfy Quantity?',
        choices: ['Cups is declared in main', 'Every named type is accepted', 'Its underlying type is int and the constraint includes ~int'],
        answer: 2,
        why: 'Writing int alone selects that exact type. The tilde broadens the choice to other types built on int.',
      },
      {
        title: 'Make a generic stack',
        idea: 'Think of a stack of plates. You add a plate at the top and take the most recent one first. A generic stack can keep words or numbers in that order while checking each item you add.',
        steps: [
          '`Stack[T]` stores a slice whose elements all have type T. Choosing `Stack[string]` in main makes this a stack of words.',
          'The receiver `*Stack[T]` lets `Push` update the original slice field as it appends each word. Its last item is now "blue".',
          '`Pop` checks for an empty slice before indexing. It saves the last item and shortens the slice. An empty stack would return the zero value of T and false.',
        ],
        labels: ['Stack[string]', 'red, blue', 'pop blue'],
        code: `package main

import "fmt"

type Stack[T any] struct{ items []T }

func (s *Stack[T]) Push(x T) {
	s.items = append(s.items, x)
}

func (s *Stack[T]) Pop() (T, bool) {
	n := len(s.items)
	if n == 0 {
		var zero T
		return zero, false
	}
	x := s.items[n-1]
	s.items = s.items[:n-1]
	return x, true
}

func main() {
	var colors Stack[string]
	colors.Push("red")
	colors.Push("blue")
	fmt.Println(colors.Pop())
	fmt.Println(colors.Pop())
}`,
        output: 'blue true\nred true',
        task: 'Call and print Pop a third time. Look for the false flag next to the empty string.',
        question: 'Why return true or false along with the item?',
        choices: ['Go requires two results for every method', 'An empty string could itself be a real item', 'The flag changes the type of T'],
        answer: 1,
        why: 'The flag distinguishes a successful pop from an empty stack, even if the item happens to equal the zero value.',
      },
      {
        title: 'Change the element type',
        idea: 'Imagine turning each word on a sign into a count of its letters. The input is text and the output is numbers. Two type parameters let one loop turn many kinds of input into many kinds of output.',
        steps: [
          'In `transform[A, B any]`, A is the input type and B is the output type. The parameter `f func(A) B` is a function that converts one item.',
          'Here `size` takes a string and returns an int. Go infers A and B from the arguments and makes space for an integer per word.',
          'Each result goes into the matching position in the new slice. For these ASCII words the byte count from `len` equals the letter count.',
        ],
        labels: ['go, code', 'size(word)', '[2 4]'],
        code: `package main

import "fmt"

func transform[A, B any](in []A, f func(A) B) []B {
	out := make([]B, len(in))
	for i, item := range in {
		out[i] = f(item)
	}
	return out
}

func size(s string) int { return len(s) }

func main() {
	words := []string{"go", "code"}
	fmt.Println(transform(words, size))
}`,
        output: '[2 4]',
        task: 'Change size to return a bool with return len(s) > 2 and update its result type. Predict the new slice.',
        question: 'What type does the original transform call return?',
        choices: ['[]int', '[]string', 'int'],
        answer: 0,
        why: 'The conversion function returns one int per input. The loop collects those integers into a slice.',
      },
    ],
  },
  {
    title: 'Concurrency',
    description: 'Coordinate workers, pass messages and protect shared data.',
    lessons: [
      {
        title: 'Launch a goroutine',
        idea: 'Picture a café where one person takes orders while a second prepares drinks. Concurrency lets tasks make progress during the same period, even if they take turns on a single processor. Go calls each independently running task a goroutine.',
        steps: [
          '`make(chan string)` creates a channel, a way for two goroutines to hand a string from one to the other. The main function already runs in a goroutine.',
          '`go brew(ready)` starts a new goroutine for the call. Inside it, the arrow in `ready <- "tea"` sends a message into the channel.',
          'In main, the arrow in `<-ready` receives that message. This channel has no storage, so whichever side arrives first waits for the other.',
        ],
        labels: ['make channel', 'go brew()', 'receive tea'],
        code: `package main

import "fmt"

func brew(ready chan string) {
	ready <- "tea"
}

func main() {
	ready := make(chan string)
	go brew(ready)
	drink := <-ready
	fmt.Println(drink)
}`,
        output: 'tea',
        task: 'Change the message inside brew to "coffee". Watch the caller receive the new drink without changing main.',
        question: 'What keeps main from leaving before the drink arrives?',
        choices: ['The word go waits for the call', 'Go waits for every task automatically', 'The receive waits for a send'],
        answer: 2,
        why: 'The receive pauses main until there is a message. When main returns, the program exits even if other goroutines still have work.',
      },
      {
        title: 'Give channels a direction',
        idea: 'A kitchen has a slot for orders coming in and another for plates going out. Function parameters can spell out which side of each channel a worker may use. That helps the compiler catch a mix-up.',
        steps: [
          'An arrow before `chan` makes `orders` receive-only inside the worker. An arrow after `chan` makes `plates` send-only there.',
          'Main creates ordinary two-way channels and starts the worker. Sending "rice" meets the worker waiting to receive an order.',
          'The worker adds "hot " to the order and sends the result back through the other channel. Main receives and prints the plate.',
        ],
        labels: ['orders <-', 'cook rice', '<-plates'],
        code: `package main

import "fmt"

func cook(orders <-chan string, plates chan<- string) {
	item := <-orders
	plates <- "hot " + item
}

func main() {
	orders := make(chan string)
	plates := make(chan string)
	go cook(orders, plates)
	orders <- "rice"
	fmt.Println(<-plates)
}`,
        output: 'hot rice',
        task: 'Change the type of plates in cook to <-chan string. Read which operation is now forbidden, then reverse the change.',
        question: 'What can cook do with its orders parameter?',
        choices: ['Receive an order', 'Send an order', 'Send and receive orders'],
        answer: 0,
        why: 'The type <-chan string makes orders receive-only inside cook. Main still has its own two-way view of the same channel.',
      },
      {
        title: 'Buffers, close and range',
        idea: 'A buffered channel acts like a shelf with a fixed number of spaces. Someone can leave items there before the receiver arrives. Closing the channel announces that no more items will be added.',
        steps: [
          'The 2 in `make(chan string, 2)` sets the shelf capacity. Both sends fit, so this one goroutine can finish them before it starts receiving.',
          'The sender calls `close` after its last send. Sending again would panic. Both drinks already on the shelf remain available.',
          'The range loop receives the drinks in send order. It stops once the channel is closed and empty. A further two-result receive signals the end with `ok == false`.',
        ],
        labels: ['2 spaces', 'tea, cocoa', 'closed, empty'],
        code: `package main

import "fmt"

func main() {
	shelf := make(chan string, 2)
	shelf <- "tea"
	shelf <- "cocoa"
	close(shelf)
	for drink := range shelf {
		fmt.Println(drink)
	}
	_, ok := <-shelf
	fmt.Println(ok)
}`,
        output: 'tea\ncocoa\nfalse',
        task: 'Increase the capacity to 3 and add a third drink before close. Check the order and the final flag.',
        question: 'What happens if a third send runs on the original full shelf before close?',
        choices: ['It waits for room and this program gets stuck', 'It replaces the oldest drink', 'Go automatically grows the shelf'],
        answer: 0,
        why: 'A full buffer makes the sender wait. In this program the only receiver is later in the same goroutine, so it can never get its turn. That is a deadlock.',
      },
      {
        title: 'Choose a ready channel with select',
        idea: 'A cashier watches two counters. A select statement can wait for any one of several channel operations to become ready. A default branch lets the cashier move on immediately if both counters are quiet.',
        steps: [
          'Both channels have a single space. We leave a message in the pickup channel and keep delivery empty.',
          'Go checks which operations can proceed. Only the pickup receive can finish, so it takes the message and runs that branch.',
          'The second call finds both channels empty. The `default` branch runs. Without it, the second call would wait for a message.',
        ],
        labels: ['pickup ready', 'select tea', 'both empty'],
        code: `package main

import "fmt"

func check(delivery, pickup <-chan string) {
	select {
	case item := <-delivery:
		fmt.Println("delivery", item)
	case item := <-pickup:
		fmt.Println("pickup", item)
	default:
		fmt.Println("quiet")
	}
}

func main() {
	a := make(chan string, 1)
	b := make(chan string, 1)
	b <- "tea"
	check(a, b)
	check(a, b)
}`,
        output: 'pickup tea\nquiet',
        task: 'Send "tea" into a instead of b. Which line changes, and which stays the same?',
        question: 'If both receives are ready, which branch wins?',
        choices: ['Always the first branch', 'Always the default branch', 'Go picks one of the ready branches at random'],
        answer: 2,
        why: 'The order of cases does not set priority. A select chooses among ready communications and uses default only when none are ready.',
      },
      {
        title: 'Wait for a team',
        idea: 'A manager needs to know when everyone has finished a job. A wait group keeps a count of unfinished tasks. This lets you wait for the whole team without guessing how long each person will take.',
        steps: [
          'A new `sync.WaitGroup` starts at zero. Call `Add` before starting the workers so the count already includes both tasks.',
          'Each worker receives its own position and writes into a different slot. The deferred `Done` call drops the count by one when that worker finishes.',
          '`Wait` blocks until the count reaches zero. Main can now read both slots, so the display order is fixed even if the workers finish in a different order.',
        ],
        labels: ['Add(2)', 'Done twice', 'Wait returns'],
        code: `package main

import (
	"fmt"
	"sync"
)

func main() {
	var team sync.WaitGroup
	slots := make([]int, 2)
	team.Add(len(slots))
	for i := range slots {
		go func(pos int) {
			defer team.Done()
			slots[pos] = pos + 1
		}(i)
	}
	team.Wait()
	fmt.Println(slots)
}`,
        output: '[1 2]',
        task: 'Increase the slice length to 4. Find how many tasks Add counts before checking the result.',
        question: 'What does team.Wait() guarantee here?',
        choices: ['Slot 0 was written first', 'Both workers have finished their writes', 'The workers used separate processors'],
        answer: 1,
        why: 'Each worker writes before its Done call. Once Wait returns, both writes are visible to main. Their relative order can vary.',
      },
      {
        title: 'Prevent a data race with a mutex',
        idea: 'Two cashiers update one sales tally. If both read 10 and then both write 11, one sale disappears. Unsynchronized access to the same memory from different goroutines, with at least one write, is a data race.',
        steps: [
          'Two workers share `sales`. An increment reads the old value and writes an updated one. A wait group alone would allow those steps to overlap.',
          'Think of the mutex as the only key to the tally book. Each worker must call `Lock` before using it. Other workers wait until the holder calls `Unlock`.',
          'Both increments now count. After `Wait`, no worker is changing the tally, so main can safely read it. In a local Go project, `go test -race` can flag races that occur during tests.',
        ],
        labels: ['shared sales', 'lock, add', 'total = 2'],
        code: `package main

import (
	"fmt"
	"sync"
)

func main() {
	var team sync.WaitGroup
	var key sync.Mutex
	sales := 0
	team.Add(2)
	for i := 0; i < 2; i++ {
		go func() {
			defer team.Done()
			key.Lock()
			sales++
			key.Unlock()
		}()
	}
	team.Wait()
	fmt.Println(sales)
}`,
        output: '2',
        task: 'Add a second sales++ between Lock and Unlock. Predict the result after both workers finish.',
        question: 'Why do both workers need the same mutex?',
        choices: ['To force a specific worker to go first', 'To let only one worker update the tally at once', 'To start the goroutines'],
        answer: 1,
        why: 'A lock coordinates people using the same key. Separate locks would let the workers enter at the same time. A wait group tracks completion separately.',
      },
      {
        title: 'Cancel work with context',
        idea: 'If someone cancels a delivery, the kitchen and driver both need to hear about it. A context carries a cancellation signal down a chain of calls. Each task chooses how to stop safely.',
        steps: [
          '`context.Background()` gives us a starting point. `WithCancel` returns a child context and a function that can signal cancellation.',
          'The worker waits for the channel from `ctx.Done()` to close. Calling `cancel()` closes it for all listeners, including any that start listening later.',
          'The worker checks `ctx.Err()` to find the reason, then signals that cleanup is complete. Main waits for that separate acknowledgment because cancellation by itself does not wait for workers.',
        ],
        labels: ['WithCancel', 'Done closes', 'worker stops'],
        code: `package main

import (
	"context"
	"fmt"
)

func watch(ctx context.Context, stopped chan<- bool) {
	<-ctx.Done()
	fmt.Println(ctx.Err())
	stopped <- true
}

func main() {
	ctx, cancel := context.WithCancel(context.Background())
	stopped := make(chan bool)
	go watch(ctx, stopped)
	cancel()
	<-stopped
	fmt.Println("finished")
}`,
        output: 'context canceled\nfinished',
        task: 'Print ctx.Err() just before cancel(). Compare that value with what the worker prints after cancellation.',
        question: 'What does cancel() do to the worker?',
        choices: ['Ends the worker immediately', 'Waits until the worker returns', 'Signals that the worker should stop'],
        answer: 2,
        why: 'The worker must listen and respond. A context made with WithTimeout also signals through Done when its time runs out.',
      },
      {
        title: 'Build a small worker pool',
        idea: 'A bakery has more orders than ovens. A worker pool uses a fixed number of workers and shares a queue of jobs between them. Let two workers double four numbers and collect the total.',
        steps: [
          'The buffered channel holds all four jobs. Closing it marks the end of the queue. The workers can still take the waiting values.',
          'Two goroutines range over the same channel. Each job goes to one worker, which sends one doubled answer. Which worker takes each job can vary.',
          'Main expects one answer per job. It receives exactly four values, then adds them. The order can vary, but the total stays the same.',
        ],
        labels: ['1, 2, 3, 4', 'two workers', 'sum = 20'],
        code: `package main

import "fmt"

func worker(jobs <-chan int, results chan<- int) {
	for n := range jobs {
		results <- n * 2
	}
}

func main() {
	numbers := []int{1, 2, 3, 4}
	jobs := make(chan int, len(numbers))
	results := make(chan int)
	for _, n := range numbers {
		jobs <- n
	}
	close(jobs)
	go worker(jobs, results)
	go worker(jobs, results)

	total := 0
	for range numbers {
		total += <-results
	}
	fmt.Println(total)
}`,
        output: '20',
        task: 'Add 5 to the numbers slice. Predict the total, then remove one worker call and check whether the result changes.',
        question: 'Why can main stop after four receives?',
        choices: ['Each of the four jobs produces one result', 'Closing jobs automatically closes results', 'Each worker always takes exactly two jobs'],
        answer: 0,
        why: 'Each job is received once and produces exactly one answer. If the result count could vary, a common alternative is to close results after all workers finish, then range over results.',
      },
    ],
  },
]
