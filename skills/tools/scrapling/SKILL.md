---
name: scrapling
description: "Use this thin index for the external Scrapling suite covering web scraping and crawling, HTTP fetching, stealth browsers, adaptive selectors, and its 17-tool MCP server."
metadata:
  author: "D4Vinci"
  version: "0.0.0+snapshot.5ada7ab"
  mode: "index"
  source: "https://github.com/D4Vinci/Scrapling"
  source_commit: "5ada7ab81b4e82423b78b95f71a716182730f8b8"
  license: "BSD-3-Clause"
---

# Scrapling (external index)

This skill is a lightweight pointer to [D4Vinci/Scrapling](https://github.com/D4Vinci/Scrapling) at commit `5ada7ab81b4e82423b78b95f71a716182730f8b8` (star snapshot: 111,067 on 2026-12-30). Upstream files are **not** bundled in this repository or npm package.

## Upstream references

- [Upstream README](https://github.com/D4Vinci/Scrapling/blob/5ada7ab81b4e82423b78b95f71a716182730f8b8/README.md) for installation and Python library usage.
- [Scrapling agent skill](https://github.com/D4Vinci/Scrapling/blob/5ada7ab81b4e82423b78b95f71a716182730f8b8/agent-skill/Scrapling-Skill/SKILL.md) for fetching, crawling, and spider workflows.
- [MCP server reference](https://github.com/D4Vinci/Scrapling/blob/5ada7ab81b4e82423b78b95f71a716182730f8b8/agent-skill/Scrapling-Skill/references/mcp-server.md) for the 17-tool MCP server included in the Python package.
- [LICENSE](https://github.com/D4Vinci/Scrapling/blob/5ada7ab81b4e82423b78b95f71a716182730f8b8/LICENSE) (BSD-3-Clause).

## Quick start

```bash
pip install "scrapling[ai]"
scrapling install

# Start the 17-tool MCP server
export SCRAPLING_STATE_DIR="<state-dir>"
scrapling-mcp
```

## Key details and install

- Requires Python 3.10+, with optional browser dependencies for dynamic and stealth fetching; follow the upstream skill for MCP installation and session/auth handling.
- Respect target-site terms, robots policies, and rate limits.
- Inside the USEAI source repository only, `node scripts/sync-upstreams.js --only scrapling --apply` fetches the pinned snapshot into `.upstreams/scrapling`. In consumer projects, use the quick-start commands above or clone the pinned commit directly from upstream.

## Related skills

- `last30days` for synthesized recent research rather than raw scraping.
- `context7` for official library documentation instead of scraping docs pages ad hoc.
- `evidence-and-troubleshooting` for source and verification discipline.
