# Source and adaptation record

- Upstream: https://github.com/ZWD11/house-plan-designer
- Pinned commit: `dd5a61070ea0a251fb13a141cd9a282be36fd292`
- Upstream version: none tagged; local snapshot label `0.0.0+snapshot.dd5a610`
- Author: ZWD11
- License: MIT (see `LICENSE`)
- Import date: 2026-12-30

## Imported content

The import keeps upstream `LICENSE`, `assets/`, `reference/`, and `scripts/`: 100 files in total, including the single-file template `assets/template.html`, reference images, example data, Python and Node tooling. The upstream repository-level `README.md` and `.gitignore` are not imported; this English record replaces the README. The upstream skill was introduced as `skills/tools/house-plan-designer/`.

## Local changes

- Rewrote `SKILL.md` frontmatter in USEAI's required format with source metadata, a condensed English description, and the snapshot version label. The body was translated from Chinese to English and a `Related skills` section was added.
- Translated the fourteen reference guides under `reference/` from Chinese to English. The two validator-checked JSON examples, `reference/example-spec.json` and `reference/example-walk-route.json`, had their human-readable display strings translated while their keys and structure were preserved. Runtime-matched room names in `reference/example-spec.json` were restored to the original Chinese as JSON Unicode escapes so room classification and finish defaults keep their upstream behavior; built-in site cities, common-area names, and exact DXF layer names are shown with JSON Unicode escapes in the translated guides for the same reason.
- Added this `SOURCE.md` record and a third-party notice entry.
- The runtime scripts under `scripts/`, the generated example Python files under `reference/example-gen*.py`, the template and script package-lock under `assets/` and `scripts/`, reference images, and `reference/catalog-sizes.json` are unchanged from upstream. Their comments, console messages, and the template's user-interface text remain in the upstream language. In particular, the upstream instructions forbid modifying `assets/template.html`; it is a bundled application asset, not authoring guidance. The generated output is therefore a Chinese-language designer interface.

## Capabilities and limits

The skill writes a HouseSpec JSON description and uses the bundled Python and Node scripts to render a single-file offline HTML interior designer. It covers floor-plan images, black-background CAD screenshots, vector PDFs, DXFs, multi-drawing sets, furniture layout drawings, duplexes, offices, and villas, and supports 2D and 3D views, furnishing, MEP, ceilings, flooring, demolition, estimates, and construction drawings. Recognition quality depends on drawing quality; the workflow requires five reconciliations, QA, and manual screenshot review before delivery.

The scripts require Python packages listed in `SKILL.md` and Node dependencies under `scripts/` (`puppeteer-core`), plus a local Chrome, Edge, or Chromium browser. During this import the translators translated documentation only; the Python and Node runtime scripts were not modified and their full generation pipeline was not revalidated against sample drawings. A basic syntax and JSON parse check is recorded in the repository change review.
