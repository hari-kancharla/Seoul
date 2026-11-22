# Seoul: state

Updated by the coding agent at the end of every session.

## What exists

The repository holds the docs, the tokens and the reference screens.

- S01: `app/` with Vite 8, React 19, TypeScript 7, Tailwind 4 reading `design/tokens.css`, Schibsted Grotesk shipped in `app/src/assets/fonts`, Biome, Vitest, Playwright (Chromium and WebKit), CI in `.github/workflows/ci.yml`, the Linux document in `.devin/blueprint.yaml`. `npm run check` runs format, lint, types, unit tests and the three rule scripts in `app/scripts/rules`. The app renders only a title.

- S00: throwaway spike in `spike/`. Results in `docs/SPIKE.md`. All four choices pass. Speed baseline for the Linux build machine in `spike/results/speed-baseline.json`: 2,000 cards, median 16.7ms, worst 33.3ms.

- S07: throwaway Mac spike in `spike-mac/`. Results and the steps for the owner in `docs/SPIKE_MAC.md`. Scheme handler, bridge reply and Safari and Chrome tabs by AppleScript all work on the cloud Mac (macOS 26.6.2).

## Next

S00, S01 and S07 are done. Next is round 2 in `docs/BUILD_PLAN.md`: S01A and S04.

Still open from S07: the owner runs the Mac spike on a real Mac and adds the result to `docs/SPIKE_MAC.md`.

- Nov 22, 2026, from the owner: the look changed to "Open desk" (no sidebar, glass pills, a dock, no colored lines). `docs/DESIGN.md`, `design/tokens.css` and `design/reference/` are new. S01 was built against the earlier look, so S01A comes before S02. Catch was added as S27A. The third view is now called Notes. The interface name for handed off jobs is "Doing for you".

- Nov 22, 2026, from the owner: Seoul sorts on its own. Law 2 changed: sure things are added without asking and listed in Just in with Undo all, unsure things wait with a guess. New section "What Seoul does on its own" in PRODUCT.md and "Just in, Tidy and understanding" in ARCHITECTURE.md. S13, S14 and S15 were rewritten, S15A was added, S37 and S38 grew. `justin.png` shows the new screen.

- Nov 22, 2026, from the owner: voice and intelligence must match the best products, and privacy is not a reason to use weaker models. Laws 4 and 5 changed. Seoul now hears, understands and thinks with online models through roles (new Models section in ARCHITECTURE.md). Voice is free speech through one agent that goes places, does things, sorts and lays out, by holding a key or in a live conversation. On-device models are the offline fallback only. New sessions S12A, S17A, S18A, S28A. S13, S17, S18, S27, S34, S35 and S38 changed.

## Decisions made along the way

- S01: Tailwind's default colors, radii, shadows, fonts and text sizes are reset, so only token classes exist. `tokens.css` has no font sizes, so the DESIGN.md type scale lives in `app/src/styles/theme.css`, the one file the tokens rule skips.
- S01: dark mode is `data-theme="dark"` on `<html>`, as `tokens.css` defines it.
- S01: the banned words rule reads only interface text (strings, template text, JSX text and attributes, `index.html` text), not code names or comments.
- S00: Playwright's WebKit on Linux has OPFS only with a persistent profile (`launchPersistentContext`). Storage tests in WebKit use one.
- S00: the owner approved @tiptap/extension-image and @tiptap/extension-table (official, MIT, public npm). Without them TipTap markdown loses images and tables. Paid or account-gated TipTap packages are not allowed.
- S00: headless Chromium caps frames at 60 Hz, so 16.7ms is the floor of every median.
- S07: tab reads check the browser is running first and never launch it, then ask `AEDeterminePermissionToAutomateTarget`, then run AppleScript. States: not installed, not open, not asked, refused, not right now, read.
- S07: without the Apple Events entitlement a new bundle id is refused with no prompt, while an already allowed bundle id still works. Test the entitlement on a clean account.
- S07: the spike page takes its font sizes from the `--text-*` lines of `app/src/styles/theme.css`, which `build.sh` writes to `type.css`, so the page has no literal font sizes.

## Numbers measured by the owner on a real Mac

None yet.
