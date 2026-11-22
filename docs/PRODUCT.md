# Seoul: product definition

Version of Nov 22, 2026. This file is the source of truth for what Seoul is. If code and this file disagree, stop and ask.

## One sentence

Seoul is a workspace station for your computer. It collects what you are working with (tabs, links, files, photos, notes), sorts it into spaces by itself, and gives you one place to see it, work on it, pick it back up and talk to it.

What a happy user tells a friend: "I opened it, said yes once, and my forty tabs were three tidy boards. Now I close everything at night and pick it all back up in the morning."

## Who it is for

Normal people first. Someone planning a trip, a hobby, a move, a course, a side project. They will not build a system, learn a query language or install plugins. The first people to reach are heavy tab users, the ones with fifty tabs open across four projects. Coders are welcome and get the same product.

## What leads

Four things lead because no other product joins them:

1. **Just in with Tidy.** Open tabs, files and photos arrive by themselves. Seoul understands each one, adds it to the right space on its own, makes a new space when several things belong together, and sets duplicates aside. Just in shows what it did. One Undo takes it all back.
2. **Pick up.** A space remembers the tabs, files and apps that belong to it. Close them all. One button brings them back.
3. **Catch.** From any app on the Mac, one shortcut and a few words add what is in front of you to the right space. "Add this to my Gear section." Or only "add this somewhere", and Seoul picks the place. Seoul does not need to be open on screen.
4. **Talk.** Say what you want in your own words, the way you would to the best voice products you already use. Seoul understands, and while you talk it goes where you say, adds, moves, sorts, groups and lays things out the way you describe. Hold a key for one quick request. Click the ring for a live conversation where you can pause, interrupt and correct.

Everything else makes that worth living in: a Board to work on, a Map to see the shape, Notes to write, and jobs you can hand off.

Two standards sit above every feature. **It must be intelligent:** it understands what things are and what the person means without being told twice. **It must be fluid:** everything moves, nothing jumps, and nothing waits on the person.

## How a newcomer should understand it

A person who has read nothing must get these three things from the screens alone, in this order:

1. **Home is my stuff, as pictures.** Each picture is one thing I am doing. Clicking one opens it.
2. **Inside, everything for that thing is laid out.** Tabs, files, photos and notes sit together on a board.
3. **New stuff shows up already sorted and put away.** I did nothing. One button undoes it.

Mind map, Notes, Catch, talking and Doing for you are found a little later. No screen may depend on them being understood. If a choice makes the first three clearer and an extra harder to find, make that choice.

## The spine

Seoul has nine parts. They are one product because they sit on four ideas.

1. **Thing.** Every tab, link, file, photo, note, list and app is a Thing. A Thing always has a visual card. In version one a Thing lives in exactly one space and one section.
2. **Space.** A Space holds Things, sections and other Spaces. Spaces nest.
3. **View.** A Space has three views of the same Things: Board, Map and Notes. Counts and names are identical in all three. Nothing is copied.
4. **Command.** Every change is a named command with an undo. Clicking, typing in the command bar and speaking run the same commands.

| Part | What the person sees | Name in the interface |
|---|---|---|
| Dashboard | Pick up where you left off, what came in, what you handed off, your spaces | Home |
| Whiteboard | Free canvas of cards, sections and lines | Board |
| Mind map | The same space laid out by itself as a map | Mind map |
| Linked notes | The space's writing, one note open, with links between things | Notes |
| Intake | New tabs, files and photos arriving by themselves | Just in |
| Sorting and cleaning | Each new thing added to the right space on its own, new spaces made when needed, duplicates set aside, one Undo | Tidy |
| Voice | Hold a key for one request or click the ring for a live conversation. Say anything. Watch it go there and do it | the voice mark |
| Capture | A shortcut in any Mac app that adds what is in front of you to a space | Catch |
| Delegation | Bigger jobs that run in the background and land as cards | Doing for you |

## What Seoul does on its own

Seoul is an intelligent workspace. The person should never have to file, name, tag or decorate anything. This list is the product's brain. Every item is built, measured and undoable. It runs on the strongest models available, online. Without a network it keeps working in a simpler mode and says so.

1. **It understands each thing.** For a page: its text and its main picture. For a file: its text and its first page. For a photo or screenshot: what it shows, any text inside it, and when and where it was taken. For all of them: which site, folder or app it came from and what was open beside it.
2. **It files each thing.** When Seoul is sure, the thing is added to the right space and section with no question. When it is not sure, the thing waits in Just in with Seoul's best guess as one button. "Sure" is a measured bar, not a feeling: see ARCHITECTURE.md.
3. **It makes spaces and sections.** When three or more new things belong together and fit no space, Seoul makes the space, names it and picks its cover. It is marked New until the person opens it. On a board, Tidy up gathers loose cards into named sections.
4. **It gives everything a face.** A space's cover is its best photo, picked by Seoul and changed by the person at any time. A link shows its page's picture. A file shows its first page. A place shows a map. A screenshot is named from the text inside it. A photo is named from its date and place. Nothing is ever a grey box with a file name.
5. **It connects things.** When a note names a thing, the name is offered as a link. Things about the same subject show up for each other in Find and in "Mentioned in".
6. **It remembers the working set.** The tabs, files and apps that were open with a space come back with one button.
7. **It learns from the person.** Moving a thing that Seoul filed is a lesson. The next thing like it follows the person's choice, not Seoul's earlier one. There is nothing to configure.
8. **It shows its work.** Just in lists everything Seoul did since the person last looked, with where each thing came from. One button undoes one thing. "Undo all" undoes all of it. A switch in settings, "Ask before adding", turns every automatic add into a question for people who want that.

What it never does on its own: touch a file on disk, or set a thing aside for good.

## Talking to Seoul

The bar is the voice mode of the big assistants. A person who talks to those every day must not feel Seoul is slower, deafer or dumber.

1. **Any words.** No command list. Long, short, mixed languages, a change of mind halfway. "Okay so take the stuff about the launch, no wait, only the ones from this week, and put them in a row by day."
2. **It goes places.** "Open Beijing." "Show me this as a mind map." "Go to that note about eyepieces." "What came in today."
3. **It does things.** Add, move, group, name, connect, set aside, write a note, start a job. "Add this PDF somewhere" works, and Seoul picks the place.
4. **It sorts.** "Clean this up." "Sort Gear by price." "Put everything about flights together."
5. **It lays out.** "Make this a timeline." "Photos big on the left, notes on the right." "Make the launch photo the hero."
6. **It never breaks anything.** One request is one Undo. Nothing else on the board moves unless asked. No file on disk is touched.
7. **It answers by doing.** The screen shows the result. In a live conversation Seoul may also say one short sentence out loud. It does not chat.

## What exists already (checked Nov 20, 2026)

Be honest about this. None of the parts is new alone.

- **Heptabase** has whiteboards, backlinks and mind maps, an agent that edits whiteboards and organizes its inbox, and voice note recording. It does not read tabs, does not reopen a working set, and cannot be operated by voice. $8.99 a month, no free plan. It is the bar for the working surface.
- **Fabric** has a canvas, voice memos, scheduled agents and search that needs no filing. It has no live tabs and no mind map.
- **Dia** groups and names tabs and remembers. No files, photos or boards.
- **The Wall** is "a whiteboard you talk to". It is in early access, not live, and built on sticky notes. So voice on a board alone is not a claim Seoul can own. Voice that runs a whole workspace of tabs, files, photos and notes is.
- Google and Apple put voice into text notes. Miro, Meta and the big assistant apps shipped whiteboards or spaces of their own.
- For card looks the bar is mymind.

What nobody found does: take in tabs, files, photos and notes together, show them as boards and a live map, and bring a whole working set back.

## Why it could fail (do not hide these)

1. **Breadth.** Nine parts from one person. Muse's own retrospective blames drifting toward an everything app. The answer is the release order below. The first release must stand alone.
2. **The platforms.** Each assistant and browser covers a slice. Seoul wins only by joining the slices and by looking and feeling better.
3. **Trust.** Seoul now acts without asking, so one wrong move or one lost file ends it. That is why the bar for "sure" is a number checked by a test, why every automatic act is listed and undoable, and why nothing automatic ever reaches a file on disk. In a 2026 study of agents harming files, about four in ten incidents were deletions.
4. **No channel.** Pretty personal canvases (Muse, Kosmik) died from lack of growth, not lack of polish. Put a build in front of strangers at release one.
5. **Being plain about what is read.** Seoul sends what it reads to model providers. Say that once at first run and list the providers in settings. Do not sell privacy and do not weaken the product for it.
6. **Cost.** Good models cost money every time they run. A heavy user can cost several dollars a month. There is no free forever plan with these models, so the price must cover them.

## The five laws

These override every feature request.

1. Seoul never deletes, moves or renames a file on the person's disk. It keeps a reference and its own preview.
2. Seoul acts on its own only inside Seoul, only when it is sure, and always in the open. Everything it adds, names, groups or makes by itself is listed in Just in and comes back with one Undo. When it is not sure, it asks. With "Ask before adding" on, it always asks.
3. Watching is chosen per source (tabs, one folder, screenshots) and a screen in settings always lists what is watched. First run asks one question for one source. This is a rule the product keeps, not a slogan it shows. No privacy line sits in the main interface.
4. Seoul uses the strongest models available, online. Privacy is not a selling point and never a reason to pick a weaker model. First run says once, plainly, that what Seoul reads goes to model providers, and settings lists them.
5. No chat window and no persona. Seoul answers by doing the thing on screen. In a live conversation it may also say one short sentence out loud. When a request is unclear it offers choices.

## First run

No setup screens. One card asks to look at open tabs. One system permission. Within a minute the person sees their own tabs as a few spaces that Seoul made, named and gave covers, and lands on a full board. Just in says what happened and offers "Undo all". If they say no, they get the sample space and can add things by paste and drop.

## Release order

All nine parts get built. The order puts first what only Seoul does.

- **Release 1:** Board, Just in with Tidy (sorting on its own, new spaces, covers and previews picked by Seoul, learning from corrections), Home, Pick up, Find, undo everywhere, talking in any words by holding a key and in a live conversation, with going places, doing, sorting and laying out, each also possible by typing, export to plain files. On the Mac with real tabs and Catch, plus a web demo.
- **Release 2:** Map, Notes with links between things.
- **Release 3:** Handed off, a watched folder, photos and screenshots understood by the Mac itself (what a picture shows, the text inside it, its place and date), the simpler mode for when there is no network.

Not planned yet: sharing, sync between devices, iPhone and iPad apps, a Windows shell, plugins, a browser engine, always-on listening, spoken replies, agents that click around websites, anything that edits the person's files.

## Words

Home, Just in, Doing for you, Spaces, Board, Mind map, Notes, Tidy up, Add, Find, Pick up where you left off, Review, Undo, Undo all, Check each one, Rename, New space, Already saved, Unsorted, Ask before adding. Catch has no name on screen. Never: AI, smart, magic, assistant, copilot, second brain, supercharge, welcome back. Full rules are in DESIGN.md.

## Price idea (not built yet)

The models cost money per use, so there is no free forever plan. A free trial with a monthly allowance, then one paid plan that covers the models. Rivals with boards charge $8 to $10 a month and the leading voice dictation app charges $15. Set the price after S12A's cost meter has a month of the owner's real use.
