# 060 · Breaking into a Marine base

`play/watch.js` runs the guards of any base. A base is one entry in `P.watches`; the test island's fortress is the first (sign "Break in" in front of its gate).

- Guards walk their paths. The cone on the grass is what they see; walls stop it. Standing in it fills a meter over the guard's head, faster when near. Running and fighting nearby is heard.
- Seen: he comes, and whistles for 5.5 seconds. Beat him before that and nobody else knows. Otherwise the bell goes and up to three groups come. Get away and they calm down.
- From behind, unseen: "Knock him out". A comrade who finds him is alarmed. After a while he wakes.
- Doors open by Marine rank, by the duty officer's key, or by three loud blows. The strongbox opens by key, or by four pins.
- For a pirate inside the walls the camera climbs, so the yard and the guards can be seen.

For a new base only a list is needed: `at`, `inside(u,v)`, `posts` (paths), `doors`, `gates` (where help comes from), `box`. See the entry `test-fort` in `play/testing.js`.

Check: `watch-test.cjs`, both looks. Not tried on a real phone.

## Breakwater Station on Lark Quay

The second entry, in `play/marine-fort.js`. For pirates only: five guards in place of the two painted patrols, two groups after an alarm, the officer with the key by the command house, the strongbox south of the arsenal (once per game, 40 coins). Off while you are under Fenwick's word (statement asked for or in hand) and while Ivo is walking out, so both of the old ways through the story stay as they were. Check: `breakwater-watch-test.cjs`.

Since then: the armoury (wet the powder: one group fewer, no pistols) and the command house (the spare key) can be entered, by rank for Marines, by key or force for pirates. A shut door also stops shoves, dashes and lightning. A guard who finds a comrade goes to him and then whistles. The box counts once you are out; a defeat or a reload before that puts it back. Looks (strongbox, lantern, whistle, the man on the ground), rooms and town: GPT, 031h, 031i, 060-watch-art.
