---
name: evidence-and-troubleshooting
description: "Use when verifying claims about current code, runtime state, external facts or standards, citing evidence, validating rendered UI evidence, or diagnosing failing pages, APIs, resources, 404s, caches, timeouts, deployments or logs; covers current-source checks, conditional screenshots and DOM measurements, correcting measurement conflicts, and layered external-resource diagnosis."
metadata:
  author: "devcui"
  version: "1.0.0"
---

# Evidence and Troubleshooting

- **Inputs:** a specific claim to verify, or an observed failure of an external page, API, resource, deployment, or runtime.
- **Outputs:** findings with sources and applicable conditions, assumptions explicitly labeled unverified, and the smallest next verification action.
- **Handoff:** current facts and evidence go to design, implementation, `testing-strategy`, `ui-evidence-and-recheck`, and `delivery-and-review-workflow`; unverified content cannot be used as a completion claim.

## Verified Findings

- Base every conclusion about current code, current data, running configuration, deployments, and external facts on verified evidence. Do not guess business flows or code logic, invent relationships, make unsupported inferences, or mislead the user.
- Clearly label anything not yet verified. General knowledge and design recommendations are labeled as recommendations, not presented as measured facts. User-provided statements may be used as premises; verify them when the outcome depends on their truth.
- When something cannot be verified, explicitly write "unverified"; do not present speculation, common assumptions, or conclusions from previous versions as fact.

## Evidence

- For every factual claim about current code, runtime or external data, or a cited standard, give at least one verifiable source: `path:line` of the current file, actual command output from this session, an actual data query result, or an official documentation link. A design or UX recommendation does not need a fabricated citation; label it as advice.
- Do not infer current code, deployment environment, or SDK behavior from summaries of previous turns, historical impressions, or static configuration files alone. Re-read the current file, query the actual running configuration, or consult current official documentation.
- For rendered interfaces, current evidence includes the actual page or app build, screenshots or recordings, live DOM structure, computed styles and contrast measurements, the rendered accessibility tree, and observed keyboard or assistive-technology output. A design mock shows intent, not the implemented result.
- UI evidence must record the conditions needed to reproduce it: app or browser version, device/viewport and zoom, OS theme/contrast/forced-colors setting, font scale or text zoom, input/data/permission state, locale when relevant, and the steps that led to the state. A screenshot proves appearance at that moment; functional, keyboard, and screen-reader claims also need interaction or assistive-technology evidence.
- Do not use an old screenshot, another viewport's screenshot, or a prototype to prove the current implementation. Capture a fresh baseline when the claim is about the current build.
- When external services, deployment environments, or runtime state are involved, verify both the current code and the official documentation before giving a conclusion.
- If a previous answer is found to conflict with actual measurements, admit and correct it first; do not continue reasoning from the wrong premise.

## External Resource Troubleshooting

- When a page, API, or external resource misbehaves (including 404), collect evidence layer by layer along the actual access path before drawing a conclusion: confirm whether the object or record exists in the data source and its timestamp; request it directly from the server itself; retest while bypassing the cache and inspect cache-hit headers; check the database record; inspect worker logs; and check the entry point, path, port, and cache configuration.
- Do not treat a cache hit as a successful origin response, and do not treat a single 404 as proof of data loss or a missing original file.
- Do not substitute previous conclusions, old records, or inference from an earlier turn for a current live check. When the root cause is unverified, state "unverified" explicitly and do not use it as a basis to claim data loss or to instruct the user to perform a repair.
- When the user says content was "just generated", first check the actual timestamps of the object, record, and task. If the times disagree, state only the discrepancy and do not infer that the user misremembered.

## Related skills

- `testing-strategy` - validation layers, cadence, and honest reporting of actual outcomes.
- `ui-evidence-and-recheck` - UI baseline capture, current-build evidence, and same-condition rechecks.
- `delivery-and-review-workflow` - accepted scope, review-to-fix loops, and delivery reporting.
