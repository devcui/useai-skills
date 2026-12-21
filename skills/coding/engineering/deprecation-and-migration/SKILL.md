---
name: deprecation-and-migration
description: "Use when replacing, sunsetting, migrating, or removing a system, API, feature, data shape, or dependency; decides between maintenance and removal, plans compatibility for independent consumers, and coordinates code, data, and documentation cleanup under USEAI scope and delivery rules."
metadata:
  author: "Addy Osmani"
  version: "0.6.20"
  license: "MIT"
  source: "https://github.com/addyosmani/agent-skills"
  source_commit: "6d9652ef3c1d10676d2bd61284e66c86cd3c6b41"
  upstream_path: "skills/deprecation-and-migration"
---

# Deprecation and Migration

## Overview

Code is a liability, not an asset. Every line of code has ongoing maintenance cost — bugs to fix, dependencies to update, security patches to apply, and new engineers to onboard. Deprecation is the discipline of removing code that no longer earns its keep, and migration is the process of moving users safely from the old to the new.

Most engineering organizations are good at building things. Few are good at removing them. This skill addresses that gap.

## USEAI boundaries

- Use this skill only when replacement, removal, sunsetting, or migration is in the accepted scope or the user asks to assess it. It does not authorize deleting unrelated code or expanding a migration.
- For in-repository callers with no independently deployed client, update the callers, replace the old path, and remove what the change makes obsolete in the same change. Do not leave a half-migrated internal path to keep the diff small; `delivery-and-review-workflow` owns one-pass delivery and removal of the replaced path.
- Independently deployed consumers, public contracts, database schemas, and live data may require additive stages. Treat those stages as one accepted migration plan when compatibility requires more than one deployment, and state the compatibility boundary, rollback or recovery path, and remaining cleanup before starting. Do not label ordinary deferred work as a migration phase.
- `delivery-and-review-workflow` owns review and commits, `testing-strategy` owns checks, `observability-and-instrumentation` supplies usage evidence, and `shipping-and-launch` owns rollout and rollback. This skill does not authorize commits, pushes, schema changes, or deletion by itself.

## When to Use

- Replacing an old system, API, or library with a new one
- Sunsetting a feature that's no longer needed
- Consolidating duplicate implementations
- Removing dead code that nobody owns but everybody depends on
- Planning the lifecycle of a new system (deprecation planning starts at design time)
- Deciding whether to maintain a legacy system or invest in migration

## Core Principles

### Code Is a Liability

Every line of code has ongoing cost: it needs tests, documentation, security patches, dependency updates, and mental overhead for anyone working nearby. The value of code is the functionality it provides, not the code itself. When the same functionality can be provided with less code, less complexity, or better abstractions — the old code should go.

### Hyrum's Law Makes Removal Hard

With enough users, every observable behavior becomes depended on — including bugs, timing quirks, and undocumented side effects. This is why deprecation requires active migration, not just announcement. Users can't "just switch" when they depend on behaviors the replacement doesn't replicate.

### Deprecation Planning Starts at Design Time

When building something new, ask: "How would we remove this in 3 years?" Systems designed with clean interfaces, feature flags, and minimal surface area are easier to deprecate than systems that leak implementation details everywhere.

## The Deprecation Decision

Before deprecating anything, answer these questions:

```
1. Does this system still provide unique value?
   → If yes, maintain it. If no, proceed.

2. How many users/consumers depend on it?
   → Quantify the migration scope.

3. Does a replacement exist?
   → If no, build the replacement first. Don't deprecate without an alternative.

4. What's the migration cost for each consumer?
   → If trivially automated, do it. If manual and high-effort, weigh against maintenance cost.

5. What's the ongoing maintenance cost of NOT deprecating?
   → Security risk, engineer time, opportunity cost of complexity.
```

## Compulsory vs Advisory Deprecation

| Type | When to Use | Mechanism |
|------|-------------|-----------|
| **Advisory** | Migration is optional, old system is stable | Warnings, documentation, nudges. Users migrate on their own timeline. |
| **Compulsory** | Old system has security issues, blocks progress, or maintenance cost is unsustainable | Hard deadline. Old system will be removed by date X. Provide migration tooling. |

**Default to advisory.** Use compulsory only when the maintenance cost or risk justifies forcing migration. Compulsory deprecation requires providing migration tooling, documentation, and support — you can't just announce a deadline.

## The Migration Process

### Step 1: Build the Replacement

Don't deprecate without a working alternative. The replacement must:

- Cover all critical use cases of the old system, with the updated in-repository callers and their checks as the evidence when the replacement is internal
- Have documentation and migration guides when independent consumers must take action
- Be verified for the accepted scope; for independently deployed consumers, be proven in production or through the accepted rollout phases before the old path is removed

### Step 2: Announce and Document

```markdown
## Deprecation Notice: OldService

**Status:** Deprecated as of 2025-03-01
**Replacement:** NewService (see migration guide below)
**Removal date:** Advisory — no hard deadline yet
**Reason:** OldService requires manual scaling and lacks observability.
            NewService handles both automatically.

### Migration Guide
1. Replace `import { client } from 'old-service'` with `import { client } from 'new-service'`
2. Update configuration (see examples below)
3. Run the migration verification script: `<your migration check command>`
```

### Step 3: Migrate Incrementally

For independently deployed consumers, migrate one at a time and verify each cutover. For callers inside the same codebase and release, replace all accepted call sites together and remove the old path under the one-pass rule above. For each migrated consumer:

```
1. Identify all touchpoints with the deprecated system
2. Update to use the replacement
3. Verify behavior matches (tests, integration checks)
4. Remove references to the old system
5. Confirm no regressions
```

**The Churn Rule:** If you own the infrastructure being deprecated, you are responsible for migrating your users — or providing backward-compatible updates that require no migration. Don't announce deprecation and leave users to figure it out.

### Step 4: Remove the Old System

Remove the old path after every independent consumer has migrated, or in the same change for in-repository callers that cannot run separately. Confirm that the replacement is verified for its accepted scope (and live, where independent consumers use it) and that the old path is no longer needed:

```
1. Verify zero active usage (metrics, logs, dependency analysis)
2. Remove the code
3. Remove associated tests, documentation, and configuration
4. Remove the deprecation notices
5. Celebrate — removing code is an achievement
```

## Migration Patterns

### Strangler Pattern

Run old and new systems in parallel. Route traffic incrementally from old to new. When the old system handles 0% of traffic, remove it.

```
Phase 1: New system handles 0%, old handles 100%
Phase 2: New system handles 10% (canary)
Phase 3: New system handles 50%
Phase 4: New system handles 100%, old system idle
Phase 5: Remove old system
```

### Adapter Pattern

Create an adapter that translates calls from the old interface to the new implementation. Consumers keep using the old interface while you migrate the backend.

```typescript
// Adapter: old interface, new implementation
class LegacyTaskService implements OldTaskAPI {
  constructor(private newService: NewTaskService) {}

  // Old method signature, delegates to new implementation
  getTask(id: number): OldTask {
    const task = this.newService.findById(String(id));
    return this.toOldFormat(task);
  }

  // Translate the new shape back into what old consumers expect
  private toOldFormat(task: Task): OldTask {
    return { id: Number(task.id), title: task.title, done: task.status === 'done' };
  }
}
```

### Feature Flag Migration

Use feature flags to switch consumers from old to new system one at a time:

```typescript
function getTaskService(userId: string): TaskService {
  if (featureFlags.isEnabled('new-task-service', { userId })) {
    return new NewTaskService();
  }
  return new OldTaskService();
}
```

### Database Schema Migrations (Expand/Contract)

A schema change is the riskiest migration because the data is the one thing you cannot roll back by reverting a deploy. The failure mode is coupling the schema change to the code change: rename a column in the same release that starts using the new name, and during the rollout window — when old and new code run at once — one of them is querying a column that doesn't exist. The fix is to **never change a column in place**. Migrate in additive phases so old and new code are both valid at every step.

```
EXPAND ──────────────→ MIGRATE ──────────────→ CONTRACT
add the new column,    backfill existing rows,  once no code reads the
nullable, alongside    dual-write old+new from  old column, drop it in
the old one            the app                  a later, separate deploy
```

**Worked example — renaming `name` to `full_name`:**

1. **Expand.** Add `full_name` as nullable. Deploy. (Old code ignores it; nothing breaks.)
2. **Dual-write.** App writes both `name` and `full_name` on every insert/update. Deploy.
3. **Backfill.** Copy `name → full_name` for existing rows, in batches, so you don't lock the table.
4. **Switch reads.** Point the app at `full_name`, keep writing both. Deploy and bake.
5. **Contract.** Stop writing `name`, then — in a *separate, later* deploy — drop the column.

Each pre-cutover step is independently deployable and keeps a restore point: if step 4 misbehaves, rolling the code back returns reads to the old column while `full_name` remains populated. The final contract drop is destructive: reverting code does not restore the column or its data, so it needs its own verified backup or forward-recovery plan. Record these phases in the accepted migration plan owned by `delivery-and-review-workflow`, and keep old and new code valid against the live schema at each deployment.

**Rules:**
- **Additive first, destructive last and alone.** Adds (new nullable column, new table, new index) are safe in any deploy; drops and renames get their own deploy *after* no code references the old shape.
- **Every migration has a tested recovery plan appropriate to the change.** Define rollback or forward recovery, including data impact, before merging. For a destructive step that cannot be reversed safely, record the approved forward recovery or verified restore procedure instead of inventing a destructive down migration.
- **Backfill in batches, off the hot path.** A single `UPDATE` over millions of rows locks the table; chunk it and throttle.
- **Build large indexes without blocking writes** (e.g. Postgres `CREATE INDEX CONCURRENTLY`).
- **Decouple from code by feature flag** when the cutover is risky, exactly as in the Feature Flag Migration pattern above.

These additive deployment rules apply to shared databases and independently deployed data or contracts. They do not override the requirement to finish all in-repository caller updates and old-path removal in the same accepted change.

## Zombie Code

Zombie code is code that nobody owns but everybody depends on. It's not actively maintained, has no clear owner, and accumulates security vulnerabilities and compatibility issues. Signs:

- No commits in 6+ months but active consumers exist
- No assigned maintainer or team
- Failing tests that nobody fixes
- Dependencies with known vulnerabilities that nobody updates
- Documentation that references systems that no longer exist

**Response:** Either assign an owner and maintain it properly, or deprecate it with a concrete migration plan. Zombie code cannot stay in limbo — it either gets investment or removal.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "It still works, why remove it?" | Working code that nobody maintains accumulates security debt and complexity. Maintenance cost grows silently. |
| "Someone might need it later" | If it's needed later, it can be rebuilt. Keeping unused code "just in case" costs more than rebuilding. |
| "The migration is too expensive" | Compare migration cost to ongoing maintenance cost over 2-3 years. Migration is usually cheaper long-term. |
| "We'll deprecate it after we finish the new system" | Deprecation planning starts at design time. By the time the new system is done, you'll have new priorities. Plan now. |
| "Users will migrate on their own" | They won't. Provide tooling, documentation, and incentives — or do the migration yourself (the Churn Rule). |
| "We can maintain both systems indefinitely" | Two systems doing the same thing is double the maintenance, testing, documentation, and onboarding cost. |
| "Just rename the column, it's one line" | During the rollout, old and new code run together — one will query a column that no longer exists. Expand/contract, never rename in place. |
| "I'll add the column and drop the old one in the same migration" | That couples a safe add to a destructive drop. Drops get their own deploy, after no code references the old shape. |
| "We'll write the rollback if we need it" | A migration with no tested recovery plan is unsafe to operate. Define and exercise rollback or forward recovery, including data impact, before merging; not every destructive step has a down path. |

## Red Flags

- Deprecated systems with no replacement available
- Deprecation announcements with no migration tooling or documentation
- "Soft" deprecation that's been advisory for years with no progress
- Zombie code with no owner and active consumers
- New features added to a deprecated system (invest in the replacement instead)
- Deprecation without measuring current usage
- Removing code without verifying zero active consumers
- A schema change and the code that depends on it shipped in the same deploy
- A column renamed or dropped in place rather than via expand/contract
- A migration merged with no tested rollback or forward-recovery plan, or a backfill that locks the table

## Verification

After completing a deprecation:

- [ ] For an internal replacement, all accepted call sites are updated and the obsolete old path is removed in the same change
- [ ] For independent consumers, the replacement covers critical use cases, is verified live through the accepted rollout, and a migration guide with concrete steps exists when they must take action
- [ ] Metrics or logs show that active independent consumers have migrated before their old path is removed
- [ ] Old code, tests, documentation, and configuration are fully removed
- [ ] No references to the deprecated system remain in the codebase
- [ ] Deprecation notices are removed (they served their purpose)

After a database schema migration:

- [ ] The change ships in additive phases (expand → backfill → contract), not a single in-place edit
- [ ] Old and new code are both valid against the schema at every deploy step
- [ ] Each migration has a tested rollback or forward-recovery plan that accounts for data impact; backfills run in throttled batches
- [ ] Irreversible destructive steps state the recovery path and do not rely on a claimed down migration
- [ ] Destructive steps (drop/rename) ship in their own deploy after no code references the old shape

## Related skills

- `delivery-and-review-workflow` - accepted scope, one-pass delivery, review, and commit rules.
- `code-change-practices` - minimal scoped changes, reuse, documentation, and dependency choices.
- `testing-strategy` - regression checks and the validation cadence for each migration step.
- `observability-and-instrumentation` - evidence of active usage and post-cutover health.
- `shipping-and-launch` - rollout, rollback, and recovery for risky cutovers.
- `codebase-design` - reshaping interfaces and removing pass-through or shallow modules.
- `minimal-complete-change` - removing what the accepted change makes unnecessary without drive-by cleanup.
