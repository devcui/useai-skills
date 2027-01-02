---
name: ffmpeg-skill
description: "Use this thin index for the external ffmpeg-skill suite covering natural-language FFmpeg video and audio editing, cutting, joining, captions, vertical formats, and its MCP server."
metadata:
  author: "kajisho5"
  version: "5.6.8"
  mode: "index"
  source: "https://github.com/kajisho5/ffmpeg-skill"
  source_commit: "feeee9ae766151b5581763a0d37be8625de762d4"
  license: "MIT"
---

# ffmpeg-skill (external index)

This skill is a lightweight pointer to [kajisho5/ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill) v5.6.8 at commit `feeee9ae766151b5581763a0d37be8625de762d4` (star snapshot: 19,197 on 2026-12-30). Upstream files are **not** bundled in this repository or npm package.

## Upstream references

- [Upstream README](https://github.com/kajisho5/ffmpeg-skill/blob/feeee9ae766151b5581763a0d37be8625de762d4/README.md) for installation, command examples, and MCP setup.
- [Upstream ffmpeg-skill guide](https://github.com/kajisho5/ffmpeg-skill/blob/feeee9ae766151b5581763a0d37be8625de762d4/skills/ffmpeg-skill/SKILL.md) for editing workflows and safety rules.
- [LICENSE](https://github.com/kajisho5/ffmpeg-skill/blob/feeee9ae766151b5581763a0d37be8625de762d4/LICENSE) (MIT, Copyright (c) 2026 kajisho5).

## Quick start

```bash
npx ffmpeg-skill setup
```

MCP configuration:

```json
{
  "mcpServers": {
    "ffmpeg-skill": {
      "command": "npx",
      "args": ["-y", "ffmpeg-skill", "mcp"],
      "env": { "FFMPEG_SKILL_ROOTS": "<media-dir>" }
    }
  }
}
```

## Key details and install

- Ships a Rust CLI and MCP server for cutting, joining, captioning, speech cleanup, vertical reformatting, compression, and verification of edited media.
- Treat downloaded or untrusted media as hostile input; follow the upstream sandbox and credential-isolation requirements when processing it.
- Inside the USEAI source repository only, `node scripts/sync-upstreams.js --only ffmpeg-skill --apply` fetches the pinned snapshot into `.upstreams/ffmpeg-skill`. In consumer projects, use the quick-start commands above or clone the pinned commit directly from upstream.

## Related skills

- `scrapling` for fetching pages and media references when a source needs web retrieval.
- `evidence-and-troubleshooting` for verifying outputs and diagnosing failures.
