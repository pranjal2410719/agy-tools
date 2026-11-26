---
name: graphify
description: "Use for any question about a codebase, its architecture, file relationships, or project content — especially when graphify-out/ exists. Turns code and docs into a persistent AST knowledge graph with god nodes, community detection, and query tools."
argument-hint: "[query <question> | explain <node> | path <from> <to> | update | status]"
---

# /graphify — Codebase AST Knowledge Graph

Turn any folder of code, docs, schemas, or configurations into a navigable knowledge graph with community detection, symbol call graphs, and an honest audit trail.

Output artifacts (generated in `graphify-out/`):
- `graph.json` — The GraphRAG-ready node and edge graph.
- `graph.html` — Interactive visual graph explorer.
- `GRAPH_REPORT.md` — Plain-language architecture overview with detected communities and god nodes.

---

## ⚡ Quick CLI Commands

Run these directly or via terminal:

```bash
graphify                      # Build/rebuild graph for current workspace
graphify update               # Incremental update (re-extract only changed files)
graphify query "How does auth flow work?"  # Query graph context using BFS
graphify path "AuthService" "UserRepo"     # Find connection path between two symbols
graphify explain "Router"     # Explain a god node and its connected components
```

---

## 🛠 Available MCP Server Tools

When the `dev-boost` plugin is active, the `graphify` MCP server exposes these direct tools:

1. **`query_graph`**: Run BFS or DFS search across the graph to retrieve symbol contexts and edge relationships without reading raw files.
2. **`explain_node`**: Get an instant summary of a symbol, class, or function and its 20 most connected neighbors.
3. **`find_path`**: Trace the exact call/import chain between any two components in the system.
4. **`god_nodes`**: Inspect the highest-degree core abstractions in the codebase (the "load-bearing" parts of the system).
5. **`get_community`**: Inspect a functional cluster (e.g., auth, payment, database engine).
6. **`get_pr_impact`**: Assess which nodes and communities will be impacted by changes in a PR or branch.

---

## 🔄 Building or Updating the Graph

When asked to `/graphify` a project:
1. Run `graphify` in the project root:
   ```bash
   graphify
   ```
2. Or for code-only incremental updates:
   ```bash
   graphify update
   ```
3. Once generated, read `graphify-out/GRAPH_REPORT.md` to quickly absorb the codebase's architecture and major subsystem clusters.

For advanced extraction details, video transcription, or custom exports (Obsidian, Neo4j, FalkorDB), see:
- [Pipeline Reference](references/pipeline.md)
- [Querying Guide](references/query.md)
- [Exports & Visualizations](references/exports.md)
- [Continuous Watch & Git Hooks](references/add-watch.md)
