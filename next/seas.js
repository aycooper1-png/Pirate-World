// Survey coordinates on a 7:5 sheet. Walkable coasts, chart and collision use one outline.
const unit=176,W=1400*unit,H=1000*unit,PI=Math.PI,TAU=2*PI;
const rand=seed=>()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
const islands=[];
function sea(type,rows){for(const [name,x,y,w,h,shape] of rows)islands.push([name,x*unit,y*unit,w*unit,h*unit,type,shape])}
// Daybreak · eastern gulf, tea provinces and the airborne pilgrimage route
sea('sakura',[['Petalwind',1140,330,30,22],['Orchid House',1230,97,43,18],['Red Lantern',948,282,16,24],['Springtide',1305,205,19,16]]);
sea('palm',[['Coconut Cay',1240,355,22,17],['Greenhook',825,380,17,19],['Sweetwater',1183,239,27,21],['Little Pearl',1321,322,10,9]]);
sea('sky',[['Halcyon Rise',1263,411,18,14],['Wind Harp',1006,226,26,18],['Aerie',1100,71,19,15]]);
sea('town',[['Copperlight',1050,340,37,29],['Lark Quay',1209,391,11,10],['Smugglers Bell',1120,151,25,16],['Low Lantern',882,218,12,19]]);
sea('forest',[['Green Cathedral',1045,121,45,54],['Tanglewood',1324,126,23,31],['Sage Hollow',839,309,15,28]]);
sea('canal',[['Glass Harbor',952,172,27,21],['Bellwater',1071,195,15,13],['Spindrift',1264,163,27,12]]);
sea('coral',[['Rainsong',1161,192,13,10],['Moondrop',1283,298,21,11],['Nacre Key',913,361,12,10]]);
// North-west · broad snowfields surrounded by steep fjords
sea('snow',[['Wolfsnow',128,111,58,33],['Hailstone',333,133,48,24],['The White Choir',432,312,55,55],['Cold Lantern',542,231,16,15]]);
sea('pine',[['Brasshorn',211,210,87,35],['Rainwick',522,103,21,15],['Hush Cove',112,386,40,15],['Stag Hill',291,348,25,20]]);
sea('crystal',[['Frostglass',461,159,30,29],['Lunar Shale',223,314,22,16],['Aurora Needle',350,272,24,34],['Beacon Spire',536,368,27,18]]);
sea('town',[['Gale Abbey',408,217,21,21],['Lockheart',138,328,19,18],['Winter Post',261,75,15,14]]);
sea('sky',[['Pale Orchard',84,254,18,14],['Thundercap',511,293,12,16]]);
// Broad equatorial currents, two protective bands and three staggered chains.
sea('volcano',[['Firebell',98,491,17,15],['Black Kettle',318,498,23,17],['Cinder Lock',508,456,13,15],['Ember Gate',51,566,15,10]]);
sea('forest',[['Basilisk',185,531,15,32],['Oldgrowth',926,508,24,17],['Banyon',1039,565,14,13],['Verdant Teeth',1317,474,23,15]]);
sea('town',[['Ravenport',370,462,17,16],['Gold Coin',214,585,11,12],['Bosun',1279,531,25,13],['Sundial',1200,554,13,14],['Farwatch',1366,533,13,9]]);
sea('desert',[['Sunspill',1001,508,34,23],['Salt Vault',220,538,19,19],['Sandbar',1134,574,23,17]]);
sea('cactus',[['Needle Bay',842,522,17,15],['Prickly Key',151,573,12,10],['Needle Eye',1271,455,18,11]]);
sea('snow',[['Crown of Ice',939,568,24,25],['Blue Drift',558,506,12,13]]);
sea('canal',[['Siltwater',1147,509,22,20],['Iron Locks',275,563,24,16],['Old Wharf',812,478,14,14]]);
sea('sakura',[['Crane Palace',264,465,28,20],['Torii Reach',421,499,26,23],['Flower Drum',1092,467,14,13]]);
sea('coral',[['The Singing Reef',385,568,22,21],['Bellshell',836,568,11,12],['Spiral Reef',1203,484,21,15],['Lantern Shell',1301,580,20,16]]);
sea('sky',[['High Veil',333,549,11,12],['Nimbus Hall',951,452,19,12],['Cloudbell',1236,512,11,10]]);
sea('spore',[['Sugarcap',147,471,12,12],['Pepper Pot',476,535,16,12],['Velvet Glen',1081,527,18,16]]);
sea('crystal',[['Night Beacon',519,574,13,11],['Evensong',880,480,12,11]]);
for(let i=0;i<10;i++){const a=i*TAU/10;sea('coral',[[['Wren','Swift','Petrel','Osprey','Tern','Albatross','Heron','Egret','Swan','Loon'][i]+' Ring',1090+39*Math.cos(a),528+32*Math.sin(a),6,5]])}
// Dusk · drowned ruins and giant groves
sea('forest',[['Giantfoot',147,813,64,62],['Fern Hollow',492,767,29,39],['Lost Orchard',265,695,46,29]]);
sea('spore',[['Silk Lantern',396,715,48,38],['Honeycomb',319,876,32,20],['Marzipan',90,703,18,24],['Blue Lichen',501,904,28,17]]);
sea('town',[['Dusk Atoll',220,907,20,17],['Archive Bay',438,823,26,17],['Moonmarket',530,663,26,19]]);
sea('volcano',[['Torch Hollow',210,665,15,14],['Flint',353,787,14,19]]);
sea('coral',[['Sunken Choir',282,782,12,19],['Hollow Reef',199,732,11,11]]);
// Marigold · desert rivers, temple cities and southern pearls
sea('desert',[['Mirage',1000,807,67,30],['Marigold Court',1223,714,42,30],['Saffron',1093,854,36,14]]);
sea('cactus',[['Jawbone',823,917,30,25],['Sand Viper',1170,816,43,35],['Oasis Gate',932,869,20,14]]);
sea('pine',[['Starlight',856,749,41,28],['Wanderers Rest',1294,817,23,24]]);
sea('sky',[['First Light',1081,713,25,25],['Crown of Wind',846,663,19,12]]);
sea('crystal',[['Dawn Prism',1260,890,22,19],['Saltglass',978,687,16,26]]);
sea('coral',[['Pearl Bank',926,735,13,11],['Azure Gardens',1147,686,17,13],['Drift Crown',1014,919,35,25]]);
// The broken meridian and the four angled channels through the central pass.
for(const s of [[685,45,99,119],[656,197,62,126],[696,317,80,100],[649,411,53,49],[762,417,44,50],[611,506,36,54],[790,534,22,41],[695,521,18,18],[631,603,37,44],[748,607,39,38],[688,725,64,93],[693,839,60,101],[670,949,113,76]]){
 sea('ridge',[['The Rust Divide',...s]])
}
// Append after the Divide so saved indices and seeded coastlines stay stable.
// The final field chooses local fauna independently of the inhabitants.
const colonies=[
 ['velshari',"Vel'Shari",'Goldwake','palm',1254,247,20,13,'terrace clear kites orrery falls','Hall of Contracts','Sailcloth Exchange','hale',
  "Four-legged merchants seal their agreements in blue crystals. Follow the gold arches from the exchange to the contract ring."],
 ['lumen','Lumen','Zephyr Crown','sky',942,69,18,12,'karst mist windmill lotus kites','Buoyant Gardens','Updraft Anchorage','hellas',
  "Each floating Lumen is a colony. Warm air rising through this plateau holds their pearl nurseries above the stone."],
 ['stone','Stoneborn','Crucible Deep','volcano',459,605,14,11,'crater ember forge fossil hourglass','The Furnace Lift','Ore Weighhouse','pueblo',
  "These six-legged miners eat stone. Watch for mineral seams across their armor, then follow the lift cables to the deep shaft."],
 ['myco','Mycelari','Violet Weald','spore',326,744,16,13,'valley rain moth orchid falls','Root Parliament','Spore Crossing','longhouse',
  "The speakers you meet share one mind. A web of living threads carries their thoughts between the luminous caps."],
 ['thal','Thalassi','Iceglass Sound','coral',484,261,12,10,'lagoon snow icegate nautilus harp','The Warm Vent','Underice Quay','arctic',
  "Beneath the ice, hot vents feed the settlement. Eight-armed visitors bring their own little seas to the surface."],
 ['skaari','Skaari','Talonreach','snow',270,279,16,13,'alpine snow icegate fossil kites','Banner Eyrie','Hunt Council','fjord',
  "Bronze feathers rise like hackles before a hunt. Red standards mark the ridge where the packs meet."],
 ['arb','Arbiters','Meridian Assize','crystal',863,148,19,13,'table aurora orrery ruins harp','Court of Orbits','Petition Steps','wind',
  "The robed judges hear petitions under suspended rings. A pilgrim arriving at the jade court can see the procession below."],
 ['rem','Remnant','Cinder Relay','cactus',143,635,14,11,'table dust ruins forge hourglass','The Replicator','Salvage Yard','ranch',
  "The original builders are gone. Their black repair probes still gather scrap and launch replacements from this relay."],
 ['choir','Choir','Heliochord','sky',1166,934,15,13,'terrace ember harp orrery windmill','The Field Organ','Resonance Walk','ger',
  "A current from the star reaches this outpost. The glowing vortices are patterns of charged dust held together by magnetic fields."],
 ['arch','Archive','Mnemonic Key','crystal',407,936,17,12,'karst aurora hourglass lotus ruins','Memory Shell','Witness Gallery','salon',
  "A distant civilization lives inside computers. Its light projections tend this shore library of memories and vanished songs."]
];
for(const [,,name,type,x,y,w,h] of colonies)sea(type,[[name,x,y,w,h]]);
// Finish the continental ring after all named islands to retain every save ID.
// Narrow saddles join the old highlands. The four channels remain coastal inlets.
for(const [y,w,h] of [[144,24,46],[431,26,66],[506,16,78],[594,22,87],[656,31,57]]){
 sea('ridge',[['The Rust Divide',700,y,w,h]])
}
// The opposite meridian runs through the chart cut. Leave a strait beside
// Farwatch and Ember Gate, with broader foothills towards the polar caps.
for(const [y,w,h] of [[29,43,96],[137,35,95],[242,47,92],[343,52,97],
 [430,32,78],[510,16,77],[588,21,73],[674,44,84],[776,54,98],[877,62,97],[974,70,91]]){
 sea('ridge',[['The Rust Divide',0,y,w,h]])
}
// The chart stretches each pole across its full width. Overlapping cap
// sections give the Divide a walkable neck there from every approach.
const polarStart=islands.length;
for(const y of [3,997])for(const x of [195,525,875,1205]){
 sea('ridge',[['The Rust Divide',x,y,(x<300||x>1100)?184:224,23]])
}
const polarEnd=islands.length;
const industries={
 velshari:['Magsail Loft','Caravan Docks','Prism Row','Gilded Berth','Watch a magnetic loop tow a cargo skiff. Blue contract crystals record promises between crews.'],
 lumen:['Light Sail Nursery','Storm Catchers','Membrane Reef','Cloud Mooring','Light moves between living cells. A bright lattice lifts a reflector sail from the floating nursery.'],
 stone:['Mass Driver','Bore Nine','Diamond Cut','Basalt Landing','The rails accelerate ore capsules out of the mine. A pressure garden beside them grows diamond tools.'],
 myco:['Spore Nursery','Hypha Grove','Graft Hollow','Pollen Slip','A pod opens and a new colony sprouts. The same threads that feed the houses carry thought.'],
 thal:['Echo Basin','Tide Locks','Siphon Pools','Brine Gate','Watch sound waves travel from the vent. The Thalassi map the seabed by listening to their return.'],
 skaari:['Corvette Range','Pack Ledge','Steel Roost','Raider Pier','A red-striped corvette makes a practice run. Its spine carries a blue magnetic railgun.'],
 arb:['Gravity Vault','Tribunal Steps','Verdict Walk','Embassy Quay','Six field emitters hold a tiny black hole inside a cage. Its glowing disc turns between the poles.'],
 rem:['Nano Foundry','Repair Matrix','Assembly Loop','Input Terminal','Watch the red assembly heads copy a probe from a pattern inherited from a vanished people.'],
 choir:['Flare Array','Pulse Arc','Harmonic Ridge','Wave Break','A pulse travels through a magnetic loop. The outpost repeats a radio song from the star.'],
 arch:['Foresight Engine','Dream Stack','Recall Court','Index Pier','The Archive runs possible futures inside computer shells. A luminous crystal carries a gift of knowledge.']
};
// 051 · The test island. It is on no chart: it only exists when the game is opened through the Test button.
const testing=new URLSearchParams(globalThis.location?.search||'').has('test');
if(testing)sea('town',[['Test Island',1330,670,3.55,3.55]]);
const regionAt=(x,y)=>Math.abs(y/unit-520)<88?'The Gilded Run':Math.abs(y/unit-520)<110?'Stillwater Belt':(y<520*unit?(x<W/2?'Boreal Sea':'Dawn Sea'):(x<W/2?'Dusk Sea':'Marigold Sea'));
// Each survey sets a different relief, prevailing sky and signature sights.
// A site's position is shared by the local chart, roads and renderer.
const surveys={
 'Test Island':'flat clear',
 'Petalwind':'terrace bloom lotus falls kites windmill',
 'Orchid House':'karst mist orchid harp moth',
 'Red Lantern':'crater clear kites forge lotus',
 'Springtide':'valley rain falls windmill orchid',
 'Coconut Cay':'lagoon clear nautilus windmill fossil',
 Greenhook:'karst squall ruins fossil falls',
 Sweetwater:'terrace rain falls lotus nautilus',
 'Little Pearl':'lagoon clear nautilus',
 'Halcyon Rise':'table clear orrery harp kites',
 'Wind Harp':'karst bloom harp windmill orrery',
 Aerie:'valley squall kites ruins harp',
 Copperlight:'valley clear windmill orrery forge falls',
 'Lark Quay':'lagoon bloom kites',
 'Smugglers Bell':'crater mist ruins forge fossil',
 'Low Lantern':'table rain windmill harp',
 'Green Cathedral':'karst mist falls orchid ruins moth',
 Tanglewood:'valley rain moth ruins fossil',
 'Sage Hollow':'crater bloom lotus moth falls',
 'Glass Harbor':'terrace clear falls orrery nautilus',
 Bellwater:'valley rain harp windmill falls',
 Spindrift:'lagoon squall nautilus kites',
 Rainsong:'karst rain harp lotus',
 Moondrop:'crater mist orrery nautilus',
 'Nacre Key':'lagoon clear nautilus',
 Wolfsnow:'alpine snow icegate fossil ruins harp',
 Hailstone:'table squall fossil icegate forge',
 'The White Choir':'karst aurora harp icegate orrery falls',
 'Cold Lantern':'crater snow forge orrery',
 Brasshorn:'alpine clear harp windmill fossil falls',
 Rainwick:'valley rain windmill falls lotus',
 'Hush Cove':'lagoon mist ruins harp orchid',
 'Stag Hill':'terrace bloom windmill orchid ruins',
 Frostglass:'karst aurora icegate orrery lotus',
 'Lunar Shale':'crater mist orrery ruins',
 'Aurora Needle':'alpine aurora harp icegate falls',
 'Beacon Spire':'table clear orrery kites windmill',
 'Gale Abbey':'karst squall harp ruins windmill',
 Lockheart:'crater clear orrery forge',
 'Winter Post':'alpine snow icegate windmill',
 'Pale Orchard':'valley aurora orchid lotus',
 Thundercap:'table squall forge kites',
 Firebell:'crater ember forge hourglass fossil',
 'Black Kettle':'karst squall ruins forge falls',
 'Cinder Lock':'table ember hourglass ruins',
 'Ember Gate':'alpine ember fossil forge',
 Basilisk:'karst mist fossil ruins moth',
 Oldgrowth:'table rain orchid falls fossil',
 Banyon:'terrace clear lotus orchid',
 'Verdant Teeth':'alpine squall ruins falls moth',
 Ravenport:'karst rain forge ruins kites',
 'Gold Coin':'lagoon clear hourglass',
 Bosun:'valley clear kites windmill',
 Sundial:'terrace bloom orrery hourglass',
 Farwatch:'table mist harp',
 Sunspill:'dunes clear hourglass ruins falls fossil',
 'Salt Vault':'crater dust ruins hourglass',
 Sandbar:'lagoon clear nautilus fossil',
 'Needle Bay':'karst dust fossil forge',
 'Prickly Key':'table clear orchid',
 'Needle Eye':'crater clear hourglass fossil',
 'Crown of Ice':'alpine aurora orrery icegate harp',
 'Blue Drift':'lagoon snow icegate',
 Siltwater:'valley mist ruins falls windmill',
 'Iron Locks':'table squall forge windmill ruins',
 'Old Wharf':'terrace rain nautilus',
 'Crane Palace':'karst clear kites lotus falls',
 'Torii Reach':'table mist ruins harp orchid',
 'Flower Drum':'terrace bloom orchid moth',
 'The Singing Reef':'lagoon clear harp nautilus lotus',
 Bellshell:'terrace rain harp',
 'Spiral Reef':'crater squall nautilus ruins',
 'Lantern Shell':'karst bloom lotus moth nautilus',
 'High Veil':'alpine mist falls',
 'Nimbus Hall':'terrace clear orrery kites',
 Cloudbell:'table bloom harp',
 Sugarcap:'valley bloom moth orchid lotus',
 'Pepper Pot':'crater clear windmill forge',
 'Velvet Glen':'karst mist lotus moth falls',
 'Night Beacon':'table aurora orrery',
 Evensong:'alpine bloom harp',
 Giantfoot:'alpine rain fossil falls ruins moth',
 'Fern Hollow':'crater mist moth fossil orchid',
 'Lost Orchard':'terrace bloom windmill ruins lotus',
 'Silk Lantern':'karst bloom moth kites lotus harp',
 Honeycomb:'table clear orchid hourglass windmill',
 Marzipan:'terrace clear windmill moth lotus',
 'Blue Lichen':'valley mist icegate moth falls',
 'Dusk Atoll':'lagoon squall nautilus ruins windmill',
 'Archive Bay':'table clear ruins orrery harp',
 Moonmarket:'terrace bloom orrery hourglass kites',
 'Torch Hollow':'crater ember forge fossil',
 Flint:'table dust fossil ruins',
 'Sunken Choir':'karst mist harp ruins',
 'Hollow Reef':'lagoon clear fossil',
 Mirage:'dunes dust hourglass fossil ruins orrery',
 'Marigold Court':'terrace clear lotus hourglass falls orchid',
 Saffron:'table bloom ruins kites windmill',
 Jawbone:'karst clear fossil ruins forge',
 'Sand Viper':'dunes dust fossil hourglass windmill',
 'Oasis Gate':'valley clear falls orchid',
 Starlight:'alpine aurora orrery falls icegate',
 'Wanderers Rest':'valley mist windmill harp ruins',
 'First Light':'terrace clear kites orrery falls',
 'Crown of Wind':'karst squall windmill harp',
 'Dawn Prism':'valley bloom orrery orchid icegate',
 Saltglass:'table clear hourglass icegate ruins',
 'Pearl Bank':'lagoon clear lotus',
 'Azure Gardens':'terrace rain orchid falls',
 'Drift Crown':'karst squall nautilus fossil orrery'
};
for(const row of colonies)surveys[row[2]]=row[8];
const landmarks={orrery:'Celestial Court',fossil:'Leviathan Bones',falls:'Ribbon Falls',harp:'Windstrings',ruins:'Lost Colonnade',orchid:'Orchid Grove',windmill:'Mill Hill',icegate:'Frost Arch',forge:'Sun Forge',nautilus:'Shell Garden',kites:'Kite Festival',lotus:'Lotus Shrine',hourglass:'Sands of Time',moth:'Moth Sanctuary'};
const centers={sakura:'Crimson Pagoda',canal:'Grand Cascade',volcano:'Lava Crown',town:'Signal Point',forest:'Elder Tree',cactus:'Oasis',snow:'Sky Keep',pine:'Beacon',palm:'Signal Point',coral:'Pearl Court',crystal:'Prism',sky:'Sun Temple',spore:'Great Cap',desert:'Golden Palace',ridge:'The Divide'};
const smallKeys=new Set(['Little Pearl','Nacre Key','Prickly Key','Gold Coin','Farwatch','Bellshell','Blue Drift','Cloudbell','Night Beacon','Hollow Reef','Pearl Bank']);
const worlds=islands.map(([name,x,y,w,h,type],id)=>{
 const ring=name.endsWith(' Ring'),ridge=type==='ridge';
 const [relief,weather,...kinds]=(surveys[name]||(ridge?'alpine ember':'lagoon clear')).split(' ');
 const scale=ring?.24:smallKeys.has(name)?.38:ridge||name==='Test Island'?1:kinds.length<3?.77:1;
 const size=v=>ridge?v:scale*(Math.min(v,5600)+Math.max(0,v-5600)*.21);
 w=size(w);h=size(h);
 const r=rand(id*1891+91),points=[],a0=r()*TAU,ph=r()*TAU,fi=r()*TAU;
 for(let i=0;i<100;i++){
  const a=i*TAU/100, c=Math.cos(a-a0);
  const bay=(relief==='lagoon'?.56:relief==='karst'?.29:.18)*Math.max(0,c)**(relief==='lagoon'?5:14);
  const d=id>=polarStart&&id<polarEnd||name==='Test Island'
   ?.98+.036*Math.sin(7*a+ph)+.025*Math.cos(11*a+fi)
   :.94-bay+.115*Math.sin((3+id%3)*a+ph)+.08*Math.sin(6*a+fi)+.04*Math.cos(13*a+ph)+r()*.036;
  points.push([w*d*Math.cos(a),h*d*Math.sin(a)])
 }
 const path=new Path2D();points.forEach(p=>path.lineTo(...p));path.closePath();
 const style=(id*3+Math.floor(id/5))%5;
 const b={name,x,y,w,h,type,id,path,points,style,weather,relief,sites:[],rx:w*.49,rz:h*.49};
 b.sites.push({x:0,z:0,kind:'center',name:centers[type]});
 // The original central segment overlaps long mountain saddles. The
 // western ledge has a dry bench and no second ridge under the keep.
 if(ridge&&x===695*unit&&y===521*unit){
  b.rustKeep={x:-1600,z:200,kind:'rust-keep',name:'Rust Divide Keep',radius:125};
  b.sites.push(b.rustKeep)
 }
 if(ring){
  const kind=['nautilus','harp','orrery','windmill','lotus','ruins','orchid','kites','moth','icegate'][id-80];
  b.sites[0]={x:0,z:0,kind,name:landmarks[kind]};
  b.weather=['clear','rain','aurora','clear','bloom','mist','rain','clear','bloom','snow'][id-80]
 }
 if(name==='Test Island'){
  // Castle in the middle, stage in the west, fortress in the east beside the dock.
  const shore=points[25][1];b.sites=[{x:0,z:-110,kind:'castle',name:'Test Castle'},{x:-250,z:170,kind:'stage',name:'The Stage'}];
  b.port={kind:'port',name:'Test Dock',x:0,z:shore-147,shore,sign:1};b.sites.push(b.port,{x:275,z:150,kind:'fort',radius:110,name:'Test Fortress'})
 }else if(!ring&&!ridge){
  const ports=['Lantern Row','West Market','Upper Town','East Ward','Quayside'];
  const quarters={
   desert:['Spice Bazaar','Silk Alley','Saffron Court','Sun Gate','Copper Steps'],
   canal:['Waterworks','Lock Market','Old Quay','Boatwrights','Blue Steps'],
   sky:['Sun Row','Airship Yard','Belfry','Kite Lane','Rain Square'],
   pine:['Woodcutters','Mill Road','Watch Hill','Hearth Lane','Old Lodge'],
   snow:['Snowbell','Wool Market','Frost Ward','Hearth Row','Winter Gate'],
   spore:['Cap Quarter','Berry Market','Honey Lane','Spore Hall','Mossy Yard']
  };
  const places=kinds.length===1?[kinds[0],'town']:kinds.length===2?[kinds[0],'town',kinds[1],'town']:
   [kinds[0],'town',kinds[1],'town',kinds[2],kinds[3]||'town','town','town'];
  let n=0;
  places.forEach((kind,j)=>{
   const a=TAU*j/places.length;
   let X=Math.sin(a)*b.rx,Z=Math.cos(a)*b.rz;
   // Follow irregular inlets inland and leave room for the whole district.
   function dry(){
    if(coastDistance(b,X,Z)<Math.min(205,Math.min(w,h)*.25))return false;
    for(let k=0;k<24;k++)if(coastDistance(b,X+100*Math.cos(k*TAU/24),Z+100*Math.sin(k*TAU/24))<0)return false;
    return true
   }
   for(let step=0;step<20&&!dry();step++){X*=.92;Z*=.92}
   const label=kind==='town'?(quarters[type]||ports)[n++]:landmarks[kind];
   b.sites.push({x:X,z:Z,kind,name:label})
  })
 }
 // Tidal channels feed broad inland lagoons. Choose a route which
 // avoids the settlements, the start, and the island's ceremonial axis.
 b.channels=[];
 if(!ring&&!ridge&&Math.min(w,h)>1150&&
    (['canal','palm','coral','desert','cactus'].includes(type)||['lagoon','valley'].includes(relief)||name==='Petalwind')){
  const count=type==='canal'?2:1;
  for(const side of [id%2?1:-1,id%2?-1:1]){
   const river={side,sign:id%3?1:-1,width:Math.min(174,w*.049),phase:id*.83};
   river.z=h*(id%4===0?.21:-.16)*river.sign;
   river.x=riverX(b,river,river.z);
   river.radius=Math.min(w,h)*.105;
   if(b.sites.some(s=>riverDistance(b,river,s.x,s.z)<205))continue;
   b.channels.push(river);
   if(b.channels.length===count)break
  }
 }
 return b
});
// The second chart edge renders the same terrain in local coordinates.
// Reuse the seed, coast and sites so crossing the seam never rerolls a mountain.
for(const b of worlds.filter(b=>b.type==='ridge'&&b.x===0)){
 worlds.push({...b,x:W,seamCopy:true})
}
function riverX(b,r,z){
 return r.side*b.w*(.199+.033*Math.sin(z/b.h*9+r.phase)+.021*Math.cos(z/b.h*14))
}
function riverDistance(b,r,x,z){
 const lake=Math.hypot(x-r.x,z-r.z)-r.radius;
 const channel=Math.max(Math.abs(x-riverX(b,r,z))-r.width,(r.z-z)*r.sign);
 return Math.min(lake,channel)
}
function paintChannels(c,b,color){
 if(!b.channels.length)return;
 c.save();c.clip(b.path);c.fillStyle=color;
 for(const r of b.channels){
  const border=new Path2D();
  for(const sign of [-1,1])for(let i=0;i<=96;i++){
   const z=r.z+r.sign*b.h*1.55*(sign===1?96-i:i)/96;
   border.lineTo(riverX(b,r,z)+sign*r.width,z)
  }
  c.fill(border);c.beginPath();c.arc(r.x,r.z,r.radius,0,TAU);c.fill()
 }
 c.restore()
}
// Signed distance along a radial line to the shared 100-segment coastline.
function coastDistance(b,x,z,outerOnly=false){
 const i=Math.floor(((Math.atan2(z/b.h,x/b.w)/TAU+1)%1)*100)%100;
 const [u,v]=b.points[i],[m,n]=b.points[(i+1)%100];
 const f=(x*(n-v)-z*(m-u))/(u*n-v*m);
 let d=f>.00001?Math.hypot(x,z)*(1/f-1):Math.min(b.w,b.h);
 if(!outerOnly&&b.channels)for(const r of b.channels)d=Math.min(d,riverDistance(b,r,x,z));
 return d
}
// Architectural influences are references for fictional societies. Individual
// islands share construction traditions but vary in trim, plant life and sites.
const traditions={
 nile:'Ancient Egypt',sumer:'Mesopotamia',hellas:'Ancient Greece',roma:'Roman',pueblo:'Pueblo',longhouse:'Haudenosaunee',
 paraty:'Brazilian coast',loft:'Industrial New York',ranch:'Rural Texas',sahel:'Sahelian',swahili:'Swahili coast',
 ger:'Mongolian steppe',han:'Chinese courtyard',edo:'Japanese timber',rus:'Russian timber',
 stone:'Jerusalem limestone',white:'Tel Aviv modernism',hale:'Hawaiian hale',babel:'Babylonian',chola:'South Indian',
 guild:'Medieval European',salon:'Enlightenment European',colonial:'Colonial era',shelter:'Prehistoric rock shelters',
 fjord:'Viking',andean:'Inca',arctic:'Inuit',oar:'Sea Peoples fantasy',wind:'Persian wind towers',khmer:'Khmer',
 malay:'Malay stilt villages',tudor:'Tudor'
};
const islandsByStyle={
 edo:[0,3,66,87],han:[1,2,65,67,86],hale:[4,7,70,80],malay:[5,16,69,97],paraty:[6,12,64,117],
 hellas:[8,23,52,112],chola:[9,47,105,106],khmer:[10,15,93,77],loft:[11,43,63],tudor:[13,29,37,75],
 colonial:[14,51,95],longhouse:[17,46,92],roma:[18,35,98],white:[19,50,114],oar:[20,71,81,102,85,103],
 swahili:[21,68,84,116,118],stone:[22,74,115],rus:[24,38,60,96,88],arctic:[25,27,61,89],fjord:[26,30,41,49],
 ger:[28,31,39,111],wind:[32,78,104,83,113],shelter:[33,44,45,101,82,91],guild:[34,36,40,76],salon:[53,79,99,110],
 andean:[42,48,72,90],nile:[54,56],sumer:[55,109],pueblo:[57,59,107],ranch:[58,108],babel:[62,73],sahel:[94,100],
};
const regions={
 prairie:['Tallgrass prairie','grassland',[28,31,39,51,58,92,108,111]],
 marsh:['Mangrove wetlands','estuary',[5,16,19,21,47,62,64,69,97,117]],
 mesa:['Red rock scrub','badlands',[44,55,57,59,100,101,107]],
 tundra:['Polar tundra','glacier',[24,25,26,27,34,60,61,89]],
 bamboo:['Bamboo forest','ravine',[1,2,3,65,66,67,86]],
 savanna:['Acacia savanna','kopjes',[54,56,94,109]],
 cloudwood:['Cloud forest','cordillera',[10,15,42,48,72,90,91,93]],
 cypress:['Cypress groves','limestone',[8,18,22,23,35,52,74,98,112,115]]
};

const naturalNames={sakura:'Blossom hills',palm:'Palm coast',forest:'Deep woods',pine:'Evergreen forest',town:'Meadowlands',coral:'Coral gardens',spore:'Fungal forest',sky:'Sky plateau',snow:'Snowfields',canal:'River country',desert:'Sand sea',cactus:'Dry scrub',volcano:'Volcanic slopes',crystal:'Crystal fields',ridge:'The Divide'};
for(const b of worlds){
 b.biome=b.type;b.ecology=naturalNames[b.type];
 for(const [key,[label,relief,ids]] of Object.entries(regions))if(ids.includes(b.id)){
  b.biome=key;b.ecology=label;b.relief=relief
 }
 b.culture=Object.keys(islandsByStyle).find(k=>islandsByStyle[k].includes(b.id));
 if(b.name==='Test Island')b.culture='guild';
 b.tradition=traditions[b.culture]||'Unsettled';
 const colony=colonies.find(row=>row[2]===b.name);
 if(colony){
  b.alien=colony[0];b.culture='star-'+b.alien;b.tradition=colony[1];
  b.fauna=colony[11];b.account=colony[12];b.sites[0].name=colony[9];
  b.sites.find(s=>s.kind==='town').name=colony[10]
 }
 b.cold=b.biome==='tundra'||b.weather==='snow';
 b.wet=b.biome==='marsh'||b.weather==='rain'||b.weather==='squall';
 b.dry=['desert','cactus'].includes(b.type)||['mesa','savanna'].includes(b.biome);
 b.paving=b.wet?3:['roma','andean','hellas','stone','loft','white','salon','khmer'].includes(b.culture)?2:b.dry?1:0;
 b.road=['Footpath','Packed earth','Stone paving','Timber walk'][b.paving];
 b.engineering=b.cold?'Insulated walls':b.wet?'Raised floors':b.dry?'Shaded courts':b.relief==='cordillera'?'Stepped stonework':'Local foundations'
}

// Streets are laid out after the rivers, so a quay can share a real
// shoreline with its village. Positions stay in island-local coordinates.
const seats=new Map([['Petalwind','Vermilion Court'],['Copperlight','Admiralty Hill'],['Glass Harbor','Tide Palace'],['Marigold Court','Saffron Citadel'],['Gale Abbey','Stormhold']]);
for(const b of worlds){
 b.roads=[];b.wards=[];b.districts=b.sites;
 // A natural western landing path: no new island, settlement or voyage
 // door. Stop on dry ground; the ordinary bare-shore gangplank remains.
 if(b.rustKeep){const q=b.rustKeep,v=q.z+104;let shore=q.x;
  while(shore>-b.w*1.2&&coastDistance(b,shore-10,v)>22)shore-=10;
  b.roads.push([[shore,v],[q.x-105,v],[q.x,v],[q.x,q.z+63]]);
  b.planned=true;continue
 }
 if(b.sites.length<2)continue;
 const towns=b.sites.filter(s=>s.kind==='town');
 const room=(s,r)=>Array.from({length:32},(_,i)=>coastDistance(b,s.x+r*Math.sin(i*TAU/32),s.z+r*Math.cos(i*TAU/32))).every(d=>d>95);
 const seat=towns.find(s=>room(s,325));
 if(!b.alien&&seat&&(seats.has(b.name)||Math.min(b.w,b.h)>2400)){
  seat.kind=seats.has(b.name)?'capital':'manor';
  seat.name=seats.get(b.name)||(['Hill House','Cedar Hall','Orchard Manor','Watch House','The Grange'][b.style])
 }
 // One agricultural district supplies the bigger towns.
 if(towns.length>=3){
  const farm=towns.at(-1);farm.kind='farm';
  farm.name=['desert','cactus'].includes(b.type)?'Date Groves':['pine','snow','crystal'].includes(b.type)?'Timber Yard':'Orchard Farm'
 }
 if(b.alien){
  const [facility,second,third,,tech]=industries[b.alien];
  const farm=b.sites.find(s=>s.kind==='farm');farm.name=facility;
  towns[1].name=second;towns[2].name=third;b.tech=tech

 }
 // Face the pier out to sea, leaving the opposite street for overland traffic.
 if(b.name==='Test Island')continue;
 if(Math.min(b.w,b.h)>920)for(const sign of [1,-1]){
  const shore=b.points[sign===1?25:75][1],z=shore-sign*147;
  if(Math.abs(z)<490||b.sites.some(s=>Math.hypot(s.x,s.z-z)<400))continue;
  if(![-81,-48,0,48,81].every(x=>[-74,0,74].every(v=>coastDistance(b,x,z+v)>25)))continue;
  b.port={kind:'port',name:'Harbor Market',x:0,z,shore,sign};
  b.sites.push(b.port);break
 }
 // A cape or river can obstruct the central berth. Walk the outer
 // coastline for a sheltered, dry market and a clear seaward approach.
 if(!b.port&&Math.min(b.w,b.h)>920){
  const offsets=[.16,.31,.43,.56,.66,.74,.08];
  // Surveyed gentler approaches to the uplands.
  if(b.name==="Basilisk")offsets.unshift(.21);
  if(b.name==="Tanglewood")offsets.unshift(.22);
  search: for(const f of offsets)for(const side of [-1,1])for(const sign of [1,-1]){
   const x=b.w*f*side;
   let t=1.24*b.h;
   while(t>540&&coastDistance(b,x,sign*t)<0)t-=15;
   if(t<=540)continue;
   let a=t,c=t+15;
   for(let i=0;i<18;i++){
    const q=(a+c)/2;
    if(coastDistance(b,x,sign*q)>0)a=q;else c=q
   }
   const shore=sign*a,z=shore-sign*147;
   if(b.sites.some(s=>Math.hypot(s.x-x,s.z-z)<545))continue;
   if(![-115,-81,-42,0,42,81,115].every(u=>[-86,0,86].every(v=>coastDistance(b,x+u,z+v)>32)))continue;
   if(![-20,0,20].every(u=>[16,40,74,116].every(d=>coastDistance(b,x+u,shore+d*sign)<-4)))continue;
   b.port={kind:'port',name:'Harbor Market',x,z,shore,sign};
   b.sites.push(b.port);break search
  }
 }
}
for(const b of worlds)if(b.alien&&b.port)b.port.name=industries[b.alien][3];
// Separate, surveyed harbour station: preserve the town, kite field and existing port.
{const b=worlds.find(b=>b.name==='Lark Quay');if(b?.port)b.sites.push({x:205.28,z:916.8,kind:'fort',radius:110,name:'Breakwater Station'})}
// A second, smaller pier shares Bosun's ordinary sailing and landing rules.
{const b=worlds.find(b=>b.name==='Bosun');
 b.fortressPort={x:-760,z:-1649,sign:-1,kind:'fortress-port',radius:275,name:'Greyglass Roads'};
 b.sites.push(b.fortressPort);
}
// A separate surveyed military basin. This site is not the public port.
{const L=globalThis.pirateMarineHQ,b=L&&worlds[L.HQ.island];if(b?.name==='Copperlight'){
 const h=L.HQ;b.marineHQ={kind:'marine-hq',name:h.name,x:h.x,z:h.shore-h.sign*177,shore:h.shore,sign:h.sign,radius:185};b.sites.push(b.marineHQ)
}}
// At the wheel the harbour walls are masonry for the hull (hqPass), never ground under the keel: a ship sails out below the gate's bridge.
function hqAfloat(){return typeof Play!=='undefined'&&!!Play.ship?.aboard}
function hqQuay(b,x,z){
 const h=b.marineHQ,L=globalThis.pirateMarineHQ;if(!h||!L)return false;
 const u=x-h.x,v=(z-h.shore)*h.sign;if(v>-95&&!hqAfloat()&&L.deck(u,v))return true;return L.piers.some(([a,c,w,d])=>Math.abs(u-a)<=w/2&&Math.abs(v-c)<=d/2)
}
function quay(b,x,z){
 if(hqQuay(b,x,z))return true;
 const f=b.fortressPort;
 if(f&&Math.abs(x-f.x)<=7){const v=(z-f.z)*f.sign;if(v>=124&&v<=184)return true}
 const s=b.port;
 return !!s&&Math.abs(x-s.x)<=7&&(z-s.shore)*s.sign>=-24&&(z-s.shore)*s.sign<=76
}
function roadDistance(b,x,z){
 let best=Infinity;
 for(const line of b.roads){
  for(let i=1;i<line.length;i++){
   const [a,c]=line[i-1],[u,v]=line[i];
   if(x<Math.min(a,u)-best||x>Math.max(a,u)+best||z<Math.min(c,v)-best||z>Math.max(c,v)+best)continue;
   const dx=u-a,dz=v-c,t=Math.max(0,Math.min(1,((x-a)*dx+(z-c)*dz)/(dx*dx+dz*dz||1)));
   best=Math.min(best,Math.hypot(x-a-t*dx,z-c-t*dz))
  }
 }
 return best
}
function districtRadius(s){
 return s.radius|| (s.kind==='capital'?201:s.kind==='center'?100:s.kind==='manor'?94:76)
}
// Connect approaches using the nearest existing junction. When a direct
// route crosses a cove or another building, search the dry ground around it.
// Short side streets grow out of existing inter-district roads. Keep their
// survey separate from chart destinations so old travel links still work.
function planWards(b){
 const compact=['loft','roma','white','babel','han','salon','stone','edo','paraty','chola','sumer','swahili'].includes(b.culture);
 const open=['arctic','ger','ranch','shelter','longhouse','hale'].includes(b.culture);
 const reach=Math.sqrt(b.w*b.h),density=compact?1.28:open?.47:.92;
 const limit=Math.min(11,Math.round(density*(reach/880+(b.port?1:0)+(seats.has(b.name)?2:0))));
 const rows=Math.min(6,Math.max(2,Math.round(1+density*reach/1220)));
 const step=open?39:compact?26:30;
 const candidates=[];
 for(const line of b.roads)for(let j=1;j<line.length;j++){
  const [x,z]=line[j-1],dx=line[j][0]-x,dz=line[j][1]-z,len=Math.hypot(dx,dz);
  for(let d=100;d<len-80;d+=175){
   const X=x+d*dx/len,Z=z+d*dz/len;
   let score=Infinity;
   for(const s of b.sites)if(['capital','port','town','farm','manor'].includes(s.kind))
    score=Math.min(score,Math.hypot(X-s.x,Z-s.z)*(s.kind==='capital'?.57:s.kind==='port'?.8:1));
   if(Number.isFinite(score))candidates.push({X,Z,u:-dz/len,v:dx/len,score})
  }
 }
 for(const {X,Z,u,v,score} of candidates.sort((a,c)=>a.score-c.score)){
  if(b.wards.length>=limit)break;
  if(score>1700||b.wards.some(w=>Math.hypot(w.x-X,w.z-Z)<370))continue;
  for(const dir of [1,-1]){
   const dx=u*dir,dz=v*dir;
   const point=(d,a=0)=>[X+d*dx+a*dz,Z+d*dz-a*dx];
   let n=0;
   for(;n<rows;n++){
    const [x,z]=point(36+n*step);
    if(coastDistance(b,x,z)<(b.type==='sky'?649:410)||roadDistance(b,x,z)<33||
     b.sites.some(s=>Math.hypot(x-s.x,z-s.z)<(s.kind==='capital'?365:s.kind==='center'?310:245))||
     b.wards.some(w=>Math.hypot(w.x-x,w.z-z)<260))break
   }
   if(n<2)continue;
   const end=36+(n-1)*step, [x,z]=point(end/2);
   const ward={kind:'ward',x,z,dx,dz,n,step,end,point};
   b.wards.push(ward);b.roads.push([[X,Z],point(end+7)]);
   break
  }
 }
 if(b.name==='Moondrop'){const academy=b.sites.find(s=>s.kind==='town');if(academy)academy.name='Four Seas Academy'}
 b.districts=b.sites.concat(b.wards)
}
function planRoads(b){
 if(b.planned)return;
 b.planned=true;
 if(b.sites.length<2)return;
 const junctions=[];
 for(const s of b.sites){
  if(s===b.fortressPort)continue;
  const dir=s.kind==='port'||s.kind==='marine-hq'?-s.sign:1;
  if(b.name==='Pearl Bank'&&s.kind==='center'){junctions.push([120,0]);b.roads.push([[57,0],[120,0]]);continue}
  const offset=s.kind==='capital'?237:s.kind==='center'?(b.h<900&&b.type!=='town'?135:219):s.kind==='manor'?127:s.kind==='fort'?122:s.kind==='castle'?120:s.kind==='stage'?70:s.kind==='marine-hq'?202:107;
  const z=s.z+dir*offset;
  const start=s.kind==='port'?s.shore-s.sign*18:s.kind==='town'?s.z:s.kind==='center'?s.z+(b.type==='volcano'?87:68):s.kind==='capital'?s.z-66:s.kind==='manor'?s.z+25:s.kind==='farm'?s.z:s.kind==='fort'?s.z+85:s.kind==='castle'?s.z+98:s.kind==='stage'?s.z+30:s.kind==='marine-hq'?s.z-s.sign*42:s.z+74;
  const end=coastDistance(b,s.x,z)>12?z:s.z+dir*81;
  junctions.push([s.x,end]);
  if(s.kind==='capital')for(const v of [-24,104])b.roads.push([[s.x-98,s.z+v],[s.x+98,s.z+v]]);
  b.roads.push([[s.x,start],[s.x,end]]);
  if(s.kind==='center'&&['town','canal','sakura','desert'].includes(b.type)){
   const w=b.type==='canal'?111:87;
   s.radius=184;
   for(const side of [-1,1]){
    const u=w*side;
    for(const v of [-119,0,...(b.type==='sakura'?[]:[119])]){
     if(coastDistance(b,u,v)<134)continue;
     b.roads.push(v===119?[[0,119],[u,119]]:[[0,119],[u,119],[u,v]])
    }
   }
  }
 }
 const dist=(a,c)=>Math.hypot(a[0]-c[0],a[1]-c[1]);
 function pass(x,z){
  return coastDistance(b,x,z)>10&&!b.sites.some(s=>s!==b.fortressPort&&Math.abs(x-s.x)<districtRadius(s)&&Math.abs(z-s.z)<districtRadius(s))
 }
 function clear(a,c){
  const n=Math.ceil(dist(a,c)/18);
  for(let i=1;i<n;i++)if(!pass(a[0]+(c[0]-a[0])*i/n,a[1]+(c[1]-a[1])*i/n))return false;
  return true
 }
 function route(a,c){
  if(clear(a,c))return [a,c];
  for(const size of [104,44,18]){
   const open=[[a,null,0]],visited=new Set();
   for(let count=0;open.length&&count<12000;count++){
    const node=open.pop(),p=node[0];
    if(dist(p,c)<size*2&&clear(p,c)){
     const points=[c];for(let n=node;n;n=n[1])points.push(n[0]);
     const path=[a];
     for(let i=points.length-1;i>0;){
      let j=0;while(j<i-1&&!clear(points[i],points[j]))j++;
      path.push(points[j]);i=j
     }
     return path
    }
    for(const [dx,dz] of [[0,1],[0,-1],[1,0],[-1,0],[1,1],[-1,1],[1,-1],[-1,-1]]){
     const q=[p[0]+dx*size,p[1]+dz*size],key=Math.round(q[0])*100000+Math.round(q[1]);
     if(visited.has(key)||!pass(...q)||!clear(p,q))continue;
     visited.add(key);
     const score=dist(q,c);let i=0,hi=open.length;
     while(i<hi){const mid=(i+hi)>>1;if(open[mid][2]<score)hi=mid;else i=mid+1}
     open.splice(i,0,[q,node,score])
    }
   }
  }
  return null
 }
 const connected=[junctions.shift()];
 while(junctions.length){
  let best=Infinity,start,index;
  for(const point of connected)junctions.forEach((q,i)=>{const d=dist(point,q);if(d<best){best=d;index=i;start=point}});
  const next=junctions.splice(index,1)[0],line=route(start,next);
  if(line)b.roads.push(line);
  else b.disconnected=true;
  connected.push(next)
 }
 planWards(b);
 const f=b.fortressPort;
 if(f&&b.port){
  const inner=f.z-f.sign*310;
  const line=[[f.x,inner],[f.x+250,inner],[b.port.x,b.port.z-b.port.sign*112]];
  if(line.slice(1).every((point,i)=>clear(line[i],point)))b.roads.push(line);
 }
}
function drawRoutes(c,b){
 planRoads(b);c.beginPath();
 for(const line of b.roads){
  c.moveTo(...line[0]);
  for(let i=1;i<line.length;i++)c.lineTo(...line[i])
 }
 c.lineJoin='round';c.lineCap='round';c.stroke()
}

function islandAt(x,y){
 return worlds.find(b=>Math.abs(x-b.x)<1.25*b.w&&Math.abs(y-b.y)<1.25*b.h&&(coastDistance(b,x-b.x,y-b.y)>=0||quay(b,x-b.x,y-b.y)))
}
function climateAt(x,z){
 let nearest=-1260,weather='clear',coast=null;
 for(const b of worlds){
  if(Math.abs(x-b.x)>b.w*1.25+1500||Math.abs(z-b.y)>b.h*1.25+1500)continue;
  const d=coastDistance(b,x-b.x,z-b.y);
  if(d>nearest){nearest=d;weather=b.weather;coast=b}
 }
 return {coast,weather,strength:Math.min(1,1+nearest/1260),offshore:Math.max(0,-nearest)}
}
// Paint visible islands once, retaining only a small neighbourhood.
const cache=new Map();
function paint(b){
 if(cache.has(b))return cache.get(b);
 const {w,h,type,path:p}=b,r=rand(139+b.id*973);
 const img=document.createElement('canvas'),scale=Math.min(1.4,1340/(2.48*Math.max(w,h)+166));
 img.width=Math.ceil((w*2.48+166)*scale);img.height=Math.ceil((h*2.48+166)*scale);
 const c=img.getContext('2d');c.translate(img.width/2,img.height/2);c.scale(scale,scale);
 const dot=(x,y,a,k,col)=>{c.beginPath();c.ellipse(x,y,a,k,0,0,TAU);c.fillStyle=col;c.fill()};
 function shape(col,...q){c.beginPath();for(let i=0;i<q.length;i+=2)c.lineTo(q[i],q[i+1]);c.closePath();c.fillStyle=col;c.fill()}
 function line(col,width,...q){c.beginPath();for(let i=0;i<q.length;i+=2)c.lineTo(q[i],q[i+1]);c.lineWidth=width;c.strokeStyle=col;c.stroke()}
 function edge(color,t){c.lineWidth=t;c.strokeStyle=color;c.stroke(p)}
 const ice=type==='snow', dry=['desert','cactus'].includes(type),rock=type==='ridge'||type==='volcano',city=['town','canal'].includes(type);
 c.lineJoin=c.lineCap='round';
 edge('#30dad535',110);edge('#42e5d945',84);edge('#5ef6d984',58);edge('#86f4dcb8',36);
 c.setLineDash([8,6,25,4,3,7]);edge('#effff390',43);c.setLineDash([]);edge('#6aded2',34);
 edge('#ffffec',13);edge('#ac6d37',5);c.fillStyle=ice?'#d3faff':rock?'#dd8a51':'#ffe5a1';c.fill(p);
 c.save();c.clip(p);
 const colors=ice?['#b8dfed','#f8ffff']:dry?['#d98944','#ffcf6e']:rock?['#863e38','#cc6440']:type==='forest'?['#217455','#78b34c']:['#60a542','#b4d952'];
 const g=c.createLinearGradient(0,-h,0,h);g.addColorStop(0,colors[1]);g.addColorStop(1,colors[0]);c.fillStyle=g;c.fill(p);
 const rim=Math.min(1,w/190);
 if(!rock){edge(ice?'#8fbed1':dry?'#ebb15c':'#55933a',66*rim);edge(ice?'#d8f4f4':'#d59547',53*rim);edge(ice?'#e6faff':'#ffdb86',48*rim);edge(ice?'white':'#ffecaf',28*rim)}
 for(let n=0;n<Math.min(9500,w*h/54);n++){let x=(r()-.5)*w*2.3,y=(r()-.5)*h*2.3;dot(x,y,r()*3+.5,r()+.6,r()<.5?'#fff9b650':'#754b2527')}
 c.strokeStyle='#f4cd80';c.lineWidth=13;drawRoutes(c,b);
 c.restore();
 const shadow=()=>dot(5,1,15,6,'#30221643');
 function palm(){
  shadow();line('#613824',5,0,0,-4,-14,0,-30);line('#e8ad59',2,-1,-2,-5,-15,-1,-30);
  c.translate(0,-29);
  for(let i=0;i<7;i++){c.rotate(.897);shape('#145b42',0,0,6,-9,15,-9,22,-1,13,-4,11,-2,8,-5,4,-2);shape(i%2?'#69b83c':'#94cf47',0,0,6,-10,15,-10,22,-1,13,-7,6,-6)}
  dot(1,1,4,3,'#b46823')
 }
 function tree(){
  shadow();
  if(ice||type==='pine'){
   line('#603921',5,0,0,0,-11);
   for(let i=0;i<3;i++){let y=-4-i*10,a=15-i*3;shape('#195747',-a,y,0,y-25,a,y);shape(ice?'#e4ffff':'#459d55',-a,y-3,0,y-25,a*.5,y-10,0,y-6,-3,y-10)}
  }else if(type==='cactus'){
   line('#12634c',8,0,0,0,-35);line('#268450',6,-10,-24,-10,-14,10,-14,10,-28);line('#8aca57',2,-2,-2,-2,-33);dot(0,-38,4,3,'#fb5352')
  }else{
   line('#643c29',6,0,0,0,-13);dot(1,-18,19,16,'#175b37');dot(-3,-23,16,14,'#278947');dot(-7,-28,11,8,'#78bd3a');dot(9,-21,7,7,'#3e9d39');dot(-10,-30,5,3,'#abd957')
  }
 }
 function house(){
  shadow();shape('#fce4a6',-14,-20,14,-20,14,0,-14,0);c.fillStyle='#91502e';c.fillRect(-5,-12,7,12);c.fillStyle='#38737a';c.fillRect(5,-14,5,7);
  shape('#893824',-18,-15,-8,-33,10,-33,19,-15);shape('#d65330',-19,-18,-9,-35,10,-35,18,-18);line('#ff9950',3,-10,-34,10,-34);line('#fff3ce',2,-16,-19,15,-19)
 }
 function peak(){
  shadow();shape('#623c39',-34,0,-11,-55,10,-58,36,0);shape(rock?'#b65333':'#627589',-34,-2,-11,-55,3,-50,-3,-14,-15,-4);
  shape(rock?'#e47d3c':'#889bad',-34,-2,-11,-55,-5,-55,-18,-18);
  shape(rock?'#fbba5a':'#fff',-19,-36,-11,-56,10,-58,20,-35,5,-41,1,-32,-6,-42);
  if(type==='volcano'){dot(0,-55,11,4,'#ff6130');line('#ff9e25',3,1,-52,6,-35,0,-24,4,-13)}
 }
 function beacon(){
  shadow();c.fillStyle='#fff2cf';c.fillRect(-10,-44,20,44);c.fillStyle='#ce4730';c.fillRect(-10,-22,20,10);c.fillStyle='#173c49';c.fillRect(-12,-52,24,10);c.fillStyle='#ffe380';c.fillRect(-7,-51,14,7);
  shape('#b73623',-16,-52,0,-67,16,-52);line('#573b21',2,0,-60,0,-82);shape('#ff5631',0,-82,22,-78,0,-72)
 }
 const objects=[],spread=(x,y)=>objects.every(o=>(o.x-x)**2+(o.y-y)**2>900);
 if(!rock&&!dry&&!ice)objects.push({x:0,y:-25,k:1.28,draw:beacon});
 if(rock||ice)objects.push({x:0,y:-12,k:Math.min(3,w/65),draw:peak});
 if(type==='canal'){
  objects.length=0;
  for(let i=0;i<3;i++){
   dot(0,-i*17,57-i*14,28-i*5,'#bd7043');dot(0,-i*17-6,57-i*14,28-i*5,'#fff1bc');dot(0,-i*17-8,51-i*14,24-i*5,'#54cce1')
  }
  for(let j=-1;j<=1;j++){line('#bfffff',4,j*12,-40,j*17,-58,j*27,-66,j*35,-58)}
 }
 for(let i=0;i<Math.min(425,w*h/(rock?1150:430));i++){
  const x=(r()-.5)*w*2,y=(r()-.5)*h*2;
  if((type==='canal'&&Math.hypot(x,y)<77)||!c.isPointInPath(p,img.width/2+x*scale*1.23,img.height/2+y*scale*1.23)||!spread(x,y)||(!b.id&&Math.hypot(x,y-58)<51))continue;
  let draw=rock?peak:type==='palm'||type==='desert'?palm:ice&&r()<.23?peak:tree;
  if(type==='desert'&&r()<.7)continue;
  objects.push({x,y,k:(.62+r()*.59)*(rock?1.35:1),draw});
 }
 for(const s of b.sites)if(s.kind==='rust-keep'){
  objects.push({x:s.x,y:s.z,k:1.8,draw:()=>{
   c.fillStyle='#63363a';c.fillRect(-38,-44,76,42);
   c.fillStyle='#cb7951';c.fillRect(-36,-43,72,9);
   for(const u of [-31,31]){c.fillStyle='#993b32';c.fillRect(u-8,-62,16,62);c.fillStyle='#37404b';c.fillRect(u-11,-67,22,8)}
   c.fillStyle='#a95c45';c.fillRect(-13,-74,26,45);c.fillStyle='#37404b';c.fillRect(-17,-80,34,10);
   c.fillStyle='#3d2f36';c.fillRect(-7,-20,14,18)
  }})
 }
 for(const s of b.sites)if(['town','capital','manor','farm','port'].includes(s.kind)){
  for(const u of [-26,26])for(const v of [-25,25])objects.push({x:s.x+u,y:s.z+v,k:1,draw:house})
 }
 for(const o of objects.sort((a,b)=>a.y-b.y)){c.save();c.translate(o.x,o.y);c.scale(o.k,o.k);o.draw();c.restore()}
 paintChannels(c,b,'#239fc2');
 const tile={img,w:img.width/scale,h:img.height/scale};
 if(cache.size>=14)cache.delete(cache.keys().next().value);
 cache.set(b,tile);return tile;
}
