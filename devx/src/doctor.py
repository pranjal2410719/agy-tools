"""
devx - Environment Doctor
Validates system prerequisites, plugin installation, and workspace readiness.
"""

import os
import shutil
import subprocess
from pathlib import Path

def run_doctor():
    print("\033[1;35m============================================================\033[0m")
    print("\033[1;35m🩺 DEVX SYSTEM & ENVIRONMENT DOCTOR\033[0m")
    print("\033[1;35m============================================================\033[0m\n")

    checks = []

    # 1. agy binary
    agy_bin = os.environ.get("AGY_BIN") or shutil.which("agy") or str(Path.home() / ".local" / "bin" / "agy")
    if os.path.exists(agy_bin) and os.access(agy_bin, os.X_OK):
        checks.append(("Antigravity CLI (agy)", True, agy_bin))
    else:
        checks.append(("Antigravity CLI (agy)", False, "Not found or not executable"))

    # 2. agy-auto wrapper
    agy_auto = os.environ.get("AGY_AUTO_BIN") or shutil.which("agy-auto") or str(Path.home() / ".local" / "bin" / "agy-auto")
    if os.path.exists(agy_auto) and os.access(agy_auto, os.X_OK):
        checks.append(("agy-auto wrapper", True, agy_auto))
    else:
        checks.append(("agy-auto wrapper", False, "Missing in ~/.local/bin/agy-auto"))

    # 3. dev-boost plugin
    plugin_dir = Path.home() / ".gemini" / "config" / "plugins" / "dev-boost"
    manifest = plugin_dir / "plugin.json"
    mcp_cfg = plugin_dir / "mcp_config.json"
    rules_cfg = plugin_dir / "rules" / "AGENTS.md"

    if manifest.exists() and mcp_cfg.exists() and rules_cfg.exists():
        checks.append(("dev-boost Global Plugin (Layer A)", True, str(plugin_dir)))
    else:
        checks.append(("dev-boost Global Plugin (Layer A)", False, "Incomplete or missing plugin files"))

    # 4. Graphify Venv & Binary
    graphify_bin = plugin_dir / "venv" / "bin" / "graphify"
    if graphify_bin.exists() and os.access(str(graphify_bin), os.X_OK):
        checks.append(("Graphify AST Engine (Venv)", True, str(graphify_bin)))
    else:
        checks.append(("Graphify AST Engine (Venv)", False, "Missing virtualenv in plugin"))

    # 5. Global graphify in PATH
    path_graphify = shutil.which("graphify")
    if path_graphify:
        checks.append(("Global 'graphify' in PATH", True, path_graphify))
    else:
        checks.append(("Global 'graphify' in PATH", False, "Not symlinked to ~/.local/bin"))

    # 6. Current Workspace
    cwd = Path.cwd()
    is_git = (cwd / ".git").exists()
    is_gsd = (cwd / ".planning").exists()
    is_graph = (cwd / "graphify-out" / "graph.json").exists()

    # Print results
    for name, ok, detail in checks:
        status_icon = "\033[1;32m[PASS]\033[0m" if ok else "\033[1;31m[FAIL]\033[0m"
        print(f"  {status_icon} {name:36} \033[0;37m{detail}\033[0m")

    print("\n\033[1;36m📁 Current Workspace State:\033[0m")
    print(f"  ● Directory:    {cwd}")
    print(f"  ● Git Repo:     {'\033[32mYES\033[0m' if is_git else '\033[33mNO (run devx init)\033[0m'}")
    print(f"  ● GSD Specs:    {'\033[32mYES (.planning/)\033[0m' if is_gsd else '\033[33mNO (run devx init)\033[0m'}")
    print(f"  ● Code Graph:   {'\033[32mINDEXED\033[0m' if is_graph else '\033[33mNOT INDEXED (run devx graph)\033[0m'}")

    all_passed = all(c[1] for c in checks)
    print("\n" + "=" * 60)
    if all_passed:
        print("\033[1;32m✨ All system diagnostics PASSED! devx is fully operational.\033[0m")
    else:
        print("\033[1;31m⚠ One or more checks failed. Please address items marked [FAIL].\033[0m")
    print("=" * 60 + "\n")
    return all_passed
