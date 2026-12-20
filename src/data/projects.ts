import { projectGuidance, projectPrerequisites, type ProjectGuidance } from './projectGuidance'

export type Project = {
  id: string
  title: string
  track: 'Automation' | 'Data & AI' | 'Web & APIs' | 'Computer Science'
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  hours: number
  description: string
  outcome: string
  skills: string[]
  steps: string[]
  starter: string
  solution: string
  expectedOutput?: string
  setup?: string
  prerequisites?: string[]
  guidance?: ProjectGuidance
}

const projectList: Project[] = [
  {
    id: 'file-organizer', title: 'Smart file organizer', track: 'Automation', level: 'Beginner', hours: 3,
    description: 'Build a safe utility that groups files by extension while preserving existing content.',
    outcome: 'A reusable path-based organizer with dry-run behavior and collision protection.',
    skills: ['pathlib', 'dictionaries', 'functions', 'error handling'],
    steps: ['Map extensions to destination folders.', 'Report planned moves without changing files.', 'Reject duplicate destination names.', 'Add tests using a temporary directory.'],
    starter: 'from pathlib import Path\n\ndef organize_plan(folder):\n    # Return a list of (source, destination) pairs.\n    pass\n\nprint(organize_plan(Path(".")))',
    solution: 'from pathlib import Path\n\ndef organize_plan(folder):\n    plan = []\n    for source in folder.iterdir():\n        if source.is_file():\n            destination = folder / (source.suffix.lstrip(".") or "other") / source.name\n            plan.append((source.name, str(destination)))\n    return plan\n\nfor item in organize_plan(Path(".")):\n    print(item)',
    expectedOutput: 'No files in the browser root; your local run lists source and destination pairs.',
    setup: 'Run locally in a dedicated sample folder. The browser version demonstrates planning only.',
  },
  {
    id: 'csv-cleaner', title: 'CSV cleaning command-line tool', track: 'Automation', level: 'Intermediate', hours: 5,
    description: 'Normalize a CSV export, validate required fields, and produce a clean output report.',
    outcome: 'A testable csv and argparse tool with clear rejected-row reporting.',
    skills: ['csv', 'argparse', 'type conversion', 'testing'],
    steps: ['Read rows with DictReader.', 'Strip and standardize text fields.', 'Validate and convert numeric columns.', 'Write clean rows and a rejection summary.'],
    starter: 'import csv\nimport io\n\ndef clean_rows(text):\n    # Return valid dictionaries with numeric scores.\n    pass',
    solution: 'import csv\nimport io\n\ndef clean_rows(text):\n    clean = []\n    for row in csv.DictReader(io.StringIO(text)):\n        try:\n            name = row["name"].strip().title()\n            if not name:\n                continue\n            clean.append({"name": name, "score": float(row["score"])})\n        except (ValueError, TypeError):\n            continue\n    return clean\n\nsample = "name,score\\n asha ,88\\nravi,bad\\n"\nprint(clean_rows(sample))',
    expectedOutput: "[{'name': 'Asha', 'score': 88.0}]",
  },
  {
    id: 'expense-tracker', title: 'Personal expense tracker', track: 'Automation', level: 'Intermediate', hours: 6,
    description: 'Record expenses and summarize spending by category using a persistent local model.',
    outcome: 'An extensible tracker with validation, summaries, and a SQLite migration path.',
    skills: ['dataclasses', 'decimal', 'collections', 'SQLite'],
    steps: ['Define a validated Expense model.', 'Store decimal amounts safely.', 'Calculate category totals.', 'Replace the in-memory repository with SQLite.'],
    starter: 'from decimal import Decimal\nfrom collections import defaultdict\n\nexpenses = []\n# Add expenses and print totals by category.',
    solution: 'from decimal import Decimal\nfrom collections import defaultdict\n\nexpenses = [("food", Decimal("12.50")), ("travel", Decimal("8.00")), ("food", Decimal("4.25"))]\ntotals = defaultdict(Decimal)\nfor category, amount in expenses:\n    totals[category] += amount\nfor category, amount in sorted(totals.items()):\n    print(category, amount)',
    expectedOutput: 'food 16.75\ntravel 8.00',
  },
  {
    id: 'password-tool', title: 'Secure password and token generator', track: 'Automation', level: 'Beginner', hours: 2,
    description: 'Generate configurable credentials while explaining secure randomness and storage.',
    outcome: 'A small secrets-based utility with length and alphabet validation.',
    skills: ['secrets', 'string', 'validation', 'CLI design'],
    steps: ['Build an explicit character alphabet.', 'Reject lengths below the security policy.', 'Use secrets.choice for every character.', 'Add token_hex for API-style tokens.'],
    starter: 'import secrets\nimport string\n\ndef generate(length):\n    # Validate and generate a password.\n    pass',
    solution: 'import secrets\nimport string\n\ndef generate(length):\n    if length < 12:\n        raise ValueError("Use at least 12 characters")\n    alphabet = string.ascii_letters + string.digits\n    return "".join(secrets.choice(alphabet) for _ in range(length))\n\npassword = generate(16)\nprint(len(password))\nprint(len(secrets.token_hex(16)))',
    expectedOutput: '16\n32',
  },
  {
    id: 'sales-analysis', title: 'Sales analysis portfolio', track: 'Data & AI', level: 'Intermediate', hours: 7,
    description: 'Turn raw sales records into a reproducible regional and monthly analysis.',
    outcome: 'A cleaned Pandas notebook or script with grouped summaries and documented findings.',
    skills: ['Pandas', 'data cleaning', 'groupby', 'communication'],
    steps: ['Profile columns, missing values, and duplicates.', 'Parse dates and numeric fields.', 'Aggregate region and month summaries.', 'Write three evidence-backed findings.'],
    starter: 'import pandas as pd\n\ndf = pd.read_csv("sales.csv")\n# Profile, clean, and summarize the data.',
    solution: 'import pandas as pd\n\ndf = pd.read_csv("sales.csv")\ndf["date"] = pd.to_datetime(df["date"])\ndf["amount"] = pd.to_numeric(df["amount"], errors="coerce")\nsummary = df.groupby([df["date"].dt.to_period("M"), "region"])["amount"].sum()\nprint(summary)',
    setup: 'Install pandas and provide a sales.csv with date, region, and amount columns.',
  },
  {
    id: 'data-quality', title: 'Data-quality report generator', track: 'Data & AI', level: 'Intermediate', hours: 5,
    description: 'Audit a table for missingness, duplicate rows, type issues, and suspicious values.',
    outcome: 'A reusable quality report that makes dataset limitations visible before analysis.',
    skills: ['Pandas', 'validation', 'reporting', 'statistics'],
    steps: ['Measure missing values per column.', 'Find exact and key-based duplicates.', 'Check ranges and category membership.', 'Export a readable quality summary.'],
    starter: 'import pandas as pd\n\ndef quality_report(df):\n    # Return a dictionary of useful quality checks.\n    pass',
    solution: 'import pandas as pd\n\ndef quality_report(df):\n    return {\n        "rows": len(df),\n        "missing": df.isna().sum().to_dict(),\n        "duplicate_rows": int(df.duplicated().sum()),\n    }\n\ndf = pd.DataFrame({"score": [80, None, 80]})\nprint(quality_report(df))',
    setup: 'Install locally with: python -m pip install pandas',
  },
  {
    id: 'visual-story', title: 'Visual data story', track: 'Data & AI', level: 'Intermediate', hours: 5,
    description: 'Design a small set of charts that answers a focused question without misleading viewers.',
    outcome: 'A three-chart Matplotlib story with titles, units, annotations, and a written conclusion.',
    skills: ['Matplotlib', 'chart design', 'Pandas', 'storytelling'],
    steps: ['Choose one question and an honest comparison.', 'Select suitable chart types.', 'Label units and highlight the evidence.', 'Explain limitations beside the conclusion.'],
    starter: 'import matplotlib.pyplot as plt\n\n# Build one labeled figure from your prepared dataset.',
    solution: 'import matplotlib.pyplot as plt\n\nmonths = ["Jan", "Feb", "Mar"]\nsales = [120, 145, 160]\nfig, ax = plt.subplots(figsize=(7, 4))\nax.plot(months, sales, marker="o")\nax.set(title="Sales grew for three consecutive months", ylabel="Units", xlabel="Month")\nfig.tight_layout()\nfig.savefig("story.png", dpi=160)',
    setup: 'Install locally with: python -m pip install matplotlib pandas',
  },
  {
    id: 'recommender', title: 'Transparent recommendation demo', track: 'Data & AI', level: 'Advanced', hours: 8,
    description: 'Recommend learning resources from explicit topic similarity rather than a black box.',
    outcome: 'An explainable baseline recommender with evaluation notes and responsible-use limitations.',
    skills: ['vectors', 'similarity', 'evaluation', 'responsible AI'],
    steps: ['Represent lessons as topic sets.', 'Calculate overlap-based similarity.', 'Exclude already completed resources.', 'Evaluate recommendations with sample histories.'],
    starter: 'def score(profile, lesson):\n    # Return the Jaccard similarity of two topic sets.\n    pass',
    solution: 'def score(profile, lesson):\n    union = profile | lesson\n    return len(profile & lesson) / len(union) if union else 0.0\n\nprofile = {"python", "data", "visualization"}\nlessons = [{"title": "Charts", "topics": {"data", "visualization"}}, {"title": "SQL", "topics": {"database", "web"}}]\nfor lesson in lessons:\n    print(lesson["title"], round(score(profile, lesson["topics"]), 2))',
    expectedOutput: 'Charts 0.67\nSQL 0.0',
  },
  {
    id: 'personal-blog', title: 'Database-backed personal blog', track: 'Web & APIs', level: 'Advanced', hours: 12,
    description: 'Build a Django blog with posts, drafts, validation, templates, and an admin workflow.',
    outcome: 'A tested Django application with migrations, reusable templates, and deployment configuration.',
    skills: ['Django', 'models', 'forms', 'templates', 'testing'],
    steps: ['Create the project, app, and Post model.', 'Add list and detail views with templates.', 'Validate drafts through a ModelForm.', 'Test permissions and write production settings.'],
    starter: '# django-admin startproject blog\n# python manage.py startapp posts\n# Create a Post model with title, body, published date, and draft state.',
    solution: 'from django.db import models\n\nclass Post(models.Model):\n    title = models.CharField(max_length=160)\n    body = models.TextField()\n    is_draft = models.BooleanField(default=True)\n    created_at = models.DateTimeField(auto_now_add=True)\n\n    def __str__(self):\n        return self.title',
    setup: 'Install Django locally and follow the models, forms, testing, and deployment lessons.',
  },
  {
    id: 'notes-api', title: 'Validated notes API', track: 'Web & APIs', level: 'Advanced', hours: 9,
    description: 'Create a FastAPI service with typed notes, persistent storage, and meaningful errors.',
    outcome: 'An OpenAPI-documented CRUD service with Pydantic validation and automated endpoint tests.',
    skills: ['FastAPI', 'Pydantic', 'REST', 'SQLite', 'API testing'],
    steps: ['Define request and response models.', 'Implement create, read, update, and delete routes.', 'Add a SQLite repository and transactions.', 'Test validation, missing notes, and malformed requests.'],
    starter: 'from fastapi import FastAPI\nfrom pydantic import BaseModel, Field\n\napp = FastAPI()\n\nclass NoteInput(BaseModel):\n    text: str = Field(min_length=1, max_length=500)\n\n# Add POST /notes and GET /notes/{note_id}.',
    solution: 'from fastapi import FastAPI, HTTPException\nfrom pydantic import BaseModel, Field\n\napp = FastAPI()\nnotes = {}\n\nclass NoteInput(BaseModel):\n    text: str = Field(min_length=1, max_length=500)\n\n@app.post("/notes", status_code=201)\ndef create(note: NoteInput):\n    note_id = len(notes) + 1\n    notes[note_id] = note.text\n    return {"id": note_id, "text": note.text}\n\n@app.get("/notes/{note_id}")\ndef read(note_id: int):\n    if note_id not in notes:\n        raise HTTPException(404, "Note not found")\n    return {"id": note_id, "text": notes[note_id]}',
    setup: 'Install locally with: python -m pip install "fastapi[standard]" httpx pytest',
  },
  {
    id: 'task-app', title: 'Team task application', track: 'Web & APIs', level: 'Advanced', hours: 14,
    description: 'Build a Flask task app with accounts, object-level permissions, and relational data.',
    outcome: 'A secure database-backed application with registration, login, ownership checks, and tests.',
    skills: ['Flask', 'SQLAlchemy', 'authentication', 'authorization', 'testing'],
    steps: ['Model users, tasks, and ownership.', 'Add framework-backed password hashing and sessions.', 'Enforce owner checks on every mutation.', 'Test CSRF, access control, and validation.'],
    starter: '# Use an application factory, SQLAlchemy models, and Flask-Login.\n# Never implement password hashing yourself.',
    solution: 'def can_change_task(user, task):\n    return user.is_authenticated and (user.id == task.owner_id or user.is_admin)\n\n# Apply this check inside update and delete routes before any write.',
    setup: 'Install Flask, Flask-SQLAlchemy, and Flask-Login locally; follow the authentication and security lessons.',
  },
  {
    id: 'production-release', title: 'Production release runbook', track: 'Web & APIs', level: 'Advanced', hours: 4,
    description: 'Take one web project through configuration, migration, deployment, verification, and rollback planning.',
    outcome: 'A documented release with environment separation, health checks, and observable production behavior.',
    skills: ['deployment', 'configuration', 'logging', 'security', 'operations'],
    steps: ['Move secrets and hosts into environment configuration.', 'Disable debug and configure a production server.', 'Test migrations and static assets in staging.', 'Record health, rollback, and incident procedures.'],
    starter: 'release = {"debug": True, "rollback_ready": False}\n# Turn this into a checked release configuration.',
    solution: 'release = {\n    "debug": False,\n    "secret_from_environment": True,\n    "migrations_checked": True,\n    "healthcheck": "/health",\n    "rollback_ready": True,\n}\nassert not release["debug"]\nassert all(value for key, value in release.items() if key != "debug")\nprint("Release checklist complete")',
    expectedOutput: 'Release checklist complete',
  },
  {
    id: 'search-engine', title: 'Mini search engine', track: 'Computer Science', level: 'Advanced', hours: 10,
    description: 'Index documents and rank matching passages with an explainable information-retrieval baseline.',
    outcome: 'An inverted-index search tool with tokenization, ranking, and performance discussion.',
    skills: ['hash maps', 'inverted indexes', 'ranking', 'complexity'],
    steps: ['Normalize and tokenize documents.', 'Build an inverted index.', 'Rank documents by matched-term counts.', 'Test phrase limitations and analyze index memory.'],
    starter: 'from collections import defaultdict\n\nindex = defaultdict(set)\n# Build the index and print matching document IDs.',
    solution: 'from collections import defaultdict\n\nindex = defaultdict(set)\ndocuments = {1: "python data analysis", 2: "python web api"}\nfor doc_id, text in documents.items():\n    for word in text.split():\n        index[word].add(doc_id)\n\ndef search(query):\n    sets = [index[word] for word in query.split()]\n    return sorted(set.intersection(*sets)) if sets else []\n\nprint(search("python api"))',
    expectedOutput: '[2]',
  },
  {
    id: 'mini-interpreter', title: 'Mini expression interpreter', track: 'Computer Science', level: 'Advanced', hours: 12,
    description: 'Tokenize and evaluate a small arithmetic language with explicit parsing rules.',
    outcome: 'A safe interpreter that handles precedence and invalid input without Python eval.',
    skills: ['tokenization', 'parsing', 'recursion', 'AST concepts'],
    steps: ['Define tokens for numbers and operators.', 'Parse multiplication before addition.', 'Evaluate the parsed tree recursively.', 'Reject malformed expressions and division by zero.'],
    starter: 'def evaluate(expression):\n    # Replace this with tokenization and a parser. Never use eval.\n    pass',
    solution: 'import ast\nimport operator\n\nops = {ast.Add: operator.add, ast.Sub: operator.sub, ast.Mult: operator.mul}\ndef evaluate(expression):\n    def visit(node):\n        if isinstance(node, ast.Expression): return visit(node.body)\n        if isinstance(node, ast.Constant) and type(node.value) in (int, float): return node.value\n        if isinstance(node, ast.BinOp) and type(node.op) in ops:\n            return ops[type(node.op)](visit(node.left), visit(node.right))\n        raise ValueError("Unsupported expression")\n    try:\n        tree = ast.parse(expression, mode="eval")\n    except SyntaxError:\n        raise ValueError("Invalid expression") from None\n    return visit(tree)\n\nprint(evaluate("2 + 3 * 4"))',
    expectedOutput: '14',
  },
  {
    id: 'lru-cache', title: 'Least-recently-used cache', track: 'Computer Science', level: 'Advanced', hours: 7,
    description: 'Build a bounded cache and prove how recency updates and eviction behave.',
    outcome: 'An OrderedDict-based LRU cache with capacity validation and boundary tests.',
    skills: ['OrderedDict', 'hash maps', 'invariants', 'testing'],
    steps: ['Store key–value pairs in access order.', 'Move keys to the most-recent position on get and put.', 'Evict the oldest key above capacity.', 'Test hits, misses, updates, and eviction order.'],
    starter: 'from collections import OrderedDict\n\nclass LRUCache:\n    def __init__(self, capacity):\n        self.capacity = capacity\n        self.data = OrderedDict()\n    # Implement get and put.',
    solution: 'from collections import OrderedDict\n\nclass LRUCache:\n    def __init__(self, capacity):\n        self.capacity = capacity\n        self.data = OrderedDict()\n    def get(self, key):\n        if key not in self.data: return -1\n        self.data.move_to_end(key)\n        return self.data[key]\n    def put(self, key, value):\n        self.data[key] = value\n        self.data.move_to_end(key)\n        if len(self.data) > self.capacity:\n            self.data.popitem(last=False)\n\ncache = LRUCache(2)\ncache.put("a", 1)\ncache.put("b", 2)\nprint(cache.get("a"))\ncache.put("c", 3)\nprint(list(cache.data))',
    expectedOutput: "1\n['a', 'c']",
  },
  {
    id: 'task-scheduler', title: 'Priority task scheduler', track: 'Computer Science', level: 'Advanced', hours: 8,
    description: 'Schedule jobs by priority and arrival time while preserving predictable ordering.',
    outcome: 'A heap-based scheduler with stable tie-breaking and complexity analysis.',
    skills: ['heapq', 'queues', 'ordering', 'edge cases'],
    steps: ['Define priority and stable sequence fields.', 'Push jobs into a min-heap.', 'Pop and execute the highest-priority job.', 'Test equal priorities and cancelled jobs.'],
    starter: 'import heapq\n\njobs = []\n# Push prioritized jobs and print execution order.',
    solution: 'import heapq\n\njobs = []\nsequence = 0\nfor title, priority in [("report", 2), ("backup", 1),("email", 1)]:\n    heapq.heappush(jobs, (priority, sequence, title))\n    sequence += 1\nwhile jobs:\n    print(heapq.heappop(jobs)[2])',
    expectedOutput: 'backup\nemail\nreport',
  },
]


export const projects: Project[] = projectList.map((project) => ({
  ...project,
  prerequisites: projectPrerequisites[project.id] ?? [],
  guidance: projectGuidance[project.id],
}))
