---
name: claude-code-construction
description: "Use this thin index for the external Construction Skills plugin covering drawing and spec splitting, schedule extraction, submittal logs and reviews, bid tabulation, RFI and subcontract drafting, code research, and tag or takeoff audits."
metadata:
  author: "dleerdefi"
  version: "0.6.2"
  mode: "index"
  source: "https://github.com/dleerdefi/claude-code-construction"
  source_commit: "88e0edb22be21335beef918e7d04ec0a2202ac83"
  license: "MIT"
---

# Construction Skills for Claude Code (external index)

This skill is a lightweight pointer to [dleerdefi/claude-code-construction](https://github.com/dleerdefi/claude-code-construction) v0.6.2 at commit `88e0edb22be21335beef918e7d04ec0a2202ac83` (star snapshot: 83 on 2026-12-31). Upstream files are **not** bundled in this repository or npm package.

## Upstream references

- [Upstream README](https://github.com/dleerdefi/claude-code-construction/blob/88e0edb22be21335beef918e7d04ec0a2202ac83/README.md) for marketplace and `./setup` installation routes.
- [Construction guide skill](https://github.com/dleerdefi/claude-code-construction/blob/88e0edb22be21335beef918e7d04ec0a2202ac83/skills/construction-guide/SKILL.md) and the other thirteen project-engineer skills under [`skills/`](https://github.com/dleerdefi/claude-code-construction/tree/88e0edb22be21335beef918e7d04ec0a2202ac83/skills).
- [Plugin manifest](https://github.com/dleerdefi/claude-code-construction/blob/88e0edb22be21335beef918e7d04ec0a2202ac83/.claude-plugin/plugin.json) and [Quickstart guide](https://github.com/dleerdefi/claude-code-construction/blob/88e0edb22be21335beef918e7d04ec0a2202ac83/docs/QUICKSTART.md).
- [LICENSE](https://github.com/dleerdefi/claude-code-construction/blob/88e0edb22be21335beef918e7d04ec0a2202ac83/LICENSE) (MIT).

## Quick start

```text
/plugin marketplace add dleerdefi/claude-code-construction
/plugin install construction@construction-skills
```

Or clone the repository and run `./setup`.

## Key details and install

- The fourteen skills cover project setup and document classification, drawing-set splitting, spec-manual splitting, schedule extraction, submittal-log generation, bid tabulation and evaluation, code research, subcontract writing, RFI drafting, submittal review, project-engineer review, tag audit and takeoff, and construction guidance. Outputs are draft Excel, Word, PDF, and report files; the engineer retains award, signature, and approval decisions.
- This is a Claude Code plugin with Python scripts, **not** an MCP server. Upstream requires Claude Code with a paid Claude plan or Anthropic API account, Python 3.10+, and Git Bash on Windows (Linux is expected to work but untested upstream).
- Upstream setup creates an isolated Python environment at `~/.construction-skills/venv`; in configured construction projects, hooks restrict inline Python, writes under `.construction/` outside `.construction/skills/`, and database clients.
- Inside the USEAI source repository only, `node scripts/sync-upstreams.js --only claude-code-construction --apply` fetches the pinned snapshot into `.upstreams/claude-code-construction`. In consumer projects, use the quick-start commands above or clone the pinned commit directly from upstream.

## Related skills

- `house-plan-designer` for floor-plan images, PDF or DXF layouts, and offline HTML interior design.
- `maiyulao-cad` for native DWG, DXF, DST, DWS, and DWT drawing inspection, editing, measurement, audit, and diff.
- `upstream-suite-integration` for adding and maintaining thin-index entries for external repositories.
- `evidence-and-troubleshooting` for verification and diagnosis habits.
