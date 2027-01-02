---
name: upstream-suite-integration
description: "Use when sourcing, classifying, indexing, or updating an external upstream skill, script, or MCP repository in USEAI; covers thin-index SKILL.md entries with pinned commits, standardized metadata, domain placement under skills/, optional local sync into .upstreams/, licensing checks, and verification."
metadata:
  author: "devcui"
  version: "2.0.0"
---

# Upstream Suite Integration

Index external upstream repositories as lightweight, discoverable skills without bloating this public repository or npm package with full upstream source trees. Each external suite lives under `skills/<category>[/<group>]/<suite>/SKILL.md` as a **thin index** pointing to the pinned upstream commit, license, installation steps, and MCP/CLI entry points.

- **Inputs:** requested domain or task, candidate repository URLs, target capability bar, and license compatibility for a public repository (`@devcui/useai-skills`).
- **Outputs:** a thin-index `SKILL.md` with standardized upstream metadata, updated catalog/docs/notices, regenerated indexes, and passing validation/tests/build.

## 1. Qualify the repository and license

- Prefer repositories whose real capabilities match the requested domain and document real scripts, a CLI, or an MCP server when functional tooling is requested. Pin the exact commit SHA you inspected; never rely only on a moving branch name.
- Check the license before adding:
  - **Thin index (`mode: "index"`):** recommended default for external repos, especially large codebases, copyleft repos (`AGPL`, `GPL`), binary/model-heavy tools, and repositories with unclear redistribution terms. No upstream code or docs are copied into `skills/`.
  - **Unlicensed / personal-study-only repositories:** pointer-only `mode: "index"` is mandatory; never copy or redistribute upstream files in this public repository or npm package.
  - **Adapted or bundled imports (`mode: "adapted"` / `mode: "bundled"`):** only for compact, permissively licensed text/guides or explicitly approved self-contained assets; retain verbatim license texts and record changes in `SOURCE.md` and `THIRD_PARTY_NOTICES.md`.

## 2. Place under the right category

Choose one of the six top-level categories by domain rather than creating a new single-skill top-level directory:

- `skills/coding/` — coding rules, testing, official MCP integrations, engineering workflows, documentation, knowledge graphs, and repository tooling.
- `skills/design/` — UI visual systems, experience/accessibility guidance, motion, charting, and diagram design.
- `skills/game-dev/` — game engines, disciplines, genres, workflows, and 2D game-art tools.
- `skills/music/` — music analysis, listening proxies, composition, production, songwriting, and audio transcription.
- `skills/spatial/` — 3D modeling, CAD/DWG/DXF, floor-plan design, and construction project engineering.
- `skills/tools/` — desktop automation, media editing, OCR, research, web scraping, and local utilities.

Name the skill directory in lowercase kebab-case matching the frontmatter `name`.

## 3. Write the thin-index `SKILL.md`

Use standard USEAI frontmatter with `name`, `description`, and `metadata` (two-space-indented double-quoted JSON strings):

```yaml
---
name: example-tool
description: "Use this thin index for the external example-tool suite covering ..."
metadata:
  author: "upstream-owner"
  version: "1.2.3"
  mode: "index"
  source: "https://github.com/upstream-owner/example-tool"
  source_commit: "<40-char SHA>"
  license: "MIT"
---
```

In the body:

- Link directly to the pinned GitHub URLs (`https://github.com/<owner>/<repo>/blob/<commit>/...` or `tree/<commit>/...`) for the upstream README, primary `SKILL.md`, MCP configuration, and `LICENSE`.
- Explicitly note that upstream source files are not bundled in this repository or npm package.
- Summarize install steps, runtime requirements, security boundaries, and the optional local sync command (`node scripts/sync-upstreams.js --only <name> --apply`).
- End with `## Related skills` using only existing backticked skill names.

## 4. Update the catalog, notices, and indexes

- Add a row in the root `README.md` skill table under the matching domain heading (with a concise task-specific introductory paragraph above the table). Update guide counts, `Library layout`, and `Choose by task`.
- Record the pinned repository URL, commit SHA, license, star snapshot date, and thin-index status in `THIRD_PARTY_NOTICES.md`.
- Run `npm run generate` to regenerate `llm.txt` and all directory `README.md` navigation indexes. Never edit generated indexes by hand.

## 5. Optional local offline checkout

To keep a local reference copy of indexed upstreams outside Git and npm:

- `npm run sync-upstreams` (or `node scripts/sync-upstreams.js --list`) prints all indexed upstreams parsed from `SKILL.md` metadata.
- `node scripts/sync-upstreams.js --only <name> --apply` performs a shallow pinned checkout into `.upstreams/<name>` (gitignored).

## 6. Verify and report

- Run `npm run generate`, `npm run validate`, `npm test`, and `npm run build`.
- Confirm zero errors, valid cross-references in `README.md` and `## Related skills`, no personal machine paths, clean `THIRD_PARTY_NOTICES.md`, and clean `git status --short`.
- Leave changes uncommitted unless the user explicitly asks for a commit.

## Related skills

- `delivery-and-review-workflow` for scope, review, and delivery discipline.
- `testing-strategy` for choosing checks and reporting verification boundaries.
- `text-encoding-safety` for non-ASCII content, line endings, and encoding-safe edits.
- `evidence-and-troubleshooting` for distinguishing verified facts from unverified claims.
