# Seoul: every prompt, ready to paste

One block per session, in order. Copy the whole block, paste it into your coding agent (Codex, the agent or another), send. Outside the three rounds below, do not start a session until the one before it is merged. How to set the agent up and how to check a session are in `README_START_HERE.md`.

Sessions marked **a Mac** build the Mac app and need a Mac with the Xcode command line tools. If the agent runs on your own Mac, as the Codex app does, you are already there. If the agent runs in the cloud, choose a macOS machine for those sessions.

## Running sessions side by side

Sessions that do not depend on each other can run at the same time. Open one agent session for each and paste its own block. In the Codex app, start each one as a Worktree thread so they do not step on each other.

| Round | Run together | Start when |
|---|---|---|
| 1 | S00, S01, S07 (S07 on a Mac) | right away. S01 is already merged |
| 2 | S01A, S04 | S00 and S01 are merged |
| 3 | S02, S05 | S01A and S04 are merged |

After round 3 run S03, then S06, then go one at a time from S08. If a second pull request will not merge because the first one changed the same file, paste the "two pull requests collide" prompt from the bottom of this file into that session.

## Stage 0. Proof and foundation

### S00 Spike

Runs on: any machine

```
Do session S00 ("Spike") from docs/BUILD_PLAN.md.
Read AGENTS.md first, then docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md in full, since this is the first session.
Open a draft pull request early. Build only what S00 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S00 is true and you have shown the proof listed in AGENTS.md.
```

Your part: Read `docs/SPIKE.md`. It has four results. If the board was slow on the cloud machine, run the same script on your MacBook before worrying. If the database, the notes or the speech test failed, do not start S01. Bring the agent's report back to the planning chat first.

### S01 Tooling

Runs on: any machine

```
Do session S01 ("Tooling") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S01 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S01 is true and you have shown the proof listed in AGENTS.md.
```

Your part: Nothing. S01 is built and merged.

### S01A New look base

Runs on: any machine

```
Do session S01A ("New look base") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S01A lists. If something is unclear or a doc looks wrong, stop and ask me.
Read docs/DESIGN.md in full first. The look changed after S01 was built.
You are done when every line under "Pass" for S01A is true and you have shown the proof listed in AGENTS.md.
```

Your part: Open the app and check that the page background is a cool light grey, not cream, and that the heading looks heavier than before.

### S02 Frame

Runs on: any machine

```
Do session S02 ("Frame") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S02 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S02 is true and you have shown the proof listed in AGENTS.md.
```

### S03 Card gallery

Runs on: any machine

```
Do session S03 ("Card gallery") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S03 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S03 is true and you have shown the proof listed in AGENTS.md.
```

### S04 Store

Runs on: any machine

```
Do session S04 ("Store") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S04 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S04 is true and you have shown the proof listed in AGENTS.md.
```

### S05 Command bus

Runs on: any machine

```
Do session S05 ("Command bus") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S05 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S05 is true and you have shown the proof listed in AGENTS.md.
```

### S06 Demo data

Runs on: any machine

```
Do session S06 ("Demo data") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S06 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S06 is true and you have shown the proof listed in AGENTS.md.
```

### S07 Mac spike

Runs on: **a Mac**

```
Do session S07 ("Mac spike") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S07 lists. If something is unclear or a doc looks wrong, stop and ask me.
Write your results in docs/SPIKE_MAC.md, and end that file with the exact steps for me to build and run spike-mac on my own Mac and what I should see.
You are done when every line under "Pass" for S07 is true and you have shown the proof listed in AGENTS.md.
```

Your part: Follow the steps the agent wrote in `docs/SPIKE_MAC.md` on your own MacBook. Add one line there for each of the three things: worked or did not.

## Stage 1. Board

### S08 Board, read only

Runs on: any machine

```
Do session S08 ("Board, read only") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S08 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S08 is true and you have shown the proof listed in AGENTS.md.
```

Your part: Open your dark screenshot next to `design/reference/boarddark.png` and compare by eye. The automatic check only covers the light one.

### S09 Board editing

Runs on: any machine

```
Do session S09 ("Board editing") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S09 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S09 is true and you have shown the proof listed in AGENTS.md.
```

### S10 Paste and drop

Runs on: any machine

```
Do session S10 ("Paste and drop") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S10 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S10 is true and you have shown the proof listed in AGENTS.md.
```

### S11 Writing on cards and boards inside boards

Runs on: any machine

```
Do session S11 ("Writing on cards and boards inside boards") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S11 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S11 is true and you have shown the proof listed in AGENTS.md.
```

## Stage 2. Just in and Tidy

### S12 Arrivals

Runs on: any machine

```
Do session S12 ("Arrivals") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S12 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S12 is true and you have shown the proof listed in AGENTS.md.
```

### S12A Models

Runs on: any machine

```
Do session S12A ("Models") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S12A lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S12A is true and you have shown the proof listed in AGENTS.md.
```

Your part: This is where you need accounts and keys. The agent will tell you which providers it picked and give you a file named `app/.env.local.example`. Make the accounts, copy that file to `app/.env.local`, and paste each key on its line. Do it yourself in a text editor. Never paste a key into the chat with the agent and never commit that file. Then ask the agent to run its real-call script and check that every role answers and that the cost it prints is cents, not dollars.

### S13 Duplicates and understanding

Runs on: any machine

```
Do session S13 ("Duplicates and understanding") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S13 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S13 is true and you have shown the proof listed in AGENTS.md.
```

Your part: Open `app/test/fixtures/arrivals/` in the pull request and skim the labelled set. It decides how good sorting gets, so it should look like real tabs, files and photos.

### S14 Sorting on its own

Runs on: any machine

```
Do session S14 ("Sorting on its own") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S14 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S14 is true and you have shown the proof listed in AGENTS.md.
```

Your part: Read the numbers the test prints. The line that matters most is the share of automatic adds that are right. It must be 97% or more. If the agent lowered a bar to get more things filed, send it back.

### S15 Showing the work and learning

Runs on: any machine

```
Do session S15 ("Showing the work and learning") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S15 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S15 is true and you have shown the proof listed in AGENTS.md.
```

Your part: In the demo, drag one thing out of the space Seoul put it in. Paste a second link like it. It should follow your choice, not Seoul's first one.

### S15A A face for everything

Runs on: any machine

```
Do session S15A ("A face for everything") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S15A lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S15A is true and you have shown the proof listed in AGENTS.md.
```

Your part: The agent will show you 12 sample spaces with the cover it picked for each. Say which ones look wrong. This is a taste check only you can do.

## Stage 3. Find and talk

### S16 Find

Runs on: any machine

```
Do session S16 ("Find") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S16 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S16 is true and you have shown the proof listed in AGENTS.md.
```

### S17 The agent

Runs on: any machine

```
Do session S17 ("The agent") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S17 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S17 is true and you have shown the proof listed in AGENTS.md.
```

Your part: Skim `app/test/fixtures/requests-150.json` before the agent writes the loop. These are the things people will say to Seoul. Add twenty of your own, written exactly the way you really talk, messy on purpose. After it is built, type twenty requests yourself and count how many did the right thing.

### S17A Laying out on request

Runs on: any machine

```
Do session S17A ("Laying out on request") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S17A lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S17A is true and you have shown the proof listed in AGENTS.md.
```

Your part: Open the demo board and type five layout requests in your own words. Watch the cards travel. If anything jumps instead of moving, or a card you did not mention moves, send it back.

### S18 Hold to talk

Runs on: any machine

```
Do session S18 ("Hold to talk") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S18 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S18 is true and you have shown the proof listed in AGENTS.md.
```

Your part: Hold the ring and say twenty things the way you really speak, fast and messy. Your words must show up as you say them, and the first change must come about a second after you stop. If it mishears you, write down the exact words.

### S18A Live talk

Runs on: any machine

```
Do session S18A ("Live talk") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S18A lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S18A is true and you have shown the proof listed in AGENTS.md.
```

Your part: Talk to it for two minutes like you talk to a voice assistant. Interrupt it. Change your mind. Ask it to open a space, move things, sort and lay out. Write down every time it misheard, did the wrong thing or was slow. That list is the next rework session.

## Stage 4. Home and first run

### S19 Home

Runs on: any machine

```
Do session S19 ("Home") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S19 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S19 is true and you have shown the proof listed in AGENTS.md.
```

### S20 First run

Runs on: any machine

```
Do session S20 ("First run") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S20 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S20 is true and you have shown the proof listed in AGENTS.md.
```

### S21 Export

Runs on: any machine

```
Do session S21 ("Export") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S21 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S21 is true and you have shown the proof listed in AGENTS.md.
```

### S22 Small screens and access

Runs on: any machine

```
Do session S22 ("Small screens and access") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S22 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S22 is true and you have shown the proof listed in AGENTS.md.
```

## Stage 5. The Mac app (runs on macOS)

### S23 Shell

Runs on: **a Mac**

```
Do session S23 ("Shell") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S23 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S23 is true and you have shown the proof listed in AGENTS.md.
```

### S24 Native store

Runs on: **a Mac**

```
Do session S24 ("Native store") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S24 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S24 is true and you have shown the proof listed in AGENTS.md.
```

### S25 Tabs into Just in

Runs on: **a Mac**

```
Do session S25 ("Tabs into Just in") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S25 lists. If something is unclear or a doc looks wrong, stop and ask me.
End by writing in docs/STATE.md the exact steps for me to test this on my own Mac, and what I should see.
You are done when every line under "Pass" for S25 is true and you have shown the proof listed in AGENTS.md.
```

Your part: On your MacBook: open a few tabs in Safari and Chrome, run the app, say yes to the permission, and confirm the tabs show up in Just in. Record it in `docs/STATE.md`.

### S26 Pick up

Runs on: **a Mac**

```
Do session S26 ("Pick up") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S26 lists. If something is unclear or a doc looks wrong, stop and ask me.
End by writing in docs/STATE.md the exact steps for me to test this on my own Mac, and what I should see.
You are done when every line under "Pass" for S26 is true and you have shown the proof listed in AGENTS.md.
```

Your part: On your MacBook: close everything, press Pick up on a space, and confirm its tabs, files and apps come back. Record it.

### S27 Voice on the Mac

Runs on: **a Mac**

```
Do session S27 ("Voice on the Mac") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S27 lists. If something is unclear or a doc looks wrong, stop and ask me.
End by writing in docs/STATE.md the exact steps for me to test this on my own Mac, and what I should see.
You are done when every line under "Pass" for S27 is true and you have shown the proof listed in AGENTS.md.
```

Your part: On your MacBook: hold Right Option and say forty of the requests in your own voice, then double tap it and hold a short conversation. Record how many worked.

### S27A Catch

Runs on: **a Mac**

```
Do session S27A ("Catch") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S27A lists. If something is unclear or a doc looks wrong, stop and ask me.
End your report with the exact steps for me to try Catch on my own Mac with a PDF in Preview, a tab in Safari and two files selected in Finder.
You are done when every line under "Pass" for S27A is true and you have shown the proof listed in AGENTS.md.
```

Your part: Try Catch three times on your own Mac: a PDF open in Preview, a tab in Safari, two files selected in Finder. Say where each should go. Check that each lands in the right space, that Undo takes it back, and that the files did not move. Write what happened in `docs/STATE.md`.

### S28A The relay and accounts

Runs on: any machine

```
Do session S28A ("The relay and accounts") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S28A lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S28A is true and you have shown the proof listed in AGENTS.md.
```

Your part: The agent will ask which host to use for the small server and will need you to create that account. After that, sign in to Seoul on a second Mac user account and talk to it. No key should be on that account anywhere.

### S28 Release build

Runs on: **a Mac**

```
Do session S28 ("Release build") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S28 lists. If something is unclear or a doc looks wrong, stop and ask me.
Write the signing and notarizing steps for me in docs/RELEASE.md. Never ask for my Apple password. Use only secrets I add in the agent's settings, and name each one you need.
You are done when every line under "Pass" for S28 is true and you have shown the proof listed in AGENTS.md.
```

Your part: Sign and notarize with your Apple developer account using `docs/RELEASE.md`, then install the build on a clean Mac user account. After this, stop building and do Release 1: twenty strangers, notes in `docs/FEEDBACK.md`.

## Release 1. Stop here

Put the Mac build and the web demo in front of twenty people with too many tabs who are not friends. Write what they did and said in `docs/FEEDBACK.md`. Then bring that file back to the planning chat before starting S29, because the plan may change.

## Stage 6. Map

### S29 Map

Runs on: any machine

```
Do session S29 ("Map") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S29 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S29 is true and you have shown the proof listed in AGENTS.md.
```

### S30 Map editing and the switch

Runs on: any machine

```
Do session S30 ("Map editing and the switch") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S30 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S30 is true and you have shown the proof listed in AGENTS.md.
```

## Stage 7. Notes

### S31 Writing

Runs on: any machine

```
Do session S31 ("Writing") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S31 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S31 is true and you have shown the proof listed in AGENTS.md.
```

### S32 Links

Runs on: any machine

```
Do session S32 ("Links") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S32 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S32 is true and you have shown the proof listed in AGENTS.md.
```

### S33 Things inside notes

Runs on: any machine

```
Do session S33 ("Things inside notes") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S33 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S33 is true and you have shown the proof listed in AGENTS.md.
```

## Stage 8. Handed off

### S34 The simpler mode

Runs on: any machine

```
Do session S34 ("The simpler mode") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S34 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S34 is true and you have shown the proof listed in AGENTS.md.
```

Your part: Turn Wi-Fi off and use Seoul for five minutes. Hold to talk and say "add", "move" and "find" requests. Nothing should look broken. Turn Wi-Fi back on and watch the waiting things get sorted.

### S35 Tasks

Runs on: any machine

```
Do session S35 ("Tasks") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S35 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S35 is true and you have shown the proof listed in AGENTS.md.
```

## Stage 9. More ways in (runs on macOS)

### S36 A watched folder

Runs on: **a Mac**

```
Do session S36 ("A watched folder") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S36 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S36 is true and you have shown the proof listed in AGENTS.md.
```

### S37 Photos and screenshots

Runs on: **a Mac**

```
Do session S37 ("Photos and screenshots") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S37 lists. If something is unclear or a doc looks wrong, stop and ask me.
End by writing in docs/STATE.md the exact steps for me to test this on my own Mac, and what I should see.
You are done when every line under "Pass" for S37 is true and you have shown the proof listed in AGENTS.md.
```

Your part: On your MacBook: take a screenshot and pick a photo, and confirm both arrive in Just in.

### S38 Model check-up

Runs on: any machine

```
Do session S38 ("Model check-up") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S38 lists. If something is unclear or a doc looks wrong, stop and ask me.
End by writing in docs/STATE.md the exact steps for me to test this on my own Mac, and what I should see.
You are done when every line under "Pass" for S38 is true and you have shown the proof listed in AGENTS.md.
```

Your part: Read the before and after numbers the agent writes in `docs/STATE.md`. If any number got worse after a switch, tell it to switch that role back.

## Stage 10. Finish

### S39 Hardening

Runs on: any machine

```
Do session S39 ("Hardening") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S39 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S39 is true and you have shown the proof listed in AGENTS.md.
```

### S40 Speed

Runs on: any machine

```
Do session S40 ("Speed") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S40 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S40 is true and you have shown the proof listed in AGENTS.md.
```

Your part: Run `npm run check:speed` on your MacBook and write the numbers in `docs/STATE.md`.

### S41 Version 1.0

Runs on: any machine

```
Do session S41 ("Version 1.0") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S41 lists. If something is unclear or a doc looks wrong, stop and ask me.
Follow docs/RELEASE.md. Never ask for my Apple password. Use only secrets I add in the agent's settings.
You are done when every line under "Pass" for S41 is true and you have shown the proof listed in AGENTS.md.
```

Your part: Install the notarized build on a clean Mac user account and use it for a day before telling anyone.

## Prompts for when something is off

### The screen does not match

```
The screen does not match design/reference/NAME.png. What I see that differs:
1. 
2. 
Fix only these. Port the layout and CSS from design/reference/NAME.html where it helps. Do not change the reference picture or the 3% threshold. Then show the new side by side and the new diff number.
```

### It built too much

```
This pull request has things the session does not list: 
Remove them. Keep only what the session lists in docs/BUILD_PLAN.md, then show the proof again.
```

### Proof is missing

```
The proof is incomplete. I need all five items under "Proof at the end of a session" in AGENTS.md. Missing: 
```

### Two pull requests collide

```
Another session merged first. Update your branch from main and resolve every conflict without dropping either side. If package.json or the lockfile was involved, run npm install again. Then rerun the checks and show the proof again.
```

### It asks something you cannot answer

```
I do not know. Give me the two best options, what each one costs us later, and which you would pick and why, in under ten lines. Do not continue until I answer.
```

### It stopped halfway

```
Continue the session where you stopped. First read docs/STATE.md and your open pull request, then tell me in three lines what is left before you go on.
```

### Start over

```
Stop. Close this pull request without merging. Before any code, tell me in five lines what went wrong and what you will do differently. Then start the same session again on a fresh branch from main.
```
