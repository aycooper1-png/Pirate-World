# Pirate World

Open [the playable map](https://aycooper1-png.github.io/Pirate-World/) or the [title screen](https://aycooper1-png.github.io/Pirate-World/title.html).

Drag the joystick or use WASD or the arrow keys. Walk into the sea to board your boat, then steer onto any shore to walk again. The chart button or M opens a map. Tap an island for a heading and distance, or tap the heading to cancel. In portrait the chart rotates clockwise, with the compass pointing north to the right. Your last position is saved in this browser when storage is available.

This exploration prototype has 48 named islands and the Rust Divide. Landmarks are scenery for now. The layout draws on a player-supplied world map and the broad nautical geography of [Artur’s interactive map](https://thelibraryofohara.com/one-piece-world-map/). The coasts, names, terrain symbols and local landscapes are original.

## Development

Run a static file server from the repository root on port 8765. No build is needed. The island table, outlines and local scenery are in seas.js. Controls, chart, position saving and rendering are in voyage.js. The original illustrated title is loaded only when opened from the anchor button.

For the browser checks install Playwright and Chromium and run `node test.cjs` with the server running. Set CHROME to a local executable if needed.

## Exploring in 3D

Drag the view to turn and tilt the camera. The joystick follows the camera, so forward takes you where you look. Q and E turn on a keyboard. Use the eye button or V for first-person views and the zoom buttons for the chase camera. The compass and waypoint arrows turn as you look around. The anchor returns to the illustrated title screen.

Pirate World has its own visual direction. Favor detailed island silhouettes, dramatic landscapes and distinctive local architecture. The university in Game Trial opens this site in a separate tab without importing any of these assets.

The 3D renderer in scenery.js uses Three.js (MIT, see THREE-LICENSE.txt). Install the pinned dependencies listed in build.sh and run `sh build.sh` after editing the renderer. Commit the generated world.js and bump its URL in index.html. The initial game and the overhead mode share positions, coastlines and saves. WebGL 2 is needed for 3D. Use `?flat=1` to force the original overhead mode. Run `node test3d.cjs` for camera, traversal and regional rendering checks.

The [location design interviews](https://www.netflix.com/tudum/articles/one-piece-season-2-locations) and [canal city reference](https://onepiecewiki.org/locations/water-7) informed the contrasting climates and use of distant landmarks. All models are built here from geometric primitives.
