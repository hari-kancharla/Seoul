# Seoul: state

Updated by the coding agent at the end of every session.

## What exists

Nothing is built yet. The repository holds the docs, the tokens and the reference screens.

- S01: `app/` with Vite 8, React 19, TypeScript 7, Tailwind 4 reading `design/tokens.css`, Schibsted Grotesk shipped in `app/src/assets/fonts`, Biome, Vitest, Playwright (Chromium and WebKit), CI in `.github/workflows/ci.yml`, the Linux document in `.devin/blueprint.yaml`. `npm run check` runs format, lint, types, unit tests and the three rule scripts in `app/scripts/rules`. The app renders only a title.

## Next

Session S00 in `docs/BUILD_PLAN.md`.

- After S01: S00 and S07 from round 1, then S02 once S00 and S01 are merged.

## Decisions made along the way

None yet.

- S01: Tailwind's default colors, radii, shadows, fonts and text sizes are reset, so only token classes exist. `tokens.css` has no font sizes, so the DESIGN.md type scale lives in `app/src/styles/theme.css`, the one file the tokens rule skips.
- S01: dark mode is `data-theme="dark"` on `<html>`, as `tokens.css` defines it.
- S01: the banned words rule reads only interface text (strings, template text, JSX text and attributes, `index.html` text), not code names or comments.

## Numbers measured by the owner on a real Mac

None yet.
