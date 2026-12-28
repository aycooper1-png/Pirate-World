# 038 · Duskpool ground shadow

Review requested after the visual feedback on #102. The action keeps its existing route, costs, timings and hits. Black-blue pools spread across the actual terrain, and the exit pool overlaps the target's feet. The captain sinks to the shoulders, disappears through the underground step and climbs out of the target's shadow. Sky, nearby lamps and scene lighting dim during the move and recover at the end.

In `next/`, run `npm run build` and `node duskpool-test.cjs`. Serve `next/` and run `CHROME=/path/to/chromium SHADOW_CHECK=1 node duskpool-browser.cjs`. Set `SHOTS` to a folder for the frames. Actual Chromium touch passed at 844×390 Painted and 390×844 Real, including three landings, fade recovery, save reload, defeat and recovery. Physical phone frame time is unmeasured. The pools reuse up to four small meshes and allocate them only on first use.

- Painted sequence [sink](shots/038-duskpool-shadow-painted-sink.jpg), [hidden](shots/038-duskpool-shadow-painted-hidden.jpg), [rise](shots/038-duskpool-shadow-painted-rise.jpg). [Earlier effect](shots/038-duskpool-voyage-painted.jpg).
- Real sequence [sink](shots/038-duskpool-shadow-real-sink.jpg), [hidden](shots/038-duskpool-shadow-real-hidden.jpg), [rise](shots/038-duskpool-shadow-real-rise.jpg). [Earlier effect](shots/038-duskpool-voyage-real.jpg).
