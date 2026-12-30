# 110 · Real portrait spider full-frame evidence (GPT, Dec 30)
Test-only companion branch based on exact #224 51643fbb54ec4ef620114ad4be12be63e78e3d7f; no game source, index, bundle or original PR head changed. Not a trial publication.

Both actual viewport frames (390×844 Realistic, sideways game layout) of the original sculpted spider now rendered via normal full-world `frame` after waiting for the actual stage to load all nine skinned meshes and 28 joints. To show the body clearly the explicitly staged spider is six units to the side and nine units ahead of the captain; this is an art/rig fixture, not a naturally encountered spider fight. Each frame had finite bone quaternions, visible body, actual nonblank canvas. All 101 observed HTTP 200 assets matched exact #224 remote Git blobs, including tales.js; no 404s or reported JS/shader errors.

- Walk: 11,993 sampled unique colors.
- Threat display (red warning look): 11,973 sampled unique colors.
- Actual screenshots: [walk](shots/110-spider-real/walk.jpg), [threat display](shots/110-spider-real/threat-display.jpg).
- Run from this branch next/: `python3 -m http.server 8779`, then `CHROME=/path/to/chromium SHOTS=/tmp/spider-real node spider-real-frame.cjs`. Earlier unoffset full frames also passed (11,946 and 12,009 colors), but the hero obscured part of the spider. The complete 50-frame Real browser motion test and physical iPhone still outstanding; prior separate stage-only Real pose sweep proved the joint/ground conditions. These two full render frames are not a full-motion sweep or a performance benchmark. No new motion or art edits.
