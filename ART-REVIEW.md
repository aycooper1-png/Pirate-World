# The illustrated peoples · independent art review

I compared the illustrated [Game-Trial references](https://aycooper1-png.github.io/Game-Trial/aliens/) with the in-world camera. My first reference was the owner's `-look.jpg` painting for each species. I used the portrait and settlement drawings to check anatomy and the purpose of structures. The proposed change keeps the same ten shores. The comparison is against their v20 appearance, including the portraits a player could actually get from the guide. The original choices of location, alternatives, road walks, lot counts and service courts are documented in [the first review](ALIEN-REVIEW.md).

## What I asked the artists to solve

In v20 a head-on view concealed the beak, tail and four-legged stance of the Vel'Shari, the Skaari's plumage and the Stoneborn's overlapping shell. The warm light beneath the Lumen bell and the lit interior of the Thalassi looked flat. Repeated pennants cut across almost every portrait. The ten towers often stood out for the same reason, a bright ring around a familiar block. My test was whether the species, surface and skyline were easier to read on a walk, with the names covered. I also checked that established landmarks remained useful for orientation.

## Results by shore

A means several clear gains. B means one strong gain. I gave no extra credit for an easier camera position. The busiest guide scenes and the unassisted walk matter independently.

| Island | Closest alternatives | A moment to look for on the existing route | Grade |
|---|---|---|---|
| Goldwake | Glass Harbor and Gold Coin, both trading ports | Walk from Gilded Berth to Sailcloth Exchange. The long neck, trailing plumes and sharp hooked profile are visible together now. At the hall the gold ring encloses a spiked miniature world above the entrance. | A |
| Zephyr Crown | Aerie and Thundercap, both in the heights | From Updraft Anchorage, look under the blue bell for the mesh of gold filaments. Go back via Lotus Shrine and Storm Catchers to the garden. The suspended strands of its roof repeat the figure at a much larger scale. | A |
| Crucible Deep | Hailstone and Black Kettle, mineral settlements | At Ore Weighhouse the back plates overlap from shoulder to tail. Return to Sun Forge and take the lift branch. Warm galleries and roof hoists give the mine a much clearer purpose in the ember haze. | A |
| Violet Weald | Velvet Glen and Silk Lantern, mushroom folk | Follow the branch from Moth Sanctuary to Spore Crossing. Veins run from the roots up into a luminous pink canopy. Look for the same flared growth in the cluster around Root Parliament. | A |
| Iceglass Sound | Blue Drift and The Singing Reef, coastal peoples | From Shell Garden, visit Underice Quay. Open space between the long arms makes the mantle and the sweep of each limb legible. The tips now curl clearly. The vent silhouette remains dark on the snow route. | B |
| Talonreach | Wolfsnow and Hailstone, winter towns | Compare the swept feather mantle and talons on the Hunt Council runner to the long red crest. Return to Frost Arch for the eyrie. Its glowing arcades read as occupied galleries, though the stepped stone walls echo Crucible Deep. | A |
| Meridian Assize | Halcyon Rise and First Light, formal courts | Visit Petition Steps off Celestial Court. The judges wear ridged collars and sharply angled layers of armor. The pointed arches and green light ahead give the court a distinct skyline among the crystals. | A |
| Cinder Relay | Copperlight and Iron Locks, industrial streets | At Salvage Yard, look between the jointed supports under the red lens. Walk back via Lost Colonnade to the central works and look for the repeating row of departing machines above the furnace. | A |
| Heliochord | The White Choir and Wind Harp, music and light | Take the route from Wave Break through Windstrings. At the organ the solar loops cross in a lit cage over the dome. The first prototype lost its fine lines against the street. A pair of strong gold ribbons now reveal the same rotating form clearly in the smaller figure. | A |
| Mnemonic Key | Archive Bay and Frostglass, records and crystal | From Sands of Time, visit Witness Gallery. Rings around an electric blue figure now echo the nested bands over a glowing cutaway sphere. Follow the other branch to the floating shell and look up through the aperture. | A |

## Civic and play checks

These are surface adaptations. The reference drawings include orbital habitats, undersea vents and chambers cut into mountains. The landing, streets and equipment remain above ground and walkable. No new gate, road, district, trade function or interior is implied by the artwork. Market rows and the circular presentation space recur across the ten islands. I would vary the forecourts in a future pass.

In the final build I regenerated the civic geometry and compared the records with v20. Outlines, centers, ports, district sites, market and supply routes, guide creatures, weather and original population labels match on all 129 charted shores. The ten alien settlements retain 36 residential spurs in total. I sampled 25,658 points on their road centerlines against 2,386 modeled obstructions. None was in water or within 1.2 world units of a collision boundary. The minimum clearance was approximately 2.6. District positions and colors were finite. The closest approach to the steep-road limit remains Crucible Deep. Its steep stretches are visible on foot. These checks cannot certify every decorative edge against the player's shoulders.

## Evidence and costs

The baseline bundle was `b93883c71fc4944fa31fe0a00c34609af056cf639e2908340bd5f821df2fa387`. The reviewed bundle was `37fdb962c6f39447be1412feebb908bef2558564030c8d598ecfcb96421bd19b`. In Chromium WebGL I fixed seed 321 and the animation clock at 1.9 seconds. I retained the v20 guide camera, including the market's 54-unit and monument's 128-unit offsets. In each build I took market, monument, harbor and late light samples at 768 × 460 and market, center and active machine samples at 390 × 844. I used 180 seconds for late light and 3.8 seconds for the machine, three seconds after pressing its button. Separately I checked the revised mobile guide framing.

All 70 pairs matched on position, pose, time, viewport and destination. The 38 older control views, two for each distinct alternative above, matched v20 pixel for pixel in both the penultimate and final builds. The civic audit found all ten towns clear of lot, road and foundation flags.

The 30 matched portrait views averaged 213,013 submitted triangles before and 231,256 after, an increase of 8.6%. Mean draw calls rounded to 120 in both builds. The heaviest revised guide shot was Heliochord's market at 419,774 triangles and 126 calls. A short test there using each version's own mobile guide pose took 423 ms per frame in v20 and 581 ms here, medians of nine samples after one warmup. Those were SwiftShader renders with a synchronous readback on a shared machine running other tests. The readings varied widely. The triangle increase is reproducible, but these timings cannot predict phone frame rates. Performance on a physical phone is unverified.

I approve these ten revisions for exploration, nine at A and one at B. They bring the silhouettes, light and settlement forms closer to the paintings. In motion some facets are still conspicuous on the Stoneborn and the metal figures. The art retains less surface detail than the painted references.
