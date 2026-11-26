# Master Prompts for agy-auto Suite

Two ready-to-run prompts for AI agents (or manual setup):
1. [Master Update Prompt (for existing/outdated devices)](#1-master-update-prompt-existingoutdated-device)
2. [Master Fresh Setup Prompt (for new devices)](#2-master-fresh-setup-prompt-new-device)

---

## 1. Master Update Prompt (Existing/Outdated Device)

Copy-paste this prompt to an AI agent on any device with an existing `agy-auto` install to bring it up to date with all bundled utilities (`dev-boost`, un-prefixed `/boost` & `/auto-approve`, `auto-approve` CLI, `devx`, and `portal`):

```text
You are updating the agy-auto wrapper toolkit (agy-tools) on this device to include the latest bundled suite: agy-auto, dev-boost plugin (Ponytail, GSD-Core, Graphify AST MCP), clean top-level /boost & /auto-approve commands, auto-approve CLI launcher, devx/agy-ext companion CLI, and the portal guide.

## REPOSITORY
https://github.com/pranjal2410719/agy-tools

## UPDATE STEPS

### 1. Locate the Existing Repo
Find where agy-tools is cloned on this machine:
- Check dirname "$(realpath "$(which agy-auto 2>/dev/null)")"
- Check ~/agy-tools or ~/agyTools_cli
- If not found, clone: git clone https://github.com/pranjal2410719/agy-tools.git ~/agy-tools

### 2. Pull Latest master
Inside the repo directory:
- If there are uncommitted changes, stash them: git stash push -m "pre-update"
- Pull latest changes:
  git fetch origin master
  git checkout master
  git pull --ff-only origin master

### 3. Run the Suite Installer
```bash
chmod +x install.sh agy-auto bin/auto-approve devx/bin/devx
./install.sh
```
This automatically:
- Links agy-auto, auto-approve, devx, and agy-ext into ~/.local/bin
- Installs/updates dev-boost plugin into ~/.gemini/config/plugins/dev-boost
- Links clean top-level /boost and /auto-approve into ~/.gemini/skills
- Configures Graphify venv and mcp_config.json with current $HOME

### 4. Ensure PATH & Verification
1. Ensure ~/.local/bin is in PATH.
2. Run `devx doctor` (all 5 checks must [PASS]).
3. Verify top-level skills exist:
   ls -la ~/.gemini/skills/boost ~/.gemini/skills/auto-approve
4. Verify CLI auto-approve:
   auto-approve --help | head -n 5
```

---

## 2. Master Fresh Setup Prompt (New Device)

```text
You are setting up the agy-auto wrapper and developer productivity suite on a new device.

## REPOSITORY
Clone from: https://github.com/pranjal2410719/agy-tools

## SETUP STEPS

### 1. Clone Repository
```bash
git clone https://github.com/pranjal2410719/agy-tools.git ~/agy-tools
cd ~/agy-tools
chmod +x install.sh agy-auto bin/auto-approve devx/bin/devx
```

### 2. Install agy Binary (if not already installed)
```bash
# Check if agy is already available
if ! command -v agy >/dev/null 2>&1; then
  curl -fsSL https://github.com/antigravity-ai/agy/releases/latest/download/agy-linux-amd64 -o /tmp/agy
  sudo mv /tmp/agy /usr/local/bin/agy
  chmod +x /usr/local/bin/agy
fi
agy --version
```

### 3. Run Installer
```bash
cd ~/agy-tools
./install.sh
# Ensure ~/.local/bin is in PATH
grep -q '.local/bin' ~/.bashrc || echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.bashrc
export PATH="$HOME/.local/bin:$PATH"
```

### 4. Verify Installation
```bash
# Verify system diagnostics
devx doctor

# Test from a project directory
mkdir -p ~/test-project
cd ~/test-project
agy-auto --help
auto-approve --help
```

### 5. Verify Safety Features
```bash
# Should fail with "refusing broad project root"
cd /tmp && agy-auto --help 2>&1 | grep -q "refusing broad project root" && echo "✓ Safety guard works"
```
```
