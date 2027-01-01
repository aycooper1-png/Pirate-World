const mix = (a, b, t) => a + (b - a) * t;
const smooth = x => x * x * (3 - 2 * x);

// Visitor decks have a single, symmetric, unobstructed span in every
// longitudinal row. Fixtures remain separate from the hull boundary.
export function visitorDeckOutline(rows, cell) {
  const spans = [];
  const center = (rows[0].length - 1) * cell / 2;
  for (const [rowIndex, row] of rows.entries()) {
    const left = row.indexOf('.');
    if (left < 0) continue;
    const right = row.lastIndexOf('.');
    if (row.slice(left, right + 1).includes('#') || (left + right) * cell / 2 !== center) return null;
    spans.push({z: rowIndex * cell, half: (right - left + 1) * cell / 2});
  }
  if (spans.length < 2 || spans.some((span, i) => i > 0 && span.z - spans[i - 1].z !== cell)) return null;
  const first = spans[0], last = spans.at(-1);
  const stern = first.z - cell / 2, bow = last.z + cell / 2;

  function width(z) {
    if (z < stern || z > bow) return -1;
    if (z < first.z) return first.half * mix(.82, 1, smooth((z - stern) / (cell / 2)));
    if (z > last.z) return last.half * Math.sqrt(Math.max(0, 1 - ((z - last.z) / (cell / 2)) ** 2));
    const index = Math.min(spans.length - 2, Math.floor((z - first.z) / cell));
    const left = spans[index], right = spans[index + 1];
    return mix(left.half, right.half, smooth((z - left.z) / cell));
  }

  return {center, stern, bow, width, contains(x, z, radius = 0) {
    // Sample the player circumference against the same curve the rails use.
    for (let i = 0; i < 12; i++) {
      const angle = i * Math.PI / 6;
      if (Math.abs(x + radius * Math.cos(angle) - center) > width(z + radius * Math.sin(angle))) return false;
    }
    return true;
  }};
}

export function drawVisitorDeck(batch, outline, plan, shade) {
  const {center, stern, bow, width} = outline;
  const hull = plan.hullTint || '#394d60';
  const band = plan.bandTint || '#b29a68';
  const plank = plan.deckTint || '#a97c53';
  const rail = plan.railTint || '#a97f54';
  // 0.4 m a unit: waist high on a ship, a low gunwale on an open fishing boat.
  const top = plan.flag === 'needlefin' ? 1.1 : 2.5, thick = plan.flag === 'needlefin' ? .2 : .30;
  const depth = Math.max(2.12, plan.waterDepth || 2.12);
  // Extend the bottom below the lowest wave trough; no floating deck slab.
  const keel = depth + (plan.visitorCommand ? .6 : 2.8);
  const hullRings = [0, .18, .44, .72, 1];
  const intervals = Math.ceil((bow - stern) / 1.12);
  const cuts=Array.from({length:intervals+1},(_,i)=>mix(stern,bow,i/intervals));
  if(plan.boardingGate)for(const z of [plan.boardingGate.z-plan.boardingGate.half,plan.boardingGate.z+plan.boardingGate.half])if(z>stern&&z<bow&&!cuts.some(v=>Math.abs(v-z)<1e-8))cuts.push(z);
  // A stair that really leads below: no planks over the opening.
  const well=plan.stairs;if(well)for(const z of [well.top,well.bottom])if(!cuts.some(v=>Math.abs(v-z)<1e-8))cuts.push(z);
  cuts.sort((a,b)=>a-b);
  const point = (z, side, y, scale = 1) => [center + side * width(z) * scale, y, z];
  const quad = (a, b, c, d, color) => {
    batch.tri(a, b, c, color);
    batch.tri(c, d, a, color);
  };
  const section = (z, side, level) => point(z, side, -keel*level, .52+.48*Math.sqrt(1-level));
  const outward = (side,a,b,c,d,color) => side>0?quad(a,b,c,d,color):quad(d,c,b,a,color);
  for (let index = 0; index < cuts.length-1; index++) {
    const a=cuts[index],b=cuts[index+1];
    const wa = width(a), wb = width(b);
    const left = Math.floor((center - Math.max(wa, wb)) / .89);
    const right = Math.ceil((center + Math.max(wa, wb)) / .89);
    const overWell = well && a > well.top - 1e-6 && b < well.bottom + 1e-6;
    const clamp = (x, w) => Math.max(center - w, Math.min(center + w, x));
    for (let j = left; j < right; j++) {
      const x = j * .89, x2 = x + .89;
      // The narrow seam never extends outside the rail on tapered rows.
      const A = clamp(x + .018, wa), B = clamp(x2 - .018, wa);
      const C = clamp(x2 - .018, wb), D = clamp(x + .018, wb);
      if (A === B && C === D) continue;
      if(overWell&&B>well.x-well.half&&A<well.x+well.half){
        if(A<well.x-well.half)quad([A,0,a],[well.x-well.half,0,a],[well.x-well.half,0,b],[D,0,b],shade(plank,1.18));
        if(B>well.x+well.half)quad([well.x+well.half,0,a],[B,0,a],[C,0,b],[well.x+well.half,0,b],shade(plank,1.18));
        continue;
      }
      const tone = shade(plank, 1.18 + .14 * Math.sin(j * 1.71 + Math.floor((index + j * 2) / 6) * .52));
      quad([A, 0, a], [B, 0, a], [C, 0, b], [D, 0, b], tone);
    }
    if(!overWell)quad(point(a, -1, -.045), point(a, 1, -.045), point(b, 1, -.045), point(b, -1, -.045), shade(plank, .68));
    else for(const s of [-1,1]){const e=well.x+s*well.half;quad(point(a,s,-.045),[e,-.045,a],[e,-.045,b],point(b,s,-.045),shade(plank,.68))}
    for (const side of [-1, 1]) {
      for(let j=0;j<hullRings.length-1;j++){
        const u=hullRings[j],v=hullRings[j+1],tone=j===1?band:shade(hull,1.04-j*.13);
        outward(side,section(a,side,u),section(b,side,u),section(b,side,v),section(a,side,v),tone);
      }
      // A timber rubbing strake above the water, with an actual solid rail
      // on both faces (not a one-sided plane that disappears from one side).
      batch.bar(shade(band,.85), section(a,side,.09),section(b,side,.09),.16);
      const gate=plan.boardingGate,opening=gate?.side===side&&b>gate.z-gate.half&&a<gate.z+gate.half;
      if(!opening){
        const inner=z=>point(z,side,top-.24,.965),outer=z=>point(z,side,top-.24,1.005);
        outward(side,point(a,side,.04),point(b,side,.04),outer(b),outer(a),shade(rail,.78));
        outward(-side,point(a,side,.04,.96),point(b,side,.04,.96),inner(b),inner(a),shade(rail,.93));
        quad(inner(a),outer(a),outer(b),inner(b),shade(rail,1.15));
        batch.bar(shade(rail,1.12),point(a,side,top,.985),point(b,side,top,.985),thick);
        if(index%3===0)batch.bar(shade(rail,.69),point(a,side,.06,.95),point(a,side,top,.965),thick*.78);
      }
    }
  }
  for(let j=0;j<hullRings.length-1;j++){
    const u=hullRings[j],v=hullRings[j+1];
    quad(section(stern,-1,u),section(stern,1,u),section(stern,1,v),section(stern,-1,v),j===1?band:shade(hull,1.04-j*.13));
    quad(section(bow,1,u),section(bow,-1,u),section(bow,-1,v),section(bow,1,v),j===1?band:shade(hull,1.04-j*.13));
  }
  for(const z of [stern,bow]){
    const a=point(z,-1,.04),b=point(z,1,.04),c=point(z,1,top-.24,.97),d=point(z,-1,top-.24,.97);
    if(width(z)<.015)continue;
    quad(a,b,c,d,shade(rail,.78));quad(d,c,b,a,shade(rail,.93));
    batch.bar(shade(rail,1.12),point(z,-1,top,.97),point(z,1,top,.97),thick);
  }
}

// Full-size masts. While alongside, the canvas is reefed on the yards;
// shrouds and reefed sails are visible without masking actors or routes.
export function drawVisitorRig(batch,outline,plan,profile,shade){
  if(!profile||!outline||!['hearthbell','patchwake','crownhold'].includes(profile.id)||plan.visitorCommand)return 0;
  const fixtures=plan.fixtures.filter(f=>f.kind==='deckmast'||f.kind==='brokenmast');
  const wood='#795139',rope='#9d825f',canvas=profile.sail;
  let count=0;
  for(let i=0;i<fixtures.length;i++){
    const f=fixtures[i],m=profile.masts[i];if(!m||m.broken||plan.only!=null&&plan.only!==i)continue;
    const x=f.x,z=f.z,h=m.h*profile.actorScale,span=m.w*profile.actorScale;
    batch.bar(wood,[x,0,z],[x,h,z],.77);
    batch.bar('#c8aa78',[x,.2,z],[x,1.3,z],1.20);
    // Lowest reefing yard high above the walkable floor, highest yard near top.
    const levels=profile.rig==='flagship'?[.35,.66,.94]:[.52,.89];
    for(const [k,r] of levels.entries()){
      const half=span*(.5-.07*k),y=h*r;
      batch.bar(wood,[x-half,y,z],[x+half,y,z],.30);
      for(let j=0;j<10;j++){
        const a=-half+2*half*j/10,b=-half+2*half*(j+1)/10,qa=Math.sin(j*Math.PI/10),qb=Math.sin((j+1)*Math.PI/10);
        const low=y-.7-.65*qa,low2=y-.7-.65*qb;
        const A=[x+a,y+.12,z-.30],B=[x+b,y+.12,z-.30],C=[x+b,low2,z+.45],D=[x+a,low,z+.45];
        const tone=shade(canvas,1+.10*Math.sin(j*1.7));
        batch.tri(A,B,C,tone);batch.tri(A,C,D,tone);batch.tri(C,B,A,tone);batch.tri(D,C,A,tone);
        if(j%2===0)batch.bar(rope,[x+a,y+.22,z-.35],[x+a,low,z+.50],.077);
      }
    }
    for(const side of [-1,1]){
      for(let j=0;j<3;j++){
        const az=z+(j-1)*2.25,ax=outline.center+side*outline.width(az)*.88;
        if(!Number.isFinite(ax)||outline.width(az)<2)continue;
        batch.bar(rope,[ax,2.3,az],[x,h*.48,z],.09);
      }
    }
    batch.bar('#cfb17a',[x,h-.6,z],[x,h+.65,z],.23);
    const a=[x,h+.8,z],b=[x,h+.65,z-4.7],c=[x,h-.28,z-3.6],d=[x,h-1.1,z-4.7],e=[x,h-1,z];
    batch.tri(a,b,c,profile.band);batch.tri(a,c,e,profile.band);batch.tri(c,d,e,profile.band);
    count++;
  }
  return count;
}
