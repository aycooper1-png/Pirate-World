// Validate actual material constants/shader patches plus numeric GGX behavior.
(async()=>{
 const assert=require('node:assert/strict'),{MATERIALS,surfaceTerms,matterHighlight,matterPrefix,matterDirect}=await import('./matter.js');
 assert.equal(MATERIALS.length,10);
 let samples=0,peak=0;
 for(let kind=0;kind<MATERIALS.length;kind++){
  const dry=surfaceTerms(kind,0,0),wet=surfaceTerms(kind,0,1);
  assert(wet.roughness<dry.roughness);assert(wet.f0>dry.f0);assert(wet.darken<dry.darken);
  for(const variation of [-1,0,1])for(const rain of [0,.5,1]){
   const terms=surfaceTerms(kind,variation,rain);
   assert(terms.roughness>=.24&&terms.roughness<=.98);
   for(let nl=0;nl<=1;nl+=.1)for(let nv=0;nv<=1;nv+=.1)for(let nh=0;nh<=1;nh+=.1){
    const h=matterHighlight(terms.roughness,terms.f0,nl,nv,nh,.7);
    assert(Number.isFinite(h)&&h>=0&&h<=.32);peak=Math.max(peak,h);samples++;
   }
  }
 }
 assert(surfaceTerms(6,0,0).roughness<surfaceTerms(7,0,0).roughness);
 const sandDry=surfaceTerms(1,0,0),sandWet=surfaceTerms(1,0,1);
 const sun=t=>matterHighlight(t.roughness,t.f0,1,1,1,1);
 assert(sun(sandWet)>sun(sandDry)*4);
 let wetWood=surfaceTerms(5,0,1);assert(sun(wetWood)>sun(surfaceTerms(5,0,0)));
 // Verify actual Three Lambert injection and three material variants, no new
 // texture uniforms, and no opt-in compiled for the default/painted settings.
 const {ShaderLib}=await import('three'),{installLight}=await import('./realism.js'),{realSurfaces}=await import('./realism-world.js'),{createLightControls}=await import('./light-controls.js');
 installLight();assert(ShaderLib.lambert.fragmentShader.includes(matterDirect));assert(ShaderLib.lambert.fragmentShader.includes('outgoingLight+=reflectedLight.directSpecular;'));
 const opts={watch:{},focus:{},wind:{},grain:{},blankRoad:{}};
 for(const [q,real,compiled] of [['',true,true],['?effects=ao,bloom,shadows',true,false],['?effects=roughness',false,false],['?effects=base,roughness,wetness',true,true]]){
  const lighting=createLightControls(q,real),surfaces=realSurfaces({...opts,lighting});assert.equal(lighting.compiled,compiled);
  for(const [name,f] of [['wall',surfaces.built()],['deck',surfaces.built(true)],['cliff',surfaces.cliffs],['land',surfaces.land]]){
   const shader={uniforms:{},vertexShader:ShaderLib.lambert.vertexShader,fragmentShader:ShaderLib.lambert.fragmentShader};
   f.call({userData:{}},shader);
   assert.equal(shader.fragmentShader.includes('#define PIRATE_MATTER'),compiled,name);
   assert.equal('matterDry' in shader.uniforms,compiled,name);
   if(compiled){assert(shader.fragmentShader.includes(matterPrefix));assert(shader.fragmentShader.includes('matterSet('));assert.equal(shader.uniforms.matterRain,lighting.rain);assert(!('roughnessMap' in shader.uniforms))}
  }
 }
 console.log(samples+' finite bounded lobe samples; max '+peak.toFixed(3)+'; wet-sand glint ratio '+(sun(sandWet)/sun(sandDry)).toFixed(2));
 console.log('Four material shader variants, compiled/disabled/painted selection and shared uniforms passed.');
})().catch(e=>{console.error(e);process.exitCode=1})

