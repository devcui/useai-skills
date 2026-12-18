---
name: web-keyboard-focus-and-dialogs
description: "Specify or review keyboard reachability, visible and unobscured focus, pointer targets, modal and non-modal overlays, menus, destructive confirmations, and status notifications in Web interfaces; use when checking task completion without a mouse or designing dialogs, drawers, popovers, and feedback."
metadata:
  author: "devcui"
  version: "1.0.0"
---

# Web keyboard, focus, and dialogs

Motion and transitions are intentionally excluded here; use `interaction-motion` for them.

Source markers `[S#]` resolve in `web-review-and-handoff`.

## Keyboard access and visible focus

- Every core task must be startable, continuable, and completable using only a keyboard. There must be no keyboard trap with no exit. [S1; WCAG SC 2.1.1]
- Focus order must follow the visual and reading order, generally DOM order; do not use positive `tabindex` values.
- Non-interactive elements must not take focus; interactive controls use native `button`, `a`, `input`, and similar semantics. [S2]
- Focus must always be visible and unobscured. Never remove focus appearance globally with `outline: none`. [S1; WCAG SC 2.4.7]
- A custom focus indicator needs clear contrast against adjacent colors and must work with `:focus-visible` and forced-colors mode.
- Sticky headers, footers, chat bars, and similar layers must not completely cover the focused control; provide scroll padding and scroll the control into view. [S9; WCAG SC 2.4.11]
- If single-character shortcuts exist, make them switchable off, remappable, or active only while a specific control has focus. [S1]
- Never make a critical task depend solely on multi-finger gestures, path drawing, or device motion. [S1; WCAG SC 2.5.7]
- Dragging must have a single-pointer alternative such as a button or menu. [S1; WCAG SC 2.5.7]
- Pointer targets must be at least 24x24 CSS px and must honor the WCAG exceptions for equivalent controls, inline text, spacing, and similar cases. [S8; WCAG SC 2.5.8]
- For frequent actions or primary actions in touch-oriented H5, larger targets with clear spacing are recommended. That recommendation is design guidance, not a WCAG numeric requirement. [S8]
- Content that appears on hover or focus, such as a menu, tooltip, or popover, must remain available when the pointer moves onto it and must be dismissible with Escape. [S1]
- Such content must stay visible without moving the pointer or focus until the user dismisses it. It must never hold the only copy of essential explanation. [S1]

## Dialogs, drawers, popovers, and menus

- Prefer inline expansion, a side panel, or a separate route.
- Use a modal dialog only when the user must act immediately and cannot safely continue in the current context.
- Use `role="dialog"`, `aria-modal="true"`, and an accessible name only when the modal truly blocks background interaction and visually covers or dims the background. A half-modal misleads screen-reader users. [S3; APG Dialog (Modal) Pattern]
- When a modal opens, move focus inside it, usually to its title when content is long or to the first suitable control. [S3]
- Tab and Shift+Tab must cycle within the dialog. Escape closes it, unless unsaved data would be lost, in which case first present an explicit save or discard confirmation. [S3]
- The dialog needs a visible Close or Cancel button. [S3]
- On close, return focus to the trigger. If the trigger no longer exists, move focus to the logically next position in the same task. Do not drop the user at the top of the page.
- Present errors inside the modal according to `web-forms-and-recovery`.
- A non-modal popover or menu must not trap focus. On opening, move focus to a suitable item; Escape closes it and returns focus to the trigger.
- Menus use arrow keys, Enter/Space, and Escape according to the matching ARIA Authoring Practices Guide pattern.
- Do not stack modal layers. If layering is genuinely necessary, each layer must be able to return independently to the one below it.
- A destructive confirmation dialog places default focus on Cancel or the least destructive action. Do not use countdowns, confirmation shaming, or de-emphasized buttons to steer consent.
- Notifications and toasts must not steal focus, and a critical error must never appear only in a toast that disappears automatically.

## Status notifications and light feedback

- Respond immediately after an action. A button may enter a busy state; a long operation may be cancellable or moved to the background.
- Report completion through the page result, a non-blocking status message, or a notification where genuinely needed. Do not lock unrelated work behind a full-screen overlay.
- Use `role="status"` or the appropriate live region for dynamic status messages. Reserve `role="alert"` for severe errors that truly require immediate interruption.
- The message text itself states the result and the next step; it must not depend on an icon or color that vanishes before a toast disappears.
- Loading or saving failures, permission denials, and session expiry each need a persistent, actionable explanation where they occur. Do not auto-dismiss them out of view.

## Related skills

- `web-task-flows-and-states` is the Web family entry for full task flows and page states; `web-review-and-handoff` owns the `[S#]` source table and review route.
- `web-forms-and-recovery` covers form errors, error-summary focus, and unsaved-change dialogs; `web-accessibility-and-themes` covers ARIA semantics, non-color cues, readable states, and forced colors; `web-responsive-and-input` covers target sizing and hybrid input.
- `interaction-motion` owns motion design and transitions; `gesture-haptics-and-sound` covers gesture, haptic, and sound details of touch interactions.
