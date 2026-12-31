# Upstream provenance

- Upstream repository: https://github.com/dleerdefi/claude-code-construction
- Pinned commit: `88e0edb22be21335beef918e7d04ec0a2202ac83`
- Upstream version: 0.6.2 (see [VERSION](VERSION) and [.claude-plugin/plugin.json](.claude-plugin/plugin.json))
- License: MIT (see [LICENSE](LICENSE))
- Upstream tracked files: 829
- Star snapshot: 83 on 2026-12-31
- Local additions: this file and the root [SKILL.md](SKILL.md)

The upstream repository was copied in full with its `.git` directory removed after verification. It has no upstream root `SKILL.md`, so the complete tracked tree was placed directly in this suite directory. No upstream file was edited. Raw upstream files are kept as-is and are not checked by the USEAI skill validator; the root skill and this file are.

Caveats: this is a Claude Code plugin with fourteen skills and Python scripts, not an MCP server. Upstream requires Claude Code with a paid Claude plan or Anthropic API account, Python 3.10 or newer, and Git Bash on Windows; Linux is expected to work but is untested upstream. Setup, dependency installation, and upstream tests or evals were not run during this import.
