---
name: code-clarity-and-types
description: "Use when writing, reviewing, or modifying code for clarity and type safety; covers priorities, Clean Code, simplicity, explicit parameters, functions, types, imports, purity, comments, and the inputs, outputs, and fallback for accepted design, accessibility, privacy, and irreversible-operation requirements."
metadata:
  author: "devcui"
  version: "1.0.1"
---

# Code Clarity and Types

## Inputs, outputs, and fallback

- **Inputs:** the user's current requirements and accepted scope; current repository state and existing conventions; relevant design or experience handoffs; and acceptance items that must be preserved.
- **Outputs:** reviewable changes with a clear scope; explicit error handling; and the checks and risks that must be handed to validation.
- **Fallback:** if implementation breaks accepted design, accessibility, privacy, or irreversible-operation requirements, return to the relevant design or `async-state-and-retries` to settle a new plan; do not silently drop acceptance items.

## Code Style

- The user's current instructions, accepted scope, public contracts, and repository conventions precede the personal defaults below. Follow the repository style even when it differs from these defaults; do not use them to justify unrelated refactors.
- Strictly adhere to Clean Code principles when writing code.
- Aim for code that is concise, straightforward, and efficient; less code means a lower risk of issues.
- Follow DRY, KISS, and YAGNI only where they do not remove required behavior or usability.
- Avoid normalization techniques that make parameter passing ambiguous, opaque, or unclear.
- If there are fields, pass those fields. Do not clean strings, drop nulls, or introduce locals without a concrete reason.
- Reject generic paradigms and templated writing styles; avoid redundant encapsulation.
- Ambiguous expressions are prohibited. When a parameter could be interpreted in multiple ways, the API and its calling code must make the meaning explicit.
- Write comments in English only.
- Prefer functional code where it fits. Use classes for connectors and interfaces to external systems, or where the repository's framework and conventions already use them.
- Write pure functions by default. When runtime or framework integration requires mutable state, keep it local to the owning component and make transitions explicit.
- Type function parameters, returns, variables, and collections. Avoid untyped data and unnecessary generic types; use a generic only when it expresses a real, inferable type relationship.
- Create proper named types for complex data structures.
- Keep all imports at the top of the file.
- Write simple single-purpose functions. Do not add a boolean flag only to switch a function between two modes.
- Pass required data explicitly. Optional or default parameters are allowed only when omission has a clear meaning, the value is safe, and the choice follows the API or repository convention; never hide required inputs behind defaults.

## Related rules

- Error handling is defined in `error-handling-and-diagnostics`; tooling and dependencies, documentation, and the change workflow are defined in `code-change-practices`.

## Related skills

- `code-change-practices` - tooling, dependencies, documentation, and the change workflow.
- `error-handling-and-diagnostics` - explicit error handling, accepted-scope safeguards, and diagnostics.
- `async-state-and-retries` - async task state, request retries, polling, caches, and refresh behavior.
- `delivery-and-review-workflow` - scope, delivery, review-to-fix, and commit rules.
- `testing-strategy` - validation layers, cadence, and honest reporting of outcomes.
- `codebase-design` - deep-module interfaces, seams, adapters, and test surfaces.
- `minimal-complete-change` - avoiding speculative abstractions and unnecessary code while keeping required behavior.
