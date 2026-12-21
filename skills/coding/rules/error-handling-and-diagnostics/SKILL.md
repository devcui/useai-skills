---
name: error-handling-and-diagnostics
description: "Use when writing, reviewing, or modifying error handling, retry behavior, user-facing error messages, or diagnostic logging; covers explicit typed errors, no silent swallowing, actionable messages, root-cause fixes, accepted-scope protections that are not speculative fallbacks, safe user-visible messages, allowlisted structured server logs, no raw payload logging by default, and the retry-policy boundary."
metadata:
  author: "devcui"
  version: "1.0.1"
---

# Error Handling and Diagnostics

These rules define how failures are raised, kept visible, surfaced to users, and logged.

## Explicit errors and root causes

- Always raise errors explicitly and never swallow them silently.
- Use specific error types that say what failed and where.
- Avoid catch-all handlers that hide the root cause.
- Error messages must be clear and actionable.
- Address problems at their root cause, not at their symptoms.

## Accepted-scope safeguards are not speculative fallbacks

- Do not add speculative fallbacks, silent catches, or extra abstraction layers. When the accepted product, design, security, or accessibility requirements call for input protection, authentication, authorization, CSRF protection, duplicate-submit prevention, error recovery, offline preservation, permission degradation, or cancellation, those are concrete acceptance criteria, not unrequested scope creep.

## Retries, reconciliation, and async coordination

- For user-facing asynchronous tasks, subscriptions, polling, caches, and state ordering, follow `async-state-and-retries`. Do not duplicate its policy or replace it with a local timer or ad-hoc retry loop.
- Request-level retries belong to the implementation policy in `async-state-and-retries`: only transient external failures with a bounded total time, backoff, and cancellation are retryable. A write may be retried automatically only when the server enforces idempotency (for example, an idempotency key or deduplication token) or when a read-only status/receipt check reconciles the outcome first. Never blind-retry a non-idempotent write; when the outcome is unknown, surface the uncertainty with a safe correlation ID and let the user or an explicit reconciliation flow continue.

## Safe user-visible errors

- Make user-visible errors say what failed, what the user can do next, and a correlation ID or status code when it is safe to show. Do not echo credentials, tokens, secrets, full personal or payment identifiers, raw request parameters, or response bodies in user-visible messages, logs, URLs, or analytics.

## Structured server-side diagnostics

- Put detailed diagnostics in structured server-side logs with an explicit field allowlist, redaction, and least-privilege access. Raw payload logging is off by default and is allowed only as an explicitly approved, protected diagnostic action with retention limits; secrets are never logged at any level.
- Logging uses structured fields instead of interpolating dynamic values into message strings. Log retries, fallbacks, and degradations with reason and outcome; never make them silent.

## Related rules

- Request-level retry, backoff, idempotency, and cancellation policy: `async-state-and-retries`.
- Change workflow, scoped changes, and preserving accepted safeguards: `code-change-practices`.

## Related skills

- `async-state-and-retries` - request-level retry policy, backoff, idempotency, cancellation, polling, and async state.
- `code-change-practices` - change workflow, scoped changes, and preserving accepted safeguards.
- `code-clarity-and-types` - types, parameters, simplicity, and code clarity.
- `testing-strategy` - validation layers, cadence, and honest reporting of outcomes.
- `evidence-and-troubleshooting` - evidence discipline for diagnosing failures and external resources.
- `observability-and-instrumentation` - production logs, metrics, traces, alerts, and runbooks built on these safe-diagnostics rules.
