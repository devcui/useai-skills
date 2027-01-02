# Changelog

All notable changes to `@devcui/useai-skills` are documented in this file.
This project follows [Semantic Versioning](https://semver.org/).

## [3.0.1] - 2027-01-02

### Improved

- Added verified `Quick start` CLI, plugin, and MCP commands directly inside all ten external thin-index `SKILL.md` entries so agents can invoke or install upstream tools without an extra GitHub fetch.
- Clarified that `scripts/sync-upstreams.js` applies inside the USEAI source repository only, avoiding broken command instructions in consumer projects installed from npm.

## [3.0.0] - 2027-01-02

### Breaking Changes

- Consolidated thirteen top-level categories into six packaged hubs: `useai-coding`, `useai-design`, `useai-game-dev`, `useai-music`, `useai-spatial`, and `useai-tools` (replacing standalone `useai-3d`, `useai-cad`, `useai-construction`, `useai-desktop`, `useai-media`, `useai-ocr`, `useai-research`, and `useai-web`).
- Converted the bundled upstream tool repositories (`maiyulao-cad`, `claude-code-construction`, `context7`, `graphify`, `diagram-design`, `windows-mcp`, `ffmpeg-skill`, `paddleocr`, `last30days`, and `scrapling`) into lightweight thin-index `SKILL.md` entries with pinned GitHub URLs and standardized metadata, removing raw upstream source trees (including `AGPL-3.0-only` source code) from the repository and npm package (~92% size reduction).
- Merged `github-mcp-server` into `skills/coding/integrations/github-mcp/`.
- Converted `japanese-composition-skills` to a pointer-only index and removed bundled unlicensed reference text from the public package.

### Added

- Added `scripts/sync-upstreams.js` (`npm run sync-upstreams`) to list or optionally fetch pinned upstream snapshots into gitignored `.upstreams/`.
- Added `skills/coding/integrations/carbon-mcp/SOURCE.md` and standardized `mode`, `source`, `source_commit`, and `license` frontmatter metadata across indexed skills.
- Strengthened `scripts/ci/validate-skills.js` (with unit tests) to validate `THIRD_PARTY_NOTICES.md` for CJK/mojibake and broken links, reject hardcoded personal local paths, and validate backticked skill references in `README.md` (`Choose by task`) and `## Related skills`.

### Fixed

- Removed the nonexistent `markitdown-document-conversion` reference in `README.md`, fixed the stale `music-production` reference in `ncm-to-mp3`, fixed `LÖVE` mojibake in `THIRD_PARTY_NOTICES.md`, fixed the `README.md` heading hierarchy (top-level sections for Design, Coding, Music, Spatial and CAD, and Tools), corrected the integration skill count in `README.md`, and removed hardcoded personal drive paths from music skills and notices.

## [2.2.0] - 2026-12-31

### Added

- Added the complete upstream Construction Skills for Claude Code repository as the catalog skill `claude-code-construction` under `skills/construction/`, with its fourteen construction project-engineer skills, Python scripts, Claude Code plugin, setup, hooks, evals, documentation, and MIT license retained unmodified. Added the root entry guide, `UPSTREAM.md` provenance record, catalog and generated indexes, collection entry, attribution, and route guidance.

### Changed

- Refreshed five vendored upstream suites to their latest commits: Maiyulao CAD to v14.0.0, Diagram Design to 2.6.306 with its added `security-report-validation` skill, ffmpeg-skill to 5.6.8, last30days to commit `9b89f81` with its added `preflight` MCP tool, and Graphify to 0.9.139. Updated their root entry guides, provenance records, catalog descriptions, and attribution counts.

## [2.1.0] - 2026-12-31

### Added

- Added ten complete upstream repositories with their skills, scripts, and MCP integrations as catalog skills under domain-specific `skills/` categories: `cad/maiyulao-cad`, `desktop/windows-mcp`, `media/ffmpeg-skill`, `ocr/paddleocr`, `research/last30days`, `web/scrapling`, `design/diagrams/diagram-design`, `coding/knowledge-graph/graphify`, `coding/github/github-mcp-server`, and `coding/documentation/context7`. Each keeps its upstream files unmodified, adds a root `SKILL.md` entry guide and `UPSTREAM.md` provenance record, and appears in the root README catalog, generated navigation indexes, `llm.txt`, and category package entries.
- Added `upstream-suite-integration` under `coding/upstream-suites/` so future sessions can source, classify, clone, index, and verify additional complete upstream repositories under `skills/`.

## [2.0.0] - 2026-12-30

### Added

- Generated navigation indexes for the catalog container directories under `skills/`, with validation, automatic cleanup of obsolete generated indexes, and documentation for the workflow.
- Package-specific group indexes under `indexes/` for categories whose guides live in nested folders.

### Changed

- Installed category entries now provide progressive indexes: the entry `SKILL.md` summarizes its groups, a linked group index lists the relevant guides, and categories with direct guides list them in the entry.
- Installed entry descriptions now use task-specific summaries from the README collection-description table instead of listing group headings.
- Moved the five Agent Sprite Forge skills under `game-dev` and removed the standalone `useai-sprite-forge` package entry.
- Removed the Piral collection and its four skills.

## [1.4.0] - 2026-12-30

### Added

- House Plan Designer skill under `tools/house-plan-designer`: adapt the MIT-licensed upstream workflow for turning floor-plan images, CAD screenshots, vector PDFs, and DXF sets into a single-file offline HTML interior designer, including recognition routes, HouseSpec authoring, reconciliation, furnishing, MEP, QA, and delivery guidance.

### Changed

- Document how to install a single guide directly from GitHub with the skills CLI.

## [1.3.0] - 2026-12-25

### Added

- IBM Design Language and Carbon skills: foundations, components and patterns, content, data visualization, Carbon for AI, React and Web Components implementation, v10-to-v11 migration, getting started and contribution, and the official Carbon MCP guide. Carbon coverage now spans all 42 official components, 17 patterns, 11 foundation topics, and 10 data-visualization pages.
- Chart.js implementation guide.
- Apache ECharts and AntV implementation guides.
- IBM Carbon motion reference in the interaction-motion guide.

## [1.2.0] - 2026-12-23

### Added

- Adobe React Aria MCP integration guide with sources and the expanded 174-guide catalog.
- Changelog file included in the npm package and a release-workflow check that the current version is documented.

## [1.1.0] - 2026-12-21

### Added

- Adapted engineering workflow skills.

## [1.0.10] - 2026-12-20

### Added

- Local music listening and visualization skills.

## [1.0.9] - 2026-12-20

### Added

- Composition and transcription skills.

## [1.0.8] - 2026-12-19

### Changed

- Renamed the music composition skill to `composition-studio`.

## [1.0.7] - 2026-12-19

### Added

- `ncm-to-mp3` export skill.

## [1.0.6] - 2026-12-19

### Added

- Official cloud and SaaS MCP integration guides.

## [1.0.5] - 2026-12-19

### Added

- GitHub MCP integration guide and official skill map.

## [1.0.4] - 2026-12-19

### Added

- CNB MCP integration guide and official skill map.

## [1.0.3] - 2026-12-19

### Added

- Category entry hubs for loading skill guides.

## [1.0.2] - 2026-12-19

### Fixed

- Include third-party notices in the released package and clarify skill guidance.

## [1.0.1] - 2026-12-18

### Added

- Initial public skills package with Adobe Spectrum and React Aria guidance and automated nightly and stable releases.
