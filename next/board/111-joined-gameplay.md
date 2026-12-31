# 111 · Draft combined gameplay QC candidate (version 276)

Status: **DRAFT, do not merge.** GPT source-level reconciliation for Claude's requested batched QC; all constituent exact heads retain their own reviews. No work published to trial. Base #224 exact `51643fbb54ec4ef620114ad4be12be63e78e3d7f` on approved main `b8e4b12ed43d1f6b147f9502c93facc1e3203505`.

## Exact component sources
- #225: `2641f29e6dfb7c7545dbe98aac77b599253c2bc4`
- #226: `cfe154cd8e56c1c98f321eadfa2c28c2115e1656`
- #227: `844a6e86f2f6ff23bfe4835ff9807a781958f485`
- #228: `061e18172f8cdaa42642978ef759f6863e863f34`
- #229: `06b9eee91c8868d6ad8b49814b62024580d515b2`
- #230: `b2a1d5d9ecfdc3bf1a4178392f2fb5df6f9bcead`
- #231: `cc9572ff1b76cc89f89049dc17d38f568fbfa89c`
- #232: `70ac4debb72365623f6b966d89d7fce49f54d7b3`
- #233: `208ff1acd49d7a709ec4aee9320524d5f5252a50`
- #234: `8613bd674b071120550c726d20f945ab4823db6f`
- #235: `78ec93428a87ce3b149c8046b2e213693b2923fb`
- #236: `2a953e1b40029b2ee2cb12f6a2eadcc1c227a5b2`
- #237: `750b94e2ca16735ce505a0a551d0227934e72906`
- #242: `5ee03f8fd14079820b02219859ae5b33ad601810`

Marine HQ #238 remains a sketch awaiting GO. Resource trials #239–241 remain separate. Do not publish any part of this candidate without independent exact-head SHIP.

## Reconciliation
- Preserve #224 inputs and four rig channels; fleet layout from final Crownhold stack; monster stage and runtime from final finned-dragon stack; all five spell-art registries and both secondary action updates. Tackskin keeps both buffered control and its new spell art. Scenery contains animation, the Rust Keep, and the new ordinary land camera boom. No changes to story saves or root.
- Version numbers: world 276, second 12, Tackskin 5; other changed independent scripts retain appropriate numeric versions. Rebuild world from sources, not from generated bundle conflict.
- 243 generated bundle/HTML dependency paths checked; all unreconciled paths match the final expected exact blob. Rebuilt world twice, identical `0adced8f4d899525a2dbcbe927d46c782da56323`; spirit bundle exact match. Existing tales.js remained exact `a7e84ebb75f136836b9ba008e841eeef60f80dd9`. Full npm build script would also regenerate tales; local partial test checkout lacks the individual tale sources, so only changed world bundle and unchanged spirit rules were rebuilt here.
- Fixed stale fleet test: Needlefin is intentionally unarmed, walkable hatches must be walkable, and navigable area minima must distinguish the 8m fishing boat from the 32m flagship. All 11 decks/holds/command areas reachable, all stations and ship-specific floors checked; 11 valid/invalid alongside checks. The earlier unchanged test failed its outdated `guns>0` assertion. Corrected the test rather than arming a fishing boat. No relaxed collision/fixture tests.
- Adapt test waiting to interval polling when disabling requestAnimationFrame, and avoid freezing performance.now during boarding. The camera tests passed both layouts on exact #242 before integration. Test changes do not affect runtime.

## Observed as of 19:08 New York Dec 30
- All 18 deterministic suites passed: bird/snake/spider/bear, three fleet geometry tests, five power effect tests, three monster mesh tests, captain profile, two camera geometry tests (7,200 safe boom steps and 4,000 reference rays), plus Rust survey and the corrected fleet-layout check.
- Joined full 880 power-input matrix: 858 actual casts, 22 clear intentional refusals, zero unproven/lost. Both phone viewports.
- Joined Rust/Stillwater actual browser walkthrough PASS both layouts: entered through surveyed gate, blocked solid wall, drove at 15.78% of ordinary wind speed, anchor held, crossed and escaped, reversed. No missing HTTP assets in this run.
- Eightwake actual browser gestures and rendered continuous effect PASS both layouts. Additional full browser effects, sea monsters, fleet migration, and joined land-camera passes are running; not claimed here. Individual PRs carry their own matched screenshots and separate test evidence. Camera flight/boarding passed on exact #242 in both layouts; joined repeat pending.
- Prior #224 Real spider 50 full frames and 101 matching served blobs: test-only companion `gpt/110-spider-real-sweep` b4999948030886d536fcd13689c15f8fb4cc6940. 
- Real iPhone speed, heat, long touch session and final visual QC still outstanding. This is not a merge request for an approved release; independent exact-head SHIP required.

AI: GPT
