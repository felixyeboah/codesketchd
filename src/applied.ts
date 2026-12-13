import type { Chapter } from './types'

export const applied: Chapter[] = [
  {
    title: 'Packages & modules',
    description: 'Organize your code, share functions and manage dependencies.',
    lessons: [
      {
        title: 'Start a module',
        idea: 'A package groups Go files that work together. A module gives one or more packages a shared address and records the other modules they need. Imagine a building with a street address and several rooms.',
        steps: [
          'With Go installed, open a terminal in a new, empty folder. Run `go mod init example.com/kiosk` once to create a file called `go.mod`. This example address works locally.',
          'Save this program as `main.go` alongside `go.mod`. The line `package main` marks a program you can run, and the function `main` is its starting point.',
          'Run `go run .` in that folder. The dot means the package in the current directory. Go compiles the files together and runs the result.',
        ],
        labels: ['go.mod', 'main.go', 'go run .'],
        code: `package main

import "fmt"

func main() {
    fmt.Println("Kiosk open")
}`,
        output: 'Kiosk open',
        task: 'Move the message into a function called `sign() string`. Call it inside `Println` and check that the sign still reads “Kiosk open”.',
        question: 'Where would you look for the address of this module?',
        choices: ['main.go', 'go.mod', 'The printed sign'],
        answer: 1,
        why: 'The module line in go.mod gives all the packages in this module the first part of their import path.',
      },
      {
        title: 'Read an import',
        idea: 'An import tells one file where to find a package. Go lets you give that package a shorter local name, just as you might save a long address under a nickname.',
        steps: [
          'The import path `"path/filepath"` finds tools for working with file names on your operating system. This package ships with Go.',
          'Writing `fp` before the path makes it the name this file uses for the package. The original package name is `filepath`.',
          'The dot in `fp.Ext` selects an exported function. It returns the extension starting at the last dot of the final file name, including that dot.',
        ],
        labels: ['path/filepath', 'fp.Ext', '.csv'],
        code: `package main

import (
    "fmt"
    fp "path/filepath"
)

func main() {
    fmt.Println(fp.Ext("sales.week.csv"))
}`,
        output: '.csv',
        task: 'Remove the alias `fp` and call `filepath.Ext` instead. Then try the file name `"sales"` and notice the empty line.',
        question: 'If another file imports the same package, which name must it use?',
        choices: ['Always fp', 'Always filepath', 'Its own alias or the package name'],
        answer: 2,
        why: 'An import name belongs to a file. Other files choose their own import names independently.',
      },
      {
        title: 'Share a small library',
        idea: 'A kiosk has a public counter and a private workbench. A package can offer a small set of exported names while keeping its helper functions private to the package.',
        steps: [
          'Run the single-file example first. Both functions can be called from the same package. The capital letter in `Total` also makes it visible to other packages when placed in a library.',
          'To split this locally, move both price functions into `price/price.go` under the kiosk module. Begin that file with `package price`. Leave `main` in the root folder.',
          'In main.go, keep the fmt import and add `import "example.com/kiosk/price"`. Change the call to `price.Total(4)` and run `go run .`. Only the price package can call `fee` directly.',
        ],
        labels: ['price/price.go', 'price.Total', '4 + 2 = 6'],
        code: `package main

import "fmt"

func fee() int {
    return 2
}

func Total(cost int) int {
    return cost + fee()
}

func main() {
    fmt.Println(Total(4))
}`,
        output: '6',
        task: 'Change the helper to charge 3. Check that the caller gets 7 without knowing how the fee is calculated.',
        question: 'Which change would let a customer of the price package call the helper?',
        choices: ['Rename fee to Fee and update its calls', 'Move fee above Total', 'Rename price.go to Fee.go'],
        answer: 0,
        why: 'A package-level function is exported when its name starts with an uppercase letter. File names do not control visibility.',
      },
      {
        title: 'Track dependencies',
        idea: 'A dependency is code your project relies on. Some dependencies arrive with Go. Others come from modules maintained separately, and a version identifies a particular release.',
        steps: [
          'The program imports `slices` from the standard library to sort a list. Run `go list -deps .` in a local module to see the packages needed to build it, including indirect ones.',
          'Imagine adding a spell checker from another module. In a local project, `go get example.com/spell@v1.2.3` shows the command shape. Substitute a real package path and an available version.',
          'After editing imports, run `go mod tidy` to align module requirements with the source and tests. Keep `go.mod` and any `go.sum` file together. Checksums in go.sum let Go verify downloaded content.',
        ],
        labels: ['import slices', 'slices.Sort', '[apple pear]'],
        code: `package main

import (
    "fmt"
    "slices"
)

func main() {
    fruit := []string{"pear", "apple"}
    slices.Sort(fruit)
    fmt.Println(fruit)
}`,
        output: '[apple pear]',
        task: 'Add `"banana"` to the slice. Predict where it will appear, then run the example. Sort rearranges the existing slice.',
        question: 'You removed the last import of an external package. Which command reconciles module requirements?',
        choices: ['go run .', 'go mod tidy', 'go fmt ./...'],
        answer: 1,
        why: 'Tidy checks which dependencies the code and tests still need. An unused direct dependency may still be needed indirectly.',
      },
      {
        title: 'Trace startup order',
        idea: 'Before the doors open, a kiosk prepares a price board. Go also does some work before main runs. Knowing the order helps explain where an initial value came from.',
        steps: [
          'Go initializes imported packages first. In this package, initializing `sign` calls `prepare()`, which prints a message and returns a string.',
          'Once package variables are ready, Go calls each `init` function in the package. This one adds an exclamation mark to the sign.',
          'Finally, `main` sees the updated value. Keep complicated setup in explicit functions so callers can see when it happens and handle any errors.',
        ],
        labels: ['prepare()', 'init()', 'main()'],
        code: `package main

import "fmt"

var sign = prepare()

func prepare() string {
    fmt.Println("Preparing")
    return "Open"
}

func init() {
    sign += "!"
}

func main() {
    fmt.Println(sign)
}`,
        output: 'Preparing\nOpen!',
        task: 'Print the value of `sign` at the start of `init`. Look for the unmodified word between the two original lines.',
        question: 'How many times does main have to call init?',
        choices: ['Once per file', 'Once per import', 'Zero'],
        answer: 2,
        why: 'Go calls init automatically during package initialization. You cannot call that special function by name.',
      },
    ],
  },
  {
    title: 'Files & data',
    description: 'Read streams, write text and turn CSV and JSON into Go values.',
    lessons: [
      {
        title: 'Read one line at a time',
        idea: 'A reader supplies bytes, like a roll of paper feeding through a printer. A scanner finds useful pieces in that stream. By default each piece is one line.',
        steps: [
          'The string contains two line breaks, each written as `\\n`. `strings.NewReader` makes that string behave like a source of bytes.',
          'Each successful call to `Scan()` moves to the next line. Inside the loop, `Text()` gives you that line without its line ending.',
          'Scan returns false both at the end and when something goes wrong. Check `scanner.Err()` afterward to tell a clean finish from a read error.',
        ],
        labels: ['tea / milk', 'Scan()', '2 lines'],
        code: `package main

import (
    "bufio"
    "fmt"
    "strings"
)

func main() {
    input := strings.NewReader("tea\\nmilk\\n")
    scanner := bufio.NewScanner(input)
    for scanner.Scan() {
        fmt.Println("Item", scanner.Text())
    }
    if err := scanner.Err(); err != nil {
        fmt.Println(err)
    }
}`,
        output: 'Item tea\nItem milk',
        task: 'Remove just the final `\\n` from the string. Check whether the scanner still returns the last line.',
        question: 'When should you check the scanner for a read error?',
        choices: ['Only before the loop', 'After Scan returns false', 'After every letter'],
        answer: 1,
        why: 'A false result ends the loop. Err returns nil for an ordinary end of input and reports an actual scanning failure.',
      },
      {
        title: 'Write into a buffer',
        idea: 'A writer is a destination for bytes. Your terminal can be one, and so can a buffer in memory. You can build a complete receipt before deciding where to send it.',
        steps: [
          'An empty `bytes.Buffer` is ready for use. Its internal storage grows as text arrives.',
          '`fmt.Fprintln` takes the destination first. Pass `&receipt` so the writes change the same buffer. Each call adds a line ending.',
          '`receipt.String()` gives you all the collected text. One `fmt.Print` sends it to the terminal, keeping the existing line breaks.',
        ],
        labels: ['empty buffer', 'add 2 lines', 'print receipt'],
        code: `package main

import (
    "bytes"
    "fmt"
)

func main() {
    var receipt bytes.Buffer
    fmt.Fprintln(&receipt, "Tea", 3)
    fmt.Fprintln(&receipt, "Milk", 2)
    fmt.Print(receipt.String())
}`,
        output: 'Tea 3\nMilk 2',
        task: 'Insert `receipt.Reset()` before writing the milk line. Predict which item remains on the receipt.',
        question: 'What happens if you remove the final fmt.Print call?',
        choices: ['The terminal stays empty', 'Each item prints twice', 'The buffer cannot grow'],
        answer: 0,
        why: 'Both writes target memory. Only the final call sends the receipt to standard output.',
      },
      {
        title: 'Open a file by name',
        idea: 'A file system connects names to file contents. Here a tiny in-memory file system lets you practice reading a file and handling a missing one without touching your disk.',
        steps: [
          '`fstest.MapFS` gives the example one file named `menu.txt`. The conversion `[]byte("Cocoa")` stores its contents as bytes.',
          '`fs.ReadFile` asks this file system for all the bytes at that path. On your own disk, `os.ReadFile("menu.txt")` reads a small file relative to the current working directory.',
          'Check the error first. For a successful read, `string(data)` turns the bytes into text. For a large file, open it with `os.Open`, check the error, then use `defer f.Close()` and scan the file in pieces.',
        ],
        labels: ['menu.txt', 'ReadFile', 'Cocoa'],
        code: `package main

import (
    "fmt"
    "io/fs"
    "testing/fstest"
)

func main() {
    files := fstest.MapFS{
        "menu.txt": {Data: []byte("Cocoa")},
    }
    data, err := fs.ReadFile(files, "menu.txt")
    if err != nil {
        fmt.Println("Cannot read menu")
        return
    }
    fmt.Println(string(data))
}`,
        output: 'Cocoa',
        task: 'Change only the name in the call to ReadFile to `"prices.txt"`. Which branch runs now?',
        question: 'Why is ReadFile most useful for small files?',
        choices: ['It only accepts short paths', 'It reads only the first line', 'It loads the file into memory at once'],
        answer: 2,
        why: 'ReadFile returns a slice containing the entire file. A reader lets you process larger inputs a little at a time.',
      },
      {
        title: 'Parse a CSV table',
        idea: 'A comma-separated values file represents a table as text. A comma might separate columns, or it might belong to a quoted name. A CSV reader knows the difference.',
        steps: [
          'A pair of double quotes surrounds “Tea, iced” in the data. The backslashes in the Go source put those quote marks inside the string.',
          '`csv.NewReader` understands the quoting rules. `ReadAll()` gives you a slice of rows, and each row is a slice of strings.',
          'After checking for errors, pick the second row at index 1. Its first cell is the whole drink name. Its second cell is still text, even though it looks like a number.',
        ],
        labels: ['CSV text', '2 columns', 'Tea, iced'],
        code: `package main

import (
    "encoding/csv"
    "fmt"
    "strings"
)

func main() {
    text := "drink,price\\n\\"Tea, iced\\",4"
    rows, err := csv.NewReader(strings.NewReader(text)).ReadAll()
    if err != nil {
        fmt.Println(err)
        return
    }
    if len(rows) > 1 && len(rows[1]) == 2 {
        fmt.Println(rows[1][0], rows[1][1])
    }
}`,
        output: 'Tea, iced 4',
        task: 'Remove the two escaped quotes around the drink name. Look for a field-count error because the header has only two columns.',
        question: 'How many fields does the original second row have?',
        choices: ['One', 'Two', 'Three'],
        answer: 1,
        why: 'The comma surrounded by quotes belongs to the name. Only the comma after the closing quote separates fields.',
      },
      {
        title: 'Encode JSON',
        idea: 'JSON is a text format that programs in many different languages can read. Encoding translates a Go value into that shared format, like filling out a standard order form.',
        steps: [
          'The Order struct has an exported field called `Cups`. The tag beside it gives that field the JSON name `cups`.',
          '`json.Marshal` turns the value into a slice of bytes and returns an error if the value cannot be represented as JSON.',
          'After checking the error, convert those bytes to a string to see the object. The key has quotes and the number stays a number.',
        ],
        labels: ['Order{2}', 'Marshal', '{"cups":2}'],
        code: `package main

import (
    "encoding/json"
    "fmt"
)

type Order struct {
    Cups int \`json:"cups"\`
}

func main() {
    data, err := json.Marshal(Order{Cups: 2})
    if err != nil {
        fmt.Println(err)
        return
    }
    fmt.Println(string(data))
}`,
        output: '{"cups":2}',
        task: 'Change the JSON tag to `json:"quantity"` and run the code. Notice that the Go field name can stay the same.',
        question: 'What key would you see if you removed the tag entirely?',
        choices: ['Cups', 'cups', 'int'],
        answer: 0,
        why: 'By default the JSON encoder uses the spelling of the exported Go field, including its capital letter.',
      },
      {
        title: 'Decode and check JSON',
        idea: 'Decoding fills a Go value from incoming JSON. A message can be perfectly readable while still making no sense for your shop. Check both the format and the meaning.',
        steps: [
          'The incoming message has a numeric `cups` key. A new Order starts with the zero value for Cups, which is 0.',
          'Pass `&order` to `json.Unmarshal` so it can fill the original struct. If the input has the wrong type, the program reports a format error and stops.',
          'An absent field leaves the existing value untouched. The separate check for fewer than one cup catches missing, zero and negative quantities in this fresh order.',
        ],
        labels: ['{"cups":3}', '&order', '3 cups'],
        code: `package main

import (
    "encoding/json"
    "fmt"
)

type Order struct {
    Cups int \`json:"cups"\`
}

func main() {
    data := []byte(\`{"cups":3}\`)
    var order Order
    if err := json.Unmarshal(data, &order); err != nil {
        fmt.Println("Invalid format")
        return
    }
    if order.Cups < 1 {
        fmt.Println("Choose at least one cup")
        return
    }
    fmt.Println(order.Cups, "cups")
}`,
        output: '3 cups',
        task: 'Try `{"cups":"3"}` and then `{}`. Compare the two messages and trace which check produced each one.',
        question: 'What happens with a quantity of −2?',
        choices: ['Decoding fails', 'Go changes it to 2', 'The minimum quantity check fails'],
        answer: 2,
        why: 'An int can hold negative numbers. Only the rules of this shop make a negative order invalid.',
      },
    ],
  },
  {
    title: 'Testing & tools',
    description: 'Check behavior, hunt for edge cases and measure performance.',
    lessons: [
      {
        title: 'Write a unit test',
        idea: 'A unit test asks one small question about your code and checks the answer automatically. Think of weighing a known 1 kg weight before trusting a scale.',
        steps: [
          'Choose an input and work out the expected result by hand. At 3 per cup, two cups should cost 6. The program compares the actual result with that expectation.',
          'To turn this comparison into a Go test, save the program locally as main.go in a module. In `cost_test.go`, put `package main` on the first line and `import "testing"` on the next.',
          'Add `func TestCost(t *testing.T) { if cost(2) != 6 { t.Error("two cups should cost 6") } }` below the import. Run `go test`. Go finds the test by its name and reports any failure.',
        ],
        labels: ['2 cups', 'cost(2)', '6 == 6'],
        code: `package main

import "fmt"

func cost(cups int) int {
    return cups * 3
}

func main() {
    got := cost(2)
    want := 6
    if got != want {
        fmt.Println("FAIL, got", got, "want", want)
        return
    }
    fmt.Println("PASS")
}`,
        output: 'PASS',
        task: 'Introduce a bug by changing the multiplier to 4. Read the failure message and fix the calculation while keeping the expectation unchanged.',
        question: 'Why write 6 as the expected value instead of calling cost(2) again?',
        choices: ['It reduces the file size', 'It makes cost run twice', 'It checks against an independent answer'],
        answer: 2,
        why: 'Comparing a broken calculation with itself can pass. A separately worked answer gives your test a chance to catch the mistake.',
      },
      {
        title: 'Test a table of cases',
        idea: 'A threshold is a common place for a tiny mistake. Put several examples in a table and run the same check on every row. Include a value exactly on the boundary.',
        steps: [
          'The rule gives free shipping on orders of 20 or more. Each row pairs an order total with the expected yes or no answer.',
          'Range visits the rows. The loop compares `free(row.total)` with `row.want` so a failure identifies exactly which total broke the rule.',
          'For a real test, move the loop and table into `func TestFree(t *testing.T)` in a test file. On a mismatch use `t.Errorf("wrong result for %d", row.total)` to report it and keep testing.',
        ],
        labels: ['19 → false', '20 → true', '21 → true'],
        code: `package main

import "fmt"

func free(total int) bool {
    return total >= 20
}

func main() {
    cases := []struct {
        total int
        want  bool
    }{
        {19, false},
        {20, true},
        {21, true},
    }
    for _, row := range cases {
        got := free(row.total)
        fmt.Println(row.total, "passed", got == row.want)
    }
}`,
        output: '19 passed true\n20 passed true\n21 passed true',
        task: 'Replace `>=` with `>`. Predict which row will show a failed check, then add a case for a zero total.',
        question: 'Which case distinguishes “at least 20” from “more than 20”?',
        choices: ['20', '19', '21'],
        answer: 0,
        why: 'The two comparisons give different results only at the threshold itself.',
      },
      {
        title: 'Explore inputs with fuzzing',
        idea: 'A fuzzer changes inputs to seek examples that break a rule. A useful rule here is that converting any whole number to decimal text and back should give the original number.',
        steps: [
          'Start with a negative number, zero and a positive number. `strconv.Itoa` formats each int as text. `strconv.Atoi` tries to read that text back.',
          'Our `roundTrip` function checks both success and equality. In a local test file importing testing, add `func FuzzTrip(f *testing.F) { f.Fuzz(check) }`.',
          'Add `func check(t *testing.T, n int) { if !roundTrip(n) { t.Error(n) } }`. Run `go test -fuzz=FuzzTrip -fuzztime=5s` to explore new inputs for five seconds. A failing input can become a repeatable test.',
        ],
        labels: ['-7', '"-7"', '-7 again'],
        code: `package main

import (
    "fmt"
    "strconv"
)

func roundTrip(n int) bool {
    text := strconv.Itoa(n)
    value, err := strconv.Atoi(text)
    return err == nil && value == n
}

func main() {
    for _, n := range []int{-7, 0, 42} {
        fmt.Println(n, roundTrip(n))
    }
}`,
        output: '-7 true\n0 true\n42 true',
        task: 'Change the text expression to `strconv.Itoa(n) + "0"`. Which starting number hides the mistake?',
        question: 'Which part of the experiment stays fixed as the fuzzer works?',
        choices: ['The input number', 'The rule being checked', 'The length of the text'],
        answer: 1,
        why: 'The fuzzer supplies many inputs. Your job is to specify a property that should hold for every one of them.',
      },
      {
        title: 'Measure with a benchmark',
        idea: 'A benchmark times repeated work. Before comparing speeds, first check that the work has the expected result. Our example counts the words in a short line.',
        steps: [
          '`strings.Fields` splits the line wherever it finds groups of whitespace. Run the example to confirm the word count before measuring.',
          'For Go 1.24 or newer, put `func BenchmarkWords(b *testing.B) { for b.Loop() { words("tea and toast") } }` in a local test file importing testing. The benchmark runner chooses how often to repeat the call.',
          'Run `go test -bench=Words -benchmem`. Look at `ns/op` for average nanoseconds per call and `allocs/op` for heap allocations per call. Compare versions on the same machine with the same input.',
        ],
        labels: ['tea and toast', 'Fields', '3 words'],
        code: `package main

import (
    "fmt"
    "strings"
)

func words(line string) int {
    return len(strings.Fields(line))
}

func main() {
    fmt.Println(words("tea and toast"))
}`,
        output: '3',
        task: 'Add extra spaces between the words. Confirm that the count stays at 3, then try a longer sentence.',
        question: 'What belongs inside the benchmark loop if you want the cost of counting words?',
        choices: ['Printing every result', 'Reading a new file each time', 'Calling words on the prepared text'],
        answer: 2,
        why: 'Printing and reading files add their own costs. Keeping the loop focused makes the timing easier to interpret.',
      },
      {
        title: 'Check a project before sharing',
        idea: 'A compiler checks whether the program can be built. Other Go tools can catch suspicious code, keep formatting consistent and show which lines your tests exercise.',
        steps: [
          'Save the program in a local module. Run `go fmt ./...` to format the packages under the current folder. Go applies consistent spacing and indentation.',
          'The format string expects a string for `%s` and an integer for `%d`. Run `go vet ./...` to check for likely mistakes such as passing those arguments in the wrong order.',
          'Run `go test -cover ./...` for tests and statement coverage. For concurrent code, `go test -race ./...` can detect conflicting memory access that actually occurs during a run.',
        ],
        labels: ['"Tea", 2', '%s x %d', 'Tea x 2'],
        code: `package main

import "fmt"

func label(item string, count int) string {
    return fmt.Sprintf("%s x %d", item, count)
}

func main() {
    fmt.Println(label("Tea", 2))
}`,
        output: 'Tea x 2',
        task: 'Swap `item` and `count` in Sprintf. Look for a diagnostic about the mismatched format, then fix the argument order.',
        question: 'A test suite reaches every statement. What can you conclude?',
        choices: ['Every statement ran', 'Every possible input passed', 'No data race can occur'],
        answer: 0,
        why: 'Coverage tells you which statements ran. A test can execute a statement without checking its result.',
      },
    ],
  },
  {
    title: 'HTTP & APIs',
    description: 'Read requests, route them to handlers and return useful responses.',
    lessons: [
      {
        title: 'Read a request',
        idea: 'An HTTP request is like a note handed to a shop assistant. It says what action you want, what item you mean and sometimes a few extra details.',
        steps: [
          'The httptest package creates an incoming request entirely in memory. The method `GET` asks to read something. The last argument is nil because this request has no body.',
          'The URL path identifies the resource. Here `r.URL.Path` is just `/menu`. The question mark begins a separate part called the query string.',
          '`r.URL.Query().Get("size")` looks up the first size value. If the key is missing, Get returns an empty string.',
        ],
        labels: ['GET', '/menu', 'size=large'],
        code: `package main

import (
    "fmt"
    "net/http/httptest"
)

func main() {
    r := httptest.NewRequest("GET", "/menu?size=large", nil)
    fmt.Println(r.Method)
    fmt.Println(r.URL.Path)
    fmt.Println(r.URL.Query().Get("size"))
}`,
        output: 'GET\n/menu\nlarge',
        task: 'Change the target to `"/menu?size=small&ice=yes"` and print the ice value too. Check that the path stays the same.',
        question: 'Where would you look for an optional filter such as the drink size?',
        choices: ['The method', 'The query string', 'The response status'],
        answer: 1,
        why: 'A query string carries named options. The path can still identify the same menu for several choices of size.',
      },
      {
        title: 'Write a response',
        idea: 'An HTTP handler is a function that reads a request and writes a response. A recorder catches what it writes so you can inspect a whole exchange without starting a server.',
        steps: [
          'The handler receives a response writer called `w` and a pointer to the incoming request called `r`. Our caller supplies a recorder in place of a live connection.',
          'A header describes the body. Set the content type before writing. The first write sends a success status of 200 automatically if you have not already sent a status.',
          '`fmt.Fprint` writes “Open” to the response. Back in main, the recorder exposes the status code, headers and body for inspection.',
        ],
        labels: ['GET /hours', 'hours(w, r)', '200 Open'],
        code: `package main

import (
    "fmt"
    "net/http"
    "net/http/httptest"
)

func hours(w http.ResponseWriter, r *http.Request) {
    w.Header().Set("Content-Type", "text/plain")
    fmt.Fprint(w, "Open")
}

func main() {
    r := httptest.NewRequest("GET", "/hours", nil)
    w := httptest.NewRecorder()
    hours(w, r)
    fmt.Println(w.Code, w.Body.String())
}`,
        output: '200 Open',
        task: 'Add `w.WriteHeader(http.StatusAccepted)` before Fprint. Look for status 202, then move it after Fprint and compare.',
        question: 'Why set the content type before writing the body?',
        choices: ['The first write commits the response headers', 'A header always writes a body', 'The request has no method yet'],
        answer: 0,
        why: 'Once the status and ordinary headers have been sent, changing those headers is too late for this response.',
      },
      {
        title: 'Route by method and path',
        idea: 'A router is the person at a reception desk directing each visitor to the right counter. In Go, a ServeMux can choose a handler using both the HTTP method and the URL path.',
        steps: [
          'Register the route `GET /menu/{item}` with a new ServeMux. In Go 1.22 and later, the braces give one part of the path a name.',
          'When ServeHTTP receives a request for `/menu/tea`, the router matches the pattern and stores “tea” under the name item.',
          'The handler reads the value with `r.PathValue("item")`. A different path can produce 404 for a missing route, while an unsupported method on a known path can produce 405.',
        ],
        labels: ['/menu/tea', '{item}', 'tea'],
        code: `package main

import (
    "fmt"
    "net/http"
    "net/http/httptest"
)

func main() {
    mux := http.NewServeMux()
    mux.HandleFunc("GET /menu/{item}", func(w http.ResponseWriter, r *http.Request) {
        fmt.Fprint(w, r.PathValue("item"))
    })

    r := httptest.NewRequest("GET", "/menu/tea", nil)
    w := httptest.NewRecorder()
    mux.ServeHTTP(w, r)
    fmt.Println(w.Code, w.Body.String())
}`,
        output: '200 tea',
        task: 'Request `/menu/cocoa`. Then change only the request method to POST and watch the status change.',
        question: 'Which path fits the pattern /menu/{item}?',
        choices: ['/menu', '/menu/hot/tea', '/menu/coffee'],
        answer: 2,
        why: 'The named wildcard in this pattern consumes one path segment following /menu/.',
      },
      {
        title: 'Accept a JSON order',
        idea: 'An API is an agreement about how programs talk to each other. Our order endpoint expects JSON containing a positive cup count. It tells the caller whether it accepted the order.',
        steps: [
          'The client sends a POST request with a JSON body. The handler uses a decoder to read a value directly from that stream into a struct.',
          'A decode error or a quantity below 1 produces status 400. Return immediately after `http.Error` to stop the success path from writing another response.',
          'A valid request gets a JSON receipt and status 201, meaning created. This example simulates creating an order. A live shop would also limit request size, check for trailing data and save the order.',
        ],
        labels: ['POST /orders', 'cups > 0', '201 Created'],
        code: `package main

import (
    "encoding/json"
    "fmt"
    "net/http"
    "net/http/httptest"
    "strings"
)

type Order struct {
    Cups int \`json:"cups"\`
}

func create(w http.ResponseWriter, r *http.Request) {
    var order Order
    err := json.NewDecoder(r.Body).Decode(&order)
    if err != nil || order.Cups < 1 {
        http.Error(w, "Check cups", http.StatusBadRequest)
        return
    }
    w.Header().Set("Content-Type", "application/json")
    w.WriteHeader(http.StatusCreated)
    if err := json.NewEncoder(w).Encode(order); err != nil {
        fmt.Println("Could not send receipt")
    }
}

func main() {
    body := strings.NewReader(\`{"cups":2}\`)
    r := httptest.NewRequest("POST", "/orders", body)
    w := httptest.NewRecorder()
    create(w, r)
    fmt.Print(w.Code, " ", w.Body.String())
}`,
        output: '201 {"cups":2}',
        task: 'Try sending zero cups. Look for the 400 status and the short message instead of the receipt.',
        question: 'Why return immediately after http.Error?',
        choices: ['To decode the body twice', 'To skip the success path', 'To turn the response into JSON'],
        answer: 1,
        why: 'http.Error writes a response. Your handler continues executing until it returns or reaches its end.',
      },
      {
        title: 'Read a response as a client',
        idea: 'The client starts the conversation. A server can answer successfully at the network level and still report a missing item. Check the status before interpreting the body.',
        steps: [
          'Use a recorder to stand in for a remote server. `Result()` gives us the kind of response a client receives. In a real client, check the error returned by `client.Get(url)` before touching the response.',
          'Use `defer resp.Body.Close()` once you have a response so the body closes even on an early return. This client expects 200 and handles other statuses separately.',
          'Read the small response with `io.ReadAll`, check its error and print the text. For a real network request, set a client timeout and bound how much data you read.',
        ],
        labels: ['response', '200 OK', 'Tea in stock'],
        code: `package main

import (
    "fmt"
    "io"
    "net/http"
    "net/http/httptest"
)

func main() {
    server := httptest.NewRecorder()
    server.WriteHeader(http.StatusOK)
    fmt.Fprint(server, "Tea in stock")

    resp := server.Result()
    defer resp.Body.Close()
    if resp.StatusCode != http.StatusOK {
        fmt.Println(resp.Status)
        return
    }
    data, err := io.ReadAll(resp.Body)
    if err != nil {
        fmt.Println(err)
        return
    }
    fmt.Println(string(data))
}`,
        output: 'Tea in stock',
        task: 'Change the status sent by the server to `http.StatusNotFound`. Confirm that the client prints 404 instead of the stock message.',
        question: 'A server sends 404 and a body. What should the client do with the body?',
        choices: ['Assume it contains a successful result', 'Leave it open forever', 'Close it even when returning early'],
        answer: 2,
        why: 'The body belongs to the caller even for an error status. Deferring Close after a successful request covers early returns too.',
      },
    ],
  },
  {
    title: 'Mini projects',
    description: 'Build a command, a word counter, a tracker and a tiny web service.',
    lessons: [
      {
        title: 'Build a greeting command',
        idea: 'Command-line tools accept options called flags. Build a greeter with a name and a repeat count so someone can change its behavior without editing the program.',
        steps: [
          'A FlagSet groups the options for our command. `String` and `Int` register flags with default values and return pointers. The parser fills in those values later.',
          'The slice of strings stands in for words typed after the command name. Parse checks the flag names and types. A separate check rejects counts outside our allowed range.',
          'Dereference the pointers to use the results. To run this locally, import `os`, replace the sample slice with `os.Args[1:]` to skip the program name and try `go run . -name Jo -times 3`.',
        ],
        labels: ['-name Jo', '-times 2', 'Hi Jo × 2'],
        code: `package main

import (
    "flag"
    "fmt"
)

func main() {
    flags := flag.NewFlagSet("hello", flag.ContinueOnError)
    name := flags.String("name", "friend", "who to greet")
    times := flags.Int("times", 1, "number of greetings")
    args := []string{"-name", "Jo", "-times", "2"}
    if err := flags.Parse(args); err != nil {
        return
    }
    if *times < 1 || *times > 5 {
        fmt.Println("Choose a count from 1 to 5")
        return
    }
    for i := 0; i < *times; i++ {
        fmt.Println("Hi", *name)
    }
}`,
        output: 'Hi Jo\nHi Jo',
        task: 'Add a string flag called `greeting` with the default "Hi". Pass "Welcome" in the sample arguments and use the new value in the loop.',
        question: 'If you remove just "-times" and "2" from args, how often does it greet Jo?',
        choices: ['Once', 'Twice', 'Five times'],
        answer: 0,
        why: 'The second argument to flags.Int sets the default. It stays at 1 when the user leaves out that flag.',
      },
      {
        title: 'Count words in a note',
        idea: 'Turn a messy note into a tidy frequency report. You will combine string cleanup, a map for counting and a sorted list to make the output predictable.',
        steps: [
          'Lowercase the note before splitting it into words so “Go” and “go” can match. Trim common punctuation from each end and skip tokens that become empty.',
          'Each map entry holds the number of times a word appeared. A new key reads as zero, so incrementing it works even on the first occurrence.',
          'Map iteration order is unspecified. Gather the keys into a slice, sort them and look up the counts in that order for a stable report.',
        ],
        labels: ['Go, go!', 'go → 2', 'sorted report'],
        code: `package main

import (
    "fmt"
    "slices"
    "strings"
)

func main() {
    note := "Go, learn Go! Learn by doing."
    counts := make(map[string]int)
    for _, word := range strings.Fields(strings.ToLower(note)) {
        word = strings.Trim(word, ".,!?")
        if word != "" {
            counts[word]++
        }
    }

    var keys []string
    for word := range counts {
        keys = append(keys, word)
    }
    slices.Sort(keys)
    for _, word := range keys {
        fmt.Println(word, counts[word])
    }
}`,
        output: 'by 1\ndoing 1\ngo 2\nlearn 2',
        task: 'Print only words that occur more than once. Check that the report contains “go” and “learn” in that order.',
        question: 'Why keep the keys in a second collection?',
        choices: ['Maps cannot count strings', 'We can sort a slice to control output order', 'The second collection removes commas'],
        answer: 1,
        why: 'The map is good at finding a count by word. The sorted slice determines which word comes next.',
      },
      {
        title: 'Make a task tracker',
        idea: 'Build a small checklist with two rules. Completing a task should change the stored item, and an unknown task number should leave the list untouched.',
        steps: [
          'A Task pairs a title with a completion flag. Give the user numbers starting at 1, then subtract 1 to find the corresponding slice index.',
          'Reject invalid numbers before touching the slice. Assigning to `tasks[i].Done` edits an element of the shared backing array, so the caller sees the change.',
          'A second loop counts completed entries. Marshaling the slice produces a JSON snapshot you could save for the next session.',
        ],
        labels: ['2 tasks', 'finish #2', '1 of 2'],
        code: `package main

import (
    "encoding/json"
    "fmt"
)

type Task struct {
    Title string
    Done  bool
}

func finish(tasks []Task, number int) bool {
    if number < 1 || number > len(tasks) {
        return false
    }
    tasks[number-1].Done = true
    return true
}

func main() {
    tasks := []Task{{Title: "Read"}, {Title: "Code"}}
    if !finish(tasks, 2) {
        fmt.Println("Unknown task")
        return
    }
    done := 0
    for _, task := range tasks {
        if task.Done {
            done++
        }
    }
    fmt.Println(done, "of", len(tasks))
    data, err := json.Marshal(tasks)
    if err != nil {
        fmt.Println(err)
        return
    }
    fmt.Println(string(data))
}`,
        output: '1 of 2\n[{"Title":"Read","Done":false},{"Title":"Code","Done":true}]',
        task: 'Add a third task called “Test” and complete it. Then try task number 0 to check the error path.',
        question: 'Why does completing task 2 twice still count as one completion?',
        choices: ['A slice drops duplicate tasks', 'JSON merges tasks automatically', 'The same flag is set to true twice'],
        answer: 2,
        why: 'The tally counts true flags in the current list. Repeating the same assignment leaves that list unchanged.',
      },
      {
        title: 'Serve a tiny glossary',
        idea: 'Turn a map of Go terms into an API. A visitor asks for a word and receives its definition or a clear missing-entry message. Test both paths with the same handler.',
        steps: [
          'The glossary lives in a map. The router extracts a word from the request path, then the two-result lookup tells us whether the word is present.',
          'Return 404 and stop for a missing word. For a known word, write the definition as plain text. The handler only reads the map, so different requests can safely look up entries concurrently.',
          'The loop plays two visitors and gives each a new recorder. To try it locally, replace the loop with `fmt.Println(http.ListenAndServe("127.0.0.1:8080", mux))` and remove the httptest import. Run the program and open `http://127.0.0.1:8080/terms/map`.',
        ],
        labels: ['/terms/map', 'lookup', '200 or 404'],
        code: `package main

import (
    "fmt"
    "net/http"
    "net/http/httptest"
)

func main() {
    terms := map[string]string{
        "map": "A collection of key-value pairs",
    }
    mux := http.NewServeMux()
    mux.HandleFunc("GET /terms/{word}", func(w http.ResponseWriter, r *http.Request) {
        meaning, ok := terms[r.PathValue("word")]
        if !ok {
            http.Error(w, "Unknown word", http.StatusNotFound)
            return
        }
        w.Header().Set("Content-Type", "text/plain")
        fmt.Fprintln(w, meaning)
    })

    for _, word := range []string{"map", "slice"} {
        r := httptest.NewRequest("GET", "/terms/"+word, nil)
        w := httptest.NewRecorder()
        mux.ServeHTTP(w, r)
        fmt.Print(w.Code, " ", w.Body.String())
    }
}`,
        output: '200 A collection of key-value pairs\n404 Unknown word',
        task: 'Add a definition for “slice” in your own words. Include a third request for an unknown term so the missing-entry path still gets exercised.',
        question: 'What would a lookup of an existing key with an empty definition return?',
        choices: ['An empty string and true', 'An empty string and false', 'An automatic 404'],
        answer: 0,
        why: 'The second lookup result reports whether a key exists. A blank value can still belong to a real entry.',
      },
    ],
  },
]
