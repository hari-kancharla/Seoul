# Seoul: Mac spike results (S07)

Measured on Nov 20, 2026 on the cloud Mac: Apple silicon (arm64, virtual machine), macOS 26.6.2 (25G83), Xcode 26.6, Swift 6.3.3, Safari 26.6.2, Chrome 154.0.8037.93. Code is throwaway and lives in `spike-mac/`. It is a Swift package with no Xcode project, so it builds with the Command Line Tools alone.

## Result

| Thing | Result on the cloud Mac |
|---|---|
| Static page served to a WKWebView by a scheme handler | Worked |
| One bridge call answered with a reply | Worked |
| Open Safari and Chrome tabs listed by AppleScript, entitlement set | Worked |

All three pass. Nothing failed.

## How each one works and what was measured

### 1. Scheme handler

- `SchemeHandler` is a `WKURLSchemeHandler` registered for `seoul-spike`. The window loads `seoul-spike://app/index.html`. Files come from `Seoul Spike.app/Contents/Resources/web`, never from a `file://` URL.
- Subresources go through the same handler: `tokens.css` (copied from `design/tokens.css` at build time), `type.css` (the `--text-*` sizes from `app/src/styles/theme.css`, written at build time), `page.css`, `app.js` and a `fetch('hello.json')` from the page. The check reads `--ground` back from the page as `#F4F3EF`, so the token file really loaded.
- The handler refuses any path that resolves outside the `web` folder and answers 404.
- The spike page uses system fonts. Schibsted Grotesk was not shipped here, because S07 does not list it. S23 serves the real built app, font included.

### 2. Bridge with a reply

- `Bridge` is a `WKScriptMessageHandlerWithReply` added in the `.page` content world under the name `seoul`. The page calls `await window.webkit.messageHandlers.seoul.postMessage({ call: 'ping', args: { from: 'page' } })` and gets `{ reply: 'pong', echo: 'page', shell: 'mac', os: '26.6.2' }` back.
- Round trip, page to Swift and back: 0 to 1 ms in all 5 check runs. Two calls made while the page was still starting took 59 and 166 ms.
- The bridge answers only frames whose origin protocol is `seoul-spike`. Anything else gets an error reply.
- Tabs are read through the same bridge with a second call name, `tabs.list`, because that is how the page will ask for them in S25.

### 3. Tabs by AppleScript

- Signed with Hardened Runtime (`flags=0x10002(adhoc,runtime)`) and `com.apple.security.automation.apple-events` in `spike-mac/SeoulSpike.entitlements`. `NSAppleEventsUsageDescription` is in `spike-mac/Info.plist`, and the system prompt shows that sentence word for word.
- Order of steps for each browser: is it installed (`NSWorkspace`), is it running (`NSRunningApplication`), what does `AEDeterminePermissionToAutomateTarget` say, then `NSAppleScript` reads `name`/`title` and `URL` of every tab of every window. A browser that is not running is never launched.
- First read: one system prompt per browser (Safari, then Chrome). After Allow, 4 tabs arrived: 2 from Safari, 2 from Chrome, with exact titles and addresses.
- Times, with both already allowed:

| Case | Safari | Chrome | Both |
|---|---|---|---|
| First read after the app starts (5 runs) | 587 to 660 ms | 109 to 124 ms | 699 to 785 ms |
| Read again in a running app | | | 115 ms |

Every state was seen on this machine and has its own sentence on the page:

| State | How it was produced | Code |
|---|---|---|
| not open | browser not running | none, checked before any Apple event |
| not asked | never asked, read with `--no-ask` | -1744 `errAEEventWouldRequireUserConsent` |
| refused | Don't Allow on both prompts | -1743 `errAEEventNotPermitted` |
| read | Allow on both prompts | 0 |
| read, 0 tabs | Chrome running with every window closed | 0 |

### Screenshots

`./check.sh --no-ask --size 1440x900 --snapshot <file.png>` runs the checks in a window of that size and saves the page at exactly that size. The four in `artifacts/screens/` are `spike-mac-1440x900-light.png`, `spike-mac-1440x900-dark.png`, `spike-mac-375x812-light.png` and `spike-mac-375x812-dark.png`. The spike page has no reference picture in `design/reference/`.

## Findings for S23 and S25

1. **The entitlement is required, and a missing one fails silently.** A copy signed with Hardened Runtime but without the Apple Events entitlement, under a new bundle id, got -1743 in 12 ms with no prompt. The system log says `Policy disallows prompt for app.seoul.spike-mac.noent`. A copy under the old bundle id, which was already allowed, still read tabs without the entitlement. So a missing entitlement can hide on a developer Mac. S28 should test the release build on a clean account, which S28 already plans.
2. **The grant is kept per bundle id.** It survived ad hoc rebuilds on this Mac. `tccutil reset AppleEvents app.seoul.spike-mac` clears it to see the prompts again.
3. **"Not right now" is not tested yet.** This cloud Mac runs macOS 26.6.2. The ask-every-time option that ARCHITECTURE.md describes for the macOS 27.3 beta does not exist here. The spike maps -1712 `errAETimeout` (no answer to the prompt) to "not right now". On 27.3 the owner should check what code a "not this time" answer returns, and S25 maps it.
4. **Asking blocks.** `AEDeterminePermissionToAutomateTarget` with ask on waits until the person answers the prompt. The spike does it on a background queue and runs `NSAppleScript` on the main thread. S25 should keep the page responsive while a prompt is open.
5. **Safari is slow on the first read** (about 600 ms) and fast after that. S25 can read once at start and then on demand.
6. **Not covered here, by design:** Dia (S25), Safari private windows, Firefox (out), signing with a Developer ID and notarizing (S28), the macOS document in `.devin/blueprint.yaml` (S23).

## Build and run it on your own Mac

You need macOS 13 or later on Apple silicon or Intel, and Xcode or the Command Line Tools. If `swift --version` fails in Terminal, run `xcode-select --install` first.

1. Open Safari with two or three tabs. Open Chrome with two or three tabs.
2. In Terminal, get the code:

   ```
   git clone https://github.com/hari-kancharla/Seoul.git
   cd Seoul
   git checkout devin/1795188670-s07-mac-spike
   ```

   Once the pull request is merged, skip the `checkout` line.

3. Build:

   ```
   cd spike-mac
   ./build.sh
   ```

   The last lines are `valid on disk`, `satisfies its Designated Requirement` and `Built build/Seoul Spike.app`. The first build takes about a minute.

4. Open it:

   ```
   open "build/Seoul Spike.app"
   ```

   A window titled Seoul Spike shows "Mac spike" and three sections.
   - **Page** says "Served from seoul-spike://app/index.html by the scheme handler. A second file loaded through it too." That is thing 1.
   - **Bridge** says "Replied pong in N ms from macOS" and your macOS version. That is thing 2.

5. Click **List tabs**. macOS asks "“Seoul Spike” wants access to control “Safari”" with the sentence "Seoul reads the titles and addresses of open tabs so they can be sorted into spaces. Nothing is sent off this Mac." Click Allow. The same prompt comes for Chrome. Click Allow. The page then shows "Safari, N tabs" and "Chrome, N tabs", one card per tab with its title and address. That is thing 3. Click List tabs again and it answers without prompts in well under a second.
6. Optional, the refusal state: in System Settings, Privacy and Security, Automation, turn off Safari under Seoul Spike. macOS asks for your login password to change the switch. Then click List tabs. Safari shows "Safari tabs are not allowed. Turn on Safari for Seoul Spike in System Settings, Privacy and Security, Automation." Turn it back on afterwards.
7. Optional, the same checks without clicking: quit the app and run `./check.sh`. It opens the app, runs all three through the bridge, quits and prints the result as JSON.
8. To see the prompts again later: `tccutil reset AppleEvents app.seoul.spike-mac`.

The app is signed ad hoc on your Mac, so it opens without a Gatekeeper warning. It reads tab titles and addresses only. It does not write, close or open anything in the browsers.

## Owner's result on a real Mac

Mac model and macOS version:

1. Page through the scheme handler:
2. Bridge reply:
3. Safari and Chrome tabs:
