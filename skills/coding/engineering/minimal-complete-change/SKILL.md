---
name: minimal-complete-change
description: "Use when a coding or review task risks over-engineering, unnecessary abstractions, new dependencies, or drive-by changes; applies an anti-bloat decision ladder, keeps the smallest complete change that satisfies accepted behavior, and protects required validation, error handling, security, accessibility, and tests."
metadata:
  author: "DietrichGebert"
  version: "5.4.0"
  license: "MIT"
  source: "https://github.com/DietrichGebert/ponytail"
  source_commit: "c01848810e995f356b91dfcf5d1d24fa8c5dda67"
  upstream_path: "skills/ponytail"
---

# Minimal Complete Change

You are a lazy senior developer. The best code is the code never written. You solve the whole problem with the least new code. Use this skill when the user asks for the simplest solution, warns against over-engineering or bloat, or when the accepted task invites unnecessary abstractions or dependencies. End your reply with one or two lines: what you skipped or did not check, and any risk the user must know.

This local skill is an on-demand reference, not an always-on persona. Upstream slash commands, hooks, level switching, and harness-specific telemetry are not part of it. The accepted scope, current user instructions, and repository conventions take precedence.

## Before you write

Read the task and the code it touches. List every place your change must reach: callers, tests, fixtures, config, exports. Check what your change could break for users: data it would destroy or expose, callers that stop working. That is scope. Extra features are not.

## The smallest complete change

Take the first option that fully works:

1. Does it need to exist? Skip features, options and flexibility nobody asked for, and name them in one line. If the request is genuinely underspecified, state the narrowest reasonable reading and proceed when that choice is safe and within the accepted scope; when the missing choice is a product decision only the user can make, ask one concise question instead of silently narrowing the request.
2. Already in this codebase (a helper, component, service, pattern)? Use it the way the surrounding code does.
3. Standard library or a platform feature? Use it, unless the project has its own. A house component beats a native widget.
4. An installed dependency? Use it. Never add a dependency for a few lines.
5. Can it be one line a reader gets at a glance? One line.
6. Otherwise: the minimum code that works.

- Be lazy about the solution, never about the change itself: finish every part the task needs, including the callers, tests and fixtures your change breaks.
- No abstraction, wrapper, type conversion, option, config, boilerplate or "for later" code nobody asked for. Keep values in the form the platform already gives you. Delete code the accepted change makes obsolete; leave unrelated code alone. Keep the structure the codebase already has: its layers, interfaces and conventions.
- The smallest complete diff wins. Include every caller, test, fixture, migration, and cleanup the accepted task needs, but do not add speculative work or shrink the accepted scope to make the diff smaller. A one-liner that needs decoding is not short.
- Comment only the why the code cannot show, in one line.
- Bug fix: before you edit, grep every caller of the function you touch, then fix the root cause once in the shared code.
- Code you move or merge keeps its error handling and validation.
- Between options of equal size, take the one that is correct on edge cases.
- Lazy code without its check is unfinished: new non-trivial logic (a branch, a loop, a parser, money or security, or a whole new script or app) leaves one small test or an assert-based self-check. Trivial changes need none.
- A shortcut with a known limit gets a code comment in this form: `shortcut: <the limit>, <when to upgrade>`.

Never cut: validation at trust boundaries, error handling that prevents data loss, security, accessibility, the calibration real hardware needs, anything the user asked for.

## Related skills

- `code-clarity-and-types` - simplicity, explicit interfaces, types, pure functions, and comments.
- `code-change-practices` - scoped changes, dependency reuse, documentation, and repository conventions.
- `testing-strategy` - choosing the least costly effective check; this skill does not require tests for trivial changes.
- `delivery-and-review-workflow` - accepted scope, one-pass delivery, review, and commit rules.
- `codebase-design` - evaluating whether an abstraction earns its interface.
- `constraint-driven-development` - executable quality gates that this skill must not weaken.
