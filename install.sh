#!/usr/bin/env bash
set -euo pipefail

QUIET=0
if [[ "${1:-}" == "--quiet" ]]; then
  QUIET=1
fi

log() {
  if [[ "$QUIET" -eq 0 ]]; then
    printf '%s\n' "$*"
  fi
}

SCRIPT_DIR="$(cd "$(dirname "$(realpath "$0")")" && pwd)"
BIN_DIR="${HOME}/.local/bin"
PLUGIN_DIR="${HOME}/.gemini/config/plugins/dev-boost"
VENV_DIR="${PLUGIN_DIR}/venv"

mkdir -p "$BIN_DIR" "$PLUGIN_DIR"

# 1. Link CLI binaries (agy-auto, devx, agy-ext, auto-approve, agy-copy)
chmod +x "$SCRIPT_DIR/agy-auto" "$SCRIPT_DIR/devx/bin/devx" "$SCRIPT_DIR/bin/auto-approve" "$SCRIPT_DIR/bin/agy-copy"
ln -sf "$SCRIPT_DIR/agy-auto" "$BIN_DIR/agy-auto"
ln -sf "$SCRIPT_DIR/bin/auto-approve" "$BIN_DIR/auto-approve"
ln -sf "$SCRIPT_DIR/bin/agy-copy" "$BIN_DIR/agy-copy"
ln -sf "$SCRIPT_DIR/devx/bin/devx" "$BIN_DIR/devx"
ln -sf "$SCRIPT_DIR/devx/bin/devx" "$BIN_DIR/agy-ext"
log "✔ Linked agy-auto, auto-approve, agy-copy, devx, and agy-ext into $BIN_DIR"

# 2. Install/sync dev-boost plugin (Ponytail + GSD-Core + Graphify + /boost)
# Copy everything except venv so existing virtualenv is preserved
for item in assets bin plugin.json rules skills; do
  if [[ -e "$SCRIPT_DIR/plugins/dev-boost/$item" ]]; then
    rm -rf "${PLUGIN_DIR:?}/$item"
    cp -a "$SCRIPT_DIR/plugins/dev-boost/$item" "$PLUGIN_DIR/$item"
  fi
done
log "✔ Installed dev-boost plugin (skills, rules, /boost) to $PLUGIN_DIR"

# 3. Bootstrap Graphify Python virtualenv if missing
if [[ ! -x "$VENV_DIR/bin/graphify" ]]; then
  if command -v python3 >/dev/null 2>&1; then
    log "● Creating Graphify virtualenv in $VENV_DIR..."
    python3 -m venv "$VENV_DIR"
    "$VENV_DIR/bin/pip" install --quiet --upgrade pip
    "$VENV_DIR/bin/pip" install --quiet graphifyy
    log "✔ Installed graphifyy into $VENV_DIR"
  else
    printf 'agy-auto install: python3 not found; skipping Graphify venv setup\n' >&2
  fi
fi

if [[ -x "$VENV_DIR/bin/graphify" ]]; then
  ln -sf "$VENV_DIR/bin/graphify" "$BIN_DIR/graphify"
fi

# 4. Generate mcp_config.json with current user's $HOME
cat > "$PLUGIN_DIR/mcp_config.json" <<EOF
{
  "mcpServers": {
    "graphify": {
      "command": "${VENV_DIR}/bin/python",
      "args": ["-m", "graphify.serve", "--transport", "stdio"]
    }
  }
}
EOF
log "✔ Configured Graphify MCP server in $PLUGIN_DIR/mcp_config.json"

# 5. Expose clean top-level slash commands without plugin namespace prefix
GLOBAL_SKILLS_DIR="${HOME}/.gemini/skills"
mkdir -p "$GLOBAL_SKILLS_DIR"
for skill in boost auto-approve copy-all copy-ai copy-me copy-code; do
  ln -sfn "$PLUGIN_DIR/skills/$skill" "$GLOBAL_SKILLS_DIR/$skill"
done
log "✔ Linked top-level slash commands (/boost, /auto-approve, /copy-all, /copy-ai, /copy-me, /copy-code) into $GLOBAL_SKILLS_DIR"

log ""
log "Done! Ensure $BIN_DIR is in your PATH, then run:"
log "  devx doctor"
log "  cd /your/project && agy-auto"
log "  Portal guide: file://$SCRIPT_DIR/portal/index.html"
