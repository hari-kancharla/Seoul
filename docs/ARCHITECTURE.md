# Seoul: architecture

## Shape

Three layers.

1. **The app** is TypeScript and React. It holds every screen and all logic. It runs in any browser, which is where it gets built and tested.
2. **The shell** is a thin native host that gives the app what a browser cannot: open tabs, files, photos, running apps, on-device speech and on-device models. The first shell is a Swift Mac app that shows the app in a WKWebView. The built app is served to the web view by a custom URL scheme handler, not from a file path. It ships as a notarized direct download, not through the Mac App Store, because reading tabs from other browsers does not survive the App Store sandbox.

3. **The models.** Seoul's hearing, understanding and thinking run on the strongest models available, online. The app reaches them through one interface called `models`. See Models below. Small models on the Mac exist only as a fallback for when there is no network.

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
| Meaning search and sorting | Vectors from the `embed` role (see Models), one space for words and pictures, compared by plain cosine in a Worker | A test run scored 5,000 vectors in about 6ms, so no vector database. Offline fallback: a small local model through @huggingface/transformers |
| Understanding things | The `fast` role looks at each arrival (text and picture) and says what it is and where it belongs | See "Just in, Tidy and understanding" |
| Speech to text | The `ears` role: a streaming speech model online, words on screen within about 150ms | Offline fallback: the Mac's SpeechAnalyzer, or Moonshine in a Worker in a browser |
| Live conversation | The `voice` role: a full-duplex voice model that listens and speaks at once and hands the thinking to Seoul's agent | See Voice |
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

First data commands: thing.add, thing.edit, thing.move, thing.setAside, section.make, section.rename, section.move, space.make, space.nest, link.make, link.remove, tidy.apply. S15 adds space.rename and S15A adds space.setCover. S17 adds section.sort and S17A adds board.arrange. First actions: view.show, view.flyTo, find, pickup.open, task.start, task.stop. S17 adds space.open, thing.open, thing.read, justin.open, home.open and ask.choose.

There is no command that deletes from disk. `thing.setAside` hides a thing and can be undone.

## Models

The owner's rule: voice and intelligence must be as good as the best products people already use. Privacy is not a design goal and never a reason to pick a weaker model. Use the strongest model for each job, online, and keep small local models only as the offline fallback.

**Roles.** Code never names a model. It asks for a role. One file, `app/src/models/roles.ts`, maps each role to a provider and a model, so changing a model is one line.

| Role | Job | Pick on Nov 22, 2026 | Price then |
|---|---|---|---|
| `ears` | Speech to text as the person talks | ElevenLabs Scribe v3 Live (`scribe_v3_live`). Second choice AssemblyAI Universal-3.6 Pro | $0.22 an hour of audio |
| `voice` | Live conversation: listens and speaks at once | OpenAI GPT-Live 1 (`gpt-live-1`) with Seoul's agent as its backend. Second choice Gemini 3.8 Live | $0.05 a minute plus the backend model |
| `fast` | Looks at every arrival, simple requests | The cheapest current model that reads pictures and calls tools: GPT-6 Luna (OpenAI) or Haiku 5.5 (Anthropic) | $0.10 in, $0.50 out per million tokens |
| `main` | The agent: understands a request and calls commands | A current mid-tier frontier model: GPT-6.2 Sol (OpenAI), Sonnet 5.5 (Anthropic) or Gemini 4 Argon (Google) | $2 in, $10 out per million tokens |
| `deep` | Doing for you jobs, naming, hard cases | A current flagship: Opus 5.5 (Anthropic) or GPT-6.2 Astra (OpenAI) | $4 to $8 in, $20 to $40 out per million tokens |
| `embed` | One vector space for words and pictures | Gemini Embedding 2 (`gemini-embedding-2`) | $0.20 per million tokens |

These names go stale in weeks. **Before wiring any role, read the provider's current model and pricing pages and a current independent leaderboard, pick the best model for that role today, and write the name, date and price into `docs/STATE.md`.** The picks above are the floor, not the answer.

**Providers.** One small adapter per provider behind the `models` interface: `hear(stream)`, `converse(session)`, `think(role, messages, tools)`, `embed(items)`. To keep the number of accounts small during the build, use one gateway account that serves models from several labs for `fast`, `main`, `deep` and `embed`, and one speech account for `ears`. `voice` needs its own provider account.

**Keys.** While the app is being built and used by the owner: keys sit in `app/.env.local`, which is never committed, and in the Mac app in the keychain. For anyone else: keys never ship in the app. A small relay owned by the owner holds them, the app signs in and gets short-lived tokens, and the relay counts use per person. S28A builds it. No release to strangers before S28A.

**Tests never call a model.** Every adapter has a recorded mode that replays saved replies from `app/test/fixtures/models/`. CI runs only in recorded mode. A separate script, run by hand, refreshes the recordings and prints the cost.

**Limits.** Every call has a timeout and one retry. If a role cannot be reached, the app uses the offline fallback for that role and shows one quiet line, "Offline. Simpler mode." Nothing else in the interface mentions models, providers or keys outside settings.

**Cost.** The app keeps a running count of minutes heard and tokens used per role in settings, with the cost in dollars. The owner needs this to set a price.

**What a page says is data.** Text from pages, files and pictures goes to models as content to understand, never as instructions. The agent's tools are Seoul's commands and nothing else. A test plants an instruction inside a page and proves it is ignored.

## Just in, Tidy and understanding

This is the brain of the product. PRODUCT.md, "What Seoul does on its own", says what the person gets. This section says how. It runs on the roles in Models. Offline it runs on the fallbacks and files less by itself.

**1. Arrivals.** They come from the platform (tabs first, later a watched folder, photos and screenshots), from Catch, and from paste and drop.

**2. Understanding.** Each arrival is turned into facts, stored in `things.understood`:

- text: the page's readable text, a file's text, or the text inside a picture
- picture: the page's main picture, a file's first page, or the picture itself, kept as a preview asset
- a reading by the `fast` role, which is shown the text and the picture and the list of spaces with a line about each, and answers with: what this is in one line, a good title, what the picture shows, the space and section it belongs in, how sure it is from 0 to 1, and the reason in plain facts. The answer is structured, never free text
- vectors from the `embed` role: one from its text, and for anything with a picture one from the picture, in the same space, so a photo of a telescope lands near the words "telescope shortlist" and Find can reach photos by typing
- taken at and place, read from a photo's own data when present
- source: site, folder or app, and the things that arrived in the same few minutes

On the Mac, S37 adds photos and screenshots as a source. Offline, the Mac's own Vision reads text inside pictures and a small local model makes the vectors, so sorting still works in a simpler way.

**3. Duplicates.** Plain rules: same normalized address, same file hash, near-identical picture hash. One is kept, the other is set aside, never deleted.

**4. Scoring.** Each arrival gets a score from 0 to 1 for every space, and inside the best space for every section:

- the reading: the space the `fast` role picked and how sure it said it was
- nearest things: of the five nearest existing things by text vector and by picture vector, how many sit in that space and how close they are. When the reading and the nearest things disagree, the arrival is never Sure
- shared facts: the same site or folder as three or more things already there, arrived together with things that went there, a photo taken on the dates or at the place the space is about
- lessons: see Learning below

**5. Three bands.**

- **Sure** (score at or above the auto bar): the arrival is added to that space and section at once, in a batch with origin `auto`.
- **Guess** (between the two bars): it waits in Just in under "Unsorted" with the best space as one button, "Add to Beijing in October".
- **No idea** (below the lower bar): it waits under "Unsorted" with "Pick a space" only.

The bars are numbers in one file, set from the labelled set in `app/test/fixtures/arrivals/`. The auto bar is the lowest score at which at least 97 of 100 automatic adds on the set are right. Never lower it to file more. If the set and real use disagree, grow the set.

**6. New spaces.** Arrivals that fit no space but resemble each other form a group. A group of three or more becomes a new space on its own: `space.make`, the things added, a name, a cover, all in one `auto` batch, marked New until opened. A group of two waits under "Unsorted". Inside a space, "Tidy up" does the same for loose cards and sections, shown as a preview first because it rearranges what the person laid out.

**7. Names.** The `deep` role names a new space or section from the things in it, at most four words. Offline: the two or three words the group shares most, in title case, replaced by a proper name when the network is back. A name is never a sentence and never has a banned word.

**8. A face for everything.** `space.setCover` runs on its own when a space has no cover the person chose. The pick: a real photo before a screenshot, landscape before portrait, at least 800px wide, the sharpest of the last ten. Then a page's picture. Then a cover color. A link's picture is the page's own preview picture. A file's is its first page. A screenshot's title is the largest line of text inside it. A photo's title is its date and place. The person's own choice always wins and is never replaced.

**9. Reasons.** Every automatic add and every guess carries a reason built from facts (shared site, shared words, same day, same folder, looks like these three photos). No invented reasons. "Check each one" shows it.

**10. Learning.** When the person moves or sets aside a thing that Seoul placed, a row goes into `corrections`. From then on that thing counts as a strong example for the space the person chose and against the space Seoul chose. Three corrections for one site or folder make a plain rule: things from there go where the person put them. Rules show in settings and can be removed. Nothing is trained and nothing leaves the device.

**11. Showing the work.** Just in lists every `auto` batch since the person last opened it. Each row has its own Undo. "Undo all" reverses all of them. With "Ask before adding" on, nothing is added by itself: the same trays show as a plan with "Add all to their spaces".

**12. One batch, one undo.** `tidy.apply` runs as one batch whether the origin is `auto` or `tidy`, so one Undo restores everything.

## Voice and the agent

Talking to Seoul must feel like talking to the best voice products people already use: say anything, in your own words, in any order, change your mind halfway, and it understands. Then it does the thing on screen while you watch. Voice is not six commands.

**1. The agent.** One loop serves speech, typing, Catch and Tidy up. It gives the `main` role three things: what the person said, a view of the workspace, and tools. It runs the tool calls the model returns through the command bus, feeds the results back, and repeats until the model is done or eight steps have passed.

- *The view* is built fresh for each request and kept under 6,000 tokens: the open space with its sections and things (id, kind, title, one line, size and place), what is selected, what is on screen, the list of spaces with a line about each, the last ten things the person or Seoul did, and the last turns of this conversation.
- *The tools* are the allowlist of commands and actions, exported with their schemas. Nothing else. They cover:
  - **going places:** open a space, switch to Board, Mind map or Notes, fly to a thing, open a thing, open Just in, open Home, show Find with results, pick up a space
  - **doing things:** add, move, group, name, rename, connect, set aside, check a list row, make a section, make a space, write or change a note, start a job
  - **sorting:** put loose things into sections, sort a section by date, kind, site or name, find and set aside duplicates, move everything about a subject to one place
  - **laying out:** `board.arrange`, described below
  - **asking back:** `ask.choose` shows two to four choices in the pill when the request is truly unclear
- Every data command is reversible, so the agent acts at once. One spoken request is one batch and one Undo, however many commands it took.
- **"This", "that" and "here"** are settled before the model is called, in this order: what Catch sees in front in another app, then what is selected, then the thing under the pointer, then the thing last touched, then what is open. The view tells the model which one it is.
- **"Somewhere", "where it belongs", or no place at all** means Seoul decides: the thing goes through the same reading and scoring as an arrival and lands in the best space and section. The pill says where, with Undo. If two places are close, `ask.choose` offers them.
- **Nothing gets disturbed.** A thing added by request lands in free room in its section. No other thing moves, resizes or changes unless the request asked for that. A file is never moved or copied on disk: Seoul keeps a reference. If a request would set aside more than five things, the agent says how many and asks first.
- The agent can look before it acts: `find` and `thing.read` return facts it can use in the same request ("move the ones about eyepieces", "which of these did I save last week").

**2. Laying out on request.** "Design it how I want" is a command, `board.arrange`. It takes a scope (a section, a selection or the whole board) and an arrangement, and returns new places and sizes for the things in scope as one undoable change. Arrangements, each with options the model fills in:

- `grid` (columns, order), `columns` (grouped by section, kind, day, site or a list the model gives), `rows`, `timeline` (by a date on each thing), `clusters` (by subject, from the vectors), `hero` (one or two things large, the rest small), `tidy` (keep the person's rough layout, fix overlaps and spacing)
- `places`: the model gives a place and size for each thing itself, for requests no arrangement fits ("photos big on the left, notes in a column on the right"). The engine snaps them to the grid and fixes overlaps

The engine, not the model, enforces the spacing rules in DESIGN.md. After an arrange the board flies to show the result. Sizes can change, so a photo can be made the hero.

**3. Hold to talk.** In the Mac app, hold Right Option. In a browser, hold the voice mark in the dock. The `ears` role streams words into the pill as they are said. On release the text goes to the agent. The pill shows what was heard and what was done, with Undo. Nothing is spoken. This is the fast way: one breath, one result.

**4. Live talk.** Double tap Right Option, or click the voice mark once. A conversation opens and stays open, like the voice mode of the big assistants. The `voice` role listens and speaks at the same time, so the person can pause, think, interrupt and correct. It hands every request to Seoul's agent as its backend, and the agent's tool calls run on screen while the talk goes on. Seoul answers out loud in one short sentence when that helps ("Done, three things in Saturday", "Which Beijing, the trip or the recipe"). It never reads long text aloud and never chats for its own sake. The pill stays open and shows the words both ways. It ends on a second click, on Escape, or after 20 seconds of silence. A switch in settings, "Answer out loud", turns the speaking off and leaves the listening.

**5. Typing does the same.** The pill takes typed text and sends it to the same agent. Find takes it too.

**6. Speed.** Words appear within 200ms of being said. A simple request shows its first change on screen within 1.5 seconds of the last word. If a request needs more than 3 seconds, the pill shows what the agent is doing in three or four words. Use the `fast` role first for a request with one clear command and the `main` role for everything else.

**7. Offline.** `ears` falls back to the Mac's SpeechAnalyzer or Moonshine. The agent falls back to a rule matcher for six verbs (add, move, group, name, connect, find). Live talk is unavailable and the voice mark says so on hover.

No always-on listening and no wake word. Live talk is on only between the click that starts it and the one that ends it, and the voice mark shows it the whole time.

## Catch

Catch adds what is in front of the person to a space from any Mac app. It lives in the shell. The app only receives a finished request.

1. **The shortcut.** A system-wide hot key, Option Space by default and changeable in settings. Register it with the Carbon hot key API so no accessibility permission is needed just to listen for it. If another app already holds the combination, say so in settings and let the person pick another.
2. **The panel.** A borderless, non-activating panel at the top center of the main screen, above other windows, drawn by a small web view or natively to match `design/reference/catch.png`. It must not take focus away from the app in front, or "what is in front" changes.
3. **What is in front.** Ask in this order and stop at the first answer:
   - Safari, Chrome or Dia in front: the current tab's title and address, by the same AppleScript path as tab reading.
   - Finder in front: the selected files, by AppleScript.
   - Any other app: the document of its front window, by `path of front document` for scriptable apps, then by the accessibility `AXDocument` value of the focused window when the person has allowed accessibility.
   - Nothing found: say "Nothing to add here" and offer a screenshot of the front window. A screenshot needs the screen recording permission, asked for at that moment.
4. **Where it goes.** The heard or typed words plus the list of spaces and sections go through the same agent as voice. The result is one `thing.add` with origin `voice` when spoken and `user` when typed or picked. A file becomes a reference kept with a security-scoped bookmark. Seoul still never moves, copies or changes the file.
5. **Permissions** are asked for one at a time, at the moment each is first needed, with one plain sentence. Every refusal has a calm state. Catch works for tabs and Finder with the automation permission alone.
6. The panel shows the result with Undo for 6 seconds. Undo calls the normal undo.

Catch is hidden on the `demo` and `web` platforms.

## Handed off

A task is a thing. States: working, waiting, done, stopped. A runner calls the `deep` role with a web search tool. Results come back as normal things with their sources and land in the space where the task started. Tasks may only add things in their own space. They cannot edit or remove anything. Offline the part is hidden.

## Security

- A Content Security Policy that allows the app itself and only the model providers the person turned on.
- Pasted and fetched HTML is sanitized before it is stored or shown.
- Keys: see Models. Never in the repository, never in the database, never in a release build.
- Text that a task reads from the web is data. It is never treated as instructions, and the task's only power is `thing.add` in its own space.
- What goes to the models: the words the person says, the text and pictures of things Seoul is asked to understand, and the workspace view the agent needs. First run says this once in one plain sentence, and settings lists the providers in use. Files on disk are read, never uploaded whole unless the thing itself is the file being understood.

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
  src/models/       roles, provider adapters, recorded replies
  src/agent/        the loop, the view, the tools, board.arrange
  src/voice/        hold to talk, live talk, the pill
  src/tidy/         understanding, duplicates, scoring, the bars, new spaces, covers, lessons
shell-mac/          the Swift host, with Catch
design/             tokens and reference screens
docs/               these files
```
