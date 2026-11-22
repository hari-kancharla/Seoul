# Seoul: architecture

## Shape

Two layers.

1. **The app** is TypeScript and React. It holds every screen and all logic. It runs in any browser, which is where it gets built and tested.
2. **The shell** is a thin native host that gives the app what a browser cannot: open tabs, files, photos, running apps, on-device speech and on-device models. The first shell is a Swift Mac app that shows the app in a WKWebView. The built app is served to the web view by a custom URL scheme handler, not from a file path. It ships as a notarized direct download, not through the Mac App Store, because reading tabs from other browsers does not survive the App Store sandbox.

The app never calls a native API directly. It talks to one interface called `platform`. Three implementations exist:

| Implementation | Where | What it can do |
|---|---|---|
| `demo` | tests, the public demo | Serves fixed sample data so every screen is full |
| `web` | any browser | Paste, drop, file picker, microphone. No tabs, no apps |
| `mac` | the Swift shell | Everything |

Every screen must work on `demo` and `web`. Features the platform lacks are hidden, never broken. A small Mac spike early in the plan proves the interface before much is built on it.

## Stack

Use Node 24. Versions below were read from the registry on Nov 20, 2026. Install the newest stable of each and pin them in the lockfile. Several are newer than most coding models remember, so read the current docs before using them.

| Job | Choice | Notes |
|---|---|---|
| Language | TypeScript 7 | Strict. No semicolons in code style |
| UI | React 19, Vite 8 | |
| Styling | Tailwind CSS 4 with CSS variables from `design/tokens.css` | Tokens are the only source of color, radius and shadow |
| Motion | Motion 14 | |
| State | Zustand 5 | Views read from stores. Stores change only through commands |
| Canvas | @xyflow/react 13 (React Flow) | Use 13.0.x. Version 12 depends on Zustand 4 and has build trouble with Vite 8. Version 13 shipped Nov 16, 2026 with a new store and ESM only, so read its docs first. MIT license |
| Map layout | @dagrejs/dagre | Lay out each side of the tree, then draw our own curved branches |
| Editor | TipTap 3 core (MIT) with @tiptap/markdown | Markdown support is marked beta. The wikilink is a custom inline node |
| Storage | SQLite behind a `Store` interface | See Storage |
| Text search | SQLite FTS5 | |
| Meaning search and sorting | 384-number embeddings from a small local model through @huggingface/transformers, compared by plain cosine in a Worker | A test run scored 5,000 vectors in about 6ms, so no vector database |
| Understanding pictures | A small model that puts pictures and words in one vector space, through @huggingface/transformers in the same Worker, loaded only when the first picture arrives | Read the license on the model card before choosing. It must allow use in a paid product. On Nov 22, 2026 SigLIP 2 base is Apache 2.0. The MobileCLIP exports are smaller but carry Apple's research license, so do not ship those. On the Mac, Vision and the on-device model add to this in S37 and S38 |
| Speech to text | Moonshine through transformers.js in a Worker | Use the official ONNX build. It is not streaming, so transcribe in short chunks to show words as they come |
| Tests | Vitest for logic, Playwright for flows and screenshots (Chromium and WebKit) | |
| Format and lint | Biome, semicolons as needed | Fallback: typescript-eslint 8 on the `@typescript/typescript6` alias |

Do not add: tldraw (production use needs a paid license with no public price), BlockNote XL packages (GPL or paid), any hosted database, any analytics or tracking library, freehand ink (not in this version). No new dependency without asking.

## Storage

One `Store` interface with coarse typed methods (get a space with its things, put things, move things, search, read and write history). No raw SQL crosses the interface. Two engines implement it:

- **Browser:** @sqlite.org/sqlite-wasm in a Worker on OPFS with the opfs-sahpool file system.
- **Mac shell:** SQLite bundled with the app, called through the bridge.

One conformance test suite runs against an in-memory engine, the browser engine and the native engine. A feature is not done until the suite passes on all that exist at that point.

Rules for the browser engine, because browser storage is not durable by default:

1. Ask for persistent storage with `navigator.storage.persist()` on first run.
2. Only one tab may own the database. Use a Web Lock. A second tab shows one line and a button to switch.
3. Never wipe the database when opening fails. Show the restore screen.
4. Numbered migrations from the first schema on. Every migration has a test that upgrades a saved database from the version before.
5. An automatic backup file after each day of use, the last seven kept, and a restore screen.

## Data

Every row has a UUID `id`, `created_at`, `updated_at` and `deleted_at` (soft delete), so sync stays possible later.

| Table | Holds |
|---|---|
| `spaces` | id, parent_id, name, cover thing, cover color for when there is no picture |
| `sections` | id, space_id, name, board rectangle, map side, map order, folded |
| `things` | id, kind, title, content (JSON by kind), source (address, file reference, app id), preview asset, text for search, understood (JSON: text inside, what it shows, taken at, place, arrived with) |
| `placements` | thing_id (unique in this version), space_id, section_id, board x y w h, map order |
| `links` | from_thing, to_thing, kind (line on a board, link written in a note) |
| `embeddings` | thing_id, kind (text or picture), model name, vector |
| `arrivals` | what came in, from where, when, status (new, placed, set aside), placed by (person or auto), score, reason |
| `corrections` | thing, where Seoul put it, where the person put it, when |
| `rules` | site or folder, the space its things go to, made from which corrections |
| `pickups` | space_id and the tabs, files and apps that belong to it |
| `tasks` | handed off jobs: request, state, progress, result things |
| `assets` | previews and pasted pictures stored by Seoul |
| `history` | applied data commands with their inverse and origin |

Thing kinds: note, link, tab, image, file, list, app, place, board (a pointer to a nested space), task.

**Board and Map are the same tree.** Root is the space. Level one is its sections. Leaves are things. A nested board is a branch that opens. A thing sits in exactly one section of one space. Board draws the tree at stored positions. Map draws it with dagre using each section's side and order. Moving a leaf to another branch on the Map changes its section. Lines between things are extra links drawn on top, in both views. Counts shown anywhere come from the same query.

**Notes** lists the space's notes and opens one. Any thing can be opened full from any view. Older text and the open pull requests may call this view Page.

**Files are never touched.** A file thing stores a reference and a preview. Seoul reads. It does not write, move, rename or delete on the person's disk. The only writes are its own database, its own assets, its backups and exports the person asks for.

## Commands

Two kinds, one bus.

- **Data commands** change the database. Each has a name, a typed argument object and a handler that returns its inverse. The bus records them in `history` with an origin: `user`, `voice`, `tidy`, `auto`, `task` or `intake`.
- **Actions** change nothing stored: fly to a thing, switch view, open a pick up, start or stop a task. They are not recorded and not undone.

Undo walks back only entries the person caused or accepted (`user`, `voice`, `tidy`). Arrivals and task results coming in from the background never sit in the undo stack. What Seoul did by itself (`auto`) does not sit there either, so Cmd Z never undoes something the person did not see happen. Each `auto` batch is undone from Just in, one at a time or with "Undo all". A batch counts as one undo.

The command bar, every button, every drag and every spoken request call the same commands. A model can only call commands on an allowlist, and the bus enforces it: a call with origin `voice` or `task` for a command not on the list is refused. The allowlist schemas are exported as the tool list.

First data commands: thing.add, thing.edit, thing.move, thing.setAside, section.make, section.rename, section.move, space.make, space.nest, link.make, link.remove, tidy.apply. S15 adds space.rename and S15A adds space.setCover. First actions: view.show, view.flyTo, find, pickup.open, task.start, task.stop.

There is no command that deletes from disk. `thing.setAside` hides a thing and can be undone.

## Just in, Tidy and understanding

This is the brain of the product. PRODUCT.md, "What Seoul does on its own", says what the person gets. This section says how. All of it runs on the device and none of it needs a key.

**1. Arrivals.** They come from the platform (tabs first, later a watched folder, photos and screenshots), from Catch, and from paste and drop.

**2. Understanding.** Each arrival is turned into facts, stored in `things.understood`:

- text: the page's readable text, a file's text, or the text inside a picture
- picture: the page's main picture, a file's first page, or the picture itself, kept as a preview asset
- two vectors: one from its text, and for anything with a picture one from the picture. The picture vector comes from a model that puts pictures and words in the same space, so a photo of a telescope lands near the words "telescope shortlist" and Find can reach photos by typing
- taken at and place, read from a photo's own data when present
- source: site, folder or app, and the things that arrived in the same few minutes

On the Mac, S37 adds what the system gives for free: text inside pictures and what a picture shows, read by Vision. On macOS 27 and later the on-device model also takes a picture as input, so S38 adds a one-line description of each photo. Each of these has a fallback and none is required.

**3. Duplicates.** Plain rules: same normalized address, same file hash, near-identical picture hash. One is kept, the other is set aside, never deleted.

**4. Scoring.** Each arrival gets a score from 0 to 1 for every space, and inside the best space for every section:

- nearest things: of the five nearest existing things by text vector and by picture vector, how many sit in that space and how close they are
- shared facts: the same site or folder as three or more things already there, arrived together with things that went there, a photo taken on the dates or at the place the space is about
- lessons: see Learning below

**5. Three bands.**

- **Sure** (score at or above the auto bar): the arrival is added to that space and section at once, in a batch with origin `auto`.
- **Guess** (between the two bars): it waits in Just in under "Unsorted" with the best space as one button, "Add to Beijing in October".
- **No idea** (below the lower bar): it waits under "Unsorted" with "Pick a space" only.

The bars are numbers in one file, set from the labelled set in `app/test/fixtures/arrivals/`. The auto bar is the lowest score at which at least 97 of 100 automatic adds on the set are right. Never lower it to file more. If the set and real use disagree, grow the set.

**6. New spaces.** Arrivals that fit no space but resemble each other form a group. A group of three or more becomes a new space on its own: `space.make`, the things added, a name, a cover, all in one `auto` batch, marked New until opened. A group of two waits under "Unsorted". Inside a space, "Tidy up" does the same for loose cards and sections, shown as a preview first because it rearranges what the person laid out.

**7. Names.** Without a model: the two or three words the group shares most, in title case. With the Mac's on-device model or the person's key: the model writes the name from the titles only, at most four words. A name is never a sentence and never has a banned word.

**8. A face for everything.** `space.setCover` runs on its own when a space has no cover the person chose. The pick: a real photo before a screenshot, landscape before portrait, at least 800px wide, the sharpest of the last ten. Then a page's picture. Then a cover color. A link's picture is the page's own preview picture. A file's is its first page. A screenshot's title is the largest line of text inside it. A photo's title is its date and place. The person's own choice always wins and is never replaced.

**9. Reasons.** Every automatic add and every guess carries a reason built from facts (shared site, shared words, same day, same folder, looks like these three photos). No invented reasons. "Check each one" shows it.

**10. Learning.** When the person moves or sets aside a thing that Seoul placed, a row goes into `corrections`. From then on that thing counts as a strong example for the space the person chose and against the space Seoul chose. Three corrections for one site or folder make a plain rule: things from there go where the person put them. Rules show in settings and can be removed. Nothing is trained and nothing leaves the device.

**11. Showing the work.** Just in lists every `auto` batch since the person last opened it. Each row has its own Undo. "Undo all" reverses all of them. With "Ask before adding" on, nothing is added by itself: the same trays show as a plan with "Add all to their spaces".

**12. One batch, one undo.** `tidy.apply` runs as one batch whether the origin is `auto` or `tidy`, so one Undo restores everything.

## Voice

1. **The key.** In the Mac app, hold Right Option. In a browser, hold the voice mark in the dock. Space alone is never the key, because it types and it pans the board.
2. **Ears** turn speech into text and show words in the pill as they come. Implementations behind one interface: Moonshine in a Worker, and on the Mac the system's SpeechAnalyzer through the shell with Moonshine as fallback.
3. **Planner** turns the sentence plus a small context into command calls. Context is the selected things, the things on screen (id, kind, title) and the list of spaces, kept under 1,500 tokens. Implementations: a rule matcher for six verbs (add, move, group, name, connect, find) that needs no model, a small hosted model through the person's key, and later the Mac's on-device model, whose context is about 4,000 tokens.
4. Reversible commands run at once. The pill then shows what was heard and what was done, with Undo. If the request is unclear the pill shows choices to pick from. Nothing destructive exists to confirm.
5. What was heard stays visible and can be edited. Typing in the same pill does the same thing.

No always-on listening, no wake word, no spoken reply.

Model names change fast. Use the smallest current tool-calling model from whichever provider the person's key belongs to, and check that provider's model page before wiring one in. On Nov 20, 2026 the cheapest ones cost about $0.10 per million tokens in and $0.50 out.

## Catch

Catch adds what is in front of the person to a space from any Mac app. It lives in the shell. The app only receives a finished request.

1. **The shortcut.** A system-wide hot key, Option Space by default and changeable in settings. Register it with the Carbon hot key API so no accessibility permission is needed just to listen for it. If another app already holds the combination, say so in settings and let the person pick another.
2. **The panel.** A borderless, non-activating panel at the top center of the main screen, above other windows, drawn by a small web view or natively to match `design/reference/catch.png`. It must not take focus away from the app in front, or "what is in front" changes.
3. **What is in front.** Ask in this order and stop at the first answer:
   - Safari, Chrome or Dia in front: the current tab's title and address, by the same AppleScript path as tab reading.
   - Finder in front: the selected files, by AppleScript.
   - Any other app: the document of its front window, by `path of front document` for scriptable apps, then by the accessibility `AXDocument` value of the focused window when the person has allowed accessibility.
   - Nothing found: say "Nothing to add here" and offer a screenshot of the front window. A screenshot needs the screen recording permission, asked for at that moment.
4. **Where it goes.** The heard or typed words plus the list of spaces and sections go through the same Planner as voice. The result is one `thing.add` with origin `voice` when spoken and `user` when typed or picked. A file becomes a reference kept with a security-scoped bookmark. Seoul still never moves, copies or changes the file.
5. **Permissions** are asked for one at a time, at the moment each is first needed, with one plain sentence. Every refusal has a calm state. Catch works for tabs and Finder with the automation permission alone.
6. The panel shows the result with Undo for 6 seconds. Undo calls the normal undo.

Catch is hidden on the `demo` and `web` platforms.

## Handed off

A task is a thing. States: working, waiting, done, stopped. A runner calls a hosted model with a web search tool through the person's key. Results come back as normal things with their sources and land in the space where the task started. Tasks may only add things in their own space. They cannot edit or remove anything. Without a key the part is hidden.

## Security

- A Content Security Policy that allows the app itself and only the model providers the person turned on.
- Pasted and fetched HTML is sanitized before it is stored or shown.
- Keys: in the Mac app they live in the keychain. In a browser they are kept for the session only and never written to the database.
- Text that a task reads from the web is data. It is never treated as instructions, and the task's only power is `thing.add` in its own space.
- Nothing is sent off the device without a key the person added, and a line on screen says what is sent.

## The Mac shell

- Swift, WKWebView, a custom scheme handler serving the built app, a message bridge with replies (`WKScriptMessageHandlerWithReply`).
- Tabs: AppleScript for Safari, Chrome and Dia. Needs the `com.apple.security.automation.apple-events` entitlement under Hardened Runtime and a usage description string. The macOS 27.3 beta adds an ask-every-time option and an indicator while one app controls another, so every read must handle "not allowed right now" calmly. Firefox needs an extension and is out for now.
- Apps: NSWorkspace lists and opens apps, documents and addresses. It can launch apps. It cannot restore their windows, and the interface must not claim it does.
- Files: folders the person picks, kept with security-scoped bookmarks. No Full Disk Access.
- Photos and screenshots: the system photo picker and the folder where screenshots land. Text in screenshots is read with the Vision framework.
- Speech and models: SpeechAnalyzer and the Foundation Models framework, each with a fallback when the Mac has no Apple Intelligence.
- Catch: a Carbon hot key, a non-activating panel, the front app from NSWorkspace, and the readers listed under Catch.
- Distribution: Developer ID, Hardened Runtime, notarized.
- Cloud Mac machines may lack Apple Intelligence, a microphone and a photo library. Those parts are tested by the owner on a real Mac. The plan marks them.

## Testing

- Logic: Vitest. Every data command has a test that applies it and its inverse and finds the database unchanged.
- Store: the conformance suite on every engine.
- Screens: Playwright opens each screen on `demo` at 1440 by 900 and 375 by 812, light and dark, saves screenshots to `artifacts/screens/`, and `npm run screens:diff` compares the 1440 light ones with `design/reference/` using pixelmatch at threshold 0.1. More than 3% of pixels differing fails.
- Speed: a script loads 2,000 and 5,000 cards and prints median and worst frame times. Build machines have no real graphics card, so the automatic gate is relative: session S00 records a baseline on the build machine, and later the script fails if the median frame at 2,000 cards is more than 50% slower than that baseline. The real budgets in DESIGN.md are measured by the owner on a Mac and recorded in `docs/STATE.md`.
- Rules as scripts inside `npm run check`: no raw color, radius or shadow values in components, no banned interface words, no file over 300 lines.
- Glass: the pills and the dock use a backdrop blur. Keep it to five such surfaces on screen. Screenshots for the diff are taken with the blur on. If a browser in CI renders it differently enough to fail the diff, report the number and ask. Do not remove the blur to pass.

## Folder layout

```
app/                the React app
  src/core/         things, spaces, commands, history, store
  src/platform/     demo, web, mac bridge client
  src/chrome/       the top pills and the dock
  src/views/        home, board, map, notes, justin
  src/cards/        one component per thing kind
  src/voice/        ears, planner, pill
  src/tidy/         understanding, duplicates, scoring, the bars, new spaces, covers, lessons
shell-mac/          the Swift host, with Catch
design/             tokens and reference screens
docs/               these files
```
