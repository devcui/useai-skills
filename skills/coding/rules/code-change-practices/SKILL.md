---
name: code-change-practices
description: "Use when planning or making code changes, choosing or installing dependencies, documenting code, or organizing modules; covers modern project manifests, project-environment installs, dependency reuse, code as primary documentation, no duplicate docs, reading current sources, business-concern modularity, minimal scoped changes, and matching repository style."
metadata:
  author: "devcui"
  version: "1.0.1"
---

# Code Change Practices

## Tooling and Dependencies

- Prefer modern project manifest files such as `pyproject.toml` and `package.json`.
- Install dependencies in the project environment, not globally.
- Add dependencies to project configuration files, not as one-off manual installs. Reuse an existing dependency when it already solves the problem.

## Documentation

- Code is the primary documentation. Use clear naming, types, and docstrings.
- Keep descriptions in the docstrings of the functions or classes they describe, not in separate files.
- Create separate documentation files only when a concept cannot be expressed clearly in code.
- Never duplicate documentation across files.
- Store knowledge as current state, not as a changelog of modifications.

## Design and Change Workflow

- Read the relevant documentation and the source of installed dependencies before guessing behavior.
- Solve problems from first principles rather than applying patch after patch.
- Before changing code, make business logic modular by business concern: keep logic for one concern in one module instead of splitting it across many files, and consolidate it into one module first if it is already split.
- Before adding new code, check whether the logic already exists.
- Before adding new code, consider which obsolete or redundant old code the change should remove to avoid mental clutter.
- Keep changes minimal and directly related to the accepted scope. Implement the validation, security, recovery, and accessibility behavior that the accepted requirements call for; do not add speculative configs, duplicate validation layers, silent tolerances, or generic abstractions for hypothetical reuse. Do not remove existing safety or accessibility behavior unless the accepted change requires it and verification confirms the replacement.
- Match the existing repository style, even when it differs from personal preference.

## Related rules

- For the precedence of user instructions, accepted scope, public contracts, and repository conventions over defaults, see `code-clarity-and-types`.

## Related skills

- `code-clarity-and-types` - precedence, code style, explicit types, and pure functions for the implementation.
- `error-handling-and-diagnostics` - explicit errors, accepted-scope safeguards, and safe diagnostics for the change.
- `delivery-and-review-workflow` - accepted scope, delivery, review-to-fix, and commit rules.
- `testing-strategy` - validation layers, final checks, and honest reporting of outcomes.
- `evidence-and-troubleshooting` - verified current evidence for claims about code, runtime, or external behavior.
- `codebase-design` - designing deep modules and choosing where an interface or seam belongs.
- `constraint-driven-development` - executable project quality constraints and guards against weakening them.
- `minimal-complete-change` - the anti-overengineering reuse ladder and smallest complete change.
- `deprecation-and-migration` - replacing or removing an old path, including compatibility for independent consumers.
