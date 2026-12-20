#!/bin/sh
# Renders linkedin-banner.html to PNG with headless Chrome.
# linkedin-banner.png    1584 x 396  (upload this one)
# linkedin-banner@2x.png 3168 x 792  (sharper source copy)
# linkedin-banner-guides.png         (shows where the profile photo sits; do not upload)
cd "$(dirname "$0")"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
PAGE="file://$(pwd)/linkedin-banner.html"
shot() { "$CHROME" --headless=new --disable-gpu --hide-scrollbars --virtual-time-budget=8000 \
  --window-size=1584,396 --force-device-scale-factor="$1" --screenshot="$(pwd)/$2" "$PAGE$3" 2>/dev/null; }
shot 1 linkedin-banner.png
shot 2 linkedin-banner@2x.png
shot 1 linkedin-banner-guides.png "?guides"
# Social share image for the website (1200 x 630)
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --virtual-time-budget=8000 \
  --window-size=1200,630 --screenshot="$(pwd)/../public/og-image.png" "file://$(pwd)/og-image.html" 2>/dev/null
