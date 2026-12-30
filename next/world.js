/* Three.js r170, MIT. See THREE-LICENSE.txt */
(()=>{var UD=Object.defineProperty;var M1=(n,e)=>{for(var t in e)UD(n,t,{get:e[t],enumerable:!0})};var wg={};M1(wg,{CUTTER:()=>Os,HATCH:()=>HD,LADDER:()=>OD,LOOKOUT:()=>bg,WHEEL:()=>vg,boardingPlan:()=>QD,deckStep:()=>GD,deckSurface:()=>np,holdPlan:()=>VD,lookoutStep:()=>XD,lookoutSurface:()=>Ag});var Os=Object.freeze({scale:2.8409090909090904,stern:8.6,bow:9}),vg=Object.freeze({x:0,z:-6.15}),HD=Object.freeze({x:-1.55,z:2.7}),OD=Object.freeze({x:0,z:-1.1}),bg=Object.freeze({x:0,z:-1.1,y:16.62});function Ag(n,e){let t=Math.hypot(n,e);return Number.isFinite(t)&&t>=.67&&t<=1.47?bg.y:null}function XD(n,e,t){if(!Number.isFinite(e)||!Number.isFinite(t))return n;let o=Math.max(1,Math.ceil(Math.hypot(e,t)/.12)),i=n.x,r=n.z;for(let s=0;s<o;s++){let a=i+e/o,c=r+t/o;Ag(a,r)!=null&&(i=a),Ag(i,c)!=null&&(r=c)}return{x:i,z:r,y:bg.y}}function np(n,e){if(!Number.isFinite(n)||!Number.isFinite(e))return null;if(e>=-8.03&&e<=-3.84&&Math.abs(n)<=2.05)return 5.62;if(e>=-4.05&&e<=-1.04&&n>=.74&&n<=1.84)return Math.min(5.62,2.35+(-1.04-e)*1.12);if(e<-1.15||e>6.1)return null;let t=e<2.9?2.65:2.65-(e-2.9)*.43;return Math.abs(n)>t||Math.abs(n)<.61&&Math.abs(e)<.63?null:e<=-1?1.9:e<=2.9?1.85+(e+1)*.028:1.96+(e-2.9)*.165}function GD(n,e,t){if(!Number.isFinite(e)||!Number.isFinite(t))return n;let o=Math.max(1,Math.ceil(Math.hypot(e,t)/.16)),i=n.x,r=n.z;for(let s=0;s<o;s++){let a=i+e/o,c=r+t/o;np(a,r)!=null&&(i=a),np(i,c)!=null&&(r=c)}return{x:i,z:r,y:np(i,r)}}function VD(){let e=["#####","#...#","#...#","##.##","#...#","#...#","##.##","#...#","#...#","#...#","#####"],t=(s,a)=>({x:s*4.3,z:a*4.3}),o=[{...t(1,1.62),kind:"shipbunk",w:2.25,d:4.9,tint:"#e9d6b1",rot:0},{...t(3,1.1),kind:"shipdesk",w:2.1,d:1.6,tint:"#b47b42",rot:0},{...t(3,2.05),kind:"chest",w:1.8,d:1.2,tint:"#e9be68",rot:0},{...t(1,4.55),kind:"shipbunk",w:2.25,d:4.9,tint:"#7a9caa",rot:0},{...t(3,4.55),kind:"shipbunk",w:2.25,d:4.9,tint:"#be976c",rot:0},{...t(1,7.3),kind:"crate",w:1.8,d:1.8,tint:"#b98148",rot:0},{...t(3,7.5),kind:"barrel",w:1.8,d:1.8,tint:"#d5b980",rot:0},{...t(1,8.7),kind:"rope",w:2,d:1.8,tint:"#d4a96c",rot:0},{...t(3,9.05),kind:"crate",w:1.8,d:1.8,tint:"#99633b",rot:0}],i=[{...t(2,1),d:0,name:"Captain\u2019s cabin"},{...t(2,4.5),d:1,name:"Crew quarters"},{...t(2,8.5),d:2,name:"Cargo hold"}],r=[t(1.5,2.2),t(2,5.8),t(2,9.25)];return{cell:4.3,map:e,rooms:i,fixtures:o,lamps:r,cutaway:!0,radius:1.12,exit:{...t(2,1)}}}function QD(n="company"){let t=["#########","##.....##","#.......#","#.......#","#.......#","#.......#","#.......#","#.......#","#.......#","#.......#","#.......#","#.......#","##.....##","###...###","####.####","#########"],o=(a,c)=>({x:a*5,z:c*5}),i=[{...o(1.35,2.65),kind:"deckcannon",w:2,d:3.6,tint:"#b6c9d0",rot:-Math.PI/2},{...o(6.65,2.65),kind:"deckcannon",w:2,d:3.6,tint:"#b6c9d0",rot:Math.PI/2},{...o(1.35,6.2),kind:"deckbarrels",w:2.65,d:2.1,tint:"#9a653e"},{...o(6.65,6.2),kind:"deckbarrels",w:2.65,d:2.1,tint:"#9a653e"},{...o(4,6.7),kind:"deckmast",w:1.65,d:1.65,tint:"#e2e4db"},{...o(1.35,9.1),kind:"deckcannon",w:2,d:3.6,tint:"#b6c9d0",rot:-Math.PI/2},{...o(6.65,9.1),kind:"deckcannon",w:2,d:3.6,tint:"#b6c9d0",rot:Math.PI/2},{...o(4,1.18),kind:"deckwheel",w:2.4,d:.8,tint:"#c49050"}],r=[{...o(4,2),d:0,name:"Afterdeck"},{...o(4,3),d:1,name:"Quarterdeck"},{...o(4,4.9),d:2,name:"Main deck"},{...o(2.1,8),d:3,name:"Port manifest table"},{...o(5.9,8),d:4,name:"Starboard manifest table"},{...o(4,11.3),d:5,name:"Foredeck"}],s=[o(1.1,4.2),o(6.9,7.7)];return{cell:5,map:t,fixtures:i,rooms:r,lamps:s,cutaway:!0,boarding:!0,flag:n,radius:1.12,exit:r[0]}}var en={};M1(en,{ACESFilmicToneMapping:()=>fw,AddEquation:()=>Ua,AddOperation:()=>sw,AdditiveAnimationBlendMode:()=>H8,AdditiveBlending:()=>Yo,AgXToneMapping:()=>dw,AlphaFormat:()=>R8,AlwaysCompare:()=>Pw,AlwaysDepth:()=>Zp,AlwaysStencilFunc:()=>d6,AmbientLight:()=>s5,AnimationAction:()=>g5,AnimationClip:()=>of,AnimationLoader:()=>O6,AnimationMixer:()=>o8,AnimationObjectGroup:()=>n8,AnimationUtils:()=>DR,ArcCurve:()=>H3,ArrayCamera:()=>L3,ArrowHelper:()=>S8,AttachedBindMode:()=>u6,Audio:()=>p5,AudioAnalyser:()=>e8,AudioContext:()=>Ad,AudioListener:()=>K6,AudioLoader:()=>Z6,AxesHelper:()=>C8,BackSide:()=>or,BasicDepthPacking:()=>yw,BasicShadowMap:()=>ZD,BatchedMesh:()=>I3,Bone:()=>ga,BooleanKeyframeTrack:()=>Nc,Box2:()=>d8,Box3:()=>vi,Box3Helper:()=>M8,BoxGeometry:()=>qn,BoxHelper:()=>x8,BufferAttribute:()=>Ze,BufferGeometry:()=>Ge,BufferGeometryLoader:()=>d5,ByteType:()=>B8,Cache:()=>Cc,Camera:()=>Qa,CameraHelper:()=>y8,CanvasTexture:()=>ui,CapsuleGeometry:()=>Q3,CatmullRomCurve3:()=>R0,CineonToneMapping:()=>lw,CircleGeometry:()=>Xn,ClampToEdgeWrapping:()=>Gs,Clock:()=>h5,Color:()=>ge,ColorKeyframeTrack:()=>hd,ColorManagement:()=>Cn,CompressedArrayTexture:()=>z6,CompressedCubeTexture:()=>I6,CompressedTexture:()=>k0,CompressedTextureLoader:()=>X6,ConeGeometry:()=>to,ConstantAlphaFactor:()=>ow,ConstantColorFactor:()=>tw,Controls:()=>E8,CubeCamera:()=>B3,CubeReflectionMapping:()=>Bc,CubeRefractionMapping:()=>yl,CubeTexture:()=>q1,CubeTextureLoader:()=>G6,CubeUVReflectionMapping:()=>N0,CubicBezierCurve:()=>od,CubicBezierCurve3:()=>O3,CubicInterpolant:()=>n5,CullFaceBack:()=>c6,CullFaceFront:()=>Gb,CullFaceFrontBack:()=>YD,CullFaceNone:()=>Xb,Curve:()=>bs,CurvePath:()=>V3,CustomBlending:()=>Ya,CustomToneMapping:()=>uw,CylinderGeometry:()=>zt,Cylindrical:()=>f8,Data3DTexture:()=>J2,DataArrayTexture:()=>xl,DataTexture:()=>bi,DataTextureLoader:()=>V6,DataUtils:()=>i_,DecrementStencilOp:()=>aE,DecrementWrapStencilOp:()=>lE,DefaultLoadingManager:()=>qw,DepthFormat:()=>G1,DepthStencilFormat:()=>j1,DepthTexture:()=>Lc,DetachedBindMode:()=>pw,DirectionalLight:()=>Hc,DirectionalLightHelper:()=>w8,DiscreteInterpolant:()=>o5,DodecahedronGeometry:()=>zc,DoubleSide:()=>st,DstAlphaFactor:()=>Zb,DstColorFactor:()=>Kb,DynamicCopyUsage:()=>ME,DynamicDrawUsage:()=>Vt,DynamicReadUsage:()=>wE,EdgesGeometry:()=>W3,EllipseCurve:()=>L0,EqualCompare:()=>Cw,EqualDepth:()=>Kp,EqualStencilFunc:()=>hE,EquirectangularReflectionMapping:()=>G2,EquirectangularRefractionMapping:()=>V2,Euler:()=>ho,EventDispatcher:()=>Vs,ExtrudeGeometry:()=>Cl,FileLoader:()=>Aa,Float16BufferAttribute:()=>y6,Float32BufferAttribute:()=>Re,FloatType:()=>Yr,Fog:()=>R3,FogExp2:()=>P0,FramebufferTexture:()=>R6,FrontSide:()=>Pc,Frustum:()=>Y1,GLBufferAttribute:()=>a8,GLSL1:()=>SE,GLSL3:()=>h6,GreaterCompare:()=>Dw,GreaterDepth:()=>e3,GreaterEqualCompare:()=>_w,GreaterEqualDepth:()=>$p,GreaterEqualStencilFunc:()=>AE,GreaterStencilFunc:()=>mE,GridHelper:()=>v8,Group:()=>we,HalfFloatType:()=>F0,HemisphereLight:()=>Uc,HemisphereLightHelper:()=>A8,IcosahedronGeometry:()=>An,ImageBitmapLoader:()=>Y6,ImageLoader:()=>rf,ImageUtils:()=>_3,IncrementStencilOp:()=>sE,IncrementWrapStencilOp:()=>cE,InstancedBufferAttribute:()=>Kr,InstancedBufferGeometry:()=>u5,InstancedInterleavedBuffer:()=>s8,InstancedMesh:()=>fi,Int16BufferAttribute:()=>b6,Int32BufferAttribute:()=>w6,Int8BufferAttribute:()=>g6,IntType:()=>b5,InterleavedBuffer:()=>Z1,InterleavedBufferAttribute:()=>Tl,Interpolant:()=>$1,InterpolateDiscrete:()=>W2,InterpolateLinear:()=>E3,InterpolateSmooth:()=>qp,InvertStencilOp:()=>fE,KeepStencilOp:()=>N1,KeyframeTrack:()=>ws,LOD:()=>B0,LatheGeometry:()=>cd,Layers:()=>E0,LessCompare:()=>Sw,LessDepth:()=>Jp,LessEqualCompare:()=>O8,LessEqualDepth:()=>Q1,LessEqualStencilFunc:()=>pE,LessStencilFunc:()=>dE,Light:()=>qa,LightProbe:()=>l5,Line:()=>Wa,Line3:()=>h8,LineBasicMaterial:()=>Zo,LineCurve:()=>id,LineCurve3:()=>X3,LineDashedMaterial:()=>t5,LineLoop:()=>U3,LineSegments:()=>Xi,LinearFilter:()=>vo,LinearInterpolant:()=>dd,LinearMipMapLinearFilter:()=>eE,LinearMipMapNearestFilter:()=>$D,LinearMipmapLinearFilter:()=>Ui,LinearMipmapNearestFilter:()=>L2,LinearSRGBColorSpace:()=>Oc,LinearToneMapping:()=>aw,LinearTransfer:()=>yd,Loader:()=>hr,LoaderUtils:()=>gd,LoadingManager:()=>pd,LoopOnce:()=>mw,LoopPingPong:()=>Aw,LoopRepeat:()=>gw,LuminanceAlphaFormat:()=>N8,LuminanceFormat:()=>I8,MOUSE:()=>jD,Material:()=>Oi,MaterialLoader:()=>f5,MathUtils:()=>XE,Matrix2:()=>u8,Matrix3:()=>sn,Matrix4:()=>Et,MaxEquation:()=>jb,Mesh:()=>Me,MeshBasicMaterial:()=>vt,MeshDepthMaterial:()=>ed,MeshDistanceMaterial:()=>td,MeshLambertMaterial:()=>Rt,MeshMatcapMaterial:()=>e5,MeshNormalMaterial:()=>$3,MeshPhongMaterial:()=>Dl,MeshPhysicalMaterial:()=>J3,MeshStandardMaterial:()=>Mn,MeshToonMaterial:()=>K3,MinEquation:()=>Wb,MirroredRepeatWrapping:()=>Q2,MixOperation:()=>rw,MultiplyBlending:()=>f6,MultiplyOperation:()=>bd,NearestFilter:()=>li,NearestMipMapLinearFilter:()=>KD,NearestMipMapNearestFilter:()=>JD,NearestMipmapLinearFilter:()=>w0,NearestMipmapNearestFilter:()=>P8,NeutralToneMapping:()=>hw,NeverCompare:()=>Tw,NeverDepth:()=>Yp,NeverStencilFunc:()=>uE,NoBlending:()=>Dc,NoColorSpace:()=>ps,NoToneMapping:()=>Ec,NormalAnimationBlendMode:()=>S5,NormalBlending:()=>Er,NotEqualCompare:()=>Ew,NotEqualDepth:()=>t3,NotEqualStencilFunc:()=>gE,NumberKeyframeTrack:()=>ef,Object3D:()=>hn,ObjectLoader:()=>q6,ObjectSpaceNormalMap:()=>Mw,OctahedronGeometry:()=>Qs,OneFactor:()=>I0,OneMinusConstantAlphaFactor:()=>iw,OneMinusConstantColorFactor:()=>nw,OneMinusDstAlphaFactor:()=>Jb,OneMinusDstColorFactor:()=>$b,OneMinusSrcAlphaFactor:()=>gs,OneMinusSrcColorFactor:()=>Yb,OrthographicCamera:()=>kc,PCFShadowMap:()=>vd,PCFSoftShadowMap:()=>A5,PMREMGenerator:()=>$2,Path:()=>J1,PerspectiveCamera:()=>Uo,Plane:()=>Fa,PlaneGeometry:()=>Dn,PlaneHelper:()=>T8,PointLight:()=>di,PointLightHelper:()=>g8,Points:()=>$r,PointsMaterial:()=>_r,PolarGridHelper:()=>b8,PolyhedronGeometry:()=>Sl,PositionalAudio:()=>$6,PropertyBinding:()=>Kn,PropertyMixer:()=>m5,QuadraticBezierCurve:()=>rd,QuadraticBezierCurve3:()=>sd,Quaternion:()=>Mt,QuaternionKeyframeTrack:()=>tf,QuaternionLinearInterpolant:()=>i5,RED_GREEN_RGTC2_Format:()=>C3,RED_RGTC1_Format:()=>U8,REVISION:()=>WD,RGBADepthPacking:()=>xw,RGBAFormat:()=>Dr,RGBAIntegerFormat:()=>T5,RGBA_ASTC_10x10_Format:()=>w3,RGBA_ASTC_10x5_Format:()=>A3,RGBA_ASTC_10x6_Format:()=>v3,RGBA_ASTC_10x8_Format:()=>b3,RGBA_ASTC_12x10_Format:()=>y3,RGBA_ASTC_12x12_Format:()=>x3,RGBA_ASTC_4x4_Format:()=>l3,RGBA_ASTC_5x4_Format:()=>f3,RGBA_ASTC_5x5_Format:()=>u3,RGBA_ASTC_6x5_Format:()=>d3,RGBA_ASTC_6x6_Format:()=>h3,RGBA_ASTC_8x5_Format:()=>p3,RGBA_ASTC_8x6_Format:()=>m3,RGBA_ASTC_8x8_Format:()=>g3,RGBA_BPTC_Format:()=>F2,RGBA_ETC2_EAC_Format:()=>c3,RGBA_PVRTC_2BPPV1_Format:()=>r3,RGBA_PVRTC_4BPPV1_Format:()=>i3,RGBA_S3TC_DXT1_Format:()=>z2,RGBA_S3TC_DXT3_Format:()=>I2,RGBA_S3TC_DXT5_Format:()=>N2,RGBDepthPacking:()=>nE,RGBFormat:()=>z8,RGBIntegerFormat:()=>tE,RGB_BPTC_SIGNED_Format:()=>M3,RGB_BPTC_UNSIGNED_Format:()=>T3,RGB_ETC1_Format:()=>s3,RGB_ETC2_Format:()=>a3,RGB_PVRTC_2BPPV1_Format:()=>o3,RGB_PVRTC_4BPPV1_Format:()=>n3,RGB_S3TC_DXT1_Format:()=>R2,RGDepthPacking:()=>oE,RGFormat:()=>F8,RGIntegerFormat:()=>M5,RawShaderMaterial:()=>Z3,Ray:()=>Ml,Raycaster:()=>El,RectAreaLight:()=>a5,RedFormat:()=>x5,RedIntegerFormat:()=>wd,ReinhardToneMapping:()=>cw,RenderTarget:()=>P3,RepeatWrapping:()=>ur,ReplaceStencilOp:()=>rE,ReverseSubtractEquation:()=>Qb,RingGeometry:()=>io,SIGNED_RED_GREEN_RGTC2_Format:()=>D3,SIGNED_RED_RGTC1_Format:()=>S3,SRGBColorSpace:()=>uo,SRGBTransfer:()=>Jn,Scene:()=>Jr,ShaderChunk:()=>nn,ShaderLib:()=>Sr,ShaderMaterial:()=>Jt,ShadowMaterial:()=>Y3,Shape:()=>wi,ShapeGeometry:()=>ja,ShapePath:()=>D8,ShapeUtils:()=>Xa,ShortType:()=>k8,Skeleton:()=>vs,SkeletonHelper:()=>m8,SkinnedMesh:()=>dr,Source:()=>Sc,Sphere:()=>Ho,SphereGeometry:()=>$n,Spherical:()=>l8,SphericalHarmonics3:()=>c5,SplineCurve:()=>ad,SpotLight:()=>r5,SpotLightHelper:()=>p8,Sprite:()=>z3,SpriteMaterial:()=>nd,SrcAlphaFactor:()=>Ga,SrcAlphaSaturateFactor:()=>ew,SrcColorFactor:()=>qb,StaticCopyUsage:()=>xE,StaticDrawUsage:()=>q2,StaticReadUsage:()=>bE,StereoCamera:()=>J6,StreamCopyUsage:()=>TE,StreamDrawUsage:()=>vE,StreamReadUsage:()=>yE,StringKeyframeTrack:()=>Fc,SubtractEquation:()=>Vb,SubtractiveBlending:()=>l6,TOUCH:()=>qD,TangentSpaceNormalMap:()=>_l,TetrahedronGeometry:()=>Ic,Texture:()=>Oo,TextureLoader:()=>sf,TextureUtils:()=>IL,TorusGeometry:()=>kn,TorusKnotGeometry:()=>j3,Triangle:()=>Ha,TriangleFanDrawMode:()=>ww,TriangleStripDrawMode:()=>bw,TrianglesDrawMode:()=>vw,TubeGeometry:()=>z0,UVMapping:()=>v5,Uint16BufferAttribute:()=>Zr,Uint32BufferAttribute:()=>K2,Uint8BufferAttribute:()=>A6,Uint8ClampedBufferAttribute:()=>v6,Uniform:()=>i8,UniformsGroup:()=>r8,UniformsLib:()=>bt,UniformsUtils:()=>zw,UnsignedByteType:()=>Va,UnsignedInt248Type:()=>W1,UnsignedInt5999Type:()=>L8,UnsignedIntType:()=>As,UnsignedShort4444Type:()=>w5,UnsignedShort5551Type:()=>y5,UnsignedShortType:()=>C0,VSMShadowMap:()=>Na,Vector2:()=>qe,Vector3:()=>Y,Vector4:()=>zn,VectorKeyframeTrack:()=>nf,VideoTexture:()=>L6,WebGL3DRenderTarget:()=>m6,WebGLArrayRenderTarget:()=>p6,WebGLCoordinateSystem:()=>Oa,WebGLCubeRenderTarget:()=>k3,WebGLMultipleRenderTargets:()=>_8,WebGLRenderTarget:()=>Hi,WebGLRenderer:()=>Rc,WebGLUtils:()=>Ow,WebGPUCoordinateSystem:()=>Y2,WireframeGeometry:()=>q3,WrapAroundEnding:()=>j2,ZeroCurvatureEnding:()=>H1,ZeroFactor:()=>Ws,ZeroSlopeEnding:()=>O1,ZeroStencilOp:()=>iE,createCanvasElement:()=>kw});var WD="170",jD={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},qD={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Xb=0,c6=1,Gb=2,YD=3,ZD=0,vd=1,A5=2,Na=3,Pc=0,or=1,st=2,Dc=0,Er=1,Yo=2,l6=3,f6=4,Ya=5,Ua=100,Vb=101,Qb=102,Wb=103,jb=104,Ws=200,I0=201,qb=202,Yb=203,Ga=204,gs=205,Zb=206,Jb=207,Kb=208,$b=209,ew=210,tw=211,nw=212,ow=213,iw=214,Yp=0,Zp=1,Jp=2,Q1=3,Kp=4,$p=5,e3=6,t3=7,bd=0,rw=1,sw=2,Ec=0,aw=1,cw=2,lw=3,fw=4,uw=5,dw=6,hw=7,u6="attached",pw="detached",v5=300,Bc=301,yl=302,G2=303,V2=304,N0=306,ur=1e3,Gs=1001,Q2=1002,li=1003,P8=1004,JD=1004,w0=1005,KD=1005,vo=1006,L2=1007,$D=1007,Ui=1008,eE=1008,Va=1009,B8=1010,k8=1011,C0=1012,b5=1013,As=1014,Yr=1015,F0=1016,w5=1017,y5=1018,W1=1020,L8=35902,R8=1021,z8=1022,Dr=1023,I8=1024,N8=1025,G1=1026,j1=1027,x5=1028,wd=1029,F8=1030,M5=1031,tE=1032,T5=1033,R2=33776,z2=33777,I2=33778,N2=33779,n3=35840,o3=35841,i3=35842,r3=35843,s3=36196,a3=37492,c3=37496,l3=37808,f3=37809,u3=37810,d3=37811,h3=37812,p3=37813,m3=37814,g3=37815,A3=37816,v3=37817,b3=37818,w3=37819,y3=37820,x3=37821,F2=36492,M3=36494,T3=36495,U8=36283,S3=36284,C3=36285,D3=36286,mw=2200,gw=2201,Aw=2202,W2=2300,E3=2301,qp=2302,H1=2400,O1=2401,j2=2402,S5=2500,H8=2501,vw=0,bw=1,ww=2,yw=3200,xw=3201,nE=3202,oE=3203,_l=0,Mw=1,ps="",uo="srgb",Oc="srgb-linear",yd="linear",Jn="srgb",iE=0,N1=7680,rE=7681,sE=7682,aE=7683,cE=34055,lE=34056,fE=5386,uE=512,dE=513,hE=514,pE=515,mE=516,gE=517,AE=518,d6=519,Tw=512,Sw=513,Cw=514,O8=515,Dw=516,Ew=517,_w=518,Pw=519,q2=35044,Vt=35048,vE=35040,bE=35045,wE=35049,yE=35041,xE=35046,ME=35050,TE=35042,SE="100",h6="300 es",Oa=2e3,Y2=2001,Vs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let o=this._listeners;o[e]===void 0&&(o[e]=[]),o[e].indexOf(t)===-1&&o[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let o=this._listeners;return o[e]!==void 0&&o[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let o=this._listeners[e.type];if(o!==void 0){e.target=this;let i=o.slice(0);for(let r=0,s=i.length;r<s;r++)i[r].call(this,e);e.target=null}}},cr=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cv=1234567,V1=Math.PI/180,D0=180/Math.PI;function ms(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,o=Math.random()*4294967295|0;return(cr[n&255]+cr[n>>8&255]+cr[n>>16&255]+cr[n>>24&255]+"-"+cr[e&255]+cr[e>>8&255]+"-"+cr[e>>16&15|64]+cr[e>>24&255]+"-"+cr[t&63|128]+cr[t>>8&255]+"-"+cr[t>>16&255]+cr[t>>24&255]+cr[o&255]+cr[o>>8&255]+cr[o>>16&255]+cr[o>>24&255]).toLowerCase()}function Fo(n,e,t){return Math.max(e,Math.min(t,n))}function X8(n,e){return(n%e+e)%e}function CE(n,e,t,o,i){return o+(n-e)*(i-o)/(t-e)}function DE(n,e,t){return n!==e?(t-n)/(e-n):0}function U2(n,e,t){return(1-t)*n+t*e}function EE(n,e,t,o){return U2(n,e,1-Math.exp(-t*o))}function _E(n,e=1){return e-Math.abs(X8(n,e*2)-e)}function PE(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function BE(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function kE(n,e){return n+Math.floor(Math.random()*(e-n+1))}function LE(n,e){return n+Math.random()*(e-n)}function RE(n){return n*(.5-Math.random())}function zE(n){n!==void 0&&(cv=n);let e=cv+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function IE(n){return n*V1}function NE(n){return n*D0}function FE(n){return(n&n-1)===0&&n!==0}function UE(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function HE(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function OE(n,e,t,o,i){let r=Math.cos,s=Math.sin,a=r(t/2),c=s(t/2),l=r((e+o)/2),h=s((e+o)/2),d=r((e-o)/2),f=s((e-o)/2),u=r((o-e)/2),p=s((o-e)/2);switch(i){case"XYX":n.set(a*h,c*d,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*d,a*l);break;case"ZXZ":n.set(c*d,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*p,c*u,a*l);break;case"YXY":n.set(c*u,a*h,c*p,a*l);break;case"ZYZ":n.set(c*p,c*u,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Cr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function dn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var XE={DEG2RAD:V1,RAD2DEG:D0,generateUUID:ms,clamp:Fo,euclideanModulo:X8,mapLinear:CE,inverseLerp:DE,lerp:U2,damp:EE,pingpong:_E,smoothstep:PE,smootherstep:BE,randInt:kE,randFloat:LE,randFloatSpread:RE,seededRandom:zE,degToRad:IE,radToDeg:NE,isPowerOfTwo:FE,ceilPowerOfTwo:UE,floorPowerOfTwo:HE,setQuaternionFromProperEuler:OE,normalize:dn,denormalize:Cr},qe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,o=this.y,i=e.elements;return this.x=i[0]*t+i[3]*o+i[6],this.y=i[1]*t+i[4]*o+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let o=this.length();return this.divideScalar(o||1).multiplyScalar(Math.max(e,Math.min(t,o)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let o=this.dot(e)/t;return Math.acos(Fo(o,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,o=this.y-e.y;return t*t+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,o){return this.x=e.x+(t.x-e.x)*o,this.y=e.y+(t.y-e.y)*o,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let o=Math.cos(t),i=Math.sin(t),r=this.x-e.x,s=this.y-e.y;return this.x=r*o-s*i+e.x,this.y=r*i+s*o+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},sn=class n{constructor(e,t,o,i,r,s,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,o,i,r,s,a,c,l)}set(e,t,o,i,r,s,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=o,h[7]=s,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,o=e.elements;return t[0]=o[0],t[1]=o[1],t[2]=o[2],t[3]=o[3],t[4]=o[4],t[5]=o[5],t[6]=o[6],t[7]=o[7],t[8]=o[8],this}extractBasis(e,t,o){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),o.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let o=e.elements,i=t.elements,r=this.elements,s=o[0],a=o[3],c=o[6],l=o[1],h=o[4],d=o[7],f=o[2],u=o[5],p=o[8],g=i[0],m=i[3],A=i[6],v=i[1],w=i[4],b=i[7],y=i[2],M=i[5],S=i[8];return r[0]=s*g+a*v+c*y,r[3]=s*m+a*w+c*M,r[6]=s*A+a*b+c*S,r[1]=l*g+h*v+d*y,r[4]=l*m+h*w+d*M,r[7]=l*A+h*b+d*S,r[2]=f*g+u*v+p*y,r[5]=f*m+u*w+p*M,r[8]=f*A+u*b+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],o=e[1],i=e[2],r=e[3],s=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*s*h-t*a*l-o*r*h+o*a*c+i*r*l-i*s*c}invert(){let e=this.elements,t=e[0],o=e[1],i=e[2],r=e[3],s=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=h*s-a*l,f=a*c-h*r,u=l*r-s*c,p=t*d+o*f+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=d*g,e[1]=(i*l-h*o)*g,e[2]=(a*o-i*s)*g,e[3]=f*g,e[4]=(h*t-i*c)*g,e[5]=(i*r-a*t)*g,e[6]=u*g,e[7]=(o*c-l*t)*g,e[8]=(s*t-o*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,o,i,r,s,a){let c=Math.cos(r),l=Math.sin(r);return this.set(o*c,o*l,-o*(c*s+l*a)+s+e,-i*l,i*c,-i*(-l*s+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(yg.makeScale(e,t)),this}rotate(e){return this.premultiply(yg.makeRotation(-e)),this}translate(e,t){return this.premultiply(yg.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),o=Math.sin(e);return this.set(t,-o,0,o,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,o=e.elements;for(let i=0;i<9;i++)if(t[i]!==o[i])return!1;return!0}fromArray(e,t=0){for(let o=0;o<9;o++)this.elements[o]=e[o+t];return this}toArray(e=[],t=0){let o=this.elements;return e[t]=o[0],e[t+1]=o[1],e[t+2]=o[2],e[t+3]=o[3],e[t+4]=o[4],e[t+5]=o[5],e[t+6]=o[6],e[t+7]=o[7],e[t+8]=o[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yg=new sn;function Bw(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var GE={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function y0(n,e){return new GE[n](e)}function Z2(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function kw(){let n=Z2("canvas");return n.style.display="block",n}var lv={};function P2(n){n in lv||(lv[n]=!0,console.warn(n))}function VE(n,e,t){return new Promise(function(o,i){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:i();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:o()}}setTimeout(r,t)})}function QE(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function WE(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Cn={enabled:!0,workingColorSpace:Oc,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Jn&&(n.r=_c(n.r),n.g=_c(n.g),n.b=_c(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Jn&&(n.r=T0(n.r),n.g=T0(n.g),n.b=T0(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ps?yd:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function _c(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function T0(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var fv=[.64,.33,.3,.6,.15,.06],uv=[.2126,.7152,.0722],dv=[.3127,.329],hv=new sn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pv=new sn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Cn.define({[Oc]:{primaries:fv,whitePoint:dv,transfer:yd,toXYZ:hv,fromXYZ:pv,luminanceCoefficients:uv,workingColorSpaceConfig:{unpackColorSpace:uo},outputColorSpaceConfig:{drawingBufferColorSpace:uo}},[uo]:{primaries:fv,whitePoint:dv,transfer:Jn,toXYZ:hv,fromXYZ:pv,luminanceCoefficients:uv,outputColorSpaceConfig:{drawingBufferColorSpace:uo}}});var n0,_3=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{n0===void 0&&(n0=Z2("canvas")),n0.width=e.width,n0.height=e.height;let o=n0.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),t=n0}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Z2("canvas");t.width=e.width,t.height=e.height;let o=t.getContext("2d");o.drawImage(e,0,0,e.width,e.height);let i=o.getImageData(0,0,e.width,e.height),r=i.data;for(let s=0;s<r.length;s++)r[s]=_c(r[s]/255)*255;return o.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let o=0;o<t.length;o++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[o]=Math.floor(_c(t[o]/255)*255):t[o]=_c(t[o]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},jE=0,Sc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jE++}),this.uuid=ms(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let o={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let s=0,a=i.length;s<a;s++)i[s].isDataTexture?r.push(xg(i[s].image)):r.push(xg(i[s]))}else r=xg(i);o.url=r}return t||(e.images[this.uuid]=o),o}};function xg(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_3.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var qE=0,Oo=class n extends Vs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,o=Gs,i=Gs,r=vo,s=Ui,a=Dr,c=Va,l=n.DEFAULT_ANISOTROPY,h=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qE++}),this.uuid=ms(),this.name="",this.source=new Sc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=o,this.wrapT=i,this.magFilter=r,this.minFilter=s,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new sn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let o={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(o.userData=this.userData),t||(e.textures[this.uuid]=o),o}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==v5)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ur:e.x=e.x-Math.floor(e.x);break;case Gs:e.x=e.x<0?0:1;break;case Q2:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ur:e.y=e.y-Math.floor(e.y);break;case Gs:e.y=e.y<0?0:1;break;case Q2:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Oo.DEFAULT_IMAGE=null;Oo.DEFAULT_MAPPING=v5;Oo.DEFAULT_ANISOTROPY=1;var zn=class n{constructor(e=0,t=0,o=0,i=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=o,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,o,i){return this.x=e,this.y=t,this.z=o,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,o=this.y,i=this.z,r=this.w,s=e.elements;return this.x=s[0]*t+s[4]*o+s[8]*i+s[12]*r,this.y=s[1]*t+s[5]*o+s[9]*i+s[13]*r,this.z=s[2]*t+s[6]*o+s[10]*i+s[14]*r,this.w=s[3]*t+s[7]*o+s[11]*i+s[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,o,i,r,c=e.elements,l=c[0],h=c[4],d=c[8],f=c[1],u=c[5],p=c[9],g=c[2],m=c[6],A=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+g)<.1&&Math.abs(p+m)<.1&&Math.abs(l+u+A-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,b=(u+1)/2,y=(A+1)/2,M=(h+f)/4,S=(d+g)/4,_=(p+m)/4;return w>b&&w>y?w<.01?(o=0,i=.707106781,r=.707106781):(o=Math.sqrt(w),i=M/o,r=S/o):b>y?b<.01?(o=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),o=M/i,r=_/i):y<.01?(o=.707106781,i=.707106781,r=0):(r=Math.sqrt(y),o=S/r,i=_/r),this.set(o,i,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(d-g)*(d-g)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(d-g)/v,this.z=(f-h)/v,this.w=Math.acos((l+u+A-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let o=this.length();return this.divideScalar(o||1).multiplyScalar(Math.max(e,Math.min(t,o)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,o){return this.x=e.x+(t.x-e.x)*o,this.y=e.y+(t.y-e.y)*o,this.z=e.z+(t.z-e.z)*o,this.w=e.w+(t.w-e.w)*o,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},P3=class extends Vs{constructor(e=1,t=1,o={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new zn(0,0,e,t),this.scissorTest=!1,this.viewport=new zn(0,0,e,t);let i={width:e,height:t,depth:1};o=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vo,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},o);let r=new Oo(i,o.mapping,o.wrapS,o.wrapT,o.magFilter,o.minFilter,o.format,o.type,o.anisotropy,o.colorSpace);r.flipY=!1,r.generateMipmaps=o.generateMipmaps,r.internalFormat=o.internalFormat,this.textures=[];let s=o.count;for(let a=0;a<s;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=o.depthBuffer,this.stencilBuffer=o.stencilBuffer,this.resolveDepthBuffer=o.resolveDepthBuffer,this.resolveStencilBuffer=o.resolveStencilBuffer,this.depthTexture=o.depthTexture,this.samples=o.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,o=1){if(this.width!==e||this.height!==t||this.depth!==o){this.width=e,this.height=t,this.depth=o;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=o;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let o=0,i=e.textures.length;o<i;o++)this.textures[o]=e.textures[o].clone(),this.textures[o].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Sc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hi=class extends P3{constructor(e=1,t=1,o={}){super(e,t,o),this.isWebGLRenderTarget=!0}},xl=class extends Oo{constructor(e=null,t=1,o=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:o,depth:i},this.magFilter=li,this.minFilter=li,this.wrapR=Gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},p6=class extends Hi{constructor(e=1,t=1,o=1,i={}){super(e,t,i),this.isWebGLArrayRenderTarget=!0,this.depth=o,this.texture=new xl(null,e,t,o),this.texture.isRenderTargetTexture=!0}},J2=class extends Oo{constructor(e=null,t=1,o=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:o,depth:i},this.magFilter=li,this.minFilter=li,this.wrapR=Gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},m6=class extends Hi{constructor(e=1,t=1,o=1,i={}){super(e,t,i),this.isWebGL3DRenderTarget=!0,this.depth=o,this.texture=new J2(null,e,t,o),this.texture.isRenderTargetTexture=!0}},Mt=class{constructor(e=0,t=0,o=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=o,this._w=i}static slerpFlat(e,t,o,i,r,s,a){let c=o[i+0],l=o[i+1],h=o[i+2],d=o[i+3],f=r[s+0],u=r[s+1],p=r[s+2],g=r[s+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=u,e[t+2]=p,e[t+3]=g;return}if(d!==g||c!==f||l!==u||h!==p){let m=1-a,A=c*f+l*u+h*p+d*g,v=A>=0?1:-1,w=1-A*A;if(w>Number.EPSILON){let y=Math.sqrt(w),M=Math.atan2(y,A*v);m=Math.sin(m*M)/y,a=Math.sin(a*M)/y}let b=a*v;if(c=c*m+f*b,l=l*m+u*b,h=h*m+p*b,d=d*m+g*b,m===1-a){let y=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=y,l*=y,h*=y,d*=y}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,o,i,r,s){let a=o[i],c=o[i+1],l=o[i+2],h=o[i+3],d=r[s],f=r[s+1],u=r[s+2],p=r[s+3];return e[t]=a*p+h*d+c*u-l*f,e[t+1]=c*p+h*f+l*d-a*u,e[t+2]=l*p+h*u+a*f-c*d,e[t+3]=h*p-a*d-c*f-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,o,i){return this._x=e,this._y=t,this._z=o,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let o=e._x,i=e._y,r=e._z,s=e._order,a=Math.cos,c=Math.sin,l=a(o/2),h=a(i/2),d=a(r/2),f=c(o/2),u=c(i/2),p=c(r/2);switch(s){case"XYZ":this._x=f*h*d+l*u*p,this._y=l*u*d-f*h*p,this._z=l*h*p+f*u*d,this._w=l*h*d-f*u*p;break;case"YXZ":this._x=f*h*d+l*u*p,this._y=l*u*d-f*h*p,this._z=l*h*p-f*u*d,this._w=l*h*d+f*u*p;break;case"ZXY":this._x=f*h*d-l*u*p,this._y=l*u*d+f*h*p,this._z=l*h*p+f*u*d,this._w=l*h*d-f*u*p;break;case"ZYX":this._x=f*h*d-l*u*p,this._y=l*u*d+f*h*p,this._z=l*h*p-f*u*d,this._w=l*h*d+f*u*p;break;case"YZX":this._x=f*h*d+l*u*p,this._y=l*u*d+f*h*p,this._z=l*h*p-f*u*d,this._w=l*h*d-f*u*p;break;case"XZY":this._x=f*h*d-l*u*p,this._y=l*u*d-f*h*p,this._z=l*h*p+f*u*d,this._w=l*h*d+f*u*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let o=t/2,i=Math.sin(o);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(o),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,o=t[0],i=t[4],r=t[8],s=t[1],a=t[5],c=t[9],l=t[2],h=t[6],d=t[10],f=o+a+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(s-i)*u}else if(o>a&&o>d){let u=2*Math.sqrt(1+o-a-d);this._w=(h-c)/u,this._x=.25*u,this._y=(i+s)/u,this._z=(r+l)/u}else if(a>d){let u=2*Math.sqrt(1+a-o-d);this._w=(r-l)/u,this._x=(i+s)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+d-o-a);this._w=(s-i)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let o=e.dot(t)+1;return o<Number.EPSILON?(o=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=o):(this._x=0,this._y=-e.z,this._z=e.y,this._w=o)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=o),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Fo(this.dot(e),-1,1)))}rotateTowards(e,t){let o=this.angleTo(e);if(o===0)return this;let i=Math.min(1,t/o);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let o=e._x,i=e._y,r=e._z,s=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=o*h+s*a+i*l-r*c,this._y=i*h+s*c+r*a-o*l,this._z=r*h+s*l+o*c-i*a,this._w=s*h-o*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let o=this._x,i=this._y,r=this._z,s=this._w,a=s*e._w+o*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=s,this._x=o,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let u=1-t;return this._w=u*s+t*this._w,this._x=u*o+t*this._x,this._y=u*i+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=s*d+this._w*f,this._x=o*d+this._x*f,this._y=i*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,o){return this.copy(e).slerp(t,o)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),o=Math.random(),i=Math.sqrt(1-o),r=Math.sqrt(o);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class n{constructor(e=0,t=0,o=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=o}set(e,t,o){return o===void 0&&(o=this.z),this.x=e,this.y=t,this.z=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mv.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mv.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,o=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*o+r[6]*i,this.y=r[1]*t+r[4]*o+r[7]*i,this.z=r[2]*t+r[5]*o+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,o=this.y,i=this.z,r=e.elements,s=1/(r[3]*t+r[7]*o+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*o+r[8]*i+r[12])*s,this.y=(r[1]*t+r[5]*o+r[9]*i+r[13])*s,this.z=(r[2]*t+r[6]*o+r[10]*i+r[14])*s,this}applyQuaternion(e){let t=this.x,o=this.y,i=this.z,r=e.x,s=e.y,a=e.z,c=e.w,l=2*(s*i-a*o),h=2*(a*t-r*i),d=2*(r*o-s*t);return this.x=t+c*l+s*d-a*h,this.y=o+c*h+a*l-r*d,this.z=i+c*d+r*h-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,o=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*o+r[8]*i,this.y=r[1]*t+r[5]*o+r[9]*i,this.z=r[2]*t+r[6]*o+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let o=this.length();return this.divideScalar(o||1).multiplyScalar(Math.max(e,Math.min(t,o)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,o){return this.x=e.x+(t.x-e.x)*o,this.y=e.y+(t.y-e.y)*o,this.z=e.z+(t.z-e.z)*o,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let o=e.x,i=e.y,r=e.z,s=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*s-o*c,this.z=o*a-i*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let o=e.dot(this)/t;return this.copy(e).multiplyScalar(o)}projectOnPlane(e){return Mg.copy(this).projectOnVector(e),this.sub(Mg)}reflect(e){return this.sub(Mg.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let o=this.dot(e)/t;return Math.acos(Fo(o,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,o=this.y-e.y,i=this.z-e.z;return t*t+o*o+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,o){let i=Math.sin(t)*e;return this.x=i*Math.sin(o),this.y=Math.cos(t)*e,this.z=i*Math.cos(o),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,o){return this.x=e*Math.sin(t),this.y=o,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),o=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=o,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,o=Math.sqrt(1-t*t);return this.x=o*Math.cos(e),this.y=t,this.z=o*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mg=new Y,mv=new Mt,vi=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,o=e.length;t<o;t+=3)this.expandByPoint(ha.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,o=e.count;t<o;t++)this.expandByPoint(ha.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,o=e.length;t<o;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let o=ha.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(o),this.max.copy(e).add(o),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let o=e.geometry;if(o!==void 0){let r=o.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let s=0,a=r.count;s<a;s++)e.isMesh===!0?e.getVertexPosition(s,ha):ha.fromBufferAttribute(r,s),ha.applyMatrix4(e.matrixWorld),this.expandByPoint(ha);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),op.copy(e.boundingBox)):(o.boundingBox===null&&o.computeBoundingBox(),op.copy(o.boundingBox)),op.applyMatrix4(e.matrixWorld),this.union(op)}let i=e.children;for(let r=0,s=i.length;r<s;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ha),ha.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,o;return e.normal.x>0?(t=e.normal.x*this.min.x,o=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,o=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,o+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,o+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,o+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,o+=e.normal.z*this.min.z),t<=-e.constant&&o>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(v2),ip.subVectors(this.max,v2),o0.subVectors(e.a,v2),i0.subVectors(e.b,v2),r0.subVectors(e.c,v2),pl.subVectors(i0,o0),ml.subVectors(r0,i0),T1.subVectors(o0,r0);let t=[0,-pl.z,pl.y,0,-ml.z,ml.y,0,-T1.z,T1.y,pl.z,0,-pl.x,ml.z,0,-ml.x,T1.z,0,-T1.x,-pl.y,pl.x,0,-ml.y,ml.x,0,-T1.y,T1.x,0];return!Tg(t,o0,i0,r0,ip)||(t=[1,0,0,0,1,0,0,0,1],!Tg(t,o0,i0,r0,ip))?!1:(rp.crossVectors(pl,ml),t=[rp.x,rp.y,rp.z],Tg(t,o0,i0,r0,ip))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ha).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ha).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vc[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vc[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vc[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vc[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vc[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vc[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vc[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vc[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vc),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},vc=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],ha=new Y,op=new vi,o0=new Y,i0=new Y,r0=new Y,pl=new Y,ml=new Y,T1=new Y,v2=new Y,ip=new Y,rp=new Y,S1=new Y;function Tg(n,e,t,o,i){for(let r=0,s=n.length-3;r<=s;r+=3){S1.fromArray(n,r);let a=i.x*Math.abs(S1.x)+i.y*Math.abs(S1.y)+i.z*Math.abs(S1.z),c=e.dot(S1),l=t.dot(S1),h=o.dot(S1);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var YE=new vi,b2=new Y,Sg=new Y,Ho=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let o=this.center;t!==void 0?o.copy(t):YE.setFromPoints(e).getCenter(o);let i=0;for(let r=0,s=e.length;r<s;r++)i=Math.max(i,o.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let o=this.center.distanceToSquared(e);return t.copy(e),o>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;b2.subVectors(e,this.center);let t=b2.lengthSq();if(t>this.radius*this.radius){let o=Math.sqrt(t),i=(o-this.radius)*.5;this.center.addScaledVector(b2,i/o),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sg.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(b2.copy(e.center).add(Sg)),this.expandByPoint(b2.copy(e.center).sub(Sg))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},bc=new Y,Cg=new Y,sp=new Y,gl=new Y,Dg=new Y,ap=new Y,Eg=new Y,Ml=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bc)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let o=t.dot(this.direction);return o<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,o)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bc.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bc.copy(this.origin).addScaledVector(this.direction,t),bc.distanceToSquared(e))}distanceSqToSegment(e,t,o,i){Cg.copy(e).add(t).multiplyScalar(.5),sp.copy(t).sub(e).normalize(),gl.copy(this.origin).sub(Cg);let r=e.distanceTo(t)*.5,s=-this.direction.dot(sp),a=gl.dot(this.direction),c=-gl.dot(sp),l=gl.lengthSq(),h=Math.abs(1-s*s),d,f,u,p;if(h>0)if(d=s*c-a,f=s*a-c,p=r*h,d>=0)if(f>=-p)if(f<=p){let g=1/h;d*=g,f*=g,u=d*(d+s*f+2*a)+f*(s*d+f+2*c)+l}else f=r,d=Math.max(0,-(s*f+a)),u=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(s*f+a)),u=-d*d+f*(f+2*c)+l;else f<=-p?(d=Math.max(0,-(-s*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l):f<=p?(d=0,f=Math.min(Math.max(-r,-c),r),u=f*(f+2*c)+l):(d=Math.max(0,-(s*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l);else f=s>0?-r:r,d=Math.max(0,-(s*f+a)),u=-d*d+f*(f+2*c)+l;return o&&o.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Cg).addScaledVector(sp,f),u}intersectSphere(e,t){bc.subVectors(e.center,this.origin);let o=bc.dot(this.direction),i=bc.dot(bc)-o*o,r=e.radius*e.radius;if(i>r)return null;let s=Math.sqrt(r-i),a=o-s,c=o+s;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let o=-(this.origin.dot(e.normal)+e.constant)/t;return o>=0?o:null}intersectPlane(e,t){let o=this.distanceToPlane(e);return o===null?null:this.at(o,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let o,i,r,s,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(o=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(o=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,s=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,s=(e.min.y-f.y)*h),o>s||r>i||((r>o||isNaN(o))&&(o=r),(s<i||isNaN(i))&&(i=s),d>=0?(a=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),o>c||a>i)||((a>o||o!==o)&&(o=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(o>=0?o:i,t)}intersectsBox(e){return this.intersectBox(e,bc)!==null}intersectTriangle(e,t,o,i,r){Dg.subVectors(t,e),ap.subVectors(o,e),Eg.crossVectors(Dg,ap);let s=this.direction.dot(Eg),a;if(s>0){if(i)return null;a=1}else if(s<0)a=-1,s=-s;else return null;gl.subVectors(this.origin,e);let c=a*this.direction.dot(ap.crossVectors(gl,ap));if(c<0)return null;let l=a*this.direction.dot(Dg.cross(gl));if(l<0||c+l>s)return null;let h=-a*gl.dot(Eg);return h<0?null:this.at(h/s,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Et=class n{constructor(e,t,o,i,r,s,a,c,l,h,d,f,u,p,g,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,o,i,r,s,a,c,l,h,d,f,u,p,g,m)}set(e,t,o,i,r,s,a,c,l,h,d,f,u,p,g,m){let A=this.elements;return A[0]=e,A[4]=t,A[8]=o,A[12]=i,A[1]=r,A[5]=s,A[9]=a,A[13]=c,A[2]=l,A[6]=h,A[10]=d,A[14]=f,A[3]=u,A[7]=p,A[11]=g,A[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,o=e.elements;return t[0]=o[0],t[1]=o[1],t[2]=o[2],t[3]=o[3],t[4]=o[4],t[5]=o[5],t[6]=o[6],t[7]=o[7],t[8]=o[8],t[9]=o[9],t[10]=o[10],t[11]=o[11],t[12]=o[12],t[13]=o[13],t[14]=o[14],t[15]=o[15],this}copyPosition(e){let t=this.elements,o=e.elements;return t[12]=o[12],t[13]=o[13],t[14]=o[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,o){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),o.setFromMatrixColumn(this,2),this}makeBasis(e,t,o){return this.set(e.x,t.x,o.x,0,e.y,t.y,o.y,0,e.z,t.z,o.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,o=e.elements,i=1/s0.setFromMatrixColumn(e,0).length(),r=1/s0.setFromMatrixColumn(e,1).length(),s=1/s0.setFromMatrixColumn(e,2).length();return t[0]=o[0]*i,t[1]=o[1]*i,t[2]=o[2]*i,t[3]=0,t[4]=o[4]*r,t[5]=o[5]*r,t[6]=o[6]*r,t[7]=0,t[8]=o[8]*s,t[9]=o[9]*s,t[10]=o[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,o=e.x,i=e.y,r=e.z,s=Math.cos(o),a=Math.sin(o),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=s*h,u=s*d,p=a*h,g=a*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=u+p*l,t[5]=f-g*l,t[9]=-a*c,t[2]=g-f*l,t[6]=p+u*l,t[10]=s*c}else if(e.order==="YXZ"){let f=c*h,u=c*d,p=l*h,g=l*d;t[0]=f+g*a,t[4]=p*a-u,t[8]=s*l,t[1]=s*d,t[5]=s*h,t[9]=-a,t[2]=u*a-p,t[6]=g+f*a,t[10]=s*c}else if(e.order==="ZXY"){let f=c*h,u=c*d,p=l*h,g=l*d;t[0]=f-g*a,t[4]=-s*d,t[8]=p+u*a,t[1]=u+p*a,t[5]=s*h,t[9]=g-f*a,t[2]=-s*l,t[6]=a,t[10]=s*c}else if(e.order==="ZYX"){let f=s*h,u=s*d,p=a*h,g=a*d;t[0]=c*h,t[4]=p*l-u,t[8]=f*l+g,t[1]=c*d,t[5]=g*l+f,t[9]=u*l-p,t[2]=-l,t[6]=a*c,t[10]=s*c}else if(e.order==="YZX"){let f=s*c,u=s*l,p=a*c,g=a*l;t[0]=c*h,t[4]=g-f*d,t[8]=p*d+u,t[1]=d,t[5]=s*h,t[9]=-a*h,t[2]=-l*h,t[6]=u*d+p,t[10]=f-g*d}else if(e.order==="XZY"){let f=s*c,u=s*l,p=a*c,g=a*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=f*d+g,t[5]=s*h,t[9]=u*d-p,t[2]=p*d-u,t[6]=a*h,t[10]=g*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ZE,e,JE)}lookAt(e,t,o){let i=this.elements;return ds.subVectors(e,t),ds.lengthSq()===0&&(ds.z=1),ds.normalize(),Al.crossVectors(o,ds),Al.lengthSq()===0&&(Math.abs(o.z)===1?ds.x+=1e-4:ds.z+=1e-4,ds.normalize(),Al.crossVectors(o,ds)),Al.normalize(),cp.crossVectors(ds,Al),i[0]=Al.x,i[4]=cp.x,i[8]=ds.x,i[1]=Al.y,i[5]=cp.y,i[9]=ds.y,i[2]=Al.z,i[6]=cp.z,i[10]=ds.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let o=e.elements,i=t.elements,r=this.elements,s=o[0],a=o[4],c=o[8],l=o[12],h=o[1],d=o[5],f=o[9],u=o[13],p=o[2],g=o[6],m=o[10],A=o[14],v=o[3],w=o[7],b=o[11],y=o[15],M=i[0],S=i[4],_=i[8],x=i[12],C=i[1],D=i[5],P=i[9],T=i[13],E=i[2],B=i[6],z=i[10],R=i[14],k=i[3],I=i[7],L=i[11],F=i[15];return r[0]=s*M+a*C+c*E+l*k,r[4]=s*S+a*D+c*B+l*I,r[8]=s*_+a*P+c*z+l*L,r[12]=s*x+a*T+c*R+l*F,r[1]=h*M+d*C+f*E+u*k,r[5]=h*S+d*D+f*B+u*I,r[9]=h*_+d*P+f*z+u*L,r[13]=h*x+d*T+f*R+u*F,r[2]=p*M+g*C+m*E+A*k,r[6]=p*S+g*D+m*B+A*I,r[10]=p*_+g*P+m*z+A*L,r[14]=p*x+g*T+m*R+A*F,r[3]=v*M+w*C+b*E+y*k,r[7]=v*S+w*D+b*B+y*I,r[11]=v*_+w*P+b*z+y*L,r[15]=v*x+w*T+b*R+y*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],o=e[4],i=e[8],r=e[12],s=e[1],a=e[5],c=e[9],l=e[13],h=e[2],d=e[6],f=e[10],u=e[14],p=e[3],g=e[7],m=e[11],A=e[15];return p*(+r*c*d-i*l*d-r*a*f+o*l*f+i*a*u-o*c*u)+g*(+t*c*u-t*l*f+r*s*f-i*s*u+i*l*h-r*c*h)+m*(+t*l*d-t*a*u-r*s*d+o*s*u+r*a*h-o*l*h)+A*(-i*a*h-t*c*d+t*a*f+i*s*d-o*s*f+o*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,o){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=o),this}invert(){let e=this.elements,t=e[0],o=e[1],i=e[2],r=e[3],s=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=e[9],f=e[10],u=e[11],p=e[12],g=e[13],m=e[14],A=e[15],v=d*m*l-g*f*l+g*c*u-a*m*u-d*c*A+a*f*A,w=p*f*l-h*m*l-p*c*u+s*m*u+h*c*A-s*f*A,b=h*g*l-p*d*l+p*a*u-s*g*u-h*a*A+s*d*A,y=p*d*c-h*g*c-p*a*f+s*g*f+h*a*m-s*d*m,M=t*v+o*w+i*b+r*y;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/M;return e[0]=v*S,e[1]=(g*f*r-d*m*r-g*i*u+o*m*u+d*i*A-o*f*A)*S,e[2]=(a*m*r-g*c*r+g*i*l-o*m*l-a*i*A+o*c*A)*S,e[3]=(d*c*r-a*f*r-d*i*l+o*f*l+a*i*u-o*c*u)*S,e[4]=w*S,e[5]=(h*m*r-p*f*r+p*i*u-t*m*u-h*i*A+t*f*A)*S,e[6]=(p*c*r-s*m*r-p*i*l+t*m*l+s*i*A-t*c*A)*S,e[7]=(s*f*r-h*c*r+h*i*l-t*f*l-s*i*u+t*c*u)*S,e[8]=b*S,e[9]=(p*d*r-h*g*r-p*o*u+t*g*u+h*o*A-t*d*A)*S,e[10]=(s*g*r-p*a*r+p*o*l-t*g*l-s*o*A+t*a*A)*S,e[11]=(h*a*r-s*d*r-h*o*l+t*d*l+s*o*u-t*a*u)*S,e[12]=y*S,e[13]=(h*g*i-p*d*i+p*o*f-t*g*f-h*o*m+t*d*m)*S,e[14]=(p*a*i-s*g*i-p*o*c+t*g*c+s*o*m-t*a*m)*S,e[15]=(s*d*i-h*a*i+h*o*c-t*d*c-s*o*f+t*a*f)*S,this}scale(e){let t=this.elements,o=e.x,i=e.y,r=e.z;return t[0]*=o,t[4]*=i,t[8]*=r,t[1]*=o,t[5]*=i,t[9]*=r,t[2]*=o,t[6]*=i,t[10]*=r,t[3]*=o,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],o=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,o,i))}makeTranslation(e,t,o){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,o,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),o=Math.sin(e);return this.set(1,0,0,0,0,t,-o,0,0,o,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),o=Math.sin(e);return this.set(t,0,o,0,0,1,0,0,-o,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),o=Math.sin(e);return this.set(t,-o,0,0,o,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let o=Math.cos(t),i=Math.sin(t),r=1-o,s=e.x,a=e.y,c=e.z,l=r*s,h=r*a;return this.set(l*s+o,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+o,h*c-i*s,0,l*c-i*a,h*c+i*s,r*c*c+o,0,0,0,0,1),this}makeScale(e,t,o){return this.set(e,0,0,0,0,t,0,0,0,0,o,0,0,0,0,1),this}makeShear(e,t,o,i,r,s){return this.set(1,o,r,0,e,1,s,0,t,i,1,0,0,0,0,1),this}compose(e,t,o){let i=this.elements,r=t._x,s=t._y,a=t._z,c=t._w,l=r+r,h=s+s,d=a+a,f=r*l,u=r*h,p=r*d,g=s*h,m=s*d,A=a*d,v=c*l,w=c*h,b=c*d,y=o.x,M=o.y,S=o.z;return i[0]=(1-(g+A))*y,i[1]=(u+b)*y,i[2]=(p-w)*y,i[3]=0,i[4]=(u-b)*M,i[5]=(1-(f+A))*M,i[6]=(m+v)*M,i[7]=0,i[8]=(p+w)*S,i[9]=(m-v)*S,i[10]=(1-(f+g))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,o){let i=this.elements,r=s0.set(i[0],i[1],i[2]).length(),s=s0.set(i[4],i[5],i[6]).length(),a=s0.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],pa.copy(this);let l=1/r,h=1/s,d=1/a;return pa.elements[0]*=l,pa.elements[1]*=l,pa.elements[2]*=l,pa.elements[4]*=h,pa.elements[5]*=h,pa.elements[6]*=h,pa.elements[8]*=d,pa.elements[9]*=d,pa.elements[10]*=d,t.setFromRotationMatrix(pa),o.x=r,o.y=s,o.z=a,this}makePerspective(e,t,o,i,r,s,a=Oa){let c=this.elements,l=2*r/(t-e),h=2*r/(o-i),d=(t+e)/(t-e),f=(o+i)/(o-i),u,p;if(a===Oa)u=-(s+r)/(s-r),p=-2*s*r/(s-r);else if(a===Y2)u=-s/(s-r),p=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,o,i,r,s,a=Oa){let c=this.elements,l=1/(t-e),h=1/(o-i),d=1/(s-r),f=(t+e)*l,u=(o+i)*h,p,g;if(a===Oa)p=(s+r)*d,g=-2*d;else if(a===Y2)p=r*d,g=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=g,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,o=e.elements;for(let i=0;i<16;i++)if(t[i]!==o[i])return!1;return!0}fromArray(e,t=0){for(let o=0;o<16;o++)this.elements[o]=e[o+t];return this}toArray(e=[],t=0){let o=this.elements;return e[t]=o[0],e[t+1]=o[1],e[t+2]=o[2],e[t+3]=o[3],e[t+4]=o[4],e[t+5]=o[5],e[t+6]=o[6],e[t+7]=o[7],e[t+8]=o[8],e[t+9]=o[9],e[t+10]=o[10],e[t+11]=o[11],e[t+12]=o[12],e[t+13]=o[13],e[t+14]=o[14],e[t+15]=o[15],e}},s0=new Y,pa=new Et,ZE=new Y(0,0,0),JE=new Y(1,1,1),Al=new Y,cp=new Y,ds=new Y,gv=new Et,Av=new Mt,ho=class n{constructor(e=0,t=0,o=0,i=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=o,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,o,i=this._order){return this._x=e,this._y=t,this._z=o,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,o=!0){let i=e.elements,r=i[0],s=i[4],a=i[8],c=i[1],l=i[5],h=i[9],d=i[2],f=i[6],u=i[10];switch(t){case"XYZ":this._y=Math.asin(Fo(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Fo(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Fo(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Fo(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(Fo(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Fo(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,o===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,o){return gv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gv,t,o)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Av.setFromEuler(this),this.setFromQuaternion(Av,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ho.DEFAULT_ORDER="XYZ";var E0=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},KE=0,vv=new Y,a0=new Mt,wc=new Et,lp=new Y,w2=new Y,$E=new Y,e_=new Mt,bv=new Y(1,0,0),wv=new Y(0,1,0),yv=new Y(0,0,1),xv={type:"added"},t_={type:"removed"},c0={type:"childadded",child:null},_g={type:"childremoved",child:null},hn=class n extends Vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:KE++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new Y,t=new ho,o=new Mt,i=new Y(1,1,1);function r(){o.setFromEuler(t,!1)}function s(){t.setFromQuaternion(o,void 0,!1)}t._onChange(r),o._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:o},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Et},normalMatrix:{value:new sn}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new E0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return a0.setFromAxisAngle(e,t),this.quaternion.multiply(a0),this}rotateOnWorldAxis(e,t){return a0.setFromAxisAngle(e,t),this.quaternion.premultiply(a0),this}rotateX(e){return this.rotateOnAxis(bv,e)}rotateY(e){return this.rotateOnAxis(wv,e)}rotateZ(e){return this.rotateOnAxis(yv,e)}translateOnAxis(e,t){return vv.copy(e).applyQuaternion(this.quaternion),this.position.add(vv.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bv,e)}translateY(e){return this.translateOnAxis(wv,e)}translateZ(e){return this.translateOnAxis(yv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wc.copy(this.matrixWorld).invert())}lookAt(e,t,o){e.isVector3?lp.copy(e):lp.set(e,t,o);let i=this.parent;this.updateWorldMatrix(!0,!1),w2.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wc.lookAt(w2,lp,this.up):wc.lookAt(lp,w2,this.up),this.quaternion.setFromRotationMatrix(wc),i&&(wc.extractRotation(i.matrixWorld),a0.setFromRotationMatrix(wc),this.quaternion.premultiply(a0.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xv),c0.child=e,this.dispatchEvent(c0),c0.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let o=0;o<arguments.length;o++)this.remove(arguments[o]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(t_),_g.child=e,this.dispatchEvent(_g),_g.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wc.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wc.multiply(e.parent.matrixWorld)),e.applyMatrix4(wc),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xv),c0.child=e,this.dispatchEvent(c0),c0.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let o=0,i=this.children.length;o<i;o++){let s=this.children[o].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,o=[]){this[e]===t&&o.push(this);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].getObjectsByProperty(e,t,o);return o}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(w2,e,$E),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(w2,e_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let o=0,i=t.length;o<i;o++)t[o].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let o=0,i=t.length;o<i;o++)t[o].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let o=0,i=t.length;o<i;o++)t[o].updateMatrixWorld(e)}updateWorldMatrix(e,t){let o=this.parent;if(e===!0&&o!==null&&o.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",o={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},o.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=s(e.geometries),c=s(e.materials),l=s(e.textures),h=s(e.images),d=s(e.shapes),f=s(e.skeletons),u=s(e.animations),p=s(e.nodes);a.length>0&&(o.geometries=a),c.length>0&&(o.materials=c),l.length>0&&(o.textures=l),h.length>0&&(o.images=h),d.length>0&&(o.shapes=d),f.length>0&&(o.skeletons=f),u.length>0&&(o.animations=u),p.length>0&&(o.nodes=p)}return o.object=i,o;function s(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let o=0;o<e.children.length;o++){let i=e.children[o];this.add(i.clone())}return this}};hn.DEFAULT_UP=new Y(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ma=new Y,yc=new Y,Pg=new Y,xc=new Y,l0=new Y,f0=new Y,Mv=new Y,Bg=new Y,kg=new Y,Lg=new Y,Rg=new zn,zg=new zn,Ig=new zn,Ha=class n{constructor(e=new Y,t=new Y,o=new Y){this.a=e,this.b=t,this.c=o}static getNormal(e,t,o,i){i.subVectors(o,t),ma.subVectors(e,t),i.cross(ma);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,o,i,r){ma.subVectors(i,t),yc.subVectors(o,t),Pg.subVectors(e,t);let s=ma.dot(ma),a=ma.dot(yc),c=ma.dot(Pg),l=yc.dot(yc),h=yc.dot(Pg),d=s*l-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(l*c-a*h)*f,p=(s*h-a*c)*f;return r.set(1-u-p,p,u)}static containsPoint(e,t,o,i){return this.getBarycoord(e,t,o,i,xc)===null?!1:xc.x>=0&&xc.y>=0&&xc.x+xc.y<=1}static getInterpolation(e,t,o,i,r,s,a,c){return this.getBarycoord(e,t,o,i,xc)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,xc.x),c.addScaledVector(s,xc.y),c.addScaledVector(a,xc.z),c)}static getInterpolatedAttribute(e,t,o,i,r,s){return Rg.setScalar(0),zg.setScalar(0),Ig.setScalar(0),Rg.fromBufferAttribute(e,t),zg.fromBufferAttribute(e,o),Ig.fromBufferAttribute(e,i),s.setScalar(0),s.addScaledVector(Rg,r.x),s.addScaledVector(zg,r.y),s.addScaledVector(Ig,r.z),s}static isFrontFacing(e,t,o,i){return ma.subVectors(o,t),yc.subVectors(e,t),ma.cross(yc).dot(i)<0}set(e,t,o){return this.a.copy(e),this.b.copy(t),this.c.copy(o),this}setFromPointsAndIndices(e,t,o,i){return this.a.copy(e[t]),this.b.copy(e[o]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,o,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,o),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ma.subVectors(this.c,this.b),yc.subVectors(this.a,this.b),ma.cross(yc).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,o,i,r){return n.getInterpolation(e,this.a,this.b,this.c,t,o,i,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let o=this.a,i=this.b,r=this.c,s,a;l0.subVectors(i,o),f0.subVectors(r,o),Bg.subVectors(e,o);let c=l0.dot(Bg),l=f0.dot(Bg);if(c<=0&&l<=0)return t.copy(o);kg.subVectors(e,i);let h=l0.dot(kg),d=f0.dot(kg);if(h>=0&&d<=h)return t.copy(i);let f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return s=c/(c-h),t.copy(o).addScaledVector(l0,s);Lg.subVectors(e,r);let u=l0.dot(Lg),p=f0.dot(Lg);if(p>=0&&u<=p)return t.copy(r);let g=u*l-c*p;if(g<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(o).addScaledVector(f0,a);let m=h*p-u*d;if(m<=0&&d-h>=0&&u-p>=0)return Mv.subVectors(r,i),a=(d-h)/(d-h+(u-p)),t.copy(i).addScaledVector(Mv,a);let A=1/(m+g+f);return s=g*A,a=f*A,t.copy(o).addScaledVector(l0,s).addScaledVector(f0,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Lw={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vl={h:0,s:0,l:0},fp={h:0,s:0,l:0};function Ng(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ge=class{constructor(e,t,o){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,o)}set(e,t,o){if(t===void 0&&o===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,o);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=uo){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Cn.toWorkingColorSpace(this,t),this}setRGB(e,t,o,i=Cn.workingColorSpace){return this.r=e,this.g=t,this.b=o,Cn.toWorkingColorSpace(this,i),this}setHSL(e,t,o,i=Cn.workingColorSpace){if(e=X8(e,1),t=Fo(t,0,1),o=Fo(o,0,1),t===0)this.r=this.g=this.b=o;else{let r=o<=.5?o*(1+t):o+t-o*t,s=2*o-r;this.r=Ng(s,r,e+1/3),this.g=Ng(s,r,e),this.b=Ng(s,r,e-1/3)}return Cn.toWorkingColorSpace(this,i),this}setStyle(e,t=uo){function o(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,s=i[1],a=i[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return o(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return o(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return o(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=uo){let o=Lw[e.toLowerCase()];return o!==void 0?this.setHex(o,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_c(e.r),this.g=_c(e.g),this.b=_c(e.b),this}copyLinearToSRGB(e){return this.r=T0(e.r),this.g=T0(e.g),this.b=T0(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=uo){return Cn.fromWorkingColorSpace(lr.copy(this),e),Math.round(Fo(lr.r*255,0,255))*65536+Math.round(Fo(lr.g*255,0,255))*256+Math.round(Fo(lr.b*255,0,255))}getHexString(e=uo){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Cn.workingColorSpace){Cn.fromWorkingColorSpace(lr.copy(this),t);let o=lr.r,i=lr.g,r=lr.b,s=Math.max(o,i,r),a=Math.min(o,i,r),c,l,h=(a+s)/2;if(a===s)c=0,l=0;else{let d=s-a;switch(l=h<=.5?d/(s+a):d/(2-s-a),s){case o:c=(i-r)/d+(i<r?6:0);break;case i:c=(r-o)/d+2;break;case r:c=(o-i)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Cn.workingColorSpace){return Cn.fromWorkingColorSpace(lr.copy(this),t),e.r=lr.r,e.g=lr.g,e.b=lr.b,e}getStyle(e=uo){Cn.fromWorkingColorSpace(lr.copy(this),e);let t=lr.r,o=lr.g,i=lr.b;return e!==uo?`color(${e} ${t.toFixed(3)} ${o.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(o*255)},${Math.round(i*255)})`}offsetHSL(e,t,o){return this.getHSL(vl),this.setHSL(vl.h+e,vl.s+t,vl.l+o)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,o){return this.r=e.r+(t.r-e.r)*o,this.g=e.g+(t.g-e.g)*o,this.b=e.b+(t.b-e.b)*o,this}lerpHSL(e,t){this.getHSL(vl),e.getHSL(fp);let o=U2(vl.h,fp.h,t),i=U2(vl.s,fp.s,t),r=U2(vl.l,fp.l,t);return this.setHSL(o,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,o=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*o+r[6]*i,this.g=r[1]*t+r[4]*o+r[7]*i,this.b=r[2]*t+r[5]*o+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},lr=new ge;ge.NAMES=Lw;var n_=0,Oi=class extends Vs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:n_++}),this.uuid=ms(),this.name="",this.blending=Er,this.side=Pc,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ga,this.blendDst=gs,this.blendEquation=Ua,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=Q1,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=d6,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=N1,this.stencilZFail=N1,this.stencilZPass=N1,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let o=e[t];if(o===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(o):i&&i.isVector3&&o&&o.isVector3?i.copy(o):this[t]=o}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let o={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.color&&this.color.isColor&&(o.color=this.color.getHex()),this.roughness!==void 0&&(o.roughness=this.roughness),this.metalness!==void 0&&(o.metalness=this.metalness),this.sheen!==void 0&&(o.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(o.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(o.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(o.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(o.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(o.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(o.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(o.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(o.shininess=this.shininess),this.clearcoat!==void 0&&(o.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(o.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(o.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(o.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(o.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,o.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(o.dispersion=this.dispersion),this.iridescence!==void 0&&(o.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(o.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(o.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(o.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(o.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(o.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(o.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(o.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(o.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(o.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(o.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(o.lightMap=this.lightMap.toJSON(e).uuid,o.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(o.aoMap=this.aoMap.toJSON(e).uuid,o.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(o.bumpMap=this.bumpMap.toJSON(e).uuid,o.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(o.normalMap=this.normalMap.toJSON(e).uuid,o.normalMapType=this.normalMapType,o.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(o.displacementMap=this.displacementMap.toJSON(e).uuid,o.displacementScale=this.displacementScale,o.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(o.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(o.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(o.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(o.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(o.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(o.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(o.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(o.combine=this.combine)),this.envMapRotation!==void 0&&(o.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(o.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(o.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(o.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(o.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(o.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(o.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(o.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(o.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(o.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(o.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(o.size=this.size),this.shadowSide!==null&&(o.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(o.sizeAttenuation=this.sizeAttenuation),this.blending!==Er&&(o.blending=this.blending),this.side!==Pc&&(o.side=this.side),this.vertexColors===!0&&(o.vertexColors=!0),this.opacity<1&&(o.opacity=this.opacity),this.transparent===!0&&(o.transparent=!0),this.blendSrc!==Ga&&(o.blendSrc=this.blendSrc),this.blendDst!==gs&&(o.blendDst=this.blendDst),this.blendEquation!==Ua&&(o.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(o.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(o.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(o.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(o.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(o.blendAlpha=this.blendAlpha),this.depthFunc!==Q1&&(o.depthFunc=this.depthFunc),this.depthTest===!1&&(o.depthTest=this.depthTest),this.depthWrite===!1&&(o.depthWrite=this.depthWrite),this.colorWrite===!1&&(o.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(o.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==d6&&(o.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(o.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(o.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==N1&&(o.stencilFail=this.stencilFail),this.stencilZFail!==N1&&(o.stencilZFail=this.stencilZFail),this.stencilZPass!==N1&&(o.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(o.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(o.rotation=this.rotation),this.polygonOffset===!0&&(o.polygonOffset=!0),this.polygonOffsetFactor!==0&&(o.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(o.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(o.linewidth=this.linewidth),this.dashSize!==void 0&&(o.dashSize=this.dashSize),this.gapSize!==void 0&&(o.gapSize=this.gapSize),this.scale!==void 0&&(o.scale=this.scale),this.dithering===!0&&(o.dithering=!0),this.alphaTest>0&&(o.alphaTest=this.alphaTest),this.alphaHash===!0&&(o.alphaHash=!0),this.alphaToCoverage===!0&&(o.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(o.premultipliedAlpha=!0),this.forceSinglePass===!0&&(o.forceSinglePass=!0),this.wireframe===!0&&(o.wireframe=!0),this.wireframeLinewidth>1&&(o.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(o.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(o.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(o.flatShading=!0),this.visible===!1&&(o.visible=!1),this.toneMapped===!1&&(o.toneMapped=!1),this.fog===!1&&(o.fog=!1),Object.keys(this.userData).length>0&&(o.userData=this.userData);function i(r){let s=[];for(let a in r){let c=r[a];delete c.metadata,s.push(c)}return s}if(t){let r=i(e.textures),s=i(e.images);r.length>0&&(o.textures=r),s.length>0&&(o.images=s)}return o}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,o=null;if(t!==null){let i=t.length;o=new Array(i);for(let r=0;r!==i;++r)o[r]=t[r].clone()}return this.clippingPlanes=o,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},vt=class extends Oi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ho,this.combine=bd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Tc=o_();function o_(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),o=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(o[c]=0,o[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(o[c]=1024>>-l-14,o[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(o[c]=l+15<<10,o[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(o[c]=31744,o[c|256]=64512,i[c]=24,i[c|256]=24):(o[c]=31744,o[c|256]=64512,i[c]=13,i[c|256]=13)}let r=new Uint32Array(2048),s=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)s[c]=c<<23;s[31]=1199570944,s[32]=2147483648;for(let c=33;c<63;++c)s[c]=2147483648+(c-32<<23);s[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:o,shiftTable:i,mantissaTable:r,exponentTable:s,offsetTable:a}}function qr(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=Fo(n,-65504,65504),Tc.floatView[0]=n;let e=Tc.uint32View[0],t=e>>23&511;return Tc.baseTable[t]+((e&8388607)>>Tc.shiftTable[t])}function B2(n){let e=n>>10;return Tc.uint32View[0]=Tc.mantissaTable[Tc.offsetTable[e]+(n&1023)]+Tc.exponentTable[e],Tc.floatView[0]}var i_={toHalfFloat:qr,fromHalfFloat:B2},ci=new Y,up=new qe,Ze=class{constructor(e,t,o=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=o,this.usage=q2,this.updateRanges=[],this.gpuType=Yr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,o){e*=this.itemSize,o*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[o+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,o=this.count;t<o;t++)up.fromBufferAttribute(this,t),up.applyMatrix3(e),this.setXY(t,up.x,up.y);else if(this.itemSize===3)for(let t=0,o=this.count;t<o;t++)ci.fromBufferAttribute(this,t),ci.applyMatrix3(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}applyMatrix4(e){for(let t=0,o=this.count;t<o;t++)ci.fromBufferAttribute(this,t),ci.applyMatrix4(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}applyNormalMatrix(e){for(let t=0,o=this.count;t<o;t++)ci.fromBufferAttribute(this,t),ci.applyNormalMatrix(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}transformDirection(e){for(let t=0,o=this.count;t<o;t++)ci.fromBufferAttribute(this,t),ci.transformDirection(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let o=this.array[e*this.itemSize+t];return this.normalized&&(o=Cr(o,this.array)),o}setComponent(e,t,o){return this.normalized&&(o=dn(o,this.array)),this.array[e*this.itemSize+t]=o,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Cr(t,this.array)),t}setX(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Cr(t,this.array)),t}setY(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Cr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Cr(t,this.array)),t}setW(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,o){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),o=dn(o,this.array)),this.array[e+0]=t,this.array[e+1]=o,this}setXYZ(e,t,o,i){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),o=dn(o,this.array),i=dn(i,this.array)),this.array[e+0]=t,this.array[e+1]=o,this.array[e+2]=i,this}setXYZW(e,t,o,i,r){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),o=dn(o,this.array),i=dn(i,this.array),r=dn(r,this.array)),this.array[e+0]=t,this.array[e+1]=o,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==q2&&(e.usage=this.usage),e}},g6=class extends Ze{constructor(e,t,o){super(new Int8Array(e),t,o)}},A6=class extends Ze{constructor(e,t,o){super(new Uint8Array(e),t,o)}},v6=class extends Ze{constructor(e,t,o){super(new Uint8ClampedArray(e),t,o)}},b6=class extends Ze{constructor(e,t,o){super(new Int16Array(e),t,o)}},Zr=class extends Ze{constructor(e,t,o){super(new Uint16Array(e),t,o)}},w6=class extends Ze{constructor(e,t,o){super(new Int32Array(e),t,o)}},K2=class extends Ze{constructor(e,t,o){super(new Uint32Array(e),t,o)}},y6=class extends Ze{constructor(e,t,o){super(new Uint16Array(e),t,o),this.isFloat16BufferAttribute=!0}getX(e){let t=B2(this.array[e*this.itemSize]);return this.normalized&&(t=Cr(t,this.array)),t}setX(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize]=qr(t),this}getY(e){let t=B2(this.array[e*this.itemSize+1]);return this.normalized&&(t=Cr(t,this.array)),t}setY(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+1]=qr(t),this}getZ(e){let t=B2(this.array[e*this.itemSize+2]);return this.normalized&&(t=Cr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+2]=qr(t),this}getW(e){let t=B2(this.array[e*this.itemSize+3]);return this.normalized&&(t=Cr(t,this.array)),t}setW(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+3]=qr(t),this}setXY(e,t,o){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),o=dn(o,this.array)),this.array[e+0]=qr(t),this.array[e+1]=qr(o),this}setXYZ(e,t,o,i){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),o=dn(o,this.array),i=dn(i,this.array)),this.array[e+0]=qr(t),this.array[e+1]=qr(o),this.array[e+2]=qr(i),this}setXYZW(e,t,o,i,r){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),o=dn(o,this.array),i=dn(i,this.array),r=dn(r,this.array)),this.array[e+0]=qr(t),this.array[e+1]=qr(o),this.array[e+2]=qr(i),this.array[e+3]=qr(r),this}},Re=class extends Ze{constructor(e,t,o){super(new Float32Array(e),t,o)}},r_=0,Xs=new Et,Fg=new hn,u0=new Y,hs=new vi,y2=new vi,Fi=new Y,Ge=class n extends Vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:r_++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bw(e)?K2:Zr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,o=0){this.groups.push({start:e,count:t,materialIndex:o})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let o=this.attributes.normal;if(o!==void 0){let r=new sn().getNormalMatrix(e);o.applyNormalMatrix(r),o.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xs.makeRotationFromQuaternion(e),this.applyMatrix4(Xs),this}rotateX(e){return Xs.makeRotationX(e),this.applyMatrix4(Xs),this}rotateY(e){return Xs.makeRotationY(e),this.applyMatrix4(Xs),this}rotateZ(e){return Xs.makeRotationZ(e),this.applyMatrix4(Xs),this}translate(e,t,o){return Xs.makeTranslation(e,t,o),this.applyMatrix4(Xs),this}scale(e,t,o){return Xs.makeScale(e,t,o),this.applyMatrix4(Xs),this}lookAt(e){return Fg.lookAt(e),Fg.updateMatrix(),this.applyMatrix4(Fg.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(u0).negate(),this.translate(u0.x,u0.y,u0.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let o=[];for(let i=0,r=e.length;i<r;i++){let s=e[i];o.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Re(o,3))}else{for(let o=0,i=t.count;o<i;o++){let r=e[o];t.setXYZ(o,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let o=0,i=t.length;o<i;o++){let r=t[o];hs.setFromBufferAttribute(r),this.morphTargetsRelative?(Fi.addVectors(this.boundingBox.min,hs.min),this.boundingBox.expandByPoint(Fi),Fi.addVectors(this.boundingBox.max,hs.max),this.boundingBox.expandByPoint(Fi)):(this.boundingBox.expandByPoint(hs.min),this.boundingBox.expandByPoint(hs.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ho);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){let o=this.boundingSphere.center;if(hs.setFromBufferAttribute(e),t)for(let r=0,s=t.length;r<s;r++){let a=t[r];y2.setFromBufferAttribute(a),this.morphTargetsRelative?(Fi.addVectors(hs.min,y2.min),hs.expandByPoint(Fi),Fi.addVectors(hs.max,y2.max),hs.expandByPoint(Fi)):(hs.expandByPoint(y2.min),hs.expandByPoint(y2.max))}hs.getCenter(o);let i=0;for(let r=0,s=e.count;r<s;r++)Fi.fromBufferAttribute(e,r),i=Math.max(i,o.distanceToSquared(Fi));if(t)for(let r=0,s=t.length;r<s;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Fi.fromBufferAttribute(a,l),c&&(u0.fromBufferAttribute(e,l),Fi.add(u0)),i=Math.max(i,o.distanceToSquared(Fi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let o=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ze(new Float32Array(4*o.count),4));let s=this.getAttribute("tangent"),a=[],c=[];for(let _=0;_<o.count;_++)a[_]=new Y,c[_]=new Y;let l=new Y,h=new Y,d=new Y,f=new qe,u=new qe,p=new qe,g=new Y,m=new Y;function A(_,x,C){l.fromBufferAttribute(o,_),h.fromBufferAttribute(o,x),d.fromBufferAttribute(o,C),f.fromBufferAttribute(r,_),u.fromBufferAttribute(r,x),p.fromBufferAttribute(r,C),h.sub(l),d.sub(l),u.sub(f),p.sub(f);let D=1/(u.x*p.y-p.x*u.y);isFinite(D)&&(g.copy(h).multiplyScalar(p.y).addScaledVector(d,-u.y).multiplyScalar(D),m.copy(d).multiplyScalar(u.x).addScaledVector(h,-p.x).multiplyScalar(D),a[_].add(g),a[x].add(g),a[C].add(g),c[_].add(m),c[x].add(m),c[C].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let _=0,x=v.length;_<x;++_){let C=v[_],D=C.start,P=C.count;for(let T=D,E=D+P;T<E;T+=3)A(e.getX(T+0),e.getX(T+1),e.getX(T+2))}let w=new Y,b=new Y,y=new Y,M=new Y;function S(_){y.fromBufferAttribute(i,_),M.copy(y);let x=a[_];w.copy(x),w.sub(y.multiplyScalar(y.dot(x))).normalize(),b.crossVectors(M,x);let D=b.dot(c[_])<0?-1:1;s.setXYZW(_,w.x,w.y,w.z,D)}for(let _=0,x=v.length;_<x;++_){let C=v[_],D=C.start,P=C.count;for(let T=D,E=D+P;T<E;T+=3)S(e.getX(T+0)),S(e.getX(T+1)),S(e.getX(T+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let o=this.getAttribute("normal");if(o===void 0)o=new Ze(new Float32Array(t.count*3),3),this.setAttribute("normal",o);else for(let f=0,u=o.count;f<u;f++)o.setXYZ(f,0,0,0);let i=new Y,r=new Y,s=new Y,a=new Y,c=new Y,l=new Y,h=new Y,d=new Y;if(e)for(let f=0,u=e.count;f<u;f+=3){let p=e.getX(f+0),g=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,m),h.subVectors(s,r),d.subVectors(i,r),h.cross(d),a.fromBufferAttribute(o,p),c.fromBufferAttribute(o,g),l.fromBufferAttribute(o,m),a.add(h),c.add(h),l.add(h),o.setXYZ(p,a.x,a.y,a.z),o.setXYZ(g,c.x,c.y,c.z),o.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,u=t.count;f<u;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),s.fromBufferAttribute(t,f+2),h.subVectors(s,r),d.subVectors(i,r),h.cross(d),o.setXYZ(f+0,h.x,h.y,h.z),o.setXYZ(f+1,h.x,h.y,h.z),o.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),o.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,o=e.count;t<o;t++)Fi.fromBufferAttribute(e,t),Fi.normalize(),e.setXYZ(t,Fi.x,Fi.y,Fi.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,d=a.normalized,f=new l.constructor(c.length*h),u=0,p=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?u=c[g]*a.data.stride+a.offset:u=c[g]*h;for(let A=0;A<h;A++)f[p++]=l[u++]}return new Ze(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,o=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,o);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let f=l[h],u=e(f,o);c.push(u)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let a=0,c=s.length;a<c;a++){let l=s[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let o=this.attributes;for(let c in o){let l=o[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){let u=l[d];h.push(u.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let o=e.index;o!==null&&this.setIndex(o.clone(t));let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let l=0,h=s.length;l<h;l++){let d=s[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tv=new Et,C1=new Ml,dp=new Ho,Sv=new Y,hp=new Y,pp=new Y,mp=new Y,Ug=new Y,gp=new Y,Cv=new Y,Ap=new Y,Me=class extends hn{constructor(e=new Ge,t=new vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,o=Object.keys(t);if(o.length>0){let i=t[o[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let o=this.geometry,i=o.attributes.position,r=o.morphAttributes.position,s=o.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){gp.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(Ug.fromBufferAttribute(d,e),s?gp.addScaledVector(Ug,h):gp.addScaledVector(Ug.sub(t),h))}t.add(gp)}return t}raycast(e,t){let o=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(o.boundingSphere===null&&o.computeBoundingSphere(),dp.copy(o.boundingSphere),dp.applyMatrix4(r),C1.copy(e.ray).recast(e.near),!(dp.containsPoint(C1.origin)===!1&&(C1.intersectSphere(dp,Sv)===null||C1.origin.distanceToSquared(Sv)>(e.far-e.near)**2))&&(Tv.copy(r).invert(),C1.copy(e.ray).applyMatrix4(Tv),!(o.boundingBox!==null&&C1.intersectsBox(o.boundingBox)===!1)&&this._computeIntersections(e,t,C1)))}_computeIntersections(e,t,o){let i,r=this.geometry,s=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(s))for(let p=0,g=f.length;p<g;p++){let m=f[p],A=s[m.materialIndex],v=Math.max(m.start,u.start),w=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let b=v,y=w;b<y;b+=3){let M=a.getX(b),S=a.getX(b+1),_=a.getX(b+2);i=vp(this,A,e,o,l,h,d,M,S,_),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,u.start),g=Math.min(a.count,u.start+u.count);for(let m=p,A=g;m<A;m+=3){let v=a.getX(m),w=a.getX(m+1),b=a.getX(m+2);i=vp(this,s,e,o,l,h,d,v,w,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(s))for(let p=0,g=f.length;p<g;p++){let m=f[p],A=s[m.materialIndex],v=Math.max(m.start,u.start),w=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let b=v,y=w;b<y;b+=3){let M=b,S=b+1,_=b+2;i=vp(this,A,e,o,l,h,d,M,S,_),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,u.start),g=Math.min(c.count,u.start+u.count);for(let m=p,A=g;m<A;m+=3){let v=m,w=m+1,b=m+2;i=vp(this,s,e,o,l,h,d,v,w,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function s_(n,e,t,o,i,r,s,a){let c;if(e.side===or?c=o.intersectTriangle(s,r,i,!0,a):c=o.intersectTriangle(i,r,s,e.side===Pc,a),c===null)return null;Ap.copy(a),Ap.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ap);return l<t.near||l>t.far?null:{distance:l,point:Ap.clone(),object:n}}function vp(n,e,t,o,i,r,s,a,c,l){n.getVertexPosition(a,hp),n.getVertexPosition(c,pp),n.getVertexPosition(l,mp);let h=s_(n,e,t,o,hp,pp,mp,Cv);if(h){let d=new Y;Ha.getBarycoord(Cv,hp,pp,mp,d),i&&(h.uv=Ha.getInterpolatedAttribute(i,a,c,l,d,new qe)),r&&(h.uv1=Ha.getInterpolatedAttribute(r,a,c,l,d,new qe)),s&&(h.normal=Ha.getInterpolatedAttribute(s,a,c,l,d,new Y),h.normal.dot(o.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new Y,materialIndex:0};Ha.getNormal(hp,pp,mp,f.normal),h.face=f,h.barycoord=d}return h}var qn=class n extends Ge{constructor(e=1,t=1,o=1,i=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:o,widthSegments:i,heightSegments:r,depthSegments:s};let a=this;i=Math.floor(i),r=Math.floor(r),s=Math.floor(s);let c=[],l=[],h=[],d=[],f=0,u=0;p("z","y","x",-1,-1,o,t,e,s,r,0),p("z","y","x",1,-1,o,t,-e,s,r,1),p("x","z","y",1,1,e,o,t,i,s,2),p("x","z","y",1,-1,e,o,-t,i,s,3),p("x","y","z",1,-1,e,t,o,i,r,4),p("x","y","z",-1,-1,e,t,-o,i,r,5),this.setIndex(c),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(d,2));function p(g,m,A,v,w,b,y,M,S,_,x){let C=b/S,D=y/_,P=b/2,T=y/2,E=M/2,B=S+1,z=_+1,R=0,k=0,I=new Y;for(let L=0;L<z;L++){let F=L*D-T;for(let N=0;N<B;N++){let O=N*C-P;I[g]=O*v,I[m]=F*w,I[A]=E,l.push(I.x,I.y,I.z),I[g]=0,I[m]=0,I[A]=M>0?1:-1,h.push(I.x,I.y,I.z),d.push(N/S),d.push(1-L/_),R+=1}}for(let L=0;L<_;L++)for(let F=0;F<S;F++){let N=f+F+B*L,O=f+F+B*(L+1),U=f+(F+1)+B*(L+1),X=f+(F+1)+B*L;c.push(N,O,X),c.push(O,U,X),k+=6}a.addGroup(u,k,x),u+=k,f+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function _0(n){let e={};for(let t in n){e[t]={};for(let o in n[t]){let i=n[t][o];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][o]=null):e[t][o]=i.clone():Array.isArray(i)?e[t][o]=i.slice():e[t][o]=i}}return e}function Tr(n){let e={};for(let t=0;t<n.length;t++){let o=_0(n[t]);for(let i in o)e[i]=o[i]}return e}function a_(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Rw(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Cn.workingColorSpace}var zw={clone:_0,merge:Tr},c_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,l_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jt=class extends Oi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=c_,this.fragmentShader=l_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_0(e.uniforms),this.uniformsGroups=a_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let o={};for(let i in this.extensions)this.extensions[i]===!0&&(o[i]=!0);return Object.keys(o).length>0&&(t.extensions=o),t}},Qa=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=Oa}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},bl=new Y,Dv=new qe,Ev=new qe,Uo=class extends Qa{constructor(e=50,t=1,o=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=o,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=D0*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(V1*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return D0*2*Math.atan(Math.tan(V1*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,o){bl.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bl.x,bl.y).multiplyScalar(-e/bl.z),bl.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),o.set(bl.x,bl.y).multiplyScalar(-e/bl.z)}getViewSize(e,t){return this.getViewBounds(e,Dv,Ev),t.subVectors(Ev,Dv)}setViewOffset(e,t,o,i,r,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=o,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(V1*.5*this.fov)/this.zoom,o=2*t,i=this.aspect*o,r=-.5*i,s=this.view;if(this.view!==null&&this.view.enabled){let c=s.fullWidth,l=s.fullHeight;r+=s.offsetX*i/c,t-=s.offsetY*o/l,i*=s.width/c,o*=s.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-o,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},d0=-90,h0=1,B3=class extends hn{constructor(e,t,o){super(),this.type="CubeCamera",this.renderTarget=o,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Uo(d0,h0,e,t);i.layers=this.layers,this.add(i);let r=new Uo(d0,h0,e,t);r.layers=this.layers,this.add(r);let s=new Uo(d0,h0,e,t);s.layers=this.layers,this.add(s);let a=new Uo(d0,h0,e,t);a.layers=this.layers,this.add(a);let c=new Uo(d0,h0,e,t);c.layers=this.layers,this.add(c);let l=new Uo(d0,h0,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[o,i,r,s,a,c]=t;for(let l of t)this.remove(l);if(e===Oa)o.up.set(0,1,0),o.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Y2)o.up.set(0,-1,0),o.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:o,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,s,a,c,l,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=o.texture.generateMipmaps;o.texture.generateMipmaps=!1,e.setRenderTarget(o,0,i),e.render(t,r),e.setRenderTarget(o,1,i),e.render(t,s),e.setRenderTarget(o,2,i),e.render(t,a),e.setRenderTarget(o,3,i),e.render(t,c),e.setRenderTarget(o,4,i),e.render(t,l),o.texture.generateMipmaps=g,e.setRenderTarget(o,5,i),e.render(t,h),e.setRenderTarget(d,f,u),e.xr.enabled=p,o.texture.needsPMREMUpdate=!0}},q1=class extends Oo{constructor(e,t,o,i,r,s,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Bc,super(e,t,o,i,r,s,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},k3=class extends Hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let o={width:e,height:e,depth:1},i=[o,o,o,o,o,o];this.texture=new q1(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:vo}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let o={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new qn(5,5,5),r=new Jt({name:"CubemapFromEquirect",uniforms:_0(o.uniforms),vertexShader:o.vertexShader,fragmentShader:o.fragmentShader,side:or,blending:Dc});r.uniforms.tEquirect.value=t;let s=new Me(i,r),a=t.minFilter;return t.minFilter===Ui&&(t.minFilter=vo),new B3(1,10,this).update(e,s),t.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,o,i){let r=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,o,i);e.setRenderTarget(r)}},Hg=new Y,f_=new Y,u_=new sn,Fa=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,o,i){return this.normal.set(e,t,o),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,o){let i=Hg.subVectors(o,t).cross(f_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let o=e.delta(Hg),i=this.normal.dot(o);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(o,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),o=this.distanceToPoint(e.end);return t<0&&o>0||o<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let o=t||u_.getNormalMatrix(e),i=this.coplanarPoint(Hg).applyMatrix4(e),r=this.normal.applyMatrix3(o).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},D1=new Ho,bp=new Y,Y1=class{constructor(e=new Fa,t=new Fa,o=new Fa,i=new Fa,r=new Fa,s=new Fa){this.planes=[e,t,o,i,r,s]}set(e,t,o,i,r,s){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(o),a[3].copy(i),a[4].copy(r),a[5].copy(s),this}copy(e){let t=this.planes;for(let o=0;o<6;o++)t[o].copy(e.planes[o]);return this}setFromProjectionMatrix(e,t=Oa){let o=this.planes,i=e.elements,r=i[0],s=i[1],a=i[2],c=i[3],l=i[4],h=i[5],d=i[6],f=i[7],u=i[8],p=i[9],g=i[10],m=i[11],A=i[12],v=i[13],w=i[14],b=i[15];if(o[0].setComponents(c-r,f-l,m-u,b-A).normalize(),o[1].setComponents(c+r,f+l,m+u,b+A).normalize(),o[2].setComponents(c+s,f+h,m+p,b+v).normalize(),o[3].setComponents(c-s,f-h,m-p,b-v).normalize(),o[4].setComponents(c-a,f-d,m-g,b-w).normalize(),t===Oa)o[5].setComponents(c+a,f+d,m+g,b+w).normalize();else if(t===Y2)o[5].setComponents(a,d,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),D1.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),D1.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(D1)}intersectsSprite(e){return D1.center.set(0,0,0),D1.radius=.7071067811865476,D1.applyMatrix4(e.matrixWorld),this.intersectsSphere(D1)}intersectsSphere(e){let t=this.planes,o=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(o)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let o=0;o<6;o++){let i=t[o];if(bp.x=i.normal.x>0?e.max.x:e.min.x,bp.y=i.normal.y>0?e.max.y:e.min.y,bp.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(bp)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let o=0;o<6;o++)if(t[o].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Iw(){let n=null,e=!1,t=null,o=null;function i(r,s){t(r,s),o=n.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(o=n.requestAnimationFrame(i),e=!0)},stop:function(){n.cancelAnimationFrame(o),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function d_(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,d=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=n.SHORT;else if(l instanceof Uint32Array)u=n.UNSIGNED_INT;else if(l instanceof Int32Array)u=n.INT;else if(l instanceof Int8Array)u=n.BYTE;else if(l instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function o(a,c,l){let h=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,h);else{d.sort((u,p)=>u.start-p.start);let f=0;for(let u=1;u<d.length;u++){let p=d[f],g=d[u];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++f,d[f]=g)}d.length=f+1;for(let u=0,p=d.length;u<p;u++){let g=d[u];n.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function s(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");o(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:s}}var Dn=class n extends Ge{constructor(e=1,t=1,o=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:o,heightSegments:i};let r=e/2,s=t/2,a=Math.floor(o),c=Math.floor(i),l=a+1,h=c+1,d=e/a,f=t/c,u=[],p=[],g=[],m=[];for(let A=0;A<h;A++){let v=A*f-s;for(let w=0;w<l;w++){let b=w*d-r;p.push(b,-v,0),g.push(0,0,1),m.push(w/a),m.push(1-A/c)}}for(let A=0;A<c;A++)for(let v=0;v<a;v++){let w=v+l*A,b=v+l*(A+1),y=v+1+l*(A+1),M=v+1+l*A;u.push(w,b,M),u.push(b,y,M)}this.setIndex(u),this.setAttribute("position",new Re(p,3)),this.setAttribute("normal",new Re(g,3)),this.setAttribute("uv",new Re(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},h_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,m_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,v_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,b_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,w_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,y_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,x_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,M_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,T_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,S_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,C_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,D_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,E_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,__=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,P_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,B_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,k_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,L_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,R_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,z_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,I_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,N_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,F_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,U_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,H_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,O_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,X_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,G_="gl_FragColor = linearToOutputTexel( gl_FragColor );",V_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Q_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,W_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,j_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,q_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Y_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Z_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,J_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,K_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,eP=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,tP=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nP=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,oP=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,iP=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,rP=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,sP=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,aP=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cP=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lP=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fP=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,uP=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,dP=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,hP=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,pP=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mP=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gP=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,AP=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vP=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bP=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wP=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yP=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,xP=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,MP=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,TP=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,SP=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,CP=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,DP=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,EP=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,_P=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,PP=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,BP=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,kP=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,LP=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,RP=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zP=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,IP=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,NP=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,FP=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,UP=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,HP=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,OP=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,XP=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,GP=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,VP=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,QP=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,WP=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jP=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qP=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,YP=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ZP=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,JP=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,KP=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$P=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,eB=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tB=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,nB=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,oB=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iB=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rB=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,sB=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,aB=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,cB=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,lB=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,fB=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,uB=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dB=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hB=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pB=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mB=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gB=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,AB=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vB=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,bB=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,wB=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,yB=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,xB=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,MB=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,TB=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,SB=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,CB=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,DB=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,EB=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_B=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,PB=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,BB=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kB=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,LB=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,RB=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zB=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,IB=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,NB=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,FB=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,UB=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,HB=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,OB=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,XB=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,GB=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,VB=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,QB=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,nn={alphahash_fragment:h_,alphahash_pars_fragment:p_,alphamap_fragment:m_,alphamap_pars_fragment:g_,alphatest_fragment:A_,alphatest_pars_fragment:v_,aomap_fragment:b_,aomap_pars_fragment:w_,batching_pars_vertex:y_,batching_vertex:x_,begin_vertex:M_,beginnormal_vertex:T_,bsdfs:S_,iridescence_fragment:C_,bumpmap_pars_fragment:D_,clipping_planes_fragment:E_,clipping_planes_pars_fragment:__,clipping_planes_pars_vertex:P_,clipping_planes_vertex:B_,color_fragment:k_,color_pars_fragment:L_,color_pars_vertex:R_,color_vertex:z_,common:I_,cube_uv_reflection_fragment:N_,defaultnormal_vertex:F_,displacementmap_pars_vertex:U_,displacementmap_vertex:H_,emissivemap_fragment:O_,emissivemap_pars_fragment:X_,colorspace_fragment:G_,colorspace_pars_fragment:V_,envmap_fragment:Q_,envmap_common_pars_fragment:W_,envmap_pars_fragment:j_,envmap_pars_vertex:q_,envmap_physical_pars_fragment:rP,envmap_vertex:Y_,fog_vertex:Z_,fog_pars_vertex:J_,fog_fragment:K_,fog_pars_fragment:$_,gradientmap_pars_fragment:eP,lightmap_pars_fragment:tP,lights_lambert_fragment:nP,lights_lambert_pars_fragment:oP,lights_pars_begin:iP,lights_toon_fragment:sP,lights_toon_pars_fragment:aP,lights_phong_fragment:cP,lights_phong_pars_fragment:lP,lights_physical_fragment:fP,lights_physical_pars_fragment:uP,lights_fragment_begin:dP,lights_fragment_maps:hP,lights_fragment_end:pP,logdepthbuf_fragment:mP,logdepthbuf_pars_fragment:gP,logdepthbuf_pars_vertex:AP,logdepthbuf_vertex:vP,map_fragment:bP,map_pars_fragment:wP,map_particle_fragment:yP,map_particle_pars_fragment:xP,metalnessmap_fragment:MP,metalnessmap_pars_fragment:TP,morphinstance_vertex:SP,morphcolor_vertex:CP,morphnormal_vertex:DP,morphtarget_pars_vertex:EP,morphtarget_vertex:_P,normal_fragment_begin:PP,normal_fragment_maps:BP,normal_pars_fragment:kP,normal_pars_vertex:LP,normal_vertex:RP,normalmap_pars_fragment:zP,clearcoat_normal_fragment_begin:IP,clearcoat_normal_fragment_maps:NP,clearcoat_pars_fragment:FP,iridescence_pars_fragment:UP,opaque_fragment:HP,packing:OP,premultiplied_alpha_fragment:XP,project_vertex:GP,dithering_fragment:VP,dithering_pars_fragment:QP,roughnessmap_fragment:WP,roughnessmap_pars_fragment:jP,shadowmap_pars_fragment:qP,shadowmap_pars_vertex:YP,shadowmap_vertex:ZP,shadowmask_pars_fragment:JP,skinbase_vertex:KP,skinning_pars_vertex:$P,skinning_vertex:eB,skinnormal_vertex:tB,specularmap_fragment:nB,specularmap_pars_fragment:oB,tonemapping_fragment:iB,tonemapping_pars_fragment:rB,transmission_fragment:sB,transmission_pars_fragment:aB,uv_pars_fragment:cB,uv_pars_vertex:lB,uv_vertex:fB,worldpos_vertex:uB,background_vert:dB,background_frag:hB,backgroundCube_vert:pB,backgroundCube_frag:mB,cube_vert:gB,cube_frag:AB,depth_vert:vB,depth_frag:bB,distanceRGBA_vert:wB,distanceRGBA_frag:yB,equirect_vert:xB,equirect_frag:MB,linedashed_vert:TB,linedashed_frag:SB,meshbasic_vert:CB,meshbasic_frag:DB,meshlambert_vert:EB,meshlambert_frag:_B,meshmatcap_vert:PB,meshmatcap_frag:BB,meshnormal_vert:kB,meshnormal_frag:LB,meshphong_vert:RB,meshphong_frag:zB,meshphysical_vert:IB,meshphysical_frag:NB,meshtoon_vert:FB,meshtoon_frag:UB,points_vert:HB,points_frag:OB,shadow_vert:XB,shadow_frag:GB,sprite_vert:VB,sprite_frag:QB},bt={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new sn},alphaMap:{value:null},alphaMapTransform:{value:new sn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new sn}},envmap:{envMap:{value:null},envMapRotation:{value:new sn},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new sn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new sn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new sn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new sn},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new sn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new sn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new sn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new sn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new sn},alphaTest:{value:0},uvTransform:{value:new sn}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new sn},alphaMap:{value:null},alphaMapTransform:{value:new sn},alphaTest:{value:0}}},Sr={basic:{uniforms:Tr([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:nn.meshbasic_vert,fragmentShader:nn.meshbasic_frag},lambert:{uniforms:Tr([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new ge(0)}}]),vertexShader:nn.meshlambert_vert,fragmentShader:nn.meshlambert_frag},phong:{uniforms:Tr([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:nn.meshphong_vert,fragmentShader:nn.meshphong_frag},standard:{uniforms:Tr([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nn.meshphysical_vert,fragmentShader:nn.meshphysical_frag},toon:{uniforms:Tr([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new ge(0)}}]),vertexShader:nn.meshtoon_vert,fragmentShader:nn.meshtoon_frag},matcap:{uniforms:Tr([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:nn.meshmatcap_vert,fragmentShader:nn.meshmatcap_frag},points:{uniforms:Tr([bt.points,bt.fog]),vertexShader:nn.points_vert,fragmentShader:nn.points_frag},dashed:{uniforms:Tr([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nn.linedashed_vert,fragmentShader:nn.linedashed_frag},depth:{uniforms:Tr([bt.common,bt.displacementmap]),vertexShader:nn.depth_vert,fragmentShader:nn.depth_frag},normal:{uniforms:Tr([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:nn.meshnormal_vert,fragmentShader:nn.meshnormal_frag},sprite:{uniforms:Tr([bt.sprite,bt.fog]),vertexShader:nn.sprite_vert,fragmentShader:nn.sprite_frag},background:{uniforms:{uvTransform:{value:new sn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nn.background_vert,fragmentShader:nn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new sn}},vertexShader:nn.backgroundCube_vert,fragmentShader:nn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nn.cube_vert,fragmentShader:nn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nn.equirect_vert,fragmentShader:nn.equirect_frag},distanceRGBA:{uniforms:Tr([bt.common,bt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nn.distanceRGBA_vert,fragmentShader:nn.distanceRGBA_frag},shadow:{uniforms:Tr([bt.lights,bt.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:nn.shadow_vert,fragmentShader:nn.shadow_frag}};Sr.physical={uniforms:Tr([Sr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new sn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new sn},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new sn},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new sn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new sn},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new sn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new sn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new sn},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new sn},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new sn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new sn},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new sn}}]),vertexShader:nn.meshphysical_vert,fragmentShader:nn.meshphysical_frag};var wp={r:0,b:0,g:0},E1=new ho,WB=new Et;function jB(n,e,t,o,i,r,s){let a=new ge(0),c=r===!0?0:1,l,h,d=null,f=0,u=null;function p(v){let w=v.isScene===!0?v.background:null;return w&&w.isTexture&&(w=(v.backgroundBlurriness>0?t:e).get(w)),w}function g(v){let w=!1,b=p(v);b===null?A(a,c):b&&b.isColor&&(A(b,1),w=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?o.buffers.color.setClear(0,0,0,1,s):y==="alpha-blend"&&o.buffers.color.setClear(0,0,0,0,s),(n.autoClear||w)&&(o.buffers.depth.setTest(!0),o.buffers.depth.setMask(!0),o.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,w){let b=p(w);b&&(b.isCubeTexture||b.mapping===N0)?(h===void 0&&(h=new Me(new qn(1,1,1),new Jt({name:"BackgroundCubeMaterial",uniforms:_0(Sr.backgroundCube.uniforms),vertexShader:Sr.backgroundCube.vertexShader,fragmentShader:Sr.backgroundCube.fragmentShader,side:or,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,M,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),E1.copy(w.backgroundRotation),E1.x*=-1,E1.y*=-1,E1.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(E1.y*=-1,E1.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(WB.makeRotationFromEuler(E1)),h.material.toneMapped=Cn.getTransfer(b.colorSpace)!==Jn,(d!==b||f!==b.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,d=b,f=b.version,u=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Me(new Dn(2,2),new Jt({name:"BackgroundMaterial",uniforms:_0(Sr.background.uniforms),vertexShader:Sr.background.vertexShader,fragmentShader:Sr.background.fragmentShader,side:Pc,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Cn.getTransfer(b.colorSpace)!==Jn,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||f!==b.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,d=b,f=b.version,u=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function A(v,w){v.getRGB(wp,Rw(n)),o.buffers.color.setClear(wp.r,wp.g,wp.b,w,s)}return{getClearColor:function(){return a},setClearColor:function(v,w=1){a.set(v),c=w,A(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,A(a,c)},render:g,addToRenderList:m}}function qB(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),o={},i=f(null),r=i,s=!1;function a(C,D,P,T,E){let B=!1,z=d(T,P,D);r!==z&&(r=z,l(r.object)),B=u(C,T,P,E),B&&p(C,T,P,E),E!==null&&e.update(E,n.ELEMENT_ARRAY_BUFFER),(B||s)&&(s=!1,b(C,D,P,T),E!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(E).buffer))}function c(){return n.createVertexArray()}function l(C){return n.bindVertexArray(C)}function h(C){return n.deleteVertexArray(C)}function d(C,D,P){let T=P.wireframe===!0,E=o[C.id];E===void 0&&(E={},o[C.id]=E);let B=E[D.id];B===void 0&&(B={},E[D.id]=B);let z=B[T];return z===void 0&&(z=f(c()),B[T]=z),z}function f(C){let D=[],P=[],T=[];for(let E=0;E<t;E++)D[E]=0,P[E]=0,T[E]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:P,attributeDivisors:T,object:C,attributes:{},index:null}}function u(C,D,P,T){let E=r.attributes,B=D.attributes,z=0,R=P.getAttributes();for(let k in R)if(R[k].location>=0){let L=E[k],F=B[k];if(F===void 0&&(k==="instanceMatrix"&&C.instanceMatrix&&(F=C.instanceMatrix),k==="instanceColor"&&C.instanceColor&&(F=C.instanceColor)),L===void 0||L.attribute!==F||F&&L.data!==F.data)return!0;z++}return r.attributesNum!==z||r.index!==T}function p(C,D,P,T){let E={},B=D.attributes,z=0,R=P.getAttributes();for(let k in R)if(R[k].location>=0){let L=B[k];L===void 0&&(k==="instanceMatrix"&&C.instanceMatrix&&(L=C.instanceMatrix),k==="instanceColor"&&C.instanceColor&&(L=C.instanceColor));let F={};F.attribute=L,L&&L.data&&(F.data=L.data),E[k]=F,z++}r.attributes=E,r.attributesNum=z,r.index=T}function g(){let C=r.newAttributes;for(let D=0,P=C.length;D<P;D++)C[D]=0}function m(C){A(C,0)}function A(C,D){let P=r.newAttributes,T=r.enabledAttributes,E=r.attributeDivisors;P[C]=1,T[C]===0&&(n.enableVertexAttribArray(C),T[C]=1),E[C]!==D&&(n.vertexAttribDivisor(C,D),E[C]=D)}function v(){let C=r.newAttributes,D=r.enabledAttributes;for(let P=0,T=D.length;P<T;P++)D[P]!==C[P]&&(n.disableVertexAttribArray(P),D[P]=0)}function w(C,D,P,T,E,B,z){z===!0?n.vertexAttribIPointer(C,D,P,E,B):n.vertexAttribPointer(C,D,P,T,E,B)}function b(C,D,P,T){g();let E=T.attributes,B=P.getAttributes(),z=D.defaultAttributeValues;for(let R in B){let k=B[R];if(k.location>=0){let I=E[R];if(I===void 0&&(R==="instanceMatrix"&&C.instanceMatrix&&(I=C.instanceMatrix),R==="instanceColor"&&C.instanceColor&&(I=C.instanceColor)),I!==void 0){let L=I.normalized,F=I.itemSize,N=e.get(I);if(N===void 0)continue;let O=N.buffer,U=N.type,X=N.bytesPerElement,H=U===n.INT||U===n.UNSIGNED_INT||I.gpuType===b5;if(I.isInterleavedBufferAttribute){let Q=I.data,j=Q.stride,Z=I.offset;if(Q.isInstancedInterleavedBuffer){for(let G=0;G<k.locationSize;G++)A(k.location+G,Q.meshPerAttribute);C.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let G=0;G<k.locationSize;G++)m(k.location+G);n.bindBuffer(n.ARRAY_BUFFER,O);for(let G=0;G<k.locationSize;G++)w(k.location+G,F/k.locationSize,U,L,j*X,(Z+F/k.locationSize*G)*X,H)}else{if(I.isInstancedBufferAttribute){for(let Q=0;Q<k.locationSize;Q++)A(k.location+Q,I.meshPerAttribute);C.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let Q=0;Q<k.locationSize;Q++)m(k.location+Q);n.bindBuffer(n.ARRAY_BUFFER,O);for(let Q=0;Q<k.locationSize;Q++)w(k.location+Q,F/k.locationSize,U,L,F*X,F/k.locationSize*Q*X,H)}}else if(z!==void 0){let L=z[R];if(L!==void 0)switch(L.length){case 2:n.vertexAttrib2fv(k.location,L);break;case 3:n.vertexAttrib3fv(k.location,L);break;case 4:n.vertexAttrib4fv(k.location,L);break;default:n.vertexAttrib1fv(k.location,L)}}}}v()}function y(){_();for(let C in o){let D=o[C];for(let P in D){let T=D[P];for(let E in T)h(T[E].object),delete T[E];delete D[P]}delete o[C]}}function M(C){if(o[C.id]===void 0)return;let D=o[C.id];for(let P in D){let T=D[P];for(let E in T)h(T[E].object),delete T[E];delete D[P]}delete o[C.id]}function S(C){for(let D in o){let P=o[D];if(P[C.id]===void 0)continue;let T=P[C.id];for(let E in T)h(T[E].object),delete T[E];delete P[C.id]}}function _(){x(),s=!0,r!==i&&(r=i,l(r.object))}function x(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:_,resetDefaultState:x,dispose:y,releaseStatesOfGeometry:M,releaseStatesOfProgram:S,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function YB(n,e,t){let o;function i(l){o=l}function r(l,h){n.drawArrays(o,l,h),t.update(h,o,1)}function s(l,h,d){d!==0&&(n.drawArraysInstanced(o,l,h,d),t.update(h,o,d))}function a(l,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(o,l,0,h,0,d);let u=0;for(let p=0;p<d;p++)u+=h[p];t.update(u,o,1)}function c(l,h,d,f){if(d===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<l.length;p++)s(l[p],h[p],f[p]);else{u.multiDrawArraysInstancedWEBGL(o,l,0,h,0,f,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g]*f[g];t.update(p,o,1)}}this.setMode=i,this.render=r,this.renderInstances=s,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ZB(n,e,t,o){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(S){return!(S!==Dr&&o.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let _=S===F0&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Va&&o.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Yr&&!_)}function c(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),A=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=p>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:s,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:u,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:A,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:b,vertexTextures:y,maxSamples:M}}function JB(n){let e=this,t=null,o=0,i=!1,r=!1,s=new Fa,a=new sn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||o!==0||i;return i=f,o=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,u){let p=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,A=n.get(d);if(!i||p===null||p.length===0||r&&!m)r?h(null):l();else{let v=r?0:o,w=v*4,b=A.clippingState||null;c.value=b,b=h(p,f,w,u);for(let y=0;y!==w;++y)b[y]=t[y];A.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=o>0),e.numPlanes=o,e.numIntersection=0}function h(d,f,u,p){let g=d!==null?d.length:0,m=null;if(g!==0){if(m=c.value,p!==!0||m===null){let A=u+g*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<A)&&(m=new Float32Array(A));for(let w=0,b=u;w!==g;++w,b+=4)s.copy(d[w]).applyMatrix4(v,a),s.normal.toArray(m,b),m[b+3]=s.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function KB(n){let e=new WeakMap;function t(s,a){return a===G2?s.mapping=Bc:a===V2&&(s.mapping=yl),s}function o(s){if(s&&s.isTexture){let a=s.mapping;if(a===G2||a===V2)if(e.has(s)){let c=e.get(s).texture;return t(c,s.mapping)}else{let c=s.image;if(c&&c.height>0){let l=new k3(c.height);return l.fromEquirectangularTexture(n,s),e.set(s,l),s.addEventListener("dispose",i),t(l.texture,s.mapping)}else return null}}return s}function i(s){let a=s.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:o,dispose:r}}var kc=class extends Qa{constructor(e=-1,t=1,o=1,i=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=o,this.bottom=i,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,o,i,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=o,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),o=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=o-e,s=o+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,s=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,s,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},x0=4,_v=[.125,.215,.35,.446,.526,.582],U1=20,Og=new kc,Pv=new ge,Xg=null,Gg=0,Vg=0,Qg=!1,F1=(1+Math.sqrt(5))/2,p0=1/F1,Bv=[new Y(-F1,p0,0),new Y(F1,p0,0),new Y(-p0,0,F1),new Y(p0,0,F1),new Y(0,F1,-p0),new Y(0,F1,p0),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)],$2=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,o=.1,i=100){Xg=this._renderer.getRenderTarget(),Gg=this._renderer.getActiveCubeFace(),Vg=this._renderer.getActiveMipmapLevel(),Qg=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,o,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xg,Gg,Vg),this._renderer.xr.enabled=Qg,e.scissorTest=!1,yp(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Bc||e.mapping===yl?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xg=this._renderer.getRenderTarget(),Gg=this._renderer.getActiveCubeFace(),Vg=this._renderer.getActiveMipmapLevel(),Qg=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let o=t||this._allocateTargets();return this._textureToCubeUV(e,o),this._applyPMREM(o),this._cleanup(o),o}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,o={magFilter:vo,minFilter:vo,generateMipmaps:!1,type:F0,format:Dr,colorSpace:Oc,depthBuffer:!1},i=kv(e,t,o);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kv(e,t,o);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$B(r)),this._blurMaterial=ek(r,e,t)}return i}_compileMaterial(e){let t=new Me(this._lodPlanes[0],e);this._renderer.compile(t,Og)}_sceneToCubeUV(e,t,o,i){let a=new Uo(90,1,t,o),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Pv),h.toneMapping=Ec,h.autoClear=!1;let u=new vt({name:"PMREM.Background",side:or,depthWrite:!1,depthTest:!1}),p=new Me(new qn,u),g=!1,m=e.background;m?m.isColor&&(u.color.copy(m),e.background=null,g=!0):(u.color.copy(Pv),g=!0);for(let A=0;A<6;A++){let v=A%3;v===0?(a.up.set(0,c[A],0),a.lookAt(l[A],0,0)):v===1?(a.up.set(0,0,c[A]),a.lookAt(0,l[A],0)):(a.up.set(0,c[A],0),a.lookAt(0,0,l[A]));let w=this._cubeSize;yp(i,v*w,A>2?w:0,w,w),h.setRenderTarget(i),g&&h.render(p,a),h.render(e,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=m}_textureToCubeUV(e,t){let o=this._renderer,i=e.mapping===Bc||e.mapping===yl;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lv());let r=i?this._cubemapMaterial:this._equirectMaterial,s=new Me(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;yp(t,0,0,3*c,2*c),o.setRenderTarget(t),o.render(s,Og)}_applyPMREM(e){let t=this._renderer,o=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Bv[(i-r-1)%Bv.length];this._blur(e,r-1,r,s,a)}t.autoClear=o}_blur(e,t,o,i,r){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,o,i,"latitudinal",r),this._halfBlur(s,e,o,o,i,"longitudinal",r)}_halfBlur(e,t,o,i,r,s,a){let c=this._renderer,l=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Me(this._lodPlanes[i],l),f=l.uniforms,u=this._sizeLods[o]-1,p=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*U1-1),g=r/p,m=isFinite(r)?1+Math.floor(h*g):U1;m>U1&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${U1}`);let A=[],v=0;for(let S=0;S<U1;++S){let _=S/g,x=Math.exp(-_*_/2);A.push(x),S===0?v+=x:S<m&&(v+=2*x)}for(let S=0;S<A.length;S++)A[S]=A[S]/v;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=A,f.latitudinal.value=s==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:w}=this;f.dTheta.value=p,f.mipInt.value=w-o;let b=this._sizeLods[i],y=3*b*(i>w-x0?i-w+x0:0),M=4*(this._cubeSize-b);yp(t,y,M,3*b,2*b),c.setRenderTarget(t),c.render(d,Og)}};function $B(n){let e=[],t=[],o=[],i=n,r=n-x0+1+_v.length;for(let s=0;s<r;s++){let a=Math.pow(2,i);t.push(a);let c=1/a;s>n-x0?c=_v[s-n+x0-1]:s===0&&(c=0),o.push(c);let l=1/(a-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,p=6,g=3,m=2,A=1,v=new Float32Array(g*p*u),w=new Float32Array(m*p*u),b=new Float32Array(A*p*u);for(let M=0;M<u;M++){let S=M%3*2/3-1,_=M>2?0:-1,x=[S,_,0,S+2/3,_,0,S+2/3,_+1,0,S,_,0,S+2/3,_+1,0,S,_+1,0];v.set(x,g*p*M),w.set(f,m*p*M);let C=[M,M,M,M,M,M];b.set(C,A*p*M)}let y=new Ge;y.setAttribute("position",new Ze(v,g)),y.setAttribute("uv",new Ze(w,m)),y.setAttribute("faceIndex",new Ze(b,A)),e.push(y),i>x0&&i--}return{lodPlanes:e,sizeLods:t,sigmas:o}}function kv(n,e,t){let o=new Hi(n,e,t);return o.texture.mapping=N0,o.texture.name="PMREM.cubeUv",o.scissorTest=!0,o}function yp(n,e,t,o,i){n.viewport.set(e,t,o,i),n.scissor.set(e,t,o,i)}function ek(n,e,t){let o=new Float32Array(U1),i=new Y(0,1,0);return new Jt({name:"SphericalGaussianBlur",defines:{n:U1,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:o},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:G8(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Dc,depthTest:!1,depthWrite:!1})}function Lv(){return new Jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:G8(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Dc,depthTest:!1,depthWrite:!1})}function Rv(){return new Jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:G8(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Dc,depthTest:!1,depthWrite:!1})}function G8(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function tk(n){let e=new WeakMap,t=null;function o(a){if(a&&a.isTexture){let c=a.mapping,l=c===G2||c===V2,h=c===Bc||c===yl;if(l||h){let d=e.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new $2(n)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let u=a.image;return l&&u&&u.height>0||h&&u&&i(u)?(t===null&&(t=new $2(n)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:o,dispose:s}}function nk(n){let e={};function t(o){if(e[o]!==void 0)return e[o];let i;switch(o){case"WEBGL_depth_texture":i=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=n.getExtension(o)}return e[o]=i,i}return{has:function(o){return t(o)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(o){let i=t(o);return i===null&&P2("THREE.WebGLRenderer: "+o+" extension not supported."),i}}}function ok(n,e,t,o){let i={},r=new WeakMap;function s(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let p in f.attributes)e.remove(f.attributes[p]);for(let p in f.morphAttributes){let g=f.morphAttributes[p];for(let m=0,A=g.length;m<A;m++)e.remove(g[m])}f.removeEventListener("dispose",s),delete i[f.id];let u=r.get(f);u&&(e.remove(u),r.delete(f)),o.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return i[f.id]===!0||(f.addEventListener("dispose",s),i[f.id]=!0,t.memory.geometries++),f}function c(d){let f=d.attributes;for(let p in f)e.update(f[p],n.ARRAY_BUFFER);let u=d.morphAttributes;for(let p in u){let g=u[p];for(let m=0,A=g.length;m<A;m++)e.update(g[m],n.ARRAY_BUFFER)}}function l(d){let f=[],u=d.index,p=d.attributes.position,g=0;if(u!==null){let v=u.array;g=u.version;for(let w=0,b=v.length;w<b;w+=3){let y=v[w+0],M=v[w+1],S=v[w+2];f.push(y,M,M,S,S,y)}}else if(p!==void 0){let v=p.array;g=p.version;for(let w=0,b=v.length/3-1;w<b;w+=3){let y=w+0,M=w+1,S=w+2;f.push(y,M,M,S,S,y)}}else return;let m=new(Bw(f)?K2:Zr)(f,1);m.version=g;let A=r.get(d);A&&e.remove(A),r.set(d,m)}function h(d){let f=r.get(d);if(f){let u=d.index;u!==null&&f.version<u.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function ik(n,e,t){let o;function i(f){o=f}let r,s;function a(f){r=f.type,s=f.bytesPerElement}function c(f,u){n.drawElements(o,u,r,f*s),t.update(u,o,1)}function l(f,u,p){p!==0&&(n.drawElementsInstanced(o,u,r,f*s,p),t.update(u,o,p))}function h(f,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(o,u,0,r,f,0,p);let m=0;for(let A=0;A<p;A++)m+=u[A];t.update(m,o,1)}function d(f,u,p,g){if(p===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let A=0;A<f.length;A++)l(f[A]/s,u[A],g[A]);else{m.multiDrawElementsInstancedWEBGL(o,u,0,r,f,0,g,0,p);let A=0;for(let v=0;v<p;v++)A+=u[v]*g[v];t.update(A,o,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function rk(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function o(r,s,a){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:o}}function sk(n,e,t){let o=new WeakMap,i=new zn;function r(s,a,c){let l=s.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=o.get(a);if(f===void 0||f.count!==d){let x=function(){S.dispose(),o.delete(a),a.removeEventListener("dispose",x)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],A=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],w=0;u===!0&&(w=1),p===!0&&(w=2),g===!0&&(w=3);let b=a.attributes.position.count*w,y=1;b>e.maxTextureSize&&(y=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let M=new Float32Array(b*y*4*d),S=new xl(M,b,y,d);S.type=Yr,S.needsUpdate=!0;let _=w*4;for(let C=0;C<d;C++){let D=m[C],P=A[C],T=v[C],E=b*y*4*C;for(let B=0;B<D.count;B++){let z=B*_;u===!0&&(i.fromBufferAttribute(D,B),M[E+z+0]=i.x,M[E+z+1]=i.y,M[E+z+2]=i.z,M[E+z+3]=0),p===!0&&(i.fromBufferAttribute(P,B),M[E+z+4]=i.x,M[E+z+5]=i.y,M[E+z+6]=i.z,M[E+z+7]=0),g===!0&&(i.fromBufferAttribute(T,B),M[E+z+8]=i.x,M[E+z+9]=i.y,M[E+z+10]=i.z,M[E+z+11]=T.itemSize===4?i.w:1)}}f={count:d,texture:S,size:new qe(b,y)},o.set(a,f),a.addEventListener("dispose",x)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let u=0;for(let g=0;g<l.length;g++)u+=l[g];let p=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function ak(n,e,t,o){let i=new WeakMap;function r(c){let l=o.render.frame,h=c.geometry,d=e.get(c,h);if(i.get(d)!==l&&(e.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return d}function s(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:s}}var Lc=class extends Oo{constructor(e,t,o,i,r,s,a,c,l,h=G1){if(h!==G1&&h!==j1)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");o===void 0&&h===G1&&(o=As),o===void 0&&h===j1&&(o=W1),super(null,i,r,s,a,c,h,o,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:li,this.minFilter=c!==void 0?c:li,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Nw=new Oo,zv=new Lc(1,1),Fw=new xl,Uw=new J2,Hw=new q1,Iv=[],Nv=[],Fv=new Float32Array(16),Uv=new Float32Array(9),Hv=new Float32Array(4);function U0(n,e,t){let o=n[0];if(o<=0||o>0)return n;let i=e*t,r=Iv[i];if(r===void 0&&(r=new Float32Array(i),Iv[i]=r),e!==0){o.toArray(r,0);for(let s=1,a=0;s!==e;++s)a+=t,n[s].toArray(r,a)}return r}function yi(n,e){if(n.length!==e.length)return!1;for(let t=0,o=n.length;t<o;t++)if(n[t]!==e[t])return!1;return!0}function xi(n,e){for(let t=0,o=e.length;t<o;t++)n[t]=e[t]}function C5(n,e){let t=Nv[e];t===void 0&&(t=new Int32Array(e),Nv[e]=t);for(let o=0;o!==e;++o)t[o]=n.allocateTextureUnit();return t}function ck(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function lk(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yi(t,e))return;n.uniform2fv(this.addr,e),xi(t,e)}}function fk(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yi(t,e))return;n.uniform3fv(this.addr,e),xi(t,e)}}function uk(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yi(t,e))return;n.uniform4fv(this.addr,e),xi(t,e)}}function dk(n,e){let t=this.cache,o=e.elements;if(o===void 0){if(yi(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),xi(t,e)}else{if(yi(t,o))return;Hv.set(o),n.uniformMatrix2fv(this.addr,!1,Hv),xi(t,o)}}function hk(n,e){let t=this.cache,o=e.elements;if(o===void 0){if(yi(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),xi(t,e)}else{if(yi(t,o))return;Uv.set(o),n.uniformMatrix3fv(this.addr,!1,Uv),xi(t,o)}}function pk(n,e){let t=this.cache,o=e.elements;if(o===void 0){if(yi(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),xi(t,e)}else{if(yi(t,o))return;Fv.set(o),n.uniformMatrix4fv(this.addr,!1,Fv),xi(t,o)}}function mk(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function gk(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yi(t,e))return;n.uniform2iv(this.addr,e),xi(t,e)}}function Ak(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yi(t,e))return;n.uniform3iv(this.addr,e),xi(t,e)}}function vk(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yi(t,e))return;n.uniform4iv(this.addr,e),xi(t,e)}}function bk(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function wk(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yi(t,e))return;n.uniform2uiv(this.addr,e),xi(t,e)}}function yk(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yi(t,e))return;n.uniform3uiv(this.addr,e),xi(t,e)}}function xk(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yi(t,e))return;n.uniform4uiv(this.addr,e),xi(t,e)}}function Mk(n,e,t){let o=this.cache,i=t.allocateTextureUnit();o[0]!==i&&(n.uniform1i(this.addr,i),o[0]=i);let r;this.type===n.SAMPLER_2D_SHADOW?(zv.compareFunction=O8,r=zv):r=Nw,t.setTexture2D(e||r,i)}function Tk(n,e,t){let o=this.cache,i=t.allocateTextureUnit();o[0]!==i&&(n.uniform1i(this.addr,i),o[0]=i),t.setTexture3D(e||Uw,i)}function Sk(n,e,t){let o=this.cache,i=t.allocateTextureUnit();o[0]!==i&&(n.uniform1i(this.addr,i),o[0]=i),t.setTextureCube(e||Hw,i)}function Ck(n,e,t){let o=this.cache,i=t.allocateTextureUnit();o[0]!==i&&(n.uniform1i(this.addr,i),o[0]=i),t.setTexture2DArray(e||Fw,i)}function Dk(n){switch(n){case 5126:return ck;case 35664:return lk;case 35665:return fk;case 35666:return uk;case 35674:return dk;case 35675:return hk;case 35676:return pk;case 5124:case 35670:return mk;case 35667:case 35671:return gk;case 35668:case 35672:return Ak;case 35669:case 35673:return vk;case 5125:return bk;case 36294:return wk;case 36295:return yk;case 36296:return xk;case 35678:case 36198:case 36298:case 36306:case 35682:return Mk;case 35679:case 36299:case 36307:return Tk;case 35680:case 36300:case 36308:case 36293:return Sk;case 36289:case 36303:case 36311:case 36292:return Ck}}function Ek(n,e){n.uniform1fv(this.addr,e)}function _k(n,e){let t=U0(e,this.size,2);n.uniform2fv(this.addr,t)}function Pk(n,e){let t=U0(e,this.size,3);n.uniform3fv(this.addr,t)}function Bk(n,e){let t=U0(e,this.size,4);n.uniform4fv(this.addr,t)}function kk(n,e){let t=U0(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Lk(n,e){let t=U0(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Rk(n,e){let t=U0(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function zk(n,e){n.uniform1iv(this.addr,e)}function Ik(n,e){n.uniform2iv(this.addr,e)}function Nk(n,e){n.uniform3iv(this.addr,e)}function Fk(n,e){n.uniform4iv(this.addr,e)}function Uk(n,e){n.uniform1uiv(this.addr,e)}function Hk(n,e){n.uniform2uiv(this.addr,e)}function Ok(n,e){n.uniform3uiv(this.addr,e)}function Xk(n,e){n.uniform4uiv(this.addr,e)}function Gk(n,e,t){let o=this.cache,i=e.length,r=C5(t,i);yi(o,r)||(n.uniform1iv(this.addr,r),xi(o,r));for(let s=0;s!==i;++s)t.setTexture2D(e[s]||Nw,r[s])}function Vk(n,e,t){let o=this.cache,i=e.length,r=C5(t,i);yi(o,r)||(n.uniform1iv(this.addr,r),xi(o,r));for(let s=0;s!==i;++s)t.setTexture3D(e[s]||Uw,r[s])}function Qk(n,e,t){let o=this.cache,i=e.length,r=C5(t,i);yi(o,r)||(n.uniform1iv(this.addr,r),xi(o,r));for(let s=0;s!==i;++s)t.setTextureCube(e[s]||Hw,r[s])}function Wk(n,e,t){let o=this.cache,i=e.length,r=C5(t,i);yi(o,r)||(n.uniform1iv(this.addr,r),xi(o,r));for(let s=0;s!==i;++s)t.setTexture2DArray(e[s]||Fw,r[s])}function jk(n){switch(n){case 5126:return Ek;case 35664:return _k;case 35665:return Pk;case 35666:return Bk;case 35674:return kk;case 35675:return Lk;case 35676:return Rk;case 5124:case 35670:return zk;case 35667:case 35671:return Ik;case 35668:case 35672:return Nk;case 35669:case 35673:return Fk;case 5125:return Uk;case 36294:return Hk;case 36295:return Ok;case 36296:return Xk;case 35678:case 36198:case 36298:case 36306:case 35682:return Gk;case 35679:case 36299:case 36307:return Vk;case 35680:case 36300:case 36308:case 36293:return Qk;case 36289:case 36303:case 36311:case 36292:return Wk}}var x6=class{constructor(e,t,o){this.id=e,this.addr=o,this.cache=[],this.type=t.type,this.setValue=Dk(t.type)}},M6=class{constructor(e,t,o){this.id=e,this.addr=o,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jk(t.type)}},T6=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,o){let i=this.seq;for(let r=0,s=i.length;r!==s;++r){let a=i[r];a.setValue(e,t[a.id],o)}}},Wg=/(\w+)(\])?(\[|\.)?/g;function Ov(n,e){n.seq.push(e),n.map[e.id]=e}function qk(n,e,t){let o=n.name,i=o.length;for(Wg.lastIndex=0;;){let r=Wg.exec(o),s=Wg.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&s+2===i){Ov(t,l===void 0?new x6(a,n,e):new M6(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new T6(a),Ov(t,d)),t=d}}}var S0=class{constructor(e,t){this.seq=[],this.map={};let o=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<o;++i){let r=e.getActiveUniform(t,i),s=e.getUniformLocation(t,r.name);qk(r,s,this)}}setValue(e,t,o,i){let r=this.map[t];r!==void 0&&r.setValue(e,o,i)}setOptional(e,t,o){let i=t[o];i!==void 0&&this.setValue(e,o,i)}static upload(e,t,o,i){for(let r=0,s=t.length;r!==s;++r){let a=t[r],c=o[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let o=[];for(let i=0,r=e.length;i!==r;++i){let s=e[i];s.id in t&&o.push(s)}return o}};function Xv(n,e,t){let o=n.createShader(e);return n.shaderSource(o,t),n.compileShader(o),o}var Yk=37297,Zk=0;function Jk(n,e){let t=n.split(`
`),o=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let s=i;s<r;s++){let a=s+1;o.push(`${a===e?">":" "} ${a}: ${t[s]}`)}return o.join(`
`)}var Gv=new sn;function Kk(n){Cn._getMatrix(Gv,Cn.workingColorSpace,n);let e=`mat3( ${Gv.elements.map(t=>t.toFixed(4))} )`;switch(Cn.getTransfer(n)){case yd:return[e,"LinearTransferOETF"];case Jn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Vv(n,e,t){let o=n.getShaderParameter(e,n.COMPILE_STATUS),i=n.getShaderInfoLog(e).trim();if(o&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let s=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Jk(n.getShaderSource(e),s)}else return i}function $k(n,e){let t=Kk(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function eL(n,e){let t;switch(e){case aw:t="Linear";break;case cw:t="Reinhard";break;case lw:t="Cineon";break;case fw:t="ACESFilmic";break;case dw:t="AgX";break;case hw:t="Neutral";break;case uw:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var xp=new Y;function tL(){Cn.getLuminanceCoefficients(xp);let n=xp.x.toFixed(4),e=xp.y.toFixed(4),t=xp.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nL(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(k2).join(`
`)}function oL(n){let e=[];for(let t in n){let o=n[t];o!==!1&&e.push("#define "+t+" "+o)}return e.join(`
`)}function iL(n,e){let t={},o=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let i=0;i<o;i++){let r=n.getActiveAttrib(e,i),s=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[s]={type:r.type,location:n.getAttribLocation(e,s),locationSize:a}}return t}function k2(n){return n!==""}function Qv(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wv(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var rL=/^[ \t]*#include +<([\w\d./]+)>/gm;function S6(n){return n.replace(rL,aL)}var sL=new Map;function aL(n,e){let t=nn[e];if(t===void 0){let o=sL.get(e);if(o!==void 0)t=nn[o],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,o);else throw new Error("Can not resolve #include <"+e+">")}return S6(t)}var cL=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jv(n){return n.replace(cL,lL)}function lL(n,e,t,o){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=o.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function qv(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function fL(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===vd?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===A5?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Na&&(e="SHADOWMAP_TYPE_VSM"),e}function uL(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Bc:case yl:e="ENVMAP_TYPE_CUBE";break;case N0:e="ENVMAP_TYPE_CUBE_UV";break}return e}function dL(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case yl:e="ENVMAP_MODE_REFRACTION";break}return e}function hL(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case bd:e="ENVMAP_BLENDING_MULTIPLY";break;case rw:e="ENVMAP_BLENDING_MIX";break;case sw:e="ENVMAP_BLENDING_ADD";break}return e}function pL(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,o=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:o,maxMip:t}}function mL(n,e,t,o){let i=n.getContext(),r=t.defines,s=t.vertexShader,a=t.fragmentShader,c=fL(t),l=uL(t),h=dL(t),d=hL(t),f=pL(t),u=nL(t),p=oL(r),g=i.createProgram(),m,A,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(k2).join(`
`),m.length>0&&(m+=`
`),A=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(k2).join(`
`),A.length>0&&(A+=`
`)):(m=[qv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(k2).join(`
`),A=[qv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ec?"#define TONE_MAPPING":"",t.toneMapping!==Ec?nn.tonemapping_pars_fragment:"",t.toneMapping!==Ec?eL("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nn.colorspace_pars_fragment,$k("linearToOutputTexel",t.outputColorSpace),tL(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(k2).join(`
`)),s=S6(s),s=Qv(s,t),s=Wv(s,t),a=S6(a),a=Qv(a,t),a=Wv(a,t),s=jv(s),a=jv(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,A=["#define varying in",t.glslVersion===h6?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===h6?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+A);let w=v+m+s,b=v+A+a,y=Xv(i,i.VERTEX_SHADER,w),M=Xv(i,i.FRAGMENT_SHADER,b);i.attachShader(g,y),i.attachShader(g,M),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function S(D){if(n.debug.checkShaderErrors){let P=i.getProgramInfoLog(g).trim(),T=i.getShaderInfoLog(y).trim(),E=i.getShaderInfoLog(M).trim(),B=!0,z=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(i,g,y,M);else{let R=Vv(i,y,"vertex"),k=Vv(i,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+P+`
`+R+`
`+k)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(T===""||E==="")&&(z=!1);z&&(D.diagnostics={runnable:B,programLog:P,vertexShader:{log:T,prefix:m},fragmentShader:{log:E,prefix:A}})}i.deleteShader(y),i.deleteShader(M),_=new S0(i,g),x=iL(i,g)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let x;this.getAttributes=function(){return x===void 0&&S(this),x};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(g,Yk)),C},this.destroy=function(){o.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zk++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=M,this}var gL=0,C6=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,o=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(o),s=this._getShaderCacheForMaterial(e);return s.has(i)===!1&&(s.add(i),i.usedTimes++),s.has(r)===!1&&(s.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let o of t)o.usedTimes--,o.usedTimes===0&&this.shaderCache.delete(o.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,o=t.get(e);return o===void 0&&(o=new Set,t.set(e,o)),o}_getShaderStage(e){let t=this.shaderCache,o=t.get(e);return o===void 0&&(o=new D6(e),t.set(e,o)),o}},D6=class{constructor(e){this.id=gL++,this.code=e,this.usedTimes=0}};function AL(n,e,t,o,i,r,s){let a=new E0,c=new C6,l=new Set,h=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,u=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,C,D,P,T){let E=P.fog,B=T.geometry,z=x.isMeshStandardMaterial?P.environment:null,R=(x.isMeshStandardMaterial?t:e).get(x.envMap||z),k=R&&R.mapping===N0?R.image.height:null,I=p[x.type];x.precision!==null&&(u=i.getMaxPrecision(x.precision),u!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",u,"instead."));let L=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,F=L!==void 0?L.length:0,N=0;B.morphAttributes.position!==void 0&&(N=1),B.morphAttributes.normal!==void 0&&(N=2),B.morphAttributes.color!==void 0&&(N=3);let O,U,X,H;if(I){let et=Sr[I];O=et.vertexShader,U=et.fragmentShader}else O=x.vertexShader,U=x.fragmentShader,c.update(x),X=c.getVertexShaderID(x),H=c.getFragmentShaderID(x);let Q=n.getRenderTarget(),j=n.state.buffers.depth.getReversed(),Z=T.isInstancedMesh===!0,G=T.isBatchedMesh===!0,q=!!x.map,J=!!x.matcap,W=!!R,V=!!x.aoMap,ne=!!x.lightMap,oe=!!x.bumpMap,ue=!!x.normalMap,le=!!x.displacementMap,Ae=!!x.emissiveMap,ve=!!x.metalnessMap,ee=!!x.roughnessMap,$=x.anisotropy>0,me=x.clearcoat>0,de=x.dispersion>0,Se=x.iridescence>0,ze=x.sheen>0,tt=x.transmission>0,je=$&&!!x.anisotropyMap,nt=me&&!!x.clearcoatMap,at=me&&!!x.clearcoatNormalMap,Je=me&&!!x.clearcoatRoughnessMap,ct=Se&&!!x.iridescenceMap,Be=Se&&!!x.iridescenceThicknessMap,Le=ze&&!!x.sheenColorMap,Ve=ze&&!!x.sheenRoughnessMap,ce=!!x.specularMap,re=!!x.specularColorMap,pe=!!x.specularIntensityMap,K=tt&&!!x.transmissionMap,be=tt&&!!x.thicknessMap,te=!!x.gradientMap,fe=!!x.alphaMap,se=x.alphaTest>0,ae=!!x.alphaHash,ye=!!x.extensions,Te=Ec;x.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Te=n.toneMapping);let He={shaderID:I,shaderType:x.type,shaderName:x.name,vertexShader:O,fragmentShader:U,defines:x.defines,customVertexShaderID:X,customFragmentShaderID:H,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:u,batching:G,batchingColor:G&&T._colorsTexture!==null,instancing:Z,instancingColor:Z&&T.instanceColor!==null,instancingMorph:Z&&T.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Oc,alphaToCoverage:!!x.alphaToCoverage,map:q,matcap:J,envMap:W,envMapMode:W&&R.mapping,envMapCubeUVHeight:k,aoMap:V,lightMap:ne,bumpMap:oe,normalMap:ue,displacementMap:f&&le,emissiveMap:Ae,normalMapObjectSpace:ue&&x.normalMapType===Mw,normalMapTangentSpace:ue&&x.normalMapType===_l,metalnessMap:ve,roughnessMap:ee,anisotropy:$,anisotropyMap:je,clearcoat:me,clearcoatMap:nt,clearcoatNormalMap:at,clearcoatRoughnessMap:Je,dispersion:de,iridescence:Se,iridescenceMap:ct,iridescenceThicknessMap:Be,sheen:ze,sheenColorMap:Le,sheenRoughnessMap:Ve,specularMap:ce,specularColorMap:re,specularIntensityMap:pe,transmission:tt,transmissionMap:K,thicknessMap:be,gradientMap:te,opaque:x.transparent===!1&&x.blending===Er&&x.alphaToCoverage===!1,alphaMap:fe,alphaTest:se,alphaHash:ae,combine:x.combine,mapUv:q&&g(x.map.channel),aoMapUv:V&&g(x.aoMap.channel),lightMapUv:ne&&g(x.lightMap.channel),bumpMapUv:oe&&g(x.bumpMap.channel),normalMapUv:ue&&g(x.normalMap.channel),displacementMapUv:le&&g(x.displacementMap.channel),emissiveMapUv:Ae&&g(x.emissiveMap.channel),metalnessMapUv:ve&&g(x.metalnessMap.channel),roughnessMapUv:ee&&g(x.roughnessMap.channel),anisotropyMapUv:je&&g(x.anisotropyMap.channel),clearcoatMapUv:nt&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:at&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Je&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:ct&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&g(x.sheenRoughnessMap.channel),specularMapUv:ce&&g(x.specularMap.channel),specularColorMapUv:re&&g(x.specularColorMap.channel),specularIntensityMapUv:pe&&g(x.specularIntensityMap.channel),transmissionMapUv:K&&g(x.transmissionMap.channel),thicknessMapUv:be&&g(x.thicknessMap.channel),alphaMapUv:fe&&g(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ue||$),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!B.attributes.uv&&(q||fe),fog:!!E,useFog:x.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:j,skinning:T.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:N,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Te,decodeVideoTexture:q&&x.map.isVideoTexture===!0&&Cn.getTransfer(x.map.colorSpace)===Jn,decodeVideoTextureEmissive:Ae&&x.emissiveMap.isVideoTexture===!0&&Cn.getTransfer(x.emissiveMap.colorSpace)===Jn,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===st,flipSided:x.side===or,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ye&&x.extensions.clipCullDistance===!0&&o.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&x.extensions.multiDraw===!0||G)&&o.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:o.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function A(x){let C=[];if(x.shaderID?C.push(x.shaderID):(C.push(x.customVertexShaderID),C.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)C.push(D),C.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(v(C,x),w(C,x),C.push(n.outputColorSpace)),C.push(x.customProgramCacheKey),C.join()}function v(x,C){x.push(C.precision),x.push(C.outputColorSpace),x.push(C.envMapMode),x.push(C.envMapCubeUVHeight),x.push(C.mapUv),x.push(C.alphaMapUv),x.push(C.lightMapUv),x.push(C.aoMapUv),x.push(C.bumpMapUv),x.push(C.normalMapUv),x.push(C.displacementMapUv),x.push(C.emissiveMapUv),x.push(C.metalnessMapUv),x.push(C.roughnessMapUv),x.push(C.anisotropyMapUv),x.push(C.clearcoatMapUv),x.push(C.clearcoatNormalMapUv),x.push(C.clearcoatRoughnessMapUv),x.push(C.iridescenceMapUv),x.push(C.iridescenceThicknessMapUv),x.push(C.sheenColorMapUv),x.push(C.sheenRoughnessMapUv),x.push(C.specularMapUv),x.push(C.specularColorMapUv),x.push(C.specularIntensityMapUv),x.push(C.transmissionMapUv),x.push(C.thicknessMapUv),x.push(C.combine),x.push(C.fogExp2),x.push(C.sizeAttenuation),x.push(C.morphTargetsCount),x.push(C.morphAttributeCount),x.push(C.numDirLights),x.push(C.numPointLights),x.push(C.numSpotLights),x.push(C.numSpotLightMaps),x.push(C.numHemiLights),x.push(C.numRectAreaLights),x.push(C.numDirLightShadows),x.push(C.numPointLightShadows),x.push(C.numSpotLightShadows),x.push(C.numSpotLightShadowsWithMaps),x.push(C.numLightProbes),x.push(C.shadowMapType),x.push(C.toneMapping),x.push(C.numClippingPlanes),x.push(C.numClipIntersection),x.push(C.depthPacking)}function w(x,C){a.disableAll(),C.supportsVertexTextures&&a.enable(0),C.instancing&&a.enable(1),C.instancingColor&&a.enable(2),C.instancingMorph&&a.enable(3),C.matcap&&a.enable(4),C.envMap&&a.enable(5),C.normalMapObjectSpace&&a.enable(6),C.normalMapTangentSpace&&a.enable(7),C.clearcoat&&a.enable(8),C.iridescence&&a.enable(9),C.alphaTest&&a.enable(10),C.vertexColors&&a.enable(11),C.vertexAlphas&&a.enable(12),C.vertexUv1s&&a.enable(13),C.vertexUv2s&&a.enable(14),C.vertexUv3s&&a.enable(15),C.vertexTangents&&a.enable(16),C.anisotropy&&a.enable(17),C.alphaHash&&a.enable(18),C.batching&&a.enable(19),C.dispersion&&a.enable(20),C.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),C.fog&&a.enable(0),C.useFog&&a.enable(1),C.flatShading&&a.enable(2),C.logarithmicDepthBuffer&&a.enable(3),C.reverseDepthBuffer&&a.enable(4),C.skinning&&a.enable(5),C.morphTargets&&a.enable(6),C.morphNormals&&a.enable(7),C.morphColors&&a.enable(8),C.premultipliedAlpha&&a.enable(9),C.shadowMapEnabled&&a.enable(10),C.doubleSided&&a.enable(11),C.flipSided&&a.enable(12),C.useDepthPacking&&a.enable(13),C.dithering&&a.enable(14),C.transmission&&a.enable(15),C.sheen&&a.enable(16),C.opaque&&a.enable(17),C.pointsUvs&&a.enable(18),C.decodeVideoTexture&&a.enable(19),C.decodeVideoTextureEmissive&&a.enable(20),C.alphaToCoverage&&a.enable(21),x.push(a.mask)}function b(x){let C=p[x.type],D;if(C){let P=Sr[C];D=zw.clone(P.uniforms)}else D=x.uniforms;return D}function y(x,C){let D;for(let P=0,T=h.length;P<T;P++){let E=h[P];if(E.cacheKey===C){D=E,++D.usedTimes;break}}return D===void 0&&(D=new mL(n,C,x,r),h.push(D)),D}function M(x){if(--x.usedTimes===0){let C=h.indexOf(x);h[C]=h[h.length-1],h.pop(),x.destroy()}}function S(x){c.remove(x)}function _(){c.dispose()}return{getParameters:m,getProgramCacheKey:A,getUniforms:b,acquireProgram:y,releaseProgram:M,releaseShaderCache:S,programs:h,dispose:_}}function vL(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let a=n.get(s);return a===void 0&&(a={},n.set(s,a)),a}function o(s){n.delete(s)}function i(s,a,c){n.get(s)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:o,update:i,dispose:r}}function bL(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Yv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Zv(){let n=[],e=0,t=[],o=[],i=[];function r(){e=0,t.length=0,o.length=0,i.length=0}function s(d,f,u,p,g,m){let A=n[e];return A===void 0?(A={id:d.id,object:d,geometry:f,material:u,groupOrder:p,renderOrder:d.renderOrder,z:g,group:m},n[e]=A):(A.id=d.id,A.object=d,A.geometry=f,A.material=u,A.groupOrder=p,A.renderOrder=d.renderOrder,A.z=g,A.group=m),e++,A}function a(d,f,u,p,g,m){let A=s(d,f,u,p,g,m);u.transmission>0?o.push(A):u.transparent===!0?i.push(A):t.push(A)}function c(d,f,u,p,g,m){let A=s(d,f,u,p,g,m);u.transmission>0?o.unshift(A):u.transparent===!0?i.unshift(A):t.unshift(A)}function l(d,f){t.length>1&&t.sort(d||bL),o.length>1&&o.sort(f||Yv),i.length>1&&i.sort(f||Yv)}function h(){for(let d=e,f=n.length;d<f;d++){let u=n[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:o,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function wL(){let n=new WeakMap;function e(o,i){let r=n.get(o),s;return r===void 0?(s=new Zv,n.set(o,[s])):i>=r.length?(s=new Zv,r.push(s)):s=r[i],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function yL(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Y,color:new ge};break;case"SpotLight":t={position:new Y,direction:new Y,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":t={color:new ge,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return n[e.id]=t,t}}}function xL(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var ML=0;function TL(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function SL(n){let e=new yL,t=xL(),o={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)o.probe.push(new Y);let i=new Y,r=new Et,s=new Et;function a(l){let h=0,d=0,f=0;for(let x=0;x<9;x++)o.probe[x].set(0,0,0);let u=0,p=0,g=0,m=0,A=0,v=0,w=0,b=0,y=0,M=0,S=0;l.sort(TL);for(let x=0,C=l.length;x<C;x++){let D=l[x],P=D.color,T=D.intensity,E=D.distance,B=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=P.r*T,d+=P.g*T,f+=P.b*T;else if(D.isLightProbe){for(let z=0;z<9;z++)o.probe[z].addScaledVector(D.sh.coefficients[z],T);S++}else if(D.isDirectionalLight){let z=e.get(D);if(z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let R=D.shadow,k=t.get(D);k.shadowIntensity=R.intensity,k.shadowBias=R.bias,k.shadowNormalBias=R.normalBias,k.shadowRadius=R.radius,k.shadowMapSize=R.mapSize,o.directionalShadow[u]=k,o.directionalShadowMap[u]=B,o.directionalShadowMatrix[u]=D.shadow.matrix,v++}o.directional[u]=z,u++}else if(D.isSpotLight){let z=e.get(D);z.position.setFromMatrixPosition(D.matrixWorld),z.color.copy(P).multiplyScalar(T),z.distance=E,z.coneCos=Math.cos(D.angle),z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),z.decay=D.decay,o.spot[g]=z;let R=D.shadow;if(D.map&&(o.spotLightMap[y]=D.map,y++,R.updateMatrices(D),D.castShadow&&M++),o.spotLightMatrix[g]=R.matrix,D.castShadow){let k=t.get(D);k.shadowIntensity=R.intensity,k.shadowBias=R.bias,k.shadowNormalBias=R.normalBias,k.shadowRadius=R.radius,k.shadowMapSize=R.mapSize,o.spotShadow[g]=k,o.spotShadowMap[g]=B,b++}g++}else if(D.isRectAreaLight){let z=e.get(D);z.color.copy(P).multiplyScalar(T),z.halfWidth.set(D.width*.5,0,0),z.halfHeight.set(0,D.height*.5,0),o.rectArea[m]=z,m++}else if(D.isPointLight){let z=e.get(D);if(z.color.copy(D.color).multiplyScalar(D.intensity),z.distance=D.distance,z.decay=D.decay,D.castShadow){let R=D.shadow,k=t.get(D);k.shadowIntensity=R.intensity,k.shadowBias=R.bias,k.shadowNormalBias=R.normalBias,k.shadowRadius=R.radius,k.shadowMapSize=R.mapSize,k.shadowCameraNear=R.camera.near,k.shadowCameraFar=R.camera.far,o.pointShadow[p]=k,o.pointShadowMap[p]=B,o.pointShadowMatrix[p]=D.shadow.matrix,w++}o.point[p]=z,p++}else if(D.isHemisphereLight){let z=e.get(D);z.skyColor.copy(D.color).multiplyScalar(T),z.groundColor.copy(D.groundColor).multiplyScalar(T),o.hemi[A]=z,A++}}m>0&&(n.has("OES_texture_float_linear")===!0?(o.rectAreaLTC1=bt.LTC_FLOAT_1,o.rectAreaLTC2=bt.LTC_FLOAT_2):(o.rectAreaLTC1=bt.LTC_HALF_1,o.rectAreaLTC2=bt.LTC_HALF_2)),o.ambient[0]=h,o.ambient[1]=d,o.ambient[2]=f;let _=o.hash;(_.directionalLength!==u||_.pointLength!==p||_.spotLength!==g||_.rectAreaLength!==m||_.hemiLength!==A||_.numDirectionalShadows!==v||_.numPointShadows!==w||_.numSpotShadows!==b||_.numSpotMaps!==y||_.numLightProbes!==S)&&(o.directional.length=u,o.spot.length=g,o.rectArea.length=m,o.point.length=p,o.hemi.length=A,o.directionalShadow.length=v,o.directionalShadowMap.length=v,o.pointShadow.length=w,o.pointShadowMap.length=w,o.spotShadow.length=b,o.spotShadowMap.length=b,o.directionalShadowMatrix.length=v,o.pointShadowMatrix.length=w,o.spotLightMatrix.length=b+y-M,o.spotLightMap.length=y,o.numSpotLightShadowsWithMaps=M,o.numLightProbes=S,_.directionalLength=u,_.pointLength=p,_.spotLength=g,_.rectAreaLength=m,_.hemiLength=A,_.numDirectionalShadows=v,_.numPointShadows=w,_.numSpotShadows=b,_.numSpotMaps=y,_.numLightProbes=S,o.version=ML++)}function c(l,h){let d=0,f=0,u=0,p=0,g=0,m=h.matrixWorldInverse;for(let A=0,v=l.length;A<v;A++){let w=l[A];if(w.isDirectionalLight){let b=o.directional[d];b.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),d++}else if(w.isSpotLight){let b=o.spot[u];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),u++}else if(w.isRectAreaLight){let b=o.rectArea[p];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),s.identity(),r.copy(w.matrixWorld),r.premultiply(m),s.extractRotation(r),b.halfWidth.set(w.width*.5,0,0),b.halfHeight.set(0,w.height*.5,0),b.halfWidth.applyMatrix4(s),b.halfHeight.applyMatrix4(s),p++}else if(w.isPointLight){let b=o.point[f];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),f++}else if(w.isHemisphereLight){let b=o.hemi[g];b.direction.setFromMatrixPosition(w.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:o}}function Jv(n){let e=new SL(n),t=[],o=[];function i(h){l.camera=h,t.length=0,o.length=0}function r(h){t.push(h)}function s(h){o.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:o,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:s}}function CL(n){let e=new WeakMap;function t(i,r=0){let s=e.get(i),a;return s===void 0?(a=new Jv(n),e.set(i,[a])):r>=s.length?(a=new Jv(n),s.push(a)):a=s[r],a}function o(){e=new WeakMap}return{get:t,dispose:o}}var ed=class extends Oi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=yw,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},td=class extends Oi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},DL=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,EL=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function _L(n,e,t){let o=new Y1,i=new qe,r=new qe,s=new zn,a=new ed({depthPacking:xw}),c=new td,l={},h=t.maxTextureSize,d={[Pc]:or,[or]:Pc,[st]:st},f=new Jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:DL,fragmentShader:EL}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let p=new Ge;p.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Me(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vd;let A=this.type;this.render=function(M,S,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let x=n.getRenderTarget(),C=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Dc),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let T=A!==Na&&this.type===Na,E=A===Na&&this.type!==Na;for(let B=0,z=M.length;B<z;B++){let R=M[B],k=R.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",R,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let I=k.getFrameExtents();if(i.multiply(I),r.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/I.x),i.x=r.x*I.x,k.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/I.y),i.y=r.y*I.y,k.mapSize.y=r.y)),k.map===null||T===!0||E===!0){let F=this.type!==Na?{minFilter:li,magFilter:li}:{};k.map!==null&&k.map.dispose(),k.map=new Hi(i.x,i.y,F),k.map.texture.name=R.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let L=k.getViewportCount();for(let F=0;F<L;F++){let N=k.getViewport(F);s.set(r.x*N.x,r.y*N.y,r.x*N.z,r.y*N.w),P.viewport(s),k.updateMatrices(R,F),o=k.getFrustum(),b(S,_,k.camera,R,this.type)}k.isPointLightShadow!==!0&&this.type===Na&&v(k,_),k.needsUpdate=!1}A=this.type,m.needsUpdate=!1,n.setRenderTarget(x,C,D)};function v(M,S){let _=e.update(g);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,u.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Hi(i.x,i.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(S,null,_,f,g,null),u.uniforms.shadow_pass.value=M.mapPass.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(S,null,_,u,g,null)}function w(M,S,_,x){let C=null,D=_.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)C=D;else if(C=_.isPointLight===!0?c:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let P=C.uuid,T=S.uuid,E=l[P];E===void 0&&(E={},l[P]=E);let B=E[T];B===void 0&&(B=C.clone(),E[T]=B,S.addEventListener("dispose",y)),C=B}if(C.visible=S.visible,C.wireframe=S.wireframe,x===Na?C.side=S.shadowSide!==null?S.shadowSide:S.side:C.side=S.shadowSide!==null?S.shadowSide:d[S.side],C.alphaMap=S.alphaMap,C.alphaTest=S.alphaTest,C.map=S.map,C.clipShadows=S.clipShadows,C.clippingPlanes=S.clippingPlanes,C.clipIntersection=S.clipIntersection,C.displacementMap=S.displacementMap,C.displacementScale=S.displacementScale,C.displacementBias=S.displacementBias,C.wireframeLinewidth=S.wireframeLinewidth,C.linewidth=S.linewidth,_.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let P=n.properties.get(C);P.light=_}return C}function b(M,S,_,x,C){if(M.visible===!1)return;if(M.layers.test(S.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&C===Na)&&(!M.frustumCulled||o.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,M.matrixWorld);let T=e.update(M),E=M.material;if(Array.isArray(E)){let B=T.groups;for(let z=0,R=B.length;z<R;z++){let k=B[z],I=E[k.materialIndex];if(I&&I.visible){let L=w(M,I,x,C);M.onBeforeShadow(n,M,S,_,T,L,k),n.renderBufferDirect(_,null,T,L,M,k),M.onAfterShadow(n,M,S,_,T,L,k)}}}else if(E.visible){let B=w(M,E,x,C);M.onBeforeShadow(n,M,S,_,T,B,null),n.renderBufferDirect(_,null,T,B,M,null),M.onAfterShadow(n,M,S,_,T,B,null)}}let P=M.children;for(let T=0,E=P.length;T<E;T++)b(P[T],S,_,x,C)}function y(M){M.target.removeEventListener("dispose",y);for(let _ in l){let x=l[_],C=M.target.uuid;C in x&&(x[C].dispose(),delete x[C])}}}var PL={[Yp]:Zp,[Jp]:e3,[Kp]:t3,[Q1]:$p,[Zp]:Yp,[e3]:Jp,[t3]:Kp,[$p]:Q1};function BL(n,e){function t(){let K=!1,be=new zn,te=null,fe=new zn(0,0,0,0);return{setMask:function(se){te!==se&&!K&&(n.colorMask(se,se,se,se),te=se)},setLocked:function(se){K=se},setClear:function(se,ae,ye,Te,He){He===!0&&(se*=Te,ae*=Te,ye*=Te),be.set(se,ae,ye,Te),fe.equals(be)===!1&&(n.clearColor(se,ae,ye,Te),fe.copy(be))},reset:function(){K=!1,te=null,fe.set(-1,0,0,0)}}}function o(){let K=!1,be=!1,te=null,fe=null,se=null;return{setReversed:function(ae){if(be!==ae){let ye=e.get("EXT_clip_control");be?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT);let Te=se;se=null,this.setClear(Te)}be=ae},getReversed:function(){return be},setTest:function(ae){ae?Q(n.DEPTH_TEST):j(n.DEPTH_TEST)},setMask:function(ae){te!==ae&&!K&&(n.depthMask(ae),te=ae)},setFunc:function(ae){if(be&&(ae=PL[ae]),fe!==ae){switch(ae){case Yp:n.depthFunc(n.NEVER);break;case Zp:n.depthFunc(n.ALWAYS);break;case Jp:n.depthFunc(n.LESS);break;case Q1:n.depthFunc(n.LEQUAL);break;case Kp:n.depthFunc(n.EQUAL);break;case $p:n.depthFunc(n.GEQUAL);break;case e3:n.depthFunc(n.GREATER);break;case t3:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}fe=ae}},setLocked:function(ae){K=ae},setClear:function(ae){se!==ae&&(be&&(ae=1-ae),n.clearDepth(ae),se=ae)},reset:function(){K=!1,te=null,fe=null,se=null,be=!1}}}function i(){let K=!1,be=null,te=null,fe=null,se=null,ae=null,ye=null,Te=null,He=null;return{setTest:function(et){K||(et?Q(n.STENCIL_TEST):j(n.STENCIL_TEST))},setMask:function(et){be!==et&&!K&&(n.stencilMask(et),be=et)},setFunc:function(et,Tt,Ie){(te!==et||fe!==Tt||se!==Ie)&&(n.stencilFunc(et,Tt,Ie),te=et,fe=Tt,se=Ie)},setOp:function(et,Tt,Ie){(ae!==et||ye!==Tt||Te!==Ie)&&(n.stencilOp(et,Tt,Ie),ae=et,ye=Tt,Te=Ie)},setLocked:function(et){K=et},setClear:function(et){He!==et&&(n.clearStencil(et),He=et)},reset:function(){K=!1,be=null,te=null,fe=null,se=null,ae=null,ye=null,Te=null,He=null}}}let r=new t,s=new o,a=new i,c=new WeakMap,l=new WeakMap,h={},d={},f=new WeakMap,u=[],p=null,g=!1,m=null,A=null,v=null,w=null,b=null,y=null,M=null,S=new ge(0,0,0),_=0,x=!1,C=null,D=null,P=null,T=null,E=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,R=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(R=parseFloat(/^WebGL (\d)/.exec(k)[1]),z=R>=1):k.indexOf("OpenGL ES")!==-1&&(R=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),z=R>=2);let I=null,L={},F=n.getParameter(n.SCISSOR_BOX),N=n.getParameter(n.VIEWPORT),O=new zn().fromArray(F),U=new zn().fromArray(N);function X(K,be,te,fe){let se=new Uint8Array(4),ae=n.createTexture();n.bindTexture(K,ae),n.texParameteri(K,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(K,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ye=0;ye<te;ye++)K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?n.texImage3D(be,0,n.RGBA,1,1,fe,0,n.RGBA,n.UNSIGNED_BYTE,se):n.texImage2D(be+ye,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,se);return ae}let H={};H[n.TEXTURE_2D]=X(n.TEXTURE_2D,n.TEXTURE_2D,1),H[n.TEXTURE_CUBE_MAP]=X(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[n.TEXTURE_2D_ARRAY]=X(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),H[n.TEXTURE_3D]=X(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),a.setClear(0),Q(n.DEPTH_TEST),s.setFunc(Q1),oe(!1),ue(c6),Q(n.CULL_FACE),V(Dc);function Q(K){h[K]!==!0&&(n.enable(K),h[K]=!0)}function j(K){h[K]!==!1&&(n.disable(K),h[K]=!1)}function Z(K,be){return d[K]!==be?(n.bindFramebuffer(K,be),d[K]=be,K===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=be),K===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=be),!0):!1}function G(K,be){let te=u,fe=!1;if(K){te=f.get(be),te===void 0&&(te=[],f.set(be,te));let se=K.textures;if(te.length!==se.length||te[0]!==n.COLOR_ATTACHMENT0){for(let ae=0,ye=se.length;ae<ye;ae++)te[ae]=n.COLOR_ATTACHMENT0+ae;te.length=se.length,fe=!0}}else te[0]!==n.BACK&&(te[0]=n.BACK,fe=!0);fe&&n.drawBuffers(te)}function q(K){return p!==K?(n.useProgram(K),p=K,!0):!1}let J={[Ua]:n.FUNC_ADD,[Vb]:n.FUNC_SUBTRACT,[Qb]:n.FUNC_REVERSE_SUBTRACT};J[Wb]=n.MIN,J[jb]=n.MAX;let W={[Ws]:n.ZERO,[I0]:n.ONE,[qb]:n.SRC_COLOR,[Ga]:n.SRC_ALPHA,[ew]:n.SRC_ALPHA_SATURATE,[Kb]:n.DST_COLOR,[Zb]:n.DST_ALPHA,[Yb]:n.ONE_MINUS_SRC_COLOR,[gs]:n.ONE_MINUS_SRC_ALPHA,[$b]:n.ONE_MINUS_DST_COLOR,[Jb]:n.ONE_MINUS_DST_ALPHA,[tw]:n.CONSTANT_COLOR,[nw]:n.ONE_MINUS_CONSTANT_COLOR,[ow]:n.CONSTANT_ALPHA,[iw]:n.ONE_MINUS_CONSTANT_ALPHA};function V(K,be,te,fe,se,ae,ye,Te,He,et){if(K===Dc){g===!0&&(j(n.BLEND),g=!1);return}if(g===!1&&(Q(n.BLEND),g=!0),K!==Ya){if(K!==m||et!==x){if((A!==Ua||b!==Ua)&&(n.blendEquation(n.FUNC_ADD),A=Ua,b=Ua),et)switch(K){case Er:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yo:n.blendFunc(n.ONE,n.ONE);break;case l6:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case f6:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}else switch(K){case Er:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yo:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case l6:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case f6:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}v=null,w=null,y=null,M=null,S.set(0,0,0),_=0,m=K,x=et}return}se=se||be,ae=ae||te,ye=ye||fe,(be!==A||se!==b)&&(n.blendEquationSeparate(J[be],J[se]),A=be,b=se),(te!==v||fe!==w||ae!==y||ye!==M)&&(n.blendFuncSeparate(W[te],W[fe],W[ae],W[ye]),v=te,w=fe,y=ae,M=ye),(Te.equals(S)===!1||He!==_)&&(n.blendColor(Te.r,Te.g,Te.b,He),S.copy(Te),_=He),m=K,x=!1}function ne(K,be){K.side===st?j(n.CULL_FACE):Q(n.CULL_FACE);let te=K.side===or;be&&(te=!te),oe(te),K.blending===Er&&K.transparent===!1?V(Dc):V(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),s.setFunc(K.depthFunc),s.setTest(K.depthTest),s.setMask(K.depthWrite),r.setMask(K.colorWrite);let fe=K.stencilWrite;a.setTest(fe),fe&&(a.setMask(K.stencilWriteMask),a.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),a.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),Ae(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):j(n.SAMPLE_ALPHA_TO_COVERAGE)}function oe(K){C!==K&&(K?n.frontFace(n.CW):n.frontFace(n.CCW),C=K)}function ue(K){K!==Xb?(Q(n.CULL_FACE),K!==D&&(K===c6?n.cullFace(n.BACK):K===Gb?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):j(n.CULL_FACE),D=K}function le(K){K!==P&&(z&&n.lineWidth(K),P=K)}function Ae(K,be,te){K?(Q(n.POLYGON_OFFSET_FILL),(T!==be||E!==te)&&(n.polygonOffset(be,te),T=be,E=te)):j(n.POLYGON_OFFSET_FILL)}function ve(K){K?Q(n.SCISSOR_TEST):j(n.SCISSOR_TEST)}function ee(K){K===void 0&&(K=n.TEXTURE0+B-1),I!==K&&(n.activeTexture(K),I=K)}function $(K,be,te){te===void 0&&(I===null?te=n.TEXTURE0+B-1:te=I);let fe=L[te];fe===void 0&&(fe={type:void 0,texture:void 0},L[te]=fe),(fe.type!==K||fe.texture!==be)&&(I!==te&&(n.activeTexture(te),I=te),n.bindTexture(K,be||H[K]),fe.type=K,fe.texture=be)}function me(){let K=L[I];K!==void 0&&K.type!==void 0&&(n.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function de(){try{n.compressedTexImage2D.apply(n,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Se(){try{n.compressedTexImage3D.apply(n,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ze(){try{n.texSubImage2D.apply(n,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function tt(){try{n.texSubImage3D.apply(n,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function je(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function nt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function at(){try{n.texStorage2D.apply(n,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Je(){try{n.texStorage3D.apply(n,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ct(){try{n.texImage2D.apply(n,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Be(){try{n.texImage3D.apply(n,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Le(K){O.equals(K)===!1&&(n.scissor(K.x,K.y,K.z,K.w),O.copy(K))}function Ve(K){U.equals(K)===!1&&(n.viewport(K.x,K.y,K.z,K.w),U.copy(K))}function ce(K,be){let te=l.get(be);te===void 0&&(te=new WeakMap,l.set(be,te));let fe=te.get(K);fe===void 0&&(fe=n.getUniformBlockIndex(be,K.name),te.set(K,fe))}function re(K,be){let fe=l.get(be).get(K);c.get(be)!==fe&&(n.uniformBlockBinding(be,fe,K.__bindingPointIndex),c.set(be,fe))}function pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},I=null,L={},d={},f=new WeakMap,u=[],p=null,g=!1,m=null,A=null,v=null,w=null,b=null,y=null,M=null,S=new ge(0,0,0),_=0,x=!1,C=null,D=null,P=null,T=null,E=null,O.set(0,0,n.canvas.width,n.canvas.height),U.set(0,0,n.canvas.width,n.canvas.height),r.reset(),s.reset(),a.reset()}return{buffers:{color:r,depth:s,stencil:a},enable:Q,disable:j,bindFramebuffer:Z,drawBuffers:G,useProgram:q,setBlending:V,setMaterial:ne,setFlipSided:oe,setCullFace:ue,setLineWidth:le,setPolygonOffset:Ae,setScissorTest:ve,activeTexture:ee,bindTexture:$,unbindTexture:me,compressedTexImage2D:de,compressedTexImage3D:Se,texImage2D:ct,texImage3D:Be,updateUBOMapping:ce,uniformBlockBinding:re,texStorage2D:at,texStorage3D:Je,texSubImage2D:ze,texSubImage3D:tt,compressedTexSubImage2D:je,compressedTexSubImage3D:nt,scissor:Le,viewport:Ve,reset:pe}}function kL(n,e){let t=n.image&&n.image.width?n.image.width/n.image.height:1;return t>e?(n.repeat.x=1,n.repeat.y=t/e,n.offset.x=0,n.offset.y=(1-n.repeat.y)/2):(n.repeat.x=e/t,n.repeat.y=1,n.offset.x=(1-n.repeat.x)/2,n.offset.y=0),n}function LL(n,e){let t=n.image&&n.image.width?n.image.width/n.image.height:1;return t>e?(n.repeat.x=e/t,n.repeat.y=1,n.offset.x=(1-n.repeat.x)/2,n.offset.y=0):(n.repeat.x=1,n.repeat.y=t/e,n.offset.x=0,n.offset.y=(1-n.repeat.y)/2),n}function RL(n){return n.repeat.x=1,n.repeat.y=1,n.offset.x=0,n.offset.y=0,n}function E6(n,e,t,o){let i=zL(o);switch(t){case R8:return n*e;case I8:return n*e;case N8:return n*e*2;case x5:return n*e/i.components*i.byteLength;case wd:return n*e/i.components*i.byteLength;case F8:return n*e*2/i.components*i.byteLength;case M5:return n*e*2/i.components*i.byteLength;case z8:return n*e*3/i.components*i.byteLength;case Dr:return n*e*4/i.components*i.byteLength;case T5:return n*e*4/i.components*i.byteLength;case R2:case z2:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case I2:case N2:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case o3:case r3:return Math.max(n,16)*Math.max(e,8)/4;case n3:case i3:return Math.max(n,8)*Math.max(e,8)/2;case s3:case a3:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case c3:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case l3:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case f3:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case u3:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case d3:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case h3:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case p3:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case m3:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case g3:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case A3:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case v3:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case b3:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case w3:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case y3:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case x3:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case F2:case M3:case T3:return Math.ceil(n/4)*Math.ceil(e/4)*16;case U8:case S3:return Math.ceil(n/4)*Math.ceil(e/4)*8;case C3:case D3:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zL(n){switch(n){case Va:case B8:return{byteLength:1,components:1};case C0:case k8:case F0:return{byteLength:2,components:1};case w5:case y5:return{byteLength:2,components:4};case As:case b5:case Yr:return{byteLength:4,components:1};case L8:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}var IL={contain:kL,cover:LL,fill:RL,getByteLength:E6};function NL(n,e,t,o,i,r,s){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qe,h=new WeakMap,d,f=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(ee,$){return u?new OffscreenCanvas(ee,$):Z2("canvas")}function g(ee,$,me){let de=1,Se=ve(ee);if((Se.width>me||Se.height>me)&&(de=me/Math.max(Se.width,Se.height)),de<1)if(typeof HTMLImageElement<"u"&&ee instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&ee instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&ee instanceof ImageBitmap||typeof VideoFrame<"u"&&ee instanceof VideoFrame){let ze=Math.floor(de*Se.width),tt=Math.floor(de*Se.height);d===void 0&&(d=p(ze,tt));let je=$?p(ze,tt):d;return je.width=ze,je.height=tt,je.getContext("2d").drawImage(ee,0,0,ze,tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Se.width+"x"+Se.height+") to ("+ze+"x"+tt+")."),je}else return"data"in ee&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Se.width+"x"+Se.height+")."),ee;return ee}function m(ee){return ee.generateMipmaps}function A(ee){n.generateMipmap(ee)}function v(ee){return ee.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:ee.isWebGL3DRenderTarget?n.TEXTURE_3D:ee.isWebGLArrayRenderTarget||ee.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(ee,$,me,de,Se=!1){if(ee!==null){if(n[ee]!==void 0)return n[ee];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+ee×~w×^›Ê×¬¢h­µçHSX]›X^
ŒLËKœÜ[Š‹ŒLJNÛÊKKŠŒKK
KÊK‹ŒM
__Y[˜Ý[ÛˆÑŠŠ^Û]ÏRYŠ‹MŒ™ŠˆÌ˜ÌYŠKÊKORYŠ‹MŒ™ŠˆÙ™™LØXÈŠK
NÜ™]\›Š‹ÊOOžÛ]OJ
OOœÊ‹ž
Û‹žŠÚ
K\‹žKÏSÑŠKŒJÜ‹œ\ÙJŒ‹ŽJNÛË›K›ÜXÚ]OKŽM
ŠK\‹œ\ÙJŠŒÊKK›K›ÜXÚ]OKŽJŠK\‹œ\ÙJJŠŒKNÙ›ÜŠ]LÛNÛ
ÊÊ^Û]LLÙ›ÜŠ]LÙÙŠÊÊ^Û]O[
•ÎJŒ‹ÍJÚLJ
ŒJÙŠËÊJ‹ŒMËJŠÌJJœ‹œ˜Y]\Ê˜Ê‹ŒNÏ[[JJJœOZLJJJœOKŒKŒÊ™‹ZLJJJKÏK[[JJJNÙ›ÜŠ]LØØŠÊÊ^Û]OX‹ÍOJŠÌJKÍÏJ


ÙŠJ
ØŠJŒNÏZ
ÊËZ
JžKY
ÊKY
JžKÏZ
ÊËZ
J“KY
ÊKY
J“KXJË
KXJË
NÚYŠX]˜XœÊU
OŒKJ^ÛË™]K™š[
ËÊÌN
KK™]K™š[
ËÊÌN
NØÛÛ[Y_[]OV×Ë]‹JË]‹]ÊJËŒL‹]×KV×ÊÝ‹JÊÝ‹
ÝÊJËŒL‹
Ý×KVÐÊÝ‹JÊÝ‹
ÝÊJËŒL‹
Ý×KVÐË]‹JË]‹]ÊJËŒL‹]×NÚYŠX]˜XœÊVÌWKP–ÌWJOŒKŒM_X]˜XœÊ–ÌWKT–ÌWJOŒKŒMJ^ÛË™]K™š[
ËÊÌN
KK™]K™š[
ËÊÌN
NØÛÛ[Y_SJË™]KËK‹‹ŠKJK™]KË×ÊÝŠ‹JÊÝŠ‹
ÝÊ‹
JËŒLÎK
ÝÊ‹KÐ–ÌK–ÌWJËŒNK–Ì—WKÞ–ÌK–ÌWJËŒNK–Ì—WKÐÊÝŠ‹JÊÝŠ‹
ÝÊ‹
JËŒLÎK
ÝÊ‹J_ZYË[__[ËœÜÚ][ÛœË›™YYÕ\]OZKœÜÚ][ÛœË›™YYÕ\]OHL_Y[˜Ý[Ûˆ‘Š‹J^Û]RYŠ‹ÝJŒ‹™ŠOÈˆØØYNLHŽˆˆÙØÍXMŠKÊKÏRYŠ‹ÝJŒ‹™ŠˆÙ™™˜ØˆŠK
KOYOÛ[’YŠ‹ÝK™ŠˆØLXÍÈŠKŠNÜ™]\›Š‹ÊOOžÛ]O\‹œ\ÙKÏYOËLŽ“X]œÝÊKXKKŠKJŠOOœÊ‹ž
Ù‹žŠÙŠK\‹žKYOÜ‹œ˜Y]\ÊŠKK
˜JNŒŠÜ‹œ˜Y]\ÊŠKJKXJJŠŒŠNÝ›K›ÜXÚ]OKŽ
˜ËË›K›ÜXÚ]OKŽ
˜ËI‰ŠK›K›ÜXÚ]O\‹™›ÛÜOOH›[™‰‰ˆVË›X]Ú\ÏËLŠ˜ÎŒ
NÙ›ÜŠ]LÙÝNÙ
ÊÊ^Û]YÚÝJ•ÎJŒ‹OJ
ÌJKÚÝJ•ÎJŒ‹YOÙ	N™	LLOON_	LLOOLLÏZLJŠKO[[JŠKOZLJJK[[JJKÏVË›X]Ú\ÏÌšLJ
Œ‹ŒJØJ
J‹ŒÍKZ
ÝËOYOËŒ‹MŠØJŒKŒŽOYÊ˜‹Ï[J˜‹ÏPJ˜‹]Š˜‹Ï[
KÊJÊOÌKŒN‹ŒMŠK[
Ë
JÊOÌKŒN‹ŒMŠK\ËŒN™OËM‹MJËŒŠŠKXJJÓÕ
LJ
Œ‹ŽJJJ‹ËY
ŒNÚYŠJ™]KÓKË×K×ËK×ËPJžK
Ô]ŠžWKÓKYÊžKÊÔË[JžWJKJË™]KÓKÊËŒ×K×Ë
ËŒK×ËPJžJ‹ŒŽ
Ô
‹ŒË]ŠžJ‹ŒŽKÓKYÊžJ‹ŒŽÊÔ
‹ŒËË[JžJ‹ŒŽJKJ^Û]OSKYÊ‹Ž‹TË[J‹Ž‹[
KŠK\ŠÜ‹žOŒMOÌ‹MŠÓÕ
LJ
ŒËŒLŽJJJ‹LŽÚK™]KœÙ]
ÑK]Š‹ŒL‹‹ŠÐJ‹ŒL‹JÝŠ‹ŒL‹‹‹PJ‹ŒL‹JÙÊ‹ŽKŠÔ‹ŠÛJ‹ŽWK
ŽJ__]œÜÚ][ÛœË›™YYÕ\]O[ËœÜÚ][ÛœË›™YYÕ\]OHLI‰ŠKœÜÚ][ÛœË›™YYÕ\]OHL
__Y[˜Ý[ÛˆÕ
Š^Û]O[™]ÈÙK[OOHšÙY[[\Ý[ˆÖŠJN›OOHšÙY[XÜ˜XÚÈÑÑŠJN•‘ŠKOOHšÙY[Z[š[HŠNÜ™]\›žÙÜ›Ý\™KÙY[ŠËKŠOO
Ë‹‹›ËNš_KŠ__]˜\žÜÚ[Ž›ÛÛÜÎ••N™Û_OSX]šOJ‹O^ßJOO›™]È
ØÛÛÜŽ›‹›]ÚY[™ÎˆLÚYNœÝ‹‹™_JK[ÏJ‹KLÏLOLLKÏ\‹O\ŠOOžÛ]Ï[™]ÈYJ‹JNÜ™]\›ˆËœÜÚ][Û‹œÙ]
ËJKËœØØ[KœÙ]
‹ËJKË˜Ø\ÝÚYÝÏHLßK[™]È[ŠKJNÙ[˜Ý[ÛˆÕ
Š^Û]O[™]ÈÚNÜ™]\›ˆÊK›[Ý™UÊ
KK˜™^šY\Ý\™UÊKŒ‹‹‹Œ‹ËK‹JKK˜™^šY\Ý\™UÊKŒKKŒ‹Ë‹KŒ‹KŒÍJJNŠK›[Ý™UÊ
KK˜™^šY\Ý\™UÊ‹ŒKË‹K‹ËŒËL‹ŒŠKK˜™^šY\Ý\™UÊ‹‹LËŒ‹ŽKL‹Œ‹KJJK™]È˜JK
_]˜\ˆQUÕ
JKÑUÕ

K•[™]È[ÊŒŽKN
KU[™]ÈŠŒŽMŠNÙ[˜Ý[ÛˆU

^Û][™]ÈÙKOPšJˆØLXÙˆŠKPšJˆÎ™˜YHŠKÏ[™]È
ØÛÛÜŽˆˆØM™ØÌˆ‹ÚYNœÝJKO[™]È
ØÛÛÜŽˆˆÌ˜ŒŒÍˆ‹ÚYNœÝJKV×KÏV×NÙ›ÜŠ]HÙ–ËLKWJ^Û]Ï[™]ÈÙNÙ›ÜŠ]Û—[Ù–ÖÔQ‹K‹ŽKKWKÕÑ‹‹LKŒ×WJ^ØË˜Y
[Ê
JNÙ›ÜŠ]HÙ–ËŒËKŒ×J^Û]S[Ê•Ë‹KK
KÏS[ÊUK‹JŒKK
NÜ˜Ø\ÝÚYÝÏYË˜Ø\ÝÚYÝÏHLKË˜Y
ÊKËœ\Ú
Ê__XËœØØ[KžXK‹˜Y
ÊK‹œ\Ú
ØËWJ_\™]\›žÙÎ›‹XÚÊKÊ^Û]XK™›\Œ‹[Û
ÊŠJÎJ›
JJŠŒJËÍJ›
NÙ›ÜŠ]Ù—[ÙˆŠYœ›Ý][Û‹žOYŠŠŒÍJÚ
‹Ž
NÙ›ÜŠ]ÙˆÊYœØØ[KœÙ]ØØ[\ŠK
ŠJËŽJŠK˜›[šß
JJ___]˜\ˆU^È™›Ý\‹[[Ý]Ú[™ÜÈŠ
^Û]TU

KO[™]ÈÙNÛ‹™ËœÜÚ][Û‹œÙ]
KJK‹™ËœØØ[KœÙ]ØØ[\ŠÎ
KK˜Y
‹™ÊNÛ]PšJˆÙY™L™HŠNÙ›ÜŠ]ÈÙ–ËLKWJ^Û]OS[Ê™]ÈÊŒKKŒËJKÊ‹ŒË‹ËŒMJNÚKœ›Ý][Û‹œÙ]
K[Ê‹JKK˜Y
J_\™]\›ˆK˜Y
[Ê‹KKŒKŒ‹ŒÍJJKÙÜ›Ý\™KXÚÎ›‹XÚß_K™›Ý\‹[[ÝŠ
^Û]TU

KO[™]ÈÙKPšJˆÙXÍÙMˆŠKÏPšJˆÎXNØŒŠKO[™]ÈÙNÛ‹™ËœÜÚ][Û‹œÙ]
K
K‹™Ëœ›Ý][Û‹žKYÛKÌŠËŒKK˜Y
[Ê‹ŒËŽKŽKÍKŽJK[Ê‹ËŒKKË‹MKKJK[Ê‹MKKÍKJK‹™ÊNÙ›ÜŠ]ˆÙ–ËLKWJ^ÚK˜Y
[Ê‹šJˆÌ˜ŒŒÍˆŠKŠ‹ŒÌ‹Ž‹ŒŠJNÛ]ÏS[Ê™]ÈÊŒLËKKJKŠ‹‹KŒK‹ŒŠNÜËœ›Ý][Û‹œÙ]
K\Š‹ŠKK˜Y
Ê_\™]\›ˆKœÜÚ][Û‹žOLK‹K˜Y
JKÙÜ›Ý\™KXÚÊ‹Ê^Û‹XÚÊ‹ÊKKœÜÚ][Û‹žOLKŠËŒLŠ›Û
ÊŒÊKKœ›Ý][Û‹ž\‹[__K™›Ý\‹Y^YHŠ
^Û][™]ÈÙKOS[Ê•™]È
ØÛÛÜŽˆˆØM™ØÌˆ‹ÚYNœÝ˜[œÜ\™[ˆLÜXÚ]N‹Ž_JKKŠKS[ÊU™]È
ØÛÛÜŽˆˆÍL™ŒÈ‹ÚYNœÝJKKŒŠNÜ™]\›ˆK˜Ø\ÝÚYÝÏ]˜Ø\ÝÚYÝÏHLK‹˜Y
K
KÙÜ›Ý\›‹XÚÊ
^ß__K™›Ý\‹\Ú[Š
^Û][™]ÈÙKOPšJˆÌ™ŽYMˆŠKPšJˆÌXÌ˜ŒÌÈŠKÏPšJˆÙÌÙˆŠKOV×NÙ›ÜŠ]LÜŽÜŠÊÊ^Û]ÏS[Ê‹‰LÙNKKŒŠœ‹KŒ‹KŒLÊ›Û
ŠKKŒKKŒÊœ‹‹JNÚKœ\Ú
ÊK‹˜Y
Ê_[‹˜Y
[Ê‹KKŽMKKŒ‹Î‹ÊJNÙ›ÜŠ]ˆÙ–ËLKWJY›ÜŠ]ÏLÜÏÜÊÊÊ^Û]OS[Ê™]ÈÊŒKŽK
KËŠŠKŒKKŒŠœÊKËKŒŠœËKŒÊNØKœ›Ý][Û‹ž\ŠŠÛKÌŠË
K‹˜Y
J_\™]\›žÙÜ›Ý\›‹XÚÊ‹Ê^ÚK™›Ü‘XXÚ

KÊOO˜KœÜÚ][Û‹žKKŒ‹KŒLÊ›Û
ÊÜÊŒŠJ___K™›Ý\‹]š[Øš]HŠ
^Û][™]ÈÙKOPšJˆÌÍXXXLˆŠKPšJˆÌXÌ˜ŒÌÈŠKÏPšJˆÙÌÙˆŠKOV×KV×KÏS[Ê‹KŽKKÍKKÍKËKŒJNÛ‹˜Y
ÊNÙ›ÜŠ]HÙ–ËLKWJ[‹˜Y
[Ê‹šJˆÙ™™NHŠKJ‹ŽKŒÍKKŽMKŒÊJNÙ›ÜŠ]OLØOØJÊÊ^Û]ÏLKËKŒM
˜KS[Ê‹ILÙNŽKKŒŠ˜KŽMKKJ˜KËŒ‹KŒÊ˜K
NÚKœ\Ú
ÛœÜÚ][Û‹žKœÜÚ][Û‹ž—JK‹˜Y

NÙ›ÜŠ]Ù–ËLKWJ^Û]S[Ê™]ÈÊŒKK
KË
˜ËŽMKKJ˜JNÙœ›Ý][Û‹žZ
ŠÛKÌŠËŠK‹˜Y

K‹œ\Ú
ÙKJ__Y›ÜŠ]HÙ–ËLKWJ^Û]ÏS[Ê™]ÈÊŒË‹Œ‹
KËJ‹MKKŒKËŒŠNØËœ›Ý][Û‹œÙ]
ÛKÌ‹KŒËXJ‹ŒÊK‹˜Y
Ê_\™]\›žÙÜ›Ý\›‹XÚÊKÊ^Û]XK˜Ý\›Ù›ÜŠ]Ú—[ÙˆŠZœ›Ý][Û‹žOKJ›Û
ÊŠŠÌŠŠKœ[Ÿ
JJÙ
ŒKŒJJŠKœ[ÌN‹ŒJJ™ŽÚK™›Ü‘XXÚ

Ú—KJOOžÛ][
ŠJÌJJ‹ŽÚœÜÚ][Û‹žOY
ÊÌKJŠKU•

JNŒ
KœÜÚ][Û‹ž[ËŽMKLKŠ›Û

J‹ŽN™ŸJ___K™›Ý\‹[[Ý[™ŠŠ^Û]O[™]ÈÙKPšJ‹™X\ÈˆØNNŒˆŽˆˆØÌ˜MHŠKÏPšJ‹™X\ÈˆÎÌHŽˆˆØMMØHŠNÜ™]\›ˆK˜Y
[Ê‹ŒKKKKŒKKJK[Ê‹ËÍKŒMKKŽŽ‹Ž
K[Ê‹ËKŽŒKKËKŽJJKÙÜ›Ý\™KXÚÊKŠ^ÙK˜Ú[™[–ÌKœØØ[KžOLKŒJËŒM
›Û
ŠŽJ___K™›Ý\‹X˜[šÈŠ
^Û][™]ÈÙKOVÐšJˆØÌ˜MHŠKšJˆÙNŠKšJˆØMMØHŠWNÙ›ÜŠ]LÝLÎÝ
ÊÊ^Û]ÏJMŠJŒKŒLŽÛ‹˜Y
[Ê‹VÝ	L×KËŽ
ËJ••
Ê‹ŒŒŠK	LŠ‹KSX]˜XœÊÊJ‹ŒL‹KŒMK‹ŒJËŠ›Û

Œ‹ŒJKSX]˜XœÊÊJ‹ŒL‹KŒJJ_\™]\›žÙÜ›Ý\›‹XÚÊÊ^Û‹˜Ú[™[‹™›Ü‘XXÚ

KŠOOšKœÜÚ][Û‹žOKŽ
ËŒJ›Û
ÊŽ
ÜŠJ___K™›Ý\‹[[\Š
^Û][™]ÈÙNÜ™]\›ˆ‹˜Y
[Ê‹šJˆØÌ˜MHŠKKŽŽMJJKÙÜ›Ý\›‹XÚÊ
^ß___NÝ˜\ˆŽONM‹•[™]È[ŠK
NÒ•\Ù\‘]KšÙY\HLÝ˜\ˆ•X™›Ø]Ú
™XÌÈ
^ÜYœ˜XÝ

‹ŒÌNÌNJËŒJNÜ
LMËŽÜ™]\›ˆœ˜XÝ
ž
œžJœžŠŠž
ÜžJÜžŠJNßB™›Ø]ÛŠ™XÌÈ
^Ý™XÌÈOY›ÛÜŠ
KYœ˜XÝ

NÙYŠ™ŠŠË‹L‹Š™ŠNÜ™]\›ˆZ^
Z^
Z^
Ú
JKÚ
JÝ™XÌÊK
JK‹ž
KZ^
Ú
JÝ™XÌÊK
JKÚ
JÝ™XÌÊKK
JK‹ž
K‹žJKZ^
Z^
Ú
JÝ™XÌÊJJKÚ
JÝ™XÌÊKJJK‹ž
KZ^
Ú
JÝ™XÌÊKJJKÚ
JÝ™XÌÊKKJJK‹ž
K‹žJK‹žŠNßB™›Ø]X\
™XÌÈ›Ø]Ë›Ø]
^Ý™XÌÈO\
ŒKJÜÊËŒÊÝ™XÌÊ‹]
‹ŒÍK
‹ŒLŠNÙ›Ø]OLK‹XXœÊ‹ŠœÛŠJKLKŠKLK‹XXœÊ‹ŠœÛŠJŒ‹ŒÊÍŠKLKŠNÜ™]\›ˆŒÌ
˜J˜JËŒLJ˜ŽßB˜Ù[˜Ý[ÛˆÕ
^ßJ^Û]O[‹™\šË[™]ÈÙKÏ^Ý˜[YNŒKO[™]È
ØÛÛÜŽˆˆÙ™™™™™ˆ‹›[™[™Î–XK›[™Ü˜Î’L›[™Ý•ÜË›[™Ü˜Ð[N•ÜË›[™Ý[N•ÜßJK\ÞÛYÚˆˆÙM™XÙŒH‹ÚYNˆˆØMØXÌˆ‹YÙN‹ŒËš[N‹ŒKÛÝÎ‹Œ[N‹‹œ˜^NŒ_NžÛYÚˆˆÙÙXÙH‹ÚYNˆˆÍ™˜M˜Í‹YÙN‹ŒËš[N‹ŽKÛÝÎ‹ŒË[N‹ŸNÙI‰Š‹›YÚ\ÈˆÍXXMXÈŽˆˆÍXMMMŒÈ‹‹œÚYO\ÈˆÌYXÌYˆŽˆˆÌŒLY˜ˆ‹‹œš[JKŒL‹‹™ÛÝÊKJKK›Û™Y›Ü™PÛÛ\[OZOžÓØš™XÝ˜\ÜÚYÛŠ[šY›Ü›\ËÝU›ËSžÝ˜[YN›™]ÈÙJ‹›YÚ
_KTÎžÝ˜[YN›™]ÈÙJ‹œÚYJ__JK™\^ÚY\H˜]šX]H™XÌˆY™ŽÝ[šY›Ü›H›Ø]UÝ˜\žZ[™È™XÌÈ“Œ‹”ŽÝ˜\žZ[™È™XÌˆ”Y™ŽÝ˜\žZ[™È™XÌÈ‘^YNÈŠÖ•
Ú™\^ÚY\‹œ™\XÙJˆÚ[˜ÛYH™YÚ[››Ü›X[Ý™\^ˆ‹™XÌÈ\XXœÊ›Ü›X[žJOŽOÝ™XÌÊ‹K‹ŠN™XÌÊK‹‹ŠKO[›Ü›X[^™JÜ›ÜÜÊ\›Ü›X[
JKXÜ›ÜÜÊ›Ü›X[JNÙ›Ø]ZX\
›Ü›X[Y™‹žU
KOZX\
›Ü›X[^™J›Ü›X[
ÝJ‹Œ
KY™‹žU
KZX\
›Ü›X[^™J›Ü›X[
ÝŠ‹Œ
KY™‹žU
NÝ™XÌÈØš™XÝ›Ü›X[[›Ü›X[^™J›Ü›X[JJŠKZ
JÝŠŠ‹Z
JKËŒ
ˆŠÊÈ‹ˆŽˆ‹ŽHŠJÈŠNÈŠKœ™\XÙJˆÚ[˜ÛYH™YÚ[—Ý™\^ˆ‹™XÌÈ˜[œÙ›Ü›YY[›Ü›X[
ŠÎ
Ú
NÝ“Œ[›Ü›X[^™JX]Ê[œÝ[˜ÙSX]š^
J›Øš™XÝ›Ü›X[
NÝ”[›Ü›X[Ý”Y™\Y™ŽÈŠKœ™\XÙJˆÚ[˜ÛYH›Ú™XÝÝ™\^ˆ‹Ú[˜ÛYH›Ú™XÝÝ™\^‚ˆ‘^YO[›Ü›X[^™JØ[Y\˜TÜÚ][Û‹J[Ù[X]š^
š[œÝ[˜ÙSX]š^
™XÍ
˜[œÙ›Ü›YYKŠJKž^ŠNØ
K™œ˜YÛY[ÚY\H[šY›Ü›H›Ø]UÝ[šY›Ü›H™XÌÈSTÎÝ˜\žZ[™È™XÌÈ“Œ‹”‹‘^YNÝ˜\žZ[™È™XÌˆ”Y™ŽÈŠÖ•
Ú™œ˜YÛY[ÚY\‹œ™\XÙJˆÚ[˜ÛYHÛÛÜ—Ùœ˜YÛY[ˆ‹Ú[˜ÛYHÛÛÜ—Ùœ˜YÛY[‚ˆ›Ø]ÛÜ›\ÛŠ”ŠŒ‹ŠÝ”Y™‹ž
ŒËŒJNÚYŠÛÜ›”Y™‹žJŒKŒ‹KŒÊY\ØØ\™Âˆ™XÌÈ›[›Ü›X[^™J“ŒŠNÉÜÈ™›Ø][LK‹XXœÊÝ
›‹›Ü›X[^™J‘^YJJJKœ\ÛŠ”Š‹ŠÝ”Y™‹ž
Ý™XÌÊ‹]U
‹‹ŠJJ‹MJÜÛŠ”ŠŒMËŠÝ”Y™‹ž
J‹ŒÊÜÚ
›ÛÜŠÛÑœ˜YÐÛÛÜ™ž^ŠJJ‹ŒŽÚYŠ[ŠŒKŒN‹ŠÙœŠY\ØØ\™ÈŽˆˆŸY›Ø]]YÝ
›‹›Ü›X[^™J™XÌÊKŒÍKŽ‹ŒÎ
JJJ‹JËJËŒÍ
ŠÛŠ”ŠŒËŒJÝ”Y™‹ž
Ý™XÌÊ‹U
‹ŒKŠJKKJNÂˆ›Ø]ÌO\Û[ÛÝÝ\
ŽKIÜ‹™YÙ_KŽJÉÜ‹™YÙ_K]
KÌ\Û[ÛÝÝ\
IÜ‹™YÙ_K
ÉÜ‹™YÙ_K]
Kš[O\Û[ÛÝÝ\
Œ‹ÍK‹XXœÊÝ
›‹›Ü›X[^™J‘^YJJJJNÂˆ™XÌÈ›ÙO[Z^
TÊ‹ŽZ^
TËSÌJKÌŠNØ›ÙO[Z^
›ÙK™XÌÊKŠKš[J‰Ü‹œš[_JœÌŠNÙY™\ÙPÛÛÜ‹œ™ØX›ÙJ‰Ü‹™[_NØ
Kœ™\XÙJˆÚ[˜ÛYH[Z\ÜÚ]™[X\Ùœ˜YÛY[ˆ‹Ú[˜ÛYH[Z\ÜÚ]™[X\Ùœ˜YÛY[‚ˆÝ[[Z\ÜÚ]™T˜YX[˜ÙJÏX›ÙJ‰Ü‹™ÛÝßNØ
_KK˜Ý\ÝÛT›ÙÜ˜[PØXÚRÙ^OJ
OOˆœÛ[ÚÙHŠÜ
ÈHYNÛ]ÏR•˜ÛÛ™J
KO[™]ÈÜŠ™]È›Ø]Ì\œ˜^JŽJŒŠKŠNØKœÙ]\ØYÙJ
KËœÙ]]šX]JœY™ˆ‹JNÛ]Ï[™]ÈšJËKŽJNØËš[œÝ[˜ÙSX]š^œÙ]\ØYÙJ
KË™œ\Ý[PÝ[YHLKË˜Ø\ÝÚYÝÏH\Ëœ™XÙZ]™TÚYÝÏHLK˜Y
ÊNÛ][™]È]Ü™]\›žÙÜ›Ý\XÚÊ
^ÛË˜[YOYÛ]ZœY™œËOSX]›Z[ŠŽK‹›[™Ý
KY–ÌOË–Ì_ÏY–ÌOË–Ì—_ØËœÜÚ][Û‹œÙ]
ÊNÛ]OLÙ›ÜŠ]OLÐONÐJÊÊ^Û]Ý‹Ë‹KOLÏLOY–ÐWNÞOŒßÏL_
›XZÙTØØ[JKJ‹ŽMJKœÙ]ÜÚ][ÛŠ‹\Ë‹YÊKËœÙ]X]š^]
K
KKœÙ]JJÊËKÊJ_XË˜ÛÝ[[KËš\ÚX›O[OŒËš[œÝ[˜ÙSX]š^›™YYÕ\]OXK›™YYÕ\]OHL__]˜\žÜÚ[Ž”KÛÜÎZNœN_OSX]šJ‹JOO›™]È
ØÛÛÜŽ›‹˜[œÜ\™[ˆLÜXÚ]N™K\Üš]NˆLK\\ÝˆLKÚYNœÝ›ÙÎˆL_JK	^ÈœÜ[ØÚÈŠ
^Û][™]ÈÙKO[™]ÈÙNÙ›ÜŠ]ÛËK‹×[Ù–ÖËÍËKŒLËˆÌN˜ŒÌH‹KËŽKŒ‹ˆÙ™™LXÈ‹WWJ^Û]O[™]È[ÊËKNKKŒÌKŒŠNÙ›ÜŠ]ÏLØÏØÊÊÊ^Û][™]ÈYJKš
‹ŽMÊJNÛœ›Ý][Û‹žXÊœNKÌ‹œ™[™\“Ü™\\ËK˜Y

__YKœ›Ý][Û‹žK\NKÌ‹KœÜÚ][Û‹žOKŒÍK‹˜Y
JNÛ][™]ÈÙNÙ›ÜŠ]ÛËK—[Ù–ÖËŒˆÌN˜ŒÌH‹LKËŒMKˆÙ™™LXÈ‹LWWJ^Û]Ï[™]ÈYJ™]È\ÊÊKš
KJJNÜËœ™[™\“Ü™\\‹˜Y
Ê_\™]\›ˆ‹˜Y

KÙÜ›Ý\›‹XÚÊËJ^ÝœÜÚ][Û‹žOLËŒJËŒŠ”JJŒÊKœ›Ý][Û‹žOZJ‹___KœÜXZ[HŠŠ^Û]Ï[™]ÈÙKO[™]ÈŠKKŽ
KZK˜]šX]\ËœÜÚ][Û‹Ï[™]ÈÙKO[™]ÈÙKÏ[™]È›Ø]Ì\œ˜^JŒMŒ
K[™]È›Ø]Ì\œ˜^JË›[™Ý
K[™]ÈYJKš
‹[ˆÙ™™LH‹‹œÚ\OOOHœš[™ÈÌ‹ŒLÊJNÚœ™[™\“Ü™\MË™œ\Ý[PÝ[YHLKËœÙ]]šX]JœÜÚ][Ûˆ‹™]È™JËÊKœÙ]\ØYÙJ
JKKœÙ]]šX]JœÜÚ][Ûˆ‹™]È™JÊKœÙ]\ØYÙJ
JNÛ][™]ÈYJKš
ˆÌML˜LÌˆ‹ŽLŠJNÙœ™[™\“Ü™\N™œ\Ý[PÝ[YHLNÛ][™]ÈYJËš
‹[ˆÙ™™LH‹‹œÚ\OOOHœš[™ÈËN‹ŽJJNÜ™]\›ˆ‹œ™[™\“Ü™\NK‹™œ\Ý[PÝ[YHLKË˜Y
ŠKÙÜ›Ý\›ËXÚÊKËJ^Û]O]Kœ™XXÚ]KÚYÏ]KØ^_]KœÚ\KOYßOXOOHœÜÝŸOOHœš[™È‹ÏJË
OOžÛ]ÚYŠJ^Û]Q
ŒŠœNKPJŠÊÌJKÌŽÔTJŠJž‹KPZ
ŠJžŸY[ÙHYŠOOH˜ÛÛ™HŠ^Û]]ÊÐÊ‹LKJÊKLKJJ‘ÔTJŠJž‹KPZ
ŠJžŸY[Ù^Û]LKJÊKLKJJ‘PÊ‹ÌŽÔTJÊJŠÐZ
ÊJž‹KPZ
ÊJŠÔJÊJžŸ[]O[OÛJKž
ÔKžŠÕ
NžNÜ™]\›–ÔX]›X^
[X™\‹š\Ñš[š]JJOÑNžJK^JËŒË_NÙ›ÜŠ]ÏLÐÏLŽÐÊÊÊY›ÜŠ]LÑNÑ
ÊÊ^Û]TÊÎ
Œ‹LKËÌŽ
NÜ‹œÙ]VŠÊŽJÑÌKÌWKÌ—J_\‹›™YYÕ\]OHLÛ]ÏV×NÚYŠJY›ÜŠ]ÏLÐÏLŽÐÊÊÊWËœ\Ú
ÊKËÌŽ
JNÙ[Ù^Ù›ÜŠ]ÏLÐÏLŽÐÊÊÊWËœ\Ú
ÊLKËÌŽ
JNÙ›ÜŠ]ÏLNÐÏNÐÊÊÊWËœ\Ú
ÊËÎ
Œ‹LKJJNÙ›ÜŠ]ÏLÎÐÏLÐËKJWËœ\Ú
ÊKËÌŽ
JN×Ëœ\Ú
ÊLK
J_[]JË
OOžÛ]OLJ‹ÊOOžÛ]O[OÛJKž
Ô‹KžŠÚÊNžNÐÖÑJÊ×OT‹ÖÑJÊ×OSX]›X^
[X™\‹š\Ñš[š]JJOÒNžJK^JËŒÊÕÖÑJÊ×OZßKJ‹ÊOOžÛ]OSX]š\Ý
ÖÌKT–ÌKÖÌ—KT–Ì—JNÚYŠOŒ_JÌNË›[™Ý
\™]\›ŽÛ]KJÖÌ—KT–Ì—JKÒJ”JÖÌKT–ÌJKÒJ”Ù›ÜŠ]Ó‹×[Ù–ÖÔ‹WKÔ‹LWKÚËWKÚËWKÔ‹LWKÚËLWWJPŠ–ÌJÓ
“Ë–Ì—JÑŠ“Ê_NÙ›ÜŠ]LÔË›[™ÝLNÔŠÊÊ^ŠÖÔ—KÖÔŠÌWJNÚYŠOOHœÜÝŠ^Û]SX]›Z[ŠKŒKJ‹ŒN
KÏVÖÌT—KÔ‹KÌ—KËT‹KÌT—WNÙ›ÜŠ]OLÒOÒJÊÊ^ŠÖÒWKÖÒJÌWJ_Y[ÙHYŠOOH›[™HŸOOH˜ÛÛ™HŠ^Û]TÊŽ
KÏTÊÌÊKOPZ
ÊJ‹TJÊJ‹ÞŠÚÖÌJÒKÖÌ—JÓKŠKŠÚÖÌKRKÖÌ—KSKŠ_QœÙ]˜]Ô˜[™ÙJKÌÊK˜]šX]\ËœÜÚ][Û‹›™YYÕ\]OHLNÞ
KŒŽKŒ
K
ËËŒLËŒÊ____NÝ˜\ˆ™HˆÙ™™Žˆ‹ŒOJ‹KHLJOO›™]È
ØÛÛÜŽ›‹ÜXÚ]N™K˜[œÜ\™[ˆL\Üš]NˆLKÚYNœÝ›[™[™ÎÖ[Î‘\‹Û™SX\YˆL_JNÙ[˜Ý[Ûˆ‘ŠŠ^Û]O[™]ÈÙK[‹œ˜Z[ÎŒŒÏ[‹œ˜Z[ÌNŒÎÙK›˜[YO[‹šYÛ]OVÖÈˆØYMÙ™ˆ‹ŒNKŒNKÈˆÙ™˜ÌŽLˆ‹M‹ŽKÓ™‹ŽNKŽWK›X\

Ü‹ËWJOOžÛ]Ï[™]ÈÙK[™]È™J™]È›Ø]Ì\œ˜^J
›ÊŒN
KÊKœÙ]\ØYÙJ
NØËœÙ]]šX]JœÜÚ][Ûˆ‹
NÛ][™]ÈYJËŒJ‹ËHOOKŽ
JNÜ™]\›ˆœ™[™\“Ü™\MË™œ\Ý[PÝ[YHLKK˜Y

KÛY\Úš]šX]N›ÜXÚ]NœËÚY˜__JNÜ™]\›žÙÜ›Ý\™KXÚÊ‹ËJ^ÙKœ›Ý][Û‹œÙ]

KKœØØ[KœÙ]
KKJNÛ]Ï[™]ÈJ‹ž‹\‹ž‹žL‹XK‹žŒ‹\‹žŠKXË˜ÛÛ™J
K››Ü›X[^™J
K[™]ÈJ
K˜Ü›ÜÜÕ™XÝÜœÊX]˜XœÊžJO‹ŽLOÛ™]ÈJJN›™]ÈJK
JK››Ü›X[^™J
K[™]ÈJ
K˜Ü›ÜÜÕ™XÝÜœÊ
K››Ü›X[^™J
KJK
OOžÛ]ÏSX]œÚ[ŠX]”JJJŠ‹˜™[™
NÜ™]\›ˆË˜ÛÛ™J
K›][\TØØ[\ŠJK˜YØØ[Y™XÝÜŠÊÓX]œÚ[ŠJŽJÜÊŽ
Ü
Œ‹
Jœ
‹ŒM
K˜YØØ[Y™XÝÜŠX]œÚ[ŠX]”JJJŠ
‹ÊËŒŠ“X]œÚ[ŠÊÊÝJJJJ_NÙ›ÜŠ]ÝKÛY\Úœ]šX]N™ËÜXÚ]N›KÚY_W[ÙˆK™[šY\Ê
J^Ü›X]\šX[›ÜXÚ]O[JŠ‹™˜YOÏÌJKHOOL‰‰œ›X]\šX[˜ÛÛÜ‹œÙ]
OÜ‹[ˆÙ™™MˆŽˆˆØ™LY™ˆŠNÛ]LÙ›ÜŠ]Ï\‹œ˜Z[Ì‹LNÝÏJ‹œ˜Z[ÌŒJNÝÊÊÊY›ÜŠ]LØØŠÊÊ^Û]OX‹ÝOJŠÌJKÝÏYŠKÊKÏYŠKÊK^JŒ‹ŠÜÊŒKŒÍJÝÊŒKËÏZ˜ÛÛ™J
K›][\TØØ[\ŠX]˜ÛÜÊ
JK˜YØØ[Y™XÝÜŠX]œÚ[Š
JK^OŠ‹ÚYJJJŠŒLÊËŽÊ“X]œÚ[ŠX]”JžŠJŠ‹ŠJŠÏOOLÌN‹ŒJKTË˜ÛÛ™J
K˜YØØ[Y™XÝÜŠË
JJKTË˜ÛÛ™J
K˜YØØ[Y™XÝÜŠËQ
JJKOWË˜ÛÛ™J
K˜YØØ[Y™XÝÜŠË
JJKWË˜ÛÛ™J
K˜YØØ[Y™XÝÜŠËQ
JJNÙ›ÜŠ]ˆÙ–ÔKK—JYËœÙ]VŠŠÊË‹ž‹žK‹žŠ_YË›™YYÕ\]OHL___Y[˜Ý[ÛˆQŠŠ^Û]O[™]ÈÙNÙK›˜[YO[‹šYÛ][™]ÈYJ™]È[ŠJKŒJ™‹ŽMËL
JKÏ[™]ÈÙNÙK˜Y
ÊNÙ›ÜŠ]LÜNÜŠÊÊ^Û]Ï[™]È[ÊŽ
ÜŠ‹ŒËÍ
ÜŠ‹ŒËŠKO[™]ÈYJËŒJ‰LÛ‹[“™‹L‹L
JNØKœ›Ý][Û‹œÙ]
Š‹Š‹ŽLKŠ‹ŒÍJKË˜Y
J_[]O[™]ÈJ‹œÜÝÈˆÙ™™™ÈŽ›‹[‹œÜÝÌÍÎN‹œÜÝÌLÎŒM‹ŠNÜ™]\›ˆ‹œ˜Z[ŸK˜Y
JKÙÜ›Ý\™KXÚÊ‹Ê^ÙKœØØ[KœÙ]ØØ[\Š‹œÚ^™_JKœ›Ý][Û‹žO\ÊËËœ›Ý][Û‹œÙ]
ÊŒËËÊK
NÛ]O\‹™˜YOÏÌNÚKš[[œÚ]OJ‹œÜÝÌÍÎN
J˜K›X]\šX[›ÜXÚ]OKŽJ˜NÙ›ÜŠ]ÈÙˆË˜Ú[™[ŠXË›X]\šX[›ÜXÚ]OKŒŠ˜___Y[˜Ý[ÛˆQŠŠ^Û]O[™]ÈÙNÙK›˜[YO[‹šYÛ][™]ÈYJ™]È[ÊÎKŽ
KŒJ‹[™‹ŽL
JKÏ[™]ÈYJ™]ÈŠŽKŽ
KŒJ™‹NL
JNÜ™]\›ˆœ›Ý][Û‹ž[Ëœ›Ý][Û‹žKSX]”KÌ‹œÜÚ][Û‹žOKŒKËœÜÚ][Û‹žOKŒK˜Y
ÊKÙÜ›Ý\™KXÚÊJ^Û]KŒÊÚK˜YÙJŒËNÝœØØ[KœÙ]ØØ[\ŠŠKËœØØ[KœÙ]ØØ[\ŠŠ‹Í
K›X]\šX[›ÜXÚ]OZK™˜YJ‹ËË›X]\šX[›ÜXÚ]OZK™˜YJ‹ŒÍ___Y[˜Ý[Ûˆ‘ŠŠ^Û]O[™]ÈÙNÙK›˜[YO[‹šYÛ][™]ÈYJ™]È
ŒËKŒÍKŠK™]È
ØÛÛÜŽˆˆÍ˜ÍYÍÈŸJJKÏ[™]ÈYJ™]ÈÛŠNKŒË‹ŠK™]È
ØÛÛÜŽˆˆØÙXMÍYŸJJKO[™]ÈYJ™]È\ÊK
KŒJ‹[™‹ŽÊJNÜ™]\›ˆœÜÚ][Û‹žOKK‹KœØØ[KœÙ]
KKŒÎLŠKK˜Y
ËJKÙÜ›Ý\™KXÚÊ‹Ê^ÚKœ›Ý][Û‹žO\ÊŒKŒËËœ›Ý][Û‹žKŒŠ“X]œÚ[ŠÊŒŠ___Y[˜Ý[Ûˆ‘ŠŠ^Û]O[™]ÈÙNÙK›˜[YO[‹šYÙ[˜Ý[Ûˆ
K‹Ê^Û]O[™]ÈJ‹‹šJKÏ[™]ÈJ‹‹œŠKXË˜ÛÛ™J
KœÝXŠJK[™]ÈYJ™]È
Ê‹ŽË›[™Ý

KŠKŒJ‹[L
JNÚœÜÚ][Û‹˜ÛÜJJK›\œ
ËJKœ]X]\›š[Û‹œÙ]œ›ÛU[š]™XÝÜœÊ™]ÈJK
K››Ü›X[^™J
JKK˜Y

_[]Ï[™]ÈYJ™]È[ŠKJKŒJ™‹ÍKL
JNÛËœÜÚ][Û‹žOMK˜Y
ÊK
Ì‹KKÌËŽMKKJNÙ›ÜŠ]HÙ–ËLKWJ]
ÚJ‹ËŒËKÚJŒKŒËŒNWKŒN
K
ÚJŒKŒËŒNWKÚJŒKŒÌËËŒ‹Ž—KŒM
K
ÚJ‹ŒK‹KKÚJ‹MËKŒMKJ‹ŒŽKŒJK
ÚJ‹MËKŒMKJ‹ŒŽKÚJ‹ÎŒKJ‹WKŒMÊNÜ™]\›žÙÜ›Ý\™KXÚÊJ^Ù›ÜŠ]ˆÙˆK˜Ú[™[Š\‹›X]\šX[›ÜXÚ]OJK™˜YOÏÌJJŠOO[ÏËÍŽ‹N
___]˜\ˆTÏ^È™^[XÙK\šX˜›ÛˆŽš‘‹™^[XÙKY›\™HŽœQ‹™^[XÙK\Ü\ÚŽ–Q‹™^[XÙK\š\ÛHŽ–‘‹™^[XÙKZ[XYÙHŽ’‘ŸNÝ˜\žÜÚ[Ž”›ËÛÜÎœÌKNž_OSX]™^JŒ‹š[O“X]›X^
X]›Z[ŠKŠJKÏ[™]ÈÙJˆÙØÍXLHŠK”Ï[™]ÈÙJˆÎŽHŠKÑ[™]ÈÙJˆÙŒXLŠK	[™]ÈÙJˆØNMÈŠKÚ[OžÛ]OT›ÊŠŒLËŒJÍKŒMÊJÍÍNMLÎÜ™]\›ˆKSX]™›ÛÜŠJ_NÙ[˜Ý[Ûˆ[
‹KLÍKÏHLJ^Û]OYJ
‹[™]ÈÙKÏ[™]È™J™]È›Ø]Ì\œ˜^JJŒÊKÊKœÙ]\ØYÙJ
KO[™]È™J™]È›Ø]Ì\œ˜^JJŒŠKŠKÏ[™]È™J™]È›Ø]Ì\œ˜^JJŒÊKÊK[™]ÈÙK[™]ÈÙJˆÙØÌÈŠKLÙ›ÜŠ]LÜNÜ
ÊÊY›ÜŠ]ÏLÙÏÙÊÊÊ^Û]OYËÝOJÊÌJKÝÙ›ÜŠ]Ý‹×[Ù–ÖÛKKÛKWKÐKKÐKKÛKWKÐKWWJXKœÙ]J‹ÊKÏÛ˜ÛÜJ	LÝÎ›”ÊK›\œ
	LÛ”ÎËŒŒŠËŒJÚ

L
ÙÊJN›˜ÛÜJ
K›\œ
	LÏOOLÉŽ’Ñ‹ŒÌŠËŒN
Ú

L
JKËœÙ]VŠ
ÊËœ‹™Ë˜Š_\‹œÙ]]šX]JœÜÚ][Ûˆ‹ÊK‹œÙ]]šX]J]ˆ‹JK‹œÙ]]šX]JÛ™H‹ÊNÛ][™]È
Ý˜[œÜ\™[ˆL\Üš]NˆLKÚYNœÝÛYÛÛ“Ù™œÙ]›ËÛYÛÛ“Ù™œÙ]˜XÝÜŽ‹LK[šY›Ü›\ÎžÛÜXÚ]NžÝ˜[YNŒ_KÚ[™žÝ˜[YNŒ_K™\^ÚY\Ž˜ˆ]šX]H™XÌÈÛ™NÂˆ˜\žZ[™È™XÌˆÈ˜\žZ[™È™XÌÈÎÂˆ›ÚYXZ[Š
^Ü]]ŽØÏ]Û™NÙÛÔÜÚ][Û\›Ú™XÝ[Û“X]š^
›[Ù[šY]ÓX]š^
™XÍ
ÜÚ][Û‹KŠNßBˆœ˜YÛY[ÚY\Ž˜ˆ˜\žZ[™È™XÌˆÈ˜\žZ[™È™XÌÈÎÂˆ[šY›Ü›H›Ø]ÜXÚ]KÚ[™Âˆ›Ø]Üš]
™XÌˆŠ^Ü™]\›ˆœ˜XÝ
Ú[ŠÝ
‹™XÌŠL‹ŽLËKÌŠJJJÍÍNMLÊNßBˆ›ÚYXZ[Š
^Âˆ	ÛÏØˆ›Ø]ÜXÚÜÏYÜš]
›ÛÜŠ™XÌŠ
ž]Ú[™
JŒŒÌ‹‹žJŒŽKŠJJNÂˆ›Ø]Ýš\KÎ
ËŒŒŠœÚ[Šž
ŒLÍKŠÍ‹
œžJÜÜXÚÜÊŒKŒŠNÂˆ›Ø]˜YO\Û[ÛÝÝ\
‹ŒL‹žJJœÛ[ÛÝÝ\
‹ŒL‹K‹\žJNÂˆ›Ø]\\Û[ÛÝÝ\
‹ŒKž
JœÛ[ÛÝÝ\
‹ŒKK‹\ž
NÂˆYŠÜXÚ]J™˜YJ\ŒLŠY\ØØ\™ÂˆÛÑœ˜YÐÛÛÜ]™XÍ
ÊŠŽJËŒÊœÜXÚÜÊJœÝš\ÜXÚ]J™˜YJ\
NÂˆ˜ˆ™XÌˆ›ÝÏ]™XÌŠž]Ú[™
‹MKžJNÂˆ›Ø]Ý™XZÏYÜš]
›ÛÜŠ›ÝÊ™XÌŠNK‹MÌ‹ŠJJNÂˆ›Ø]Ü˜Z[YÜš]
›ÛÜŠ›ÝÊ™XÌŠLŒË‹ŒÌKŠJJNÂˆ›Ø]YÙO[Z[ŠžKK‹\žJNÂˆ›Ø]˜YO\Û[ÛÝÝ\
ŒL‹ŒMËYÙJÊÝ™XZËKŠJ‹ŒÍJÊÜ˜Z[‹KJJ‹ŒJNÂˆ›Ø]\\Û[ÛÝÝ\
‹ŒÍKž
JœÛ[ÛÝÝ\
‹ŒLKK‹\ž
NÂˆ›Ø]™Z[[Z^
MK‹Û[ÛÝÝ\
ŒKŒÌKYÙJJNÂˆ›Ø][O[ÜXÚ]J™˜YJ\
™Z[ÂˆYŠ[OŒN
Y\ØØ\™ÂˆÛÑœ˜YÐÛÛÜ]™XÍ
ÊŠŽJËŒLŠœÝ™XZÊËŒMJ™Ü˜Z[ŠK[JNÂˆBˆÚ[˜ÛYHÛÛÜœÜXÙWÙœ˜YÛY[‚ˆBˆJKO[™]ÈYJ‹ŠNÜ™]\›ˆK™œ\Ý[PÝ[YHLKKœ™[™\“Ü™\[ÏÍŽ‹˜Y
JK
ËJOOžÛ]OLÙ›ÜŠ]LÝNÝŠÊÊY›ÜŠ]ÏLÝÏÝÊÊÊ^Û]]ËÝOJÊÌJKÝO\
‹‹LJKÏ\
‹‹JKÏ\
‹KLJK\
‹KJNÙ›ÜŠ]ÈÙ–ÓKËËËËJ\ËœÙ]VŠJÊË‹‹Ê_\Ë›™YYÕ\]OHL‹[šY›Ü›\Ë›ÜXÚ]K˜[YO[K‹[šY›Ü›\ËÚ[™˜[YOYÊ‹ŒN_Y[˜Ý[ÛˆUJŠ^Û]O[™]ÈÙNÙK›˜[YO[‹šYÛ][‹œ[OÍŽKÏZ[
KLŠKO[‹œ[OÛ[›™]È
Ý˜[œÜ\™[ˆL\Üš]NˆLKÚYNœÝ[šY›Ü›\ÎžÙ˜YNžÝ˜[YNŒKÛØÚÎžÝ˜[YNŒ_K™\^ÚY\Ž˜ˆ˜\žZ[™È™XÌÈ‹ŽÂˆ›ÚYXZ[Š
^Ü\ÜÚ][ÛŽÛ[›Ü›X[^™J›Ü›X[X]š^
››Ü›X[
NÝ™XÍÏ[[Ù[šY]ÓX]š^
™XÍ
ÜÚ][Û‹KŠNÝK]Ëž^ŽÙÛÔÜÚ][Û\›Ú™XÝ[Û“X]š^
ÎßBˆœ˜YÛY[ÚY\Ž˜ˆ˜\žZ[™È™XÌÈ‹ŽÝ[šY›Ü›H›Ø]˜YKÛØÚÎÂˆ›ÚYXZ[Š
^Âˆ›Ø]ZYO\ÝÊXœÊÝ
›Ü›X[^™JŠK›Ü›X[^™JŠJJKKJNÂˆ›Ø]Y\Û[ÛÝÝ\
‹ŒÎžJËJJœÛ[ÛÝÝ\
‹ŒK\žJNÂˆ›Ø]šYKŠËŒÍ
œÚ[ŠžJŒŠØ][ŠžžŠJŒË‹XÛØÚÊŒ‹Ž
NÂˆÛÑœ˜YÐÛÛÜ]™XÍ
ŽKÌ˜YJ›ZYJ›Y
™šY
‹ŒŒ
NÂˆBˆJNÚYŠJ^Û]O[™]ÈYJ™]È
KK‹L‹ŽÌLL
KJNØKœÜÚ][Û‹œÙ]
KŒË‹KKŠKKœ™[™\“Ü™\M‹K˜Y
J_[][‹œ[OÛ[š[
KKÌŠKÏ[‹œ[OÖ×N\œ˜^K™œ›ÛJÛ[™ÝŒMŸK
KÊOOžÛ][™]ÈYJ™]ÈŠŒŒJÝÚ
ÊJ‹ŒŒ‹ŒMJÝÚ
ÊÍ
J‹ŒM
K™]È
ØÛÛÜŽ˜ÉLÏÈˆØ™MHŽˆˆÍÍÎH‹ÚYNœÝ˜[œÜ\™[ˆL\Üš]NˆL_JJNÜ™]\›ˆœ™[™\“Ü™\NK˜Y

KJNÜ™]\›žÙÜ›Ý\™KXÚÊKÊ^Û]XK˜YÙ_XK™˜YOÏÌNÛÊ
‹JOOžÛ]YÊLJKÏXKœ[OÍŒ‹JÙ
‹ËOXš

Ê‹K
JŠKœ[OËŒMÎ‹ŒÍŠJKOXÊ™ÊÙ
Œ‹ŽŠÙŠ‘™ŠŠKœ[OËŽLNŒKŒLÊKKŒLŠÛJŠKœ[OÌLŒL‹ŠKÏJŠÍKŽ
›JŠŒKŒMŠJŠŽLŠËŒJ”›ÊJŒ‹Y
JJÝJ‹ŒL‹XKœ[OÌ›JŒ‹KOJKœ[OËMŒK
J”›ÊJ™ŠJŠ‹LÎÜ™]\›–ÜÌJJJÊØŠ˜š

ŒÊKX]›X^
ŒËŠÝJžJK›ÊJJËKM
˜—_KË
KI‰ŠK[šY›Ü›\Ë™˜YK˜[YOZK[šY›Ü›\Ë˜ÛØÚË˜[YOXÊKËŠ
‹JOOžÛ]XÊŒ‹Ž
Ù
ŒKŽ
ÙŠËÏKÍJÙŠŒËŠÝJ‹LNÜ™]\›–ÜÌJ
J™ËŒLJÙŠ‹JÝJ‹ŒN›Ê
J™×_KË
‹M
NÙ›ÜŠ]LÙË›[™ÝÙ
ÊÊ^Û]\ÖÙKOJ
‹ÊÝÚ

Í
JILKXÊŠ‹Ž
Ù
‹ŒÊJÙ
Œ‹ŒËÏKŒŽJÍJNÙ‹œÜÚ][Û‹œÙ]
ÌJ
J™ÊÝJŒKŽKŒJÎŽ
JK›Ê
J™ÊK‹œ›Ý][Û‹œÙ]
Ê
ÙÊŒ‹Y
K‹›X]\šX[›ÜXÚ]OZ
˜š
JŒL
J˜š

K]JJ
J‹Í____Y[˜Ý[ÛˆJŠ^Û]O[™]ÈÙNÙK›˜[YO[‹šYÛ][‹›Ü˜š]ÎNËÏZ[
KÎ
NÜ™]\›žÙÜ›Ý\™KXÚÊKŠ^ÛÊ
ËKÊOOžÚYŠK›Ü˜š]
^Û]O\ŠŠKJÜÊ‹ŒÊJÜÊŒKŽLÊØJ‘™Š‹Ì‹LKŒJËŒÌJ”›ÊÊ‹ŽJJËŒŒŠ”›ÊJŒ‹ŒJÜÊKÏKŽ
ÜÊ‹JØJ‹ŽJØÊ‹ŒÌJ”›ÊJ˜JNÜ™]\›–Ô›ÊJJœËÌJJJœ_[]T›ÊJ˜JKJËLÊJ‹KJMJÌKŒÍŠ›
JŠK\Ê‹ŒŠKKŒM
”›ÊŠŒ‹JØJ‹JÜÊ‹ŽÊNÜ™]\›–Ú
ØÊ™
ËŒÌÊ”›ÊJžJŒKŒŽ
ÜÊ‹
KŒŠÛ
ŠŽMK\Ê‹Œ
JÙ‹‹ŒMKXJ‹MJÜÊ‹ŒL—_K‹K™˜YOÏÌJ___Y[˜Ý[Ûˆ•JŠ^Û]O[™]ÈÙNÙK›˜[YO[‹šYÛ]Z[
KŽJNÜ™]\›žÙÜ›Ý\™KXÚÊËJ^Ý

‹ËJOOžÛ]Ï\ŠŒKJÜÊ‘™Š‹Í
ÚJKŒ‹KJÜŠ‹ŒJÜÊ‹ŒŒJØJ‹ŒÍNÜ™]\›–Ô›ÊÊJ›ÌJÊJ›
‹LŠJ‹ŒMKKÊœÊœÊØJ‹ŒMW_KKË™˜YOÏÌJ___Y[˜Ý[ÛˆÕJŠ^Û]O[™]ÈÙNÙK›˜[YO[‹šYÛ]Z[
K‹JKÏZ[
K‹ÌŠNÜ™]\›žÙÜ›Ý\™KXÚÊKŠ^Û]ÏXš

K˜YÙKKŒŠJŒLJKOZK™˜YOÏÌNÝ

Ë
OOžÛ][
Š‹Ž‹KŒÍJ”›Ê
ŒËŒJKOJKY
JŠ‹ÊŠÏOOLÌKŽMÎŒKŒÎJNÜ™]\›–Ú
JÙ‹MJ™
œË
ËKJJ‹ŒŠÙ
™
ŒËJÚ
‹ŒŒW_K‹JKÊ
Ë
OOžÛ]JŽM‹XÊ‹ŒLÌŠJœËKŒŒÊË
›Ü™]\›–ÓX]œÚ[ŠÊŒ‹ŒÊÜŠŒ‹ŒMJÛ
Œ‹ÊJ™ŠÚ
‹ŒŽX]›X^
ŒMŒJ™[
›
ŠKŠØÊ‹LŠJK
™
ŒË[
Š‹ŒŠØÊ‹ÊW_K‹J‹ÍJ___Y[˜Ý[ÛˆUJŠ^Û]O[™]ÈÙNÙK›˜[YO[‹šYÛ]Z[
KËNKL
NÜ™]\›žÙÜ›Ý\™KXÚÊËK‹Ê^Û]O[ËšXY[™ËÏVÔ›ÊJK\ÌJJWKVÜÌJJK›ÊJWNÝ

ŠOOžÛ]OJKJJKŽKJLJJ‹JÙŠ‹ŒÌŠ”›ÊJ™
KÏXÖÌJJÛÌJœOXÖÌWJJÛÌWJœO\ÊËž
ÙËËžŠÛJK\ŽÜ™]\›–ÙËJÊŒJÚ
‹ŒMŠKW_K
Ë™˜YOÏÌJJ‹ÍÊ___Y[˜Ý[Ûˆ•JŠ^Û]O[™]ÈÙNÙK›˜[YO[‹šYÛ]Z[
KLËLËL
KÏZ[
KL‹ŒL
KOM[™]È
Ý˜[œÜ\™[ˆLÜXÚ]NŒ\Üš]NˆLKÚYNœÝÛÛÜŽˆˆÎN™M‹ÛYÛÛ“Ù™œÙ]ˆLÛYÛÛ“Ù™œÙ]˜XÝÜŽ‹L_JKÏ[™]ÈÙKO[™]È™J™]È›Ø]Ì\œ˜^JJ
ŽJKÊKœÙ]\ØYÙJ
NÜËœÙ]]šX]JœÜÚ][Ûˆ‹JNÛ]Ï[™]ÈYJËŠNÜ™]\›ˆËœ™[™\“Ü™\LËË™œ\Ý[PÝ[YHLKK˜Y
ÊKÙÜ›Ý\™KXÚÊŠ^Û]O[œš[™Ê›œÜ™XY[™˜YOÏÌKÏJK‹ÊOOžÛ]T›ÊJJ‹O\ÌJJJŽÜ™]\›–Ø‹Šž
Ø‹žŠÞJKY
ÝËW_KOLÙ›ÜŠ]OLÐONÐJÊÊY›ÜŠ]LÝŽÝŠÊÊ^Û]ÏPKÚJ‘™‹JJÌJKÚJ‘™‹O]JŠ‹KO]JŠŠÌJJ‹KÏYÊËKŒ
KÏYÊ‹KŒ
KYÊËKŒ
KÏYÊ‹KŒ
NÙ›ÜŠ]Ù–ÔËËË×JXKœÙ]VŠJÊË‹‹‘
_XK›™YYÕ\]OHL‹›ÜXÚ]O\
‹NKÊ
K‹ÊOOžÛ]PJ‘™‹ÌLŠÔ›ÊŠŒLJÐJJ‹ŒJÊILÏOOLÔ›ÊŠŒÊJ‹ŒŒ
NÜ™]\›ˆÊŠÝÊ‹ŒKJŠŒLÊÝŠŠŽŠËŒŠ”›ÊJJJKŒ
_K
‹ŽJK

K‹ÊOOžÛ][šXY[™ÊÐJŒ‹
ÝŠ‘™Š‹ŽMZ
ŠILÏOOLËŽ‹ŠKO]JŠŒMŠÐJ‹ŒŠÝÊŠILÏOOLËŒÎ‹ŒLŠJÔ›ÊŠŒÊÐJJ‹ŒJNÜ™]\›ˆÊ‹KŒLJÐJ‹ŒJ_K
‹ŽŠ___]˜\ˆÔÏ^ÈœØ[™Y[›™[Ž™UKœØ[™\Ý™X[HŽKœØ[™[\Ž›•KœØ[™ZÛšY™HŽ›ÕKœØ[™\ØØ\ˆŽšUKœØ[™YšY[Žœ•_NÝ˜\žÜÚ[ŽœÜËÛÜÎXËN—ÜËX^’]KZ[Ž–NKXœÎ’Ž_OSX]ÔÏ^Ø›[™[™Î–XK›[™\]X][ÛŽ•XK›[™Ü˜Î‘ØK›[™Ü˜Ð[N•ÜË›[™Ý[N™ÜßKYJ‹OLJOO›™]È
ØÛÛÜŽ›‹˜[œÜ\™[ˆLÜXÚ]N™K\Üš]NˆLK‹‹œÔË›[™Ý’L›ÙÎˆLKÚYNœÝJKŽOJ‹OLJOO›™]È
ØÛÛÜŽ›‹˜[œÜ\™[™OKÜXÚ]N™K›ÙÎˆLÚYNœÝJKÏJ‹OLJOO›™]È
ØÛÛÜŽ›‹˜[œÜ\™[™OKÜXÚ]N™K›]ÚY[™ÎˆLÚYNœÝJKœÏJ‹OLJOO’ŽJÜÊŠŒLËŒJÙJŒÌLKÊJÍÍNMLÊILNÝ˜\ˆÕO\TÏX›Ø]Ê™XÌÈ
^ÜYœ˜XÝ

‹ŒÌNÊÝ™XÌÊŒKŒMËŒLÊJNÜ
LMËŽÜ™]\›ˆœ˜XÝ
ž
œžJœžŠŠž
ÜžJÜžŠJNßB™›Ø]ŒÊ™XÌÈ
^Ý™XÌÈOY›ÛÜŠ
KYœ˜XÝ

NÙYŠ™ŠŠË‹L‹Š™ŠNÜ™]\›ˆZ^
Z^
Z^
ÊJKÊJÝ™XÌÊK
JK‹ž
KZ^
ÊJÝ™XÌÊK
JKÊJÝ™XÌÊKK
JK‹ž
K‹žJKZ^
Z^
ÊJÝ™XÌÊJJKÊJÝ™XÌÊKJJK‹ž
KZ^
ÊJÝ™XÌÊKJJKÊJÝ™XÌÊKKJJK‹ž
K‹žJK‹žŠNßB™›Ø]˜›J™XÌÈ
^Ü™]\›ˆMJ›ŒÊ
JËŒŽJ›ŒÊ
Œ‹ŒJÌËŠJËŒMŠ›ŒÊ
ŒÊÍËŠNßB™XÌÈ˜[\
›Ø]™XÌÈK™XÌÈ‹™XÌÈË™XÌÈ
^Ü™]\›ˆŒÌÏÛZ^
K‹
ŒËŠNšÛZ^
‹Ë
KŒÌÊJŒËŠN›Z^
ËZ[ŠK‹
KŠJŒËŠJNßXUOVÈˆØŽYL‹ˆÙ™˜LM‹ˆÙ™˜ÌŒØH‹ˆÙ™™ØÙˆ—K[O[O›™]ÈÙJ
KœÙ]Ý[J‹ØÊKZJ‹KXUKÏ^ßJOO›™]È
Ý˜[œÜ\™[ˆL\Üš]NˆLKÚYNœÝ‹‹œÔË›[™Ý™ÜË[šY›Ü›\ÎžÝžÝ˜[YNŒK˜YNžÝ˜[YNŒ_K™X[žÝ˜[YNœÕOÌNŒKNžÝ˜[YN[JÌJ_KŽžÝ˜[YN[JÌWJ_KÎžÝ˜[YN[JÌ—J_KžÝ˜[YN[JÌ×J_K‹‹›ßK™\^ÚY\Žˆ[šY›Ü›H›Ø]Ý˜\žZ[™È™XÌÈœ›‹ŽÝ˜\žZ[™È™XÌˆNÝ˜\žZ[™È›Ø]œÎÈŠÚTÊÈ›ÚYXZ[Š
^Ý™XÌÈ\ÜÚ][ÛŽÝO]]ŽÝ™XÍÏ[[Ù[X]š^
™XÍ
‹‹‹KŠNÝœÏYœ˜XÝ
Ëž
‹ŒLÊÛËžŠ‹ŒŽJJŽKŽÈŠÛŠÈœ\Ý™XÍÏ[[Ù[šY]ÓX]š^
™XÍ
KŠNÝ›[›Ü›X[X]š^
››Ü›X[ÝK]Ëž^ŽÙÛÔÜÚ][Û\›Ú™XÝ[Û“X]š^
ÎßH‹œ˜YÛY[ÚY\Žˆ[šY›Ü›H›Ø]˜YK™X[Ý[šY›Ü›H™XÌÈK‹ËÝ˜\žZ[™È™XÌÈœ›‹ŽÝ˜\žZ[™È™XÌˆNÝ˜\žZ[™È›Ø]œÎÈŠÚTÊÈ›ÚYXZ[Š
^Ù›Ø]OLKŽÝ™XÌÈÎÈŠÙJÈšYŠJ™˜YOŒŠY\ØØ\™ÚYŠ™X[‹JXÏ\ÝÊË™XÌÊ‹ŒŠJNÙÛÑœ˜YÐÛÛÜ]™XÍ
ËJ™˜YJNßHŸJK›O[™]È[ŠKJNÝ›K\Ù\‘]KšÙY\HLÝ˜\ˆ›O[™]ÈŠKKKŠNØ›K˜[œÛ]JK
NØ›K\Ù\‘]KšÙY\HLÝ˜\ˆ”Ï[OžZ
œž
Ï\Ú[ŠžJ‹]
ËŠÝœÊKŠJ‹ŒLÊœžNÈ‹™XÌˆO]™XÌŠKž
Œ‹‹LK‹KžJNÙ›Ø]Y˜›J™XÌÊKž
ŒKÊÝœÊŒË‹KžJŒ‹ŒË]
Œ‹‹œÊÝ
‹
JNÙ›Ø]ÏJK‹\KžJJŠMJËJœÛ[ÛÝÝ\
‹Œ‹KžJJNÙ›Ø]]ÊŒKŒKXXœÊKž
J‹ŽJÊ‹KLŠJŒKŒKKŒLŠœKžNØO\Û[ÛÝÝ\
Œ‹Œ‹
NØÏ\˜[\
Û[\

ŒKŒK‹KŠKK‹Ë
NÈ‹ŠKTÏ^Ë‹‹’ÝË‹‹™TË‹‹™K‹‹–UÛ[ÚÙN’Õ‹‹‰‹‹›K‹‹›ÔË‹‹œKœÜYš\™HŠŠ^Û]O[™]ÈÙKH™›Ø]Y˜›J
ŒKÊÝ™XÌÊœË]
Œ‹
‹ÊJNÜ
LKŠÊ‹KJJ‹MNÜžJÏ[X^
‹žJJŠŠ‹ÍJNÈ‹Ï^Z
™›Ø]XXœÊÝ
›Ü›X[^™J›ŠK›Ü›X[^™JŠJJNÙ›Ø]Y˜›Jœ
Œ‹ŒÊÝ™XÌÊœË]
ŒË‹
JNÙ›Ø]YŠ‹ÌŠÊ‹KJJŒKŒMKKŒNØO\Û[ÛÝÝ\
ŒŒË
NØÏ\˜[\
Û[\

‹ŽMK‹KŠKK‹Ë
NÈŠKO^Z
™›Ø]XXœÊÝ
›Ü›X[^™J›ŠK›Ü›X[^™JŠJJNÙ›Ø]Y˜›Jœ
ŒËŒJÝ™XÌÊ]
ŒKŒË]
Œ‹‹œÊJNÙ›Ø]YŠ‹ŽJÊ‹KJJ‹ÊËŒLŽØO\Û[ÛÝÝ\
ŒKK
NØÏ\˜[\
Û[\

ŒKŒ‹KŠK‹ËË
NÈŠK[™]ÈYJ›KÊKÏ[™]ÈYJ›KJNÜ™]\›ˆ‹œØØ[KœÙ]ØØ[\ŠKŒLŠKËœØØ[KœÙ]ØØ[\ŠŽ
K‹œ™[™\“Ü™\LËËœ™[™\“Ü™\MK˜Y
‹ÊKÙÜ›Ý\™KXÚÊKÊ^ÛË[šY›Ü›\Ë˜[YOZK[šY›Ü›\Ë˜[YOXËË[šY›Ü›\Ë™˜YK˜[YOZK[šY›Ü›\Ë™˜YK˜[YOXK™˜YOÏÌ___KœÜXÛÝYŠŠ^Û]O[™]ÈÙK^Z
™›Ø]Y˜›J
ŒKŠÝ™XÌÊœË
‹K]
‹ŒÍJJNÜ
LKŠÊ‹KJJ‹ŽÈ‹™›Ø]XXœÊÝ
›Ü›X[^™J›ŠK›Ü›X[^™JŠJJNÙ›Ø]Y˜›Jœ
Œ‹ŒJÝ™XÌÊœË
‹Ë
‹
JNÙ›Ø]YŠ‹ÍJÊ‹KJJŒKŒNØO\Û[ÛÝÝ\
ŒL‹K
J‹ŽLÎØÏ\˜[\
Û[\
‹KŠKK‹Ë
NÈ‹‹˜ÛÛßÈˆÌLLˆ‹ˆÌMÌMÌØH‹ˆÌ˜Ì˜MXÈ‹ˆÍŽL—JKÏ[™]ÈYJ›K
NÜ™]\›ˆËœ™[™\“Ü™\LËK˜Y
ÊKÙÜ›Ý\™KXÚÊKŠ^Ý[šY›Ü›\Ë˜[YO\‹[šY›Ü›\Ë™˜YK˜[YOZK™˜YOÏÌ___KœÜX\›HŠŠ^Û]Ï[™]È
KKKL‹Œ‹L
KO[Ë˜]šX]\ËœÜÚ][Û‹[™]È›Ø]Ì\œ˜^JK˜ÛÝ[
ŒÊKÏVÛ™]ÈÙJˆÍÙLÎŠK™]ÈÙJˆØMŒÙÈŠWKO[™]ÈÙJˆÙMØŒØMŠKÏ[™]ÈÙNÙ›ÜŠ]LØLŒŽØŠÊÊY›ÜŠ]OLÞOLLŽÞJÊÊ^Û]O^KÌLŠ—ÜÊŒ‹Ï]XÊJNØË˜ÛÜJÖÌJK›\œ
ÖÌWKJËJœÜÊŠŒKŽJÞJŒ‹ŒÊJKÏ‹I‰˜Ë›\œ
KÍJK‹œÙ]
ØËœ‹Ë™ËË˜—K
ŠŒLÊÞJJŒÊ_[ËœÙ]]šX]J˜ÛÛÜˆ‹™]È™J‹ÊJNÛ][™]È
Ý™\^ÛÛÜœÎˆLJK[™]ÈYJË
K[™]ÈÙNÚ™œ\Ý[PÝ[YHLK˜Ø\ÝÚYÝÏHL˜Y

NÛ][™]È
KŒ‹ŒËJKOTÊˆÙŒØÙ˜ÌŠKV×NÙ›ÜŠ]LØŒŽØŠÊÊ^Û]O[™]ÈYJ‹JNÙ˜Y
JKœ\Ú
J_[]Ï[™]ÈKO[™]ÈKO[™]ÈJK
K[™]È]Ï[™]È]Ü™]\›žÙÜ›Ý\™XÚÊ‹J^Û]OX‹\ÏÌKÏX‹˜™[™ÏLÍQOžÛ]JŒÍJÌŠ”ÊJ‘
‘R]JKŒŠJŒËÜ™]\›–ÜÜÊJŒKÊÑ

Ê‹œÙYY
JJŒ‹ŒJ‘
ŠKKŠ”ÊKMJÓJ—ÊŠKŠ”Ê‘
‘
JŠKKŒLŠ”
KU
•
ŒKŽJ”ËÊ‹Š”
‘
Õ
•
ŠKŒÊÌŠ”ÊJŠÏ‹ŒOÌN‹KJW_KÏQOŠ‹ŒÍJŠKQ
JŠ‹Ž
ËŒMŠJŠJËŒLŠŠ‹š\
JNÙ›ÜŠ]LÑLŒŽÑ
ÊÊ^Û]LKQÌŒ‹^

KO^
NJK
ËŒŠJK^
]JKŒŠJNÛKœÙ]
VÌKP–ÌKVÌWKP–ÌWKVÌ—KP–Ì—JK››Ü›X[^™J
K‹œÙ]œ›ÛU[š]™XÝÜœÊKJNÛ]PÊ
NÙ›ÜŠ]LÔLLŽÔŠÊÊ^Û]ÏT‹ÌLŠ—ÜÊŒŽÙËœÙ]
ÜÊÊJž‹XÊÊJžŠK˜\T]X]\›š[ÛŠŠKKœÙ]VŠ
ŒLÊÔ‹ÌJÙËžÌWJÙËžKÌ—JÙËžŠ__ZK›™YYÕ\]OHLË˜ÛÛ\]U™\^›Ü›X[Ê
K™[Z\ÜÚ]™KœÙ]‘ÐŠJŠ‹š\
KŒMŠŠ‹š\
KŒJŠ‹š\
JK™›Ü‘XXÚ


OOžÛ]KŒMŠËÍŠ“X]™›ÛÜŠÌŠKÌLKO^

K^

ËŒŠKPÊ
KT	LÌN‹LNÛKœÙ]
–ÌKQVÌK–ÌWKQVÌWK–Ì—KQVÌ—JK››Ü›X[^™J
K‹œÙ]œ›ÛU[š]™XÝÜœÊKJKËœÙ]
ŠžŠ‹‹Š‹ŽJK˜\T]X]\›š[ÛŠŠKœÜÚ][Û‹œÙ]
VÌJÙËžVÌWJÙËžKVÌ—JÙËžŠKËœÙ]œ›ÛP^\Ð[™ÛJ™]ÈJK
KÜËÌŠKœ]X]\›š[Û‹˜ÛÜJŠK›][\JÊKœØØ[KœÙ]
Š‹Œ‹KŠ‹ŒŠ_J___KœÜYÛÝÈŠŠ^Û]O[™]ÈÙK[‹[ˆÍ™™˜ÍŽÚYŠ‹œÚYJ^Û]Ï[™]ÈYJ™]ÈŠ‹œÚYKÌË
KŽJˆÌÌMYˆ‹ŠJNÛË›X]\šX[™\Üš]OHLKËœ›Ý][Û‹žKWÜËÌ‹ËœÜÚ][Û‹žOKKŒ‹Ëœ™[™\“Ü™\L‹K˜Y
Ê_Y›ÜŠ]ÛËW[Ù–ÖËŒÍKWKËÍKKÌKKŒM—WJ^Û][™]ÈYJ™]ÈŠËŒ
KYŠJJNÜ‹œ›Ý][Û‹žKWÜËÌ‹‹œÜÚ][Û‹žOKŒŠ›Ë‹œ™[™\“Ü™\LËK˜Y
Š_\™]\›žÙÜ›Ý\™KXÚÊ
^ß__KœÜ\ÛXˆŠŠ^Û]O[™]ÈÙKTÊˆÍ˜MÎXHŠKÏTÊˆÙNÌˆŠKO[™]ÈYJ™]È[Š‹KŽJK
NÚKœÜÚ][Û‹žOKKK˜Y
JNÙ›ÜŠ]LÜÎÜŠÊÊ^Û]Ï[™]ÈYJ™]È[ŠËŒKŽMJKÊNÜËœÜÚ][Û‹žOKŒŒŠËŒŽ
œ‹K˜Y
Ê_\™]\›žÙÜ›Ý\™KXÚÊŠ^ÙKœØØ[KžOSX]›X^
Œ‹
‹šYÚŠJŠ‹™Ü›ÝÛÏÌJJ___KœÜY›[Y\ÈŠŠ^Û]O[™]ÈÙK[‹›ŸŒ‹ÏV×KO\”Ê
NÙ›ÜŠ]LÜÜŠÊÊ^Û]Ï[™]ÈÙKO[™]ÈYJ›KJNØKœØØ[KœÙ]
KË‹ŽKJKKœ™[™\“Ü™\LËË˜Y
JKK˜Y
ÊKËœ\Ú
Ê_\™]\›žÙÜ›Ý\™KXÚÊ‹Ê^ÚK[šY›Ü›\Ë˜[YO\ËK[šY›Ü›\Ë™˜YK˜[YO\‹™˜YOÏÌNÛ]O\‹œš[™ÏÏÌKÏ\‹šYÚNÛË™›Ü‘XXÚ


OOžÛ]ZÝ
—ÜÊŒŠÊ‹œÜ[Ÿ
JœËXJŠŽŠËŒŠœœÊ
JNÛœÜÚ][Û‹œÙ]
ÜÊ
J™‹
‹˜Û[XŸ
JŠ
ÊŒKŒÊÜœÊÊJILJKXÊ
J™ŠKœ›Ý][Û‹œÙ]
KŒL‹
×ÜÊ‹JŠ	LŠK
NÛ]OJMJËMJ’ŽJÜÊÊŠÊÌÊœœÊ
JJÚ
Œ‹ŒÊJJJ˜ÎÛœØØ[KœÙ]
‹ÚY_KKJ_J___KœÜX›ÛŠŠ^Û]O[™]ÈÙKLMÏJË
OOžÛ][™]ÈÙNÙœÙ]]šX]JœÜÚ][Ûˆ‹™]È™J™]È›Ø]Ì\œ˜^J

ŒN
KÊKœÙ]\ØYÙJ
JNÛ][™]ÈYJYŠË
JNÜ™]\›ˆ‹™œ\Ý[PÝ[YHLK‹\Ù\‘]KÏZK˜Y
ŠKŸKO[‹š[šÏOOH˜ÛÜ\ˆÖÛÊˆÙLYˆ‹KŽ
KÊˆÙ™˜˜Îˆ‹Ž‹ŒÌŠKÊˆÙ™™ÙNH‹KŒLÊWN–ÛÊˆÌÙŽ™ˆ‹ŒÎÊKÊˆÎY™Ù™ˆ‹ÍKŒÊKÊˆÙ™™™™™ˆ‹KŒJWKKLKÏV×KOJË
OOžÛ]XË™Ù[ÛY]žK˜]šX]\ËœÜÚ][Û‹Z˜\œ˜^KLOXË\Ù\‘]KÎÙ›ÜŠ]Ùˆ
Y›ÜŠ]ÏLNÙÏ›[™ÝÙÊÊÊ^Û]ÛKWOVÜÙËLWKÙ×WKPK˜ÛÛ™J
KœÝXŠJKÏ[™]ÈJ]‹ž‹‹ž
K››Ü›X[^™J
K›][\TØØ[\ŠJœÊK[™]ÈJJœË
NÙ›ÜŠ]HÙ–ÝË—JY›ÜŠ]HÙ–ÛK˜ÛÛ™J
K˜Y
JKK˜ÛÛ™J
KœÝXŠJKK˜ÛÛ™J
K˜Y
JKK˜ÛÛ™J
K˜Y
JKK˜ÛÛ™J
KœÝXŠJKK˜ÛÛ™J
KœÝXŠJWJ^ÚYŠY›[™Ý
\™]\›ŽÙÙŠÊ×OSKžÙŠÊ×OSKžKÙŠÊ×OSKžŸ_XË™Ù[ÛY]žKœÙ]˜]Ô˜[™ÙJ‹ÌÊK›™YYÕ\]OHLNÜ™]\›žÙÜ›Ý\™KXÚÊË
^ÙKœ›Ý][Û‹œÙ]

KKœØØ[KœÙ]
KKJNÛ]XË™˜YOÏÌNÚYŠVÌK›X]\šX[›ÜXÚ]OKŒÎ
™‹VÌWK›X]\šX[›ÜXÚ]OKŽJ™‹VÌ—K›X]\šX[›ÜXÚ]OY‹X]™›ÛÜŠ
ŒŠOOO\Š\™]\›ŽÜSX]™›ÛÜŠ
ŒŠNÛ]O[™]ÈJËž‹XËž
ËžLÏÚ
KZËžŒ‹XËžŠK]K›[™Ý

_KÏJËš˜YÏÏËŒJJœOJË‹KKÊOOžÛ]ÏVÝ×NÙ›ÜŠ]LNÞNÞ
ÊÊ^Û]Ï]Ë˜ÛÛ™J
K›\œ
‹ÞJNÐËž
ÏJX]œ˜[™ÛJ
KKJJ“KËžJÏJX]œ˜[™ÛJ
KKJJ“KËžŠÏJX]œ˜[™ÛJ
KKJJ“KËœ\Ú
Ê_\™]\›ˆËœ\Ú
ŠKËÏTËßKO[J™]ÈKKLËËËœÚ^™_JKVÐWNÙ›ÜŠ]ÏLÝÏ
Ë™›ÜšÜÏÏÌÊNÝÊÊÊ^Û]PVÌŠÓX]™›ÛÜŠX]œ˜[™ÛJ
JŠK›[™ÝLÊJWKOX‹˜ÛÛ™J
K˜Y
™]ÈJ
X]œ˜[™ÛJ
KKJJœ
‹ŒÍK
X]œ˜[™ÛJ
KKŠJœ
‹ŒK
X]œ˜[™ÛJ
KKJJœ
‹ŒÍJJNÝ‹œ\Ú
J‹KÊ‹‹
ËœÚ^™_JJ‹JJ_Y›ÜŠ]ÈÙˆJXJËŠ___KœÜ\Ú\™ŠŠ^Û]O[™]ÈÙK[™]ÈYJ™]ÈÊŒÍ‹ËJKÊˆØ™™XY™ˆ‹ŽLŠJKÏ[™]ÈYJ™]ÈÊŒMË‹ŒK
KŽJˆÙ™™™™™ˆŠJKO[™]ÈYJ™]ÈÊ‹ËŒËJKYŠˆÍNŽ™ˆ‹ŒŽ
JNÙ›ÜŠ]ˆÙ–ÝËWJ\‹œ›Ý][Û‹žWÜËÌ‹K˜Y
ŠNÜ™]\›žÙÜ›Ý\™KXÚÊ‹Ê^ÙKœ›Ý][Û‹ž\Êß__KœÜXØ\ÙHŠŠ^Û]O[™]ÈÙNÙ›ÜŠ]ÏLÛÏNÛÊÊÊ^Û]OL‹ŒŠÌ‹Ž
œœÊÊK[™]ÈYJ™]ÈÊŒŠËŒÊœœÊËŠKKJKÊÉLÏÈˆØNYY˜HŽˆˆÙNY˜™™ˆ‹ÌŠJKÏ[Ê‹ÎÜ‹œÜÚ][Û‹œÙ]
ÜÊÊJ‹ŽMKJ‹‹XÊÊJ‹ŽMJK‹œ›Ý][Û‹œÙ]
XÊÊJ‹ŒŒ‹\ÜÊÊJ‹ŒŒŠKK˜Y
Š_[][™]ÈYJ™]È
KŒMKKÊKÊˆÎ™™ˆ‹ŒÍŠJNÜ™]\›ˆœÜÚ][Û‹žOL‹ŒKK˜Y

KÙÜ›Ý\™KXÚÊ
^ß__KœÜYœ›ÜÝŠŠ^Û]O[™]ÈÙK[™]ÈYJ™]ÈŠK
KYŠˆÎY™Ù™ˆ‹ŒÍ
JKÏ[™]ÈYJ™]È[ÊŽKK
KYŠˆÙ™™™™™ˆ‹ŠJNÙ›ÜŠ]HÙ–Ý×JXKœ›Ý][Û‹žKWÜËÌ‹KœÜÚ][Û‹žOKŒŒ‹Kœ™[™\“Ü™\L‹K˜Y
JNÛ]OV×KTÊˆØÙYY™ˆŠKÏTÊˆÙ™™™™™ˆŠNÜ‹™[Z\ÜÚ]™KœÙ]
ˆÍŽ˜NŠKË™[Z\ÜÚ]™KœÙ]
ˆÍÙ˜Œ˜ØÈŠNÙ›ÜŠ]OLØOMØJÊÊ^Û]Ï[™]ÈYJ™]ÈÊŒËK
KILÏÜŽœÊNÙK˜Y
ÊKKœ\Ú
Ê_\™]\›žÙÜ›Ý\™KXÚÊKË
^Û]XKœš[™ÎÝœØØ[KœÙ]
JKËœØØ[KœÙ]
JKK™›Ü‘XXÚ

‹JOOžÛ]]JŒ‹ÏY
“X]œÜ\

JËJKÍM
KOJJÌKŽJœœÊJJJŠKšYÚÏÌJJ–NJK]J
K™Ü›ÝÛÏÌJJŒK‹YËÙ
‹ŠJKO\ÜÊ
J™Ë]XÊ
J™ÎÙ‹œÜÚ][Û‹œÙ]
K
Kž
ÐKKžŠÝŠK[
ÛJ‹‹ŠK‹œØØ[KœÙ]
JËJœœÊK
K]JŒKJKJËJœœÊKJJK‹œ›Ý][Û‹œÙ]
ÜÊJJ‹ŒËKXÊJJ‹ŒÊ_J___KœÜ]Ø]™HŠŠ^Û]O[™]ÈÙKLÍÏV×KO[‹[ŸˆÙ™™™™™ˆ‹\”ÊÛ‹[ˆÙ™™™™™ˆ‹‹[ˆÙ™™™™™ˆ‹KWJNÙ›ÜŠ]ÏLÜÏÜÊÊÊ^Û]O[™]ÈÙKÏ[™]ÈYJ›KŠNØËœØØ[KœÙ]
‹ŒKËŒ‹JKËœ™[™\“Ü™\LËK˜Y
ÊKK˜Y
JKËœ\Ú
J_\™]\›žÙÜ›Ý\™KXÚÊËKË
^Ü‹[šY›Ü›\Ë˜[YOXK‹[šY›Ü›\Ë™˜YK˜[YO\Ë™˜YOÏÌKË™›Ü‘XXÚ


OOžÛ]YÝ
—ÜÊŒ‹O\ÜÊŠJœËœš[™Ë]XÊŠJœËœš[™ÎÚœÜÚ][Û‹œÙ]
K]JM‹NJ‹
Ëž
ÝKËžŠÜ
KXÊJK
Kœ›Ý][Û‹œÙ]
ŒÍK‹
KœØØ[KœÙ]
]J‹Ëœš[™Ê‹ŒMÊK
ËšYÚJJŠÊËJ’ŽJÜÊJŒLÊÙ
ŒKÊJJKJ_J___KœÜX›YHŠŠ^Û]O[™]ÈÙKVÔÊˆÙM˜ÌØHŠKÊˆØŽNMŠKYŠˆÙ™™ŒŽ‹
WNÙ›ÜŠ]LÜÎÜŠÊÊ^Û]Ï[™]ÈÚKOMKKŒŠœ‹ÏL‹ËKŒN
œŽÜË›[Ý™UÊXË
KËœ]XY˜]XÐÝ\™UÊXÊ‹J‹ŒÍKÊ‹MKJKËœ]XY˜]XÐÝ\™UÊÊ‹ÍKJ‹Ë
NÛ][™]ÈYJ™]È˜JËŠKÜ‰L—JNÛœ›Ý][Û‹žOKWÜËÌ‹œÜÚ][Û‹œÙ]

‹LÊJ‹ŒMËKŒË\Š‹ÍJKK˜Y

_[]Ï[™]ÈYJ™]ÈŠŒ‹JKÌ—JNÛËœÜÚ][Û‹œÙ]
‹KJKK˜Y
ÊNÛ]OV×NÙ›ÜŠ]LÜŽÜŠÊÊ^Û]Ï[™]ÈYJ™]ÈXÊŒMŠËŒMŠœœÊŠJKÜ‰L—JNÙK˜Y
ÊKKœ\Ú
Ê_\™]\›žÙÜ›Ý\™KXÚÊ‹Ê^ÚK™›Ü‘XXÚ

KÊOOžÛ]JÊŒKÊÜœÊÊJILNØKœÜÚ][Û‹œÙ]

œÊËŠKKJJŠŠÍJ›
KŒÊÍ
›
ŠK[
JŒÊœœÊËÊKLKMÊ›
_J___KœÜ]Ú\Ý\ˆŠŠ^Û]O[™]ÈÙKV×KÏVÛ‹[ŸˆÍÙXL˜È‹‹[ŸˆØNØŒÙH‹‹[ˆÙXŽ‹ˆÙ™™ŒÙˆ—NÙ›ÜŠ]ÜËK×[Ù–ÖÍKŽKWKÌËŽKKK×WJ^Û]^Z
™›Ø]O\žKÌLËŽÜž
Ï\Ú[Š
Œ‹
ÞJŠJŒKŒJžNÜžŠÏXÛÜÊ
Œ‹ŠÞJŠJŒKŒJžNÜžŠLKŠËŒMŠŠ˜›J™XÌÊžŠ‹ŒËJK‹]
JKKJNÈ‹™›Ø]O]œžKÌLËŽÙ›Ø]O]Kž
‹ŒŽÌŽÙ›Ø]Ï]JŒ‹ŠÞJŒMK‹]
ˆŠÊÊŽ
KÑš^Y
JJÈŽÙ›Ø]Y˜›J™XÌÊÛÜÊÊJŒK
ÝœËJ‹‹]
ŒKŒ‹Ú[ŠÊJŒK
JNÙ›Ø]˜[™KJËJœÚ[ŠÊŒ‹ŠÛŠKŠNÙ›Ø][Š‹ÍJØ˜[™
‹ŽØO\Û[ÛÝÝ\
ŒËŒ‹
JœÛ[ÛÝÝ\
K‹Ì‹JJŠMJËJœÛ[ÛÝÝ\
‹ŒKJJJ‹ŽLŽØÏ\˜[\
Û[\

‹ŽMKKŒ‹KŠKK‹Ë
NÈ‹ÊK[™]È
ËKLËÌNL
NÚ˜[œÛ]J‹K
NÛ][™]ÈYJ
NÙœ™[™\“Ü™\LËK˜Y

Kœ\Ú

_[]OV×KTÊ‹[ˆÙXŽŠNÙ›ÜŠ]ÏLÜÏÍÜÊÊÊ^Û]O[™]ÈYJ™]ÈXÊŒMŠËŒ
œœÊÊJKŠNÙK˜Y
JKKœ\Ú
J_\™]\›žÙÜ›Ý\™KXÚÊËJ^Ù›ÜŠ]ÈÙˆ
XË[šY›Ü›\Ë˜[YOXNÚK™›Ü‘XXÚ

Ë
OOžÛ]JJ‹Ž
ÜœÊ
JILKXJÊÛ
Œ‹ŒKLKŠÍKŒŠšØËœÜÚ][Û‹œÙ]
ÜÊ
J™‹LÊšXÊ
J™ŠKËœ›Ý][Û‹œÙ]

ŒKŒË
_J___KœÜ\]ŠŠ^Û]O[™]ÈÙKV×KÏTÊˆØØXLXH‹ŽJKOTÊˆÎ˜LÍÈ‹ŽJK[™]ÈYJ™]ÈŠK
KŽJˆØMMÙH‹ÌŠJNÜ‹œ›Ý][Û‹žKWÜËÌ‹‹œÜÚ][Û‹žOKŒM‹K˜Y
ŠNÙ›ÜŠ]ÏLÜÏŒŽÜÊÊÊ^Û]O[™]ÈYJ™]ÈÛŠŒLŠËŒÍŠœËŒLËËM‹ŒJKÉLÛÎšJNØKœ›Ý][Û‹žKWÜËÌŽÛ]Ï[™]ÈÙNØË˜Y
JKËœÜÚ][Û‹žOKŒŠËŒLŠœËK˜Y
ÊKœ\Ú
Ê_\™]\›žÙÜ›Ý\™KXÚÊËJ^Û]Ï\Ëœš[™ÎÙKœØØ[KœÙ]
ËKÊK™›Ü‘XXÚ


OO›œ›Ý][Û‹žOXJŠ‹‹KŒJš
JÚ
ŒKŒÊ___KœÜ\Ü\šÜÈŠŠ^Û]O[™]ÈÙKUYŠ‹[ˆØÙYY™ˆ‹ŽMJKÏV×NÙ›ÜŠ]LÜMŽÜŠÊÊ^Û]Ï[™]ÈYJ™]È[ŠŒËŒËJK
NÙK˜Y
ÊKËœ\Ú
Ê_[]OKLNÜ™]\›žÙÜ›Ý\™KXÚÊ‹Ê^ÚYŠX]™›ÛÜŠÊŒŒŠOOOZJ\™]\›ŽÚOSX]™›ÛÜŠÊŒŒŠNÛ]O\‹œš[™ßKŒÎÙ›ÜŠ]ÈÙˆÊ^Û]SX]œ˜[™ÛJ
JËSX]œ˜[™ÛJ
JKŽØËœÜÚ][Û‹œÙ]
ÜÊ
J˜J“X]œ˜[™ÛJ
KXÊ
J˜J“X]œ˜[™ÛJ
JKËœ›Ý][Û‹œÙ]
X]œ˜[™ÛJ
JËX]œ˜[™ÛJ
JË
KËœØØ[KžKJÓX]œ˜[™ÛJ
JŒKß____KÔÏ[OˆHXTÖÛ—NÙ[˜Ý[ÛˆÊŠ^Û]OXTÖÛ‹šÚ[™JŠKYK™Ü›Ý\Ü™]\›žÙÜ›Ý\Ü[™KXÚËYŠ
OO˜]™\œÙJÏOžÛË™Ù[ÛY]žI‰ˆ[Ë™Ù[ÛY]žK\Ù\‘]KšÙY\	‰›Ë™Ù[ÛY]žK™\ÜÜÙJ
KË›X]\šX[Ë™\ÜÜÙJ
_J__]˜\ˆÕOVÖËM‹Í‹NŽKKŒ—KËLËŽKKŽKŒÌ‹ŽMK×KËL‹‹Œ‹ŒKŒL‹K×KËKMK‹ŒKŒKKŒN‹ŒÎWKÌKŒŒKKŽŒÌKKŒ‹‹Œ×KÌ‹ËKŒN‹KŒÍ‹KÌWKÍ‹ŒNÎKKÌ‹KŽL×WNÙ[˜Ý[ÛˆJÛ‹KËWJ^Ü™]\›–ÖËYJ‹Ì‹—KÙJ‹Ì‹—KÙKÊ‹Ž—KÙJ‹ËË—KÌK—KËYJ‹ËË—KËYKÊ‹Ž—W_Y[˜Ý[Ûˆ•J
^Û]XÕK›X\
JKOV×KV×KÏVÈˆÌÍMNÈ‹ˆÍŽMXØH‹ˆØL™™Œ‹ˆØ™YY™ˆ‹ˆÎØÍYH‹ˆÍM˜ÍH‹ˆÌÍMNÈ—K›X\
ÏO›™]ÈÙJÊJNÙ[˜Ý[ÛˆJËKË
^ÙKœ\Ú
‹‹œË‹‹˜K‹‹˜ÊNÙ›ÜŠ]LÚÎÚ
ÊÊ]œ\Ú
œ‹™Ë˜Š_Y›ÜŠ]ÏLNÜÏ‹›[™ÝÜÊÊÊ^Û]O[–ÜËLWKÏ[–Ü×NÙ›ÜŠ]LÛK›[™ÝÛ
ÊÊ^Û]J
ÌJIXK›[™Ý[ÖÛNÚJVÛKVÚKÖÚK
KJVÛKÖÚKÖÛK
__Y›ÜŠ]ÈÙ–Û–ÌK‹˜]
LJWJ^Û]OVÌŽÖÌVÌ—WNÙ›ÜŠ]ÏLØÏË›[™ÝØÊÊÊZJKÖØ×KÖÊÊÌJI\Ë›[™ÝKÖÊÊÌJI[Ë›[™ÝJ_[][™]ÈÙNÜ™]\›ˆ‹œÙ]]šX]JœÜÚ][Ûˆ‹™]È™JKÊJK‹œÙ]]šX]J˜ÛÛÜˆ‹™]È™JÊJK‹˜ÛÛ\]U™\^›Ü›X[Ê
KÙÎœ‹š[™ÜÎ›Ÿ_Y[˜Ý[Ûˆ”Ê
^Û][™]ÈÙKÙÎ™Kš[™ÜÎOY•J
KÏ[™]ÈYJK™]È
Ý™\^ÛÛÜœÎˆL[Z\ÜÚ]™NˆˆÌMÌÍˆ‹Ú[š[™\ÜÎ‹›]ÚY[™ÎˆL˜[œÜ\™[ˆLÜXÚ]N‹Ž\Üš]NˆLKÚYNœÝJJNÛËœ™[™\“Ü™\LÎÛ]OV×NÙ›ÜŠ]HÙ–ÌK‹WJY›ÜŠ]ÈÙ–ÖÍ‹WKÍKKÍ×KÌË—WJ^Û]]ØWVØÖÌWK]ØWVØÖÌWWNÚKœ\Ú
ÌKÌWJËŒÍKÌ—KÌKÌWJËŒÍKÌ—J_Y›ÜŠ]HÙ–ËLKWJ^Û]ÏXJŒKLŽÚKœ\Ú
ËKLËŽKËKKMKËKKMKJ‹ŽŒ‹‹ŽJ_[][™]ÈÙNÜ‹œÙ]]šX]JœÜÚ][Ûˆ‹™]È™JKÊJNÛ]Ï[™]ÈJ‹™]È›ÊØÛÛÜŽˆˆÙY™™™ˆ‹˜[œÜ\™[ˆLÜXÚ]N‹Ž\Üš]NˆL_JJNÜ™]\›ˆËœ™[™\“Ü™\M‹˜Y
ËÊKÙÜ›Ý\›‹š[YNˆL_]˜\ˆUOSX]”JŒ‹TÏVÖÈ™›Ü™X\›JÈ‹ŒKLWKÈš[™
È‹ŒŒËŒKÈ\\ŠÈ‹ŒÌ‹ŒWKÈ˜Ú\Ý‹KŽKÈšXY‹ËMKÈ\\‹H‹ŒÌ‹NWKÈ™›Ü™X\›KH‹ŒKKÈYÚ
È‹ŒÎÍKÈYÚH‹ŒÎÍKÈœÚ[ŠÈ‹ŒŽKŒ×KÈœÚ[‹H‹ŒŽKŒ×WKO^ØÚ\Ý‹ŒKXY‹ŒMßKÛO[™]È[ŠK
NÝÛK\Ù\‘]KšÙY\HLÙ[˜Ý[ÛˆÊ‹KÊ^Û]O[™]ÈYJÛKŠNÜ™]\›ˆKœ™[™\“Ü™\LLKKœ›Ý][Û‹žO[ËKœØØ[KœÙ]
KJ‹Î
K_Y[˜Ý[ÛˆÊŠ^Û]O[‹\Ù\‘]K˜›Û™\Ë[™]È
ØÛÛÜŽˆˆØNÙ™HŸJKÏV×NÛ‹˜]™\œÙJOžÙš\ÔÚÚ[›™YY\Ú	‰›Ëœ\Ú
Ü\™ÜšYÚ[˜[™›X]\šX[J_JNÛ]O[™]È
ØÛÛÜŽˆˆÙY˜™™ˆ‹˜[œÜ\™[ˆL\Üš]NˆLKÜXÚ]N‹ŽMJK[™]È
ØÛÛÜŽˆˆÍŒXÎYH‹[Z\ÜÚ]™NˆˆÌNMÌˆ‹Ú[š[™\ÜÎN›]ÚY[™ÎˆL˜[œÜ\™[ˆLÜXÚ]N‹ŒK\Üš]NˆL_JKÏ[™]È
ØÛÛÜŽˆˆÙ˜™™ˆ‹˜[œÜ\™[ˆLÜXÚ]N‹Ž‹\Üš]NˆL_JKO[™]È
ØÛÛÜŽˆˆÙYÙMÌˆ‹˜[œÜ\™[ˆLÜXÚ]N‹ŽLË\Üš]NˆL_JKÏV×KV×KV×NÙ›ÜŠ]LÙTË›[™ÝÙ
ÊÊ^Û]Ù‹KO]TÖÙKÏYVÙ—NÚYŠYÊXÛÛ[YNÛ]OYVÙ—OÏË\
‹MËOYÊ‹JŠOOLÌËNŒK
K
ŠOOLÌ‹ŒNŒKÊKÊÙ
NÐKœÜÚ][Û‹œÙ]
OOLËŒŒÎŒKOOLËŒŽŒ
KKš\ÚX›OHLKË˜Y
JKœ\Ú
ÚN™Y\Ú_JNÛ]V×NÙ›ÜŠ]LØŽØŠÊÊ^Û]OJŠËŒÊ™
JUKÍ‹OYÊ	LÜÎšKŒŒJØ‰LÊ‹ŒÌËŒMÊÊ
ØŠIM
‹ŒJNÓKœÜÚ][Û‹œÙ]
X]˜ÛÜÊJJKJËŒLÊ“X]œÚ[Š
ØŠŒ‹ŒJKX]œÚ[ŠJJJKKœ›Ý][Û‹žSX]œÚ[ŠJJ‹ŽK\]SX]š^

K‹œ\Ú
ÛK˜ÛÛ™J
K˜\SX]š^
K›X]š^
J_[]Ï[™]ÈYJJŠK	LÜÎšJNÝËœ™[™\“Ü™\LLKËš\ÚX›OHLKË˜Y
ÊKËœ\Ú
ÚN™Y\ÚßJNÙ›ÜŠ]ˆÙˆŠX‹™\ÜÜÙJ
NÚYŠJŒŠJY›ÜŠ]LØÎØŠÊÊ^Û]O[™]ÈYJÛKJNÞKœÜÚ][Û‹œÙ]
ŒJÊ‹LJJJŒKŒKJÜ
ŠMKKŽJ˜ŠKJŒ‹ŽN
KKœØØ[KœÙ]
ŒLK
‹ËŒŠKKœ›Ý][Û‹žKŠŠ‰LËLNŒJKKœ™[™\“Ü™\LL‹Kš\ÚX›OHLKË˜Y
JKœ\Ú
J__\™]\›žÜÚÝÊL
^Ù›ÜŠ]ÚNKY\Úœ[ÙˆÊ\š\ÚX›OYŒ	‰ŠOOL_OßLÊNÙ›ÜŠ]ÚNKY\Úœ[Ùˆ
\š\ÚX›OYOOLßOOL‰‰OOOLÙ›ÜŠ]Ü\KÜšYÚ[˜[œ[ÙˆÊ]K›X]\šX[YOOLÏÝœØK›ÜXÚ]OKŽ
™ŽÙ›ÜŠ]HÙˆ
]Kš\ÚX›OYOOL‰‰™ŒKÛÝ[Ê
^Ü™]\›žÙœ›ÜÝ˜Ë™š[\ŠO™›Y\Úš\ÚX›JK›[™ÝÚ[›™š[\ŠO™›Y\Úš\ÚX›JK›[™ÝÜ˜XÚÜÎš™š[\ŠO™š\ÚX›JK›[™Ý_K\ÜÜÙJ
^Ù›ÜŠ]ÛY\Ú™[ÙˆÊYœ™[[Ý™Qœ›ÛT\™[

K™Ù[ÛY]žK™\ÜÜÙJ
NÙ›ÜŠ]ÛY\Ú™[Ùˆ
Yœ™[[Ý™Qœ›ÛT\™[

NÙ›ÜŠ]Ùˆ
Yœ™[[Ý™Qœ›ÛT\™[

NÙ›ÜŠ]Ü\™ÜšYÚ[˜[™Ÿ[ÙˆÊY›X]\šX[YŽÙ›ÜŠ]Ù–ÚK‹ËKJY™\ÜÜÙJ
___Y[˜Ý[ÛˆÊ‹J^Û][™]ÈÙKÏHˆÙXYNØˆ‹OHˆÌØL‹HˆÍNŽ‹ÏHˆØ˜ŽN‹OV×NÚYŠYJ^Û][™]ÈŽÚœ\
œ›Ý[™‹ËKM‹KŒÍ‹KŒM‹ŽK‹ŒJKœ\
œ›Ý[™‹K‹ŒËKÍKŽKKM
Kœ\
˜˜[‹Ë‹LËKŒÍËŽŽKÌŠKœ\
œ›Ý[™‹‹‹ŒL‹KNNKŒÍKJKœ\
˜ÛÛ™H‹Ë‹‹‹ŒLËŒÌ‹KŒL‹ŒÍKX]”KÌŠNÙ›ÜŠ]Ù–ËLKWJZœ\
˜˜[‹ˆÌYŒÌÌˆ‹
‹LË‹KKŒKŒLËŒLÊNÙ›ÜŠ]LÙÎÙ
ÊÊZ˜˜\ŠKÌKŒKLKM—KÊLÊJ‹ŒKKŒÎKLËŒJËŒŠ“X]˜XœÊLÊWKŒLÊNÝ˜Y
™š[š\Ú

JNÙ›ÜŠ]Ù–ËLKWJ^Û][™]ÈÙKO[™]ÈŽÙ‹œÜÚ][Û‹œÙ]

‹MKŒ‹ŒN
KK˜˜\ŠËÌKÌKŒMKŒLŠKKšJËKŒŽKKŒKËŒËKŒKËŒKKŽKŽ—KÊNÙ›ÜŠ]Ù–ËKŒŒËŒJ]K˜˜\ŠËÌKŒËŒL—KÜKŽÌ—KŒLŠNÙ‹˜Y
K™š[š\Ú

JK˜Y
ŠKKœ\Ú
Š__[]ÏV×NÙ›ÜŠ]Ù–ËLKWJ^Û][™]È‹[™]È‹OJK‹ÊOO–Ú
K‹×KJK‹ÊOO–Ú
ŠKLÊK‹KŒŒËËKŽNÙšJJKJKJËŒŒËŽ
KJËKŒKL‹ŒŠKÊKšJJKJKJËKŒKL‹ŒŠKJKŒNKKŽJKÊK‹šJ
ËŒŒËŽ
K
ËËŒLŠK
ŒÍKÌJKJK‹šJ
ËŒŒËŽ
K
ŒÍKÌJK
ËKŒKL‹ŒŠKJNÙ›ÜŠ]OLÐOLNÐJÊÊ^Û]PKÌLÏL‹ŒŠÍKŒJ‹KLKŽN
ÝŠ‹ŽËO]ÏLËO^OÙŽ™Ï^OÜKÏKŒJÝŠ‹Œ‹KŒ
ÝŠ‹Œ‹ÏX‹LKŒJÝŠ‹TÊËKŒŒ‹ËKŒMKŠËŒMÊKTÊÊËLËÊKPOÛÎILÏOOLÜŽšNÓKšJÊÊËŒÌKÊËŒ‹ŠËŒ
K
KKšJÊÊËŒÎKKŒKÊËŒJK
_[]Ï[™]ÈÙNÙËœÜÚ][Û‹œÙ]

ŠOËŽ‹
KOÌËŽMNŒKŽMËOËK‹KŒLŠNÛ]O[™]ÈÙNÛKœÜÚ][Û‹œÙ]

ŒËŒŒËŽ
KK˜Y
‹™š[š\Ú

JKË˜Y
™š[š\Ú

KJK˜Y
ÊKËœ\Ú
ÙËKJ_\™]\›žÙÜ›Ý\ÛÝYš\™Š‹JOOžÛ]YËšÚ[™ÏYËœ\ÙOÏÌOHHY˜Z\˜›Ü›™KO\OOHœ›ÛÝ›ŠËŒŒ‹ŒŒÊNŒ\OOH›[™Ý›ŠËŒNKN
NŒÏ\OOHš[\ÓX]œÚ[ŠÊ“X]”JNŒ\OOHš\Ý›ŠËŒLKMJNŒO\OOH˜Ú[™ÙHÌKTZJÊNŒO\OOHœÝšZÙT]ZXÚÈÝ›ŠËŒÍËŒÍÊNŒÏ\OOHœÝšZÙRX]žHÝ›ŠËL‹ŒÍ
NŒÏ\OOH™ÝX\™ÌNŒ\OOHœ[ˆ‹Ï^OOHØ[È‹Z
ŠÌLÎÊNÙ›ÜŠ]ÔW[ÙˆÊ^Û][OËŒŠËJ“X]œÚ[Š
ËŽJËŒLŠ‘JN‹ŒŽJÓX]œÚ[Š
ŒËŒJJ‹ŒK[OËŒLÊ“X]œÚ[Š
ËŽJËŽ
N‹Ž
ÌKÊJËJ—ËKJ‹K
”ÎÕœ›Ý][Û‹œÙ]
Jž‹JŠOËŒN
“X]œÚ[Š
ËŽKKŽ
N‹KŒŠJJKœ›Ý][Û‹œÙ]
KŒJŠËŠ—ËJŠOËŒŒKŒŠJÑJŠ
JËŒÌJ—ËKŒJ‹KŒÍŠËKM
”ËKŒÌŠžJKJŠ‹KM
KKŠ—ÊËÌJŠËŒÍJÊËÊ”ÊËŒŽJžJJÊOŒËŠ“N‹ŒNJ“JJËŒ
˜Š_ZYŠK™›Ü‘XXÚ


OOžÛ]OPÏËÎ
“X]œÚ[Š
Õ
“X]”JNŒÔœ›Ý][Û‹žQKLKŒMÊŠOÌNŒ
KKÍÊKKŠÊËMŠŸJKYJ^ÚYŠOOHœ›ÛŠ^ÚŠ‹JNÜ™]\›Ÿ]œ›Ý]V

ÏÓX]œÚ[Š
J‹ŒKKŒLNŒ
JËŒJ‹KŒÌÊ“JË
”ËKŒN
ÊËŒMÊ˜ŠKœ›Ý]VŠŒ
˜ŠÊÏËŒÌŠ“X]œÚ[Š
‹JNŒ
JK_
œÜÚ][Û‹žJÏPÏËŒŠ“X]˜XœÊX]œÚ[Š
JN‹ŒÊ“X]œÚ[Š
Œ‹JJ____]˜\žÜÚ[ŽœKÛÜÎ’ÎKNž[KX^“ZZ[Ž‰KXœÎžK^š_OSX][O[O“Z
	JKŠJKO[OŠS[JŠKŠ›ŠŠËLŠ›ŠJKMÏ^ØÚ\Ýˆš\È‹XYˆ˜Ú\Ý‹‹‹“Øš™XÝ™œ›ÛQ[šY\Ê

‹JOO–ÖÈ\\ˆŠÙK˜Ú\Ý—KÈ™›Ü™X\›HŠÙK\\ˆŠÙWKÈš[™ŠÙK™›Ü™X\›HŠÙWKÈYÚŠÙKš\È—KÈœÚ[ˆŠÙKYÚŠÙWKÈ™›ÛÝŠÙKœÚ[ˆŠÙWWJJ_KOJ‹JOO–ÛŠ™VÌKVÌWKVÌ—WKJ‹K
OO›‹›X\

ËJOO›ÊÊVÚWK[ÊJ
NÙ[˜Ý[ÛˆÊ‹K
^Û]ÏVÛÝ
š\È‹›Ýß˜ÛÝ‹‹š\ËKš\Ë
K™J˜Ú\Ý‹˜ÛÝ‹‹š\Ë‹˜Ú\ÝKØZ\ÝK˜Ú\ÝJKÝ
˜Ú\Ý‹˜ÛÝ‹‹˜Ú\ÝKš[\JK™J˜Ú\Ý‹œÚÚ[ˆ‹
‹˜Ú\Ý‹šXYŒÍJK
‹˜Ú\Ý‹šXYŽ
KK›™XÚÊŒKŒMKK›™XÚËŒJWKO^Ú\Î›‹š\ËÚ\Ýž
‹š\Ë‹˜Ú\ÝŒÍJKXYž
‹˜Ú\Ý‹šXYÌŠ_NÙ›ÜŠ]Ü‹×[Ù–ÖËLK‹H—KÌKŠÈ—WJ^Û]OSJ‹‹œÚÝ[\ŠKÏSJ‹‹™[›ÝÊKSJ‹‹Üš\Ý
KSJ‹‹YÚ
KSJ‹‹šÛ™YJKSJ‹‹˜[šÛJKO^
ËœÛY]™JNÛËœ\Ú
Ý
\\ˆŠÜË˜ÛÝ‹KÙK˜\›JŒKŒKK˜\›JŒKŒKK˜\›JŒKŒWKŒÊK™J\\ˆŠÜË˜ÛÝ‹KËK˜\›KK˜\›J‹ŽKŒŠK™J™›Ü™X\›HŠÜË˜ÛÝ‹ËKK˜\›J‹ŽK˜\›J‹ŽMKŒLŠK™J™›Ü™X\›HŠÜËœÚÚ[ˆ‹KK™›Ü™KK™›Ü™J‹Ì‹ŒJKÝ
š[™ŠÜËœÚÚ[ˆ‹ÛÌKÌWKYKš[™
‹ŽÌ—JÙKš[™
‹Œ—KÙKš[™
‹Œ‹Kš[™Kš[™
‹Ì—KŒLŠJNÙ›ÜŠ]LÜÜ
ÊÊ[Ëœ\Ú
™Jš[™ŠÜËœÚÚ[ˆ‹ÛÌJÜŠŠLKJJ™Kš[™
‹ŒÌ‹ÌWKYKš[™
ŒKŒËÌ—JÙKš[™
‹Œ×KÛÌJÜŠŠLKJJ™Kš[™
‹KÌWKYKš[™
ŒKŒË]™š[™Ù\ŠŠKKŒLŠžJLKJJKÌ—JÙKš[™
‹ŠÝ™š[™Ù\Š‹ŒWKKš[™
‹Œ‹Kš[™
‹ŒL‹ŒJJNÛËœ\Ú
™Jš[™ŠÜËœÚÚ[ˆ‹ÛÌK\Š™Kš[™
‹ÌWKYKš[™
‹‹Ì—JÙKš[™
‹KÛÌK\Š™Kš[™
‹ŽKÌWKYKš[™
ŒKKÌ—JÙKš[™
ŒKŒWKKš[™
‹Œ‹Kš[™
‹ŒLËŒJK™JYÚŠÜË›Ýß˜ÛÝ‹K›YÊŒKŒMKK›YÊ‹ŽŒÊK™JœÚ[ˆŠÜËœÚ[Ÿ˜ÛÝ‹‹K›YÊ‹ÎK›YÊ‹MKŒMJK™J™›ÛÝŠÜË˜›ÛÝ‹Ù–ÌKŒ‹–Ì—WKÙ–ÌJÜŠ‹ŒŒMË–Ì—JÛ‹ÙWKŒŒNKŒLŠJKVÈ\\ˆŠÜ×OXKVÈ™›Ü™X\›HŠÜ×OXËVÈš[™ŠÜ×O[VÈYÚŠÜ×OZVÈœÚ[ˆŠÜ×OYVÈ™›ÛÝŠÜ×OYŸ\™]\›žÙ›Ü›\Î›Ë›Ú[Îš__]˜\ˆÏJ‹K^ßJOO–ÛÝ
šXY‹œÚÚ[ˆ‹‹ËJ™KŒŠ™KMŠ™WKŒŠK™JšXY‹œÚÚ[ˆ‹Û–ÌK–ÌWKKŒÊ™K–Ì—JËŒŠ™WKÛ–ÌK–ÌWKJÌŠÊš˜]ß
JJ™K–Ì—JËŒ
™WKŒÍ
™KŒJ™KŒŠK‹‹–
ÏO–ÛÝ
šXY‹šÛH‹Û–ÌJÛÊ‹ŒŠ™K–ÌWJËŒŠ™K–Ì—JËLŠ™WKËŒLÍJ™KŒMJ™KŒLŠ™WKŒJKÝ
šXY‹œÚÚ[ˆ‹Û–ÌJÛÊ‹J™K–ÌWKKŒŠ™K–Ì—KKŒŠ™WKËŒJ™KŒŠ™KŒLŠ™WKŒŠWJKÝ
šXY‹šÛH‹Û–ÌK–ÌWKJMŠÊš˜]ß
J‹ŠJ™K–Ì—JËJ™WKËŒLÊ™K
ŒMJÊš˜]ß
J‹ŒÍJJ™KŒJ™WKŒJK™JšXY‹œÚÚ[ˆ‹Û–ÌK–ÌWJËŒJ™K–Ì—JËM
™WKÛ–ÌK–ÌWKKŒMÊ™K–Ì—JËŒŠ™WKŒŠ™KŒ
™KŒ
WKÍÏJ‹‹›ŠOOŠKËK‹ÊOOžÚYŠ[‹š[˜ÛY\Ê‹˜ÛÛ
J\™]\›ˆ[Û]OKJËŒJœJJŒËŒJÜJ
Œ‹ŒÊJŒŠJËŒJœJÊŒËÊÝ
ŒKŽJNÜ™]\›žØÛÛœÖÜ‹˜ÛÛK˜ÛÛ™J
K›\œ
ËœÝZ[‹ŒŠ“[J
‹‹]
ØJŒK
KÌÊJËŒN
“[JKKŠJK›][\TØØ[\ŠÎ
ËŒÊ˜JK\‹ŒJŠKK
__NÞÛ]^Ú\Î–ÌËKK—KÚ\Ý–ÌKMKŒWKXY–ÌKKŽMWKÚÝ[\Ž–ËÌ‹KKWK[›ÝÎ–ÌKÍKËÍKMWKÜš\Ý–Ì‹KKÍKŽKYÚ–ËŒÎËŒKKMWKÛ™YN–ËKKŽMKŒMWK[šÛN–ËKŒÍKKWKÙN‹ÌŸKO]Ê‹Ú\Î–ËŒ‹MKL—KØZ\Ý‹‹Ú\Ý‹Œ‹[\–ËŽ‹Œ‹Œ—K™XÚÎ‹Œ‹\›N‹ŒŒ‹›Ü™N‹ŒMK[™‹ŒËYÎ‹ŒßKÜÛY]™N‹ŒŽš[™Ù\Ž‹Œ‹ÝÎˆ˜ÛÝ‹Ú[ŽˆœÚÚ[ˆŸJNÕšKœÝÛÜÛ™Ï^ÜØØ[NŒK™[ˆLKÛ[ÛÝŒKÜš\ÜMK›Þ–ÖËLËŒKKŒKLKŽWKÌËŒK‹‹×WKÙ[‹ŒLMK\ŽžÜÚÚ[ŽˆˆØNXMÎXÈ‹ÛNˆˆÌÌŒL‹ÛÝˆˆÍÙ˜MŽXˆ‹š[NˆˆÙÙÍˆ‹Z\ŽˆˆÌØŒ™Œ˜H‹›ÛÝˆˆÌ˜LŒˆ‹ÝZ[ŽˆˆÌØÌØLÍ‹YÚˆˆØŽX˜XH‹[ˆˆØNXMÎXÈŸK›Ü›\Î–Ë‹‹™K™›Ü›\Ë‹‹–ÌK‹ËK›X\
O‘™Jš\È‹˜ÛÝ‹ÜJ
ŒKŒMÊJ‹ŒËËKKJÒÎJ
ŒKŒMÊJ‹Œ×KÜJ
ŒKŒMÊJ‹ÎKÍKKJÒÎJ
ŒKŒMÊJ‹ÍKŒÎŒËŒÍJJK™Jš\È‹š[H‹ÌËËKÌ‹—KŒÍ‹ŒLŠK™J˜Ú\Ý‹š[H‹Ì‹—KÌËËŒWKŒËŒÌ‹ŒJK‹‹›ÊÌÍKKŽMWKKÚ˜]Î‹Œ_JKÝ
šXY‹šZ\ˆ‹ÌKŒKK×KËL‹‹MWKŒMJK‹‹–
O–Ñ™JšXY‹šZ\ˆ‹Ý
‹‹KK×KÝ
‹MKË‹KÍWKŒM‹Œ‹ŒMJK™JšXY‹šZ\ˆ‹Ý
‹Œ‹KŒËKKÝ
‹ŒËËŽKKŒ—KŒNŒËŒMJWJKÝ
šXY‹š[H‹ÌKMKKÍWKË‹ŒMËŒÍKŒŠWK›Ú[Î™Kš›Ú[ËX›Ý™N™MËÛ]ÜÎ–×KYÎ–×K™\ÜÎ›ÍÊ˜ÛÝ‹š[HŠ__^Û]^Ú\Î–Ì‹ÍKKŽKÚ\Ý–ÌŒÍKŒWKXY–ÌMKKÍWKÚÝ[\Ž–ÌKKMKŒÍWK[›ÝÎ–Ì‹KËWKÜš\Ý–ÌËŒKK‹ŽMWKYÚ–ËŒ‹‹KKÍWKÛ™YN–ËŽ‹KKKŒ—K[šÛN–ËŽ‹ŒÍKKWKÙN‹Í_KO]Ê‹Ú\Î–ÌKŒKŽKŽWKØZ\ÝŒKÚ\ÝŒKŒ‹[\–ÌKKKŒMKKŒMWK™XÚÎ‹K\›N‹K›Ü™N‹‹[™‹Œ‹YÎ‹ŸKÜÛY]™N‹ŒKš[™Ù\Ž‹KÝÎˆ™\šÈŸJNÕšKœÝÛÜX]žO^ÜØØ[NŒK™[ˆLKÛ[ÛÝŒKÜš\ÜMK›Þ–ÖËMŒKKŒKL‹Œ×KÍŒK‹‹×WKÙ[‹ŒMK\ŽžÜÚÚ[ŽˆˆØŒÎYÈ‹ÛNˆˆÌŒH‹ÛÝˆˆÍÙŽNNH‹š[NˆˆÙY˜ˆ‹\šÎˆˆÌÙLØÍ‹Z\ŽˆˆÍXMLØÈ‹›ÛÝˆˆÌ˜ŒŒÌŒ‹ÝZ[ŽˆˆÍ˜XMH‹YÚˆˆØÌ˜YXˆ‹[ˆˆØŒÎYÈŸK›Ü›\Î–Ë‹‹™K™›Ü›\Ë™J˜Ú\Ý‹š[H‹ÌKŽMWKÌËŒ‹MWKŒ‹ÎŒMJK™Jš\È‹š[H‹ÌËŒKŒWKÌKŒÍKŒL—KÌ‹Œ‹ŒMJK‹‹–
O–Ñ™J˜Ú\Ý‹š[H‹Ý
‹KKŒKŽKÝ
‹ÍKKKKŒWKŒLËŒLËŒJWJK‹‹›ÊÌ‹KŽWKŽL‹Ú˜]Î‹Œ_JKÝ
šXY‹š[H‹ÌKŒËK—KËKŒ‹—KŒJKÝ
šXY‹š[H‹ËŒKKŒ‹KWKËŒ‹ŒÍ‹M—KŒMJWK›Ú[Î™Kš›Ú[ËX›Ý™N™MËÛ]ÜÎ–×KYÎ–×K™\ÜÎ›ÍÊ˜ÛÝ‹š[H‹™\šÈŠ__^Û]^Ú\Î–ÌËŒÍKKÚ\Ý–ÌK—KXY–ÌKŽMKÍWKÚÝ[\Ž–ËŽKŒMKK[›ÝÎ–ÌKËËËÍWKÜš\Ý–Ì‹ŒÍK‹ŒËŒÍWKYÚ–Ë‹ËŒMKKÛ™YN–ËKKŽKŒ×K[šÛN–ËKŒÍKŒWKÙN‹L_KO]Ê‹Ú\Î–ËŒ‹L‹WKØZ\Ý‹KÚ\Ý‹Œ‹[\–ËŽ‹‹L—K™XÚÎ‹Œ\›N‹ŒË›Ü™N‹ŒMË[™‹ŒËYÎ‹ŒßKÜÛY]™N‹Ì‹š[™Ù\Ž‹KÝÎˆ™\šÈŸJNÕšKœÝÛÜ˜XÚÏ^ÜØØ[NŒK™[ˆLKÛ[ÛÝŒKÜš\ÜMK›Þ–ÖËLËKŒKLK×KÌËË‹—WKÙ[‹ŒLMK\ŽžÜÚÚ[ŽˆˆÎY˜LØM‹ÛNˆˆÌŒŒL‹ÛÝˆˆÌ™LØMMH‹š[NˆˆØÎXMXH‹\šÎˆˆÌŒÌŒ™ˆ‹Z\ŽˆˆÌLŒÌ˜H‹›ÛÝˆˆÌXÌNLXˆ‹ÝZ[ŽˆˆÌMÌNYˆ‹YÚˆˆØŒ‹[ˆˆÎY˜LØMŸK›Ü›\Î–Ë‹‹™K™›Ü›\Ë‹‹–ËLKKKKWK›X\
O‘™Jš\È‹˜ÛÝ‹Ý
‹KËKŒL‹KŒŠžJ
WKÝ
‹Ì‹K‹ŒÌ‹KŒÍJžJ
WKŒÌ‹ŒŒJJK‹‹–ÌK‹×K›X\
O›Ý
˜Ú\Ý‹š[H‹ËKŒM‹KKŠKŒKŒLJŠŒJKKŒŠKËŒKŒKŒ×KŒŠJK™J˜Ú\Ý‹š[H‹ËK‹KMKŒÍWKË‹KMKŒÍWKŒKŒKŒŠK™J˜Ú\Ý‹™\šÈ‹ËKL‹ËÍKŒ—KËL‹ËÍKŒ—KKKŒJK‹‹›ÊÌ‹Œ‹ŽKKÚ˜]Î‹ŒŸJKÝ
šXY‹™\šÈ‹Ì‹Ì‹Œ—KË‹Œ—KŒŠK™JšXY‹™\šÈ‹ËKŒË‹MKKŒ—KËŒË‹MKKŒ—KŒKŒKŒŠKÝ
šXY‹š[H‹Ì‹Í‹KŒM—KËŒKŒKŒWKŒŠWK›Ú[Î™Kš›Ú[ËX›Ý™N™MËÛ]ÜÎ–×KYÎ–×K™\ÜÎ›ÍÊ˜ÛÝ‹™\šÈŠ__]˜\ˆTÏVÈœÝÛÜÛ™È‹œÝÛÜX]žH‹œÝÛÜ˜XÚÈ—KÔÏ[™]È	ŠŒ‹JNÙÔË\Ù\‘]KšÙY\HLÙ[˜Ý[ÛˆTÊ‹J^Û]ZXÊ‹KßJKÏ[™]È
ØÛÛÜŽˆˆØÌØÙ˜ˆ‹›ÙÎˆLJKOUšVÛ—KZK™›Ü›\Ë™š[\ŠÏO˜Ë˜ÛÛOOHšÛHŠKœÛXÙJŠKÏZKš›Ú[ËšXYO[OOHœÝÛÜÛ™ÈÖÌÍKKŽMKWN›OOHœÝÛÜX]žHÖÌ‹KŽKŽL—N–Ì‹Œ‹ŽWNÝšÚ[™[‹œ›ÛÝ›˜[YO[‹™^Y\ÏV×NÙ›ÜŠ]ÈÙ–ËLKWJ^Û][™]ÈYJÔËÊNÛœÜÚ][Û‹œÙ]
Ê‹ŒŠ˜VÌ×K\ÖÌKVÌWJËŒJ˜VÌ×K\ÖÌWKVÌ—JËŠ˜VÌ×K\ÖÌ—JK˜›Û™\ËšXY˜Y

K™^Y\Ëœ\Ú

_\™]\›ˆ›\Ý[[˜ÞXÛOSX]œ˜[™ÛJ
J‹™ÛÏL\Lš]LØ\ÏLœÙYYSX]œ˜[™ÛJ
JŽK™œ™YOJ
OO“
ÊKY[˜Ý[Ûˆ”Ê‹K
^Û]Ï[‹˜›Û™\ËO[‹šÚ[™[‹›\ÝOO[[Ì“Z
	JŒK[‹›\Ý
JNÛ‹›\Ý]Û]ÏJ‹ËŠOOŠÊË]ŠJŠKZJ\Š˜ŠJKOYKÚ[™Û‹Ø\Ï‹MI‰˜OŒI‰Š‹š]LJK‹Ø\ÏXK‹š]SZ
‹š]\ŠŠOOOHœÝÛÜX]žHÌ‹ŒŽŒËŒŠJNÛ]ÏZOOOHœÝÛÜ˜XÚÈ‹S[JK›[Ý™_
NÛ‹™ÛÏXÏÛ‹ŒOÌNŒœÊ‹™ÛËÊK‹\\Ê‹\JJKLŠNÛ][‹™ÛË[‹\\J‹š]
ž[JKO]
Û‹œÙYYÚ‹Œ‰‰Š‹˜ÞXÛJÏ\Šš
ŠOOOHœÝÛÜX]žHÍKŒŽ˜ÏÌMÎË
JNÛ][‹˜ÞXÛKÏSX]™›ÛÜŠJ‹ÊKOJJÊŽLKÊO‹ŒÍOÌNŒ
JœJ	JK
J‹ËYÊJÊJž[JJŠÏËŒNŒJNÙ›ÜŠ]ˆ[ˆÊ[ÖÝ—Kœ›Ý][Û‹œÙ]

NÛ]OXÏÌœJJŒKŒJNÛ‹˜›ÙKœÜÚ][Û‹žOJOOOHœÝÛÜX]žHËŒLŽ‹ŒJJžJJ
JJš
ËŒÍJ™
ŠOOOHœÝÛÜX]žHËŽŒKJKKŒÍJ™‹‹˜›ÙKœ›Ý][Û‹žKŒJœJ
Jš
ŠÏËŒK
KËš\Ëœ›Ý][Û‹žKŒŠKKŒJ™
ËŒLŠ™‹Ë˜Ú\Ýœ›Ý][Û‹žKŒ
JËŒJœJ
ŒŠJšJOOOHœÝÛÜÛ™ÈËÍN‹ŠJ™
ËJ™ŠËŒLŠ›KË˜Ú\Ýœ›Ý][Û‹žOKŒLŠœJ
JšËšXYœ›Ý][Û‹žJOOOHœÝÛÜÛ™ÈËMN‹ŒÊJ™K
™ŠËŒJKËšXYœ›Ý][Û‹žOXÏËŒJœJJ‹ŒÊJËJ›N‹ŒŒŠœJJ‹ŒÊJŠKZ
JË
›KËšXYœ›Ý][Û‹žKŒN
œJJ‹JÌJJŠÏËŽŒJJËŒÍJ›NÙ›ÜŠ]Ý‹×[Ù–ÖÈ‹H‹LWKÈŠÈ‹WWJ^Û]\J
ÊÏŒÌž[JJKOZOOOHœÝÛÜX]žHÌN‹ŽKOZOOOHœÝÛÜÛ™ÈËŒÎšOOOHœÝÛÜX]žHËŒMŽ‹ŒÌŽÛÖÈ\\ˆŠÝ—Kœ›Ý][Û‹œÙ]

ÏËN‹ŒÍ
J˜Šš
‹LK^JŒ‹ŒJ™
ËŽMJ™ŠËŒ
K]ÊŠKKJ™
JKÖÈ™›Ü™X\›HŠÝ—Kœ›Ý][Û‹œÙ]
JOOOHœÝÛÜX]žHËŒMN‹ŒJKKJ™KŒÊ“Z
XŠJš
ËŒJœJJŒKÊÝÊK]Ê‹ŒJKÖÈš[™ŠÝ—Kœ›Ý][Û‹œÙ]
ŒJËJ™KJ™‹Ê‹ŒLŠœJJŒ‹ŒÊÝÊŒŠJNÛ]ÏXÏËXŽ˜ŽÛÖÈYÚŠÝ—Kœ›Ý][Û‹žJÏËŽ‹
J”ÊšKŒLŠ™ÖÈœÚ[ˆŠÝ—Kœ›Ý][Û‹žJÏËLNŒJJŠŒŠ“Z
ÎJ
ÊÏŒÌž[JJJŠÏËLNŒJJJJš
ËŒJ™ÖÈ™›ÛÝŠÝ—Kœ›Ý][Û‹žKKŒÊ”ÊšYKš\	‰ŠË˜Ú\Ýœ›Ý][Û‹žKŒJ™Kš\
œJ
ŒÌ
KËšXYœ›Ý][Û‹žŠÏKŒÊ™Kš\
KK›Ü[Œ	‰ˆY	‰ˆY‰‰ŠË˜Ú\Ýœ›Ý][Û‹ž
ÏKŒNËšXYœ›Ý][Û‹ž
ÏKŒŠ_]˜\ˆMÏ^ßNÓLJMËÔÕÓÔŠ
OO›šKš[š\ÚÝÛÜYŠ
OO˜•KÝ\ÝÛÜYŠ
OOUKÝÛÜYÚ]SÒÎŠ
OOÔËXÚÔÝÛÜYŠ
OO•_JNÝ˜\ˆšOSØš™XÝ™œ™Y^™JÙš\œÝÝ\ŽŒÍŒX^XÝ]™NŒ‹ÚXÚÔÙXÛÛ™ÎŒKY\‘[˜ÛÝ[\ŽŒLŒÚ[˜Y]\ÎK]ÝÛ”˜Y]\ÎŒ[\˜Y]\ÎŒNZ[‘\Ý[˜ÙNŒNKX^\Ý[˜ÙNN\šÛ™\ÜÎ‹ÍKÚ[˜ÙN‹Œ_JK”ÏVÈœÝÛÜÛ™È‹œÝÛÜX]žH‹œÝÛÜ˜XÚÈ—KUO[O\[ÙˆOHœÝš[™È‰‰›‹›[™ÝŒ	‰›‹›[™ÝN›J‹JOOŠ[X™\‹š\Ñš[š]JŠ_OOLKÌ
I‰›YKO[O“[X™\‹š\Ñš[š]JŠOÓX]›X^
X]›Z[ŠKS[X™\‹‘TÒSÓ‹ŠJNŒKS[X™\‹‘TÒSÓ‹ÕO[OˆH[‰‰“[X™\‹š\Ñš[š]J‹›ÞXYÙTÙXÛÛ™ÊI‰›‹›ÞXYÙTÙXÛÛ™Ï[šK™š\œÝÝ\‰‰›‹™\šÏOOHL	‰›‹›Û“[™OOHL	‰›‹š[“]ÝÛOOHLI‰›‹œØY™OOOHLI‰œ›
‹˜Ú[\Ý[˜ÙKšK˜Ú[˜Y]\ÊI‰œ›
‹›]ÝÛ‘\Ý[˜ÙKšK›]ÝÛ”˜Y]\ÊI‰œ›
‹›[\\Ý[˜ÙKšK›[\˜Y]\ÊNÙ[˜Ý[ÛˆÔÊŠ^Ü™]\›ˆH[‰‰›UJ‹šY
I‰“[X™\‹š\Ñš[š]J‹ž
I‰“[X™\‹š\Ñš[š]J‹žŠI‰“[X™\‹š\Ñš[š]J‹™\Ý[˜ÙJI‰›‹™\Ý[˜ÙO[šK›Z[‘\Ý[˜ÙI‰›‹™\Ý[˜ÙO[šK›X^\Ý[˜ÙI‰›‹›[™OOHL	‰›‹˜ÛX\OOHL	‰›‹š[“]ÝÛOOHLI‰“[X™\‹š\Ñš[š]J‹™\šÛ™\ÜÊI‰›‹™\šÛ™\ÜÏ[šK™\šÛ™\ÜÉ‰œ›
‹˜Ú[\Ý[˜ÙKšK˜Ú[˜Y]\ÊI‰œ›
‹›]ÝÛ‘\Ý[˜ÙKšK›]ÝÛ”˜Y]\ÊI‰œ›
‹›[\\Ý[˜ÙKšK›[\˜Y]\Ê_Y[˜Ý[ÛˆUJ
^Ü™]\›žÝ™\œÚ[ÛŽŒKÚ[™ˆœÝÛÜYXÙ[Y[‹ØZ]›šK˜ÚXÚÔÙXÛÛ™ËXÝ]™N–×KÙ\šX[Œ_Y[˜Ý[Ûˆ•J‹KÏV×KOV×J^ÚYŠ[Š\™]\›–×NÛ]V×KÏS[X™\‹š\Ñš[š]JJI‰™OŒÓX]›Z[ŠKŒ
NŒÚYŠYÕJ
J\™]\›ˆ‹˜XÝ]™K›[™Ý	‰œ‹œ\Ú
Ý\Nˆ›X]™H‹YÎ›‹˜XÝ]™K›X\
OššY
_JK‹˜XÝ]™OV×K‹ØZ]SX]›X^
‹ØZ]šK˜ÚXÚÔÙXÛÛ™ÊKŽÚYŠ‹˜XÝ]™K›[™Ý
^Û]P\œ˜^Kš\Ð\œ˜^J˜XÝ]™JOÝ˜XÝ]™N–×K]OOžÛ]Z™š[™
ÏO™ËšYOO]KšY
NÜ™]\›ˆ	‰œœ™\Ù[OOHL	‰œ™\šÏOOHL	‰œš[“]ÝÛOOHLI‰œ›
˜Ú[\Ý[˜ÙKšK˜Ú[˜Y]\ÊI‰œ›
›]ÝÛ‘\Ý[˜ÙKšK›]ÝÛ”˜Y]\ÊI‰œ›
›[\\Ý[˜ÙKšK›[\˜Y]\Ê_K[‹˜XÝ]™K™š[\ŠOOˆY
JJK›X\
OOKšY
NÚYŠ‹›[™Ý	‰œ‹œ\Ú
Ý\Nˆ›X]™H‹YÎ™ŸJK‹˜XÝ]™O[‹˜XÝ]™K™š[\Š
K‹ØZ][šK˜Y\‘[˜ÛÝ[\‹‹˜XÝ]™K›[™Ý‹›[™Ý
\™]\›ˆŸZYŠ‹ØZ]SX]›X^
‹ØZ]\ÊK‹ØZ]Œ
‹ØZ][šK˜ÚXÚÔÙXÛÛ™ËJVÌJO[šK˜Ú[˜Ù_P\œ˜^Kš\Ð\œ˜^JÊJJ\™]\›ˆŽÛ]O[™]ÈX\Ù›ÜŠ]ÙˆÊ]ÔÊ
I‰ˆXKš\ÊšY
I‰˜KœÙ]
šY
NÛ]ÏVË‹‹˜K˜[Y\Ê
WKœÛÜ


OOššY›ØØ[PÛÛ\\™JšY
JNÚYŠXË›[™Ý
\™]\›ˆŽÛ]UJVÌWJOŒOÌŽŒNÙ›ÜŠ]LÚ	‰˜Ë›[™ÝÚ
ÊÊ^Û]XËœÜXÙJX]™›ÛÜŠJVÌŠÚJJ˜Ë›[™Ý
KJVÌK^ÚYˆœÝÛÜYHŠÈ
ÊÛ‹œÙ\šX[Ú[™˜”ÖÓX]™›ÛÜŠJVÍ
ÚJJ˜”Ë›[™Ý
WK™žŽ™ž‹Ú]N™šYNÛ‹˜XÝ]™Kœ\Ú
ŠK‹œ\Ú
Ý\NˆœÜ]Ûˆ‹XÝÜŽžË‹‹™Ÿ_JNÙ›ÜŠ]OXË›[™ÝÝKKNÊSX]š\Ý
ÖÝWKžYžÖÝWKž‹YžŠO	‰˜ËœÜXÙJKJ_\™]\›ˆ‹ØZ][šK˜Y\‘[˜ÛÝ[\‹ŸY[˜Ý[Ûˆ•J‹J^ÚYŠ[Š\™]\›ˆLNÛ][‹˜XÝ]™K›[™ÝÜ™]\›ˆ‹˜XÝ]™O[‹˜XÝ]™K™š[\ŠÏO›ËšYOOYJK‹˜XÝ]™K›[™ÝÊ‹ØZ][šK˜Y\‘[˜ÛÝ[\‹L
NˆL_]˜\ˆMÏ^ßNÓLJMËÕS“UŠ
OO‘K\šÔ›ØYÎŠ
OO”Úš[šÕ[›]Š
OO”ÕK™[YÚ[›]Š
OOÕKÝ\[›]Š
OOžKÝšZÙU[›]Š
OO‘UKXÚÕ[›]Š
OO‘K[›]ÝYNŠ
OO—ÕK[›]Y[ŽŠ
OO“UKØ[Õ[›]Š
OO•_JNÝ˜\ˆOSØš™XÝ™œ™Y^™JÝØ[ÔÙXÛÛ™ÎŒKŒMKš[šÔÙXÛÛ™ÎŒKŒ‹[\ŒßJKÏ[O\[ÙˆOHœÝš[™È‰‰›‹›[™ÝŒ	‰›‹›[™ÝNÕO[O“[X™\‹š\Ñš[š]JŠI‰›ŒÓX]›Z[ŠLŒŠNŒUO[O“X]›X^
X]›Z[ŠKŠJKZOJ‹JOO›‹š[˜ÛY\ÊJNÙ[˜Ý[ÛˆÍÊ‹J^Û][™]ÈÙ]
ÙWJKÏVÙWNÙ›ÜŠ]OLÚOË›[™ÝÚJÊÊY›ÜŠ]ˆÙˆ‹™YÙ\ÖÛÖÚWWJ]š\ÊŠ_
˜Y
ŠKËœ\Ú
ŠJNÜ™]\›ˆßY[˜Ý[ÛˆTÊŠ^Ü™]\›ˆ‹™YÙ\ÖÛ‹˜]_]˜\ˆÚ[O›‰‰ˆ[‹œ™\Ý[	‰ˆ[ZJ‹›]‹˜]
OÞTÊŠK™š[\ŠOOˆ[ZJ‹›]JJN–×K]O[O”Ú
ŠK›[™ÝOOLÙ[˜Ý[Ûˆ
Š^Û‹›[Ý™O[[‹œ\ÙU[YOL‹œÝ]OU]JŠOÈ˜Ø]YÚŽˆØ[ÈŸY[˜Ý[ÛˆÊ‹J^Û][‹œYÙ\ÖÙWNÝ	‰ˆ[ZJ‹›ÜÝ
I‰›‹›ÜÝœ\Ú

_Y[˜Ý[ÛˆJÛ[\Î›‹[šÜÎ™KÝ\[š]X[\šÎ›ÏV×_O^ßJ^ÚYŠP\œ˜^Kš\Ð\œ˜^JŠ_‹›[™Ýß‹›[™ÝŒLŽP\œ˜^Kš\Ð\œ˜^JJ_P\œ˜^Kš\Ð\œ˜^JÊJ\™]\›ˆ[Û]O[‹›X\
O™ËšY
NÚYŠZK™]™\žJÊ_™]ÈÙ]
JKœÚ^™HOOZK›[™Ý[ZJK
_KœÛÛYJO–È—×Ü›Ý××È‹œ›ÝÝ\H‹˜ÛÛœÝXÝÜˆ—Kš[˜ÛY\Ê
JJ\™]\›ˆ[Û]SØš™XÝ™œ›ÛQ[šY\ÊK›X\
O–Ù×WJJKÏSØš™XÝ™œ›ÛQ[šY\Ê‹›X\
O–ÙšYÊœYÙJOÙœYÙN›[JJKOSØš™XÝ™œ›ÛQ[šY\Ê‹›X\
O–ÙšY›ØØÝ\[ÏÏÖ×WJJKÏ[™]ÈÙ]Ù›ÜŠ]ÙˆØš™XÝ˜[Y\ÊJJ^ÚYŠP\œ˜^Kš\Ð\œ˜^J
_Y™]™\žJÊJ\™]\›ˆ[Ù›ÜŠ]ˆÙˆ
^ÚYŠËš\ÊŠJ\™]\›ˆ[ØË˜Y
Š__Y›ÜŠ]ÙˆJXVÙOVË‹‹˜VÙWNÙ›ÜŠ]ÙˆJ^ÚYŠP\œ˜^Kš\Ð\œ˜^J
_›[™ÝOOLŸY™]™\žJO›ZJK
J_ÌOOOYÌWJ\™]\›ˆ[Û]Ù‹WOYÛZJ–Ù—KJ_
–Ù—Kœ\Ú
JK–ÝWKœ\Ú
ŠJ_[]VË‹‹›™]ÈÙ]
Ý‹‹›×JWNÚYŠ[™]™\žJO›ZJK
JJ\™]\›ˆ[Û]^Ý™\œÚ[ÛŽŒKÚ[™ˆ[›]‹YÎšKYÙ\Îœ‹YÙ\ÎœËØØÝ\[Î˜K]šK™š[\ŠOˆ[ZJ
JK][Ý™N›[\ÙU[YNŒÝ]NˆØ[È‹ÜÝ–×K™\ÝÜ™Y–×K‘K›[\™\Ý[›[NÜ™]\›ˆKœÛÛYJOˆ\ÍÊ
KœÛÛYJO›ZJ›]ŠJJOÛ[Š™›Ü‘XXÚ
OžÊ
JK

K
_Y[˜Ý[ÛˆUJŠ^Ü™]\›ˆ[Ÿ‹œ™\Ý[Ö×N›‹šYË™š[\ŠOOˆ[ZJ‹›]JJK™›]X\
OO›‹›ØØÝ\[ÏË–ÙW_×J_Y[˜Ý[ÛˆJ‹J^Ü™]\›ˆ[Ÿ‹œ™\Ý[‹›[Ý™_[ZJÚ
ŠKJOÈLNŠ‹›[Ý™O^Ùœ›ÛN›‹˜]Î™_K‹œ\ÙU[YOL‹œÝ]OHØ[È‹L
_Y[˜Ý[ÛˆÕJ‹J^Ü™]\›ˆ[Ÿ‹œ™\Ý[‹›[Ý™_]JŠ_[ZJTÊŠKJ_[ZJ‹›]J_ÍÊ‹JK™š[\ŠO›ZJ‹›]
JK›[™ÝLOÈLNŠ‹›[Ý™O^Ùœ›ÛN›‹˜]Î™_K‹œ\ÙU[YOL‹œÝ]OH™š[šÈ‹L
_Y[˜Ý[ÛˆÕJ‹J^ÚYŠ[Ÿ‹œ™\Ý[[ZJ‹šYËJ_ZJ‹›]J_[‹™YÙ\ÖÙWKœÛÛYJÏO›ZJ‹›]ÊJJ\™]\›ˆLNÛ]YOOO[‹˜]ÔÚ
ŠVÌN›[Ü™]\›ˆ‹›]œ\Ú
JKÊ‹˜]]
ŠKL
NŠ‹›[Ý™I‰ŠOOO[‹˜]‹œÝ]OOOHØ[È‰‰™OOO[‹›[Ý™KÊ_]JŠOÕ
ŠN›‹›[Ý™_
ŠKL
_Y[˜Ý[ÛˆJ‹J^ÚYŠ[Ÿ‹œ™\Ý[[‹›[Ý™J\™]\›–×NÛ][‹œÝ]OOOH™š[šÈÑK™š[šÔÙXÛÛ™Î‘KØ[ÔÙXÛÛ™ÎÚYŠ‹œ\ÙU[YOSX]›Z[Š‹œ\ÙU[YJÝÕJJJK‹œ\ÙU[YOLYKN
\™]\›–×NÛ]ÝÎ›ßO[‹›[Ý™KOV×NÜ™]\›ˆ‹œÝ]OOOH™š[šÈ‰‰ˆU]JŠI‰›ZJ‹›]ÊI‰œÍÊ‹ÊK™š[\ŠO›ZJ‹›]ŠJK›[™ÝŒOÊ‹›][‹›]™š[\ŠOœˆOO[ÊKÊ‹ÊKKœ\Ú
Ý\Nˆ™[šÈ‹Y›ËYÙN›‹œYÙ\ÖÛ×KY[Ž–Ë‹‹›‹›ØØÝ\[ÏË–Û×_×W_JJN›‹œÝ]OOOHØ[È‰‰›ZJÚ
ŠKÊI‰Š‹˜][ËKœ\Ú
Ý\Nˆ˜\œš]˜[‹Y›ßJJK
ŠK_Y[˜Ý[ÛˆUJ‹J^Ü™]\›ˆ[Ÿ‹œ™\Ý[U]JŠ_S[X™\‹š\Ñš[š]JJ_OLÞÚ]ˆL_NŠ‹šSX]›X^
‹šYJK‹šÞÚ]ˆLœ›ÚÙ[ŽˆL_NŠ‹œ™\Ý[H›[\œ›ÚÙ[ˆ‹‹œÝ]OH˜Ø]YÚ‹‹›[Ý™O[[‹œ\ÙU[YOL‹›]VË‹‹›‹šY×K‹œ™\ÝÜ™YVË‹‹›‹›ÜÝK‹›ÜÝV×KÚ]ˆLœ›ÚÙ[ŽˆL™\ÝÜ™N–Ë‹‹›‹œ™\ÝÜ™Y_JJ_Y[˜Ý[ÛˆÕJŠ^Û]O[ËœÝ]_˜Ø]YÚ‹YOOOH™š[šÈÑK™š[šÔÙXÛÛ™Î‘KØ[ÔÙXÛÛ™ÎÜ™]\›žÚÚ[™™K\ÙN›Ë›[Ý™OÞUJ‹œ\ÙU[YKÝ
NŒ[\Î›Û‹›]›[™ÝÛ‹šYË›[™ÝŒKœ›ÛN›Ë˜]ÏÛ[Î›Ë›[Ý™OËÏÏÛ[[™\˜X›NˆH[‰‰ˆ[‹œ™\Ý[	‰•]JŠ__]˜\žÜÚ[Ž™ÛËÛÜÎ’KN›ËX^˜LKZ[Ž“TËXœÎšØK\Ý”K^Û_OSX]Ï[O˜LJTÊKŠJKÚ[OŠYÊŠKŠ›ŠŠËLŠ›ŠJKÍÏJ‹K
OO‹JËŒJ™ÛÊŠŒ‹ŒJÙÛÊJŒKŒÊÝ
JŒKÊJËŒJ™ÛÊ
Œ‹ÊÙÛÊJ‹ŽK[ŠJŒ‹ŒJÌKŒÊK•OJ‹KÏH™™\ÜÈŠOO‘™JœÚÚ\‹ËÙÛÊŠJ‹‹‹Œ‹JŠJ‹ŒÍKÙÛÊŠJŒKŒL‹KÍKJŠJŒKŒ—KKŒÊNÕšKšÛÝÏ^ÜØØ[NŒK™[ˆLKÜš\ÜMK›Þ–ÖËLËŒË‹L‹ŒWKÌËŒËLKK‹ŒWWKÙ[‹ŒLMK\ŽžÜ[ˆˆÎŽŽN‹™\ÜÎˆˆÎŽŽN‹YÚˆˆØNXY‹\šÎˆˆÍMXMˆ‹™[NˆˆØNXY‹›ÜÙNˆˆÌMÌMŒY‹X\ŽˆˆØÌØÌ˜ˆ‹ÙXŽˆˆÌMÌMŒY‹Z\ŽˆˆÌYXÌˆ‹X[™NˆˆÌYXÌˆ‹ÝZ[ŽˆˆÌÍÌÌØÈŸK›Ü›\Î–Ñ™JœÚÚ\‹™™\ÜÈ‹Ì‹ŒËKŒ—KÌ‹ŒKKŒWKKKŒ‹
K‹‹–ÌK‹ËK—K›X\
O•JŠ‹ŽMÍŠËŒËŒ‹ŒÍŠËŒ
Š‰LÊK‰LÏOOLOÈ™\šÈŽˆ™™\ÜÈŠJK™J˜Ú\Ý‹™™\ÜÈ‹Ì‹ŒËKÌKŒKKŒ‹
KÝ
˜Ú\Ý‹™™\ÜÈ‹ÌŒÍKKŒWKËŽN‹—KŒÍJK™J˜Ú\Ý‹™\šÈ‹ÌŒÍKŒÌ—KÌ‹—KŒKŒ‹ŒMJK™J›™XÚÈ‹™X\ˆ‹ÌKKŒ—KÌKÍKŒÍKŒŒ‹ŒMJKÝ
šXY‹™X\ˆ‹ÌLŒKWKËË‹L—KŒŠKÝ
šXY‹šZ\ˆ‹ÌLMKŒŒ—KË‹Œ‹Œ—KŒJK‹‹–
O–Ñ™JšXY‹šZ\ˆ‹ÛŠ‹L‹KÛŠ‹Œ‹ŽK—KŒŒ‹ŒJK™JšZ\ˆ‹šZ\ˆ‹ÛŠ‹‹KŒKŒ×KÛŠ‹Î‹ŒKŒÍKŒ‹ŒËŒJK™JšZ\ˆ‹šZ\ˆ‹ÛŠ‹ŒÍKK‹KŒMWKÛŠ‹KKŒ‹KWKŒÍŒKŒÍJWJK™JšZ\ˆ‹šZ\ˆ‹ÌLŒKKŒ—KÌ‹KŒ—K‹ŒL‹
K‹‹–

‹JOO–ÛÝ
\\ˆŠÙK™™\ÜÈ‹ÛŠ‹ŽNŒ‹KŒKËŒËŒÍŒ×KŒJK™J\\ˆŠÙK™™\ÜÈ‹ÛŠŒKŒKŒKKŒ—KÛŠŒKŽMKKÍKKŒKŒŒËŒŒ‹ŒLŠK™J™›Ü™X\›HŠÙK™™\ÜÈ‹ÛŠŒKŽMKKËKŒKÛŠŒ‹KŒKŒKŒŒËŒÌËŒJK™J™›Ü™X\›HŠÙK™X\ˆ‹ÛŠŒ‹‹ŒËŒWKÛŠŒ‹Ì‹ËŒKŒ—KŒMŒLKŒŠKÝ
š[™ŠÙK™X\ˆ‹ÛŠŒ‹Ž‹Ì‹ŒKËŒMKŒËŒ—KŒ
K‹‹–ËKŒLËKŒKŒKŒL×K›X\

ÊOO‘™Jš[™ŠÙK™X\ˆ‹ÛŠŒ‹ŽË‹NŒ
Ý
ŒKŒ×KÛŠŠ‹ŽNKŒJ›ÊKKJËŒM
šØJËLK
KŒÍ
Ý
Œ‹ŒWKŒ‹ŒÍ‹ŒÊJK™Jš[™ŠÙK™X\ˆ‹ÛŠŒ‹Ì‹‹Ì‹ŒÎKÛŠŒ‹Œ‹‹ŒK—KŒ‹ŒÍ‹ŒÊWJWK›Ú[ÎžØÚ\Ý–Ì‹ŒËKÚÚ\–Ì‹Œ‹K™XÚÎ–ÌKKŒ—KXY–ÌKÍKŒÍKZ\Ž–ÌKËKŒWKØØ\™Ž–ÌKŒWK\–ÌËKŒ×K‹‹“Øš™XÝ™œ›ÛQ[šY\Ê

‹JOO–ÖÈ\\ˆŠÙKÛŠ‹ŽNŒ‹KŒWKÈ™›Ü™X\›HŠÙKÛŠŒKŽMKKÌ‹KŒWKÈš[™ŠÙKÛŠŒ‹Í‹ŽNŒ—WWJJ_KX›Ý™NžÜÚÚ\ˆ˜Ú\Ý‹™XÚÎˆ˜Ú\Ý‹XYˆ›™XÚÈ‹Z\ŽˆšXY‹ØØ\™Žˆ˜Ú\Ý‹\ˆœØØ\™ˆ‹‹‹“Øš™XÝ™œ›ÛQ[šY\Ê

‹JOO–ÖÈ\\ˆŠÙK˜Ú\Ý—KÈ™›Ü™X\›HŠÙK\\ˆŠÙWKÈš[™ŠÙK™›Ü™X\›HŠÙWWJJ_KÛ]ÜÎ–×KYÎ–×K™\ÜÎŠ‹KËKŠOOžÚYŠKÙ™\Üß\šËË\Ý
K˜ÛÛ
J\™]\›ˆ[Û]ÏXÍÊ‹K
KOYÊ
‹YJÜÊŒKŠKÌËŠKÏ\–ÚK˜ÛÛK˜ÛÛ™J
K›\œ
‹œÝZ[‹ÌŠ˜JNÜ™]\›ˆÏ‹Œ‰‰˜Ë›][\TØØ[\ŠŽŠKØÛÛ˜Ë›][\TØØ[\ŠŽ
ËŒŠ˜ÍÊŠŒËŒKJ‹MK
ŒËŒJJK\‹ŒJ˜ÍÊŠJ‹Ë

___NÙ[˜Ý[ÛˆÕJÜÚÚ[Ž›HˆÙXMˆ‹[ÛÙ™OLœ›ÝÎHˆÍLÍ˜ˆ‹\›ÏHˆÎÈ‹ÛšOLKŠ^Û]ÏV×KV×KV×KV×K[™]ÈÙJŠKO[™]ÈÙJˆÌÌŒˆŠK[™]ÈÙJ
KÏ[™]ÈÙJÊKO[™]ÈÙKOJKËËË
OOÛJJ

KWÊKÐÊJŠŒŠKJ
Ë^
KÑ
JŠŒŠKJKÊOOžÛ]ÏZØJJNÜ™]\›ˆX]œÜ\
LJKSJ“J‹ŽLŠJJ“X]œÜ\
LJKTÊ”Ê‹Ž
JJ‹ŒÍŠËŒMÊJKËKŒKŒKŒMÊJËŒJJKËŒL‹ŒËŒŠJËŒÍJJËËŒÍ‹ŒÍ‹Œ‹ŒÊKKŒLMJJËËŒÍKŒLËŒMËŒLÊJËŒJJËËKKŒ‹ŒLËŒLŠKKŒJJËËKKŒÎŒMŒMÊJËŒÍJJKËKËŒ‹ŒÊJËŒJJKËKÎŒMËŒLŠ_NÙ›ÜŠ]OLÓOMŒÓJÊÊY›ÜŠ]ÏLÔÏMŽÔÊÊÊ^Û]ÏTËÍŠŒ‹LKSKÍŒ
Œ‹LKÏSX]œÜ\
LJK^
ž
‹ŽMÊJJŠÌKKŒŠž
žŒJKWÊË^ZØJ
KOKŒ‹]Š
KJŠ
ÑK
K]ŠQK
JKÊŠ‘JKËL‹JŠ
ÑJK]ŠQJJKÊŠ‘JKËËÏTJ‹‹JNØËœ\Ú

‹L‹
‹ËŠKœ\Ú
^‹ÚËT‹ÚËKÚÊNÛ]OJKŒÍJKËŒMÍKJKŒLKKŒJ™JŠKŒÍJKKŒŠKÊŒ
ËŒŠŠO
JKRJ’JÓ
“KŒŒJËŒ
˜LJJKÏKKJÊOŒËŒÊ™J˜LJKŒLŠJŠŒKŒMN™J‹ŒÍ
•
•ËŒJ‹
KOPÛJJ

SÊKËŒÍŠJŠŒŠJJŠÌNÛJJ

SŠKËŒÊJŠŒŠJJKKŠJŒÍKŒL‹ŒŒNJJËŒŒŠJL‹KŒÍ‹ŒMKŒŠJËŒJJŒÍKKŒŒËŒKŒJJËŒN
JKŒ‹ŒŒ‹ŒJJËŒÊŠØJÊO‹ŽLßØJ
O‹ŽMŠJËŒLŠJŒLËŒKŒKŒŠNÛK˜ÛÜJŠK›][\TØØ[\ŠLJŒ‹KŒ‹V
JKI‰ŠÛÊ
LŠÑ
‘
ŒLJO‹Ž	‰”‹_ØJKŒËKŠŠKŒ‹T
JOŒN	‰”KŒM‰‰”‹KLŠI‰›K›][\TØØ[\ŠÌŠNÛ]KŒÌÍJÊOËŒMŠŠKU
KKŒN‹ŒJ’J
KŒÍ
JŠJNÕ‹ŒLÉ‰•M‰‰šØJR
OŒ	‰›K›\œ
ÍJKK›\œ
ËŽ
•JK‰‰šØJSÊOŒLI‰›K˜ÛÜJJKOÛK˜ÛÜJJN‘KI‰›K›][\TØØ[\ŠJKœ\Ú
Kœ‹K™ËK˜Š_Y›ÜŠ]OLÓOŒÓJÊÊY›ÜŠ]ÏLÔÏŽÔÊÊÊ^Û]ÏSJÊÔÎÙœ\Ú
ËÊÌKÊÍŠÌKÊÌKÊÍŠÌ‹ÊÍŠÌJ_[]Ï[™]ÈÙJˆÙ™NYˆŠNÙ›ÜŠ]HÙ–ËLKWJ^Û]ÏXË›[™ÝÌÎÙ›ÜŠ]×Ë[Ù–ÖÌKËŒKKÌŒWKËKŒKKÌKŒWWJXËœ\Ú
J‹ŒNÊ×ËŒLŠÞŠJ‹ŒÍL‹ŒLÊJËŒ
Kœ\Ú
JKœ\Ú
ËœŠ‹ËË™Ê‹ËË˜Š‹ÊNÙœ\Ú
ËÊÌKÊÌ‹ËÊÌ‹ÊÌËËÊÌËÊÍËÊÍÊÌJ_[][™]ÈÙNØ‹œÙ]]šX]JœÜÚ][Ûˆ‹™]È™JËÊJK‹œÙ]]šX]J››Ü›X[‹™]È™JÊJK‹œÙ]]šX]J˜ÛÛÜˆ‹™]È™JÊJK‹œÙ][™^

NÛ]O[™]ÈYJ‹ŠNÜ™]\›ˆK˜Ø\ÝÚYÝÏHLK™œ\Ý[PÝ[YHLK_Y[˜Ý[ÛˆÝJ‹KËK‹ÏLJ^Û]OV×KÏV×KV×KV×KV×NÙ›ÜŠ]ÏLÙÏNÙÊÊÊ^Û]OYËÙJŒŠ›ÊËŒLÊ™ÛÊÊËŒJœÊKO]
›ËÙJŠKŒJËJšØJÛÊÊŒËŒÊJJK[ÊŠJËMJšØJÛÊÊŒL‹ŽNN
œÊJËÉLJJKÏ[™]ÈÙJ–ÙÉ\‹›[™ÝJK›][\TØØ[\ŠŽ
ËŒJšØJÛÊÊKŒJJJNÙ›ÜŠ]OLÞOLÎÞJÊÊY›ÜŠ]HÙ–ËLKWJ^Û]Ï^KÌËÏPJŠKKÍJ”Ê”ÊNÙœ\Ú
ÛKJ—ËË—JKKœ\Ú

KËœ\Ú
ÛÊJKŒ‹JJJKœ\Ú
Ëœ‹Ë™ËË˜Š_[]YÊŽÙ›ÜŠ]OLÞOÎÞJÊÊZœ\Ú
ŠÞJŒ‹ŠÞJŒŠÌKŠÞJŒŠÌ‹ŠÞJŒŠÌKŠÞJŒŠÌËŠÞJŒŠÌŠ_[][™]ÈÙKO[™]È™JKÊNÙ‹œÙ]]šX]JœÜÚ][Ûˆ‹JK‹œÙ]]šX]J››Ü›X[‹™]È™JËÊJK‹œÙ]]šX]J˜ÛÛÜˆ‹™]È™JÊJK‹œÙ][™^

NÛ][™]ÈYJ‹ŠNÜ™]\›ˆ™œ\Ý[PÝ[YHLK˜Ø\ÝÚYÝÏHLÛY\Úœ[Ý™JËJ^Ù™›Ü‘XXÚ

ÐK‹Ë—KJOOžÛ]O]
ËŒLŠËÏYÛÊJJ“JÒJJJ‹ÏRJJJ“KYÛÊJJŽÝKœÙ]VŠKÊËŒM
Ê™ÛÊÊŒKÊÐJŒÊKKXŠÊËŒJ›JËË[JÊÊ‹ŽJËŒJÊ™ÛÊÊŒKŒÊÐJŒŠJ_JKK›™YYÕ\]OHL__]˜\ˆOVÞÜÚÚ[ŽˆˆØÙØM‹[ÛÙ‹Í_KÜÚÚ[ŽˆˆÍÙMH‹[ÛÙ‹KŽœ›ÝÎˆˆÌŒMŒLˆ‹\ˆˆÍXLÌ™ŸKÜÚÚ[ŽˆˆØÙ˜ÌŒ‹[ÛÙ‹ŒKÛŒKœ›ÝÎˆˆØNXMNYHŸKÜÚÚ[ŽˆˆØŒM˜È‹[ÛÙ‹KŒKœ›ÝÎˆˆÍXŒ™ŒXÈŸWNÙ[˜Ý[ÛˆÊŠ^Û]OZXÊšÛÝÈ‹‹ßJKY™ŠŠKÏYK˜›Û™\ÎÙKœ›ÛÝ›˜[YOH“[Ý\ˆÛÝÈŽÛ]OSK›X\
ÏOšÕJË
JNÙK›X\ÚÜÏZKVÌKœÜÚ][Û‹œÙ]
ŒÍKL‹ŒÍŠKVÌKœ›Ý][Û‹œÙ]
Œ‹ŒKKŒLÊKVÌKœØØ[KœÙ]ØØ[\ŠKŒŠKËšXY˜Y
VÌJNÛ]JËKË
OOžÛ][™]ÈÙNÜ™]\›ˆ‹œÜÚ][Û‹œÙ]
KË
KËœÜÚ][Û‹œÙ]
KÌ‹
KËœØØ[KœÙ]ØØ[\Š
K‹œ›Ý][Û‹žOZ‹˜Y
ÊKË˜Ú\Ý˜Y
ŠKŸNÜ™]\›ˆKš[™ÏVÜŠVÌWKKL‹KŒKÌ‹KKŽMJKŠVÌ—K‹KÍKÍMKŽLŠWKÖÈš[™
È—K˜Y
VÌ×JKVÌ×KœÜÚ][Û‹œÙ]
ŒL‹LKŒKŠKVÌ×Kœ›Ý][Û‹œÙ]
KŒ‹KŒKŒJKVÌ×KœØØ[KœÙ]ØØ[\ŠKŒŠKKš[OSÝJÍKŒ‹‹MŒÍKÈˆÍMH‹ˆÌØÌØH‹ˆÌ™Œ™LÍÈ—JKËœÚÚ\˜Y
Kš[K›Y\Ú
KK˜ÝY™œÏVÈ‹H‹ŠÈ—K›X\

ËJOOžÛ]ÏSÝJKŒÍ‹KLKÍKÈˆÎŽŽN‹ˆÍ™ÌMÙ—KŠØJNÜ™]\›ˆÖÈ™›Ü™X\›HŠÜ×K˜Y
Ë›Y\Ú
KË›Y\ÚœÜÚ][Û‹œÙ]
ÏOOH‹HËKŽ‹‹ŒMÊKË›Y\Úœ›Ý][Û‹žLßJKK›\Ý[[K™ÛÏLK[L_]˜\ˆÛOVËMŽKKËŽKÌWNÙ[˜Ý[ÛˆÔÊ‹K^ßJ^Û]Ï[‹˜›Û™\ËO]šÚ[™šYH‹]œ\Ù_Ï[‹›\ÝOO[[Ì˜LJTÊŒKK[‹›\Ý
JNÛ‹›\ÝYK‹™ÛÊÏJ
OOOHØ[ÈÌNŒ
K[‹™ÛÊJŠKPÛJ\Ê
JNÛ]O[‹™ÛËÏSX]™›ÛÜŠJ‹MJKPÚ

J‹MKXÊJŽJK[OO™ÛÊJÎŒŒÌÊÌËŒJKZ
ËLJJÊ
ÊKZ
ËLJJJ›Z
ÊŒKËLKÊJÊ
ÊŒKÊKZ
ÊŒKËLKÊJJ›OZOOOHœÝØ\ÙÛÊÊŠJ›ÊNŒZOOOHœ™XXÚÐÚ
ŠŒ‹ŒŠJÚ

K\ŠJŒÊNŒÏZOOOH›ÛÚÈÐÚ
ŠŒÊJÚ

K\ŠJ
NŒÙ›ÜŠ]H[ˆÊ[ÖÛWKœ›Ý][Û‹œÙ]

NÛ‹˜›ÙKœÜÚ][Û‹žOKŒ
™ÛÊJŒKŒJKË˜Ú\Ýœ›Ý][Û‹žKŒÊËŒJ˜JËŠœ
ËŒÍ
™ËË˜Ú\Ýœ›Ý][Û‹žKŒÍJ™ÛÊJ‹ÊKËœÚÚ\œ›Ý][Û‹žKKŒ‹KŒ
˜KK
œKŒÌŠ™ËË›™XÚËœ›Ý][Û‹žKŒL‹KŒJ˜KKŒŠœ
ËŒÍJ™ËË›™XÚËœ›Ý][Û‹žKŒJ™‹ËšXYœ›Ý][Û‹œÙ]
ŒKKŒÊœKŒJ™ËŒÍ
™
ŠK\
KŒŠ™ŠËJ™ÊKËšZ\‹œ›Ý][Û‹žKŒJËŒŒŠ˜JËŒJ™ÛÊJŒK
KËšZ\‹œ›Ý][Û‹žKKŒLŠ™ŽÙ›ÜŠ]ÛKW[Ù–ÖÈ‹H‹LWKÈŠÈ‹WWJ^Û]POŒÚYŠÖÈ\\ˆŠÛWKœ›Ý][Û‹œÙ]
ŒJ™ÛÊJ‹ŽJÐJKJÔÛVÌJJËŒÌŽ‹ŒJKLKJœ
ËŒŠ˜KJŠKŒMÊËŒ
™ÛÊJ‹Ž
KKŒLŠœ
ÊÔÛVÌ—JNŒ
JJKÖÈ™›Ü™X\›HŠÛWKœ›Ý][Û‹œÙ]
JËŒŠÔÛVÌWJN‹ŒMŠKKŒLŠœJ‹KŒLÊÊÔÛVÌ×JNŒ
JKÖÈš[™ŠÛWKœ›Ý][Û‹œÙ]
KŒL‹KJœJ‹ŒJ™ÛÊJŒKŽJÐJJKŠ^Û]Ï[ÖÈ\\ŠÈ—Kœ›Ý][Û‹ž
ÛÖÈ™›Ü™X\›JÈ—Kœ›Ý][Û‹ž
ÛÖÈš[™
È—Kœ›Ý][Û‹žÛ‹›X\ÚÜÖÌ×Kœ›Ý][Û‹žK]ËKŒß_ZYŠOOOHœÝØ\‰‰œ‹I‰ˆ[‹™Û™J^Û‹™Û™OLNÛ]O[‹›X\ÚÜÖÌKO[‹›X\ÚÜÖÌ×K[Kœ\™[ÏPKœ\™[[KœÜÚ][Û‹˜ÛÛ™J
KO[Kœ›Ý][Û‹˜ÛÛ™J
KOPKœÜÚ][Û‹˜ÛÛ™J
KÏPKœ›Ý][Û‹˜ÛÛ™J
KÏ[KœØØ[KžPKœØØ[KžÝ‹˜Y
JKË˜Y
JKKœÜÚ][Û‹˜ÛÜJŠKKœ›Ý][Û‹˜ÛÜJJKKœØØ[KœÙ]ØØ[\ŠÊKKœÜÚ][Û‹˜ÛÜJJKKœ›Ý][Û‹˜ÛÜJÊKKœØØ[KœÙ]ØØ[\Š
K‹›X\ÚÜÖÌOPK‹›X\ÚÜÖÌ×O[_ZHOOHœÝØ\‰‰Š‹™Û™OL
K‹š[™Ë™›Ü‘XXÚ

KJOOžÛKœ›Ý][Û‹žKŒJ™ÛÊJŒKŠÐJŒŠJËŒŠ˜KKœ›Ý][Û‹žKŒ
™ÛÊJŒKŒŠÐJ_JK‹š[K›[Ý™JKJK‹˜ÝY™œË™›Ü‘XXÚ
OO›K›[Ý™JKJ‹ŠJ_]˜\žÜÚ[Ž•ÛËÛÜÎ’‹N“Ù‹X^‘KZ[ŽMËXœÎ”•K^‘ßOSX]TÏ[O‘JMÊKŠJKÔÏ[OŠQTÊŠKŠ›ŠŠËLŠ›ŠJNÕšK[›]^ÜØØ[NŒK™[ˆLKÛ[ÛÝŒKÜš\Ü›Þ–ÖËL‹ŽKKŒ‹L‹Œ—KÌ‹ŽKLŒ‹‹Œ—WKÙ[‹ŒL‹\ŽžØÛÝˆˆÌŒÌŒŒ˜È‹YÙNˆˆÍMŒ‹ÛNˆˆÌLLÈ‹YÚˆˆÌŒÌŒŒ˜È‹[ˆˆÌŒÌŒŒ˜ÈŸK›Ü›\Î–Ñ™Jœ›Ø™H‹˜ÛÝ‹Ì‹‹KŒWKÌ‹KŒ—KÌ‹KŒMK
K‹‹–ÌK‹ËWK›X\
O‘™Jœ›Ø™H‹˜ÛÝ‹ÕÛÊŠŒKŒJË
J‹K‹ŠŠŒKŒJË
J‹KÕÛÊŠŒKŒJË
JŒKŒK‹ŒKŠŠŒKŒJË
JŒKŒKKŒMWKŒË‹ŒÊJKÝ
˜Ú\Ý‹˜ÛÝ‹ÌËŒKKŒL—KÌKŒKŒ‹ÎKJK‹‹–
O–Ñ™J˜Ú\Ý‹˜ÛÝ‹ÛŠ‹KËKKŒWKÛŠŒKŒÍK‹ŽKŒMWK‹ŒÍŒÊK™J˜Ú\Ý‹˜ÛÝ‹ÛŠŒKŒ‹ËKŒWKÛŠŒKÍKËKKWKŒM‹ŒËŒLŠK™J˜Ú\Ý‹˜ÛÝ‹ÛŠ‹ŽKËKŒWKÛŠŒKŒËKÍWKŒMŒËŒLŠWJKÝ
šXY‹˜ÛÝ‹ÌMKKŒŒ—KËÌ‹ŽÎKŒÊK™JšXY‹˜ÛÝ‹ÌKŒKKŒ×KÌKÍKLWK‹ŒŒÊK™JšXY‹˜ÛÝ‹ÌËÍKŒWKÌËŒËŒ—KŒ‹ËŒÊK‹‹\œ˜^K™œ›ÛJÛ[™ÝŒLK
‹JOOžÛ]YKÌL
ŒŠ“Ù‹ÏJJÌJKÌL
ŒŠ“Ù‹O\O–ÕÛÊŠJ‹‹
ÒŠŠJ‹Ž‹ŒŠËŒŠ’ŠŠWNÜ™]\›ˆ™JšXY‹˜ÛÝ‹J
KJÊKŒMKŒMKŒJ_JK‹‹–

‹JOO–Ñ™J\\ˆŠÙK˜ÛÝ‹ÛŠŒKŒ‹‹ŽKKŒWKÛŠŒ‹KŒWKŒÍ‹ŒŠK™J™›Ü™HŠÙK˜ÛÝ‹ÛŠŒ‹KŒÍKŒWKÛŠŒ‹ŒÍKŒKWKL‹ŒMJKÝ
™›Ü™HŠÙKšÛH‹ÛŠŒ‹ŒÎËŽMKŒ—KËŒÍ‹Œ‹ŒÍ—KŒ
WJWK›Ú[ÎžÜ›Ø™N–Ì‹‹KŒWKÚ\Ý–Ì‹‹KŒWKXY–ÌË‹KŒWK‹‹“Øš™XÝ™œ›ÛQ[šY\Ê

‹JOO–ÖÈ\\ˆŠÙKÛŠŒKŒ‹‹ŽKKŒWWKÈ™›Ü™HŠÙKÛŠŒ‹KŒÎŒWWWJJ_KX›Ý™NžØÚ\Ýˆœ›Ø™H‹XYˆ˜Ú\Ý‹‹‹“Øš™XÝ™œ›ÛQ[šY\Ê

‹JOO–ÖÈ\\ˆŠÙK˜Ú\Ý—KÈ™›Ü™HŠÙK\\ˆŠÙWWJJ_KÛ]ÜÎ–×KYÎ–×K™\ÜÎŠ‹KËKŠOOžÚYŠK˜ÛÛOOH˜ÛÝŠ\™]\›ˆ[Û]ÏKJËJ•ÛÊŠŒŠÕÛÊJŒKŒÊJŒ‹ŒŠÝ
ŒËŒJNÜ™]\›žØÛÛœ‹˜ÛÝ˜ÛÛ™J
K›\œ
‹™YÙKŒJËŒÍ
‘JÖÌWJJœÊK›][\TØØ[\ŠÊËJœÊK\‹ŒJœß__NÝ˜\ˆ•OJ
OO›™]È
Ý˜[œÜ\™[ˆL\Üš]NˆLKÚYNœÝ[šY›Ü›\ÎžÝžÝ˜[YNŒKÎžÝ˜[YNŒ__K™\^ÚY\Žˆ˜\žZ[™È™XÌˆŽÝ›ÚYXZ[Š
^Ý]]ŠŒ‹‹LKŽÝ™XÍÏ[[Ù[šY]ÓX]š^
™XÍ
‹‹‹KŠNÙ›Ø]Ï[[™Ý
[Ù[X]š^ÌKž^ŠNØËžJÏ\ÜÚ][Û‹žJœÎÙÛÔÜÚ][Û\›Ú™XÝ[Û“X]š^
˜ÎßH‹œ˜YÛY[ÚY\Ž˜˜\žZ[™È™XÌˆŽÝ[šY›Ü›H›Ø]ÎÝ›ÚYXZ[Š
^Ù›Ø][[™Ý
ŠKOX][Š‹žK‹ž
NÙ›Ø]š[O\Û[ÛÝÝ\
ËŠJŠK‹\Û[ÛÝÝ\
ËLŠJNÙ›Ø]˜^OJJËJœÚ[ŠJËŠÝ
‹ŠJJŠJËJœÚ[ŠJŒË‹]
‹ŽJJNÙ›Ø]ÛÝÏJK‹\Û[ÛÝÝ\
ËŽMKŠJJœÛ[ÛÝÝ\
ŠJŠŒN
ËŒÌŠœ˜^JNÝ™XÌÈÏ[Z^
™XÌÊL‹‹ŽMJK™XÌÊK‹ŽM‹ŽŠKš[JNÙ›Ø][—ÏLK‹\Û[ÛÝÝ\
ŒÎKKŠNÙÛÑœ˜YÐÛÛÜ]™XÍ
Z^
Ë™XÌÊŒŒËŒJK[—ÊKX^
[—Ë
š[JÙÛÝÊJšÊJNÂˆÚ[˜ÛYHÛÛÜœÜXÙWÙœ˜YÛY[‚ŸXJNÙ[˜Ý[ÛˆÔÊŠ^Û]OZXÊ[›]‹‹ßJKY™ŠŠKÏYK˜›Û™\ÎÙKœ›ÛÝ›˜[YOH•H[›]‹Kš[OVÓÝJÌK‹‹KMÈˆÌŒYŒŽ‹ˆÌNLNŒ‹ˆÌ˜ŒŽLÍ—KJKÝJNKŒL‹ËLËŒ‹ÈˆÌMLMXˆ‹ˆÌŒYŒŽ—KÊWNÙ›ÜŠ]ÙˆKš[J[Ëœ›Ø™K˜Y
›Y\Ú
NÙK˜ÝY™œÏVÈ‹H‹ŠÈ—K›X\

ŠOOžÛ]OSÝJLKKŒËLKŒKÈˆÌŒYŒŽ‹ˆÌMLMXˆ—K
ÙŠNÜ™]\›ˆK›Y\ÚœÜÚ][Û‹œÙ]

OOH‹HËLNŒJJ‹ŒÍKŠKÖÈ™›Ü™HŠÙK˜Y
K›Y\Ú
K_JNÛ]OYKœÝY™[™]ÈÙK[™]È
ØÛÛÜŽˆˆÌ˜ÌŽÌ‹[Z\ÜÚ]™NˆˆÌÌŒLˆŸJKÏ[™]È
ØÛÛÜŽˆˆÍÍMÈ‹[Z\ÜÚ]™NˆˆÌMLLÌYŸJKOJ‹KÊOOžÛ]O[™]ÈYJŠNÜ™]\›ˆKœÜÚ][Û‹œÙ]
KÊKK˜Ø\ÝÚYÝÏHLK˜Y
JK_NÙ›ÜŠ]LÙNÙ
ÊÊ^Û]XJ™]È
ŒMKKŒ
™ŒKKŒ
™‹ŒMKÊK‹ŒJ•ÛÊ
Œ‹ŒJKKŒJÙ
Œ‹ŒKŒJ’Š
ŒKÊJNÙ‹œ›Ý][Û‹žKŒÊ•ÛÊ
ŒÊK	‰˜J™]È
ŒMKŒMKŒL‹ÊKË
Œ‹Œ‹
_[]ÏXJ™]ÈÛŠŽMKŒÍKËÌÙŠŒKŒŠKËLKŒÍK
NØËœ›Ý][Û‹žKSÙŠ‹ŒÌNÙ›ÜŠ]Ù–ËLKWJ^Û]XJ™]È
ŒKŒŽJKË
‹Ž‹L‹ŒK
NÙ‹œ›Ý][Û‹žY
‹_YKœÝ[[™]ÈYJ™]ÈŠ‹ŽK‹ŽJK•J
JKKœÝ[‹œÜÚ][Û‹œÙ]
LKŒÍK
KKœÝ[‹œ™[™\“Ü™\M‹K˜Y
KœÝ[ŠKKœÜÚ][Û‹œÙ]
‹ÍKŽMJKK˜›ÙK˜Y
JNÛ][™]ÈYJ™]È	ŠKM‹LŠK™]È
ØÛÛÜŽˆˆÌLL‹›ÙÎˆL_JJNÛœØØ[KœÙ]
M‹ŽŒÍŠKœÜÚ][Û‹œÙ]
Ž
KËšXY˜Y

KK›[\ÏV×NÛ][™]È	ŠŒŒ‹K
NÙ›ÜŠ]LÙNÙ
ÊÊ^Û][™]ÈYJ™]È
ØÛÛÜŽˆˆÙ™˜ÙŽÈ‹˜[œÜ\™[ˆLJJKOY
Œ‹KŒÊËŒÍŠ™Ù‹œÜÚ][Û‹œÙ]
ÛÊJJœ
‹ÍKŽ
ÒŠJJœ
ŒKŒKŽKŒÊŠ
œ
JŒÊËŒŠK‹œØØ[KœÙ]ØØ[\ŠJËÊ”•JÛÊ
KŒÊJJKËšXY˜Y
ŠKK›[\Ëœ\Ú
Š_\™]\›ˆK™œ™YOJ
OO“
K‹‹–Ë‹‹™Kš[K‹‹™K˜ÝY™œ×K›X\
O™›Y\Ú™Ù[ÛY]žJK‹ËKœÝ[‹›X]\šX[‹‹™K›[\Ë›X\
O™›X]\šX[
JKK›\Ý[[K™ÛÏL_Y[˜Ý[ÛˆÊ‹K^ßJ^Û]Ï[‹˜›Û™\ËO]šÚ[™šYH‹]œ\Ù_Ï[‹›\ÝOO[[Ì‘JMÊŒKK[‹›\Ý
JNÛ‹›\ÝYK‹™ÛÊÏJ
OOOHØ[ÈÌNŒ
K[‹™ÛÊJŠKQÊ\ÊŒÊJNÛ]O[‹™ÛËÏZOOOH™š[šÈÐÔÊŠŒ‹
JÔÊ
K\ŠJŒËJNŒZOOOH˜Ø]YÚÌNŒÙ›ÜŠ][ˆÊ[ÖÚKœ›Ý][Û‹œÙ]

NÛ‹˜›ÙKœÜÚ][Û‹žOKŒJËŒŒŠ•ÛÊJ‹ŽJKKŽJ›Ëœ›Ø™Kœ›Ý][Û‹žKŒJËŒMŠ˜KKŒJ˜ÊËŒŒŠ›Ë˜Ú\Ýœ›Ý][Û‹žKŒ
•ÛÊJ‹Ž
JËŒJ˜ÊËŒÊ›ËšXYœ›Ý][Û‹œÙ]
ŒLŠËŒJ•ÛÊJ‹ŠKKŒJ˜ÊË
›ŒJ•ÛÊJ‹ŒÌÊKŒ
•ÛÊJ‹ÊJKÖÈ\\ŠÈ—Kœ›Ý][Û‹œÙ]
KŒNKŽJ˜ËŒŠKÖÈ™›Ü™JÈ—Kœ›Ý][Û‹œÙ]
KŒKKJ˜Ë
KÖÈ\\‹H—Kœ›Ý][Û‹œÙ]
ŒJ•ÛÊJ‹ÊKKJ˜ËŒM
KÖÈ™›Ü™KH—Kœ›Ý][Û‹œÙ]
KŒMKKŒŠ˜Ë
K‹œÝY™‹œÜÚ][Û‹œÙ]
‹ÍKKJ˜ËŒMJ•ÛÊJ‹ŽJJËJ˜ËŽMJÌKŠ˜ÊK‹œÝY™‹œ›Ý][Û‹œÙ]
ŒŠ•ÛÊJ‹JJËŠ˜ÊËŒJ˜KKŒ
ËŒJ›
K‹œÝ[‹›X]\šX[[šY›Ü›\Ë˜[YOYK‹œÝ[‹›X]\šX[[šY›Ü›\ËšË˜[YOJŽJËŒMJ•ÛÊJŒÊJJŠKKJ›
K‹œÝ[‹œØØ[KœÙ]ØØ[\ŠJËMJ˜ÊËŒÊ•ÛÊJŒ‹ŒÊJK‹›[\Ë™›Ü‘XXÚ


OOžÚ›X]\šX[›ÜXÚ]OJŒÍJËJ‘TÊJËÊ•ÛÊJŠÊËŒLÊ™
JÙ
ŒŠJJJŠÊÍŠŠ›[\ÏÏÌJOÌNŒ
_JNÙ›ÜŠ]Ùˆ‹š[JZ›[Ý™JJŒKŒKŒÍJØJŒKŒŠNÙ›ÜŠ]Ùˆ‹˜ÝY™œÊZ›[Ý™JKŒÊØJ_Y[˜Ý[Ûˆ”Ê
^Û][™]ÈÙKO[™]È
ØÛÛÜŽˆˆÌØLÙ‹[Z\ÜÚ]™NˆˆÌŒÌLˆŸJK[™]È
ØÛÛÜŽˆˆÍLLXH‹[Z\ÜÚ]™NˆˆÙ™˜ŒÍ‹[Z\ÜÚ]™R[[œÚ]NŒJKÏJKËLL
OOžÛ][™]ÈYJKÊNÜ™]\›ˆ‹œÜÚ][Û‹œÙ]

K‹˜Ø\ÝÚYÝÏHL‹˜Y
ŠKŸNÛÊ™]È
MKÍKK
KKŒJKÊ™]È
ŒLËŒ‹KÊKK‹ŽJKÊ™]È
KŒŽŒKŠKKK
KÊ™]È
‹ŒÍKŒKŠK‹ŒJKÊ™]È
Œ‹Œ‹MKŠKKÊNÙ›ÜŠ]OLØOŽØJÊÊ[Ê™]È
ŒÍKŒÍKKŒË
KK‹ŒKÛÊJ“Ù‹ÌÊJ‹ŠJ“Ù‹ÌÊJ‹
NÛ]O[™]ÈYJ™]ÈŠ‹ŠK™]È
Ý˜[œÜ\™[ˆL\Üš]NˆLK[šY›Ü›\ÎžÚÎžÝ˜[YNŒ_K™\^ÚY\Žˆ˜\žZ[™È™XÌˆŽÝ›ÚYXZ[Š
^Ý]]ŠŒ‹‹LKŽÙÛÔÜÚ][Û\›Ú™XÝ[Û“X]š^
›[Ù[šY]ÓX]š^
™XÍ
ÜÚ][Û‹KŠNßH‹œ˜YÛY[ÚY\Ž˜˜\žZ[™È™XÌˆŽÝ[šY›Ü›H›Ø]ÎÝ›ÚYXZ[Š
^Ù›Ø][[™Ý
ŠNÙ›Ø]O\ÝÊX^
‹K‹\ŠKKŠJ‹ŒŠšÎÙÛÑœ˜YÐÛÛÜ]™XÍ
K‹ŽŒÌJNÂˆÚ[˜ÛYHÛÛÜœÜXÙWÙœ˜YÛY[‚ŸXJJNÚKœ›Ý][Û‹žKSÙ‹Ì‹KœÜÚ][Û‹žOKŒL‹KœØØ[KœÙ]ØØ[\ŠJKKœ™[™\“Ü™\L‹‹˜Y
JNÛ]LÏ[[Ü™]\›žÙÜ›Ý\›‹ÜÙJKÊ^Û]\ÏOO[[Ì‘JMÊŒKË\ÊJNÜÏXËŠÏJ
K›]ÌNŒ
K\ŠJŠKQÊ[
ŠK›]ÎN
JJNÛ]\ŠŠŽLÊËŒÊ•ÛÊÊŽJÊKž
JJNÝ™[Z\ÜÚ]™R[[œÚ]OLKJšK›X]\šX[[šY›Ü›\ËšË˜[YOZ__]˜\ˆMÏ^ßNÓLJMËÐ”PÒÑSŽŠ
OOœËœ˜XÚÙ[ÝYNŠ
OOœUKÝ]œ˜XÚÙ[”›ÛÝŠ
OO–Kš\™Pœ˜XÚÙ[ŽŠ
OO‘ÕK[œ˜XÚÙ[ŽŠ
OO•ÕKÝ\œ˜XÚÙ[ŽŠ
OO“ÕKÝšZÙPœ˜XÚÙ[ŽŠ
OO”UKXÚÐœ˜XÚÙ[ŽŠ
OOš•KØ]\œ˜XÚÙ[ŽŠ
OO••_JNÝ˜\ˆHœÝXØÙ\ÜÈ‹H™˜Z[\™H‹ÔÏHœ[›š[™È‹ÏJLJOOŠØÛØÚÎŒÙYY›ŒK›Ù\ÎžßK˜[Y\Îžß_JK”ÏJ‹JOO›‹˜›Ø\™››Ù\ÖÙWOÏÏSØš™XÝ˜Ü™X]J[
NÙ[˜Ý[ÛˆUJŠ^Û]O[‹˜›Ø\™œÙYYŒNÜ™]\›ˆWYOLËWYOŒMËWYOK‹˜›Ø\™œÙYYYOŒ‹˜›Ø\™œÙYYÍŽMMÌŽMŸ]˜\ˆ[O[O™OO›ŠJOÑ–‹”Ï[O™OO›ŠJOÏÑÏJ‹‹›ŠOO™OOžÙ›ÜŠ]ÙˆŠ^Û]Ï]
JNÚYŠÈOOVŠ\™]\›ˆß\™]\›ˆŸKOJ‹‹›ŠOO™OOžÙ›ÜŠ]ÙˆŠ^Û]Ï]
JNÚYŠÈOOQ
\™]\›ˆß\™]\›ˆNÝ˜\ˆZJ‹K
OO›ÏOžÛ]OT”ÊËŠNÚYŠ
K[[ÏÌ
O›Ë˜›Ø\™˜ÛØÚÊÌYKN
\™]\›ˆŽÛ]]
ÊNÜ™]\›ˆOOQ	‰ŠK[[[Ë˜›Ø\™˜ÛØÚÊÓX]›X^
JJKŸNÝ˜\ˆTÏJ‹‹‹™JOOOžÛ]ÏT”ÊŠKOYK›X\

‹ÊOOŠÜNœ‹NœßJJK™š[\Š
ÜNœŸJOO“[X™\‹š\Ñš[š]J‹ÙZYÚ
I‰œ‹ÙZYÚŒ
NÚYŠË˜ÚÚXÙHO[[
^Û]ZK™š[™[™^
ÏOœËšOOO[Ë˜ÚÚXÙJNÚYŠL
^Û]Ü×OZKœÜXÙJ‹JKO\ËœK››ÙJ
NÚYŠHOOVŠ\™]\›ˆHOOZÔÉ‰™[]HË˜ÚÚXÙK_Y[]HË˜ÚÚXÙ_Y›ÜŠÚK›[™ÝÊ^Û]RUJ
JšKœ™YXÙJ

OO›
ÚœKÙZYÚ
KÏLÙ›ÜŠÜÏK›[™ÝLI‰œZVÜ×KœKÙZYÚÊ\‹OZVÜÊÊ×KœKÙZYÚÛ]ØWOZKœÜXÙJËJKÏXKœK››ÙJ
NÚYŠÈOOVŠ\™]\›ˆÏOOZÔÉ‰ŠË˜ÚÚXÙOXKšJKß\™]\›ˆŸNÙ[˜Ý[Ûˆ”Ê‹KLÏ^ßJ^Ü™]\›ˆ[X™\‹š\Ñš[š]J
I‰Œ	‰ŠK˜ÛØÚÊÏ]
KŠØ›Ø\™™K]N›ßJ_]˜\ˆÙ[Ož”ÊOOžÙK˜›Ø\™˜[Y\Ëš[[[ŸJK”ÏJ‹K
OO
‹™]K™\Ý[˜ÙKJKTÏ[O‘[JOO‘”ÊK‹
ÊOOÊJKÏ[O‘[JOO‘”ÊK‹
ÊOO›ÊJKÔÏVJTÊJKZ
œ™]™X]‹ÙŠœ™]™X]ŠJJK•OVJÊŒJKZ
™›ÛÝÈ‹ËÙŠ™›ÛÝÈŠJJK•OYÊÔËJÊLJKÙŠ™›ÛÝÈŠJKÙŠšÛŠJKUORTÊœÝšZÙKXÚÚXÙH‹ÝÙZYÚŒË›ÙN–JTÊMŠKZ
œÛ[H‹‹ŒËÙŠœÛ[HŠJJ_KÝÙZYÚŒ‹›ÙN‘Z
œ›ÛÝ‹‹ŒËÙŠœ›ÛÝŠJ_JKOYÊJ[JO›‹™]Kš\Ý]XÚÙY
K•JKÔË•KUKÙŠœ›ÛÝŠJNÙ[˜Ý[ÛˆÊLJ^Ü™]\›ˆÊŠ_Y[˜Ý[ÛˆÊ‹Ù\Ý[˜ÙN™OLL\Ý]XÚÙYHL_O^ßJ^Ü™]\›ˆ”ÊK‹Ù\Ý[˜ÙN“[X™\‹š\Ñš[š]JJOÓX]›X^
JNŒL\Ý]XÚÙYˆH]JK‹˜[Y\Ëš[[]˜\ˆœÏSØš™XÝ™œ™Y^™JÛX^ŒÌ‹X^š\™NŒK[š]X[›ÛÝÎŒËX^›ÛÝÎØ]\”\•[š]‹ŒKX[\•[š]š\™T\•[š]‹ŒKØ[ÔÙXÛÛ™ÎŒKŒÍK›ÛÝÙXÛÛ™ÎŒKŒ‹Û[TÙXÛÛ™Î‹ŽM_JKÝO[O“[X™\‹š\Ñš[š]JŠI‰›ŒÓX]›Z[Š‹L
NŒÏ[O“X]›X^
X]›Z[ŠKŠJNÙ[˜Ý[ÛˆÕJ‹OLJ^Ü™]\›ˆ\[ÙˆˆOHœÝš[™ÈŸ[‹š[J
_‹›[™ÝŽÛ[žÝ™\œÚ[ÛŽŒKÚ[™ˆ˜œ˜XÚÙ[ˆ‹\˜›Ü’Q›‹œË›X^š\™NŒK›ÛÝÎ–ÌK‹×K™^›ÛÝÝ]NˆØ[È‹\ÙU[YNŒ[[ˆ™›ÛÝÈ‹œ˜Z[ŽšÊJK™\Ý[›[\˜›Ü“ØÚÙYˆL[YˆLK\ÝÜžN›[_Y[˜Ý[ÛˆÔÊ‹J^Ü™]\›ˆ‹œ™\Ý[YK‹š\˜›Ü“ØÚÙYHLK‹œ›ÛÝÏV×K‹œÝ]OHØ[È‹‹œ\ÙU[YOL‹š\ÝÜžO^Ú\˜›Ü’Q›‹š\˜›Ü’Q[™[™Î™K[Y›‹œ[YKË‹‹›‹š\ÝÜž__Y[˜Ý[ÛˆJ‹J^ÚYŠ[Ÿ‹œ™\Ý[[‹œ›ÛÝËš[˜ÛY\ÊJJ\™]\›žØÝ]ˆL_NÚYŠ‹œ›ÛÝË›[™ÝPœË›X^›ÛÝÊ\™]\›žØÝ]ˆLK[™ÛYˆLNÛ]VÛ‹›™^›ÛÝ
ÊË‹›™^›ÛÝ
Ê×NÜ™]\›ˆ‹œ›ÛÝÏ[‹œ›ÛÝË™š[\ŠÏO›ÈOOYJK˜ÛÛ˜Ø]

KØÝ]ˆL™[[Ý™Y™KÜ›ÝÎ_Y[˜Ý[ÛˆÕJ‹J^ÚYŠ[Ÿ‹œ™\Ý[QÝJJJ\™]\›žØ\YYˆL_NÛ]QÝJJKÏ[‹šÜ™]\›ˆ‹šSX]›Z[ŠœË›X^‹š
Ý
œËšX[\•[š]
K‹™š\™O\Ê‹™š\™JÝ
œË™š\™T\•[š]
KØ\YYˆLX[Y›‹š[Ëš\™N›‹™š\™__Y[˜Ý[Ûˆ•J‹J^ÚYŠ[Ÿ‹œ™\Ý[QÝJJJ\™]\›žØ\YYˆL_NÛ][‹™š\™NÜ™]\›ˆ‹™š\™O\Ê‹™š\™KQÝJJJœËØ]\”\•[š]
K‹™š\™OOOL	‰Š‹œÝ]OHØ[È‹‹œ\ÙU[YOL
KØ\YYˆL]ZY]Œ	‰›‹™š\™OOOLš\™N›‹™š\™__Y[˜Ý[ÛˆUJ‹J^Ü™]\›ˆ[Ÿ‹œ™\Ý[QÝJJOÞÚ]ˆL_NŠ‹šSX]›X^
‹šQÝJJJKÚ]ˆL\ÝÜžN›‹šOOLÑÔÊ‹˜™X][ˆŠN›[J_Y[˜Ý[ÛˆÕJ‹Ý˜[YÝ™OHLKÙYY]˜Z[X›NHL_O^ßJ^Ü™]\›ˆ[Ÿ‹œ™\Ý[‹™š\™OŒY_]ÞÜ[YˆL_NŠ‹œ[YHLÜ[YˆLÛÛœÝ[YTÙYYŒK\ÝÜžN‘ÔÊ‹œ™\ÝÜ™YŠ_J_Y[˜Ý[Ûˆ•J‹K
^Û]ÏV×NÚYŠ[Ÿ‹œ™\Ý[[‹™š\™J\™]\›ˆÎÛ]OS[X™\‹š\Ñš[š]JJI‰™OŒÓX]›Z[ŠLŒJNŒÙ›ÜŠ‹˜œ˜Z[ÏÏZÊJNÚOŒYKNÊ^Û][‹œÝ]OOOHØ[ÈÐœËØ[ÔÙXÛÛ™Î›‹œÝ]OOOHœ›ÛÝÐœËœ›ÛÝÙXÛÛ™ÎœËœÛ[TÙXÛÛ™ËÏSX]›Z[ŠK‹[‹œ\ÙU[YJNÚYŠ‹œ\ÙU[YJÏ\ËKO\Ë‹˜œ˜Z[‹˜ÛØÚÊÏ\Ë‹œ\ÙU[YO‹LYKN
Xœ™XZÎÛ‹œ\ÙU[YOLÛ]O[‹œÝ]NØOOOHœ›ÛÝÛËœ\Ú
Ý\Nˆœ›ÛÝ‹YÎ–Ë‹‹›‹œ›ÛÝ×K›Û›][ˆLJN˜OOOHœÛ[H‰‰›Ëœ\Ú
Ý\NˆœÛ[H‹Ý™[™Ý‹JÛ‹™š\™J‹K›Û›][ˆLJK‹š[[VÊ‹˜œ˜Z[‹Ù\Ý[˜ÙNË™\Ý[˜ÙOÏÌL\Ý]XÚÙY˜HOOHØ[ÈŸJK‹œÝ]O[‹š[[OOHœ›ÛÝŸ‹š[[OOHœÛ[HÛ‹š[[ˆØ[ÈŸ\™]\›ˆßY[˜Ý[ÛˆUJŠ^Û]OH[Ÿ‹œ™\Ý[‹™š\™OOOLÈšYHŽ›‹œÝ]KYOOOHœ›ÛÝÐœËœ›ÛÝÙXÛÛ™Î™OOOHœÛ[HÐœËœÛ[TÙXÛÛ™ÎœËØ[ÔÙXÛÛ™ÎÜ™]\›žÚÚ[™™K\ÙN›ÜÊ‹œ\ÙU[YKÝ
NŒš\™N›Ë™š\™OÏÌ]ZY]ˆH[‰‰›‹™š\™OOOLØÚÙYˆH[‰‰›‹š\˜›Ü“ØÚÙY_]˜\žÜÚ[Žž‹ÛÜÎ›KN™ŒKX^—ÚZ[Ž™ÍËXœÎ˜ÌK^”TË\Ý•”ßOSX]UO[O—Ú
ÍÊKŠJK™[OŠVUJŠKŠ›ŠŠËLŠ›ŠJKYJ‹KËK‹ËOLÏHœ›ÛÝŠOOžÛ]V×KYK›X\

‹JOOÞWKXŠKU”Ê‹‹™
KOY›X\
O˜‹ÙŠKXÌJVÌWJOŽÖÝVÌ—K]VÌWN–ÌKKÏ\œ™YXÙJ
‹KJOO˜ŠÞJVÓWK
KO\›X\

‹JOO˜‹YÊVÞWJKOU”Ê‹‹›JK[K›X\
O˜‹ÐJKÏVÝVÌWJ–Ì—K]VÌ—J–ÌWKVÌ—J–ÌK]VÌJ–Ì—KVÌJ–ÌWK]VÌWJ–ÌWNÙ›ÜŠ]LØŽØŠÊÊ^Û]OSOOžÛ]ÏSKÍËÏX‹ÜŠŒŠ™ŒJÔÊœÊŒŠ™ŒJØKJÖÌJÊÖÌWK[ÖÌJJ”ÊJŠJËŒN
žŠJŒKŽJØŠŒ‹ŒÊJNÜ™]\›–ÌK—K›X\
ÏO™VÐ×JÙÐ×J”ÊÊ–Ð×J›JÊJÝÖÐ×JžŠÊJJž
_NÙ›ÜŠ]OLÓOÎÓJÊÊ[œ\Ú
™J‹‰LÏOOLÈ™\šÈŽ˜ËJJKJJÌJKVÌJÊVÌWKZVÌJJ“KÍËVÌJÊVÌWKZVÌJJŠJÌJKÍËŒMŠJ_\™]\›ˆNÕšK˜œ˜XÚÙ[^ÜØØ[NŒK™[ˆLKÜš\ÜŒÌ›Þ–ÖËM‹ŒKKŒKLËŽWKÍ‹ŒKLË‹WKÙ[‹Œ‹\ŽžÜ›ÛÝˆˆÍ˜LM‹\šÎˆˆÍŒÍŒ™H‹[NˆˆÎMÎMXH‹[šÎˆˆÍÙŒ‹ÛNˆˆÌLŒŒH‹[ˆˆÍ˜LM‹YÚˆˆÎMÎMXHŸK›Ü›\Î–Ñ™Jš\È‹™\šÈ‹ÌŽK—KÌ‹Œ‹K—KŽMKŽJK‹‹”YŠš\È‹ÌŒËK—KÌ‹‹KWKÌKŽWKËŒÌ‹Œ×KK
K‹‹–
O–ÌK‹ËK™›]X\
OOžÛ]M‹ÊÙJ‹Ì‹ÏLKŒÍJËŒŒŠ™KKŒJ™J™KO\O–ÛŠžŠŠ™ŒJJ›Ë
ËŒÍJžŠŠŒ‹ŒŠKKÍJÊK[JŠ™ŒJJJŒKŒLŠËŒJ™WNÜ™]\›–ÌK‹ËK›X\
O‘™J˜Ú\Ý‹ILÈœ›ÛÝŽˆ™\šÈ‹J‹ÍK
KJ
ŠÌJKÍK
KŒ‹KŒŠœ‹ŒNKKŒŠœ‹ŒM
J_JJK‹‹”YŠ˜Ú\Ý‹Ì‹Œ‹KŽMWKÌLKMWKËŒÎWKËŒÍŒÍKËJKÝ
˜Ú\Ý‹œ›ÛÝ‹ÌLŒËKÌ‹Œ‹ŽKŒWKJK‹‹”YŠ˜Ú\Ý‹ËL‹KLŒ‹KŒWKÌ‹KLŒ‹KŒWKËŒ‹Œ—KËŒËŒ×KŽKŠK™JšXY‹œ›ÛÝ‹ÌLŒË×KÌLK—KŒ‹MK
KÝ
šXY‹œ›ÛÝ‹ÌL‹‹WKËÎŽMKŽ—KŒÍJK™JšXY‹œ[H‹ÌLŽMKËŒKÌL‹ËŒÍKŒMKŒŒKŒLŠK‹‹–
O–Ñ™JšXY‹™\šÈ‹ÛŠ‹ŒMKLKŒMKËŒWKÛŠ‹ÍKLKŒK‹ÍWKŒ‹ŒMŒLŠKÝ
šXY‹šÛH‹ÛŠ‹ŒÍLŽ‹ËŒWKËŒŒËŒ‹ŒKŒJK™JšXY‹œ›ÛÝ‹ÛŠ‹Œ‹LŒ‹‹ÍWKÛŠ‹ŽMKK‹ŽWKŒMKŒËŒ
K™JšXY‹™\šÈ‹ÛŠ‹ŒÍ‹KŽMK×KÛŠ‹Œ‹ŒÍKËŒMWKŒLËŒËŒŠK™JšXY‹œ›ÛÝ‹ÛŠ‹ŒL‹KŽKËŒL—KÛŠ‹ŒŒ‹ÍKËŒ×KŒLKŒËŒJK™JšXY‹œ›ÛÝ‹ÛŠ‹Œ‹LÍK‹Œ×KÛŠŒKŒKLŒ‹‹ŒWKŒËŒKŒŠWJK™JšXY‹œ›ÛÝ‹ËKŒ‹LŒ‹‹Ì—KËŒ‹LŒ‹‹Ì—KŒÍŒÍŒJKÝ
šXY‹šÛH‹ÌLŒKËŒL—KËŒÍ‹ŒLËŒ—KŒJK‹‹–

‹JOO–Ë‹‹”YŠ\\ˆŠÙKÛŠŒ‹ŒËLŒKKÛŠŒËËËŒKŒ×KË‹ŒÍKËŒÌ‹Œ×K‹ŠK‹‹”YŠ™›Ü™HŠÙKÛŠŒËËËŒKŒ×KÛŠ‹Ë‹KŒWKËŒÎ—KËŒŽŒ×KËŠŒŠKÝ
š[™ŠÙKœ›ÛÝ‹ÛŠKËŒ‹KŒWKËŒ‹‹Œ—KŒÊK‹‹–ËLKKKKKKWK›X\

ÊOO‘™Jš[™ŠÙKÉLÈ™\šÈŽˆœ›ÛÝ‹ÛŠÊÝ
‹ŒK‹ŽKKWKÛŠÍJÝ
‹Œ‹ŽMJËŒJ˜ÌJ
KKŽJËŒJŠKKXÌJ
JWKŒŒ‹ŒËŒJJK™Jš[™ŠÙKœ[H‹ÛŠŒËËŒKK—KÛŠŒËŽKŽK‹Œ—KŒ‹ŒËŒJK‹‹”YŠYÚŠÙKÛŠ‹ŽËK—KÛŠŒKK‹‹Œ×KËŒÍ—KËŒÍ‹Œ×KKŠK‹‹”YŠœÚ[ˆŠÙKÛŠŒKK‹‹Œ×KÛŠŒK‹KKŒ×KËŒÍŒÍ—KËŒËŒŽKKŠŒÊK‹‹–ËLKK—K›X\
O‘™J™›ÛÝŠÙK™\šÈ‹ÛŠŒK‹KŒ—KÛŠŒKŠÝ
‹MJ›‹ŒL‹KKŒÊ˜ÌJ
KJOOLÌKŽNŒ
WKŒÌ‹ŒŒŠJWJK™J˜Ú\Ý‹œ[šÈ‹ÌK‹LKWKÌLK‹L‹ŒWKŒŒNŒŠWK›Ú[ÎžÚ\Î–ÌKŒ‹K—KÚ\Ý–Ì‹K—KXY–ÌLŒË×K‹‹“Øš™XÝ™œ›ÛQ[šY\Ê

‹JOO–ÖÈ\\ˆŠÙKÛŠŒ‹ŒËLŒKWKÈ™›Ü™HŠÙKÛŠŒËËËŒKŒ×WKÈš[™ŠÙKÛŠ‹Ë‹KŒWWKÈYÚŠÙKÛŠ‹ŽËK—WKÈœÚ[ˆŠÙKÛŠŒKK‹‹Œ×WKÈ™›ÛÝŠÙKÛŠŒK‹KKŒ×WWJJ_KX›Ý™NžØÚ\Ýˆš\È‹XYˆ˜Ú\Ý‹‹‹“Øš™XÝ™œ›ÛQ[šY\Ê

‹JOO–ÖÈ\\ˆŠÙK˜Ú\Ý—KÈ™›Ü™HŠÙK\\ˆŠÙWKÈš[™ŠÙK™›Ü™HŠÙWKÈYÚŠÙKš\È—KÈœÚ[ˆŠÙKYÚŠÙWKÈ™›ÛÝŠÙKœÚ[ˆŠÙWWJJ_KÛ]ÜÎ–×KX™\Î–Ë‹‹–
O–ÌK‹ËK›X\
OOžÛ]M‹ŠÙJŒKŒMKÏLKÊËŒÍJžŠJŒKŒŠËŠNÜ™]\›žØ›Û™Nˆ˜Ú\Ý‹Î™ILÈˆÍ™MÌÙˆŽˆˆÎH‹Î–ÖÛŠ‹ŒKLKËKŒJ™KŒM×KÛŠ›Ê‹ÍK
ËŒMKL‹ŒKKŒJ™KŒMWKÛŠ›ÊŒKŒMK
ËÍKL‹KŒJ™KŒL×KÛŠ›ÊŒKŒK
ÌKJËŒJžŠJŒ‹ÊÛŠKLK‹KŒJ™KŒWW__JJK‹‹\œ˜^K™œ›ÛJÛ[™ÝŒLßK
‹JOOžÛ]JKÌL‹KJJŒ‹‹ÏL‹ŒŠÌKŒJ˜ÌJŠJŒJJKO^Š
J‹ËLLKŒJÛJ
J‹NÜ™]\›žØ›Û™NˆšXY‹Î™ILÈˆÍLØLÌHŽˆˆÍYLØˆ‹Î–ÖÚK‹‹ŒMWKÚJŒKËŠËÍKKKŒLWKÚJŒ‹ŒÊËŒÊžŠJKŠÌKŒJË
žŠJŒŠKŒ‹Œ×KÚJŒ‹ŠËJžŠJŒKŒÊKŠËŽJËÊžŠJŒ‹ŠKK[ËLKŒ—W__JK‹‹\œ˜^K™œ›ÛJÛ[™ÝŽ_K
‹JOOžÛ]JKÎKJJŒ‹Ï^Š
JŒKŒËOLLŠËJ›J
JËŒÊžŠJŒÊNÜ™]\›žØ›Û™NˆšXY‹ÎˆˆÍLØLÌH‹Î–ÖÛËKKŒ×KÛÊŒKŒÊËŒŠžŠJJKJË‹ŒËŒWKÛÊŒKJË
žŠJŒŠKJËÍJË
žŠJKK‹ŒMWW__JWKYÎ–×K™\ÜÎŠ
OO›[NÙ[˜Ý[Ûˆ•J
^Û]V×KOV×KV×KÏV×NÙ›ÜŠ]LÜMŽÜŠÊÊY›ÜŠ]ÈÙ–ËLKWJ^Û]O\‹Í‹ÏKŒÍ
žŠJ™ŒJJŠ‹Ž
ŠKKŒJ˜JNÛ‹œ\Ú
Ê˜ËJŒKŒMKŒJžŠJŒ‹
KJÏÌ‹ŒŠJKKœ\Ú
Ê‹ŒKJNÛ]\ÏÌN‹ÍNÝœ\Ú
ŒÍŠ›ÌŠ›Œ
›
_Y›ÜŠ]LÜŽÜŠÊÊY›ÜŠ]ÏLÜÏŽÜÊÊÊ^Û]O\ŠŒÊÜÎÛËœ\Ú
KJÌKJÌËJÌKJÍJÌÊ_[]O[™]ÈÙNÜ™]\›ˆKœÙ]]šX]JœÜÚ][Ûˆ‹™]È™J‹ÊJKKœÙ]]šX]J››Ü›X[‹™]È™JKÊJKKœÙ]]šX]J˜ÛÛÜˆ‹™]È™JÊJKKœÙ][™^
ÊK™]ÈYJK™]È
Ý™\^ÛÛÜœÎˆLÚYNœÝ[Z\ÜÚ]™NˆˆÌXÌØLLŸJJ_Y[˜Ý[ÛˆÔÊŠ^Û]OZXÊ˜œ˜XÚÙ[ˆ‹‹ßJKYK˜›Û™\ÎÙKœ›ÛÝ›˜[YOH“Ûœ˜XÚÙ[ˆŽÛ]ÏV×KOV×KV×KÏV×NÙ›ÜŠ]ÏLØÏŽØÊÊÊ^Û]XÊŒ‹XËÍKKŽMJ“X]œÜ\
KJ
Œ‹LJJŠŒŠJŠMJËJ˜ÌJŠÊËÊJJK^Š
J™OKJÚ
ŒËKMJÛJ
J™
‹ŽÏKŒJËŒLÊ˜ÌJŠÊŒËŒJJKO[Ë›[™ÝÌÎÙ›ÜŠ]ÐK‹×[Ù–ÖÌKKÌKKÌWKËLKKÌLWKÌLKWJ^ÛËœ\Ú
ŠÐJ™ËJÝŠ™ÊŒKŒË
ÝÊ™ÊKKœ\Ú
K‹ÊNÛ]]ŒÌN‹NÜËœ\Ú
KÊ˜‹MJ˜Š˜‹Œ
˜Š_Y›ÜŠ]ÐK‹×[Ù–ÖÌ‹WKÌË—KÌ×KÌKKÍKK—KÍK‹×KÍKËKÍKWWJ\‹œ\Ú
JÐKJÝ‹JÝÊ_[]O[™]ÈÙNÜ™]\›ˆKœÙ]]šX]JœÜÚ][Ûˆ‹™]È™JËÊJKKœÙ]]šX]J››Ü›X[‹™]È™JKÊJKKœÙ]]šX]J˜ÛÛÜˆ‹™]È™JËÊJKKœÙ][™^
ŠKK˜ÛØ[[™]ÈYJK™]È
Ý™\^ÛÛÜœÎˆL[Z\ÜÚ]™NˆˆÙ™XLLˆ‹[Z\ÜÚ]™R[[œÚ]N‹ŽJJK˜Ú\Ý˜Y
K˜ÛØ[
KK›YÚ[™]ÈJˆÙ™ØL˜È‹ŒM‹ŠKK›YÚœÜÚ][Û‹œÙ]
‹KŒŠK˜Ú\Ý˜Y
K›YÚ
KK™^Y\ÏVËLKWK›X\
ÏOžÛ][™]ÈYJK˜ÛÛ™J
KK˜ÛØ[›X]\šX[
NÜ™]\›ˆ™Ù[ÛY]žKœÙ]˜]Ô˜[™ÙJ
K™Ù[ÛY]žK˜[œÛ]J[ÖÌK[ÖÌWJËŒL‹[ÖÌ—JKœØØ[KœÙ]ØØ[\ŠJKœÜÚ][Û‹œÙ]
Ê‹ŒÍL‹‹LŠKšXY˜Y

KJKK›XYV•J
KK›XY‹œÜÚ][Û‹œÙ]
ÍKKKKŽJKK›XY‹œ›Ý][Û‹œÙ]
KKKKJKšXY˜Y
K›XYŠKK™œ™YOJ
OO“
KK˜ÛØ[›X]\šX[K›XY‹›X]\šX[
KK›\Ý[[K™ÛÏLK™š\™OLKK˜ÞXÛOL_Y[˜Ý[Ûˆ”Ê‹K^ßJ^Û]Ï[‹˜›Û™\ËO]šÚ[™šYH‹]œ\Ù_Ï[‹›\ÝOO[[Ì—Ú
ÍÊŒKK[‹›\Ý
JNÛ‹›\ÝYNÛ]OJKKŠOO›JÊK[JJŠKTTÊ\ÊŠJNÛ‹™ÛÏXJ‹™ÛËOOOHØ[ÈÌNŒÊK‹™š\™OXJ‹™š\™K™š\™OÏÌKK
K‹˜ÞXÛJÏ\ÊŒ‹ŒÊ›‹™ÛÎÛ]Ï[‹™ÛË[‹˜ÞXÛK[‹™š\™KZOOOHœ›ÛÝÕ™ŠŠŒ‹JJ•™Š
K\ŠJŒÊNŒZOOOHœÛ[HÕ™ŠŠŒ‹
JŠKU™Š
‹KMJJŽJJNŒOZOOOHœÛ[HÕ™Š
‹KMJJŽJJ•™Š
K\ŠJŒÊNŒÙ›ÜŠ]H[ˆÊ[ÖÛWKœ›Ý][Û‹œÙ]

NÛ‹˜›ÙKœÜÚ][Û‹žOKŒJ˜ÌJŠ
JJ˜ËKŠ™KJK‹˜›ÙKœ›Ý][Û‹žKŒJžŠ
J˜ËËš\Ëœ›Ý][Û‹žKŒJËŒN
™
ËŒMJKKŒLŠ™‹Ë˜Ú\Ýœ›Ý][Û‹žKŒM
ËŒJžŠJ‹ŽJJË
™KŠ™ŠËJKË˜Ú\Ýœ›Ý][Û‹žOKŒJžŠ
J˜ËËšXYœ›Ý][Û‹œÙ]
KŒLŠËŒJžŠJ‹MJJËŒŠŠKZ
KKŒJ™ŒN
žŠJ‹ŒÌJKŒÊžŠJ‹ÊJNÙ›ÜŠ]ÛKW[Ù–ÖÈ‹H‹LWKÈŠÈ‹WWJ^Û]^Š
ÊOŒÌ™ŒJJNÛÖÈ\\ˆŠÛWKœ›Ý][Û‹œÙ]
KŒÍJŠ˜ËKMJ™L‹ŒJ™‹KŒÍJKPJŠŒLŠËŒLŠ™KŒJ™ŠJKÖÈ™›Ü™HŠÛWKœ›Ý][Û‹œÙ]
KŒL‹KŒÍJ™K
™‹PJ‹ŒŠKÖÈš[™ŠÛWKœ›Ý][Û‹œÙ]
ŒMJžŠJ‹Ž
ÐJJËJ™
KÖÈYÚŠÛWKœ›Ý][Û‹žKŒÊŠ˜ËKŒL‹ÖÈœÚ[ˆŠÛWKœ›Ý][Û‹žK
—Ú
J
ÊOŒÌ™ŒJJJJ˜ÊËŒLŠËŒŠ™ÖÈ™›ÛÝŠÛWKœ›Ý][Û‹žKKŒŠŠ˜ß[]Z
ŠÍJËŒN
žŠJËŒÊJËŒLŠžŠJŒL‹ŒJÌJJNÛ‹˜ÛØ[›X]\šX[™[Z\ÜÚ]™R[[œÚ]OLKŒJœ‹˜ÛØ[›X]\šX[˜ÛÛÜ‹œÙ]ØØ[\ŠŒLŠËŽ
š
K‹›YÚš[[œÚ]OMÌ
œÛ]ÏU™ŠKZ
ŒKŠNÛ‹›XY‹œØØ[KœÙ]ØØ[\ŠÚ
ŒKÊJK‹›XY‹œ›Ý][Û‹žKKJËŒLŠžŠJŒKÊ_]˜\ˆ•O[[Ù[˜Ý[ÛˆTÊ
^Û][™]ÈÙKOR•_VÈˆÍ˜LM‹ˆÍLØLÌH‹ˆÎH—K›X\
O›™]È
ØÛÛÜŽœŸJJKV×NÙ›ÜŠ]LÜÎÜŠÊÊ^Û]ÏV×KV×NÙ›ÜŠ]LÙNNÙŠÊÊ^Û]OY‹ÎK\ŠŒ‹ŒJÝJÏKMJŠK]JJŠK]J‹
KOKŒÍ
ŠK]JJŠ‹Ž
ËŒ‹O^Š
J™ÊÝJJŒKK[J
J™ËÏ]JKŒ‹KÙ›ÜŠ]LØŽØŠÊÊ^Û]OX‹ÍŠŒŠ™ŒNØËœ\Ú
JÛJJJ›KÊËŒÊ›JžŠJŒŠKŠÞŠJJ›J__Y›ÜŠ]LÙNÙŠÊÊY›ÜŠ]OLÝOŽÝJÊÊ^Û]YŠŠÝKÏYŠŠÊJÌJIMŽÛœ\Ú

Í‹ËË
Í‹ÊÍŠ_[][™]ÈÙNÚœÙ]]šX]JœÜÚ][Ûˆ‹™]È™JËÊJKœÙ][™^

K˜ÛÛ\]U™\^›Ü›X[Ê
NÛ][™]ÈYJVÜ—JNÙ˜Ø\ÝÚYÝÏHL‹˜Y

Kœ\Ú

_[]ÏLO[[Ü™]\›žÙÜ›Ý\›‹ÜÙJ‹Ê^Û]OZOOO[[Ì—Ú
ÍÊŒKËZJJNÚO\ËÊÏJK[ÊJŠKTTÊXJŒLJJNÙ›ÜŠ]ÈÙˆ
XËœØØ[KœÙ]
KËJKËœ›Ý][Û‹žKŒJžŠÊŒKÊÜ‹ž
___]˜\ˆÏ^ßNÓLJËÒÓÕÎŠ
OOšÚKXØÝ\ÙPÜ™]ÎŠ
OO›’ÚÛÜÙRÛÝÐÛÜNŠ
OOËÛÝÐÝYNŠ
OOœ’[œÜXÝÜ™]ÎŠ
OOX]™RÛÝÑšYÚŠ
OO˜ÒÝ\ÛÝÑšYÚŠ
OOšRÝ\[\ÜÝÜŽŠ
OO™RÝšZÙRÛÝÎŠ
OO˜RXÚÒÛÝÑšYÚŠ
OOœÒXÚÒ[\ÜÝÜŽŠ
OO›ÒJNÝ˜\ˆÚOSØš™XÝ™œ™Y^™JÚ[\ÜÝÜ”ÙXÛÛ™ÎŽLXØÝ\Ø][Û“ØÚÎŒL‹Ü›Û™Õ\ÝŒKÝØ\ÙXÛÛ™Î‹ŽKÛÜTÙXÛÛ™ÎŽÝ\š]™TÙXÛÛ™ÎŒKÚ[™ÙXÛÛ™ÎŒKŒK™XÛÝ™\”ÙXÛÛ™ÎŒKKX^ŒJKMÏ[O\[ÙˆOHœÝš[™È‰‰›‹›[™ÝŒ	‰›‹›[™ÝNTÏJ‹K
OO“X]›X^
KX]›Z[ŠŠJK”Ï[O“[X™\‹š\Ñš[š]JŠI‰›ŒÓX]›Z[Š‹LŒ
NŒÕO[O–TÊ[X™\‹š\Ñš[š]JŠOÛŽŒKS[X™\‹‘TÒSÓŠK	OVÈ˜[œÝÙ\ˆ‹™›ÛÝš[‹œ™Y›XÝ[Ûˆ—NÙ[˜Ý[ÛˆR
‹OL
^Û]VË‹‹›™]ÈÙ]

\œ˜^Kš\Ð\œ˜^JŠOÛŽ–×JK™š[\ŠMÊJWNÜ™]\›ˆ›[™ÝÛ[žÝ™\œÚ[ÛŽŒKÚ[™ˆš[\ÜÝÜˆ‹YÎ˜[ÙRQÓX]™›ÛÜŠÕJJJ›[™Ý
WK[YNŒØÚÎŒ\ÝÜÝŒ]šY[˜ÙNžßK™\Ý[›[_Y[˜Ý[Ûˆ
‹KØ]˜Z[X›N›ÏHL[œÝÙ\’Û›ÝÛŽšOHL_O^ßJ^ÚYŠ[Ÿ‹œ™\Ý[[‹šYËš[˜ÛY\ÊJ_IKš[˜ÛY\Ê
_[ßOOH˜[œÝÙ\ˆ‰‰ˆZJ\™]\›ˆ[Û]YOOO[‹™˜[ÙRQÜ™]\›ˆ‰‰Š‹™]šY[˜ÙVÙWOÏÏV×K‹™]šY[˜ÙVÙWKš[˜ÛY\Ê
_‹™]šY[˜ÙVÙWKœ\Ú

JKÚY™K[Ý\ÜXÚ[Ý\ÎœŸ_Y[˜Ý[Ûˆ’
‹J^Ü™]\›ˆ[Ÿ‹œ™\Ý[[‹šYËš[˜ÛY\ÊJ_‹›ØÚÏŒÞØXØÙ\YˆL_N™OOO[‹™˜[ÙRQÊ‹œ™\Ý[Hœ™]™X[Y‹ØXØÙ\YˆLÛÜœ™XÝˆL\ÝÜÝŒJNŠ‹›ØÚÏZÚK˜XØÝ\Ø][Û“ØÚË‹\ÝÜÝ
ÏZÚKÜ›Û™Õ\ÝØXØÙ\YˆLÛÜœ™XÝˆLK\ÝÜÝšÚKÜ›Û™Õ\ÝJ_Y[˜Ý[ÛˆÒ
‹J^ÚYŠ[Ÿ‹œ™\Ý[
\™]\›ˆŽÛ]V”ÊJNÜ™]\›ˆ‹[YOSX]›Z[ŠÚKš[\ÜÝÜ”ÙXÛÛ™Ë‹[YJÝ
K‹›ØÚÏSX]›X^
‹›ØÚË]
K‹[YOZÚKš[\ÜÝÜ”ÙXÛÛ™É‰Š‹œ™\Ý[H˜[š\ÚYŠKŸY[˜Ý[ÛˆÊÛ\Ý[™[^N›[[Ø\Z[”ÝÙ\Ž™O[[›ÙRQÎV×KÝÙ\’QÎ›ÏV×K™Y™\Ø\Z[ŽšOHL_O^ßJ^Û]PMÊŠI‰š[˜ÛY\ÊŠOÞÝ\Nˆ™[™[^H‹Y›ŸN›[ÏPMÊJI‰›Ëš[˜ÛY\ÊJOÞÝ\NˆœÝ˜^H‹Y™_N›[Ü™]\›ŠOÜßŽœŸÊ_Ý\Nˆ˜›ÙH‹Yˆœ™XXÚŸ_Y[˜Ý[Ûˆ”Ê‹J^Û‹œÝ]OHœÝØ\‹‹œ\ÙU[YOL‹œ[™[™ÏYK‹˜ÛÜO[[‹˜ÛÜSYL‹™˜XÙOJ‹™˜XÙJÌJIMY[˜Ý[ÛˆR
^ßJ^Û]^Ý™\œÚ[ÛŽŒKÚ[™ˆšÛÝÑšYÚ‹š\œÝ›‹™š\œÝOOHLK[YNŒ\ÙU[YNŒÝ]NˆšYH‹šÚK›X^ÛÜN›[[™[™Î›[ÛÜSYŒ˜XÙNŒÞXÛNŒ™\Ý[›[]ÎŒNÜ™]\›ˆ”ÊÊŠJKY[˜Ý[Ûˆ’
Š^ÚYŠ[Ÿ‹œ™\Ý[
\™]\›žÚÚ[™ˆšYH‹\ÙNŒ˜XÙN›Ë™˜XÙOÏÌ[™\˜X›NˆL_NÛ]O[‹œÝ]OOOHœÝØ\ÚÚKœÝØ\ÙXÛÛ™Î›‹œÝ]OOOHÚ[™ÚÚKÚ[™ÙXÛÛ™Î›‹œÝ]OOOHœ™XÛÝ™\ˆÚÚKœ™XÛÝ™\”ÙXÛÛ™ÎšÚK˜ÛÜTÙXÛÛ™ÎÜ™]\›žÚÚ[™›‹œÝ]OOOHœÝØ\ÈœÝØ\Ž›‹œÝ]OOOHÚ[™Èœ™XXÚŽ›‹œÝ]OOOHœ™XÛÝ™\ˆÈ›ÛÚÈŽˆØ[È‹\ÙN–TÊ‹œ\ÙU[YKÙKJK˜XÙN›‹™˜XÙK[™\˜X›N›‹œÝ]OOOHœÝØ\Ÿ_Y[˜Ý[ÛˆÒ
‹K^ßJ^Û]ÏV×NÚYŠ[Ÿ‹œ™\Ý[
\™]\›ˆÎÛ]OV”ÊJNÙ›ÜŠÚOŒYKN	‰ˆ[‹œ™\Ý[Ê^Û][‹œÝ]OOOHœÝØ\ÚÚKœÝØ\ÙXÛÛ™Î›‹œÝ]OOOHØ[ÈÚÚK˜ÛÜTÙXÛÛ™Î›‹œÝ]OOOHÚ[™ÚÚKÚ[™ÙXÛÛ™ÎšÚKœ™XÛÝ™\”ÙXÛÛ™ËÏ[‹™š\œÝÚÚKœÝ\š]™TÙXÛÛ™Ë[‹[YNŒKÌOSX]›Z[ŠKX]›X^
‹[‹œ\ÙU[YJKX]›X^
ÊJNÚYŠ‹[YJÏXK‹œ\ÙU[YJÏXKKOXK‹˜ÛÜSYSX]›X^
‹˜ÛÜSYXJK‹˜ÛÜSYLYKN	‰Š‹˜ÛÜSYL‹˜ÛÜO[[
K‹™š\œÝ	‰›‹[YOZÚKœÝ\š]™TÙXÛÛ™ËLYKN
^Û‹œ™\Ý[HœÝ\š]™Y‹‹œÝ]OH™[™Y‹‹˜ÛÜO[‹œ[™[™Ï[[Ëœ\Ú
Ý\NˆœÝ\š]™YŸJNØœ™XZßZYŠ‹œ\ÙU[YO‹LYKN
Xœ™XZÎÛ‹œ\ÙU[YOL‹œÝ]OOOHœÝØ\Ê‹˜ÛÜO[‹œ[™[™Ë‹œ[™[™Ï[[‹˜ÛÜSYZÚK˜ÛÜTÙXÛÛ™Ë‹œÝ]OHÚ[™‹Ëœ\Ú
Ý\Nˆ˜ÛÜH‹ÛÜNžË‹‹›‹˜ÛÜ__JJN›‹œÝ]OOOHÚ[™ÊËœ\Ú
Ý\Nˆ˜]XÚÈ‹ÛÜN›‹˜ÛÜOÞË‹‹›‹˜ÛÜ_NžÝ\Nˆ˜›ÙH‹Yˆœ™XXÚŸ_JK‹œÝ]OHœ™XÛÝ™\ˆŠN›‹œÝ]OOOHœ™XÛÝ™\ˆÛ‹˜ÛÜSYšÚKÚ[™ÙXÛÛ™ÏÛ‹œÝ]OHÚ[™ŽŠ‹˜ÞXÛJÊË”Ê‹ÊË‹‹™Y™\Ø\Z[Ž›‹˜ÞXÛILOOL_JJKËœ\Ú
Ý\NˆœÝØ\‹˜XÙN›‹™˜XÙ_JJN›‹œÝ]OHÚ[™Ÿ\™]\›ˆßY[˜Ý[ÛˆR
‹J^ÚYŠ[Ÿ‹œ™\Ý[‹œÝ]HOOHœÝØ\ŸS[X™\‹š\Ñš[š]JJ_OL
\™]\›žÚ]ˆLK[XYÙNŒNÛ][‹šÛ‹šSX]›X^
‹™š\œÝÌNŒ‹šYJNÛ]Ï][‹šÜ™]\›ˆ‹š]ÊÊË‹š
‹œ™\Ý[H˜™X][ˆ‹‹œÝ]OH™[™Y‹‹˜ÛÜO[‹œ[™[™Ï[[
KÚ]ˆL[XYÙN›Ë™\Ý[›‹œ™\Ý[_Y[˜Ý[ÛˆÒ
Š^Ü™]\›ˆ[Ÿ‹œ™\Ý[ÈLNŠ‹œ™\Ý[H™›Y‹‹œÝ]OH™[™Y‹‹˜ÛÜO[‹œ[™[™Ï[[L
_]˜\ˆ[™]È[ŠØÛÛÜŽˆˆÍXXLH‹[Z\ÜÚ]™NˆˆÌÌÍÙØˆ‹[Z\ÜÚ]™R[[œÚ]N‹M›ÝYÚ™\ÜÎ‹Y][™\ÜÎ‹ŒL‹›]ÚY[™ÎˆLJK’[™]È[ŠØÛÛÜŽˆˆÍMÎXŽLˆ‹[Z\ÜÚ]™NˆˆÌÍM™‹[Z\ÜÚ]™R[[œÚ]N‹Ë›ÝYÚ™\ÜÎ‹NJKÔÏ[™]È[ŠØÛÛÜŽˆˆÎÙXÍH‹[Z\ÜÚ]™NˆˆÍÎYLH‹[Z\ÜÚ]™R[[œÚ]N‹LË›ÝYÚ™\ÜÎ‹ŒÍŸJK	Ï[™]È[ŠØÛÛÜŽˆˆÙMÎMMÙH‹›ÝYÚ™\ÜÎ‹Ž[Z\ÜÚ]™NˆˆÎYLÌÎ‹[Z\ÜÚ]™R[[œÚ]N‹ŸJNÙ[˜Ý[ÛˆJ‹KËKŠ^Û]Ï[™]ÈYJK
NÜ™]\›ˆËœÜÚ][Û‹œÙ]
ËKŠKË˜Ø\ÝÚYÝÏ\Ëœ™XÙZ]™TÚYÝÏHL‹˜Y
ÊKßY[˜Ý[ÛˆR
‹K
^Û]O[™]È›Ø]Ì\œ˜^JÌŠK[™]ÈÙNÜ‹œÙ]]šX]JœÜÚ][Ûˆ‹™]È™JKÊKœÙ]\ØYÙJ
JNÛ]Ï[™]È›ÊØÛÛÜŽˆˆØÙ™™XH‹˜[œÜ\™[ˆLÜXÚ]N‹Í\Üš]NˆL_JKO[™]ÈJ‹ÊNØK™œ\Ý[PÝ[YHLNÛ]ÎÙ[˜Ý[Ûˆ

^ØÏÏÏZÛ]SX]›X^
XÊNÚYŠKš\ÚX›OYKŒÍKHXKš\ÚX›J^ÜË›ÜXÚ]OKÍ
ŠKYÌKŒÍJNÙ›ÜŠ]LÙLŽÙŠÊÊ^Û]OYÌN‹LKY‰JL‹ÌŠKÏ[ŠŠÍËŒ‹KŒÍJJÓX]œÚ[Š

ÙŠŒ‹ÊJ›Š‹Œ‹O]
ŠŽKJ
ŠŽJÙ‰LÊ‹ŒN
JÙŠ‹ŒMÌÊILJ‹ŽJKO]J™J‹ÍËYŠŽÚVÝ—OYËVÝŠÌWO[KVÝŠÌ—OPKVÝŠÌ×OYËKŒÍVÝŠÍOSX]›X^
ŒKK]
ŠŒ
Ù‰LÊ‹ŒÊJKVÝŠÍWOP_\‹˜]šX]\ËœÜÚ][Û‹›™YYÕ\]OHL_\™]\›žÛ[™\Î˜K\]N›\ÜÜÙJ
^Ü‹™\ÜÜÙJ
KË™\ÜÜÙJ
___Y[˜Ý[ÛˆPÊŠ^Û]O[™]ÈÙK[‹šÚ[™OOH˜[Ø\šË]ÚÙ[ˆ‹Ï]ÌKŒN›‹›[™ÝO]ËN›‹ÚY]ÌKŒN›‹šZYÚÏ[™]ÈÚKO[Ê‹ÏSX]›Z[ŠŒÍ‹Ê‹ŒLÊNÜË›[Ý™UÊXK
KË›[™UÊK
KË›[™UÊKŠ‹ŽJKË›[™UÊKXËŠ‹ŽM
KË›[™UÊXJØËŠKË›[™UÊXKŠ‹ŽJKË˜ÛÜÙT]

KJK™]ÈÛ
ËÙ\šJ‹Ž‹™]™[[˜X›YˆL_JKZJ‹ÊKJK™]È[ŠÊ‹ŽMËŠ‹ŒMJ‹ŽLÊK’Š‹ŒË
NÙ›ÜŠ]Ù–ËLKWJ^Û]UJK™]È[ŠX]›Z[ŠŒÍÊ‹ŒLŠKŠ‹ÎŒJK	ËXJ‹M‹Š‹LK
šJ‹ÍJNÚYŠœ›Ý][Û‹žKKŒK]
^ÕJK™]È[ŠŒLËŠ‹ÌKŒJKÔËJ‹ŽKŠ‹K
šJ‹ŠNÛ]UJK™]È[ŠÊ‹KŒLËŒ
KÔËŠ‹ŽMM
šJ‹Î
NÙ‹œ›Ý][Û‹žKKŒßUJK™]È[ŠÊ‹ŽËX]›Z[ŠŒNKŠ‹ŒLŠKŒ
K	ËŠ‹ŒN
šJ‹J_[]]OÛ[R
ËKŠNÜ™]\›ˆ	‰™K˜Y
›[™\ÊKÙÜ›Ý\™K[Ø\šÎˆ]Ø]\Ž›_]˜\ˆÛÏ^Ø˜\Ø[ˆˆÌÌ™M‹ÝÛ™NˆˆÍÌŒØH‹Û^NˆˆØXNLØÈ‹Û^™NˆˆÌŒÍMÎXˆ‹Û^™YYÙNˆˆÍÍÙ‹Y][ÎˆˆØØŽXÍN‹Ø[™–ÈˆÍ˜ÍŒLÈ‹ˆÎYMÍÈ‹ˆØÌØŒÎMˆ‹ˆÙØØ˜Œ—_NÙ[˜Ý[Ûˆ
Š^Ü™]\›ˆ™]È[ŠØÛÛÜŽ›‹›ÝYÚ™\ÜÎ‹Ž[Z\ÜÚ]™N›‹[Z\ÜÚ]™R[[œÚ]N‹ŒŸJ_Y[˜Ý[ÛˆÜÊ‹KËKŠ^Û]Ï[™]ÈYJK

JNÜ™]\›ˆËœÜÚ][Û‹œÙ]
ËKŠKË˜Ø\ÝÚYÝÏHL‹˜Y
ÊKßY[˜Ý[ÛˆÊ‹KËK‹ËJ^Ü™]\›ˆÜÊ‹™]È[Š‹ËJKKËJ_Y[˜Ý[Ûˆ
‹KËJ^Û][™]ÈÛŠMËŒMK‹N
KÏZÜÊ‹‹ÛË™Û^™KK
NÜËœØØ[KœÙ]
KŒKËJKËœ›Ý][Û‹œÙ]
ŒÌ‹KKŒLŠNÛ]OZÜÊ‹‹ÛË™Û^™YYÙKKŒLJNØKœØØ[KœÙ]
KŒËÍŠKKœ›Ý][Û‹˜ÛÜJËœ›Ý][ÛŠ_Y[˜Ý[Ûˆ
‹K
^Û]Ï[™]ÈÙNÛË›˜[YOH”Ý[œÜ[Ú[™Ø]YÙH[™Üš]˜\‹ËœÜÚ][Û‹œÙ]
KŠK
K
NÛ]OZÜÊË™]È
‹KËŒÍKÍ‹ŠKÛË˜˜\Ø[ŒL‹
NÚKœ›Ý][Û‹žOSX]”KÍ‹ÊËÛËœÝÛ™KËKŒŒKËKKŒÍJKÊËÛË›Y][ËŽM‹KŒŒKËŽKŒKŒÍÊNÙ›ÜŠ]ÈÙ–ËLKWJ^Û]YÊËÛË˜Û^KÊŒKŽK‹KŒŒ‹ËKÊNÛœ›Ý][Û‹žXÊ‹ŒM‹ÊËÛË˜˜\Ø[ÊŒKŽKKŒLËKŒŒ‹MËÍ‹ŽŠ_YÊËÛËœÝÛ™KËŽMKŒŒKKKLÊKÊËÛË›Y][ËŒMKKŒNKŒÌ‹Œ
NÛ]VÌKKÍK‹ŒNKŒ‹KŒ×NÙ›ÜŠ]ÏLØÏ‹›[™ÝØÊÊÊ^Û]\–Ø×KJËLŠJ‹ŽŽÚ
ËŒÊÛ
‹ËÊ‹ŒNKJKÊËÛË›Y][ËŒÍKKŒKŒŒ‹ŒJ_[]ÏZÜÊË™]È
ŽMKŒËM‹LŠKÛËœÝÛ™KŒËKŒ
NÜËœ›Ý][Û‹žOKKŒMŽÛ]OZÜÊË™]ÈÛŠÎŒL‹ËN
KÛË™Û^™KŽMKŒ
NØKœ›Ý][Û‹žKSX]”KÌ‹ÜÊË™]È˜ÊM‹JKÛËœØ[™Ì—KŒKKŒËKŒŠKœØØ[KžOKŽÙ›ÜŠ]ÈÙ–ËLKŒKKŒŒ×J^Û]YÊËÛË™Û^™KËŽ‹LËŒÍKŒJNÛœ›Ý][Û‹žXÊ‹ŒŒ‹ÊËÛË™Û^™YYÙKËŽLKM‹ŒŒ‹ŒM‹ŒÍJ_\™]\›ˆßY[˜Ý[ÛˆR
‹KÊ^Û]O[™]ÈÙNÚKœÜÚ][Û‹œÙ]
KŠK
K
KKœ›Ý][Û‹žOKŒJÛÊ‹ŒŒËÜÊK™]È
ŒLKŒMËKŒ‹ŠKÛËœÝÛ™KM
KÜÊK™]È
Œ‹Œ‹ŒKÊKÛË™Û^™KŒ‹KŒÌË
Kœ›Ý][Û‹œÙ]
X]”KÌ‹KŒJNÛ]ÏYÊKÛË™Û^™YYÙKŒM‹KŒÍKŒ‹ŒKŒŒŠNÜ™]\›ˆËœ›Ý][Û‹žKŒ‹_Y[˜Ý[ÛˆÒ
Š^Û]ÏV×KOV×KV×KÏ[™]ÈÙJÛËœØ[™ÌJKO[™]ÈÙJÛËœØ[™Ì×JKÏ[™]ÈÙNÙ›ÜŠ]LÜLLŽÜ
ÊÊY›ÜŠ]ÏLÙÏLLÙÊÊÊ^Û]O\ÌL‹OLŠ™ËÌLLKSX]œÚ[ŠX]”J›JJŠ‹Ì‹ÏSX]›X^
KSX]˜XœÊKKŒLŠKÌKŒMJJŠŒK‹JËŒŒNŒKŽÊJŠÎÚYŠËœ\Ú
JŠŽN
ËŒMÊ“X]œÚ[ŠJŒLŠJJ‹ŒJØ‹JÌKŽNÊJ›JË
KË˜ÛÜJÊK›\œ
KX]›Z[ŠKŒÌŠÝÊ‹LÊËŒMJ“X]˜ÛÜÊJŒÍŠÐJ
JJKKœ\Ú
Ëœ‹Ë™ËË˜ŠKÏL	‰œLŠ^Û]O\
ŒLJÙÎÜ‹œ\Ú
KJÌKJÌL
ÌKJÌKJÌL
Ì‹JÌL
ÌJ__[][™]ÈÙNÛœÙ]]šX]JœÜÚ][Ûˆ‹™]È™JËÊJKœÙ]]šX]J˜ÛÛÜˆ‹™]È™JKÊJKœÙ][™^
ŠK˜ÛÛ\]U™\^›Ü›X[Ê
K˜›Ý[™[™ÔÜ\™O[™]ÈÊ™]ÈJLŠKLŠNÛ][™]È[ŠÝ™\^ÛÛÜœÎˆLÚYNœÝ›ÝYÚ™\ÜÎŒK[Z\ÜÚ]™NˆˆØŒXLNH‹[Z\ÜÚ]™R[[œÚ]N›ËŒN‹ŒË˜[œÜ\™[›‹ÜXÚ]NŒK\Üš]Nˆ[ŸJK[™]ÈÙK[™]ÈYJ
NÙ˜Y
ŠNÛ]NÚYŠ[Š^Û][™]ÈÙKÏ[™]È›Ø]Ì\œ˜^JLŠNÜœÙ]]šX]JœÜÚ][Ûˆ‹™]È™JËÊJK˜›Ý[™[™ÔÜ\™O[™]ÈÊ™]ÈJLŠKLŠKO[™]È	Š™]ÈÜŠØÛÛÜŽˆˆØÍ˜ŽNY‹Ú^™N‹ŒLMK˜[œÜ\™[ˆLÜXÚ]N‹‹\Üš]NˆL_JJK˜Y
J_\™]\›žÙÜ›Ý\™šY\ˆLXÚÊËKJ^Û]YËœ›ÝÏSX]˜ÛÜÊŠKSX]œÚ[ŠŠKOYËœÚ^™_KO[˜]šX]\ËœÜÚ][ÛŽÙ›ÜŠ]ÏL×ÏK˜ÛÝ[×ÊÊÊ^Û][Ö×ÊŒ×KÏ[Ö×ÊŒÊÌ—KPJËž
ÞJŠ
ÊÐÊ˜ŠKËžŠÞJŠÊË^
˜ŠJNÓKœÙ]JËÖ×ÊŒÊÌWJÊ[JKÞJ_ZYŠK›™YYÕ\]OHLŠ^Ú›ÜXÚ]OJËšX]ÏÌJJ‹ÍŽÜ™]\›Ÿ[]Ï]K™Ù[ÛY]žK˜]šX]\ËœÜÚ][ÛŽÙ›ÜŠ]ÏL×ÏË˜ÛÝ[×ÊÊÊ^Û]JÊ‹ŒNÌÎJÜ
‹ŽLJILKÏWÊŒ‹ŒÎNNM‹SX]œÚ[ŠX]”Jž
KSX]˜ÛÜÊÊJ‘
ŠŽ
Þ
‹ŒŠKK^
ÊÓX]œÚ[ŠÊJ‹ŒÎÔËœÙ]VŠËŒLŠÑ
ŠŽN
×ÉMÊ‹ŒLŠJÊJËž
ÞJŠ
ÊÕ
˜ŠKËžŠÞJŠ
ËT
˜ŠJK[JKÞK
_TË›™YYÕ\]OHL__Y[˜Ý[ÛˆÊ‹K
^Û]Ï[™]ÈÙNÛËœÙ]]šX]JœÜÚ][Ûˆ‹™]È™J™]È›Ø]Ì\œ˜^JŠŒÊKÊJNÛ]O[™]È	ŠË™]ÈÜŠØÛÛÜŽ™KÚ^™N˜[œÜ\™[ˆLÜXÚ]N‹Ž\Üš]NˆL_JJNÜ™]\›ˆK™œ\Ý[PÝ[YHLK_Y[˜Ý[ÛˆR

^Û][™]ÈÙKO]ÊMÍ‹ˆÙÍNXÈ‹ŒMÊNÜ™]\›ˆ‹˜Y
JKÙÜ›Ý\›‹šY\ˆLXÚÊÊ^Ý[Ë˜YÙOÏÝÛ]OXM
Ëœ›ÙÜ™\ÜÊKYK™Ù[ÛY]žK˜]šX]\ËœÜÚ][Û‹ÏJK˜œ™XZÚ[™ÏÚK™œ˜XÝ[ÛŽŒKZK™œ˜XÝ[ÛŠJËÙ›ÜŠ]OLØO‹˜ÛÝ[ØJÊÊ^Û]ÏXJŒ‹ŒÎNNMŠÝ
JJ‹ŒNÊÝ
ŒËŒŠILKKŒ
ØJ‹ŒŒNILJŠŽMJËŽJ›
NÜ‹œÙ]VŠKX]˜ÛÜÊÊJšX]›X^
ŒË[
›
“X]›Z[ŠÊJËŒÍŠ“X]œÚ[ŠÊJKX]œÚ[ŠÊJš
Û
›
‹ŽJ_\‹›™YYÕ\]OHLK›X]\šX[›ÜXÚ]OKŽJ“X]›Z[ŠK
K™œ˜XÝ[ÛŠËŒ
J
___Y[˜Ý[Ûˆ’

^Û]V×KÏV×KOV×K[™]ÈÙJˆÎXÎMˆŠKÏ[™]ÈÙJˆÙ™™MŒˆŠKO[™]ÈÙNÙ›ÜŠ]ÏLÙÏLŒÙÊÊÊY›ÜŠ]OLÛOLMÛJÊÊ^Ýœ\Ú
KÌM
Œ‹LKËÌŒ
NÛ]O[KÌM
Œ‹LKYËÌŒÏKŒLŠ“X]˜ÛÜÊJŒLÊÝŠ
JËŒ
“X]œÚ[ŠŠŒLÌKPJŒLŠNÚYŠK˜ÛÜJŠK›\œ
ËX]›Z[ŠKX]›X^
ŒŽ
Ë
“X]™^
J
‹KŒÌŠJŠŒŠJŒ
JÝÊJJKKœ\Ú
Kœ‹K™ËK˜ŠKÏŒ	‰›OM
^Û]YÊŒMJÛNÛËœ\Ú
‹ŠÌKŠÌM
ÌKŠÌKŠÌM
Ì‹ŠÌM
ÌJ__[]Ï[™]ÈÙK[™]È™J™]È›Ø]Ì\œ˜^J›[™ÝÌŠŒÊKÊNØËœÙ]]šX]JœÜÚ][Ûˆ‹
KËœÙ]]šX]J˜ÛÛÜˆ‹™]È™JKÊJKËœÙ][™^
ÊKË˜›Ý[™[™ÔÜ\™O[™]ÈÊ™]ÈJËKŠKLŠNÛ]^Ý˜[YNŒK[™]È[ŠÝ™\^ÛÛÜœÎˆLÚYNœÝ›ÝYÚ™\ÜÎŒK[Z\ÜÚ]™NˆˆØXÎŒH‹[Z\ÜÚ]™R[[œÚ]N‹ŒJNÙ›Û™Y›Ü™PÛÛ\[OYÏOžÙË[šY›Ü›\ËœØ[™[YOZË™\^ÚY\X˜\žZ[™È™XÌÈØ[™ØØ[Â˜
ÙË™\^ÚY\‹œ™\XÙJˆÚ[˜ÛYH™YÚ[—Ý™\^ˆ‹Ú[˜ÛYH™YÚ[—Ý™\^‚œØ[™ØØ[HÜÚ][ÛŽØ
KË™œ˜YÛY[ÚY\X˜\žZ[™È™XÌÈØ[™ØØ[È[šY›Ü›H›Ø]Ø[™[YNÂ˜
ÙË™œ˜YÛY[ÚY\‹œ™\XÙJˆÚ[˜ÛYHÛÛÜ—Ùœ˜YÛY[ˆ‹ˆÚ[˜ÛYHÛÛÜ—Ùœ˜YÛY[‚ˆ™XÌÈÙ[H›ÛÜŠ™XÌÊØ[™ØØ[ž
ˆMËŒØ[™ØØ[žH
ˆMKŒØ[™ØØ[žˆ
ˆŒŒ
ÈØ[™[YH
ˆŒKŒ
JNÂˆ›Ø]Üš]Hœ˜XÝ
Ú[ŠÝ
Ù[™XÌÊMËŒKÌËËÍËŒÊJJH
ˆÍÍNMLÊNÂˆ›Ø]š[HÚ[ŠØ[™ØØ[žˆ
ˆLŒ
ÈØ[™ØØ[žH
ˆKŒÈ
ÈÚ[ŠØ[™ØØ[ž
ˆËŒŠHHØ[™[YH
ˆLKŒ
NÂˆY™\ÙPÛÛÜ‹œ™Øˆ
HÍÈ
ÈŒÍÈ
ˆÜš]
ÈŒLH
ˆš[Âˆ
_NÛ][™]ÈYJË
KO]ÊŒLˆÙYÙŽY‹ŒMÊK[™]ÈÙNÜ™]\›ˆ˜Y
‹JKÙÜ›Ý\œšY\ˆLXÚÊËKKŠ^ÙÏ[K˜YÙOÏÙË˜[YOYÎÛ]Ï[K›[ÙOOOH™]šYH‹OKŒJËŽLJ˜M
Kœ›ÙÜ™\ÜÊK™œ˜XÝ[Û‹OJÏÍËŽ‹
JžKÏJÏÌ‹ŒMÎŒ‹M
JŠN
ËŠžJKÏJÏÍŽ‹Ž
JŠÊËŒÊžJKSX]˜ÛÜÊKœ›Ý
KÏSX]œÚ[ŠKœ›Ý
KJ‹ŠOO“X]›X^
LKŒKX]›Z[Š‹ŠKž
ÐŠž
ÞŠËKžŠÞŠžPŠÊKPJJKPO“X]›X^
KPŠŠ
JŠ‹Œ‹POŒŽÓX]œÚ[Š‹ËŒŽ
“X]”KÌŠN“X]™^
J

‹KŒŽ
KËŒÎ
JŠŒŠJJŠKJ
‹KŒŽ
KËÌŠJŠŒŠNÙ›ÜŠ]LÐ˜ÛÝ[ÐŠÊÊ^Û]]ÐŠŒ—K]ÐŠŒŠÌWKÏT
ŠJ•
ŠKOKŒÊ“X]œÚ[ŠÊŒNJÞŠËTŠŒŒÊJšÊžK^Š”ÊŠÍ
ÔŠ‹ŒŠKTŠ—ËLKŒMKLKJšÊšÊžNÛœÙ]VŠ‹ŒJÓJšÊÒJÑ
ŠKŠ_[›™YYÕ\]OHLË˜ÛÛ\]U™\^›Ü›X[Ê
NÛ]O]K™Ù[ÛY]žK˜]šX]\ËœÜÚ][ÛŽÙ›ÜŠ]LÐK˜ÛÝ[ÐŠÊÊ^Û]JŠ‹ŒNÊÙÊŒ‹MJILKPŠ‹ÌLÍILJŒ‹LKÏTŠ”ÊŠŽ
ÞŠ‹ŒŽ
KOKŒK^ŠŒ‹ŒMJËŒ
“X]˜ÛÜÊŠKSX]›X^
ŒJ”
ŠJŠKŒ^ŠžŠJÓX]œÚ[ŠŠŒËŒLŠJ‹ŽJNÑKœÙ]VŠ‹Ë
Ñ
ËJKJ_QK›™YYÕ\]OHLK›X]\šX[›ÜXÚ]OKÍŠž___Y[˜Ý[ÛˆÊ‹J^ÚYŠOOH™šYÜ˜Z[‹Xœ™XZÝ\Š\™]\›ˆR

NÚYŠOOH™šYÜ˜Z[‹\šYÙH‰‰™J\™]\›ˆ’

NÚYŠOOH™šYÜ˜Z[‹YØ]YÙHŠ\™]\›žÙÜ›Ý\œ


OOŒ
KšY\ˆLNÚYŠOOH™šYÜ˜Z[‹Y›YÈŠ\™]\›žÙÜ›Ý\›R


OOŒ
KšY\ˆLNÚYŠOOH™šYÜ˜Z[‹]™\ÜÙ[Š^Û][™]ÈÙNÜ™]\›ˆÜÊ™]È
‹M‹ŽL
KÛË™Û^™KMK
KÜÊ™]È
‹ŒNL
KÛË›Y][ËKŒË
KÜÊ™]ÈÛŠŒÍŒË‹MŠKÛË™Û^™YYÙKN
KÜÊ™]È˜ÊŒŒ‹
KÛËœØ[™Ì—KMË
KÙÜ›Ý\šY\ˆL_\™]\›ˆÒ
OOH™šYÜ˜Z[‹]˜XÚÈŠ_]˜\ˆÛOHˆÎMˆ‹ÛHˆÌÎLH‹’HˆØXÎXMÎ‹ÒHˆÍÌÎH‹OJ‹K
OO›™]ÈJ‹K
KRJ‹K
OO“X]›X^
KX]›Z[ŠŠJNÙ[˜Ý[Ûˆ
Š^Û‹œ\
˜›Þ‹ÒŒË‹ŒNKŒŒËKŠK‹œ\
˜›Þ‹ˆÎMŒÈ‹KŒÍ‹ŒN
ËŒKŒŽKKŠËŒJK‹œ\
˜›Þ‹ÛŒM‹‹ŒN
ËŒLËŒKŠËŒLÊK‹œ\
˜›Þ‹ÛKŒMK‹ŒN
ËŒMŒŒ‹KŠËŒMŠNÙ›ÜŠ]HÙ–ËLKWJ^Û‹œ\
˜›Þ‹ÛJ‹Ì‹Í‹K‹ÌŠËŒKŒKKŒNKŒJK‹œ\
˜›Þ‹ÛJ‹Ì‹KKŒËŒKKŠËŒMJNÙ›ÜŠ]ˆÙ–ËŒKÌ‹KŒŒ×J[‹œ\
˜˜[‹’J‹Ì‹‹K‹ÌŠËŒLKŒËŒËŒŠNÛ‹œ\
˜›Þ‹ÛJŒKŒL‹ŽKŒL‹ŒÌ‹MŠ_Y›ÜŠ]HÙ–ËK‹—J[‹œ\
˜›Þ‹ˆÎXÍÍMˆ‹KKŒ‹K‹ÌŠËŒNŒ‹ŒŒKŒÍJNÛ‹œ\
˜›Þ‹ÛKKŒKK‹ÌŠËŒM‹ŒÎKŒN
K‹œ\
˜˜[‹ˆÌÌŒLÈ‹KŒKK‹ÌŠËŒŽŒÎŒÎKŒÊK‹œ\
˜›Þ‹ˆÌÌŒLÈ‹ŽMK‹ÌŠËŒÌ‹Œ‹ŒL‹ŒLŠ_Y[˜Ý[ÛˆR
Š^Û‹œ\
˜Þ[[™\ˆ‹ÛŒMËŒÎKŒÍŒÎJK‹œ\
˜Þ[[™\ˆ‹ˆÍYMŒØˆ‹KÎŒNËŒKŒN
K‹œ\
˜Þ[[™\ˆ‹ÛKËË‹Œ‹ŠK‹œ\
˜Þ[[™\ˆ‹ÛËÌ‹ŒKŒKŒJK‹œ\
˜ÛÛ™H‹ÛŽLKËŒËÊK‹œ\
˜˜[‹ÛKKŒŽŒ‹ŒŒŠNÙ›ÜŠ]OLÙOŽÙJÊÊ^Û]YJ“X]”KÌÎÛ‹œ\
˜Þ[[™\ˆ‹ÛKJ“X]˜ÛÜÊ
KŒKJ“X]œÚ[Š
KŒM‹KŒMŠ_[‹œ\
˜Þ[[™\ˆ‹ÛKNKŒLËNJ_Y[˜Ý[ÛˆÐÊ‹J^Û][™]ÈKÏ[™]ÈÙNÚYŠË\Ù\‘]KØ]Ú\[‹OOHØ]Ú\Ý›Û™Ø›ÞÞ

N“R

KË˜Y
™š[š\Ú

JKOOHØ]Ú[[\›ˆŠ^Û]O[™]ÈYJ™]È	ŠŒÍŠK™]È
ØÛÛÜŽˆˆÙ™™ŽHŸJJNÚKœÜÚ][Û‹žOMŒŒËKœØØ[KžOLKŒNÛ][™]ÈYJ™]È	ŠM‹LÊK™]È
ØÛÛÜŽˆˆÙYŽNLÎ‹˜[œÜ\™[ˆLÜXÚ]N‹ŒM\Üš]NˆLK›[™[™Î–[ßJJNÜ™]\›ˆ‹œÜÚ][Û‹žOMŒK‹œØØ[KžOLKŒ‹Ë˜Y
KŠKÙÜ›Ý\›ËØ]Ú[\›ŽžÙ[X™\ŽšK[ÎœŸ__\™]\›žÙÜ›Ý\›ß_Y[˜Ý[Ûˆ
‹J^Û][–È\\‹H—KÏ[–È™›Ü™X\›KH—KO[–Èš[™H—KKŒN
“X]œÚ[ŠJŒL
KÏ[‹šXYœÜÚ][Û‹˜ÛÛ™J
K˜Y
JKŒJÜ‹N
JKÏ\Ë˜ÛÛ™J
K˜Y
JKŒLËKŒLËŒM
JK˜ÛÛ™J
KœÝXŠœÜÚ][ÛŠKXË›[™Ý

K[ËœÜÚ][Û‹›[™Ý

KZKœÜÚ][Û‹›[™Ý

K^R
ŒLË
ÙKŒMJNØË››Ü›X[^™J
NÛ]OJ
šY
™
ÙŠ™ŠKÊŠ™ŠKTJKŽMKKŽKŒÌÊNÜ˜YØØ[Y™XÝÜŠË\™Ý
ÊJK››Ü›X[^™J
NÛ]ÏXË˜ÛÛ™J
K›][\TØØ[\ŠJK˜YØØ[Y™XÝÜŠX]œÜ\
X]›X^

š]JJJJNÝœ]X]\›š[Û‹œÙ]œ›ÛU[š]™XÝÜœÊËœÜÚ][Û‹˜ÛÛ™J
K››Ü›X[^™J
KË˜ÛÛ™J
K››Ü›X[^™J
JNÛ]OXË˜ÛÛ™J
K›][\TØØ[\ŠŠKœÝXŠÊK››Ü›X[^™J
K˜\T]X]\›š[ÛŠœ]X]\›š[Û‹˜ÛÛ™J
Kš[™\

JNÜ™]\›ˆËœ]X]\›š[Û‹œÙ]œ›ÛU[š]™XÝÜœÊKœÜÚ][Û‹˜ÛÛ™J
K››Ü›X[^™J
KJKKœ›Ý][Û‹œÙ]
KŒMKŒM
K‹šXYœ›Ý][Û‹žOKKŒ–È\\ŠÈ—Kœ›Ý][Û‹žKKŒMË–È™›Ü™X\›JÈ—Kœ›Ý][Û‹žKKŒŒËßY[˜Ý[ÛˆPÊ‹K
^Û]Ï[‹œ\œÛÛ‹O[ÏË\Ù\‘]K˜›Û™\ÎÚYŠ‹Ú\ÝI‰Š‹Ú\ÝKš\ÚX›OHLJKZJ\™]\›ŽÛ][‹™Ü›Ý\ÚYŠYJ^Ù[]H‹\Ù\‘]KØ]Ú\Ü™]\›ŸZYŠ‹\Ù\‘]KØ]Ú\YKOOOHØ]ÚYÝÛˆŠ^Ü‹œÜÚ][Û‹žJÏLKŒK‹œ›Ý][Û‹žLKKš\Ëœ›Ý][Û‹žOKKŒMËK˜Ú\Ýœ›Ý][Û‹žOKŒKšXYœ›Ý][Û‹žKŒMËVÈYÚ
È—Kœ›Ý][Û‹œÙ]
K‹ŒJKVÈœÚ[ŠÈ—Kœ›Ý][Û‹žKKVÈYÚH—Kœ›Ý][Û‹œÙ]
KŒM‹KŒLÊKVÈœÚ[‹H—Kœ›Ý][Û‹žKŒŒËVÈ\\ŠÈ—Kœ›Ý][Û‹œÙ]
KKŒÊKVÈ™›Ü™X\›JÈ—Kœ›Ý][Û‹žKLKŒKVÈ\\‹H—Kœ›Ý][Û‹œÙ]
ŒMËKÊKVÈ™›Ü™X\›KH—Kœ›Ý][Û‹žKKŒÌKË\Ù\‘]K˜›[šË˜[YOLNÜ™]\›ŸZYŠOOOHØ]Ú]Ú\ÝHŠ^Û]ÏU
K
NÛ‹Ú\Ý_
‹Ú\ÝO[™]ÈYJ™]È
ŒËŒMKŒŽK
K™]È[ŠØÛÛÜŽˆˆÙXŒÌH‹Y][™\ÜÎ‹Œ‹›ÝYÚ™\ÜÎ‹ŒÌŸJJKK˜Ú\Ý˜Y
‹Ú\ÝJJK‹Ú\ÝKš\ÚX›OHL‹Ú\ÝKœÜÚ][Û‹˜ÛÜJÊK˜Y
JKŒKŒKŒLLŠJK‹Ú\ÝKœ›Ý][Û‹œÙ]
X]”KÌ‹KŒNKŒŽ
__Y[˜Ý[ÛˆÊ‹K
^Û]Ï[‹™Ü›Ý\O[‹œ\œÛÛ‹ZOË\Ù\‘]K˜›Û™\ÎÚYŠ\Š\™]\›ŽÛ]ÏKŒMŠ“X]œÚ[ŠJŒKÊKO]ÓX]œÚ[ŠJŒËŒJNŒÜ‹š\ËœÜÚ][Û‹œÙ]
Ì‹
K‹š\Ëœ›Ý][Û‹œÙ]
KŒÌKŒK–VˆŠK‹˜Ú\Ýœ›Ý][Û‹œÙ]
KŒÎJÜËKŒLËKŒJK‹šXYœ›Ý][Û‹œÙ]
JËŒÍJ˜KŒ
ËŒÊ˜KKŒJK–ÈYÚH—Kœ›Ý][Û‹œÙ]
LKŒ‹KŒLËKŒLŠK–ÈœÚ[‹H—Kœ›Ý][Û‹œÙ]
ŒM‹
K–È™›ÛÝH—Kœ›Ý][Û‹œÙ]
Ì‹Œ
K–ÈYÚ
È—Kœ›Ý][Û‹œÙ]
LKŽŒMKŒM
K–ÈœÚ[ŠÈ—Kœ›Ý][Û‹œÙ]
KMK
K–È™›ÛÝ
È—Kœ›Ý][Û‹œÙ]
M‹KŒ‹
K–È\\‹H—Kœ›Ý][Û‹œÙ]
ÍËŒ‹KŒN
K–È™›Ü™X\›KH—Kœ›Ý][Û‹œÙ]
KŒLËKŒ
K–Èš[™H—Kœ›Ý][Û‹œÙ]
KŽŒJK–È\\ŠÈ—Kœ›Ý][Û‹œÙ]
KMJËŒŠ˜KKŒLËŒN
K–È™›Ü™X\›JÈ—Kœ›Ý][Û‹œÙ]
KŒÍ‹KŒMŠK–Èš[™
È—Kœ›Ý][Û‹œÙ]
ŒNŒKŒ
KË\Ù\‘]Kœ™\ÝÜÙOHš[HŸ]˜\ˆÍÏHˆÍŒÍÌÎ‹ÒHˆÎML‹ÛOHˆÌMXÈ‹›OHˆØÍÎMMMH‹ÒHˆÌÎMMˆ‹›ÏJ‹KËK‹ËJOO›‹œ\
˜›Þ‹KËK‹ËJNÙ[˜Ý[Ûˆ
Š^Ú›Ê‹ˆØNNMŒˆ‹ŒÍKKËŽKŒÊK›Ê‹ˆØÎXMÌ‹ŽLËKKŒŒ‹KŒÊNÙ›ÜŠ]HÙ–ËKMKMWJZ›Ê‹ˆÍÍXMˆ‹ŒÍ‹KKŒÎKŒMŒMJK›Ê‹ˆÙØ˜ÎH‹ŒÍËKŒÍKŽŒMŠNÚ›Ê‹ˆÙØ˜ÎH‹Ì‹ŒÍKŒÎKŒLŠK›Ê‹ˆÙØ˜ÎH‹Ì‹KMKŒÎŒŠK›Ê‹ˆÙÍXˆ‹ŒÌ‹ÌŒ‹ŒNKŒNKŒŽ
K‹œ\
˜Þ[[™\ˆ‹ˆÎNMˆ‹KŒÍKÍËŒKŒL‹ŒËŒLŠNÙ›ÜŠ]HÙ–ËŒL‹ŒNŒŒ×JZ›Ê‹ˆÍŽLLÙˆ‹ŒÌKÌÍËKŒ‹ŒËŒM
_Y[˜Ý[ÛˆR
Š^Ù›ÜŠ]HÙ–ËLKŒÎKŒÎJZ›Ê‹ÒKŒŒËŒ‹KLÊK›Ê‹ÍËKKŽLKŒÍËŽ‹ŒÌŠK›Ê‹›KKKŒ‹ŒMÎKŒÍKŒKŒÎ
NÚ›Ê‹Ò‹ŽLKŒÎËŒLKKŽŒMJNÙ›ÜŠ]HÙ–ËKŒL‹ŒLÌ×JZ›Ê‹ÍË‹Œ‹KËŒKŒM‹ŒJK›Ê‹ÛKËKËŒËŒŽŒLJNÚ›Ê‹ÛKËŽLKŒÍËËŒ‹ŽJK›Ê‹›KËŽLËËŒÍKŒMKŒŠK›Ê‹ÍËKŽMKŒMKËŒKŒLKŒŒŠK›Ê‹›KËÌ‹ŒŒMŒÌ‹ŒNKŒJK›Ê‹ÛKËÍŒKŒLËŒLL‹ŒÎ
NÙ›ÜŠ]HÙ–ËKŽNKŽNWJY›ÜŠ]Ù–Ì‹ŒLKËL×J[‹œ\
˜˜[‹›KKŒMÌ‹ŒÎKŒÎKŒJ_]˜\ˆÒVÞÞ‹KŽMNŒËŒÍ‹Î‹M‹‹ŽMKÎˆˆÙY˜Ž‹[‹KŒË\ÙN‹_KÞ‹KŒNŒËŒÍ‹Î‹ËŒKŒMËÎˆˆÙMØÌH‹[‹Œ\ÙNŒŸKÞ‹LËNŒËŒÍÎ‹Œ‹‹ŽLKÎˆˆÙŒYLØÍÈ‹[‹KŒÍK\ÙNŒKŒ_KÞ‹ŽM‹NŒ‹ŽKÎ‹Œ‹‹KÎˆˆÙ˜ŽL‹[‹ŒË\ÙNŒË_WNÙ[˜Ý[ÛˆÐÊ‹J^Û][™]ÈÙKÏ[™]ÈNÚYŠ\Ù\‘]K›Ü™\\[‹OOH›X\š[™K[Ü™\‹\\˜Ù[Š\™]\›ˆ
ÊK˜Y
Ë™š[š\Ú

JKÙÜ›Ý\NÑR
ÊK˜Y
Ë™š[š\Ú

JNÛ]OWÒ›X\

ÞœËN˜KÎ˜Ë›Îš[™\ÙN™ŸJOOžÛ]O[™]ÈNÚ›ÊK[Ì‹ËŒÊK›ÊKÛKKŒLËŒŒËÊ‹NKŒM‹ŒM
NÙ›ÜŠ]ÏLÙÏÙÊÊÊZ›ÊKˆÎÙˆ‹KŒ‹KŒËYÊ‹ŒLNKŒŒ‹ÊŠŒ‹YÉLÊ‹ŒÍJKŒŒKŒLŠNÝKœ\
˜˜[‹ˆÎMNXH‹Ê‹Œ[
ËŒMKŒÍKŒNKŒNKŒŠNÛ]]K™š[š\Ú

NÜ™]\›ˆœÜÚ][Û‹œÙ]
ËKŒMŠÙ‰LJ‹ŒÊKœ›Ý][Û‹žY˜Y

KÜ\\Žœ\ÙN™Ÿ_JNÜ™]\›žÙÜ›Ý\Ü™\”\\ŽœÏOžÙ›ÜŠ]Ü\\Ž˜K\ÙN˜ß[ÙˆJXKœ›Ý][Û‹žKŒLŠËŒJ“X]œÚ[ŠÊŒ‹ŽJØÊJËŒ
“X]œÚ[ŠÊËŽJØÊ___YÛØ˜[\Ëœ\˜]TÝÛÜYZMÎÙÛØ˜[\Ëœ\˜]U[›]XMÎÝ˜\ˆÐÏ[™]ÈÙ]
˜\˜ÚÜ˜Xˆ˜]™Y]H™[™YYˆ›Ø\ˆœ˜\ÜÈœšYH[Ø\Ø]ÛY™˜Ü›ÝÈÜ˜XˆÜ›ÝÈšYÛÛÙ›ÝÛ™Y[™\ØZ[\ÝÝ[™Y[š[ˆÛ\ÜÛ[ÝÛÛ[HÝ[™XÙH]šX][ˆ^˜\™[ÜÜÛX[ˆ[Ý\]˜]š[YZÜ›ˆØØ\™XÜ›ÝÈÚYHÚÚ\\ˆÛXÚÈÛ[YHÛ˜ZÙHÜY\ˆÜÜ™XØ\ÝYÈ™XYÚ[™ÈYX™Y]H\˜Ú[ˆØ\ÜÚ[HÛÜ›H‹œÜ]
ˆŠJNÙÛØ˜[\Ëœ\˜]TØÝ[^ÜÝÜ™N›ÐK[œXÚÎšPK]ÛÎ‘‹\™–Ë‹‹˜Ð×_NÝ˜\ˆJ‹KÊOOžÜL
‹K[ÊK[ŠOOžÝ\Ù\‘]KœØÝ[YZ_J_NÙÛØ˜[\Ëœ\˜]Pœ˜XÚÙ[[MÎÙÛØ˜[\Ëœ\˜]RÛÝÏXÎÝ˜\žÜÚ[Ž”]ÛÜÎ“ËNž›ËXœÎšX^˜\ËZ[ŽLK\Ý˜PßOSX]MÏ^›ÊŒ‹Ï^Øœ›ÚÙ[›X\Ýˆ˜Þ[[™\ˆÍ˜ÍÌÌHKˆÎ‹ŽLˆÎØÛÛ™HØ˜NLMÈKŒŒˆËŒLˆŒLˆŒŒˆÍˆŒMÎØÛÛ™HØYÙÈŒˆËŒLHKŒLŒŒÈÌˆŒØÞ[[™\ˆÙXŽHŒHŽMŒÌˆŽM‹™˜[[‹^X\™Žˆ˜›ÞÍMÌÌHŒÍˆËˆØ›ÞÎXMˆKLˆŒNNKŽŒÈKŒÎØ›ÞØÎXŽŒŒÈŒÌHKŒLˆŒLˆŒLÈKŒMNØ›ÞØYYHLKŒLˆŒÌHKŒLˆŒLˆŒLÈKŒMH‹š\ÚÝYNˆ˜›ÞŽÈËŒˆKÍ‹ŽNØ›ÞÍ™LÌHKŽLHËMHŒÌËŒŽØ›ÞÌØÍMMLÈLKŒHKŒNŒÈŽKŒNØ›ÞÌØÍMMLÈKŒHKŒNŒÈŽKŒNØ›ÞÍÍMŒÌHKŽŽˆKˆKŒKŒÌˆŒˆ‹š\ÚX\Ýˆ˜Þ[[™\ˆÍÍLÌÍHËŒHŒÎMHŒÎØÞ[[™\ˆÙØX˜ÈŒÍˆŒÈÌˆŒÎØ›ÞLKŒŒMˆ‹ŒˆËŽØ›ÞÙŽNHMŒHŒHŒMÈŒNØ›ÞÍÍLÌÍHËŽHŒŽŒNËÈ‹š\Ú™]ˆ˜›ÞØMŽMŒŽŒLÈKŽ‹ŒŽØ›ÞÎŽMˆŽLKŒŒNKŽŒNØ›ÞÎŽMˆŽKŒŒNKŽŒNØ›ÞKNŒMŒH‹ŒNØ›ÞŒMŒH‹ŒN‹š\Ú]Úˆ˜›ÞÍÍLÌÌˆŒˆKŒHŒLˆKŒMNØ›ÞŒMKŒˆŒHKŒØ›ÞØ™MÍHŒŒŒÍŒÍHŒŒL‹š\Ú™\ˆ˜›ÞÍ˜ÍLÌˆˆKHŽŒÎØ›ÞÙLÎXLÈŽHKNŒŒˆŒLŽØ›ÞKŒˆŒÍHKMHŒN‹ŽNØ›ÞÙMÙXÌHKŒˆLKMKÈŒŒˆÌˆ‹š\Ú›Þˆ˜›ÞMKHKŒKŽØ›ÞÍŒˆKŒKHŒMHKŽØ›ÞØ™Y˜HKŒMˆŒMÈŒKÌˆ‹XÚÚ]Úˆ˜›ÞÍÍMŒÌHŒMÈKÍHŒÍKMNØ›ÞØŒŽMÈŒÍˆKˆŒLˆKNØ›ÞÙLØŽ™ŒÌˆLˆŒLŒLÎØ›ÞKMˆKMHŒHŒL‹›ÜØ]Nˆ˜›ÞÌÎMMMŽHŽHÌØ›ÞÌÎMMËŒˆŽˆÎØ›ÞÌÎMMMHŽHÌÈŠÐ\œ˜^K™œ›ÛJÛ[™ÝŒMK
‹JOOˆ˜›ÞÍÍLXˆŠÊLLÊÙJŒŠJÈˆËˆMMKŒˆMŠKš›Ú[ŠŽÈŠKÙ[Ø]Nˆ˜›ÞÍÍLXHLˆKŽNÌˆMŽØ›ÞÍÍLXH‹ŽNHKŽNMŽÈŠÐ\œ˜^K™œ›ÛJÛ[™ÝßK
‹JOOˆ˜Þ[[™\ˆÌÌˆŠÊL‹ÊÙJ‹ŽJJÈˆËÎHŒLLˆ‹MŒLLˆŠKš›Ú[ŠŽÈŠKXÚÛX\Ýˆ˜Þ[[™\ˆÍÎMLLÎHKŽHÌˆLKŽÌŽØÞ[[™\ˆØÙ˜YÎHHŽHˆŽNØÞ[[™\ˆÎMÍ˜HLŒÈLŒÈKMÎØ›ÞKÍHLŒÈMHŽNØ›ÞØMÎŒˆKŽLŽHŒŒŒNØÞ[[™\ˆØØØYMØˆLKˆŽHŽØ›ÞÍMŽHŽMHL‹ŒHKHŽHŒNØ›ÞÙYŒMŽL‹ŒHŒˆKŒŒŒˆŒH‹XÚÝÚY[ˆ˜Þ[[™\ˆÎÍNÍHKMHŒÈËŒHŒÎØÞ[[™\ˆØŒNMÈ‹ˆKŒKŒÈŒÈKŒÈKMÎØ˜[‹ˆŒLÈŒÎHŒÎHŒÎNØ›ÞÍML˜H‹ˆŒMHŒŒÈ‹ŒMHŒMŽØ›ÞÍML˜H‹ˆŒMH‹ŒMHŒŒÈŒMˆ‹XÚØØ[››ÛŽˆ˜›ÞÍÍÍLŒØÈÈKHŽH‹ŽØÞ[[™\ˆÍLØL™KŽˆHKŽHÈŒNÈKMÎØÞ[[™\ˆÍLØL™ŽˆHKŽHÈŒNÈKMÎØÞ[[™\ˆÍLØL™KŽˆHŽHÈŒNÈKMÎØÞ[[™\ˆÍLØL™ŽˆHŽHÈŒNÈKMÎØÞ[[™\ˆÌÍØÈKŒMÈŒˆMËMKMÎØÞ[[™\ˆKŒMÈKÍˆHŒˆHKMÎØÞ[[™\ˆÌY™KŒMÈKŽHŒÎHŒŒÎHKMÈ‹XÚØ˜\œ™[Îˆ˜Þ[[™\ˆKHŽMHÈKŽHÎØÞ[[™\ˆÍHKHˆÌˆŒMÌŽØÞ[[™\ˆÍHKHKHÌˆŒMÌŽØÞ[[™\ˆÌˆKŒMHÎ‹ŒÈÎØÞ[[™\ˆÍHÌˆLŽŒMHŽØÞ[[™\ˆÍHÌˆKŽŽŒMHŽØ›ÞØ˜ŽMY‹ŒÍˆŒLHŒŒ‹Ú\[šÎˆ˜›ÞÍY˜ˆ‹ŒHŽMHŽNØ›ÞÙÎMÈKŒ‹ŒHŒÍˆŽØ›ÞKŒÌˆMˆ‹ŒˆŒÈËŒÍŽØ›ÞÙNXÙˆKŒÎLKMHKŽŒÍˆŽNØ›ÞÎMŽÙˆKŒMHL‹ŒÎ‹ŒÌHKMHŒMŽØ›ÞÎMŽÙˆŽÈ‹ŒÎ‹ŒÌHŽMHŒMˆ‹Ú\\ÚÎˆ˜›ÞÎMMŒÌKL‹ŒHŒŒKŽØ›ÞÎMMŒÌKŽˆŽKŒˆŒNHKŒNNØ›ÞÎMMŒÌŽˆŽKŒˆŒNHKŒNNØ›ÞÎMMŒÌKŽˆŽŒˆŒNHKŒNNØ›ÞÎMMŒÌŽˆŽŒˆŒNHKŒNNØ›ÞÙYY˜LKKŒˆŒHŽMNØ›ÞÍÌŒÈÍKÌÈKŒÍˆŒÈŒMˆ‹[X™\œÝ˜^Nˆ˜Þ[[™\ˆÌ™ŒŒÌ™ŒŒˆÍˆÍŽØ˜[ÍŒŽÌŽˆŒÈØÛÛ™HØ˜MÌYHKNKŒHNØÛÛ™HKˆˆKŒÎŽØ˜[Ù™™ÎLHKŒÍˆŒÌÈHŒÌÎØÞ[[™\ˆØ™ÌÍŽŒMŽ‹Ú\Ýˆ˜›ÞÍØLÙŒŒˆŽKÈKŒˆKŒNØ›ÞØLÍXL˜ÈKHKŽHKŒŽØ›ÞÙ™˜ÍˆKŒˆˆKŽHŒŒˆŒNØ›ÞÙ™˜ÍˆKŒHˆˆŒNØ›ÞÙ™˜ÍˆKÈKŒˆŒMˆKHKŒØ›ÞÙ™˜ÍˆÈKŒˆŒMˆKHKŒ‹Ü˜]Nˆ˜›ÞØNMÌLÙˆŽHKŽKŽKŽØ›ÞÍ™ˆKÍHKŽMHŒˆKŽMNØ›ÞÍ™ˆŒHKŽMHŒˆKŽMNØ›ÞÍ™ˆŽHŽHŽLˆŒˆKŽŒNØ›ÞÍ™ˆKŽHŽHŽLˆŒˆKŽŒH‹˜\œ™[ˆ˜Þ[[™\ˆÎXMXL™HKŒHŽH‹ŒHŽNØÞ[[™\ˆÌÌÌØÍÈKÈŽHŒNŽNØÞ[[™\ˆÌÌÌØÍÈHŽHŒNŽNØÞ[[™\ˆ‹ŒMÈÈŒHÈ‹™[ˆ˜Þ[[™\ˆÍYÎŒÈLKˆ‹ŒNŽŒNØÞ[[™\ˆÍYÎŒÈKˆ‹ŒNŽŒNØ›ÞÍØL˜ˆŽŒÈØÛÛ™HËÈKŒHKHKŒNØÞ[[™\ˆ‹ŽMHKŒMHŒHKŒMNØ˜[ÍÌÌŽ‹ÈŒÈŒÈ‹™XXÛÛŽˆ˜ÛY™ˆÍÍ˜ÍÌHKŒÈˆKŒÎØÞ[[™\ˆÌØÌÙÈ‹ŒˆKŒMHHKŒMNØÞ[[™\ˆÍ˜ŒØLŒˆ‹HŽŒÈŽ‹]ˆ˜ÛY™ˆÍÍ˜ÍÌHKŒÈˆKŒÎØÞ[[™\ˆÌØÌÙÈ‹ŒˆKŒMHHKŒMNØÛÛ™HÙ™ŽL˜ˆËˆŽH‹ŽNØÛÛ™HÙ™™LØHËŒÈHKˆH‹ÝÛ™Nˆ˜ÛY™ˆÎŽLÈˆKŒMHÍNØ›Þ‹HŒˆŒMˆKŽHŒMŽØ›Þ‹ŽHŒˆŽŒMˆŒMŽØ›ÞŒˆŒˆˆŒMŒMˆ‹[\ˆ˜Þ[[™\ˆÌÎLÍÙˆˆŒLÈŒLÎØ›ÞÌ˜Ì˜ŒÎŒMHŽMHŒMˆŽMNØ˜[ŽLˆŒˆLŽØÛÛ™HÌ˜Ì˜ŒÎKˆÌˆHÌˆ‹Ý˜[™ˆ˜Þ[[™\ˆŒÈKŒHŒHKŒNØÞ[[™\ˆHˆKŒHŒHKŒNØÞ[[™\ˆŽHŽHŒHŽNØ˜[Ù™™˜™LKŽHŒÈŒÈŒÎØ˜[È‹ˆŒˆŒMŒMŒMØ˜[HKˆÈKŒÈŒLˆŒLˆŒLˆ‹[ÞNˆ˜Þ[[™\ˆ‹ŒˆKŒÈ‹ŒŽØÛÛ™HÙÙXÙˆ‹ˆKˆËˆKŽØÞ[[™\ˆ‹ŽHÈNØ˜[Ù™™LØHŽMHMHMH‹ÛÜŽˆ˜ÛY™ˆÍMLYHL‹ŒÈ‹ˆKŒHKKNØÛY™ˆÍMLYH‹ŒÈ‹ˆKŒHKKNØ›ÞÍŒMXÍ˜ÈKHˆKŒÈ‹ŒŽØ›ÞÌŒLM‹ËˆŽHKŒNØ˜[KˆKŒMHŒˆ‹ÚYÛŽˆ˜Þ[[™\ˆÍ˜MÈKHŒMÈŒMØ›ÞØŽNMLÈ‹ˆŒH‹ŒˆHŒMØ›ÞÍ˜MÈ‹ŽŒˆKHŒLˆŒŽØ›ÞÍ˜MÈKŒˆ‹HŒˆKŒHŒLˆŒˆ‹›ÝÙ\Žˆ˜Þ[[™\ˆÌØNMŽŒÈKˆŒÎØ˜[ŒÍHKÍHŒÍŒˆŒÍØ˜[KŒÍHKÍHŒÍŒˆŒÍØ˜[KÍHŒÍHŒÍŒˆŒÍØ˜[KÍHKŒÍHŒÍŒˆŒÍØ˜[HKŽHŒŒŒ‹›ÛÚÎˆ˜›ÞŒÈKŒˆŒÈŽNØ›ÞÙ™™ŒÙˆŒŒÈŒKŒNŒˆŽŽØ›ÞHKHÈŒMŒŽLˆ‹YÙÎˆœ›Ý[™ŽŒˆŽHŒŽØ˜[HŒÈKŒHHŒMˆŒMˆŒNØ˜[HKŒÈˆHŒNŒMŒH‹ØYÙNˆ˜Þ[[™\ˆÌÎMMLŒMHKHŒÈKNØÞ[[™\ˆÌÎMMLËˆKHŒHKNØÛÛ™HÌÎMMLŒˆKHKÈŠÖÌK‹ËK‹×K›X\
O˜Þ[[™\ˆÍÙNÎN	ÊKŒÍJ”]
ŠžMËÎ
JKÑš^Y
Š_HKŽH	ÊKŒÍJ“ÊŠžMËÎ
JKÑš^Y
Š_HŒËŒ
Kš›Ú[ŠŽÈŠK]™\Žˆ˜›ÞÍXMMMŒÈKŽNØÞ[[™\ˆØÙ™™ˆKÈŒLH‹ŒˆŒLHØ˜[‹ŽHŒÈŒÈŒÈ‹›YÎˆ˜Þ[[™\ˆÍØMÌÌÈ‹ˆŒHKŒˆŒNØ›ÞŽMHKŽKŒˆŒØ›ÞHŽMHŒHHHŒˆ‹Z\œ›ÜŽˆ˜Þ[[™\ˆÍØÍXLÍHŽHŒNKŽŒNØ›ÞØÎNXÍHËŒHˆ‹ˆŒŽØ›ÞÙ™™ˆËŒHŒLÈKÈ‹ŒÈŒŽØ›ÞŒÈËŒMÈŒˆKŒˆŒˆŒÈ‹™]ˆ˜›ÞÙÌŽLˆKHËŒŒØ›ÞÙÌŽLˆŽËŒŒØ›ÞÙÌŽLˆŒˆËŒŒØ›ÞÙÌŽLˆLKŒˆŽŒKˆŒØ›ÞÙÌŽLˆŽŒKˆŒØ›ÞÙÌŽLˆKŒˆŽŒKˆŒ‹ÚÞ[[\ˆ˜Þ[[™\ˆÙ™˜ÍHMHŽMHMNØÞ[[™\ˆÙ™™LØLŒˆˆŽNHŽØÛÛ™HÙ™ŽMHÌˆMˆHMŽØÞ[[™\ˆÍØŒØLŒˆKHŒÈŒŒÎØ›ÞÙ™˜ØÎHKŽMHŒHŽŒÈ‹Ø\œÚ]Nˆ˜˜[ˆÍHŒˆKÎØ˜[ŒHLKŒˆˆKNØ˜[HKŒˆˆˆKØ˜[Ù™™™HˆŒˆŒÈŽNØ˜[Ù™™MÈHKŽŒÈŒŒˆNØ˜[Ù™™™™™ˆMHŒˆKÈŒŒŒŽØ˜[Ù™™™™™ˆKMHŒˆKÈŒŒŒŽØ˜[ÌXÌXL˜HŒŒˆKŽŒLˆŒLˆŒLŽØ˜[ÌXÌXL˜HKŒŒˆKŽŒLˆŒLˆŒLŽØ›ÞHKŒÍHKŒHHKŒÈŒHŽHØ›ÞHLKŒÍHKŒHHKŒÈŒHŽHKØ›ÞHŒˆHL‹ŽHKŒHŒˆKHÍNØ›ÞHKŒˆHL‹ŽHKŒHŒˆKHKÍNØ›ÞÙ™™MÈŽHKŒˆŒˆÈKŒNØÞ[[™\ˆÍØMÌÌÈLKŒMHŒH‹ŒHŒHKMÎØÞ[[™\ˆÙNYØÌˆKÈŒMHŽMHŒMNØÞ[[™\ˆÙNYØÌKˆKÈŒMHŽMHŒMH‹\\˜š\™ˆ˜›ÞŽMHŒHKŽHŒKŒÈŒŽØ›ÞKŽMHŒHKŽHŒKŒÈKŒŽØ›ÞHKŽHHKŒHŽHŒŽŒNØ›ÞHLKŽHHKŒHŽHŒŽKŒNØÛÛ™HŒHKŒÈŒŒˆŒˆKŒNØ›ÞHŒˆLHŒÍHŒHŽNØ›ÞØÍN˜ˆŒÌHŒˆŒÍŒŒÍØÞ[[™\ˆÍØMÌÌÈKÍHŒÍHKÈŒÍHKMÎØÞ[[™\ˆÙNYØÌHKŒÈŒLˆŽHŒLŽØÞ[[™\ˆÙNYØÌKHKŒÈŒLˆŽHŒLˆ‹™X\Ýˆ˜›ÞÎXLÌŒˆKHŒHËØ›ÞÙ™™™MˆŽHKMˆŒH‹ŽNØ›ÞÌˆŒÎØÞ[[™\ˆÙ™™ŒÙˆŒÈŽHHŒÈŒÈŒÎØÞ[[™\ˆŒÈKŒLˆHŒˆŒˆŒŽØ˜[Ù™XM˜HŒÈKŒÈHŒÈŒÈŒÎØÞ[[™\ˆHKŽˆˆŒŒˆŒØÞ[[™\ˆHHŽˆKŽHŒŒˆŒØ˜[Î˜Í˜HKŽˆLKŒHŒMˆŒMŒMŽØÞ[[™\ˆÍ˜MHˆŒÈKŒˆˆŒŽØÞ[[™\ˆÍ˜MHKˆŒÈKŒˆˆŒŽØÞ[[™\ˆÍ˜MHˆŒÈLKŒˆˆŒŽØÞ[[™\ˆÍ˜MHKˆŒÈLKŒˆˆŒˆ‹Ý\™ÙNˆ˜˜[ÌÙ˜˜ÙˆÈHKÈKŒNØ˜[ÍŒ™ÙLˆLËHŒHÈKŒÈŽNØ˜[ÍŒ™ÙLˆËHŒHÈKŒÈŽNØ˜[ˆHËˆHNØ˜[LËŒˆKHH‹ŒˆNØ˜[ËŒˆKHH‹ŒˆNØ˜[Ù™™™™™ˆLKˆKŒÈKˆNØ˜[Ù™™™™™ˆKŽHKŒÈKÈH‹Ú]Nˆ˜Þ[[™\ˆÍØMÌÌÈKˆŒHÈŒNØ›Þ‹ŒHŒHKHKHŒNØ›ÞH‹ŒHŒHHHŒÎØ˜[HŒˆŒMÈŒMÈŒMÈ‹[Nˆ˜Þ[[™\ˆHKŒˆKŽKŒŽØÞ[[™\ˆÙ™™XØØˆKŽMHKŒHŒMHKŒNØÞ[[™\ˆHKÍHKŒŽŒMˆKŒŽØÞ[[™\ˆHŒHKŒŽŒMˆKŒŽ‹Ý]YNˆ˜›ÞÎNNLˆHˆHŽØÛY™ˆØLŽYMˆ‹ÈÍHËŽÜ›Ý[™ØXXM˜YHHˆÍHŽØ›ÞKŒHHÈŒLˆŒŽØÞ[[™\ˆØLŽYMˆŽHËˆŒÈŒˆ‹ŒˆŒˆH‹ÛØÚÎˆ˜›ÞÍ˜MHˆKŒÈŽNØÞ[[™\ˆÙÙXÙˆËŒˆŒÈHHNØ›ÞÌŒŒˆËŒÍHŽˆŒÈHŒØ›ÞÌŒŒˆŒLÈËŒˆŽˆŒÈŒÈŒØÛÛ™HÍ˜MHKŒHŽHKŒH‹˜\Žˆœ›Ý[™ŽHŽŽHŽØÞ[[™\ˆKÍHHØÞ[[™\ˆHˆŒM‹]\Ú›ÛÛNˆ˜Þ[[™\ˆÙM˜ØÈÈŒŽKŒŽÜ›Ý[™KHHMHNØ˜[HKŽŒMˆŒLˆŒMŽØ˜[HKKŽHŒˆŒLÈŒHŒLÈ‹™X]\Žˆ˜›ÞŽHKˆŒHŒŽØÞ[[™\ˆHŽŒKŽHŒ‹š\Úˆœ›Ý[™ŽHŒÍHŽNØÛÛ™HHŽHLHHˆŒŽØ˜[ÌLLHŒŽHHŒŒŒØ˜[ÌLLHKŒŽHHŒŒŒ‹Ú[ˆ˜ÛÛ™HˆŽKŒˆŽØÞ[[™\ˆHŒÈŽHŒMHŽNØ˜[Ù™™LŒÍHˆŒÍHŒÈŒÈ‹Ù^Nˆ˜Þ[[™\ˆHŒHKŒNØ˜[KŽHŒLŽØ›ÞŒHHHŒMŒNØ›ÞŒˆŽŒMŒH‹]\Žˆ˜›ÞÙ™™™ˆHKŒˆŒˆŽØ˜[MˆŒMÈŒˆŒMÈ‹X\ÚÎˆœ›Ý[™KÍHŽMHŒÎØ›ÞÌMÌLÌYˆKŒŽKMHŒŽŒˆŒMˆŒNØ›ÞÌMÌLÌYˆŒŽKMHŒŽŒˆŒMˆŒNØ›ÞHŽMHŒŽHŒHŒH‹[˜ÚÜŽˆ˜Þ[[™\ˆÌÙMXH‹ŒˆŒˆËˆŒŽØÞ[[™\ˆÌÙMXHËHŒNŒNØ›ÞÌÙMXHH‹ŒÍHŒÍNØÛÛ™HÌÙMXHKŒˆŽHŒÍHŽHŒÍNØÛÛ™HÌÙMXHLKŒˆŽHŒÍHŽHŒÍNØ˜[ŒˆŒÍHŒÍHŒLˆ‹Ù[Nˆ˜˜[HˆŽHŽØ˜[HHHŒˆŒHŒNØ˜[HKHKŒˆŒHŒÍHŒH‹š\™Nˆ˜Þ[[™\ˆÍ˜ŒÈŒˆHŒÈŒÈNØÞ[[™\ˆÍ˜ŒÈŒˆŒÈŒÈHŒŽØÛÛ™HÙ™ØL˜ˆKÍH‹ŒˆÍNØÛÛ™HÙ™™LØHKŒHˆKˆ‹Ø\ˆ˜›ÞÎXLÌKH‹ŽHËŽØÞ[[™\ˆÍXŒÎŒKŒÍHŽHKŽHŽHŽHŒŽØÞ[[™\ˆÍXŒÎŒLKŒÍHŽHKŽHŽHŽHŒŽØ›Þ‹Œˆ‹ŒHÈËŒH‹›Ø]ˆ˜›ÞÍÙLŽH‹ŒˆŽHŽØÛÛ™HÍÙLŽHËˆKŒHKHNØ›ÞØŽNH‹Œˆ‹ŒNØ›ÞKŒˆLHˆŒMHÎØ›ÞKŒˆKŒˆˆŒMHÈ‹Ü™XÚÎˆ˜›ÞÍÌÎ™HŽÈKˆMHŒNØÞ[[™\ˆÌØL˜ŒHHHˆLHŒŽØÞ[[™\ˆÌØL˜ŒHLHËHMŒÍHÈŒÍNØ›ÞØ™˜YNLHHËHˆHÈŒHŒÎØ›ÞÍ˜MØHKŽÈ‹ŒÈˆŒLŽØÞ[[™\ˆÌ™ŒLŒHËˆŒHŒNØÞ[[™\ˆÌ™ŒLŒHLËˆÈŒHŒNØÞ[[™\ˆÌ™ŒLŒHËKÈMŒHËŒH‹˜Yˆ˜Þ[[™\ˆÎMŒŒÎ‹ˆH‹ŽØ›ÞØŽNMLÈŽËˆŒˆŒŽØÞ[[™\ˆÍ˜MÈ‹ŽŒLˆŒLŽØ›ÞÈËŽKKŒÈŒˆ‹Ü›ÝÛŽˆ˜Þ[[™\ˆˆÈˆÎØÛÛ™HHKŒHŒˆÈŒŽØÛÛ™HKHKŒHŒˆÈŒŽØÛÛ™HKŒHHŒˆÈŒŽØÛÛ™HKŒHKHŒˆÈŒŽØ˜[HÈÈŒMˆŒMˆŒLˆ‹\™Nˆ˜Þ[[™\ˆKˆKŒLˆ‹ŒLˆŒNØÞ[[™\ˆˆKŒLˆ‹ŒLˆŒNØ›Þ‹HKHŒMˆŒMŽÜ›Ý[™HŽHHØ›ÞÙ™™ˆKHŒÈ‹ŒHŒÎØ›ÞÙ™™ˆŒHKHŒÈ‹ŒHŒÎØ›ÞÙ™™ˆKŒHKHŒÈ‹ŒHŒÈ‹Ùˆœ›Ý[™KŒˆHKNØ˜[H‹HŒÈHŒÎØÛÛ™HÌØNMŒHKŒˆKŒˆ‹ÙX\Žˆ˜Þ[[™\ˆHKŒHŒÍHKŒNØ›ÞH‹ÈŒÈNØ›ÞHHŒÈ‹ÎØ›ÞH‹ŒHŒÈ‹ŒHÎØÞ[[™\ˆHÈŒÍHŒÈŒÍH‹Ü˜]™Nˆ˜›ÞÎŽNLÈKŒÈKH‹ˆØ˜[ÎŽNLÈ‹ˆÍHˆŒŽØ›ÞKÈŒŽŒLˆŒNØ›ÞKŒˆŒHŒH‹X›Nˆ˜›ÞÎXLÌKˆÈŒˆŽØÞ[[™\ˆÍ˜MHKŒˆŽÈŒLˆKˆŒLŽØÞ[[™\ˆÍ˜MHLKŒˆŽÈŒLˆKˆŒLŽØÞ[[™\ˆÍ˜MHKŒˆŽKÈŒLˆKˆŒLŽØÞ[[™\ˆÍ˜MHLKŒˆŽKÈŒLˆKˆŒLŽØ˜[HKŽHŒÈŒÈŒÎØÞ[[™\ˆHKˆKŽHŒˆŒLˆ‹ÙYYˆœ›Ý[™HMHØÛÛ™HHKŒHŒMHŒM‹œšX\Žˆœ›Ý[™ÌÙŽMHŽKÈKŒHKNÜ›Ý[™ÍXXNˆHˆHKŒHŽNÜ›Ý[™Ì™ÌÍLHÈKŒÈKŒˆŽHKŒNØÞ[[™\ˆÌ™˜LØHŒÈKŽHŒKŽHŒØ˜[ŒÈ‹ŽHŒÍŒÈŒÍØ˜[KŽHKˆŒÈŒˆŒŒŽØ˜[HKŒHKŽŒŒŒˆŒØ˜[ŒˆKÈHŒŒŒˆŒ‹›YÚˆ˜Þ[[™\ˆÌYMXHKŒHŒ‹ŒˆŒØÞ[[™\ˆÌYMXHHKŽHŒHŒLˆKŒÈŒLˆÎØÞ[[™\ˆÌYMXHKHKÈKŒHŒLˆKŒˆŒLˆKŽÜ›Ý[™ÌÍLLXÈŒˆKHŒŽKŒÎØ˜[ØLÌŒØHŒÈHHŒˆŒˆŒŽØ˜[ØLÌŒØHKHHŒˆŒMHŒMHŒMH‹›Û™\Îˆ˜Þ[[™\ˆÙY™M™ŒÈŒMHˆŒMHNÜ›Ý[™ÙY™M™ŽHHHHMNØ›ÞÌMÌLÌYˆHMHŽHŒMHŒMHŒNØÞ[[™\ˆÙY™M™KˆŒˆHŒLˆKŒLŽØ›ÞÙY™M™KŒˆKHKŒÈŒMHŒMHˆ‹›ÜNˆ˜Þ[[™\ˆŒMHKŒHŒŒˆKŒNØÞ[[™\ˆØÙ˜YMÌˆŽMHŒŒˆŽMNØÞ[[™\ˆŒˆŽŒˆŽ‹ÛXŽˆ˜›ÞÍÍÍÌÍÙˆŽ‹KˆØ›ÞÎŽŽNKÍH‹ÈŒÈÎØ›ÞKŽMHŒHÎØ›ÞKŽMHŽKŒHŒÈ‹š]™]Ø\ÙNˆ˜›ÞÌØXˆKŒLÈŽMˆŽNØ›ÞÎNYLKŒLHKŒÈŒNŽNØ›ÞØ˜ÍÌÍHÈŒMÍˆŒLÈ‹š]™]™\ÜÎˆ˜›ÞÍLÎ˜ÈŒÍÈËÍ‹ØÞ[[™\ˆÍLÍˆKŒˆŒˆKŒÈŒŽØ›ÞÍ˜ÍŒŽLÈKŽ‹ŒˆNHŒŒNØ›ÞØX˜Íˆ‹ŒHKÌˆKŒˆHNŽH‹š]™]\›\Îˆœ›Ý[™ÌÙMLHLKŒÌˆ‹NŒÈŽHKˆÌŽÜ›Ý[™ÌÙMLHKŒÌˆ‹NŒÈŽHKˆÌŽØ›ÞÎLXMˆLKŒÌˆ‹ŽHHŒŒMNØ›ÞÎLXMˆKŒÌˆ‹ŽHHŒŒMNØ›ÞØXÍHLKŒÌˆ‹ŒŒHˆŒMHŒLÎØ›ÞØXÍHKŒÌˆ‹ŒŒHˆŒMHŒLÈ‹š]™]ÛØ]ˆœ›Ý[™ÌÙMM˜HËŒˆKÍˆŽMˆÎÜ›Ý[™ÍL™ˆËMÈKKÎŽNØ›ÞÎLMXˆËŽLÈLˆKŽHŒMHMŽØ›ÞÍŽÙŽLHËHÍHKHŒŒˆŒŒŽØ›ÞÍÍØÎÈËŒMˆÌÈKLˆŒŒˆŒŒNØ›ÞØXÍØÍLˆ‹ŽNŽHKHŒLˆŒØ˜[ÙXM˜ÈKNHËÈŽŒHŒHŒLNØ˜[ÙXM˜ÈNHËÈŽŒHŒHŒLH‹š]™]ÚÝ[\œÎˆœ›Ý[™ÍÌŽNLHLKŒLÈHKŒÈŽLÈŒÌˆŽÎÜ›Ý[™ÍÌŽNLHKŒLÈHKŒÈŽLÈŒÌˆŽÎÜ›Ý[™ÍM™LKŒÍÈŒŽHŒÈˆŒˆNÜ›Ý[™ÍM™KŒÍÈŒŽHŒÈˆŒˆNØ›ÞØ™MˆLKŒÍÈˆŒÍHŒŒˆŒMNØ›ÞØ™MˆKŒÍÈˆŒÍHŒŒˆŒMNÜ›Ý[™ÍÌŽNˆ‹MHˆKŒHŽNØ›ÞØÎÍNH‹MŽHKŒÍˆŒŒH‹ÛÝYØ\ÙNˆ˜›ÞØÎÍYHˆKMHÌˆKŒØ›ÞÍÌÍØHKŒˆKˆŒMˆKŒNØÛÛ™HÙ˜ØØXÈKŒLˆKÈŒŒÈŽLHŒMˆH‹š[Y\[Žˆ˜Þ[[™\ˆÌŒÙŒÈŽMŒŒHKÈŒŒNØÛÛ™HØY™™HKMHŽˆØ›ÞØÙ™X™ŒHNHÍHŒLÈŒŒˆ‹š[YXÜ˜]Nˆ˜›ÞÍŽMLÌLÈ‹ˆŽMˆKŽØ›ÞÍLLÙÌKŒMH‹ÈŒLÈKŽNØ›ÞKŒMŒˆŒMÈKÌŽØ›ÞKÌˆKŒLÈŒMŒMÈKÎØ›ÞØÌXYÌˆŽÌˆŒˆŒH‹š[Y\ÚÚYˆ˜›ÞØL™™MŒKHŒMH‹ŒNØ›ÞÌÙØØLˆKHŒKŒLˆŒMˆŒÍHKŒÎØ›ÞÙM˜™™ˆŒÈŒŒŒMÈŒÍHKŒÎØ›ÞÍXNXXHŒLHŒHKŒNŒLÈŒÍHKÈH‹Ú\™ˆ˜ÛÛ™HKˆÈËŒˆÎØÛÛ™HHŽŽHŒÈKŽŒÎØÛÛ™HKÈÈKŒÈŒÍHKŒÍH‹ÜÝˆ˜Þ[[™\ˆÍ˜MÈKˆŒÈËŒˆŒÎØÞ[[™\ˆ‹ˆŒÍˆŒÈŒÍˆ‹Û›Ýˆœ›Ý[™ÈKŒHÈKŒNØÞ[[™\ˆHKŒÈ‹ŽHŒÎØÞ[[™\ˆŽHËŒHKŽŒHNØÞ[[™\ˆKŽH‹ˆŒHKŽŒHH‹œšYÙNˆ˜›ÞÎXM˜ŒÙˆŒÈŒÈNØÞ[[™\ˆÍ˜MÈKŽHKŒMH‹ŒMNØÞ[[™\ˆÍ˜MÈLKŽHKŒMH‹ŒMNØÞ[[™\ˆÍ˜MÈKŽHKMŒMH‹ŒMNØÞ[[™\ˆÍ˜MÈLKŽHKMŒMH‹ŒMH‹Ý[Nˆœ›Ý[™HŽHÈŽNØ˜[HŒÈŽMHŒHŒˆŒMˆŒˆ‹˜[ˆœ›Ý[™ÌŒŒ™HÈÈÈ‹›Ûˆ˜ÛÛ™HŒŒˆKŒˆŒŒˆ‹Ü]ˆ˜˜[HHNØ˜[HŒˆŒˆŒˆŒŽŒŽŒŽ‹Ü˜]TÙXNˆ˜›ÞØNMÌLÙˆ‹Kˆ‹Ø›ÞÍ™ˆKŒˆ‹ˆŒˆ‹ŽØ›ÞÈKŒHŽŽŒH‹›ÝNˆ˜Þ[[™\ˆÍÙ™˜NˆHØÞ[[™\ˆÍÙ™˜NKŒÈŒMÈHŒMÎØ˜[ÍØMÌÌÈKˆŒNŒNŒNØ›ÞÙ™™™ˆˆŒÈŒÈˆŒˆ‹Ü\™Nˆ˜ÛÛ™HÍYÙŽLˆËLˆËØÛÛ™HÎ˜NXŽKŽˆKŒˆKŽÈKŽØÛÛ™HÍÍÈLKŽHKHKŽKÈˆKÈ‹™\™Îˆ˜ÛY™ˆØÙ™YY˜HÈˆHNØ˜[ÙŒÙ˜Ù™ˆHÈØ˜[ØMÙXHLÈHˆÈÈ‹Z[™Nˆœ›Ý[™ÌÍLÎˆˆKHKHKNØÛÛ™H‹ŒÈŒÈŽŒÎØÛÛ™HKÈŽŒÈHŒÎØÛÛ™HLKÈŽŒÈHŒÈŸKVË‹‹“Øš™XÝšÙ^\ÊÊK‹‹“Øš™XÝšÙ^\ÊÜŠWNÙ[˜Ý[ÛˆÊ‹KËKŠ^Û]ÏJÙK™JOO›™]È
ØÛÛÜŽ˜ÙK˜[œÜ\™[ˆLÜXÚ]Nœ™K\Üš]NˆLK›[™[™Î–[ËÚYNœÝ›ÙÎˆL_JKOJ‹‹˜ÙJOO›™]ÈJ‹‹˜ÙJKÏ[™]ÈX\[™]ÈÙNÛ‹˜Y

NÛ][[Ù[˜Ý[ÛˆŠÙK™OHˆÙ™™MÈ‹OHˆÙ™ØMHŠ^ÚYŠÙOOOH™š\ÚX\ÝŠ\™]\›žÙÜ›Ý\žJ[‹™J_NÛ]Ï[™]ÈÙ›ÜŠ]™HÙˆÖØÙWKœÜ]
ŽÈŠJ^Û]ÜÙKYK‹‹žYWOY™Kš[J
KœÜ]
×ÊËÊKO^YK›X\
[X™\ŠNÒËœ\
ÙKYOOOH•Ü™N˜YOOOH•HÜN˜YK›[™ÝOOMÈˆÈŠÖË‹‹˜YKœÛXÙJJWK›X\
OO’JÒJKš›Ú[ŠˆŠN˜YKVÌKVÌWKVÌ—KVÌ×KVÍKVÍWKVÍ—_
_[]™O[™]ÈÙKORË™š[š\Ú

NÜ™]\›ŠÙOOOH›[\ŸÙOOOHœÚÞ[[\ŠI‰Š
]K›X]\šX[˜ÛÛ™J
JKK›X]\šX[Y
K™K˜Y
JKÙÜ›Ý\˜™__[]OUU
KÊNÙÛØ˜[\Ëœ\˜]TØÝ[˜™X\Ý]KÛØ˜[\Ëœ\˜]TØÝ[šÚ[™ÏSØš™XÝšÙ^\ÊÜŠNØÛ\ÜÈ^[™ÈÜ\
™KK‹‹’Ê^ÜÝ\\‹œ\
™K›X\
JK‹‹’Ê_]šJ™KKË™J^ÜÝ\\‹šJ™KKË\[Ùˆ™OOHœÝš[™ÈÜ›X\
™JN˜™J__[]Ï^ØÛÛ\[žNžÈˆÙ™™ŒXÍÈŽˆˆÙNYYYŒ‹ˆÙŒÌ˜ÌŒÈŽˆˆÍXMÙŽˆ‹ˆÌYHŽˆˆÙ™MYM‹ˆÌNMÙHŽˆˆÎ˜NXXˆ‹ˆØLML™HŽˆˆØÎXÙ˜ØÈ‹ˆÍ˜LÌˆŽˆˆÍÙŽLˆ‹ˆÙ™˜™LÙˆŽˆˆØÍÙ™ˆ‹ˆÙ™™Œ˜LÈŽˆˆÙ˜™™™™ˆŸK˜ZY\ŽžÈˆÙ™™ŒXÍÈŽˆˆÌØL™ŒØÈ‹ˆÙŒÌ˜ÌŒÈŽˆˆÙLÍL˜È‹ˆÌYHŽˆˆÍXŒÌÌÈ‹ˆÌNMÙHŽˆˆÍØLÌÍ‹ˆØLML™HŽˆˆÍLÌŒŽH‹ˆÙ™˜™LÙˆŽˆˆÙŒ˜HŸKÚÜÝžÈˆÙ™™ŒXÍÈŽˆˆÎ˜ØŒˆ‹ˆÙŒÌ˜ÌŒÈŽˆˆÌÙ˜M˜È‹ˆÌYHŽˆˆÌÎMXH‹ˆÌNMÙHŽˆˆÍYN‹ˆØLML™HŽˆˆÍÍŒˆ‹ˆÍ˜LÌˆŽˆˆÌÌÍÍH‹ˆÙ™˜™LÙˆŽˆˆØMYÎ‹ˆØÙNŽˆˆÍXØMÍˆ‹ˆØŽMŽLÍHŽˆˆÍÍŽHŸK˜Y\ŽžÈˆÙ™™ŒXÍÈŽˆˆÙ™ÎXH‹ˆÙŒÌ˜ÌŒÈŽˆˆÌ™ŽMXH‹ˆÌYHŽˆˆÎML˜È‹ˆÌNMÙHŽˆˆØÎNLØHŸKÜ›ÝÛŽžÈˆÙ™™ŒXÍÈŽˆˆÍØLŒÍˆ‹ˆÙŒÌ˜ÌŒÈŽˆˆÙ™™MÈ‹ˆÌYHŽˆˆÌ˜LYØH‹ˆÌNMÙHŽˆˆØNÌˆŸ_NÙ[˜Ý[ÛˆJÙJ^Û]™OTJ[‹ÙJNÜ™]\›ˆ™OÞÙÜ›Ý\œ™KÚ\ˆLNŠ›X\\OO™ÖØÙWOË–ÜW_KÙÜ›Ý\‘JÑÜ›Ý\Ù_JKÚ\ˆLJ_[]OJ

OOžÛ]ÙO[™]ÈÜ™]\›ˆÙKœ\
˜›Þ‹ˆÙ™NYŒˆ‹KËŒKŒÍÊKÙKœ\
˜ÛÛ™H‹ˆÙ™NYŒˆ‹ŒKËŒËŒKËŒMÊKÙKœ\
˜›Þ‹ˆÙ™˜Íˆ‹ŒMK‹KŒM
KÙKœ\
˜Þ[[™\ˆ‹ˆÍ˜LÌˆ‹KŒËŒL‹ŒL‹Ž
KÙ_JJ
KJ
OOžÛ]ÙOPK™š[š\Ú

NÜ™]\›ˆÙK˜Ø\ÝÚYÝÏHLKÙ_KÏJ

OOžÛ]ÙO[™]ÈÜ™]\›ˆÙKœ\
˜›Þ‹ˆÎLØØ™H‹KLËŒLKŒÎ‹ÊKÙKœ\
˜ÛÛ™H‹ˆØ™NYY‹ŒËŒMKŒËMKŒŽJKÙKœ\
˜›Þ‹ˆÙLØYMLˆ‹ŒLËL‹L‹ŒNJKÙKœ\
˜Þ[[™\ˆ‹ˆÌÎL™Mˆ‹KŒŽŒL‹ŒL‹ÍJKÙKœ\
œ›Ý[™‹ˆÙXLˆ‹KŒM‹ŒM‹ŒMŠKÙ_JJ
KJ

OOžÛ]ÙO[™]ÈÜ™]\›ˆÙKœ\
˜›Þ‹ˆØØÎØH‹KKŒMK‹‹ŽŠKÙKœ\
˜›Þ‹ˆÍ˜ŽLXˆ‹KŒKËŒŒKŒMK‹JKÙKœ\
˜›Þ‹ˆÙNNYÈ‹ŒKËŒŒËŒMK‹JKÙKœ\
˜ÛÛ™H‹ˆÙÙLÙÈ‹ŒËËŒL‹ŒKK
KÙKœ\
˜›Þ‹ˆÙXŒŽH‹Œ‹ËŽËŒNJKÙKœ\
˜Þ[[™\ˆ‹ˆÌÍL˜ŒÌˆ‹KŒM‹ŒM‹KŒÊKÙKœ\
œ›Ý[™‹ˆÙXŒŽH‹KŽLKŒŒKŒŒ‹ŒŒJKÙ_JJ
NÙ[˜Ý[ÛˆJÙJ^Û]™OJÙOOOH™Ü™X]›YHØŽ˜ÙOOOHÚ[œÈÝÎJK™š[š\Ú

NÜ™K˜Ø\ÝÚYÝÏHLNÛ]OSYŠÙJKœØØ[NÜ™]\›ˆ™KœØØ[KœÙ]
VÌJŒKŒKVÌWJŒKŒKVÌ—JK™Kš\ÚX›OHLK™_Y[˜Ý[ÛˆJÙJ^Û]™OXÙK›ÛÚßßKO\™KšÛY_ÚYŒËÝ[\™Nˆ˜ÛÛÛšX[‹˜Y][ÛŽˆˆ‹š[ÛYNˆˆŸKÏ\™KœÙYYÏÍË™NÝž^Ø™O\K˜[Y[‰‰ˆ\™K˜›ÙI‰ˆ\™K˜ÛØ]ÛJKÉMËK˜˜[[˜ÙYŠN›ŒJKËK™K˜›Ù_š[X[ˆ‹™K˜ÛØ]ÞØÛØ]œ™K˜ÛØ]Z\Žœ™KšZ\ŸˆÌÌÌŒ˜È‹Ý[Nœ™KœÝ[OÏÒËX\š[™Nœ™K›X\š[™KX\š[™T˜[šÎœ™K›X\š[™T˜[šßN›[™Kš›ØÞÚÚ[™œ™Kš›Ø‹’ÊŒËŽ’ßNžÚÚ[™ˆÝÛˆ‹’ÊŒËŽ’ßK˜˜[[˜ÙYŠ_XØ]Ú
™J^ØÛÛœÛÛKØ\›Šœ\œÛÛˆ‹™JK™O[ŒJKKKš[X[ˆ‹[ÚÚ[™ˆÝÛˆ‹ŒŽŒK›]HŠ_[]O[™]ÈÙNÚYŠK˜Y
™JK™K˜\›YY
^Û]™O]Š
NÙ™KœÜÚ][Û‹œÙ]
KŒMK‹ŽK
K™Kœ›Ý][Û‹žKKKK˜Y
™JKK\Ù\‘]KœÝÛÜ™Y™_\™]\›žÙÜ›Ý\K\œÛÛŽ˜™__Y[˜Ý[ÛˆÊÙJ^ÚYŠÙKšÚ[™OOH›X\š[™K[Ü™\‹X›Ø\™ŸÙKšÚ[™OOH›X\š[™K[Ü™\‹\\˜Ù[Š\™]\›ˆÐÊÙKšÚ[™
NÚYŠÙKšÚ[™OOHØ]Ú\Ý›Û™Ø›ÞŸÙKšÚ[™OOHØ]Ú[[\›ˆŠ\™]\›ˆÐÊÙKšÚ[™
NÚYŠÙKšÚ[™OOH˜[Ø\šË\ÛXˆŸÙKšÚ[™OOH˜[Ø\šË]ÚÙ[ˆŠ\™]\›ˆPÊÙJNÚYŠÙKšÚ[™OOHœÝYË][™HŸÙKšÚ[™OOHœÝYË[[\Š\™]\›ˆ
ÙKšÚ[™
NÚYŠÙKšÚ[™ËœÝ\ÕÚ]
™šYÜ˜Z[‹HŠJ\™]\›ˆÊÙKšÚ[™ÙK›[ÙJNÚYŠÙKšÚ[™OOHšYÚ™XXÚš[™ÈŠ^Û]™O[™]ÈÙKO[™]È[ŠØÛÛÜŽ˜ÙK[ˆØÙNXÈ‹Y][™\ÜÎ‹L‹›ÝYÚ™\ÜÎ‹_JKÏ[™]ÈYJ™]ÈÛŠÍŒLMK
KJNÜ™K˜Y
ÊNÙ›ÜŠ]™OLØ™OÎØ™JÊÊ^Û]OJ™JÌJJ“X]”KÌ‹™O[™]ÈYJ™]È[ŠŒŒKŒÍËŒN
KJNÙ™KœÜÚ][Û‹œÙ]
X]˜ÛÜÊJJ‹KX]œÚ[ŠJJ‹K
K™Kœ›Ý][Û‹ž]KSX]”KÌ‹™K˜Y
™J_\™]\›žÙÜ›Ý\œ™__ZYŠÙKšÚ[™ËœÝ\ÕÚ]
šÙY[HŠJ\™]\›ˆÕ
ÙKšÚ[™
NÚYŠÙKšÚ[™OOH˜ÛÝYš\™Š^Û]™O^ž
\
KO[™]ÈÙNÜ™]\›ˆ
™KÚÛX[˜]›ÜÜÈ‹K
K™Kœ›ÛÝœØØ[KœÙ]ØØ[\ŠKÌ‹Œ
KK˜Y
™Kœ›ÛÝ
KÙÜ›Ý\œKÛÝYš\™ŠË™KK™JOOžÒ^
™KËHX™K˜Z\˜›Ü›™KJKOËšÚ[™OOHœ›Û‰‰šŠKK™J_KYŠ
OO•™J™J__ZYŠÙKšÚ[™OOH˜ÛÝYÚ[™ÜÈŠ\™]\›ˆÊL
NÚYŠÙKšÚ[™OOHœš[YX›ÙHŠ\™]\›ˆ”Ê
NÚYŠÙKšÚ[™OOHœ\œÛÛˆŠ\™]\›ˆJÙJNÚYŠÙKšÚ[™OOH›ÛÜÙX›YHŠ^Û]™O[™]ÈÙNÜ™]\›ˆ™K˜Y
Š
JKÙÜ›Ý\œ™__ZYŠÙKšÚ[™OOHœÚ\Š\™]\›ˆJÙK[
NÚYŠÙKšÚ[™OOH˜™X[HŠ^Û]™O[™]ÈYJ™]È
KK‹Œ‹LMKL
KÊÙK[ˆÙ™™LH‹ŒÊJNÜ™KœÜÚ][Û‹žOMNÛ]O[™]ÈYJ™]È[ÊËŒ‹Ì
KÊÙK[ˆÙ™™LH‹Ž
JNÜKœ›Ý][Û‹žK^›ËÌ‹KœÜÚ][Û‹žOKŒÍNÛ]Ï[™]ÈÙNÜ™]\›ˆË˜Y
™KJKÙÜ›Ý\’Ë™X[Nœ™Kš[™Îœ__ZYŠÙKšÚ[™OOH™[X™\˜›ÙHŠ^Û]™O[™]ÈÙKO[™]ÈÙKÏ[™]ÈÙNÜ™K˜Y
KÊNÛ]™OSÙOO›™]È
ØÛÛÜŽ“Ù_JKOX™JˆÙNŒNHŠK™OX™JˆÙ™ŽŒ˜ÈŠKÙOX™JˆÙ™™ÍÍÈŠKYOX™JˆÙ™™ŒŠKYOX™JˆÍŒŒŠKOJÙKYKÝ›VÌKKWJOOžÛ]Ý[™]ÈYJYK
NÜ™]\›ˆÝœÜÚ][Û‹œÙ]
‹‹šÝ
KÝœØØ[KœÙ]
‹‹™›ŠKÙK˜Y
Ý
KÝKOJ
OO›™]È	ŠKM‹LJNÕJKJ
KKÌËKKÌKŒKKL‹×JKJKJ
K™KÌË‹Œ×KËŽLKKËÍ×JNÙ›ÜŠ]ÙHÙ–ËLKWJUJKJ
KÙKÌËÌ‹ÙJ‹×KËËKŒWJKJKJ
KYKÌËŽÙJ‹Ì—KËŒËÍËŒL—JNÕJKJ
K™KÌKŒL‹KËÌËÎŒ—JKJKJ
KÙKÌKŒŒËŒKËNKMË×JNÛ]]V×KV×NÙ›ÜŠ]ÙHÙ–ËLKWJ^ÕJKJ
KYKÓÙJ‹ŒŒËKŒÌ‹WKËŒLKŒLËŒWJNÛ]YO[™]ÈÙNÔYKœÜÚ][Û‹œÙ]
ÙJ‹ŽKËŽLË
KK˜Y
YJK]œ\Ú
YJNÛ]UJYKJ
KKÓÙJ‹ŒËKKËŒÍ‹ŽŒÍ—JNÚœ›Ý][Û‹žSÙJ‹ŒÌ‹JYKJ
K™KÓÙJ‹L‹LKŒM‹ŒWKËŒÍÌËŒÌ×JKJYKJ
KÙKÓÙJ‹NLKŒËŒŒ—KËŒÌËŒÎŒÌ—JNÛ]Ý[™]ÈÙNÚÝœÜÚ][Û‹œÙ]
ÙJ‹K‹ŒK
KË˜Y
Ý
Kœ\Ú
Ý
KJÝJ
KKÌKÍKKËËKŒ×JKJÝJ
K™KÌLKŒM‹ŒWKËŒÍKŽŒÍ—JKJÝJ
KÙKÌLKŽŒM×KËŒŽŒÍK—J_[]YOV×K	O[™]È
Ý™\^ÛÛÜœÎˆL˜[œÜ\™[ˆLÜXÚ]N‹ŽË\Üš]NˆLKÚYNœÝ›ÙÎˆLK›[™[™Î–[ßJNÙ›ÜŠ]ÙOLÓÙOŒŽÓÙJÊÊ^Û]YOSÙJŒ‹ŒÎNNM‹SÙOLMKÝZËMN‹Ž
ÓÙILÊ‹ŒÍK›ZÌKJÓÙIM
‹ŒÍŒKŽJÓÙIMJ‹ËÝZËŒÍŽ‹ŒÍJÓÙIM
‹ŒMKÛZÍKŒN‹ŒÍJÓÙIMJ‹ŽM‹[™]ÈÙK›[™]È›Ø]Ì\œ˜^J
K][™]È›Ø]Ì\œ˜^J›‹›[™Ý
K›V×NÙ›ÜŠ]ÚOLÜÚOŽÜÚJÊÊY›ÜŠ]YOLÚYOÎÚYJÊÊY›ÜŠ]HÙ–ÌWJ^Û]ÙOJÚJŒM
ÚYJŒŠÑJJŒËOZYKÍŽÚYŠ]ÚÙWOLK]ÚÙJÌWOKŒŽ
ËJŠKTJK]ÚÙJÌ—OKŒÍJËŒŒÊŠKTJKYO‰‰‘OOOL
^Û]YOZÙKÌÎÓ›‹œ\Ú
YKYJÌ‹YJÌKYJÌKYJÌ‹YJÌÊ__QœÙ]]šX]JœÜÚ][Ûˆ‹™]È™J›‹ÊKœÙ]\ØYÙJ
JKœÙ]]šX]J˜ÛÛÜˆ‹™]È™J]ÊJKœÙ][™^
›ŠNÛ][Ï[™]ÈYJ	JNÐ[ËœÜÚ][Û‹œÙ]
]
YJJšÝÛ‹ÊYJJšÝ
K[Ë™œ\Ý[PÝ[YHLK™K˜Y
[ÊKYKœ\Ú
ÛN[ËN”YK™›‹Î—ÝÜÎœ›ŸJ_\™]\›ˆ™K\Ù\‘]KXÚÏSÙOOžÜKœÜÚ][Û‹žOKŒJ”]
ÙJŒMÊKËœØØ[KžOLJËŒJ”]
ÙJŒLŠNÙ›ÜŠ]YOLÔYOŽÔYJÊÊ^Û]T]
ÙJŒMŠÔYJž›ÊNÙ]ÔYWKœ›Ý][Û‹žZ
‹ŒÍ‹ÔYWKœ›Ý][Û‹žKZ
‹L_Y›ÜŠ]ÛN”YKNššÝÎ™›‹ÜÎ—Ý[ÙˆYJ^Û]ÛSÙJŽ
Ú
Œ‹ŒNÙ›ÜŠ]LÑŽÑ
ÊÊY›ÜŠ]›LÜ›ÎÜ›ŠÊÊ^Û]]\›‹Í‹›R]
šÝ
ŠŽJËŒMÊ”]
ÛŠJK[ÏR]
’]
‹MÊ”]
ÛŠÒ]
ŒË
KÚOR]
’]
‹LŠ“ÊÛŠÒ]
ŒËŒJKYOY›ŠŠKR]
JŠ‹Ž
ŠÍÊËŒŒÊ”]
]
JØÛŠJNÙ›ÜŠ]HÙ–ÌWJ^Û]ÙOJ
ŒM
Ü›ŠŒŠÑJJŒËOJOÌN‹LJJšYN×ÝÚÙWOP[ÊÊÌ”JKÝÚÙJÌWOS›‹ÝÚÙJÌ—O\ÚJÊÔNŒ
__TYK™Ù[ÛY]žK˜]šX]\ËœÜÚ][Û‹›™YYÕ\]OHL_KÙÜ›Ý\œ™K›[YNŒ__ZYŠÙKšÚ[™OOH™[X™\œ]ÚŠ^Û]™O[™]ÈÙKOXÙKœÚ^™KÏXÙKœÙYY
‹ÌÎÜ™K›˜[YOH‘[X™\ØZÙHÜ›Ý[™š\™HŽÛ]™O^
ÙKžÙKžŠKOV×K™OV×KÙOV×KYOVËŒ‹KŽËKŒL×KYOLM‹OVÈˆØ˜ÍXˆ‹ˆÎL™LXÈ‹ˆÌØŒŒXÈ‹ˆÌŽLŒŒŒH—K›X\
O›™]ÈÙJ
JNÙ›ÜŠ]LÑYK›[™ÝÑ
ÊÊY›ÜŠ]›LÜ›^YNÜ›ŠÊÊ^Û]]\›‹ÞYJž›ÊŒ‹›XYVÑJŠJËŒLŠ”]
]
ŒÊÒÊJËŒŠ“Ê]
ÊÒÊJK[ÏT]
]
J“›‹ÚOSÊ]
J“›ŽÝKœ\Ú
[Ë

ÙKž
Ð[ÊœKÙKžŠÜÚJœJKX™JËŒ
KÜKÚJNÛ]YOUVÑKOLJËŒMJ”]
›ŠŒ‹ŒJÒÊNÚYŠ™Kœ\Ú
YKœŠ‘KYK™Ê‘KYK˜Š‘JKYK›[™ÝLI‰œ›YJ^Û]ÙOQ
ŠYJÌJJÜ›‹OZÙJÞYJÌNÜÙKœ\Ú
ÙKKÙJÌKÙJÌKKJÌJ__[]O[™]ÈÙNÒKœÙ]]šX]JœÜÚ][Ûˆ‹™]È™JKÊJKKœÙ]]šX]J˜ÛÛÜˆ‹™]È™J™KÊJKKœÙ][™^
ÙJNÛ]][™]ÈYJK™]È
Ý™\^ÛÛÜœÎˆL˜[œÜ\™[ˆL\Üš]NˆLKÚYNœÝÛYÛÛ“Ù™œÙ]ˆLÛYÛÛ“Ù™œÙ]˜XÝÜŽ‹L‹ÛYÛÛ“Ù™œÙ][š]Î‹LŸJJNÙ]›˜[YOH”ØÛÜ˜ÚYš[H‹™K˜Y
]
NÛ]MËYOMK	OLLKÙOU
ŒŠ’YJŒ‹YO[™]È›Ø]Ì\œ˜^J
ÙJÉJŒÊJŒÊK[™]È›Ø]Ì\œ˜^JYK›[™Ý
KÝV×K›V×NÙ›ÜŠ]LÑÑ
ÊÊ^Û]›Q
Œ‹ŒÎNNMŠÒË]QËÊËŒLŠŠ	LÊN‹ŒK›T]
›ŠJ’][ÏSÊ›ŠJ’]ÚOJ
ÙKž
Ó›ŠœKÙKžŠÐ[ÊœJKX™JKÜNÙ›‹œ\Ú
ØNœ›‹“›‹Ž[Ë˜\ÙNœÚ_JNÙ›ÜŠ]YOLÚYOŽÚYJÊÊY›ÜŠ]OLÑOYNÑJÊÊY›ÜŠ]ÙOLÚÙOŽÚÙJÊÊ^Û]OJ

ŒŠÚYJJ’YJÑJJŒŠÚÙKYOQKÊYKLJK]JKQYJJŠŒKŽÚœÙ]
ÌKŒN
ËŽ
š]ŒJËŒ
š]KJŒÊKZÙI‰‘OYKLI‰šÝœ\Ú
KJÌKJÌ‹JÌKJÌËJÌŠ__Y›ÜŠ]LÑ	NÑ
ÊÊ^Û]›SÙJÑ
ŒÎÚÝœ\Ú
›‹›ŠÌK›ŠÌŠNÙ›ÜŠ]]LÒ]ÎÒ]
ÊÊZœÙ]
ÌKŒÌŠÑ	LÊ‹ŒNKŒŠÑ	LÊ‹ŒWK
›ŠÒ]
JŒÊ_[]Ý[™]ÈÙN×ÝœÙ]]šX]JœÜÚ][Ûˆ‹™]È™JYKÊKœÙ]\ØYÙJ
JKÝœÙ]]šX]J˜ÛÛÜˆ‹™]È™JÊJKÝœÙ][™^
Ý
NÛ]Û[™]ÈYJÝ™]È
Ý™\^ÛÛÜœÎˆL˜[œÜ\™[ˆL\Üš]NˆLKÚYNœÝ›ÙÎˆLK›[™[™Î–[ßJJNÜ™]\›ˆÛ‹›˜[YOH‘›[YHÛ™ÝY\È[™Ü\šÜÈ‹Û‹™œ\Ý[PÝ[YHLK™K˜Y
ÛŠK™K\Ù\‘]KXÚÏJ›LJOOžÙ]›X]\šX[›ÜXÚ]OK
“X]›Z[ŠK›ŠŒ‹ŒÊKÛ‹›X]\šX[›ÜXÚ]OKŽŠœ›ŽÙ›ÜŠ]]LÒ]Ò]
ÊÊ^Û]ØN“›‹[ËŽœÚK˜\ÙNšY_OY›–Ò]KOQ
ŠJÒ]	LÊJÓ›‹ÙOJÌŠËŒMÊŠ]	LÊJËŒMÊ”]
JJJ“X]›X^
ŒK›ŠNÙ›ÜŠ]OLÔOŽÔJÊÊY›ÜŠ]YOLÑYOYNÑYJÊÊ^Û]]QYKÊYKLJK]JŒŒJÒ]	LÊ‹Œ
JŠKZ]
JŠ‹Ì‹Z]
š]
‹ŒÌŠ”]
JÚ]
ŒŠKZ]
š]
‹ŒŠ“ÊJ‹ÍÊÚ]
NÙ›ÜŠ]LÖŽÖ
ÊÊ^Û]	J

]
ŒŠÔJJ’YJÑYJJŒŠÖ
JŒËVÐ]‹P]ÔYVÉOP[ÊÐ
ÊOÌ‘
KYVÉ
ÌWOZYJËŒJÚÙJš]YVÉ
Ì—O\ÚJÔ
ÊOÑŒ
___Y›ÜŠ]]LÒ]	NÒ]
ÊÊ^Û]›RÊÒ]
Œ‹ŒÎNNM‹[ÏJ
ŠÊÒ]	MJ‹ŒLŠJÒ]
‹ŒN
ILKÚOKJÐ[Ê‹Ì‹YOKŒMŠÐ[ÊŠKŒJÒ]	LÊ‹ŒÍJKOT]
›ŠJœÚKÙOSÊ›ŠJœÚKOKŒJŠKKÌŠ[ÊNÔYKœÙ]
ÑKTKYKÙKJÔKYJÔKÙJÔKKYJÔJŒ‹ËÙKTWK
ÙJÒ]
ŒÊJŒÊ_WÝ˜]šX]\ËœÜÚ][Û‹›™YYÕ\]OHLKÙÜ›Ý\œ™K›[YNŒ__ZYŠÙKšÚ[™OOH™›[YHŠ^Û]™O[™]ÈÙNÜ™]\›–ÖÈˆÙLŒÍÌXH‹Œ‹K‹ŽWKÈˆÙ™ŽL‹ÍKÌ‹‹Œ—KÈˆÙ™™MNH‹ŽKKŒ×WK™›Ü‘XXÚ

ÜKË™KWK™JOOžÛ]ÙO[™]ÈÊ™KKËÊNÜÙK˜[œÛ]JKÌ‹
NÛ]YO[™]ÈYJÙKÊKÊJNØYKœ™[™\“Ü™\M
Ù™K™K˜Y
YJ_JK™K\Ù\‘]KXÚÏ\OOœ™K˜Ú[™[‹™›Ü‘XXÚ

Ë™JOOžÛ]O\JŠÊØ™JŒ‹ŒÊJÜ™KœÜÚ][Û‹ž
ŒKŒÊÜ™KœÜÚ][Û‹žŽÒËœØØ[KœÙ]
JËŒMŠ”]
JŒKŒÊKJËŒ
”]
JJËŒLŠ”]
JŒ‹ÊKJËŒMŠ“ÊJŒKŒJJKËœ›Ý][Û‹œÙ]
ŒLÊ”]
J‹ÊKJ‹ŒLÊ“ÊJ‹ŠJ_JKÙÜ›Ý\œ™K›[YNŒ__ZYŠÙKšÚ[™OOHœÙ\œ[Š^Û]™OIJJKOQ™
™K™Ü›Ý\œÙXZXY‹\
KÏ\™KœYÜ™]\›ˆ™KœYJ
OOžÜJ
KÏËŠ
_K™_ZYŠÙKšÚ[™OOH˜\›\ÈŠ^Û]™OVJJKOQ™
™K™Ü›Ý\œÜ]ZY‹\
KÏ\™KœYÜ™]\›ˆ™KœYJ
OOžÜJ
KÏËŠ
_K™_ZYŠÔÊÙKšÚ[™
J\™]\›ˆÊÙJNÚYŠÙKšÚ[™OOH\ÝYŠ^Û]™O[™]ÈÙKOYØÝ[Y[˜Ü™X]Q[[Y[
˜Ø[˜\ÈŠNÜKÚYLÌŒKšZYÚLLŽÛ]Ï\K™Ù]ÛÛ^
Œ™ŠNÒË™š[Ý[OXÙK›ÛÈˆÙ™™ŒŒŽˆˆÌMŽØH‹Ë™š[™XÝ
ÌŒLŽ
KËœÝ›ÚÙTÝ[OXÙK[Ë›[™UÚYLLËœÝ›ÚÙT™XÝ
KKÌLLN
KË™š[Ý[OXÙK›ÛÈˆÌØLŽˆˆÙ™™ŒÙˆ‹Ë^[YÛH˜Ù[\ˆ‹Ë^˜\Ù[[™OH›ZYHŽÛ]™OMMÙÈ™KOL‹Ë™›ÛH˜›ÛŠØ™JÈœÙ[Ü™ÚXHŽÝÚ[JË›YX\Ý\™U^
ÙK›X™[
KÚYŒŽ‰‰˜™OŒN
NÒË™š[^
ÙK›X™[MŒÙKœÝXÍL
KÙKœÝX‰‰ŠË™›ÛHš][XÈÜÙ[Ü™ÚXH‹Ë™š[Ý[OXÙK›ÛÈˆÍXLØLLŽˆˆØŽXØ™ˆ‹Ë™š[^
ÙKœÝX‹MŒNŽL
JNÛ]O[™]ÈZJJNÝK˜ÛÛÜ”ÜXÙO][ÎÛ]™O[™]ÈYJ™]ÈŠKËÍŠK™]È
ÛX\K›ÙÎˆL_JJKÙOMÊÊÙK\
NÙ™KœÜÚ][Û‹œÙ]
ÙKL‹ŒJK™Kœ›Ý][Û‹žKKŒMŽÛ]YO[™]ÈYJ™]È
Œ‹Œ‹ÙKÊK™]È
ØÛÛÜŽˆˆÍXŒØŒˆŸJJNØYKœÜÚ][Û‹œÙ]
ÙKÌ‹L‹ŒÊNÛ]YO[™]ÈYJ™]È[ŠKŽKŒ‹ŒŠK™]È
ØÛÛÜŽˆˆÍXŒØŒˆŸJJNÞYKœÜÚ][Û‹œÙ]
ÙKL‹ŒŠKYKœ›Ý][Û‹žKKŒMŽÛ]O[™]ÈYJ™]È
‹ŒK‹ŒËŒÍŒŠK™]È
ØÛÛÜŽˆˆÍMÎŸJJKO[™]ÈYJ™]È
KMKKK‹ŒŠK™]È
ØÛÛÜŽ˜ÙK[[Z\ÜÚ]™N˜ÙK[[Z\ÜÚ]™R[[œÚ]N˜ÙK›ÛËÍN‹ŒŒŸJJNÜ™]\›ˆKœÜÚ][Û‹žOKŒ‹KœÜÚ][Û‹žOXÙK›ÛËŒÎ‹L‹™K˜Y
™KYKYKKJKÙÜ›Ý\œ™KYŠ
OOžÝK™\ÜÜÙJ
K™K˜]™\œÙJ]OžÙ]™Ù[ÛY]žOË™\ÜÜÙJ
K]›X]\šX[Ë™\ÜÜÙJ
_J___ZYŠÙKšÚ[™OOH›X\šÈŠ^Û]™O[™]ÈYJ™]È[ÊŽLËK
K™]È
ØÛÛÜŽ˜ÙK[ˆÙ™LÌ‹˜[œÜ\™[ˆLÜXÚ]N‹ŽK\Üš]NˆLK\\ÝˆLKÚYNœÝ›ÙÎˆL_JJKO[™]ÈYJ™]ÈŠKÍ
K™]È
ØÛÛÜŽ˜ÙK[ˆÙ™LÌ‹˜[œÜ\™[ˆLÜXÚ]N‹Œ‹\Üš]NˆLK\\ÝˆLKÚYNœÝ›ÙÎˆL_JJNÜ™Kœ›Ý][Û‹ž\Kœ›Ý][Û‹žK^›ËÌ‹™KœÜÚ][Û‹žO\KœÜÚ][Û‹žOKÛ]Ï[™]ÈÙNÜ™]\›ˆË˜Y
™KJKËœ™[™\“Ü™\LË™Kœ™[™\“Ü™\\Kœ™[™\“Ü™\LËÙÜ›Ý\’ËX\šÎœ__ZYŠÙKšÚ[™OOH›[™HŠ^Û]™O[™]ÈÙKO[™]È
ØÛÛÜŽ˜ÙK[˜[œÜ\™[ˆLÜXÚ]N‹ŒŒË\\ÝˆL\Üš]NˆLKÚYNœÝ›ÙÎˆL_JKÏ[™]ÈYJ™]ÈŠ‹JKJNÒËœ›Ý][Û‹žK^›ËÌ‹ËœÜÚ][Û‹œÙ]
JK™K˜Y
ÊNÛ]™O\K˜ÛÛ™J
NØ™K›ÜXÚ]OKÍŽÛ]O[™]ÈÚNÝK›[Ý™UÊK‹
KK›[™UÊŒJKK›[™UÊ‹
KK›[™UÊ‹ŒÍJKK›[™UÊŒLŠKK›[™UÊK‹ŒÍJNÛ]™O[™]ÈYJ™]È˜JJK™JNÜ™]\›ˆ™Kœ›Ý][Û‹ž^›ËÌ‹™KœÜÚ][Û‹œÙ]
KŒÊK™K˜Y
™JKÙÜ›Ý\œ™K[™NˆL_ZYŠÙKšÚ[™OOH˜ÛÛ™HŠ^Û]™O[™]ÈYJ™]ÈŠKŒ›ËÌ‹JÙK˜\˜ßJK
ÙK˜\˜ßJJŒŠK™]È
ØÛÛÜŽ˜ÙK[ˆÙ™™H‹˜[œÜ\™[ˆLÜXÚ]N‹ŒŽ\Üš]NˆLKÚYNœÝ›ÙÎˆL_JJNÜ™Kœ›Ý][Û‹žK^›ËÌ‹™Kœ›Ý][Û‹ž^›Ë™KœÜÚ][Û‹žOKNÛ]O[™]ÈÙKÏ[™]ÈÙNÜ™]\›ˆ™KœØØ[KžOKLKË˜Y
™JKK˜Y
ÊKÙÜ›Ý\œ__ZYŠÙKšÚ[™OOH›[™HŠ^Û]™O[™]ÈYJ™]È
Œ‹Œ‹KŠK™]È
ØÛÛÜŽ˜ÙK[ˆÙ™™LHŸJJKO[™]ÈÙNÜ™]\›ˆK˜Y
™JKÙÜ›Ý\œK[™Nœ™__ZYŠÖØÙKšÚ[™J\™]\›ˆŠÙKšÚ[™ÙK[ÙK[ŠNÚYŠÙKšÚ[™OOH[›]Š^Û]™OWÔÊ\
KO[™]ÈÙNÜ™]\›ˆ
™K[›]‹K
KK˜Y
™Kœ›ÛÝ
KÙÜ›Ý\œKÙXS[ÛœÝ\ŽŠË™JOOžÔÊ™K™KË˜ÝYJK™Kœ›ÛÝœØØ[KœÙ]ØØ[\ŠKŒÊ˜\ÊŒKËÚÛOÏÌJJ_KYœ™K™œ™Y__ZYŠÙKšÚ[™OOH˜œ˜XÚÙ[ˆŠ^Û]™OUÔÊ\
KO[™]ÈÙNÜ™]\›ˆ
™K˜œ˜XÚÙ[ˆ‹K
KK˜Y
™Kœ›ÛÝ
KÙÜ›Ý\œKÙXS[ÛœÝ\ŽŠË™JOOžÚ”Ê™K™KË˜ÝYJK™Kœ›ÛÝœØØ[KœÙ]ØØ[\ŠKŒLŠ˜\ÊŒKËÚÛOÏÌJJ_KYœ™K™œ™Y__ZYŠÙKšÚ[™OOH˜œ˜XÚÙ[œ›ÛÝŠ^Û]™O\TÊ
NÜ™]\›žÙÜ›Ý\œ™K™Ü›Ý\ÙXS[ÛœÝ\Žœ™KœÜÙ__ZYŠÙKšÚ[™OOHšÛÝÈŠ^Û]™OUÊ\
KO[™]ÈÙNÜ™]\›ˆ
™KšÛÝÈ‹K
KK˜Y
™Kœ›ÛÝ
KÙÜ›Ý\œKÙXS[ÛœÝ\ŽŠË™JOOžÔÔÊ™K™KË˜ÝYJK™Kœ›ÛÝœØØ[KœÙ]ØØ[\Š\ÊŒKËÚÛOÏÌJJ_KYœ™K™œ™Y__ZYŠÙKšÚ[™OOHšÛÝÜÛÛŠ^Û]™OJK™JOOžÛ]ÙO[™]ÈYJ™]ÈŠK
K™JNÜ™]\›ˆÙKœ›Ý][Û‹žK^›ËÌ‹ÙKœÜÚ][Û‹žO]KÙ_KO[™]ÈYJ™]È[ÊKKŒË
K™]È
ØÛÛÜŽˆˆÍYXMMHŸJJNÜKœ›Ý][Û‹žK^›ËÌ‹KœÜÚ][Û‹žOKŒÛ]Ï\™JŒÎ™]È[ŠØÛÛÜŽˆˆÌ˜ÍXÎ‹›ÝYÚ™\ÜÎ‹ŒL‹Y][™\ÜÎ‹ŒK˜[œÜ\™[ˆLÜXÚ]N‹ŒÍ\Üš]NˆL_JJNÒËœ™[™\“Ü™\LŽÛ]™O[™]ÈÙNÜ™]\›ˆ™K˜Y
™JŒŒ‹™]È
ØÛÛÜŽˆˆÌMŒÌÙˆŸJJKKÊKÙÜ›Ý\˜™__ZYŠÙKšÚ[™OOHšÛÝÜš[Š^Û]™O[™]ÈÙKO[™]È
ØÛÛÜŽˆˆÌLNŒ‹˜[œÜ\™[ˆLÜXÚ]N‹Œ‹\Üš]NˆL_JNÙ›ÜŠ]ÒË™KW[Ù–ÖËŒËŒM—KËŒ‹Œ‹K—WJ^Û]™O[™]ÈYJ™]ÈŠKM
KJNÙ™Kœ›Ý][Û‹žK^›ËÌ‹™KœØØ[KœÙ]
Ë™KJK™KœÜÚ][Û‹œÙ]
ŒLËJK™K˜Y
™J_\™]\›žÙÜ›Ý\œ™__ZYŠÙKšÚ[™OOHšÛÝÛZ\œ›ÜˆŠ^Û]™OSJÙJKO[™]ÈÙKÏ[™]ÈÙNÜ™]\›ˆKœ›Ý][Û‹ž^›ËÌ‹KœØØ[KœÙ]
KKŒÊKKœÜÚ][Û‹žOKŒÌ‹K˜Y
™K™Ü›Ý\
KË˜Y
JKË˜]™\œÙJ™OOžØ™K˜Ø\ÝÚYÝÏHL_JKÙÜ›Ý\’Ë\œÛÛŽœ™Kœ\œÛÛŸ_ZYŠÙKšÚ[™OOH[›][\Š^Û]™OP”Ê
NÜ™]\›žÙÜ›Ý\œ™K™Ü›Ý\ÙXS[ÛœÝ\Žœ™KœÜÙ__ZYŠTËš[˜ÛY\ÊÙKšÚ[™
J^Û]™OPTÊÙKšÚ[™\
KO[™]ÈÙNÜ™]\›ˆ
™KÙKšÚ[™K
K™Kœ›ÛÝœØØ[KœÙ]ØØ[\ŠKŒŠKK˜Y
™Kœ›ÛÝ
KÙÜ›Ý\œKÙXS[ÛœÝ\ŽŠË™JOO”Ê™KË™JKYœ™K™œ™Y__ZYŠÜ–ØÙKšÚ[™J^Û]™O]JÙKšÚ[™ÙK[ÙK[‹ÙK™^YJNÚYŠÐËš\ÊÙKšÚ[™
I‰œ™KØ\›Š^Ü™K™Ü›Ý\\Ù\‘]KœØÝ[Ú[™XÙKšÚ[™Û]O^ÜYXÙ\Î–×K™\ÝÎ–×_NÜ™K™Ü›Ý\\]SX]š^ÛÜ›
L
K™K™Ü›Ý\˜]™\œÙJYOOžÞYKš\ÓY\Ú	‰žYK›X]\šX[™\^ÛÛÜœÉ‰ŠKœYXÙ\Ëœ\Ú
YJKKœ™\ÝËœ\Ú
YK™Ù]ÛÜ›ÜÚ][ÛŠ™]ÈJKÐ\œ˜^J
JJ_JNÛ]Ï\™K›Ë˜Ë™O\™KØ\›‹O[[×Ù
KÙKšÚ[™\ØÙK[ÖÌKÙK[ŸÖÌWKÙK™^Y_ÖÌ—WJK[ŠYOOžÜ™K™Ü›Ý\\Ù\‘]KœØÝ[Y^YKYI‰I‰œ™KØ\›Š‹‹J_JNÛ]ÛÎ™™K[Ýš[™ÎœÙ_O\™KYO^YOO™™K™ÛÛ[_™K™ÚÜÝÖÜÙVÌKYOOOHœÛ[H‰‰œÙVÌ—WN™™K˜Û]ÜÏÜÙKœÛXÙJLŠN–×NÜ™KØ\›JYKJOOžÚYŠOVÞYKWK\KœØÝ[Y
^Ø™JYKJNÜ™]\›Ÿ[]O^YOØYJJN–×NÙ›ÜŠ]]ÙˆKœYXÙ\ÊY]›X]\šX[\KœÚÚ[œÖÞYOÒKš[˜ÛY\Ê]
OÌŽŒNŒ_K™KœYJ
OOžÜK™ÛÛ™OHLÊJ__\™]\›ˆ™_\™]\›ˆÛÛœÛÛKØ\›Š•[šÛ›ÝÛˆXÝÜˆ‹ÙKšÚ[™
KŠ˜Ü˜]HŠ_Y[˜Ý[ÛˆÊÙJ^ÚYŠÙK˜ÛÛË™\ÜÜÙJ
Kœ™[[Ý™JÙK™Ü›Ý\
KÙKœYËŠ
KÙKØ]\Ë™\ÜÜÙJ
KÙKØ]Ú[\›ŠY›ÜŠ]™HÙˆØš™XÝ˜[Y\ÊÙKØ]Ú[\›ŠJ\™K›X]\šX[™\ÜÜÙJ
NÚYŠÙK™šY\	‰˜ÙK™Ü›Ý\˜]™\œÙJ™OOžÜ™K›X]\šX[Ë™\ÜÜÙJ
K™Kš\ÔÚ[É‰œ™K™Ù[ÛY]žK™\ÜÜÙJ
_JKÙK™›[YJ^Û]™O[™]ÈÙ]ØÙK™Ü›Ý\˜]™\œÙJOOžÚYŠKš\ÓY\Ú
Y›ÜŠ]ÈÙ–×K˜ÛÛ˜Ø]
K›X]\šX[
J\™K˜Y
Ê_JNÙ›ÜŠ]HÙˆ™J\K™\ÜÜÙJ
_ZYŠÙKœš[YJY›ÜŠ]™HÙˆÙK™Ü›Ý\˜Ú[™[Š\™K›X]\šX[™\ÜÜÙJ
K™Kš\Ó[™TÙYÛY[É‰œ™K™Ù[ÛY]žK™\ÜÜÙJ
NÚYŠÙK›[™_ÙKšÙY[
Y›ÜŠ]™HÙˆÙK™Ü›Ý\˜Ú[™[Š\™K›X]\šX[™\ÜÜÙJ
NØÙK™Ü›Ý\˜]™\œÙJ™OOžÚYŠ™Kš\ÓY\Ú	‰Š™K™Ù[ÛY]žK\Ù\‘]KšÙY\™K™Ù[ÛY]žK™\ÜÜÙJ
KÙKœ\œÛÛ‰‰ˆ\™Kœ\™[\Ù\‘]KœÝÛÜ™	‰œ™HOOXÙK™Ü›Ý\\Ù\‘]KœÝÛÜ™
J^Ü™KœÚÙ[]ÛË™\ÜÜÙJ
NÙ›ÜŠ]HÙ–×K˜ÛÛ˜Ø]
™K›X]\šX[
J\K›X\Ë™\ÜÜÙJ
KK™\ÜÜÙJ
__J_[]JÙK™JOO›ÊJÙK™JKÙK™JKÏ[[J
OO\[Ùˆ^OH‰‰Š^K›ÛŸ^Kœ›Ø[JOÔ^K›YJ
N›[Ù[˜Ý[Ûˆ
ÙK™KJ^Û]Ï[™]ÈÙ]™O[™]ÈX\Ù›ÜŠ]HÙˆÙJ]KšÚ[™OOHœšKXXÝÜˆ‰‰˜™KœÙ]
K˜XÝÜ‹JNÙ›ÜŠ]HÙˆÙJ^ÚYŠKšÚ[™OOHœšKXXÝÜˆŠXÛÛ[YNÒË˜Y
KšY
NÛ]™OXË™Ù]
KšY
KÙO]KšÚ[™
ÊK[ˆŠJÊK›ÛÚÏËœÙYYÏÈˆŠJÊK›ÛÚÏË˜ÛØ]ˆŠNÙ™I‰™™KšÙ^HOO\ÙI‰ŠÊ™JKË™[]JKšY
K™O[[
K™_
™OTÊJK™KšÙ^O\ÙKËœÙ]
KšY™JK˜Y
™K™Ü›Ý\
K™KœÙY[\™JNÛ]YOY™K™Ü›Ý\YOJKœÚ^™_JJŠK™Ü›ÝÏÏÌJKO]KÚ[™O]K›[Ý™_]]KžHO[[ÝKžNÏÌ˜\Ê
_
JKžKžŠJKY]
ÊK›Y
KYO\™JÊKšY›[™Ý
ŒKÊÝKž
‹ŒJNÚYŠ™KœÚ\	‰Š
ÏK
”]
YJŒK
JK™K™Ü›Ý\\Ù\‘]K™›I‰Š
ÏY™K™Ü›Ý\\Ù\‘]K™›JžYJËJ”]
YJŒ‹ŒŠKUJŒK
žYJKYK\Ù\‘]K™šY	‰Š
ÏKŒJËŒŠ”]
YJŒKÊJKYK\Ù\‘]KšÜ	‰Š
ÏRJš
]
YJŠJJŒKŒŠžYJKKœÚ[šÉ‰ŠO]KœÚ[šÊKYKœÜÚ][Û‹œÙ]
KžKžŠK™K™›[YI‰˜YK\Ù\‘]KXÚÊ™KKšX]
KYKœ›Ý][Û‹œÙ]
K[Kœ›Ý™KœÚ\ËŒJ”]
YJJÊKœ›Û
NKœ›Û–VˆŠKYKœØØ[KœÙ]
YJŠJËŒJŠKš\
JKYJŠKKŒŒŠŠKš\
JÕJ‹ŒJKYJŠJËŒJŠKš\
JJK™K˜[Ø\šÉ‰ŠYKœØØ[KžJ]K™˜]Ôš\ÙK™KØ]\Ë\]J™JJK™K˜Z[›[YI‰Š™K˜Z[›[YKš\ÚX›O]K›]™K˜Z[›[YKœØØ[KžOKŒÍ
ËŒJ”]
™JÊÒYJJK™K›[™I‰˜YKœØØ[KœÙ]
KÚYKKœÚ^™JK™KšÙY[	‰™™KšÙY[
KÏÊ
OOŒœ_
KYK\Ù\‘]K›X[UXÚÏËŠYKJK™KœÜ[ËŠK™KÏÊ
OOŒœ_
K™KœÙXS[ÛœÝ\ËŠK™JK™K˜ÛÝYš\™
^Û]ÙO]KšYOOH˜ÛÝYÙY[\^Y\ˆ‹YO]KšÚ[™OOH˜ÛÝYÚ[™ÜÈŽÓÙI‰”YOÊYKœÜÚ][Û‹˜ÛÜJ‹™Ü›Ý\œÜÚ][ÛŠKYKœ]X]\›š[Û‹˜ÛÜJ‹™Ü›Ý\œ]X]\›š[ÛŠJN“ÙI‰K˜Z\˜›Ü›™OOOHLI‰šËšÚ[™OOHš[\‰‰ŠYKœÜÚ][Û‹žJÏSX]›X^
‹™Ü›Ý\œÜÚ][Û‹žKY]
JK™K˜ÛÝYš\™
™KKÙOÚ›[]
_ZYŠ™K™šY\	‰™™KXÚÏËŠ™KKÏÊ
OOŒœ_
KK˜]XÚÉ‰•J^Û]ÙOUJ•NÜÝÚ]Ú
K˜]XÚÊ^ØØ\ÙH˜Ú\™ÙHŽ˜YKœ›Ý][Û‹žKŒŒÊ•KYKœØØ[KžO^YJŠKKŒŒÊ•JNØœ™XZÎØØ\ÙHœÝ[˜ÙHŽ˜YKœØØ[KžO^YJŠKKÊ•JKYKœØØ[Kž^YJŠKKŒN
•JNØœ™XZÎØØ\ÙHœÝÛÛÜŽ˜YKœ›Ý][Û‹žKLŠ“ÙKYKœ›Ý][Û‹žKŒÍÊ”]
›Ê•JKYKœÜÚ][Û‹žJÏ^YJŒ‹
•NØœ™XZÎØØ\ÙHœÚÛÝŽ˜YKœ›Ý][Û‹žKKŒŒÊ•KYKœØØ[Kž^YJŠJËŒNJ“ÙJNØœ™XZÎØØ\ÙHœÛ[HŽ˜YKœ›Ý][Û‹žKKŒŒJ•KYKœØØ[KžO^YJŠJËŒŠ•JNØœ™XZÎØØ\ÙH™ÝX\™Ž˜YKœ›Ý][Û‹žJÏKLŠ•NØœ™XZÎØØ\ÙHœÚHŽ˜YKœ›Ý][Û‹žKŒŽ
•NØœ™XZÎØØ\ÙHœÜ]Ž˜YKœØØ[Kž^YJŠJËLŠ•JKYKœØØ[KžO^YJŠKKŒÊ•JNØœ™XZÎØØ\ÙH˜\œÝŽ˜YKœØØ[K›][\TØØ[\ŠJËŒÍŠ“ÙJËŒJ”]
J•JJNØœ™XZÎØØ\ÙH›\šÈŽ˜YKœØØ[KžO^YJŠJËJ•JNØœ™XZÎØØ\ÙH™˜Z[ˆŽ˜YKœØØ[Kž^YJŠJËŒ
”]
Œ
•JJKYKœ›Ý][Û‹žKŒÌŠ“ÙNØœ™XZÎØØ\ÙHœ\ÚŽ˜YKœ›Ý][Û‹žKKŒMŠ•KYKœ›Ý][Û‹žKOKŒŒŠ•NØœ™XZß_Y[ÙHK›Ü[Œ	‰ŠYKœ›Ý][Û‹žKŒ
LJKK›Ü[ŠŽ
KYKœØØ[KžJLKKŒN
LJKK›Ü[ŠŽ
JNÚYŠYKš\ÚX›OH]KšY[‰‰ˆJKšYOOH˜ÛÝYÙY[\^Y\ˆ‰‰KšÚ[™OOH˜ÛÝYÚ[™ÜÈŠK™Kœ\œÛÛŠ^Û]ÙOY™Kœ\œÛÛ‹\Ù\‘]KYO]\[Ùˆ^OH‰‰”^KšYÚ™XXÚË™ÚX[	‰ˆ]K[É‰”^K™˜\ŠKžKžŠOÚYŠYJ^Û]›T^K›YJ
NØYKœ›Ý][Û‹žOSX]˜][ŒŠ›‹ž]Kž›‹ž‹]KžŠK™KšYÚ™XXÚX[ÏÏY™Kœ\œÛÛ‹œ›Ý][Û‹ž™Kœ\œÛÛ‹œ›Ý][Û‹žY™KšYÚ™XXÚX[‹KŒMY[ÙH™KšYÚ™XXÚX[ˆOO]›ÚY	‰Š™Kœ\œÛÛ‹œ›Ý][Û‹žY™KšYÚ™XXÚX[‹[]H™KšYÚ™XXÚX[ŠNÓÙK›[Ý™I‰“ÙK›[Ý™JYKYJŽJ‹
KÙK˜›Û™\É‰ˆTYI‰ˆ]K˜Ý]\ÜÉ‰ˆ]K™šYÚ[™É‰ˆ]Kœ™XÛÚ[	‰ˆ]K˜]XÚÉ‰ˆ]K›ÛÚÏË˜\›YY	‰ˆ]K›ÛÚÏËœ™\ÝÜÙI‰ˆ]KØ]ÚÜÙI‰ˆKÛZ\œ›Ü‹Ë\Ý
KšÚ[™
I‰”
™Kœ\œÛÛ‹™KØXÝK˜XÝÙYYK›ÛÚÏËœÙYYÏÝKšY›[™ÝÝ[’OŒI‰ˆUK[Ú[™ÎˆH]K[É‰\[Ùˆ^OH‰‰”^K[Ú[™ËYY]\[Ùˆ^OH‰‰”^K™˜\ŠKžKžŠOX\š[™NˆH]K›ÛÚÏË›X\š[™I‰\[Ùˆ^OH‰‰”^KœØ]™OËœÚYOOOH›X\š[™H‹ÛÛˆHJ\[Ùˆ^OH‰‰”^K›[™

OË˜ÛÛ
_JKÙK™Ù\Ý\™I‰ŠÙK™Ù\Ý\™K˜[YOUOÌKŠÕNK[ÏËÊËJ”]
™J
N‹ŒÊKÙK˜›[šÉ‰ŠÙK˜›[šË˜[YOX\ÊŽMKPš
YIMLŠJŒLJJNÛ]X™K™Ù]
KšY
NÚYŠ	‰“ÙK˜›Û™\ÊZYŠ™K˜ÛÛÏÏZÊ™Kœ\œÛÛŠK™K˜ÛÛœÚÝÊœÝYÙK˜œ™XZÛÝ]
KœÝYÙOOOLÊ^Ù™KšXÙTÜÙOÏÏSØš™XÝ™œ›ÛQ[šY\ÊØš™XÝ™[šY\ÊÙK˜›Û™\ÊK›X\

Ù›‹ÝJOO–Ù›‹Ýœ]X]\›š[Û‹˜ÛÛ™J
WJJNÙ›ÜŠ]Ù›‹Ý[ÙˆØš™XÝ™[šY\Ê™KšXÙTÜÙJJSÙK˜›Û™\ÖÙ›—Kœ]X]\›š[Û‹˜ÛÜJÝ
_Y[ÙH™KšXÙTÜÙO[[Ù[ÙH™K˜ÛÛ	‰Š™K˜ÛÛ™\ÜÜÙJ
K™K˜ÛÛ[[™KšXÙTÜÙO[[
NÛ]ÝXYK\Ù\‘]KœÝÛÜ™ÚÝ	‰ŠÝš\ÚX›OH]K™\Ø\›YYÝœ›Ý][Û‹žKKKUJŠK˜]XÚÏOOH™ÝX\™ËNŒKJJÊKœÝÚ[™ß
JŒ‹ŒKÝœ›Ý][Û‹žOJKœÝÚ[™ß
J‹ŽJK˜]XÚÏOOH™ÝX\™ÕJŒKŽŒ
KK™šYÚ[™ÏOOHœ™XÚÛ\ÜÈ‰‰ŠÝœ›Ý][Û‹žKKKKJ•KÝœ›Ý][Û‹žKOSX]œÚ[ŠYJ
J‹ŒŒËYKœ›Ý][Û‹žOKŒMŠ•JKK™šYÚ[™ÏOOHÙZYÚ‰‰ŠÝœØØ[KœÙ]
KMKKŒ‹KŠKÝœ›Ý][Û‹žKKKL‹ŒJ•JÌ‹Ž
ŠKœÝÚ[™ß
KYKœ›Ý][Û‹ž
ÏKŒJ•JKK™šYÚ[™ÏOOHœÙ[[™[‰‰ŠÝœ›Ý][Û‹žKŒŠ•KÝœ›Ý][Û‹žKKŒÍKKŒŠ•JÌKÍ
ŠKœÝÚ[™ß
KÝœ›Ý][Û‹žOKLJ•JËŒJŠKœÝÚ[™ß
JJ_ZYŠ™K˜™X[J^Û]ÙOQ

KYOSÙOØ\ÊŒL‹LJK
PÊÙKž]KžÙKž‹]KžŠKLMŠKÍŒ
JNŒNÙ™K˜™X[K›X]\šX[›ÜXÚ]OJŒŠËŒJ”]
™JŒÊJJ”YK™Kœš[™ËœØØ[KœÙ]ØØ[\ŠJËŒŠ”]
™JŒÊJK™K˜™X[Kš\ÚX›OHPßZYŠ™K›X\šÉ‰ŠYKœØØ[KœÙ]
KœÚ^™KKKœÚ^™JK™K›X\šËœØØ[KœÙ]ØØ[\Š\ÊŒ‹K™š[
JJKKšÚ[™OOH˜ÛÛ™H‰‰˜YKœØØ[KœÙ]
KœÚ^™KKKœÚ^™JK™K›[™J^Û]ÙOXJKžKžŠKYOXJKž‹
KžLÏØ\Ê
Kž‹KžŒŠJJJÊK›Y
KKžŒŠKTYK˜ÛÛ™J
KœÝXŠÙJKÝZ›[™Ý

NØYKœ›Ý][Û‹œÙ]

KYKœØØ[KœÙ]
KKJK™K›[™KœÜÚ][Û‹˜ÛÜJ
K›][\TØØ[\ŠJK™K›[™KœØØ[KœÙ]
KœÚ^™_KÝKœÚ^™_JK™K›[™Kœ]X]\›š[Û‹œÙ]œ›ÛU[š]™XÝÜœÊJK
K››Ü›X[^™J
J_[]	OY™K›[Ýš[™ÎÚYŠ	J^Û]ÙOXYK\Ù\‘]NÊ™KØ\›š[™ÈOOUOŒOŒ	‰™™KØ\›‘›ÜˆOO]K˜]XÚÊI‰Š™KØ\›š[™ÏUOŒ™KØ\›‘›Ü]K˜]XÚË™KØ\›Š™KØ\›š[™ËK˜]XÚÊJKÙK™˜[œÏÉK™›Ü‘XXÚ

YK
OO”YKœ›Ý][Û‹žKŒJ”]
™JŒKŒZ
‹
JNKšÚ[™OOH™[™\ØZ[ÉK™›Ü‘XXÚ

YK
OOžÔYK\Ù\‘]Kœ™]˜XÝÔYKœØØ[KžOLKKŽMJŠKœÚ[
N”YKœ›Ý][Û‹žKŒÊ’J”]
YJJÚ
_JNKšÚ[™OOHœÚÚ\\ˆÉK™›Ü‘XXÚ

YK
OOžÛ]ÝRYJŒL
Ú
ž›Ê‹NÔYKœ›Ý][Û‹žKÊ”]
Ý
J’KYKœÜÚ][Û‹žOL‹ŒMŠËŒMÊ˜\ÊÊÝ
JJ’_JN“ÙK˜ÛÚ[ÉK™›Ü‘XXÚ

YK
OOžÔYKœÜÚ][Û‹žKMJ”]
YJKZ
‹ŽJJŠŒÊÒJKYKœÜÚ][Û‹žOKŠÊOOLÕJŒKŽšOOLOÕJŒNŒ
_JN™™K›Ëš[\ÉK™›Ü‘XXÚ

YK
OOžÚ	K›[™ÝLOÔYKœÜÚ][Û‹žOJ™K›Ë˜šYÏÌK‹ÊJŠK
”]
YJŒ‹Z
ŒKŒJKLKŒŠNŠYKœÜÚ][Û‹žOKLJÌKŒŠ”]
YJŒKŠJÕJŒËYKœ›Ý][Û‹žUJ‹J_JN™™K›Ë˜\›\ÏÉK™›Ü‘XXÚ

YK
OOžÔYKœ›Ý][Û‹žKŒJ”]
YJŒKJÚ
JÕJ‹ŒËYKœ›Ý][Û‹žKŒJ“ÊYJŒKŒÊÚ
ŒŠ_JN“ÙKœÜ[ÉK™›Ü‘XXÚ

YK
OOžÔYKœ›Ý][Û‹žK\™JŠJËJš
_JN™™K›ËÚ[™ÜÏÉK™›Ü‘XXÚ

YK
OOžÔYKœ›Ý][Û‹žJ	LÌN‹LJJŠKœÙ]YËŽN‹ŒŠËJŠKUJJ”]
YJŠ™K›ËÚ[™ÜÏŒ‹OÍÎŒLÊJJÕJ‹ŽJ_JN™™K›Ë™ÛÛ[OÉK™›Ü‘XXÚ

YK
OOžÛ]ÝZ	LOOL›ZÌN‹LNÔYKœ›Ý][Û‹žZÝËUJŠOOLK˜]XÚÏOOHœÛ[HÌ‹N‹JJÒJ‹Š”]
YJŠJ™›Ž’J‹Ê”]
YJŠJ‹Y›ŸJN™™K›ËÚ[OÉK™›Ü‘XXÚ
YOOžÔYKœ›Ý][Û‹žKŒÊ”]
YJŒK
_JN™™K›Ë™ÚÜÝÉK™›Ü‘XXÚ

YK
OOžÔYKœ›Ý][Û‹žZËKŒÍKUJŒKJËŒŠ”]
YJŒŠÚ
N‹ŒÊ”]
YJŒ‹ŠÚ
_JN™™K›Ë˜™[ÉK™›Ü‘XXÚ

YK
OOžÔYKœ›Ý][Û‹žKŒÊ”]
YJŒŠÚ
_JN‰K™›Ü‘XXÚ

YK
OOžÔYKœ›Ý][Û‹žRJ‹ÍJ”]
YJŽJÚ
ž›ÊŠ	LÌN‹JJÊIK›[™ÝÌÞ›ÎŒ
JKJ™K›Ë˜Û]ÜÉ‰šIK›[™ÝLÕJ‹ŽNŒ
_J_ZYŠK™˜YHO[[	‰K™˜YOI‰ŠYKš\ÚX›OXYKš\ÚX›I‰K™˜YO‹ŒJK™K›Ü™\”\\ËŠ™JK™KØ]Ú[\›Š^Û]ÙOKŽLJËŒÊ”]
™JŽJÝKž
JËŒJ”]
™JŒŒJÝKžŠNÙ™KØ]Ú[\›‹™[X™\‹œØØ[KœÙ]
ÙKKŒŽ
“ÙKÙJK™KØ]Ú[\›‹š[Ë›X]\šX[›ÜXÚ]OKŒM
“Ù_Y™Kœ\œÛÛ‰‰ŠKØ]ÚÜÙ_™KÚ\ÝJI‰šPÊ™KKØ]ÚÜÙK™JK™Kœ\œÛÛ‰‰K›ÛÚÏËœ™\ÝÜÙOOOHš[H‰‰œÊ™K™KK[ÊKK™XY	‰ˆ]KØ]ÚÜÙI‰ŠYKœ›Ý][Û‹ž]LJKKK™XY
ŒÊJ_Y›ÜŠ]ÝK™W[ÙˆÊRËš\ÊJ_
Ê™JKË™[]JJJNÚYŠ
^Û]O]\[Ùˆ^OˆHÌ”^K™\ÚÜÛÛË›YÚ˜YOËŠ
_Ù˜ÛÛÜ‹œÙ]ØØ[\ŠKKŽJJ__[]LŒO[™]È›Ø]Ì\œ˜^J
ŒÊK[™]È›Ø]Ì\œ˜^J
ŒÊKV×NÙ›ÜŠ]ÙOLØÙOØÙJÊÊQVØÙJŒÊÌWOKNNNNK‹œ\Ú
ÛY™NŒŽ˜J
_JNÛ][™]ÈÙNÔ‹œÙ]]šX]JœÜÚ][Ûˆ‹™]È™JKÊJK‹œÙ]]šX]J˜ÛÛÜˆ‹™]È™J‹ÊJNÛ]Ï[™]ÈZ[\œ˜^JL

NÙ›ÜŠ]ÙOLØÙOLØÙJÊÊ^Û]™OXPÊ
ÙILÌ‹LMKJKÌMKK

ÙOJKLMKJKÌMKJNÚÖØÙJOZÖØÙJ
ÌWOZÖØÙJ
Ì—OLMKÖØÙJ
Ì×OLMJ˜\ÊLJK
K\™JJŒ‹ŠJ_[]O[™]ÈšJËÌ‹ÌŠNÒK›XYÑš[\RK›Z[‘š[\]›ËK›™YYÕ\]OHLÛ][™]È	Š‹™]ÈÜŠÜÚ^™N‹ŽMKX\’K™\^ÛÛÜœÎˆL˜[œÜ\™[ˆLÜXÚ]N‹ŽMK\Üš]NˆLK›[™[™Î–XK›[™Ü˜Î‘ØK›[™Ý™ÜË›[™Ü˜Ð[N•ÜË›[™Ý[N™ÜßJJNÓ™œ\Ý[PÝ[YHLK‹˜Y

NÛ]LLÏ[™]ÈÙNÙ[˜Ý[ÛˆJÙK™KKË™KONK™ONÙOKÊ^ÓËœÙ]
™JNÙ›ÜŠ]YOLØYOÎØYJÊÊ^Û]YOQJŠÌJIUO^–ÞYWKOSX]œ˜[™ÛJ
JžMË]]JŠŒÊÓX]œ˜[™ÛJ
J‹Ž
NÕK›Y™O\ÙJŠŠÓX]œ˜[™ÛJ
J‹ŠKK‹œÙ]
ÊJJ™]™JŠŒÊÓX]œ˜[™ÛJ
JK]
JJ™]
KVÞYJŒ×OXÙKVÞYJŒÊÌWO\™KVÞYJŒÊÌ—O\K–ÞYJŒ×OSËœ‹–ÞYJŒÊÌWOSË™Ë–ÞYJŒÊÌ—OSË˜Ÿ_[]V×NÙ[˜Ý[Ûˆ
ÙK™KKÏHˆÙXY™™™ˆ‹™OLKOLÊ^Û]™O[™]ÈYJ™]È[ÊË
˜™K‹
˜™KŒ‹K›ËÌ‹LKŒK‹ŒJKÊËÍJJNÙ™Kœ›Ý][Û‹œÙ]
^›ËÌ‹
NÛ]ÙO[™]ÈÙNÙ™KœØØ[KžOKLKÙK˜Y
™JKÙKœ›Ý][Û‹œÙ]
ŒL‹KŒJŠX]œ˜[™ÛJ
KKJK–VˆŠKÙKœÜÚ][Û‹œÙ]
ÙK
ÏÌž
ÙK™JJJÝK™JK˜Y
ÙJKœ\Ú
ÙÎœÙKN™™K‹ŒŸJ_[]O[™]È][™]ÈË^J˜Ý]\ÜÈŠKËKH˜Ý]\ÜÈ‹Ï^JÚ[œÈŠK^JÚ[œÈŠK™O^J™Ü™X]›YHŠKÙOV‹YOVÛÙKË‹™WNÙ[˜Ý[ÛˆJÙJ^ÚYŠJÏOO\‹™Ü›Ý\	‰’OOXÙJJ^ÑÏ\‹™Ü›Ý\XÙKOQË\Ù\‘]K˜›Û™\ÎÙ›ÜŠ]™HÙˆYJ\™Kš\ÚX›OHLK™Kœ™[[Ý™Qœ›ÛT\™[

NÖXÙOOOH™Ü™X]›YHÛ™N˜ÙOOOHÚ[œÈÕÎ›ÙK
OË–Èš[™
È—_ÊK˜Y
ŠKOË–Èš[™
È—I‰–‹œÜÚ][Û‹œÙ]
ŒËKŒ‹ŒJKÙOOOHÚ[œÈ‰‰Š
OË–Èš[™H—_ÊK˜Y
ŠK‹œÜÚ][Û‹œÙ]
KŒËKŒ‹ŒJJ__[]YO[™]È
ØÛÛÜŽˆˆÙ™ŽXLØÈ‹˜[œÜ\™[ˆLÜXÚ]NŒ\Üš]NˆLK›[™[™Î–[Ë›ÙÎˆL_JK™OVÈŠÈ‹‹H—K›X\
ÙOOžÛ]™O[™]ÈYJ™]È
ŒÍŒŽKKŒÍKJKYJNÜ™]\›ˆ™Kš\ÚX›OHLK™K\Ù\‘]KœÚYOXÙK™_JKYO[™]ÈYJ™]È[ŠŒ‹ŒÍŒŠKYJNÙYKš\ÚX›OHLKYKœÜÚ][Û‹œÙ]
‹ŒJNÙ[˜Ý[Ûˆ	
ÙJ^Û]™OXÙO‹ŒŽÙ›ÜŠ]HÙˆ™J\™I‰œKœ\™[OO\‹™Ü›Ý\\Ù\‘]K˜›Û™\ÏË–È™›Ü™X\›HŠÜK\Ù\‘]KœÚYWI‰Š‹™Ü›Ý\\Ù\‘]K˜›Û™\ÏË–È™›Ü™X\›HŠÜK\Ù\‘]KœÚYWOË˜Y
JKKœÜÚ][Û‹œÙ]
KMK
JKKš\ÚX›O\™NÜ™I‰™YKœ\™[OOV‰‰–‹˜Y
YJKYKš\ÚX›O\™KYK›ÜXÚ]O]LJŽÙJ‹Ž
_Y[˜Ý[ÛˆYJÙJ^Û]™OV×KO[™]È›Ø]Ì\œ˜^JL
KÏ[™]ÈÙK™O[™]È™JKÊKœÙ]\ØYÙJ
KO\ÊÙKŒÍJNÒËœÙ]]šX]JœÜÚ][Ûˆ‹™JKK™\\ÝHLÛ]™O[™]ÈYJËJNÜ™]\›ˆ™K™œ\Ý[PÝ[YHLK™Kš\ÚX›OHLK˜Y
™JKÙ[šY\Îœ™KÜÎœKÙ[Î’Ë]Ž˜™KX]KY\Ú™™__[]O^ÈŠÈŽ›YJˆÙYY™ˆŠK‹HŽ›YJˆÙŒÍŽHŠ_KÙO[[Ù[˜Ý[Ûˆ™JÙJ^Ù›ÜŠ]Ù[šY\Îœ™KÜÎœKÙ[Î’Ë]Ž˜™KX]KY\Ú™™_[ÙˆØš™XÝ˜[Y\ÊJJ^Ù›ÜŠÜ™K›[™Ý	‰˜ÙK\™VÌK[YO‹ŒLNÊ\™KœÚY

NÛ]ÙOLÙ›ÜŠ]YOLNØYO™K›[™ÝØYJÊÊ^Û]YO\™VØYKLWKO\™VØYWNÙ›ÜŠ]HÙ–ÞYK˜˜\ÙKYK\K\YK˜˜\ÙKK\K˜˜\ÙWJ\VÜÙJÊ×ORKžVÜÙJÊ×ORKžKVÜÙJÊ×ORKžŸRËœÙ]˜]Ô˜[™ÙJÙKÌÊK™K›™YYÕ\]OHL™Kš\ÚX›O\ÙOŒK›ÜXÚ]OX\Ê
ŠKJÙKJ™K˜]
LJOË[YOÏØÙJJKËŒLJJ__Y[˜Ý[Ûˆ

^Ù›ÜŠ]ÙHÙˆØš™XÝ˜[Y\ÊJJXÙK™[šY\Ë›[™ÝLY[˜Ý[Ûˆ™JÙK™J^Û]OT^K[YKÏXÙOÜ™JÈŽˆŠØÙKš[™^›[ÚYŠÙI‰˜ÙKœ\ÙO‹ŒŒ‰‰˜ÙKœ\ÙOŽJ^ÔÙHOORÉ‰

NÙ›ÜŠ]™HÙˆM
‹™Ü›Ý\™JJ^Û]OYVØ™KœÚYWK™[šY\Ë™O]K˜]
LJNÊY™_KY™K[YO‹ŒL‰‰˜™K\™\Ý[˜ÙUÊ™K\
O‹ŒÊI‰ŠKœ\Ú
Ë‹‹˜™K[YNœ_JKK›[™Ý‰‰KœÚY

J_TÙORßY[ÙHÙ_
ÙO[[
NÞ™JJ_Y[˜Ý[Ûˆ
ÙJ^ÚYŠÙOË›[™Ý
^Ý

NÙ›ÜŠ]™HÙ–ÈŠÈ‹‹H—JY›ÜŠ]HÙˆÙK™š[\ŠÏOŠËœÚY_ŠÈŠOOO\™JKœÛXÙJMŠJYVÜ™WK™[šY\Ëœ\Ú
Ë‹‹œK[YN”^K[Y_JNÞ™J^K[YJ__Y[˜Ý[Ûˆ]
ÙK™KJ^Û]ÏT^K˜Ý]\ÜÔÜÙOËŠ
K™ORÏËÙX\ÛŸ^KÙX\Û’YËŠ
_˜Ý]\ÜÈŽÚYŠJ™JK™JË™JK‹š\ÚX›OXÙK‹š\ÚX›OXÙI‰˜™OOOHÚ[œÈ‹XÙJ\™]\›ŽÛ]OX\ÊLJK™JJK™OT]
Jž›ÊNÚYŠOË–Èš[™
È—J^ÚYŠJ^Ö‹œ›Ý][Û‹œÙ]
SX]”KÌ‹KŒMJK‹œ›Ý][Û‹œÙ]
SX]”KÌ‹ŒMJNÜ™]\›ŸZYŠß^K˜Ý]\ÜÑÝX\™ËŠ
J^Ö‹œ›Ý][Û‹œÙ]

K‹œ›Ý][Û‹œÙ]

NÜ™]\›ŸZYŠ™OOOH™Ü™X]›YHŠ^Ö‹œ›Ý][Û‹œÙ]

K
Ë™JNÜ™]\›ŸZYŠ™OOOHÚ[œÈŠ^Ö‹œ›Ý][Û‹œÙ]
ÍK
K‹œ›Ý][Û‹œÙ]
ÍK
NÜ™]\›ŸV‹œ›Ý][Û‹œÙ]
OËKŒN‹ÍK
KI‰ŠVÈ\\ŠÈ—Kœ›Ý][Û‹œÙ]
LKKKJ™™KŽKL‹ŒÊKŒK–VˆŠKVÈ™›Ü™X\›JÈ—Kœ›Ý][Û‹œÙ]
KŒJŠK]JK
KK˜Ú\Ýœ›Ý][Û‹žJÏKK]KVÈš[™
È—K™Ù]ÛÜ›]X]\›š[ÛŠJKš[™\

K‹œ]X]\›š[Û‹˜ÛÜJJK›][\JËœ]X]\›š[ÛŠK›][\JKœÙ]œ›ÛQ][\Š‹œÙ]
^Kœš\ÙPÝ]ÌKŒKLŠN‹ŒÍ
ŠKKJKKŒL‹Œ
K–VˆŠJJJ_Y[ÙH‹œÜÚ][Û‹œÙ]
KŒKLKÊK‹ŽMJËŠ™™KJËŽJ™™JK‹œ›Ý][Û‹œÙ]
OËŒN‹KŒ‹OÌKKLÊN‹ŒL‹–VˆŠK™OOOHÚ[œÈ‰‰Š‹œÜÚ][Û‹œÙ]
LKŒK‹ŽMKJK‹œ›Ý][Û‹œÙ]
KŒ‹
J_Y[˜Ý[Ûˆ™JÙJ^Û]™O]LJŒK\ÊÙKSŠJNÓXÙNÙ›ÜŠ]OLÜOÜJÊÊ^Û]Ï^–ÜWNÚYŠJË›Y™OL
J^ÚYŠË›Y™KO\™KË›Y™OL
^ÑVÜJŒÊÌWOKNNNNNØÛÛ[Y_RË‹žKOLŒŠœ™KVÜJŒ×JÏRË‹ž
œ™KVÜJŒÊÌWJÏRË‹žJœ™KVÜJŒÊÌ—JÏRË‹žŠœ™__T‹˜]šX]\ËœÜÚ][Û‹›™YYÕ\]OHL‹˜]šX]\Ë˜ÛÛÜ‹›™YYÕ\]OHLÙ›ÜŠ]OV›[™ÝÜKKNÊ^Û]ÏVÜWK™OQ

NØ™I‰ŠË™ËœÜÚ][Û‹žX™KžË™ËœÜÚ][Û‹žX™KžŠKËO\™KË›K›X]\šX[›ÜXÚ]OX\ÊË
ŒËŠKËL	‰Šœ™[[Ý™JË™ÊKË›K™Ù[ÛY]žK™\ÜÜÙJ
KË›K›X]\šX[™\ÜÜÙJ
KœÜXÙJKJJ__[]Ý^ØØ]™N–ÈˆÍMN‹ˆÍ˜MÍ‹ˆÌØLÎMÈ‹ˆÙ™˜ŒÍXÈ—KZ[™N–ÈˆÍXM‹ˆÍØMYH‹ˆÌÙŒÍ™ˆ‹ˆÙ™˜Ì˜H—KÜž\–ÈˆÍMÍN˜H‹ˆÍÌÍH‹ˆÌØÌÙH‹ˆÎ˜ÍÙ™ˆ—KÛ–ÈˆÍXŒØŒŽ‹ˆÍÙLŒÌÈ‹ˆÌØÌŽYH‹ˆÙ™˜ÙŽˆ—K[\N–ÈˆÎMÍH‹ˆØŒLXÈ‹ˆÍYMŒÎ‹ˆÙ™™LH—KXÙN–ÈˆÍÙ˜Ùˆ‹ˆØÌYM™ŒÈ‹ˆÍY˜YH‹ˆÙ™˜Y™ˆ—K›ÛÝ–ÈˆÍMXLØH‹ˆÍ™ØMH‹ˆÌÌÍL˜È‹ˆØÎY™ŽH—K]˜N–ÈˆÍLÌÍ‹ˆÍ˜LÙÎ‹ˆÌ™YŒˆ‹ˆÙ™ØLØH—KXœ˜\žN–ÈˆÍ˜MLÌ‹ˆÎYŒÙ‹ˆÍLÌ˜H‹ˆÙ™™XL—K™YYŽ–ÈˆÌØ™ØÈ‹ˆÍY˜LØL‹ˆÌŽLYH‹ˆÎY™™XH—KÛXÚÎ–ÈˆÎMXÈ‹ˆØ˜˜ÌH‹ˆÍ˜ÍÌÍØÈ‹ˆÙN™ˆ—K™X[N–ÈˆÍ˜MŽÈ‹ˆÎXMÍ™‹ˆÍŒÍM˜ˆ‹ˆÙ™˜ÌH—_K™O^ØØ]™N–ÖÈ˜›Û™\È—KÈ›]\Ú›ÛÛH‹ˆÎMÙ˜Ì‹ˆÙ™™ˆ—KÈœÚ\™‹ˆÍØN˜Œ‹ˆØN˜Ù‹—KÈœÝÛ™H‹ˆÍ™ŽXN‹ˆ‹—WKZ[™N–ÖÈ˜Ø\‹ˆØÎNLØH—KÈ™ÙX\ˆ‹ˆÎØMXH‹ˆÍXMLØH‹ŽKÈ˜Ü˜]H—KÈ˜˜\œ™[‹ˆÍXMÌ—KÈœÚ\™‹ˆÙLLH‹ˆÙ™™NH‹WWKÜž\–ÖÈÛXˆ‹ˆÎ˜MÎ‹ˆ‹×KÈ™Ü˜]™H‹ˆÍXMÎ—KÈ˜›Û™\È—KÈš˜\ˆ‹ˆÍÙŽXN‹ˆÍMLŽ—KÈ›[\‹ˆÎ˜ÍÙ™ˆ‹ˆ‹ŽWKÛ–ÖÈ˜˜\œ™[‹ˆÎML˜H—KÈ˜Ü˜]H—KÈœ›ÜH‹ˆØŽXMYˆ—KÈ˜Ú\Ý—KÈ›™]—KÈ˜[˜ÚÜˆ‹ˆÍ˜MÎ‹ˆ‹×WK[\N–ÖÈœÝ]YH‹ˆÙ™™MÈ‹ˆ‹ŽWKÈš˜\ˆ‹ˆØÎNMH‹ˆÙ™™LL—KÈœÝ]YH‹ˆÎ™Î‹ˆ‹ŽKÈ˜›ÛÚÈ‹ˆØMMÌLØÈ‹ˆÙ™™MÈ—KÈœÝÛ™H‹ˆÙ™™NH‹ˆ‹×WKXÙN–ÖÈœÚ\™‹ˆØÙ™YY˜H‹ˆÎ˜ÎN‹ŽWKÈœÚ\™‹ˆØNŒ‹ˆÙ™™™™™ˆ‹—KÈ˜›Û™\È—KÈ˜›Ø]‹ˆØŽN‹ˆ‹WWK›ÛÝ–ÖÈ›]\Ú›ÛÛH‹ˆØÍ˜H‹ˆÙ™™ˆ—KÈ›]\Ú›ÛÛH‹ˆÙLLLØÈ‹ˆÙ™™ˆ‹KŒ×KÈ™›ÝÙ\ˆ‹ˆØÎY™ŽH‹ˆÙ™™LH—KÈœÙYY‹ˆØÎNLØH‹ˆÎ˜Í˜H‹KKÈ˜›Û™\È—WK]˜N–ÖÈœÚ\™‹ˆÙ™ØLØH‹ˆÙ™˜Ì˜H‹×KÈœÚ\™‹ˆÍXLØM‹ˆÙ™ŽMH‹ŽWKÈ˜›Û™\È—KÈœÝÛ™H‹ˆÙ™ŽLØH‹ˆ‹—WKXœ˜\žN–ÖÈX›H‹ˆÙ™™XL‹ˆØÎNLXH—KÈ˜›ÛÚÈ‹ˆØŒLÙH‹ˆÙ™™MÈ‹KKÈ˜›ÛÚÈ‹ˆÌÙ™È‹ˆÙ™™ˆ‹KKÈ›]\ˆ‹ˆØÍN˜ˆ‹ˆ‹KŒ—KÈ˜ÛØÚÈ‹ˆ‹ˆ‹ŽKÈ›[\‹ˆÙ™™XL‹ˆ‹×WK™YYŽ–ÖÈœÚ[‹ˆÙ™˜ŽL‹ˆÙ™™ˆ‹KKÈœÚ\™‹ˆÙ™ŽXL‹ˆÙ™˜ÌÎ‹×KÈœÚ\™‹ˆÍY™Î‹ˆØŒ™™Œ‹×KÈ˜[˜ÚÜˆ‹ˆÍM˜MÎ‹ˆ‹ŽKÈ˜Ú\Ý—KÈš˜\ˆ‹ˆÍ™˜NL‹ˆÙÎL—WKÛXÚÎ–ÖÈ˜›Ø]‹ˆÎMXÈ‹ˆ‹×KÈ˜ÛØÚÈ‹ˆ‹ˆ‹ŽWKÈ˜Ú\Ý—KÈœÚYÛˆ—KÈ˜ØYÙH‹ˆ‹ˆ‹×KÈ™Ü˜]™H‹ˆØXXŒ˜˜H—WK™X[N–ÖÈ›]\Ú›ÛÛH‹ˆÙ™ŽXÍ‹ˆÙ™™ˆ‹K—KÈ˜ÛØÚÈ‹ˆ‹ˆ‹KŒWKÈ™YÙÈ‹ˆØÌŒ™ˆ‹ˆÙ™ŽXY‹KKÈ™›ÝÙ\ˆ‹ˆÙ™™Œ‹ˆÙ™™NNH‹K—KÈ›Z\œ›Üˆ‹ˆÙ™˜ÌH‹ˆ‹ŽWW_NÙ[˜Ý[ÛˆJÙK™KKÊ^Õ™J
NÛ]Ø™KK™KÙWOXÝÜ™W_Ý˜Ø]™KYO[™]ÈYO[™]ÈÙKOJYK	JOOŠÙVÉWOË–ÒYWOÏÈˆÈŠOOOHˆÈŽÚYŠÏË›Ý][™JXžJYKË›Ý][™KË
YK	JOOˆˆÈŠÛ™]ÈÙJYJK›][\TØØ[\Š	JK™Ù]^Ýš[™Ê
JNÙ[ÙH›ÜŠ]YOKLNÒYOXÙK›[™ÝÒYJÊÊY›ÜŠ]	OKLNÉOXÙVÌK›[™ÝÉJÊÊ^Û]ÙOIJœKYORYJœNÚYŠJ	KYJJ^Û]HLNÙ›ÜŠ]›KLNÙ›ŽÙ›ŠÊÊY›ÜŠ]ÝKLN×ÝŽ×Ý
ÊÊUJ	JÙ›‹YJ×Ý
_
HL
NÚYŠZ
XÛÛ[YNÛ]ÝRÏË˜Ý]]Ø^OÌKŒNœ™OOOHšÛŸ™OOOH›Xœ˜\žHŸ™OOOH[\HÍÎŠÌ‹Šš
]
	JŒËŒJÒYJKÊJNÚYŠÏË˜Ý]]Ø^J^Ù›ÜŠ]Ù›‹Ý[Ù–ÖÌKKËLKKÌWKÌLWWJZYŠUJ	JÙ›‹YJ×Ý
J^Û]ÛSÙJÙ›ŠŠJ‹KKŒMŠKTYJ×Ý
ŠJ‹KKŒMŠK›Y›ËŒÌŽœJËŒ‹]WÝËŒÌŽœJËŒŽØYKœ\
˜›Þ‹Ë˜›Ø\™[™ÏÒËš[[ˆÌÎMŒŽˆˆÍÌÌÈ‹Û‹ÝÌ‹›‹Ý]
KË˜›Ø\™[™É‰˜YKœ\
˜›Þ‹Ë˜˜[™[ˆØŒŽXMŽ‹Û‹LKŒK›ŠËŒM‹KŽK]
ËŒMŠKYKœ\
˜›Þ‹ˆØYNMˆ‹Û‹Ý›ŠËŒKŒM‹]
ËŒJKYKœ\
˜›Þ‹ˆÎNÍ‹ÛŠÙ›Š‹ŒMË
×Ý
‹ŒMË›ËŒœKKŒKŽÝËŒœKKŒJNÙ›ÜŠ]›ˆÙ–ËLKWJXYKœ\
˜›Þ‹ˆÍLŒÌÌYˆ‹ÛŠÙ›Š‹ŒŠ×Ý
“›ŠœJ‹ŒÎM
×Ý
‹ŒŠÙ›Š“›ŠœJ‹ŒÎŒMKŒM
__Y[ÙHYKœ\
˜›Þ‹
	JÒYJILØ™NKÙKÝÌ‹YKKÝJNÚYŠ™HOOHšÛ‰‰œ™HOOH›Xœ˜\žH‰‰œ™HOOH[\H‰‰˜YKœ\
˜ÛY™ˆ‹
	JŒÊÒYJILÝN˜™KÙKÝ
‹KYKJ‹ŽÝ
‹ŽMKJ‹Ž	JÒYJK™OOOH›Xœ˜\žHŠY›ÜŠ]›LÙ›ÎÙ›ŠÊÊXYKœ\
˜›Þ‹ÈˆØŒLÙH‹ˆÌÙ™È‹ˆÙXMH‹ˆÍŽMXÈ—VÐš
	JÒYJÙ›ŠIMKÙKK
Ù›ŠŒ‹ŒKYKJŒKŒ‹KKJŒKŒŠ_Y[Ù^Û]JÝÛŠOOˆˆÈŠÛ™]ÈÙJÝ
K›][\TØØ[\ŠÛŠK™Ù]^Ýš[™Ê
KÝWÝOš
]
	JŒL‹ŽJÒYJÎŒŠ×Ý
ŒÍËÊJÍÍNJILNÚYŠÏË˜›Ø\™[™É‰˜YKœ\
˜›Þ‹Ëš[[ˆÌÍYH‹ÙKLKŒÍKYKKKËJK™OOOHšÛŠY›ÜŠ]ÝL×ÝN×Ý
ÊÊXYKœ\
˜›Þ‹
ÏË™XÚÕ[™KKŒMJËŒÍJšÝ
Ý
JKÙJÊÝLŠJœKÍKKKYKKÍKKŒMKJNÙ[ÙH›ÜŠ]ÝL×Ý×Ý
ÊÊXYKœ\
˜›Þ‹
™KKŒLŠËŒÊšÝ
Ý
JKÙJÊÝ	L‹KJJœKÌ‹KJËŒJšÝ
Ý
Í
KYJÊ
ÝŒJKKJJœKÌ‹KÌ‹KŒL‹KKÌ‹KŒLŠNØYKœ\
˜›Þ‹
™KŠKÙKKŒ‹YKKKJNÛ]›P™VÜ™W_™K˜Ø]™NÙ›ÜŠ]×ÝÛ—[Ù–ÖÌKKËLKKÌWKÌLWWJZYŠRÉ‰•J	J×ÝYJØÛŠI‰šÝ
Ý
ŒÊØÛŠÊÎJOI‰˜ÙVÒYWVÉWHOOHŠˆŠ^Û]Y›–ÓX]™›ÛÜŠÝ
Ý
ØÛŠJÌŠJ™›‹›[™Ý
WK›YŠÌKÌW_›ÚYÌ—_›ÚY
K™Ü›Ý\]ZÝ
ÝXÛŠÍJKKNÜ›‹œÜÚ][Û‹œÙ]
ÙJ×Ý
ŠØÛŠ’]
‹YJØÛŠŠ×Ý
’]
ŠK›‹œ›Ý][Û‹žOSX]˜][ŒŠWÝXÛŠJÒ]›‹œØØ[KœÙ]ØØ[\Š
Ì×_JJŠKŒŠËŠšÝ
Ý
ÌLJJJKYK˜Y
›Š___^YK˜Y
YK™š[š\Ú

JNÛ]O[[ÚYŠÏË˜›Ø\™[™Ê^Û]YO[™]ÈŠŒÌMŠNÒYKœ›Ý]V
^›ËÌŠNÛ]	O[™]È
Ý[šY›Ü›\ÎžØÛØÚÎžÝ˜[YNŒ_K™\^ÚY\Ž˜ˆ˜\žZ[™È™XÌˆØØ[Ý[šY›Ü›H›Ø]ÛØÚÎÂˆ›ÚYXZ[Š
^ÛØØ[\ÜÚ][Û‹žŽÝ™XÌÈO\ÜÚ][ÛŽÜKžJÏKŒN
œÚ[ŠKž
‹ŒŽ
ÜKžŠ‹ŒLŠØÛØÚÊŒKÊJËŒLŠ˜ÛÜÊKžŠ‹ŒÍXÛØÚÊŒKŒŠNÙÛÔÜÚ][Û\›Ú™XÝ[Û“X]š^
›[Ù[šY]ÓX]š^
™XÍ
KKŠNßXœ˜YÛY[ÚY\Ž˜ˆ˜\žZ[™È™XÌˆØØ[Ý[šY›Ü›H›Ø]ÛØÚÎÂˆ›ÚYXZ[Š
^Ù›Ø]Ï\Ú[ŠØØ[ž
‹ŒÍJÛØØ[žJ‹ŒMÊØÛØÚÊŒKJJËŒŒJœÚ[ŠØØ[ž
‹ŒÌ‹[ØØ[žJ‹ŒLŠØÛØÚÊ‹Ž
NÙ›Ø]›Ø[O\Û[ÛÝÝ\
KŒKŒŒÊNÝ™XÌÈÏ[Z^
™XÌÊŒKŒMKŒ
K™XÌÊŒLKŒÌKJKJËŒÍ
ÊNÙÛÑœ˜YÐÛÛÜ]™XÍ
Z^
Ë™XÌÊL‹ÌËÍÊK›Ø[J‹Ž
KKŠNßXJNÒO[™]ÈYJYK	JKKœÜÚ][Û‹œÙ]
Ë™^]žJËØ]\‘\‹ŒLŠKÙK›[™Ý
œJ‹JKYK˜Y
J_[]]V×NÙ›ÜŠ]YOLÒYOÙK›[™ÝÒYJÊÊY›ÜŠ]	OLÉOÙVÌK›[™ÝÉJÊÊZYŠÙVÒYWVÉWOOOHŠˆŠ^Û]ÙOYŠ›[\‹ÙJK™Ü›Ý\ÚYŠÙKœÜÚ][Û‹œÙ]
	JœKYJœJKYK˜Y
ÙJK]›[™ÝJ^Û]YO[™]ÈJÙKŒÌKŠNÔYKœÜÚ][Û‹œÙ]
	JœKK‹YJœJKYK˜Y
YJK]œ\Ú
YJ__ZYŠÊ^Ù›ÜŠ]YHÙˆË™š^\™\ß×J^Û]	OYŠYKšÚ[™YK[
K™Ü›Ý\ÉKœÜÚ][Û‹œÙ]
YKžYKžŠK	Kœ›Ý][Û‹žORYKœ›ÝYK˜Y
	J_Y›ÜŠ]YHÙˆË›[\ß×J^Û]	OYŠ›[\‹ÙJK™Ü›Ý\ÉKœÜÚ][Û‹œÙ]
YKžYKžŠKYK˜Y
	JNÛ]ÙO[™]ÈJÙKMKŒ‹KÊNÓÙKœÜÚ][Û‹œÙ]
YKž‹YKžŠKYK˜Y
ÙJK]œ\Ú
ÙJ_ZYŠRË˜›Ø\™[™Ê^Û]YO[™]ÈYJ™]È[ÊKŒMKKK
K™]È
ØÛÛÜŽŒMLÌNŒÌ‹ÚYNœÝJJNÒYKœ›Ý][Û‹žK^›ËÌ‹YKœÜÚ][Û‹œÙ]
Ë™^]žŒKË™^]žŠKYK˜Y
YJ__[]\™OOOHšÛ‰‰’ÏË˜Ý]]Ø^I‰ˆRË˜›Ø\™[™ÏÒË›ÝÐÝYOÓ^J[‹ÊN’
ÊN›[Õ	‰žYK˜Y
™Ü›Ý\
K‹˜Y
YJKÏ^ÙÎžYK[\Î™][YNœ™KØ]\Ž’K]Z[•ÛÛÜŽ›™]ÈÙJÏË˜›Ø\™[™ÏÈˆÌNÎˆŽ˜ÝÜ™WOË–Ì—_ˆÌŒŒŒŒ˜ÈŠK›][\TØØ[\ŠÏË˜›Ø\™[™ÏÌN‹ŒÍJK[\ÎœÙ__Y[˜Ý[Ûˆ™J
^ÐÉ‰ŠË™]Z[Ë™\ÜÜÙJ
K‹œ™[[Ý™JË™ÊKË™Ë˜]™\œÙJÙOOžØÙKš\ÓY\Ú	‰˜ÙK™Ù[ÛY]žK™\ÜÜÙJ
KÙOOOPÏËØ]\‰‰˜ÙK›X]\šX[™\ÜÜÙJ
_JKÏ[[
_\™]\›žÜÞ[˜Î”XÚÎ’™K\œÝ•KÛ\Ú’ÝÛÜ™˜]\›ÛŽ‰›YQXÚÎ››Y\ÎŠ
OO–Ö‹—K[\Ž“KX]™N•™KZYÚžÛÝY[Ý[ÛŽ˜ÙOOžÚXÙ_KÙ]™[ÝÊ
^Ü™]\›ˆßKÜ›Ý\›Ú[Î“Ú[™Î”_]˜\žÜÚ[Ž’ÝÛÜÎ•›‹N•Ù‹\Ý’Z[ŽšÒX^–šŸOSX]ÜÏUÙŠŒ‹^Ý™[Ú\šNˆ•[™\›HXYÜØZ[‹[Y[Žˆ‘›\ÚHYÚ]XÙH‹ÝÛ™Nˆ“][˜Ú[ˆÜ™HØ\Ý[H‹^XÛÎˆ]ØZÙ[ˆHÜÜ™HÙ‹[ˆ”Ù[™HÛÛ˜\ˆ[ÙH‹ÚØX\šNˆ”ÚYÛ˜[H›XžH‹\˜Žˆ‘[™\™Ú^™HH›Ü˜ÙHØYÙH‹™[Nˆ\ÜÙ[X›HH›Ø™H‹ÚÚ\ŽˆØ[HÝ[\ˆ›\™H‹\˜Úˆ”[ˆH›Ü™XØ\ÝŸNÙ[˜Ý[ÛˆÊ‹K
^Û]ËKKLŒÏLOJË
OOžÛ][Ë˜[Y[‰‰›œÚ]\Ë™š[™
OOKšÚ[™OOH™˜\›HŠKOYÐ’
[žY‹ž[žKY‹žŠNŒKÌÚYŠI‰ŠOO[ßOŒÍŒ
I‰Š‹œ™[[Ý™JKœ›ÛÝ
KKœ›ÛÝ˜]™\œÙJOOžÐK™Ù[ÛY]žI‰K™Ù[ÛY]žK™\ÜÜÙJ
_JKÏZO[[
KOŒÍŒ
\™]\›ˆˆŽÚ_
Ï[KLŒOT’
K˜[Y[ŠKKœ›ÛÝœÜÚ][Û‹œÙ]
ž
Ù‹ž
‹ž‹žŠKžJÙ‹žŠK‹˜Y
Kœ›ÛÝ
JKÏXÎÛ]XË\‹Ï\L	‰œ‹OYÏÜÍŽ˜ÉLNÌNÜ™]\›ˆKXÚÊKËÏÒÝ
ÙŠ›JNŒ
KOMÓÛ˜[Y[—NˆˆŸNÜ™]\›ˆK˜XÝ]˜]OJ
OOžÚI‰Š\Ê_K_Y[˜Ý[Ûˆ’
‹J^Û][™]ÈÙKÏ[™]È‹O[™]È‹[™]È‹ÜËKËO\
JK[™]ÈÙJ
K›][\TØØ[\Š‹Ž
K[™]ÈÙJˆÙ™˜˜ŠK›][\TØØ[\Š‹JKO[™]ÈÙJˆÍX™™ˆŠK›][\TØØ[\Š‹ŠKJËËOUU
OO—Ëœ\
œ›Ý[™‹ËKŠKÏJËËK‹L
OO—Ëœ\
˜›Þ‹ËK‹ŠNÙ[˜Ý[ÛˆJËËM
^Ù›ÜŠ]LÕÕ
ÊÊ^Û]OXÜÊ•ÔXÜÊŠ
ÌJKÔ×ËšJÊKQ
KÊK
KÊ‹
K
KËšJÊKQ
KÊ‹
KÊ‹Q
K
__[]OJËËPÊOO›JË
JOO–ÊÊÑJJ•›Š
K
Ê
ÑJJ’Ý

KKŒÌJKJËË
OO›JË

OO–ÊÊÕ
J•›Š
K
ÊÕ
J’Ý

WK
KÏWÏOžÛ]WË™š[š\Ú

NÜ™]\›ˆ˜Ø\ÝÚYÝÏHLK˜Y

KKJËËLJOOž×ËœÜÚ][Û‹œÙ]
Ë
KËœØØ[KœÙ]ØØ[\Š
_KNÙ›ÜŠ]ÈÙ–ËLKWJY›ÜŠ]Ù–ËLM‹NJ^Û]ÏWÊŒMÎÛËœ\
˜Þ[[™\ˆ‹KËKËÊNÙ›ÜŠ]LÑŽÑ
ÊÊ^Û]XÜÊ‘Í‹U›Š
KORÝ

NÛË˜˜\ŠËÐÊÌËŒŠ•ŒK
ÌËŒŠ‘WKÐÊÌK
•
ÌK
‘WKŒŽJKË˜˜\ŠÐÊÌK
•
ÌK
‘WKÐÊËÊ•‹Œ‹
ËÊ‘WKŒLJ_[Ëœ\
˜Þ[[™\ˆ‹ËËËŒËËËŒÊK
ËËŒ‹KŒKKŽKŒJ_\ÝÚ]Ú
J^ØØ\ÙH™[Ú\šHŽ™›ÜŠ]ÈÙ–ÌNËNKNK×J[JKÏŒNOÝN›
ÊOO–ÊÊÐÊJ•›Š
K
ÊÐÊJ’Ý

J‹ŽŒÎ
’Ý
Šž
WKŒŽ
NÐJKKNKLJKJKNLJNÙ›ÜŠ]ÏL×ÏLŽ×ÊÊÊ^Û]WÊ˜ÜËÌLŽÚK˜˜\ŠÌWKÌNJ•›Š
KLJ’Ý

KKŒJ_\
KK‹KŽ‹Ž
NÙ›ÜŠ]ÏKLŽ×ÏLŽ×ÊÊÊYÊKËŠ—Ë‹ËK‹KËKJNÜ‹œ\
˜ÛÛ™H‹K‹Œ‹‹‹ŒŠKOJËË
OOžØŠËŠ’Ý
Ê˜ÜÊKŒŠÌÊ’Ý

KL‹JËŒJ”
KËœ›Ý][Û‹žOKŒÊ’Ý
Ê˜ÜÊKŠKLËJËJ”
Kœ›Ý][Û‹žOQNØœ™XZÎØØ\ÙH›[Y[ˆŽ™›ÜŠ]ÏL×ÏMŽ×ÊÊÊ^Û]WÊ˜ÜËÌMŽÚK˜˜\ŠÌKÌL
•›Š
KL
’Ý

WKŒNJKK˜˜\ŠËÌËKÌL
•›Š
KL
’Ý

WKŒÎJ_Y›ÜŠ]ÏKMN×ÏMN×ÊÊÊ^Û]JË
OO–ÐÊŒ‹
ÐÊÊ‹ŒMK›ŠÊ‹ŒÊJŒ×NÚKšJ
Ë
K
ÊÌK
KÌKKÉLÜÎˆˆÙ™™˜ÙNHŠK
‹ÉLÙŽ™Š—ËKÊ•›ŠÊKKŒMJKÏI‰œ‹˜˜\ŠÌŠ—ËKÊ•›ŠÊKKÌŠ—ÊÌ‹KÊ•›ŠÊÌJKKŒŠ_Y›ÜŠ]ÈÙ–ËLKWJ\
K
—ËLKKŽK‹‹KŽJNÞOJËË
OOžØŠËM
ÌŒÊÊËLËKK
ÊŠŽ
KËœ›Ý][Û‹žKŒMŠ’Ý

KŠËJËŒŠ”
Kœ›Ý][Û‹žOKŒŒŠ’Ý

_NØœ™XZÎØØ\ÙHœÝÛ™HŽ™›ÜŠ]ÈÙ–ËLKWJ^Ù›ÜŠ]LÞLÞ
ÊÊ^Û]ÏKLMJÞ
ŒËMŠÊÊÌMŠJŒÌŽNÛË˜˜\ŠËÐËÊŒ—KÐËÊŒ—KŒÌJKË˜˜\ŠÐËLKÊŒ—KÐÊÌËÊŒ—KŒLÊ_[Ë˜˜\ŠKËLM‹‹ÊŒ—KÌLËÌÊŒ—KJNÙ›ÜŠ]LÞLŽÞ
ÊÊ\
ËKLMŠÌ‹Šž‹Ž
Ì‹ŒMJžÊŒ‹MÊNÛË˜˜\Š×ÊŒLËK×ÊŒLËN
×ÊŒLÍ‹KKŒJ_\
K‹ËKK
KKœ\
˜Þ[[™\ˆ‹ËK‹KKŠNÙ›ÜŠ]ÏL×ÏŽ×ÊÊÊ\‹œ\
˜ÛÛ™H‹K›ŠÊJŒËKÝ
ÊJŒËKËŠ×ÉLËKÊNÞOJËË
OOžÛ]PÊÎØŠËLMŠÍL
•ÊÍKŒÎ
•KU
ŠŠKËœ›Ý][Û‹žKŽL‹ŠL‹‹LKJËŒŒÊ”
Kœ›Ý][Û‹žOQ
‹NØœ™XZÎØØ\ÙH›^XÛÈŽ™›ÜŠ]ÏL×ÏLŽ×ÊÊÊ^Û]LM
•›ŠÊŒ‹
KÏLL
’Ý
ÊŒ‹
NÙ›ÜŠ]LÑNÑ
ÊÊ^Û]UO–Þ
•ÍKJËŒŒÊ’Ý

ŒKÊ×ÊKÊ•ÍJÒÝ

ŒKŠ×ÊWNÚK˜˜\Š

K

ÌJKŒLŠKK˜˜\Š

KÔ

VÌJÒÝ

K

VÌ—JÌKŒWKŒJ_ZK˜˜\ŠˆÙ™™LXXÈ‹ÌKÞK×KŒŽ
KK˜˜\ŠËÞ×KÞJ×ÉM×KJK
KÉLØÎ™J×ÉMË‹Œ‹KŒ‹‹ŒŠK‹œ\
˜˜[‹ŠžËŠË‹‹Š_Y›ÜŠ]ÈÙ–ËLKWJ\
ËÊŒËËJNÞOJËË
OOžØŠËŒŠËŽJ’Ý
ÙŠÊJKŠŠÐÊŒMËJËŒÊ”
Kœ›Ý][Û‹žOQNØœ™XZÎØØ\ÙH[Ž™›ÜŠ]ÏL×ÏÎ×ÊÊÊ^Û]WÊ˜ÜËÌÎÛË˜˜\ŠËÕ›Š
JËÝ

J×KÕ›Š
JLKÝ

JKŽJ_Y›ÜŠ]ÏL×Ï×ÊÊÊ[JËÉLÝN›
ÊOO–ÊK
ÐÊJ•›Š
J•›ŠÊ‹ŒÎJKLŠÊK
ÐÊJ’Ý

K
K
ÐÊJ•›Š
J’Ý
Ê‹ŒÎJWKŒŒÊNÜ
ËËL‹JKJËK‹LŠNÙ›ÜŠ]ÈÙ–ÚK—JPJËKM
KŠËM
NÞOJËË
OOžÙ›ÜŠ]ÕW[Ù–Ö×ËKÞWWJ^Û]JÊÊÑJILNØŠL‹ÊÌMJ‹ŒNJÐŠKœ›Ý][Û‹žOKŒÍŠ’Ý

__NØœ™XZÎØØ\ÙHœÚØX\šHŽ™›ÜŠ]ÈÙ–ËLKWJ^Ù›ÜŠ]KMNÞMNÞ
ÊÊ^Û]ÏLËŒM‹KŒÊž
žÙÊKOOKLÈˆØ™LÍÌÍÈŽˆˆÎNNX˜H‹
ŒKŽKÊ—ËKÍ‹‹L‹LŠKÊKK
ŒKŽKMK
ÊËŒÊJ—ËÌ‹ŒŒKŒMŠ_Y›ÜŠ]LÞÞ
ÊÊZKœ\
˜ÛÛ™H‹	LÙŽˆˆÙMLÌH‹LLK^ÊŒ‹KKŒŒJžKŒ‹KKŒŒJž
_\
KKLË‹ÊKÊKL‹KLË‹ŠKÊKKK‹‹‹M‹ÊNÙ›ÜŠ]ÈÙ–ËLKWJZKšJÍËKËLLKL
—×KËM‹KÊK
K‹LLKÊŒ‹ËKJNÜ
‹KKËÊKOJËË
OOžÛ]ML
ËLNØŠËŒŠÌŠ’Ý

K
KËœ›Ý][Û‹žKŒÊ’Ý

KŠ
ÌM
ÌÌÊË
ÌŠ’Ý

K‹ÏÌN‹Œ
_NØœ™XZÎØØ\ÙH˜\˜ˆŽ™›ÜŠ]ÏL×Ï×ÊÊÊ[J‹ÉLÙŽ›
ÊOO–ÊKŒÍJ×Ê‹ÊÐÊJ•›Š
KŒMŠ’Ý

ž
×ÊK
KŒÍJ×Ê‹ÊÐÊJ’Ý

WKŒLMŽ
NÐJË‹KŒÌËN
K
ËˆÌLŒY‹NKŒJNÙ›ÜŠ]ÏL×ÏŽ×ÊÊÊ^Û]WÊ˜ÜËÍŽÙÊKKLÊ•›Š
KLÊ’Ý

KË‹Ë‹ËŠKÊKLÊ•›Š
KLÊ’Ý

KKŽK‹ŒKŒÍ
_PJKLË
KŠ‹‹
KŠ‹‹Œ‹
KOJËË
OOžØŠËNKKŒÊ”
KËœ›Ý][Û‹žPÊ˜ÜËŠN
Kœ›Ý][Û‹œÙ]
ŒÌ‹
‹Š_NØœ™XZÎØØ\ÙHœ™[HŽ™›ÜŠ]ÏL×ÏN×ÊÊÊ^Û]WÊ˜ÜËÌNÙÊKK
•›Š
KŠ’Ý

ŒÊK
’Ý

K‹Ë‹
K
‹
•›Š
KÊ’Ý

ŒÊK
’Ý

KMJ_Y›ÜŠ]ÈÙ–ËLKWJY›ÜŠ]KLNÞLNÞ
ÊÊZK˜˜\ŠËÌÊ—Ë
Œ—K×ÊŽM
—K
KK˜˜\ŠK×ÊŽM
—K×ÊŽKNK
×KŒÎJNÙ›ÜŠ]ÏKM×ÏM×ÊÊÊY›ÜŠ]KLŽÞLŽÞ
ÊÊWÊ—ÊÞ
žN	‰™ÊK
ÊÞ
IMÈˆÍMÍÍÈŽ™Ê‹ŽLË
‹ŽMËKŒ
—Ê—ËŽKŽ‹ŒŠNÜ
KKKK
KOJËË
OOžØŠËL
ÐÊŠ
ŒÒ
KŒLŠÌŠÊJKŠL‹KËPÊKœ›Ý][Û‹žOQ
Œ‹Ëœ›Ý][Û‹žOKJ’Ý

_NØœ™XZÎØØ\ÙH˜ÚÚ\ˆŽ™›ÜŠ]ÏL×ÏN×ÊÊÊ[JKÉLÏÈˆÙ™ÌŒXÈŽ™‹
ÊOO–Ê
×Ê‹ÊÐÊJ•›Š
K
ÊËN
—ÊÐÊJ’Ý

JËJ’Ý
Šž
×Ê‹JKÝ

ŒŠ×Ê‹LÊJWKŒL‹ÌŠNÜ
Ë‹M‹‹Ž
NÙ›ÜŠ]ÏKM×ÏM×ÊÊÊYÊËË
—ËŽKWÊ—Ê‹ŒŽLËËŒKKŒMJ—ÊNÙ›ÜŠ]ÈÙ–ËLKWJ[JK‹
ÊOO–ÌLŠ•›Š
JÐË
’Ý

JÌŠ’Ý
Šž
×ÊJÐËŠ•›ŠŠž
×ÊWKK
NÜ
‹KKÊKOJËË
OOžØŠËNJËJ”
KËœ›Ý][Û‹žQ
‹ŒÍŠLŠ•›ŠÊ˜ÜÊKN
ÎJ’Ý
Ê˜ÜÊKÊ_NØœ™XZÎØØ\ÙH˜\˜ÚŽ™›ÜŠ]ÏL×ÏŽ×ÊÊÊ^Û]PÏO–Õ›ŠÊ•Ù‹ÌÊJÝ
Ê•Ù‹ÌÊJNÚKšJ
ÊK
ÊÌJKÌKÉLÛ™ŠKKšJ
ÊÌJK
ÊKÌNKÉLÈˆÙÎÌŽ™ŠK
‹ÉLÚKLŠ•›ŠÊ•Ù‹ÌÊKLŠ’Ý
Ê•Ù‹ÌÊKKŒÊ_Y›ÜŠ]ÏL×ÏÎ×ÊÊÊ^Û]WÊŒKŒÎÛJ‹‹
Ë
OO–ÊLÊÑ
J•›ŠÊK
LÊÑ
J’Ý
ÊJ•›Š
K
LÊÑ
J’Ý
ÊJ’Ý

WKŒMË
_PJ‹L‹
KŠ‹MK
KOJËË
OOžØŠËMÊÌŠ’Ý

KJËŒŽ
”
KËœ›Ý][Û‹žOQŠMË
Kœ›Ý][Û‹œÙ]
ŒËÊ˜ÜË
‹ŒÊ_NØœ™XZß]ÊÊNÛ]O]ÊJKÏ]ÊŠNÜ™]\›žÜ›ÛÝXÚÎŠËÊOOžJKËËÊ__]˜\žÜÚ[Ž˜XKÛÜÎ™KN“K\ÝšÚ][ŒŽ“MßOSX]’VÖÌ”š[ˆ˜[H‹œÚ[ÈZ[\ˆ‹˜ÍŒÌMXˆ‹ŒŒÌŒˆ‹š[X[ˆ—KÌK‘]˜H‹›Ü˜ÚYœ™YY\ˆ‹ŒÎMŽLH‹™LŽMˆ‹š[X[ˆ—KÍ•\›È™[›ˆ‹šÚ]H˜XÙ\ˆ‹ŒNNXNH‹ŒÍŒŒÙˆ‹œ™XXÚ—KÍKØ[H‹œX\›]™\ˆ‹ŒŽH‹ŒLLMH‹œ™YYˆ—KÎœ˜[H\›ˆ‹œÚÞHÛÝ\šY\ˆ‹ÌÌÍÎ‹™Œ˜Ù˜ˆ‹˜Ù[]\ˆ—KÌLK“™[š]™]‹˜ÛØÚÛXZÙ\ˆ‹˜™MLÌH‹ŒNÌH‹š[X[ˆ—KÌMK“[™[ˆ‹œÙYYÙY\\ˆ‹Œ˜ÍÍÍH‹MLØˆ‹™Ü›Ý™H—KÌM‹“ÜÜØH‹›[ÝØ\™[ˆ‹YLÌMYH‹˜˜XØ™ŽH‹š[X[ˆ—KÌN’[›È]Z[‹™Û\ÜØ›ÝÙ\ˆ‹ŒŒŽ˜N‹ŽŒÌMÈ‹š[X[ˆ—KÌ‘™[ˆÛ›ÝÈ‹˜Z[ÝZYH‹LŒX™ˆ‹LÌ™LH‹š[X[ˆ—KÌ‹[\ˆ‹˜ÚÚ\ˆX\Ý\ˆ‹ŒÍML‹˜Ž‹™ÚX[—KÌÌ‹“[ZH‹œš\ÛHÝ]\ˆ‹ŒÌÍ˜Xˆ‹ŽM™YXÈ‹™Ù[H—KÌÍË”\[X™\ˆ‹˜™[›Ý[™\ˆ‹˜ŽÙŒÌˆ‹˜MXŒ˜H‹™Ø\™ˆ—KÍK•™^XH‹›ÛØ[›ÈØÛÝ]‹ŽÍH‹™ŽXMŒ˜È‹š[X[ˆ—KÍM’Ù\Ý‹Ú[™™XY\ˆ‹ŒØÍXH‹ŒÌŒŒLÍˆ‹š[X[ˆ—KÍŒË‘[H‹›ØÚÈ[™Ú[™Y\ˆ‹XÍŽLH‹˜™MŒŽ‹™Ø\™ˆ—KÍ‹’\šHš[˜Ú‹™™\Ý]˜[[[Y\ˆ‹˜ŒL™MMˆ‹ŒÌNLÌÈ‹š[X[ˆ—KÍŽ“X\›È‹œÚ[Ø\™\ˆ‹ŒÌ˜Îˆ‹ŒÍMMXNH‹œ™YYˆ—KÍÌË‘[È‹˜ÛÝYÝ\™^[Üˆ‹MMÙ˜ÎH‹™LØNMÍÈ‹œ[YH—KÍÍË“[Ü™[‹œÜÜ™H˜\›Y\ˆ‹ŽLŒLÌH‹ÍÙŒÌˆ‹›[ÜÜÈ—KÎLK\Ú™\›ˆ‹š[™HÙX]™\ˆ‹ŒÍÎMŽ‹ŒÌ‹œ™XXÚ—KÎN”ÛÛ™\Ü\ˆ‹YH\ÝÜšX[ˆ‹Œ˜ÍLÍÎ‹˜ŒNXŽ‹š[X[ˆ—KÌLK–šXH‹œÜXÙHœ›ÚÙ\ˆ‹˜™LÍÍŒ‹ŒLYŒÌˆ‹œ™XXÚ—KÌLM“Üš\È‹›Z\œ›ÜˆÛZ]‹ŒÌ˜ÍÈ‹™ÙMYH‹™Ù[H—WKRVÈ’HYHÚ[ÈÚXÙKˆÛ˜ÙH[ˆXKÛ˜ÙH[ˆ[Ü›š[™ÈYÚˆ‹’ÛÝ[ˆ\™WLŒN\ÈH™\žH˜\™HÛ[˜]ÜˆÛˆ[Ý\ˆ]ˆ‹‘š\œÝÛ™H\ÝH\˜›ÜˆØ[^\ÈHÝ\ˆHÚ]HH‹’HØ[ˆX\ˆHÜ˜XÚÙYX\›™Y›Ü™HHÙYH]ˆ‹“]\œÈ›H˜\Ý\ˆÚ[ˆ[ÝHX]™HÝ]H\ÛÙÚY\Ëˆ‹•\ÈØ]Ú[œÈHZ[]H˜\ÝˆHZÙH]š[™È[YHÈÜ\™Kˆ‹H›Ü™\ÝØ[ˆš][ˆ]]HØÚÙ]Ùˆ[Ý\œËˆ‹‘Û—LŒN]œš[™ÈHÜ˜ÚˆH[ÝÈÚ[ÚÝÈ\ÈHØ^Kˆ‹–[ÝHØ[ˆ›ÝÈHÚÛHÝ[œÙ][ÈH›ÝH\™Kˆ‹‘›ÛÝÈ^H›ÛÝš[Ëˆ\ÜXÚX[HÚ\™H^HÝÜˆ‹’X\ˆ]XÚÏÈ]LŒN\ÈÝ\ˆÝÙ\Ý›ÚXÙHØ\›Z[™È\ˆ‹HÛÛÙš\ÛHÜ]ÈHYÚˆHÜ™X]Û™H]È]˜XÚËˆ‹’HÙY\Hš\œÝ™[H]™\ˆØ\Ýˆ\œšX›HÛÝ[™ˆ‹’YˆH\Ú˜[ÈÚY]Ø^\ËÝ\[›š[™Ëˆ‹ÛÝ[HÝ\ÝÈ™]ÙY[ˆH˜[›™\œËˆ]LŒN\ÈÛ[Üœ›Ý×LŒN\ÈÙX]\‹ˆ‹•HØ[˜[š\Ù\È^XÝHÛ™H[Xˆ™Y›Ü™HHYH\›œËˆ‹–[Ý\ˆ›ÛÝÝ\È\™H[ˆH™X]ZXYˆHZÙH]ˆ‹•\ÈÚ[Ý[Ú[™ÜÈH[™H^HÚ\Ý\ˆ]YÚ]ˆ‹’WLŒN]™H˜]Ûˆ\ÈÛÝY™YH[Y\Ëˆ]™Y\Ù\ÈÈÚ]Ý[ˆ‹•Hš[Û]Ø\ÈÛÈ[ˆHÛÝ\ˆH›YHÛ™\ÈÙ]˜[Y\Ëˆ‹•žH\ÈÛ›ÝˆH\™\ˆHÚ[™[ËHYÚ\ˆ]ÛËˆ‹’H›Ý[™HÚÛHZ\ÜÚ[™ÈYX\ˆ[ˆHYHX\šÜËˆ‹“Û™H[˜Ú›ÜˆØ\›]ˆÛÈ›ÜˆÛÝ\˜YÙKˆ‹’HX]™HÛ™HÛÜ›™\ˆÙˆ]™\žHZ\œ›Üˆ[œÛ\ÚYˆH]H^\Ý\žKˆ—K’[™]ÈX\
ÖÍŒ—KÌLKWKÌ‹Í—KÌÍËÌKÍM×KÍŒË—KÍ‹×KÍÍË×WJKPÏ[OžÛ]O[‹œÚ]\Ë™š[™
OšÚ[™OOHÝÛˆŠNÜ™]\›žÚY›‹šY›‹ž
ÙKžŽ›‹žJÙKžŸ_KÏ[OŠÞ›‹ž
Û‹œÜžŽ›‹žJÛ‹œÜœÚÜ™JÛ‹œÜœÚYÛŠJNÙ[˜Ý[ÛˆÊ‹KÊ^Û]O^’›X\

ÞKKËË×K
OOžÛ][ÖÞWK[ÖÓ’™Ù]
JWNÜ™]\›žË‹‹PÊ
K˜[YN“K›ÛN”ËÛØ]ˆˆÈŠ×ËZ\ŽˆˆÈŠÞÚ[™ËÝ[N‘[™N’RÑKš\•	‰žØ]Ø^NPÊ
KN™Ê
KŽ™Ê
___JK[ÖÍ×KÏ^ÚYË˜[YNˆ‘ÛÛ[ˆÜš[ÛH‹›ÛNˆ›XZ[Ú\‹œ‹žŽœ‹žJÜ‹š
ŒK‹›Ø]ˆLNÚKœ\Ú
ÊNÛ]O[™]ÈX\ÏVÜ×NÙ›ÜŠ]HÙˆJ^K˜›Ø]
KœÙ]
KšYJKKš\	‰ŠKœÙ]
Kš\˜]Ø^KšYJKËœ\Ú
JJJNÙ[˜Ý[Ûˆ
KJ^ÚYŠK˜›Ø]
^Û]SJ‹ŒÜ™]\›žÞžKž
ÍŠ™JŠKŽžKžŠÌÍŠ˜XJŠKX]Î“MÊMŠ˜XJŠKÍŠ™JŠJKØZ[[™ÎˆLÎß_[]Ï^KÏJJÞKœÝ[JŒÍÊILÍŒÚYŠKš\
^Û]Ø]Ø^N‹Nž‹Ž”ŸO^Kš\ÚYŠÏNL	‰—ÏNÏLÌ
^Û]ÏWÏNOWÉNLÎLZÏÒNŒKRNÜ™]\›žÞž‹ž
Ê‹ž^‹ž
J“Žž‹žŠÊ‹ž‹^‹žŠJ“X]Î“MÊ‹ž^‹ž‹ž‹^‹žŠJÊÏÌ“JKØZ[[™ÎˆLÎšÏÐ‹šYžKšY_WÏLN	‰ŠÏPŠ_[]LÍ
ÞKœÝ[IMÊÏJJÞKœÝ[JÊI^PÏKSX]›X^
ËMJKÊMJJ“JŒŠÞKœÝ[KLKŒJÞKœÝ[IM
‹OLMŠÞKœÝ[IMŠŒŽÜ™]\›žÞ”Ëž
Õ
™J
KŽ”ËžŠÑJ˜XJ
KX]Î“MÊU
˜XJ
KJ™J
JKY”ËšY™\Ý‘_Y[˜Ý[Ûˆ
KJ^Û]Ï[
KŠKJJNÜ™]\›ŠËœØZ[[™ÏÞK˜›Ø]È“Ù™ˆŽˆ”ØZ[[™ÈÈŽˆˆŠJÛÖÔËÏÏÔËšYK›˜[Y_[]‹KËKNÙ[˜Ý[ÛˆŠKJ^ÚYŠHOOYßO_O[JÌŒJ\™]\›ˆNÛ]ÏSK[NÚYŠÏÊ\™]\›ˆNÛ]ÏJËMÊKÌMÜ™]\›ˆKMÊŠKWÊJŠKWÊJŠJÌŠ—Ê_Y[˜Ý[ÛˆÊKKÏHLJ^Û]Ï[
KJKÞŽËX]Î‘ØZ[[™Î”OWËTÍMŽžKšÚ[™OOH™ÚX[ÌNŒLÜ™]\›ˆÉ‰ŠÏ^KOSJKÞž
ÊÌÌÎŒ
KNÊÊÕ“X]œÚYÛŠJ
_JJ•
KX]Î”ËKLÎ™J
OLÌ“K]Ú”ËŒŽNžKšÚ[™OOH™Ø\™ˆËNNžKšÚ[™OOH™ÚX[ËŒŽ‹ß_Y[˜Ý[ÛˆŠKKËË
^Ù	‰Šš\ÚX›OHLJNÛ]ËÚYŠJ^ÚYŠÏXK™Ù]
KšY
KPß\[Ùˆ^OH‰‰”^K›Û‰‰”^KšY\ÊË›˜[YJ_
[
ËŠËJJKšYOOSKšYÚ
ËQžËQžŠOŒMÌÊJ\™]\›ˆˆŸY[Ù^Û]MLŒÙ›ÜŠ]HÙˆÊ^Û][
KŠKJJNÚYŠP‹œØZ[[™ÊXÛÛ[YNÛ]ZÚ
ËP‹žËP‹žŠNÞ	‰Š^‹P‹ÏQJ_ZYŠPÊ\™]\›ˆˆŸ[]HHQœØZ[[™ÎÚYŠ
ˆOOPßOO]_HOO^
I‰Š	‰Š‹œ™[[Ý™J
K˜]™\œÙJOžÕš\ÓY\Ú	‰•™Ù[ÛY]žK™\ÜÜÙJ
_JK	‰œ˜Ú[™[–ÌK›X]\šX[™\ÜÜÙJ
JKPË˜›Ø]Û[›ŒJKLŠÐËœÝ[KÖÐËšYKËšÚ[™Ë[
KTÑ’
KË˜ÛØ]
Nœ	‰œ	‰ŠœÜÚ][Û‹œÙ]
ŒKÊK˜Y

JK‹˜Y

KPËOTO^
Kš\ÚX›OHLœ›Ý][Û‹žOQžX]ËÊœÜÚ][Û‹œÙ]
žŒÍJ˜XJKMJžJKžŠKœ›Ý][Û‹žKŒJ˜XJJŒKŒŠJN™œÜÚ][Û‹œÙ]
ž
KžSKžž‹SKžJJËŒL‹žŠK
^Û]PÏOOYÉ‰žO[I‰žOJÍÎÜ\Ù\‘]K™Ù\Ý\™K˜[YOUÌKŠËŠ˜XJJŠN‘œ™\ÝËÊËŒÊ˜XJJŒÊÐËœÝ[JNŒ\Ù\‘]KœÝšYK˜[YOTœ™\ÝÌ‹ŒÍŠ˜XJ
žJJšÚ
ŒM
˜XJžX]ÊKJžX]ÊJK\Ù\‘]K˜›[šË˜[YOSX]›X^
KSX]˜XœÊ
JÐËœÝ[JIMLKŒŒJJŒLÊK\Ù\‘]K›[Ý™OËŠK
žKœ™\ÝÌ‹ŒÍŠšÚ
ŒM
˜XJžX]ÊKJžX]ÊJJ_\™]\›ˆÚ
ËQžËQžŠO
ÌLMNŒÌŠOÐË›˜[YJÈˆÈŠÐËœ›ÛNˆˆŸ\™]\›žÛ\ÝšK\]N˜‹YY]Ë›Ý]N›Ú\™NšÙ]Ý\œ™[

^Ü™]\›ˆŸ__Y[˜Ý[Ûˆ’
‹OHˆÙXNMÈŠ^Û][™]ÈÙKÏ[™]È‹OHˆÙ™˜ÍÈ‹HˆÌNŽÈŽÙ›ÜŠ]ÈÙ–ËLKWJ^ÛËœ\
œ›Ý[™‹‹ÊK‹Œ‹ËMJKËœ\
œ›Ý[™‹KÊ‹K‹ŒÍKKMK
KË˜˜\ŠKÜÊËLKÜÊŒËËM—KÊNÙ›ÜŠ]OLØONØJÊÊ[Ëœ\
˜˜[‹ˆÍ™XH‹Ê‹K
˜KNŒÎKKJNÙ›ÜŠ]OLØOØJÊÊ^Û]ÏJ‹JOO–ÜÊŠŒÌŠÝJŠLMÊ™ŠJKŠÌN
™‹ËMÊ™ŠÍ
˜XJŠ“JJWKXKÎ[
ËŒLKXOOOLOOOMÏÚN˜OOOMÜŽ™NÛËšJÊ
KÊJKÊJK
KËšJÊJKÊ
KÊ
K
__\™]\›ˆËœ\
˜›Þ‹ˆÎXL™H‹ËKLKŽKN
KË˜˜\Š‹ÌË×KÌ‹MWKŒÎ
KËœ\
˜˜[‹K‹MKŽKŽKŽJKËšJÌ‹MWKÌŒËMKÌKLMWKJK˜Y
Ë™š[š\Ú

JKY[˜Ý[ÛˆÊ
^Û]YØÝ[Y[˜Ü™X]Q[[Y[
˜Ø[˜\ÈŠNÛ‹ÚY[‹šZYÚLLÛ]O[‹™Ù]ÛÛ^
Œ™ŠK\˜[™
LÌÊNÙK™š[Ý[OHˆÙ™™ˆ‹K™š[™XÝ
LM‹MŠNÛ]ÏJËOL
OOˆœ™ØŠŠÜÊÈ‹ŠÊËXJJÈ‹ŠÊËXJ‹ÍJJÈŠHŽÙ[˜Ý[ÛˆJËKËHLJ^ÙKœØ]™J
KK˜[œÛ]JËJKKœ›Ý]JÊNÛ]OJ

KKJJš
‹ÎÙK˜™YÚ[”]

KK›[Ý™UÊ
KK˜™^šY\Ý\™UÊZ
‹ÌË[
‹ŒÍ‹Z
ŠËŽ‹ŒÍŠK[
‹Ž‹K[
KK˜™^šY\Ý\™UÊ
‹MË[
‹ŽË
‹Œ‹[
‹ŒÍ‹
KK™š[Ý[O[ÊLÊKK™š[

KK˜™YÚ[”]

KK›[Ý™UÊ
KKœ]XY˜]XÐÝ\™UÊJ‹ŒÌ‹[
‹LKK[
KK˜™^šY\Ý\™UÊ
‹MË[
‹ŽË
‹Œ‹[
‹ŒÍ‹
KK™š[Ý[O[Ê
ÌŒ‹ÍNŒ
KK™š[

KKœ™\ÝÜ™J
_Y[˜Ý[ÛˆŠËKË
^ÙKœÝ›ÚÙTÝ[O[ÊÎM
KK›[™UÚYZK˜™YÚ[”]

KK›[Ý™UÊËJKK›[™UÊË
KKœÝ›ÚÙJ
_Y›ÜŠ]ÏLÜÏÜÊÊÊ^ÚYŠKœØ]™J
KK˜[œÛ]JÉLŠLL‹X]™›ÛÜŠËÌŠJLLŠKK˜™YÚ[”]

KKœ™XÝ
ËËNN
KK˜Û\

KÏOOLÊ^ÜŠM‹LL‹M‹LÊNÙ›ÜŠ]Ù–ËLKWJY›ÜŠ]LÙÎÙ
ÊÊ^Û]J
Ý

J‹
KÌÎKOLM‹MMYŠMKÏJŠÌMŠ“X]œÚ[ŠŠŒËŒM
JŠ‹ÊJŠKKŒNJ

JKOJKŒKYŠJ‹MËML
™‹]

JŒÎKO]JÙÊšÙK˜™YÚ[”]

KK›[Ý™UÊK
ÍÊKKœ]XY˜]XÐÝ\™UÊJÙÊ‹MÊš
ÛJ‹ËK
ÛJKKœ]XY˜]XÐÝ\™UÊJÙÊ‹MŠš
ÛJ‹KLM‹KN
KK™š[Ý[O[ÊLÌŠÝ

JŒLŒJKK™š[

_YKœ™\ÝÜ™J
NØÛÛ[Y_[]OV×KÏ\ÏOOL‹\ÏOOLNÚYŠÊ^Û]LM‹MLLÙ›ÜŠ]LÙLŽÙŠÊÊ^Û]OY‹ÌL‹LN
ÌLÊ“X]œÚ[ŠJJKÏM‹LÍŠ™ŽÜŠËLMÊJK\YÎÙ›ÜŠ]HÙ–ËLKWJ^Û]OLNM
ŠÊËŒŽJ

JJŠK]JŠŒ‹ŒÊKMŒŠŠŒŠËN


JKÏ\YÎÙ›ÜŠ]OLNÞOMŽÞJÊÊ^Û]O^KÍ‹Ï\
ÛJJ“KÏYË]ŠŠJ‹ŒÊÓJ“J‹ŒÍÊJÎJ“X]œÚ[ŠJŒÊÙŠNÜŠË‹ËËKSJŒÊNÛ]SX]˜][ŒŠË]Ë‹WÊNÙ›ÜŠ]ÏLÐÏLŽÐÊÊÊ^Û]]

NØKœ\Ú
ÝÊÊË]ÊJ‘ŠÊËXŠJ‘
ÊÉLÌN‹LJJŠŒ
Ý

J‹ŽM
KŒŠÌÍŠ

KJÎ


WJ_]ÏTËWß___Y[Ù^Û]VÖÌM‹LLWKÌ‹KÌËÌM×KÌŒÍWKÌŒMWKÌŒÌËŒWNÙ›ÜŠ]LNÙ›[™ÝÙ
ÊÊ\Š‹‹šÙLWK‹‹šÙKËY
NÙ›ÜŠ]LÙLÙ
ÊÊ^Û]Ù‹WOZÌJÓX]™›ÛÜŠÌŠWKJ	LÌN‹LJJŠKŒÍKŒJ™
ËŒÊŠ

KKJJKÏJLJÝ

JŽLJJŠNËŒÌŽŒJNÙÉ‰ŠJÏMŒ
NÙ›ÜŠ]OLÛOÛJÊÊ^Û]OYŠÓX]œÚ[Š
ÛJ‹ŒLŠJ™ËÍ]KSX]˜ÛÜÊ
ÛJ‹ŒLŠJ™ËÍÜŠ‹KK‹[J‹Ž
NÛ]Ï\
ÊILÌN‹LJJŠŒÍJËÌÊ

JKLÊÍLÊ

KOPJÓX]œÚ[ŠÊJ˜‹O]‹SX]˜ÛÜÊÊJ˜ŽÜŠK‹KK‹ŒÊNÙ›ÜŠ]ÏLÔÏNÔÊÊÊ^Û]ÏKŒMJÔÊ‹ŒŒNØKœ\Ú
ÐJÊKPJJ—ËŠÊK]ŠJ—ËÊÊÉLÌN‹LJJŠÏOOMËŒÎ‹LÊÝ

J‹Ž
KÌJÌJ

KŒJÌMJ

WJ_YPKO]Ÿ__XKœÛÜ


OO™ÌWKZÌWJNÙ›ÜŠ]Ú‹K[ÙˆJ^Û]ÏLLÎJÎŠ

JÌŠŠKYÍLLŠNÚYŠ	‰

ONJ^Û]OLLÊÌLŠ

NÙ›ÜŠ]OLÐONÐJÊÊZJŠÐJŒKŒMËKJ‹ŽLKÊÌML
NÙK™š[Ý[OHˆÙ™˜ÍNH‹K˜™YÚ[”]

KK˜\˜ÊË‹ŒŽJKK™š[

_Y[ÙHJ‹KÙËMN™Ê_YKœ™\ÝÜ™J
_\™]\›ˆŸY[˜Ý[Ûˆ]J‹KËKVÌKÏLKOLÏ[[HLJ^Û]ÜÚ[ŽšÛÜÎ™N™ŸOSX]O\˜[™
LÎ
ÛÊÍLJØJŒMÌÊK]OOHœØZÝ\˜HŸOOH˜Ø[™H‹Ï]OOHœ[™HŸOOHœÛ›ÝÈ‹O]OOH˜Þ\™\ÜÈ‹O]OOH›X\œÚ‹]OOHœØ]˜[›˜H‹Ï]OOH™›Ü™\ÝŸOOH˜ÛÝYÛÛÙ‹]OOHœ[HŸOOH˜Ø[˜[ŸOOH™\Ù\‹O]OOHÜ›ˆ‹OYJÈˆÍM˜ÌÎŽ˜ÈˆÎNMŒÍŽžOÈˆÍ™ŽˆˆÍNLØŒÍŠKÏJß
ÖÈˆÌLÍLÎH‹ˆÌMÍÙH‹ˆÍØ˜™ŒÍH‹ˆÙÙM—NœÖÈˆÎYŒÙŒˆ‹ˆÙXÎXÈ‹ˆÙ™˜ÎÈ‹ˆÙ™™H—NOOHœÛ›ÝÈÖÈˆÌŒÍXH‹ˆÍLŽÎMˆ‹ˆÙÙY‹ˆÙ™™˜Y™ˆ—N™ßOÖÈˆÌLÎMH‹ˆÌMÍXÍL‹ˆÌØÎLMÈ‹ˆÎMÎMŽ—NÖÈˆÍ™ÌH‹ˆÎXÍÙŒˆ‹ˆÙXXÌÎH‹ˆÙ™™MÍˆ—NOOHœÚÞHŸOOH™Ù[HÖÈˆÌÍMN‹ˆÌÍÎM‹ˆÍ˜ÎX™ˆ‹ˆØ™™™H—NOOH˜˜[X›ÛÈÖÈˆÌMMŒÍÈ‹ˆÍÍ‹ˆÎ˜™ØÈ‹ˆÙ™XÍÌH—N–ÖÈˆÌLLØMˆ‹ˆÌŒŽM‹ˆÍÌYŒÎ‹ˆØÎŒˆ—KÈˆÌLŒÙ‹ˆÌMÍÍMH‹ˆÍL˜Ž‹ˆØÙLÍ™H—KÈˆÍÌL™ŒŽH‹ˆØÌNLŒˆ‹ˆÙ™ŽXÌŽ‹ˆÙ™™È—KÈˆÌLŒØ‹ˆÌÍMÌ‹ˆÍÌXNØˆ‹ˆØÍÙˆ—KÈˆÌNLÙMLÈ‹ˆÌLMMH‹ˆÍMYÎH‹ˆØ˜ÙŽˆ—WVÛÉMWJJK›X\
JKUOOŠOSX]›Z[Š‹ŽNNKX]›X^
JJKÖÕ_K˜ÛÛ™J
K›\œ
ÖÊ_
JÌWKILJJKÏJKJOO–ÕVÌJÙ

J’VÌWJÔKVÌ—JÚ

J’KJK
OO•K›X\

KŠOO”JÊÚ—KTJJ’
NÙ[˜Ý[Ûˆ
K
^Û‹œ\Ú
–ÌJÜÊ•VÌK–ÌWJÜÊ•VÌWK–Ì—JÜÊ•VÌ—K
_Y[˜Ý[Ûˆ
KMJ^Û]O\OOžÛ]SX]š\Ý
‹‹œJ_NÜ™]\›ˆK›X\
ÏO•ËÒŠ_KJÜK‹×KÕ‹™KÙWJOO–ÒŠ›ÙKUÊ›™KÊ•‹\J›ÙKJ›™KRŠ•—NÚYŠI‰’MI‰•K›[™ÝMJ^Û]OV×KV×NÙ›ÜŠ]ÏLNÕÏK›[™ÝÕÊÊÊ^Û]UVÕËLWK™OUVÕ×KÙOUVÓX]›X^
ËLŠWKYOUVÓX]›Z[ŠK›[™ÝLKÊÌJWNÜKœ\Ú
‹‹›X\

KYJOOŠJŠJÛ™VÐYWJK[ÙVÐYWK]YVÐYWJKÌMŠJK‹œ\Ú
ÕËLWKÊ–ÕËLWJËLÊ–Õ×J_UO\K˜ÛÛ˜Ø]
ÕK˜]
LJWJKR‹˜ÛÛ˜Ø]
˜]
LJJ_[]‹ÏVÌWNÙ›ÜŠ]OLÜOK›[™ÝÜJÊÊ^Û]UVÜWKÏUVÓX]›X^
KLJWKUVÓX]›Z[ŠJÌKK›[™ÝLJWK™OTJ‹›X\

KYJOO›KUÖÐYWJJNÓX]˜XœÊ™VÌ—JO‹ŽM	‰ˆ\I‰ŠÏVÌKJNÛ]ÙOTJŠ™KÊJNÑÏTJŠÙK™JJNÛ]YOV×NÙ›ÜŠ]OLÛOÛJÊÊ^Û]YO[JŒŠ™‹Ò
ËŒÎJœK™OVÜWJŠJËŒLÊš
JŒLËŒJÜJ‹ŒÌJJKYOR‹›X\

YKJOO›YJÝ™JŠÙVÙWJ™
YJJÑÖÙWJš
YJJJK	SK˜ÛÛ™J
K›][\TØØ[\ŠŽMJËŒÍÊ™
YJËJJËŒÌŠš
MJ›JJËŒN
œKÕK›[™Ý
NÝYKœ\Ú
ÙYK	J_ZYŠŠY›ÜŠ]OLÛOÛJÊÊ^Û]YOJJÌJIRÙ›ÜŠ]™HÙ–Ö–ÛWKYVÛWKYVÐYWK–ÛWKYVÐYWK–ÐYWWJT
‹‹™J_V]Y__Y[˜Ý[ÛˆJKK‹‹ËKLÏZOÌŽŒJ^Û]R‰LŠ‹K™ORŒOÌ‹KÙNÙ›ÜŠ]YOLÝYOUÎÝYJÊÊ^Û]O]YKÕËYOTJ›JÑÊ
›JŠK[JK™OPÊK
›KYJKYOVËLKWK›X\
	OžÛ]YOVŠÊKK
J‹ŽÊš

ÊKOZŠŠËŽ
ËÊš
Š›JNŒJNÜ™]\›–ÐÊ™K
Ù‹Ì‹	
™J‹J™
YJK	
™J‹Jš
YJJK
JËŽMŠ›JËŒLÊ‰
ËŒN
š
J™ŠJKŠÊ	ŒËN’OOLËŒNNŒ
K™JÛJ‹W_JNÚYŠÙJ^Û]	[‹œ›[™ÝÌËYOV×NÙ›ÜŠ]ÙKÙK™K[Ù–ÛÙVÌKYVÌKÙVÌWKÙVÌWKYVÌKYVÌWWJT
KÙJKYKœ\Ú
™K
NÊ‹œÜ˜^\ÏÏÏV×JKœ\Ú
É[YWJ_[ÙOYY__ZYŠ
^Ù›ÜŠ]OLÕONÕJÊÊ^Û]XJÕJŒ‹MÊÌŠš
JŒLÊØJKOLÊÍ
™

JKPÊÌK
ËŒÌK
‹L‹J‹ŠKPÊÌKJNÕ
ÖÌK‹—KËŽL‹LKŒWK
NÙ›ÜŠ]ÏLÑÏÎÑÊÊÊQJÉLÚŽ–‹
Ì‹
‘ËKË‹ŒŠÌÊš
ÊÕJK‹‹Ê™
ÊÕJKŽŽ
ËNJš

ŠÑÊKÌNŒ
_\™]\›Ÿ[]VÌL‹KVÌŒKNÙ[˜Ý[ÛˆŠJ^ÚYŠJY›ÜŠ]LÖNÖ
ÊÊ^Û]V
Œ‹
ÛÊËLŠJ
KOUJŠK
ÝJ
JŒKŒJNÕ
ÖÌJŠKŽ
ÝJ
JKKÊ‹J‹ÎKJ•JKÊ‹
ËŒMËJ‹ÌËKŒÍ
•JKÊ‹
ËŒŽKKLKŒÊ•JWKÕJ‹L‹J‹NKJ‹KŒNWKJ__ZYŠŠ^Û]OVÌ‹ŽMKŒÍ—NÕ
Ð‹‹ËKŒKËKËKŽK‹ŒÌ—KÌLŽKÌK‹LËM—KWKÌKŒ‹ŽMËÍNMKŒÎKOÎN
NÙ›ÜŠ]LÖMNÖ
ÊÊ^Û]V
Œ‹OLLŽLËŠŠÌMJJŠŒŠÚ

JŒKŒÎÑJKKM‹
Ö
‹ŽM‹ÊÝJ
K

J‹‹ËŒJÝJ
JŒKŒÍKN
Ö
‹ŒËËOÍŽŒÊ_Y›ÜŠ]LÖÎÖ
ÊÊ[‹œ\
˜˜[‹ˆÎNŒÌŽH‹–ÌJÊ‹Ž
Ù

ŒŠJ‹MÊJœË–ÌWJÌMJœË–Ì—JÊŒÍŠÚ

ŒŠJ‹MÊJœËM
œËÍJœËM
œÊNÜ™]\›ŸZYŠOOH˜˜[X›ÛÈŠ^Ù›ÜŠ]OLÕONÕJÊÊ^Û]UJŒ‹PÊ‹‹ŒK
KOLMÊÚ
JÊJKPÊ‹JÌŠKVÒ
‹ŠK
‹ÍŠK—NÚYŠJY›ÜŠ]ÏLNÑÏÑÊÊÊ[‹˜˜\ŠˆÍŒLÍ‹‹‹–‹œÛXÙJËLKÊÌJKŒŠNÙ[ÙH‹˜˜\ŠˆÍŒLÍ‹‹ŒŠNÙ›ÜŠ]ÏLÑÏ
OÌL
NÑÊÊÊQJ
‹ŒJËŒÍÊ‘ËÊOÌL
JK
ÑÊŒ‹ŒËK‹Ë
ÊK‹KŒ‹Š_\™]\›ŸZYŠßJ^Û]O[OÌŽŒŽÕ
Ð‹‹ËŒKŒWKËKŒŒËMKËŒLËŒKŒ—KÌKWKÌKKKŒŽ‹NŒÌKŒWKOÎ
KŠŽLÊNÛ][OÌÍŽŽÙ›ÜŠ]LÒÒ
ÊÊ^Û]OJ
Ë
š

ŒMÊJKÖR
Œ‹
ÛÊËŒÎ
š

ŒMJKVÚ
JJJ‹ŒMK
OÌËŒÎ‹ŒJJÔJŠKJOÍŒÎËŒJJKŒKÏJOÌ‹ŽJŠŽ
ËŒŒŠš
J
JNË
JŠKKŽ
”JŠŠOÍŒJJJŠŽLJËŒLÊš

ŒMÊJKO[OÍ‹JŠKTJŠ
N‹KJ‘ÊÌ‹ŒLÊËŠš

ŽJKJOOHœÛ›ÝÈÌKŒLŽ‹ŒÍÊJËŽJ”JËŒŒŠš
ŠKÏ[OËŽŒNÚI‰’ÌÉ‰•
Ö‹Ê‹‹Ê‹LKJ‹L‹KJKÊ‹‹Ê‹ŽLKJ‹Ž
WKËŒŒÊŠKTJKŒLÊŠKTJKŒÍWKÊNÙ›ÜŠ]ˆÙ–ËLKWJQJ‹ŠÕŠ‹ŒNKÊŒKŒNKKÊŠOÌKŒLÎ‹ÍÊJÌKŠ•Ê‹NKKŒÎ‹ŠNÚYŠJY›ÜŠ]ˆÙ–ËLKWJQJÊ‹‹Ê‹ËJ‹‹KŒÎJKŠÕŠ‹KÊ‹MËJÜJ‹NÊ‹ŠËŒËŠ‹KŒÌËŠË‹Š_\™]\›Ÿ[]Ï]ÏÌOÌLÎÌMNœÌLÎŒM‹O]ÌKŒÌŽOËŽÎŒK[ÊŒKŒÍ
ØJ‹ŽM‹]ÏÌKÎŒKŒŒËVÐ‹‹Ê‹MËÊ‹ŒNJKÊ‹
ËŒ‹KŒÌ‹Ê‹ŒÍÊKÊ‹
ÌKŒKŒÊ‹LJKÊ‹
Ì‹Œ‹KÊ‹Ž
KÊ‹
Ì‹ŒÍK‹ŒKÊ‹ŽŠKÊ‹
Ì‹‹ŽÊWNÕ
‹ÌKLËKŒŽŽMÍ‹NËŒ‹ŒWK›X\
OO•J‘ŠKOÌLÎ
KŠŠNÛ]ÏNNÙ›ÜŠ]OLÕOÎÕJÊÊ^Û]UJŒ‹
Ó
Ë
š
JŽJØJKUKÓËOL‹ŒÌŠÒ
‹Q
–Ô_K–Ê_
JÌWKILJKRJŠËŽM
’
’
Ì‹LÊš
JŒËÊÓ
JKÏZÊŠËŽMÎ‹ÊËÊ’
JÌKŒŽJš
JK
Ó
KOPÊ‹KŒÍŠ™
JKŠ‹ŒM
ËZ–ÌWJJ‹ŒÌÊKPÊ‹KŒŽ
š
J
ÌJKŠ‹ŒÎK
ËZ–ÌWJJŠLJËŒLJš
J
ÌJJJKÏPÊ‹
ËŒLN
™
JÊKŠ‹ÌK
ËZ–ÌWJJ‹Î
KPÊ‹‹ËZ–ÌWJK™OQŠŠËKŒŽ
’
NÚYŠ
OÖÚ‹K‹Ë—N–Ú‹Ë—KOÖÛ™JŒKŒË™J‹Î™J‹LK™J‹ŒÌKŒWN–Û™K™J‹KŒKOÍNŒÊKI‰•O
^Û]ÙOQ
–Ì—K–Ì×KŒMÊËŒŒJ•JKYOPÊ‹
ËŒÍKË
ËŽ
™
JŒÊKLKJKOPÊÙKKŒŒK‹ŽJË
š
JŒÊKŒŠKYO]™OO‘

ÙKK™JK
KYK™JK™JNÕ
ÛÙKYJŒŽ
KYJM
KYJÎJKYWKËËŒÍKŒËŒMWKOÍNŒÊ_Y›ÜŠ]ÙOKLNÛÙOLNÛÙJÊÊ^ÚYŠI‰ˆZI‰›ÙHOOL
XÛÛ[YNÛ]YO[ÙOOOLÕŽ›ÙOÒŽ•ËOV
ÛÙJŠŽ
ËŒÍÊš
JŒJJJËŒN
š
JKYOJÙOOOLÌKMÎŒËŒÌJJËŽJ™
L
•JÛÙJK™OPÊYKKYK
ÙOOOLÌKŒŒŽ‘Ë]YVÌWJJËÍJš

ÛÙJJKYOPÊ
YK™KLŠKJÌKMËŒ‹ŒŒŠNÚYŠ
_JI‰•
ÝYKYK™WKÛ™J‹ŒÌË™J‹ŒM‹ŒL—KÊKJ^Ù›ÜŠ]ÙHÙ–ËLKWJU
ÙYKÊ™KJÔÙKKK‹ŒJWKËŒMŒ—KÊNÚI‰•ILOOL	‰›‹œ\
˜˜[‹ˆÙ™ŽNMˆ‹‹‹™KŒÍ‹ÍKŒÍŠNØÛÛ[Y_[]	KŠËŽJ’
ËŒŠ™
JJËŒLÊš
JJJÈ
Ü
‹ŒŒËYOJÌKŒŒÎÏÌKŒNNŒJJŠŽMJËŒMŠš
JŽJÛÙJJKOZOÍŽŒŽÙ›ÜŠ]ÙOLÔÙONÔÙJÊÊ^Û]™O[JÔÙJŒ‹Z
JŒKÌŠÛÙJŒ‹ŒÍŠÔÙJ‹ŽLJK™OTÙILÏOOLK[YJŠ™OÌ‹ÎŒËJJŠOÌNŒKŒÎ
K]J™OÌ‹Î‹ŽN
JÝ
ŒKŒÎNÑJOÔÙILÝ™N™YN‘
YK™K
K™K]
ŠËŒJKYJŠOÍŒÍNËŒŠKÎ
™
™JŒÊÕJKÍŠËŒŠ	
Ê™OËŒÍŒ
KÌNŒ
_ZYŠI‰ˆ]Š^Û]ÙOPÊ™KJËŽËKŽ‹KŽÊÚ

JNÕ
ÙYKÙWKËŒLNŒL—KÊKJÙKJËŽLË‹M‹ŒÍÊÚ
JKËŒ‹ŽKŒÌK	
ËKÌNŒ
_ZYŠI‰Š_OOH˜ÛÝYÛÛÙŠI‰›ÙHOOL
^Û]ÙOPOÌËŒÎŒ‹Œ‹™OPÊ™KKKKŒÍ
KPÊ™KJËŒ‹ÍKTÙJ‹ŒÊNÕ
Ý™K™KKËŒËŒÍ‹ŒWKÊNÙ›ÜŠ]™OLÚ™OŽÚ™JÊÊ^Û]Q
™K™J‹Ž
K][JÊ™KKJJŒKŽÑJ]KŒÍ‹TÙJŠLÊËŒŽJ™
JÚ™JJKKŽJš
™JKŒNK	KŒËÌNŒ
_____]˜\ˆÏ[™]ÈÙXZÓX\RÙ[˜Ý[Ûˆ

^ÚYŠ\
\™]\›ˆ™]ÈZJÊ
JNÛ]YØÝ[Y[˜Ü™X]Q[[Y[
˜Ø[˜\ÈŠNÛ‹ÚY[‹šZYÚMLLŽÛ]O[‹™Ù]ÛÛ^
Œ™ŠK\˜[™
LJNÙK™š[Ý[OHÚ]H‹K™š[™XÝ

NÙ[˜Ý[ÛˆÊ‹ËKË
^ÙKœØ]™J
KK˜[œÛ]J‹ÊKKœ›Ý]JJKK™š[Ý[OHœ™ØŠŠÚ
È‹ŠÚ
È‹ŠÚ
ÈŠH‹K˜™YÚ[”]

KK›[Ý™UÊ
KKœ]XY˜]XÐÝ\™UÊXÊ‹ŒÌ‹KXÊKKœ]XY˜]XÐÝ\™UÊ[
‹Ž‹XÊ‹
KK™š[

KK™š[Ý[OHœ™Ø˜JMKMK‹JH‹K˜™YÚ[”]

KK›[Ý™UÊ
KKœ]XY˜]XÐÝ\™UÊXÊ‹ŒÌ‹KXÊKK™š[

KKœ™\ÝÜ™J
_Y[˜Ý[ÛˆJ
^Ù›ÜŠ]LÜŽÜŠÊÊ^ÙKœØ]™J
KK˜[œÛ]JOOLOÌMŽŒ
KK˜™YÚ[”]

KKœ™XÝ
‹‹
KK˜Û\

KKœÝ›ÚÙTÝ[OHœ™ØŠÌŒLŠHŽÛ]ÏV×NÙ›ÜŠ]OLØOLÎØJÊÊ^Û]ÏJ

KKJJŒ‹ŽKMLŠÝ

JL‹LLŽ
ÓX]œÚ[ŠÊJ›LMŒSX]˜ÛÜÊÊJ›ÙK›[™UÚYL‹K˜™YÚ[”]

KK›[Ý™UÊLŽMÌ
KKœ]XY˜]XÐÝ\™UÊLŽ
ÓX]œÚ[ŠÊJ›
‹ŒËMŒ[
‹‹
KKœÝ›ÚÙJ
NÙ›ÜŠ]LÙÙŠÊÊ^Û]OKŒJÝ

J‹ŽKJ

KKJJŒÍÜËœ\Ú
ÌLŽ
ÓX]œÚ[ŠÊJ›
JÜ
“X]˜ÛÜÊÊKMKSX]˜ÛÜÊÊJ›
JÜ
“X]œÚ[ŠÊJÊ

KKJJŒM‹×J__\Ë™›Ü‘XXÚ

ØKËK
OOžÛ]NMJÓX]™›ÛÜŠML
šÜË›[™Ý
ŠMJËJ

JJNÚYŠOOLJ^Ù›ÜŠ]LÙNÙŠÊÊ[ÊKË
ÙŠŒKŒMËÊÝ

JŒ‹‹
ÌŒ
NÙK™š[Ý[OHœ™ØŠŠÙ
È‹ŠÊM
JÈ‹ŠÊM
JÈŠH‹K˜™YÚ[”]

KK˜\˜ÊKËK‹ŒŽJKK™š[

_Y[ÙHÊKË
Ê

KKJJŒ‹‹L
Ý

JŽJÝ

JŒË
_JKKœ™\ÝÜ™J
__\™]\›ˆJ
K™]ÈZJŠ_Y[˜Ý[ÛˆÍÊŠ^ÚYŠUËš\ÊŠJ^Û]O[‹˜ÛÛ™J
NÙK›Û™Y›Ü™PÛÛ\[O]OžÛ‹›Û™Y›Ü™PÛÛ\[J
K™œ˜YÛY[ÚY\]™œ˜YÛY[ÚY\‹œ™\XÙJˆÚ[˜ÛYH[Z\ÜÚ]™[X\Ùœ˜YÛY[ˆ‹Ú[˜ÛYH[Z\ÜÚ]™[X\Ùœ˜YÛY[‚ˆYŠ“X\]‹ž
Ý“X\]‹žO‹ŒJ]Ý[[Z\ÜÚ]™T˜YX[˜ÙJÏYY™\ÙPÛÛÜ‹œ™ØŠ˜
ÊÈ‹ŒHŽˆ‹ŒÌHŠJÈŽÈŠ_KK˜Ý\ÝÛT›ÙÜ˜[PØXÚRÙ^OJ
OO›‹˜Ý\ÝÛT›ÙÜ˜[PØXÚRÙ^J
JÈ‹\Ü˜^\È‹K›X\URÏÏR

KK˜[U\ÝKŒÎKËœÙ]
‹J_\™]\›ˆË™Ù]
Š_Y[˜Ý[ÛˆPÊŠ^Û]O[™]È›Ø]Ì\œ˜^JŠ›‹œ›[™ÝÌÊNÙ›ÜŠ]ÝËW[Ùˆ‹œÜ˜^\ÊYKœÙ]
_ÛËKËKÊËKKÊËKKËKÊËKWKŠ
NÜ™]\›ˆ_Y[˜Ý[ÛˆÒ

^Û]TÜ‹›[X™\ÚYŠ‹™œ˜YÛY[ÚY\‹š[˜ÛY\ÊœZ[˜[™ŠJ\™]\›ŽÛ][›‹›YÚ×Û[X™\Ü\œ×Ùœ˜YÛY[œ™\XÙJ™XÌÈ\œ˜YX[˜ÙHHÝ“
ˆ\™XÝYÚ˜ÛÛÜŽÈ‹ˆ›Ø]Z[˜[™KŒŒŠ™Ý“
ËÊœÛ[ÛÝÝ\
ŒËŒNKÝ“
JËŒŠœÛ[ÛÝÝ\
MËËÝ“
NÂˆ›Ø]š[OLK‹\Ø]\˜]JÝ
Ù[ÛY]žS›Ü›X[Ù[ÛY]žUšY]Ñ\ŠJNÂˆ™XÌÈ\œ˜YX[˜ÙOY\™XÝYÚ˜ÛÛÜŠœZ[˜[™Âˆ™Y›XÝYYÚ™\™XÝY™\ÙJÏY\™XÝYÚ˜ÛÛÜŠ™XÌÊŒL‹ŒNŒŽJJœÛ[ÛÝÝ\
ŒËŽMš[JJœÛ[ÛÝÝ\
ŒLK‹Ý“
NÂˆ
Kœ™\XÙJœ™Y›XÝYYÚ™\™XÝY™\ÙH
ÏH\œ˜YX[˜ÙH
ˆ”‘—Ó[X™\
X]\šX[™Y™\ÙPÛÛÜˆ
NÈ‹™Y›XÝYYÚ™\™XÝY™\ÙH
ÏH\œ˜YX[˜ÙH
ˆ”‘—Ó[X™\
X]\šX[™Y™\ÙPÛÛÜˆ
NÂ˜
ÑMJNÛ‹™œ˜YÛY[ÚY\[‹™œ˜YÛY[ÚY\‹œ™\XÙJˆÚ[˜ÛYHÛÛ[[Ûˆ‹Ú[˜ÛYHÛÛ[[Û‚™›Ø]\˜]U[LŽØ
Kœ™\XÙJˆÚ[˜ÛYHYÚ×Û[X™\Ü\œ×Ùœ˜YÛY[ˆ‹
Kœ™\XÙJˆÚ[˜ÛYHÜ\]YWÙœ˜YÛY[ˆ‹ˆ™XÌÈš[\™Y›XÝYYÚš[™\™XÝY™\ÙNÂˆ›Ø]˜XÚÏLK‹\Û[ÛÝÝ\
ŒŒÍ[™Ý
™Y›XÝYYÚ™\™XÝY™\ÙJKÊ[™Ý
Y™\ÙPÛÛÜ‹œ™ØŠJËŒJJNÂˆÝ]ÛÚ[™ÓYÚ
ÏYš[
™XÌÊKŒL‹KŒ‹ŒŒJJ˜˜XÚÊÝ™XÌÊŒ‹ŒKŒŒÊJ˜˜XÚÎÂˆÚ[˜ÛYHÜ\]YWÙœ˜YÛY[‚ˆ
Kœ™\XÙJˆÚ[˜ÛYHÛÛÜœÜXÙWÙœ˜YÛY[ˆ‹ˆŠKœ™\XÙJˆÚ[˜ÛYH›Ù×Ùœ˜YÛY[ˆ‹ˆÚ[˜ÛYH›Ù×Ùœ˜YÛY[‚ˆÛÑœ˜YÐÛÛÜ\Ô‘Ð•˜[œÙ™\“ÑUŠÛÑœ˜YÐÛÛÜŠNÂˆ
_]˜\ˆX˜\žZ[™È™XÌˆ]”\\ŽÂ[šY›Ü›HØ[\\Œ‘XÝ\™K“X\Â[šY›Ü›H™XÌˆ^[Â[šY›Ü›H›Ø]\ÚËšYÚÝ\‹[Ñ[˜X›Y›ÛÛQ[˜X›YÂ™›Ø]\]
™XÌˆ
^Ü™]\›ˆŒÍÊKŒLŒÌK]^\™L‘
“X\
KœŠNßB™›Ø]œšYÚ™\ÜÊ™XÌÈÊ^Ü™]\›ˆÝ
Ë™XÌÊŒ‹NKŒMJJNßB›ÚYXZ[Š
^Âˆ™XÌˆ]]”\\‹O]™XÌŠ^[žŠK]™XÌŠ‹^[žJNÂˆ›Ø]Y\]

NÂˆ™XÍÚYO]™XÍ
\]
]JK\]

ÝJK\]
]ŠK\]

ÝŠJNÂˆ™XÍY™XÛ[\

ÚYK^ŠKÛX^
‹‹ŠKKŒM‹ŒMŠNÂˆ™XÌˆXÜ›ÜÜÏYY™‹žŠÙY™‹ž]ÎÂˆ›Ø]˜YOLK‹\Û[ÛÝÝ\
L‹‹L‹ŠNÂˆ›Ø]ÚYKŒMÊËŒŽ
œÛ[ÛÝÝ\
Ì‹‹L‹‹ŠNÂˆ›Ø][™O\Û[ÛÝÝ\
ÚYÚY
ËŒKX^
XÜ›ÜÜËžXÜ›ÜÜËžJJNÂˆ›Ø]ÛÛXÝ\Û[ÛÝÝ\
ŒL‹ŒK[Z[ŠXÜ›ÜÜËžXÜ›ÜÜËžJJNÂˆ™XÍØ[\R[šÏ]^\™L‘
XÝ\™K
NÝ™XÌÈÏ\Ø[\R[šËœ™ØŽÈ˜YJ\Ø[\R[šË˜NÂˆ™XÌÈ\]^\™L‘
XÝ\™K
ÝŠKœ™Ø‹ÝÛ]^\™L‘
XÝ\™K]ŠKœ™ØŽÂˆ™XÌÈY]^\™L‘
XÝ\™K]JKœ™Ø‹šYÚ]^\™L‘
XÝ\™K
ÝJKœ™ØŽÂˆ™XÌÈZYJ\
ÙÝÛŠÛY
ÜšYÚ
J‹ŒNÂˆ›Ø]YÙO\Û[ÛÝÝ\
ŒLK‹X^
[™Ý
Y\šYÚ
K[™Ý
\YÝÛŠJJNÂˆÏ[Z^
ËZYŒÌŠ™YÙJNÂˆËÈÙY\œšYÚ^™H[™™Y›XÝYÝ[›YÚ[ˆH\Ý[˜ÙK\šÈ[šÈ™X\ˆH[œË‚ˆ›Ø]YÚXœšYÚ™\ÜÊÊNÂˆ™XÌÈYÛY[[Z^
™XÌÊŒ‹ŒŒMÊK™XÌÊŒŒLŒŒJK\ÚÊNÂˆÏ[Z^
ËYÛY[
ØÊ‹ŒŒ‹˜YJ›[™J‹ŒŠNÂˆÊLK‹Y˜YJŠÛÛXÝ
‹ŒMJ˜[Ñ[˜X›Y
ÙYÙJ‹ŒJNÂˆ™XÌÈ^™O]™XÌÊŠNÂˆYŠ›ÛÛQ[˜X›Y‹_Ý\ŒŠZ^™OKŒJŠ^\™L‘
XÝ\™K
ÌËJŠJÝŠJKœ™ØŠÝ^\™L‘
XÝ\™KLËJŠJÝŠJKœ™Ø‚ˆ
Ý^\™L‘
XÝ\™K
ÌËJŠK]ŠJKœ™ØŠÝ^\™L‘
XÝ\™KLËJŠK]ŠJKœ™ØŠNÂˆÊÏ[X^
™XÌÊŠK^™KKŽ
J‹ŒÌJ˜›ÛÛQ[˜X›YÂˆ›Ø]Z\\Û[ÛÝÝ\
MK‹Ì‹ŠJŠK‹\Û[ÛÝÝ\
N‹ÍL‹ŠJNÂˆÏ[Z^
Ë™XÌÊKÌËŽM
KZ\Š‹ŒJŠK‹[šYÚ
JNÂˆÏ[Z^
™XÌÊœšYÚ™\ÜÊÊJKËKŒJNÂˆÊÏ]™XÌÊŒM‹ŒMŒÊJŠK‹[YÚ
JÝ™XÌÊŒÍKŒL‹KŒÊJ›YÚ
›YÚÂˆÊLKŒKKŒMŠ™Ý
KKKJNÂˆYŠÝ\ŒŠ^ÂˆËÈ™\Ù\™H™]Ù[[ZÙHYÚYÚÈÚ[HX\Ú[™È\Ý[ÛÛ˜\ÝË‚ˆ›Ø]˜\“^Y\\Û[ÛÝÝ\
N‹L‹ŠNÂˆ™XÌÈ™Z[[Z^
Ë^™KŒÌJ™˜\“^Y\ŠNÂˆ™Z[[Z^
™Z[™XÌÊŒ‹ŒŽKŒMJK˜\“^Y\Š‹ŒMÊNÂˆ™Z[
Ï[X^
^™KKK™XÌÊŠJJ‹Âˆ™Z[
LKŒ‹KM
™Ý
KKKJNÂˆÏ[Z^
Ë™Z[Ý\ŠNÂˆBˆÛÑœ˜YÐÛÛÜ]™XÍ
ËKŠNÂŸXÙ[˜Ý[ÛˆÐÊ‹KËK‹Ê^ÓÒ

K‹š[™›Ë˜]]Ô™\Ù]HLNÛ]O[™]ÈÊKK\ÊKÏ[™]ÈJKKÙ\^\™N˜_JK[™]Èœ‹[™]ÈXK[™]ÈYK[™]È
Ý[šY›Ü›\ÎžÜXÝ\™NžÝ˜[YN˜Ë^\™_K“X\žÝ˜[YN˜_K^[žÝ˜[YN™K\ÚÎ›ËšYÚšKÝ\Žœ‹[Ñ[˜X›YœË˜[Ë›ÛÛQ[˜X›YœË˜›ÛÛ_K™\^ÚY\Žˆ˜\žZ[™È™XÌˆ]”\\ŽÝ›ÚYXZ[Š
^Ý]”\\]]ŽÙÛÔÜÚ][Û]™XÍ
ÜÚ][Û‹žK‹KŠNßH‹œ˜YÛY[ÚY\Ž–\Üš]NˆLK\\ÝˆL_JKO[™]ÈYJ™]ÈŠ‹ŠKŠNÜ™]\›ˆK™œ\Ý[PÝ[YHLK˜Y
JK

OOžÛ]ÝÚYœZYÚ™ßO[‹™ÛQ[[Y[È\Yß

ËÚYOO\ËšZYÚOOYÊI‰ŠËœÙ]Ú^™JÊKœÙ]
KÜKÙÊJK‹š[™›Ëœ™\Ù]

K‹œÙ]™[™\•\™Ù]
ÊK‹œ™[™\ŠK
K‹œÙ]™[™\•\™Ù]
[
K‹œ™[™\Š
J__Y[˜Ý[ÛˆPÊŠ^Û]OYØÝ[Y[˜Ü™X]Q[[Y[
˜Ø[˜\ÈŠKLŒÏLMŽÙKÚY]KšZYÚ[ÎÛ]OYK™Ù]ÛÛ^
Œ™ŠKV×NÙ›ÜŠ]ÏLØÏLŽØÊÊÊ^Û]JÊËŒÍŠ›Š
JJÌL‹XÉLÏOOLÍÌŠÛŠ
JMŒNJÛŠ
JŒËMŽ
ÛŠ
JŽNÙ›ÜŠ]LÙNÙŠÊÊ^Û]O[Š
JŒ‹LKJK]JJJš
ŠJËM
›Š
JKÏLM
ÛŠ
JŒJÚ
‹ŒLŽÜ‹œ\Ú
Û
Ù
KŒLË\ÊŒKŒŒK×JNÙ›ÜŠ]OLÛOÎÛJÊÊ\‹œ\Ú
Û
Ù
JÛŠ
J™ÊŒK‹YÊ‹ŽŒLË\YÊ‹ÍÊ‹LKÊŠŒŒŠÛŠ
J‹ŒÊWJ__Y[˜Ý[ÛˆÊËŠ^ÚK™š[Ý[OYŽÙ›ÜŠ]HÙ–Ì]JXÊÝJÚÊÝKZ
K˜™YÚ[”]

KK™[\ÙJÊÝKKŒKX]”JŒŠKK™š[

J_Y›ÜŠ]ØË[ÙˆŠ\ÊÊÌKL‹
ÌK
ÌKˆÙ™™™ŒŠNÙ›ÜŠ]ØË[ÙˆŠ\ÊËˆÙ™ŒŠNÙ›ÜŠ]ØË[ÙˆŠ\ÊËM
Í‹
‹ŽM‹
‹ŽLKˆÙŒŠNÙ›ÜŠ]ØË[ÙˆŠ\ÊËN
ÌMK
‹ŽM
‹Ž‹ˆÎXŒŠNÙ›ÜŠ]ØË[ÙˆŠ\ÊËNK
ÌŒK
‹Ž
‹ŽËˆÍŠNÙ›ÜŠ]ÏLØÏMÌØÊÊÊ\ÊŠ
JMÎJÛŠ
JŒ
ÛŠ
JÌKJÛŠ
JŠ
O‹MOÈˆÎLŽˆˆÌÌŒŠNÛ]O[™]ÈZJJNÜ™]\›ˆKÜ˜\Ï]\‹Ý˜[YN˜__Y[˜Ý[ÛˆÊÝØ]Ú›‹›ØÝ\Î™KÚ[™Ü˜Z[Ž›Ë›[šÔ›ØYšKYÚ[™ÎœŸJ^Û]Ï\Ë˜ÛÛ\[YÙ^Nˆˆ‹OYOžÜÉ‰Š‹[šY›Ü›\Ë›X]\‘žO\‹œ›ÝYÚ™\ÜË‹[šY›Ü›\Ë›X]\•Ù]\‹Ù]™\ÜË‹[šY›Ü›\Ë›X]\”˜Z[\‹œ˜Z[‹‹[šY›Ü›\Ë›X]\‘]Z[\‹™]Z[
_NÜ™]\›žØZ[ŠHLJOOOOžÝK[šY›Ü›\Ë™ÝX\™[‹K[šY›Ü›\Ë™›ØÝ\ÏYKK[šY›Ü›\Ë˜œ\ÚX\[ËK[šY›Ü›\Ë˜ÛØÚÏ]
JKJJKK™\^ÚY\X]šX]H›Ø]X]È˜\žZ[™È›Ø]ÝY™ŽÈ˜\žZ[™È™XÌÈÝ\™˜XÙKÝÛŽÂ˜
ÝK™\^ÚY\‹œ™\XÙJˆÚ[˜ÛYH™YÚ[—Ý™\^ˆ‹Ú[˜ÛYH™YÚ[—Ý™\^‚ˆÝ\™˜XÙOJ[Ù[X]š^
™XÍ
ÜÚ][Û‹KŠJKž^ŽÛÝÛ\ÜÚ][ÛŽÜÝY™[X]Ø
KK™œ˜YÛY[ÚY\\ÊÈ˜ÛÛœÝ›ÛÛÓÓQHŠÙŠØÂ˜
ÑÌ
Ø[šY›Ü›HØ[\\Œ‘œ\ÚX\È[šY›Ü›H›Ø]ÛØÚÎÈ[šY›Ü›H™XÌÈÝX\™›ØÝ\ÎÈ˜\žZ[™È›Ø]ÝY™ŽÈ˜\žZ[™È™XÌÈÝ\™˜XÙKÝÛŽÂ˜
ÝK™œ˜YÛY[ÚY\‹œ™\XÙJˆÚ[˜ÛYHÛÛÜ—Ùœ˜YÛY[ˆ‹ˆÚ[˜ÛYHÛÛÜ—Ùœ˜YÛY[‚ˆ™XÌÈ˜^OY›ØÝ\ËXØ[Y\˜TÜÚ][ÛŽÂˆ›Ø]YÝ
Ý\™˜XÙKXØ[Y\˜TÜÚ][Û‹˜^JKÛX^
ŒKÝ
˜^K˜^JJNÂˆ›Ø]YÙOY\Ý[˜ÙJÝ\™˜XÙKØ[Y\˜TÜÚ][ÛŠÜ˜^J
NÂˆYŠTÓÓQ	‰ˆKˆ	‰ˆYÙOËH	‰ˆœ˜XÝ
Ý
›ÛÜŠÛÑœ˜YÐÛÛÜ™žJK™XÌŠËŒÌJJJOœÛ[ÛÝÝ\
‹‹ËKYÙJJY\ØØ\™Âˆ™XÌÈYÛY[YY™\ÙPÛÛÜ‹œ™ØŽÂˆËÈ^HXXÚ˜XÙ]	ÜÈÝÈ[Û™È]ÈÝÛˆ]™[[™ÛÜK‚ˆ™XÌÈ[›Ü›X[^™JÜ›ÜÜÊ™
ÝÛŠK™JÝÛŠJJNÚYŠÝ
‹Ø[Y\˜TÜÚ][Û‹\Ý\™˜XÙJOŠSKSŽÂˆ™XÌÈOXXœÊ‹žJO‹ŽMÏÝ™XÌÊK‹‹ŠN››Ü›X[^™J™XÌÊ‹ž‹‹S‹ž
JKXÜ›ÜÜÊ‹JNÂˆ™XÌˆO]™XÌŠÝ
ÝÛ‹JKÝ
ÝÛ‹ŠJNÂˆ›Ø]Ú[™Y›ÛÜŠÝY™ŠËJNÂˆ›Ø]Ú[™O[X^
X^
YÛY[œ‹YÛY[™ÊKYÛY[˜ŠNÂˆYŠÚ[™‹KI‰œÚ[™OKŒJ^Âˆ›Ø]Ú^™OZÚ[™KOÌLŽšÚ[™‹OÌŽšÚ[™ËOÌL‹ŽšÚ[™KOÍËŽŽKŽÂˆYŠÚ[™OMK‰‰˜XœÊ‹žJO‹ŽJ\O\Kž^Âˆ™XÌˆ]\KÜÚ^™NÂˆ™XÌÈÛÚÏ\ÝÓÛ™J]‹Ú[™
NÂˆËÈÙX]\Žˆ[\ÝZ[œÈ™X\ˆHÜ›Ý[™[™Ý™XZÜÈ[™\ˆHX]™\Âˆ™XÍÝZ[]^\™L‘
œ\ÚX\J™XÌŠŒŒKŒŠJK]ÚO]^\™L‘
œ\ÚX\J‹ŒLÊNÂˆ›Ø]YÙOKŽ
ËŠ™Ý
ÝZ[‹™XÍ
ŒËŒËŒ‹ŒŠJJ™Ý
]ÚK™XÍ
Ë‹ŒÊJNÂˆ™XÌÈ˜\ÙO[˜]\˜[
YÛY[Ú[™OMËËÎšÚ[™OLKËŽ‹ÊNÂˆYŠÚ[™OMËŠ^Ø˜\ÙO[Z^
˜\ÙK™XÌÊŒËŒLKŒŒŠKŒŠNÙ›Ø][Ü\\Û[ÛÝÝ\
KŒM‹K‹ÛÚË™ÊNØ˜\ÙO[Z^
˜\ÙK™XÌÊŒËŒKŒŒŠK[Ü\Š‹Ž
NßBˆYŠÚ[™OMKŠX˜\ÙO[Z^
˜\ÙK™XÌÊŒMËŒLŒŠKŒÍJNÂˆYŠÚ[™OM‹ŠX˜\ÙJKŽÂˆYŠÚ[™OMŠ^Ø˜\ÙO[Z^
˜]\˜[
YÛY[ÊKÝ
YÛY[™XÌÊŒË‹ŒJJJ™XÌÊK‹ŒŠKJJ‹ŽÚYŠÛÚË™ÏŠY\ØØ\™ßBˆ˜\ÙO[Z[Š˜\ÙK™XÌÊÍÌ‹Ž
JNÂˆY™\ÙPÛÛÜ‹œ™ØX˜\ÙJ›ÛÚÊ˜YÙNÂˆÚY™YˆTUWÓPUT‚ˆËÈÜš^›Û[XÚÜÈ[™›ÛÙˆ˜XÙ\ÈÛ[Ü™H˜Z[ˆ[ˆ™\XØ[Ø[Ë‚ˆËÈÜ˜Z[‹ÜÝZ[ˆ\™HS‘PQHØ[\YÛÈÛ‰ÝYH›ÝYÚ™\ÜÈ^\™K‚ˆ›Ø]ÛØ][™Ï[X]\”˜Z[Š›Z^
ŒÌK‹Û[ÛÝÝ\
Œ‹ŽKXœÊ‹žJJJJŠŒ
Ë
œÝZ[‹œŠNÂˆX]\”Ù]
Ú[™Û[\
Ý
ÛÚË™XÌÊŒË‹ŒJJKLK‹LK‹KŠKÛØ][™ÊNÂˆY™\ÙPÛÛÜ‹œ™ØŠLK‹KŒŒ
˜ÛØ][™Ê›X]\•Ù]ÂˆÙ[™Y‚ˆÝÐ[\JJ˜[\
]‹Ú[™
Kž
ÕŠ˜[\
]‹Ú[™
KžJJŠÚ[™OLKËNšÚ[™OMKËÎŒKŠNÂˆBˆYŠYÛY[˜‹	‰œYÛY[™Ï‹ŒÎI‰œYÛY[˜œYÛY[œŠŒKJ^Âˆ›Ø][™O\Ú[ŠÝ\™˜XÙKžJ‹ÍŠØÛØÚÊËŠÜÚ[ŠÝ\™˜XÙKž
Œ‹ŒJJŒËŠNÂˆY™\ÙPÛÛÜ‹œ™ØŠÏKŒMŠœÛ[ÛÝÝ\
ŽK‹[™JNÂˆBˆYŠÚ[™OŒKŒ
]Ý[[Z\ÜÚ]™T˜YX[˜ÙJÏ\YÛY[
ŠMJËŒN
œÚ[ŠÛØÚÊŒKŠÜÝ\™˜XÙKž
JNÂˆYŠYÛY[œ‹Ž‰‰œYÛY[™Ï‹ŒŒÉ‰œYÛY[™ÏÍ	‰œYÛY[˜ŒMJ]Ý[[Z\ÜÚ]™T˜YX[˜ÙJÏ\YÛY[
‹NÂˆYŠXœÊÝX\™žK\Ý\™˜XÙKžJOKŒÊ^Âˆ™XÌˆØ\JÝ\™˜XÙKž‹YÝX\™žŠJ™XÌŠŒŽLÊNÂˆY™\ÙPÛÛÜ‹œ™ØŠLK‹KÍÊŠK‹\Û[ÛÝÝ\
ŒKKÝ
Ø\Ø\
JJNÂˆBˆ
Kœ™\XÙJˆÚ[˜ÛYH›Ü›X[Ùœ˜YÛY[ÛX\Ïˆ‹››Ü›X[[›Ü›X[^™J›Ü›X[
ÛX]ÊšY]ÓX]š^
JœÝÐ[\
NÈŠ_KÛY™œÎ™OžÞ
ŠKJŠK‹[šY›Ü›\Ë™Ü˜Z[[Ë‹™\^ÚY\X˜\žZ[™È™XÌÈÝÛŽÂ˜
Ù‹™\^ÚY\‹œ™\XÙJˆÚ[˜ÛYH™YÚ[—Ý™\^ˆ‹Ú[˜ÛYH™YÚ[—Ý™\^‚ˆÝÛ\ÜÚ][ÛŽØ
K‹™œ˜YÛY[ÚY\\ÊÑÌ
Ø[šY›Ü›HØ[\\Œ‘Ü˜Z[ŽÈ˜\žZ[™È™XÌÈÝÛŽÂ˜
Ù‹™œ˜YÛY[ÚY\‹œ™\XÙJˆÚ[˜ÛYHÛÛÜ—Ùœ˜YÛY[ˆ‹ˆÚ[˜ÛYHÛÛÜ—Ùœ˜YÛY[‚ˆ™XÌÈ[›Ü›X[^™JÜ›ÜÜÊ™
ÝÛŠK™JÝÛŠJJNÂˆ™XÌÈÏ\ÝÊXœÊŠK™XÌÊŠJNÝËÏ]Ëž
ÝËžJÝËžŽÂˆ™XÌˆO[ÝÛ‹žžKÍ‹‹[ÝÛ‹ž‹Í‹‹Ï[ÝÛ‹žKÍ‹ŽÂˆ™XÌÈÛÚÏ\ÝÊK‹ŠJËž
ÜÝÊ‹‹ŠJËžJÜÝÊË‹ŠJËžŽÂˆ™XÍœ›ØY]^\™L‘
Ü˜Z[‹™XÌŠÝÛ‹ž
ÛÝÛ‹žŠ‹‹ÝÛ‹žJJ‹ŒÍJNÂˆ›Ø][ÜÜÏ\Û[ÛÝÝ\
KŽXœÊ‹žJJJœÛ[ÛÝÝ\
Œ‹œ›ØYœŠNÂˆ™XÌÈ˜\ÙO[Z^
˜]\˜[
Y™\ÙPÛÛÜ‹œ™Ø‹JK™XÌÊŒKŒŒÍKŒŒJKŒÍJNÂˆ˜\ÙO[Z^
˜\ÙK™XÌÊŒLŒMKŒJK[ÜÜÊ‹ÊNÂˆY™\ÙPÛÛÜ‹œ™ØX˜\ÙJ›ÛÚÊŠÌŠËMJ˜œ›ØY™ÊNÂˆÚY™YˆTUWÓPUT‚ˆ›Ø]ÛØ][™Ï[X]\”˜Z[ŠŠŒÍJË
˜XœÊ‹žJJJŠK‹[[ÜÜÊ‹JNÂˆX]\”Ù]
‹‹œ›ØY™ÊŒ‹‹LK‹ÛØ][™ÊNÂˆY™\ÙPÛÛÜ‹œ™ØŠLK‹KŒN
˜ÛØ][™Ê›X]\•Ù]ÂˆÙ[™Y‚ˆÝÐ[\]™XÌÊ‹[\
K‹ŠKžK[\
K‹ŠKž
JËž
Ý™XÌÊ[\
‹‹ŠKž‹[\
‹‹ŠKžJJËžJÝ™XÌÊ[\
Ë‹ŠKŠJËžŽÂˆ
Kœ™\XÙJˆÚ[˜ÛYH›Ü›X[Ùœ˜YÛY[ÛX\Ïˆ‹››Ü›X[[›Ü›X[^™J›Ü›X[
ÛX]ÊšY]ÓX]š^
JœÝÐ[\
ŒKŒŠNÈŠ_K[™™[˜Ý[ÛŠŠ^Þ
ŠKJŠK‹[šY›Ü›\Ë™Ü˜Z[[Ë‹[šY›Ü›\Ëœ›Ý]\Ï^Ý˜[YN\Ë\Ù\‘]Kœ›Ý]\ß_K‹[šY›Ü›\Ë˜Ù[^Ý˜[YN\Ë\Ù\‘]K˜Ù[™]ÈY_K‹[šY›Ü›\Ë˜ÛØÚÏ]‹™\^ÚY\X˜\žZ[™È™XÌÈØØ[ÜËYNÈ˜\žZ[™È™XÌˆÚÜ™NÂ˜
Ù‹™\^ÚY\‹œ™\XÙJˆÚ[˜ÛYH™YÚ[—Ý™\^ˆ‹Ú[˜ÛYH™YÚ[—Ý™\^‚ˆØØ[ÜÏ\ÜÚ][ÛŽÈYO[›Ü›X[ÈÚÜ™O]]ŽØ
K‹™œ˜YÛY[ÚY\\ÊÑÌ
Ø[šY›Ü›HØ[\\Œ‘Ü˜Z[‹›Ý]\ÎÈ[šY›Ü›H™XÌˆÙ[È[šY›Ü›H›Ø]ÛØÚÎÈ˜\žZ[™È™XÌÈØØ[ÜËYNÈ˜\žZ[™È™XÌˆÚÜ™NÂ˜
Ù‹™œ˜YÛY[ÚY\‹œ™\XÙJˆÚ[˜ÛYHÛÛÜ—Ùœ˜YÛY[ˆ‹ˆÚ[˜ÛYHÛÛÜ—Ùœ˜YÛY[‚ˆ›Ø]Û[X]OY›ÛÜŠÚÜ™KžKÎŠËŒJK]™O\ÚÜ™KžKNŠ˜Û[X]KXÞO\Ý\
KÛ[X]JJœÝ\
Û[X]KKJK\šY\Ý\
KKÛ[X]JNÂˆ™XÌˆ[ØØ[ÜËžŽÝ™XÌÈ[›Ü›X[^™JYJNÂˆ™XÍÛÚ[X\]^\™L‘
Ü˜Z[‹
‹ŒÎJKÜš]]^\™L‘
Ü˜Z[‹
‹ŒŒJNÂˆ›Ø]Z^\YÝ
ÛÚ[X\™XÍ
ŒËŒ‹ŒJJJËŒÍJŠÜš]œ‹KJNÂˆ›Ø]Ü™Y[\Û[ÛÝÝ\
KŒ‹ŒKÛÛÜ‹™Ë]ÛÛÜ‹œŠJœÛ[ÛÝÝ\
KŒL‹ŒKÛÛÜ‹™Ë]ÛÛÜ‹˜ŠNÂˆ›Ø]™XXÚLK‹\Û[ÛÝÝ\
‹‹‹ÚÜ™Kž
ÌMŠŠÛÚ[X\™ËKJJNÂˆ›Ø]ÛY™LK‹\Û[ÛÝÝ\
L‹Ì‹X^
XœÊ‹žJKXœÊ›Ü›X[^™JÜ›ÜÜÊ™
ØØ[ÜÊK™JØØ[ÜÊJJKžJJJËŒLŠŠÜš]™ËKJJNÂˆ™XÌÈÛ™O[˜]\˜[
ÛÛÜ‹œ™Ø‹ŒŠNÂˆ›Ø]X[\Û[ÛÝÝ\
ŒŒM‹ÛÛÜ‹˜‹]ÛÛÜ‹œŠJŠK‹\Û[ÛÝÝ\
‹Œ‹Ý
ÛÛÜ‹œ™Ø‹™XÌÊŒË‹ŒJJJJNÂˆX[
\Û[ÛÝÝ\
ŽŽ‹ÛÛÜ‹™ËÛX^
ÛÛÜ‹˜‹ŒJJNÂˆX[
LK‹[X^
XÞK\šY
NÙÜ™Y[ŠLK‹ZXÞNÂˆÛ™O[Z^
Û™KÛ™K™Ê™XÌÊŽL‹ŽMKŒ
KX[
‹ÍJNÙÜ™Y[[X^
Ü™Y[‹X[
‹Ž
NÂˆÛ™O[Z^
Û™K™XÌÊÝ
Û™K™XÌÊŒËKŒJJJJ™XÌÊŽLËK‹KŒJKÊœÛ[ÛÝÝ\
ŒL‹ÛÛÜ‹˜‹]ÛÛÜ‹™ÊJNÂˆ™XÌÈ]Û[Z^
Û™J™XÌÊŒ‹ŒŠKZ^
™XÌÊŒMKŒMKŒÌŠK™XÌÊŒNKŒŒŒŠKÛ[ÛÝÝ\
ŒÍKKZ^\
JKŒŠJœÝÊÝÊÎK‹ŠK™XÌÊKJJJ›Z^
™XÌÊKŠKÝÓÛ™JÌËŒKŠKŠŠK‹\Û[ÛÝÝ\
Ì‹LŒ‹‘›ÙÑ\
JJNÂˆ]Û[Z^
]Û‹Ý
]Û‹™XÌÊŒË‹ŒJJJ™XÌÊKÍKKŒKMJK\šY
‹Ž
NÂˆ™XÌÈ˜\™O]Û™J‹Î
œÝÊÌLË‹KŠNÂˆËÈœ™\ÚÛ›ÝÈ[ˆHÛÝÜË›Ù[ˆ[™Ü™^HÚ\™HHÜ›Ý[™\ÈÛÜ›‚ˆ˜\™O[Z^
˜\™KZ^
™XÌÊËÊK™XÌÊÌ‹ÍËŽ
KÛ[ÛÝÝ\
ŒÌNZ^\
ËŒJŠÝ
ÛÛÜ‹œ™Ø‹™XÌÊŒÌÊJKKJJJJŠÌŠËŒŽ
œÝÊÌLË‹KŠJKXÞJ‹ŽŠNÂˆ™XÌÈÏ[Z^
˜\™K]Û‹Ü™Y[ŠŠK‹X™XXÚ
JœÛ[ÛÝÝ\
ŒË‹Z^\
ËŒM
™Ü™Y[ŠJNÂˆÏ[Z^
ËZ^
˜]\˜[
ÛÛÜ‹œ™Ø‹JK™XÌÊŒ‹LŒÍ
KŠJœÝÊÌLK‹KŠK™XXÚ
NÂˆ™XÌˆY[Z^
[\
ÌLË‹KŠJ‹ÍK[\
ÎK‹ŠJŒKŒ‹Ü™Y[ŠŠK‹X™XXÚ
JNÂˆ™XÌˆ˜XÙOXXœÊ‹ž
O˜XœÊ‹žŠOÛØØ[ÜËžžN›ØØ[ÜËžNÂˆ™XÌÈÝÛ™UÛ™O[Z^
Û™K™XÌÊŒËŒKŒŒJKMJNÂˆËÈ\›™Y[™Ø\œYÛÈHÝ˜]H™]™\ˆ[™H\ZÙHÛÝ\œÙ\ÈÙˆX\ÛÛœžBˆ™XÌˆÜ˜YÏ[X]ŠŽ‹LKKLKŽŠJ™˜XÙJÎKŠ™XÌŠÛÚ[X\œŠÙÜš]™ËLK‹ÛÚ[X\˜ŠÙÜš]˜KLKŠNÂˆ™XÌÈÜ˜YÔÝÛ™O\ÝÛ™UÛ™J›Z^
ÝÊÜ˜YËÌÍ‹‹ŠKÝÊÜ˜YËž^ÎË‹‹ŠKJNÂˆ›Ø]œ›ÜÝ\Û[ÛÝÝ\
Œ‹ŒMÛÛÜ‹˜‹]ÛÛÜ‹œŠJœÛ[ÛÝÝ\
KKÝ
ÛÛÜ‹œ™Ø‹™XÌÊŒË‹ŒJJJNÂˆÜ˜YÔÝÛ™O[Z^
Ü˜YÔÝÛ™K™XÌÊŒ‹ŽÍ
JœÝÊÌLË‹KŠKœ›ÜÝ
ŠŒÍJËŠœÛ[ÛÝÝ\
Œ‹ÛÚ[X\™ÊËŒÍJŠÜš]œ‹KJJËJ˜XœÊ‹žJJJJNÂˆÏ[Z^
ËÜ˜YÔÝÛ™KÛY™ŠNÂˆÝÐ[\]™XÌÊYž‹YžJJŠK‹XÛY™ŠJÊXœÊ‹ž
O˜XœÊ‹žŠOÝ™XÌÊ‹[\
Ü˜YËÌÍ‹‹ŠKž^
N™XÌÊ[\
Ü˜YËÌÍ‹‹ŠKŠJJ˜ÛY™ŽÂˆÚY™YˆTUWÓPUT‚ˆ›Ø]X]\’Ú[™[Z^
K‹‹Ý\
MKÜ™Y[ŠŠK‹X™XXÚ
JJNÂˆX]\’Ú[™[Z^
X]\’Ú[™‹‹Ý\
MKÛY™ŠJNÂˆÙ[™Y‚ˆYŠÚÜ™KžŒŒ‹Š^Âˆ›Ø]›ØY]^\™L‘
›Ý]\Ë
XÙ[
KÌÎŠK˜NÂˆ›Ø]ÛÜ›\Û[ÛÝÝ\
ŒKÍK›ØY
ËMJŠÜš]˜‹KJJËŒJŠÛÚ[X\˜KKJJNÂˆ™XÌÈØ^NÝ™XÌˆšYÙNÂˆYŠ]™OŒ‹J^Ý™XÌˆÏ]™XÌŠž\žKž
ÜžJJ‹ÌÌKÍËŽÝØ^O]™XÌÊŒŒKŒLËŒÍJJœÝÓÛ™JËKŠNÜšYÙOX[\
ËKŠNßBˆ[ÙHYŠ]™O‹J^Ý™XÌˆÏ\ÎKŽÝØ^OJ]™OŒKOÝ™XÌÊŒÌŒŽKŒŠN™XÌÊ‹ŒÍŒŒÍJJJœÝÊËËŠNÜšYÙOX[\
ËËŠNßBˆ[Ù^ÝØ^O]™XÌÊŒÍ‹ŒMKŒMMJJœÝÊÎK‹KŠNÜšYÙOX[\
ÎK‹KŠNßBˆYŠÛÛÜ‹˜‹
]Ø^O[Z^
Ø^K™XÌÊL‹NŒÊKŠNÂˆÚY™YˆTUWÓPUT‚ˆYŠÛÜ›‹J[X]\’Ú[™\]™OŒ‹OÍKŽœ]™O‹OÌËŽŒKŽÂˆÙ[™Y‚ˆÏ[Z^
ËØ^KÛÜ›ŠNÜÝÐ[\[Z^
ÝÐ[\™XÌÊšYÙKž‹šYÙKžJJ‹ŽKÛÜ›ŠNÂˆBˆËÈHÙ]YÙHÙˆH™XXÚ[™[ˆÚY]ÈÙˆ›Ø[H[›š[™È\]ˆ›Ø]ÚYO\ÚÜ™Kž
ÌË
ŠÛÚ[X\˜‹KJJÌKŠŠÜš]˜KKJNÂˆ›Ø]YOMK
Ì‹ŒŠœÚ[ŠÛØÚÊ‹ŒŠÜÛÚ[X\œŠŽKŠJÌKŒJœÚ[ŠÛØÚÊ‹ŒÍÊÜžJ‹ŒŒJNÂˆ›Ø]Ù]LK‹\Û[ÛÝÝ\
YKKKYJÍË‹ÚYJNÂˆÏ[Z^
ËÊ™XÌÊ‹ÊKÙ]
œÝ\
ÚÜ™KžŠJNÂˆYŠÚÜ™KžŒ‹Š^Âˆ›Ø]ÛO]^\™L‘
Ü˜Z[‹
‹ŒJÝ™XÌŠÛØÚÊ‹ŒŠJK˜J‹ŠÙÜš]™Ê‹Âˆ›Ø]ÚY]JK‹\Û[ÛÝÝ\
ŒŽÚYK]YJJJœÛ[ÛÝÝ\
ÛJËŒÍ
™^
XXœÊÚYK]YJJŒKŒJJNÂˆÏ[Z^
Ë™XÌÊÎŽ‹ŽÊKÚY]
‹ŽJNÜÝÐ[\
LK‹]Ù]
‹ÎÂˆBˆY™\ÙPÛÛÜ‹œ™Ø[X^
ËŠJŠŽŠËŒŽ
œÛÚ[X\™ÊNÂˆÚY™YˆTUWÓPUT‚ˆËÈÚÜ™H\šÙ[š[™È[™XYH^\ÝÎÈYHÜXÝ[\ˆ™\ÜÛœÙK›Ý[Ü™H\šÈÚÜ™K‚ˆ›Ø]˜Z[ÛØ][X]\”˜Z[ŠŠŠËM
œÛÚ[X\™ÊJŠK‹ZXÞJ‹ŠNÂˆ›Ø]ÛØ\ÝÛØ]]Ù]
œÝ\
ÚÜ™KžŠJŠK‹ZXÞJNÂˆ›Ø]ÛØ][™Ï[X^
˜Z[ÛØ]ÛØ\ÝÛØ]
NÂˆX]\”Ù]
X]\’Ú[™Üš]™ÊŒ‹‹LK‹ÛØ][™ÊNÂˆY™\ÙPÛÛÜ‹œ™ØŠLK‹KŒNJœ˜Z[ÛØ]
›X]\•Ù]ÂˆÙ[™Y‚ˆ
Kœ™\XÙJˆÚ[˜ÛYH›Ü›X[Ùœ˜YÛY[ÛX\Ïˆ‹››Ü›X[[›Ü›X[^™J›Ü›X[
ÛX]ÊšY]ÓX]š^
JœÝÐ[\
NÈŠ_KÜ™Y[œÎŠHLJOOOOžÝK[šY›Ü›\Ë[‘[˜X›Y\‹˜[œÛZ\ÜÚ[Û‹
JKK[šY›Ü›\Ë˜œ™Y^™O]K[šY›Ü›\ËØ\ÚX\[ËK[šY›Ü›\Ë˜ÛX\š[™ÏVK[šY›Ü›\Ë™ÝX\™[‹K[šY›Ü›\Ë™›ØÝ\ÏYKK™\^ÚY\X]šX]H›Ø]X]È˜\žZ[™È›Ø]ÝY™ŽÈ˜\žZ[™È™XÌÈ›ÛXYÙKÝÛ‹X\^K[šÎÈ˜\žZ[™È™XÌÈ™[™È[šY›Ü›H›Ø]œ™Y^™NÂ˜
ÝK™\^ÚY\‹œ™\XÙJˆÚ[˜ÛYH™YÚ[—Ý™\^ˆ‹ˆÚ[˜ÛYH™YÚ[—Ý™\^‚ˆ™XÌÈÜšYÚ[Z[œÝ[˜ÙSX]š^Ì×Kž^ŽÂˆ›Ø]Ý\Ý\Ú[Šœ™Y^™JŒKŽJÛÜšYÚ[‹žŠ‹ŒLÊÛÜšYÚ[‹ž
‹ŒN
ÜÜÚ][Û‹žJ‹ŒMJNÂˆ›Ø]˜\šÏ[X^
‹ÜÚ][Û‹žJNÂˆ˜[œÙ›Ü›YYž
ÏYÝ\Ý
›Z[ŠŽÜÚ][Û‹žJ‹ŒJJŠKŠÚ[œÝ[˜ÙPÛÛÜ‹™ÊNÂˆ˜[œÙ›Ü›YYž
ÏZ[œÝ[˜ÙPÛÛÜ‹œŠ›Z[Š‹˜\šÊ‹ŒMŠJœÚ[Š˜\šÊ‹ŒÌŠÛÜšYÚ[‹ž
NÂˆ˜[œÙ›Ü›YYžJÏZ[œÝ[˜ÙPÛÛÜ‹˜ŠœÚ[Šœ™Y^™JŒ‹ŒŠÛÜšYÚ[‹žŠJ›Z[ŠK˜\šÊ‹ŒJNÂˆ˜[œÙ›Ü›YYžŠLK‹KŒ
š[œÝ[˜ÙPÛÛÜ‹œŠœÝ\
X]JNÂˆ˜[œÙ›Ü›YYžŠÏ\Ú[ŠK
˜œ™Y^™JÛÜšYÚ[‹ž
‹ŒLJJœÜÚ][Û‹žJ‹ŒNÂˆËÈ]ÚHÜ›Ý[™ÛÝ™\‹ˆ™X\˜žHÜ˜\ÜÈ™[XZ[œÈ[ˆXÙH™]ÙY[ˆ›ÜÙ]\Ë‚ˆYŠX]ŒLËŒMI‰›X]LË
^Âˆ›Ø]™[\Ú[ŠÜšYÚ[‹ž
‹ŒÍJÛÜšYÚ[‹žŠ‹Œ
J˜ÛÜÊÜšYÚ[‹žŠ‹ŠNÂˆ˜[œÙ›Ü›YY
K
ËŽ
œÛ[ÛÝÝ\
KM‹™[
NÂˆBˆËÈÚ[™[Ý™\ÈXÜ›ÜÜÈHÝ[™ˆÝÈÝ[\ÈÝ^H[˜ÚÜ™YÚ[H\È›]\‹‚ˆ›Ø]Ú[™\ÙOXœ™Y^™JŒ‹JÛÜšYÚ[‹ž
‹ŒLÊÛÜšYÚ[‹žŠ‹ŒŒNÂˆ›Ø]›^\Û[ÛÝÝ\
‹KK˜\šÊJŠK‹\Û[ÛÝÝ\
‹‹‹‹˜\šÊJJœÝ\
LKKX]
NÂˆ˜[œÙ›Ü›YYžŠÏ]™XÌŠŒLÍKŒŠJ™›^
œÚ[ŠÚ[™\ÙJÜÜÚ][Û‹žŠ‹ŒÊNÂˆYŠX]ŽKI‰›X]LKJ]˜[œÙ›Ü›YYžŠÏKŒMJœÚ[ŠÚ[™\ÙJŒKŠÜÜÚ][Û‹ž
‹ŽÊÜÜÚ][Û‹žJ‹
NÂˆ›ÛXYÙOJ[Ù[X]š^
š[œÝ[˜ÙSX]š^
™XÍ
˜[œÙ›Ü›YYKŠJKž^ŽÂˆ[šÏJ[Ù[X]š^
™XÍ
ÜšYÚ[‹KŠJKž^ŽÛÝÛ\ÜÚ][ÛŽÜÝY™[X]Ø™[™Z[œÝ[˜ÙPÛÛÜŽÛ^O[X]Ê[œÝ[˜ÙSX]š^
J››Ü›X[ÂˆX\J[Ù[X]š^
™XÍ
ÜšYÚ[‹KŠJKž^ŠÝ™XÌÊ‹Z[ŠÜÚ][Û‹žKL‹ŠJ‹ŽŠ›[™Ý
[œÝ[˜ÙSX]š^ÌWKž^ŠKŠNÂˆ
KK™\^ÚY\]K™\^ÚY\‹œ™\XÙJˆÚ[˜ÛYHÛÛÜ—Ý™\^ˆ‹ˆÛÛÜ‹ž^XÛÛÜ‹ž^ŽÂˆ›Ø]Ø[›ÜO\Û[ÛÝÝ\
‹‹ÜÚ][Û‹žJNÂˆ›Ø]™X[\Ý\
KX]
NÝÛÛÜ‹ž^[Z^
ÛÛÜ‹ž^‹™XÌÊŒÍKŽÍJK[œÝ[˜ÙPÛÛÜ‹™Ê‹ŒJ˜Ø[›ÜJŠK‹K
œ™X[
JNÂˆÛÛÜ‹ž^[Z^
ÛÛÜ‹ž^‹™XÌÊŽKŒŽKÊK[œÝ[˜ÙPÛÛÜ‹˜Š‹ŒŽJ˜Ø[›ÜJNÂˆÛÛÜ‹ž^Š]™XÌÊKŠKZ[œÝ[˜ÙPÛÛÜ‹œŠ™XÌÊŽŽ‹ÌÊJŠK‹KJœ™X[
NÂˆ
K‰‰ŠK™œ˜YÛY[ÚY\]K™œ˜YÛY[ÚY\‹œ™\XÙJˆÚ[˜ÛYHX\Ùœ˜YÛY[ˆ‹šYŠÝY™ŽKI‰œÝY™L‹J^Ý™XÍÚÝ^[]^\™L‘
X\“X\]ŠNÙY™\ÙPÛÛÜŠ\ÚÝ^[ßHŠJKK™œ˜YÛY[ÚY\QÌ
Ø[šY›Ü›H›Ø][‘[˜X›YÈ[šY›Ü›HØ[\\Œ‘Ø\ÚX\È˜\žZ[™È›Ø]ÝY™ŽÈ˜\žZ[™È™XÌÈ›ÛXYÙKÝÛ‹X\™[™^K[šÎÈ[šY›Ü›H›Ø]ÛX\š[™ÎÈ[šY›Ü›H™XÌÈÝX\™›ØÝ\ÎÂ˜
ÝK™œ˜YÛY[ÚY\‹œ™\XÙJˆÚ[˜ÛYHÛÛÜ—Ùœ˜YÛY[ˆ‹ˆÚ[˜ÛYHÛÛÜ—Ùœ˜YÛY[‚ˆ™XÌÈY›ØÝ\ËXØ[Y\˜TÜÚ][Û‹™[Y›ÛXYÙKXØ[Y\˜TÜÚ][ÛŽÂˆ›Ø]YÝ
™[ŠKÛX^
Ý
‹ŠKŒJNÂˆYŠÛX\š[™Ï‹Œ‰‰™›ÛXYÙKžO™›ØÝ\ËžJÌKI‰™œ˜XÝ
Ý
›ÛÜŠÛÑœ˜YÐÛÛÜ™žJK™XÌŠËŒÌJJJOÛX\š[™ÊŠK‹\Û[ÛÝÝ\
L‹‹‹[™Ý
›ÛXYÙKž‹Y›ØÝ\ËžŠJJJY\ØØ\™ÂˆËÈÚ]Ý[™È™]ÙY[ˆ[ÝH[™HØ\Z[ˆÚ]™\ÈØ^KˆH[šÈ™\ÚYHHØ\Z[ˆÝ^\È\ÈH™Z[ˆ]ÝÜÈ[ÝKÛÈ[ÝH]\ÝÙYH]‚ˆYŠK‰‰›[™Ý
™[Y
œŠOKI‰Š_›ÛXYÙKžO™›ØÝ\ËžJÍ_œ˜XÝ
Ý
›ÛÜŠÛÑœ˜YÐÛÛÜ™žJK™XÌŠËŒÌJJJO‹ŠJY\ØØ\™ÂˆËÈH™YHÝ[™[™È™]ÙY[ˆHØ[Y\˜H[™H\˜]HÝ\È\ÚYHÚÛBˆYŠÝY™LK_ÝY™ŒLË_XœÊÝY™‹LL‹ÍJOŒ_XœÊÝY™‹LLËŒJOŒ
^Âˆ™XÌˆ][šËž‹XØ[Y\˜TÜÚ][Û‹žŽÙ›Ø][Û™ÏXÛ[\
Ý
‹‹žŠKÛX^
Ý
‹ž‹‹žŠKŒJK‹ŽLŠNÂˆ›Ø]Ø\[[™Ý
‹X[Û™Êœ‹žŠNÂˆYŠØ\ËŠÍKŠ™œ˜XÝ
Ú[ŠÝ
ÛÑœ˜YÐÛÛÜ™žK™XÌŠL‹ŽNÎŒŠJJJÍÍNJI‰Š[Û™Ï_›ÛXYÙKžO™›ØÝ\ËžJÍ_œ˜XÝ
Ý
›ÛÜŠÛÑœ˜YÐÛÛÜ™žJK™XÌŠËŒÌJJJO‹ŠJY\ØØ\™ÂˆBˆ›Ø]˜\[[™Ý
™[
NÂˆ™XÌÈYÏYY™\ÙPÛÛÜ‹œ™ØŽÂˆÚY™YˆTÑWÓPTˆYŠÝY™K_ÝY™ŒL‹JYY™\ÙPÛÛÜ‹˜OLKŽÙ[ÙHY™\ÙPÛÛÜ‹˜JLKŠÛZ[Š˜\‹ŒŠJ‹ŒLNÂˆÙ[™Y‚ˆËÈYY›ÛXYÙNˆHÝÈÚ]™\ÈYÚ[™Ú\KH\Û[™Ú]™\ÈHÛÛÝ\‚ˆYŠÝY™ŽKI‰œÝY™L‹I‰˜XœÊœ˜XÝ
ÝY™ŠKKŒÊOŒJ\YÏ]ÛÛÜ‹œ™ØŠœÝÊÝ
YËÛX^
ÛÛÜ‹œ™Ø‹ŒJK™XÌÊŒË‹ŒJJKŽ
JŒ‹ŒNÂˆ™XÍØ\Ú]^\™L‘
Ø\ÚX\›ÛXYÙKžŠ‹ŒLJNÂˆ›ÛÛÚÝ\ÝY™ŽKNØ›ÛÛ˜\šÏXXœÊÝY™‹NKŠOŒÎÂˆ˜\šÏX˜\šß
XœÊÝY™‹MKŠOI‰ÛÛÜ‹œ
ÛÛÜ‹˜ÛÛÜ‹™ÏËŒŽ‹
J_XœÊÝY™‹L‹ŠONÂˆËÈ˜[œÛZ]H]HYÚ›ÝYÚ[ˆ]š[™ÈX]™\Ë™]™\ˆ˜\šË›ØÚÜÈÜˆÛ›ÝË‚ˆ\˜]U[][‘[˜X›Y
Š˜\šßÝY™ŒLË_ÝY™ŒLI‰œÝY™LKOËŒ‹ŒÌJJŠK‹\Û[ÛÝÝ\
N‹‹˜\ŠJNÂˆ™XÌÈÚYO[›Ü›X[^™JÜ›ÜÜÊ™
ÝÛŠK™JÝÛŠJJNÂˆ™XÌÈOXXœÊÚYJNÝ™XÌˆOXKžO›X^
KžKžŠOÛÝÛ‹žŽ˜Kž˜KžÛÝÛ‹žžN›ÝÛ‹žNÂˆYŠÝY™ŒLËJ^ÂˆY™\ÙPÛÛÜ‹œ™Ø[˜]\˜[
ÛÛÜ‹œ™Ø‹ŽJJŠŒŠËJØ\ÚœŠNÂˆY[ÙHYŠÚÝ
^Âˆ›Ø]Ü˜YO\ÝY™LKOÌKŽŒŽÂˆ™XÌÈXY\YÊ›Z^
K‹ŒŠËŽ
Ø\Úœ‹ÍJNÂˆXY[Z^
XY‹XYŠ™XÌÊKŒNK‹ŒŠKÛ[ÛÝÝ\
KÍKØ\Ú˜ŠJ‹
NÂˆYŠÝY™ŒLI‰œÝY™LKJ[XY[Z^
XYŠ‹ÍK™XÌÊÌ‹ÎŽ
KÛ[ÛÝÝ\
KŒKÍK›Ü›X[^™J^JKžJËŒÍJŠØ\Ú™ËKJJJNÂˆYŠÝY™ŒLKI‰œÝY™L‹J[XYŠLKŒJÌKŽMJœÛ[ÛÝÝ\
KŒKKŒÝÛ‹žJNÙ[ÙHXYŠ]™XÌÊŽMKŽŽŠNÂˆXYŠ[Z^
K‹ŠËŒŠœÛ[ÛÝÝ\
K‹L‹[™Ý

›ÛXYÙKZX\
J™XÌÊK‹KŒ‹KŠJJKÜ˜YJNÂˆÚY™YˆTÑWÓPTˆYŠÝY™ŒLËŒI‰œÝY™LË
^Âˆ›Ø]ÚYXXœÊ“X\]‹ž
NÂˆ›Ø]šXœÏ\Ú[ŠLŠ“X\]‹žKLLKŠÚY
NÂˆXYŠKŒJËJ“X\]‹žJËŒNJÚY
ËŒJœšXœÎÂˆXYŠÏ]™XÌÊŒÌËŒLKŒŠJŠK‹\Û[ÛÝÝ\
ŒKŒŽÚY
JNÂˆBˆÙ[™Y‚ˆ›Ø]][Ï\Û[ÛÝÝ\
Œ‹ŒMYËœ‹\YË™ÊJœÛ[ÛÝÝ\
KŒKŒ‹YË˜‹\YË™ÊNÂˆY™\ÙPÛÛÜ‹œ™Ø[XYŠŠŽLŠËÍJœ][ÊNÂˆY[ÙHYŠXœÊÝY™‹NKŠOŒÊ^Âˆ›Ø]\›X][ŠÝÛ‹žÝÛ‹žŠJŒKŒŽÂˆ™XÌˆÏ]™XÌŠ
ÝÛ‹ž
ÛÝÛ‹žŠJ‹ŒM‹ÝÛ‹žJ‹ŒLJNÂˆY™\ÙPÛÛÜ‹œ™Ø[Z^
˜]\˜[
YËŠK™XÌÊŒM‹ŒLKŒMJKŒÍJJœÝÓÛ™JËKŠJŠÊË
œÛ[ÛÝÝ\
‹Ë‹ÝÛ‹žJJNÂˆY[ÙHYŠ˜\šÊ^ÂˆY™\ÙPÛÛÜ‹œ™Ø[Z^
˜]\˜[
YË
K™XÌÊŒLËŒMKŒÊKMJJœÝÓÛ™J™XÌŠÝÛ‹žKÎK‹
ÝÛ‹ž
ÛÝÛ‹žŠKÍKŠKKŠNÂˆY[Ù^ÂˆËÈ›ÝÙ\œÈÙY\Z\ˆÛÛÝ\‹[\‹ˆX]™\ÈX[ˆÈ]š[™ÈÜ™Y[œË‚ˆ™XÌÈYO]ÛÛÜ‹œ™ØŽÙ›Ø][O\Û[ÛÝÝ\
KÍKÝ
YK™XÌÊŒË‹ŒJJJNÂˆ›Ø]›ÛÛO[X^
Û[ÛÝÝ\
Œ‹Œ‹YKœ‹YYK™ÊJœÛ[ÛÝÝ\
KŒŒKYK˜‹YYK™ÊËŒŠK[JœÝ\
YK˜‹YKœŠJNÂˆ›Ø]ÛÛÛ\Û[ÛÝÝ\
ŒŒŒ‹YË˜‹\YË™Ê‹ŽŠJŠK‹X›ÛÛJNÂˆ›Ø]YÝ
YË™XÌÊŒË‹ŒJJNÂˆ™XÌÈXY[˜]\˜[
YËÌŠJ™XÌÊŒ‹‹JNÂˆXY[Z^
XY‹
›Z^
™XÌÊŒÌLŒÊK™XÌÊŒ‹ŠKØ\Ú˜ŠKÛÛÛ
‹ŽŠNÂˆXY[Z^
XY‹
™XÌÊ‹Œ‹ŒŠKŒÍJŠK‹X›ÛÛJJŠK‹XÛÛÛ
JNÂˆ™XÌÈ][[Z^
˜]\˜[
YËŒŠK™XÌÊŽ‹ŒŠJŠŠÛ
‹Ž
KMJNÂˆ][[Z^
][™XÌÊKKKŒL‹KŒŠJ›[JNÂˆXY[Z^
XY‹][›ÛÛJNÂˆYŠÝÛ‹žOŒËŠ^Âˆ™XÌÈÛÚÏ]^\™JÝ\™˜XÙ\Ë™XÌÊKÍ‹ŠJKœ™ØŠŒ‹ŽÂˆ›Ø]Ø\[ÛÚË™ÊËJŠ^\™JÝ\™˜XÙ\Ë™XÌÊKž^Ì‹ŽKŠJK™ÊŒ‹‹LKŠNÂˆÚY›™YˆTÑWÓPTˆYŠ˜\‰‰™Ø\LŠY\ØØ\™ÂˆÙ[™Y‚ˆXYŠ[Z^
K‹ŒÎ
ËŠ™Ø\K‹\Û[ÛÝÝ\
ML‹LŒ‹˜\ŠJNÂˆY[ÙHXYŠKÌŠËJœÛ[ÛÝÝ\
KŒËŽKÝÛ‹žJNÂˆXYŠKÌŠËŒŠØ\ÚœŽÂˆËÈ\šÙ\ˆ[œÚYHHÜ›ÝÛ‚ˆXYŠ[ÝÛ‹žOŒËËMJËJœÛ[ÛÝÝ\
KKK‹[™Ý

›ÛXYÙKZX\
J™XÌÊK‹KŒËKŠJJNŒKŽÂˆY™\ÙPÛÛÜ‹œ™Ø[X^
XY‹ŠNÂˆBˆ
Kœ™\XÙJˆÚ[˜ÛYH›Ü›X[Ùœ˜YÛY[ÛX\Ïˆ‹ˆYŠJXœÊÝY™‹NKŠOŒß
XœÊÝY™‹MKŠOI‰ÛÛÜ‹œ
ÛÛÜ‹˜ÛÛÜ‹™ÏËŒŽ‹
J_XœÊÝY™‹L‹ŠOJJ^Âˆ™XÌÈÝ]Ï[ÝÛ‹žOŒËÛ›Ü›X[^™J›ÛXYÙKZX\
Ý™XÌÊ‹KKŠJN™XÌÊ‹K‹ŠNÂˆ›Ü›X[[›Ü›X[^™J›Ü›X[
‹ŒÎ
ÊšY]ÓX]š^
™XÍ
Ý]ËŠJKž^ŠNÂˆX
Kœ™\XÙJˆÚ[˜ÛYHÜ\]YWÙœ˜YÛY[ˆ‹ˆÚ[˜ÛYHÜ\]YWÙœ˜YÛY[˜
___]˜\ˆÏ[O›ŠØ[šY›Ü›HØ[\\Œ‘Ü˜Z[‹ÛÝY›ÛÂ˜\žZ[™È™XÌÈÛÜ›Â›ÚYXZ[Š
^Âˆ™XÌÈ™[›Ü›X[^™JÛÜ›XØ[Y\˜TÜÚ][ÛŠNÂˆ›Ø][X^
Œ™žJNÂˆ™XÌÈ\ÚÏ\ÛÛ\ŽÂˆ›Ø]Ý[[X^
Ý
™\ÚÊKŠNÂˆ™XÌÈ›YO[Z^
™XÌÊË‹Ž
K™XÌÊŒLËŒÌKŒ
KÛ[ÛÝÝ\
Œ‹Ì‹
JNÂˆ™XÌÈ[šÏ[Z^
™XÌÊŽLŒÍŠK™XÌÊŒŒŒK
KÛ[ÛÝÝ\
ŒËK
JNÂˆ™XÌÈÚÞO[Z^
Z^
›YK[šË\ÚÊK™XÌÊŒŽŒŒMŠKšYÚ
NÂˆ™XÌÈÛÛ[Z^
Z^
Üš^›Û•[™XÌÊÍŽ‹Ž
JŠK‹KŽJ›šYÚ
KJŠK‹Y\ÚÊJŠK‹YÛÛÛJJKZ^
ÚÞKZ^
™XÌÊÝ
™[š]™XÌÊŒË‹ŒJJJK™[š]ŠK™Z[
KÛ[ÛÝÝ\
KŒËŒÌ
JNÂˆËÈœ›ØYÚ[YÚ™[[™HØ\›Y\ˆÝš\™[ÝÈHÛÝYË‚ˆ›Ø]˜XÚ[™Ï[X^
‹Ý
›Ü›X[^™J™žŠÝ™XÌŠŒJJK›Ü›X[^™JÛÛ\‹žŠJJNÂˆ›Ø]™[Y^
M‹ŒŠ˜XœÊ™žKKŒMJJNÂˆ™XÌÈÚ[YÚ[Z^
™XÌÊÍËŠK™XÌÊK‹Œ‹ŒÊKÝÊ˜XÚ[™ËKŠJNÂˆÛÛ[Z^
ÛÛÚ[YÚ™[
™\ÚÊ‹ŽJŠK‹\ÝÜ›JJNÂˆ™XÌˆÛYO\™ž‹ÊKŠÚ
NÂˆYŠšYÚ‹ŒJ^ÂˆËÈH\Ý[™HšYÈÚ]HÝ\ˆšY[™Z[™HÛÝYXÚË‚ˆ›Ø]O]
‹ŒMŽÂˆ™XÌˆÝ[X]ŠÛÜÊJKÚ[ŠJK\Ú[ŠJKÛÜÊJJJ™ÛYNÂˆ™XÍ\Ý]^\™L‘
Ü˜Z[‹Ý
‹ŽÊNÂˆ›Ø]˜[™\Ýž
ËŒÎ
œÝžKKŒLJËŒLŠŠ\ÝžKJNÂˆ›Ø]™X[OY^
LNŠ˜XœÊ˜[™
JJŠŒN
Ù\ÝžJ‹LÊÙ\ÝžŠ‹ŒŠNÂˆ™XÌˆ]\Ý
ŒMŽŽÂˆ™XÌˆYY›ÛÜŠ]ŠNÂˆ›Ø]Z\ÚŒJY
NÂˆ™XÌˆÝ\Yœ˜XÝ
]ŠKKŒ‹KŠ™XÌŠ\ÚŒJY
Ì‹ŠK\ÚŒJY
ÎŠJNÂˆ›Ø]ÝYÚ\Ý\
ŽNKKŒMŠ›™X[KŠJŠK‹\Û[ÛÝÝ\
ŒŒMMK[™Ý
Ý\ŠJJNÂˆ›Ø]Ü\šÛO\Ý\
ŽNN‹ŠJ™^
LÌKŠŠZ[ŠXœÊÝ\‹ž
KXœÊÝ\‹žJJJÙÝ
Ý\‹Ý\ŠJ‹JJNÂˆ™XÌÈÛÝÏ[Z^
™XÌÊKÎKKŠK™XÌÊK‹ŽKM
K\ÚŒJY
ÌŒŠJNÂˆ™XÌÈšY[YÛÝÊŠÝYÚ
ËŽJœÜ\šÛJJŠŽŠËŒN
œÚ[ŠŠLŠÝ
Œ‹ŠJNÂˆšY[
Ï[™X[J›Z^
™XÌÊŒLËŒ‹LJK™XÌÊKŒM‹ŠK\Ýž
NÂˆ›Ø]›YÚ[[Ù
MËŠJ‹ŽNÂˆ™XÌˆ˜Z[\Ý]™XÌŠŒÍKZ\ÚŒJ™XÌŠ›ÛÜŠÌMËŠKŠJJ‹MKKJNÂˆ˜Z[[X]ŠŽËKKKŽÊJ˜Z[Âˆ›Ø][Û™ÏKŒŽJ™›YÚ]˜Z[žÂˆšY[
Ï]™XÌÊÌKŽL‹KŠJŠK‹\Û[ÛÝÝ\
KK‹›YÚ
JJœÛ[ÛÝÝ\
ŒŒNK›YÚ
J‚ˆÝ\
‹[Û™ÊJ™^
[X^
‹[Û™ÊJŒŒË‹XXœÊ˜Z[žJJLŠNÂˆÛÛ
Ï[šYÚ
ŠK‹]™Z[
JœÛ[ÛÝÝ\
ŒÍKŒK
J™šY[Âˆ›Ø][˜\[[™Ý
™[[˜JNÂˆ™XÌˆ˜XÙOJ™žK[[˜KžJJKŽÂˆ›Ø]X\šXOYÝ
^\™L‘
Ü˜Z[‹˜XÙJK™XÍ
ŒËŒMËŒJJNÂˆ›Ø]YÚÚYO\Û[ÛÝÝ\
Œ‹ŒL‹[™Ý
™[[˜JÝ™XÌÊŒËKŒMŠJJNÂˆ™XÌÈ›ØÚÏ[Z^
™XÌÊŒM‹ŒŒÍÊK™XÌÊŽNKŽMÍKŽŠKYÚÚYJJŠÎ
ËJ›X\šXJNÂˆ›Ø][ÛÛ›YÚ[šYÚ
ŠK‹\ÝÜ›JJŠK‹YÛÛÛJNÂˆÛÛ
Ï]™XÌÊŒÎ‹ŽLJJ™^
LL‹Š›[˜\ŠJ›[ÛÛ›YÚÂˆÛÛ[Z^
ÛÛ›ØÚË[ÛÛ›YÚ
ŠK‹\Û[ÛÝÝ\
ŒM‹ŒNK[˜\ŠJJNÂˆBˆYŠÝ\Z[‹ŒJ^ÂˆËÈ›ÛY[Z[›Ý\ÈšX˜›ÛœÈ[ˆHÛ\ˆÚÞK‚ˆ™XÌˆO\™ž‹ÛX^
ŒLË
ËŒMŠNÂˆ›Ø]Ï]Kž
ËÍJKžNÂˆ›Ø]ZKŒ‹KŒMJœÚ[Š‹ŠÊÝ
‹Œ
KKŒ
œÚ[ŠŽ
Ë]
‹ŒMŠNÂˆ›Ø]ÛÝÏ\Û[ÛÝÝ\
KŒNŒ‹ŠJ™^
MËŠ›X^
ŒŠJJËŒÌŠœÛ[ÛÝÝ\
ŒKŒMŠJ™^
MKŠ›X^
Œ‹KŒM
JNÂˆÛÛ
ÏXÝ\Z[ŠœÛ[ÛÝÝ\
ŒKŒ‹
J™ÛÝÊ›Z^
™XÌÊŒ‹ŽNÍ
K™XÌÊMŒLËŽ
KÛ[ÛÝÝ\
Œ‹ŒNKŠJJŠ
ËÊ˜œ\Ú
™XÌŠM‹ŠÊÝ
‹ŒŠJJNÂˆBˆËÈÚ[™\ÚX\™YÚ\œ\ÈX›Ý™HÝÙ\ˆÝ[›]ÛÝY˜[šÜËˆÛÈ\ÜXÙYˆËÈØ[\\ÈÚYHHY]Ø\™YÙ\ÈÚ]Ý]H\‹\^[›Û[YHX\˜Ú‚ˆ™XÌˆ›Ú\™ž‹Ê
ËŒLÊNÂˆ™XÍÚ[Ï]^\™L‘
Ü˜Z[‹›ÚŠ™XÌŠŒKJJÝ
™XÌŠŒŒKŒÊJNÂˆ›Ø]^™O\Û[ÛÝÝ\
KŽKÝ
Ú[Ë™XÍ
ŒËŒ‹ŒJJJJœÛ[ÛÝÝ\
ŒK
NÂˆÛÛ[Z^
ÛÛZ^
™XÌÊŽM‹ŽM‹ŽMŠKÜš^›Û•[X^
šYÚ\ÚÊ‹ŠJK^™J‹ŒÍ
NÂˆËÈÝ[][\Èœ›ÛHZYÚØÝ]™\ÈÙˆšY[™È›Ú\ÙK]œ›ÛHHÝ[‰ÜÈÚYK‚ˆ™XÌˆO\›ÚŠ‹ŒLJÝ
™XÌŠŒLKŒÍ
JØØ[Y\˜TÜÚ][Û‹žŠ‹ŒMNÂˆ™XÍØ\œ]^\™L‘
Ü˜Z[‹JŒKŽJNÜJÏKŒÊŠØ\œ™Ø‹KJNÂˆ™XÌˆÝ[Ø\™[›Ü›X[^™JÛÛ\‹ž‹\™žŠÝ™XÌŠŒJJJ‹ŒMŽÂˆ™XÍX\ÜÏ]^\™L‘
Ü˜Z[‹JKš[™O]^\™L‘
Ü˜Z[‹JKÊÝ™XÌŠ
‹Œ‹ŠJK]]^\™L‘
Ü˜Z[‹JÜÝ[Ø\™
NÂˆ™XÍÙZYÚÏ]™XÍ
‹ŒŽŒMËŒJNÂˆ›Ø]›ÙOYÝ
X\ÜËÙZYÚÊK[œÚ]OX›ÙJËŒŒÊŠÝ
š[™KÙZYÚÊKKJJÜÝÜ›J‹ŒÌ
ËŒJŠK‹Z
NÂˆ›Ø]ÛÝ™\\Û[ÛÝÝ\
L‹Ì[œÚ]JJœÛ[ÛÝÝ\
ŒŒLË
NÂˆ›Ø]ÚYÝÏXÛ[\
ŒÍJÊÝ
]ÙZYÚÊKX›ÙJJŒËŒJÊ[œÚ]KKŠJŒKK‹KŠNÂˆ™XÌÈÚ]O[Z^
™XÌÊK‹ŽNKŽMJK™XÌÊK‹Í‹MJK\ÚÊNÂˆ™XÌÈÜ™^O[Z^
™XÌÊMKŒKŽJK™XÌÊKŒÎŠK\ÚÊNÂˆ™XÌÈ˜\Ü[Z^
Ú]KÜ™^KÚYÝÊNÂˆ˜\Ü[Z^
˜\Ü‹™XÌÊŒÌŒÍŒÎJJËŒŽ
ŠK‹\ÚYÝÊKÝÜ›JNÂˆ˜\Ü[Z^
˜\Ü‹™XÌÊŒKŒËŒLŠJËŒLŠŠK‹\ÚYÝÊKšYÚ
NÂˆ™XÌÈØ\›O[Z^
™XÌÊK‹ŽMKŽŠK™XÌÊK‹NŒŠK\ÚÊNÂˆ›Ø]™X[O[[™Ý
™\ÛÛ\ŠNÂˆ›Ø]˜[Ù™JK‹\ÝÜ›JJŠK‹[šYÚ
NÂˆ˜\ÜŠÏ]Ø\›JŠŒL
Ë
™\ÚÊJŠK‹\Û[ÛÝÝ\
ŒKÍKÛÝ™\ŠJJœÝÊÝ[‹KŠJ™˜[Ù™ŽÂˆ˜\Ü[Z^
˜\Ü‹Z^
Üš^›Û•[™XÌÊŽŽKŽJJŠK‹KŽJ›šYÚ
K
ŠK‹Y\ÚÊJKK‹\Û[ÛÝÝ\
Œ‹Œ‹
JNÂˆÛÛ[Z^
ÛÛ˜\Ü‹ÛÝ™\Š‹ŽMJNÂˆ™XÌˆÚYUJÛYK\ÛÛ\‹ž‹ÊKŠÜÛÛ\‹žJJKÛX^
ŒN™X[JNÂˆ›Ø]ÚYÏYÝ
^\™L‘
Ü˜Z[‹ÚYUŠ™XÌŠŽM‹ŒÌŠJÝ
‹ŒŠK™XÍ
ŒËŒMKŒÊJNÂˆÛÛ
Ï]Ø\›J™˜[Ù™ŠŠ
ŒÍJËŒÊ™\ÚÊJ™^
X™X[JŠJËŒMŠœÚYÊœÚYÊœÝÊÝ[‹ËŠJJŠK‹KŽ
˜ÛÝ™\ŠNÂˆ›Ø]\ÚÑYÙOLK‹\Û[ÛÝÝ\
ŒŒ‹ŒË™X[JNÂˆÛÛ[Z^
ÛÛ™XÌÊK‹ŽNŽJK˜[Ù™Š™\ÚÑYÙJŠK‹KŽŠ˜ÛÝ™\ŠJNÂˆYŠ›ÝÏ‹ŒJ^Âˆ›Ø]\˜Ï[[™Ý
™]™XÌÊŒKKŒMKŽN
JNÂˆ™XÌÈÜXÝ[OKLJË
˜ÛÜÊ
\˜ËKN
JËŠÝ™XÌÊ‹‹ŒKŒŠJNÂˆÛÛ
ÏX›ÝÊ‹ŒLJœÜXÝ[JŠK‹\Û[ÛÝÝ\
ŒËŒŒKXœÊ\˜ËKM
JJJœÛ[ÛÝÝ\
KŒKŒL‹
NÂˆBˆ›Ø]]\˜OXÛ[\
ÛÛÛJ‹Ž
ÜÜ[
‹Œ‹‹ŽMJNÂˆ™XÌÈÚYY[Z^
Üš^›Û•[™X[TÚÞKÛ[ÛÝÝ\
ŒN
JNÂˆÛÛ[Z^
ÛÛÚYY
ŠÎJËŒÌJœÚYÝÊËŒJ˜ÛÝ™\ŠK]\˜JNÂˆYŠÜ[‹ŒJ^Âˆ™XÌˆÝ\œÏ\™ž‹Ê
ÌKŠJŽL‹ŽÂˆ›Ø]Ü\šÛOZ\ÚŒJ›ÛÜŠÝ\œÊJNÂˆ™XÌˆXXœÊœ˜XÝ
Ý\œÊKKJNÂˆ›Ø]Ý\LK‹\Û[ÛÝÝ\
ŒŒž
œžJËŒJ›[™Ý

JNÂˆÛÛ
Ï\Ü[
œÛ[ÛÝÝ\
ŒKŒÎK
JœÝ\
ŽMËÜ\šÛJJœÝ\ŠŠJËŒÍJœÚ[Š
ŒK
ÜÜ\šÛJŠJNÂˆ›Ø]Ø]™OZKŒÎKKŒ
œÚ[Š™ž
‹ŠÝ
‹ŒM
KKŒLŠœ™žŽÂˆÛÛ
Ï\Ü[
™^
XXœÊØ]™JJŒMËŠJ›Z^
™XÌÊŒKŒÍ‹ŒŠK™XÌÊŒL‹ŒÌJK›ÞJNÂˆBˆ›Ø][ÛÛ[[™Ý
™[›Ü›X[^™J™XÌÊK‹ŒÎKŽÊJJNÂˆ›Ø]XÛ\ÙO\Û[ÛÝÝ\
ŒÎŒË[ÛÛŠJŠK‹\Û[ÛÝÝ\
ŒŒK[ÛÛŠJNÂˆÛÛ[Z^
ÛÛ™XÌÊŒLKŒŒŠKÛÛÛJŠK‹\Û[ÛÝÝ\
ŒÍ‹ŒË[ÛÛŠJJNÂˆÛÛ
ÏYÛÛÛJ›Z^
™XÌÊŒÍÌ‹Ž
K™XÌÊK‹ŒŽŒÊK[X™\ŠJŠXÛ\ÙJËŒÌŠ™^
LŒ‹Š˜XœÊ[ÛÛ‹KŒJJJJŠK‹KÍ
˜ÛÝ™\ŠNÂˆÛÑœ˜YÐÛÛÜ]™XÍ
ÛÛ
ŠK‹KJœÚYÝÑ[JKKŠNÂŸXÍÏX[šY›Ü›H™XÌˆÛYNÂ™›Ø]Ø^J™XÌˆK™XÌˆÊ^Ü™]\›ˆÝ
KÊJÛ[Ù
Ý
ÛYKÊK‹ŒŽÌNLÌÌN
NßB™XÌˆ^J™XÌˆK™XÌˆÊ^Ü™]\›ˆJšÊÙœ˜XÝ
ÛYJšÊNßB™XÌˆ^J™XÌˆKX]ˆK›Ø]Ê^Ü™]\›ˆJœJšÊÙœ˜XÝ
JšÛYJšÊNßB˜ÐÏ[O›ŠÑÌ
ÐÍÊØ[šY›Ü›H™XÌÈÙXUÛ™NÂ[šY›Ü›HØ[\\Œ‘Ü˜Z[ŽÂ˜\žZ[™È™XÌÈÛÜ›Â˜\žZ[™È™XÌÈ™[Â™XÌÈ[Š™XÌÈÊ^Ü™]\›ˆÝÊX^
ËŠK™XÌÊ‹ŒŠJNßB›ÚYXZ[Š
^Âˆ™XÌˆ]ÛÜ›žŽÂˆ™XÌÈšY]Ï[›Ü›X[^™J™[
NÂˆ›Ø]\Ý[[™Ý
™[
NÂˆËÈ™YHÚ^™\ÈÙˆHØ[YHYX\Ý\™YØ]™HšY[Ü›ÜÜÚ[™È][™Û\Ë‚ˆËÈ^H[ˆÚ]HÚ[™XXÚÚ^™H]HÜYYØ]\ˆÙˆ]Ú^™H\Ë[™™]™\ˆ]Z]HHØ[YHØ^K‚ˆX]ˆ\›[X]ŠŽ‹KKKŽŠK\›Ï[X]ŠKÍËÍË
NÂˆ™XÌˆO\]™XÌŠŽŠJKŒŠ\]™XÌŠŽMKŒÌJJŒË
Âˆ™XÌˆO[^JK™XÌŠK‹ÌŒLŠJK[^J‹\›‹K‹ÍËŠKÏ[^J]™XÌŠMKŽÊJŒ‹ŒJ\›ËK‹ÌNKŠKŒ[^J]™XÌŠŒ‹ÎJJŒ‹ŽJ\›ËK‹ÎŠJËŒÍÎÂˆ›Ø]™X\LK‹\Û[ÛÝÝ\
Ì‹Œ‹\Ý
KZYLK‹\Û[ÛÝÝ\
Œ‹ML‹\Ý
NÂˆ™XÌˆÛÜOX[\
KŠJ‹ŒMÊÊ[\
‹ŠJ‹ŠØ[\
Œ‹ŠJ‹ŠJ‹ŒMJ›ZY
Ø[\
ËŠJ‹ŒJ›™X\ŽÂˆÛÜJJŒŠËMJœÝÜ›JJŠK‹KMJœÛ[ÛÝÝ\
L‹ÍL‹\Ý
JNÂˆ™XÌÈ[›Ü›X[^™J™XÌÊ\ÛÜKžK‹\ÛÜKžJJNÂˆ›Ø]˜XÚ[™Ï[X^
‹Ý
‹]šY]ÊJNÂˆ›Ø]œ™\Û™[KŒŠËŽN
œÝÊK‹Y˜XÚ[™ËKŠNÂˆ™XÌÈ›Ý[˜ÙO\™Y›XÝ
šY]ËŠNØ›Ý[˜ÙKžOXXœÊ›Ý[˜ÙKžJNÂˆ›Ø]\\Û[ÛÝÝ\
ŒMK›Ý[˜ÙKžJNÂˆ™XÌÈYÚ[Z^
Z^
™XÌÊŒMËŒÍ‹ŒÊK™XÌÊŒ‹ŒËÊK\ÚÊK™XÌÊŒ‹ŒÍKŒJKšYÚ
NÂˆYÚ[Z^
YÚZ^
™XÌÊÝ
™[š]™XÌÊŒË‹ŒJJJK™[š]ŠK™Z[
NÂˆ™XÌÈX›Ý™O[[ŠZ^
Z^
Üš^›Û•[™XÌÊÍŽ‹Ž
JŠK‹KŽJ›šYÚ
K
ŠK‹Y\ÚÊJKYÚ\ŠJNÂˆ™XÍÛÝYÏ]^\™L‘
Ü˜Z[‹›Ý[˜ÙKž‹Ê›Ý[˜ÙKžJËŒLÊJ‹ŒLJÝ
™XÌŠŒLKŒÍ
JØØ[Y\˜TÜÚ][Û‹žŠ‹ŒMJNÂˆX›Ý™O[Z^
X›Ý™K[ŠZ^
Z^
™XÌÊŽLÊK™XÌÊŽMK
K\ÚÊK™XÌÊŒLŒL‹ŒN
KšYÚ
JKJœÛ[ÛÝÝ\
L‹ŽÝ
ÛÝYË™XÍ
‹ŒŽŒMËŒJJJJŠK‹\ÝÜ›JJNÂˆX›Ý™O[Z^
X›Ý™K[Š™X[TÚÞJJ‹ŽZ[ŠŽÛÛÛJ‹ÍŠÜÜ[
‹ŒÌÊJNÂˆ›Ø]^OJK‹KŽLÊ›šYÚ
JŠK‹KJ™\ÚÊJŠK‹K
œÝÜ›JNÂˆ›Ø]ZYÚ]^\™JÝ\™˜XÙ\Ë™XÌÊKŠJKœŠËJ^\™JÝ\™˜XÙ\Ë™XÌÊ‹ŠJKœ‹KÍNÂˆ™XÌÈY\[Z^
™XÌÊŒŒÍKŒŒŠK™XÌÊŒŒMKŒLMJKÛ[\
JÚZYÚ
ŒKK‹KŠJNÂˆY\
Ï]™XÌÊŒŒMKŒJJœÝÊX^
‹Ý
šY]Ë™XÌÊÛÛ\‹ž‹ÛÛ\‹žŠJJKËŠJ›X^
‹ZYÚ
JŒ‹ŽÂˆY\
[Z^
ÙXUÛ™K™XÌÊKŠKŒÊNÂˆ™XÌÈÛÛ[Z^
Y\
™^KX›Ý™Kœ™\Û™[
NÂˆ™XÌÈ[\[Z^
ÛÛ\‹[˜KšYÚ
NÛ[\žO[X^
[\žKŒJNÛ[\[›Ü›X[^™J[\
NÂˆ›Ø]Û[[X^
‹Ý
›Ý[˜ÙK[\
JNÂˆ™XÌÈ™X[O[Z^
Z^
™XÌÊK‹ŽLËÎ
K™XÌÊK‹MKŒŒŠK\ÚÊK™XÌÊ‹MKÍJJ‹ŒÍKšYÚ
NÂˆÛÛ
ÏX™X[JŠKJœÝÊÛ[LŒŠJËMJœÝÊÛ[ŒŠJŠJËŠ™\ÚÊJJŠK‹KŽJœÝÜ›JJŠK‹KÊ™ÛÛÛJNÂˆËÈÚ]XØ\ÈÛ›HÚ\™HØ]™\È[H\‚ˆ›Ø]Ø\]^\™JÝ\™˜XÙ\Ë™XÌÊ^J‹\›‹KŒËÍËŠKŠJKœŠ‹MJÝ^\™JÝ\™˜XÙ\Ë™XÌÊ^JK™XÌŠKËÌŒLŠJKŠJKœŠ‹NÂˆ›Ø]XÙO]^\™L‘
Ü˜Z[‹^J™XÌŠŒMJJJÜÛÜJ‹ŒÊK˜J‹ŠÝ^\™L‘
Ü˜Z[‹^J™XÌŠŒMÊJJK™Ê‹Âˆ›Ø]›Ø[O\Û[ÛÝÝ\
ŽKKŒLÊœÝÜ›KŽKŒJœÝÜ›KØ\
JœÛ[ÛÝÝ\
‹Œ‹XÙJJŠK‹\Û[ÛÝÝ\
L‹L‹\Ý
JNÂˆÛÛ[Z^
ÛÛ™XÌÊŒ‹ËŽJJŠ^JËŒJK›Ø[J‹Ž
NÂˆÛÛ
KŽMŽØÛÛXÛ[\

ÛÛ
Š‹LJ˜ÛÛ
ËŒÊJKÊÛÛ
Š‹Ê˜ÛÛ
ËNJJËŒM
K‹KŠNÂˆÛÛ\ÝÊÛÛ™XÌÊK‹Ì‹ŒŠJNÂˆÛÛ[Z^
ÛÛZ^
Üš^›Û•[™XÌÊÍŽ‹Ž
JŠK‹KŽJ›šYÚ
KJŠK‹Y\ÚÊJŠK‹YÛÛÛJJKK‹Y^
\ÝÊ\Ý
™›ÙÙ˜[
‹Ž‹ŠJJNÂˆÛÑœ˜YÐÛÛÜ]™XÍ
ÛÛKŠNÂŸXÝ˜\žÜÚ[Ž›ÚKÛÜÎžPËN˜[OSX]J‹KÏL
OO–Û–ÌJÝ
žPÊJK–ÌWJÛË–Ì—JÝ
›ÚJJWKÏJ‹K
OO›‹›X\

ËJOO›ÊÊVÚWK[ÊJ
KÝOJ‹OLJOO›™]ÈÙJŠK›][\TØØ[\ŠJNÙ[˜Ý[Ûˆ›J‹KËJ^Ù[˜Ý[ÛˆŠ‹OLLË[[
^Û]Ï[™]ÈJ
KœÝX•™XÝÜœÊ™]ÈJ‹‹š
K™]ÈJ‹‹›
JK˜Ü›ÜÜÊ™]ÈJ‹‹™
KœÝXŠ™]ÈJ‹‹›
JJK››Ü›X[^™J
KOLÙ›ÜŠ]HÙ–ÛJ[‹œ\Ú
‹‹JKKœ\Ú
ËžËžKËžŠKÛËœ\Ú
‹‹œÛJÊ×JN›Ëœ\Ú

Kœ\Ú
‹œ‹‹™Ë‹˜ŠKKœ\Ú
J_Y[˜Ý[ÛˆÊNKOL
^Û]Û™›Ü‘XXÚ

ÙËKK‹ÏLWKŠOOžÛ]OP\œ˜^K™œ›ÛJÛ[™ÝšK
KÊOO’ŠÙËKWKÊŒŠ˜[ÚŠŠJÊÉLÝNŒ
JJJNÚYŠŠY›ÜŠ]OLÓOÓJÊÊ^Û]ÏJJÌJIZÏUÝJÊŠŽLJËŒJžPÊJŒ‹
JJNÜŠÓWKVÓWKÔ×KËŠKŠÔ×KVÓWKVÔ×KËŠ_\^_J_Y[˜Ý[ÛˆJ‹K
^Û]Ï^Ê
NÙÖÌWJÏ]NÛ]ORŠËŠKORŠËYŠK[ÌWOÌLËŒNŒLÎÜŠK‹ÖÌKËLKKÌWWJKŠK˜ÛÛ™J
K›][\TØØ[\ŠÎ
K‹ÖÌKÌWKÌKWJ_Y[˜Ý[ÛˆÊ‹K
^Û]ÏJKJOO’ŠŠJ™Š›JËM
›ÚJ[
›JJK
Ø[Ì‹JJ›ÚJ[
›JKKŒM
“X]˜XœÊJJ›ÚJ[
›JJNÙ›ÜŠ]HÙ–ËLKWJ^Û]OYÊŒÎJKYÊÍ‹JKÏYÊŒ‹
KYÊK
KOVÛKŒÎKOVÛKÍ—KÏVÌŒ—NÜŠKËLËŒKÖÌKK×JKŠËK‹LËŒKÔËKWJKŠË‹‹LËŒKÔËKÌWWJ__\™]\›žÝšNœ‹Ý[NœË›YN˜K›ÜÙ]N˜ß_Y[˜Ý[Ûˆ›J‹KÊ^Û]OV×KV×KÏV×KOV×KÏV×KÝšN›Ý[Nš›YN™OT›JK‹ËKÊKYJ‹ŒÍÎÚYŠOOHœ[HŠ^Û]L‹Ž
ÌKŠ›ÚJŠKÏVÌL‹KOVÜNKWKOXO–Ü
˜Š˜‹KÌŠ›ÚJ[
˜ŠKNJ˜‹—KVÖË‹‹™ËKŽWKÏ]ÌMŽÙ›ÜŠ]LØ]ÎØŠÊÊ^Û]OX‹ÝËOKŽNKKJžJËŠ“X]™^
LM
žJNÝ	‰˜‰‰‹œ\Ú
Ë‹‹JKKŒLŠKJŒKŒLËÍ—JK‹œ\Ú
Ë‹‹JJKKJËŒMŠ›ÚJŒÊžJWJ_Z
‹ÎKˆÎLÍÌLˆŠNÙ›ÜŠ]LØMØŠÊÊ^Û]OYŠØŠŒ‹OLLËËXŠ‹LŠÛÚJŠŒNJKÏLÊØŠ‹KÏUÝJÏÈˆÎÌÌÎŽ˜OÈˆÍLMÍÌÌˆŽˆˆÎXXˆ‹ŽJËŒMJ›ÚJŠJKQO’ŠKJÑ
‹ŒMJ‘Ê‘
ÌM
‘
ŠKQ
KNJ‘
‘
KÏ]ÌLÙ›ÜŠ]LÑÎÑ
ÊÊ^Û]QÐË^

KO^


ÌJKÐÊNÙ›ÜŠ]ˆÙ–ËLKWJ^Û]PŠŠŒÍJÌKÊ›ÚJ

ËŒÊJ˜[
JJŠKKŒJ”
KJŠOO’Š

KJØ[Ì‹‹SX]˜XœÊŠJ‹ŒŽJKÏTŠŠ‹
KOTŠ

ÌJKÐËOOPËLOÌžŠ‹
NÚYŠ
ËKÊK
ËKKÊK
^Û]TŠX]›Z[ŠK
ËŒMŠKŠŒKŒÎ
NÓÌWKOKŠËŠ›ÚJŠÊÑ
K
KË˜ÛÛ™J
K›][\TØØ[\ŠŽÊËŒŒŠ›ÚJ
ŒMÊØŠJJ____ZYŠ
Y›ÜŠ]LØŽØŠÊÊ^Û]ÞKK×ORŠKŠŒ‹ŽLKJËŒÎJ›ÚJŠJNÚ
ÖÞKKKÌ‹ËŒL—KÞKKËŒWKÞKJËŽ‹ËŒŒ×WK‹ˆÎMÌÍ‹LÊ__Y[ÙHYŠOOH˜˜[X›ÛÈŠY›ÜŠ]LÜ
ÍŽ
NÜ
ÊÊ^Û]ÏYŠÜ
Œ‹OLNJÍJ›ÚJ
ÊÙŠKO]ÏO’ŠÌÊ›KKË‹ŒŠÝÊÊŠKŠÛÚJ
JJKVÖË‹‹JKŒJKŒÎWNÙ›ÜŠ]ÏLNÝÏLLÝÊÊÊ^Û]]Ê‹ŒKOKŒÍ‹KŒŠ˜ŽÝ	‰‹œ\Ú
Ë‹‹J‹KŒJKJŒKŒŽKNJK
ÏOOM_ÏOOLL
I‰‹œ\Ú
Ë‹‹JŠKKŽ—J_Z
‹ÍŽ	LÈˆÎÎLHŽˆˆÍM™LÍ‹LÊNÙ›ÜŠ]ÏLÝÏ
ÎNŠNÝÊÊÊ^Û]LK]Ê‹ŒËOYÊÌ‹
ËOPJŠKÏRŠKKËÊÛÚJÊKKÌŠNÛ
ŠKJÌKMËŒM
KKËÝJˆÍŒ˜ŒÌŠJNÙ›ÜŠ]ÏL×Ï
ÌL
N×ÊÊÊ^Û]^JÊÉLÌN‹LJJŠLÊÛÚJÊJ‹ŒÌÊKÏ^ÊKËŒŒJËŒÍÊ—ÊNÙ
ËŠË‹
ÛÚJÊÝÊKŒÍJÛÚJÊJJK
ÌKMËËŒŒŽ‹KLËÝJÉLÏÈˆÍÎLÍHŽˆˆÎMXYˆŠJ___Y[ÙHYŠOOH˜ØXÝ\ÈŠ^Û]HˆÍÎMLÈŽÙ›ÜŠ]ÏLÙÏÙÊÊÊ^Û]OYŠÙÊŒ‹OYÏÍÊÙÊŒKŽNŒM‹YÏËŽÎŒKŒÎÝË—ORŠÌKKÏÌËŽŒ
KOYÏÖÖÌKM‹KÝÊ‹ŽKKMKŠ‹ŽK—WN–ÖÌL‹—WNÚYŠKœ\Ú
ÝËKLË‹‹—KÝËK‹Š‹ŽLWKÝËJËÍ
‹‹MŠ—KÝËJÝ‹‹ŒWJK
KÌŒŽLËŒN
K
Y›ÜŠ]OLÓOŽÓJÊÊY
ÝËJÝ‹—KŠÝËJÝ‹—KKMK
KJÌKMËŒŒËŒL‹ÝJˆÙYNÈŠJ__Y[ÙHYŠOOHœÜÜ™HŠ^Û]VÈˆØYLÍˆ‹ˆÍÍMMÎH‹ˆÙŽH‹ˆØH‹ˆÍMMÌNLÈ—VÛ×NÙ›ÜŠ]ÏLÙÏ
ÍŒJNÙÊÊÊ^Û]OYÏËŒNJËŒ
›ÚJÊNŒKÐK—ORŠÌKŠÙÊŒ‹ÏÍNŒ
KÏJØ‹KWJOO–ÐJÛJ‹ŽLŠ›ÚJŠ‹ŒMŠKJ˜‹‹JžKWNÚYŠ
ÖËLË‹—KÌK‹ŒWKÍËKŒKÌLK‹ŒŒ—KÌLËKŒ×WK›X\
ÊKÌL‹ˆÙ˜ÍXÈ‹LÊK
ÖÌLKK—KÌL‹‹KÌL‹ŽŒWWK›X\
ÊKÌŒŽKˆÙMXÍÎYH‹LÊK
ÖÌL‹ŽŒKŒ×KÌMËŽKÌM‹ŒË‹Œ×KÌMËŽËŒ×KÌNŒKŒWWK›X\
ÊKÌŒŽKLÊK
Y›ÜŠ]LØÍŽØŠÊÊ^Û]OXŠ˜[ÌNÛ
ŠÊÌL‹Í×JKK
›JKŠÊÌLKJKKKŠ›JKŠÊÌL‹Í×JKJËŒ‹
›JKÝJˆÎLÍŒÈŠJ___Y[ÙH™]\›ˆ[Ù›ÜŠ]LÜË›[™ÝÜ
ÊÊXÖÜOOOLLÉ‰ŠÖÜOLL‹ÍJNÛ]O[™]ÈÙNÙ›ÜŠ]ÜËW[Ù–ÖÈœÜÚ][Ûˆ‹K×KÈ››Ü›X[‹‹×KÈ˜ÛÛÜˆ‹Ë×KÈ]ˆ‹K—KÈ›X]‹ËWWJ]KœÙ]]šX]J™]È™JËJJNÜ™]\›ˆK\Ù\‘]KœÛÛY[HL_]˜\ˆXÛ\ÜÞÛWÝÏLLŒÍMÎNÛWÞNNÍMÌŒNÛX\ÚÏMŽMMÌŽMNØÛÛœÝXÝÜŠJ^Ý\Ë›WÝÏLLŒÍMÎJÙI\Ë›X\ÚË\Ë›WÞNNÍMÌŒKYI\Ë›X\Úß\˜[™ÛJOLKL
^Ý\Ë›WÞLÍŽMŽJŠ\Ë›WÞ‰MLÍJJÊ\Ë›WÞŒMŠI\Ë›X\ÚË\Ë›WÝÏLNLÊŠ\Ë›WÝÉMLÍJJÊ\Ë›WÝÏŒMŠI\Ë›X\ÚÎÛ]ÏJ\Ë›WÞMŠJÊ\Ë›WÝÉMLÍJOŒÜ™]\›ˆËÏMŽMMÌŽM‹
K]
J›ÊÝ_NÝ˜\ˆOXÛ\ÜÞØÛÛœÝXÝÜŠO[™]ÈK[™]ÈËÏLOLLÏLOL
^Ý\Ë›ÜšYÚ[YK˜ÛÛ™J
K\Ë›ÜšY[][Û]˜ÛÛ™J
K\Ë›[™Ý[Ë\Ëœ˜Y]\ÏZK\Ë›]™[\‹\ËœÙXÝ[ÛÛÝ[\Ë\ËœÙYÛY[ÛÝ[X__NÝ˜\ˆš^ÔÚ[™ÛNˆœÚ[™ÛH‹ÝX›Nˆ™ÝX›HŸK]O^ÑXÚY[Ý\Îˆ™XÚY[Ý\È‹]™\™Ü™Y[Žˆ™]™\™Ü™Y[ˆŸNÝ˜\ˆšXÛ\ÜÞØÛÛœÝXÝÜŠ
^Ý\ËœÙYYL\Ë\O\]K‘XÚY[Ý\Ë\Ë˜˜\šÏ^Ý\Nˆ˜\šÌH‹X\ÎžØÛÛÜŽ›[[Î›[›Ü›X[›[›ÝYÚ™\ÜÎ›[K[ŒMÍÍÌŒMK›]ÚY[™ÎˆLK^\™YˆL^\™TØØ[NžÞŒKNŒ__K\Ë˜œ˜[˜Ú^Û]™[ÎŒË[™ÛNžÌNÌŽŒÎŒKÚ[™[ŽžÌËNËŽ_K›Ü˜ÙNžÙ\™XÝ[ÛŽžÞŒNŒKŽŒKÝ™[™Ý‹Œ_KÛ˜\›[™\ÜÎžÌ‹ŒMKN‹Œ‹Ž‹ŒËÎ‹ŒŸK[™ÝžÌŒŒNŒŒŽŒLÎŒ_K˜Y]\ÎžÌŒKKN‹ËŽ‹ËÎ‹ßKÙXÝ[ÛœÎžÌŒL‹NŒLŽŽÎŸKÙYÛY[ÎžÌŽN‹ŽÎŒßKÝ\žÌN‹Ž‹ŒËÎ‹ŒßK\\ŽžÌ‹ËN‹ËŽ‹ËÎ‹ßKÚ\ÝžÌŒNŒŽŒÎŒ_K\Ë›X]™\Ï^Ý\Nˆ›ØZÈ‹X\›[š[›Ø\™”š‘ÝX›K[™ÛNŒLÛÝ[ŒKÝ\ŒÚ^™NŒ‹KÚ^™U˜\šX[˜ÙN‹Ë[ŒMÍÍÌŒMK[U\Ý‹K›Ý[™Y›Ü›X[ÎˆLK\Ë™[\Ï^Ù[˜X›YˆLKÜÚ][ÛŽžÞŒNŒŽ‹LŸKÚYŒLZYÚŒŒÜXÚ[™ÎŒ‹›Ü˜ÙNžÜÝ™[™Ý‹Œ‹X^\Ý[˜ÙNŒË˜[Ù™ŽŒ_KÞ[[™\”˜Y]\Î‹ŒKš\ÚX›NˆLÛÛÜŽŽLLÌNß_XÛÜJK]\Ê^Ù›ÜŠ]È[ˆJZYŠKš\ÓÝÛ”›Ü\JÊI‰š\ÓÝÛ”›Ü\JÊJ^Û]OYVÛ×NÚHOO[[	‰\[ÙˆOOH›Øš™XÝ‰‰šK˜ÛÛœÝXÝÜOOSØš™XÝÝ\Ë˜ÛÜJKÛ×JNÛ×OZ___NÝ˜\ˆ[OXÛ\ÜÈ^[™ÈÙ^ØÛÛœÝXÝÜŠJ^ÜÝ\\Š
K\Ë›˜[YOH•™[\È‹\Ë›Ü[ÛœÏYK\Ë›X]\šX[[[\ËšÞ[[™\‘Ù[Ï[[\ËÞ[[™\‘Ù[Ï[[YÙ[™\˜]J
^Û]O]\Ë›Ü[ÛœÎÝ\Ë™\ÜÜÙJ
K\Ë›X]\šX[[™]È[ŠØÛÛÜŽ™K˜ÛÛÜ‹›ÝYÚ™\ÜÎ‹ŽJK\ËšÞ[[™\‘Ù[Ï[™]È
K˜Þ[[™\”˜Y]\ËK˜Þ[[™\”˜Y]\ËKÚY
K\ËšÞ[[™\‘Ù[Ëœ›Ý]VŠX]”KÌŠK\ËÞ[[™\‘Ù[Ï[™]È
K˜Þ[[™\”˜Y]\ËK˜Þ[[™\”˜Y]\ËKšZYÚ
NÛ]SX]™›ÛÜŠKšZYÚÙKœÜXÚ[™ÊJÌNÙ›ÜŠ]OLÚOÚJÊÊ^Û]ZJ™KœÜXÚ[™ËÏ[™]ÈYJ\ËšÞ[[™\‘Ù[Ë\Ë›X]\šX[
NÜËœÜÚ][Û‹œÙ]
KœÜÚ][Û‹žKœÜÚ][Û‹žJÜ‹KœÜÚ][Û‹žŠK\Ë˜Y
Ê_[]ÏSX]™›ÛÜŠKÚYÙKœÜXÚ[™ÊJÌNÙ›ÜŠ]OLÚOÎÚJÊÊ^Û]KYKÚYÌŠÚJ™KœÜXÚ[™ËÏ[™]ÈYJ\ËÞ[[™\‘Ù[Ë\Ë›X]\šX[
NÜËœÜÚ][Û‹œÙ]
KœÜÚ][Û‹ž
Ü‹KœÜÚ][Û‹žJÙKšZYÚÌ‹KœÜÚ][Û‹žŠK\Ë˜Y
Ê__YÙ]™X\™\ÝÚ[
J^Û]]\Ë›Ü[ÛœËÏ]œÜÚ][Û‹žO]œÜÚ][Û‹žK]œÜÚ][Û‹ž‹Ï[Ë]ÚYÌ‹O[ÊÝÚYÌ‹ÏZKZJÝšZYÚSX]›X^
ËX]›Z[ŠKKž
JKSX]›X^
ËX]›Z[ŠKžJJKSX]œ›Ý[™

XÊKÝœÜXÚ[™ÊJœÜXÚ[™ÊØËOSX]›X^
ËX]›Z[ŠŠJKSX]œ›Ý[™

\ÊKÝœÜXÚ[™ÊJœÜXÚ[™ÊÜËÏSX]›X^
ËX]›Z[ŠK
JKO[™]ÈJKŠKO[™]ÈJËŠKYK™\Ý[˜ÙUÊJKÏYK™\Ý[˜ÙUÊJNÜ™]\›ˆÏÛN_Y\ÜÜÙJ
^Ý\Ë˜Ú[™[‹™›Ü‘XXÚ
OOžÙK™Ù[ÛY]žI‰ŠK™Ù[ÛY]žO[[
_JK\Ë˜ÛX\Š
K\ËšÞ[[™\‘Ù[É‰Š\ËšÞ[[™\‘Ù[Ë™\ÜÜÙJ
K\ËšÞ[[™\‘Ù[Ï[[
K\ËÞ[[™\‘Ù[É‰Š\ËÞ[[™\‘Ù[Ë™\ÜÜÙJ
K\ËÞ[[™\‘Ù[Ï[[
K\Ë›X]\šX[	‰Š\Ë›X]\šX[™\ÜÜÙJ
K\Ë›X]\šX[[[
__NÝ˜\ˆ›OXÛ\ÜÈˆ^[™ÈÙ^Ü›™ÎÛÜ[ÛœÎØœ˜[˜Ú]Y]YOV×NØÛÛœÝXÝÜŠO[™]Èš
^ÜÝ\\Š
K\Ë›˜[YOH•™YH‹\Ë˜œ˜[˜Ú\ÓY\Ú[™]ÈYK\Ë›X]™\ÓY\Ú[™]ÈYK\Ë™[\ÓY\Ú[[\Ë›Ù[[\ËœÚÙ[]Û[[\Ë˜Y
\Ë˜œ˜[˜Ú\ÓY\Ú
K\Ë˜Y
\Ë›X]™\ÓY\Ú
K\Ë›Ü[ÛœÏY_]\]JJ^Û]]\Ë›X]™\ÓY\Ú›X]\šX[\Ù\‘]KœÚY\ŽÝ	‰Š[šY›Ü›\ËU[YK˜[YOYJ_[ØY™\Ù]
J^Ý›ÝÈ\œ›ÜŠ”™\Ù]È\™H›Ý[™YŠ_[ØYœ›ÛRœÛÛŠJ^Ý\Ë›Ü[ÛœË˜ÛÜJJK\Ë™Ù[™\˜]J
_\Ý]XÈY˜][Ñ]™[ÏVÞÙ\Ý[˜ÙNŒ]Z[žß_KÙ\Ý[˜ÙNŒL\Ý\™\Ú\Î‹ŒK]Z[žÜÙXÝ[Û”ÝšYNŒËÙYÛY[˜XÝÜŽ‹ÍKXY”ÝšYNŒ‹XY”ØØ[NŒKŒ__KÙ\Ý[˜ÙNŒL\Ý\™\Ú\Î‹ŒK]Z[žÜÙXÝ[Û”ÝšYN‹ÙYÛY[˜XÝÜŽ‹XY”ÝšYNŒ‹XY”ØØ[NŒKŒËš[›Ø\™”š”Ú[™Û__WNÙÙ[™\˜]J
^Ý\ËˆÛÊ
K\ËˆÝ

NÛ]O]\ËˆÛŠ
NÝ\Ë˜œ˜[˜Ú\ÏYK˜œ˜[˜Ú\Ë\Ë›X]™\ÏYK›X]™\Ë\Ë˜Ü™X]Pœ˜[˜Ú\ÑÙ[ÛY]žJ
K\Ë˜Ü™X]SX]™\ÑÙ[ÛY]žJ
K\Ë˜Ü™X]U™[\Ê
_YÙ[™\˜]SÑÊO[‹™Y˜][Ñ]™[Ê^Ý\ËˆÛÊ
K\ËˆÝ

NÛ]]\ËˆÜŠ
KÏ]\ËˆÜÊ
NÝ\Ë›Ù[™]ÈŒ\Ë›Ù›˜[YOH•™YSÑ‹Ë‹‹™WKœÛÜ

‹ÊOOŠ‹™\Ý[˜ÙOÏÌ
KJË™\Ý[˜ÙOÏÌ
JK™›Ü‘XXÚ

‹ÊOOžÛ]O]\ËˆÛŠ‹™]Z[ÏÞßJKËÜÏOOLÊ\Ë˜œ˜[˜Ú\ÏXK˜œ˜[˜Ú\Ë\Ë›X]™\ÏXK›X]™\ËÏ]\Ë˜œ˜[˜Ú\ÓY\Ú]\Ë›X]™\ÓY\ÚË™Ù[ÛY]žK™\ÜÜÙJ
KË›X]\šX[™\ÜÜÙJ
K™Ù[ÛY]žK™\ÜÜÙJ
K›X]\šX[™\ÜÜÙJ
JNŠÏ[™]ÈYK[™]ÈYJKË™Ù[ÛY]žO]\ËˆÙJK˜œ˜[˜Ú\ÊKË›X]\šX[]™Ù[ÛY]žO]\ËˆÙJK›X]™\ÊK›X]\šX[[ÎÙ›ÜŠ]Ù–ØËJY˜Ø\ÝÚYÝÏHLœ™XÙZ]™TÚYÝÏHLÛ][™]ÈÙNÚ˜Y
Ë
K\Ë›Ù˜Y]™[
‹™\Ý[˜ÙOÏÌ‹š\Ý\™\Ú\ÏÏÌ
_JK\Ë˜Y
\Ë›Ù
K\Ë˜Ü™X]U™[\Ê
_XÜ™X]QÙ[ÛY]žJO^ßJ^Ý\ËœÚÙ[]ÛŸ\ËˆÝ

NÛ]]\ËˆÛŠJNÜ™]\›žØœ˜[˜Ú\Î\ËˆÙJ˜œ˜[˜Ú\ÊKX]™\Î\ËˆÙJ›X]™\Ê__HÛÊ
^Ý\Ë›Ù	‰Š\Ë›Ù›]™[Ë™›Ü‘XXÚ
OOžÙ›ÜŠ]ÙˆK›Øš™XÝ˜Ú[™[Š]OO]\Ë˜œ˜[˜Ú\ÓY\ÚOO]\Ë›X]™\ÓY\Ú™Ù[ÛY]žK™\ÜÜÙJ
_JK\Ëœ™[[Ý™J\Ë›Ù
K\Ë›Ù[[\Ë˜Y
\Ë˜œ˜[˜Ú\ÓY\Ú\Ë›X]™\ÓY\Ú
J_HÝ

^Ù›ÜŠ\ËœÚÙ[]Û^Øœ˜[˜Ú\Î–×KX]™\Î–×_K\Ëœ›™Ï[™]È
\Ë›Ü[ÛœËœÙYY
K\Ë˜œ˜[˜Ú]Y]YKœ\Ú
™]ÈJ™]ÈK™]ÈË\Ë›Ü[ÛœË˜œ˜[˜Ú›[™ÝÌK\Ë›Ü[ÛœË˜œ˜[˜Úœ˜Y]\ÖÌK\Ë›Ü[ÛœË˜œ˜[˜ÚœÙXÝ[ÛœÖÌK\Ë›Ü[ÛœË˜œ˜[˜ÚœÙYÛY[ÖÌJJNÝ\Ë˜œ˜[˜Ú]Y]YK›[™ÝŒÊ^Û]O]\Ë˜œ˜[˜Ú]Y]YKœÚY

NÝ\ËˆØJJ__HÛŠO^ßJ^Û]SX]›X^
KX]™›ÛÜŠKœÙXÝ[Û”ÝšYOÏÌJJKÏYKœÙYÛY[˜XÝÜÏÌKOSX]›X^
KX]™›ÛÜŠK›XY”ÝšYOÏÌJJKYK›XY”ØØ[OÏÌKÏYK˜š[›Ø\™ÏÝ\Ë›Ü[ÛœË›X]™\Ë˜š[›Ø\™O^Ý™\Î–×K›Ü›X[Î–×K[™XÙ\Î–×K]œÎ–×KÚ[™˜XÝÜŽ–×_KÏ^Ý™\Î–×K›Ü›X[Î–×K[™XÙ\Î–×K]œÎ–×_NÙ›ÜŠ]Ùˆ\ËœÚÙ[]Û‹˜œ˜[˜Ú\Ê]\ËˆÛ
KÊNÙ›ÜŠ]LÛ\ËœÚÙ[]Û‹›X]™\Ë›[™ÝÛ
ÏZJ]\ËˆØÊË\ËœÚÙ[]Û‹›X]™\ÖÛK‹ÊNÜ™]\›žØœ˜[˜Ú\Î˜KX]™\Î˜ß_HØJJ^Û]YK›ÜšY[][Û‹˜ÛÛ™J
KÏYK›ÜšYÚ[‹˜ÛÛ™J
KOYK›[™ÝÙKœÙXÝ[ÛÛÝ[Ê\Ë›Ü[ÛœË\OOOH‘XÚY[Ý\ÈÝ\Ë›Ü[ÛœË˜œ˜[˜Ú›]™[ËLNŒJKV×NÙ›ÜŠ]ÏLÜÏYKœÙXÝ[ÛÛÝ[ÜÊÊÊ^Û]OYKœ˜Y]\ÎÜÏOOYKœÙXÝ[ÛÛÝ[	‰™K›]™[OO]\Ë›Ü[ÛœË˜œ˜[˜Ú›]™[ÏØOKŒN\Ë›Ü[ÛœË\OOO\]K‘XÚY[Ý\ÏØJLK]\Ë›Ü[ÛœË˜œ˜[˜Ú\\–ÙK›]™[JŠËÙKœÙXÝ[ÛÛÝ[
N\Ë›Ü[ÛœË\OOO\]K‘]™\™Ü™Y[‰‰ŠJLK\ËÙKœÙXÝ[ÛÛÝ[
K‹œ\Ú
ÛÜšYÚ[Ž›Ë˜ÛÛ™J
KÜšY[][ÛŽ˜ÛÛ™J
K˜Y]\Î˜_JKË˜Y
™]ÈJK
K˜\Q][\Š
JNÛ]ÏSX]›X^
KKÓX]œÜ\
JJJ\Ë›Ü[ÛœË˜œ˜[˜Ú™Û˜\›[™\ÜÖÙK›]™[NÝž
Ï]\Ëœ›™Ëœ˜[™ÛJËXÊKžŠÏ]\Ëœ›™Ëœ˜[™ÛJËXÊNÛ][™]È]

KœÙ]œ›ÛQ][\Š
K[™]È]

KœÙ]œ›ÛP^\Ð[™ÛJ™]ÈJK
K\Ë›Ü[ÛœË˜œ˜[˜ÚÚ\ÝÙK›]™[JNÛ›][\J
NÛ][™]ÈJK
K˜\T]X]\›š[ÛŠ
K[™]ÈJ
K˜ÛÜJ\Ë›Ü[ÛœË˜œ˜[˜Ú™›Ü˜ÙK™\™XÝ[ÛŠK››Ü›X[^™J
KO[™]ÈJ
K˜Ü›ÜÜÕ™XÝÜœÊŠK]K›[™Ý

NÚYŠŒYKMŠ^ÝK™]šYTØØ[\Š
NÛ]ÏSX]˜][ŒŠ™Ý
ŠJKO]\Ë›Ü[ÛœË˜œ˜[˜Ú™›Ü˜ÙKœÝ™[™ÝØKOSX]›X^
YËX]›Z[ŠËJJNÛœ™[][\J™]È]

KœÙ]œ›ÛP^\Ð[™ÛJKJJ_ZYŠ\Ë›Ü[ÛœË™[\Ë™[˜X›Y
^Û]Ï]\Ë˜Ø[Ý[]U™[\Ñ›Ü˜ÙJËJNÚYŠÊ^Û]O[™]È]

KœÙ]œ›ÛU[š]™XÝÜœÊ™]ÈJK
KË™\™XÝ[ÛŠNÛœ›Ý]UÝØ\™ÊKËœÝ™[™Ý
__]œÙ]œ›ÛT]X]\›š[ÛŠ
_ZYŠ\ËœÚÙ[]Û‹˜œ˜[˜Ú\Ëœ\Ú
ÜÙXÝ[ÛœÎœ‹ÙYÛY[ÛÝ[™KœÙYÛY[ÛÝ[˜\ÙT˜Y]\Î™Kœ˜Y]\ßJK\Ë›Ü[ÛœË\OOOH™XÚY[Ý\ÈŠ^Û]Ï\–Ü‹›[™ÝLWNÙK›]™[\Ë›Ü[ÛœË˜œ˜[˜Ú›]™[ÏÝ\Ë˜œ˜[˜Ú]Y]YKœ\Ú
™]ÈJË›ÜšYÚ[‹Ë›ÜšY[][Û‹\Ë›Ü[ÛœË˜œ˜[˜Ú›[™ÝÙK›]™[
ÌWKËœ˜Y]\ËK›]™[
ÌKKœÙXÝ[ÛÛÝ[KœÙYÛY[ÛÝ[
JN\ËˆÚJË›ÜšYÚ[‹Ë›ÜšY[][ÛŠ_YK›]™[OO]\Ë›Ü[ÛœË˜œ˜[˜Ú›]™[ÏÝ\Ë™Ù[™\˜]SX]™\ÊŠN™K›]™[\Ë›Ü[ÛœË˜œ˜[˜Ú›]™[É‰\Ë™Ù[™\˜]PÚ[œ˜[˜Ú\Ê\Ë›Ü[ÛœË˜œ˜[˜Ú˜Ú[™[–ÙK›]™[KK›]™[
ÌKŠ_YÙ[™\˜]PÚ[œ˜[˜Ú\ÊKÊ^Û]O]\Ëœ›™Ëœ˜[™ÛJ
K]\Ë›Ü[ÛœË˜œ˜[˜ÚœÝ\ÝKÏJK\ŠKÙKO]\ËœÚY™›Y[™XÙ\ÊJNÙ›ÜŠ]ÏLØÏNØÊÊÊ^Û]\ŠÊÊÝ\Ëœ›™Ëœ˜[™ÛJ
JJœËSX]™›ÛÜŠ
ŠË›[™ÝLJJKŽÙ[ÖÚKOO[Ë›[™ÝLOÙY™[ÖÚ
ÌWNÛ]OJZÊË›[™ÝLJJKÊKÊË›[™ÝLJJK[™]ÈJ
K›\œ™XÝÜœÊ›ÜšYÚ[‹‹›ÜšYÚ[‹JKÏ]\Ë›Ü[ÛœË˜œ˜[˜Úœ˜Y]\ÖÝJŠ
K]JJ™œ˜Y]\ÊÝJ™‹œ˜Y]\ÊKO[™]È]

KœÙ]œ›ÛQ][\Š›ÜšY[][ÛŠKO[™]È]

KœÙ]œ›ÛQ][\Š‹›ÜšY[][ÛŠK[™]ÈÊ
KœÙ]œ›ÛT]X]\›š[ÛŠKœÛ\œ
KJJKÏ]\Ëœ›™Ëœ˜[™ÛJKKJKLŠ“X]”JŠJÊVØ×JÝÊKÙJKO[™]È]

KœÙ]œ›ÛP^\Ð[™ÛJ™]ÈJK
K\Ë›Ü[ÛœË˜œ˜[˜Ú˜[™ÛVÝKÊNÓX]”JJKO[™]È]

KœÙ]œ›ÛP^\Ð[™ÛJ™]ÈJK
KŠKÏ[™]È]

KœÙ]œ›ÛQ][\ŠŠKÏ[™]ÈÊ
KœÙ]œ›ÛT]X]\›š[ÛŠË›][\JK›][\JJJJK]\Ë›Ü[ÛœË˜œ˜[˜Ú›[™ÝÝJŠ\Ë›Ü[ÛœË\OOO\]K‘]™\™Ü™Y[ÌK[ŒJNÝ\Ë˜œ˜[˜Ú]Y]YKœ\Ú
™]ÈJËË\Ë›Ü[ÛœË˜œ˜[˜ÚœÙXÝ[ÛœÖÝK\Ë›Ü[ÛœË˜œ˜[˜ÚœÙYÛY[ÖÝJJ__YÙ[™\˜]SX]™\ÊJ^Û]]\Ëœ›™Ëœ˜[™ÛJ
KÏ]\Ë›Ü[ÛœË›X]™\Ë˜ÛÝ[O]\Ë›Ü[ÛœË›X]™\ËœÝ\JKZJKÛËÏ]\ËœÚY™›Y[™XÙ\ÊÊNÙ›ÜŠ]OLØOÎØJÊÊ^Û]ÏZJÊJÝ\Ëœ›™Ëœ˜[™ÛJ
JJœ‹SX]™›ÛÜŠÊŠK›[™ÝLJJKÚYVÛKOOYK›[™ÝLOÙZ™YVÛ
ÌWNÛ]JË[ÊK›[™ÝLJJKÊKÊK›[™ÝLJJKO[™]ÈJ
K›\œ™XÝÜœÊ›ÜšYÚ[‹›ÜšYÚ[‹ŠK[™]È]

KœÙ]œ›ÛQ][\Š›ÜšY[][ÛŠKÏ[™]È]

KœÙ]œ›ÛQ][\Š›ÜšY[][ÛŠKO[™]ÈÊ
KœÙ]œ›ÛT]X]\›š[ÛŠËœÛ\œ
ŠJKO]\Ëœ›™Ëœ˜[™ÛJKKJKLŠ“X]”JŠ
ÊÖØWJÐJKÛÊKÏ[™]È]

KœÙ]œ›ÛP^\Ð[™ÛJ™]ÈJK
K\Ë›Ü[ÛœË›X]™\Ë˜[™ÛKÊNÓX]”JJK[™]È]

KœÙ]œ›ÛP^\Ð[™ÛJ™]ÈJK
KŠKO[™]È]

KœÙ]œ›ÛQ][\ŠJKO[™]ÈÊ
KœÙ]œ›ÛT]X]\›š[ÛŠK›][\J‹›][\JÊJJNÝ\ËˆÚJKJ__HÚJK
^Û]Ï]\Ë›Ü[ÛœË›X]™\ËœÚ^™JŠJÝ\Ëœ›™Ëœ˜[™ÛJ\Ë›Ü[ÛœË›X]™\ËœÚ^™U˜\šX[˜ÙK]\Ë›Ü[ÛœË›X]™\ËœÚ^™U˜\šX[˜ÙJJNÝ\ËœÚÙ[]Û‹›X]™\Ëœ\Ú
ÛÜšYÚ[Ž™K˜ÛÛ™J
KÜšY[][ÛŽ˜ÛÛ™J
KÚ^™N›ßJ_HØÊKËJ^Û]YK™\Ë›[™ÝÌËÛÜšYÚ[ŽœËÜšY[][ÛŽ˜_O]Ï]œÚ^™J›ËXËXËYOžÛ]OVÛ™]ÈJ[Ì‹
K™]ÈJ[Ì‹
K™]ÈJÌ‹
K™]ÈJÌ‹
WK›X\
O˜‹˜\Q][\Š™]ÈÊ‹
JK˜\Q][\ŠJK˜Y
ÊJNÙK™\Ëœ\Ú
VÌKžVÌKžKVÌKž‹VÌWKžVÌWKžKVÌWKž‹VÌ—KžVÌ—KžKVÌ—Kž‹VÌ×KžVÌ×KžKVÌ×KžŠNÛ][™]ÈJJK˜\Q][\ŠJKÏ]\Ë›Ü[ÛœË›X]™\Ëœ›Ý[™Y›Ü›X[ËOYÏÛ™]ÈJ
K˜ÛÜJ
K˜Y
VÌJKœÝXŠÊK››Ü›X[^™J
NœOYÏÛ™]ÈJ
K˜ÛÜJ
K˜Y
VÌWJKœÝXŠÊK››Ü›X[^™J
NœYÏÛ™]ÈJ
K˜ÛÜJ
K˜Y
VÌ—JKœÝXŠÊK››Ü›X[^™J
NœÏYÏÛ™]ÈJ
K˜ÛÜJ
K˜Y
VÌ×JKœÝXŠÊK››Ü›X[^™J
NœÙK››Ü›X[Ëœ\Ú
KžKžKKž‹KžKžKKž‹‹ž‹žK‹ž‹ËžËžKËžŠKK]œËœ\Ú
KKKJKKš[™XÙ\Ëœ\Ú
‹ŠÌKŠÌ‹‹ŠÌ‹ŠÌÊKŠÏMNÙ

KOOOTš‘ÝX›I‰™
X]”KÌŠ_\ÚY™›Y[™XÙ\ÊJ^Û]P\œ˜^K™œ›ÛJÛ[™Ý™_K
ËJOOšJNÙ›ÜŠ]ÏYKLNÛÏŒÛËKJ^Û]OSX]™›ÛÜŠ\Ëœ›™Ëœ˜[™ÛJ
JŠÊÌJJNÖÝÛ×KÚWWOVÝÚWKÛ×W_\™]\›ˆHÛ
KËJ^Û]ÜÙXÝ[ÛœÎœ‹ÙYÛY[ÛÝ[œË˜\ÙT˜Y]\Î˜_O]ÏSX]›X^
ËX]œ›Ý[™
ÊšJJKSX]›X^
KX]œ›Ý[™
J\Ë›Ü[ÛœË˜˜\šË^\™TØØ[Kž
JKV×NÙ›ÜŠ]OLÐO‹›[™ÝÐJÏ[ÊZœ\Ú
–ÐWJNÊ‹›[™ÝLJI[ÈOOL	‰šœ\Ú
–Ü‹›[™ÝLWJNÛ]YK™\Ë›[™ÝÌÎÙ›ÜŠ]OLÐO›[™ÝÐJÊÊ^Û]ZÐWKÎÙ›ÜŠ]LØÎØŠÊÊ^Û]OLŠ“X]”J˜‹ØËO[™]ÈJX]˜ÛÜÊJKX]œÚ[ŠJJK›][\TØØ[\Š‹œ˜Y]\ÊK˜\Q][\Š‹›ÜšY[][ÛŠK˜Y
‹›ÜšYÚ[ŠKÏ[™]ÈJX]˜ÛÜÊJKX]œÚ[ŠJJK˜\Q][\Š‹›ÜšY[][ÛŠK››Ü›X[^™J
KÏ[™]ÈYJ‹ØÊ›ILOOLÌŒJNÙK™\Ëœ\Ú
‹‹“Øš™XÝ˜[Y\ÊJJKK››Ü›X[Ëœ\Ú
‹‹“Øš™XÝ˜[Y\ÊÊJKK]œËœ\Ú
‹‹“Øš™XÝ˜[Y\ÊÊJKOOL	‰ŠÏ^Ý™\^“K›Ü›X[”Ë]Ž—ßJ_YK™\Ëœ\Ú
‹‹“Øš™XÝ˜[Y\ÊË™\^
JKK››Ü›X[Ëœ\Ú
‹‹“Øš™XÝ˜[Y\ÊË››Ü›X[
JKK]œËœ\Ú
Ë]‹žJ_[]‹KËOXÊÌNÙ›ÜŠ]OLÐO›[™ÝLNÐJÊÊY›ÜŠ]LÝÎÝŠÊÊYY
ÐJ›JÝ‹OY
ÐJ›JÊŠÌJKYŠÛKÏ]JÛKKš[™XÙ\Ëœ\Ú
‹KKÊ_HÙJJ^Û][™]ÈÙNÜ™]\›ˆœÙ]]šX]JœÜÚ][Ûˆ‹™]È™J™]È›Ø]Ì\œ˜^JK™\ÊKÊJKœÙ]]šX]J››Ü›X[‹™]È™J™]È›Ø]Ì\œ˜^JK››Ü›X[ÊKÊJKœÙ]]šX]J]ˆ‹™]È™J™]È›Ø]Ì\œ˜^JK]œÊKŠJKœÙ][™^
™]È™J™]ÈZ[M\œ˜^JKš[™XÙ\ÊKJJK˜ÛÛ\]P›Ý[™[™ÔÜ\™J
KHÜŠ
^Û]O[™]È[ŠÛ˜[YNˆ˜œ˜[˜Ú\È‹›]ÚY[™Î\Ë›Ü[ÛœË˜˜\šË™›]ÚY[™ËÛÛÜŽ›™]ÈÙJ\Ë›Ü[ÛœË˜˜\šË[
KY][™\ÜÎŒ›ÝYÚ™\ÜÎŒ_JNÚYŠ\Ë›Ü[ÛœË˜˜\šË^\™Y
^Û]]\Ë›Ü[ÛœË˜˜\šË^\™TØØ[KÏ]\Ë›Ü[ÛœË˜˜\šË›X\ËO\OœÊ‹Ü˜\Ï]\‹‹Ü˜\]\‹‹œ™\X]žLK‹œ™\X]žOLKÝžKŠN›[ÛË˜ÛÛÜ‰‰ŠK›X\ZJË˜ÛÛÜŠJKË˜[É‰ŠK˜[ÓX\ZJË˜[ÊJKË››Ü›X[	‰ŠK››Ü›X[X\ZJË››Ü›X[
JKËœ›ÝYÚ™\ÜÉ‰ŠKœ›ÝYÚ™\ÜÓX\ZJËœ›ÝYÚ™\ÜÊKK›Y][™\ÜÓX\YKœ›ÝYÚ™\ÜÓX\
_\™]\›ˆ_XÜ™X]Pœ˜[˜Ú\ÑÙ[ÛY]žJ
^Ý\Ë˜œ˜[˜Ú\ÓY\Ú™Ù[ÛY]žK™\ÜÜÙJ
K\Ë˜œ˜[˜Ú\ÓY\Ú™Ù[ÛY]žO]\ËˆÙJ\Ë˜œ˜[˜Ú\ÊK\Ë˜œ˜[˜Ú\ÓY\Ú›X]\šX[™\ÜÜÙJ
K\Ë˜œ˜[˜Ú\ÓY\Ú›X]\šX[]\ËˆÜŠ
K\Ë˜œ˜[˜Ú\ÓY\Ú˜Ø\ÝÚYÝÏHL\Ë˜œ˜[˜Ú\ÓY\Úœ™XÙZ]™TÚYÝÏHLHÜÊ
^Û]O[™]È[ŠÛ˜[YNˆ›X]™\È‹X\\Ë›Ü[ÛœË›X]™\Ë›X\ÏÛ[ÛÛÜŽ›™]ÈÙJ\Ë›Ü[ÛœË›X]™\Ë[
KÚYNœÝ[U\Ý\Ë›Ü[ÛœË›X]™\Ë˜[U\ÝY][™\ÜÎŒ›ÝYÚ™\ÜÎŒK]\š[™ÎˆLJNÜ™]\›ˆK›Û™Y›Ü™PÛÛ\[O]OžÝ[šY›Ü›\ËU[YO^Ý˜[YNŒK[šY›Ü›\ËUÚ[™Ý™[™Ý^Ý˜[YN›™]ÈJKJ_K[šY›Ü›\ËUÚ[™œ™\]Y[˜ÞO^Ý˜[YN‹_K[šY›Ü›\ËUÚ[™ØØ[O^Ý˜[YNÌK[šY›Ü›\ËPÝ\ÝÛS›Ü›X[Ï^Ý˜[YN\Ë›Ü[ÛœË›X]™\Ëœ›Ý[™Y›Ü›X[ßK™\^ÚY\Xˆ[šY›Ü›H›Ø]U[YNÂˆ[šY›Ü›H™XÌÈUÚ[™Ý™[™ÝÂˆ[šY›Ü›H›Ø]UÚ[™œ™\]Y[˜ÞNÂˆ[šY›Ü›H›Ø]UÚ[™ØØ[NÂˆ
Ý™\^ÚY\‹™\^ÚY\]™\^ÚY\‹œ™\XÙJ›ÚYXZ[Š
HÈ‹ˆËÈÓÓÚ[\^›Ú\ÙHÑˆËÈÛÝ\˜ÙNˆÎ‹ËÙÚ]X‹˜ÛÛKØ\Ú[XKÝÙX™Û[›Ú\ÙB‚ˆ™XÌÈ[ÙŽJ™XÌÈ
HÂˆ™]\›ˆH›ÛÜŠ
ˆ
KŒÈŽKŒ
JH
ˆŽKŒÂˆB‚ˆ™XÍ[ÙŽJ™XÍ
HÂˆ™]\›ˆH›ÛÜŠ
ˆ
KŒÈŽKŒ
JH
ˆŽKŒÂˆB‚ˆ™XÍ\›]]J™XÍ
HÂˆ™]\›ˆ[ÙŽJ


ŒÍŒ
JÌKŒ
Jž
NÂˆB‚ˆ™XÍ^[Ü’[”Ü\
™XÍŠHÂˆ™]\›ˆKÎLŽŽLMMNHHŽLÍÌÍÌŒMLÌM
ˆŽÂˆB‚ˆ™XÌÈ˜YJ™XÌÈ
HÂˆ™]\›ˆ


Š
Š
‹ŒLMKŒ
JÌLŒ
NÂˆB‚ˆËÈÛ\ÜÚXÈÚ[\^›Ú\ÙHÑˆ›Ø]Ú[\^Ê™XÌÈŠHÂˆÛÛœÝ™XÌˆÈH™XÌŠKŒÍ‹ŒKŒÌËŒ
NÂˆÛÛœÝ™XÍH™XÍ
ŒKKŒ‹Œ
NÂ‚ˆËÈš\œÝÛÜ›™\‚ˆ™XÌÈHH›ÛÜŠˆ
ÈÝ
‹Ëž^^JH
NÂˆ™XÌÈHˆHH
ÈÝ
KËž
NÂ‚ˆËÈÝ\ˆÛÜ›™\œÂˆ™XÌÈÈHÝ\
ž^žž^ŠNÂˆ™XÌÈHKŒHÎÂˆ™XÌÈLHHZ[ŠËž^‹žžH
NÂˆ™XÌÈLˆHX^
Ëž^‹žžH
NÂ‚ˆËÈHHˆ
ÈŒ
ˆÈˆ™XÌÈHHHLH
ÈËžÂˆ™XÌÈˆHHLˆ
ÈËž^^NÈËÈ‹Œ
ˆËžHKÌÈHËžBˆ™XÌÈÈHHž^^NÈËÈLKŒ
ÈËŒ
ˆËžHLB‚ˆËÈ\›]]][ÛœÂˆHH[ÙŽJJNÂˆ™XÍH\›]]J\›]]J\›]]JˆKžˆ
È™XÍ
ŒLKž‹L‹ž‹KŒ
JBˆ
ÈKžH
È™XÍ
ŒLKžKL‹žKKŒ
JHˆ
ÈKž
È™XÍ
ŒLKžL‹žKŒ
JNÂ‚ˆËÈÜ˜YY[ÎˆÞÈÚ[ÈÝ™\ˆHÜ]X\™KX\YÛÈ[ˆØÝZY›Û‹‚ˆËÈHš[™ÈÚ^™HMÊŒMÈHŽH\ÈÛÜÙHÈHX\[™ÉÜÈÚ[™Ý[\š]K‚ˆ›Ø]—ÈHŒMŽMÌMŽMÎÈËÈKŒÍËŒˆ™XÌÈœÈH—È
ˆÞ^ˆHžžÂ‚ˆ™XÍˆHHKŒ
ˆ›ÛÜŠ
ˆœËžˆ
ˆœËžŠNÈËÈ[Ù
ÊÊB‚ˆ™XÍÈH›ÛÜŠˆ
ˆœËžŠNÂˆ™XÍWÈH›ÛÜŠˆHËŒ
ˆÈ
NÈËÈ[Ù
‹ŠB‚ˆ™XÍHÈ
›œËž
ÈœËž^^^NÂˆ™XÍHHWÈ
›œËž
ÈœËž^^^NÂˆ™XÍHKŒHXœÊ
HHXœÊJNÂ‚ˆ™XÍŒH™XÍ
žKKžH
NÂˆ™XÍŒHH™XÍ
žËKžÈ
NÂ‚ˆ™XÍÌH›ÛÜŠŒ
JŒ‹Œ
ÈKŒÂˆ™XÍÌHH›ÛÜŠŒJJŒ‹Œ
ÈKŒÂˆ™XÍÚH\Ý\
™XÍ
Œ
JNÂ‚ˆ™XÍLHŒžž]È
ÈÌžž]ÊœÚž^HÂˆ™XÍLHHŒKžž]È
ÈÌKžž]ÊœÚžžÝÈÂ‚ˆ™XÌÈÌH™XÌÊLžKž
NÂˆ™XÌÈÌHH™XÌÊLžËžJNÂˆ™XÌÈÌˆH™XÌÊLKžKžŠNÂˆ™XÌÈÌÈH™XÌÊLKžËÊNÂ‚ˆËÈ›Ü›X[\ÙHÜ˜YY[Âˆ™XÍ›Ü›HH^[Ü’[”Ü\
™XÍ
Ý
ÌÌ
KÝ
ÌKÌJKÝ
Ì‹ÌŠKÝ
ÌËÌÊJJNÂˆÌ
H›Ü›KžÂˆÌH
H›Ü›KžNÂˆÌˆ
H›Ü›KžŽÂˆÌÈ
H›Ü›KÎÂ‚ˆËÈZ^ÛÛšX][ÛœÈœ›ÛHH›Ý\ˆÛÜ›™\œÂˆ™XÍHHX^
ˆH™XÍ
Ý

KÝ
KJKÝ
‹ŠKÝ
ËÊJKŒ
NÂˆHHH
ˆNÂˆ™]\›ˆ‹Œ
ˆÝ
J›K™XÍ
Ý
Ì
KÝ
ÌKJKˆÝ
Ì‹ŠKÝ
ÌËÊH
H
NÂˆBˆˆ›ÚYXZ[Š
HØ
K™\^ÚY\]™\^ÚY\‹œ™\XÙJˆÚ[˜ÛYH›Ú™XÝÝ™\^ˆ‹ˆ™XÍ]”ÜÚ][ÛˆH™XÍ
˜[œÙ›Ü›YYKŒ
NÂ‚ˆ›Ø]Ú[™Ù™œÙ]H‹Œ
ˆËŒM
ˆÚ[\^Ê]”ÜÚ][Û‹ž^ˆÈUÚ[™ØØ[JNÂˆ™XÌÈÚ[™ÝØ^HH]‹žH
ˆUÚ[™Ý™[™Ý
ˆ
ˆH
ˆÚ[ŠU[YH
ˆUÚ[™œ™\]Y[˜ÞH
ÈÚ[™Ù™œÙ]
H
ÂˆŒÈ
ˆÚ[Š‹Œ
ˆU[YH
ˆUÚ[™œ™\]Y[˜ÞH
ÈKŒÈ
ˆÚ[™Ù™œÙ]
H
ÂˆŒˆ
ˆÚ[ŠKŒ
ˆU[YH
ˆUÚ[™œ™\]Y[˜ÞH
ÈKH
ˆÚ[™Ù™œÙ]
Bˆ
NÂˆ]”ÜÚ][Û‹ž^ˆ
ÏHÚ[™ÝØ^NÂ‚ˆ]”ÜÚ][ÛˆH[Ù[šY]ÓX]š^
ˆ]”ÜÚ][ÛŽÂˆÛÔÜÚ][ÛˆH›Ú™XÝ[Û“X]š^
ˆ]”ÜÚ][ÛŽÂˆ
K™œ˜YÛY[ÚY\X[šY›Ü›H›ÛÛPÝ\ÝÛS›Ü›X[ÎÂ˜
Ý™œ˜YÛY[ÚY\‹œ™\XÙJˆÚ[˜ÛYH›Ü›X[Ùœ˜YÛY[Ø™YÚ[ˆ‹›‹››Ü›X[Ùœ˜YÛY[Ø™YÚ[‹œ™\XÙJ››Ü›X[
H˜XÙQ\™XÝ[ÛŽÈ‹šYˆ
]PÝ\ÝÛS›Ü›X[ÊHÈ›Ü›X[
H˜XÙQ\™XÝ[ÛŽÈHŠJKØš™XÝ™Yš[™T›Ü\JK\Ù\‘]KœÚY\ˆ‹Ý˜[YNÛÛ™šYÝ\˜X›NˆL[[Y\˜X›NˆL_J_K_XÜ™X]SX]™\ÑÙ[ÛY]žJ
^Ý\Ë›X]™\ÓY\Ú™Ù[ÛY]žK™\ÜÜÙJ
K\Ë›X]™\ÓY\Ú™Ù[ÛY]žO]\ËˆÙJ\Ë›X]™\ÊK\Ë›X]™\ÓY\Ú›X]\šX[™\ÜÜÙJ
K\Ë›X]™\ÓY\Ú›X]\šX[]\ËˆÜÊ
K\Ë›X]™\ÓY\Ú˜Ø\ÝÚYÝÏHL\Ë›X]™\ÓY\Úœ™XÙZ]™TÚYÝÏHLXÜ™X]U™[\Ê
^Ý\Ë™[\ÓY\Ú	‰Š\Ëœ™[[Ý™J\Ë™[\ÓY\Ú
K\Ë™[\ÓY\Ú™\ÜÜÙJ
K\Ë™[\ÓY\Ú[[
K\Ë›Ü[ÛœË™[\Ë™[˜X›Y	‰\Ë›Ü[ÛœË™[\Ëš\ÚX›I‰Š\Ë™[\ÓY\Ú[™]È[J\Ë›Ü[ÛœË™[\ÊK\Ë™[\ÓY\Ú™Ù[™\˜]J
K\Ë˜Y
\Ë™[\ÓY\Ú
J_YÙ]™X\™\Ý™[\ÔÚ[
J^Û]]\Ë›Ü[ÛœË™[\ËÏ]œÜÚ][Û‹žO]œÜÚ][Û‹žK]œÜÚ][Û‹ž‹Ï[Ë]ÚYÌ‹O[ÊÝÚYÌ‹ÏZKZJÝšZYÚSX]›X^
ËX]›Z[ŠKKž
JKSX]›X^
ËX]›Z[ŠKžJJKSX]œ›Ý[™

XÊKÝœÜXÚ[™ÊJœÜXÚ[™ÊØËOSX]›X^
ËX]›Z[ŠŠJKSX]œ›Ý[™

\ÊKÝœÜXÚ[™ÊJœÜXÚ[™ÊÜËÏSX]›X^
ËX]›Z[ŠK
JKO[™]ÈJKŠKO[™]ÈJËŠKYK™\Ý[˜ÙUÊJKÏYK™\Ý[˜ÙUÊJNÜ™]\›ˆÏÛN_XØ[Ý[]U™[\Ñ›Ü˜ÙJK
^Û]Ï]\Ë›Ü[ÛœË™[\ËO]\Ë™Ù]™X\™\Ý™[\ÔÚ[
JKYK™\Ý[˜ÙUÊJNÚYŠ›Ë™›Ü˜ÙK›X^\Ý[˜Ù_ŒJ\™]\›ˆ[Û]Ï[™]ÈJ
KœÝX•™XÝÜœÊKJK››Ü›X[^™J
KOLKSX]œÝÊ‹ÛË™›Ü˜ÙK›X^\Ý[˜ÙKË™›Ü˜ÙK™˜[Ù™ŠKÏ[Ë™›Ü˜ÙKœÝ™[™Ý
˜KÝÜ™]\›žÙ\™XÝ[ÛŽœËÝ™[™Ý˜ß_YÙ]™\^ÛÝ[

^Ü™]\›Š\Ë˜œ˜[˜Ú\Ë™\Ë›[™Ý
Ý\Ë›X]™\Ë™\Ë›[™Ý
KÌßYÙ]šX[™ÛPÛÝ[

^Ü™]\›Š\Ë˜œ˜[˜Ú\Ëš[™XÙ\Ë›[™Ý
Ý\Ë›X]™\Ëš[™XÙ\Ë›[™Ý
KÌß_NÝ˜\žÜÚ[Ž’KÛÜÎ–]KN•[_OSX]PÏJ

OOžÚYŠ\
\™]\›ˆ[Û][™]ÈÛÎÛ‹˜ÛÛÜ”ÜXÙO][Ë‹˜[š\ÛÝ›ÜOM‹™Ù[™\˜]SZ\X\ÏHL‹›Z[‘š[\UZNÞÛ][™]È[XYÙNÝ›Û›ØYJ
OOžÛ‹™\ÜÜÙJ
K‹š[XYÙO]‹›™YYÕ\]OHLKœÜ˜ÏH^\™\ËÙ›ÛXYÙKÙXœŸ[]OYØÝ[Y[˜Ü™X]Q[[Y[
˜Ø[˜\ÈŠNÜ™]\›ˆKÚYYKšZYÚL‹‹š[XYÙOYK‹›™YYÕ\]OHLŸJJ
KÒ^Ø\Ú–ÌWK\Ü[Ž–ÌKWKØZÎ–Ì‹WK[™N–ÌK›ÜÜÛÛN–ÌKKÜ˜\ÜÎ–Ì‹_K›OKŒÏJ‹K
OOžÛ]ÛËWOQÒÛ—NÜ™]\›–ÊÊÑ›JÙJŠKLŠ‘›JJKÌË
JÑ›JÝ
ŠKLŠ‘›JJKÌ—_K’^ÛØZÎžØÙ[ˆ›ØZÈ‹ŒŒŽŒKKÚYÎ–ÍËWK[™Î–ÍNL—K[Ž–ÌMKWKÝ\–ËŒÍŒL—KÛ˜\›–ËŒËŒL‹ŒM—KXYŽËŽ‹\‹ŒLŸK\ÚžØÙ[ˆ˜\Ú‹ŒKŽŒKŒ‹ÚYÎ–ÎWK[™Î–Í‹K[Ž–ÌLËKÝ\–ËŒËŒMWKÛ˜\›–ËŒ‹ŒKŒL—KXYŽË‹Ž‹\‹ŒNK\Ü[ŽžØÙ[ˆ˜\Ü[ˆ‹ŒŽŒKŒKÚYÎ–ÎWK[™Î–ÍLK[Ž–ÌLKËKÝ\–ËŒ‹ŒL—KÛ˜\›–ËŒ‹ŒŒWKXYŽ‹‹Ž‹\‹ŒMŸK›ÜÜÛÛNžØÙ[ˆ˜›ÜÜÛÛH‹ŒLËKŽŒKŒÍKÚYÎ–ÍË—K[™Î–ÍŒ‹LK[Ž–ÌMK—KÝ\–ËŒËŒMKÛ˜\›–ËŒËŒMËŒ—KXYŽËŽ‹\‹ŒKÜ™XYžØÙ[ˆ˜\Ú‹ŒNKŽŒKÚYÎ–ÎK—K[™Î–ÍÌ—K[Ž–ÌMËWKÝ\–ËŒ‹KÛ˜\›–ËŒKŒL‹ŒL—KXYŽK‹ŽŽ\‹ŒKÛÛ[[ŽžØÙ[ˆ˜\Ú‹ŒÌŽ‹ŽMKÚYÎ–Ì×K[™Î–ÌÌK[Ž–ÍËË—KÝ\–ËŒKŒWKÛ˜\›–ËŒKŒKŒKXYŽKŽ\‹Œ_K[™NžØÙ[ˆœ[™H‹ŒÍŽŒKŒKÚYÎ–Í—K[™Î–ÌLK[Ž–ÌLËWKÝ\–ËŒM—KÛ˜\›–ËŒMKŒKXYŽKŒ‹ŽË\‹KŒ‹]™\™Ü™Y[ŽˆLK˜\™NžØÙ[›[ŒNKŽŒKËÚYÎ–ÎWK[™Î–ÍNMK[Ž–ÌMWKÝ\–ËŒËŒWKÛ˜\›–ËŒL‹ŒŽŒ×KXYŽŒŽŒ\‹Œ_NÙ[˜Ý[ÛˆR
‹J^Û]U’Û—KÏ[™]È›KO[Ë›Ü[ÛœË]šÚYË›[™ÝÏJKÊOO“Øš™XÝ™œ›ÛQ[šY\ÊÌK‹×K›X\
O–ÛVÛOÏØ×JJNÜ™]\›ˆKœÙYYYKK\O]™]™\™Ü™Y[È™]™\™Ü™Y[ˆŽˆ™XÚY[Ý\È‹Øš™XÝ˜\ÜÚYÛŠK˜œ˜[˜ÚÛ]™[Îœ‹[™ÛNœÊÌ‹‹˜[™×KÌ
KÚ[™[ŽœÊšÚYË
KÛ˜\›[™\ÜÎœÊ™Û˜\›ŒJK[™ÝœÊÝš
Š™]™\™Ü™Y[ÌNœŒOÜ‹LNŒJK‹‹›[—KŠK˜Y]\ÎœÊ™]™\™Ü™Y[ÖÝœ‹ŒÍN–Ýœ‹Œ‹—KŠKÙXÝ[ÛœÎœÊ™]™\™Ü™Y[ÖÎKN–ÍËK×KŠKÙYÛY[ÎœÊ™]™\™Ü™Y[ÖÍË×N–ÎK×KÊKÝ\œÊÌ‹‹œÝ\KŒJK\\ŽœÊËŒ‹‹×KÊKÚ\ÝœÊ×K
_JKK˜œ˜[˜Ú™›Ü˜ÙK™\™XÝ[Û^ÞŒNŒKŽŒKK˜œ˜[˜Ú™›Ü˜ÙKœÝ™[™Ý]\Øš™XÝ˜\ÜÚYÛŠK›X]™\ËØÛÝ[›‹Ý\™]™\™Ü™Y[ËŒLŽ‹Œ‹Ú^™N›XYŸKÚ^™U˜\šX[˜ÙN‹ŒÍK[™ÛN™]™\™Ü™Y[ÌÍ‹š[›Ø\™ˆ™ÝX›HŸJKË˜Ü™X]QÙ[ÛY]žJÛXY”ÝšYNŒYMŸJKÛË_Y[˜Ý[ÛˆÜŠ‹KÝ[›ÏHˆÙ™™™™™ˆ‹Ú^™NšOLKÛ›ÝÎœHLKYNœÏHLK›]˜OLX\œÚ˜ÏHL_O^ßJ^Û]ÛOTR
‹JK[œÚÙ[]Û‹˜œ˜[˜Ú\ËYœÛXÙJ
NÝÛœÚÙ[]Û‹˜œ˜[˜Ú\ÏY™š[\ŠÏOË˜˜\ÙT˜Y]\Ï‹ŒJN›œÚÙ[]Û‹˜œ˜[˜Ú\ÏY™š[\Š
Ë
OO‘OOLZ˜Ù[	‰Ë˜˜\ÙT˜Y]\Ï‹ŠNÛ]Øœ˜[˜Ú\ÎKX]™\ÎœO[˜Ü™X]QÙ[ÛY]žJÞÛXY”ÝšYNŒ_NžÜÙXÝ[Û”ÝšYNÙYÛY[˜XÝÜŽ‹XY”ÝšYN‹XY”ØØ[NŒKŽLKš[›Ø\™ˆœÚ[™ÛHŸJNÛœÚÙ[]Û‹˜œ˜[˜Ú\ÏYŽÛ]ÏV×KOV×KOV×KV×KÏV×KP\œ˜^Kš\Ð\œ˜^JÊOÛ™]ÈÙJ
KœÙ]‘ÐŠ‹‹›ÊN›™]ÈÙJÊKOZš
‹KOPÏO˜I‰ÏžOÞJÊË^JJ˜NËÏPÏO˜I‰ÏžOËŽŽŒKÏ[™]ÈÙJOOH˜˜\™HÈˆÍÎŽ›OOH˜\Ü[ˆÈˆØMNXÎŽˆˆÍ™XMˆŠKJË
OOžÛ]PË˜]šX]\ËœÜÚ][Û‹PË˜]šX]\Ë››Ü›X[OPË˜]šX]\Ë]‹PËš[™^Ù›ÜŠ]LÞ‹˜ÛÝ[ÞŠÊÊ^Û]P‹™Ù]
ŠKÏT™Ù]JŠNÚYŠËœ\Ú
™Ù]
ŠJšJ”ÊÊKJÊJšKLKŒ‹™Ù]ŠŠJšJ”ÊÊJKËœ\Ú
™Ù]
ŠK™Ù]JŠK™Ù]ŠŠJK
^Û]OJX]š[][
Œ‹MÍMÍŒJOŒ
KÍŽMMÌŽM‹JŽJËŒÍŠ’JJŠÎ
ËŒÊ“X]›Z[ŠKËÚš
JJŠŽJËŒŠ‘K™Ù]JŠJNÛKœ\Ú
‹œŠ“‹™Ê“
ŠÌN‹ŽMŠËŒ
’JK‹˜Š“
KKœ\Ú
‹‹‘Ê˜Ù[K™Ù]
ŠKK™Ù]JŠJJK‹œ\Ú

ÌLNŒL
JÊÏËŒÎŒ
J_Y[ÙHKœ\Ú
Ëœ‹Ë™ËË˜ŠKKœ\Ú

K‹œ\Ú
\Ë˜˜\šÊ__NÚYŠ
KLJK˜Ù[	‰ž
L
K
^Û]ÜÝ[NßOT›JËËKKŠNÙ›ÜŠ]LÑÎÑ
ÊÊ^Û]YJÑ
Œ‹ZœŠšKOXÏÖÖÍ‹LKŒNKÌË‹KŒÎKÌKŒËL—KÌ‹—WN–ÖÌËŒJ•LKŒ×KÌKÊ•ŒŒ‹ŒÍ
•KËŒŠ•KŒŠ•LJ•KËŒLŠ•‹Ê•ŒÌÊ•WNÐÊK›X\

Ð‹‹—JOO–Ë‹‹’ŠÌ‹KŠK—JKKÊ__\™]\›ˆMÊËËKKŠ_Y[˜Ý[ÛˆMÊ‹KËJ^Û][™]ÈÙNÙ›ÜŠ]ÜËK×[Ù–ÖÈœÜÚ][Ûˆ‹‹×KÈ››Ü›X[‹K×KÈ˜ÛÛÜˆ‹×KÈ]ˆ‹Ë—KÈ›X]‹KWWJ\‹œÙ]]šX]JË™]È™JKÊJNÜ™]\›ˆ‹\Ù\‘]KœÝÏHLŸY[˜Ý[ÛˆÛJ‹Ý[™OHˆÙ™™™™™ˆ‹[LK›ÝÙ\Ž›Ï[[YNšOHLKXš]]œHˆŸO^ßJ^Û]ÏV×KOV×KÏV×KV×KV×KP\œ˜^Kš\Ð\œ˜^JJOÛ™]ÈÙJ
KœÙ]‘ÐŠ‹‹™JN›™]ÈÙJJKJ‹Ë‹KKËËLÏL
OOžÛ]V]JŠJžKÌ‹RJŠJžKÌ‹VÝ‹QËËTKOVÝŠÑËÊÔKVÝ‹Q
ÞÊÓKËTKVÝŠÑ
ÞÊÓKÊÔNÙ›ÜŠ]Ô‹ËW[Ù–ÖÕKÑKKKÐ‹WKÐ‹WKÑKKKÞ‹KWWJ\Ëœ\Ú
‹‹”ŠKKœ\Ú
K
KËœ\Ú
Ëœ‹Ë™ËË˜ŠKœ\Ú
‹‹‘ÊËËJJKœ\Ú
OÌL‹ŒÎŒLŠ_NÙ›ÜŠ]LÝŽÝŠÊÊ^Û]ÏJŠ
KKJJËJŠ
KKJJËOJKŒMŠÛŠ
JŒKŒM
JO[Š
J•[KÏKŽ
ÛŠ
J‹ÏY˜ÛÛ™J
K›][\TØØ[\ŠÊNÙŠË‹K‹J
ÛŠ
KK™Ü˜\ÜÈ‹Ë
Š
KKJJ‹KŒÎJKŠË‹JÌKŒË‹ŒÊ
ÛŠ
KJ‹ŽL‹™Ü˜\ÜÈ‹Ë
Š
KKJJ‹KŒÎJ_[]ÝšNK›YNœ›ÜÙ]N™ßOT›JËKË
KO[™]ÈÙJˆÍNˆŠKO[™]ÈÙJˆØÌŽYMXˆŠNÚYŠOOH˜›ÙÈŸOOH›YXYÝÈŸOOH™œ›ÜÝŠ^Û]\OOH™œ›ÜÝ‹Ï\OOH˜›ÙÈŽÙ›ÜŠ]LØNØŠÊÊ^Û]OXŠŒ‹ORŠÌKŒKKKŠ
JŒKŽ
KÏJKŽ
ÛŠ
JŒKŽ
JŠËŒÎŒJKÏRŠKKŒÍ‹ÊK]ÏËŒMN‹ŒMKÏ]ÏÛNNÜ
KËJÌKMËŒMKŒL‹ÊK
KŠKKKŒÊ‹MJKJÌKMËŒLËÊNÛ]RŠËKKŒKTÊ‹Œ
NÜ
ËJÌKMËŒKÏÛ™]ÈÙJˆÎMÌˆŠN›™]ÈÙJˆÙYÎMÈŠJ__Y[ÙHYŠOOHœØÜXˆŸOOHœ[HŠ^Û]\OOHœØÜXˆŽÙ›ÜŠ]ÏLÝÏNÝÊÊÊ^Û]]ÊŒ‹OVÌKŒMËKOKM
ÌKŒŠŠËÎJNÙÊK‹KÍ‹KŒLJËKËŒMÎ‹ŒÌ‹™]ÈÙJÈˆÎYMÍÌˆŽˆˆÍŽNMÈŠK›][\TØØ[\ŠÌŠËJ›Š
JJ__Y[ÙHYŠOOH™™\›ˆŠY›ÜŠ]LÝÝŠÊÊ^Û]Ï]ŠŒ‹LKŒLÊÛŠ
JŒKŒMKOSOO’ŠÌKŒN
ØŠ“JŠ‹Í‹L‹ŒÊ“JKKËJ˜ŠNÙ›ÜŠ]OLÓOÎÓJÊÊ^Û]ÏSKÍËÏ^JÊK^JÊÌKÍÊNÝJËŠËÊÌKMËŒÍJKJNÙ›ÜŠ]ÈÙ–ËLKWJ^Û]RŠJÊËŒLMJKÊÐÊŒKŒLËŒÎKKŒŠ“KKŒJNÝJËJÊËŒJK™]ÈÙJÏÈˆÍMÎŒØˆŽˆˆÎØMÍÈŠKLËŒKÖËLKKÌKKÌWWJ___Y[ÙHYŠOOH˜\ÚŠY›ÜŠ]LÝNÝŠÊÊ^Û]Ï]ŠŒ‹ÙŠKŒLŠ–]JÊKKŒLŠ’JÊKÊÌKMË‹ŽKŽ
ÛŠ
JŒKŒL‹‰LÈ›ØZÈŽˆ˜\Ú‹™]ÈÙJˆØØØŽMÈŠK
–]JÊKKŒÌŠ_ZYŠÊY›ÜŠ]LÝŽÝŠÊÊ^Û]ÏJŠ
KKJJJŠ
KKJJOLKŠÛŠ
J‹Í‹OKŒMŠÛŠ
J‹ŒLËÏ[™]ÈÙJÊKÏ[™]ÈÙJˆÙL˜YLÌˆŠKVÝËK—NÜ
ÝËKŒŒKKŒM—K‹ŒJK
ÝËKŒLËJ‹—KŠ‹MK
KŠÌKMËŒMKŒNJNÙ›ÜŠ]ÏLÐÏŽÐÊÊÊ^Û]PÊ•[KÌÊÝ‹RŠJ‹ŒŒJNÝJŠ
Õ[KÌËJ‹ŒŒJKÊNÛ]JËJOO’ŠŠJšËJšÊŠ
ËLŠ–]J
ÝŠJJK
ÌKMËJ’JKOU
Ì‹KŒÌJKU
Ì‹ŒÌJKU
KŒMJKU
KKŒMJNÝJK‹Ë˜ÛÛ™J
K›][\TØØ[\ŠŽ
JKJK‹‹ÊKJK‹‹Ê__\™]\›ˆMÊËKË
_Y[˜Ý[ÛˆÊ‹K
^Û]ÏV×KOV×KV×KÏV×KOV×KÏ[™]ÈÙJ
KYOÌŒLÌ[™]È][™]ÈÎÙ›ÜŠ]LÙÙŠÊÊ^Û]OJŠËJKÛLKLKÌŠKÏSX]œÜ\
X]›X^
K\
œ
JKOYŠŒ‹ŒÎNNM‹OKŒŠËŒÎ
ŠŠÉLL
KÌLVÖ]JJJ™ÊŒŒJK
ŒNJKJJJ™ÊŒŒJWKÏJOÎKNŒMŠJŠŽ
Ë
ŠŠŒLÉMÊKÍÊK[™]ÈJ]JJJŠÊËŒÍJK
‹Ž
ËŒÍKJJJŠÊËŒÍJJK››Ü›X[^™J
NÚœÙ]œ›ÛU[š]™XÝÜœÊ™]ÈJK
KŠNÛ]OKÊËJŠŠŒLINJKÎNÙ›ÜŠ]OLÓOŽÓJÊÊ^ÙœÙ]
JÓJ•[KÌ‹
NÛ]Ï[™]ÈJK
K˜\Q][\Š
K˜\T]X]\›š[ÛŠ
K›][\TØØ[\ŠËÌŠKÏX‹˜ÛÛ™J
K›][\TØØ[\ŠÊKJË
OO–Ý–ÌJÔËž
Ê×Ëž
‘–ÌWJÔËžJÊ×ËžJ‘–Ì—JÔËžŠÊ×ËžŠ‘NÙ›ÜŠ]ÐË[Ù–ÖËLKKÌKKËLKWKËLKWKÌKKÌKWWJ[Ëœ\Ú
‹‹ž
Ë
JKKœ\Ú
‹ž‹žK‹žŠK‹œ\Ú
ËœŠžKË™ÊžKË˜ŠžJKËœ\Ú
‹‹‘Ê‹Ê‹JËK
JKKœ\Ú
L
__\™]\›ˆMÊËK‹ËJ_]˜\žÜÚ[Ž’[ËÛÜÎ•œ‹N•Ò\Ýš’OSX]R^Üš\ÙNŒËZ\ŽŒ‹Ú\ÙNÛYNŒKÛÚ[ŒKš[™Î‹Ü\˜[ÝØ^NŒKX\˜ÚKÝÙY\ŒßNÙ[˜Ý[ÛˆÐÊ‹KÊ^Û]O]JËLJKÌ‹YJ‹LÊÝ
ŒŠ•ÒÛÎÜÝÚ]Ú
Š^ØØ\ÙHœš\ÙHŽœ™]\›–ÚJŒNJÒ[ÊŠJ‹JÌM
’[ÊŠKÊ•œŠŠWNØØ\ÙHœZ\ˆŽœ™]\›–ÌŠ’[ÊŠKŒJÍJ•œŠŠKLŠ•œŠŠWNØØ\ÙH™ÛYHŽœ™]\›–ÌŒŠ’[ÊŠ‹MŠKŒÊÍ
’[ÊŠKJ•œŠŠ‹MŠWNØØ\ÙH˜Ú\ÙHŽœ™]\›–ÌÍŠ’[ÊJ‹Ë]
‹LÊKŒÊÎ
’[ÊJŒK]
ŒKŒŠKLÊ•œŠJ‹Ë]
‹LÊWNØØ\ÙHœš[™ÈŽœ™]\›–ÌJ•œŠŠKÌ
ÌMÊ’[ÊŠKJ’[ÊŠœŠWNØØ\ÙHœÜ\˜[Žœ™]\›–Ì
•œŠŠKŽJÍŠšJÍJ’[ÊŠKLJ’[ÊŠWNØØ\ÙHœÝÙY\Žœ™]\›–ÌÌŠ’[ÊJ‹LÊJÚJŒLKM
ÌMJ•œŠJ‹LÊJŠŒŠÌÊšKJŽ
Î
•œŠJ‹LÊWNØØ\ÙHœÝØ^HŽœ™]\›–ÌM
’[ÊŠKŒ
ÍÊ•œŠŠœŠK
•œŠŠWNØØ\ÙH˜ÛÚ[Žœ™]\›–ÌŒJ•œŠŠKJÌLÊ’[ÊŠœŠKLŠ’[ÊŠWNØØ\ÙH›X\˜ÚŽœ™]\›–ÚJŒMJÌM
’[ÊJ‹
KN
ÌŠ’[ÊŠŒŠKJ
ÍŠ•œŠJ‹
W__Y[˜Ý[ÛˆR
‹J^Û][™]ÈÙKÏ[™]È‹OJ‹‹˜ŠOO˜‹š[˜ÛY\ÊJKHˆÙ™™Œ˜Ìˆ‹ÏHˆÙ™˜ŒÎ‹OHˆÌNLÍNH‹ÏHˆÌNXÙ˜Í‹HˆÙ™ŒMLˆ‹^ØØ\œ›[ÝˆˆØŒÍÍ™™ˆ‹[ÛŽˆˆÙMŒÌÈ‹\›ÛŽœ‹˜^N˜ËÛ˜ZÙNˆˆÌMNˆ‹™YNœËÚ[ˆˆÙÎ™ˆ‹Ú[NˆˆÌÍMØ™‹™Y]NˆˆÌXXŒÎN‹š[˜ÚˆˆÌXÎMY‹˜]ˆˆÍÍ˜Mˆ‹ÝYÎˆˆØXÍÌÎH‹˜YÛÛ™›NˆˆÌÌ˜Ù˜H‹œ›ÙÎˆˆÎXÙLÎ‹ÛÛŽˆˆØXØØY™ˆŸVÙWKZJ›[Ûˆ‹ÛÛˆ‹œÝYÈŠKZJ™š[˜Ú‹š\›ÛˆŠKOZJ˜™Y]H‹™˜YÛÛ™›H‹˜™YH‹›[ÝŠKJ‹‹‹žJOO›Ëœ\
œ›Ý[™‹‹‹‹žJKÏJ‹‹‹žJOO›Ë˜˜\Š‹‹‹žJKOXOžÛ]OX‹™š[š\Ú

NÞK˜Ø\ÝÚYÝÏHLK˜Y
J_KOYÌKŽ™ËŽNŒYÌÎ™Ì‹ŽŒKŽÚYŠ
ËJœ˜^H‹™˜YÛÛ™›HŠOËŽŒKJœÚ[‹™œ›ÙÈŠOÌ‹ŒÎŒK
K
ŠI‰™ÊÌKKÝ‹KKŽ
K
‹KËŽLŽŒKŒËËŽLÎŒKŒŒËËŽLNŒKŒÌÊKOOOH›[Ûˆ‰‰œ
ˆÙ™ÎL™‹‹KLËKLK‹KŽLŠK	‰œ
‹ŠÌKKKŒÍÍËLKŠK‰‰™ÊËÝŠË‹KKÙOOOHš\›ÛˆÍ‹NËKKŒMKŒNJKOOOHÚ[H‰‰œ
‹ŒÍKKŽK‹ËŽËKJKOOOHœÚ[Š^Ü
ˆÙ™˜ÙL‹KËŒMKŽN‹Ž
NÙ›ÜŠ]KLÎØLÎØŠÊÊ^Û]OVØŠ‹ËKŽKOVØŠ‹ÍKLKLËR[ÊŠK[ÊŠWKÏVØŠ‹Ž‹M‹LKŠ•œŠŠK[ÊŠWNÙÊ‹KKŒJKÊËKËŒJK
Ë‹‹”ËŒNKŒ‹ŒNJ__ZYŠOOOH˜™YHŠY›ÜŠ]ˆÙ–ËLK‹KWJ\
K‹ËKKLŠNÚYŠOOOH˜™Y]H‰‰™ÊËÌ‹ŒËKÍŒ‹‹KŒÊKOOOH™˜YÛÛ™›HŸOOOHœÛ˜ZÙHŸOOOHœ˜^HŠY›ÜŠ]LØLNØŠÊÊ^Û]OJLKXŠJ‹ŒNÜ
‰LÏÚœËL‹XŠ‹Ž[ÊŠ‹Ž
KŽ‹KJ_Y›ÜŠ]ˆÙ–ËLKWJ^Û]OXŠŠËÍŒKŒJNÚYŠ
KŠËLKJËŒŒËKŒŽŒÌKŒŒJK
‹ŠËŒ‹JËŒÌ‹JŒKŒLKŒKŒKŒJK
^ÛËœ\
˜ÛÛ™H‹‹JÌKŠ‹Ž‹KÍKJNÙ›ÜŠ]HÙ–ËLKWJYÊÊ
KÓJŒKKKLËŠ‹WKÓJŒ‹ŽL‹LKŽMŠ‹ŽKŒÌŠNÙOOOHœÝYÈ‰‰•JË‹‹JËÌË‹ŒKËŠ_YOOOH™œ›ÙÈ‰‰œ
LK‹ŒKÌJ˜‹KŒ‹ŽMKKŒJKI‰™ÊËÝ‹ÍKŠ‹MKÝŠÌKÌË‹ŒÌËŠŒKMWKŒJK
J˜Ø\œ‹Ú[HŠ_ŠI‰ŠËšJËL‹KËMKŽKOOOH˜Ø\œØŠŒŽŒOOOH˜Ø\œÌŒÊ˜—KËMŒ‹Š‹ŒWKOOOH˜Ø\œÛš
KÊ‹ËL‹KËMŒ‹Š‹ŒWKŒŽ
J_Y[˜Ý[ÛˆÊ
^Ü™]\›ˆOOOHÛÛˆØNš[JÊNÙ›ÜŠ]ˆÙ–ËLKWJ^Û]O[™]È‹OZJœ˜^H‹˜˜]‹›[ÝŠOÎ_Í‹ÎÙ›ÜŠ]ÏLÔÏÔÊÊÊ^Û]ÏLKŽKTÊŒKŒNSJŠKTÊ‹ŒLŠKÏYOOOH˜˜]ØNOÜŽšV×ËŒÌËÊ˜—KV×ËLKKŒ‹Ê˜—KV×ËJOOOH™˜YÛÛ™›HÔÎŒKÊKLË
˜—KOV×ËL‹ŽKŒL‹
LKŠJ˜—NÞKšJÊKKšJKÉLÜÎœŠKK˜˜\ŠÉLÜŽœËŒÍJ_[JJ_\™]\›ˆY[˜Ý[ÛˆÐÊ‹K
^Û]ËOV×KLÎÙ[˜Ý[ÛˆJ
^ÚYŠK›[™Ý
Y›ÜŠ]ÈÙˆVÌK˜Ú[™[ŠXË™Ù[ÛY]žK™\ÜÜÙJ
NÙ›ÜŠ]ÈÙˆJ[‹œ™[[Ý™JÊNÚOV×KÏ[[LÏ]›ÚY\™]\›ŠËHLJOOžÛ]OY\ØÛÝ™\žJ
K]OËœÚ]NÚYŠ\’
[ž\ž[žK\žŠOŒÎJ^ÛÉ‰˜J
NÜ™]\›Ÿ[]Ï\RÝK™›Ü›X][Û—NÚYŠÈOO]J^ØJ
KÏ]NÛ]VR
KK˜[š[X[
NÙ›ÜŠ]ÏLÝÏÎÝÊÊÊ^Û]]ÏÝ‹˜ÛÛ™J
NŽØ‹œØØ[KœÙ]ØØ[\ŠKŒÎ
ŠÏOOLOÌKŽN™ÏOOLÌKŒ‹ŽLÊJŠK˜[š[X[OOHÚ[HÌKŒÍÎŒJJK‹˜Y
ŠKKœ\Ú
Š__[]OSX]›Z[ŠŒMKX]›X^
ËJÏÏØÊJJNÜÏXÎÛ]OY‰‰K˜[š[X[OOH›[ÝÌŒÜŠÏJK\ŠJŠKSX]™^
[JŽ
JNÙ›ÜŠ]Ý‹×[ÙˆK™[šY\Ê
J^Û]Ø‹KWOTÐÊK™›Ü›X][Û‹Ë‹ÊKÔË×OTÐÊK™›Ü›X][Û‹ÊËŒ‹ÊK\ž
Ø‹Ï\žŠÊ›˜[YOOOH’\›Ûˆš[™ÈËMÍŽÍŠJÓNÝËœÜÚ][Û‹œÙ]
ž
Þ
ÊJÞJÜ‹žJÐÊKËœ›Ý][Û‹œÙ]
ŒMJ’[ÊÊÝŠKX]˜][ŒŠKWËËXŠKŒJ•œŠÊÝŠK–VˆŠNÛ]KŒŒÊË
’[ÊÊŠK˜[š[X[OOHÚ[HÌKŒŒNŒËÊJÝŠNÝË˜Ú[™[–ÌWKœ›Ý][Û‹žQË˜Ú[™[–Ì—Kœ›Ý][Û‹žKQ__]˜\ˆOLKŒ‹™J‹JOOŠŠÍMŠJŽNLŠÙJÍM‹ÏVÌKK‹ŽKŒ×KÏJ‹KÊOOžÛÏOO]›ÚYÛ‹œÙ]
K
‹™Ù]
J_
_
N›ÏŠ‹™Ù]
J_
I‰›‹œÙ]
KÊ_NÙ[˜Ý[ÛˆPÊ‹KËK‹Ê^Û]OSX]›X^
KX]˜ÙZ[
X]š\Ý
ËYKK]
KÊJ‹ÊJJNÙ›ÜŠ]ÏLØÏXNØÊÊÊPÊ‹™ŠX]œ›Ý[™

JÊËYJJ˜ËØJKÓJKX]œ›Ý[™


ÊK]
J˜ËØJKÓJJK‹Ê_]˜\ˆZ[™]ÈKÐÏ[™]È]Ù[˜Ý[ÛŠ–’
Š^Ù[˜Ý[ÛŠ™JÊ^ÚYŠJOO[‹\Ù\‘]Kœ›ÝÜŸ‹\Ù\‘]K™›Y]Ëš[˜ÛY\Ê
JJ^ÚYŠš\Ò[œÝ[˜ÙYY\Ú
Y›ÜŠ]OLÚO˜ÛÝ[ÚJÊÊ]™Ù]X]š^]
KÐÊKZY[Ý™Ù[ÛY]žKÐËœ™[][\JÊKLNÙ[ÙHš\ÓY\Ú	‰ŠZY[Ý™Ù[ÛY]žKËLWJNÙ›ÜŠ]HÙˆ˜Ú[™[ŠZK\]SX]š^

KZY[
™JKË˜ÛÛ™J
K›][\JK›X]š^
J__^ZY[
™J‹™]È]
_Y[˜Ý[ÛŠ”Ê‹KÏHLJ^Û]OVÌNÙ›ÜŠ]Ü‹ËW[Ùˆ’
ŠJ^ÚYŠJ^Û]ZÐÊŠKO\Ë™[[Y[ËSX]›Z[ŠËŠ“X]š\Ý
VÌKVÌ—JJNÜ‹Œ‰‰’’
VÌL—KVÌMKÏÎNN›ÚY
NØÛÛ[Y_[]Ï\‹˜]šX]\ËœÜÚ][Û‹\‹š[™^[Û˜ÛÝ[˜Ë˜ÛÝ[\Ë™[[Y[Ë™]™\žJ
‹JOO™OOJIMOÌŒJJNÙ›ÜŠ]LÙÙŠÏLÊ^Ù‰LLŒOOL	‰ŠZY[
NÙ›ÜŠ]OLÛOÎÛJÊÊ^Û]O[Û™Ù]
ŠÛJN™ŠÛNÒZœÙ]
Ë™Ù]
JKË™Ù]JJKË™Ù]ŠJJKZ˜\SX]š^
ÊKVÛJŒ×ORZžVÛJŒÊÌWORZžKVÛJŒÊÌ—ORZžŸ[]OSX]›Z[ŠVÌWKVÍKVÍ×JKSX]›X^
VÌWKVÍKVÍ×JNÚYŠ]OŒJXÛÛ[YNÛ]ÏYJ
VÌJÚVÌ×JÚVÍ—JKÌË
VÌ—JÚVÍWJÚVÎJKÌÊNÚYŠÉ‰O™ÊÑÖÌ—JY›ÜŠ]OLÛOÎÛJÊÊ^Û]O[JŒËJJÌJILÊŒÎÑPÊVÐWKVÐJÌ—KVÝ—KVÝŠÌ—KYÊ_Y›ÜŠ]OLÛOÎÛJÊÊ^Û]OYÊÑÖÛWNÚYŠO_Oœ
XÛÛ[YNÛ][[Ù›ÜŠ]ÏLÝÏÎÝÊÊÊ^Û]]ÊŒËOJÊÌJILÊŒËOZVØŠÌWKPKÏZVÞJÌWKPNÚYŠJ”ÏŒOOOTÊXÛÛ[YNÛ]ÏSKÊKTÊKZVØ—JÊVÞWKZVØ—JJ—ËÏZVØŠÌ—JÊVÞJÌ—KZVØŠÌ—JJ—ÎÚYŠŠ^ÑPÊ–ÌK–ÌWKËOKÏÜYÎ›ÚY
NØœ™XZß]VÞ×_____Y[˜Ý[Ûˆ’
‹KËJ^Ù›ÜŠ]SX]™›ÛÜŠ
K[ÊKÓJNÜSX]˜ÙZ[

JÛÊKÓJNÜŠÊÊY›ÜŠ]ÏSX]™›ÛÜŠ
[ÊKÓJNÜÏSX]˜ÙZ[


ÛÊKÓJNÜÊÊÊSX]š\Ý
Š“KYKÊ“K]
O[É‰Ê‹™Š‹ÊKMKJ_]˜\ˆÍÏ[™]ÈÙXZÓX\Ù[˜Ý[ÛˆÐÊŠ^ÚYŠÍËš\ÊŠJ\™]\›ˆÍË™Ù]
ŠNÛ]O[‹˜]šX]\ËœÜÚ][Û‹[‹š[™^Û‹š[™^˜ÛÝ[™K˜ÛÝ[ÏXOO›‹š[™^Û‹š[™^™Ù]
JN˜KOV×NÙ›ÜŠ]OLØOØJÏLÊ^Û]ÏLYNKKLYNKLÙ›ÜŠ]LÙÎÙ
ÊÊ^Û][ÊJÙ
KOYK™Ù]JŠNØÏSX]›Z[ŠËJKSX]›X^
JKSX]›X^
X]š\Ý
K™Ù]
ŠKK™Ù]ŠŠJJ_XÏ‰‰›ŒI‰šKœ\Ú

_[‹˜ÛÛ\]P›Ý[™[™Ð›Þ

NÛ][‹˜›Ý[™[™Ð›Þ›X^žONÚKœÛÜ

KÊOO˜KXÊNÛ]ÏHZK›[™Ý\Ì“X]›Z[Š‹‹X]›X^
‹VÓX]™›ÛÜŠK›[™Ý
‹ŒÍJWJJNÜ™]\›ˆÍËœÙ]
‹ÊKßY[˜Ý[ÛˆÊŠ^Û]OZÐÊ‹™Ù[ÛY]žJKV×KÏ[‹š[œÝ[˜ÙSX]š^˜\œ˜^NÚYŠYJ\™]\›ˆÙ›ÜŠ]OLÚO‹˜ÛÝ[ÚJÊÊ^Û]ZJŒMŽÝœ\Ú
ÛÖÜŠÌL—KÖÜŠÌMKX]›Z[ŠËJ“X]š\Ý
ÖÜ—KÖÜŠÌ—JJWJ_\™]\›ˆY[˜Ý[ÛˆÊ‹J^Û]ÏJŠOOŠ‹\Ù\‘]KœÛÛY
‹\Ù\‘]KœÛÛY[™]ÈX\‹\Ù\‘]Kœ™XY[™ÏTÊ‹
K
OO™JK
K‹\Ù\‘]KœÛÛY
JK‹\Ù\‘]KœÛÛY
NÙ[˜Ý[ÛˆJLKÌ
^Û]O[‹™Ù]

K\\™›Ü›X[˜ÙK››ÝÊ
NÚYŠJ^Ù›ÜŠ]ÈÙˆK›™X\ŠY›ÜŠÊÊNÙË\Ù\‘]Kœ™XY[™ÎÊZYŠË\Ù\‘]Kœ™XY[™Ë›™^

K™Û™I‰ŠË\Ù\‘]Kœ™XY[™Ï[[
K\™›Ü›X[˜ÙK››ÝÊ
K\™Š\™]\›Ÿ_[]NÏYOžÚYŠY\Ù\‘]K™Y\Ê^Û]Y\Ù\‘]K™Y\Ï[™]ÈX\Ù›ÜŠ]HÙˆÊ
J^Û]Z™ŠX]™›ÛÜŠVÌKÜŠKX]™›ÛÜŠVÌWKÜŠJNÙ‹š\Ê
OÙ‹™Ù]

Kœ\Ú
JN™‹œÙ]
ÝWJ__\™]\›ˆ\Ù\‘]K™Y\ßNÙ[˜Ý[ÛˆJ‹KLKÏMËOHL
^Û]O[‹™Ù]

NÚYŠPJ\™]\›ˆLNÛ]SX]˜ÙZ[
ÓJKÏSX]œ›Ý[™
‹ÓJKSX]œ›Ý[™
KÓJNÙ›ÜŠ]ÈÙˆK›™X\Š^Û]Ï[ÊÊNÙ›ÜŠ]K]ŽÞ]ŽÞ
ÊÊY›ÜŠ]ÏK]ŽÐÏ]ŽÐÊÊÊZYŠË™Ù]
™ŠÊÞŠÐÊJI™É‰Š_JË™Ù]
™ŠÊÞŠÐÊJIŽ
JJ^Û]SX]˜XœÊ
ÊÞ
J“KYŠKSX]˜XœÊ
ŠÐÊJ“K]JNÚYŠX]š\Ý

O
ËŒÍ_X]š\Ý
X]›X^
SKÌŠKX]›X^
SKÌŠJOX]›Z[ŠŒÊJ\™]\›ˆL_[]OSX]™›ÛÜŠ‹ÜŠKOSX]™›ÛÜŠKÜŠNÚYŠJY›ÜŠ]ÈÙˆK™Ü›Ý™\Ê^Û]Ï\ÊÊNÚYŠËœÚ^™JY›ÜŠ]KLNÞŽÞ
ÊÊY›ÜŠ]ÏKLNÐÏŽÐÊÊÊ^Û]WË™Ù]
™ŠJÞJÐÊJNÚYŠ
^Ù›ÜŠ]ÔW[Ùˆ
ZYŠ
YŠJŠŒŠÊ]JJŠŒ
JÜ
JŠŒŠ\™]\›ˆL__\™]\›ˆL_[]ÏJŠOOŠ‹\Ù\‘]KÜß
‹\Ù\‘]KÜÏ[™]ÈX\‹\Ù\‘]KÜ[™ÏTÊ‹
K
OO™JK
K‹\Ù\‘]KÜËL
JK‹\Ù\‘]KÜÊNÙ[˜Ý[Ûˆ
LKÌ
^Û]O[‹™Ù]

K\\™›Ü›X[˜ÙK››ÝÊ
NÚYŠJ^Ù›ÜŠ]ÈÙˆK›™X\ŠY›ÜŠÊÊNÙË\Ù\‘]KÜ[™ÎÊZYŠË\Ù\‘]KÜ[™Ë›™^

K™Û™I‰ŠË\Ù\‘]KÜ[™Ï[[
K\™›Ü›X[˜ÙK››ÝÊ
K\™Š\™]\›Ÿ_Y[˜Ý[Ûˆ
‹KLJ^ÚYŠ

KXJ‹K
J\™]\›ˆÛ]ÏSX]˜ÙZ[
ÓJKOSX]œ›Ý[™
‹ÓJKOSX]œ›Ý[™
KÓJKLÙ›ÜŠ]ÈÙˆ‹™Ù]

K›™X\Š^Û]XÊÊNÙ›ÜŠ]OKYÎÞOYÎÞJÊÊY›ÜŠ]OKYÎÓOYÎÓJÊÊ]SX]›X^
‹‹™Ù]
™ŠJÞKJÓJJ_
_\™]\›ˆŸN_\™]\›žÚ]˜KÛÜšÎšKÜšYX\Ý\™N›_]˜\žÜÚ[Ž”œËÛÜÎ“K\Ý’ÒN”ßOSX]Ù[˜Ý[ÛˆÊ‹K
^Ù[˜Ý[ÛˆÊŠ^Û]Ï[™]ÈK]ÈˆÌMÌŒŒÎŽˆˆÍÍNNH‹OHˆÙLY™™ˆŽÝËœ\
œ›Ý[™‹‹KŒL‹KÊKËœ\
œ›Ý[™‹KKKMKŽL‹Ë‹ÊKŸËœ\
˜˜[‹‹KŒMË‹ŽNKKŒŽKŽŠKËœ\
˜˜[‹‹L‹ËNKKŽJKËšJÌŽKMWKÌÌÎŒKŽËLKŒMKÌÌKLKŒŽKŠNÙ›ÜŠ]HÙ–ËLKWJ]ËšJÌL×KÓJŒKÍMŒ×KÌMŒMKŠKËšJÓJ‹ŽKŒWKÓJŒ‹KKK×KÓJ‹ŽKKËK×KŠKËœ\
˜˜[‹ÞNˆˆÌMŒÌÍˆ‹J‹ŽËŒM‹KÍËŒLKËŒÎ‹ŒKËLÎ‹ŒLÊNÜ™]\›ˆË™š[š\Ú

_[]OVÛÊLJKÊLJKÊL
WNÚVÌ—KœØØ[KœÙ]ØØ[\ŠKŽMŠNÛ][™]ÈNÜ‹œ\
˜˜[‹ˆÍYY‹Œ‹ŒÍ‹ŽM
NÙ›ÜŠ]ˆÙ–ËLKWJ\‹šJÌWKÝŠŒKŒKŒÌ‹K×KÌKKˆØ™™™˜HŠK‹šJÌKMWKÌŠ‹ËLKWKÌLKŒNWKˆÙ™˜MŠNÛ]Ï\‹™š[š\Ú

KOP\œ˜^K™œ›ÛJÛ[™ÝŽK

OOœË˜ÛÛ™J
JKÏ[™]ÈNØËœ\
˜˜[‹ˆÙ™MŒÌH‹‹ŽKKNJNÙ›ÜŠ]ˆÙ–ËLKWJ^Ù›ÜŠ]ÏKLNÝÏLNÝÊÊÊXË˜˜\ŠˆØÙÍŒXÈ‹ÝŠ‹‹ŒÍÊ‹ŒKÝŠŒKŒŒ‹Ê‹L×KŒM
NØËœ\
˜˜[‹ˆÙ™ÍÌH‹Š‹ŽKŒKŒÌ‹ŒÌKŒÍJKËœ\
˜˜[‹ˆÌ™ŒYLŽ‹Š‹ŒKÍŒÌKŒLKŒMKŒLJ_[]XË™š[š\Ú

NÙ[˜Ý[Ûˆ
Š^Û]Ï[™]ÈÙKVÈˆÙ™ŽNLÌ‹ˆÍ™YÈ‹ˆÌÍŒLØÈ—VÝ—NÙ›ÜŠ]HÙ–ËLKWJ^Û]O[™]ÈKÏVË‹ŽNK×VÝ—NÓKšJÌŒÍKÞJ”ËKÞJ”Ê‹ËKŒŒ—KŠKKšJÌŒÍ—KÞJ”Ê‹ÌKKŒŒ—KÌKŒ—KŠKKšJÌŒÍKÞJ”ËKÞJ”Ê‹ŽL‹Ž×KOOLOÈˆÙY™Y™HŽˆˆÌÍÌŒÍˆŠKKœ\
˜˜[‹ˆÌÌLÍH‹ŒŒKOOLOËŽN‹
KË˜Y
K™š[š\Ú

J_\™]\›ˆß[]VÚ

K
JK
ŠWKVË‹‹šK‹‹˜K‹‹™NÙ›ÜŠ]ˆÙˆŠ[‹˜Y
ŠK‹š\ÚX›OHLNÛ]KËKNÜ™]\›Š‹Ë‹KKËÊOOžÙ›ÜŠ]ÈÙˆŠZËš\ÚX›OHLNÚYŠÏË\OOOHœšYÙHŠ\™]\›ŽÛ]RÒ
‹]KK\
NÚYŠ
ÈOOYßOOO]›ÚYŠÏÍŒMŽ
JI‰ŠO]‹OX‹^KÏ]ËOTÊK]Ê^ÚYŠÏŒŒ
\™]\›ŽÛ]ÏMÊ“X]›X^
KJ‹PJJŒ‹


KNMŠKÍŒ
KOSJJŽKM
Ü
KM
O‹ŒÌŽÙ›ÜŠ]Ó—[ÙˆK™[šY\Ê
J^Û]JŠÝJ‹ŒÊÜ
‹ŒJÌL
INŒËS
‹ŒLÎÚYŠŒKŒŽ
XÛÛ[YNÛ]ÏLŒÊÎJ“ŠÓ
‹ŽONJÍŠ”œÊ
Œ‹ŒÊKNKŠ“ŠŠKŒŽSŠKKŒÍËZÎÑ‹š\ÚX›OV‹K‹œÜÚ][Û‹œÙ]
JÓÊ“JJKUJ”œÊJK
ÓÊ”œÊJJÕJ“JJJK‹œ›Ý][Û‹œÙ]
SX]˜][ŒŠKŠŠKŒŽLŠ“ŠKJKËÌ‹[K–VˆŠ_Y›ÜŠ]LÓÎÓ
ÊÊ^ÚYŠOOLÈRN“‰‰’JXÛÛ[YNÛ]ZVÓK]ŠŠOOLËŒKŒÍ
JÓ
‹KÏLÍ
ÌJ”œÊŠ‹LJJÓ
KOLN
“JŠ‹LJKS
ËTœÊŠJŠOOLÌ‹ÎŒË
KZÎÖKŽM_
‹œÜÚ][Û‹œÙ]
JÓÊ“JJKUJ”œÊJK
ÓÊ”œÊJJÕJ“JJJK‹œ›Ý][Û‹œÙ]
KMJ“JŠKËÌ‹[JÓX]˜][ŒŠN
”œÊŠ‹LJKJ“JŠ‹LJJK–VˆŠK‹š\ÚX›OHL
_\™]\›Ÿ[]Ï]K]Ëž\]ËžNÚYŠÛØ\Ý\Ý[˜ÙJËË
OÍŠ^Û]ÏPÊÍJ“JŠ‹ŽJKOQ
ÍJ”œÊŠ‹ŒÊNØÛØ\Ý\Ý[˜ÙJËËJOŒ‰‰ˆ\]X^JËËJI‰ˆ]Ë˜ÛÛ	‰Šš\ÚX›OHLœÜÚ][Û‹œÙ]
Ëž
ÚË
ËËJKËžJÒJJNÜ™]\›ŸZYŠË˜ÛÛ
\™]\›ŽÛ]SO‹ÏÌŽËÙ]ÌNŒO]ŠŠOOLÌKŒŽ‹ÌJKYÕKPÊÌL
”œÊJKQ
ÍÊ“JJ‹ÌJNÐ‹œÜÚ][Û‹œÙ]
Ëž
Þ‹
Ë‹ŠJÊOOLÌLNŒ‹JJÔœÊJŒŠKËžJÔŠK‹š\ÚX›OHL‹œ›Ý][Û‹žOSX]˜][ŒŠL
“JJKMŽMÊ”œÊJ‹ÌJJK‹˜Ú[™[–ÌKœ›Ý][Û‹žKŽÊ”œÊŠŠOOLOÌÍŽŒLÊJK‹˜Ú[™[–ÌWKœ›Ý][Û‹žKP‹˜Ú[™[–ÌKœ›Ý][Û‹žŸ_Y[˜Ý[ÛˆPÊ‹KËK‹ËJ^Û]Þ˜ËŽ›O]]šÚ[™OOH˜Ø\][‹VÈ™›Ü™\Ý‹œ[™H‹œÛ›ÝÈ‹˜Üž\Ý[—Kš[˜ÛY\ÊK\JKVÈš[ˆ‹™YÈ—Kš[˜ÛY\ÊK˜Ý[\™JKOVÈ˜ÚÛH‹œÝÛ™H‹œÝØZ[H‹œ›ÛXH‹Ú[™‹œ\È—Kš[˜ÛY\ÊK˜Ý[\™JKÜËKK—OTJJKÏHˆÙ™˜™‹HˆÍÍÍÍ‹OHˆÌÎMMÈ‹OJ‹ŠOO›ÊÊÐ‹
ÞŠKÏJ‹‹‹ËKŠOO›‹œ\
˜›Þ‹‹ÊÞ‹‹
ÚËKŠKÏJ‹‹ŠOO›‹˜›ØÚÜËœ\Ú
ØÊÐ‹
Þ‹—JKJ‹‹‹ËK
OO›‹œ\
˜Þ[[™\ˆ‹‹ÊÞ‹‹
ÚËKJNÙ[˜Ý[ÛˆÊ‹‹Š^Þ
‹‹ŠÍK‹ŒŽLŠK‹šJØÊÐ‹ŠÌLK
Ô—KØÊÐŠÌLKŠÎK
ÔŠÌ—KØÊÐ‹ŠÍK
Ô—KˆÙMÍLŽŠ_ZYŠšÚ[™OOHœÜŠ^ÜÊ‹KËËKŠK‰‰˜J‹ËËJNÛ]]œÚÜ™K[]œÚYÛŽÔÊ‹KŽKŠÌŠž‹MKL
NÙ›ÜŠ]KLÔÍŽÔŠÏLŠ^Û]ÏPŠÞŠ”ŽÚYŠ‰‰”Ê‰MÈˆØ˜NMÈŽˆˆØÙŽLÍNH‹‹ŒÎKÊÌJž‹MŒL‹KŽLŠK‰LLOOL
Y›ÜŠ]HÙ–ËLKWJ^
‹‹Ž
’KËÌË
K‰‰ž
ˆÙÙÎLˆ‹‹Ž
’KËËŽKÌŠ_Y›ÜŠ]ˆÙ–ËLKWJ^Û]ÏTŠŒO^ŠŽ‹SJËJNÕ\Š‹KÊÚË
ÒKTŠ“X]”KÌ‹KŒ‹LKœÚYŠKÊËKLŠNÙ›ÜŠ]LÑÑŠÊÊ^Û]TŠŠLŠÍJŠ‰LŠJKÏJLJÍJ“X]™›ÛÜŠ‹ÌŠJJžŽÔÊˆØÙNˆ‹‹J‹ÊJÌKŽË
KÊ‹‹J‹ÊJÌ‹ËŒ‹KŒŠ_PÊŠ‹ŠÞŠÌŠ_\™]\›ŸZYŠšÚ[™OOH™˜\›HŠ^Û]SJMJNÚYŠ\Š‹KË‹MKKŒÍ‹‹LKœÚYŠKÊMKMÊKK˜[Y[Š^Ù›ÜŠ]ˆÙ–ËLÎKÎWJY›ÜŠ]ˆÙ–ËNK—JU\Š‹KÊÞ‹J‹ŠK
Ô‹SX]œÚYÛŠŠJ“X]”KÌ‹ŽL‹‹LKœÚYŠKÊ‹‹LJNÜ™]\›ŸY›ÜŠ]ˆÙ–ËLKWJ^Ù›ÜŠ]LÔNÔŠÊÊ^Û]Ï^ŠŠMÊÔŠŒLÊNÔÊÈˆÎLÍNLÌÈŽˆˆØYMÌÌÙˆ‹ËJËŒÊJËŒŒËLKŒËMŠNÙ›ÜŠ]OLÒOÎÒJÊÊ^Û]RJŒMLŒSJË
NÚYŠ
‹ËŠÌËŽK
K‹œ\
È˜ÛÛ™HŽˆ˜˜[‹ÈˆÌŒÍXHŽ™K™žOÈˆÍÌNMÌØHŽˆˆÍYŽXÌÌH‹ÊÚËŠÎ
ÓKÌMÎKJK‰‰ˆY
Y›ÜŠ]KLNÓLNÓŠÊÊ[‹œ\
˜˜[‹ˆÙ™ÍLÌH‹ÊÚÊÓŠŒ‹ŠÍË
Ó
ÍŽŽŽ
__Y›ÜŠ]ˆÙ–ÌK×JTÊ‹ŠJÍJJÔ‹ÍKŽKÊNÙ›ÜŠ]LÔMŽÔŠÊÊTÊ‹ŠŠL
ÔŠŒLJKJÍJJÌKŽKÍKKJ_\™]\›Ÿ[]SJ
NÙ[˜Ý[Ûˆ
‹‹‹Ê^Û]OSJ‹ŠNÚYŠ
‹JÔ‹Ì‹L‹‹ËŠÍJKÊ‹‹ÊËÊK
Ë‹JÔ‹‹ÊŒKŒKÊK‹œ\
OÈœ›Ý[™Ž™Èœ›ÛÙˆŽˆ˜ÛÛ™H‹KÊÐ‹JÔŠÊOÌŽšÊK
Þ‹ÊŒKŒŽKÊŠOÌKŒŒŽŒ‹ŒÊKÊŒKŒŽJKŠY›ÜŠ]LÓÓ
ÊÊ^Û]S
“X]”KÍÛ‹œ\
˜›Þ‹KÊÐŠÓX]œÚ[ŠŠJšËJÔ‹MË
ÞŠÓX]˜ÛÜÊŠJšËKË‹ÍKŠ_PÊ‹JÔŠÚÊŠOÌKŒNŒKŽ
KŠ_[]ZËLL‹LÌOZÌ‹NŒKŽŽÚYŠ\Š‹KËJ
K
ÕK‹L
KÊJŒLJK
^Ù›ÜŠ]ˆÙ–ËLKWJT
ŠË‹LJNÙ›ÜŠ]ˆÙ–ËLKWJ^Ù›ÜŠ]ˆÙ–ËLLJ^Û]PŠŽNÜÊ‹KÊÔ‹
Þ‹ËKŠK‰‰˜J‹ÊÔ‹
Þ‹ËJ_TÊŠŒNË
ÌL‹KÍÍ
KÊŠŒL
ÌL‹NËMÍK
KÊŠŽM
ÌL‹LNËNK
NÙ›ÜŠ]KLNÞLNÞŠÏN
ZYŠÊŠŒNË‹ŠKÊ‹LNËŠKX]˜XœÊŠOŒLÉ‰—Ê‹NËŠKÊËŠŒNË
Ì‹‹KK
KŒ
Y›ÜŠ]ˆÙ–ËLNËN×JTÊË‹
Ì‹‹KJNÙ›ÜŠ]ˆÙ–ËLNËN×JT
ŠŒNË‹‹LÊNÔ
ŠŒŒ‹NËÎKLŠ_ZYŠŠY›ÜŠ]ˆÙ–ËLKWJ^Ù›ÜŠ]ˆÙ–ÍŒKŒ×JTÊËŠŒLK
Þ‹NLKŒKMLËOOLŒOËŒKŒÌKŽM
KÊËŠŒNLKŒK
Þ‹ŽMOOLŒOËŒKŒÌKÍŒŠNÙ›ÜŠ]LÞÞŠÊÊ^Û]PŠŠ
ÞŠŒÍŠNÔÊË‹
ÌLNLKË‹ËJKÊK‹
ÌŒ‹NLK‹KŒÎLŠKÊK‹
ÌM‹NL‹ŽMK‹Í‹KŠK‹šJØÊÔ‹LKŒÎ
ÌLKK
ÌNLËŒ—KØÊÔ‹
Î
ÌNLËŒ—KØÊÔŠÌKŒÎ
ÌLKK
ÌNLËŒ—KJNÙ›ÜŠ]ÈÙ–ËLKWJ[‹šJØÊÔ‹
ÌN
ÌNLËKØÊÔŠÚË
ÌMK
ÌNLËKØÊÔ‹
ÌL‹
ÌNLËKÏŒÝÎŠ__TÊK
ÌNËÌËML
KÊË
ÌKNL‹‹ËJ_Y[ÙH›ÜŠ]ˆÙ–ËLKWJY›ÜŠ]LÞŽÞŠÊÊ^Û]PŠŒ‹Ï^ŠŒLŠÍŽÔÊˆÌÌMLÎ‹‹J‹ÊJÌK‹Ë‹ËKLŠK‹œ\
˜˜[‹ˆÍŒÎMˆ‹ÊÔ‹J‹ÊJÍ
ÚËËÊ__]˜\ˆšOLŒ‹OMKOKLLNKšMKšNLKÏLNZLŒËÏMK	L‹ŒNÙ[˜Ý[ÛˆSÊ‹K
^ÚYŠË›˜[YHOOH•\Ý\Û[™Š\™]\›ˆ[Û]Ï[‹œÚ]\Ë™š[™
ÏOœËšÚ[™OOH˜Ø\ÝHŠNÚYŠ[Ê\™]\›ˆ[Û]OYK[‹ž[Ëž][‹žK[ËžŽÜ™]\›ˆX]˜XœÊJOL	‰œ‹LLŽI‰œMOÞÝNšKŽœŸN›[Y[˜Ý[Ûˆ
‹K
^Û]ÏYSÊ‹K
NÚYŠ[Ê\™]\›ˆÛ]ÝNšKŽœŸO[ËÏSX]˜XœÊX]˜XœÊJKVJONÚYŠÉ‰œZI‰œSš
\™]\›ˆšNÚYŠX]˜XœÊ‹SÊOËI‰šO•Z	‰šOKMJ^Û]OJKUZ
KÊKMKUZ
NÜ™]\›ˆX]™›ÛÜŠJšÊJ’šKÚßZYŠX]˜XœÊ‹ZJOI‰“X]˜XœÊJOJÍJ\™]\›ˆšNÚYŠÉ‰œ“š	‰œš
^Û]OJš\ŠKÊšSš
NÜ™]\›ˆX]™›ÛÜŠJšÊJ’šKÚß\™]\›ˆY[˜Ý[ÛˆÊ‹KËJ^ÚYŠË›˜[YHOOH•\Ý\Û[™Š\™]\›ˆ[Û]R
‹ËJKÏR
‹K
NÜ™]\›ˆOOL	‰œÏOOLÛ[“X]˜XœÊË\ŠO‰]˜\ˆPÏJ‹K
OOžÛ]ÏJKŠOO
Kž
ÚKKžŠÜŠNÜ™]\›žÙÎ›Ë›ÞŠK‹ËKË
OO›‹œ\
˜›Þ‹KKž
Ü‹Ê‹JJÜËKžŠØKË
KÞ[ŠK‹ËKË
OO›‹œ\
˜Þ[[™\ˆ‹KKž
Ü‹Ê‹JJÜËKžŠØKËÊKÛÛ™NŠK‹ËKË
OO›‹œ\
˜ÛÛ™H‹KKž
Ü‹Ê‹JJÜËKžŠØKËÊ__NÙ[˜Ý[ÛˆÊ‹KËJ^Û]Ø›Þœ‹Þ[œËÛÛ™N˜_OUPÊ‹ÊKÏHˆØŽXYN‹HˆÍØÌYˆ‹HˆÙ‹HˆÍØLÌÍ‹HˆÍŒ™ˆ‹OHˆÙLŒH‹JË‹KKÏLN
OOžÚYŠŠË‹‹JÌKK‹JÌK
KŠËËËÌ‹‹KËJKŠËË‹JÌKKJÌJKJ^Û]Ï^O“KSX]™›ÛÜŠX]›X^
KJKÍŠNÙ›ÜŠ]ÏLÐÏÐÊÊÊ^Û]J
ÊËJKÞKJJŠÏÞN“JNÜŠËÊÊÏÑŒ
KÊÌKŽKŠÊÏÌ‘
KÏÌÎžJËŽ‹ŽÏÓJËŽŒÊ_Y›ÜŠ]ÏLÐÏÐÊÏLŠ^Û]J
ÊËJKÞKJJŠÏÞN“JNÙ›ÜŠ]Ù–ËLKWJ\ŠÊÊÏÑ”
ŠKÌŠËŒJJKÊ‹Œ‹ŠÊÏÔ
ŠKÌŠËŒJN‘
KÏËŽ‹ŒËËÏËŒÎ‹Ž
___KÏMŒOML‹ONÙ›ÜŠ]ÈÙ–ËLKWJ^Û]]Ê–NÝÏÜ
‹LÍKLMŽšKK
NŠ
‹LÎKLMŒšKK
KŠË‹LŽKLŒK‹
JK
ÊŠJÊËPJKÌŠKJÌËËPKŠKŠ‹šKKŒNLÍKLŒÍ‹MŽ
KŠËŠÝÊKŒËšJÌKKLÍKK‹ËŒËMŽ
KÏÜŠË‹]ÊKŒËšJÌKKLÍKK‹ËŒËMŽ
NœŠË‹]ÊKŒËšJÌKKLÎKK‹ËŒËMŒ
NÛ]OJšSš
KÚÎÙ›ÜŠ]OLÓOÎÓJÊÊ^Û]ÏJJÌJJ’šKÚËÏQšJJÌKJJžN×Ïš^J‹_ŠILÚˆˆØØ˜ŒŽLH‹‹ËÌ‹ËLËJËŒÊ_\ŠË‹šKKKKLK‹ŠNÙ›ÜŠ]HÙ–ÚKWJ^ÜŠ‹KKMK‹MJNÙ›ÜŠ]ÈÙ–ËM‹K‹WJY›ÜŠ]ÈÙ–ËM‹Œ‹‹Œ—J\ŠËŠÔËŒKJ×ËËŒK‹ËŒJKŠŠÔËšJËŒ‹J×ËËŽKËŽ
NÚYŠŠ‹KŒËKM‹‹‹MŠKJ‹KLËLÊKÊK‹MKK‹
KJY›ÜŠ]ÈÙ–ËMŒ‹Œ—J\ŠŠÔËÌËJÎŽKËKŒJ_ZYŠŠÊŠJÍ
KKJÌËK‹L
KŠËÊŠJÍ
KMKJÌËÌJKŠÊŠJÍ
KÌJÌËKKŒ‹L
KJÊŠJÍ
KÍ‹JÌËËLJKJY›ÜŠ]OLÓONÓJÊÊ\ŠILÙKÊŠJÍ
KŒËSJŒKŒËJÍËËKŒ‹ËJOÊKMŠJŒKŒNŒ
KKŒËŒJ_[]JKMKUZ
KÚÎÙ›ÜŠ]ÏLÝÏÎÝÊÊÊ^Û]]Ê’šKÚÎØŒ	‰œŠÉLÚˆˆØØ˜ŒŽLH‹Z
ÊÊËJJ‹‹Ì‹ËŠËŒË‹Ê_\ŠšKKŒ‹KML
NÙ›ÜŠ]ÈÙ–ÚKMKŒKJÍKŒWJ\ŠËšJÌKMKËMËŒKKŒÊNÚYŠJY›ÜŠ]ÏKMMNÝÏMMNÝÊÏMŠ\ŠËšJÌËŽKMKŒK‹ÍKKKKÊKŠËšJÌËŽJÍKŒK‹ÍKKKKÊNÜŠËŒJÌËŠKËŠKŠKŒJÍ‹Œ‹ŠKL‹KŒK
K
LÍ‹K[KLËLË‹ŒŠK
Í‹K[KLËLË‹ŒŠNÙ›ÜŠ]ÈÙ–ËLKWJ\
ÊŒÌË[KLÌ‹‹L‹ŒŠKŠKÊŒLLK[KLËKŒ‹Œ‹ÊNÜ
[KMŒKÌ‹‹ŒŠKŠËŒK[KLËŒKŠNÙ›ÜŠ]ÈÙ–ËLKWJY›ÜŠ]LØØŠÊÊ^Û]OK[KLLËXŠŒLŽÜÊÊŒN‹K‹Œ‹K
KÊÊŒNLKKKNJKI‰œŠ‰LÙKÊŒŽKËLËKŒËK
_Y›ÜŠ]ÏLÝÏNÝÊÊÊ^Û]K[KLL]ÊŒLŽÜŠ‹ŒËŒË‹Œ‹KŒÍKKŒÊK‹˜˜\Š‹ÝžLŽKÊžLŽKžŠØŠJÌŒËžŠØ—KÝžÊžžŠØŠJÌÌËžŠØ—KÊK‹˜˜\Š‹ÝžÊžžŠØŠJÌÌËžŠØ—KÝž
ÌŽKÊž
ÌŽKžŠØŠJÌŒËžŠØ—KÊ_\Š‹‹[KML‹Œ‹ŽJNÙ›ÜŠ]ÈÙ–ËLKWJ\Š‹ÊŽKKŒ‹[KML‹K‹
NÚYŠŠK[KMM‹‹KLKŠKŠKL[KMM‹‹K‹KŠKJ^ÜŠŒK[KLŽKËŒM‹
NÙ›ÜŠ]ÏKMŽÝÏMŽÝÊÊÊY›ÜŠ]KMNØMNØŠÊÊ\Š
ÊØŠILÈˆØNXÎÈŽˆˆØŽXÎMH‹ÊŽKŒKŠŽKŽŒL‹Ž
NÙ›ÜŠ]ÏKLÎÝÏLÎÝÊÊÊY›ÜŠ]LØŽØŠÊÊ\Š
ÊØŠILÈˆÎYÎŽˆˆØŒØMNH‹ÊŽ‹ŒK[KLLXŠŽKŒL‹Ž
NÙ›ÜŠ]Ï[JÎÝÏJÍÝÊÏMŠ\ŠˆØNXÎÈ‹Œ‹ËLËŒL‹KÊ_\™]\›ˆLY[˜Ý[ÛˆÐÊ‹KËJ^Û]Ø›Þœ‹Þ[œßOUPÊ‹ÊKOHˆÎMXLÍH‹ÏHˆÍMŒÍÌŒˆ‹HˆØLÌÌŒØH‹HˆÙLŒHŽÙ›ÜŠ]KLLNÙLLNÙ
ÊÊ\Š	LØNˆˆÎMÍŒÙH‹
ŒËŒËŒÍKŒM‹ŒŠNÜŠËL‹LÌË‹ŠNÙ›ÜŠ]LÙLÎÙ
ÊÊ\Š	LÛˆˆÎLÌÌH‹LÍŠÙ
‹LKLÌK‹KŽKŒKŠNÜŠŒËLÌK‹KJNÙ›ÜŠ]Ù–ËLKWJZYŠÊ
KLËLÌ‹K‹ŠKJY›ÜŠ]LÙNÙŠÊÊ\Ê‰LÈˆÙ™™M˜LŽš
KÊÙŠKLÌ‹‹ÊNÜ™]\›ˆL]˜\ˆÐÏ[OŠË›˜[YOOOH“\šÈ]X^HŸË›˜[YOOOH•\Ý\Û[™ŠI‰›‹œÚ]\Ë™š[™
OO™KšÚ[™OOH™›ÜŠKÏVÖËMÌ‹LÍ‹KŒ—KËMÌ‹KMKÍÌ‹KLÍKÌM‹MWKËM‹NWKÍ‹NWKËMNKL‹KËMËKÍËLÎKÌŽKËMËLÎKÌ‹ŽKÌMËŽKËLMKLÎNWKÌMKLÎNWKÌLÎ‹NWKËMKLŽKN—KÌL‹LŽK—WKOJ‹KÛËK‹×JOO“X]˜XœÊ‹[ÊO‹ÌŠÝ	‰“X]˜XœÊKZJOËÌŠÝÏVÖÌ‹KË‹‹WKÌKË‹K‹×KÌË‹K‹ËWKÌK‹‹ËK—WKÍÏVÌLËLÌMLËMÍ—K™›]X\

‹JOO–ËMŽKM‹LŒËŒË‹ŽWK›X\

ÊOOžÛ]O]ÖÙWVÛ×KYILOOL	‰ŠÏOOL_ÏOOM
NÜ™]\›–ÝŠÖËL‹‹LKKVÛ×KÌNŒLŠÊÊÙJILËL
ÊÊÌŠ™JIMKŒÊšJË‹
JÛÊIMKKJŠÛ×_JJKÏZÍË™š[\Š
‹JOO™OOOL_OOOMOOOLLßOOOLMŠK›X\

Û‹WJOO–ÛŠÌLKKKLË×JKPÏVÞÝN‹MÌ‹Ž‹ŽŒLKZYÚË[\›ŽˆL_KÝNÌ‹Ž‹ŽŒLZYÚŒÎK[\›ŽˆL_KÝNÌ‹Ž‹M‹ŽŒL‹ŒËZYÚŒK[\›ŽˆLWNÙ[˜Ý[ÛˆÐÊ‹KÏLOHLKHLJ^Û]ÏQÐÊŠNÚYŠ\Ê\™]\›ˆLNÛ]OYK[‹ž\ËžÏ][‹žK\ËžŽÜ™]\›ˆ‹›˜[YOOOH“\šÈ]X^H‰‰˜ÏŽM‹[É‰˜ÏN
ÛÉ‰“X]˜XœÊJO
ÛÉ‰ŠÍËœÛÛYJO’JKËË
J_ËœÛÛYJO’JKËË
JJOÈL“X]˜XœÊJOŽL
ÛßX]˜XœÊÊOŽŠÛÏÈLNˆ\‰‰’JKËËÍËLŽK‹—J_ËœÛÛYJO’JKËË
J_ËMÌ‹Ì—KœÛÛYJO–ËM‹—KœÛÛYJO“X]š\Ý
K[ËZ
O
‹›˜[YOOOH“\šÈ]X^HÊPË™š[™
O™OOO[	‰™OOZ
OËœŸ
JËŒÎŽŒŠJÛÊJ_ËLMËM×KœÛÛYJO’JKËËÛ‹LWJJ_I‰’JKËËÌ‹ŽKWJ_]˜\ˆÏJ‹K
OOžÛ]ÏQÐÊŠNÜ™]\›ˆÏÞÝN™K[‹ž[ËžŽ[‹žK[ËžŸN›[K“Ï^ÐŽ–ÈŒLLLL‹ŒLH‹ŒLH‹ŒLLLL‹ŒLH‹ŒLH‹ŒLLLL—KŽ–ÈŒLLLL‹ŒLH‹ŒLH‹ŒLLLL‹ŒLL‹ŒLL‹ŒLH—KN–ÈŒLLLLH‹ŒL‹ŒL‹ŒLLLL‹ŒL‹ŒL‹ŒLLLLH—KN–ÈŒLLL‹ŒLH‹ŒLH‹ŒLLLLH‹ŒLH‹ŒLH‹ŒLH—KÎ–ÈŒLH‹ŒLL‹ŒLL‹ŒLL‹ŒLL‹ŒLL‹ŒLH—KÎ–ÈŒLH‹ŒLH‹ŒLH‹ŒLLH‹ŒLLH‹ŒLLLH‹ŒLH—K–ÈŒLLLLH‹ŒL‹ŒL‹ŒL‹ŒL‹ŒL‹ŒL—KÎ–ÈŒLLLH‹ŒL‹ŒL‹ŒLLL‹ŒH‹ŒH‹ŒLLLL—KÎ–ÈŒLLL‹ŒLH‹ŒLH‹ŒLH‹ŒLH‹ŒLH‹ŒLLL—_NÙ[˜Ý[ÛˆÊ‹KËK‹Ê^Û]O[Ë]›[™Ý
ŠœËÌŽÙ›ÜŠ]ÈÙˆ
^Û][“ÖØ×NÚYŠ
Y›ÜŠ]LÚÎÚ
ÊÊY›ÜŠ]LÙNÊ^ÚYŠÚVÙHOOHŒHŠ^Ù
ÊÎØÛÛ[Y_[]Y
ÌNÙ›ÜŠÙI‰›ÚVÙ—OOOHŒHŽÊYŠÊÎÛŠKJÊ
Ù‹LJJœËÌ‹JÊËZ
JœË‹
‹Y
JœÊ‹ŽMËÊ‹ŽMËŒMJKYŸXJÏMŠœß_Y[˜Ý[ÛˆPÊ‹KËJ^Û]HˆØÍXÌØYH‹ÏHˆÍÍÎH‹OHˆÙLYXÌÈ‹ÏHˆÌMMY‹HˆØ˜ÎLMN‹HˆÍŽMLÍH‹]ž]ž‹OJ‹ÊOO›Ê
Ý‹ŠÝÊKJ‹Ë‹KKËÊOO›‹œ\
˜›Þ‹‹
ÝË‹ŠÞKKËÊKÏJ‹Ë‹KKÊOO›‹œ\
˜Þ[[™\ˆ‹‹
ÝË‹ŠÞKKËJKOJ‹Ë‹KKÊOO›‹œ\
œ›ÛÙˆ‹Ë
Ý‹ËŠØ‹KKÊKO]J
NÚYŠK›˜[YOOOH“\šÈ]X^HŠ^Û]VÈˆÙXY˜Í‹ˆÙXNMŽ‹ˆØÍNŽH‹ˆÙMØÌMH‹ˆØY˜ÌYH—KÏVÈˆØLÍˆ‹ˆÍY‹ˆÎLLH‹ˆØŽNÍNH‹ˆÍÍŒH—KVÈˆÍL™È‹ˆÌÍÍŒÌÈ‹ˆÎMˆ‹ˆÍØMMˆ‹ˆÍLŽMÈ—NÙ›ÜŠ]ÞKKË×[ÙˆÊ^Û]]JKJKÏSX]›X^
KŒ‹SX]›Z[ŠJKTËÌ‹J×ËÌŠKJJÔËÌ‹J×ËÌŠJJËJNÜ
ËKPËÌ‹KËËÊK
ˆÙXH‹K
Ì‹ÍKKËKKÊK
ˆØN‹K
ÍKÌ‹KÊËKÊË
_Y›ÜŠ]ÞKKËËË[ÙˆÍÊ^Û]]JKJKOSJ×ËÌ‹^OÌN‹LKSX]›Z[ŠJKTËÌ‹KWËÌŠKJJÔËÌ‹KWËÌŠKJKTËÌ‹JKJJÔËÌ‹JJKLJÓX]›X^
^ŠKÏ]JKJJÌKŽNÜ
ËKT‹Ì‹KÊËŒ‹‹ÊËŒŠK
–Ð×KK
ÞÌ‹KËÊNÛ]OU
ÞKŒL‹RJÌ‹
Ô	MJ‹MKT	LÏOOLKJ×Î”ÊKÌŠËNÏJÔÎ—ÊKÌŠËNOJË‹™JOO–Ù
ÞJÊÛ™N•ÊK‹ŠÓJÊËUÎ›™JWKUJS‹KSÊKUJ‹KSÊKOUJS‹KÊKUJ‹KÊKUJS‹
KÏUJ‹
NÛ‹šJ‹ËÖÐ×JK‹šJËÖÐ×JK‹šJ‹K‹ÖÐ×JK‹šJ‹‹ËÖÐ×JK‹šJK‹–Ð×JK‹šJË‹–Ð×JK‹˜˜\ŠÖÊÊÌŠIMWK‹ËŒ
NÛ]O^KPŠ”Ê‹ŒŽNÚYŠ	MOOL‰‰Š
ˆÎNMÍÍYH‹KKËKWÊ‹ŒNKŒMKËŒKKŒŠK
ˆØ˜NMMÌÈ‹K
ËŽM‹KWÊ‹ŒNKKŒÌ‹KŠJKZJXÛÛ[YNÜ
KËJËŒK‹Œ‹ËËŒŒŠK
KKÊÌKŽËJËŒM‹‹M‹ŒŒÌŠNÛ]X–Ð×NÙ›ÜŠ]ÏLÕÏÕÊÊÊ^Û]U
ÌËŒJÕÊKŒNÙ›ÜŠ]™HÙ–ËLKWJ^Û]ÙO^JÛ™J”Ê‹ŒŽNÜ
ËÙK‹JËŒLËKM‹KŽM‹ŒMÊK
KÙK‹LKŒJËŒ‹ŒÎŒNJNÙ›ÜŠ]YHÙ–ËLKWJ\
‹ÙJÝYJŒKŒL‹‹JËŒM‹‹‹ŒLËŒŒÊNÚYŠ

ÕÊÛ™JILÏOOL
^Ü
ÙK‹LKŒËJËKKŽ‹JNÙ›ÜŠ]YOLÝYOÎÝYJÊÊ\
YOOOLOÈˆØŽYHŽˆˆÍŒMÍÍLˆ‹ÙJÊYKLJJ‹L‹‹KËJËËŒÎKŒÍ‹ŒÊ___ZYŠŒI‰”	LÏOOL
^Û]ÏU
ÍKKTÊ‹LÎÜ
ËKÊÌKŒËJËŒMKŽ‹‹KŒŒŠK
KËJËÍK‹ŒÍK
K
KKÊÌKŒËJÌKLË‹ŒMKŒMŠNÙ›ÜŠ]™OLÛ™OŽÛ™JÊÊ\
JÊ™KÍKKJJŠ‹KŒLŠKÊËŒËJÌKKŒL‹KŒŽŒMJ_ZYŠ	MOOLJY›ÜŠ]ÏLÕÏÕÊÊÊ^Û]^JÊËLKJJŒK™OUÉLÈˆÙNXÍXÈŽˆˆÙMXÙ˜MŽÛ‹šJÙ
Õ‹KËÊÌ‹MKŠÑWKÙ
Õ‹KËÊÌKŽKŠÑJÌ‹ŒWKÙ
ÕŠËËÊÌKŽKŠÑJÌ‹ŒWK™JK‹šJÙ
Õ‹KËÊÌ‹MKŠÑWKÙ
ÕŠËËÊÌKŽKŠÑJÌ‹ŒWKÙ
ÕŠËËÊÌ‹MKŠÑWK™J_ZYŠŒI‰”	MOOOLŠ^Ù›ÜŠ]ÏLÕÏÎÕÊÊÊ\
ˆØŽNˆ‹JÐŠŠËËUÊ‹Ž
KËLKŽJÕÊ‹KJËÍKKKKŒÍJNÛ‹˜˜\ŠÙ
ÞJÐŠŒËŽËK‹ŠÑJÌKŒŽKÙ
ÞKPŠ‹KÊÌ‹ËŠÑJÌKŒŽKŒLŠ__ZYŠJ^Û]ÏJË
OO–Ù
ÞJÊJÑŠÐ×NÙ›ÜŠ]LLKÏLÞNMÞ
ÏLËŒKÊÊÊ^Û]SX]›Z[ŠNM
ÌËŒJKJ
Ñ
KÌ‹PÉMOOLÈˆÙ˜ÍXXHŽˆˆÙØØŒˆŽÙ›ÜŠ]OLÑOÑJÊÊ^Û]KM‹Ž
ÑJ‹Ž
Œ‹ÎPŠÍ‹Ž
Œ‹ÎÙ›ÜŠ]LÔÔŠÊÊ^Û]Ï^
Ê^
J”‹ÍO^
Ê^
JŠŠÌJKÍKŒNJÔŠ‹ŒMÍKŒNJÊŠÌJJ‹ŒMÍWÊ‹Ë
KÏWÊ‹Ë
KOWÊ‹KŠKWÊ‹KŠNÛ‹šJ‹KË
K‹šJ‹K
_ZYŠÊ^Û]WÊ‹ŒNJKÏWÊ‹ŒNJKOWÊ‹ŒÌÊKWÊ‹ŒÌÊNÛ‹šJ‹ËKˆØÍXÎYˆŠK‹šJ‹KˆØÍXÎYˆŠ__Y›ÜŠ]HÙ–ËLKWJ^ÚYŠŒLŒ‰‰žLßŒMI‰žMLŒMŽI‰žMÍJXÛÛ[YNÛ]QJËK]J‹
NÜ
ˆØ™ŒNH‹‹ŠËŒKŒMKKŒK^
ËŒ
K
ˆÙLÙØ™‹‹ŠËŽKKŒÍËŒ‹^
ËŒLŠ__Y›ÜŠ]Ù–ÌLMËMMNJY›ÜŠ]ÈÙ–ËLKWJ^Û]PÊŒLËPÊŒÍËSX]›X^
J
KJ
JJÍNÙ›ÜŠ]HÙ–ÑJ^Û]]JK
NÛ‹˜˜\ŠÙ
ÑK‹ŠÞKÙ
ÑKŠÞKŒMŠ_[‹˜˜\ŠˆÍLÍH‹Ù
ÑŠÞKÙ
ÔKŒKŠÞKŒÊNÙ›ÜŠ]OLNÑONÑJÊÊ^Û]QKÍ‹Q
ÊQ
J‹^
ËŒMŠŠILÌN‹LJKÏUKŒJŽÜ
ILÈˆÙM˜ØÈŽˆˆØMXŽXH‹‹ËKŽK‹KŽ
ÑILÊ‹KKŽŒLJ____Y›ÜŠ]Ý‹ÝË‹KWW[ÙˆË™[šY\Ê
J^ÚYŠN
Xœ™XZÎÛ]Ï]JËŠKÏ]ÌMŽŽNÚYŠ
ËËÊËK‹JÌK‹KJÌKŠK
‹ËÊ×ËÌ‹‹KËJK
KËÊ×ËKŒK‹JÌKŒKKŒKJÌKŒJKJ^Û]^O“KÏSX]˜ÙZ[
X]›X^
KJKÍÊNÙ›ÜŠ]LÑÎÑ
ÊÊ\
‹ÊÊÊ

ËJKÐËKJJžNŒ
KÊ×ÊÌKËŠÊÌŠ

ËJKÐËKJJ“JKÌËÎžJÌKËÓJÌNŒËÊ__Y›ÜŠ]ˆÙ–ËMÌ‹Ì—JY›ÜŠ]ÈÙ–ËM‹—J^Û]]J‹ÊKOYK›˜[YOOOH“\šÈ]X^H‰‰”PË™š[™
O”‹OOO]‰‰”‹OO]ÊNÚYŠ^J^Ü
Ë‹ŠÌKËMK‹MJKÊ‹‹ŠÌL‹Ë
KÊK‹ŠÌKËKKŒŠNÙ›ÜŠ]LÔÔŠÊÊ^Û]ÏTŠ“X]”KÍÙÊ‹ŠÓX]œÚ[ŠÊJËŒ‹ŠÌ‹ÊÓX]˜ÛÜÊÊJËŒ‹K‹‹J_Y›ÜŠ]ˆÙ–ËLKWJ\
ËŠÔŠŒËŠÌMKÊÍËKKKŒÍŠNØÛÛ[Y_[]O^Kœ‹Ï^KšZYÚÏXŠÔÎÙÊË‹ŠÌKËJËŒŽÊKÊ‹‹ŠÔËÌ‹ËKÊKÊK‹ŠÔÊ‹NËJËŒ‹KŒJKÊË‹ËMKËJÌKK
KÊ‹‹ËL‹ŒËËJÌ‹ŒKŒÊKÊK‹ËËJÌ‹KKŒÊNÙ›ÜŠ]LÔLŽÔŠÊÊ^Û]ÏTŠ“X]”KÍ‹O]ŠÓX]˜ÛÜÊÊJŠJÌKŒ
K]ÊÓX]œÚ[ŠÊJŠJÌKŒ
NÙÊ‹KËMKŒKKŒŒ‹ËŠK
‹KÊÌKK‹Œ‹MK‹Œ
_Y›ÜŠ]ˆÙ–ØŠÔÊ‹ŒÍKŠÔÊ‹ŽJY›ÜŠ]ÈÙ–ËLKWJ\
ËŠÚÊ“J‹ŒŽK‹ÊÓJ‹ŽMKKŒMŽŒÍJK
KŠÚÊ“J‹ŒŽK‹L‹KÊÓJ‹ŽNKKM‹ŒÌKJNÛ]WËLLŽKÏ]ÊÓJËŽMNÛ‹˜˜\ŠÙ
Ý‹L‹Ë
ÍŠÐ×KÙ
ÝŠÌ‹Ë
ÍŠÐ×KŒMJK
ˆÌ˜ÍM˜ˆ‹‹Ë‹ËŽŒNJNÙ›ÜŠ]ˆÙ–ËLKWJY›ÜŠ]ÈÙ–ÌWJ^Û]OXŠÔËNKŽM‹ZÊŒKŒÍNÛ‹˜˜\ŠˆÙLØÎMH‹Ù
ÝŠÔŠ‹ŽMKJËŒÌËŠÐÊËŒMWKÙ
Ý‹KKŒËŠÐÊËŒMWKŒŠ_[]^K›[\›×ÊÌMN—ÊÎK^K›[\›ÌMNŽNÚYŠK›[\›Š^ÙÊË‹ÊÌËŽËJ‹N‹ÊKÊˆÙMXMÍMˆ‹‹ÊÍKËJ‹NMKËŽJNÙ›ÜŠ]LÔLŽÔŠÊÊ^Û]ÏTŠ“X]”KÍŽÙÊŠÓX]˜ÛÜÊÊJ“J‹Œ‹ÊÍKÊÓX]œÚ[ŠÊJ“J‹Œ‹Œ‹KMJ_YÊË‹ÊÍËŽËJ‹ŽKŽ
K‹œ\
˜ÛÛ™H‹Ë
Ý‹ÊÎK‹ŠÝËJ‹ŽËŽJ‹Ž
_YÊ‹TÌ‹ËŒË
NÛ]VÙ
Ý‹ŠÝ×KOVÙ
ÝŠÌLKKŒÎŠÝÊËWKVÙ
ÝŠÎKMKŒ‹ŠÝÊËL—KVÙ
Ý‹MKKŠÝ×NÙ›ÜŠ]ˆÙ–ÖÕK—KÕ‹—KÐ‹KKÞ‹‹WJ[‹šJ‹‹”‹K›[\›ÈˆÙM™XXHŽˆˆÌ™MLŽŠNÛ‹˜˜\ŠK›[\›ØÎˆˆÙNÙŽMÈ‹Ù
ÝŠËŒËL‹ŽŠÝÊËŒMWKÙ
ÝŠÎKŽKL‹MKŠÝÊËWKŒ
_Y›ÜŠ]ˆÙ–ËLMËM×J^Û]Ï]J‹ŠNÜ
Ë‹ÊÌK‹‹LJK
‹‹ÊÌLK‹Œ‹LJK
K‹ÊÌŒK‹K‹LŠKJ‹ÊÌ‹‹LKLÊ_\
ËX]›X^
JLMËŠKJMËŠJJÌMË‹ŽKJK
JÌŒŽËËKŒKJKI‰™K›˜[YOOOH“\šÈ]X^H‰‰–ÊˆÙŽXÈ‹”‘PRÕÐUTˆ‹JÌMËŽ‹ŠNÙ›ÜŠ]ˆÙ–ËLKWJ^Û]Ï]JŠŒKŽ
NÙÊŠŒKÊÌMÌŒÍKŽ
NÛ]JKJOO–Ù
ÝŠŒJÞKÊÌŠÓKŠÍÌ
ËŒJ“X]œÚ[ŠJWNÛ‹šJŠ
KŠLK
KŠLKMÊKJK‹šJŠ
KŠLKMÊKŠMÊKJNÙ›ÜŠ]OLÞOÞJÊÊY›ÜŠ]OLÓOŽÓJÊÊ[‹˜˜\ŠËŠKŠÞJŒ‹LËSJŒKŒŠÊILËMNŒ
JKŠËŠÞJŒ‹LËSJŒKŒŠÊILÌ‹MJJKŒMŠNÜ
ŠŒJÍKÊÌKÌKŽK‹ŽKŒŠ_Y›ÜŠ]ˆÙ–ËLKWJ^Û]Ï]ŠŠÍÎÊKKLÎKO]JËŠNÜ
ËËJÌK‹Í‹Ì
K
‹ËJÎK‹Ì‹NŽ
K
KËJÌMËK‹ÌËKŒKŽJKJËJÌŒË‹ÍKLKÌJNÙ›ÜŠ]HÙ–ËLKWJ\
ËÊÓJŽKJÌLŠÌMŒKËŒ‹‹ŒÊK
KÊÓJŽKJÍ‹‹ŠÌMŒËËŠNÚYŠ
ËJÍŒKŠÌMŒ‹‹MJK
ËJÎ‹ŠÌMKËŽ
K
Y›ÜŠ]OLÓOÓJÊÊ^Û]Ï]ËLLJÓJËÏKLNÜ
ËJËÊJËKËKŒ‹Ê__Y›ÜŠ]Ý‹Ë‹W[ÙˆËœÛXÙJL
J^Û]O]J‹ÊNÜ
Ë‹JËKË‹KJK
K‹JÍËKË‹ËJNÛ]ÏXžKÏSX]˜ÙZ[
X]›X^
‹JKÌ‹ŒŠNÙ›ÜŠ]LÞÎÞ
ÊÊYÊˆÌÍÍLH‹ŠÊÏÊ

ËJK×ËKJJ˜ŽŒ
KJÍÊÊÏÌŠ

ËJK×ËKJJžJKŒMËÊ_\
KËJËLŽJJÍËKLŽK‹ËŠNÙ›ÜŠ]ˆÙ–ËLKWJ\
ŠËJŠËMŠJËŽKM‹KKË‹ŒÊNÚYŠJ^Ù›ÜŠ]KLNÝLNÝŠÊÊY›ÜŠ]ÏLÍNÝÏLLÝÊÏMJ^Û]]ŠNÜ

ÊÝŠILÈˆØX˜NNNŽˆˆØÎXÍYˆ‹‹J‹ÊJËŒÍKËŽKŒMKŽ
_Y›ÜŠ]Ý‹×[Ù–ÖËNL×KËMÎK×KËMK×KËMKL—KËMM‹L—KËML—KËLÌKL—KËLÌK—WJ\
ˆØŽNLLˆ‹‹J‹ÊJËŒKË‹Œ‹ŒL‹‹ŒŠNÜ
ËNËJNËMJJÌËŒËMKL‹ËŒKJKÊˆÙŽXÈ‹”ÕÔ‘TÈ‹NËJNËMJJÌËŒËMKŒÌ‹ŒJNÙ›ÜŠ]KLÎÝLÎÝŠÊÊY›ÜŠ]ÈÙ–ÍŒKÎJ\
KŠŒLJŠŒLÊJËŒKË‹ŒŒÍJNÙ›ÜŠ]ˆÙ–ËML‹L—JY›ÜŠ]ÈÙ–ÌŒJ^Û]]J‹ÊNÙÊ‹ŠÌ‹‹ËŒ‹KŒŠK
Ë‹ŠÍKŒKËKKŒ‹K
K
ˆÙ™™LØNH‹‹ŠÍKŒKËKŒKŽKKÊ_Y›ÜŠ]LÝÎÝŠÊÊ^Û]ÏKMÊÝŠ‹KLL‹O]JËŠNÙÊËJÌK‹K‹‹Ž
KÊËËJË‹‹K‹ŒLÊKÊËËJÌ‹Œ‹‹K‹ŒLÊ__\™]\›ˆL]˜\ˆÝOVÖÌLKKÌKLM×KÌŒÌKMMËM—KÌŒK—KÌMLÍKLKÎLËÍLŒ—KÍMËŒKLÍKÌËMËMWKËM‹MËMWWKOVÖÌLŒM×KÍNKLŒM×KÌLNLŒKÌN‹LŒÍ—KÌLWWKÓÏMË	ÏVÖËLLLËMÍKÌ‹ÍËŒ‹—KÌLLMÍKŽÍKŒÎKKËLMŒKLLM‹ÎKKNËWKÌMLLLŽËL‹NMK×WKÏVÞÚYˆœÝÜ™\È‹N‹ML‹Ž‹LLÌKÎŒŽŒŒMKX™[ˆH\œÙ[˜[‹˜[šÎŒ_KÚYˆ˜ÛÛ[X[™‹NLKŽ‹LLÌÎŒŽKŒ‹ŒŒX™[ˆHÚYÛ˜[Ù™šXÙH‹˜[šÎŒßWKÏVÞÚYˆœÙXH‹NŒŽL‹ÎŒMX™[ˆHÙXHØ]HŸKÚYˆœ›ØY‹NŒŽ‹LMÍ‹ÎŒL‹X™[ˆH[™Ø]HŸWKQ^Ë™›]X\

ÝŽ›‹Î™_JOO–ËLKWK›X\
O–Ý
ŠÎJÙKÌŠK‹ÎYKKLWJJKVÖËLLLKŽKŒ×KÌLLKŽKŒ×WK‘VÞÚYˆ˜Ü›ÝÛšÛ‹N‹MMËŽŒKXY[™Î‹ŒÚ^™NŒ‹KÚYˆ˜›YXØ[‹NŒËŽŒ‹XY[™Î‹KŒËÚ^™NŒ‹ŒßKÚYˆ˜Ü›ÝÛšÛ‹NÍŽŒÌÍKXY[™Î‹ŒKÚ^™NŒŸWKSÏ^Û˜[YNˆ‘Ü™^YÛ\ÜÈ›ØYÈ‹\Û[™ˆ›ÜÝ[ˆ‹]’ÝK\›ØXÚ–KØ]\ÎžËÛÜœÎ”Ë›X\

ÚY›‹N™KŽ›ËX™[šK˜[šÎœŸJOOŠÚY›‹N™KŽ
ÛËÌŠÌKŒËX™[šK˜[šÎœŸJJKÜÝÎ–ÞÚYˆœÙXK[Y‹]–ÖËLŒKŒWKËLŒK—KËLLKNWKËLLKŒWW_KÚYˆœÙXK\šYÚ‹]–ÖÌŒKŒ×KÌËLWKÌMKL×KÌMKŒ×W_KÚYˆ˜ÛÝ\‹]–ÖËL‹LŒ×KËL‹NLKÌËNLKÌËLŒ×W_KÚYˆœÝÜ™\È‹]–ÖËLŽKLLL×KËLŽKLMNWKËLL‹LMNWKËLL‹LLLWW_KÚYˆœ›ØY‹]–ÖÎLMŒ×KÎLNMWKËNLNMWKËNLMŒ×W_WK›ÞžÝN‹LŽKŽ‹LMËX™[ˆH\Ü]ÚÚ\ÝŸK™XXÚŒŒ™]™X[žÝNŽLËŽŒÍYŒLŒŸ_KPÏRÝK›X\

‹JOOžÛ]RÝVÓX]›X^
KLJWKÏRÝVÓX]›Z[ŠÝK›[™ÝLKJÌJWKO[ÖÌK]ÌK[ÖÌWK]ÌWKÏ[ÓËÓX]š\Ý
KŠNÜ™]\›–ÜŠœËZJœ×_JKÏRÝK›X\

Û‹KKÊOO–ËLKWK›X\
OO–ÛŠÚJ–PÖÛ×VÌKJÚJ–PÖÛ×VÌWKJJKÏVËœÛXÙJJK›X\

Û‹WK
OOžÛ]ÛËWOVÖÝNÜ™]\›–ÛËK‹W_JNÙ[˜Ý[ÛˆÑ
‹K
^Û]Ï[Ë™›Ü™\ÜÔÜÚYŠ[Ê\™]\›ˆ[Û]OYK[‹ž[ËžJ[‹žK[ËžŠJ›ËœÚYÛŽÜ™]\›ˆX]˜XœÊJOŽ	‰œ‹LŽI‰œŒŒÖÚK—N›[Y[˜Ý[ÛˆÊ‹KËJ^Û][ÖÌK]ÌKÏ[ÖÌWK]ÌWKOZVÌK]ÌKÏZVÌWK]ÌWK\Š˜Ë\Ê˜K[‹]ÌKYK]ÌWKJ
˜ËY
˜JKÛOJŠ™\Êš
KÛÜ™]\›ˆKLYKM‰‰OKLYKM‰‰™ŠÝOKŒOÝÌ—JÙŠŠÖÌ—K]Ì—JJÝJŠVÌ—K]Ì—JN›[Y[˜Ý[ÛˆMÊ‹K
^Û]Ï[Ñ
‹K
NÚYŠ[Ê\™]\›ˆÛ]ÚK—O[ÎÚYŠLßLM_OML
\™]\›ˆÙ›ÜŠ]ÜËKË[ÙˆÊ^Û]RÊK‹ËK
OÏÒÊK‹ËÊNÚYŠOO[[
\™]\›ˆ\™]\›ˆ]˜\ˆÐÏJ‹KÛËK‹×JOO“X]˜XœÊË[ŠO‹ÌŠÝ	‰“X]˜XœÊKYJOËÌŠÝ“ÏJ‹KÛËK‹×JOOŠ
‹[ÊKÊŠÝ
JJŠŒŠÊ
KZJKÊÊÝ
JJŠŒKÓÏTË›X\

ÝN›‹Ž™KÎ›ßJOO–Û‹K×JNÙ[˜Ý[ÛˆÛJ‹KÏL
^Û]O[Ñ
‹K
NÚYŠZJ\™]\›ˆLNÛ]Ü‹×OZNÜ™]\›ˆQœÛÛYJOO’ÐÊ‹ËËJJ_ÓËœÛÛYJOO’ÐÊ‹ËËJJ_œÛÛYJ
ØKËJOO“X]š\Ý
‹XKËXÊO
ÛÊOÈL‰ËœÛÛYJ
ØKËJOOœ“Ê‹ËËØKË
‹Í‹
‹Í—JJ_Y[˜Ý[ÛˆQ
‹KËO[Š^Û]HˆÎYYLH‹ÏHˆÌÌÌÎMÈ‹OHˆØÎX™ŽXÈ‹ÏHˆØYLH‹HˆÍXÍŽÌH‹HˆÌÍNÍ‹HˆÙY˜Mˆ‹HˆÙ™™ŒYH‹OHˆÍXMÍÈ‹HˆÍÎMØÍˆ‹ÏVÈˆÌÌÎM‹ˆÌÎM‹ˆÌÙÍH‹ˆÍLN‹ˆÍÍMMXH—KOHˆÍMÍH‹OHˆÌÍØÍÈ‹HˆÌÌ™ŒÍH‹ÏJËJOO
Kž
ÚËKžŠÙKœÚYÛŠ’JKJËK
OO–ÙKž
ÚËKžŠÙKœÚYÛŠ’WKOJËK‹‹ËKL
OO›‹œ\
˜›Þ‹ËKž
ÒK‹KžŠÙKœÚYÛŠ“‹KËKœÚYÛŠ–
KOJËK‹‹ËK
OO›‹œ\
ËKKž
Ó‹KžŠÙKœÚYÛŠ‘‹ËJKÏJËKŠOOžÛ]XŠ‹‹’JKÏXŠ‹‹“
KOXŠ‹‹‘ŠNÙKœÚYÛŒÛ‹šJ‹ËKÊN›‹šJ‹KËÊ_KÏJËK‹ŠOOžÔÊËKŠKÊËK‹ŠKÊËK‹
KÊËK‹Š_KJËKŠOO›‹˜˜\ŠËŠ‹‹’JKŠ‹‹“
KŠKÏ]Ê
KJËK
OOžÞJËKŽKŽKK
KJËJËË‹ŒKJKJ‹ËJËŒ‹Œ‹ÊKJ˜ÛÛ™H‹ËK
ËÎKŒ‹KŒ‹LŠ_KJËK
OOžÛ]SŽMOÌ‹ŒMNŒKJËK
OO–ÚÊÓÊ‘‹JÕJ‘‹
Ö
‘—NÞ
Š
KŠLÊKŒ
‘ŠKÊŠL‹ŠKŠËKMKLKJKŠ‹‹KË‹ÊKŠ
JKÊKŠ‹KŒKLKŒJKŠKËKLËLMJKŠ‹KŒL‹KŽ
J_KJËKŠOOžÛ]XŠ‹‹’JKÏXŠ‹‹“
KOXŠ‹‹‘ŠNÙKœÚYÛŒÚKšJ‹ËKÊNšKšJ‹KËÊ_NÙ›ÜŠ]ÚËK‹‹×[Ùˆ	Ê^Û]VÖËNKŒL×KÍËKŒWKÓŠ‹ŒLKŽNKÓŠ‹ŒMKŽ×KÓŠ‹ŒÌ‹ŽWKÓŠ‹ŒÍ‹ŽL—KÓŠ‹MÎKÓŠ‹NKÍ—KÓŠ‹Ì‹×KÓŠ‹ÍË×KÓŠ‹ŽKMWKÓ‹WWKV›X\

Ö‹×KJOO\œ˜^K™œ›ÛJÛ[™ÝŒŒ_K
‹ÊOOžÛ]UÊ“X]”JŒ‹ÌŒK™OKŽ
ËŒLJ“X]˜ÛÜÊŠ
ÓÊJËŒŽJ“X]œÚ[ŠŠŽSÊÜJ‹ŒŒŠKÙOSX]›X^
X]˜ÛÜÊŠJKYOSX]›X^
SX]˜ÛÜÊŠJKOSX]œÚ[ŠJ‹MÊÓÊJ
ÜJŠÉLOOLËKŽ‹ÊKYORJÓX]˜ÛÜÊŠJ‘Š‘Ê›™JÛJ‹ŒË]YJŠK\KÊ›[™ÝLJJJŒÍ‹™OZÊÓX]œÚ[ŠŠJ“
‘Ê›™JÛKYO\OOOLÝÊ™KYJKLLÊÖŠÊJÎ
œKÖ›[™Ý
J“X]œÚ[ŠŠŒ‹Ž
ÓÊJÍ
“X]˜ÛÜÊŠJÜJ‹ŒŠK[ÙJŒÎÜ™]\›–Ý™KYKYW_JJKOJ‹ËKL
OO–‹›X\

ËŠOO•ÊÊÖÕ—KUÊJœJÊOOLÒŽŒ
JNÙ›ÜŠ]LÖ›[™ÝLNÖŠÊÊY›ÜŠ]ÏLÑÏŒNÑÊÊÊ^Û]OJÊÌJILŒKRÖ—VÑ×KÏRÖ—VÜWKRÖŠÌWVÜWK™ORÖŠÌWVÑ×KÙOSX]œÚ[ŠÊ‹ŽM
ÓÊJ‹ÍJÓX]œÚ[ŠÊŒ‹ŒŒŠÓÊJ‹ŒKOJOOLŸOOM_OON
I‰›ÙO‹KŒŽÛÙO‹ŒÎÛN™ÖÌ×N™ÖÓX]›X^
X]›Z[ŠX]œ›Ý[™
Š‹ŒJÛÙJËŒMJJJWNÚYŠ
K‹ËŠK
K‹‹™JK
ÊÓÊIMOOOL	‰–Œ	‰–›[™ÝLÊ^Û]YOJ™KYK	
OOžÛ]YOTJ™KYK	
NÜ™]\›ˆYVÌJÏJYVÌKZÊJ‹Œ‹YVÌWJÏJYVÌWKRJJ‹Œ‹Y_NÕ
‰LÏOOLOÝŽKYJ‹‹ŒLŠKYJ‹‹ŒÍ
KYJ™K‹ŒMJJ__[]R˜]
LJNÙ›ÜŠ]LÖŒNÖŠÊÊU
‰LÏÙÖÍN›KÚËKÊÓŠÍWK–Ö—K–ÊŠÌJILŒWJ_Y›ÜŠ]ÈÙ–ËLKWJ^Ù›ÜŠ]ÕK[Ù–ÖÌLKMÍKÏÌŽŒKÌMLËLLÏÌNNŒNM—KÌLNLL‹M—WJ^Û]OZÊ•KPÊÒÓJ˜Þ[[™\ˆ‹‹K‹MKMK
KJœ›Ý[™‹KŠÍKŒ‹M‹M‹LJKJËK
ÎKŽŠÌKËKŒJK
ÔK
Í‹ŠÌWKÔK
ÌNŠÌKŽWKJK
KM‹ŠÎ
_Y›ÜŠ]ÕK[Ù–ÖÌWKÍLKL—KÎ‹NWKÌLLËLNKÌMMLWJ^Û]ZÊŒLLNÞJÊÕKÍ‹‹‹ËŽ
NÙ›ÜŠ]OKLŽÔOLŽÔJÊÊ^JË
ÔJ‹Œ‹
ÌKŒÎKÊÕKËŒMËŽ
KJ‹
ÔJ‹Œ‹
ÌKKÊÕKKŒË‹‹ŒLKËŽ
KÉ‰žJK
ÔJ‹Œ‹
ÌKÎÊÕKL‹‹Ž‹ŒÊ_[]OZÊŒLLNÙ›ÜŠ]HÙ–ËNKWJ^JJÕKNKÊÍ‹K‹LŠNÞJ‹KNKÊÌLËŒËŠKJËKËŒ‹ÊÍKŒËMŒMLJK
KLLÌKÊÍŠK
JÌLÌKÊÍŠNÛ]Ó‹—O]ÚÏÌŒWKÏ]ÊŠNÓJ˜Þ[[™\ˆ‹‹ÊÍ‹‹‹LŠKJ˜Þ[[™\ˆ‹‹‹ÊÌL‹ŒKŠÌKŠÌKKŽ
NÙ›ÜŠ]OLÕOMÕJÊÊ^Û]UJ“X]”KÍÎÞJ‹
ÓX]œÚ[Š
J“‹ŠÓX]˜ÛÜÊ
J“‹ÊÌMŒ‹ËŽKËK
__Y›ÜŠ]ÚËK‹—[ÙˆQ
^Û]Ï]ÊËJNÞJËKÊÓ‹Ì‹‹ŠKJKËKÊÓ‹
ËKŠËŽJNÙ›ÜŠ]OZËSÌŠÌÎÕOÊÓÌ‹LNÕJÏMŠ^J‹KKÊÓŠÌKŒËËŒ‹‹‹Ê_Y›ÜŠ]ÝŽšËÎ’_[ÙˆÊ^Ù›ÜŠ]Ù–ËLKWJ^Û]S
ŠJÌ‹ŠK]Ê‹ÊNÞJË‹ËŠÌLKŒ‹ËŒ
KJK‹ËŠÌNKŽ‹K
K
‹ÊÌËŽŠÍÊ_^J‹ËÊÊJÌNK‹JŒŠÍK‹ËŒŠKJÊÌËÊÊJÌNKŽLËKŽJ_Y›ÜŠ]ÝNšËŽ’KÎ“‘‹“Ÿ[ÙˆÊ^Û]Ï]ÊËJNÞJ‹ËKÊÓ‹Ì‹‹ŠKJœ›ÛÙˆ‹ËKÊÓŠÌ‹Ž
‹‹Š‹Ì‹ÊKJËËJÑ‹ÌŠËŒÊÌË‹Œ‹ËŒŠKJKËJÑ‹ÌŠËŒËÊÌËŒËËKŒŽK‹ŒJKJËÊËŽKJÑ‹ÌŠËŽ‹ÊÌËŒÌËŒNKŠK
ÊÍJÑ‹ÌŠË‹ÊÍK
K
ÊÓ
‹ŒÌKKÊÓŠÍ
_[]OZSË˜›Þ]ÊKKKŠNÞJKKK‹ŠË‹KŽMŠKJKKK‹LËŠÌ‹ŽÍKKŠK
KKMŒ‹K‹ŠÌËŽ
NÙ›ÜŠ]ÏKLÍÚÏLÎÚÊÏMŠ^Û]OZÏÍÌLŽŒLËVËRKËÊRKÊJËŒ×KVÒKÊÍ‹ÊKÊÍŠJËŒ×N×ÊÉLLOOLØNœ‹ÒKËÊKÊJËŒ×K‹ËRKÊÍ‹ÊRKÊÍŠJËŒ×J_Y›ÜŠ]ÏKLŒNÚÏLLNÚÊÏLÌÊY›ÜŠ]HÙ–ËLMKMWJ^Û]]ÊKÊNÞJKË
ÌKŽŒÌ‹ŒÌ‹ËÍÊK
KË
ÍŒMJ_Y›ÜŠ]ÏLNÚÏK›[™ÝÚÊÊÊ^Û]ÒKOVVÚËLWKÑ‹—OVVÚ×KÏSX]˜ÙZ[
X]š\Ý
‹RK‹S
KÍJKOJ
OOžÛ]ORJÊ‹RJJ–ÓËS
Ê‹S
J–ÓÊÒ
NÜ™]\›–ÔK‹ÊKŠJËŒW_NÙ›ÜŠ]LÖÎÖ
ÊÊWÊ	MÜŽ˜KJLJKJJKJ
ÌKJKJ
ÌKLJJ_Y›ÜŠ]ÚËW[Ù–ÖÌLŒWKÌLKLŒÌ—KÌNL×KÌ‹LNWJ^Û]]ÊËJNÞJËK
ÌKŽKŒÍKŒÍKËŽ
K
ËK
ÍŒJ_[]JÚËKJOO–ÚËK
ÝÊËJJËŒWKJËK
OOšË›X\

‹ŠOO‘ŠÊVÓ—KQŠJ“
NÙ›ÜŠ]ÚËÒK‹—W[ÙˆË™[šY\Ê
J^Û]ÏSX]›X^
‹X]˜ÙZ[
X]š\Ý
–ÌKRVÌK–ÌWKRVÌWJKÍŠJNÙ›ÜŠ]OLÕOÎÕJÊÊ^Û]^ŠŠK‹KÓÊJK^ŠŠ‹KÓÊJKO^ŠŠ‹
JÌJKÓÊJK^ŠŠK‹
JÌJKÓÊJN×ÊILÏØNœ‹KŠNÙ›ÜŠ]Ö‹×[Ù–ÖÖ—KÒWWJ^Û]OJ‹ÊOO–Ò–ÌK–ÌWK–Ì—JÕ×NÖ–Ì—K]Ê–ÌK–ÌWJO
ÊË‹ËJËM
KJ‹M
JK
J‹‹ŽJKJË‹ŽJKŒÊK
‹J‹ËŒJKŒ
J_ZYŠÏË›[™ÝLI‰•OOOSX]™›ÛÜŠËÌŠI‰–Ì—K]ÊÌKÌWJOŒLŠ^Û]JÌJÒÌJJ‹KÏJÌWJÒÌWJJ‹KO]Ê‹ÊKJÌ—JÒÌ—JJ‹K\NÞJ‹ËJÒ‹Ì‹KŽŠKJË‹ËJÌKŒÍK‹‹‹ŽK‹Ê___Y›ÜŠ]ÏKLÎÚÏNÚÊÏNJY›ÜŠ]HÙ–ËLLËLWJ^Û]]ÊËJJÌMNÞ
ÚËKM×KÚÊÎ‹KKŽKŠK
ÚËKM×KÚÊÎKKM×KJ_T
LËÌÊLËÍ
JÌLŒŠ_Y[˜Ý[Ûˆ›J‹KËK‹Ê^Û]ØKËOTJJKVÈ˜\˜ÝXÈ‹™Ù\ˆ‹œÚ[\ˆ‹›Û™ÚÝ\ÙH‹š[H—Kš[˜ÛY\ÊK˜Ý[\™JKOV×NÙ›ÜŠ]ˆÙ–ËLKWJY›ÜŠ]ÈÙ–ËLKWJ]Kœ\Ú
ÝŠŒÊŒÏŒÓX]”NŒJK
YŸOO]ÊI‰Kœ\Ú
ÝŠLKÊŠŒŠÍ
œŠ
JKÏŒÓX]”NŒJKY‰‰œŠ
O‹ŒŽ	‰Kœ\Ú
ÝŠŠŒŠÍ
œŠ
JKÊLK]Š“X]”KÌ—JNÛ]YKœÚ]\Ë™š[™
O‹žOO]	‰‹žOO[É‰–ÈœÜ‹ÝÛˆ—Kš[˜ÛY\Ê‹šÚ[™
JKÏ\‘
JNÚYŠ
XÓÊ‹KËKË
NÙ[ÙHYŠÏ‹ŠY›ÜŠ]ˆÙ–ËLKWJY›ÜŠ]ÈÙ–ËLKWJ^Û]]
ÝŠLO[ÊÝÊNÊÏ‹Î_OO]ÊI‰œ›ØY\Ý[˜ÙJK‹JOŒM‰‰˜ÛØ\Ý\Ý[˜ÙJK‹JOŒÌ	‰Kœ\Ú
ÝŠLÊKÏŒÓX]”NŒJ_[]OJKœÝ[JÓX]™›ÛÜŠŠ
JK›[™Ý
JI]K›[™ÝÙ›ÜŠ]Ý‹ÝË‹WW[ÙˆK™[šY\Ê
J^Û]O]
ÝËÏ[ÊØ‹Ï]OO[OÌKŒN‹ŽÊËŒLÊœŠ
NÕ\Š‹KKJKÊKËKËËOO[JK‹˜›ØÚÜËœ\Ú
ÓKËÊŒLŠË—J_ZYŠ\Ê\™]\›ŽÛ]O]JJOOOH™ÚX[ÍŽŒÜËšÚ[™OOHÝÛˆ‰‰™K˜[Y[‰‰Õ
‹KÊÍKJK	‰Õ
‹KËKŠNÙ›ÜŠ]ˆÙ–ËLKWJ^Û]Ï[ÊÝŠŒÍKZJÊNÙ›ÜŠ]HÙ–ËLKWJ^Û]Ï]
ÌLÊ“KÏZJËÊNÛ‹œ\
˜Þ[[™\ˆ‹ËËÊÍÊÐKÌ‹ËKMŠÐKJK‹œ\
˜˜[‹ËÊÌMJÐKËŽKKKŽJK‹œ\
œ›ÛÙˆ‹ËÊÌM‹JÐKËKÌ‹KKKÌŠK‹˜›ØÚÜËœ\Ú
ÔËËKŒWJ_ZYŠŸK˜[Y[ŠXÛÛ[YNÛ]OJKÏL
OO–ÝLLÊÓJŒ‹ŠÌM
ÐKMÊ“JŠKSJKTËÊËŒN
”×NÚYŠXSÊ‹KKÝ‹×KKØKËJJY›ÜŠ]OLÓOLÓJÊÊ[‹˜˜\ŠËJKÌL
KJ
JÌJKÌL
KŒJK‹šJJ
JËŒJKÌL
KJ
JËŽJKÌL
KJ
JËJKÌL‹ÊKÚKVÓIL×J__Y[˜Ý[ÛˆSÊ‹KÛËK—KËØKËJ^Û]JKË‹‹›JOO›‹œ\
K‹‹™Ë‹‹›JK]OOžÙ›ÜŠ]LÜLÜ
ÊÊ[‹˜˜\ŠK
ÌL
K


ÌJKÌL
KŒJ_NÚYŠKÙX]\OOHœÛ›ÝÈŠ^Û]OJÊOOžÛ]OYËÍÊ“X]”KÌŽÜ™]\›–ÛÊÜ
ŒLËŠ“X]˜ÛÜÊJKJÊM‹
ÜÊJ“X]œÚ[ŠJKŠÌKŒJ“X]œÚ[ŠJŒŠW_NÙ›ÜŠ]Ù–ËLKWJY›ÜŠ]ÏLÙÏÎÙÊÊÊ[‹˜˜\ŠˆÙM™LÙˆ‹JÊKJÊÌJKÌ‹KŒŠ™ÊNÙ›ÜŠ]LNÜÜ
ÊÊ^Û]ÙËKWO]
ÎKŠNÛ‹˜˜\ŠËÙËJÌK‹WKÙËKKŒËWKŒJK
˜˜[‹	LÈˆØNXÌØˆŽˆˆÙLH‹ÙËKLKWKŒËKŒMKJK
˜ÛÛ™H‹	LÈˆØNXÌØˆŽˆˆÙLH‹ÙËKL‹ËWKŒM‹ŽŒŠ_\™]\›ˆLZYŠKÙX]\OOH™[X™\ˆŠ^ÙŠˆÌØL™ŒÌÈŠNÙ›ÜŠ]OLNÝOÝJÊÊ^Û]ÜËWO]
KÎÊNÙ
˜˜[‹ILÈˆØNÌ˜ÈŽˆˆÍ™™Œ˜H‹ÜËWKÌ‹‹ÌŠK
˜˜[‹ˆÙ™˜ŒH‹ÜËKKWK‹ŒÍŠ_Y›ÜŠ]HÙ–ËLKWJY
˜Þ[[™\ˆ‹ˆÌØL™ŒÌÈ‹ÛÊÌLÊKJÌNŒJÜË—KKKKKJK
˜ÛÛ™H‹ˆÙ™ŽLÍH‹ÛÊÌLÊKJÌŒ
ÜË—KK‹ËJK
˜ÛÛ™H‹ˆÙ™™MÈ‹ÛÊÌLÊKJÌNKŠÜË—KMKKŽMJNÜ™]\›ˆLZYŠÈœ˜Z[ˆ‹œÜ]X[‹›Z\Ý—Kš[˜ÛY\ÊKÙX]\ŠJ^ÙŠÊNÙ›ÜŠ]OLNÝOŽÝJÊÊ^Û]ÜËWO]
KÍŠNÛ‹˜˜\ŠˆÍMÎ‹ÜËWKÜËLKWKŒŠK
˜ÛÛ™H‹ÜËLKŒKWKKŒKŽKŒJK
˜Þ[[™\ˆ‹ILÈˆÙ™™NHŽˆˆØNYM™‹ÜËL‹ŒKWKMKKŒËMJK
˜Þ[[™\ˆ‹ˆÍMÎ‹ÜËL‹ŽKWKËŒKÊ_\™]\›ˆLZYŠKÙX]\OOH™\ÝŠ^Û]OHˆÙŒYØYHŽÙ›ÜŠ]LÜÜ
ÊÊ^Û]Ï\ÍOJ
ÌJKÍÐK—O]
ÊKÝË—O]
JKO\	LÚNÙ›ÜŠ]HÙ–ËLKWJ^Û]ÏVÐK‹—KÏVÝË‹—KVÊJÝÊKÌ‹
ŠØŠKÌ‹LKKŠÍ‹J“WNÛ‹šJËËJK‹šJËËJK‹˜˜\ŠËÞÌKÌWKKŒKŠËŒWKŒ
__\™]\›ˆLZYŠKÙX]\OOH˜]\›Ü˜HŠ^ÙŠˆÎNLØHŠNÙ›ÜŠ]OLNÝOMÝJÊÊ^Û]LJÌKJ“X]˜XœÊX]œÚ[ŠJŒ‹ŒJJKÙËKWO]
KÌM
NÙ
˜›Þ‹ÈˆÎY™Œ‹ˆØÍM™™ˆ‹ˆÎ˜Î™ˆ—VÝIL×KÙËK\Ì‹KŒ‹WKŒŒ
_\™]\›ˆL\™]\›ˆL_Y[˜Ý[Ûˆ‘
Š^Û]OVÈ›Ù‹œ›ÛXH‹Ú]H‹˜˜X™[‹š[ˆ‹œØ[Ûˆ‹œÝÛ™H‹™YÈ‹œ\˜]H‹˜ÚÛH‹œÝ[Y\ˆ‹œÝØZ[H—Kš[˜ÛY\Ê‹˜Ý[\™JKVÈ˜\˜ÝXÈ‹™Ù\ˆ‹œ˜[˜Ú‹œÚ[\ˆ‹›Û™ÚÝ\ÙH‹š[H—Kš[˜ÛY\Ê‹˜Ý[\™JKÏSX]›Z[ŠKX]œÜ\
‹Ê›‹š
KÍLŒ
NÜ™]\›ŠOÌKŒŽËÎ‹ŽLŠJŠŒN
ËŽŠ›Ê_Y[˜Ý[ÛˆÓÊ‹KËK‹Ê^Û]O\ËšÚ[™OOHÝÛˆ‹Ï\‘
JKSX]œ›Ý[™

OÌÌŽŒMÊJ˜ÊKV×NÙ›ÜŠ]Ù–ÌKLWJY›ÜŠ]ÈÙ–ËLKWJZœ\Ú
ÍLJœLJ™ËÏŒÓX]”NŒJNÙ›ÜŠ]LÜ
OÌÎŒŠNÜ
ÊÊ^Û]ÏMÎ
Ü
ŒŽÙ›ÜŠ]HÙ–ÌWJY›ÜŠ]HÙ–ËLKWJY›ÜŠ]ˆÙ–ËLKWJHXI‰›OOOL_œ\Ú
OÖÝŠŒJ™ËŠ‹SX]”KÌ—N–ÐJ™ËŠŒŒÓX]”NŒJ_ZYŠJY›ÜŠ]Ù–ÍÎLLÌJY›ÜŠ]ÈÙ–ËLKWJY›ÜŠ]HÙ–ËLKWJZœ\Ú
ÙÊœJLKOŒÓX]”NŒKÛJLKÊœ[J“X]”KÌ—JNÛ]LVÌKO[™]ÈX\Ù›ÜŠ]ÜËW[Ùˆ
^ÚYŠ[
Xœ™XZÎÛ]O]
Ü[ÊÙÎÚYŠÛØ\Ý\Ý[˜ÙJKKŠOÌŸ›ØY\Ý[˜ÙJKKŠOMßKœÚ]\ËœÛÛYJÏO”ÈOO\É‰“X]š\Ý
KTËž‹TËžŠO
ËšÚ[™OOH˜Ø\][ÌŽMŒN
JJXÛÛ[YNÛ]ÏZJKŠNÚYŠÖÎKWKËNKWKÎKNWKËNKNWWKœÛÛYJ
ÔË×JOO“X]˜XœÊËZJJÔËŠ×ÊJOŒ‹ÊJXÛÛ[YNÛ]KŽJËŒLŠ“X]˜XœÊX]œÚ[ŠJÌJÝŠJNÕ\Š‹KKË‹K‹ŠK‹˜›ØÚÜËœ\Ú
ÐK‹LŠ˜ŠË—JK
ÊÎÛ]OSX]˜XœÊ
O“X]˜XœÊÊOÜ™ËOJOOO\ÌŒŠJÊOŒÌNŒ
NÚYŠ–ÓWOSX]›X^
–ÓWKX]˜XœÊJJK‰‰“X]›Z[ŠX]˜XœÊ
KX]˜XœÊÊJOOOMLJ^Û]ÏSX]˜XœÊ
OSX]˜XœÊÊOÌŒKÏTÊÈ‹ŠÓX]œÚYÛŠ
JÈ‹ŠÓX]œÚYÛŠÊKTÏÙÎœÝKœÙ]
ËØ^\Î”Ë[Û™ÎžÚYN“X]œÚYÛŠÏÜ™Ê_J__Y›ÜŠ]Ø^\Îœ[Û™Î™ËÚYN›_[ÙˆK˜[Y\Ê
J^Û]OJ‹ÊOOžÛ]SX]œÚYÛŠÊJ‹O[JŒÍËJÝËO]
ÊÞN˜ŠKÏ[ÊÊØŽžJNÜ™]\›–ÓKJKÊJËŒMË×_NÙ›ÜŠ]MNÝX]˜XœÊÊNÝŠÏM
^Û]ÏPJ‹LKŽ
KPJ‹KŽ
KOPJŠÍKŽ
KOPJŠÍLKŽ
NÛ‹šJË‹KˆØXŽYˆŠK‹šJËKKˆØXŽYˆŠ__\‰‰™‹™›Ü‘XXÚ

ÊOOžÛ]OJKŠOOžÛ]ÏYÉLÐN‹PK]
ÊÏÝÎŠKO[ÊÊÏÝŽÊNÜ™]\›–Ø‹J‹JJËŒMW_NÙ›ÜŠ]OMNÐOÐJÏM
^Û][JKMJKÏ[JKJK[JJÍJKO[JJÍMJKOVÈˆØ˜ÎLY‹ˆÙL˜Ž‹ˆÎMŽ‹ˆØÍMˆ—VÙKœ]š[™×NÛ‹šJ‹Ë‹JK‹šJ‹K‹J__J_Y[˜Ý[ÛˆÑ
‹KËJ^Û]SX]˜][ŒŠ™™ŠKÜËKËOTJJNÙ›ÜŠ]LÙ›ŽÙ
ÊÊY›ÜŠ]ˆÙ–ËLKWJ^Û]ÝKO]œÚ[
ÍŠÙ
œÝ\ŠŒŒŠKÏKÎ
ËŒLŠ“X]˜XœÊX]œÚ[ŠJÜ
JNÚYŠ\Š‹KKÊK
K‹YŠ“X]”KÌ‹ËKOO]›‹LI‰™OOLJK‹˜›ØÚÜËœ\Ú
ÝKLŠ™ÊË—JKZJXÛÛ[YNÛ]OLÍŠÙ
œÝ\OJKÊOOžÛ]×ËO]œÚ[
JÓKŠ”ÊNÜ™]\›–×ËÊË
JËŒLË_KPJL‹
KÏPJ‹
KPJ‹MŠKOPJL‹MŠNÚYŠ‹šJ‹Ë‹ˆØÎLŠK‹šJ‹‹KˆØÎLŠKOOLOO]›‹LJ^Û]ÓKË×OPJMË
NÛ‹œ\
˜Þ[[™\ˆ‹KKÊÌËËŒŒ‹‹ŒŒŠK‹œ\
˜˜[‹KÊÍ‹ËŽKKŽJK‹œ\
œ›ÛÙˆ‹ËKÊÍËËKËJ___Y[˜Ý[ÛˆQ
‹KËK‹ËJ^Û]ÜÚ[Ž˜ËÛÜÎ›NšX^™Z[Ž™ŸOSX]OLŠšZJÊKÏHˆÙŒŒØÈ‹OHˆÙ™™NNH‹OHˆØLXŒÌÈ‹HˆÙ™™YXØÈ‹ÏHˆÌŒÌÎMˆ‹HˆÌYNNMÈ‹ÞKK×OVÖÈˆÌMÌÍXÈ‹ˆÌLX™X˜ˆ‹ˆÙ™MXˆ—KÈˆÍXŒ™N‹ˆÙ™NMLˆ‹ˆÙ™˜Î˜È—KÈˆÌÌÍ‹ˆÍØÙL™H‹ˆÙMŽNY™—KÈˆÌŽÍÈ‹ˆØÌÙL‹ˆÙÍŽˆ—KÈˆÍNLÍÈ‹ˆÙ™Îˆ‹ˆÎYY™L—WVÙKœÝ[IMW_ÝË‹ˆÙŽMÎH—KÏJ‹ŠOO–Ý
Ó
Ñ‹ÊÓ—KJ‹‹ËKKL
OO›‹œ\
‹‹‹—Ê‹ËJKKŠKÏJ‹ŠOO›‹˜›ØÚÜËœ\Ú
Ý
ÓÊÑ‹—JKJŠOOšJ
ÓÊÑŠK\J‹‹ËKUKUJOOž
ÏÈœ›Ý[™Žˆ˜˜[‹‹‹ËK
KJ‹‹ÏLÊOOž
˜Þ[[™\ˆ‹‹‹ËŠKOJ‹‹ËKOL
OOž
˜›Þ‹‹‹ËKJKJ‹‹ÊOO›‹˜˜\ŠÊ‹‹‘ŠKÊ‹‹“ŠKÊKJ‹‹ÊOO›‹šJÊ‹‹‘ŠKÊ‹‹“ŠKÊ‹‹“ÊK
NÙ[˜Ý[ÛˆŠ‹‹ËJ^Û]YŠ
‹ŠKM‹ËLÊNÞ
˜ÛY™ˆ‹‹
ÊÖ
KÌ‹‹KËVJKÊ‹‹JËŽJ_Y[˜Ý[ÛˆÊ‹‹ËOLLLO]J^Û]\ÏÌÌŽŒL‹\ÏÍŽŒÎÙ[˜Ý[ÛˆÊKŠ^Û]ÏR
ÊKR
JœKÚ‹]J’‹Ö‹™OSŠÓÊ›
ŠKÙO[
ÊJ›™KYOXÊÊJ›™KOXÊŠJ“ËYO]YJ›

K[J˜Ê
K™O]YJ˜Ê
JÛJ›

NÜ™]\›–ÛÙJ›
JK]™J˜ÊJKŠÐYKÙJ˜ÊJJÝ™J›
JW_Y›ÜŠ]OLÜOŽÜJÊÊY›ÜŠ]LÒŽÒŠÊÊ^Û]ÏQÊKŠKQÊJÌKŠÌJNÞŠËÊKŠÌJKŠKŠË‹ÊJÌKŠJ__Y[˜Ý[ÛˆJ‹‹ËK
^ÞŠ‹JKŠ‹ËJKŠKŠKŠKËŠ_\ÝÚ]Ú
J^ØØ\ÙH›Üœ™\žHŽžÔŠKKNJK
ËŒ
K
‹ŽKMÊK
K‹N
NÙ›ÜŠ]LÓÎÓ
ÊÊ^Û]LÌ
ÌLJ“KJ“
ËŒÊ™KœÝ[KÏSOOLOËKŽ‹ŒÎJÓ
‹ŽÚYŠÊOOLOÓN™Ë‹‹KŽ‹ÊK
OOLÔÎ“KŠ›
ŠK‹Š˜ÊŠKJÓ
KÊ^Ô
‹QŠ›
ŠK‹QŠ˜ÊŠKÊNÙ›ÜŠ]OLÕOLŽÕJÊÊ^Û]UJKÌLŽÞ
˜˜[‹OOLÛN™Ë

J‘Š›
ŠKXÊ
J‘Š˜ÊÊJ˜ÊŠKŠØÊ
J‘Š›
ÊK

J‘Š˜ÊŠJØÊ
J‘Š˜ÊÊJ›
ŠK‹‹Š___ZYŠÊY›ÜŠ]LÓÓ
ÊÊ^Û][

šÍ
J‹XÊ
šÍ
JŽÔŠK‹‹N
K
˜ÛÛ™H‹Ë‹‹KMJK
K‹Ì‹‹KŽ
_Xœ™XZßXØ\ÙH™›ÜÜÚ[ŽžÙ›ÜŠ]LÓÓ
ÊÊ^Û]KMJÌLÊ“XÊ
‹JJËÏKŽ
Ë
˜Ê
‹JKOQ
‹ŠNÔ
‹‹JÌÍŠ“Ë‹J“ËJ“ËL
NÙ›ÜŠ]Ù–ËLKWJ^Û]SŠÌŒŠ–
“ËOQ
ŠNÐÊ‹ËŒJNÛ]VÒKLË—KVÓŠÖ
ŒŽ
“ËJÌŒJ“Ë—KÏVÓ‹JÌÍŠ“Ë—NÜÏÊŠˆÙNXÙY‹‹‹‹J“ÊKŠ‹‹ËËŒÊ“ÊK
˜˜[‹‹‹‹–‹
“Ë
“Ë
“ÊK
˜ÛÛ™H‹‹ŠÍ
–JÍŠ“Ë‹ËMJ“ËÊJNŠŠ‹‹‹ÒMJ–JÌNJ“ËŠÌ×JKŠ‹‹ËÒMJ–JÌNJ“ËŠÌ×JJ__T
‹MKKL‹ŒNKMÊK
ˆÙ˜ŽN‹MKM‹LKKLÊKÊMKMKMÊNÙ›ÜŠ]Ù–ËLKWJZYŠ
ËMJÓ
ŒL‹‹ËŠKŠ‹ËMJÌLJ“ÍKWKËMJÌNJ“Œ‹ŽWKJKÊY›ÜŠ]LÑNÑŠÊÊ^
˜ÛÛ™H‹‹MJÎJ“LLŠÑŠ‹KŠNØœ™XZßXØ\ÙH™˜[ÈŽžÛ]VÈˆÍXÍÍ‹ˆÍŒMÙŽÈ‹ˆÍLMÌÈ—NÙ›ÜŠ]KLÎÑLÎÑŠÊÊ^Û]QŠŒMËÏKLÌ
ÑŠ‘ŠŒËOLLQŠ‘ŠŽ
ØÊŠ
JŒLÚYŠŠÊŠÌÊIL×K‹ËKNJK
˜ÛY™ˆ‹ˆÍŽXYÈ‹‹KËM‹KMJKÊY›ÜŠ]LÖÎÖ
ÊÊ^Û]V
KÍËOSŠÌLŠ›

KSÊÌLŠ˜Ê
NÞ
˜˜[‹	LÈˆÍMˆŽˆˆÎLXÎM‹KJÌË‹‹‹ŠK‰‰ŠˆÌÍÍØÍH‹ÔKK—KÔJÌ‹KLŒÊœŠ
KŠÍWKJ__Y›ÜŠ]Ñ‹‹×[Ù–ÖÌLKLMKÍŽKLKMWKÌÍLŒWJ^Û]OQŽLÍŽ‘ÌÌÎŒŽÚYŠOŒ‰‰ŠJˆÍMŒÌÈ‹KÌ‹‹MÊŒŠÌLKKŽ
KÊ‹MJJKJˆÍ˜˜Y‹
ŠÕJKÌ‹‹ÊŒ‹‹UKŠKÊY›ÜŠ]KMNÖMNÖ
ÊÊ^Û]V
“Ê‹ŒŽÑJ	LÈˆÎYXÙ˜HŽˆˆØŽY˜™™ˆ‹
ŠÕJKÌ‹ŠÌËŒ‹JÜŠ
K‹UKŽ
K
˜˜[‹ˆÙM™™™ˆ‹JÌKŠÍKŠ
JŠÌKJ__^
˜Þ[[™\ˆ‹ˆÍŒYMˆ‹KNKŽ‹Ž
NØœ™XZßXØ\ÙHš\œŽžÙ›ÜŠ]Ù–ËLKWJZYŠŠKN
“ŽLJKŠËÓ
ŒNŒKKÓ
KKŠKŠKÓ
KKÓ
ŒÌLKJK
K
ŒÌL
KÊY›ÜŠ]LNÑÎÑŠÊÊ^Û]LÍJÑŠËÏS
ŠJÑŠŒËJNÒJÓË‹KÓÊÌL
“ŠÌMWKÓÊÍÊ“‹KÓÊÌN
“ŠÌŒKÓÊÎJ“ŠÍ‹×K‹Ê_ZYŠJK‹KŠKJËŒ‹ËLLJKÊY›ÜŠ]KNÓNÓ
ÊÊ^Û]S
ÐŠKÑ‹ŒŠÙ
X]˜XœÊŠKLMÊJŒ‹KÑ‹KK
K
˜˜[‹K‹KKŒË‹KŒÊ_Xœ™XZßXØ\ÙHœZ[œÈŽ˜Ø\ÙHšXÙYØ]HŽžÛ]XOOOHšXÙYØ]H‹SÈˆÍÌ™™ÈŽˆˆØÙXLÎH‹SÈˆÙY™™™ˆŽˆˆÙŽYØLHŽÚÊ‹ÎKË
KÊ‹K‹
NÙ›ÜŠ]ÈÙ–ËLKWJZYŠŠ‹ÎJ“ËËL
KJ‹ÎJ“ËŒ‹KŒÊKŠ‹N
“ËLMŒ
K
˜ÛÛ™H‹‹N
“ËÍËLMKÍKJKÊY›ÜŠ]OLÕOÎÕJÊÊ^Û]SÊŠ
ÕJJKLMJÕJŒËOQ

JÎ
ÜŠ
JŒÍÎÔŠ‹K
K
È˜ÛÛ™HŽˆ˜›Þ‹‹JÌ‹ËÌNKÊK
˜˜[‹ˆÍŽNMÍMH‹JÍ‹K‹J_ZYŠ
^ÚÊˆØY™˜Y™ˆ‹KM‹KŠNÙ›ÜŠ]ÏLÓÏŽÓÊÊÊPŠ‹ÌKKÛ
ÊšÌÊJŒNKJØÊÊšÌÊJŒNKKK
_Y[ÙHYŠ
KL
KÊËMKŠKÊY›ÜŠ]ÏLÓÏLNÓÊÊÊ^Û]OSÊšÌLÐŠËÛ
JJŒM‹
ØÊJJŒM‹KÛ
JJŒŽ
ØÊJJŒŽKKŠ_Xœ™XZßXØ\ÙH›Ü˜ÚYŽ˜Ø\ÙH›Ý\ÈŽžÛ]XOOOH›Ü˜ÚY‹SÎŒÔŠˆÌÌMÎMLÈ‹‹ÍÎŒLÊNÙ›ÜŠ]LÓNÓŠÊÊ^Û]ÏSŠŒ‹OS‰LËMŒËUJŒMKQ‹LMŠÕJŽKOJ‹‹ÊOO–ÚŠ›
ÊÑÊK‹Š˜ÊÊÑÊWNÚYŠJÌKJ
‹‹
ÌLK
KJ
‹‹
ÌL
KJ
ÌN
ÕJŒLK
KJ
‹
ÌË
KOOOLÈˆÍŽXŽHŽ”ËOOOLÈˆÌŒÌLˆŽ•OOOLOÈˆÙŽˆŽŠKÉ‰•HOOL
^Û]TJLŠÜŠ
JŽKŠÌŒ
ÜŠ
JŒM
NÐŠËÌ‹K‹ŽŠK
K‹‹š‹‹Š_ZYŠ	‰•OOOL
^Û]TJK
ÌL
KTJKLŒË
NÐŠˆÍŽMMN‹‹‹ŽJK
K‹‹–‹
__T
ËŠÍKMKL‹MJK
KŠÌŒËKMJNØœ™XZßXØ\ÙHÚ[™Z[ŽžÔŠ‹Ì‹ŒJK
KÌKŒJK
˜ÛÛ™H‹KŒ‹ŽŒŠK
Ë‹ŒË
K
ËNKÊK
KŒ‹Œ‹ŠNÛ][‹œ›ÝÜ[™]È‹˜ÛÛœÝXÝÜŽÙ›ÜŠ]LÑÑŠÊÊ^Û]QŠšÌŠË
ÙKœÝ[J‹ŒŒ‹ÏJK
OO–ÕJ›
ŠKV
˜ÊŠKJ˜ÊŠJÖ
›
ŠKNÓ˜˜\ŠKÊK
KÊL‹
KKŠNÙ›ÜŠ]OLÕOŽÕJÊÊ^Û]LL
ÍÊ•KUOOOMÔÎŽÓšJÊ
KÊ
ÍË
KÊLŠK
KšJÊ
ÍË
KÊ
ÍËLŠKÊLŠK
KÉ‰“˜˜\ŠËÊ
KÊLŠK
__ZYŠÊY›ÜŠ]LÑMŽÑŠÊÊ^Û]QŠšÎÑJKÊŠJŒNM‹
ŠJŒNËKŠKJKÊŠJŒN‹M‹
ŠJŒN‹‹KKŠK
˜Þ[[™\ˆ‹KÊŠJŒŒ‹K
ŠJŒŒ‹L‹‹LŠ_Xœ™XZßXØ\ÙH™›Ü™ÙHŽžÔŠˆÍN˜ÌØH‹Ì‹Ž
K
ˆÙ˜MNH‹Ì‹ŽJKJË‹ŒKNŽJKJˆÍÌLÎM‹LKKËÌŠNÙ›ÜŠ]Ù–ËLKWJ^ŠËÌÌ
“ÍKMWKÌÌ
“L‹MWKÍM
“L‹JKŠËÌÌ
“ÍKLMWKÌÌ
“L‹LMWKÍM
“L‹JKŠˆÙ˜ŽÈ‹ÌÌ
“L‹MWKÌÌ
“L‹LMWKÍM
“L‹JKŠˆÍLÌ˜ŒÙH‹
ËLŒ‹ŽLJK
˜ÛÛ™H‹ˆÙ™˜Ì‹Ê“ËLŒ‹Î
NÚYŠJˆÍXÌÍˆ‹ÌK‹ŽÊKJËÌ‹ŽKŽJKŠKÌÍËKÍKLNKKJK
ËKLNKÊKÊY›ÜŠ]LÓŽÓ
ÊÊ^Û]\Š
JKLŒÊÜŠ
JŒÌŽÞ
˜˜[‹	LÛNˆˆÙ™ŽÈ‹
ŠJ“‹Ì
ÜŠ
JËÊŠJ“‹KK‹KJ_Xœ™XZßXØ\ÙH›˜]][\ÈŽžÔŠˆÙYM‹ËŒJNÛ]\ÏÍMŽŒNNÙ›ÜŠ]LÑÑŠÊÊ^Û]Q‹ÓÏKSŠŒ‹ŒŒŠKOMŠÍŠ“Š“‹MŠÌNJ“‹[
ÊJ•KOMM
ØÊÊJ•NÔ
‰LÝŽ”ËK
ŒKŒNJKÉ‰‘‰MOOL	‰ŠËÒKKÒ
Û
ÊJ–
ŒKJØÊÊJ–
ŒKKŠ_ZYŠ
ˆÙÙ™™™ˆ‹MML
KÊY›ÜŠ]LÑMÑŠÊÊ^Û]QŠKÌMÏ[
ŠJËOXÊŠJŒÌNÔ
‰LÓNˆˆÙ™˜L‹Ë
ËJJÌKK‹ŠÜŠ
JŒLKJ_Xœ™XZßXØ\ÙHšÚ]\ÈŽžÙ›ÜŠ]KLNÓLNÓ
ÊÊ^Û]S
ŒNKS
ŒÌËÏLLMKS
“
ŒÍÊÓ
ËOSOOLÔÎ“OOLOÓN˜ŽÔŠK‹LŒK‹Ë‹ŠK
Ë‹LŒKË‹
K
KŠÎKËN‹LKL
NÙ›ÜŠ]Ù–ËLKWJZYŠŠKÑŠÌŒËN—KÑŠÍKËN
Ö
ŒN—KÑŠÌÎKËNŠÌ×JKŠËÑŠÍ‹ËNŠÖ
×KÑŠÌNËLLKŠÖ
—KÑŠÌËLM‹ŠÖ
ŒNJK
‹‹MËM‹ŠÖ
Ž
K
Ë‹MKËM‹ŠÖ
ŒL‹JKÊY›ÜŠ]LÒNÒ
ÊÊPŠ	LÝŽ™ËÑŠÍÊÒ
ËL‹ŠÖ
—KÑŠÍ
Ò
ËNKŠÖ
ŽWKJNÜÉ‰ŠËÑ‹LŒKË—KÑ‹LMËN—KÊ_Xœ™XZßXØ\ÙHšÝ\™Û\ÜÈŽžÔŠKL‹ÌÊK
ËLËÍŠK
KLÍ‹ÊK
ËM‹ÍŠNÛ]\ÏÌÌŒLÙ›ÜŠ]LÑÑŠÊÊ^Û]QŠKÓÏJŠÌJJKÓÞŠ‰LÈˆÙ™˜™MLÈŽ›KÌLKKÛ
ŠJŒ‹MÊŠJŒ—KÛ
ÊJŒ‹MÊÊJŒ—JKÉ‰ž
˜˜[‹Ë
ŠJŒÌ‹LÊŠJŒÌ‹‹Š_^
˜ÛÛ™H‹ËËËÌÊKŠKÌÍËKÌM‹KKJNÙ›ÜŠ]LÑŽÑŠÊÊ^Û]QŠKÍŽÐŠKÛ
ŠJŒÌKL‹ÊŠJŒÌWKÛ
ŠJŒÌKL‹ÊŠJŒÌWKËJK
K
ŠJŒÌKLÊŠJŒÌKJ_^
˜ÛÛ™H‹KLLKMKJK
KLŒJNØœ™XZßXØ\ÙH›[ÝŽžÔŠKJK
ËŒ‹ËŽKÊK
ËËJNÙ›ÜŠ]Ù–ËLKWJ^ÐŠËÌKKÓ
ŒM‹LKKKŒÊK
K
ŒM‹LKÊNÙ›ÜŠ]ˆÙ–ËLKWJ^Û]JK
OO–Ó
•KŠÑŠ–KÏMLJÌMÊ‘ŽÚYŠJŠ
KŠKMKMJKŠË‹MÊKŠËKLMJKŠÊ‹‹ŒJKKJKJŠKŠKŠËËJKŠËNL
KŠËLËKLL
KŠÊ‹‹ŒLJKËÊK
K‹‹“ŠÊ‹‹ŒLŠKKL
K
K‹‹“ŠÊ‹‹ŒMJK‹ËÊKÊY›ÜŠ]OLÕOŽÕJÊÊ^
˜˜[‹K‹‹“ŠÊ•KÎÊ•KLJK‹‹Š__Xœ™XZß__YÛØ˜[\Ëœ\˜]QXÚÓ^[Ý]]ÙÎÙÛØ˜[\Ëœ\˜]Q›Y]^[Ý]YPNÝ˜\žÜÚ[Ž•YKÛÜÎ™Ü\•Ë\ÝÜ‹][ŒŽ˜ÑÝÎ›XœÎÝX^–]Z[Ž”‹N›ßOSX]ÚOLŠ›ËÏJ‹‹›ŠOO›™]ÈJ‹‹›ŠK˜O[O›™]ÈÙJŠKÏ^Ø›Þ›™]È[‹˜[›™]È[ŠK
K›Ý[™›™]È[ŠKJKÞ[[™\Ž›™]È
KKKL
KÛÛ™N›™]ÈÊKKJK›ÛÙŽ›™]ÈÊKKKLKËÍ
KÛY™Ž›™]È
ÎKKK
_KÌ[™]È
Ý™\^ÛÛÜœÎˆL›]ÚY[™ÎˆLÚYNœÝJK	O[Ì‹˜ÛÛ™J
NÉK™›]ÚY[™ÏHLNÝ˜\ˆŒ^Ý˜[YNŒKL^Ý˜[YNœÊLYM
_KLO[Ì‹˜ÛÛ™J
Kš^Ý˜[YNœÊ
_NÐLK›Û™Y›Ü™PÛÛ\[O[OžÛ‹[šY›Ü›\Ë™ÝX\™YL‹‹[šY›Ü›\Ë™›ØÝ\ÏUš‹[šY›Ü›\Ë˜œ\ÚX\ZL‹‹[šY›Ü›\Ë˜ÛØÚÏ[Œ‹‹™\^ÚY\X˜\žZ[™È™XÌÈÝ\™˜XÙNÂ˜
Û‹™\^ÚY\‹œ™\XÙJˆÚ[˜ÛYH™YÚ[—Ý™\^ˆ‹Ú[˜ÛYH™YÚ[—Ý™\^‚ˆÝ\™˜XÙOJ[Ù[X]š^
™XÍ
ÜÚ][Û‹KŠJKž^ŽØ
K‹™œ˜YÛY[ÚY\X[šY›Ü›HØ[\\Œ‘œ\ÚX\È[šY›Ü›H›Ø]ÛØÚÎÈ[šY›Ü›H™XÌÈÝX\™›ØÝ\ÎÈ˜\žZ[™È™XÌÈÝ\™˜XÙNÂ˜
Û‹™œ˜YÛY[ÚY\‹œ™\XÙJˆÚ[˜ÛYHÛÛÜ—Ùœ˜YÛY[ˆ‹ˆÚ[˜ÛYHÛÛÜ—Ùœ˜YÛY[‚ˆ™XÌÈ˜^OY›ØÝ\ËXØ[Y\˜TÜÚ][ÛŽÂˆ›Ø]YÝ
Ý\™˜XÙKXØ[Y\˜TÜÚ][Û‹˜^JKÛX^
ŒKÝ
˜^K˜^JJNÂˆ›Ø]YÙOY\Ý[˜ÙJÝ\™˜XÙKØ[Y\˜TÜÚ][ÛŠÜ˜^J
NÂˆ™XÌÈYÛY[YY™\ÙPÛÛÜ‹œ™ØŽÂˆYŠYÛY[œ‹ŒÍ	‰œYÛY[˜œYÛY[™ÊŒKŒLÉ‰œYÛY[œœYÛY[™ÊŒKŽ
^Âˆ™XÌÈÝØ]Ú]^\™L‘
œ\ÚX\
Ý\™˜XÙKžJÜÝ\™˜XÙKžŠ™XÌŠMŽJJJ‹ŒJKœ™ØŽÂˆ›Ø]›ÝÙ\œÏ\Û[ÛÝÝ\
L‹ŽKÝ
ÝØ]Ú™XÌÊŒÎKŒŒJJJNÂˆY™\ÙPÛÛÜ‹œ™ØŠÏY›ÝÙ\œÊ™XÌÊŒÌËŒMËŒN
NÂˆBˆ›Ø]ÚYO\Ú[ŠÝ\™˜XÙKžJŒ‹ŒJÜÚ[ŠÝ\™˜XÙKž
‹ŽJÜÝ\™˜XÙKžŠ‹
JJ‹ŒŽÂˆY™\ÙPÛÛÜ‹œ™ØŠLKŠÜÚYNÂˆËÈÝYÙÙ\ˆHÛÝ\œÙ\ÈÙˆX\ÛÛœžHÚ]Ú\Y[™]™[ˆÙX[\ËˆÛ[ÛÝˆËÈÝXØÛÈÚ\™\ÈHØ[YH[™\œZ[[™È]\ÈH]XÚYÚ\ˆ›Ú[‚ˆ™XÌˆØØ[]™XÌŠÝ\™˜XÙKž
ËŽMÊœÝ\™˜XÙKž‹Ý\™˜XÙKžJNÂˆ™XÍX]^\™L‘
œ\ÚX\ØØ[
™XÌŠŒ‹ŒM
JNÂˆ›Ø]Ø\ÚYÝ
X‹KK™XÍ
ŒËŒ‹ŒMËŒLŠJNÂˆ™XÌˆœšXÚÏ[ØØ[
™XÌŠŒÍKÎ
JÝØ\Ú
‹ŒÍNÂˆœšXÚËž
ÏKJ›[Ù
›ÛÜŠœšXÚËžJK‹ŠNÂˆ™XÌˆYÙUUXXœÊœ˜XÝ
œšXÚÊKKJNÂˆ›Ø]›ØÚÏ\Û[ÛÝÝ\
X^
YÙUU‹žYÙUU‹žJJNÂˆ›Ø]Û^O\Ý\
ŒËYÛY[œ‹\YÛY[™ÊJœÝ\
ŒŽYÛY[™Ë\YÛY[˜ŠNÂˆ›Ø]ÛÜÙU\LK‹\Û[ÛÝÝ\
Œ‹‹ML‹‹[™Ý
Ø[Y\˜TÜÚ][Û‹\Ý\™˜XÙJJNÂˆ›Ø]ÛÛÙKŒ
œÚ[ŠLËŠ›ØØ[žJÝØ\Ú
ŒM‹ŠNÂˆY™\ÙPÛÛÜ‹œ™ØŠLKŠÝØ\Ú
‹ŽŠØÛÜÙU\
ŠÛÛÙKŒŽJ˜›ØÚÊ˜Û^JNÂˆY™\ÙPÛÛÜ‹œ™ØŠÏXÛÜÙU\
˜Û^J˜›ØÚÊ™XÌÊŒM‹ŒÍ‹Œ
NÂ‚ˆYŠYÛY[˜‹	‰œYÛY[™Ï‹ŒÎI‰œYÛY[˜œYÛY[œŠŒKJ^Âˆ›Ø][™O\Ú[ŠÝ\™˜XÙKžJ‹ÍŠØÛØÚÊËŠÜÚ[ŠÝ\™˜XÙKž
Œ‹ŒJJŒËŠNÂˆY™\ÙPÛÛÜ‹œ™ØŠÏKŒMŠœÛ[ÛÝÝ\
ŽK‹[™JNÂˆBˆYŠX^
X^
YÛY[œ‹YÛY[™ÊKYÛY[˜ŠOŒKŒ
]Ý[[Z\ÜÚ]™T˜YX[˜ÙJÏ\YÛY[
ŠMJËŒN
œÚ[ŠÛØÚÊŒKŠÜÝ\™˜XÙKž
JNÂˆYŠYÛY[œ‹Ž‰‰œYÛY[™Ï‹ŒŒÉ‰œYÛY[™ÏÍ	‰œYÛY[˜ŒMJ^ÂˆÝ[[Z\ÜÚ]™T˜YX[˜ÙJÏ\YÛY[
‹NÂˆBˆYŠXœÊÝX\™žK\Ý\™˜XÙKžJOKŒÊ^Âˆ™XÌˆØ\JÝ\™˜XÙKž‹YÝX\™žŠJ™XÌŠŒŽLÊNÂˆY™\ÙPÛÛÜ‹œ™ØŠLK‹KÍÊŠK‹\Û[ÛÝÝ\
ŒKKÝ
Ø\Ø\
JJNÂˆBˆYŠKˆ	‰ˆYÙOËH	‰ˆœ˜XÝ
Ý
›ÛÜŠÛÑœ˜YÐÛÛÜ™žJK™XÌŠËŒÌJJJOœÛ[ÛÝÝ\
‹‹ËKYÙJJY\ØØ\™Âˆ
_NÙ[˜Ý[Ûˆ“Ê
^Û]O[™]ÈZ[\œ˜^JŒŒM
K\˜[™
M
KÏQ›Ø]Ì\œ˜^K™œ›ÛJÛ[™ÝŒMŠŒMŸK

OO

JNÙ›ÜŠ]LÜMŽÜŠÊÊY›ÜŠ]ÏLÜÏMŽÜÊÊÊ^Û]OM
ŠŠŒMŠÜÊNÙ›ÜŠ]ÏLØÏØÊÊÊ^Û]NË\Ê›ÌM‹\Š›ÌM‹SX]™›ÛÜŠ
KOSX]™›ÛÜŠ
KJËŠOO›ÖÊÊÛ
I[
ÊŠÛ
I[
ŒMŠØÊKÏZY‹OY]KOYÊ™ÊŠËLŠ™ÊK[J›JŠËLŠ›JNÙVØJØ×OLMJŠ
K]ŠJŠ
KPJJœ
‹JJÐJœ
ŠÌKJJJÝŠŠ
KPJJœ
‹JÌJJÐJœ
ŠÌKJÌJJJ__[]O[™]ÈšJKM‹MŠNÜ™]\›ˆK›XYÑš[\]›ËK›Z[‘š[\UZKKÜ˜\ÏZKÜ˜\]\‹K™Ù[™\˜]SZ\X\ÏHLK›™YYÕ\]OHLÝ˜[YNš__]˜\ˆLY“Ê
K[O[Ì‹˜ÛÛ™J
NÜ[K›Û™Y›Ü™PÛÛ\[O[OžÐLK›Û™Y›Ü™PÛÛ\[JŠK‹[šY›Ü›\Ë™Ü˜Z[ZL‹‹™œ˜YÛY[ÚY\X[šY›Ü›HØ[\\Œ‘Ü˜Z[ŽÂ˜
Û‹™œ˜YÛY[ÚY\‹œ™\XÙJ™XÌÈYÛY[YY™\ÙPÛÛÜ‹œ™ØŽÈ‹ˆ™XÌÈYÛY[YY™\ÙPÛÛÜ‹œ™ØŽÂˆ™XÌˆÛY™•U]™XÌŠÝ\™˜XÙKž
ËŒJœÝ\™˜XÙKž‹Ý\™˜XÙKžJËŒLÊœÝ\™˜XÙKžŠNÂˆ™XÍ›ØÚÏ]^\™L‘
Ü˜Z[‹ÛY™•UŠ‹ŒÊNÂˆ™XÍ\Ý]^\™L‘
Ü˜Z[‹™XÌŠÝ\™˜XÙKž‹\Ý\™˜XÙKž
‹Ý\™˜XÙKžJJ‹ŒŽ
NÂˆ›Ø]^Y\\Ý\™˜XÙKžJ‹ŒÍÊËŒMJœÝ\™˜XÙKž
Ü›ØÚËœŠŠÜ›ØÚË™ÊÜ›ØÚË˜Š‹Âˆ›Ø]ÙX[O\Û[ÛÝÝ\
ÍŽNÛÜÊ^Y\ŠJNÂˆ›Ø]]Z[YÝ
\ÝKK™XÍ
ŒŒKŒ‹ŒLËŒLJJNÂˆY™\ÙPÛÛÜ‹œ™ØŠLKŠÙ]Z[
ËJŠ›ØÚË˜‹KJJËŒŒÊŠ›ØÚË˜KKJKKŒŒŠœÙX[NÂˆY™\ÙPÛÛÜ‹œ™ØŠÏ]™XÌÊŒ‹ŒÌËŒŠJœÛ[ÛÝÝ\
ŽK›ØÚË™ÊNÂˆ
_NÝ˜\ˆMÏ[™]ÈšJ™]ÈZ[\œ˜^J
KKJNÔMË›™YYÕ\]OHLÉK›Û™Y›Ü™PÛÛ\[OY[˜Ý[ÛŠŠ^Û‹[šY›Ü›\Ë™Ü˜Z[ZL‹‹[šY›Ü›\Ëœ›Ý]\Ï^Ý˜[YN\Ë\Ù\‘]Kœ›Ý]\ßMßK‹[šY›Ü›\Ë˜Ù[^Ý˜[YN\Ë\Ù\‘]K˜Ù[™]ÈY_K‹[šY›Ü›\Ë˜ÛØÚÏ[Œ‹‹™\^ÚY\X˜\žZ[™È™XÌÈØØ[ÜÎÈ˜\žZ[™È™XÌˆÚÜ™NÂ˜
Û‹™\^ÚY\‹œ™\XÙJˆÚ[˜ÛYH™YÚ[—Ý™\^ˆ‹Ú[˜ÛYH™YÚ[—Ý™\^‚ˆØØ[ÜÏ\ÜÚ][ÛŽÈÚÜ™O]]ŽØ
K‹™œ˜YÛY[ÚY\X[šY›Ü›HØ[\\Œ‘Ü˜Z[‹›Ý]\ÎÈ[šY›Ü›H™XÌˆÙ[È[šY›Ü›H›Ø]ÛØÚÎÈ˜\žZ[™È™XÌÈØØ[ÜÎÈ˜\žZ[™È™XÌˆÚÜ™NÂ˜
Û‹™œ˜YÛY[ÚY\‹œ™\XÙJˆÚ[˜ÛYHÛÛÜ—Ùœ˜YÛY[ˆ‹ˆÚ[˜ÛYHÛÛÜ—Ùœ˜YÛY[‚ˆ™XÌˆ[ØØ[ÜËžŽÂˆ›Ø]›XÚÏYœ˜XÝ
Ú[ŠÝ
›ÛÜŠ
™XÌŠKŒ‹‹ŠJK™XÌŠÍŽKNŒÊJJJŒMKŒÍÊNÂˆ›Ø]ÛÝY\Ú[Šž
‹Œ
ØÛÜÊžJ‹ŒLŠJJœÚ[ŠžJ‹Œ
NÂˆ›Ø]\[™Ï\Ú[ŠŒN
œž
ËŒMJœžJØÛÜÊžJ‹ŠJJœÚ[ŠžJ‹ŒŒŠËÌŠœÚ[ŠŒŽJœž
JNÂˆ›Ø]Ø\Ú\Ú[Šž
‹ŒLÊØÛÜÊŒÊœžJJØÛØÚÊ‹ŒLŠJ˜ÛÜÊžJ‹ŒMÊØÛØÚÊ‹ŒJNÂˆY™\ÙPÛÛÜ‹œ™ØŠLKŠËŒÍJ™\[™ÊËŒLŠØ\ÚÂˆ›Ø]Ý˜[™Ï\Ú[Šž
‹ŽJÜÚ[ŠžJ‹ÊJÜžJ‹ŒJNÂˆ™XÍÜš]]^\™L‘
Ü˜Z[‹
‹ŒŽJNÂˆ™XÍÛÚ[X\]^\™L‘
Ü˜Z[‹
‹ŒÎJNÂˆ›Ø]Ú\ÏYÝ
Üš]KK™XÍ
ŒLËŒŒËŒŒJJNÂˆ›Ø]ÛÚ[YÝ
ÛÚ[X\™XÍ
KŒKŒMKŒJJNÂˆ›Ø]žOLK‹\Û[ÛÝÝ\
ŒŒÛÛÜ‹™Ë]ÛÛÜ‹œŠNÂˆ›Ø]™XXÚLK‹\Û[ÛÝÝ\
‹‹‹ÚÜ™Kž
NÂˆ›Ø]šYÙ\Ï\Ú[Šž
Œ‹ŒJÜžJŒKJÍ‹ŠœÛÚ[X\™ÊÙÜš]œŠNÂˆ›Ø]ÙY[Y[\Ú[ŠØØ[ÜËžJŒKŠÜÛÚ[X\œŠŠÙÜš]™Ê‹
NÂˆ›Ø]ÛY™LK‹\Û[ÛÝÝ\
ŽLËXœÊ
™XÍ
›Ü›X[^™J“›Ü›X[
KŠJšY]ÓX]š^
KžJJNÂˆ›Ø]\™\Û[ÛÝÝ\
ŒÍ‹ŽÛÚ[
NÂˆY™\ÙPÛÛÜ‹œ™ØŠLKŠØÚ\ÊËŒ
Š\™‹KJJËŒJ›Z^
Z^
Ý˜[™ËšYÙ\ËX^
žK™XXÚ
JKÙY[Y[ÛY™ŠNÂˆY™\ÙPÛÛÜ‹œ™ØŠÏ]™XÌÊŒKŒŽŒ
JœÛ[ÛÝÝ\
ÍMKŽËÜš]˜J‹ÌŠÙÜš]˜Š‹ŒŽ
NÂˆYŠÚÜ™KžŒŒ‹Š^Âˆ›Ø]›ØY]^\™L‘
›Ý]\Ë
XÙ[
KÌÎŠK˜NÂˆ™XÌÈ\]™XÌÊŽËM‹ŒÊNÂˆYŠÚÜ™KžOŒ‹JY\[Z^
™XÌÊLKŒKŒJK™XÌÊÍ‹L‹ŒŠKÝ\
ŒKœ˜XÝ

ž
ÜžJJ‹ŠJJNÂˆ[ÙHYŠÚÜ™KžOŒKJY\]™XÌÊMLKJNÂˆ[ÙHYŠÚÜ™KžO‹JY\]™XÌÊŽ‹ŒËŒÎJNÂˆYŠÛÛÜ‹˜‹
Y\]™XÌÊË‹ÍŠNÂˆ™XÌˆÝÛ™O]™XÌŠž
‹Ž
ÜÝ\
Kœ˜XÝ
žJ‹ÊJJ‹KžJŒK
NÂˆ›Ø]Ü›Ý][Z[ŠXœÊœ˜XÝ
ÝÛ™Kž
KKJKXœÊœ˜XÝ
ÝÛ™KžJKKJJNÂˆ\
KŽŠËŒN
œÛ[ÛÝÝ\
‹ŒKÜ›Ý]
NÂˆY™\ÙPÛÛÜ‹œ™Ø[Z^
Y™\ÙPÛÛÜ‹œ™Ø‹\›ØY
NÂˆY™\ÙPÛÛÜ‹œ™ØŠKŽM
ËŒJ™›XÚÊËŒJ˜ÛÝY
ËŒÊœÝ˜[™ÎÂˆY[Ù^Âˆ›Ø]YÙO\ÚÜ™Kž
Ì‹ÊŠÛÚ[X\˜‹KJJËŽJŠÜš]˜KKJNÂˆ›Ø]YOM‹ŠÌ‹JœÚ[ŠÛØÚÊŒKŒ
ØÛÝY
JÌKŒÊœÚ[ŠÛØÚÊ‹ÌŠÜžJ‹ŒŒÊNÂˆ›Ø]XÙOXXœÊYÙK]YJNÂˆ›Ø]œ›ÝLK‹\Û[ÛÝÝ\
ŒL‹KŒÎXÙJNÂˆ›Ø]™]™X]JK‹\Û[ÛÝÝ\
ŒYKYÙJJJŠMŠËŠ™Üš]™ÊNÂˆY™\ÙPÛÛÜ‹œ™ØŠKÊËŒÌÊœÛ[ÛÝÝ\
‹‹M‹‹YÙJNÂˆY™\ÙPÛÛÜ‹œ™Ø[Z^
Y™\ÙPÛÛÜ‹œ™Ø‹™XÌÊŽLKŽNKŠKX^
œ›Ý™]™X]
JNÂˆBˆ
_NÝ˜\ˆœÏ^SJØØ][Û‹œÙX\˜Ú
K\ÝÊÝØ]Ú™L‹›ØÝ\Î•šÚ[™›Œ‹Ü˜Z[ŽšL‹›[šÔ›ØY”MËYÚ[™ÎžœßJN›[Ü	‰ŠLK›Û™Y›Ü™PÛÛ\[O]‹˜Z[

K[K›Û™Y›Ü™PÛÛ\[O]‹˜ÛY™œË	K›Û™Y›Ü™PÛÛ\[O]‹›[™
NÝ˜\ˆšO[™]È‹SÏ\ÊK
K[O\Ê
KÏ[™]ÈX\Ù[˜Ý[Ûˆ›ÊŠ^Ü™]\›ˆ‹š\ÐÛÛÜÛŽŠËš\ÊŠ_ËœÙ]
‹˜JŠJKË™Ù]
ŠJ_]˜\ˆZOXÛ\ÜÞØÛÛœÝXÝÜŠ
^Ý\ËœV×K\Ë˜ÏV×K\Ë›OV×_\\Ú
KËJ^Ý\Ëœœ\Ú
KÊK\Ë˜Ëœ\Ú
Kœ‹K™ËK˜ŠK	‰\Ë›Kœ\Ú
K›X]ÏÜžJJJ_]šJKËJ^Û]Y›ÊJNÙ›ÜŠ]ÈÙ–ÙK×J]\Ëœ\Ú
‹‹œËŠ_\\
KËK‹ËKËL
^Û][ÖÙWKZš[™^Z˜]šX]\ËœÜÚ][Û‹OY›Ê
NÞšKœÜÚ][Û‹œÙ]
ËKŠKšKœØØ[KœÙ]
ËKÊK\[ÙˆOH›[X™\ˆÞšKœ›Ý][Û‹œÙ]

NžšKœ]X]\›š[Û‹˜ÛÜJ
KšK\]SX]š^

NÛ]YÙ˜ÛÝ[™‹˜ÛÝ[Ù›ÜŠ]ÏLÙÏÙÊÊÊT[K™œ›ÛPY™™\]šX]J‹Ù™Ù]
ÊN™ÊK˜\SX]š^
šK›X]š^
K\Ëœ\Ú
[Kž[KžK[Kž‹J_X˜\ŠKËJ^Û]\Ê‹‹›ÊKœÝXŠÊ‹‹
JKÏ\‹›[™Ý

NÝ\Ëœ\
˜Þ[[™\ˆ‹K
ÌJÛÖÌJKÌ‹
ÌWJÛÖÌWJKÌ‹
Ì—JÛÖÌ—JKÌ‹KËK™]È]

KœÙ]œ›ÛU[š]™XÝÜœÊSË‹››Ü›X[^™J
JJ_Yš[š\Ú
O[ÌŠ^Û][™]ÈÙNÝœÙ]]šX]JœÜÚ][Ûˆ‹™]È™J\ËœÊJKœÙ]]šX]J˜ÛÛÜˆ‹™]È™J\Ë˜ËÊJK	‰œÙ]]šX]J›X]‹™]È™J\Ë›KJJK\ËœÜ˜^\É‰ŠœÙ]]šX]J]ˆ‹™]È™JPÊ\ÊKŠJKOTÍÊJJK˜ÛÛ\]U™\^›Ü›X[Ê
NÛ]Ï[™]ÈYJJNÜ™]\›ˆË˜Ø\ÝÚYÝÏ[Ëœ™XÙZ]™TÚYÝÏHLß_KÍÏXÛ\ÜÈ^[™ÈÛÛ™Y›Ü™PÛÛ\[JJ^ÙK™œ˜YÛY[ÚY\YK™œ˜YÛY[ÚY\‹œ™\XÙJˆÚ[˜ÛYHÜ\]YWÙœ˜YÛY[ˆ‹ˆ™XÌÈ^YQ\[›Ü›X[^™J•šY]ÔÜÚ][ÛŠNÂˆ›Ø]Ü˜^š[™ÏLK‹XXœÊÝ
›Ü›X[^YQ\ŠJNÂˆ›Ø]\YÚKJËJ™Ý
›Ü›X[X]ÊšY]ÓX]š^
J™XÌÊ‹K‹ŠJNÂˆ™XÌÈÚY[[Z^
™XÌÊMÍËKŠK™XÌÊK‹ŽËNJK\YÚ
NÂˆÝ]ÛÚ[™ÓYÚ
Ï\ÚY[Š™Ü˜^š[™Ê™Ü˜^š[™ÊŠŒ
ËŒÌŠ\YÚ
JŠ™Y›XÝYYÚš[™\™XÝY™\ÙJËŒÍJœ™Y›XÝYYÚ™\™XÝY™\ÙJNÂˆÚ[˜ÛYHÜ\]YWÙœ˜YÛY[˜
__K[™]ÈÍÊÝ™\^ÛÛÜœÎˆLÚYNœÝJK\ÏXÛ\ÜÈ^[™ÈZ^ÜÝ]XÈZ[Y[ÜOH\ÜÝ]XÈ™X[[ÜO\Ùš[š\Ú
OY
^Û]\Ý\\‹™š[š\Ú
JKÏ]™Ù[ÛY]žKO[Ë˜]šX]\ËœÜÚ][Û‹˜\œ˜^K[Ë˜]šX]\Ë››Ü›X[˜\œ˜^KÏZO“X]š[][
X]œ›Ý[™
VÚJYLÊKÌÎMŒLÊW“X]š[][
X]œ›Ý[™
VÚ
ÌWJYLÊKNLÍMŒÊW“X]š[][
X]œ›Ý[™
VÚ
Ì—JYLÊKÍLÎLJKO[™]È[Ì\œ˜^JK›[™ÝÌÊKÏ[™]ÈX\\‹œÛXÙJ
NÙ›ÜŠ]LÚK›[™ÝÚ
ÏLÊ^Û]\Ê
NØVÚÌ×OXË™Ù]

OÏËLKËœÙ]

_Y›ÜŠ]LÚ‹›[™ÝÚ
ÏLÊ^Û]LLOLÙ›ÜŠ]ÏXË™Ù]
Ê
JNÙÏLÙÏXVÙËÌ×JPÝ
VÚKZVÙ×JJÐÝ
VÚ
ÌWKZVÙÊÌWJJÐÝ
VÚ
Ì—KZVÙÊÌ—JOYKMÚJ›Ù×JÛÚ
ÌWJ›ÙÊÌWJÛÚ
Ì—J›ÙÊÌ—OM

Ï[Ù×KŠÏ[ÙÊÌWKJÏ[ÙÊÌ—JNÛ]LKÊÊ
™
ÙŠ™ŠÝJJ_JNÜ–ÚOY
œ–Ú
ÌWOYŠœ–Ú
Ì—O]Jœ\™]\›ˆ_KÝ[OŠV]
ŠKŠJKŠ›ŠŠËLŠ›ŠJKÛOLÎØOLLŽÙ[˜Ý[ÛˆÊ‹K
^Û]Ï[‹šY
‹ŽLÌ‹OYJ‹ŒŠÛË]
‹ŒK[ËÏUYJK
šJÕYJŠŒKÊJJ™
‹KÊ•YJJJKOUYJJ‹ÊÜŠ‹LJJÙ
Š‹ŽZJ‹ŒŒŠJÜÊ‹ËÏUYJŒM
™JÛÊJ™

‹ŒLŠJËJ™
J‹ŒŒ‹]
‹ŒN
KUYJŒ
™JËŒÊ
ÛÊJÕYJ
‹ŒJÛÊKUÝ

JËŒÊJ‹JKUÝ

ÜŠK
KLLŒ
KÍL
KŽÜÝÚ]Ú
‹œ™[YYŠ^ØØ\ÙH™Ü˜\ÜÛ[™Ž™LÊÌŒ
•YJJ‹ŽJJÌM
™
Š‹ŽN
JÎJœÎØœ™XZÎØØ\ÙH™\ÝX\žHŽ™N
ÌLJš
Í
›Øœ™XZÎØØ\ÙH˜˜Y[™ÈŽ™LM
•Ý

KKŒÊJŒ‹ŒŠJÍMÊ•Ý

KLKŒJJŒÊJÌÍ
œÎØœ™XZÎØØ\ÙH™ÛXÚY\ˆŽ™M
š
ÎLÊ•Ý

Ý
YJJ‹M
ÜŠ‹ŒŠJKKJJŒÊNØœ™XZÎØØ\ÙHœ˜]š[™HŽ™LMŠ•Ý
Ý
YJMJšJËŒJ•YJŠJJJŒKJJÌŠœÎØœ™XZÎØØ\ÙHšÛÜ™\ÈŽ™LŒJš
ÌM
•Ý

KLKŒÌŠJŒ‹ÊNØœ™XZÎØØ\ÙH˜ÛÜ™[\˜HŽ™M
š
ÍJŠÝ
JÌKŒŠJÕÝ
JËŒŠJÕÝ
KKŽ
JJÎŠÝ

NØœ™XZÎØØ\ÙH›[Y\ÝÛ™HŽ™NL
š
Í
•Ý

K
JŒKÊNØœ™XZÎØØ\ÙH˜[[™HŽ™J‹\OOOHœšYÙHÍŒÍŒ
Jš
š
ÍŽ
Ý

NØœ™XZÎØØ\ÙHšØ\œÝŽ™L
•Ý

KKŽM
JŒKŽJJÍŒ
š
ÍŠœÎØœ™XZÎØØ\ÙHX›HŽ™LLJ•Ý

JËN
JŒ‹ŒJJÎN
•Ý

KLKŒLŠJŒKŠNØœ™XZÎØØ\ÙH˜Ü˜]\ˆŽ™LŒ
›
]
KPÝ
ÜŠKÛ‹ËÛ‹š
KKŒÍŠËŒJœÊJKÊKŠJÍLŠšØœ™XZÎØØ\ÙH\œ˜XÙHŽ™MÊŠÝ
JŒŠÌ‹ŒÊJÕÝ
JŒŠËŒÊJÕÝ
JŒ‹LKÊJJÌŒJœÎØœ™XZÎØØ\ÙH™›]Ž™LÎØœ™XZÎØØ\ÙH›YÛÛÛˆŽ™LÌ
š
Î
•Ý
KLKŒLŠNØœ™XZÎØØ\ÙH™[™\ÈŽ™LÌJŠJÕYJŠŒ‹Ž
ÕYJŠšJJJJÎŠšØœ™XZÎÙY˜][™LLÌ
š
ÍŠœß[]ORÜÊ‹K
KPÝ
YJJŒKŒÊÜÊË
›
JNÜ™]\›ˆŠÏ]K™\šÊŠN
œ
œLMÊÌM
˜ÊJÝKœ™Y
ŽLŠ›
ŠJÝK›XYÚXÊŠÌŠÌŽJœÊÌN
›
K‹˜[Y[‰‰ŠŠ[‹˜[Y[OOHœÝÛ™HŸ‹˜[Y[OOHœÚØX\šHËM‹ÍÊKŒJÖ]
ŠÌLŠJ™
ÍJ˜ÊÊ‹\OOOHœÚÞHÛ‹˜[Y[ÌNLŒÌNŒ
_Y[˜Ý[ÛˆÍÊ‹KÊ^ÚYŠÏ
\™]\›ˆ]
M‹Ê‹ŒMŠNÛ]O[‹™›Ü™\ÜÔÜZOÕÝ

ÌŒËPÝ
KZKž
JKÍ
J•Ý

ÌNKPÝ
ZKžŠJKÍŠJ•Ý

ËNJKÍŠNŒÚYŠLJ\™]\›ˆÎÛ]ÏTŠ‹\OOOHœÚÞHÍLÍNŒÌKŠ‹Ë‹š
J‹NJKOQÊ‹K
KÏLLÙ›ÜŠ]ˆÙˆ‹™\ÝšXÝÊ^ÚYŠOOZ_Ý
‹žYJOŒÌÝ
‹ž‹]
OŒÌ
XÛÛ[YNÚYŠ‹šÚ[™OOHØ\™Š^Û]ÏYKY‹žO]Y‹ž‹OSX]›X^
X]˜XœÊÊ™‹™‹[J™‹™
KX]˜XœÊÊ™‹™
ÛJ™‹™ŠKY‹™[™ÌŠNÚYŠOMJ^Ù‹›]™[ÏÏQÊ‹‹ž‹žŠNÛ]UÝ

MKPJKÎŠNØÊUÝ

KMNJKÍL
KJÏJ‹›]™[XJJŸXÛÛ[Y_[]OY‹šÚ[™OOH˜Ø\][Ö]
Ý
‹žYJKÝ
‹ž‹]
JNÜŠ‹žYK‹ž‹]
NÚYŠ‹šÚ[™OOHœÜŠ^ÚYŠOMJ\™]\›ˆŠKÊ‹ŒJJØJ•Ý

KLLÌ
KÌNM
J•Ý

ËMŠKÌÌJNØJUÝ

KLLÌ
KÌNM
NØÛÛ[Y_ZYŠOLÌ
XÛÛ[YNÙ‹›]™[OO]›ÚY	‰Š‹›]™[QÊ‹‹ž‹žŠJNÛ]Y‹šÚ[™OOHÝÛˆ‰‰–È˜[™X[ˆ‹šÚY\ˆ‹œYX›È—Kš[˜ÛY\Ê‹˜Ý[\™JOÌÊŠÝ

Y‹ž‹LÌŠKÌL
KUÝ

‹ž‹]LÌŠKÌL
JNŒÚYŠ‹šÚ[™OOH™›ÜŸ‹šÚ[™OOH˜Ø\ÝHŸ‹šÚ[™OOHœÝYÙHŠ^Û]ÏV]
Ý
KY‹ž
KNM‹Ý
Y‹žŠKJ‹šÚ[™OOH˜Ø\ÝHÌLŽLŠJKOUÝ
KYËÍJJ•Ý

ËN
KÍŒŠNÛO˜É‰Š‹˜™[˜ÚÏÏY‹›]™[
•Ý

ÛØ\Ý\Ý[˜ÙJ‹‹ž‹žŠKMŠKÜÊKÏ[KY‹˜™[˜Ú
_ZYŠ‹šÚ[™OOHÝÛˆŸ‹šÚ[™OOH™˜\›HŸ‹šÚ[™OOH˜Ù[\ˆ‰‰–ÈÝÛˆ‹˜Ø[˜[‹™\Ù\‹œØZÝ\˜H—Kš[˜ÛY\Ê‹\JJ^Û]ÏPÝ
KY‹ž
KOPÝ
Y‹žŠKOY‹šÚ[™OOH˜Ù[\ˆ‹TŠ‹Ë‹š
OLÏPOÖ]
ËJ‹\OOOH˜Ø[˜[ÌNNŒMŒ
KKLNLJN™‹šÚ[™OOH™˜\›HÖ]
ËJKNMŽ–]
]
ËJKJÍÍŽŒML
KŠËJKMÌÊKUÝ
K]ËÊÍŽÊJJ•Ý

ËN
KÍŒŠNØ˜É‰Š‹˜™[˜ÚÏÏY‹›]™[
•Ý

ÛØ\Ý\Ý[˜ÙJ‹‹ž‹žŠKMŠKÜÊKÏX‹Y‹˜™[˜Ú
Ü
_ZYŠ‹\OOOHœÚÞH‰‰–Èš\œ‹šÚ]\È‹™˜[È—Kš[˜ÛY\Ê‹šÚ[™
J^Û]ÏV]
Ý
KY‹ž
KMÌËÝ
Y‹ž‹MM
KLLÊKOUÝ
KYËÎLŠJ•Ý

ËN
KÎM
NÛO˜É‰Š‹˜™[˜ÚÏÏY‹›]™[
•Ý

ÛØ\Ý\Ý[˜ÙJ‹‹ž‹žŠKMŠKÜÊKÏ[KY‹˜™[˜Ú
_XJÏJ‹›]™[
ÜXJJ•Ý

Ì]JKÊ‹šÚ[™OOH˜Ø\][ÌLLŒMMJJ_[]XJ•Ý

ËMŠKÜÊKTŠKÊ‹ŒLŠJÚ
ÊZ
J˜ÎÜ™]\›ˆ
ÊËY
JœŸY[˜Ý[ÛˆšJ‹KÊ^Û]OSX]™›ÛÜŠKØØJJ˜ØKSX]™›ÛÜŠØØJJ˜ØKÏJKZJKØØKOJ\ŠKØØKÏJ‹JOO•ÍÊ‹‹KÛØ\Ý\Ý[˜ÙJ‹‹JJKXÊKŠKXÊJØØKŠØØJK\Ï˜OØÊJØØKŠN˜ÊKŠØØJNÜ™]\›ˆÉ‰ŠÖÌOJÏ˜OÙ[šY
KØØKÖÌWOJÏ˜OÚY™[
KØØJK]
Œ
ŠKV]
ËJJJÚ
”ŠËJJÐÝ
ËXJJ™
_Y[˜Ý[ÛˆšJ‹K
^ÚYŠ[Š\™]\›ˆÚYŠ]X^J‹K[‹ž[‹žJJ\™]\›ˆ‹NÛ]Ï\šJ‹K[‹ž[‹žJJÒ
‹K
NÚYŠ‹\OOOHœšYÙHŠY›ÜŠ]HÙˆÊZHOO[‰‰Ý
KZKž
OKŒJšKÉ‰Ý
ZKžJOKŒJšKš	‰˜ÛØ\Ý\Ý[˜ÙJKKZKžZKžJOL	‰ŠÏV]
ËšJKKZKžZKžJJJNÜ™]\›ˆß]˜\ˆÏ]ÛÜ›Ë™š[\ŠO›‹\OOOHœšYÙHŠKÏ^Ü˜Z\šYN–ÈˆÎÎYLÎ‹ˆÙXXÙM™H‹ˆÎXÍÌM—KØ]˜[›˜N–ÈˆØNŒÙH‹ˆÙ™™M˜È‹ˆÎMÍH—KX\œÚ–ÈˆÌŽNLŽÈ‹ˆÍ˜ØLMMˆ‹ˆÌÎMYŒˆ—K˜[X›ÛÎ–ÈˆÌÎNMH‹ˆØÙÈ‹ˆÍŽŒÈ—K[™˜N–ÈˆÎLXÎ‹ˆÙŒYŒÙ˜È‹ˆÍNÍNNH—KY\ØN–ÈˆØÙMLÍH‹ˆÙYXNMLÈ‹ˆÎL™LÍH—KÛÝYÛÛÙ–ÈˆÌŒMÎMY‹ˆÎØXMH‹ˆÍLŒÈ—KÞ\™\ÜÎ–ÈˆÎØXMN‹ˆÙØØNÈ‹ˆØŒÎMMØÈ—KØZÝ\˜N–ÈˆÍÎ˜ŒH‹ˆØY˜ÙMˆ‹ˆÍÍMÍH—K[N–ÈˆÍMŽH‹ˆÎL™È‹ˆÍ™MÍMˆ—KÚÞN–ÈˆÎ˜Í‹ˆÙX™NÈ‹ˆÍÍLŽH—KÝÛŽ–ÈˆÍY‹ˆØYYH‹ˆÍÎMŒÍYˆ—K›Ü™\Ý–ÈˆÌØÍMH‹ˆÍÎ˜LÙH‹ˆÍMMˆ—KØ[˜[–ÈˆÍØMH‹ˆÎYØMŒÈ‹ˆÎÍŒLÈ—KÛÜ˜[–ÈˆÍL˜˜˜Y‹ˆÎL˜È‹ˆØMÍØLˆ—KÛ›ÝÎ–ÈˆØ™˜È‹ˆÙ™™Ž™ˆ‹ˆÍMŽNMÈ—K[™N–ÈˆÌÙ˜ˆ‹ˆÎ˜MLÈ‹ˆÍMMÎH—KÜž\Ý[–ÈˆÎŽY‹ˆØ™™NÈ‹ˆÍXÍNH—K›ÛØ[›Î–ÈˆÍL™È‹ˆØYMMˆ‹ˆÍŒŒØˆ—K\Ù\–ÈˆÙXŽLLÈ‹ˆÙ™™LÎM‹ˆØLMÎ—KØXÝ\Î–ÈˆÙÌ‹ˆÙ™™MÍH‹ˆÎMÍÌÙH—KÜÜ™N–ÈˆÍŒNŽM‹ˆÎMÙØˆ‹ˆÍÙ˜È—KšYÙN–ÈˆØMÎLÌH‹ˆÙMÎMH‹ˆÍŒŒŽLÍˆ—_NÙ[˜Ý[ÛˆÊ‹KÊ^Û]O[ÏÌÌŽŽZJÌKÏUÛKÚKOYJ•ÛKÏ]
•ÛKV×KV×KV×KV×KÝK×OZÖÛ‹˜š[ÛYWK›X\
›ÊKOY›Ê‹\OOOHœÛ›ÝÈÈˆÙLY˜Ù™ˆŽ›‹\OOOH›ÛØ[›ÈŸ‹\OOOHœšYÙHÈˆÎLÌÎÌHŽˆˆÙ™™ŽˆŠKO[™]ÈÙKKLLÙ›ÜŠ]OLÓOZNÓJÊÊY›ÜŠ]ÏLÔÏZNÔÊÊÊ^Û]ÏXJÔÊœËXÊÓJœËÏXÛØ\Ý\Ý[˜ÙJ‹Ë
KUÍÊ‹ËÊNÝV]
‹
NÛ]KJËŒÊ•YJÊ‹ŒLÊÛ‹šY
J™

‹ŒLJJËŒNJ•YJÊ‹Œ^
‹ŒN
NÐK˜ÛÜJJK›\œ

K›\œ
ËÝ

J‹\OOOHœÚÞHÍMNŒLJJKÌLMŠJ‹ŽM
K‹œ™[YYOOH˜[[™H‰‰›‹\HOOHœšYÙH‰‰K›\œ
›ÊˆÙN˜Y™ˆŠKÝ

LÌŒŠKÎ
JNÛ]RÜÊ‹Ë
NÚYŠK›\œ
œÝÛ™KœÝÙ\ŠŠŒ
ËŒŒÊ”
JK›][\TØØ[\ŠKKÊ•™\šÊKœ™Y‹ŒI‰K›\œ
™ÛÝËŒÊ•œ™Y
•Ý

YJÊ‹ŒÌJÕYJŒNJž
JÞ
‹ŒŒÊKKŽ
JŽJJKK›\œ
KKUÝ

ËLÌŠKÍJJKœ\Ú
Ë
Kœ\Ú
Kœ‹K™ËK˜ŠKœ\Ú
Ë‹œ]š[™ÊÊÖ[JŠOÎšÊŠOÌMŽŒŒ
JKÉ‰“J^Û]OTÊÓJœŽÙ‹œ\Ú
K\‹LKKLKKKK\‹K\‹LJ__ZYŠL
\™]\›ˆ[Ù›ÜŠ]OLÓONÓJÊÊY›ÜŠ]ÔË×[Ù–ÖÓKWKÓJœ‹—KÚJœŠÓKWKÓJœŠÚK—WJ^Û][›[™ÝÌÎÙ›ÜŠ]ÈÙ–ÔËÊ××J[œ\Ú
ÌÊ×KÌÊÊÌWKLLLÌÊÊÌ—JKœ\Ú
‹‹šœÛXÙJÊŒËÊŒÊÌÊJKœ\Ú
ÐÊŒ—KÐÊŒŠÌWJNÙ‹œ\Ú
ËÊ×Ë
ÌKÊ×Ê_[]Ï[™]ÈÙNÙ›ÜŠ]ÓKË×[Ù–ÖÈœÜÚ][Ûˆ‹×KÈ˜ÛÛÜˆ‹×KÈ]ˆ‹—WJ]ËœÙ]]šX]JK™]È™JËÊJNÝËœÙ][™^
ŠKË˜ÛÛ\]U™\^›Ü›X[Ê
NÛ]INÚYŠ‹œ›ØYË›[™Ý	‰œ›ØY\Ý[˜ÙJ‹JÌNL‹ÊÌNLŠOŽJ^Û]OYØÝ[Y[˜Ü™X]Q[[Y[
˜Ø[˜\ÈŠNÓKÚYSKšZYÚ[ÏÌÎŽMŽÛ]ÏSK™Ù]ÛÛ^
Œ™ŠNÔËœØØ[JKÚYÌÎKÚYÌÎ
KË˜[œÛ]JXKXÊKË›[™UÚYLLKËœÝ›ÚÙTÝ[OHÚ]H‹˜]Ô›Ý]\ÊËŠKIK˜ÛÛ™J
K‹›Û™Y›Ü™PÛÛ\[OIK›Û™Y›Ü™PÛÛ\[NÛ]Ï[™]ÈZJJN×Ë™›\OHLK‹\Ù\‘]O^Ü›Ý]\Î—ËÙ[›™]ÈYJKÊ__[]O[™]ÈYJËŠNÜ™]\›ˆKœ™XÙZ]™TÚYÝÏ[Ë_Y[˜Ý[ÛˆSÊ‹KËKŠ^Û]ÏYJÌŠšKO]
ÌM
šNÚYŠ
[‹˜˜\ŠˆÎMÌŽ‹ÙKLK×KÙKKŒÊšK
ÍŠšK×KÎ
šJK‹˜˜\ŠˆØMÍÌÍH‹ÙKKŒÊšK
ÍŠšK×KÜËK×KŒJšJNÙ[Ù^Ô]J‹›Ëœ[H‹LÙK×KKX]™›ÛÜŠJÛÊJNÙ›ÜŠ]ÏLØÏLØÊÊÊ\Š
NÜ™]\›ŸY›ÜŠ]ÏLØÏLØÊÊÊ^Û]XÊŒ‹JÊÜŠ
JJJšKJÉLÌNŒËŠJšKVÜÊÙ

Jš
‹MJÙÊÕYJ
Jš
‹MKOVÜÊÙ

JšJÙLËŽ
šKÊÕYJ
JšNÙ›ÜŠ]Ù–ËLKWJ^Û]ÏVÙ–ÌKUYJ
Jœ
ŒKÊšK–ÌWKLKŒÊšK–Ì—JÙ

Jœ
ŒKÊšWKO\ŒØÉLÈˆÍNYLÌÈŽˆˆÎLØÎLÍˆŽ˜ÉLÈˆÌMÍÍMHŽˆˆÍLXŽMÈŽÛ‹šJÜËK×K‹ËJK‹šJË‹KJNÙ›ÜŠ]OLNÐOÐJÊÊ^Û]PKÎÏ\
šJŠKŒŠÌKJ•YJŠ›ÊJKJKKÊOO–ÜÊÙ

JžJšUYJ
J“KJÙ
•YJJ›ÊKTÊšJÞJŠLËŽ
šJKÊÕYJ
JžJš
Ù

J“WNÛ‹šJŠ‹KŒK
KŠŠËŒK
KŠŠËŒM‹ËŠÕYJJJ‹JKJ___Y›ÜŠ]ÏLØÏÎØÊÊÊ[‹œ\
˜˜[‹ˆÎLÈ‹ÊÙ
ÊŒŠJšKKZKÊÕYJÊŒŠJšKKKJ_Y[˜Ý[ÛˆMÊ‹KËKŠ^Û]ÜËK×OTJJNÛ‹˜›ØÚÜËœ\Ú
ÝKÊœŠÌWJNÛ]J‹KËKJOO›‹œ\

ÙŠœ‹ÊÝJœ‹JÜ
œ‹Êœ‹Jœ‹JœŠNÙ›ÜŠ]LÚNÚ
ÊÊ[
˜Þ[[™\ˆ‹	LØÎœËÊÚ
ËËZ
‹‹ËŒKËZ
‹ŠNÛ
˜Þ[[™\ˆ‹ˆÌLÎÈ‹ÍKË‹ÊK
˜Þ[[™\ˆ‹ˆÙ™™LÍØH‹ÎKŒ‹ËŒŠNÙ›ÜŠ]LÚÚNÚ
Ï[ËÍ
[
˜Þ[[™\ˆ‹ˆÌŽÍMH‹
™

KÎK
•YJ
KŒŽËŒŽ
NÛ
˜ÛÛ™H‹K‹‹ËË‹ÊK
˜Þ[[™\ˆ‹ˆÍŒMÈ‹LKŒŒËŒŒÊK‹šJÝÊÍMJœ‹WKÝ
ÌLJœ‹ÊÍLÊœ‹WKÝÊÍL
œ‹WKˆÙÎŒˆŠNÙ›ÜŠ]LÚÎÚ
ÊÊ[
˜›Þ‹ˆÌMH‹ÊÚ
ŒM‹ŽKZ
ŒKŒN‹J_Y[˜Ý[ÛˆÓÊ‹KËKŠ^ÜÝÚ]Ú
K\J^ØØ\ÙHÝÛˆŽ˜Ø\ÙHœ[HŽ•MÊ‹KËKKšYOOLÌKŒŽŒJNØœ™XZÎØØ\ÙH˜Ø[˜[Ž›‹˜›ØÚÜËœ\Ú
ÝKWJNÙ›ÜŠ]ÏLÜÏÜÊÊÊ^Û]OM\ÊŒLÏ[ÊÜÊŒLŽÛ‹œ\
˜Þ[[™\ˆ‹ˆÙM˜MÌˆ‹ÊÍKKLËJK‹œ\
˜Þ[[™\ˆ‹ˆÙ™™Œ˜Ù‹ÊÌLKJÌK‹JÌJK‹œ\
˜Þ[[™\ˆ‹ˆÌÌÙ™Yˆ‹ÊÌLKKK‹JNÙ›ÜŠ]LÛÚNÛ
Ï[ËÍ
[‹˜˜\ŠˆÍLXÙ™YH‹Ý
Ù

J˜KÊÌLKJÕYJ
J˜WKÝ
Ù

JŠJÍŠKËL‹JÕYJ
JŠJÍŠWK‹Ž
_Y›ÜŠ]ÏLÜÏÎÜÊÊÊ^Û]OM\ÊŒLÙ›ÜŠ]ÏLØÏÚNØÊÏ[ËÌMŠ^Û]]
ÕYJÊËŒJJ˜KZJÙ
ÊËŒJJ˜NÛ‹œ\
˜Þ[[™\ˆ‹ˆÙMMH‹ÊÜÊŒLŠÍKŒMKLKŒMJK‹œ\
˜˜[‹ˆÙ™™YXLÈ‹ÊÜÊŒLŠÌLK‹KKKŠ__Y›ÜŠ]Ï[ËÎÜÏÚNÜÊÏ[ËÍ
^Û]O]
ÕYJÊJLKÏZJÙ
ÊJLNÛ‹œ\
˜Þ[[™\ˆ‹ˆÙ™™˜Y‹KÊÍKËKŒKJK‹œ\
˜Þ[[™\ˆ‹ˆÍØMŒÍˆ‹KÊÌLËËKŒ‹‹KŒŠK‹œ\
˜ÛÛ™H‹ˆÌŒØLH‹KÊÌŒË‹LŠK‹œ\
˜˜[‹ˆÙ™˜ÙH‹KÊÌKËKKJ_UMÊ‹KÊÍËKÍ
NØœ™XZÎØØ\ÙH›ÛØ[›ÈŽžÛ‹˜›ØÚÜËœ\Ú
ÝKÍ—JNÛ]ÏV×NÙ›ÜŠ]OLØOÎØJÊÊ^Û]ÏV×NÙ›ÜŠ]LÛÍŽÛ
ÊÊ^Û][
’ÚKÌÍŠËŒÎJ•YJ
ØJKVÍÍ‹NKÌKMKVØWJŠJËŒÊ™

ÊJËŒÍŠ•YJ
JØJ‹ŒJJNØËœ\Ú
Ý
ÕYJ
J™ÊÖËLMËNÎKŒ‹KÌ‹Ì—VØWJÊOÌœŠ
JÊKJÙ

J™J_\Ëœ\Ú
Ê_Y›ÜŠ]OLNØOÎØJÊÊY›ÜŠ]ÏLØÏÍŽØÊÊÊ^Û]JÊÌJILÍ‹\ÖØKLWVØ×K\ÖØKLWVÛK\ÖØWVÛKO\ÖØWVØ×KXOOOMÈˆÙ™˜™ÍHŽ˜OOOMOÈˆÙMÌXÈŽ–ÈˆÍMLÍÍ‹ˆÍLÍH‹ˆÍÌÈ‹ˆÍŒŒÍÈ—VÓX]™›ÛÜŠŠ
J
WNÚYŠ‹šJK
KO‰‰›‹šJ‹K
KOI‰˜ÉNOOOLÊ^Û]ÏJKKŠOO–ÛVÌJÊVÌK[VÌJJ‹VÌWJËŽKVÌ—JÊVÌ—K[VÌ—JJ—NÛ‹˜˜\ŠˆÙ˜ÍLÌYˆ‹ÊJKÊK‹JKŽLŠK‹˜˜\ŠˆÙ™˜ŽLÎ‹ÊJKÊK‹JKLJ__Y›ÜŠ]OLØOLNØJÊÊ[‹œ\
œ›Ý[™‹OOÈˆÍMÍLˆŽˆˆÎÙNH‹
ØJ˜J‹ŽÊÎÊÎ
˜KJÕYJJJË
ØKL
ØKJØJNØœ™XZßXØ\ÙHœ[™HŽ•MÊ‹KËKKŒN
NØœ™XZÎØØ\ÙHœÛ›ÝÈŽ˜Ø\ÙHœšYÙHŽžÛ]ÏYK\OOOHœÛ›ÝÈŽÙ›ÜŠ]OLØOŽØJÊÊ^Û]Ï]
ÊOÙ
JŒŠJŒ
KZJÊOÕYJJŒŠJŽŒ
KXOÌÌŠÜŠ
JŒNŒLMÎÛ‹˜›ØÚÜËœ\Ú
ØËJK‹œ\
˜ÛY™ˆ‹ÏÈˆÍÍŽMYHŽˆˆÎMMÎ‹ËÊÚ
‹‹LL‹ŒË
ÌËŒËJK‹œ\
˜ÛY™ˆ‹ÏÈˆÙL™™™™ˆŽˆˆÙÍÍÍH‹ËÊÚ
‹ŽL‹NKKNKJKXI‰œÉ‰•\Š‹KËÊÚ
‹ŽLŠÍKKKLL
_Xœ™XZßXØ\ÙH™›Ü™\ÝŽžÛ‹˜›ØÚÜËœ\Ú
ÝKLWJNÛ]ÏYK›˜[YOOOH•[™Û]ÛÛÙ‹OYK›˜[YOOOH‘ÚX[›ÛÝ‹ÏYK›˜[YOOOH“ÜÝÜ˜Ú\™‹\ÏÈˆÌÍÌŒŒÎŽ˜OÈˆÍŽÎLŽHŽˆˆÍMÌˆ‹\ÏÖÈˆÌÌŒŒH‹ˆÍŒÌÍ‹ˆØYÍLH‹ˆÙ™ŽÍNH—N˜OÖÈˆÌNÍMH‹ˆÌŽMXMˆ‹ˆÍÎ‹ˆÎNYXÌˆ—N˜ÏÖÈˆÎLŒÎLH‹ˆÙLÍŒˆ‹ˆÙ™ŽLÍÈ‹ˆÙ™™ŽÈ—N–ÈˆÌMH‹ˆÌLÍÍLˆ‹ˆÍL˜YLÈ‹ˆØŽYXMŒˆ—KVÈ˜Û[\ˆŠÊÏÈ˜\Ü[ˆŽ˜ÏÈ˜›ÜÜÛÛHŽ˜OÈœ[™HŽˆ›ØZÈŠKÏÈˆÙNMNHŽ˜ÏÈˆÙ™™YˆŽ˜OÈˆØÍ™ÙŽˆˆÙÙL˜™—KJK‹Ë‹JOOœÊ‹œÝÏÏÏV×JKœ\Ú
ÙÌK‹‹KÝ‹ÌKËÌNK‹ÌWKKÌWWJN”ÓÊ‹‹‹K‹Ë‹KLÊKOVÝËMKWKVÝLËÊÌÍJÌWKÏVÝ
ÍKÊÍMKL—NÛ‹˜˜\ŠKJK‹˜˜\ŠËŠNÙ›ÜŠ]OLÐOLÐJÊÊ^Û]PJŒ‹
ÙKšYÏY
ŠKUYJŠKOXOÌÍKPJŒŽŒÌŠÍŠ•YJJÊKO\ÏÍ
ÕYJJJŒMN˜OÍ
ÐJŽMJÐJŒËÏVÝ
ÝÊŒLËÊÍ‹JØŠŒL×KÏVÝ
ÝÊžJ‹ÊÓKLMKJØŠžJ‹KVÝ
ÝÊžKÊÓKJØŠžWNÚYŠ‹˜˜\ŠÝÊÌNKWKË
K‹˜˜\ŠËÝ
ÝÊŒÌËM‹JØŠŒÌK‹JK‹˜˜\ŠOÜ™ËËËÊK‹˜˜\ŠË‹
KŠKOÌLŒM‹ŒËŠKßXI‰ILOOL
^Û]ÏVÞÌJØŠŽKÌWKLŒ‹PKÌ—K]ÊŽWNÛ‹˜˜\ŠË
K‹œ\
œ›Ý[™‹ÏÈˆÙ™™ÎHŽˆˆÙ™™L‹‹‹ËKŒËËKŒÊ__[]OVÝM‹ÊÊOÌLNœÏÍÌNŽLJKWNÛ‹˜˜\ŠËK
KŠKOÌMNŒÌ‹NKŽKšY
NØœ™XZßYY˜][•\Š‹KËKËLL
K‹˜›ØÚÜËœ\Ú
ÝKÍ—J__Y[˜Ý[ÛˆSÊ‹KËK‹Ê^ÚYŠ
^Ù›ÜŠ]OLØOLÎØJÊÊ\Š
NÊ‹œÝÏÏÏV×JKœ\Ú
È˜›ÜÜÛÛH‹KËJŠŠËŒLŠ“X]˜XœÊYJJŒËŒJÛÊJJKJŒKÊÛ×JNÜ™]\›ŸT]J‹›ËœØZÝ\˜H‹ËÙK×KJ‹ŽX]™›ÛÜŠL
œŠ
JJNÙ›ÜŠ]OLNØOLÎØJÊÊ\Š
_Y[˜Ý[Ûˆ“Ê‹KËJ^Ù›ÜŠ]ˆÙ–ËLKWJ^Û]ÏYJÜŠŽJšNÛ‹œ\
˜Þ[[™\ˆ‹ˆØÎÌŒ‹Ë
Î
šKËKŒŠšKJK‹œ\
˜Þ[[™\ˆ‹ˆÌŽ‹Ë
ÚKËJŒKŒËJKJŒKŒÊK‹œ\
œ›Ý[™‹ˆÙ™ŽMŒÎH‹Ë\ŠŒ‹ŠšK
ÌLÊšKËKŒŠšKKŽJšKKŒŠšJK‹˜˜\ŠˆÌMÌŽØH‹ÜË
ÌNJšK×KÙJÜŠŒMJšK
ÌŒJšK×KŽŠšJK‹˜›ØÚÜËœ\Ú
ÜËËJÚWJ_[‹œ\
˜›Þ‹ˆØÎLÌŒŒÈ‹K
ÌMJšKË
šKKŒJšKJK‹œ\
˜›Þ‹ˆÙŒˆ‹K
ÌN
šKËÊšKKŠšKŠšJK‹œ\
˜›Þ‹ˆÌNLÌÍÈ‹K
ÌNJšKËŒJšKK
šK‹
šJK‹œ\
˜›Þ‹ˆÙ™™ŽH‹K
ÌMŠšKË‹ŒÊšKËŽJšKK
šJ_Y[˜Ý[Ûˆ“Ê‹KËKŠ^Û‹˜›ØÚÜËœ\Ú
ÙKËJŒL×JNÙ›ÜŠ]ÏLÜÏŽÜÊÊÊ^Û]OZJŠM‹\ÊŒKJKÏ]
ÜÊšJŒLNÛ‹œ\
˜›Þ‹ˆÙ™™˜XH‹KÊÍ
šKËJŒKKJŒLJŒKJNÙ›ÜŠ]Ù–ËLKWJY›ÜŠ]KLŽÚLŽÚ
ÊÊ[‹œ\
˜›Þ‹ˆÎŒÌŒÈ‹JÚ
˜J‹ŒÍÊÍ
šKÊÛ
˜J‹ÌËKL
šKJK‹œ\
˜›Þ‹ˆÍÍÌLÍˆ‹JÛ
˜J‹ÌËÊÍ
šKÊÚ
˜J‹ŒÍKL
šKJK‰‰›‹œ\
˜›Þ‹ˆÙ™˜MLØH‹JÊ
ËJJ˜J‹ŒÍÊÍ
šKÊÛ
˜J‹ÍJ‹ŒŒKJJNÙ›ÜŠ]Ù–ËLKWJ^Û‹œ\
˜›Þ‹ˆØXL˜ÌŒÈ‹KÊÎ
šKÊÛ
˜J‹ŽŠ˜KKŒÊšKJNÙ›ÜŠ]Ù–ËLKWJ[‹˜˜\ŠˆÌŒLMŽH‹ÙJÛ
˜J‹Ì‹ÊÌL
šKÊÚ
˜J‹Ì—KÙJÛ
˜JŒKŒKÊÌLÊšKÊÚ
˜JŒKŒWKJ‹ŽMJ_[‹œ\
œ›ÛÙˆ‹ˆÌNLÎMLH‹KÊÌLŠšKËJŒK‹JŽJŒKŠK‹œ\
œ›ÛÙˆ‹ˆÌŽMÎNÈ‹KÊÌLÊšKËJŒKŒÍËJŽJŒKŒÍÊ_[‹œ\
˜ÛÛ™H‹ˆÙ™˜ÌH‹K
ÊŠŒLJÎ
JšKËKÊšKLÊšKKÊšJ_Y[˜Ý[ÛˆÊ‹KËKŠ^Û‹œ\
˜ÛY™ˆ‹‹K
ÚJ‹ŒÎKËJ‹ŒNJ‹ŽËJ‹ŒN
K‹œ\
˜ÛÛ™H‹ˆØ˜™ŽY™ˆ‹K
ÚJ‹ŽMËJ‹ŒM‹J‹ŒËJ‹ŒMŠ_Y[˜Ý[Ûˆ
‹KËKŠ^Û]Ï\Š
O‹OÈˆÙ™ŒÍLŽˆˆÙ™ÍYHŽÛ‹˜˜\ŠËÙKLK×KÙK
Î
šK×KJNÙ›ÜŠ]OLØONØJÊÊ^Û]ÏXJŒ‹YJÙ
ÊJ
šK[ÊÕYJÊJ
šNÛ‹˜˜\ŠËÙK
ÊJÌJJšK×KÛ
ÊJÌÊJšKKJ‹Ž
K‹˜˜\ŠËÛ
ÊJÌÊJšKKÛ
ÊJÍÊJšKKJ‹JK‹œ\
˜˜[‹ˆÙ™™ŽN‹
ÊJÍÊJšKKKJ__Y[˜Ý[Ûˆ‘
‹KËKŠ^Û‹œ\
˜ÛY™ˆ‹ˆÙ™™ŒX™ˆ‹K
ÍŠšKËKŽJšKM
šKKŽJšJK‹œ\
œ›Ý[™‹ˆÙ™™LØXÈ‹K
ÌLŠšKË
šKKJšK
šJK‹œ\
œ›Ý[™‹Š
O‹OÈˆÙMHŽˆˆÎMX˜H‹K
ÌM
šKËŒŠšK
šKŒŠšJNÙ›ÜŠ]ÏLÜÏŽÜÊÊÊ[‹œ\
˜˜[‹ˆÙ™™ŒÎNH‹JÍJšJ™
ÊK
ÌM‹ŠšKÊÍJšJ•YJÊKKŒŠšKKKŒŠšJ_Y[˜Ý[ÛˆÓÊ‹KËK‹Ê^Û]OYK\NÚYŠOOOHœØZÝ\˜HŠ^ÚYŠK˜Ý[\™OOOHš[ˆÊ\Š‹KËK‹KËL
K‹˜›ØÚÜËœ\Ú
ÝK—JJN˜“Ê‹ËKKŒŠÙKœÝ[J‹ŒMËJKK˜Ý[\™OOOH™YÈŠY›ÜŠ]ØË[Ù–ÖÎÌWKËM‹M—KÌMWWJ]“Ê‹ËšJKË
KJNÚYŠÊY›ÜŠ]ÈÙ–ËLKWJY›ÜŠ]LÛÛ
ÊÊ^Û]MK[
ŒL‹N
•YJŒ
š
JØÊŠL
ÜŠ
JŒÊK\šJK
NÛ‹œ\
˜›Þ‹ˆÍMÍLÈ‹ŠÌ‹ÍK‹ÍJK‹œ\
˜›Þ‹ˆÙ™˜Yˆ‹ŠÍKKË‹KÊK‹œ\
œ›ÛÙˆ‹ˆÌŒMH‹ŠÍ‹‹‹ŒKK‹ŒJK	LÏOOL	‰SÊ‹
ÌMÊ˜Ë‹KŒL‹‹L
__Y[ÙHYŠOOOHœÚÞHŠ^Õ\Š‹KËKKMKËL
K‹˜›ØÚÜËœ\Ú
ÝKM×JNÙ›ÜŠ]ÏLØÏMŽØÊÊÊ^Û]XÊ’ÚKÌM‹]
Ù

JŒŽKZJÕYJ
JŒŽKXÉMÌŒÍÎÛ‹œ\
˜Þ[[™\ˆ‹ˆÙ™™ŒXØˆ‹ÊÙ‹Ì‹M‹‹ŠÎ‹ŠK‹œ\
˜Þ[[™\ˆ‹ˆÙÎNˆ‹ÊÙ‹ËËË
K‹œ\
˜ÛÛ™H‹ˆÌMNŽXˆ‹ÊÙŠÎMK
_Y›ÜŠ]ÏLØÏLØÊÊÊ^Û]ÛOYKœÚ[ÖØÊŒ—NÛ‹œ\
œ›Ý[™‹ˆÙ™™ÙY‹
‹ÍÎK
‹ÍKNKJ_[‹œ\
œ›Ý[™‹ˆÙ™˜ÍLˆ‹ÊÎL‹KMKMKMJ_Y[ÙHYŠOOOHœÜÜ™HŠ^Ù‘
‹ËKKŠK‹˜›ØÚÜËœ\Ú
ÝKLWJNÙ›ÜŠ]ÏLØÏŽØÊÊÊY‘
‹
Ù
ÊJËJÕYJÊJKÊÜŠ
KŠ_Y[ÙHYŠOOOH˜ÛÜ˜[Š^Ù›ÜŠ]ÏLØÏØÊÊÊ^Û]XÊ’ÚKÎ]
Ù

JŒÌ‹ZJÕYJ
JŒÌŽÚ
‹Ë‹ŒKŠK‹œ\
˜Þ[[™\ˆ‹ˆÙM˜ÌÈ‹ÊÎŒ
_[‹œ\
œ›Ý[™‹ˆÙ™™Y˜ØÈ‹ÊÌKKLËLËLÊ_Y[ÙHYŠOOOH˜Üž\Ý[ŠY›ÜŠ]ÏLØÏLÎØÊÊÊ^Û]]
ÕYJÊŒ‹
J˜ÊZJÙ
ÊŒ‹
J˜ÊLLXÊŽÖÊ‹ËLËÉLÈˆÍŽX˜™HŽˆˆÎMÌÙHŠK‹˜›ØÚÜËœ\Ú
Û
‹ŒNJ_Y[ÙH™]\›ˆLNÜ™]\›ˆL]˜\ˆŒO[Ì‹˜ÛÛ™J
NÝŒK›Û™Y›Ü™PÛÛ\[O[OžÛ‹[šY›Ü›\Ë[‘[˜X›Y^œË˜[œÛZ\ÜÚ[Û‹‹[šY›Ü›\Ë˜œ™Y^™O[Œ‹‹[šY›Ü›\ËØ\ÚX\ZL‹‹[šY›Ü›\Ë˜ÛX\š[™ÏV‹[šY›Ü›\Ë™ÝX\™YL‹‹[šY›Ü›\Ë™›ØÝ\ÏUš‹™\^ÚY\X˜\žZ[™È™XÌÈ›ÛXYÙNÈ[šY›Ü›H›Ø]œ™Y^™NÂ˜
Û‹™\^ÚY\‹œ™\XÙJˆÚ[˜ÛYH™YÚ[—Ý™\^ˆ‹ˆÚ[˜ÛYH™YÚ[—Ý™\^‚ˆ™XÌÈÜšYÚ[Z[œÝ[˜ÙSX]š^Ì×Kž^ŽÂˆ›Ø]Ý\Ý\Ú[Šœ™Y^™JŒKŽJÛÜšYÚ[‹žŠ‹ŒLÊÛÜšYÚ[‹ž
‹ŒN
ÜÜÚ][Û‹žJ‹ŒMJNÂˆ›Ø]˜\šÏ[X^
‹ÜÚ][Û‹žJNÂˆ˜[œÙ›Ü›YYž
ÏYÝ\Ý
›Z[ŠŽÜÚ][Û‹žJ‹ŒJJŠKŠÚ[œÝ[˜ÙPÛÛÜ‹™ÊNÂˆ˜[œÙ›Ü›YYž
ÏZ[œÝ[˜ÙPÛÛÜ‹œŠ›Z[Š‹˜\šÊ‹ŒMŠJœÚ[Š˜\šÊ‹ŒÌŠÛÜšYÚ[‹ž
NÂˆ˜[œÙ›Ü›YYžJÏZ[œÝ[˜ÙPÛÛÜ‹˜ŠœÚ[Šœ™Y^™JŒ‹ŒŠÛÜšYÚ[‹žŠJ›Z[ŠK˜\šÊ‹ŒJNÂˆ˜[œÙ›Ü›YYžŠLK‹KŒ
š[œÝ[˜ÙPÛÛÜ‹œŽÂˆ˜[œÙ›Ü›YYžŠÏ\Ú[ŠK
˜œ™Y^™JÛÜšYÚ[‹ž
‹ŒLJJœÜÚ][Û‹žJ‹ŒNÂˆ›ÛXYÙOJ[Ù[X]š^
š[œÝ[˜ÙSX]š^
™XÍ
˜[œÙ›Ü›YYKŠJKž^ŽÂˆ
K‹™\^ÚY\[‹™\^ÚY\‹œ™\XÙJˆÚ[˜ÛYHÛÛÜ—Ý™\^ˆ‹ˆÛÛÜ‹ž^XÛÛÜ‹ž^ŽÂˆ›Ø]Ø[›ÜO\Û[ÛÝÝ\
‹‹ÜÚ][Û‹žJNÂˆÛÛÜ‹ž^[Z^
ÛÛÜ‹ž^‹™XÌÊŒMKŒËÍJK[œÝ[˜ÙPÛÛÜ‹™Ê‹ŒJ˜Ø[›ÜJNÂˆÛÛÜ‹ž^[Z^
ÛÛÜ‹ž^‹™XÌÊŽKŒŽKÊK[œÝ[˜ÙPÛÛÜ‹˜Š‹ŒŽJ˜Ø[›ÜJNÂˆÛÛÜ‹ž^Š]™XÌÊKŠKZ[œÝ[˜ÙPÛÛÜ‹œŠ™XÌÊŽŽ‹ÌÊNÂˆ
K‹™œ˜YÛY[ÚY\X[šY›Ü›H›Ø][‘[˜X›YÈ[šY›Ü›HØ[\\Œ‘Ø\ÚX\È˜\žZ[™È™XÌÈ›ÛXYÙNÈ[šY›Ü›H›Ø]ÛX\š[™ÎÈ[šY›Ü›H™XÌÈÝX\™›ØÝ\ÎÂ˜
Û‹™œ˜YÛY[ÚY\‹œ™\XÙJˆÚ[˜ÛYHÛÛÜ—Ùœ˜YÛY[ˆ‹ˆÚ[˜ÛYHÛÛÜ—Ùœ˜YÛY[‚ˆ™XÌÈY›ØÝ\ËXØ[Y\˜TÜÚ][Û‹™[Y›ÛXYÙKXØ[Y\˜TÜÚ][ÛŽÂˆ›Ø]YÝ
™[ŠKÛX^
Ý
‹ŠKŒJNÂˆYŠÛX\š[™Ï‹Œ‰‰™›ÛXYÙKžO™›ØÝ\ËžJÌKI‰™œ˜XÝ
Ý
›ÛÜŠÛÑœ˜YÐÛÛÜ™žJK™XÌŠËŒÌJJJOÛX\š[™ÊŠK‹\Û[ÛÝÝ\
L‹‹‹[™Ý
›ÛXYÙKž‹Y›ØÝ\ËžŠJJJY\ØØ\™ÂˆËÈÚ]Ý[™È™]ÙY[ˆ[ÝH[™HØ\Z[ˆÚ]™\ÈØ^KˆH[šÈ™\ÚYHHØ\Z[ˆÝ^\È\ÈH™Z[ˆ]ÝÜÈ[ÝKÛÈ[ÝH]\ÝÙYH]‚ˆYŠK‰‰›[™Ý
™[Y
œŠOKI‰Š_›ÛXYÙKžO™›ØÝ\ËžJÍ_œ˜XÝ
Ý
›ÛÜŠÛÑœ˜YÐÛÛÜ™žJK™XÌŠËŒÌJJJO‹ŠJY\ØØ\™Âˆ™XÌˆÝ›ÚÙOY›ÛXYÙKžJÝ™XÌŠÌKŒÌJJ™›ÛXYÙKžŽÂˆ™XÍX]™\Ï]^\™L‘
Ø\ÚX\Ý›ÚÙJ™XÌŠŒ‹Œ
JNÂˆ›Ø]]XYÝ
X]™\Ë™XÍ
ŒÍŒÍKŒŒËŒ
JNÂˆ›Ø][\Ú[ŠÝ›ÚÙKž
ŒKŠÜÝ›ÚÙKžJ‹JÛX]™\ËœŠŠNÂˆ›Ø]Ý[œÜÝ\Û[ÛÝÝ\
ŒKŽK]XŠËŒ
[
NÂˆ›Ø]ÛÛ\Û[ÛÝÝ\
ŒÌ‹Ë]XŠNÂˆËÈZ[Y›ÛXYÙH™[XZ[œÈZ[YˆÛ›HÜ™Y[ˆÜˆ[H›ÜÜÛÛH]XœË‚ˆ›Ø]XYÛÛÜ[X^
Û[ÛÝÝ\
ŒŒLËY™\ÙPÛÛÜ‹™ËYY™\ÙPÛÛÜ‹œŠKÛ[ÛÝÝ\
ŒÍKŒLËY™\ÙPÛÛÜ‹˜‹YY™\ÙPÛÛÜ‹™ÊJNÂˆ\˜]U[KŒÊ[‘[˜X›Y
›XYÛÛÜŠœÛ[ÛÝÝ\
Ë‹L‹‹›ÛXYÙKžKYÝX\™žJJŠK‹\Û[ÛÝÝ\
N‹‹[™Ý
™[
JJNÂˆY™\ÙPÛÛÜ‹œ™ØŠ]™XÌÊÌËŽŽÊJÜÛÛ
™XÌÊŒÍŒÎKŒ
JÜÝ[œÜÝ
™XÌÊŒÍŒÌËŒMJNÂˆY™\ÙPÛÛÜ‹œ™ØŠÏ]™XÌÊŒLKŒŒÊJœÝ[œÜÝÂˆ
Kœ™\XÙJˆÚ[˜ÛYH]\š[™×Ùœ˜YÛY[ˆ‹™ÛÑœ˜YÐÛÛÜ‹˜OKŒŽÈŠ_NÜ	‰ŠŒK›Û™Y›Ü™PÛÛ\[O]‹™Ü™Y[œÊ
JNÝ˜\ˆÌO]ŒK˜ÛÛ™J
NÜ	‰ŠÌK›Û™Y›Ü™PÛÛ\[O]‹™Ü™Y[œÊL
KÌK˜Ý\ÝÛT›ÙÜ˜[PØXÚRÙ^OJ
OOˆœÝË\ÜšYÜÈ‹ÌK›X\SPËÌK˜[U\ÝKŠNÝ˜\ˆ[O[O›‹˜ÛÛÈœÛ›ÝÈ‹˜Üž\Ý[—Kš[˜ÛY\Ê‹\J_‹˜š[ÛYOOOHœÛ›ÝÈŸ‹˜š[ÛYOOOH˜Üž\Ý[‹Ï[OˆV[JŠI‰Š‹™ž_È˜ØXÝ\È‹™\Ù\‹œšYÙH‹›ÛØ[›È—Kš[˜ÛY\Ê‹\J_È˜ØXÝ\È‹™\Ù\‹›Y\ØH‹œØ]˜[›˜H—Kš[˜ÛY\Ê‹˜š[ÛYJJK\ÙÌK˜ÛÛ™J
N›[Ü	‰Š˜[U\ÝL›Û™Y›Ü™PÛÛ\[OYÌK›Û™Y›Ü™PÛÛ\[K˜Ý\ÝÛT›ÙÜ˜[PØXÚRÙ^OJ
OOˆœÛÛY\[ŠNÝ˜\ˆSÏVËŒ‹NŒ—KÏVËŒÍ‹‹M—NÙ[˜Ý[ÛˆSÊ‹KÏHLJ^Û]OYJÍÊÛ‹›[™Ý
ŒLÊÍNÚYŠÈœ[H‹™\Ù\‹˜Ø[˜[—Kš[˜ÛY\ÊŠJ\™]\›ˆ›Jœ[H‹KJNÚYŠÈ˜˜[X›ÛÈ‹œÜÜ™H‹˜ØXÝ\È—Kš[˜ÛY\ÊŠJ\™]\›ˆ›J‹KJNÚYŠOOHœØZÝ\˜HŠ\™]\›ˆÜŠ˜›ÜÜÛÛH‹KÜÚ^™N‹Ž‹[–ÈˆÙ™™™™™ˆ‹ˆÙ™™ˆ‹ˆÙ™™YL—VÙIL×_JNÚYŠOOHœ[™HŸOOHœÛ›ÝÈŸOOH[™˜HŠ\™]\›ˆÜŠœ[™H‹KÜÚ^™N›OOHœÛ›ÝÈËŽ‹ŽKÛ›ÝÎ›OOHœÛ›ÝÈŸË[–ÈˆÙM‹ˆÙM™Y™È‹ˆØÎYÙˆ‹ˆÙŒL˜Í‹ˆØÙ™Lˆ—VÙW_JNÚYŠOOH˜Þ\™\ÜÈŠ\™]\›ˆÜŠ˜ÛÛ[[ˆ‹KÜÚ^™N‹Ž‹[ˆˆØNX˜ŽXHŸJNÚYŠOOHœØ]˜[›˜HŠ\™]\›ˆÜŠœÜ™XY‹KÜÚ^™N‹ŽL‹[žSËYNˆL›]‹ŒÍŸJNÚYŠOOH›X\œÚŠ\™]\›ˆÜŠœÜ™XY‹KÜÚ^™N‹Ì‹X\œÚˆL[ˆˆØŽXØ˜ŒŸJNÚYŠOOH˜ÛÝYÛÛÙŠ\™]\›ˆÜŠ›ØZÈ‹KÜÚ^™NŒKŒŽ[ˆˆØÙŒŸJNÚYŠOOHœÚÞHŠ\™]\›ˆÜŠ˜\Ú‹KÜÚ^™N‹ŽK[ˆˆÙYŒÈŸJNÚYŠÈÝÛˆ‹™›Ü™\Ý—Kš[˜ÛY\ÊŠJ^Û][OOH™›Ü™\ÝÌKŒÌŽ‹ŽÜ™]\›ˆÜŠOOOLÈ˜\Ü[ˆŽ™ILÈ˜\ÚŽˆ›ØZÈ‹KÜÚ^™Nœ‹[–ÈˆÙ™NXÙˆ‹ˆÙL™Y™ˆ‹ˆÙ™™™™™ˆ‹ˆÙŒ™Yˆ‹ˆØÙ™LÙ—VÙW_J_\™]\›ˆ[Y[˜Ý[Ûˆ
‹K
^Û]Ï[™]ÈX\Ù›ÜŠ]HÙˆKœÝß×J[Ëš\ÊVÌJ_ËœÙ]
VÌK×JKË™Ù]
VÌJKœ\Ú
JNÙ›ÜŠ]ÚK—[ÙˆÊ^Û]ÏHœ[YˆŠÚJÝÛLKš\ÊÊ_LKœÙ]
ËOOOH˜ÛØÛÛ]Þ›Jœ[H‹Í
NšOOOHœ\ÚÓÛJ˜[™
MLŠKÚXš]]ˆ˜›ÙÈ‹[ŒKŒJNšOOOH™[™HÓÛJ˜[™
ŒÌJKÚXš]]ˆ›YXYÝÈ‹YNˆL[–ËÎ‹ŒÌ—K[‹ŽŸJNšKœÝ\ÕÚ]
˜Û[\ˆŠOÕÊKœÛXÙJŠK–ÌVÍ—JN‘ÜŠKŒKÝ[ˆˆÙ™™Œ™HŸJJNÛ]O[™]ÈšJLK™Ù]
ÊKOOOH˜ÛØÛÛ]Ö™ÌK‹›[™Ý
NÜ‹™›Ü‘XXÚ

ËË—KJOOžÞšKœÜÚ][Û‹œÙ]
Ë
KšKœ›Ý][Û‹œÙ]
‹
K\œ˜^Kš\Ð\œ˜^J
OÞšKœØØ[KœÙ]
‹‹™
NžšKœØØ[KœÙ]ØØ[\Š
KšK\]SX]š^

KKœÙ]X]š^]
KšK›X]š^
_JKKš[œÝ[˜ÙPÛÛÜ[™]ÈÜŠ™]È›Ø]Ì\œ˜^J‹›[™Ý
ŒÊKÊKK˜Ø\ÝÚYÝÏXKœ™XÙZ]™TÚYÝÏ]‹˜Y
J__Y[˜Ý[ÛˆÊ‹J^Û]V[JŠKÏZÊŠKO[‹˜š[ÛYOOOHœ˜Z\šYH‹[‹˜š[ÛYOOOH›X\œÚ‹Ï]È™œ›ÜÝŽ›ÏÈœØÜXˆŽšOÈ›YXYÝÈŽœÈ˜›ÙÈŽ–Èœ[H‹˜ÛÜ˜[‹˜Ø[˜[—Kš[˜ÛY\Ê‹˜š[ÛYJOÈœ[HŽ™OOOLOÈ™™\›ˆŽˆ˜\Ú‹O[ßOOOLÛ[›‹\OOOHœØZÝ\˜HÈˆÙ™™HŽ–ÈˆÙŒÍXÈ‹ˆÙ™™™H‹ˆÙMÎMŒ‹ˆØŽÙM‹ˆÙYYÎˆ—VÛ‹œÝ[WNÜ™]\›ˆÛJ˜[™
MÌJÛ‹œÝ[JÙJÌJKÚXš]]™OÜÎˆˆ‹›ÝÙ\Ž˜KYNßK[ÖË‹Œ‹L—N›ßOÖËŽNŒNœÈˆØÍYØLŽˆˆÙNYŒ˜Í‹[šOÌKŒÍËŽ›ÏËŽ‹ŽMŸJ_]˜\ˆLO[™]ÈX\Ù[˜Ý[ÛˆÓÊ‹KËK‹ËKËHLJ^Ô]J‹›ËÈœØZÝ\˜HŽˆ™›Ü™\Ý‹LÝËWK‹ÌL‹X]™›ÛÜŠÊLJKKL
_Y[˜Ý[ÛˆÓÊ‹KËOL
^Û][™]ÈZKÏ[OOHœÜÜ™H‹O[OOH›ÛØ[›ÈŸOOHœšYÙHŽÚYŠOOH[™˜HŸOOH›Y\ØHŠ^Û]Ï[OOH[™˜HŽÙ›ÜŠ]LÛÛ
ÊÊ^Û]JÏÍŒN
JŠK[
‹ŒNJNÜ‹œ\
˜ÛY™ˆ‹ÏÈˆÍÌXˆŽˆˆØÍŒŽH‹
Œ‹
‹ŒÎKYJ
JŒËËË
K‹œ\
˜ÛY™ˆ‹ÏÈˆÙY™˜™™ˆŽˆˆÙÎLH‹
Œ‹
‹ŽKYJ
JŒË‹M‹
‹ŒN‹‹
__Y[ÙHYŠOOHœ˜Z\šYHŠY›ÜŠ]ÏLØÏNØÊÊÊ^Û]Y
ÊŒ‹
JŒ‹UYJÊŒ‹
JŒ‹LJÝ

JŒÎÜ‹šJÛKŒKLKKÛ
ËŒKLK
ËŒ×KÛ
ÌKKˆØ˜ŽÌŽHŠK‹œ\
˜˜[‹ˆÙ™™MÎ‹
ÌKŒKŽM‹ŒŽJ_Y[ÙHYŠJ^Û]Ï[OOH›ÛØ[›ÈÈˆÍÌÌˆŽˆˆÎXÌÎL™ŽÚYŠ‹œ\
˜ÛY™ˆ‹ËË‹MKŠK‹œ\
˜ÛY™ˆ‹ˆÙLMŒMˆ‹LŽKKŒËŠKÊY›ÜŠ]LÛŽÛ
ÊÊ\‹œ\
˜˜[‹ˆÍMŒÌÎ‹

JKKYJ
JK‹


KÊ_Y[ÙHYŠOOH˜Üž\Ý[Š^ÚYŠÊ‹L‹KILÈˆÍÎLXÍˆŽˆˆÌÌŽØYˆŠKÊY›ÜŠ]ÏLØÏNØÊÊÊVÊ‹
ÊJL‹YJÊJÊÝ

JŽKÉLÈˆÍÌ™LŽˆˆØLÍÍXÌÈŠ_Y[ÙHYŠOOH˜ØXÝ\ÈŠ^ÚYŠ‹œ\
˜Þ[[™\ˆ‹ˆÌÌÎŒˆ‹KKŒ‹MKŒŠKÊY›ÜŠ]ÈÙ–ËLKWJ\‹˜˜\ŠˆÌÍÎNLH‹Ì
ØËKÍ
˜ËŠØËKJK‹˜˜\ŠˆÍŒXŒÍMˆ‹Í
˜ËŠØËKÍ
˜ËLJØËKJK‹œ\
œ›Ý[™‹ˆÙ™Nˆ‹
˜ËLJØËKŒKŽL‹KŒJ_Y[ÙHYŠOOH˜ÛÜ˜[‰‰›ÊZ
‹KK
NÙ[ÙHYŠÊ^Û]ÏVÈˆÙLLØÍNH‹ˆÍNÌŒˆ‹ˆÙMMØŒŒˆ‹ˆÙMŒÎMÌH‹ˆÍÎYˆ—VÙWNÚYŠ‹œ\
˜ÛY™ˆ‹ˆÙ™™ØN‹‹KŽMKM‹KŽMJK‹œ\
ÏÈœ›Ý[™Žˆ˜˜[‹ËMŽK
KÊ^Ü‹œ\
œ›Ý[™‹ˆÙ™˜ÙMØH‹L‹ËËKŽËÊNÙ›ÜŠ]LÛMŽÛ
ÊÊ^Û][
Œ‹LŠÝ

JNÜ‹œ\
˜˜[‹ˆÙ™™YÌÈ‹

J™M
ÍŽJ•ÊKY
™Í
KYJ
J™KKJ___Y[ÙH]J‹›Ë‹KËÌKKJNÜ™]\›ˆ‹™š[š\Ú
ŒJK™Ù[ÛY]ž_Y[˜Ý[ÛˆÊ‹J^Û][™]ÈZKÏ[‹\OOOHœØZÝ\˜H‹O[‹˜ÛÛ[‹™ž_‹˜š[ÛYOOOHœ˜Z\šYHŸÈ˜ØXÝ\È‹™\Ù\‹œšYÙH‹›ÛØ[›È—Kš[˜ÛY\Ê‹\JKÏZOÈˆÍÎ˜ÙHŽœÈˆØYYÌŽ›‹\OOOH˜Üž\Ý[ÈˆÍÎMM˜NHŽˆˆÍŽMH‹OZOÈˆÙŒÙ™™™ˆŽœÈˆÙ™™ŽˆŽ›‹\OOOH˜Üž\Ý[ÈˆÎNYY™ˆŽˆˆØÎYYˆŽÙ›ÜŠ]ÏLØÏÌØÊÊÊ^Û]YJ
J‹LËYJ
J‹LËKŒÌŠÙJ
J‹ŽÝšJÛKŒMËKKÛ
ËŒŒKKŒÌ‹
ËŒKÛ
Ë‹
ËŒKÉMÜÎ˜J_ZYŠ\‰‰ˆZJ^Û]Ï[ÏÈˆÙ™ÍØYHŽ–ÈˆÙ™˜ÙLÍ‹ˆÙ™™˜™YH‹ˆÙYY‹ˆØŽNL™™ˆ‹ˆÙ™XXÌÍH—VÛ‹œÝ[WNÙ›ÜŠ]LÛÎÛ
ÊÊ^Û][
‹‹LKŒÌ‹YJ
J‹UYJ
NÙ›ÜŠ]OLÝONÝJÊÊ^Û]]J’ÚKÍNÝšJÚ—KÚ
Ù

J‹
ËŒÍKŠÕYJ
J‹KÚ
Ù

ÌJJ‹K
ËŒŒ‹ŠÕYJ
ÌJJ‹WKOOLÈˆÙ™™˜™LHŽ˜Ê_]šJÚKŒL‹
ËŒL‹—KÚ
ËŒMË
ËŒL‹ŠËŒKÚ
ËŒÍËŠËŒMKˆÙ™™ÍHŠ__Y›ÜŠ]ÏLØÏNØÊÊÊ^Û]YJ
J‹LËYJ
J‹LËYJ
J’ÚKKŒLÊÙJ
J‹ŒÌŽÚYŠÏŸŸJ]œ\
˜˜[‹OÈˆÙÙŒY™ˆŽœØÉLÈˆØXMŒÍÈŽˆˆÙX˜YŽHŽ˜ÏÈˆÍÍÌÍÈŽˆˆØXŽH‹Œ‹Š‹ŒKŠ‹ŽK
NÙ[Ù^Û]OY

J™‹UYJ
J™‹Ï[ÏÈˆÙ™˜YXÍHŽ›‹Ù]ÈˆÎNX™MˆŽˆˆÙNXMÈŽÝšJÛ]KŒ‹\KÛ
Ü
‹KŒL‹]J‹WKÛ
ÝKŒ‹
ÜKÊKšJÛ]KŒ‹\KÛ\
‹KŒË
ÝJ‹WKÛ
ÝKŒ‹
ÜKÊ__\™]\›ˆ™š[š\Ú
ŒJK™Ù[ÛY]ž_Y[˜Ý[ÛˆSÊ‹J^Û][™]ÈZNÜ™]\›ˆ]J›Ë‹JK™š[š\Ú
ŒJK™Ù[ÛY]ž_Y[˜Ý[ÛˆÍÊ‹KÊ^Û]O[ÏOOLËZOÍŒMÏ\	‰šOÖ×N›[O\ÏÓX]™›ÛÜŠ˜[™
MJÙJÌLÌJÝ
ÎLNJÛ‹šY
ŽMJJ
JŒÊNŒÏ\˜[™
ÌLŒJ›‹šY
ÓX]š[][
NMŒLËJJÍÌMÍÊ
ÌŒŠKV×KV×KVÈ[™˜H‹›Y\ØH‹œØ]˜[›˜H—Kš[˜ÛY\Ê‹˜š[ÛYJ_È˜ØXÝ\È‹™\Ù\‹›ÛØ[›È‹œšYÙH‹˜ÛÜ˜[‹˜Üž\Ý[—Kš[˜ÛY\Ê‹\JKZOÙ‹\OOOHœÛ›ÝÈÌÌÎŒLMN™ÍÎ›‹\OOOH™›Ü™\ÝÌÌŒMŽÙ›ÜŠ]OLÓOŽÓJÊÊ^Û]ÏJJØÊ
JJœ‹ÏJ
ØÊ
JJœ‹KJØÊ
J‹Ž‹ÏXÊ
J’ÚKUYJÊ‹ŒMJÛ‹šY
J™
Ê‹ŒLŠJËJ•YJÊ‹ŒÊÔÊ‹ŒŒÊNÚYŠKLßÛØ\Ý\Ý[˜ÙJ‹ËÊO
OÍŽ›‹˜š[ÛYOOOH›X\œÚËMN
_I‰–ÈÝÛˆ‹™\Ù\‹œØZÝ\˜H‹˜Ø[˜[—Kš[˜ÛY\Ê‹\JI‰Ý
ÊOŒ‰‰Ý
ÊOMÌI‰Ý
ÊON_›ØY\Ý[˜ÙJ‹ËÊO
OÍKNŒMJ_‹™\ÝšXÝËœÛÛYJOžÛ]TË^‹žÏWË^‹žŽÚYŠ‹šÚ[™OOH™›ÜŠ\™]\›ˆÝ
ŠOMI‰Ý
ÊOM_‹›˜[YOOOH“\šÈ]X^H‰‰Ý
ŠOI‰šÏNMI‰šÏNMÚYŠ‹šÚ[™OOH™›Ü™\ÜË\ÜŠ\™]\›ˆÝ
ŠOŽÉ‰Ý
ÊOÍŽÚYŠ‹šÚ[™OOHœÝYÙHŠ\™]\›ˆÝ
ŠOMI‰Ý
ÊOMNÚYŠ‹šÚ[™OOH˜Ø\ÝHŠ\™]\›ˆÝ
ŠOÍ‰‰Ý
ÊOLŒŽÚYŠ‹šÚ[™OOHØ\™Š\™]\›ˆÝ
Šž‹™‹ZÊž‹™
O	‰Ý
Šž‹™
ÚÊž‹™ŠO‹™[™ÌŠÌŒÎÚYŠZI‰ž‹šÚ[™OOH˜Ù[\ˆ‰‰–ÈÝÛˆ‹™\Ù\‹œØZÝ\˜H‹˜Ø[˜[—Kš[˜ÛY\Ê‹\JI‰Ý
ÊONÉ‰Ý
ÊONJ\™]\›ˆLÚYŠ‹šÚ[™OOH˜Ø\][Š\™]\›ˆÝ
ŠOŒL‰‰Ý
ÊOŒLŸÝ
ŠO‰‰šÏŒ	‰šÏÌŒÚYŠ‹šÚ[™OOHÝÛˆŸ‹šÚ[™OOHœÜŠ^Û]O^‹šÚ[™OOHÝÛˆÌMŒLŒŽÚYŠÝ
ŠOI‰Ý
ÊOÌÝ
ÊOI‰Ý
ŠOÌ
\™]\›ˆL\™]\›–ÈœÜ‹›X[›Üˆ‹™˜\›H—Kš[˜ÛY\Ê‹šÚ[™
OÐÝ
ŠOM	‰Ý
ÊOLŽšOÞ‹šÚ[™OOHÝÛˆ‰‰Ý
ŠOŽI‰Ý
ÊOŽN”Š”ŠÚÊšÏ
‹šÚ[™OOHÝÛˆÌLŒLŒ
JŠŒŸÝ
ŠOÍ	‰šÏŒ	‰šÏŒL_JJXÛÛ[YNÛ][ÏOOLÕÍÊ‹ËËÛØ\Ý\Ý[˜ÙJ‹ËÊJNœšJ‹ËËÊNÞšKœÜÚ][Û‹œÙ]
ËÊKšKœ›Ý][Û‹œÙ]
Ë
NÛ]O^
ŠOËŽLNŒKŒŠËŠ‘
NÞšKœØØ[KœÙ]
KJŠOÌNŒKŒJËŒJ•YJÊJKJNÛ]RÜÊ‹ËÊNÚYŠœ\Ú
‹™\šË‹›XYÚXË‹œ^JKšKœØØ[KžJLJËŒÌŠ‹›XYÚXÊËŒŽJ‹™\šËšK\]SX]š^

KÊ^Û]^šK›X]š^™[[Y[ÎÞ–ÌWO^–ÌJœÖÌJÞ–Ì—JœÖÌWK–ÎWO^–ÎJœÖÌJÞ–ÌLJœÖÌW_[œ\Ú
‹‹žšK›X]š^™[[Y[Ê_ZYŠ[›[™Ý
\™]\›ˆ[Û]ORÜÊ‹
JËJJœ‹

ËJJœŠKHZI‰œ˜[™
X]š[][
KNÌMŽJJÓX]š[][
ŽNMÊJÛ‹šY
ÎLNJÎMŒLJJ
OKœÝÙ\Š‹ÎÏ]Kœ^O‹È˜Ø[™HŽK™\šÏ‹ŒÎOÈÜ›ˆŽˆ™Ù[H‹O\	‰–[JŠKO\	‰šÊŠK\_VÈ™›Ü™\Ý‹ÝÛˆ‹œØZÝ\˜H‹œÚÞH‹œØ]˜[›˜H‹›X\œÚ‹˜ÛÝYÛÛÙ—Kš[˜ÛY\Ê‹˜š[ÛYJOÌ“X]˜XœÊJÊÝ
ŒLJÛ‹šY
ILËÏ\ÏÛ‹˜š[ÛYJÈŽˆŠÛ‹œÝ[JÈŽ[™\ˆŠØJÈŽˆŠÛJÈŽˆŠÐNœÙÊÛÊÊOÈšXÙHŽOÈ™žHŽˆˆŠN›‹˜š[ÛYJÈŽˆŠÛ‹œÝ[JÈŽˆŠÛÊÈŽˆŠÝŠÊOÈšXÙHŽOÈ™žHŽˆˆŠNÚYŠ	‰ˆ[LKš\ÊÊJ^Û]O[ÏOOL‹Ï\	‰›I‰™ÈOOHÜ›ˆÑÜŠœ[™H‹ŒKKÜÚ^™N‹Ž‹Û›ÝÎˆL[ˆˆØÎYÙŸJNœÙÏOOHÜ›ˆÑÜŠ˜˜\™H‹LKKÜÚ^™N‹ŽM_JN™ÏOOH˜Ø[™HÑÜŠ˜›ÜÜÛÛH‹ÍËKÜÚ^™NŒKŒ_JNOÑÜŠœÜ™XY‹LËKÜÚ^™N‹Ž[–ËKM‹ŒÍ—KYNˆL›]‹ŸJN‘ÜŠ˜\Ú‹LËKÜÚ^™N‹ŽMK[žËYNˆLJNšOÕÊ‹JN“SÊ‹˜š[ÛYK‹œÝ[KKJNÔÉ‰›LKœÙ]
ËÊ_[LKš\ÊÊ_LKœÙ]
ËÑSÊËÏOOLŠNšOÑÊ‹˜[™
MÌJJNÓÊ‹˜š[ÛYK‹œÝ[K˜[™
MNJÛ‹œÝ[JKÏOOL‹ŠJNÛ][LK™Ù]
ÊKO[™]ÈšJ‹‹\Ù\‘]KœÛÛY[Ö˜‹\Ù\‘]KœÝÏÙÌN˜‹˜]šX]\Ë]ÔÍÊŒJNŒK›[™ÝÌMŠNÜ™]\›ˆKš[œÝ[˜ÙSX]š^˜\œ˜^KœÙ]

KKš[œÝ[˜ÙPÛÛÜ[™]ÈÜŠ™]È›Ø]Ì\œ˜^J
KÊKK˜Ø\ÝÚYÝÏ[ÏOOL‹Kœ™XÙZ]™TÚYÝÏ[ÏL‹_Y[˜Ý[ÛˆÓÊŠ^Û]OV×K[™]ÈZKÏ\˜[™
ŒNLJÛ‹šY
ÎLNJKOVÈœÛ›ÝÈ‹˜Üž\Ý[‹œ[™H—Kš[˜ÛY\Ê‹\JKÜ‹ËWOZOÖÈˆÍMŽ‹ˆÍ˜NY˜™H‹ˆÙ™™™ˆ—N›‹\OOOH™\Ù\Ÿ‹\OOOH˜ØXÝ\ÈÖÈˆÎNMLÍÈ‹ˆÙ˜ŒÙ‹ˆÙ™˜™MŒH—N›‹\OOOH›ÛØ[›ÈŸ‹\OOOHœšYÙHÖÈˆÍ˜H‹ˆÎMÌÎMÈ‹ˆÙYÍˆ—N›‹\OOOHœÜÜ™HÖÈˆÌÍŒ˜ÍMˆ‹ˆÍØMÍÍ‹ˆÙ˜NN—N›‹\OOOHœØZÝ\˜HÖÈˆÌÙM‹ˆÍNNN‹ˆÙ™˜Ø™È—N–ÈˆÌXH‹ˆÍÎMÍ‹ˆÎXÌMÈ—KÏ[‹œ™[YYOOH›YÛÛÛˆÍN›‹œ™[YYOOHšØ\œÝÌŒÎŒMÙ›ÜŠ]LÚÎÚ
ÊÊ^Û]Z
Œ‹
Û‹šY
‹ŒÍËKŒŒJÛÊ
J‹ŒKOY

J›‹Ê™‹UYJ
J›‹š
™ŽÚ
OKTŠLK‹Ê‹ŒŒÊKKTŠÍ‹š
‹ŒÌJJNÛ]ÏXÛØ\Ý\Ý[˜ÙJ‹K
NÚYŠÏÌ‹œÚ]\ËœÛÛYJOÜŠKQžQžŠOL
_›ØY\Ý[˜ÙJ‹K
OÍŒ
XÛÛ[YNÛ]OTŠÊ‹ŽMK
ÌNJÛÊ
JMŽLŠJŠ‹œ™[YYOOH™[™\ÈËŒJJKO[‹\OOOH›ÛØ[›È‰‰š	LÏOOLÈ˜Ø[\˜HŽ–ÈX›H‹˜˜Y[™È‹™[™\È—Kš[˜ÛY\Ê‹œ™[YYŠOÈ›Y\ØHŽ–ÈšØ\œÝ‹›[Y\ÝÛ™H‹œ˜]š[™H—Kš[˜ÛY\Ê‹œ™[YYŠOÈÝÙ\ˆŽ–È™ÛXÚY\ˆ‹˜[[™H‹˜ÛÜ™[\˜H—Kš[˜ÛY\Ê‹œ™[YYŠOÈšÜ›ˆŽ–È™ÛYH‹œÜ[™H‹šÜ›ˆ‹™ÛYH‹ÝÙ\ˆ—VÊ
Û‹šY
IMWKZ_‹˜š[ÛYOOOH[™˜HŸOOOHšÜ›ˆ‰‰›OÌ	‰›‹œ™[YYOOH˜ÛÜ™[\˜H‹ÏTŠ›ØY\Ý[˜ÙJ‹K
J‹ÍÊ‹Ì‹‹‹›‹œÚ]\Ë›X\
OŠÜŠKQžQžŠKJšÚ[™OOH˜Ø\][ÌÍNŒMJJJ‹ÌŠKJžØØ[\˜N‹ŒËY\ØN‹L‹ÝÙ\Ž‹ŒÌ‹Ü›Ž‹NKÜ[™N‹Œ‹ÛYN‹MßVÐWJK[Ê
J’ÚKO[Ê
J‹KŒŒ‹O[Ê
J’ÚKÏ\šJ‹K
JÛJ‹ŽKÏ^ØØ[\˜N–ÌKŽKNŒÎŒŒ‹ŒMËŒL‹KY\ØN–ÌKŽKKŒKNKLËŒËKÝÙ\Ž–ÌKÍ‹LËŒÎKŒKKÜ›Ž–ÌKÎL‹ŒÍ‹ŒŒ‹ŒMŒËKÜ[™N–ÌKÍËNKKŒÌKŒMËKÛYN–ÌKŽLËŽËMKŒ_VÐWKV×KÏLNÙKœ\Ú
ÝKÊŠOOOHœÜ[™HËŒÍŽ‹Ž
JÌ—JNÙ›ÜŠ]LÑË›[™ÝÑ
ÊÊ^Û]V×KVÌŒMKŒÍ‹M‹ÍKŽKŽMËWVÑNÙ›ÜŠ]OLÑOÎÑJÊÊ^Û]QJ’ÚKÐËKŒM
•YJJŠØŠÕ
JËŒMJ™

‹LŠ•
JËŒLJ•YJÊŠØŠKWÖÑJŠŽM
ÞŠËŒJ›Ê
JKÏ]ÊŠŠ™
ŠJÕ
žJKO]Ê”Š•YJŠJŠOOOHœÜ[™HËN‹ŽÊK]JÚÊ™
JKRJ•YJJK\
ÒJ™
JJÚÊ•YJJKTË[JŠKU
J‹ŽLÎÑÑÉ‰ŠŠÏ[JŠ
Ê
KKJJ‹ŒÌŠËŒJžŠËŒÎ
•YJ
ŠØŠJJN“SX]›Z[Š‹šJ‹ŠJKLÌ‹OOOH˜Ø[\˜H‰‰‘I‰Š‹O[JŠOOMËŒMÎ‹ŒŠJKœ\Ú
Ó‹—J_ZYŠOOLJY›ÜŠ]ÑK—[Ùˆ
YKœ\Ú
ÝJËŽJŠK]JK
ËŽJŠ‹\
KÊ‹ŒJÌ—JNÞœ\Ú

_Y›ÜŠ]LNÑ›[™ÝÑ
ÊÊY›ÜŠ]LÔÎÔ
ÊÊ^Û]J
ÌJIPËO^ÑLWVÔK^ÑLWVÕK^ÑVÕK^ÑVÔKÏQÍËOKJËJ™
J”
ØŠKY›ÊŠK˜ÛÛ™J
K›\œ
›ÊÊKŒ
ËŠšÊËŒJ’JNÐOOOH›Y\ØH‰‰“›][\TØØ[\Š	LËŽMÎ‹ÌJKÓ›\œ
›ÊˆÙŒYŽY™ˆŠKÝ

ËKLÊËŒŒÊ™
Ê”
ØŠJJŒËŽ
JNOOOH˜Ø[\˜H‰‰‘OÓ›\œ
›ÊˆÙ™ŒŒHŠKOOMÏËŽM‹ŒÍJNHOOHšÜ›ˆ‰‰HOOHœÜ[™H‰‰“›\œ
›ÊJKÝ

ËKÌŠJŒËŽJJ‹Ž
KšJK‹‹
KÉ‰šJ‹‹‹
__ZYŠ]œ›[™Ý
\™]\›ˆ[Û]]™š[š\Ú
[JNÜ™]\›ˆ\Ù\‘]K˜›ØÚÜÏYK˜Ø\ÝÚYÝÏHLKY[˜Ý[ÛˆÊ‹KËJ^Û]Ü‹ËWOZK˜[Y[ÖÈˆÌÌŒÌÍH‹ˆÍNH‹ˆÎLÍÌˆ—N–ÚK˜ÛÛÖÈˆØM˜Œ˜Î‹ˆØÎY™H‹ˆÍÍ™ŽÈ—N–ÈˆØ™NLYˆ‹ˆØÌÎM‹ˆØYMˆ—KÈˆÙLØMŽ‹ˆÙY˜Îˆ‹ˆØÎØÈ—KK˜Ý[\™OOOH›ÙÖÈˆÍÌÍÍˆ‹ˆÎNNH‹ˆÍŒÙˆ—N–ÈˆØX˜MÎY‹ˆÙÙXÌˆ‹ˆÍÎÌŽH—KÈˆØYÌÍH‹ˆØÙŽLMˆ‹ˆÍŽLÙŒÌ—WVÚKœ]š[™×KÏZKœ]š[™ÏOOLËXÏÍLŽŒ‹LLÌÛXÏÌŽšKœ]š[™ÏOOLÌN‹LL‹ÙÙ›ÜŠ]OLÝOŽÝJÊÊ^Û]JËJOOžÛ]OYJÊOÙÎ›JK]
ÊOÛN™ÊNÜ™]\›–ÐKÊKŠJËŒLK—_NÙ›ÜŠ]ÏK[ÌŽÙÏÌŽÙÊÊÊ^Û]OYÊšÚYŠJI‰Ý
JÚÌŠOJJY›ÜŠ]OLÐOÐJÊÊ^Û]PJ™‹M‹ÏYŒ‰‰ŠOOOLOOOYLJOØNŠJÙÊILÏÜŽœË[JÚJÏËŒMN‹Œ
KO\
KŠKO\
‹ŠKÏ\
‹ŠÙ‹KŒ
KÏ\
KŠÙ‹KŒ
NÛ‹šJKKËÊK‹šJËËKÊ____Y[˜Ý[ÛˆÊ‹KÊ^Û]O[™]ÈZK\˜[™
‹šY
ÎLNJÝ
ŒÍLMÊÍŽLÌJKÏJË
OOœšJ‹Ë
NÚYŠK˜›ØÚÜÏV×KKšÚ[™OOH˜Ù[\ˆŠ^Û]Ï[‹šYÌ‹L[‹šYÌ‹MÍ\ÊË
NÚYŠ‹˜[Y[Þ
K‹Ë
NÓÊK‹Ë‹Ê_ÓÊK‹ËŠK‹˜Ý[\™I‰›‹œÚ]\Ë›[™ÝOOLI‰˜ÛØ\Ý\Ý[˜ÙJ‹ŒÌŠOŒ	‰Š\ŠK‹ŒÊŒÌŠKÌ‹Ž‹ÊKK˜›ØÚÜËœ\Ú
ÍŒÌ‹LJJKÈÝÛˆ‹˜Ø[˜[‹™\Ù\‹œØZÝ\˜H—Kš[˜ÛY\Ê‹\JJ^Û][‹\OOOHœØZÝ\˜HÌŽŒÎÙ›ÜŠ]ˆÙ–ËLKWJY›ÜŠ]OLÝOÝJÊÊ^Û]YŠŠÊÊ‹\OOOH˜Ø[˜[ÌŒ
JKÏJKLJJŒLNNØÛØ\Ý\Ý[˜ÙJ‹ÊOLÍ
›JK‹ËË˜[™
ÌŒNLJÛ‹šY
ŒMÎJÝJŽLJÙŠKÊKÉ‰’ÊKËËŠJ__ZYŠ‹\OOOHœØZÝ\˜H‰‰›ÊY›ÜŠ]LÙŽÙ
ÊÊ^Û]LÍËLÍŠ™Ù›ÜŠ]OKLLÝOLÝJÊÊ^Û]]JŒ‹ÏZ
ÌŒŠËŒÌŠœ
œÚYŠK˜˜\ŠˆÍŒŒÎM‹ÜË—KÜ
Ì‹
ÌŒŠËŒÌŠŠ
ÌŠJŠŒ‹—KŒÊKILOOL
^ÚKœ\
œ›Ý[™‹IMÈˆÙÌÎLŽHŽˆˆÙ™ŽYÌ‹ËLKŒË‹ŽKŒMËŽ
NÙ›ÜŠ]HÙ–ËLKWJZKœ\
˜Þ[[™\ˆ‹ˆÍÌŒŽLÍ‹ËLKŒÊÛK‹KŒÌËJNÚKœ\
˜ÛÛ™H‹ˆÙ™˜ÎMŒ‹ËL‹Ž‹‹ŒMËŽMŒMÊ____Y[ÙHYŠÈœÜ‹˜Ø\][‹›X[›Üˆ‹™˜\›H—Kš[˜ÛY\ÊKšÚ[™
JRPÊK‹KË‹Ë›KÊNÙ[ÙHYŠKšÚ[™OOHØ\™Š\Ñ
K‹KËÊNÙ[ÙHYŠKšÚ[™OOH˜Ø\ÝHŠRÊK‹KËÊNÙ[ÙHYŠKšÚ[™OOHœÝYÙHŠSÐÊK‹KËÊNÙ[ÙHYŠKšÚ[™OOH™›Ü™\ÜË\ÜŠ^ÚK˜Ü˜YÜÏ[™]ÈZKQ
KKËËK˜Ü˜YÜÊNÛ]ÏHˆÍÌŒMMÈ‹HˆÍLMØˆŽÙ›ÜŠ]LLNÚNNÚ
ÏLŠ^Û]YKžŠÙKœÚYÛŠšÚYŠKœ\
˜›Þ‹ËKž‹ŒM‹MNKŽMJK	NOOMJY›ÜŠ]ˆÙ–ËM‹ŒË‹Œ×JZKœ\
˜Þ[[™\ˆ‹Kž
Ù‹K‹ŒÎ‹ËŒÎ
__Y[ÙHKšÚ[™OOH™›ÜÜPÊK‹KËÊN™KšÚ[™OOHÝÛˆÕ
K‹KËÊ_
›JK‹KžKž‹Ë‹ÊKÉ‰’ÊKKžKž‹ËŠJN˜Q
K‹KžKž‹Ë‹ËKšÚ[™
NÛ]OZK™š[š\Ú
LJNÚYŠK\Ù\‘]K˜›ØÚÜÏZK˜›ØÚÜË	‰œ
KKÊKKšÚ[™OOH™›Ü™\ÜË\ÜŠ^ØK\Ù\‘]K™›Y]V×KK˜Y
K˜Ü˜YÜË™š[š\Ú
[JJNÙ›ÜŠ]ÝN˜ËŽ›XY[™ÎšY™Ú^™N™Ÿ[Ùˆ‘
^Û]OTJZK[‹
NÝKœÜÚ][Û‹œÙ]
Kž
ØËKžŠÙKœÚYÛŠ›
KKœ›Ý][Û‹žOZKœØØ[KœÙ]ØØ[\ŠŠKK˜Y
JKK\Ù\‘]K™›Y]œ\Ú
J__ZYŠKšÚ[™OOHœÜŠ^ØK\Ù\‘]K™›Y]V×NÙ›ÜŠ]ÈÙ–ËLKWJ^Û][™]ÈZNÚYŠQ
‹KÊJXÛÛ[YNÛ][™š[š\Ú
LJNÚ˜Ø\ÝÚYÝÏ[ËK˜Y

KK\Ù\‘]K™›Y]œ\Ú

__ZYŠKœ›ÝÜŠ^Û]ÏZKœ›ÝÜ‹™š[š\Ú
LJNØËœÜÚ][Û‹œÙ]
KžÊKžKžŠJÍŒ‹KžŠÌ
KË˜Ø\ÝÚYÝÏ[ËK˜Y
ÊKK\Ù\‘]Kœ›ÝÜXß\™]\›ˆK˜Ø\ÝÚYÝÏXKœ™XÙZ]™TÚYÝÏ[Ë_Y[˜Ý[Ûˆ“Ê‹K
^Û]Ï[™]ÈZKO\˜[™
X]š[][
KÌŒMÎJJÓX]š[][
LLJJÛ‹šY
ŒÍNLÎJK[‹˜ÛÛÏ[‹\OOOH›ÛØ[›ÈŸ‹\OOOHœšYÙH‹O\ÈˆÍÍNŽHŽœÏÈˆÍŒØHŽ›‹™žOÈˆØ˜ÍÌLˆŽˆˆÍÍMÎNÈŽÙ›ÜŠ]LÛMŽÛ
ÊÊ^Û]JJÚJ
JJŒMJ
ÚJ
JJŒMXÛØ\Ý\Ý[˜ÙJ‹
NÚYŠ_Ž‹œÜ	‰Ý
[‹œÜž
O‰‰Ý
[‹œÜœÚÜ™JOLÌ›ØY\Ý[˜ÙJ‹
OM
XÛÛ[YNÛ]O\šJ‹
KRÜÊ‹
KÏUYJ
‹Œ
Û‹šY
JÙ

‹ŒNJNÚYŠÏ‹Ìß‰‰šJ
OŒÍÊ^Û]OKJÚJ
JŒKŒÍÙ›ÜŠ]OLÐONÐJÊÊ^Û]Z
ÕYJJŒ‹
JJ›KÏY
Ù
JŒ‹
JJ›K\šJ‹‹ÊKOJ‹ŒKKŒÎJJJ›NÛËœ\
˜˜[‹ILÈˆÎÎMÍˆŽ˜K‹‹KŒM‹ËKN
žKÍ
žKJK‰‰›Ëœ\
˜˜[‹ˆÙMY˜Y™ˆ‹‹ŠËŒNJžKËJ‹ŽMKŠžKÌŠžKJ__Y[ÙHYŠŒÉ‰ˆ\‰‰ˆ\Ê^ÚYŠ‰‰šJ
OŒMI‰–Èœ[H‹˜ÛÜ˜[—Kš[˜ÛY\Ê‹˜š[ÛYJJZYŠ
^ÊËœÝÏÏÏV×JKœ\Ú
È˜ÛØÛÛ]‹KM‹ÊJNÙ›ÜŠ]OLÐOLÐJÊÊZJ
_Y[ÙHSÊËKÌ‹JNÜ	‰ŠËœÝÏÏÏV×JKœ\Ú
Û‹Ù]Èœ\ÚŽˆ™[™H‹KŽŠÙÊ‹ŒK
ÙJNÛ]O[‹Ù]ÈˆÍŽMLHŽ›‹™žOÈˆØÎNMÙŽˆˆÎNXXMŽÙ›ÜŠ]OLÐOŒŽÐJÊÊ^Û]PJŒ‹ÏZ
Ì‹Ž
•YJŠJšJ
KY
Ì‹Ž
™
ŠJšJ
KO]JÌJÚJ
JŒ‹ŒŽÜËšJÝËKŒ‹KKL‹—KÝÊËŒŒKKKKŠËŒMWKÝÊÌŠ•YJŠKKŠÙ
ŠWKIMÛNˆˆÙXYˆŠ_ZYŠ›XYÚXÏ‹ŒÎ
Y›ÜŠ]OLÐOÎÐJÊÊ[Ëœ\
˜˜[‹™ÛÝË
ÕYJJŒÊJŒ‹JÌ‹ŒM‹
Ù
JŒÊJŒ‹‹Š_Y[ÙHYŠŒL	‰ˆ\‰‰šJ
OŒMŠ[Ë˜˜\ŠˆÎXMÍML‹ÚLËJËŒLWKÚ
ÌËJËŒNK
ÌWKÊKË˜˜\ŠˆØ˜ŽMH‹ÚJËŒŒKKÚLKJËM
Ì—KŒJNÙ[ÙHYŠ‰‰ˆ\Š^Û]OZJ
OOÈˆÙ™ŽMNŽˆˆÙ™™™ŽÙ›ÜŠ]OLÐONÐJÊÊ^Û]PJ’ÚKÍNÛËšJÚKŒNJ™
ŠKJËŒK
ËŒNJ•YJŠWKÚ
ËŒNJ™
ŠKJËŒL‹KŒNJ•YJŠWKÚ
ÕYJŠJ‹ŽKJËŒLK
Ù
ŠJ‹ŽWKJ_[Ëœ\
˜˜[‹KJËŒKŒÌËŒNŒÌÊ__ZYŠ[Ëœ›[™Ý	‰ˆ[ËœÝÊ\™]\›ˆ[Û]Ï[Ë™š[š\Ú
LJNÜ™]\›ˆ	‰œ
ËËLJKË˜Ø\ÝÚYÝÏHLKßY[˜Ý[ÛˆÓÊ‹J^Û][™]ÈX\ÏKLYM‹OLÙ[˜Ý[ÛˆŠJ^ØI‰Š‹œ™[[Ý™JJKKš\Ò[œÝ[˜ÙYY\ÚØK™\ÜÜÙJ
N˜K˜]™\œÙJÏOžØËš\ÓY\Ú	‰ŠË›X]\šX[\Ù\‘]Kœ›Ý]\É‰ŠË›X]\šX[\Ù\‘]Kœ›Ý]\Ë™\ÜÜÙJ
KË›X]\šX[™\ÜÜÙJ
JKËš\Ò[œÝ[˜ÙYY\ÚØË™\ÜÜÙJ
N˜Ë™Ù[ÛY]žK™\ÜÜÙJ
J_JJ_Y[˜Ý[ÛˆÊKËHLJ^ÚYŠJ[	‰ÜŠËXKKXÊOŒ
J^ÛÏXKOXÎÙ›ÜŠ]ÙˆÛÜ›Ê^Û]OY[˜Ý[ÛŠKÊ^ÚYŠYËš\ÊJJ^Û]ÏTÊ
NÙËœÙ]
KÊKÉ‰ŠËœÜÚ][Û‹œÙ]
žžJK‹˜Y
ÊJ_\™]\›ˆK˜Y
JKË™Ù]
J_KÏY[˜Ý[ÛŠKËÊ^Û]SX]™›ÛÜŠ
TÊKÓJKÏSX]™›ÛÜŠ

ÔÊKÓJKSX]™›ÛÜŠ
‹TÊKÓJKSX]™›ÛÜŠ
ŠÔÊKÓJNÙ›ÜŠ]^ÕPÎÕ
ÊÊY›ÜŠ]OQÑOTÑJÊÊ^Û]J
ËJJ“KJJËJJ“K]ÜŠ‹Y‹YŠNÔ”ßÝ
ŠOŒKŒJšÊÓ_Ý
ŠOŒKŒJšš
Ó_ÊKŠ__KXKZžXËZžKO]™Ù]

NÚYŠÝ

OŒKŒJšÊÌŽLÝ
ŠOŒKŒJšš
ÌŽL
^ÚYŠJ^Ù›ÜŠ]HÙˆKœ\Ë˜[Y\Ê
J\ŠJNÝ™[]J
_XÛÛ[Y_\[”›ØYÊ
NÛ]]_Ü\Î›™]ÈX\›ØÚÜÎ–×_KÏ\œ\ËO[™]ÈÙ]Üœ›ÝÜœÏV×K™›Y]V×K˜›ØÚÜÏV×K›™X\V×K™Ü›Ý™\ÏV×KœÙ]

NÛ]PJœ‹

OO—ÓÊ
JNÚYŠŠY›ÜŠ]HÙˆ‹\Ù\‘]K˜›ØÚÜÊPÝ
SVÌJOLL	‰Ý
‹SVÌWJOLL	‰œ˜›ØÚÜËœ\Ú
JNÙ›ÜŠ]OLÓO™\ÝšXÝË›[™ÝÓJÊÊ^Û]ÏZ™\ÝšXÝÖÓWKÏ]ÜŠTËž‹TËžŠNÚYŠÏŠËšÚ[™OOHØ\™ÌLÌŒŒŒÌ
JXÛÛ[YNÛ]WÏ
ËšÚ[™OOH˜Ø\][ÍLNŒÎL
KÏPJœÈŠÓJÈŽˆŠÞ
Ê™ŠÊOÓŠ
NˆˆŠK

OO”ÊËK
JNÞ	‰Š˜›ØÚÜËœ\Ú
‹‹Ë\Ù\‘]K˜›ØÚÜÊK›™X\‹œ\Ú
ÊJKË\Ù\‘]K™›Y]	‰œ™›Y]œ\Ú
‹‹Ë\Ù\‘]K™›Y]
KË\Ù\‘]Kœ›ÝÜ‰‰œœ›ÝÜœËœ\Ú
Ë\Ù\‘]Kœ›ÝÜŠ_]ÊÛKŒŒ
KËÊOOžÛ]WÏNÐJ™ÈŠÓJÈŽˆŠÔÊÈŽˆŠÞ

OOœÊKË
J_JNÛ]YK›[ÙOOOH›]H‹OYK›[ÙOOOH[˜HŽÝÊMÍLžOÌLÌŽÌ
KËÊOOžÛ]WÏ
ÌLNžOÌŒNŒMŒ
OÌŽŒÏPJŠÓJÈŽˆŠÔÊÈŽˆŠÞ

OO‘ÍÊKË
JNÐÉ‰—ÏMI‰œ™Ü›Ý™\Ëœ\Ú
Ê_JKÝ
ÛØ\Ý\Ý[˜ÙJŠJOLL	‰ÊMÌÍK
KÊOOJ˜™XXÚŠÓJÈŽˆŠÔË

OO“ÊKÊJJKÊÍÍžOÌMŽŒLLË
KÊOOJ™ˆŠÓJÈŽˆŠÔË

OO‘ÍÊKËÊJJNÙ›ÜŠ]ÓK×[ÙˆÊ[Kš\ÊJ_
ŠÊKË™[]JJJ___\™]\›žÛ™X\˜žNÝ™X[Nœß_]˜\ˆÏX˜\žZ[™È™XÌÈÛÜ›Â›ÚYXZ[Š
^ÝÛÜ›J[Ù[X]š^
™XÍ
ÜÚ][Û‹KŠJKž^ŽÙÛÔÜÚ][Û\›Ú™XÝ[Û“X]š^
›[Ù[šY]ÓX]š^
™XÍ
ÜÚ][Û‹KŠNßXÙ[˜Ý[Ûˆ“ÊŠ^Û]OQ•
ŠK[™]ÈÙKÏ[™]È\ËO[™]È\ÎÛËœ\
œ›Ý[™‹ˆÍØLH‹ËËKŒÊKËœ\
œ›Ý[™‹ˆÙŽNH‹K‹‹ŽËŽ
NÙ›ÜŠ]ˆÙ–ËLKWJY›ÜŠ]ÈÙ–ËLKWJ[Ëœ\
˜ÛY™ˆ‹ˆÌÌNMÎH‹
‹Ë‹ŒÍJËKŒËKM
NÙ›ÜŠ]LÝÝŠÊÊ[Ëœ\
˜˜[‹ˆÍØLH‹ŠÝŠŒKŽKË]Š‹KËË]Š‹ŒÌ‹Ë]Š‹ŒÌŠKËœ\
˜ÛÛ™H‹ˆÙ™ŽMYˆ‹ŠŒ‹L‹]Š‹ŽKK‹]Š‹ŒM]Š‹ŒKJNÚK˜˜\ŠˆÍØLH‹ÌKËMMKKŠKKœ\
œ›Ý[™‹ˆÍY˜ÎXMˆ‹M‹MKKËÊKKœ\
œ›Ý[™‹ˆÙ™™LØY‹NMËKKÍK‹Ž
NÙ›ÜŠ]ˆÙ–ËLKWJZKœ\
œ›Ý[™‹ˆÌMÌÌÍH‹M‹ËMKËŠŒ‹ÌËŽJKKœ\
˜˜[‹ˆÙ™™˜Y˜H‹M‹ŽMKM‹Œ‹ŠŒËŒKŒŒËŒŠKK˜˜\ŠˆÙ™˜Î˜È‹ËMKMË—KËLËŒÊ—KŒÊNÛ]ZK™š[š\Ú

NÜ‹œÜÚ][Û‹œÙ]
M
K˜Y
Ë™š[š\Ú

KŠK‹˜Y

NÛ]ÏY˜ÛÛ™J
NÝ˜]™\œÙJOžÝ‹š\ÓY\Ú	‰Š‹›X]\šX[\Ê_JNÛ]O\˜[™
JKÏMÌ[™]ÈÙK[™]È™J™]È›Ø]Ì\œ˜^JÊ˜ÊKÊKP\œ˜^K™œ›ÛJÛ[™Ý˜ßK

OO–ØJ
JŽ‹J
JJ
JŽ—JNÛœÙ]]šX]JœÜÚ][Ûˆ‹
NÛ][™]È	Š™]ÈÜŠÜÚ^™N‹ŒÍË˜[œÜ\™[ˆLÜXÚ]N‹Ž\Üš]NˆL_JJNÙ‹›X]\šX[›Û™Y›Ü™PÛÛ\[O]OžÝ‹™\^ÚY\]‹™\^ÚY\‹œ™\XÙJˆÚ[˜ÛYHÙÙ\Y—Ý™\^ˆ‹ÛÔÚ[Ú^™O[Z[ŠÛÔÚ[Ú^™KKŠNÂˆÚ[˜ÛYHÙÙ\Y—Ý™\^˜
K‹™œ˜YÛY[ÚY\]‹™œ˜YÛY[ÚY\‹œ™\XÙJˆÚ[˜ÛYHÛÛÜ—Ùœ˜YÛY[ˆ‹ˆÚ[˜ÛYHÛÛÜ—Ùœ˜YÛY[‚ˆ™XÌˆÜÝYÛÔÚ[ÛÛÜ™KNÂˆ›Ø]\Ý[[™Ý
™XÌŠÜÝž\ÜÝžJ‹ÜÝžJŒKŒŠJNÂˆY™\ÙPÛÛÜ‹˜JLK‹\Û[ÛÝÝ\
ŒŒKK\Ý
NÂˆ
_K‹™œ\Ý[PÝ[YHLK‹˜Y
ŠNÛ]O^ÜÛ›ÝÎŒMÍÍÌŒMKÜž\Ý[ŒLLNÎKØZÝ\˜NŒMÍNŒŒK›ÛØ[›ÎŒMÍÍKÜÜ™NŒMÍÌŒŒÌ‹›Ü™\ÝŒMÍÍŒÍKÛÜ˜[ŒLMÎMÎKÚÞNŒMÍÍNÌ_KJ‹ÊOO‹]Ê“X]™›ÛÜŠ‹ÝÊK]Ê‹KÏKNNNNKOLOHLNÜ™]\›ˆØš™XÝ˜\ÜÚYÛŠ
‹Ë‹KKËÊOOžÛ]TËœÝÙ\Š—ÎÜË˜ÛÛÜ‹œÙ]‘ÐŠKKJK›\œ
ËœÝÛ™KÌÊž
KË™[Z\ÜÚ]™K˜ÛÜJË™ÛÝÊK›][\TØØ[\ŠŒMÊž
NÛ]Ï]ÏË\NÚYŠš\ÚX›OVÈœ[™H‹™›Ü™\Ý‹œÜÜ™H‹˜ØXÝ\È—Kš[˜ÛY\ÊÊKš\ÚX›J^Û]Ï]Š‹ŒŒKOLŒŠÍ
™
ÊKLLÊÍ
•YJÊNÝœÜÚ][Û‹œÙ]
Ëž
ÒKšJËK
KËžJÓ
Kœ›Ý][Û‹žOKŒŽ
ËŒMJ•YJÊK‹œ›Ý][Û‹žKŒ
ËŒÍŠ•YJŠ‹Ž
K‹œ›Ý][Û‹žKŒMÊ™
Ê_]ÜŠ‹YËK[JOŒÌÌ	‰ŠÏX‹OSKOH]ÊNÛ]]Š‹ŒNKYÊÕYJ
JŽ[KJOÌMŽŒÍ
KY

JM‹OZ\Û[™]

KLKUÝ

ÜŠX‹SJKMN
KÍ
KPOÍ
Î
•YJŠ‘
JÐŠŠJÍLŠNžJÍMJÌLÊ•YJ
NÚYŠK™Ü›Ý\œÜÚ][Û‹œÙ]
]
ŠÌMKOÜšJKQKžQKžJJÍÎŒMJK
KK™Ü›Ý\œ›Ý][Û‹œÙ]
ŒJ™
Š‘
K[ËÌ‹QŒJ•YJ
K–VˆŠKK\]J‹
ËJOOžÛ]Z\Û[™]
ËJNÜ™]\›ˆÜšJËSžKSžJJÌÍNJK‹š\ÚX›OHH]VÐ×_‹ŒMKY‹š\ÚX›J\™]\›ŽÙ‹›X]\šX[›ÜXÚ]O]VÐ×OËŽž
‹ŽË‹›X]\šX[œÚ^™OKŒÌÊËŒ
”Ë›XYÚXÊ—Ë‹›X]\šX[˜ÛÛÜ‹œÙ]^
VÐ×_MÍÌL
K›\œ
Ë™ÛÝË
NÛ]VÈœÛ›ÝÈ‹œØZÝ\˜H‹œÚÞH‹˜Üž\Ý[—Kš[˜ÛY\ÊÊNÙ›ÜŠ]ÏLÚÏÎÚÊÊÊ^Û]ÒK—OYÚ×KLKŒŠÞ
ŒËÚœÙ]VŠËŠÜ
KXŠÕYJŠÚÊJ“ŠÝŠŒ‹ŠKJÌM
Ü
^JÝŠŠËLÎŒŠJÞ
•YJŠ‹ŽJÚÊJŒË
KJÜ
‹SJÙ
ŠÚÊJ“‹ŠJ_Z›™YYÕ\]OHLKÙÜ˜^™\ŽJ_]˜\ˆ›OX[šY›Ü›H›Ø]\ÚËšYÚÝÜ›KÝ\Z[‹›ÝË™Z[›ÙÙ˜[ÛÛÛKÜ[[X™\‹›ÞKÚYÝÑ[NÂ[šY›Ü›H™XÌÈ™X[TÚÞKÛÛ\‹[˜NÂ[šY›Ü›H™XÌÈÜš^›Û•[™[š]Â™›Ø]\ÚŒJ™XÌˆ
^Âˆ™XÌÈOYœ˜XÝ
ž^
™XÌÊŒLÌKŒLËŒMÌÊJNÂˆJÏYÝ
KKž^ž
ÌÌËŒÌÊNÂˆ™]\›ˆœ˜XÝ

Kž
ÜKžJJœKžŠNÂŸB™›Ø]œ\Ú
™XÌˆ
^Âˆ™XÌˆOYœ˜XÝ

KOY›ÛÜŠ
NÝO]JJŠË‹L‹ŠJNÂˆ™]\›ˆZ^
Z^
\ÚŒJJK\ÚŒJJÝ™XÌŠK‹ŠJKKž
KZ^
\ÚŒJJÝ™XÌŠ‹KŠJK\ÚŒJJÌKŠKKž
KKžJNÂŸB˜“ÏZ›JØ[šY›Ü›HØ[\\Œ‘Ü˜Z[‹ÛÝY›ÛÂ˜\žZ[™È™XÌÈÛÜ›Â›ÚYXZ[Š
^Âˆ™XÌÈ™[›Ü›X[^™JÛÜ›XØ[Y\˜TÜÚ][ÛŠNÂˆ›Ø][X^
Œ™žJNÂˆ™XÌÈ\ÚÏ\ÛÛ\ŽÂˆ›Ø]Ý[[X^
Ý
™\ÚÊKŠNÂˆ™XÌÈ›YO[Z^
™XÌÊŒLËNKŽM
K™XÌÊŒ‹ŒŠKÛ[ÛÝÝ\
ŒNŽ
JNÂˆ™XÌÈ[šÏ[Z^
™XÌÊŽNŠK™XÌÊŒŒŒM‹LŠKÛ[ÛÝÝ\
ŒËL‹
JNÂˆ™XÌÈÚÞO[Z^
Z^
›YK[šË\ÚÊK™XÌÊŒŽŒŒMŠKšYÚ
NÂˆ™XÌÈÛÛ[Z^
Üš^›Û•[Z^
ÚÞK™[š]™Z[
KÛ[ÛÝÝ\
KŒKŒÎ
JNÂˆËÈœ›ØYÚ[YÚ™[[™HØ\›Y\ˆÝš\™[ÝÈHÛÝYË‚ˆ›Ø]˜XÚ[™Ï[X^
‹Ý
›Ü›X[^™J™žŠÝ™XÌŠŒJJK›Ü›X[^™JÛÛ\‹žŠJJNÂˆ›Ø]™[Y^
M‹ŒŠ˜XœÊ™žKKŒMJJNÂˆ™XÌÈÚ[YÚ[Z^
™XÌÊŽKŒÍËM
K™XÌÊK‹ÌËŒŽJKÝÊ˜XÚ[™Ë‹ŠJNÂˆÛÛ[Z^
ÛÛÚ[YÚ™[
™\ÚÊ‹ŽJŠK‹\ÝÜ›JJNÂˆ™XÌˆÛYO\™ž‹ÊKŠÚ
NÂˆYŠšYÚ‹ŒJ^ÂˆËÈH\Ý[™HšYÈÚ]HÝ\ˆšY[™Z[™HÛÝYXÚË‚ˆ›Ø]O]
‹ŒMŽÂˆ™XÌˆÝ[X]ŠÛÜÊJKÚ[ŠJK\Ú[ŠJKÛÜÊJJJ™ÛYNÂˆ™XÍ\Ý]^\™L‘
Ü˜Z[‹Ý
‹ŽÊNÂˆ›Ø]˜[™\Ýž
ËŒÎ
œÝžKKŒLJËŒLŠŠ\ÝžKJNÂˆ›Ø]™X[OY^
LNŠ˜XœÊ˜[™
JJŠŒN
Ù\ÝžJ‹LÊÙ\ÝžŠ‹ŒŠNÂˆ™XÌˆ]\Ý
ŒMŽŽÂˆ™XÌˆYY›ÛÜŠ]ŠNÂˆ›Ø]Z\ÚŒJY
NÂˆ™XÌˆÝ\Yœ˜XÝ
]ŠKKŒ‹KŠ™XÌŠ\ÚŒJY
Ì‹ŠK\ÚŒJY
ÎŠJNÂˆ›Ø]ÝYÚ\Ý\
ŽNKKŒMŠ›™X[KŠJŠK‹\Û[ÛÝÝ\
ŒŒMMK[™Ý
Ý\ŠJJNÂˆ›Ø]Ü\šÛO\Ý\
ŽNN‹ŠJ™^
LÌKŠŠZ[ŠXœÊÝ\‹ž
KXœÊÝ\‹žJJJÙÝ
Ý\‹Ý\ŠJ‹JJNÂˆ™XÌÈÛÝÏ[Z^
™XÌÊKÎKKŠK™XÌÊK‹ŽKM
K\ÚŒJY
ÌŒŠJNÂˆ™XÌÈšY[YÛÝÊŠÝYÚ
ËŽJœÜ\šÛJJŠŽŠËŒN
œÚ[ŠŠLŠÝ
Œ‹ŠJNÂˆšY[
Ï[™X[J›Z^
™XÌÊŒLËŒ‹LJK™XÌÊKŒM‹ŠK\Ýž
NÂˆ›Ø]›YÚ[[Ù
MËŠJ‹ŽNÂˆ™XÌˆ˜Z[\Ý]™XÌŠŒÍKZ\ÚŒJ™XÌŠ›ÛÜŠÌMËŠKŠJJ‹MKKJNÂˆ˜Z[[X]ŠŽËKKKŽÊJ˜Z[Âˆ›Ø][Û™ÏKŒŽJ™›YÚ]˜Z[žÂˆšY[
Ï]™XÌÊÌKŽL‹KŠJŠK‹\Û[ÛÝÝ\
KK‹›YÚ
JJœÛ[ÛÝÝ\
ŒŒNK›YÚ
J‚ˆÝ\
‹[Û™ÊJ™^
[X^
‹[Û™ÊJŒŒË‹XXœÊ˜Z[žJJLŠNÂˆÛÛ
Ï[šYÚ
ŠK‹]™Z[
JœÛ[ÛÝÝ\
ŒÍKŒK
J™šY[Âˆ›Ø][˜\[[™Ý
™[[˜JNÂˆ™XÌˆ˜XÙOJ™žK[[˜KžJJKŽÂˆ›Ø]X\šXOYÝ
^\™L‘
Ü˜Z[‹˜XÙJK™XÍ
ŒËŒMËŒJJNÂˆ›Ø]YÚÚYO\Û[ÛÝÝ\
Œ‹ŒL‹[™Ý
™[[˜JÝ™XÌÊŒËKŒMŠJJNÂˆ™XÌÈ›ØÚÏ[Z^
™XÌÊŒM‹ŒŒÍÊK™XÌÊŽNKŽMÍKŽŠKYÚÚYJJŠÎ
ËJ›X\šXJNÂˆ›Ø][ÛÛ›YÚ[šYÚ
ŠK‹\ÝÜ›JJŠK‹YÛÛÛJNÂˆÛÛ
Ï]™XÌÊŒÎ‹ŽLJJ™^
LL‹Š›[˜\ŠJ›[ÛÛ›YÚÂˆÛÛ[Z^
ÛÛ›ØÚË[ÛÛ›YÚ
ŠK‹\Û[ÛÝÝ\
ŒM‹ŒNK[˜\ŠJJNÂˆBˆYŠÝ\Z[‹ŒJ^ÂˆËÈ›ÛY[Z[›Ý\ÈšX˜›ÛœÈ[ˆHÛ\ˆÚÞK‚ˆ™XÌˆO\™ž‹ÛX^
ŒLË
ËŒMŠNÂˆ›Ø]Ï]Kž
ËÍJKžNÂˆ›Ø]ZKŒ‹KŒMJœÚ[Š‹ŠÊÝ
‹Œ
KKŒ
œÚ[ŠŽ
Ë]
‹ŒMŠNÂˆ›Ø]ÛÝÏ\Û[ÛÝÝ\
KŒNŒ‹ŠJ™^
MËŠ›X^
ŒŠJJËŒÌŠœÛ[ÛÝÝ\
ŒKŒMŠJ™^
MKŠ›X^
Œ‹KŒM
JNÂˆÛÛ
ÏXÝ\Z[ŠœÛ[ÛÝÝ\
ŒKŒ‹
J™ÛÝÊ›Z^
™XÌÊŒ‹ŽNÍ
K™XÌÊMŒLËŽ
KÛ[ÛÝÝ\
Œ‹ŒNKŠJJŠ
ËÊ˜œ\Ú
™XÌŠM‹ŠÊÝ
‹ŒŠJJNÂˆBˆËÈÚ[™\ÚX\™YÚ\œ\ÈX›Ý™HÝÙ\ˆÝ[›]ÛÝY˜[šÜËˆÛÈ\ÜXÙYˆËÈØ[\\ÈÚYHHY]Ø\™YÙ\ÈÚ]Ý]H\‹\^[›Û[YHX\˜Ú‚ˆ™XÌˆ›Ú\™ž‹Ê
ËŒMÊNÂˆ™XÌˆYÚ\›ÚŠ™XÌŠŒLK
JÝ
™XÌŠŒËŒJNÂˆ™XÍÚ[Ï]^\™L‘
Ü˜Z[‹YÚ
NÂˆ›Ø]^™O\Û[ÛÝÝ\
KÎÝ
Ú[Ë™XÍ
ŒËŒ‹ŒJJJJœÛ[ÛÝÝ\
ŒKË
NÂˆÛÛ[Z^
ÛÛZ^
™XÌÊK‹ŽM‹ŽLÊKÜš^›Û•[šYÚ
K^™J‹LÊNÂˆ™XÌˆO\›ÚŠ™XÌŠŒMŒMÊJÝ
™XÌŠŒLKŒÍ
JØØ[Y\˜TÜÚ][Û‹žŠ‹ŒMNÂˆ™XÍÙ[Ï]^\™L‘
Ü˜Z[‹JNÂˆJÏKŒŽJŠÙ[Ë™Ø‹KJNÂˆ™XÍX\ÜÏ]^\™L‘
Ü˜Z[‹JKš[O]^\™L‘
Ü˜Z[‹JÝ™XÌŠŒ‹KŒ
JNÂˆ™XÍÙZYÚÏ]™XÍ
LKŒËŒMKŒÊNÂˆ™XÍš[™O]^\™L‘
Ü˜Z[‹JKŒÊÝ™XÌŠ
‹ŒLKŠJNÂˆ›Ø]XÙOYÝ
š[™KKK™XÍ
ŒKŒ‹ŒKŒ
JNÂˆ›Ø][œÚ]O[XÙJÙÝ
X\ÜËÙZYÚÊJÜÝÜ›J‹ŒÌJËŒ
ŠK‹Z
KKŒJšÂˆ›Ø]ÛÝ™\\Û[ÛÝÝ\
LËMMK[œÚ]JJœÛ[ÛÝÝ\
Œ‹ŒMK
NÂˆ›Ø]ÚYÝÏ\Û[ÛÝÝ\
LËŽK[œÚ]JÙÝ
š[K[X\ÜËÙZYÚÊJŒKŠËJ›XÙJNÂˆ™XÌÈÚ]O[Z^
™XÌÊK‹ŽNMŽMŠK™XÌÊK‹ŽŠK\ÚÊNÂˆ™XÌÈÜ™^O[Z^
™XÌÊÎKŽLŠK™XÌÊMŒÍ‹N
K\ÚÊNÂˆËÈ™YHZ[˜[Y\È›ÜˆH[Ý[‹Y˜XÚ[™È˜[šÜÈ[™ÛÛÛÝÙ\ˆÚ[‹‚ˆÚYÝÏKJœÚYÝÊËŒÌŠœÛ[ÛÝÝ\
ŒNŒ‹ÚYÝÊJËŒÊœÛ[ÛÝÝ\
NKŽÚYÝÊNÂˆ™XÌÈ˜\Ü[Z^
Ú]KÜ™^KÚYÝÊNÂˆ˜\ÜŠÏ]™XÌÊŒKŒNŒNJJœÛ[ÛÝÝ\
ŒKŽËš[™KœŠJŠK‹[šYÚ
NÂˆ˜\Ü[Z^
˜\Ü‹™XÌÊŒËŒÍËLJJËŒÌÊŠK‹\ÚYÝÊKÝÜ›JNÂˆ˜\Ü[Z^
˜\Ü‹™XÌÊŒL‹ŒM‹ŒŽJJËŒLŠŠK‹\ÚYÝÊKšYÚ
NÂˆ˜\ÜŠÏ]™XÌÊŒŒ‹ŒMKŒ
JœÝÊÝ[‹‹ŠJŠK‹\ÝÜ›JJŠK‹[šYÚ
JŠK‹\ÚYÝÊNÂˆ™XÌÈØ\›O[Z^
™XÌÊK‹ŽMÍ
K™XÌÊK‹LKŒN
K\ÚÊNÂˆ›Ø]™X[O[[™Ý
™\ÛÛ\ŠNÂˆ›Ø]˜[Ù™JK‹\ÝÜ›JJŠK‹[šYÚ
NÂˆ›Ø]Ú[™\\Û[ÛÝÝ\
MK[œÚ]JJŠK‹\Û[ÛÝÝ\
MK[œÚ]JJNÂˆ˜\ÜŠÏ]Ø\›JŠŒ
Ë
™\ÚÊJœÚ[™\ŠœÝÊÝ[‹ËŠJ™˜[Ù™ŽÂˆ˜\Ü[Z^
˜\Ü‹™XÌÊŽL‹ŒŽKŒŽJJËŒ
œÚYÝË\ÚÊŠK‹\ÝÜ›JJ‹JŠK‹Z
JNÂˆÛÛ[Z^
ÛÛ˜\Ü‹ÛÝ™\Š‹ŽN
NÂˆËÈHÝÙ\ˆ^Y\ˆÙˆÝ[][\Èš\Ù\ÈÝ]ÙˆH^™KˆH^š[]]Ü˜\ÂˆËÈÚ]Ý]HÙX[H[™HšY]È\È[™\[™[ÙˆHØ[Y\˜IÜÈ]Ú‚ˆYŠLÊ^Âˆ›Ø]^X][Š™ž™žŠJ‹ŒMNLMMM
ËNÂˆ™XÌˆÛÛÜ™]™XÌŠ^ŠÝ
‹Œ‹

ËŒÍŠJŒKŽJNÂˆ™XÍ˜[šÏ]^\™SÙ
ÛÝY›ÛÛÛÜ™
Ý™XÌŠŒMËŒJJŠš[™Kœ™ËKJKJNÂˆ›Ø]ÚYOX˜[šËœŽÂˆ™XÌÈ[™\[Z^
™XÌÊLKŽKŽJK™XÌÊŽNK‹ŽNJKÚYJNÂˆ[™\ŠÏ]™XÌÊŒKŒŒÌŠJ˜˜[šË™ÎÂˆ[™\[Z^
[™\‹Z^
™XÌÊKŒŽMJK™XÌÊK‹Í‹M
KÚYJK\ÚÊNÂˆ[™\[Z^
[™\‹Z^
™XÌÊŒM‹ŒŒÎJK™XÌÊMËËÍÊKÚYJKÝÜ›JNÂˆ[™\[Z^
[™\‹Z^
™XÌÊŒÍKŒLKŒŒÌJK™XÌÊŒËK
KÚYJKšYÚ
NÂˆ[™\[Z^
[™\‹Üš^›Û•[K‹\Û[ÛÝÝ\
ŒKŒMK
JNÂˆÛÛ[Z^
ÛÛ[™\‹˜[šË˜JœÛ[ÛÝÝ\
ŒKŒK
JŠŽKŒÊ›šYÚ
JNÂˆBˆ™XÌˆÚYUJÛYK\ÛÛ\‹ž‹ÊKŠÜÛÛ\‹žJJKÛX^
ŒN™X[JNÂˆ›Ø]ÚYÏYÝ
^\™L‘
Ü˜Z[‹ÚYUŠ™XÌŠŽM‹ŒÌŠJÝ
‹ŒŠK™XÍ
ŒËŒMKŒÊJNÂˆÛÛ
Ï]Ø\›J™˜[Ù™ŠŠ
ŒÍJËŒÊ™\ÚÊJ™^
X™X[JŠJËŒMŠœÚYÊœÚYÊœÝÊÝ[‹ËŠJJŠK‹KŽ
˜ÛÝ™\ŠNÂˆ›Ø]\ÚÑYÙOLK‹\Û[ÛÝÝ\
ŒŒ™X[JNÂˆÛÛ[Z^
ÛÛ™XÌÊK‹ŽNŽJK˜[Ù™Š™\ÚÑYÙJŠK‹KŽŠ˜ÛÝ™\ŠJNÂˆYŠ›ÝÏ‹ŒJ^Âˆ›Ø]\˜Ï[[™Ý
™]™XÌÊŒKKŒMKŽN
JNÂˆ™XÌÈÜXÝ[OKLJË
˜ÛÜÊ
\˜ËKN
JËŠÝ™XÌÊ‹‹ŒKŒŠJNÂˆÛÛ
ÏX›ÝÊ‹ŒŽ
œÜXÝ[JŠK‹\Û[ÛÝÝ\
ŒËŒŒKXœÊ\˜ËKM
JJJœÛ[ÛÝÝ\
KŒKŒL‹
NÂˆBˆ›Ø]]\˜OXÛ[\
ÛÛÛJ‹Ž
ÜÜ[
‹M‹ŽMJNÂˆ™XÌÈÚYY[Z^
Üš^›Û•[™X[TÚÞKÛ[ÛÝÝ\
ŒN
JNÂˆÛÛ[Z^
ÛÛÚYY
ŠÎJËŒÌJœÚYÝÊËŒJ˜ÛÝ™\ŠK]\˜JNÂˆYŠÜ[‹ŒJ^Âˆ™XÌˆÝ\œÏ\™ž‹Ê
ÌKŠJŽL‹ŽÂˆ›Ø]Ü\šÛOZ\ÚŒJ›ÛÜŠÝ\œÊJNÂˆ™XÌˆXXœÊœ˜XÝ
Ý\œÊKKJNÂˆ›Ø]Ý\LK‹\Û[ÛÝÝ\
ŒŒž
œžJËŒJ›[™Ý

JNÂˆÛÛ
Ï\Ü[
œÛ[ÛÝÝ\
ŒKŒÎK
JœÝ\
ŽMËÜ\šÛJJœÝ\ŠŠJËŒÍJœÚ[Š
ŒK
ÜÜ\šÛJŠJNÂˆ›Ø]Ø]™OZKŒÎKKŒ
œÚ[Š™ž
‹ŠÝ
‹ŒM
KKŒLŠœ™žŽÂˆÛÛ
Ï\Ü[
™^
XXœÊØ]™JJŒMËŠJ›Z^
™XÌÊŒKŒÍ‹ŒŠK™XÌÊŒL‹ŒÌJK›ÞJNÂˆBˆ›Ø][ÛÛ[[™Ý
™[›Ü›X[^™J™XÌÊK‹ŒÎKŽÊJJNÂˆ›Ø]XÛ\ÙO\Û[ÛÝÝ\
ŒÎŒË[ÛÛŠJŠK‹\Û[ÛÝÝ\
ŒŒK[ÛÛŠJNÂˆÛÛ[Z^
ÛÛ™XÌÊŒLKŒŒŠKÛÛÛJŠK‹\Û[ÛÝÝ\
ŒÍ‹ŒË[ÛÛŠJJNÂˆÛÛ
ÏYÛÛÛJ›Z^
™XÌÊŒÍÌ‹Ž
K™XÌÊK‹ŒŽŒÊK[X™\ŠJŠXÛ\ÙJËŒÌŠ™^
LŒ‹Š˜XœÊ[ÛÛ‹KŒJJJJŠK‹KÍ
˜ÛÝ™\ŠNÂˆÛÑœ˜YÐÛÛÜ]™XÍ
ÛÛ
ŠK‹KJœÚYÝÑ[JKKŠNÂŸXQ\ÞÜÚÞN˜Ê›JKÙXNÐÊ›J_N›[ÚVÖËŒM‹ŒNKKŒ‹ŒKËŒLKŒÎKKŒŒ‹ŒMWKËŒLËŒLLËKŒWWKOJ‹K
OO‘Úœ™YXÙJ
ËÚK‹ËWJOO›ÊØJ•YJJ›ŠÜŠ™K\Ê
K
KSÏX˜]šX]H™XÌˆœ™XZÙ\ŽÂ˜\žZ[™È›Ø]Ý\™“\Â[šY›Ü›H›Ø]ÝÜ›NÂ[šY›Ü›H™XÌˆ˜\ÙNÝ[šY›Ü›H™XÌÈ[œË\ÙNÂ˜\žZ[™È™XÌÈÛÜ›™[Â‹ËÈH\Û[™ÈYH[™™YÈÙˆÝ\Ø[™ÈÙˆ[š]Èœ›ÛHHZYHÙˆHÛÜ›ˆHÛ™H›Ý[™ÈÝXÚ[X™\œÈÙ™‹[™HÙXB‹ËÈÚ]Ú\ËˆÛÈ]™\ž][™È\™H\ÈÛÝ[Yœ›ÛHHØ\Z[Žˆ™[œ›ÛHH^YKÛÜ›œ›ÛHH[ÞH][Ý™\ÈÛ›H˜\™[K‚›ÚYXZ[Š
^Âˆ™XÌÈ\ÜÚ][ÛŽÂˆžJLLÍKŠÍMKŠœÝÊXœÊžJK™XÌŠ‹ŠJNÂˆ™XÌˆO]™XÌŠž\žJNÂˆ›Ø]Ø]™\ÏYÝ
™XÌÊ	ÑÚ›X\
O˜Ú[ŠÝ
K™XÌŠ	Û–ÌKÑš^Y
J_K	Û–ÌWKÑš^Y
J_JJJÜ\ÙK‰Èž^ˆ–ÑÚš[™^ÙŠŠW_JX
Kš›Ú[Š‹Š_JK™XÌÊ	ÑÚ›X\
O›–Ì×KÑš^Y
ÊJKš›Ú[Š‹Š_JJNÂˆÝ\™“\Xœ™XZÙ\‹žNÂˆ›Ø]Xœ™XZÙ\‹ž
ÝØ]™\ÊŠKŠËŽJœÝÜ›JJŠK‹\Û[ÛÝÝ\
Î‹LK‹[™Ý
JJJNÂˆÛÜ›]™XÌÊKž
Ø˜\ÙKžKžJØ˜\ÙKžJNÜ™[]™XÌÊKžKžJK[[œÎÂˆÛÔÜÚ][Û\›Ú™XÝ[Û“X]š^
›[Ù[šY]ÓX]š^
™XÍ
žKKŠNÂŸX“ÏZ›JÐÍÊØ[šY›Ü›H™XÌÈÙXUÛ™NÂ‹ËÈHØ[YH]Ú\È\Èœ\Ú]H]ÚÙY\È]È[X™\ˆÚ[ˆH[ÞH[Ý™\Ë‚™›Ø]ÙXPœ\Ú
™XÌˆK›Ø]Ê^Âˆ™XÌˆ™\ÝZÛYJšËÚÛOY›ÛÜŠ™\Ý
K\JšÊÙœ˜XÝ
™\Ý
KOYœ˜XÝ

KOY›ÛÜŠ
JÝÚÛNÝO]JJŠË‹L‹ŠJNÂˆ™]\›ˆZ^
Z^
\ÚŒJJK\ÚŒJJÝ™XÌŠK‹ŠJKKž
KZ^
\ÚŒJJÝ™XÌŠ‹KŠJK\ÚŒJJÌKŠKKž
KKžJNÂŸB˜\žZ[™È™XÌÈ™[Â[šY›Ü›HØ[\\Œ‘Ü˜Z[ŽÂ˜\žZ[™È™XÌÈÛÜ›Â›ÚYXZ[Š
^Âˆ™XÌˆ]ÛÜ›žŽÂˆ›Ø]\Ý[[™Ý
™[
NÂˆ™XÌÈšY]Ï[›Ü›X[^™J™[
NÂˆ›Ø]š[O\ÝÊX^
‹KŠÝšY]ËžJKŠNÂˆ›Ø]Û\™O[X^
‹Ý
šY]Ë™Y›XÝ
Z^
ÛÛ\‹[˜KšYÚ
K™XÌÊ‹K‹ŠJJJNÂˆËÈ]™\žHØ]™H[œÈÚ]HÚ[™HÛ™ÈÛ™\È˜\Ý\ˆ[ˆHÚÜÛ™\Ë[™^H™[™›Ý[™XXÚÝ\ˆ[œÝXYÙˆ›Ú[[™ÈÛˆHÜÝ‚ˆ›Ø]ÝÙ[\Ú[ŠØ^J™XÌŠŒM‹ŒŠJK]
ŒKŒŠJØÛÜÊØ^J™XÌŠŒÍŒÌJJK]
ŒKŒJNÂˆ™XÌˆ™[\
Ý™XÌŠKŽKL‹ŒÊJœÚ[ŠØ^J™XÌŠKŒŒKŒÊJK]
‹ŠJÝ™XÌŠLKŒ‹KJJœÚ[ŠØ^J™XÌŠŒLËKŒJJJÝ
‹ŒÌJNÂˆ›Ø]\Ú[ŠØ^J™[™XÌŠŒŒLÊJK]
ŒKJJÜÚ[ŠØ^J™[™XÌŠŒÌKMJJK]
Œ‹ŒJËÊœÝÙ[
JÜÚ[ŠØ^J™[™XÌŠŽLËŠJK]
Œ‹ÊNÂˆ›Ø]˜[™\ÙXPœ\Ú
]™XÌŠ‹ŒLKKMŒJJŒMŠNÂˆ™XÌÈÛÛ[Z^
™XÌÊŒKŒÍ‹ÊK™XÌÊŒ‹ŽKŽÊKŒMÊØ˜[™
‹ÊÝŠ‹ŒŒJËŒÊœÝÙ[
NÂˆÛÛ[Z^
ÛÛ™XÌÊŒNÌÊKš[J‹NJNÂˆÛÛ[Z^
ÛÛ™XÌÊŒÎŒŽM
JËŒ
‹\ÚÊ‹Ž
NÂˆÛÛ[Z^
ÛÛ™XÌÊŒMŒLKŒÊJËŒÊ‹šYÚ
NÂˆÛÛ[Z^
ÛÛÛÛ
™XÌÊN‹Î
KÝÜ›JNÂˆÛÛ[Z^
ÛÛ™X[TÚÞJŠLÊËMJ˜˜[™
KZ[ŠŽ‹ÛÛÛJ‹ÍŠÜÜ[
‹ŒÌÊJNÂˆËÈœ›ÚÙ[ˆ]ÈÙˆ™Y›XÝYYÚ›ÛÝÈHØ[YHÝ[ˆ[™[ÛÛˆ\ÈHÚÞK‚ˆ™XÌˆ™X\š[™Ï[›Ü›X[^™JšY]ËžŠÝ™XÌŠŒJJNÂˆ›Ø][YÛ‘^O[X^
‹Ý
™X\š[™Ë›Ü›X[^™JÛÛ\‹žŠJJNÂˆ›Ø][YÛ“šYÚ[X^
‹Ý
™X\š[™Ë›Ü›X[^™J[˜KžŠJJNÂˆ›Ø]Ýš\O[Z^
ÝÊ[YÛ‘^KL‹ŠKÝÊ[YÛ“šYÚŽŠKšYÚ
NÂˆ›Ø]ÚÜ\Û[ÛÝÝ\
ŒMKKÍŠË
œÝÙ[
NÂˆ™XÌÈ™Y›XÝ[Û[Z^
Z^
™XÌÊK‹ŽKŠK™XÌÊK‹ËŒLŠK\ÚÊK™XÌÊËÍKKŠKšYÚ
NÂˆÛÛ[Z^
ÛÛÜš^›Û•[Œ
œš[JNÂˆÛÛ
Ï\™Y›XÝ[ÛŠœÝš\JŠŒJËŽŠ˜ÚÜ
JŠJËM
™\ÚÊËŒN
›šYÚ
JŠK‹KŽ
œÝÜ›JJŠK‹KÊ™ÛÛÛJNÂˆÛÛ
Ï]™XÌÊŒLKŒKŒ
J˜Û[\
ÛÜ›žK‹KŠJŠŽKKŽ
›šYÚ
NÂ‚ˆ›Ø]Ü™\Ý\Ú[ŠØ^J™[™XÌŠŒMËŒŒÊJJÌKŒJœÝÙ[]
ŒK
NÂˆ›Ø]Ý™XZÏ\Û[ÛÝÝ\
ŽMÎŽNNÜ™\Ý
JœÛ[ÛÝÝ\
ËÍ‹˜[™
ËŒN
œÝÙ[
NÂˆ›Ø]Û]\\Û[ÛÝÝ\
‹Ë\ÝÊÛ\™KL‹ŠJ‹ŽMK‹ŽËŠNÂˆÛÛ
Ï]™XÌÊÎŽNKKŠJŠÛ]\ŠËŒÎ
œÝ™XZÊJŠŽMKŒŽ
›šYÚKŒÌŠœÝÜ›JJŠK‹\Û[ÛÝÝ\
‹ÍŒ‹\Ý
JNÂˆ™XÌˆÚØ[]™XÌŠØ^J™XÌŠŒÍ‹ŠJKØ^J™XÌŠ‹ŒÍŠJJJËŒÍŠ™XÌŠŒÌJœÚ[ŠØ^J™XÌŠ‹ŒÍÊJJÝ
KŒÍÊ˜ÛÜÊØ^J™XÌŠKŠJK]
JNÂˆ›Ø]]XÙO\Ú[ŠÚØ[ž
ØÛÜÊÚØ[žJÝ
‹ÊJJÜÚ[ŠÚØ[žJÜÚ[ŠÚØ[žKŒÌJ
JNÂˆ›Ø]Ø]\ÝXÏJK‹\Û[ÛÝÝ\
ŒŒMKXœÊ]XÙJJJJœÛ[ÛÝÝ\
KÍ‹˜[™
JŠK‹\Û[ÛÝÝ\
‹‹\Ý
JNÂˆÛÛ
Ï]™XÌÊŒÍŽÌÊJ˜Ø]\ÝXÊ‹LJŠK‹[šYÚ
NÂˆ™XÌˆØ]™UU[^J™XÌŠŒŒMÊJK]™XÌŠŒLËŒŠJÂˆ™XÍÝ\›Ï]^\™L‘
Ü˜Z[‹Ø]™UUŠËŒLÊœÝÙ[
NÂˆ›Ø]šX˜›ÛœÏYÝ
Ý\›Ë™XÍ
MŒŽKŒLËŒ
JNÂˆ›Ø]XÙOLK‹\Û[ÛÝÝ\
ŒËŒŒKXœÊšX˜›ÛœËK
JNÂˆ›Ø]XÙOZXÙJœÛ[ÛÝÝ\
ŒÌKÍK˜[™
ËŒNJœÝÙ[
NÂˆ›Ø]Ú[ÝÜÏLK‹\Û[ÛÝÝ\
L‹ÌMK‹\Ý
NÂˆÛÛ
[Z^
ÙXUÛ™K™XÌÊKŠKJ›šYÚ
NÂˆÛÛ[Z^
ÛÛ™XÌÊŒKŽMŽJKÛ[ÛÝÝ\
M‹ŽKšX˜›ÛœÊJ‹ŒÍJœÚ[ÝÜÊŠK‹[šYÚ
JŠK‹\ÝÜ›JJNÂˆÛÛ[Z^
ÛÛ™XÌÊŽK‹KŠKXÙJœÚ[ÝÜÊŠÌ‹KŠ›šYÚ
JNÂˆÛÛ
Ï]™XÌÊŒ‹ŒÌ‹ŒÎ
JœÛ[ÛÝÝ\
ËŽMKÝ\›Ë˜JJœÛ[ÛÝÝ\
MËÝ\›Ë™ÊJœÚ[ÝÜÎÂ‚ˆÛÛ[Z^
ÛÛÜš^›Û•[K‹Y^
\ÝÊ\Ý
™›ÙÙ˜[‹ŠJJNÂˆÛÑœ˜YÐÛÛÜ]™XÍ
ÛÛKŠNÂŸXÚ^ØÛX\Ž–ÌMÌMŒŽLŒÍNMÙKMWKÜ]X[–ÎŽMŽÍËLLŽŽMKŒMWK˜Z[Ž–ÌLLŒNNLLMLÍ‹ŽM™KMWKZ\Ý–ÌMMÌÌÌ‹ŽLNŽKMKŒŒ×KÛ›ÝÎ–ÌMÍÌŽMKLŒNÍŒ‹NKŒLNK]\›Ü˜N–ÎŒKLMMÍÎËŒYKMWK\Ý–ÌMŒÌLMÌKLÍLÌMÌËŒËŒML×K[X™\Ž–ÌMLLÎLŽL‹ŽŒLWK›ÛÛN–ÌMÍŽMÍÌKLNMMÍÌLŒÎKMW_NÙ[˜Ý[Ûˆ“ÊŠ^Û]O[™]ÈÙKV×KÏ\˜[™
LŠNÙ›ÜŠ]ÏLÜÏLLÜÊÊÊ^Û]O[Ê
JŒLŒÏ[Ê
JÍK[Ê
JŒLŒÝœ\Ú
KËKË
_YKœÙ]]šX]JœÜÚ][Ûˆ‹™]È™JÊJNÛ]O^ØÛØÚÎžÝ˜[YNŒK›Ü˜ÙNžÝ˜[YNŒ_K[™]ÈJK™]È
Ý[šY›Ü›\ÎšK˜[œÜ\™[ˆL\Üš]NˆLK™\^ÚY\Ž˜ˆ[šY›Ü›H›Ø]ÛØÚË›Ü˜ÙNÂˆ˜\žZ[™È›Ø][NÂˆ›ÚYXZ[Š
^Âˆ™XÌÈ[Z]Ï]™XÌÊLŒ‹ÍK‹LŒŠNÂˆ™XÌÈÜYY]™XÌÊKŠÙ›Ü˜ÙJŒNK‹NË‹KŠNÂˆ™XÌÈ[[Ù
ÜÚ][ÛŠØÛØÚÊœÜYYXØ[Y\˜TÜÚ][Û‹[Z]ÊK[[Z]Ê‹NÂˆ[OKJ™›Ü˜ÙJœÛ[ÛÝÝ\
K‹‹‹[™Ý

JJŠK‹\Û[ÛÝÝ\
Î‹Œ‹[™Ý

JJNÂˆ
ÏY›Ø]
ÛÕ™\^Q	LŠJ‹ŒÍJœÜYYÂˆÛÔÜÚ][Û\›Ú™XÝ[Û“X]š^
šY]ÓX]š^
™XÍ

ØØ[Y\˜TÜÚ][Û‹KŠNÂˆXœ˜YÛY[ÚY\Ž˜˜\žZ[™È›Ø][NÂˆ›ÚYXZ[Š
^ÙÛÑœ˜YÐÛÛÜ]™XÍ
ÍŽËK‹[JNßXJJNÜ™]\›ˆ‹™œ\Ý[PÝ[YHLK‹˜Y
ŠK
ËJOOžÜ‹š\ÚX›OXO‹ŒKK˜ÛØÚË˜[YO\ËK™›Ü˜ÙK˜[YOX__]Ú[™ÝËœ\˜]PÝ]\ÜÐÛØÚÏJ
OO›™]ÈÝÚ[™ÝËœ\˜]UÙX\ÛœÏ^Ü›Ùš[\Î”Y›Ùš[N“Y‹]XÚÜÎ™ÍNÝÚ[™ÝËœ\˜]RÛ›ØÚÜÙYY^ÛXZÙN•KÛÛ™šYÎž_NÝÚ[™ÝË›XZÙUš\ÝOY[˜Ý[ÛŠŠ^Û]O[™]È˜ÊØØ[˜\Î›‹[X[X\ÎˆLK[NˆLKÝÙ\”™Y™\™[˜ÙNˆšYÚ\\™›Ü›X[˜ÙHŸJNÞœËœÙ][ÙJ˜˜[[˜ÙYŠKKœÚYÝÓX\™[˜X›Y^œËœÝ]KœÚYÝÜËKœÚYÝÓX\\O\ÐMN™Û][™]Èœ‹Ï[™]È[ÊŒKKŒÍL
KOP^J
NÝ™›ÙÏ[™]È
LÍMÍÌ‹MÙKMJNÛ][™]ÈÊMÍÌŽM‹‹ŒJNÜ‹˜Ø\ÝÚYÝÏHL‹œÚYÝË›X\Ú^™KœÙ]
LL
KØš™XÝ˜\ÜÚYÛŠ‹œÚYÝË˜Ø[Y\˜KÛY‹NMšYÚŽMÜŽM›ÝÛN‹NM™X\ŽŒK˜\ŽLŒJK‹œÚYÝË››Ü›X[šX\ÏKŒM‹œÚYÝË˜šX\ÏKLYKMNÛ]Ï[™]ÈXÊMÍÍÌËLŒM‹KŽJKO[™]ÈJMÍŒMËËKJNÝ˜Y
‹‹\™Ù]ËJNÛ]Ï^Ý˜[YNŒK^Ý˜[YNŒKT“Ê
K^Ý˜[YNŒKJØ^N™ÐÊJKËËœÊKOT˜JÌLŽÌÍÍMÎŒLÍMÍÌŠKT˜JÌMÌŒÍŒMÍMLÌŒŠKÏT˜JÌLÌÎŒÍŽLÍÍÊKO[™]ÈÙKOT˜JMÍÌŽMŠKT˜JMMMNMÊKÏT˜JMÍLMÊKQ“Ê
KO^ÙÜ˜Z[ŽšL‹Ý\™˜XÙ\Î–N™[YYœÎ–ŽÛÝY›ÛPÊ˜[™
NJJKÛÛ\ŽžÝ˜[YNœÊ
_K[˜NžÝ˜[YNœÊ
_KÚYÝÑ[NžÝ˜[YNŒKÛÛÛNžÝ˜[YNŒKÜ[žÝ˜[YNŒK[X™\ŽžÝ˜[YNŒK›ÞNžÝ˜[YNŒK™X[TÚÞNžÝ˜[YN”˜JMÍÍÌŒMJ_KžÝ˜[YNŒK\ÚÎ˜ËšYÚ›Üš^›Û•[žÝ˜[YN”˜JMÍÍÌŒMJ_K™[š]žÝ˜[YN”˜JMÍÍÌŒMJ_K™Z[žÝ˜[YNŒKÝÜ›NžÝ˜[YNŒKÝ\Z[ŽžÝ˜[YNŒK›ÝÎžÝ˜[YNŒK›ÙÙ˜[žÝ˜[YN“Ú˜ÛX\–Í_KÙXUÛ™NžÝ˜[YN›™]ÈJKKJ__KO^ØÛX\Ž–ÌKKWKÜ]X[–ËŽÎÍ—K˜Z[Ž–ËŽKŽŽKZ\Ý–ÌKŒKŽÍKÛ›ÝÎ–ÌKŒL‹Í‹×K]\›Ü˜N–ÌKŒKŽŽNK\Ý–ÌKŒËKŒL‹Œ—K[X™\Ž–ÌKŒËŽ—K›ÛÛN–ÌKŒ‹ŽNKŒ—_KÏLÏ[™]ÈYJ™]È	ŠLŒ‹
K™]È
ÜÚYN›Ü‹™\^ÚY\Ž“Ëœ˜YÛY[ÚY\ŽœÝQœÚÞNž“Ë[šY›Ü›\ÎžK\Üš]NˆL_JJKÏHšYŠÝ\™“\‹ŒJ^Ý™XÌÈÜ™[˜\žOXÛÛØÛÛ]™XÌÊŒNŒMËŒÌJNÈŠØˆ›Ø]œ›Ý]^\™L‘
Ü˜Z[‹^JÛÜ›ž‹™XÌŠŒMÊJJÝ
‹ŒMÊKœŠËJ^\™L‘
Ü˜Z[‹^JÛÜ›ž‹™XÌŠŒÌŠJJK˜ŽÂˆ›Ø]™Z[œÏ\Ú[ŠØ^JÛÜ›ž‹™XÌŠŒM
JJÍ‹Š™œ›Ý
JË
œÚ[ŠØ^JÛÜ›ž‹™XÌŠKŒËŠJJNÂˆ›Ø]Ø\Ú]^\™L‘
Ü˜Z[‹™XÌŠÝ
ÛÜ›ž‹™XÌŠŒÎŒLŠJJÙœ˜XÝ
Ý
ÛYK™XÌŠŒÎŒLŠJJKÛÜ›žJ‹ŒŠÝ
‹ŒN
JKœŽÂˆ›Ø]›ÝÏ\Û[ÛÝÝ\
ŽŽKØ\Ú
‹ŠÙœ›Ý
‹LŠËŒ
™Z[œÊNÂˆ™XÌÈ˜XÙO[Z^
™XÌÊŒ‹ŒM‹ŒŽ
K™XÌÊŒLŽKŽJKÛ[ÛÝÝ\
ŒM‹ŽMÝ\™“\
ËŒJ™Z[œÊJNÂˆ˜XÙJÏ]™XÌÊŒM‹ŒŒNJJ™›ÝÊÝ™XÌÊŒL‹ŒNŒLÊJœÛ[ÛÝÝ\
KŽÝ\™“\
NÂˆ›Ø]ÙOJK‹\Û[ÛÝÝ\
ŒKŒŽXœÊÝ\™“\KŒN
JJNÂˆÛÛ[Z^
ÛÛ˜XÙKÛ[ÛÝÝ\
ŽK‹ÛÜ›žJJ‹ŽJNÂˆÛÛ[Z^
ÛÛ™XÌÊŽKŽNKŠKÛ[ÛÝÝ\
ŽŽNKÝ\™“\
ËŒJ™Z[œÊËŒŒŠŠœ›ÝKŽJJJŠŽ
ËŒÊ™œ›Ý
JNÂˆÛÛ
Ï]™XÌÊKŽÊJÙJ™›ÝÊœÛ[ÛÝÝ\
Ž‹ÛÜ›žJNÂˆÛÛ
Ï]™XÌÊŒKŒM‹ŒMÊJœÛ[ÛÝÝ\
KŒKŒËœ›Ý
JœÛ[ÛÝÝ\
K‹K‹ÛÜ›žJNÂˆÛÛ[Z^
ÛÛÜš^›Û•[Û[ÛÝÝ\
ÍŒ‹ÌÌ‹\Ý
JœÛ[ÛÝÝ\
K‹K‹ÛÜ›žJJNÂˆ
È˜ÛÛ[Z^
Ü™[˜\žKÛÛÛ[ÛÝÝ\
ŒKŒÌ‹Ý\™“\
JœÛ[ÛÝÝ\
‹ÛÜ›žJJNßH‹H™ÛÑœ˜YÐÛÛÜ]™XÍ
ÛÛKŠNÈ‹X˜\žZ[™È›Ø]Ý\™“\Â˜
ÊÝQœÙXN““ÊKœ™\XÙJÊÑ
K[™]ÈYJYNK
KO[™]ÈYJ™]ÈŠ‹‹M‹MŠK™]È
Ý™\^ÚY\Ž’SËœ˜YÛY[ÚY\Ž”[šY›Ü›\Î“Øš™XÝ˜\ÜÚYÛŠKÚÛYNžÝ˜[YN•K˜\ÙNžÝ˜[YN›™]ÈY_K[œÎžÝ˜[YN›™]È_K\ÙNžÝ˜[YN›™]È__J_JJKQK™Ù[ÛY]žKP‹˜]šX]\ËœÜÚ][Û‹[™]È™J™]È›Ø]Ì\œ˜^J‹˜ÛÝ[
ŒŠKŠNÐ‹œÙ]]šX]J˜œ™XZÙ\ˆ‹ŠNÛ]ÏV×KO^OOžJŠLÍJÍMJžJžJNÙ›ÜŠ]OLÞO‹˜ÛÝ[ÞJÊÊ^Û]ORJ‹™Ù]
JJKÙOKRJ‹™Ù]JJJNÚJšJ×ÙJ—ÙOÍŒ
ÍŒ	‰šËœ\Ú
ÚNžKšKŽ—ÙK˜YNŒKUÝ

ÜŠKÙJKMLŒ
KÌ
_J_[]HLNÑK™œ\Ý[PÝ[YHLKKœ›Ý][Û‹žK[ËÌ‹˜Y
ËJNÛ]\˜[™
LJK[™]ÈÙKÏV×NÙ›ÜŠ]OLÞOLŒÞJÊÊSËœ\Ú

Š
OOÌN‹LJJŠJÑŠ
JŒŠKŠ
KŠ
JNÓ‹œÙ]]šX]JœÜÚ][Ûˆ‹™]È™JËÊJNÛ]O[™]È	Š‹™]ÈÜŠÜÚ^™N‹M‹ÛÛÜŽŒMMMK˜[œÜ\™[ˆLÜXÚ]N‹ŽŸJJNÕK™œ\Ý[PÝ[YHLK˜Y
JNÛ][[[™]ÈKO[[[[^Ù›Ü›NŒ]‹LKÌKÏ^Ù›Ü›NŒ]‹LKÌKO^Ù›Ü›NŒ]‹LKÌK^Ù›Ü›NŒ]‹LKÌKÏ^Ù›Ü›NŒ]‹LKÌK[[™O[[ÙO[[YO[[O[[YOHLK™O[[YOV×K	V×KYOYÛØ˜[\Ë›X]ÚYYXOËŠŠ™Y™\œË\™YXÙY[[Ý[ÛŽˆ™YXÙJHŠKO^•
\ËÑÜ›Ý\Ù_JKÙOQJZKÑÜ›Ý\Ù_KL
K™OLÝ˜Y
K™Ü›Ý\ÙJNÛ]^OOžÞK˜]™\œÙJOOžÚKš\ÓY\Ú	‰ŠK™Ù[ÛY]žK™\ÜÜÙJ
KK›X]\šX[Ë›X\	‰šK›X]\šX[™\ÜÜÙJ
J_JNÙ›ÜŠ]HÙˆK\Ù\‘]K™›YÕ^\™\ß×JZK™\ÜÜÙJ
_NÙ[˜Ý[Ûˆ™J
^Û]OT^KœÚ\X\™ËšÙ^J
_ÚYŠOOO^™J\™]\›ŽÛ]OQJZKÑÜ›Ý\Ù_KL^KœÚ\X\™™š]
JJNÙ›ÜŠ]ÙHÙˆ›‹˜[Y\Ê
JZK˜Y
ÙJNÚKœÜÚ][Û‹˜ÛÜJÙKœÜÚ][ÛŠKKœ]X]\›š[Û‹˜ÛÜJÙKœ]X]\›š[ÛŠKKœØØ[K˜ÛÜJÙKœØØ[JKKš\ÚX›OTÙKš\ÚX›KK\Ù\‘]K™š]
^KœØ]™K™ÙX\ŠKK\Ù\‘]KœZ[ÛÛÝ\œÊ^KœØ]™JKœ™[[Ý™JÙJK
ÙJK˜Y
JKÙOZK™O^_[][™]ÈZNÙ›ÜŠ]OLÞOŒŽÞJÊÊ[œ\
˜›Þ‹ILÈˆØÎNMHŽˆˆØXÍÍˆ‹
JËJKÌŒ‹KKËŽŒÍKŒ
NÙ›ÜŠ]HÙ–ËLKWJ^Ù›ÜŠ]OLÚOMNÚJÊÊ[œ\
˜›Þ‹ˆÍÍMÌ‹JŒKŽKŽ‹KÍKKKŒMKŽMKŒJNÛœ\
˜›Þ‹ˆÙ™˜ÎMMÈ‹JŒKŽKKÎŒMŒMKJ_[]][™š[š\Ú

K™O[™]ÈKÝ[™]ÈK™O[™]ÈKO[™]ÈK™O[™]ÈKÙO[™]ÈK™O[™]È]O^ÞNŒ]ÚŒ›ÛŒNÝ˜Y
]
K]š\ÚX›OHLK	‰”ÙK˜]™\œÙJOOžÞKš\ÓY\Ú	‰žK™Ù[ÛY]žK˜]šX]\Ë›X]	‰ŠK›X]\šX[[Ì‹˜ÛÛ™J
KK›X]\šX[›Û™Y›Ü™PÛÛ\[O]‹˜Z[
L
KK›X]\šX[˜Ý\ÝÛT›ÙÜ˜[PØXÚRÙ^OJ
OOˆœ™X[X›Ø]Š_JNÛ]Ï[™]ÈZNÙ›ÜŠ]OLÞOÞJÊÊ^Û]O^JŒKLÊËŒÌ‹ÙOUYJJJÎKÙOY
JJÎKÙOLLJÞJŒŒÒËœ\
˜˜[‹ˆÍÍÍŒÍMH‹ÙKÙKÙKNÌ‹JKËœ\
˜Þ[[™\ˆ‹ˆÎ™H‹ÙKÙJÌŒÙKË
NÙ›ÜŠ]YOLÖYOÎÖYJÊÊRËœ\
œ›Ý[™‹ˆÙ™™™˜H‹ÙJÙ
YJJŒÌKÙKNKÙJÕYJYJJŒÌK‹L‹
KËœ\
˜ÛÛ™H‹ˆÌÌMØÈ‹ÙJÙ
YJJŒ‹ÙJÌÌËÙJÕYJYJJŒ‹‹
NÒËœ\
˜Þ[[™\ˆ‹ˆÙ™™ŽY‹ÙKÙJÌÎÙKLÌKL
KËœ\
˜ÛÛ™H‹ˆÌNNŽÈ‹ÙKÙJÍ‹ÙKLËŽKLÊ_[]™ORË™š[š\Ú

NÝ˜Y
™JNÛ]O[™]ÈZNÙ›ÜŠ]OLÞONÞJÊÊ^Û]O^JŒ‹ÙOMŽJÑŠ
JŒÌÙOLÎ
ÑŠ
JŒLMËÙOUYJJJ—ÙKYOY
JJ—ÙNÝKœ\
œ›Ý[™‹ILÏÈˆÙ™˜ŒÌˆŽˆˆÙ™˜H‹ÙKÙKYKKK‹ËKJKKœ\
˜Þ[[™\ˆ‹ˆÍÍÌÌÌÙ‹ÙKÙKL‹YKKŒË‹KŒÊKKœ\
˜˜[‹ˆÙ™™ŒØY‹ÙKÙKL‹ŒËYKÍŽKÍ
KKœ\
˜›Þ‹ˆÙLÍLÌ‹ÙKÙKLËŒKYKŒK‹ŒLÊ_[]™O]K™š[š\Ú
LJNÙ™K˜Ø\ÝÚYÝÏHLK˜Y
™JNÛ]ÙOV×NÙ›ÜŠ]OLÞONÞJÊÊ^Û]O[™]ÈÙNÙ›ÜŠ]ÙHÙ–ËLKWJ^Û]ÙO[™]ÈZNÕÙKšJÌK×ÙJŒ‹KKÌKŒWKˆÙ™™™Y˜HŠKÙKšJ×ÙJŒ‹KK×ÙJŒËŒŒ‹—KÌKŒWKˆÙ™™˜™XÈŠKK˜Y
ÙK™š[š\Ú

J_\ÙKœ\Ú
JK˜Y
J_[]YO^Û[ÙNˆ˜˜[[˜ÙYŸKYO^JØØ][Û‹œÙX\˜ÚKœË

OO˜YK›[ÙJKÛ™X\˜žN•KÝ™X[N’_OZÓÊYJK]YÊZKšJKPÐÊ\ËšJKYO\
\ËšKÛÜ›ËÛ[X]P]K
KJOO›^
KK\
JNÙÛØ˜[\Ëœ\˜]SYÙ[™ÏRYNÛ]	OZÊ\ËšKÛÜ›ÊKÙOKNNKYOKNNKLÝWÕ
\ËšJK›^Ê\ËšJKÝVžJ\ËšKJKÛSÊK
KKÙJOOœšJKKÙJJÒ
KKž
ÚKKžJ×ÙJJKVÖËLK‹KŒ‹MK‹KWKÌK‹KŒ‹MËÍK×KËLKK‹Œ‹L‹LKŒ—KÌKŒMK‹ŒÍKKËLKŒMK‹ŒÍKKMWKÌKKKŽMKŽKKŒWKËLK‹KŽMK‹KŒÍWKËLKŒÍKKŒ‹MËÍKKŽWKÌKMKKŒ‹MK‹ŒÍWKÌ‹ŽK‹ÍKWK›[™]ÈX\Ù[˜Ý[Ûˆ]
J^ÔÙK\Ù\‘]K™š]
^KœØ]™K™ÙX\ŠNÛ]OT^KœØ]™K˜Ü™]ÎÙ›ÜŠ]×ÙKÙW[Ùˆ›ŠUÙKš\ÚX›OZKš[˜ÛY\ÊÙJNÙ›ÜŠ]ÙOL×ÙOK›[™Ý	‰—ÙO›[™Ý×ÙJÊÊ^Û]ÙOZV×ÙWKÙOT^K˜Ü™]ÖÕÙWNÚYŠRÙJXÛÛ[YNÛ]YO\›‹™Ù]
ÙJNÚYŠVYJ^Û]T^K[\ÖÒÙK™œ›ÛWOËœ[Ü_ßK]JÕÙW_Øš™XÝ˜[Y\Ê
K™š[™
ÛO™Û‹›˜[YOOORÙK›˜[YJJOË›ÛÚË[]ËœÙYYÏ×ÙJÌKÛ[ŒJ\Ë^Kš\ÛJÙK™œ›ÛJ_ÛÜ›ÖÌKš[X[ˆ‹]ÚÚ[™ˆÝÛˆ‹›
ŒËŽ›K˜˜[[˜ÙYŠNÖYO[™]ÈÙKYKœØØ[KœÙ]ØØ[\ŠKÓÜËœØØ[JKYK˜Y
ÛŠKÙK˜Y
YJK›‹œÙ]
ÙKYJ_[]Ó™KÝ‹—OQ×ÙWK[^J×ÙJŒ‹ŒÎÖYKœÜÚ][Û‹œÙ]
™KÝŠKYKœ›Ý][Û‹œÙ]
ŒJ•YJ[ŠŒKJKŠËŒN
•YJŽ
[ŠKKŒŽ
”ÙKœ›Ý][Û‹žŠKYK˜Ú[™[–ÌK\Ù\‘]K›[Ý™OËŠ[‹
__[]›[™]ÈK[Ï[™]ÈKÚO[™]ÈKYO[™]ÈKO[™]È]Ù[˜Ý[ÛˆÙJ
^Û]OYK™Ü›Ý\\Ù\‘]K˜›Û™\ÎÚYŠ^J\™]\›ŽÛ]OTÙK\Ù\‘]Kš[NÙ›ÜŠ]ÙHÙ–ËLKWJ^Û]ÙOWÙOÈ‹HŽˆŠÈ‹ÙO^VÈ\\ˆŠÕÙWKYO^VÈ™›Ü™X\›HŠÕÙWK™O^VÈš[™ŠÕÙWNÓ›‹œÙ]
ÙJ‹Ž‹KKŒLÊKK›ØØ[ÕÛÜ›
›ŠKK˜Ú\ÝÛÜ›ÓØØ[
›ŠK›‹œÝXŠÙKœÜÚ][ÛŠNÛ]ÝVYKœÜÚ][Û‹›[™Ý

KS™KœÜÚ][Û‹›[™Ý

KXÛ[\
›‹›[™Ý

KŒKÝ
Ý‹KŒJK[JÝ
Ý
ÛŠ›‹]ŠŠKÊŠ›ŠNÓ›‹››Ü›X[^™J
K[ËœÙ]
ÙJ‹MKLKKŒŠK[Ë˜YØØ[Y™XÝÜŠ›‹P[Ë™Ý
›ŠJK››Ü›X[^™J
KYK˜ÛÜJ›ŠK›][\TØØ[\Š[ŠK˜YØØ[Y™XÝÜŠ[ËX]œÜ\
]
Ý
Ý][Š[ŠJJKÙKœ]X]\›š[Û‹œÙ]œ›ÛU[š]™XÝÜœÊÚK˜ÛÜJYKœÜÚ][ÛŠK››Ü›X[^™J
KYK››Ü›X[^™J
JK›‹›][\TØØ[\ŠŠK˜YØØ[Y™XÝÜŠYK]Ý
K˜\T]X]\›š[ÛŠK˜ÛÜJÙKœ]X]\›š[ÛŠKš[™\

JKYKœ]X]\›š[Û‹œÙ]œ›ÛU[š]™XÝÜœÊÚK˜ÛÜJ™KœÜÚ][ÛŠK››Ü›X[^™J
K›‹››Ü›X[^™J
JK™Kœ›Ý][Û‹œÙ]
Œ‹ÙJ‹ŒË
__[]O[Ê\ËZKšK\Û[™]JKYOYK™Ü›Ý\ÝJYJNÙ[˜Ý[Ûˆ]

^ÑYHOOYK™Ü›Ý\	‰ŠYOYK™Ü›Ý\JYJJ_[]]X“J
KJ
OO“JK™Ü›Ý\^K›[Ý[Û‹^K˜Z\“[Ý[ÛËŠ
KÜ‹^K[YKJ^K›[Ý[ÛË˜]ÏËLKÌ
JNÙ[˜Ý[Ûˆ
KOHLJ^Û]ÙOYK™Ü›Ý\ÙOP]˜\JÙK^K›[Ý[Û‹^K[YJNÊ_ÙJI‰–™
ÙKJK]˜Ø\\™JÙJ_Y[˜Ý[Ûˆ
KKÙKÙJ^ÚYŠ^K™ÙÙK™[žOŒ
^Ð

K
JÕÙKL
NÜ™]\›Ÿ\Ü[ËÌ‹T^K™ÙÙK˜KÓJK™Ü›Ý\^K™ÙÙKKKÙJK
J_[]	[™]ÈNÞ›[Ý[Û”Ø[\OJ
OOžÛ]OYK™Ü›Ý\O^K\Ù\‘]K˜›Û™\ÎÜ™]\›žÜ›ÛÝžKœ]X]\›š[Û‹Ð\œ˜^J
K›Ú[Î“Øš™XÝ˜[Y\ÊJK›X\
ÙOO—ÙKœ]X]\›š[Û‹Ð\œ˜^J
JK\ÎšKš\Ë™Ù]ÛÜ›ÜÚ][ÛŠ	
KÐ\œ˜^J
K™Y]–È‹H‹ŠÈ—K›X\
ÙOOšVÈ™›ÛÝŠ×ÙWK™Ù]ÛÜ›ÜÚ][ÛŠ	
KÐ\œ˜^J
J__NÛ][[Ù[˜Ý[Ûˆ›ŠKKÙKÙJ^ÞœË˜ÛÛ\[Y	‰ŠœËœ˜Z[‹˜[YOL
NÛ]ÙO^KÌYLËYOT^K˜Ø]™K™OVYKžÝVYKž‹TK˜™[ÝÎÚYŠQ
^Ñ]˜Ú[™[‹™š[\ŠÛO™Û‹š\ÚX›I‰ˆYÛ‹š\ÓYÚ	‰™ÛˆOOTK™Ü›Ý\	‰™ÛˆOOTKœÚ[É‰™ÛˆOO]‹™É‰™ÛˆOOYK™Ü›Ý\	‰™ÛˆOO\‹\™Ù]
NÙ›ÜŠ]ÛˆÙˆ
YÛ‹š\ÚX›OHL_[]VYKœ[Ë˜›Ø\™[™ÏÞKšÜš^›Û•[˜[YK˜ÛÛ™J
K›\œ
Kž™[š]˜[YKJN‹˜ÛÛÜŽÝ˜˜XÚÙÜ›Ý[™[‹™›ÙË˜ÛÛÜ‹˜ÛÜJŠK™›ÙË™[œÚ]OVYK›ÝÛ”Ú\ËŒN‹ŒK‹Ø]\‰‰Š‹Ø]\‹›X]\šX[[šY›Ü›\Ë˜ÛØÚË˜[YORÙJK‹š[[œÚ]OKŒÍK‹˜ÛÛÜ‹˜ÛÜJŠK‹œÜÚ][Û‹œÙ]
™JÍLÝ
ÍŒ
K‹\™Ù]œÜÚ][Û‹œÙ]
™KÝ
KËš[[œÚ]OVYKœ[Ë˜›Ø\™[™ÏËŽMN–YK›ÝÛ”Ú\ËŽN–YK™\šÏËŒŽ‹ŽKË˜ÛÛÜ‹œÙ]
YKœ[Ë˜›Ø\™[™ÏÌLLNLÎŒN–YK›ÝÛ”Ú\ÌMÍÌLLÎ‹›[\ÊKK˜ÛÛÜ‹œÙ]
MÍÌÎLŠKKœÜÚ][Û‹œÙ]
™K‹KÝ
KKš[[œÚ]OVYK›ÝÛ”Ú\ÍN–YK™\šÏÍÌŒLŒ]

KK™Ü›Ý\\Ù\‘]KXÚÊÙKØ[Ú[™ËØZ]Ü›Ý[™ÜYY
K^K˜Ý]\ÜÔÜÙOËŠ
_^KœÝÚ[™É‰ˆJØ[Ú[™É‰”^KœÝÚ[™Ï‹ŠOÜÜT^K˜]XÚÐ[™ÛNŠØ[Ú[™ß^K™˜XÚ[™Ï”^K[YJI‰ŠÜ[ËÌ‹Y\ŠNÛ][Z[\ZYÚ

NÚYŠK™Ü›Ý\š\ÚX›OHUÙKÙKš\ÚX›OX]š\ÚX›OUKš\ÚX›OHLKK™Ü›Ý\œÜÚ][Û‹œÙ]
™K[ŠÊØ[Ú[™ÏËŒNJÝ
YJØZ]
JNŒ
KÝ
KK™Ü›Ý\œ›Ý][Û‹œÙ]
Ü‹
KT^K™ÙÙJ^Û]ÛP

KT[Š
Ý[ŠNÔ
[‹Û‰‰ˆZ
_T^KœÜÙJÙKJK^K™ÙÙI‰–
™KÝ[ŠNÛ]VYKœ[Ë™›YÏOOH›™YYYš[ˆ‹]\Ö]
Í‹ŠKŒŽKÙJËÊJN–YKœ[Ë˜›Ø\™[™ÏÖ]
ŽŠKŒÍÙJËLÊJN–YK›ÝÛ”Ú\Ö]
ŽMŠKŒËÙJËŒJJN–]
ÍŠKŒËÙJËJJKJÊYKœ[‹˜›Ø\™[™ÏÌŒNŒMÊJÊË˜\ÜXÝOÌÎŒ
N–YKœ[Ë˜›Ø\™[™ÏÌÍN–YK›ÝÛ”Ú\ÌÎŒÌ
KÞ›ÛÛKÛ\ÌKŒŽŒÎÕÙOÊËœÜÚ][Û‹œÙ]
™KKJÝ[‹Ý
KË›ÛÚÐ]
™JÕYJJKKJÝ[ŠÓX][ŠŒŽWÙJKÝY
JJJNŠËœÜÚ][Û‹œÙ]
™KUYJJJ›
™
]
KÊÕYJ]
J›Ý
Ù
JJ›
™
]
JKË›ÛÚÐ]
™JÕYJJJ•Û‹‹KÝY
JJ•ÛŠJK‹™]Z[ËšY]ÊËœÜÚ][Û‹ÙKÙJKL‹˜[YKžOKLYMš˜[YKœÙ]
™KËÝ
KË˜[YOL˜[YOKŒ‹˜[YORÙKŠ
_Y[˜Ý[Ûˆ[ŠJ^Û]OT^K˜Ý]\ÜÔÜÙOËŠ
NÚYŠJ\™]\›ˆJK™Ü›Ý\KÜŠOÊ™
K™Ü›Ý\JKL
NŠÐJK™Ü›Ý\Kš[™^K™[\ÙYË‹‹šK[›š[™ÎØ[Ú[™ßJKL
NÚYŠ^K˜Ý]\ÜÑÝX\™ËŠ
J^Òž
K™Ü›Ý\
K
K™Ü›Ý\^KÙX\Û’YËŠ
JNÜ™]\›Ÿ[]ÙOT^K˜Ý]\ÜÑ›[˜Ú×ÙI‰”^K[YKWÙK˜]ŒÌI‰’Þ
K™Ü›Ý\^K[YKWÙK˜]LKÙKœÚYJ_^˜Ý]\ÜÔÝÙY\JKKÙJOOžÛ]ÙOWÙKÙX\ÛŸ^KÙX\Û’YËŠ
_˜Ý]\ÜÈ‹ÙOYÍ
ÙJVÞWKYOT^K›YJ
K™OYK™Ü›Ý\ÝT^K™Ü›Ý[™
YKžYKžŠJÚ[\ZYÚ

KV×NÙ›ÜŠ]ˆÙ–ËKŒLËKŒKŒKŒL×J^Ó™KœÜÚ][Û‹œÙ]
YKžÝYKžŠK™Kœ›Ý][Û‹œÙ]
^K˜]XÚÐ[™ÛK
K™K\Ù\‘]KXÚÊ^K[YKØ[Ú[™ËØZ]Ü›Ý[™ÜYY
NÛ][XÛ[\
JÛ‹JKYJ™KË‹‹—ÙK\ÙN[ŸK^K˜]XÚÐ[™ÛJNÜ	‰Š]˜\J™K^K›[Ý[Û‹^K[YJK™
™KÝ
JK
ÐJ™KKÙKœÙXÛÛ™Ê[‹Ë‹‹—ÙK[›š[™ÎØ[Ú[™ßJJI‰‹œ\Ú
‹‹M
™KÙJJ_\™]\›ˆ‹œÛÜ

‹[ŠOO›‹œÚYK›ØØ[PÛÛ\\™J[‹œÚYJJ_K˜Ý]\ÜÔ™XXÚ\ÏJKKÙJOO’
KKÙK
ÙKÙJOO”^K˜Ø]™OÔ^K˜Ø]™KœÛÛY
ÙKÙJNžØ[Y
ÙKÙKŒŒÊK^K™Ü›Ý[™^K˜Z\žOËš\ÊKšÚ[™
JKœ[šÕ\J
OOžÛ]O[™]ÈJK
K˜\T]X]\›š[ÛŠ]œ]X]\›š[ÛŠKO[™]ÈJK
K˜\T]X]\›š[ÛŠ]œ]X]\›š[ÛŠNÜ™]\›žÞNžKžK[šKž__NÛ]Û[™]ÈK	O[™]ÈNÞ™X]›Ú™XÝ[ÛJKJOOžÛ]ÙOT^K›YJ
KÙOT^K™Ü›Ý[™
KžKžŠJÊK›ÝÜÝ\“Y
KÙOSX]›X^
ŽKœÚ^™_JKYOV×NÛË\]SX]š^ÛÜ›

NÙ›ÜŠ]Ù–Ì‹Š’ÙKKŠ’ÙWJSÛ‹œÙ]
KžÙJÜKžŠK	K˜ÛÜJÛŠK˜\SX]š^
Ë›X]š^ÛÜ›[™\œÙJKJ	KžKKŒJI‰ŠÛ‹œ›Ú™XÝ
ÊKYKœ\Ú
Þ“Û‹žN“Û‹ž_JJNÚYŠVYK›[™Ý
^Û]T^K\›ŠKX]˜][ŒŠKžWÙKžÙKž‹^KžŠJNÜ™]\›žÞŒK
•YJ
KN‹LK
“X]›X^
ŒÍKY

JKš\ÚX›NˆL__[]™OVYVÓX]™›ÛÜŠYK›[™ÝÌŠWKÝSX]›Z[Š‹‹–YK›X\
Oœž
JKSX]›X^
‹‹–YK›X\
Oœž
JKSX]›Z[Š‹‹–YK›X\
OœžJJK[SX]›X^
‹‹–YK›X\
OœžJJNÜ™]\›žË‹‹“™Kš\ÚX›NÝLKŒ‰‰KLKŒ‰‰›LKŒ‰‰[KLKŒŸ_KœÚ\œ™\ÜÏJ
OO–ÝXK\—K™XÚÒZYÚJ
OO™K™Ü›Ý\œÜÚ][Û‹žK™XÚÓØØ[J
OO”ÙKÛÜ›ÓØØ[
K™Ü›Ý\™Ù]ÛÜ›ÜÚ][ÛŠ™]ÈJJKÐ\œ˜^J
K˜Ø[Y\˜T›Ø™OJ
OOŠÙ^YN›ËœÜÚ][Û‹Ð\œ˜^J
K\›Î™K™Ü›Ý\œÜÚ][Û‹Ð\œ˜^J
K\™XÝ[ÛŽ›Ë™Ù]ÛÜ›\™XÝ[ÛŠ™]ÈJKÐ\œ˜^J
_JK›[ÛÜJKJOO•œÙ]
KJNÛ]ÛMÝNKZO[™]ÈÙK[™]ÈX\œ[™]È›Ø]Ì\œ˜^JÛŠ”Ý
ŒÊKO[™]È›Ø]Ì\œ˜^JÛŠ”Ý
ŒÊNÞÛ]OV×NÙ›ÜŠ]OLÚOÛ‹LNÚJÊÊY›ÜŠ]ÙOL×ÙOÝLN×ÙJÊÊ^Û]ÙOZJ”Ý
×ÙNÞKœ\Ú
ÙKÙJÌKÙJÔÝÙJÌKÙJÔÝ
ÌKÙJÔÝ
_RZKœÙ][™^
JKZKœÙ]]šX]JœÜÚ][Ûˆ‹™]È™Jœ‹ÊJKZKœÙ]]šX]J˜ÛÛÜˆ‹™]È™JKÊJ_[]ÚO[™]ÈYJZK™]È
Ý™\^ÛÛÜœÎˆLÚYNœÝ˜[œÜ\™[ˆLÜXÚ]N‹ŽK[Z\ÜÚ]™NÌÍM‹[Z\ÜÚ]™R[[œÚ]N‹_JJNÙÚK™œ\Ý[PÝ[YHLKÚKš\ÚX›OHLK˜Y
ÚJNÛ]Û[™]ÈÙKÛÏ[™]ÈÙJˆÙ™Y™ˆŠK\[™]ÈÙNÞ™›ÝÏJKKÙOHˆÍ˜ÌÙÈ‹ÙO[[
OOžÚYŠÚKš\ÚX›OHH^I‰žK›[™ÝŒK^J^Õ‹˜ÛX\Š
NÜ™]\›ŸYÚK›X]\šX[›ÜXÚ]OUÙOË›ÜXÚ]OÏËŽKÛœÙ]
ÙJK›][\TØØ[\ŠŒŠNÛ]ÙOTŠK›[™ÝÛŠNÙ›ÜŠ]YOLÖYOÙNÖYJÊÊ^Û]Ó™KÝ‹‹[‹O^VÖYWK]S™INMËU‹™Ù]
]
NÚYŠUÙI‰Š[šÈOOS™JJ^Û^ÚÎ“™KN–×_NÙ›ÜŠ]ÛLÙÛÝÙÛŠÊÊ^Û]JÛ‹ÊÝLJJŒ‹LJJŒšO]Ý
Ù
ŠJšÏ]‹UYJŠJšÛžKœ\Ú
šJ\Û[™]
šKÊKšKÊJ_[]ÛV]
‹‹›žJNÛžO[žK›X\
ÛO–]
Û‹Û‹LËJJK‹œÙ]
]
_Y›ÜŠ]ÛLÕÛÝÕÛŠÊÊ^Û]ÛUÛ‹ÊÝLJJŒ‹LKJYJ”Ý
ÕÛŠJŒËšOPÝ
ÛŠNÜœ–ÚO]Ý
Ù
ŠJ[Š™Û‹œ–Ú
Ì—O]‹UYJŠJ[Š™ÛŽÛ]ÏKJ•YJ™J‹ŽKZJÊÕÛŠJËŒÍJ•YJÛŠŒ‹ŒÊÚJŒÊNÜœ–Ú
ÌWOUÙOÕÙK›]™[
ËŒNJ•ËJšO‹ŽNOËŒÍNŒ
N›žVÕÛ—JÊKJÕÊJ”ŠK
ŒKŠKJšO‹ŽNOÌKŽŒ
NÛ]ÌOV]
Ý

šKKÊKËŒJJ‹ŽKÝ

YJ™JŒKËZJŽJÕÛŠŒKŽJÕYJÛŠJÓ™J‹ŒÊJKKÌŠKËŒŠJ‹Ë
K\
J‹Ž
NÞ\‹˜ÛÜJÛ
K›\œ
ÛËÌJKVÚO^\‹œ‹VÚ
ÌWO^\‹™ËVÚ
Ì—O^\‹˜Ÿ_RZKœÙ]˜]Ô˜[™ÙJ
ÙKLJJŠÝLJJŠKZK˜]šX]\ËœÜÚ][Û‹›™YYÕ\]ORZK˜]šX]\Ë˜ÛÛÜ‹›™YYÕ\]OHLZK˜ÛÛ\]U™\^›Ü›X[Ê
_K™›ÝÕÜ^OOžÛ]OSX]™›ÛÜŠJKÙOSX]˜ÙZ[
JKÙOU‹™Ù]
INMÊKÙOU‹™Ù]
ÙINMÊNÜ™]\›ˆÙOËšÏOOZI‰’ÙOËšÏOOWÙOÌKJÕÙKžVÍJÊÙKžVÍKUÙKžVÍJJŠILJN›[NÛ]œÏ[™]ÈX\Þ[šÜÏJKKÙJOOžÛ]ÙOSX]™›ÛÜŠ
K^Kž
KÌM
KÙOSX]™›ÛÜŠ
ÙK^KžJKÌM
KYO^KšY
ÈŽˆŠÕÙJÈŽˆŠÒÙNÚYŠSœËš\ÊYJJ^Û]™OQÍÊKÙKÙK
NÓœËœÙ]
YK™OÔÊ™JN–×JK™OË™\ÜÜÙOËŠ
KœËœÚ^™OŒ	‰“œË™[]JœËšÙ^\Ê
K›™^

K˜[YJ_\™]\›ˆœË™Ù]
YJ_Kœ›ØÚÜÏ^OO•K™Ù]
JOËœ\Ë™Ù]
œŠOË\Ù\‘]K˜›ØÚÜß×K[šY›Ü›T˜[šÏJ
OO™K™Ü›Ý\\Ù\‘]K›X\š[™T˜[šË™˜XÚ[™ÏJ
OO›™]ÈJJK˜\T]X]\›š[ÛŠK™Ü›Ý\œ]X]\›š[ÛŠKœÝYÙOTK™›ÛÏ]NÛ]\LK\L˜OLYLÜ[ËXOLKZL›OLÚLŒOLK›O[™]È[Q\ÊLK
KÑ\Ê
KMËÛOV×KY[™]ÈX\ŒLÙ[˜Ý[ÛˆQ
KKÙJ^Û]ÙOUK™Ù]
JOË›™X\ŽÚYŠUÙOË›[™Ý
\™]\›‹LKÌÚYŠMÈOOUÙJ^ÜMÏUÙKY‹˜ÛX\Š
KÛOV×NÙ›ÜŠ]ÙˆÙJ\\]SX]š^ÛÜ›
L
K˜]™\œÙJ]OžÛ]š\ÓY\Ú	‰ˆ[]š\Ò[œÝ[˜ÙYY\Ú	‰›]š\ÚX›I‰’ÛKœ\Ú
]
_J_[]ÙOKÍKYOSX]™›ÛÜŠKÒÙJK™OSX]™›ÛÜŠÙKÒÙJKÝVYJŒLMÍŠÓ™NÚYŠY‹š\ÊÝ
J\™]\›ˆY‹™Ù]
Ý
NÛ]TšJKKÙJNÒ›KœÙ]
ÑœÙ]
KŠÌŒŒÙJKQ
K›K™˜\LŒŒŽÛ][R›Kš[\œÙXÝØš™XÝÊÛKLJVÌOËœÚ[žOÏËLKÌÜ™]\›ˆY‹œÚ^™OŒÎ	‰–Y‹˜ÛX\Š
KY‹œÙ]
Ý[ŠK[ŸY[˜Ý[Ûˆ	J
^Û]OXYK›[ÙOOOH›]H‹OXYK›[ÙOOOH[˜H‹ÙO^OÎ™MšOÍMŽŒNYMÝXOSX]›Z[ŠOÖ]
KŒÍK]šXÙT^[˜][ßJN™]šXÙT^[˜][ßKOËŽÎšOÌ‹ŒÍNŒKMKÊÙKÊ[›™\•ÚY
š[›™\’ZYÚ
JJK\]XK\\YLKœÙ]^[˜][ÊXJKKœÙ]Ú^™JÛØ˜[\Ëœ\˜]UšY]ÜÜËÚY[›™\•ÚYÛØ˜[\Ëœ\˜]UšY]ÜÜËšZYÚ[›™\’ZYÚLJKË˜\ÜXÝJÛØ˜[\Ëœ\˜]UšY]ÜÜËÚY[›™\•ÚY
KÊÛØ˜[\Ëœ\˜]UšY]ÜÜËšZYÚ[›™\’ZYÚ
KË™›Ý[Ë˜\ÜXÝŽÍÍŒË\]T›Ú™XÝ[Û“X]š^

_IJ
KY]™[\Ý[™\Šœ™\Ú^™H‹	JNÛ]‘RÊ
KMÏRÎ

K‘RÎ
L
KÑYÞJ
K[[™[[Q[^J
KZJ
KÏSž

KYÏS^

NÙ[˜Ý[Ûˆ
KKÙKÙKÙKYO^J^ÖÊ
KYËœ™\ÝÜ™J
NÛ]™O]\[Ùˆ^OH‰‰Š^K›ÛŸ^Kœ›Ø[JNÚYŠ™I‰”^K˜Ø]™I‰”K˜™[ÝÊ^Ö™ËšYJ
KKœÚYÝÑ[K˜[YOL™I‰Š™K™Ü›Ý\š\ÚX›OHLJKYI‰ŠÙOËœÚÝÊLJKYOHLJK‰‰Š‹œ™\ÝÜ™J
K‹›Y\Úš\ÚX›OHLJK›ŠYKÙKÙKÙJKYOËœØ[\J\™›Ü›X[˜ÙK››ÝÊ
JNÜ™]\›ŸZYŠ
^Ù›ÜŠ]ÙHÙˆ
PÙKš\ÚX›OHLÑ[[˜˜XÚÙÜ›Ý[™[[K˜ÛÛÜ‹œÙ]
MÍŒMÊ_[]ÝS™I‰šI‰”^KœØ]™KœÝ˜^OËšYOOH™ZYÚØZÙHÔ^K™ZYÚØZÙN›[]ÝË™Ù]˜]™[

KS™I‰”^Kœš[YRXÙTšYK[]ŸË›Ù™œÙ]\^Y\‹ž
Ê[Ëž
K]\^Y\‹žJÊ[ËžŸ
KVYKÌYLËÛS™I‰ˆHT^K˜Z\Ë›Ý™\‹ÛZI‰ˆUÛ‰‰”^KØYOËŠ]
K[‰‰ˆZ\Û[™]
]
OÖ]
ŒÎ
^KœÙXOËØ]™OËŠ]‹˜]
OËš
JËŠN•ÛÌ“™I‰”^K˜Z\Ë›ÛÔ^K˜Z\‹žKT^K˜Z\‹šÞØ[ÒZYÚ
^Y\‹ž^Y\‹žJJÝ‹›Y™ÛËTŠKŽKŒ‹XÛØ\Ý\Ý[˜ÙJKZKž]ZKžJJ‹Œ
NžØ[ÒZYÚ
]
KÝÙX]\Ž“šKÝ™[™Ý•ËÙ™œÚÜ™NÌKÛØ\ÝœZOZI‰ˆUÛÞÝÙX]\ŽšKÙX]\‹Ý™[™ÝŒ_N˜Û[X]P]
]
KØL‹™‹ÙËQOSÚÓšW_Ú˜ÛX\‹˜OS™I‰ˆZOÔ^KœÙXKœÝÜ›NŒÌV]

•Ë˜JKÑSšOOOH˜]\›Ü˜HÕÎŒÞœË˜ÛÛ\[Y	‰ŠœËœ˜Z[‹˜[YOXÛ[\
Ì‹JJNÛ]ZY
KÌYLÊ’ÚKÌÍŒ
K[˜[YOUÝ

ŒVZ
JŒ‹ŒÊKYÏXË˜[YOUÝ
KPÝ
ZKŒ
JŒ‹ŒJKÏ^KÌYLÊ’ÚKÌÍŒ^KœÛÛ\‹˜[YKœÙ]
ËKŒÎ
•YJÊKJ–Z
ËŒKŽ
K››Ü›X[^™J
K‘^K›[˜K˜[YKœÙ]
KŒÍŠË
•YJÊKKŠ–Z
ËŒËKŽJK››Ü›X[^™J
NÜ‹š[[œÚ]OJ‹ŒÌ‹^ŠŒKŒMŠJŠKXÌŠ‹ŒJK‹˜ÛÛÜ‹˜ÛÜJJK›\œ
ËYÊK›\œ
‹ŠKËš[[œÚ]OLKŽLKKŽMÊž‹KŒÌJšYË›šYÚ^‹Ë˜ÛÛÜ‹œÙ]^
MÍÍÌÊK›\œ
‹ŠK›\œ
›ÊLŠKÊ‹ŒJK™›ÙË˜ÛÛÜ‹˜ÛÜJJK›\œ
›ÊLŠKÊK›\œ
YÊ‹ŽLJK›\œ
ËŠ‹ŽM
K™›ÙË™[œÚ]OSÚ˜ÛX\–ÍJÊQSÚ˜ÛX\–ÍJJ•ÎÛ]ÙZ_ZÏRÙÒÜÊÙ‹RÙ‹ž]RÙ‹žJNž™ØÏZOÌNŒKUÝ
ÌKÍL
K[Ë™\šÊ™ØË™Ï[Ë›XYÚXÊ™ØËŒ[ËœÝÙ\Š™ØÎØK˜ÛÛÜ‹œÙ]
MÍŒMÊKK™\Ý[˜ÙOMËKœÜÚ][Û‹œÙ]

Í‹]
KKš[[œÚ]OJÊÍJžŠJ›‹
K]ËØÊKK™ÛÛÛK˜[YO[‹KœÜ[˜[YO\™ËKš›ÞK˜[YO[Ëœ^J™ØËK™[X™\‹˜[YO[Ëœ™Y
™ØËKœ™X[TÚÞK˜[YK˜ÛÜJËœÚÞJK›\œ
›ÊMLÍMMÊKËNŒ
K›][\TØØ[\ŠKKŽÊžŠK˜ÛÛ™\[™X\•ÔÔ‘ÐŠ
K
Ý™›ÙË˜ÛÛÜ‹›\œ
K˜ÛÜJË™›ÙÊK›\œ
›ÊLMLMNL
KJKŒŠ‹ÌŠN™›ÙË˜ÛÛÜ‹›\œ
Ë™›ÙËŒŠ‹ŽJJK›][\TØØ[\ŠKYŒŠ‹ŠžŠK™›ÙË™[œÚ]JÏ[Ë›Z\Ý
™ØË‹š[[œÚ]JLKKŒÊ›ŠËŒMÊœ™Ë‹˜ÛÛÜ‹›\œ
Ë™ÛÝËŒŠ‹ŒÌJKË˜ÛÛÜ‹›\œ
Ë™›ÙËŒŠ‹
KËš[[œÚ]JLKKJ›ŠËŒMJœ™ËKšÜš^›Û•[˜[YK˜ÛÜJ™›ÙË˜ÛÛÜŠK˜ÛÛ™\[™X\•ÔÔ‘ÐŠ
KKž™[š]˜[YK˜ÛÜJ›Ê™ŠJK›][\TØØ[\ŠK^Š‹ŽLŠK˜ÛÛ™\[™X\•ÔÔ‘ÐŠ
KK™›ÙÙ˜[˜[YO]™›ÙË™[œÚ]KK™Z[˜[YOUÊ›ÙËKœÝÜ›K˜[YOXÌ‹K˜[YO[ÞÛ]ÙOSVÓšW_K˜ÛX\‹O^KœÙXUÛ™K˜[YKÝTÉ‰Ý
TÊOÔŠKÝ
TÊJ‹ÊNŒNÔÏ[KœÙ]
Kž
ÊJÊÙVÌKLJJ•ËVKž
J™ÝKžJÊJÊÙVÌWKLJJ•ËVKžJJ™ÝKžŠÊJÊÙVÌ—KLJJ•ËVKžŠJ™Ý
_^K˜Ý\Z[‹˜[YOWÑ
ŠMŠË
žŠKK˜›ÝË˜[YOJK[ŠJŠšOOOH˜›ÛÛHŸšOOOHœ˜Z[ˆÕÎŒ
JŠK^ŠK˜[YORÙË˜[Y[ÙØÎŒ˜[YI‰Š•
Ù‹˜[Y[‹ØËË‹KŠKKšÜš^›Û•[˜[YK˜ÛÜJ™›ÙË˜ÛÛÜŠK˜ÛÛ™\[™X\•ÔÔ‘ÐŠ
KK™›ÙÙ˜[˜[YO]™›ÙË™[œÚ]JNÛ]LS™I‰ˆZOÔ^KœÙXK˜ÛX\š[™ÎŒ^˜_LŸ™I‰ˆZI‰”^KœÙXKœÝÙ[‹ŒŽÚYŠL‰‰ŠK˜›ÝË˜[YOV]
K˜›ÝË˜[YKLŠK‹˜ÛÛÜ‹›\œ
›ÊMÍÊKLŠ‹ŠK‹š[[œÚ]JÏ]LŠ‹ÍJK˜J^ÞK˜›ÝË˜[YOLK™Z[˜[YOV]
K™Z[˜[YK˜JKKšÜš^›Û•[˜[YK›\œ
›ÊLÍLLLŠK˜JKKž™[š]˜[YK›\œ
›ÊÍMŒÌJK˜JNÛ]ÙOT^KœÙXK™›\ÚÞKšÜš^›Û•[˜[YK›\œ
›ÊMÎÎÊKÙJKKž™[š]˜[YK›\œ
›ÊLMLŽÊKÙJ‹Ê_ZYŠŠ^Ù›ÜŠ]ÙHÙˆÊ^Û]OLŠÙKšKÝPÙK™˜YNÔ‹˜\œ˜^VÖWOT^KœÙXKØ]™RZYÚ

ÐÙK™]
ÐÙK™‹^K[YK‹˜\œ˜^KJJ™Ý‹˜\œ˜^VÖJÌWJYÝT‹›™YYÕ\]OHLHLY[ÙH	‰Š‹˜\œ˜^K™š[

K‹›™YYÕ\]OHLHLJNØŠÌŠKJ]
KL‹˜[YKžOKLYMÛ]šS™I‰”^KœØØ]\Ü›ÝÙÑVš	‰”^K[YKVš˜]‹ÞË‹‹–šYÙN”^K[YKVš˜]N›[ÚÝ
K]YK›[ÙKL‹˜[YKÑ
ÙKJOOš\Û[™]
ÙKJOOOZI‰ˆ^œÛÛY
ÙKKKŒJJKš\Ú]ÜIK\]JK]YK›[ÙJKYJK]
K
K]™I‰šOË›˜[YOOOH•Ú[™\œ‰‰”^K[K˜Ý\œ™[ËœÝ\ËšÛÒÚ\šS[™OËŠ
JK˜XÝ[ÛY]
K]
NÙ›ÜŠ]ÙHÙˆK˜[Y\Ê
JPÙK™›Y]™›Ü‘XXÚ

KÝ
OO–KœÜÚ][Û‹žOKŒŠ•YJ
ŒKŠÙÝ
ŒŠJN×Ý
K]ËYK›[ÙJK›ŠK]‹\‹ÌJNÛ]ÍÏS™I‰ˆHZI‰ˆHT^K™šYÚ[™ÏËŠ
NÒÍÉ‰ŠSÙO	‰ŠYO[
KÙO[
NÛ]	ÏS™I‰ˆHZI‰›SÙI‰›SÙO‹I‰›TYO‹ŒNÚYŠ
ÏJ
ÍÏÌNŒ
KZ
J”ŠKŒJK	ÊY›ÜŠ]ÙHÙˆÝœ[ÜJ
JPÙKš\ÚX›I‰ÜŠÙKœÜÚ][Û‹ž\ÙKœÜÚ][Û‹ž‹[]
O‰‰ŠÙKš\ÚX›OHLJNÙ›ÜŠ]ÙHÙ–Ë‹‹—Ý˜[

K‹‹’YK˜™X\ÝÊ
WJZYŠÙOËš\ÚX›J^Û]OPÙKœÜÚ][Û‹ž\ÝPÙKœÜÚ][Û‹ž‹[][ËœÜÚ][Û‹ž\][ËœÜÚ][Û‹ž‹[]›S
“
Ü]
œ]K\V]
ŠKŒË
J“
ÙÝ
œ]
KÚ›ŠJKÏ]ÜŠKS
˜\‹Ý\]
˜\ŠNÊ\‹ŒMI‰’Ï	‰ÙKœÜÚ][Û‹žKZMŸ	É‰ÜŠKÝ
O‰‰ÙKœÜÚ][Û‹žKZŠI‰ŠÙKš\ÚX›OHLJ_Y›ÜŠ]ÙHÙˆK˜[Y\Ê
JY›ÜŠ]HÙˆÙKœ›ÝÜœÊVKœ›Ý][Û‹ž[
‹ÚYŠKœÜÚ][Û‹œÙ]
]
KËœÜÚ][Û‹œÙ]
]
K™KœÜÚ][Û‹œÙ]
]

ÍOË\OOOHœÚÞHÍLNŒMM
JÕYJ
‹ŒÊJ‹]
K™Kš\ÚX›OHHZI‰–ÈœÜÜ™H‹œØZÝ\˜H‹ÝÛˆ—Kš[˜ÛY\ÊK\JK™Kš\ÚX›I‰™™KœÜÚ][Û‹œÙ]
Kž
ÕYJ
‹ŒLÊJŒŒKŒÊÕYJ
‹ŒÌJJËKžJÙ

‹ŒLJJŒNJK™Kš\ÚX›OZOË\OOOHœÚÞHŸšOOOH˜›ÛÛH‰‰•Ï‹K‹\™Ù]œÜÚ][Û‹œÙ]
]
K‹œÜÚ][Û‹˜ÛÜJ
K›\œ
‘ŠK‹œÜÚ][Û‹žOV]
ŒÌË‹œÜÚ][Û‹žJK‹œÜÚ][Û‹œÙ][™Ý
L
KœËœÝ]KœÝXYJ^Û]ÐÙKKÝO[žJ]‹œÜÚ][Û‹ž‹œÜÚ][Û‹žK‹œÜÚ][Û‹ž‹NÜ‹œÚYÝË›X\Ú^™Kž
NÜ‹\™Ù]œÜÚ][Û‹œÙ]

ÐÙK
ÖK]
ÙÝ
_\‹œÜÚ][Û‹˜Y
‹\™Ù]œÜÚ][ÛŠNÙ›ÜŠ]ÙOLÐÙOÙK›[™ÝÐÙJÊÊ^Û]O\ÙVÐÙWKÝ[
‹ŒLJÐÙJ‹ÍÖKœÜÚ][Û‹œÙ]

ÕYJÝ
JŠL
ÌLŠÙJKÎ
Ú
ÕYJÙJJJŒL‹]
Ù
Ý
JŒLÌJKKœ›Ý][Û‹žOYÝK˜Ú[™[–ÌKœ›Ý][Û‹žUYJ

ÐÙJJ‹K˜Ú[™[–ÌWKœ›Ý][Û‹žKVK˜Ú[™[–ÌKœ›Ý][Û‹žŸ[]]\[Ùˆ^OH‰‰”^KœÚ\›]Ëš\ZO]Ë˜X›Ø\™	‰ˆT›ŽÚYŠ™I‰š™J
KŒ‹˜[YO[]

KK™Ü›Ý\\Ù\‘]KXÚÊØ[Ú[™É‰ˆPZKØZ]Ü›Ý[™ÜYY
KÙK\Ù\‘]KXÚÊØ[Ú[™ÊK™I‰Š^K˜Ý]\ÜÔÜÙOËŠ
_^KœÝÚ[™É‰ˆJØ[Ú[™É‰”^KœÝÚ[™Ï‹ŠJOÜÜT^K˜]XÚÐ[™ÛNŠØ[Ú[™ß\OOK[ËÌŸ™I‰”^K™˜XÚ[™Ï”^K[YJI‰ŠÜ[ËÌ‹Y\ŠK]Ø[Ú[™É‰™K™Ü›Ý\\Ù\‘]K˜›Û™\Ê^Û]ÙOV]

ÜŠ×ÙJJNÙK™Ü›Ý\\Ù\‘]K˜›Û™\ËšXYœ›Ý][Û‹žOPÙJ”ŠŒŒK]
ÙKKŒLJJ‹M
_YK™Ü›Ý\š\ÚX›OHHZI‰ˆRÙKÙKš\ÚX›OHZI‰ˆRÙNÛ]ZOZI‰\[Ùˆ[\ZYÚOH™[˜Ý[ÛˆÚ[\ZYÚ

NŒS™I‰šI‰ˆPZI‰ˆT›‰‰ˆZ[\[YI‰”^K˜[Ø\šÏËÜ
]
_ÙK™Ü›Ý\œÜÚ][Û‹œÙ]

ØZJÓ
ÊØ[Ú[™ÏËŒNJÝ
YJØZ]
JNŒ
K]
KK™Ü›Ý\œ›Ý][Û‹œÙ]
Ü‹
NÙ›ÜŠ]ÙOLÐÙOŽÐÙJÊÊ^Û]O]Ø[Ú[™ÏÕYJØZ]
ÐÙJ›ÊNŒÙK›YÜÖÐÙWKœ›Ý][Û‹žVJ‹ŽJØZJŠÙOËŒMN‹KŒŠKK˜\›\ÖÐÙWKœ›Ý][Û‹žKVJ‹L‹XZJ‹ŒŸ[]ÙÏ]\[Ùˆ^OHÔ^KœÚ\›[šTŠŒKX]˜XœÊYKTZ
KÌYLÊKYÏLKÊJÊÙÏËœÜYY
KÍÌ
KÙÏLKSX]™^
Rš
Œ‹ŠK›SÜËœØØ[JËK[SÜËœØØ[JŒ‹ŽKVÙ
ÙÏË˜ÛÝ\œÙ_
KYJÙÏË˜ÛÝ\œÙ_
WK]\J
ÙÌJ™›]
ÙÌWJ™›
K\JYÌJ™›]YÌWJ™›
K‘\J
ÙÌWJ[]YÌJ[
K‘\JYÌWJ[]
ÙÌJ[
NÜKžJÏJ
]ŠÝŠJ‹J˜YÊŠJËŽJ˜ÌŠK\KžJJ˜ÙËKœ]Ú
ÏJ
‹Y]ŠKÊŠ™›
JŒKŠ˜YË\Kœ]Ú
J˜ÙËKœ›Û
ÏJ
‘^‘
KÊŠ[
JŒKŒŠ˜YË\Kœ›Û
J˜ÙÎÛ]\KžNÔÙKœÜÚ][Û‹œÙ]
ŒMŠÛ‹]
KÙKœ›Ý][Û‹œÙ]
ŒÊ•YJ
KÜ‹ŒMJ•YJKJ›
K–VˆŠNÙ›ÜŠ]ÙOLÐÙOŽÐÙJÊÊ^Û]O]Ø[Ú[™ÏÕYJØZ]
ÐÙJ›ÊNŒÝT^KšÛ›ØÚÔ\˜ÚÌ”ŠZKË
NÙK›YÜÖÐÙWKœ›Ý][Û‹žVJ‹ŽJÙÝ
ŠÙOËŒMN‹KŒŠKK˜\›\ÖÐÙWKœ›Ý][Û‹žKVJ‹L‹YÝ
‹ŒŸZYŠ™I‰”^KœšYOËš[™É‰™K™Ü›Ý\\Ù\‘]K˜›Û™\Ê^Û]ÙOYK™Ü›Ý\\Ù\‘]K˜›Û™\ÎÙ›ÜŠ]HÙ–È‹H‹ŠÈ—JPÙVÈ\\ˆŠÖWOËœ›Ý][Û‹œÙ]
L‹ŽMKOOOHŠÈËKŒMŽ‹ŒMŠKÙVÈ™›Ü™X\›HŠÖWOËœ›Ý][Û‹œÙ]
KŒL‹
NÙK™Ü›Ý\œ›Ý][Û‹œÙ]
ŒËÜ‹J^KœšYKœÚY_
J‹ŒLK–VˆŠ_Y[ÙHK™Ü›Ý\œ›Ý][Û‹›Ü™\H–VˆŽÚYŠ™I‰”^K˜][ËØ[	‰™K™Ü›Ý\\Ù\‘]K˜›Û™\Ê^Û]ÙOYK™Ü›Ý\\Ù\‘]K˜›Û™\ËOT^K˜][ÝVONÙ›ÜŠ]Ó][Ù–ÖÈ‹H‹KÈŠÈ‹WWJ^Û]›UYJJŠÜ]
›ÊNÐÙVÈ\\ˆŠÓOËœ›Ý][Û‹œÙ]
ÝËL‹JËŠš›Ž–OÍËKŽ
š›Ž‹L‹Œ‹ÝÌœ]ËKŒÎ‹ŒÊKÙVÈ™›Ü™X\›HŠÓOËœ›Ý][Û‹œÙ]
ÝËKKK
š›Ž‹KŒË
KÙVÈYÚŠÓOËœ›Ý][Û‹œÙ]
ÝËKŽMKKŠš›Ž–OÍËÊš›Ž‹KŒÊÜ]
‹‹
KÙVÈœÚ[ˆŠÓOËœ›Ý][Û‹œÙ]
ÝÌKŒMJËJš›Ž–OÍËŒÍN‹K
__[]OLÚYŠ]š\ÚX›OHLK‰‰Š‹™Ø[™ÝØ^_‹˜X›Ø\™
J^Û]ÙO]ŽÚYŠÙKš\ÚX›OJRÙ_PZ_HPÙK™XÚÊI‰ÜŠPÙKž]PÙKžJOMÌÙKœØØ[KœÙ]ØØ[\ŠÜËœØØ[JKÙKœÜÚ][Û‹œÙ]
ÙKžŒMŠÊZOÛŽ‹ŠœJÙKžÙKžK
JKÙKžJKÙKœ›Ý][Û‹œÙ]

ZOÜKœ]ÚŒ
JËŒLŠ•YJ
‹Ž
KËÌ‹PÙK˜ÛÝ\œÙK
ZOÜKœ›ÛŒ
JËŒM
•YJKŒJ›
JÐÙKšY[–VˆŠKŠ^Û]OY
ÙK˜ÛÝ\œÙJKÝUYJÙK˜ÛÝ\œÙJKJKLŠOO”^KœÙXKØ]™RZYÚ

ÖJžKYÝ
L‹]
ÙÝ
žJÖJL‹^K[YJK]S
›
K›S
Y›
K\S
][
KÏS
[
KXOS

NÔÙKœÜÚ][Û‹žJÏV]

]
Ú›ŠJ‹KXKKŒŽ
KÙKœ›Ý][Û‹žOXÑ
]Z›‹Š™›
KÙKœ›Ý][Û‹ž‹OXÑ
ËX\‹Š[
K˜I‰ŠKœÜÚ][Û‹œÙ]
VJŒMËÙKœÜÚ][Û‹žJÌMË]YÝ
ŒMÊKKš[[œÚ]OMM
ž˜KXOŒL	‰›ŠÙKœÜ˜^P]
I‰ŠÙKœÜ˜^P][
ËŒLKK˜\œÝ

ÖJŒM]
Í]
ÙÝ
ŒMKˆÙÙ™™™ˆ‹LLËŽLÊJJ_ZYŠÙKš\ÚX›I‰’]

KÙK\Ù\‘]Kš[Kœ›Ý][Û‹žXÛ[\
PÙKšY[
ŒËKL‹LŠKÙK›ØØ[ÕÛÜ›
™KœÙ]
KŒ‹M‹ŒMJJK
PZ_ÙK›[ÛÜ‰‰ÙK›[ÛÜ‹‹Ž
I‰ÙK™Ø[™ÝØ^I‰”ÙKš\ÚX›J^Û]OPÙK™Ø[™ÝØ^NØÝœÙ]
Kž]
šJ\Û[™]
KžKžJKKžKžJJJËŒKKžJKÙK›ØØ[ÕÛÜ›
™KœÙ]
KŒ‹NŠJK]š\ÚX›OHL]œÜÚ][Û‹›\œ™XÝÜœÊÝ™KJK]œØØ[KžXÝ™\Ý[˜ÙUÊ™JKK˜ÛÜJ™JKœÝXŠÝ
K››Ü›X[^™J
K™KœÙ]
Kž‹SKž
K››Ü›X[^™J
KÙK˜Ü›ÜÜÕ™XÝÜœÊK™JK]œ]X]\›š[Û‹œÙ]œ›ÛT›Ý][Û“X]š^
™K›XZÙP˜\Ú\Ê™KÙKJJ_ZYŠ›ŸZJZYŠK™Ü›Ý\š\ÚX›OHRÙKOT›Ô›‹\Ô›‹ŒKT›‹ŒK›Š^Û]OYJ™JŠËLŠ™JKÝT›‹\Ô›‹œÝ\”›‹™[™[™]ÈJÝžšJ\Û[™]
ÝžÝžJKÝžÝžJKÝžJNÚYŠ›‹Ø[ÙY
^Û]]V]
KT›‹
ÊNÚYŠK™Ü›Ý\œÜÚ][Û‹›\œ™XÝÜœÊÝ™KŠK›‹ËŽLÊJK›‹‹ŽLÊ^Û]›T›‹™œ›ÛQXÚÎÒ™KœÙ]
›ËžÏÌ›ËžOÏÍKŒ‹›ËžÏËMËŽJKÙK›ØØ[ÕÛÜ›
™JKK™Ü›Ý\œÜÚ][Û‹›\œ
™K
›‹KŽLÊKËŒÊ_YK™Ü›Ý\œÜÚ][Û‹ž
ÏT›‹›Ù™‹ž
œ]K™Ü›Ý\œÜÚ][Û‹žŠÏT›‹›Ù™‹žJœ]Y[ÙHOŒNÙK™Ü›Ý\œÜÚ][Û‹›\œ™XÝÜœÊÝKËŒN
N–OŽOÙK™Ü›Ý\œÜÚ][Û‹›\œ™XÝÜœÊÝ™K
KKŒN
KËÊN™K™Ü›Ý\œÜÚ][Û‹›\œ™XÝÜœÊ™K™K
KKŽJKËŒMJ_Y[ÙHYŠÙK™XÚÊ^ÚYŠÙK›ØØ[ÕÛÜ›
™KœÙ]
ÙK™XÚËžÙK™XÚËžKÙK™XÚËžŠJKK™Ü›Ý\œÜÚ][Û‹˜ÛÜJ™JKK™Ü›Ý\œ›Ý][Û‹œÙ]
ÙKœ›Ý][Û‹žËÌ‹PÙK™XÚË™˜XÙKÙKœ›Ý][Û‹ž‹–VˆŠKÙK™XÚË˜Û[X‰‰™K™Ü›Ý\\Ù\‘]K˜›Û™\Ê^Û]OYK™Ü›Ý\\Ù\‘]K˜›Û™\ËÝPÙK™XÚËžJËÙ›ÜŠ]LÓŽÓ
ÊÊ^Û]]SÈŠÈŽˆ‹H‹›UYJÝ
Ó
›ÊNÖVÈ\\ˆŠÜ]OËœ›Ý][Û‹œÙ]
L‹ŒJËÊš›‹ËKŒŽ‹ŒŠKVÈ™›Ü™X\›HŠÜ]OËœ›Ý][Û‹œÙ]
KNKŒŠš›‹
KVÈYÚŠÜ]OËœ›Ý][Û‹œÙ]
KŒÍKŒŽJš›‹
KVÈœÚ[ˆŠÜ]OËœ›Ý][Û‹œÙ]
N
ËŒÊš›‹
___Y[ÙHK™Ü›Ý\œÜÚ][Û‹˜ÛÜJ™JKK™Ü›Ý\œ]X]\›š[Û‹˜ÛÜJÙKœ]X]\›š[ÛŠKÙJ
_[]ÏS™I‰šI‰ˆPZI‰ˆT›Ô^KšYÚ™XXÚ›[	HH[ÏË™ÚX[œÏS™I‰šI‰ˆPZI‰ˆT›Ô^K˜Ü›ÝÛ˜˜XÚÎ›[œYœÏË™›Ü›_œÏS™I‰šI‰ˆPZI‰ˆT›‰‰žØÛÝYÙY[”^K˜ÛÝYÙY[Ë™›Ü›OOOLI‰ˆ˜[˜]›ÜÜÈ‹[\›œÝYÎ”^Kš[”Ú\\ÏË›[\›œÝYÏË›Û‰‰ˆT^K›[\›œÝYÏË™›Ü›I‰ˆœÝYÈ‹ZYÚØZÙN”^Kš[”Ú\\ÏË™ZYÚØZÙOË›Û‰‰ˆ›ØÝÜ\ÈŸVÔ^KœØ]™KœÝ˜^OËšY_[ÚYŠ™I‰Š™KšÚ[™OOQœß™Kš\›ÈOOYK™Ü›Ý\
I‰Š™K˜›ÙOËœÚÝÊLJK™O[[
KYI‰ŠœˆOOL_YHOOYK™Ü›Ý\
I‰ŠÙOËœÚÝÊLJKYOHLJKœOOLI‰ŠYHOOYK™Ü›Ý\ÙOË™ÛÛ™JI‰ŠYOYK™Ü›Ý\ÙO\JK™Ü›Ý\˜™X\ˆ‹\
KÙI‰œL
ÙK˜™X\ˆ‹\
KYOHL
KœOOLI‰ˆPYI‰ŠÙKœÚÝÊL
KYOHL
KœÉ‰ˆ]™I‰ˆPYJ^Û]ÙOYK™Ü›Ý\\Ù\‘]Kš[™\ß^ßNÊPÙVÑœ×_ÙVÑœ×K™ÛÛ™JI‰ŠÙVÑœ×O\JK™Ü›Ý\œË\
KÙVÑœ×I‰œL
ÙVÑœ×KœË\
JKÙVÑœ×OËœÚÝÊL
K™O^ÚÚ[™‘œË\›Î™K™Ü›Ý\›ÙNÙVÑœ×__[œOOL‰‰ˆ[™I‰Š™OT™
ÍJ\
KšYH‹
K™
™K™Ü›Ý\˜šYØ™X\ˆ‹\
K˜Y
™K™Ü›Ý\
JK™I‰Š™K™Ü›Ý\š\ÚX›O[œOOL‰‰ˆRÙJNÛ]Ú[œÙŠ^KÝØ[Ú[™ËÜYY™Ü›Ý[™ÜYY[YN›Y˜ZK›Ü›N›œ‹™]š[Ý\Î–ŸJN›[ÚYŠœŸ
‹™›Ü›OL‹˜]KLKÌ
KœOOLŠ^ÙK™Ü›Ý\š\ÚX›OHLK™K™Ü›Ý\œÜÚ][Û‹œÙ]

ØZK]
K™K™Ü›Ý\œ›Ý][Û‹œÙ]
Ü‹
NÛ]ÙOYœË˜XÝ[ÛŸÚšÚ[™OYœË˜XÝ[ÛÙœËœ\ÙNÙOOOHœ[ˆŸÙOOOHØ[ÈÙœË™ØZ]’Úœ\ÙNÔ™
™KÙKJKÙOOOHœ›Û‰‰šŠ™K™Ü›Ý\Ú
NÛ]ÝT^KœÝ˜^TÜÙOËŠ
NÙÝ	‰Š™K™Ü›Ý\œÜÚ][Û‹žJÏYÝ›Y™K™Ü›Ý\œ›Ý][Û‹ž
ÏYÝ[
_ZYŠœOOLI‰ˆT^KœÝ˜^P\ÞOËŠ
J^ÚYŠYœË˜XÝ[Û‰‰ˆT^K™ÙÙJ^Û]ÙOP

KOT[Š
ØZJNÔ

ØZKÙI‰ˆVJ_RJK™Ü›Ý\Ø[Ú[™É‰™Ü›Ý[™ÜYYŒKœË˜XÝ[ÛÙœËœ\ÙN™œË™ØZ]œË˜XÝ[Û‹Ú
_[]\ÏS™I‰šI‰ˆPZI‰ˆT›Ô^K›[\›œÝYÎ›[ÚYŠ\ÏË™›Ü›I‰ˆTI‰ŠOS
\
KL
KÚÛ\ÝYÈ‹\
K˜Y
Kœ›ÛÝ
JKI‰ŠKœ›ÛÝš\ÚX›OHHU\ÏË™›Ü›I‰ˆRÙJK\ÏË™›Ü›J^ÙK™Ü›Ý\š\ÚX›OHLNÛ]ÙOYŠ^KÝØ[Ú[™ËÜYY™Ü›Ý[™ÜYY[YN›Y˜ZK›Ü›NŒK™]š[Ý\Î‘ßJNÔKœ›ÛÝœÜÚ][Û‹œÙ]

ØZK]
KKœ›ÛÝœ›Ý][Û‹œÙ]
\Ë˜XÝ[ÛÛËU\Ë˜XÝ[Û‹˜™X\š[™ÎœÜ‹
Kž
KØ[Ú[™Ë\Ë˜XÝ[Û‹ÙJKÙKšÚ[™OOHœ›Û‰‰šŠKœ›ÛÝÙK
_Y[ÙHË™›Ü›OLÛ]™ÏYK™Ü›Ý\\Ù\‘]K˜›Û™\ÏËšXYÕ\ÏËœÜ\šÉ‰™™É‰ˆU\ÏË™›Ü›I‰ˆRÙI‰ˆ]™OÊŸ
PÞ

JK‹œ\™[OOY™É‰™™Ë˜Y
ŠK‹œÜÚ][Û‹œÙ]
KŒLËKŒÊK‹š\ÚX›OHL
Nš‰‰Š‹š\ÚX›OHLJNÛ]ÝS™I‰”^K˜ÛÝYÙY[Ë™›Ü›OOOL‹]S™I‰”^K˜ÛÝYÙY[Ë™›YÚ	S™I‰”^Kœš[Y]Ø\™Ë˜XÝ]™KYÏIË›[ÙOOOH™ÛYH‹YOÖ]
N

ÌLÊ™JKÞ›ÛÛJJŠ™I‰”^K›[ÛœÝ\œÏËšY]ßJNšOÉÖ]
ÎKŠÍKLKÞ›ÛÛJJN›œOOLÖ]
LŠL
œË˜XÝ[ÛOOHœ›Ø\ˆÍÍŽ
KÞ›ÛÛJJN•\ÏË™›Ü›OÖ]
Ë˜\ÜXÝOÌÎŒÌKŠŽÍ‹Þ›ÛÛJJN›ÝÖ]
KŠLËÞ›ÛÛJJN–]
L‹
œOOL_™OÌÎYß™I‰”^KœšYOÌÌŒŒJÍŠš
ÎJŠ™I‰”^K™›ØÝ\ÏË˜˜XÚß
JKÞ›ÛÛJN‹Þ›ÛÛKLOZOÊ	ÒÙOÌMÎŒLŽ›œOOLÒÙOÌMÎŒLÎ•\ÏË™›Ü›OÒÙOÌLNŽŽ›œOOL_™OÍÎKJJØZJŠÙ_]Ÿ™I‰Š^K˜Z\Ë›ÛŸ^KœšY_^KšÛ›ØÚÔ\˜Ú^K˜][ËØ[ÏË˜XÝ[ÛË›[ÙOOOH›X\ŠOÌN‹ŒÌŠNŽNÚYŠKš\ÚX›OJØ[Ú[™ßHJË™XÚÉ‰‹œÜYYŒJJI‰ŠZ_HYÛŠI‰ˆJË˜X›Ø\™	‰ˆT›ŠKKš\ÚX›J^ÕK›X]\šX[œÚ^™OYÛËŒMŽ‹M‹K›X]\šX[›ÜXÚ]OYÛËN‹Ž‹KœØØ[KœÙ]ØØ[\ŠÛËŒŒŽŒJKKœÜÚ][Û‹œÙ]
ÛËŒŽ™ÔÙKœÜÚ][Û‹žNŒ]
KKœ›Ý][Û‹žO\ÜŽÛ]ÙOS‹˜]šX]\ËœÜÚ][ÛŽÙ›ÜŠ]OLÖOLŒÖJÊÊ^Û]ÝJÖÖJŒÊÌ—JÛ
ŒKŒÊILNÐÙKœÙ]VŠKÖÖJŒ×JŠJÙÝ
ŒKŽJKŒMJÓÖÖJŒÊÌWJŠKYÝ
KLËLŒÊ™Ý
_PÙK›™YYÕ\]OHLZYŠ™I‰šI‰ˆPZI‰ˆT›‰‰ˆT^K™ÙÙI‰ˆ[œŠ^Û]ÙOP

KOT[Š
ØZJNÔ

ØZKÙI‰ˆVJ_[]QIÙŠ^KÝØ[Ú[™ËÜYY™Ü›Ý[™ÜYY[YN›Y˜ZK›Ü›NŒK™]š[Ý\Î•ßJN›[ÉŸ
Ë™›Ü›OL
NÛ]ÜS™I‰šI‰”^KœÝ˜^TÜÙOËŠ
NÚYŠÜ‰‰ŠK™Ü›Ý\œÜÚ][Û‹žJÏUÜ‹›YK™Ü›Ý\œ›Ý][Û‹œÙ]
Ü‹[Ü‹\›ÏÜÜ‹Ü‹œ›Û–VˆŠKÜ‹šYI‰ŠK™Ü›Ý\š\ÚX›OHLJKÜ‹˜\›\É‰™K™Ü›Ý\\Ù\‘]K˜›Û™\ÊJ^Û]ÙOYK™Ü›Ý\\Ù\‘]K˜›Û™\ÎÙ›ÜŠ]ÖKÝ[Ù–ÖÈ‹H‹Ü‹˜\›\ÖÌWKÈŠÈ‹Ü‹˜\›\ÖÌWWWJYÝ	‰ŠÙVÈ\\ˆŠÖWOËœ›Ý][Û‹œÙ]
ÝÌKÝÌW_ÝÌ—_
KÙVÈ™›Ü™X\›HŠÖWOËœ›Ý][Û‹œÙ]
ÝÌ×_
J_ZYŠÜË›YÜÊY›ÜŠ]ÐÙKW[ÙˆÜ‹›YÜË™[šY\Ê
JYK›YÜÖÐÙWKœ›Ý][Û‹žVNÛ]LS™I‰šI‰”^KœÝ˜^TYÏËŠ
K\YLË™[X™\ÝYOËŠ
KS™I‰šOÔ^KœÝ˜^S[Ü™OËŠ
OË™\ÚÐÝYOËŠ
N›[Þ˜ÛÜ\”Ü]YLË˜ÛÜ\”™Y›Ü›OËŠ
_Q
K™Ü›Ý\˜ÛÜ\”Ü]
NÛ]ÝYLËœØ[™ÛÝ[™ÏËŠ
K‘YLËšXÙUÛÝ[™ËŠ
NÞ™[[Y[Û\Ï]Ñ
K™Ü›Ý\ÝË›[™ÝÜÝŽ™\ËÛÝ[™ËÛÝ[™‘
K™[[Y[ÛOHH^™[[Y[Û\Ë
K™Ü›Ý\™I‰šI‰”^KœØ]™KœÝ˜^OËšYOOHœš[Y]Ø\™‹
NÛ]ÏVMÊK™Ü›Ý\\
NÚYŠLË™[X™\”ÛÝ\˜ÙOËŠËœÛÝ\˜ÙJK‘
K™Ü›Ý\‹
K™[X™\‘›[YTYXÙ\ÏYËœ\Ë™[X™\”˜Z\ÙY[™YËœÛÝ\˜ÙOËœ˜Z\Ù_œš]™]\›[Ü”YXÙ\Ï]‘
K™Ü›Ý\™I‰šI‰”^KœÝ˜^S[Ü™OËŠ
OË˜\›[ÜËŠ
JKÊK™Ü›Ý\ËQ
KÝ	‰ˆ[	‰Š^

JK
^ÚYŠÝ	‰›œ›ÛÝœ\™[OOYK™Ü›Ý\	‰™K™Ü›Ý\˜Y
œ›ÛÝ
Kœ›ÛÝš\ÚX›OHH]Ý	‰ˆRÙI‰ˆPZI‰ˆT›‰‰ˆJ™I‰ˆ]Ý˜XÝ[ÛŠK™OË˜›ÙOË˜\›\Ê^Û]ÙOYŠ^KÝØ[Ú[™ËÜYY™Ü›Ý[™ÜYY[YN›Y˜ZK›Ü›NŒK™]š[Ý\Î’ŸJKOPÙKšÚ[™ÝVOOOHœÝšZÙT]ZXÚÈŸOOOHœÝšZÙRX]žHŽÝ™K˜›ÙK˜\›\Ëœ›ÛÝš\ÚX›OH]Ý˜XÝ[Û‰‰ˆRÙK™K˜›ÙK˜\›\ËœÜÙJÝ[YN›[ŽØ[Ú[™Ë›Û–OOOHœ›Û‹ÝX\™–OOOH™ÝX\™‹ÝšZÙN™ÝÓX]œÚ[ŠX]›Z[ŠKÙKœ\Ù_
J›ÊNŒX]žN–OOOHœÝšZÙRX]žHŸJ_ZYŠœ›ÛÝš\ÚX›J^Û]ÙO]Ý˜XÝ[ÛÛ[™Š^KÝØ[Ú[™ËÜYY™Ü›Ý[™ÜYY[YN›Y˜ZK›Ü›NŒK™]š[Ý\Î’ŸJNÛœÜÙJÝ˜\›\ÊÝ˜XÝ[ÛŠKÙKH]™J_Y[ÙH‹™›Ü›OL[]S™OÔ^K˜ÛÝYÙY[Ë™›Ü›NŒZÙŠ^KÝØ[Ú[™ËÜYY™Ü›Ý[™ÜYY[YN›Y˜ZK›Ü›Nš‹™]š[Ý\Îœ_JN›[ÚŸ
K™›Ü›OL
KOOLI‰”^K™ÙÙI‰šI‰ˆPZI‰ˆT›‰‰–
]ZJK‰‰Š‹Ú[™ÏT^K˜ÛÝYÙY[ËÚ[™ÊNÞÛ]ÙO]‰‰”ÙKš\ÚX›I‰‹˜X›Ø\™	‰ˆT›‹OV×KÝYÊ]
OOœJ]
JŠJËŽJž˜JJÔ^KœÙXKØ]™RZYÚ
]^K[YJJËŽŠ]
OOœJ]
J‹ŽÚYŠÙI‰ŠÙK\]SX]š^ÛÜ›

KœÙ]
ÜË˜›ÝÊKÙK›ØØ[ÕÛÜ›

KKœ\Ú
ÚYˆ›ÝÛˆ‹‹žŽ‹žKN›ËÌ‹]‹˜ÛÝ\œÙKÜYY‹œÜYY›ÝYÚž˜K“ÜËœØØ[J“ÜË˜›ÝËŽ“ÜËœØØ[JŒ‹ŽK›ÝÖN’ž_JJK™I‰ˆZJY›ÜŠ]ÙŠ^KœÙXK›\ÝËŠ
_×JK™š[\Š]Oœ]šÏËœÚ\	‰ˆ\][™\ŠKœÛÜ

]›ŠOO”^K™˜\Š]ž]žŠKT^K™˜\Š›‹ž›‹žŠJKœÛXÙJÊJ^Û]]JšËœÚ^™_JJŠ˜›ÜÜÏÌKŒÍNŒJNÖKœ\Ú
ÚY“šY“žŽ“ž‹N“œ›ÝÜYY“X]š\Ý
žžŸ
JŒKŒLÊœ]ŽŒŠœ]J_JK›[™ÝËœÚ\ËœÚ^™JI‰Š^^
Ý
KšZYÚYÝ\]JK^K[YKKKŒŠŠ›šYÚ
K
]›‹\‹ÊOOžÙ›ÜŠ]XHÙ–ËLKWJTK˜\œÝ

Ù
\‹˜JJ’XJ˜\‹Š‹K›ŠÌKK]UYJ\‹˜JJ’XJ˜\‹Š‹KX]œ›Ý[™
JÌŒ
’ÊKÈˆÙ™XYYHŽˆˆÙŒY˜Ù™ˆ‹JÎJ’ËLÊÌMJ’ËŽMJ_JJ_ZYŠK˜ÛÝY[Ý[ÛŠŠK™OË˜›ÙOËÚ[™ÜÊ^Û]ÙOT^K˜ÛÝYÙY[ËÚ[™ßßKO\ËšÚ[™Ý™K˜›ÙKÚ[™ÜËœÜÙJÝ[YN›Z\Ž”^K˜Z\‹›ÛŸÙKœÝÜ›KÛ[XŽÙK˜Û[XŸÙKœÝÜ›K]™NÙK™]™K›ÛÙKœ›ÛOOOHœ›Û‹ÝX\™–OOOH™ÝX\™‹[\–OOOHš[\‹[ŽØ[Ú[™ËÝšZÙN–OOOHœÝšZÙRX]žHŸOOOHœÝšZÙT]ZXÚÈÓX]œÚ[ŠX]›Z[ŠK‹œ\Ù_
J“X]”JNÙK˜™X]ŒÌKPÙK˜™X]ËŒÚXÚ–OOOHœÝšZÙT]ZXÚÈÌNŒJ_S™I‰”^KœÜÙJKÙ›ÙÎ™›ÙËYÚœ‹[XšY[œË[\›Ž˜K›Ø]”Ù_KÜÝÝÎˆHJ	Ÿ\ÏË™›Ü›_ÜËœÝÝÊKÙX\Û‘ÛÝÎˆHY\Ë˜›Y_JK™[X™\’Ý›Y\ÏVMË˜›Y\ÊK˜›Y\Ê
K\
K™[X™\‘›[YTYXÙ\ÊÏ^™[X™\’Ý›Y\Ë™I‰šI‰Š^K˜ÛÝYÙY[Ë™›Ü›OOOLŸ^Kœš[Y]Ø\™Ë˜XÝ]™JI‰ŠK™Ü›Ý\š\ÚX›OHLJNÛ]ÏS™I‰šOÔ^K™šYÜ˜Z[Ë™›Ü›N›[ÕÜËœØ[™ÙYË˜\JK™Ü›Ý\Ü‹œ\ÙJNšÉ‰™YË˜\JK™Ü›Ý\Ë™\Ý[˜ÙKÚËœ™XXÚ
NÛ]S™I‰šI‰ˆPZI‰ˆT›Ô^K™\ÚÜÛÛ›[LSX]›X^
Ë›YÚ˜YOËŠ
_™I‰”^KœÝ˜^S[Ü™OËŠ
OË™[OËŠ
_
K]]	‰”^KœÝ˜^S[Ü™OËŠ
OËœ]ËŠ
NÚYŠ]‰‰ˆV™‰‰Š™QJ
JKË˜XÝ[ÛŠ^Û]ÙO]š\ÝX[\ËŠ
OÏÝœÚ[šÊ
NÙK™Ü›Ý\œÜÚ][Û‹žKOPÙJ‹KÙOKŽNI‰ŠK™Ü›Ý\š\ÚX›OHLJK™Ÿ
™QJ
J_V™Ë\]J
ÙKJOOš\Û[™]
ÙKJOOOZOÔšJKÙKJN›[]ŠNÛ]ÏYLË˜ÛÜ\“YÚËŠ
KÌ\ß™I‰šI‰”^KœÝ˜^S[Ü™OËŠ
OË›YÚËŠ
NÙÌ‰‰ŠKœÜÚ][Û‹œÙ]
Ì‹žÌ‹žKÌ‹žŠKK˜ÛÛÜ‹œÙ]
ÏÌLLÎMÎNŒMÍLÍÍŠKK™\Ý[˜ÙO\ÏÌŽŒNKš[[œÚ]OYÌ‹š[[œÚ]JŠYOË›X]Ú\ÏËMNŒJJK™I‰šI‰”^K™[X™\ØZÙOË˜XÝ]™I‰ŠK™Ü›Ý\š\ÚX›OHLKKœÜÚ][Û‹œÙ]

ÌËK]
KK˜ÛÛÜ‹œÙ]
MÍÌJKKš[[œÚ]OLMŒK™\Ý[˜ÙOLŠNÛ]\ÏS™I‰”^KÚ[Ë›YÚ

NÚYŠ\Ê^Û]ÙO]\ËœÝ™[™ÝØK˜ÛÛÜ‹œÙ]
\ËšÚ[™OOH˜™[™YYˆÍÎNMLÍ\ËšÚ[™OOH™Û\ÜÛ[ÝÈÌLMLÎŒMÎNLŽJKKœÜÚ][Û‹œÙ]
\Ëž\ËžK\ËžŠKK™\Ý[˜ÙO]\ËšÚ[™OOH˜™[™YYˆÍM\ËšÚ[™OOH™Û\ÜÛ[ÝÈÌŒŽŒM‹Kš[[œÚ]OJ\ËšÚ[™OOH˜™[™YYˆÍL\ËšÚ[™OOH™Û\ÜÛ[ÝÈÌÍNŒ
JÙK\ËšÚ[™OOH˜™[™YYˆ‰‰Š‹˜ÛÛÜ‹›\œ
›ÊLŒMŽMÊKÙJ‹Ž
K‹š[[œÚ]JÏKŽ
ÙKË˜ÛÛÜ‹›\œ
›ÊÍMÌÌŠKÙJ‹
KËš[[œÚ]JÏKŠÙKÙKœ›Ý][Û‹žŠÏKŒN
ÙJ•YJ\Ë
ŒJJ_ZYŠ™I‰”^K™ÙÙI‰šI‰ˆPZI‰ˆT›‰‰›œˆOOL‰‰ˆU\ÏË™›Ü›I‰ˆZ‰‰–
]ZJKÙJ\ŒLËœÜÚ][Û‹œÙ]

ÞLK]
KË›ÛÚÐ]

ÕYJÙJK
ÞLJÓX][ŠŒŽUÙJK]Y
ÙJJNÙ[Ù^Û]ÙO]YÏËMŠ”ŠK	›Y™J‹
	›X^I›Y™JJŠNŒOWÙJÐÙKÝ\UYJJJš
™
ÙJK[]
Ù
JJš
™
ÙJK]Z\Û[™]
Ý
K›V]

ÞLJÕYJÙJJšŠÔšJ]Ý
JNÚYŠ™I‰”^K˜Z\Ë›ÛŠ^Û]\\]ÐQ
]Ý
N‹LKÌÜŒV]
\ŠÌKŽZ›‹ŒŠ“X]™^
Rš
Ž
J_Y[ÙHŒLÛËœÜÚ][Û‹œÙ]
Ý›ŠÜŒ‹
K	ÛË›ÛÚÐ]

ÕYJÙJJK
ÌL]Y
ÙJJJN›œOOLÛË›ÛÚÐ]

ÕYJÙJJŒL
ÞLJ‹Ë]Y
ÙJJŒL
N›ÝŸ]Ÿ™I‰”^K˜Z\Ë›ÛÛË›ÛÚÐ]

ØZJÌ‹]
NYÏÛË›ÛÚÐ]

ÕYJÙJJŒKK
ÌKŽK]Y
ÙJJŒKJN›Ë›ÛÚÐ]

ÞLJÊOÔŠ
‹ŒLÍK
‹‹MKŒJNš
‹ŒMÌÊK]
_ZYŠ_›ËØ[ÙY
^Û]ÙOYJ™JŠËLŠ™JKOHHJË™XÚß›ËØ[ÙY
NØŒJÏJ[X™\ŠJKXŒJJŠKSX]™^
Rš
ŽJJNÛ]ÝXÛ[\
ÙJÊŒŠËŒLŠ˜ŒJJÙKKŒÊŠ
™I‰”^K›[ÛœÝ\œÏËšY]ßJKLJKK‹KŒÊKJMJ˜ŒJJÙKÞ›ÛÛK]V]
L‹
ŒJÍŠš
KÞ›ÛÛJK›V]
N
ÍËNJ˜ŒJKÞ›ÛÛJJŠ™I‰”^K›[ÛœÝ\œÏËšY]ßJK\\]
Ê›‹\]
JÙKÏYK™Ü›Ý\œÜÚ][Û‹žXOYK™Ü›Ý\œÜÚ][Û‹ž‹OYK™Ü›Ý\œÜÚ][Û‹žJÍKÚYŠÙJ[ËœÜÚ][Û‹œÙ]
ËKXJKË›ÛÚÐ]
ÊÕYJÙJKJÓX][ŠŒŽUÙJKXKY
ÙJJNÙ[Ù^ÛËœÜÚ][Û‹œÙ]
ËUYJÙJJ˜\Š™
Ý
JÓ
™
ÙJKJÕYJÝ
J˜\‹XJÙ
ÙJJ˜\Š™
Ý
JÓ
•YJÙJJKËœÜÚ][Û‹žOV]
ËœÜÚ][Û‹žKŠÔšJ\Û[™]
ËœÜÚ][Û‹žËœÜÚ][Û‹žŠKËœÜÚ][Û‹žËœÜÚ][Û‹žŠJK‰‰ŠËœÜÚ][Û‹žOV]
ËœÜÚ][Û‹žK^KœÙXKØ]™RZYÚ
ËœÜÚ][Û‹žËœÜÚ][Û‹ž‹^K[YJJÍŠJNÛ]LLLËNJ˜ŒK‘TŠ]
‹ŒLÍK]
‹‹MKŒJNÛË›ÛÚÐ]
ÊÓ
™
ÙJJÕYJÙJJÙJL‹JÑ‘
ŠKPÙJJÐÙJŒKKXJÓ
•YJÙJKY
ÙJJÙJLŠ__Y[ÙHŒOLNÛ]S™I‰šI‰ˆYI‰ˆRÙI‰ˆPZI‰ˆT›‰‰”^KØ]ÚËšY]ßÚYŠ‹ŒJ^Û]ÙO]

ŠËLŠ
KOUÙJÊ]
ÙKJKUÙJJÙKÝZ
ŠJËJÙJNÛËœÜÚ][Û‹œÙ]
UYJÙJJ™Ý
™
JK
ÞLJÕYJJJ™Ý]
Ù
ÙJJ™Ý
™
JJKË›ÛÚÐ]

ÕYJÙJJJÙK
ÞLJÚ
‹ŒLŠŠKPÙJK]Y
ÙJJJÙJ_ZYŠ™I‰”^K[	‰›Ëœ›Ý]VŠ^K[
K™I‰”^K›ÝÜÝ\Ë˜XÝ[ÛË›[ÙOOOH[Š^Û]ÙOT^K›ÝÜÝ\‹˜XÝ[ÛŽÛËœ›Ý]VŠ^K›ÝÜÝ\‹˜˜[šÊ
J“X]œÚ[ŠÊÙK[YKÐÙK™\˜][ÛŠJ_ZYŠ™I‰ˆT^K˜ÛÛX˜]Ü[ÛœÏË˜Ø[I‰”^KœÚZÙOŒ	‰ŠËœÜÚ][Û‹ž
ÏJX]œ˜[™ÛJ
KKJJ”^KœÚZÙKËœÜÚ][Û‹žJÏJX]œ˜[™ÛJ
KKJJ”^KœÚZÙJKÙK\Ù\‘]KœÚYÚÛÝ
^Û]ÙOS™I‰ZI‰ˆRÙI‰”ÙKš\ÚX›OÔ^KœÙXOË›\ÝËŠ
_×N–×NÚJËÙK\Ù\‘]KœÚYÚÛÝÙK‹š
_]ÜŠUž]UžJOM‰‰•œÙ]
X]œ›Ý[™
Í
JX]œ›Ý[™
]Í
J
KK˜˜\ÙK˜[YKœÙ]
Už]UžJKK›[œË˜[YK˜ÛÜJËœÜÚ][ÛŠKœÝXŠKœÜÚ][ÛŠKKœ\ÙK˜[YK™œ›ÛP\œ˜^JÚ›X\

ÐÙKKÝJOOŠÙJœ
ÖJ›]YÝ
›
IJŠ›ÊJJK˜[YJÏJ
™I‰”^KœšYOÌNŒ
KV˜[YJJ”ŠKX]˜XœÊYKTZ
J‹Œ
KœÏËš[\XÝ	‰ˆ[I‰ŠOXJ[‹
JKI‰›K\]JœÏËš[\XÝ^K[YK
ÙKJOO”šJ\Û[™]
ÙKJKÙKJK
ÙKJOOš\Û[™]
ÙKJOOOZI‰ˆ^œÛÛY
ÙKKJJNÛ]YÏS™I‰”^KšÛ›ØÚÒ[\XÝß×NÙ›ÜŠ]ÙOLÐÙOYË›[™ÝÐÙJÊÊYYVÐÙW_
YVÐÙWOXJ[‹
K	ÐÙWOTÞJ[‹
JNÙ›ÜŠ]ÙOLÐÙOYK›[™ÝÐÙJÊÊ^Û]OJ]
OO”šJ\Û[™]
]
K]
KÝJ]
OOˆHZ\Û[™]
]
I‰ˆ^œÛÛY
]JNÙYVÐÙWK\]JYÖÐÙWK^K[YKKÝ
K	ÐÙWK\]JYÖÐÙWK^K[YKKÝ
_[]XÏS™I‰šOÔ^K˜ÛÜ\™›\Ú›[ÚYŠXÏË™›\Ú]	‰XË™›\ÚŒ
^Û]ÙOPXË™›\Ú]O[YOË›X]Ú\ÏÌ˜Û[\

XË˜›XÚÛÝ]KŒÊKËŒŒËJNÜ‹š[[œÚ]JLKKJ–KËš[[œÚ]JLKKMJ–KKœÜÚ][Û‹œÙ]
ÙKžšJ\Û[™]
ÙKžÙKžŠKÙKžÙKžŠJÍŒKÙKžŠKK˜ÛÛÜ‹œÙ]
LMNNÎJKK™\Ý[˜ÙOPXË›\™ÙOÍŽŒKš[[œÚ]OJXË›\™ÙOÍNLŒŒŠJ˜Û[\
XË™›\ÚËŒMKJJŠKKÌŠ–JJŠYOË›X]Ú\ÏËŒJ_PXÏË˜]˜Z[X›I‰ˆU‰‰ŠU^

JK‰‰Š˜ÛÜ\•š\ÝX[U‹\]JXËK™Ü›Ý\Ë
ÙKJOO”šJ\Û[™]
ÙKJKÙKJK
ÙKJOOžœÛÛY
ÙKKŒŠJJKKœÚYÝÑ[K˜[YO[L‹LŒ	‰ŠËš[[œÚ]JLK[LŠ‹‹‹š[[œÚ]JLK[LŠ‹ŒËKš[[œÚ]JLK[LŠ‹ŽLK™Kš\ÚX›OHLJKš˜[YKœÙ]

ÌË]
KŠ
NÛ]ÙÏVYKTZÚYŠZVYKÙÏŒ	‰™ÙÏM	‰ŠÚ
ÏYÙË
ÊÖ›OOOLJJ^Û]ÙOUÚÌNØYK›[ÙHOOH[˜H‰‰ÙOŒÌ‰‰XO‹ÍÏÊXJKŽË˜OVYK\LYŠÊËKœÙ]^[˜][ÊXJKŠ
JNÙOŒI‰XO\‹KŒI‰œYÊÊÔ\LL‰‰–YKY˜OŽLÉ‰ŠXOTŠ\‹XKËŽÊK\LKœÙ]^[˜][ÊXJKŠ
JNÙOLŒI‰Š\L
KÚV›OL^YOËœØ[\J\™›Ü›X[˜ÙK››ÝÊ
J_^™Ü˜YOJKKÙKÙKÙJOO“X]˜XœÊšJKJÕÙJŒLÙJÒÙJŒL
KTšJKKÙJJJ‹ŒK›[™]^OOžÛ]OZ\Û[™]
KžKžJNÚYŠZ_
JKžKžKL
KK™›Ü™\ÜÑXÚÉ‰’MÊKKžKžJOŒ	‰ˆQÛJKKžKžKŽ
JJ\™]\›ŽØÛ‹ÛÜšÊJNÛ]ÙOUK™Ù]
JK˜›ØÚÜËœÛXÙJ
NÚYŠK\OOOHœšYÙHŠ^Ù›ÜŠ]ÒÙKYW[ÙˆJZYŠÙHOOZI‰’ÙK\OOOHœšYÙHŠY›ÜŠ]Ó™KÝ—[ÙˆYK˜›ØÚÜÊWÙKœ\Ú
Ó™JÒÙKžZKžÝ
ÒÙKžKZKžK—J_[]ÙOJÙKYJOOˆJ\[Ùˆ^OH‰‰”^K˜[Ø\šÏËØ[Ð›ØÚÊÙKYKK
JI‰ˆ[XÊKÙKYKK
I‰ˆWÙKœÛÛYJ
Ó™KÝ—JOOŠÙKZKžS™JJŠŒŠÊYKZKžK]Ý
JŠŒŠŠI‰ˆXÛ‹š]
KÙKZKžYKZKžKK
NÚYŠUÙJKžKžJJY›ÜŠ]ÙOLÎÒÙO]
KËKš
NÒÙJÏLÊY›ÜŠ]YOLÖYOÍŽÖYJÊÊ^Û]™O^Kž
ÕYJYJ’ÚKÌÍŠJ’ÙKÝ^KžJÙ
YJ’ÚKÌÍŠJ’ÙNÚYŠÙJ™KÝ
I‰š\Û[™]
™KÝ
OOOZJ^ÞKžS™KKžO]ÝÜ™]\›Ÿ__NÛ]QJ
OO\[Ùˆ^OH‰‰”^K›Û‰‰”^KœØ]™KœÚYOOOHœ\˜]H‹XÏJKKÙKÙOL
OO‘ÛJKKÙKÙJ_ÐÊKKÙKÙKQ

K\[Ùˆ^OH‰‰”^K™›ÜË˜Ù[Ü[Š
JNÞ™›ÜØØ[JKJOOšÊ\Û[™]
KJKKJK™›Ü]JKKÙOL
OO›XÊ\Û[™]
KJKKKÙJNÛ]šJKJOO’MÊ\Û[™]
KJKKJKÏJKJOOžÛ]ÙOZš
KJNÜ™]\›ˆ^Y\‹™›Ü™\ÜÑXÚÉ‰šš
^Y\‹ž^Y\‹žJOŒÙOL‹Ž×ÙNŒNÞØ[ÒZYÚJKJOO”šJ\Û[™]
KJKKJJÝÊKJK›[Ý™S]™[JKJOOžÜ^Y\‹™›Ü™\ÜÑXÚÏ]ÊKJOŒK™›YÚXÚÏJKJOOžÛ]ÙOZš
KJNÜ™]\›ˆÙOŒÔšJ\Û[™]
KJKKJJ×ÙN›[K˜›ØÚÙYJKJOOžÛ]ÙOZ\Û[™]
KJKÙOUK™Ù]
ÙJNÚYŠUÙJ\™]\›ˆLNÚYŠ\[Ùˆ^OH‰‰Š^K˜[Ø\šÏËØ[Ð›ØÚÊKJ_^KØ]ÚË˜›ØÚÙY
KKŽJJJ\™]\›ˆLÛ]ÙOQÊÙKKK^Y\‹ž^Y\‹žJNÚYŠÙHOO[[
\™]\›ˆÙNÚYŠÙK™›Ü™\ÜÔÜ
^Û]™O\^Y\‹™›Ü™\ÜÑXÚÏÚš
^Y\‹ž^Y\‹žJNŒÝ]ÊKJNÚYŠÝ
ÝS™JOŒ‹Ž
\™]\›ˆLÚYŠÝŒ	‰Š™OŒÝL‹Ž
J\™]\›ˆÛJÙKKKŽ
_ZYŠ[XÊÙK^Y\‹ž^Y\‹žKŽ
I‰›XÊÙKKKŽ
J\™]\›ˆLÙ[˜Ý[ÛˆYJ™KÝ
^Ü™]\›ˆÝ˜›ØÚÜËœÛÛYJ
Ý‹‹[—JOOžÛ]S™Kž
Ý‹]S™KžJÛ‹JK\
JŠŒŠÊK[]
JŠŒŽÜ™]\›ˆ[Š[‰‰›
^Y\‹ž\
JŠŒŠÊ^Y\‹žK[]
JŠŒŸJ_ZYŠYJÙKÙJJ\™]\›ˆLÙ›ÜŠ]™HÙ–ÌKŒ×JZYŠXÛ‹š]
ÙK^Y\‹žWÙKž^Y\‹žKWÙKžK™JJ^ÚYŠÛ‹š]
ÙKKWÙKžKWÙKžK™JJ\™]\›ˆLØœ™XZßZYŠÙK\OOOHœšYÙHŠ^Ù›ÜŠ]Ó™KÝ[ÙˆJZYŠ™HOOWÙI‰“™K\OOOHœšYÙH‰‰–YJ™KÝ
J\™]\›ˆL\™]\›ˆL_K™œ™YOJKJOOžÛ]ÙOZ\Û[™]
KJKÙOUK™Ù]
ÙJNÜ™]\›ˆHUÙI‰ˆ[XÊÙKKKKŽ
I‰ˆUÙK˜›ØÚÜËœÛÛYJ
ÒÙKYK™WJOOŠKWÙKžRÙJJŠŒŠÊKWÙKžKVYJJŠŒ
™JÌKJJŠŒŠI‰ˆXÛ‹š]
ÙKKWÙKžKWÙKžKKŽ
_K›YX\Ý\™O^OOžÛ]OZ\Û[™]
^Y\‹ž^Y\‹žJNÚI‰˜Û‹›YX\Ý\™JKJ_KœÝ[™[™ÏJKJOOžÛ]ÙOZ\Û[™]
KJNÜ™]\›ˆÙOØÛ‹Ü
ÙKKWÙKžKWÙKžKŒŠNŒK˜Û[XJKKÙKÙKÙOHLJOOžÛ]YOZ\Û[™]
KJK™OUK™Ù]
YJNÚYŠS™J\™]\›ˆ[Û]ÝSX]š\Ý
ÙK^KÙKZJKSX]˜ÙZ[
ÝËŠKL[LLK]LHRÙNÙ›ÜŠ]ÛLNÕÛŽÕÛŠÊÊ^Û]ÛUÛ‹Ý‹^JÊÙK^JJ™Û‹šOZJÊÙKZJJ™ÛŽÚYŠXÊYKšKŽ
_^K˜[Ø\šÏËØ[Ð›ØÚÊšKŽ
J\™]\›ˆ[Û]ÏXÛ‹Ü
YKVYKžšKVYKžKŠNÙ›ÜŠ]ÜZL‹™‹Ù×[Ùˆ™K˜›ØÚÜÊH[ÙÉ‰ŠVYKž\Z
JŠŒŠÊšKVYKžKXLŠJŠŒ™Š’™‰‰ŠÏSX]›X^
Ë™ŽOÎNN˜Û‹Ü
YKZL‹™Š‹Ê_NJJNÚYŠUÊ^ÛHLØÛÛ[Y_ZYŠ[
XÛÛ[YNÚYŠÏŒÌ
\™]\›ˆ[Û]ÌOKKSX]œÚ[ŠX]˜\Ú[ŠKLŠ™ÛŠKÌÊNÛSX]›X^
‹ËÊ
ÌJŠK]ÌJJJK[SX]›X^
[‹ÊKSX]›Z[ŠÛŠK]SX]›X^
]ÛŠ_\™]\›žÛY›‹Ü[‹œ›ÛN“X]›X^
KŽKÝÝ
KÎ“X]›Z[ŠK]
ËŽKÝÝ
__K˜›ÙY\ÏJ
OOžÛ]OV×KOZ\Û[™]
^Y\‹ž^Y\‹žJNÚI‰˜Û‹ÛÜšÊK
NÙ›ÜŠ]ÙHÙˆÝœ[ÜJ
JWÙKš\ÚX›I‰žKœ\Ú
×ÙKœÜÚ][Û‹žÙKœÜÚ][Û‹ž‹KŒJ—ÙKœØØ[KžJNÙ›ÜŠ]×ÙKÙW[ÙˆÝ˜›ÙY\Ê
J^Kœ\Ú
×ÙKœÜÚ][Û‹žÙKœÜÚ][Û‹ž‹ÙWJNÜ™]\›ˆ™Ü˜^™\‹š\ÚX›I‰žKœ\Ú
Ú™Ü˜^™\‹œÜÚ][Û‹ž™Ü˜^™\‹œÜÚ][Û‹ž‹—JK_KœÝ˜^Qš]JKKÙJOOžÛ]ÙOZ\Û[™]
KJKÙOUK™Ù]
ÙJNÜ™]\›ˆHRÙI‰ˆ[XÊÙKKKÙJI‰ˆRÙK˜›ØÚÜËœÛÛYJ
ÖYK™KÝJOOŠKUÙKžVYJJŠŒŠÊKUÙKžKS™JJŠŒ
ÙJÝÝ
JŠŒŠI‰ˆXÛ‹š]
ÙKKUÙKžKUÙKžKÙJ_K™›ÛÏJ
OOšÝœ[ÜJ
K™š[\ŠOOžKš\ÚX›JKØ[YJKKÙJOOžÛ]ÙOZ\Û[™]
KJNÚYŠUÙJ\™]\›ˆLNÛ]ÙOJYK™KÝ
OO˜Û‹š]
ÙKYKUÙKž™KUÙKžKÝËLJNÜ™]\›ˆXÊÙKKKÙJ_ÙJKKÙJI‰–ÖÌ‹ŽKÌ‹—KÌ‹ŽKËL‹—WKœÛÛYJ
ÖYK™WJOO’ÙJJÖYKJÓ™K
I‰’ÙJKVYKKS™K
J_\[Ùˆ^OH‰‰ˆHT^K˜[Ø\šÏË˜›ØÚÊKKÙJ_KœÛÛYJKKÙKÙJOOžÛ]ÙOZ\Û[™]
KJNÜ™]\›ˆHRÙI‰ŠXÊÙKKKÙJ_Û‹š]
ÙKKRÙKžKRÙKžKÙKÙJ_\[Ùˆ^OH‰‰ŠÙOOO]›ÚY	‰ˆHT^K˜[Ø\šÏË˜›ØÚÊKKÙJ_HT^KØ]ÚË˜›ØÚÙY
KKX]›Z[ŠÙKŽJJJJ_NÛ]™Ï[™]È[[™]ÈÛ‹Ñ[™]ÈJLK
KÑ[™]ÈNÞœ›ÛÙ]JKJOOžÛ]ÙOZ\Û[™]
KJKÙOUK™Ù]
ÙJNÚYŠUÙ_UÙK›™X\‹›[™Ý™œ™YJKJJ\™]\›ˆ[Û]ÙOJ™KÝ
OOžÛ]TšJÙK™KÝ
NÛ™ËœÙ]
ÑœÙ]
™KŠÍŒÝ
KÑ
K™Ë™˜\MŒÛ][™Ëš[\œÙXÝØš™XÝÊÙK›™X\‹L
VÌNÜ™]\›ˆ[Ë™˜XÙ_[‹›Øš™XÝš\ÓY\Ú‹›Øš™XÝš\Ò[œÝ[˜ÙYY\ÚÛ[›‹™˜XÙK››Ü›X[˜ÛÛ™J
K˜\SX]š^Ê™Ù]›Ü›X[X]š^
‹›Øš™XÝ›X]š^ÛÜ›
JK››Ü›X[^™J
KžO‹ŽLI‰›‹œÚ[žK]I‰›‹œÚ[žK]LÏÛ‹œÚ[žN›[NÙ›ÜŠ]™HÙˆÙK›™X\ŠS™K\]SX]š^ÛÜ›
L
NÛ]YORÙJKJNÚYŠYOOO[[
\™]\›ˆ[Ù›ÜŠ]Ó™KÝ[Ù–ÖÌ‹KËL‹KÌ—KÌL—KÌKKKËLKLKWJ^Û]RÙJJÓ™KJÝÝ
NÚYŠOO[[X]˜XœÊ‹VYJO‹LŠ\™]\›ˆ[\™]\›žÞN–YK–YKTšJÙKKJ__KšZYÚJKJOO”šJ\Û[™]
KJKKJK›YÙ[™ZMœÚYÚ[™ÜÏRYKœÚ]\Ëœ]X[]O^OOžÚYŠVÈ›]H‹˜˜[[˜ÙY‹[˜H—Kš[˜ÛY\ÊJ_OOOXYK›[ÙJ\™]\›ŽØYK›[ÙO^KÚV›OLN˜[YO^OOOH›]HÌŒNÛ]O^OOOH[˜HÌŒžOOOH›]HÍLLŽŒLÜ‹œÚYÝË›X\Ú^™KœÙ]
KJK‹œÚYÝË›X\	‰Š‹œÚYÝË›X\™\ÜÜÙJ
K‹œÚYÝË›X\[[
KKœÚYÝÓX\™[˜X›Y^œËœÙ][ÙJJKœÚYÝÜË	J
KJ^Y\‹ž^Y\‹žKL
_KYI‰Š›YÚXYÛ›ÜÝXÏJ
OOŠÛ[ÙN˜YK›[ÙK™X]\™\ÎžË‹‹žœËœÝ]_K‹‹žYKœÝ]ËœÝ[[X\žJ
KšX[™Û\Î™Kš[™›Ëœ™[™\‹šX[™Û\ËØ[Î™Kš[™›Ëœ™[™\‹˜Ø[ßJJK›Ü\˜]OY]˜XÝ]˜]KœÚÞTÜXÚY\Ï^Kš\Ú]ÜœÏIKœÜ[][Û^OO–ÑU
JKM
JWK™š[\Š›ÛÛX[ŠKš›Ú[ŠˆÈŠKœ™X[ORÜËœ›Ý]S˜[Y\Ï\^NÛ]Ì[[Ü™]\›ˆœÚ\X\™™]šY]Ï^OOžÚYŠÌ‰‰ˆ\Ì‹›ÜÝ

J\™]\›ˆKœ™\XÙUÚ]
Ì‹˜Ø[˜\ÊKÌŽÛ]O^KÙO[™]È˜ÊØØ[˜\ÎšK[X[X\ÎˆL[NˆLK™\Ù\™Q˜]Ú[™ÐY™™\ŽˆLJN×ÙKœÙ]^[˜][ÊX]›Z[Š]šXÙT^[˜][ËKJJNÛ]ÙO[™]Èœ‹ÙO[™]È[ÊÍËKKLJNÕÙK˜˜XÚÙÜ›Ý[™T˜JˆÌMÌÙˆŠNÛ]YO[™]ÈÊMÍŽMÌNK‹ÍJNÖYKœÜÚ][Û‹œÙ]
KM‹LŠKÙK˜Y
™]ÈXÊMLÌŒËÍÌŒŒKKJKYJNÛ]™O[[ÝKLKLLÜ™]\›ˆÌ^ØØ[˜\ÎšKÜÝŠ
OO—ÙK™Ù]ÛÛ^

Kš\ÐÛÛ^ÜÝ

KÚÝÊ[‹]
^Û]ZK˜ÛY[ÚYÛZK˜ÛY[ZYÚÚYŠ[UÛŠ\™]\›ŽÝ[‹šÙ^HOO]Ý	‰Š™I‰ŠÙKœ™[[Ý™J™JK
™JJK™OQJZKÑÜ›Ý\Ù_KL[‹L
K™K\Ù\‘]K™š]
]™ÙX\ŠK™K\Ù\‘]KœZ[ÛÛÝ\œÊ]
KÙK˜Y
™JKÝ][‹šÙ^JK
OO]ŸÛˆOO[ŠI‰Š[UÛ‹ÙKœÙ]Ú^™JÛ‹LJKÙK˜\ÜXÝ[ÕÛ‹ÙK\]T›Ú™XÝ[Û“X]š^

JNÛ]ÛRÙK˜\ÜXÝOÍLŽÒÙKœÜÚ][Û‹œÙ]
ÛŠ•YJ
KÛŠ™

JKÙK›ÛÚÐ]
K‹
KÙKœ™[™\ŠÙKÙJ_KÛÜÙJ
^Ó™I‰ŠÙKœ™[[Ý™J™JK
™JJK™O[[ÝKLK[LÙKœÙ]Ú^™JKKLJ___KNßJJ
NÂ‹ÊˆH[™YXÙ[œÙH[™›Ü›X][ÛŽ‚‚™YKØZ[Ý™YK›[Ù[KšœÎ‚ˆ

Š‚ˆ
ˆXÙ[œÙBˆ
ˆÛÜ\šYÚŒLLŒ™YKšœÈ]]ÜœÂˆ
ˆÔSXÙ[œÙKRY[YšY\ŽˆRUˆ
ŠBŠ‹Â