---
name: testing-strategy
description: "Use when choosing, running, or reviewing tests, builds, type checks, or validation after code changes to select the least costly effective layer, set the validation cadence, handle regression automation and real external calls, and report actual outcomes."
metadata:
  author: "devcui"
  version: "1.0.1"
---
# Testing Strategy

Validate the accepted change with the repository's existing checks, then report only what was actually observed.

## Inputs and outputs
- Inputs: accepted acceptance items and design handoff, changed code, repository-defined validation commands, and relevant review findings.
- Outputs: every check actually run and its outcome, each acceptance item's pass, fail, or not-run status, the owner for failed constraints, and the UI evidence package when UI work applies.

## Validation cadence
- Run relevant comprehensive tests, builds, and type checks at least once at the end of the whole task.
- Also run targeted checks to diagnose a concrete failure or recheck an accepted fix.
- Do not repeat the full suite after every small edit when the user requested one final validation.
- Intersperse only limited checks needed to diagnose concrete failures; reserve comprehensive validation and its iterative fix-and-retest cycle for the final stage.
- Treat a targeted regression check for a fixed defect as part of the fix, not a wasteful repeated full run.
- Record which checks ran, their results, and which checks did not run.

## Choose the effective layer
- Respect the repository's testing strategy and existing test suite. Read its configured commands before inventing new ones.
- Prefer the least costly layer that actually detects the risk:
  - pure calculations and stable data transformations: unit tests;
  - workflows, contracts, and multi-step behavior: integration, end-to-end, or smoke tests;
  - visual and accessibility findings: the actual rendered state and, where possible, real assistive technology.
- Do not add tests by default for every small change, and never add tests only to raise coverage numbers. Add the minimum coverage needed for the requested change.

## Regression protection
- A fixed critical defect or stable business rule must leave at least one appropriate automated regression check when practical:
  - pure logic: unit test;
  - API contract or flow: integration or end-to-end test;
  - visual regression: stable screenshot, computed-style, or contrast checks when feasible.
- If automation is impractical (for example, some real-device or screen-reader checks), record the manual procedure, actual environment, and observed evidence, and state that automation is not provided.
- Do not present a unit test as coverage for rendered accessibility.

## Real calls and doubles
- Avoid mocks when real calls are practical within the user's budget. For real external calls, use isolated test accounts and data, set explicit cost limits, and clean up afterward.
- Never let a mock serve as proof of an external integration. Use deterministic doubles only to isolate an explicit boundary while testing real core logic through its real interface.

## Validation after code changes
- After code changes, run relevant tests or validation commands whenever the project defines them.
- For UI work, cover the affected states and at least the target viewport, theme, and font settings from the design handoff.
- For behavior changes, reconnect the acceptance item to an observed result.
- Where relevant, test the acceptance terms from loaded skills: state transitions and retry budgets; keyboard and screen-reader behavior; dark, high-contrast, and reduced-transparency states; input preservation; permission-denied alternatives; and error recovery.

## Reporting and failure routing
- Report every command or check actually run and its outcome, plus checks that were not run. A skipped, unverified, or impossible check is reported as such and is never passed. A not-run check or insufficient evidence does not count as passing.
- Return failures to the skill that owns the constraint: code and error-handling issues to `code-clarity-and-types`, `error-handling-and-diagnostics`, or `code-change-practices`; async state to `async-state-and-retries`; visual issues to the matching visual design or review skill; factual disputes to `evidence-and-troubleshooting`.
- Follow `delivery-and-review-workflow` for the change, fix, and review flow. After a fix, recheck only the affected items.

## Related skills
- `delivery-and-review-workflow` - change, review, and fix flow.
- `ui-evidence-and-recheck` - UI baseline capture, evidence, and same-condition recheck.
- `text-encoding-safety` - safe encoding-preserving edits and verification.
- `evidence-and-troubleshooting` - current-evidence discipline and fact disputes.
- `async-state-and-retries`, `code-clarity-and-types`, `error-handling-and-diagnostics`, `code-change-practices` - owning constraints and fixes.
- `tob-visual-review`, `toc-visual-review` - visual review references; select the matching UI design or motion skill when the finding belongs there.
- `constraint-driven-development` - project-chosen gates and guards against skipped checks or weakened thresholds.
- `observability-and-instrumentation` - verifying production telemetry and alerts rather than assuming they work.
- `shipping-and-launch` - using test outcomes as part of a launch gate without adding tests for coverage's sake.
