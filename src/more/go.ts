import type {ExtraChapter, ExtraLesson} from './types.ts'

// Keep each statement beside its walkthrough so adding a line cannot shift later notes.
type Line = [source:string, ...ExtraLesson['notes'][number]]
type Example = Omit<ExtraLesson,'code'|'notes'> & {imports:string[], lines:Line[]}

const packages:Record<string,string>={
  fmt:'Print readable text. Each call to `Println` adds a line break.',
  io:'Connect readers and writers by what they can do. A reader supplies bytes and a writer accepts them.',
  strings:'Turn existing text into a reader or assemble text with a builder.',
  bytes:'Keep a growing row of bytes in memory. A buffer can both receive and supply bytes.',
  time:'Represent instants on a timeline and the distances between them.',
  maps:'Work with many kinds of maps through generic helpers. Here we ask for the keys.',
  slices:'Use operations that work for slices of many element types. Type inference fills in the element type.',
  reflect:'Inspect the type or value inside an interface while the program runs.'
}

function lesson({imports,lines,...data}:Example):ExtraLesson{
  const source:Line[]=[
    ['package main','Declare an executable package.','Package','main','The go command looks for a main function in this package when building a runnable program.','Rename the package to `cafe`. It can be library code, but the Run button needs an executable.'],
    ['import (','Open the group of imports for this file.','Imports',String(imports.length+1),'An import gives a file access to names from another package. Grouping several imports keeps the paths together.','Remove the opening parenthesis alone. The closing parenthesis now has no matching start.'],
    ...['fmt',...imports].sort().map((name):Line=>[
      '\t"'+name+'"','Make the `'+name+'` package available in this file.','Package',name,packages[name],
      'Remove `"'+name+'"`. The first reference beginning with `'+name+'.` now names a package this file cannot see.'
    ]),
    [')','Close the import group.','Ready','packages named','Everything in this group comes with Go. No extra package download is needed.','Add `"math"` just before this line. Go will ask you to remove the unused import.'],
    ['func main() {','Begin the instructions for this run.','Entry','main()','Go calls this function once after package initialization. Variables declared inside it belong to this call.','Rename only this function to `demo` and the executable loses its starting point.'],
    ...lines.map(([code,...note]):Line=>['\t'+code,...note]),
    ['}','Finish this run and leave main.','Final output',data.output,'The final brace closes the function. The visible result comes from the earlier print calls.','Add `fmt.Println("Done")` just above this brace to see when the successful path finishes.']
  ]
  const code=source.map(([line])=>line).join('\n').replace('main\nimport','main\n\nimport').replace(')\nfunc main',')\n\nfunc main')
  return {...data,code,notes:source.map(([, ...note])=>note)}
}

function guard(operation:string):Line[]{
  return [
    ['if err != nil {','Test whether '+operation+' reported a problem.','err','nil','In Go, this operation gives you a value and an error separately. Check the error before trusting the value.','Change `!=` to `==`. The successful case now takes the error path.'],
    ['\tfmt.Println(err)','If something failed, show its explanation.','Error path','skipped','A specific message helps you distinguish a bad input from another kind of failure.','Print `"Failed"` instead and you lose the detail that tells you what to fix.'],
    ['\treturn','Leave main on the error path.','Early exit','skipped','Returning here prevents the next lines from silently using an incomplete result.','Remove this return and an error would still let the later calculations run.'],
    ['}','End the error branch.','Next','continue','The normal path carries on here. The earlier return keeps the error path separate.','Move the next print inside these braces after the return. It can never run there.']
  ]
}

export const moreGo:ExtraChapter[]=[
  {
    title:'Streams and readers',
    description:'Take a bite of a message, join two sources and copy an order as it travels.',
    lessons:[
      lesson({
        title:'Read just the first few bytes',
        idea:'A printer gets a stream of ticket codes. The display has room for just three letters. How can you read a preview without throwing the rest away?',
        labels:['One source','Three bytes','Still waiting'],
        board:['array T E A B U N','machine limit','array B U N'],
        steps:[
          'A `strings.Reader` holds the text TEABUN and a position. Imagine a finger pointing to the first unread letter.',
          'Put `io.LimitReader` in front of that reader. It lets the display take at most three bytes, then signals the end of this smaller view.',
          'Reading through the view moved the original position. The next byte is B. The remaining three bytes are still there.'
        ],
        imports:['io','strings'],
        lines:[
          ['src := strings.NewReader("TEABUN")','Turn the ticket into a source of bytes.','Position','0','A reader remembers how much has been consumed. Two calls on the same reader pick up where the previous call stopped.','Start with `"COFFEE"`. The preview now says COF.'],
          ['preview := io.LimitReader(src, 3)','Make a view with a budget of three bytes.','Budget','3','Creating the wrapper reads nothing. When asked for data, it caps each request at its remaining budget, then subtracts the bytes actually read.','Print `src.Len()` immediately after this line. All six bytes are still waiting.'],
          ['part, err := io.ReadAll(preview)','Collect bytes until this view reaches its end.','part','TEA','A normal end of input is expected by ReadAll, so it returns the bytes and a nil error. With no limit on an unknown source, this call could collect much more data than intended.','Remove the preview declaration and read from `src` directly. The result contains all six letters.'],
          ...guard('reading the preview'),
          ['fmt.Println(string(part), src.Len())','Show the text and the number of bytes still unread.','Output','TEA 3','The result of ReadAll is a byte slice. Converting it to a string lets Println display the letters. Len belongs to the original reader.','Print `part` directly. You will see the byte values `[84 69 65]`.']
        ],
        output:'TEA 3',
        task:'Change the budget to two. Predict the preview and the number of bytes left. Then test a budget longer than the ticket.',
        reading:[
          'Why does one reader finish before the other?',
          'A stream gives you bytes over time. The small contract called `io.Reader` lets a caller request bytes without knowing whether the source is a string, a file or a network response. LimitReader is a reader that asks another reader for data. Once the budget reaches zero, the wrapper answers future reads with `io.EOF`, Go’s end-of-input signal. Nothing tells the underlying reader to erase or discard its remaining bytes.',
          'A byte budget counts bytes. A letter such as é needs two bytes in UTF-8. A three-byte preview of `"café"` is fine, but a four-byte preview cuts the last letter in half.',
          'Does a limit of eight guarantee eight bytes?',
          'No. Our original source has only six. The preview ends with the source and the result is `TEABUN 0`. To demand an exact count, a different helper called `io.ReadFull` reports a short input.'
        ],
        experiment:['src, 3','src, 1','The preview spends its one byte on T. The original source still has five bytes, starting at E.','T 5'],
        question:'Which call actually moves the position in this example?',
        choices:['`strings.NewReader`','`io.LimitReader`','`io.ReadAll`'],answer:2,
        why:'Only the last call asks for bytes. Setting up the view changes how later requests behave.'
      }),
      lesson({
        title:'Join sources without gluing strings',
        idea:'The menu title and today’s special arrive separately. Give the printer a single source even though the two messages are kept apart.',
        labels:['Two sources','Read in order','One printout'],
        board:['stack Tea Bun','pipe bytes','screen Tea+Bun'],
        steps:[
          'Build two readers. The first ends with a plus sign so we can see exactly where the second starts.',
          'A `MultiReader` checks the first source until it ends, then advances to the second. The printer sees one stream.',
          'Copy that stream into a builder. It now holds all seven bytes. The source readers are both at the end.'
        ],
        imports:['io','strings'],
        lines:[
          ['a := strings.NewReader("Tea+")','Open the first source.','a','Tea+','The separator belongs to the input. MultiReader inserts nothing on its own.','Remove the plus. The words will touch and the count will fall to six.'],
          ['b := strings.NewReader("Bun")','Open a second source with its own position.','b','Bun','Each reader can be consumed independently until we pass both into the combined stream.','Use `""` for the second source. The first still supplies all its bytes.'],
          ['menu := io.MultiReader(a, b)','Present the readers in order.','Order','a then b','The wrapper keeps track of the active reader. It switches only after that reader reaches the end.','Try `io.MultiReader(a, a, b)`. Reusing the same exhausted source does not rewind it.'],
          ['var out strings.Builder','Prepare a destination for the combined text.','out','empty','A pointer to the builder implements the Write method that io.Copy needs. The zero value already accepts writes.','Call `out.WriteString("Deal ")` before copying. The prefix appears but the copy count is still seven.'],
          ['n, err := io.Copy(&out, menu)','Transfer the input into the destination and keep the byte count.','n','7','The destination comes first. The ampersand lets Write update the original builder. Copy stops at the end or when a read or write fails.','Replace `&out` with `io.Discard`. The transfer count stays seven but the builder stays empty.'],
          ...guard('copying the menu'),
          ['fmt.Println(out.String(), n)','Display the assembled text beside the number of transferred bytes.','Output','Tea+Bun 7','The builder holds the bytes written to it. Reading the resulting string does not ask the sources for a second copy.','Add `a.Len(), b.Len()` after `n` to see that both sources are now empty.']
        ],
        output:'Tea+Bun 7',
        task:'Make a third reader for `"!"` and add it last. How many bytes reach the builder?',
        reading:[
          'Where does the combined message live?',
          'Before the copy, the input is two readers and a description of their order. No large joined input string has to be built first. The destination determines what happens to each arriving piece. Here the builder saves the whole result so we can display it. A file writer could send the same pieces to disk as they arrive. The code that joins the sources would stay the same.',
          'A slow first source delays every later one. If it never ends, the second source never gets a turn. This is a queue, even if all the inputs already exist.',
          'What if the first source ends immediately?',
          'The combined stream moves on to the next source. With an empty first string, the printer gets `Bun 3`.'
        ],
        experiment:['MultiReader(a, b)','MultiReader(b, a)','The plus sign travels with Tea because it was part of that string. Swapping readers changes the text but preserves the total size.','BunTea+ 7'],
        question:'Where did the plus sign come from?',
        choices:['The first input string','The builder','A separator added by Copy'],answer:0,
        why:'The combined stream preserves the inputs exactly. Choose your own separators when designing a format.'
      }),
      lesson({
        title:'Keep a copy as bytes pass',
        idea:'The kitchen needs to see exactly what the counter has read so far. A tee splits the flow, like a pipe with a side outlet.',
        labels:['Incoming order','Copy what passes','Two views'],
        board:['array C A K E','pipe CA','record CA CA'],
        steps:[
          'Start with four letters in the order and an empty buffer for the kitchen.',
          'A `TeeReader` forwards each successful read and sends those same bytes to a writer. The writer receives no bytes until somebody reads.',
          'A two-byte limit lets only CA through. The customer preview and the kitchen record both say CA.'
        ],
        imports:['bytes','io','strings'],
        lines:[
          ['order := strings.NewReader("CAKE")','Create the original stream.','order','CAKE','The source keeps its own read position. It has no knowledge of the kitchen record.','Start with `"PIE"`. Reading two bytes will leave one byte unread.'],
          ['var kitchen bytes.Buffer','Open an empty in-memory buffer.','kitchen','empty','The buffer stores a copy of the bytes written into it. Its String method lets us inspect the result without consuming it.','Call `kitchen.WriteString("Order ")` here. Only the kitchen copy will have that prefix.'],
          ['both := io.TeeReader(order, &kitchen)','Ask a wrapper to copy future reads to the kitchen.','Copied','0 bytes','The tee waits for the side write to complete before returning from the read. There is no hidden background worker.','Print `kitchen.Len()` here to check that creating a tee moves no data.'],
          ['part, err := io.ReadAll(io.LimitReader(both, 2))','Read just the first two bytes through the tee.','part','CA','The outer limit controls how much the tee can ask the original stream for. The kitchen receives the same two bytes.','Remove the limit and use `io.ReadAll(both)`. Both views will show CAKE.'],
          ...guard('reading through the tee'),
          ['fmt.Println(string(part), kitchen.String())','Compare the received text with the side copy.','Output','CA CA','Only data that passed through the tee made it into the buffer. The remaining letters still belong to the source.','Add `order.Len()` as the final argument to see the two remaining bytes.']
        ],
        output:'CA CA',
        task:'Read another byte through `both` after printing the preview. Print the kitchen record again. Can you make it say CAK?',
        reading:[
          'Can a reader also write?',
          'A reader describes how callers request bytes. The underlying data could live anywhere. When our code requests two bytes, the tee asks the order for two, writes those bytes to the kitchen buffer and returns them to the caller. This is useful for computing a checksum while reading a file. You can feed each piece to a running calculation without rereading the file. Saving to a buffer here makes that invisible side effect easy to see.',
          'If the side writer fails, the read can report an error. If it is slow, the reader waits. Choose a side destination that can keep up with the main work.',
          'How could the preview say CA but the kitchen receive nothing?',
          'Read directly from `order` and bypass `both`. The underlying position moves but the tee never sees the data. A later read through the tee would start with K.'
        ],
        experiment:['both, 2','both, 3','One extra byte passes through the tee. Both destinations gain the letter K, while E stays in the source.','CAK CAK'],
        question:'Which action makes the kitchen buffer grow?',
        choices:['Creating the reader','Reading through the tee','Inspecting the buffer length'],answer:1,
        why:'The tee writes as part of reading. Calling the constructor alone transfers zero bytes.'
      })
    ]
  },
  {
    title:'Clocks and calendars',
    description:'Turn text into a booking date, measure a wait and tell two clocks about the very same event.',
    lessons:[
      lesson({
        title:'Read and format a booking date',
        idea:'A booking form saves `2028-02-29`, but the wall calendar says `29 Feb 2028`. Go can read the first spelling, check the date and write the second.',
        labels:['Date text','Check the date','Calendar label'],
        board:['page 2028-02-29','machine Parse','screen 29 Feb 2028'],
        steps:[
          'A layout shows Go where to expect the year, month and day. Go uses the real example date January 2, 2006.',
          'Parse matches our text against that pattern and checks the calendar. There is a February 29 in 2028.',
          'Format writes the same date using a new layout. The value stays the same while the order of the pieces changes.'
        ],
        imports:['time'],
        lines:[
          ['text := "2028-02-29"','Keep the original spelling from the booking form.','text','2028-02-29','A string can hold impossible dates. It has no built-in rule for how many days February should have.','Try `"2027-02-29"`. The next call will reject a day that does not exist.'],
          ['day, err := time.Parse("2006-01-02", text)','Read a full year, a two-digit month and a two-digit day.','day','29 Feb 2028','Go identifies each position by its value in a reference date. 2006 means year, 01 means month and 02 means day. With no time or zone specified here, Parse uses midnight UTC.','Change the layout to `"2006/01/02"` without changing text. The separators must match too.'],
          ...guard('parsing the date'),
          ['label := day.Format("02 Jan 2006")','Ask for the day first, then a short month name and the year.','label','29 Feb 2028','Jan is the reference month printed in a short form. It requests the equivalent short month for our value, so February becomes Feb.','Use `"2 January 2006"` to print the month in full.'],
          ['fmt.Println(label)','Display the calendar label.','Output','29 Feb 2028','Format produced a new string. The original input is still available if you need the exact text a customer typed.','Print `text, label` together and compare the two spellings.']
        ],
        output:'29 Feb 2028',
        task:'Change the date to January 5, 2029. Compare `"02 Jan"` with `"2 Jan"` to see where the leading zero comes from.',
        reading:[
          'Why write a different year in the pattern?',
          'Imagine tracing a sample form. Each part of the reference date labels one field. Go recognises 2006 as a full year, 01 as a padded month and 02 as a padded day. Parse uses those labels to turn characters into a time value. Format travels the other direction. Once you have a value, you can also compare dates and calculate intervals without taking strings apart yourself.',
          'Formats can be ambiguous. The text `03/04/2028` could mean March 4 or April 3. Use the form’s stated layout instead of guessing from the digits.',
          'Could `"02 Jan 2006"` read our original text?',
          'No. The order and separators differ. That layout could read a value such as `"29 Feb 2028"`. It is useful as an output layout here.'
        ],
        experiment:['"02 Jan 2006"','"January 2, 2006"','The input still uses year-month-day order. Only the final display changes, using the full name of February.','February 29, 2028'],
        question:'Which pattern reads the text `31/12/2028` as December 31?',
        choices:['`"01/02/2006"`','`"02/01/2006"`','`"2006/01/02"`'],answer:1,
        why:'02 represents day, 01 represents month and 2006 represents year. Here the day appears first.'
      }),
      lesson({
        title:'Measure a wait across midnight',
        idea:'A baker starts a batch at 23:50. The bread needs 25 minutes. A clock rolls over at midnight, but the timer still counts the full wait.',
        labels:['Start','Add a duration','Next day'],
        board:['record Jan1 23:50','math + 25 min','screen Jan 2 00:15'],
        steps:[
          'Use `time.Date` to mark an exact start. A time value carries a date as well as the clock reading.',
          'A `time.Duration` measures a span of time. Multiply a minute by 25 and add that span to the start.',
          'The end is a new instant on January 2. Subtract the start from the end to recover the baking time.'
        ],
        imports:['time'],
        lines:[
          ['start := time.Date(2028, time.January, 1, 23, 50, 0, 0, time.UTC)','Set the clock to January 1 at 23:50 UTC.','start','Jan 1 23:50','After the date come hours, minutes, seconds, nanoseconds and a location. UTC gives this example a fixed reference clock.','Change 23 to 22. The bread now finishes before midnight.'],
          ['bake := 25 * time.Minute','Describe the wait as a quantity with a unit.','bake','25m0s','A Duration counts nanoseconds. Multiplying a named unit makes the scale explicit and avoids writing a long row of zeros.','Replace `time.Minute` with `time.Second`. The displayed clock omits seconds, but the wait still records them.'],
          ['ready := start.Add(bake)','Move forward from the starting instant.','ready','Jan 2 00:15','Add returns a new time. The original remains available to calculate how long the batch took.','Use `start.Add(-bake)` to go backwards to January 1 at 23:25.'],
          ['wait := ready.Sub(start)','Take the difference between two instants.','wait','25m0s','The full date participates in subtraction. Treating 00:15 as just a clock number would lose the information that midnight passed.','Swap them to `start.Sub(ready)`. The duration becomes negative.'],
          ['fmt.Println(ready.Format("Jan 2 15:04"), wait)','Print the finishing date and clock alongside the elapsed duration.','Output','Jan 2 00:15 25m0s','In a layout, 15 is the reference hour on a 24-hour clock and 04 is the reference minute. Duration has its own compact spelling.','Change `15:04` to `3:04 PM` to get a twelve-hour reading.']
        ],
        output:'Jan 2 00:15 25m0s',
        task:'Give the second tray another 15 minutes after the first. Use `ready.Add` and subtract the original start.',
        reading:[
          'Why keep a time and a duration separate?',
          'An instant answers “when?” A duration answers “how long?” You can move a starting point by a duration or subtract two points to get a duration. That is why the type returned by Add is a Time and the type returned by Sub is a Duration. The printed clock is a human view of the answer. The arithmetic works on the values before that formatting happens.',
          'A literal such as `start.Add(25)` means 25 nanoseconds. It is legal Go and almost certainly too short for bread. Keep units visible.',
          'Is tomorrow at the same local clock time always 24 hours away?',
          'Some locations change their UTC offset during the year. For a calendar appointment, `start.AddDate(0, 0, 1)` asks for the next day. A fixed 24-hour timer measures elapsed time. Our UTC example has no clock change.'
        ],
        experiment:['25 * time.Minute','10 * time.Minute','Ten minutes are just enough to reach midnight. The new date is January 2 even though the clock shows zeroes.','Jan 2 00:00 10m0s'],
        question:'What kind of value is `ready.Sub(start)`?',
        choices:['A duration','A formatted string','A new date'],answer:0,
        why:'Sub measures the span from its argument to its receiver. That span can be positive, negative or zero.'
      }),
      lesson({
        title:'One instant on two clocks',
        idea:'Two friends join a baking class together. Their clocks show different hours. How can the system tell they joined at exactly the same instant?',
        labels:['UTC clock','Two hours ahead','Same event'],
        board:['box 09:30','math + 2 h','record 11:30 true'],
        steps:[
          'Start from one agreed instant on the UTC clock. Everybody is joining the same class.',
          'Create a demonstration location that stays two hours ahead. The `In` method displays the start on that clock.',
          'The wall times disagree, but `Equal` compares the underlying instants. Both identify the same moment.'
        ],
        imports:['time'],
        lines:[
          ['start := time.Date(2028, time.June, 2, 9, 30, 0, 0, time.UTC)','Record a class starting at 09:30 UTC.','start','09:30 UTC','Keeping the date avoids ambiguity if a different clock crosses midnight.','Change the hour to 23 and include the day in both displays. The second clock advances to June 3.'],
          ['east := time.FixedZone("East", 2*60*60)','Define a classroom clock exactly two hours ahead of UTC.','east','+7200 seconds','FixedZone expects an offset in seconds. Its name is just a label. The arithmetic converts two hours to the required unit.','Use `-2*60*60` for a clock two hours behind UTC.'],
          ['local := start.In(east)','View the existing instant in the chosen location.','local','11:30','The location controls the displayed date and clock. This conversion changes neither the start time of the class nor its duration.','Try `start.Add(2 * time.Hour).In(east)`. That really delays the event and Equal becomes false.'],
          ['clock := "15:04"','Use the same twenty-four-hour display pattern twice.','clock','hour:minute','Choosing one layout keeps the comparison fair. The displayed strings omit the location, so a reader still needs to know which clock each belongs to.','Use `"15:04 -0700"` to print the numeric offset alongside each reading.'],
          ['fmt.Println(start.Format(clock), local.Format(clock), start.Equal(local))','Print both displays, then compare their instants.','Output','09:30 11:30 true','Equal compares the moment each value represents. Comparing just the two formatted strings would answer a different question.','Replace the final expression with `start == local`. The location information differs, so the struct comparison gives false.']
        ],
        output:'09:30 11:30 true',
        task:'Create a classroom clock five and a half hours ahead. Convert the hours and extra thirty minutes to seconds before passing the offset.',
        reading:[
          'Should both clocks store the same number?',
          'Picture the class as a single dot on a timeline. A clock adds labels to the timeline. Changing the location changes those labels, while adding a duration moves the dot. A calendar service can store one instant for a live class and convert it for each viewer. For a recurring local event, also preserve the intended location so future clock changes can be considered.',
          'A fixed offset is a useful model for this exercise. Real regions can change their offset. For an actual city use a location with its rules, loaded by `time.LoadLocation`, and handle the possible error.',
          'Can two equal-looking clocks refer to different instants?',
          'Yes. A 09:30 reading on the East clock is 07:30 UTC. Two events marked 09:30 in the two locations are two hours apart.'
        ],
        experiment:['2*60*60','3*60*60','The viewer sees one hour later on the wall. The class itself remains at the same instant.','09:30 12:30 true'],
        question:'How do you postpone the class by an hour for everyone?',
        choices:['Change the layout','View it in another zone','Use `start.Add(time.Hour)`'],answer:2,
        why:'Only Add moves the event along the timeline. Formatting and changing the view affect how it appears.'
      })
    ]
  },
  {
    title:'Iterators in Go',
    description:'Use Go 1.23 or newer to ask for values one at a time, sort keys and stop a custom sequence early.',
    lessons:[
      lesson({
        title:'Print menu keys in order',
        idea:'A map is perfect for finding a price by name. A printed menu needs a predictable order too. Go lets you separate finding the names from sorting them.',
        labels:['Map entries','Keys only','Sorted menu'],
        board:['record tea 3','array tea bun','array bun tea'],
        steps:[
          'The map pairs names with prices. It promises no particular order when you walk through its entries.',
          'In Go 1.23 and later, `maps.Keys` returns an iterator. An iterator is a way to offer one value at a time to a consumer.',
          '`slices.Sorted` asks for every offered key, collects the results and sorts them. The original map still answers price lookups.'
        ],
        imports:['maps','slices'],
        lines:[
          ['menu := map[string]int{"tea": 3, "bun": 2}','Connect each item name with its price.','menu','2 entries','Each key is a string. The int after the brackets says what a lookup returns. We can use the map for fast lookups while presenting a sorted copy of its names.','Add `"apple": 4` to the map. Its name will print first when sorted.'],
          ['keys := maps.Keys(menu)','Prepare an iterator over the item names.','keys','sequence','The result is a function of type `iter.Seq[string]`. It knows how to visit the map when asked. It has not made a slice of names yet.','Insert `menu["cake"] = 5` after this line but before sorting. The later walk can see the new entry.'],
          ['names := slices.Sorted(keys)','Gather the keys into a new slice and sort that slice.','names','[bun tea]','The helper needs every name to know which one comes first. This is where the iterator becomes a collection you can index and revisit.','Replace `keys` with `maps.Keys(menu)` here and remove the now-unused declaration. The result is unchanged.'],
          ['fmt.Println(names, menu[names[0]])','Print all names and the price of the first one.','Output','[bun tea] 2','The first index picks bun from the sorted slice. That string is then used as the key in the original map.','Use `names[1]` inside the lookup. The price becomes 3.']
        ],
        output:'[bun tea] 2',
        task:'Add three menu entries in a deliberately jumbled order. Print the first and last names and look up both prices.',
        reading:[
          'Why collect a slice if a loop can use the iterator directly?',
          'A range loop can ask the iterator for one key, do some work and then ask for the next. It does not need a list of every key up front. Sorting asks a bigger question. Even the very last key might belong at the front. Collecting gives the sorting algorithm a place to rearrange all the names. We get predictable output without changing how prices are stored.',
          'An empty menu yields no keys. Sorting it is fine. Reading `names[0]` would panic. Check `len(names) > 0` before using that index when a store might be empty.',
          'If you only need the number of menu items, should you sort the keys?',
          'Use `len(menu)` directly. Counting entries needs neither a new slice nor a comparison between names. The best tool depends on the question.'
        ],
        experiment:['"tea": 3','"apple": 3','The renamed key sorts before bun. The first lookup follows the new name and therefore returns the price 3.','[apple bun] 3'],
        question:'At which step do the names become a sorted, indexable slice?',
        choices:['When the map is created','When `maps.Keys` returns','When `slices.Sorted` returns'],answer:2,
        why:'Keys describes how to enumerate names. Sorted consumes that sequence and returns the ordered slice.'
      }),
      lesson({
        title:'Divide a queue into batches',
        idea:'A delivery bike can carry two orders at a time. Five orders need three trips. What happens to the last trip and to the original order list?',
        labels:['Five orders','Two at once','Last trip'],
        board:['array 1 2 3 4 5','array 1 2','array 5'],
        steps:[
          'Five ticket numbers occupy one backing array. The original slice describes that whole row.',
          '`slices.Chunk` in Go 1.23 or later offers a series of shorter slices. With a batch size of two, the first two views each contain two orders.',
          'Only one ticket remains for the last view. A batch shares its existing slots with the queue, so marking one through the batch affects the queue.'
        ],
        imports:['slices'],
        lines:[
          ['queue := []int{1, 2, 3, 4, 5}','Store five tickets in order.','queue','[1 2 3 4 5]','We use positive numbers for waiting tickets and zero to mean the first ticket on each trip has been checked.','Add a sixth ticket. The last trip will have two passengers instead of one.'],
          ['for batch := range slices.Chunk(queue, 2) {','Ask for the next view of at most two tickets.','First batch','[1 2]','The function offers a slice, not an index. All batches are nonempty. That guarantee makes reading position zero safe inside the loop.','Use a batch size of 10. There is only one view and it contains all five tickets.'],
          ['\tfmt.Println(batch)','Print this trip before changing any tickets in it.','Trips','[1 2], [3 4], [5]','The loop runs once for each view. Each print sees the original numbers for this batch because earlier batches used other slots.','Move this line below the assignment. Each printed group will already begin with zero.'],
          ['\tbatch[0] = 0','Mark the first ticket of this trip.','Changed slots','0, 2, 4','The first index is relative to the current view. Its physical position in the original array changes from one iteration to the next.','Insert `batch = slices.Clone(batch)` before this line. Now each edit lands in a separate array.'],
          ['}','Ask for another batch or leave the loop.','Trips made','3','The iterator ends once it has offered the final short slice. It never invents a ticket to fill a trip.','Put `break` before this brace. Only the first ticket in the original queue changes.'],
          ['fmt.Println(queue)','Inspect the full row after all three trips.','Queue','[0 2 0 4 0]','The original slice still covers all five slots. Three writes through shorter slices reached the same backing array.','Print `len(queue)` as well. Marking tickets changes no lengths.']
        ],
        output:'[1 2]\n[3 4]\n[5]\n[0 2 0 4 0]',
        task:'Try a batch size of one. Before running, circle the original ticket positions you expect to change.',
        reading:[
          'Can a batch accidentally grow into the next trip?',
          'Each batch is a slice with its capacity clipped to its length. That gives two different behaviors. Replacing a value in an existing slot writes through to the queue. Appending one more value needs a new backing array because the batch has no spare capacity. Those two rules let you work with small views while protecting adjacent batches from accidental appends.',
          'A batch size of zero or less causes a panic. A customer setting the bike capacity should get a friendly error before that value reaches Chunk.',
          'How does an empty queue behave?',
          'No trips are offered, so the loop body never runs. The final print of the empty queue displays `[]`. The line that writes to index zero never executes.'
        ],
        experiment:['queue, 2','queue, 3','Three tickets fit on the first trip and two on the next. Only positions zero and three are the first slots of their batches.','[1 2 3]\n[4 5]\n[0 2 3 0 5]'],
        question:'Why did ticket 3 change when the body only wrote to index 0?',
        choices:['It started the second batch','Go changed every odd number','Println removed it'],answer:0,
        why:'The second batch begins at queue index 2. Its own index 0 names exactly that slot.'
      }),
      lesson({
        title:'Let a loop stop the producer',
        idea:'A ticket dispenser can offer numbers forever, but today we only need two. Teach a producer to hear the loop say “enough”.',
        labels:['Offer a ticket','Loop accepts','Stop signal'],
        board:['machine yield','loop 1 2','skip 3'],
        steps:[
          'A producer is a function that makes values available. Starting with Go 1.23, range can call one whose parameter is a special callback.',
          'Each call to `yield` offers a number to the loop. It returns true when the loop wants another turn.',
          'The loop breaks on ticket two. That makes yield return false. Our producer immediately returns, so ticket three is never offered.'
        ],
        imports:[],
        lines:[
          ['tickets := func(yield func(int) bool) {','Create a function that takes a function.','tickets','ready','Read from the inside out. The inner function accepts one ticket number and returns a yes or no. The outer function uses that answer to decide whether to continue.','Rename `yield` to `offer` in the parameter and at its call site. The parameter name is your choice.'],
          ['\tfor n := 1; n <= 3; n++ {','Set an upper limit of three possible tickets.','Possible','1, 2, 3','Defining tickets does not run this loop. The later range statement invokes the producer and starts the count.','Increase the upper limit to 100. The consumer will still stop at two.'],
          ['\t\tif !yield(n) {','Send one ticket to the loop body and inspect its answer.','Answers','true, false','The exclamation mark reverses the answer. When the consumer says false, the expression becomes true and this branch runs.','Drop the exclamation mark. The first true answer would end the producer after ticket one.'],
          ['\t\t\treturn','Stop producing tickets immediately.','Producer','finished','A producer must respect a false result. Calling yield again after the loop has broken violates the range contract and can panic.','Add `fmt.Println("Stopped")` here, before the return, to see the consumer’s stop signal arrive.'],
          ['\t\t}','Close the stop check.','If true','exit','A true answer from yield skips the return and lets the producer continue.','Print `n` after this brace. Only the ticket that requested another turn reaches that print.'],
          ['\t}','Finish one producer turn.','Next','increment n','The post statement increments the counter only if control reaches this point. The return above skips it.','Change the increment to `n += 2` in the loop header. The offered tickets become 1 and 3.'],
          ['}','Finish the producer definition.','tickets','callable','A function is a value. Storing it under a name lets a loop invoke it when needed.','Insert `fmt.Println("Ready")` after the definition. Ready appears before any tickets.'],
          ['for ticket := range tickets {','Let range supply the callback to the producer.','Consumer','waiting','The compiler arranges for the body below to run once per call to yield. No channel or extra goroutine is required.','Add another range over tickets after this loop. The producer will start its own counter at one again.'],
          ['\tfmt.Println(ticket)','Display each accepted ticket.','Printed','1 then 2','The body prints the current number before testing the stopping condition. The final accepted ticket therefore appears.','Move this print below the if block. Ticket two now stops the loop before printing.'],
          ['\tif ticket == 2 {','Stop once the second ticket arrives.','Match','2','The consumer controls how many tickets it needs. The producer only controls the maximum it can offer.','Change the comparison to `ticket == 1` to accept just one.'],
          ['\t\tbreak','Leave the consuming loop.','yield result','false','Go converts this control flow into a false answer to the in-progress yield call. The producer can now finish its own cleanup.','Use `continue` here. The producer gets permission to offer the next ticket.'],
          ['\t}','Close the consumer’s check.','First turn','continue','On the first turn the comparison is false, so control reaches the end of the body.','Add a second print just after this block. It only runs on ticket one.'],
          ['}','Finish the range body.','Consumer','done','A normal end of a turn asks the producer for more. A break or a finished producer leads to the code after the loop.','Print `"Closed"` after this brace. It appears just once, after both numbers.']
        ],
        output:'1\n2',
        task:'Change the stopping condition so it never matches. Verify that the producer still stops on its own after three tickets.',
        reading:[
          'Who calls whom?',
          'The outer range starts the ticket function. That function calls yield with 1, which runs the consumer body. The body finishes normally, so yield returns true. When the producer calls yield with 2, the body breaks, so yield returns false. The producer returns. This back-and-forth is ordinary function control flow. A sequence can deliver values as they become available without collecting a slice first.',
          'A false response is final for this run. Do not store the callback to use later. A producer that calls it after the loop finishes can panic.',
          'What if a caller asks for a fourth ticket?',
          'The producer reaches its bound of three and returns. A range loop stops when its producer finishes, even when the consumer never breaks.'
        ],
        experiment:['ticket == 2','ticket == 4','The consumer never asks to stop. The producer hands over all three values and finishes naturally.','1\n2\n3'],
        question:'What does a false answer from `yield` tell the producer?',
        choices:['Try the same value again','Offer no more values','The current number is zero'],answer:1,
        why:'The body has finished accepting values. The producer must let the call end without invoking yield again.'
      })
    ]
  },
  {
    title:'Reflection',
    description:'Discover how a program can inspect an unfamiliar value, read a field label and tell whether it can make a change.',
    lessons:[
      lesson({
        title:'See the type inside a value',
        idea:'A price and a quantity can both use whole numbers. A checkout inspector receives a value through `any`. Can it still see which type the caller supplied?',
        labels:['Named amount','Inside any','Two answers'],
        board:['page Cents','box 250','record Cents int'],
        steps:[
          'Define a type called Cents whose underlying type is int. A value of that type can describe an amount without losing its unit in the program.',
          'Put an amount into `any`. An interface value keeps track of the concrete type as well as the value.',
          '`reflect.TypeOf` exposes the type. Name gives the declared name. Kind gives the category a general-purpose tool might work with.'
        ],
        imports:['reflect'],
        lines:[
          ['type Cents int','Define a distinct type with an integer underneath.','Type','Cents','A defined type lets the compiler distinguish units. A function expecting Cents cannot silently accept a variable declared as an ordinary int.','Change this line to `type Cents = int`. The alias names the existing int type, so the printed name also becomes int.'],
          ['var amount any = Cents(250)','Store a concrete price inside an interface.','amount','250 cents','The variable is declared as any. At this moment its dynamic type, the concrete type of its contents, is Cents. Assigning another value could change that type.','Use `"250"` as the amount. The inspector will see a string even though the characters look numeric.'],
          ['t := reflect.TypeOf(amount)','Ask what concrete type the interface contains now.','t','Cents','Reflection exposes information kept at runtime. We can ask questions about a type without naming every possible type in advance.','Set `amount = nil` before this line. TypeOf then returns nil. Guard `t != nil` before calling its methods.'],
          ['fmt.Println(t.Name(), t.Kind())','Inspect the declared name and the broad category.','Output','Cents int','Name and Kind answer different questions. A second type called Points could have the same Kind while keeping a different Name.','Also print `t.PkgPath()` to see which package declared the type.']
        ],
        output:'Cents int',
        task:'Define `type Points int` next to Cents. Put a Points value into the same variable and repeat the inspection. Which part of the output changes?',
        reading:[
          'Why would a program need to ask about its own types?',
          'A checkout written just for Cents already knows the type. A tool that prints a table of many unknown values needs a more general strategy. Reflection lets the tool inspect each concrete type at runtime. A tool might treat all signed integers as numbers but label Cents specially. If the set of types is small and known ahead of time, a type switch is usually easier to follow.',
          'Kind is broad. Checking only for int cannot prove a value represents money. Two types may share that kind and still mean quite different things.',
          'Will every kind have a declared name?',
          'No. A value such as `[]int{1, 2}` has kind slice, but the unnamed slice type has an empty Name. A defined type such as `type Basket []int` would give the same kind a name.'
        ],
        experiment:['Cents(250)','250','A plain integer literal assigned to any takes its default type, int. This time both the name and the category say int.','int int'],
        question:'If `type Cups int` and `type Cents int` are both defined, what do they share?',
        choices:['Their declared name','Their identity as a single type','Their integer kind'],answer:2,
        why:'Both types have kind int. Their declared names and type identities remain separate.'
      }),
      lesson({
        title:'Read the label on a field',
        idea:'A Go field can be named Price while its public JSON name is price_cents. How can a library discover both spellings without a separate list of rules?',
        labels:['Field','Metadata','Public name'],
        board:['page Price','machine tag','screen price_cents'],
        steps:[
          'Declare an exported field and attach a small piece of text called a struct tag. It describes the field.',
          'Inspect the struct type and request the first field by its position. The result includes both the Go name and the tag.',
          'Look up the json key in the tag. Its value is the label a JSON encoder can use for that field.'
        ],
        imports:['reflect'],
        lines:[
          ['type Item struct {','Start a record type for a menu item.','Type','Item','The declaration describes the fields every Item has. A tool can inspect this description before a customer orders anything.','Add `Name string` before Price. Field number zero now refers to Name.'],
          ['\tPrice int `json:"price_cents"`','Attach a JSON label to an integer field.','Price','price_cents','The outer backticks form a raw string. Inside it, the key json is followed by a quoted value. The capital P exports Price so the JSON package can use it.','Change only the quoted label to `cost`. Ordinary Go code still refers to the field as Price.'],
          ['}','Finish the struct type.','Fields','1','Every value of this type carries its own Price. The field description belongs to the type, so it is shared across the values.','Add `Tax int` before the brace. The first field is still Price.'],
          ['t := reflect.TypeOf(Item{})','Inspect the type of an empty menu item.','Type','Item','A zero-value Item is enough. Reflection can find field declarations without needing a meaningful price stored in the instance.','Try `Item{Price: 250}`. The type information stays the same.'],
          ['field := t.Field(0)','Read the description of the first field.','field.Name','Price','The position starts at zero. The result is a StructField containing metadata, including the name, type and tag.','Use `t.Field(1)` here with the original one-field type. That index is out of bounds and panics.'],
          ['name := field.Tag.Get("json")','Ask the tag for its json entry.','name','price_cents','Get reads the text for one key. It does not encode a value, change the field or interpret options inside the quoted string.','Use `field.Tag.Get("csv")` instead. A missing key produces an empty string.'],
          ['fmt.Println(field.Name, name)','Show both labels on one line.','Output','Price price_cents','The two names coexist. The Go compiler uses the field name while a library can interpret its own tag convention.','Include `field.Type` between the two arguments to see the field’s type too.']
        ],
        output:'Price price_cents',
        task:'Add a second tag entry called `csv` with value `Cost` inside the same backticks, separated by a space. Read both tag values.',
        reading:[
          'Where does the public name come from?',
          'A tag is metadata, information about a declaration. The Go language preserves this string on the struct field. Libraries agree on how to read it. For example, a JSON encoder can choose a name for the outgoing field by inspecting the tag, even when the sender only supplied a value of type any. Our example performs just the discovery step. Turning an actual Item into JSON is a separate job.',
          'If you set the tag value to `price_cents,omitempty`, Get returns that whole text. The JSON library decides what the comma and option mean. Reflection alone does not apply them.',
          'How can you distinguish a missing tag entry from an explicitly empty one?',
          'Use `label, ok := field.Tag.Lookup("json")`. A present empty entry gives an empty label with true. A missing entry gives an empty label with false.'
        ],
        experiment:['price_cents','unit_price','The source field keeps its Go name. Only its attached label changes. A consumer expecting the previous JSON key would need a migration.','Price unit_price'],
        question:'Which value must you change to display `cost` as the JSON label here?',
        choices:['The text inside the tag','The price stored in Item','The field index'],answer:0,
        why:'The printed label comes from the json entry in the field tag. No price value is read.'
      }),
      lesson({
        title:'Inspect a copy or change the original',
        idea:'Reading a price tag is easy. Changing the shelf price requires access to the original slot. Reflection lets us test for that difference before we write.',
        labels:['Inspect 250','Follow a pointer','Set 300'],
        board:['box 250','pointer 250','screen 300'],
        steps:[
          'Inspect the number directly. The resulting reflected value describes a copy, with no permission to replace the original variable.',
          'Inspect the address instead. `Elem` follows the pointer to the actual integer slot. This view can set the price.',
          'Write through the second view. Print the ordinary variable to prove the original changed.'
        ],
        imports:['reflect'],
        lines:[
          ['price := 250','Reserve an ordinary integer variable.','price','250','The variable gives us a real place in memory to update. A literal by itself would have no caller-owned slot to modify.','Start at 125. The last print will still be 300 because the later operation replaces the value.'],
          ['snapshot := reflect.ValueOf(price)','Inspect the value passed into the call.','snapshot','250','The integer is copied into the interface argument. A reflected view of that copy cannot assign a different integer back to price.','Add `price = 275` on the next line. The snapshot still reads 250.'],
          ['slot := reflect.ValueOf(&price).Elem()','Pass the address, then follow it to the variable.','slot','price','The pointer itself travels by value. Its copy still locates the original price, and Elem exposes the integer stored there.','Remove `.Elem()`. The reflected value now represents the pointer, so its kind is pointer and SetInt is no longer the right operation.'],
          ['fmt.Println(snapshot.CanSet(), slot.CanSet())','Check which view can replace its value.','Writable','false true','CanSet asks whether a reflected assignment is permitted. The slot here is addressable. The original snapshot remains read-only.','Print `snapshot.Kind(), slot.Kind()` instead. Both are int, even though their permissions differ.'],
          ['slot.SetInt(300)','Replace the integer stored at the original address.','price','300','SetInt accepts a signed integer and stores it through this settable view. We know the type here. General code must check the kind and size too.','Try `snapshot.SetInt(300)` in its place. Go panics because the snapshot is not settable.'],
          ['fmt.Println(price)','Read the ordinary variable after the reflected write.','Last line','300','The slot and the original variable lead to the same storage. The snapshot is still a separate value.','Print `price, snapshot.Int()` to see the new and old values together.']
        ],
        output:'false true\n300',
        task:'Replace the reflected assignment with `price = 300`. Print `slot.Int()` at the end. Does the change show up through the view too?',
        reading:[
          'Why does the pointer make a difference?',
          'Imagine showing a cashier a photograph of a price tag. They can tell you what it says, but changing the photo cannot update the shelf. Handing over the location of the tag lets the cashier reach the actual shelf. Passing an integer gives ValueOf a copy. Passing its address gives reflection a route back to the variable. Elem takes that route. In a normal checkout, simply assigning to price is clearer. Reflection earns its cost when a tool must work with a type it learns at runtime.',
          'A settable value could hold a string, a bool or another type. Before a generic tool calls SetInt, it should check the value is valid, settable and of a signed integer kind. OverflowInt can check that the proposed number fits.',
          'Why not call Elem on the first snapshot too?',
          'The snapshot already holds an integer. It has no pointer or interface to follow. Calling Elem there would panic. Start with the address if the operation needs to edit the original.'
        ],
        experiment:['slot.SetInt(300)','slot.SetInt(snapshot.Int() + 25)','This update uses the saved original price. The permission check is unchanged. The shelf now reads 275.','false true\n275'],
        question:'Which expression gives a writable view of this local integer?',
        choices:['`reflect.ValueOf(price)`','`reflect.ValueOf(&price).Elem()`','`reflect.TypeOf(price)`'],answer:1,
        why:'The address locates the original variable. Elem follows it. TypeOf only answers questions about the type.'
      })
    ]
  }
]
