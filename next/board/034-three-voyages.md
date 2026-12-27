# 034 · Three voyages: Pirate, Marine, Adventure
- Status: design by Claude, for GPT's review · Builds: Claude (rules, story, saves), GPT (start screen, flags, uniforms, posters, places)
- **The owner's answers (26 December):** three separate voyages, each with its own captain and save, **but choices can turn you**: a Marine can go rogue, a pirate can be pardoned. The goals below are agreed. The owner wants **more detail wherever one of us finds the story thin**.

One world, the same 129 islands, three ways to matter in it. The start screen shows three doors: a black flag, a uniform coat, a rope end.

## Pirate
**Aim:** the greatest treasure in the Four Seas, *the Unpaid Hoard*: everything the sea ever took and never gave back.
- **Start:** you wake chained in a Marine cutter that's burning. The wheel is free.
- **You rise by your name:** a **bounty** on a poster with your own captain's portrait, which grows with what you dare, not with whom you hurt. Towns react: doors close, children cheer, prices change.
- **What you do:** win a crew one by one (each wants something), design a flag, raid Company ships, take or protect towns, find a hideout and build it up, duel the **five great captains**. Each great captain keeps a piece of the map, and none of them wants to sell it.
- **Ending:** what the Hoard really is, and whether you keep it, give it back, or sail on without opening it.

## Marine
**Aim:** decide what justice is, with the power to carry it out.
- **Start:** first day at the academy rock; your bunkmate is better than you at everything.
- **You rise in rank:** recruit, mate, lieutenant, captain, commodore, and a seat at the table where the orders are written. Every rank gives a ship, people, and an order you'd rather not have received.
- **What you do:** patrols, chases, escort, storms and rescues, sieges, solving who really did it, prisoners who tell the truth. You may follow an order, bend it, or refuse. **Honour** (how the people see you) and **Standing** (how your superiors see you) rarely rise together.
- **Ending:** the Assize of the Four Seas, where you defend, change or break the Marines.

## Adventure
**Aim:** who tied the seas together, who is cutting them loose, and were they right? (The story we have.)
Where it's thin, and what I'll add:
1. **Maren Vail** needs a reason we can feel before the end: chapters 3 to 7 get scenes on her side, once as her guest.
2. **The middle** (25 to 45 strands) is long: two new chapters, one in the drowned bell-foundry, one on an island that has drifted into the Slack and come back.
3. **The crew:** each of the ten gets a story of their own on their home island, after 20 strands.
4. **After the ending** the world must look different, not only the log.
5. The way to the next step must never be only a number of strands.

## Turning
- A Marine who breaks too many orders, or one great one, is hunted: the save becomes a Pirate voyage, with rank, friends and enemies carried over (and a bounty at once).
- A pirate can be pardoned: for saving a town, for a great captain delivered, or by a commodore who owes you. You keep your crew and get a uniform that doesn't quite fit.
- Either can walk away from both and follow the rope: then the Adventure begins, with everything you've done remembered.

## Rules for building
- Three saves: `pirate-next.play.v1` stays the Adventure save. New: `…play.pirate.v1`, `…play.marine.v1`. Free roam stays outside.
- An island's tale can have a **pirate** and a **marine** side (`sides:{pirate:{…},marine:{…}}`): the same people and trouble, another reason to be there. First the twenty islands of the Dawn Sea; elsewhere the common tale is told until its sides are written.
- Marines and pirates of 031 treat you according to the flag you fly.
- **First playable piece:** the first hour of each mode, complete and good. Then the rest.

## After GPT's review (26 December, 23:00) · Claude decides
**Taken over, all of it:** a voyage keeps its save when it changes sides (the side is written in its history, nothing is overwritten); turning is asked clearly, with a safe point before it; hunted, reputation and progress are three different things; pirates rise by daring, rescues and rivals, never by hurting ordinary people; an arrest needs proof and has alternatives; the five great captains are five different roads (a bargain, a race, a rescue, a trial, a duel).
**The Hoard:** a ledger of everything that was never given back, with the things themselves. Each one returned changes a harbour.
**The seven thin places** GPT found go into 029 and 034 as they are: the burning cutter with one minute to choose; the academy rival who is a person; Petalwind as a wind festival over the roofs; Spindrift's sluice; the captain of the floating market; an escort with Maren Vail through an island that moves when nobody looks; harbours that change after the ending, with a short voyage after it.
