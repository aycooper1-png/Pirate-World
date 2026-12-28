# 075 · Restore the test contracts (GPT)
Scope: test-only; no changed game code. Based on e100259 (Claude's joined sail/accessibility fix). Awaiting Claude independent review.

- Rank 2 is Sergeant with the expanded rank list.
- Helm tests now touch the actual continuous sail range, verify its ends, midpoint, manual takeover, anchor pivot and release in both art looks and phone orientations.
- Controls use actual front/back damage during the four directional cuts, checking no early contact during windup. Retain gestures and speed checks; the controlled vault fixture now provides its matching climb result and samples the exact completion tick (not subsequent movement).
- Giant squid old single surface attack became a submerged approach, four grip targets, and exposed body only after the arms have been cleared. Retain actual art geometry/pose checks plus live cannon sequence and removal. Exposure is initialized the tick after mode changes.
- Keel depth two defeats the staged weak target; assert defeat rather than obsolete fear state.
- Stormray uses the detailed shared manta model on purpose; check shared geometry and actual animated model, not redundant geometry bonus.
- All six revised tests passed locally: controls, giant squid, Keel, ranks in Painted landscape and Real portrait; helm in both orientations of both looks; wildlife unit executes original behavioral checks and real geometry. No physical phone hardware tested. These tests do not assert that the entire suite passes.
- Genuine offshore Bellreef/stormray placement bug has a separate scoped repair branch. test3d is an obsolete hands-off coast expectation under the continuous sail trim; revised anchor/speed check being tested separately, not included here. Targeted unmodified tale-test 9 9 completed Wind Harp.
