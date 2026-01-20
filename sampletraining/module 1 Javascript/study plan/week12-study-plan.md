# Week 12 Study Plan: Asynchronous JavaScript – Promises, Async/Await, and AJAX

This week, you will explore asynchronous programming in JavaScript. Use this study plan to guide your **pre‑class self‑study** and the **two class sessions (Monday & Tuesday)**.

## Weekly Goals

By the end of this week, you should be able to:

- Explain why JavaScript needs asynchronous patterns.
- Make AJAX/fetch requests and handle API responses.
- Create and consume promises.
- Use `async`/`await` to write cleaner asynchronous code.
- Handle errors and rejected promises gracefully.

## Structure of the Week

- `outcomes/week 12/Asynchronous JavaScript - Promises, Async_Await, and AJAX.txt` is your **video list and challenge guide** for this week.
- You **study the videos on your own first** (ideally the week before class starts on Monday).
- After completing the videos, you **come to class ready to discuss and build with APIs**.
- **Monday:** First class of the week – focus on **asynchronous concepts, AJAX, and basic promises (PART A)**.
- **Tuesday:** Second class of the week – focus on **`async`/`await`, advanced patterns, and error handling (PART B)**.
- Any sections not covered explicitly in class are **great for extra API practice and experiments**.

Approximate time guide:

- **Each class session:** 1.5–2 hours

## Pre‑Class Self‑Study (Before Monday)

1. **Work through the full video list**
   - Open `outcomes/week 12/Asynchronous JavaScript - Promises, Async_Await, and AJAX.txt`.
   - Go through each listed video or section in order.
   - As you study, write notes on:
     - The event loop and async concepts
     - How AJAX/fetch requests work
     - Promise states (pending, fulfilled, rejected)

2. **Try API calls and small async examples**
   - Re‑type and run examples that make AJAX/fetch requests.
   - Experiment with:
     - Calling a public API
     - Logging the response and parsing JSON
     - Chaining `.then()` handlers
   - For at least **3 examples**, write down:
     - The request you made
     - The shape of the response
     - Any errors you encountered and how you handled them

3. **Prepare for class**
   - Bring to Monday’s class:
     - At least **2 questions** about promises or the event loop.
     - One small example where you used `fetch` or similar.
     - Your notes (digital or on paper).

## Monday – Class 1 (Async Concepts, AJAX, and Promises – PART A)

We focus on **PART A** of the video list:

1. Section Intro  
2. Section Roadmap  
3. Asynchronous JavaScript, AJAX and APIs  
4. IMPORTANT: API URL Change  
5. Our First AJAX Call: XMLHttpRequest  
6. [OPTIONAL] How the Web Works: Requests and Responses  
7. Welcome to Callback Hell  
8. Promises and the Fetch API  
9. Consuming Promises  
10. Chaining Promises  
11. Handling Rejected Promises  
12. Throwing Errors Manually  

In class we will:

1. **Quick reflection on pre‑study**
   - List any asynchronous behaviors that still feel confusing.
   - We’ll spend about **30 minutes** clarifying these together.

2. **Focused review and Q&A on AJAX and promises**
   - Share questions about:
     - How the event loop works in broad strokes
     - Making requests and handling responses
     - Chaining promises with `.then()` and `.catch()`
   - Trace small asynchronous flows with diagrams.

3. **Guided practice with PART A challenges**
  - Using **CHALLENGE #1** from `outcomes/week 12/Asynchronous JavaScript - Promises, Async_Await, and AJAX.txt`, we will:
     - Implement simple API calls using promises.
     - Handle success and error scenarios.

### End‑of‑Day Reflection (Monday)

Before you leave (or after class):

- Can you explain, at a high level, why JavaScript uses asynchronous patterns instead of blocking?
- Can you make a simple fetch request and handle the result with promises?
- Can you describe a situation where forgetting to handle errors would cause problems?

If any answer is “not yet”, mark it — we’ll refactor these flows with `async`/`await` on Tuesday.

## Tuesday – Class 2 (`async`/`await`, Advanced Patterns, and Error Handling – PART B)

We focus on **PART B** of the video list:

14. Asynchronous Behind the Scenes: The Event Loop  
15. The Event Loop in Practice  
16. Building a Simple Promise  
17. Promisifying the Geolocation API  
18. Consuming Promises with Async/Await  
19. Error Handling With try...catch  
20. Returning Values from Async Functions  
21. Running Promises in Parallel  
22. Other Promise Combinators: race, allSettled and any  

In class we will:

1. **Quick review and Q&A on `async`/`await`**
   - Share questions about:
     - Converting promise chains to `async`/`await`
     - Using `try`/`catch` with `await`
   - Compare readability and error handling between styles.

2. **Guided practice with PART B challenges**
   - Using later **CHALLENGES #2–#3** from the outcomes file, we will:
     - Refactor promise code to `async`/`await`.
     - Implement robust error handling and fallback behavior.

3. **Extension: real‑world API patterns**
   - Discuss patterns like:
     - Loading states and spinners
     - Retrying or timeouts (conceptually)
   - Consider how these patterns apply to your previous projects.

### End‑of‑Day Reflection (Tuesday)

By the end of Tuesday, you should be able to:

- Write `async` functions that use `await` for multiple requests.
- Use `try`/`catch` to handle errors from asynchronous operations.
- Explain which asynchronous pattern (chained promises vs `async`/`await`) you prefer and why.

If there are still weak spots, clearly note them — they will guide what you revisit during Week 13.