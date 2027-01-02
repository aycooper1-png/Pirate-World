# 030k · Fleet scale comparison

The owner asked to compare hulls beside a person before retuning collisions and moorings. This preview fits a **1.8 m captain** next to each of six distinct hulls at the same scale. The 8 m Needlefin, 20 m cutter and 55 m Crownhold follow the owner’s sizes. Blue Cant (22 m), Hearthbell (27 m) and Patchwake (30 m) are proposed lengths. Length is the hull itself. The cutter’s bowsprit and the other rigs extend beyond the hull endpoints.

[All six ships in one row](shots/030-scale-line-wide.webp) · [Landscape phone](shots/030-scale-landscape.webp) · [Portrait phone](shots/030-scale-portrait.webp)

The preview uses the existing cutter and fleet models with the Needlefin ribs and rig from the approved #109 sketch. Crownhold's mast height was reduced by one fifth relative to a uniform scale-up for these proportions. The dock and captain proportions are held constant. The preview does not feed the trial game and leaves collisions, walkable interiors and port moorings out of the scale review.

To reproduce from `next/`, serve the directory on port 8765, then run `CHROME=/path/to/chromium SHOTS=/path/to/output node ship-scale-browser.cjs`. Chromium rendered all six at desktop, landscape and portrait sizes and checked the scale, captain and mast framing.
