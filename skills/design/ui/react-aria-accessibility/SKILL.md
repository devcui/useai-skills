---
name: react-aria-accessibility
description: "Use when implementing or reviewing accessible behavior for custom React Web controls with Adobe React Aria components or hooks, covering component families, composition with hooks, selection and collections, forms and validation, overlays, dates and color, drag and drop, internationalization, testing tools, and verification."
metadata:
  author: "devcui"
  version: "1.1.0"
---

# React Aria: Accessible React Behavior

React Aria is Adobe's unstyled library of React components and hooks for accessible interface behavior. It supplies the keyboard, focus, pointer, selection, overlay, and internationalization mechanics, but it does not choose a visual language. Use this skill for the behavior and wiring of custom controls; use `spectrum-design-foundations` and `react-spectrum-2` when the interface has adopted Adobe Spectrum's look.

## Scope and layer choice

- Start with React Aria Components for unstyled, ready-composed accessible components. Use lower-level hooks when you own the full DOM, need to integrate behavior into an existing widget, or need a composition the components do not expose. Components and hooks are designed to mix: they share the same state hooks (for example `useSelectState`) and can be joined with `useContextProps`, `useSlottedContext`, `composeRenderProps`, and `useRenderProps`. Do not create two independent owners of focus or selection state.
- If the product uses React Spectrum 2, its components already include React Aria behavior. Do not wrap them in a second React Aria component, provider, or focus scope. For a custom widget inside an S2 app, use React Aria directly and style it with S2's documented styling path.
- Do not build standard controls from generic elements plus ad-hoc `onKeyDown` handlers when React Aria already provides the control. Do not reproduce a built-in component's ARIA attributes on its internal elements; pass its documented props and let it own the accessibility tree.
- This skill owns React Aria-specific implementation. General requirements such as labels, contrast, focus visibility, responsive input, validation recovery, and table semantics are owned by the matching `web-*` skill; do not duplicate a weaker version of those rules here.
- Use the installed React Aria version's docs. The APIs below were read on 2026-12-18; names, props, and available components change.

## State, events, and composition

- Let React Aria and its documented state hooks own interaction state. For controlled usage, pass the documented value and change props (for example, an open state with its change callback, or a selection value with its change callback). Do not mirror the same open, selected, expanded, or input state in a second React state variable.
- For compound controls, keep the documented parent and item structure. Do not move an item's role, keyboard handler, or selection handler onto a wrapper just to fit existing CSS. Style the rendered part or use the documented className/data-attribute hooks.
- Keep the provider roles separate. `I18nProvider` supplies locale and text direction; router integration uses the documented router provider or render-aware link hooks where the installed version exposes them; React Aria Components' `Provider` supplies component contexts such as locale and slots; and `react-aria-components` must not be confused with a whole app router. When using React Aria Components inside an S2 app, use the S2 Provider as the root integration instead of stacking another full S2 equivalent. Router links should navigate through the documented client-side integration rather than full page reloads. Verify the exact export names in the installed version.
- Compose overlays with the documented trigger, dialog/popover/menu primitives. Do not separately mount an uncontrolled popover, attach your own document-level outside-click and Escape listeners, and then also mount React Aria's overlay: competing dismiss handlers produce double actions and lost focus.
- If a design needs a pattern React Aria does not ship, use its documented hooks and state primitives rather than copying internal code. Do not reach into private internals or patch generated behavior with global CSS.

## Keyboard, pointer, and focus

- Use the documented React Aria components and hooks so their built-in keyboard map and focus behavior remain intact. Do not override documented keys or attach a second key handler for the same control. Keyboard pattern and acceptance ownership is in `web-keyboard-focus-and-dialogs`.
- Wire mouse, touch, and keyboard paths through React Aria's documented press, hover, and pointer hooks rather than parallel raw event handlers. Do not create hover-only or double-click-only behavior. Target-size and gesture-conflict rules belong to `web-responsive-and-input` and `gesture-haptics-and-sound`.
- Use `useFocusRing` or the documented focus-ring component to reflect React Aria's focus-visible state. Do not replace it with `:focus` or `outline: none`. Visibility and styling acceptance belongs to `web-keyboard-focus-and-dialogs`.
- For custom overlays, use the documented focus scope and focus manager primitives. Do not add a second trap or call manual focus on arbitrary elements while a React Aria primitive is active; entry, containment, and return acceptance belongs to `web-keyboard-focus-and-dialogs`.
- Use the composite component's documented selection and focus props instead of adding `tabIndex={0}` to every row or cell or writing a parallel roving-focus handler. Tab-stop and roving-focus acceptance belongs to `web-keyboard-focus-and-dialogs`.
- Pass the documented label, description, error, and state props; do not add conflicting `role` or `aria-*` attributes to an element that React Aria already annotates. Accessible names and state exposure are accepted under `web-accessibility-and-themes`.
- Do not add a second live region for status or validation that React Aria already announces through its documented props. Async status and announcement lifecycle are owned by `async-state-and-retries` and `web-accessibility-and-themes`.

## Forms and validation

- Compose fields with the documented Label, input, description, and field-error primitives, using their slots instead of duplicating ids by hand. Label and help-text acceptance belongs to `web-accessibility-and-themes` and `web-forms-and-recovery`.
- Use `Form` with one documented validation behavior. The default `validationBehavior="native"` lets the browser block invalid submission; `validationBehavior="aria"` marks fields invalid and required for assistive technology but does **not** itself block submission. If you choose `aria`, add the documented application-level submission check instead of claiming invalid forms are blocked automatically. Do not combine native bubbles, a separate root guard, and React Aria validation unintentionally. React 19 forms can use actions/FormData; React 18 uses `onSubmit`.
- Use `onInvalid` with the documented focus behavior to move focus to the first invalid field. Field validation runs on blur, field commit, or form submit rather than every keystroke unless live validation is a deliberate requirement. For live validation, pass controlled invalid/error state; for server errors, use the documented Form-level `validationErrors`, clear or update them after retry, and preserve the user's input. Native validation messages are localized by the browser/OS, not by the app's React Aria locale.
- Bind each field's invalid state and error text through its documented field primitives and `FieldError`; do not render a detached error paragraph. Which messages to show, how errors are announced, and how recovery preserves input are owned by `web-forms-and-recovery` and `web-accessibility-and-themes`.
- Keep validation in the documented Form/value layer; do not call `preventDefault` on every key or submit event at the form root. Normalization rules and input preservation are owned by `web-forms-and-recovery`.

## Component coverage and selection

The official React Aria 1.0 documentation index lists about 160 pages at the snapshot. The following families are part of the public component API and must not be missed when selecting a primitive. The list is a coverage map, not an invitation to name-drop APIs; read the chosen component's installed docs.

- **Inputs and actions:** Button, ToggleButton, ToggleButtonGroup, Toolbar, Link, TextField, SearchField, NumberField, Checkbox, CheckboxGroup, RadioGroup, Switch, Slider, TokenField, Autocomplete, Form, Group, Separator.
- **Collections:** ListBox, GridList, Table, Tree, TagGroup, NavigationTree, Select, ComboBox.
- **Dates and color:** Calendar, RangeCalendar, DateField, TimeField, DatePicker, DateRangePicker, ColorArea, ColorField, ColorPicker, ColorSlider, ColorSwatch, ColorSwatchPicker, ColorWheel.
- **Overlays and feedback:** Modal (with Dialog), Popover, Tooltip, PreviewTrigger, Menu, Sheet, Toast, ProgressBar, Meter, ProgressList.
- **Navigation, disclosure, and workflows:** Breadcrumbs, Tabs, Disclosure, DisclosureGroup, Wizard.
- **Drag-and-drop, virtualisation, focus, and utilities:** DropZone, FileTrigger, Virtualizer, FocusRing, FocusScope, VisuallyHidden, PortalProvider (exported as `UNSAFE_PortalProvider`), I18nProvider.
- **State and data helpers include:** `useAsyncList`, `useListData`, `useTreeData`, and the React Stately state hooks (for example selection, expandable, tree, and DragAndDrop state) that components build on. Shared utility hooks include `mergeProps`, `useClipboard`, `useCollator`, `useDateFormatter`, `useFilter`, `useListFormatter`, `useNumberFormatter`, `useLocale`, `useField`, `useLabel`, `useId`, `useIsSSR`, `useObjectRef`, `useFocus`, `useFocusRing`, `useFocusVisible`, `useFocusWithin`, `useHover`, `useKeyboard`, `useLongPress`, `useMove`, `usePress`, and context-menu hooks.

- **Autocomplete** wraps a TextField or SearchField and a collection; arrows move between options while focus/virtual focus stays in the input. It supports filtering, inline completion, and asynchronous suggestions. Do not treat it as a styled ComboBox clone.
- **ColorPicker** is the composed picker coordinating area, sliders, wheel, fields, and swatches; ColorArea, ColorField, ColorSlider, ColorSwatch, and ColorWheel are separate primitives. Do not promise a turnkey picker where only primitives exist.
- **Date values are `@internationalized/date` objects, not native `Date` or raw strings.** Calendar and RangeCalendar constrain availability and support multiple visible months; RangeCalendar handles non-contiguous ranges. DatePicker composes a field and calendar; DateRangePicker has two fields and a range calendar. Keep the user's calendar system and timezone when reading or submitting.
- **NavigationTree is not selection Tree.** It represents hierarchical navigation links and current-route state. Disclosure and DisclosureGroup are controlled accordion disclosure; they are not menu or tabs substitutes. ToggleButtonGroup handles single or multiple pressed choices.
- **Sheet, Modal, Dialog, PreviewTrigger, Tooltip, and Toast do different jobs.** Sheet is an edge-attached overlay that supports swiping, snap points, nesting, and stacking. PreviewTrigger shows a hover, focus, or long-press preview, which may contain interactive content; Tooltip cannot. Toast is an imperative queue with a root region; several Toast exports are still marked unstable, so verify the installed version before treating them as settled. Do not infer a separately named subdialog primitive; menus use their documented submenu trigger.
- **Wizard and ProgressList:** Wizard manages revisitable process steps and previous/next navigation. ProgressList displays step progress; it does not navigate by itself. Toolbar provides arrow-key navigation among its controls; TokenField is an inline tag/token input that can compose Autocomplete.
- **FileTrigger and DropZone** provide file choosing or drop targets; DropZone is not a complete drag-reorder implementation. For reordering, moving, or multiple-item drag, use the documented drag-and-drop hooks and drop collections with keyboard drag support, not pointer-only custom handlers.
- **Styling the unstyled components:** every component accepts the documented `className`, `style`, `children` render props, slots, and data attributes such as `data-pressed`, `data-hovered`, and `data-focus-visible`. Those states are interaction semantics: `data-pressed` can be true where `:active` would not match, for example when a pointer is dragged off after pressing. Use the documented React Aria Tailwind plugin only if Tailwind is the project's styling method. To replace a DOM node with a router link or animation element, use the render-prop and context composition APIs instead of reaching into private internals.
- **Collections:** static JSX children and data-driven `items` are both supported. Dynamic rows need stable unique ids; pass `dependencies` when a rendered item reads changing external data. Updating an item object or dependencies invalidates the collection. Do not combine array `.map` output without keys and collection `items`; pick the documented pattern. Any async fetch library can populate items; `useAsyncList` adds sorting, filtering, and infinite-loading support, and `LoadMoreItem` expands collections.
- **Selection:** use controlled/uncontrolled selected keys with the documented single/multiple selection mode. Select-all uses the top-level string `"all"` (not a Set member): `onSelectionChange` returns that string instead of a Set, and `selectedKeys`/`defaultSelectedKeys` may also be set to `"all"`; ordinary selection callbacks return a Set, and default selection may be an iterable. Replace behavior makes mouse clicks select one item while arrow navigation moves selection, modifier keys adjust, double-click activates, and touch tap versus long-press differ. Disabled keys are handled through collection props, not by filtering the DOM. Follow each collection's documented activation rules rather than assuming Enter always selects.

## Collections, overlays, and complex widgets

- Use the documented Table, GridList, ListBox, Tree, and other collection components, passing their documented selection mode, keys, and sorting props instead of building equivalent state on generic elements. Table pattern acceptance belongs to `web-tables-and-filters`.
- Keep selection and sorting in the collection's documented key set and props, not DOM classes or hand-reordered nodes. Selection summaries, announcements, and sort acceptance are owned by `web-tables-and-filters` and `web-accessibility-and-themes`.
- Use the documented Dialog, Popover, Menu, Select, ComboBox, Tooltip, and Toast primitives and their documented nesting props; do not add a second hand-built modal or dismiss layer over them. Overlay keyboard and modal acceptance belongs to `web-keyboard-focus-and-dialogs`.
- For menus and selectors, pass documented trigger, value display, item, and selected/disabled props; do not attach click handlers to `li` items or manage option selection outside the collection. When an option contains richer content, follow the documented text-value pattern.
- Use the documented drag hooks and drop collections for drag and drop, including their keyboard and announcement wiring. A pointer drag implementation does not establish a keyboard path; that acceptance belongs to `web-keyboard-focus-and-dialogs`.
- For long or virtualized collections, use the documented Virtualizer path so its row count, focus, and selection wiring stays intact; do not substitute manual slice-and-scroll rendering when claiming its accessibility behavior.

## Internationalization

- Respect locale, language direction, and numbering system from the provider or the app's explicit locale. Do not assume `en-US`, left-to-right layout, month-first dates, or a decimal point.
- Use the library's formatting and collation facilities (for example its date and number formatter hooks) so dates, times, numbers, currency, and sorted labels match the user's locale. If a business rule requires another time zone or numbering system, pass it explicitly rather than string-splitting a formatted value.
- Use logical CSS properties for start/end alignment and margins. Mirror directional icons and layouts where the language requires it; do not flip images, charts, or symbols whose meaning would change. Verify the actual RTL layout with real content.
- Localize visible labels, menu items, error text, live announcements, and accessible names, not only the surrounding page. If the app supports only a subset of React Aria's supported locales, do not advertise the others or invent fallbacks for missing translations.
- Text enlargement and long translations must not hide the control, cut off its label, or cause overlapping hit targets. Test at the product's supported zoom level and with representative long strings.

## Testing and verification

- Verify React Aria wiring in a real browser: use the component's documented keyboard path for the primary flow, and do not treat synthetic key events as proof of focus behavior. Test choice and cadence belong to `testing-strategy`; rendered before/after evidence to `ui-evidence-and-recheck`.
- Inspect the real accessibility tree or screen reader when checking that a React Aria primitive exposes the expected name, role, state, or announcement; unit tests and snapshots do not prove those outputs. Complete accessibility acceptance belongs to `web-accessibility-and-themes` and `web-review-and-handoff`.
- **Official test utilities:** `@react-aria/test-utils` (1.0.0-rc.1 at the snapshot) provides testers that install pointer/mouse events, handle long presses, and exercise documented patterns. Create a helper first, then a tester: `const user = new User({ ... }); user.createTester('Table', { root })`, using semantic role queries where documented. The rc.1 published PatternNames accept CheckboxGroup, ComboBox, Dialog, GridList, ListBox, Menu, RadioGroup, Select, Table, Tabs, and Tree; check the installed package's types before using any other name from a docs example. Use `@testing-library/user-event` for real interaction sequences and fake timers with `advanceTimersByTime` only as the docs require. The testers are convenience and regression tools, not proof of screen-reader or real-browser accessibility.
- For state bugs, first check that the documented props, state hooks, and component structure are used. Remove duplicate handlers or duplicate providers instead of patching over the symptom with timers or focus calls.
- Report the browser, input method, locale, and assistive technology used for a React Aria check, and list what could not be tested, following `testing-strategy` and `ui-evidence-and-recheck`.
- When a problem appears to be inside React Aria rather than app wiring, reproduce with the smallest documented example and installed version before working around it. A workaround should not break the library's keyboard, focus, or ARIA contract.

## Server rendering and framework notes

- `SSRProvider` is only a React 16/17 workaround for id and focus restoration mismatches. On React 18 or newer, `useId` handles ids correctly; do not add `SSRProvider` by habit or copy old templates.
- Follow the official framework recipes for Next.js App Router, React Router, Vite, webpack, Rollup, and esbuild. Match the locale and direction on server and client, set the document language/direction, and use the documented locale optimization plugin only when bundle size requires it.
- The `react-aria-components` Provider, a router provider, and an app's own data or theme providers are not interchangeable. Pass locale and direction to the documented i18n provider; pass client-navigation behavior to the router integration that the installed version supports.

## Current official references for agents

- [React Aria documentation](https://react-aria.adobe.com/) and its [llms.txt](https://react-aria.adobe.com/llms.txt) index.
- [Quality](https://react-aria.adobe.com/quality), [Getting started](https://react-aria.adobe.com/getting-started), [Forms](https://react-aria.adobe.com/forms), [Drag and drop](https://react-aria.adobe.com/dnd), [FocusRing](https://react-aria.adobe.com/FocusRing), [Testing](https://react-aria.adobe.com/testing), and [AI-assisted development](https://react-aria.adobe.com/ai.md). Component pages for Autocomplete, ColorPicker, NavigationTree, PreviewTrigger, Sheet, Wizard, ProgressList, and the other inventories above were part of the same React Aria 1.0 llms.txt index read on 2026-12-18.
- Adobe also supplies an official Agent Skill (`npx skills add https://react-aria.adobe.com`) and an MCP server (`@react-aria/mcp`). Use them for current API lookup; this library's `web-*` skills remain the complete-experience owners.

## Related skills

- `react-spectrum-2`: styled S2 components, which already include React Aria behavior.
- `spectrum-design-foundations`, `spectrum-s2-composition`, `spectrum-component-guidance`, and `spectrum-content-design`: Adobe Spectrum visual rules, composition, component selection, and content decisions when Spectrum is the chosen design system.
- `spectrum-web-components`: the framework-agnostic alternative when the project does not use React.
- `web-accessibility-and-themes`, `web-keyboard-focus-and-dialogs`, `web-forms-and-recovery`, `web-tables-and-filters`, `web-responsive-and-input`, `web-permissions-and-trust`: complete Web requirements.
- `async-state-and-retries`: async work, retries, and progress announcements.
- `gesture-haptics-and-sound`: touch gesture conflicts and haptic or sound feedback.
- `testing-strategy`, `ui-evidence-and-recheck`: verification and rendered evidence.

## Sources

Official sources consulted on 2026-12-18 (Asia/Shanghai): React Aria [home](https://react-aria.adobe.com/), [quality](https://react-aria.adobe.com/quality), [getting started](https://react-aria.adobe.com/getting-started), [forms](https://react-aria.adobe.com/forms), [drag and drop](https://react-aria.adobe.com/dnd), [FocusRing](https://react-aria.adobe.com/FocusRing), [AI guide](https://react-aria.adobe.com/ai.md), and [llms.txt](https://react-aria.adobe.com/llms.txt). This file is a library summary, not an Adobe publication; verify current props, supported components, and interaction details against the installed version and live docs.
