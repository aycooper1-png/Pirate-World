# 030e — Fleet pilot: Blue Cant cutter and Hearthbell trader

Following Claude's 10:48 GO on #74. Two original distinct neutral vessels with navigable decks and lower holds. Trader contact unlocks repair (8 coins once when damaged) and rumor; Marine cutter allows a papers check and a lead. Each has two NPCs and four deck stations, three below-deck stations; distinct profile, geometry and cargo/service furnishings. Approach at sea, match course and drift speed, board or hail via action button: contact is physical, not a teleport prompt at long range. The hull pushes back when overlapped. Return to your own wheel from the visitor deck. Saved visits remember deck/hold, local position, spoke-to state and original sea position/course; reload restores the visit.

[Browser capture sheet: two ships/decks/holds, both looks](shots/030e-fleet-pilot.jpg)

Grid reachability: Blue Cant deck 4,188 and hold 1,536; Hearthbell deck 6,614 and hold 1,565; 11 alongside geometry cases. Four interactive browser routes passed on f3b489e, including actual steering into alongside, touch action, walking to NPC, trade choice, deck reload, walking through hold, reload below deck, climb and return to wheel. Source-joined cleanly with 9c8483b's Cloudkeel, ice body and grounded Keel changes, rebuilt and retested. Browser tests seed offshore encounter and advance frames deterministically; no physical phone or long voyage spawning audit. These are neutral visitor vessels, not new player-owned ships or enemy battle replacements. Existing ship renderer and hostile encounter flow remain. Trial only. If joining later power PRs preserve their stage/core hooks, increment cache versions, rebuild world.

Next fleet slice: Patchwake stronger asymmetry/broken mast, Crownhold taller, remaining individual vessels.
