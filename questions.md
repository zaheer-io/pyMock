🧪 PYTHON TECHNICAL MOCK TEST (30 QUESTIONS)
🔹 SECTION A – Output Prediction (10 Questions)
Q1.
x = [1, 2, 3]
print(x * 2)

A) [2,4,6]
B) [1,2,3,1,2,3]
C) Error
D) None

Q2.
print(type({}))

A) list
B) set
C) dict
D) tuple

Q3.
a = "5"
b = 2
print(a * b)

A) 10
B) 55
C) Error
D) 25

Q4.
print(10 // 3)

A) 3.33
B) 3
C) 4
D) 3.0

Q5.
def func(x, l=[]):
    l.append(x)
    return l

print(func(1))
print(func(2))

A) [1] [2]
B) [1] [1,2]
C) Error
D) None

Q6.
print(bool([]))

A) True
B) False
C) Error
D) None

Q7.
print("Hello"[-1])

A) H
B) o
C) Error
D) None

Q8.
a = [1,2,3]
b = a
b.append(4)
print(a)

A) [1,2,3]
B) [1,2,3,4]
C) Error
D) None

Q9.
print(2 ** 3 ** 2)

A) 64
B) 512
C) 36
D) 256

Q10.
for i in range(3):
    print(i)
else:
    print("Done")

A) 0 1 2
B) 0 1 2 Done
C) Done
D) Error

🔹 SECTION B – Concept MCQ (10 Questions)
Q11. Which data type is immutable?

A) list
B) dict
C) set
D) tuple

Q12. Which keyword is used to handle exceptions?

A) catch
B) except
C) error
D) handle

Q13. What does len() return?

A) Type
B) Size
C) Memory
D) Index

Q14. What is the output type of input()?

A) int
B) float
C) str
D) bool

Q15. Which of these is unordered?

A) list
B) tuple
C) dict
D) string

Q16. Which symbol is used for list comprehension?

A) {}
B) []
C) ()
D) <>

Q17. What is used to define a function?

A) function
B) define
C) def
D) fun

Q18. Which keyword stops a loop completely?

A) pass
B) continue
C) break
D) stop

Q19. Which module is used for mathematical functions?

A) math
B) random
C) sys
D) os

Q20. What is the correct file extension for Python?

A) .pt
B) .py
C) .python
D) .p

🔹 SECTION C – Code Completion (5 Questions)
Q21.

Complete the function to return square of a number:

def square(n):
    _______
Q22.

Fill the missing condition to check even number:

if num % 2 == ____:
    print("Even")
Q23.

Complete the list comprehension:

squares = [x*x for x in range(5)]

What is output?

Q24.

Fill the blank to sort list in descending:

a = [5,2,9]
a.sort(________)
Q25.

Complete to remove duplicates:

nums = [1,1,2,3]
unique = ________
🔹 SECTION D – Small Logic Questions (5 Questions)
Q26.

Write a function to check palindrome.

Q27.

Write code to find second largest number in a list.

Q28.

Write code to count vowels in a string.

Q29.

Write code to swap two numbers without third variable.

Q30.

Write a function to check prime number.



🔹 SECTION A – Tricky Output Prediction (10 Questions)
Q1
x = [1, 2, 3]
print([i*i for i in x if i % 2])

A) [1, 4, 9]
B) [1, 9]
C) [4]
D) Error

Q2
a = (1, 2, [3, 4])
a[2].append(5)
print(a)

A) Error
B) (1, 2, [3, 4])
C) (1, 2, [3, 4, 5])
D) None

Q3
print("abc" > "abd")

A) True
B) False
C) Error
D) None

Q4
x = {1, 2, 3}
print(type(x))

A) list
B) dict
C) set
D) tuple

Q5
def f(a, b, c=5):
    return a + b + c

print(f(1, c=3, b=2))

A) 6
B) 8
C) Error
D) 10

Q6
print([i for i in range(3)])

A) [0,1,2]
B) [1,2,3]
C) (0,1,2)
D) Error

Q7
a = "hello"
print(a[::-2])
Q8
print(bool("False"))
Q9
print(0.1 + 0.2 == 0.3)
Q10
print({1,2,3} & {2,3,4})
🔹 SECTION B – Python Internals & Concepts (10 Questions)
Q11

Difference between is and ==?

Q12

What is shallow copy vs deep copy?

Q13

What happens if you don’t return anything in a function?

Q14

Explain LEGB rule.

Q15

What is a decorator?

Q16

What is generator and how is it different from list?

Q17

What is GIL?

Q18

Difference between list and tuple in memory & performance?

Q19

What is monkey patching?

Q20

Explain *args and **kwargs.

🔹 SECTION C – Debug & Fix (8 Questions)
Q21 – Find the Bug
def add_items(item, lst=[]):
    lst.append(item)
    return lst

What is wrong?

Q22
for i in range(5):
    pass
print(i)

Output?

Q23
x = [1,2,3]
print(x.pop(5))
Q24
d = {"a":1}
print(d["b"])
Q25

How to safely access dictionary key?

Q26

Fix this infinite recursion:

def f(n):
    return f(n-1)
Q27

Why is this wrong?

if x = 5:
    print("Hi")
Q28

Improve performance of prime check logic.

🔹 SECTION D – OOP + Advanced Concepts (9 Questions)
Q29

What is method overloading in Python?

Q30

What is method overriding?

Q31

Difference between @staticmethod and @classmethod?

Q32

What is init ?

Q33

What is str ?

Q34

What is multiple inheritance?

Q35

What is MRO?

Q36

What is abstract class?

Q37

What is encapsulation?

🔹 SECTION E – Coding Challenges (8 Questions)
Q38

Find frequency of characters in string.

Q39

Group anagrams from list.

Q40

Find first non-repeating character.

Q41

Check if two strings are rotations.

Q42

Implement custom map function.

Q43

Flatten nested list.

Q44

Implement LRU cache logic (basic idea).

Q45

Given list of dicts, sort by specific key.



