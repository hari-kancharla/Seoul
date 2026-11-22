# Seoul: design spec

The look is called **Open desk**. The window is the person's own things, edge to edge, on a calm neutral surface. Controls float above it as a few glass pills and one dock. Pictures carry the color. The pictures in `design/reference/` are the target. Match them. Do not invent a different look.

This replaces the earlier look (a left sidebar, colored lines with station dots, colored section tints). The owner rejected it. Do not bring any of it back.

## The five rules

1. **One surface.** No sidebar, no panels, no split views. The canvas reaches every edge of the window.
2. **Controls float.** A few glass pills at the top and one dock at the bottom. Nothing else is chrome.
3. **Pictures first.** A space is known by its cover picture. A thing shows its picture when it has one. Pictures are bare, with no white frame.
4. **Neutral.** Greys, white and ink. Photos do the color. There are no category colors and no colored dots.
5. **Round means press.** Everything you can press is a pill or a circle. Everything you own is a rounded rectangle.

## Reference screens

| File | Screen |
|---|---|
| `design/reference/home.png` | Home |
| `design/reference/board.png` | Board, light |
| `design/reference/map.png` | Map, light |
| `design/reference/notes.png` | Notes |
| `design/reference/justin.png` | Just in, after Seoul sorted 14 things on its own |
| `design/reference/voice.png` | Board just after a spoken command |
| `design/reference/catch.png` | Catch, used from another Mac app |
| `design/reference/homedark.png` | Home, dark |
| `design/reference/boarddark.png` | Board, dark |
| `design/reference/mapdark.png` | Map, dark |

Each has a matching `.html` file next to it with the exact markup and CSS used to draw it. Port from the html when a measurement is unclear. `design/tokens.css` holds every token for light and dark. The site icons in the pictures are neutral squares with a letter (fill-2 background, ink-2 letter, 18px, radius 5). In the app, show the site's real icon when there is one and the neutral square when there is not. Never a colored square.

`catch.png` shows another app's window and the Mac desktop only to give the black pill a setting. Build the pill, not the desktop.

## Tokens

| Token | Light | Dark |
|---|---|---|
| ground (the whole window) | #F3F4F5 | #0B0C0E |
| tray (a section's area) | ink at 4% | white at 6% |
| surface (cards) | #FFFFFF | #26282D |
| ink | #16181B | #EEEFF1 |
| ink-2 (body) | #3A3F46 | #BBBFC6 |
| ink-3 (meta) | #5C6169 | #9499A2 |
| hair, hair-2, hair-3 | ink at 8%, 14%, 30% | white at 8%, 14%, 32% |
| fill, fill-2 (quiet button, pressed or chosen) | ink at 5.5%, 9% | white at 7%, 12% |
| glass | white at 66% | #2C2E34 at 74% |
| wire (lines between things) | ink at 34% | white at 36% |

Shadows are in `tokens.css`: `shadow` for cards, `shadow-photo` for pictures and covers, `shadow-lift` for a thing being dragged, `glass-edge` for pills and the dock.

Six cover colors exist for a space that has no picture yet. They are never used as a category color, a label color or an accent.

In dark, the three layers must stay apart: ground, then tray, then card, each clearly lighter than the one under it. Pictures in dark carry a 1px white ring at 12% so a dark photo does not sink into the ground.

## Type

One family: **Schibsted Grotesk** (SIL Open Font License), weights 400 to 800. The file with every weight is `design/reference/fonts/SchibstedGrotesk.woff2`. Ship it with the app. No monospace anywhere. No uppercase labels. No weight under 400.

| Use | Size / line | Weight | Tracking |
|---|---|---|---|
| Count on Home and Just in | 64 and 96 | 800 | -0.055em |
| Name on the Home hero cover | 56 / 58 | 800 | -0.045em |
| Notes title | 52 / 56 | 800 | -0.045em |
| Root name on the Map | 30 / 34 | 800 | -0.035em |
| Just in headline | 28 / 32 | 800 | -0.035em |
| Name on a space cover | 23 / 27 | 800 | -0.03em |
| Section name | 20 / 26 | 800 | -0.03em |
| Reading text in Notes | 17 / 29 | 400 | 0 |
| Space title in the top pill | 16 / 20 | 800 | -0.02em |
| Card title | 16 / 20 | 700 | -0.015em |
| Body in cards | 14 / 21 | 400 | 0 |
| Interface text, buttons | 13 | 600 | 0 |
| Meta | 12.5 / 16 | 500 | 0 |
| Dock labels | 11 / 13 | 600 | 0 |

Nothing in the interface is smaller than 11px, except the number inside a dock badge at 10px. Sizes are whole pixels, with 12.5 for meta as the one exception. Weights are 400, 500, 600, 700 and 800 only. Names of two words set at weight 800 with tight tracking get a little word spacing (0.06em) so the words do not run together.

## Shape and space

- 4px grid.
- Radii by role: 28 for trays and the Home hero, 24 for space covers and large Home cards, 16 for cards and pictures, 14 for item rows, 12 for small tiles. Pills and round buttons are fully round.
- Pills are 40 tall. Buttons are 36 tall, 44 on the Home hero.
- The dock is 74 tall, radius 28, 16 from the bottom edge, centered.
- Under the dock, across the full width of the window, the lowest 128px fade into the ground color. Things on a board or a long note pass under the dock softly and never collide with it. The fade sits above content and below the dock.
- Content on Home, Notes and Just in sits in a centered column 1160 wide.
- At most one filled ink button on a screen. It is the main action of that screen.

## Chrome

There are exactly four places for controls.

1. **Top left.** A round glass button with the Seoul mark (goes Home), then a glass pill with the space's cover as a 28px circle, the space name and a small down arrow. The pill opens the list of spaces. On Home the pill shows the mark and the word Seoul.
2. **Top center.** Inside a space only: one glass pill with Board, Mind map and Notes. The chosen one has a fill-2 background and weight 700.
3. **Top right.** Glass pills for what this screen can do. On Home: "New space". On Board and Mind map: zoom and "Tidy up" in one pill with a hairline between them, then Add. On Just in: one pill with "Check each one" and "Undo all", a hairline between them.
4. **The dock.** Home, Just in, the voice mark, Doing for you, Find. Each has an icon and a label under it. The voice mark's label is "Hold to talk". The icon for Doing for you is a small progress ring. The item for the current screen has a fill-2 background. Just in and Doing for you carry a count badge, 16 tall with 10px type, at the top right of the icon. The voice mark is 62 wide, clearly larger than the 20px icons beside it.

Glass is `glass` with a 30px backdrop blur at 1.7 saturation and the `glass-edge` shadow. Glass is for these controls only, never for cards or content. Keep it to five glass surfaces on screen at most. When the system asks for reduced transparency, or the browser has no backdrop filter, use `surface` at full opacity.

No status text in the chrome. No "saved", no privacy line, no hints. The screen that lists what is watched lives in settings.

## The voice mark

The Seoul mark is a ring. The voice control is the same ring with two soft arcs on each side, like sound leaving it. It sits in the middle of the dock with the label "Hold to talk" and no background. It is not a microphone icon and not a filled round button.

There are two ways to talk, and both go to the same agent (ARCHITECTURE.md, "Voice and the agent").

**Hold to talk.** Hold the mark, or Right Option on the Mac. One breath, one result. Silent.

- Idle: the ring and its arcs in ink.
- While held: the ring presses to 94%, and the arcs grow and fade with the level of the voice. The dock widens into the pill and the heard words appear in it as they are said.
- While Seoul works, if it takes more than a moment: one arc turns, and the pill says what is happening in three or four words ("Sorting Gear by price").
- After: the pill shows what was heard in small ink-3 text, starting with "You said:", and what was done in ink at weight 700 with a round check, then Undo. `voice.png` shows this moment. It returns to the dock after 6 seconds, or on the next action. Hover or focus pauses the 6 seconds.
- Unclear request: the pill shows two to four choices as buttons.

**Live talk.** Click the mark once, or double tap Right Option. A conversation stays open until it is ended.

- The pill stays open. The ring keeps a soft fill-2 disc behind it for as long as Seoul is listening, so it is always clear that it is.
- The person's words stream in on the first line. The arcs move with their voice.
- When Seoul speaks, its one sentence shows on the second line in ink as it is said, and the arcs move outward from the ring.
- Changes happen on the board while the talk goes on. The pill never covers the thing being changed: if it would, the board shifts up first.
- The pill ends with a round "End" button. Escape and 20 seconds of silence end it too.
- There is no reference picture for live talk. Build it from the hold to talk pill and these rules, and show the result.

With no network the pill shows one line, "Offline. Simpler mode.", and live talk is unavailable.

No glowing orb, no gradient, no edge glow, no full screen voice mode, no separate toast.

## Catch

Catch adds what is in front of the person to a space, from any Mac app, without opening Seoul. A keyboard shortcut (Option Space by default) drops a black pill from the top center of the screen. The person says or types where it goes.

- Shape: black, 640 wide, 112 tall, the top edge flush with the top of the screen, bottom corners radius 36. Text is white. `catch.png` shows it. The content sits in the middle of the part below the menu bar, 20 from the menu bar line and 20 from the pill's bottom.
- The first three times it is used, a small glass pill under it shows the keys and the words "in any app, then say where it goes".
- Left: the voice mark in white.
- While listening: the name of what Seoul sees (the file, the tab, the selected files) and the heard words as they come.
- After: a first line with what was heard in white at 60%, starting with "You said:". A second line with a round check, "Added", the thing's name, "to", the space's cover circle, then the space and section. Then Undo. The word is always "Added", because nothing is moved.
- If Seoul cannot tell what is in front, the pill says "Nothing to add here" and offers "Add a screenshot".
- No place named ("add this somewhere"): Seoul picks the place the same way it sorts arrivals and says where it went.
- If the place is unclear, the pill shows two to four places as buttons.
- It leaves after 6 seconds. Hover pauses that.

Catch exists on the Mac only. It is hidden on the web and demo platforms.

## Home

- A hero cover for the space used last: 760 by 372, radius 28, the cover picture edge to edge, a dark fade over the lower 52% that peaks at 62% black, the name at 56px in white, one meta line that says what comes back ("Reopens 9 tabs, 4 files, 2 apps"), and one white button at the bottom right: "Pick up where you left off". Clicking anywhere else on the cover opens the space.
- To its right, a column 376 wide with two cards of the same height, 24 apart, together as tall as the hero. The Just in card: the count at 64px, up to three small pictures of what arrived, the line "new, sorted into 3 spaces", one meta line, Review. The Doing for you card: the small label "Doing for you" with the count, then up to two jobs as rows. A row is a round state mark (a filled ink circle with a check when done, the progress ring while running), the job's name, one fact, and for a finished job a button that says what it shows ("See 4 flights"). With no jobs the Just in card takes the full height.
- Under that, 24 below, the other spaces as covers in a row of four: 272 by 236, 24 apart, radius 24, name at 23px in white over the same fade, one meta line.
- More spaces continue in further rows of four. Nothing else is on Home.

## Board

- A section is a **tray**: a rounded area in the `tray` color, radius 28, no border. Its name sits at the top left at 20px weight 800 with the count beside it in ink-3. Trays are 24 apart.
- Things inside a tray keep 28 from the tray's left, right and bottom edges, start 64 below its top, and are 16 apart. Columns in one tray end on the same line. Cards in one row share one height.
- There is no dot grid and no background pattern.
- The dock floats over the board. Things pass under it.

### Cards, one per kind

Build each once as a component and show them all on a `/gallery` route.

- **Photo or screenshot:** the picture alone, radius 16, `shadow-photo`. Title and one meta line sit under it on the tray, not in a white box.
- **Link:** like a photo when the page has a picture, with the site icon and site name as the meta line. Without a picture, a white card with a 58px thumbnail or site square, the title up to two lines, one meta line.
- **Tab group:** a white card. A small "3 tabs" label, then one row per tab with the site icon and title.
- **Note:** a white card. Title, up to four lines of body text. No "Note" label.
- **List:** a white card. Title, then rows with round check circles. Done rows are struck through in ink-3.
- **Forecast or other live link:** the drawn picture on top, then title and source. The forecast in `board.png` is one continuous sky that runs from afternoon to night, with the times along the bottom, not three separate blocks.
- **File:** a white card with a small paper shape carrying the type (PDF), the name and where it lives.
- **Board inside a board:** a dark picture of what is inside, then the name and "3 things inside".
- **Doing for you:** a white card. A small "Doing for you" label with the progress ring icon, the title, a progress ring in ink and one fact.
- **Place:** a map picture with a round ink marker or a route, then name and travel time.

A card never carries a label that only repeats what its shape already shows. Nothing is rotated, scattered or overlapping. White cards are radius 16 with `shadow`.

Selected thing or group: a 3px gap in the ground color, then a 2px ink ring. Never a colored ring.

Lines between things: a thin smooth curve, 2px, in `wire`. Each end is a small ring (8px across, 2px ink-2 line, ground color inside) centered on the edge of the thing it touches. No colors, no right-angle routing, no arrowheads.

Zoom levels: full card at 60% and above. Between 30% and 60% show picture and title only. Under 30% show a picture or a grey block with the title held at 12px on screen. Change levels with a little slack (switch down at 57% and 27%, up at 63% and 33%) so a card does not flicker at the edge.

### Stress cases the gallery must show

A title of 120 characters. A link with no picture and no site icon. A photo that is very tall and one that is very wide. A list with 40 rows. A tab group with 25 tabs. A section holding 400 things. A space name of 60 characters in the top pill and on a cover. A space with no cover picture. Each must clip or wrap on purpose, never overflow.

## Mind map

The view is called Mind map in the interface. Files and code may say map.

- The root is the space's cover in the center, 264 by 176, radius 26, with the name at 30px in white.
- Each section is a white pill with its name and count. Two sections sit on the left and two on the right, more alternate sides.
- Each thing is a leaf: a tile 64 by 56, radius 12, then the title and one meta line beside it. The tile is the thing's picture, or a white tile with a small drawing for things without one. Every tile is the same size. Leaves on the left are mirrored, with text right aligned. All leaves on one side start on the same vertical line, whatever the width of their section's pill.
- Branches are thin smooth curves, 2px, in `wire`. They leave the side of a node and arrive at the side of the next. No colors, no dots, no right angles.
- A board inside a board shows its things as small text leaves on short curves.

## Notes

- One column 680 wide for writing. The title at 52px, reading text at 17 on 29.
- A link to another thing inside the text is a small pill: the thing's name at weight 600 on a fill-2 background, fully round. In front of the name it wears a 17px round picture of the thing, or a small paper shape when the thing has no picture. No border.
- A picture in a note is 680 wide, radius 20. Its caption is 13px ink-3.
- A thing placed in a note shows as its normal card.
- To the right, 300 wide, three short lists. "Notes in Night sky": the space's notes by name, the open one on a fill-2 background. "Mentioned in" and "Mentions": each row is a small picture or tile, the title and one line saying what and where it is.
- The top pill shows the space, a small arrow and the note's name. The note's name opens the list of notes in this space.

## Just in

- At the top, the count at 96px beside one headline ("new things, sorted into 3 spaces") and one line of where they came from.
- Under it, one tray for each space that gets something. The tray's header is the space's cover as a 36px circle, the name and the count.
- In a tray, a photo shows as a picture and everything else as an item row: a white row 52 tall, radius 14, with the site icon or paper shape and the title. At the right end, in ink-3, where it came from or what it is ("Safari", "PDF", "Sheet"). That word is a source, never a status. Trays keep 24 on every side.
- Under the trays, "Already saved" with the duplicates and the words "2 skipped", and "Unsorted" with a "Pick a space" pill.
- Top right: one glass pill with "Check each one" and "Undo all". There is no filled button, because nothing waits for the person. Everything in the trays is already in its space.
- A space that Seoul made by itself carries a small "New space" chip after its count and a "Rename" button at the right of its tray. On Home its cover's meta line starts with "New".
- A thing under Unsorted that Seoul has a guess for shows the guess as one button with the space's cover circle: "Add to Beijing in October". "Pick a space" sits beside it, quieter.
- "Check each one" walks through the adds one at a time: the thing, where it went, the reason in plain facts, and Undo.
- With "Ask before adding" on in settings, the same screen is a plan: the top right shows "Check each one" and a filled "Add all to their spaces", and nothing is in its space until that is pressed.

## Motion

Seoul must feel fluid everywhere, not on a few screens. That comes from a few rules kept strictly, not from more animation. A change of state with no motion, a jump, a flash or a wait with nothing moving is a bug on any screen, and the session that made it is not done.

**Principles.** Dragging, panning and zooming follow the hand exactly, with no easing and no added inertia. Things move with springs, which can be interrupted and keep their speed. Opacity and color use short tweens. Things travel to where they go. They never vanish in one place and appear in another. The data changes at the first frame and the motion never blocks the next input. Animate the few things that matter and snap the rest.

**Times.** down 90ms. fast 140ms. base 220ms. The result pill stays 6000ms.

**Curves.** out `cubic-bezier(.2,0,0,1)` for hover and fades. glide `cubic-bezier(.32,.72,0,1)` for the canvas flying to a place. exit `cubic-bezier(.4,0,1,1)` over 120ms for things leaving. branch `cubic-bezier(.45,0,.15,1)` over 320ms for a map branch drawing.

**Springs** (Motion's visualDuration in seconds and bounce).

| Name | Duration, bounce | Used for |
|---|---|---|
| press | 0.12, 0 | pressing a button or card |
| snap | 0.18, 0 | the chosen view in the top pill, lifting a card |
| move | 0.28, 0 | cards and their neighbours, undo |
| drop | 0.30, 0.12 | a card landing, the dock becoming the result pill, Catch dropping in. The only bounce |
| travel | 0.32, 0 | cards moving between Board and Map |
| open | 0.40, 0 | Home into a space, a card into Notes |

**What happens, step by step.**

- **Opening a space from Home.** The cover grows to fill the window (open). Home fades in 120ms. Between 240 and 360ms the cover crossfades to the live board.
- **Board to Map.** One canvas, the same things. Each visible thing travels from its board place to its map place and changes size on the way (travel). Trays fade out in 120ms. Section names travel into their pills. Branches draw from the root between 120 and 440ms.
- **Into Notes.** The note's card grows into the writing column (open). Things linked from it fly to the list on the right, 15ms apart. The rest fades as one layer.
- **Dragging a card.** After 4px of movement the card lifts in 120ms: scale 1.03 and `shadow-lift`. The spot it left keeps a hair-2 outline. Over a tray, the tray shows a 2px ink ring inside its edge and the neighbours make room (move). On release the card lands with drop, carrying its speed. More than 12 cards drag as one stack with a count.
- **Zoom and pan.** Follow the trackpad exactly, around the pointer. Flying to a thing takes between 220 and 400ms depending on distance (glide).
- **Things arriving in Just in.** A thing Seoul added on its own drops into its tray (drop), 60ms apart, and the count steps up. **Undo all:** each item leaves its tray (exit), 60ms apart, and the count steps down. With "Ask before adding" on, "Add all to their spaces" sends each item into its space's cover circle, 120ms apart, and the dock shows the result with Undo.
- **Voice.** On press the ring goes to 94% in 90ms. The dock widens into the pill (drop). Words fade in over 100ms. If work takes more than 150ms an arc turns once every 800ms. On the result, the heard line drops to meta size and the done line rises 6px.
- **Catch.** The black pill drops from the top (drop). It leaves upward with exit.
- **When Seoul acts** on a spoken or typed request, the person must be able to follow it with their eyes.
  - The window goes there first. If the change is off screen or in another space, the board flies or the space opens before anything changes.
  - Things travel from where they were to where they land (move), 30ms apart. Nothing disappears in one place and appears in another.
  - A new thing drops into its place (drop) and wears the ink ring for 2 seconds so the eye finds it.
  - A layout change moves and resizes every thing in scope together (travel), trays grow or shrink with them, and then the board settles so the whole result is in view.
  - A whole request takes at least 400ms and at most 1.2 seconds of motion, however many things it touched. Past 200 things the rest fade as one layer.
  - Undo plays the same motion backwards.
- **Hover** takes 140ms in and 100ms out. **Press** answers on pointer down, not on release.
- **Setting a thing aside.** It shrinks to 96% and fades (exit). After 100ms the neighbours close up (move). Undo brings it back selected in 180ms.

**States.**

| | Hover | Pressed | Selected | Dragged | Keyboard focus |
|---|---|---|---|---|---|
| Card | shadow a little stronger | scale 0.98 | ground gap, 2px ink ring | scale 1.03, `shadow-lift` | 2px ink ring, 2px away |
| Tray | name row a little darker | none | ground gap, 2px ink ring | none | 2px ink ring, 2px away |
| Button, pill item | fill | scale 0.97, fill-2 | fill-2, weight 700 | none | 2px ink ring, 2px away |
| Dock item | fill | scale 0.97 | fill-2 | none | 2px ink ring, 2px away |
| Voice mark | scale 1.04 | scale 0.94 | in the pill | none | 2px ink ring, 2px away |

Disabled is 40% opacity with no hover.

**Keeping it fluid with 2,000 cards.**

- Animate only transform and opacity. The exceptions are the dock's width when it becomes the pill, a tray being resized, and the dash offset of at most 40 branches.
- Never animate a shadow, a size, a position property, a filter, a radius or a CSS variable. To change a shadow, crossfade a second layer on that one card.
- Nothing writes to React state or a store on every frame.
- No motion component and no layout animation on every card. Give a card motion only while it moves.
- While the canvas moves, turn off hover. With more than 300 cards in view, use a flat shadow while moving and bring the real one back 150ms after the last movement.
- Under 60% zoom, cards use a flat shadow.
- Render only what is in view.
- Use `will-change: transform` only on the canvas during a gesture and for 150ms after, on the dragged card, and on things in a running transition.
- At most 200 things animate at once at 120 frames a second, 120 at 60. The rest snap or fade as one layer.
- If the middle frame of a pan is over 12ms on a 120Hz screen or 20ms on a 60Hz one for three gestures, switch to a lighter mode: 60 things at most, flat shadows while moving, branches fade in, Board to Map crossfades.
- The canvas zooms from 10% to 200%.

**Reduced motion.** When the system asks for it, travel, scale and drawing become 120ms crossfades at the final place. Flying jumps. Dragging, panning and zooming stay direct.

## Speed budgets

Measured by the owner on a Mac. The automatic gate is in ARCHITECTURE.md.

- Typing and clicks paint in under 100ms. Aim for 50.
- No main thread stall over 250ms.
- Pan and zoom hold the screen's full rate with 2,000 cards on an M-series Mac: 120 frames a second on a ProMotion screen, 60 on others. The web view may be held to 60 on some systems. The Mac spike measures this.
- Search answers in under 100ms a keystroke across 10,000 things.
- Heard words show within 200ms of being said. A simple spoken request shows its first change within 1.5 seconds of the last word. In live talk Seoul starts to answer within 1 second.
- Warm start shows the first frame in under 400ms. Cold start is usable in under 1 second.
- Idle memory under 200 MB in the Mac app.

## Words

1. Buttons are verbs, and they say what happens to the person's things: Add, New space, Pick up where you left off, Review, Undo, Undo all, Stop, Tidy up, Rename, Check each one, Add to Beijing in October, Add all to their spaces. "Add" and "Added", never "Move" or "Put away", because originals stay where they are.
2. No "we" and no "I". Seoul does not talk about itself and does not talk like a helper.
3. No greetings, no exclamation marks, no interjections.
4. Errors say what happened and the fix in one sentence.
5. No hype words. Never: AI, smart, magic, assistant, copilot, second brain, supercharge, welcome back, sparkle icons.
6. Empty states are one sentence and one button.
7. Drop possessives: "Spaces", not "Your spaces".
8. Numbers must be exact and mean one thing. "4" beside a section is the things in it.
9. No text that only fills space: no date pills, no "edited today", no hints that repeat on every screen, no slogans about privacy or safety.
10. No em dashes and no semicolons in interface text.
11. The views are called Board, Mind map and Notes. Older text in this repository may say Map and Page.
12. Jobs Seoul runs are called "Doing for you" in the interface. Docs and code may say handed off or task.
13. When the interface repeats what the person said, the line starts with "You said:".
14. What Seoul says out loud in live talk follows every rule here: one sentence, a fact or one short question, no greeting, no "I", no praise. "Done, three things in Saturday." "Which Beijing, the trip or the recipe."
15. What Seoul did by itself is told as a plain fact in the past tense, with a number: "14 new things, sorted into 3 spaces". Never "I sorted", never "Seoul suggests", never a word about how clever it was.

## Never

A left sidebar or any list of spaces down the side. Colored lines, station dots, right-angle routed lines or anything that reads as a transit map. Colored dots or colored labels for spaces or sections. Colored section backgrounds. A dot grid. Purple or blue gradient backgrounds. Glass or blur on cards or content. A thick colored border on one side of a card. One radius for everything. Yellow sticky notes, hard offset shadows, tilted or scattered cards. Dashed rules. Chat bubbles. Stat tiles. Rows of text with a status word at the far end. Tables of prices. Emoji as icons. A microphone icon or a glowing orb for voice. Generated art in empty states. Badges or pulsing dots that do not reflect real state. Grey bars standing in for content. Anything that reads like a receipt, a log or a to-do app.

## Accessibility

Text contrast at least 4.5 to 1, reading text 7 to 1. Check ink-3 on the tray color in both themes. Every action reachable by keyboard. Visible focus ring in ink. Real buttons and links. Everything voice can do, Find can do by typing. Pictures carry alt text when they mean something. Text on a cover always sits on the dark fade.

## Small screens

At 375px wide the dock stays at the bottom and keeps its five items with labels. The top center pill stays. The top right pills fold into one "more" button. Home covers stack one per row, the hero first. Board and Map stay pannable with touch. There are no reference pictures at this width, so build from these rules and show the result.
