# Seoul: state

Updated by the coding agent at the end of every session.

## What exists

The repository holds the docs, the tokens and the reference screens.

- S01: `app/` with Vite 8, React 19, TypeScript 7, Tailwind 4 reading `design/tokens.css`, Schibsted Grotesk shipped in `app/src/assets/fonts`, Biome, Vitest, Playwright (Chromium and WebKit), CI in `.github/workflows/ci.yml`, the Linux document in `.devin/blueprint.yaml`. `npm run check` runs format, lint, types, unit tests and the three rule scripts in `app/scripts/rules`. The app renders only a title.

- S07: throwaway Mac spike in `spike-mac/`. Results and the steps for the owner in `docs/SPIKE_MAC.md`. Scheme handler, bridge reply and Safari and Chrome tabs by AppleScript all work on the cloud Mac (macOS 26.6.2).

## Next

Session S00 in `docs/BUILD_PLAN.md`.

- After S01: S00 and S07 from round 1, then S02 once S00 and S01 are merged.

## Decisions made along the way

- S01: Tailwind's default colors, radii, shadows, fonts and text sizes are reset, so only token classes exist. `tokens.css` has no font sizes, so the DESIGN.md type scale lives in `app/src/styles/theme.css`, the one file the tokens rule skips.
- S01: dark mode is `data-theme="dark"` on `<html>`, as `tokens.css` defines it.
- S01: the banned words rule reads only interface text (strings, template text, JSX text and attributes, `index.html` text), not code names or comments.
- S07: tab reads check the browser is running first and never launch it, then ask `AEDeterminePermissionToAutomateTarget`, then run AppleScript. States: not installed, not open, not asked, refused, not right now, read.
- S07: without the Apple Events entitlement a new bundle id is refused with no prompt, while an already allowed bundle id still works. Test the entitlement on a clean account.
- S07: the spike page takes its font sizes from the `--text-*` lines of `app/src/styles/theme.css`, which `build.sh` writes to `type.css`, so the page has no literal font sizes.

## Numbers measured by the owner on a real Mac

None yet.
