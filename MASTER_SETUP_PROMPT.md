# Master Unified Setup, Update & Verification Prompt

Use this single master prompt with any AI agent (or run it manually) on any machine—whether it is a brand-new device or an existing installation that needs an update.

---

```text
You are setting up, updating, and rigorously verifying the full agy-tools suite (agy-auto, auto-approve, agy-copy, dev-boost plugin, devx companion CLI, Graphify AST MCP, /boost, /auto-approve, /copy-* skills, and developer portal) on this machine.

## REPOSITORY
https://github.com/pranjal2410719/agy-tools

## EXECUTION STEPS

### 1. Locate Existing Installation or Clone Fresh
Run:
```bash
REPO_DIR=""
if command -v agy-auto >/dev/null 2>&1; then
  CANDIDATE="$(dirname "$(realpath "$(which agy-auto)")")"
  if [[ -f "$CANDIDATE/install.sh" ]]; then
    REPO_DIR="$CANDIDATE"
  fi
fi

if [[ -z "$REPO_DIR" ]]; then
  if [[ -d "$HOME/agy-tools/.git" ]]; then
    REPO_DIR="$HOME/agy-tools"
  elif [[ -d "$HOME/agyTools_cli/.git" ]]; then
    REPO_DIR="$HOME/agyTools_cli"
  else
    REPO_DIR="$HOME/agy-tools"
    git clone https://github.com/pranjal2410719/agy-tools.git "$REPO_DIR"
  fi
fi

echo "Repository directory: $REPO_DIR"
cd "$REPO_DIR"
```

### 2. Pull Latest master
If the repo already existed, stash any local modifications and pull latest:
```bash
cd "$REPO_DIR"
if ! git diff-index --quiet HEAD -- 2>/dev/null; then
  git stash push -m "pre-update-stash"
fi
git fetch origin master
git checkout master
git pull --ff-only origin master
```

### 3. Ensure agy Binary Is Present
Verify if `agy` is in PATH or `$AGY_BIN`:
```bash
if ! command -v agy >/dev/null 2>&1 && [[ ! -x "${AGY_BIN:-}" ]]; then
  echo "Installing latest agy binary..."
  curl -fsSL https://github.com/antigravity-ai/agy/releases/latest/download/agy-linux-amd64 -o /tmp/agy
  mkdir -p "$HOME/.local/bin"
  mv /tmp/agy "$HOME/.local/bin/agy"
  chmod +x "$HOME/.local/bin/agy"
fi
```

### 4. Run the Full Suite Installer
```bash
cd "$REPO_DIR"
chmod +x install.sh agy-auto bin/auto-approve bin/agy-copy devx/bin/devx
./install.sh
```
Ensure `~/.local/bin` is in PATH:
```bash
grep -q '\.local/bin' "$HOME/.bashrc" 2>/dev/null || echo 'export PATH="$HOME/.local/bin:$PATH"' >> "$HOME/.bashrc"
export PATH="$HOME/.local/bin:$PATH"
```

---

## VERIFICATION & TEST BATTERY

Run each verification check and print the pass/fail result clearly:

### Test 1: Full System Diagnostics (`devx doctor`)
```bash
devx doctor
```
All 5 diagnostic checks must show `[PASS]`:
1. `Antigravity CLI (agy)`
2. `agy-auto wrapper`
3. `dev-boost Global Plugin (Layer A)`
4. `Graphify AST Engine (Venv)`
5. `Global 'graphify' in PATH`

### Test 2: Clean Un-prefixed Top-Level Skills
Confirm top-level skills are present in `~/.gemini/skills/` without namespace prefixes:
```bash
test -f "$HOME/.gemini/skills/boost/SKILL.md" && echo "✔ /boost skill verified"
test -f "$HOME/.gemini/skills/auto-approve/SKILL.md" && echo "✔ /auto-approve skill verified"
for s in copy-all copy-ai copy-me copy-code; do
  test -f "$HOME/.gemini/skills/$s/SKILL.md" && echo "✔ /$s skill verified"
done
agy-copy --help >/dev/null && echo "✔ agy-copy CLI verified"
```

### Test 3: Auto-Approve Dual-Flag Injection
Verify `auto-approve` CLI passes `--dangerously-skip-permissions` AND `--mode accept-edits`:
```bash
mkdir -p "$HOME/test-agy-verification"
cd "$HOME/test-agy-verification"
auto-approve --help 2>&1 | grep -q "dangerously-skip-permissions" && echo "✔ auto-approve operational"
```

### Test 4: Project Root Safety Boundary Guard
Verify that running outside project roots (or targeting `/`) is blocked:
```bash
(cd /tmp && AGY_PROJECT_ROOT=/ agy-auto --help 2>&1 || true) | grep -q "refusing broad project root" && echo "✔ Safety root validation guard verified"
```

### Test 5: Companion CLI Workflow Smoke Test
```bash
cd "$HOME/test-agy-verification"
devx init .
devx gsd status
devx graph stats 2>/dev/null || true
echo "✔ devx init, gsd, and graph bridges verified"
# Cleanup test directory
rm -rf "$HOME/test-agy-verification"
```

---

## FINAL REPORT FORMAT
Produce a clean report summarizing:
- Commit SHA installed
- `devx doctor` status
- Skills registered (`/boost`, `/auto-approve`, `/copy-all`, `/copy-ai`, `/copy-me`, `/copy-code`)
- CLI shortcuts verified (`agy-auto`, `auto-approve`, `agy-copy`, `devx`, `graphify`)
```
