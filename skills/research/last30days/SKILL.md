---
name: last30days
description: "Use the complete bundled last30days suite to research recent social and web discussions across Reddit, Hacker News, and other sources, with optional MCP access and sourced reports."
metadata:
  author: "devcui"
  version: "1.0.0"
---

# last30days complete upstream suite

This directory is a complete upstream last30days-skill repository at commit `9e8da8e096b8c15d1e93406d649b7ca80a78f94c`, not a rewritten guide. All upstream files keep their original contents; the only local additions are this root entry file and [UPSTREAM.md](UPSTREAM.md).

Start with the upstream [last30days skill](skills/last30days/SKILL.md), the upstream [README](README.md), and the upstream [MCP server guide](mcp/README.md). The repository also ships a Go MCP server exposing a `research` tool.

- Use it for recent social and web research with dates, citations, and synthesis; optional platform keys improve coverage, and browser-cookie access remains opt-in.
- Python 3.12+ is required for the research engine, and MCP users must follow the upstream build and packaging steps for the Go server.
- License: MIT. See [LICENSE](LICENSE).

## Related skills

- `context7` for documentation research rather than social or news research.
- `scrapling` for direct page fetching and crawling when research needs raw web content.
- `evidence-and-troubleshooting` for source and verification discipline.
