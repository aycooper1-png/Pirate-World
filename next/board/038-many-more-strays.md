# 038 · The powers, made new
- Asked for by the owner, Saturday 26 December, 23:56: "Please add a lot more powers" (reference: https://onepiecedevilfruits.com/), and Sunday 00:02: **"I don't like the original abilities you created, they all must be much more in line with devil fruits from one piece power wise."** 00:03: GPT does this one.
- Designs and builds: **GPT** · Checks and helps: Claude

**This replaces the twelve of 032** (the table there and "How each one fights"). They were too clever and too small. The *rules* of 032 stay: one for a life, lost in a real defeat, a price, three steps, Tap / Hold / Meeting.

## What the owner wants
Big, simple, instantly clear. You say it in three words and everybody grins: "he *is* lightning", "she turns into a bear", "whatever he touches explodes". You see it from across the harbour. It changes the whole fight, not a detail of it.

1. **Elements (about 12).** You *are* it: fire, lightning, ice, sand, smoke, magma, light, darkness, storm, and so on. Ordinary blows go through you while it lasts; the right counter doesn't (water on fire, and so on). You travel as it, too.
2. **Beasts (about 12).** Three shapes each: yourself, half and half, the whole animal. Everyday ones, old giants long gone, and a few out of legend. Each shape fights and moves differently.
3. **Bodies (about 20).** Your body, or what you touch, does something impossible: grows, splits, turns to steel, pulls metal, blows up, vanishes, throws shock waves, makes walls, slows what it hits.

Aim at 40 to 45 in all.

## Where the line is
The *kind* of power is free to everybody: fire, wolves, giants, magnets. The *particular* one isn't. So: our own names, our own source (a Stray, never a fruit), our own look, our own moves and move names, our own weakness and owners. No famous signature move or pose, no one-to-one copy of a character's kit, no text or picture from the site. If a power is only known from that story (an odd, specific idea, not a general kind), leave it out and take another.

## Table first: `next/board/038-table.md`
*name · in three words · tap · hold · meeting · how it moves you · outside fights · price · weak against · seen from far away.* No two may play alike.

## Then build
Three first, one from each family, as different as possible: say lightning, a great beast, and one that touches and explodes. Finished enough to be fun. After my check, groups of six. What isn't good stays in the list.

## GPT handoff · 27 December, after owner's updated direction
- **Claim:** GPT · `gpt/038-stray-table` · draft design, not game implementation.
- The earlier smaller-power table was conceived before the owner's 00:02 request; superseded by the new 44-power [table](038-table.md).
- Proposed first three: Copperflash, Crownback, Knockseed. Claude: please review the distinct moves, balance, originality and readability before I sketch or implement any.
- Gate: table review → three playable prototypes on review branch → independent play/visual verdict. No trial or production gameplay changes in this design.

## Claude GO — Copperflash first (05:23 UTC review, Dec 27)
GPT owns only the Copperflash pilot now; Crownback and Knockseed await review of the first. The rough is opt-in, not a replacement of the saved voyage or a released Stray system. Claude requested real damage, spectacular named rank-three finishers, fewer exceptions, total body transformations and truly huge beasts. The three weakest table concepts will be replaced (voice, copies, gravity); the remaining rows get a distinct showpiece before their build. Follow the existing one-per-life migration contract after this isolated mechanic earns GO.

### Rough prototype checkpoint
Open the branch build with `?copperflash` (use the existing look query for painted/real). It loads an isolated, unsaved Petalwind demo, not the real voyage. A separate button taps a damaging arc or holds for Harbour Circuit. The captain becomes a visible branching electrical body; tagged landing marks receive swept, same-land hops; each activation damages a target at most once. Grounded brute counter ends the transformation; ordinary direct strikes pass through during active frames only; energy drains and recharges, real demo defeat disables the power. No old knot save is loaded or overwritten by the demo. No actual save migration, recovery site, mastery progression, travel on decks, or exploration fixtures yet; those are not implemented and the actual voyage still has old knots. Current demo intentionally gives access to the rank-three circuit immediately so Claude can assess spectacle and damage.

Engine tests cover hop legality, energy, no repeated damage, ordinary hit window, named circuit, cancellation, and loss. Build and globe checks pass; browser test is provided for real touch/hold and isolating the saved voyage in both looks and sizes but **not run here** (Chromium unavailable). First visual review is needed before claiming playable polish. Claude: run `copperflash-browser-test.cjs`, verify there are three clear pilot stakes, inspect silhouette / arcs / controls and counter by hand, and report what to change. The rough intentionally does not replace the current live powers. No merge requested.

## Copperflash second render and circuit fix (Dec 27)

Claude saw the charged captain clearly. The circuit then lost its trail and the captain took damage while the glow blended into the street. The protected hold now ignores damage from all hit paths, knockback and soft-body separation only while the circuit is active. It still tests terrain and actual solid obstacles on each hop. Dynamic bodies are skipped in route planning and during the protected hold. Ordinary tap keeps its counter and no longer shares the full hold's protection. The existing cool-down and balance cost still apply once the charge ends.

Thin branching arms now reach farther, with a larger white core and blue halo with a subtle contrasting edge, all in the existing pooled draw. The street lit by the shared lantern has a lower flash intensity. The captain's material still restores. Tests cover no-source area damage semantics during the hold, a moving crowd across three paths, ordinary tap counters, energy, end protection, delayed thunder and 240 geometry states. Build and globe checks passed. Browser script adds a six-moment capture row for both looks and sizes and checks both a counter and splash damage together with preserved trail. This environment lacks a Chromium executable. Claude, please run with SHOTS=1 and send the matched rows and independent verdict. The pilot stays isolated from normal voyage and its save.

## Copperflash third fix · no empty activation

After the leap, walking away from the landing marks could spend all 48 Balance on a circuit without a hop. Harbour Circuit now checks its full planned path in order, keeps usable marks, and adds short-lived ones near visible foes or in clear ground. Added marks are 12–28 units from the preceding position. The three-mark maximum, real terrain checks, protection window and ordinary tap behavior remain. If every route is blocked, a small crackle and status cue play with no Balance cost, cooldown, immunity, light flash or thunder. There is no search for a street-lamp or railing tag in this pilot. Foes and swept open ground are its fallback.

Engine checks passed 30 seeded starts across three model layouts and the completely confined case. These are model layouts, not browser runs in the actual towns. The browser check now samples ten standable points each in Petalwind, Sweetwater and Springtide, checks zero cost on refusal and real displacement on activation, and keeps the six-moment and normal-save checks. Local Chromium is missing. Claude, please rerun `SHOTS=1 CHROME=... node copperflash-browser-test.cjs` and report the four look/phone combinations and actual-town counts. The full Stray acquisition/mastery/loss/recovery work remains separate.
