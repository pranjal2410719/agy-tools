---
name: boost
description: Activate AGY Boost Mode — combines Graphify AST blast-radius mapping, GSD spec-driven planning, and Ponytail minimal-diff discipline for complex tasks.
---

# Boost Mode (`/boost`)

Use `/boost` when tackling non-trivial features, multi-file refactors, or cross-module bugs. Skip it for typos or one-liners (use `/gsd-fast` or a standard prompt instead).

## Execution Pipeline

1. **Map Before Coding (Graphify AST):**
   - Query `dev-boost_graphify` (`god_nodes`, `query_graph`, `get_neighbors`, `shortest_path`) to identify core hubs, callers, and blast radius before reading raw files.
   - If `graphify-out/` is missing, build/update it via `devx graph update` or `/graphify`.
2. **Lock Scope & Spec (GSD-Core):**
   - Check `.planning/STATE.md` (or run `/gsd-progress`).
   - For ambiguous or multi-step work, clarify boundaries (`/gsd-discuss-phase`) and write a discrete plan (`/gsd-plan-phase`) before editing.
3. **Minimal Complete Diff (Ponytail Ladder):**
   - Apply the Ponytail Decision Ladder: does it need to exist -> already in codebase -> stdlib/native -> shortest clean diff.
   - Add one focused test or self-check for any new non-trivial logic.
4. **Verify Before Shipping:**
   - Run `/ponytail-review` on changed files and `/gsd-verify-work` against acceptance criteria.
   - End with what was skipped/not checked and any user-facing risk.
