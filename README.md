# Pirate World

[Play Pirate World](https://aycooper1-png.github.io/Pirate-World/) or [open the illustrated title screen](https://aycooper1-png.github.io/Pirate-World/title.html).

## Exploring the Four Seas

- Press anywhere on the scenery and drag to move. Release to hide the joystick. Hold a second finger to keep the camera steady or drag it to look around. As you travel, the camera eases back behind you after you let go.
- On a computer, drag with the left mouse button or use WASD or the arrows. Right-drag to look around. Q and E turn the view. Use V or the eye button for first person.
- Walk onto water to board the boat and sail ashore to disembark.
- Open Chart or press M. Tap land or water to travel immediately. A solid landmark can shift your landing to the nearest clear ground. Zoom and drag the chart for precision or choose a name in Find an island. In portrait, north points right.
- The new chart starts at Petalwind. Its position is saved locally under pirate-world.v2. The previous chart's save is left intact.

The 22,400 by 16,000 world contains 119 named islands plus the Rust Divide. Find long-necked grazers at Sugarcap, climb Halcyon Rise for a high view, or watch the sea from Frostglass at sunset. A day lasts six minutes. Wildlife and distant floating gardens are scenery.

## Design

The player-supplied chart and [Artur’s map](https://thelibraryofohara.com/one-piece-world-map/) informed the broad geography. The coasts, names, symbols and models are original. The Four Seas surround a busy equatorial passage with calmer belts on either side.

The references included [sky voyages](https://www.viz.com/manga-books/manga/one-piece-volume-25-0/product/2002/digital), [exaggerated proportions](https://one-piece.com/anime/207/index.html), [prehistoric wildlife](https://one-piece.com/character/Bronte_Zaurus/index.html), [island ecology](https://one-piece.com/anime/420/index.html) and [designing views from above](https://www.nintendo.com/us/whatsnew/ask-the-developer-vol-9-the-legend-of-zelda-tears-of-the-kingdom-part-3/).

## Development

Serve this directory on port 8765. The checked-in world.js is ready to play. Game Trial opens this site separately without loading the renderer into its own page.

- seas.js defines the geography and overhead scenery. voyage.js handles input, the chart, travel and saves.
- scenery.js uses Three.js (MIT, see THREE-LICENSE.txt). Install the pinned dependencies listed in build.sh and run `sh build.sh` after editing the renderer. Commit world.js and update the script version in index.html.
- WebGL 2 enables 3D. Use `?flat=1` for the fallback overhead view. Both views share the chart, coastlines and save.
- With the server running, install Playwright and Chromium and run `node test.cjs` and `node test3d.cjs`. Set CHROME for a custom browser executable.
