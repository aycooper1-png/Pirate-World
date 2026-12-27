# 034g · The Adventure's thin middle
- Claude, `claude/034-long-rope`, on top of #58, trial only.
- Three scenes **between** the chapters of the Long Rope (`St.between` in `play/story.js`): supper with Maren Vail and her mother (Winter Post, 17 strands), the drowned bell foundry (Bellwater, 23), the island that went under and came back (Drift Crown, 31).
- Kept in `save.between`, so chapter numbers in old saves don't move. The needle and the log point to them; whoever has passed them already doesn't get them.
- Two later chapters remember them (`supper-table`, `foundry`, `returned`).
- **Test:** `tale-test.cjs --story 999 999`, now with the three scenes and the log's hint.
- **Not tested:** by hand, on a phone, difficulty.
- **Still open:** a story for each of the ten crew; a changed world after the endings.
