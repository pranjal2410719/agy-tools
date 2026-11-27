---
name: copy-all
description: Copy the entire chat conversation (all user instructions and all AI responses) to the system clipboard.
---

# Copy All (`/copy-all`)

Copies the **entire conversation** (both user prompts and AI responses in order) to the system clipboard.

## Execution

Run the helper with the current conversation ID (from `<conversation_transcript>` / `Conversation ID` in context, or omit `--conv` to use the latest active conversation):

```bash
agy-copy all --conv "<conversation-id>"
```

If `agy-copy` is not in `PATH`, run `~/.local/bin/agy-copy all`.
Report the character/line count copied to the user concisely.
