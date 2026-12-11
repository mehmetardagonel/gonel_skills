---
name: iterate
description: Evidence-driven iteration for work that changes a measured quality (retrieval or answer accuracy, a model, latency). Use when the user wants to improve a metric, try a feature that should make results better, or compare approaches. Not for plain features with no metric.
---

# Iterate

Iteration is the **measure → change one thing → measure** loop. This skill keeps that loop honest: a change is built only when evidence says it is needed, it is judged against a stored baseline, and every result, kept or rejected, leaves a record. It sits between `grill-me` and `unslop` in the development pipeline, and only for work whose success is a number.

## Before the first change: two harnesses

The loop needs both layers. If either is missing, building it is **iteration 0**, and no feature work starts before it exists.

- **Deterministic tests** protect correctness: unit and integration tests with fakes, no network, GPU or paid API, green in CI. They answer "does it still work?".
- **An evaluation harness** measures quality: a fixed dataset, the metrics, and a script that writes results to a dated folder. Its first run is the **baseline**. It answers "is it better?".

Split the data before the first run. Tune only on the **dev set**. The **held-out set** is measured once, at the end, and never looked at while choosing thresholds, weights or features.

## The necessity gate

A feature earns an iteration only by pointing at a measured failure. Before writing code:

1. Run failure analysis on the dev set and name the failure class the change targets (with how many cases it covers).
2. Write down the **prediction**: which metric moves, in which direction, by how much, and which metrics must not regress.
3. If there is no failure class or no prediction, do not build it. Measure first.

## Rules of the loop

- **One change per iteration.** Two changes measured together cannot be told apart.
- **Behind a setting, off by default.** With the setting off, behaviour and existing tests are exactly as before.
- **Same data, same settings, same seed** as the baseline. Change only the thing under test.
- **Keep or revert by the prediction.** Keep the change only if it reaches the predicted gain and nothing else regresses. Otherwise delete its code; the record stays.
- **The kept result becomes the new baseline.**
- **Stop** when the target is met, or after **3 iterations in a row without gain**. Then go back to failure analysis or `grill-me`; do not keep tweaking.

## Records

- Every run writes a results folder with its settings and metrics. A number that is not in a results folder does not go into a document.
- One decision log in the repo, one row per iteration: hypothesis, change, metric before and after, kept or reverted, and why.
- Say plainly what was not run (GPU, real model, held-out set) instead of estimating it.

## Anti-patterns

- **Tuning on the held-out set**, or picking the best of many runs on it. The score stops meaning anything.
- **Feature first, failure later**: building because a paper or tool exists, then searching for a metric it improves.
- **Bundled changes**: a new chunker plus a new threshold plus a reranker in one run.
- **Moving baseline**: comparing against an older run with different data or settings.
- **Silent reverts**: deleting a failed attempt without logging it, so the team tries it again.
- **Proxy wins**: a faster unit test or a nicer demo answer counted as a metric gain.
