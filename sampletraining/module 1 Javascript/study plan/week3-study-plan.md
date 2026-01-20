# Week 3 Study Plan: JavaScript in the Browser – DOM and Events [PROJECT]

This week, you will learn how to make web pages interactive using the DOM and event handling. Use this study plan to guide your **pre‑class self‑study** and the **two class sessions (Monday & Tuesday)**.

## Weekly Goals

By the end of this week, you should be able to:

- Explain what the DOM is and how JavaScript interacts with it.
- Select, create, modify, and remove DOM elements from JavaScript.
- Handle user events (clicks, keypresses, etc.) to drive interactivity.
- Implement simple games or interactive features (e.g. “Guess My Number”, “Pig Game”).
- Refactor DOM and event code for clarity, reusability, and DRY principles.

## Structure of the Week

- `outcomes/week 3/JavaScript in the Browser - DOM and Events [PROJECT].txt` is your **video list and project guide** for this week.
- You **study the videos on your own first** (ideally the week before class starts on Monday).
- After completing the videos, you **come to class ready to discuss and build**.
- **Monday:** First class of the week – focus on **core DOM manipulation and basic events (PART A)**.
- **Tuesday:** Second class of the week – focus on **game logic, advanced interactions, and refactoring (PART B)**.
- Any sections not covered explicitly in class are **great candidates for extra features in your projects**.

Approximate time guide:

- **Each class session:** 1.5–2 hours

## Pre‑Class Self‑Study (Before Monday)

1. **Work through the full video list**
   - Open `outcomes/week 3/JavaScript in the Browser - DOM and Events [PROJECT].txt`.
   - Go through each listed video or section in order.
   - As you study, pause and write notes on:
     - New DOM methods (selectors, properties, styles)
     - Event types and how listeners are attached
     - Any parts of the project setup that feel unclear

2. **Rebuild and experiment with examples**
   - Re‑type and run the DOM and event examples from the course.
   - Experiment with:
     - Selecting different elements
     - Changing text, styles, and attributes
     - Handling different events (click, keydown, etc.)
   - For at least **3 examples**, write down:
     - What interaction you were trying to build
     - The code you wrote
     - What happened and why

3. **Prepare for class**
   - Bring to Monday’s class:
     - At least **2 questions** about DOM selection or events.
     - A very small interactive snippet (e.g. a button that changes text) you built.
     - Your notes (digital or on paper).

## Monday – Class 1 (DOM Fundamentals and Basic Events – PART A)

We focus on **PART A** of the video list:

1. Section Intro  
2. Section Roadmap  
3. PROJECT #1: Guess My Number!  
4. What's the DOM and DOM Manipulation  
5. Selecting and Manipulating Elements  
6. Handling Click Events  
7. Implementing the Game Logic  
8. Manipulating CSS Styles  
9. Implementing Highscores  
10. Refactoring Our Code: The DRY Principle  

In class we will:

1. **Quick reflection on pre‑study**
   - Write a short list of anything about DOM selection or updates that still feels confusing.
   - We’ll spend about **30 minutes** discussing these points together.
   - Goal: make sure you can reliably select and update elements before adding full game logic.

2. **Focused review and Q&A on DOM and events**
   - Share questions about:
     - `querySelector`, `querySelectorAll`, and related methods
     - Changing `textContent`, `innerHTML`, styles, and classes
     - Adding and removing event listeners
   - We’ll do quick “predict what changes on the page” exercises.

3. **Guided practice: small interactive components**
   - Together, we’ll build or refine small interactive pieces, such as:
     - A button that reveals/hides content
     - A simple counter that increases/decreases on click
   - We’ll emphasize:
     - Separating DOM selection, logic, and updating the UI.
     - Keeping the code DRY when similar behavior repeats.

### End‑of‑Day Reflection (Monday)

Before you leave (or after class):

- Can you select an element and change its content and style from JavaScript?
- Can you describe the steps to add an event listener to a button?
- Can you explain, in plain language, what the DOM is?

If any answer is “not yet”, mark it in your notes — we’ll apply these ideas in full games on Tuesday.

## Tuesday – Class 2 (Game Logic, Advanced Events, and Refactoring – PART B)

We focus on **PART B** of the video list:

12. PROJECT #2: Modal Window  
13. Working With Classes  
14. Handling an "Esc" Keypress Event  
15. PROJECT #3: Pig Game  
16. Rolling the Dice  
17. Switching the Active Player  
18. Holding Current Score  
19. Resetting the Game  

In class we will:

1. **Quick review and Q&A on project features**
   - Share questions specifically about:
     - The “Guess My Number” or “Pig Game” projects
     - Handling multiple events and game states
     - Where to put logic vs DOM updates
   - We’ll analyze short code snippets to see how state changes in response to events.

2. **Guided practice: building or extending a game**
   - Using the project guidance in `outcomes/week 3/JavaScript in the Browser - DOM and Events [PROJECT].txt`, we will:
     - Walk through key pieces of game logic.
     - Add or refine at least one feature (e.g. reset button, score tracking, difficulty changes).
   - We will emphasize:
     - Clear variable names for state (score, secret number, etc.).
     - Separating side‑effects (DOM changes) from pure logic when possible.

3. **Refactoring and CHALLENGE support**
   - Work through **CHALLENGE #1** and any related refactoring tasks from the outcomes file.
   - Look for opportunities to:
     - Extract repeated code into functions.
     - Make event handlers shorter and clearer.

### End‑of‑Day Reflection (Tuesday)

By the end of Tuesday, you should be able to:

- Describe how user events flow into your game logic and back out to the UI.
- Add a new feature to an existing DOM‑based project with confidence.
- Identify at least one place where you refactored or improved your DOM/event code and explain why it’s better.

If there are still weak spots, clearly note them — they will guide what you revisit during Week 4.