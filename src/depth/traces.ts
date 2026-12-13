import type {Frame} from './lineGuide.ts'

// In a trace the same line may run several times. Keep each visit separate
// so a learner can pause on one iteration or follow an early return.
type Visit = [line:number, text:string, label:string, value:string]
function trace(...visits:Visit[]):Frame[]{
  return visits.map(([line,...note])=>({line,note}))
}

export const traces:Record<string,Frame[]> = {
  'rust/8.5':trace(
    [10,'Start with the first pair of text values. Both look like numbers, but they still need converting.','a, b','"7", "3"'],
    [11,'Before `match` can pick an arm it needs the result of `lower`. Follow the call up to the helper.','Call','lower("7", "3")'],
    [4,'The first conversion returns `Ok(7)`. The question mark unwraps the success and lets the next line run.','first','7'],
    [5,'The second conversion also succeeds. Now both values are whole numbers.','second','3'],
    [6,'The smaller number is 3. With no trailing semicolon this expression becomes the function’s result.','Returns','Ok(3)'],
    [12,'The `Ok` arm fits, so `n` receives 3. Only this arm prints on the first trip.','Output','Seat 3'],
    [10,'Take the second pair. What will happen to the 5 if the first conversion fails?','a, b','"x", "5"'],
    [11,'We call the same function again with fresh inputs. The two previous local numbers are gone.','Call','lower("x", "5")'],
    [4,'A letter cannot be parsed as a number. This time `?` returns the error immediately. We never assign `first` or try parsing the 5.','Returns','Err(…)'],
    [13,'The error arm matches. The underscore ignores the error details, so the reader gets a short message.','Output','Seat 3\nCheck the numbers']
  ),
  'go/9.1':trace(
    [16,'Start in `main`. The names on the left must wait until the call on the right finishes. Follow the 3 into `buy`.','Call','buy(3)'],
    [9,'The parameter `coins` holds 3. The test asks if it falls short of 5. It does, so we enter this branch.','3 < 5','true'],
    [10,'The function returns two values together. The error explains why the zero is unusable. The subtraction on line 12 never runs.','Returns','0, need 5 coins'],
    [16,'Back at the call site, Go assigns the first result to `change` and the second to `err`.','change','0'],
    [17,'A real error arrived. It differs from `nil`, so the error branch takes over.','err != nil','true'],
    [18,'Printing the error calls its `Error` method to get the message you can read.','Output','need 5 coins'],
    [19,'This return leaves `main`. The success message on line 21 never appears.','Final output','need 5 coins']
  ),
  'go/3.4':trace(
    [6,'The setup runs once. The first test succeeds because 1 is no greater than 3.','i','1'],
    [7,'Print the current value before changing it.','Output','1'],
    [6,'Go runs the update after the body. Adding one makes 2, which passes the next test.','i','2'],
    [7,'Same instruction, different value. Each call starts a new output line.','Output','1\n2'],
    [6,'After one more increment the two sides are equal. The equals part of `<=` lets 3 through.','i','3'],
    [7,'The third trip adds one more line. Will there be a fourth?','Output','1\n2\n3'],
    [6,'The update makes 4. Now the test fails and Go skips the print call.','4 <= 3','false'],
    [9,'The loop’s counter has gone out of scope. Its printed numbers are still on the screen.','Final output','1\n2\n3']
  ),
  'rust/3.3':trace(
    [2,'The countdown starts at 3. The name needs `mut` because the loop will change its value.','seconds','3'],
    ...[3,2,1].flatMap((n):Visit[]=>[
      [3,'Test before printing. '+n+' is above zero, so the loop body runs.',n+' > 0','true'],
      [4,'Print '+n+' while the counter still holds that number.','Output',[3,2,1].slice(0,4-n).join('\n')],
      [5,'Subtract one and store the answer back in the same variable. Head up to the test again.','seconds',n+' → '+(n-1)]
    ]),
    [3,'Zero is not greater than zero. Rust skips the entire body, which is why the countdown never prints 0.','0 > 0','false'],
    [7,'This line is outside the loop. It runs once when the countdown finishes.','Final output','3\n2\n1\nLift off!']
  )
}
