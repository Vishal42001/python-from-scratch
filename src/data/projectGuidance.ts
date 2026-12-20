export type MilestoneGuide = {
  instructions: string[]
  example: string
  hints: string[]
  testCode?: string
  expectedOutput?: string
}

export type ProjectGuidance = {
  startingKnowledge: string
  milestones: Record<number, MilestoneGuide>
  rubric: string[]
  reflection: string[]
}

export const projectPrerequisites: Record<string, string[]> = {
  'file-organizer': ['functions', 'errors', 'pathlib-shutil'],
  'csv-cleaner': ['functions', 'errors', 'argparse', 'csv'],
  'expense-tracker': ['dataclasses', 'decimal-fractions', 'collections-module', 'sqlite'],
  'password-tool': ['functions', 'secrets-hashing'],
  'sales-analysis': ['pandas-cleaning', 'pandas-groupby', 'data-visualization'],
  'data-quality': ['pandas-cleaning', 'testing'],
  'visual-story': ['data-visualization', 'statistics'],
  recommender: ['functions', 'sets', 'testing', 'model-evaluation'],
  'personal-blog': ['django-models', 'django-views', 'django-forms', 'authentication'],
  'notes-api': ['fastapi', 'pydantic', 'api-testing'],
  'task-app': ['flask', 'sqlalchemy', 'authentication', 'web-security'],
  'production-release': ['deployment', 'logging', 'web-security'],
  'search-engine': ['hash-maps', 'big-o', 'testing'],
  'mini-interpreter': ['recursion', 'stacks-queues', 'testing'],
  'lru-cache': ['linked-lists', 'hash-maps', 'big-o'],
  'task-scheduler': ['big-o', 'stacks-queues', 'testing'],
}

export const projectGuidance: Record<string, ProjectGuidance> = {
  'csv-cleaner': {
    startingKnowledge: 'You should be able to write functions, iterate over dictionaries, catch ValueError, and explain why CSV text should not be parsed with a simple comma split.',
    milestones: {
      0: {
        instructions: ['Use csv.DictReader(io.StringIO(text)) so quoted fields and headers are parsed by the standard library.', 'Strip whitespace from name and apply title-case consistently.', 'Convert score to float and return one clean dictionary per accepted row.'],
        example: 'Input: name,score\\n asha ,88 → Output: [{"name": "Asha", "score": 88.0}]',
        hints: ['Create an empty clean list before the loop.', 'Build the cleaned name and score before appending a dictionary.'],
        testCode: 'result = clean_rows("name,score\\n asha ,88\\n")\nprint(result)', expectedOutput: "[{'name': 'Asha', 'score': 88.0}]",
      },
      1: {
        instructions: ['Treat a blank name after stripping as missing required data.', 'Reject only the affected row and continue processing later rows.', 'Document the rejection rule beside the cleaning function so callers know blank names are not silently repaired.'],
        example: 'Input: name,score\\n ,72 → Output: []',
        hints: ['Check the cleaned name before converting or appending.', 'An empty string is falsy.'],
        testCode: 'print(clean_rows("name,score\\n ,72\\n"))', expectedOutput: '[]',
      },
      2: {
        instructions: ['Catch ValueError and TypeError around field conversion, not around unrelated application code.', 'Skip malformed scores without hiding an empty valid-name check.', 'Add a mixed input proving that one bad score does not discard valid rows around it.'],
        example: 'Input rows with scores bad, 91, and no-value → only the 91 row survives.',
        hints: ['Move float(row["score"]) inside the try block.', 'Use continue inside the specific except block.'],
        testCode: 'print(clean_rows("name,score\\nravi,bad\\nmina,91\\n"))', expectedOutput: "[{'name': 'Mina', 'score': 91.0}]",
      },
      3: {
        instructions: ['Run a final fixture containing valid, blank-name, and invalid-score rows.', 'Compare both accepted values and rejection behavior, not just the printed row count.', 'Add the fixture to test_main.py and explain how you would extend it for duplicate headers.'],
        example: 'The demonstration fixture returns only Asha with a numeric 88.0 score.',
        hints: ['Use the exact sample from the reference to compare behavior.', 'Check type(result[0]["score"]) as well as its value.'],
        testCode: 'sample = "name,score\\n asha ,88\\nravi,bad\\n ,70\\n"\nresult = clean_rows(sample)\nprint(result)\nprint(type(result[0]["score"]).__name__)', expectedOutput: "[{'name': 'Asha', 'score': 88.0}]\nfloat",
      },
    },
    rubric: ['Valid rows preserve their data after deliberate normalization.', 'Blank names and invalid scores are rejected row by row.', 'Parsing, conversion, and rejection rules remain understandable and testable.', 'Tests cover valid, invalid, and mixed inputs without depending on external files.'],
    reflection: ['Which rows should be rejected rather than repaired, and who makes that decision?', 'What additional schema or encoding problems would a production CSV import need to report?'],
  },
  recommender: {
    startingKnowledge: 'You should understand sets, function return values, division, and why a simple transparent baseline should be evaluated before adding machine-learning complexity.',
    milestones: {
      0: {
        instructions: ['Represent each learner profile and lesson topic collection as a set.', 'Calculate intersection size for shared topics and union size for all distinct topics.', 'Return their ratio without rounding inside score(); round only for presentation.'],
        example: '{python, data} and {python, web} share 1 of 3 topics → 0.33 when displayed to two decimals.',
        hints: ['Use profile & lesson and profile | lesson.', 'Call len() on each resulting set.'],
        testCode: 'print(round(score({"python", "data"}, {"python", "web"}), 2))', expectedOutput: '0.33',
      },
      1: {
        instructions: ['Test identical sets, disjoint sets, and one empty set.', 'Define an explicit policy for two empty sets instead of allowing division by zero.', 'Keep the policy documented: no stated topics means no evidence for a recommendation, so return 0.0.'],
        example: 'Identical sets score 1.0; disjoint or both-empty sets score 0.0.',
        hints: ['Store the union in a variable before dividing.', 'Use a conditional expression for an empty union.'],
        testCode: 'print(score({"a"}, {"a"}))\nprint(score({"a"}, {"b"}))\nprint(score(set(), set()))', expectedOutput: '1.0\n0.0\n0.0',
      },
      2: {
        instructions: ['Attach title and topics to each candidate lesson.', 'Compute a score for every candidate and exclude candidates whose score is zero.', 'Sort by descending score and retain the title beside the score so the result can be explained.'],
        example: 'A data-visualization profile ranks Charts above SQL; unrelated lessons can be omitted.',
        hints: ['A list of (title, score) tuples is sufficient for the baseline.', 'Use sorted(..., reverse=True) or a key that sorts the score descending.'],
        testCode: 'profile = {"python", "data", "visualization"}\nlessons = [{"title": "Charts", "topics": {"data", "visualization"}}, {"title": "SQL", "topics": {"database", "web"}}]\nranked = sorted([(item["title"], score(profile, item["topics"])) for item in lessons], key=lambda item: item[1], reverse=True)\nprint(ranked)', expectedOutput: "[('Charts', 0.6666666666666666), ('SQL', 0.0)]",
      },
      3: {
        instructions: ['Evaluate at least three sample histories, including an empty profile and a profile with no matching topics.', 'Write down what the score cannot measure: lesson quality, learner goals, difficulty, and repeated exposure.', 'Add one fairness or coverage check so popular topics do not become the only visible recommendations.'],
        example: 'The final demonstration prints Charts 0.67 and SQL 0.0 before you add exclusions.',
        hints: ['Keep the raw baseline output for comparison with your filtered ranking.', 'Evaluation can begin with expected ranked titles rather than a complex metric.'],
        testCode: 'profile = {"python", "data", "visualization"}\nlessons = [{"title": "Charts", "topics": {"data", "visualization"}}, {"title": "SQL", "topics": {"database", "web"}}]\nfor lesson in lessons:\n    print(lesson["title"], round(score(profile, lesson["topics"]), 2))', expectedOutput: 'Charts 0.67\nSQL 0.0',
      },
    },
    rubric: ['Jaccard similarity is correct for overlap, disjoint, identical, and empty inputs.', 'Rankings remain inspectable and can be explained in plain language.', 'Evaluation includes cold-start and no-match histories.', 'Limitations and coverage risks are documented beside the demonstration.'],
    reflection: ['When would a learner be poorly served by optimizing only for topic overlap?', 'What is the smallest evaluation dataset that could reveal a systematic coverage problem?'],
  },
  'production-release': {
    startingKnowledge: 'You should understand environment configuration, debug-mode risks, migrations, structured health checks, logging, and why rollback is a rehearsed procedure rather than a button.',
    milestones: {
      0: {
        instructions: ['Disable debug explicitly in the production configuration.', 'Represent secrets as environment-backed references, never literal credentials in source.', 'Record allowed hosts and other environment-specific values outside the committed configuration.'],
        example: 'debug is False and secret_from_environment is True; no secret value appears in the dictionary.',
        hints: ['The configuration should contain evidence of the source, not the secret itself.', 'Check the debug flag with assert not release["debug"].'],
        testCode: 'print(release["debug"])\nprint(release["secret_from_environment"])', expectedOutput: 'False\nTrue',
      },
      1: {
        instructions: ['Test migrations against a staging copy rather than an empty development database.', 'Expose a health route that verifies the application and required dependencies.', 'Document static-asset collection and the production WSGI or ASGI server command.'],
        example: 'migrations_checked is True and healthcheck is the explicit path /health.',
        hints: ['A health path should be stable enough for the deployment platform to call.', 'A passing health check must not require debug mode.'],
        testCode: 'print(release["migrations_checked"])\nprint(release["healthcheck"])', expectedOutput: 'True\n/health',
      },
      2: {
        instructions: ['Identify the previous known-good artifact and the exact redeployment or restoration command.', 'Define who may approve a rollback and which signals trigger it.', 'Check that database rollback compatibility is addressed; code redeployment alone may not reverse a migration.'],
        example: 'rollback_ready is true only after the previous artifact and data-compatibility procedure are documented.',
        hints: ['A checkbox is evidence of a procedure, not a substitute for one.', 'Add a link to the runbook in your downloaded README.'],
        testCode: 'assert release["rollback_ready"]\nassert not release["debug"]\nprint("Rollback evidence recorded")', expectedOutput: 'Rollback evidence recorded',
      },
      3: {
        instructions: ['Run every release assertion together and preserve the final checklist output.', 'Perform the staging health check, migration verification, and rollback drill before approval.', 'Write the post-release observation window, log locations, alert owners, and incident handoff in the runbook.'],
        example: 'All checks pass and the program prints Release checklist complete.',
        hints: ['Exclude debug from the all-positive configuration assertion because False is desired.', 'Use assert all(value for key, value in release.items() if key != "debug").'],
        testCode: 'assert not release["debug"]\nassert all(value for key, value in release.items() if key != "debug")\nprint("Release checklist complete")', expectedOutput: 'Release checklist complete',
      },
    },
    rubric: ['Production configuration contains no debug mode or embedded secrets.', 'Migrations, static assets, health checks, and production serving are verified in staging.', 'Rollback covers application artifacts and database compatibility.', 'Observation, ownership, and incident procedures are written and assigned.'],
    reflection: ['Which failure would be visible in logs but not in a basic health endpoint?', 'What database change would make your rollback plan unsafe or irreversible?'],
  },
  'mini-interpreter': {
    startingKnowledge: 'You should understand recursion, numeric operators, exceptions, and the difference between evaluating trusted syntax and executing arbitrary Python with eval.',
    milestones: {
      0: {
        instructions: ['Parse the input in eval mode and visit the resulting Expression node.', 'Accept only numeric Constant values; reject names, calls, strings, and boolean values.', 'Return a single numeric literal without using Python eval.'],
        example: 'evaluate("42") returns the integer 42; evaluate("name") raises ValueError.',
        hints: ['ast.parse(expression, mode="eval") returns an Expression wrapper.', 'Use type(node.value) in (int, float) to exclude bool.'],
        testCode: 'print(evaluate("42"))', expectedOutput: '42',
      },
      1: {
        instructions: ['Map ast.Add, ast.Sub, and ast.Mult to operator functions.', 'Recursively evaluate left and right operands before applying the operator.', 'Let Python’s AST enforce multiplication precedence rather than writing a separate left-to-right evaluator.'],
        example: 'evaluate("2 + 3 * 4") returns 14, not 20.',
        hints: ['Check isinstance(node, ast.BinOp).', 'Look up the operator by type(node.op).'],
        testCode: 'print(evaluate("2 + 3 * 4"))\nprint(evaluate("10 - 2 * 3"))', expectedOutput: '14\n4',
      },
      2: {
        instructions: ['Reject every unsupported node and operator explicitly, including division until you design its error policy.', 'Convert parser SyntaxError into the interpreter’s documented ValueError interface.', 'Never broaden the evaluator to arbitrary attributes, function calls, or names.'],
        example: 'Both "2 +" and "2 / 0" produce a controlled ValueError rather than executing code or leaking a parser traceback.',
        hints: ['Wrap ast.parse in try/except SyntaxError.', 'Raise ValueError("Unsupported expression") for unsupported nodes.'],
        testCode: 'for expression in ["2 +", "2 / 0"]:\n    try:\n        evaluate(expression)\n    except ValueError:\n        print("Rejected")', expectedOutput: 'Rejected\nRejected',
      },
      3: {
        instructions: ['Run a table of valid expressions and invalid structures, including floats and nested parentheses.', 'Add assertions for numeric results and controlled failures to test_main.py.', 'Explain the supported grammar and why eval would violate the security boundary.'],
        example: 'Valid: 2 + 3 * 4 = 14. Invalid: names, function calls, malformed syntax, and unsupported division.',
        hints: ['Use ast.dump during local debugging to inspect node shapes.', 'Test type(result) as well as value for an integer and a float.'],
        testCode: 'print(evaluate("(2 + 3) * 4"))\nprint(evaluate("1.5 + 2"))\ntry:\n    evaluate("print(3)")\nexcept ValueError:\n    print("Call rejected")', expectedOutput: '20\n3.5\nCall rejected',
      },
    },
    rubric: ['Only the documented numeric grammar is accepted.', 'Operator precedence and parentheses produce correct results.', 'Malformed and unsupported input fails with controlled ValueError.', 'Tests demonstrate that eval and arbitrary calls are unnecessary.'],
    reflection: ['Which new operator could you add safely, and what new edge cases would it introduce?', 'Where would a tokenizer or recursive-descent parser become preferable to Python’s ast module?'],
  },
}
