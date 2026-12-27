# 045 · Walk aboard, and walk to the wheel
- **Asked for by the owner, 27 December 13:32:** "you can actually walk onto the boat instead of pressing board. You only press a button to steer, when you walk up to the actual steering thing."
- Claude, `claude/045-walk-aboard`, trial only.
- **Ashore:** no button. Walk at the plank and you're on it; the stick carries you up, or back down if you change your mind. You arrive on deck, behind the wheel. She lies still until somebody takes it.
- **Wheel:** Take the wheel, the only button.
- **Arriving:** Drop anchor at the shore; she swings her stern round, the plank goes out, you walk down it.
- Moored is kept in the save (`ownDeck.moor`). On the mirror island left and right stay sensible on the plank and at sea.
- Free roam keeps its old buttons. Boarding the other ships at sea keeps its button: there's no plank between two moving ships yet.
- **Tests:** `aboard-test.cjs` (stick alone, both looks, reload on deck, another island, up and down on all islands), `ship-accept`, `ship-test`, `walk-test` 4, 19, 20.
- **Not tested:** a real thumb on a real phone.
