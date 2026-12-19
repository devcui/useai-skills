# Source and verification

This skill is original usage guidance for the official CNB MCP server; it links to the upstream project and does not bundle or modify its code, prompts, or assets.

Checked on 2026-12-19 against:

- The official [cnb/skills/cnb-skill repository](https://cnb.cool/cnb/skills/cnb-skill), commit `57b05a05121437fd1b206827357dd872ebad6d35`.
- The [MCP source directory](https://cnb.cool/cnb/skills/cnb-skill/-/tree/main/cli/mcp) and [main server implementation](https://cnb.cool/cnb/skills/cnb-skill/-/blob/main/cli/mcp/index.js).
- The official [CNB MCP documentation](https://docs.cnb.cool/zh/develops/mcp.md) and [CNB CLI documentation](https://docs.cnb.cool/zh/develops/cnb-cli.md).
- The published npm package `@cnbcool/cnb-cli@1.26.19`, whose npm `gitHead` matches the commit above. Its MCP server reports the five tools named in this skill and a 284-operation OpenAPI surface generated into its CLI.
- The official [`skills/` directory](https://cnb.cool/cnb/skills/cnb-skill/-/tree/main/skills), which at the checked commit contains the 11 companion skills mapped in [`references/official-skills.md`](references/official-skills.md); those files remain upstream and are not bundled here.

The small JSON setup example restates the official configuration; all operational guidance is written for this skill. Upstream is MIT-licensed, Copyright (c) 2024-present cnb.cool, as recorded in its [LICENSE.md](https://cnb.cool/cnb/skills/cnb-skill/-/blob/main/LICENSE.md). No upstream license text or third-party asset is copied into this folder because no upstream file is redistributed here.
