---
name: copy-ai
description: Copy only all AI-generated responses from the entire chat conversation to the system clipboard.
---

# Copy AI Responses (`/copy-ai`)

Copies **only the AI-generated responses** across the entire conversation to the system clipboard (excludes user prompts).

## Execution

Run the helper with the current conversation ID (from `Conversation ID` in context, or omit `--conv` to use the latest active conversation):

```bash
agy-copy ai --conv "<conversation-id>"
```

If `agy-copy` is not in `PATH`, run `~/.local/bin/agy-copy ai`.
Report the character/line count copied to the user concisely.
