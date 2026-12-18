---
name: web-permissions-and-trust
description: "Design or review role and browser-capability permissions, denial recovery, consent and revocation, safe user-facing errors, user control, and consistent destructive actions in Web interfaces; use when an experience requests access, handles restricted or expired sessions, or needs trustworthy recovery copy."
metadata:
  author: "devcui"
  version: "1.0.0"
---

# Web permissions and trust

Retry timing, polling, and reconciliation are owned by `async-state-and-retries`; this skill covers the permission decision, recovery path, and user-facing trust signals.

## Role permissions and browser capabilities

- Request access only when needed, and never create a dead end.
- When a role or permission is insufficient, explain what is required, whom to ask, and whether the user can still read-only view or export existing data.
- Do not fake system dialogs or repeatedly loop a login prompt.
- After session expiry, restore the original location and unsent content after re-authentication when security rules allow.
- Apply the same on-demand rule to browser capabilities such as geolocation, camera, microphone, clipboard reading, notifications, and sensors.
- Request them only when the user actively uses the related feature and through the real browser permission prompt.
- First explain the purpose, what will be read, how long it remains in use, and the alternative if access is denied.
- Do not pre-request a bundle of permissions on page load.
- When file selection, manual input, paste, or an in-page hint can accomplish the task, do not make a sensitive permission the only entry.
- Distinguish denial, dismissal, and permanent blocking.
- Do not translate every generic error into "the user denied permission"; when the permission state is unknown, verify it before explaining.
- After one denial, keep usable alternatives available and do not immediately re-prompt in a loop.
- When access is explicitly blocked, explain how to recover in the browser's site-permission settings.
- Re-check when the user returns to the page, takes the action again, or retries, and keep a path that does not require that permission.
- Let users revoke access. After the user stops location, camera, or microphone access or turns notifications off, stop collecting, prompting, or pressing them to enable it again.
- When leaving the feature, stop non-essential collection and the indicator that it is in use, and delete or stop using temporary data that is no longer needed.
- Roles, data access, and account permissions still follow the first rule above.

## Errors, user control, and consistency

- User-visible errors state what happened, the next step, and a safely shareable correlation number or status.
- Never return stack traces, SQL, complete tokens, internal paths, or other people's data.
- Diagnostic log format and correlation-identifier implementation belong to `error-handling-and-diagnostics`; do not define log format here.
- Keep user control explicit and revocable for subscriptions, notifications, cookies and tracking, exports, deletion, and permission settings.
- Cancel and close labels must describe what actually happens; never use visual weight or pre-checked boxes to mislead.
- Before a user leaves a dirty form or unsaved changes, offer a clear choice to save, discard, or cancel.
- Be consistent. The same action, state, and term keep the same name and position across pages.
- Primary and destructive actions must be distinguishable both visually and semantically.
- Button text names the outcome, such as "Save changes" or "Delete draft", instead of a vague "OK" or "Submit".

## Related skills

- `web-task-flows-and-states` is the Web family entry for task flows and page states; `web-review-and-handoff` owns the `[S#]` source table and review route.
- `async-state-and-retries` owns retry timing, polling, and reconciliation; `error-handling-and-diagnostics` owns diagnostic log format and correlation-identifier implementation; `web-forms-and-recovery` covers preservation of unsent input and safe recovery.
