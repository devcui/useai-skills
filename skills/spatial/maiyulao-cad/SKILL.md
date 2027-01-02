---
name: maiyulao-cad
description: "Use this thin index for the external Maiyulao CAD suite covering local native DWG, DXF, DST, DWS, and DWT drawing, inspection, measurement, audit, diff, PDF conversion, and the cad_eval MCP tool."
metadata:
  author: "daugf2527"
  version: "14.0.0"
  mode: "index"
  source: "https://github.com/daugf2527/maiyulao-cad"
  source_commit: "60e78eaa4d46b808a717ba169669bab25aaa4957"
  license: "AGPL-3.0-only"
---

# Maiyulao CAD (external index)

This skill is a lightweight pointer to [daugf2527/maiyulao-cad](https://github.com/daugf2527/maiyulao-cad) v14.0.0 at commit `60e78eaa4d46b808a717ba169669bab25aaa4957` (star snapshot: 1,194 on 2026-12-30). Upstream source code is **not** bundled in this repository or npm package because it is licensed under `AGPL-3.0-only` (releases through v11.7.0 were MIT).

## Upstream references

- [Upstream README](https://github.com/daugf2527/maiyulao-cad/blob/60e78eaa4d46b808a717ba169669bab25aaa4957/README.md) for installation and command examples.
- [Upstream CAD skill](https://github.com/daugf2527/maiyulao-cad/blob/60e78eaa4d46b808a717ba169669bab25aaa4957/skills/maiyulao-cad/SKILL.md) for day-to-day CAD workflows.
- [Quantity-takeoff workflow](https://github.com/daugf2527/maiyulao-cad/blob/60e78eaa4d46b808a717ba169669bab25aaa4957/skills/maiyulao-cad/references/qto-workflow.md) for takeoff procedures.
- [MCP configuration](https://github.com/daugf2527/maiyulao-cad/blob/60e78eaa4d46b808a717ba169669bab25aaa4957/.mcp.json) documenting the `maiyulao-cad mcp` entry point exposing `cad_eval`.
- [Upstream CHANGELOG](https://github.com/daugf2527/maiyulao-cad/blob/60e78eaa4d46b808a717ba169669bab25aaa4957/CHANGELOG.md) and [LICENSE](https://github.com/daugf2527/maiyulao-cad/blob/60e78eaa4d46b808a717ba169669bab25aaa4957/LICENSE).

## Quick start

```powershell
# Windows installer
irm https://raw.githubusercontent.com/daugf2527/maiyulao-cad/main/install.ps1 | iex
```

MCP configuration (`cad_eval`):

```json
{
  "mcpServers": {
    "maiyulao-cad": {
      "command": "maiyulao-cad",
      "args": ["mcp"]
    }
  }
}
```

## Key details and install

- Native CAD work uses a pure Rust engine without AutoCAD, ODA, or a Python runtime; supported native formats include DWG, DXF, DST, DWS, and DWT.
- Verify installation with the upstream health check before editing drawings.
- Version 14.0.0 unifies the `view`, `draw`, `pdf`, and `qa` APIs and makes PDF-to-DWG conversion an explicit `import-pdf` command; review the upstream changelog before upgrading v13 callers.
- Review `AGPL-3.0-only` obligations before deploying or distributing modified builds or network services built on Maiyulao CAD.
- Inside the USEAI source repository only, `node scripts/sync-upstreams.js --only maiyulao-cad --apply` fetches the pinned snapshot into `.upstreams/maiyulao-cad`. In consumer projects, use the quick-start commands above or clone the pinned commit directly from upstream.

## Related skills

- `house-plan-designer` for floor-plan images, PDF or DXF layouts, and offline HTML interior design.
- `sculta-3d-modeling` for parametric 3D modeling, renders, and exports.
- `claude-code-construction` for construction project-engineer workflows on drawing sets and specs.
- `evidence-and-troubleshooting` for verification and diagnosis habits.
