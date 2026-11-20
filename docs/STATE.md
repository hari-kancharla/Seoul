# Seoul: state

Updated by the coding agent at the end of every session.

## What exists

Nothing is built yet. The repository holds the docs, the tokens and the reference screens.

- S07: throwaway Mac spike in `spike-mac/`. Results and the steps for the owner in `docs/SPIKE_MAC.md`. Scheme handler, bridge reply and Safari and Chrome tabs by AppleScript all work on the cloud Mac (macOS 26.6.2).

## Next

Session S00 in `docs/BUILD_PLAN.md`.

## Decisions made along the way

- S07: tab reads check the browser is running first and never launch it, then ask `AEDeterminePermissionToAutomateTarget`, then run AppleScript. States: not installed, not open, not asked, refused, not right now, read.
- S07: without the Apple Events entitlement a new bundle id is refused with no prompt, while an already allowed bundle id still works. Test the entitlement on a clean account.

## Numbers measured by the owner on a real Mac

None yet.
