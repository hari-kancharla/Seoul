---
name: screen-check
description: Compare a built Seoul screen with its reference picture before opening a pull request. Use at the end of any session that touched a screen.
---

# Screen check

1. Run `npm run seed:demo` so the app shows the Night sky sample.
2. Run `npm run screens`. It saves every screen at 1440 by 900 and 375 by 812, light and dark, into `artifacts/screens/`.
3. Run `npm run screens:diff`. It compares each 1440 light screenshot with the picture of the same name in `design/reference/` and prints the share of pixels that differ. Over 3% fails.
4. For each screen you touched, open your 1440 light screenshot and the file with the same name in `design/reference/`.
5. Check in this order and write down every difference:
   - Layout: rail width, top bar height, where each card and section sits.
   - Type: family, size, weight, line breaks.
   - Color: ground, card, text, line colors. Selection is an ink ring, never a line color.
   - Cards: radius, shadow, picture cropping, padding.
   - Lines: 3px, rounded corners, station dots, every end on its node.
   - Words: exact labels, sentence case, none of the banned words.
6. Fix every difference you can. List the ones you could not fix and why.
7. Check the 375 wide screenshots: nothing clipped, nothing overlapping, the rail is a bottom bar.
8. Check dark: no light surface left behind, text contrast holds.
9. Attach your screenshot beside the reference in the session report.

If a screen has no reference picture, say so in the report and show the screenshot alone.

Never edit a reference picture, a fixture or the 3% threshold to pass.
