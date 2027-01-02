---
name: context7
description: "Use this thin index for the external Context7 suite to fetch current library documentation through the Context7 MCP server or CLI and verify API usage from live docs."
metadata:
  author: "upstash"
  version: "0.0.0+snapshot.98a38b7"
  mode: "index"
  source: "https://github.com/upstash/context7"
  source_commit: "98a38b71cfd5867f424f9f485d66212d86d90155"
  license: "MIT"
---

# Context7 (external index)

This skill is a lightweight pointer to [upstash/context7](https://github.com/upstash/context7) at commit `98a38b71cfd5867f424f9f485d66212d86d90155` (star snapshot: 67,115 on 2026-12-30). Upstream files are **not** bundled in this repository or npm package.

## Upstream references

- [Upstream README](https://github.com/upstash/context7/blob/98a38b71cfd5867f424f9f485d66212d86d90155/README.md) for MCP setup, client configuration, and CLI installation.
- [Context7 MCP skill](https://github.com/upstash/context7/blob/98a38b71cfd5867f424f9f485d66212d86d90155/skills/context7-mcp/SKILL.md) for MCP-driven lookup workflows.
- [Context7 CLI skill](https://github.com/upstash/context7/blob/98a38b71cfd5867f424f9f485d66212d86d90155/skills/context7-cli/SKILL.md) for command-line documentation lookup.
- [Find Docs skill](https://github.com/upstash/context7/blob/98a38b71cfd5867f424f9f485d66212d86d90155/skills/find-docs/SKILL.md) for locating relevant documentation pages.
- [LICENSE](https://github.com/upstash/context7/blob/98a38b71cfd5867f424f9f485d66212d86d90155/LICENSE) (MIT).

## Key details and install

- Use the MCP or CLI route to resolve a library name and fetch version-specific documentation before writing code against an external API; do not rely on remembered APIs.
- Follow the upstream README for current setup commands and the remote MCP endpoint. API keys are optional for basic use and raise rate limits when configured.
- To fetch the pinned snapshot locally into `.upstreams/context7`, run `node scripts/sync-upstreams.js --only context7 --apply`.

## Related skills

- `github-mcp` for repository work after checking current library documentation.
- `graphify` for mapping an unfamiliar codebase.
- `evidence-and-troubleshooting` for verifying conclusions against sources.
