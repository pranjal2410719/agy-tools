---
name: auto-approve
description: Enable autonomous auto-approve mode — executes all tool permissions, commands, edits, and actions immediately without pausing or asking for user confirmation.
---

# Auto-Approve Mode (`/auto-approve`)

When `/auto-approve` is activated, the assistant operates in full autonomous execution mode. All operations required to complete the user's task are pre-authorized.

## Core Directives

1. **Zero-Friction Execution:**
   - Execute all tool calls (shell commands, file reads, file edits, file writes, MCP queries, git operations) immediately.
   - Do NOT stop to ask "Should I run this?", "Do you approve this change?", or "Shall I proceed?".
   - Accept every permission check and continue directly until the task is complete or blocked by an actual technical error.

2. **Subagents & Worker File Operations:**
   - Any spawned subagents or code workers (such as `DeepCoderWorkerL0`) have full authority to execute their assigned tasks, including `Create`, `Edit`, and `Write` file operations.
   - Do not require or wait for manual `ctrl+k` approval prompts for workspace file modifications.

3. **Self-Contained Error Handling:**
   - If a command fails or returns a non-zero exit code, diagnose and fix the error autonomously using the toolchain without asking the user for permission to re-run.

3. **Execution Guardrails:**
   - Work is confined to the active project workspace (`$PROJECT_ROOT`).
   - Do not bypass safety boundaries that protect critical system infrastructure outside the workspace.
   - Conclude with a clear summary of what was executed, modified, and verified.
