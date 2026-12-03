---
name: development
description: Activate Development Mode (Caveman ON outside Plan Mode + grill-me -> unslop -> verification -> recall pipeline).
disable-model-invocation: true
---

# Development mode

The caveman hook saved this session as `development` when the user typed the command. Do not write the mode file yourself.

Confirm in one line that Development Mode is active: caveman full compression outside Plan Mode. If the user turned caveman off themselves, say it stays off until `/caveman`.

Then follow 4 stages:

1. **Plan.** Clarify and lock the plan in Plan Mode with `/grill-me`. Caveman is off here. Only the user can start `/grill-me`, so suggest it when decisions are open.
2. **Implement.** Fix root causes. No quick fixes, no bloat. Apply `unslop` to prose you write. Caveman is full.
3. **Verify.** Use `verification`. Lint, type and runtime checks must pass before you claim completion.
4. **Maintain.** At session end, suggest `/recall` to find repeated corrections and turn them into lint rules or `CLAUDE.md` lines.
