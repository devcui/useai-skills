# USEAI Skills

USEAI is a reusable library of English-language skills for AI agents. It covers interface design and review for enterprise web apps, consumer mobile apps, browser experiences, motion and gesture, IBM Design Language and Carbon (brand principles, visual foundations, components and patterns, content, data visualization, AI guidance, React and Web Components implementation, migration, contribution, official MCP lookup, and visual review), Adobe Spectrum 2 (visual foundations, composition, component choice, content, React Spectrum 2, Spectrum Web Components Gen 2, and React Aria), Chart.js and Apache ECharts implementation guides, an AntV family routing and G2 5 implementation guide, the engineering rules that carry a change from planning through verification and delivery, including executable quality constraints, module design, CI/CD, observability, migration, launch, and anti-overengineering guidance, official MCP integrations for repository hosting, cloud platforms, databases, payments, observability, collaboration, design work, and React Aria documentation, a game-development collection for engine, discipline, genre, workflow, and Agent Sprite Forge 2D game-art work, a Sculta skill for parametric 3D modeling, a nine-skill music collection for local audio evidence, visual audio charts, listening-proxy analysis, composition decisions, songwriting and production references, audio-to-MIDI transcription, Japanese popular-song techniques, and editable instrumental composition, arrangement, rendering, and mastering, a Windows x64 NCM audio-export skill with a bundled ncmdump CLI, a floor-plan interior-designer skill, eleven complete upstream suites for CAD, construction project engineering, Windows desktop control, OCR, media editing, diagram design, live library documentation, code knowledge graphs, recent research, web scraping, and GitHub workflows, and an upstream-suite integration rule for adding complete repositories under `skills/`.

A skill is a short Markdown instruction set with a clear trigger and a narrow responsibility. The library is not a prompt for loading everything at once: choose the skills that match the task, read their `SKILL.md` files, and apply only the guidance that belongs to the current job. No runtime or plugin is required.

Eleven complete upstream skill suites also live under `skills/` for script-, plugin-, and MCP-heavy work. Each suite keeps its full upstream repository intact inside its own skill directory, adds a short entry guide and source record, and appears in the catalog, generated indexes, and `llm.txt`.

## Install

The library is published on GitHub Packages as `@devcui/useai-skills`. Add the scoped registry to the project's `.npmrc`:

```ini
@devcui:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

Set `NODE_AUTH_TOKEN` to a GitHub token with `read:packages`. Then add the package to the project where your agent works and use the Vercel Labs [skills CLI](https://github.com/vercel-labs/skills) to link the bundled skills into the agent directories it supports:

```bash
npm install --save-dev @devcui/useai-skills
npx skills sync --dry-run -y
npx skills sync
```

The package ships one entry skill per category under `dist/skills/`: `useai-coding`, `useai-design`, `useai-game-dev`, `useai-3d`, `useai-music`, `useai-tools`, `useai-cad`, `useai-construction`, `useai-desktop`, `useai-media`, `useai-ocr`, `useai-research`, and `useai-web`. Each entry has one `SKILL.md` whose body summarizes its groups; groups nested in subfolders link to generated indexes under `indexes/`, and a `references/` folder holds the guides and their assets. Agents see these thirteen skills; they read an entry's `SKILL.md`, then open only the referenced guides the task needs. The guides under `references/` are supporting documents, not separately registered skills. Each entry lists the other category entries under `Related skills` for cross-category handoffs. `skills sync` installs all thirteen entries from `node_modules/@devcui/useai-skills`.

Stable releases are published to GitHub Packages under the default `latest` tag. Nightly prereleases are available with `@devcui/useai-skills@nightly`. If you only want to read the guidance, no installation is required: use the repository files as described in [Use the library](#use-the-library) below, where all 198 guides remain individual skills.

To install one guide directly from the GitHub repository without the npm package, select it by name with the skills CLI:

```bash
npx skills add devcui/useai-skills --skill <skill-name> -g -y
```

Omit `-g` for a project-level install. This route registers the selected guide as its own skill rather than as one of the thirteen category hubs.

The skills CLI does not accept `dsh` as an `--agent` value, but DeepSeek Harness reads the shared `.agents/skills/` directory at the project root. To place plain skill directories there instead of links, run `npx skills sync --copy -y`.

## Use the library

1. Describe the task and the outcome you want.
2. Point your agent at the relevant skills. For browsing, use [llm.txt](llm.txt) for a flat list of every skill with a one-line description and its source path, or open the generated `README.md` at `skills/` or one of its category or group folders for a progressive view: each parent summarizes its child groups, each group index describes its guides, and only the selected guides need to be read.
3. Ask the agent to read only the selected `SKILL.md` files before it starts. If a rule says the work belongs to another skill, load that skill next instead of inventing an answer.

Start with the smallest set of skills that covers the job. For a question or a review, do not force an implementation workflow; for a code or file change, add the relevant delivery and testing skills.

For a complete upstream tool with its own scripts, plugin, or MCP server, start with the eleven upstream suites in the catalog below: `maiyulao-cad`, `windows-mcp`, `paddleocr`, `ffmpeg-skill`, `diagram-design`, `context7`, `graphify`, `last30days`, `scrapling`, `github-mcp-server`, and `claude-code-construction`. Each entry links to the suite's entry guide, which routes to the upstream `SKILL.md` or README; the pinned commit and license are recorded in its `UPSTREAM.md`.

## Choose by task

| Task | Start with | Add when needed |
|---|---|---|
| Scope a multi-step repository change, run a review-to-fix loop, or decide what is ready to deliver | `delivery-and-review-workflow` | `code-change-practices`, `testing-strategy`, `ui-evidence-and-recheck` |
| Implement or review application code | `code-clarity-and-types` | `error-handling-and-diagnostics`, `code-change-practices`, and the relevant testing skills |
| Define a project quality bar or executable constraints | `constraint-driven-development` | `testing-strategy`, `ci-cd-and-automation`, `delivery-and-review-workflow` |
| Design a module interface, place a seam, or deepen a shallow module | `codebase-design` | `code-change-practices`, `code-clarity-and-types`, `testing-strategy`; add `deprecation-and-migration` when replacing an old path |
| Keep a change minimal and avoid over-engineering | `minimal-complete-change` | `code-change-practices`, `code-clarity-and-types`, `testing-strategy` |
| Create CI/CD checks or diagnose a failing pipeline | `ci-cd-and-automation` | `testing-strategy`, `constraint-driven-development`, `delivery-and-review-workflow` |
| Add production logging, metrics, tracing, alerts, or runbooks | `observability-and-instrumentation` | `error-handling-and-diagnostics`, `shipping-and-launch` |
| Deprecate, migrate, or remove an old system, API, or data shape | `deprecation-and-migration` | `codebase-design`, `testing-strategy`, `observability-and-instrumentation`, `shipping-and-launch` |
| Prepare a production launch, staged rollout, or rollback plan | `shipping-and-launch` | `testing-strategy`, `observability-and-instrumentation`, `ci-cd-and-automation` |
| Handle retries, cancellations, unknown outcomes, polling, or task state | `async-state-and-retries` | `web-task-flows-and-states`, `app-feedback-and-states` |
| Check whether a fact is current or diagnose an API, page, cache, or resource failure | `evidence-and-troubleshooting` | `testing-strategy` |
| Work with GitHub repositories, code search, issues, pull requests, Actions, releases, or security data through the official MCP server | `github-mcp` | `evidence-and-troubleshooting` for current external evidence and `error-handling-and-diagnostics` for safe failures |
| Work with CNB repositories, issues, pull requests, builds, registries, or account data through the official MCP server | `cnb-mcp` | `evidence-and-troubleshooting` for current external evidence and `error-handling-and-diagnostics` for safe failures |
| Work with cloud infrastructure, hosting, or databases through official MCP servers | `alibaba-cloud-mcp`, `tencent-cloud-mcp`, `cloudflare-mcp`, `vercel-mcp`, `aws-mcp`, `azure-mcp`, `google-cloud-mcp`, or `supabase-mcp` | `evidence-and-troubleshooting` for current service limits and `error-handling-and-diagnostics` for safe failures; add `async-state-and-retries` for long-running operations |
| Handle payments, merchant operations, or application errors through official MCP servers | `stripe-mcp`, `paypal-mcp`, or `sentry-mcp` | `error-handling-and-diagnostics` for safe failures and `async-state-and-retries` for approvals, unknown outcomes, or polling |
| Work with knowledge, planning, messaging, or design content through official MCP servers | `notion-mcp`, `linear-mcp`, `atlassian-mcp`, `slack-mcp`, or `figma-mcp` | `evidence-and-troubleshooting` for source accuracy and `error-handling-and-diagnostics` for safe handling of private content |
| Review or tune only the light visual layer of an enterprise PC Web, admin, dashboard, or SaaS interface | `tob-visual-review` | The owning `tob-*` topic skills such as `tob-color-and-brand`, `tob-typography-and-layout`, `tob-surfaces-and-icons`, and `tob-data-viz-and-density`; add `web-*` only when behavior or accessibility is in scope |
| Review or tune only the light brand and visual layer of a consumer mobile App or H5 | `toc-visual-review` | The owning `toc-*` topic skills such as `toc-brand-and-color`, `toc-typography-and-layout`, `toc-shapes-surfaces-icons`, and `toc-data-viz-and-density`; add `app-*` or `web-*` only when behavior or accessibility is in scope |
| Design, implement or review a Web interface that explicitly follows Adobe Spectrum 2 | `spectrum-design-foundations` | `spectrum-s2-composition`, `spectrum-component-guidance`, and `spectrum-content-design`; `react-spectrum-2` for React S2 or `spectrum-web-components` for Web Components Gen 2; `spectrum-visual-review`, task-specific `web-*`, `react-aria-accessibility` for custom React controls, and `interaction-motion` when in scope |
| Write or review voice, tone, errors, onboarding, or inclusive interface copy for a Spectrum surface | `spectrum-content-design` | `spectrum-component-guidance` for component placement and `spectrum-visual-review` for the review gate |
| Implement accessible behavior for custom React controls, with or without Spectrum styling | `react-aria-accessibility` | The relevant `web-*` behavior skills and `testing-strategy`; use `spectrum-design-foundations` and `react-spectrum-2` only when Spectrum 2 was chosen |
| Look up React Aria component, hook, or guide documentation through Adobe's official MCP server | `react-aria-mcp` | `react-aria-accessibility` for implementation and `testing-strategy` for verification |
| Implement, update, or debug a web chart with Chart.js, Apache ECharts, or AntV | `chartjs`, `echarts`, or `antv` | The owning visual layer (`tob-data-viz-and-density`, `toc-data-viz-and-density`, or a named product design system), then `web-accessibility-and-themes` and `testing-strategy` for acceptance |
| Design or review IBM-branded communication, or establish the brand rationale for an IBM product | `ibm-design-language` | Carbon skills below for digital product UI, and `interaction-motion` when motion is in scope |
| Design, implement, or review a digital product UI that explicitly follows IBM Carbon | `carbon-design-foundations` | `carbon-components-and-patterns`, `carbon-content-design`, `carbon-data-visualization` for charts and dashboards, `carbon-for-ai` for AI surfaces, `carbon-react` or `carbon-web-components`, `carbon-visual-review`, relevant `web-*` skills, and `interaction-motion` |
| Write or review interface copy for an IBM Carbon surface | `carbon-content-design` | `carbon-components-and-patterns` for variant and placement, and `carbon-visual-review` for the review gate |
| Start a new IBM Carbon project, choose kits or supported packages, or contribute to Carbon | `carbon-getting-started` | `carbon-design-foundations`, `carbon-react` or `carbon-web-components`, `carbon-v11-migration` only for an existing v10 project, and `carbon-mcp` for current documentation lookup |
| Design or review charts or dashboards in an IBM Carbon product | `carbon-data-visualization` | `carbon-design-foundations`, `carbon-react` or `carbon-web-components`, `carbon-visual-review`, and the owning `web-*` skills |
| Design, review, or implement an AI experience that uses Carbon for AI | `carbon-for-ai` | `carbon-components-and-patterns` for the underlying components, `carbon-react` or `carbon-web-components`, `carbon-visual-review`, and the owning `web-*` skills |
| Upgrade an existing IBM Carbon v10 product or design to v11 | `carbon-v11-migration` | `carbon-design-foundations`, `carbon-react` or `carbon-web-components`, `carbon-visual-review`, and `testing-strategy` |
| Look up current IBM Carbon guidance or examples through the official MCP server | `carbon-mcp` | `carbon-design-foundations`, `carbon-components-and-patterns`, `carbon-react` or `carbon-web-components`, and `testing-strategy` |
| Design or review the complete experience of an enterprise PC Web, admin, dashboard, or SaaS interface | `web-task-flows-and-states` | The task-specific `web-*` skills, plus the light visual layer through `tob-visual-review` and its `tob-*` topics |
| Design or review a complete consumer mobile App | `app-experience-foundations` | The task-specific `app-*` skills, `interaction-motion` or `gesture-haptics-and-sound`, and optional light-brand skills from `toc-brand-and-color` onward |
| Design or review the complete experience of a mobile H5 site or a browser flow used on phones | `web-task-flows-and-states` | The task-specific `web-*` skills, `interaction-motion` or `gesture-haptics-and-sound`, and the light visual layer through `toc-visual-review` and its `toc-*` topics |
| Build or improve a complete game from an idea, or run repeated build, playtest, and polish rounds | `game-loop` | The selected engine skill plus only the discipline, genre, or workflow skills the current step needs; `game-loop` chooses the tools for an open brief, so `router` is not a prerequisite; `web-game-playtest` for a browser build |
| Route a game-development task when the right engine or specialist is unclear | `router` | The engine skill it selects (for example `godot-gdscript` or `phaser-arcade-physics`), plus a discipline skill such as `game-visuals` only for the related problem; for a focused fix whose owner is already clear, start with that specialist directly |
| Build, verify, render, or export a parametric 3D model from code, including through an MCP client | `sculta-3d-modeling` | `testing-strategy` for a modeling pipeline; `create-game-assets` only when the mesh feeds game art |
| Compose, arrange, or revise original instrumental music, or render MIDI, stems, or a master | `composition-studio` | `audio-design` for adaptive game music or dialogue ducking; `code-change-practices`, `code-clarity-and-types`, and `testing-strategy` only when changing the skill's scripts or checks |
| Extract playable MP3 or FLAC audio from NetEase Cloud Music NCM files on Windows x64 | `ncm-to-mp3` | `error-handling-and-diagnostics` only when wrapping conversion failures in another application |
| Turn a floor-plan image or CAD drawing into an interactive single-file HTML interior designer | `house-plan-designer` | `ui-evidence-and-recheck` for rendered output checks; `code-change-practices` and `testing-strategy` only when changing its scripts |
| View, edit, measure, audit, or diff DWG, DXF, DST, DWS, or DWT drawings locally | `maiyulao-cad` | `house-plan-designer` for floor plans to offline HTML; `sculta-3d-modeling` for 3D models |
| Split construction drawing sets or spec manuals, extract schedules, build submittal logs, tabulate and evaluate bids, draft RFIs or subcontracts, research codes, review submittals, or audit tags and takeoffs | `claude-code-construction` | `house-plan-designer` for floor-plan-to-HTML design; `maiyulao-cad` for native CAD inspection, measurement, audit, and diff |
| Control Windows desktop apps, screenshots, keyboard and mouse, PowerShell, files, or processes | `windows-mcp` | `evidence-and-troubleshooting` when a UI or system result needs verification |
| OCR images or parse PDFs and document images into structured text, tables, and formulas | `paddleocr` | `markitdown-document-conversion` for plain document conversion without OCR models |
| Cut, join, caption, resize, compress, or convert video and audio with checked results | `ffmpeg-skill` | `evidence-and-troubleshooting` when a media operation fails or output is suspect |
| Create branded flowcharts, architecture, sequence, data, or timeline diagrams as HTML, SVG, PNG, or PDF | `diagram-design` | `tob-visual-review` when the diagram sits in an enterprise interface |
| Look up current library, framework, or API documentation and code examples | `context7` | `evidence-and-troubleshooting` for current-source verification |
| Build or query a knowledge graph from code, documentation, papers, or mixed files | `graphify` | `codebase-design` when the graph informs code structure work |
| Research recent social and web discussions, or produce a recurring sourced brief | `last30days` | `evidence-and-troubleshooting` for source quality checks |
| Scrape or crawl websites, render JavaScript, or write Python spiders | `scrapling` | `evidence-and-troubleshooting` for failing pages or anti-bot boundaries |
| Work GitHub repositories, issues, pull requests, reviews, releases, security alerts, or Actions failures with the bundled workflow guides | `github-mcp-server` | `github-mcp` for connection boundaries and `evidence-and-troubleshooting` for current GitHub facts |
| Find, classify, and integrate a complete upstream skill, script, or MCP repository into `skills/` | `upstream-suite-integration` | `delivery-and-review-workflow` for scope and review, `testing-strategy` for checks, and `text-encoding-safety` for encoding-safe edits |
| Generate, animate, or map 2D game art, or draw game art from code | `generate2dsprite` for sprites, `video2dsprite` for animation, or `generate2dmap` for maps | `generate2dmedia` for the image/video route and capability check; `codeart2d` only on explicit request or after `no-route`; keep all five installed as siblings |
| Verify a UI fix or choose the right layer for a regression check | `ui-evidence-and-recheck` | `testing-strategy`, plus the relevant visual or behavior skill |

## Library layout

```text
skills/
  design/
    ui/       48 skills: ToB (5), ToC (5), App (8), Web (8), IBM/Carbon (11), Spectrum/React Aria (8), Chart.js (1), ECharts (1), AntV (1)
    animate/  2 skills: interaction motion, gesture/haptics/sound
    diagrams/ 1 skill: Diagram Design complete upstream suite with scripts and MCP server
  coding/
    rules/    6 skills: code rules, delivery, async state, evidence
    test/     3 skills: testing, UI evidence, text encoding
    integrations/ 20 skills: official MCP connection, tool, and safety guides
    engineering/ 7 skills: module design, executable constraints, anti-overengineering, CI/CD, observability, migration, and launch
    knowledge-graph/ 1 skill: Graphify complete upstream suite with scripts and MCP
    github/        1 skill: GitHub MCP Server complete upstream repository with 18 workflow guides
    documentation/ 1 skill: Context7 complete upstream suite with MCP and CLI skills
    upstream-suites/ 1 skill: complete upstream repository selection, domain placement, indexing, attribution, and verification
  3d/
    sculta-3d-modeling/ 1 skill: Sculta 3D modeling with CLI and MCP workflows
  cad/       1 skill: Maiyulao CAD complete upstream suite with native CAD CLI and MCP
  construction/ 1 skill: Construction Skills complete upstream suite with fourteen Claude Code project-engineer skills and Python scripts
  desktop/   1 skill: Windows-MCP complete upstream suite with desktop-control, setup, and troubleshooting guides
  media/     1 skill: ffmpeg-skill complete upstream suite with CLI and MCP
  ocr/       1 skill: PaddleOCR complete upstream suite with document-parsing and text-recognition guides and MCP
  research/  1 skill: last30days complete upstream suite with research skill and Go MCP server
  web/       1 skill: Scrapling complete upstream suite with library, CLI, MCP server, and skill
  music/
    music-listening/            1 skill: local, time-aligned musical signal evidence for text models
    songsee/                    1 skill: local spectral and feature visualizations as images
    galdr/                      1 skill: experimental local timed listening proxies for structure hypotheses
    hear-music/                 1 skill: local quick metadata, rough melody/MIDI, spectrogram and feature images
    composition-studio/        1 skill: original instrumental music, performance, rendering, mixing, and mastering
    music-composition/         1 skill: composition decisions, harmony, melody, form, orchestration, and feedback
    vocaler-music-skills/      1 skill: 32 songwriting, production, music-knowledge, and release guides
    audio-to-midi/             1 skill: audio transcription to MIDI and MusicXML, with optional stem separation
    japanese-composition-skills/ 1 skill: Japanese popular-song melody, harmony, arrangement, mixing, and ad-lib references
  tools/
    ncm-to-mp3/           1 skill: Windows x64 NCM audio export with the bundled ncmdump CLI
    house-plan-designer/  1 skill: floor-plan image or CAD to single-file offline HTML interior designer
  game-dev/
    routing/       1 skill: game-development router
    godot/         16 skills
    unity/         9 skills
    unreal/        6 skills
    ebitengine/    1 skill
    web-engines/   7 skills
    other-engines/ 12 skills
    disciplines/   16 skills
    genres/        9 skills
    workflows/     6 skills
    agent-sprite-forge/ 5 skills: 2D sprite sheets, character animation, maps, media routing, code-drawn game art
```

### Installed collection descriptions

Each installed `useai-<category>` entry uses the following concise summary in its skill description. These summaries name common task triggers so an agent can choose a category before opening its index. Every packaged entry needs a row, and the generated wrapper plus the summary must fit within 500 characters.

| Collection entry | Description |
| --- | --- |
| `useai-coding` | code quality, safe errors, change delivery, async retries, evidence, testing, MCP integrations, CI/CD, observability, migration, launch, codebase design, knowledge graphs, GitHub workflows, and Context7 docs |
| `useai-design` | enterprise PC web visual design, mobile and H5 brand layers, app and browser UX/accessibility, IBM Design Language and Carbon, Adobe Spectrum 2 and React Aria, motion and gesture, charting, and branded diagram design |
| `useai-game-dev` | Godot, Unity, Unreal, Ebitengine, Phaser, PixiJS, three.js, Bevy, pygame-ce, LÖVE, Defold, and Roblox; game routing, cross-engine disciplines, genres, production workflows, and Agent Sprite Forge 2D sprites, animation, maps, and code-drawn art |
| `useai-3d` | Sculta headless parametric 3D modeling, direct CLI and MCP setup through npx, strict geometry checks, renders, blueprints, and exports |
| `useai-music` | music listening and analysis, spectrograms and audio charts, composition and production, songwriting, lyrics, Japanese song craft, and audio-to-MIDI transcription |
| `useai-tools` | floor-plan or CAD drawings to offline HTML interior design, and Windows NCM audio export to original MP3 or FLAC |
| `useai-cad` | native DWG, DXF, DST, DWS, and DWT CAD viewing, drawing, editing, measurement, quantity takeoff, audit, diff, PDF conversion, CLI, and MCP workflows |
| `useai-construction` | construction project-engineer workflows: drawing and spec splitting, schedule extraction, submittal logs and reviews, bid tabulation and evaluation, RFI and subcontract drafting, code research, and tag and takeoff audits |
| `useai-desktop` | Windows desktop screenshots, UI inspection, app control, keyboard and mouse input, PowerShell, files, registry, processes, clipboard, and MCP setup |
| `useai-media` | video and audio editing with FFmpeg: cutting, joining, captioning, resizing, compression, conversion, checked output, CLI, and MCP workflows |
| `useai-ocr` | OCR, document parsing, structured extraction, tables, formulas, reading order, local models, and PaddleOCR MCP server workflows |
| `useai-research` | recent social and web research across Reddit, Hacker News, and other sources, recurring sourced briefs, skill and MCP workflows |
| `useai-web` | web scraping and crawling, HTTP fetching, stealth browsers, adaptive selectors, structured extraction, CLI, and MCP workflows |

The generated navigation tree follows the catalog, not every resource folder inside a guide: `skills/`, each category, and every group folder that organizes guides have a generated `README.md` index, while a guide directory (one containing `SKILL.md`) and its internal resource folders do not. The root README remains the canonical catalog. A parent index summarizes groups directly inside each child directory from their notes and lists the titles of groups deeper in that child; a leaf index shows those group notes and the guides it contains. The `disciplines`, engine, and other group folders are navigation containers, not skills.

The `design/ui` branch separates visual standards from behavior and accessibility. ToB and ToC own light visual decisions; App owns native app experience and the dark/high-contrast/reduced-transparency fallback; Web owns browser behavior, keyboard and screen-reader support, responsive behavior, and web review. The eleven IBM Design Language and Carbon skills in `design/ui` are opt-in: `ibm-design-language` owns the IBM brand layer; Carbon translates it into digital foundations, components and patterns, content, data visualization, AI guidance, React and Web Components implementation, migration and contribution guidance, and visual review. The official Carbon MCP lookup guide lives in `coding/integrations`. The eight Spectrum and React Aria skills are also opt-in: the Spectrum 2 guidance applies only when the product explicitly adopts Adobe Spectrum 2, the implementation is chosen as React Spectrum 2 or Spectrum Web Components Gen 2, and React Aria is used for custom controls or a project that explicitly selects it. Neither family changes the default ToB or ToC visual layers. Motion and gesture live in `design/animate` so they can be reused without duplicating them in each visual family. The `chartjs` and `echarts` guides cover implementation mechanics for their chart libraries; `antv` routes the AntV family and covers G2 5 implementation. All three defer visual choices to the applicable `tob-*` or `toc-*` layer or a named product design system.

The `coding/integrations` branch holds original usage guidance for official external-service MCP servers. It covers GitHub and CNB repository hosting; Alibaba Cloud, Tencent Cloud, Cloudflare, Vercel, AWS, Microsoft Azure, Google Cloud, and Supabase for cloud, hosting, and data services; Stripe and PayPal for payments; Sentry for observability; Notion, Linear, Atlassian, and Slack for collaboration; Figma for design; IBM Carbon for design-system documentation and audits; and Adobe React Aria for component documentation. Each guide owns its service's verified connection modes, authentication and permission boundaries, tool routing, read-first rules, and recovery guidance. Some vendors offer several products or a mixed-publisher catalog; each guide states the verified scope instead of implying that one server covers everything. None bundles a server, credential, or vendor skill. The `github-mcp` and `cnb-mcp` guides additionally map the 18 and 11 official upstream workflow skills. For the complete unmodified GitHub MCP Server repository and its 18 workflow skills, use [`github-mcp-server`](skills/coding/github/github-mcp-server/SKILL.md). General engineering and verification rules remain with the owning `coding/rules` and `coding/test` skills.

The `game-dev` branch is the third-party game-development collection. Use `routing/router` when the route is unclear; a complete game from an open brief starts with `game-loop`, and a focused fix starts with the closest specialist. Engine skills own engine APIs, genre guides own game structure, and discipline and workflow skills cover cross-engine technique and shipping work. They are selected by the task, not loaded as a bundle.

The `3d` branch currently holds the single `sculta-3d-modeling` skill. It owns headless parametric 3D modeling, geometry verification, renders and blueprints, export, and the Sculta MCP workflow; it invokes the published CLI and MCP server directly through `npx`. It is independent of the game-development collection and does not supply UI style rules.

The `music` branch holds nine independent skills. `music-listening` is original USEAI code that turns a local recording into a time-aligned JSON evidence report using librosa and soundfile: estimated tempo, beats, key, and chords alongside measured energy, spectral, onset, harmonic/percussive, stereo, and optional monophonic-pitch descriptors. It reports estimates as estimates and cannot listen or judge quality. `songsee` wraps steipete's MIT-licensed local Go CLI for spectrogram and multi-feature images; a vision-capable model can interpret them, while a text-only agent must use `music-listening` or an explicit image-description step. `galdr` wraps a young MIT-licensed local Python CLI for time-ordered listening proxies; its attention/pressure labels are signal proxies, not measured emotions or musical quality, and Windows execution was smoke-tested here despite upstream listing only Linux/macOS. `hear-music` wraps a local CLI for quick metadata, spectrogram/feature images, and rough tempo/key/onset/chroma/note/MIDI outputs; it uses a non-commercial source-available license, its monophonic pitch tracker is unreliable on dense mixes, and its key output can be misleading on pure tones. `composition-studio` (upstream name `music-production`, version 0.16.1) writes every note in a project file, checks the score, renders sampled or synthesized instruments, and mixes and masters MIDI, stems, and audio without an audio-generation model. `music-composition` supplies composition decisions, theory, genre-aware options, diagnostics, and revision guidance. `vocaler-music-skills` wraps 32 guides for lyrics, hooks, melodies, song form, arrangement, mixing feedback, theory, release planning, and model-specific prompt formatting. `audio-to-midi` transcribes audio with Basic Pitch or a piano model and can separate stems with Demucs. `japanese-composition-skills` bundles English-only adaptations of Japanese melody, harmony, modulation, arrangement, mixing, vocal-production, and jazz-ad-lib references. Load only the skill needed for the task. The imported collections have separate license and adaptation conditions recorded in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md); the Japanese collection has no upstream license and is marked for personal study only, and hear-music restricts use to non-commercial purposes.

The `tools/ncm-to-mp3` skill bundles the unmodified Windows x64 ncmdump 2.0.0 command-line executable and its license texts. It turns a supplied NetEase Cloud Music `.ncm` file into the original MP3 or FLAC audio without transcoding, preserves the source by default, and verifies every output because the CLI can exit 0 after per-file failures. Its pinned references, hashes, and update procedure are in [`SOURCE.md`](skills/tools/ncm-to-mp3/SOURCE.md); attribution is in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

The `tools/house-plan-designer` skill adapts the MIT-licensed [ZWD11/house-plan-designer](https://github.com/ZWD11/house-plan-designer) repository at commit `dd5a61070ea0a251fb13a141cd9a282be36fd292`. It guides route selection and recognition for floor-plan images, CAD screenshots, vector PDFs, DXFs, and multi-drawing sets, then writes a HouseSpec description and renders a single-file offline HTML interior designer with 2D and 3D views, furnishings, MEP, ceilings, flooring, estimates, and construction drawings. The template, runtime scripts, reference images, and example generators are retained from upstream; the guidance and checked reference documentation are translated to English, and the upstream README is replaced by [`SOURCE.md`](skills/tools/house-plan-designer/SOURCE.md). The runtime scripts and template keep upstream comments, messages, and interface strings, and the upstream instructions forbid modifying the bundled template. Attribution is in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

The `skills/game-dev/agent-sprite-forge/` folder holds five third-party skills (Agent Sprite Forge version 0.7.0): `generate2dsprite` creates, finishes, and exports character, prop, icon, and FX masters and sheets from generated art or existing frames; `video2dsprite` turns an approved master into an animated sprite set or processes a single supplied clip without a media account; `generate2dmap` builds maps and scenes; `generate2dmedia` resolves configured API, native host-tool, or signed-in CLI image/video routes and records spend; and `codeart2d` draws game art from code only when explicitly requested or when no media route exists. Keep all five installed as siblings because they call each other's scripts by relative path. All five need Python 3.10+ with NumPy and Pillow (SciPy is an optional accelerator). Video, sprite sets, packaging, and scene loops need FFmpeg 5.1+ on `PATH` with `libvpx-vp9` and `libx264`; codeart2d SVG rendering needs `resvg-py>=0.5,<0.6`, the resvg-js CLI, or Chrome/Edge. Image and video generation needs a configured API key, a native host media tool, or a signed-in Codex, Antigravity (images only), or Grok CLI; Node 22 is optional for JS runtimes and checks. Their attribution, license terms, and local changes are recorded in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

### ToB visual skills (enterprise PC Web)

Enterprise PC interfaces: light-only color and brand, typography and layout, surfaces and icons, data visualization, and evidence-based visual review.

| Skill | What it covers |
|---|---|
| [`tob-color-and-brand`](skills/design/ui/tob-color-and-brand/SKILL.md) | Light-only enterprise visual baseline: position, brand and imagery, semantic color roles, pairing and area budgets. |
| [`tob-typography-and-layout`](skills/design/ui/tob-typography-and-layout/SKILL.md) | Light-only enterprise typography and layout: type scale, mixed-script text, spacing, grids and containers. |
| [`tob-surfaces-and-icons`](skills/design/ui/tob-surfaces-and-icons/SKILL.md) | Light-only enterprise surfaces and iconography: radii, borders, elevation, materials and icon rules. |
| [`tob-data-viz-and-density`](skills/design/ui/tob-data-viz-and-density/SKILL.md) | Light-only enterprise charts: axes and marks, legends, semantic colors and the density modes for dense workflows. |
| [`tob-visual-review`](skills/design/ui/tob-visual-review/SKILL.md) | Light-only ToB visual review: rule precedence, conflict handling, caps and the complete visual self-check. |

### ToC visual skills (consumer mobile)

Consumer mobile and H5 light-theme brand layer: color, typography, shapes, icons, data visualization, and visual review.

| Skill | What it covers |
|---|---|
| [`toc-brand-and-color`](skills/design/ui/toc-brand-and-color/SKILL.md) | The optional light-theme brand layer for consumer apps and H5: brand, imagery, color roles and balance. |
| [`toc-typography-and-layout`](skills/design/ui/toc-typography-and-layout/SKILL.md) | Light-theme mobile typography: type hierarchy, wrapping and numerals, spacing rhythm, canvas and content width. |
| [`toc-shapes-surfaces-icons`](skills/design/ui/toc-shapes-surfaces-icons/SKILL.md) | Light-theme mobile shapes, surfaces and icons: corner radii, strokes, shadows, materials and icon rules. |
| [`toc-data-viz-and-density`](skills/design/ui/toc-data-viz-and-density/SKILL.md) | Light-theme mobile charts, semantic chart colors and labels, with Standard, Relaxed and Immersive density modes. |
| [`toc-visual-review`](skills/design/ui/toc-visual-review/SKILL.md) | Light-theme ToC visual review: priority, hard visual budgets, self-check and caveats. |

### App experience skills

Native and cross-platform mobile app UX: foundations and navigation, touch layout, visual roles, forms, state feedback, privacy, accessibility, platform adaptation, and review.

| Skill | What it covers |
|---|---|
| [`app-experience-foundations`](skills/design/ui/app-experience-foundations/SKILL.md) | Scope and priority, workflow, core platform principles, information architecture and navigation. |
| [`app-layout-and-touch`](skills/design/ui/app-layout-and-touch/SKILL.md) | Safe areas, touch targets, reachability, adaptive layout, large text and input methods. |
| [`app-visual-roles-and-icons`](skills/design/ui/app-visual-roles-and-icons/SKILL.md) | App type and color roles, materials, dark/high-contrast fallback values, icons and brand. |
| [`app-forms-and-validation`](skills/design/ui/app-forms-and-validation/SKILL.md) | Content and voice, data entry, validation timing, errors and recovery. |
| [`app-feedback-and-states`](skills/design/ui/app-feedback-and-states/SKILL.md) | Feedback hierarchy, loading, empty/error states, undo, notifications and system surfaces. |
| [`app-privacy-and-accessibility`](skills/design/ui/app-privacy-and-accessibility/SKILL.md) | Permission and trust design, privacy, screen readers, contrast and motor/cognitive access. |
| [`app-platform-adaptation`](skills/design/ui/app-platform-adaptation/SKILL.md) | Platform differences across iOS/iPadOS, Android, HarmonyOS, One UI, HyperOS and WeChat Mini Programs. |
| [`app-review-and-handoff`](skills/design/ui/app-review-and-handoff/SKILL.md) | Anti-patterns, review gates, P0 checks, release questions and the one-page handoff. |

### Web experience skills

Browser interface behavior and accessibility: task flows and page states, tables and filters, forms and recovery, keyboard and dialogs, themes, responsive input, permissions, and review.

| Skill | What it covers |
|---|---|
| [`web-task-flows-and-states`](skills/design/ui/web-task-flows-and-states/SKILL.md) | Web task constraints, navigation, and the complete set of page states from loading through permission denied. |
| [`web-tables-and-filters`](skills/design/ui/web-tables-and-filters/SKILL.md) | Dense tables, sorting, filtering, pagination, selection and overflow behavior. |
| [`web-forms-and-recovery`](skills/design/ui/web-forms-and-recovery/SKILL.md) | Labels, validation feedback, saving, duplicate submissions and recovery from mistakes. |
| [`web-keyboard-focus-and-dialogs`](skills/design/ui/web-keyboard-focus-and-dialogs/SKILL.md) | Keyboard operation, visible focus, focus trapping and return, modal dialogs, drawers and live feedback. |
| [`web-accessibility-and-themes`](skills/design/ui/web-accessibility-and-themes/SKILL.md) | WCAG 2.2 AA baseline, semantics and ARIA, zoom/reflow, dark, forced-colors and reduced-transparency behavior. |
| [`web-responsive-and-input`](skills/design/ui/web-responsive-and-input/SKILL.md) | Responsive breakpoints and layouts for touch, mouse and hybrid devices. |
| [`web-permissions-and-trust`](skills/design/ui/web-permissions-and-trust/SKILL.md) | Role and browser-capability permissions, safe error copy, user control and trust. |
| [`web-review-and-handoff`](skills/design/ui/web-review-and-handoff/SKILL.md) | Web review flow, P0 checklist, evidence and the one-page handoff. |

### IBM Design Language and Carbon skills (IBM UI)

IBM brand and Carbon systems: foundations and tokens, components and patterns, content, data visualization, AI, React and Web Components implementation, v11 migration, contribution, and visual review. This group does not own the MCP connection or documentation lookup; the separate `carbon-mcp` guide under `coding/integrations` covers the official IBM Carbon server.

| Skill | What it covers |
|---|---|
| [`ibm-design-language`](skills/design/ui/ibm-design-language/SKILL.md) | IBM brand guidance: design principles, 2x Grid, IBM Plex typography, palette, icons and pictograms, illustration, photography, layout, and data visualization. |
| [`carbon-design-foundations`](skills/design/ui/carbon-design-foundations/SKILL.md) | Carbon digital foundations: 2x Grid breakpoints and gutter modes, spacing, four themes and the layer model, token roles, productive and expressive type sets, and state ownership. |
| [`carbon-components-and-patterns`](skills/design/ui/carbon-components-and-patterns/SKILL.md) | Carbon component and pattern choice: UI Shell, action hierarchy, forms and selection controls, dialogs, notifications, data tables, tabs, loading, and empty states. |
| [`carbon-content-design`](skills/design/ui/carbon-content-design/SKILL.md) | IBM/Carbon interface copy: sentence-style capitalization, action labels, helper and label wording, notification errors, empty states, and table copy. |
| [`carbon-data-visualization`](skills/design/ui/carbon-data-visualization/SKILL.md) | Carbon data visualization: chart types and availability, chart anatomy, axes and labels, categorical, sequential and diverging palettes, legends, dashboards, and accessibility limits. |
| [`carbon-for-ai`](skills/design/ui/carbon-for-ai/SKILL.md) | Carbon for AI: transparency and explainability, AI label placement and revert behavior, AI styling and tokens, AI-enabled components, and AI chat handoff. |
| [`carbon-react`](skills/design/ui/carbon-react/SKILL.md) | `@carbon/react` implementation: package and Sass setup, `Theme` and `Layer`, `Grid`/`Column`/`Stack`, icons, component API anchors, DataTable accessors, Modal handlers, and version checks. |
| [`carbon-web-components`](skills/design/ui/carbon-web-components/SKILL.md) | `@carbon/web-components` implementation: package and Sass setup, element registration, `cds-*` attributes and events, slots, theming and Layer, and version checks. |
| [`carbon-v11-migration`](skills/design/ui/carbon-v11-migration/SKILL.md) | Carbon v10 to v11 migration: design library and token changes, React and styles-only steps, codemod order, and verification. |
| [`carbon-getting-started`](skills/design/ui/carbon-getting-started/SKILL.md) | Carbon onboarding and contribution: Core vs extensions, supported stacks, Figma kits, tutorials, PDLC, component checklist, and Carbon Labs. |
| [`carbon-visual-review`](skills/design/ui/carbon-visual-review/SKILL.md) | Evidence-based review of a rendered Carbon surface: severity, visual foundations, component and pattern fit, content, implementation fidelity, and accessibility and motion handoffs. |

### Spectrum and React Aria skills (Adobe UI)

Adobe Spectrum 2 design and React Aria: visual foundations, composition, component choice, content, React Spectrum 2 and Web Components implementation, accessibility behavior, and visual review.

| Skill | What it covers |
|---|---|
| [`spectrum-design-foundations`](skills/design/ui/spectrum-design-foundations/SKILL.md) | Spectrum 2 visual rules: attention hierarchy, color and gray roles, typography, spacing, states, border/rounding/elevation values, and design-data tokens. |
| [`spectrum-s2-composition`](skills/design/ui/spectrum-s2-composition/SKILL.md) | Spectrum 2 composition: app frame, navigation, content areas, containers, component spacing and density, internationalization, icons, illustrations, and brand. |
| [`spectrum-component-guidance`](skills/design/ui/spectrum-component-guidance/SKILL.md) | Spectrum 2 component choice and contracts: actions, collections, navigation, forms, dates, color, overlays, feedback, imagery, and the AI interface family. |
| [`spectrum-content-design`](skills/design/ui/spectrum-content-design/SKILL.md) | Spectrum UX content: voice and tone, grammar and mechanics, error writing, onboarding, readability, inclusive language, link text, and alt text. |
| [`react-spectrum-2`](skills/design/ui/react-spectrum-2/SKILL.md) | React Spectrum 2 implementation: builds, Provider and routing, component families, selection/data/forms contracts, style macro, icons, tests, migration, and AI package. |
| [`spectrum-web-components`](skills/design/ui/spectrum-web-components/SKILL.md) | Spectrum Web Components Gen 2: the `@adobe/spectrum-wc` preview package, per-component imports, theme classes, component map, consumer accessibility attributes, and customization. |
| [`react-aria-accessibility`](skills/design/ui/react-aria-accessibility/SKILL.md) | Accessible behavior with React Aria: component families and hooks, keyboard and focus, forms and validation, overlays, collections, drag and drop, styling, testing, SSR, and internationalization. |
| [`spectrum-visual-review`](skills/design/ui/spectrum-visual-review/SKILL.md) | Evidence-based review for a Spectrum 2 surface (React Spectrum 2 or Web Components Gen 2): severity, visual/composition/component/content checks, acceptance, and handoffs. |

### Motion and gesture skills

Interaction motion and gesture input: transitions, interruptibility, reduced motion, platform gestures, conflicts, haptics, sound, and accessible alternatives.

| Skill | What it covers |
|---|---|
| [`interaction-motion`](skills/design/animate/interaction-motion/SKILL.md) | Purposeful motion, transitions, interruptibility, reduced-motion behavior and motion checks, including the Adobe Spectrum 2 and IBM Carbon motion references. |
| [`gesture-haptics-and-sound`](skills/design/animate/gesture-haptics-and-sound/SKILL.md) | Platform gestures, gesture conflicts, haptics and sound with accessible alternatives. |

### Charting library implementations

Charting implementation for Chart.js 4, Apache ECharts 6, and AntV G2 5: registration, scales, updates, plugins, theming, accessibility, SSR, performance, and MCP lookup.

| Skill | What it covers |
|---|---|
| [`chartjs`](skills/design/ui/chartjs/SKILL.md) | Chart.js 4 implementation: tree-shakable registration, canvas and responsive setup, data and parsing, scales and time adapters, updates and lifecycle, plugins, accessibility, and performance checks. |
| [`echarts`](skills/design/ui/echarts/SKILL.md) | Apache ECharts 6 implementation: tree-shakable registration, option and data structure, events, resize and lifecycle, accessibility, renderer and SSR choices, performance, and the Apache-hosted ECharts MCP server. |
| [`antv`](skills/design/ui/antv/SKILL.md) | AntV family routing and G2 5 charts: spec, encode, transforms, views, events, scales, themes, lifecycle, accessibility, SSR, and the official AntV Chart MCP server. |

### Diagram design

Branded flowcharts, architecture, sequence, data, timeline, and other diagram types as HTML, SVG, PNG, or PDF from the complete Diagram Design suite, with a bundled stdio MCP server.

| Skill | What it covers |
|---|---|
| [`diagram-design`](skills/design/diagrams/diagram-design/SKILL.md) | Complete upstream Diagram Design repository: 54 diagram types, brand-grounded visual systems, 12 Python helpers, a local stdio MCP server, HTML, SVG, PNG, or PDF output, and a security-report validation skill. |

### Coding rules

Daily implementation and review rules: code clarity and types, errors and diagnostics, change practice, delivery and review, async state and retries, evidence and troubleshooting.

| Skill | What it covers |
|---|---|
| [`code-clarity-and-types`](skills/coding/rules/code-clarity-and-types/SKILL.md) | Simplicity, clear interfaces, explicit parameters, strict typing, pure functions and focused comments. |
| [`error-handling-and-diagnostics`](skills/coding/rules/error-handling-and-diagnostics/SKILL.md) | Explicit failures, actionable errors, safe user messages, structured logs and redaction. |
| [`code-change-practices`](skills/coding/rules/code-change-practices/SKILL.md) | Dependencies, documentation, modularity, reuse, minimal change and respected repository conventions. |
| [`delivery-and-review-workflow`](skills/coding/rules/delivery-and-review-workflow/SKILL.md) | Scope, accepted contracts, one-pass delivery, review-to-fix loops, ownership and commit hygiene. |
| [`async-state-and-retries`](skills/coding/rules/async-state-and-retries/SKILL.md) | Truthful progress and task state, idempotent retries, cancellation, polling, ordering and caches. |
| [`evidence-and-troubleshooting`](skills/coding/rules/evidence-and-troubleshooting/SKILL.md) | Current evidence, unverified claims, rendered UI proof and layered diagnosis of failing resources. |

### Testing and verification

Verification choices: test layers, UI evidence and recheck, and encoding-safe edits and checks.

| Skill | What it covers |
|---|---|
| [`testing-strategy`](skills/coding/test/testing-strategy/SKILL.md) | Choosing test layers, targeted diagnosis versus final validation, regression protection and reporting. |
| [`ui-evidence-and-recheck`](skills/coding/test/ui-evidence-and-recheck/SKILL.md) | Baseline capture, UI evidence conditions, before/after comparison and same-condition recheck. |
| [`text-encoding-safety`](skills/coding/test/text-encoding-safety/SKILL.md) | Safe edits to non-ASCII files, encoding and line-ending checks, and recovery from garbled text. |

### Developer service integrations

Official MCP connections for repository hosting, clouds, databases, payments, observability, collaboration, design tools, IBM Carbon documentation lookup, and React Aria documentation: authentication, scopes, tools, guarded writes, and recovery.

| Skill | What it covers |
|---|---|
| [`github-mcp`](skills/coding/integrations/github-mcp/SKILL.md) | Official GitHub MCP: hosted remote access or local stdio, Docker, and self-hosted HTTP, authentication boundaries, repository, code, issue, pull request, Actions, and security tools, safe writes and recovery, and routing to the 18 official MCP workflow skills. |
| [`cnb-mcp`](skills/coding/integrations/cnb-mcp/SKILL.md) | Official CNB MCP: connecting the Node.js stdio server, resolving workspace and host, checking status, OAuth device login or `CNB_TOKEN`, requesting platform guides, making read or write calls through `cnb_run`, and routing deeper workflows to the 11 official CNB companion skills. |
| [`alibaba-cloud-mcp`](skills/coding/integrations/alibaba-cloud-mcp/SKILL.md) | Official Alibaba Cloud MCP: hosted OpenAPI server and mixed-publisher Bailian catalog, identity and site scope, Core and custom tool discovery, guarded operations, and recovery. |
| [`tencent-cloud-mcp`](skills/coding/integrations/tencent-cloud-mcp/SKILL.md) | Official Tencent Cloud MCP: verified CloudBase hosted and local routes, product-attributed MCP Plaza listings, environment and permission scope, guarded writes, rollback, and recovery. |
| [`cloudflare-mcp`](skills/coding/integrations/cloudflare-mcp/SKILL.md) | Official Cloudflare managed MCP: the main API server's Code Mode plus typed docs, Browser Run, containers, and DEX routes, scoped OAuth or API tokens, account targeting, and guarded changes. |
| [`vercel-mcp`](skills/coding/integrations/vercel-mcp/SKILL.md) | Official Vercel MCP: hosted OAuth access, root and project-scoped connections, deployments, logs, observability, team targeting, read-first use, purchase safeguards, and recovery. |
| [`aws-mcp`](skills/coding/integrations/aws-mcp/SKILL.md) | Official AWS MCP: managed server tools and skills, OAuth or SigV4 proxy access, IAM and Region boundaries, guarded scripts and billing, and the superseded local API fallback. |
| [`azure-mcp`](skills/coding/integrations/azure-mcp/SKILL.md) | Official Azure MCP Server: stable Node pin, local stdio and self-hosted HTTP, Entra identity, tool modes, read-only and consent controls, RBAC boundaries, and recovery. |
| [`google-cloud-mcp`](skills/coding/integrations/google-cloud-mcp/SKILL.md) | Official Google Cloud MCP: vendor-managed product-server family, Preview gcloud and bq command server, OAuth and ADC, project attribution, read-only controls, and guarded writes. |
| [`supabase-mcp`](skills/coding/integrations/supabase-mcp/SKILL.md) | Official Supabase MCP: hosted OAuth or scoped PATs, project, read-only and feature scoping, database and project tools, SQL and migration safeguards, and permission recovery. |
| [`stripe-mcp`](skills/coding/integrations/stripe-mcp/SKILL.md) | Official Stripe MCP: hosted OAuth or agent-key access, sandbox and live boundaries, API discovery and operations, action-level approvals, financial write safety, and recovery. |
| [`paypal-mcp`](skills/coding/integrations/paypal-mcp/SKILL.md) | Official PayPal MCP: sandbox and live remote or local access, runtime tool schemas, merchant payments, invoices, subscriptions, disputes, explicit approval gates, and recovery. |
| [`sentry-mcp`](skills/coding/integrations/sentry-mcp/SKILL.md) | Official Sentry MCP: scoped OAuth or local stdio, skill groups from inspect to management, telemetry search and diagnosis, privacy and write safeguards, credits, and recovery. |
| [`notion-mcp`](skills/coding/integrations/notion-mcp/SKILL.md) | Official Notion MCP: hosted OAuth or enterprise MCP tokens, plan and tool-access limits, pages, databases, comments and history, private-by-default writes, and recovery. |
| [`linear-mcp`](skills/coding/integrations/linear-mcp/SKILL.md) | Official Linear MCP: read-write and read-only hosted endpoints, OAuth and team scoping, runtime-verified tools, collaboration and sharing hazards, and recovery. |
| [`atlassian-mcp`](skills/coding/integrations/atlassian-mcp/SKILL.md) | Official Atlassian MCP: hosted v2 endpoint and OAuth, discover and execute tools with a flat alternative, Jira, Confluence, and Bitbucket operations, snapshot-safe edits, and guarded writes. |
| [`slack-mcp`](skills/coding/integrations/slack-mcp/SKILL.md) | Official Slack MCP: hosted app OAuth and user scopes, confirmed tools for search, reading, drafts, sends, canvases, and uploads, privacy and scheduling safeguards, and recovery. |
| [`figma-mcp`](skills/coding/integrations/figma-mcp/SKILL.md) | Official Figma MCP: remote and desktop connections, seat and client limits, design context reads, Code Connect, canvas and live-UI writes, credits, and visual verification. |
| [`react-aria-mcp`](skills/coding/integrations/react-aria-mcp/SKILL.md) | Official Adobe React Aria docs MCP: local stdio setup, page index and section reads, documentation-versus-installed-version checks, lookup fallback, and read-only boundaries. |
| [`carbon-mcp`](skills/coding/integrations/carbon-mcp/SKILL.md) | Official IBM Carbon MCP: hosted remote endpoint, IBMid/OAuth setup, docs/code/chart/Labs/audit tool routing, separate `carbon-builder` skill, token conservation, and failure boundaries. |

### Engineering workflow skills

Architecture, quality constraints, scoped changes, CI/CD, observability, migration, and launch planning.

These seven skills adapt selected MIT-licensed guidance from Matt Pocock's `mattpocock/skills`, Addy Osmani's `addyosmani/agent-skills`, and DietrichGebert's `ponytail`. They add architecture design, executable quality constraints, anti-overengineering decisions, CI/CD, production observability, migration, and launch planning without replacing USEAI's existing owners for scoped delivery, code quality, testing, diagnostics, and review. Each directory has its own `SOURCE.md`; licensing and local changes are recorded in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

| Skill | What it covers |
|---|---|
| [`codebase-design`](skills/coding/engineering/codebase-design/SKILL.md) | Deep-module design vocabulary, placement of seams and adapters, dependency categories, test surfaces, and optional alternative-interface comparison; adapted from `mattpocock/skills`. |
| [`constraint-driven-development`](skills/coding/engineering/constraint-driven-development/SKILL.md) | Project-owned quality constraints, executable checks placed by cost, optional ratchets, and detection of weakened thresholds, skipped checks, or stripped assertions; adapted from `addyosmani/agent-skills`. |
| [`minimal-complete-change`](skills/coding/engineering/minimal-complete-change/SKILL.md) | Anti-overengineering decision ladder, reuse before addition, smallest complete change, required safeguards, and lightweight checks for non-trivial logic; adapted and locally renamed from `DietrichGebert/ponytail`. |
| [`ci-cd-and-automation`](skills/coding/engineering/ci-cd-and-automation/SKILL.md) | Selectable pipeline gates, GitHub Actions examples, safe CI-failure feedback, environments, secrets, caching, and team-chosen merge protections; adapted from `addyosmani/agent-skills`. |
| [`observability-and-instrumentation`](skills/coding/engineering/observability-and-instrumentation/SKILL.md) | On-call questions, structured logs, correlation and entry-point fields, RED/USE metrics, traces, symptom alerts, runbooks, and telemetry verification; adapted from `addyosmani/agent-skills`. |
| [`deprecation-and-migration`](skills/coding/engineering/deprecation-and-migration/SKILL.md) | Maintenance versus removal decisions, advisory and compulsory deprecation, incremental consumer migration, database expand/contract, and old-path removal under USEAI scope rules; adapted from `addyosmani/agent-skills`. |
| [`shipping-and-launch`](skills/coding/engineering/shipping-and-launch/SKILL.md) | Pre-launch checks, feature flags, staged rollout, example decision thresholds, monitoring, post-launch verification, and rollback or recovery plans; adapted from `addyosmani/agent-skills`. |

### Knowledge graphs

Turn code, documentation, papers, images, and videos into a queryable knowledge graph with HTML maps, reports, graph queries, and MCP access through the complete Graphify suite.

| Skill | What it covers |
|---|---|
| [`graphify`](skills/coding/knowledge-graph/graphify/SKILL.md) | Complete upstream Graphify repository: extraction pipeline, graph queries, HTML maps, reports, Python package, and MCP server instructions. |

### GitHub MCP workflows

Work GitHub repositories, issues, pull requests, reviews, releases, security alerts, and Actions failures with the complete GitHub MCP Server repository and its 18 official workflow skills.

| Skill | What it covers |
|---|---|
| [`github-mcp-server`](skills/coding/github/github-mcp-server/SKILL.md) | Complete upstream GitHub MCP Server repository: Go server and 18 bundled workflow skills, with local or remote MCP setup and tool-routing notes. |

### Current library documentation

Retrieve current library, framework, and API documentation and code examples through Context7 MCP or CLI with the complete Context7 suite.

| Skill | What it covers |
|---|---|
| [`context7`](skills/coding/documentation/context7/SKILL.md) | Complete upstream Context7 repository: MCP and CLI skills, find-docs workflow, server source, and setup for live documentation lookup. |

### Upstream suite integration

Source, classify, and index complete upstream skill, script, or MCP repositories under `skills/` without rewriting their instructions or scripts.

| Skill | What it covers |
|---|---|
| [`upstream-suite-integration`](skills/coding/upstream-suites/upstream-suite-integration/SKILL.md) | Full-repository clones at a pinned commit, domain classification, entry and provenance records, catalog and collection indexes, licenses, and verification. |

## 3D modeling

Headless parametric 3D modeling with Sculta: CLI and MCP setup, geometry checks, renders, blueprints, and exports.

| Skill | What it covers |
|---|---|
| [`sculta-3d-modeling`](skills/3d/sculta-3d-modeling/SKILL.md) | Sculta headless parametric 3D modeling: direct CLI and MCP workflows through npx, discovering the installed language reference, strict geometry checks, renders and blueprints, and exports. |

## Game development skills

The `skills/game-dev/` category contains 88 guides. Its 83 core game-development skills are adapted from [awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) v3.0.1. They are a third-party collection with its own attribution. The upstream guidance is preserved; changes are limited to normalizing frontmatter metadata, turning the nine genre `Related:` paragraphs and the Ebitengine composition heading into `Related skills` sections, adding `Related skills` sections to `router`, `game-loop`, `game-visuals`, and `web-game-playtest`, and folding the upstream router into the same directory layout. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for the license, source commit, notice, and complete change list. Use `router` when the right engine or skill is unclear; then load only the selected engine, discipline, genre, or workflow skill and its references. The remaining five guides are Agent Sprite Forge skills under `agent-sprite-forge/`, with their own attribution below.

### Game routing

Start here when the engine, task, or right game-development guide is unclear; routes to engine, discipline, genre, and workflow skills.

| Skill | What it covers |
|---|---|
| [`router`](skills/game-dev/routing/router/SKILL.md) | Routes a game-development request to the right engine, discipline, genre, or workflow skill; start here when the task or engine is unclear. |

### Godot skills

Godot 4 development: GDScript and C#, nodes and scenes, signals, 2D and 3D, physics, UI, animation, shaders, resources, audio, multiplayer, export, and headless tests.

| Skill | What it covers |
|---|---|
| [`godot-gdscript`](skills/game-dev/godot/godot-gdscript/SKILL.md) | GDScript 2.0: static typing, `@export`/`@onready`, `await`, porting 3.x code |
| [`godot-nodes-scenes`](skills/game-dev/godot/godot-nodes-scenes/SKILL.md) | Scene tree, instancing, autoloads, checker for broken `res://` paths and uids |
| [`godot-signals-groups`](skills/game-dev/godot/godot-signals-groups/SKILL.md) | Typed signals, `connect()` with Callables, event buses, groups |
| [`godot-2d-movement`](skills/game-dev/godot/godot-2d-movement/SKILL.md) | `CharacterBody2D` platformer and top-down movement, slopes, one-way platforms, headless landing test |
| [`godot-tilemap`](skills/game-dev/godot/godot-tilemap/SKILL.md) | `TileMapLayer`/`TileSet`: atlases, data layers, terrain autotiling, runtime `set_cell` |
| [`godot-physics`](skills/game-dev/godot/godot-physics/SKILL.md) | Body and Area types (2D+3D), collision layers/masks, raycasts, Jolt |
| [`godot-ui-control`](skills/game-dev/godot/godot-ui-control/SKILL.md) | `Control` nodes: anchors, containers, themes, focus, headless layout check |
| [`godot-animation`](skills/game-dev/godot/godot-animation/SKILL.md) | `AnimationPlayer`, `AnimationTree` state machines, `AnimatedSprite2D`, `Tween` |
| [`godot-shaders`](skills/game-dev/godot/godot-shaders/SKILL.md) | Godot shading language: `canvas_item`, `spatial` and particle shaders, headless compile check |
| [`godot-3d-essentials`](skills/game-dev/godot/godot-3d-essentials/SKILL.md) | 3D cameras, lights, `WorldEnvironment`, materials, `GridMap`, headless scene check |
| [`godot-resources`](skills/game-dev/godot/godot-resources/SKILL.md) | Custom `Resource` data, `.tres`, shared vs `duplicate_deep()`, threaded loading |
| [`godot-audio`](skills/game-dev/godot/godot-audio/SKILL.md) | `AudioStreamPlayer` 2D/3D, buses, volume, looping, playback position for beat sync |
| [`godot-multiplayer`](skills/game-dev/godot/godot-multiplayer/SKILL.md) | ENet, `@rpc`, `MultiplayerSpawner`/`MultiplayerSynchronizer`, two-instance headless test |
| [`godot-export`](skills/game-dev/godot/godot-export/SKILL.md) | Export templates and presets, command-line export, web COOP/COEP headers |
| [`godot-csharp`](skills/game-dev/godot/godot-csharp/SKILL.md) | C#/.NET in Godot: partial classes, `[Export]`/`[Signal]`, signals as events, GDScript interop |
| [`godot-gdscript-headless-testing`](skills/game-dev/godot/godot-gdscript-headless-testing/SKILL.md) | GDScript tests with `godot --headless`, non-zero exit on failure, CI jobs |

### Unity skills

Unity development: C# scripting, input, physics, animation, ScriptableObjects, 2D tilemaps, NavMesh, build pipelines, and size optimization.

| Skill | What it covers |
|---|---|
| [`unity-csharp-scripting`](skills/game-dev/unity/unity-csharp-scripting/SKILL.md) | `MonoBehaviour` lifecycle, serialization, `.meta`/GUID discipline, command-line compile and test checks |
| [`unity-input-system`](skills/game-dev/unity/unity-input-system/SKILL.md) | Input System: `.inputactions`, action maps, `PlayerInput`, control schemes |
| [`unity-physics`](skills/game-dev/unity/unity-physics/SKILL.md) | 3D and 2D physics: Rigidbody and Rigidbody2D, collisions, layers, raycasts, joints |
| [`unity-animation`](skills/game-dev/unity/unity-animation/SKILL.md) | Animator: states and transitions, blend trees, Avatar Masks, root motion, humanoid IK |
| [`unity-scriptableobjects`](skills/game-dev/unity/unity-scriptableobjects/SKILL.md) | `ScriptableObject` config assets, shared runtime variables, event channels |
| [`unity-tilemap-2d`](skills/game-dev/unity/unity-tilemap-2d/SKILL.md) | Tile Palette, Tilemap Collider 2D with a Composite Collider, Rule Tiles, runtime `SetTile` |
| [`unity-navmesh`](skills/game-dev/unity/unity-navmesh/SKILL.md) | AI Navigation: `NavMeshSurface` baking, `NavMeshAgent`, `NavMeshLink`, runtime rebakes |
| [`unity-build-pipeline`](skills/game-dev/unity/unity-build-pipeline/SKILL.md) | Build and player settings, IL2CPP vs Mono, code stripping, scripted and CI builds, Addressables |
| [`unity-build-size`](skills/game-dev/unity/unity-build-size/SKILL.md) | Build Report triage, uncompressed glTF/GLB textures, texture/audio import budgets, per-platform size levers (Web, Android, iOS, desktop, Steam) |

### Unreal Engine skills

Unreal Engine development: Blueprints, C++ gameplay, Enhanced Input, behavior trees and StateTree, Niagara, packaging, and build logs.

| Skill | What it covers |
|---|---|
| [`unreal-blueprints`](skills/game-dev/unreal/unreal-blueprints/SKILL.md) | Blueprint Classes vs the Level Blueprint, Event Graph, Cast, Interfaces, Event Dispatchers |
| [`unreal-cpp-gameplay`](skills/game-dev/unreal/unreal-cpp-gameplay/SKILL.md) | C++ reflection (`UCLASS`/`UPROPERTY`), Gameplay Framework, GC-safe pointers, command-line builds |
| [`unreal-enhanced-input`](skills/game-dev/unreal/unreal-enhanced-input/SKILL.md) | Input Actions, Mapping Contexts, `ETriggerEvent` bindings, remappable keys |
| [`unreal-behavior-trees`](skills/game-dev/unreal/unreal-behavior-trees/SKILL.md) | Behavior Trees, Blackboards, EQS and StateTree: Observer Aborts, C++ `BTTask` nodes |
| [`unreal-niagara`](skills/game-dev/unreal/unreal-niagara/SKILL.md) | Niagara systems, emitters, User parameters, spawning, bounds, GPU vs CPU sim |
| [`unreal-packaging`](skills/game-dev/unreal/unreal-packaging/SKILL.md) | Shipping builds, cooking, pak/IoStore, `RunUAT BuildCookRun`, reading UAT and cook logs |

### Ebitengine skills

Go 2D games with Ebitengine: game loop, input, pixel-art rendering, text, audio, tests, and desktop, web, and mobile builds.

| Skill | What it covers |
|---|---|
| [`ebitengine-game`](skills/game-dev/ebitengine/ebitengine-game/SKILL.md) | Go 2D games: play-and-retry loop, input, pixel-art scaling, text, audio, tests, desktop, WASM and mobile builds |

### Web game engine skills

Browser game development and playtesting: Phaser, PixiJS, three.js, real-input playtests, physics, rendering, loading, and materials.

| Skill | What it covers |
|---|---|
| [`web-game-playtest`](skills/game-dev/web-engines/web-game-playtest/SKILL.md) | Play a browser game with real inputs, assert results and capture screenshots on desktop and touch |
| [`phaser-core`](skills/game-dev/web-engines/phaser-core/SKILL.md) | Phaser 4.3 (and pinned 3.90): Game config, Scene lifecycle, loader, Phaser 3 to 4 migration |
| [`phaser-arcade-physics`](skills/game-dev/web-engines/phaser-arcade-physics/SKILL.md) | Arcade Physics: bodies, velocity, gravity, colliders vs overlaps, groups, bullet pools |
| [`pixijs-rendering`](skills/game-dev/web-engines/pixijs-rendering/SKILL.md) | PixiJS 8.23 for games: async init, `Assets`, `Container`/`Sprite` scene graph, pointer drag, v7 to v8 |
| [`threejs-scene-setup`](skills/game-dev/web-engines/threejs-scene-setup/SKILL.md) | three.js r187 scene, camera, renderer, `setAnimationLoop`, resize, `OrbitControls`, `WebGPURenderer` |
| [`threejs-gltf-loading`](skills/game-dev/web-engines/threejs-gltf-loading/SKILL.md) | glTF/GLB loading with DRACO, Meshopt and KTX2, `AnimationMixer` cross-fades, `SkeletonUtils` clones |
| [`threejs-materials-lighting`](skills/game-dev/web-engines/threejs-materials-lighting/SKILL.md) | Standard, physical and unlit materials, lights, shadows, HDR environments, tone mapping |

### Other game engine skills

Bevy, pygame-ce, LÖVE, Defold, and Roblox: ECS, game loops, saves, Luau scripting, DataStores, UI, networking, characters, physics, Studio workflows, and simulator economies.

| Skill | What it covers |
|---|---|
| [`bevy-ecs`](skills/game-dev/other-engines/bevy-ecs/SKILL.md) | Bevy ECS: components, `Query`/`Commands` systems, schedules, States, observers, headless tests (Bevy 0.20) |
| [`pygame-core`](skills/game-dev/other-engines/pygame-core/SKILL.md) | pygame-ce event-update-draw loop, delta time, `Surface`/`Rect`, sprite groups, headless tests (pygame-ce 2.5.8) |
| [`love2d-core`](skills/game-dev/other-engines/love2d-core/SKILL.md) | LÖVE callbacks, `conf.lua`, fixed steps, crisp pixel-art scaling, `love.filesystem` saves (LÖVE 11.5) |
| [`defold-core`](skills/game-dev/other-engines/defold-core/SKILL.md) | Defold collections, game objects, input focus, `msg.post`, factories, collection proxies, Bob builds (Defold 1.14.2) |
| [`roblox-luau`](skills/game-dev/other-engines/roblox-luau/SKILL.md) | Luau services, Instances, Script vs LocalScript vs ModuleScript, `task` library, typed Luau, selene and luau-lsp checks |
| [`roblox-datastores`](skills/game-dev/other-engines/roblox-datastores/SKILL.md) | `DataStoreService`: load on join, save on leave and `BindToClose`, `UpdateAsync`, session locking, ordered leaderboards |
| [`roblox-ui`](skills/game-dev/other-engines/roblox-ui/SKILL.md) | `ScreenGui`/`PlayerGui`, `UDim2` scaling, layouts, safe areas, StyleSheet, gamepad selection, touch controls |
| [`roblox-networking`](skills/game-dev/other-engines/roblox-networking/SKILL.md) | Remote contracts, server authority, rate limits, hit validation, replication |
| [`roblox-characters`](skills/game-dev/other-engines/roblox-characters/SKILL.md) | `CharacterAdded` lifecycle, `Humanoid`, R6/R15/custom rigs, respawn, Tools |
| [`roblox-physics`](skills/game-dev/other-engines/roblox-physics/SKILL.md) | Assemblies, constraints, collision groups, `Raycast`/`Shapecast`, network ownership |
| [`roblox-studio-workflow`](skills/game-dev/other-engines/roblox-studio-workflow/SKILL.md) | Safe edits to an existing place or Rojo project, proven with the right test mode or Studio MCP |
| [`roblox-simulator-economy`](skills/game-dev/other-engines/roblox-simulator-economy/SKILL.md) | Simulator/tycoon/idle economy: cost curves, income per second, rebirth pacing, big numbers, paid-egg odds (Lune 0.11.2 calculator) |

### Game discipline skills

Engine-neutral game disciplines: assets and visuals, AI, procedural generation, dialogue, saves, audio, shaders, physics, level design, input, feel, UI, cameras, and performance.

| Skill | What it covers |
|---|---|
| [`create-game-assets`](skills/game-dev/disciplines/create-game-assets/SKILL.md) | Consistent game art: style guides, sprites, pixel art, tilesets, icons, textures, QA and licence records |
| [`game-visuals`](skills/game-dev/disciplines/game-visuals/SKILL.md) | Describe the look you want. Match lighting, reflections, particles and effects to the device. |
| [`game-ai`](skills/game-dev/disciplines/game-ai/SKILL.md) | Enemy and NPC AI: choosing FSM, BT, utility or GOAP; perception, steering, A* pathfinding |
| [`ai-behavior-trees-utility-ai`](skills/game-dev/disciplines/ai-behavior-trees-utility-ai/SKILL.md) | Engine-neutral behavior tree and utility AI code: Blackboard, reactive composites, decorators, response curves |
| [`procedural-gen`](skills/game-dev/disciplines/procedural-gen/SKILL.md) | Seeded RNG, dungeon layouts, wave function collapse, noise terrain, loot tables |
| [`dialogue-systems`](skills/game-dev/disciplines/dialogue-systems/SKILL.md) | Branching dialogue with Ink, Yarn Spinner or a JSON graph: choices, conditions, variables, localization IDs |
| [`save-systems`](skills/game-dev/disciplines/save-systems/SKILL.md) | What to serialize, slots and autosave, atomic writes, versioned migration |
| [`audio-design`](skills/game-dev/disciplines/audio-design/SKILL.md) | Bus layout, decibel volume sliders, loudness, ducking, adaptive music, SFX variation |
| [`shader-programming`](skills/game-dev/disciplines/shader-programming/SKILL.md) | How effects work (dissolve, outline, fresnel rim, post) in GLSL with HLSL equivalents |
| [`physics-tuning`](skills/game-dev/disciplines/physics-tuning/SKILL.md) | Fixed timestep and interpolation, CCD against tunnelling, damping, solver iterations, layer matrices |
| [`level-design`](skills/game-dev/disciplines/level-design/SKILL.md) | Player metrics, key and ability gating with a soft-lock check, blockouts, pacing |
| [`input-systems`](skills/game-dev/disciplines/input-systems/SKILL.md) | Named actions, stick deadzones, buffered presses, rebinding with conflict checks |
| [`game-feel`](skills/game-dev/disciplines/game-feel/SKILL.md) | Juice: trauma-based screen shake, hit-stop, eased tweens, squash & stretch, knockback |
| [`game-ui-ux`](skills/game-dev/disciplines/game-ui-ux/SKILL.md) | HUD and menu rules: anchors, scaling, safe areas, gamepad focus, event-driven HUDs, accessibility minimums |
| [`camera-systems`](skills/game-dev/disciplines/camera-systems/SKILL.md) | 2D follow with deadzone and look-ahead, third-person orbit, first-person look, split-screen |
| [`performance-optimization`](skills/game-dev/disciplines/performance-optimization/SKILL.md) | Measure first: CPU- vs GPU-bound, then the biggest fix (draw calls, pooling, GC spikes) |

### Game genre skills

Genre-specific design and implementation: platformers, roguelikes, RPGs, shooters, tower defense, card games, visual novels, survival crafting, and puzzles.

| Skill | What it covers |
|---|---|
| [`platformer`](skills/game-dev/genres/platformer/SKILL.md) | Jump feel (coyote time, jump buffer, variable height, fall gravity), wall jumps, hazards, checkpoints, jump calculator |
| [`roguelike`](skills/game-dev/genres/roguelike/SKILL.md) | Run structure, permadeath, meta-progression, seeded and daily runs, turn order, field of view |
| [`rpg`](skills/game-dev/genres/rpg/SKILL.md) | Stats with a modifier stack, XP curves, damage formulas, items and equipment, quests |
| [`fps-shooter`](skills/game-dev/genres/fps-shooter/SKILL.md) | Hitscan vs projectiles, time-to-kill, damage falloff, recoil, ADS sensitivity, lag-compensated hits |
| [`tower-defense`](skills/game-dev/genres/tower-defense/SKILL.md) | Lane and maze pathing, wave pacing, targeting, armoured and flying counters, gold economy, wave-curve checker |
| [`card-game`](skills/game-dev/genres/card-game/SKILL.md) | Cards as data with one effect interpreter, deck zones, trigger stack, seeded shuffles, roguelike deckbuilders |
| [`visual-novel`](skills/game-dev/genres/visual-novel/SKILL.md) | Routes and endings, save-anywhere, backlog, skip-read-only, typewriter text (Ren'Py or any engine) |
| [`survival-crafting`](skills/game-dev/genres/survival-crafting/SKILL.md) | Gathering, recipes and tech trees, carry weight, spoilage, needs, base building |
| [`puzzle`](skills/game-dev/genres/puzzle/SKILL.md) | Match-3 cascades, Sokoban, unique-solution grids, exact undo, solver-checked levels |

### Game workflow skills

End-to-end game production: full game loop, game jams, rapid prototypes, Steam and itch publishing, and living GDD documentation.

| Skill | What it covers |
|---|---|
| [`game-loop`](skills/game-dev/workflows/game-loop/SKILL.md) | Turn an idea into a playable game, test and refine it, then replay the finished build. Includes resumable checkpoints. |
| [`game-jam`](skills/game-dev/workflows/game-jam/SKILL.md) | Read the jam rules, scope to the clock, keep a cut list, check the build before submitting |
| [`prototype-fast`](skills/game-dev/workflows/prototype-fast/SKILL.md) | Test a mechanic, decide what to keep, or scope a pitch slice |
| [`steam-publish`](skills/game-dev/workflows/steam-publish/SKILL.md) | SteamPipe: depots, `app_build` scripts, `steamcmd` uploads, beta branches, SetLive, store review |
| [`itch-publish`](skills/game-dev/workflows/itch-publish/SKILL.md) | `butler push` to channels, platform tags, HTML5 builds, `--userversion`, CI uploads |
| [`game-docs`](skills/game-dev/workflows/game-docs/SKILL.md) | One-page GDD with a feature index and short per-feature notes, kept in sync with the code |

### Agent Sprite Forge skills

2D game art production: sprites and animation from generation or video, maps, media-route checks, and code-drawn art.

These five third-party skills (Agent Sprite Forge 0.7.0) cover 2D sprites, animation, maps, media routing, and code-drawn game art. Keep all five installed as siblings because their scripts call one another by relative path.

| Skill | What it covers |
|---|---|
| [`generate2dsprite`](skills/game-dev/agent-sprite-forge/generate2dsprite/SKILL.md) | 2D character, creature, prop, icon, and FX pipeline: art planning and generation, existing-frame processing, master approval, keying, slicing, registration, palette checks, QA, and Aseprite or Godot exports. |
| [`video2dsprite`](skills/game-dev/agent-sprite-forge/video2dsprite/SKILL.md) | Character and creature animation: per-action clip generation from an approved master, single-clip processing of supplied footage without a media account, gating, matting, timing, HD or pixel finishing, and engine packages. |
| [`generate2dmap`](skills/game-dev/agent-sprite-forge/generate2dmap/SKILL.md) | 2D maps and scenes: map-art planning, data-driven layouts, collision and navigation checks, environment motion, playable previews, and Tiled, Godot 4, or LDtk export. |
| [`generate2dmedia`](skills/game-dev/agent-sprite-forge/generate2dmedia/SKILL.md) | Media-route layer: checks providers and host tools, generates through a configured API, native host media tool, or signed-in CLI, and records spend and provenance. |
| [`codeart2d`](skills/game-dev/agent-sprite-forge/codeart2d/SKILL.md) | Explicit-request or no-route fallback: code-drawn pixel sprites, SVG props and UI, rigged characters, JS-runtime FX, autotiles, layouts, parallax, and QA sheets. |

### Composition studio

Composition and audio work: signal and listening evidence, audio charts, composition decisions, instrumental production, songwriting, lyrics, Japanese song craft, and audio-to-MIDI transcription.

| Skill | What it covers |
|---|---|
| [`music-listening`](skills/music/music-listening/SKILL.md) | Local, non-generative signal evidence from recordings: estimated tempo, beats, key, major/minor triads, optional monophonic pitch, measured RMS and spectral/timbre descriptors, onset times, stereo and harmonic/percussive behavior, with explicit abstentions and limits. |
| [`songsee`](skills/music/songsee/SKILL.md) | Local Go visualization CLI for spectrogram, mel, chroma, HPSS, self-similarity, loudness, tempogram, MFCC, and spectral-flux images; charts require a vision channel and never replace listening or quality judgment. |
| [`galdr`](skills/music/galdr/SKILL.md) | Experimental local listening-proxy CLI: timed tonal, harmonic, foreground, resonance, roughness, pressure, attention, pattern, and silence evidence for hypotheses; proxies are not human perception or a quality score. |
| [`hear-music`](skills/music/hear-music/SKILL.md) | Local quick metadata, spectrogram/feature images, and rough JSON tempo/key/onset/chroma/note/MIDI output; monophonic pitch is unreliable on dense mixes; non-commercial upstream license. |
| [`composition-studio`](skills/music/composition-studio/SKILL.md) | Agent-written instrumental music: score checks, sampled and synthesized performance, revisions, stems, mixing, mastering, and seamless game loops. |
| [`music-composition`](skills/music/music-composition/SKILL.md) | Composition decisions and craft across genres: harmony, melody, counterpoint, rhythm, form, orchestration, genre conventions, diagnosis, revision, and reference research. |
| [`vocaler-music-skills`](skills/music/vocaler-music-skills/SKILL.md) | Indexed Vocaler guides for lyrics, rhyme, hooks, melody, song form, prompts, instrument selection, arrangement, mixing feedback, theory, metadata, and release work. |
| [`audio-to-midi`](skills/music/audio-to-midi/SKILL.md) | Audio-to-MIDI and MusicXML transcription with Basic Pitch or a piano model, optional Demucs stem separation, and tempo, key, chord, dynamics, and instrument estimates. |
| [`japanese-composition-skills`](skills/music/japanese-composition-skills/SKILL.md) | Japanese popular-song techniques: melody development, harmonization, 118 progressions, 50 modulation methods, A-melo/B-melo/sabi forms, band arrangement, mixing, vocal production, and jazz ad-lib. |

## Tools

Focused local utilities: floor-plan and CAD conversion to an offline HTML interior designer, and Windows NCM audio export to original MP3 or FLAC.

| Skill | What it covers |
|---|---|
| [`ncm-to-mp3`](skills/tools/ncm-to-mp3/SKILL.md) | Windows x64 NCM audio export with the bundled ncmdump 2.0.0 CLI: original MP3 or FLAC output, single-file and batch workflows, source safety, and per-file failure verification. |
| [`house-plan-designer`](skills/tools/house-plan-designer/SKILL.md) | Floor-plan images, CAD screenshots, vector PDFs, and DXF sets to a single-file offline HTML interior designer: recognition routes, HouseSpec authoring, reconciliation, furnishing, MEP, QA, and delivery. |

## CAD and drawings

View, draw, edit, measure, audit, diff, and convert native DWG, DXF, DST, DWS, and DWT files locally with the complete Maiyulao CAD suite, its CLI, and its `cad_eval` MCP tool.

| Skill | What it covers |
|---|---|
| [`maiyulao-cad`](skills/cad/maiyulao-cad/SKILL.md) | Complete upstream Maiyulao CAD v14.0.0 repository: pure Rust CAD engine, CLI, MCP server, installer, quantity-takeoff workflow, and full documentation. |

## Desktop automation

Take screenshots, inspect Windows UI, control apps, keyboard, mouse, clipboard, PowerShell, files, registry, and processes through the complete Windows-MCP suite with 21 MCP tools.

| Skill | What it covers |
|---|---|
| [`windows-mcp`](skills/desktop/windows-mcp/SKILL.md) | Complete upstream Windows-MCP repository: Python MCP server with 21 tools, plugin setup, and desktop-control, setup, and troubleshooting skills. |

## Media editing

Cut, join, caption, resize, compress, and convert video and audio with checked results using the complete ffmpeg-skill suite, its Rust CLI, and its MCP server.

| Skill | What it covers |
|---|---|
| [`ffmpeg-skill`](skills/media/ffmpeg-skill/SKILL.md) | Complete upstream ffmpeg-skill v5.6.8 repository: Rust CLI and MCP server, setup command, FFmpeg workflows, and safety guidance. |

## OCR and document parsing

Run OCR, parse document images and PDFs, and extract structured text, tables, formulas, and reading order with the complete PaddleOCR suite, local models, and its MCP server.

| Skill | What it covers |
|---|---|
| [`paddleocr`](skills/ocr/paddleocr/SKILL.md) | Complete upstream PaddleOCR repository: document-parsing and text-recognition skills, local models, MCP server source, and integration guides. |

## Recent research

Research recent social and web discussions across Reddit, Hacker News, and other sources into sourced briefs with the complete last30days suite and its optional Go MCP server.

| Skill | What it covers |
|---|---|
| [`last30days`](skills/research/last30days/SKILL.md) | Complete upstream last30days repository: research skill and engine, Go MCP server with `research` and `preflight` tools, setup, and `.mcpb` packaging. |

## Web scraping

Scrape and crawl websites, extract structured data, handle JavaScript pages, and write Python spiders with the complete Scrapling suite, CLI, 17-tool MCP server, and official skill.

| Skill | What it covers |
|---|---|
| [`scrapling`](skills/web/scrapling/SKILL.md) | Complete upstream Scrapling repository: Python library, CLI, 17-tool MCP server, and the official Scrapling skill. |

## Construction project skills

Run construction project-engineer workflows with the complete Construction Skills for Claude Code suite: inventory project documents, split drawing sets and spec manuals, extract schedules, build submittal logs, tabulate and evaluate bids, draft RFIs and subcontracts, research building codes, review submittals, and audit tags or takeoffs using its fourteen Claude Code skills and Python scripts.

| Skill | What it covers |
|---|---|
| [`claude-code-construction`](skills/construction/claude-code-construction/SKILL.md) | Complete upstream Construction Skills repository: Claude Code plugin, fourteen project-engineer skills, Python scripts, setup, hooks, evals, and documentation; Claude Code and Python 3.10+ required, MIT. |

The eleven suites above are complete upstream repositories at pinned commits. Their star counts (2026-12-30 and 2026-12-31), licenses, local additions, and relevant caveats are recorded in each suite's `UPSTREAM.md` and in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). Start with each suite's root `SKILL.md` for its plugin, MCP, or script entry points and requirements; some suites require API keys, local models, extra runtimes, or elevated desktop access, and each upstream README and skill states its own requirements.

## How skills combine

- For an enterprise admin interface, use the `web-*` skills for behavior, states and accessibility, then add the `tob-*` skills for the light visual layer. Load `web-tables-and-filters`, `web-forms-and-recovery` or `web-keyboard-focus-and-dialogs` only when the page contains those concerns.
- For a Web interface that explicitly uses Adobe Spectrum 2, use `spectrum-design-foundations` for visual rules, `spectrum-s2-composition` for app frame and container decisions, `spectrum-component-guidance` for component choice, and `spectrum-content-design` for wording; implement with `react-spectrum-2` (React S2) or `spectrum-web-components` (Web Components Gen 2). Add `spectrum-visual-review` to review and `react-aria-accessibility` for custom React controls. Do not combine `tob-*` or `toc-*` visual values with Spectrum on the same surface.
- For an IBM-branded artifact or digital product that explicitly follows IBM Design Language or IBM Carbon, use `ibm-design-language` for brand principles and visual direction; for product UI add `carbon-design-foundations` for foundations, `carbon-components-and-patterns` for component choice, `carbon-content-design` for copy, `carbon-data-visualization` for charts and dashboards, and `carbon-for-ai` for AI experiences. Implement with `carbon-react` or `carbon-web-components`; use `carbon-getting-started` for kits and contribution, `carbon-v11-migration` only to upgrade an existing v10 project, and `carbon-mcp` when current Carbon documentation is needed through the official server. Review with `carbon-visual-review`, and add the relevant `web-*` skills and `interaction-motion`. Do not combine the IBM/Carbon visual layer with `tob-*`, `toc-*`, or Spectrum on the same surface.
- For accessible behavior of custom React controls, start with `react-aria-accessibility`; React Spectrum 2 components already include that behavior, so do not wrap them in a second provider or focus scope. Generic Web requirements remain with the relevant `web-*` skills.
- For a native mobile app, start with `app-experience-foundations`, then load the `app-*` topics the screen needs. Add `toc-brand-and-color` and the other `toc-*` visual skills when a consumer product needs a brand layer; App keeps the final say on dark, high-contrast and reduced-transparency behavior.
- For a mobile H5 experience, use the `web-*` skills for interaction and accessibility and the `toc-*` skills for brand and visual polish. `interaction-motion` and `gesture-haptics-and-sound` cover motion and gesture concerns for either family.
- For implementation work, load the `coding/rules` skills that match the change. For example, an idempotent payment retry uses `async-state-and-retries` and `error-handling-and-diagnostics`; a fix is not finished until `testing-strategy` and, for a UI issue, `ui-evidence-and-recheck` say what evidence is still missing.
- For GitHub repositories, code search, issues, pull requests, reviews, Actions, releases, or security work through the official MCP server, load `github-mcp`; it owns connection boundaries, account and repository targeting, tool selection, GitHub-specific write boundaries, and the map of official MCP workflow skills. Add `evidence-and-troubleshooting` when a GitHub claim needs current-source verification.
- For CNB repository, Issue, pull request, release, build, registry, or knowledge-base work, load `cnb-mcp`; it owns MCP connection checks, login, host and repository context, and `cnb_run` usage. Add `evidence-and-troubleshooting` when a CNB claim needs current-source verification.
- For cloud, payment, observability, collaboration, or design work through another vendor's official MCP server, load the matching guide from the Developer service integrations table. It owns that service's verified server options, permission boundaries, tool routing, and write hazards. Add `evidence-and-troubleshooting` for current external facts and `async-state-and-retries` for pending approvals, long-running operations, or unknown write outcomes.
- For a complete game from a short idea, start with `game-loop`; for a focused bug, feature, or concept whose owner is clear, start with the closest specialist. Use `router` only when the right engine or skill is unclear, then load the one chosen specialist. Add discipline, genre, or workflow skills only for the problem in front of the project, and use `web-game-playtest` to verify a browser build. Game guidance does not replace the `coding/*` delivery and testing skills when the work changes code.
- For a parametric 3D part or assembly, load `sculta-3d-modeling`: run the published CLI through `npx -y sculta-3d` for one-shot builds and use the `sculta-mcp` server when the client supports MCP. Confirm the installed version and run a strict evaluation on a small model before relying on the local setup. Add `create-game-assets` only when the mesh feeds a game-art pipeline, and leave interface visual decisions to the design-system skills.
- For original instrumental music, use `composition-studio` to write, check, perform, render, mix, and master the piece. Add `audio-design` when the music must be adaptive, ducked, or integrated into a game's audio system; the skill writes instrumental parts, not lyrics or sung vocals.
- For supplied NetEase Cloud Music `.ncm` files on Windows x64, use `ncm-to-mp3` to run the bundled CLI into a fresh output directory, verify each `[Done]` result and file, and keep the source. Expect `.mp3` or `.flac` according to the audio inside; add an explicit FFmpeg transcode only when the user needs a true MP3 from a FLAC export.
- For a floor-plan image, CAD screenshot, vector PDF, or DXF, use `house-plan-designer` to choose the recognition route, write HouseSpec, reconcile walls, dimensions, door swings, and furniture, and deliver the single-file designer after QA. Add `ui-evidence-and-recheck` for rendered evidence and `code-change-practices` or `testing-strategy` only when changing its scripts.
- For 2D game art, start with the task owner: `generate2dsprite` for sprites, prop/icon/FX sheets, and existing frames, `video2dsprite` for character and creature animation, or `generate2dmap` for maps and scenes. Use `generate2dmedia` as their shared generation route and cost check; reserve `codeart2d` for an explicit request for code-drawn art or after `generate2dmedia` returns `no-route`, including when that work needs SVG, rigs, FX, autotiles, or layouts drawn from code. Keep the five Agent Sprite Forge skills installed together because they call sibling scripts by relative path.
- `delivery-and-review-workflow` is the coordination skill for multi-step work: it keeps the accepted scope, review findings and uncommitted changes distinct. It does not replace the specialist skills above.

Each `SKILL.md` names the related skills it expects. When a rule explicitly hands an issue to another skill, follow that handoff rather than copying the rule into a new place.

## Visual role and token handoff

- Every surface has one visual source. The `tob-*` skills own light visual roles and values for enterprise PC Web. The `toc-*` skills own the optional light brand and visual layer for consumer mobile App and H5. The `app-*` skills own native App experience and its shared fallback for dark, high-contrast, and reduced-transparency roles in `app-visual-roles-and-icons`; `web-*` owns complete browser behavior and themes and reuses that shared fallback when no existing design system exists. The Spectrum 2 skills (`spectrum-design-foundations`, `spectrum-s2-composition`, `spectrum-component-guidance`, `spectrum-content-design`, the selected implementation skill `react-spectrum-2` or `spectrum-web-components`, and `spectrum-visual-review`) own the Spectrum layer only for surfaces that explicitly adopt it, and do not combine with `tob-*` or `toc-*` on the same surface; `react-aria-accessibility` supplies accessible behavior for custom React controls and a project that explicitly chooses it, not a competing visual layer. The IBM Design Language and Carbon skills (`ibm-design-language`, `carbon-design-foundations`, `carbon-components-and-patterns`, `carbon-content-design`, `carbon-data-visualization`, `carbon-for-ai`, `carbon-react`, `carbon-web-components`, `carbon-v11-migration`, `carbon-getting-started`, and `carbon-visual-review`) own the IBM brand and Carbon product layer only for surfaces that explicitly adopt them, and do not combine with `tob-*`, `toc-*`, or Spectrum on the same surface. The `carbon-mcp` guide under `coding/integrations` owns the official IBM Carbon MCP connection and current-documentation lookup; it supplies documentation access, not a visual layer. Light brand and dark fallback are not competing brands, and engineering must not infer either one from default component-library values.
- There is one token owner per product. This library defines visual roles, values, and constraints; it does not deliver CSS variables, token JSON, or component specifications. The product names one design-system or visual lead as the sole owner of machine-readable tokens. That owner exports once from the visual source above and records the source skill and section, version or date, derived or overridden items, and contrast acceptance. Engineering, skill authors, and other roles do not issue competing tokens from the same source. If no owner is named, the handoff must say "tokens pending export" and cannot claim visual sign-off.
- Every exported token includes at least the role name, value, allowed background and state, text or graphics use, and source. Brand substitution changes only brand roles; semantic roles keep their meaning. Readability takes priority when decorative choices conflict, and derived values are recalculated before entering the token table. Brand inputs, derivation, and conflict rules remain in each visual family's brand guidance. Default values are team baselines, not platform mandates.

## Assets and provenance

Skills distinguish official platform requirements from team-chosen baselines and show their sources where a rule depends on a standard. Those references are guidance, not a claim of certification.

The six Material Symbols Outlined SVG examples in `skills/design/ui/app-visual-roles-and-icons/assets/open-resources/` are third-party assets under Apache License 2.0. Their source URLs and license are recorded in [`SOURCE.md`](skills/design/ui/app-visual-roles-and-icons/assets/open-resources/SOURCE.md). Proprietary Apple HIG screenshots are not included.

The Spectrum and React Aria skills are original summaries linked to official documentation; no Adobe code or assets are bundled.

The IBM Design Language and Carbon skills are original summaries linked to official IBM documentation; no IBM code, fonts, icons, pictograms, illustrations, photographs, or other assets are bundled. Check the installed packages' own licenses and telemetry terms before shipping.

The `chartjs` skill is original USEAI guidance checked on 2026-12-24 against the published `chart.js` 4.6.3 package and official documentation updated 2026-12-06. It does not copy or bundle Chart.js source, code, or assets. Chart.js is MIT-licensed and maintained at [github.com/chartjs/Chart.js](https://github.com/chartjs/Chart.js).

The `echarts` and `antv` skills are original USEAI guidance checked on 2026-12-24 against the published `echarts` 6.1.0 and `@antv/g2` 5.4.9 packages and their official documentation. They do not copy or bundle upstream source code or assets. Apache ECharts is Apache-2.0-licensed; the AntV packages named in the guide report MIT licenses. Their MCP sections describe the Apache-hosted ECharts MCP server and the official AntV Chart MCP server; no server, credential, or upstream skill is bundled.

Sculta is an external project by wrong-nebula at [github.com/wrong-nebula/sculta](https://github.com/wrong-nebula/sculta) under GPL-3.0-or-later. The `sculta-3d-modeling` skill is original usage guidance: it invokes the published `sculta-3d` npm package through npx and does not copy, bundle, or relicense upstream engine code. The skill records the checked release (0.4.7 on 2026-12-18) and links its official CLI and MCP references.

The official GitHub MCP server is maintained in the MIT-licensed [github/github-mcp-server](https://github.com/github/github-mcp-server) repository. The `github-mcp` skill is original usage guidance for that server; it does not copy or bundle upstream code, workflow skills, or assets. It records the checked release `v2.4.1` (commit `f93e28a5369e3519df8a5edbad0cb7e1df10a76b`), links the official documentation, and maps the repository's 18 upstream MCP workflow skills to the server's opt-in skills extension. The source record is in [`skills/coding/integrations/github-mcp/SOURCE.md`](skills/coding/integrations/github-mcp/SOURCE.md).

CNB and its MCP server are maintained in the MIT-licensed [cnb/skills/cnb-skill](https://cnb.cool/cnb/skills/cnb-skill) project. The `cnb-mcp` skill is original usage guidance for the published `@cnbcool/cnb-cli` MCP server; it does not copy or bundle upstream code. It records the checked release `1.26.19` (commit `57b05a05121437fd1b206827357872ebad6d35`), links the official documentation, and maps the project's 11 upstream companion skills to the MCP workflow. The source record is in [`skills/coding/integrations/cnb-mcp/SOURCE.md`](skills/coding/integrations/cnb-mcp/SOURCE.md).

The seventeen additional integration skills are original USEAI guidance for official MCP offerings from Alibaba Cloud, Tencent Cloud, Cloudflare, Vercel, AWS, Microsoft Azure, Google Cloud, Supabase, Stripe, PayPal, Sentry, Notion, Linear, Atlassian, Slack, Figma, and Adobe React Aria. They do not copy or bundle vendor servers, vendor skills, code, or assets. Each folder's `SOURCE.md` records the official pages checked on 2026-12-19 or 2026-12-23, pinned releases or commits where the vendor publishes them, and any documentation conflicts that affect the guidance. Official sources and the live connection remain authoritative for current tool schemas and service limits.

React Aria and its official MCP server are maintained in the Apache-2.0-licensed [adobe/react-spectrum](https://github.com/adobe/react-spectrum) repository. The `react-aria-mcp` skill is original usage guidance for the published `@react-aria/mcp@1.2.1` package (commit `0a2a7e68e4d896b3ac46c3647fe48fac9ea3ae2e`); it does not copy or bundle the server, its documentation pages, or React Aria source code. The source record is in [`skills/coding/integrations/react-aria-mcp/SOURCE.md`](skills/coding/integrations/react-aria-mcp/SOURCE.md).

The locally named `composition-studio` skill under `skills/music/composition-studio/` is adapted from [owoevan-dev/music-skill](https://github.com/owoevan-dev/music-skill) at commit `f0119d180b793308b0fe7889d11791c54cd4b243` (version 0.16.1). Its own code and documentation are MIT-licensed, except for three GPL-3.0-or-later host scripts; bundled data and external tools and sound banks retain their own terms. The source URL, commit, license details, upstream notice, and local metadata, naming and English-only changes are recorded in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

`music-listening` is original USEAI code, first written on 2026-12-20. It does not bundle third-party source code or model weights. Its [source record](skills/music/music-listening/SOURCE.md) lists the external libraries it calls; `requirements.txt` pins the tested librosa 1.0.1, soundfile 0.14.0, numpy 2.5.5, and scipy 1.18.1 versions. Those packages and their transitive dependencies retain their own licenses where installed.

`music-composition` is adapted from [SJY051/music-composition](https://github.com/SJY051/music-composition) at commit `07cecf9c8fd15249ea3da311dc9a7c7893ff801f` (version 1.0). Its documentation and skill content are CC BY 4.0 and its code is MIT; the retained `LICENSE.md` records the split. `audio-to-midi` is adapted from [catsmansion/audio-to-midi](https://github.com/catsmansion/audio-to-midi) at commit `c3d640321b7e1441613c279c1a54d5c27821a2a2` under the MIT License; its upstream script auto-installs Python packages when run. `vocaler-music-skills` wraps the 32 guides from [Vocaler-AI/music-skills](https://github.com/Vocaler-AI/music-skills) at commit `fd7f2ee0611f185178556ea31479ae18be75b48b` (version 1.4.0) under the MIT License. `japanese-composition-skills` adapts the 11 guides from [jtydhr88/japanese-composition-skills](https://github.com/jtydhr88/japanese-composition-skills) at commit `fe52df3f31625e911b654060130433f43b620b76`. No upstream license was found there, and its README limits use to personal study; inclusion does not grant redistribution or commercial rights. Each folder has a `SOURCE.md` with its pinned source, imported and omitted files, and local changes; summary attribution is in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

The `tools/ncm-to-mp3` skill bundles the unmodified Windows x64 CLI executable and license texts from [taurusxin/ncmdump](https://github.com/taurusxin/ncmdump) release `v2.0.0` (annotated tag `f9cdd6eee1d882afecf68f73d97e2b7a9ec4ac23`, commit `947892db72ba46d6e0f75927b2ac1ce0f4e63ab5`). `SKILL.md` and `SOURCE.md` are local usage and provenance documentation, not upstream files. The release archive digest, per-file SHA-256 values, retained licenses, and update checklist are recorded in [`SOURCE.md`](skills/tools/ncm-to-mp3/SOURCE.md); repository attribution is in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

The `tools/house-plan-designer` skill adapts [ZWD11/house-plan-designer](https://github.com/ZWD11/house-plan-designer) at commit `dd5a61070ea0a251fb13a141cd9a282be36fd292` under the MIT License, Copyright (c) 2026 ZWD11. The upstream `LICENSE`, template, runtime scripts, reference images, and example generators are retained; the upstream README and `.gitignore` are omitted. Local changes replace the frontmatter and translate the skill instructions, reference guides, and human-readable JSON display strings to English while preserving runtime-matched Chinese names as JSON Unicode escapes. Runtime scripts, example generators, and the template keep their upstream comments, messages, and interface text. Imported files, local changes, runtime requirements, and the lack of end-to-end revalidation during import are recorded in [`SOURCE.md`](skills/tools/house-plan-designer/SOURCE.md); full attribution is in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

The five Agent Sprite Forge skills under `skills/game-dev/agent-sprite-forge/` are adapted from [0x0funky/agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge) at commit `7c9266a681eb78b0061fe3a497274b4576acf71a` (version 0.7.0) under the MIT License. The source, copyright, retained license copies, optional pixelfx notice, and local metadata, English-only, and line-ending changes are recorded in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). Generation routes and their outputs remain subject to each provider's terms.

The seven skills under `skills/coding/engineering/` are adapted from three MIT-licensed collections: `codebase-design` from [mattpocock/skills](https://github.com/mattpocock/skills) at commit `6634aff3416b6cd9cc6ac825ab68349096ff35eb`; `constraint-driven-development`, `ci-cd-and-automation`, `observability-and-instrumentation`, `deprecation-and-migration`, and `shipping-and-launch` from [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) at commit `6d9652ef3c1d10676d2bd61284e66c86cd3c6b41`; and `minimal-complete-change`, locally renamed from `ponytail`, from [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) at commit `c01848810e995f356b91dfcf5d1d24fa8c5dda67`. Each skill's `SOURCE.md` records its imported and omitted files and local changes; copyrights, retained license copies, and collection-level attribution are in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). The imports add no runtime dependencies; `constraint-driven-development` includes its optional Node.js quality-gate script and floor-guard reference. USEAI's delivery, testing, scope, and review rules remain authoritative over upstream workflow commands and hooks, which were not imported.

The 83 awesome-gamedev skills under `skills/game-dev/` are adapted from [awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) v3.0.1 under Apache License 2.0. Copyright, the source commit, the upstream notice, and the local metadata/heading changes are recorded in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). This repository's packaging includes those skills; the upstream guidance and reference files are retained, with the metadata and Related heading changes listed in the notice. The five Agent Sprite Forge skills in the same category retain their separate MIT attribution above.

Eleven complete upstream repositories at pinned commits live under `skills/` as catalog skills in the `cad`, `construction`, `desktop`, `media`, `ocr`, `research`, `web`, `coding`, and `design` categories. Each adds only a root `SKILL.md` entry guide and `UPSTREAM.md` source record; its full upstream repository, including skills, scripts, MCP server sources, plugins, tests, documentation, and licenses, is retained without editing upstream files in the repository and appears in the catalog, generated indexes, and `llm.txt`. The npm tarball contains every upstream runtime, skill, script, MCP-server, and license file; npm omits upstream `.gitignore` files and upstream plan, cache, and hook files hidden by nested ignore rules (all of which remain in the repository checkout). The upstream `.git` directories were removed after inventory verification. Commit SHAs, file counts, star snapshots, licenses, relevant caveats, and local additions are recorded in each `UPSTREAM.md` and in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Generate and validate the indexes

`llm.txt` and a generated `README.md` navigation index in every catalog container directory under `skills/` (`skills/` itself, each category, and each group folder that organizes guides) come directly from this README and the skill files; there are no separate metadata files. A skill's `SKILL.md` frontmatter is its metadata: `name`, `description`, and a `metadata` block with `author` and `version`, following the optional metadata map in the [Agent Skills specification](https://agentskills.io/specification). This README's section headings become the index group titles, and every row in the skill tables supplies the skill name, linked path and one-line description. Sections and bullets follow their README order; no numeric order field is written. A directory containing a `SKILL.md` is a guide and gets no generated README; resource folders inside a guide are left alone. Each catalog container directory gets an index: a parent index describes a child directory using the introductory paragraphs of the groups directly inside that child and appends the titles of any groups deeper in the child; a leaf index shows each group's introductory paragraphs and its guide descriptions. Every prose paragraph before a group's table becomes part of that group's summary; write concise, task-specific text that names the domains and triggers an agent needs to choose the group. The `Collection entry` and `Description` table under Library layout supplies the summary for each installed category hub; every packaged entry needs a row, and the build enforces the 500-character installed description limit. To add, rename, regroup or retitle a skill, update its skill directory and the matching README section or row. New skills start from the [skill template](templates/SKILL.md). The scripts contain no category list, skill list or rank table.

Use Node.js 22 or newer and run these commands from the repository root:

```text
npm ci
npm run generate
npm run validate
npm test
```

`package.json` pins the JavaScript tooling, and `package-lock.json` locks the dependency tree. The generator reads this README's title, introduction, top-level section headings and skill tables, compares the linked `SKILL.md` files with the actual files under `skills/`, rejects missing, duplicate or mislabeled entries, and rewrites `llm.txt` and the directory `README.md` files atomically. A previously generated directory index whose container no longer has catalog guides is removed; the generator recognizes its own files by a marker, and files without that marker are left untouched. Only level-two and level-three headings form groups; quoted examples, headings at other levels, nested tables and other non-catalog content are not treated as catalog entries. Each index group is a README section heading and each bullet shows the skill name, linked path and that row's description. Directory indexes use the same rows for immediate guides; a child container summary combines its direct groups' notes with the titles of deeper groups, and all introductory prose before a group's table becomes that group's note in directory and packaged indexes. The installed collection description table is parsed separately and must cover every packaged category. `llm.txt` contains no rank numbers or generated-file notes. The validator parses Markdown with `markdown-it` and checks skill frontmatter (including the double-quoted JSON string rules, decoded text for CJK characters, and the required `author` and `version` metadata), directory and skill names, the 500-character description limit, required Related skills sections (a top-level Markdown heading, not text inside code), checked text for CJK characters (not a general language classifier), local links with exact path casing and safe decoded characters, files outside skill directories or generated directory-index locations, required root documents, and that `llm.txt` and every generated directory README match current output. The tests cover frontmatter and metadata parsing, README-driven index generation, directory index coverage, obsolete-index cleanup and freshness, group notes and their required package form, hierarchical package hubs and generated group indexes, package exclusion of source directory indexes, missing or duplicate catalog rows, atomic index updates, Markdown link parsing, and validator behavior for required documents, metadata errors, related-section headings, CJK escapes and local-link edge cases. The validator does not judge whether guidance is good design or correct code; use review and real testing for that.

`.github/workflows/update-llm-txt.yml` runs on every branch push and can also be started manually. Each run installs Node.js 22 and the locked dependencies with `npm ci`, then runs the script tests, generator and validator. If `llm.txt` or a generated directory README changed, it commits only those generated files back as `github-actions[bot]` with `[skip ci]`; the skip marker prevents the bot commit from starting another workflow run. If the branch advanced while the job ran, it fetches the pushed tip, reinstalls the dependencies with `npm ci`, reruns the script tests, regenerates and validates on that latest commit, then retries the push without force-pushing, for up to three attempts in total. The repository must allow GitHub Actions to write to the branch. The index commit is automation, not a change to your skill rules.

## Releases and package publishing

`npm run build` creates one category entry skill per category at `dist/skills/useai-<category>/`. Each entry's generated `SKILL.md` lists its groups with their concise notes. When a group's guides sit in a nested folder, the hub links to one generated group index under `indexes/`; that index lists each guide's description and links into `references/`. A category whose guides sit directly in its folder lists those guides in the hub without an intermediate file. Every group with guides must have an introductory paragraph in the root README; the build rejects a missing note because the hub and group indexes depend on it. The repository's generated directory navigation READMEs are not copied into the package because their links assume the repository layout; the package-specific group indexes are generated with links relative to the hub, and `references/` carries the source guides and assets. The build verifies all packaged local links. `npm pack --dry-run` shows what will ship. Pushing a `vMAJOR.MINOR.PATCH` tag publishes a stable release, and [.github/workflows/nightly.yml](.github/workflows/nightly.yml) publishes a nightly prerelease every day at 14:00 UTC (22:00 Asia/Shanghai). Both builds run the tests and validator, include a changelog generated from Conventional Commits, publish to GitHub Packages, and attach the tarball and its SHA-256 checksum to a GitHub Release. Stable releases also include [CHANGELOG.md](CHANGELOG.md) in the package and require its version section before publishing. See [CONTRIBUTING.md](CONTRIBUTING.md) for the tag rules, nightly version format and registry setup.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. It covers scope, English writing requirements, provenance, catalog conventions, local checks, and how the generated index behaves in CI. Node.js 22 or newer is the only runtime needed for the scripts; the Markdown parser is pinned in `package-lock.json`.

## License

The project is licensed under the Apache License 2.0; see [LICENSE](LICENSE). Third-party assets retain their own attribution and license notices.
