---
name: verification
description: "Apply after completing a task, before declaring done. Verify against the real artifact (run the feature, read the actual value, inspect the diff), not a proxy, self-report, or 'it compiles.'"
---

# Prove It Works

Verify every output by checking the real thing directly: run the feature, read the actual value, inspect the diff. Proxies (file mtimes, self-reports, cached output, "it compiles") do not count. When a check fails, suspect the observation method before the system.

Script the check when you can. A deterministic script that reruns the comparison beats a one-time look. Keep its output where the human can see it, and commit it only when the trail must be auditable later.

## Tests worth keeping

A test earns its place only if it can fail for a real bug. When you write or review tests:

- **Test behaviour at a public interface**, not internals. A test that breaks on a refactor while behaviour is unchanged is coupled to the implementation.
- **Expected values come from an independent source**: a literal, a worked example, the spec. Never recompute the expected value the way the code does; that test passes by construction.
- **One behaviour per test, named after it.** The name says what breaks when it fails.
- **Fake only at the boundaries**: network, model, database, clock, filesystem. Never mock the unit under test.
- **Deterministic and fast**: no sleeps, no network, no unseeded randomness.
- **Prove it can fail.** Break the code (or invert the assertion) once and watch the test go red before trusting its green.
- **No padding**: no tests for trivial getters or settings echoed back, no duplicate tests of one behaviour, no snapshots taken from current output without checking them. Coverage is not a goal.
- **Unit tests prove correctness, not quality.** Whether results are good (accuracy, latency, answer quality) is measured by an evaluation harness on real data, not by unit tests with fakes.
