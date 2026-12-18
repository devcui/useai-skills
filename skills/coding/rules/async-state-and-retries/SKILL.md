---
name: async-state-and-retries
description: "Use when implementing or debugging user-facing async task state, progress and countdowns, request retries, polling for remote tasks, task ordering, subscriptions, caches, or query refresh; covers real remote progress, countdown expiry, honest terminal and unknown states, bounded retries, idempotency, cancellation, polling, state identity, targeted refresh, deduplication, and cache freshness."
metadata:
  author: "devcui"
  version: "1.0.0"
---

# Async State and Retries

- **Inputs:** the user-visible asynchronous flows; data sources and interface contracts (whether operations are idempotent, which failures are retryable, and whether the backend provides real progress or status queries); and the current state-handling code.
- **Outputs:** state sources and transitions; the allowed retry and polling policy; cancellation and termination conditions; what the user sees on failure; and the data contract needed for implementation.
- **Fallback:** when the interface provides no real progress, state, or idempotency guarantee, first fix the data or interface contract, or tell the user that only an unfinished or pending-confirmation state can be shown; never mask the gap with a UI timer. Hand implementation back to the coding rules (`code-clarity-and-types`, `error-handling-and-diagnostics`, `code-change-practices`); hand acceptance to `testing-strategy` and, for rendered UI evidence, `ui-evidence-and-recheck`.

## Task state, progress, and countdowns

- A running task renews its countdown only on real remote progress confirmed by the backend. A live worker process, CPU activity, a local heartbeat, or request completion alone is not progress.
- Countdown expiry ends the run as failed. If the remote outcome is unknown at expiry, report that the local run stopped at its deadline and that success is unconfirmed; never report success or imply that the remote side rolled back. If a real user-task deadline cannot be enforced, fix the server contract before displaying a countdown.
- Show determinate progress only from real stage or percentage values. Without them, show an indeterminate busy state or the last confirmed stage; never animate a percentage upward without backend data.
- Every task has explicit states for queued/running, paused/cancelled if supported, succeeded, failed, and deadline-exceeded. Show the last confirmed state and a safe correlation ID; do not expose internal stack traces, raw payloads, or secrets.
- Retry only failures classified as transient external interface errors. Missing progress alone is not an interface error: fix the progress/status data contract rather than labeling the job failed or resending it.
- Never suppress errors or hide a stuck or unknown state with an endless spinner, fake success, a delayed UI redraw, a timer, or a fixed retry count.

## Request retries, backoff, and polling

- Classify errors before retrying. Retry only transient failures (for example, a timeout, connection reset, 429, or a retryable 5xx) under the API contract; validation, authentication, authorization, not-found, and business-rule failures are returned to the caller or user, not retried.
- A request retry needs a bounded total budget: maximum attempts and elapsed time, cancellable waits, exponential backoff with jitter, and honoring `Retry-After`. Log each retry with structured attempt/reason/delay fields; when the budget is exhausted, raise the last error with enough safe context to debug. Do not retry forever or hide the final failure.
- Automatic retries are safe for idempotent reads. Retry a write only when the server enforces idempotency (for example, with an idempotency key or deduplication token) and the same operation can be safely confirmed. For a non-idempotent write or an unknown outcome after a timeout, do not blind-retry: query a read-only status/receipt endpoint and reconcile before offering any retry.
- For a user-facing task, waiting does not rescind its deadline: a transient request retry must fit inside the task's remaining budget and must never reset the task countdown or re-submit a successful task.
- Reading a real remote task's status by polling is allowed when no reliable push exists and the status endpoint is read-only and authoritative. Poll while the task is active and the view or tab is visible, with a bounded interval and backoff on transient errors; pause when hidden, stop at a terminal state, cancellation, or deadline, and resume with one immediate status read. Polling must not be used to disguise missing progress semantics, revive an expired run, or create work. Real-time push is preferred when available.

## Data identity, refresh, and deduplication

- Order task state by a monotonic server-issued identity (version, sequence, cursor, or equivalent). Do not decide freshness from message arrival time, local wall-clock timestamps, or response order; discard stale completions that would overwrite newer state.
- Refresh only the entity identified by `targetType + targetId`. Do not invalidate whole-page, whole-episode, or whole-canvas query roots; explicitly allow a successful mutation to refresh the narrow related queries whose data it changed.
- Suppress duplicate requests structurally: one subscription per topic, narrow query keys, one in-flight request per key, and an idempotency key for repeated write attempts. Time windows are not a deduplication mechanism and must not be used to paper over duplicate subscriptions or stuck state. Explicit, contract-driven polling and backoff intervals are separate from deduplication.
- Cache entries may serve reads only within their declared freshness and scope. Revalidate the affected target after a successful mutation or reconnect; do not treat cached data as fresh merely because it renders quickly.

## Pre-delivery checklist

- [ ] Each progress value, countdown, and final state can be traced to the real remote value it comes from; process liveness was not treated as progress.
- [ ] Expiry, cancellation, failure, and unknown outcomes each have an explicit presentation; no unknown outcome is written as success.
- [ ] Retries occur only for retryable transient failures and have a total time limit and attempt cap; non-idempotent writes, unknown outcomes, and user tasks are not blindly resent.
- [ ] If status polling is used, it is a read-only query of the real task status contract and has stopping conditions; polling or timers are not used to mask missing state sources.
- [ ] Stale responses cannot overwrite newer state; refresh touches only affected entities; duplicate requests are structurally suppressed.

## Related skills

- `web-task-flows-and-states`, `app-feedback-and-states` - Web task-flow and App feedback/page-state design for the visible states governed here.
- `error-handling-and-diagnostics` - explicit errors, safe diagnostics, and the boundary with request-level retry policy.
- `code-change-practices` - implementation planning, repository conventions, and scoped changes.
- `testing-strategy` - validation layers, cadence, and honest reporting of outcomes.
- `ui-evidence-and-recheck` - reproducible baseline evidence and same-condition rechecks for rendered UI.
