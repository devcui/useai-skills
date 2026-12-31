---
name: claude-code-construction
description: "Use the complete bundled Construction Skills suite for construction project-engineer work, including drawing and spec splitting, schedule extraction, submittal logs and reviews, bid tabulation and evaluation, RFI and subcontract drafting, code research, and tag and takeoff audits through its Claude Code plugin and Python scripts."
metadata:
  author: "devcui"
  version: "1.0.0"
---

# Construction Skills complete upstream suite

This directory is a complete upstream Construction Skills for Claude Code repository at commit `88e0edb22be21335beef918e7d04ec0a2202ac83` (v0.6.2), not a rewritten guide. All upstream files keep their original contents; the only local additions are this root entry file and [UPSTREAM.md](UPSTREAM.md).

Start with the upstream [README](README.md) for the Claude Code marketplace and `./setup` installation routes, then read the upstream [construction guide](skills/construction-guide/SKILL.md) and the other thirteen project-engineer skills under `skills/`. The upstream [plugin manifest](.claude-plugin/plugin.json), [requirements](requirements.txt), [setup script](setup), and [quickstart](docs/QUICKSTART.md) contain the runtime and installation details.

- The fourteen skills cover project setup and document classification, drawing-set splitting, spec-manual splitting, schedule extraction, submittal-log generation, bid tabulation and evaluation, code research, subcontract writing, RFI drafting, submittal review, project-engineer review, tag audit and takeoff, and construction guidance. They produce draft Excel, Word, PDF, and report files; the engineer makes award, signature, and approval decisions.
- Install the upstream plugin in Claude Code from its marketplace (`/plugin marketplace add dleerdefi/claude-code-construction` then `/plugin install construction@construction-skills`) or clone it and run `./setup`. Upstream requires Claude Code with a paid Claude plan or Anthropic API account, Python 3.10+, and Git Bash on Windows; Linux is expected to work but is untested upstream. Upstream setup creates an isolated Python environment at `~/.construction-skills/venv`; in configured construction projects, hooks refuse inline Python, writes under `.construction/` outside `.construction/skills/`, and database clients. Deliverables in the project folder are allowed.
- This suite is a Claude Code plugin with Python scripts; it does not implement an MCP server. It was imported for its construction project-engineer workflows, scripts, and skills.
- License: MIT. See [LICENSE](LICENSE).

## Related skills

- `house-plan-designer` for floor-plan images, PDF or DXF layouts, and offline HTML interior design.
- `maiyulao-cad` for native DWG, DXF, DST, DWS, and DWT drawing inspection, editing, measurement, audit, and diff.
- `upstream-suite-integration` for the complete-repository import, catalog, and attribution rules.
- `evidence-and-troubleshooting` for verification and diagnosis habits.
