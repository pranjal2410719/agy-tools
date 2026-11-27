---
name: copy-me
description: Copy only all user instructions/prompts from the entire chat conversation to the system clipboard.
---

# Copy User Instructions (`/copy-me`)

Copies **only the user's instructions/messages** across the entire conversation to the system clipboard (excludes AI responses).

## Execution

Run the helper with the current conversation ID (from `Conversation ID` in context, or omit `--conv` to use the latest active conversation):

```bash
agy-copy me --conv "<conversation-id>"
```

If `agy-copy` is not in `PATH`, run `~/.local/bin/agy-copy me`.
Report the character/line count copied to the user concisely.
