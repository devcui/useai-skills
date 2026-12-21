---
name: shipping-and-launch
description: "Use when preparing a production launch, staged rollout, feature-flag release, post-deploy verification, or rollback plan; turns code, security, performance, accessibility, infrastructure, and support checks into explicit launch gates while keeping accepted scope and repository conventions authoritative."
metadata:
  author: "Addy Osmani"
  version: "0.6.20"
  license: "MIT"
  source: "https://github.com/addyosmani/agent-skills"
  source_commit: "6d9652ef3c1d10676d2bd61284e66c86cd3c6b41"
  upstream_path: "skills/shipping-and-launch"
---

# Shipping and Launch

## Overview

Ship with confidence. The goal is not just to deploy — it's to deploy safely, with monitoring in place, a rollback or recovery plan ready, and a clear understanding of what success looks like. Match reversibility, observability, and rollout pace to the change's risk; not every change needs a feature flag or can be reversed instantly.

## USEAI boundaries

- Treat the checklist as prompts for selecting this project's real launch gates, not as new scope. Apply only items relevant to the accepted release and the surfaces it changes; record skipped or inapplicable items instead of blindly checking them.
- `testing-strategy` decides which checks are required and when they run. Do not add or repeat tests just to satisfy an example here, and do not call a launch ready while a required check is failing or unverified.
- Repository conventions and the currently adopted USEAI design, accessibility, privacy, and engineering skills own their details. The accessibility, performance, security, and documentation bullets below are reminders, not a second set of limits; where an example uses an older or narrower baseline, the owning skill or accepted contract takes precedence.
- `delivery-and-review-workflow` owns scope, review, and commits. Deployment, rollback, branch changes, or pushes happen only through the user's authorized mechanism; this skill must not commit, push, merge, or deploy by itself.
- Thresholds and time windows in this skill are upstream team-chosen examples, not universal requirements. Replace them with the service's SLO, historical baseline, provider limits, or the value the user accepts. If no baseline exists, define one before gating rollout.
- Monitoring and instrumentation follow `observability-and-instrumentation` and `error-handling-and-diagnostics`; redact or omit secrets and unnecessary personal data from reports and logs.

## When to Use

- Deploying a feature to production for the first time
- Releasing a significant change to users
- Migrating data or infrastructure
- Opening a beta or early access program
- Any deployment with meaningful risk to users, data, or availability

## The Pre-Launch Checklist

### Code Quality

- [ ] Every check required by `testing-strategy` and repository policy passes; only non-required or inapplicable items may be recorded as skipped, with a reason
- [ ] Build succeeds and warnings are triaged under repository policy
- [ ] Required lint and type checks pass
- [ ] Any review required by the user or repository policy is complete
- [ ] No unresolved TODO or debug output remains on a path that `code-change-practices` or the accepted scope requires to be clean
- [ ] Error handling covers the accepted failure modes under `error-handling-and-diagnostics`

### Security

- [ ] No secrets in code or version control
- [ ] The ecosystem's dependency audit (`npm audit`, `pip-audit`, `cargo audit`, ...) shows no critical or high vulnerabilities
- [ ] Input validation on all user-facing endpoints
- [ ] Authentication and authorization checks in place
- [ ] Security headers configured (CSP, HSTS, etc.)
- [ ] Rate limiting on authentication endpoints
- [ ] CORS configured to specific origins (not wildcard)

### Performance

- [ ] Core Web Vitals within "Good" thresholds
- [ ] No N+1 queries in critical paths
- [ ] Images optimized (compression, responsive sizes, lazy loading)
- [ ] Bundle size within budget
- [ ] Database queries have appropriate indexes
- [ ] Caching configured for static assets and repeated queries

### Accessibility

- [ ] Keyboard navigation works for all interactive elements
- [ ] Screen reader can convey page content and structure
- [ ] Color contrast and other accessibility criteria meet the version and acceptance criteria owned by the applicable USEAI web or app skills
- [ ] Focus management correct for modals and dynamic content
- [ ] Error messages are descriptive and associated with form fields
- [ ] Applicable automated accessibility checks pass; known automated-tool limits are covered by the required manual or assistive-technology evidence

### Infrastructure

- [ ] Environment variables set in production
- [ ] Database migrations applied (or ready to apply)
- [ ] DNS and SSL configured
- [ ] CDN configured for static assets
- [ ] Logging and error reporting configured
- [ ] Health check endpoint exists and responds

### Documentation

- [ ] Documentation required by the repository convention or accepted scope is current; do not create duplicate docs, ADRs, or changelog entries just to tick this list

## Feature Flag Strategy

Use feature flags to decouple deployment from release when the project has a flag system and the risk justifies staged exposure:

```typescript
// Feature flag check
const flags = await getFeatureFlags(userId);

if (flags.taskSharing) {
  // New feature: task sharing
  return <TaskSharingPanel task={task} />;
}

// Default: existing behavior
return null;
```

**Feature flag lifecycle:**

```
1. DEPLOY with flag OFF     → Code is in production but inactive
2. ENABLE for team/beta     → Internal testing in production environment
3. GRADUAL ROLLOUT          → 5% → 25% → 50% → 100% of users
4. MONITOR at each stage    → Watch error rates, performance, user feedback
5. CLEAN UP                 → Remove flag and dead code path after full rollout
```

**Rules:**
- Every feature flag has an owner and an expiration date or review date
- Clean up flags within the team's agreed window after full rollout
- Don't nest feature flags (creates exponential combinations)
- Test both flag states (on and off) in CI

## Staged Rollout

### The Rollout Sequence

```
1. DEPLOY to staging
   └── Full test suite in staging environment
   └── Manual smoke test of critical flows

2. DEPLOY to production (feature flag OFF)
   └── Verify deployment succeeded (health check)
   └── Check error monitoring (no new errors)

3. ENABLE for team (flag ON for internal users)
   └── Team uses the feature in production
   └── 24-hour monitoring window

4. CANARY rollout (flag ON for 5% of users)
   └── Monitor error rates, latency, user behavior
   └── Compare metrics: canary vs. baseline
   └── 24-48 hour monitoring window
   └── Advance only if all thresholds pass (see table below)

5. GRADUAL increase (25% -> 50% -> 100%)
   └── Same monitoring at each step
   └── Ability to roll back to previous percentage at any point

6. FULL rollout (flag ON for all users)
   └── Monitor for 1 week
   └── Clean up feature flag
```

### Example Rollout Decision Thresholds

These are illustrative team baselines for deciding whether to advance, hold, or roll back. Replace them with the service's SLO, historical baseline, or a value the user accepts; do not present them as universal requirements:

| Metric | Advance (green) | Hold and investigate (yellow) | Roll back (red) |
|--------|-----------------|-------------------------------|-----------------|
| Error rate | Within 10% of baseline | 10-100% above baseline | >2x baseline |
| P95 latency | Within 20% of baseline | 20-50% above baseline | >50% above baseline |
| Client JS errors | No new error types | New errors at <0.1% of sessions | New errors at >0.1% of sessions |
| Business metrics | Neutral or positive | Decline <5% (may be noise) | Decline >5% |

### When to Roll Back

Roll back immediately if:
- Error rate increases by more than 2x baseline
- P95 latency increases by more than 50%
- User-reported issues spike
- Data integrity issues detected
- Security vulnerability discovered

## Monitoring and Observability

### What to Monitor

```
Application metrics:
├── Error rate (total and by endpoint)
├── Response time (p50, p95, p99)
├── Request volume
├── Active users
└── Key business metrics (conversion, engagement)

Infrastructure metrics:
├── CPU and memory utilization
├── Database connection pool usage
├── Disk space
├── Network latency
└── Queue depth (if applicable)

Client metrics:
├── Core Web Vitals (LCP, INP, CLS)
├── JavaScript errors
├── API error rates from client perspective
└── Page load time
```

### Error Reporting

Report only allowlisted fields. Generate the correlation ID internally, or accept an incoming ID only from a trusted ingress after strict character and length validation; an arbitrary `x-request-id` header is untrusted input. Do not send raw errors, stack traces, query strings, user or payment identifiers, tokens, or request bodies to clients or shared telemetry; redact local diagnostics under `error-handling-and-diagnostics`.

```typescript
// Client boundary: report an allowlisted classification, not user or page data.
class ErrorBoundary extends React.Component<React.PropsWithChildren> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    reportError({
      event: 'ui_error_boundary',
      errorKind: classifyError(error), // fixed enum; not raw error.message
      componentStack: redactDiagnosticText(info.componentStack),
      correlationId: currentSafeCorrelationId(), // generated at the trusted boundary; never a user ID
    });
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback onRetry={() => this.setState({ hasError: false })} />;
    }
    return this.props.children;
  }
}

// Server boundary: no raw messages, URLs, query strings, or user IDs in telemetry or responses.
app.use((err: Error & { status?: number }, req: Request, res: Response, next: NextFunction) => {
  const status = trustedClientStatus(err); // only values derived from known error types
  const correlationId = validatedOrNewCorrelationId(req); // regenerate untrusted or malformed input
  if (status >= 400 && status < 500) {
    return res.status(status).json({
      error: { code: 'CLIENT_ERROR', message: 'The request could not be processed.' },
      correlationId,
    });
  }

  reportError({
    event: 'request_failed',
    errorKind: classifyError(err),
    method: req.method,
    route: allowlistedRoute(req), // route template only; never req.url or query
    correlationId,
  });

  // Don't expose internals to users
  res.status(500).json({
    error: { code: 'INTERNAL_ERROR', message: 'Something went wrong' },
    correlationId,
  });
});
```

### Post-Launch Verification

In the first hour after launch:

```
1. Check health endpoint returns 200
2. Check error monitoring dashboard (no new error types)
3. Check latency dashboard (no regression)
4. Test the critical user flow manually
5. Verify logs are flowing and readable
6. Confirm rollback mechanism works (dry run if possible)
```

## Error Budget Release Gate

If the service has an accepted error-budget policy, use its agreed thresholds. The ranges below are an example, not a universal rule:

```
Budget remaining > 20%  →  Ship normally; monitor closely
Budget remaining 0–20%  →  Slow rollouts only; no high-risk changes
Budget exhausted        →  Freeze feature work; focus entirely on reliability
Budget resets           →  Resume normal pace; bake in the fix that recovered it
```

A high burn rate during a canary (consuming budget faster than the baseline pace) is a **hold** signal in the rollout thresholds table above — treat it the same as an elevated error rate.

## Rollback Strategy

Define a rollback or recovery plan for each risky deployment before it happens. Where immediate rollback is impossible, state the recovery path and data impact:

```markdown
## Rollback Plan for [Feature/Release]

### Trigger Conditions
- Error rate > 2x baseline
- P95 latency > [X]ms
- User reports of [specific issue]

### Rollback Steps
1. Disable feature flag (if applicable)
   OR
1. Restore the previous version through the repository's authorized rollback or redeploy procedure; do not run `git push` without the user's permission
2. Verify rollback: health check, error monitoring
3. Communicate: notify team of rollback

### Database Considerations
- Migration [X] has a rollback: <verified command or runbook link>
- Data inserted by new feature: [preserved / cleaned up]

### Time to Rollback
- Feature flag: < 1 minute
- Redeploy previous version: < 5 minutes
- Database rollback: < 15 minutes
```
## Related skills

- `observability-and-instrumentation` - logging, metrics, traces, alerting rules, and runbooks.
- `ci-cd-and-automation` - pipeline gates, deployment automation, and rollback workflows.
- `testing-strategy` - required checks, validation cadence, and honest reporting of what was run.
- `evidence-and-troubleshooting` - current evidence when a launch check or external resource fails.
- `delivery-and-review-workflow` - accepted scope, one-pass delivery, review, and commit rules.
- `error-handling-and-diagnostics` - safe failures, diagnostics, and redaction.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "It works in staging, it'll work in production" | Production has different data, traffic patterns, and edge cases. Monitor after deploy. |
| "We don't need feature flags for this" | Not every change needs a flag, but a risky user-visible release needs a way to limit or undo its impact. Choose the simplest control that fits the risk. |
| "Monitoring is overhead" | Not having monitoring means you discover problems from user complaints instead of dashboards. |
| "We'll add monitoring later" | Add it before launch. You can't debug what you can't see. |
| "Rolling back is admitting failure" | Rolling back is responsible engineering. Shipping a broken feature is the failure. |
| "The error rate looks fine, let's keep shipping" | Check the burn rate, not just the current error rate. Consuming budget faster than baseline is a hold signal even when individual thresholds are green. |

## Red Flags

- Deploying without a rollback plan
- No monitoring or error reporting in production
- Big-bang releases (everything at once, no staging)
- Feature flags with no expiration or owner
- No one monitoring the deploy for the first hour
- Production environment configuration done by memory, not code
- "It's Friday afternoon, let's ship it"
- Error budget exhausted but feature work continues unchanged

## Verification

Before deploying:

- [ ] Applicable pre-launch checklist items are green or explicitly recorded as not applicable with a reason
- [ ] Feature flag configured (if applicable)
- [ ] Rollback plan documented
- [ ] Monitoring dashboards set up
- [ ] Team notified of deployment

After deploying:

- [ ] Health check returns 200
- [ ] Error rate is normal
- [ ] Latency is normal
- [ ] Critical user flow works
- [ ] Logs are flowing
- [ ] Rollback or recovery path is tested or verified ready where the accepted risk requires it

When the service has an accepted SLO and error-budget policy:

- [ ] Error budget policy in place: know what action to take when budget drops below 20% and when it's exhausted
