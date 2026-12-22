# Pirate World

Open [the playable map](https://aycooper1-png.github.io/Pirate-World/) or the [title screen](https://aycooper1-png.github.io/Pirate-World/title.html).

Drag the joystick or use WASD or the arrow keys. Walk into the sea to board your boat, then steer onto any shore to walk again. The chart button or M opens a map. Tap an island for a heading and distance, or tap the heading to cancel. In portrait the chart rotates clockwise, with the compass pointing north to the right. Your last position is saved in this browser when storage is available.

This exploration prototype has 48 named islands and the Rust Divide. Landmarks are scenery for now. The layout draws on a player-supplied world map and the broad nautical geography of [Artur’s interactive map](https://thelibraryofohara.com/one-piece-world-map/). The coasts, names, terrain symbols and local landscapes are original.

## Development

Run a static file server from the repository root on port 8765. No build is needed. The island table, outlines and local scenery are in seas.js. Controls, chart, position saving and rendering are in voyage.js. The original illustrated title is loaded only when opened from the anchor button.

For the browser checks install Playwright and Chromium and run `node test.cjs` with the server running. Set CHROME to a local executable if needed.
