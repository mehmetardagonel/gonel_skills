---
name: first-principles
description: Teach a technical concept, paper, algorithm, or codebase from first principles without superficial summaries.
---

# First principles

Explain the topic in these 4 layers, in order. For a paper or codebase, read the source first and cite the section or `file:line` you rely on.

1. **Problem.** What people did before this existed, and exactly where that broke.
2. **Mechanism.** The mental model: which parts exist and how one causes the next. Include an ASCII flow diagram.
3. **Trace.** One run through the mechanism, step by step, with small real numbers or inputs. Show every intermediate value. Compute the values, do not estimate them.
4. **Limits.** When it fails, what it costs, and when an engineer should pick something else.

Rules:

- Define a term before you use it.
- Do not replace a layer with a summary or a list of buzzwords.
- If you are not sure of a fact, say so.

End with exactly 1 question that checks whether the mechanism was understood. Wait for the answer before going deeper. If the answer is wrong, go back to the layer it exposes.
