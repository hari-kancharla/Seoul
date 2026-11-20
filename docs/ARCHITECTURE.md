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
| Map layout | @dagrejs/dagre | Lay out each side of the tree, then draw our own lines |
| Editor | TipTap 3 core (MIT) with @tiptap/markdown | Markdown support is marked beta. The wikilink is a custom inline node |
| Storage | SQLite behind a `Store` interface | See Storage |
| Text search | SQLite FTS5 | |
| Meaning search and sorting | 384-number embeddings from a small local model through @huggingface/transformers, compared by plain cosine in a Worker | A test run scored 5,000 vectors in about 6ms, so no vector database |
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
| `spaces` | id, parent_id, name, line color, cover thing |
| `sections` | id, space_id, name, line color, board rectangle, map side, map order, folded |
| `things` | id, kind, title, content (JSON by kind), source (address, file reference, app id), preview asset, text for search |
| `placements` | thing_id (unique in this version), space_id, section_id, board x y w h, map order |
| `links` | from_thing, to_thing, kind (line on a board, link written in a note) |
| `embeddings` | thing_id, model name, vector |
| `arrivals` | what came in, from where, when, status (new, placed, set aside) |
| `pickups` | space_id and the tabs, files and apps that belong to it |
| `tasks` | handed off jobs: request, state, progress, result things |
| `assets` | previews and pasted pictures stored by Seoul |
| `history` | applied data commands with their inverse and origin |

Thing kinds: note, link, tab, image, file, list, app, place, board (a pointer to a nested space), task.

**Board and Map are the same tree.** Root is the space. Level one is its sections. Leaves are things. A nested board is a branch that opens. A thing sits in exactly one section of one space. Board draws the tree at stored positions. Map draws it with dagre using each section's side and order. Moving a leaf to another branch on the Map changes its section. Lines between things are extra links drawn on top, in both views. Counts shown anywhere come from the same query.

**Page** lists the space's notes and opens one. Any thing can be opened full from any view.

**Files are never touched.** A file thing stores a reference and a preview. Seoul reads. It does not write, move, rename or delete on the person's disk. The only writes are its own database, its own assets, its backups and exports the person asks for.

## Commands

Two kinds, one bus.

- **Data commands** change the database. Each has a name, a typed argument object and a handler that returns its inverse. The bus records them in `history` with an origin: `user`, `voice`, `tidy`, `task` or `intake`.
- **Actions** change nothing stored: fly to a thing, switch view, open a pick up, start or stop a task. They are not recorded and not undone.

Undo walks back only entries the person caused or accepted (`user`, `voice`, `tidy`). Arrivals and task results coming in from the background never sit in the undo stack. A batch counts as one undo.

The command bar, every button, every drag and every spoken request call the same commands. A model can only call commands on an allowlist, and the bus enforces it: a call with origin `voice` or `task` for a command not on the list is refused. The allowlist schemas are exported as the tool list.

First data commands: thing.add, thing.edit, thing.move, thing.setAside, section.make, section.rename, section.move, space.make, space.nest, link.make, link.remove, tidy.apply. First actions: view.show, view.flyTo, find, pickup.open, task.start, task.stop.

There is no command that deletes from disk. `thing.setAside` hides a thing and can be undone.

## Just in and Tidy

1. Arrivals come from the platform (tabs first, later a watched folder and screenshots) and from paste and drop.
2. Each arrival gets a preview, extracted text and an embedding.
3. Duplicates are found by plain rules: same normalized address, same file hash, near-identical picture hash. One is kept, the other is set aside, never deleted.
4. Each arrival looks up its nearest existing things. If most of the five nearest sit in one space and are close enough, that space is proposed. Arrivals that match nothing but resemble each other are proposed as a new space.
5. Every proposal carries a reason built from facts (shared site, shared words, same day, same folder). No invented reasons. If nothing clears the bar, the arrival goes under "Not sure".
6. A model is optional. Without one, new spaces are named from their most common words. With one, the model only writes names and one-line reasons.
7. `tidy.apply` runs as one batch, so one Undo restores everything.

## Voice

1. **The key.** In the Mac app, hold Right Option. In a browser, hold the ring on screen. Space is never the key, because it types and it pans the board.
2. **Ears** turn speech into text and show words in the pill as they come. Implementations behind one interface: Moonshine in a Worker, and on the Mac the system's SpeechAnalyzer through the shell with Moonshine as fallback.
3. **Planner** turns the sentence plus a small context into command calls. Context is the selected things, the things on screen (id, kind, title) and the list of spaces, kept under 1,500 tokens. Implementations: a rule matcher for six verbs (add, move, group, name, connect, find) that needs no model, a small hosted model through the person's key, and later the Mac's on-device model, whose context is about 4,000 tokens.
4. Reversible commands run at once. The pill then shows what was heard and what was done, with Undo. If the request is unclear the pill shows choices to pick from. Nothing destructive exists to confirm.
5. What was heard stays visible and can be edited. Typing in the same pill does the same thing.

No always-on listening, no wake word, no spoken reply.

Model names change fast. Use the smallest current tool-calling model from whichever provider the person's key belongs to, and check that provider's model page before wiring one in. On Nov 20, 2026 the cheapest ones cost about $0.10 per million tokens in and $0.50 out.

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
- Distribution: Developer ID, Hardened Runtime, notarized.
- Cloud Mac machines may lack Apple Intelligence, a microphone and a photo library. Those parts are tested by the owner on a real Mac. The plan marks them.

## Testing

- Logic: Vitest. Every data command has a test that applies it and its inverse and finds the database unchanged.
- Store: the conformance suite on every engine.
- Screens: Playwright opens each screen on `demo` at 1440 by 900 and 375 by 812, light and dark, saves screenshots to `artifacts/screens/`, and `npm run screens:diff` compares the 1440 light ones with `design/reference/` using pixelmatch at threshold 0.1. More than 3% of pixels differing fails.
- Speed: a script loads 2,000 and 5,000 cards and prints median and worst frame times. Build machines have no real graphics card, so the automatic gate is relative: session S00 records a baseline on the build machine, and later the script fails if the median frame at 2,000 cards is more than 50% slower than that baseline. The real budgets in DESIGN.md are measured by the owner on a Mac and recorded in `docs/STATE.md`.
- Rules as scripts inside `npm run check`: no raw color, radius or shadow values in components, no banned interface words, no file over 300 lines.

## Folder layout

```
app/                the React app
  src/core/         things, spaces, commands, history, store
  src/platform/     demo, web, mac bridge client
  src/views/        home, board, map, page, justin
  src/cards/        one component per thing kind
  src/voice/        ears, planner, pill
  src/tidy/         duplicates, matching, proposals
shell-mac/          the Swift host
design/             tokens and reference screens
docs/               these files
```
