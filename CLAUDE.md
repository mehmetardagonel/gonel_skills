# Workflow

Each phase has one owner. Do not add other planning or execution skills on top.

| Phase | Owner | Rule | Caveman |
|---|---|---|---|
| 1. Plan Mode | `/grill-me` | Clarify requirements and lock the plan before any edit. | OFF |
| 2. Execution | `/unslop` | Fix root causes. No bloat, no shortcuts. Run `unslop` on prose you write (docs, comments, PR text). | FULL |
| 3. Verification | `/verification` | Run deterministic checks and tests until green before saying done. | FULL |
| 4. Maintenance | `/recall` | Find corrections the user keeps repeating in past transcripts. Propose each as a lint rule, or a `CLAUDE.md` line if it cannot be linted. | FULL |

`/grill-me` and `/recall` start only when the user types them. In Plan Mode without `/grill-me`, still ask about open decisions before locking the plan.

# Caveman and Plan Mode

- In Plan Mode (from `EnterPlanMode` on) or during `/grill-me`: caveman compression is off. Write normal, complete prose.
- As soon as Plan Mode ends (`ExitPlanMode` approved) or `/grill-me` finishes: go back to `/caveman full` in the same turn, without being asked.
- If the user turned caveman off themselves, leave it off.
