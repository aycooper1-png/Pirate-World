# Breakwater watch, props and gestures

Status: isolated art preview for Claude's review. These assets are sampled in the real renderer on Test Island. The watch branch still owns alarms, timing, patrol placement and reward state.

- The guard reaches for a real brass whistle with the left hand, with the elbow bent away from the chest. The whistle is hidden as soon as the pose ends.
- A knocked-out guard lies on one side with an uneven bend in the knees and arms and closed eyes.
- The strongbox has riveted corner straps, dark iron bands, a brass ward and a recessed keyhole.
- A capped brass-and-iron lantern gives the watch post a modest warm flicker after dark. Its shading uses two small emissive meshes without adding a scene light.

Pass `watchPose: 'watch-whistle'` or `watchPose: 'watch-down'` on a `person` stage entry. Pass `kind:'watch-strongbox'` for the iron chest and `kind:'watch-lantern'` on a fixed night post. The latter keeps the light at the post's position. This branch adds no watch behavior or new signs.

| Art look | Day (above) and night (below) |
| --- | --- |
| Painted | [1440 × 900 view](shots/060-painted-watch-art.webp) |
| Real | [1440 × 900 view](shots/060-real-watch-art.webp) |

Serve next locally and run `CHROME=/path/to/chromium PORT=8765 node watch-art-browser.cjs`. It renders both phone orientations, checks all four assets, confirms that the whistle sits within .12 units of the hand in both rigs and that it hides when the signal ends. Set `LARGE=1 SHOTS=/existing/folder` for the two larger daylight and night pairs. The test stages the art and does not play an alarm or strongbox encounter.
