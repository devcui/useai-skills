---
name: paddleocr
description: "Use this thin index for the external PaddleOCR suite covering OCR, document parsing, and structured extraction through local PaddleOCR models or its MCP server."
metadata:
  author: "PaddlePaddle"
  version: "0.0.0+snapshot.5cf9233"
  mode: "index"
  source: "https://github.com/PaddlePaddle/PaddleOCR"
  source_commit: "5cf92330404ea5860077b488557bdce2268e980e"
  license: "Apache-2.0"
---

# PaddleOCR (external index)

This skill is a lightweight pointer to [PaddlePaddle/PaddleOCR](https://github.com/PaddlePaddle/PaddleOCR) at commit `5cf92330404ea5860077b488557bdce2268e980e` (star snapshot: 95,179 on 2026-12-30). Upstream files are **not** bundled in this repository or npm package.

## Upstream references

- [Upstream README](https://github.com/PaddlePaddle/PaddleOCR/blob/5cf92330404ea5860077b488557bdce2268e980e/README.md) for installation and model documentation.
- [Document parsing skill](https://github.com/PaddlePaddle/PaddleOCR/blob/5cf92330404ea5860077b488557bdce2268e980e/skills/paddleocr-doc-parsing/SKILL.md) for layout, tables, formulas, charts, and structured Markdown/JSON output.
- [Text recognition skill](https://github.com/PaddlePaddle/PaddleOCR/blob/5cf92330404ea5860077b488557bdce2268e980e/skills/paddleocr-text-recognition/SKILL.md) for plain OCR from images or PDFs.
- [MCP server README](https://github.com/PaddlePaddle/PaddleOCR/blob/5cf92330404ea5860077b488557bdce2268e980e/mcp_server/README.md) for MCP backends and configuration.
- [LICENSE](https://github.com/PaddlePaddle/PaddleOCR/blob/5cf92330404ea5860077b488557bdce2268e980e/LICENSE) (Apache-2.0).

## Quick start

```bash
pip install -U paddleocr-mcp
paddleocr_mcp --help
```

Configure the MCP server with command `paddleocr_mcp` and backend/model environment variables per the upstream [MCP server README](https://github.com/PaddlePaddle/PaddleOCR/blob/5cf92330404ea5860077b488557bdce2268e980e/mcp_server/README.md).

## Key details and install

- Installation and local model downloads are substantial, and some MCP modes require model configuration or a hosted token; verify backend requirements in the upstream MCP README instead of assuming defaults.
- Inside the USEAI source repository only, `node scripts/sync-upstreams.js --only paddleocr --apply` fetches the pinned snapshot into `.upstreams/paddleocr`. In consumer projects, use the quick-start commands above or clone the pinned commit directly from upstream.

## Related skills

- `house-plan-designer` for turning drawings or floor-plan images into an offline design workspace.
- `evidence-and-troubleshooting` for checking extracted text and diagnosing model or environment failures.
