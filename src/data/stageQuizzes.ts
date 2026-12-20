import type { QuizQuestion } from './practice'

export type StageQuizQuestion = QuizQuestion & { lessonId: string }

export const stageCheckpointLessons: Record<string, string> = {
  'everyday-python': 'errors',
  'objects-modules': 'iterators',
  'core-deep': 'testing',
  'stdlib-automation': 'csv',
  'data-databases': 'pandas',
  'data-ai': 'responsible-ai',
  'web-apis': 'fastapi',
  django: 'django-models',
  'cs-interview': 'dynamic-programming',
}

export const stageQuizzes: Record<string, StageQuizQuestion[]> = {
  'everyday-python': [
    { question: 'Which function parses JSON text into Python values?', options: ['json.dumps()', 'json.loads()', 'json.read()', 'json.parse()'], answer: 1, explanation: 'loads() reads a JSON string; dumps() serializes a Python value to text.', lessonId: 'json' },
    { question: 'Which file mode adds text without replacing existing content?', options: ['w', 'r', 'a', 'x'], answer: 2, explanation: 'Append mode a writes at the end and creates the file if needed.', lessonId: 'file-write' },
    { question: 'Which handler is appropriate for int("unknown")?', options: ['except TypeError', 'except ValueError', 'except KeyError', 'except StopIteration'], answer: 1, explanation: 'Invalid integer text raises ValueError, which can be handled specifically.', lessonId: 'errors' },
    { question: 'Why use a raw string for the pattern r"\\d+"?', options: ['It makes matching faster', 'It preserves backslashes clearly', 'It returns integers', 'It disables regex'], answer: 1, explanation: 'Raw strings reduce backslash escaping noise in regular-expression patterns.', lessonId: 'regex' },
  ],
  'objects-modules': [
    { question: 'Which method initializes a newly created class instance?', options: ['__new__', '__init__', '__start__', '__make__'], answer: 1, explanation: '__init__ initializes the instance after Python creates it.', lessonId: 'classes' },
    { question: 'What is a common use of super() in a subclass?', options: ['Delete the parent class', 'Access inherited methods', 'Create a module', 'Disable inheritance'], answer: 1, explanation: 'super() can delegate method calls to an inherited implementation.', lessonId: 'inheritance' },
    { question: 'What normally signals that an iterator is exhausted?', options: ['IndexError', 'ValueError', 'StopIteration', 'KeyError'], answer: 2, explanation: 'next() raises StopIteration when no further values are available.', lessonId: 'iterators' },
    { question: 'Why create a virtual environment for a project?', options: ['To isolate installed dependencies', 'To speed up every loop', 'To replace source control', 'To encrypt source files'], answer: 0, explanation: 'A virtual environment keeps project interpreters and package versions separate.', lessonId: 'virtual-environments' },
  ],
  'core-deep': [
    { question: 'What does [n * n for n in range(3)] produce?', options: ['[0, 1, 4]', '[1, 4, 9]', '(0, 1, 4)', '{0, 1, 4}'], answer: 0, explanation: 'range(3) supplies 0, 1, and 2, which are squared into a new list.', lessonId: 'comprehensions' },
    { question: 'What type collects extra positional arguments in *args?', options: ['List', 'Dictionary', 'Tuple', 'Set'], answer: 2, explanation: '*args collects additional positional arguments as a tuple.', lessonId: 'args-kwargs' },
    { question: 'When should context-manager cleanup run?', options: ['Only after success', 'Only after failure', 'On block exit, including failure', 'Never during an exception'], answer: 2, explanation: 'A finally-based context manager releases resources on every block exit.', lessonId: 'context-managers' },
    { question: 'Which assertion verifies an exception contract?', options: ['assertEqual', 'assertTrue', 'assertRaises', 'assertIn'], answer: 2, explanation: 'assertRaises checks that the protected operation raises the expected exception.', lessonId: 'testing' },
  ],
  'stdlib-automation': [
    { question: 'What does type=int do for an argparse option?', options: ['Prints its type', 'Converts and validates input', 'Creates an integer flag', 'Ignores text input'], answer: 1, explanation: 'Argparse applies int to command-line text and reports invalid values.', lessonId: 'argparse' },
    { question: 'Why prefer csv.DictReader to line.split(",")?', options: ['It handles quoted fields and headers', 'It always sorts rows', 'It removes every comma', 'It requires no header'], answer: 0, explanation: 'The csv module understands quoting and maps rows using header names.', lessonId: 'csv' },
    { question: 'How should external values enter a SQLite query?', options: ['String concatenation', 'Query parameters', 'An f-string', 'Manual quote escaping'], answer: 1, explanation: 'Parameters keep external values separate from SQL syntax.', lessonId: 'sqlite' },
    { question: 'What is a reliable way to create Decimal("0.10")?', options: ['From the string "0.10"', 'From a random float', 'From 1 / 0', 'From a set'], answer: 0, explanation: 'Constructing Decimal from decimal text avoids importing a float’s binary approximation.', lessonId: 'decimal-fractions' },
  ],
  'data-databases': [
    { question: 'What does data[data["score"] >= 90] do in Pandas?', options: ['Sorts every column', 'Filters rows with a boolean mask', 'Deletes the score column', 'Creates a chart'], answer: 1, explanation: 'The comparison creates a boolean mask used to select matching rows.', lessonId: 'pandas' },
    { question: 'What does a NumPy array’s shape describe?', options: ['Its chart colors', 'Its dimensions and lengths', 'Its file permissions', 'Its Python package version'], answer: 1, explanation: 'Shape records the length of each array dimension.', lessonId: 'numpy' },
    { question: 'Why use placeholders for a MySQL query value?', options: ['To prevent value and SQL syntax mixing', 'To avoid committing writes', 'To make credentials public', 'To skip validation'], answer: 0, explanation: 'Parameterized queries keep user-provided values separate from SQL structure.', lessonId: 'mysql' },
    { question: 'What should every explanatory chart include?', options: ['As many colors as possible', 'Informative labels and an honest scale', 'A three-dimensional effect', 'Hidden axis units'], answer: 1, explanation: 'Clear labels and non-misleading scales help viewers interpret the comparison.', lessonId: 'matplotlib' },
  ],
  'data-ai': [
    { question: 'How does groupby().transform() differ from agg()?', options: ['Transform returns row-aligned results', 'Transform always deletes rows', 'Agg returns one value per original row', 'They are identical'], answer: 0, explanation: 'Transform aligns group calculations to original rows; agg summarizes each group.', lessonId: 'pandas-groupby' },
    { question: 'Why fit preprocessing only on training data?', options: ['To reduce column names', 'To avoid test information leaking into training', 'To make accuracy one hundred percent', 'To skip validation'], answer: 1, explanation: 'Fitting within the training split keeps held-out information out of model preparation.', lessonId: 'ml-workflow' },
    { question: 'Which metric focuses on finding actual positive cases?', options: ['Recall', 'File size', 'Training time', 'Cluster count'], answer: 0, explanation: 'Recall measures the fraction of actual positives that were found.', lessonId: 'model-evaluation' },
    { question: 'What should happen to a high-impact uncertain automated decision?', options: ['Hide it from users', 'Provide meaningful human review', 'Publish personal data', 'Disable monitoring'], answer: 1, explanation: 'Consequential or uncertain outcomes need oversight and a way to challenge results.', lessonId: 'responsible-ai' },
  ],
  'web-apis': [
    { question: 'Which HTTP method is commonly used to create a resource?', options: ['GET', 'POST', 'HEAD', 'OPTIONS'], answer: 1, explanation: 'POST commonly submits data to create a resource or trigger an operation.', lessonId: 'http-rest' },
    { question: 'What does note_id: int request from FastAPI?', options: ['Integer path parsing and validation', 'Automatic database deletion', 'A Python installation', 'An HTML template'], answer: 0, explanation: 'The annotation drives path-value parsing, validation, and API documentation.', lessonId: 'fastapi' },
    { question: 'Where should Flask debug mode be used?', options: ['Public production servers', 'Local development only', 'As an authentication system', 'For every deployment'], answer: 1, explanation: 'Debug tools are for local development and must not be exposed publicly.', lessonId: 'flask' },
    { question: 'What is the safest way to include a user value in SQL?', options: ['Concatenate it', 'Use a query parameter', 'Trust it after login', 'Hide it in JavaScript'], answer: 1, explanation: 'Parameters preserve the boundary between SQL syntax and external values.', lessonId: 'web-security' },
  ],
  django: [
    { question: 'In Django, how is a project different from an app?', options: ['A project holds configuration; apps contain features', 'They are the same thing', 'Apps configure only Python versions', 'Projects cannot contain apps'], answer: 0, explanation: 'A project provides settings and can combine several focused applications.', lessonId: 'django-start' },
    { question: 'What connects a URL pattern to a template response?', options: ['A migration', 'A view', 'A static file', 'A package manager'], answer: 1, explanation: 'The routed view handles the request and can render a template with context.', lessonId: 'django-views' },
    { question: 'What is the makemigrations → migrate sequence for?', options: ['Recording then applying schema changes', 'Starting then stopping a server', 'Creating then deleting users', 'Minifying templates'], answer: 0, explanation: 'Django records model changes as migrations and applies them to the database.', lessonId: 'django-models' },
    { question: 'What is the usual first check before using submitted Django form data?', options: ['form.is_valid()', 'form.delete()', 'form.runserver()', 'form.migrate()'], answer: 0, explanation: 'is_valid() runs field and form validation before cleaned data is used.', lessonId: 'django-forms' },
  ],
  'cs-interview': [
    { question: 'What does O(n) describe for a single pass through n items?', options: ['Constant memory use', 'Linear growth in work', 'Instant execution', 'Sorted input'], answer: 1, explanation: 'A single pass grows linearly with the number of input items.', lessonId: 'big-o' },
    { question: 'What precondition does ordinary binary search require?', options: ['A sorted search space', 'A linked list only', 'Duplicate values', 'A random seed'], answer: 0, explanation: 'Binary search discards half the remaining range because that range is ordered.', lessonId: 'binary-search' },
    { question: 'Which data structure supports breadth-first search’s visit order?', options: ['A FIFO queue', 'A LIFO stack only', 'A set with no iteration', 'A recursion tree only'], answer: 0, explanation: 'BFS removes the oldest discovered vertex first, matching a FIFO queue.', lessonId: 'graphs' },
    { question: 'Which observation suggests dynamic programming may help?', options: ['Repeated overlapping subproblems', 'No repeated states', 'Only one input', 'A missing base case'], answer: 0, explanation: 'Memoization can reuse answers when recursion encounters the same subproblems repeatedly.', lessonId: 'dynamic-programming' },
  ],
}
