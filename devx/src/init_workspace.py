"""
devx - Workspace Initializer
Scaffolds GSD spec directories (.planning/), runs initial Graphify AST indexing,
and configures workspace rules.
"""

import os
import shutil
import subprocess
from pathlib import Path

DEFAULT_ROADMAP_TEMPLATE = """# Project Roadmap & Milestones

## Milestone 1: MVP Core (Active)
- [ ] Phase 01: Architecture & Foundation
- [ ] Phase 02: Core Feature Engine
- [ ] Phase 03: Verification & Polish

## Verification Standards
- Zero unrequested abstractions (Ponytail minimal-diff rules active)
- All new non-trivial branches require a self-check test
- Conversational UAT verified before closing milestones
"""

DEFAULT_STATE_TEMPLATE = """# Current Project State

- **Current Milestone**: Milestone 1 (MVP Core)
- **Active Phase**: Phase 01: Architecture & Foundation
- **Status**: Initialized
- **Active Blockers**: None
- **Next Step**: Run `/gsd discuss "Phase 01 scope"` or `/gsd plan 1`
"""

DEFAULT_PHASE_TEMPLATE = """# Phase 01: Architecture & Foundation

## Objective
Establish project structure, dependencies, and core interfaces.

## Verification Criteria
1. Project builds and tests pass cleanly
2. Minimal diff discipline enforced
"""

def init_workspace(target_dir: str = ".") -> bool:
    project_root = Path(target_dir).resolve()
    print(f"\033[1;34m⚡ [DEVX]\033[0m Initializing workspace at: \033[1;36m{project_root}\033[0m")

    # 1. Ensure Git Repository
    git_dir = project_root / ".git"
    if not git_dir.exists():
        print("  \033[33m● Initializing git repository...\033[0m")
        subprocess.run(["git", "init", "-b", "main"], cwd=str(project_root), check=True)
    else:
        print("  \033[32m✔ Git repository already present.\033[0m")

    # 2. Scaffold GSD Planning Directory
    planning_dir = project_root / ".planning"
    phases_dir = planning_dir / "phases" / "01-foundation"
    phases_dir.mkdir(parents=True, exist_ok=True)

    roadmap_file = planning_dir / "ROADMAP.md"
    if not roadmap_file.exists():
        roadmap_file.write_text(DEFAULT_ROADMAP_TEMPLATE, encoding="utf-8")
        print("  \033[32m✔ Created .planning/ROADMAP.md\033[0m")

    state_file = planning_dir / "STATE.md"
    if not state_file.exists():
        state_file.write_text(DEFAULT_STATE_TEMPLATE, encoding="utf-8")
        print("  \033[32m✔ Created .planning/STATE.md\033[0m")

    phase_file = phases_dir / "01-SPEC.md"
    if not phase_file.exists():
        phase_file.write_text(DEFAULT_PHASE_TEMPLATE, encoding="utf-8")
        print("  \033[32m✔ Scaffolded Phase 01 template.\033[0m")

    # 3. Create .agents directory for local workspace rules
    agents_rules_dir = project_root / ".agents" / "rules"
    agents_rules_dir.mkdir(parents=True, exist_ok=True)
    local_rules = agents_rules_dir / "AGENTS.md"
    if not local_rules.exists():
        local_rules.write_text("""# Workspace Rules
- Ponytail Lazy Senior Dev mode active: Write the minimal code that works.
- Always check .planning/STATE.md for phase goals.
- Query graphify AST before wide grep.
""", encoding="utf-8")
        print("  \033[32m✔ Configured workspace rules (.agents/rules/AGENTS.md)\033[0m")

    # 4. Run Initial Graphify AST indexing
    graphify_bin = str(Path.home() / ".gemini" / "config" / "plugins" / "dev-boost" / "venv" / "bin" / "graphify")
    if not os.path.exists(graphify_bin):
        graphify_bin = shutil.which("graphify") or graphify_bin
    if os.path.exists(graphify_bin):
        print("  \033[33m● Building initial Tree-Sitter AST knowledge graph...\033[0m")
        try:
            res = subprocess.run([graphify_bin, "update", str(project_root)], capture_output=True, text=True, timeout=15)
            if res.returncode == 0:
                print("  \033[32m✔ AST Knowledge Graph indexed (graphify-out/graph.json ready)\033[0m")
            else:
                # If project is empty or has no code files yet, that's normal
                print("  \033[36mℹ Code graph ready for future source files.\033[0m")
        except Exception as e:
            print(f"  \033[33m⚠ Graphify note: {e}\033[0m")

    print("\n\033[1;32m✔ Workspace successfully initialized for agy-auto & dev-boost!\033[0m")
    print("  Next steps:")
    print("    - Inspect state:  \033[1;36mdevx gsd status\033[0m")
    print("    - Launch session: \033[1;36mdevx run \"Let's plan Phase 01\"\033[0m\n")
    return True
