# Runtime Environment: Windows / macOS / Linux / Cloud Containers

## Dependencies

- Python 3.9+: `pip install numpy pillow opencv-python scipy pymupdf ezdxf pypdf` (scipy is for rectify.py; the last three are for CAD drawings and qa_files)
- Node 18+: run `npm install` in the `scripts/` directory (installs only puppeteer-core; does not download a browser)
- `package-lock.json` points to the official registry `registry.npmjs.org`. If network access is slow in mainland China, you can temporarily use a mirror: `npm install --registry=https://registry.npmmirror.com` (do not write the mirror URL back into the lock file; cloud proxies often reject mirror sources)

## Browser (all .mjs scripts launch it through `scripts/browser.mjs`)

Browser lookup order: environment variables `CHROME_PATH` / `PUPPETEER_EXECUTABLE_PATH` → system Chrome / Edge / Chromium (common paths on Windows, macOS, and Linux, including `/usr/bin/chromium` and snap) → Playwright cache (`~/.cache/ms-playwright`) → Puppeteer cache. If none is found:

```bash
npx playwright install chromium        # installs to ~/.cache/ms-playwright; found automatically
# or apt install chromium, or export CHROME_PATH=/path/to/chrome
```

- When running as root on Linux, or in Docker / K8s containers: automatically add `--no-sandbox --disable-setuid-sandbox --disable-dev-shm-usage` (`CHROME_NO_SANDBOX=0/1` can force this off / on).
- Extra arguments: `CHROME_ARGS="--foo --bar"`.
- No wrapper script is needed; do not copy another qa_local.mjs.

## No GPU (cloud containers, remote desktops, virtual machines)

- `check.mjs`, `walktest.mjs`, and `clicktest.mjs` already use software rendering (SwiftShader), so results are stable; run them as usual.
- `qa.mjs` detects the WebGL renderer at startup: if it is SwiftShader / llvmpipe, it enters **slow mode**—every item's timeout is relaxed by 4×; purely rendering steps such as 3D / walkthrough / central control / sunlight are recorded as "⚠ unverified" when they fail only due to timeout (no page errors, no abnormal text), rather than counted as failures, and this is noted at the top of `report.md`. **Unverified items must be checked manually in the `qa/shots/` screenshots** (in the first cloud project, 8 items "failed by timeout," but the screenshots showed they had actually entered the walkthrough). `--soft` forces slow mode.
- Recommended: `node scripts/qa.mjs designer.html qa --lite --quick` (about 40 minutes without a GPU / 11 minutes with a GPU).
- Use a browser-level CDP setting for the exported files' download directory (`setDownloadDir`); `qa_files.py qa` (passing either the qa directory or downloads works); **0 files is considered a failure**; it no longer displays "0 / 0 OK".
- Without a GPU, the full `walktest.mjs` route takes more than 10 minutes: if only a few floors were changed, use `--floors 1,2`.

## Paths

All scripts locate templates and reference files relative to the skill directory and do not depend on any machine-specific absolute paths. Designer source repository: <https://github.com/ZWD11/house-plan-designer> (the template is packaged into `assets/template.html` by the designer project's `npm run skill:sync`).
