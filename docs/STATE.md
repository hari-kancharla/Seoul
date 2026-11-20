# Seoul: state

Updated by the coding agent at the end of every session.

## What exists

Nothing is built yet. The repository holds the docs, the tokens and the reference screens.

- S00: throwaway spike in `spike/`. Results in `docs/SPIKE.md`. All four choices pass. Speed baseline for the Linux build machine in `spike/results/speed-baseline.json`: 2,000 cards, median 16.7ms, worst 33.3ms.

## Next

S00 is done. Next are S01 and S07 in `docs/BUILD_PLAN.md`.

## Decisions made along the way

- S00: Playwright's WebKit on Linux has OPFS only with a persistent profile (`launchPersistentContext`). Storage tests in WebKit use one.
- S00: TipTap markdown loses images and tables unless the image and table extensions are loaded. The Page part needs @tiptap/extension-image and @tiptap/extension-table, not yet named in `docs/ARCHITECTURE.md`, so the owner approves them first.
- S00: headless Chromium caps frames at 60 Hz, so 16.7ms is the floor of every median.

## Numbers measured by the owner on a real Mac

None yet.
