// Optional Linux software-GL fragment smoke test (no browser, not a full game render).
// Shader include expansion/unroll follows Three.js r170 WebGLProgram (MIT, THREE-LICENSE.txt).
import {writeFileSync,mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const cwd=fileURLToPath(new URL('../',import.meta.url)).replace(/\/$/,'');
const outdir=mkdtempSync(join(tmpdir(),'pirate-matter-'));
try{
const {ShaderLib,ShaderChunk}=await import(cwd+'/node_modules/three/build/three.module.js');
const {installLight}=await import(cwd+'/realism.js');
const {realSurfaces}=await import(cwd+'/realism-world.js');
const {createLightControls}=await import(cwd+'/light-controls.js');
installLight();
const expand=s=>s.replace(/^[ \t]*#include +<([\w\d./]+)>/gm,(_,k)=>expand(ShaderChunk[k]));
const base='#version 300 es\nprecision highp float;precision highp int;\n#define varying in\nlayout(location=0) out highp vec4 pc_fragColor;\n#define gl_FragColor pc_fragColor\n#define texture2D texture\n#define textureCube texture\n#define USE_FOG\n#define FOG_EXP2\n#define USE_COLOR\n#define DOUBLE_SIDED\n#define OPAQUE\n#define HIGH_PRECISION\nuniform mat4 viewMatrix;uniform vec3 cameraPosition;uniform bool isOrthographic;\n'+ShaderChunk.colorspace_pars_fragment+'\n';
for(const [query,tag] of [['','disabled'],['?effects=base,roughness,wetness','enabled']]){
const lighting=createLightControls(query,true),surfaces=realSurfaces({watch:{},focus:{},wind:{},grain:{},blankRoad:{},lighting});
for(const shadow of [0,1])for(const [k,h] of [['wall',surfaces.built()],['deck',surfaces.built(true)],['cliff',surfaces.cliffs],['ground',surfaces.land]]){
 const shader={uniforms:{},vertexShader:ShaderLib.lambert.vertexShader,fragmentShader:ShaderLib.lambert.fragmentShader};
 h.call({userData:{}},shader);
 let source=expand(shader.fragmentShader);
 const nums={NUM_DIR_LIGHTS:1,NUM_SPOT_LIGHTS:0,NUM_SPOT_LIGHT_MAPS:0,NUM_SPOT_LIGHT_COORDS:0,NUM_RECT_AREA_LIGHTS:0,NUM_POINT_LIGHTS:1,NUM_HEMI_LIGHTS:1,NUM_DIR_LIGHT_SHADOWS:shadow,NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS:0,NUM_SPOT_LIGHT_SHADOWS:0,NUM_POINT_LIGHT_SHADOWS:0,NUM_CLIPPING_PLANES:0,UNION_CLIPPING_PLANES:0};
 for(const [key,value] of Object.entries(nums))source=source.replace(new RegExp('\\b'+key+'\\b','g'),String(value));
 source=source.replace(/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g,(_,start,end,body)=>Array.from({length:Number(end)-Number(start)},(_,i)=>body.replace(/\[\s*i\s*\]/g,'[ '+(i+Number(start))+' ]').replace(/UNROLLED_LOOP_INDEX/g,String(i+Number(start)))).join(''));
 // Same GL3 conversion as Three. No shadows for this smoke compile.
 const prefix=base+(k==='ground'?'':'#define FLAT_SHADED\n')+(shadow?'#define USE_SHADOWMAP\n#define SHADOWMAP_TYPE_PCF_SOFT\n':'');
 writeFileSync(join(outdir,'matter-'+tag+'-'+k+'-shadow'+shadow+'.frag'),prefix+source);
}
}

const r=spawnSync('python3',[join(cwd,'tools/matter-egl.py'),outdir],{stdio:'inherit'});
if(r.error)throw r.error;process.exitCode=r.status??1;
}finally{rmSync(outdir,{recursive:true,force:true})}
