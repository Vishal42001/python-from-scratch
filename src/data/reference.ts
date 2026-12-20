export type ReferenceItem = {
  category: 'Built-ins' | 'Strings' | 'Lists' | 'Dictionaries' | 'Sets'
  name: string
  signature: string
  description: string
  example: string
}

export const referenceItems: ReferenceItem[] = [
  { category: 'Built-ins', name: 'print', signature: 'print(*values, sep=" ", end="\\n")', description: 'Displays values separated by sep and ending with end.', example: 'print("Python", 3)' },
  { category: 'Built-ins', name: 'len', signature: 'len(value)', description: 'Returns the number of items in a collection or characters in a string.', example: 'len("learn")  # 5' },
  { category: 'Built-ins', name: 'type', signature: 'type(value)', description: 'Returns the type of a value.', example: 'type(3.5)  # float' },
  { category: 'Built-ins', name: 'input', signature: 'input(prompt="")', description: 'Reads a line from the user and returns it as a string.', example: 'name = input("Name: ")' },
  { category: 'Built-ins', name: 'range', signature: 'range(start, stop, step=1)', description: 'Creates an immutable sequence of integers, excluding stop.', example: 'list(range(1, 5))  # [1, 2, 3, 4]' },
  { category: 'Built-ins', name: 'int', signature: 'int(value=0)', description: 'Converts a compatible value to an integer.', example: 'int("42")  # 42' },
  { category: 'Built-ins', name: 'float', signature: 'float(value=0.0)', description: 'Converts a compatible value to a floating-point number.', example: 'float("3.5")  # 3.5' },
  { category: 'Built-ins', name: 'str', signature: 'str(value="")', description: 'Converts a value to its string representation.', example: 'str(42)  # "42"' },
  { category: 'Built-ins', name: 'bool', signature: 'bool(value=False)', description: 'Returns the truth value of an object.', example: 'bool([])  # False' },
  { category: 'Built-ins', name: 'list', signature: 'list(iterable=())', description: 'Creates a list from an iterable.', example: 'list("abc")  # ["a", "b", "c"]' },
  { category: 'Built-ins', name: 'tuple', signature: 'tuple(iterable=())', description: 'Creates a tuple from an iterable.', example: 'tuple([1, 2])  # (1, 2)' },
  { category: 'Built-ins', name: 'dict', signature: 'dict(...)', description: 'Creates a dictionary from pairs, another mapping, or keyword arguments.', example: 'dict(name="Maya")' },
  { category: 'Built-ins', name: 'set', signature: 'set(iterable=())', description: 'Creates a set of unique values.', example: 'set([1, 1, 2])  # {1, 2}' },
  { category: 'Built-ins', name: 'sum', signature: 'sum(iterable, start=0)', description: 'Adds the items of an iterable to start.', example: 'sum([2, 4, 6])  # 12' },
  { category: 'Built-ins', name: 'min', signature: 'min(iterable)', description: 'Returns the smallest item.', example: 'min([8, 3, 5])  # 3' },
  { category: 'Built-ins', name: 'max', signature: 'max(iterable)', description: 'Returns the largest item.', example: 'max([8, 3, 5])  # 8' },
  { category: 'Built-ins', name: 'abs', signature: 'abs(number)', description: 'Returns a number’s absolute value.', example: 'abs(-7)  # 7' },
  { category: 'Built-ins', name: 'round', signature: 'round(number, digits=None)', description: 'Rounds a number to the requested precision.', example: 'round(3.14159, 2)  # 3.14' },
  { category: 'Built-ins', name: 'sorted', signature: 'sorted(iterable, key=None, reverse=False)', description: 'Returns a new sorted list without changing the original iterable.', example: 'sorted([3, 1, 2])  # [1, 2, 3]' },
  { category: 'Built-ins', name: 'reversed', signature: 'reversed(sequence)', description: 'Returns an iterator that visits a sequence in reverse.', example: 'list(reversed([1, 2, 3]))' },
  { category: 'Built-ins', name: 'enumerate', signature: 'enumerate(iterable, start=0)', description: 'Produces index–value pairs while iterating.', example: 'list(enumerate("py"))  # [(0, "p"), (1, "y")]' },
  { category: 'Built-ins', name: 'zip', signature: 'zip(*iterables)', description: 'Pairs items from several iterables, stopping at the shortest.', example: 'list(zip([1, 2], "ab"))' },
  { category: 'Built-ins', name: 'map', signature: 'map(function, iterable)', description: 'Applies a function to every item and returns an iterator.', example: 'list(map(str, [1, 2]))' },
  { category: 'Built-ins', name: 'filter', signature: 'filter(function, iterable)', description: 'Keeps items for which the function returns true.', example: 'list(filter(lambda n: n > 2, [1, 2, 3]))' },
  { category: 'Built-ins', name: 'any', signature: 'any(iterable)', description: 'Returns True when at least one item is truthy.', example: 'any([False, True])  # True' },
  { category: 'Built-ins', name: 'all', signature: 'all(iterable)', description: 'Returns True when every item is truthy.', example: 'all([True, True])  # True' },
  { category: 'Built-ins', name: 'open', signature: 'open(path, mode="r", encoding=None)', description: 'Opens a file and returns a file object. Prefer using it with with.', example: 'with open("notes.txt", encoding="utf-8") as f: ...' },

  { category: 'Strings', name: 'upper', signature: 'text.upper()', description: 'Returns a copy with all characters uppercase.', example: '"Python".upper()  # PYTHON' },
  { category: 'Strings', name: 'lower', signature: 'text.lower()', description: 'Returns a copy with all characters lowercase.', example: '"Python".lower()  # python' },
  { category: 'Strings', name: 'strip', signature: 'text.strip(chars=None)', description: 'Removes leading and trailing whitespace or chosen characters.', example: '"  hi  ".strip()  # "hi"' },
  { category: 'Strings', name: 'split', signature: 'text.split(sep=None)', description: 'Splits text into a list of parts.', example: '"a,b".split(",")  # ["a", "b"]' },
  { category: 'Strings', name: 'join', signature: 'separator.join(iterable)', description: 'Joins string items using the separator.', example: '", ".join(["a", "b"])  # "a, b"' },
  { category: 'Strings', name: 'replace', signature: 'text.replace(old, new)', description: 'Returns text with occurrences of old replaced by new.', example: '"a-b".replace("-", "+")' },
  { category: 'Strings', name: 'find', signature: 'text.find(substring)', description: 'Returns the first matching index or -1 when absent.', example: '"python".find("th")  # 2' },
  { category: 'Strings', name: 'startswith', signature: 'text.startswith(prefix)', description: 'Checks whether text begins with prefix.', example: '"python".startswith("py")  # True' },
  { category: 'Strings', name: 'endswith', signature: 'text.endswith(suffix)', description: 'Checks whether text ends with suffix.', example: '"main.py".endswith(".py")  # True' },
  { category: 'Strings', name: 'title', signature: 'text.title()', description: 'Returns a title-cased copy.', example: '"learn python".title()' },
  { category: 'Strings', name: 'count', signature: 'text.count(substring)', description: 'Counts non-overlapping occurrences.', example: '"banana".count("an")  # 2' },
  { category: 'Strings', name: 'isdigit', signature: 'text.isdigit()', description: 'Checks whether all characters are digits and the string is non-empty.', example: '"42".isdigit()  # True' },

  { category: 'Lists', name: 'append', signature: 'items.append(value)', description: 'Adds one value to the end of the list.', example: 'items = [1]; items.append(2)' },
  { category: 'Lists', name: 'extend', signature: 'items.extend(iterable)', description: 'Adds every item from an iterable.', example: 'items = [1]; items.extend([2, 3])' },
  { category: 'Lists', name: 'insert', signature: 'items.insert(index, value)', description: 'Inserts a value before an index.', example: 'items = [1, 3]; items.insert(1, 2)' },
  { category: 'Lists', name: 'remove', signature: 'items.remove(value)', description: 'Removes the first occurrence of value.', example: 'items = [1, 2]; items.remove(1)' },
  { category: 'Lists', name: 'pop', signature: 'items.pop(index=-1)', description: 'Removes and returns an item, defaulting to the last.', example: 'items = [1, 2]; items.pop()  # 2' },
  { category: 'Lists', name: 'clear', signature: 'items.clear()', description: 'Removes every item.', example: 'items = [1, 2]; items.clear()' },
  { category: 'Lists', name: 'sort', signature: 'items.sort(key=None, reverse=False)', description: 'Sorts the list in place and returns None.', example: 'items = [3, 1]; items.sort()' },
  { category: 'Lists', name: 'reverse', signature: 'items.reverse()', description: 'Reverses the list in place.', example: 'items = [1, 2]; items.reverse()' },
  { category: 'Lists', name: 'index', signature: 'items.index(value)', description: 'Returns the first index of value or raises ValueError.', example: '[4, 8].index(8)  # 1' },
  { category: 'Lists', name: 'count', signature: 'items.count(value)', description: 'Counts occurrences of value.', example: '[1, 1, 2].count(1)  # 2' },
  { category: 'Lists', name: 'copy', signature: 'items.copy()', description: 'Returns a shallow copy of the list.', example: 'new_items = items.copy()' },

  { category: 'Dictionaries', name: 'get', signature: 'data.get(key, default=None)', description: 'Returns a key’s value or a default when the key is absent.', example: '{"a": 1}.get("b", 0)  # 0' },
  { category: 'Dictionaries', name: 'keys', signature: 'data.keys()', description: 'Returns a dynamic view of the keys.', example: 'list({"a": 1}.keys())' },
  { category: 'Dictionaries', name: 'values', signature: 'data.values()', description: 'Returns a dynamic view of the values.', example: 'list({"a": 1}.values())' },
  { category: 'Dictionaries', name: 'items', signature: 'data.items()', description: 'Returns a dynamic view of key–value pairs.', example: 'for key, value in data.items(): ...' },
  { category: 'Dictionaries', name: 'update', signature: 'data.update(other)', description: 'Adds or replaces entries from another mapping.', example: 'data.update({"level": 2})' },
  { category: 'Dictionaries', name: 'pop', signature: 'data.pop(key, default)', description: 'Removes a key and returns its value.', example: 'data.pop("old_key", None)' },
  { category: 'Dictionaries', name: 'setdefault', signature: 'data.setdefault(key, default)', description: 'Returns an existing value or inserts and returns default.', example: 'data.setdefault("tags", [])' },
  { category: 'Dictionaries', name: 'clear', signature: 'data.clear()', description: 'Removes every entry.', example: 'data.clear()' },

  { category: 'Sets', name: 'add', signature: 'values.add(value)', description: 'Adds a value if it is not already present.', example: 'values = {1}; values.add(2)' },
  { category: 'Sets', name: 'discard', signature: 'values.discard(value)', description: 'Removes a value when present without raising if absent.', example: 'values.discard(2)' },
  { category: 'Sets', name: 'union', signature: 'values.union(other)', description: 'Returns values present in either set.', example: '{1, 2} | {2, 3}' },
  { category: 'Sets', name: 'intersection', signature: 'values.intersection(other)', description: 'Returns values present in both sets.', example: '{1, 2} & {2, 3}' },
  { category: 'Sets', name: 'difference', signature: 'values.difference(other)', description: 'Returns values in the first set but not the other.', example: '{1, 2} - {2, 3}' },
]

export const referenceCategories = ['All', 'Built-ins', 'Strings', 'Lists', 'Dictionaries', 'Sets'] as const
