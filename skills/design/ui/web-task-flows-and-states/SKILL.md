---
name: web-task-flows-and-states
description: "Plan or review task flows, information architecture, navigation, and complete page states for PC Web, admin, SaaS, internal tools, and browser H5; use when framing a Web experience or checking that loading, empty, failure, permission, and submission states are all designed."
metadata:
  author: "devcui"
  version: "1.0.0"
---

# Web task flows and states

## Scope and boundary

- Use this skill for PC Web experiences such as enterprise admin consoles, SaaS products, internal tools, and operations or analytics workbenches, plus mobile H5 rendered in a browser. It covers task paths, page states, navigation, and the behavior and accessibility requirements developed across the Web skill set.
- A request for static visual direction or a visual-only review does not need this skill by itself. Use `tob-color-and-brand` and the other ToB visual skills, with `tob-visual-review`, for enterprise PC light-theme direction; use `toc-brand-and-color` and the other ToC visual skills, with `toc-visual-review`, for consumer mobile H5. For a full experience review, the Web skills own behavior and accessibility while the visual skills own visual decisions; combine both into one handoff.
- Native app platforms such as iPadOS, Android, and HarmonyOS, their native controls and platform interactions, and WeChat mini-programs are out of scope. Web behavior inside browser H5 is in scope; consumer light-theme brand direction may come from `toc-brand-and-color` and related ToC visual skills.
- Do not define API retries, backoff, idempotency, or task lifecycle here. Those policies belong to `async-state-and-retries`; this skill decides what users see, when they may act, and how they recover.
- Treat WCAG 2.2 AA as the minimum Web accessibility acceptance baseline. A contract, industry rule, or applicable regulation may require more, in which case the higher requirement wins. WCAG is a standard, not an automatic legal-compliance conclusion. [S1]

Source markers `[S#]` resolve in `web-review-and-handoff`.

## Inputs and outputs

- Collect the user roles, core tasks and their frequency, target browsers and devices, viewports, product and permission constraints, existing design system and approved visual direction, technology stack, and acceptance environment before proposing screens.
- Produce user flows and information architecture, a page-state matrix, navigation and URL behavior, browser-capability and permission behavior, exception-recovery paths, and executable acceptance items. The other Web skills in this set cover tables and filters, forms, keyboard and dialogs, accessibility and themes, responsive input, permissions, and review.

## 1. Set task constraints and priorities

Answer these questions before drawing pages or writing acceptance items:

1. Who performs the primary task, in which situation, and how often? What can each role view and change?
2. Where does the task start, what does success look like, and which outcome counts as partial success?
3. Where does data come from, and is it paginated, live, or permission-dependent? What is shown during first load, after a refresh failure, and without permission?
4. Which browsers and minimum viewport matter? Which of responsive layout, touch, keyboard, screen reader, zoom, dark theme, and high contrast are required?
5. Which actions are irreversible, cost money, or affect other people? Can they be previewed, confirmed, undone, or recovered before execution?
6. Under slow or lost network, session expiry, repeated clicks, or concurrent editing, how are entered content and working context preserved?
7. What can the team use for acceptance: a physical keyboard, at least one target screen-reader combination, target browser versions, accounts with different permissions, and a way to inject failures?

Apply this priority order from highest to lowest:

1. Accessibility, safety, and legal obligations.
2. Completion and recovery of the core task.
3. Consistency and learnability.
4. Efficiency for high-frequency tasks.
5. Brand and decoration.

When a visual proposal conflicts with a behavioral one, preserve the higher-priority concern and revise the proposal at the skill layer that owns it.

## 2. Information architecture and navigation

- Give each task one clear primary entry and home. Use users' language for navigation labels, and validate groupings with card sorting or a task inventory before choosing menus. Do not name top-level navigation after the org chart or database tables.
- Choose the navigation model by relationship: use a top bar or left primary navigation for cross-domain modules; a collapsible sidebar for stable first-level modules; tabs for switching peer views; breadcrumbs to show location at depths greater than 3. Tabs must not submit forms or apply filters. Do not present two conflicting navigation emphases at once.
- Build on browser and HTML semantics: organize pages with `header`, `nav`, `main`, `aside`, and `footer` landmarks; provide a skip link to main content; give every page a unique document title and a clear `h1`; do not skip heading levels. [S2]
- Make page transitions perceivable. On a single-page-app route change, update `document.title`, move focus to the new page's main heading or main-content start, and state which page is current. Do not swap content silently while keyboard and screen-reader position stay behind.
- Do not hijack browser capabilities. Preserve Back, Forward, Reload, Open in new tab, and Copy link. Put filters, page number, search term, and selected detail item in the URL where possible so refresh, Back, and sharing restore the same view. Do not intercept browser shortcuts such as Ctrl/Cmd+F without a real need.
- Global search must state its scope, the fields searched, the result count, and how to clear the query. An empty result needs a next step: clear filters, check spelling, or try another term. Command palettes, bulk actions, and keyboard shortcuts are accelerators only, never the sole entry to a task. Any single-character shortcut must be switchable off or remappable. [S1]
- Restore return context. Returning from a list to its detail and back must recover the prior page, filters, sorting, scroll position, and focused row or card. Do not stack back buttons across global and local navigation. Mobile H5 must respect browser or system Back rather than invent a conflicting close or back control.

## 3. Complete page-state matrix

Design every state below for every data page. In the handoff, record for each state the trigger condition, what is displayed, what the user can do, and where focus and announcements land.

| State | Minimum requirement |
|---|---|
| First load | Use a skeleton close to the final structure or explicit progress. Do not show "No data" as if loading had finished. Keep navigation available and cancellation or leaving possible. |
| Partial refresh | Keep displayed content and user context. Show updating with a local, non-blocking busy indicator. Do not clear the page or steal input focus. |
| True empty | Explain why there is nothing here and offer the primary action that serves the user's goal, such as create, import, or configure. |
| Filter or search with no results | Show the applied criteria, removable filters, and suggestions to change the query or relax constraints. Do not clear the search field. |
| Load failure | Explain the reason without exposing sensitive information, state what remains usable, and say what retry will redo. Do not fall into automatic infinite retry. |
| Offline or unstable network | Show the offline state. When existing content is readable, do not lock the whole page. Never pretend a submission succeeded before reconnection; after recovery, refresh from real data. |
| Partial success or partial failure | Name the specific successes and failures and provide a path that retries only failed items. Do not report the whole batch as wholly successful or wholly failed. |
| No permission or expired session | Explain why it is unavailable and which account or role needs which permission. Preserve unsent input when safe and return to the original place after signing in. |
| Submitting or succeeded | Show busy feedback immediately on the first click and prevent duplicate submission. On success, give a verifiable result, destination, or receipt. When the result is unknown, say it is pending confirmation and do not invite a resubmission. |
| Read-only or disabled | State the condition and reason directly; gray styling or a `disabled` attribute alone is not enough. Unavailable data must not become an action trap, and assistive technology must recognize the state. |

- Progress, countdowns, polling, retry timing, and result reconciliation are governed by `async-state-and-retries`. This skill governs presentation only. Progress must reflect a real stage; without real progress, show an indeterminate state or the last confirmed stage and never invent a percentage.
- A localized failure must not erase other successfully loaded regions. If a refresh fails, keep the last successful data, mark its update time or possible staleness, and offer retry. Do not present old data as freshly updated.
- Make state changes available to screen readers. Use an appropriate live region or `role="status"` for non-urgent results, and `role="alert"` or a focusable error summary for problems that need immediate attention. Associate dynamically inserted validation text with its field through `aria-describedby`. [S6]

## Related skills

- Family entry: `web-task-flows-and-states` (this skill); review route and `[S#]` source table: `web-review-and-handoff`.
- Behavior neighbors: `web-tables-and-filters`, `web-forms-and-recovery`, `web-keyboard-focus-and-dialogs`, `web-accessibility-and-themes`, `web-responsive-and-input`, and `web-permissions-and-trust`.
- Cross-family owners: `async-state-and-retries` for retries, idempotency, and task lifecycle; `tob-visual-review` or `toc-visual-review` for the visual layer; `app-visual-roles-and-icons` for the shared dark-theme fallback when no design system exists.
