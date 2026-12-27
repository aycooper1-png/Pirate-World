# Tales: one file for each island
`tales/NNN-name.js` (NNN = the island's number) calls `tale('Island name',{…})`. `npm run build` joins them into `tales.js`; nothing else has to change. The machine that runs them is `play/tale.js`. The three first ones (000, 011, 012) are the examples to read.

**What every tale needs** (a generated paragraph is not a tale): a **rule** that is true only here and that you feel in your hands; a **face**; a **sight**; a **danger**; a **secret** that changes what you thought was going on; a real **choice** at the end, where both answers are right and both cost something; a **trace** for each answer. Vary the order and the kinds of step: no two neighbours the same shape. Some islands should have no fight, some no one to talk to. Funny ones, sad ones, about eight that frighten. No names, powers or plots from other works.

**Voice.** People speak briefly, concretely, a bit sideways. Nobody explains the plot. One joke is worth three adjectives. No "ancient evil", no chosen one. Lines under ~260 letters: it's a phone.

```js
tale('Name',{
 rule:{say:'One sentence, shown in the log.', …effects},   // play/rules.js
 come:['Optional lines when you land the first time'],
 rumour:'What sailors say about it (used by bottles, traders, Oru)',
 people:{key:{name,role,at:'town+20+10',look:{coat:'#hex',hair:'#hex',style:0-23,seed:1-900,body:'human|giant|dwarf|broad|slender|reach|reef|plume|moss|gem|grove|stride|centaur'},
   idle:['before the end'],tie:'after tying',loose:'after letting go',after:'after either', kind:'cat' (an animal instead), size, gone:true (never drawn)}},
 steps:[…],
 strand:{at,text,lines:[],q,tieSay,looseSay,tieNote,looseNote,tie:[],loose:[]},
 trace:{tie,loose}, pay:60, knot:'gull', join:'bram', lead:[['Other island','why go there']]});
```
Without `body` people look like the island's own people. If the strand is let go, the rule ends too, unless `rule.keep`.

**Places** (`at`): `center town town2 port capital manor farm falls lotus kites windmill orchid harp moth forge nautilus fossil ruins orrery icegate hourglass` (those the island has, see seas.js; a missing one becomes some other site), `shore1…9`, `wild1…9` (away from buildings), `high` (a high point), `sea1…9` (off the coast), each with an offset: `'falls+20-30'`. In a cave: `start a b c d end`.

**Steps** (`do`), all with `text` (what the screen says; keep it short) and optionally `lines`+`who` said first, `pay`, `flag`, `if`/`unless` (a flag), `met`/`unmet` (another island's name: the step is only there if that island is settled, or only if it isn't), `rule` (changes the island's rule from here on; `null` ends it):
| do | what | fields |
|---|---|---|
| talk | speak with someone | who, lines, ask:[{say,note,reply:[],flag,pay,need (a flag: only then the answer is offered),run}] |
| tell | narration | who (a name), lines |
| go | reach a place | at, within (seconds), late, prop |
| use | do something there | at, prop, label, sound |
| find | gather | n, near (place or list), prop, each:[notes], hidden, grab:'label', trap:{foe,n,on}, spread |
| fight | | at, foe, n, waves, with:[foe,n], boss:'Name', epithet, hp, size, ways:['charge','slam'], call:[foe,n], shout |
| defend | hold a thing | at, prop, time, foe, n, every, hp, shout, lost |
| race | gates against the clock | to:[places] or at+gates+gap, time, prop, rival:true or a creature |
| order | touch in the right order | names:[], answer:[indexes], clue, verb, prop, foe, near/at |
| repeat | listen and play back | at, n, length, prop, verb |
| turn | turn things to their posts | at, n, prop, verb, clue |
| sneak | past watchers | at, n, foe (who comes) or none (start over), eyes (creature), caught, prop |
| carry | | from, to, prop, care:'hit|jump|run', time, foe, warn, drop |
| chase | catch what flees | at, what, n, v, range, each |
| follow | walk with or after someone | who, to:[places], talk:[], v, secret:true, foe |
| still | don't move | at, time, show (creature), count, foe, moved |
| lure | bring a creature | from, to, what, n, herd:true (it flees you), bite, v |
| listen | hot and cold search | at, range, label, prop, sound |
| ride | something carries you, you steer; it can't be failed, only done well | at, to:[places] (the way there, cut at `long`), on (what carries you), label, shout, high (above the ground), v, wide, gust, fly:true (up and down too), rocks (n, jump or steer), water:[behind, ahead], n + prop (what to catch), each:[], all, some, chase |
| lead | somebody walks behind you to:[places] and vanishes if you look round | from, to, show, look, prop (your light), says:[], turned, far, near, gap, v |
| board | come alongside a ship that runs, hold her, go over; steps play in her hold | at, ship, v, hold (seconds), steps, dark, size, shout, says:[], over, out |
| regatta | a race under sail right round the island, against a ship that uses the wind | gates, ship (company, raider, ghost, crown), v, shout, go, says:[], late |
| balance | the ground tips; run to keep it level while two people cross | at, pair:[two people], time, says:[], over |
| watch | look at something | at, of, show (creature), time, size, lift |
| answer | a riddle | who or at+prop, q, options, right (index), yes, no, foe |
| give | pay coins | who, coins, kind:[what they say if you can't] |
| below | a cave with steps of its own | at, theme:'cave mine crypt hold temple ice root lava library reef slack dream', name, dark:0-1, size:2-5, steps, label, out |
| sail | buoys at sea | to:['sea1','sea2'], time, prop, each |
| sink | a fight at sea | at:'sea2', foe:'cutter raider ghost crown serpent arms leviathan fin', n, boss |
| hour | change the light | to:'night dusk dawn noon free', lines |
| wait | | time, text |

**Rules** (combine): `light` (high slow jumps) `heavy` (no jump) `flip` (left is right) `speed:.8` `hour:'night'` `tone:'#hex'` (a tint) `dark:0-1` `fog:.002` `fogColor` `hush` (no sound) `dread` (drained colour, low drone) `ice` (you slide) `wind:{every,force,dir}` `roam:{foe,n,every}` `echo:{after:5}` (your own past walks behind you) `haven:{prop,tint,gap}` (shelters everywhere) `meter:{name,up,rate,fall,hurt,foe,warn,say}` with up = `run move still jump away haven open near high low loud always gaze` (`gaze` = looking toward the middle of the island) `pulse:{every,warn,len,safe,hurt,push,foe,cue,say,sound,boom}` with safe = the same words.

**Foes:** hound boar cat bull stag rat lizard crab spider beetle crow moth bat wasp ray jelly wisp slack drowned shade bride golem brass ice scarecrow puppet mossman snake eel worm slime cap urchin; people: cutter gunner wrecker brute duelist guard monk hunter. `shade`, `bride` and `scarecrow` move only while you look away.
**Props:** the names at the top of `play/stage.js` (chest crate bell beacon lit stone lamp sign flower book egg cage lever flag mirror net kite drum statue clock jar mushroom feather fish shell key letter mask anchor gem fire cart boat wreck crown lyre pod gear grave table seed bones rope tomb shard post knot bridge), tinted with `tint`, `tint2`.

**Check:** `node tale-lint.cjs` finds missing places, people and leads. `node tale-test.cjs 24 40 --story` plays islands 24–40 and the main story by itself (server on 8765, `CHROME` set). It proves a tale can be finished, not that it is any good. Play it.
