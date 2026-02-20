/* ════════════════════════════════════════
   PyMock – Quiz Engine (quiz.js)
   100+ Questions across 5 categories
   ════════════════════════════════════════ */

"use strict";

// CodeMirror editor instances (initialized in DOMContentLoaded)
let playgroundEditor;
let cfEditor;

// ─── DATA STORE ─────────────────────────────────────────────────────────────

const CATEGORIES = [
  {
    id: "output",
    title: "Output Prediction",
    icon: "fas fa-terminal",
    color: "#5b8af5",
    desc: "Read the code and predict what Python will output.",
    difficulty: "medium",
    questions: [],
  },
  {
    id: "concepts",
    title: "Python Concepts",
    icon: "fas fa-brain",
    color: "#a78bfa",
    desc: "Test your understanding of core Python concepts and theory.",
    difficulty: "easy",
    questions: [],
  },
  {
    id: "debug",
    title: "Debug & Fix",
    icon: "fas fa-bug",
    color: "#f87171",
    desc: "Spot the bug, understand errors, and suggest the fix.",
    difficulty: "hard",
    questions: [],
  },
  {
    id: "oop",
    title: "OOP & Advanced",
    icon: "fas fa-cubes",
    color: "#fbbf24",
    desc: "Object-Oriented Python, decorators, generators and more.",
    difficulty: "hard",
    questions: [],
  },
  {
    id: "coding",
    title: "Fill the Gap",
    icon: "fas fa-code",
    color: "#34d399",
    desc: "Complete the missing code or pick the right MCQ answer.",
    difficulty: "medium",
    questions: [],
  },
];

// ─── SECTION A – OUTPUT PREDICTION ────────────────────────────────────────

CATEGORIES[0].questions = [
  {
    text: "What is the output of the following code?",
    code: "x = [1, 2, 3]\nprint(x * 2)",
    type: "mcq",
    options: ["[2,4,6]", "[1,2,3,1,2,3]", "Error", "None"],
    answer: 1,
    explanation: "The * operator on a list repeats the list. [1,2,3]*2 → [1,2,3,1,2,3].",
  },
  {
    text: "What does this print?",
    code: "print(type({}))",
    type: "mcq",
    options: ["<class 'list'>", "<class 'set'>", "<class 'dict'>", "<class 'tuple'>"],
    answer: 2,
    explanation: "{} creates an empty dict, NOT a set. type({}) → <class 'dict'>.",
  },
  {
    text: "What is the output?",
    code: 'a = "5"\nb = 2\nprint(a * b)',
    type: "mcq",
    options: ["10", "55", "Error", "25"],
    answer: 1,
    explanation: "String repetition: '5' * 2 → '55'. `a` is a string, so * repeats it.",
  },
  {
    text: "What does the following print?",
    code: "print(10 // 3)",
    type: "mcq",
    options: ["3.33", "3", "4", "3.0"],
    answer: 1,
    explanation: "// is floor (integer) division. 10//3 = 3.",
  },
  {
    text: "What are the two outputs here?",
    code: "def func(x, l=[]):\n    l.append(x)\n    return l\n\nprint(func(1))\nprint(func(2))",
    type: "mcq",
    options: ["[1]  [2]", "[1]  [1, 2]", "Error", "None"],
    answer: 1,
    explanation: "Mutable default arguments are shared across calls! The same list `l` is reused, so it accumulates.",
  },
  {
    text: "What is the output?",
    code: "print(bool([]))",
    type: "mcq",
    options: ["True", "False", "Error", "None"],
    answer: 1,
    explanation: "An empty list is falsy in Python. bool([]) → False.",
  },
  {
    text: "What does this print?",
    code: 'print("Hello"[-1])',
    type: "mcq",
    options: ["H", "o", "Error", "None"],
    answer: 1,
    explanation: "Negative indexing: index -1 is the last character, 'o'.",
  },
  {
    text: "What does `a` contain after this runs?",
    code: "a = [1,2,3]\nb = a\nb.append(4)\nprint(a)",
    type: "mcq",
    options: ["[1,2,3]", "[1,2,3,4]", "Error", "None"],
    answer: 1,
    explanation: "b = a creates a reference, not a copy. Both variables point to the same list.",
  },
  {
    text: "What is the output?",
    code: "print(2 ** 3 ** 2)",
    type: "mcq",
    options: ["64", "512", "36", "256"],
    answer: 1,
    explanation: "** is right-associative: 3**2=9, then 2**9=512.",
  },
  {
    text: "What is the output of this for-else construct?",
    code: "for i in range(3):\n    print(i)\nelse:\n    print('Done')",
    type: "mcq",
    options: ["0 1 2", "0 1 2 Done", "Done", "Error"],
    answer: 1,
    explanation: "The else block runs after the for loop completes normally. Output: 0, 1, 2, Done.",
  },
  {
    text: "What does this list comprehension return?",
    code: "x = [1, 2, 3]\nprint([i*i for i in x if i % 2])",
    type: "mcq",
    options: ["[1, 4, 9]", "[1, 9]", "[4]", "Error"],
    answer: 1,
    explanation: "Only odd values (1, 3) pass `if i % 2`. Then squared: [1, 9].",
  },
  {
    text: "What is the output?",
    code: "a = (1, 2, [3, 4])\na[2].append(5)\nprint(a)",
    type: "mcq",
    options: ["Error", "(1, 2, [3, 4])", "(1, 2, [3, 4, 5])", "None"],
    answer: 2,
    explanation: "Tuples are immutable but the list inside them is mutable. a[2] is a list, so .append() works.",
  },
  {
    text: "What does this print?",
    code: 'print("abc" > "abd")',
    type: "mcq",
    options: ["True", "False", "Error", "None"],
    answer: 1,
    explanation: "String comparison is lexicographic. 'c' < 'd', so 'abc' < 'abd'. Result: False.",
  },
  {
    text: "What type does x have?",
    code: "x = {1, 2, 3}\nprint(type(x))",
    type: "mcq",
    options: ["<class 'list'>", "<class 'dict'>", "<class 'set'>", "<class 'tuple'>"],
    answer: 2,
    explanation: "{1,2,3} creates a set. An empty {} creates a dict.",
  },
  {
    text: "What is the output?",
    code: "def f(a, b, c=5):\n    return a + b + c\n\nprint(f(1, c=3, b=2))",
    type: "mcq",
    options: ["6", "8", "Error", "10"],
    answer: 0,
    explanation: "a=1, b=2, c=3 → 1+2+3=6. Keyword arguments override defaults.",
  },
  {
    text: "What is printed?",
    code: "print([i for i in range(3)])",
    type: "mcq",
    options: ["[0,1,2]", "[1,2,3]", "(0,1,2)", "Error"],
    answer: 0,
    explanation: "range(3) generates 0,1,2. List comprehension wraps in [].",
  },
  {
    text: "What does bool(\"False\") return?",
    code: 'print(bool("False"))',
    type: "mcq",
    options: ["False", "True", "Error", "None"],
    answer: 1,
    explanation: "Any non-empty string is truthy, even the string 'False'. bool('False') → True.",
  },
  {
    text: "Is 0.1 + 0.2 exactly equal to 0.3?",
    code: "print(0.1 + 0.2 == 0.3)",
    type: "mcq",
    options: ["True", "False", "Error", "None"],
    answer: 1,
    explanation: "Floating-point arithmetic: 0.1 + 0.2 = 0.30000000000000004, NOT 0.3. Result: False.",
  },
  {
    text: "What does set intersection return here?",
    code: "print({1,2,3} & {2,3,4})",
    type: "mcq",
    options: ["{1,2,3,4}", "{2,3}", "{1,4}", "Error"],
    answer: 1,
    explanation: "& operator returns the intersection — elements in both sets: {2, 3}.",
  },
  {
    text: "What prints after this runs?",
    code: 'x = "hello"\nprint(x.upper()[::-1])',
    type: "mcq",
    options: ["HELLO", "OLLEH", "hello", "Error"],
    answer: 1,
    explanation: "'hello'.upper() → 'HELLO', then [::-1] reverses it → 'OLLEH'.",
  },
];

// ─── SECTION B – CONCEPTS ────────────────────────────────────────────────

CATEGORIES[1].questions = [
  {
    text: "Which data type is immutable in Python?",
    code: null,
    type: "mcq",
    options: ["list", "dict", "set", "tuple"],
    answer: 3,
    explanation: "Tuples are immutable. Lists, dicts, and sets are mutable.",
  },
  {
    text: "Which keyword is used to handle exceptions?",
    code: null,
    type: "mcq",
    options: ["catch", "except", "error", "handle"],
    answer: 1,
    explanation: "Python uses `except` (not `catch` like Java/JS).",
  },
  {
    text: "What does len() return for a string?",
    code: null,
    type: "mcq",
    options: ["Memory size", "Number of characters", "Type name", "Index of last char"],
    answer: 1,
    explanation: "len() returns the number of items — characters for strings.",
  },
  {
    text: "What is the return type of input()?",
    code: null,
    type: "mcq",
    options: ["int", "float", "str", "bool"],
    answer: 2,
    explanation: "input() always returns a string. Use int() or float() to convert.",
  },
  {
    text: "Which Python collection is unordered?",
    code: null,
    type: "mcq",
    options: ["list", "tuple", "set", "string"],
    answer: 2,
    explanation: "Sets are unordered collections of unique elements.",
  },
  {
    text: "Which brackets are used for list comprehension?",
    code: null,
    type: "mcq",
    options: ["{}", "[]", "()", "<>"],
    answer: 1,
    explanation: "List comprehension uses []. {} creates dict/set comprehensions. () creates generators.",
  },
  {
    text: "What keyword defines a function in Python?",
    code: null,
    type: "mcq",
    options: ["function", "define", "def", "fun"],
    answer: 2,
    explanation: "`def` is the keyword. Example: def my_func():",
  },
  {
    text: "Which keyword exits a loop immediately?",
    code: null,
    type: "mcq",
    options: ["pass", "continue", "break", "stop"],
    answer: 2,
    explanation: "`break` exits the nearest enclosing loop. `continue` skips to next iteration.",
  },
  {
    text: "Which module provides math functions like sqrt()?",
    code: null,
    type: "mcq",
    options: ["math", "random", "sys", "os"],
    answer: 0,
    explanation: "The `math` module provides mathematical functions. import math; math.sqrt(16) → 4.0",
  },
  {
    text: "What is the correct file extension for Python scripts?",
    code: null,
    type: "mcq",
    options: [".pt", ".py", ".python", ".p"],
    answer: 1,
    explanation: "Python source files use .py extension.",
  },
  {
    text: "What is the difference between `is` and `==` in Python?",
    code: null,
    type: "mcq",
    options: [
      "They are identical in behaviour",
      "`==` checks identity, `is` checks equality",
      "`is` checks object identity (same memory), `==` checks value equality",
      "`is` only works for numbers",
    ],
    answer: 2,
    explanation: "`is` checks if two variables point to the same object. `==` checks if their values are equal.",
  },
  {
    text: "What does a shallow copy do?",
    code: null,
    type: "mcq",
    options: [
      "Creates a completely independent copy of all nested objects",
      "Copies the outer object but nested objects are still shared references",
      "Returns None",
      "Same as assignment",
    ],
    answer: 1,
    explanation: "Shallow copy duplicates the top-level container. Nested mutable objects are still shared. Use copy.deepcopy() for a true independent copy.",
  },
  {
    text: "What does a function return if it has no return statement?",
    code: null,
    type: "mcq",
    options: ["0", "False", "None", "Error"],
    answer: 2,
    explanation: "Functions without an explicit return statement implicitly return None.",
  },
  {
    text: "What does LEGB stand for in Python scope resolution?",
    code: null,
    type: "mcq",
    options: [
      "List, Enclosing, Global, Builtin",
      "Local, Enclosing, Global, Builtin",
      "Loop, Enclosing, Group, Builtin",
      "Local, External, Global, Builtin",
    ],
    answer: 1,
    explanation: "LEGB is the lookup order: Local → Enclosing function → Global → Built-in.",
  },
  {
    text: "What is a Python decorator?",
    code: null,
    type: "mcq",
    options: [
      "A class that inherits from another class",
      "A function that takes a function and returns a modified version of it",
      "A type of comment",
      "A keyword to define private methods",
    ],
    answer: 1,
    explanation: "Decorators wrap a function to extend its behaviour without modifying it. Used with @syntax.",
  },
  {
    text: "What makes a generator different from a list?",
    code: null,
    type: "mcq",
    options: [
      "Generators store all values in memory",
      "Generators can only hold numbers",
      "Generators produce values lazily one at a time, saving memory",
      "Generators are faster for random access",
    ],
    answer: 2,
    explanation: "Generators use `yield` and produce values on demand — perfect for large datasets.",
  },
  {
    text: "What is the GIL in Python?",
    code: null,
    type: "mcq",
    options: [
      "Global Import Library",
      "A mutex that allows only one thread at a time to execute Python bytecode",
      "A garbage collection system",
      "A type of loop",
    ],
    answer: 1,
    explanation: "The Global Interpreter Lock (GIL) prevents true multi-threading in CPython. Use multiprocessing for CPU-bound parallelism.",
  },
  {
    text: "What is monkey patching?",
    code: null,
    type: "mcq",
    options: [
      "A bug in Python loops",
      "Dynamically modifying a class or module at runtime",
      "A method for sorting data",
      "Testing with mock data",
    ],
    answer: 1,
    explanation: "Monkey patching is dynamically replacing attributes/methods of existing code at runtime.",
  },
  {
    text: "Which best describes *args in Python?",
    code: null,
    type: "mcq",
    options: [
      "A named keyword argument",
      "A way to receive any number of positional arguments as a tuple",
      "A way to receive any number of keyword arguments as a dict",
      "A pointer to a variable",
    ],
    answer: 1,
    explanation: "*args packs extra positional arguments into a tuple. **kwargs packs keyword arguments into a dict.",
  },
  {
    text: "Which operator is used for unpacking iterables?",
    code: null,
    type: "mcq",
    options: ["**", "*", "//", "@"],
    answer: 1,
    explanation: "The * operator unpacks iterables. E.g., a, *b, c = [1,2,3,4] → b=[2,3].",
  },
];

// ─── SECTION C – DEBUG & FIX ─────────────────────────────────────────────

CATEGORIES[2].questions = [
  {
    text: "What is wrong with this function?",
    code: "def add_items(item, lst=[]):\n    lst.append(item)\n    return lst",
    type: "mcq",
    options: [
      "Missing return type annotation",
      "The default mutable argument `lst=[]` is shared across calls",
      "append() doesn't exist on lists",
      "No bug — this works correctly",
    ],
    answer: 1,
    explanation: "Mutable default arguments are a classic Python gotcha. Use `lst=None` and `if lst is None: lst=[]` inside the function.",
  },
  {
    text: "What is the output of this code?",
    code: "for i in range(5):\n    pass\nprint(i)",
    type: "mcq",
    options: ["0", "4", "5", "Error"],
    answer: 1,
    explanation: "The loop variable `i` persists after the loop ends. Last value of range(5) is 4.",
  },
  {
    text: "What error does this cause and why?",
    code: "x = [1,2,3]\nprint(x.pop(5))",
    type: "mcq",
    options: ["ValueError", "IndexError", "KeyError", "TypeError"],
    answer: 1,
    explanation: "pop(5) tries to remove index 5 from a 3-element list → IndexError: pop index out of range.",
  },
  {
    text: "What error occurs here?",
    code: 'd = {"a":1}\nprint(d["b"])',
    type: "mcq",
    options: ["IndexError", "ValueError", "KeyError", "AttributeError"],
    answer: 2,
    explanation: "Accessing a non-existent key with [] raises a KeyError. Use d.get('b') for safe access.",
  },
  {
    text: "What is the safest way to access a dictionary key that may not exist?",
    code: null,
    type: "mcq",
    options: ["d[key]", "d.get(key)", "d.fetch(key)", "d.find(key)"],
    answer: 1,
    explanation: "d.get(key) returns None if the key doesn't exist, instead of raising a KeyError.",
  },
  {
    text: "What is the fix for this infinite recursion?",
    code: "def f(n):\n    return f(n-1)",
    type: "mcq",
    options: [
      "Add a loop inside",
      "Add a base case like: if n <= 0: return 0",
      "Use a list instead",
      "Add a print statement",
    ],
    answer: 1,
    explanation: "Every recursive function needs a base case to stop. Without it, Python hits the recursion limit.",
  },
  {
    text: "Why does this code fail?",
    code: "if x = 5:\n    print('Hi')",
    type: "mcq",
    options: [
      "x is not defined",
      "= is assignment, not comparison. Use == instead",
      "print needs parentheses",
      "if requires else",
    ],
    answer: 1,
    explanation: "SyntaxError: = is assignment. Use == for comparison in conditions.",
  },
  {
    text: "Which improved version is more efficient for checking primes?",
    code: "# Original: O(n)\ndef is_prime(n):\n    for i in range(2, n): ...",
    type: "mcq",
    options: [
      "Check divisors up to n//2",
      "Check divisors up to sqrt(n)",
      "Use modulo 10",
      "Use a sorted list",
    ],
    answer: 1,
    explanation: "If n has a factor > √n, it also has one < √n. So checking up to int(n**0.5)+1 is O(√n).",
  },
  {
    text: "What error does this cause?",
    code: "print('Hello' + 5)",
    type: "mcq",
    options: ["ValueError", "TypeError", "SyntaxError", "NameError"],
    answer: 1,
    explanation: "You can't concatenate str and int directly. Use str(5) or f-strings: f'Hello {5}'.",
  },
  {
    text: "What exception is thrown here?",
    code: "def divide(a, b):\n    return a / b\n\ndivide(10, 0)",
    type: "mcq",
    options: ["ValueError", "RuntimeError", "ZeroDivisionError", "ArithmeticError"],
    answer: 2,
    explanation: "Dividing by zero raises ZeroDivisionError. Catch it with except ZeroDivisionError.",
  },
  {
    text: "What's wrong with this code?",
    code: "my_list = [1, 2, 3]\nfor item in my_list:\n    if item == 2:\n        my_list.remove(item)",
    type: "mcq",
    options: [
      "remove() doesn't exist",
      "Modifying a list while iterating can skip elements",
      "The condition is wrong",
      "Nothing — it's correct",
    ],
    answer: 1,
    explanation: "Never modify a list while iterating. Create a copy: `for item in my_list[:]` or use a list comprehension.",
  },
  {
    text: "What is the output after this runs?",
    code: "try:\n    x = int('abc')\nexcept ValueError:\n    x = -1\nprint(x)",
    type: "mcq",
    options: ["0", "abc", "-1", "Error"],
    answer: 2,
    explanation: "int('abc') raises ValueError, which is caught, setting x = -1.",
  },
];

// ─── SECTION D – OOP & ADVANCED ──────────────────────────────────────────

CATEGORIES[3].questions = [
  {
    text: "What is method overloading in Python?",
    code: null,
    type: "mcq",
    options: [
      "Defining the same method multiple times with different parameter types",
      "Python doesn't support traditional overloading; use default args or *args instead",
      "Using @overload decorator from the typing module only",
      "Having two classes with the same method name",
    ],
    answer: 1,
    explanation: "Python doesn't support traditional method overloading. You simulate it with default arguments or *args.",
  },
  {
    text: "What is method overriding?",
    code: null,
    type: "mcq",
    options: [
      "Calling a parent class method",
      "A child class provides a specific implementation of a method already defined in a parent class",
      "Making a method private",
      "Using @property decorator",
    ],
    answer: 1,
    explanation: "Overriding means redefining a parent method in a subclass with the same name.",
  },
  {
    text: "What is the key difference between @staticmethod and @classmethod?",
    code: null,
    type: "mcq",
    options: [
      "Static methods have access to the class, classmethods don't",
      "@classmethod receives the class (cls) as first arg; @staticmethod receives nothing",
      "They are identical",
      "@staticmethod can only be called on instances",
    ],
    answer: 1,
    explanation: "@classmethod gets `cls` (the class) automatically; @staticmethod is a plain function inside the class namespace.",
  },
  {
    text: "What is __init__ in Python?",
    code: null,
    type: "mcq",
    options: [
      "A special import statement",
      "The constructor method called when an object is created",
      "A method to delete an object",
      "Used to compare objects",
    ],
    answer: 1,
    explanation: "__init__ is the initializer/constructor called automatically when a new object is created.",
  },
  {
    text: "What does __str__ do?",
    code: null,
    type: "mcq",
    options: [
      "Converts the object to bytes",
      "Returns a human-readable string representation used by print()",
      "Compares two strings",
      "Defines the length of the object",
    ],
    answer: 1,
    explanation: "__str__ is called by str() and print(). Define it to give objects a readable string representation.",
  },
  {
    text: "What is multiple inheritance?",
    code: null,
    type: "mcq",
    options: [
      "A class with multiple instances",
      "When a class inherits from more than one parent class",
      "Having multiple constructors",
      "A class inside another class",
    ],
    answer: 1,
    explanation: "Python supports multiple inheritance: class C(A, B). Conflicts are resolved via MRO.",
  },
  {
    text: "What is MRO (Method Resolution Order)?",
    code: null,
    type: "mcq",
    options: [
      "The order in which Python looks up attributes and methods in class hierarchies",
      "A sorting algorithm",
      "A module loader system",
      "The order methods are defined in a file",
    ],
    answer: 0,
    explanation: "MRO defines the order Python searches for methods. Use ClassName.__mro__ to inspect. Python uses C3 linearization.",
  },
  {
    text: "What is an abstract class?",
    code: null,
    type: "mcq",
    options: [
      "A class with no attributes",
      "A class that cannot be instantiated and must be subclassed with concrete methods",
      "A class with only static methods",
      "A hidden class",
    ],
    answer: 1,
    explanation: "Abstract classes (using abc.ABC and @abstractmethod) define interfaces that subclasses must implement.",
  },
  {
    text: "What is encapsulation in OOP?",
    code: null,
    type: "mcq",
    options: [
      "Hiding implementation details and exposing only necessary interfaces",
      "Inheriting all methods from parent",
      "Running multiple threads simultaneously",
      "Converting functions to methods",
    ],
    answer: 0,
    explanation: "Encapsulation bundles data and methods that operate on the data. Use _ or __ prefix for private members.",
  },
  {
    text: "What does super() do?",
    code: null,
    type: "mcq",
    options: [
      "Deletes an object",
      "Returns a proxy to the parent class to call its methods",
      "Creates a new instance",
      "Imports a parent module",
    ],
    answer: 1,
    explanation: "super() lets you call parent class methods. Used in __init__ as super().__init__() to chain initialization.",
  },
  {
    text: "What is a property decorator used for?",
    code: null,
    type: "mcq",
    options: [
      "To define a static variable",
      "To make a method accessible like an attribute with optional getters/setters",
      "To import modules dynamically",
      "To create private classes",
    ],
    answer: 1,
    explanation: "@property turns a method into an attribute-like accessor, enabling controlled access with validation.",
  },
  {
    text: "What does __len__ enable?",
    code: null,
    type: "mcq",
    options: [
      "Custom iteration",
      "Using len() on custom objects",
      "Comparing objects with <",
      "String conversion",
    ],
    answer: 1,
    explanation: "Defining __len__ allows len(obj) to work on your custom class.",
  },
];

// ─── SECTION E – FILL THE GAP / CODING MCQ ──────────────────────────────

CATEGORIES[4].questions = [
  {
    text: "Complete the function to return the square of a number:",
    code: "def square(n):\n    _______",
    type: "mcq",
    options: ["return n + n", "return n * n", "print(n * n)", "n ** 2"],
    answer: 1,
    explanation: "return n * n (or return n**2) computes and returns the square.",
  },
  {
    text: "Fill the missing condition to check for an even number:",
    code: "if num % 2 == ____:\n    print('Even')",
    type: "mcq",
    options: ["1", "0", "2", "num"],
    answer: 1,
    explanation: "num % 2 == 0 means no remainder when divided by 2, hence even.",
  },
  {
    text: "What does this list comprehension output?",
    code: "squares = [x*x for x in range(5)]\nprint(squares)",
    type: "mcq",
    options: ["[1, 4, 9, 16, 25]", "[0, 1, 4, 9, 16]", "[0, 1, 2, 3, 4]", "Error"],
    answer: 1,
    explanation: "range(5) = 0,1,2,3,4. Squared: [0, 1, 4, 9, 16].",
  },
  {
    text: "What argument sorts a list in descending order?",
    code: "a = [5, 2, 9]\na.sort(________)",
    type: "mcq",
    options: ["order='desc'", "reverse=True", "descending=True", "sort='down'"],
    answer: 1,
    explanation: "list.sort(reverse=True) sorts in descending order.",
  },
  {
    text: "Which code removes duplicates from a list?",
    code: "nums = [1, 1, 2, 3]\nunique = ________",
    type: "mcq",
    options: ["list(set(nums))", "nums.remove_duplicates()", "set(nums).to_list()", "nums.unique()"],
    answer: 0,
    explanation: "list(set(nums)) converts to set (removes duplicates) then back to list.",
  },
  {
    text: "How do you find the length of a string s?",
    code: 's = "Hello, Python!"',
    type: "mcq",
    options: ["s.length()", "size(s)", "len(s)", "s.count()"],
    answer: 2,
    explanation: "len() is the built-in function for measuring length of strings, lists, etc.",
  },
  {
    text: "What is the correct way to open a file for reading?",
    code: null,
    type: "mcq",
    options: ['open("file.txt")', 'open("file.txt", "r")', 'open("file.txt", mode=read)', 'Both A and B'],
    answer: 3,
    explanation: "Both open('file.txt') and open('file.txt', 'r') work. 'r' is the default mode.",
  },
  {
    text: "Which line correctly creates a dictionary comprehension?",
    code: "keys = ['a','b','c']\nvals = [1, 2, 3]",
    type: "mcq",
    options: [
      "{keys[i]: vals[i] for i in range(3)}",
      "[k:v for k,v in zip(keys,vals)]",
      "{zip(keys, vals)}",
      "dict[keys, vals]",
    ],
    answer: 0,
    explanation: "Dictionary comprehension: {key: value for ...}. Alternatively: dict(zip(keys, vals)).",
  },
  {
    text: "What fills the blank to get a frequency count of characters?",
    code: "from collections import ____\ncounter = Counter('aabbcc')\nprint(counter)",
    type: "mcq",
    options: ["Counter", "Frequency", "Dict", "Map"],
    answer: 0,
    explanation: "collections.Counter is a dict subclass for counting hashable items.",
  },
  {
    text: "How do you chain two lists together without modifying them?",
    code: "a = [1, 2]\nb = [3, 4]\nresult = ________",
    type: "mcq",
    options: ["a.extend(b)", "a + b", "a.chain(b)", "list.concat(a, b)"],
    answer: 1,
    explanation: "a + b creates a new list. a.extend(b) modifies a in place.",
  },
  {
    text: "Which lambda correctly doubles a number?",
    code: null,
    type: "mcq",
    options: [
      "lambda x: x * 2",
      "lambda: double(x)",
      "def lambda x: x*2",
      "lambda(x) => x * 2",
    ],
    answer: 0,
    explanation: "lambda x: x * 2 is correct syntax for an inline anonymous function.",
  },
  {
    text: "Which correctly sorts a list of dicts by a key 'age'?",
    code: "people = [{'name':'A','age':30}, {'name':'B','age':25}]",
    type: "mcq",
    options: [
      "sorted(people, key='age')",
      "sorted(people, key=lambda x: x['age'])",
      "people.sort('age')",
      "people.order_by('age')",
    ],
    answer: 1,
    explanation: "Use a lambda as the key function: sorted(people, key=lambda x: x['age']).",
  },
];

// ─── FULL TEST (all questions mixed) ────────────────────────────────────

function buildFullTest() {
  let all = [];
  CATEGORIES.forEach((cat) => {
    cat.questions.forEach((q) => all.push({ ...q, _catId: cat.id, _catTitle: cat.title }));
  });
  // shuffle
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [all[i], all[j]] = [all[j], all[i]];
  }
  return all.slice(0, 30); // 30 random from full bank
}

// ─── STATE ───────────────────────────────────────────────────────────────

let state = {
  questions: [],
  current: 0,
  answers: [],   // index of chosen option (or text for fill), or null
  revealed: [],  // bool – whether answer was checked already
  timerId: null,
  totalSecs: 0,
  catId: null,
  catTitle: "",
  scores: {},    // catId → {correct, total}
};

// ─── INIT ─────────────────────────────────────────────────────────────────

document.addEventListener("DOMContentLoaded", () => {
  renderCategories();
  animateStats();
  initParticles();
  loadScores();
  renderProgress();

  document.getElementById("themeToggle").addEventListener("click", toggleTheme);
});

// ─── THEME ───────────────────────────────────────────────────────────────

function toggleTheme() {
  const body = document.body;
  const icon = document.querySelector("#themeToggle i");
  body.classList.toggle("light");
  icon.className = body.classList.contains("light") ? "fas fa-sun" : "fas fa-moon";
}

// ─── RENDER CATEGORIES ───────────────────────────────────────────────────

function renderCategories() {
  const grid = document.getElementById("categoriesGrid");
  grid.innerHTML = "";

  // Full test card
  const fullCard = document.createElement("div");
  fullCard.className = "category-card";
  fullCard.style.setProperty("--card-color", "#e879f9");
  fullCard.innerHTML = `
    <div class="card-icon" style="color:#e879f9"><i class="fas fa-bolt"></i></div>
    <div class="card-title">🔥 Full Mock Test</div>
    <div class="card-desc">30 random questions from all categories. Timed 30 minutes.</div>
    <div class="card-meta">
      <span class="card-count"><i class="fas fa-list"></i> 30 questions</span>
      <span class="difficulty-badge diff-hard">Hard</span>
    </div>
    <div class="card-progress"><div class="card-progress-fill" style="background:#e879f9;width:0%"></div></div>
  `;
  fullCard.addEventListener("click", startFullTest);
  grid.appendChild(fullCard);

  CATEGORIES.forEach((cat) => {
    const saved = state.scores[cat.id];
    const pct = saved ? Math.round((saved.correct / saved.total) * 100) : 0;

    const card = document.createElement("div");
    card.className = "category-card";
    card.style.setProperty("--card-color", cat.color);
    card.innerHTML = `
      <div class="card-icon"><i class="${cat.icon}"></i></div>
      <div class="card-title">${cat.title}</div>
      <div class="card-desc">${cat.desc}</div>
      <div class="card-meta">
        <span class="card-count"><i class="fas fa-list"></i> ${cat.questions.length} questions</span>
        <span class="difficulty-badge diff-${cat.difficulty}">${cat.difficulty}</span>
      </div>
      <div class="card-progress">
        <div class="card-progress-fill" style="background:${cat.color};width:${pct}%"></div>
      </div>
    `;
    card.addEventListener("click", () => startTest(cat.id));
    grid.appendChild(card);
  });
}

// ─── PROGRESS PANEL ──────────────────────────────────────────────────────

function renderProgress() {
  const grid = document.getElementById("progressGrid");
  const keys = Object.keys(state.scores);

  if (keys.length === 0) {
    grid.innerHTML = `<div class="empty-progress"><i class="fas fa-chart-bar"></i><p>Complete a test to see your stats here!</p></div>`;
    return;
  }

  grid.innerHTML = "";
  let totalCorrect = 0, totalQ = 0;
  keys.forEach((catId) => {
    const s = state.scores[catId];
    const cat = CATEGORIES.find((c) => c.id === catId) || { title: catId, color: "#5b8af5" };
    const pct = Math.round((s.correct / s.total) * 100);
    totalCorrect += s.correct;
    totalQ += s.total;
    const card = document.createElement("div");
    card.className = "stat-card";
    card.innerHTML = `
      <h4>${cat.title}</h4>
      <div class="big-num" style="color:${cat.color || "var(--accent)"}">${pct}%</div>
      <div class="sub-text">${s.correct}/${s.total} correct</div>
    `;
    grid.appendChild(card);
  });

  if (totalQ > 0) {
    const overall = document.createElement("div");
    overall.className = "stat-card";
    overall.innerHTML = `
      <h4>Overall Score</h4>
      <div class="big-num">${Math.round((totalCorrect / totalQ) * 100)}%</div>
      <div class="sub-text">${totalCorrect}/${totalQ} total correct</div>
    `;
    grid.appendChild(overall);
  }
}

// ─── START TEST ───────────────────────────────────────────────────────────

function startTest(catId) {
  const cat = CATEGORIES.find((c) => c.id === catId);
  if (!cat) return;
  openQuiz(cat.questions, catId, cat.title, 20 * 60);
}

function startFullTest() {
  openQuiz(buildFullTest(), "full", "Full Mock Test", 30 * 60);
}

function scrollToCategories() {
  document.getElementById("categories").scrollIntoView({ behavior: "smooth" });
}

function openQuiz(questions, catId, catTitle, totalSecs) {
  state.questions = questions;
  state.current = 0;
  state.answers = new Array(questions.length).fill(null);
  state.revealed = new Array(questions.length).fill(false);
  state.catId = catId;
  state.catTitle = catTitle;
  state.totalSecs = totalSecs;

  document.getElementById("quizCategoryBadge").textContent = catTitle;
  document.getElementById("quizModal").classList.remove("hidden");
  document.body.style.overflow = "hidden";

  renderQuestion();
  startTimer();
}

function closeQuiz() {
  stopTimer();
  document.getElementById("quizModal").classList.add("hidden");
  document.body.style.overflow = "";
}

// ─── TIMER ───────────────────────────────────────────────────────────────

function startTimer() {
  let secs = state.totalSecs;
  updateTimerDisplay(secs);
  state.timerId = setInterval(() => {
    secs--;
    updateTimerDisplay(secs);
    if (secs <= 60) {
      document.querySelector(".timer-wrapper").classList.add("warning");
    }
    if (secs <= 0) {
      stopTimer();
      showToast("⏰ Time's up! Submitting your answers.");
      finishTest();
    }
  }, 1000);
}

function stopTimer() {
  if (state.timerId) clearInterval(state.timerId);
}

function updateTimerDisplay(secs) {
  const m = String(Math.floor(secs / 60)).padStart(2, "0");
  const s = String(secs % 60).padStart(2, "0");
  document.getElementById("timerDisplay").textContent = `${m}:${s}`;
}

// ─── RENDER QUESTION ──────────────────────────────────────────────────────

function renderQuestion() {
  const q = state.questions[state.current];
  const total = state.questions.length;
  const idx = state.current;

  document.getElementById("questionNum").textContent = `Question ${idx + 1} of ${total}`;
  document.getElementById("quizProgress").textContent = `Q ${idx + 1} / ${total}`;
  document.getElementById("quizProgressBar").style.width = `${((idx + 1) / total) * 100}%`;

  // Question text
  document.getElementById("questionText").textContent = q.text;

  // Code block
  const codeBlock = document.getElementById("codeBlock");
  if (q.code) {
    codeBlock.textContent = q.code;
    codeBlock.classList.remove("hidden");
  } else {
    codeBlock.textContent = "";
    codeBlock.classList.add("hidden");
  }

  // Options
  const optContainer = document.getElementById("optionsContainer");
  const fillContainer = document.getElementById("fillContainer");

  if (q.type === "mcq") {
    fillContainer.classList.add("hidden");
    optContainer.innerHTML = "";
    q.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.setAttribute("data-idx", i);
      btn.innerHTML = `<span class="option-label">${String.fromCharCode(65 + i)}</span><span>${opt}</span>`;
      btn.addEventListener("click", () => selectOption(i));

      if (state.revealed[idx]) {
        btn.disabled = true;
        const chosen = state.answers[idx];
        if (i === q.answer) btn.classList.add("correct");
        if (chosen === i && i !== q.answer) btn.classList.add("wrong");
        if (chosen === i) btn.classList.add("selected");
      } else if (state.answers[idx] === i) {
        btn.classList.add("selected");
        // No feedback classes yet
      }
      optContainer.appendChild(btn);
    });
  } else {
    optContainer.innerHTML = "";
    fillContainer.classList.remove("hidden");
    const ta = document.getElementById("fillAnswer");
    ta.value = state.answers[idx] || "";
    if (state.revealed[idx]) ta.disabled = true;
    else ta.disabled = false;
  }

  // Explanation
  const exp = document.getElementById("explanation");
  if (state.revealed[idx] && q.explanation) {
    document.getElementById("explanationText").textContent = q.explanation;
    exp.classList.remove("hidden");
  } else {
    exp.classList.add("hidden");
  }

  // Refresh editor
  setTimeout(() => { if (window.cfEditor) cfEditor.refresh(); }, 50);

  // Prev/Next Buttons
  document.getElementById("prevBtn").disabled = idx === 0;
  const nextBtn = document.getElementById("nextBtn");
  if (idx === total - 1) {
    nextBtn.innerHTML = '<i class="fas fa-flag-checkered"></i> Submit';
    nextBtn.onclick = finishTest;
  } else {
    nextBtn.innerHTML = 'Next <i class="fas fa-arrow-right"></i>';
    nextBtn.onclick = nextQuestion;
  }

  // Dots
  renderDots();
}

function renderDots() {
  const container = document.getElementById("questionDots");
  container.innerHTML = "";
  state.questions.forEach((_, i) => {
    const dot = document.createElement("div");
    dot.className = "q-dot";
    if (i === state.current) dot.classList.add("current");
    else if (state.revealed[i]) {
      const q = state.questions[i];
      const ans = state.answers[i];
      let isCorrect = false;
      if (q.type === "mcq") isCorrect = (ans === q.answer);
      else if (q.type === "fill") isCorrect = (!!ans); // Fill is correct if answered for now
      dot.classList.add(isCorrect ? "correct" : "wrong");
    } else if (state.answers[i] !== null) {
      dot.classList.add("answered");
    }
    dot.addEventListener("click", () => {
      state.current = i;
      renderQuestion();
    });
    container.appendChild(dot);
  });
}

function selectOption(optIdx) {
  const idx = state.current;
  if (state.revealed[idx]) return;

  // Simply store and render (toggle selected)
  state.answers[idx] = optIdx;
  renderQuestion();
}

function prevQuestion() {
  if (state.current > 0) {
    state.current--;
    renderQuestion();
  }
}

function nextQuestion() {
  // Save fill answer
  const q = state.questions[state.current];
  if (q.type === "fill") {
    state.answers[state.current] = document.getElementById("fillAnswer").value.trim();
  }

  if (state.current < state.questions.length - 1) {
    state.current++;
    renderQuestion();
  }
}

// ─── FINISH & RESULTS ──────────────────────────────────────────────────────

function finishTest() {
  stopTimer();

  // Set all to revealed so review list works correctly
  state.revealed = state.revealed.map(() => true);

  closeQuiz();

  let correct = 0, wrong = 0, skipped = 0;
  const reviews = [];

  state.questions.forEach((q, i) => {
    const ans = state.answers[i];
    if (q.type === "mcq") {
      if (ans === null) {
        skipped++;
        reviews.push({ q: q.text, status: "skip", chosen: "—", right: q.options[q.answer] });
      } else if (ans === q.answer) {
        correct++;
        reviews.push({ q: q.text, status: "correct", chosen: q.options[ans], right: q.options[q.answer] });
      } else {
        wrong++;
        reviews.push({ q: q.text, status: "wrong", chosen: q.options[ans], right: q.options[q.answer] });
      }
    } else {
      // fill: just count as correct if answered
      if (!ans) { skipped++; reviews.push({ q: q.text, status: "skip", chosen: "—", right: "Answered" }); }
      else { correct++; reviews.push({ q: q.text, status: "correct", chosen: ans, right: ans }); }
    }
  });

  const total = state.questions.length;
  // Save scores
  if (state.catId !== "full") {
    state.scores[state.catId] = { correct, total };
    localStorage.setItem("pymock_scores", JSON.stringify(state.scores));
    renderCategories();
    renderProgress();
  }

  showFinalResults(state.catTitle, correct, wrong, skipped, reviews);
}

function showFinalResults(quizTitle, correct, wrong, skipped, reviews) {
  const total = correct + wrong + skipped;
  const pct = Math.round((correct / total) * 100);

  // Show result modal
  const emoji = pct >= 80 ? "🏆" : pct >= 60 ? "👍" : pct >= 40 ? "💪" : "📚";
  const title = pct >= 80 ? "Excellent!" : pct >= 60 ? "Good Work!" : pct >= 40 ? "Keep Practicing!" : "Keep Going!";
  document.getElementById("resultEmoji").textContent = emoji;
  document.getElementById("resultTitle").textContent = title;
  document.getElementById("resultSubtitle").textContent = `${quizTitle} – Completed`;
  document.getElementById("correctCount").textContent = correct;
  document.getElementById("wrongCount").textContent = wrong;
  document.getElementById("skippedCount").textContent = skipped;
  document.getElementById("scoreNum").textContent = pct;

  // Score ring animation
  const circumference = 339;
  const offset = circumference - (pct / 100) * circumference;
  const ring = document.getElementById("scoreRing");
  ring.style.stroke = pct >= 70 ? "#34d399" : pct >= 40 ? "#fbbf24" : "#f87171";

  // SVG gradient patch
  if (!document.getElementById("scoreGradient")) {
    const svg = ring.closest("svg");
    const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
    defs.innerHTML = `<linearGradient id="scoreGradient" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#5b8af5"/>
      <stop offset="100%" stop-color="#a78bfa"/>
    </linearGradient>`;
    svg.prepend(defs);
    ring.setAttribute("stroke", "url(#scoreGradient)");
  }
  setTimeout(() => { ring.style.strokeDashoffset = offset; }, 100);

  // Review list
  const reviewList = document.getElementById("reviewList");
  reviewList.innerHTML = reviews.map((r, i) => `
    <div class="review-item r-${r.status}">
      <div class="r-q">Q${i + 1}: ${r.q.length > 70 ? r.q.slice(0, 70) + "…" : r.q}</div>
      <div class="r-ans">${r.status === "correct" ? "✅" : r.status === "wrong" ? "❌" : "⏭️"} 
        ${r.chosen}${r.status === "wrong" ? ` → Correct: ${r.right}` : ""}</div>
    </div>
  `).join("");

  document.getElementById("resultModal").classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function retryTest() {
  closeResult();
  setTimeout(() => {
    if (state.catId === "full") startFullTest();
    else startTest(state.catId);
  }, 300);
}

function closeResult() {
  document.getElementById("resultModal").classList.add("hidden");
  document.body.style.overflow = "";
}

// ─── PERSISTENCE ──────────────────────────────────────────────────────────

function loadScores() {
  const saved = localStorage.getItem("pymock_scores");
  if (saved) state.scores = JSON.parse(saved);
}

// ─── PARTICLES ────────────────────────────────────────────────────────────

function initParticles() {
  const canvas = document.getElementById("particles-canvas");
  const ctx = canvas.getContext("2d");
  let W, H, particles = [];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  const COUNT = 60;
  for (let i = 0; i < COUNT; i++) {
    particles.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.5 + 0.5,
      dx: (Math.random() - 0.5) * 0.4,
      dy: (Math.random() - 0.5) * 0.4,
      a: Math.random() * 0.5 + 0.1,
    });
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(91,138,245,${p.a})`;
      ctx.fill();
      p.x += p.dx;
      p.y += p.dy;
      if (p.x < 0 || p.x > W) p.dx *= -1;
      if (p.y < 0 || p.y > H) p.dy *= -1;
    });

    // Draw connecting lines between nearby particles
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(91,138,245,${0.12 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
}

// ─── STAT COUNTER ANIMATION ───────────────────────────────────────────────

function animateStats() {
  const els = document.querySelectorAll(".stat-num");
  els.forEach((el) => {
    const target = parseInt(el.getAttribute("data-target"));
    let current = 0;
    const step = Math.ceil(target / 50);
    const interval = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(interval); }
      el.textContent = current;
    }, 30);
  });
}

// ─── TOAST ────────────────────────────────────────────────────────────────

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.remove("hidden");
  setTimeout(() => t.classList.add("hidden"), 3000);
}

// ══════════════════════════════════════════════════════════════════
//  PYTHON PLAYGROUND  (powered by Skulpt)
// ══════════════════════════════════════════════════════════════════

function runSkulpt(code, outputEl) {
  outputEl.innerHTML = "";
  const statusEl = document.getElementById("runStatus");
  if (statusEl) { statusEl.textContent = "Running…"; statusEl.className = "run-status running"; }

  function outf(text) {
    outputEl.innerHTML += text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function builtinRead(x) {
    if (Sk.builtinFiles === undefined || Sk.builtinFiles["files"][x] === undefined)
      throw "File not found: '" + x + "'";
    return Sk.builtinFiles["files"][x];
  }
  Sk.configure({ output: outf, read: builtinRead, retainglobals: true });
  Sk.python3 = true;

  return Sk.misceval.asyncToPromise(() =>
    Sk.importMainWithBody("<stdin>", false, code, true)
  ).then(() => {
    if (statusEl) { statusEl.textContent = "Done"; statusEl.className = "run-status done"; }
  }).catch((err) => {
    const errMsg = (err.toString() || "RuntimeError") + "\n";
    outputEl.innerHTML += `<span class="py-error">${errMsg.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</span>`;
    if (statusEl) { statusEl.textContent = "Error"; statusEl.className = "run-status error-s"; }
  });
}

function runPlayground() {
  const code = playgroundEditor.getValue();
  const out = document.getElementById("playgroundOutput");
  out.innerHTML = "";
  runSkulpt(code, out);
}

function clearPlayground() {
  playgroundEditor.setValue("");
  document.getElementById("playgroundOutput").innerHTML = "&#9658;  Click <strong>Run</strong> to execute your code...";
  const statusEl = document.getElementById("runStatus");
  if (statusEl) { statusEl.textContent = ""; statusEl.className = "run-status"; }
}

function clearOutput() {
  document.getElementById("playgroundOutput").innerHTML = "▶  Click <strong>Run</strong> to execute your code...";
}

function copyCode() {
  const code = playgroundEditor.getValue();
  navigator.clipboard.writeText(code).then(() => showToast("✅ Code copied to clipboard!"));
}

const SNIPPETS = {
  palindrome: `def check_palindrome(word):
    """Returns True if word is a palindrome."""
    return word == word[::-1]

words = ["racecar", "python", "level", "hello", "madam"]
for w in words:
    result = check_palindrome(w)
    status = "✓ palindrome" if result else "✗ not palindrome"
    print("{}: {}".format(w, status))`,

  fibonacci: `def fibonacci(n):
    """Yield Fibonacci numbers up to n terms."""
    a, b = 0, 1
    for _ in range(n):
        yield a
        a, b = b, a + b

print("Fibonacci sequence (10 terms):")
for num in fibonacci(10):
    print(num, end="  ")
print()`,

  prime: `def is_prime(n):
    if n < 2:
        return False
    for i in range(2, int(n**0.5) + 1):
        if n % i == 0:
            return False
    return True

primes = [n for n in range(2, 50) if is_prime(n)]
print("Primes up to 50:")
print(primes)`,

  list_ops: `numbers = [3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5]

unique = list(set(numbers))
unique.sort()
print("Unique sorted:", unique)

squares = [x**2 for x in unique]
print("Squares:", squares)

evens = list(filter(lambda x: x % 2 == 0, unique))
print("Even numbers:", evens)

total = sum(unique)
average = total / len(unique)
print("Sum: {}, Average: {:.2f}".format(total, average))`,

  factorial: `def factorial(n):
    """Calculate n! recursively."""
    if n <= 1:
        return 1
    return n * factorial(n - 1)

for i in range(1, 11):
    print("{:2}! = {:>8}".format(i, factorial(i)))`,

  oop: `class Animal:
    def __init__(self, name, sound):
        self.name = name
        self.sound = sound

    def speak(self):
        return "{} says '{}'".format(self.name, self.sound)

    def __repr__(self):
        return "Animal({!r})".format(self.name)

class Dog(Animal):
    def __init__(self, name):
        super().__init__(name, "Woof")
    
    def fetch(self, item):
        return "{!s} fetches the {!s}!".format(self.name, item)

animals = [Dog("Rex"), Animal("Cat", "Meow"), Animal("Cow", "Moo")]
for a in animals:
    print(a.speak())`
};

function loadSnippet(name) {
  const code = SNIPPETS[name];
  if (code) {
    playgroundEditor.setValue(code);
    setTimeout(() => { playgroundEditor.refresh(); }, 1);
    showToast(`✨ Loaded '${name}' snippet`);
  }
}

// ══════════════════════════════════════════════════════════════════
//  TRACE THE OUTPUT – Question Bank
// ══════════════════════════════════════════════════════════════════

const TRACE_QUESTIONS = [
  {
    title: "List Slicing & Multiplication",
    code: `x = [1, 2, 3]
print(x[1:] * 2)`,
    answer: "[2, 3, 2, 3]",
    explanation: "x[1:] → [2, 3]. Multiplying a list [2,3] by 2 repeats it: [2, 3, 2, 3]."
  },
  {
    title: "Default Mutable Argument",
    code: `def add(val, lst = []):
lst.append(val)
return lst

print(add(1))
print(add(2))`,
    answer: "[1]\n[1, 2]",
    explanation: "Mutable default arguments are shared across all calls. The same `lst` accumulates values each invocation."
  },
  {
    title: "String Slicing",
    code: `s = "PyMock"
print(s[:: -1])
print(s[2: 5])`,
    answer: "kcoMyP\nMoc",
    explanation: "s[::-1] reverses the string → 'kcoMyP'. s[2:5] extracts index 2,3,4 → 'Moc'."
  },
  {
    title: "enumerate() + f-string",
    code: `fruits = ["apple", "banana", "cherry"]
for i, f in enumerate(fruits, start = 1):
  print(f"{i}. {f}")`,
    answer: "1. apple\n2. banana\n3. cherry",
    explanation: "enumerate(start=1) starts counting at 1, pairing index with each fruit."
  },
  {
    title: "Dictionary Comprehension",
    code: `d = { x: x ** 2 for x in range(1, 5) }
print(d)`,
    answer: "{1: 1, 2: 4, 3: 9, 4: 16}",
    explanation: "range(1,5) → 1,2,3,4. Each key maps to its square. Dicts preserve insertion order (Python 3.7+)."
  },
  {
    title: "zip() and unpacking",
    code: `names = ["Alice", "Bob"]
scores = [95, 80]
for n, s in zip(names, scores):
  print(f"{n}: {s}")`,
    answer: "Alice: 95\nBob: 80",
    explanation: "zip() pairs elements from both lists. f-string formats each pair."
  },
  {
    title: "Generator Expression",
    code: `gen = (x * x for x in range(4))
  print(list(gen))`,
    answer: "[0, 1, 4, 9]",
    explanation: "Generator expressions use () and yield values lazily. list() forces evaluation → [0,1,4,9]."
  },
  {
    title: "Nested List Comprehension",
    code: `matrix = [[j for j in range(3)]for i in range(3)]
print(matrix[1][2])`,
    answer: "2",
    explanation: "matrix[1] → [0,1,2] (second row). matrix[1][2] → third element → 2."
  },
  {
    title: "try/except/finally",
    code: `def divide(a, b):
try:
return a / b
    except ZeroDivisionError:
return "Error"
    finally:
print("Done")

print(divide(10, 2))`,
    answer: "Done\n5.0",
    explanation: "finally always runs first (prints 'Done'), then the return value 5.0 is printed by the outer print()."
  },
  {
    title: "Lambda + map()",
    code: `nums = [1, 2, 3, 4, 5]
result = list(map(lambda x: x % 2 == 0, nums))
print(result)`,
    answer: "[False, True, False, True, False]",
    explanation: "map() applies the lambda to each element. x%2==0 is True for even numbers (2,4) → [F,T,F,T,F]."
  },
  {
    title: "Class Inheritance + super()",
    code: `class A:
    def greet(self):
return "Hello from A"

class B(A):
    def greet(self):
return super().greet() + " and B"

print(B().greet())`,
    answer: "Hello from A and B",
    explanation: "B.greet() calls super().greet() which returns 'Hello from A', then appends ' and B'."
  },
  {
    title: "Walrus Operator",
    code: `data = [1, 5, 3, 8, 2]
if (n := max(data)) > 6:
print(f"Max is {n}")
else:
print("All small")`,
    answer: "Max is 8",
    explanation: "The walrus := assigns max(data)=8 to n, then 8>6 is True, so it prints 'Max is 8'."
  },
  {
    title: "Unpacking + *args",
    code: `def total(* nums):
return sum(nums)

values = [10, 20, 30]
print(total(* values))`,
    answer: "60",
    explanation: "*values unpacks the list into positional args: total(10,20,30). sum → 60."
  },
  {
    title: "Counter & most_common",
    code: `from collections import Counter
words =["cat", "dog", "cat", "fish", "dog", "cat"]
c = Counter(words)
print(c.most_common(2))`,
    answer: "[('cat', 3), ('dog', 2)]",
    explanation: "Counter counts occurrences: cat=3, dog=2, fish=1. most_common(2) returns top 2."
  },
  {
    title: "Sorted with key",
    code: `people = [("Alice", 30), ("Bob", 25), ("Carol", 28)]
s = sorted(people, key = lambda p: p[1])
print(s[0][0])`,
    answer: "Bob",
    explanation: "Sorted by age (index 1): Bob=25, Carol=28, Alice=30. s[0] → ('Bob',25), [0] → 'Bob'."
  },
];

// ══════════════════════════════════════════════════════════════════
//  TRACE THE OUTPUT – Quiz State & Engine
// ══════════════════════════════════════════════════════════════════

const traceState = {
  questions: [],
  current: 0,
  answers: [],    // user typed string or null
  revealed: [],   // bool
  timerId: null,
  totalSecs: 25 * 60,
};

// ── Register "Trace the Output" as a category card ── //
function addTraceCard() {
  const grid = document.getElementById("categoriesGrid");
  if (!grid) return;
  const card = document.createElement("div");
  card.className = "category-card";
  card.style.setProperty("--card-color", "#38bdf8");
  card.innerHTML = `
  < div class="card-icon" style = "color:#38bdf8" > <i class="fas fa-eye"></i></div >
    <div class="card-title">🖥️ Trace the Output</div>
    <div class="card-desc">Type the exact output of real-world Python snippets. Uses the built-in interpreter to verify!</div>
    <div class="card-meta">
      <span class="card-count"><i class="fas fa-list"></i> ${TRACE_QUESTIONS.length} challenges</span>
      <span class="difficulty-badge diff-hard">Hard</span>
    </div>
    <div class="card-progress"><div class="card-progress-fill" style="background:#38bdf8;width:0%"></div></div>
`;
  card.addEventListener("click", openTraceQuiz);
  grid.appendChild(card);
}

function openTraceQuiz() {
  traceState.questions = shuffleArr([...TRACE_QUESTIONS]);
  traceState.current = 0;
  traceState.answers = new Array(traceState.questions.length).fill(null);
  traceState.revealed = new Array(traceState.questions.length).fill(false);

  document.getElementById("traceModal").classList.remove("hidden");
  document.body.style.overflow = "hidden";

  renderTraceQ();
  startTraceTimer();
}

function closeTrace() {
  stopTraceTimer();
  document.getElementById("traceModal").classList.add("hidden");
  document.body.style.overflow = "";
}

// ── Timer ── //
function startTraceTimer() {
  let secs = traceState.totalSecs;
  updateTraceTimer(secs);
  traceState.timerId = setInterval(() => {
    secs--;
    updateTraceTimer(secs);
    if (secs <= 0) {
      stopTraceTimer();
      showToast("⏰ Time's up!");
      closeTrace();
    }
  }, 1000);
}
function stopTraceTimer() {
  if (traceState.timerId) clearInterval(traceState.timerId);
}
function updateTraceTimer(secs) {
  const el = document.getElementById("traceTimer");
  if (!el) return;
  const m = String(Math.floor(secs / 60)).padStart(2, "0");
  const s = String(secs % 60).padStart(2, "0");
  el.textContent = `${m}:${s} `;
}

// ── Render ── //
function renderTraceQ() {
  const q = traceState.questions[traceState.current];
  const total = traceState.questions.length;
  const idx = traceState.current;

  document.getElementById("traceProgress").textContent = `Q ${idx + 1} / ${total}`;
  document.getElementById("traceProgressBar").style.width = `${((idx + 1) / total) * 100}%`;
  document.getElementById("traceNum").textContent = `Challenge ${idx + 1} of ${total}`;
  document.getElementById("traceText").textContent = q.title;
  document.getElementById("traceCode").textContent = q.code;

  const answerBox = document.getElementById("traceAnswer");
  answerBox.value = traceState.answers[idx] || "";
  answerBox.disabled = traceState.revealed[idx];

  const checkBtn = document.getElementById("traceCheckBtn");
  checkBtn.disabled = traceState.revealed[idx];

  // Reset verdict + interpreter on navigation
  document.getElementById("traceVerdict").className = "trace-verdict hidden";
  document.getElementById("traceVerdict").innerHTML = "";
  document.getElementById("traceRunBtn").classList.add("hidden");
  document.getElementById("traceInterpreterOut").classList.add("hidden");
  document.getElementById("traceInterpreterOut").innerHTML = "";
  document.getElementById("traceExplanation").classList.add("hidden");

  if (traceState.revealed[idx]) {
    // Re-show verdict for already-answered
    showTraceVerdict(idx);
    document.getElementById("traceExplanation").classList.remove("hidden");
    document.getElementById("traceExplanationText").textContent = q.explanation;
    document.getElementById("traceRunBtn").classList.remove("hidden");
  }

  // Prev / Next / Submit
  document.getElementById("tracePrev").disabled = idx === 0;
  const nextBtn = document.getElementById("traceNext");
  if (idx === total - 1) {
    nextBtn.innerHTML = '<i class="fas fa-flag-checkered"></i> Finish';
    nextBtn.onclick = finishTrace;
  } else {
    nextBtn.innerHTML = 'Next <i class="fas fa-arrow-right"></i>';
    nextBtn.onclick = traceNextQ;
  }

  renderTraceDots();
}

function showTraceVerdict(idx) {
  const q = traceState.questions[idx];
  const userAns = (traceState.answers[idx] || "").trim();
  const expected = q.answer.trim();
  const isCorrect = userAns === expected;

  const vEl = document.getElementById("traceVerdict");
  vEl.classList.remove("hidden");
  if (isCorrect) {
    vEl.className = "trace-verdict correct-v";
    vEl.innerHTML = `<i class="fas fa-check-circle"></i> Correct! Great job!`;
  } else {
    vEl.className = "trace-verdict wrong-v";
    vEl.innerHTML = `
      <div>
        <i class="fas fa-times-circle"></i> Not quite. Your answer: <code>${escHtml(userAns)}</code>
        <span class="verdict-expected">Expected output:\n${escHtml(expected)}</span>
      </div>`;
  }
}

function checkTrace() {
  const idx = traceState.current;
  if (traceState.revealed[idx]) return;

  const answerBox = document.getElementById("traceAnswer");
  const userAns = answerBox.value.trim();
  if (!userAns) { showToast("Type your answer first!"); return; }

  traceState.answers[idx] = userAns;
  // DO NOT set revealed = true here

  showToast("📝 Answer saved");
  renderTraceQ();
}

// ── Run code in Skulpt to verify ── //
function runTraceCode() {
  const q = traceState.questions[traceState.current];
  const outEl = document.getElementById("traceInterpreterOut");
  outEl.innerHTML = "Running…";
  outEl.classList.remove("hidden");

  function outf(text) {
    outEl.innerHTML += text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function builtinRead(x) {
    if (Sk.builtinFiles === undefined || Sk.builtinFiles["files"][x] === undefined)
      throw "File not found: '" + x + "'";
    return Sk.builtinFiles["files"][x];
  }
  Sk.configure({ output: outf, read: builtinRead });
  Sk.python3 = true;
  outEl.innerHTML = "";

  return Sk.misceval.asyncToPromise(() =>
    Sk.importMainWithBody("<stdin>", false, q.code, true)
  ).catch((err) => {
    outEl.innerHTML += `<span class="io-err">${err.toString().replace(/</g, "&lt;")}</span>`;
  });
}

// ── Navigation ── //
function tracePrevQ() {
  if (traceState.current > 0) {
    traceState.current--;
    renderTraceQ();
  }
}
function traceNextQ() {
  if (traceState.current < traceState.questions.length - 1) {
    traceState.current++;
    renderTraceQ();
  }
}

function renderTraceDots() {
  const container = document.getElementById("traceDots");
  container.innerHTML = "";
  traceState.questions.forEach((q, i) => {
    const dot = document.createElement("div");
    dot.className = "q-dot";
    if (i === traceState.current) dot.classList.add("current");
    else if (traceState.answers[i] !== null) {
      dot.classList.add("answered");
    }
    dot.addEventListener("click", () => { traceState.current = i; renderTraceQ(); });
    container.appendChild(dot);
  });
}

function finishTrace() {
  stopTraceTimer();

  // Reveal all
  traceState.revealed = traceState.revealed.map(() => true);

  let correct = 0, wrong = 0, skipped = 0;
  const reviews = [];

  traceState.questions.forEach((q, i) => {
    const ans = (traceState.answers[i] || "").trim();
    const expected = q.answer.trim();
    if (!ans) {
      skipped++;
      reviews.push({ q: q.title, status: "skip", chosen: "—", right: expected });
    } else if (ans === expected) {
      correct++;
      reviews.push({ q: q.title, status: "correct", chosen: ans, right: expected });
    } else {
      wrong++;
      reviews.push({ q: q.title, status: "wrong", chosen: ans, right: expected });
    }
  });

  closeTrace();
  showFinalResults("Trace Output", correct, wrong, skipped, reviews);
}

// ── Helpers ── //
function shuffleArr(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
function escHtml(str) {
  return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}



// ══════════════════════════════════════════════════════════════════
//  CODE FILL QUIZ
//  Each question has:
//    prefix   – shown as read-only (top chunk)
//    suffix   – shown as read-only (bottom chunk, can be "")
//    expected – the exact stdout the completed code must produce
//    solution – model answer (shown in explanation after attempt)
//    hint     – short explanation
// ══════════════════════════════════════════════════════════════════

const CF_QUESTIONS = [
  {
    title: "Palindrome Checker",
    prompt: "Implement `check_palindrome(word)` so it returns `True` if the word reads the same backwards, `False` otherwise.",
    prefix:
      `def check_palindrome(word):
    # YOUR CODE HERE`,
    suffix:
      `
words = ["racecar", "hello", "level", "python", "madam"]
for w in words:
    print(w, check_palindrome(w))`,
    expected: `racecar True\nhello False\nlevel True\npython False\nmadam True`,
    solution:
      `def check_palindrome(word):
    return word == word[::-1]`,
    hint: "Compare the string with its reverse using slicing: `word[::-1]`."
  },
  {
    title: "Sum of Digits",
    prompt: "Implement `digit_sum(n)` that returns the sum of all digits of a positive integer.",
    prefix:
      `def digit_sum(n):
    # YOUR CODE HERE`,
    suffix:
      `
tests = [0, 9, 123, 9999, 12345]
for n in tests:
    print(digit_sum(n))`,
    expected: `0\n9\n6\n36\n15`,
    solution:
      `def digit_sum(n):
    return sum(int(d) for d in str(n))`,
    hint: "Convert to string, iterate characters, cast back to int, then sum."
  },
  {
    title: "FizzBuzz",
    prompt: "Complete `fizzbuzz(n)` — print numbers 1 to n, but 'Fizz' for multiples of 3, 'Buzz' for 5, 'FizzBuzz' for both.",
    prefix:
      `def fizzbuzz(n):
    for i in range(1, n + 1):
        # YOUR CODE HERE`,
    suffix:
      `
fizzbuzz(15)`,
    expected: `1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz`,
    solution:
      `def fizzbuzz(n):
    for i in range(1, n + 1):
        if i % 15 == 0:
            print("FizzBuzz")
        elif i % 3 == 0:
            print("Fizz")
        elif i % 5 == 0:
            print("Buzz")
        else:
            print(i)`,
    hint: "Check divisibility by 15 first, then 3, then 5, otherwise print the number."
  },
  {
    title: "Factorial",
    prompt: "Implement `factorial(n)` recursively for n >= 0. (0! = 1)",
    prefix:
      `def factorial(n):
    # YOUR CODE HERE`,
    suffix:
      `
for i in range(6):
    print(factorial(i))`,
    expected: `1\n1\n2\n6\n24\n120`,
    solution:
      `def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)`,
    hint: "Base case: if n <= 1 return 1. Recursive case: n * factorial(n-1)."
  },
  {
    title: "Count Vowels",
    prompt: "Implement `count_vowels(s)` that returns the number of vowels (a,e,i,o,u) in string `s`. Case-insensitive.",
    prefix:
      `def count_vowels(s):
    # YOUR CODE HERE`,
    suffix:
      `
print(count_vowels("Hello World"))
print(count_vowels("Python"))
print(count_vowels("aeiou"))
print(count_vowels("rhythm"))`,
    expected: `3\n1\n5\n0`,
    solution:
      `def count_vowels(s):
    return sum(1 for c in s.lower() if c in "aeiou")`,
    hint: "Convert to lowercase, iterate characters, count those in 'aeiou'."
  },
  {
    title: "Flatten a Nested List",
    prompt: "Implement `flatten(lst)` that takes a (one-level) nested list and returns a single flat list.",
    prefix:
      `def flatten(lst):
    # YOUR CODE HERE`,
    suffix:
      `
print(flatten([[1, 2], [3, 4], [5]]))
print(flatten([[10, 20, 30], []]))
print(flatten([[1], [2], [3]]))`,
    expected: `[1, 2, 3, 4, 5]\n[10, 20, 30]\n[1, 2, 3]`,
    solution:
      `def flatten(lst):
    return [item for sublist in lst for item in sublist]`,
    hint: "Use a nested list comprehension: `[item for sublist in lst for item in sublist]`."
  },
  {
    title: "Find Second Largest",
    prompt: "Implement `second_largest(nums)` that returns the second largest unique value in the list.",
    prefix:
      `def second_largest(nums):
    # YOUR CODE HERE`,
    suffix:
      `
print(second_largest([3, 1, 4, 1, 5, 9, 2, 6]))
print(second_largest([10, 10, 9, 8]))
print(second_largest([1, 2]))`,
    expected: `6\n9\n1`,
    solution:
      `def second_largest(nums):
    unique = sorted(set(nums), reverse=True)
    return unique[1]`,
    hint: "Convert to a set (removes duplicates), sort descending, return index [1]."
  },
  {
    title: "Reverse Words",
    prompt: "Implement `reverse_words(sentence)` that reverses the order of words in a sentence.",
    prefix:
      `def reverse_words(sentence):
    # YOUR CODE HERE`,
    suffix:
      `
print(reverse_words("Hello World"))
print(reverse_words("Python is fun"))
print(reverse_words("one"))`,
    expected: `World Hello\nfun is Python\none`,
    solution:
      `def reverse_words(sentence):
    return " ".join(sentence.split()[::-1])`,
    hint: "Split into words, reverse the list with `[::-1]`, then join with a space."
  },
  {
    title: "Count Occurrences",
    prompt: "Implement `count_occurrences(lst)` that returns a dictionary with each unique element mapped to its count.",
    prefix:
      `def count_occurrences(lst):
    counts = {}
    # YOUR CODE HERE
    return counts`,
    suffix:
      `
result = count_occurrences(["a", "b", "a", "c", "b", "a"])
for k in sorted(result):
    print(k, result[k])`,
    expected: `a 3\nb 2\nc 1`,
    solution:
      `def count_occurrences(lst):
    counts = {}
    for item in lst:
        counts[item] = counts.get(item, 0) + 1
    return counts`,
    hint: "Loop over the list; use `counts.get(item, 0) + 1` to increment safely."
  },
  {
    title: "Is Prime",
    prompt: "Implement `is_prime(n)` which returns `True` if n is prime, `False` otherwise.",
    prefix:
      `def is_prime(n):
    # YOUR CODE HERE`,
    suffix:
      `
for n in [0, 1, 2, 3, 4, 17, 18, 97]:
    print(n, is_prime(n))`,
    expected: `0 False\n1 False\n2 True\n3 True\n4 False\n17 True\n18 False\n97 True`,
    solution:
      `def is_prime(n):
    if n < 2:
        return False
    for i in range(2, int(n**0.5) + 1):
        if n % i == 0:
            return False
    return True`,
    hint: "Return False for n<2. Check divisors up to √n. If any divide evenly, not prime."
  },
  {
    title: "Caesar Cipher",
    prompt: "Implement `caesar(text, shift)` that shifts each letter by `shift` positions (wrap A-Z). Non-letters unchanged.",
    prefix:
      `def caesar(text, shift):
    result = []
    for ch in text:
        # YOUR CODE HERE
    return "".join(result)`,
    suffix:
      `
print(caesar("Hello, World!", 3))
print(caesar("Khoor, Zruog!", -3))
print(caesar("xyz", 3))`,
    expected: `Khoor, Zruog!\nHello, World!\nabc`,
    solution:
      `def caesar(text, shift):
    result = []
    for ch in text:
        if ch.isalpha():
            base = ord('A') if ch.isupper() else ord('a')
            result.append(chr((ord(ch) - base + shift) % 26 + base))
        else:
            result.append(ch)
    return "".join(result)`,
    hint: "Use `ord()` and `chr()`. Subtract the base (A or a), add shift, mod 26, add base back."
  },
  {
    title: "Binary Search",
    prompt: "Implement `binary_search(arr, target)` that returns the index of target in sorted `arr`, or -1 if not found.",
    prefix:
      `def binary_search(arr, target):
    low, high = 0, len(arr) - 1
    # YOUR CODE HERE`,
    suffix:
      `
nums = [1, 3, 5, 7, 9, 11, 13, 15]
print(binary_search(nums, 7))
print(binary_search(nums, 1))
print(binary_search(nums, 15))
print(binary_search(nums, 6))`,
    expected: `3\n0\n7\n-1`,
    solution:
      `def binary_search(arr, target):
    low, high = 0, len(arr) - 1
    while low <= high:
        mid = (low + high) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1`,
    hint: "While low<=high: compute mid, compare arr[mid] with target, narrow the range."
  }
];

// ══════════════════════════════════════════════════════════════════
//  CODE FILL – State & Engine
// ══════════════════════════════════════════════════════════════════

const cfState = {
  questions: [],
  current: 0,
  results: [],   // "pass" | "fail" | "error" | null
  revealed: [],  // bool
  timerId: null,
  totalSecs: 30 * 60
};

function addCodeFillCard() {
  const grid = document.getElementById("categoriesGrid");
  if (!grid) return;
  const card = document.createElement("div");
  card.className = "category-card";
  card.style.setProperty("--card-color", "#34d399");
  card.innerHTML = `
    <div class="card-icon" style="color:#34d399"><i class="fas fa-code"></i></div>
    <div class="card-title">✏️ Code Fill</div>
    <div class="card-desc">Complete the missing function body — Skulpt runs your code and checks the output automatically!</div>
    <div class="card-meta">
      <span class="card-count"><i class="fas fa-list"></i> ${CF_QUESTIONS.length} challenges</span>
      <span class="difficulty-badge diff-hard">Hard</span>
    </div>
    <div class="card-progress"><div class="card-progress-fill" style="background:#34d399;width:0%"></div></div>
  `;
  card.addEventListener("click", openCodeFill);
  grid.appendChild(card);
}

function openCodeFill() {
  cfState.questions = shuffleArr([...CF_QUESTIONS]);
  cfState.current = 0;
  cfState.results = new Array(cfState.questions.length).fill(null);
  cfState.revealed = new Array(cfState.questions.length).fill(false);

  document.getElementById("codeModal").classList.remove("hidden");
  document.body.style.overflow = "hidden";
  renderCF();
  startCFTimer();
  // Ensure editor layout is correct
  setTimeout(() => { cfEditor.refresh(); }, 50);
}

function closeCodeFill() {
  stopCFTimer();
  document.getElementById("codeModal").classList.add("hidden");
  document.body.style.overflow = "";
}

// ── Timer ── //
function startCFTimer() {
  let secs = cfState.totalSecs;
  updateCFTimer(secs);
  cfState.timerId = setInterval(() => {
    secs--;
    updateCFTimer(secs);
    if (secs <= 0) { stopCFTimer(); showToast("⏰ Time's up!"); closeCodeFill(); }
  }, 1000);
}
function stopCFTimer() {
  if (cfState.timerId) clearInterval(cfState.timerId);
}
function updateCFTimer(secs) {
  const el = document.getElementById("cfTimer");
  if (!el) return;
  const m = String(Math.floor(secs / 60)).padStart(2, "0");
  const s = String(secs % 60).padStart(2, "0");
  el.textContent = `${m}:${s}`;
}

// ── Render question ── //
function cfTemplate(q) {
  // Most questions already have the comment in the prefix.
  // Just combine prefix and suffix.
  return q.prefix + (q.suffix || "");
}

function renderCF() {
  const q = cfState.questions[cfState.current];
  const total = cfState.questions.length;
  const idx = cfState.current;

  document.getElementById("cfProgress").textContent = `Q ${idx + 1} / ${total}`;
  document.getElementById("cfProgressBar").style.width = `${((idx + 1) / total) * 100}%`;
  document.getElementById("cfNum").textContent = `Challenge ${idx + 1} of ${total}`;
  document.getElementById("cfText").textContent = q.prompt;

  // Pre-fill the single editor with the full editable template
  cfEditor.setValue(cfTemplate(q));
  cfEditor.setOption("readOnly", false);

  // CRITICAL: Refresh CodeMirror layout after visibility change
  setTimeout(() => { cfEditor.refresh(); }, 10);

  const runBtn = document.getElementById("cfRunBtn");
  runBtn.disabled = false;
  document.getElementById("cfResetBtn").disabled = false;

  // Hide output / verdict / explanation
  document.getElementById("cfOutput").classList.add("hidden");
  document.getElementById("cfOutput").innerHTML = "";
  document.getElementById("cfVerdict").classList.add("hidden");
  document.getElementById("cfVerdict").innerHTML = "";
  document.getElementById("cfExplanation").classList.add("hidden");

  // If already attempted and revealed, lock & show explanation
  const result = cfState.results[idx];
  if (cfState.revealed[idx]) {
    cfEditor.setOption("readOnly", true);
    runBtn.disabled = true;
    document.getElementById("cfResetBtn").disabled = true;
    showCFExplanation(idx);
    if (result) showCFVerdict(result, "", q.expected); // Actual/Expected might be lost, but we show the status
  }

  // Navigation buttons
  document.getElementById("cfPrev").disabled = idx === 0;
  const nextBtn = document.getElementById("cfNext");
  if (idx === total - 1) {
    nextBtn.innerHTML = '<i class="fas fa-flag-checkered"></i> Finish';
    nextBtn.onclick = finishCodeFill;
  } else {
    nextBtn.innerHTML = 'Next <i class="fas fa-arrow-right"></i>';
    nextBtn.onclick = cfNextQ;
  }

  renderCFDots();
}

// ── Reset editor to the original template ── //
function resetCodeFill() {
  const q = cfState.questions[cfState.current];
  cfEditor.setValue(cfTemplate(q));
  cfEditor.setOption("readOnly", false);
  cfEditor.focus();
  // Clear any previous output / verdict
  document.getElementById("cfOutput").classList.add("hidden");
  document.getElementById("cfOutput").innerHTML = "";
  document.getElementById("cfVerdict").classList.add("hidden");
  document.getElementById("cfVerdict").innerHTML = "";
  document.getElementById("cfExplanation").classList.add("hidden");
  document.getElementById("cfRunBtn").disabled = false;
  setTimeout(() => { cfEditor.refresh(); }, 50);
  showToast("↩ Code reset to original template");
}

// ── Run user code through Skulpt ── //
function runCodeFill() {
  const idx = cfState.current;
  const q = cfState.questions[idx];
  // The editor holds the full code — run it directly
  const fullCode = cfEditor.getValue();

  if (!fullCode.trim() || fullCode.includes("# YOUR CODE HERE")) {
    showToast("Replace the # YOUR CODE HERE comment with your implementation!");
    return;
  }

  const outEl = document.getElementById("cfOutput");
  const verdictEl = document.getElementById("cfVerdict");

  outEl.innerHTML = "⏳ Running...";
  outEl.classList.remove("hidden");
  verdictEl.classList.add("hidden");

  let capturedOutput = "";

  function outf(text) {
    capturedOutput += text;
    outEl.innerHTML = capturedOutput
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function builtinRead(x) {
    if (Sk.builtinFiles === undefined || Sk.builtinFiles["files"][x] === undefined)
      throw "File not found: '" + x + "'";
    return Sk.builtinFiles["files"][x];
  }
  Sk.configure({ output: outf, read: builtinRead });
  Sk.python3 = true;

  Sk.misceval.asyncToPromise(() =>
    Sk.importMainWithBody("<stdin>", false, fullCode, true)
  ).then(() => {
    // We still calculate results internally for scoring, but don't reveal yet
    const actual = capturedOutput.trimEnd();
    const expected = q.expected.trimEnd();
    cfState.results[idx] = (actual === expected) ? "pass" : "fail";

    showToast("⚙️ Code executed. Check output below.");
    // No showCFVerdict(idx) or showCFExplanation(idx) here anymore
    renderCFDots();
  }).catch((err) => {
    cfState.results[idx] = "error";
    outEl.innerHTML = `<span class="cf-err">${err.toString().replace(/</g, "&lt;")}</span>`;
    // No automatic reveal on error either
  });
}

function showCFVerdict(type, actual, expected) {
  const el = document.getElementById("cfVerdict");
  el.classList.remove("hidden", "cf-pass", "cf-fail", "cf-err-v");
  if (type === "pass") {
    el.classList.add("cf-pass");
    el.innerHTML = `<span><i class="fas fa-check-circle"></i> All test cases passed — excellent work!</span>`;
  } else if (type === "fail") {
    el.classList.add("cf-fail");
    el.innerHTML = `
      <span><i class="fas fa-times-circle"></i> Output doesn't match yet.</span>
      <div>
        <div style="font-size:0.8rem;color:var(--text3);margin-bottom:4px">Expected output:</div>
        <div class="cf-expected">${escHtml(expected)}</div>
        <div style="font-size:0.8rem;color:var(--text3);margin:8px 0 4px">Your output:</div>
        <div class="cf-expected" style="color:var(--danger)">${escHtml(actual) || "(no output)"}</div>
      </div>`;
  } else {
    el.classList.add("cf-err-v");
    el.innerHTML = `<span><i class="fas fa-exclamation-triangle"></i> Runtime error — check the output console above.</span>`;
  }
}

function showCFExplanation(idx) {
  const q = cfState.questions[idx];
  document.getElementById("cfExplanation").classList.remove("hidden");
  document.getElementById("cfExplanationText").textContent = q.hint;
  document.getElementById("cfSolution").textContent = q.solution;
}

// ── Navigation ── //
function cfPrevQ() {
  if (cfState.current > 0) { cfState.current--; renderCF(); }
}
function cfNextQ() {
  if (cfState.current < cfState.questions.length - 1) { cfState.current++; renderCF(); }
}

function renderCFDots() {
  const container = document.getElementById("cfDots");
  container.innerHTML = "";
  cfState.questions.forEach((_, i) => {
    const dot = document.createElement("div");
    dot.className = "q-dot";
    if (i === cfState.current) dot.classList.add("current");
    else if (cfState.results[i] !== null) {
      dot.classList.add("answered");
    }
    dot.addEventListener("click", () => { cfState.current = i; renderCF(); });
    container.appendChild(dot);
  });
}

function finishCodeFill() {
  stopCFTimer();

  // Reveal all
  cfState.revealed = cfState.revealed.map(() => true);

  // mark unanswered as fail
  cfState.results = cfState.results.map(r => r || "fail");

  let correct = 0, wrong = 0, skipped = 0;
  const reviews = [];

  cfState.questions.forEach((q, i) => {
    const res = cfState.results[i];
    if (res === "pass") {
      correct++;
      reviews.push({ q: q.title, status: "correct", chosen: "Passed", right: "Match" });
    } else if (res === null) {
      skipped++;
      reviews.push({ q: q.title, status: "skip", chosen: "—", right: "Match" });
    } else {
      wrong++;
      reviews.push({ q: q.title, status: "wrong", chosen: "Failed", right: "Match" });
    }
  });

  closeCodeFill();
  showFinalResults("Code Fill", correct, wrong, skipped, reviews);
}

// ── CodeMirror init + boot ── //
document.addEventListener("DOMContentLoaded", () => {

  // —— Playground editor ——
  playgroundEditor = CodeMirror(document.getElementById("playgroundCode"), {
    value: `def check_palindrome(word):
    """Returns True if word is a palindrome."""
    return word == word[::-1]

# Test with different words
words = ["racecar", "python", "level", "hello", "madam"]
for w in words:
    result = check_palindrome(w)
    print(f"{w}: {'\u2713 palindrome' if result else '\u2717 not palindrome'}")`,
    mode: "python",
    theme: "dracula",
    lineNumbers: true,
    indentUnit: 4,
    tabSize: 4,
    indentWithTabs: false,
    autofocus: false,
    lineWrapping: false,
    autoCloseBrackets: true,
    matchBrackets: true,
    styleActiveLine: true,
    extraKeys: { "Tab": "indentMore", "Shift-Tab": "indentLess" }
  });

  // —— Code Fill editor ——
  cfEditor = CodeMirror(document.getElementById("cfUserCode"), {
    value: "",
    mode: "python",
    theme: "dracula",
    lineNumbers: true,
    indentUnit: 4,
    tabSize: 4,
    indentWithTabs: false,
    lineWrapping: false,
    autoCloseBrackets: true,
    matchBrackets: true,
    styleActiveLine: true,
    extraKeys: { "Tab": "indentMore", "Shift-Tab": "indentLess" }
  });

  // Boot Trace & Code Fill category cards
  addTraceCard();
  addCodeFillCard();

  // Initial refresh for playground // Ensure standard quiz refreshes
  setTimeout(() => {
    if (playgroundEditor) playgroundEditor.refresh();
  }, 50);
});
