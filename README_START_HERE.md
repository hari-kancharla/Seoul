# Seoul: start here

This repository is everything a coding agent needs to build Seoul. You run 49 sessions by pasting prompts from `PROMPTS.md`, one after another.

It was first set up for Devin. It now works with any agent that reads `AGENTS.md`. The steps below are written for the Codex app on your Mac, read from OpenAI's own docs on Nov 22, 2026. If a button name has moved, look for the same words.

## What is in here

| File | What it is |
|---|---|
| `README_START_HERE.md` | This file. For you |
| `PROMPTS.md` | Every prompt, ready to paste, in order. For you |
| `AGENTS.md` | The rules the agent reads before every session. Codex reads it by itself |
| `docs/PRODUCT.md` | What Seoul is, who it is for, the five laws |
| `docs/DESIGN.md` | The look, the words, the motion, the speed budgets |
| `docs/ARCHITECTURE.md` | How it is built |
| `docs/BUILD_PLAN.md` | The 49 sessions, each with a pass or fail finish line |
| `docs/STATE.md` | Where the build stands. The agent updates it every session |
| `design/tokens.css` | Every color and shadow, light and dark |
| `design/reference/` | The ten target screens as pictures and as html |
| `.agents/skills/screen-check/SKILL.md` | How the agent compares its screens with the targets. This folder is hidden |

## Where things stand on Nov 22, 2026

- S01 (the empty app and its checks) is built and merged.
- S00 (four tests of the risky parts) and S07 (the small Mac test app) are finished and sit in pull requests #1 and #3. Their checks got stuck on GitHub. Cancel the stuck runs under the **Actions** tab, run them again, and merge each with **Squash and merge** once it is green.
- Pull request #4 only fixes a setup file for Devin. Merge it if you keep using Devin. Close it if you do not.
- The look changed after S01. So the next session is **S01A**, then the plan carries on.

## Part 1. Set up once

### On your Mac

1. **Get the code.** Open Terminal and run:

```
git clone https://github.com/hari-kancharla/Seoul.git
```

2. **Install the Xcode command line tools.** The Mac sessions need them. In Terminal:

```
xcode-select --install
```

3. **Install Node 24.** Download it from nodejs.org and run the installer. The app is built with it.
4. **Make commits yours.** In Terminal, inside the Seoul folder, set your name and the private email GitHub gives you (GitHub, **Settings**, **Emails** shows it):

```
git config user.name "Your Name"
git config user.email "your-number+your-name@users.noreply.github.com"
```

### The Codex app

5. Download the Codex app from OpenAI and open it.
6. Sign in with your ChatGPT account.
7. Choose the Seoul folder as the project.

Codex reads `AGENTS.md` before it does anything. You do not upload any file.

### If you use a cloud agent instead

Connect the agent to the `Seoul` repository on GitHub and let it open pull requests under your name. The sessions marked **a Mac** in `PROMPTS.md` need a macOS machine there. Everything else in this file stays the same.

## Part 2. Every session

1. In the Codex app, start a new thread in the Seoul project.
2. Choose **Worktree**. That gives the session its own copy of the code, so a half-finished session never touches your main copy. **Local** and **Worktree** both run on your Mac.
3. Open `PROMPTS.md`, copy the block for the next session, paste it, send.
4. Wait. The agent works, runs the checks and reports back with its proof.
5. Check it (Part 3).
6. If it is right, have it commit, push and open the pull request. The app can do all three. Then on GitHub click the small arrow beside the merge button, pick **Squash and merge**, make the title the session's name (for example "S02 Frame"), delete any line that starts with `Co-authored-by`, and confirm.
7. Only then start the next session. The first sessions may run side by side in three rounds, listed at the top of `PROMPTS.md`. After that it is one at a time. Never skip one.

## Part 3. How to check a session

Every session ends with the same proof. Look for all of it.

1. **The check passed.** The agent pastes the last lines of `npm run check`. They must show no failures. The two test sessions, S00 and S07, have no such script yet and show their test results instead.
2. **The screens match.** For a session that touched a screen, the agent shows its screenshot beside the picture in `design/reference/` with a number. The number must be 3% or less. Then look with your own eyes. If the two pictures do not look the same to you, it is not done.
3. **The finish line is met.** Open `docs/BUILD_PLAN.md`, find the session, read the line that starts with "Pass". Every part of it must be true in what the agent shows.
4. **The state file moved.** `docs/STATE.md` in the pull request says what now exists and what is next.

If any of the four is missing, do not merge.

## Part 4. Things only you can do

| When | What |
|---|---|
| After S07 | Run the small Mac test app on your own MacBook and write what worked in `docs/SPIKE_MAC.md` |
| S25, S26, S27, S27A, S37, S38 | Test tabs, pick up, the microphone, Catch, photos and the on-device model on your own MacBook |
| S28 and S41 | Sign and notarize with your Apple developer account |
| After S28 | Put the Mac build and the web demo in front of twenty people with too many tabs who are not friends. Write what they did and said in `docs/FEEDBACK.md` |
| S34 | Add a model key in Seoul's settings. Nothing needs a key before this |
| S40 | Run the speed script on your MacBook and record the numbers |

## Part 4A. Accounts for the models

Seoul hears and thinks with the best online models. You need accounts with their providers, and they charge for use. You set this up once, in session S12A, and the agent tells you exactly which ones.

1. One gateway account that serves the thinking models and the vectors. One key.
2. One speech account for hearing. One key.
3. One account for live conversation, needed at S18A. One key.

Put a spending limit on each account on the provider's site the day you make it. $20 a month each is plenty while building. Keys go in `app/.env.local` on your Mac and nowhere else. Building and testing Seoul yourself should cost a few dollars a month. Settings in the app shows the running cost.

## Part 5. Money and time

- Codex comes with paid ChatGPT plans. How much you can run depends on the plan. Watch your usage after the first sessions.
- Release 1 is sessions S00 to S28, with S01A and S27A. Expect about one redo for every three sessions.
- If a session runs long with no progress, stop it, and paste the "start over" prompt from the bottom of `PROMPTS.md`.

## Part 6. If the agent drifts

| What you see | What to do |
|---|---|
| It invented its own look | Send the "screen does not match" prompt |
| A sidebar, colored lines or colored dots came back | Reject it. That breaks rule 7 in `AGENTS.md` and the Never list in `docs/DESIGN.md` |
| It built more than the session lists | Send the "too much" prompt |
| It changed a reference picture, a fixture or a pass number | Reject the pull request. That breaks rule 5 in `AGENTS.md` |
| It added a library that is not in `docs/ARCHITECTURE.md` | Ask why. Approve only if S00 showed the planned one fails |
| It says a doc is wrong | Good. Read what it found, fix the doc yourself or bring it back to the planning chat, then continue |
