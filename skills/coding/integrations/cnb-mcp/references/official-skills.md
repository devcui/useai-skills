# Official CNB companion skills

CNB maintains a separate set of task skills in the [official skills directory](https://cnb.cool/cnb/skills/cnb-skill/-/tree/main/skills). They are upstream guidance, not files copied into this package. Use this map to decide which one to load, and see the official [Skills documentation](https://docs.cnb.cool/zh/develops/skills.md) for their intended runtime environment.

| Upstream skill | What it covers | Relation to CNB MCP |
| --- | --- | --- |
| [cnb-api](https://cnb.cool/cnb/skills/cnb-skill/-/blob/main/skills/cnb-api/SKILL.md) | Quick CNB CLI commands for repositories, Issues, pull requests, CI, registries, comments, images, and attachments | `cnb_run` provides the same command surface through the MCP server. Load the upstream skill for its compact direct-CLI quick reference. |
| [cnb-code-commit](https://cnb.cool/cnb/skills/cnb-skill/-/blob/main/skills/cnb-code-commit/SKILL.md) | Change code from an Issue or PR comment, commit and push, and create or update a pull request | Not embedded in `cnb_guide`; load this upstream workflow for end-to-end implementation and PR delivery. |
| [cnb-code-review](https://cnb.cool/cnb/skills/cnb-skill/-/blob/main/skills/cnb-code-review/SKILL.md) | Read-only pull-request review: diff scope, evidence, file and line anchors, and review findings | Not embedded in `cnb_guide`; load it for a CNB pull-request review. Its evidence discipline is the main value, not a replacement for MCP calls. |
| [cnb-docs](https://cnb.cool/cnb/skills/cnb-skill/-/blob/main/skills/cnb-docs/SKILL.md) | Find and read official CNB documentation across hosting, registries, AI features, and cloud-native builds | `cnb_guide` already embeds a documentation lookup path; use `cnb_guide` first and load the upstream skill when deeper source lookup is needed. |
| [cnb-npc-help-npc](https://cnb.cool/cnb/skills/cnb-skill/-/blob/main/skills/cnb-npc-help-npc/SKILL.md) | Search CNB NPC roles globally, choose one from available evidence, read unfamiliar links, and use summon syntax | Load upstream when the task is about choosing or invoking an NPC; `cnb_run` can carry the underlying `knowledge-base search-npc` command. |
| [cnb-pipeline](https://cnb.cool/cnb/skills/cnb-skill/-/blob/main/skills/cnb-pipeline/SKILL.md) | Author, change, and review `.cnb.yml`; diagnose failed builds; analyze duration and NPC traces; includes reference volumes and scripts | `cnb_guide` already embeds core pipeline guidance. Load the upstream skill for its full reference set, helper scripts, and detailed diagnostic workflows. |
| [cnb-repo-knowledge-base](https://cnb.cool/cnb/skills/cnb-skill/-/blob/main/skills/cnb-repo-knowledge-base/SKILL.md) | Retrieve source chunks and metadata from a repository knowledge base | Load for the short retrieval workflow; the same operation is available through `cnb_run` as `knowledge-base query-knowledge-base-get`. |
| [cnb-tapd-resource-fetcher](https://cnb.cool/cnb/skills/cnb-skill/-/blob/main/skills/cnb-tapd-resource-fetcher/SKILL.md) | Fetch TAPD requirements, defects, tasks, and iterations from TAPD links | Upstream-only workflow for TAPD resources; check its bundled scripts and prerequisites before use. |
| [cnb-text-path-converter](https://cnb.cool/cnb/skills/cnb-skill/-/blob/main/skills/cnb-text-path-converter/SKILL.md) | Convert relative paths in Issue or pull-request text into absolute paths | Upstream helper skill with a Node.js script; use it when CNB text paths must become clickable and unambiguous. |
| [cnb-upload-attachment](https://cnb.cool/cnb/skills/cnb-skill/-/blob/main/skills/cnb-upload-attachment/SKILL.md) | Upload a local file to a CNB Issue or pull request and get a Markdown link for its body or comment | `cnb_guide` already embeds the attachment workflow. Follow that guide and execute the command through `cnb_run`; load upstream for its standalone version. |
| [cnb-version](https://cnb.cool/cnb/skills/cnb-skill/-/blob/main/skills/cnb-version/SKILL.md) | Obtain and interpret the online CNB platform version, build commit, and release date | Upstream-only lookup and interpretation workflow; use it when the user asks which CNB version is deployed. |

## Install the companion skills

The official repository provides the copy-and-link installation command through the skills CLI:

```bash
npx skills add https://cnb.cool/cnb/skills/cnb-skill.git -g -y
```

Add `--skill <name>` to install only one skill, or omit `-g` to install into the current project. The upstream skills depend on the CNB CLI command `cnb` when they show direct CLI commands. The MCP server runs its own bundled CLI and does not install that shell command; install [@cnbcool/cnb-cli](https://www.npmjs.com/package/@cnbcool/cnb-cli) globally when using the upstream skills directly.

When both layers are installed, use the MCP tools for authenticated runtime work and read the companion skill for task-specific method. Where an upstream step says to run `cnb ... --repo ...`, `cnb_run` takes the arguments after `cnb` as its `args` array and keeps authentication inside the server. For the topics already embedded in `cnb_guide`, prefer the guide so the workflow stays in the MCP context.

Checked against upstream commit `57b05a05121437fd1b206827357872ebad6d35` on 2026-12-19: the directory contains these 11 skills. The table describes their scope; upstream files remain authoritative for their instructions.
