---
name: windows-mcp
description: "Use this thin index for the external Windows-MCP suite covering Windows desktop screenshots, UI inspection, app control, keyboard and mouse input, PowerShell, files, registry, processes, and clipboard through 21 MCP tools."
metadata:
  author: "CursorTouch"
  version: "0.0.0+snapshot.ac46422"
  mode: "index"
  source: "https://github.com/CursorTouch/Windows-MCP"
  source_commit: "ac46422f5803fe13d9f20a05f17b20b6f80f4c86"
  license: "MIT"
---

# Windows-MCP (external index)

This skill is a lightweight pointer to [CursorTouch/Windows-MCP](https://github.com/CursorTouch/Windows-MCP) at commit `ac46422f5803fe13d9f20a05f17b20b6f80f4c86` (star snapshot: 13,348 on 2026-12-30). Upstream files are **not** bundled in this repository or npm package.

## Upstream references

- [Upstream README](https://github.com/CursorTouch/Windows-MCP/blob/ac46422f5803fe13d9f20a05f17b20b6f80f4c86/README.md) for server setup and security warnings.
- [Plugin MCP configuration](https://github.com/CursorTouch/Windows-MCP/blob/ac46422f5803fe13d9f20a05f17b20b6f80f4c86/plugins/windows-mcp/.mcp.json) for launching the server.
- [Windows desktop control skill](https://github.com/CursorTouch/Windows-MCP/blob/ac46422f5803fe13d9f20a05f17b20b6f80f4c86/plugins/windows-mcp/skills/windows-desktop-control/SKILL.md), [setup skill](https://github.com/CursorTouch/Windows-MCP/blob/ac46422f5803fe13d9f20a05f17b20b6f80f4c86/plugins/windows-mcp/skills/windows-mcp-setup/SKILL.md), and [troubleshooting skill](https://github.com/CursorTouch/Windows-MCP/blob/ac46422f5803fe13d9f20a05f17b20b6f80f4c86/plugins/windows-mcp/skills/windows-mcp-troubleshooting/SKILL.md).
- [LICENSE.md](https://github.com/CursorTouch/Windows-MCP/blob/ac46422f5803fe13d9f20a05f17b20b6f80f4c86/LICENSE.md) (MIT).

## Quick start

```json
{
  "mcpServers": {
    "windows-mcp": {
      "command": "uvx",
      "args": ["windows-mcp", "serve"]
    }
  }
}
```

## Key details and install

- Requires Windows and Python 3.14+ with `uv`; exposes 21 tools for desktop capture, UI tree inspection, mouse and keyboard input, PowerShell, filesystem, registry, process, clipboard, notification, and status operations.
- **Security boundary:** this server has full system access with no sandbox. Run inside a VM or Windows Sandbox where possible, exclude tools you do not need, and review the upstream security notes before first use.
- Inside the USEAI source repository only, `node scripts/sync-upstreams.js --only windows-mcp --apply` fetches the pinned snapshot into `.upstreams/windows-mcp`. In consumer projects, use the quick-start configuration above or clone the pinned commit directly from upstream.

## Related skills

- `evidence-and-troubleshooting` for verification and diagnosis discipline.
- `delivery-and-review-workflow` for review and delivery hygiene after desktop changes.
