# GSD (Get Shit Done) - Command Reference

> **Structured project planning & execution for Claude Code**

GSD solves "context rot" - quality degradation as Claude fills its context window. It uses multi-agent orchestration, fresh contexts per phase, and atomic commits.

**Install:** `npx get-shit-done-cc`

---

## Quick Start

```bash
/gsd:new-project      # Initialize project (questions → research → requirements → roadmap)
/gsd:plan-phase 1     # Create detailed plan for phase 1
/gsd:execute-phase 1  # Execute the phase
```

---

## Core Workflow

```
/gsd:new-project → /gsd:plan-phase → /gsd:execute-phase → repeat
```

---

## All Commands

### Project Initialization

| Command | Description |
|---------|-------------|
| `/gsd:new-project` | Full setup: questions → research → requirements → roadmap |
| `/gsd:map-codebase` | Analyze existing codebase before starting (brownfield projects) |

### Phase Planning

| Command | Description |
|---------|-------------|
| `/gsd:discuss-phase <N>` | Capture implementation vision before planning |
| `/gsd:research-phase <N>` | Deep ecosystem research for complex domains |
| `/gsd:list-phase-assumptions <N>` | See Claude's intended approach before planning |
| `/gsd:plan-phase <N>` | Research + plan + verify for a phase |

### Phase Execution

| Command | Description |
|---------|-------------|
| `/gsd:execute-phase <N>` | Run all plans in parallel waves |
| `/gsd:verify-work [N]` | Manual user acceptance testing |
| `/gsd:quick` | Ad-hoc task with GSD guarantees (skip full planning) |

### Roadmap Management

| Command | Description |
|---------|-------------|
| `/gsd:add-phase <desc>` | Append new phase to roadmap |
| `/gsd:insert-phase <N> <desc>` | Insert urgent work between phases (e.g., 7.1) |
| `/gsd:remove-phase <N>` | Remove future phase, renumber subsequent |

### Milestone Management

| Command | Description |
|---------|-------------|
| `/gsd:new-milestone <name>` | Start next version/milestone |
| `/gsd:complete-milestone <version>` | Archive milestone, create git tag |
| `/gsd:audit-milestone` | Verify milestone achieved definition of done |
| `/gsd:plan-milestone-gaps` | Create phases for gaps found in audit |

### Navigation & Progress

| Command | Description |
|---------|-------------|
| `/gsd:progress` | Current status, position, and next steps |
| `/gsd:resume-work` | Restore context from previous session |
| `/gsd:pause-work` | Create handoff when stopping mid-phase |

### Debugging

| Command | Description |
|---------|-------------|
| `/gsd:debug [desc]` | Systematic debugging with persistent state |
| `/gsd:debug` | Resume active debug session after `/clear` |

### Todo Management

| Command | Description |
|---------|-------------|
| `/gsd:add-todo [desc]` | Capture idea or task for later |
| `/gsd:check-todos [area]` | List pending todos, select one to work on |

### Configuration

| Command | Description |
|---------|-------------|
| `/gsd:settings` | Configure workflow agents and model profile |
| `/gsd:set-profile <profile>` | Switch model: `quality` / `balanced` / `budget` |

### Utility

| Command | Description |
|---------|-------------|
| `/gsd:help` | Show all commands |
| `/gsd:whats-new` | Changes since your installed version |
| `/gsd:update` | Update GSD with changelog preview |

---

## How It Works

### 6-Step Process

1. **Initialize** (`/gsd:new-project`)
   - Questions → Research → Requirements → Roadmap
   - Creates: `PROJECT.md`, `REQUIREMENTS.md`, `ROADMAP.md`, `STATE.md`

2. **Discuss** (`/gsd:discuss-phase`)
   - Capture gray areas (layout, tone, API design)
   - Creates: `CONTEXT.md`

3. **Plan** (`/gsd:plan-phase`)
   - Research + atomic task plans + verification
   - Creates: `RESEARCH.md`, `PLAN.md`

4. **Execute** (`/gsd:execute-phase`)
   - Parallel waves with fresh 200k context per executor
   - Atomic commits per task
   - Creates: `SUMMARY.md`, `VERIFICATION.md`

5. **Verify** (`/gsd:verify-work`)
   - Manual testing against deliverables
   - Creates: `UAT.md`

6. **Repeat** for each phase, then:
   - `/gsd:complete-milestone` → Archive and tag
   - `/gsd:new-milestone` → Start next version

---

## Quick Mode

For ad-hoc tasks without full planning:

```bash
/gsd:quick
> What do you want to do? "Add dark mode toggle"
```

**Skips:** research, plan verification, verifier
**Keeps:** atomic commits, state tracking
**Use for:** bug fixes, small features, config changes

---

## File Structure

```
.planning/
├── PROJECT.md            # Project vision
├── REQUIREMENTS.md       # Scoped requirements with REQ-IDs
├── ROADMAP.md            # Phase breakdown + progress
├── STATE.md              # Decisions, blockers, position
├── config.json           # Workflow settings
├── research/             # Domain research
│   ├── STACK.md
│   ├── FEATURES.md
│   ├── ARCHITECTURE.md
│   ├── PITFALLS.md
│   └── SUMMARY.md
├── phases/
│   ├── 01-phase-name/
│   │   ├── 01-01-PLAN.md
│   │   ├── 01-01-SUMMARY.md
│   │   └── VERIFICATION.md
│   └── 02-phase-name/
│       └── ...
├── quick/                # Ad-hoc task tracking
├── todos/                # Captured ideas
│   ├── pending/
│   └── done/
└── debug/                # Debug sessions
    └── resolved/
```

---

## Configuration

Set during `/gsd:new-project` or update with `/gsd:settings`:

```json
{
  "mode": "yolo|interactive",
  "depth": "quick|standard|comprehensive",
  "parallelization": true,
  "model_profile": "quality|balanced|budget",
  "workflow": {
    "research": true,
    "plan_check": true,
    "verifier": true
  }
}
```

### Model Profiles

| Profile | Research | Planning | Execution | Verification |
|---------|----------|----------|-----------|--------------|
| `quality` | Opus | Opus | Sonnet | Sonnet |
| `balanced` | Sonnet | Sonnet | Sonnet | Sonnet |
| `budget` | Haiku | Sonnet | Sonnet | Haiku |

---

## Workflow Modes

- **YOLO Mode** - Auto-approve, just execute
- **Interactive Mode** - Confirm at each step

---

## Why It Works

### Context Engineering
- Every agent gets precisely what it needs
- Size limits prevent quality degradation
- Main context stays 30-40% full during phases

### Multi-Agent Orchestration

| Stage | Agents |
|-------|--------|
| Research | 4 parallel researchers |
| Planning | Planner + checker loop |
| Execution | Parallel executors (fresh 200k each) |
| Verification | Verifier + debuggers |

### Atomic Git Commits
- Each task = one commit
- Precise git bisect
- Independent revertability
- Clean history

---

## Common Workflows

### Starting Fresh
```bash
/gsd:new-project
/clear
/gsd:plan-phase 1
/clear
/gsd:execute-phase 1
```

### Resuming Work
```bash
/gsd:progress    # See status, continue
```

### Adding Urgent Work
```bash
/gsd:insert-phase 5 "Critical security fix"
/gsd:plan-phase 5.1
/gsd:execute-phase 5.1
```

### Completing a Milestone
```bash
/gsd:complete-milestone 1.0.0
/clear
/gsd:new-milestone "v2.0"
```

---

## Tips

1. **Always `/clear` between phases** - Fresh context = better quality
2. **Use `/gsd:discuss-phase` first** - Clarify vision before planning
3. **Trust the process** - Research → Plan → Execute → Verify
4. **Check `/gsd:progress` often** - Know where you are
5. **Use `/gsd:quick` for small stuff** - Don't over-engineer

---

## Links

- [GitHub](https://github.com/glittercowboy/get-shit-done)
- [NPM](https://www.npmjs.com/package/get-shit-done-cc)

---

*Installed via: `npx get-shit-done-cc`*
