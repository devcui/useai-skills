---
name: ci-cd-and-automation
description: "Use when creating or reviewing continuous integration and delivery automation, choosing blocking quality gates, feeding CI failures back into a safe fix loop, or planning previews, staged rollouts, and rollback; adapts the pipeline to repository commands and hands testing, delivery, and launch decisions to their owning skills."
metadata:
  author: "Addy Osmani"
  version: "0.6.20"
  license: "MIT"
  source: "https://github.com/addyosmani/agent-skills"
  source_commit: "6d9652ef3c1d10676d2bd61284e66c86cd3c6b41"
  upstream_path: "skills/ci-cd-and-automation"
---

# CI/CD and Automation

## Overview

Automate the checks the project adopts so a change reaches production only after its required gates pass. CI/CD is the enforcement mechanism for the other skills — it catches what humans and agents miss, and it does so consistently for every change covered by the policy.

**Shift Left:** Catch problems as early in the pipeline as possible. A bug caught in linting costs minutes; the same bug caught in production costs hours. Move checks upstream — static analysis before tests, tests before staging, staging before production.

**Faster is Safer:** Smaller batches and more frequent releases reduce risk, not increase it. A deployment with 3 changes is easier to debug than one with 30. Frequent releases build confidence in the release process itself.

## USEAI boundaries

- Use this skill only when CI/CD setup or changes are in the accepted scope. Editing workflows, secrets, branch protection, or deployment credentials needs the repository's actual policy and the user's authorization; do not infer permission from this skill.
- Pipeline checks must come from the repository's commands and the choices made in `testing-strategy` and `constraint-driven-development`. This skill does not require every example stage on every project and does not turn coverage into a default requirement.
- `delivery-and-review-workflow` owns scope, review order, and commit rules. This skill must not commit, push, merge, approve, or deploy on its own; it describes automation the team may configure or an authorized workflow may run.
- Pipeline security follows `error-handling-and-diagnostics` and the repository's secret policy. Runtime signals and launch gates belong to `observability-and-instrumentation` and `shipping-and-launch`.
- The YAML below is an illustrative template, not proof that a specific action version is current. Its action pins and lockfile-installed deploy CLI reflect the checked snapshot of 2026-12-21; review them deliberately, verify names, versions, permissions, and provider syntax against official sources, and never fetch an unpinned CLI in a job that receives secrets. Each example uses or assumes top-level `permissions: contents: read`; add only the scopes the job needs.

## When to Use

- Setting up a new project's CI pipeline
- Adding or modifying automated checks
- Configuring deployment pipelines
- When a change should trigger automated verification
- Debugging CI failures

## The Quality Gate Pipeline

A typical pipeline is below. Select the checks the repository actually owns or the accepted task requires; omit or combine inapplicable stages instead of imposing the whole example on every project:

```
Pull Request Opened
    │
    ▼
┌─────────────────┐
│   LINT CHECK     │  eslint, prettier
│   ↓ pass         │
│   TYPE CHECK     │  tsc --noEmit
│   ↓ pass         │
│   UNIT TESTS     │  jest/vitest
│   ↓ pass         │
│   BUILD          │  npm run build
│   ↓ pass         │
│   INTEGRATION    │  API/DB tests
│   ↓ pass         │
│   E2E (optional) │  Playwright/Cypress
│   ↓ pass         │
│   SECURITY AUDIT │  npm audit
│   ↓ pass         │
│   BUNDLE SIZE    │  bundlesize check
└─────────────────┘
    │
    ▼
  Ready for review
```

Once the team adopts a gate, do not silently skip, disable, or weaken it. If lint fails, fix lint; if a test fails, find and fix the cause. A gate the team has not adopted is not created without accepted scope.

## GitHub Actions Configuration

### Basic CI Pipeline

```yaml
# .github/workflows/ci.yml
name: CI

permissions:
  contents: read

on:
  pull_request:
    branches: [main]
  push:
    branches: [main]

jobs:
  quality:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@d23441a48e516b6c34aea4fa41551a30e30af803 # v6

      - uses: actions/setup-node@249970729cb0ef3589644e2896645e5dc5ba9c38 # v6
        with:
          node-version: '22'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Lint
        run: npm run lint

      - name: Type check
        run: ./node_modules/.bin/tsc --noEmit

      - name: Test
        run: npm test

      - name: Build
        run: npm run build

      - name: Security audit
        run: npm audit --audit-level=high
```

### With Database Integration Tests

```yaml
# Job excerpt; add top-level permissions: contents: read in the complete workflow.
  integration:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:16
        env:
          POSTGRES_DB: testdb
          POSTGRES_USER: ci_user
          POSTGRES_PASSWORD: ${{ secrets.CI_DB_PASSWORD }}
        ports:
          - 5432:5432
        options: >-
          --health-cmd pg_isready
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5

    steps:
      - uses: actions/checkout@d23441a48e516b6c34aea4fa41551a30e30af803 # v6
      - uses: actions/setup-node@249970729cb0ef3589644e2896645e5dc5ba9c38 # v6
        with:
          node-version: '22'
          cache: 'npm'
      - run: npm ci
      - name: Run migrations
        run: ./node_modules/.bin/prisma migrate deploy
        env:
          DATABASE_URL: postgresql://ci_user:${{ secrets.CI_DB_PASSWORD }}@localhost:5432/testdb
      - name: Integration tests
        run: npm run test:integration
        env:
          DATABASE_URL: postgresql://ci_user:${{ secrets.CI_DB_PASSWORD }}@localhost:5432/testdb
```

> **Note:** Even for CI-only test databases, use GitHub Secrets for credentials rather than hardcoding values. This builds good habits and prevents accidental reuse of test credentials in other contexts.

### E2E Tests

```yaml
# Job excerpt; add top-level permissions: contents: read in the complete workflow.
  e2e:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@d23441a48e516b6c34aea4fa41551a30e30af803 # v6
      - uses: actions/setup-node@249970729cb0ef3589644e2896645e5dc5ba9c38 # v6
        with:
          node-version: '22'
          cache: 'npm'
      - run: npm ci
      - name: Install Playwright
        run: ./node_modules/.bin/playwright install --with-deps chromium
      - name: Build
        run: npm run build
      - name: Run E2E tests
        run: ./node_modules/.bin/playwright test
      - uses: actions/upload-artifact@b7c566a772e6b6bfb58ed0dc250532a479d7789f # v6
        if: failure()
        with:
          name: playwright-report
          path: playwright-report/
```

## Feeding CI Failures Back to Agents

The power of CI with AI agents is the feedback loop. When CI fails:

```
CI fails
    │
    ▼
Copy the failure output
    │
    ▼
Feed it to the agent:
"The CI pipeline failed with this error:
[paste specific error]
Fix the issue and verify locally before any approved commit or push."
    │
    ▼
Agent fixes → runs the authorized checks → the user or CI starts the next pipeline under repository policy
```

**Key patterns:**

```
Lint failure → Agent runs the repository's lint fix, reviews the diff, and reruns affected checks; it does not commit unless asked
Type error  → Agent reads the error location and fixes the type
Test failure → Agent follows `evidence-and-troubleshooting` and `testing-strategy`
Build error → Agent checks config and dependencies
```

## Deployment Strategies

### Preview Deployments

When the project supports preview deployments and the accepted task includes them, a preview can provide manual test evidence:

```yaml
# Job excerpt; add top-level permissions: contents: read in the complete workflow.
# Install the pinned Vercel CLI as a devDependency so npm ci supplies it.
deploy-preview:
  runs-on: ubuntu-latest
  if: github.event_name == 'pull_request'
  steps:
    - uses: actions/checkout@d23441a48e516b6c34aea4fa41551a30e30af803 # v6
    - run: npm ci
    - name: Deploy preview
      env:
        VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
      run: ./node_modules/.bin/vercel deploy --token "$VERCEL_TOKEN"
```

### Feature Flags

Feature flags decouple deployment from release. Deploy incomplete or risky features behind flags so you can:

- **Ship code without enabling it.** Merge to main early, enable when ready.
- **Roll back without redeploying.** Disable the flag instead of reverting code.
- **Canary new features.** Enable for 1% of users, then 10%, then 100%.
- **Run A/B tests.** Compare behavior with and without the feature.

```typescript
// Simple feature flag pattern
if (featureFlags.isEnabled('new-checkout-flow', { userId })) {
  return renderNewCheckout();
}
return renderLegacyCheckout();
```

**Flag lifecycle:** Create → Enable for testing → Canary → Full rollout → Remove the flag and dead code. Flags that live forever become technical debt — set a cleanup date when you create them.

### Staged Rollouts

```
PR merged to main
    │
    ▼
  Staging deployment (auto)
    │ Manual verification
    ▼
  Production deployment (manual trigger or auto after staging)
    │
    ▼
  Monitor for errors (15-minute window)
    │
    ├── Errors detected → Rollback
    └── Clean → Done
```

### Rollback Plan

Before a rollout, define the rollback or roll-forward path and when to use it. A deployment that cannot be reversed immediately must say what state or data would be affected and how it would be recovered:

```yaml
# Manual rollback workflow
name: Rollback
permissions:
  contents: read
on:
  workflow_dispatch:
    inputs:
      version:
        description: 'Version to rollback to'
        required: true

jobs:
  rollback:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@d23441a48e516b6c34aea4fa41551a30e30af803 # v6
      - uses: actions/setup-node@249970729cb0ef3589644e2896645e5dc5ba9c38 # v6
        with:
          node-version: '22'
          cache: 'npm'
      - run: npm ci
      - name: Rollback deployment
        env:
          VERSION: ${{ inputs.version }}
          VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
        run: |
          # Use the lockfile-installed CLI and pass the version through env,
          # never interpolate it into the script (shell injection). The runner
          # has no Vercel login, so the CLI needs the token explicitly.
          ./node_modules/.bin/vercel rollback "$VERSION" --token "$VERCEL_TOKEN" --yes
```

## Environment Management

```
.env.example       → Committed (template for developers)
.env                → NOT committed (local development)
.env.test           → Committed (test environment, no real secrets)
CI secrets          → Stored in GitHub Secrets / vault
Production secrets  → Stored in deployment platform / vault
```

CI should never have production secrets. Use separate secrets for CI testing.

A fresh worktree or CI checkout omits gitignored fixtures (`.env`, seed data, generated demo content). Provision them explicitly before the quality gate runs, or the gate validates a different environment than you think it does.

## Automation Beyond CI

### Dependabot / Renovate

```yaml
# .github/dependabot.yml
version: 2
updates:
  - package-ecosystem: npm
    directory: /
    schedule:
      interval: weekly
    open-pull-requests-limit: 5
```

### Build Cop Role

Designate someone responsible for keeping CI green. When the build breaks, the Build Cop's job is to fix or revert — not the person whose change caused the break. This prevents broken builds from accumulating while everyone assumes someone else will fix it.

### PR Checks

These are common team-chosen protections, not USEAI defaults; adopt only through repository policy:

- **Required reviews:** Set the reviewers the team requires before merge.
- **Required status checks:** Name the CI checks that block merge.
- **Branch protection:** Prevent force-pushes to shared branches.
- **Auto-merge:** Enable only when the team has accepted auto-merge and its approval rules.

## CI Optimization

When the pipeline exceeds 10 minutes, apply these strategies in order of impact:

```
Slow CI pipeline?
├── Cache dependencies
│   └── Use the setup-node cache option (or actions/cache) for the package manager cache, not node_modules
├── Run jobs in parallel
│   └── Split lint, typecheck, test, build into separate parallel jobs
├── Only run what changed
│   └── Use path filters to skip unrelated jobs (e.g., skip e2e for docs-only PRs)
├── Use matrix builds
│   └── Shard test suites across multiple runners
├── Optimize the test suite
│   └── Remove slow tests from the critical path, run them on a schedule instead
└── Use larger runners
    └── GitHub-hosted larger runners or self-hosted for CPU-heavy builds
```

**Example: caching and parallelism**
```yaml
jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@d23441a48e516b6c34aea4fa41551a30e30af803 # v6
      - uses: actions/setup-node@249970729cb0ef3589644e2896645e5dc5ba9c38 # v6
        with: { node-version: '22', cache: 'npm' }
      - run: npm ci
      - run: npm run lint

  typecheck:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@d23441a48e516b6c34aea4fa41551a30e30af803 # v6
      - uses: actions/setup-node@249970729cb0ef3589644e2896645e5dc5ba9c38 # v6
        with: { node-version: '22', cache: 'npm' }
      - run: npm ci
      - run: ./node_modules/.bin/tsc --noEmit

  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@d23441a48e516b6c34aea4fa41551a30e30af803 # v6
      - uses: actions/setup-node@249970729cb0ef3589644e2896645e5dc5ba9c38 # v6
        with: { node-version: '22', cache: 'npm' }
      - run: npm ci
      - run: npm test
```

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "CI is too slow" | Optimize the pipeline (see CI Optimization above), don't skip it. A 5-minute pipeline prevents hours of debugging. |
| "This change is trivial, skip CI" | Trivial changes break builds. CI is fast for trivial changes anyway. |
| "The test is flaky, just re-run" | Flaky tests mask real bugs and waste everyone's time. Fix the flakiness. |
| "We'll add CI later" | Projects without CI accumulate broken states. Set it up on day one. |
| "Manual testing is enough" | Manual testing doesn't scale and isn't repeatable. Automate what you can. |

## Red Flags

- No CI pipeline in the project
- CI failures ignored or silenced
- Tests disabled in CI to make the pipeline pass
- Production deploys without staging verification
- No rollback mechanism
- Secrets stored in code or CI config files (not secrets manager)
- Long CI times with no optimization effort

## Verification

After setting up or modifying CI:

- [ ] The repository's accepted gates are present and example stages that do not apply are recorded as omitted
- [ ] The pipeline runs on the triggers the repository adopted
- [ ] Adopted blocking gates block merge; warning-only checks are labeled as such
- [ ] CI results feed back into the development loop
- [ ] Secrets are stored in the repository's secrets manager, not in code or logs
- [ ] Deployment has a rollback or recovery path where the accepted launch plan requires one
- [ ] Feedback time fits the team's agreed budget, or the remaining delay and its owner are recorded

## Related skills

- `constraint-driven-development` - decides which quality gates the project owns and how weakening them is detected.
- `testing-strategy` - selects the least costly effective test layers and the validation cadence.
- `delivery-and-review-workflow` - accepted scope, one-pass delivery, review, and commit rules.
- `observability-and-instrumentation` - logs, metrics, traces, alerts, and runbooks for production.
- `shipping-and-launch` - rollout, verification, and rollback plans.
- `error-handling-and-diagnostics` - safe diagnostics, secret handling, and failure reporting.
- `evidence-and-troubleshooting` - diagnosing failing checks and external resources from current evidence.
