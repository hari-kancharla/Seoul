# Seoul: build plan

49 sessions in 11 stages and three releases: S00 to S41, plus S01A, S12A, S15A, S17A, S18A, S27A and S28A, which were added on Nov 22, 2026 when the look changed, Catch joined the plan, sorting became automatic, and voice and intelligence moved to the strongest online models. One session is one slice of work, about 90 minutes to 3 hours for a person. Do them in order. Do not start a session until the one before it is merged. Expect about one rework session for every three planned.

Sessions S07, S23 to S28, S27A, S36 and S37 build the Swift shell and need a Mac (S28A does not) with the Xcode command line tools. With an agent that runs on the owner's Mac, every session can run there. With a cloud agent, those sessions need a macOS machine and every other session runs on Linux. The ready-to-paste prompt for each session is in `PROMPTS.md`.

The look is the one in `docs/DESIGN.md` and `design/reference/` as of Nov 22, 2026. Session S01 was built against the earlier look. S01A brings it in line. Read DESIGN.md's five rules before any session that touches a screen.

Sessions that do not depend on each other may run side by side. At the start that means three rounds:

| Round | Run together | Start when |
|---|---|---|
| 1 | S00, S01, S07 | right away |
| 2 | S01A, S04 | S00 and S01 are merged |
| 3 | S02, S05 | S01A and S04 are merged |

After round 3, S03 runs, then S06, then the plan goes one at a time from S08. A session whose pull request merges second updates its branch from main and resolves any conflict without dropping either side.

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

**S01 Tooling.** `app/` with Vite, React, TypeScript. Tailwind 4 reading `design/tokens.css`. The font shipped with the app. Biome. Vitest. Playwright. CI. Scripts for the three rules: tokens only, no banned words, no file over 300 lines. Also the Linux document in `.devin/blueprint.yaml`, written from the reference at https://docs.devin.ai/onboard-devin/environment/blueprint-reference.md: steps start at the repository root so `cd app` first, `maintenance` installs dependencies, and `knowledge` lists the check, test and build commands.
Pass: `npm ci` then `npm run check` pass locally and in CI. Each rule script fails on a planted violation in a test. The blueprint builds a snapshot without errors.

**S01A New look base.** Bring the S01 scaffold in line with the look in DESIGN.md. Replace the shipped font with `design/reference/fonts/SchibstedGrotesk.woff2` (weights 400 to 800) and set the font face range to match. Rewrite `app/src/styles/theme.css` to the token names now in `design/tokens.css` and to the type scale in DESIGN.md. Remove mappings for tokens that no longer exist. Add a `glass` utility that follows the Chrome section of DESIGN.md, with the solid fallback. Keep the three rule scripts passing.
Pass: `npm run check` and the end to end smoke test pass. A test proves weight 800 renders from the shipped font. No class in the app refers to a token that is not in `design/tokens.css`.

**S02 Frame.** The four places for controls from DESIGN.md: the top left pill, the top center view pill, the top right pills, and the dock with the voice mark and its labels. Light and dark. The 375 wide layout. No sidebar. `npm run screens` and `npm run screens:diff`.
Pass: the top pills and the dock match `board.png` under the diff rule (compare those regions only).

**S03 Card gallery.** One component per thing kind from DESIGN.md, plus the tray, the curved line, the space cover, the item row, the pill and the button. A `/gallery` route with every one, light and dark, and the stress cases from DESIGN.md.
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

**S08 Board, read only.** React Flow canvas, trays, cards at stored places, curved lines, pan, zoom, the three zoom levels with their slack. The speed script.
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

**S12A Models.** Everything under Models in ARCHITECTURE.md except the relay. The `models` interface with its roles, `roles.ts`, one adapter for the gateway (`fast`, `main`, `deep`, `embed`) and one for `ears`, keys from `app/.env.local` with an example file, the recorded mode with fixtures, timeouts and the retry, the cost meter in settings. First read the current model and pricing pages and a current leaderboard for every role and write the picks in `docs/STATE.md`.
Pass: `npm run check` passes with no network. A script run by hand calls each role once for real and prints the reply, the time and the cost. Swapping a role's model is a one-line change, shown by a test. No key appears in the repository, checked by a script.

**S13 Duplicates and understanding.** The Worker that turns an arrival into facts: text, a preview picture, the reading by the `fast` role, vectors from the `embed` role for its text and its picture, taken at and place for photos, source and what arrived with it. The `embeddings` table with its kind. Duplicate rules for addresses, files and pictures. A labelled set of 300 arrivals in `app/test/fixtures/arrivals/`, at least 80 of them photos and screenshots, written before the code and not edited afterwards. Each has the space it belongs to, or "new space" with a group name, or "none".
Pass: on the set, zero wrong duplicate calls and at least 90% of real duplicates found. Typing a word finds the fixture photos that show it, at least 8 of the top 10 right on ten test words. A test prints all three numbers.

**S14 Sorting on its own.** Everything under "Scoring", "Three bands", "New spaces", "Names" and "Reasons" in ARCHITECTURE.md. The two bars live in one file and are set from the set. The full Just in screen.
Pass: matches `justin.png`. On the set: of the arrivals added on their own, at least 97% are in the right space. At least 60% of all arrivals are added on their own. At least 80% of all arrivals end in the right space counting the guess button. Every group of three or more that the set labels as a new space becomes one. A test checks every reason against the facts it names and prints all the numbers.

**S15 Showing the work and learning.** Automatic adds as `auto` batches. Just in lists them with "Undo all" and an Undo on each. "Check each one" with the reason for every add. The guess button and "Pick a space" under Unsorted. "Rename" on a new space. The `corrections` and `rules` tables and the lesson logic. The "Ask before adding" switch, which shows the same trays as a plan with "Add all to their spaces". The Tidy up button on a board: sections for loose cards and a neat layout, shown as a preview first.
Pass: "Undo all" gives a database equal to before the arrivals were placed. Cmd Z never undoes an `auto` batch. After the person moves one thing out of a space, a second arrival like it goes where the person put the first, shown by a test. Three corrections from one site make a rule that shows in settings and can be removed. A messy fixture board returns pixel-identical after Tidy up then Undo.

**S15A A face for everything.** Everything under "A face for everything" in ARCHITECTURE.md. A space's cover picked by Seoul and kept current until the person chooses one. Link pictures, first-page previews for files, titles for screenshots and photos. The New mark on a space made by Seoul.
Pass: on a fixture of 12 spaces the picked cover is one of the two the owner marked as best in at least 10. No card on the demo board is a bare file name. A cover the person chose survives 50 new arrivals. The owner looks at the fixture covers and agrees.

## Stage 3. Find and talk

**S16 Find.** The command bar on Cmd K and from Find in the dock. Text search over every thing. Picking a result flies the board to it and rings it. The bar also lists commands.
Pass: a test seeds 10,000 things and every keystroke answers in under 100ms on the CI machine.

**S17 The agent.** Everything under "The agent" in ARCHITECTURE.md. The loop, the view, tools exported from the allowlist, the new actions for going places, `section.sort`, `thing.read`, `ask.choose`, the rules for "this" and "somewhere", one request as one Undo. The dock's pill takes typing and shows what was done with Undo.
Pass: `app/test/fixtures/requests-150.json`, written first and not edited afterwards, holds 150 requests in plain human words with the workspace each starts from and the result each must end in: 40 going places, 40 doing, 30 sorting, 20 with "this" or "somewhere", 20 unclear or impossible. On recorded replies at least 135 end in the right result, every unclear one offers choices and changes nothing, and none of the 150 moves a thing it was not asked to move. A planted instruction inside a page's text is ignored. The owner tries twenty requests of their own and writes down how many worked.

**S17A Laying out on request.** `board.arrange` with every arrangement under "Laying out on request" in ARCHITECTURE.md, the engine that enforces the spacing rules, sizes that can change, the fly to the result, the motion from "When Seoul acts" in DESIGN.md.
Pass: for each arrangement a test checks that nothing overlaps, spacing follows DESIGN.md, nothing outside the scope moved, and Undo gives a pixel-identical board. 30 layout requests in plain words ("make this a timeline", "photos big on the left, notes on the right") run on recorded replies and at least 26 give the arrangement the fixture names. 300 cards rearrange without a dropped frame in the speed script.

**S18 Hold to talk.** Hold the voice mark in the dock. The `ears` role streams words into the pill as they are said. On release the text goes to the agent. The result pill. States for no microphone, permission refused, no network.
Pass: matches `voice.png`. Recorded clips in the fixtures, including one with an accent and one that switches language halfway, run the right commands end to end in Chromium on recorded replies. The owner speaks twenty requests on a real connection, and words appear within 200ms and the first change within 1.5 seconds of the last word, measured and written in `docs/STATE.md`.

**S18A Live talk.** Everything under "Live talk" in ARCHITECTURE.md. The `voice` role with Seoul's agent as its backend, the open pill with words both ways, interrupting, one short spoken sentence when it helps, the three ways to end, the "Answer out loud" switch. Read the provider's current docs for full-duplex sessions and for handing work to a backend first.
Pass: a recorded session with a pause, an interruption and a correction ends in the right result. Nothing longer than one sentence is ever spoken, checked by a test on the prompt and the replies. The owner holds a two minute conversation that opens a space, moves things, sorts a section and lays it out, and writes down what went wrong.

## Stage 4. Home and first run

**S19 Home.** The hero cover of the space used last with "Pick up where you left off", the Just in card, the Doing for you card with up to two jobs, and the other spaces as covers with the New mark where Seoul made the space.
Pass: matches `home.png`. A test clicks each part and lands on the right screen.

**S20 First run.** The one card that offers to look at open tabs, the sample space when the answer is no, empty states with one sentence and one button, the screen that lists what is watched with a switch for each.
Pass: a fresh profile reaches a full board in two clicks on `demo`. Nothing is watched until a switch is on, proved by a test.

**S21 Export.** Any space to a folder: notes as Markdown, pictures and files as files, one JSON file for layout and links. Import the same folder back.
Pass: export then import gives an equal space, checked by a test.

**S22 Small screens and access.** The 375 wide layout for every screen so far, with the dock kept at the bottom, keyboard reach for every action, focus rings, a contrast script, reduce motion.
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

**S27 Voice on the Mac.** Hold Right Option for hold to talk and double tap it for live talk, from anywhere on the Mac while Seoul is running. The microphone through the shell to the same `ears` and `voice` roles.
Pass: it builds. Unit tests cover the key handling and every permission state. The owner runs forty of the fixture requests by voice and records the pass count.

**S27A Catch.** Everything under Catch in ARCHITECTURE.md and DESIGN.md. A system-wide shortcut, Option Space by default and changeable. A panel at the top center of the screen that does not take focus from the app in front. What is in front: the current tab of Safari, Chrome or Dia, the files selected in Finder, the document of the front window. Say or type where it goes, through the same ears and agent. "Add this somewhere" with no place named lets Seoul pick. The result with Undo for 6 seconds. "Nothing to add here" with "Add a screenshot". Each permission asked for when it is first needed, with every refusal state.
Pass: unit tests for each reader on fake data and for every refusal state. The pill matches `catch.png` (compare the pill region only). The owner confirms on a real Mac that a PDF open in Preview, a tab in Safari and two files selected in Finder each land in the space and section that were named, that Undo removes them, and that the files themselves did not move. The owner records it in `docs/STATE.md`.

**S28A The relay and accounts.** The small server from Models in ARCHITECTURE.md: it holds the provider keys, signs people in, hands the app short-lived tokens, counts use per person and stops at the plan's allowance. The app's release build talks only to the relay. Ask the owner which host to use before starting.
Pass: a release build contains no provider key, checked by a script. A person over the allowance gets one plain sentence and the simpler mode, not an error. The owner signs in on a clean Mac account and talks to Seoul.

**S28 Release build.** Signing and notarizing steps scripted, recovery after a crash, backup on the Mac, a plain download page.
Pass: a notarized build installs on a clean Mac account, checked by the owner.

## Release 1. In front of strangers

The owner puts the Mac build and the web demo in front of twenty people with too many tabs who are not friends, and writes what they did and said in `docs/FEEDBACK.md`. Stage 6 starts after that, and the plan may change because of it.

## Stage 6. Map

**S29 Map.** The tree laid out on two sides with dagre, curved branches, picture leaves and tile leaves.
Pass: matches `map.png`. A test checks that every branch end lies on its node's edge at three zoom levels.

**S30 Map editing and the switch.** Add a child, drag a leaf to another branch, fold and unfold, open a nested board in place. Board and Map swap with every visible thing travelling to its new place, as the Motion section of DESIGN.md describes.
Pass: a test moves a leaf on the Map and finds its section changed on the Board. Counts are equal in both views for every space in the demo.

## Stage 7. Notes

**S31 Writing.** The Notes view: the list of the space's notes and one open in TipTap. Markdown in and out.
Pass: matches `notes.png`. The 20 note fixture round-trips with only the differences approved in `docs/SPIKE.md`.

**S32 Links.** Type `[[` to link any thing. When typed words equal a thing's name, offer it as a link. A link is the small pill from DESIGN.md that wears the thing's picture. "Mentioned in" and "Mentions".
Pass: tests add and remove a link and find both lists right on both sides.

**S33 Things inside notes.** Any thing embedded in a note as its card.
Pass: an embedded list checked in the note is checked on the board, proved by a test.

## Stage 8. Handed off

**S34 The simpler mode.** What Seoul does with no network: the Mac's SpeechAnalyzer or Moonshine as `ears`, a small local model for vectors, the rule matcher for six verbs, the quiet line "Offline. Simpler mode.", and names and readings redone when the network is back.
Pass: with the network off, hold to talk still runs the six verbs, new things still arrive and wait, and nothing shows an error. With it back on, waiting things get sorted within a minute.

**S35 Tasks.** The task thing and its states, starting one from the pill or by voice, the runner on the `deep` role, results as cards with sources, Stop, the card on Home and the "Doing for you" list from the dock.
Pass: on recorded replies a task goes working, waiting, done and adds three cards. A test proves a task cannot edit or remove anything and that instructions hidden in fetched text are ignored.

## Stage 9. More ways in (runs on macOS)

**S36 A watched folder.** Pick a folder, keep access with a bookmark, new files arrive in Just in.
Pass: a hash of the folder before and after a full run is identical.

**S37 Photos and screenshots.** The system photo picker, the screenshot folder. Each picture gets the same reading and vectors as any arrival. New photos and screenshots arrive in Just in and sort on their own like everything else.
Pass: tests on fixture images. The owner confirms on a real Mac with twenty of their own photos.

**S38 Model check-up.** Models move fast, so do this again before version 1.0. For every role read the current model and pricing pages and a current leaderboard. Where a better model exists, switch the role, refresh the recordings, rerun every fixture and write the old and new numbers and prices in `docs/STATE.md`.
Pass: every fixture number is equal or better than before the switch, or the role is switched back.

## Stage 10. Finish

**S39 Hardening.** A migration test from every earlier schema, a restore drill, every error state in the words of DESIGN.md.
Pass: the drill and all migration tests pass.

**S40 Speed.** 5,000 cards. The owner measures the DESIGN.md budgets on a Mac and records them.
Pass: the gate from S08 still holds at 2,000 cards, and the numbers the owner recorded meet the budgets or the misses are listed with a plan.

**S41 Version 1.0.** The notarized build, the download page with real screenshots.
Pass: installs and runs on a clean Mac account, checked by the owner.
