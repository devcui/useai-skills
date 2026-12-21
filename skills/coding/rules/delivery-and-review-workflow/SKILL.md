---
name: delivery-and-review-workflow
description: "Use for multi-step repository work: scoping, comparing accepted contracts with agent or reviewer proposals, one-pass delivery, ownership boundaries, execution discipline, subagent integration, review-to-fix-to-recheck loops, blockers, commit rules, and diffs; covers repository and AGENTS.md inspection, user-owned decisions, evidence boundaries, and uncommitted changes."
metadata:
  author: "devcui"
  version: "1.0.1"
---

# Delivery and Review Workflow

- **Inputs:** the user's goal and constraints; accepted scope or task list; current repository state and relevant review findings.
- **Outputs:** a result completed under the contract, or concrete blockers with evidence; also list unfinished, unverified, and user-decision items.
- **Handoff:** after scoping, hand the work to the relevant design and implementation skills; acceptance claims must cite actual results from `testing-strategy`, `ui-evidence-and-recheck` where UI evidence is involved, and `evidence-and-troubleshooting`. The user's current explicit requirements and accepted scope take precedence over long-term defaults and skill summaries.

## Planning and Repository Workflow

- Keep the big-picture view and avoid getting bogged down in isolated details; outline the overall structure first and gradually fill in the specifics.
- Inspect the repository before editing.
- Read active `AGENTS.md` files before making assumptions.
- Do not revert unrelated changes.
- Prefer `rg` for code search.
- Use non-interactive commands with flags.
- Always use a non-interactive git diff: `git --no-pager diff` or `git diff | cat`.

## Delivery

- Deliver in one pass. No observation period, no temporary compatibility layer, no "clean it up later", and no half-migrated code left behind.
- Stages and commits are execution and rollback units, not phased delivery. Everything in the agreed scope ships in the same release.
- Do not defer work to keep a diff small. Remove the old path in the same change that adds the new one.
- Ownership boundaries are not deferrals. If a surface belongs to another team (for example, the mobile client and its polling), do not modify or delete it. Keep its contract stable and provide the new capability for that team to adopt on its own schedule.

## Execution Discipline

- A user-provided table or checklist, or a remediation scope the user explicitly accepted, is the contract. Enumerate every accepted row, finish every row, and do not stop at a turn or checkpoint boundary.
- Review findings and inspection notes produced by an agent are proposals, not authorization to expand scope. Enter execution only for items in the accepted scope. Missing P0 items that block the agreed outcome must be fixed or escalated; P1/P2 items outside scope are recorded with owner and disposition, not silently treated as mandatory or as completed. The user decides whether to add an item to the contract.
- Do not report progress as a substitute for completion. Do not end a task with a partial status when the user asked for one complete pass.
- Never claim "done" unless every accepted row is either implemented and verified or explicitly waived by the user.
- Do the hard rows in the same pass. Do not do the easy rows first and defer the architecture-heavy rows.
- Do not stop because a subagent returned, a file was edited, or a test passed. Integrate, finish the remaining rows, and only then report.
- When the user says "one pass" or "finish all", continue working through the entire contract; do not ask what to do next, and do not summarize partial progress as closure.
- Do not use "honest reporting of remaining work" as a reason to stop. Honesty is required, but it is not completion.
- A subagent completing a slice is not the parent completing the task. The parent owns the final integration and every unfinished row.
- A concrete external blocker must be stated once and proven. Uncertainty, size, or difficulty is not a blocker and is not permission to stop. Stop for a decision only the user can make (scope expansion, waiver, permission, or product choice), present the evidence and options, and do not discard accepted work. Do not ask "what next" merely because work remains.
- If the same request is repeated, treat it as evidence that the previous response failed to complete the work, not as a request for another explanation.
- When the user requires multi-person review for every issue, arrange multiple independent agents to review each issue individually; a single agent's conclusion cannot replace the required reviews.
- Follow the order specified by the user: review first, then test, then commit. Do not commit before the review is complete.
- If you discover that a review step required by the user was missed, stop and complete it first and explain; do not commit first and then end with an "honest report".

## Review-to-Fix Loop

- Triage review findings with the user before treating them as work. Record accepted items by a stable finding ID; record rejected or deferred items with the user's disposition.
- For accepted UI or visual findings, capture a baseline before changing anything: the actual page or app version, device/browser and viewport or zoom, theme and font settings, data/permission/input state, and the failing step. `ui-evidence-and-recheck` defines the evidence format for both baseline and recheck.
- Carry each finding ID into the change that addresses it. After the change, rerun the same conditions and compare against the baseline; reopen the item if it still fails. Targeted rechecks of fixed defects are required and are not wasteful repeated full-suite runs.
- Record actual pass, fail, and not-run outcomes. Do not mark a finding verified from a design mock, an old screenshot, or a code inspection when the claim is about rendered or interactive behavior.

## Commits

- Prefer `git merge` over `git squash` whenever possible, unless the user explicitly asks for squash.
- Uncommitted changes are the user's review state; they read the diff before deciding what to commit.
- Keep changes uncommitted until asked, so the diff stays clean and reviewable.

## Related skills

- `code-change-practices` - implementation planning, dependencies, documentation, and repository conventions.
- `testing-strategy` - validation layers, final validation cadence, and honest reporting of actual outcomes.
- `ui-evidence-and-recheck` - UI baselines, current-build evidence, and same-condition rechecks.
- `evidence-and-troubleshooting` - verified findings, evidence discipline, and external-resource diagnosis.
- `web-task-flows-and-states`, `web-tables-and-filters`, `web-forms-and-recovery`, `web-keyboard-focus-and-dialogs`, `web-accessibility-and-themes`, `web-responsive-and-input`, `web-permissions-and-trust` - Web behavior rules for the accepted surface.
- `app-experience-foundations`, `app-layout-and-touch`, `app-visual-roles-and-icons`, `app-forms-and-validation`, `app-feedback-and-states`, `app-privacy-and-accessibility`, `app-platform-adaptation` - App behavior rules for the accepted surface.
- `web-review-and-handoff`, `app-review-and-handoff` - domain review, severity triage, evidence handoff, and source records for Web and App experiences.
- `interaction-motion`, `gesture-haptics-and-sound` - motion, gesture, haptic, and sound behavior when those surfaces are in scope.
- `tob-visual-review`, `toc-visual-review` - visual review references for the selected visual direction.
- `codebase-design` - module-interface design when a scoped change reshapes a seam.
- `constraint-driven-development` - project-owned quality gates that review and delivery enforce.
- `minimal-complete-change` - keeping the change minimal without shrinking the accepted scope.
- `ci-cd-and-automation` - pipeline checks and safe feedback after failed automated gates.
- `observability-and-instrumentation` - production signals and runbooks needed by a scoped change.
- `deprecation-and-migration` - replacing independent consumers or data shapes through an accepted migration plan.
- `shipping-and-launch` - launch, rollout, and rollback gates when the accepted scope reaches production.
