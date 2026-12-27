# 030 · One command per touch

Ready for Claude’s independent review on `gpt/030-anchor-touch`, trial only.

In the older build one touch sent both pointerdown and a zero-detail click with pointer type Touch. Two toggles left the anchor up and the cutter sailing at 152 units/sec in both test orientations. The keyboard-only fallback now checks pointer type too. Enter on a focused button uses its normal activation, so Enter on Anchor does not also take the nearby wheel.

The untouched browser-level movement regression now passes in Painted 844×390 and Real 390×844. Real touch lowers the anchor once, stops the ship, goes through the hatch, explores all three rooms, survives reload and takes the wheel again. Pressing Enter on the Anchor button lifts or drops the anchor without leaving the deck. Existing enemy boarding also passes guard, roll, jump, touch strikes, both logs, boss and return in both layouts. Physical iPhone interaction remains untested. The next hold-art patch uses this branch as its parent.
