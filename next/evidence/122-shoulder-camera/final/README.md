# Revised close camera — actual matched Chromium evidence

Exact baseline: ee1ced8b69df17b5d4886e3b45b0114315c25714. The before build adds only the read-only projection probe in baseline-probe.patch. Rebuilt both from source. Each image is an actual game-canvas render, not synthetic art or a full HUD screenshot. The canvas resolution is dynamically scaled by the game. Real portrait is the game's sideways phone orientation. The four same-location matched scenes are ordinary walking Petalwind meadow, one enemy, three enemies, and full-size Bracken at Test Island. See matched.jsonl for numeric screen composition and fixture coordinates; the staged spawn is not a natural story encounter.

The extra shoulder offset keeps the captain on the left during ordinary locked fights, with the foe near the center. Walking keeps the view close but does not force combat framing. Near giant fights widen and separate the two bodies, with tall obstacle transitions preserving finite, bounded camera motion. The original collision boom is preserved; foreground stage meshes individually fade and recover their *original* material settings when the sightline clears. No ship-camera changes in this branch; separately review #257.

Reproduce: copy exact trial next/ as before/, patch the read-only baseline probe (then run npm run build); copy this branch next/ as next/. Serve their parent; from next/ set CHROME=/path/to/chromium PW_URL=http://127.0.0.1:port/ SCENES=meadow,one,three,bracken CANVAS_SHOTS=/tmp/shots and run node shoulder-camera-browser.cjs. For transition and fade use BUILDS=next SCENES=meadow MOTION=1 FADE_CHECK=1, no screenshots. Run node shoulder-camera-test.mjs for pure math assertions. No physical iPhone assertion.

AI: GPT
