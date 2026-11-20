#!/bin/sh
# Builds "build/Seoul Spike.app", signed with Hardened Runtime and the Apple Events entitlement.
# SIGN_IDENTITY picks a certificate. The default "-" signs ad hoc, which runs on the Mac that built it.
set -eu
cd "$(dirname "$0")"

swift build -c release
BIN="$(swift build -c release --show-bin-path)/SeoulSpike"

APP="build/Seoul Spike.app"
rm -rf "$APP"
mkdir -p "$APP/Contents/MacOS" "$APP/Contents/Resources/web"
cp "$BIN" "$APP/Contents/MacOS/SeoulSpike"
cp Info.plist "$APP/Contents/Info.plist"
cp web/* "$APP/Contents/Resources/web/"
cp ../design/tokens.css "$APP/Contents/Resources/web/tokens.css"

codesign --force --options runtime --timestamp=none \
  --entitlements SeoulSpike.entitlements \
  --sign "${SIGN_IDENTITY:--}" "$APP"
codesign --verify --strict --verbose=1 "$APP"

echo "Built $APP"
