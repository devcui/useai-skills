---
name: last30days
description: "Use this thin index for the external last30days suite to research recent social and web discussions across Reddit, Hacker News, and other sources, with optional MCP access and sourced reports."
metadata:
  author: "mvanhorn"
  version: "0.0.0+snapshot.9b89f81"
  mode: "index"
  source: "https://github.com/mvanhorn/last30days-skill"
  source_commit: "9b89f81a79a0669066d2fcb3345424435c377040"
  license: "MIT"
---

# last30days (external index)

This skill is a lightweight pointer to [mvanhorn/last30days-skill](https://github.com/mvanhorn/last30days-skill) at commit `9b89f81a79a0669066d2fcb3345424435c377040` (star snapshot: 88,616 on 2026-12-30). Upstream files are **not** bundled in this repository or npm package.

## Upstream references

- [Upstream README](https://github.com/mvanhorn/last30days-skill/blob/9b89f81a79a0669066d2fcb3345424435c377040/README.md) for setup, source coverage, and configuration.
- [last30days skill](https://github.com/mvanhorn/last30days-skill/blob/9b89f81a79a0669066d2fcb3345424435c377040/skills/last30days/SKILL.md) for the research workflow.
- [MCP server guide](https://github.com/mvanhorn/last30days-skill/blob/9b89f81a79a0669066d2fcb3345424435c377040/mcp/README.md) for the optional Go MCP server exposing `research` and `preflight`.
- [LICENSE](https://github.com/mvanhorn/last30days-skill/blob/9b89f81a79a0669066d2fcb3345424435c377040/LICENSE) (MIT).

## Quick start

```bash
npx skills add mvanhorn/last30days-skill -g
```

Or in Claude Code:

```text
/plugin marketplace add mvanhorn/last30days-skill
/plugin install last30days
```

## Key details and install

- Synthesizes recent social and web discussions with dates and citations. Optional platform keys improve coverage; browser-cookie access remains opt-in.
- Python 3.12+ is required for the research engine; MCP users must follow the upstream build and packaging instructions for the Go server.
- Inside the USEAI source repository only, `node scripts/sync-upstreams.js --only last30days --apply` fetches the pinned snapshot into `.upstreams/last30days`. In consumer projects, use the quick-start commands above or clone the pinned commit directly from upstream.

## Related skills

- `context7` for documentation research rather than social or news research.
- `scrapling` for direct page fetching and crawling when research needs raw web content.
- `evidence-and-troubleshooting` for source and verification discipline.
