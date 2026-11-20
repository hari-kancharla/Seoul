# Seoul: product definition

Version of Nov 20, 2026, after two independent reviews. This file is the source of truth for what Seoul is. If code and this file disagree, stop and ask.

## One sentence

Seoul is a workspace station for your computer. It collects what you are working with (tabs, links, files, photos, notes), sorts it into spaces by itself, and gives you one place to see it, work on it, pick it back up and talk to it.

What a happy user tells a friend: "I opened it, said yes once, and my forty tabs were three tidy boards. Now I close everything at night and pick it all back up in the morning."

## Who it is for

Normal people first. Someone planning a trip, a hobby, a move, a course, a side project. They will not build a system, learn a query language or install plugins. The first people to reach are heavy tab users, the ones with fifty tabs open across four projects. Coders are welcome and get the same product.

## What leads

Two things lead because no other product joins them:

1. **Just in with Tidy.** Open tabs, files and photos arrive by themselves. Seoul proposes where each one goes, sets duplicates aside, and one accept puts everything away. One Undo takes it back.
2. **Pick up.** A space remembers the tabs, files and apps that belong to it. Close them all. One button brings them back.

Everything else makes that worth living in: a Board to work on, a Map to see the shape, Pages to write, a ring to talk to, and jobs you can hand off.

## The spine

Seoul has eight parts. They are one product because they sit on four ideas.

1. **Thing.** Every tab, link, file, photo, note, list and app is a Thing. A Thing always has a visual card. In version one a Thing lives in exactly one space and one section.
2. **Space.** A Space holds Things, sections and other Spaces. Spaces nest.
3. **View.** A Space has three views of the same Things: Board, Map and Page. Counts and names are identical in all three. Nothing is copied.
4. **Command.** Every change is a named command with an undo. Clicking, typing in the command bar and speaking run the same commands.

| Part | What the person sees | Name in the interface |
|---|---|---|
| Dashboard | Pick up where you left off, what came in, what you handed off, your spaces | Home |
| Whiteboard | Free canvas of cards, sections and lines | Board |
| Mind map | The same space laid out by itself as a map | Map |
| Linked notes | The space's notes in a list, one open, with links between things | Page |
| Intake | New tabs, files and photos arriving by themselves | Just in |
| Sorting and cleaning | A proposal for where each new thing goes, duplicates set aside, one accept | Tidy |
| Voice | Hold a key, say what you want, watch it happen | the ring |
| Delegation | Bigger jobs that run in the background and land as cards | Handed off |

## What exists already (checked Nov 20, 2026)

Be honest about this. None of the parts is new alone.

- **Heptabase** has whiteboards, backlinks and mind maps, an agent that edits whiteboards and organizes its inbox, and voice note recording. It does not read tabs, does not reopen a working set, and cannot be operated by voice. $8.99 a month, no free plan. It is the bar for the working surface.
- **Fabric** has a canvas, voice memos, scheduled agents and search that needs no filing. It has no live tabs and no mind map.
- **Dia** groups and names tabs and remembers. No files, photos or boards.
- **The Wall** is "a whiteboard you talk to". It is in early access, not live, and built on sticky notes. So voice on a board is not a claim Seoul can own. Voice is a control here, not the pitch.
- Google and Apple put voice into text notes. Miro, Meta and the big assistant apps shipped whiteboards or spaces of their own.
- For card looks the bar is mymind.

What nobody found does: take in tabs, files, photos and notes together, show them as boards and a live map, and bring a whole working set back.

## Why it could fail (do not hide these)

1. **Breadth.** Eight parts from one person. Muse's own retrospective blames drifting toward an everything app. The answer is the release order below. The first release must stand alone.
2. **The platforms.** Each assistant and browser covers a slice. Seoul wins only by joining the slices and by looking and feeling better.
3. **Trust.** One wrong move or one lost file ends it. In a 2026 study of agents harming files, about four in ten incidents were deletions.
4. **No channel.** Pretty personal canvases (Muse, Kosmik) died from lack of growth, not lack of polish. Put a build in front of strangers at release one.
5. **Privacy.** Tools that watch tabs and files get rejected unless they are off by default, local and obvious about it.

## The five laws

These override every feature request.

1. Seoul never deletes, moves or renames a file on the person's disk. It keeps a reference and its own preview.
2. Tidy proposes. The person accepts. One accept is one undo.
3. Watching is chosen per source (tabs, one folder, screenshots) and a screen always lists what is watched. First run asks one question for one source.
4. Everything stays on the device unless the person adds a key. When something leaves the device, the screen says what and where.
5. No chat window, no spoken replies, no persona. Seoul acts and shows the result. When a request is unclear it shows choices to pick from.

## First run

No setup screens. One card asks to look at open tabs. One system permission. Within a minute the person sees their own tabs sorted into a few spaces as a proposal, accepts, and lands on a full board. If they say no, they get the sample space and can add things by paste and drop.

## Release order

All eight parts get built. The order puts first what only Seoul does.

- **Release 1:** Board, Just in with Tidy, Home, Pick up, Find, undo everywhere, six voice commands each with a typed twin, export to plain files. On the Mac with real tabs, plus a web demo.
- **Release 2:** Map, Page with links between things.
- **Release 3:** Handed off, a watched folder, photos and screenshots, the Mac's own speech and on-device model.

Not planned yet: sharing, sync between devices, iPhone and iPad apps, a Windows shell, plugins, a browser engine, always-on listening, spoken replies, agents that click around websites, anything that edits the person's files.

## Words

Home, Just in, Handed off, Spaces, Board, Map, Page, Tidy, Add, Find anything, Pick up, Review, Undo, duplicates. Never: AI, smart, magic, assistant, copilot, second brain, supercharge, welcome back. Full rules are in DESIGN.md.

## Price idea (not built yet)

Free for one device with every part. A paid plan later for sync and a hosted model so nobody needs a key. Rivals charge $8 to $10 a month and none found sells the core app for a one-time price.
