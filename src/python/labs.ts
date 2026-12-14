import type {Workshop} from '../depth/workshops.ts'
export const pythonLabs:Record<string,Workshop>={
  '1.1':{
    title:'Where does the message end?',setup:'The café sign has lost a mark. Try running it and see which line Python points at.',
    broken:'print("Open)',diagnostic:'SyntaxError',cause:'The opening quote puts Python inside a string. Without its partner, even the closing parenthesis looks like part of the message.',
    fixed:'print("Open")',output:'Open',takeaway:'Check pairs from the inside out. Finish the string, then finish the call.',
  },
  '2.3':{
    title:'Two different kinds of three',setup:'A ticket number arrives as text. We need to add one.',
    broken:'ticket = "3"\nprint(ticket + 1)',diagnostic:'TypeError',cause:'Joining two strings and adding two numbers both use +. Here the two sides disagree.',
    fixed:'ticket = "3"\nprint(int(ticket) + 1)',output:'4',takeaway:'Converting the number 1 to text instead would give 31. Decide which operation you mean first.',
  },
  '3.2':{
    title:'Give the decision a body',setup:'The customer paid, but the receipt never prints.',
    broken:'paid = True\nif paid:\nprint("Paid")',diagnostic:'IndentationError',cause:'The colon promises an indented block. The next line starts in the same column, so the block is missing.',
    fixed:'paid = True\nif paid:\n    print("Paid")',output:'Paid',takeaway:'Indent every instruction that belongs to the condition by the same amount.',
  },
  '4.1':{
    title:'Where did ticket three go?',setup:'The last ticket should be number 3.',
    broken:'for n in range(1, 3):\n    print(n)',diagnostic:'',cause:'The stop value stays outside the range. With a stop of 3, Python visits only 1 and 2.',
    fixed:'for n in range(1, 4):\n    print(n)',output:'1\n2\n3',takeaway:'For whole numbers increasing by one, set the stop just beyond the final number you want.',
  },
  '5.1':{
    title:'The missing bun',setup:'A bag has two items. Try to print the last one.',
    broken:'bag = ["egg", "bun"]\nprint(bag[2])',diagnostic:'IndexError',cause:'The second position is index 1. Index 2 would need a third item.',
    fixed:'bag = ["egg", "bun"]\nprint(bag[-1])',output:'bun',takeaway:'Negative indices count from the end. Even -1 needs at least one item.',
  },
  '6.1':{
    title:'The missing price',setup:'Someone asks for cocoa before it joins the menu.',
    broken:'menu = {"tea": 250}\nprint(menu["cocoa"])',diagnostic:'KeyError',cause:'Square brackets expect the key to exist. A missing key stops this program.',
    fixed:'menu = {"tea": 250}\nprint(menu.get("cocoa", "Sold out"))',output:'Sold out',takeaway:'A fallback is useful when absence is expected. For a typo, an error can be a better clue.',
  },
  '7.1':{
    title:'A total that disappears',setup:'A function prints the bill, then the caller tries to double it.',
    broken:'def cost():\n    print(250)\n\nprint(cost() * 2)',diagnostic:'TypeError',cause:'Printing shows the customer a number. The caller still gets None because there is no return statement.',
    fixed:'def cost():\n    return 250\n\nprint(cost() * 2)',output:'500',takeaway:'Return a value when another calculation needs it. Print when you want to show it.',
  },
  '8.1':{
    title:'A tool with no name',setup:'We need a whole tray even for half a dozen extra buns.',
    broken:'print(math.ceil(1.5))',diagnostic:'NameError',cause:'Python has no name math in this file until you import the module.',
    fixed:'import math\nprint(math.ceil(1.5))',output:'2',takeaway:'If you import only ceil from math, call it directly as ceil(1.5).',
  },
}
