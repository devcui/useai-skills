# Source and adaptation record

This USEAI skill wraps the open-source Vocaler Music Skills repository.

- Upstream: https://github.com/Vocaler-AI/music-skills
- Pinned commit: `fd7f2ee0611f185178556ea31479ae18be75b48b`
- Upstream version: `1.4.0` (from `.claude-plugin/marketplace.json`)
- Upstream author: Vocaler
- Upstream license: MIT; the unmodified license text is retained as `LICENSE`
- Import date: 2026-12-20

## Imported content

The 32 skill folders under upstream `skills/` are copied into `references/upstream/skills/`. Each upstream `SKILL.md` is renamed to `GUIDE.md` so that the collection is one registered USEAI skill instead of 32 automatically discovered skills. Companion `references/`, `scripts/`, and other files stay beside the guide they belong to. The upstream `site/`, `.github/`, test files, and repository-level documentation are not imported.

## Local changes

The root `SKILL.md` is a new English index and usage policy for the bundled guides. Upstream guide text and scripts are otherwise unchanged at this revision; any later local corrections should be recorded here. Guide-relative script paths resolve from the guide's own directory. Model-specific references are snapshot documentation and do not call external services by themselves.
