# Independent artwork review · v15 to v16

**Release recommendation with caveats. 68 A, 51 B.** I graded the change in what a player can see. An A requires at least two substantial visual improvements, such as a more expressive traveler and more legible street architecture. B means one clear improvement, including cases where haze or lighter tones diminish the gain. Mere recoloring would earn C, no improvement D and a material regression F. I found no C, D or F in these matched views. This pass leaves earlier exploration and civic concerns open. See [the previous verdict](VERDICT.md) and [the civic reassessment](ART-CIVIC.md).

## Evidence and limits

I captured matching WebGL frames for all 119 islands at 376 × 222 in Chromium. For each pair I checked the island, site, player coordinates, camera angles, clock and frame dimensions against the preserved v15 build. I used a fixed random seed and default zoom. Day, sunset and night samples used 1.9, 83.5 and 180 seconds respectively. The time and weather were held constant within each pair. The renderer itself changed the lighting. I reviewed paired contact sheets plus individual examples. These are one selected viewpoint per island, not a visual walkthrough of every district. The rebuilt bundle differed from the tested candidate only in whitespace.

- I repeated nine views at 390 × 844, including Petalwind, Tanglewood, Copperlight, Wolfsnow, Firebell and Wren Ring. The traveler’s hat and scarf still read against the waterfall. The eclipse streets retained useful blue detail, and the Ring’s bells remained identifiable.
- At Petalwind I sampled a complete walking cycle at eight phases, the side view, first person and boat. Articulated limbs and a face replace the two illuminated dots. The compass connects the costume and sail. A pedestrian can still obscure the player in close views, particularly near the market. Fine strokes can alias against the sky. This was a sampled pose check, not continuous motion analysis.
- The bright end needs restraint. At Blue Drift, the share of pixels above 246 on a 0–255 luminance scale rose from 9.2% to 20.4%. The snow and cloud tops lost detail, though the huts, route and central figure remained readable. At Torii Reach and Moondrop the hull gained definition while the far shore lost contrast. I would adjust highlight compression before adding further glow.

## Rendering cost

I counted actual WebGL draw calls and triangle submissions, including instances, shadow draws and the final screen pass. Across all 119 landscape samples calls increased from 18,123 to 18,807 (+3.8%) and triangles from 40,050,717 to 41,546,647 (+3.7%). Local increases were larger. Smugglers Bell rose from 329,314 to 438,513 triangles (+33%). Basilisk submitted the most triangles in both scans.

For the two portrait checks below I used a 390 × 844 touch viewport at pixel ratio 1. Each build ran twice in a candidate, baseline, baseline, candidate sequence with ten measured frames after an initial render in each run. Values are medians, with a synchronous pixel read for timing. Draw counts are rounded ranges where frames differed.

| Location | Calls v15 → v16 | Triangles v15 → v16 | Software frame time v15 → v16 |
|---|---:|---:|---:|
| Marigold Court, largest settlement by building count | 129 → 138 | 185,028 → 202,329 | 201 → 169 ms |
| Basilisk, heaviest sampled landscape geometry | 145–146 → 154–155 | 621,876 → 650,009 | 407 → 281 ms |

SwiftShader runs on the host CPU. The lower measured times do not establish a phone speedup. The new renderer replaces multisample antialiasing with an extra depth and color pass. GPU bandwidth, heat, battery use, sustained frame rate and low-memory behavior still need testing on physical phones.

## Per-island decisions

In the table, harbor views face land from the sea. Spirit views face the selected landmark. The remaining views use the local market or government district. [Open the comparison gallery](gallery/index.html).

| Island | View | Light | Grade | Observation |
|---|---|---|---|---|
| Petalwind | Spirit | Day | A | The waterfall stands apart from the flowering banks, with crisp carp contours. |
| Orchid House | Town | Day | A | Shaded window frames and branching blossoms keep the central street clear. |
| Red Lantern | Harbor | Day | B | A sharper mast and layered water help. The distant roofline softens. |
| Springtide | Town | Day | A | Colored window edges and long shadows separate the homes from the avenue. |
| Coconut Cay | Spirit | Sunset | B | The sunset shell gains texture, though the rays still blend into it. |
| Greenhook | Town | Day | A | Blue ambient light retains wet timber detail without losing the lamps. |
| Sweetwater | Harbor | Day | B | Broken strokes give rough water a clearer direction. |
| Little Pearl | Town | Day | A | The modeled clothing and angled shadows separate the huts from the traveler. |
| Halcyon Rise | Spirit | Night | B | The gold orbits remain clear. Blue fill makes the foreground less severe. |
| Wind Harp | Town | Sunset | A | More legible stairs and roof planes frame the setting sun. |
| Aerie | Harbor | Day | B | White water around the hull reads well. Distant cliffs lose definition. |
| Copperlight | Town | Day | A | Recessed windows and lit corners better establish the industrial street. |
| Lark Quay | Spirit | Day | A | The field catches light beneath the bright pennants. The traveler stays distinct. |
| Smugglers Bell | Town | Day | A | Windows and sharper gables divide the surrounding row of similar houses. |
| Low Lantern | Harbor | Sunset | B | The cloud bank gains volume. The coast recedes behind strong haze. |
| Green Cathedral | Town | Day | A | More edge detail on stepped roofs and better street lighting. |
| Tanglewood | Spirit | Day | B | The butterfly gateway retains its scale. New ground flecks soften the approach. |
| Sage Hollow | Town | Day | A | The canopy and lifted shadows separate distant houses from bare branches. |
| Glass Harbor | Harbor | Night | B | Fine wake lines stand out against the darker night water. |
| Bellwater | Town | Sunset | A | Window recesses and a redrawn sky make the rainbow street more specific. |
| Spindrift | Spirit | Day | B | The kite’s edge holds up against a complicated storm front. |
| Rainsong | Town | Day | A | Long shadows and brighter silhouettes bring the square into focus. |
| Moondrop | Harbor | Day | B | Water patterns clarify the foreground. Distant port contrast drops. |
| Nacre Key | Town | Day | A | Facade seams and strong shadows make the narrow approach easier to follow. |
| Wolfsnow | Spirit | Sunset | A | A brighter track and blue shadow edges reveal the arch approach. |
| Hailstone | Town | Day | A | Cold window highlights and shaded wall panels reinforce the northern town. |
| The White Choir | Harbor | Day | B | Better sail and water definition. Bright snow softens the horizon. |
| Cold Lantern | Town | Day | B | The central path stands apart from gray ice, with restrained tonal change. |
| Brasshorn | Spirit | Night | B | A lighter foreground keeps the dark mill blades recognizable. |
| Rainwick | Town | Sunset | A | Detailed timber walls and framed panes replace flat street fronts. |
| Hush Cove | Harbor | Day | B | The new cloud profile strengthens the skyline. The far shore looks faint. |
| Stag Hill | Town | Day | A | Stronger light on round roofs and fuller orchard crowns. |
| Frostglass | Spirit | Day | A | Frost facets and the character silhouette separate better under the aurora. |
| Lunar Shale | Town | Day | A | Blue foundation shadows and window geometry add scale to the snowy street. |
| Aurora Needle | Harbor | Sunset | B | A subtler hull silhouette against more layered sunset reflections. |
| Beacon Spire | Town | Day | A | Window detail and broad projected shadows break up the red roofs. |
| Gale Abbey | Spirit | Day | B | The ruined arch keeps its clear gold rim against rain. |
| Lockheart | Town | Day | A | More precise windows and trim improve the dwarf-scale street. |
| Winter Post | Harbor | Night | B | The wake and sail outline stand out. Fog obscures the treeline. |
| Pale Orchard | Town | Sunset | A | Colored light on the open square reinforces the new fabric detail. |
| Thundercap | Spirit | Day | A | Richer foliage frames the kites and light separates the foreground grass. |
| Firebell | Town | Day | A | Better definition around the eaves and volcano-lit clothing. |
| Black Kettle | Harbor | Day | B | Rain streaks and the rim of the hull remain clear against gray water. |
| Cinder Lock | Town | Day | A | Cool wall detail survives beside the hot windows. |
| Ember Gate | Spirit | Sunset | B | The skull reads strongly in the orange field. The lighter haze reduces drama. |
| Basilisk | Town | Day | A | Painted building shadows and distinct garments restore detail in the eclipse. |
| Oldgrowth | Harbor | Day | B | Dark water gains texture, while forest detail recedes behind haze. |
| Banyon | Town | Day | A | Edge lighting and window details separate the dark roof rows. |
| Verdant Teeth | Spirit | Night | B | The glowing road helps the player find the arch beneath heavy rain. |
| Ravenport | Town | Sunset | A | Window frames and roof contours remain readable in dim weather. |
| Gold Coin | Town | Day | A | Window trim and long grass shadows distinguish the pale boxy homes. |
| Bosun | Town | Day | A | New panes and the portrait treatment make the broad avenue feel populated. |
| Sundial | Spirit | Day | B | Backlighting supports the orbit shapes. Bright clouds compete with them. |
| Farwatch | Town | Day | A | Richer textures underfoot and newly shaded walls separate the open square. |
| Sunspill | Harbor | Sunset | B | The ship’s stern reads more clearly against the sunset waves. |
| Salt Vault | Town | Day | A | The broken light along the avenue and finer eaves strengthen the market. |
| Sandbar | Spirit | Day | A | Light across the sloping trail and stronger shell contours help orient the viewer. |
| Needle Bay | Town | Day | A | Detail inside the brown wall faces survives against the spare landscape. |
| Prickly Key | Town | Night | A | The lit avenue and defined window areas frame the starry sky. |
| Needle Eye | Town | Sunset | A | Cast shadows and roof profiles frame the setting sun. |
| Crown of Ice | Spirit | Day | B | The clearer arch silhouette holds against the bright aurora. |
| Blue Drift | Town | Day | B | The outfit and entrance shadows read well. Snow and clouds lose highlight detail. |
| Siltwater | Harbor | Day | B | The distant haze increases, but water detail defines the sailing approach. |
| Iron Locks | Town | Day | A | Sharper brickwork and small windows reinforce the tall urban canyon. |
| Old Wharf | Spirit | Sunset | B | Warm light catches the ground beneath the shell, keeping a dark route legible. |
| Crane Palace | Town | Day | A | New branching foliage and red facade details flank the open avenue. |
| Torii Reach | Harbor | Day | B | The hull holds against bright surf. The far hillside loses considerable detail. |
| Flower Drum | Town | Day | A | Lifted shadow detail and decorative eaves emphasize the lantern street. |
| The Singing Reef | Spirit | Night | A | The harp stands out under the aurora and the grass separates from the path. |
| Bellshell | Town | Sunset | A | A clearer foreground outfit and warm window light flank the rainbow road. |
| Spiral Reef | Harbor | Day | B | The wave structure separates the hull from the line of pink trees. |
| Lantern Shell | Town | Day | A | Lit walls and strongly projected roof shadows keep the central route readable. |
| High Veil | Spirit | Day | B | The waterfall edges survive strong haze. The whale is still small. |
| Nimbus Hall | Town | Day | A | Castle-like roof details and deeper wall shading improve the skyline. |
| Cloudbell | Town | Sunset | A | Surface detail on domes and sunset shadows give the open plaza structure. |
| Sugarcap | Town | Day | A | Window edges and colored shadows sharpen the timber-frame town. |
| Pepper Pot | Spirit | Day | A | Layered foliage and bright individual grasses distinguish the mill clearing. |
| Velvet Glen | Town | Day | A | The new cap and face silhouettes stand out between deeply shaded houses. |
| Night Beacon | Town | Night | A | Blue fill reveals dark street facades without drowning the violet lamps. |
| Evensong | Town | Sunset | A | Window recesses and stronger sunset shadows frame the route. |
| Wren Ring | Spirit | Day | A | Shaded shell segments and new figure detail hold in portrait as well. |
| Swift Ring | Spirit | Day | B | The harp outline stays clear against the fine sky texture. |
| Petrel Ring | Spirit | Day | B | The orbits and pillars retain contrast under the moon. |
| Osprey Ring | Spirit | Day | B | Ground shadows reinforce the windmill approach. The palm still overlaps the mill. |
| Tern Ring | Spirit | Sunset | B | The flower silhouette still reads against the more structured sunset clouds. |
| Albatross Ring | Spirit | Day | A | The sunlit ruin edges and shadowed grass better define the crossing. |
| Heron Ring | Spirit | Day | A | More defined foliage and lit ground give the orchid grove depth. |
| Egret Ring | Spirit | Day | B | The kites stand out under the layered clouds. |
| Swan Ring | Spirit | Night | B | The pool of light below the traveler helps navigate the dark approach. |
| Loon Ring | Spirit | Sunset | B | Additional ground shading supports the icy gate in low sun. |
| Giantfoot | Harbor | Day | B | The wake reads well. The distant forest becomes a pale mass. |
| Fern Hollow | Town | Day | A | The camp gains richer projected shadows and more expressive figures. |
| Lost Orchard | Spirit | Day | B | Brighter ground separates the lotus from the path in the eclipse. |
| Silk Lantern | Town | Day | A | Colored trim and window details reveal the large shaded wall panels. |
| Honeycomb | Harbor | Sunset | B | A finer sail edge separates from the layered dusk clouds. |
| Marzipan | Town | Day | A | Warm-lit street fronts and detailed roof edges suit the festive avenue. |
| Blue Lichen | Spirit | Day | A | The path catches reflected light and the arch retains cold shadow detail. |
| Dusk Atoll | Town | Day | A | Dark timber faces separate from small luminous window openings. |
| Archive Bay | Harbor | Night | B | Reflected light improves the sail silhouette above dark waves. |
| Moonmarket | Town | Sunset | A | The remodeled clothing and wall panels read clearly under purple light. |
| Torch Hollow | Spirit | Day | B | A bright foreground trail reveals the furnace silhouette. |
| Flint | Town | Day | A | Better camp profiles and directional light mark the avenue through the dust. |
| Sunken Choir | Harbor | Day | B | The sail and new wave contours remain clear across the glare. |
| Hollow Reef | Town | Day | A | Denser window detail and cleaner path edges distinguish the harbor homes. |
| Mirage | Spirit | Sunset | B | The path remains visible beneath the warm backlit hourglass. |
| Marigold Court | Capital | Day | A | Strong lighting on the gate and detailed characters make the courtyard readable. |
| Saffron | Harbor | Day | B | The stern outline stands out as the dusk shoreline fades. |
| Jawbone | Town | Day | A | Dark walls retain their shapes and the central street is easier to see. |
| Sand Viper | Spirit | Night | B | Better ground shadows outline the trail under the dark windmill. |
| Oasis Gate | Town | Sunset | A | Masonry detail and a long band of sunset light lead toward the central tower. |
| Starlight | Harbor | Day | B | A better-defined sail and richer water lead toward bright cliffs. |
| Wanderers Rest | Town | Day | A | Orchard shapes and projected shadows make the lane less flat. |
| First Light | Spirit | Day | B | The waterfall remains legible, though the blue tones are less isolated. |
| Crown of Wind | Town | Day | A | Contrasting windows and shaded base courses give the avenue scale. |
| Dawn Prism | Harbor | Sunset | B | The mast outline and water detail survive the pink glare. |
| Saltglass | Town | Day | A | Framed windows and stronger near-field light improve the straight market road. |
| Pearl Bank | Spirit | Day | B | The lotus stands apart from the dark sky above brighter grass. |
| Azure Gardens | Town | Day | A | Window detail and cool fill distinguish the house fronts under storm clouds. |
| Drift Crown | Harbor | Night | B | The glowing stern and whitecaps remain distinct in the storm. |
