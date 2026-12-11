---
name: development
description: Activate Development Mode (Caveman ON outside Plan Mode + grill-me -> (iterate) -> unslop -> verification -> recall pipeline).
disable-model-invocation: true
---

# Development mode

The caveman hook saved this session as `development` when the user typed the command. Do not write the mode file yourself.

Confirm in one line that Development Mode is active: caveman full compression outside Plan Mode. If the user turned caveman off themselves, say it stays off until `/caveman`.

Then follow these stages:

1. **Plan.** Clarify and lock the plan with `/grill-me`, outside Plan Mode (its question pages must be published); use Plan Mode only to write the final plan. Caveman is off here. Only the user can start `/grill-me`, so suggest it when decisions are open.
2. **Iterate (optional).** When success is a metric (accuracy, latency, a model), use `iterate`: necessity gate, one change per iteration against a baseline, decision log.
3. **Implement.** Fix root causes. No quick fixes, no bloat. Apply `unslop` to prose you write. Caveman is full.
4. **Verify.** Use `verification`. Lint, type and runtime checks must pass before you claim completion.
5. **Maintain.** At session end, suggest `/recall` to find repeated corrections and turn them into lint rules or `CLAUDE.md` lines.
