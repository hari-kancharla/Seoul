# Seoul: design spec

The look is called **Line**. Calm neutral surfaces, real pictures doing the color, and one signature: clean colored lines with station dots that join things. The pictures in `design/reference/` are the target. Match them. Do not invent a different look.

## Reference screens

| File | Screen |
|---|---|
| `design/reference/home.png` | Home |
| `design/reference/board.png` | Board, light |
| `design/reference/boarddark.png` | Board, dark |
| `design/reference/map.png` | Map |
| `design/reference/mapdark.png` | Map, dark |
| `design/reference/page.png` | Page |
| `design/reference/justin.png` | Just in, with Tidy's proposal |
| `design/reference/voice.png` | Board just after a spoken command |

Each has a matching `.html` file next to it with the exact markup and CSS used to draw it. Port from the html when a measurement is unclear. `design/tokens.css` holds every token for light and dark. The site icons in the pictures are neutral squares with a letter. In the app, show the site's real icon when there is one and the lettered square when there is not.

## Tokens

| Token | Light | Dark |
|---|---|---|
| ground (canvas, page) | #F4F3EF | #0F1113 |
| rail | #EEEDE8 | #131518 |
| surface (cards) | #FFFFFF | #23272E |
| field (inputs, quiet fills) | #FAF9F6 | #16191C |
| ink | #15171A | #ECEDEE |
| ink-2 (body) | #474C54 | #B4B9C0 |
| ink-3 (meta) | #5E636B | #A3A9B2 |
| section tint | ink at 3.5% | white at 5% |
| ring button | #15171A with a #F4F3EF ring | #2E343C with a #ECEDEE ring |
| hair (borders) | ink at 9% | white at 9% |
| hair-2 | ink at 16% | white at 16% |
| blue | #1F5FD1 | #5B8DEF |
| green | #0E9A4F | #34C27A |
| orange | #E06A12 | #F08A3C |
| pink | #D23F6B | #EC6A91 |
| violet | #7B55CC | #A183E8 |
| teal | #0B8FA0 | #3DB8C8 |

The six colors are **line colors** and nothing else. A line color belongs to a space or to a section inside a space. A section never uses its own space's color. Selection, focus, buttons and badges are ink, never a line color. Small maps use the four map tokens in `tokens.css` so they go dark with the theme.

Card shadow, light: `0 0 0 1px rgba(21,23,26,.08), 0 1px 2px rgba(21,23,26,.06), 0 6px 16px -4px rgba(21,23,26,.10)`. Dark: `0 0 0 1px rgba(255,255,255,.07), 0 1px 2px rgba(0,0,0,.4), 0 10px 24px -6px rgba(0,0,0,.55)`.

## Type

One family: **Schibsted Grotesk** (SIL Open Font License), weights 400 to 700. Ship the font files with the app. No monospace anywhere. No uppercase labels. No weight under 400.

| Use | Size / line | Weight |
|---|---|---|
| Interface text | 13 / 18 | 400 and 500 |
| Meta | 12 / 16 | 500 |
| Card title | 15 / 20 | 600 |
| Screen and space title | 17 to 22 | 600 to 700 |
| Page title | 34 / 40 | 700 |
| Reading text in Page | 16 / 26 | 400 |

Nothing in the interface is smaller than 11px. The live miniature of a board on Home is a scaled picture of the board, not interface text.

## Shape and space

- 4px grid. Radii differ by role: 12 cards, 14 home cards, 18 sections, 8 thumbnails, 9 buttons, full for pills.
- Controls are 28 to 34px tall. Touch targets are 44px on touch screens.
- Rail is 236px wide. Top bar is 56px tall.
- Canvas background is the ground color with a 24px dot grid, 1px dots, ink at 13%.
- One dark button per screen at most. It is the main action of that screen.

## Cards

Every Thing kind has one card design. Build them once as components and show them all on a `/gallery` route.

- **Photo or screenshot:** picture edge to edge on top, then title and one meta line.
- **Link:** picture on top when the page has one, site icon plus site name, title up to two lines. No description text.
- **Tab group:** a small "3 tabs" label, then one row per tab with site icon and title.
- **Note:** title, up to four lines of text. No "Note" label.
- **List:** title, check rows. Done rows are struck through in ink-3. No "List" label.
- **File:** a small paper shape with the type (PDF), then name and where it lives.
- **Board inside a board:** a miniature of what is inside, then name and count.
- **Handed off:** a green "Handed off" label, title, a progress ring and one fact.
- **Place:** a small map picture, name, travel time.

A card never carries a label that only repeats what its shape already shows. Nothing is rotated, scattered or overlapping. Selected card: 2px ink ring outside the normal shadow. Sections are large rounded areas with the section tint, a hairline border, and a name row with a station ring in the section's line color and its count.

Zoom levels: full card at 60% and above. Between 30% and 60% show picture and title only. Under 30% show a picture or a color block with the title held at 12px on screen.

### Stress cases the gallery must show

A title of 120 characters. A link with no picture and no site icon. A photo that is very tall and one that is very wide. A list with 40 rows. A tab group with 25 tabs. A section holding 400 things. A space name of 60 characters in the rail. Each must clip or wrap on purpose, never overflow.

## Lines

- 3px stroke, round caps, in the line color of the section the line starts from.
- Routed with horizontal and vertical runs joined by 12px rounded corners. At most two bends.
- A station dot where a line meets a thing: 5px radius, 3px stroke in the line color, filled with the ground color.
- Lines that leave the same place run side by side 6px apart, then split. See the Just in card on Home.
- On the Map each branch keeps one color all the way down. Leaves with a picture are small picture cards. Leaves without one are pills. Normal tree only. No fake interchanges, no line numbers, no transit jokes.

## The ring

The brand mark is an ink disc with a light ring. The same mark is the voice button, alone at the bottom center of every screen with no words beside it.

- Idle: the ring button only.
- While the key is held: the button grows into a pill and the heard words appear in it.
- After release: the pill shows what was heard in small muted text and what was done in ink, with Undo. It shrinks back after a few seconds or on the next action. `voice.png` shows this moment.
- Unclear request: the pill shows two to four choices as buttons.

No glowing orb, no edge glow, no full screen voice mode, no separate toast.

## Motion

| What | Time | Curve |
|---|---|---|
| Hover, press, small feedback | 140ms | ease-out |
| Cards moving, panels, view switch | 220ms | cubic-bezier(.32,.72,0,1) |
| A line drawing itself | 420ms | ease-out |

Nothing else runs longer than 400ms. No motion on typing, selection or keyboard movement. Switching between Board and Map moves every card from its board place to its map place in one 220ms move. Honor the reduce motion setting.

## Speed budgets

Measured by the owner on a Mac. The automatic gate is in ARCHITECTURE.md.

- Typing and clicks paint in under 100ms. Aim for 50.
- No main thread stall over 250ms.
- Pan and zoom hold 60 frames a second with 2,000 cards on an M-series Mac.
- Search answers in under 100ms a keystroke across 10,000 things.
- Warm start shows the first frame in under 400ms. Cold start is usable in under 1 second.
- Idle memory under 200 MB in the Mac app.

## Words

1. Buttons are verbs: Add, Open, Pick up, Review, Undo, Choose, Stop, Put them away.
2. No "we" and no "I". Seoul does not talk about itself and does not talk like a helper.
3. No greetings, no exclamation marks, no interjections.
4. Errors say what happened and the fix in one sentence.
5. No hype words. Never: AI, smart, magic, assistant, copilot, second brain, supercharge, welcome back, sparkle icons.
6. Empty states are one sentence and one button.
7. Drop possessives: "Spaces", not "Your spaces".
8. Facts over comfort: "Nothing is deleted. Files stay where they are."
9. Numbers must be exact and mean one thing. "4" beside a section is the things in it.
10. No text that only fills space: no date pills, no "edited today", no hints that repeat every screen.
11. No em dashes and no semicolons in interface text.

## Never

Purple or blue gradient backgrounds. Glass or blur on cards or content. A thick colored border on one side of a card. One radius for everything. Yellow sticky notes, hard offset shadows, tilted or scattered cards. Dashed rules. Chat bubbles. Stat tiles or a bento home. Rows of text with a status word at the far end. Tables of prices. Pure black or pure white canvas. Emoji as icons. Generated art in empty states. Badges or pulsing dots that do not reflect real state. Grey bars standing in for content. Anything that reads like a receipt or a log.

## Accessibility

Text contrast at least 4.5 to 1, reading text 7 to 1. Every action reachable by keyboard. Visible focus ring in ink. Real buttons and links. Everything voice can do, the command bar can do by typing. Pictures carry alt text when they mean something.

## Small screens

At 375px wide the rail becomes a bottom bar with Home, Just in, Find and the ring. The top bar keeps the title and the view switch and moves other buttons into a menu. Board and Map stay pannable with touch. There are no reference pictures at this width, so build from these rules and show the result.
