---
name: diagram-design
description: "Use this thin index for the external Diagram Design suite covering HTML, SVG, PNG, and PDF diagrams, brand-grounded visual systems, 54 diagram types, and its stdio MCP server."
metadata:
  author: "Cathrynlavery"
  version: "0.0.0+snapshot.faa9d4f"
  mode: "index"
  source: "https://github.com/Cathrynlavery/diagram-design"
  source_commit: "faa9d4fdd6a57736fa5061c33e97e0e6ce86b16f"
  license: "MIT"
---

# Diagram Design (external index)

This skill is a lightweight pointer to [Cathrynlavery/diagram-design](https://github.com/Cathrynlavery/diagram-design) at commit `faa9d4fdd6a57736fa5061c33e97e0e6ce86b16f` (star snapshot: 84,836 on 2026-12-30). Upstream files are **not** bundled in this repository or npm package.

## Upstream references

- [Upstream README](https://github.com/Cathrynlavery/diagram-design/blob/faa9d4fdd6a57736fa5061c33e97e0e6ce86b16f/README.md) for installation and workflow overview.
- [Diagram Design skill](https://github.com/Cathrynlavery/diagram-design/blob/faa9d4fdd6a57736fa5061c33e97e0e6ce86b16f/skills/diagram-design/SKILL.md) for diagram selection, visual systems, and export rules.
- [MCP server script](https://github.com/Cathrynlavery/diagram-design/blob/faa9d4fdd6a57736fa5061c33e97e0e6ce86b16f/skills/diagram-design/scripts/mcp_server.py) for the local stdio MCP server.
- [LICENSE](https://github.com/Cathrynlavery/diagram-design/blob/faa9d4fdd6a57736fa5061c33e97e0e6ce86b16f/LICENSE) (MIT).

## Quick start

```bash
npx skills add cathrynlavery/diagram-design
```

Or in Claude Code:

```text
/plugin marketplace add cathrynlavery/diagram-design
/plugin install diagram-design@diagram-design
```

## Key details and install

- Covers 54 diagram types, visual systems, interactive HTML output, SVG/PNG/PDF export, and validation checks. The MCP server operates on existing diagram HTML rather than generating designs from scratch.
- Follow the upstream first-run style-guide gate and rendering requirements; the MCP server requires Python 3.9+ and its declared dependencies.
- Inside the USEAI source repository only, `node scripts/sync-upstreams.js --only diagram-design --apply` fetches the pinned snapshot into `.upstreams/diagram-design`. In consumer projects, use the quick-start commands above or clone the pinned commit directly from upstream.

## Related skills

- `tob-visual-review` for reviewing enterprise visual output.
- `codebase-design` for choosing what a software architecture diagram should show.
