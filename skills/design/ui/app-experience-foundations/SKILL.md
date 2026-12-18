---
name: app-experience-foundations
description: "Guide native app experience decisions across iOS, iPadOS, Android, HarmonyOS, and WeChat mini-programs, covering constraints, priorities, workflow, design principles, HIG navigation, information architecture, presentation, and search; use when planning, reviewing, or evaluating App structure and core interaction."
metadata:
  author: "devcui"
  version: "1.0.0"
---

# App experience foundations

## Scope, inputs, and ownership

This is the entry fragment for end-to-end **native App experience design**: user goals, information architecture, key flows, navigation, layout, input, feedback, privacy, accessibility, adaptation, and review. It guides how tasks are completed and how the interface responds across devices, not only how screens look.

- **Use for:** new products from 0 to 1, existing App redesigns, interaction design and walkthroughs, iOS/iPadOS/Android/HarmonyOS adaptation, foldables and large screens, and WeChat mini-program reviews.
- **Inputs:** target platforms and minimum OS versions; user tasks and contexts; devices and input methods; permission and data constraints; existing design system and brand assets; available real test environments.
- **Outputs:** information architecture; key flows and page-state matrix; adaptive and permission strategies; accessibility acceptance criteria; visual fallback and dark/high-contrast/reduced-transparency alternatives; visual and token ownership per [Visual role and token handoff](../../../../README.md#visual-role-and-token-handoff); evidence-based review findings and handoff.
- **Scope:** native App, iPadOS, Android, HarmonyOS, and WeChat mini-program experiences. Full PC Web/H5 experiences belong to `web-task-flows-and-states`, `web-tables-and-filters`, `web-forms-and-recovery`, `web-keyboard-focus-and-dialogs`, `web-accessibility-and-themes`, `web-responsive-and-input`, `web-permissions-and-trust`, and `web-review-and-handoff`.
- **Visual boundary:** `toc-visual-review` may supply an optional light-brand visual layer for consumer products, but light visual direction is not the source for App dark mode, high contrast, or reduced transparency. Native control sizes, touch/pointer targets, and visual semantics remain owned by this App skill set; only `app-visual-roles-and-icons` defines the shared fallback role values.
- **Related skills:** gestures, haptics, and sound belong to `gesture-haptics-and-sound`; transitions and interaction motion belong to `interaction-motion`. For implementation use `code-clarity-and-types`, `error-handling-and-diagnostics`, and `code-change-practices`; for validation use `testing-strategy` and `ui-evidence-and-recheck`.
- **Baseline and provenance:** the research baseline is **2026-12-18 (Asia/Shanghai)**. Platform requirements named as official come from the linked Apple, Google, HarmonyOS, Samsung, Xiaomi, W3C, or WeChat guidance. The priority ladder, workflow, seven iron laws, and other unlabelled operational guidance are the team's synthesis baseline, not platform law. Platform releases change materials, components, and navigation; recheck current official documentation for target OS versions before release. Do not treat old memory as specification.

## 1. Set constraints before drawing interfaces

### Ask eight questions first

1. What is the user's **primary task**, and how are success visibility and success measures defined?
2. What is the situation: one hand, two hands, commuting, weak network, outdoors, exercising, in a vehicle, or multi-window on a large screen?
3. What are the target platforms and minimum OS versions? Which phones, tablets, foldables, and desktop-class windows must be supported?
4. Where does content come from, how long is it, is it real-time or offline, and what does the page show while data is absent or loading fails?
5. Which data is sensitive and which features need system permissions? What remains possible after denial?
6. What **one or two experience traits** should the brand be remembered for? Can they be expressed through typography, tone, motion, and service details rather than a reskin?
7. Which high-frequency product habits must be preserved, and which legacy burdens can be removed?
8. What acceptance can the team perform: real devices, maximum font size, TalkBack/VoiceOver, weak network, and permission denial?

### Resolve conflicts in this order

| Priority | Rule | Decision when rules conflict |
|---|---|---|
| 1 | **Safety, privacy, accessibility, and legal limits** | Never trade these for brand or conversion metrics. Unreadable interfaces, inoperable tasks, or misleading authorization block release. |
| 2 | **User goals and real context** | A shipped feature is not a reachable task. Remove unnecessary steps, jumps, and data collection. |
| 3 | **Platform conventions and current OS expectations** | Follow the platform for high-frequency, system-level interactions. Use a newer design language to improve clarity, not to sacrifice usability for novelty. |
| 4 | **Brand expression and consistency** | Build recognition through color, tone, imagery, micro-interactions, and detail. Do not reinvent back, pull-to-refresh, toggles, and other muscle-memory actions. |
| 5 | **Implementation cost and delivery speed** | Consider this last. Schedule pressure never justifies omitting error states, privacy explanations, or accessibility labels. |

- Platform conventions are not pixel copying: the same task may share structure, but controls, back semantics, and system materials must each feel native. Unify the brand across platforms, not a forced shell.
- The latest OS is not a full-bet target: confirm graceful degradation on the minimum OS and treat new capabilities such as materials or window forms as progressive enhancement.
- Brand is not a reason to replace system gestures. It should make common flows smoother, not teach users how to go back here.
- When evidence cannot decide, mark the claim as an **assumption** and test it with usability research or data. Do not record team preference as a platform rule.

### Recommended workflow and completion gates

| Stage | Required output | Completion gate |
|---|---|---|
| Discovery and definition | User tasks, platform matrix, constraints, success metrics | State clearly who completes what in which context. |
| Information architecture | Content inventory, grouping, naming, hierarchy, deep-link entries | Every object has one clear home. |
| Navigation and flows | Navigation model, critical paths, branches, return rules | Cold start, deep entry, and return after login are all explained. |
| Layout and adaptation | Compact/regular/wide/fold behavior, text enlargement strategy | Phone layout is not simply enlarged for tablets. |
| Content and input | Field inventory, validation timing, error copy, keyboard and pickers | Users type less, can correct mistakes, and do not lose data. |
| States and feedback | For each data page: initial, loading, empty, error, offline, success, permission-denied | There is no blank white screen after loading. |
| Motion, privacy, accessibility | Transition intent, permission matrix, accessibility acceptance items | Critical paths work with screen readers, enlargement, and reduced motion; use `interaction-motion`, `gesture-haptics-and-sound`, and `app-privacy-and-accessibility` for their detailed rules. |
| Prototype review and handoff | Clickable prototype, platform differences, inspection results | Real content and abnormal scenarios are walked through, not only the happy path. |

## 2. Core design principles

### Apple HIG's eight principles (2026 current edition)

Apple's current Design principles reintroduced these eight principles; they replace the older three-item recital.

| Principle | Design action | Review question |
|---|---|---|
| **Purpose** | Give each page one primary goal. Prioritize core content and remove entries and decoration that do not serve it. | What is the most important next step on this screen? Can the user find it within a second? |
| **Agency** | Give control: cancel, undo, adjust settings. Do not force a single scripted path or endless onboarding. | Can users exit, go back, or change a choice? Can mistakes be recovered? |
| **Responsibility** | Be honest, transparent, and privacy-protective. Defaults should favor the user, not exploit cognitive biases. | Do this default and permission request help the user or a growth metric? |
| **Familiarity** | Reuse known concepts and platform patterns, with clear feedback. Innovate only on top of familiarity. | Why not use standard back, search, or close here? |
| **Flexibility** | Adapt to different abilities, contexts, and inputs. Preserve context; allow customization with sensible defaults. | Does the task still work with the other hand, a different font size, or another device? |
| **Simplicity** | Be direct and clear, not empty. Keep necessary information and hierarchy. | Is this step necessary? Can it need less input or fewer jumps? |
| **Craft** | Refine details, edge cases, and states; test prototypes repeatedly and stay current with the platform. | Are slow networks, empty data, long text, and cancelled operations designed too? |
| **Delight** | Create emotional value at human moments through restrained, intentional detail, not piled-on decoration. | Is the experience still complete without motion or illustration? Does the delightful detail ever obstruct the task? |

### Shared multi-system baseline

- **Apple HIG:** people first, with equal emphasis on craft, responsibility, flexibility, and restraint. The official current eight principles above are the baseline.
- **Material Design 3:** accessible structure, color, and flow; clear interaction states; layouts that adapt to the window. **Expressive** typography, shape, and motion communicate hierarchy, but expression must serve understanding.
- **HarmonyOS:** **One, Harmonious, Universe**. Start from human-factors research; draw familiar cues from physical-world light, shadow, materials, and experience. Across devices, maintain **consistency** of elements and interactions plus **difference** for screens, inputs, scenarios, and people.
- **One UI:** task focus, natural interaction, visual comfort, and responsive adaptation. Put information in the upper viewing area and interactions in the lower easy-reach area. On foldables, emphasize continuity, Flex mode zoning of content and controls, and hinge avoidance.
- **WeChat mini-programs:** friendly and courteous, clear and explicit, convenient and elegant, unified and stable. One focus per page; reduce input and accidental taps; make feedback local, light, and timely; use one consistent method through the flow.

### Seven iron laws derived from these principles (team baseline)

1. **One screen, one protagonist:** one primary task or information focus and one primary action.
2. **Every close or back has a result:** back restores the previous place, cancel does not submit, and done gives explicit feedback.
3. **Input survives errors:** validation, retries, and returning to a draft preserve what the user entered.
4. **Do not steal system-level gestures or controls:** edge back, bottom swipe, system notifications, and Control Center take priority.
5. **Give the result before asking for permission:** explain the value first; keep an alternative path after denial.
6. **Color, sound, and motion are never the only channel:** accompany them with text, shape, touch, or an unmistakable state.
7. **Motion is interruptible and waiting is understandable:** do not block, fake progress, or ignore Reduce Motion. Implement motion through `interaction-motion` and haptics/sound through `gesture-haptics-and-sound`.

## 3. Navigate Apple HIG by the question you are answering

Current HIG is organized as **Design fundamentals → Foundations → Patterns → Components → Inputs → Technologies**. Do not start from a component name; look things up in this order.

| Area | Examples | When to use it |
|---|---|---|
| **Design fundamentals** | Getting started, Design principles, platform design pages for iOS, iPadOS, macOS, iPhone Duo, and others | Project framing, cross-platform strategy, principle decisions. |
| **Foundations** | Accessibility, App icons, Branding, Color, Dark Mode, Icons, Images, Inclusion, Layout, Materials, Motion, Privacy, Right-to-left, SF Symbols, Typography, Writing | Global rules and cross-cutting quality. |
| **Patterns** | Charting, Collaboration and sharing, Drag and drop, Entering data, Feedback, File management, Going full screen, Launching, Loading, Managing accounts and notifications, Modality, Multitasking, Offering help, Onboarding, Playing audio/haptics/video, Ratings and reviews, Searching, Settings, Undo and redo, Workouts, and more | Designing user flows. |
| **Components** | Content; Layout and organization; Menus and actions; Navigation and search; Presentation; Selection and input; Status; System experiences | Choosing controls and defining states. |
| **Inputs** | Apple Pencil, Apple Watch Digital Crown, focus and selection, game controls, gestures, keyboards, pointing devices, eyes, and more | Non-touch input, assistive input, or specialized devices. |
| **Technologies** | App Clips, Apple Pay, AR, CarPlay, HealthKit, HomeKit, iCloud, Mac Catalyst, Maps, SharePlay, Sign in with Apple, Siri, VoiceOver, Wallet, and more | Deciding user expectations when integrating system capabilities. |

- Start with **Design fundamentals/Design principles/platform pages** for direction, then **Patterns** for the task, then **Components**, and finally verify horizontally with **Foundations/Accessibility**.
- Current HIG includes **Liquid Glass** and **iPhone Duo**. For new appearances and device windows, consult the latest pages first. Fixed dimensions, shadows, and bottom-bar styling from before 2024 are not eternal rules.
- Official HIG pages are readable as Markdown by adding `.md` to the page URL. Core entries: [HIG home](https://developer.apple.com/design/human-interface-guidelines), [Design fundamentals](https://developer.apple.com/design/human-interface-guidelines/design-fundamentals), [Design principles](https://developer.apple.com/design/human-interface-guidelines/design-principles), and [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility). This library uses the fetched English HIG body; the Chinese localised landing page returned only a page shell and is not its authority.

## 4. Information architecture and navigation

### Information architecture

- Begin with a **content inventory**: objects, attributes, actions, states, ownership, and permissions. Group afterward; do not start from page templates.
- **Prefer flat, but never at clarity's expense.** Top-level entries cover high-frequency goals; details drill down on demand. A wide-screen sidebar generally stays within two levels; use split view or list-detail for deeper structure.
- **One home per object.** Search is a way to arrive, not an exception to ownership. When the same object appears through multiple entries, keep the same title, icon, and state.
- Use users' language rather than organizational structure in navigation names. Do not call one concept three things on different pages. Titles orient; button verbs describe the outcome.
- Put the **3–5 high-frequency goals** in primary navigation. Move low-frequency items, settings, help, and legal terms to secondary areas. Navigation is not a feature list; do not crowd the bottom bar simply so everything is directly reachable.
- For every IA, draw the main path, shortcut paths (search, notifications, deep links, widgets), and exceptional paths (signed out, insufficient permission, empty data, deleted old object).

### Choose a navigation model

| Model | Suitable for | Not suitable / cautions |
|---|---|---|
| **Bottom tab bar / navigation bar** | A few equal, high-frequency top-level areas; preserve each tab's browsing position. | Not action buttons, scroll-away temporary entries, or many levels. Apple: a tab is navigation, not an action; if content is unavailable, explain instead of silently disabling or hiding the tab. iOS 26 styling may float or compact and adapt to wide screens. Material 3: 3–5 peer destinations. |
| **Sidebar / navigation rail** | Landscape tablets, desktop windows, unfolded foldables; richer top-level structure. | Apple may adapt a tab bar into a sidebar on wide screens; hierarchy is usually two levels or fewer. Current Material 3 guidance uses an **expanded navigation rail** instead of a navigation drawer on large screens for 3–7 destinations; the older standard drawer applies to expanded windows. |
| **Hierarchical list → detail** | Content that can be categorized, informational apps, continuous browsing. | Give every level a clear title, restore scroll position and selection, and avoid meaningless nested layers. |
| **Split view / multiple columns** | iPadOS and Android large screens with list and detail side by side, optionally a third column. | Keep the current selection consistent across columns. Empty selection shows guidance, not blank space. A small window degrades to a returnable single column. |
| **Modal / sheet / dialog** | A self-contained task, a choice that must be made now, or a critical reminder. | Do not use modals as a second complete app navigation. See presentation below. |
| **Search-first** | Huge content where finding a specific object matters more than browsing. | Search cannot be the sole entry. Keep categories, recent items, zero-result recovery, and correction paths. |

- **iPadOS:** do not enlarge a phone on a large screen. Use sidebars, split views, popovers, and toolbars together with keyboard, trackpad, Apple Pencil, and voice input. Minimize modal or full-screen overlays that obstruct content.
- **Android:** small screens commonly use bottom navigation; large and unfolded screens use a navigation rail, expanded rail, or drawer. A single top-priority action may use a FAB, labelled only when extended. Secondary or low-frequency actions go in the top app bar, overflow, or context menus. Phone bottom navigation usually has no more than five items, but those items should not all move to the bottom on wide screens.
- **Across platforms:** keep top-level entry meaning consistent while placing it per platform convention. Do not merely rename iOS controls to Material components while retaining an iOS centered title, back chevron, and bottom-bar layout.

### Back, cancel, close, done, and edge cases

- **Back** follows the hierarchy the user came through and restores scroll position, selection, and filters. System back and edge back must always work. The HarmonyOS experience standard requires system back on all screens; except for top-level pages, full-screen pages also need a back, close, or cancel button, subject to exceptions such as immersive full-screen content and round wearables.
- **Cancel** abandons the current task without saving; when editing existing content, state whether the original remains. **Close** dismisses the current container and returns to the previous place. **Done** submits and finishes. Do not offer Done, Cancel, and Back as three overlapping exits. Apple recommends pairing Cancel with Done or Back in a sheet; avoid all three together.
- **Modal stacks:** show only one modal layer at a time, except system overlays such as alerts. Avoid modal-over-modal. Prefer full-screen for long or complex editing over a tiny sheet.
- **Unsaved content:** confirm before back or swipe dismissal only when meaningful content could actually be lost. Do not confirm every return.
- **Entry from another level:** after arriving from a notification, widget, Shortcut, or deep link, back should reach a sensible parent. If no parent exists, construct an understandable parent or return to the matching top-level page; never leave a dead end or empty stack.
- **Cold-start deep links:** launch directly at the target and still allow return to the main interface. If sign-in is needed, explain why first and restore the original target after sign-in, not the home page.
- **State restoration:** after backgrounding, a call, rotation, fold/unfold, or process kill, save task progress, input drafts, and media progress. At minimum, do not send the user back to the start.
- **Avoid system-gesture conflicts:** do not rely on screen edges, bottom swipe, three-or-more-finger gestures, knuckle gestures, or anything that may conflict with system actions. A custom back control never replaces system back.

### Choose the presentation surface

| Presentation | Use when | Avoid when | Platform notes |
|---|---|---|---|
| **Push** | Drilling down a hierarchy, viewing an object, continuing exploration. | Standalone editing or forced decisions. | iOS pushes from the leading/trailing direction with back. Android uses predictive back so users can preview the destination. |
| **Sheet / bottom sheet** | A small task or set of options strongly related to current context. | Long or complex flows, or immersive independent tasks. | An iOS modal sheet can be swiped down; a non-modal sheet keeps context. Material 3 uses bottom sheets in compact windows; large screens consider a side sheet or dialog. |
| **Full-screen modal** | Immersive media, multi-step editing, camera/creation, or other independent tasks. | Confirming one thing or interrupting browsing. | Provide an obvious exit. Be careful using modal as ordinary navigation on iOS. |
| **Alert / dialog** | Critical information the user must know and act on now; destructive confirmation. | Routine success, undoable actions, marketing, startup pop-ups, or non-actionable information. | Apple: the title says what happened, optional descriptive text, no more than three buttons, outcome-oriented verbs instead of vague OK/Cancel. Prefer undo to an alert for routine reversible actions. |
| **Action sheet / bottom action menu** | Several related actions the user explicitly triggered. | Informing, error messages, or long forms. | Mark destructive actions clearly (at the top on iOS; Cancel at the bottom). Android commonly uses a bottom sheet for this choice. |
| **Popover / context menu** | Transient information, small actions anchored to a source, right-click or long-press menus. | Cascading overlays, warnings, or complex editing that hides the source. | A popover arrow points to its source without covering it. Show one at a time; closing preserves edits already made; keep it close to the trigger. |
| **Onboarding** | Explaining first value, necessary setup, or practicing a new interaction. | Long manuals, repeated forced tutorials, or teaching basic OS operations. | Fast, skippable, and replayable. Prefer contextual tips at the moment of need; keep only what is necessary to start the task in first-run flow. |

- **Do not misuse half-modal sheets:** a swipe-dismissible sheet must really close without data loss. If swipe dismissal is undesirable, such as with unsaved content, provide visible Cancel/Back and a confirmation strategy.
- **Interrupt for loss, not routine results:** Apple's guidance is to interrupt only for critical, actionable matters. Confirm unexpected irreversible loss; expected normal results do not need confirmation.

### Search

- **Entry:** if search is a core task, make it prominent with a dedicated tab or toolbar. Usually keep one clear global search entry; domain-specific search is allowed, but several similar entries should not make users guess. Do not make search reachable only through hidden gestures or voice.
- **Before input:** show recent searches, popular or recommended items, and history. Provide a way to clear or manage history; protect sensitive history.
- **While typing:** show relevant results or suggestions immediately. Tolerate spelling mistakes when results are few; offer scope filters when results are many. Apple's search bar includes a magnifier, clear button, and placeholder hint. A scope bar narrows categories, with a broad default.
- **Results:** state the query and active filters clearly. Distinguish **not yet searched**, **no matches**, and **network or service error**. Zero results must offer spelling correction, relaxed filters, or category browsing as an exit. During loading, keep existing results or show a clear skeleton; never flash to blank white.
- **Keyboard and focus:** opening search focuses the field and raises the right keyboard. Keep the query editable after submission; scrolling results may dismiss the keyboard naturally. Back returns to where search was entered.
- **Material 3:** a search bar expands into a search view. Compact screens may use docked search or full-screen expansion; large screens can keep context in a split layout. Use history, suggestions, and filters to help users locate content.
- **Accounts and sign-in:** when a result requires login, show a visible preview or value first, then ask for sign-in. Afterwards return to the search results without losing the original query.

## Related skills

- **Entry and App family:** `app-experience-foundations` is this entry for scope, priorities, IA, and navigation. Continue with `app-layout-and-touch`, `app-visual-roles-and-icons`, `app-forms-and-validation`, `app-feedback-and-states`, `app-privacy-and-accessibility`, and `app-platform-adaptation`.
- **Review and delivery:** `app-review-and-handoff` covers review, evidence, and source routing. Implement with `code-change-practices`; verify with `testing-strategy` and `ui-evidence-and-recheck`.
- **Motion and input:** `interaction-motion` owns transitions and motion; `gesture-haptics-and-sound` owns gestures, haptics, and sound.
- **Browser H5:** full H5 experience uses `web-task-flows-and-states`, `web-tables-and-filters`, `web-forms-and-recovery`, `web-keyboard-focus-and-dialogs`, `web-accessibility-and-themes`, `web-responsive-and-input`, `web-permissions-and-trust`, and `web-review-and-handoff`.

## Sources and provenance

Official guidance consulted for the research baseline; dates and versions above come from the source verification record.

- Apple: [HIG home](https://developer.apple.com/design/human-interface-guidelines), [Design principles](https://developer.apple.com/design/human-interface-guidelines/design-principles), [Navigation and search](https://developer.apple.com/design/human-interface-guidelines/navigation-and-search), [Presentation](https://developer.apple.com/design/human-interface-guidelines/presentation), [Searching](https://developer.apple.com/design/human-interface-guidelines/searching), [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility).
- Google: [Material 3 navigation bar](https://m3.material.io/components/navigation-bar/overview), [navigation rail](https://m3.material.io/components/navigation-rail/overview), and [navigation drawer](https://m3.material.io/components/navigation-drawer/overview).
- Android: [Layout and navigation patterns](https://developer.android.com/design/ui/mobile/guides/layout-and-content/layout-and-nav-patterns), [Predictive back design](https://developer.android.com/design/ui/mobile/guides/patterns/predictive-back).
- HarmonyOS: [General app UX experience standard, V31, updated 2026-10-28](https://developer.huawei.com/consumer/cn/doc/design-guides/ux-guidelines-general-0000001760708152).
- Samsung: [One UI overview](https://developer.samsung.com/one-ui/index.html); Xiaomi: [Large-screen app UX experience standard, updated 2025-07-31](https://dev.mi.com/xiaomihyperos/documentation/detail?pId=2040).
- Tencent: [WeChat Mini Program Design Guide, updated 2026-04-20](https://developers.weixin.qq.com/miniprogram/design/?lang=en).

The eight principles and named platform principles are official guidance; the workflow, priority ladder, iron laws, heuristics, and synthesis are team baseline. Platform names are trademarks of their owners.
