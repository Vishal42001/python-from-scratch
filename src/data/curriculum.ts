import { advancedCourseModules, advancedLessons } from './advancedCurriculum'
import { lessonEnhancements } from './lessonEnhancements'

export type LessonCheckpoint = {
  prompt: string
  starter: string
  solution: string
  expectedOutput: string
  reasoning: string
  hints: string[]
  validationCode?: string
}

export type LessonEnhancement = {
  prerequisites?: string[]
  walkthrough: string[]
  mistake: { title: string; code: string; explanation: string }
  deeper: string[]
  prediction: { question: string; options: string[]; answer: number; explanation: string }
  checkpoint: LessonCheckpoint
}

export type Lesson = {
  id: string
  title: string
  moduleId: string
  summary: string
  duration: number
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  paragraphs: string[]
  code: string
  output?: string
  keyPoints: string[]
  runnable?: boolean
  setup?: string
  prerequisites?: string[]
  walkthrough?: string[]
  mistake?: LessonEnhancement['mistake']
  deeper?: string[]
  prediction?: LessonEnhancement['prediction']
  checkpoint?: LessonCheckpoint
}

export type CourseModule = {
  id: string
  title: string
  shortTitle: string
  description: string
  level: 'Beginner' | 'Intermediate' | 'Advanced'
}

const baseCourseModules: CourseModule[] = [
  {
    id: 'first-steps',
    title: 'First steps in Python',
    shortTitle: 'First steps',
    description: 'Set up Python and learn the words, values, and rules that make a program work.',
    level: 'Beginner',
  },
  {
    id: 'collections',
    title: 'Collections and data',
    shortTitle: 'Collections',
    description: 'Store, organize, update, and retrieve groups of values with confidence.',
    level: 'Beginner',
  },
  {
    id: 'control-flow',
    title: 'Decisions, loops, and functions',
    shortTitle: 'Control flow',
    description: 'Make programs respond, repeat work, and stay organized as they grow.',
    level: 'Beginner',
  },
  {
    id: 'objects-modules',
    title: 'Objects and reusable code',
    shortTitle: 'Objects & modules',
    description: 'Model real things, reuse code, and understand Python’s object-oriented tools.',
    level: 'Intermediate',
  },
  {
    id: 'everyday-python',
    title: 'Everyday Python',
    shortTitle: 'Everyday Python',
    description: 'Work with dates, JSON, patterns, errors, input, and files.',
    level: 'Intermediate',
  },
  {
    id: 'data-databases',
    title: 'Data libraries and databases',
    shortTitle: 'Data & databases',
    description: 'Explore popular tools for analysis, visualization, science, and persistent data.',
    level: 'Advanced',
  },
  {
    id: 'django',
    title: 'Web applications with Django',
    shortTitle: 'Django',
    description: 'Connect URLs, views, templates, and models to build a small web application.',
    level: 'Advanced',
  },
]

const baseLessons: Lesson[] = [
  {
    id: 'introduction', title: 'Python introduction', moduleId: 'first-steps', duration: 4, level: 'Beginner',
    summary: 'Meet Python and see what you can build with it.',
    paragraphs: [
      'Python is a general-purpose programming language known for readable syntax. You can use it for websites, automation, data analysis, science, artificial intelligence, and small everyday tools.',
      'A Python program is a sequence of instructions. The print function displays a value, making it a useful first instruction and a helpful debugging tool later.',
    ],
    code: 'print("Hello, Python!")\nprint("I am learning one step at a time.")',
    output: 'Hello, Python!\nI am learning one step at a time.',
    keyPoints: ['Python code is usually saved in .py files.', 'print() sends a value to the output.', 'You do not need prior programming experience for this path.'],
  },
  {
    id: 'getting-started', title: 'Installation and setup', moduleId: 'first-steps', duration: 6, level: 'Beginner',
    summary: 'Install Python, run a file, and check your version.',
    paragraphs: [
      'Download the current stable Python release from python.org and enable the option to add Python to your PATH during installation. On macOS or Linux, Python may already be available.',
      'Create a file named main.py, add your code, then run python main.py in a terminal. If that command is unavailable, try python3 main.py. You can practise in this app without installing anything first.',
    ],
    code: 'import sys\n\nprint("Python is ready")\nprint(sys.version.split()[0])',
    output: 'Python is ready\n3.x.x',
    keyPoints: ['Download Python only from python.org or a trusted package manager.', 'An editor such as VS Code can make writing files easier.', 'The practice editor here runs standard Python in your browser.'],
    setup: 'Official download: https://www.python.org/downloads/',
  },
  {
    id: 'syntax', title: 'Syntax and indentation', moduleId: 'first-steps', duration: 5, level: 'Beginner',
    summary: 'Learn how Python uses spacing to group instructions.',
    paragraphs: [
      'Syntax is the set of rules that makes code valid. Python reads statements from top to bottom and uses indentation—normally four spaces—to show which statements belong inside a block.',
      'Unlike many languages, Python does not require semicolons or curly braces for ordinary statements and blocks. A colon introduces blocks such as if statements, loops, and functions.',
    ],
    code: 'name = "Asha"\n\nif name:\n    print("Welcome,")\n    print(name)\n\nprint("Done")',
    output: 'Welcome,\nAsha\nDone',
    keyPoints: ['Use four spaces for each indentation level.', 'Do not mix tabs and spaces in the same block.', 'A colon starts an indented block.'],
  },
  {
    id: 'comments', title: 'Comments', moduleId: 'first-steps', duration: 3, level: 'Beginner',
    summary: 'Leave useful notes without changing what the program does.',
    paragraphs: [
      'A comment starts with # and continues to the end of the line. Python ignores it, so comments can explain why code exists or temporarily disable an instruction.',
      'Prefer clear variable names over obvious comments. The most useful comments explain intent, assumptions, or a reason that is not clear from the code itself.',
    ],
    code: '# Calculate the price after a discount\nprice = 80\n# price = 100  # Uncomment to test the original price\nprint(price)',
    output: '80',
    keyPoints: ['Start a single-line comment with #.', 'Keep comments accurate when code changes.', 'Explain why, not merely what the code already says.'],
  },
  {
    id: 'variables', title: 'Variables and naming', moduleId: 'first-steps', duration: 6, level: 'Beginner',
    summary: 'Store values with clear names and update them when needed.',
    paragraphs: [
      'A variable connects a name to a value. Assignment uses =. Python chooses the value’s type automatically, and you can reassign the name later.',
      'Use lowercase words separated by underscores, such as total_price. Names are case-sensitive and should describe the value they hold.',
    ],
    code: 'city = "Delhi"\ntemperature = 31\n\nprint(city)\nprint(temperature)\n\ntemperature = 29\nprint("Updated:", temperature)',
    output: 'Delhi\n31\nUpdated: 29',
    keyPoints: ['Assignment uses =; comparison uses ==.', 'Use descriptive snake_case names.', 'Multiple assignment is possible: x, y = 1, 2.'],
  },
  {
    id: 'data-types', title: 'Data types', moduleId: 'first-steps', duration: 6, level: 'Beginner',
    summary: 'Recognize the kinds of values Python programs use.',
    paragraphs: [
      'Every value has a type. Common types include str for text, int and float for numbers, bool for true or false, and list, tuple, set, and dict for collections.',
      'The type function reports a value’s type. Knowing the type helps you predict which operations and methods are available.',
    ],
    code: 'values = ["Python", 42, 3.14, True, [1, 2]]\n\nfor value in values:\n    print(value, "->", type(value).__name__)',
    output: 'Python -> str\n42 -> int\n3.14 -> float\nTrue -> bool\n[1, 2] -> list',
    keyPoints: ['Text uses quotes; numbers do not.', 'Use type(value) to inspect a type.', 'None represents the absence of a value.'],
  },
  {
    id: 'numbers', title: 'Numbers', moduleId: 'first-steps', duration: 6, level: 'Beginner',
    summary: 'Work with integers, decimals, and numerical operations.',
    paragraphs: [
      'Integers are whole numbers, while floats store decimal values. Python supports addition, subtraction, multiplication, division, floor division, remainders, and exponentiation.',
      'The round function rounds a float to a chosen number of digits. For financial calculations that need exact decimal behavior, consider the standard decimal module.',
    ],
    code: 'items = 7\nprice = 12.5\n\ntotal = items * price\nprint("Total:", total)\nprint("Average:", round(total / 3, 2))\nprint("Remainder:", items % 3)',
    output: 'Total: 87.5\nAverage: 29.17\nRemainder: 1',
    keyPoints: ['/ produces a float; // discards the fractional part.', '% returns the remainder.', '** raises a number to a power.'],
  },
  {
    id: 'casting', title: 'Casting and conversion', moduleId: 'first-steps', duration: 5, level: 'Beginner',
    summary: 'Convert compatible values from one type to another.',
    paragraphs: [
      'Casting converts a value using constructors such as int(), float(), and str(). This is especially useful when numeric input arrives as text.',
      'Not every conversion is valid. For example, int("12") works, but int("twelve") raises a ValueError. Converting a float to int discards its fractional part.',
    ],
    code: 'age_text = "18"\nage = int(age_text)\n\nprint(age + 1)\nprint(float("3.5"))\nprint("Next age: " + str(age + 1))',
    output: '19\n3.5\nNext age: 19',
    keyPoints: ['Use int() for whole-number text.', 'Use str() before joining text with a number.', 'Invalid conversions raise an exception.'],
  },
  {
    id: 'strings', title: 'Strings and slicing', moduleId: 'first-steps', duration: 8, level: 'Beginner',
    summary: 'Read, combine, slice, and transform text.',
    paragraphs: [
      'Strings are immutable sequences of characters. Access a character with an index, starting at zero, or take a slice with start:stop. The stop index is not included.',
      'String methods return new strings rather than changing the original. Concatenation joins strings with +, while multiplication repeats a string.',
    ],
    code: 'language = "python"\n\nprint(language.upper())\nprint(language[0])\nprint(language[1:4])\nprint(language.capitalize() + " " * 3 + "rocks")',
    output: 'PYTHON\np\nyth\nPython   rocks',
    keyPoints: ['Indexes begin at 0; negative indexes count from the end.', 'Slices use text[start:stop:step].', 'Methods such as upper() return a new string.'],
  },
  {
    id: 'booleans', title: 'Booleans and truthiness', moduleId: 'first-steps', duration: 5, level: 'Beginner',
    summary: 'Represent decisions with True, False, and truthy values.',
    paragraphs: [
      'A bool has two values: True and False. Comparisons produce booleans, which are commonly used in conditions.',
      'Python also treats values as truthy or falsy. Empty strings, zero, empty collections, and None are falsy; most other values are truthy.',
    ],
    code: 'is_member = True\nscore = 75\n\nprint(is_member)\nprint(score >= 60)\nprint(bool(""))\nprint(bool("ready"))',
    output: 'True\nTrue\nFalse\nTrue',
    keyPoints: ['Capitalize True and False.', 'Comparisons return a bool.', 'Use bool(value) to inspect truthiness.'],
  },
  {
    id: 'operators', title: 'Operators', moduleId: 'first-steps', duration: 8, level: 'Beginner',
    summary: 'Compare values and combine conditions clearly.',
    paragraphs: [
      'Arithmetic operators calculate values, comparison operators compare them, and logical operators—and, or, not—combine conditions. Assignment operators such as += update an existing variable.',
      'Membership tests use in and not in. Equality with == compares values, while is checks object identity and is most commonly used with None.',
    ],
    code: 'age = 20\nhas_ticket = True\n\ncan_enter = age >= 18 and has_ticket\nprint("Can enter:", can_enter)\nprint("Languages:", "py" in "python")\n\nage += 1\nprint("Next year:", age)',
    output: 'Can enter: True\nLanguages: True\nNext year: 21',
    keyPoints: ['Use and when every condition must be true.', 'Use or when at least one condition must be true.', 'Prefer value is None over value == None.'],
  },
  {
    id: 'lists', title: 'Lists', moduleId: 'collections', duration: 8, level: 'Beginner',
    summary: 'Keep an ordered, changeable collection of values.',
    paragraphs: [
      'A list stores values in order and allows duplicates. Create one with square brackets, access items by index, and change it with methods such as append, insert, remove, and pop.',
      'Slicing returns a new list. Because assignment copies only the reference, use list.copy() or slicing when you need an independent shallow copy.',
    ],
    code: 'tools = ["editor", "terminal"]\ntools.append("browser")\ntools.insert(1, "Python")\n\nprint(tools)\nprint("First:", tools[0])\nprint("Last two:", tools[-2:])\n\nremoved = tools.pop()\nprint("Removed:", removed)',
    output: "['editor', 'Python', 'terminal', 'browser']\nFirst: editor\nLast two: ['terminal', 'browser']\nRemoved: browser",
    keyPoints: ['Lists are ordered and mutable.', 'append() adds one item to the end.', 'len(list) returns the number of items.'],
  },
  {
    id: 'tuples', title: 'Tuples', moduleId: 'collections', duration: 5, level: 'Beginner',
    summary: 'Store an ordered collection that should not change.',
    paragraphs: [
      'Tuples use parentheses and are ordered like lists, but they are immutable. They are useful for fixed records such as coordinates or RGB colors.',
      'Tuple unpacking assigns several values at once. A one-item tuple needs a trailing comma, as in (42,).',
    ],
    code: 'point = (12, 8)\nx, y = point\n\nprint("X:", x)\nprint("Y:", y)\nprint("Length:", len(point))',
    output: 'X: 12\nY: 8\nLength: 2',
    keyPoints: ['Tuples are ordered and immutable.', 'Unpack values with matching variable names.', 'Use a trailing comma for a one-item tuple.'],
  },
  {
    id: 'sets', title: 'Sets', moduleId: 'collections', duration: 6, level: 'Beginner',
    summary: 'Store unique values and compare groups efficiently.',
    paragraphs: [
      'A set is an unordered collection with no duplicate values. Sets support membership tests and mathematical operations such as union, intersection, and difference.',
      'Use set() to create an empty set; {} creates an empty dictionary instead. Set items must be hashable, so lists cannot be set members.',
    ],
    code: 'morning = {"Mina", "Ravi", "Zoe"}\nevening = {"Zoe", "Noah"}\n\nprint("Both:", morning & evening)\nprint("Everyone:", morning | evening)\nprint("Morning only:", morning - evening)',
    output: "Both: {'Zoe'}\nEveryone: {'Mina', 'Ravi', 'Zoe', 'Noah'}\nMorning only: {'Mina', 'Ravi'}",
    keyPoints: ['Sets automatically remove duplicates.', 'Set output order is not guaranteed.', 'Use & for intersection and | for union.'],
  },
  {
    id: 'dictionaries', title: 'Dictionaries', moduleId: 'collections', duration: 8, level: 'Beginner',
    summary: 'Connect meaningful keys to values.',
    paragraphs: [
      'A dictionary stores key–value pairs. It is a good fit for structured records, lookups by name, and JSON-like data. Keys must be unique and hashable.',
      'Access a known key with square brackets or use get() when a missing key should produce None or a default instead of an error.',
    ],
    code: 'profile = {"name": "Sam", "level": 2}\nprofile["level"] = 3\nprofile["theme"] = "light"\n\nprint(profile["name"])\nprint(profile.get("city", "Not set"))\n\nfor key, value in profile.items():\n    print(key, value)',
    output: 'Sam\nNot set\nname Sam\nlevel 3\ntheme light',
    keyPoints: ['Dictionaries store key–value pairs.', 'Assignment adds or replaces a key.', 'Use get() for optional keys.'],
  },
  {
    id: 'arrays', title: 'Arrays and sequence choices', moduleId: 'collections', duration: 5, level: 'Beginner',
    summary: 'Understand when a list, array, or NumPy array fits best.',
    paragraphs: [
      'Python lists can hold mixed value types and are the usual choice for general sequences. The standard array module stores compact numeric values of one type.',
      'NumPy arrays are designed for fast numerical computation across large datasets. They are separate from lists and require the NumPy package.',
    ],
    code: 'from array import array\n\nscores = array("i", [72, 85, 90])\nscores.append(88)\n\nprint(scores)\nprint(scores.typecode)\nprint(list(scores))',
    output: "array('i', [72, 85, 90, 88])\ni\n[72, 85, 90, 88]",
    keyPoints: ['Use lists for general-purpose sequences.', 'array() needs a type code and values of that type.', 'Use NumPy for vectorized numerical work.'],
  },
  {
    id: 'if-else', title: 'If, elif, and else', moduleId: 'control-flow', duration: 6, level: 'Beginner',
    summary: 'Choose which instructions should run.',
    paragraphs: [
      'An if statement runs its block when a condition is true. Add elif branches for other conditions and an optional else branch when none match.',
      'Python checks branches from top to bottom and runs only the first matching branch, so order matters.',
    ],
    code: 'score = 78\n\nif score >= 90:\n    grade = "A"\nelif score >= 70:\n    grade = "B"\nelse:\n    grade = "Keep practising"\n\nprint(grade)',
    output: 'B',
    keyPoints: ['Every branch needs consistent indentation.', 'elif means “otherwise, check this condition.”', 'Put more specific conditions before general ones.'],
  },
  {
    id: 'match', title: 'Match statements', moduleId: 'control-flow', duration: 5, level: 'Intermediate',
    summary: 'Match a value against several readable patterns.',
    paragraphs: [
      'The match statement, available in Python 3.10 and later, compares a subject against case patterns. It can be clearer than a long chain of equality checks.',
      'The underscore pattern is a wildcard and acts like a default branch. Match can also destructure sequences and mappings for more advanced patterns.',
    ],
    code: 'command = "save"\n\nmatch command:\n    case "save":\n        print("Saving your work")\n    case "open":\n        print("Opening a file")\n    case _:\n        print("Unknown command")',
    output: 'Saving your work',
    keyPoints: ['Match requires Python 3.10+.', 'case _ matches anything not matched earlier.', 'Each case runs at most once.'],
  },
  {
    id: 'while-loops', title: 'While loops', moduleId: 'control-flow', duration: 6, level: 'Beginner',
    summary: 'Repeat instructions while a condition remains true.',
    paragraphs: [
      'A while loop checks its condition before each repetition. The loop body must eventually change something that makes the condition false, unless an intentional infinite loop has another exit.',
      'Use break to leave immediately and continue to skip to the next iteration. A for loop is usually clearer when iterating over a known collection.',
    ],
    code: 'count = 3\n\nwhile count > 0:\n    print(count)\n    count -= 1\n\nprint("Go!")',
    output: '3\n2\n1\nGo!',
    keyPoints: ['The condition is checked before each iteration.', 'Update loop state to avoid an endless loop.', 'break exits the nearest loop.'],
  },
  {
    id: 'for-loops', title: 'For loops and range', moduleId: 'control-flow', duration: 7, level: 'Beginner',
    summary: 'Visit each item in a sequence or range.',
    paragraphs: [
      'A for loop iterates directly over items in a list, string, dictionary, or other iterable. The range function generates integer sequences and excludes its stop value.',
      'Use enumerate when you need both an index and a value. This is usually clearer than manually managing a counter.',
    ],
    code: 'for number in range(1, 4):\n    print("Step", number)\n\nfor index, letter in enumerate("Py", start=1):\n    print(index, letter)',
    output: 'Step 1\nStep 2\nStep 3\n1 P\n2 y',
    keyPoints: ['range(stop) starts at zero.', 'range(start, stop) excludes stop.', 'enumerate() supplies indexes and values.'],
  },
  {
    id: 'functions', title: 'Functions', moduleId: 'control-flow', duration: 9, level: 'Beginner',
    summary: 'Package instructions behind a reusable name.',
    paragraphs: [
      'Define a function with def, give it parameters, and optionally return a value. Arguments supply the actual values when the function is called.',
      'Default parameters make arguments optional, and keyword arguments make calls more readable. A function without an explicit return value returns None.',
    ],
    code: 'def greet(name, punctuation="!"):\n    return "Hello, " + name + punctuation\n\nmessage = greet("Ari")\nprint(message)\nprint(greet(name="Sam", punctuation="."))',
    output: 'Hello, Ari!\nHello, Sam.',
    keyPoints: ['Define with def and call with parentheses.', 'return sends a value back to the caller.', 'Docstrings explain a function’s purpose.'],
  },
  {
    id: 'lambda', title: 'Lambda expressions', moduleId: 'control-flow', duration: 4, level: 'Intermediate',
    summary: 'Create a tiny anonymous function for short operations.',
    paragraphs: [
      'A lambda expression creates a small function without a def statement. It accepts arguments and evaluates one expression, returning the result automatically.',
      'Lambdas are often passed to sorted() or similar functions as a key. If the logic needs a name, documentation, or several steps, use def instead.',
    ],
    code: 'words = ["kiwi", "fig", "banana"]\n\nby_length = sorted(words, key=lambda word: len(word))\nprint(by_length)\n\ndouble = lambda number: number * 2\nprint(double(6))',
    output: "['fig', 'kiwi', 'banana']\n12",
    keyPoints: ['Lambda syntax is lambda arguments: expression.', 'A lambda contains only one expression.', 'Prefer def for complex or reusable logic.'],
  },
  {
    id: 'scope', title: 'Scope and namespaces', moduleId: 'control-flow', duration: 6, level: 'Intermediate',
    summary: 'Understand where a variable name can be used.',
    paragraphs: [
      'Variables created inside a function are local to that function. Variables created at the top level of a file are global to that module.',
      'Reading a global value inside a function is allowed, but assigning to the same name creates a local variable unless you declare otherwise. Passing values through parameters and returns usually makes code easier to reason about.',
    ],
    code: 'message = "outside"\n\ndef show_message():\n    message = "inside"\n    print(message)\n\nshow_message()\nprint(message)',
    output: 'inside\noutside',
    keyPoints: ['Local variables exist only during their function call.', 'Prefer parameters over changing global state.', 'A function’s local assignment does not replace a global name.'],
  },
  {
    id: 'classes', title: 'Classes and objects', moduleId: 'objects-modules', duration: 9, level: 'Intermediate',
    summary: 'Bundle related data and behavior into your own types.',
    paragraphs: [
      'A class defines the structure and behavior of objects. The __init__ method initializes a new instance, and self refers to the instance receiving a method call.',
      'Attributes hold an object’s data, while methods define its actions. Create instances by calling the class like a function.',
    ],
    code: 'class Learner:\n    def __init__(self, name):\n        self.name = name\n        self.lessons_done = 0\n\n    def complete_lesson(self):\n        self.lessons_done += 1\n\nlearner = Learner("Nia")\nlearner.complete_lesson()\nprint(learner.name, learner.lessons_done)',
    output: 'Nia 1',
    keyPoints: ['A class is a blueprint; an object is an instance.', '__init__ runs when an instance is created.', 'self.name belongs to a particular instance.'],
  },
  {
    id: 'inheritance', title: 'Inheritance', moduleId: 'objects-modules', duration: 7, level: 'Intermediate',
    summary: 'Reuse and specialize behavior through a class hierarchy.',
    paragraphs: [
      'A child class inherits attributes and methods from a parent class. It can add new behavior or override a method to specialize existing behavior.',
      'The super() function lets a child method call its parent implementation. Favor composition when a simple “has a” relationship describes your model better than “is a.”',
    ],
    code: 'class Animal:\n    def speak(self):\n        return "Some sound"\n\nclass Dog(Animal):\n    def speak(self):\n        return "Woof"\n\npet = Dog()\nprint(pet.speak())\nprint(isinstance(pet, Animal))',
    output: 'Woof\nTrue',
    keyPoints: ['Put shared behavior in a parent class.', 'A child can override an inherited method.', 'super() accesses the parent implementation.'],
  },
  {
    id: 'polymorphism', title: 'Polymorphism', moduleId: 'objects-modules', duration: 6, level: 'Intermediate',
    summary: 'Use different objects through one shared interface.',
    paragraphs: [
      'Polymorphism means different objects can respond to the same method name in their own way. Code can call that method without knowing each object’s exact class.',
      'Python uses dynamic typing, so inheritance is not required. Separate classes can work together if they provide the method the caller expects.',
    ],
    code: 'class TextFile:\n    def open(self):\n        return "Opening text"\n\nclass ImageFile:\n    def open(self):\n        return "Opening image"\n\nfiles = [TextFile(), ImageFile()]\nfor file in files:\n    print(file.open())',
    output: 'Opening text\nOpening image',
    keyPoints: ['The caller depends on behavior, not a concrete class.', 'Each object supplies its own method implementation.', 'Duck typing allows unrelated classes to share an interface.'],
  },
  {
    id: 'iterators', title: 'Iterators and generators', moduleId: 'objects-modules', duration: 8, level: 'Advanced',
    summary: 'Produce values one at a time instead of all at once.',
    paragraphs: [
      'An iterable can supply an iterator, and an iterator produces values through next(). For loops perform this work automatically.',
      'A generator function uses yield to produce a sequence lazily. This is memory-efficient for large sequences because values are created only when requested.',
    ],
    code: 'def countdown(start):\n    while start > 0:\n        yield start\n        start -= 1\n\nnumbers = countdown(3)\nprint(next(numbers))\nprint(list(numbers))',
    output: '3\n[2, 1]',
    keyPoints: ['iter() creates an iterator from an iterable.', 'next() requests the next value.', 'yield pauses a generator and preserves its state.'],
  },
  {
    id: 'modules', title: 'Modules', moduleId: 'objects-modules', duration: 6, level: 'Intermediate',
    summary: 'Split code across files and import what you need.',
    paragraphs: [
      'A module is a Python file whose functions, classes, and variables can be imported elsewhere. Python also includes a large standard library of ready-made modules.',
      'Use import module to keep the module namespace visible, or from module import name for direct access. Aliases can shorten long module names.',
    ],
    code: 'import math\nfrom random import choice\n\nprint(math.sqrt(81))\nprint(choice(["red", "green", "blue"]))',
    output: '9.0\nOne of: red, green, blue',
    keyPoints: ['Save reusable code in a .py module.', 'Use import to access its public names.', 'The standard library needs no separate installation.'],
  },
  {
    id: 'pip', title: 'Packages and pip', moduleId: 'objects-modules', duration: 6, level: 'Intermediate',
    summary: 'Install and manage third-party Python libraries.',
    paragraphs: [
      'pip installs packages from the Python Package Index. A package extends Python with tools that are not part of the standard library, such as requests, NumPy, or Django.',
      'Install packages inside a project’s virtual environment. Record dependencies in a requirements file so another person can recreate the environment.',
    ],
    code: '# Run these commands in your terminal, not inside Python:\n# python -m pip install requests\n# python -m pip freeze > requirements.txt\n\nprint("Use python -m pip for a specific Python installation")',
    output: 'Use python -m pip for a specific Python installation',
    keyPoints: ['Use python -m pip to target the intended interpreter.', 'Install third-party packages in a virtual environment.', 'A requirements file records project dependencies.'],
    setup: 'Package index: https://pypi.org/',
  },
  {
    id: 'virtual-environments', title: 'Virtual environments', moduleId: 'objects-modules', duration: 6, level: 'Intermediate',
    summary: 'Keep each project’s packages separate and reproducible.',
    paragraphs: [
      'A virtual environment gives a project its own Python interpreter and installed packages. This prevents one project’s dependency versions from changing another project’s setup.',
      'Create one with python -m venv .venv, activate it using the command for your operating system, then install packages. Do not commit the environment folder to source control.',
    ],
    code: '# Terminal commands:\n# python -m venv .venv\n# Windows: .venv\\Scripts\\activate\n# macOS/Linux: source .venv/bin/activate\n\nprint("One project, one isolated environment")',
    output: 'One project, one isolated environment',
    keyPoints: ['Create environments with the venv module.', 'Activate before installing project packages.', 'Use deactivate when you finish.'],
  },
  {
    id: 'dates', title: 'Dates and times', moduleId: 'everyday-python', duration: 6, level: 'Intermediate',
    summary: 'Create, inspect, and format date values.',
    paragraphs: [
      'The datetime module supplies date, time, and datetime types. Use datetime.now() for local time and prefer timezone-aware values when an application crosses regions.',
      'The strftime method formats a date for people, while ISO formats are safer for storage and exchange between systems.',
    ],
    code: 'from datetime import date\n\nday = date(2026, 12, 20)\nprint(day)\nprint(day.strftime("%d %B %Y"))\nprint("Weekday:", day.strftime("%A"))',
    output: '2026-12-20\n20 December 2026\nWeekday: Sunday',
    keyPoints: ['Import date or datetime from datetime.', 'Use ISO format for stored dates.', 'Formatting codes begin with %.'],
  },
  {
    id: 'math', title: 'Math tools', moduleId: 'everyday-python', duration: 4, level: 'Beginner',
    summary: 'Use built-in functions and the math module for calculations.',
    paragraphs: [
      'Python includes min, max, abs, round, and sum for common calculations. The math module adds square roots, logarithms, trigonometry, and constants.',
      'Check whether a function expects radians or degrees. math.radians and math.degrees convert between them.',
    ],
    code: 'import math\n\nscores = [62, 81, 74]\nprint(min(scores), max(scores), sum(scores))\nprint(math.sqrt(144))\nprint(round(math.pi, 3))',
    output: '62 81 217\n12.0\n3.142',
    keyPoints: ['Built-ins handle simple aggregate calculations.', 'math.pi and math.e provide constants.', 'math.sqrt() returns a float.'],
  },
  {
    id: 'json', title: 'JSON', moduleId: 'everyday-python', duration: 7, level: 'Intermediate',
    summary: 'Convert between Python data and JSON text.',
    paragraphs: [
      'JSON is a common text format for exchanging structured data. The json module converts Python dictionaries and lists to JSON with dumps(), and parses JSON with loads().',
      'JSON object keys are strings, and JSON supports a smaller set of value types than Python. Use dump() and load() with file objects when reading or writing files.',
    ],
    code: 'import json\n\nprofile = {"name": "Maya", "skills": ["Python", "SQL"]}\ntext = json.dumps(profile)\nprint(text)\n\nrestored = json.loads(text)\nprint(restored["skills"][0])',
    output: '{"name": "Maya", "skills": ["Python", "SQL"]}\nPython',
    keyPoints: ['dumps() serializes to a string.', 'loads() parses a JSON string.', 'Use indent=2 in dumps() for readable output.'],
  },
  {
    id: 'regex', title: 'Regular expressions', moduleId: 'everyday-python', duration: 8, level: 'Advanced',
    summary: 'Search text with precise, reusable patterns.',
    paragraphs: [
      'The re module searches text using regular-expression patterns. Use re.search to find the first match, re.findall for all matches, and re.sub for replacement.',
      'Raw strings, written with an r prefix, reduce confusion with backslashes. Keep patterns readable and add a comment when the expression is not obvious.',
    ],
    code: 'import re\n\nmessage = "Order 42 and order 57"\nnumbers = re.findall(r"\\d+", message)\nprint(numbers)\nprint(re.sub(r"\\d+", "#", message))',
    output: "['42', '57']\nOrder # and order #",
    keyPoints: ['\\d matches a digit; + means one or more.', 'Use raw strings for patterns.', 'Test patterns against valid and invalid examples.'],
  },
  {
    id: 'errors', title: 'Exceptions and error handling', moduleId: 'everyday-python', duration: 8, level: 'Intermediate',
    summary: 'Handle expected failures without hiding programming mistakes.',
    paragraphs: [
      'Put code that might fail in a try block and handle a specific exception with except. Optional else code runs when no exception occurs, and finally always runs.',
      'Catch the narrowest useful exception, such as ValueError or FileNotFoundError. A broad except Exception can hide unrelated bugs and make diagnosis harder.',
    ],
    code: 'text = "not-a-number"\n\ntry:\n    value = int(text)\nexcept ValueError:\n    print("Please enter a whole number")\nelse:\n    print("Value:", value)\nfinally:\n    print("Check finished")',
    output: 'Please enter a whole number\nCheck finished',
    keyPoints: ['Handle specific exceptions.', 'Use else for work that depends on success.', 'raise creates an exception when a rule is violated.'],
  },
  {
    id: 'string-formatting', title: 'String formatting', moduleId: 'everyday-python', duration: 5, level: 'Beginner',
    summary: 'Place values inside text with readable f-strings.',
    paragraphs: [
      'An f-string starts with f before its quotes and evaluates expressions inside curly braces. It is usually the clearest way to combine text and values.',
      'Format specifications control details such as decimal places, alignment, and thousands separators. They follow a colon inside the expression braces.',
    ],
    code: 'name = "Ravi"\nscore = 87.456\n\nprint(f"Name: {name}")\nprint(f"Score: {score:.1f}%")\nprint(f"Next year: {2026 + 1}")',
    output: 'Name: Ravi\nScore: 87.5%\nNext year: 2027',
    keyPoints: ['Prefix a string with f to interpolate values.', 'Use :.2f for two decimal places.', 'Expressions inside braces are evaluated.'],
  },
  {
    id: 'user-input', title: 'User input', moduleId: 'everyday-python', duration: 5, level: 'Beginner',
    summary: 'Read text from a user and validate it before use.',
    paragraphs: [
      'The input function displays an optional prompt and returns the user’s response as a string. Convert it when you need a number or another type.',
      'Interactive input is best tested in a local terminal. The example below uses a variable to demonstrate the conversion without waiting for input in the browser.',
    ],
    code: '# In a local program, use: response = input("Age: ")\nresponse = "21"\n\ntry:\n    age = int(response)\n    print(f"You are {age} years old")\nexcept ValueError:\n    print("Age must be a whole number")',
    output: 'You are 21 years old',
    keyPoints: ['input() always returns a string.', 'Convert numeric input with int() or float().', 'Validate input before relying on it.'],
    runnable: false,
  },
  {
    id: 'file-read', title: 'Open and read files', moduleId: 'everyday-python', duration: 6, level: 'Intermediate',
    summary: 'Read text safely using context managers.',
    paragraphs: [
      'The open function returns a file object. A with statement closes the file automatically, even when reading fails. Common modes include r for reading and w for writing.',
      'Use read() for the whole file, readline() for one line, or iterate over the file to process lines without loading everything at once.',
    ],
    code: 'with open("notes.txt", "w", encoding="utf-8") as file:\n    file.write("Python\\nPractice\\n")\n\nwith open("notes.txt", "r", encoding="utf-8") as file:\n    for line in file:\n        print(line.strip())',
    output: 'Python\nPractice',
    keyPoints: ['Use with open(...) to close files automatically.', 'Specify encoding="utf-8" for portable text.', 'Iterating reads the file line by line.'],
  },
  {
    id: 'file-write', title: 'Write and append files', moduleId: 'everyday-python', duration: 5, level: 'Intermediate',
    summary: 'Create, replace, or add to text files.',
    paragraphs: [
      'Write mode w creates a file or replaces its existing content. Append mode a creates the file if needed and adds new content at the end.',
      'The write method does not add a newline automatically. Include \\n or use print(..., file=file) when each entry should occupy a line.',
    ],
    code: 'with open("log.txt", "w", encoding="utf-8") as file:\n    file.write("Started\\n")\n\nwith open("log.txt", "a", encoding="utf-8") as file:\n    file.write("Finished\\n")\n\nwith open("log.txt", encoding="utf-8") as file:\n    print(file.read())',
    output: 'Started\nFinished',
    keyPoints: ['w overwrites existing content.', 'a appends without deleting old content.', 'Add newlines explicitly when writing text.'],
  },
  {
    id: 'file-delete', title: 'Delete files and folders', moduleId: 'everyday-python', duration: 5, level: 'Intermediate',
    summary: 'Remove filesystem entries carefully with pathlib.',
    paragraphs: [
      'The pathlib module represents paths with Path objects. Path.unlink() deletes a file, while Path.rmdir() removes an empty directory. Use shutil.rmtree() only when you intentionally need to remove a directory tree.',
      'Check a path before deleting and never construct deletion paths from untrusted input. Deleted files may not be recoverable from a recycle bin.',
    ],
    code: 'from pathlib import Path\n\npath = Path("temporary.txt")\npath.write_text("Remove me", encoding="utf-8")\nprint(path.exists())\npath.unlink()\nprint(path.exists())',
    output: 'True\nFalse',
    keyPoints: ['unlink() deletes a file.', 'rmdir() removes an empty directory.', 'Double-check paths before destructive operations.'],
  },
  {
    id: 'numpy', title: 'NumPy essentials', moduleId: 'data-databases', duration: 9, level: 'Advanced',
    summary: 'Create numerical arrays and apply operations to every value.',
    paragraphs: [
      'NumPy provides the ndarray, a multidimensional array for numerical computing. Vectorized operations apply to whole arrays without writing a Python loop for each element.',
      'Array shapes describe dimensions. Slicing often creates views that share data, while explicit copy() creates independent storage.',
    ],
    code: 'import numpy as np\n\nvalues = np.array([2, 4, 6, 8])\nprint(values * 3)\nprint(values.mean())\nprint(values.reshape(2, 2))',
    output: '[ 6 12 18 24]\n5.0\n[[2 4]\n [6 8]]',
    keyPoints: ['Create arrays with np.array().', 'Vectorized arithmetic avoids explicit loops.', 'shape reports the array dimensions.'],
    runnable: false,
    setup: 'Install locally with: python -m pip install numpy',
  },
  {
    id: 'pandas', title: 'Pandas essentials', moduleId: 'data-databases', duration: 10, level: 'Advanced',
    summary: 'Organize, inspect, filter, and clean tabular data.',
    paragraphs: [
      'Pandas supplies Series for labeled one-dimensional data and DataFrame for tables. It can read CSV files, select columns, filter rows, calculate summaries, and handle missing values.',
      'Use descriptive column names and inspect data with head(), info(), and describe() before drawing conclusions. Cleaning is often the largest part of analysis.',
    ],
    code: 'import pandas as pd\n\ndata = pd.DataFrame({"name": ["Asha", "Ravi"], "score": [82, 91]})\nprint(data)\nprint("Average:", data["score"].mean())\nprint(data[data["score"] >= 90])',
    output: '   name  score\n0  Asha     82\n1  Ravi     91\nAverage: 86.5\n   name  score\n1  Ravi     91',
    keyPoints: ['A DataFrame resembles a labeled table.', 'Boolean conditions filter rows.', 'read_csv() loads CSV data into a DataFrame.'],
    runnable: false,
    setup: 'Install locally with: python -m pip install pandas',
  },
  {
    id: 'matplotlib', title: 'Matplotlib charts', moduleId: 'data-databases', duration: 7, level: 'Advanced',
    summary: 'Turn numerical results into clear visual charts.',
    paragraphs: [
      'Matplotlib creates line plots, bar charts, histograms, scatter plots, and many other visualizations. The pyplot interface provides a concise way to build common charts.',
      'Always label axes and give the chart a useful title. Choose a chart type that matches the comparison you want people to understand.',
    ],
    code: 'import matplotlib.pyplot as plt\n\nweeks = [1, 2, 3, 4]\nscores = [55, 68, 80, 92]\nplt.plot(weeks, scores, marker="o")\nplt.xlabel("Week")\nplt.ylabel("Score")\nplt.title("Learning progress")\nplt.show()',
    output: 'Displays a line chart when run locally.',
    keyPoints: ['plot() creates a line chart.', 'Use xlabel(), ylabel(), and title().', 'savefig() writes a chart to an image file.'],
    runnable: false,
    setup: 'Install locally with: python -m pip install matplotlib',
  },
  {
    id: 'scipy', title: 'SciPy essentials', moduleId: 'data-databases', duration: 7, level: 'Advanced',
    summary: 'Use scientific algorithms built on top of NumPy.',
    paragraphs: [
      'SciPy extends NumPy with modules for optimization, integration, interpolation, signal processing, statistics, and more. Its functions usually operate on NumPy arrays.',
      'Import the specific submodule you need rather than treating scipy as one general-purpose function collection. Check the function documentation for input shapes and assumptions.',
    ],
    code: 'from scipy import stats\n\nscores = [72, 78, 80, 84, 90]\nprint("Mean:", stats.tmean(scores))\nprint("Median:", stats.scoreatpercentile(scores, 50))\nprint("Standard error:", stats.sem(scores))',
    output: 'Mean: 80.8\nMedian: 80.0\nStandard error: approximately 3.01',
    keyPoints: ['SciPy is organized into scientific submodules.', 'Most operations work naturally with NumPy arrays.', 'Validate statistical assumptions before interpreting results.'],
    runnable: false,
    setup: 'Install locally with: python -m pip install scipy',
  },
  {
    id: 'mysql', title: 'MySQL with Python', moduleId: 'data-databases', duration: 10, level: 'Advanced',
    summary: 'Connect to MySQL and query data with parameterized SQL.',
    paragraphs: [
      'A MySQL connector lets Python open a database connection, execute SQL through a cursor, and commit changes. Close connections and cursors when work is complete.',
      'Use query parameters for user-provided values rather than building SQL with string formatting. Store credentials in environment variables or a secrets manager, never in source code.',
    ],
    code: 'import mysql.connector\n\nconnection = mysql.connector.connect(\n    host="localhost", user="app_user", password="use-a-secret", database="school"\n)\ncursor = connection.cursor()\ncursor.execute("SELECT name, score FROM learners WHERE score >= %s", (80,))\nfor name, score in cursor.fetchall():\n    print(name, score)\ncursor.close()\nconnection.close()',
    output: 'Requires a configured MySQL server and database.',
    keyPoints: ['A cursor executes SQL statements.', 'Use placeholders for external values.', 'Commit writes and close database resources.'],
    runnable: false,
    setup: 'Install locally with: python -m pip install mysql-connector-python',
  },
  {
    id: 'mongodb', title: 'MongoDB with Python', moduleId: 'data-databases', duration: 9, level: 'Advanced',
    summary: 'Store and query document data with PyMongo.',
    paragraphs: [
      'MongoDB stores JSON-like documents in collections. PyMongo connects Python to a deployment and provides methods such as insert_one, find, update_one, and delete_one.',
      'Design documents around the way your application reads them. Validate important fields in application code and protect the connection string like any other secret.',
    ],
    code: 'from pymongo import MongoClient\n\nclient = MongoClient("mongodb://localhost:27017/")\ncollection = client.school.learners\ncollection.insert_one({"name": "Nia", "score": 88})\n\nfor learner in collection.find({"score": {"$gte": 80}}):\n    print(learner["name"], learner["score"])',
    output: 'Requires a running MongoDB deployment.',
    keyPoints: ['Collections contain documents.', 'Queries use document-shaped filters.', 'Keep deployment credentials out of source code.'],
    runnable: false,
    setup: 'Install locally with: python -m pip install pymongo',
  },
  {
    id: 'django-start', title: 'Django project setup', moduleId: 'django', duration: 9, level: 'Advanced',
    summary: 'Create a Django project and understand its main pieces.',
    paragraphs: [
      'Django is a web framework that provides URL routing, views, templates, models, forms, authentication, and an admin interface. A project contains settings and can include several focused apps.',
      'Install Django in a virtual environment, create a project with django-admin startproject, then use python manage.py runserver for local development.',
    ],
    code: '# Terminal commands:\n# python -m pip install django\n# django-admin startproject learning_site\n# cd learning_site\n# python manage.py runserver\n\nprint("Django development server: http://127.0.0.1:8000/")',
    output: 'Run the commands locally to start the development server.',
    keyPoints: ['A project holds configuration; apps hold features.', 'manage.py provides project commands.', 'The development server is not for production use.'],
    runnable: false,
    setup: 'Official guide: https://docs.djangoproject.com/',
  },
  {
    id: 'django-views', title: 'Django URLs, views, and templates', moduleId: 'django', duration: 10, level: 'Advanced',
    summary: 'Turn a browser request into a rendered HTML response.',
    paragraphs: [
      'Django matches the requested URL, calls the associated view, and returns a response. A function-based view accepts an HttpRequest and can render a template with context data.',
      'Keep request handling in views, business rules in appropriate Python modules or model methods, and presentation in templates. This separation makes applications easier to maintain.',
    ],
    code: '# urls.py\nfrom django.urls import path\nfrom . import views\nurlpatterns = [path("welcome/", views.welcome)]\n\n# views.py\nfrom django.shortcuts import render\n\ndef welcome(request):\n    return render(request, "welcome.html", {"name": "Learner"})',
    output: 'A /welcome/ URL renders welcome.html with a name variable.',
    keyPoints: ['URL patterns route requests to views.', 'Views return responses.', 'Templates receive context from the view.'],
    runnable: false,
  },
  {
    id: 'django-models', title: 'Django models and migrations', moduleId: 'django', duration: 10, level: 'Advanced',
    summary: 'Define database-backed data and query it through Python.',
    paragraphs: [
      'A Django model is a Python class that maps to a database table. Field types describe columns and validation rules, while the model’s objects manager provides database queries.',
      'After changing models, run makemigrations to create migration files and migrate to apply them. Commit migration files with the rest of the project.',
    ],
    code: 'from django.db import models\n\nclass Lesson(models.Model):\n    title = models.CharField(max_length=120)\n    minutes = models.PositiveIntegerField(default=5)\n\n# In application code:\n# Lesson.objects.create(title="Variables", minutes=6)\n# Lesson.objects.filter(minutes__lte=10)',
    output: 'Defines a Lesson table and examples of create and filter queries.',
    keyPoints: ['Models describe database tables in Python.', 'Migrations apply schema changes.', 'The ORM lets you query without writing raw SQL.'],
    runnable: false,
  },
]

const moduleOrder = [
  'first-steps', 'control-flow', 'collections', 'everyday-python', 'objects-modules', 'core-deep',
  'stdlib-automation', 'data-databases', 'data-ai', 'web-apis', 'django', 'cs-interview',
]
const allModules = [...baseCourseModules, ...advancedCourseModules]
export const courseModules: CourseModule[] = moduleOrder.flatMap((id) => {
  const module = allModules.find((item) => item.id === id)
  return module ? [module] : []
})
const normalizedLessons = [...baseLessons, ...advancedLessons].map((lesson) => ({
  ...lesson,
  moduleId: lesson.id === 'django-forms' ? 'django' : lesson.moduleId,
  level: lesson.id === 'iterators' ? 'Intermediate' as const : lesson.level,
}))
const sequencedLessons = courseModules.flatMap((module) => normalizedLessons.filter((lesson) => lesson.moduleId === module.id))
export const lessons: Lesson[] = sequencedLessons.map((lesson, index) => ({
  ...lesson,
  ...lessonEnhancements[lesson.id],
  prerequisites: lessonEnhancements[lesson.id]?.prerequisites ?? (index > 0 ? [sequencedLessons[index - 1].id] : []),
}))
export const flatLessons = lessons

export function getLesson(id: string | undefined) {
  return lessons.find((lesson) => lesson.id === id)
}

export function getModule(id: string) {
  return courseModules.find((module) => module.id === id)
}

export function getModuleLessons(moduleId: string) {
  return lessons.filter((lesson) => lesson.moduleId === moduleId)
}

export function getAdjacentLessons(id: string) {
  const index = lessons.findIndex((lesson) => lesson.id === id)
  return {
    previous: index > 0 ? lessons[index - 1] : undefined,
    next: index >= 0 && index < lessons.length - 1 ? lessons[index + 1] : undefined,
  }
}
