export type Exercise = {
  id: string
  title: string
  prompt: string
  starter: string
  expectedOutput: string
  hint: string
}

export const exercises: Exercise[] = [
  {
    id: 'hello',
    title: 'Your first output',
    prompt: 'Use print() to display exactly: Hello, Python!',
    starter: '# Write your print statement below\n',
    expectedOutput: 'Hello, Python!',
    hint: 'Put the text in quotes inside print().',
  },
  {
    id: 'variables',
    title: 'Calculate a total',
    prompt: 'Create price = 12 and quantity = 3, then print their product. The output should be 36.',
    starter: 'price = 12\nquantity = 3\n\n# Print price * quantity\n',
    expectedOutput: '36',
    hint: 'print(price * quantity)',
  },
  {
    id: 'lists',
    title: 'Add to a list',
    prompt: 'Add "testing" to the tools list, then print the complete list.',
    starter: 'tools = ["editor", "terminal"]\n\n# Append "testing", then print tools\n',
    expectedOutput: "['editor', 'terminal', 'testing']",
    hint: 'Call tools.append("testing") before print(tools).',
  },
  {
    id: 'conditions',
    title: 'Check a score',
    prompt: 'Print Pass when score is 60 or higher; otherwise print Try again. Keep score = 74.',
    starter: 'score = 74\n\n# Write an if/else statement\n',
    expectedOutput: 'Pass',
    hint: 'Use if score >= 60: and an else branch.',
  },
  {
    id: 'loops',
    title: 'Loop through a range',
    prompt: 'Print the numbers 1, 2, and 3 on separate lines using a for loop.',
    starter: '# Use range() and a for loop\n',
    expectedOutput: '1\n2\n3',
    hint: 'range(1, 4) stops before 4.',
  },
  {
    id: 'functions',
    title: 'Write a function',
    prompt: 'Define square(number) so it returns number squared. Then print square(6).',
    starter: 'def square(number):\n    # Return the result\n    pass\n\nprint(square(6))',
    expectedOutput: '36',
    hint: 'return number * number',
  },
  {
    id: 'dictionaries',
    title: 'Read a dictionary',
    prompt: 'Print the value associated with the name key in the learner dictionary.',
    starter: 'learner = {"name": "Maya", "level": 2}\n\n# Print only Maya\n',
    expectedOutput: 'Maya',
    hint: 'Use learner["name"].',
  },
  {
    id: 'errors',
    title: 'Handle invalid input',
    prompt: 'Convert value to an integer. Catch ValueError and print Invalid number.',
    starter: 'value = "twelve"\n\n# Use try and except ValueError\n',
    expectedOutput: 'Invalid number',
    hint: 'Put int(value) inside the try block.',
  },
]

export type QuizQuestion = {
  question: string
  options: string[]
  answer: number
  explanation: string
}

export const quizQuestions: QuizQuestion[] = [
  {
    question: 'Which function displays a value?',
    options: ['echo()', 'print()', 'show()', 'display()'],
    answer: 1,
    explanation: 'print() writes its arguments to standard output.',
  },
  {
    question: 'What is the type of 3.5?',
    options: ['int', 'str', 'float', 'bool'],
    answer: 2,
    explanation: 'A number with a fractional part is represented by float.',
  },
  {
    question: 'Which symbol starts a single-line comment?',
    options: ['//', '#', '<!--', '--'],
    answer: 1,
    explanation: 'Python ignores text from # to the end of that line.',
  },
  {
    question: 'What does len([4, 8, 12]) return?',
    options: ['2', '3', '12', '24'],
    answer: 1,
    explanation: 'The list contains three items.',
  },
  {
    question: 'Which collection stores key–value pairs?',
    options: ['List', 'Tuple', 'Set', 'Dictionary'],
    answer: 3,
    explanation: 'Dictionaries connect unique keys to values.',
  },
  {
    question: 'What numbers does range(1, 4) produce?',
    options: ['1, 2, 3', '1, 2, 3, 4', '0, 1, 2, 3', '4, 3, 2, 1'],
    answer: 0,
    explanation: 'A range includes its start but excludes its stop.',
  },
  {
    question: 'Which keyword defines a function?',
    options: ['func', 'define', 'def', 'function'],
    answer: 2,
    explanation: 'A function definition begins with def.',
  },
  {
    question: 'What does input() return?',
    options: ['Always an integer', 'Always a string', 'A list', 'A boolean'],
    answer: 1,
    explanation: 'Convert the returned string when another type is needed.',
  },
  {
    question: 'Which file mode adds content without deleting existing content?',
    options: ['r', 'w', 'a', 'x'],
    answer: 2,
    explanation: 'Append mode a writes at the end of the file.',
  },
  {
    question: 'Which block handles a specific runtime exception?',
    options: ['catch', 'except', 'rescue', 'handle'],
    answer: 1,
    explanation: 'Python uses try with except to handle exceptions.',
  },
  {
    question: 'What is the result of bool("")?',
    options: ['True', 'False', 'None', 'An error'],
    answer: 1,
    explanation: 'An empty string is falsy.',
  },
  {
    question: 'What does an f-string allow you to do?',
    options: ['Open a file', 'Format values inside text', 'Define a class', 'Install a package'],
    answer: 1,
    explanation: 'Expressions inside curly braces are inserted into the string.',
  },
]

export type PlacementQuestion = QuizQuestion & { lessonId: string }

export const placementQuestions: PlacementQuestion[] = [
  { question: 'What does type("42") return?', options: ['int', 'str', 'float', 'list'], answer: 1, explanation: 'Quotes make the value a string.', lessonId: 'data-types' },
  { question: 'Which expression takes the first two list items?', options: ['items(0, 2)', 'items[0:2]', 'items{1:2}', 'first(items, 2)'], answer: 1, explanation: 'A slice includes start and excludes stop.', lessonId: 'lists' },
  { question: 'What is the main benefit of a function?', options: ['It always runs faster', 'It removes all variables', 'It packages reusable behavior', 'It installs packages'], answer: 2, explanation: 'Functions give reusable behavior a clear interface.', lessonId: 'functions' },
  { question: 'Which collection is best for a user record with named fields?', options: ['Dictionary', 'Set', 'Tuple', 'Range'], answer: 0, explanation: 'Dictionaries map meaningful keys to values.', lessonId: 'dictionaries' },
  { question: 'What does a generator yield?', options: ['Only a complete list', 'One value at a time', 'Only exceptions', 'A database table'], answer: 1, explanation: 'Generators lazily produce a sequence of values.', lessonId: 'generators-advanced' },
  { question: 'Which tool creates a virtual environment?', options: ['sqlite3', 'venv', 'urllib', 'hashlib'], answer: 1, explanation: 'The standard venv module creates isolated environments.', lessonId: 'virtual-environments' },
  { question: 'Why fit preprocessing only on training data?', options: ['To make charts faster', 'To avoid information leakage', 'To increase file size', 'To disable validation'], answer: 1, explanation: 'Test information must not influence training transformations.', lessonId: 'ml-workflow' },
  { question: 'What should an API do with a user-supplied SQL value?', options: ['Concatenate it into SQL', 'Trust it after login', 'Use a query parameter', 'Hide it in JavaScript'], answer: 2, explanation: 'Parameters keep values separate from SQL syntax.', lessonId: 'web-security' },
]

export const quizLessonMap = [
  'introduction', 'numbers', 'comments', 'lists', 'dictionaries', 'for-loops',
  'functions', 'user-input', 'file-write', 'errors', 'booleans', 'string-formatting',
]
