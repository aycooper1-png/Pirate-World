# 048 · Fit the ship at port

Playable follow-up to the approved [shipyard sketch](https://github.com/aycooper1-png/Pirate-World/pull/106). Open **Shipyard** at the gangplank or on your own fully moored deck at an island with a port. The Ship page links to it at the same moorings when another harbour action has the prompt.

The yard previews the actual cutter model. Turn it by dragging or with **Turn ship**, and use **Compare current** to see the fitted ship from the same angle. **Fit changes** is the only action that charges coins or changes the ship. Purchased parts can be removed and refitted without paying again.

| Part | Alternate fit | Coins |
| --- | --- | ---: |
| Hull | Fuller trade hull | 44 |
| Sails | Twin teal sails | 28 |
| Cannons | Plated battery | 34 |
| Rudder | Fan rudder | 21 |
| Figurehead | Brass lantern | 15 |
| Colours | Wine and cream | 0 |
| Flag | Chevron | 0 |

The trade hull is fuller below the existing deck. The deck, hold, stairs, hatch, ladder, mooring and wheel keep their existing dimensions; the second mast sits ahead of the walkable bow. The fit has its own save field. Existing hull, sail and cannon levels, current hull health and default voyage heraldry are retained. Ship performance upgrades still use the Ship page.

## Repeat the checks

Serve `next/` on port 8765 and run `CHROME=/path/to/chromium node next/shipyard-browser.cjs`. That test uses actual touch at 844×390 Painted and 390×844 Real. It verifies all seven differences on the model, wallet, compare, purchase and reload, the gangplank and scene transition, reset, the same fit at three ports, and denial inland. The port sweep seeds arrivals at each real port's gangplank. It does not sail between those ports. Physical handsets were unavailable.

There are also deck, masthead and sea regression scripts. The sketch remains useful as a design record on its own branch.

| View | Fitting the ship | Aboard at the new fit |
| --- | --- | --- |
| Painted landscape | [Yard](shots/048-painted-yard.jpg) | [Deck](shots/048-painted-aboard.jpg) |
| Real portrait | [Yard](shots/048-real-yard.jpg) | [Deck](shots/048-real-aboard.jpg) |

Both touch walkthroughs passed. Copperlight, Petalwind and Orchid House opened the yard, and the seeded gangplank sweep found the prompt at every port. The deck layout, full deck/hold and masthead walkthroughs passed, plus the 40-trip sea regression. Built with Three r170 and esbuild 0.28.2.
