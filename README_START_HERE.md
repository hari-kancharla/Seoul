# Seoul: start here

This folder is everything Devin needs to build Seoul. It sits at the root of its own repository. You then run 42 sessions by pasting prompts from `PROMPTS.md`.

The menu names below were read from Devin's and GitHub's own docs on Nov 20, 2026. If a name has moved, search the settings for the same words.

## What is in here

| File | What it is |
|---|---|
| `README_START_HERE.md` | This file. For you |
| `PROMPTS.md` | Every prompt, ready to paste, in order. For you |
| `AGENTS.md` | The rules Devin reads before every session |
| `docs/PRODUCT.md` | What Seoul is, who it is for, the five laws |
| `docs/DESIGN.md` | The look, the tokens, the words, the speed budgets |
| `docs/ARCHITECTURE.md` | How it is built |
| `docs/BUILD_PLAN.md` | The 42 sessions, each with a pass or fail finish line |
| `docs/STATE.md` | Where the build stands. Devin updates it every session |
| `design/tokens.css` | Every color and shadow, light and dark |
| `design/reference/` | The eight target screens as pictures and as html |
| `.agents/skills/screen-check/SKILL.md` | How Devin compares its screens with the targets. This folder is hidden |

## Part 1. Set up once

### The repository

1. On github.com click the **+** in the upper right, then **New repository**.
2. Repository name: `seoul`. Choose **Private**. Leave every other box alone. Click **Create repository**.
3. Put this folder's contents at the top level of that repository. `AGENTS.md` must sit at the top, not inside another folder, or Devin will not read it. From a Mac terminal:

```
git clone https://github.com/YOUR-NAME/seoul.git
cd seoul
unzip ~/Downloads/seoul-devin-pack.zip -d .
ls -a
git add -A
git commit -m "Add Seoul docs, design references and build plan"
git push
```

   `ls -a` must show `AGENTS.md`, `PROMPTS.md`, `docs`, `design` and `.agents`.

### Devin, at app.devin.ai

4. **Connect GitHub.** **Settings**, **Connections**, **GitHub**, **Connect**. At the repository access step choose **Select repositories** and tick `seoul`. If GitHub is already connected, open the GitHub connection, the **Repositories** tab, **Manage**, and add `seoul` there.
5. **Make the commits yours.**
   - **Settings**, **Preferences**, **Git commit author**: **You only**.
   - **Settings**, **Connections**, the **GitHub** row: **Link**, then approve.
   - **Settings**, **Devin**, **Pull requests**, **Open PRs as**: **User**.
6. **Add the repository to Devin's environment.** **Settings**, **Environment**, **Blueprints**. In the **Repositories** section click **Add**, tick `seoul`, confirm. You do not write a blueprint yourself. Session S01 writes it.
7. **Wait for the build.** **Settings**, **Environment**, **Snapshots**. In **Recent snapshots** the newest line goes from **Queued** to **Building** to **Success**. Start sessions after it says **Success**.
8. **Protect your wallet.** **Settings**, **Usage & limits**. Turn auto-reload off unless you want Devin to buy credits when the weekly allowance runs out.

## Part 2. Every session

1. Open Devin's main page and switch to **Agent** mode.
2. Click the repository selector and pick `seoul`.
3. Pick the agent in the selector next to the message box. **Normal** is the default and fine for most sessions. **Ultra** is the strongest and costs much more. Use Ultra for a session that failed once on Normal.
4. Mac sessions only (S07, S23 to S28, S36 to S38): choose **macOS** from the platform menu below the prompt box.
5. Open `PROMPTS.md`, copy the block for the next session, paste it, send.
6. Wait. Devin opens a draft pull request, works, and reports back with a link to it.
7. Check it (Part 3). If it is right, open the pull request on GitHub, click **Ready for review** if that button shows, then **Merge pull request**, then **Confirm merge**.
8. Only then start the next session. The first sessions may run side by side in three rounds, listed at the top of `PROMPTS.md`. After that it is one at a time. Never skip a number.

## Part 3. How to check a session

Every session ends with the same proof. Look for all of it.

1. **The check passed.** Devin pastes the last lines of `npm run check`. They must show no failures. The two test sessions, S00 and S07, have no such script yet and show their test results instead.
2. **The screens match.** For a session that touched a screen, Devin shows its screenshot beside the picture in `design/reference/` with a number. The number must be 3% or less. Then look with your own eyes. If the two pictures do not look the same to you, it is not done.
3. **The finish line is met.** Open `docs/BUILD_PLAN.md`, find the session, read the line that starts with "Pass". Every part of it must be true in what Devin shows.
4. **The state file moved.** `docs/STATE.md` in the pull request says what now exists and what is next.

If any of the four is missing, do not merge.

## Part 4. Things only you can do

| When | What |
|---|---|
| After S07 | Run the small Mac test app on your own MacBook and write what worked in `docs/SPIKE_MAC.md` |
| S25, S26, S27, S37, S38 | Test tabs, pick up, the microphone, photos and the on-device model on your own MacBook. Cloud Macs may not have them |
| S28 and S41 | Sign and notarize with your Apple developer account |
| After S28 | Put the Mac build and the web demo in front of twenty people with too many tabs who are not friends. Write what they did and said in `docs/FEEDBACK.md` |
| S34 | Add a model key in Seoul's settings. Nothing needs a key before this |
| S40 | Run the speed script on your MacBook and record the numbers |

## Part 5. Money and time

- Devin does not publish how much each plan gives you. Watch **Settings**, **Usage & limits** after the first sessions.
- Release 1 is sessions S00 to S28. Expect about one redo for every three sessions.
- If a session runs long with no progress, stop it, and paste the "start over" prompt from the bottom of `PROMPTS.md`.

## Part 6. If Devin drifts

| What you see | What to do |
|---|---|
| It invented its own look | Send the "screen does not match" prompt |
| It built more than the session lists | Send the "too much" prompt |
| It changed a reference picture, a fixture or a pass number | Reject the pull request. That breaks rule 5 in `AGENTS.md` |
| It added a library that is not in `docs/ARCHITECTURE.md` | Ask why. Approve only if S00 showed the planned one fails |
| It says a doc is wrong | Good. Read what it found, fix the doc yourself or bring it back to the planning chat, then continue |
