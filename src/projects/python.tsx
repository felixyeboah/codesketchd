// The Python stages use only the standard library. File order follows the workshop.
export const pythonFiles=[
  ['cafe/__main__.py','Python looks for this file when you run python3 -m cafe. An f before the opening quote lets Python evaluate the expressions in braces. Change cups and the count and total change together.'],
  ['cafe/__init__.py','This tiny file marks a regular Python package. Importing cafe runs it. We leave only a description here, so importing an order function never prints a receipt or starts a server.'],
  ['cafe/sale.py','A dataclass creates an initializer for Order. Marking it frozen prevents accidental changes to the cup count or total after a sale. The place function only needs a store that can save an order.'],
  ['cafe/memory.py','Each new Memory gets a separate list. The first ticket is 1 but its list position is 0. We reject a zero ticket before subtracting one because Python would otherwise treat index -1 as the last item.'],
  ['tests/test_orders.py','unittest discovers methods named test_… on a TestCase. Each sets up an empty drawer, does one thing and checks the result. The second test checks for a missing receipt.'],
  ['cafe/report.py','Stage 3 capstone. Uses csv, json, collections.Counter and pathlib to turn a daily CSV order log into a summary JSON report with zero external packages.'],
  ['orders.csv','Sample daily café order log consumed by python3 -m cafe.report. Add rows and re-run to watch totals and top_drink update.'],
  ['tests/test_report.py','Unit test verifying summarize() against a temporary CSV file so your reporting pipeline stays accurate as you refactor.'],
]

export const pythonSetup=[
  {
    title:'Make a Python package',
    command:'mkdir cafe\ntouch cafe/__init__.py',
    files:['cafe/__init__.py'],
    why:<>The outer <code>cafe-python</code> folder holds the project. Inside it, the shorter name <code>cafe</code> is what Python code imports. An empty <code>__init__.py</code> is enough to mark a regular package. The download adds a short description there.</>,
    snag:<>Use two underscores on each side of <code>init</code>. Keep your terminal in <code>cafe-python</code>. Python needs to see the <code>cafe</code> folder inside it.</>,
  },
  {
    title:'Leave out local files',
    command:"(set -C\nprintf '/.venv/\\n__pycache__/\\n' > .gitignore\nprintf '# Sketch Café\\n' > README.md)",
    files:['.gitignore','README.md'],
    why:<>Python can save compiled instructions in <code>__pycache__</code> to speed up later imports. It can recreate those files. Ignore them in Git, along with any local environment in <code>.venv</code>. Your teammate needs the source and the instructions in the README.</>,
    snag:<>The shell redirects the text from <code>printf</code> into each file. Here <code>set -C</code> protects existing files from accidental replacement. If the files already exist, open them and edit them by hand.</>,
  },
  {
    title:'Give the package a starting point',
    command:'touch cafe/__main__.py',
    files:['cafe/__main__.py'],
    write:<>Copy the receipt program into this file. <code>touch</code> creates the empty file. It takes the code inside to make a receipt appear.</>,
    check:'python3 -m cafe',
    why:<>The <code>-m</code> option asks Python to run a module by name. For a package like <code>cafe</code>, Python runs its <code>__main__.py</code>. A plain <code>import cafe</code> runs the initializer without printing our receipt.</>,
    snag:<>No output? Make sure you saved the code in <code>__main__.py</code>. A file called <code>main.py</code> has no special meaning here.</>,
  },
  {
    title:'Separate the recipe from the drawer',
    command:'mkdir tests\ntouch cafe/sale.py cafe/memory.py tests/test_orders.py',
    files:['cafe/sale.py','cafe/memory.py','tests/test_orders.py'],
    write:<>Copy the three highlighted files from the project. Run the tests before introducing the network.</>,
    check:'python3 -m unittest discover -s tests -v',
    why:<>The <code>sale</code> module computes a total. The <code>memory</code> module remembers it. The built-in <code>unittest</code> tool starts its search inside <code>tests</code> because we passed <code>-s tests</code>. The <code>-v</code> option prints the name of each test.</>,
    snag:<>A report of zero tests means nothing was checked. Keep the file name starting with <code>test</code> and the two methods inside <code>TestOrders</code> indented consistently.</>,
  },
  {
    title:'Give each service its own module',
    command:'touch cafe/menu.py cafe/orders.py',
    files:['cafe/menu.py','cafe/orders.py'],
    write:<>Copy both web programs into place. Check the imports now. We’ll start the servers in the advanced workshop.</>,
    check:'python3 -c "import cafe.menu, cafe.orders"',
    why:<>Both services share the Python package. The guard <code>if __name__ == "__main__"</code> starts the server only when you run that module as the main program. Importing both modules should finish quietly.</>,
    snag:<>Run <code>python3 -m cafe.orders</code> from the project folder. Running the file directly loses the package context that <code>from .memory</code> needs to find its neighbor.</>,
  },
]

export const pythonTrace=[
  {file:'tests/test_orders.py',anchor:'repo = Memory()',title:'Open an empty drawer',why:'Memory() creates a new store. Its initializer assigns an empty list to self.rows. Every test makes its own store so one test cannot leave a receipt for another.'},
  {file:'tests/test_orders.py',anchor:'ticket = place',title:'Order two cups',why:'Python finds the function named place and passes it the store, two cups and a price of 250 cents. It waits for the return value before giving the name ticket a value.'},
  {file:'cafe/sale.py',anchor:'order = Order',title:'Do the café maths',why:'Order groups a cup count and a total. Python multiplies two by 250 first, then builds an Order with cups equal to 2 and total equal to 500. The receipt is still outside the drawer.'},
  {file:'cafe/sale.py',anchor:'return repo.save',title:'Pass the bill to storage',why:'Python looks up save on the actual object passed in as repo. Here it finds the method on Memory. A different store with the same operation could take its place.'},
  {file:'cafe/memory.py',anchor:'self.rows.append',title:'Store the first receipt',why:'self is the store we created in the test. Its list now holds a reference to the order at index zero. append changes the list in place. Assigning its return value to self.rows would replace the list with None.'},
  {file:'cafe/memory.py',anchor:'return len(self.rows)',title:'Hand back ticket #1',why:'The list has one item. Its length travels back through place to become the ticket number. We can use the length as an ID here because the café never deletes a receipt.'},
  {file:'tests/test_orders.py',anchor:'order = repo.find',title:'Ask for that exact ticket',why:'The test calls find on the same store. If it had called Memory() again it would get a new, empty list. Keeping a reference to the original store matters.'},
  {file:'cafe/memory.py',anchor:'return self.rows[ticket - 1]',title:'Turn the ticket into a slot',why:'The guard accepts ticket 1 because the list holds one order. Subtracting one gives index 0. Without the guard, ticket zero could silently select the last item with index -1.'},
  {file:'tests/test_orders.py',anchor:'self.assertEqual',title:'Check against the promise',why:'The test compares order.total with a value we worked out ourselves. A wrong amount makes unittest report a failure. Writing 500 explicitly avoids repeating the same multiplication mistake on both sides.'},
]

export const extraPython=`    def test_two_orders(self):
        repo = Memory()
        first = place(repo, 2, 250)
        second = place(repo, 1, 300)
        self.assertNotEqual(first, second)
        self.assertEqual(repo.find(first).total, 500)
        self.assertEqual(repo.find(second).total, 300)`

export const pythonServer=[
  {name:'Tools',from:1,to:1,title:'Choose the smallest useful tools',why:'Python includes an HTTP server and a handler that already knows how to read requests. We can focus on what our café wants to say. This simple server is for learning on your own machine.'},
  {name:'Start',from:15,to:15,title:'Choose when to open the café',why:'When you run python3 -m cafe.menu, Python sets __name__ to "__main__". The guard lets the server start. Importing the same file from a test skips this block so you can inspect the code without opening a port.'},
  {name:'Route',from:4,to:8,title:'Check what the customer asked for',why:'Menu inherits the code for reading a request from BaseHTTPRequestHandler. The handler calls do_GET for GET requests. A path other than /tea gets a 404, and return stops us before we send a second answer.'},
  {name:'Reply',from:9,to:12,title:'Send a price back as text',why:'The server combines a success status and a header describing plain text. end_headers sends them with the blank line that separates the body. The b prefix gives the output stream the bytes it expects.'},
  {name:'Listen',from:16,to:17,title:'Listen for another customer',why:'HTTPServer takes the local address, port and handler class. serve_forever waits for requests and handles them in turn. The with statement closes the server when you exit the block.'},
]
