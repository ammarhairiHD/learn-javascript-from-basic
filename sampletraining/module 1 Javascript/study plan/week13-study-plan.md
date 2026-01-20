# Week 13 Study Plan: Modern JavaScript Development – Modules, Tooling, and Functional

This week, you will learn modern JavaScript development practices, including modules, tooling, and functional programming. Use this study plan to guide your **pre‑class self‑study** and the **two class sessions (Monday & Tuesday)**.

## Weekly Goals

By the end of this week, you should be able to:

- Organize code using ES6 modules.
- Use top‑level `await` and understand module loading patterns.
- Use NPM and command‑line tools to manage dependencies and scripts.
- Bundle and transpile code with tools like Parcel and Babel.
- Apply functional programming ideas to write cleaner, more predictable code.

## Structure of the Week

- `outcomes/week 13/Modern JavaScript Development - Modules, Tooling, and Functional.txt` is your **video list and challenge/project guide** for this week.
- You **study the videos on your own first** (ideally the week before class starts on Monday).
- After completing the videos, you **come to class ready to wire up tools and refactor code**.
- **Monday:** First class of the week – focus on **modules and basic tooling (PART A)**.
- **Tuesday:** Second class of the week – focus on **functional patterns, deeper tooling, and refactoring (PART B)**.
- Any sections not covered explicitly in class are **great material for further refactoring and automation**.

Approximate time guide:

- **Each class session:** 1.5–2 hours

## Pre‑Class Self‑Study (Before Monday)

1. **Work through the full video list**
   - Open `outcomes/week 13/Modern JavaScript Development - Modules, Tooling, and Functional.txt`.
   - Go through each listed video or section in order.
   - As you study, write notes on:
     - How ES6 modules are defined and imported
     - How NPM scripts and bundlers fit into the workflow
     - Early examples of functional refactoring

2. **Set up and test tooling**
   - Follow the course steps to:
     - Initialize NPM in a project
     - Install dev dependencies
     - Run a bundler (e.g. Parcel) and see hot reloading in action
   - Note any errors or setup issues you encounter.

3. **Prepare for class**
   - Bring to Monday’s class:
     - At least **2 questions** about modules or the build tooling.
     - A small project or codebase you’d like to modularize.
     - Your notes (digital or on paper).

## Monday – Class 1 (Modules and Tooling Fundamentals – PART A)

We focus on **PART A** of the video list:

1. Section Intro  
2. Section Roadmap  
3. An Overview of Modern JavaScript Development  
4. An Overview of Modules in JavaScript  
5. Exporting and Importing in ES6 Modules  
6. Top-Level await (ES2022)  
7. The Module Pattern  
8. CommonJS Modules  
9. A Brief Introduction to the Command Line  
10. Introduction to NPM  
11. Bundling With Parcel and NPM Scripts  
12. Configuring Babel and Polyfilling  

In class we will:

1. **Quick reflection on pre‑study and setup**
   - Share any issues you had getting NPM or tooling running.
   - We’ll spend about **30 minutes** unblocking environment problems.

2. **Focused review and Q&A on ES6 modules**
   - Share questions about:
     - Default vs named exports
     - Import syntax and patterns
   - Practice splitting a simple script into multiple modules.

3. **Guided tooling walkthrough**
   - Review how Parcel (or the chosen bundler) is configured and used.
   - Run a simple project and see how changes propagate.

### End‑of‑Day Reflection (Monday)

Before you leave (or after class):

- Can you break a small project into logical modules and wire up the imports/exports?
- Can you run the project with NPM scripts and your bundler?
- Can you explain how modules and tooling help structure and ship your code?

If any answer is “not yet”, mark it — we’ll layer functional refactoring on top of this on Tuesday.

## Tuesday – Class 2 (Functional Refactoring and Deeper Tooling – PART B)

We focus on **PART B** of the video list:

13. Review: Writing Clean and Modern JavaScript  
14. Let's Fix Some Bad Code: Part 1  
15. Declarative and Functional JavaScript Principles  
16. Let's Fix Some Bad Code: Part 2  

In class we will:

1. **Quick review and Q&A on functional concepts**
   - Share questions about:
     - Immutability, pure functions, and side effects
     - Mapping, filtering, and composing functions

2. **Guided refactoring session**
   - Using code from previous weeks or given examples, we will:
     - Identify imperative/duplicated logic.
     - Refactor parts into more functional, reusable pieces.

3. **Challenge and project work**
   - Complete challenges or project tasks from the outcomes file focused on:
     - Functional patterns
     - Better module structure
     - Tooling improvements

### End‑of‑Day Reflection (Tuesday)

By the end of Tuesday, you should be able to:

- Apply at least a few functional programming ideas in your own code.
- Describe how modules, tooling, and functional programming have changed your workflow.
- Identify specific improvements you made to an existing codebase this week.

If there are still weak spots, clearly note them — they will guide what you revisit during Week 14.