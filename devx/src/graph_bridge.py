"""
devx - Graphify AST Bridge
Manages codebase knowledge graph indexing, queries, and symbol relationships.
"""

import os
import sys
import shutil
import subprocess
from pathlib import Path

GRAPHIFY_BIN = (
    os.environ.get("GRAPHIFY_BIN")
    or str(Path.home() / ".gemini" / "config" / "plugins" / "dev-boost" / "venv" / "bin" / "graphify")
)
if not os.path.exists(GRAPHIFY_BIN):
    GRAPHIFY_BIN = shutil.which("graphify") or GRAPHIFY_BIN

def ensure_graphify_available():
    if not os.path.exists(GRAPHIFY_BIN):
        print(f"\033[1;31m❌ Error: Graphify binary not found at: {GRAPHIFY_BIN}\033[0m")
        print("Please verify the dev-boost plugin virtualenv is installed.")
        sys.exit(1)

def run_graph_update(target_dir: str = "."):
    ensure_graphify_available()
    print(f"\033[1;34m⚡ [DEVX GRAPH]\033[0m Updating AST knowledge graph for: \033[1;36m{Path(target_dir).resolve()}\033[0m")
    cmd = [GRAPHIFY_BIN, "update", str(Path(target_dir).resolve())]
    subprocess.run(cmd)

def run_graph_query(query_text: str, target_dir: str = "."):
    ensure_graphify_available()
    print(f"\033[1;34m⚡ [DEVX GRAPH]\033[0m Querying AST knowledge graph: \033[1;36m\"{query_text}\"\033[0m\n")
    cmd = [GRAPHIFY_BIN, "query", query_text]
    subprocess.run(cmd, cwd=str(Path(target_dir).resolve()))

def run_graph_explain(node_name: str, target_dir: str = "."):
    ensure_graphify_available()
    print(f"\033[1;34m⚡ [DEVX GRAPH]\033[0m Explaining symbol node: \033[1;36m{node_name}\033[0m\n")
    cmd = [GRAPHIFY_BIN, "explain", node_name]
    subprocess.run(cmd, cwd=str(Path(target_dir).resolve()))

def run_graph_path(source: str, target: str, target_dir: str = "."):
    ensure_graphify_available()
    print(f"\033[1;34m⚡ [DEVX GRAPH]\033[0m Tracing path: \033[1;36m{source} ➔ {target}\033[0m\n")
    cmd = [GRAPHIFY_BIN, "path", source, target]
    subprocess.run(cmd, cwd=str(Path(target_dir).resolve()))

def run_graph_stats(target_dir: str = "."):
    graph_json = Path(target_dir).resolve() / "graphify-out" / "graph.json"
    if not graph_json.exists():
        print("\033[33mNo graph.json found in graphify-out/. Run 'devx graph update' first.\033[0m")
        return

    import json
    try:
        data = json.loads(graph_json.read_text(encoding="utf-8"))
        nodes = data.get("nodes", [])
        edges = data.get("links", data.get("edges", []))
        print(f"\033[1;34m⚡ [DEVX GRAPH STATS]\033[0m")
        print(f"  ● Total Nodes (Symbols / Files): \033[1;32m{len(nodes)}\033[0m")
        print(f"  ● Total Edges (Calls / Imports): \033[1;32m{len(edges)}\033[0m")
        
        # Calculate high-degree nodes
        degree_map = {}
        for e in edges:
            src = e.get("source")
            tgt = e.get("target")
            degree_map[src] = degree_map.get(src, 0) + 1
            degree_map[tgt] = degree_map.get(tgt, 0) + 1
            
        top_nodes = sorted(degree_map.items(), key=lambda x: x[1], reverse=True)[:5]
        if top_nodes:
            print("\n  👑 Top Load-Bearing Hubs:")
            for sym, deg in top_nodes:
                print(f"    - \033[1;36m{sym}\033[0m: {deg} connections")
    except Exception as e:
        print(f"Error parsing graph stats: {e}")
