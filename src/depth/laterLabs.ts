import type {Workshop} from './workshops'

const tickets = `package main

import (
    "fmt"
    "strconv"
)

func main() {
    count := strconv.Atoi("12")
    fmt.Println(count + 1)
}`

const empty = `package main

import "fmt"

func emptyBox[T any]() T {
    var item T
    return item
}

func main() {
    var points int = emptyBox()
    fmt.Println(points)
}`

const mail = `package main

import "fmt"

func deliver(mail <-chan string) {
    close(mail)
    for letter := range mail {
        fmt.Println(letter)
    }
}

func main() {
    bag := make(chan string, 1)
    bag <- "Postcard"
    deliver(bag)
}`

const trail = `package main

import (
    "fmt"
    "path"
)

func main() {
    path := "forest/lake/map.png"
    fmt.Println(path.Base(path))
}`

const ribbon = `package main

import (
    "bytes"
    "fmt"
)

func main() {
    var banner bytes.Buffer
    banner.Write("Go team!")
    fmt.Println(banner.String(), banner.Len())
}`

const jackpot = `package main

import "fmt"

func bonus() int {
    return 50
}

func main() {
    got := bonus
    want := 50
    if got != want {
        fmt.Println("Check bonus")
        return
    }
    fmt.Println("Prize unlocked")
}`

const postcard = `package main

import (
    "fmt"
    "net/http/httptest"
)

func main() {
    w := httptest.NewRecorder()
    w.Header.Set("X-Flavor", "mint")
    fmt.Fprint(w, "One scoop")
    reply := w.Result()
    defer reply.Body.Close()
    fmt.Println(reply.Header.Get("X-Flavor"))
}`

const echo = `package main

import (
    "flag"
    "fmt"
)

func main() {
    f := flag.NewFlagSet("echo", flag.ContinueOnError)
    var volume int
    f.IntVar(volume, "volume", 2, "sound level")
    if err := f.Parse([]string{"-volume", "7"}); err != nil {
        return
    }
    fmt.Println("Level", volume)
}`

export const laterLabs: Record<string,Workshop> = {
  '9.1': {
    title:'Where did the second answer go?',
    setup:'The ticket desk gets a quantity as text. We want to turn the digits into a number, then add one free ticket for the group leader. Run this version and look for the two numbers in the compiler message.',
    broken:tickets,
    diagnostic:'assignment mismatch: 1 variable but strconv.Atoi returns 2 values',
    cause:'The numbers in that message count places to put results. Calling `strconv.Atoi` produces an integer and an error every time, including when the digits look perfect. The assignment provides only one place. Go checks the shape of the call before the ticket desk ever opens.',
    fixed:tickets.replace('count := strconv.Atoi("12")', `count, err := strconv.Atoi("12")
    if err != nil {
        fmt.Println("Use digits")
        return
    }`),
    output:'13',
    takeaway:'Change `"12"` to `"dozen"` in the repair. Giving the error a name lets us stop before adding the bonus. Discarding it with `_` would also satisfy the compiler, but this desk could then hand out a ticket for an unreadable order.'
  },
  '10.1': {
    title:'Can the scoreboard guess a type?',
    setup:'A game needs an empty starting value for different kinds of prizes. Our helper returns the zero value of whichever type we choose. The scoreboard already says `int`. Is that enough information for this call?',
    broken:empty,
    diagnostic:'cannot infer T',
    cause:'Compare this with swapping two colors. There the arguments supply evidence for the type. Here the empty parentheses give the compiler no clues. For this call it cannot work backward from the destination variable to choose the missing type argument. The function body needs a concrete choice to determine what an empty prize looks like.',
    fixed:empty.replace('= emptyBox()', '= emptyBox[int]()'),
    output:'0',
    takeaway:'Try `points := emptyBox[bool]()` instead of the whole declaration. Now the call supplies the type and the variable can learn it from the result. An empty Boolean prize displays `false`. One explicit choice is enough.'
  },
  '11.2': {
    title:'Who gets to close the mailbag?',
    setup:'A tiny post office has room for one postcard. The delivery worker wants to announce that no further letters are coming before emptying the bag. Read the arrow on the function parameter and see whether Go allows that decision.',
    broken:mail,
    diagnostic:'cannot close receive-only channel',
    cause:'Closing a channel makes a promise about every future send. A delivery worker can know that the bag looks empty without knowing whether another letter is coming. Go encodes that distinction in the type. A receive-only parameter permits reading and observing closure, but it gives the worker no permission to close the channel.',
    fixed:mail.replace('    close(mail)\n','').replace('    deliver(bag)','    close(bag)\n    deliver(bag)'),
    output:'Postcard',
    takeaway:'The sender knows when it has posted the final letter. Closing at that point still lets the worker collect the buffered postcard. If several people share the sending job, arrange for one coordinator to close the bag after everyone finishes.'
  },
  '12.2': {
    title:'Why did the map lose its path?',
    setup:'A treasure hunt shows only the final name in a slash-separated path. The package `path` provides `Base` for that job. We imported it, yet Go says the import is unused. Follow the two different jobs we gave the word `path`.',
    broken:trail,
    diagnostic:'path.Base undefined',
    cause:'Inside the function, the short declaration introduces a local string named `path`. That name hides the imported package for the remaining lines of the block. Both occurrences on the print line now mean the string. Go looks for a field or method called `Base` on it, and the package sits unused.',
    fixed:trail.replace('path :=','location :=').replace('Base(path)','Base(location)'),
    output:'map.png',
    takeaway:'Try a second repair by keeping the local name and importing the package as `p "path"`. The call becomes `p.Base(path)`. Aliases help with genuine name collisions, while a descriptive local name can make the two roles easier to read.'
  },
  '13.2': {
    title:'Which slot accepts a cheer?',
    setup:'The cheering squad sends a short slogan to a banner printer. Both text and raw bytes can end up in the same buffer. The catch is choosing the entrance that accepts the kind of value you already have.',
    broken:ribbon,
    diagnostic:'in argument to banner.Write',
    cause:'The general `Write` method accepts a slice of bytes, written `[]byte`. A quoted slogan supplies a string. Both can represent the same sequence of bytes, yet a slice lets code change individual bytes and a string is immutable. Go makes you choose the conversion or call a method designed for text.',
    fixed:ribbon.replace('banner.Write(', 'banner.WriteString('),
    output:'Go team! 8',
    takeaway:'Replace the exclamation mark with `★`. The number rises to ten because the star takes three bytes in UTF-8. The buffer counts bytes regardless of which entrance you choose. Try `banner.Write([]byte("Go team!"))` for the explicit conversion.'
  },
  '14.1': {
    title:'Did the prize machine actually run?',
    setup:'A game awards a fifty-point bonus. Our check seems to compare the prize with fifty, yet it fails before any prizes are awarded. Find the line where we accidentally picked up the machine itself.',
    broken:jackpot,
    diagnostic:'mismatched types func() int and int',
    cause:'The name `bonus` refers to a function value. Saving it in `got` stores a way to perform the calculation later. Go therefore gives `got` the type `func() int`. The expected value has type `int`. Before comparing two numbers, we must make the function produce its answer.',
    fixed:jackpot.replace('got := bonus','got := bonus()'),
    output:'Prize unlocked',
    takeaway:'Keeping a function value can be useful when a test needs to decide when to run it. Leave the original assignment and compare `got() != want` instead. The comparison now triggers the calculation. Either repair calls the prize machine once.'
  },
  '15.2': {
    title:'Why does a header need parentheses?',
    setup:'An ice cream counter puts the flavor in a response header and the scoop count in the body. The recorder and the finished reply both mention `Header`. Only one of them lets us reach the header collection directly.',
    broken:postcard,
    diagnostic:'w.Header.Set undefined',
    cause:'The writer offers a method named `Header`. Calling it returns the collection of names and values that the writer is preparing to send. Without the parentheses, Go looks for `Set` on the method value itself. The completed reply exposes its collected headers as a field, so reading `reply.Header.Get` works directly.',
    fixed:postcard.replace('w.Header.Set','w.Header().Set'),
    output:'mint',
    takeaway:'Set the same flavor header to `"lime"` just before writing the body. The second `Set` replaces the first choice. To keep several values, use `Add` for the second one and inspect `reply.Header.Values("X-Flavor")`.'
  },
  '16.1': {
    title:'How does a flag find the volume dial?',
    setup:'The sound crew already has a variable called `volume`. Instead of asking the flag package to create new storage, we want it to update this existing dial. Why does handing over its current number fail?',
    broken:echo,
    diagnostic:'as *int value in argument to f.IntVar',
    cause:'Passing an integer gives a function a copy of the number. The flag parser needs to write a new number into the original variable later. The type `*int` asks for the address of an integer. Supplying `&volume` lets the parser remember exactly which dial to change.',
    fixed:echo.replace('IntVar(volume,','IntVar(&volume,'),
    output:'Level 7',
    takeaway:'Print `volume` once before registering the flag and once more immediately after registration. You will see zero, then the default two. Parsing the supplied arguments sets seven. All three readings come from one place in memory.'
  }
}
