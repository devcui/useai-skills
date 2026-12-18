---
name: ui-evidence-and-recheck
description: "Use when capturing UI evidence or rechecking an accepted interface review finding to record a reproducible failing baseline, collect current-build evidence suited to the claim, and compare before and after under the same conditions."
metadata:
  author: "devcui"
  version: "1.0.0"
---
# UI Evidence and Baseline Recheck

Show the failing state and its fix with current-build evidence gathered under comparable conditions.

## Capture the failing baseline
- Before modifying an interface for an accepted review finding, capture the failing baseline and attach the finding's ID.
- Record the conditions needed to reproduce the problem:
  - the actual page or app build;
  - OS, device, browser, and version;
  - viewport or zoom;
  - theme as relevant: light, dark, high-contrast, or forced-colors;
  - font scale;
  - input, data, and permission state;
  - locale when relevant;
  - reproduction steps.
- Pair the before and after records under the same finding ID.

## Use claim-appropriate evidence
- Keep the evidence format that supports the specific claim:
  - a current screenshot or recording;
  - live DOM and computed style or contrast results;
  - an accessibility tree;
  - a keyboard sequence;
  - assistive-technology output.
- A design mock or old screenshot may show intent or history, but it cannot prove the current build. Base the finding on the actual current page or app build.

## Recheck after the fix
- After the fix, rerun the same conditions and compare the result with the baseline.
- Keep before and after evidence. Mark the finding passed only when the original failing condition is resolved.
- List anything not rechecked or still failing, and never report an unverified item as passed.
- Treat this as a targeted recheck of the finding, not an automatic full-suite rerun.

## Related skills
- `testing-strategy` - overall validation cadence, test layering, and reporting.
- `evidence-and-troubleshooting` - current-evidence discipline for claims about code, runtime state, and UI.
- Load the matching UI skill for the surface and claim:
  - Web: `web-task-flows-and-states`, `web-tables-and-filters`, `web-forms-and-recovery`, `web-keyboard-focus-and-dialogs`, `web-accessibility-and-themes`, `web-responsive-and-input`, `web-permissions-and-trust`, `web-review-and-handoff`.
  - App: `app-experience-foundations`, `app-layout-and-touch`, `app-visual-roles-and-icons`, `app-forms-and-validation`, `app-feedback-and-states`, `app-privacy-and-accessibility`, `app-platform-adaptation`, `app-review-and-handoff`.
  - Motion and haptics: `interaction-motion`, `gesture-haptics-and-sound`.
  - Visual review: `tob-visual-review`, `toc-visual-review`.
