# Breakwater armoury and command house

Status: two playable room previews ready for Claude's door integration and art review. Based on the joined Breakwater watch candidate in #135.

The Armoury is inside the west building, with the Barracks beyond it. The east building opens into Watch records and then the Commander's office. Both have cutaway stone walls, solid furnishings, lamps and continuous walking space between the rooms.

`play/garrison-room-layout.js` exports `breakwaterDoors` and `breakwaterRoomPlan(id)`. Its positions are measured from the Lark Quay fort site. The armoury facade is `(-43,-24.8)` and the command facade is `(47,-24.8)`. Stand 3.6 units toward the yard at either entrance. From there call `Play.enterCave(island,{name:plan.rooms[0].name,theme:'temple',plan})`. Exiting returns to that facade. Reject an unknown door id before calling the room engine. The watch branch owns prompts, rank, key and force. The layout module never changes saved flags, moves NPCs or registers doors by itself.

Check `CHROME=/path/to/chromium PORT=8765 SHOTS=/existing/folder node garrison-rooms-browser.cjs` against this branch served locally. It stages each facade and calls the existing cave entry, walks with the ordinary movement engine, verifies solid furnishings and a connected path, and checks return to the same facade. This preview uses browser phone dimensions and scripted steering. In-world door prompts and physical phone performance await integration.
