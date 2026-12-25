# Civic review of Pirate World

## Painted tree revision · v35

Existing roads, districts, destinations and collision footprints are unchanged. The placement review checked the random draws for blossoms and palms and flagged low branches near paths. The revision raises lower pine branches and marsh crowns. Overhanging branches are decorative and can still extend over a road. No new buildings or island drafts are included.

## Rust Divide · full circuit

The ridge is uninhabited. The civic review identified Farwatch and Ember Gate as the closest approaches to the new coast. The narrow section preserves open water off both. All 129 non-ridge records, including harbors, streets, sites and cultures, match the prior release. The former through passage now requires a land crossing or chart travel.

[Review of the ten redesigned civilizations](ART-REVIEW.md)

See [the ten new islands and independent civic and visual grades](ALIEN-REVIEW.md) for the First Contact expansion.

For the later artwork pass see the [street-level art review](ART-CIVIC.md).

## Findings

| Measure | Before → after |
|---|---:|
| Island building calls | 16716 → 17344 |
| Market towns | 257 → 257 |
| Ports | 79 → 98 |
| Residential lanes | 452 → 471 |
| Steep foundations | 198 → 0 |
| Wet foundation samples | 0 → 0 |
| Overlapping cores | 0 → 0 |
| Road intrusions | 0 → 0 |
| Large settlements without a port | 11 → 0 |
| Large settlements without a farm or lumber site | 16 → 17 |
| Islands flagged for steep roads | 22 → 19 |

Median building counts are 81 on smaller inhabited islands and 204 on larger islands. The split uses the geometric mean of the two island radii, under 2,000 or at least 4,000 world units. These counts measure visual scale. They cannot establish whether a fictional population could support the buildings.

## Capitals and estates

The five walled seats use a common plan with a palace, two cross streets, four residential blocks and a south gate. This gives the gate a clear purpose but makes different kingdoms resemble each other. A manor is a separate estate, not evidence of another kingdom. Political borders, food production and population are not simulated.

| Seat | Walled buildings | Other market towns | Port buildings | Farm or yard | Gate axis |
|---|---:|---:|---:|---|---|
| Petalwind | 59 | 2 | 26 → 26 | Yes | Clear |
| Copperlight | 60 | 2 | 0 → 25 | Yes | Clear |
| Glass Harbor | 61 | 3 | 25 → 25 | Yes | Clear |
| Gale Abbey | 52 | 3 | 24 → 24 | Yes | Clear |
| Marigold Court | 60 | 2 | 25 → 25 | Yes | Clear |

New **supply** review flags on Banyon.

## Island register

Buildings count detailed construction calls for homes, halls, estates, sheds and palaces. Stalls, towers, decorations and landmarks are excluded. Towns count market districts outside the center, port and fortifications. Lanes are residential branches. City means at least 40 buildings around a central landmark in the absence of a named seat. Wild indicates a landmark stop without civic buildings. Style is the renderer’s architecture key.

The test samples the four corners of a rotated 14 by 14 foundation scaled to each building. Tilt counts any corner more than 2.7 scaled units above or below its center. Wet means a corner reaches water. The overlap and road tests use an inscribed circle and a road half-width of 5.5. They can miss roof, outer wall and doorway conflicts. Gate checks use the central axis and registered collision shapes. Gap indicates a route-planning failure.

Steep is the share of mapped road length exceeding 50% grade, sampled at intervals of up to 24 units. Shared segments can be counted twice. Grade flags shares over 15% for switchback review. Supply and landing flag 100 or more structures with no dedicated farm or timber yard, or no port, respectively. Inspect trade access on these islands. These are design heuristics, not playability verdicts.

| Island | Type | Style | Towns | Buildings | Center | Port | Lanes | Tilt | Steep | Review |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---|
| Petalwind | Capital | edo | 2 | 354 → 354 | 60 | 26 | 10 | 0 → 0 | 9.3% | Clear |
| Orchid House | Manor | han | 3 | 320 → 320 | 61 | 24 | 8 | 0 → 0 | 14.2% | Clear |
| Red Lantern | Manor | han | 3 | 273 → 273 | 61 | 26 | 6 | 1 → 0 | 10.9% | Clear |
| Springtide | Manor | edo | 3 | 254 → 254 | 63 | 26 | 6 | 3 → 0 | 6.3% | Clear |
| Coconut Cay | Manor | hale | 3 | 61 → 75 | 0 | 14 | 2 | 0 → 0 | 3.0% | Clear |
| Greenhook | Manor | malay | 3 | 113 → 143 | 0 | 24 | 4 | 0 → 0 | 0.6% | Clear |
| Sweetwater | Manor | paraty | 3 | 219 → 221 | 0 | 26 | 7 | 2 → 0 | 8.8% | Clear |
| Little Pearl | Town | hale | 1 | 10 → 10 | 0 | 0 | 0 | 0 → 0 | 0.0% | Clear |
| Halcyon Rise | Manor | hellas | 3 | 134 → 134 | 0 | 23 | 4 | 0 → 0 | 8.6% | Clear |
| Wind Harp | Manor | chola | 3 | 193 → 222 | 0 | 25 | 7 | 10 → 0 | 15.3% | grade |
| Aerie | Manor | khmer | 3 | 123 → 142 | 0 | 24 | 4 | 13 → 0 | 31.0% | grade |
| Copperlight | Capital | loft | 2 | 363 → 405 | 90 | 25 | 11 | 2 → 0 | 6.3% | Clear |
| Lark Quay | City | paraty | 1 | 132 → 132 | 78 | 21 | 1 | 10 → 0 | 0.6% | supply |
| Smugglers Bell | Manor | tudor | 3 | 241 → 241 | 79 | 24 | 5 | 0 → 0 | 11.6% | Clear |
| Low Lantern | City | colonial | 2 | 139 → 165 | 77 | 20 | 3 | 0 → 0 | 10.4% | supply |
| Green Cathedral | Manor | khmer | 2 | 189 → 189 | 0 | 24 | 7 | 0 → 0 | 34.0% | grade |
| Tanglewood | Manor | malay | 3 | 164 → 202 | 0 | 24 | 6 | 0 → 0 | 8.2% | Clear |
| Sage Hollow | Manor | longhouse | 3 | 75 → 75 | 0 | 14 | 2 | 0 → 0 | 9.8% | Clear |
| Glass Harbor | Capital | roma | 3 | 412 → 412 | 90 | 25 | 10 | 0 → 0 | 7.9% | Clear |
| Bellwater | City | white | 4 | 284 → 284 | 80 | 26 | 5 | 5 → 0 | 0.8% | Clear |
| Spindrift | City | oar | 2 | 165 → 173 | 78 | 23 | 3 | 8 → 0 | 3.7% | supply |
| Rainsong | Town | swahili | 2 | 90 → 90 | 0 | 22 | 2 | 0 → 0 | 5.1% | Clear |
| Moondrop | Town | stone | 2 | 101 → 101 | 0 | 22 | 3 | 0 → 0 | 3.4% | supply |
| Nacre Key | Town | hellas | 1 | 20 → 20 | 0 | 0 | 0 | 0 → 0 | 0.0% | Clear |
| Wolfsnow | Manor | rus | 2 | 192 → 192 | 0 | 25 | 7 | 0 → 0 | 8.7% | Clear |
| Hailstone | Manor | arctic | 3 | 99 → 99 | 0 | 16 | 3 | 0 → 0 | 8.3% | Clear |
| The White Choir | Manor | fjord | 2 | 167 → 205 | 0 | 26 | 8 | 0 → 0 | 10.9% | Clear |
| Cold Lantern | Town | arctic | 2 | 48 → 48 | 0 | 12 | 2 | 0 → 0 | 10.2% | Clear |
| Brasshorn | Manor | ger | 2 | 92 → 92 | 0 | 16 | 4 | 0 → 0 | 1.3% | Clear |
| Rainwick | Manor | tudor | 3 | 110 → 139 | 0 | 23 | 4 | 0 → 0 | 9.0% | Clear |
| Hush Cove | Manor | fjord | 3 | 175 → 175 | 0 | 26 | 5 | 0 → 0 | 1.6% | Clear |
| Stag Hill | Manor | ger | 3 | 88 → 88 | 0 | 14 | 3 | 0 → 0 | 2.5% | Clear |
| Frostglass | Manor | wind | 3 | 171 → 204 | 0 | 23 | 6 | 0 → 0 | 9.1% | Clear |
| Lunar Shale | Town | shelter | 2 | 51 → 51 | 0 | 13 | 2 | 0 → 0 | 20.8% | grade |
| Aurora Needle | Manor | guild | 3 | 207 → 207 | 0 | 25 | 6 | 0 → 0 | 8.0% | Clear |
| Beacon Spire | Manor | roma | 3 | 229 → 229 | 0 | 25 | 7 | 0 → 0 | 5.6% | Clear |
| Gale Abbey | Capital | guild | 3 | 308 → 308 | 77 | 24 | 7 | 0 → 0 | 12.4% | Clear |
| Lockheart | Manor | tudor | 1 | 152 → 152 | 77 | 22 | 4 | 0 → 0 | 14.9% | supply |
| Winter Post | City | rus | 2 | 162 → 162 | 77 | 22 | 3 | 1 → 0 | 16.5% | supply, grade |
| Pale Orchard | Town | ger | 2 | 48 → 48 | 0 | 12 | 2 | 6 → 0 | 23.9% | grade |
| Thundercap | Town | guild | 2 | 84 → 84 | 0 | 21 | 3 | 0 → 0 | 9.9% | Clear |
| Firebell | Manor | fjord | 3 | 134 → 134 | 0 | 23 | 4 | 0 → 0 | 16.0% | grade |
| Black Kettle | Manor | andean | 3 | 160 → 160 | 0 | 24 | 5 | 0 → 0 | 32.1% | grade |
| Cinder Lock | Town | loft | 2 | 105 → 105 | 0 | 22 | 4 | 0 → 0 | 10.5% | supply |
| Ember Gate | Town | shelter | 2 | 42 → 42 | 0 | 12 | 1 | 0 → 0 | 10.8% | Clear |
| Basilisk | Manor | shelter | 3 | 64 → 82 | 0 | 14 | 3 | 0 → 0 | 15.0% | Clear |
| Oldgrowth | Manor | longhouse | 3 | 75 → 75 | 0 | 14 | 2 | 0 → 0 | 13.5% | Clear |
| Banyon | Town | chola | 2 | 76 → 105 | 0 | 23 | 4 | 0 → 0 | 0.8% | supply |
| Verdant Teeth | Manor | andean | 3 | 142 → 142 | 0 | 23 | 4 | 1 → 0 | 24.0% | grade |
| Ravenport | Manor | fjord | 3 | 187 → 216 | 77 | 23 | 4 | 0 → 0 | 21.8% | grade |
| Gold Coin | City | white | 1 | 85 → 85 | 63 | 0 | 0 | 7 → 0 | 0.8% | Clear |
| Bosun | City | colonial | 2 | 169 → 169 | 71 | 22 | 3 | 0 → 0 | 2.8% | supply |
| Sundial | City | hellas | 2 | 160 → 160 | 76 | 20 | 3 | 0 → 0 | 2.5% | supply |
| Farwatch | City | salon | 1 | 85 → 85 | 64 | 0 | 0 | 57 → 0 | 9.5% | Clear |
| Sunspill | Manor | nile | 2 | 240 → 240 | 87 | 25 | 6 | 0 → 0 | 3.7% | Clear |
| Salt Vault | Manor | sumer | 1 | 178 → 178 | 76 | 25 | 5 | 0 → 0 | 7.9% | supply |
| Sandbar | City | nile | 2 | 152 → 178 | 75 | 20 | 4 | 0 → 0 | 6.2% | supply |
| Needle Bay | Town | pueblo | 2 | 87 → 87 | 0 | 20 | 3 | 0 → 0 | 8.9% | Clear |
| Prickly Key | Town | ranch | 1 | 15 → 15 | 0 | 0 | 0 | 8 → 0 | 1.8% | Clear |
| Needle Eye | Town | pueblo | 2 | 59 → 85 | 0 | 22 | 3 | 0 → 0 | 9.8% | Clear |
| Crown of Ice | Manor | rus | 3 | 173 → 173 | 0 | 24 | 5 | 0 → 0 | 8.7% | Clear |
| Blue Drift | Town | arctic | 1 | 11 → 11 | 0 | 0 | 0 | 0 → 0 | 7.0% | Clear |
| Siltwater | Manor | babel | 3 | 311 → 311 | 87 | 26 | 7 | 0 → 0 | 1.1% | Clear |
| Iron Locks | Manor | loft | 3 | 297 → 297 | 87 | 26 | 6 | 0 → 0 | 10.2% | Clear |
| Old Wharf | City | paraty | 1 | 110 → 110 | 53 | 22 | 1 | 0 → 0 | 0.0% | supply |
| Crane Palace | Manor | han | 3 | 287 → 287 | 58 | 26 | 7 | 2 → 0 | 9.2% | Clear |
| Torii Reach | Manor | edo | 3 | 321 → 321 | 61 | 26 | 8 | 2 → 0 | 8.9% | Clear |
| Flower Drum | City | han | 2 | 158 → 158 | 50 | 23 | 4 | 1 → 0 | 9.2% | supply |
| The Singing Reef | Manor | swahili | 3 | 215 → 226 | 0 | 25 | 7 | 9 → 0 | 3.4% | Clear |
| Bellshell | Town | malay | 1 | 18 → 18 | 0 | 0 | 0 | 4 → 0 | 0.0% | Clear |
| Spiral Reef | Town | hale | 2 | 48 → 48 | 0 | 12 | 2 | 0 → 0 | 14.1% | Clear |
| Lantern Shell | Manor | oar | 3 | 141 → 141 | 0 | 24 | 4 | 0 → 0 | 13.1% | Clear |
| High Veil | Town | andean | 1 | 54 → 54 | 0 | 21 | 2 | 0 → 0 | 14.0% | Clear |
| Nimbus Hall | Town | babel | 2 | 109 → 109 | 0 | 23 | 4 | 0 → 0 | 14.4% | supply |
| Cloudbell | Town | stone | 1 | 11 → 15 | 0 | 0 | 0 | 11 → 0 | 16.3% | grade |
| Sugarcap | Town | tudor | 4 | 139 → 139 | 0 | 20 | 3 | 1 → 0 | 11.0% | Clear |
| Pepper Pot | Town | guild | 2 | 81 → 81 | 0 | 19 | 3 | 0 → 0 | 24.4% | grade |
| Velvet Glen | Manor | khmer | 3 | 141 → 141 | 0 | 24 | 4 | 3 → 0 | 12.5% | Clear |
| Night Beacon | Town | wind | 1 | 20 → 20 | 0 | 0 | 0 | 1 → 0 | 6.0% | Clear |
| Evensong | Town | salon | 1 | 41 → 69 | 0 | 22 | 3 | 0 → 0 | 14.4% | Clear |
| Wren Ring | Wild | hale | 0 | 0 → 0 | 0 | 0 | 0 | 0 → 0 | — | Wild |
| Swift Ring | Wild | oar | 0 | 0 → 0 | 0 | 0 | 0 | 0 → 0 | — | Wild |
| Petrel Ring | Wild | shelter | 0 | 0 → 0 | 0 | 0 | 0 | 0 → 0 | — | Wild |
| Osprey Ring | Wild | wind | 0 | 0 → 0 | 0 | 0 | 0 | 0 → 0 | — | Wild |
| Tern Ring | Wild | swahili | 0 | 0 → 0 | 0 | 0 | 0 | 0 → 0 | — | Wild |
| Albatross Ring | Wild | oar | 0 | 0 → 0 | 0 | 0 | 0 | 0 → 0 | — | Wild |
| Heron Ring | Wild | han | 0 | 0 → 0 | 0 | 0 | 0 | 0 → 0 | — | Wild |
| Egret Ring | Wild | edo | 0 | 0 → 0 | 0 | 0 | 0 | 0 → 0 | — | Wild |
| Swan Ring | Wild | rus | 0 | 0 → 0 | 0 | 0 | 0 | 0 → 0 | — | Wild |
| Loon Ring | Wild | arctic | 0 | 0 → 0 | 0 | 0 | 0 | 0 → 0 | — | Wild |
| Giantfoot | Manor | andean | 2 | 197 → 197 | 0 | 25 | 8 | 0 → 0 | 35.6% | grade |
| Fern Hollow | Manor | shelter | 3 | 99 → 99 | 0 | 16 | 3 | 0 → 0 | 32.6% | grade |
| Lost Orchard | Manor | longhouse | 3 | 99 → 99 | 0 | 16 | 3 | 0 → 0 | 1.3% | Clear |
| Silk Lantern | Manor | khmer | 2 | 194 → 194 | 0 | 26 | 7 | 0 → 0 | 34.3% | grade |
| Honeycomb | Manor | sahel | 3 | 189 → 189 | 0 | 26 | 6 | 0 → 0 | 3.6% | Clear |
| Marzipan | Manor | colonial | 3 | 164 → 164 | 0 | 25 | 5 | 0 → 0 | 8.3% | Clear |
| Blue Lichen | Manor | rus | 3 | 165 → 165 | 0 | 23 | 5 | 0 → 0 | 14.1% | Clear |
| Dusk Atoll | Manor | malay | 3 | 220 → 220 | 76 | 25 | 4 | 0 → 0 | 0.2% | Clear |
| Archive Bay | Manor | roma | 3 | 316 → 316 | 90 | 26 | 7 | 0 → 0 | 5.0% | Clear |
| Moonmarket | Manor | salon | 3 | 317 → 317 | 94 | 24 | 7 | 4 → 0 | 12.2% | Clear |
| Torch Hollow | Town | sahel | 2 | 79 → 79 | 0 | 21 | 3 | 0 → 0 | 15.4% | grade |
| Flint | Town | shelter | 2 | 32 → 48 | 0 | 12 | 2 | 0 → 0 | 12.5% | Clear |
| Sunken Choir | Town | oar | 2 | 60 → 91 | 0 | 22 | 3 | 10 → 0 | 5.2% | Clear |
| Hollow Reef | Town | oar | 1 | 18 → 18 | 0 | 0 | 0 | 0 → 0 | 0.0% | Clear |
| Mirage | Manor | wind | 2 | 272 → 272 | 90 | 25 | 7 | 1 → 0 | 6.8% | Clear |
| Marigold Court | Capital | chola | 2 | 414 → 415 | 92 | 25 | 11 | 4 → 0 | 10.1% | Clear |
| Saffron | Manor | chola | 3 | 313 → 313 | 92 | 24 | 7 | 7 → 0 | 11.9% | Clear |
| Jawbone | Manor | pueblo | 3 | 165 → 199 | 0 | 24 | 6 | 0 → 0 | 18.3% | grade |
| Sand Viper | Manor | ranch | 3 | 99 → 125 | 0 | 20 | 4 | 0 → 0 | 0.7% | Clear |
| Oasis Gate | Town | sumer | 2 | 123 → 123 | 0 | 25 | 5 | 0 → 0 | 0.6% | supply |
| Starlight | Manor | salon | 3 | 289 → 289 | 0 | 25 | 9 | 0 → 0 | 32.3% | grade |
| Wanderers Rest | Manor | ger | 3 | 92 → 92 | 0 | 15 | 3 | 3 → 0 | 3.2% | Clear |
| First Light | Manor | hellas | 3 | 187 → 187 | 0 | 25 | 6 | 0 → 0 | 7.2% | Clear |
| Crown of Wind | Town | wind | 2 | 91 → 91 | 0 | 22 | 3 | 0 → 0 | 18.6% | grade |
| Dawn Prism | Manor | white | 3 | 215 → 215 | 0 | 22 | 7 | 0 → 0 | 11.1% | Clear |
| Saltglass | Manor | stone | 3 | 179 → 220 | 0 | 25 | 7 | 1 → 0 | 5.6% | Clear |
| Pearl Bank | Town | swahili | 1 | 23 → 23 | 0 | 0 | 0 | 0 → 0 | 0.0% | Clear |
| Azure Gardens | Town | paraty | 2 | 109 → 109 | 0 | 24 | 4 | 0 → 0 | 0.8% | supply |
| Drift Crown | Manor | swahili | 3 | 283 → 283 | 0 | 26 | 9 | 0 → 0 | 10.3% | Clear |

## Reproduction

Run `node civic-audit.cjs` under Node 24 with Three.js installed. For this comparison, place a checkout of commit `214ac91857ea94fbd3bac5822890d228114dbe2b` in a sibling directory named `before` and run `node civic-audit.cjs ../before > CIVIC.md`. Both checkouts need the dependency. The script executes the placement code from each checkout. Use trusted source only.
