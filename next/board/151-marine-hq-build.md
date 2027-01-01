# 151 / 171 · The Marine headquarters you walk through

Site, sea rules and first route: GPT (104, #278). Building, heights, art, browser walk: Claude (171).

- **One height for every place** (`marine-hq-layout.js`, `deck(u,v)`): yard 7, upper terrace 23, wall walk 33, moles 20, sea gatehouse 32. Stairs join them; every other edge is higher than a step, so nobody falls or jumps between levels by accident. No button and no teleport.
- **The walk:** quay, yard, grand stairs, terrace, through the great hall and out to the land road; wall stairs, wall walk, down to the mole, sea bastion, over the sea gate, the other side back. The land road leads through its gate straight up into the hall.
- **At the wheel the walls are masonry only** (`hqAfloat` in seas.js). Without that a ship leaving the harbour ran aground below the bridge: `hq-runtime-test.cjs` found it.
- Our own shape (rule 5): pale stone, slate, a vaulted hall, one square signal tower, straight moles. No pagoda roofs, no crescent bay, no twin guns.
- Tests: `marine-hq-walk-test.cjs` and `marine-hq-survey.cjs` (no browser); `marine-hq-browser.cjs`, `hq-runtime-test.cjs`, `hq-old-save-browser.cjs` (both phone layouts).
- Not done yet: guards, the bar for wanted captains, rooms in the two wings, sea gate that lifts slowly. Never tested on a real phone.
