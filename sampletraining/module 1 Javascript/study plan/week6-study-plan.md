# Week 6 Study Plan: A Closer Look at Functions

This week, you will explore advanced function concepts in JavaScript. Use this study plan to guide your **pre‑class self‑study** and the **two class sessions (Monday & Tuesday)**.

## Weekly Goals

By the end of this week, you should be able to:

- Use default parameters and understand how arguments are passed (by value vs reference).
- Treat functions as first‑class values and write higher‑order functions.
- Use callback functions and write functions that return other functions.
- Use `call`, `apply`, and `bind` to control function context.
- Explain and use closures in practical scenarios.

## Structure of the Week

- `outcomes/week 6/A Closer Look at Functions.txt` is your **video list and challenge guide** for this week.
- You **study the videos on your own first** (ideally the week before class starts on Monday).
- After completing the videos, you **come to class ready to discuss and practice**.
- **Monday:** First class of the week – focus on **default parameters, argument passing, and higher‑order functions (PART A)**.
- **Tuesday:** Second class of the week – focus on **`call`/`apply`/`bind` and closures (PART B)**.
- Any sections not covered explicitly in class are **great material for extra experiments**.

Approximate time guide:

- **Each class session:** 1.5–2 hours

## Pre‑Class Self‑Study (Before Monday)

1. **Work through the full video list**
   - Open `outcomes/week 6/A Closer Look at Functions.txt`.
   - Go through each listed video or section in order.
   - As you study, write notes on:
     - New function patterns (higher‑order, callbacks, closures)
     - Examples of `call`, `apply`, and `bind`
     - Any confusing parts or questions

2. **Implement and play with examples**
   - Re‑type and run the examples from the course.
   - Experiment with:
     - Adding/removing default parameters
     - Passing functions into other functions
     - Returning functions and storing them in variables
   - For at least **3 examples**, write down:
     - The code
     - Your prediction
     - What actually happened and why

3. **Prepare for class**
   - Bring to Monday’s class:
     - At least **2 questions** about higher‑order functions or argument passing.
     - One small example where you used a callback.
     - Your notes (digital or on paper).

## Monday – Class 1 (Higher‑Order Functions and Arguments – PART A)

We focus on **PART A** of the video list:

1. Section Intro  
2. Section Roadmap  
3. Default Parameters  
4. How Passing Arguments Works: Value vs. Reference  
5. First-Class and Higher-Order Functions  
6. Functions Accepting Callback Functions  
7. Functions Returning Functions  
8. The call and apply Methods  
9. The bind Method  

In class we will:

1. **Quick reflection on pre‑study**
   - List any higher‑order/argument examples that still feel confusing.
   - We’ll spend about **30 minutes** unpacking these together.

2. **Focused review and Q&A on function patterns**
   - Share questions about:
     - Default parameters
     - Functions receiving and returning other functions
     - Callbacks in real‑world scenarios
   - We’ll explore simple use cases (e.g. string transformers, tax calculators) using higher‑order functions.

3. **Guided practice with PART A challenges**
  - Using **CHALLENGE #1** from `outcomes/week 6/A Closer Look at Functions.txt`, we will:
     - Write and refactor higher‑order functions.
     - Discuss where these patterns simplify code vs where they add complexity.

### End‑of‑Day Reflection (Monday)

Before you leave (or after class):

- Can you write a function that takes another function as an argument?
- Can you give an example of a function that returns a new function and explain why that’s useful?
- Can you explain the difference between passing by value and by reference in the context of function arguments?

If any answer is “not yet”, mark it — we’ll build on these patterns with `call`/`apply`/`bind` and closures on Tuesday.

## Tuesday – Class 2 (`call`, `apply`, `bind`, and Closures – PART B)

We focus on **PART B** of the video list:

11. Immediately Invoked Function Expressions (IIFE)  
12. Closures  
13. More Closure Examples  

In class we will:

1. **Quick review and Q&A on `call`/`apply`/`bind`**
   - Share questions about:
     - How these methods change the `this` context
     - Common use cases in objects and event handlers
   - Practice small examples to see how each method behaves.

2. **Closures in practice**
   - Explore closure examples such as:
     - Functions that remember a private value
     - Partially applied functions
   - Draw diagrams to show which variables are “kept alive” by a closure.

3. **Guided practice with PART B challenges**
  - Using **CHALLENGE #2** from `outcomes/week 6/A Closer Look at Functions.txt`, we will:
     - Implement features that rely on closures and bound functions.
     - Discuss how these patterns appear in real projects (e.g. event handlers, timers).

### End‑of‑Day Reflection (Tuesday)

By the end of Tuesday, you should be able to:

- Explain the difference between `call`, `apply`, and `bind` and show an example of each.
- Describe, in your own words, what a closure is and why it’s useful.
- Implement a small feature that uses a closure to keep state private.

If there are still weak spots, clearly note them — they will guide what you revisit during Week 7.