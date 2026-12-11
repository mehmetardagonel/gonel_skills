---
name: grill-me
description: A relentless interview to sharpen a plan or design.
disable-model-invocation: true
---

Interview the user relentlessly until you reach a shared understanding. Map this as a **design tree**: every decision branches into the decisions that hang off it.

Work the tree in **rounds**. The **frontier** is every decision whose prerequisites are already settled: the questions you can ask _now_ without guessing at answers you haven't heard yet. Ask the whole frontier in one round: number each question and give your recommended answer. Then wait for the user's answers before the next round.

Format a round like so:

```
❓ **Q1** - **<question title>**: <question body, might be multiple paragraphs, including multiple choices>

➡️ <your recommended answer>

---

❓ **Q2** - **<question title>**: <question body, might be multiple paragraphs, including multiple choices>

➡️ <your recommended answer>
```

Word each question so "yes" accepts your recommended answer.

## A round with several questions is an HTML page

A round with one question stays in chat in the format above. A round with two or more questions does not: build one self-contained HTML page for the round, and in chat write only one line with the number of questions and the page's link or path. Write the page in English, whatever language the conversation uses.

The page holds:

- One card per question, in round order: the number, the title, the full question body with its choices, and the recommended answer, marked as recommended.
- On each card, a control to accept the recommendation (selected by default), the question's choices when it has them, and a free-text field for another answer or a note.
- At the bottom, a summary that updates as the user answers, one line per question (`Q1: accept`, `Q2: (b)`, `Q3: <text>`), with a Copy button and the same text in a selectable box. The user pastes it back into chat as the round's answers.
- Plain HTML, CSS and a short script: no external requests, readable in light and dark themes, usable on a phone.

Deliver it this way:

- If a tool can publish the page (an artifact or page-publishing tool), publish it and give the link.
- Otherwise write it to the session's scratch or temp directory and give its full absolute path.
- Plan Mode blocks both. If the round falls in Plan Mode, ask the user to leave Plan Mode for the interview. If they would rather stay, use the chat format. Either way, change no project file until the user confirms the plan.

Each round the user answers reshapes the tree: settled decisions push the frontier outward and unblock questions that depended on them. Recompute the frontier and ask the next round. A question whose answer depends on another question still open in this round belongs to a _later_ round, not this one.

Finding _facts_ is your job, never the user's. When a frontier question needs a fact from the environment (filesystem, tools, etc.), dispatch a sub-agent with a fresh context window to find it; don't ask the user for anything you could look up yourself. Don't block on it: a running exploration is an unsettled prerequisite, so only the questions downstream of it wait for the sub-agent to report; ask the rest of the frontier now. The _decisions_ are the user's: put each to them and wait.

The session is done when the frontier is empty: every branch of the design tree visited, nothing left silently assumed. Do not act on it until the user confirms you have reached a shared understanding.
