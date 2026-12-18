---
name: gesture-haptics-and-sound
description: "Define and review App and Web gesture behavior, system-gesture conflicts, accessible gesture alternatives, haptic patterns, and sound feedback; use when designing or auditing tap, long-press, swipe, pinch, drag, double-tap, or custom gestures, haptics, audio cues, or related alternatives."
metadata:
  author: "devcui"
  version: "1.0.0"
---
# Gesture, Haptics, and Sound

- **Scope.** Use this skill for App and browser Web/H5 gesture behavior and alternatives, haptic and sound feedback, and gesture accessibility. It keeps platform-specific gestures while consolidating overlapping App and Web rules here.
- **Boundaries.** Touch target dimensions, spacing, hit areas, target-size exceptions, and responsive layout or input adaptation are owned by `app-layout-and-touch` for App and `web-responsive-and-input` for Web/H5; do not restate their thresholds here. Transition motion is owned by `interaction-motion`; visual state styling and feedback hierarchy by `app-feedback-and-states`; keyboard focus details by `web-keyboard-focus-and-dialogs`; theme and contrast by `web-accessibility-and-themes`.

## App standard gestures

| Gesture | User expectation | Design requirement |
|---|---|---|
| Tap | Select or activate a target. | Give pressed feedback on every tap; ordinary buttons respond to one tap and never require a double tap. |
| Long press | Enter multi-select, edit, context menu, or preview. | Give visual or haptic confirmation; do not hide a low-discoverability feature behind long press alone. |
| Swipe | Horizontal paging or scrolling, inline row actions, or edge back. | Do not take over system edge back, bottom swipe-up, or other system gestures. Inline actions are discoverable, undoable, and never the only destructive path. |
| Pinch | Zoom content or images. | Show scale feedback and a reset or fit entry; do not force pinch as global navigation. |
| Drag | Reorder, move, or drag and drop. | Show lift, placeholder, and clear feedback; allow cancellation; cross-screen or cross-window drops state the result at the destination. |
| Double tap | Zoom, like, or another custom meaning. | If it is not a common platform use, provide a single-tap equivalent and first-use hint; distinguish it from a single tap without delaying or causing incorrect actions. |
| Custom gesture | An optional accelerator. | Introduce it only with strong justification for a new feature; make it discoverable, learnable, alternative-equipped, and undoable; avoid multi-finger, knuckle, and other conflict-prone gestures. |

## System conflicts and platform specifics

- System edge zones are muscle memory: iOS right-edge swipe back; Android gesture-navigation bottom swipe-up and side back; HarmonyOS side back. App custom gestures must not seize these zones. Do not design counterintuitive back behavior or block return.
- Android Predictive back previews the destination as a back gesture enters from the edge. Custom transitions must connect naturally to system back; an unfinished gesture may leave the user on the current page and can be cancelled midway. Do not cause an unexpected return animation or an irreversible implicit exit.
- HarmonyOS General App UX Experience Standard V31 reference values: long press about 500 ms (adjustable range about 400-650 ms), custom double-tap interval 70-400 ms, and sliding control height at least 20% of screen height. Recognition follows the host and platform; these are scoped platform references, not universal values.
- New gestures get a brief first-screen animation or text hint, can be replayed in settings, and can be dismissed. Do not make a new feature depend only on a hidden gesture; use a gentle, dismissible contextual hint at the point of use.
- Give every gesture real-time feedback about position, snap, placeability, or unavailability, then show the outcome on completion. During drag, content follows the gesture, approaching a snap point gives a cue, and release makes the result visible. At an unavailable boundary, explain why or rebound; never fail silently.

## Gesture alternatives and inclusive input

- Every App action available only through drag, two-finger rotation, long press, or swipe must provide a button or menu alternative. Screen-reader users must be able to use adjustment buttons, action menus, or custom actions. An alternative is reachable without the gesture, not merely a hidden gesture hint.
- Prefer simple tap and long press for motor accessibility. Avoid requiring rapid repeated dragging, two-finger rotation, precision pinch, or mandatory horizontal swipe; support external keyboards, Voice Control, Switch Control, and Android Switch Access; let users undo mistaken input; reduce steps that require simultaneous action.
- On Web/H5, touch gestures are never the sole path. Dragging needs a button or menu single-pointer alternative; reorder by drag, signature drawing, and swipe-to-delete each need a button or menu alternative. Critical tasks cannot rely only on multi-touch, path drawing, or device motion. WCAG 2.2 AA includes SC 2.5.7 Dragging Movements.
- Never assume touch-only or mouse-only input: hybrid devices may combine a touchscreen, external and on-screen keyboards, mouse, and voice control. Clickable controls must be keyboard-focusable, hover effects need a focus equivalent, and touch needs explicit pressed and error feedback. Core tasks remain keyboard-operable under the owner `web-keyboard-focus-and-dialogs`; gestures must not replace that path.

## Haptics

- Use system-provided haptic patterns that match the event's meaning. Keep them short, clear, and causally tied to the action; do not deliver a strong vibration for every frequent action.
- Use haptics where appropriate for toggle success, reaching a snap point, long-pressing to edit, or an error alert, preferably synchronized with the visual change. Users can turn haptics off in settings without losing any task path.

## Sound

- Treat sound as a supplement, never the only feedback. Respect silent mode, volume, and Do Not Disturb settings; games and media need independent volume controls. Prompt tones are short, distinguishable, and must not mask critical speech. Provide captions, text, or haptic alternatives for hard-of-hearing users.
- For App video and speech, provide captions or transcripts. Pair audio alerts with visual or haptic feedback; allow pause, progress control, and independent volume; never assume users can hear or distinguish tones.
- Nonessential sound must be pausable, stoppable, or hideable; autoplaying audio is not exempt. Visual autoplay, carousel, and flashing safeguards are owned by `interaction-motion`.

## Review, testing, and handoff

- Review standard gestures against their platform expectations and custom gestures against conflict, discoverability, hint replay and dismissal, real-time feedback, cancellation, outcome, and a working non-gesture alternative. App review requires custom gestures to have hints, alternatives, and cancellation and not conflict with system gestures. Test system back and edge interactions at the reserved zones.
- Check alternative paths with the input modes in scope: system screen reader, external keyboard, switch access, or voice control, as applicable, not only direct touch. Use target hardware when available, since gesture recognition follows the host or platform.
- Follow `testing-strategy` for test design and `ui-evidence-and-recheck` for evidence. Record the target OS/browser, device and input hardware, relevant gesture and accessibility settings, steps, and observed outcomes; capture a baseline before changes and recheck the same conditions afterward. Keep unverified assumptions explicit.
- Hand off the gesture map, platform system-gesture reservations, alternative controls, hint behavior, haptic events and their system owner, sound cues and volume behavior, opt-out settings, and test coverage. Implement with `code-clarity-and-types`; review through `app-review-and-handoff` and `web-review-and-handoff`.

## Related skills

- `app-experience-foundations`: App platform conventions and scope; `app-feedback-and-states`: pressed, error, and feedback behavior.
- `interaction-motion`: transitions, continuity, interruptibility, and reduced-motion behavior.
- `app-layout-and-touch`: App target sizes and touch layout; `web-responsive-and-input`: Web/H5 targets, touch layout, and input adaptation.
- `web-keyboard-focus-and-dialogs`: keyboard paths and focus; `web-accessibility-and-themes`: WCAG baseline, contrast, and themes.
- `testing-strategy`, `ui-evidence-and-recheck`, `app-review-and-handoff`, `web-review-and-handoff`: verification, evidence, and review.

## Sources

- [Apple Human Interface Guidelines: Gestures](https://developer.apple.com/design/human-interface-guidelines/gestures.md), [Playing haptics](https://developer.apple.com/design/human-interface-guidelines/playing-haptics.md), [Playing audio](https://developer.apple.com/design/human-interface-guidelines/playing-audio.md), and [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility.md).
- [Material 3: Gestures](https://m3.material.io/foundations/interaction/gestures).
- [Android Predictive back design](https://developer.android.com/design/ui/mobile/guides/patterns/predictive-back.md.txt).
- [HarmonyOS General App UX Experience Standard](https://developer.huawei.com/consumer/cn/doc/design-guides/ux-guidelines-general-0000001760708152), V31, updated 2026-10-28.
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) for the Web accessibility baseline and SC 2.5.7.

Research baseline: 2026-12-18 (Asia/Shanghai). This fragment consolidates the App gesture, haptic, and sound guidance with the Web touch-gesture and alternative-input requirements; the listed official pages support the attributed rules. Platform measurements are reference values and a design translation, not a substitute for current host or platform documentation. WCAG 2.2 is a technical baseline, not legal advice; higher contractual or regulatory requirements prevail. Synthesis and workflow guidance are design guidance, not a claim that every sentence is verbatim platform law.
