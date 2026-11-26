"""
devx - Developer Productivity Orchestrator & CLI Tool
Bridges local projects, AST Knowledge Graphs, GSD Phased loops, and agy-auto.
"""

import os
import sys
import shutil
import argparse
import subprocess
from pathlib import Path

from devx.src.init_workspace import init_workspace
from devx.src.graph_bridge import (
    run_graph_update,
    run_graph_query,
    run_graph_explain,
    run_graph_path,
    run_graph_stats,
)
from devx.src.gsd_bridge import print_gsd_status, list_phases
from devx.src.doctor import run_doctor

AGY_AUTO_BIN = os.environ.get("AGY_AUTO_BIN") or shutil.which("agy-auto") or str(Path.home() / ".local" / "bin" / "agy-auto")

BANNER = r"""
\033[1;34m  ⚡ DEVX // DEVELOPER SUPERCHARGER\033[0m
\033[0;35m  Ponytail Minimal Diff · Graphify AST Graph · GSD Phased Loop · agy-auto\033[0m
"""

def print_banner():
    print(BANNER)

def run_agy_auto_session(args_list: list, cwd: Path):
    if not os.path.exists(AGY_AUTO_BIN):
        print(f"\033[1;31m❌ Error: agy-auto not found at {AGY_AUTO_BIN}\033[0m")
        sys.exit(1)

    # Check root safety (agy-auto refuses /home/dev or /)
    home_real = str(Path.home().resolve())
    cwd_real = str(cwd.resolve())
    if cwd_real in ["/", "/home", home_real]:
        print(f"\033[1;31m❌ devx: Refusing to launch agy-auto from broad directory ({cwd_real}).\033[0m")
        print("Please run inside a project folder (e.g. ~/projects/my-app) or run 'devx init' first.")
        sys.exit(2)

    # Auto-run incremental graph update if graphify-out exists
    if (cwd / "graphify-out").exists():
        try:
            print("\033[0;36m⚡ [devx] Refreshing AST graph context...\033[0m")
            subprocess.run(["graphify", "update", cwd_real], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=5)
        except Exception:
            pass

    print(f"\033[1;32m🚀 [devx] Launching agy-auto for project: {cwd.name}...\033[0m\n")
    # Replace current process with agy-auto
    os.execv(AGY_AUTO_BIN, [AGY_AUTO_BIN] + args_list)

def main():
    parser = argparse.ArgumentParser(
        prog="devx",
        description="⚡ DEVX - Developer Productivity Orchestrator for agy-auto & dev-boost",
        formatter_class=argparse.RawDescriptionHelpFormatter,
    )

    subparsers = parser.add_subparsers(dest="command")

    # 1. init
    p_init = subparsers.add_parser("init", help="Initialize workspace with Git, GSD specs (.planning/), and AST index")
    p_init.add_argument("path", nargs="?", default=".", help="Target project directory (default: current dir)")

    # 2. graph
    p_graph = subparsers.add_parser("graph", help="Manage and query the Tree-Sitter AST Knowledge Graph")
    p_graph.add_argument("action", nargs="?", default="update", choices=["update", "query", "explain", "path", "stats"], help="Graph action")
    p_graph.add_argument("args", nargs="*", help="Arguments for query, explain, or path")

    # 3. gsd
    p_gsd = subparsers.add_parser("gsd", help="Inspect and navigate GSD phased loops (.planning/)")
    p_gsd.add_argument("action", nargs="?", default="status", choices=["status", "phases", "progress"], help="GSD action")

    # 4. run / auto
    p_run = subparsers.add_parser("run", help="Launch agy-auto with project AST context and Ponytail rules")
    p_run.add_argument("--auto-approve", action="store_true", help="Auto-approve all tool permission requests without prompting")
    p_run.add_argument("prompt", nargs="*", help="Optional initial prompt to execute")

    # 5. auto-approve
    p_auto = subparsers.add_parser("auto-approve", help="Launch agy-auto with all permissions auto-approved")
    p_auto.add_argument("prompt", nargs="*", help="Optional initial prompt to execute")

    # 6. doctor
    subparsers.add_parser("doctor", help="Check system health, plugin status, and workspace readiness")

    # 7. version
    subparsers.add_parser("version", help="Print devx version information")

    if len(sys.argv) == 1:
        print_banner()
        parser.print_help()
        sys.exit(0)

    args = parser.parse_args()

    cwd = Path.cwd()

    if args.command == "init":
        init_workspace(args.path)
    elif args.command == "graph":
        if args.action == "update":
            run_graph_update(str(cwd))
        elif args.action == "query":
            q = " ".join(args.args) if args.args else "overview"
            run_graph_query(q, str(cwd))
        elif args.action == "explain":
            node = args.args[0] if args.args else ""
            if not node:
                print("\033[31mError: Please provide a symbol name: devx graph explain <Symbol>\033[0m")
                sys.exit(1)
            run_graph_explain(node, str(cwd))
        elif args.action == "path":
            if len(args.args) < 2:
                print("\033[31mError: Please provide source and target: devx graph path <Source> <Target>\033[0m")
                sys.exit(1)
            run_graph_path(args.args[0], args.args[1], str(cwd))
        elif args.action == "stats":
            run_graph_stats(str(cwd))
    elif args.command == "gsd":
        if args.action in ["status", "progress"]:
            print_gsd_status(str(cwd))
        elif args.action == "phases":
            list_phases(str(cwd))
    elif args.command in ["run", "auto-approve"]:
        extra_flags = []
        if args.command == "auto-approve" or getattr(args, "auto_approve", False):
            extra_flags.append("--auto-approve")
        prompt_args = args.prompt
        if prompt_args:
            # If user passed a prompt string, pass it to agy-auto --prompt
            full_prompt = " ".join(prompt_args)
            run_agy_auto_session(extra_flags + ["-p", full_prompt], cwd)
        else:
            run_agy_auto_session(extra_flags, cwd)
    elif args.command == "doctor":
        run_doctor()
    elif args.command == "version":
        print("devx v1.0.0 (Antigravity CLI Companion Suite)")

if __name__ == "__main__":
    main()
