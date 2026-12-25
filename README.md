# Pirate World

[Trial version](https://aycooper1-png.github.io/Pirate-World/next/), where new things are tried first, with a save of its own · [how it is made](next/COLLAB.md) · [plan](next/PLAN.md) · [board](next/board/)

## Rust Divide

The mountains run over both poles and return along the joined left and right edges of the flat map. Drag the globe to follow the full circuit. The central channels are inlets. Cross the ridge on foot or tap the chart to reach the other sea.

## Globe and Stillwater Belts

Open Chart (M) and drag to spin the globe. Tap the visible hemisphere to travel, use + and − to zoom, or Fit to return to your meridian. Flat map shows every island at once. Local opens the detailed chart. The mint bands with gold edges mark the North and South Stillwater Belts around the Gilded Run. Crossing a belt changes the sailing location display. Sail speeds are unchanged.

East and west join. Crossing either pole turns the heading by half a turn and moves to the opposite meridian. The globe uses an orthographic projection of the original survey. Local terrain and distances still use the original planar coordinates. Run `node globe-test.cjs` for coordinate and boundary checks.

## Two looks

Open **Chart → Look** to switch between **Painted** (the default) and **Realistic**. The page reloads and you stay where you were. The choice is remembered on this device when the browser allows it. Add `&look=real` or `&look=painted` to any link to show one look without changing the saved choice.

Painted trees grow from tapered stems and forked branches. Leaf sprays have a fixed orientation in the world. Look through the flowering branches on [Petalwind](https://aycooper1-png.github.io/Pirate-World/?island=Petalwind&look=painted), or follow the shore on [Coconut Cay](https://aycooper1-png.github.io/Pirate-World/?island=Coconut%20Cay&look=painted). See orchard.js and botany.js for the geometry and textures. Run `node orchard-test.cjs` for geometry checks.

Painted uses the tricorn captain and fully rigged townspeople and travelers. The captain’s hat and hair turn with her head. Residents carry the tools and colors of their trades. The centaurs and alien envoys retain their own models.

Realistic adds photographed ground, brick, stone and bark, photographed leaves on grown trees, and a natural sky, sea and light. The current Realistic graphics are a work in progress. This character draft adds a bearded captain and refines hair, clothing fit and proportions for residents and travelers. See [character notes](CAST.md#realistic-characters). Geography, animals, boats and saves are the same in both looks. It costs roughly twice as much per frame as Painted, so choose **Graphics · Lite** if it stutters. Painted loads none of the new pictures. See the [independent review](REALISM-REVIEW.md).
Realistic vegetation includes jointed bamboo, palm fronds, ribbed cacti, gilled mushrooms, exposed roots and ground plants on the terrain slope. Compare [Orchid House before](gallery/bamboo-v23.jpg) and [after](gallery/bamboo-v24.jpg). Run `node vegetation-test.cjs` for mesh checks. See `wild-plants.js` for the procedural species.


- realism.js holds the switch, the picture layers, the light and the finishing pass. realism-world.js paints the land, buildings, sky and sea. photo-trees.js grows the trees.
- `textures/surface.jpg` stacks ten square pictures from top to bottom: grass, sand, cliff, paving, foliage, wood, roof tile, brick, sea and bark. `textures/normal.jpg` holds the matching relief. `textures/foliage.webp` holds the leaves, blossom and grass blades.

Credits: ground, sand, cliff and brick photographs come from [ambientCG](https://ambientcg.com) (CC0). The tree generator, its leaf photographs and its bark come from [EZ-Tree](https://github.com/dgreenheck/ez-tree) by Daniel Greenheck (MIT, see vendor/ez-tree/LICENSE). The roof tile, wood, sea, blossom and grass pictures were made for this game.

## Portraits and home worlds

Open the [atlas](https://aycooper1-png.github.io/Pirate-World/contact/) and use **Residents → Previous version** to compare the original and redesigned characters. The comparison photos load only here. In the game, use Chart → Field guide → Alien civilizations. The gate guard stays near the inlaid dial while the other residents go about their routes.

The design references are the owner's **What they look like** paintings in the [Game-Trial catalogue](https://github.com/aycooper1-png/Game-Trial/tree/73c1130d34b350cfcad6f03df936df5498a00daa/aliens/ref) and the home and technology illustrations. Geometry and lighting run in real time. The paintings are not loaded as game assets.

[Review of the ten redesigned civilizations](ART-REVIEW.md)

## First Contact

[Browse the atlas](https://aycooper1-png.github.io/Pirate-World/contact/) or open Chart → Field guide → Alien civilizations. Each of the ten non-monster entries in the [Game-Trial roster](https://github.com/aycooper1-png/Game-Trial/blob/73c1130d34b350cfcad6f03df936df5498a00daa/aliens/README.md) has a dedicated island. The seven peoples include proposed cultures. The three other intelligences have shore stations. Select the third destination and use its action button for a brief technology demonstration. These exhibits leave combat and progression unchanged.

Run `node contact-test.cjs` with the same Chromium and local server settings as the other browser checks. Add `--capture` to refresh the 30 atlas photos. The game never preloads these images.

See [the ten new islands and independent civic and visual grades](ALIEN-REVIEW.md) for the First Contact expansion.

## Daily life and graphics

[Play](https://aycooper1-png.github.io/Pirate-World/) · [Field notes with 12 game views](https://aycooper1-png.github.io/Pirate-World/fieldnotes/) · [Independent review](LIFE-REVIEW.md)

Open **Chart** to change the graphics setting. Lite reduces crowd size, vegetation range, model detail and resolution, and disables real-time shadows. Balanced starts with adaptive resolution and shadows. Ultra increases the resolution budget and shadow detail, extends vegetation coverage and adds costume and animal detail. Ultra uses more GPU time and memory. The setting is saved locally when the browser allows it.

**Chart → Field guide** offers a wildlife viewpoint for each island. **Visit a wanderer** shows the current stop or sailing destination when the guide opens. Sixteen original travelers stay local. Eight travel to a second market during each six-minute day. Market-to-ship transfers happen between scenes. Each ship crosses real open water. The guide briefly holds the traveler in view and then eases back onto the timetable.

The game animates the nearest active district. Local jobs, clothing, ages and proportions come from deterministic variations. Pauses represent work, meals and conversation. Overnight departures stand in for sleep. These routines do not simulate distant households, inventories or purchases. This pass leaves character creation for later.

Run `node quality-test.cjs`, `node visitors-test.cjs` and `node fieldnotes.cjs` with the game served on port 8765 and CHROME set. The last command refreshes the screenshot gallery.

## Previous character study

[Compare seven matched views](https://aycooper1-png.github.io/Pirate-World/portraits/) or open **Chart → Field guide → Visit a wanderer** in 3D. Each traveler has a home market. The Golden Oriole sails off Little Pearl. The guide puts you near the traveler in first person. Use the eye button or V to return to third person.

The game uses original geometry. No external model files or gallery images load during play. See the [character review](CHARACTER-REVIEW.md). Run `node visitors-test.cjs` with the game served on port 8765 to verify guide arrivals. For comparison screenshots, place commit c33430a in a sibling directory named `v17`, serve the parent on localhost port 8721 and run `node portraits.cjs` from `pirate` with CHROME set.

[Compare people, animals and trees](https://aycooper1-png.github.io/Pirate-World/living/) across six matched camera views. Read the [independent review](LIVING-REVIEW.md). The comparison images load only in the gallery. To reproduce these views with the setup below, put commit 078ecfd in the sibling directory `v16` and run `node living.cjs`.

[Play Pirate World](https://aycooper1-png.github.io/Pirate-World/) or [open the illustrated title screen](https://aycooper1-png.github.io/Pirate-World/title.html).

## Illustrated world

[Drag the before-and-after slider](https://aycooper1-png.github.io/Pirate-World/gallery/) across five matched frames. The gallery loads separately from the game. Try Glass Harbor for the redesigned traveler, Brasshorn for centaur portraits and Little Pearl for moving sea foam. The 3D renderer uses cel shading, distance-sensitive ink, layered clouds and painted surfaces. The overhead fallback keeps its existing style.

See the [design brief](ART-DIRECTION.md), [street review](ART-CIVIC.md) and [island grades](ART-VERDICT.md). To reproduce the gallery locally, place the original 6c22365 checkout in a sibling directory named `v15` and this version in `pirate`. Serve their parent on localhost port 8721, set `CHROME` as described below and run `node capture.cjs` from `pirate`.

## Wind spirits

Open **Chart → Field guide**, choose an island and select a landmark to travel there. A star marks the island’s wind spirit. Approach the landmark on foot or by chart to record the stop. The ten Ring islands share one itinerary. The 119 sightings combine 16 spirit designs with different flight patterns. In the overhead fallback the guide records stops without 3D animation.

Try [Wren Ring](https://aycooper1-png.github.io/Pirate-World/?island=Wren%20Ring&site=spirit), [High Veil](https://aycooper1-png.github.io/Pirate-World/?island=High%20Veil&site=spirit) or [Copperlight Harbor](https://aycooper1-png.github.io/Pirate-World/?island=Copperlight&site=anchorage). Shared links run as temporary previews. Use the normal game link to save your discoveries on this device.

See the [baseline assessment](CURATION.md), [building and settlement measurements](CIVIC.md), [architectural review](ARCHITECTURE.md), [independent comparison](VERDICT.md) and [future island review process](AGENTS.md).

## Exploring the Four Seas

In 3D, each island has three regions. Open **Chart → Local** for the current region, its neighbors and labels near landmarks. Travel from West Market to the Elder Tree in central Tanglewood and then to East Ward to pass from Horror through Haunted to Creepy. Petalwind blends Whimsical into Fantasy and High fantasy. Other islands include Dark fantasy, Celestial and the natural Wilds.

The gradients in realms.js use island coordinates. Their widths scale with island size. They affect sunlight, haze, the sky, plants, relief, architecture and wildlife. The update preserves the movement controls and saved locations.

- Hold the phone sideways. If the browser stays in portrait, the game rotates clockwise inside it. Use the fixed lower-left stick to move. Drag anywhere else on the world to look around, including while steering. In overhead mode, drag to pan and release to recenter. Tap Jump at the lower right on land or use Space. Buildings remain solid during jumps.
- On a computer, drag with the left mouse button or use WASD or the arrows. Right-drag to look around. Q and E turn the view. Use V or the eye button for first person.
- Walk onto water to board the boat and sail ashore to disembark. Choose **Fast sail** or press F to sail up to five times faster offshore. The boat slows near shore and disembarking resets the toggle.
- Open Chart or press M. Tap land or water to travel immediately. A solid landmark can shift your landing to the nearest clear ground. Zoom and drag the chart for precision or choose a name in Find an island. Choose **Local** for an island map. Tap a district or landmark dot for a view on approach, then explore on foot. **Fit** restores the world view. In portrait, north points right.
- New voyages start at Petalwind. The game translates your previous v2 position to the expanded chart. Saves use pirate-world.v3. The previous save stays intact.

The 246,400 by 176,000 world contains 119 named islands plus the Rust Divide. Its 883 marked locations include repeated types of towns and landmarks. There are 47 tidal channels. The larger islands mix settlements, natural formations and monuments while the ten Ring islands are small stops on the water. Find long-necked grazers at Sugarcap, climb Halcyon Rise for a high view, or watch the sea from Frostglass at sunset. A day lasts six minutes. Wildlife and distant floating gardens are scenery.

**Find an island** lists each architectural influence and takes you to a settlement where available. Append `?island=Copperlight&site=town` to open a street view. The 32 styles are fictional interpretations, including speculative Sea Peoples designs. Multiple islands can share a tradition.

Tallgrass prairie, mangroves, red rock scrub, tundra, bamboo, savanna, cloud forest and cypress groves bring different landforms and vegetation. Walking slows on slopes and difficult ground. Follow roads, planks and stone paving for an easier crossing. Sailing speed is unchanged.

Each of the 32 regional styles has a distinct wildlife trio. Try Copperlight for a raccoon, a cat and a pigeon, Brasshorn for a horse, a yak and an eagle, or Greenhook for a monkey, a monitor lizard and a hornbill. Look near market streets and in clearings. These animals are decorative and never block travel. Each trio can now appear alongside a local adult and its young. Look for snow hares in cold regions, sun hares in dry country, red pandas in the woods, shellbacks near tropical shores, glow moths in luminous regions and pangolins elsewhere. The game reuses one group of five nearby animals.

Street length and the number of lots vary with island extent, available dry land and the local settlement pattern. Commercial centers grow denser than camps and ranches. Look for small brown dots on the local chart. They mark residential lanes branching from existing roads. Each house faces a path and the last pair of buildings marks the end of the lane. Visit [Copperlight](https://aycooper1-png.github.io/Pirate-World/?island=Copperlight&site=lane) and [Petalwind](https://aycooper1-png.github.io/Pirate-World/?island=Petalwind&site=lane) to compare. These are fictional settlement sizes. The survey checks town plots for overlap and keeps roads open.

Watch for butterflies or dragonflies inland, bats after dark, crabs on warm shores, and flying fish, dolphins or orcas offshore. Six mountain profiles share eroded ridges, textured rock and climate-dependent colors. Layered cloud cover and fine ground details use one generated grain map.

[Petalwind at sunset](https://aycooper1-png.github.io/Pirate-World/?island=Petalwind&site=anchorage&light=sunset) and [the moonlit harbor](https://aycooper1-png.github.io/Pirate-World/?island=Petalwind&site=anchorage&light=night) open offshore without moving your saved voyage. The sun, crescent moon, moving shadows and reflections follow the six-minute cycle. Watch for shooting stars on clear nights.

Look for striped stalls, fruit displays and flower planters in the markets. The walking residents and moored boats are decorative. The new 3D details load with nearby districts and shorelines.

Follow the local chart roads from markets to manors, orchards and landmarks. The 98 harbor towns have walkable piers. Petalwind, Copperlight, Glass Harbor, Gale Abbey and Marigold Court have walled capitals. Buildings are exterior scenery.

## Scenic visits

These links start separate, playable visits. Visits do not save over the regular voyage.

- [Vermilion Court on Petalwind](./?island=Petalwind&site=Vermilion%20Court)
- [Petalwind harbor](./?island=Petalwind&site=Harbor%20Market)
- [Ribbon Falls on Petalwind](./?island=Petalwind&site=Ribbon%20Falls)
- [Copperlight at sunset](./?island=Copperlight&light=sunset)
- [The aurora over Frost Arch](./?island=Frostglass&site=Frost%20Arch&light=night)

## Design

The player-supplied chart and [Artur’s map](https://thelibraryofohara.com/one-piece-world-map/) informed the broad geography. The coasts, names, symbols and models are original. The Four Seas surround a busy equatorial passage with calmer belts on either side.

The references included [sky voyages](https://www.viz.com/manga-books/manga/one-piece-volume-25-0/product/2002/digital), [exaggerated proportions](https://one-piece.com/anime/207/index.html), [prehistoric wildlife](https://one-piece.com/character/Bronte_Zaurus/index.html), [island ecology](https://one-piece.com/anime/420/index.html) and [designing views from above](https://www.nintendo.com/us/whatsnew/ask-the-developer-vol-9-the-legend-of-zelda-tears-of-the-kingdom-part-3/).

The [anime art team interview](https://www.onepiecepodcast.com/oda/4eagt9h3f7k6gkqogmnrq5w3e5ofuw) and [water city episode](https://one-piece.com/anime/229/index.html) informed the expansion’s palettes and skylines. The game uses original, procedurally constructed assets.

## Field guide

In 3D, check the local chart for hints about the inhabitants and legendary animals. Visit a market or dock to see the residents. The creatures are peaceful and you can pass through them.

- Look for Cloudwings at Aerie, Boughkin at Green Cathedral, Prismfolk at Frostglass and Caplings at Velvet Glen. Pedestrian counts reflect street length, district use, island size and building traditions.
- Brasshorn is home to centaurs, Greenhook to reef folk, Giantfoot to giants and Lockheart to dwarves. Visit Sugarcap, Nacre Key, Crane Palace and Sage Hollow to see how proportions and walking styles vary.
- Look for unicorns in Petalwind, watch for dragons over Firebell and follow the griffins circling Aerie.
- There are 31 permanent offshore habitats, including just two mermaid locations. Sharks, whales, sea serpents, krakens and grove-carrying turtles can also turn up on longer crossings. Watch for leaping fish and passing flocks.

Try `?island=Brasshorn&site=people`, `?island=Petalwind&site=legend` or `?island=Tanglewood&site=waters` for a closer look. See bestiary.js for habitat assignments and waterfront.js for residents.

## Development

Serve this directory on port 8765. The checked-in world.js is ready to play. Game Trial opens this site separately without loading the renderer into its own page.

- seas.js defines the geography and overhead scenery. voyage.js handles input, the chart, travel and saves.
- scenery.js streams nearby terrain and vegetation. settlements.js, wonders.js and voyager.js supply the models. The renderer uses Three.js (MIT, see THREE-LICENSE.txt). Install the pinned dependencies listed in build.sh and run `sh build.sh` after editing the renderer. Commit world.js and update the script version in index.html.
- WebGL 2 enables 3D. Use `?flat=1` for the fallback overhead view. Both views share the chart, coastlines and save.
- Run `node survey.cjs` with Node 24 to check sites and channels. With the server running, install Playwright and Chromium and run `node test.cjs` and `node test3d.cjs`. Set CHROME for a custom browser executable.
