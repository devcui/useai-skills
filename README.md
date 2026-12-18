# USEAI Skills

USEAI is a reusable library of English-language skills for AI agents. It covers interface design and review for enterprise web apps, consumer mobile apps, browser experiences, motion and gesture, Adobe Spectrum 2 (visual foundations, composition, component choice, content, React Spectrum 2, Spectrum Web Components Gen 2, and React Aria), plus the engineering rules that carry a change from planning through verification and delivery.

A skill is a short Markdown instruction set with a clear trigger and a narrow responsibility. The library is not a prompt for loading everything at once: choose the skills that match the task, read their `SKILL.md` files, and apply only the guidance that belongs to the current job. No runtime or plugin is required.

## Install

The library is published on GitHub Packages as `@devcui/useai-skills`. Add the scoped registry to the project's `.npmrc`:

```ini
@devcui:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

Set `NODE_AUTH_TOKEN` to a GitHub token with `read:packages`. Then add the package to the project where your agent works and use the Vercel Labs [skills CLI](https://github.com/vercel-labs/skills) to link the bundled skills into the agent directories it supports:

```bash
npm install --save-dev @devcui/useai-skills
npx skills sync --dry-run -y
npx skills sync
```

The package ships the flat payload under `dist/skills/<name>/`; `skills sync` finds all 45 skills there and installs from `node_modules/@devcui/useai-skills`. Stable releases are published to GitHub Packages under the default `latest` tag. Nightly prereleases are available with `@devcui/useai-skills@nightly`. If you only want to read the guidance, no installation is required: use the repository files as described in [Use the library](#use-the-library) below.

The skills CLI does not accept `dsh` as an `--agent` value, but DeepSeek Harness reads the shared `.agents/skills/` directory at the project root. To place plain skill directories there instead of links, run `npx skills sync --copy -y`.

## Use the library

1. Describe the task and the outcome you want.
2. Point your agent at the relevant skills. For browsing, use [llm.txt](llm.txt); it lists every skill with a one-line description and its source path.
3. Ask the agent to read only the selected `SKILL.md` files before it starts. If a rule says the work belongs to another skill, load that skill next instead of inventing an answer.

Start with the smallest set of skills that covers the job. For a question or a review, do not force an implementation workflow; for a code or file change, add the relevant delivery and testing skills.

## Choose by task

| Task | Start with | Add when needed |
|---|---|---|
| Scope a multi-step repository change, run a review-to-fix loop, or decide what is ready to deliver | `delivery-and-review-workflow` | `code-change-practices`, `testing-strategy`, `ui-evidence-and-recheck` |
| Implement or review application code | `code-clarity-and-types` | `error-handling-and-diagnostics`, `code-change-practices`, and the relevant testing skills |
| Handle retries, cancellations, unknown outcomes, polling, or task state | `async-state-and-retries` | `web-task-flows-and-states`, `app-feedback-and-states` |
| Check whether a fact is current or diagnose an API, page, cache, or resource failure | `evidence-and-troubleshooting` | `testing-strategy` |
| Review or tune only the light visual layer of an enterprise PC Web, admin, dashboard, or SaaS interface | `tob-visual-review` | The owning `tob-*` topic skills such as `tob-color-and-brand`, `tob-typography-and-layout`, `tob-surfaces-and-icons`, and `tob-data-viz-and-density`; add `web-*` only when behavior or accessibility is in scope |
| Review or tune only the light brand and visual layer of a consumer mobile App or H5 | `toc-visual-review` | The owning `toc-*` topic skills such as `toc-brand-and-color`, `toc-typography-and-layout`, `toc-shapes-surfaces-icons`, and `toc-data-viz-and-density`; add `app-*` or `web-*` only when behavior or accessibility is in scope |
| Design, implement or review a Web interface that explicitly follows Adobe Spectrum 2 | `spectrum-design-foundations` | `spectrum-s2-composition`, `spectrum-component-guidance`, and `spectrum-content-design`; `react-spectrum-2` for React S2 or `spectrum-web-components` for Web Components Gen 2; `spectrum-visual-review`, task-specific `web-*`, `react-aria-accessibility` for custom React controls, and `interaction-motion` when in scope |
| Write or review voice, tone, errors, onboarding, or inclusive interface copy for a Spectrum surface | `spectrum-content-design` | `spectrum-component-guidance` for component placement and `spectrum-visual-review` for the review gate |
| Implement accessible behavior for custom React controls, with or without Spectrum styling | `react-aria-accessibility` | The relevant `web-*` behavior skills and `testing-strategy`; use `spectrum-design-foundations` and `react-spectrum-2` only when Spectrum 2 was chosen |
| Design or review the complete experience of an enterprise PC Web, admin, dashboard, or SaaS interface | `web-task-flows-and-states` | The task-specific `web-*` skills, plus the light visual layer through `tob-visual-review` and its `tob-*` topics |
| Design or review a complete consumer mobile App | `app-experience-foundations` | The task-specific `app-*` skills, `interaction-motion` or `gesture-haptics-and-sound`, and optional light-brand skills from `toc-brand-and-color` onward |
| Design or review the complete experience of a mobile H5 site or a browser flow used on phones | `web-task-flows-and-states` | The task-specific `web-*` skills, `interaction-motion` or `gesture-haptics-and-sound`, and the light visual layer through `toc-visual-review` and its `toc-*` topics |
| Verify a UI fix or choose the right layer for a regression check | `ui-evidence-and-recheck` | `testing-strategy`, plus the relevant visual or behavior skill |

## Library layout

```text
skills/
  design/
    ui/       34 skills: ToB (5), ToC (5), App (8), Web (8), Spectrum/React Aria (8)
    animate/  2 skills: interaction motion, gesture/haptics/sound
  coding/
    rules/    6 skills: code rules, delivery, async state, evidence
    test/     3 skills: testing, UI evidence, text encoding
```

The `design/ui` branch separates visual standards from behavior and accessibility. ToB and ToC own light visual decisions; App owns native app experience and the dark/high-contrast/reduced-transparency fallback; Web owns browser behavior, keyboard and screen-reader support, responsive behavior, and web review. The eight Spectrum and React Aria skills are opt-in: the Spectrum 2 guidance applies only when the product explicitly adopts Adobe Spectrum 2, the implementation is chosen as React Spectrum 2 or Spectrum Web Components Gen 2, and React Aria is used for custom controls or a project that explicitly selects it. They do not change the default ToB or ToC visual layers. Motion and gesture live in `design/animate` so they can be reused without duplicating them in each visual family.

### ToB visual skills (enterprise PC Web)

| Skill | What it covers |
|---|---|
| [`tob-color-and-brand`](skills/design/ui/tob-color-and-brand/SKILL.md) | Light-only enterprise visual baseline: position, brand and imagery, semantic color roles, pairing and area budgets. |
| [`tob-typography-and-layout`](skills/design/ui/tob-typography-and-layout/SKILL.md) | Light-only enterprise typography and layout: type scale, mixed-script text, spacing, grids and containers. |
| [`tob-surfaces-and-icons`](skills/design/ui/tob-surfaces-and-icons/SKILL.md) | Light-only enterprise surfaces and iconography: radii, borders, elevation, materials and icon rules. |
| [`tob-data-viz-and-density`](skills/design/ui/tob-data-viz-and-density/SKILL.md) | Light-only enterprise charts: axes and marks, legends, semantic colors and the density modes for dense workflows. |
| [`tob-visual-review`](skills/design/ui/tob-visual-review/SKILL.md) | Light-only ToB visual review: rule precedence, conflict handling, caps and the complete visual self-check. |

### ToC visual skills (consumer mobile)

| Skill | What it covers |
|---|---|
| [`toc-brand-and-color`](skills/design/ui/toc-brand-and-color/SKILL.md) | The optional light-theme brand layer for consumer apps and H5: brand, imagery, color roles and balance. |
| [`toc-typography-and-layout`](skills/design/ui/toc-typography-and-layout/SKILL.md) | Light-theme mobile typography: type hierarchy, wrapping and numerals, spacing rhythm, canvas and content width. |
| [`toc-shapes-surfaces-icons`](skills/design/ui/toc-shapes-surfaces-icons/SKILL.md) | Light-theme mobile shapes, surfaces and icons: corner radii, strokes, shadows, materials and icon rules. |
| [`toc-data-viz-and-density`](skills/design/ui/toc-data-viz-and-density/SKILL.md) | Light-theme mobile charts, semantic chart colors and labels, with Standard, Relaxed and Immersive density modes. |
| [`toc-visual-review`](skills/design/ui/toc-visual-review/SKILL.md) | Light-theme ToC visual review: priority, hard visual budgets, self-check and caveats. |

### App experience skills

| Skill | What it covers |
|---|---|
| [`app-experience-foundations`](skills/design/ui/app-experience-foundations/SKILL.md) | Scope and priority, workflow, core platform principles, information architecture and navigation. |
| [`app-layout-and-touch`](skills/design/ui/app-layout-and-touch/SKILL.md) | Safe areas, touch targets, reachability, adaptive layout, large text and input methods. |
| [`app-visual-roles-and-icons`](skills/design/ui/app-visual-roles-and-icons/SKILL.md) | App type and color roles, materials, dark/high-contrast fallback values, icons and brand. |
| [`app-forms-and-validation`](skills/design/ui/app-forms-and-validation/SKILL.md) | Content and voice, data entry, validation timing, errors and recovery. |
| [`app-feedback-and-states`](skills/design/ui/app-feedback-and-states/SKILL.md) | Feedback hierarchy, loading, empty/error states, undo, notifications and system surfaces. |
| [`app-privacy-and-accessibility`](skills/design/ui/app-privacy-and-accessibility/SKILL.md) | Permission and trust design, privacy, screen readers, contrast and motor/cognitive access. |
| [`app-platform-adaptation`](skills/design/ui/app-platform-adaptation/SKILL.md) | Platform differences across iOS/iPadOS, Android, HarmonyOS, One UI, HyperOS and WeChat Mini Programs. |
| [`app-review-and-handoff`](skills/design/ui/app-review-and-handoff/SKILL.md) | Anti-patterns, review gates, P0 checks, release questions and the one-page handoff. |

### Web experience skills

| Skill | What it covers |
|---|---|
| [`web-task-flows-and-states`](skills/design/ui/web-task-flows-and-states/SKILL.md) | Web task constraints, navigation, and the complete set of page states from loading through permission denied. |
| [`web-tables-and-filters`](skills/design/ui/web-tables-and-filters/SKILL.md) | Dense tables, sorting, filtering, pagination, selection and overflow behavior. |
| [`web-forms-and-recovery`](skills/design/ui/web-forms-and-recovery/SKILL.md) | Labels, validation feedback, saving, duplicate submissions and recovery from mistakes. |
| [`web-keyboard-focus-and-dialogs`](skills/design/ui/web-keyboard-focus-and-dialogs/SKILL.md) | Keyboard operation, visible focus, focus trapping and return, modal dialogs, drawers and live feedback. |
| [`web-accessibility-and-themes`](skills/design/ui/web-accessibility-and-themes/SKILL.md) | WCAG 2.2 AA baseline, semantics and ARIA, zoom/reflow, dark, forced-colors and reduced-transparency behavior. |
| [`web-responsive-and-input`](skills/design/ui/web-responsive-and-input/SKILL.md) | Responsive breakpoints and layouts for touch, mouse and hybrid devices. |
| [`web-permissions-and-trust`](skills/design/ui/web-permissions-and-trust/SKILL.md) | Role and browser-capability permissions, safe error copy, user control and trust. |
| [`web-review-and-handoff`](skills/design/ui/web-review-and-handoff/SKILL.md) | Web review flow, P0 checklist, evidence and the one-page handoff. |

### Spectrum and React Aria skills (Adobe UI)

| Skill | What it covers |
|---|---|
| [`spectrum-design-foundations`](skills/design/ui/spectrum-design-foundations/SKILL.md) | Spectrum 2 visual rules: attention hierarchy, color and gray roles, typography, spacing, states, border/rounding/elevation values, and design-data tokens. |
| [`spectrum-s2-composition`](skills/design/ui/spectrum-s2-composition/SKILL.md) | Spectrum 2 composition: app frame, navigation, content areas, containers, component spacing and density, internationalization, icons, illustrations, and brand. |
| [`spectrum-component-guidance`](skills/design/ui/spectrum-component-guidance/SKILL.md) | Spectrum 2 component choice and contracts: actions, collections, navigation, forms, dates, color, overlays, feedback, imagery, and the AI interface family. |
| [`spectrum-content-design`](skills/design/ui/spectrum-content-design/SKILL.md) | Spectrum UX content: voice and tone, grammar and mechanics, error writing, onboarding, readability, inclusive language, link text, and alt text. |
| [`react-spectrum-2`](skills/design/ui/react-spectrum-2/SKILL.md) | React Spectrum 2 implementation: builds, Provider and routing, component families, selection/data/forms contracts, style macro, icons, tests, migration, and AI package. |
| [`spectrum-web-components`](skills/design/ui/spectrum-web-components/SKILL.md) | Spectrum Web Components Gen 2: the `@adobe/spectrum-wc` preview package, per-component imports, theme classes, component map, consumer accessibility attributes, and customization. |
| [`react-aria-accessibility`](skills/design/ui/react-aria-accessibility/SKILL.md) | Accessible behavior with React Aria: component families and hooks, keyboard and focus, forms and validation, overlays, collections, drag and drop, styling, testing, SSR, and internationalization. |
| [`spectrum-visual-review`](skills/design/ui/spectrum-visual-review/SKILL.md) | Evidence-based review for a Spectrum 2 surface (React Spectrum 2 or Web Components Gen 2): severity, visual/composition/component/content checks, acceptance, and handoffs. |

### Motion and gesture skills

| Skill | What it covers |
|---|---|
| [`interaction-motion`](skills/design/animate/interaction-motion/SKILL.md) | Purposeful motion, transitions, interruptibility, reduced-motion behavior and motion checks. |
| [`gesture-haptics-and-sound`](skills/design/animate/gesture-haptics-and-sound/SKILL.md) | Platform gestures, gesture conflicts, haptics and sound with accessible alternatives. |

### Coding rules

| Skill | What it covers |
|---|---|
| [`code-clarity-and-types`](skills/coding/rules/code-clarity-and-types/SKILL.md) | Simplicity, clear interfaces, explicit parameters, strict typing, pure functions and focused comments. |
| [`error-handling-and-diagnostics`](skills/coding/rules/error-handling-and-diagnostics/SKILL.md) | Explicit failures, actionable errors, safe user messages, structured logs and redaction. |
| [`code-change-practices`](skills/coding/rules/code-change-practices/SKILL.md) | Dependencies, documentation, modularity, reuse, minimal change and respected repository conventions. |
| [`delivery-and-review-workflow`](skills/coding/rules/delivery-and-review-workflow/SKILL.md) | Scope, accepted contracts, one-pass delivery, review-to-fix loops, ownership and commit hygiene. |
| [`async-state-and-retries`](skills/coding/rules/async-state-and-retries/SKILL.md) | Truthful progress and task state, idempotent retries, cancellation, polling, ordering and caches. |
| [`evidence-and-troubleshooting`](skills/coding/rules/evidence-and-troubleshooting/SKILL.md) | Current evidence, unverified claims, rendered UI proof and layered diagnosis of failing resources. |

### Testing and verification

| Skill | What it covers |
|---|---|
| [`testing-strategy`](skills/coding/test/testing-strategy/SKILL.md) | Choosing test layers, targeted diagnosis versus final validation, regression protection and reporting. |
| [`ui-evidence-and-recheck`](skills/coding/test/ui-evidence-and-recheck/SKILL.md) | Baseline capture, UI evidence conditions, before/after comparison and same-condition recheck. |
| [`text-encoding-safety`](skills/coding/test/text-encoding-safety/SKILL.md) | Safe edits to non-ASCII files, encoding and line-ending checks, and recovery from garbled text. |

## How skills combine

- For an enterprise admin interface, use the `web-*` skills for behavior, states and accessibility, then add the `tob-*` skills for the light visual layer. Load `web-tables-and-filters`, `web-forms-and-recovery` or `web-keyboard-focus-and-dialogs` only when the page contains those concerns.
- For a Web interface that explicitly uses Adobe Spectrum 2, use `spectrum-design-foundations` for visual rules, `spectrum-s2-composition` for app frame and container decisions, `spectrum-component-guidance` for component choice, and `spectrum-content-design` for wording; implement with `react-spectrum-2` (React S2) or `spectrum-web-components` (Web Components Gen 2). Add `spectrum-visual-review` to review and `react-aria-accessibility` for custom React controls. Do not combine `tob-*` or `toc-*` visual values with Spectrum on the same surface.
- For accessible behavior of custom React controls, start with `react-aria-accessibility`; React Spectrum 2 components already include that behavior, so do not wrap them in a second provider or focus scope. Generic Web requirements remain with the relevant `web-*` skills.
- For a native mobile app, start with `app-experience-foundations`, then load the `app-*` topics the screen needs. Add `toc-brand-and-color` and the other `toc-*` visual skills when a consumer product needs a brand layer; App keeps the final say on dark, high-contrast and reduced-transparency behavior.
- For a mobile H5 experience, use the `web-*` skills for interaction and accessibility and the `toc-*` skills for brand and visual polish. `interaction-motion` and `gesture-haptics-and-sound` cover motion and gesture concerns for either family.
- For implementation work, load the `coding/rules` skills that match the change. For example, an idempotent payment retry uses `async-state-and-retries` and `error-handling-and-diagnostics`; a fix is not finished until `testing-strategy` and, for a UI issue, `ui-evidence-and-recheck` say what evidence is still missing.
- `delivery-and-review-workflow` is the coordination skill for multi-step work: it keeps the accepted scope, review findings and uncommitted changes distinct. It does not replace the specialist skills above.

Each `SKILL.md` names the related skills it expects. When a rule explicitly hands an issue to another skill, follow that handoff rather than copying the rule into a new place.

## Visual role and token handoff

- Every surface has one visual source. The `tob-*` skills own light visual roles and values for enterprise PC Web. The `toc-*` skills own the optional light brand and visual layer for consumer mobile App and H5. The `app-*` skills own native App experience and its shared fallback for dark, high-contrast, and reduced-transparency roles in `app-visual-roles-and-icons`; `web-*` owns complete browser behavior and themes and reuses that shared fallback when no existing design system exists. The Spectrum 2 skills (`spectrum-design-foundations`, `spectrum-s2-composition`, `spectrum-component-guidance`, `spectrum-content-design`, the selected implementation skill `react-spectrum-2` or `spectrum-web-components`, and `spectrum-visual-review`) own the Spectrum layer only for surfaces that explicitly adopt it, and do not combine with `tob-*` or `toc-*` on the same surface; `react-aria-accessibility` supplies accessible behavior for custom React controls and a project that explicitly chooses it, not a competing visual layer. Light brand and dark fallback are not competing brands, and engineering must not infer either one from default component-library values.
- There is one token owner per product. This library defines visual roles, values, and constraints; it does not deliver CSS variables, token JSON, or component specifications. The product names one design-system or visual lead as the sole owner of machine-readable tokens. That owner exports once from the visual source above and records the source skill and section, version or date, derived or overridden items, and contrast acceptance. Engineering, skill authors, and other roles do not issue competing tokens from the same source. If no owner is named, the handoff must say "tokens pending export" and cannot claim visual sign-off.
- Every exported token includes at least the role name, value, allowed background and state, text or graphics use, and source. Brand substitution changes only brand roles; semantic roles keep their meaning. Readability takes priority when decorative choices conflict, and derived values are recalculated before entering the token table. Brand inputs, derivation, and conflict rules remain in each visual family's brand guidance. Default values are team baselines, not platform mandates.

## Assets and provenance

Skills distinguish official platform requirements from team-chosen baselines and show their sources where a rule depends on a standard. Those references are guidance, not a claim of certification.

The six Material Symbols Outlined SVG examples in `skills/design/ui/app-visual-roles-and-icons/assets/open-resources/` are third-party assets under Apache License 2.0. Their source URLs and license are recorded in [`SOURCE.md`](skills/design/ui/app-visual-roles-and-icons/assets/open-resources/SOURCE.md). Proprietary Apple HIG screenshots are not included.

The Spectrum and React Aria skills are original summaries linked to official documentation; no Adobe code or assets are bundled.

## Generate and validate the index

`llm.txt` is generated directly from this README and the skill files; there are no separate metadata files. A skill's `SKILL.md` frontmatter is its metadata: `name`, `description`, and a `metadata` block with `author` and `version`, following the optional metadata map in the [Agent Skills specification](https://agentskills.io/specification). This README's section headings become the index group titles, and every row in the skill tables supplies the skill name, linked path and one-line description. Sections and bullets follow their README order; no numeric order field is written. To add, rename, regroup or retitle a skill, update its skill directory and the matching README section or row. New skills start from the [skill template](templates/SKILL.md). The scripts contain no category list, skill list or rank table.

Use Node.js 22 or newer and run these commands from the repository root:

```text
npm ci
npm run generate
npm run validate
npm test
```

`package.json` pins the JavaScript tooling, and `package-lock.json` locks the dependency tree. The generator reads this README's title, introduction, top-level section headings and skill tables, compares the linked `SKILL.md` files with the actual files under `skills/`, rejects missing, duplicate or mislabeled entries, and rewrites `llm.txt` atomically. Only level-two and level-three headings form groups; quoted examples, headings at other levels, nested tables and other non-catalog content are not treated as catalog entries. Each index group is a README section heading and each bullet shows the skill name, linked path and that row's description. There are no rank numbers or generated-file notes in the index. The validator parses Markdown with `markdown-it` and checks skill frontmatter (including the double-quoted JSON string rules, decoded text for CJK characters, and the required `author` and `version` metadata), directory and skill names, the 500-character description limit, required Related skills sections (a top-level Markdown heading, not text inside code), checked text for CJK characters (not a general language classifier), local links with exact path casing and safe decoded characters, files outside skill directories, required root documents, and that `llm.txt` matches the generated output. The tests cover frontmatter and metadata parsing, README-driven index generation, missing or duplicate catalog rows, atomic index updates, Markdown link parsing, and validator behavior for required documents, metadata errors, related-section headings, CJK escapes and local-link edge cases. The validator does not judge whether guidance is good design or correct code; use review and real testing for that.

`.github/workflows/update-llm-txt.yml` runs on every branch push and can also be started manually. Each run installs Node.js 22 and the locked dependencies with `npm ci`, then runs the script tests, generator and validator. If `llm.txt` changed, it commits only that file back as `github-actions[bot]` with `[skip ci]`; the skip marker prevents the bot commit from starting another workflow run. If the branch advanced while the job ran, it fetches the pushed tip, reinstalls the dependencies with `npm ci`, reruns the script tests, regenerates and validates on that latest commit, then retries the push without force-pushing, for up to three attempts in total. The repository must allow GitHub Actions to write to the branch. The index commit is automation, not a change to your skill rules.

## Releases and package publishing

`npm run build` creates the flat npm payload at `dist/skills/<name>/`; `npm pack --dry-run` shows what will ship. Pushing a `vMAJOR.MINOR.PATCH` tag publishes a stable release, and [.github/workflows/nightly.yml](.github/workflows/nightly.yml) publishes a nightly prerelease every day at 14:00 UTC (22:00 Asia/Shanghai). Both builds run the tests and validator, include a changelog generated from Conventional Commits, publish to GitHub Packages, and attach the tarball and its SHA-256 checksum to a GitHub Release. See [CONTRIBUTING.md](CONTRIBUTING.md) for the tag rules, nightly version format and registry setup.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. It covers scope, English writing requirements, provenance, catalog conventions, local checks, and how the generated index behaves in CI. Node.js 22 or newer is the only runtime needed for the scripts; the Markdown parser is pinned in `package-lock.json`.

## License

The project is licensed under the Apache License 2.0; see [LICENSE](LICENSE). Third-party assets retain their own attribution and license notices.
