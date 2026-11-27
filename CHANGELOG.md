# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.2.0] - 2026-11-27

### Added
- **Conversation Copy CLI (`bin/agy-copy`)**: Extracts Antigravity conversation transcripts from `~/.gemini/antigravity-cli/brain/` (resolving truncated fields from `transcript_full.jsonl`) and copies to clipboard (`wl-copy`, `xclip`, `xsel`, `pbcopy`, `clip.exe`) or prints via `--stdout`. Supports modes `all`, `ai`, `me`, and `code`, plus `--conv <id>`.
- **Top-Level Copy Slash Commands**: Added `/copy-all`, `/copy-ai`, `/copy-me`, and `/copy-code` skills in `plugins/dev-boost/skills/` and linked into `~/.gemini/skills/` via `install.sh`.

---

## [1.1.0] - 2026-11-26

### Added
- **Bundled Productivity Suite**: Integrated `plugins/dev-boost` with Ponytail minimal-diff rules, GSD-Core spec-driven delivery, and Graphify AST Knowledge Graph MCP server.
- **Top-Level Slash Commands**: Added clean, un-prefixed `/boost` and `/auto-approve` skills exposed directly in `~/.gemini/skills/`.
- **Auto-Approve Tooling**:
  - `auto-approve` standalone CLI shortcut.
  - `--auto-approve` / `auto-approve` flag and subcommand for `agy-auto`.
  - `devx auto-approve` and `devx run --auto-approve` commands.
- **Companion CLI (`devx` / `agy-ext`)**:
  - `devx doctor`: System diagnostics across all 5 suite components.
  - `devx init`: Project scaffolding with GSD specs (`.planning/`) and AST index.
  - `devx graph`: Query and manage codebase AST knowledge graphs.
  - `devx gsd`: Phased delivery status and progress tracking.
- **Automated Installer & First-Run Bootstrap**:
  - `install.sh`: One-command setup for binaries, plugin, venv, and MCP configuration.
  - `agy-auto` auto-bootstraps missing tools on first run (`AGY_NO_BOOTSTRAP=1` to disable).
- **Interactive Portal Guide**: Offline developer portal in `portal/index.html`.
- **Master Prompts**: Added dedicated Master Update Prompt and Fresh Setup Prompt in `MASTER_SETUP_PROMPT.md`.

### Changed
- Swapped hardcoded paths in `devx` with dynamic `$HOME` and `PATH` detection.
- Updated `INSTALL.md` and `README.md` with complete documentation of the full suite.

---

## [1.0.0] - 2024-11-14

### Added
- Initial public release of `agy-auto` safety wrapper script.
- Project root validation (refuses `/`, `/home`, `$HOME`).
- Directory confinement (ensures cwd is within project root).
- Automatic sandboxing (`--sandbox --add-dir`).
- Permission guard for `--dangerously-skip-permissions`.
- Initial documentation and MIT License.
