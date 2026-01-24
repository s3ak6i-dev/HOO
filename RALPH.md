# Ralph for Claude Code - Command Reference

> **Autonomous AI development loop with intelligent exit detection**

Ralph enables continuous autonomous development cycles where Claude Code iteratively improves your project until completion.

---

## Quick Start

```bash
# Create a new Ralph project
ralph-setup my-project
cd my-project

# Edit .ralph/PROMPT.md with your requirements
# Then start autonomous development
ralph --monitor
```

---

## Global Commands

| Command | Description |
|---------|-------------|
| `ralph` | Start the autonomous development loop |
| `ralph-setup <name>` | Create a new Ralph project |
| `ralph-import <file>` | Convert PRD/specs to Ralph project |
| `ralph-monitor` | Live monitoring dashboard |
| `ralph-migrate` | Migrate old projects to `.ralph/` structure |

---

## Ralph Loop Options

```bash
ralph [OPTIONS]

Options:
  -h, --help              Show help message
  -m, --monitor           Start with tmux session and live monitor (recommended)
  -c, --calls NUM         Set max calls per hour (default: 100)
  -p, --prompt FILE       Set prompt file (default: PROMPT.md)
  -s, --status            Show current status and exit
  -v, --verbose           Show detailed progress during execution
  -t, --timeout MIN       Set execution timeout in minutes (1-120, default: 15)
  --output-format FORMAT  Set output format: json (default) or text
  --allowed-tools TOOLS   Set allowed Claude tools
  --no-continue           Disable session continuity (fresh start each loop)
  --reset-circuit         Reset the circuit breaker
  --circuit-status        Show circuit breaker status
  --reset-session         Reset session state manually
```

---

## Common Usage Patterns

### Start with Monitoring (Recommended)
```bash
ralph --monitor
```

### Custom Rate Limit
```bash
ralph --monitor --calls 50
```

### Verbose Mode with Timeout
```bash
ralph --monitor --verbose --timeout 30
```

### Check Status
```bash
ralph --status
```

### Reset Session
```bash
ralph --reset-session
```

---

## Project Setup

### Option A: Import Existing PRD
```bash
ralph-import my-requirements.md my-project
cd my-project
ralph --monitor
```

### Option B: Manual Setup
```bash
ralph-setup my-project
cd my-project
# Edit .ralph/PROMPT.md with your requirements
ralph --monitor
```

---

## Project Structure

```
my-project/
├── .ralph/                 # Ralph configuration (hidden)
│   ├── PROMPT.md           # Main development instructions
│   ├── @fix_plan.md        # Prioritized task list
│   ├── @AGENT.md           # Build and run instructions
│   ├── specs/              # Project specifications
│   ├── logs/               # Execution logs
│   └── docs/generated/     # Auto-generated docs
└── src/                    # Your source code
```

---

## Key Files

| File | Purpose |
|------|---------|
| `.ralph/PROMPT.md` | Main instructions for Ralph |
| `.ralph/@fix_plan.md` | Prioritized task checklist |
| `.ralph/@AGENT.md` | Build/run commands |
| `.ralph/specs/` | Detailed specifications |
| `.ralph/logs/ralph.log` | Execution history |
| `.ralph/status.json` | Current loop status |

---

## How It Works

1. **Read Instructions** - Loads `PROMPT.md` with your requirements
2. **Execute Claude Code** - Runs with current context and priorities
3. **Track Progress** - Updates task lists and logs results
4. **Evaluate Completion** - Checks for exit conditions
5. **Repeat** - Continues until project complete or limits reached

### Exit Conditions

Ralph exits when:
- All tasks in `@fix_plan.md` marked complete
- Multiple consecutive "done" signals from Claude
- Rate limit reached (100 calls/hour default)
- Claude's explicit `EXIT_SIGNAL: true`

---

## tmux Session Management

```bash
# View active sessions
tmux list-sessions

# Reattach to session
tmux attach -t <session-name>

# Detach (keeps Ralph running)
Ctrl+B then D

# Switch panes
Ctrl+B then ←/→
```

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Rate limits | Ralph auto-waits with countdown |
| 5-hour API limit | Wait 60 min or exit when prompted |
| Stuck loops | Check `@fix_plan.md` for unclear tasks |
| Early exit | Review exit thresholds |
| Session expired | Use `--reset-session` |
| timeout not found (macOS) | `brew install coreutils` |

---

## Uninstalling

```bash
# From ralph-claude-code directory
./uninstall.sh

# Or download and run
curl -sL https://raw.githubusercontent.com/frankbria/ralph-claude-code/main/uninstall.sh | bash
```

---

## Links

- [GitHub Repository](https://github.com/frankbria/ralph-claude-code)
- [Original Ralph Technique](https://ghuntley.com/ralph/)
- [Claude Code](https://claude.ai/code)

---

*Installed from: ralph-claude-code v0.10.1*
