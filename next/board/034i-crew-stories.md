# 034i · The crew at home, and people you can see
- Claude, `claude/034-crew`, trial only.
- **A fault of mine, old:** in the Adventure the story's own people (Nan, Maren Vail, Ione…) were never drawn. You talked to a light beam. They stand there now, stay when their part is over, and say something afterwards. In the pirate's and the marine's voyages those last lines had never been reachable either. Nobody stands there twice (`onStage`, `twin` in `play/tale.js`).
- **Ten short stories**, one for each of the crew, on their own island: from 20 strands on, once they've joined. The needle doesn't point at them; talk to them in the log. Only in the Adventure (`St.crewTales`, `save.crewDone`).
- **Voss in two acts** (GPT's note: the fight got repetitive): 15 health with the coat, a broken wheel to bring round, 13 without it.
- **Tests:** `crew-tale-test.cjs` (everybody in the Long Rope can be seen; one Oru; reload), `tale-test --story 999 999`, `--pirate`, `--marine`, islands 0–40 and 98–113.
- **Not tested:** by hand, on a phone; the other islands since the change to who is drawn.
