---
name: graphify
description: "Use this thin index for the external Graphify suite to turn code, documents, papers, images, and videos into a queryable knowledge graph with HTML maps, reports, and MCP access."
metadata:
  author: "Graphify-Labs"
  version: "0.9.139"
  mode: "index"
  source: "https://github.com/Graphify-Labs/graphify"
  source_commit: "ceb04c798b4043608bfa890b1eb2483cd0abc16f"
  license: "Apache-2.0"
---

# Graphify (external index)

This skill is a lightweight pointer to [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify) v0.9.139 at commit `ceb04c798b4043608bfa890b1eb2483cd0abc16f` (star snapshot: 166,896 on 2026-12-30). Upstream files are **not** bundled in this repository or npm package.

## Upstream references

- [Upstream README](https://github.com/Graphify-Labs/graphify/blob/ceb04c798b4043608bfa890b1eb2483cd0abc16f/README.md) for installation, CLI usage, and optional MCP setup.
- [Graphify skill](https://github.com/Graphify-Labs/graphify/blob/ceb04c798b4043608bfa890b1eb2483cd0abc16f/skills/graphify/SKILL.md) for the knowledge-graph workflow.
- [Plugin skill](https://github.com/Graphify-Labs/graphify/blob/ceb04c798b4043608bfa890b1eb2483cd0abc16f/graphify/skill.md) for packaged plugin instructions.
- [Package metadata](https://github.com/Graphify-Labs/graphify/blob/ceb04c798b4043608bfa890b1eb2483cd0abc16f/pyproject.toml) and [LICENSE](https://github.com/Graphify-Labs/graphify/blob/ceb04c798b4043608bfa890b1eb2483cd0abc16f/LICENSE) (Apache-2.0).

## Quick start

```bash
uv tool install graphifyy      # or: pipx install graphifyy
graphify install               # Claude Code (default)
# graphify cursor install      # Cursor
# graphify install --platform codex
```

## Key details and install

- Maps a repository, documentation folder, papers folder, or media collection into a queryable graph with generated HTML maps and reports.
- Follow the upstream skill and README for exact install commands, graph output locations, and MCP flags rather than relying on commands remembered from another version.
- Inside the USEAI source repository only, `node scripts/sync-upstreams.js --only graphify --apply` fetches the pinned snapshot into `.upstreams/graphify`. In consumer projects, use the quick-start commands above or clone the pinned commit directly from upstream.

## Related skills

- `github-mcp` for repository issues, pull requests, and GitHub workflows.
- `context7` for current third-party library documentation.
- `codebase-design` for repository architecture and change planning.
