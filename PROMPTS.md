# Seoul: every prompt, ready to paste

One block per session, in order. Copy the whole block, paste it into Devin, send. Outside the three rounds below, do not start a session until the one before it is merged. How to set Devin up and how to check a session are in `README_START_HERE.md`.

Sessions marked **macOS** need the platform menu below Devin's prompt box set to macOS. All others run on the default Linux machine.

## Running sessions side by side

Sessions that do not depend on each other can run at the same time. Open one Devin session for each and paste its own block.

| Round | Run together | Start when |
|---|---|---|
| 1 | S00, S01, S07 (S07 on macOS) | right away |
| 2 | S02, S04 | S00 and S01 are merged |
| 3 | S03, S05 | S02 and S04 are merged |

After round 3 run S06 alone, then go one at a time from S08. If a second pull request will not merge because the first one changed the same file, paste the "two pull requests collide" prompt from the bottom of this file into that session.

## Stage 0. Proof and foundation

### S00 Spike

Machine: Linux (the default)

```
Do session S00 ("Spike") from docs/BUILD_PLAN.md.
Read AGENTS.md first, then docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md in full, since this is the first session.
Open a draft pull request early. Build only what S00 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S00 is true and you have shown the proof listed in AGENTS.md.
```

Your part: Read `docs/SPIKE.md`. It has four results. If the board was slow on the cloud machine, run the same script on your MacBook before worrying. If the database, the notes or the speech test failed, do not start S01. Bring Devin's report back to the planning chat first.

### S01 Tooling

Machine: Linux (the default)

```
Do session S01 ("Tooling") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S01 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S01 is true and you have shown the proof listed in AGENTS.md.
```

Your part: In Devin, check that the repository's snapshot built without errors.

### S02 Frame

Machine: Linux (the default)

```
Do session S02 ("Frame") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S02 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S02 is true and you have shown the proof listed in AGENTS.md.
```

### S03 Card gallery

Machine: Linux (the default)

```
Do session S03 ("Card gallery") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S03 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S03 is true and you have shown the proof listed in AGENTS.md.
```

### S04 Store

Machine: Linux (the default)

```
Do session S04 ("Store") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S04 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S04 is true and you have shown the proof listed in AGENTS.md.
```

### S05 Command bus

Machine: Linux (the default)

```
Do session S05 ("Command bus") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S05 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S05 is true and you have shown the proof listed in AGENTS.md.
```

### S06 Demo data

Machine: Linux (the default)

```
Do session S06 ("Demo data") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S06 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S06 is true and you have shown the proof listed in AGENTS.md.
```

### S07 Mac spike

Machine: **macOS**

```
Do session S07 ("Mac spike") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S07 lists. If something is unclear or a doc looks wrong, stop and ask me.
Write your results in docs/SPIKE_MAC.md, and end that file with the exact steps for me to build and run spike-mac on my own Mac and what I should see.
You are done when every line under "Pass" for S07 is true and you have shown the proof listed in AGENTS.md.
```

Your part: Follow the steps Devin wrote in `docs/SPIKE_MAC.md` on your own MacBook. Add one line there for each of the three things: worked or did not.

## Stage 1. Board

### S08 Board, read only

Machine: Linux (the default)

```
Do session S08 ("Board, read only") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S08 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S08 is true and you have shown the proof listed in AGENTS.md.
```

Your part: Open your dark screenshot next to `design/reference/boarddark.png` and compare by eye. The automatic check only covers the light one.

### S09 Board editing

Machine: Linux (the default)

```
Do session S09 ("Board editing") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S09 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S09 is true and you have shown the proof listed in AGENTS.md.
```

### S10 Paste and drop

Machine: Linux (the default)

```
Do session S10 ("Paste and drop") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S10 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S10 is true and you have shown the proof listed in AGENTS.md.
```

### S11 Writing on cards and boards inside boards

Machine: Linux (the default)

```
Do session S11 ("Writing on cards and boards inside boards") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S11 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S11 is true and you have shown the proof listed in AGENTS.md.
```

## Stage 2. Just in and Tidy

### S12 Arrivals

Machine: Linux (the default)

```
Do session S12 ("Arrivals") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S12 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S12 is true and you have shown the proof listed in AGENTS.md.
```

### S13 Duplicates and embeddings

Machine: Linux (the default)

```
Do session S13 ("Duplicates and embeddings") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S13 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S13 is true and you have shown the proof listed in AGENTS.md.
```

Your part: Open `app/test/fixtures/arrivals/` in the pull request and skim the labelled set. It decides how good sorting gets, so it should look like real tabs, files and photos.

### S14 The proposal

Machine: Linux (the default)

```
Do session S14 ("The proposal") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S14 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S14 is true and you have shown the proof listed in AGENTS.md.
```

### S15 Putting away

Machine: Linux (the default)

```
Do session S15 ("Putting away") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S15 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S15 is true and you have shown the proof listed in AGENTS.md.
```

## Stage 3. Find and talk

### S16 Find

Machine: Linux (the default)

```
Do session S16 ("Find") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S16 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S16 is true and you have shown the proof listed in AGENTS.md.
```

### S17 Typed commands

Machine: Linux (the default)

```
Do session S17 ("Typed commands") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S17 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S17 is true and you have shown the proof listed in AGENTS.md.
```

Your part: Skim `app/test/fixtures/sentences-60.json`. These are the things people will say to Seoul. Add your own if any are missing, before Devin writes the planner.

### S18 Ears

Machine: Linux (the default)

```
Do session S18 ("Ears") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S18 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S18 is true and you have shown the proof listed in AGENTS.md.
```

## Stage 4. Home and first run

### S19 Home

Machine: Linux (the default)

```
Do session S19 ("Home") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S19 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S19 is true and you have shown the proof listed in AGENTS.md.
```

### S20 First run

Machine: Linux (the default)

```
Do session S20 ("First run") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S20 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S20 is true and you have shown the proof listed in AGENTS.md.
```

### S21 Export

Machine: Linux (the default)

```
Do session S21 ("Export") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S21 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S21 is true and you have shown the proof listed in AGENTS.md.
```

### S22 Small screens and access

Machine: Linux (the default)

```
Do session S22 ("Small screens and access") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S22 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S22 is true and you have shown the proof listed in AGENTS.md.
```

## Stage 5. The Mac app (runs on macOS)

### S23 Shell

Machine: **macOS**

```
Do session S23 ("Shell") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S23 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S23 is true and you have shown the proof listed in AGENTS.md.
```

### S24 Native store

Machine: **macOS**

```
Do session S24 ("Native store") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S24 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S24 is true and you have shown the proof listed in AGENTS.md.
```

### S25 Tabs into Just in

Machine: **macOS**

```
Do session S25 ("Tabs into Just in") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S25 lists. If something is unclear or a doc looks wrong, stop and ask me.
End by writing in docs/STATE.md the exact steps for me to test this on my own Mac, and what I should see.
You are done when every line under "Pass" for S25 is true and you have shown the proof listed in AGENTS.md.
```

Your part: On your MacBook: open a few tabs in Safari and Chrome, run the app, say yes to the permission, and confirm the tabs show up in Just in. Record it in `docs/STATE.md`.

### S26 Pick up

Machine: **macOS**

```
Do session S26 ("Pick up") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S26 lists. If something is unclear or a doc looks wrong, stop and ask me.
End by writing in docs/STATE.md the exact steps for me to test this on my own Mac, and what I should see.
You are done when every line under "Pass" for S26 is true and you have shown the proof listed in AGENTS.md.
```

Your part: On your MacBook: close everything, press Pick up on a space, and confirm its tabs, files and apps come back. Record it.

### S27 Voice on the Mac

Machine: **macOS**

```
Do session S27 ("Voice on the Mac") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S27 lists. If something is unclear or a doc looks wrong, stop and ask me.
End by writing in docs/STATE.md the exact steps for me to test this on my own Mac, and what I should see.
You are done when every line under "Pass" for S27 is true and you have shown the proof listed in AGENTS.md.
```

Your part: On your MacBook: hold Right Option and say the 60 sentences. Record how many worked.

### S28 Release build

Machine: **macOS**

```
Do session S28 ("Release build") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S28 lists. If something is unclear or a doc looks wrong, stop and ask me.
Write the signing and notarizing steps for me in docs/RELEASE.md. Never ask for my Apple password. Use only secrets I add in Devin's settings, and name each one you need.
You are done when every line under "Pass" for S28 is true and you have shown the proof listed in AGENTS.md.
```

Your part: Sign and notarize with your Apple developer account using `docs/RELEASE.md`, then install the build on a clean Mac user account. After this, stop building and do Release 1: twenty strangers, notes in `docs/FEEDBACK.md`.

## Release 1. Stop here

Put the Mac build and the web demo in front of twenty people with too many tabs who are not friends. Write what they did and said in `docs/FEEDBACK.md`. Then bring that file back to the planning chat before starting S29, because the plan may change.

## Stage 6. Map

### S29 Map

Machine: Linux (the default)

```
Do session S29 ("Map") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S29 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S29 is true and you have shown the proof listed in AGENTS.md.
```

### S30 Map editing and the switch

Machine: Linux (the default)

```
Do session S30 ("Map editing and the switch") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S30 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S30 is true and you have shown the proof listed in AGENTS.md.
```

## Stage 7. Page

### S31 Writing

Machine: Linux (the default)

```
Do session S31 ("Writing") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S31 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S31 is true and you have shown the proof listed in AGENTS.md.
```

### S32 Links

Machine: Linux (the default)

```
Do session S32 ("Links") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S32 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S32 is true and you have shown the proof listed in AGENTS.md.
```

### S33 Things inside notes

Machine: Linux (the default)

```
Do session S33 ("Things inside notes") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S33 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S33 is true and you have shown the proof listed in AGENTS.md.
```

## Stage 8. Handed off

### S34 Planner with a key

Machine: Linux (the default)

```
Do session S34 ("Planner with a key") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S34 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S34 is true and you have shown the proof listed in AGENTS.md.
```

Your part: Add your model key in Seoul's settings and try ten spoken commands yourself.

### S35 Tasks

Machine: Linux (the default)

```
Do session S35 ("Tasks") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S35 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S35 is true and you have shown the proof listed in AGENTS.md.
```

## Stage 9. More ways in (runs on macOS)

### S36 A watched folder

Machine: **macOS**

```
Do session S36 ("A watched folder") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S36 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S36 is true and you have shown the proof listed in AGENTS.md.
```

### S37 Photos and screenshots

Machine: **macOS**

```
Do session S37 ("Photos and screenshots") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S37 lists. If something is unclear or a doc looks wrong, stop and ask me.
End by writing in docs/STATE.md the exact steps for me to test this on my own Mac, and what I should see.
You are done when every line under "Pass" for S37 is true and you have shown the proof listed in AGENTS.md.
```

Your part: On your MacBook: take a screenshot and pick a photo, and confirm both arrive in Just in.

### S38 The Mac's own model

Machine: **macOS**

```
Do session S38 ("The Mac's own model") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S38 lists. If something is unclear or a doc looks wrong, stop and ask me.
End by writing in docs/STATE.md the exact steps for me to test this on my own Mac, and what I should see.
You are done when every line under "Pass" for S38 is true and you have shown the proof listed in AGENTS.md.
```

Your part: On your MacBook: run the sentence set by voice with the on-device model and record the count.

## Stage 10. Finish

### S39 Hardening

Machine: Linux (the default)

```
Do session S39 ("Hardening") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S39 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S39 is true and you have shown the proof listed in AGENTS.md.
```

### S40 Speed

Machine: Linux (the default)

```
Do session S40 ("Speed") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S40 lists. If something is unclear or a doc looks wrong, stop and ask me.
You are done when every line under "Pass" for S40 is true and you have shown the proof listed in AGENTS.md.
```

Your part: Run `npm run check:speed` on your MacBook and write the numbers in `docs/STATE.md`.

### S41 Version 1.0

Machine: Linux (the default)

```
Do session S41 ("Version 1.0") from docs/BUILD_PLAN.md.
Read AGENTS.md and docs/STATE.md first, then the parts of docs/PRODUCT.md, docs/DESIGN.md and docs/ARCHITECTURE.md that this session touches.
Open a draft pull request early. Build only what S41 lists. If something is unclear or a doc looks wrong, stop and ask me.
Follow docs/RELEASE.md. Never ask for my Apple password. Use only secrets I add in Devin's settings.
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
