# Seoul: rules for the coding agent

Read this whole file before writing code. The most important rules come first.

## Never

1. Never write code that deletes, moves, renames or edits a file on the user's disk. Seoul only reads user files. Its own database, assets, backups and exports the user asked for are the only writes.
2. Never change stored data outside the command bus. Every data change is a command with an inverse.
3. Never put a color, radius, shadow or font size in a component. Use the tokens from `design/tokens.css`.
4. Never invent a look. The pictures in `design/reference/` and the rules in `docs/DESIGN.md` are the design. If a screen has no reference, build it from the existing cards and tokens and say so.
5. Never edit a reference picture, a test fixture or a pass threshold to make a check pass.
6. Never add a dependency that is not in `docs/ARCHITECTURE.md` without asking first.
7. Never add a sidebar, colored lines or dots, anything that looks like a transit map or a to-do app, sticky notes, chat bubbles, gradient backgrounds, glass or blur on content, a microphone icon, monospace text, uppercase labels, emoji, sparkle icons, stat tiles, dashed rules, rotated or scattered cards. The full list is under Never in `docs/DESIGN.md`.
8. Never write these words in the interface: AI, smart, magic, assistant, copilot, second brain, supercharge, welcome back. No em dashes and no semicolons in interface text.
9. Never add analytics, tracking or remote logging. Besides model providers, the only server Seoul talks to is the relay in `docs/ARCHITECTURE.md`.
10. Never name a model in code. Ask for a role from `app/src/models/roles.ts`. Never pick a weaker model for privacy or thrift without asking. Never put a key in the repository, the database or a release build. Never call a live model from a test: tests replay recorded replies.
11. Never put an assistant, model or tool name in a commit author, co-author line, commit message, code comment, file name or folder name. Commits are authored by the repository owner only. The `.devin` and `.agents` folders are configuration and are fine.
12. Never edit `README_START_HERE.md`, `PROMPTS.md`, `docs/PRODUCT.md`, `docs/DESIGN.md`, `docs/ARCHITECTURE.md`, `docs/BUILD_PLAN.md` or anything in `design/`. They belong to the owner. If one looks wrong, say what and why, and stop.

## Always

1. Start by reading `docs/STATE.md`, then the session in `docs/BUILD_PLAN.md`, then the parts of `docs/PRODUCT.md`, `docs/DESIGN.md` and `docs/ARCHITECTURE.md` it touches.
2. Build one session at a time and only what it lists. If the plan or a doc looks wrong, stop and ask. Do not guess and do not widen the scope.
3. Read the current docs of a library before using it. The table below has the links. Several of these had major releases in the last months. The same goes for models: before wiring a role, read the provider's current model and pricing pages and a current leaderboard, pick the best model for that role today, and record the name, date and price in `docs/STATE.md`.
4. Every screen works on the `demo` and `web` platforms. A feature the platform lacks is hidden, not broken.
5. Write the test with the feature. Fixtures that measure quality are written before the code.
6. Open a draft pull request early. Mark it ready only after `npm run check` and `npm run screens:diff` pass and the proof below is attached.
7. End every session by updating `docs/STATE.md`. Add your own lines and leave other sessions' lines alone.
8. Everything moves. A change of state with no motion from the Motion section of `docs/DESIGN.md`, a jump or a flash is a bug. Show it moving in your recording.
9. Other sessions may be running beside yours. If main moved while you worked, update your branch from main, resolve conflicts without dropping either side, run `npm install` again if a lockfile was involved, and rerun the checks.

## Setup

Node 24. `npm ci` in `app/`. Scripts appear as the plan builds them. A script that does not exist yet is not an error before its session.

The app builds and tests on Linux or macOS. Sessions S07, S23 to S28, S27A, S36 and S37 build the Swift shell and need macOS with the Xcode command line tools. If you are on Linux for one of those, stop and tell the owner.

| Command | What it does | From session |
|---|---|---|
| `npm run dev` | Start the app on the demo platform | S01 |
| `npm run check` | Format, lint, types, unit tests, the three rule scripts | S01 |
| `npm run screens` | Save screenshots of every screen to `artifacts/screens/` | S02 |
| `npm run screens:diff` | Compare with `design/reference/`, fail over 3% | S02 |
| `npm run seed:demo` | Rebuild the Night sky sample | S06 |
| `npm run check:speed` | Fill a board with 2,000 and 5,000 cards and print frame times | S08 |

## Libraries and their docs

| Library | Docs |
|---|---|
| React Flow 13 (@xyflow/react) | https://reactflow.dev and https://xyflow.com/blog/react-flow-13-major-release |
| TipTap 3 | https://tiptap.dev/docs |
| SQLite wasm | https://sqlite.org/wasm/doc/trunk/index.md |
| transformers.js | https://huggingface.co/docs/transformers.js/index |
| Vitest | https://vitest.dev |
| Tailwind 4, Motion, Zustand 5, Playwright, Biome, dagre | Follow the homepage link on each package's npm page |

## Proof at the end of a session

In a session that comes before a script exists, such as the spikes, show exactly what that session's Pass line asks for in place of the script output.

1. The last lines of `npm run check` and, when a screen was touched, of `npm run screens:diff`.
2. Screenshots at 1440 by 900 and 375 by 812, light and dark, of every screen touched, in `artifacts/screens/`.
3. For a screen with a reference picture: yours beside the reference, the diff percentage, and any difference you want approved.
4. A short recording of the main flow.
5. What changed in `docs/STATE.md`.

## Code style

TypeScript strict. No semicolons. Named exports. One component per file. Views read from stores and call commands. No component talks to the store engine or to the platform directly. Files stay under 300 lines.

## Where things are

`app/src/core` things, spaces, commands, history, store. `app/src/platform` demo, web and the Mac bridge client. `app/src/chrome` the top pills and the dock. `app/src/views` the screens. `app/src/cards` one component per thing kind. `app/src/models` roles, provider adapters, recorded replies. `app/src/agent` the loop, the view, the tools, board.arrange. `app/src/voice` hold to talk, live talk, the pill. `app/src/tidy` understanding, duplicates, scoring, new spaces, covers, lessons. `shell-mac` the Swift host. `design` tokens and reference screens. `docs` the product, design, architecture, plan and state.

## The five laws of the product

1. Seoul never deletes, moves or renames a user's file.
2. Seoul acts on its own only inside Seoul, only when it is sure, and in the open: every automatic add, name, group or new space is listed in Just in and undone with one Undo. Not sure means it asks. Never loosen the bar for "sure" to make more things file themselves.
3. Watching tabs, folders or screenshots is chosen per source, and a screen lists what is watched.
4. Seoul uses the strongest models available, online. Privacy is not a reason to pick a weaker one.
5. No chat window and no persona. Seoul answers by doing the thing on screen. In live talk it may say one short sentence. When unclear, it offers choices.
