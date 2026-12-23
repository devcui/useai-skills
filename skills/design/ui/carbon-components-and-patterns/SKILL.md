---
name: carbon-components-and-patterns
description: "Use when choosing, composing, or reviewing IBM Carbon product components and patterns: app shell, action hierarchy, forms and selection controls, dialogs, notifications, data tables, loading, and empty states; pair it with Carbon foundations, content, implementation, and the owning Web behavior skills."
metadata:
  author: "devcui"
  version: "1.0.0"
---

# Carbon Components and Patterns (IBM)

This skill applies the official Carbon component and pattern guidance read on 2026-12-23 to decisions about which component to use, when to use it, and how neighboring elements should behave. It is original synthesis for this library, not an IBM certification. It owns component choice and product-level composition, not visual values, copy, React props, or keyboard mechanics.

## Scope and precedence

- **Use only with Carbon.** Apply this skill when the product has explicitly adopted IBM Carbon. Use `carbon-design-foundations` for its visual rules. Do not apply Carbon components or patterns to surfaces using `tob-*`, `toc-*`, or Adobe Spectrum.
- **Precedence.** User requirements and the accessibility contract come first; then the installed Carbon version's component and pattern pages, examples, and code; then this summary. If guidance differs, follow the installed version and record it. Do not assume a prop or state exists because an older example uses it.
- **One owner per concern.** The component choice and sequencing rules live here. `carbon-content-design` owns Carbon-specific copy for actions, notifications, and empty states; `web-forms-and-recovery` owns field validation, recovery flow, and the visible wording of field errors. `carbon-react` owns code and props; `carbon-design-foundations` owns color, type, grid, spacing, and tokens; `web-keyboard-focus-and-dialogs`, `web-tables-and-filters`, and `web-accessibility-and-themes` own their parts of behavior and accessibility. `interaction-motion` owns motion.
- **Use Carbon components, not look-alikes.** Prefer the real Carbon family and its documented composition. Use the component's built-in states and accessibility behavior; do not recreate a button, field, table, or dialog from generic containers.

## App shell and page structure

- IBM Carbon's UI Shell header arranges scope from product-level on the left to global on the right. The header name is the product or parent-domain name, is as brief as possible, and begins with "IBM" for IBM products. Header links describe a place or section, not an action.
- On the right cluster, search is the leftmost icon so its field can expand without moving other icons. When paired with account and switcher, notifications are third from the right, account is second, and the product switcher is farthest right. Keep the order stable across the product so controls do not jump.
- Check the header's responsive behavior at narrow widths: links and menus collapse into the left panel rather than being squeezed into the bar. Preserve a skip-to-main-content path at the start of navigation. Use `web-keyboard-focus-and-dialogs` for focus order and skip-link acceptance.
- Use the UI Shell left panel for product navigation. Treat navigation panes and slide-in side panels as grid influencers whose presence changes the content width; recheck alignments when they open, close, or overlay. Do not copy a marketing header into a task UI.

## Action hierarchy

Use Carbon Button for an action in the current context and Carbon Link for navigation; do not make a non-interactive container look like a button. Choose one emphasis that matches the action's role.

| Variant | Use | Constraint |
|---|---|---|
| Primary | The principal call to action. | Only one primary button per screen, not counting the application header, a modal dialog, or a side panel. |
| Secondary | The negative or backward action in a pair, such as Cancel or Back. | Use only alongside a primary button; never use it in isolation or for the positive action. |
| Tertiary | A less prominent or independent action, or a sub-task when a primary is present. | Can stand alone or accompany a primary when there are several calls to action. |
| Ghost | The least pronounced action, often Cancel in a multi-step flow. | Pair with primary and secondary when the task needs a low-emphasis escape; do not use it as the main action. |
| Danger | An action that can destroy data, such as Delete or Remove. | Comes in primary, tertiary, and ghost forms. Use only when the consequence warrants the danger treatment. |

- With many actions, prefer lower-emphasis tertiary or ghost buttons over a row of primary/secondary buttons. Do not put a secondary button beside non-primary buttons, do not pair tertiary with danger tertiary, and do not pair primary with danger ghost; follow the Carbon button-group combinations.
- **Placement:** On a full-page layout, the primary action is left-aligned and comes before secondary/tertiary actions. In a wizard or dialog, the primary action sits bottom-right after the secondary/back action. Inside components such as alerts, search, and tables, actions are usually right-aligned.
- Keep related button groups visually consistent in width where the layout permits. Use a button group for related actions and a menu button when several actions belong behind one trigger. Do not hide the main action in a menu.
- Button wording belongs to `carbon-content-design`; the visual variant belongs to Carbon. Use danger emphasis only when the action is genuinely destructive; never decorate ordinary actions with it.

## Forms and selection controls

- **Start with the input model.** Use a free-form text field only when the user must enter a value you cannot offer as a short list. If the allowed values are predefined, choose a selection control instead. Text areas are for longer multi-line content; single-line text inputs are for short values.
- **Helper text and tooltips:** Follow `web-forms-and-recovery` for labels, placeholders, required/optional status, and their consistent treatment. Carbon's default inputs show optional helper text below the field; an active error or warning replaces it and restores it when resolved. Fluid inputs have no helper-text area: Carbon's documented exception puts all assistive text, pertinent or additional, in a tooltip. This is the only case where essential field guidance belongs in a tooltip.
- **Required and optional convention:** Base the choice of which status to mark on which kind is the majority across the product's forms. Apply that one convention consistently across the product, or at minimum across the same kind of form, including its default and fluid variants. Do not mix conventions within one form.
- **Alignment and grouping:** Default Carbon forms use the wide 32px gutter and align labels and fields to the grid. If a form has multiple columns, group fields proportionally on columns. When one field in a two-column row grows for an error message, grow the other field's row with it so alignment holds. Fluid forms are one continuous architectural unit: use the condensed or narrow gutter mode as documented in Carbon's fluid styles, and do not insert extra gaps between their components.
- **Width** should reflect expected content length while still aligning to the grid. Avoid both cramped fields and excessively wide fields for short values.
- **Choose the right selector:** A Dropdown selects one item from a predefined list and is the default alternative picker when space is limited. A MultiSelect chooses several predefined options and is appropriate for filtering or sorting with multiple criteria. A ComboBox selects one value from a long or dynamic list and permits typing a custom value. A native Select is preferred for form-heavy and mobile experiences; it does not filter or multiselect. Do not use a free-text input for a closed list.
- Validation timing, error recovery, persistence, submission behavior, and visible field-error wording are owned by `web-forms-and-recovery`; Carbon action and notification wording by `carbon-content-design`; field prop names by `carbon-react`.

## Dialogs, overlays, and destructive actions

- Open a dialog only from a user action or its immediate consequence. Do not interrupt with a modal when the user has not triggered it. If the system initiates a message, use a notification instead of stealing focus.
- Use a modal dialog for a short, focused, infrequent task or critical information needed to continue. If the user must consult information outside the dialog, compare content across the page, or perform a long or complex task, use a full page rather than stretching the modal. A modal is not a container for a page's worth of content.
- Keep one modal task at a time; never open a second modal from a modal. If a task needs confirmation from within a modal, use an inline pattern or move the task to a page. Close, Escape, trap behavior, and return focus belong to `web-keyboard-focus-and-dialogs`; use the Carbon component's built-in behavior instead of inventing it.
- For destructive or irreversible actions, use the danger variant. Titles, action labels, and consequence wording are owned by `carbon-content-design`.
- Carbon Modal sizes are `xs`, `sm`, `md`, and `lg`. Pick the smallest size that gives the content comfortable measure; brief copy should not become an extremely long line. Never solve cramped content with horizontal scrolling. If even the large size cannot fit the content's height comfortably, use a page instead.
- The Carbon family also includes popover, tooltip, toggletip, menu, and other overlays. Choose the one whose role matches the need and use tooltips sparingly. In default forms, keep essential instructions visible as helper text rather than only in a tooltip. Fluid inputs are Carbon's documented exception: they have no helper-text area, so all assistive text, pertinent or additional, is provided through a tooltip. Complete focus, escape, hover, and touch behavior belongs to the Web behavior skills.

## Notifications and status feedback

Notifications are disruptive when overused. Use the least interruptive variant that still reaches the user in the context where the message matters. Carbon has four variants:

| Variant | Role | Key condition |
|---|---|---|
| Inline | Reports the status of an action inside the task flow; usually near the top of the primary content. | Persists until resolved or dismissed by the user. The close button is optional and should be omitted when the user must read or act on the message. |
| Toast | Short, non-modal message, usually at the top of the screen. | Persists by default and may auto-dismiss only when a timeout is configured; Carbon documents a five-second timeout. Toast style with actions persists until dismissed. Never put essential or long-lived information exclusively in a toast. |
| Actionable | An inline or toast notification with an interactive element. | One action only. It focuses when triggered and persists until dismissed so the user can act. Provide another route to the same destination if a toast style is used. |
| Callout | Important information that loads with the page, sits next to the content it affects, and cannot be dismissed. | Not feedback after an action. Use informational or warning status only. |

- Available notification statuses for inline, toast, and actionable variants are informational, success, warning, and error. A callout supports only informational and warning because it guides before or during a task rather than reporting a completed result. Use the status whose meaning matches the event, not as decoration.
- Use a notification after the user finishes an action or when system status changes. For an error, the message needs to say what failed and what the user can do next; wording is owned by `carbon-content-design`.
- A callout belongs beside the control, input, or data it clarifies. Place it before or after the data according to reading order, and above an inline notification when both are needed. Do not stack or overload a page with callouts.
- For a message that needs more than a short toast or inline paragraph, use an actionable notification with a concise link to the full detail, or move lasting information into the page or notification center. Do not turn a toast into an unsolvable notice.
- The table covers inline, toast, actionable, and callout notifications. For Banner, notification panel, or Modal, follow the current Carbon notifications pattern; `carbon-react` owns their APIs.

## Data tables and collections

- Use a Carbon Data Table when the user must find and act on specific records or compare structured attributes. For a simple navigational or short option list, a List or other collection may fit better; do not force every collection into a grid.
- Give the table the main content area and enough room. Avoid nesting tables or squeezing them into small cards where columns must truncate. The table title explains what the rows have in common; use sentence case for title, description, and column headings.
- Keep column headings to one or two words. Let a long heading wrap to two lines and then truncate, with the full heading available in a tooltip. Do not encode meaning only in color or position.
- Keep row hover enabled even when rows are not clickable; it helps users track across wide rows. The Carbon table sizes are `xs`, `sm`, `md`, `lg`, and `xl`. Match toolbar, batch-action, and pagination heights to the table's chosen density as documented by Carbon instead of mixing sizes.
- Selectable tables use a checkbox per row; the header checkbox represents all rows and has checked, unchecked, and indeterminate states. Multi-selection is the default. When a table supports both expansion and selection, put the expand control first, left of selection.
- Place pagination at the bottom. When a search field is present, it sits on the left beneath the title and can stay open. Use the DataTable family with its built-in sorting, selection, expansion, toolbar, search, and batch actions. Table behavior, sorting announcements, filtering, and responsive overflow are owned by `web-tables-and-filters` and `carbon-react`.

## Loading and empty states

- **Skeleton states** are simplified container-based placeholders for an initial load. Use them only on container or data components such as tiles, cards, structured lists, and tables, and only for the brief period before real content. Do not use skeletons for notifications, overflow menus, dropdown items, loaders, or a modal itself, though content inside a modal may load with a skeleton. Skeleton layout must match the content that replaces it to avoid a jump.
- **Loading indicators** tell the user a request is being processed. Use Inline Loading when one component or action is processing. Use a full-screen loading indicator or overlay when the entire application is temporarily busy, a full-resource process takes more than a few seconds, or submitted data is being saved. If the process will take more than a moment or two, use a progress indicator, and for a multi-minute process consider a persistent notification with a recovery or status meaning. Do not claim exact progress without real progress data.
- **Progressive loading:** load the page structure and essential text first, then images, off-screen content, interactive controls, and richer data. Only represent deferred content with a skeleton when its layout is known; otherwise reserved space is acceptable. Use a Load more control when a list should reveal results in batches. Cancellation, retries, truthful pending state, and timeouts are owned by `async-state-and-retries`; visible labels for loading are owned by `carbon-content-design`.
- **Empty states replace the missing content.** When a table has no rows, replace the table, not just the body beneath its headers and footer. When a query has no matches, replace the previous results with the no-results state so assistive technology does not read stale content.
- Basic empty states have an optional non-interactive image, a short title, body copy explaining what will appear and the next step, an optional primary action button or link, and an optional secondary link for further help. They appear in the otherwise empty region: page, table, tile, dashboard, or side panel.
- Choose the empty-state type by cause: *no data yet* explains what will appear and how to add it; *user action* explains how to adjust search terms or filters, or confirms a completed process; *error management* names a permissions, system, or configuration problem and the corrective action available.
- Align the empty-state elements as a left-aligned block, with the exception that a small tile centers the image above left-aligned text. For large spaces, place the image above wide content or to the left of taller content. Use text only when space is tight, and a related non-interactive image when it helps understanding. When several empty states can show at once, use tertiary actions to avoid many competing primary buttons. Keep wording owned by `carbon-content-design`.

## Tabs and related collections

- Use tabs to switch between views at the same level of hierarchy within one context. Do not use tabs for content the user must compare side by side: constant switching increases memory load. Use a comparison layout, columns, or a table for that job.
- One tab is selected. A non-dismissible tab group has at least two tabs; a dismissible group at least one. Keep labels short and specific to the view they reveal. Line tabs are for content areas and inside modals or panels; contained tabs fit a page where a stronger container is appropriate. Vertical tabs are for longer labels or a vertical layout.
- Carbon's tab component handles selected, hover, focus, disabled, arrow-key, and panel behavior under the owning accessibility guidance. For keyboard selection timing (automatic versus manual activation), use `web-keyboard-focus-and-dialogs`; for React composition, use `carbon-react`.

## Verification and handoff

- Check the real rendered build at the supported viewports, themes, locales, data states, and input methods. A component's existence in code or a screenshot of a default state is not evidence for its error, loading, read-only, empty, keyboard, or dark-theme behavior.
- Record findings with state, evidence, and the owning skill: visual foundations to `carbon-design-foundations`, wording to `carbon-content-design`, React code to `carbon-react`, Web behavior and accessibility to the relevant `web-*` skill, and motion to `interaction-motion`.
- Do not add a generic wrapper or extra state that Carbon already owns. Customization must preserve the component's accessible name, role, states, and keyboard contract.

## Related skills

- `ibm-design-language`: brand-level visual language and expressive IBM applications outside product UI.
- `carbon-design-foundations`: 2x Grid, spacing, themes, tokens, type sets, and state treatment.
- `carbon-content-design`: action, notification, empty-state, and table copy; inclusive wording.
- `carbon-react`: `@carbon/react` APIs, theme setup, Table accessors, Modal handlers, and component imports.
- `carbon-visual-review`: evidence-based review of a rendered Carbon surface.
- `web-keyboard-focus-and-dialogs`, `web-forms-and-recovery`, `web-tables-and-filters`, `web-accessibility-and-themes`, `web-responsive-and-input`: complete Web behavior and accessibility.
- `interaction-motion`, `async-state-and-retries`: motion and pending/error/retry behavior.

## Sources

Official Carbon pages consulted on 2026-12-23 (Asia/Shanghai):

- [Components overview](https://carbondesignsystem.com/building-blocks/core/components/overview)
- [UI Shell header](https://carbondesignsystem.com/building-blocks/core/components/ui-shell-header) and [UI Shell left panel](https://carbondesignsystem.com/building-blocks/core/components/ui-shell-left-panel)
- [Button](https://carbondesignsystem.com/building-blocks/core/components/button)
- [Forms pattern](https://carbondesignsystem.com/building-blocks/core/patterns/forms), [Fluid styles](https://carbondesignsystem.com/building-blocks/core/patterns/fluid-styles), [Form component](https://carbondesignsystem.com/building-blocks/core/components/form), [Text input](https://carbondesignsystem.com/building-blocks/core/components/text-input), and [Dropdown](https://carbondesignsystem.com/building-blocks/core/components/dropdown)
- [Dialogs pattern](https://carbondesignsystem.com/building-blocks/core/patterns/dialogs) and [Modal](https://carbondesignsystem.com/building-blocks/core/components/modal)
- [Notifications pattern](https://carbondesignsystem.com/building-blocks/core/patterns/notifications) and [Notification](https://carbondesignsystem.com/building-blocks/core/components/notification)
- [Data table](https://carbondesignsystem.com/building-blocks/core/components/data-table) and [Tabs](https://carbondesignsystem.com/building-blocks/core/components/tabs)
- [Loading pattern](https://carbondesignsystem.com/building-blocks/core/patterns/loading), [Empty states](https://carbondesignsystem.com/building-blocks/core/patterns/empty-states), and [Inline loading](https://carbondesignsystem.com/building-blocks/core/components/inline-loading)

The pages carry update dates between 2026-08-11 and 2026-10-15. Component guidance and APIs change; recheck the installed version before using a variant, prop, or keyboard behavior.
