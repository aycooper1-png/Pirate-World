# Life on the islands · independent review

**Approved for release.** I found multiple substantive gains on 74 islands (A) and one clear gain on 45 (B). No island fell below B. I reviewed the shared changes without editing the game. The comparison uses v18 at `0ea95f2f02aa749f86a3d148cacb0c62571261a8` and v19 with world.js SHA-256 `25b3adfb2beaf97cd7ccc5c363d0f41ba4dba82a2ae043e128f263f244a41571`.

The most convincing change happens at walking distance. You can often pick out someone's job from a basket, sleeves or apron before you see their face. A second encounter after dark shows how much the square empties. In the early draft, residents too often occupied the same space around a stall. I requested a revision and retested the staggered movement and side steps. There are still close passes. Tall or broad figures can fill the first-person camera, particularly at Halcyon Rise and White Choir. Some hats and coat cuts recur across distant ports.

## Where to look

- Petalwind, Orchid House and Red Lantern all use lanterns and a busy central street. Approach the stalls from the landing. Compare the trader's basket and red wrap at Petalwind with the layers and headwear at the other markets. Look up from the stalls at Petalwind for the blossom fox. Taking the same flight shortcut at Aerie and Tanglewood reveals the broad cloud manta and angular dusk wyvern. Their flight profiles are easier to distinguish against open sky than against a roof.
- Copperlight, Iron Locks and Marigold Court reward the route from port through the market to the seat of government. Compare the coats and front panels against the built-up street, then return at night to see the change in foot traffic.
- Wren, Swift and Heron share a sparse ring layout. Walk in toward the landmark, starting at Shell Garden on Wren. Watch the lantern koi against the opening, compare the wyvern at Swift, then approach from the opposite side on Heron. The ordinary distant overview alone would have been insufficient evidence of improvement. Each of the ten rings got a closer comparison. Keeping the centers wild makes the flyby easier to see.

## What I checked

I compared 119 pairs of Chromium WebGL landscape views at 450 × 284, seed 321, 2.82 seconds, matching camera, light and time. The market view looks between stalls from the first town at local offset (+1.35, +24). I used the lookout on the rings. I also compared a second set at 360 × 232 and 1.9 seconds, and closer inward-facing ring views at noon, 1.18 seconds, offset (+6, +123) or (+6, −123) on Heron.

Additional checks covered 12 paired portrait scenes at 390 × 844, 12 paired night scenes, 22 animal views, six close flyer views and all 25 current visitor guide stops. Some wildlife was distant. Looking up close showed the biggest gains in silhouette. No new island or route was proposed. Earlier geography and closest-island comparisons still apply.

**Civic check.** The two civic samples matched byte for byte across 119 records, including 17,344 buildings, 257 towns, 98 ports, 471 residential lanes and five capitals. Petalwind retains its capital, port, farm, two towns and ten residential lanes among 354 buildings. Orchid House has 320 buildings and a manor. Coconut Cay has 75 buildings, while Marigold Court has 415. No change to climate, materials, foundation placement, road layout, gate clearance or supply paths emerged from the comparison. The 19 existing steep-road and 17 supply flags remain in the civic review. This was a comparison of the plans and sampled access, not a walk down every lane.

**Visitors.** I sampled each of 25 routes every tenth of a second over 360 seconds, giving 90,000 observations. The 24 walkers include eight with overseas trips, such as Taro Venn between Coconut Cay and Moondrop. The Golden Oriole is the mail ship. Route centers and meeting points stayed on their intended surfaces. Land centers and meeting points cleared fixed district circles by at least four world units. The closest sampled ship center was about 305 units offshore. The guide holds a visitor for seven seconds and rejoins the clock over fourteen. Departures and arrivals are scheduled transitions. The game does not show boarding or a continuous walk to the ship. Visitors reuse travel boats and paths.

**Crowds.** I sampled 109 first markets separately every five seconds over a 360-second cycle. At noon and midnight the v18 totals were 1,026 and 1,026 visible residents. Balanced now gives 1,026 and 313, Lite 714 and 267. These totals combine separately loaded markets. Night absences, watch duty, pauses, gestures and paired conversations suggest routines without simulating homes or an economy.

For each visible pedestrian I checked for another later in the list within 1.2 units. Counts were 534 of 73,872 in v18, 2,294 of 55,679 in the first candidate and 26 of 54,675 after revision. No final sampled center entered a fixed collision circle. This does not rule out clipping between samples or overlaps with limbs, clothing or the player.

## Rendering cost

| Paired samples | v18 draws | Balanced draws | v18 triangles | Balanced triangles |
| --- | ---: | ---: | ---: | ---: |
| 119 landscapes | 14,567 | 15,230 | 41,938,299 | 42,511,581 |
| 12 portraits | 1,600 | 1,691 | 4,010,863 | 4,068,145 |

These are summed scene counters including shadows. Landscape draws rose 4.55% and triangles 1.37%. Portrait draws rose 5.69% and triangles 1.43%. Night triangles fell 0.58%. At Petalwind in a 390 × 844 viewport with device pixel ratio 1, Lite rendered 339 × 734 with 91 draws and 234,422 triangles, Balanced 390 × 844 with 151 and 480,496, Ultra 526 × 1,139 with 160 and 649,874.

Two warm Node runs per build gave median street updates of 29–41 microseconds in v18 and 23–25 in Balanced. This isolated placement and terrain sampling with lightweight construction substitutes, excluding rendering and the first update. These checks cannot establish frame rate or heat on a physical phone.

## Island decisions

Each note highlights the clearest change or remaining limitation across the sampled angles. The grade also considers motion and the change of daily activity.

| Island | Grade | Observation |
| --- | --- | --- |
| Petalwind | A | Basket and red wrap. The market is less uniform. |
| Orchid House | A | Pale tunic, satchel and contrasting blue trader. |
| Red Lantern | B | A long coat changes the narrow silhouette. |
| Springtide | A | Gold sash and differences in age and clothing around the cart. |
| Coconut Cay | A | Brighter collar and less obstruction along the lane. |
| Greenhook | A | Diagonal wrap, cuffs and new reef clothing. |
| Sweetwater | A | Hand basket and varied sizes in the square. |
| Little Pearl | A | Basket, apron and broad hat identify the trader. |
| Halcyon Rise | B | A clearer shoulder and coat, but a passerby can fill the frame. |
| Wind Harp | B | Longer drape and fuller avenue. Close view still cuts off the head. |
| Aerie | A | Foreground sash and pannier shape stand out in the rain. |
| Copperlight | A | Cap and double row of buttons read as a uniform. |
| Lark Quay | A | Pale short coat and hand basket. |
| Smugglers Bell | A | White apron, conical hat and basket. |
| Low Lantern | B | Gold-edged dark clothes give the broad figure definition. |
| Green Cathedral | A | Crossed panels and a clearer path through the crowd. |
| Tanglewood | A | Lower street obstruction and distinct pale shoulder wrap. |
| Sage Hollow | B | Belt and shoulder detail read in the shadows. |
| Glass Harbor | A | Full red drape and head wrap against the light stone. |
| Bellwater | A | Pale work apron, hat and blue sash. |
| Spindrift | B | Heavier clothes distinguish the reef worker. |
| Rainsong | B | A clearer tunic outline but the near view clips the face. |
| Moondrop | B | Hat and wrapped collar stand out in the dim market. |
| Nacre Key | A | Longer paneling, gold belt and tall headpiece. |
| Wolfsnow | A | Winter collar, basket and contrasting sizes. |
| Hailstone | A | Apron, basket and layered cold-weather dress. |
| The White Choir | B | Giant’s winter belt and cuffs. Near view clips the head. |
| Cold Lantern | A | Long orange coat, sash and winter headwear. |
| Brasshorn | B | New shoulder and belt detail on the riding silhouette. |
| Rainwick | A | Long sleeves, tall hat and a busier lane. |
| Hush Cove | A | Green crossing sash and basket stand out beside the timber huts. |
| Stag Hill | B | Collar and belt vary across the centaur group. |
| Frostglass | A | Stronger shoulder silhouette and richer winter layers. |
| Lunar Shale | B | Better contrast on the dwarf’s scarf and gold trim. |
| Aurora Needle | B | Coat gives the tall figure a clearer waistline. |
| Beacon Spire | A | Long wrap and broad hat beside two distinct sellers. |
| Gale Abbey | A | Hand luggage and new dress beneath the abbey lights. |
| Lockheart | B | White coat reads on the dwarf even at street scale. |
| Winter Post | A | Winter hem, cuff lining and varied coats in the crowd. |
| Pale Orchard | A | Winged trader in red with a headpiece and contrast collar. |
| Thundercap | B | Larger shoulders and layered cold-weather tunic, close framing tight. |
| Firebell | A | Stronger hem pattern and dark tunic under red light. |
| Black Kettle | B | Gold band and warm red suit stand out on the small figure. |
| Cinder Lock | B | Purple outfit separates from the fiery street. |
| Ember Gate | A | Pale headband and contrast wrap on a stockier worker. |
| Basilisk | A | Pale vest and branch motif read in shadow. |
| Oldgrowth | B | Violet outer robe separates the forest figure from the green street. |
| Banyon | A | Long striped robe and more distinct workers by the cart. |
| Verdant Teeth | A | Patterned cuffs and unusual hat frame the narrow face. |
| Ravenport | A | Work apron and basket distinguish the port resident. |
| Gold Coin | A | Tall hat, pale wrap and contrasting bodies on the street. |
| Bosun | B | Turquoise tunic and short gold-edged drape vary the profile. |
| Sundial | A | Long robe and belt show clearly against the cool buildings. |
| Farwatch | A | High cap and a tool at the side of the slimmer worker. |
| Sunspill | A | Blue wrap and visible basket at the edge of the sunlit stall. |
| Salt Vault | B | More distinct outline for a dwarf against the orange road. |
| Sandbar | A | Full-length purple robe and broader, paler face. |
| Needle Bay | A | Wrapped belt and round hat alter the silhouette. |
| Prickly Key | A | Tall tool and more substantial dark garment. |
| Needle Eye | A | Broad hat and long patterned front panel distinguish the trader. |
| Crown of Ice | A | Full coat and distinct blond profile among the giants. |
| Blue Drift | A | Apron, basket and cap against the bright snow. |
| Siltwater | A | Formal blue robe and round headwear on the lock road. |
| Iron Locks | B | Red-lined dwarf coat stands out on the dark pavement. |
| Old Wharf | A | Gold lining and wide sleeves distinguish the long arms. |
| Crane Palace | B | Contrasting blue robe. The near angle crops the head. |
| Torii Reach | A | Wide hat and work basket near the shrine. |
| Flower Drum | A | Red coat, apron and a new carrying pose. |
| The Singing Reef | A | Long purple sash and basket beside the reef huts. |
| Bellshell | B | Reworked neckline and sleeve shape. |
| Spiral Reef | A | Apron and belt make the stocky worker more distinct. |
| Lantern Shell | B | Stronger outline on the yellow robe. |
| High Veil | B | Contrasting sleeves and sash. Close view misses the face. |
| Nimbus Hall | A | Elaborate red outer coat and basket below white wings. |
| Cloudbell | A | Tall dark brim and asymmetric sash. |
| Sugarcap | B | Gold edging follows the broader figure. |
| Pepper Pot | A | Warm half-coat and basket below the cap. |
| Velvet Glen | A | White-edged robe and tool visible beneath the mushroom. |
| Night Beacon | A | Reworked belt and visible basket in dim light. |
| Evensong | A | White apron and sack beneath the crystal crest. |
| Wren Ring | B | Lantern koi against the spiral shell. |
| Swift Ring | B | Dusk wyvern framed by the harp. |
| Petrel Ring | B | Cloud ray near the dark towers. |
| Osprey Ring | B | Sun scarab visible in front of the tilted monument. |
| Tern Ring | B | Petal fox above the folded lotus. |
| Albatross Ring | B | Dusk wyvern between turquoise towers. |
| Heron Ring | B | Lantern koi under the hanging fruit, facing south. |
| Egret Ring | B | Cloud ray crossing the tall posts. |
| Swan Ring | B | Petal fox under the eclipse. |
| Loon Ring | B | Frost owl between the icy peaks. |
| Giantfoot | B | Clearer fur trim. A giant near the camera still crowds the frame. |
| Fern Hollow | A | Long coat, apron and broad hat pick out the worker. |
| Lost Orchard | A | Violet robe and patterned cuffs under the branches. |
| Silk Lantern | A | Shoulder panel and white trim contrasting with the red cap. |
| Honeycomb | B | A fuller robe beneath the cap. |
| Marzipan | B | Gold collar and hem add definition to the wide torso. |
| Blue Lichen | A | Hand basket and layered blue coat. |
| Dusk Atoll | A | Full-length robe and pale sash in the shadows. |
| Archive Bay | A | Wide hat and red drape in the archive district. |
| Moonmarket | B | New gold-trimmed robe visible in low light. |
| Torch Hollow | A | Cooler tunic and tool contrast with the orange roofs. |
| Flint | B | Short dark coat and belt distinguish the dwarf. |
| Sunken Choir | A | Deep purple wrap and basket. |
| Hollow Reef | A | Apron and brimmed hat on the reef pedestrian. |
| Mirage | A | Brim, collar and hand prop on the sand avenue. |
| Marigold Court | A | Patterned tunic and larger crowd contrast around the stalls. |
| Saffron | A | Pale sash and contrasting red trader beside the stall. |
| Jawbone | B | Darker coat with a wide collar in the shade. |
| Sand Viper | A | White wrap and new headdress above the horse shoulders. |
| Oasis Gate | A | Basket and long blue-green drape. |
| Starlight | A | Work apron and hand prop on the slender figure. |
| Wanderers Rest | B | The centaur can crowd the near view. New wrap reads in the wider shot. |
| First Light | A | Long robe and sash below the white wings. |
| Crown of Wind | B | Distinct belt and sleeve shape. Close camera crops the head. |
| Dawn Prism | A | Pale tunic and carrying pose contrast with blue crest. |
| Saltglass | A | Basket and new front pattern stand out on the prism figure. |
| Pearl Bank | A | Long dark mantle and pale sash on the reef worker. |
| Azure Gardens | B | Red overcoat makes the outline easier to read in the dim square. |
| Drift Crown | A | Longer coat and flared shoulder panels. |
