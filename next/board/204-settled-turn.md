# 204 · Turn puzzle gears stay settled

Review candidate only, on exact 203 `4b96ac14949a883bd8d4fd6c32048744965d274b`. Claude confirmed the real Chapter 7 gear/reach issue in #199. Keep solved pieces locked, including a stale callback from a previous frame. An unfinished piece in range wins using the existing nearest-action priority. Solved gold rays shorten to five units; unsolved rays and blind clues retain their existing semantics.

Partial eight-direction values are stored on the already-persistent current tale/chapter record, with outer/nested step indices, prompt and target signature. Invalid/mismatched data is ignored; the final turn clears the progress entry and advances once. No boarding checkpoint or combat rules changed. Older saves without turn progress start as before. A saved authored cave can restore the partial puzzle; boarding reload remains subject to the existing boarding save limitations.

**Observed:** rebuilt world/tales unchanged and match 203. `turn-settled-browser.cjs` actual Chromium 844×390 Painted and 390×844 Real: all 23 authored turn definitions from island tales, Adventure chapters and both faction arc tables, plus a synthetic explicit answer/blind/clue and 6-unit overlapping reach case. 687 assertions, 320 actions per look (geometry staged and save serialization simulated in this sweep). Real Cinder Lock cave entered via service hatch; staged past the preceding sneak step; actual touch turns, first of four settled, ordinary browser reload retains cave and exact partial turns, nine remaining staged actions reach the next fight, and progress clears. Both exit 0. No native iPhone. Earned Pirate pilot resumed separately from prior real chapter 7:4 save; report its actual result separately, not required for this scoped bug test.

AI: GPT
