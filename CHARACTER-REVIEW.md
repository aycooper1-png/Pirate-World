# Independent character review

I reviewed the [v17 release](https://github.com/aycooper1-png/Pirate-World/commit/c33430ac4ee233d5a88a26b80b9f57fb5501db9a) and the proposed v18 models. I made no game changes. I judged whether the art reads more clearly in motion and in the places where a player normally encounters it. These grades describe the change. They do not grade the islands' overall quality or their similarity to any particular model.

## Design comparisons

- **Petalwind, Orchid House and Springtide** share lanterns and a market street. Watch the profile of the Petalwind deer as it crosses the side of the avenue, then look for the unicorn, and follow the guide to the carp at Ribbon Falls. At Orchid House the black ears and dark paws of a panda make a rounder silhouette against the grass. Continue toward the moths at Orchid Grove. Springtide puts a flying dragon over the roofs on the way to the heron at the falls. Its head details are hard to see from the ground.
- **Brasshorn, Halcyon Rise and Stag Hill** share centaurs. At Brasshorn the compact camp puts the human torso in profile against tent cloth on Mill Road. Look toward Mill Hill for the stag. At Halcyon Rise the sky courier crosses the Airship Yard, where the white paving makes the hoof positions easier to read. Continue to Celestial Court. Stag Hill shares the camp layout with Brasshorn but pairs a unicorn with its centaurs on the way to Orchid Grove. The centaurs still use the older rounded horse body.
- **Sage Hollow, Green Cathedral and Frostglass** bring a unicorn alongside the market. Compare the bent hock and cascading mane visible from the side before seeking the dragonfly at Lotus Shrine. At Green Cathedral, green leaves above the heads of the Boughkin pick up the tree motif near the path to Ribbon Falls. Frostglass has a colder light and a crystalline head silhouette where the road leads toward Frost Arch.
- **Wren Ring and Swan Ring** need no new town or celebrity to justify a stop. Walk toward Shell Garden on Wren and Moth Sanctuary on Swan. The traveler is the visual test here, especially the back silhouette against water and bright sky. The old [island assessment](CURATION.md) covers other geographic similarities.

## Civic and route findings

I ran the civic sampler against both source trees. The 119 records matched byte for byte. They include 17,344 buildings, 257 markets, 98 ports, 471 residential lanes and five capital layouts. The [street and gate assessment](CIVIC.md) still applies, including 19 road grade flags and 17 supply concerns. Petalwind keeps a port, farm, ten residential lanes and a 354-building capital island. Lockheart has a manor, and Brasshorn keeps its smaller trading camp and timber yard. The large and small settlements retain distinct scales and materials.

I sampled each of the 24 walking circuits at 360 times, spaced 0.16 seconds apart. The travelers stayed on their home islands and their centers cleared the sampled district collision circles by at least 5.29 game units. The field guide's proposed meeting positions cleared those circles by at least 5.01 units. I checked the mail ship at 360 times spaced 0.22 seconds apart. Both vessel and meeting points remained in water. The closest ship center stayed over 300 units offshore from Little Pearl. These tests cover the course centers and fixed scenery. They cannot rule out every moving pedestrian overlap. All 24 walking routes follow the same narrow market circuit. Individual destinations and routines would add more identity to the occupations.

## What I saw and how I checked it

I compared paired Chromium WebGL frames from all 119 islands at 454 × 282, facing the traveler in the square at 1.95× zoom or using the field guide overlook on the Ring at 1.88×. I held camera position, time, light, random seed and angle fixed within each pair. I also checked a second 360 × 232 view on each island, using first person at the market for the inhabited locations. I checked 12 portrait pairs at 390 × 844 and 22 additional pairs aimed toward wildlife or legendary animals. Some of those angles barely caught the animal. I gave no extra credit for an offscreen creature.

- On foot, the slimmer shoulders, longer boots and articulated arm line are apparent even in poor light. The cape and sweeping quill are particularly readable from behind. I checked eight walking poses plus a side view at Petalwind. A pedestrian overlapped the traveler's lower half in both builds. The samples do not establish continuous foot contact.
- I flagged a Longstrider problem in the prototype. At very close range I could see mostly legs. After a revision I compared six views using the raised, more distant people preview. All six fit the figure. Moving much closer can still crop heads, especially on giants.
- I checked all 25 new meeting views at 1.9 seconds. The field guide puts the visitor in view and the proximity label identifies each one. The twin hulls and red sail stand out against open water. The 24 pedestrians have distinct names and roles, but many share a crown, garment cut or walk. The differences between a dwarf, a centaur and a giant are easier to pick out than those between two human specialists. The guide is useful for finding them. I saw no simulation of their trades.
- A few details remain angular, particularly mouths, fingers and the silhouettes of hats. On dark streets a smaller face can be harder to read. The improvements are clearest in proportion and gait at ordinary distance, and in the animals' profiles up close.

## Rendering cost

Across the 119 landscape pairs, draw submissions went from 17,018 to 17,494 (+2.8%) and submitted triangles from 44,554,689 to 45,470,097 (+2.1%). Osprey Ring had the largest relative triangle increase, from 84,818 to 94,912 (+11.9%). The 12 portrait views increased from 1,542 to 1,600 draws (+3.8%) and from 3,854,250 to 4,010,863 triangles (+4.1%). These figures count instances and shadows on a software renderer. They cannot predict sustained performance on a phone.

## Decisions

**80 A · 39 B · 0 C, D or F.** I recommend release of the reviewed build with the caveats above. Every island has a visible change to the traveler's proportions or cape. I counted the traveler as one gain. An A requires a second clear gain in a local silhouette, wildlife or encounter. B means the traveler gave the clearest improvement and the other changes were more subtle or harder to see. Color alone would merit C, no improvement D and a material regression F.

| Island | Grade | Additional evidence or limit |
|---|---|---|
| Petalwind | A | Deer profile, white muzzle and hocks, plus Rin Vale |
| Orchid House | A | Etna and the panda's rounded body |
| Red Lantern | A | Long, slim teal coat over narrow legs |
| Springtide | A | Orange jacket, fitted sleeves and booted stride |
| Coconut Cay | A | Taro Venn and the long forearms beside the traveler |
| Greenhook | A | Cala's fin and crown against the rainy market |
| Sweetwater | A | Wide blue waist retained over longer legs |
| Little Pearl | A | Golden Oriole in open water off the island |
| Halcyon Rise | A | Bram Tern and the smaller rider head over the horse chest |
| Wind Harp | B | Traveler clearest at Airship Yard |
| Aerie | A | Winged shoulders around a slimmer torso |
| Copperlight | A | Nell Rivet and the lighter silhouette of the local raccoon |
| Lark Quay | A | Blue skirt and longer stride |
| Smugglers Bell | B | Traveler clearest at West Market |
| Low Lantern | A | A wide coat on a narrower neck against the traveler |
| Green Cathedral | A | Linden, the leafy crown and the unicorn's mane |
| Tanglewood | A | Ossa's crown against the dark booths |
| Sage Hollow | A | The hock and tail of the unicorn beside the long arms |
| Glass Harbor | A | Juno Quill and a pedestrian's fitted silhouette |
| Bellwater | A | Full purple coat beside the smaller red pedestrian |
| Spindrift | A | Reef fins and the long hem on the red coat |
| Rainsong | B | Traveler clearest at Lantern Row |
| Moondrop | B | Traveler clearest at Lantern Row |
| Nacre Key | A | Teal overskirt and slim booted legs |
| Wolfsnow | A | Fen Snow and fitted winter clothes |
| Hailstone | A | Long red coat under the pompom hat |
| The White Choir | A | The height and broad beard of Alder |
| Cold Lantern | B | Traveler clearest at Snowbell |
| Brasshorn | A | A narrower centaur torso below the high ponytail |
| Rainwick | A | Long arms draping below the fitted teal tunic |
| Hush Cove | B | Traveler clearest at Mill Road |
| Stag Hill | A | Unicorn in profile beside the tents |
| Frostglass | A | Lumi and the unicorn under the aurora |
| Lunar Shale | B | Traveler clearest at Lantern Row |
| Aurora Needle | B | Traveler clearest at West Market |
| Beacon Spire | A | Broad red coat and longer tapered arms |
| Gale Abbey | A | Blue skirt and booted gait in low light |
| Lockheart | A | Pip Ember with a full-sized headpiece on a short frame |
| Winter Post | A | A new silhouette under the pointed cap |
| Pale Orchard | A | Tapering mane and shaped hooves across the square |
| Thundercap | B | Traveler clearest at Sun Row |
| Firebell | A | Veya framed by the two strips of lava light |
| Black Kettle | B | Traveler clearest at West Market |
| Cinder Lock | B | Traveler clearest at Lantern Row |
| Ember Gate | A | Elbow and leg shapes under the straw hat |
| Basilisk | B | Traveler clearest at West Market |
| Oldgrowth | A | Leafy canopy over narrower shoulders |
| Banyon | A | The drape of the teal robe under the boughs |
| Verdant Teeth | A | A slender silhouette in profile beside the traveler |
| Ravenport | A | Long arms and pink coat against the traveler's navy |
| Gold Coin | A | Long red jacket and the slimmer pedestrian in portrait view |
| Bosun | A | More defined human half in profile over the horse body |
| Sundial | B | Traveler clearest at Lantern Row |
| Farwatch | A | Shoulders and tapered legs against light pavement |
| Sunspill | A | Kest and the profile of the red pedestrian |
| Salt Vault | B | Traveler clearest at Silk Alley |
| Sandbar | A | More readable animal legs, with the broad coat retained |
| Needle Bay | A | Tall teal silhouette under a wide straw hat |
| Prickly Key | B | Traveler clearest at Lantern Row |
| Needle Eye | A | Red pedestrian and purple coat in the desert light |
| Crown of Ice | B | Traveler clearest at Wool Market |
| Blue Drift | A | Booted stride beneath the long winter dress |
| Siltwater | A | Shoulders and sleeves read better against the sunlit paving |
| Iron Locks | A | Della in miniature under the golden crest |
| Old Wharf | A | Slender wrists and elongated arms below a short belted coat |
| Crane Palace | B | Traveler clearest at West Market |
| Torii Reach | A | Iri Finch between the stalls |
| Flower Drum | B | Traveler clearest at Lantern Row |
| The Singing Reef | A | Maro's head fins above the turquoise mantle |
| Bellshell | A | The blue face and fins separate from the purple collar |
| Spiral Reef | B | Traveler clearest at Lantern Row |
| Lantern Shell | A | Fitted blue sleeves and reef fins against sunset |
| High Veil | B | Traveler clearest at Sun Row |
| Nimbus Hall | A | Elo's blue crest in the pale streets |
| Cloudbell | A | Narrow purple coat and exposed forearms beside the traveler |
| Sugarcap | A | Strong waist contour on a broad body under the red coat |
| Pepper Pot | B | Traveler clearest at Cap Quarter |
| Velvet Glen | A | Morel's spotted cap in the mushroom village |
| Night Beacon | B | Traveler clearest at Lantern Row |
| Evensong | A | Prism crown above the longer purple silhouette |
| Wren Ring | B | Overlook, traveler only |
| Swift Ring | B | Overlook, traveler only |
| Petrel Ring | B | Overlook, traveler only |
| Osprey Ring | B | Overlook, traveler only |
| Tern Ring | B | Overlook, traveler only |
| Albatross Ring | B | Overlook, traveler only |
| Heron Ring | B | Overlook, traveler only |
| Egret Ring | B | Overlook, traveler only |
| Swan Ring | B | Overlook, traveler only |
| Loon Ring | B | Overlook, traveler only |
| Giantfoot | A | Giant's head and beard scale more clearly against the stalls |
| Fern Hollow | A | Ash Fern with long forearms |
| Lost Orchard | A | Green crown framed above the long teal robe |
| Silk Lantern | B | Traveler clearest at Berry Market |
| Honeycomb | A | Mushroom cap over a short torso beside the smaller red coat |
| Marzipan | A | Broad shoulders above the tapering red coat |
| Blue Lichen | A | The blue mushroom cap beside the traveler |
| Dusk Atoll | A | Reef silhouette in the dim light under the trees |
| Archive Bay | A | Sol Vesper's headpiece above the navy mantle |
| Moonmarket | A | Red coat beside the traveler in the night view |
| Torch Hollow | B | Traveler clearest at Lantern Row |
| Flint | B | Traveler clearest at Lantern Row |
| Sunken Choir | A | Reef fins and tapered forearms |
| Hollow Reef | A | Ochre robe and reef fins against the bright sand |
| Mirage | A | The conical hat and fitted red coat beside the traveler |
| Marigold Court | A | Zia against the pale paving |
| Saffron | A | Blue hem over a narrower waist |
| Jawbone | B | Traveler clearest at West Market |
| Sand Viper | A | A more proportionate rider torso against the straw hat |
| Oasis Gate | A | Small hat and full red coat in the shared view |
| Starlight | A | Narrow belted silhouette below the red coat |
| Wanderers Rest | A | Clearer torso above the front hooves |
| First Light | B | Traveler clearest at Airship Yard |
| Crown of Wind | B | Traveler clearest at Sun Row |
| Dawn Prism | A | Oris and the blues of the crystal quarter |
| Saltglass | A | A smaller crest and longer fitted red jacket |
| Pearl Bank | A | Blue fins and the new stride over warm paving |
| Azure Gardens | B | Traveler clearest at Lantern Row |
| Drift Crown | A | Contrasting reef profile and gold coat at dusk |
