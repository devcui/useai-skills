---
name: upstream-suite-integration
description: "Use when sourcing, classifying, importing, replacing, or indexing a complete upstream skill, script, or MCP repository into USEAI; covers full-repository cloning at a pinned commit, domain placement under skills/, entry SKILL.md and UPSTREAM.md records, catalog and collection indexing, attribution, and verification."
metadata:
  author: "devcui"
  version: "1.0.0"
---

# Upstream Suite Integration

Add complete upstream repositories as discoverable skills without rewriting their instructions or scripts. A suite is one whole repository at a pinned commit, classified by domain under `skills/`, with two local files that make it navigable and accountable: a root `SKILL.md` entry guide and `UPSTREAM.md` source record.

- **Inputs:** requested domain or task, candidate repository URLs, target star or capability bar, and whether the user accepts a copyleft license.
- **Outputs:** a complete, unmodified upstream tree in `skills/<category>[/<group>]/<suite>/`, its two local records, catalog and generated indexes, attribution, and verification results.

## 1. Find and qualify the repository

- Search for repositories whose real capabilities match the requested domain and include scripts, a CLI, or an MCP server when the user asks for functional tooling. Do not present an article, prompt list, or README-only project as an executable suite.
- Prefer repositories with an official `SKILL.md`, clear installation instructions, a usable license, and enough usage to verify the star count and activity. Pin the exact commit you inspected; do not rely on a moving branch name.
- Prefer one complete repository per suite. Do not copy only one file from a multi-skill repository, rewrite its instructions, or build a replacement skill. If a complete clone is impractical, state why and get the user's decision before using a narrower import.
- Check the license before adding: MIT, Apache-2.0, BSD, and similar permissive licenses are straightforward; AGPL and other copyleft licenses require recording the obligation and confirming the user accepts it. Do not bundle a repository with no usable license without an explicit decision.

## 2. Clone, pin, and place

1. Clone into a temporary directory with `git clone --depth 1 <url>`, read the upstream README, skills, installation files, and MCP configuration, and record `git rev-parse HEAD`.
2. Copy the complete tracked working tree into `skills/<category>[/<group>]/<suite>/`, excluding `.git`. Keep upstream files byte-for-byte unchanged; do not delete tests, docs, licenses, or non-English reference material to satisfy the curated checks.
3. Name the suite directory in lowercase kebab-case. Match it to the local root `SKILL.md` name.
4. Choose the category by domain, not convenience. Use an existing category only when it genuinely fits; otherwise create a new top-level category under `skills/` and add all required collection and index entries. Do not put unrelated suites into `tools/` just to avoid a new category. Add a group folder only when the category holds several suites that belong together.
5. If the upstream repository already has a root `SKILL.md`, keep the entire upstream tree under a `repo/` subfolder and link to `repo/SKILL.md` from the local entry guide; never overwrite an upstream file.

## 3. Add the two local files

### Root `SKILL.md`

- Use `name` unquoted and equal to the directory name. Write `description` as one double-quoted English sentence of at most 500 characters that says what the suite does and when to use it. Use a two-space-indented `metadata` block with quoted values and include `author` and `version`.
- Summarize the suite, name its primary upstream skill file(s) and README, state the install or MCP entry point, and record the license. Link to the upstream files using relative paths that resolve.
- End with `## Related skills` and link related skills by their backticked names. Do not copy upstream rules into the entry guide; route to the upstream files.

### `UPSTREAM.md`

- Record the source URL, full pinned commit SHA, license, tracked-file count, the local additions (only `SKILL.md` and `UPSTREAM.md`), and any caveats; date the star snapshot (existing records use `on YYYY-MM-DD`).
- Its presence at the suite root marks the directory as a preserved upstream suite: the generator, validator, and package build treat the root `SKILL.md` and `UPSTREAM.md` as checked local files and leave the upstream READMEs, nested skills, scripts, links, and non-English text unchecked. Do not rename or omit it.
- Caveats to record when present: `.git` removed, symlinks checked out as text on Windows, files hidden by nested upstream `.gitignore`, license obligations, and any runtime or MCP behavior not executed during import.
- Keep the local additions in English. Never translate or edit upstream files as part of integration.

## 4. Build the index and attribution

- Add the suite as a row in the root `README.md` skill table under the correct domain heading and put a short task-specific note paragraph before that table. Update the guide count, the Library layout tree, the Choose by task table, and any category count wording that changed.
- For a new category, add its `useai-<category>` row to the `Installed collection descriptions` table so its packaged summary exists, and update installation copy that enumerates categories. Keep each installed description within 500 characters including the generated wrapper.
- Update `AGENTS.md` routing so an agent can pick the suite by task, and update `THIRD_PARTY_NOTICES.md` with source, commit, license, retained files, local additions, and caveats.
- Run `npm run generate` to rebuild `llm.txt` and the directory indexes. Never hand-edit `llm.txt` or generated `README.md` indexes, and never create a second top-level skill store outside `skills/`.

## 5. Verify and report

- Run `npm run generate`, `npm run validate`, `npm test`, and `npm run build`. Check that the new category entry appears in `dist/skills/`, and run `npm pack --dry-run` when packaging behavior changed.
- When comparing `dist/skills/` with `npm pack --dry-run --json`, remember that npm omits upstream `.gitignore` files and paths hidden by nested ignore rules. Report those omissions explicitly instead of claiming the tarball is byte-for-byte identical to the repository checkout.
- Compare the suite's upstream file list and count with the pinned tree, confirm every upstream path exists, and check `git status --short` plus ignored-file counts. The root `.gitignore` ends with `!skills/**` so root ignore rules do not hide upstream dot-folders; nested upstream `.gitignore` files may still hide some tracked paths. Record those paths and use `git add -f` for them only when the user asks for a commit.
- Report what was copied, indexed, and verified separately from runtime installs or upstream tests that were not run. Leave changes uncommitted unless the user explicitly asks for a commit.

## Related skills

- `delivery-and-review-workflow` for scope, review, and delivery discipline.
- `testing-strategy` for choosing checks and reporting verification boundaries.
- `text-encoding-safety` for non-ASCII content, line endings, and encoding-safe edits.
- `evidence-and-troubleshooting` for distinguishing verified facts from unverified claims.
