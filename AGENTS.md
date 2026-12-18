# Repository Agent Guide

This file tells AI agents how to work in the USEAI repository. It is repository guidance, not a skill, a runtime, or a replacement for the user's request. The user's current instructions take precedence. Skills are plain Markdown instruction sets; this repository does not ship an orchestration plugin.

## Before changing anything

- Read the user's requested outcome and scope first. Read [README.md](README.md) for the human-facing catalog and task routes, and use [llm.txt](llm.txt) when you need a compact index of every skill.
- Inspect the files you will change and check `git status --short` so you do not overwrite unrelated or uncommitted work.
- Choose only the skills relevant to the task. Do not load the whole library for one small job. State the skills you are applying when that helps the user follow the work.
- If a skill hands a concern to another skill, read that skill before deciding the rule. Do not invent a threshold or compatibility rule that no authoritative source states.

## Choosing skills

- Enterprise PC Web, admin, SaaS, and dashboard work: browser behavior and accessibility live in `web-task-flows-and-states`, `web-tables-and-filters`, `web-forms-and-recovery`, `web-keyboard-focus-and-dialogs`, `web-accessibility-and-themes`, `web-responsive-and-input`, `web-permissions-and-trust`, and `web-review-and-handoff`. The light visual layer lives in the five `tob-*` skills under `skills/design/ui/`.
- Pure visual work: start with the matching `tob-visual-review` or owning `tob-*` skill for enterprise PC interfaces, or `toc-visual-review` or the owning `toc-*` skill for the optional consumer light-brand layer. Add `web-*` or `app-*` only when behavior, accessibility or complete experience is also in scope.
- Consumer mobile App work: start with `app-experience-foundations`, then read the matching `app-*` skills. App owns the shared dark, high-contrast and reduced-transparency fallback in `app-visual-roles-and-icons`. The `toc-*` skills are an optional light brand layer, not a dark-mode system.
- Consumer mobile H5 work: use the relevant `web-*` skills and add the `toc-*` visual layer when the product needs a consumer brand treatment.
- Motion and gesture work: `interaction-motion` and `gesture-haptics-and-sound` under `skills/design/animate/` are the single owners for those rules.
- Coding work: `skills/coding/rules/` owns code quality, safe errors and logs, change practice, delivery, async state, and evidence rules. `skills/coding/test/` owns test strategy, UI evidence and encoding safety. Use the exact skill names listed in each file's `Related skills` section.
- Delivery and review: `delivery-and-review-workflow` owns scope, accepted contracts, review-to-fix loops and commit hygiene. Do not treat an agent's review finding as permission to expand the user's accepted scope.

## Maintaining skill files

- Each skill lives at `skills/<domain>/<group>/<name>/SKILL.md`. The directory name must be lowercase kebab-case starting with a letter and match the unquoted `name` in its frontmatter; the name must not be a YAML null or boolean word. Frontmatter has `name`, `description`, and `metadata`, in that order. Write `description` as a single-line, double-quoted JSON string; plain and single-quoted descriptions are not accepted. Write `metadata` as a two-space-indented block of `key: value` lines with single-line, double-quoted JSON string values; it must include `author` and `version`. No other top-level fields, flow collections, anchors, block scalars, or HTML comments are accepted.
- `description` is one English sentence of at most 500 characters. It must say what the skill does and when to use it. Trigger wording should be specific enough to distinguish it from neighboring skills.
- All skill files are written in English. Do not add Chinese text or mixed-language sentences. The validator rejects CJK characters in checked Markdown, text, and SVG files; it is not a general language classifier, so prose quality still needs review. Preserve exact color values, thresholds, conditions, exceptions and source attributions when rewriting.
- Give each rule one owning skill. Refer to related skills by their backticked skill name instead of copying another file's rule. Every skill keeps a short `## Related skills` section for orientation and handoffs.
- Prefer English rewrites that make the rule directly usable by an agent. Do not merely cut the source file at headings or add a translation layer. Preserve official requirements, label team-chosen baselines, and keep source links when a claim depends on them.
- Do not spam trigger words, add generic "best practice" claims, or turn a design skill into an implementation checklist. Visual skills own visual decisions; behavior and accessibility belong to the behavior skills; implementation rules belong to `coding/*`.
- Do not add directory metadata files, rank numbers or sorting fields. Skill metadata lives in `SKILL.md` frontmatter; the catalog lives in this README. Its level-one heading and first paragraph supply the root title and description, its section headings supply group titles, and each row in a skill table supplies the skill name, linked path and description. Group and bullet order simply follow the README section and row order. Add, rename, regroup or retitle a skill by updating its skill directory and the README table together. The scripts must not contain a category list, skill list or rank table.

## Generated index and checks

- [llm.txt](llm.txt) is generated from the README catalog by [scripts/ci/generate-llm-txt.js](scripts/ci/generate-llm-txt.js). Never edit `llm.txt` by hand. After adding, renaming, moving, regrouping or editing a README heading or catalog row, run `npm run generate`.
- Run `npm run validate` before declaring a repository change ready. It checks skill frontmatter and its required `author` and `version` metadata, directory/name agreement, the description limit, required `## Related skills` sections, CJK characters in checked text, local links, files outside skill directories, required root documents and that `llm.txt` matches the generated index. It does not validate design advice, code correctness, language quality beyond the CJK check, or rendered behavior.
- Use Node.js 22 or newer. Install dependencies with `npm ci`; the Markdown parser is pinned in `package-lock.json`. When changing repository scripts, also run `npm test`. The validator parses Markdown with `markdown-it`, and the tests exercise the generator, validator and parser.
- The workflow [.github/workflows/update-llm-txt.yml](.github/workflows/update-llm-txt.yml) runs on every branch push. Each run installs the locked dependencies with `npm ci`, runs the script tests, generator and validator, then commits only a changed `llm.txt` with `[skip ci]`; the marker keeps the bot commit from starting another run. If the branch advances while the job runs, the workflow refetches the latest commit, reinstalls dependencies with `npm ci`, reruns the script tests, regenerates and validates, and retries the push without force-pushing, for up to three attempts in total. When committing a skill change with authorization, include the regenerated `llm.txt` in the same commit; the bot commit is automation, not a separate hand-maintained index. Do not add a second generated index.

## Assets, source quality, and delivery

- The repository is licensed under Apache License 2.0 ([LICENSE](LICENSE)). When adding a third-party asset, record its source URL, license and modifications in the same folder (for example `assets/open-resources/SOURCE.md`) and retain the license text. Do not add proprietary screenshots, paywalled material or content you cannot license; attribution does not replace permission.
- Do not present a team baseline as an official Apple, Google, Android, W3C or other platform requirement. Keep official citations and "team baseline" wording distinct.
- Validation alone is not enough for content changes. Have an independent reviewer check meaning preservation, cross-skill ownership, and English clarity; after fixes, recheck the affected files and rerun the repository validator.
- Do not run `git commit`, create tags, or push unless the user explicitly requests it. Leave uncommitted work reviewable unless the user asked for a local commit.
