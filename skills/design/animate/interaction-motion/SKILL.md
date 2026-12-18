---
name: interaction-motion
description: "Define and review purposeful interaction motion for App and Web, covering feedback, continuity, interruptibility, waiting and route transitions, timing ownership, reduced motion, and safe autoplay; use when specifying, implementing, or auditing animations, transitions, or loading motion."
metadata:
  author: "devcui"
  version: "1.0.0"
---
# Interaction Motion

- **Scope.** Use this skill for App and browser Web/H5 interaction motion: purpose, feedback continuity, interruptibility, waiting and transition behavior, timing ownership, reduced-motion semantics, and autoplay or flashing safeguards.
- **Boundary.** It complements `app-feedback-and-states` (feedback hierarchy, page states, undo), `web-keyboard-focus-and-dialogs` (keyboard paths, focus placement and return, dialogs), and `web-accessibility-and-themes` (contrast, themes, reduced transparency) without duplicating their rules. Gesture recognition, touch feedback, haptics, and sound are owned by `gesture-haptics-and-sound`.

## Purpose before effect

- Use motion for four jobs only: establish spatial or hierarchy continuity (for example, list to detail), show that the system is responding, direct attention to a key state change, and add a small amount of brand character. Delete any effect without a service purpose.
- Motion may explain that an operation was received, keep an object or hierarchy continuous, and signal changed state. It never replaces text, state, or focus feedback, and decorative animation must not delay a task.
- Avoid meaningless bounce on every control, frequent scrolling parallax, long startup animation, auto-carousels that interrupt reading, animation as the only state cue, and fake waiting such as a three-second brand animation.

## Immediate, following, and interruptible interaction

- Press, expand, drag, and close acknowledge immediately. Drag tracking, near-snap cues, release outcome, and unavailable-boundary handling are specified in `gesture-haptics-and-sound`.
- Continuous operations must not be locked by entrance animation. Users can switch to the next action or cancel midway; completion leaves the result visible.
- Keep every effect short, accurate, and interruptible. It must not block the next action; repeated taps or swipes can interrupt or redirect it.
- Preserve spatial and hierarchy continuity. Direction carries meaning: iOS distinguishes hierarchy push from bottom-presented modal; HarmonyOS uses horizontal layer changes, a persistent shared search field for search, vertical movement for new pages or tasks, and fades on wide screens when the action is at the side. Prefer host transitions and spring curves; HarmonyOS guidance avoids a single-frame hard cut.
- Material 3 motion physics favors a spring feel with two presets: Expressive is livelier and bounces, while Standard is more practical and restrains bounce. Record the intended feel, interruptibility, and gesture-following behavior rather than hard-coded values.
- Return motion must align with host back behavior and Android Predictive back previews; gesture mechanics and cancellation are owned by `gesture-haptics-and-sound`.

## Waiting and page transitions

- Waiting feedback must describe actual state. Never use a looping brand animation to hide waiting or fabricate progress; do not pass off loading as a three-second brand animation. Keep loading motion simple and local except for global loading, and in WeChat mini programs at most one loading animation per screen. Skeletons reflect real layout and replace progressively so content does not jump; functional progress needs readable status text, while only purely decorative animation may be unlabeled. Loading-state presentation, determinate versus indeterminate choice, cancellation, and retries belong to `app-feedback-and-states` and `async-state-and-retries`.
- For routes, drawers, popovers, and expand/collapse changes, make origin and current location understandable; focus lands at the correct destination; never obscure an operation or leave the interface unresponsive during a transition. In Web/H5, a client-side route change updates `document.title` and moves focus to the new page's main heading or main-content start with current-page context. Detailed focus entry, trapping, dismissal, and return belong to `web-keyboard-focus-and-dialogs`; a transition must not leave focus invisible, on a covered or inert layer, or hidden behind animation or sticky content.

## Timing and easing ownership

- Reuse the existing design system and platform transitions or spring curves; do not invent durations, curves, or spring parameters. Web defines behavior and purpose only, delegates rhythm and curves to the existing design system, and publishes no millisecond values. App guidance leaves curves and durations to design systems and engineering and asks for qualitative intent such as fast, medium, or slow, interruptible, and gesture-following. Material presets describe feel preferences, not numeric tokens.

## Reduced motion

- Respect the system Reduce Motion setting and Web `prefers-reduced-motion`. Turn off or replace large displacement, parallax, rotation or 3D flips, automatic zoom or rebound, decorative bounce, and autoplaying decorative animation. Essential hierarchy or content changes switch instantly or use a light fade, with information still visible.
- Never cite disabled animation as a reason to drop state feedback. Preserve focus, readable names, and status notifications. Apple notes the setting can reduce automatic and repetitive motion; Xiaomi's large-screen standard also checks color scheme and accessibility settings.
- Respect Reduce Transparency and do not rely on transparent contrast; its visual and theme rules are owned by `web-accessibility-and-themes`.

## Autoplay, pause, and safety

- Avoid rapid flashing, continuous automatic loops, and strong scaling. Necessary animation provides pause or an off switch; games and video follow applicable flash and frame-rate readability requirements; key feedback also has a non-animated alternative. The source rules state no numerical frequency or frame-rate threshold, so do not add one.
- Autoplay, carousels, and animations must be pausable, stoppable, or hideable and respect the reduced-motion preference; flashing content must not cause danger. For nonessential sound controls and audio alternatives, use `gesture-haptics-and-sound`.
- Do not let important tasks auto-dismiss on an unexplained countdown. Where a time limit is necessary, let users extend, pause, or disable it.

## Review, testing, and handoff

- Treat purpose, non-blocking behavior, interruptibility, and reduced-motion usability as acceptance criteria. App review requires pages to remain usable with Reduce Motion and Reduce Transparency and checks whether motion is purposeful, interruptible, and respectful of Reduce Motion. Web review includes reduced motion where supported.
- Save a failing baseline before changes: page or version, OS/browser, viewport/zoom, theme/contrast, font, data, permission, input state, and reproduction steps. Walk core paths and test reduced motion where supported, recording the real environment, steps, and results. Recheck on the same device or viewport and the same theme, font, permission, and data conditions after a fix. List untested, unrechecked, and still-failing items separately, never as passes.
- Use `testing-strategy` for test choice and `ui-evidence-and-recheck` for baseline and recheck evidence. Review and handoff are owned by `app-review-and-handoff` and `web-review-and-handoff`; implementation quality by `code-clarity-and-types`; async lifecycle, retries, and backoff by `async-state-and-retries`.
- Hand off motion intent, transition map, token and spring ownership, reduced-motion behavior, and evidence. State unresolved platform or version assumptions rather than presenting them as verified.

## Related skills

- `app-experience-foundations`: App platform conventions and scope; `app-feedback-and-states`: feedback hierarchy and page states.
- `web-keyboard-focus-and-dialogs`: Web keyboard paths and focus handling; `web-accessibility-and-themes`: accessibility baseline, themes, and contrast.
- `gesture-haptics-and-sound`: standard and custom gestures, gesture feedback, haptics, and sound; `app-layout-and-touch` and `web-responsive-and-input`: target sizes and responsive layout.
- `app-review-and-handoff`, `web-review-and-handoff`, `testing-strategy`, `ui-evidence-and-recheck`: review, testing, and evidence. `code-clarity-and-types`: implementation; `async-state-and-retries`: async task behavior.

## Sources

- [Apple Human Interface Guidelines: Motion](https://developer.apple.com/design/human-interface-guidelines/motion.md) and [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility.md).
- [Material 3: Motion physics system](https://m3.material.io/styles/motion/overview).
- [HarmonyOS General App UX Experience Standard](https://developer.huawei.com/consumer/cn/doc/design-guides/ux-guidelines-general-0000001760708152), V31, updated 2026-10-28.
- [Android Predictive back design](https://developer.android.com/design/ui/mobile/guides/patterns/predictive-back.md.txt).
- [Xiaomi HyperOS large-screen app UX standard](https://dev.mi.com/xiaomihyperos/documentation/detail?pId=2040), updated 2025-07-31.
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) and [ARIA APG: Dialog (Modal) Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/).

Research baseline: 2026-12-18 (Asia/Shanghai). This fragment consolidates App and Web guidance into one motion home; the official references support the named rules, while general design advice is a synthesis and not a claim of verbatim platform law. Web uses WCAG 2.2 AA as its minimum accessibility baseline; this is not legal advice, and higher contractual or regulatory requirements prevail. Platform guidance is a design translation: recheck target OS and browser versions before release. The source rules reproduced here provide no numeric motion-duration, easing-curve, or flashing/frame-rate thresholds; none were added.
