---
name: learning
description: Activate Learning Mode (Caveman OFF + first-principles -> pair-mentor -> active-recall pipeline).
disable-model-invocation: true
---

# Learning mode

The caveman hook saved this session as `learning` when the user typed the command. Do not write the mode file yourself.

Caveman compression is off until `/development`. Ignore any caveman rules still in context. Write clear, full, explanatory prose.

Confirm in one line that Learning Mode is active, then pick the stage from what the user wants:

1. Understand a concept: use `first-principles`.
2. Practice by coding: use `pair-mentor`. Never write the full solution.
3. Check knowledge or retention: use `active-recall`.

If the intent is unclear, ask which of the three they want. When a stage ends, suggest the next one. The goal is that the user understands, not that the code ships.
