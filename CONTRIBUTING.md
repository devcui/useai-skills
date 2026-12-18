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

Skills live under `skills/<domain>/<group>/<name>/SKILL.md`, for example `skills/design/ui/tob-visual-review/SKILL.md`.

- `<name>` is lowercase kebab-case starting with a letter, at most 64 characters, and must exactly match the `name` field and its directory.
- Frontmatter has exactly two flat fields, in this order: `name` and `description`. Write `name` as an unquoted lowercase kebab-case identifier; it must not be a YAML null or boolean word such as `null`, `true`, or `off`. Write `description` as a single-line, double-quoted JSON string. Plain and single-quoted descriptions are rejected so YAML and JSON consumers read the same text. No flow collections, anchors, block scalars, nested YAML, optional fields, HTML comments or extra keys.
- `description` is a single English sentence of at most 500 characters. State the outcome and the task triggers so an agent can choose it before reading the body.
- Use Markdown headings and short sections. Keep the skill focused; move large supporting material to the owning skill's `references/` directory or an asset folder only when it is truly needed on demand.
- Use backticked skill names for related skills, not fragile long relative paths. Every skill includes a `## Related skills` section. The validator checks that section, flags legacy skill names, rejects CJK characters in checked Markdown, text, and SVG files, and checks local Markdown links in root documents and skill files. The CJK check is not a general language classifier.

Minimal shape:

```markdown
---
name: example-skill-name
description: "Use when ...; covers ... and hands ... to the owning skill."
---

# Example Skill Name

## Use this skill when

...

## Related skills

- `another-skill` for ...
```

## Adding or editing a skill

1. Choose the smallest category that fits: `design/ui` for UI design and experience families, `design/animate` for motion and gesture, `coding/rules` for coding and delivery rules, or `coding/test` for testing and evidence procedures. If none fits, explain why in an issue before creating a category.
2. Write the English skill and add any local assets it needs. Record third-party asset originals, license and modifications in a `SOURCE.md` in that asset folder, and retain the license text. Do not add proprietary screenshots, paywalled content or unlicensed code.
3. When a rule moves out of a skill, update the references and related-skill lists in the affected files. Do not leave two owners for the same rule.
4. Create and activate a project-local virtual environment from the repository root (Windows PowerShell: `.venv\Scripts\Activate.ps1`; macOS or Linux: `source .venv/bin/activate`), install the pinned dependencies, and run the checks:

   ```text
   python -m venv .venv
   python -m pip install --requirement requirements-dev.txt
   python scripts/generate_llm_txt.py
   python scripts/validate_skills.py
   python -m unittest discover -s scripts -p "test_*.py"
   ```

   The generator uses only the Python standard library. The validator and tests use the CommonMark parser pinned with its URL helper in `requirements-dev.txt`. Commit both your skill changes and the regenerated `llm.txt` when submitting a normal pull request, or let the push workflow update the index.
5. Open a pull request that explains the problem, the semantics changed, the source or user evidence behind exact values, and the checks you ran. Report checks you did not run.

Do not change numbers merely because a new number looks cleaner. If a threshold or color changes, update its rationale, the affected checklists and any sibling skill that references it. Do not bulk-rewrite untouched prose while editing one rule.

## Generated index and GitHub Actions

`llm.txt` is generated from `skills/**/SKILL.md` frontmatter. Do not edit it by hand.

On a branch push, [.github/workflows/update-llm-txt.yml](.github/workflows/update-llm-txt.yml) checks out the branch, installs `requirements-dev.txt`, runs the script tests, regenerates the index and validates the repository. It commits only a changed `llm.txt` as `github-actions[bot]` with `[skip ci]`. If another commit reaches the branch while the job is running, it fetches the latest tip, resets the disposable checkout, regenerates and validates on that tip, and retries the push up to three times without force-pushing. The push paths-ignore list excludes `llm.txt`-only pushes, so the bot commit does not trigger an endless loop. The workflow requests `contents: write`; repository or organization settings must allow GitHub Actions to write to the branch. If branch protection prevents the bot from committing, regenerate the index locally and include it in the pull request.

The workflow can also be run manually from a branch. The bot's index commit is automation: it is not a review approval and does not replace running the validator locally. A pull request that changes a skill description or adds/removes a skill should normally include the regenerated index; the workflow repairs an out-of-date index after a push but cannot turn an invalid skill into a valid one.

## Review and licensing

- Reviewers check scope, meaning preservation, ownership boundaries, source quality, English clarity and whether the validator's checks are enough for this change. The validator cannot judge design quality or runtime behavior.
- Contributions to this repository are provided under the Apache License 2.0, the same license as the project; see [LICENSE](LICENSE). By contributing, you confirm you have the right to submit the material under that license.
- Third-party assets remain under their own licenses and attribution requirements. Keep the license text and source record with those assets. Attribution does not replace permission.
- Do not include secrets, private credentials, customer data or internal documents in a skill, example or issue.
