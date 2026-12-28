# 030h · Curved rails on visiting ships

The three neutral visitor decks on trial main (Hearthbell, Blue Cant and Patchwake) now have continuous hull sides, tapered bows and curved rails. Longitudinal planks follow each deck to the rail. The existing asymmetric fixtures, ladders, exits and foreground lighting still define the visitor layouts. The same curve now stops foot movement where the rail is drawn. Holds and the own/enemy deck layouts use their existing paths.

[Patchwake overhead in Painted](shots/030h-patchwake-painted.jpg) · [Patchwake overhead in Real](shots/030h-patchwake-real.jpg). The photos use the existing camera tilt and zoom controls after boarding. Captain Sabine's separate rename is in #89 and the name in these photos predates that change.

Build and fleet layout checks passed. Sampled both banks of every available visitor deck to confirm the rail blocks movement and the deck just inside it is walkable. Six phone-sized Chromium visit routes passed in the two orientations, including the actual movement into the curved Patchwake rail, the fallen rig, quests, save/reload and return to one's own wheel. Physical device performance has yet to be tested.

Scope is the three visitor vessels present in merged `6923409`. When Crownhold #87 joins, add the same outline construction to its command platform, keep its separate main-deck stair fields, and retest all three levels. Reconcile source files with #88 and #89 and rebuild the numeric-cache bundle after approval.

## Joined collision correction

The merge at `99e8b68` kept the curved outline and draw calls, including both open Crownhold decks, but restored the old tile check inside `deckBlocked`. This follow-up reinstates the same approved outline predicate for movement and saved-position restoration. Holds still use their room tiles. The regression samples points just outside each hull that the old tiles include, so it cannot pass by checking only straight midship rails. In the Patchwake touch walkthrough the actual cave collision callback blocks all 110 such points in both orientations.
