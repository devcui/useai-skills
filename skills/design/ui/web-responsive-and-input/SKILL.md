---
name: web-responsive-and-input
description: "Design or review responsive Web layouts and touch, mouse, keyboard, and hybrid input behavior, including narrow viewports, viewport and soft-keyboard constraints, target sizes, and gesture alternatives; use when specifying breakpoints, adaptive layouts, or multi-input browser experiences."
metadata:
  author: "devcui"
  version: "1.0.0"
---

# Responsive layouts and input

Source markers `[S#]` resolve in `web-review-and-handoff`.

## Responsive layouts

- Choose breakpoints from when content becomes cramped or needs to wrap, not from device model names.
- Verify at least a narrow phone width of 320 CSS px, the reflow baseline.
- Also verify common laptop and desktop widths such as 1280-1440 CSS px, plus a wider desktop.
- A browser can be split to arbitrary widths. Emulating a phone viewport is not the same as testing a real phone.
- Prefer fluid layout using Grid or Flex.
- Constrain content to a readable maximum width.
- Avoid large fixed-pixel-width containers and keep body line length comfortable.
- On narrow viewports, a table may enter an explicit local horizontal-scroll container with its headers, key columns, and scroll cue.
- Alternatively, switch the table to a deliberately designed list or card detail.
- Never accomplish adaptation by shrinking the whole interface or clipping the action column.
- Responsive behavior must not hide permissions. When a sidebar collapses or filters move into a drawer, current criteria, Clear filters, account access, and key actions must remain discoverable.
- On mobile H5, bottom navigation, the soft keyboard, and browser bars consume the viewport.
- In that environment, the submit area must not cover the current field.
- Overlays use sensible viewport units with internal scrolling.
- The focused field must remain visible when the keyboard opens.
- Dialogs must fit narrow or tall viewports without running off-screen or leaving bottom buttons unreachable.
- Prefer `dialog` or an equivalent top-layer mechanism.
- Cap dialog width and height, and let the content area scroll.
- Fixed headers and footers must not cover content, focus, or anchor targets.

## Touch, mouse, and hybrid input

- For primary buttons and links in touch-oriented H5, at least 44x44 CSS px with adequate spacing is recommended. [S8]
- Regardless of input method, the 24x24 CSS px minimum target requirement and its normative exceptions still apply. [S8; WCAG SC 2.5.8]
- See `web-keyboard-focus-and-dialogs` for the pointer-target baseline and its exceptions.
- Never assume touch-only or mouse-only use. A laptop touchscreen, external keyboard, on-screen keyboard, mouse, and voice control may coexist.
- Every clickable control must be keyboard-focusable.
- Hover effects must have a focus equivalent.
- Touch input also needs clear pressed and error feedback.
- A touch gesture must never be the only path.
- Drag-to-reorder, signature drawing, and swipe-to-delete all need a button or menu alternative. [S1; WCAG SC 2.5.7]

## Related skills

- `web-task-flows-and-states` is the Web family entry for task scope and page-state coverage; `web-review-and-handoff` owns the `[S#]` source table and review route.
- `web-keyboard-focus-and-dialogs` holds the pointer-target baseline and its exceptions and covers keyboard focus and overlays; `web-accessibility-and-themes` covers zoom, reflow, and non-color cues; `web-tables-and-filters` covers table overflow and filter state.
- `interaction-motion` owns motion and transitions; `gesture-haptics-and-sound` covers gesture, haptic, and sound details where touch input needs more than an alternative control.
