# Seoul: build plan

42 sessions, S00 to S41, in 11 stages and three releases. One session is one slice of work, about 90 minutes to 3 hours for a person. Do them in order. Do not start a session until the one before it is merged. Expect about one rework session for every three planned.

Sessions S07, S23 to S28 and S36 to S38 run on a macOS machine. The owner chooses macOS in the platform menu when starting them. Every other session runs on the default Linux machine. The ready-to-paste prompt for each session is in `PROMPTS.md`.

Sessions that do not depend on each other may run side by side. At the start that means three rounds:

| Round | Run together | Start when |
|---|---|---|
| 1 | S00, S01, S07 | right away |
| 2 | S02, S04 | S00 and S01 are merged |
| 3 | S03, S05 | S02 and S04 are merged |

After round 3, S06 runs alone, then the plan goes one at a time from S08. A session whose pull request merges second updates its branch from main and resolves any conflict without dropping either side.

## How to start any session

Paste this, with the session number changed:

```
Do session S08 from docs/BUILD_PLAN.md.
Read AGENTS.md, docs/STATE.md and the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches before writing code.
Build only what the session lists. If something is unclear or a doc looks wrong, stop and ask.
You are done when every line under "Pass" is true and you have shown the proof listed in AGENTS.md.
```

The proof list lives in AGENTS.md only.

## What "matches" means

`npm run screens:diff` compares your 1440 by 900 light screenshot with the picture of the same name in `design/reference/`, using pixelmatch at threshold 0.1. Pass is 3% of pixels or fewer differing. If you believe a remaining difference is correct, list it and ask the owner to approve it. Never edit a reference picture, a fixture or a threshold to pass.

## Stage 0. Proof and foundation

**S00 Spike.** Throwaway code in `spike/`. Prove the four risky choices before anything is built on them.
Pass: (1) 2,000 nodes pan and zoom on React Flow 13 with Vite 8 in headless Chromium, and the median and worst frame times are printed and saved as the speed baseline for this build machine. The cloud machine has no real graphics card, so there is no fixed number to hit here. If the median is over 50ms, report it and the owner runs the same script on a Mac before anything is changed. (2) A database on opfs-sahpool keeps its rows after a reload in Chromium and in WebKit under Playwright. If Playwright's WebKit on Linux has no OPFS at all, say so, keep the Chromium result, and note that WebKit gets checked on the Mac machine in S07. (3) 20 sample notes go through TipTap markdown out and back, and every difference is listed. (4) Moonshine transcribes one bundled clip in the browser, time printed. Write the numbers in `docs/SPIKE.md`. If one fails, stop and report with an alternative.

**S01 Tooling.** `app/` with Vite, React, TypeScript. Tailwind 4 reading `design/tokens.css`. The font shipped with the app. Biome. Vitest. Playwright. CI. Scripts for the three rules: tokens only, no banned words, no file over 300 lines. Also the Linux document in `.devin/blueprint.yaml`, written from the reference at https://docs.devin.ai/onboard-devin/environment/blueprint-reference.md: steps start at the repository root so `cd app` first, `maintenance` installs dependencies, and `knowledge` lists the check, test and build commands.Pass: `npm ci` then `npm run check` pass locally and in CI. Each rule script fails on a planted violation in a test. The blueprint builds a snapshot without errors.

**S02 Frame.** Rail, top bar, the ring, light and dark, the 375 wide layout where the rail is a bottom bar. `npm run screens` and `npm run screens:diff`.
Pass: the rail and top bar regions match `board.png` under the diff rule (compare those regions only).

**S03 Card gallery.** One component per thing kind from DESIGN.md, plus section, line with station dots, chip, button, segment control. A `/gallery` route with every one, light and dark, and the stress cases from DESIGN.md.
Pass: gallery screenshots saved for all four sizes and themes. No stress case clips or overlaps, checked by a Playwright test that measures overflow.

**S04 Store.** The `Store` interface, the in-memory and browser engines, the first schema as migration 1, persistent storage request, the one-tab lock, daily backup and the restore screen.
Pass: the conformance suite passes on both engines in Chromium and WebKit. A test corrupts the open step and lands on the restore screen with data intact after restore.

**S05 Command bus.** Data commands and actions, history with origins, undo rules, the allowlist, the first twelve data commands.
Pass: every data command has an apply and inverse test that finds the database unchanged. A test proves a call with origin `voice` for a command off the allowlist is refused.

**S06 Demo data.** The `demo` platform and the Night sky sample, the exact content of the reference pictures. `npm run seed:demo`.
Pass: seeding twice gives the same database. Counts per section equal the reference pictures.

**S07 Mac spike.** Runs on macOS, in round 1 beside S00 and S01. Throwaway code in `spike-mac/`. Do not touch `.devin/blueprint.yaml` here. S23 adds the macOS document to it. A Swift app that serves a small static page to a WKWebView through a scheme handler, answers one bridge call with a reply, and lists open Safari and Chrome tabs by AppleScript with the entitlement set. Write the results in `docs/SPIKE_MAC.md`, not in `docs/SPIKE.md`.
Pass: it builds and runs on the cloud Mac and the three things work or the report says exactly which did not and why. The owner runs it on a real Mac and adds the result to `docs/SPIKE_MAC.md`.

## Stage 1. Board

**S08 Board, read only.** React Flow canvas, dot grid, sections, cards at stored places, lines with station dots, pan, zoom, the three zoom levels. The speed script.
Pass: matches `board.png`, and the dark screenshot is saved beside `boarddark.png` for the owner. The speed script passes the gate at 2,000 cards: a median frame no more than 50% slower than the S00 baseline on the same machine.

**S09 Board editing.** Select, multi-select, drag, resize, make, rename and move sections, move things between sections, draw and remove lines, undo and redo, arrow keys and shortcuts.
Pass: a Playwright test drags three cards into a new section, draws a line, undoes four times and ends on a screenshot identical to the start.

**S10 Paste and drop.** Links, pictures, files and text onto a board, each becoming the right card.
Pass: a Playwright test adds one of each by paste and by drop and finds four new cards of the right kinds.

**S11 Writing on cards and boards inside boards.** Notes and lists edited in place. Make a board inside a board, open it, climb back by the crumb.
Pass: tests for edit, check, uncheck, nest, open and climb, each undone cleanly.

## Stage 2. Just in and Tidy

**S12 Arrivals.** The `arrivals` table, the Just in screen with the arrival summary, previews and extracted text, arrivals from paste and drop, sample arrivals on `demo`.
Pass: the summary block and top bar match `justin.png` (those regions only).

**S13 Duplicates and embeddings.** The embedding Worker and table. Duplicate rules for addresses, files and pictures. A labelled set of 200 arrivals in `app/test/fixtures/arrivals/`, written before the code and not edited afterwards.
Pass: on the set, zero wrong duplicate calls and at least 90% of real duplicates found. A test prints both numbers.

**S14 The proposal.** Nearest neighbour matching, grouping leftovers into new spaces, fact-based reasons, "Not sure", the full Just in screen with its lines.
Pass: matches `justin.png`. On the set at least 80% of arrivals go to the right space, and a test checks every reason against the facts it names.

**S15 Putting away.** "Put them away" as one batch with one Undo. "Go one by one". The Tidy button on a board: sections for loose cards and a neat layout, shown as a preview first.
Pass: one Undo after "Put them away" gives a database equal to before. A messy fixture board returns pixel-identical after accept then Undo.

## Stage 3. Find and talk

**S16 Find.** The command bar on Cmd K. Text search over every thing. Picking a result flies the board to it and rings it. The bar also lists commands.
Pass: a test seeds 10,000 things and every keystroke answers in under 100ms on the CI machine.

**S17 Typed commands.** The pill takes typing. Tool schemas from the allowlist. The rule planner for add, move, group, name, connect and find. The result line with Undo. The chooser when a request is unclear.
Pass: `app/test/fixtures/sentences-60.json`, written first and not edited afterwards, runs through the planner. At least 50 produce the expected commands and every other one opens the chooser and changes nothing.

**S18 Ears.** Hold the ring to talk. Moonshine in a Worker with words appearing in chunks. States for no microphone, permission refused and model still loading.
Pass: matches `voice.png`. A recorded clip in the fixtures is transcribed and runs the right commands end to end in Chromium.

## Stage 4. Home and first run

**S19 Home.** The pick up card with a live miniature of the last board, the Just in card with its lines, spaces with their pictures, the handed off row.
Pass: matches `home.png`. A test clicks each part and lands on the right screen.

**S20 First run.** The one card that offers to look at open tabs, the sample space when the answer is no, empty states with one sentence and one button, the screen that lists what is watched with a switch for each.
Pass: a fresh profile reaches a full board in two clicks on `demo`. Nothing is watched until a switch is on, proved by a test.

**S21 Export.** Any space to a folder: notes as Markdown, pictures and files as files, one JSON file for layout and links. Import the same folder back.
Pass: export then import gives an equal space, checked by a test.

**S22 Small screens and access.** The 375 wide layout for every screen so far, keyboard reach for every action, focus rings, a contrast script, reduce motion.
Pass: Playwright finds no overflow at 375. The contrast script passes. A keyboard-only test completes add, move, group and undo.

## Stage 5. The Mac app (runs on macOS)

**S23 Shell.** First add a document with `runs-on: macos` to `.devin/blueprint.yaml`, after a `---` line, so the Mac machine gets its own snapshot (see https://docs.devin.ai/onboard-devin/environment/macos-support.md). Then `shell-mac/`: Swift host, scheme handler, reply bridge, window, menus, shortcuts, build script. Start from what `docs/SPIKE_MAC.md` found.
Pass: builds on the cloud Mac, the demo board renders, a bridge call round-trips in a test.

**S24 Native store.** The native engine behind `Store`.
Pass: the conformance suite passes on it. Data survives a relaunch.

**S25 Tabs into Just in.** Read tabs from Safari, Chrome and Dia. The plain permission screen first. Every refusal state.
Pass: unit tests cover allowed, refused and "not right now". The owner confirms on a real Mac that tabs arrive, and records it in `docs/STATE.md`.

**S26 Pick up.** A space remembers its tabs, files and apps. One action reopens them with NSWorkspace. The interface says apps are opened, not that windows are restored.
Pass: tests on a fake workspace service. The owner confirms on a real Mac.

**S27 Voice on the Mac.** Hold Right Option. SpeechAnalyzer as Ears with Moonshine as fallback.
Pass: it builds, the fallback is tested. The owner runs the 60 sentences by voice and records the pass count.

**S28 Release build.** Signing and notarizing steps scripted, recovery after a crash, backup on the Mac, a plain download page.
Pass: a notarized build installs on a clean Mac account, checked by the owner.

## Release 1. In front of strangers

The owner puts the Mac build and the web demo in front of twenty people with too many tabs who are not friends, and writes what they did and said in `docs/FEEDBACK.md`. Stage 6 starts after that, and the plan may change because of it.

## Stage 6. Map

**S29 Map.** The tree laid out on two sides with dagre, our lines and station dots, picture leaves.
Pass: matches `map.png`. A test checks that every line end lies on its node's edge at three zoom levels.

**S30 Map editing and the switch.** Add a child, drag a leaf to another branch, fold and unfold, open a nested board in place. Board and Map swap in one 220ms move.
Pass: a test moves a leaf on the Map and finds its section changed on the Board. Counts are equal in both views for every space in the demo.

## Stage 7. Page

**S31 Writing.** The Page view: the list of the space's notes and one open in TipTap. Markdown in and out.
Pass: matches `page.png`. The 20 note fixture round-trips with only the differences approved in `docs/SPIKE.md`.

**S32 Links.** Type `[[` to link any thing. Chips in the text. "Linked from" and "Links to".
Pass: tests add and remove a link and find both lists right on both sides.

**S33 Things inside notes.** Any thing embedded in a note as its card.
Pass: an embedded list checked in the note is checked on the board, proved by a test.

## Stage 8. Handed off

**S34 Planner with a key.** Settings to add a key, kept the way the Security section of ARCHITECTURE.md says. The hosted planner behind the same interface. The line that says what is sent.
Pass: the 60 sentences plus 40 harder ones run against recorded provider replies and the pass count is printed. Without a key nothing outside settings mentions one.

**S35 Tasks.** The task thing and its states, starting one from the pill, the runner, results as cards with sources, Stop, the row on Home.
Pass: on recorded replies a task goes working, waiting, done and adds three cards. A test proves a task cannot edit or remove anything and that instructions hidden in fetched text are ignored.

## Stage 9. More ways in (runs on macOS)

**S36 A watched folder.** Pick a folder, keep access with a bookmark, new files arrive in Just in.
Pass: a hash of the folder before and after a full run is identical.

**S37 Photos and screenshots.** The system photo picker, the screenshot folder, text read by Vision.
Pass: tests on fixture images. The owner confirms on a real Mac.

**S38 The Mac's own model.** The on-device model as a Planner and for names in Tidy, each with fallback.
Pass: it builds and falls back cleanly. The owner runs the sentence set and records the count.

## Stage 10. Finish

**S39 Hardening.** A migration test from every earlier schema, a restore drill, every error state in the words of DESIGN.md.
Pass: the drill and all migration tests pass.

**S40 Speed.** 5,000 cards. The owner measures the DESIGN.md budgets on a Mac and records them.
Pass: the gate from S08 still holds at 2,000 cards, and the numbers the owner recorded meet the budgets or the misses are listed with a plan.

**S41 Version 1.0.** The notarized build, the download page with real screenshots.
Pass: installs and runs on a clean Mac account, checked by the owner.
