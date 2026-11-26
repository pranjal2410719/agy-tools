---
name: gsd
description: "Git. Ship. Done. (GSD Core) - Spec-driven development, phase planning, wave-based execution, and verification loops that eliminate context rot."
argument-hint: "[progress | discuss | plan <N> | execute <N> | verify | ship | new-project]"
---

# /gsd — Git. Ship. Done. (Unified Phase Workflow)

GSD turns complex development goals into shipped software through structured, disciplined phases:
**Discuss ➔ Plan ➔ Execute ➔ Verify ➔ Ship**

State is tracked durably in `.planning/` (`ROADMAP.md`, `STATE.md`, `PHASE-<N>-SPEC.md`, `PHASE-<N>-PLAN.md`) rather than ephemeral chat memory, eliminating context degradation.

## Workflow Commands

### 1. Progress & Intent Dispatch
- `/gsd progress` (or `/gsd-progress`): Check project progress, current milestone, and intelligently route to next action.
- `/gsd progress --next`: Automatically determine and advance to the next step.
- `/gsd progress --do "<task>"`: Match intent and dispatch to the right GSD capability.

### 2. Discuss Phase
- `/gsd discuss <topic>` (or `/gsd-discuss-phase`): Clarify requirements, capture decisions, define scope boundaries, and resolve edge cases before planning code.

### 3. Plan Phase
- `/gsd plan <phase-number>` (or `/gsd-plan-phase <N>`): Decompose phase into atomic, test-backed execution steps, define dependencies, and specify clear verification criteria.

### 4. Execute Phase
- `/gsd execute <phase-number>` (or `/gsd-execute-phase <N>`): Execute planned work in parallel waves or focused sequential steps. Follows the Ponytail decision ladder (minimal diff, no bloat).

### 5. Verify Work
- `/gsd verify` (or `/gsd-verify-work`): Run tests, conversational User Acceptance Testing (UAT), and verify against the phase criteria before marking complete.

### 6. Ship
- `/gsd ship` (or `/gsd-ship`): Final checklist, run audits/linters, generate concise PR summary, and prepare branch for merge.

### 7. New Project / Milestone
- `/gsd new-project` (or `/gsd-new-project`): Initialize `.planning/` structure, gather codebase context, and generate roadmap.
- `/gsd new-milestone` (or `/gsd-new-milestone`): Define next milestone scope.

## Durable Directory Structure (`.planning/`)
```
.planning/
├── ROADMAP.md        # Milestones and target phases
├── STATE.md          # Current status, active phase, blockers
├── phases/           # Phase specs, plans, and verification logs
│   ├── 01-foundation/
│   └── 02-core-engine/
└── audits/           # Milestone reviews and security/quality audits
```
