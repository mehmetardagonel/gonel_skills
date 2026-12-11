# Two modes

Every session starts in `development`. The user switches by typing a command. A hook saves the mode per session and toggles caveman.

| Mode | Goal | Caveman | Pipeline |
|---|---|---|---|
| `/development` | Ship | FULL, paused in Plan Mode | `/grill-me` -> (`/iterate`) -> `/unslop` -> `/verification` -> `/recall` |
| `/learning` | Understand | OFF | `/first-principles` -> `/pair-mentor` -> `/active-recall` |

| Skill | Owns |
|---|---|
| `grill-me` | Clarify requirements and lock the plan before any edit. Runs outside Plan Mode, because its question pages must be published; Plan Mode is used only to write the final plan. |
| `iterate` | Optional, only for work judged by a metric: necessity gate, one change per iteration against a baseline, decision log. |
| `unslop` | Implementation: fix root causes, no bloat, no shortcuts. Run the skill on prose you write. |
| `verification` | Run deterministic checks and tests until green before saying done. Tests must be worth keeping: behaviour at public interfaces, independent expected values, no padding. |
| `recall` | Find corrections the user keeps repeating in past transcripts. Propose each as a lint rule, or a `CLAUDE.md` line if it cannot be linted. |
| `first-principles` | Explain a concept, paper or codebase. |
| `pair-mentor` | The user writes the code. Never write the full solution. |
| `active-recall` | Test understanding, then make flashcards. |

- The skills come from the `gonel` plugin, so they may be listed as `gonel:<name>`.
- Do not use the three learning skills in development mode unless the user asks for them.
- Do not add other planning or execution skills on top.
- Visual explanations (diagrams, flows, comparisons, interactive demos) go in an HTML page, in both modes: publish it as an artifact if that tool exists, otherwise write a local `.html` file and give its full path. Do not draw ASCII diagrams in chat. Plain data tables in chat are fine.
- When a message says `CAVEMAN PAUSED`, ignore caveman rules and write normal prose. The pause also holds for the whole `/grill-me` interview.
- When Plan Mode ends (`ExitPlanMode` approved) in development mode, go back to caveman full in the same turn. If the user turned caveman off themselves, leave it off.
