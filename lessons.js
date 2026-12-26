const guides = [
  {
    "meaning": "A program is a list of instructions. print() tells Python to show something on the screen.",
    "code": "print(\"Hello\")\nprint(\"Python\")",
    "steps": [
      "The quotes mark text. Python shows Hello without the quotes.",
      "The next print starts on a new line. You’ll see Python below Hello."
    ],
    "key": "print",
    "before": "",
    "after": "(\"Hello\")\nprint(\"Python\")",
    "wrong": [
      "input",
      "show"
    ],
    "hint": "Which command displays a message?",
    "tryIt": "Replace Hello with your name.",
    "out": "Hello\nPython",
    "goal": "Show Hello on the first line and Python on the second."
  },
  {
    "meaning": "A variable is a name you give a value so you can use it later. The equals sign gives the name its value.",
    "code": "stars = 2\nstars = stars + 1\nprint(stars)",
    "steps": [
      "Start with two stars.",
      "Read the right side first. Add one to 2, then save 3 under the same name.",
      "Show the new total of 3."
    ],
    "key": "+",
    "before": "stars = 2\nstars = stars ",
    "after": " 1\nprint(stars)",
    "wrong": [
      "-",
      "*"
    ],
    "hint": "You earned one more star. Which sign adds it?",
    "tryIt": "Start with 10 stars instead.",
    "out": "3",
    "goal": "Add one star so the new total is 3."
  },
  {
    "meaning": "A type tells Python what a value is. \"7\" is text. The number 7 can do maths. int() turns digits written as text into a whole number.",
    "code": "age = \"7\"\nyears = int(age)\nprint(years + 1)",
    "steps": [
      "Quotes make the 7 text.",
      "Convert that text to the number 7.",
      "Now adding 1 gives 8."
    ],
    "key": "int",
    "before": "age = \"7\"\nyears = ",
    "after": "(age)\nprint(years + 1)",
    "wrong": [
      "str",
      "bool"
    ],
    "hint": "Choose the function that makes a whole number.",
    "tryIt": "Change \"7\" to \"12\".",
    "out": "8",
    "goal": "Turn the text into the whole number 7 before adding one."
  },
  {
    "meaning": "Operators are signs like + and *. Precedence tells Python which calculation to do first.",
    "code": "cost = 2 + 3 * 4\nprint(cost)",
    "steps": [
      "Three packs cost 4 each. Multiply first to get 12, then add 2 for delivery.",
      "The total is 14."
    ],
    "key": "*",
    "before": "cost = 2 + 3 ",
    "after": " 4\nprint(cost)",
    "wrong": [
      "+",
      "/"
    ],
    "hint": "Which sign multiplies the pack count by the price?",
    "tryIt": "Put parentheses around 2 + 3 and compare the total.",
    "out": "14",
    "goal": "Find the cost of three packs at 4 each plus 2 for delivery."
  },
  {
    "meaning": "input() reads one line as text. An f-string lets you put a value inside a message using curly brackets.",
    "code": "name = input()\nprint(f\"Hi {name}!\")",
    "steps": [
      "Read the first line from the input box and call it name.",
      "Python replaces {name} with the text you entered."
    ],
    "key": "input",
    "before": "name = ",
    "after": "()\nprint(f\"Hi {name}!\")",
    "wrong": [
      "print",
      "len"
    ],
    "hint": "Which command reads a line from the user?",
    "tryIt": "Change the input below to your own name.",
    "out": "Hi Sam!",
    "goal": "Read a name from the input box before saying hello."
  },
  {
    "meaning": "An expression makes a value. A statement tells Python to do something. With text, * means repeat.",
    "code": "sound = \"ha\" * 3\nprint(sound)",
    "steps": [
      "The expression repeats ha three times. The assignment saves the result.",
      "Display hahaha as one piece of text."
    ],
    "key": "*",
    "before": "sound = \"ha\" ",
    "after": " 3\nprint(sound)",
    "wrong": [
      "+",
      "/"
    ],
    "hint": "Use the repeat operator to make three copies.",
    "tryIt": "Change 3 to 5.",
    "out": "hahaha",
    "goal": "Repeat ha three times."
  },
  {
    "meaning": "A comparison asks a yes-or-no question. True means yes and False means no. Both sides of and must be true for the whole test to pass.",
    "code": "age = 12\nhas_ticket = True\nprint(age >= 10 and has_ticket)",
    "steps": [
      "Set the age to 12.",
      "The visitor has a ticket.",
      "12 is at least 10 and the visitor has a ticket, so the answer is True."
    ],
    "key": "and",
    "before": "age = 12\nhas_ticket = True\nprint(age >= 10 ",
    "after": " has_ticket)",
    "wrong": [
      "or",
      "not"
    ],
    "hint": "Both the age rule and the ticket rule must pass.",
    "tryIt": "Change has_ticket to False.",
    "out": "True",
    "goal": "Allow entry only if the visitor is at least 10 and has a ticket."
  },
  {
    "meaning": "An if statement chooses what to do. The indented lines belong to the choice above them. else handles the other case.",
    "code": "score = 8\nif score >= 5:\n    print(\"Pass\")\nelse:\n    print(\"Try again\")",
    "steps": [
      "Start with a score of 8.",
      "Ask whether the score is at least 5. It is.",
      "Run this indented line and display Pass.",
      "Python skips the other branch because the test passed.",
      "This line runs only for scores below 5."
    ],
    "key": "if",
    "before": "score = 8\n",
    "after": " score >= 5:\n    print(\"Pass\")\nelse:\n    print(\"Try again\")",
    "wrong": [
      "elif",
      "while"
    ],
    "hint": "Start a choice that checks the score once.",
    "tryIt": "Set score to 4. Which message appears?",
    "out": "Pass",
    "goal": "Check the score once and print Pass if it is at least 5."
  },
  {
    "meaning": "A for loop repeats an action for each item. range gives you numbers up to, but excluding, its end.",
    "code": "for step in range(1, 4):\n    print(step)",
    "steps": [
      "Take 1, then 2, then 3. Stop before 4.",
      "Print the current step on each lap. You get three lines."
    ],
    "key": "range",
    "before": "for step in ",
    "after": "(1, 4):\n    print(step)",
    "wrong": [
      "list",
      "len"
    ],
    "hint": "Which function gives you a sequence of numbers?",
    "tryIt": "Make it count from 1 through 5.",
    "out": "1\n2\n3",
    "goal": "Count from 1 through 3, one number per line."
  },
  {
    "meaning": "A while loop keeps going as long as its test is true. Change something inside the loop so it can stop.",
    "code": "n = 3\nwhile n > 0:\n    print(n)\n    n -= 1",
    "steps": [
      "Begin at 3.",
      "Check that n is positive before every lap.",
      "Print the current value. You’ll see 3, 2, 1.",
      "Subtract one and check again. When n reaches zero, the loop ends."
    ],
    "key": "-=",
    "before": "n = 3\nwhile n > 0:\n    print(n)\n    n ",
    "after": " 1",
    "wrong": [
      "+=",
      "*="
    ],
    "hint": "Move n closer to zero on every lap.",
    "tryIt": "Start the countdown at 5.",
    "out": "3\n2\n1",
    "goal": "Count down to 1, then stop."
  },
  {
    "meaning": "A nested loop is a loop inside another loop. Think of rows of seats. Finish all seats in one row before moving to the next.",
    "code": "for row in range(2):\n    for seat in range(3):\n        print(row, seat)",
    "steps": [
      "The outer loop picks row 0, then row 1.",
      "For each row, visit seats 0, 1 and 2.",
      "Show each pair. Two rows of three make six printed lines."
    ],
    "key": "range",
    "before": "for row in range(2):\n    for seat in ",
    "after": "(3):\n        print(row, seat)",
    "wrong": [
      "sum",
      "int"
    ],
    "hint": "Which function gives three seat numbers starting at zero?",
    "tryIt": "Change the number of rows to 3.",
    "out": "0 0\n0 1\n0 2\n1 0\n1 1\n1 2",
    "goal": "Visit each of three seats in both rows."
  },
  {
    "meaning": "continue skips one lap. break ends the loop. pass does nothing and lets Python keep reading.",
    "code": "for n in range(4):\n    if n == 1:\n        continue\n    print(n)",
    "steps": [
      "Take 0, 1, 2 and 3 in order.",
      "Only 1 passes this test.",
      "Skip the rest of this lap and move to 2.",
      "Print 0, 2 and 3. The 1 never gets here."
    ],
    "key": "continue",
    "before": "for n in range(4):\n    if n == 1:\n        ",
    "after": "\n    print(n)",
    "wrong": [
      "break",
      "pass"
    ],
    "hint": "Skip just the number 1 and keep going.",
    "tryIt": "Replace continue with break and see where the loop stops.",
    "out": "0\n2\n3",
    "goal": "Print 0, 2 and 3. Skip only 1."
  },
  {
    "meaning": "A random choice is a pick you can’t predict in advance. A module is a collection of tools you can bring into your program.",
    "code": "import random\nroll = random.randint(1, 6)\nprint(roll)",
    "steps": [
      "Bring in Python’s random tools.",
      "Choose a whole number from 1 through 6. Both ends count.",
      "Show the roll. Repeated rolls can give the same number."
    ],
    "key": "randint",
    "before": "import random\nroll = random.",
    "after": "(1, 6)\nprint(roll)",
    "wrong": [
      "random",
      "choice"
    ],
    "hint": "Use the tool for a random integer between two limits.",
    "tryIt": "Make a ten-sided die and run it a few times.",
    "out": "5",
    "goal": "Roll a die that can give any whole number from 1 through 6."
  },
  {
    "meaning": "A string is a row of characters. Each has a position, starting at zero. A slice takes a section and stops before the end position.",
    "code": "word = \"Python\"\nprint(word[0])\nprint(word[1:4])",
    "steps": [
      "Give the text Python a name.",
      "The first character is P at position zero.",
      "Take positions 1, 2 and 3 to get yth."
    ],
    "key": "0",
    "before": "word = \"Python\"\nprint(word[",
    "after": "])\nprint(word[1:4])",
    "wrong": [
      "1",
      "-1"
    ],
    "hint": "Pick the first letter, P.",
    "tryIt": "Try word[-1] to get the last letter.",
    "out": "P\nyth",
    "goal": "Print the first letter of Python before taking the slice."
  },
  {
    "meaning": "A method is an action a value knows how to do. Write a dot after the value to choose that action.",
    "code": "fruit = \"Banana\"\nsmall = fruit.lower()\nprint(small.count(\"a\"))",
    "steps": [
      "Start with Banana.",
      "Make a lowercase copy called banana.",
      "Count the three a characters."
    ],
    "key": "count",
    "before": "fruit = \"Banana\"\nsmall = fruit.lower()\nprint(small.",
    "after": "(\"a\"))",
    "wrong": [
      "find",
      "strip"
    ],
    "hint": "Choose the method that tells you how many times a letter appears.",
    "tryIt": "Count the letter n instead.",
    "out": "3",
    "goal": "Find how many times a appears in banana."
  },
  {
    "meaning": "A list keeps items in order. You can add, remove or change them. append puts one new item at the end.",
    "code": "bag = [\"pen\"]\nbag.append(\"book\")\nprint(bag)",
    "steps": [
      "Start a list with one pen.",
      "Add a book after the pen.",
      "The bag now holds both items in that order."
    ],
    "key": "append",
    "before": "bag = [\"pen\"]\nbag.",
    "after": "(\"book\")\nprint(bag)",
    "wrong": [
      "remove",
      "sort"
    ],
    "hint": "Put the book at the end of the list.",
    "tryIt": "Add a ruler on a new line before print.",
    "out": "['pen', 'book']",
    "goal": "Put a book at the end of the bag list."
  },
  {
    "meaning": "A list comprehension is a short way to build a new list. Read it as “make this result for each item”.",
    "code": "nums = [1, 2, 3]\ntwice = [n * 2 for n in nums]\nprint(twice)",
    "steps": [
      "Start with three numbers.",
      "Take each number in turn and double it. Save the results in a new list.",
      "You get [2, 4, 6]. The first list stays the same."
    ],
    "key": "*",
    "before": "nums = [1, 2, 3]\ntwice = [n ",
    "after": " 2 for n in nums]\nprint(twice)",
    "wrong": [
      "+",
      "**"
    ],
    "hint": "Choose the sign that doubles every number when used with 2.",
    "tryIt": "Make a list of the squares using n * n.",
    "out": "[2, 4, 6]",
    "goal": "Double each number to get [2, 4, 6]."
  },
  {
    "meaning": "A matrix is a grid. In Python you can make one list per row, then put those rows into another list.",
    "code": "grid = [[1, 2], [3, 4]]\nrow = grid[1]\nprint(row[0])",
    "steps": [
      "The first row holds 1 and 2. The second holds 3 and 4.",
      "Positions start at zero, so row 1 is the second row.",
      "Its first number is 3."
    ],
    "key": "1",
    "before": "grid = [[1, 2], [3, 4]]\nrow = grid[",
    "after": "]\nprint(row[0])",
    "wrong": [
      "0",
      "2"
    ],
    "hint": "Pick the row containing 3 and 4.",
    "tryIt": "Print the bottom-right value, 4.",
    "out": "3",
    "goal": "Select the second row so the final line prints 3."
  },
  {
    "meaning": "A tuple keeps items in order and fixes which items it contains. Unpacking gives each item its own name.",
    "code": "point = (3, 5)\nx, y = point\nprint(y)",
    "steps": [
      "Pack two numbers into a pair.",
      "Give 3 the name x and 5 the name y.",
      "Show the second value, 5."
    ],
    "key": "point",
    "before": "point = (3, 5)\nx, y = ",
    "after": "\nprint(y)",
    "wrong": [
      "3",
      "point[0]"
    ],
    "hint": "Which name holds the whole pair?",
    "tryIt": "Swap the two names on the left and run it again.",
    "out": "5",
    "goal": "Give x and y the two values in the pair."
  },
  {
    "meaning": "A dictionary connects a key to a value, like a name to a score. Look up the key to find its value.",
    "code": "scores = {\"Ava\": 4}\nscores[\"Ava\"] += 1\nprint(scores[\"Ava\"])",
    "steps": [
      "The name Ava points to 4.",
      "Ava earns one more point. Her score becomes 5.",
      "Use the same name to look up and show the new score."
    ],
    "key": "\"Ava\"",
    "before": "scores = {\"Ava\": 4}\nscores[\"Ava\"] += 1\nprint(scores[",
    "after": "])",
    "wrong": [
      "0",
      "4"
    ],
    "hint": "Use the text key from the left of the colon.",
    "tryIt": "Add two points instead of one.",
    "out": "5",
    "goal": "Look up Ava’s updated score of 5."
  },
  {
    "meaning": "A set keeps each distinct item once. The intersection of two sets contains only the items they share.",
    "code": "a = {1, 2, 2}\nb = {2, 3}\nprint(a & b)",
    "steps": [
      "The repeated 2 counts once.",
      "This set also contains 2.",
      "The only shared item is 2, so Python shows {2}."
    ],
    "key": "&",
    "before": "a = {1, 2, 2}\nb = {2, 3}\nprint(a ",
    "after": " b)",
    "wrong": [
      "-",
      "^"
    ],
    "hint": "Pick the sign for items in both sets.",
    "tryIt": "Try a.union(b) to collect every distinct number.",
    "out": "{2}",
    "goal": "Keep only numbers that appear in both sets."
  },
  {
    "meaning": "A built-in function is a tool Python already gives you. You give it values and it does a job, like adding up a list.",
    "code": "marks = [3, 5, 7]\ntotal = sum(marks)\nprint(total)",
    "steps": [
      "Collect the three marks in a list.",
      "Add 3, 5 and 7 to get 15.",
      "Display the total."
    ],
    "key": "sum",
    "before": "marks = [3, 5, 7]\ntotal = ",
    "after": "(marks)\nprint(total)",
    "wrong": [
      "len",
      "max"
    ],
    "hint": "Which tool adds every number in the list?",
    "tryIt": "Try max instead to get the highest mark.",
    "out": "15",
    "goal": "Find the total of the marks."
  },
  {
    "meaning": "A function is a reusable set of instructions. A parameter names the input. return sends the answer back to whoever asked.",
    "code": "def double(n):\n    return n * 2\nanswer = double(4)\nprint(answer)",
    "steps": [
      "Define a function called double. The name n will hold its input.",
      "When called, send back twice the input.",
      "Call the function with 4. Its answer, 8, goes into answer.",
      "Print the saved answer."
    ],
    "key": "return",
    "before": "def double(n):\n    ",
    "after": " n * 2\nanswer = double(4)\nprint(answer)",
    "wrong": [
      "print",
      "pass"
    ],
    "hint": "Which keyword sends a result back to the caller?",
    "tryIt": "Make a function called triple that multiplies by 3.",
    "out": "8",
    "goal": "Send the doubled number back so it can be saved in answer."
  },
  {
    "meaning": "An argument is a value you give a function. A default fills in a value when you leave it out.",
    "code": "def greet(name=\"Sam\"):\n    print(\"Hi\", name)\ngreet()\ngreet(name=\"Mia\")",
    "steps": [
      "Use Sam if nobody supplies a name.",
      "Print Hi followed by the chosen name.",
      "Calling without a name gives Hi Sam.",
      "The named argument replaces the default, so you get Hi Mia."
    ],
    "key": "greet",
    "before": "def greet(name=\"Sam\"):\n    print(\"Hi\", name)\n",
    "after": "()\ngreet(name=\"Mia\")",
    "wrong": [
      "print",
      "input"
    ],
    "hint": "Call the function you just defined without giving a name.",
    "tryIt": "Change the default to your name. Which line changes?",
    "out": "Hi Sam\nHi Mia",
    "goal": "Call your greeting function using its default name."
  },
  {
    "meaning": "Sometimes you don’t know how many values will arrive. A star collects extra positional arguments into a tuple.",
    "code": "def total(*nums):\n    return sum(nums)\nprint(total(2, 3, 4))",
    "steps": [
      "Collect the numbers in nums.",
      "Add the collected numbers and send back the total.",
      "The call supplies three numbers. The answer is 9."
    ],
    "key": "*",
    "before": "def total(",
    "after": "nums):\n    return sum(nums)\nprint(total(2, 3, 4))",
    "wrong": [
      "**",
      "+"
    ],
    "hint": "One symbol here collects any number of positional values.",
    "tryIt": "Add a fourth number to the call.",
    "out": "9",
    "goal": "Let the function accept any number of positional arguments."
  },
  {
    "meaning": "Scope means where a name can be used. A name made inside a function is usually local to that function.",
    "code": "x = 10\ndef show():\n    x = 3\n    print(x)\nshow()\nprint(x)",
    "steps": [
      "The outside x is 10.",
      "Define a function with its own space for names.",
      "Inside the function, a separate x is 3.",
      "This line sees the local x and prints 3 when called.",
      "Run show now. Its local x stays inside.",
      "Outside the function, x is still 10."
    ],
    "key": "show",
    "before": "x = 10\ndef show():\n    x = 3\n    print(x)\n",
    "after": "()\nprint(x)",
    "wrong": [
      "print",
      "type"
    ],
    "hint": "Run the function that prints the local value.",
    "tryIt": "Change the local x to 8 and predict both lines.",
    "out": "3\n10",
    "goal": "Run the function so 3 appears before 10."
  },
  {
    "meaning": "A lambda is a small function written in one line. map applies a function to each item. filter keeps items that pass a test. reduce combines items into one result.",
    "code": "nums = [1, 2, 3]\ndouble = lambda x: x * 2\nprint(list(map(double, nums)))",
    "steps": [
      "Start with three numbers.",
      "Make a small rule that doubles its input.",
      "Apply the rule to each number, then collect [2, 4, 6] in a list."
    ],
    "key": "map",
    "before": "nums = [1, 2, 3]\ndouble = lambda x: x * 2\nprint(list(",
    "after": "(double, nums)))",
    "wrong": [
      "filter",
      "zip"
    ],
    "hint": "Apply the rule to every item and keep each new result.",
    "tryIt": "Change the rule to x + 1.",
    "out": "[2, 4, 6]",
    "goal": "Double every number to get [2, 4, 6]."
  },
  {
    "meaning": "Recursion means a function calls itself with a smaller job. A base case is the easy answer that stops the calls. Factorial multiplies a whole number by every positive number below it.",
    "code": "def fact(n):\n    if n <= 1:\n        return 1\n    return n * fact(n - 1)\nprint(fact(4))",
    "steps": [
      "Name the job fact. It takes a whole number starting at zero or above.",
      "Ask if the number is 0 or 1. These are the two easy cases.",
      "Both have factorial 1. Return it without calling fact again.",
      "For 4, keep the 4 and ask for fact(3). Multiply when the smaller answer comes back.",
      "Start with 4. Python works out 4 × 3 × 2 × 1 and prints 24."
    ],
    "key": "n - 1",
    "before": "def fact(n):\n    if n <= 1:\n        return 1\n    return n * fact(",
    "after": ")\nprint(fact(4))",
    "wrong": [
      "n",
      "n + 1"
    ],
    "hint": "Each new call must move one step closer to 1.",
    "tryIt": "Try fact(5). Predict the answer before running it.",
    "out": "24",
    "goal": "Make the next factorial call one number smaller so fact(4) gives 24."
  },
  {
    "meaning": "A class describes what to keep about something. An object is one example of it. self means the particular object you’re working on.",
    "code": "class Pet:\n    def __init__(self, name):\n        self.name = name\ncat = Pet(\"Luna\")\nprint(cat.name)",
    "steps": [
      "Describe a kind of object called Pet.",
      "When a new pet is created, Python runs this setup method.",
      "Keep the name on this particular pet.",
      "Make one pet named Luna.",
      "Read its name and show Luna."
    ],
    "key": "self",
    "before": "class Pet:\n    def __init__(self, name):\n        ",
    "after": ".name = name\ncat = Pet(\"Luna\")\nprint(cat.name)",
    "wrong": [
      "name",
      "PetName"
    ],
    "hint": "Use the parameter that stands for this pet.",
    "tryIt": "Make a second pet with a different name and print both names.",
    "out": "Luna",
    "goal": "Save the name on the pet you’re creating."
  },
  {
    "meaning": "An instance method is an action that belongs to an object. It receives that object as self, so it can read its own information.",
    "code": "class Dog:\n    def speak(self):\n        return \"Woof\"\ndog = Dog()\nprint(dog.speak())",
    "steps": [
      "Define a kind of object called Dog.",
      "Give each dog a method called speak.",
      "When called, the method returns Woof.",
      "Create a dog.",
      "Call its method and show the result."
    ],
    "key": "speak",
    "before": "class Dog:\n    def speak(self):\n        return \"Woof\"\ndog = Dog()\nprint(dog.",
    "after": "())",
    "wrong": [
      "bark",
      "self"
    ],
    "hint": "Call the method defined on the second line.",
    "tryIt": "Change what the dog says.",
    "out": "Woof",
    "goal": "Ask the dog to produce its sound."
  },
  {
    "meaning": "Inheritance lets a new class use the actions of an existing class. The existing class is called the parent.",
    "code": "class Animal:\n    def eat(self):\n        return \"Yum\"\nclass Cat(Animal):\n    pass\nprint(Cat().eat())",
    "steps": [
      "Define the parent class.",
      "Give every animal an eat method.",
      "That method sends back Yum.",
      "Let Cat inherit the actions of Animal.",
      "Leave the new class empty for now.",
      "A cat can still use eat, so this prints Yum."
    ],
    "key": "Animal",
    "before": "class Animal:\n    def eat(self):\n        return \"Yum\"\nclass Cat(",
    "after": "):\n    pass\nprint(Cat().eat())",
    "wrong": [
      "Cat",
      "object"
    ],
    "hint": "Which class already knows how to eat?",
    "tryIt": "Make a Dog class that also inherits from Animal.",
    "out": "Yum",
    "goal": "Let Cat inherit the eat method."
  },
  {
    "meaning": "Overriding means a child class gives its own version of an inherited action. Different objects can answer the same request in different ways. That’s polymorphism.",
    "code": "class Bird:\n    def sound(self): return \"Chirp\"\nclass Duck(Bird):\n    def sound(self): return \"Quack\"\nprint(Duck().sound())",
    "steps": [
      "Make a parent class.",
      "Its usual sound is Chirp.",
      "A duck is a kind of bird.",
      "Use the same method name to replace the inherited sound.",
      "Python finds the duck’s version first and prints Quack."
    ],
    "key": "sound",
    "before": "class Bird:\n    def sound(self): return \"Chirp\"\nclass Duck(Bird):\n    def ",
    "after": "(self): return \"Quack\"\nprint(Duck().sound())",
    "wrong": [
      "noise",
      "quack"
    ],
    "hint": "Use the parent method’s exact name to replace it.",
    "tryIt": "Change Duck() in the last line to Bird().",
    "out": "Quack",
    "goal": "Replace the bird’s sound so a duck says Quack."
  },
  {
    "meaning": "Encapsulation keeps data and the actions that use it together. A method can give you the answer without making you manage the details.",
    "code": "class Wallet:\n    def __init__(self):\n        self.__coins = 5\n    def balance(self):\n        return self.__coins\nprint(Wallet().balance())",
    "steps": [
      "Describe a wallet.",
      "Set up each new wallet.",
      "Store five coins. Two leading underscores help avoid accidental name clashes. They don’t provide security.",
      "Give the wallet a way to report the amount.",
      "Read the same stored value.",
      "Ask a new wallet for its balance and see 5."
    ],
    "key": "__coins",
    "before": "class Wallet:\n    def __init__(self):\n        self.__coins = 5\n    def balance(self):\n        return self.",
    "after": "\nprint(Wallet().balance())",
    "wrong": [
      "coins",
      "_coins"
    ],
    "hint": "Use exactly the name from the setup line.",
    "tryIt": "Change the starting number of coins.",
    "out": "5",
    "goal": "Return the five coins saved during setup."
  },
  {
    "meaning": "Special methods let a class work with familiar Python tools. For example, __len__ tells len() what to count.",
    "code": "class Pair:\n    def __len__(self):\n        return 2\nprint(len(Pair()))",
    "steps": [
      "Describe an object that represents a pair.",
      "Define the special method Python looks for when you use len().",
      "A pair has two items, so return 2.",
      "Python calls the method and prints 2."
    ],
    "key": "__len__",
    "before": "class Pair:\n    def ",
    "after": "(self):\n        return 2\nprint(len(Pair()))",
    "wrong": [
      "length",
      "__str__"
    ],
    "hint": "The method has two underscores on each side of len.",
    "tryIt": "Make a class called Trio that reports 3.",
    "out": "2",
    "goal": "Make len(Pair()) give 2."
  },
  {
    "meaning": "A file stores information. A mode tells Python what you want to do with it. A with block closes the file for you when the block ends.",
    "code": "with open(\"note.txt\", \"w\") as f:\n    f.write(\"Hello\")\nwith open(\"note.txt\", \"r\") as f:\n    print(f.read())",
    "steps": [
      "Open a temporary file for writing. This mode creates it or clears its old contents.",
      "Write Hello, then close the file when the block ends.",
      "Open the same file again for reading.",
      "Read and display Hello. The file closes again."
    ],
    "key": "\"w\"",
    "before": "with open(\"note.txt\", ",
    "after": ") as f:\n    f.write(\"Hello\")\nwith open(\"note.txt\", \"r\") as f:\n    print(f.read())",
    "wrong": [
      "\"r\"",
      "\"rb\""
    ],
    "hint": "Pick the mode for writing fresh text.",
    "tryIt": "Write your name instead and run it again.",
    "out": "Hello",
    "goal": "Open a fresh text file for writing, even if it doesn’t exist yet."
  },
  {
    "meaning": "Reading a file is like moving a bookmark. Each read starts where the previous read finished.",
    "code": "from io import StringIO\nf = StringIO(\"cat\")\nprint(f.read(1))\nprint(f.read())",
    "steps": [
      "Bring in a tool that behaves like a text file in memory.",
      "Fill the practice file with cat.",
      "Read just one character. You get c.",
      "Read what’s left from the current position. You get at."
    ],
    "key": "1",
    "before": "from io import StringIO\nf = StringIO(\"cat\")\nprint(f.read(",
    "after": "))\nprint(f.read())",
    "wrong": [
      "2",
      "0"
    ],
    "hint": "How many characters do you want for just c?",
    "tryIt": "Read two characters first and predict what remains.",
    "out": "c\nat",
    "goal": "Show c first, then at."
  },
  {
    "meaning": "Pickling packs a Python value into bytes so you can store it and bring it back later. Only unpack data you trust.",
    "code": "import pickle\ndata = pickle.dumps([2, 4])\nprint(pickle.loads(data))",
    "steps": [
      "Bring in Python’s packing tools.",
      "Turn the list into bytes.",
      "Turn those bytes back into a list and display [2, 4]."
    ],
    "key": "loads",
    "before": "import pickle\ndata = pickle.dumps([2, 4])\nprint(pickle.",
    "after": "(data))",
    "wrong": [
      "dumps",
      "load"
    ],
    "hint": "Choose the tool that reads packed bytes directly, without a file.",
    "tryIt": "Add 6 to the original list.",
    "out": "[2, 4]",
    "goal": "Turn the packed bytes back into the original list."
  },
  {
    "meaning": "An exception is a signal that something went wrong. try runs a risky step. except says what to do if a particular problem happens.",
    "code": "try:\n    print(6 / 0)\nexcept ZeroDivisionError:\n    print(\"Cannot divide by zero\")",
    "steps": [
      "Start a step that might fail.",
      "Dividing by zero causes a ZeroDivisionError before print can run.",
      "Catch that specific problem.",
      "Show a helpful message instead of ending with an error."
    ],
    "key": "except",
    "before": "try:\n    print(6 / 0)\n",
    "after": " ZeroDivisionError:\n    print(\"Cannot divide by zero\")",
    "wrong": [
      "else",
      "finally"
    ],
    "hint": "Which keyword catches a particular error?",
    "tryIt": "Divide by 2 and see which print runs.",
    "out": "Cannot divide by zero",
    "goal": "Catch the division problem and print a helpful message."
  },
  {
    "meaning": "You can give a problem your own name. raise signals the problem, and except can catch it.",
    "code": "class TooSmall(Exception):\n    pass\ntry:\n    raise TooSmall(\"Need more\")\nexcept TooSmall as problem:\n    print(problem)",
    "steps": [
      "Define a new kind of error called TooSmall.",
      "No extra instructions are needed for this class.",
      "Start the part that might fail.",
      "Signal the new error with a short message.",
      "Catch it under the name problem.",
      "Show the message Need more."
    ],
    "key": "raise",
    "before": "class TooSmall(Exception):\n    pass\ntry:\n    ",
    "after": " TooSmall(\"Need more\")\nexcept TooSmall as problem:\n    print(problem)",
    "wrong": [
      "return",
      "yield"
    ],
    "hint": "Which keyword deliberately signals an error?",
    "tryIt": "Change the message inside TooSmall.",
    "out": "Need more",
    "goal": "Signal the custom error so that the handler runs."
  },
  {
    "meaning": "A regular expression is a search pattern. Here, [0-9] means one digit and + means one or more together.",
    "code": "import re\ntext = \"A12 B5\"\nprint(re.findall(\"[0-9]+\", text))",
    "steps": [
      "Bring in the pattern tools.",
      "Start with text that contains two groups of digits.",
      "Find every group. The result is ['12', '5'] because matches are text."
    ],
    "key": "findall",
    "before": "import re\ntext = \"A12 B5\"\nprint(re.",
    "after": "(\"[0-9]+\", text))",
    "wrong": [
      "search",
      "match"
    ],
    "hint": "Choose the method that returns every match in a list.",
    "tryIt": "Remove + and see how the digits split up.",
    "out": "['12', '5']",
    "goal": "Collect both groups of digits as a list."
  },
  {
    "meaning": "Web scraping means collecting information from a page. A group in a pattern marks the part you want to keep. This example uses one simple tag. Real pages often need an HTML parser.",
    "code": "import re\npage = \"<b>Hi</b>\"\npattern = \"<b>(.*?)</b>\"\nprint(re.findall(pattern, page))",
    "steps": [
      "Bring in the search tools.",
      "Use a tiny piece of a page as our practice text.",
      "The parentheses capture the shortest piece of text between the two tags.",
      "Pass the pattern first and the page second. The result is ['Hi']."
    ],
    "key": "pattern",
    "before": "import re\npage = \"<b>Hi</b>\"\npattern = \"<b>(.*?)</b>\"\nprint(re.findall(",
    "after": ", page))",
    "wrong": [
      "page",
      "\"<b>\""
    ],
    "hint": "Use the rule that captures the text between both tags.",
    "tryIt": "Add another pair of bold tags containing your name to the page string.",
    "out": "['Hi']",
    "goal": "Pick the search rule that extracts Hi without the tags."
  }
];
