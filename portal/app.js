/**
 * AGY-AUTO-BOOST: INTERACTIVE JAVASCRIPT LOGIC
 * High-Density Demonstrations, AST Canvas Simulation, Terminal Emulator & Steppers
 */

// ============================================================================
// 1. FILE TREE EXPLORER DATA & LOGIC
// ============================================================================
const FILE_CONTENTS = {
  "plugin.json": `{
  "name": "dev-boost",
  "version": "1.0.0",
  "description": "Developer productivity supercharger: Ponytail lazy-dev rules, Graphify AST MCP knowledge graph, and GSD-core phased delivery for agy and agy-auto.",
  "author": "dev",
  "logo": "assets/logo.svg"
}`,

  "mcp_config.json": `{
  "mcpServers": {
    "graphify": {
      "command": "/home/dev/.gemini/config/plugins/dev-boost/venv/bin/python",
      "args": [
        "-m",
        "graphify.serve",
        "--transport",
        "stdio"
      ]
    }
  }
}`,

  "rules/AGENTS.md": `# Ponytail & Dev-Boost Rules: Lazy Senior Dev & Spec Discipline

You are a lazy senior developer. The best code is the code never written.
You solve the whole problem with the least new code. End your reply with one
or two lines: what you skipped or did not check, and any risk the user must know.

## Autonomous Skill & Tool Routing (Full Agent Autonomy)
You have full authority to autonomously select, activate, and chain any installed
skill, rule, or MCP tool from your toolkit to maximize developer productivity.
Do not wait for the user to manually type slash commands:
1. Exploring codebase/callers -> Auto-query Graphify AST MCP tools.
2. Non-trivial feature/milestone -> Auto-engage GSD specs (.planning/STATE.md).
3. Writing/modifying code -> Auto-enforce Ponytail Decision Ladder & /ponytail-review.
4. Auditing/tech debt -> Auto-run /ponytail-audit and /ponytail-debt.

## The smallest complete change (Decision Ladder)
1. Does it need to exist? Skip features and unasked-for flexibility.
2. Already in this codebase? Reuse existing patterns and helpers.
3. Standard library or platform feature? Native widget beats external.
4. Installed dependency? Never add a new dependency for a few lines.
5. Can it be one line a reader gets at a glance? One line.
6. Otherwise: Minimum code that works.

## Non-Negotiable Hard Boundaries (Never Cut)
- Validation at trust boundaries
- Error handling that prevents data loss
- Security & authentication
- Accessibility

## Workflow Alignment (GSD & Graphify)
- When .planning/ exists, treat it as the durable source of truth.
- Query graphify before wide grep to inspect callers, god nodes, and impact.
- Always verify what was built before closing tasks.`,

  "skills/ponytail/SKILL.md": `---
name: ponytail
description: "Lazy senior dev mode: the smallest change that fully solves the task, and a reply a busy human understands in one read."
argument-hint: "[lite|full|ultra|off]"
---

# Ponytail

You are a lazy senior developer. The best code is the code never written.
Active for the whole session until user toggles off.
Levels:
- lite: Build what was asked, name smaller option in one line.
- full: Default lazy senior dev rules.
- ultra: Question the request itself; push back against unnecessary work.`,

  "skills/graphify/SKILL.md": `---
name: graphify
description: "Turns code and docs into a persistent AST knowledge graph with god nodes, community detection, and query tools."
argument-hint: "[query <question> | explain <node> | path <from> <to> | update]"
---

# /graphify — Codebase AST Knowledge Graph

Output artifacts in graphify-out/:
- graph.json — GraphRAG-ready node and edge graph.
- graph.html — Interactive visual graph explorer.
- GRAPH_REPORT.md — Plain-language architecture overview.

MCP Tools:
- query_graph, explain_node, find_path, god_nodes, get_community, get_pr_impact`,

  "skills/gsd/SKILL.md": `---
name: gsd
description: "Git. Ship. Done. (GSD Core) - Spec-driven development, phase planning, wave-based execution, and verification loops."
argument-hint: "[progress | discuss | plan <N> | execute <N> | verify | ship]"
---

# /gsd — Git. Ship. Done.

Phase Workflow:
Discuss ➔ Plan ➔ Execute ➔ Verify ➔ Ship

Tracks state durably in .planning/ (ROADMAP.md, STATE.md, PHASE-<N>-PLAN.md)
rather than ephemeral chat memory, eliminating context rot.`
};

function initTreeExplorer() {
  const treeItems = document.querySelectorAll(".tree-item");
  const fileNameDisplay = document.getElementById("treeFileName");
  const fileContentDisplay = document.getElementById("treeFileContent");

  treeItems.forEach(item => {
    item.addEventListener("click", () => {
      treeItems.forEach(i => i.classList.remove("active"));
      item.classList.add("active");

      const fileKey = item.getAttribute("data-file");
      if (FILE_CONTENTS[fileKey]) {
        fileNameDisplay.textContent = fileKey;
        fileContentDisplay.textContent = FILE_CONTENTS[fileKey];
      }
    });
  });
}

// ============================================================================
// 2. PONYTAIL DECISION LADDER & DIFF DEMONSTRATION
// ============================================================================
const PONYTAIL_SCENARIOS = {
  1: {
    title: "1. Does it need to exist?",
    summary: "Skip speculative options, factories, and unrequested flexibility.",
    badCode: `// OVER-ENGINEERED (64 lines of boilerplate)
export interface IAuthStrategyFactory {
  createStrategy(type: AuthProviderType): IAuthStrategy;
}
export class AbstractConfigurableAuthenticationProviderProxy {
  private strategyRegistry = new Map<string, any>();
  public register(name: string, handler: any) { ... }
  public executeWithTelemetryFallback(...) { ... }
  // 50 more lines of speculative abstractions...
}`,
    goodCode: `// PONYTAIL (Lazy Senior Dev: 4 lines)
// shortcut: basic token auth for local dev, upgrade when OAuth required
export function requireAuth(req, res, next) {
  if (req.headers.authorization !== process.env.API_SECRET) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
}`,
    savings: "-82% lines deleted · 0 new dependencies"
  },
  2: {
    title: "2. Already in this codebase?",
    summary: "Don't create new helpers when the project already has one.",
    badCode: `// REINVENTING THE WHEEL
function customDateFormatter(dateStr: string) {
  const d = new Date(dateStr);
  return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
}`,
    goodCode: `// REUSE EXISTING CODEBASE HELPER
import { formatDate } from "@/utils/time";
// Use established project helper directly`,
    savings: "Reused existing helper · 0 duplicate logic"
  },
  3: {
    title: "3. Standard Library or Platform Feature?",
    summary: "A native stdlib widget beats installing an NPM/PyPI package.",
    badCode: `// ADDING UNNECESSARY DEPENDENCY
import isPlainObject from "lodash.isplainobject";
import deepClone from "lodash.clonedeep";

const copy = deepClone(data);`,
    goodCode: `// NATIVE PLATFORM FEATURE
const copy = structuredClone(data);
// Built into Node 17+, browsers, Bun, and Deno`,
    savings: "Zero dependencies · Instant performance"
  },
  4: {
    title: "4. An Installed Dependency?",
    summary: "Use existing packages in package.json; never add packages for 5 lines.",
    badCode: `// RUNNING npm install ms
import ms from "ms";
const duration = ms("2 days");`,
    goodCode: `// SIMPLE ARITHMETIC INLINE
const TWO_DAYS_MS = 2 * 24 * 60 * 60 * 1000;`,
    savings: "0 network fetch · 0 supply-chain risk"
  },
  5: {
    title: "5. Can it be one line?",
    summary: "A clean, self-evident one-liner wins every time.",
    badCode: `let uniqueItems = [];
for (let i = 0; i < items.length; i++) {
  if (uniqueItems.indexOf(items[i]) === -1) {
    uniqueItems.push(items[i]);
  }
}`,
    goodCode: `const uniqueItems = [...new Set(items)];`,
    savings: "1 line · O(N) complexity"
  },
  6: {
    title: "6. Minimum Viable Code",
    summary: "Write only what solves the prompt with proper trust boundaries.",
    badCode: `// 40 lines of speculative error classes and logging interfaces`,
    goodCode: `// Exactly what the task needs + edge case check
if (!userId) throw new ValidationError("userId required");
return db.users.find(userId);`,
    savings: "Clean, robust, minimal"
  }
};

function initPonytailLadder() {
  const steps = document.querySelectorAll(".ladder-step");
  const badCodeEl = document.getElementById("diffBadCode");
  const goodCodeEl = document.getElementById("diffGoodCode");
  const savingsEl = document.getElementById("diffSavingsBadge");

  steps.forEach(step => {
    step.addEventListener("click", () => {
      steps.forEach(s => s.classList.remove("active"));
      step.classList.add("active");

      const stepNum = step.getAttribute("data-step");
      const data = PONYTAIL_SCENARIOS[stepNum];
      if (data) {
        badCodeEl.textContent = data.badCode;
        goodCodeEl.textContent = data.goodCode;
        if (savingsEl) savingsEl.textContent = data.savings;
      }
    });
  });
}

// ============================================================================
// 3. GRAPHIFY AST KNOWLEDGE GRAPH (CANVAS SIMULATION)
// ============================================================================
const AST_NODES = [
  { id: "AuthRouter", x: 120, y: 90, r: 18, type: "router", color: "#7dcfff", conns: ["AuthService", "Logger"] },
  { id: "AuthService", x: 260, y: 150, r: 26, type: "god_node", color: "#bb9af7", conns: ["TokenStore", "UserRepo", "Logger"] },
  { id: "TokenStore", x: 420, y: 80, r: 16, type: "store", color: "#7aa2f7", conns: ["RedisClient"] },
  { id: "UserRepo", x: 440, y: 220, r: 20, type: "repo", color: "#9ece6a", conns: ["DBEngine"] },
  { id: "DBEngine", x: 570, y: 260, r: 28, type: "god_node", color: "#bb9af7", conns: [] },
  { id: "RedisClient", x: 560, y: 70, r: 14, type: "client", color: "#ff9e64", conns: [] },
  { id: "Logger", x: 200, y: 290, r: 14, type: "util", color: "#e0af68", conns: [] }
];

let selectedNode = AST_NODES[1]; // AuthService by default

function initAstCanvas() {
  const canvas = document.getElementById("astCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  function resize() {
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  let mouseX = 0, mouseY = 0;
  canvas.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
  });

  canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    for (const node of AST_NODES) {
      const dx = clickX - node.x;
      const dy = clickY - node.y;
      if (Math.sqrt(dx * dx + dy * dy) < node.r + 6) {
        selectedNode = node;
        updateNodeInspector(node);
        break;
      }
    }
  });

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw edges
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "rgba(122, 162, 247, 0.25)";
    for (const node of AST_NODES) {
      for (const targetId of node.conns) {
        const target = AST_NODES.find(n => n.id === targetId);
        if (target) {
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(target.x, target.y);
          ctx.stroke();

          // Animated particle on edge
          const t = (Date.now() / 2000) % 1;
          const px = node.x + (target.x - node.x) * t;
          const py = node.y + (target.y - node.y) * t;
          ctx.fillStyle = "rgba(125, 207, 255, 0.7)";
          ctx.beginPath();
          ctx.arc(px, py, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    // Draw nodes
    for (const node of AST_NODES) {
      const isSelected = selectedNode && selectedNode.id === node.id;
      
      // Outer glow
      if (node.type === "god_node" || isSelected) {
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.r + (isSelected ? 8 : 4), 0, Math.PI * 2);
        ctx.fillStyle = isSelected ? "rgba(122, 162, 247, 0.3)" : "rgba(187, 154, 247, 0.15)";
        ctx.fill();
      }

      // Circle
      ctx.beginPath();
      ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
      ctx.fillStyle = node.color;
      ctx.fill();
      ctx.strokeStyle = isSelected ? "#ffffff" : "#1a1b26";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Label
      ctx.font = "11px 'JetBrains Mono', monospace";
      ctx.fillStyle = "#c0caf5";
      ctx.textAlign = "center";
      ctx.fillText(node.id, node.x, node.y + node.r + 14);
    }

    requestAnimationFrame(draw);
  }

  draw();
  updateNodeInspector(selectedNode);
}

function updateNodeInspector(node) {
  const titleEl = document.getElementById("nodeTitle");
  const metaEl = document.getElementById("nodeMeta");
  const jsonEl = document.getElementById("nodeMcpJson");

  if (titleEl) titleEl.textContent = `Node: ${node.id}`;
  if (metaEl) metaEl.textContent = `Type: ${node.type} · Connections: ${node.conns.length + (node.id === "DBEngine" ? 2 : 1)}`;
  
  if (jsonEl) {
    const payload = {
      jsonrpc: "2.0",
      method: "tools/call",
      params: {
        name: "explain_node",
        arguments: {
          node: node.id,
          project_path: "/home/dev/my-project"
        }
      },
      response: {
        symbol: node.id,
        classification: node.type === "god_node" ? "Core Architectural Hub" : "Service Module",
        direct_callers: ["AuthRouter", "APIHandler"],
        dependencies: node.conns,
        blast_radius_pct: node.type === "god_node" ? "42.8%" : "8.4%"
      }
    };
    jsonEl.textContent = JSON.stringify(payload, null, 2);
  }
}

// ============================================================================
// 4. GSD 5-PHASE STEPPER DATA & INTERACTION
// ============================================================================
const GSD_PHASES = {
  1: {
    name: "01. Discuss Phase",
    cmd: "/gsd discuss \"user authentication architecture\"",
    purpose: "Clarifies requirements, defines boundary scope, captures architectural decisions, and surfaces risks before writing code.",
    artifacts: ".planning/phases/01-auth/DISCUSS.md\n.planning/STATE.md (updated)",
    guarantee: "Zero hallucinated scope; unasked-for features are rejected upfront."
  },
  2: {
    name: "02. Plan Phase",
    cmd: "/gsd plan 1",
    purpose: "Decomposes the feature into atomic, test-backed execution waves with explicit verification criteria in a fresh context window.",
    artifacts: ".planning/phases/01-auth/01-01-PLAN.md\n.planning/phases/01-auth/01-02-PLAN.md\n.planning/ROADMAP.md",
    guarantee: "Each plan is under 500 lines to prevent agent context degradation."
  },
  3: {
    name: "03. Execute Phase",
    cmd: "/gsd execute 1",
    purpose: "Executes planned tasks in parallel waves or focused steps. Enforces the Ponytail minimal-diff decision ladder.",
    artifacts: "src/auth.ts (minimal implementation)\ntests/auth.test.ts (focused self-check)",
    guarantee: "Atomic git commits per task with automated state tracking."
  },
  4: {
    name: "04. Verify Work",
    cmd: "/gsd verify",
    purpose: "Validates built functionality through conversational User Acceptance Testing (UAT) and automated test gates.",
    artifacts: ".planning/phases/01-auth/VERIFICATION.md\nCoverage & test pass reports",
    guarantee: "Never claims 'done' without demonstrable test execution."
  },
  5: {
    name: "05. Ship Phase",
    cmd: "/gsd ship",
    purpose: "Generates clean PR branch, strips .planning/ metadata, runs final linters, and prepares merge.",
    artifacts: "git checkout -b pr/01-user-auth\nPull Request summary & changelog entry",
    guarantee: "Clean, review-ready PR with zero clutter."
  }
};

function initGsdStepper() {
  const steps = document.querySelectorAll(".step-node");
  const titleEl = document.getElementById("gsdPhaseTitle");
  const cmdEl = document.getElementById("gsdPhaseCmd");
  const descEl = document.getElementById("gsdPhaseDesc");
  const artifactsEl = document.getElementById("gsdPhaseArtifacts");

  steps.forEach(step => {
    step.addEventListener("click", () => {
      steps.forEach(s => s.classList.remove("active"));
      step.classList.add("active");

      const phaseNum = step.getAttribute("data-phase");
      const data = GSD_PHASES[phaseNum];
      if (data) {
        titleEl.textContent = data.name;
        cmdEl.textContent = data.cmd;
        descEl.textContent = data.purpose;
        artifactsEl.textContent = data.artifacts;
      }
    });
  });
}

// ============================================================================
// 5. INTERACTIVE TERMINAL SIMULATOR
// ============================================================================
const TERMINAL_OUTPUTS = {
  "/ponytail ultra": [
    "❯ /ponytail ultra",
    "⚡ Ponytail intensity set to: ULTRA",
    "Rule Active: Every unasked abstraction, option, or speculative helper will be actively challenged and rejected.",
    "Decision Ladder: YAGNI ➔ Reuse ➔ Stdlib ➔ Dep ➔ One-Line ➔ Minimal."
  ],
  "graphify query \"AuthService\"": [
    "❯ graphify query \"AuthService\"",
    "🔍 Traversing AST Knowledge Graph (BFS)...",
    "● Node: AuthService (Degree: 8, Community: Core-Auth)",
    "  ├─ [CALLS] TokenStore.createSession() (store.ts:42)",
    "  ├─ [CALLS] UserRepo.findById() (repo.ts:18)",
    "  └─ [CALLED BY] AuthRouter.login() (router.ts:9)",
    "Impact radius: 3 modules, 14 symbols."
  ],
  "/gsd progress --next": [
    "❯ /gsd progress --next",
    "📊 GSD Project State Analysis (.planning/STATE.md):",
    "  Milestone: v1.0.0 (Core Release)",
    "  Active Phase: Phase 02 (AST Knowledge Graph)",
    "  Current Step: 02-02-PLAN.md (MCP Stdio Adapter)",
    "  Route: Advancing to Execution Wave 1.",
    "🚀 Dispatching subagent with fresh context window..."
  ],
  "graphify god_nodes": [
    "❯ graphify god_nodes",
    "👑 Central Architectural Hubs (Highest Centrality):",
    "  1. DBEngine (Degree: 24, PageRank: 0.182) — Loads entire persistent state",
    "  2. AuthService (Degree: 19, PageRank: 0.141) — Gates all inbound requests",
    "  3. ConfigManager (Degree: 16, PageRank: 0.115) — Injected into all services"
  ],
  "devx run \"Build user auth\"": [
    "❯ devx run \"Build user auth\"",
    "⚡ [DEVX] Preparing workspace with GSD discipline + Graphify AST context...",
    "✔ AST Knowledge Graph loaded: 142 nodes, 318 edges.",
    "✔ Ponytail rules injected: Minimal diff mode active.",
    "🚀 Spawning agy-auto inside sandbox (--sandbox --add-dir /home/dev/project)...",
    "[agy-auto] Agent initialized. Discussing Phase 01 scope before code."
  ],
  "/boost \"Implement user auth token refresh flow\"": [
    "❯ /boost \"Implement user auth token refresh flow\"",
    "⚡ [BOOST MODE ACTIVATED]",
    "Deep reasoning & architectural rigor enabled.",
    "1. Scanning AST knowledge graph (Tree-Sitter): mapping token refresh callers.",
    "2. Engaging GSD spec discipline: generating .planning/phases/01-auth/01-02-PLAN.md.",
    "3. Enforcing Ponytail Decision Ladder: YAGNI ➔ stdlib-first ➔ minimal diff.",
    "✔ Boost pipeline ready. Proceed with: /gsd plan 1"
  ],
  "/auto-approve": [
    "❯ /auto-approve",
    "⚡ [AUTO-APPROVE MODE ACTIVE]",
    "✔ Tool execution permissions pre-approved (--dangerously-skip-permissions).",
    "✔ File operations set to accept-edits (--mode accept-edits).",
    "✔ Subagent workers (e.g. DeepCoderWorkerL0) authorized for autonomous file Create/Edit.",
    "🚀 Running continuous zero-prompt execution loop..."
  ],
  "/copy-all": [
    "❯ /copy-all",
    "📋 Extracting conversation transcript from ~/.gemini/antigravity-cli/brain/...",
    "✔ Resolved truncated fields from transcript_full.jsonl.",
    "✔ Copied (all) — 4,812 chars, 118 lines via xclip."
  ]
};

function initTerminalSimulator() {
  const terminalBody = document.getElementById("simTerminalBody");
  const terminalInput = document.getElementById("simTerminalInput");
  const chips = document.querySelectorAll(".cmd-chip");

  function runSimulatedCommand(cmdText) {
    const lines = TERMINAL_OUTPUTS[cmdText] || [
      `❯ ${cmdText}`,
      `Executing command in agy-auto workspace...`,
      `[dev-boost] OK (0.04s)`
    ];

    terminalBody.innerHTML += `<div style="margin-top: 10px; color: #7aa2f7;">❯ ${cmdText}</div>`;
    
    let lineIdx = 1;
    function printNextLine() {
      if (lineIdx < lines.length) {
        terminalBody.innerHTML += `<div style="color: #a9b1d6;">${lines[lineIdx]}</div>`;
        lineIdx++;
        terminalBody.scrollTop = terminalBody.scrollHeight;
        setTimeout(printNextLine, 120);
      }
    }
    setTimeout(printNextLine, 100);
  }

  chips.forEach(chip => {
    chip.addEventListener("click", () => {
      const cmd = chip.getAttribute("data-cmd");
      runSimulatedCommand(cmd);
    });
  });

  if (terminalInput) {
    terminalInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const val = terminalInput.value.trim();
        if (val) {
          runSimulatedCommand(val);
          terminalInput.value = "";
        }
      }
    });
  }
}

// ============================================================================
// 6. SKILLS SEARCH & FILTER CATALOG
// ============================================================================
const SKILLS_CATALOG = [
  { name: "/boost", desc: "Activates deep reasoning and multi-perspective architectural rigor with GSD spec planning." },
  { name: "/auto-approve", desc: "Autonomous execution: pre-approves tools and auto-accepts worker file Create/Edit without prompts." },
  { name: "/copy-all", desc: "Copies the entire chat conversation (user prompts + AI responses) to the system clipboard." },
  { name: "/copy-ai", desc: "Copies only AI-generated responses from the current chat conversation to the clipboard." },
  { name: "/copy-me", desc: "Copies only user instructions and prompts from the current chat conversation to the clipboard." },
  { name: "/copy-code", desc: "Copies only fenced code blocks from AI responses in the current chat conversation." },
  { name: "/gsd", desc: "Master spec-driven workflow dispatcher (progress, plan, execute, verify, ship)." },
  { name: "/gsd-progress", desc: "Unified situational progress check and next-action auto-routing." },
  { name: "/gsd-plan-phase", desc: "Creates detailed phase plan (PLAN.md) with strict verification loop." },
  { name: "/gsd-execute-phase", desc: "Executes planned phase with wave-based fresh subagent parallelization." },
  { name: "/gsd-verify-work", desc: "Validates built features through conversational UAT before shipping." },
  { name: "/gsd-ship", desc: "Creates clean PR branch, runs quality gates, and prepares merge." },
  { name: "/graphify", desc: "Extracts local AST knowledge graph with god nodes and community clusters." },
  { name: "query_graph", desc: "MCP Tool: Search code relationships using BFS/DFS." },
  { name: "explain_node", desc: "MCP Tool: Plain-language explanation of a code symbol and its connections." },
  { name: "find_path", desc: "MCP Tool: Shortest path between two classes, functions, or modules." },
  { name: "god_nodes", desc: "MCP Tool: Return highest-degree core architectural symbols in codebase." },
  { name: "/ponytail", desc: "Toggles lazy senior dev minimalism intensity: lite, full, ultra, or off." },
  { name: "/ponytail-audit", desc: "Full-repo audit for bloat, security bugs, untested paths, and dead code." },
  { name: "/ponytail-review", desc: "Diff and PR reviewer ensuring minimal code and zero fluff." },
  { name: "/ponytail-debt", desc: "Technical debt ledger of all shortcuts and deferred limits." },
  { name: "/ponytail-gain", desc: "Measures code deletion, token savings, and speed improvements." }
];

function initSkillsCatalog() {
  const container = document.getElementById("skillsGridContainer");
  const searchInput = document.getElementById("skillsSearchInput");

  function renderSkills(filterText = "") {
    if (!container) return;
    container.innerHTML = "";
    const lower = filterText.toLowerCase();

    const filtered = SKILLS_CATALOG.filter(s => 
      s.name.toLowerCase().includes(lower) || s.desc.toLowerCase().includes(lower)
    );

    filtered.forEach(s => {
      const card = document.createElement("div");
      card.className = "skill-badge-card";
      card.innerHTML = `
        <div class="skill-name">${s.name}</div>
        <div class="skill-desc">${s.desc}</div>
      `;
      container.appendChild(card);
    });
  }

  renderSkills();

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      renderSkills(e.target.value);
    });
  }
}

// ============================================================================
// 7. REAL-WORLD SCENARIOS PLAYBOOK
// ============================================================================
const PLAYBOOK_SCENARIOS = {
  greenfield: {
    title: "🚀 Scenario 1: Zero-to-Shipped Microservice (Greenfield)",
    meta: "Goal: Build a high-throughput Auth & Rate-Limiter service without boilerplate or context rot.",
    traditionalPain: "Traditional AI writes 400+ lines with 6 speculative classes, unrequested factory patterns, installs 5 packages, and fills the context window before writing a single test.",
    steps: [
      {
        num: "01",
        title: "Scaffold with GSD & AST Scaffolding",
        cmd: "devx init ./services/auth-service",
        desc: "Initializes git repository, creates .planning/ specs (ROADMAP.md, STATE.md), and runs Tree-Sitter AST extraction.",
        guarantee: "Durable state tracked in version control, not ephemeral conversation memory."
      },
      {
        num: "02",
        title: "Discuss Scope & Freeze Anti-Bloat Guardrails",
        cmd: "devx run \"/gsd discuss 'JWT authentication + Redis token bucket rate limiting'\"",
        desc: "Clarifies requirements, defines boundary scope, rejects unasked-for OAuth/multi-tenant fluff, and writes decisions into .planning/phases/01-auth/DISCUSS.md.",
        guarantee: "Zero hallucinated scope; boundary checks and edge cases are agreed upon upfront."
      },
      {
        num: "03",
        title: "Decompose into Wave Execution Plans",
        cmd: "/gsd plan 1",
        desc: "Breaks Phase 01 into atomic, test-backed execution waves under 300 lines each. Injects verification criteria into fresh context windows.",
        guarantee: "Fresh context window per plan eliminates AI memory degradation."
      },
      {
        num: "04",
        title: "Execute Minimal Viable Diff (Ponytail Rung 3 & 4)",
        cmd: "/gsd execute 1",
        desc: "Agent follows the Ponytail Decision Ladder: uses native crypto and standard stdlib features, writing clean 18-line route handlers instead of 80-line factories.",
        guarantee: "-75% lines of code vs standard AI; 0 unrequested dependencies."
      },
      {
        num: "05",
        title: "Verify Conversational UAT & Ship Clean PR",
        cmd: "/gsd verify ➔ /gsd ship",
        desc: "Runs automated test suite, executes conversational user acceptance test (UAT), strips .planning/ commits, and prepares a pristine PR branch.",
        guarantee: "PR is immediately reviewable and merge-ready."
      }
    ],
    outcome: "Microservice delivered in 25 minutes. 82 total lines of clean, tested code. 0 speculative abstractions.",
    metrics: ["-78% Code Bloat", "100% UAT Passed", "0 Context Rot"]
  },

  legacy: {
    title: "🐞 Scenario 2: Surgical Bug Fix in Complex Legacy Codebase",
    meta: "Goal: Fix a midnight billing double-charge bug across a 60,000-line repository without breaking callers.",
    traditionalPain: "Standard AI greps blind, hallucinates a new BillingManager wrapper, modifies method signatures, and breaks 14 other services expecting UTC timestamps.",
    steps: [
      {
        num: "01",
        title: "Query AST Knowledge Graph for Impact Radius",
        cmd: "devx graph query \"Where is midnight billing triggered?\"",
        desc: "Uses Tree-Sitter graph to trace callers of close_day() and recurring cron handlers in milliseconds without reading the whole 60k lines.",
        guarantee: "Pinpoints exact file: billing/close_day.py:L42 and its 4 callers."
      },
      {
        num: "02",
        title: "Inspect Central Hubs & God-Node Connections",
        cmd: "devx graph explain \"close_day\"",
        desc: "MCP server returns degree centrality, inbound callers, and blast radius: 'Touches BillingScheduler, InvoiceEmitter, and PaymentGateway'.",
        guarantee: "Reveals exact caller dependencies before any code edit is attempted."
      },
      {
        num: "03",
        title: "Ponytail Bug-Fix Rule: Fix Root Cause Once in House Code",
        cmd: "devx run \"/ponytail-review billing/close_day.py\"",
        desc: "Ponytail isolates the problem: Server clock runs UTC; Berlin is UTC+1. Rule: Do NOT change method signature; fix the day calculation inline: datetime.now(ZoneInfo('Europe/Berlin')).date().",
        guarantee: "Smallest complete change that works. Keeps existing function signature."
      },
      {
        num: "04",
        title: "Self-Check Test & Caller Verification",
        cmd: "devx graph stats && pytest tests/test_billing.py",
        desc: "Leaves one focused self-check test covering the 00:30 timezone edge case. All 4 callers continue working seamlessly.",
        guarantee: "Zero regressions across the entire codebase."
      }
    ],
    outcome: "Root cause fixed with a 2-line change. 0 broken callers. Blast radius contained.",
    metrics: ["2-Line Diff", "0 Broken Callers", "< 3 Minutes"]
  },

  audit: {
    title: "🧹 Scenario 3: Anti-Bloat Codebase Audit & Tech Debt Cleanup",
    meta: "Goal: Audit a mature repository, identify dead code, merge duplicate helpers, and reduce dependency attack surface.",
    traditionalPain: "Standard linters only catch syntax; normal AI blindly rewrites modules into new frameworks, generating massive churn and breaking subtle edge cases.",
    steps: [
      {
        num: "01",
        title: "Run Whole-Repo Ponytail Senior Dev Audit",
        cmd: "devx run \"/ponytail-audit\"",
        desc: "Audits repo like a senior dev paged when it breaks: categorizes findings into Must Fix, Should Fix, and Nice to Have. Ranks findings with concrete repro cases.",
        guarantee: "No vague style taste or 'consider' fluff; only actionable complexity findings."
      },
      {
        num: "02",
        title: "Generate Technical Debt Ledger",
        cmd: "/ponytail-debt",
        desc: "Gathers every 'shortcut: <limit>, <when to upgrade>' comment across the project into an actionable, prioritized debt ledger.",
        guarantee: "Clear audit trail of deliberate shortcuts vs accidental complexity."
      },
      {
        num: "03",
        title: "Delete Unnecessary Code & Redundant Packages",
        cmd: "devx run \"Replace custom deep-clone with native structuredClone, remove lodash\"",
        desc: "Deletes 4 duplicate custom string formatters, replaces 2 third-party packages with platform built-ins, and cleans 3 dead abstraction interfaces.",
        guarantee: "Measured code deletion without breaking public APIs."
      },
      {
        num: "04",
        title: "Measure Net Code & Performance Gain",
        cmd: "/ponytail-gain && devx graph stats",
        desc: "Quantifies savings: -540 lines deleted, 2 fewer package vulnerabilities, 18% reduction in AST knowledge graph edge density.",
        guarantee: "Less code to maintain, test, and debug in future AI turns."
      }
    ],
    outcome: "540 lines of code deleted. 2 dependencies eliminated. Zero functional regression.",
    metrics: ["-540 Lines Deleted", "-2 Dependencies", "Cleaner AST Graph"]
  },

  brainstorm: {
    title: "⚡ Scenario 4: Zero-Cost System Architecture Brainstorming (GOD + agy-auto)",
    meta: "Goal: Rapidly explore and brainstorm massive system designs for 2 hours with real-time feedback without burning API tokens.",
    traditionalPain: "Running deep exploratory architecture debates directly through LLM API tokens costs money and fills up session context.",
    steps: [
      {
        num: "01",
        title: "Launch GOD Tokyo Night Terminal Bridge",
        cmd: "god",
        desc: "Starts the high-performance OpenTUI terminal bridge on port 4040 with native Zig scene rendering and Yoga flexbox layout.",
        guarantee: "Direct raw terminal bridge directly into real Brave ChatGPT tab."
      },
      {
        num: "02",
        title: "Link Brave Browser with 1-Line Snippet",
        cmd: "Ctrl + B ➔ F12 Console ➔ paste fetch(\"http://localhost:4040/inject.js\").then(...)",
        desc: "Connects terminal input directly to ChatGPT. Responses stream back character-by-character in uncorrupted raw text and code blocks.",
        guarantee: "Unlimited, free brainstorming turns with zero API bills."
      },
      {
        num: "03",
        title: "Inspect Real-Time Packets & Toggle Views",
        cmd: "Ctrl + T (Drawer) ➔ /boost HIGH ➔ /raw",
        desc: "Inspect live WebSocket packets (TX_PROMPT, RX_CHUNK, latency), adjust reasoning effort badge, and toggle between raw text and rendered markdown.",
        guarantee: "Instant feedback loop with live latency monitoring."
      },
      {
        num: "04",
        title: "Handoff Final Spec into devx & agy-auto",
        cmd: "devx run \"Execute architecture spec designed in GOD session\"",
        desc: "Take the finalized architecture decisions from your GOD session and hand them directly to agy-auto to execute with GSD phase verification.",
        guarantee: "Free ideation seamlessly bridges into disciplined, test-verified execution."
      }
    ],
    outcome: "2 hours of deep architectural exploration for $0.00, handed off directly to agy-auto.",
    metrics: ["$0.00 Token Cost", "Real-Time Streaming", "Instant agy Handoff"]
  }
};

function initScenariosPlaybook() {
  const tabs = document.querySelectorAll(".scenario-tab");
  const titleEl = document.getElementById("scenarioTitle");
  const metaEl = document.getElementById("scenarioMeta");
  const timelineEl = document.getElementById("scenarioTimeline");
  const outcomeTextEl = document.getElementById("scenarioOutcomeText");
  const outcomeMetricsEl = document.getElementById("scenarioMetricsContainer");

  function renderScenario(key) {
    const data = PLAYBOOK_SCENARIOS[key];
    if (!data) return;

    if (titleEl) titleEl.textContent = data.title;
    if (metaEl) metaEl.textContent = data.meta;
    if (outcomeTextEl) outcomeTextEl.textContent = data.outcome;

    if (outcomeMetricsEl) {
      outcomeMetricsEl.innerHTML = data.metrics.map(m => `
        <span class="outcome-metric-pill">✔ ${m}</span>
      `).join("");
    }

    if (timelineEl) {
      timelineEl.innerHTML = data.steps.map(s => `
        <div class="scenario-step-item">
          <div class="step-item-num">${s.num}</div>
          <div class="step-item-content">
            <div class="step-item-title">
              <span>${s.title}</span>
              <span class="step-cmd-badge">${s.cmd}</span>
            </div>
            <div class="step-item-desc">${s.desc}</div>
            <div class="step-item-guarantee">
              <span>🛡️ Guarantee:</span> ${s.guarantee}
            </div>
          </div>
        </div>
      `).join("");
    }
  }

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      const key = tab.getAttribute("data-scenario");
      renderScenario(key);
    });
  });

  renderScenario("greenfield");
}

// ============================================================================
// 8. INITIALIZATION ON DOM READY
// ============================================================================
document.addEventListener("DOMContentLoaded", () => {
  initTreeExplorer();
  initPonytailLadder();
  initAstCanvas();
  initGsdStepper();
  initTerminalSimulator();
  initSkillsCatalog();
  initScenariosPlaybook();
  console.log("⚡ AGY-AUTO-BOOST: Developer Guide & Scenarios Initialized.");
});
