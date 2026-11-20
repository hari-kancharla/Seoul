#!/bin/sh
# Opens the app in check mode. The page runs all three checks through the bridge,
# the app writes the result to build/check.json and quits.
# Pass --no-ask to read only what is already allowed and never show a permission prompt.
set -eu
cd "$(dirname "$0")"

OUT="$PWD/build/check.json"
rm -f "$OUT"
open -W -n "build/Seoul Spike.app" --args --check "$OUT" "$@"
cat "$OUT"
