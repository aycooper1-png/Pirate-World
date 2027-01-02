// One field observation per island. The number selects the landmark in
// survey order. Formation and animal are chosen separately from climate.
const observations=`
1 carp rise The cherry carp climb the falls to shed their winter scales.
0 moth pair Look for the twin pollinators above the highest petals.
0 lion chase The kite makers copied the mane of a fire lion.
0 heron glide White wings skim the spring flood.
0 ray pair Two rays carry the shadows of the old lagoon.
1 snake coil A green spine is growing back around the bones.
1 bee ring Sugar bees guard a single cup of nectar.
0 shell rise Pearl jellies bubble out of the spiral.
0 whale glide The hilltop planets measure the passage of a cloud whale.
0 moth sway Violet wings beat in time with the strings.
0 heron spiral A flight of cranes steals the updraft from the kites.
2 beetle march Brass beetles march home to the foundry.
0 finch chase Pennants flutter in the wake of the harbor swifts.
0 bat sweep Smugglers once timed their landings by the bats.
1 shell sway The last lamps in the rain are alive.
0 stag pair The sacred harts meet in the spray.
0 bat spiral The dusk colony returns as the moths wake.
0 dragonfly ring Blue needles stitch a circle round the lilies.
0 carp glide Glass carp turn the falling water into a mirror.
0 finch sway A thrush rides the vibration of each string.
1 ray sweep The kite fish dive under the squall.
0 frog pair Two rain frogs answer the harp.
0 shell coil The moon pulls a chain of bells into orbit.
0 heron pair Oyster catchers patrol both lips of the shell.
0 wolf chase The frost pack follows the trail through the gate.
0 whale rise Three blue calves climb out of the old whale bed.
0 stag march Antlers make a second row of harp strings.
0 moth ring Sparks gather on the snow moths.
1 stag spiral Golden antlers trace the thermals by the mill.
1 frog rise Water sprites leap upstream in the rain.
0 bat pair Twin sentries keep the cove silent.
1 bee sweep The hill bees fly low under the blossoms.
0 dragonfly pair Two silver needles cross the ice.
0 ray coil A moon ray curls through the lunar shadow.
0 carp spiral Ribbon fish wind up the aurora.
1 finch march Signal birds follow a procession of flags.
1 heron ring The abbey keeps a watch of grey cranes.
1 beetle pair Two clockwork scarabs guard the smiths.
0 wolf march The sled runners travel in single file.
0 moth glide A violet moth shades the orchard.
1 lion spiral Storm lions chase the static high above the ridge.
0 bat ring The bell bats circle the hot iron.
2 frog sweep The crater frogs dip through warm spray.
0 beetle coil A brass escapement winds itself in ash.
0 snake rise Three fire serpents wake in a rib cage.
0 dragonfly chase The glass hunters follow an ancient spine.
0 stag glide An elder hart crosses the canopy.
0 bee pair Fig bees carry pollen between the roots.
0 snake sweep Green vipers swoop between broken teeth of stone.
2 finch spiral The storm flock turns above the signal kites.
0 beetle ring Sun scarabs mint a moving golden coin.
0 whale pair Two air whales tow invisible sails.
0 heron sway The long bill sweeps like a clock hand.
0 ray glide A lone lookout sails the air above the strings.
0 beetle rise Dawn scarabs float up against the falling sand.
0 bat march Salt bats file out of the vault.
0 snake ring Six sand eels wheel above the shell bed.
1 lion pair Copper lions stand watch over the furnace.
0 bee spiral Cactus bees drill a tunnel of sunlight.
1 snake pair Twin adders thread the eye of the fossil.
1 wolf ring Ice wolves form a crown over the arch.
0 whale sweep Three ice whales dive over the threshold.
1 dragonfly march Canal skimmers trace the old flood line.
0 beetle chase The rivet eaters race for the first sparks.
0 shell glide An old bell drifts loose from the wharf.
1 heron rise Palace cranes lift from the lotus.
0 stag sway The shrine guardian bows above the stones.
0 frog ring Tree drummers gather in a green crown.
0 carp pair Two coral singers cross above the strings.
0 shell sweep Tide bells dip on the outgoing current.
0 ray spiral Spotted rays trace the turns of the shell.
1 moth rise Lantern moths float up from their nursery.
0 whale spiral Four mountain whales ride a column of spray.
1 lion glide A gold guardian glides above the palace banners.
0 finch ring Bell birds draw a halo on the cloud bank.
0 bee chase Nectar thieves dart past the sleeping moths.
0 beetle spiral Pepper beetles ride the mill breeze.
0 dragonfly glide A broad velvet skimmer casts four shadows.
0 bat coil Star bats spiral around the midnight dial.
0 moth march Choir moths drift past in procession.
0 shell pair Two pearl bells guard the first crossing.
0 finch sweep Swift wings dive under a bow of wind.
0 whale coil A star whale follows the outer planet.
0 beetle glide A copper glider sails on the mill wind.
0 carp ring A living wreath guards the water garden.
0 ray march Reef rays cross the lost arcade.
0 frog sway A tree frog rocks in the orchid breeze.
0 heron chase Egrets race their paper doubles.
0 moth spiral The swan moths dance a rising spiral.
0 wolf pair The last two sentries watch the ice.
0 stag rise The tallest hart lifts its rack above the giant bones.
0 bat chase Fern bats hunt in the moth light.
2 bee glide A lone queen returns to the lost orchard.
1 dragonfly spiral Silk spinners wind an invisible thread.
0 bee march Amber workers fly a straight supply line.
0 finch pair Sugar birds steal flour from the mill.
0 frog spiral Fern frogs spin through the cold fog.
0 shell march The tide brings a train of dusk bells.
1 heron coil The archivists follow an ibis through the heavens.
2 moth sweep Market lanterns dive into the night.
0 lion rise Three flame manes burst out of the furnace.
0 wolf sweep The pack hunts in the shadow of stone jaws.
0 shell ring The bells of the sunken choir still turn.
0 whale chase Ghost calves race over their ancestors.
0 snake glide A long mirage slips over the hourglass.
0 dragonfly sway Court dancers hover above the petals.
1 lion march The saffron guard parades in the air.
1 snake spiral Stone rattlers curl above the broken city.
2 wolf spiral Dust wolves ride the wind off the blades.
0 frog glide A reed jumper sails over the oasis.
0 ray rise A star ray climbs the celestial ladder.
1 stag ring The wandering herd comes home to the strings.
2 finch rise The morning flock climbs out of the mist.
0 heron sweep The mountain cranes dive on the turning sails.
1 bee sway Prism bees hang over the first flower.
0 shell spiral Salt bells wind up the column of sand.
0 carp sway A pearl carp rocks in a cradle of petals.
0 dragonfly sweep Rain skimmers dip beneath the blossoms.
0 ray chase Four rays pursue the drifting crown.
0 finch glide A courier glides past the signal kites with a contract under its wing.
1 bee rise A column of bees rides the updraft over the lotus.
0 beetle sweep Ore beetles follow sparks from the furnace.
0 moth coil A lone moth traces the underground spiral in the air.
1 shell chase Little bells race along the warm current.
0 wolf rise The sky pack scales the frost arch at dawn.
0 heron march A procession of herons marks the opening of court.
1 snake march Clockwork serpents cross the forge in formation.
0 ray ring The rays sketch a magnetic loop above the sounding strings.
0 whale sway A single whale carries the last recorded song of a lost sea.`.trim().split('\n');
function discovery(b){
 if(!b?.culture||b.name==='Test Island')return;
 if(b.discovery)return b.discovery;
 const [index,animal,formation,...note]=observations[b.alien?b.id-13:b.id].split(' ');
 const stops=b.sites.filter(s=>Object.values(landmarks).includes(s.name));
 const site=stops[+index];
 const ring=b.name.endsWith(' Ring');
 const route=ring?worlds.filter(o=>o.name.endsWith(' Ring')).map(o=>[o,o.sites[0]]):
  [...stops.filter(s=>s!==site),site].map(s=>[b,s]);
 return b.discovery={animal,formation,note:note.join(' '),site,route,ring}
}
