# Week 9 Study Plan: Advanced DOM and Events [PROJECT]

This week, you will deepen your understanding of DOM manipulation and event handling. Use this study plan to guide your **pre‑class self‑study** and the **two class sessions (Monday & Tuesday)**.

## Weekly Goals

By the end of this week, you should be able to:

- Manipulate DOM elements and structure at a more advanced level.
- Handle complex events, including propagation, bubbling, and capturing.
- Implement event delegation for performant, maintainable code.
- Build advanced UI components (tabbed components, sticky navigation, sliders, lazy loading).
- Improve script loading and overall UI performance.

## Structure of the Week

- `outcomes/week 9/Advanced DOM and Events [PROJECT].txt` is your **video list and advanced UI/project guide** for this week.
- You **study the videos on your own first** (ideally the week before class starts on Monday).
- After completing the videos, you **come to class ready to discuss and build**.
- **Monday:** First class of the week – focus on **advanced DOM manipulation and event propagation/delegation (PART A)**.
- **Tuesday:** Second class of the week – focus on **advanced UI components and performance optimizations (PART B)**.
- Any sections not covered explicitly in class are **great areas for extra UI polish and experimentation**.

Approximate time guide:

- **Each class session:** 1.5–2 hours

## Pre‑Class Self‑Study (Before Monday)

1. **Work through the full video list**
   - Open `outcomes/week 9/Advanced DOM and Events [PROJECT].txt`.
   - Go through each listed video or section in order.
   - As you study, write notes on:
     - New DOM APIs and patterns
     - Event propagation and delegation examples
     - Any advanced UI components you want to build

2. **Reproduce and tweak examples**
   - Re‑type and run examples involving advanced DOM operations and events.
   - Experiment with:
     - Creating/removing elements dynamically
     - Adding listeners at different levels for delegation
     - Observing propagation using `event.target` and `event.currentTarget`
   - For at least **3 examples**, write down:
     - What the UI is supposed to do
     - The key DOM/event code
     - How event flow works in that example

3. **Prepare for class**
   - Bring to Monday’s class:
     - At least **2 questions** about event propagation or delegation.
     - One small snippet where you tried event delegation.
     - Your notes (digital or on paper).

## Monday – Class 1 (Advanced DOM and Event Delegation – PART A)

We focus on **PART A** of the video list:

1. Section Intro  
2. Section Roadmap  
3. PROJECT: "Bankist" Website  
4. How the DOM Really Works  
5. Selecting, Creating, and Deleting Elements  
6. Styles, Attributes and Classes  
7. Implementing Smooth Scrolling  
8. Types of Events and Event Handlers  
9. Event Propagation: Bubbling and Capturing  
10. Event Propagation in Practice  
11. Event Delegation: Implementing Page Navigation  
12. DOM Traversing  

In class we will:

1. **Quick reflection on pre‑study**
   - List any DOM or event concepts that still feel fuzzy.
   - We’ll spend about **30 minutes** clarifying these together.

2. **Focused review and Q&A on DOM and events**
   - Share questions about:
     - Creating, inserting, and removing DOM nodes
     - Event propagation (bubbling/capturing)
     - Event delegation strategies
   - We’ll visualize event flow and use console logs to see it in action.

3. **Guided practice for PART A tasks**
   - Using early tasks from the outcomes file, we will:
     - Implement features using event delegation (e.g. handling clicks for many items with one listener).
     - Refactor code that attaches many listeners into a delegated solution.

### End‑of‑Day Reflection (Monday)

Before you leave (or after class):

- Can you explain how event bubbling works with a simple example?
- Can you implement event delegation for a list of items or navigation links?
- Can you identify places in your existing code where delegation might help?

If any answer is “not yet”, mark it — we’ll keep applying these ideas while building advanced UI components on Tuesday.

## Tuesday – Class 2 (Advanced UI Components and Performance – PART B)

We focus on **PART B** of the video list:

13. Building a Tabbed Component  
14. Passing Arguments to Event Handlers  
15. Implementing a Sticky Navigation: The Scroll Event  
16. A Better Way: The Intersection Observer API  
17. Revealing Elements on Scroll  
18. Fixing a Small Scrolling Bug  
19. Lazy Loading Images  
20. Building a Slider Component: Part 1  
21. Building a Slider Component: Part 2  
22. Lifecycle DOM Events  
23. Efficient Script Loading: defer and async  

In class we will:

1. **Quick review and Q&A on advanced UI components**
   - Share questions about:
     - Tabbed components
     - Sticky navigation
     - Sliders/carousels
     - Lazy loading images and optimizing script loading

2. **Guided component building**
   - Using `outcomes/week 9/Advanced DOM and Events [PROJECT].txt` as a guide, we will:
     - Build or refine at least one advanced UI component in class.
     - Discuss code structure and reusability.

3. **Challenge and optimization work**
   - Complete advanced UI tasks and challenges from the outcomes file.
   - Look for performance improvements (e.g. efficient listeners, script loading techniques).

### End‑of‑Day Reflection (Tuesday)

By the end of Tuesday, you should be able to:

- Build at least one advanced UI component (tabs, sticky nav, slider) using DOM and events.
- Explain one or two concrete ways you improved performance or code structure.
- Identify which DOM/event technique you found most powerful and where you used it.

If there are still weak spots, clearly note them — they will guide what you revisit during Week 10.