"""
devx - GSD Spec & Phase Bridge
Inspects and manages .planning/ state, roadmap, and phase verification.
"""

from pathlib import Path

def get_planning_dir(target_dir: str = ".") -> Path:
    return Path(target_dir).resolve() / ".planning"

def print_gsd_status(target_dir: str = "."):
    planning_dir = get_planning_dir(target_dir)
    state_file = planning_dir / "STATE.md"
    roadmap_file = planning_dir / "ROADMAP.md"

    print("\033[1;34m⚡ [DEVX GSD STATUS]\033[0m")
    if not planning_dir.exists():
        print("  \033[33mNo .planning/ directory found. Run 'devx init' to scaffold GSD specs.\033[0m")
        return

    if state_file.exists():
        print("\n\033[1;36m📋 Active State (.planning/STATE.md):\033[0m")
        lines = state_file.read_text(encoding="utf-8").strip().splitlines()
        for line in lines[:10]:
            print(f"  {line}")
    else:
        print("  \033[33mNo STATE.md found.\033[0m")

    if roadmap_file.exists():
        print("\n\033[1;36m🗺️ Roadmap Overview (.planning/ROADMAP.md):\033[0m")
        lines = roadmap_file.read_text(encoding="utf-8").strip().splitlines()
        for line in lines[:12]:
            print(f"  {line}")
    print()

def list_phases(target_dir: str = "."):
    planning_dir = get_planning_dir(target_dir)
    phases_dir = planning_dir / "phases"
    print("\033[1;34m⚡ [DEVX PHASES]\033[0m")
    if not phases_dir.exists():
        print("  No phases found under .planning/phases/.")
        return

    items = sorted(list(phases_dir.iterdir()))
    if not items:
        print("  No phases created yet.")
        return

    for item in items:
        if item.is_dir():
            print(f"  📁 \033[1;36m{item.name}\033[0m")
            for sub in item.glob("*.md"):
                print(f"     └─ {sub.name}")
    print()
