# Source and adaptation record

- Upstream: https://github.com/addyosmani/agent-skills
- Pinned commit: `6d9652ef3c1d10676d2bd61284e66c86cd3c6b41`
- Upstream version: `0.6.20` (the pinned commit equals the latest published release tag checked at import)
- Upstream path: `skills/shipping-and-launch`
- Author: Addy Osmani
- License: MIT (the upstream `LICENSE` is retained beside this record)
- Import date: 2026-12-21

## Imported content

The import contains the upstream `SKILL.md` and a verbatim copy of the repository-level MIT `LICENSE`.

Omitted from the upstream skill are `references/shared/definition-of-done.md`, `references/shared/security-checklist.md`, `references/shared/performance-checklist.md`, and `references/shared/accessibility-checklist.md`. They duplicate ownership already held by USEAI's delivery, testing, security, error-handling, and web/app design skills; the definition-of-done draft also conflicts with USEAI's risk-based test selection and accepted-scope rules. The main skill now hands those concerns to the local owners instead of shipping competing checklists.

## Local changes

- Rebuilt the frontmatter in USEAI's required format, condensed the description to one sentence, recorded the upstream version and commit in metadata, and added `Related skills`.
- Added a `USEAI boundaries` section: the checklist selects real project gates rather than adding scope; required checks come from `testing-strategy`; owning USEAI design and engineering skills take precedence; commits, pushes, merges, and deploys require the authorized mechanism; thresholds and time windows are upstream examples, not universal rules.
- Changed code-quality, review, documentation, accessibility, and automated-tool checklist items to defer to the accepted contract, repository conventions, and current USEAI owners. In particular, the older WCAG baseline was replaced by the version owned by the applicable web or app skill, and a docs checklist no longer authorizes duplicate docs, ADRs, or changelog entries.
- Made feature flags conditional on project support and risk, reframed rollout thresholds and error-budget ranges as examples, conditioned the final error-budget check on an accepted SLO policy, allowed recovery paths where immediate rollback is impossible, and removed an unconditional `git push` rollback instruction.
- Required checks must pass before a launch is called ready; only non-required or inapplicable items may be recorded as skipped. Reworked the error-reporting examples to avoid raw error messages, raw URLs, user IDs, and payment identifiers, to return fixed safe client messages, and to validate or regenerate correlation IDs instead of echoing untrusted request IDs. The examples use allowlisted fields and redacted diagnostics.
- Replaced the omitted-reference `See Also` section with `Related skills`. The explanatory tables and core technical guidance otherwise remain. All text files use LF line endings.

See the repository-level `THIRD_PARTY_NOTICES.md` for the collection attribution.
