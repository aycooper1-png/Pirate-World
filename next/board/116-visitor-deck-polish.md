# 116 — Visitor hull, rail and large ship rig polish

GPT, Dec 30 NY; review-only, based on trial 1ed94748. Requested in issue #199.
* Build a tapered four-band hull below the local water level rather than a floating slab. Closed stern, actual inward/outward bulwark faces, capped rails and posts; rail cuts match the actual boarding aperture.
* Hearthbell, Patchwake and Crownhold receive physically scaled reefed masts, yards and rigging. Retain Patchwake's broken mast and fallen yard; leave the hold/command routes and all deck collision/save sizes unchanged.
* Bring the default deck orbit closer on the three large hulls while preserving orbit/look/zoom.
* Deterministic visitor-deck-art-test.mjs: verifies hulls on both sides below water, no gate rail crossing, finite geometry, and correct number/height of intact masts (including Needlefin and Blue Cant no new rig). Existing fleet combined and three scale tests passed. The exact final gate split passed all six actual Chromium walkthroughs (844×390 Painted and 390×844 Real): approach, touch boarding/talk, hold/command and deck reload, one-time service/payment, return to wheel. Browser harness startup polling changed from requestAnimationFrame to interval because those tests deliberately pause animation. Local rebuilt world blob 0d05cdc3d0c20f60da1d1732b144cf3ed9950005.
* Six actual phone Chromium snapshots under shots/116-visitor-polish; no physical iPhone tested. Review source only; rebuild world.js and numeric cache version when joining. HQ and bear remain separate.
