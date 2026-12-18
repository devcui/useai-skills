---
name: app-privacy-and-accessibility
description: "Design and review app permissions, privacy, data protection, and accessibility, covering purpose strings, denial alternatives, screen readers, contrast, text scaling, motor, hearing, cognitive, and situational needs with an acceptance matrix."
metadata:
  author: "devcui"
  version: "1.0.0"
---

# App privacy and accessibility

This fragment owns permissions, privacy, trust, and accessibility for native App and mini-program experiences. For full Web/H5 behavior use the relevant Web skills, including `web-accessibility-and-themes`, `web-keyboard-focus-and-dialogs`, and `web-responsive-and-input`. WCAG is used here only as a Web/H5 comparison baseline and for shared contrast checks; native platforms use their own assistive technologies, settings, and testing tools.

## 1. Permissions, privacy, and trust

### Data minimization and transparency

- **Collect only necessary data.** Ask whether the data serves the user's current task, whether collection can be delayed, whether it can be anonymized, whether it can be processed on-device, and whether a system picker can share only one photo or a single location. Apple prioritizes privacy protection, transparency, and on-device processing; explain the value to the user before collecting.
- **A permission is a capability grant, not a marketing dialog.** Explain the concrete purpose before requesting a system permission. Never use a custom pre-permission screen that imitates the system dialog, inducement through red dots, fear-based copy, or a reward in exchange for authorization.
- **Request just in time.** Ask the first time the user uses a feature that needs the capability, not for every permission at launch. Request at launch only when the permission is obviously central to the product, such as a camera app that starts in viewfinder mode, and still explain it.
- **Be stepwise, temporary when possible, and graceful on denial.** Location can start as approximate or allowed only for the session. A photo flow can let the user choose one image instead of granting the entire library, according to platform capability. If camera scanning is denied, offer manual entry. Denied notifications must not break core flows. iOS privacy guidance also describes mechanisms such as one-time location authorization; check current system capabilities for the actual control.
- **Tracking and cross-app following:** never bribe, manipulate, or disguise a system prompt. Declining tracking must not hide features or trigger repeated harassment. Ad identifiers and attribution must follow applicable law and platform policy; do not track across apps without consent.
- **Background access:** use location, camera, microphone, Bluetooth, and similar capabilities only where the user can perceive the activity and the value is clear. The app must never hide or spoof status-bar or system indicators. Stop access when the task finishes.

### Permission copy and denial paths

- **Purpose strings** are short, complete, active sentences. State the feature and user benefit and finish with punctuation. Do not write empty phrases such as "for a better experience" or "request permission." Example: "The app records during the night to detect snoring sounds." Apple's example shows the level of specificity required; tailor copy to the real feature.
- **Pre-request explanation:** explain why the capability is needed now, what it is for, and whether it can be skipped. Use **one clear primary button** that triggers the system prompt. Do not hide "Not now" as a tiny text link, and do not make the custom screen resemble the system Allow/Deny alert.
- Fill in a **permission matrix** item by item during design. Keep authorization recovery separate from revoking access and controlling existing data. Re-request only in the relevant feature while the platform still allows a prompt. When the OS will not prompt again, explain why and guide the user to the app's permission controls where offered or the relevant OS settings path, with an honest alternative; never imitate the system prompt or imply that the app alone can re-enable a system-blocked permission.

**Authorization: request, explanation, denial, and recovery**

| Capability | Request timing and user benefit | Explanation before requesting | Alternative after denial | How to obtain or re-authorize |
|---|---|---|---|---|
| Notifications | When the user subscribes to reminders or follows an item; helps them not miss key progress. | Say what will be sent and that the choice can be changed at any time. | Keep in-app messages or a later check-in available. | Request when the user subscribes or follows while the OS allows. If it will not prompt again, explain why and guide to the app's notification controls where offered or OS notification settings; keep in-app messages or check-in available. |
| Location | When tapping "Nearby" or navigation; fewer choices and more accurate results. | Explain why the feature needs location and offer manual city selection first. | Type a city or postal code. | Request again from the relevant feature page while the OS allows. If it will not prompt again, explain why and guide to app or system location settings; keep manual city or postal-code entry available. |
| Camera | While scanning a code or taking an upload photo; less typing and greater accuracy. | Explain that camera access is only for the current task. | Choose from the photo library or type manually. | Request again in that feature while the platform allows. If the OS will no longer prompt, explain why and guide to app or system camera controls where available; keep the gallery or manual alternative so the task is not dead-ended. |
| Microphone | When starting voice input or recording; hands-free input. | Say what is being recorded and show that recording is active. | Use keyboard input or a text alternative. | Request when the user starts voice input or recording while the platform allows. If the OS will no longer prompt, explain why and guide to app or system microphone controls where available; keep the keyboard or text alternative. |
| Photos / files | When user content is needed; select only what is needed. | Explain what content is needed and the scope of selection. | Use a system picker for selected items where supported, offer sample content, or let the user add content later. | Prefer a system photo or file picker that shares only selected items and avoid full-library or broad file permission when the picker suffices. For broader permission, request it in the relevant feature while the OS allows; if it will not prompt again, explain why and guide to the app or system photo or file permission controls, keeping the picker or another honest alternative where supported. |
| Contacts | Only in a clearly understood feature that needs a contact; explain the user benefit. | Explain why the feature needs contact data and which contact action it will perform. | Let the user enter needed details manually or skip contact access without blocking unrelated features. | Where the platform provides a system contact picker for selected contacts, prefer it to full address-book access. For broader contact permission, request it in that feature while the OS allows; if it will not prompt again, explain why and guide to app or system contacts settings, keeping manual entry or another honest alternative where available. |
| Health data | Only in a clearly understood health feature; request only the specific data types needed. | Explain each requested data type, why the feature needs it, and the user benefit. | Do not block unrelated features; offer a genuine alternative where one exists, otherwise explain the feature's limitation. | Follow the platform's health-permission flow when the feature needs it. Re-request only where that flow allows; otherwise explain why and guide to the applicable app, system, or health-permission settings where controls exist, without claiming one universal path. |
| Bluetooth / nearby devices | When the user starts a feature that connects to a nearby device; explain the concrete benefit. | Explain which device capability is needed and why at that moment. | Do not block unrelated features; offer a genuine alternative where one exists, otherwise explain the limitation. | Request from that feature only while the platform allows its prompt. If the OS will no longer prompt, explain why and guide to the applicable app or system permission controls for Bluetooth or nearby devices where available; the exact control varies by OS. |
| Other sensitive capabilities | Only in a clearly understood feature, individually and just in time; the user benefit must be concrete. | Explain the capability, its purpose, and whether the user can skip it. | Do not block unrelated features; offer a genuine alternative where one exists, otherwise explain the limitation. | Apply the same rule: re-request only where the OS still permits a prompt; if it will not, explain why and guide to the applicable app or system settings path, with an honest alternative. |

**Revocation, history/data controls, system picker boundaries, and retention.** These controls are not a recovery path for a denied authorization request:

| Capability | Revocation | History, data controls, and retention | System picker boundaries |
|---|---|---|---|
| Notifications | Users can turn notifications off or change preferences through in-app controls where offered or system settings. | Retain notification preferences and related data only as needed; disclose purpose and retention. | Notifications have no content picker; respect system notification controls and keep sensitive content out of previews. |
| Location | Users can revoke or narrow location permission where the platform supports it. | Stop access when the task finishes; retain only location data needed for the stated purpose and disclose retention. | Prefer approximate, session-only, or system location-picker options where available; do not require precise access for manual-city flows. |
| Camera | Users can revoke camera permission through system controls. | Stop access when the task finishes; retain only captured content the user chooses to provide and disclose purpose and retention. | Use system capture or photo-picker options where available; gallery selection should share only the chosen image or images, not the whole library. |
| Microphone | Users can revoke microphone permission through system controls. | Users can manage and delete recording history; stop recording and access when the task finishes. | No general content picker applies; record only during the active, visible feature and retain only data needed for the stated purpose, disclosing retention. |
| Photos / files | Users can revoke broader library or file permission; access to selected items does not grant access to the rest. | Access only content the user chooses; retain only selected items needed for the stated purpose and disclose retention. | Prefer the system photo or file picker and let the user choose the shared items; do not require full-library or broad file access when the picker suffices. |
| Contacts | Users can revoke contacts permission and clear imported contacts. | Retain only the contacts the feature needs and disclose purpose and retention. | Where supported, a system contact picker shares only the chosen contacts; do not read the full address book when that picker suffices. |
| Health data | Users can revoke health-data permission and clear imported health data where platform controls allow. | Retain only the specific data types needed for the health feature and disclose purpose and retention. | No general content picker applies; follow the platform's health-permission and data-control boundaries and request only the data types the feature needs. |
| Bluetooth / nearby devices | Users can revoke permission and clear imported device data as applicable. | Stop access when the task finishes; retain only device data needed for the stated purpose and disclose retention. | Follow the platform's nearby-device permission and system pairing or connection controls; picker behavior differs by platform. |
| Other sensitive capabilities | Users can revoke access and clear related data where the platform and feature allow. | Retain only necessary data for the stated purpose and disclose the retention period. | Use any relevant system picker to limit scope; never request broader access than the feature needs. |

- This is a template and recommended practice. Exact platform copy length, keys, fields, and restrictions follow current OS review rules. Regions such as China and the EU also require local privacy and data-protection review; HIG is not legal advice.

### Data protection and accounts

- Classify data by sensitivity. Passwords, identity documents, payments, health, location, contacts, user-generated content, and similar data need stronger protection. Keep sensitive text out of lock-screen and background previews and avoid accidental exposure through screenshots. Retain only data you need and disclose its purpose and retention period.
- Prefer **passkeys, system password managers, and two-factor authentication** for credentials. Never echo passwords or full sensitive identifiers in alerts, logs, or error messages. Apple HIG explicitly says not to prefill passwords and recommends system authentication flows such as Sign in with Apple; other platforms should likewise prefer system-level identity capabilities.
- Let users experience core content or at least see its value before sign-in when possible. Account switching and sign-out clear local sensitive caches and explain the impact. Provide recovery and deletion paths, without dark patterns that obstruct account closure.
- Before sharing, show the intended recipients and the scope of content. If location, health, or other sensitive information is included, obtain explicit confirmation. Prefer the system share sheet over a custom social-sharing wall.

## 2. Accessibility

Apple HIG groups accessibility needs under Vision, Hearing, Mobility, Speech, and Cognitive. The goal is that people with different abilities and in different situations can complete the same core tasks. Native platforms provide their own assistive technologies and settings; WCAG is the comparison baseline for Web/H5 and is not a substitute for native platform acceptance.

### Screen readers: VoiceOver, TalkBack, and system screen readers

- **Every interactive element has a name.** Icon buttons, image buttons, switches, and segmented controls need an accessible name that states **purpose and object**, not icon appearance, and does not repeat the control role. For example, "Delete receipt," not "Trash can icon."
- **Make states and actions understandable.** The screen reader must announce selected/unselected, expanded/collapsed, loading/completed, errors, and current value, not leave them to visual change alone.
- **Focus order follows visual and logical order.** When a popup or overlay opens, move focus into it; on close, return focus to the trigger. Content outside a modal must not be read accidentally. When an error appears, move to the error summary or the erroneous field and read it. Announce dynamic updates appropriately without rereading the whole page.
- **Group and provide custom actions.** When a list row is clickable as a whole and also contains several small buttons, design a clear screen-reader structure: either each control is separately focusable or the row exposes custom actions. Avoid rereading synonymous text. Hide decorative images and redundant icons so they consume no focus.
- **Everything must be operable without gesture-only paths.** Every operation available only through dragging, two-finger rotation, long-press, or swiping needs a button, menu, or other alternative. Screen-reader users can use adjustable controls, an actions menu, or custom actions.
- **Test with real assistive technology.** Turn the screen off or cover it and complete core flows. Listen to each item with the actual screen reader; do not rely on automated scans alone.

### Vision: text, contrast, color, and magnification

- **Contrast:** WCAG 2.2 AA requires at least **4.5:1 for normal text** and at least **3:1 for large text** (about **18pt regular or 14pt bold**; equivalent sizes apply for CJK). Do not round ratios: **4.499 does not pass**. Material 3 also uses 4.5:1 for small text and 3:1 for large text or graphics. HarmonyOS's experience standard requires body text **>4.5:1** and titles/icons **>3:1**. Measure the actual background, including gradients, images, and translucent materials; never trust design-tool labels alone.
- **Never use color alone.** Errors need an icon, text, and a clear location. Selected items use a check, fill, or underline as well as color. Links within body text must be distinguishable by underline or sufficient contrast/weight. Charts need patterns, labels, or a table alternative.
- **Text enlargement:** support the system's maximum font size on critical paths without truncating buttons or key numbers. Allow scaled layout, wrapping, and vertical stacking. Apple encourages supporting very large accessibility sizes. Android uses `sp` and must be tested at increased font scale. Check system font-size levels on HarmonyOS and Xiaomi as well.
- **Typography and readability:** avoid extremely small or thin text, long all-caps paragraphs, and tightly spaced type. Selectable or copyable text still needs adequate contrast and line spacing. Under high-contrast and bold-text settings, text must not overlap.
- **Magnifier and zoom:** support system zoom. Offer enlarged text or a data-table alternative for necessary image or chart content. Do not put essential information inside images that cannot be enlarged.
- **H5 and mini-programs:** meet WCAG 2.2 AA contrast and visible non-text/focus requirements. Custom mini-program components must provide focusable, screen-reader-readable semantics.

### Hearing, motor, cognitive, and situational ability

- **Hearing:** provide captions or transcripts for video and voice content. Pair audio alerts with visual or haptic cues, allow pause, progress control, and independent volume. Do not assume users can hear clearly or distinguish tones. See `gesture-haptics-and-sound` for accessible haptic patterns.
- **Motor and dexterity:** meet platform touch-target sizes. Prefer simple taps and long-presses; avoid requiring rapid repeated dragging, two-finger rotation, precise pinch, or mandatory horizontal swiping. Support external keyboards, Voice Control/Switch Control, and Android Switch Access. Make erroneous input undoable and reduce steps that require simultaneous actions.
- **Cognitive:** keep layouts consistent, language plain, flows short, and the next step clear. Never add artificial countdowns or automatically advance important pages. Essential timed tasks can be extended or paused. Use confirmation, undo, and drafts to reduce anxiety. Avoid distracting autoplay.
- **Language and context:** support screen readers, magnification, landscape, one-handed use, weak networks, and low battery. Users must still be able to complete tasks in noisy environments or when they cannot look at the screen. For users with literacy differences, use short clear sentences and pair icons with text; never leave bare icons as the only label.
- **Reduced motion and transparency:** when the system disables transparent or motion effects, state and hierarchy must stay clear. Follow `interaction-motion` for Reduce Motion behavior and `app-visual-roles-and-icons` for fallback roles, contrast, and material substitution.

### Accessibility acceptance matrix

Spot-check at least these rows in every design review.

| Setting or tool | What to check |
|---|---|
| VoiceOver / TalkBack / system screen reader | Order, names, roles, states, error announcements; modal focus entry and return; every action has an alternative path. |
| Maximum font size / Bold Text | Critical paths remain complete, buttons are tappable, key information is not truncated, and nothing overlaps. |
| Increase Contrast / high contrast | Text, borders, icons, and selected states remain distinguishable; translucent materials do not swallow content. |
| Reduce Motion | Parallax, automatic bouncing, and large movement are disabled; transitions are not required to understand state. Follow `interaction-motion`. |
| Reduce Transparency / dark mode | Contrast, hierarchy, and status colors remain clear; images are not distorted. Roles follow `app-visual-roles-and-icons`. |
| Color Filters / grayscale | State, required fields, and errors are not conveyed by color alone. |
| External keyboard / mouse / trackpad | Focus is visible, order is correct, every scroll area is usable, hover has a focus equivalent, and context menus work where provided. |
| One-handed use / different grips | Primary actions are reachable and do not collide with edge system gestures. |

## Related skills

- **App entry and review:** `app-experience-foundations` is the entry for scope and flows; `app-review-and-handoff` covers review, evidence, and source routing.
- **App neighbors:** `app-visual-roles-and-icons` owns shared fallback roles and material substitution; `app-layout-and-touch` owns touch targets, large text, and hardware input; `app-feedback-and-states` owns visible feedback and page states.
- **Cross-family:** `web-accessibility-and-themes`, `web-permissions-and-trust`, `web-keyboard-focus-and-dialogs`, and `web-responsive-and-input` own browser H5 behavior; `gesture-haptics-and-sound` and `interaction-motion` own accessible haptics and reduced-motion behavior.
- **Implementation:** use `code-change-practices`.

## Sources and provenance

Official guidance consulted at the **2026-12-18 (Asia/Shanghai)** baseline:

- Apple HIG: [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility), [Privacy](https://developer.apple.com/design/human-interface-guidelines/privacy), [Inclusion](https://developer.apple.com/design/human-interface-guidelines/inclusion), [Writing](https://developer.apple.com/design/human-interface-guidelines/writing).
- Google: [Material 3 designing for accessibility](https://m3.material.io/foundations/designing/structure); Android: [Accessibility — apps](https://developer.android.com/guide/topics/ui/accessibility/apps).
- HarmonyOS: [General app UX experience standard V31, updated 2026-10-28](https://developer.huawei.com/consumer/cn/doc/design-guides/ux-guidelines-general-0000001760708152); Xiaomi: [Large-screen app UX experience standard, updated 2025-07-31](https://dev.mi.com/xiaomihyperos/documentation/detail?pId=2040).
- W3C: [Understanding SC 1.4.3: Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html); Tencent: [WeChat Mini Program Design Guide, updated 2026-04-20](https://developers.weixin.qq.com/miniprogram/design/?lang=en).

Named platform requirements, thresholds, permission mechanisms, and assistive behaviors are official guidance from their cited owners. The permission-matrix template, wording guidance, review matrix, and synthesis are team baseline. Platform names are trademarks of their owners.
