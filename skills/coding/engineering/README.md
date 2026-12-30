<!-- Generated directory index: edit the root README.md and run `npm run generate`. -->

# skills/coding/engineering

This is a generated navigation index for the guides under this directory. The canonical catalog is the root [README.md](../../../README.md); update that catalog and run `npm run generate` instead of editing this file.

Guides in this directory tree: 7.

## Engineering workflow skills

Architecture, quality constraints, scoped changes, CI/CD, observability, migration, and launch planning. These seven skills adapt selected MIT-licensed guidance from Matt Pocock's mattpocock/skills, Addy Osmani's addyosmani/agent-skills, and DietrichGebert's ponytail. They add architecture design, executable quality constraints, anti-overengineering decisions, CI/CD, production observability, migration, and launch planning without replacing USEAI's existing owners for scoped delivery, code quality, testing, diagnostics, and review. Each directory has its own SOURCE.md; licensing and local changes are recorded in THIRD_PARTY_NOTICES.md.

| Skill | What it covers |
| --- | --- |
| [`codebase-design`](codebase-design/SKILL.md) | Deep-module design vocabulary, placement of seams and adapters, dependency categories, test surfaces, and optional alternative-interface comparison; adapted from mattpocock/skills. |
| [`constraint-driven-development`](constraint-driven-development/SKILL.md) | Project-owned quality constraints, executable checks placed by cost, optional ratchets, and detection of weakened thresholds, skipped checks, or stripped assertions; adapted from addyosmani/agent-skills. |
| [`minimal-complete-change`](minimal-complete-change/SKILL.md) | Anti-overengineering decision ladder, reuse before addition, smallest complete change, required safeguards, and lightweight checks for non-trivial logic; adapted and locally renamed from DietrichGebert/ponytail. |
| [`ci-cd-and-automation`](ci-cd-and-automation/SKILL.md) | Selectable pipeline gates, GitHub Actions examples, safe CI-failure feedback, environments, secrets, caching, and team-chosen merge protections; adapted from addyosmani/agent-skills. |
| [`observability-and-instrumentation`](observability-and-instrumentation/SKILL.md) | On-call questions, structured logs, correlation and entry-point fields, RED/USE metrics, traces, symptom alerts, runbooks, and telemetry verification; adapted from addyosmani/agent-skills. |
| [`deprecation-and-migration`](deprecation-and-migration/SKILL.md) | Maintenance versus removal decisions, advisory and compulsory deprecation, incremental consumer migration, database expand/contract, and old-path removal under USEAI scope rules; adapted from addyosmani/agent-skills. |
| [`shipping-and-launch`](shipping-and-launch/SKILL.md) | Pre-launch checks, feature flags, staged rollout, example decision thresholds, monitoring, post-launch verification, and rollback or recovery plans; adapted from addyosmani/agent-skills. |
