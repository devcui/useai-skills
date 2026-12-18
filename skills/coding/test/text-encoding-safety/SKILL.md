---
name: text-encoding-safety
description: "Use before editing non-ASCII text files or diagnosing garbled text; verify encoding, line endings, diff, and readback, avoid unsafe rewrites, and restore only your own garbled change while preserving evidence and user work."
metadata:
  author: "devcui"
  version: "1.0.0"
---
# Text Encoding Safety

Protect existing text and line endings while editing, then verify that the saved content is intact.

## Before editing
- Before modifying `.env` files, documentation, tests, or any file containing non-ASCII text (such as Chinese), confirm the file's actual encoding and line endings.
- Do not batch-rewrite non-ASCII text files with tools that can change encoding or line endings, such as a PowerShell `Get-Content | Set-Content` pipeline.
- Use editor file tools, or explicitly read and write UTF-8 with Node or Python.

## After editing
- Inspect `git --no-pager diff --stat` and the actual diff.
- Read back the modified text.
- Check for unintended encoding changes, unintended line-ending changes, and occurrences of `U+FFFD` replacement characters.
- A literal `U+FFFD` intentionally used as test data or a demonstration is not garbling; judge by content and byte history.
- Before delivery, verify that the modified text displays correctly. Do not claim completion while garbled text remains.

## If garbling appears
- Stop editing that file immediately and preserve the workspace.
- Restore only your own garbled change from the pre-edit content or a known-good backup.
- Never blanket-restore the file from HEAD while it contains unverified user edits.
- Use HEAD only after confirming all three conditions: the file had no user changes, HEAD is the correct original, and restoring it cannot discard other work.
- If those conditions cannot be established, keep the file as evidence and ask the user, supplying the exact diff and current state.
- After restoring, redo only the minimal change with an appropriate editor.
- Recheck encoding, line endings, the diff, and readback after redoing the change.

## Related skills
- `code-change-practices` - preserve existing work and keep fixes scoped.
- `testing-strategy` - verification cadence and honest reporting.
- `ui-evidence-and-recheck` - UI evidence and same-condition comparison.
- `evidence-and-troubleshooting` - evidence discipline when facts or file state are in dispute.
