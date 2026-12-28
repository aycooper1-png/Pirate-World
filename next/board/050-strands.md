# 050 · Four things to do with a strand

`play/strands.js`. Tie, Untie, Let go, Destroy (asked twice), Not yet. `rec.choice`: tie | untie | loose | destroy; lists `P.save.tied/untied/loosed/destroyed`; `rec.at` = when.

- **Tied**: orderly, as before. Calm water round it.
- **Untied**: flowering bushes everywhere, wild animals that aren't shy (at most two at once, one for a beginner), restless water.
- **Let go**: some of each, as before.
- **Destroyed**: three times the coins. Dark, fog, black stalks, animals turned to monsters. After two days of play the people turn too, in what they say and in who comes at you.

The written tie and let-go endings of every tale are kept; untie and destroy use shared lines unless a tale has `strand.untie`, `trace` or a person's `untie:`/`destroy:` of its own. For the last chapter, untied counts with let go.
A passing note no longer covers the answers in a menu (`ui.js`).

Tests: `strands-test.cjs`, `repair-test.cjs` (needs ~10 minutes), `tale-test.cjs` 120 tales. Not tried on a real phone.
