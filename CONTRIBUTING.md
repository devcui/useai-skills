# Contributing to USEAI

Thank you for improving USEAI. The library is a set of focused instructions for AI agents, so a useful contribution is not "more text"; it is a clear rule in the right place, with its limits and sources intact.

## Before you write

- Read [README.md](README.md) to see the current catalog and how skills hand work to one another. Use [llm.txt](llm.txt) as the compact index.
- Search for an existing skill that already owns the concern. Improve that skill rather than adding a near-duplicate. If you are unsure whether a new skill is needed, open an issue first for substantial new categories or rewrites.
- Follow [AGENTS.md](AGENTS.md) when you are using an AI agent to help edit the repository. The user's request or the pull request scope comes first.

## What makes a good skill

- It has one clear job and a reader can tell from `description` when to use it.
- It says what to do, under which conditions, and what to leave alone. Exact limits, exceptions, fallback behavior and required evidence survive rewrites; vague advice like "follow best practices" does not replace them.
- It is written for an agent that may load only this file. Explain a dependency by naming the skill that owns it; do not silently assume the reader has loaded all neighbors.
- Official platform requirements, third-party guidance and USEAI's own baselines are distinguished. Link the source when a rule depends on it. Do not claim a certification or an official rule that the source does not support.
- It is written in English. Chinese text, mixed-language paragraphs and untranslated source passages are not accepted in skill files. Rewrite for meaning; do not add a thin translation layer over an existing file.
- It avoids copying large passages from another project. If an external work is used as a reference, check its license first and record what was reused.

## File format

Skills live under `skills/` in a directory named after the skill, for example `skills/design/ui/tob-visual-review/SKILL.md`.

- `<name>` is lowercase kebab-case starting with a letter, at most 64 characters, and must exactly match the `name` field and its directory.
- Frontmatter has three fields, in this order: `name`, `description`, and `metadata`. Write `name` as an unquoted lowercase kebab-case identifier; it must not be a YAML null or boolean word such as `null`, `true`, or `off`. Write `description` as a single-line, double-quoted JSON string. Plain and single-quoted descriptions are rejected so YAML and JSON consumers read the same text.
- `metadata` is the optional Agent Skills string map used here as a required field. It is a two-space-indented block of `key: value` lines, and every value is a single-line, double-quoted JSON string. Every skill must include `author` and `version`; additional string keys are allowed. The values record the skill author and the skill's own content version, independently of the npm package version. Plain values, flow collections, anchors, block scalars, HTML comments, differently indented lines and extra top-level fields are rejected. See the [Agent Skills specification](https://agentskills.io/specification).
- `description` is a single English sentence of at most 500 characters. State the outcome and the task triggers so an agent can choose it before reading the body.
- Use Markdown headings and short sections. Keep the skill focused; move large supporting material to the owning skill's `references/` directory or an asset folder only when it is truly needed on demand.
- Use backticked skill names for related skills, not fragile long relative paths. Every skill includes a `## Related skills` section. The validator checks that section, rejects CJK characters in checked Markdown, text, and SVG files, and checks local Markdown links in root documents and skill files. The CJK check is not a general language classifier.
- Do not add per-directory `meta.json` files, rank numbers or sorting fields. The skill's metadata is its `SKILL.md` frontmatter. The catalog is [README.md](README.md): its level-one heading and introduction supply the index title and description, top-level level-two and level-three section headings supply group titles, and each skill table row supplies the link label, linked path and one-line description for `llm.txt`. Group and bullet order simply follow README section and row order. Every group table needs introductory paragraphs before it: write concise, task-specific text (or a short paragraph when provenance matters) that names the domains and triggers an agent needs to recognize the group. Parent indexes summarize groups directly inside a child from those notes and list the titles of any deeper groups; a leaf index shows the notes above its guide rows, and the package build rejects a group with guides but no note. The root README table headed `Collection entry` and `Description` supplies the installed category-hub summaries; every packaged entry needs a row, and the generated wrapper plus summary must stay within the 500-character description limit. Keep the task-selection wording near the start; do not make generic headings or vague summaries the only signal. A directory containing `SKILL.md` is a guide; the catalog container directories under `skills/` (`skills/` itself, each category, and each group folder that organizes guides) have generated `README.md` indexes, which must not be edited by hand. Add, rename or regroup a skill by updating its directory and the matching README row together; the generator updates the directory indexes from both. When a skill's scope, triggers or frontmatter description changes, update its README row summary in the same change and rerun `npm run generate`. The scripts contain no category list, skill list or rank table.

The [skill template](templates/SKILL.md) has the minimal shape:

```markdown
---
name: example-skill-name
description: "Use when ...; covers ... and hands ... to the owning skill."
metadata:
  author: "your-github-handle"
  version: "1.0.0"
---

# Example Skill Name

## Use this skill when

...

## Related skills

- `another-skill` for ...
```

## Adding or editing a skill

1. Choose the smallest existing directory that fits: `design/ui` for UI design and experience families, `design/animate` for motion and gesture, `coding/rules` for coding and delivery rules, `coding/test` for testing and evidence procedures, `coding/integrations` for external developer-service connections such as MCP servers, or `coding/engineering` for imported cross-cutting architecture, quality-constraint, anti-overengineering, CI/CD, observability, migration, and launch references. For a complete upstream repository, load `upstream-suite-integration` and place it under its domain category (`cad`, `construction`, `desktop`, `media`, `ocr`, `research`, `web`, `design/diagrams`, or a `coding/` group) rather than authoring a partial copy. If none fits, explain why in an issue before adding a directory. No separate metadata file is needed for a new directory.
   `game-dev/` holds the imported third-party game-development collection, not a home for new locally authored skills. Changes to that collection must keep its upstream source, version, Apache-2.0 license notice, and modification record in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
2. Create the skill directory from the [skill template](templates/SKILL.md), rename it to the new skill's name, and update the template's `name`, `description`, `author`, and `version`. Write the English skill and add any local assets it needs. Then add one row for the skill to the matching table in [README.md](README.md), under the heading where it should appear in `llm.txt`. The generated directory README indexes follow that row and directory placement automatically. Record third-party asset originals, license and modifications in a `SOURCE.md` in that asset folder, and retain the license text. Do not add proprietary screenshots, paywalled content or unlicensed code.
3. When a rule moves out of a skill, update the references and related-skill lists in the affected files. Do not leave two owners for the same rule.
4. With Node.js 22 or newer installed, run these checks from the repository root:

   ```text
   npm ci
   npm run generate
   npm run validate
   npm test
   ```

   The scripts use Node.js and the Markdown parser pinned in `package-lock.json`. The generator reads the README catalog and skill files. Commit your skill, README catalog row, and regenerated `llm.txt` and directory `README.md` changes together when submitting a normal pull request, or let the push workflow update the indexes.
5. Open a pull request that explains the problem, the semantics changed, the source or user evidence behind exact values, and the checks you ran. Report checks you did not run.

Do not change numbers merely because a new number looks cleaner. If a threshold or color changes, update its rationale, the affected checklists and any sibling skill that references it. Do not bulk-rewrite untouched prose while editing one rule.

## Generated index and GitHub Actions

`llm.txt` and the navigation `README.md` in every catalog container directory under `skills/` (`skills/` itself, its categories, and their guide group folders) are generated from the README headings, introduction, skill tables and group notes; the referenced `SKILL.md` files are checked against the actual skill directories. Regeneration also removes a generated index whose container no longer contains catalog guides; files without the generated marker are left untouched. Do not edit these generated files by hand.

On every branch push, [.github/workflows/update-llm-txt.yml](.github/workflows/update-llm-txt.yml) checks out the branch, installs Node.js 22 and the locked dependencies with `npm ci`, runs `npm test`, regenerates the indexes and validates the repository. It commits only changed generated files (`llm.txt` and directory READMEs) as `github-actions[bot]` with `[skip ci]`, so the bot commit does not start another run. If another commit reaches the branch while the job is running, it fetches the latest tip, resets the disposable checkout, reinstalls dependencies with `npm ci`, reruns `npm test`, regenerates and validates on that tip, and retries the push without force-pushing, for up to three attempts in total. The workflow requests `contents: write`; repository or organization settings must allow GitHub Actions to write to the branch. If branch protection prevents the bot from committing, regenerate the indexes locally and include them in the pull request.

The workflow can also be run manually from a branch. The bot's index commit is automation: it is not a review approval and does not replace running the validator locally. A pull request that changes a skill description, a heading, or adds or removes a skill should normally include the regenerated indexes; the workflow repairs out-of-date indexes after a push but cannot turn an invalid skill into a valid one.

## Releases and package publishing

The publishable package is `@devcui/useai-skills`. The source library keeps every guide as an individual skill for browsing and `llm.txt`. For installation, `npm run build` groups them by top-level category and writes one entry skill per category to `dist/skills/useai-<category>/`. Each entry has one generated `SKILL.md` that is its category index: it lists each group's note and either links to a generated group index under `indexes/` (when the group's guides live in a nested folder) or lists the guides directly. Each group index describes that group's guides and links into `references/`, which contains the source guides and local assets; each entry has a back-link to its hub. The repository's generated directory navigation READMEs are not copied into the package because their links assume the repository layout. Agents discover only the category entries, choose a group from the entry's summary, open its group index when one is linked, and then open only the selected guides. The build requires notes on groups with guides, takes each hub's installed description from the root README's Collection entry and Description table, verifies that packaged local links stay inside the payload, and rewrites the shared visual-role ownership links to the design entry's ownership section. `prepack` runs the build; `files` in `package.json` ships only `dist/skills`, `llm.txt`, and `THIRD_PARTY_NOTICES.md`, plus npm's standard README, LICENSE and package metadata. Run `npm pack --dry-run` to inspect the payload.

Release notes are generated from commit subjects using [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/): for example `feat(scope): add a workflow` or `fix: correct the count`, optionally marked breaking with `!` after the type or scope, or a `BREAKING CHANGE:` footer. The generator groups recognized types, lists breaking changes first and puts unrecognized subjects under Other Changes. Merge commits are skipped, so use a conventional squash-merge title. Commit links use the repository URL.

### Stable releases

Stable publishing runs only for a `vMAJOR.MINOR.PATCH` tag that already exists. From a clean default branch, run:

```text
npm version 1.1.0 -m "chore(release): v%s"
git push --follow-tags
```

`npm version` updates `package.json` and `package-lock.json`, commits them and creates the annotated tag. The tag must equal the `package.json` version, and the committed [CHANGELOG.md](CHANGELOG.md) must already contain a matching `## [X.Y.Z]` section; the workflow stops before publishing when either check fails. [.github/workflows/release.yml](.github/workflows/release.yml) then checks out the tagged commit, installs locked dependencies, runs the script tests and validator, packs the archive, writes `SHA256SUMS`, and builds notes from commits since the newest reachable stable tag (all commits for the first release). It publishes the archive to GitHub Packages with the `latest` dist-tag and as a GitHub Release marked latest, with the tarball and checksum attached.

### Nightly builds

[.github/workflows/nightly.yml](.github/workflows/nightly.yml) runs every day at 14:00 UTC (22:00 Asia/Shanghai) and can also be started manually with `workflow_dispatch`. It builds the commit that triggered the run, normally the default-branch HEAD. Starting from the `package.json` version `X.Y.Z`, the build version is `X.Y.(Z+1)-nightly.<UTC date>.g<7-character commit>.<run number>.<run attempt>`, and its tag is `nightly-<date>-g<commit>-<run>-<attempt>`.

The version is stamped into the packaged files on the runner only and is not committed back. The notes cover commits since the most recent reachable nightly tag, falling back to the newest reachable stable tag. The build is published to GitHub Packages with the `nightly` dist-tag and appears as a prerelease GitHub Release that is not marked latest. Every nightly produces a distinct version and tag, including manual reruns.

### Registry setup

- GitHub Packages: the workflow authenticates with the job's `GITHUB_TOKEN` and publishes under the `@devcui` scope to `https://npm.pkg.github.com`. If the owner or scope changes, update `package.json` and the scope and registry in both workflow files. Consumers need a GitHub token with `read:packages` in their `.npmrc`; see the install section of [README.md](README.md).
- GitHub Packages requires the job permissions `contents: write` and `packages: write`. Repository or organization settings must allow these writes.
- GitHub Releases use `contents: write`. For a public repository, the workflow also records a GitHub build attestation, which uses `id-token: write` and `attestations: write`. For a private repository it skips that attestation. GitHub Packages publishing does not use npm provenance or Trusted Publishing.

## Review and licensing

- Reviewers check scope, meaning preservation, ownership boundaries, source quality, English clarity and whether the validator's checks are enough for this change. The validator cannot judge design quality or runtime behavior.
- Contributions to this repository are provided under the Apache License 2.0, the same license as the project; see [LICENSE](LICENSE). By contributing, you confirm you have the right to submit the material under that license.
- Third-party assets remain under their own licenses and attribution requirements. Keep the license text and source record with those assets. Attribution does not replace permission.
- Do not include secrets, private credentials, customer data or internal documents in a skill, example or issue.
