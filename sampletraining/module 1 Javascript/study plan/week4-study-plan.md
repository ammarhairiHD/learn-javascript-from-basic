# Week 4 Study Plan: How JavaScript Works Behind the Scenes

This week, you will explore how JavaScript executes code and manages memory. Use this study plan to guide your **pre‑class self‑study** and the **two class sessions (Monday & Tuesday)**.

## Weekly Goals

By the end of this week, you should be able to:

- Describe the role of the JavaScript engine and runtime environment.
- Explain execution contexts, the call stack, and how JavaScript executes code line by line.
- Reason about scope, scope chains, hoisting, and the temporal dead zone.
- Use and explain the `this` keyword in common scenarios.
- Distinguish between regular and arrow functions with respect to `this`.
- Describe, at a high level, how memory is managed (allocation, garbage collection).

## Structure of the Week

- `outcomes/week 4/How JavaScript Works Behind the Scenes.txt` is your **video list and practice guide** for this week.
- You **study the videos on your own first** (ideally the week before class starts on Monday).
- After completing the videos, you **come to class ready to discuss and apply** the concepts.
- **Monday:** First class of the week – focus on **engine, runtime, execution contexts, and scope (PART A)**.
- **Tuesday:** Second class of the week – focus on **hoisting, TDZ, `this`, and memory (PART B)**.
- Any sections not covered explicitly in class are **great for extra reading and practice experiments**.

Approximate time guide:

- **Each class session:** 1.5–2 hours

## Pre‑Class Self‑Study (Before Monday)

1. **Work through the full video list**
   - Open `outcomes/week 4/How JavaScript Works Behind the Scenes.txt`.
   - Go through each listed video or section in order.
   - As you study, write notes on:
     - New concepts (engine, runtime, call stack, scope, `this`)
     - Diagrams or mental models that help you visualize execution
     - Any confusing parts or terms you want to clarify

2. **Run small experiments**
   - In your editor, write tiny programs to test:
     - Global vs local variables
     - Nested functions and scope chains
     - Hoisting of `var`, `let`, `const`, and functions
     - How `this` behaves in different function types
   - For at least **3 experiments**, write down:
     - The code you wrote
     - Your prediction
     - What actually happened and why

3. **Prepare for class**
   - Bring to Monday’s class:
     - At least **2 questions** about execution contexts or scope.
     - One small code snippet where the behavior surprised you.
     - Your notes (digital or on paper).

## Monday – Class 1 (Engine, Execution Contexts, and Scope – PART A)

We focus on **PART A** of the video list:

1. Section Intro  
2. Section Roadmap  
3. An High-Level Overview of JavaScript  
4. The JavaScript Engine and Runtime  
5. Execution Contexts and The Call Stack  
6. Scope and The Scope Chain  
7. Scoping in Practice  

In class we will:

1. **Quick reflection on pre‑study**
   - Write a short list of what still feels fuzzy about the engine, runtime, or call stack.
   - We’ll spend about **30 minutes** discussing these points together.
   - Goal: build a clear mental model of “what happens when JavaScript runs”.

2. **Focused review and Q&A on execution and scope**
   - Share questions about:
     - The creation and execution phases of an execution context
     - The call stack and how functions are pushed and popped
     - Lexical vs dynamic scope, and the scope chain
   - We’ll trace short code examples together, line by line, using a “stack diagram”.

3. **Guided practice: tracing and debugging code**
   - Work through small snippets where:
     - Variables are shadowed or re‑declared
     - Nested functions access outer variables
   - We will emphasize:
     - Drawing simple diagrams of scopes and the call stack.
     - Using this understanding to predict and debug behavior.

### End‑of‑Day Reflection (Monday)

Before you leave (or after class):

- Can you sketch and explain the call stack for a small program?
- Can you explain why a variable is accessible (or not) in a given line of code?
- Can you describe the difference between global, function, and block scope?

If any answer is “not yet”, mark it — we’ll build on these ideas with hoisting, `this`, and memory on Tuesday.

## Tuesday – Class 2 (Hoisting, `this`, and Memory – PART B)

We focus on **PART B** of the video list:

8. Variable Environment: Hoisting and The TDZ  
9. Hoisting and TDZ in Practice  
10. The this Keyword  
11. The this Keyword in Practice  
12. Regular Functions vs. Arrow Functions  
13. Memory Management: Primitives vs. Objects  
14. Object References in Practice (Shallow vs. Deep Copies)  
15. Memory Management: Garbage Collection  

In class we will:

1. **Quick review and Q&A on hoisting and TDZ**
   - Share questions about:
     - How `var`, `let`, and `const` are hoisted
     - The temporal dead zone and why it exists
   - We’ll examine short examples that throw errors or behave unexpectedly.

2. **The `this` keyword and function types**
   - Compare how `this` behaves in:
     - Methods vs standalone functions
     - Arrow functions vs regular functions
   - Use practical examples (e.g. simple objects with methods) to see `this` in action.

3. **Memory, garbage collection, and CHALLENGES**
   - Discuss, at a high level:
     - How primitive values vs objects are stored
     - How garbage collection reclaims memory
   - Use the challenges/practice assignments in `outcomes/week 4/How JavaScript Works Behind the Scenes.txt` to:
     - Solve or revisit tricky code snippets.
     - Apply your understanding of hoisting, scope, `this`, and memory.

### End‑of‑Day Reflection (Tuesday)

By the end of Tuesday, you should be able to:

- Explain, with an example, how hoisting works for `var` vs `let`/`const`.
- Predict what `this` will refer to in a given piece of code.
- Describe, in simple terms, how JavaScript manages memory and why that matters for your code.
- Identify at least one debugging technique (e.g. console logging with mental models) that helps you understand complex behavior.

If there are still weak spots, clearly note them — they will guide what you revisit during Week 5.