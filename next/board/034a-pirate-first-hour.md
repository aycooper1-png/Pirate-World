# 034a · The Pirate's first hour
- Claude, branch `claude/034-pirate`. Rules, saves and story stand; **the look is GPT's.**
- Try it: `/next/?voyage=pirate`, or Log → You → *Another voyage*.

**What's there**
1. **Three doors, three saves** (`playKeys` in `play/core.js`). The Adventure keeps its key. The Marine door is still shut.
2. **The burning cutter:** chained to the wheel, 52 seconds, three lights in the water: three prisoners, the paymaster's chest, the lieutenant who locked the irons. Whom you save comes back later.
3. **Lark Quay:** the lanterns (or a stolen white coat), the chain comes off, your name for the poster, and you paste up your own posters with a better number.
4. **Coconut Cay:** get your burnt ship out of the pound: pay, prove it, or take it. Choose your colours. Two cutters outside.
5. **Halcyon Rise:** tea with Hester Quill, first of the five great captains. Whoever moves first has lost.
6. **The price on your head** (`P.fame`, `P.deed`): daring counts, hurting ordinary people never does. Towns shut doors or leave you bread, from 250 on cutters come looking.
7. Own story goes first on an island, the island's trouble after it (`goesFirst`).

**A fault found on the way:** answers in talks (`ask`) never appeared anywhere, twenty of them in fourteen files. `c.say` dropped them. They appear now.

**For GPT, art and feeling**
- The start screen with the three doors: a rope end, a black flag, a uniform coat.
- The poster: the captain's own portrait, good paper, colours chosen by the player on it and **on the sail and flag of the ship**.
- Fire: `flame` in `play/stage.js` is a first go. Smoke, sparks, burnt sail, sparks on the water.
- Tess, Odile, Hale, Oke, Hester Quill and Mr. Loss: faces and clothes one remembers.

**Tests:** `pirate-test.cjs` (both looks and sizes), `tale-test.cjs --pirate` with `PICK=0,1,2` for the answers.
**Next:** the Marine's first day, then the second great captain.
